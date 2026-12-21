// CPGE — Étape 3 (SII, MPSI et PTSI) : Systèmes asservis, transformée de Laplace, schémas-blocs.
// Contenu rédigé par Claude à partir du programme officiel de SII (2021). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };
const fr = (x) => String(Math.round(x * 1e6) / 1e6).replace(".", ",");
// Fraction affichée empilée : {{p|q}} ou entier.
const F = (p, q) => { const s = frac(p, q); return s.includes("/") ? `{{${s.replace("/", "|")}}}` : s; };
const opts = (bonne, pieges, secours) => {
  const o = [String(bonne)];
  for (const p of [...pieges, ...secours]) { if (o.length >= 4) break; if (!o.includes(String(p))) o.push(String(p)); }
  return o;
};

const LEG = [
  { c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" },
  { c: "o", x: "entrée, consigne" }, { c: "v", x: "sortie" },
];

// --- Schémas (fond noir : traits blancs) ---
const ARROW = "<defs><marker id=\"fa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#fff\"/></marker></defs>";
const box = (x, y, w, h, t, c = "#4ea4ff") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="${c}" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + h / 2 + 4}" fill="#fff" font-size="11" text-anchor="middle">${t}</text>`;
const fl = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="1.3" marker-end="url(#fa)"/>`;
const pl = (pts) => `<polyline points="${pts}" fill="none" stroke="#fff" stroke-width="1.3" marker-end="url(#fa)"/>`;
const som = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#fff" stroke-width="1.3"/><line x1="${x - 6}" y1="${y - 6}" x2="${x + 6}" y2="${y + 6}" stroke="#fff"/><line x1="${x - 6}" y1="${y + 6}" x2="${x + 6}" y2="${y - 6}" stroke="#fff"/>`;
const tx = (x, y, t, c = "#fff", a = "start") => `<text x="${x}" y="${y}" fill="${c}" font-size="11" text-anchor="${a}">${t}</text>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg">${ARROW}${body}</svg>`;

const SVG_BOUCLE = svg(340, 135,
  fl(2, 50, 16, 50) + tx(2, 42, "e", "#ffa53a") + box(18, 38, 46, 24, "Adapt.") + fl(64, 50, 82, 50) + som(92, 50) + tx(76, 42, "+") + tx(96, 74, "−")
  + fl(101, 50, 122, 50) + tx(106, 42, "ε") + box(124, 38, 72, 24, "Correcteur") + fl(196, 50, 214, 50) + box(216, 38, 66, 24, "Système", "#c792ff")
  + fl(249, 8, 249, 36) + tx(256, 16, "perturbation", "#ff5a5a") + fl(282, 50, 336, 50) + tx(318, 42, "s", "#c792ff") + dot(306, 50)
  + pl("306,50 306,105 278,105") + box(206, 93, 72, 24, "Capteur", "#35d07f") + pl("206,105 92,105 92,61") + tx(120, 128, "mesure", "#35d07f"));

const SVG_SERIE = svg(320, 110,
  fl(2, 25, 30, 25) + tx(4, 18, "E", "#ffa53a") + box(32, 13, 60, 24, "H1(p)") + fl(92, 25, 122, 25) + box(124, 13, 60, 24, "H2(p)") + fl(184, 25, 214, 25) + tx(200, 18, "S", "#c792ff")
  + tx(230, 30, "équivaut à") + fl(2, 85, 60, 85) + tx(4, 78, "E", "#ffa53a") + box(62, 73, 110, 24, "H1(p) × H2(p)") + fl(172, 85, 230, 85) + tx(214, 78, "S", "#c792ff"));

const SVG_PARA = svg(320, 110,
  fl(2, 55, 40, 55) + tx(4, 48, "E", "#ffa53a") + dot(40, 55) + pl("40,55 40,22 88,22") + pl("40,55 40,88 88,88") + box(90, 10, 60, 24, "H1(p)") + box(90, 76, 60, 24, "H2(p)")
  + pl("150,22 200,22 200,44") + pl("150,88 200,88 200,66") + som(200, 55) + tx(186, 40, "+") + tx(186, 78, "+") + fl(209, 55, 250, 55) + tx(232, 48, "S", "#c792ff")
  + tx(256, 60, "H1 + H2"));

const SVG_BLACK = svg(320, 110,
  fl(2, 30, 40, 30) + tx(4, 22, "E(p)", "#ffa53a") + som(50, 30) + tx(30, 22, "+") + tx(56, 54, "−") + fl(59, 30, 100, 30) + tx(70, 22, "ε(p)")
  + box(102, 18, 70, 24, "A(p)") + fl(172, 30, 280, 30) + tx(258, 22, "S(p)", "#c792ff") + dot(230, 30)
  + pl("230,30 230,85 172,85") + box(102, 73, 70, 24, "B(p)", "#35d07f") + pl("102,85 50,85 50,41") + tx(196, 104, "R(p) : retour"));

const SVG_PERT = svg(340, 120,
  fl(2, 40, 36, 40) + tx(4, 32, "E", "#ffa53a") + som(46, 40) + tx(28, 32, "+") + tx(52, 64, "−") + fl(55, 40, 80, 40) + box(82, 28, 54, 24, "C(p)")
  + fl(136, 40, 166, 40) + som(176, 40) + fl(176, 6, 176, 29) + tx(184, 14, "P", "#ff5a5a") + tx(162, 26, "+") + tx(158, 56, "+")
  + fl(185, 40, 210, 40) + box(212, 28, 60, 24, "G(p)", "#c792ff") + fl(272, 40, 336, 40) + tx(318, 32, "S", "#c792ff") + dot(300, 40)
  + pl("300,40 300,95 46,95 46,51"));

