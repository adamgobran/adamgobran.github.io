/* transitions.js - animated page transitions between pages.
   Uses the native Web Animations API (no library). A curtain (.curtain,
   already in each page's HTML) slides up to cover the page before leaving
   and slides away on the next page. Every path has a fail-safe so the
   visitor can never get stuck behind it. Skipped for reduced motion. */
(function () {
  var root = document.documentElement;
  var curtain = document.querySelector(".curtain");
  if (!curtain || !curtain.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.remove("pt-in");
    return;
  }
  var EASE = "cubic-bezier(0.76, 0, 0.24, 1)";

  /* Arriving: the boot script set html.pt-in (curtain covering the page). */
  function reveal() {
    if (!root.classList.contains("pt-in")) return;
    var a = curtain.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }],
      { duration: 650, delay: 60, easing: EASE, fill: "forwards" }
    );
    a.finished.then(function () { root.classList.remove("pt-in"); a.cancel(); });
  }
  reveal();
  window.setTimeout(function () { root.classList.remove("pt-in"); }, 3000); // fail-safe

  /* Leaving: intercept clicks on internal links. */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    if (url.pathname === location.pathname) return; // same page / anchor: normal behaviour
    e.preventDefault();
    try { sessionStorage.setItem("pt", "1"); } catch (err) { /* ignore */ }
    var go = function () { location.href = a.href; };
    curtain.animate(
      [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }],
      { duration: 520, easing: EASE, fill: "forwards" }
    ).finished.then(go);
    window.setTimeout(go, 1200); // fail-safe
  });

  /* Back/forward cache: make sure the curtain is not left covering. */
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) { curtain.getAnimations().forEach(function (an) { an.cancel(); }); root.classList.remove("pt-in"); }
  });
})();
