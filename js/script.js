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
    
/*     rep_0.classList.remove("incorrecte");
    rep_1.classList.remove("incorrecte");
    rep_2.classList.remove("incorrecte");
    rep_3.classList.remove("incorrecte");

    rep_0.classList.remove("correcte");
    rep_1.classList.remove("correcte");
    rep_2.classList.remove("correcte");
    rep_3.classList.remove("correcte"); */

    progressbar.value = indexCourant;
    texteQuestion.textContent = questions[indexCourant].question;
    let rep = questions[indexCourant].reponses;
    for (let i = 0; i < rep.length;i++) {
        document.getElementById(i).textContent = rep[i];
        console.log(rep[i]);
        document.getElementById(i).addEventListener("click", () => {
            verifierReponse(i);
        });
    } indexCourant++;
};


    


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

const verifierReponse = (indexChoisi) => {
    let bonneRep = questions[indexChoisi].bonne_reponse;
    if (indexChoisi === bonneRep) {
        console.log("bien joué chacal)");
    } else {
        console.log("t'es une merde");
    };

    if (questions[indexCourant]) {
        afficherQuestion();
    }
    else {
        afficherResultats();
    }
};
 

    // if ()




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
    indexChoisi = 0;
    partieScore.removeChild(btn_restart);
    btn_restart=null;
    afficher(ecranAccueil);
}


const afficherResultats = () => {
    afficher(ecranResultats);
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

