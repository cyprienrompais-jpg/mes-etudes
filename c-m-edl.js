// CPGE — Étape 3 (Maths, MPSI et PTSI) : Équations différentielles linéaires d'ordre 1 et 2.
// Contenu rédigé par Claude à partir du programme officiel 2021 (MPSI/PTSI, « Équations différentielles linéaires »). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const M = (n) => (n < 0 ? `−${-n}` : `${n}`);
// fraction réduite, pour une réponse de type calcul : "3", "−3/4"
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(Math.abs(p), q) || 1; p /= g; q /= g; return q === 1 ? M(p) : `${p < 0 ? "−" : ""}${Math.abs(p)}/${q}`; };
// même fraction, affichée empilée : "{{3/4}}", "−{{3/4}}"
const F = (p, q) => { const s = frac(p, q); if (!s.includes("/")) return s; const neg = s.startsWith("−"); const [a, b] = s.replace("−", "").split("/"); return `${neg ? "−" : ""}{{${a}/${b}}}`; };
// terme « + 3y' », « − y », rien si coefficient nul ; first = premier terme de l'écriture
const T = (c, s, first = false) => { if (c === 0) return ""; const a = Math.abs(c); const body = (a === 1 && s ? "" : a) + s; if (first) return (c < 0 ? "−" : "") + body; return (c < 0 ? " − " : " + ") + body; };
// e^{kx} avec k entier non nul
const E = (k) => (k === 1 ? "e^{x}" : k === -1 ? "e^{−x}" : `e^{${M(k)}x}`);
const Kx = (k) => (k === 1 ? "x" : k === -1 ? "−x" : `${M(k)}x`);

// Petit traceur de courbes en SVG (fond transparent, traits blancs).
function plot(curves, { xmin, xmax, ymin, ymax, W = 320, H = 190, labels = [], xlab = "x", ylab = "y" }) {
  const X = (x) => 12 + ((x - xmin) / (xmax - xmin)) * (W - 24);
  const Y = (y) => H - 12 - ((y - ymin) / (ymax - ymin)) * (H - 24);
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<line x1="${X(xmin)}" y1="${Y(0)}" x2="${X(xmax)}" y2="${Y(0)}" stroke="#fff" stroke-width="1"/>`;
  s += `<line x1="${X(0)}" y1="${Y(ymin)}" x2="${X(0)}" y2="${Y(ymax)}" stroke="#fff" stroke-width="1"/>`;
  s += `<text x="${X(xmax) - 8}" y="${Y(0) - 5}" fill="#fff" font-size="12">${xlab}</text><text x="${X(0) + 5}" y="${Y(ymax) + 10}" fill="#fff" font-size="12">${ylab}</text>`;
  for (const c of curves) {
    let seg = [];
    const flush = () => { if (seg.length > 1) s += `<polyline points="${seg.join(" ")}" fill="none" stroke="${c.color || "#fff"}" stroke-width="${c.w || 2}"${c.dash ? ' stroke-dasharray="5 4"' : ""}/>`; seg = []; };
    for (let i = 0; i <= 160; i++) {
      const x = xmin + ((xmax - xmin) * i) / 160, y = c.f(x);
      if (isFinite(y) && y >= ymin && y <= ymax) seg.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`); else flush();
    }
    flush();
  }
  for (const l of labels) s += `<text x="${X(l.x)}" y="${Y(l.y)}" fill="${l.color || "#fff"}" font-size="12">${l.t}</text>`;
  return s + "</svg>";
}

const FIG_HOMO = plot(
  [-2, -1, 0, 1, 2].map((l) => ({ f: (x) => l * Math.exp(-x), color: l === 0 ? "#fff" : l > 0 ? "#4ea4ff" : "#ffa53a" })),
  { xmin: -1, xmax: 3, ymin: -4, ymax: 4, labels: [{ x: -0.95, y: 3.3, t: "λ = 1", color: "#4ea4ff" }, { x: -0.95, y: -3.6, t: "λ = −1", color: "#ffa53a" }, { x: 1.6, y: 0.45, t: "λ = 0", color: "#fff" }] },
);
const FIG_CAUCHY = plot(
  [-1.5, -0.75, 0, 1, 2].map((l) => ({ f: (x) => 1 + l * Math.exp(-x), color: l === 1 ? "#ffa53a" : "#4ea4ff", w: l === 1 ? 3 : 1.5 })),
  { xmin: -0.8, xmax: 3.5, ymin: -1.5, ymax: 3.5, labels: [{ x: 0.12, y: 2.25, t: "(0 ; 2)", color: "#ffa53a" }, { x: 2.2, y: 1.35, t: "y = 1", color: "#fff" }] },
);
// y'' + 2ξy' + y = 0, y(0) = 1, y'(0) = 0
const r1 = -2 + Math.sqrt(3), r2 = -2 - Math.sqrt(3), w0 = Math.sqrt(1 - 0.04);
const FIG_REGIMES = plot(
  [
    { f: (x) => (r2 * Math.exp(r1 * x) - r1 * Math.exp(r2 * x)) / (r2 - r1), color: "#35d07f" },
    { f: (x) => (1 + x) * Math.exp(-x), color: "#4ea4ff" },
    { f: (x) => Math.exp(-0.2 * x) * (Math.cos(w0 * x) + (0.2 / w0) * Math.sin(w0 * x)), color: "#ffa53a" },
  ],
  { xmin: -0.5, xmax: 14, ymin: -0.8, ymax: 1.2, W: 330, labels: [{ x: 6, y: 1.0, t: "Δ > 0 : apériodique", color: "#35d07f" }, { x: 6, y: 0.78, t: "Δ = 0 : critique", color: "#4ea4ff" }, { x: 6, y: -0.62, t: "Δ < 0 : pseudo-périodique", color: "#ffa53a" }] },
);
const FIG_EX4 = plot(
  [
    { f: (x) => Math.exp(-x) * (-0.4 * Math.cos(x) - 1.2 * Math.sin(x)) + 0.4 * Math.cos(x) + 0.8 * Math.sin(x), color: "#ffa53a" },
    { f: (x) => 0.4 * Math.cos(x) + 0.8 * Math.sin(x), color: "#4ea4ff", dash: true, w: 1.5 },
  ],
  { xmin: -0.5, xmax: 12, ymin: -1.2, ymax: 1.2, W: 330, labels: [{ x: 5.2, y: 1.05, t: "solution y", color: "#ffa53a" }, { x: 8.3, y: -1.08, t: "régime forcé", color: "#4ea4ff" }] },
);

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "solution particulière" }, { c: "v", x: "solution homogène" }];

