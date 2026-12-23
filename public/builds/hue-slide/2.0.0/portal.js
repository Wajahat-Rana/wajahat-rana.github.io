// The page's side of the Playgama SDK ("Bridge"). The game talks only to window.HueSlidePortal (Plugins/WebGL/
// HueSlidePortal.jslib, Scripts/Game/Portal), never to the SDK.
//
// One build runs everywhere:
//  - On Playgama (and in its QA tool) the SDK loads first, then the save is read, then Unity starts.
//  - Anywhere else nothing of the SDK is requested or run: no ads, no ad buttons, and the save stays in this browser.
//  - If the SDK is blocked, broken or too slow on Playgama, the game starts without it, exactly like elsewhere.
(function () {
  "use strict";

  // Platforms (the platform_id the host puts in the page address) the SDK is switched on for. Bridge also speaks to
  // other portals; add an id here to use it there.
  var PLATFORMS = ["playgama", "playgama_sandbox", "qa_tool"];
  var SDK_URLS = ["https://bridge.playgama.com/v2/stable/playgama-bridge.js", "playgama-bridge.js"]; // the second ships with the build
  var SCRIPT_TIMEOUT = 2500, START_TIMEOUT = 12000;
  var SAVE_KEY = "save", SAVE_DELAY = 300;
  var LOCAL_KEY = "hueslide.save", OLD_KEY = "hs.save", OLD_SAVE_TIMEOUT = 3000; // the save when there is no SDK
  var INTERSTITIAL_TIMEOUT = 8000, REWARDED_TIMEOUT = 25000; // how long an ad may take to open before the game goes on

  // ---------------------------------------------------------------- sound

  // Unity's audio contexts, noted as they are created so they can be stopped as a whole: while the tab is hidden
  // (Unity stops drawing then, but its audio would keep playing), and while the platform pauses the game or shows an ad.
  // Unity resumes its context by itself on every tap, so resume() is held back too while there is a reason for silence.
  var contexts = [], toResume = [], reasons = {};
  function silent() { return reasons.hidden || reasons.portal; }
  ["AudioContext", "webkitAudioContext"].forEach(function (name) {
    var Original = window[name];
    if (!Original) return;
    window[name] = new Proxy(Original, {
      construct: function (target, args) {
        var context = new target(...args);
        var resume = context.resume;
        context.resume = function () {
          if (!silent()) return resume.call(context);
          if (toResume.indexOf(context) < 0) toResume.push(context);
          return Promise.resolve();
        };
        contexts.push(context);
        if (silent()) hush(context);
        return context;
      }
    });
  });
  function hush(context) {
    if (context.state !== "running") return;
    if (toResume.indexOf(context) < 0) toResume.push(context);
    context.suspend().catch(function () {});
  }
  function silence(reason, on) {
    reasons[reason] = on;
    if (silent()) contexts.forEach(hush);
    else toResume.splice(0).forEach(function (c) { if (c.state !== "closed") c.resume().catch(function () {}); });
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) flushSave();
    silence("hidden", document.hidden);
  });
  window.addEventListener("pagehide", function () { flushSave(); silence("hidden", true); });
  window.addEventListener("pageshow", function () { silence("hidden", document.hidden); });

  // ---------------------------------------------------------------- focus

  // The SDK takes the game's frame losing focus ("blur") as the page being hidden: it pauses and mutes the game until
  // the frame gets a "focus" event back. An ad takes the focus (it is shown in Playgama's page, or in a frame of its
  // own), and nothing hands it back when the ad closes. So the game stayed frozen after ads until a tap happened to
  // focus the frame again, or the tab was hidden and shown (the SDK also listens for that). Unity itself stood still
  // too while unfocused, which "Run In Background" (on since 2.0.0, see WebGLBuild.cs) now prevents.
  //
  // So after every ad, and on every tap or key in the game, the frame takes the focus back, and if the browser won't
  // allow that, the SDK is told so anyway: a page the player can see, just played an ad in or just tapped, is in view.
  var FOCUS_RETRIES = [0, 150, 500, 1200]; // ms after an ad: the focus can come and go while the ad's page closes
  var refocusTimers = [];

  function refocus() {
    if (document.hidden || document.hasFocus()) return;
    var canvas = document.getElementById("unity-canvas");
    try {
      if (canvas) canvas.focus({ preventScroll: true });
      else window.focus();
    } catch (e) { }
    if (!document.hasFocus()) window.dispatchEvent(new FocusEvent("focus")); // what the SDK (and Unity) listen for
  }
  function refocusAfterAd() {
    refocusTimers.splice(0).forEach(clearTimeout);
    FOCUS_RETRIES.forEach(function (ms) { refocusTimers.push(setTimeout(refocus, ms)); });
  }
  // Capture: before the game's own handlers. After the browser's own focus change for this tap, not before it.
  ["pointerdown", "touchstart", "keydown"].forEach(function (type) {
    window.addEventListener(type, function () { setTimeout(refocus, 0); }, { capture: true, passive: true });
  });

  // ---------------------------------------------------------------- starting the SDK

  var bridge = null, listener = null;
  var portal = window.HueSlidePortal = {
    active: false,          // the SDK runs and this is a platform we support
    rewarded: false,        // rewarded ads exist here (else the game shows no ad buttons)
    interstitial: false,
    audio: true,            // the platform allows sound
    paused: false,          // the platform wants the game stopped
    save: "",
    ready: null,            // promise of `active`; never rejects
    listen: function (callback) { listener = callback; },
    write: write,
    readLocal: function () { return localSave() || found; },
    writeLocal: writeLocal,
    showAd: showAd,
    progress: function (percent) { if (portal.active) quietly(function () { bridge.setGameLoadingProgress(percent); }); },
    gameReady: function () { message("game_ready"); },
    message: message
  };

  function tell(event) { if (listener) listener(event); }
  function quietly(action) {
    try {
      var result = action();
      if (result && result.catch) result.catch(function () {});
    } catch (e) { console.warn("[Hue Slide] Playgama SDK: " + e); }
  }
  function after(ms, reason) {
    return new Promise(function (_, reject) { setTimeout(function () { reject(new Error(reason)); }, ms); });
  }

  function loadScript(url) {
    return Promise.race([after(SCRIPT_TIMEOUT, "timed out: " + url), new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = url;
      script.onload = function () { window.bridge ? resolve(window.bridge) : reject(new Error("no bridge in " + url)); };
      script.onerror = function () { reject(new Error("couldn't load " + url)); };
      document.head.appendChild(script);
    })]);
  }

  function start() {
    return loadScript(SDK_URLS[0])
      .catch(function () { return loadScript(SDK_URLS[1]); })
      .then(function (loaded) {
        bridge = loaded;
        bridge.engine = "unity";
        bridge.gameVersion = "2.0.0";
        return bridge.initialize();
      })
      .then(function () {
        if (PLATFORMS.indexOf(bridge.platform.id) < 0) throw new Error("not a supported platform: " + bridge.platform.id);
        return readSave(3);
      });
  }

  // Must the SDK run here at all? Decided from the address alone, before anything of it is requested.
  function onPlaygama() {
    try {
      var id = new URLSearchParams(location.search).get("platform_id");
      return id !== null && PLATFORMS.indexOf(id.toLowerCase()) >= 0;
    } catch (e) { return false; }
  }

  if (onPlaygama()) {
    // The SDK shows Playgama's loading screen; ours stays out of the way unless the game has to start without it.
    document.documentElement.classList.add("portal");
    portal.ready = Promise.race([start(), after(START_TIMEOUT, "SDK start timed out")]).then(function () {
      var ads = bridge.advertisement, platform = bridge.platform, events = bridge.EVENT_NAME;
      portal.rewarded = !!ads.isRewardedSupported;
      portal.interstitial = !!ads.isInterstitialSupported;
      portal.audio = platform.isAudioEnabled !== false;
      platform.on(events.AUDIO_STATE_CHANGED, function (on) {
        portal.audio = !!on;
        tell("audio:" + (on ? 1 : 0));
      });
      platform.on(events.PAUSE_STATE_CHANGED, setPaused);
      setPaused(!!platform.isPaused);
      ads.on(events.INTERSTITIAL_STATE_CHANGED, function (state) { adState("interstitial", state); });
      ads.on(events.REWARDED_STATE_CHANGED, function (state) { adState("rewarded", state); });
      if (platform.language) document.documentElement.setAttribute("data-language", platform.language); // English only so far
      return portal.active = true;
    }).catch(function (error) {
      console.warn("[Hue Slide] Starting without the Playgama SDK: " + (error && error.message || error));
      var overlay = document.getElementById("loading-overlay"); // Playgama's loading screen may be left standing
      if (overlay) overlay.remove();
      document.documentElement.classList.remove("portal");
      portal.active = false;
      return adoptOldSave();
    });
  } else portal.ready = adoptOldSave();

  function setPaused(paused) {
    portal.paused = !!paused;
    silence("portal", portal.paused || !!ad);
    tell("pause:" + (portal.paused ? 1 : 0));
  }

  function message(name, world, level) {
    if (!portal.active) return;
    quietly(function () {
      return world || level ? bridge.platform.sendMessage(name, { world: world, level: level }) : bridge.platform.sendMessage(name);
    });
  }

  // ---------------------------------------------------------------- the save

  var canWrite = false, written = "", waiting = null, saveTimer = 0;

  // Read before Unity starts, so the game has its save from the first frame. If the cloud can't be read, play goes on
  // but nothing is written: a fresh save must never replace the player's real one.
  function readSave(tries) {
    return bridge.storage.get(SAVE_KEY, false).then(function (value) {
      portal.save = written = typeof value === "string" ? value : value ? JSON.stringify(value) : "";
      canWrite = true;
    }, function (error) {
      if (tries > 1) return readSave(tries - 1);
      console.warn("[Hue Slide] The saved game couldn't be read; this session won't be saved: " + error);
    });
  }

  // Several changes in a row become one write; hiding the page or showing an ad writes at once.
  function write(json) {
    waiting = json;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSave, SAVE_DELAY);
  }
  function flushSave() {
    clearTimeout(saveTimer);
    var json = waiting;
    waiting = null;
    if (json === null || json === written || !canWrite || !portal.active) return;
    written = json;
    quietly(function () { return bridge.storage.set(SAVE_KEY, json); });
  }

  // ---------------------------------------------------------------- the save without the SDK

  // Kept in localStorage, which belongs to the whole site. Unity's own PlayerPrefs belong to the exact page address, so
  // on a site that gives every version its own folder each update looked like a new game.
  var found = "";

  function localSave() { // null = never saved here
    try { return localStorage.getItem(LOCAL_KEY); } catch (e) { return null; }
  }

  function writeLocal(json) { // false = the browser won't keep it; the game then uses PlayerPrefs
    found = "";
    try {
      localStorage.setItem(LOCAL_KEY, json);
      return true;
    } catch (e) {
      try { localStorage.removeItem(LOCAL_KEY); } catch (e2) { } // or an old save would win over the newer PlayerPrefs
      return false;
    }
  }

  // Versions up to 1.0.0 saved in PlayerPrefs. The first time a newer one runs on a site, the latest of those saves from
  // any address moves over. Never rejects; resolves to false, the value of `ready` without an SDK.
  function adoptOldSave() {
    if (localSave() !== null) return Promise.resolve(false);
    return Promise.race([readOldSave(), after(OLD_SAVE_TIMEOUT, "timed out")]).then(function (json) {
      if (json && !writeLocal(json)) found = json;
      return false;
    }).catch(function (error) {
      console.warn("[Hue Slide] Couldn't look for an older save: " + (error && error.message || error));
      return false;
    });
  }

  // Unity keeps its files in the IndexedDB database "/idbfs": one PlayerPrefs file per page address, all games together.
  function readOldSave() {
    return new Promise(function (resolve, reject) {
      var open = indexedDB.open("/idbfs"), isNew = false;
      open.onupgradeneeded = function () { isNew = true; open.transaction.abort(); }; // nothing there: don't create it
      open.onerror = function () { isNew ? resolve("") : reject(open.error); };
      open.onsuccess = function () {
        var db = open.result, newest = 0, json = "";
        function done(error) { db.close(); error ? reject(error) : resolve(json); }
        db.onversionchange = function () { db.close(); };
        if (!db.objectStoreNames.contains("FILE_DATA")) return done();
        var cursor = db.transaction("FILE_DATA").objectStore("FILE_DATA").openCursor();
        cursor.onerror = function () { done(cursor.error); };
        cursor.onsuccess = function () {
          var at = cursor.result;
          if (!at) return done();
          if (/\/PlayerPrefs$/.test(at.key) && at.value && at.value.contents) {
            var time = +at.value.timestamp || 1, text = time > newest ? saveInPlayerPrefs(at.value.contents) : "";
            if (text) { newest = time; json = text; }
          }
          at.continue();
        };
      };
    });
  }

  // In a PlayerPrefs file a text is: the key's length and the key, then the value's length (one byte; from 128 on, a
  // byte 128 and four bytes) and the value. Returns "" unless it really is a Hue Slide save.
  function saveInPlayerPrefs(contents) {
    try {
      var bytes = new Uint8Array(contents), key = String.fromCharCode(OLD_KEY.length) + OLD_KEY;
      for (var i = 0; i + key.length < bytes.length; i++) {
        var k = 0;
        while (k < key.length && bytes[i + k] === key.charCodeAt(k)) k++;
        if (k < key.length) continue;
        var at = i + k, size = bytes[at++];
        if (size === 128) {
          size = new DataView(bytes.buffer, bytes.byteOffset).getUint32(at, true);
          at += 4;
        }
        if (at + size > bytes.length) continue;
        var json = new TextDecoder().decode(bytes.subarray(at, at + size));
        if (Array.isArray(JSON.parse(json).levels)) return json;
      }
    } catch (e) { } // not readable as a save
    return "";
  }

  // ---------------------------------------------------------------- ads

  // The ad being shown: {kind, opened, rewarded, timer}. The game always gets exactly one answer per ad ("ad:1" when a
  // rewarded ad was really watched, else "ad:0"), even if the SDK never replies. How often interstitials may appear is
  // the Bridge's decision: one asked for too early simply fails at once.
  var ad = null;

  function showAd(rewarded, placement) {
    var kind = rewarded ? "rewarded" : "interstitial";
    if (!portal.active || ad) return answer(false);
    flushSave();
    ad = { kind: kind, opened: false, rewarded: false };
    ad.timer = setTimeout(finishAd, rewarded ? REWARDED_TIMEOUT : INTERSTITIAL_TIMEOUT);
    silence("portal", true);
    var ads = bridge.advertisement;
    try {
      rewarded ? ads.showRewarded(placement) : ads.showInterstitial(placement);
      var state = rewarded ? ads.rewardedState : ads.interstitialState;
      if (ad && (state === "closed" || state === "failed")) finishAd(); // the SDK ignored the call
    } catch (e) {
      console.warn("[Hue Slide] Ad failed: " + e);
      finishAd();
    }
  }

  function adState(kind, state) {
    if (!ad || ad.kind !== kind) return;
    if (state === "opened") {
      ad.opened = true;
      clearTimeout(ad.timer);
    }
    else if (state === "rewarded") ad.rewarded = true; // the only state that earns the reward; closing alone doesn't
    else if (state === "closed" || state === "failed") finishAd();
  }

  function finishAd() {
    if (!ad) return;
    clearTimeout(ad.timer);
    var watched = ad.rewarded;
    ad = null;
    silence("portal", portal.paused);
    refocusAfterAd();
    answer(watched);
  }

  function answer(watched) { setTimeout(function () { tell("ad:" + (watched ? 1 : 0)); }, 0); } // never from inside the game's own call
})();
