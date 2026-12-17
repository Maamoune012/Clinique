const boutonMenu = document.querySelector("#bouton-menu");   // on récupère le bouton ☰ grâce à son id
const menu = document.querySelector("#menu");                // on récupère la barre de menu

boutonMenu.addEventListener("click", function () {           // quand on clique sur le bouton ☰...
  menu.classList.toggle("ouvert");                           // ...on ajoute la classe "ouvert" si elle n'y est pas, on l'enlève si elle y est
}); 
const boutonsFiltre = document.querySelectorAll(".filtre");  // tous les boutons de filtre (une liste de 5 boutons)
const cartes = document.querySelectorAll(".carte-medecin");  // toutes les cartes de médecins (une liste de 6 cartes)

for (const bouton of boutonsFiltre) {                        // pour chaque bouton de la liste...
  bouton.addEventListener("click", function () {             // ...on écoute le clic

    const choix = bouton.dataset.specialite;                 // on lit l'attribut data-specialite du bouton cliqué (ex. "pediatrie")

    for (const carte of cartes) {                            // on passe toutes les cartes une par une
      if (choix === "tous" || carte.dataset.specialite === choix) {  // si on a cliqué "Tous" OU si la carte a la même spécialité...
        carte.style.display = "block";                       // ...on affiche la carte
      } else {                                               // sinon...
        carte.style.display = "none";                        // ...on cache la carte
      }
    }

  });
}    

const formulaire = document.querySelector("#formulaire-rdv"); // le formulaire (il n'existe que sur rendez-vous.html)

if (formulaire) {                                            // on ne fait la suite que si le formulaire existe sur la page

  formulaire.addEventListener("submit", function (evenement) { // quand on clique sur "Envoyer ma demande"...
    evenement.preventDefault();                              // ...on empêche la page de se recharger

    // 1. On lit ce que l'utilisateur a saisi
    const nom = document.querySelector("#nom").value;        // .value = le texte tapé dans le champ
    const prenom = document.querySelector("#prenom").value;
    const telephone = document.querySelector("#telephone").value;
    const specialite = document.querySelector("#specialite").value;
    const date = document.querySelector("#date").value;
    const heure = document.querySelector("#heure").value;
    const accord = document.querySelector("#accord").checked; // .checked = true si la case est cochée, false sinon

    // 2. On vérifie chaque champ et on note les erreurs dans une liste
    const erreurs = [];                                      // une liste vide au départ

    if (nom === "") {                                        // si le nom est vide...
      erreurs.push("Indiquez votre nom.");                   // ...on ajoute un message à la liste
    }
    if (prenom === "") {
      erreurs.push("Indiquez votre prénom.");
    }
    if (telephone.length !== 8 || isNaN(telephone)) {        // si ce n'est pas 8 caractères OU si ce n'est pas un nombre...
      erreurs.push("Le téléphone doit contenir 8 chiffres, sans espace.");
    }
    if (specialite === "") {
      erreurs.push("Choisissez une spécialité.");
    }
    if (date === "") {
      erreurs.push("Choisissez une date.");
    }
    if (heure === "") {
      erreurs.push("Choisissez une heure.");
    }
    if (accord === false) {                                  // si la case n'est pas cochée...
      erreurs.push("Cochez la case pour accepter d'être rappelé(e).");
    }

    // 3. On affiche le résultat
    const zoneErreurs = document.querySelector("#erreurs");  // l'encadré rouge prévu pour les erreurs

    if (erreurs.length > 0) {                                // s'il y a au moins une erreur...
      zoneErreurs.innerHTML = erreurs.join("<br>");          // ...on écrit les messages, un par ligne (<br> = retour à la ligne)
      zoneErreurs.hidden = false;                            // ...et on rend l'encadré visible
    } else {                                                 // sinon, tout est correct :
      document.querySelector("#texte-confirmation").textContent =
        "Merci " + prenom + ". Votre demande en " + specialite +
        " le " + date + " à " + heure + " est bien enregistrée.";  // on fabrique la phrase en collant les morceaux avec +
      formulaire.hidden = true;                              // on cache le formulaire
      zoneErreurs.hidden = true;                             // on cache l'encadré d'erreurs
      document.querySelector("#confirmation").hidden = false; // on affiche le message de confirmation
    }

    console.log("Erreurs trouvées :", erreurs);              // on affiche aussi la liste dans la console (F12)
  });

}
