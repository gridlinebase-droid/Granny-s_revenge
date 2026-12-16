// Native glue for the Android and iOS apps. The browser game never loads this file.
// It runs after the game's scripts, so it can use the game's globals (st, mh, opt, mAct, pauseGame, AC_).
(() => {
  'use strict';
  const APP = window.GR_APP, C = window.Capacitor;
  if (!APP || !C) return;
  const { App } = window.capacitorApp, { Haptics } = window.capacitorHaptics, { Preferences } = window.capacitorPreferences,
    { Share } = window.capacitorShare, { SplashScreen } = window.capacitorSplashScreen;
  const android = C.getPlatform() === 'android';
  const quiet = p => p && p.catch && p.catch(() => {});

  // ---------- saves: mirrored into native storage, because the OS may clear a web view's localStorage when space runs low ----------
  const GAME = /^(granny_|gr_)/, MARK = 'granny_app', setItem = Storage.prototype.setItem, removeItem = Storage.prototype.removeItem;
  let frozen = 0;
  Storage.prototype.setItem = function (k, v) {
    const mine = this === localStorage && GAME.test(k);
    if (mine && frozen) return;
    setItem.call(this, k, v);
    if (mine) quiet(Preferences.set({ key: k, value: String(v) }));
  };
  Storage.prototype.removeItem = function (k) {
    removeItem.call(this, k);
    if (this === localStorage && GAME.test(k)) quiet(Preferences.remove({ key: k }));
  };
  APP.restored = (async () => {
    if (localStorage.getItem(MARK)) return false;
    if (!(await Preferences.get({ key: MARK })).value) {   // first run: copy whatever the game has already saved
      for (const k of Object.keys(localStorage)) if (GAME.test(k)) quiet(Preferences.set({ key: k, value: localStorage.getItem(k) }));
      localStorage.setItem(MARK, '1');
      return false;
    }
    // the web view lost its storage: put the native copy back and start again, without letting the fresh game overwrite it
    frozen = 1;
    for (const k of (await Preferences.keys()).keys) {
      if (!GAME.test(k)) continue;
      const { value } = await Preferences.get({ key: k });
      if (value !== null) setItem.call(localStorage, k, value);
    }
    location.reload();
    return true;
  })().catch(() => false);

  // ---------- vibration (iOS web views have no navigator.vibrate) ----------
  window.buzz = ms => {
    if (!opt.hap) return;
    quiet(android ? Haptics.vibrate({ duration: ms }) : Haptics.impact({ style: ms >= 30 ? 'HEAVY' : ms >= 14 ? 'MEDIUM' : 'LIGHT' }));
  };

  // ---------- sharing a room code ----------
  APP.share = text => Share.share({ text }).catch(e => { if (!/cancel/i.test(e && e.message)) throw e; });

  // ---------- privacy policy, readable offline ----------
  let sheet = null;
  APP.privacy = () => {
    if (sheet) return;
    sheet = document.createElement('div');
    sheet.style.cssText = 'position:fixed;inset:0;z-index:60;background:#07090b;color:#e6ecee;display:flex;flex-direction:column;font:15px/1.5 system-ui,sans-serif;' +
      'padding:max(12px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))';
    const body = document.createElement('div');
    body.style.cssText = 'flex:1;overflow:auto;-webkit-overflow-scrolling:touch;max-width:680px;width:100%;margin:0 auto;touch-action:pan-y';
    body.innerHTML = window.GR_PRIVACY || '';
    const close = document.createElement('button');
    close.textContent = 'Close';
    close.style.cssText = 'margin:10px auto 0;min-height:48px;min-width:180px;border:1px solid #9aa6ac;border-radius:3px;background:#1b2227;color:#e6ecee;font:700 16px system-ui,sans-serif';
    close.onclick = APP.closePrivacy;
    sheet.append(body, close);
    // the game listens for touches and keys on the whole window: keep them on the sheet
    for (const ev of ['pointerdown', 'pointerup', 'touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup', 'click', 'keydown'])
      sheet.addEventListener(ev, e => e.stopPropagation(), { passive: true });
    document.body.appendChild(sheet);
  };
  APP.closePrivacy = () => { if (!sheet) return false; sheet.remove(); sheet = null; return true; };

  // ---------- Android back button / gesture ----------
  const tap = sel => {
    for (const el of document.querySelectorAll(sel)) if (el.getClientRects().length) { el.click(); return true; }
    return false;
  };
  APP.back = () => {
    if (APP.closePrivacy()) return;
    if (tap('[data-ol=jobx]') || tap('#lbEc') || tap('#olUI [data-ol=back]') || tap('#olQ')) return;   // #olQ = Leave (asks twice)
    if (st === 'menu' && !mh) { quiet(App.minimizeApp()); return; }
    if (st === 'over') { mAct('menu'); return; }
    for (const type of ['keydown', 'keyup']) dispatchEvent(new KeyboardEvent(type, { key: 'Escape', code: 'Escape' }));
  };
  quiet(App.addListener('backButton', APP.back));

  // ---------- leaving and returning to the app ----------
  // the game restarts its sound on a timer (right for a browser tab); in an app that would keep the music playing in the background
  let away = 0;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (Ctx) {
    const resume = Ctx.prototype.resume;
    Ctx.prototype.resume = function () { return away ? Promise.resolve() : resume.call(this); };
  }
  quiet(App.addListener('appStateChange', ({ isActive }) => {
    away = isActive ? 0 : 1;
    try {
      if (away) { pauseGame(); if (AC_) AC_.suspend(); }
      else if (AC_) AC_.resume();
    } catch (_) {}
  }));

  // the game has drawn: drop the splash screen
  requestAnimationFrame(() => requestAnimationFrame(() => quiet(SplashScreen.hide())));
})();
