// Fiches longues des six projets phares.
// Toutes les données proviennent des dépôts eux-mêmes (README, Info.plist, API GitHub).

export const flagships = [
  {
    slug: "aria",
    availability: "Téléchargement public — Apple Silicon et Intel, gratuit.",
    name: "Aria",
    kicker: "Dictée vocale et transcription",
    platform: "macOS · Apple Silicon & Intel",
    version: "2.51.0",
    stack: "Electron · React · TypeScript",
    repo: "https://github.com/hfioafio/Aria",
    download: "https://hfioafio.github.io/Aria-Downloads/",
    releases: "https://github.com/hfioafio/Aria-Downloads/releases/latest",
    accent: "#8FA6C4",
    plate: "dark",
    lede: "Maintenez la touche ⌘ droite, parlez, relâchez. Le texte arrive dans l’application ouverte — Mail, Notes, Slack, un navigateur. Hors ligne si vous le voulez.",
    claim: "Votre voix ne quitte pas le Mac.",
    proof: [
      ["2.51.0", "version publiée"],
      ["11", "moteurs de transcription"],
      ["0", "compte à créer"]
    ],
    body: [
      {
        title: "La dictée, partout, sans changer d’application",
        text: "Une pastille flottante affiche l’écoute en temps réel. Le texte est inséré dans l’app active via le presse-papiers et l’API d’accessibilité de macOS. Rien à copier-coller, aucune fenêtre à aller chercher."
      },
      {
        title: "Local d’abord, cloud si vous le décidez",
        text: "Les modèles NVIDIA Parakeet TDT V3, Nemotron Streaming et Whisper (Tiny à Large v3 Turbo) tournent entièrement sur la machine, gratuitement. Si vous préférez un modèle distant — GPT-4o Transcribe, Groq, Deepgram Nova-3, Soniox, ElevenLabs Scribe, Mistral Voxtral — c’est votre propre clé API, chiffrée dans le Trousseau macOS."
      },
      {
        title: "Réunions et identification des locuteurs",
        text: "Glissez un MP3, un WAV, un M4A, un MP4 ou un MOV. La diarisation locale s’appuie sur des empreintes WavLM regroupées par similarité cosinus ; une API peut prendre le relais si vous le souhaitez."
      },
      {
        title: "Fidèle par défaut",
        text: "Les mots reconnus sont conservés tels quels. Les transformations — nettoyage, mise en forme e-mail, points clés — restent des actions explicites, jamais un traitement silencieux appliqué à votre dos."
      },
      {
        title: "Distribution réelle",
        text: "Un dépôt public dédié héberge les binaires signés, leurs empreintes SHA-256 et le manifeste de mise à jour. Aria vérifie l’architecture, le nom de version, la taille et l’empreinte avant d’ouvrir une mise à jour."
      }
    ],
    specs: [
      ["Application", "Electron + React + TypeScript"],
      ["Transcription locale", "sherpa-onnx (Parakeet, Nemotron) · Whisper ONNX"],
      ["Diarisation locale", "WavLM + clustering cosinus"],
      ["Insertion système", "presse-papiers + Accessibilité macOS"],
      ["Secrets", "Trousseau macOS"],
      ["Formats", "MP3 · WAV · M4A · FLAC · OGG · MP4 · MOV"]
    ]
  },

  {
    slug: "nova",
    availability: "Version 0.13.0. Sortie universelle et notarisation en préparation ; dépôt privé.",
    name: "Nova",
    kicker: "Lanceur et recherche pour macOS",
    platform: "macOS · Universal (Apple Silicon + Intel)",
    version: "0.13.0",
    stack: "Swift · AppKit · zéro dépendance",
    repo: "https://github.com/hfioafio/nova",
    accent: "#4FD08A",
    plate: "dark",
    lede: "Une alternative à Spotlight écrite uniquement en Swift et AppKit. Pas d’Electron, pas de runtime JavaScript, aucune dépendance tierce, aucun service distant pour la recherche locale.",
    claim: "Spotlight indexe tout. Nova n’indexe que ce que vous lui montrez.",
    proof: [
      ["0", "dépendance tierce"],
      ["29", "pages de Réglages atteintes directement"],
      ["0,013 ms", "coup de touche sans résultat"]
    ],
    body: [
      {
        title: "Il n’ouvre que les dossiers que vous désignez",
        text: "Par défaut, Nova ne touche à aucun dossier personnel. Vous choisissez les répertoires ; il n’indexe rien d’autre. Les mises à jour passent par FSEvents : un fichier modifié est remplacé directement, un dossier modifié ne remonte que son sous-arbre. Le parcours complet est réservé aux lots d’événements perdus ou ambigus."
      },
      {
        title: "Six portées, un caractère",
        text: "« / » pour les fichiers, « @ » pour les applications, « > » pour les actions et le calcul, « ? » pour le web, « ; » pour l’historique du presse-papiers, « ?? » pour une réponse générée sur l’appareil. Une requête d’un seul caractère saute volontairement l’index de fichiers : trop large pour être utile."
      },
      {
        title: "Des filtres qui se composent",
        text: "type:pdf · kind:image · in:clients · after:7d · before:2026-07-01 · size:>10mb — avec leurs équivalents français dans:, apres:, taille:. Les mêmes filtres servent à la recherche par nom et à la recherche plein texte des documents (texte, Markdown, code, RTF, PDF, plus une extraction Spotlight au mieux pour iWork et Office)."
      },
      {
        title: "Trouver les apps que Spotlight voit et pas les autres",
        text: "Une app en cours de compilation dans ~/Developer/…/build/ est invisible à un parcours direct des dossiers standards. Nova demande une fois à Spotlight, en tâche de fond, la liste des bundles — jamais sur le chemin de la requête. Le filtre compte plus que la requête : sans lui, ce Mac renvoyait huit copies d’Electron.app venues d’un seul node_modules."
      },
      {
        title: "Le presse-papiers qui ne laisse pas de traces",
        text: "L’historique vit en mémoire et n’est jamais écrit sur le disque, sauf demande explicite. Tout ce qu’un gestionnaire de mots de passe marque comme confidentiel (org.nspasteboard.ConcealedType) n’est pas enregistré du tout. La capture est un simple relevé d’entier toutes les 0,7 s ; le contenu n’est lu que si le compteur a bougé."
      },
      {
        title: "Ce qui a été refusé, et pourquoi",
        text: "Pas de magasin d’extensions : un runtime Node et un pont IPC par extension, c’est exactement ce qui rend Raycast plus lent. Pas de conversion de devises : ce serait le premier appel réseau de Nova. Pas de synchronisation cloud ni d’intégrations : chacune est un client réseau avec des identifiants à stocker."
      }
    ],
    specs: [
      ["Langage", "Swift 6 · AppKit"],
      ["Dépendances", "aucune"],
      ["Index", "dossiers choisis par l’utilisateur uniquement"],
      ["Mises à jour", "FSEvents incrémentales"],
      ["IA embarquée", "Apple Foundation Models, sur l’appareil"],
      ["Permission requise", "Accessibilité, et seulement au premier agencement de fenêtre"],
      ["Raccourci", "⌥Espace (configurable)"]
    ]
  },

  {
    slug: "vigil",
    availability: "Build local signé ad hoc. Distribution en préparation ; dépôt privé.",
    name: "Vigil",
    kicker: "Diagnostic et entretien macOS",
    platform: "macOS · Apple Silicon",
    version: "1.0",
    stack: "Swift 6 · SwiftUI · zéro dépendance",
    repo: "https://github.com/hfioafio/app-complete-2",
    accent: "#3B82F6",
    plate: "dark",
    lede: "Une seule application pour surveiller le matériel, cartographier le disque, récupérer de l’espace, désinstaller proprement et auditer la sécurité. Toutes les mesures viennent du noyau : Mach, IOKit, sysctl.",
    claim: "macOS donne trois réponses à « combien reste-t-il ? ». Vigil donne la vraie.",
    proof: [
      ["52", "sondes thermiques lues en 60 ms"],
      ["62 000", "fichiers analysés par seconde"],
      ["12", "familles de menaces documentées"]
    ],
    body: [
      {
        title: "L’espace disque, réconcilié",
        text: "Le Finder affichait 34,9 Go. Réellement libre en POSIX : 10,2 Go. L’écart de 24,8 Go correspondait à 25 Go d’iCloud Drive téléchargés localement — macOS les compte comme disponibles parce qu’il pourrait les évincer, mais l’éviction est paresseuse et arrive après l’échec d’écriture. Vigil rapproche les trois nombres, attribue l’écart à une cause concrète et répond à la seule question qui compte : combien puis-je écrire maintenant."
      },
      {
        title: "Les températures, prises à la bonne source",
        text: "Sur Apple Silicon, les clés historiques du SMC (Tp01, Tg05…) n’existent plus, et énumérer ses 1 500 clés à l’aveugle renvoie des registres de calibration qu’on prendrait pour des degrés — la batterie en ressortait à 40 °C contre 31 °C mesurés par IOKit. Vigil lit IOHIDFamily, qui fournit la valeur et le nom de ce qu’elle mesure. 52 sondes sur un MacBook Air M1, groupées par famille, chacune avec son propre seuil : 95 °C sur un cœur est normal, 70 °C sur un SSD ne l’est pas."
      },
      {
        title: "Sentinelle : constater une fuite, pas un instantané",
        text: "Le Moniteur d’activité montre 3 Go et ne peut pas dire s’ils grimpent depuis ce matin. Vigil relève l’empreinte de chaque processus chaque minute et garde trois heures d’historique. Une fuite n’est déclarée que si les quatre conditions tiennent : +200 Mo et +50 %, croissance monotone à 80 %, et surtout aucun relâchement — le minimum de la seconde moitié doit rester au-dessus du maximum de la première. C’est ce dernier test qui écarte une app qui monte le temps d’une tâche puis redescend. Les seuils sont validés sur dix scénarios construits, dont les quatre faux positifs classiques."
      },
      {
        title: "Qu’est-ce que je perds exactement ?",
        text: "Le panier de suppression classe chaque élément par conséquence réelle : recréé automatiquement, re-téléchargeable, ou irremplaçable — jamais coché d’avance. Un chemin comme ~/Library/Containers/com.amazon.Lassen ne dit rien ; « 638 livres · Bibliothèque Kindle téléchargée » dit tout. Après validation, un reçu nominatif de ce qui est réellement parti, vérifié sur le disque et non déduit d’un code retour. Tout passe par la corbeille, jamais de rm."
      },
      {
        title: "L’usure du support, pas seulement le remplissage",
        text: "Vigil lit le journal SMART/Health du contrôleur NVMe : endurance d’écriture consommée, total écrit et lu depuis la mise en service, heures de fonctionnement, cycles d’alimentation, arrêts brutaux, erreurs irrécupérables, réserve de blocs — puis en tire une projection de durée de vie au rythme d’écriture observé. Il lit aussi Time Machine et les instantanés APFS, et signale le piège classique : une destination de sauvegarde posée sur le disque de démarrage lui-même."
      },
      {
        title: "Qui parle au réseau, et à qui",
        text: "Ni le Moniteur d’activité ni iStat Menus ne répondent : ils montrent des débits, jamais des destinations. Vigil rattache chaque socket à son processus, avec l’état TCP, le service reconnu et la distinction IPv4/IPv6. Les services joignables depuis le réseau sont signalés à part — ce sont les portes d’entrée réelles de la machine."
      }
    ],
    specs: [
      ["Langage", "Swift 6 · SwiftUI"],
      ["Dépendances", "aucune"],
      ["Sources de mesure", "Mach · IOKit · sysctl · SMC · IOHIDFamily · NVMeSMARTLib"],
      ["Modules", "Tableau de bord · Moniteur · Connexions · Processus · Sentinelle · Capteurs · Stockage · Nettoyage · Désinstallation · Sécurité"],
      ["Sécurité", "SIP · FileVault · Gatekeeper · pare-feu · launchd signé · XProtect"],
      ["Ligne de commande", "--diagnostics · --selftest"]
    ]
  },

  {
    slug: "aegisguard",
    availability: "Empaquetée et testée, pas encore publiée sur le Chrome Web Store ; dépôt privé.",
    name: "AegisGuard",
    kicker: "Blocage de publicités et de traqueurs",
    platform: "Chrome · Edge · Brave · Manifest V3",
    version: "20.3",
    stack: "JavaScript · Declarative Net Request",
    repo: "https://github.com/hfioafio/aegisguard",
    accent: "#6E8BFF",
    plate: "light",
    lede: "Un bloqueur local-first pour Chrome MV3, construit autour d’une idée simple : un score de blocage ne justifie jamais de casser une recherche, une réponse, un commentaire, une connexion ou un paiement.",
    claim: "11 176 règles. Aucune métrique inventée.",
    proof: [
      ["11 176", "règles statiques empaquetées"],
      ["546", "règles de déblocage"],
      ["0", "point de télémétrie"]
    ],
    body: [
      {
        title: "La compatibilité comme contrainte, pas comme réglage",
        text: "La version 20.3 conserve la base de blocage de la 20.2 et lui ajoute les exceptions amont, des voies d’autorisation pour les applications critiques et des scripts de page moins invasifs. Un fournisseur anti-bot, une bannière de consentement, un embed social, une carte ou un chat de support cassés par une règle first-party trop large, c’est un bug — pas un compromis acceptable."
      },
      {
        title: "Le détail de la base",
        text: "Sous-ensemble compatible EasyList : 8 500 règles de blocage. Sous-ensemble confidentialité d’uBlock Origin : 848. Sous-ensemble réseau : 513. Aegis Core, les règles first-party qui servent d’ancres de non-régression : 769. Total de blocage : 10 630. S’y ajoute un jeu dédié de 546 règles d’autorisation dérivées d’EasyList, prioritaires sur les blocages génériques."
      },
      {
        title: "Ne pas élargir en silence",
        text: "Une syntaxe de filtre amont non supportée est ignorée, jamais approximée en une règle plus large. Le build ne régénère pas non plus les grandes listes depuis un cache périmé : il faut des données amont fraîches avant d’étendre la base statique."
      },
      {
        title: "Pas de fausses métriques",
        text: "La version de production n’invente ni RAM économisée, ni bande passante préservée, ni décompte historique exhaustif de blocages. C’est un choix : ces chiffres sont la partie la plus vendeuse et la moins vérifiable d’un bloqueur."
      },
      {
        title: "Le module YouTube, isolé et réparable",
        text: "Il s’active indépendamment du blocage général, publie son état de santé au popup, propose une réparation en un clic et ouvre un coupe-circuit après plusieurs échecs. Il ne remplace plus JSON.parse ni XMLHttpRequest globalement : le contrôleur est borné au lecteur et à l’interface publicitaire connue."
      },
      {
        title: "Coût d’exécution mesuré",
        text: "Le service worker est piloté par événements. Le sélecteur d’éléments n’est injecté qu’à la demande. Les interfaces de l’extension cessent de se rafraîchir quand elles sont masquées. Le masquage cosmétique générique est d’abord du CSS ; un MutationObserver n’est créé que si des sélecteurs dynamiques existent réellement, et les applications web sensibles en sont exemptées."
      }
    ],
    specs: [
      ["Plateforme", "Chrome Manifest V3"],
      ["Filtrage réseau", "Declarative Net Request"],
      ["Règles empaquetées", "11 176 (10 630 blocage + 546 déblocage)"],
      ["Règles utilisateur", "locales, hors Chrome Sync"],
      ["Télémétrie", "aucune, aucun envoi d’historique"],
      ["Tests", "fixtures interactives Chromium 144 avec captures"]
    ]
  },

  {
    slug: "shotly",
    availability: "Installée et utilisée quotidiennement. Distribution en préparation ; dépôt privé.",
    name: "Shotly",
    kicker: "Capture d’écran et partage chiffré",
    platform: "macOS · barre de menus",
    version: "1.0",
    stack: "Swift · Vision · WebCrypto",
    repo: "https://github.com/hfioafio/screenshot",
    accent: "#C05CC0",
    plate: "dark",
    lede: "Capture de zone avec loupe et aimantation aux fenêtres, capture à défilement qui s’arrête toute seule, éditeur à quinze outils, OCR sur l’appareil dans 24 langues. Et un partage où le serveur ne voit rien.",
    claim: "Le lien contient la clé. Le serveur ne la reçoit jamais.",
    proof: [
      ["AES-256-GCM", "chiffrement du partage"],
      ["15", "outils d’édition"],
      ["24", "langues reconnues hors ligne"]
    ],
    body: [
      {
        title: "Le partage, en clair sur le principe",
        text: "L’image est scellée sur votre Mac en AES-256-GCM avec une clé de 256 bits tirée au hasard. Le texte chiffré est enveloppé dans une page HTML autonome qui se déchiffre elle-même via WebCrypto. Seule cette page part sur votre stockage : elle ne contient que du chiffré. La clé est placée dans le fragment du lien, la partie après le « # » — que les navigateurs n’envoient jamais au serveur."
      },
      {
        title: "La capture à défilement qui sait s’arrêter",
        text: "Pilotée à la main, ou en automatique : Shotly détecte le recouvrement entre les images successives et s’arrête de lui-même quand la page ne bouge plus."
      },
      {
        title: "Masquage intelligent",
        text: "⌘R détecte et floute automatiquement les adresses e-mail, les numéros de carte validés par l’algorithme de Luhn, les IBAN, les adresses IP, les numéros de téléphone, les clés d’API et les jetons JWT. L’OCR passe par Vision d’Apple, entièrement sur l’appareil, et lit aussi les QR codes et les codes-barres."
      },
      {
        title: "Un éditeur qui se pilote au clavier",
        text: "Sélection, recadrage, flèche, ligne, rectangle, ellipse, stylo, surligneur, texte, compteurs, flou, pixelisation, projecteur, masquage, règle. Raccourcis à une lettre, 1–9 pour l’intensité du flou, ⇧ pour contraindre, annulation illimitée. Style « à main levée » sur les formes, arrière-plans dégradés avec marge, coins arrondis et ombre portée."
      },
      {
        title: "Vit dans la barre de menus",
        text: "Pas d’icône dans le Dock. Après une capture, une vignette flottante propose six actions au survol et se glisse directement dans le Finder, Mail ou Slack."
      }
    ],
    specs: [
      ["Langage", "Swift"],
      ["OCR", "Vision d’Apple, sur l’appareil, 24 langues"],
      ["Chiffrement", "AES-256-GCM, clé 256 bits"],
      ["Déchiffrement", "WebCrypto, dans la page"],
      ["Transmission de la clé", "fragment d’URL, jamais envoyé au serveur"],
      ["Raccourcis", "⌥⇧⌘C · F · G · R · S · O"]
    ]
  },

  {
    slug: "aster",
    availability: "Poids, pipeline et interface web réunis dans un dépôt privé.",
    name: "Aster",
    kicker: "Un modèle de langage, entièrement de zéro",
    platform: "Apple Silicon (MPS) · CUDA · CPU",
    version: "Native",
    stack: "Python · PyTorch",
    repo: "https://github.com/hfioafio/aster",
    accent: "#D9A441",
    plate: "dark",
    lede: "Tokenizer BPE appris sur le corpus du projet, 7 868 672 paramètres initialisés au hasard, pré-entraînés localement sur un Apple M1. Aucun poids Llama, Qwen, Claude ou GPT n’entre dans le checkpoint.",
    claim: "Authentique, et minuscule. Les deux sont écrits noir sur blanc.",
    proof: [
      ["7 868 672", "paramètres"],
      ["≈ 8 M", "tokens de pré-entraînement"],
      ["M1", "machine d’entraînement"]
    ],
    body: [
      {
        title: "Toute la chaîne, dans un seul dépôt",
        text: "Corpus français traçable, tokenizer BPE, Transformer causal, pré-entraînement puis SFT. Les checkpoints de base et conversationnel, la génération autonome et les métriques sont livrés avec, ainsi que l’API, le streaming, l’historique, le RAG, les outils et l’interface web."
      },
      {
        title: "L’honnêteté fait partie du produit",
        text: "« Ce modèle est authentique mais minuscule. Il apprend des formes françaises et des comportements simples, mais il n’a ni les connaissances, ni le raisonnement, ni la robustesse d’un modèle frontière. » C’est écrit dans le README, pas dans une note de bas de page, et la fiche du modèle le détaille."
      },
      {
        title: "Là où il tourne",
        text: "Le runtime vise d’abord Apple Silicon avec PyTorch MPS, puis bascule automatiquement sur CUDA ou CPU pour les machines Intel et AMD. Des fournisseurs Ollama et vLLM sont prévus mais désactivés dans la configuration livrée."
      }
    ],
    specs: [
      ["Architecture", "Transformer causal"],
      ["Paramètres", "7 868 672"],
      ["Tokenizer", "BPE appris sur le corpus du projet"],
      ["Entraînement", "pré-entraînement + SFT, en local"],
      ["Runtime", "PyTorch MPS → CUDA → CPU"],
      ["Livré avec", "API, streaming, RAG, outils, interface web"]
    ]
  }
];
