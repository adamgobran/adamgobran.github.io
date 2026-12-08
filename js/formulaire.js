// Vérification du formulaire de contact.

const formulaire = document.getElementById("contact_form");

function verifierFormulaire(event) {
    // Empêche le rechargement de la page à l'envoi
    event.preventDefault();

    // Propriété value : récupère ce que le visiteur a tapé
    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const statut = document.getElementById("form_status");
    const boutonTheme = document.getElementById("theme_button");

    // Couleurs du message : plus claires si le mode sombre est actif
    let rouge = "#b91c1c";
    let vert = "#15803d";
    if (boutonTheme.textContent === "Mode clair") {
        rouge = "#fca5a5";
        vert = "#86efac";
    }

    // if ... else if ... else : on teste chaque condition dans l'ordre
    if (nom === "") {
        statut.textContent = "Veuillez entrer votre nom.";
        statut.style.color = rouge;
    } else if (email.includes("@") === false) {
        statut.textContent = "Veuillez entrer une adresse email valide.";
        statut.style.color = rouge;
    } else if (email.includes(".") === false) {
        statut.textContent = "Veuillez entrer une adresse email valide.";
        statut.style.color = rouge;
    } else if (message.length < 10) {
        statut.textContent = "Votre message doit contenir au moins 10 caractères.";
        statut.style.color = rouge;
    } else {
        statut.textContent = "Formulaire valide. Démonstration : aucun message n'est envoyé. Pour me contacter, utilisez l'adresse email ci dessus.";
        statut.style.color = vert;
    }
}

// Événement submit : se déclenche quand on clique sur Envoyer
formulaire.addEventListener("submit", verifierFormulaire);