const SVG_EXO2 = svg(340, 150,
  fl(2, 40, 16, 40) + tx(2, 32, "θc", "#ffa53a") + box(18, 28, 26, 24, "Kc") + fl(44, 40, 58, 40) + som(68, 40) + tx(50, 32, "+") + tx(74, 64, "−")
  + fl(77, 40, 92, 40) + box(94, 28, 26, 24, "C") + fl(120, 40, 134, 40) + som(144, 40) + tx(126, 32, "+") + tx(150, 64, "−")
  + fl(153, 40, 166, 40) + box(168, 28, 50, 24, "G1(p)") + fl(218, 40, 248, 40) + dot(234, 40) + box(250, 28, 34, 24, "{1/p}") + fl(284, 40, 338, 40) + tx(318, 32, "θ", "#c792ff") + dot(310, 40)
  + pl("234,40 234,88 210,88") + box(180, 76, 30, 24, "Kv", "#35d07f") + pl("180,88 144,88 144,51")
  + pl("310,40 310,128 210,128") + box(180, 116, 30, 24, "Kc", "#35d07f") + pl("180,128 68,128 68,51")).replace("{1/p}", "1/p");

export default {
  id: "s-asservis",
  module: "cpge",
  matiere: "SII",
  titre: "Systèmes asservis, transformée de Laplace, schémas-blocs",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 3,
  prerequis: ["Analyse fonctionnelle, chaînes d'information et de puissance (étape 2)", "Niveau bac : dérivées, exponentielle, intégrales", "Équations différentielles linéaires (étape 3, en parallèle)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Un régulateur de vitesse de voiture, un four, un drone qui reste immobile : tous mesurent ce qu'ils produisent et se corrigent en permanence. Ce sont des **systèmes asservis**." },
    { t: "intro", x: "Leur comportement est décrit par des équations différentielles. La **transformée de Laplace** les transforme en simples fractions de polynômes, et les **schémas-blocs** permettent de combiner les composants comme des produits et des quotients. C'est l'outil de base de toute l'automatique de prépa." },
    { t: "liste", items: ["Distinguer boucle ouverte et boucle fermée", "Connaître la structure d'un asservissement", "Calculer et utiliser une transformée de Laplace", "Appliquer les théorèmes des valeurs initiale et finale", "Écrire une fonction de transfert sous forme canonique", "Réduire un schéma-blocs et appliquer la formule de Black"] },
  ],
  notions: [
    {
      id: "boucle",
      titre: "Boucle ouverte, boucle fermée",
      cartes: [
        [
          { t: "def", x: "Un système en [r]boucle ouverte[/r] agit sans mesurer le résultat. Exemple : un grille-pain à minuterie chauffe pendant une durée fixée, que le pain soit doré ou non." },
          { t: "def", x: "Un système en [r]boucle fermée[/r] (ou asservi) **mesure** sa sortie, la **compare** à la consigne et agit en fonction de l'écart. Exemple : un four avec thermostat." },
          { t: "figure", svg: SVG_BOUCLE, legende: "Structure d'un système asservi : la sortie mesurée est comparée à la consigne." },
          { t: "expl", x: "Intérêt de la boucle fermée : elle corrige les effets des **perturbations** (une côte pour le régulateur de vitesse, une porte ouverte pour le four), que la boucle ouverte ignore." },
        ],
        [
          { t: "cases", items: ["consigne [o]e(t)[/o] : ce que l'on veut obtenir", "adaptateur : convertit la consigne dans la même unité que la mesure", "comparateur : calcule l'écart ε = consigne adaptée − mesure", "correcteur : élabore la commande à partir de l'écart", "système (actionneur + procédé) : produit la sortie [v]s(t)[/v]", "capteur : mesure la sortie", "perturbation : entrée non souhaitée qui agit sur le système"] },
          { t: "expl", x: "**Asservissement** : la consigne varie et la sortie doit la suivre (radar qui suit un avion). **Régulation** : la consigne est constante et il faut surtout rejeter les perturbations (température d'une pièce)." },
          { t: "def", x: "On étudie des [r]SLCI[/r] : systèmes **linéaires** (principe de superposition), **continus** et **invariants** (caractéristiques constantes dans le temps). Ils sont décrits par une équation différentielle linéaire à coefficients constants entre e(t) et s(t)." },
        ],
      ],
      minitest: [
        { id: "bo1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Lequel de ces systèmes fonctionne en boucle fermée ?", options: ["Un fer à repasser avec thermostat", "Un grille-pain à minuterie", "Un lave-linge qui tourne 10 min quelle que soit la saleté", "Un arroseur programmé à heure fixe"], correct: 0, explication: "Le thermostat mesure la température de la semelle et coupe ou relance le chauffage : il y a mesure et comparaison.", pourquoi: { 1: "La minuterie ne mesure pas l'état du pain : boucle ouverte." } },
          { enonce: "Quel élément est indispensable dans une boucle fermée et absent d'une boucle ouverte ?", options: ["Un capteur qui mesure la sortie", "Un actionneur", "Une alimentation en énergie", "Une consigne"], correct: 0, explication: "Sans mesure de la sortie, on ne peut pas comparer à la consigne.", pourquoi: { 1: "Les deux structures ont un actionneur.", 3: "Une boucle ouverte reçoit aussi une consigne (la durée d'une minuterie par exemple)." } },
        ] },
        { id: "bo2", type: "relier", niveau: "revision", variants: [
          { enonce: "Régulateur de vitesse d'une voiture : relie chaque élément à son rôle.", paires: [["Vitesse demandée par le conducteur", "consigne"], ["Capteur de vitesse de roue", "capteur"], ["Calculateur", "comparateur et correcteur"], ["Pente de la route", "perturbation"]], explication: "La pente modifie la vitesse sans que le conducteur l'ait demandé : c'est une perturbation." },
          { enonce: "Four de cuisine : relie chaque élément à son rôle.", paires: [["Température affichée sur le bouton", "consigne"], ["Thermocouple", "capteur"], ["Résistance chauffante", "actionneur"], ["Ouverture de la porte", "perturbation"]], explication: "Le thermocouple mesure, la résistance agit, la porte ouverte perturbe." },
        ] },
        { id: "bo3", type: "vf", niveau: "revision", variants: [
          { enonce: "Un système linéaire vérifie : si e_{1} donne s_{1} et e_{2} donne s_{2}, alors e_{1} + e_{2} donne s_{1} + s_{2}.", reponse: true, explication: "C'est le principe de superposition, qui définit la linéarité (avec la proportionnalité)." },
          { enonce: "L'écart ε d'un asservissement est la différence entre la sortie et la perturbation.", reponse: false, explication: "ε est la différence entre la consigne adaptée et la mesure de la sortie." },
        ] },
      ],
    },
    {
      id: "laplace",
      titre: "Transformée de Laplace",
      cartes: [
        [
          { t: "def", x: "Une fonction f est [r]causale[/r] si f(t) = 0 pour t < 0. Sa [r]transformée de Laplace[/r] est F(p) = ∫_{0}^{+∞} f(t) e^{−pt} dt, où p est une variable (complexe). On note F(p) = ℒ[f(t)]." },
          { t: "expl", x: "Convention : minuscule pour la fonction du temps, majuscule pour sa transformée (e(t) et E(p), s(t) et S(p))." },
          { t: "expl", x: "Exemple, l'échelon unité u(t) (0 avant t = 0, 1 après) : ∫_{0}^{+∞} e^{−pt} dt = [−{{e^{−pt}|p}}]_{0}^{+∞} = {{1/p}} (pour p réel strictement positif)." },
        ],
        [
          { t: "def", x: "Transformées usuelles (toutes les fonctions sont nulles pour t < 0) :" },
          { t: "cases", items: ["impulsion de Dirac δ(t) → 1", "échelon u(t) → {{1/p}}", "échelon d'amplitude E_{0} → {{E_{0}/p}}", "rampe t → {{1|p^{2}}}", "t^{n} → {{n!|p^{n+1}}}", "e^{−at} → {{1|p + a}}", "t e^{−at} → {{1|(p + a)^{2}}}", "sin(ωt) → {{ω|p^{2} + ω^{2}}}", "cos(ωt) → {{p|p^{2} + ω^{2}}}"] },
          { t: "expl", x: "Ces formules se retrouvent avec les propriétés de la notion suivante : par exemple la rampe est l'intégrale de l'échelon, donc sa transformée est {{1/p}} divisé par p." },
        ],
      ],
      minitest: [
        { id: "la1", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque fonction (nulle pour t < 0) à sa transformée de Laplace.", paires: [["échelon u(t)", "1/p"], ["rampe t", "1/p²"], ["e^{−at}", "1/(p + a)"], ["impulsion δ(t)", "1"]], explication: "Table à connaître par cœur." },
          { enonce: "Relie chaque fonction (nulle pour t < 0) à sa transformée de Laplace.", paires: [["sin(ωt)", "ω/(p² + ω²)"], ["cos(ωt)", "p/(p² + ω²)"], ["t e^{−at}", "1/(p + a)²"], ["t^{2}", "2/p³"]], explication: "Pour t^{n} : {{n!|p^{n+1}}}, donc {{2!|p^{3}}} = {{2|p^{3}}} pour n = 2." },
        ] },
        { id: "la2", type: "qcm", niveau: "revision", gen: () => { const A = R(2, 9), a = R(2, 9); return { enonce: `Quelle est la transformée de Laplace de f(t) = ${A} e^{−${a}t} (pour t ≥ 0) ?`, options: [`{{${A}|p + ${a}}}`, `{{${A}|p − ${a}}}`, `{{${A}|p}} + ${a}`, `{{${A * a}|p + ${a}}}`], correct: 0, explication: `Linéarité et ℒ[e^{−at}] = {{1|p + a}} avec a = ${a} : F(p) = {{${A}|p + ${a}}}.`, pourquoi: { 1: "Le signe : e^{−at} donne p + a au dénominateur.", 3: "Le coefficient a n'apparaît qu'au dénominateur." } }; } },
        { id: "la3", type: "qcm", niveau: "revision", gen: () => { const E = R(2, 20); return { enonce: `Quelle est la transformée de Laplace d'un échelon d'amplitude ${E} (0 pour t < 0, ${E} pour t ≥ 0) ?`, options: [`{{${E}|p}}`, `${E}`, `{{${E}|p^{2}}}`, `${E}p`], correct: 0, explication: `${E} × ℒ[u(t)] = {{${E}|p}}.`, pourquoi: { 1: "1 est la transformée de l'impulsion de Dirac, pas de l'échelon.", 2: "{{1|p^{2}}} correspond à la rampe." } }; } },
      ],
    },
    {
      id: "proprietes",
      titre: "Propriétés et théorèmes",
      cartes: [
        [
          { t: "cases", items: ["linéarité : ℒ[a f + b g] = a F(p) + b G(p)", "dérivation : ℒ[f′(t)] = p F(p) − f(0^{+})", "dérivation, conditions initiales nulles : ℒ[f^{(n)}(t)] = p^{n} F(p)", "intégration : ℒ[∫_{0}^{t} f(x) dx] = {{F(p)|p}}", "retard de τ : ℒ[f(t − τ)] = e^{−τp} F(p)", "amortissement : ℒ[e^{−at} f(t)] = F(p + a)"] },
          { t: "expl", x: "La propriété clé : **dériver** revient à **multiplier par p** (si les conditions initiales sont nulles), **intégrer** revient à **diviser par p**. Une équation différentielle devient une équation algébrique." },
          { t: "formule", x: "τ s′(t) + s(t) = K e(t), conditions initiales nulles : τ p S(p) + S(p) = K E(p)" },
        ],
        [
          { t: "def", x: "[r]Théorème de la valeur finale[/r] : lim_{t→+∞} f(t) = lim_{p→0} p F(p), à condition que f ait une limite finie en +∞." },
          { t: "def", x: "[r]Théorème de la valeur initiale[/r] : lim_{t→0^{+}} f(t) = lim_{p→+∞} p F(p)." },
          { t: "formule", x: "S(p) = {{3|p(1 + 2p)}} : s(+∞) = lim_{p→0} {{3|1 + 2p}} = 3 et s(0^{+}) = lim_{p→+∞} {{3|1 + 2p}} = 0" },
          { t: "expl", x: "Attention : la valeur finale ne s'applique pas si f n'a pas de limite. Pour sin(t), p F(p) = {{p|p^{2} + 1}} tend vers 0, mais sin(t) n'a pas de limite." },
        ],
      ],
      minitest: [
        { id: "pr1", type: "calcul", niveau: "revision", gen: () => { const K = R(2, 9), E = R(1, 10), tau = pick([0.1, 0.5, 2, 3]); return { enonce: `La sortie d'un système vaut S(p) = {{${K * E}|p(1 + ${fr(tau)}p)}}. Calcule la valeur finale s(+∞).`, reponse: `${K * E}`, explication: `s(+∞) = lim_{p→0} p S(p) = lim_{p→0} {{${K * E}|1 + ${fr(tau)}p}} = ${K * E}.` }; } },
        { id: "pr2", type: "qcm", niveau: "revision", gen: () => { const T = R(2, 9); return { enonce: `Un échelon unité retardé de ${T} s, u(t − ${T}), a pour transformée de Laplace :`, options: [`{{e^{−${T}p}|p}}`, `{{1|p}} − ${T}`, `{{1|p − ${T}}}`, `{{e^{${T}p}|p}}`], correct: 0, explication: `Théorème du retard : ℒ[f(t − τ)] = e^{−τp} F(p), avec F(p) = {{1/p}} et τ = ${T}.`, pourquoi: { 2: "Décaler p correspond à multiplier par une exponentielle du temps, pas à un retard.", 3: "Le signe de l'exposant est négatif pour un retard." } }; } },
        { id: "pr3", type: "vf", niveau: "revision", variants: [
          { enonce: "Avec des conditions initiales nulles, la transformée de s″(t) est p^{2} S(p).", reponse: true, explication: "Chaque dérivation multiplie par p quand les conditions initiales sont nulles." },
          { enonce: "La transformée de Laplace de ∫_{0}^{t} f(x) dx est p F(p).", reponse: false, explication: "Intégrer revient à diviser par p : {{F(p)|p}}." },
          { enonce: "Le théorème de la valeur finale permet de calculer la limite en +∞ sans revenir à s(t).", reponse: true, explication: "On calcule lim_{p→0} p S(p), à condition que s ait une limite finie." },
        ] },
      ],
    },
    {
      id: "transfert",
      titre: "Fonction de transfert",
      cartes: [
        [
          { t: "def", x: "La [r]fonction de transfert[/r] d'un SLCI est H(p) = {{S(p)|E(p)}}, calculée avec des **conditions initiales nulles**. Elle ne dépend que du système, pas de l'entrée." },
          { t: "formule", x: "a s″ + b s′ + c s = d e  donne  (a p^{2} + b p + c) S(p) = d E(p), donc H(p) = {{d|a p^{2} + b p + c}}" },
          { t: "def", x: "[r]Forme canonique[/r] : H(p) = {{K|p^{α}}} × {{1 + b_{1}p + … + b_{m}p^{m}|1 + a_{1}p + … + a_{n}p^{n}}}, les deux polynômes ayant un terme constant égal à 1." },
          { t: "cases", items: ["K : gain statique", "α : classe (nombre d'intégrateurs {{1/p}})", "ordre : degré du dénominateur, en comptant p^{α}", "pôles : racines du dénominateur", "zéros : racines du numérateur"] },
        ],
        [
          { t: "expl", x: "Méthode : on factorise par le terme constant pour faire apparaître des « 1 + … »." },
          { t: "formule", x: "H(p) = {{10|4p + 2p^{2}}} = {{10|2p(2 + p)}} = {{10|4p(1 + 0,5p)}} = {{2,5|p(1 + 0,5p)}}" },
          { t: "cases", items: ["cet exemple : gain K = 2,5", "cet exemple : classe α = 1", "cet exemple : ordre 2", "cet exemple : pôles 0 et −2"] },
          { t: "expl", x: "Si α = 0, K = H(0) est le rapport entre la sortie et l'entrée en régime permanent pour une entrée constante : d'où le nom « gain statique »." },
        ],
      ],
      minitest: [
        { id: "tr1", type: "calcul", niveau: "revision", gen: () => { const c = R(2, 6), K = R(1, 5), a = R(1, 4), b = R(1, 9); const d = K * c; return { enonce: `Un système vérifie ${a} s″(t) + ${b} s′(t) + ${c} s(t) = ${d} e(t). Calcule son gain statique K.`, reponse: frac(d, c), explication: `H(p) = {{${d}|${a}p^{2} + ${b}p + ${c}}}. En divisant par ${c} pour obtenir un terme constant égal à 1 : K = {{${d}|${c}}} = ${frac(d, c)}.` }; } },
        { id: "tr2", type: "qcm", niveau: "revision", gen: () => { const al = R(0, 2), n = R(1, 2); const ordre = al + n; const den = `${al === 0 ? "" : al === 1 ? "p" : "p^{2}"}(1 + 2p${n === 2 ? " + 3p^{2}" : ""})`; return { enonce: `H(p) = {{5|${den}}}. Quels sont la classe et l'ordre ?`, options: opts(`classe ${al}, ordre ${ordre}`, [`classe ${al}, ordre ${n}`, `classe ${ordre}, ordre ${al}`, `classe ${n}, ordre ${ordre}`], [`classe ${al + 1}, ordre ${ordre + 1}`, `classe 0, ordre 0`]), correct: 0, explication: `Classe : exposant de p en facteur au dénominateur, ${al}. Ordre : degré total du dénominateur, ${al} + ${n} = ${ordre}.`, pourquoi: al > 0 ? { 1: "L'ordre compte aussi le p^{α} en facteur." } : {} }; } },
        { id: "tr3", type: "vf", niveau: "revision", variants: [
          { enonce: "La fonction de transfert d'un système dépend du signal d'entrée choisi (échelon, rampe…).", reponse: false, explication: "H(p) ne dépend que du système. C'est S(p) = H(p) E(p) qui dépend de l'entrée." },
          { enonce: "On calcule une fonction de transfert en supposant les conditions initiales nulles.", reponse: true, explication: "Sinon les termes s(0), s′(0)… apparaîtraient et S(p) ne serait plus proportionnel à E(p)." },
        ] },
      ],
    },
    {
      id: "schemas",
      titre: "Schémas-blocs et leur algèbre",
      cartes: [
        [
          { t: "def", x: "Un [r]schéma-blocs[/r] représente un système par des blocs (S(p) = H(p) E(p)), des **sommateurs** (cercles, avec un signe sur chaque entrée) et des **points de prélèvement** (le même signal part dans deux branches)." },
          { t: "figure", svg: SVG_SERIE, legende: "Blocs en série : on multiplie les fonctions de transfert." },
          { t: "figure", svg: SVG_PARA, legende: "Blocs en parallèle (même entrée, sorties additionnées) : on additionne." },
        ],
        [
          { t: "def", x: "[r]Déplacements[/r] : on peut déplacer un sommateur ou un point de prélèvement de part et d'autre d'un bloc H(p), à condition de compenser dans la branche déplacée." },
          { t: "cases", items: ["sommateur déplacé de l'aval vers l'amont de H : l'entrée ajoutée passe par un bloc {{1|H(p)}}", "sommateur déplacé de l'amont vers l'aval de H : l'entrée ajoutée passe par un bloc H(p)", "prélèvement déplacé de l'aval vers l'amont de H : la branche prélevée passe par H(p)", "prélèvement déplacé de l'amont vers l'aval de H : la branche prélevée passe par {{1|H(p)}}"] },
          { t: "expl", x: "Vérification par le calcul : S = H E + X peut s'écrire S = H (E + {{X|H}}). Le signal X ajouté avant H doit donc être divisé par H." },
        ],
      ],
      minitest: [
        { id: "sb1", type: "qcm", niveau: "revision", gen: () => { const a = R(2, 6), b = R(1, 5), c = R(2, 6); const H1 = `{{${a}|p}}`, H2 = `{{${c}|1 + ${b}p}}`; return { enonce: `Deux blocs H_{1}(p) = ${H1} et H_{2}(p) = ${H2} sont en série. Quelle est la fonction de transfert équivalente ?`, options: opts(`{{${a * c}|p(1 + ${b}p)}}`, [`${H1} + ${H2}`, `{{${a + c}|p(1 + ${b}p)}}`, `{{${a * c}|p + 1 + ${b}p}}`], [`{{${a * c}|1 + ${b}p}}`]), correct: 0, explication: `En série, on multiplie : {{${a}|p}} × {{${c}|1 + ${b}p}} = {{${a * c}|p(1 + ${b}p)}}.`, pourquoi: { 1: "On additionne pour des blocs en parallèle, pas en série.", 2: "Les numérateurs se multiplient." } }; } },
        { id: "sb2", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour déplacer un sommateur de la sortie d'un bloc H vers son entrée, on fait passer l'entrée ajoutée par un bloc {{1|H}}.", reponse: true, explication: "H E + X = H (E + {{X|H}})." },
          { enonce: "Pour déplacer un point de prélèvement de la sortie d'un bloc H vers son entrée, on fait passer la branche prélevée par un bloc {{1|H}}.", reponse: false, explication: "On prélève alors E au lieu de H E : il faut multiplier la branche par H pour retrouver H E." },
          { enonce: "Deux blocs en parallèle (même entrée, sorties additionnées) équivalent à un bloc H_{1} + H_{2}.", reponse: true, explication: "S = H_{1} E + H_{2} E = (H_{1} + H_{2}) E." },
        ] },
      ],
    },
    {
      id: "black",
      titre: "FTBO, FTBF et formule de Black",
      cartes: [
        [
          { t: "figure", svg: SVG_BLACK, legende: "Boucle fermée : chaîne directe A(p), chaîne de retour B(p)." },
          { t: "def", x: "[r]Fonction de transfert en boucle ouverte[/r] : FTBO(p) = {{R(p)|ε(p)}} = A(p) × B(p), produit de tous les blocs de la boucle." },
          { t: "def", x: "[r]Formule de Black[/r] : FTBF(p) = {{S(p)|E(p)}} = {{A(p)|1 + A(p) B(p)}} (comparateur avec signe − sur le retour)." },
          { t: "expl", x: "Démonstration : S = A ε et ε = E − B S. Donc S = A E − A B S, puis S (1 + A B) = A E." },
          { t: "expl", x: "Retour unitaire (B = 1) : FTBF = {{FTBO|1 + FTBO}}. Si le retour a un signe +, la formule devient {{A|1 − A B}}." },
        ],
        [
          { t: "formule", x: "A(p) = {{K|1 + τp}}, B = 1 : FTBF = {{K|1 + K + τp}} = {{K|1 + K}} × {{1|1 + {{τ|1 + K}} p}}" },
          { t: "expl", x: "La boucle fermée reste un premier ordre, avec un gain {{K|1 + K}} < 1 et une constante de temps divisée par 1 + K : le système bouclé est plus **rapide**. Exemple : K = 9 et τ = 1 s donnent un gain 0,9 et une constante de temps 0,1 s." },
          { t: "figure", svg: SVG_PERT, legende: "Perturbation P entre le correcteur et le système (retour unitaire)." },
          { t: "expl", x: "Avec une perturbation, on utilise la **superposition** : S = {{C G|1 + C G}} E + {{G|1 + C G}} P. Chaque terme se calcule en annulant l'autre entrée." },
        ],
      ],
      minitest: [
        { id: "bl1", type: "calcul", niveau: "revision", gen: () => { const K = R(1, 19); return { enonce: `A(p) = {{${K}|1 + 2p}} est bouclé avec un retour unitaire. Calcule le gain statique de la FTBF.`, reponse: frac(K, K + 1), explication: `FTBF = {{${K}|1 + ${K} + 2p}} : en p = 0, on obtient {{${K}|${K + 1}}}.` }; } },
        { id: "bl2", type: "calcul", niveau: "revision", gen: () => { const K = R(1, 9), tau = pick([1, 2, 5, 10]); return { enonce: `A(p) = {{${K}|1 + ${tau}p}} est bouclé avec un retour unitaire. La FTBF est un premier ordre : calcule sa constante de temps, en secondes.`, reponse: frac(tau, K + 1), unite: "s", explication: `FTBF = {{${K}|${K + 1} + ${tau}p}} = {{${frac(K, K + 1)}|1 + {{${tau}|${K + 1}}}p}}. La constante de temps vaut {{${tau}|${K + 1}}} s.` }; } },
        { id: "bl3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Chaîne directe A(p), chaîne de retour B(p), comparateur « + − ». La FTBF vaut :", options: ["{{A|1 + A B}}", "{{A|1 − A B}}", "{{A B|1 + A B}}", "{{1|1 + A B}}"], correct: 0, explication: "Formule de Black, avec un signe − sur le retour.", pourquoi: { 1: "Ce serait le cas d'un retour avec un signe +.", 2: "Ce n'est vrai que si B = 1 (retour unitaire)." } },
          { enonce: "La FTBO d'une boucle de chaîne directe A(p) et de retour B(p) est :", options: ["A(p) × B(p)", "{{A|1 + A B}}", "A(p)", "A(p) + B(p)"], correct: 0, explication: "On ouvre la boucle au niveau du comparateur : le signal traverse A puis B.", pourquoi: { 1: "C'est la FTBF.", 2: "Il faut tous les blocs de la boucle, y compris le retour." } },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Moteur à courant continu : de l'équation à la réponse",
      enonce: [
        { t: "texte", x: "Un moteur est modélisé par τ ω′(t) + ω(t) = K u(t), avec K = 2 rad·s^{-1}·V^{-1} et τ = 0,05 s. Les conditions initiales sont nulles. À t = 0, on applique un échelon de tension de 12 V." },
        { t: "texte", x: "1) Donne la fonction de transfert H(p) = {{Ω(p)|U(p)}}.\n2) Écris Ω(p), puis donne la vitesse finale et la vitesse initiale.\n3) Calcule la pente à l'origine ω′(0^{+}).\n4) Retrouve ω(t) par décomposition en éléments simples." },
      ],
      corrige: [
        { t: "expl", x: "1) τ p Ω + Ω = K U, donc H(p) = {{K|1 + τp}} = {{2|1 + 0,05p}}." },
        { t: "expl", x: "2) U(p) = {{12/p}}, donc Ω(p) = {{24|p(1 + 0,05p)}}. Valeur finale : lim_{p→0} p Ω(p) = 24 rad·s^{-1}. Valeur initiale : lim_{p→+∞} {{24|1 + 0,05p}} = 0." },
        { t: "expl", x: "3) ℒ[ω′] = p Ω(p) − ω(0) = p Ω(p). Par la valeur initiale : ω′(0^{+}) = lim_{p→+∞} p × p Ω(p) = lim {{24p|1 + 0,05p}} = {{24/0,05}} = 480 rad·s^{-2}." },
        { t: "expl", x: "4) Ω(p) = {{24|p(1 + 0,05p)}} = {{480|p(p + 20)}} = {{24/p}} − {{24|p + 20}}. Avec la table : ω(t) = 24 (1 − e^{−20t})." },
        { t: "texte", x: "Vérification : ω(0) = 0, ω tend vers 24, et ω′(0) = 24 × 20 = 480 rad·s^{-2}, comme trouvé avec les théorèmes." },
      ],
    },
    {
      titre: "Exercice 2 — Réduction d'un schéma-blocs à deux boucles",
      enonce: [
        { t: "figure", svg: SVG_EXO2, legende: "Asservissement de position θ avec boucle interne de vitesse (retour Kv) et capteur de position Kc." },
        { t: "texte", x: "Données : G_{1}(p) = {{K_{1}|1 + τ_{1}p}} avec K_{1} = 10 et τ_{1} = 0,01 s ; K_{v} = 0,1 ; C = 5 ; K_{c} = 2.\n1) Calcule la fonction de transfert de la boucle interne.\n2) Calcule la FTBO de la boucle externe.\n3) Calcule la FTBF {{θ(p)|θ_{c}(p)}} et son gain statique." },
      ],
      corrige: [
        { t: "expl", x: "1) Formule de Black sur la boucle interne : {{G_{1}|1 + K_{v} G_{1}}} = {{10|1 + 0,01p + 1}} = {{10|2 + 0,01p}} = {{5|1 + 0,005p}}." },
        { t: "expl", x: "2) La boucle externe contient C, la boucle interne, l'intégrateur et le capteur : FTBO = 5 × {{5|1 + 0,005p}} × {{1/p}} × 2 = {{50|p(1 + 0,005p)}}." },
        { t: "expl", x: "3) L'adaptateur K_{c} est en dehors de la boucle : FTBF = K_{c} × {{A|1 + A K_{c}}} avec A = {{25|p(1 + 0,005p)}}." },
        { t: "formule", x: "FTBF = {{50|p(1 + 0,005p) + 50}} = {{1|1 + 0,02p + 0,0001p^{2}}}" },
        { t: "texte", x: "Gain statique : 1 (en p = 0). C'est normal : la FTBO est de classe 1, et l'adaptateur est identique au capteur. Vérification par calcul formel : FTBF = {{10000|(p + 100)^{2}}}, même résultat." },
      ],
    },
    {
      titre: "Exercice 3 — Régulation de vitesse avec perturbation",
      enonce: [
        { t: "figure", svg: SVG_PERT, legende: "Correcteur C(p) = K_{p}, système G(p) = {{K|1 + τp}}, perturbation P." },
        { t: "texte", x: "Avec K_{p} = 4, K = 2, la consigne est un échelon E_{0} = 10 et la perturbation un échelon P_{0} = −1 (couple résistant).\n1) Exprime S(p) en fonction de E(p) et P(p).\n2) Calcule la valeur finale de s(t).\n3) Que vaudrait-elle sans perturbation ?" },
      ],
      corrige: [
        { t: "expl", x: "1) Superposition. Avec P = 0 : {{S|E}} = {{K_{p} G|1 + K_{p} G}}. Avec E = 0 : le signal P traverse G, et la boucle donne {{S|P}} = {{G|1 + K_{p} G}}." },
        { t: "formule", x: "S(p) = {{8|9 + τp}} E(p) + {{2|9 + τp}} P(p)" },
        { t: "expl", x: "2) Valeur finale, avec E(p) = {{10/p}} et P(p) = −{{1/p}} : s(+∞) = {{8|9}} × 10 − {{2|9}} × 1 = {{78/9}} = {{26/3}} ≈ 8,67." },
        { t: "expl", x: "3) Sans perturbation : {{80/9}} ≈ 8,89. La perturbation fait baisser la sortie, mais la boucle divise son effet par 1 + K_{p} K = 9 (en boucle ouverte, elle ferait baisser la sortie de K × 1 = 2)." },
        { t: "texte", x: "Vérification : résultats retrouvés par calcul formel (sympy), et la valeur finale ne dépend pas de τ." },
      ],
    },
    {
      titre: "Exercice 4 — Transformées à la main",
      enonce: [
        { t: "texte", x: "1) Calcule la transformée de Laplace de f(t) = 2 + 3t − e^{−4t} (t ≥ 0).\n2) Un créneau vaut E_{0} entre t = 0 et t = T, et 0 ensuite. Écris-le avec des échelons, puis calcule sa transformée.\n3) Vérifie avec le théorème de la valeur finale que le créneau tend vers 0." },
      ],
      corrige: [
        { t: "expl", x: "1) Linéarité et table : F(p) = {{2/p}} + {{3|p^{2}}} − {{1|p + 4}}." },
        { t: "texte", x: "En réduisant au même dénominateur : F(p) = {{p^{2} + 11p + 12|p^{2}(p + 4)}}." },
        { t: "expl", x: "2) Le créneau est la différence de deux échelons : f(t) = E_{0} u(t) − E_{0} u(t − T). Théorème du retard :" },
        { t: "formule", x: "F(p) = {{E_{0}|p}} (1 − e^{−Tp})" },
        { t: "expl", x: "3) p F(p) = E_{0} (1 − e^{−Tp}), qui tend vers E_{0} × (1 − 1) = 0 quand p tend vers 0. Le créneau tend bien vers 0." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { const K = R(1, 9), E = R(1, 10), tau = pick([0.5, 1, 2]); return { enonce: `A(p) = {{${K}|1 + ${fr(tau)}p}} est placé dans une boucle à retour unitaire. On applique une consigne en échelon d'amplitude ${E}. Calcule la valeur finale de la sortie (fraction exacte acceptée).`, reponse: frac(K * E, K + 1), explication: `FTBF = {{${K}|${K + 1} + ${fr(tau)}p}}. s(+∞) = lim_{p→0} p × FTBF × {{${E}|p}} = {{${K} × ${E}|${K + 1}}} = ${F(K * E, K + 1)}. Elle n'atteint pas ${E} : la FTBO est de classe 0.` }; } },
    { id: "f2", type: "qcm", niveau: "comprehension", gen: () => { const E = R(2, 9), T = R(2, 6); return { enonce: `Un signal vaut 0 pour t < ${T} et ${E} pour t ≥ ${T}. Sa transformée de Laplace est :`, options: [`{{${E} e^{−${T}p}|p}}`, `{{${E}|p}} − ${T}`, `{{${E}|p}} e^{${T}p}`, `{{${E}|p + ${T}}}`], correct: 0, explication: `C'est l'échelon ${E} u(t) retardé de ${T} s : ℒ = e^{−${T}p} × {{${E}|p}}.`, pourquoi: { 2: "Un retard multiplie par e^{−τp}, avec un exposant négatif.", 3: "{{1|p + a}} correspond à une exponentielle décroissante, pas à un retard." } }; } },
    { id: "f3", type: "calcul", niveau: "comprehension", gen: () => { const K1 = R(2, 10), B1 = pick([1, 2, 3]), K2 = R(1, 5); const n = K1 * K2, d = 1 + K1 * B1; return { enonce: `Une boucle interne de chaîne directe ${K1} et de retour ${B1} est suivie d'un bloc de gain ${K2}. L'ensemble est bouclé par un retour unitaire. Calcule le gain de la FTBF (fraction exacte).`, reponse: frac(n, d + n), explication: `Boucle interne : {{${K1}|1 + ${K1} × ${B1}}} = {{${K1}|${d}}}. Chaîne directe : {{${n}|${d}}}. Retour unitaire : {{{{${n}|${d}}}|1 + {{${n}|${d}}}}} = {{${n}|${d} + ${n}}} = ${F(n, d + n)}.` }; } },
    { id: "f4", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles égalités sont vraies (f causale, F = ℒ[f]) ?", options: ["ℒ[f′] = p F(p) − f(0^{+})", "ℒ[f(t − τ)] = e^{−τp} F(p)", "ℒ[f × g] = F(p) × G(p)", "ℒ[f′] = p F(p) dans tous les cas"], correct: [0, 1], explication: "Dérivation et retard sont du cours. La transformée d'un produit n'est pas le produit des transformées.", pourquoi: { 2: "Faux en général : par exemple ℒ[1 × 1] = {{1/p}} alors que {{1/p}} × {{1/p}} = {{1|p^{2}}}.", 3: "Seulement si f(0^{+}) = 0." } },
      { enonce: "H(p) = {{4(1 + p)|p(2 + 6p + 4p^{2})}}. Quelles affirmations sont vraies ?", options: ["La classe est 1", "L'ordre est 3", "Le gain K vaut 2", "Le gain K vaut 4"], correct: [0, 1, 2], explication: "H(p) = {{4(1 + p)|2p(1 + 3p + 2p^{2})}} = {{2(1 + p)|p(1 + 3p + 2p^{2})}} : K = 2, classe 1, ordre 1 + 2 = 3.", pourquoi: { 3: "Il faut d'abord rendre égal à 1 le terme constant du dénominateur : on divise par 2." } },
    ] },
    { id: "f5", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Pour F(p) = {{ω|p^{2} + ω^{2}}}, lim_{p→0} p F(p) = 0, donc sin(ωt) tend vers 0.", reponse: false, explication: "sin(ωt) n'a pas de limite : le théorème de la valeur finale ne s'applique pas." },
      { enonce: "Si la FTBO est de classe 1 et le retour unitaire, le gain statique de la FTBF vaut 1.", reponse: true, explication: "FTBO = {{K|p}} × (…) donne FTBF = {{K|p(…) + K}}, qui vaut 1 en p = 0." },
      { enonce: "Boucler un premier ordre {{K|1 + τp}} par un retour unitaire donne un premier ordre plus lent.", reponse: false, explication: "La constante de temps devient {{τ|1 + K}} : plus petite, donc le système est plus rapide." },
    ] },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const K = R(1, 6), E = R(1, 5), tau = pick([0.1, 0.2, 0.5, 2, 4]); return { enonce: `Un système de fonction de transfert {{${K}|1 + ${fr(tau)}p}} reçoit un échelon d'amplitude ${E}. Calcule la pente à l'origine s′(0^{+}) avec le théorème de la valeur initiale.`, reponse: fr((K * E) / tau), explication: `S(p) = {{${K * E}|p(1 + ${fr(tau)}p)}} et s(0) = 0, donc ℒ[s′] = p S(p). s′(0^{+}) = lim_{p→+∞} p × p S(p) = lim {{${K * E}p|1 + ${fr(tau)}p}} = {{${K * E}|${fr(tau)}}} = ${fr((K * E) / tau)}.` }; } },
    { id: "f7", type: "relier", niveau: "comprehension", variants: [
      { enonce: "On déplace un élément de part et d'autre d'un bloc H(p). Relie chaque déplacement au bloc à ajouter dans la branche déplacée.", paires: [["Sommateur, de l'aval vers l'amont de H", "1/H"], ["Sommateur, de l'amont vers l'aval de H", "H"], ["Prélèvement, de l'aval vers l'amont de H", "H (prélèvement)"], ["Prélèvement, de l'amont vers l'aval de H", "1/H (prélèvement)"]], explication: "On vérifie chaque cas en écrivant les signaux : par exemple H E + X = H (E + {{X|H}})." },
      { enonce: "Relie chaque situation à la fonction de transfert équivalente.", paires: [["H1 et H2 en série", "H1·H2"], ["H1 et H2 en parallèle", "H1 + H2"], ["A bouclé par B (signe −)", "A/(1 + AB)"], ["A bouclé par B (signe +)", "A/(1 − AB)"]], explication: "Série : produit ; parallèle : somme ; boucle : formule de Black." },
    ] },
    { id: "f8", type: "calcul", niveau: "comprehension", gen: () => { const Kp = R(1, 6), K = R(1, 4), E = R(2, 10), P = R(1, 3); const n = Kp * K * E - K * P, d = 1 + Kp * K; return { enonce: `Régulation : correcteur K_{p} = ${Kp}, système {{${K}|1 + p}}, retour unitaire, perturbation ajoutée entre le correcteur et le système. Consigne : échelon ${E} ; perturbation : échelon −${P}. Calcule la valeur finale de la sortie (fraction exacte).`, reponse: frac(n, d), explication: `S = {{${Kp * K}|${d} + p}} E + {{${K}|${d} + p}} P. Valeur finale : {{${Kp * K} × ${E} − ${K} × ${P}|${d}}} = ${F(n, d)}.` }; } },
  ],
  verifications: [
    "Table des transformées, transformée du créneau et de 2 + 3t − e^{−4t} recalculées avec sympy (laplace_transform).",
    "Exercice 1 : valeurs finale (24), initiale (0), pente (480) et ω(t) = 24(1 − e^{−20t}) vérifiées avec sympy (limites et transformée inverse).",
    "Exercice 2 : boucle interne et FTBF = 10000/(p + 100)² vérifiées par calcul formel ; exercice 3 : valeur finale 26/3 vérifiée.",
    "Générateurs tirés des centaines de fois : réponses recalculées indépendamment (gains de boucle, constantes de temps, valeurs finales, pente à l'origine) et options des QCM toutes différentes.",
  ],
  imprecisions: [
    "Le programme ne fixe pas la liste exacte des transformées à connaître : la table donnée (Dirac, échelon, rampe, t^{n}, exponentielle, t e^{−at}, sinus, cosinus) est celle des formulaires usuels de CPGE.",
    "Les performances (stabilité, rapidité, précision) sont traitées dans les chapitres « Réponses temporelles » et « Réponse fréquentielle, performances des asservissements ».",
  ],
};
