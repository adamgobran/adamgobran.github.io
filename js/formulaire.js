/* formulaire.js - contact form validation (contact.html only).
   There is NO backend: a valid form only shows a demo message, nothing is
   sent. Rules are the same as before: name required, email with "@" and ".",
   message of at least 10 characters. Messages are shown under each field and
   announced to screen readers; focus moves to the first invalid field. */
(function () {
  var form = document.getElementById("contact_form");
  if (!form) return;
  var status = document.getElementById("form_status");

  var rules = {
    nom: {
      message: "Veuillez entrer votre nom.",
      ok: function (v) { return v.trim() !== ""; }
    },
    email: {
      message: "Veuillez entrer une adresse email valide.",
      ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
    },
    message: {
      message: "Votre message doit contenir au moins 10 caractères.",
      ok: function (v) { return v.trim().length >= 10; }
    }
  };

  // Show or clear the error of one field. Returns true when the field is valid.
  function check(id) {
    var input = document.getElementById(id);
    var error = document.getElementById(id + "_error");
    var valid = rules[id].ok(input.value);
    input.setAttribute("aria-invalid", valid ? "false" : "true");
    error.textContent = valid ? "" : rules[id].message;
    return valid;
  }

  // Once a field has been flagged, re-check it live so the error clears as soon as it is fixed.
  Object.keys(rules).forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener("blur", function () { if (input.value !== "") check(id); });
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") check(id);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // never reload / never send anything
    var firstInvalid = null;
    Object.keys(rules).forEach(function (id) {
      if (!check(id) && !firstInvalid) firstInvalid = document.getElementById(id);
    });
    status.classList.remove("is-error");
    if (firstInvalid) {
      status.textContent = "";
      firstInvalid.focus();
      return;
    }
    status.textContent = "Formulaire valide. Démonstration : aucun message n'est envoyé. Pour me contacter, utilisez l'adresse email ci dessus.";
  });
})();
