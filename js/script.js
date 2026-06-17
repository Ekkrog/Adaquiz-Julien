// ════════════════════════════════════════════
//   ADAQUIZ — script.js
//   Certaines fonctions sont déjà écrites.
//   Les fonctions marquées TODO sont à compléter.
// ════════════════════════════════════════════

// ── Sélection des éléments DOM ──────────────
// Ces lignes récupèrent les éléments HTML par leur id.
// Tu n'as pas besoin de les modifier.
//... Crée autant de constantes que d'éléments HTML à récupérer

const btnCommencer = document.getElementById("btn-commencer");
const ecranAccueil = document.getElementById("ecran-accueil");
const ecranQuestion = document.getElementById("ecran-question");
const ecranResultats = document.getElementById("ecran-resultats");
const texteQuestion = document.getElementById("texte-question");
const rep_0 = document.getElementById("0");
const rep_1 = document.getElementById("1");
const rep_2 = document.getElementById("2");
const rep_3 = document.getElementById("3");

const texteScore = document.getElementById("texte-score");
const progressbar = document.getElementById("progression");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");

const partieScore = document.querySelector(".divScore");
let btn_restart = null;

// ── État du quiz ─────────────────────────────
// Ces variables stockent les données en cours de partie.
// Tu n'as pas besoin de les modifier.

let questions = []; // tableau des questions chargées depuis le JSON
let indexCourant = 0; // numéro de la question en cours (commence à 0)
let score = 0; // nombre de bonnes réponses

// ── Chargement du JSON ───────────────────────
// Cette fonction est déjà écrite.
// Elle charge le fichier questions.json et remplit l'écran d'accueil.

fetch("./js/questions.json")
    .then((response) => response.json())
    .then((data) => {
        questions = data;
        progressbar.max = questions.length;
    });

// ── Navigation entre les écrans ──────────────
// Cette fonction est déjà écrite.
// Elle cache tous les écrans puis affiche celui qu'on lui donne.

const afficher = (ecran) => {
    ecranAccueil.classList.add("cache");
    ecranQuestion.classList.add("cache");
    ecranResultats.classList.add("cache");
    ecran.classList.remove("cache");
};

// ════════════════════════════════════════════
//   TODO — Fonctions à compléter
// ════════════════════════════════════════════

// ── TODO : afficherQuestion ──────────────────
// Cette fonction doit afficher la question en cours.
// Elle est appelée au début de chaque nouvelle question.
//
// Ce qu'elle doit faire :
//   1. Récupérer la question courante : questions[indexCourant]
//   2. Mettre à jour la barre de progression
//   3. Mettre à jour le compteur ("Question X / Y")
//   4. Afficher le texte de la question dans #texte-question
//   5. Cacher le bouton "Question suivante"
//   6. Vider #liste-reponses, puis créer un bouton pour chaque réponse
//      Chaque bouton doit appeler verifierReponse() au clic

const afficherQuestion = () => {
    
    rep_0.classList.remove("incorrecte");
    rep_1.classList.remove("incorrecte");
    rep_2.classList.remove("incorrecte");
    rep_3.classList.remove("incorrecte");

    rep_0.classList.remove("correcte");
    rep_1.classList.remove("correcte");
    rep_2.classList.remove("correcte");
    rep_3.classList.remove("correcte");

    progressbar.value = indexCourant;
    texteQuestion.textContent = questions[indexCourant].question;
    let rep = questions[indexCourant].reponses;
    
    for(let i=0; i < rep.length ; i++){
        document.getElementById(i).onclick = () => {verifierReponse(i)};
        document.getElementById(i).textContent = rep[i];
    }
    indexCourant++;
};


const changerCouleurs = (rep) => {
    rep_0.classList.add("incorrecte");
    rep_1.classList.add("incorrecte");
    rep_2.classList.add("incorrecte");
    rep_3.classList.add("incorrecte");

    document.getElementById(rep).classList.remove("incorrecte");

    document.getElementById(rep).classList.add("correcte");

    
}


