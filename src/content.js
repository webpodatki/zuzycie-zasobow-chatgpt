(() => {
  'use strict';
  const ID = 'chatgpt-usage-progress';
  const selectors = {
    user: '[data-message-author-role="user"], [data-testid*="conversation-turn"]:has([data-message-author-role="user"])',
    assistant: '[data-message-author-role="assistant"], [data-testid*="conversation-turn"]:has([data-message-author-role="assistant"])',
    composer: '#prompt-textarea, [contenteditable="true"][data-testid*="composer"], textarea',
    stop: 'button[data-testid="stop-button"], button[aria-label*="Stop"], button[aria-label*="Zatrzymaj"], button[aria-label*="stop generating"]'
  };
  const state = { startedAt: 0, endedAt: 0, active: false, hidden: false, checkpoint: '', details: false, lastUserCount: 0, assistantChars: 0, startChars: 0, lastActivityAt: 0, lastSignature: '' };
  const q = (sel, root = document) => root.querySelector(sel);
  const qa = (sel, root = document) => [...root.querySelectorAll(sel)];
  function root() { return q(`#${ID}`); }
  function safeCount(sel) { try { return qa(sel).length; } catch (_) { return 0; } }
  function getCounts() {
    const users = safeCount('[data-message-author-role="user"]');
    const assistants = safeCount('[data-message-author-role="assistant"]');
    const userTurns = users || safeCount('[data-testid*="conversation-turn"]:has([data-message-author-role="user"])');
    const assistantTurns = assistants || safeCount('[data-testid*="conversation-turn"]:has([data-message-author-role="assistant"])');
    const assistantNodes = qa('[data-message-author-role="assistant"]');
    const chars = assistantNodes.reduce((n, el) => n + (el.innerText || '').length, 0);
    return { users: userTurns, assistants: assistantTurns, chars, source: users || assistants ? 'data-message-author-role' : 'conversation-turn fallback' };
  }
  function formatTime(ms) { const s = Math.max(0, Math.floor(ms / 1000)); return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s`; }
  function getStatus() {
    const counts = getCounts(), active = !!q(selectors.stop) || state.active;
    if (active) return { label: 'Odpowiedź w toku', counts };
    if (!counts.users) return { label: 'Gotowy na rozmowę', counts };
    return { label: 'Aktywność obserwowana', counts };
  }
  function render() {
    let el = root(); if (!el) { el = document.createElement('section'); el.id = ID; el.setAttribute('aria-label', 'Postęp rozmowy ChatGPT'); document.body.prepend(el); }
    const s = getStatus(), duration = state.startedAt ? formatTime((state.endedAt || Date.now()) - state.startedAt) : '—';
    const focused = document.activeElement?.classList?.contains('cg-checkpoint'), selection = focused ? [document.activeElement.selectionStart, document.activeElement.selectionEnd] : null;
    el.innerHTML = `<div class="cg-row"><strong>ChatGPT · monitor</strong><span class="cg-state">${s.label}</span><span class="cg-meta">Czas: ${duration}</span><button type="button" class="cg-toggle" aria-expanded="${state.details}">${state.details ? 'Ukryj szczegóły' : 'Szczegóły'}</button><button type="button" class="cg-hide" aria-label="Ukryj pasek">×</button></div><div class="cg-metrics" aria-label="Dostępność danych o użyciu"><div class="cg-metric"><span>Procent wykonania zadania</span><strong>Niedostępny</strong></div><div class="cg-metric"><span>Limity godzinowe i tygodniowe</span><strong>Niedostępne</strong></div><div class="cg-metric"><span>Tokeny i zajętość kontekstu</span><strong>Niedostępne</strong></div></div>${state.details ? `<div class="cg-details"><p><b>Procent wykonania:</b> rzeczywisty procent zadania nie jest dostępny; monitor obserwuje aktywność i czas.</p><p><b>Limity:</b> brak wiarygodnego źródła danych. Rozszerzenie nie odczytuje nieudokumentowanych endpointów.</p><p><b>Tokeny i kontekst:</b> nie są ujawniane przez standardowe elementy strony.</p><p><b>Dane widoczne w stronie:</b> ${s.counts.users} wiadomości użytkownika i ${s.counts.assistants} odpowiedzi. Źródło wykrywania: ${escapeAttr(s.counts.source)}.</p><label>Punkt kontrolny (zapis lokalny): <input class="cg-checkpoint" value="${escapeAttr(state.checkpoint)}" placeholder="np. wymagania zebrane"></label><button type="button" class="cg-save">Zapisz punkt</button><span class="cg-saved" role="status"></span></div>` : ''}`;
    el.querySelector('.cg-toggle').onclick = () => { state.details = !state.details; render(); };
    el.querySelector('.cg-hide').onclick = () => { state.hidden = true; el.remove(); chrome.storage?.local?.set({ hidden: true }); };
    const input = el.querySelector('.cg-checkpoint');
    if (input) { input.oninput = () => { state.checkpoint = input.value; }; el.querySelector('.cg-save').onclick = () => { chrome.storage?.local?.set({ checkpoint: state.checkpoint }); el.querySelector('.cg-saved').textContent = 'Zapisano lokalnie.'; }; if (focused) { input.focus(); if (selection) input.setSelectionRange(...selection); } }
  }
  function escapeAttr(value) { return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function watch() {
    const c = getCounts(), signature = `${c.users}:${c.assistants}:${c.chars}`;
    if (c.users > state.lastUserCount) { state.lastUserCount = c.users; state.startedAt = Date.now(); state.endedAt = 0; state.active = true; state.startChars = c.chars; state.lastActivityAt = Date.now(); }
    if (c.chars !== state.assistantChars) { state.assistantChars = c.chars; if (state.active) state.lastActivityAt = Date.now(); }
    if (!q(selectors.stop) && state.active && c.assistants > 0 && c.chars > state.startChars && Date.now() - state.lastActivityAt > 2500) { state.active = false; state.endedAt = Date.now(); }
    if (signature !== state.lastSignature) state.lastSignature = signature;
    if (!state.hidden) render();
  }
  function init() {
    chrome.storage?.local?.get(['hidden', 'checkpoint'], data => { state.hidden = !!data?.hidden; state.checkpoint = data?.checkpoint || ''; watch(); });
    const observer = new MutationObserver(records => { const overlay = root(); if (records.some(record => !overlay?.contains(record.target))) watch(); });
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    document.addEventListener('keydown', e => { if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'u') { state.hidden = !state.hidden; chrome.storage?.local?.set({ hidden: state.hidden }); watch(); } if (e.key === 'Enter' && !e.shiftKey && q(selectors.composer)?.innerText?.trim()) { state.active = true; state.startedAt = Date.now(); state.endedAt = 0; state.startChars = getCounts().chars; state.lastActivityAt = Date.now(); setTimeout(watch, 300); } });
    setInterval(watch, 1500);
    chrome.storage?.onChanged?.addListener(changes => { if (changes.hidden) { state.hidden = changes.hidden.newValue; watch(); } if (changes.checkpoint) state.checkpoint = changes.checkpoint.newValue || ''; });
  }
  init();
})();