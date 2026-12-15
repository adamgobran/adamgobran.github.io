/* nav.js - mobile menu, header hide-on-scroll, scroll progress bar,
   back-to-top. Plain JavaScript, no libraries, works without animation. */
(function () {
  var root = document.documentElement;
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("nav");
  var progress = document.querySelector(".progress");
  var MOBILE = window.matchMedia("(max-width: 860px)");

  /* ---- Mobile menu ------------------------------------------------------ */
  function setMenu(open) {
    if (!toggle) return;
    root.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    if (window.__lenis) { open ? window.__lenis.stop() : window.__lenis.start(); }
    document.body.style.overflow = open ? "hidden" : "";
    if (open && nav) {
      var first = nav.querySelector("a");
      if (first) window.setTimeout(function () { first.focus(); }, 60);
    }
  }
  var isOpen = function () { return root.classList.contains("menu-open"); };

  if (toggle && nav) {
    toggle.addEventListener("click", function () { setMenu(!isOpen()); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") { setMenu(false); toggle.focus(); return; }
      // Keep keyboard focus inside the open menu (header holds every control)
      if (e.key === "Tab") {
        var items = header.querySelectorAll("a[href], button");
        var first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var onResize = function () { if (!MOBILE.matches && isOpen()) setMenu(false); };
    if (MOBILE.addEventListener) MOBILE.addEventListener("change", onResize);
  }

  /* ---- Scroll: progress bar + hide header while scrolling down ---------- */
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    if (header && !isOpen()) {
      var focusInside = header.contains(document.activeElement);
      if (y > lastY + 6 && y > 160 && !focusInside) header.classList.add("is-hidden");
      else if (y < lastY - 6 || y < 100) header.classList.remove("is-hidden");
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  if (header) header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });
  onScroll();

  /* ---- Back to top (footer button) -------------------------------------- */
  var top = document.getElementById("back_top");
  if (top) top.addEventListener("click", function () {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
