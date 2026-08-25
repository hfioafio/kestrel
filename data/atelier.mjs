// Page « Atelier » — la méthode de travail. Faits tirés du dépôt « contexte-projets »
// et des règles réellement appliquées aux projets.

export const atelier = {
  title: "L’atelier",
  claim: "Un seul Mac, cinquante-deux dépôts, et une règle : ne rien perdre.",
  lede:
    "Tout est écrit sur une seule machine, en local, sans équipe et sans budget d’infrastructure. " +
    "Ce qui suit n’est pas une profession de foi : ce sont les règles en vigueur, et l’incident qui a " +
    "provoqué chacune d’elles.",

  sections: [
    {
      no: "01",
      title: "Un dépôt qui ne contient aucun code",
      text:
        "La mémoire d’un assistant vit dans son propre dossier et disparaît avec l’abonnement. Un dépôt " +
        "séparé garde donc, en Markdown clair et versionné, ce qu’il faut savoir pour reprendre le travail : " +
        "l’état de chaque projet, les décisions déjà tranchées, les bugs ouverts et les fausses pistes déjà " +
        "explorées. Il est lisible par n’importe quel outil — ou par un humain."
    },
    {
      no: "02",
      title: "Signer ce qu’on modifie",
      text:
        "Toute modification ajoute une entrée datée au journal du projet : qui, quel outil, quand, quels " +
        "fichiers, ce qui a changé et pourquoi, et comment ça a été vérifié — « non vérifié » étant une " +
        "réponse valable. La règle vient d’un incident précis : l’écran d’accueil d’une application iOS a " +
        "été redessiné sans qu’on sache par qui ni quand. Le projet n’avait aucun commit. L’ancienne " +
        "version était définitivement perdue."
    },
    {
      no: "03",
      title: "Vérifier pour de vrai",
      text:
        "Un test qui passe n’est pas une preuve, et du code qui « a l’air bon » encore moins. On lance " +
        "l’application, on la regarde, on fait une capture. Ce qui n’a pas pu être vérifié est écrit comme " +
        "non vérifié. Un exemple : les écrans Tendances d’une app iOS plantaient sur l’appareil réel mais " +
        "jamais en simulateur. La première hypothèse — lenteur, donc watchdog iOS — s’est révélée fausse " +
        "après mesure : les quarante secondes observées venaient de la compilation des shaders Metal du " +
        "simulateur, absente sur l’appareil. L’hypothèse a été abandonnée, pas rhabillée."
    },
    {
      no: "04",
      title: "Une sauvegarde qui tourne toute seule",
      text:
        "Tous les jours à vingt heures, un script parcourt les dépôts, commit ce qui a changé et pousse " +
        "vers GitHub quand un remote existe. Il ne crée jamais de dépôt distant de lui-même : certains " +
        "dossiers sont des clones de projets tiers, les republier serait une faute. Une copie du script est " +
        "gardée dans le dépôt de contexte pour pouvoir le rétablir."
    },
    {
      no: "05",
      title: "Les contraintes, écrites noir sur blanc",
      text:
        "Un MacBook Air M1, un disque qui frôle en permanence le plein, et un compte Apple gratuit — donc " +
        "une application installée sur l’iPhone cesse de fonctionner au bout de sept jours et doit être " +
        "réinstallée. Ces limites ne sont pas des excuses, ce sont des paramètres de conception : c’est " +
        "précisément pour cette raison que Vigil sait dire combien d’octets on peut réellement écrire, et " +
        "que Nova refuse d’embarquer un runtime JavaScript."
    },
    {
      no: "06",
      title: "Ce qui n’est pas construit",
      text:
        "Chaque projet tient une liste des fonctions écartées et de la raison. Nova a refusé un magasin " +
        "d’extensions, la conversion de devises, la synchronisation cloud et l’indexation des marque-pages " +
        "du navigateur. AegisGuard a refusé d’afficher la RAM économisée. Une fonction absente et " +
        "documentée vaut mieux qu’une fonction présente et approximative."
    }
  ],

  numbers: [
    ["1", "machine, un MacBook Air M1"],
    ["52", "dépôts git, sauvegardés chaque jour"],
    ["20 h", "l’heure de la sauvegarde automatique"],
    ["0", "service payant dans la chaîne"]
  ]
};
