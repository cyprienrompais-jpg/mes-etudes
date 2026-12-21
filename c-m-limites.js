// CPGE — Étape 6 (Maths, MPSI et PTSI) : Limites, continuité, dérivabilité, convexité.
// Contenu rédigé par Claude à partir du programme officiel 2021 (analyse réelle). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };
const fr = (x) => String(x).replace("-", "−").replace(".", ",");
// Écrit « + 3 » ou « − 3 » devant un coefficient
const sg = (k) => (k < 0 ? `− ${-k}` : `+ ${k}`);
// Fraction affichée selon la charte (fraction empilée, signe devant)
const ff = (p, q) => { const s = frac(p, q); if (!s.includes("/")) return fr(s); const [a, b] = s.split("/"); return `${a.startsWith("-") ? "−" : ""}{{${a.replace("-", "")}/${b}}}`; };

// Petits outils de dessin (SVG sur fond noir)
const SV = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const TX = (x, y, s, c = "#fff", a = "middle", fs = 12) => `<text x="${x}" y="${y}" fill="${c}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const LN = (x1, y1, x2, y2, c = "#fff", w = 1.5, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const DOT = (x, y, c = "#fff", r = 3.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const r1 = (x) => Math.round(x * 10) / 10;
// Tracé d'une courbe : t de t0 à t1, (t) => [x, y] en pixels
const PATH = (P, t0, t1, c = "#4ea4ff", w = 2, n = 60) => { let d = ""; for (let i = 0; i <= n; i++) { const [x, y] = P(t0 + (t1 - t0) * i / n); d += `${i ? "L" : "M"}${r1(x)} ${r1(y)} `; } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };

// Figure : définition ε-δ de la limite
const FIG_EPS = (() => {
  const g = (px) => 190 - 150 * Math.pow((px - 40) / 260, 1.6);
  const inv = (y) => { let lo = 40, hi = 300; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (g(m) > y) lo = m; else hi = m; } return lo; };
  const a = 170, l = g(a), e = 25;
  const d = 0.8 * Math.min(Math.abs(inv(l - e) - a), Math.abs(inv(l + e) - a));
  let s = `<rect x="40" y="${r1(l - e)}" width="270" height="${2 * e}" fill="#35d07f" fill-opacity="0.15"/>`;
  s += `<rect x="${r1(a - d)}" y="10" width="${r1(2 * d)}" height="190" fill="#ffa53a" fill-opacity="0.15"/>`;
  s += LN(40, 200, 310, 200) + LN(40, 200, 40, 10);
  s += PATH((t) => [t, g(t)], 40, 300);
  s += LN(40, r1(l), a, r1(l), "#35d07f", 1, "4 3") + LN(a, r1(l), a, 200, "#ffa53a", 1, "4 3") + DOT(a, r1(l));
  s += TX(28, r1(l) + 4, "ℓ", "#35d07f") + TX(a, 216, "a", "#ffa53a") + TX(r1(a - d), 216, "a−δ", "#ffa53a", "end", 11) + TX(r1(a + d), 216, "a+δ", "#ffa53a", "start", 11);
  s += TX(300, r1(l - e) - 4, "ℓ+ε", "#35d07f", "end", 11) + TX(300, r1(l + e) + 14, "ℓ−ε", "#35d07f", "end", 11);
  return SV(320, 225, s);
})();

// Figure : théorème des valeurs intermédiaires
const FIG_TVI = (() => {
  const v = (t) => -1 + 2 * t + 0.6 * Math.sin(3 * Math.PI * t);
  const X = (t) => 50 + 240 * t, Y = (y) => 115 - 70 * y, y0 = -0.3;
  let s = LN(30, 200, 310, 200) + PATH((t) => [X(t), Y(v(t))], 0, 1);
  s += LN(30, Y(y0), 310, Y(y0), "#35d07f", 1.5, "5 4") + TX(22, Y(y0) + 4, "y", "#35d07f");
  s += DOT(X(0), Y(v(0)), "#ffa53a") + DOT(X(1), Y(v(1)), "#ffa53a") + LN(X(0), Y(v(0)), X(0), 200, "#ffa53a", 1, "3 3") + LN(X(1), Y(v(1)), X(1), 200, "#ffa53a", 1, "3 3");
  s += TX(X(0), 216, "a", "#ffa53a") + TX(X(1), 216, "b", "#ffa53a") + TX(X(0) + 8, Y(v(0)) + 4, "f(a)", "#ffa53a", "start", 11) + TX(X(1) - 8, Y(v(1)) + 18, "f(b)", "#ffa53a", "end", 11);
  for (let i = 0; i < 400; i++) { const t0 = i / 400, t1 = (i + 1) / 400; if ((v(t0) - y0) * (v(t1) - y0) < 0) { const x = r1(X((t0 + t1) / 2)); s += DOT(x, Y(y0), "#ff5a5a") + LN(x, Y(y0), x, 200, "#ff5a5a", 1, "2 3"); } }
  return SV(320, 225, s);
})();

// Figure : égalité des accroissements finis
const FIG_TAF = (() => {
  const v = (t) => Math.sin(2.2 * t), X = (t) => 40 + 260 * t, Y = (y) => 200 - 170 * y;
  const ta = 0.05, tb = 0.95, p = (v(tb) - v(ta)) / (tb - ta), c = Math.acos(p / 2.2) / 2.2;
  let s = LN(30, 205, 310, 205) + PATH((t) => [X(t), Y(v(t))], 0, 1);
  s += LN(X(ta), r1(Y(v(ta))), X(tb), r1(Y(v(tb))), "#ffa53a", 2);
  const T = (t) => v(c) + p * (t - c);
  s += LN(r1(X(c - 0.3)), r1(Y(T(c - 0.3))), r1(X(c + 0.3)), r1(Y(T(c + 0.3))), "#35d07f", 2);
  s += DOT(X(ta), r1(Y(v(ta))), "#ffa53a") + DOT(X(tb), r1(Y(v(tb))), "#ffa53a") + DOT(r1(X(c)), r1(Y(v(c))), "#35d07f");
  s += LN(r1(X(c)), r1(Y(v(c))), r1(X(c)), 205, "#35d07f", 1, "3 3") + TX(r1(X(c)), 220, "c", "#35d07f");
  s += TX(X(ta), 220, "a", "#ffa53a") + TX(X(tb), 220, "b", "#ffa53a") + TX(X(0.72), r1(Y(v(ta) + p * (0.72 - ta))) + 18, "corde", "#ffa53a", "start", 11) + TX(r1(X(c - 0.3)) - 4, r1(Y(T(c - 0.3))) + 16, "tangente", "#35d07f", "end", 11);
  return SV(320, 228, s);
})();

// Figure : fonction convexe sous ses cordes
const FIG_CONV = (() => {
  const v = (t) => 2.4 * (t - 0.45) ** 2 + 0.08, X = (t) => 40 + 260 * t, Y = (y) => 200 - 230 * y;
  const ta = 0.08, tb = 0.92;
  let s = LN(30, 205, 310, 205) + PATH((t) => [X(t), Y(v(t))], 0, 1);
  s += LN(X(ta), r1(Y(v(ta))), X(tb), r1(Y(v(tb))), "#ffa53a", 2) + DOT(X(ta), r1(Y(v(ta))), "#ffa53a") + DOT(X(tb), r1(Y(v(tb))), "#ffa53a");
  const tm = 0.6 * ta + 0.4 * tb, yc = 0.6 * v(ta) + 0.4 * v(tb);
  s += LN(r1(X(tm)), r1(Y(yc)), r1(X(tm)), 205, "#fff", 1, "3 3") + DOT(r1(X(tm)), r1(Y(yc)), "#ffa53a") + DOT(r1(X(tm)), r1(Y(v(tm))), "#4ea4ff");
  s += TX(X(ta), 220, "x", "#fff") + TX(X(tb), 220, "y", "#fff") + TX(r1(X(tm)), 220, "λx+(1−λ)y", "#fff", "middle", 11);
  s += TX(r1(X(tm)) - 8, r1(Y(yc)) - 10, "corde", "#ffa53a", "start", 11) + TX(r1(X(tm)) + 8, r1(Y(v(tm))) + 14, "courbe", "#4ea4ff", "start", 11);
  return SV(320, 228, s);
})();

// Figure : sin x entre sa corde et sa tangente sur [0 ; π/2]
const FIG_SIN = (() => {
  const X = (x) => 40 + 160 * x, Y = (y) => 200 - 150 * y;
  let s = LN(30, 200, 310, 200) + LN(40, 210, 40, 10);
  s += PATH((x) => [X(x), Y(Math.sin(x))], 0, Math.PI / 2, "#ffa53a");
  s += LN(X(0), Y(0), r1(X(1.2)), r1(Y(1.2)), "#4ea4ff", 2) + LN(X(0), Y(0), r1(X(Math.PI / 2)), Y(1), "#35d07f", 2);
  s += LN(r1(X(Math.PI / 2)), Y(1), r1(X(Math.PI / 2)), 200, "#fff", 1, "3 3") + TX(r1(X(Math.PI / 2)), 216, "π/2", "#fff") + TX(28, Y(1) + 4, "1", "#fff");
  s += TX(r1(X(1.2)) + 6, r1(Y(1.2)) + 4, "tangente", "#4ea4ff", "start", 11) + TX(r1(X(1.35)) + 18, r1(Y(Math.sin(1.35))) + 18, "sin", "#ffa53a", "start", 11) + TX(r1(X(1.0)) + 10, r1(Y(1.0 * 2 / Math.PI)) + 16, "corde", "#35d07f", "start", 11);
  return SV(320, 225, s);
})();

const LEG = [{ c: "r", x: "définition / théorème" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "ε, δ (précisions)" }];

export default {
  id: "m-limites",
  module: "cpge",
  matiere: "Maths",
  titre: "Limites, continuité, dérivabilité, convexité",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 6,
  prerequis: ["Réels et suites (étape 6)", "Fonctions usuelles (étape 2)", "Dérivation et primitives (étape 2)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Ce chapitre fait pour les fonctions ce que le chapitre précédent a fait pour les suites : définir proprement les limites, puis démontrer les grands théorèmes qu'on utilisait au lycée sans preuve (valeurs intermédiaires, lien entre dérivée et variations)." },
    { t: "intro", x: "Ces théorèmes sont des outils d'**existence** : ils garantissent qu'une solution, un maximum ou un point c existe. On s'en sert pour résoudre des équations, encadrer des quantités et démontrer des inégalités (convexité), en maths comme en physique." },
    { t: "liste", items: ["Définir une limite avec ε et δ, utiliser la caractérisation séquentielle", "Étudier la continuité et prolonger par continuité", "Utiliser le TVI et le théorème de la bijection", "Utiliser le théorème des bornes atteintes", "Dériver, y compris une réciproque, et utiliser la formule de Leibniz", "Utiliser Rolle et les accroissements finis", "Reconnaître une fonction convexe et en tirer des inégalités"] },
  ],
  notions: [
    {
      id: "limites",
      titre: "Limite d'une fonction",
      cartes: [
        [
          { t: "def", x: "Soit f définie sur un intervalle I et a un point de I ou une extrémité de I. f [r]tend vers ℓ en a[/r] si : pour tout [o]ε[/o] > 0, il existe [o]δ[/o] > 0 tel que, pour tout x ∈ I, |x − a| ≤ δ ⇒ |f(x) − ℓ| ≤ ε." },
          { t: "expl", x: "En mots : on peut rendre f(x) aussi proche de ℓ qu'on veut (à ε près), à condition de prendre x assez proche de a (à δ près)." },
          { t: "figure", svg: FIG_EPS, legende: "Tous les x de la bande orange [a − δ ; a + δ] ont leur image dans la bande verte [ℓ − ε ; ℓ + ε]." },
          { t: "cases", items: ["limite ℓ en +∞ : pour tout ε > 0, il existe A tel que x ≥ A ⇒ |f(x) − ℓ| ≤ ε", "limite +∞ en a : pour tout M, il existe δ > 0 tel que |x − a| ≤ δ ⇒ f(x) ≥ M", "limite à droite en a : on ne regarde que les x > a", "si f est définie en a et a une limite en a, cette limite vaut f(a)"] },
        ],
        [
          { t: "def", x: "La limite est **unique**. Les opérations (somme, produit, quotient) et les formes indéterminées sont les mêmes que pour les suites. **Composition** : si f(x) → b quand x → a et g(y) → ℓ quand y → b, alors g(f(x)) → ℓ quand x → a." },
          { t: "def", x: "[r]Caractérisation séquentielle[/r] : f tend vers ℓ en a ⇔ pour **toute** suite (x_{n}) d'éléments de I qui tend vers a, f(x_{n}) → ℓ." },
          { t: "expl", x: "Usage : montrer qu'une limite n'existe pas. Pour f(x) = sin({{1/x}}) en 0 : avec x_{n} = {{1|nπ}}, f(x_{n}) = 0 ; avec y_{n} = {{1|{{π/2}} + 2nπ}}, f(y_{n}) = 1. Deux suites qui tendent vers 0 donnent deux limites différentes : pas de limite." },
          { t: "cases", items: ["en 0 : {{sin x/x}} → 1", "en 0 : {{e^{x} − 1/x}} → 1", "en 0 : {{ln(1 + x)/x}} → 1", "limite monotone : f croissante sur ]a ; b[ a une limite à gauche en b, finie si f est majorée"] },
          { t: "expl", x: "Les trois premières limites sont des taux d'accroissement : par exemple {{sin x − sin 0|x − 0}} → sin'(0) = cos 0 = 1." },
        ],
      ],
      minitest: [
        { id: "li1", type: "calcul", niveau: "revision", gen: () => { let a; do { a = R(-6, 6); } while (a === 0); return { enonce: `Calcule la limite de {{x^{2} − ${a * a}|x ${sg(-a)}}} quand x tend vers ${fr(a)}.`, reponse: `${2 * a}`, explication: `Forme {{0/0}}. On factorise : x^{2} − ${a * a} = (x ${sg(-a)})(x ${sg(a)}), donc le quotient vaut x ${sg(a)} → ${fr(a)} ${sg(a)} = ${fr(2 * a)}.` }; } },
        { id: "li2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Que dire de sin({{1/x}}) quand x tend vers 0 ?", options: ["Elle n'a pas de limite", "Elle tend vers 0", "Elle tend vers 1", "Elle tend vers +∞"], correct: 0, explication: "Avec x_{n} = {{1|nπ}} on obtient 0, avec y_{n} = {{1|{{π/2}} + 2nπ}} on obtient 1 : pas de limite (caractérisation séquentielle).", pourquoi: { 1: "C'est x sin({{1/x}}) qui tend vers 0, pas sin({{1/x}}).", 3: "sin reste entre −1 et 1." } },
          { enonce: "Que vaut la limite de {{sin(3x)|x}} quand x tend vers 0 ?", options: ["3", "1", "0", "{{1/3}}"], correct: 0, explication: "{{sin(3x)|x}} = 3 × {{sin(3x)|3x}}, et {{sin u/u}} → 1 quand u = 3x → 0.", pourquoi: { 1: "Il faut faire apparaître sin(3x) divisé par 3x : un facteur 3 sort." } },
        ] },
        { id: "li3", type: "vf", niveau: "revision", variants: [
          { enonce: "Si f(x_{n}) → ℓ pour **une** suite (x_{n}) qui tend vers a, alors f tend vers ℓ en a.", reponse: false, explication: "Il faut que ce soit vrai pour **toutes** les suites qui tendent vers a. Contre-exemple : sin({{1/x}}) en 0 avec x_{n} = {{1|nπ}}." },
          { enonce: "Si f est définie en a et admet une limite en a, alors cette limite vaut f(a).", reponse: true, explication: "On peut prendre x = a dans la définition : |f(a) − ℓ| ≤ ε pour tout ε > 0, donc ℓ = f(a)." },
          { enonce: "Une fonction croissante sur ]0 ; 1[ et majorée admet une limite finie en 1.", reponse: true, explication: "Théorème de la limite monotone (la limite est la borne supérieure de f sur ]0 ; 1[)." },
        ] },
      ],
    },
    {
      id: "continuite",
      titre: "Continuité et prolongement",
      cartes: [
        [
          { t: "def", x: "f est [r]continue en a[/r] si f(x) → f(a) quand x → a. Elle est continue sur I si elle est continue en tout point de I." },
          { t: "cases", items: ["sommes, produits, quotients (dénominateur non nul) et composées de fonctions continues sont continues", "polynômes, exp, ln, sin, cos, √, |x| sont continues là où elles sont définies", "⌊x⌋ est discontinue en chaque entier", "continuité à gauche, à droite : même idée avec x < a ou x > a"] },
          { t: "def", x: "[r]Prolongement par continuité[/r] : si f est définie sur I ∖ {a} et si f(x) → ℓ ∈ ℝ quand x → a, on pose f(a) = ℓ. La fonction obtenue est continue en a." },
          { t: "formule", x: "f(x) = {{sin x/x}} se prolonge par continuité en 0 en posant f(0) = 1" },
          { t: "expl", x: "Lien avec les suites : si f est continue en ℓ et u_{n} → ℓ, alors f(u_{n}) → f(ℓ). C'est ce qui justifie l'égalité f(ℓ) = ℓ pour les suites récurrentes u_{n+1} = f(u_{n})." },
        ],
      ],
      minitest: [
        { id: "co1", type: "calcul", niveau: "revision", gen: () => { let a, b; do { a = R(-5, 5); b = R(-5, 5); } while (a === 0 || b === 0 || a === -b); return { enonce: `f(x) = {{x^{2} ${sg(b - a)}x ${sg(-a * b)}|x ${sg(-a)}}} n'est pas définie en ${fr(a)}. Par quelle valeur faut-il la prolonger pour qu'elle soit continue en ${fr(a)} ?`, reponse: `${a + b}`, explication: `Le numérateur s'annule en ${fr(a)} : x^{2} ${sg(b - a)}x ${sg(-a * b)} = (x ${sg(-a)})(x ${sg(b)}). Donc f(x) = x ${sg(b)} → ${fr(a)} ${sg(b)} = ${fr(a + b)}.` }; } },
        { id: "co2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Laquelle de ces fonctions est continue sur ℝ ?", options: ["x ↦ |x|", "x ↦ ⌊x⌋", "x ↦ {{1/x}}, prolongée par 0 en 0", "x ↦ sin({{1/x}}), prolongée par 0 en 0"], correct: 0, explication: "|x| est continue partout. Les trois autres sont discontinues (aux entiers, ou en 0).", pourquoi: { 1: "⌊x⌋ saute de 1 à chaque entier.", 2: "{{1/x}} n'a pas de limite finie en 0 : aucun prolongement ne la rend continue.", 3: "sin({{1/x}}) n'a pas de limite en 0." } },
          { enonce: "En quel point la fonction x ↦ x⌊x⌋ est-elle continue ?", options: ["0", "1", "2", "−1"], correct: 0, explication: "En 0 : à gauche x⌊x⌋ = −x → 0, à droite x × 0 = 0, et f(0) = 0. En 1, la limite à gauche vaut 0 et la valeur vaut 1.", pourquoi: { 1: "À gauche de 1, ⌊x⌋ = 0 donc f(x) = 0 ; mais f(1) = 1.", 2: "À gauche de 2, f(x) = x → 2 ; mais f(2) = 4.", 3: "À gauche de −1, f(x) = −2x → 2 ; mais f(−1) = 1." } },
        ] },
        { id: "co3", type: "vf", niveau: "revision", variants: [
          { enonce: "Une fonction continue sur ]0 ; 1] admet une limite en 0.", reponse: false, explication: "Contre-exemple : sin({{1/x}}) est continue sur ]0 ; 1] et n'a pas de limite en 0." },
          { enonce: "La composée de deux fonctions continues est continue.", reponse: true, explication: "C'est le théorème de composition des limites appliqué en chaque point." },
        ] },
      ],
    },
    {
      id: "tvi",
      titre: "Valeurs intermédiaires et bijection",
      cartes: [
        [
          { t: "def", x: "[r]Théorème des valeurs intermédiaires[/r] (TVI) : si f est continue sur un intervalle I, si a et b sont dans I, alors pour tout réel y compris entre f(a) et f(b), il existe c entre a et b tel que f(c) = y." },
          { t: "figure", svg: FIG_TVI, legende: "f(a) est sous la droite verte, f(b) au-dessus : la courbe la traverse au moins une fois (ici trois fois, points rouges)." },
          { t: "cases", items: ["cas utile : f continue sur [a ; b] et f(a)f(b) < 0 ⇒ f s'annule sur ]a ; b[", "l'image d'un intervalle par une fonction continue est un intervalle", "le TVI donne l'existence de c, pas son unicité ni sa valeur", "sans continuité c'est faux : ⌊x⌋ ne prend jamais la valeur {{1/2}}"] },
          { t: "expl", x: "Pour approcher c numériquement, on utilise la **dichotomie** (voir le chapitre d'informatique « Dichotomie et récursivité »)." },
        ],
        [
          { t: "def", x: "[r]Théorème de la bijection[/r] : si f est continue et **strictement monotone** sur un intervalle I, alors f réalise une bijection de I sur l'intervalle J = f(I). Sa réciproque f^{−1} est continue sur J et a la même monotonie que f." },
          { t: "expl", x: "On lit J avec les limites aux bornes. Par exemple, si f est strictement croissante sur ]a ; b[, alors J est l'intervalle ouvert entre la limite de f en a et la limite de f en b." },
          { t: "formule", x: "f(x) = x^{3} + x − 1 : f'(x) = 3x^{2} + 1 > 0, f(0) = −1 < 0 et f(1) = 1 > 0" },
          { t: "expl", x: "f est continue et strictement croissante sur ℝ, et f(ℝ) = ℝ. L'équation f(x) = 0 a donc une **unique** solution α, et le TVI donne α ∈ ]0 ; 1[." },
          { t: "expl", x: "C'est ainsi qu'on définit les fonctions réciproques usuelles : √ (réciproque de x ↦ x^{2} sur [0 ; +∞[), arcsin, arccos, arctan." },
        ],
      ],
      minitest: [
        { id: "tv1", type: "calcul", niveau: "revision", gen: () => { let k; do { k = R(3, 129); } while ([10, 30, 68].includes(k)); let n = 0; while ((n + 1) ** 3 + (n + 1) < k) n++; return { enonce: `L'équation x^{3} + x = ${k} a une unique solution réelle α. Quel est l'entier n tel que n < α < n + 1 ?`, reponse: `${n}`, explication: `g(x) = x^{3} + x est continue et strictement croissante. g(${n}) = ${n ** 3 + n} < ${k} < g(${n + 1}) = ${(n + 1) ** 3 + n + 1} : par le TVI (et la stricte monotonie), α ∈ ]${n} ; ${n + 1}[.` }; } },
        { id: "tv2", type: "vf", niveau: "revision", variants: [
          { enonce: "f est continue sur [0 ; 1], f(0) = −2 et f(1) = 3. Alors f s'annule au moins une fois sur ]0 ; 1[.", reponse: true, explication: "TVI avec y = 0, qui est compris entre −2 et 3." },
          { enonce: "f est continue sur [0 ; 1], f(0) = −2 et f(1) = 3. Alors f s'annule exactement une fois sur ]0 ; 1[.", reponse: false, explication: "Le TVI ne donne pas l'unicité : il faudrait par exemple que f soit strictement monotone." },
          { enonce: "Si f est continue sur [0 ; 1] et f(0) = f(1) = 1, alors f ne s'annule pas sur [0 ; 1].", reponse: false, explication: "Elle peut descendre sous 0 entre les deux : f(x) = 1 − 8x(1 − x) vaut −1 en {{1/2}}." },
        ] },
        { id: "tv3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle est l'image de l'intervalle [−1 ; 2] par x ↦ x^{2} ?", options: ["[0 ; 4]", "[1 ; 4]", "]0 ; 4]", "[−1 ; 4]"], correct: 0, explication: "x^{2} vaut 0 en x = 0 (qui est dans [−1 ; 2]) et au plus 4 (en x = 2) : l'image est [0 ; 4].", pourquoi: { 1: "Ne regarde pas seulement les bornes : x = 0 est dans l'intervalle et donne 0.", 2: "0 est atteint, en x = 0.", 3: "Un carré n'est jamais négatif." } },
          { enonce: "Quelle est l'image de ℝ par arctan ?", options: ["]−{{π/2}} ; {{π/2}}[", "[−{{π/2}} ; {{π/2}}]", "ℝ", "]0 ; π["], correct: 0, explication: "arctan est continue strictement croissante, de limites −{{π/2}} et {{π/2}} en −∞ et +∞, qui ne sont pas atteintes.", pourquoi: { 1: "Les limites ±{{π/2}} ne sont pas atteintes : tan n'est pas définie en ±{{π/2}}.", 3: "C'est l'image de ℝ par arccot (hors programme), pas par arctan." } },
        ] },
      ],
    },
    {
      id: "bornes",
      titre: "Théorème des bornes atteintes",
      cartes: [
        [
          { t: "def", x: "[r]Théorème des bornes atteintes[/r] : une fonction continue sur un **segment** [a ; b] est bornée et atteint ses bornes : il existe c et d dans [a ; b] tels que f(c) = min f et f(d) = max f." },
          { t: "formule", x: "f continue ⇒ f([a ; b]) = [m ; M] : l'image d'un segment est un segment" },
          { t: "cases", items: ["sur ]0 ; 1], x ↦ {{1/x}} n'est pas majorée : l'intervalle n'est pas fermé", "sur [0 ; +∞[, arctan est bornée mais n'atteint pas {{π/2}} : l'intervalle n'est pas borné", "sur [−1 ; 1], {{1/x}} prolongée par 0 en 0 n'est pas bornée : elle n'est pas continue", "sur [0 ; 2π], sin atteint bien 1 et −1"] },
          { t: "expl", x: "Méthode pour trouver le maximum sur un segment : on compare les valeurs de f aux bornes a et b et aux points de ]a ; b[ où f' s'annule. Le plus grand de ces nombres est le maximum." },
        ],
        [
          { t: "def", x: "(MPSI) f est [r]uniformément continue[/r] sur I si : pour tout ε > 0, il existe δ > 0 tel que, pour tous x et y de I, |x − y| ≤ δ ⇒ |f(x) − f(y)| ≤ ε. Le même δ convient pour tous les points." },
          { t: "def", x: "(MPSI) [r]Théorème de Heine[/r] : une fonction continue sur un segment y est uniformément continue." },
          { t: "expl", x: "f est [r]k-lipschitzienne[/r] si |f(x) − f(y)| ≤ k|x − y| pour tous x, y. Lipschitzienne ⇒ uniformément continue (prendre δ = {{ε/k}}) ⇒ continue." },
          { t: "expl", x: "Contre-exemple : x ↦ x^{2} n'est pas uniformément continue sur ℝ, car (x + h)^{2} − x^{2} = 2xh + h^{2} devient grand quand x est grand, même pour h petit." },
        ],
      ],
      minitest: [
        { id: "bo1", type: "calcul", niveau: "revision", gen: () => { const p = R(1, 5), q = R(-5, 5), m = R(1, 8); const f = (x) => -x * x + 2 * p * x + q; const xm = Math.min(p, m); return { enonce: `Quel est le maximum de f(x) = −x^{2} + ${2 * p}x ${sg(q)} sur le segment [0 ; ${m}] ?`, reponse: `${f(xm)}`, explication: `f est continue sur un segment : le maximum existe. f'(x) = −2x + ${2 * p} s'annule en x = ${p}${p <= m ? `, qui est dans [0 ; ${m}]` : `, qui n'est pas dans [0 ; ${m}] : f est croissante sur le segment`}. On compare f(0) = ${fr(f(0))}, f(${m}) = ${fr(f(m))}${p < m ? ` et f(${p}) = ${fr(f(p))}` : ""} : le maximum vaut ${fr(f(xm))}.` }; } },
        { id: "bo2", type: "vf", niveau: "revision", variants: [
          { enonce: "Une fonction continue sur ]0 ; 1[ est bornée.", reponse: false, explication: "x ↦ {{1/x}} est continue sur ]0 ; 1[ et n'est pas majorée : l'intervalle n'est pas un segment." },
          { enonce: "Une fonction continue sur [0 ; 1] admet un maximum.", reponse: true, explication: "Théorème des bornes atteintes : [0 ; 1] est un segment." },
          { enonce: "Une fonction continue et bornée sur ℝ atteint ses bornes.", reponse: false, explication: "arctan est continue, bornée par {{π/2}}, mais n'atteint jamais {{π/2}}." },
        ] },
      ],
    },
    {
      id: "derivabilite",
      titre: "Dérivabilité",
      cartes: [
        [
          { t: "def", x: "f est [r]dérivable en a[/r] si le taux d'accroissement {{f(x) − f(a)|x − a}} a une limite **finie** quand x → a. Cette limite est le nombre dérivé f'(a)." },
          { t: "expl", x: "f'(a) est la pente de la tangente à la courbe au point d'abscisse a : y = f(a) + f'(a)(x − a)." },
          { t: "def", x: "Forme équivalente (développement limité à l'ordre 1) : f est dérivable en a si et seulement s'il existe un réel L et une fonction ε qui tend vers 0 en 0 tels que f(a + h) = f(a) + Lh + hε(h). Alors L = f'(a)." },
          { t: "cases", items: ["dérivable en a ⇒ continue en a", "réciproque fausse : |x| est continue en 0 mais son taux vaut ±1, pas de limite", "√x n'est pas dérivable en 0 : le taux {{1/√x}} tend vers +∞ (tangente verticale)", "dérivée à gauche, à droite : limites du taux à gauche, à droite"] },
        ],
        [
          { t: "cases", items: ["(fg)' = f'g + fg'", "({{f/g}})' = {{f'g − fg'|g^{2}}} (si g ne s'annule pas)", "(g ∘ f)' = f' × (g' ∘ f)"] },
          { t: "def", x: "[r]Dérivée de la réciproque[/r] : si f est continue et strictement monotone sur I, dérivable en x_{0} avec f'(x_{0}) ≠ 0, alors f^{−1} est dérivable en y_{0} = f(x_{0}) et (f^{−1})'(y_{0}) = {{1|f'(x_{0})}}." },
          { t: "formule", x: "arctan'(y) = {{1|1 + tan^{2}(arctan y)}} = {{1|1 + y^{2}}}" },
          { t: "def", x: "f est [r]de classe C^{k}[/r] sur I si elle est k fois dérivable et si f^{(k)} est continue. [r]Formule de Leibniz[/r] : (fg)^{(n)} = Σ[k=0;n] C[n;k] f^{(k)} g^{(n−k)}." },
          { t: "expl", x: "Exemple : avec f(x) = x et g(x) = e^{x}, seuls les termes k = 0 et k = 1 restent (f'' = 0), donc (xe^{x})^{(n)} = xe^{x} + ne^{x} = (x + n)e^{x}." },
        ],
      ],
      minitest: [
        { id: "de1", type: "calcul", niveau: "revision", gen: () => { const k = R(1, 6), x0 = R(-2, 2), y0 = x0 ** 3 + k * x0; return { enonce: `f(x) = x^{3} + ${k}x est une bijection de ℝ sur ℝ. On a f(${fr(x0)}) = ${fr(y0)}. Calcule (f^{−1})'(${fr(y0)}).`, reponse: frac(1, 3 * x0 * x0 + k), explication: `f'(x) = 3x^{2} + ${k} > 0. (f^{−1})'(${fr(y0)}) = {{1|f'(${fr(x0)})}} = {{1|${3 * x0 * x0 + k}}}.` }; } },
        { id: "de2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Laquelle de ces fonctions n'est pas dérivable en 0 ?", options: ["x ↦ |x|", "x ↦ x|x|", "x ↦ x^{2}", "x ↦ sin x"], correct: 0, explication: "Le taux de |x| en 0 vaut 1 si x > 0 et −1 si x < 0 : pas de limite.", pourquoi: { 1: "Le taux en 0 vaut x|x| divisé par x, c'est-à-dire |x|, qui tend vers 0 : elle est dérivable, de dérivée 0." } },
          { enonce: "f est dérivable en a. Laquelle de ces affirmations est toujours vraie ?", options: ["f est continue en a", "f' est continue en a", "f'(a) ≠ 0", "f est dérivable sur un intervalle autour de a"], correct: 0, explication: "Dérivable en a ⇒ continue en a. Les autres sont fausses en général.", pourquoi: { 1: "Contre-exemple classique : x^{2}sin({{1/x}}) (prolongée par 0) est dérivable en 0, mais sa dérivée n'a pas de limite en 0.", 2: "x ↦ x^{2} a une dérivée nulle en 0." } },
        ] },
        { id: "de3", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 3), n = R(2, 5); return { enonce: `Avec la formule de Leibniz, calcule la dérivée n-ième de x ↦ xe^{${a}x} en 0, pour n = ${n}.`, reponse: `${n * a ** (n - 1)}`, explication: `(xe^{${a}x})^{(n)} = x × ${a}^{n}e^{${a}x} + n × 1 × ${a}^{n−1}e^{${a}x} (les autres termes contiennent x'' = 0). En 0 : n × ${a}^{n−1} = ${n} × ${a ** (n - 1)} = ${n * a ** (n - 1)}.` }; } },
      ],
    },
    {
      id: "rolle-taf",
      titre: "Rolle et accroissements finis",
      cartes: [
        [
          { t: "def", x: "Si f a un [r]extremum local[/r] en un point c **intérieur** à I (pas une borne) et si f est dérivable en c, alors f'(c) = 0." },
          { t: "expl", x: "Réciproque fausse : x ↦ x^{3} a une dérivée nulle en 0, sans extremum. Et à une borne, f' peut ne pas s'annuler : x ↦ x a son maximum en 1 sur [0 ; 1]." },
          { t: "def", x: "[r]Théorème de Rolle[/r] : si f est continue sur [a ; b], dérivable sur ]a ; b[, et f(a) = f(b), alors il existe c ∈ ]a ; b[ tel que f'(c) = 0." },
          { t: "def", x: "[r]Égalité des accroissements finis[/r] : si f est continue sur [a ; b] et dérivable sur ]a ; b[, il existe c ∈ ]a ; b[ tel que f(b) − f(a) = f'(c)(b − a)." },
          { t: "figure", svg: FIG_TAF, legende: "Il existe un point c où la tangente (verte) est parallèle à la corde (orange) : f'(c) = {{f(b) − f(a)|b − a}}." },
        ],
        [
          { t: "def", x: "[r]Inégalité des accroissements finis[/r] : si f est dérivable sur l'intervalle I et |f'(x)| ≤ k pour tout x ∈ I, alors |f(x) − f(y)| ≤ k|x − y| pour tous x, y ∈ I (f est k-lipschitzienne)." },
          { t: "formule", x: "|sin x − sin y| ≤ |x − y| car |cos| ≤ 1" },
          { t: "cases", items: ["f' ≥ 0 sur l'intervalle I ⇔ f croissante sur I", "f' = 0 sur l'intervalle I ⇔ f constante sur I", "f' > 0 sur I sauf en un nombre fini de points ⇒ f strictement croissante", "I doit être un intervalle : −{{1/x}} a une dérivée > 0 sur ℝ^{*} mais n'y est pas croissante"] },
          { t: "def", x: "[r]Théorème de la limite de la dérivée[/r] : si f est continue sur I, dérivable sur I ∖ {a}, et si f'(x) → ℓ ∈ ℝ quand x → a, alors f est dérivable en a et f'(a) = ℓ (f' est donc continue en a)." },
        ],
      ],
      minitest: [
        { id: "ta1", type: "calcul", niveau: "revision", gen: () => { const a = R(-4, 3), b = a + R(1, 5); return { enonce: `Pour f(x) = x^{2} sur [${a} ; ${b}], trouve le réel c donné par l'égalité des accroissements finis.`, reponse: frac(a + b, 2), explication: `{{f(b) − f(a)|b − a}} = {{${b * b} − ${a * a < 0 ? `(${a * a})` : a * a}|${b} − ${a < 0 ? `(${fr(a)})` : a}}} = ${a + b} et f'(c) = 2c. Donc 2c = ${fr(a + b)}, c = ${ff(a + b, 2)} : le milieu du segment.` }; } },
        { id: "ta2", type: "vf", niveau: "revision", variants: [
          { enonce: "Si f'(c) = 0, alors f a un extremum local en c.", reponse: false, explication: "Contre-exemple : x ↦ x^{3} en 0." },
          { enonce: "Si f est dérivable sur ℝ et |f'(x)| ≤ 3 pour tout x, alors |f(5) − f(1)| ≤ 12.", reponse: true, explication: "Inégalité des accroissements finis : |f(5) − f(1)| ≤ 3 × |5 − 1| = 12." },
          { enonce: "Si f' > 0 sur ℝ^{*}, alors f est croissante sur ℝ^{*}.", reponse: false, explication: "ℝ^{*} n'est pas un intervalle. Contre-exemple : f(x) = −{{1/x}}, avec f(−1) = 1 > f(1) = −1." },
        ] },
        { id: "ta3", type: "qcm", niveau: "revision", variants: [
          { enonce: "f(x) = |x| sur [−1 ; 1] : f(−1) = f(1), mais f' ne s'annule jamais. Quelle hypothèse du théorème de Rolle manque ?", options: ["La dérivabilité sur ]−1 ; 1[", "La continuité sur [−1 ; 1]", "L'égalité f(−1) = f(1)", "Aucune : le théorème de Rolle est faux"], correct: 0, explication: "|x| n'est pas dérivable en 0, qui est dans ]−1 ; 1[.", pourquoi: { 1: "|x| est continue partout.", 2: "|−1| = |1| = 1 : cette hypothèse est vérifiée.", 3: "Le théorème est vrai ; c'est une hypothèse qui n'est pas remplie." } },
          { enonce: "Que donne l'inégalité des accroissements finis pour f = sin ?", options: ["|sin x − sin y| ≤ |x − y|", "|sin x − sin y| ≤ |cos x − cos y|", "sin x − sin y = x − y", "|sin x| ≤ 1"], correct: 0, explication: "|sin'| = |cos| ≤ 1, donc sin est 1-lipschitzienne.", pourquoi: { 2: "C'est une égalité fausse : sin π − sin 0 = 0 ≠ π.", 3: "C'est vrai, mais ça ne vient pas des accroissements finis." } },
        ] },
      ],
    },
    {
      id: "convexite",
      titre: "Fonctions convexes",
      cartes: [
        [
          { t: "def", x: "f est [r]convexe[/r] sur l'intervalle I si, pour tous x, y ∈ I et tout λ ∈ [0 ; 1] : f(λx + (1 − λ)y) ≤ λf(x) + (1 − λ)f(y). f est concave si −f est convexe." },
          { t: "expl", x: "Géométriquement : la courbe est **sous ses cordes**. Le segment qui relie deux points de la courbe est au-dessus de la courbe entre ces deux points." },
          { t: "figure", svg: FIG_CONV, legende: "Pour une fonction convexe, le point de la corde (orange) est au-dessus du point de la courbe (bleu)." },
          { t: "def", x: "[r]Inégalité des pentes[/r] : f est convexe sur I si et seulement si, pour tout a ∈ I, la pente x ↦ {{f(x) − f(a)|x − a}} est croissante sur I ∖ {a}." },
          { t: "expl", x: "Généralisation (inégalité de Jensen) : si f est convexe, λ_{1}, …, λ_{n} ≥ 0 et Σ[i=1;n] λ_{i} = 1, alors f(Σ[i=1;n] λ_{i}x_{i}) ≤ Σ[i=1;n] λ_{i}f(x_{i})." },
        ],
        [
          { t: "def", x: "Si f est dérivable sur I : f convexe ⇔ f' croissante sur I. Si f est deux fois dérivable : f convexe ⇔ f'' ≥ 0 sur I." },
          { t: "def", x: "Une fonction convexe et dérivable est **au-dessus de ses tangentes** : f(x) ≥ f(a) + f'(a)(x − a) pour tous x, a ∈ I." },
          { t: "cases", items: ["e^{x} ≥ 1 + x pour tout x (exp convexe, tangente en 0)", "ln(1 + x) ≤ x pour tout x > −1 (concave, tangente en 0)", "{{2x/π}} ≤ sin x ≤ x sur [0 ; {{π/2}}] (sin concave)", "convexes : x^{2}, e^{x}, |x| ; concaves : ln, √"] },
          { t: "expl", x: "Méthode : pour démontrer une inégalité, on cherche une fonction convexe (ou concave) et on la compare à une corde ou à une tangente bien choisie." },
        ],
      ],
      minitest: [
        { id: "cx1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Lesquelles de ces fonctions sont convexes sur ℝ ?", options: ["x ↦ e^{x}", "x ↦ |x|", "x ↦ x^{3}", "x ↦ sin x"], correct: [0, 1], explication: "(e^{x})'' = e^{x} > 0 ; |x| est sous ses cordes (inégalité triangulaire). x^{3} et sin changent de concavité.", pourquoi: { 2: "(x^{3})'' = 6x est négatif pour x < 0.", 3: "sin'' = −sin change de signe." } },
          { enonce: "Lesquelles de ces fonctions sont concaves sur ]0 ; +∞[ ?", options: ["x ↦ ln x", "x ↦ √x", "x ↦ {{1/x}}", "x ↦ x^{2}"], correct: [0, 1], explication: "ln'' = −{{1/x^{2}}} < 0 et (√x)'' = −{{1|4x√x}} < 0.", pourquoi: { 2: "({{1/x}})'' = {{2/x^{3}}} > 0 sur ]0 ; +∞[ : elle est convexe.", 3: "(x^{2})'' = 2 > 0 : convexe." } },
        ] },
        { id: "cx2", type: "calcul", niveau: "revision", gen: () => { let a; do { a = R(-9, 9); } while (a === 0); return { enonce: `f(x) = x^{3} ${sg(a)}x^{2} est convexe sur un intervalle [c ; +∞[. Que vaut c ?`, reponse: frac(-a, 3), explication: `f''(x) = 6x ${sg(2 * a)}, qui est ≥ 0 ⇔ x ≥ ${ff(-a, 3)}. Donc c = ${ff(-a, 3)} (point d'inflexion).` }; } },
        { id: "cx3", type: "vf", niveau: "revision", variants: [
          { enonce: "Une fonction convexe et dérivable est au-dessus de ses tangentes.", reponse: true, explication: "C'est une propriété du cours : f(x) ≥ f(a) + f'(a)(x − a)." },
          { enonce: "Une fonction convexe sur ℝ est dérivable sur ℝ.", reponse: false, explication: "|x| est convexe mais pas dérivable en 0." },
          { enonce: "Si f'' ≥ 0 sur ℝ, alors f est convexe sur ℝ.", reponse: true, explication: "f'' ≥ 0 donne f' croissante, donc f convexe." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Prolongement et dérivabilité",
      enonce: [{ t: "texte", x: "Pour x ≠ 0, on pose f(x) = x sin({{1/x}}).\n1) Montre que f se prolonge par continuité en 0.\n2) Le prolongement est-il dérivable en 0 ?" }],
      corrige: [
        { t: "expl", x: "1) Pour x ≠ 0 : |f(x)| = |x| × |sin({{1/x}})| ≤ |x|. Par encadrement, f(x) → 0 quand x → 0. On pose f(0) = 0 : f est continue en 0." },
        { t: "expl", x: "2) Taux d'accroissement en 0 : {{f(x) − f(0)|x − 0}} = sin({{1/x}})." },
        { t: "expl", x: "Avec x_{n} = {{1|nπ}} → 0, le taux vaut sin(nπ) = 0. Avec y_{n} = {{1|{{π/2}} + 2nπ}} → 0, il vaut 1. Deux limites différentes : le taux n'a pas de limite." },
        { t: "formule", x: "f est continue en 0 mais pas dérivable en 0" },
        { t: "texte", x: "Vérification : f(0,001) ≈ 0,00083 est bien proche de 0, alors que sin({{1/x}}) continue d'osciller entre −1 et 1 quand x → 0." },
      ],
    },
    {
      titre: "Exercice 2 — TVI et dichotomie",
      enonce: [{ t: "texte", x: "Soit f(x) = x^{3} + x − 1.\n1) Montre que l'équation f(x) = 0 a une unique solution α dans ℝ, et que α ∈ ]0 ; 1[.\n2) Par dichotomie (4 étapes), donne un encadrement de α d'amplitude {{1/16}}." }],
      corrige: [
        { t: "expl", x: "1) f est continue et f'(x) = 3x^{2} + 1 > 0 : f est strictement croissante sur ℝ, avec des limites −∞ et +∞. Par le théorème de la bijection, f(x) = 0 a une unique solution α. Comme f(0) = −1 < 0 < 1 = f(1), α ∈ ]0 ; 1[." },
        { t: "expl", x: "2) À chaque étape, on calcule f au milieu et on garde la moitié où f change de signe." },
        { t: "cases", items: ["f(0,5) = −0,375 < 0 : α ∈ [0,5 ; 1]", "f(0,75) ≈ 0,172 > 0 : α ∈ [0,5 ; 0,75]", "f(0,625) ≈ −0,131 < 0 : α ∈ [0,625 ; 0,75]", "f(0,6875) ≈ 0,0125 > 0 : α ∈ [0,625 ; 0,6875]"] },
        { t: "formule", x: "0,625 ≤ α ≤ 0,6875" },
        { t: "texte", x: "Vérification : α ≈ 0,6823 (valeur obtenue numériquement), qui est bien dans l'intervalle trouvé." },
      ],
    },
    {
      titre: "Exercice 3 — Accroissements finis et série harmonique",
      enonce: [{ t: "texte", x: "1) Avec les accroissements finis, montre que pour tout entier n ≥ 1 : {{1|n + 1}} ≤ ln(n + 1) − ln n ≤ {{1/n}}.\n2) En déduire que H_{n} = Σ[k=1;n] {{1/k}} vérifie H_{n} ≥ ln(n + 1), puis la limite de (H_{n})." }],
      corrige: [
        { t: "expl", x: "1) ln est continue sur [n ; n + 1] et dérivable. Il existe c ∈ ]n ; n + 1[ tel que ln(n + 1) − ln n = ln'(c) × 1 = {{1/c}}." },
        { t: "expl", x: "Comme n < c < n + 1 : {{1|n + 1}} < {{1/c}} < {{1/n}}. D'où l'encadrement (même avec des inégalités strictes)." },
        { t: "expl", x: "2) Pour chaque k de 1 à n : {{1/k}} ≥ ln(k + 1) − ln k. On additionne : la somme de droite est télescopique." },
        { t: "formule", x: "H_{n} ≥ Σ[k=1;n] (ln(k + 1) − ln k) = ln(n + 1) − ln 1 = ln(n + 1)" },
        { t: "expl", x: "ln(n + 1) → +∞, donc par comparaison H_{n} → +∞." },
        { t: "texte", x: "Vérification : H_{10} ≈ 2,929 et ln 11 ≈ 2,398 ; H_{1000} ≈ 7,485 et ln 1001 ≈ 6,909. H_{n} grandit, mais très lentement." },
      ],
    },
    {
      titre: "Exercice 4 — Une inégalité par concavité",
      enonce: [{ t: "texte", x: "Montre que, pour tout x ∈ [0 ; {{π/2}}] : {{2x/π}} ≤ sin x ≤ x." }],
      corrige: [
        { t: "expl", x: "sin'' = −sin ≤ 0 sur [0 ; {{π/2}}] : sin est concave sur cet intervalle." },
        { t: "expl", x: "Inégalité de droite : une fonction concave est **sous** ses tangentes. La tangente en 0 est y = sin 0 + cos 0 × x = x, donc sin x ≤ x." },
        { t: "expl", x: "Inégalité de gauche : une fonction concave est **au-dessus** de ses cordes. La corde entre (0 ; 0) et ({{π/2}} ; 1) a pour équation y = {{2x/π}}, donc sin x ≥ {{2x/π}}." },
        { t: "figure", svg: FIG_SIN, legende: "La courbe de sin (orange) est entre la corde y = {{2x/π}} (verte) et la tangente y = x (bleue)." },
        { t: "texte", x: "Vérification en x = {{π/6}} ≈ 0,524 : {{2x/π}} = {{1/3}} ≈ 0,333 ≤ sin x = 0,5 ≤ 0,524." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles affirmations sont vraies ?", options: ["Une fonction dérivable en a est continue en a.", "Une fonction continue sur [0 ; 1] atteint son maximum.", "Une fonction continue en a est dérivable en a.", "Une fonction continue sur ]0 ; 1] est bornée."], correct: [0, 1], explication: "Dérivable ⇒ continue, et le théorème des bornes atteintes s'applique sur un segment.", pourquoi: { 2: "|x| est continue en 0 mais pas dérivable.", 3: "{{1/x}} est continue sur ]0 ; 1] mais pas majorée." } },
      { enonce: "Quelles affirmations sont vraies ?", options: ["Si f est continue et strictement croissante sur un intervalle I, f^{−1} est continue sur f(I).", "L'image d'un intervalle par une fonction continue est un intervalle.", "Si f'(c) = 0, f a un extremum local en c.", "Une fonction strictement croissante dérivable a une dérivée strictement positive."], correct: [0, 1], explication: "Théorème de la bijection et conséquence du TVI.", pourquoi: { 2: "x ↦ x^{3} en 0.", 3: "x ↦ x^{3} est strictement croissante mais sa dérivée s'annule en 0." } },
    ] },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { let a, b; do { a = R(-5, 5); b = R(-5, 5); } while (a === 0 || b === 0 || a === b || a + b === 0); return { enonce: `Calcule la limite de {{x^{2} ${sg(-(a + b))}x ${sg(a * b)}|x^{2} − ${a * a}}} quand x tend vers ${fr(a)}.`, reponse: frac(a - b, 2 * a), explication: `Forme {{0/0}}. Numérateur : (x ${sg(-a)})(x ${sg(-b)}) ; dénominateur : (x ${sg(-a)})(x ${sg(a)}). On simplifie : {{x ${sg(-b)}|x ${sg(a)}}} → {{${fr(a - b)}|${fr(2 * a)}}} = ${ff(a - b, 2 * a)}.` }; } },
    { id: "f3", type: "calcul", niveau: "comprehension", gen: () => { const [a, b] = pick([[1, 4], [1, 9], [2, 8], [4, 9], [3, 12], [2, 18], [1, 16], [4, 25]]); return { enonce: `On applique l'égalité des accroissements finis à f(x) = {{1/x}} sur [${a} ; ${b}]. Trouve le réel c.`, reponse: `${Math.sqrt(a * b)}`, explication: `{{f(b) − f(a)|b − a}} = {{{{1/${b}}} − {{1/${a}}}|${b - a}}} = −{{1|${a * b}}}, et f'(c) = −{{1/c^{2}}}. Donc c^{2} = ${a * b} et c = √${a * b} = ${Math.sqrt(a * b)} (c > 0) : c'est la moyenne géométrique de ${a} et ${b}.` }; } },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { if (Math.random() < 0.5) { const k = R(1, 9); return { enonce: `f(x) = ${k === 1 ? "" : k}x + e^{x} est une bijection de ℝ sur ℝ. Calcule (f^{−1})'(1).`, reponse: frac(1, k + 1), explication: `Il faut d'abord trouver f^{−1}(1) : f(0) = 0 + e^{0} = 1, donc f^{−1}(1) = 0. Puis f'(x) = ${k} + e^{x}, f'(0) = ${k + 1}, et (f^{−1})'(1) = {{1|${k + 1}}}.` }; } const k = R(1, 5), m = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), x0 = pick([-2, -1, 1, 2]); const y0 = x0 ** 3 + k * x0 + m; return { enonce: `f(x) = x^{3} + ${k === 1 ? "" : k}x ${sg(m)} est une bijection de ℝ sur ℝ. Calcule (f^{−1})'(${fr(y0)}).`, reponse: frac(1, 3 * x0 * x0 + k), explication: `On cherche x_{0} tel que f(x_{0}) = ${fr(y0)} : on teste les petits entiers, f(${fr(x0)}) = ${fr(y0)}. Puis f'(x) = 3x^{2} + ${k}, f'(${fr(x0)}) = ${3 * x0 * x0 + k}, et (f^{−1})'(${fr(y0)}) = {{1|${3 * x0 * x0 + k}}}.` }; } },
    { id: "f5", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles inégalités se déduisent directement d'un argument de convexité ou de concavité (tangente ou corde) ?", options: ["e^{x} ≥ 1 + x pour tout réel x", "ln x ≤ x − 1 pour tout x > 0", "e^{x} ≥ 1 + x^{2} pour tout réel x", "ln x ≥ x − 1 pour tout x > 0"], correct: [0, 1], explication: "exp est convexe (au-dessus de sa tangente en 0) ; ln est concave (sous sa tangente en 1 : y = x − 1).", pourquoi: { 2: "Fausse : en x = −1, e^{−1} ≈ 0,37 < 2.", 3: "Sens inversé : ln est concave, donc sous sa tangente." } },
      { enonce: "f est convexe sur ℝ. Quelles affirmations sont vraies ?", options: ["f(0) ≤ {{f(−1) + f(1)|2}}", "Si f est dérivable, f' est croissante.", "f est dérivable sur ℝ.", "f est minorée sur ℝ."], correct: [0, 1], explication: "Avec λ = {{1/2}}, x = −1, y = 1 dans la définition ; et la caractérisation des fonctions convexes dérivables.", pourquoi: { 2: "|x| est convexe et pas dérivable en 0.", 3: "x ↦ x (ou −x) est convexe et pas minorée." } },
    ] },
    { id: "f6", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Si f est continue sur [a ; b] et f(a)f(b) < 0, alors f s'annule exactement une fois sur ]a ; b[.", reponse: false, explication: "Le TVI donne au moins une solution, pas l'unicité. Exemple : sin sur [−1 ; 7] s'annule en 0, π et 2π." },
      { enonce: "Si f est dérivable sur ℝ, f(0) = 0 et f(1) = 3, alors il existe c ∈ ]0 ; 1[ tel que f'(c) = 3.", reponse: true, explication: "Égalité des accroissements finis : f'(c) = {{f(1) − f(0)|1 − 0}} = 3." },
      { enonce: "Une fonction continue sur un segment y est uniformément continue.", reponse: true, explication: "C'est le théorème de Heine (programme MPSI)." },
      { enonce: "x ↦ x^{2} est lipschitzienne sur ℝ.", reponse: false, explication: "(x + 1)^{2} − x^{2} = 2x + 1 n'est pas borné : aucune constante k ne convient sur ℝ (mais elle l'est sur tout segment)." },
    ] },
    { id: "f7", type: "qcm", niveau: "comprehension", gen: () => { const k = R(-5, 5); const sol = Math.abs(k) > 2 ? 1 : Math.abs(k) === 2 ? 2 : 3; return { enonce: `Combien de solutions réelles l'équation x^{3} − 3x = ${fr(k)} possède-t-elle ?`, options: ["1", "2", "3", "0"], correct: sol - 1, explication: `f(x) = x^{3} − 3x : f'(x) = 3(x − 1)(x + 1). f croît jusqu'à f(−1) = 2, décroît jusqu'à f(1) = −2, puis croît, avec des limites −∞ et +∞. ${sol === 3 ? `Comme −2 < ${fr(k)} < 2, le théorème de la bijection sur chacun des trois intervalles donne 3 solutions.` : sol === 2 ? `${fr(k)} est atteint en un extremum local (où la courbe touche la droite) et une fois sur l'autre branche : 2 solutions.` : `|${fr(k)}| > 2 : la valeur n'est atteinte que sur une seule branche strictement monotone, 1 solution.`}`, pourquoi: { 3: "Une fonction polynomiale de degré 3 tend vers −∞ et +∞ : par le TVI, elle prend toutes les valeurs." } }; } },
    { id: "f8", type: "calcul", niveau: "comprehension", gen: () => { const a = R(1, 9), b = R(1, 9); return { enonce: `Calcule la limite de {{sin(${a}x)|e^{${b}x} − 1}} quand x tend vers 0.`, reponse: frac(a, b), explication: `On écrit {{sin(${a}x)|e^{${b}x} − 1}} = {{sin(${a}x)|${a}x}} × {{${b}x|e^{${b}x} − 1}} × {{${a}/${b}}}. Les deux premiers facteurs tendent vers 1 : la limite vaut ${ff(a, b)}.` }; } },
  ],
  verifications: [
    "Chaque générateur tiré 500 fois et comparé par script à un calcul indépendant : limites évaluées numériquement près du point, racines de x^{3} + x = k par dichotomie, maximum sur le segment par balayage fin, nombre de solutions de x^{3} − 3x = k par changement de signe, c des accroissements finis vérifié par f'(c) = pente de la corde.",
    "Dérivées n-ièmes de xe^{ax} (formule de Leibniz) vérifiées par calcul symbolique (sympy).",
    "Valeurs numériques des corrigés recalculées par script : étapes de dichotomie pour x^{3} + x − 1 (α ≈ 0,6823), H_{10}, H_{1000}, ln 11, ln 1001, inégalités de l'exercice 4 testées sur 1000 points.",
    "Contre-exemple f(x) = 1 − 8x(1 − x) (vaut −1 en {{1/2}}) et monotonie de −{{1/x}} vérifiés.",
  ],
  imprecisions: [
    "Continuité uniforme et théorème de Heine : au programme de MPSI, signalés « (MPSI) » ; leur place exacte en PTSI est à confirmer.",
    "L'inégalité de Jensen discrète est donnée comme généralisation ; selon les programmes, elle peut être traitée plus tard ou en exercice.",
    "Les fonctions à valeurs complexes (dérivation de t ↦ e^{it}…) ne sont pas reprises ici.",
  ],
};
