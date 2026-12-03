/* Tour mode. tour/index.html shows each demo in a frame as index.html?tour=calls (or inbox, receipts, invoices,
   automation, report). In that mode this page shows only that one demo, keeps it autoplaying even when the presenting
   laptop has reduced motion or the Pause motion button set, and keeps the sign-up pop-up out of the frame.
   Without ?tour= in the URL it does nothing. Loaded before boot.js so the page never paints the full site first. */
(function (w, d) {
  var m = /[?&]tour=(calls|inbox|receipts|invoices|automation|report)\b/.exec(location.search);
  if (!m) return;
  var id = "#demo-" + m[1], h = d.documentElement;
  h.removeAttribute("data-intro");
  h.className += " tour";
  var mm = w.matchMedia.bind(w);
  w.matchMedia = function (q) { return /prefers-reduced-motion/.test(q) ? mm("not all") : mm(q); };
  try {
    var gi = Storage.prototype.getItem;
    Storage.prototype.getItem = function (k) { return k === "rh-motion" ? null : gi.call(this, k); };
  } catch (e) {}
  if (w.HTMLDialogElement) { HTMLDialogElement.prototype.showModal = function () {}; HTMLDialogElement.prototype.show = function () {}; }
  // speed: ?speed=0.7 plays every beat and animation in 70% of the time (the tour runs the demos a little faster)
  var sp = /[?&]speed=(0\.\d+|1)\b/.exec(location.search), SPEED = sp ? Math.max(.3, Math.min(1, parseFloat(sp[1]))) : 1;
  if (SPEED < 1 && w.Element && Element.prototype.animate) {
    var ani = Element.prototype.animate;
    Element.prototype.animate = function (kf, o) {
      if (typeof o === "number") o = o * SPEED;
      else if (o && typeof o === "object") {
        o = Object.assign({}, o);
        if (typeof o.duration === "number") o.duration *= SPEED;
        if (o.delay) o.delay *= SPEED;
        if (o.endDelay) o.endDelay *= SPEED;
      }
      return ani.call(this, kf, o);
    };
  }
  // one loop per demo in the tour (inbox and automation loop twice on the site), beats scaled by SPEED
  var RH = w.RH = w.RH || {}, realDemo = null;
  try {
    Object.defineProperty(RH, "demo", { configurable: true,
      get: function () { return realDemo && function (cfg) {
        cfg.loops = 1;
        if (SPEED < 1 && cfg.steps) cfg.steps.forEach(function (s) { if (typeof s.d === "number") s.d = Math.round(s.d * SPEED); });
        return realDemo(cfg);
      }; },
      set: function (v) { realDemo = v; } });
  } catch (e) {}
  var t = "html.tour";
  var css = [
    t + "," + t + " body{background:#051326!important;overflow:hidden!important;scroll-behavior:auto!important}",
    t + " body>*:not(main){display:none!important}",
    t + " main>*:not(#demos){display:none!important}",
    t + " #demos{padding:18px 0!important;margin:0!important;min-height:0!important}",
    t + " #demos .sec-h," + t + " #demos .rail{display:none!important}",
    t + " #demos .wrap{max-width:none!important;width:auto!important;margin:0!important;padding:0 18px!important}",
    t + " #demos .demo:not(" + id + "){display:none!important}",
    t + " " + id + "{margin:0!important;padding-top:4px}",
    t + " " + id + " .demo-head," + t + " " + id + " .demo-cta," + t + " " + id + " .demo-notes," + t + " " + id + " .proto-bar," + t + " " + id + " .stage-foot{display:none!important}",
    t + " " + id + "{padding:14px 0}",
    t + " " + id + " .stage{margin-top:0!important}"
  ].join("\n");
  var s = d.createElement("style"); s.textContent = css; (d.head || h).appendChild(s);
})(window, document);
