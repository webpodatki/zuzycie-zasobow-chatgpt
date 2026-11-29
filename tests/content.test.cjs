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

test('skrypt treści jawnie oznacza postęp jako szacunek i nie deklaruje odczytu limitów', () => {
  const source = fs.readFileSync('src/content.js', 'utf8');
  assert.match(source, /procent ukończenia niedostępny/);
  assert.match(source, /new MutationObserver\(records =>/);
  assert.match(source, /aria-label="Dostępność danych o użyciu"/);
  assert.match(source, /Procent wykonania zadania/);
  assert.match(source, /Limity godzinowe i tygodniowe/);
  assert.match(source, /Tokeny i zajętość kontekstu/);
  assert.match(source, /Limity godzinowe i tygodniowe/);
  assert.match(source, /brak wiarygodnego źródła danych/);
  assert.doesNotMatch(source, /fetch\s*\(|XMLHttpRequest|Authorization/);
});

test('skrypt uruchamia się w minimalnym środowisku DOM', () => {
  const listeners = {};
  const node = () => ({ setAttribute() {}, remove() {}, querySelector: () => ({ set onclick(fn) {}, set textContent(v) {}, set value(v) {}, get value() { return ''; } }), set innerHTML(v) {}, id: '' });
  const context = { document: { querySelector: () => null, querySelectorAll: () => [], createElement: node, body: { prepend() {} }, documentElement: {}, addEventListener() {} }, MutationObserver: class { observe() {} }, chrome: { storage: { local: { get: (_, cb) => cb({}), set() {} }, onChanged: { addListener() {} } } }, setInterval() {}, setTimeout() {}, Date, console };
  vm.runInNewContext(fs.readFileSync('src/content.js', 'utf8'), context);
  assert.ok(context);
});
