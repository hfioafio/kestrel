/* Kestrel — comportements de page. Aucune dépendance. */
(function () {
  "use strict";

  // Barre de navigation : fond seulement après le premier défilement.
  var nav = document.querySelector(".nav");
  if (nav) {
    var stick = function () { nav.classList.toggle("is-stuck", window.scrollY > 24); };
    stick();
    window.addEventListener("scroll", stick, { passive: true });
  }

  // Révélation au défilement.
  var targets = document.querySelectorAll(".rv");
  if (!("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    targets.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var d = e.target.getAttribute("data-delay");
        if (d) e.target.style.transitionDelay = d + "ms";
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  // Filtres du catalogue.
  var filters = document.querySelector("[data-filters]");
  if (filters) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-cat]"));
    var count = document.querySelector("[data-count]");
    filters.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button[data-filter]");
      if (!btn) return;
      var want = btn.getAttribute("data-filter");
      filters.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      var shown = 0;
      cards.forEach(function (c) {
        var ok = want === "all" || c.getAttribute("data-cat") === want;
        c.classList.toggle("is-out", !ok);
        if (ok) shown++;
      });
      if (count) count.textContent = shown;
    });
  }
})();
