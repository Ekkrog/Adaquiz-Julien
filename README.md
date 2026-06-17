[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/rLo6X3-f)
# Quizz sur la thématique Harry Potter
Ce quizz vous présente la thématique Harry Potter, le niveau est moyen, difficile si la joueuse n'a vu que les films.    

Le quizz est présenté de manière humoristique, et ne démontre aucunement le niveau d'intelligence des participants.  
  
Veuillez noter qu'aucune tante n'a été blessée pendant la réalisation du Quizz. Toute ressemblance avec la réalité ne serait que fortuite et ne saurait entrainer aucun recours juridique.

>Le quizz a été développé en Mobile First, mais s'affiche parfaitement sur toutes les tailles d'écrans.


# Lancer le projet en local

Après téléchargement du repo, l'ouvrir avec un serveur
```bash
npx live-server
```

Ouvrir ensuite `http://localhost:8080`.

> ⚠️ Ne pas ouvrir `index.html` directement dans le navigateur — `fetch` ne fonctionne pas sans serveur local.


# Description du programme
## HTML
Le fichier `index.html` présente trois partie :  
 - ecran-accueil, qui affiche le commencement du programme
 - ecran-question, qui permet l'affichage des questions et des boutons de réponses
 - ecran-resultats, qui vient gérer l'affichage des résultats et la possibilité de recommencer le quizz

 ## JS
 ### Questions.json
 le fichier `questions.json` contient les questions du quizz, pour en ajouter, il suffit de les dupliquer et d'en changer l'id, la question, les réponses et l'id de la bonne réponse (attention un tableau se lit à partir de 0)  
### script.js
 Le fichier `script.js` gère tout le dynamisme du quizz. on y retrouve :
  - le chargement du fichier JSON
  - la navigation entre les différentes sections
  - l'affichage des questions
  - la validation des réponses
  - l'incrémentation du score
  - l'affichage des résultats

> Pour plus de détails, se référer au code, pour l'occasion commenté de A à Z.

## CSS
Le fichier `style.css` regroupe toute la mise en page du Quizz, il a été pensé pour être utilisé autant sur mobile que sur pc ou écran 4K.

## Visuel de Travail Smartphone
> Visuels de travail conçus sur PenPot, très fidèles au rendu final

### Accueil
![Capture d'écran du projet](./assets/Page%20accueil%20-%20Smartphone.png) 

### Questions

![Capture d'écran du projet](./assets/Page%20questions%20-%20Smartphone.png)

### Résultats
![Capture d'écran du projet](./assets/Résultats-%20Smartphone.png)



## Visuel de Travail PC 

### Accueil
![Capture d'écran du projet](./assets/Page%20accueil%20-%20PC%201920x1080.png) 

### Questions

![Capture d'écran du projet](./assets/Page%20questions%20-%20PC%201920x1080.png)

### Résultats
![Capture d'écran du projet](./assets/Résultats%20-%20PC%201920x1080.png)

