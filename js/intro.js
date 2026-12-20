// Runs before the page paints: turns effects on (unless the visitor prefers reduced motion) and plays the intro once per visit.
(function () {
  var d = document.documentElement;
  d.classList.add("js");
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  d.classList.add("fx");
  var seen = false;
  try { seen = sessionStorage.getItem("cws-intro") === "1"; sessionStorage.setItem("cws-intro", "1"); } catch (e) {}
  if (seen) return;
  d.classList.add("intro");
  var done = false, t1, t2;
  var finish = function () {
    if (done) return; done = true; clearTimeout(t1);
    d.classList.add("intro-out");
    t2 = setTimeout(function () { d.classList.remove("intro", "intro-out"); }, 1050);
    document.dispatchEvent(new Event("cws:intro-done"));
  };
  window.cwsIntro = { finish: finish, done: function () { return done; } };
  t1 = setTimeout(finish, 1900);
  document.addEventListener("pointerdown", finish, { once: true });
  document.addEventListener("keydown", finish, { once: true });
})();
