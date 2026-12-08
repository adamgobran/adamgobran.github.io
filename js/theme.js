// Mode sombre

// Sélection des éléments par leur identifiant (getElementById)
const bouton = document.getElementById("theme_button");
const page = document.getElementById("page");

// Sélection de plusieurs éléments à la fois : ces méthodes renvoient une collection
const sections = document.getElementsByTagName("section");
const titresPage = document.getElementsByClassName("titre_page");
const titres2 = document.getElementsByTagName("h2");
const titres3 = document.getElementsByTagName("h3");
const liens = document.getElementsByClassName("lien");

// Fonction avec paramètres : elle applique les couleurs reçues à toute la page
function appliquerCouleurs(fond, texte, carte, ombre, titre) {
    // Propriété style : les noms CSS avec tiret s'écrivent en camelCase
    page.style.backgroundColor = fond;
    page.style.color = texte;

    // Boucle for : on parcourt la collection comme un tableau, avec un indice i
    for (let i = 0; i < sections.length; i++) {
        sections[i].style.backgroundColor = carte;
        sections[i].style.boxShadow = ombre;
    }

    for (let i = 0; i < titresPage.length; i++) {
        titresPage[i].style.color = titre;
    }

    for (let i = 0; i < titres2.length; i++) {
        titres2[i].style.color = titre;
    }

    for (let i = 0; i < titres3.length; i++) {
        titres3[i].style.color = titre;
    }

    for (let i = 0; i < liens.length; i++) {
        liens[i].style.color = titre;
    }
}

// Fonction exécutée à chaque clic sur le bouton
function changerTheme() {
    // Le texte du bouton indique le mode actuel
    if (bouton.textContent === "Mode sombre") {
        appliquerCouleurs("#0b1120", "#cbd5e1", "#152033", "0 4px 10px #05080f", "#f8fafc");
        bouton.textContent = "Mode clair";
    } else {
        appliquerCouleurs("#e9edf2", "#334155", "#ffffff", "0 4px 10px #c9d1dc", "#0f172a");
        bouton.textContent = "Mode sombre";
    }
}

// Événement click : le nom de la fonction est écrit sans parenthèses
bouton.addEventListener("click", changerTheme);
