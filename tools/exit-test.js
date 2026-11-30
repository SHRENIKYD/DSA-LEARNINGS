// Tests the Android Back button handling (app/exit.js): exit asks only on the home screen; elsewhere Back goes back.
const fs = require('fs');
const vm = require('vm');
const assert = require('node:assert/strict');
const path = require('path');
function make(hash, native) {
  const log = { added: [], exited: 0, back: 0 }, body = [];
  const listeners = {};
  function dialog() {
    const d = { id: '', className: '', open: false, children: [], listeners: {}, attrs: {}, setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(t, f) { (this.listeners[t] ||= []).push(f); },
      dispatchEvent(e) { (this.listeners[e.type] || []).forEach(f => f(e)); return !e.defaultPrevented; }, showModal() { this.open = true; }, close() { if (!this.open) return; this.open = false; this.dispatchEvent({ type: 'close' }); },
      remove() { const i = body.indexOf(this); if (i >= 0) body.splice(i, 1); }, isConnected: true, buttons: {},
      querySelector(sel) { const id = sel.slice(1); return this.buttons[id] ||= { listeners: {}, addEventListener(t, f) { this.listeners[t] = f; }, focus() {} }; } };
    return d;
  }
  const ctx = {
    console, Event: function (type, init) { this.type = type; this.cancelable = !!(init && init.cancelable); this.defaultPrevented = false; this.preventDefault = () => { if (this.cancelable) this.defaultPrevented = true; }; },
    location: { hash },
    history: { back() { log.back++; } },
    document: { activeElement: null, getElementById: id => body.find(d => d.id === id) || null, querySelector: sel => sel === 'dialog[open]' ? body.find(d => d.open) || null : null,
      createElement: () => dialog(), body: { appendChild: d => body.push(d) } },
    Capacitor: native ? { isNativePlatform: () => true, getPlatform: () => 'android', Plugins: { App: { addListener(name, fn) { listeners[name] = fn; log.added.push(name); }, exitApp() { log.exited++; } } } } : undefined,
  };
  ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../app/exit.js'), 'utf8') + '\nthis.AppExit = AppExit;', ctx, { filename: 'app/exit.js' });
  return { ctx, log, body, listeners };
}
// Not the Android app: nothing is registered.
let t = make('#home', false); assert.equal(t.log.added.length, 0);
// Android app: one backButton listener.
t = make('#home', true); assert.deepEqual(t.log.added, ['backButton']);
// Home: Back asks; a second Back closes the prompt and stays; Exit leaves.
assert.equal(t.listeners.backButton({ canGoBack: false }), 'ask'); assert.equal(t.body.length, 1); assert.equal(t.log.exited, 0);
assert.equal(t.listeners.backButton({ canGoBack: false }), 'stay'); assert.equal(t.body.length, 0); assert.equal(t.log.exited, 0);
t.listeners.backButton({}); t.body[0].buttons.exitStay || t.body[0].querySelector('#exitStay'); t.body[0].querySelector('#exitLeave').listeners.click();
assert.equal(t.log.exited, 1, 'Exit leaves the app'); assert.equal(t.body.length, 0);
t.listeners.backButton({}); t.body[0].querySelector('#exitStay').listeners.click(); assert.equal(t.log.exited, 1, 'Stay keeps the app open'); assert.equal(t.body.length, 0);
// Empty hash counts as home.
t = make('', true); assert.equal(t.listeners.backButton({}), 'ask');
// Other screens: Back goes back, or to home when there is no history. No prompt.
t = make('#module/dsa01', true); assert.equal(t.listeners.backButton({ canGoBack: true }), 'back'); assert.equal(t.log.back, 1); assert.equal(t.body.length, 0);
assert.equal(t.listeners.backButton({ canGoBack: false }), 'home'); assert.equal(t.ctx.location.hash, '#home'); assert.equal(t.body.length, 0);
// Another dialog (such as the update prompt) is closed first, without asking to exit.
t = make('#home', true); const other = { id: 'appUpdateDialog', open: true, listeners: {}, addEventListener(ty, f) { (this.listeners[ty] ||= []).push(f); }, dispatchEvent(e) { (this.listeners[e.type] || []).forEach(f => f(e)); return true; }, close() { this.open = false; this.closed = true; } };
t.body.push(other); assert.equal(t.listeners.backButton({}), 'dialog'); assert.equal(other.closed, true); assert.equal(t.body.filter(d => d.id === 'appExitDialog').length, 0);
// The page loads the module before app.js and the app bundle ships it.
const page = fs.readFileSync(path.join(__dirname, '../app/index.html'), 'utf8'); assert(page.includes('app/exit.js') && page.indexOf('app/exit.js') < page.indexOf('app/app.js'));
assert(fs.readFileSync(path.join(__dirname, 'build-app.js'), 'utf8').includes("'exit.js'"));
console.log('PASS: Back asks before exit only on the home screen; Stay/Exit work; other screens go back; dialogs close first; bundle includes exit.js');
