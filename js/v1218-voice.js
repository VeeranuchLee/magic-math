/* Just-in-case narration (2026-12-18 clips). One Audio element for the whole page.
   The first tap plays it muted so a later line — after a panel opens, not inside
   that tap — is allowed on iPad. A new line stops the one before it. A missing
   clip, a blocked play(), or sound off is silence. No speechSynthesis. */
(function (root) {
  "use strict";
  var DIR = "assets-runtime/narration/v1218/";
  var SILENT = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
  var audio = null;
  var token = 0;
  var queue = [];
  var source = null;
  var blessed = false;
  var blessing = false;
  var blessGen = 0;
  var live = false;
  var muteOf = null;

  function el() {
    if (!audio) audio = new root.Audio();
    return audio;
  }

  function isMuted() {
    if (typeof muteOf === "function") {
      try { return !!muteOf(); } catch (e) { return false; }
    }
    return !!muteOf;
  }

  function hidden() {
    return !!(root.document && root.document.hidden);
  }

  function gesture() {
    try { return !!(root.navigator.userActivation && root.navigator.userActivation.isActive); }
    catch (e) { return false; }
  }

  function stopSource() {
    if (!source) return;
    try { source.onended = null; source.stop(); } catch (e) {}
    try { source.disconnect(); } catch (e2) {}
    source = null;
  }

  function stopElement() {
    if (!audio) return;
    audio.onended = null;
    audio.onerror = null;
    try { audio.pause(); } catch (e) {}
  }

  function stop() {
    token += 1;
    queue = [];
    muteOf = null;
    live = false;
    stopSource();
    stopElement();
  }

  function runningContext() {
    var S = root.Sound;
    if (!S || typeof S.context !== "function") return null;
    try {
      var ctx = S.context();
      if (ctx && ctx.state === "running") return ctx;
    } catch (e) {}
    return null;
  }

  function stopOtherVoice() {
    var V = root.Voice;
    if (V && typeof V.stop === "function") {
      try { V.stop(); } catch (e) {}
    }
  }

  function playElement(my) {
    if (my !== token || hidden() || isMuted()) { if (my === token) queue = []; live = false; return; }
    var id = queue.shift();
    if (!id) { live = false; return; }
    var a = el();
    var stepped = false;
    function step() {
      if (stepped || my !== token) return;
      stepped = true;
      playElement(my);
    }
    a.muted = false;
    a.onended = step;
    a.onerror = step;
    try { a.pause(); } catch (e) {}
    a.src = DIR + id + ".m4a";
    live = true;
    var p;
    try { p = a.play(); } catch (e2) { live = false; return; }
    if (p && typeof p.catch === "function") p.catch(function () {});
  }

  function playBuffer(ctx, my) {
    if (my !== token || hidden() || isMuted()) { if (my === token) queue = []; live = false; return; }
    var id = queue.shift();
    if (!id) { live = false; return; }
    live = true;
    fetch(DIR + id + ".m4a").then(function (r) {
      if (!r.ok) throw new Error("missing");
      return r.arrayBuffer();
    }).then(function (buf) {
      return ctx.decodeAudioData(buf);
    }).then(function (decoded) {
      if (my !== token || hidden() || isMuted()) return;
      stopSource();
      var src = ctx.createBufferSource();
      src.buffer = decoded;
      src.connect(ctx.destination);
      source = src;
      src.onended = function () {
        if (source === src) source = null;
        if (my === token) playBuffer(ctx, my);
      };
      try { src.start(0); } catch (e) {}
    }).catch(function () {
      if (my === token) playBuffer(ctx, my);
    });
  }

  function start(my) {
    if (my !== token || hidden() || isMuted() || !queue.length) return;
    var ctx = runningContext();
    if (ctx) playBuffer(ctx, my);
    else playElement(my);
  }

  function sayAll(ids, isMuted) {
    muteOf = isMuted || null;
    token += 1;
    var my = token;
    queue = [];
    stopSource();
    if (hidden() || isMuted()) { live = false; stopElement(); return; }
    var i;
    for (i = 0; i < (ids ? ids.length : 0); i++) if (ids[i]) queue.push(ids[i]);
    if (!queue.length) { live = false; stopElement(); return; }
    stopOtherVoice();
    /* A line that starts outside a tap has to wait until the muted unlock
       finishes, or iPad rejects play(). A line inside a tap plays now. */
    if (blessing && !blessed && !gesture()) return;
    blessGen += 1;
    if (audio) audio.muted = false;
    stopElement();
    start(my);
  }

  function say(id, isMuted) {
    if (!id) return;
    sayAll([id], isMuted);
  }

  function bless() {
    if (blessed || blessing || live) return;
    var a;
    try { a = el(); } catch (e) { return; }
    if (!a.paused) return;
    var gen = ++blessGen;
    blessing = true;
    a.muted = true;
    a.onended = null;
    a.onerror = null;
    a.src = SILENT;
    var p;
    try { p = a.play(); } catch (e2) { blessing = false; a.muted = false; return; }
    function finish(ok) {
      if (gen !== blessGen) { blessing = false; return; }
      blessing = false;
      a.muted = false;
      if (ok) {
        try { a.pause(); } catch (e3) {}
        blessed = true;
      }
      if (queue.length) start(token);
    }
    if (p && typeof p.then === "function") p.then(function () { finish(true); }, function () { finish(false); });
    else finish(true);
  }

  if (root.document) {
    root.document.addEventListener("pointerdown", bless, false);
    root.document.addEventListener("touchend", bless, false);
    root.document.addEventListener("visibilitychange", function () {
      if (root.document.hidden) stop();
    });
  }

  root.V1218 = { say: say, sayAll: sayAll, stop: stop };
})(typeof self !== "undefined" ? self : this);
