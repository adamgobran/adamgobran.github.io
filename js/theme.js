/* theme.js - dark / light theme toggle.
   The first choice is made by the tiny inline script in each page's <head>
   (saved choice, else the system setting, else dark) so there is no flash.
   This file only wires the button and saves the choice. */
(function () {
  var root = document.documentElement;
  var button = document.getElementById("theme_button");
  if (!button) return;
  var meta = document.querySelector('meta[name="theme-color"]');
  var COLORS = { dark: "#070b14", light: "#f5f6f2" };

  // The label names the mode you will switch TO (same logic as the old site).
  function render(theme) {
    var next = theme === "dark" ? "Mode clair" : "Mode sombre";
    button.setAttribute("aria-label", next);
    button.setAttribute("title", next);
    if (meta) meta.setAttribute("content", COLORS[theme]);
  }

  function setTheme(theme, save) {
    root.setAttribute("data-theme", theme);
    render(theme);
    if (save) {
      try { localStorage.setItem("theme", theme); } catch (e) { /* private mode: ignore */ }
    }
  }

  render(root.getAttribute("data-theme") || "dark");

  button.addEventListener("click", function () {
    root.classList.add("theme-anim");
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    window.setTimeout(function () { root.classList.remove("theme-anim"); }, 600);
  });

  // Follow the system setting live, but only while the visitor has not chosen.
  var mq = window.matchMedia("(prefers-color-scheme: light)");
  var onSystem = function (e) {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) { /* ignore */ }
    if (!saved) setTheme(e.matches ? "light" : "dark", false);
  };
  if (mq.addEventListener) mq.addEventListener("change", onSystem);
})();
