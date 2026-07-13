// ════════════════════════════════════════════
//   ADAQUIZ — script.js
// ════════════════════════════════════════════

// ── Sélection des éléments DOM ──────────────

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

let btn_restart = null; //créé le bouton "Recommencer" utilisé plus tard






// ── État du quiz ─────────────────────────────

let questions = []; // tableau des questions chargées depuis le JSON
let indexCourant = 0; // numéro de la question en cours (commence à 0)
let score = 0; // nombre de bonnes réponses






// ── Chargement du JSON ───────────────────────
// Cette fonction charge le fichier questions.json, et donne sa taille max à la progress bar 

fetch("./js/questions.json")
    .then((response) => response.json())
    .then((data) => {
        questions = data;
        progressbar.max = questions.length;
    });

    
// ── Navigation entre les écrans ──────────────
// Cette fonction cache tous les écrans puis affiche celui qu'on lui donne.

const afficher = (ecran) => {
    ecranAccueil.classList.add("cache");
    ecranQuestion.classList.add("cache");
    ecranResultats.classList.add("cache");
    ecran.classList.remove("cache");
};







// ════════════════════════════════════════════
// ============================================
// ════════════════════════════════════════════

// ── Affichage et chargement des questions ──────────────

const afficherQuestion = () => {
    
    rep_0.classList.remove("incorrecte");  //enlève class incorrecte pour éviter un suraffichage de couleur
    rep_1.classList.remove("incorrecte");  //enlève class incorrecte pour éviter un suraffichage de couleur
    rep_2.classList.remove("incorrecte");  //enlève class incorrecte pour éviter un suraffichage de couleur
    rep_3.classList.remove("incorrecte");  //enlève class incorrecte pour éviter un suraffichage de couleur

    rep_0.classList.remove("correcte");  //enlève class correcte pour éviter un suraffichage de couleur
    rep_1.classList.remove("correcte");  //enlève class correcte pour éviter un suraffichage de couleur
    rep_2.classList.remove("correcte");  //enlève class correcte pour éviter un suraffichage de couleur
    rep_3.classList.remove("correcte");  //enlève class correcte pour éviter un suraffichage de couleur

    progressbar.value = indexCourant;  //met à jour la valeur de la barre de progression
    texteQuestion.textContent = questions[indexCourant].question;  //affiche la question en cours
    let rep = questions[indexCourant].reponses;  //charge les différentes réponses


    //boucle qui ajoute un event pour appeler la fonction vérifierReponse(), et met à jour le texte de réponse
    //L'id des boutons reponse allant de 0 à 3, l'index i sert pour parcourir la boucle et trouver les ID
    for(let i=0; i < rep.length ; i++){
        document.getElementById(i).onclick = () => {verifierReponse(i)};
        document.getElementById(i).textContent = rep[i];
    }

    //question suivante
    indexCourant++;
};






// ── Change les couleurs par bonnes / mauvaises réponses ──────────────
const changerCouleurs = (rep) => {

    //ajoute à tous les boutons réponse la class "incorrecte"
    rep_0.classList.add("incorrecte");
    rep_1.classList.add("incorrecte");
    rep_2.classList.add("incorrecte");
    rep_3.classList.add("incorrecte");

    //enlève la classe incorrecte de la bonne réponse (colore en rouge)
    document.getElementById(rep).classList.remove("incorrecte");

    //ajoute la class correcte à la bonne réponse (colore en vert)
    document.getElementById(rep).classList.add("correcte");

    
}





// ── Affichage du popup ───────────────────
//reçoit en paramètre un texte à afficher (ex: "10 points pour Gryffondor")
const afficherPopup = (texte) => {
    
    popupText.textContent = texte;  //mets à jour le texte du popup en HTML (<dialog>)
    popup.showModal();  //affiche le popup
    
    //ajoute un évènement au popup pour soit passer à la question suivante s'il en reste ou afficher les résultats si on est au bout de la liste de questions
    popup.addEventListener("click", () => { 
        popup.close();
        if(questions[indexCourant]){        
            afficherQuestion();
        }
        else{
            afficherResultats();
        } 
    }, { once: true })   //once: true => permet de faire en sorte que l'event sr supprime de lui-même après une utilisation (on dirait de la magie)

}





// ── verifierReponse ────────────────────────────
// Cette fonction est appelée quand une apprenante clique sur une réponse.
// Elle reçoit en paramètre l'index de la réponse choisie (0, 1, 2 ou 3).


const verifierReponse = (indexChoisi) => {
    
    
    let bonneRep = questions[indexCourant - 1].bonne_reponse;  //identifie la bonne réponse dans le JSON (index - 1 car index++ à la fin de la fonction afficher question)


    //dans les faits le if ne pourrait servir que pour le score
    if(indexChoisi === bonneRep){  //si c'est la bonne réponse
        score ++;  //on augmente le score
        changerCouleurs(indexChoisi);  //on change la couleur en passant en paramètre l'index choisi
    }

    else{
        console.log("try again mf");
        changerCouleurs(bonneRep);
    }


    //donne du temps au navigateur (50ms) pour intégrer les nouvelles classes de changement de couleur de réponse
    setTimeout(() => {
        if(indexChoisi === bonneRep){ //si c'est la bonne réponse
            afficherPopup("20 points pour Serpentard !");  //on donne des points à la best house
        }
        else{ //sinon
            afficherPopup("L'ignorance d'un moldu.... Affligeant !");  //on rabaisse le joueur
        }     
    }, 50)  //50 pour le temps en ms
};





// ── TODO : afficherResultats ─────────────────
// Cette fonction est appelée quand toutes les questions ont été répondues.
//
// Ce qu'elle doit faire :
//   1. Afficher le score dans #score-final (ex. "4 / 7")
//   2. Afficher un message dans #message-fin selon le score
//   3. Appeler afficher(ecranResultats) pour passer à l'écran résultats





// ── Redémarrage du jeu ─────────────────
//cette fonction permet une remise à zéro des éléments essentiels, pour permettre une rejouabilité sans fin
const restart = () =>{

    //réinitialisation de toutes les variables à zéro !!
    indexCourant = 0;  //celle là pour repartir à la question 1 (0 dans le tableau)
    score = 0;  //celle là pour éviter qu'on ait des points en plus 
    partieScore.removeChild(btn_restart);  //celle-ci enlève le bouton recommencer
    btn_restart=null;  //et celle là lui redonne sa valeur initiale, le néant
    afficher(ecranAccueil);  //retour à l'accueil
}






// ──    afficherResultats ─────────────────
// Cette fonction est appelée quand toutes les questions ont été répondues.

const afficherResultats = () => {
    //affiche l'écran résultat en enlevant le "cache"
    afficher(ecranResultats)
    //vérification que mon score est correct
    console.log(score)

    //modification du HTML avec le score final
    texteScore.textContent = score + " / " + questions.length;

    switch(score) {
    case 0 : document.getElementById("commentaire").textContent = "Triple buse!"; 
    break;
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

// ── écouteurs d'événements ───────────
btnCommencer.addEventListener("click", () => {
    (afficher(ecranQuestion), afficherQuestion());  //le bouton commencer appelle deux fonctions : on affiche l'écran question, puis on affiche la première question

});

