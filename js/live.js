// Home page: live example websites (hero tabs + preview window) and the examples scroll animation. Works with or without motion.
(function () {
  "use strict";
  // scale each iframe so a full-size website fits its frame
  var fit = function (screen) {
    var f = screen.querySelector("iframe"); if (!f) return;
    var w = +screen.getAttribute("data-w"), r = screen.getBoundingClientRect(), k = r.width / w;
    f.style.width = w + "px"; f.style.height = (r.height / k) + "px"; f.style.transform = "scale(" + k + ")";
  };
  var screens = Array.prototype.slice.call(document.querySelectorAll(".screen[data-w]"));
  var ro = new ResizeObserver(function (es) { es.forEach(function (e) { fit(e.target); }); });
  screens.forEach(function (s) {
    ro.observe(s); fit(s);
    var f = s.querySelector("iframe");
    f.addEventListener("load", function () { if (f.getAttribute("src") !== "about:blank") s.classList.add("ready"); });
  });

  // hero tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tabs [role=tab]"));
  var url = document.querySelector(".lurl");
  var show = function (btn, focus) {
    tabs.forEach(function (t) { var on = t === btn; t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; });
    var slug = btn.getAttribute("data-site"), name = btn.getAttribute("data-name");
    screens.forEach(function (s) {
      var f = s.querySelector("iframe"), img = s.querySelector(".still");
      s.classList.remove("ready");
      img.src = "img/" + slug + (s.getAttribute("data-w") === "390" ? "-phone.webp" : "-1200.webp");
      f.src = "samples/" + slug + ".html";
      f.title = "Live example website: " + name;
    });
    if (url) url.textContent = name + " · live preview";
    if (focus) btn.focus();
  };
  tabs.forEach(function (t, i) {
    t.tabIndex = i === 0 ? 0 : -1;
    t.addEventListener("click", function () { show(t); });
    t.addEventListener("keydown", function (e) {
      var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
      if (j === null) return; e.preventDefault(); show(tabs[(j + tabs.length) % tabs.length], true);
    });
  });

  // preview window
  var dlg = document.getElementById("live");
  if (dlg && dlg.showModal) {
    var frame = dlg.querySelector("iframe"), title = dlg.querySelector("#live-title"), nt = dlg.querySelector(".newtab"), opener = null;
    var mode = function (m) {
      dlg.classList.toggle("phone", m === "phone");
      dlg.querySelectorAll(".seg button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-mode") === m ? "true" : "false"); });
    };
    dlg.querySelectorAll(".seg button").forEach(function (b) { b.addEventListener("click", function () { mode(b.getAttribute("data-mode")); }); });
    dlg.querySelector(".close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { frame.src = "about:blank"; document.body.style.overflow = ""; if (opener) opener.focus(); });
    document.querySelectorAll("[data-open]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault(); opener = a;
        var slug = a.getAttribute("data-open");
        title.textContent = a.getAttribute("data-name");
        frame.title = "Live example website: " + a.getAttribute("data-name");
        frame.src = "samples/" + slug + ".html"; nt.href = "samples/" + slug + ".html";
        mode(innerWidth < 640 ? "phone" : "desk");
        document.body.style.overflow = "hidden";
        dlg.showModal();
      });
    });
  }

  // scroll animation: each example tilts up and settles into place as it comes into view (all screen sizes)
  if (!document.documentElement.classList.contains("fx")) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll(".scard"));
  var cur = cards.map(function () { return 0; }), raf = 0;
  var target = function (c) {
    var r = c.getBoundingClientRect(), h = innerHeight;
    var start = h * 0.98, end = h * (innerWidth < 640 ? 0.45 : 0.3);
    return Math.max(0, Math.min(1, (start - r.top) / (start - end)));
  };
  var ease = function (x) { return 1 - Math.pow(1 - x, 3); };
  var loop = function () {
    raf = 0; var moving = false;
    cards.forEach(function (c, i) {
      var t = target(c), d = t - cur[i];
      cur[i] = Math.abs(d) < 0.001 ? t : cur[i] + d * 0.14;
      if (cur[i] !== t) moving = true;
      c.style.setProperty("--p", ease(cur[i]).toFixed(4));
    });
    if (moving) raf = requestAnimationFrame(loop);
  };
  var kick = function () { if (!raf) raf = requestAnimationFrame(loop); };
  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", kick); kick();
})();
