const themeButton = document.getElementById("theme_button");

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


if (themeButton !== null) {
    // Runs the function each time the button is clicked
    themeButton.addEventListener("click", toggleTheme);

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        themeButton.textContent = "Mode clair";
    }
}



const contactForm = document.getElementById("contact_form");

function checkForm(event) {
    event.preventDefault();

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

if (contactForm !== null) {
    contactForm.addEventListener("submit", checkForm);
}
