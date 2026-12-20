// Clean Web Studio home page effects. Only runs when intro.js turned effects on (html.fx).
(function () {
  "use strict";
  var root = document.documentElement;
  if (!root.classList.contains("fx")) return;

  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !("ontouchstart" in window);
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  // ---- reveal on scroll + split headline -------------------------------------------------
  var heading = document.querySelector(".split");
  if (heading) {
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement("span"); w.className = "w";
            var s = document.createElement("span"); s.textContent = part;
            w.appendChild(s); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) { walk(n); }
      });
    };
    walk(heading);
    heading.querySelectorAll(".w > span").forEach(function (s, i) { s.style.transitionDelay = (i * 0.06) + "s"; });
  }
  var start = function () {
    if (heading) heading.classList.add("in");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rv").forEach(function (el, i) {
      if (el.closest(".xhero")) el.style.transitionDelay = (0.25 + i * 0.08) + "s";
      io.observe(el);
    });
  };
  if (window.cwsIntro && !window.cwsIntro.done()) document.addEventListener("cws:intro-done", function () { setTimeout(start, 350); }, { once: true });
  else setTimeout(start, 60);

  // ---- cursor ring, magnetic buttons, tilt + spotlight cards -----------------------------
  if (fine) {
    document.querySelectorAll(".magnet").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .25).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * .35).toFixed(1) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
    document.querySelectorAll(".tilt").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        el.style.transform = "perspective(800px) rotateX(" + (-py * 8).toFixed(2) + "deg) rotateY(" + (px * 10).toFixed(2) + "deg) translateZ(0)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
    document.querySelectorAll(".spot,.tilt").forEach(function (el) {
      el.classList.add("spot");
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

})();
