// CPGE — Étape 5 (Maths, MPSI et PTSI) : Raisonnement, ensembles, applications, relations.
// Contenu rédigé par Claude à partir du programme officiel 2021 (« Raisonnement et vocabulaire ensembliste »). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const M = (n) => (n < 0 ? `−${-n}` : `${n}`);
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(Math.abs(p), q) || 1; p /= g; q /= g; return q === 1 ? M(p) : `${p < 0 ? "−" : ""}${Math.abs(p)}/${q}`; };
const F = (p, q) => { const s = frac(p, q); return s.includes("/") ? `${s.startsWith("−") ? "−" : ""}{{${s.replace("−", "")}}}` : s; };
const VF = (b) => (b ? "vraie" : "fausse");
// ensemble de n entiers distincts tirés dans [a, b], trié
const randSet = (n, a, b) => { const s = new Set(); while (s.size < n) s.add(R(a, b)); return [...s].sort((x, y) => x - y); };
const setTxt = (E) => (E.length ? `{${E.map(M).join(", ")}}` : "∅");
const mod = (a, n) => ((a % n) + n) % n;

const SVG = (W, H, body) => `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const FIG_DOMINOS = SVG(320, 120,
  `<line x1="10" y1="100" x2="310" y2="100" stroke="#fff" stroke-width="1"/>` +
  [0, 1, 2, 3, 4, 5].map((k) => { const x = 30 + k * 45; return `<rect x="${x}" y="46" width="12" height="54" fill="none" stroke="${k === 0 ? "#35d07f" : "#4ea4ff"}" stroke-width="2" transform="rotate(${k < 3 ? 25 : 0} ${x + 12} 100)"/><text x="${x - 2}" y="116" fill="#fff" font-size="11">P(${k})</text>`; }).join("") +
  `<text x="10" y="16" fill="#35d07f" font-size="12">initialisation : P(0) tombe</text><text x="10" y="33" fill="#4ea4ff" font-size="12">hérédité : chacun fait tomber le suivant</text>`);
const FIG_VENN = SVG(300, 170,
  `<rect x="6" y="6" width="288" height="158" fill="none" stroke="#fff" stroke-width="1"/><text x="14" y="24" fill="#fff" font-size="12">E</text>` +
  `<circle cx="115" cy="88" r="58" fill="#4ea4ff" fill-opacity="0.2" stroke="#4ea4ff" stroke-width="2"/><circle cx="185" cy="88" r="58" fill="#ffa53a" fill-opacity="0.2" stroke="#ffa53a" stroke-width="2"/>` +
  `<text x="70" y="92" fill="#4ea4ff" font-size="12">A ∖ B</text><text x="134" y="92" fill="#fff" font-size="12">A ∩ B</text><text x="200" y="92" fill="#ffa53a" font-size="12">B ∖ A</text>` +
  `<text x="88" y="24" fill="#4ea4ff" font-size="12">A</text><text x="204" y="24" fill="#ffa53a" font-size="12">B</text><text x="230" y="156" fill="#c792ff" font-size="12">hors A ∪ B</text>`);
const arrow = `<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fff"/></marker></defs>`;
const panel = (ox, nE, nF, map, title, color) => {
  const yE = (i) => 50 + (i - (nE - 1) / 2) * 30, yF = (j) => 50 + (j - (nF - 1) / 2) * 30;
  let s = `<ellipse cx="${ox + 20}" cy="50" rx="16" ry="44" fill="none" stroke="#fff"/><ellipse cx="${ox + 84}" cy="50" rx="16" ry="44" fill="none" stroke="#fff"/>`;
  for (let i = 0; i < nE; i++) s += `<circle cx="${ox + 20}" cy="${yE(i)}" r="3" fill="#4ea4ff"/>`;
  for (let j = 0; j < nF; j++) s += `<circle cx="${ox + 84}" cy="${yF(j)}" r="3" fill="${map.includes(j) ? "#ffa53a" : "#ff5a5a"}"/>`;
  map.forEach((j, i) => { s += `<line x1="${ox + 24}" y1="${yE(i)}" x2="${ox + 79}" y2="${yF(j)}" stroke="#fff" stroke-width="1.2" marker-end="url(#ar)"/>`; });
  return s + `<text x="${ox + 52}" y="116" fill="${color}" font-size="12" text-anchor="middle">${title}</text>`;
};
const FIG_APPLI = SVG(330, 126, arrow + panel(2, 2, 3, [0, 1], "injective", "#4ea4ff") + panel(114, 3, 2, [0, 0, 1], "surjective", "#ffa53a") + panel(226, 3, 3, [1, 0, 2], "bijective", "#35d07f"));
const FIG_CLASSES = SVG(320, 120,
  `<rect x="6" y="10" width="308" height="80" fill="none" stroke="#fff"/><line x1="108" y1="10" x2="108" y2="90" stroke="#fff"/><line x1="210" y1="10" x2="210" y2="90" stroke="#fff"/>` +
  `<text x="18" y="48" fill="#4ea4ff" font-size="13">0, 3, 6, −3, …</text><text x="120" y="48" fill="#ffa53a" font-size="13">1, 4, 7, −2, …</text><text x="222" y="48" fill="#35d07f" font-size="13">2, 5, 8, −1, …</text>` +
  `<text x="38" y="110" fill="#4ea4ff" font-size="12">classe de 0</text><text x="140" y="110" fill="#ffa53a" font-size="12">classe de 1</text><text x="242" y="110" fill="#35d07f" font-size="12">classe de 2</text>`);

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "hypothèse" }, { c: "v", x: "conclusion" }];

// connecteurs pour les questions de logique
const FORM = [
  ["P et Q", (p, q) => p && q], ["P ou Q", (p, q) => p || q], ["P ⇒ Q", (p, q) => !p || q], ["P ⇔ Q", (p, q) => p === q],
  ["Q ⇒ P", (p, q) => !q || p], ["non(P) ou Q", (p, q) => !p || q], ["non(P et Q)", (p, q) => !(p && q)], ["non(P) ⇒ Q", (p, q) => p || q],
];

