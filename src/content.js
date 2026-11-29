(() => {
  'use strict';
  const ID = 'chatgpt-usage-progress';
  const selectors = {
    user: '[data-message-author-role="user"]',
    assistant: '[data-message-author-role="assistant"]',
    composer: '#prompt-textarea, [contenteditable="true"][data-testid*="composer"], textarea',
    stop: 'button[data-testid="stop-button"], button[aria-label*="Stop"], button[aria-label*="Zatrzymaj"]'
  };
  const state = { startedAt: 0, endedAt: 0, active: false, hidden: false, checkpoint: '', details: false, lastUserCount: 0, assistantChars: 0, startChars: 0, lastActivityAt: 0 };
  const q = (sel, root = document) => root.querySelector(sel);
  const qa = (sel, root = document) => [...root.querySelectorAll(sel)];

  function root() { return q(`#${ID}`); }
  function getCounts() {
    const users = qa(selectors.user), assistants = qa(selectors.assistant);
    return { users: users.length, assistants: assistants.length, chars: assistants.reduce((n, el) => n + (el.innerText || '').length, 0) };
  }
  function formatTime(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s`;
  }
  function getStatus() {
    const stop = q(selectors.stop), counts = getCounts();
    const active = !!stop || state.active;
    if (active) return { label: 'Odpowiedź w toku', progress: null, estimate: 'postęp zadania: szacunek', counts };
    if (!counts.users) return { label: 'Gotowy na rozmowę', progress: null, estimate: 'brak bieżącego zadania', counts };
    return { label: 'Odpowiedź zakończona', progress: null, estimate: 'stan odpowiedzi obserwowany w DOM; procent ukończenia niedostępny', counts };
  }
  function render() {
    let el = root();
    if (!el) { el = document.createElement('section'); el.id = ID; el.setAttribute('aria-label', 'Postęp rozmowy ChatGPT'); document.body.prepend(el); }
    const s = getStatus();
    const pct = s.progress === null ? '—' : `${s.progress}%`;
    const duration = state.startedAt ? formatTime((state.endedAt || Date.now()) - state.startedAt) : '—';
    const focused = document.activeElement?.classList?.contains('cg-checkpoint');
    const selection = focused ? [document.activeElement.selectionStart, document.activeElement.selectionEnd] : null;
    el.innerHTML = `<div class="cg-row"><strong>ChatGPT · monitor</strong><span class="cg-state">${s.label}</span><span class="cg-meta">Czas: ${duration}</span><span class="cg-meta">Postęp: ${pct} <small>(procent niedostępny)</small></span><button type="button" class="cg-toggle" aria-expanded="${state.details}">${state.details ? 'Ukryj szczegóły' : 'Szczegóły'}</button><button type="button" class="cg-hide" aria-label="Ukryj pasek">×</button></div>${state.details ? `<div class="cg-details"><p><b>Dane widoczne w stronie:</b> ${s.counts.users} wiadomości użytkownika, ${s.counts.assistants} odpowiedzi asystenta.</p><p><b>Limity godzinowe i tygodniowe:</b> niedostępne. Rozszerzenie nie ma dostępu do wiarygodnego źródła limitów konta.</p><p><b>Zajętość kontekstu i tokeny:</b> niedostępne w interfejsie strony.</p><p><b>Postęp:</b> ${s.estimate}; strona nie udostępnia planu zadań ani procentu ukończenia.</p><label>Punkt kontrolny (zapis lokalny): <input class="cg-checkpoint" value="${escapeAttr(state.checkpoint)}" placeholder="np. wymagania zebrane"></label><button type="button" class="cg-save">Zapisz punkt</button><span class="cg-saved" role="status"></span></div>` : ''}`;
    el.querySelector('.cg-toggle').onclick = () => { state.details = !state.details; render(); };
    el.querySelector('.cg-hide').onclick = () => { state.hidden = true; el.remove(); chrome.storage?.local?.set({ hidden: true }); };
    const input = el.querySelector('.cg-checkpoint');
    if (input) { input.oninput = () => { state.checkpoint = input.value; }; el.querySelector('.cg-save').onclick = () => { chrome.storage?.local?.set({ checkpoint: state.checkpoint }); el.querySelector('.cg-saved').textContent = 'Zapisano lokalnie.'; }; if (focused) { input.focus(); if (selection) input.setSelectionRange(...selection); } }
  }
  function escapeAttr(value) { return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function watch() {
    const c = getCounts();
    if (c.users > state.lastUserCount) { state.lastUserCount = c.users; state.startedAt = Date.now(); state.endedAt = 0; state.active = true; state.startChars = c.chars; state.lastActivityAt = Date.now(); }
    if (c.chars !== state.assistantChars) { state.assistantChars = c.chars; if (state.active) state.lastActivityAt = Date.now(); }
    if (!q(selectors.stop) && state.active && c.assistants > 0 && c.chars > state.startChars && Date.now() - state.lastActivityAt > 2500) { state.active = false; state.endedAt = Date.now(); }
    if (!state.hidden) render();
  }
  function init() {
    chrome.storage?.local?.get(['hidden', 'checkpoint'], data => { state.hidden = !!data?.hidden; state.checkpoint = data?.checkpoint || ''; watch(); });
    const observer = new MutationObserver(records => { const overlay = root(); if (records.some(record => !overlay?.contains(record.target))) watch(); }); observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    document.addEventListener('keydown', e => { if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'u') { state.hidden = !state.hidden; chrome.storage?.local?.set({ hidden: state.hidden }); watch(); } if ((e.key === 'Enter' && !e.shiftKey) && q(selectors.composer)?.innerText?.trim()) { state.active = true; state.startedAt = Date.now(); state.endedAt = 0; state.startChars = getCounts().chars; state.lastActivityAt = Date.now(); setTimeout(watch, 300); } });
    setInterval(watch, 1500);
    chrome.storage?.onChanged?.addListener(changes => { if (changes.hidden) { state.hidden = changes.hidden.newValue; watch(); } if (changes.checkpoint) state.checkpoint = changes.checkpoint.newValue || ''; });
  }
  init();
})();