// ── TODO : verifierReponse ───────────────────
// Cette fonction est appelée quand une apprenante clique sur une réponse.
// Elle reçoit en paramètre l'index de la réponse choisie (0, 1, 2 ou 3).
//
// Ce qu'elle doit faire :
//   1. Récupérer la question courante
//   2. Désactiver tous les boutons de réponse
//   3. Colorier en vert la bonne réponse (ajouter la classe "correcte")
//   4. Si la réponse choisie est mauvaise, la colorier en rouge ("incorrecte")
//   5. Si la réponse est bonne, incrémenter le score
//   6. Afficher le bouton "Question suivante"


const afficherPopup = (texte) => {
    popupText.textContent = texte;
    popup.showModal();
    popup.addEventListener("click", () => { 
        popup.close();
        if(questions[indexCourant]){        
            afficherQuestion();
        }
        else{
            afficherResultats();
        } 
    }, { once: true })

}

const verifierReponse = (indexChoisi) => {
    // Écris ton code ici
    
    let bonneRep = questions[indexCourant - 1].bonne_reponse;

    if(indexChoisi === bonneRep){
        score ++;
        console.log("bonne réponse" + " score : " + score);
        changerCouleurs(indexChoisi);
    }

    else{
        console.log("try again mf");
        changerCouleurs(bonneRep);
    }
    setTimeout(() => {
        if(indexChoisi === bonneRep){
            afficherPopup("20 points pour Serpentard !");
        }
        else{
            afficherPopup("L'ignorance d'un moldu.... Affligeant !");
        }     
    }, 50)
};





// ── TODO : afficherResultats ─────────────────
// Cette fonction est appelée quand toutes les questions ont été répondues.
//
// Ce qu'elle doit faire :
//   1. Afficher le score dans #score-final (ex. "4 / 7")
//   2. Afficher un message dans #message-fin selon le score
//   3. Appeler afficher(ecranResultats) pour passer à l'écran résultats

const restart = () =>{

    //réinitialisation de toutes les variables à zéro !!
    indexCourant = 0;
    score = 0;
    partieScore.removeChild(btn_restart);
    btn_restart=null;
    afficher(ecranAccueil);
}


const afficherResultats = () => {
    // Écris ton code ici
    //affiche l'écran résultat en enlevant le "cache"
    afficher(ecranResultats)
    //vérification que mon score est correct
    console.log(score)

    //modification du HTML avec le score final
    texteScore.textContent = score + " / " + questions.length;

    switch(score) {
    case 0 : document.getElementById("commentaire").textContent = "Triple buse!"; break;
    case 1 : document.getElementById("commentaire").textContent = "Troll !";
    break;
    case 2 : document.getElementById ("commentaire").textContent = "Recalé !";
    break;
    case 3 : document.getElementById ("commentaire").textContent = "Désolant !";
    break;
    case 4 : document.getElementById ("commentaire").textContent = "Piètre !";
    break;
    case 5 : document.getElementById ("commentaire").textContent = "Acceptable !";
    break;
    case 6 : document.getElementById ("commentaire").textContent = "Effort exceptionnel !";
    break;
    case 7 : document.getElementById ("commentaire").textContent = "Optimal !";
    break;
    };
    

    //création du bouton pour Recommencer dans un balise <span> dans la variable btn_restart créé au début du JS
    btn_restart = document.createElement("span");

    //ajout de la classe buttonReset à ce bouton
    btn_restart.classList.add("buttonReset");

    //indique au HTML que le btn_restart est un enfant du noeud partieScore (récupéré en haut du JS)
    partieScore.appendChild(btn_restart);

    //ajoute le texte du bouton
    btn_restart.innerText = "Recommencer";

    //initialise au clic la fonction pour relancer le quizz
    btn_restart.onclick = () => { restart() };
};

// ── TODO : écouteurs d'événements ───────────
// Branche les boutons sur les bonnes fonctions.
//
// À faire :
//   - btn-commencer → afficher l'écran question + appeler afficherQuestion()
//   - btn-suivant   → passer à la question suivante ou aux résultats
//   - btn-rejouer   → remettre indexCourant et score à 0, revenir à l'accueil

// Écris ton code ici
btnCommencer.addEventListener("click", () => {
    (afficher(ecranQuestion), afficherQuestion());

});