export default {
  id: "m-raisonnement",
  module: "cpge",
  matiere: "Maths",
  titre: "Raisonnement, ensembles, applications et relations",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 5,
  prerequis: ["Niveau bac : récurrence, ensembles de nombres", "Sommes et produits (étape 1)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "En prépa, on ne se contente plus de calculer : il faut **démontrer**. Ce chapitre donne le vocabulaire (logique, ensembles, applications) et les grandes méthodes de démonstration." },
    { t: "intro", x: "Ces outils servent dans tous les chapitres : écrire une négation sans se tromper, choisir entre récurrence, contraposée ou absurde, montrer qu'une application est bijective." },
    { t: "liste", items: ["Manipuler les connecteurs et les négations", "Écrire et nier des phrases avec ∀ et ∃", "Choisir un mode de raisonnement (contraposée, absurde, analyse-synthèse…)", "Rédiger une récurrence (simple, double, forte)", "Utiliser le vocabulaire des ensembles", "Étudier injectivité, surjectivité, bijectivité", "Reconnaître une relation d'équivalence ou d'ordre"] },
  ],
  notions: [
    {
      id: "logique",
      titre: "Assertions et connecteurs logiques",
      cartes: [
        [
          { t: "def", x: "Une [r]assertion[/r] est une phrase qui est soit vraie, soit fausse. À partir de P et Q, on forme : non P, P et Q, P ou Q (ou **inclusif** : l'un, l'autre ou les deux), [r]P ⇒ Q[/r] (implication), [r]P ⇔ Q[/r] (équivalence)." },
          { t: "def", x: "P ⇒ Q est **fausse dans un seul cas** : P vraie et Q fausse. Elle a la même valeur que « non(P) ou Q »." },
          { t: "cases", items: ["P vraie, Q vraie : P ⇒ Q vraie", "P vraie, Q fausse : P ⇒ Q **fausse**", "P fausse, Q vraie : P ⇒ Q vraie", "P fausse, Q fausse : P ⇒ Q vraie"] },
          { t: "expl", x: "Dans P ⇒ Q, on dit que Q est une **condition nécessaire** pour P, et que P est une **condition suffisante** pour Q. Exemple : « x = 2 ⇒ x^{2} = 4 » : x^{2} = 4 est nécessaire pour avoir x = 2, mais pas suffisant (x = −2)." },
        ],
        [
          { t: "def", x: "[r]Négations à connaître[/r] :" },
          { t: "cases", items: ["non(non P) = P", "non(P et Q) = non P ou non Q", "non(P ou Q) = non P et non Q", "non(P ⇒ Q) = P et non Q"] },
          { t: "expl", x: "Piège classique : la négation d'une implication n'est **pas** une implication. « Il pleut ⇒ je prends mon parapluie » a pour négation « il pleut **et** je ne prends pas mon parapluie »." },
          { t: "expl", x: "P ⇔ Q signifie (P ⇒ Q) et (Q ⇒ P). Pour démontrer une équivalence, on montre souvent les deux implications séparément." },
        ],
      ],
      minitest: [
        { id: "lo1", type: "vf", niveau: "revision", gen: () => { const p = Math.random() < 0.5, q = Math.random() < 0.5; const [txt, f] = pick(FORM); const v = f(p, q); return { enonce: `On suppose P ${VF(p)} et Q ${VF(q)}. L'assertion « ${txt} » est vraie.`, reponse: v, explication: `Avec P ${VF(p)} et Q ${VF(q)}, « ${txt} » est ${VF(v)}.${txt.includes("⇒") ? " Rappel : une implication n'est fausse que si l'hypothèse est vraie et la conclusion fausse." : ""}` }; } },
        { id: "lo2", type: "qcm", niveau: "revision", variants: [
          { enonce: "La négation de « P ⇒ Q » est :", options: ["P et non Q", "non P ⇒ non Q", "Q ⇒ P", "non P et Q"], correct: 0, explication: "P ⇒ Q n'est fausse que lorsque P est vraie et Q fausse.", pourquoi: { 1: "Ce n'est pas une négation : une négation d'implication n'est pas une implication.", 2: "C'est la réciproque, pas la négation." } },
          { enonce: "La négation de « x ≥ 0 et y ≥ 0 » est :", options: ["x < 0 ou y < 0", "x < 0 et y < 0", "x ≤ 0 ou y ≤ 0", "x ≥ 0 ou y ≥ 0"], correct: 0, explication: "non(P et Q) = non P ou non Q, et la négation de x ≥ 0 est x < 0.", pourquoi: { 1: "Le « et » devient « ou ».", 2: "La négation de x ≥ 0 est x < 0 (stricte)." } },
        ] },
        { id: "lo3", type: "completer", niveau: "revision", variants: [
          { enonce: "« x = 3 ⇒ x^{2} = 9 » : la condition x^{2} = 9 est ___ pour avoir x = 3.", choix: ["nécessaire", "suffisante", "nécessaire et suffisante"], correct: 0, explication: "Si x = 3, alors forcément x^{2} = 9 : c'est nécessaire. Mais x^{2} = 9 n'entraîne pas x = 3 (x = −3)." },
          { enonce: "« n est multiple de 4 ⇒ n est pair » : être multiple de 4 est une condition ___ pour être pair.", choix: ["suffisante", "nécessaire", "nécessaire et suffisante"], correct: 0, explication: "Être multiple de 4 suffit pour être pair, mais n'est pas nécessaire (6 est pair)." },
        ] },
      ],
    },
    {
      id: "quantificateurs",
      titre: "Quantificateurs",
      cartes: [
        [
          { t: "def", x: "[r]∀[/r] se lit « pour tout » ; [r]∃[/r] se lit « il existe (au moins un) » ; [r]∃![/r] se lit « il existe un unique »." },
          { t: "expl", x: "Exemple : « ∀x ∈ ℝ, x^{2} ≥ 0 » est vraie. « ∃x ∈ ℝ, x^{2} = 2 » est vraie (x = √2). « ∃!x ∈ ℝ, x^{2} = 2 » est fausse (deux solutions)." },
          { t: "def", x: "[r]Négation[/r] : on échange ∀ et ∃, puis on nie la propriété. non(∀x, P(x)) = ∃x, non P(x) ; non(∃x, P(x)) = ∀x, non P(x)." },
          { t: "expl", x: "Pour montrer qu'un énoncé « ∀x, P(x) » est faux, il suffit d'**un** contre-exemple." },
        ],
        [
          { t: "def", x: "[r]L'ordre des quantificateurs compte[/r] quand ils sont différents. ∀x ∃y : y peut dépendre de x. ∃y ∀x : le même y doit marcher pour tous les x." },
          { t: "cases", items: ["∀x ∈ ℝ, ∃y ∈ ℝ, y > x : vraie (y = x + 1)", "∃y ∈ ℝ, ∀x ∈ ℝ, y > x : fausse (aucun réel n'est plus grand que tous)", "∀x ∀y = ∀y ∀x : on peut échanger", "∃x ∃y = ∃y ∃x : on peut échanger"] },
          { t: "expl", x: "Exemple : f est **majorée** : ∃M ∈ ℝ, ∀x ∈ ℝ, f(x) ≤ M. Négation (f non majorée) : ∀M ∈ ℝ, ∃x ∈ ℝ, f(x) > M." },
        ],
      ],
      minitest: [
        { id: "qt1", type: "vf", niveau: "revision", gen: () => { const E = randSet(4, -5, 9); const a = R(-4, 6); const k = R(0, 3); const st = [[`∀x ∈ ${setTxt(E)}, x > ${M(a)}`, E.every((x) => x > a)], [`∃x ∈ ${setTxt(E)}, x > ${M(a)}`, E.some((x) => x > a)], [`∀x ∈ ${setTxt(E)}, x est pair`, E.every((x) => mod(x, 2) === 0)], [`∃x ∈ ${setTxt(E)}, x ≤ ${M(a)}`, E.some((x) => x <= a)]][k]; return { enonce: `L'assertion « ${st[0]} » est vraie.`, reponse: st[1], explication: k === 0 || k === 2 ? `« ∀ » : il faut que **tous** les éléments conviennent. ${st[1] ? "C'est le cas." : "Un seul contre-exemple suffit à la rendre fausse."}` : `« ∃ » : il suffit d'**un** élément qui convient. ${st[1] ? "Il y en a au moins un." : "Aucun ne convient."}` }; } },
        { id: "qt2", type: "qcm", niveau: "revision", variants: [
          { enonce: "La négation de « ∀x ∈ ℝ, f(x) ≤ 3 » est :", options: ["∃x ∈ ℝ, f(x) > 3", "∀x ∈ ℝ, f(x) > 3", "∃x ∈ ℝ, f(x) ≥ 3", "∀x ∈ ℝ, f(x) ≥ 3"], correct: 0, explication: "On change ∀ en ∃ et on nie f(x) ≤ 3 en f(x) > 3.", pourquoi: { 1: "Il faut aussi changer ∀ en ∃.", 2: "La négation de ≤ est > (stricte)." } },
          { enonce: "La négation de « ∃n ∈ ℕ, u_{n} = 0 » est :", options: ["∀n ∈ ℕ, u_{n} ≠ 0", "∃n ∈ ℕ, u_{n} ≠ 0", "∀n ∈ ℕ, u_{n} = 0", "u_{n} ≠ 0"], correct: 0, explication: "non(∃n, P(n)) = ∀n, non P(n).", pourquoi: { 1: "Il faut changer ∃ en ∀.", 3: "On ne peut pas supprimer le quantificateur : n ne serait plus défini." } },
        ] },
        { id: "qt3", type: "vf", niveau: "revision", variants: [
          { enonce: "« ∀x ∈ ℝ, ∃y ∈ ℝ, x + y = 0 » est vraie.", reponse: true, explication: "Pour chaque x, on prend y = −x (y dépend de x)." },
          { enonce: "« ∃y ∈ ℝ, ∀x ∈ ℝ, x + y = 0 » est vraie.", reponse: false, explication: "Le même y devrait convenir pour x = 0 (donc y = 0) et pour x = 1 (donc y = −1) : impossible." },
        ] },
      ],
    },
    {
      id: "methodes",
      titre: "Modes de raisonnement",
      cartes: [
        [
          { t: "def", x: "[r]Contraposée[/r] : « P ⇒ Q » équivaut à « non Q ⇒ non P ». On peut démontrer l'une à la place de l'autre." },
          { t: "expl", x: "Exemple : « n^{2} pair ⇒ n pair ». Contraposée : « n impair ⇒ n^{2} impair ». Si n = 2k + 1, n^{2} = 4k^{2} + 4k + 1 = 2(2k^{2} + 2k) + 1 est impair." },
          { t: "def", x: "Attention : la [r]réciproque[/r] de P ⇒ Q est Q ⇒ P. Elle n'est **pas** équivalente à P ⇒ Q (x = 2 ⇒ x^{2} = 4 est vraie, la réciproque est fausse)." },
          { t: "def", x: "[r]Raisonnement par l'absurde[/r] : on suppose le contraire de ce qu'on veut montrer et on aboutit à une contradiction." },
          { t: "def", x: "[r]Disjonction de cas[/r] : on sépare en cas qui couvrent toutes les possibilités (n pair / n impair, x ≥ 0 / x < 0)." },
        ],
        [
          { t: "def", x: "[r]Analyse-synthèse[/r] : pour trouver toutes les solutions d'un problème." },
          { t: "liste", items: ["**Analyse** : on suppose qu'une solution existe et on en déduit sa forme. Cela donne l'unicité (ou une liste de candidats).", "**Synthèse** : on vérifie que le(s) candidat(s) trouvé(s) sont bien solutions. Cela donne l'existence.", "**Conclusion** : on énonce les solutions."] },
          { t: "expl", x: "Exemple : trouver f : ℝ → ℝ telle que ∀x, f(x) + 2f(−x) = 3x. Analyse : en remplaçant x par −x, f(−x) + 2f(x) = −3x. On résout le système : f(x) = −3x. Synthèse : −3x + 2 × 3x = 3x. Conclusion : une seule solution, f(x) = −3x." },
          { t: "expl", x: "La synthèse n'est jamais facultative : l'analyse ne montre que des conditions **nécessaires**." },
        ],
      ],
      minitest: [
        { id: "me1", type: "qcm", niveau: "revision", variants: [
          { enonce: "La contraposée de « si n^{2} est pair, alors n est pair » est :", options: ["si n est impair, alors n^{2} est impair", "si n est pair, alors n^{2} est pair", "si n^{2} est impair, alors n est impair", "n^{2} est pair et n est impair"], correct: 0, explication: "Contraposée de P ⇒ Q : non Q ⇒ non P.", pourquoi: { 1: "C'est la réciproque (Q ⇒ P).", 2: "C'est non P ⇒ non Q : la contraposée de la réciproque.", 3: "C'est la négation." } },
          { enonce: "La contraposée de « si f est dérivable en a, alors f est continue en a » est :", options: ["si f n'est pas continue en a, alors f n'est pas dérivable en a", "si f est continue en a, alors f est dérivable en a", "si f n'est pas dérivable en a, alors f n'est pas continue en a", "f est dérivable en a et non continue en a"], correct: 0, explication: "non Q ⇒ non P.", pourquoi: { 1: "C'est la réciproque, et elle est fausse (|x| en 0).", 2: "C'est fausse aussi : |x| est continue en 0 sans être dérivable.", 3: "C'est la négation." } },
        ] },
        { id: "me2", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque situation au raisonnement le plus adapté.", paires: [["Montrer que √2 n'est pas rationnel", "absurde"], ["Montrer que « ∀x, x² ≥ x » est faux", "contre-exemple"], ["Trouver toutes les f vérifiant une équation", "analyse-synthèse"], ["Montrer une propriété de n^{3} − n selon la parité de n", "disjonction de cas"]], explication: "« n'est pas » : absurde ; faux pour tout : un contre-exemple (x = {{1/2}}) ; toutes les solutions : analyse-synthèse ; deux situations : disjonction de cas." },
          { enonce: "Relie chaque implication à son nom, pour P ⇒ Q.", paires: [["Q ⇒ P", "réciproque"], ["non Q ⇒ non P", "contraposée"], ["P et non Q", "négation"]], explication: "La contraposée est équivalente à P ⇒ Q, la réciproque non." },
        ] },
        { id: "me3", type: "vf", niveau: "revision", variants: [
          { enonce: "Démontrer la contraposée d'une implication suffit à démontrer l'implication.", reponse: true, explication: "P ⇒ Q et non Q ⇒ non P ont toujours la même valeur de vérité." },
          { enonce: "Si P ⇒ Q est vraie, alors sa réciproque Q ⇒ P est vraie.", reponse: false, explication: "x = 2 ⇒ x^{2} = 4 est vraie, mais x^{2} = 4 ⇒ x = 2 est fausse (x = −2)." },
          { enonce: "Dans une analyse-synthèse, on peut se passer de la synthèse si l'analyse aboutit à un seul candidat.", reponse: false, explication: "L'analyse donne une condition nécessaire ; seul le test de la synthèse prouve que le candidat est vraiment solution." },
        ] },
      ],
    },
    {
      id: "recurrence",
      titre: "Raisonnement par récurrence",
      cartes: [
        [
          { t: "def", x: "[r]Récurrence simple[/r] : soit P(n) une propriété. Si P(n_{0}) est vraie (**initialisation**) et si, pour tout n ≥ n_{0}, P(n) ⇒ P(n + 1) (**hérédité**), alors P(n) est vraie pour tout n ≥ n_{0}." },
          { t: "figure", svg: FIG_DOMINOS, legende: "Image des dominos : le premier tombe, et chacun fait tomber le suivant, donc tous tombent." },
          { t: "expl", x: "Rédaction de l'hérédité : « Soit n ≥ n_{0} **fixé** tel que P(n) est vraie. Montrons P(n + 1). » On n'écrit jamais « supposons P(n) vraie pour tout n » : c'est ce qu'on veut démontrer." },
          { t: "expl", x: "Exemple : P(n) : 2^{n} ≥ n + 1. Initialisation : 2^{0} = 1 ≥ 1. Hérédité : si 2^{n} ≥ n + 1, alors 2^{n+1} = 2 × 2^{n} ≥ 2n + 2 ≥ n + 2." },
        ],
        [
          { t: "def", x: "[r]Récurrence double[/r] : on initialise avec P(n_{0}) **et** P(n_{0} + 1), puis on montre (P(n) et P(n + 1)) ⇒ P(n + 2). Utile pour les suites u_{n+2} = au_{n+1} + bu_{n}." },
          { t: "def", x: "[r]Récurrence forte[/r] : on initialise avec P(n_{0}), puis on montre que (P(n_{0}) et … et P(n)) ⇒ P(n + 1). On peut utiliser **tous** les rangs précédents." },
          { t: "expl", x: "Exemple de récurrence forte : tout entier n ≥ 2 a un diviseur premier. Si n est premier, c'est fini ; sinon n = ab avec 2 ≤ a < n, et a a un diviseur premier par hypothèse, qui divise aussi n." },
          { t: "expl", x: "Un programme peut tester une propriété sur des milliers de cas : c'est utile pour conjecturer, mais **ce n'est pas une démonstration**." },
          { t: "code", x: "# Test (pas une preuve !) de 2**n >= n + 1 pour n de 0 à 99\nprint(all(2**n >= n + 1 for n in range(100)))  # True" },
        ],
      ],
      minitest: [
        { id: "re1", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 3), b = R(-2, 3) || 1, u0 = R(0, 3), u1 = R(1, 4); const u = [u0, u1]; for (let k = 2; k <= 5; k++) u.push(a * u[k - 1] + b * u[k - 2]); return { enonce: `u_{0} = ${u0}, u_{1} = ${u1} et u_{n+2} = ${a === 1 ? "" : a}u_{n+1} ${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}u_{n}. Calcule u_{5}.`, reponse: M(u[5]), explication: `On calcule de proche en proche : u_{2} = ${M(u[2])}, u_{3} = ${M(u[3])}, u_{4} = ${M(u[4])}, u_{5} = ${M(u[5])}. Il faut deux valeurs de départ : c'est pour cela qu'une récurrence double s'initialise sur deux rangs.` }; } },
        { id: "re2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Dans l'hérédité d'une récurrence simple, on écrit :", options: ["Soit n ≥ n_{0} tel que P(n) est vraie ; montrons P(n + 1).", "Supposons P(n) vraie pour tout n ; montrons P(n + 1).", "Montrons P(n + 1) pour tout n, puis P(n).", "Supposons P(n + 1) vraie ; montrons P(n)."], correct: 0, explication: "On fixe un n pour lequel P(n) est vraie, et on en déduit P(n + 1).", pourquoi: { 1: "« pour tout n » : c'est supposer ce qu'on veut démontrer.", 3: "C'est le sens inverse." } },
          { enonce: "Pour une suite définie par u_{n+2} = u_{n+1} + u_{n}, une récurrence double s'initialise en vérifiant :", options: ["P(0) et P(1)", "P(0) seulement", "P(1) seulement", "P(2) seulement"], correct: 0, explication: "L'hérédité utilise deux rangs consécutifs : il faut deux rangs de départ.", pourquoi: { 1: "Avec P(0) seul, on ne peut pas lancer l'hérédité qui a besoin de P(n) et P(n + 1)." } },
        ] },
        { id: "re3", type: "vf", niveau: "revision", variants: [
          { enonce: "Si P(n) ⇒ P(n + 1) pour tout n ≥ 0, alors P(n) est vraie pour tout n.", reponse: false, explication: "Il manque l'initialisation. Exemple : P(n) : « n + 1 ≤ n » est héréditaire mais toujours fausse." },
          { enonce: "Vérifier une propriété pour n = 0, 1, …, 1000 avec un ordinateur la démontre pour tout n.", reponse: false, explication: "Un test, même très long, ne couvre pas tous les entiers. Il faut une démonstration." },
        ] },
      ],
    },
    {
      id: "ensembles",
      titre: "Ensembles",
      cartes: [
        [
          { t: "def", x: "x ∈ E : x appartient à E. [r]A ⊂ E[/r] (A inclus dans E) : tout élément de A est dans E. A = B ⇔ (A ⊂ B et B ⊂ A) : c'est la **double inclusion**." },
          { t: "def", x: "[r]𝒫(E)[/r] est l'ensemble des parties (sous-ensembles) de E. Si E a n éléments, 𝒫(E) en a 2^{n}." },
          { t: "expl", x: "Exemple : 𝒫({1, 2}) = {∅, {1}, {2}, {1, 2} } : 4 = 2^{2} parties. Attention : 1 ∈ {1, 2} mais {1} ⊂ {1, 2} et {1} ∈ 𝒫({1, 2})." },
          { t: "def", x: "[r]Produit cartésien[/r] : E × F est l'ensemble des couples (x, y) avec x ∈ E et y ∈ F. Si E a n éléments et F en a p, E × F en a np." },
        ],
        [
          { t: "def", x: "Pour A, B parties de E : [r]A ∩ B[/r] (dans A **et** dans B), [r]A ∪ B[/r] (dans A **ou** dans B), [r]A ∖ B[/r] (dans A mais pas dans B), complémentaire [r]E ∖ A[/r], noté aussi Ā (dans E mais pas dans A)." },
          { t: "figure", svg: FIG_VENN, legende: "Diagramme de Venn : les zones A ∖ B, A ∩ B, B ∖ A et le complémentaire de A ∪ B." },
          { t: "cases", items: ["Complémentaire de A ∪ B = Ā ∩ B̄", "Complémentaire de A ∩ B = Ā ∪ B̄", "A ∖ B = A ∩ B̄", "A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)"] },
          { t: "expl", x: "Les deux premières égalités sont les **lois de De Morgan** : c'est la version « ensembles » de non(P ou Q) = non P et non Q." },
        ],
      ],
      minitest: [
        { id: "en1", type: "calcul", niveau: "revision", gen: () => { const n = R(2, 8); return { enonce: `E a ${n} éléments. Combien d'éléments a 𝒫(E) ?`, reponse: `${2 ** n}`, explication: `Pour chaque élément, on choisit s'il est dans la partie ou non : 2 choix, ${n} fois : 2^{${n}} = ${2 ** n}.` }; } },
        { id: "en2", type: "qcm", niveau: "revision", gen: () => { let A, B, I; do { A = randSet(4, 1, 9); B = randSet(4, 1, 9); I = A.filter((x) => B.includes(x)); } while (!I.length || I.length === 4); const U = [...new Set([...A, ...B])].sort((x, y) => x - y); const D = A.filter((x) => !B.includes(x)); const op = pick(["∩", "∪", "∖"]); const good = op === "∩" ? I : op === "∪" ? U : D; const cands = [I, U, D, B.filter((x) => !A.includes(x))].map(setTxt); const opts = [setTxt(good), ...[...new Set(cands)].filter((s) => s !== setTxt(good))].slice(0, 4); return { enonce: `A = ${setTxt(A)} et B = ${setTxt(B)}. Que vaut A ${op} B ?`, options: opts, correct: 0, explication: op === "∩" ? "A ∩ B : éléments communs aux deux." : op === "∪" ? "A ∪ B : éléments de l'un ou de l'autre (sans répétition)." : "A ∖ B : éléments de A qui ne sont pas dans B." }; } },
        { id: "en3", type: "vf", niveau: "revision", variants: [
          { enonce: "{1} ∈ 𝒫({1, 2, 3}).", reponse: true, explication: "{1} est une partie de {1, 2, 3}, donc un élément de 𝒫({1, 2, 3})." },
          { enonce: "1 ⊂ {1, 2, 3}.", reponse: false, explication: "1 est un élément : on écrit 1 ∈ {1, 2, 3}, ou {1} ⊂ {1, 2, 3}." },
          { enonce: "Le complémentaire de A ∩ B est Ā ∩ B̄.", reponse: false, explication: "Loi de De Morgan : c'est Ā ∪ B̄ (le « et » devient « ou »)." },
        ] },
      ],
    },
    {
      id: "applications",
      titre: "Applications : injection, surjection, bijection",
      cartes: [
        [
          { t: "def", x: "Une [r]application f : E → F[/r] associe à **chaque** x de E **un unique** f(x) dans F. f(x) est l'**image** de x ; si y = f(x), x est **un antécédent** de y." },
          { t: "def", x: "[r]Composée[/r] : si f : E → F et g : F → G, g ∘ f : E → G est définie par (g ∘ f)(x) = g(f(x)). En général g ∘ f ≠ f ∘ g." },
          { t: "def", x: "Pour A ⊂ E et B ⊂ F : [r]image directe[/r] f(A) = {f(x), x ∈ A} ; [r]image réciproque[/r] f^{−1}(B) = {x ∈ E, f(x) ∈ B}." },
          { t: "expl", x: "Exemple avec f(x) = x^{2} sur ℝ : f([−1, 2]) = [0, 4] et f^{−1}([1, 4]) = [−2, −1] ∪ [1, 2]. L'image réciproque existe toujours, même si f n'est pas bijective." },
          { t: "expl", x: "Autres outils du programme : la **restriction** de f à une partie A (même formule, ensemble de départ A) et la **fonction indicatrice** 1_{A} d'une partie A de E (1 sur A, 0 ailleurs)." },
        ],
        [
          { t: "def", x: "f est [r]injective[/r] si tout y de F a **au plus** un antécédent : f(x) = f(x') ⇒ x = x'. f est [r]surjective[/r] si tout y de F a **au moins** un antécédent. f est [r]bijective[/r] si elle est les deux : tout y a **exactement** un antécédent." },
          { t: "figure", svg: FIG_APPLI, legende: "À gauche, un point d'arrivée (rouge) n'est pas atteint : pas surjective. Au milieu, un point reçoit deux flèches : pas injective. À droite : bijective." },
          { t: "def", x: "Si f est bijective, sa [r]réciproque[/r] f^{−1} : F → E vérifie f^{−1} ∘ f = Id_{E} et f ∘ f^{−1} = Id_{F}. Si f et g sont bijectives, (g ∘ f)^{−1} = f^{−1} ∘ g^{−1}." },
          { t: "cases", items: ["x ↦ x^{2}, de ℝ dans ℝ : ni injective ni surjective", "x ↦ x^{2}, de ℝ dans [0, +∞[ : surjective, pas injective", "x ↦ x^{2}, de [0, +∞[ dans [0, +∞[ : bijective", "x ↦ e^{x}, de ℝ dans ]0, +∞[ : bijective, réciproque ln"] },
        ],
      ],
      minitest: [
        { id: "ap1", type: "calcul", niveau: "revision", gen: () => { const a = R(2, 7) * pick([1, -1]), b = R(-9, 9), y = R(-9, 9); return { enonce: `f : ℝ → ℝ, f(x) = ${M(a)}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} est bijective. Calcule f^{−1}(${M(y)}).`, reponse: frac(y - b, a), explication: `On résout ${M(a)}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${M(y)} : x = {{${M(y)} − (${M(b)})|${M(a)}}} = ${F(y - b, a)}.` }; } },
        { id: "ap2", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque application à sa propriété.", paires: [["x ↦ x², de ℝ dans ℝ", "ni injective ni surjective"], ["x ↦ eˣ, de ℝ dans ℝ", "injective, pas surjective"], ["x ↦ x³, de ℝ dans ℝ", "bijective"], ["x ↦ x², de ℝ dans [0, +∞[", "surjective, pas injective"]], explication: "x^{2} : f(−1) = f(1) et −1 n'est pas atteint ; e^{x} est strictement croissante mais ne prend pas les valeurs ≤ 0 ; x^{3} est strictement croissante de −∞ à +∞." },
          { enonce: "Relie chaque application de ℕ dans ℕ à sa propriété.", paires: [["n ↦ 2n", "injective, pas surjective"], ["n ↦ ⌊{{n/2}}⌋ (partie entière)", "surjective, pas injective"], ["n ↦ n", "bijective"], ["n ↦ 0", "ni injective ni surjective"]], explication: "2n n'atteint pas les impairs ; partie entière de {{n/2}} envoie 0 et 1 sur 0 ; l'identité est bijective ; la fonction constante n'atteint que 0." },
        ] },
        { id: "ap3", type: "qcm", niveau: "revision", gen: () => { const a = R(1, 3), b = a + R(1, 3); return { enonce: `f : ℝ → ℝ, f(x) = x^{2}. Que vaut l'image réciproque f^{−1}([${a * a}, ${b * b}]) ?`, options: [`[−${b}, −${a}] ∪ [${a}, ${b}]`, `[${a}, ${b}]`, `[${a ** 4}, ${b ** 4}]`, "elle n'existe pas car f n'est pas bijective"], correct: 0, explication: `x^{2} ∈ [${a * a}, ${b * b}] ⇔ ${a} ≤ |x| ≤ ${b}.`, pourquoi: { 1: "Il manque les x négatifs : (−x)^{2} = x^{2}.", 2: "C'est l'image directe, pas l'image réciproque.", 3: "L'image réciproque d'une partie existe toujours." } }; } },
      ],
    },
    {
      id: "relations",
      titre: "Relations d'équivalence et d'ordre",
      cartes: [
        [
          { t: "def", x: "Une [r]relation binaire[/r] ℛ sur E relie certains couples (x, y) : on note x ℛ y. Elle peut être :" },
          { t: "cases", items: ["réflexive : ∀x, x ℛ x", "symétrique : x ℛ y ⇒ y ℛ x", "antisymétrique : (x ℛ y et y ℛ x) ⇒ x = y", "transitive : (x ℛ y et y ℛ z) ⇒ x ℛ z"] },
          { t: "def", x: "[r]Relation d'équivalence[/r] : réflexive, symétrique et transitive. La **classe** de x est l'ensemble des y tels que x ℛ y. Les classes forment une **partition** de E (elles sont disjointes et recouvrent E)." },
          { t: "expl", x: "Exemple : la congruence modulo n sur ℤ : a ≡ b [n] ⇔ n divise b − a. Il y a n classes, celles de 0, 1, …, n − 1 (les restes possibles)." },
          { t: "figure", svg: FIG_CLASSES, legende: "Les trois classes de la congruence modulo 3 partagent ℤ en trois morceaux." },
        ],
        [
          { t: "def", x: "[r]Relation d'ordre[/r] : réflexive, **antisymétrique** et transitive. Elle est **totale** si deux éléments sont toujours comparables (x ≤ y ou y ≤ x), **partielle** sinon." },
          { t: "cases", items: ["≤ sur ℝ : ordre total", "divise sur ℕ* : ordre partiel (2 et 3 ne sont pas comparables)", "⊂ sur 𝒫(E) : ordre partiel (si E a au moins 2 éléments)", "< sur ℝ : pas une relation d'ordre (pas réflexive)"] },
          { t: "expl", x: "Pour reconnaître le type, on teste les quatre propriétés une par une. Symétrique et antisymétrique à la fois, c'est possible (l'égalité), mais c'est rare." },
        ],
      ],
      minitest: [
        { id: "rl1", type: "calcul", niveau: "revision", gen: () => { const n = R(3, 9), a = R(-40, 40); return { enonce: `Dans ℤ, on considère la congruence modulo ${n}. La classe de ${M(a)} est celle d'un entier r avec 0 ≤ r < ${n}. Que vaut r ?`, reponse: `${mod(a, n)}`, explication: `${M(a)} = ${n} × ${M((a - mod(a, n)) / n)} + ${mod(a, n)}, donc ${M(a)} ≡ ${mod(a, n)} [${n}].${a < 0 ? " Attention : pour un nombre négatif, le reste reste positif." : ""}` }; } },
        { id: "rl2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelles propriétés définissent une relation d'équivalence ?", options: ["réflexive, symétrique, transitive", "réflexive, antisymétrique, transitive", "symétrique et transitive seulement", "réflexive et symétrique seulement"], correct: 0, explication: "Équivalence : R + S + T. Ordre : R + A + T.", pourquoi: { 1: "Ce sont les propriétés d'une relation d'ordre." } },
          { enonce: "Quelles propriétés définissent une relation d'ordre ?", options: ["réflexive, antisymétrique, transitive", "réflexive, symétrique, transitive", "antisymétrique et transitive seulement", "totale et transitive"], correct: 0, explication: "Ordre : réflexive, antisymétrique, transitive (totale ou non).", pourquoi: { 1: "Ce sont les propriétés d'une relation d'équivalence.", 2: "Il manque la réflexivité (sinon < serait un ordre)." } },
        ] },
        { id: "rl3", type: "vf", niveau: "revision", variants: [
          { enonce: "La relation « divise » sur ℕ* est une relation d'ordre total.", reponse: false, explication: "C'est un ordre, mais partiel : 2 ne divise pas 3 et 3 ne divise pas 2." },
          { enonce: "Deux classes d'équivalence distinctes sont disjointes.", reponse: true, explication: "Si z est dans les classes de x et de y, alors x ℛ z et z ℛ y, donc x ℛ y par transitivité, et les classes sont égales." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Récurrence sur une suite",
      enonce: [{ t: "texte", x: "On pose u_{0} = 2 et u_{n+1} = 2u_{n} − 1. Conjecture une formule pour u_{n} à partir des premiers termes, puis démontre-la par récurrence." }],
      corrige: [
        { t: "expl", x: "1) u_{0} = 2, u_{1} = 3, u_{2} = 5, u_{3} = 9, u_{4} = 17 : ce sont 1 + 1, 2 + 1, 4 + 1, 8 + 1, 16 + 1. Conjecture : u_{n} = 2^{n} + 1." },
        { t: "expl", x: "2) P(n) : « u_{n} = 2^{n} + 1 ». **Initialisation** : u_{0} = 2 = 2^{0} + 1." },
        { t: "expl", x: "**Hérédité** : soit n ∈ ℕ tel que [o]u_{n} = 2^{n} + 1[/o]. Alors u_{n+1} = 2u_{n} − 1 = 2(2^{n} + 1) − 1 = 2^{n+1} + 1 : [v]P(n + 1) est vraie[/v]." },
        { t: "formule", x: "Pour tout n ∈ ℕ, u_{n} = 2^{n} + 1" },
        { t: "texte", x: "Vérification : u_{4} = 2^{4} + 1 = 17, comme calculé au 1)." },
      ],
    },
    {
      titre: "Exercice 2 — √2 est irrationnel (absurde)",
      enonce: [{ t: "texte", x: "Démontre par l'absurde que √2 n'est pas un nombre rationnel. Tu pourras utiliser : si n^{2} est pair, alors n est pair." }],
      corrige: [
        { t: "expl", x: "1) Supposons par l'absurde que √2 = {{p/q}} avec p, q entiers naturels, q ≠ 0, et la fraction **irréductible**." },
        { t: "expl", x: "2) En élevant au carré : p^{2} = 2q^{2}. Donc p^{2} est pair, donc p est pair : p = 2k." },
        { t: "expl", x: "3) Alors 4k^{2} = 2q^{2}, soit q^{2} = 2k^{2} : q^{2} est pair, donc q est pair." },
        { t: "expl", x: "4) p et q sont tous deux pairs : la fraction {{p/q}} se simplifie par 2. C'est une **contradiction** avec l'irréductibilité." },
        { t: "formule", x: "√2 ∉ ℚ" },
        { t: "texte", x: "Le lemme « n^{2} pair ⇒ n pair » se montre par contraposée (voir la notion « Modes de raisonnement »)." },
      ],
    },
    {
      titre: "Exercice 3 — Paire + impaire (analyse-synthèse)",
      enonce: [{ t: "texte", x: "Montre que toute fonction f : ℝ → ℝ s'écrit de façon **unique** f = p + i, avec p paire et i impaire. Applique à f(x) = e^{x}." }],
      corrige: [
        { t: "expl", x: "**Analyse** : supposons f = p + i. Alors f(x) = p(x) + i(x) et f(−x) = p(x) − i(x). En additionnant et soustrayant : p(x) = {{f(x) + f(−x)|2}} et i(x) = {{f(x) − f(−x)|2}}. Si la décomposition existe, elle est donc unique." },
        { t: "expl", x: "**Synthèse** : posons p et i par ces formules. p(−x) = {{f(−x) + f(x)|2}} = p(x) : p est paire. i(−x) = {{f(−x) − f(x)|2}} = −i(x) : i est impaire. Et p + i = f." },
        { t: "expl", x: "**Conclusion** : la décomposition existe et est unique." },
        { t: "formule", x: "e^{x} = {{e^{x} + e^{−x}/2}} + {{e^{x} − e^{−x}/2}} = ch(x) + sh(x)" },
        { t: "texte", x: "Vérification en x = 0 : p(0) = 1, i(0) = 0, et p(0) + i(0) = 1 = e^{0}." },
      ],
    },
    {
      titre: "Exercice 4 — Injection, surjection, composée",
      enonce: [{ t: "texte", x: "Soit f : ℕ → ℕ, f(n) = 2n, et g : ℕ → ℕ, g(n) = ⌊{{n/2}}⌋ (partie entière).\n1) f est-elle injective ? surjective ?\n2) Même question pour g.\n3) Calcule g ∘ f et f ∘ g.\n4) Montre que, en général, si g ∘ f est injective, alors f est injective." }],
      corrige: [
        { t: "expl", x: "1) Si 2n = 2m, alors n = m : **f injective**. 1 n'a pas d'antécédent (2n est pair) : **f non surjective**." },
        { t: "expl", x: "2) g(0) = g(1) = 0 : **g non injective**. Pour tout m, g(2m) = m : **g surjective**." },
        { t: "expl", x: "3) g(f(n)) = ⌊{{2n/2}}⌋ = n, donc g ∘ f = Id_{ℕ}. Mais f(g(1)) = f(0) = 0 ≠ 1 : f ∘ g ≠ Id_{ℕ}. Les deux composées sont différentes." },
        { t: "expl", x: "4) Supposons [o]g ∘ f injective[/o] et soient x, x' avec f(x) = f(x'). Alors g(f(x)) = g(f(x')), donc x = x' par injectivité de g ∘ f. [v]f est injective[/v]." },
        { t: "figure", svg: FIG_APPLI, legende: "Rappel : injective (pas deux flèches vers un même point), surjective (tout point d'arrivée est atteint)." },
        { t: "texte", x: "Remarque : ici g ∘ f = Id est bijective, mais ni f ni g ne l'est. Cela montre qu'on ne peut pas conclure plus que « f injective et g surjective »." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "f est croissante sur ℝ s'écrit : ∀x ∈ ℝ, ∀y ∈ ℝ, x ≤ y ⇒ f(x) ≤ f(y). Quelle est la négation ?", options: ["∃x ∈ ℝ, ∃y ∈ ℝ, x ≤ y et f(x) > f(y)", "∀x ∈ ℝ, ∀y ∈ ℝ, x ≤ y ⇒ f(x) > f(y)", "∃x ∈ ℝ, ∃y ∈ ℝ, x > y et f(x) > f(y)", "f est décroissante sur ℝ"], correct: 0, explication: "On change les ∀ en ∃, et non(P ⇒ Q) = P et non Q.", pourquoi: { 1: "Les ∀ deviennent ∃, et la négation d'une implication n'est pas une implication.", 2: "On garde l'hypothèse x ≤ y : c'est la conclusion qu'on nie.", 3: "Non croissante ne veut pas dire décroissante (ex. : x^{2})." } },
      { enonce: "(u_{n}) converge vers ℓ : ∀ε > 0, ∃N ∈ ℕ, ∀n ≥ N, |u_{n} − ℓ| ≤ ε. Quelle est la négation ?", options: ["∃ε > 0, ∀N ∈ ℕ, ∃n ≥ N, |u_{n} − ℓ| > ε", "∀ε > 0, ∃N ∈ ℕ, ∀n ≥ N, |u_{n} − ℓ| > ε", "∃ε ≤ 0, ∀N ∈ ℕ, ∃n ≥ N, |u_{n} − ℓ| > ε", "∃ε > 0, ∀N ∈ ℕ, ∃n < N, |u_{n} − ℓ| > ε"], correct: 0, explication: "Chaque quantificateur change, les domaines (ε > 0, n ≥ N) restent, et ≤ devient >.", pourquoi: { 1: "Les quantificateurs doivent être échangés.", 2: "« ε > 0 » fait partie du quantificateur, on ne le nie pas.", 3: "« n ≥ N » fait partie du quantificateur, on ne le nie pas." } },
    ] },
    { id: "f2", type: "vf", niveau: "comprehension", gen: () => { let E; const sym = Math.random() < 0.5; if (sym) { const b = randSet(2, 1, 6); E = [...b, ...b.map((x) => -x)].sort((x, y) => x - y); if (Math.random() < 0.5) E = [0, ...E].sort((x, y) => x - y); } else E = randSet(4, -6, 8); const k = R(0, 3); const st = [[`∀x ∈ ${setTxt(E)}, ∃y ∈ ${setTxt(E)}, x + y = 0`, E.every((x) => E.includes(-x)), "Il faut que l'opposé de chaque élément soit aussi dans l'ensemble."], [`∃y ∈ ${setTxt(E)}, ∀x ∈ ${setTxt(E)}, x + y ≥ 0`, E.some((y) => E.every((x) => x + y >= 0)), `Le meilleur choix est y = max = ${M(Math.max(...E))} ; il faut alors min + max ≥ 0, ici ${M(Math.min(...E))} + ${M(Math.max(...E))} = ${M(Math.min(...E) + Math.max(...E))}.`], [`∀x ∈ ${setTxt(E)}, ∃y ∈ ${setTxt(E)}, y > x`, false, `Pour x = ${M(Math.max(...E))} (le plus grand élément), aucun y de l'ensemble ne convient.`], [`∀y ∈ ${setTxt(E)}, ∃x ∈ ${setTxt(E)}, x ≤ y`, true, "On peut prendre x = y."]][k]; return { enonce: `L'assertion « ${st[0]} » est vraie.`, reponse: st[1], explication: `${st[2]} L'assertion est donc ${VF(st[1])}.` }; } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "On sait que « P ⇒ Q » est vraie. Que peut-on en déduire à coup sûr ?", options: ["non Q ⇒ non P est vraie", "Q ⇒ P est vraie", "non P ⇒ non Q est vraie", "P est vraie"], correct: 0, explication: "Seule la contraposée a toujours la même valeur que P ⇒ Q.", pourquoi: { 1: "La réciproque peut être fausse.", 2: "C'est la contraposée de la réciproque : elle peut être fausse.", 3: "Une implication vraie ne dit rien sur la vérité de P (P fausse ⇒ Q est toujours vraie)." } },
      { enonce: "Quelles implications sont vraies pour tout entier n ?", options: ["n multiple de 6 ⇒ n multiple de 3", "n^{2} impair ⇒ n impair", "n multiple de 3 ⇒ n multiple de 6", "n^{2} multiple de 4 ⇒ n multiple de 4"], correct: [0, 1], explication: "6 = 2 × 3. Si n était pair, n^{2} serait pair (contraposée). Contre-exemples : 3 n'est pas multiple de 6 ; n = 2 : n^{2} = 4 multiple de 4 mais 2 ne l'est pas.", pourquoi: { 2: "Contre-exemple : n = 3.", 3: "Contre-exemple : n = 2." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const a = R(1, 6), b = R(1, 6); const E = []; for (let x = -a; x <= b; x++) E.push(x); const img = new Set(E.map((x) => x * x)); const kind = pick(["image", "reciproque"]); if (kind === "image") return { enonce: `E = {−${a}, …, ${b}} (entiers de −${a} à ${b}) et f : E → ℕ, f(x) = x^{2}. Combien d'éléments a f(E) ?`, reponse: `${img.size}`, explication: `f(E) = {0, 1, 4, …, ${Math.max(a, b) ** 2}} : les carrés de 0 à ${Math.max(a, b)}, car x et −x ont la même image. Il y en a ${img.size}.` }; const m = R(0, Math.max(a, b)); const pre = E.filter((x) => x * x === m * m); return { enonce: `E = {−${a}, …, ${b}} (entiers de −${a} à ${b}) et f : E → ℕ, f(x) = x^{2}. Combien d'éléments a f^{−1}({${m * m}}) ?`, reponse: `${pre.length}`, explication: `On cherche les x de E tels que x^{2} = ${m * m} : x = ±${m}, en gardant ceux qui sont dans E : ${setTxt(pre)}. Il y en a ${pre.length}.` }; } },
    { id: "f5", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "f : E → F et g : F → G. Quelles affirmations sont toujours vraies ?", options: ["si g ∘ f est injective, alors f est injective", "si g ∘ f est surjective, alors g est surjective", "si g ∘ f est injective, alors g est injective", "si g ∘ f est bijective, alors f et g sont bijectives"], correct: [0, 1], explication: "Voir l'exercice 4 : f(n) = 2n et g(n) = ⌊{{n/2}}⌋ donnent g ∘ f = Id bijective, alors que g n'est pas injective et f n'est pas surjective.", pourquoi: { 2: "Contre-exemple : g(n) = ⌊{{n/2}}⌋ n'est pas injective, alors que g ∘ f = Id l'est.", 3: "Même contre-exemple : ni f ni g n'est bijective." } },
      { enonce: "f : E → F et g : F → G sont bijectives. Quelles affirmations sont vraies ?", options: ["g ∘ f est bijective", "(g ∘ f)^{−1} = f^{−1} ∘ g^{−1}", "(g ∘ f)^{−1} = g^{−1} ∘ f^{−1}", "f ∘ g est toujours définie"], correct: [0, 1], explication: "On défait dans l'ordre inverse : d'abord g^{−1}, puis f^{−1}.", pourquoi: { 2: "L'ordre est inversé : comme pour « mettre ses chaussettes puis ses chaussures ».", 3: "f ∘ g demande que l'arrivée de g (G) soit le départ de f (E)." } },
    ] },
    { id: "f6", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque relation à sa nature.", paires: [["≤ sur ℝ", "ordre total"], ["« divise » sur ℕ*", "ordre partiel"], ["x ≡ y [5] sur ℤ", "équivalence"], ["< sur ℝ", "ni ordre ni équivalence"]], explication: "< n'est pas réflexive. « divise » est un ordre, mais 2 et 3 ne sont pas comparables." },
      { enonce: "Relie chaque relation à sa nature.", paires: [["⊂ sur 𝒫({1, 2})", "ordre partiel"], ["« a même parité que » sur ℤ", "équivalence"], ["≥ sur ℕ", "ordre total"], ["x ≠ y sur ℝ", "ni ordre ni équivalence"]], explication: "{1} et {2} ne sont pas comparables pour ⊂. ≠ n'est pas réflexive." },
    ] },
    { id: "f7", type: "calcul", niveau: "comprehension", gen: () => { const n = R(3, 7), N = R(20, 60), a = R(0, n - 1) + n * R(0, 2); let c = 0; for (let k = 0; k <= N; k++) if (mod(k - a, n) === 0) c++; return { enonce: `Sur E = {0, 1, …, ${N}}, on définit x ℛ y ⇔ x ≡ y [${n}]. Combien d'éléments contient la classe de ${a} ?`, reponse: `${c}`, explication: `La classe de ${a} contient les k de E de reste ${mod(a, n)} modulo ${n} : ${mod(a, n)}, ${mod(a, n) + n}, ${mod(a, n) + 2 * n}, … jusqu'à ${mod(a, n) + (c - 1) * n} ≤ ${N}. Il y en a ${c}. Attention : la classe ne commence pas à ${a}, elle commence au plus petit élément de E de même reste.` }; } },
    { id: "f8", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "« Preuve » que tous les chevaux ont la même couleur. P(n) : « dans tout groupe de n chevaux, tous ont la même couleur ». P(1) est vraie. Hérédité : dans un groupe de n + 1 chevaux, les n premiers ont la même couleur, les n derniers aussi, et ces deux groupes se chevauchent, donc tous ont la même couleur. Où est l'erreur ?", options: ["L'hérédité est fausse pour passer de n = 1 à n = 2", "L'initialisation est fausse", "Il fallait une récurrence forte", "Il n'y a pas d'erreur"], correct: 0, explication: "Pour n + 1 = 2, les « n premiers » et les « n derniers » sont deux chevaux différents : les groupes ne se chevauchent pas. L'hérédité doit marcher pour **tout** n ≥ 1.", pourquoi: { 1: "Un groupe d'un seul cheval a bien une seule couleur.", 2: "Le problème n'est pas le type de récurrence mais un cas où l'argument ne marche pas.", 3: "La conclusion est évidemment fausse." } },
      { enonce: "P(n) : « 3 divise 4^{n} + 1 ». On montre : si 3 divise 4^{n} + 1, alors 4^{n+1} + 1 = 4(4^{n} + 1) − 3 est divisible par 3. Que conclure ?", options: ["Rien : l'initialisation est fausse (4^{0} + 1 = 2)", "P(n) est vraie pour tout n", "P(n) est vraie pour n ≥ 1", "L'hérédité est fausse"], correct: 0, explication: "L'hérédité est juste, mais P(0) et P(1) sont fausses (2 et 5). En fait 4^{n} + 1 ≡ 2 [3] pour tout n : P(n) n'est jamais vraie.", pourquoi: { 1: "Sans initialisation, l'hérédité ne prouve rien.", 2: "4^{1} + 1 = 5 n'est pas divisible par 3.", 3: "Le calcul de l'hérédité est correct." } },
    ] },
  ],
  verifications: [
    "Tables de vérité des connecteurs et des négations vérifiées par script (les 4 combinaisons de P et Q).",
    "Générateurs (vérité de phrases quantifiées sur des ensembles finis, opérations sur les ensembles, réciproque d'une fonction affine, images directes et réciproques de x ↦ x^{2}, classes modulo n) tirés des centaines de fois et comparés à une énumération indépendante.",
    "Exercice 1 vérifié numériquement pour n ≤ 30 ; exercice 3 vérifié en plusieurs points ; exercice 4 : g ∘ f = Id et f ∘ g ≠ Id testés pour n ≤ 100 ; 4^{n} + 1 ≡ 2 [3] testé pour n ≤ 50.",
    "Le bloc Python a été exécuté (sortie True).",
  ],
  imprecisions: [
    "Les relations d'équivalence et d'ordre sont au programme de MPSI ; en PTSI, leur place exacte (ce chapitre ou l'arithmétique) est à confirmer.",
  ],
};
