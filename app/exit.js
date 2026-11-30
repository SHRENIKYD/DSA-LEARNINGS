/* Android Back button: Back from the home screen asks before closing the app; elsewhere it goes back as usual. */
var AppExit = (function () {
  var started = false;
  function nativeAndroid() { var c = window.Capacitor; return !!(c && c.isNativePlatform && c.isNativePlatform() && c.getPlatform && c.getPlatform() === 'android'); }
  function plugin(name) { var c = window.Capacitor; return c && c.Plugins && c.Plugins[name]; }
  function atHome() { var h = location.hash || '#home'; return h === '#home' || h === '#'; }
  function closeDialog(d) { var e = new Event('cancel', { cancelable: true }); d.dispatchEvent(e); if (!e.defaultPrevented && d.close) d.close(); }
  function ask() {
    var previous = document.activeElement, modal = document.createElement('dialog'); modal.id = 'appExitDialog'; modal.className = 'update-dialog';
    modal.setAttribute('aria-labelledby', 'exitTitle');
    modal.innerHTML = '<h2 id="exitTitle">Exit Interview Mastery?</h2><p>Your progress is saved. You can pick up where you left off.</p><button class="b3" type="button" id="exitStay">STAY</button><button class="b3 ghost" type="button" id="exitLeave">EXIT</button>';
    document.body.appendChild(modal);
    modal.addEventListener('cancel', function (e) { e.preventDefault(); modal.close(); });
    modal.addEventListener('close', function () { modal.remove(); if (previous && previous.isConnected && previous.focus) previous.focus(); });
    modal.querySelector('#exitStay').addEventListener('click', function () { modal.close(); });
    modal.querySelector('#exitLeave').addEventListener('click', function () { var app = plugin('App'); modal.close(); if (app && app.exitApp) app.exitApp(); });
    if (modal.showModal) modal.showModal(); else modal.setAttribute('open', '');
    var stay = modal.querySelector('#exitStay'); if (stay.focus) stay.focus();
  }
  // Returns what the Back press did, so it can be tested.
  function onBack(ev) {
    var mine = document.getElementById('appExitDialog');
    if (mine) { closeDialog(mine); return 'stay'; }
    var open = document.querySelector('dialog[open]');
    if (open) { closeDialog(open); return 'dialog'; }
    if (atHome()) { ask(); return 'ask'; }
    if (ev && ev.canGoBack) { history.back(); return 'back'; }
    location.hash = '#home'; return 'home';
  }
  function init() {
    if (started || !nativeAndroid()) return false;
    var app = plugin('App'); if (!app || !app.addListener) return false;
    started = true; app.addListener('backButton', onBack); return true;
  }
  return { init: init, onBack: onBack };
})();
if (typeof module !== 'undefined') module.exports = AppExit;
if (typeof window !== 'undefined' && typeof document !== 'undefined') AppExit.init();
