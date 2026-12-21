// CPGE — Étape 2 (SII, MPSI et PTSI) : Analyse fonctionnelle, chaînes d'information et de puissance.
// Contenu rédigé par Claude à partir du programme officiel de SII (2021). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
// Nombre affiché à la française, sans erreur d'arrondi binaire (6 décimales au plus).
const fr = (x) => String(Math.round(x * 1e6) / 1e6).replace(".", ",");
const opts = (bonne, pieges, secours) => {
  const o = [String(bonne)];
  for (const p of [...pieges, ...secours]) { if (o.length >= 4) break; if (!o.includes(String(p))) o.push(String(p)); }
  return o;
};

const LEG = [
  { c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" },
  { c: "v", x: "chaîne d'information" }, { c: "o", x: "chaîne de puissance" },
];

// --- Schémas (fond noir : traits blancs) ---
const ARROW = "<defs><marker id=\"fl\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#fff\"/></marker></defs>";
const box = (x, y, w, h, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="${c}" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + h / 2 + 4}" fill="#fff" font-size="11" text-anchor="middle">${t}</text>`;
const fl = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="1.3" marker-end="url(#fl)"/>`;

const SVG_CHAINES = `<svg viewBox="0 0 340 215" width="340" xmlns="http://www.w3.org/2000/svg">${ARROW}`
  + `<text x="4" y="13" fill="#c792ff" font-size="12">Chaîne d'information</text>`
  + box(4, 22, 92, 30, "#c792ff", "Acquérir") + box(124, 22, 92, 30, "#c792ff", "Traiter") + box(244, 22, 92, 30, "#c792ff", "Communiquer")
  + fl(96, 37, 122, 37) + fl(216, 37, 242, 37)
  + `<polyline points="290,52 290,80 126,80 126,124" fill="none" stroke="#fff" stroke-width="1.3" marker-end="url(#fl)"/><text x="200" y="74" fill="#fff" font-size="11" text-anchor="middle">ordres</text>`
  + `<text x="4" y="110" fill="#ffa53a" font-size="12">Chaîne de puissance</text>`
  + box(2, 126, 76, 30, "#ffa53a", "Alimenter") + box(88, 126, 76, 30, "#ffa53a", "Distribuer") + box(174, 126, 76, 30, "#ffa53a", "Convertir") + box(260, 126, 78, 30, "#ffa53a", "Transmettre")
  + fl(78, 141, 86, 141) + fl(164, 141, 172, 141) + fl(250, 141, 258, 141)
  + fl(299, 156, 299, 182) + `<text x="292" y="200" fill="#fff" font-size="11" text-anchor="end">Agir sur la matière d'œuvre</text>`
  + `<line x1="50" y1="96" x2="50" y2="55" stroke="#c792ff" stroke-width="1.3" stroke-dasharray="4 3"/><polygon points="50,53 46,61 54,61" fill="#c792ff"/><text x="57" y="72" fill="#c792ff" font-size="11">mesures</text>`
  + `</svg>`;

const SVG_BETE = `<svg viewBox="0 0 340 190" width="340" xmlns="http://www.w3.org/2000/svg">`
  + `<ellipse cx="75" cy="40" rx="68" ry="26" fill="none" stroke="#4ea4ff" stroke-width="1.5"/><text x="75" y="36" fill="#fff" font-size="11" text-anchor="middle">À qui rend-il</text><text x="75" y="50" fill="#fff" font-size="11" text-anchor="middle">service ?</text>`
  + `<ellipse cx="265" cy="40" rx="68" ry="26" fill="none" stroke="#4ea4ff" stroke-width="1.5"/><text x="265" y="36" fill="#fff" font-size="11" text-anchor="middle">Sur quoi</text><text x="265" y="50" fill="#fff" font-size="11" text-anchor="middle">agit-il ?</text>`
  + `<ellipse cx="170" cy="98" rx="62" ry="22" fill="none" stroke="#35d07f" stroke-width="1.8"/><text x="170" y="102" fill="#fff" font-size="12" text-anchor="middle">Système</text>`
  + `<path d="M75,66 Q100,150 170,150 Q240,150 265,66" fill="none" stroke="#fff" stroke-width="1.3"/>`
  + `<rect x="80" y="156" width="180" height="28" rx="4" fill="none" stroke="#ff5a5a" stroke-width="1.5"/><text x="170" y="174" fill="#fff" font-size="11" text-anchor="middle">Dans quel but ? (le besoin)</text>`
  + `</svg>`;

const SVG_BDD = `<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">`
  + `<rect x="110" y="8" width="120" height="40" fill="none" stroke="#fff" stroke-width="1.5"/><text x="170" y="24" fill="#fff" font-size="11" text-anchor="middle">«block»</text><text x="170" y="40" fill="#fff" font-size="12" text-anchor="middle">Portail</text>`
  + `<polygon points="170,48 165,56 170,64 175,56" fill="#fff"/><line x1="170" y1="64" x2="170" y2="80" stroke="#fff"/><line x1="55" y1="80" x2="285" y2="80" stroke="#fff"/>`
  + `<line x1="55" y1="80" x2="55" y2="100" stroke="#fff"/><line x1="170" y1="80" x2="170" y2="100" stroke="#fff"/><line x1="285" y1="80" x2="285" y2="100" stroke="#fff"/>`
  + `<rect x="5" y="100" width="100" height="40" fill="none" stroke="#ffa53a" stroke-width="1.5"/><text x="55" y="116" fill="#fff" font-size="11" text-anchor="middle">«block»</text><text x="55" y="132" fill="#fff" font-size="11" text-anchor="middle">Moteur</text>`
  + `<rect x="120" y="100" width="100" height="40" fill="none" stroke="#c792ff" stroke-width="1.5"/><text x="170" y="116" fill="#fff" font-size="11" text-anchor="middle">«block»</text><text x="170" y="132" fill="#fff" font-size="11" text-anchor="middle">Carte de commande</text>`
  + `<rect x="235" y="100" width="100" height="40" fill="none" stroke="#ffa53a" stroke-width="1.5"/><text x="285" y="116" fill="#fff" font-size="11" text-anchor="middle">«block»</text><text x="285" y="132" fill="#fff" font-size="11" text-anchor="middle">Vantail</text>`
  + `</svg>`;

const SVG_REND = `<svg viewBox="0 0 340 90" width="340" xmlns="http://www.w3.org/2000/svg">${ARROW}`
  + fl(2, 40, 30, 40) + `<text x="4" y="30" fill="#fff" font-size="11">Pa</text>`
  + box(32, 25, 80, 30, "#ffa53a", "Moteur") + `<text x="72" y="72" fill="#ffa53a" font-size="11" text-anchor="middle">η1</text>`
  + fl(112, 40, 128, 40)
  + box(130, 25, 80, 30, "#ffa53a", "Réducteur") + `<text x="170" y="72" fill="#ffa53a" font-size="11" text-anchor="middle">η2</text>`
  + fl(210, 40, 226, 40)
  + box(228, 25, 80, 30, "#ffa53a", "Poulies") + `<text x="268" y="72" fill="#ffa53a" font-size="11" text-anchor="middle">η3</text>`
  + fl(308, 40, 336, 40) + `<text x="312" y="30" fill="#fff" font-size="11">Pu</text>`
  + `</svg>`;

const SVG_REND2 = `<svg viewBox="0 0 300 90" width="300" xmlns="http://www.w3.org/2000/svg">${ARROW}`
  + fl(2, 40, 40, 40) + `<text x="4" y="30" fill="#fff" font-size="11">Pa = U × I</text>`
  + box(42, 25, 90, 30, "#ffa53a", "Moteur") + `<text x="87" y="72" fill="#ffa53a" font-size="11" text-anchor="middle">ηm = 0,8</text>`
  + fl(132, 40, 160, 40)
  + box(162, 25, 90, 30, "#ffa53a", "Réducteur") + `<text x="207" y="72" fill="#ffa53a" font-size="11" text-anchor="middle">ηr = 0,9</text>`
  + fl(252, 40, 296, 40) + `<text x="262" y="30" fill="#fff" font-size="11">Pu</text>`
  + `</svg>`;

export default {
  id: "s-analyse",
  module: "cpge",
  matiere: "SII",
  titre: "Analyse fonctionnelle, chaînes d'information et de puissance",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 2,
  prerequis: ["Niveau bac : puissance électrique P = U × I, énergie", "Niveau bac : vitesse angulaire en rad·s^{-1}"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Avant de calculer quoi que ce soit, un ingénieur doit comprendre **à quoi sert** un système et **comment il est organisé**. C'est le rôle de l'analyse fonctionnelle et structurelle." },
    { t: "intro", x: "En SII, tous les sujets (concours compris) commencent par là : un cahier des charges, des diagrammes SysML, et la description du système en deux chaînes : une chaîne d'information qui décide, une chaîne de puissance qui agit." },
    { t: "liste", items: ["Définir un système, son besoin et son cycle de vie", "Lire une exigence (critère, niveau, flexibilité)", "Reconnaître les diagrammes SysML de base", "Décrire la chaîne d'information : acquérir, traiter, communiquer", "Décrire la chaîne de puissance : alimenter, distribuer, convertir, transmettre", "Calculer des puissances et des rendements"] },
  ],
  notions: [
    {
      id: "besoin",
      titre: "Système, besoin et cycle de vie",
      cartes: [
        [
          { t: "def", x: "Un [r]système[/r] est un ensemble d'éléments en interaction, organisés pour répondre à un **besoin**. Sa **frontière** sépare ce qu'on étudie du milieu extérieur." },
          { t: "def", x: "Le [r]besoin[/r] est ce que l'utilisateur attend du système, exprimé sans dire comment on le réalise. Exemple : portail automatique, « permettre à un usager d'entrer chez lui en voiture sans descendre »." },
          { t: "figure", svg: SVG_BETE, legende: "La « bête à cornes » : trois questions pour énoncer le besoin." },
          { t: "expl", x: "Ce sur quoi le système agit s'appelle la **matière d'œuvre** (pour le portail : le passage, ouvert ou fermé ; pour un sèche-cheveux : les cheveux, mouillés puis secs)." },
        ],
        [
          { t: "def", x: "Le [r]cycle de vie[/r] d'un produit va de l'expression du besoin à sa fin de vie : conception, fabrication, distribution, utilisation, maintenance, puis démontage et recyclage." },
          { t: "expl", x: "L'**ingénierie système** suit un cycle en V : on descend du besoin vers les exigences, l'architecture puis les composants ; on remonte en intégrant et en vérifiant chaque niveau, jusqu'à valider le système face au besoin." },
          { t: "def", x: "Un [r]acteur[/r] est une personne ou un système extérieur qui interagit avec le système étudié. Un **cas d'utilisation** est un service rendu à un acteur (exemple : « ouvrir le portail » pour l'usager)." },
          { t: "cases", items: ["portail : acteur principal = l'usager", "portail : autre acteur = l'installateur (réglages)", "portail : cas d'utilisation = ouvrir ou fermer le portail", "portail : cycle de vie = aussi l'installation et la maintenance"] },
        ],
      ],
      minitest: [
        { id: "be1", type: "relier", niveau: "revision", variants: [
          { enonce: "Bête à cornes d'un sèche-cheveux : relie chaque question à sa réponse.", paires: [["À qui rend-il service ?", "l'utilisateur"], ["Sur quoi agit-il ?", "les cheveux"], ["Dans quel but ?", "sécher les cheveux"]], explication: "L'utilisateur est servi, la matière d'œuvre est la chevelure, et le but est le besoin." },
          { enonce: "Bête à cornes d'une perceuse : relie chaque question à sa réponse.", paires: [["À qui rend-il service ?", "le bricoleur"], ["Sur quoi agit-il ?", "le matériau à percer"], ["Dans quel but ?", "réaliser un trou"]], explication: "On décrit le service rendu (un trou), pas la solution technique (un moteur, un foret)." },
        ] },
        { id: "be2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle phrase exprime correctement un besoin ?", options: ["Permettre à l'usager d'entrer chez lui en voiture sans descendre", "Un moteur à courant continu fait tourner le vantail", "Le portail est en aluminium", "La carte de commande traite les signaux"], correct: 0, explication: "Le besoin décrit le service attendu, sans dire comment il est réalisé.", pourquoi: { 1: "C'est une solution technique, pas un besoin.", 3: "C'est le fonctionnement interne, pas le service rendu." } },
          { enonce: "Pour un portail automatique, lequel de ces éléments est un acteur ?", options: ["L'usager qui veut entrer", "Le moteur du portail", "La carte de commande", "Le réducteur"], correct: 0, explication: "Un acteur est extérieur au système et interagit avec lui. Moteur, carte et réducteur sont à l'intérieur.", pourquoi: { 1: "Le moteur fait partie du système : ce n'est pas un acteur." } },
        ] },
        { id: "be3", type: "vf", niveau: "revision", variants: [
          { enonce: "Le cycle de vie d'un produit s'arrête à sa vente.", reponse: false, explication: "Il comprend aussi l'utilisation, la maintenance et la fin de vie (démontage, recyclage)." },
          { enonce: "Un acteur peut être un autre système (par exemple un réseau électrique ou un satellite GPS).", reponse: true, explication: "Un acteur est tout élément extérieur qui interagit avec le système : humain ou non." },
        ] },
      ],
    },
    {
      id: "exigences",
      titre: "Exigences et cahier des charges",
      cartes: [
        [
          { t: "def", x: "Une [r]exigence[/r] est une propriété que le système doit avoir ou une condition qu'il doit respecter. Elle a un **identifiant** et un **texte**, et se quantifie par un **critère**, un **niveau** et une **flexibilité**." },
          { t: "cases", items: ["critère : la grandeur mesurée (ex. durée d'ouverture)", "niveau : la valeur visée (ex. 15 s au plus)", "flexibilité : la tolérance acceptée (ex. ± 1 s)"] },
          { t: "expl", x: "Exigence **fonctionnelle** : ce que le système doit faire (« ouvrir le portail »). Exigence **non fonctionnelle** : performance ou contrainte (durée, masse, coût, norme de sécurité, consommation)." },
          { t: "def", x: "Le [r]cahier des charges[/r] rassemble toutes les exigences. Il sert de référence pour concevoir, puis pour vérifier le système." },
        ],
        [
          { t: "def", x: "Le [r]diagramme des exigences[/r] (req, SysML) organise les exigences et leurs liens." },
          { t: "cases", items: ["contenance (⊕) : une exigence se décompose en sous-exigences", "«deriveReqt» : une exigence découle d'une autre", "«satisfy» : un bloc (composant) satisfait l'exigence", "«verify» : un cas de test vérifie l'exigence", "«refine» : un élément précise l'exigence"] },
          { t: "expl", x: "Exemple : l'exigence « Id 1.2 : ouvrir en 15 s au plus » est satisfaite («satisfy») par le bloc Moteur + réducteur, et vérifiée («verify») par un essai chronométré." },
        ],
      ],
      minitest: [
        { id: "ex1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Exigence : « Le portail doit s'ouvrir en 15 s au plus, à ± 1 s près. » Quel est le critère ?", options: ["La durée d'ouverture", "15 s", "± 1 s", "Le portail"], correct: 0, explication: "Le critère est la grandeur jugée ; 15 s est le niveau, ± 1 s la flexibilité.", pourquoi: { 1: "15 s est le niveau, pas le critère.", 2: "± 1 s est la flexibilité." } },
          { enonce: "Exigence : « La masse du drone doit être inférieure à 250 g. » Quel est le niveau ?", options: ["250 g au plus", "La masse", "Le drone", "La flexibilité"], correct: 0, explication: "Le critère est la masse, le niveau est la valeur limite 250 g.", pourquoi: { 1: "La masse est le critère." } },
        ] },
        { id: "ex2", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque relation du diagramme des exigences à son sens.", paires: [["«satisfy»", "un composant répond à l'exigence"], ["«verify»", "un test contrôle l'exigence"], ["«deriveReqt»", "l'exigence découle d'une autre"], ["contenance ⊕", "l'exigence se décompose"]], explication: "satisfy : la solution ; verify : le test ; deriveReqt : la déduction ; contenance : la décomposition." },
          { enonce: "Relie chaque exigence à sa catégorie.", paires: [["Ouvrir le portail", "fonctionnelle"], ["Coûter moins de 500 €", "non fonctionnelle (coût)"], ["Respecter la norme EN 12453", "non fonctionnelle (norme)"]], explication: "Seule « ouvrir le portail » décrit ce que fait le système ; les autres sont des contraintes." },
        ] },
        { id: "ex3", type: "vf", niveau: "revision", variants: [
          { enonce: "« Le moteur doit être un moteur à courant continu » est une bonne formulation d'exigence de haut niveau.", reponse: false, explication: "Elle impose une solution technique. Une exigence de haut niveau dit ce qu'on attend, pas comment le faire." },
          { enonce: "Une exigence bien écrite est vérifiable : on peut la contrôler par un essai, un calcul ou une inspection.", reponse: true, explication: "C'est pour cela qu'on la quantifie avec un critère, un niveau et une flexibilité." },
        ] },
      ],
    },
    {
      id: "sysml",
      titre: "Les diagrammes SysML de base",
      cartes: [
        [
          { t: "def", x: "[r]SysML[/r] (Systems Modeling Language) est un langage graphique normalisé pour décrire un système. Chaque diagramme montre un point de vue." },
          { t: "cases", items: ["req (exigences) : les exigences et leurs liens", "uc (cas d'utilisation) : les services rendus aux acteurs", "bdd (définition de blocs) : la composition du système", "ibd (blocs internes) : les liaisons et les flux entre composants", "sd (séquence) : les messages échangés dans l'ordre chronologique", "stm (états) : les états du système et les transitions"] },
          { t: "expl", x: "Trois familles : **exigences** (req), **structure** (bdd, ibd), **comportement** (uc, sd, stm, et aussi le diagramme d'activité act). Il existe en tout 9 diagrammes SysML." },
        ],
        [
          { t: "figure", svg: SVG_BDD, legende: "Diagramme de définition de blocs : le losange plein indique la composition (« est composé de »)." },
          { t: "expl", x: "Le bdd dit **de quoi** est fait le système. L'ibd dit **comment** les blocs sont reliés : ports et connecteurs, avec les flux qui circulent (énergie, matière, information)." },
          { t: "expl", x: "Le diagramme de séquence se lit de haut en bas : le temps s'écoule vers le bas, et chaque flèche est un message entre deux éléments (exemple : l'usager appuie sur la télécommande, la carte envoie l'ordre au moteur)." },
        ],
      ],
      minitest: [
        { id: "sy1", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque diagramme à ce qu'il décrit.", paires: [["req", "les exigences"], ["uc", "les services rendus aux acteurs"], ["bdd", "la composition en blocs"], ["sd", "les messages dans l'ordre du temps"]], explication: "req : exigences ; uc : cas d'utilisation ; bdd : définition de blocs ; sd : séquence." },
          { enonce: "Relie chaque diagramme à ce qu'il décrit.", paires: [["ibd", "les flux entre composants"], ["stm", "les états et transitions"], ["uc", "les services rendus aux acteurs"], ["bdd", "la composition en blocs"]], explication: "ibd : blocs internes (flux) ; stm : machine à états." },
        ] },
        { id: "sy2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quel diagramme montre que l'énergie électrique va de la batterie au moteur ?", options: ["Le diagramme de blocs internes (ibd)", "Le diagramme des exigences (req)", "Le diagramme de cas d'utilisation (uc)", "Le diagramme de définition de blocs (bdd)"], correct: 0, explication: "Les flux entre composants apparaissent sur l'ibd, avec les ports et les connecteurs.", pourquoi: { 3: "Le bdd montre la composition, pas les flux." } },
          { enonce: "Quel diagramme montre l'ordre chronologique des échanges entre l'usager et le portail ?", options: ["Le diagramme de séquence (sd)", "Le diagramme de définition de blocs (bdd)", "Le diagramme des exigences (req)", "Le diagramme de blocs internes (ibd)"], correct: 0, explication: "Le diagramme de séquence représente les messages, du haut (début) vers le bas (fin).", pourquoi: { 3: "L'ibd montre les flux, sans ordre chronologique." } },
        ] },
      ],
    },
    {
      id: "information",
      titre: "Chaîne d'information : acquérir, traiter, communiquer",
      cartes: [
        [
          { t: "figure", svg: SVG_CHAINES, legende: "Structure d'un système automatisé : la chaîne d'information commande la chaîne de puissance." },
          { t: "def", x: "La [r][v]chaîne d'information[/v][/r] élabore les ordres. **Acquérir** : capteurs et interfaces (boutons, télécommande). **Traiter** : microcontrôleur, automate, ordinateur. **Communiquer** : ordres vers la chaîne de puissance, affichage pour l'utilisateur, échanges avec d'autres systèmes (réseau)." },
          { t: "def", x: "Un [r]capteur[/r] transforme une grandeur physique (position, température, vitesse…) en un signal exploitable, en général électrique." },
        ],
        [
          { t: "cases", items: ["information logique (tout ou rien) : 0 ou 1, ex. capteur de fin de course", "information analogique : varie de façon continue, ex. tension d'un capteur de température", "information numérique : nombre codé sur n bits, ex. sortie d'un codeur ou d'un CAN"] },
          { t: "def", x: "Un [r]convertisseur analogique-numérique[/r] (CAN) de n bits code une tension en un entier N entre 0 et 2^{n} − 1. Sa **résolution** (le plus petit écart de tension détectable) vaut q = {{plage de tension|2^{n}}}." },
          { t: "formule", x: "CAN 10 bits sur 0 – 5 V : q = {{5|2^{10}}} = {{5/1024}} ≈ 4,88 mV" },
          { t: "expl", x: "Un **codeur incrémental** de N points par tour donne une résolution angulaire de {{360°/N}}. Avec 500 points : {{360/500}} = 0,72°." },
        ],
      ],
      minitest: [
        { id: "in1", type: "calcul", niveau: "revision", gen: () => { const n = pick([8, 10, 12]); const U = pick([4.096, 2.048, 8.192]); const q = (U / 2 ** n) * 1000; return { enonce: `Un CAN de ${n} bits convertit des tensions de 0 à ${fr(U)} V. Calcule sa résolution q = {{plage|2^{n}}}, en mV.`, reponse: fr(q), unite: "mV", explication: `q = {{${fr(U)} V|2^{${n}}}} = {{${fr(U)}|${2 ** n}}} V = ${fr(q)} mV.` }; } },
        { id: "in2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Un capteur de fin de course indique seulement si le portail est complètement ouvert ou non. Son information est :", options: ["logique (tout ou rien)", "analogique", "numérique sur 8 bits", "une énergie"], correct: 0, explication: "Deux états seulement : 0 ou 1. C'est une information logique.", pourquoi: { 1: "Une information analogique varie de façon continue." } },
          { enonce: "Une sonde délivre une tension qui varie continûment avec la température. Son information est :", options: ["analogique", "logique (tout ou rien)", "numérique", "une puissance"], correct: 0, explication: "La tension peut prendre toutes les valeurs d'un intervalle : information analogique. Un CAN la rendra numérique.", pourquoi: { 2: "Elle deviendra numérique seulement après conversion par un CAN." } },
        ] },
        { id: "in3", type: "calcul", niveau: "revision", gen: () => { const N = pick([100, 200, 360, 400, 500, 720, 1000, 2000]); return { enonce: `Un codeur incrémental délivre ${N} impulsions par tour. Quelle est sa résolution angulaire, en degrés ?`, reponse: fr(360 / N), unite: "°", explication: `Un tour fait 360°, découpé en ${N} pas : {{360|${N}}} = ${fr(360 / N)}°.` }; } },
      ],
    },
    {
      id: "puissance",
      titre: "Chaîne de puissance : alimenter, distribuer, convertir, transmettre",
      cartes: [
        [
          { t: "def", x: "La [r][o]chaîne de puissance[/o][/r] agit sur la matière d'œuvre en apportant l'énergie nécessaire, sur ordre de la chaîne d'information." },
          { t: "cases", items: ["Alimenter : fournir l'énergie (réseau, batterie, compresseur)", "Distribuer : doser l'énergie selon les ordres (relais, contacteur, variateur, hacheur, distributeur pneumatique)", "Convertir : changer la forme de l'énergie (moteur électrique, vérin)", "Transmettre : adapter l'énergie mécanique (réducteur, poulies-courroie, pignon-crémaillère, vis-écrou)", "Agir : l'effecteur agit sur la matière d'œuvre (vantail, pince, roue)"] },
          { t: "expl", x: "Le préactionneur **distribue** (il ne transforme pas la nature de l'énergie), l'actionneur **convertit** (par exemple électrique → mécanique), le transmetteur **transmet** en modifiant vitesse et effort." },
        ],
        [
          { t: "def", x: "Toute [r]puissance[/r] est le produit d'un **effort** par un **flux**. Elle s'exprime en watts (W)." },
          { t: "cases", items: ["électrique : P = U × I (V × A)", "mécanique en rotation : P = C × ω (N·m × rad·s^{-1})", "mécanique en translation : P = F × v (N × m·s^{-1})", "hydraulique ou pneumatique : P = Δp × Q (Pa × m^{3}·s^{-1})"] },
          { t: "expl", x: "Attention aux unités : une vitesse de rotation N en tr·min^{-1} se convertit en ω = {{2πN/60}} rad·s^{-1}." },
          { t: "formule", x: "C = 2 N·m à N = 1500 tr·min^{-1} : ω = {{2π × 1500/60}} = 50π ≈ 157 rad·s^{-1}, P = 2 × 50π ≈ 314 W" },
        ],
      ],
      minitest: [
        { id: "pu1", type: "relier", niveau: "revision", variants: [
          { enonce: "Portail automatique : relie chaque composant à sa fonction.", paires: [["Batterie", "alimenter"], ["Relais de la carte", "distribuer"], ["Moteur électrique", "convertir"], ["Réducteur", "transmettre"]], explication: "Batterie : source d'énergie ; relais : dose l'énergie selon les ordres ; moteur : électrique → mécanique ; réducteur : adapte vitesse et couple." },
          { enonce: "Robot pneumatique : relie chaque composant à sa fonction.", paires: [["Compresseur", "alimenter"], ["Distributeur pneumatique", "distribuer"], ["Vérin", "convertir"], ["Pince", "agir sur la pièce"]], explication: "Le vérin convertit l'énergie pneumatique en énergie mécanique ; la pince est l'effecteur." },
        ] },
        { id: "pu2", type: "calcul", niveau: "revision", gen: () => { const C = pick([0.5, 1.2, 2, 2.5, 4, 8]), w = pick([10, 20, 50, 100, 150, 300]); return { enonce: `Un moteur fournit un couple C = ${fr(C)} N·m à la vitesse ω = ${w} rad·s^{-1}. Calcule la puissance mécanique fournie, en W.`, reponse: fr(C * w), unite: "W", explication: `P = C × ω = ${fr(C)} × ${w} = ${fr(C * w)} W.` }; } },
        { id: "pu3", type: "calcul", niveau: "revision", gen: () => { const U = pick([12, 24, 48, 230]), I = pick([0.5, 2, 3, 5, 10]); return { enonce: `Un moteur alimenté sous U = ${U} V absorbe un courant I = ${fr(I)} A. Quelle puissance électrique absorbe-t-il, en W ?`, reponse: fr(U * I), unite: "W", explication: `P = U × I = ${U} × ${fr(I)} = ${fr(U * I)} W.` }; } },
      ],
    },
    {
      id: "rendement",
      titre: "Rendement et transmission de puissance",
      cartes: [
        [
          { t: "def", x: "Le [r]rendement[/r] d'un composant est η = {{P_{u}|P_{a}}} : puissance utile (en sortie) divisée par puissance absorbée (en entrée). On a 0 < η ≤ 1 ; en pratique η < 1." },
          { t: "expl", x: "Les **pertes** P_{a} − P_{u} sont surtout dissipées en chaleur (frottements, effet Joule). Un rendement n'a pas d'unité ; on le donne souvent en %." },
          { t: "figure", svg: SVG_REND, legende: "Composants en série : la puissance utile de l'un est la puissance absorbée du suivant." },
          { t: "def", x: "Pour des composants **en série**, le rendement global est le **produit** des rendements : η_{g} = η_{1} × η_{2} × η_{3}." },
          { t: "formule", x: "η_{1} = 0,8 ; η_{2} = 0,9 ; η_{3} = 0,95 : η_{g} = 0,684, donc P_{u} = 0,684 × P_{a}" },
        ],
        [
          { t: "def", x: "Le [r]rapport de transmission[/r] d'un transmetteur en rotation est k = {{ω_{s}|ω_{e}}} (vitesse de sortie sur vitesse d'entrée). Pour un réducteur, k < 1." },
          { t: "expl", x: "Bilan de puissance : C_{s} ω_{s} = η C_{e} ω_{e}, donc C_{s} = {{η C_{e}|k}}. Un réducteur diminue la vitesse et augmente le couple." },
          { t: "formule", x: "k = {{1/20}}, η = 0,9, C_{e} = 0,5 N·m : C_{s} = 0,9 × 0,5 × 20 = 9 N·m" },
        ],
      ],
      minitest: [
        { id: "rd1", type: "calcul", niveau: "revision", gen: () => { const e = [pick([0.8, 0.85, 0.9]), pick([0.9, 0.95, 0.98]), pick([0.7, 0.8, 0.9])]; const g = e[0] * e[1] * e[2]; return { enonce: `Trois composants en série ont pour rendements ${e.map(fr).join(" ; ")}. Calcule le rendement global (nombre décimal).`, reponse: fr(g), explication: `En série, on multiplie : η_{g} = ${e.map(fr).join(" × ")} = ${fr(g)}.` }; } },
        { id: "rd2", type: "calcul", niveau: "revision", gen: () => { const Pa = pick([100, 200, 250, 400, 500, 1000]), e = pick([0.6, 0.75, 0.8, 0.85, 0.9]); return { enonce: `Un moteur absorbe P_{a} = ${Pa} W et a un rendement η = ${fr(e)}. Calcule la puissance utile, en W.`, reponse: fr(Pa * e), unite: "W", explication: `P_{u} = η × P_{a} = ${fr(e)} × ${Pa} = ${fr(Pa * e)} W. Les pertes valent ${fr(Pa - Pa * e)} W.` }; } },
        { id: "rd3", type: "vf", niveau: "revision", variants: [
          { enonce: "Le rendement global de deux composants en série est la somme de leurs rendements.", reponse: false, explication: "C'est le produit : avec 0,9 et 0,8, on obtient 0,72 (une somme donnerait 1,7, impossible)." },
          { enonce: "Un réducteur de rendement 1 et de rapport k = {{1/10}} multiplie le couple par 10.", reponse: true, explication: "C_{s} = {{η C_{e}|k}} = 10 C_{e} quand η = 1." },
          { enonce: "Un rendement peut être supérieur à 1 si le composant est bien conçu.", reponse: false, explication: "Un composant ne crée pas d'énergie : P_{u} ≤ P_{a}, donc η ≤ 1." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Structure d'un portail automatique",
      enonce: [
        { t: "texte", x: "Un portail battant est équipé d'une batterie 24 V, d'une carte à microcontrôleur avec relais, d'un récepteur radio (télécommande), d'un moteur à courant continu, d'un réducteur, d'un bras articulé qui pousse le vantail, de deux capteurs de fin de course et d'un feu clignotant." },
        { t: "texte", x: "1) Range chaque composant dans la chaîne d'information ou la chaîne de puissance, avec sa fonction.\n2) Donne la nature (logique, analogique, numérique) de l'information des capteurs de fin de course." },
      ],
      corrige: [
        { t: "figure", svg: SVG_CHAINES, legende: "Les deux chaînes du portail." },
        { t: "cases", items: ["[v]récepteur radio : acquérir (ordre de l'usager)[/v]", "[v]capteurs de fin de course : acquérir (position du vantail)[/v]", "[v]microcontrôleur : traiter[/v]", "[v]feu clignotant : communiquer (avec l'usager)[/v]", "[o]batterie : alimenter[/o]", "[o]relais : distribuer[/o]", "[o]moteur : convertir (électrique → mécanique)[/o]", "[o]réducteur et bras : transmettre[/o]", "[o]vantail : agir (effecteur)[/o]"] },
        { t: "expl", x: "2) Un capteur de fin de course est actionné ou non : information **logique** (tout ou rien)." },
        { t: "texte", x: "Vérification : chaque composant a une seule fonction principale, et les ordres vont bien de la chaîne d'information (relais commandés par le microcontrôleur) vers la chaîne de puissance." },
      ],
    },
    {
      titre: "Exercice 2 — Bilan de puissance d'une motorisation",
      enonce: [
        { t: "texte", x: "Un moteur alimenté sous U = 24 V absorbe I = 5 A ; son rendement vaut η_{m} = 0,8 et il tourne à N_{m} = 3000 tr·min^{-1}. Il entraîne un réducteur de rapport k = {{1/50}} et de rendement η_{r} = 0,9." },
        { t: "texte", x: "1) Calcule la puissance absorbée par le moteur, puis la puissance utile en sortie du réducteur.\n2) Calcule le rendement global.\n3) Calcule la vitesse de sortie ω_{s} et le couple de sortie C_{s}." },
        { t: "figure", svg: SVG_REND2, legende: "Moteur puis réducteur : P_{u} est la puissance transmise à la charge." },
      ],
      corrige: [
        { t: "expl", x: "1) P_{a} = U × I = 24 × 5 = 120 W. Puissance utile du moteur : 0,8 × 120 = 96 W. Puissance en sortie du réducteur : P_{u} = 0,9 × 96 = 86,4 W." },
        { t: "expl", x: "2) η_{g} = η_{m} × η_{r} = 0,8 × 0,9 = 0,72. Vérification : 0,72 × 120 = 86,4 W." },
        { t: "expl", x: "3) ω_{m} = {{2π × 3000/60}} = 100π ≈ 314,2 rad·s^{-1}, donc ω_{s} = k ω_{m} = {{100π/50}} = 2π ≈ 6,28 rad·s^{-1} (60 tr·min^{-1})." },
        { t: "formule", x: "C_{s} = {{P_{u}|ω_{s}}} = {{86,4/2π}} ≈ 13,75 N·m" },
        { t: "texte", x: "Vérification par l'autre formule : C_{m} = {{96/100π}} ≈ 0,306 N·m, et C_{s} = {{η_{r} C_{m}|k}} = 0,9 × 0,306 × 50 ≈ 13,75 N·m." },
      ],
    },
    {
      titre: "Exercice 3 — Acquisition d'une température et d'une position",
      enonce: [
        { t: "texte", x: "Une sonde donne 0 V à 0 °C et 5 V à 100 °C (proportionnel). Sa tension est lue par un CAN 10 bits de plage 0 – 5 V (on prend q = {{plage|2^{10}}})." },
        { t: "texte", x: "1) Quelle est la résolution du CAN en mV, puis en °C ?\n2) Le CAN renvoie N = 512. Quelle est la température ?\n3) Un codeur de 500 points par tour est monté sur l'arbre d'un moteur suivi d'un réducteur de rapport {{1/20}}. Quelle est la résolution sur la position de sortie, en degrés ?" },
      ],
      corrige: [
        { t: "expl", x: "1) q = {{5/1024}} V ≈ 4,88 mV. Comme 5 V correspondent à 100 °C, un pas vaut {{100/1024}} ≈ 0,098 °C." },
        { t: "expl", x: "2) La tension vaut N × q = 512 × {{5/1024}} = 2,5 V, soit 50 °C." },
        { t: "expl", x: "3) Un pas du codeur vaut {{360/500}} = 0,72° sur l'arbre moteur. Le réducteur divise les angles par 20 : 0,72 ÷ 20 = 0,036° en sortie." },
        { t: "texte", x: "Vérification : un tour de sortie correspond à 20 tours moteur, soit 20 × 500 = 10 000 impulsions, et {{360/10000}} = 0,036°." },
      ],
    },
    {
      titre: "Exercice 4 — Vérifier une exigence",
      enonce: [
        { t: "texte", x: "Exigence Id 1.2 : « Le vantail doit s'ouvrir de 90° en 15 s au plus. » Le moteur tourne à 1500 tr·min^{-1} et la transmission complète (réducteur + bras, supposée à rapport constant) a un rapport k = {{1/2500}}." },
        { t: "texte", x: "1) L'exigence est-elle satisfaite ?\n2) Quel rapport k minimal faudrait-il ?" },
      ],
      corrige: [
        { t: "expl", x: "1) Vitesse du vantail : N_{s} = {{1500/2500}} = 0,6 tr·min^{-1}, soit 0,01 tr·s^{-1}. 90° est un quart de tour : durée = {{0,25/0,01}} = 25 s." },
        { t: "expl", x: "25 s > 15 s : l'exigence **n'est pas satisfaite**." },
        { t: "expl", x: "2) Il faut faire 0,25 tr en 15 s : N_{s} = {{0,25/15}} tr·s^{-1} = 1 tr·min^{-1}. Donc k = {{1/1500}} au minimum." },
        { t: "texte", x: "Vérification : avec k = {{1/1500}}, N_{s} = 1 tr·min^{-1}, et un quart de tour prend {{60/4}} = 15 s." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { const Pu = pick([60, 90, 120, 180, 240, 360]); const e = [pick([0.8, 0.9]), pick([0.75, 0.9, 0.96]), pick([0.5, 0.8, 0.9])]; const g = e[0] * e[1] * e[2]; return { enonce: `Une chaîne de puissance comporte trois composants en série de rendements ${e.map(fr).join(", ")}. On veut une puissance utile de ${Pu} W en sortie. Quelle puissance faut-il fournir en entrée, en W ? (arrondi au centième)`, reponse: fr(Math.round((Pu / g) * 100) / 100), unite: "W", explication: `η_{g} = ${e.map(fr).join(" × ")} = ${fr(g)}, donc P_{a} = {{P_{u}|η_{g}}} = {{${Pu}|${fr(g)}}} ≈ ${fr(Math.round((Pu / g) * 100) / 100)} W. Piège : multiplier par η_{g} au lieu de diviser.` }; } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const Ce = pick([0.2, 0.4, 0.5, 1.5]), n = pick([10, 20, 25, 40, 50]), e = pick([0.8, 0.9, 0.95]); const Cs = (e * n * Ce); return { enonce: `Un réducteur de rapport k = {{1/${n}}} et de rendement ${fr(e)} reçoit un couple C_{e} = ${fr(Ce)} N·m. Calcule le couple de sortie, en N·m.`, reponse: fr(Cs), unite: "N·m", explication: `C_{s} ω_{s} = η C_{e} ω_{e} et ω_{s} = {{ω_{e}|${n}}} : C_{s} = ${fr(e)} × ${fr(Ce)} × ${n} = ${fr(Cs)} N·m. Piège : diviser par ${n} (c'est la vitesse qui diminue, pas le couple).` }; } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quels éléments appartiennent à la chaîne de puissance ?", options: ["Le variateur de vitesse", "Le moteur", "Le codeur incrémental", "Le microcontrôleur"], correct: [0, 1], explication: "Le variateur distribue l'énergie, le moteur la convertit. Le codeur acquiert une information et le microcontrôleur la traite.", pourquoi: { 2: "Le codeur mesure une position : il acquiert une information.", 3: "Le microcontrôleur traite l'information ; il ne transporte pas la puissance." } },
      { enonce: "Quels éléments appartiennent à la chaîne d'information ?", options: ["Un capteur de fin de course", "Un écran d'affichage", "Un distributeur pneumatique", "Un vérin"], correct: [0, 1], explication: "Le capteur acquiert, l'écran communique. Le distributeur distribue l'énergie pneumatique et le vérin la convertit.", pourquoi: { 2: "Le distributeur est commandé par un signal, mais c'est l'énergie pneumatique qu'il laisse passer : chaîne de puissance.", 3: "Le vérin est un actionneur (convertir)." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const n = pick([8, 10, 12]); const U = pick([5, 10, 3.2]); const m = R(1, 31) * 2 ** (n - 5); const V = (m * U) / 2 ** n; return { enonce: `Un CAN de ${n} bits, de plage 0 – ${fr(U)} V, a pour résolution q = {{${fr(U)} V|2^{${n}}}}. Il renvoie N = ${m}. Quelle est la tension mesurée, en V ?`, reponse: fr(V), unite: "V", explication: `U = N × q = ${m} × {{${fr(U)}|${2 ** n}}} = ${fr(V)} V.` }; } },
    { id: "f5", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Un réducteur sans pertes augmente la puissance mécanique, puisqu'il augmente le couple.", reponse: false, explication: "Sans pertes, P_{s} = P_{e} : le couple augmente exactement autant que la vitesse diminue. Avec des pertes, P_{s} < P_{e}." },
      { enonce: "Un relais commandé par un microcontrôleur appartient à la fonction « distribuer » de la chaîne de puissance.", reponse: true, explication: "Il reçoit un ordre, mais c'est l'énergie électrique du moteur qu'il laisse passer ou non : il distribue." },
      { enonce: "Le diagramme de définition de blocs (bdd) indique les flux d'énergie entre les composants.", reponse: false, explication: "Le bdd montre la composition. Les flux apparaissent sur le diagramme de blocs internes (ibd)." },
    ] },
    { id: "f6", type: "qcm", niveau: "comprehension", gen: () => { const C = pick([1, 2, 3, 5]), N = pick([600, 1200, 1500, 3000]); const P = (C * 2 * Math.PI * N) / 60; const r1 = (x) => fr(Math.round(x * 10) / 10); return { enonce: `Un moteur fournit un couple de ${C} N·m à ${N} tr·min^{-1}. Quelle est sa puissance mécanique ?`, options: opts(`${r1(P)} W`, [`${r1(C * N)} W`, `${r1(C * 2 * Math.PI * N)} W`, `${r1((C * N) / 60)} W`], [`${r1(P * 2)} W`]), correct: 0, explication: `Il faut convertir en rad·s^{-1} : ω = {{2π × ${N}|60}} ≈ ${r1((2 * Math.PI * N) / 60)} rad·s^{-1}, puis P = C × ω ≈ ${r1(P)} W.`, pourquoi: { 1: "Les tr·min^{-1} ne sont pas une unité SI : il faut convertir en rad·s^{-1}.", 2: "Tu as oublié de diviser par 60 (des minutes aux secondes).", 3: "Il manque le facteur 2π (un tour = 2π rad)." } }; } },
    { id: "f7", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque question d'ingénieur au diagramme SysML qui y répond.", paires: [["Quelles performances le système doit-il atteindre ?", "req"], ["Quels services rend-il, et à qui ?", "uc"], ["De quels sous-ensembles est-il composé ?", "bdd"], ["Dans quel ordre les messages sont-ils échangés ?", "sd"]], explication: "req : exigences ; uc : cas d'utilisation ; bdd : composition ; sd : séquence." },
      { enonce: "Relie chaque grandeur à sa puissance.", paires: [["Tension U et courant I", "P = U × I"], ["Couple C et vitesse angulaire ω", "P = C × ω"], ["Force F et vitesse v", "P = F × v"], ["Pression Δp et débit Q", "P = Δp × Q"]], explication: "Toute puissance est un effort multiplié par un flux." },
    ] },
    { id: "f8", type: "calcul", niveau: "comprehension", gen: () => { const U = pick([12, 24]), Q = pick([6, 12, 24]), t = pick([1, 1.5, 2, 3, 4]); const P = (U * Q) / t; return { enonce: `Une batterie de ${U} V et de capacité ${Q} A·h (énergie E = U × Q) alimente un moteur qui absorbe en moyenne ${fr(P)} W. Combien d'heures peut-il fonctionner ?`, reponse: fr(t), unite: "h", explication: `E = ${U} × ${Q} = ${U * Q} W·h, donc la durée vaut {{E|P}} = {{${U * Q}|${fr(P)}}} = ${fr(t)} h.` }; } },
  ],
  verifications: [
    "Calculs des exercices 2, 3 et 4 refaits par script python3 (puissances, rendement global 0,72, C_s ≈ 13,75 N·m par deux méthodes, résolutions 4,88 mV, 0,098 °C, 0,036°, durée d'ouverture 25 s et rapport 1/1500).",
    "Chaque générateur tiré des centaines de fois par script : réponses recalculées indépendamment et options des QCM toutes différentes.",
    "Vocabulaire SysML (req, uc, bdd, ibd, sd, stm ; satisfy, verify, deriveReqt, refine, contenance) relu d'après la norme SysML 1.x enseignée en CPGE.",
  ],
  imprecisions: [
    "Résolution d'un CAN : certains documents utilisent {{plage|2^{n} − 1}} au lieu de {{plage|2^{n}}}. La convention choisie est rappelée dans chaque énoncé.",
    "La bête à cornes ne figure plus explicitement au programme 2021 (centré sur SysML) mais reste un outil courant pour énoncer le besoin ; elle est présentée comme telle.",
    "Le diagramme d'états (stm) n'est que cité ici : il a son propre chapitre (« Diagrammes d'états »).",
  ],
};
