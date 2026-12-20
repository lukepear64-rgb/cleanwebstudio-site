// Clean Web Studio: mobile menu + contact form (opens the visitor's email app; nothing is stored or sent by this site).
(function () {
  "use strict";

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.hidden = false;
    var setOpen = function (open) {
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) { setOpen(false); toggle.focus(); }
    });
  }

  // Contact form -> pre-filled email
  var form = document.getElementById("preview-form");
  if (!form) return;
  var errorBox = document.getElementById("form-error");
  var to = form.getAttribute("data-to");
  form.noValidate = true;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errorBox.textContent = "";
    var bad = null;
    ["name", "business", "place", "email"].forEach(function (id) {
      var el = document.getElementById(id);
      var ok = el.checkValidity() && el.value.trim() !== "";
      el.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !bad) bad = el;
    });
    var consent = document.getElementById("consent");
    if (!bad && !consent.checked) bad = consent;
    if (bad) {
      var label = document.querySelector('label[for="' + bad.id + '"]');
      errorBox.textContent = bad === consent
        ? "Please tick the box to agree, so I can reply to you."
        : "Please check: " + (label ? label.textContent.replace(/\s*\(.*\)/, "").trim() : "this field") + ".";
      bad.focus();
      return;
    }
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var subject = "Website preview for " + v("business");
    var body =
      "Hi Luke,\n\nI'd like to see a website preview.\n\n" +
      "Name: " + v("name") + "\n" +
      "Business: " + v("business") + "\n" +
      "Town / country: " + v("place") + "\n" +
      "My email: " + v("email") + "\n" +
      (v("site") ? "Current website or social page: " + v("site") + "\n" : "") +
      (v("message") ? "\n" + v("message") + "\n" : "") +
      "\nI agree you can use these details to reply to me and make my preview (privacy policy: https://cleanwebstudio.com/privacy.html).";
    window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    errorBox.textContent = "";
    document.getElementById("form-done").hidden = false;
  });
})();
