// Example sites: mobile menu, today's hours, and a demo order form (nothing is sent).
(function () {
  "use strict";
  var b = document.querySelector(".burger"), l = document.getElementById("links");
  if (b && l) {
    b.hidden = false;
    b.addEventListener("click", function () { var o = !l.classList.contains("open"); l.classList.toggle("open", o); b.setAttribute("aria-expanded", o ? "true" : "false"); });
    l.addEventListener("click", function (e) { if (e.target.closest("a")) { l.classList.remove("open"); b.setAttribute("aria-expanded", "false"); } });
  }
  // highlight today's opening hours
  var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], today = new Date().getDay(), order = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var hit = function (label) {
    var parts = label.split(/\s*[–-]\s*/);
    if (parts.length === 1) return parts[0] === days[today];
    var a = order.indexOf(parts[0]), z = order.indexOf(parts[1]), t = order.indexOf(days[today]);
    return a > -1 && z > -1 && t >= a && t <= z;
  };
  document.querySelectorAll(".hours tr").forEach(function (tr) {
    if (hit(tr.querySelector("th").textContent.trim())) {
      tr.classList.add("today");
      var h = document.querySelector("[data-hours]");
      if (h) h.textContent = tr.querySelector("td").textContent;
    }
  });
  // demo form
  var f = document.getElementById("order-form");
  if (f) f.addEventListener("submit", function (e) {
    e.preventDefault();
    var note = f.querySelector(".note"), bad = null;
    Array.prototype.forEach.call(f.querySelectorAll("[required]"), function (el) {
      var ok = el.type === "checkbox" ? el.checked : el.value.trim() !== "";
      el.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !bad) bad = el;
    });
    if (bad) { note.textContent = bad.type === "checkbox" ? "Please tick the box so we can reply." : "Please fill in every field."; bad.focus(); return; }
    note.textContent = "Thanks! This is an example website, so nothing was sent. On a real site, this message goes straight to the business.";
    f.reset();
  });
})();
