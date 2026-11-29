const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('manifest ogranicza rozszerzenie do stron ChatGPT i nie prosi o dostęp do API konta', () => {
  const m = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
  assert.equal(m.manifest_version, 3);
  assert.deepEqual(m.host_permissions, ['https://chatgpt.com/*', 'https://chat.openai.com/*']);
  assert.deepEqual(m.permissions, ['storage']);
});

test('skrypt obsługuje legacy oraz nowy app-shell i nie odczytuje nieudokumentowanych API', () => {
  const source = fs.readFileSync('src/content.js', 'utf8');
  assert.match(source, /new MutationObserver\(records =>/);
  assert.match(source, /aria-label="Dostępność danych o użyciu"/);
  assert.match(source, /Procent wykonania zadania/);
  assert.match(source, /Limity godzinowe i tygodniowe/);
  assert.match(source, /Tokeny i zajętość kontekstu/);
  assert.match(source, /data-message-author-role/);
  assert.match(source, /data-content-search-unit-key/);
  assert.match(source, /data-user-message-bubble/);
  assert.match(source, /data-markdown-text-style/);
  assert.doesNotMatch(source, /fetch\s*\(|XMLHttpRequest|Authorization/);
});

test('skrypt uruchamia się w minimalnym środowisku DOM', () => {
  const node = () => ({ setAttribute() {}, remove() {}, querySelector: () => ({ set onclick(fn) {}, set textContent(v) {}, set value(v) {}, get value() { return ''; } }), set innerHTML(v) {}, id: '' });
  const context = { document: { querySelector: () => null, querySelectorAll: () => [], createElement: node, body: { prepend() {} }, documentElement: {}, addEventListener() {} }, MutationObserver: class { observe() {} }, chrome: { storage: { local: { get: (_, cb) => cb({}), set() {} }, onChanged: { addListener() {} } } }, setInterval() {}, setTimeout() {}, Date, console };
  vm.runInNewContext(fs.readFileSync('src/content.js', 'utf8'), context);
  assert.ok(context);
});

test('liczy wiadomości w nowym app-shell po markerach search-unit', () => {
  const user = { innerText: 'Pytanie użytkownika' };
  const assistant = { innerText: 'ChatGPT said: Odpowiedź testowa z wystarczającą ilością tekstu.' };
  let attached = false, panel;
  const toggle = { onclick: null }, hide = { onclick: null }, save = { onclick: null }, saved = { textContent: '' };
  const input = { value: '', oninput: null, focus() {}, setSelectionRange() {} };
  panel = {
    id: '',
    setAttribute() {},
    remove() { attached = false; },
    querySelector(sel) { if (sel === '.cg-toggle') return toggle; if (sel === '.cg-hide') return hide; if (sel === '.cg-checkpoint') return input; if (sel === '.cg-save') return save; if (sel === '.cg-saved') return saved; return null; },
    set innerHTML(v) { this._html = v; },
    get innerHTML() { return this._html || ''; }
  };
  const context = {
    document: {
      querySelector(sel) { return sel === '#chatgpt-usage-progress' && attached ? panel : null; },
      querySelectorAll(sel) {
        if (sel === '[data-content-search-unit-key$=":user"]') return [user];
        if (sel === '[data-content-search-unit-key$=":assistant"]') return [assistant];
        if (sel === '[data-markdown-text-style="assistant-message"]') return [assistant];
        return [];
      },
      createElement() { return panel; },
      body: { prepend() { attached = true; } },
      documentElement: {},
      activeElement: null,
      addEventListener() {}
    },
    MutationObserver: class { observe() {} },
    chrome: { storage: { local: { get: (_, cb) => cb({}), set() {} }, onChanged: { addListener() {} } } },
    setInterval() {}, setTimeout() {}, Date, console
  };
  vm.runInNewContext(fs.readFileSync('src/content.js', 'utf8'), context);
  toggle.onclick();
  assert.match(panel.innerHTML, /1 wiadomości użytkownika i 1 odpowiedzi/);
  assert.match(panel.innerHTML, /new search-unit layout/);
});
