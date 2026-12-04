// ===== 1. Theme toggle: light or dark =====
const themeButton = document.getElementById("theme_button");

// Switches the "dark" class on the body and updates the button text
function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Mode clair";
        localStorage.setItem("theme", "dark");   // OPTIONAL: remembers the choice
    } else {
        themeButton.textContent = "Mode sombre";
        localStorage.setItem("theme", "light");  // OPTIONAL: remembers the choice
    }
}

// The button may be missing on a page, so we check first
if (themeButton !== null) {
    // Runs the function each time the button is clicked
    themeButton.addEventListener("click", toggleTheme);

    // OPTIONAL: when a page opens, apply the saved choice
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        themeButton.textContent = "Mode clair";
    }
}


// ===== 2. Contact form check =====
const contactForm = document.getElementById("contact_form");

function checkForm(event) {
    // Stops the browser from reloading the page when the form is sent
    event.preventDefault();

    // Reads the three fields; trim() removes spaces at the start and end
    const name = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("form_status");

    if (name === "") {
        status.textContent = "Veuillez entrer votre nom.";
        status.className = "error";
    } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        status.textContent = "Veuillez entrer une adresse email valide.";
        status.className = "error";
    } else if (message.length < 10) {
        status.textContent = "Votre message doit contenir au moins 10 caractères.";
        status.className = "error";
    } else {
        status.textContent = "Formulaire valide. Démonstration : aucun message n'est envoyé. Pour me contacter, utilisez l'adresse email ci dessus.";
        status.className = "success";
    }
}

// This form exists only on the contact page, so we check first
if (contactForm !== null) {
    contactForm.addEventListener("submit", checkForm);
}