export default {
  id: "m-edl",
  module: "cpge",
  matiere: "Maths",
  titre: "Équations différentielles linéaires (ordre 1 et 2)",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 3,
  prerequis: ["Dérivation et primitives (étape 2)", "Fonctions usuelles : exp, cos, sin (étape 2)", "Niveau bac : équations y' = ay + b"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Une **équation différentielle** relie une fonction inconnue y et ses dérivées. Résoudre, c'est trouver **toutes** les fonctions qui la vérifient." },
    { t: "intro", x: "En physique, elles sont partout : charge d'un condensateur (ordre 1), masse accrochée à un ressort ou circuit RLC (ordre 2), chute avec frottements. Ce chapitre donne les méthodes qui servent dans tous ces cas." },
    { t: "liste", items: ["Reconnaître une équation linéaire et sa structure", "Résoudre y' + a(x)y = 0", "Trouver une solution particulière (méthode de variation de la constante)", "Utiliser une condition initiale (problème de Cauchy)", "Résoudre y'' + ay' + by = 0 avec l'équation caractéristique", "Traiter un second membre exponentiel ou trigonométrique"] },
  ],
  notions: [
    {
      id: "structure",
      titre: "Vocabulaire et structure des solutions",
      cartes: [
        [
          { t: "def", x: "Soit I un intervalle et a, b deux fonctions **continues** sur I (à valeurs réelles ou complexes). [r](E) : y' + a(x)y = b(x)[/r] est une **équation différentielle linéaire d'ordre 1**. L'équation [r](H) : y' + a(x)y = 0[/r] est l'**équation homogène associée**." },
          { t: "expl", x: "Une **solution** de (E) sur I est une fonction y dérivable sur I telle que y'(x) + a(x)y(x) = b(x) pour tout x de I." },
          { t: "expl", x: "« Linéaire » veut dire que y, y' (et y'') apparaissent seules, au degré 1 : pas de y^{2}, pas de y × y', pas de cos(y)." },
          { t: "cases", items: ["y' + 3y = x : linéaire, ordre 1", "y'' + y = cos x : linéaire, ordre 2", "y' = y^{2} : **non** linéaire", "y' + xy = 0 : linéaire homogène", "y' + sin(y) = 0 : **non** linéaire"] },
        ],
        [
          { t: "def", x: "[r]Structure des solutions[/r] : si y_{p} est **une** solution de (E), alors les solutions de (E) sont exactement les fonctions [o]y_{p}[/o] + [v]y_{h}[/v], où y_{h} parcourt les solutions de (H)." },
          { t: "formule", x: "solution générale de (E) = [o]une solution particulière[/o] + [v]solution générale de (H)[/v]" },
          { t: "def", x: "[r]Principe de superposition[/r] : si y_{1} est solution avec le second membre b_{1} et y_{2} avec b_{2}, alors y_{1} + y_{2} est solution avec le second membre b_{1} + b_{2}." },
          { t: "expl", x: "Pourquoi : la différence de deux solutions de (E) vérifie (y_{1} − y_{2})' + a(x)(y_{1} − y_{2}) = b − b = 0, donc elle est solution de (H). Ces deux résultats valent aussi à l'ordre 2." },
          { t: "expl", x: "Exemple : y_{p} = 3 est solution de y' + 2y = 6 (car 0 + 6 = 6). Les solutions sont donc 3 + λe^{−2x}, λ réel." },
        ],
      ],
      minitest: [
        { id: "st1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Laquelle de ces équations est linéaire ?", options: ["y' + x^{2}y = e^{x}", "y' + y^{2} = 0", "y' × y = 1", "y' = cos(y)"], correct: 0, explication: "Dans y' + x^{2}y = e^{x}, y et y' apparaissent au degré 1 ; le coefficient x^{2} peut dépendre de x, c'est autorisé.", pourquoi: { 1: "y^{2} : y apparaît au carré.", 2: "Le produit y' × y n'est pas linéaire.", 3: "cos(y) n'est pas linéaire en y." } },
          { enonce: "Laquelle de ces équations est linéaire ?", options: ["y'' + 4y = sin x", "y'' + (y')^{2} = 0", "y' = e^{y}", "y' + √y = x"], correct: 0, explication: "y'' + 4y = sin x : y et y'' sont au degré 1. Le second membre sin x dépend de x, c'est permis.", pourquoi: { 1: "(y')^{2} est un carré.", 2: "e^{y} n'est pas linéaire en y.", 3: "√y n'est pas linéaire en y." } },
        ] },
        { id: "st2", type: "vf", niveau: "revision", variants: [
          { enonce: "Si y_{1} et y_{2} sont solutions de y' + a(x)y = b(x), alors y_{1} − y_{2} est solution de y' + a(x)y = 0.", reponse: true, explication: "(y_{1} − y_{2})' + a(y_{1} − y_{2}) = b − b = 0." },
          { enonce: "Si y_{1} et y_{2} sont solutions de y' + 2y = 6, alors y_{1} + y_{2} est aussi solution de y' + 2y = 6.", reponse: false, explication: "y_{1} + y_{2} est solution de y' + 2y = 12 (superposition), pas de y' + 2y = 6." },
          { enonce: "Toutes les solutions de (E) s'obtiennent en ajoutant à une solution particulière les solutions de l'équation homogène.", reponse: true, explication: "C'est le théorème de structure : solution générale = particulière + homogène." },
        ] },
        { id: "st3", type: "qcm", niveau: "revision", gen: () => { const c = R(2, 9), k = R(2, 5); return { enonce: `La fonction constante y_{p} = ${F(c, k)} est solution de y' + ${k}y = ${c}. Quelles sont toutes les solutions ?`, options: [`${F(c, k)} + λe^{−${k}x}, λ ∈ ℝ`, `λe^{−${k}x}, λ ∈ ℝ`, `${F(c, k)} + λe^{${k}x}, λ ∈ ℝ`, `${F(c, k)} uniquement`], correct: 0, explication: `Solution particulière ${F(c, k)} + solutions de y' + ${k}y = 0, qui sont λe^{−${k}x}.`, pourquoi: { 1: "Ce sont seulement les solutions de l'équation homogène : il manque la solution particulière.", 2: `Signe : y' = −${k}y donne e^{−${k}x}.`, 3: "Il y a une infinité de solutions : une par valeur de λ." } }; } },
      ],
    },
    {
      id: "homogene1",
      titre: "Ordre 1 : l'équation homogène y' + a(x)y = 0",
      cartes: [
        [
          { t: "def", x: "Soit A une **primitive** de a sur I. Les solutions de [r]y' + a(x)y = 0[/r] sur I sont les fonctions [r]x ↦ λe^{−A(x)}[/r], avec λ une constante (réelle ou complexe)." },
          { t: "expl", x: "Vérification : la dérivée de λe^{−A(x)} est −A'(x) λe^{−A(x)} = −a(x) × λe^{−A(x)}. Donc y' + a(x)y = 0." },
          { t: "cases", items: ["y' + 3y = 0 : y = λe^{−3x}", "y' = 5y (a = −5) : y = λe^{5x}", "y' + 2xy = 0 (A = x^{2}) : y = λe^{−x²}", "y' + {{y/x}} = 0 sur ]0 ; +∞[ (A = ln x) : y = {{λ/x}}"] },
          { t: "expl", x: "Méthode : 1) écrire l'équation sous la forme y' + a(x)y = 0 ; 2) chercher une primitive A de a ; 3) écrire λe^{−A(x)}. Attention au signe : y' = ky donne e^{+kx}." },
          { t: "figure", svg: FIG_HOMO, legende: "Solutions de y' + y = 0 : y = λe^{−x} pour λ = −2, −1, 0, 1, 2. Une solution non nulle ne s'annule jamais." },
        ],
      ],
      minitest: [
        { id: "ho1", type: "qcm", niveau: "revision", gen: () => { const k = R(2, 7); const s = pick([1, -1]); const eq = s > 0 ? `y' + ${k}y = 0` : `y' = ${k}y`; const good = s > 0 ? `λe^{−${k}x}` : `λe^{${k}x}`; const bad1 = s > 0 ? `λe^{${k}x}` : `λe^{−${k}x}`; return { enonce: `Les solutions réelles de ${eq} sont :`, options: [good, bad1, `λe^{−{{x/${k}}}}`, `λx + ${k}`], correct: 0, explication: s > 0 ? `a = ${k}, A(x) = ${k}x, donc y = λe^{−${k}x}.` : `On écrit y' − ${k}y = 0 : a = −${k}, A(x) = −${k}x, donc y = λe^{${k}x}.`, pourquoi: { 1: "Erreur de signe : la solution est λe^{−A(x)} avec A primitive du coefficient de y dans y' + a(x)y = 0.", 2: `Le coefficient ${k} multiplie x dans l'exponentielle, il ne divise pas.`, 3: "Une fonction affine ne vérifie pas cette équation (dérive-la pour voir)." } }; } },
        { id: "ho2", type: "qcm", niveau: "revision", gen: () => { const m = R(1, 3), t = R(1, 3), c = (m + 1) * t; const mono = (k, p) => (p === 0 ? `${k}` : `${k === 1 ? "" : k}${p === 1 ? "x" : `x^{${p}}`}`); return { enonce: `Les solutions de y' + ${mono(c, m)}y = 0 sur ℝ sont :`, options: [`λe^{−${mono(t, m + 1)}}`, `λe^{−${mono(c * m, m - 1)}}`, `λe^{−${mono(c, m + 1)}}`, `λe^{${mono(t, m + 1)}}`], correct: 0, explication: `Une primitive de a(x) = ${mono(c, m)} est A(x) = ${mono(t, m + 1)} (on divise par ${m + 1}). Donc y = λe^{−A(x)} = λe^{−${mono(t, m + 1)}}.`, pourquoi: { 1: "Tu as dérivé le coefficient au lieu d'en prendre une primitive.", 2: `Il faut diviser par ${m + 1} en prenant la primitive.`, 3: "Il manque le signe moins : y = λe^{−A(x)}." } }; } },
        { id: "ho3", type: "vf", niveau: "revision", variants: [
          { enonce: "Une solution de y' + a(x)y = 0 qui s'annule en un point est la fonction nulle.", reponse: true, explication: "y = λe^{−A(x)} et e^{−A(x)} ne s'annule jamais : si y(x_{0}) = 0, alors λ = 0." },
          { enonce: "Les solutions de y' = −4y sont les fonctions λe^{4x}.", reponse: false, explication: "y' + 4y = 0 : a = 4, donc y = λe^{−4x}." },
          { enonce: "La fonction x ↦ 7e^{−x²} est solution de y' + 2xy = 0.", reponse: true, explication: "Sa dérivée est −2x × 7e^{−x²}, donc y' + 2xy = 0." },
        ] },
      ],
    },
    {
      id: "particuliere",
      titre: "Ordre 1 : solution particulière et variation de la constante",
      cartes: [
        [
          { t: "intro", x: "Pour résoudre y' + a(x)y = b(x), il manque **une** solution particulière. On cherche d'abord une solution évidente, sinon on utilise la variation de la constante." },
          { t: "cases", items: ["a et b constants (a ≠ 0) : y_{p} = {{b/a}} (constante)", "a constant et b polynôme : chercher un polynôme de même degré", "a constant et b = Ce^{kx} avec k ≠ −a : chercher y_{p} = De^{kx}"] },
          { t: "formule", x: "y' + 2y = 6 : y_{p} = 3, donc y = 3 + λe^{−2x}" },
          { t: "expl", x: "Exemple polynôme : y' + y = x. On essaie y = αx + β : α + αx + β = x, donc α = 1 et β = −1. Ainsi y_{p} = x − 1 et y = x − 1 + λe^{−x}." },
        ],
        [
          { t: "def", x: "[r]Variation de la constante[/r] : on cherche une solution de la forme y(x) = λ(x)e^{−A(x)}, où λ est maintenant une **fonction** dérivable." },
          { t: "expl", x: "En remplaçant dans l'équation, les termes en λ(x) s'annulent et il reste λ'(x)e^{−A(x)} = b(x)." },
          { t: "formule", x: "λ'(x) = b(x)e^{A(x)} : on prend une primitive" },
          { t: "expl", x: "Exemple : y' + y = e^{−x}. Ici A(x) = x. On pose y = λ(x)e^{−x} : λ'(x)e^{−x} = e^{−x}, donc λ'(x) = 1 et λ(x) = x + c. Les solutions sont y = (x + c)e^{−x}, c réel." },
          { t: "expl", x: "Cette méthode marche **toujours** (quand on sait calculer la primitive) : elle prouve qu'il existe toujours des solutions." },
        ],
      ],
      minitest: [
        { id: "pa1", type: "calcul", niveau: "revision", gen: () => { const a = R(2, 9), b = R(-12, 12) || 5; return { enonce: `Trouve la solution constante de y' + ${a}y = ${M(b)}. Donne sa valeur.`, reponse: frac(b, a), explication: `Si y = c est constante, y' = 0, donc ${a}c = ${M(b)} et c = ${F(b, a)}.` }; } },
        { id: "pa2", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 5), k = R(-4, 4) || 2; const kk = k === -a ? k + 1 || 3 : k; const C = R(1, 9); return { enonce: `On cherche une solution de y' + ${a}y = ${C}${E(kk)} de la forme y_{p} = D${E(kk)}. Que vaut D ?`, reponse: frac(C, kk + a), explication: `y_{p}' = ${M(kk)}D${E(kk)}, donc (${M(kk)} + ${a})D = ${C}, d'où D = ${F(C, kk + a)}.` }; } },
        { id: "pa3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Variation de la constante pour y' + a(x)y = b(x), avec A une primitive de a : on pose y = λ(x)e^{−A(x)}. On obtient :", options: ["λ'(x) = b(x)e^{A(x)}", "λ'(x) = b(x)e^{−A(x)}", "λ(x) = b(x)e^{A(x)}", "λ'(x) = a(x)b(x)"], correct: 0, explication: "λ'(x)e^{−A(x)} = b(x), on multiplie par e^{A(x)}.", pourquoi: { 1: "On multiplie par e^{A(x)} pour isoler λ'(x), pas par e^{−A(x)}.", 2: "C'est λ' (la dérivée) qu'on obtient, puis on prend une primitive." } },
          { enonce: "Avec la variation de la constante pour y' + y = e^{−x}, on trouve λ'(x) = 1. Les solutions sont :", options: ["(x + c)e^{−x}", "ce^{−x}", "xe^{−x}", "(x + c)e^{x}"], correct: 0, explication: "λ(x) = x + c, et y = λ(x)e^{−x}.", pourquoi: { 1: "Ce sont seulement les solutions homogènes.", 2: "C'est une solution, mais pas toutes : il manque la constante c.", 3: "Le facteur est e^{−A(x)} = e^{−x}." } },
        ] },
      ],
    },
    {
      id: "cauchy",
      titre: "Problème de Cauchy (conditions initiales)",
      cartes: [
        [
          { t: "def", x: "[r]Théorème (ordre 1)[/r] : si a et b sont continues sur I, pour tout x_{0} de I et tout y_{0}, il existe **une unique** solution de y' + a(x)y = b(x) telle que y(x_{0}) = y_{0}." },
          { t: "def", x: "[r]Théorème (ordre 2)[/r] : pour y'' + ay' + by = f(x) (a, b constantes, f continue sur I), pour tout x_{0} de I et tous y_{0}, y_{1}, il existe **une unique** solution telle que y(x_{0}) = y_{0} et y'(x_{0}) = y_{1}." },
          { t: "expl", x: "Ordre 1 : une constante λ, donc une condition. Ordre 2 : deux constantes λ et μ, donc deux conditions (en mécanique : la position et la vitesse initiales)." },
          { t: "expl", x: "Méthode : 1) écrire **toutes** les solutions ; 2) remplacer x par x_{0} ; 3) résoudre pour trouver les constantes. On impose les conditions **à la fin**, sur la solution générale complète (particulière + homogène)." },
        ],
        [
          { t: "expl", x: "Exemple : y' + y = 1 avec y(0) = 2. Les solutions sont 1 + λe^{−x}. En x = 0 : 1 + λ = 2, donc λ = 1 et y = 1 + e^{−x}." },
          { t: "figure", svg: FIG_CAUCHY, legende: "Solutions de y' + y = 1 : y = 1 + λe^{−x}. Une seule passe par le point (0 ; 2) (en orange). Deux courbes solutions ne se coupent jamais." },
          { t: "expl", x: "Exemple d'ordre 2 : y'' + y = 0 avec y(0) = 3 et y'(0) = 2. Les solutions sont λcos x + μ sin x. y(0) = λ = 3 et y'(0) = μ = 2, donc y = 3cos x + 2sin x." },
        ],
      ],
      minitest: [
        { id: "ca1", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 6), b = a * R(-3, 3), y0 = R(-5, 6); const c = b / a; return { enonce: `Les solutions de y' + ${a}y = ${M(b)} sont y = ${M(c)} + λe^{−${a === 1 ? "" : a}x}. Quelle valeur de λ donne y(0) = ${M(y0)} ?`, reponse: M(y0 - c), explication: `En x = 0 : ${M(c)} + λ = ${M(y0)}, donc λ = ${M(y0 - c)}.` }; } },
        { id: "ca2", type: "calcul", niveau: "revision", gen: () => { const w = R(2, 5), A = R(-5, 5), B = R(1, 12); return { enonce: `Les solutions de y'' + ${w * w}y = 0 sont y = λcos(${w}x) + μ sin(${w}x). On impose y(0) = ${M(A)} et y'(0) = ${B}. Que vaut μ ?`, reponse: frac(B, w), explication: `y'(x) = −${w}λ sin(${w}x) + ${w}μ cos(${w}x), donc y'(0) = ${w}μ = ${B} et μ = ${F(B, w)}. (Et λ = y(0) = ${M(A)}.)` }; } },
        { id: "ca3", type: "vf", niveau: "revision", variants: [
          { enonce: "Le problème y' + 3y = x, y(0) = 1 a exactement une solution sur ℝ.", reponse: true, explication: "Coefficients continus sur ℝ : le théorème de Cauchy donne existence et unicité." },
          { enonce: "Pour une équation d'ordre 2, la seule condition y(0) = 1 suffit à avoir une solution unique.", reponse: false, explication: "Il faut deux conditions : y(x_{0}) et y'(x_{0}). Avec y(0) = 1 seulement, il reste une constante libre." },
          { enonce: "Deux courbes de solutions distinctes de y' + a(x)y = b(x) peuvent se croiser.", reponse: false, explication: "Si elles se croisaient en x_{0}, elles auraient la même valeur en x_{0}, donc seraient égales par unicité." },
        ] },
      ],
    },
    {
      id: "homogene2",
      titre: "Ordre 2 homogène : l'équation caractéristique",
      cartes: [
        [
          { t: "def", x: "On étudie [r](H) : y'' + ay' + by = 0[/r] avec a et b **constantes**. Son [r]équation caractéristique[/r] est r^{2} + ar + b = 0, de discriminant Δ = a^{2} − 4b." },
          { t: "expl", x: "Origine : on essaie y = e^{rx}. Alors y' = re^{rx} et y'' = r^{2}e^{rx}, donc (r^{2} + ar + b)e^{rx} = 0, ce qui impose r^{2} + ar + b = 0." },
          { t: "def", x: "**Solutions complexes** (a, b complexes) :" },
          { t: "cases", items: ["Δ ≠ 0, racines r_{1} ≠ r_{2} : y = λe^{r₁x} + μe^{r₂x}", "Δ = 0, racine double r_{0} : y = (λ + μx)e^{r₀x}"] },
          { t: "expl", x: "Ici λ et μ sont des constantes complexes quelconques." },
        ],
        [
          { t: "def", x: "**Solutions réelles** (a, b réels, on cherche y à valeurs réelles), λ et μ réels :" },
          { t: "cases", items: ["Δ > 0, racines réelles r_{1} ≠ r_{2} : y = λe^{r₁x} + μe^{r₂x}", "Δ = 0, racine double r_{0} : y = (λ + μx)e^{r₀x}", "Δ < 0, racines α ± iβ : y = e^{αx}(λcos(βx) + μ sin(βx))"] },
          { t: "expl", x: "Exemple : y'' + 2y' + 5y = 0. r^{2} + 2r + 5 = 0, Δ = 4 − 20 = −16, racines −1 ± 2i. Donc y = e^{−x}(λcos 2x + μ sin 2x)." },
          { t: "expl", x: "Cas fréquent en physique : y'' + ω^{2}y = 0 (oscillateur) : racines ± iω, donc y = λcos(ωx) + μ sin(ωx)." },
          { t: "figure", svg: FIG_REGIMES, legende: "Solutions de y'' + 2ξy' + y = 0 avec y(0) = 1, y'(0) = 0, pour ξ = 2, ξ = 1 et ξ = 0,2 : les trois régimes." },
        ],
      ],
      minitest: [
        { id: "h21", type: "qcm", niveau: "revision", gen: () => { let p, q; do { p = R(-4, 4); q = R(-4, 4); } while (p === 0 || q === 0 || p === q || p + q === 0); const a = -(p + q), b = p * q; return { enonce: `Les solutions réelles de y''${T(a, "y'")}${T(b, "y")} = 0 sont :`, options: [`λ${E(p)} + μ${E(q)}`, `λ${E(-p)} + μ${E(-q)}`, `(λ + μx)${E(p)}`, `λcos(${Kx(p)}) + μ sin(${Kx(q)})`], correct: 0, explication: `Équation caractéristique r^{2}${T(a, "r")}${T(b, "")} = 0 = (r ${p < 0 ? "+" : "−"} ${Math.abs(p)})(r ${q < 0 ? "+" : "−"} ${Math.abs(q)}) : racines ${M(p)} et ${M(q)}, distinctes et réelles.`, pourquoi: { 1: "Erreur de signe : les exposants sont les racines elles-mêmes.", 2: "La forme (λ + μx)e^{rx} est réservée au cas d'une racine double.", 3: "cos et sin apparaissent quand Δ < 0, pas ici." } }; } },
        { id: "h22", type: "qcm", niveau: "revision", gen: () => { const al = R(-3, 3), be = R(1, 4); const a = -2 * al, b = al * al + be * be; const EE = (k) => (k === 0 ? "" : E(k)); const bx = (k) => (k === 1 ? "x" : `${k}x`); const osc = (k) => (al === 0 ? `λcos(${bx(k)}) + μ sin(${bx(k)})` : `${EE(al)}(λcos(${bx(k)}) + μ sin(${bx(k)}))`); return { enonce: `Les solutions réelles de y''${T(a, "y'")}${T(b, "y")} = 0 sont :`, options: [osc(be), osc(be + 1), `λ${EE(al + be)} + μ${EE(al - be)}`, `(λ + μx)${EE(al)}`], correct: 0, explication: `r^{2}${T(a, "r")}${T(b, "")} = 0 : Δ = ${M(a * a - 4 * b)} < 0, racines ${al === 0 ? "" : M(al) + " "}± ${be === 1 ? "" : be}i. Donc α = ${M(al)} et β = ${be}.`, pourquoi: { 1: "β est la partie imaginaire des racines : calcule bien le discriminant.", 2: "Les racines ne sont pas réelles ici (Δ < 0).", 3: "Δ n'est pas nul : ce n'est pas une racine double." } }; } },
        { id: "h23", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque équation à la forme de ses solutions réelles.", paires: [["y'' − 5y' + 6y = 0", "λe^(2x) + μe^(3x)"], ["y'' − 4y' + 4y = 0", "(λ + μx)e^(2x)"], ["y'' + 9y = 0", "λcos(3x) + μ sin(3x)"]], explication: "Racines 2 et 3 ; racine double 2 ; racines ± 3i." },
          { enonce: "Relie chaque équation à la forme de ses solutions réelles.", paires: [["y'' − y = 0", "λe^x + μe^(−x)"], ["y'' + 2y' + y = 0", "(λ + μx)e^(−x)"], ["y'' + 4y = 0", "λcos(2x) + μ sin(2x)"]], explication: "Racines ± 1 ; racine double −1 ; racines ± 2i." },
        ] },
      ],
    },
    {
      id: "second-membre",
      titre: "Ordre 2 : second membre exponentiel ou trigonométrique",
      cartes: [
        [
          { t: "intro", x: "Pour y'' + ay' + by = f(x), on ajoute à la solution homogène **une** solution particulière. On note P(r) = r^{2} + ar + b le polynôme caractéristique." },
          { t: "def", x: "[r]Second membre f(x) = Ae^{λx}[/r] (A, λ réels ou complexes) : on cherche y_{p} sous la forme :" },
          { t: "cases", items: ["λ n'est pas racine de P : y_{p} = Ce^{λx}", "λ racine simple de P : y_{p} = Cxe^{λx}", "λ racine double de P : y_{p} = Cx^{2}e^{λx}"] },
          { t: "expl", x: "En remplaçant, on trouve C = {{A/P(λ)}} dans le premier cas, C = {{A/P'(λ)}} = {{A/2λ + a}} dans le deuxième, C = {{A/2}} dans le troisième." },
          { t: "expl", x: "Exemple : y'' − 3y' + 2y = 4e^{3x}. P(3) = 9 − 9 + 2 = 2 ≠ 0, donc y_{p} = {{4/2}}e^{3x} = 2e^{3x}. Avec les racines 1 et 2 : y = 2e^{3x} + λe^{x} + μe^{2x}." },
        ],
        [
          { t: "def", x: "[r]Second membre B cos(ωx) ou B sin(ωx)[/r] (a, b, B, ω réels) : on résout z'' + az' + bz = Be^{iωx} avec la méthode exponentielle, puis on prend y_{p} = Re(z_{p}) pour le cosinus, y_{p} = Im(z_{p}) pour le sinus." },
          { t: "expl", x: "Pourquoi : e^{iωx} = cos(ωx) + i sin(ωx), et comme a, b sont réels, la partie réelle d'une solution est solution avec la partie réelle du second membre." },
          { t: "expl", x: "Exemple : y'' + y' + y = cos x. P(i) = −1 + i + 1 = i, donc z_{p} = {{1/i}}e^{ix} = −ie^{ix} = sin x − i cos x. D'où y_{p} = Re(z_{p}) = sin x. Vérification : −sin x + cos x + sin x = cos x." },
          { t: "expl", x: "Second membre somme de deux termes : on traite chaque terme séparément et on additionne (principe de superposition)." },
        ],
      ],
      minitest: [
        { id: "sm1", type: "calcul", niveau: "revision", gen: () => { let p, q, l; do { p = R(-3, 3); q = R(-3, 3); l = R(-3, 3); } while (p === q || l === p || l === q || l === 0); const a = -(p + q), b = p * q, A = R(1, 9); const P = (l - p) * (l - q); return { enonce: `On cherche une solution de y''${T(a, "y'")}${T(b, "y")} = ${A}${E(l)} de la forme C${E(l)}. Que vaut C ?`, reponse: frac(A, P), explication: `P(r) = r^{2}${T(a, "r")}${T(b, "")}, P(${M(l)}) = ${P} ≠ 0, donc C = {{${A}/${P < 0 ? "(" + M(P) + ")" : P}}} = ${F(A, P)}.` }; } },
        { id: "sm2", type: "qcm", niveau: "revision", gen: () => { const kind = R(0, 2); let p, q; do { p = R(-3, 3); q = R(-3, 3); } while (p === 0 || q === 0 || p === q); if (kind === 2) q = p; const a = -(p + q), b = p * q; let l; if (kind === 0) { do { l = R(-3, 3); } while (l === 0 || l === p || l === q); } else l = p; const ex = E(l); return { enonce: `Pour y''${T(a, "y'")}${T(b, "y")} = ${ex}, sous quelle forme cherche-t-on une solution particulière ?`, options: [`C${ex}`, `Cx${ex}`, `Cx^{2}${ex}`, `C${E(-l)}`], correct: kind, explication: `Racines de r^{2}${T(a, "r")}${T(b, "")} = 0 : ${kind === 2 ? `${M(p)} (racine double)` : `${M(p)} et ${M(q)}`}. ${M(l)} ${kind === 0 ? "n'est pas racine" : kind === 1 ? "est racine simple" : "est racine double"}.`, pourquoi: Object.fromEntries(Object.entries({ 0: `${M(l)} est racine de l'équation caractéristique : Ce^{λx} est alors solution homogène, elle ne peut pas donner le second membre.`, 1: kind === 0 ? `${M(l)} n'est pas racine : la forme Ce^{λx} suffit.` : "Racine double : Cxe^{λx} est encore solution homogène, il faut monter jusqu'à x^{2}.", 2: kind === 0 ? `${M(l)} n'est pas racine : la forme Ce^{λx} suffit.` : `${M(l)} est racine simple : Cxe^{λx} suffit.`, 3: "L'exposant doit être celui du second membre." }).filter(([k]) => +k !== kind)) }; } },
        { id: "sm3", type: "calcul", niveau: "revision", gen: () => { let w0, w; do { w0 = R(1, 4); w = R(1, 4); } while (w0 === w); const B = R(1, 9); return { enonce: `Une solution de y'' + ${w0 * w0}y = ${B}cos(${w === 1 ? "" : w}x) est y_{p} = K cos(${w === 1 ? "" : w}x). Que vaut K ?`, reponse: frac(B, w0 * w0 - w * w), explication: `y_{p}'' = −${w * w}K cos(${w === 1 ? "" : w}x), donc (${w0 * w0} − ${w * w})K = ${B} et K = ${F(B, w0 * w0 - w * w)}.` }; } },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Ordre 1 à coefficients constants",
      enonce: [{ t: "texte", x: "Résous y' + 2y = 4x + 1 sur ℝ, puis trouve la solution telle que y(0) = 1." }],
      corrige: [
        { t: "expl", x: "1) Homogène : y' + 2y = 0 donne [v]y_{h} = λe^{−2x}[/v]." },
        { t: "expl", x: "2) Le second membre est un polynôme de degré 1 : on essaie y = αx + β. Alors α + 2αx + 2β = 4x + 1. On identifie : 2α = 4 et α + 2β = 1, donc α = 2 et β = −{{1/2}}." },
        { t: "formule", x: "y = [o]2x − {{1/2}}[/o] + [v]λe^{−2x}[/v], λ ∈ ℝ" },
        { t: "expl", x: "3) y(0) = −{{1/2}} + λ = 1, donc λ = {{3/2}}." },
        { t: "formule", x: "y = 2x − {{1/2}} + {{3/2}}e^{−2x}" },
        { t: "texte", x: "Vérification : y' = 2 − 3e^{−2x}, et y' + 2y = 2 − 3e^{−2x} + 4x − 1 + 3e^{−2x} = 4x + 1. De plus y(0) = −{{1/2}} + {{3/2}} = 1." },
      ],
    },
    {
      titre: "Exercice 2 — Variation de la constante",
      enonce: [{ t: "texte", x: "Résous sur ℝ l'équation (1 + x^{2})y' + 2xy = 1." }],
      corrige: [
        { t: "expl", x: "1) On divise par 1 + x^{2} (jamais nul) : y' + {{2x|1 + x^{2}}}y = {{1|1 + x^{2}}}. Les coefficients sont continus sur ℝ." },
        { t: "expl", x: "2) Une primitive de a(x) = {{2x|1 + x^{2}}} est A(x) = ln(1 + x^{2}). Donc e^{−A(x)} = {{1|1 + x^{2}}} et [v]y_{h} = {{λ|1 + x^{2}}}[/v]." },
        { t: "expl", x: "3) Variation de la constante : y = {{λ(x)|1 + x^{2}}}. On obtient {{λ'(x)|1 + x^{2}}} = {{1|1 + x^{2}}}, donc λ'(x) = 1 et λ(x) = x + c." },
        { t: "formule", x: "y = {{x + c|1 + x^{2}}}, c ∈ ℝ" },
        { t: "texte", x: "Vérification : (1 + x^{2})y = x + c ; en dérivant ce produit : 2xy + (1 + x^{2})y' = 1. C'est exactement l'équation (le membre de gauche était la dérivée de (1 + x^{2})y)." },
      ],
    },
    {
      titre: "Exercice 3 — Ordre 2, second membre « résonant »",
      enonce: [{ t: "texte", x: "Résous y'' − 3y' + 2y = e^{x} sur ℝ." }],
      corrige: [
        { t: "expl", x: "1) r^{2} − 3r + 2 = (r − 1)(r − 2) : racines 1 et 2. [v]y_{h} = λe^{x} + μe^{2x}[/v]." },
        { t: "expl", x: "2) Le second membre est e^{1 × x} et 1 est racine **simple** : on cherche y_{p} = Cxe^{x}." },
        { t: "expl", x: "y_{p}' = C(x + 1)e^{x}, y_{p}'' = C(x + 2)e^{x}. Donc y_{p}'' − 3y_{p}' + 2y_{p} = Ce^{x}[(x + 2) − 3(x + 1) + 2x] = −Ce^{x}. On veut −C = 1, donc C = −1. (Formule : C = {{1/2 × 1 − 3}} = −1.)" },
        { t: "formule", x: "y = [o]−xe^{x}[/o] + [v]λe^{x} + μe^{2x}[/v], λ, μ ∈ ℝ" },
        { t: "texte", x: "Vérification numérique en x = 0 pour y_{p} : y_{p}(0) = 0, y_{p}'(0) = −1, y_{p}''(0) = −2 : −2 + 3 + 0 = 1 = e^{0}." },
      ],
    },
    {
      titre: "Exercice 4 — Oscillateur amorti forcé (problème de Cauchy)",
      enonce: [{ t: "texte", x: "Résous y'' + 2y' + 2y = 2cos x avec y(0) = 0 et y'(0) = 0." }],
      corrige: [
        { t: "expl", x: "1) r^{2} + 2r + 2 = 0 : Δ = 4 − 8 = −4, racines −1 ± i. [v]y_{h} = e^{−x}(λcos x + μ sin x)[/v]." },
        { t: "expl", x: "2) On résout z'' + 2z' + 2z = 2e^{ix}. P(i) = −1 + 2i + 2 = 1 + 2i ≠ 0, donc z_{p} = {{2|1 + 2i}}e^{ix} = {{2(1 − 2i)/5}}e^{ix}." },
        { t: "expl", x: "Partie réelle : {{2/5}}(1 − 2i)(cos x + i sin x) a pour partie réelle {{2/5}}(cos x + 2sin x). Donc [o]y_{p} = {{2/5}}cos x + {{4/5}}sin x[/o]." },
        { t: "expl", x: "3) Conditions initiales : y(0) = λ + {{2/5}} = 0, donc λ = −{{2/5}}. y'(0) = −λ + μ + {{4/5}} = 0, donc μ = −{{6/5}}." },
        { t: "formule", x: "y = e^{−x}(−{{2/5}}cos x − {{6/5}}sin x) + {{2/5}}cos x + {{4/5}}sin x" },
        { t: "figure", svg: FIG_EX4, legende: "La partie e^{−x}(…) disparaît vite : il reste le régime forcé {{2/5}}cos x + {{4/5}}sin x (pointillés)." },
        { t: "texte", x: "Vérification : y(0) = −{{2/5}} + {{2/5}} = 0 et y'(0) = {{2/5}} − {{6/5}} + {{4/5}} = 0. L'équation a été vérifiée numériquement en plusieurs points." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { let p, q; do { p = -R(1, 4); q = -R(1, 4); } while (p === q); const a = -(p + q), b = p * q, c = R(-20, 20) || 7; return { enonce: `Soit y une solution quelconque de y''${T(a, "y'")}${T(b, "y")} = ${M(c)}. Que vaut la limite de y(x) quand x → +∞ ?`, reponse: frac(c, b), explication: `Solution constante : ${b}y = ${M(c)}, donc y_{p} = ${F(c, b)}. Les racines ${M(p)} et ${M(q)} sont négatives, donc λ${E(p)} + μ${E(q)} → 0. Toute solution tend vers ${F(c, b)}.` }; } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { let p, q; do { p = R(-4, 4); q = R(-4, 4); } while (p === q || p === 0); const a = -(p + q), b = p * q, A = R(1, 9) * pick([1, -1]); return { enonce: `L'équation y''${T(a, "y'")}${T(b, "y")} = ${M(A)}${E(p)} admet une solution de la forme Cx${E(p)}. Que vaut C ?`, reponse: frac(A, p - q), explication: `${M(p)} est racine simple de P(r) = r^{2}${T(a, "r")}${T(b, "")} (l'autre est ${M(q)}). Avec y = Cxe^{λx}, on trouve C × P'(λ) = A, et P'(${M(p)}) = 2 × ${M(p)}${T(a, "")} = ${p - q}. Donc C = ${F(A, p - q)}.` }; } },
    { id: "f3", type: "qcm", niveau: "comprehension", gen: () => { const r = R(1, 3) * pick([1, -1]); const a = -2 * r, b = r * r; const kind = R(0, 1); const l = kind ? r : -r; return { enonce: `Pour y''${T(a, "y'")}${T(b, "y")} = ${E(l)}, quelle forme de solution particulière faut-il chercher ?`, options: [`C${E(l)}`, `Cx${E(l)}`, `Cx^{2}${E(l)}`, `Cx^{3}${E(l)}`], correct: kind ? 2 : 0, explication: `r^{2}${T(a, "r")}${T(b, "")} = (r ${r < 0 ? "+" : "−"} ${Math.abs(r)})^{2} : racine double ${M(r)}. ${kind ? `L'exposant ${M(l)} est la racine double : forme Cx^{2}e^{λx}, et C = {{1/2}}.` : `L'exposant ${M(l)} n'est pas racine : forme Ce^{λx}.`}`, pourquoi: kind ? { 0: "Ce^{λx} est solution homogène : elle donne 0, pas le second membre.", 1: "Cxe^{λx} est aussi solution homogène quand la racine est double." , 3: "x^{2} suffit : on n'a jamais besoin de x^{3} avec ces équations." } : { 1: `${M(l)} n'est pas racine : pas besoin de facteur x.`, 2: `${M(l)} n'est pas racine : pas besoin de facteur x^{2}.`, 3: "Inutile : Ce^{λx} suffit." } }; } },
    { id: "f4", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Soit (E) : y' + a(x)y = b(x), avec a et b continues sur I et b non identiquement nulle. Quelles affirmations sont vraies ?", options: ["(E) a au moins une solution sur I", "La différence de deux solutions de (E) est solution de l'équation homogène", "La somme de deux solutions de (E) est solution de (E)", "La fonction nulle est solution de (E)"], correct: [0, 1], explication: "Existence : variation de la constante (ou théorème de Cauchy). Différence : b − b = 0. La somme est solution avec le second membre 2b ≠ b ; la fonction nulle donne 0 ≠ b.", pourquoi: { 2: "La somme est solution de y' + a(x)y = 2b(x), pas de (E).", 3: "0' + a × 0 = 0, or b n'est pas la fonction nulle." } },
      { enonce: "Soit y'' + ay' + by = 0 avec a, b réels. Quelles affirmations sont vraies ?", options: ["Si Δ < 0, toutes les solutions réelles sont de la forme e^{αx}(λcos βx + μ sin βx)", "Si b > 0 et a > 0, toutes les solutions tendent vers 0 en +∞", "Si Δ > 0, toutes les solutions tendent vers 0 en +∞", "La fonction x ↦ e^{x} est solution si et seulement si 1 est racine de r^{2} + ar + b"], correct: [0, 1, 3], explication: "Si a > 0 et b > 0, les racines ont une partie réelle strictement négative (somme −a < 0, produit b > 0), donc tout tend vers 0. Si Δ > 0, une racine peut être positive (ex. y'' − y = 0, solution e^{x}).", pourquoi: { 2: "Contre-exemple : y'' − y = 0 a la solution e^{x}, qui tend vers +∞." } },
    ] },
    { id: "f5", type: "calcul", niveau: "comprehension", gen: () => { const w = R(2, 6), A = R(-6, 6), B = R(1, 15) * pick([1, -1]); return { enonce: `y est la solution de y'' + ${w * w}y = 0 avec y(0) = ${M(A)} et y'(0) = ${M(B)}. Calcule y({{π/${2 * w}}}).`, reponse: frac(B, w), explication: `y = ${M(A)}cos(${w}x) + μ sin(${w}x) avec ${w}μ = ${M(B)}, donc μ = ${F(B, w)}. En x = {{π/${2 * w}}} : cos({{π/2}}) = 0 et sin({{π/2}}) = 1, donc y = ${F(B, w)}.` }; } },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const a = R(1, 5), b = R(1, 9) * pick([1, -1]), y0 = R(-5, 5); return { enonce: `La solution de y' + ${a}y = ${M(b)}xe^{−${a}x} telle que y(0) = ${M(y0)} s'écrit y = (αx^{2} + ${M(y0)})e^{−${a}x}. Que vaut α ?`, reponse: frac(b, 2), explication: `Variation de la constante : y = λ(x)e^{−${a}x} donne λ'(x) = ${M(b)}x, donc λ(x) = ${F(b, 2)}x^{2} + c, avec c = y(0) = ${M(y0)}. Ainsi α = ${F(b, 2)}.` }; } },
    { id: "f7", type: "vf", niveau: "comprehension", variants: [
      { enonce: "La seule solution de y'' + y = 0 telle que y(0) = 0 et y'(0) = 0 est la fonction nulle.", reponse: true, explication: "La fonction nulle convient, et le théorème de Cauchy dit qu'il n'y en a qu'une." },
      { enonce: "La fonction x ↦ e^{−2x} + 1 est solution de y' + 2y = 0.", reponse: false, explication: "Sa dérivée est −2e^{−2x}, donc y' + 2y = 2 ≠ 0. Elle est solution de y' + 2y = 2." },
      { enonce: "Les solutions réelles de y'' − 2y' + 5y = 0 sont e^{x}(λcos 2x + μ sin 2x).", reponse: true, explication: "r^{2} − 2r + 5 = 0 : Δ = −16, racines 1 ± 2i, donc α = 1 et β = 2." },
      { enonce: "Pour y'' + 4y = cos(2x), on peut trouver une solution particulière de la forme K cos(2x).", reponse: false, explication: "2i est racine de r^{2} + 4 = 0 : K cos(2x) est solution homogène (résonance). Il faut chercher z_{p} = Cxe^{2ix}." },
    ] },
    { id: "f8", type: "calcul", niveau: "comprehension", gen: () => { const [w, a, b, m] = pick([[1, 4, 4, 5], [2, 2, 7, 5], [1, 3, 5, 5], [2, 4, 10, 10], [1, 8, 7, 10], [3, 1, 13, 5], [2, 3, 12, 10]]); const B = R(1, 6); return { enonce: `Le régime forcé de y''${T(a, "y'")}${T(b, "y")} = ${B}cos(${w === 1 ? "" : w}x) est une sinusoïde. Quelle est son amplitude ?`, reponse: frac(B, m), explication: `z_{p} = {{${B}|P(${w === 1 ? "" : w}i)}}e^{i${w === 1 ? "" : w}x} avec P(${w === 1 ? "" : w}i) = ${b - w * w} + ${a * w}i. Amplitude : {{${B}|∣P(${w === 1 ? "" : w}i)∣}} = {{${B}|√(${(b - w * w) ** 2} + ${(a * w) ** 2})}} = ${F(B, m)}.` }; } },
  ],
  verifications: [
    "Chaque formule de solution (homogène ordre 1 et 2, solutions particulières Ce^{λx}, Cxe^{λx}, Cx^{2}e^{λx}, régime forcé) vérifiée par script : on injecte la fonction dans l'équation et on contrôle numériquement le résidu en plusieurs points.",
    "Corrigés des 4 exercices vérifiés par script (résidu de l'équation et conditions initiales, dérivées par différences finies).",
    "Chaque générateur tiré des centaines de fois et comparé à une résolution indépendante (formules C = A/P(λ), C = A/P'(λ), amplitude 1/|P(iω)|, limite c/b).",
    "Les trois courbes « régimes » et les autres figures sont calculées à partir des solutions exactes.",
  ],
  imprecisions: [
    "Le programme demande la méthode pour un second membre Ae^{λx} (et cos, sin par passage aux complexes) ; les formules C = A/P(λ), A/P'(λ), A/2 sont des raccourcis à savoir redémontrer, pas des résultats exigibles.",
  ],
};
