/* contact.js - "Copy email" button (contact.html only).
   Reads the address from the mailto link on the page, copies it and shows
   "Copied" for two seconds. Falls back to a hidden textarea when the
   clipboard API is not available. */
(function () {
  var button = document.getElementById("copy_email");
  var link = document.getElementById("email_link");
  var status = document.getElementById("copy_status");
  if (!button || !link) return;
  var label = button.querySelector(".label");
  var timer;

  function done() {
    label.textContent = "Copied";
    button.classList.add("is-copied");
    if (status) status.textContent = "Email address copied to the clipboard";
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      label.textContent = "Copy email";
      button.classList.remove("is-copied");
      if (status) status.textContent = "";
    }, 2000);
  }

  function fallback(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;opacity:0;top:0;left:0";
    document.body.appendChild(area);
    area.select();
    try { if (document.execCommand("copy")) done(); } catch (e) { /* nothing more to try */ }
    area.remove();
  }

  button.addEventListener("click", function () {
    var text = link.getAttribute("href").replace(/^mailto:/, "");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text); });
    } else {
      fallback(text);
    }
  });
})();
