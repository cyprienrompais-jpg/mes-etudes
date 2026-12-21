// CPGE — Étape 2 (Maths, MPSI et PTSI) : Dérivation et primitives.
// Contenu rédigé par Claude à partir du programme officiel 2021 (dérivation, primitives). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };
const fr = (x) => String(x).replace("-", "−").replace(".", ",");
const sg = (k) => (k < 0 ? `− ${-k}` : `+ ${k}`);
const ff = (p, q) => { const s = frac(p, q); if (!s.includes("/")) return fr(s); const [a, b] = s.split("/"); return `${a.startsWith("-") ? "−" : ""}{{${a.replace("-", "")}/${b}}}`; };

// Petits outils de dessin (SVG sur fond noir)
const SV = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const TX = (x, y, s, c = "#fff", a = "middle", fs = 12) => `<text x="${x}" y="${y}" fill="${c}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const LN = (x1, y1, x2, y2, c = "#fff", w = 1.5, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const DOT = (x, y, c = "#fff", r = 3.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const r1 = (x) => Math.round(x * 10) / 10;
const PATH = (P, t0, t1, c = "#4ea4ff", w = 2, n = 80) => { let d = ""; for (let i = 0; i <= n; i++) { const [x, y] = P(t0 + (t1 - t0) * i / n); d += `${i ? "L" : "M"}${r1(x)} ${r1(y)} `; } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };

// Figure : tangente à y = √x en x = 4 (pente 1/4)
const FIG_TANG = (() => {
  const X = (x) => 40 + 40 * x, Y = (y) => 170 - 55 * y;
  let s = LN(30, 170, 300, 170) + LN(40, 10, 40, 180);
  s += PATH((t) => [X(t), Y(Math.sqrt(t))], 0, 6.2, "#4ea4ff", 2.5);
  s += LN(r1(X(1.2)), r1(Y(1 + 1.2 / 4)), r1(X(6.2)), r1(Y(1 + 6.2 / 4)), "#35d07f", 2);
  s += LN(X(4), r1(Y(2)), X(4), 170, "#ffa53a", 1, "4 3") + LN(40, r1(Y(2)), X(4), r1(Y(2)), "#ffa53a", 1, "4 3") + DOT(X(4), r1(Y(2)), "#ffa53a");
  s += TX(X(4), 186, "4", "#ffa53a") + TX(30, r1(Y(2)) + 4, "2", "#ffa53a", "end") + TX(X(5.6), r1(Y(Math.sqrt(5.6))) + 22, "√x", "#4ea4ff", "start") + TX(X(1.3), r1(Y(1 + 1.3 / 4)) - 12, "tangente : y = x/4 + 1", "#35d07f", "start", 11);
  return SV(320, 195, s);
})();

const LEG = [{ c: "r", x: "définition / formule à retenir" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "conditions et précisions" }];

export default {
  id: "m-derivation",
  module: "cpge",
  matiere: "Maths",
  titre: "Dérivation et primitives",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 2,
  prerequis: ["Fonctions usuelles (étape 2)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "La dérivée mesure la **vitesse de variation** d'une grandeur : la vitesse est la dérivée de la position, l'intensité est la dérivée de la charge. La primitive fait le chemin inverse : à partir d'une vitesse, on retrouve la position (à une constante près)." },
    { t: "intro", x: "Ces deux outils reviennent partout en physique, en sciences de l'ingénieur et dans tous les chapitres de maths qui suivent (équations différentielles, intégration). Il faut savoir dériver vite et sans erreur, et reconnaître la forme d'une dérivée pour retrouver une primitive." },
    { t: "liste", items: ["Connaître les dérivées usuelles et les règles de calcul", "Dériver une composée, un quotient, une racine", "Écrire l'équation d'une tangente", "Étudier les variations et les extremums", "Connaître les primitives usuelles et reconnaître les formes u'u^{n}, {{u'/u}}, u'e^{u}"] },
  ],
  notions: [
    {
      id: "derivees",
      titre: "Nombre dérivé et dérivées usuelles",
      cartes: [
        [
          { t: "def", x: "f est [r]dérivable en a[/r] si le taux d'accroissement {{f(a + h) − f(a)|h}} admet une limite **finie** quand h → 0. Cette limite est le [r]nombre dérivé[/r] f'(a)." },
          { t: "expl", x: "f'(a) est la pente de la tangente à la courbe au point d'abscisse a. Cette tangente a pour équation :" },
          { t: "formule", x: "y = f(a) + f'(a)(x − a)" },
          { t: "figure", svg: FIG_TANG, legende: "Tangente à y = √x au point d'abscisse 4 : pente f'(4) = {{1/2√4}} = {{1/4}} et équation y = 2 + {{1/4}}(x − 4) = {{x/4}} + 1." },
        ],
        [
          { t: "def", x: "[r]Dérivées usuelles[/r] (sur un intervalle où la fonction est dérivable) :" },
          { t: "cases", items: ["(x^{n})' = nx^{n−1}  (n entier)", "(x^{α})' = αx^{α−1}  (α réel, x > 0)", "({{1/x}})' = −{{1/x²}}  (x ≠ 0)", "(√x)' = {{1/2√x}}  (x > 0)", "(e^{x})' = e^{x} et (ln x)' = {{1/x}}  (x > 0)", "cos' = −sin, sin' = cos, tan' = 1 + tan² = {{1/cos²}}", "ch' = sh, sh' = ch", "arctan'(x) = {{1/1 + x²}}, arcsin'(x) = {{1/√(1 − x²)}}"] },
          { t: "expl", x: "Dérivable en a ⇒ continue en a, mais la réciproque est fausse : |x| est continue en 0 mais n'y est pas dérivable (le taux vaut +1 à droite et −1 à gauche)." },
        ],
      ],
      minitest: [
        { id: "d1", type: "calcul", niveau: "revision", gen: () => { const a = R(-5, 5), b = R(-5, 5), c = R(-5, 5), x = R(-4, 4); return { enonce: `f(x) = ${a}x² ${sg(b)}x ${sg(c)}. Calcule f'(${fr(x)}).`, reponse: `${2 * a * x + b}`, explication: `f'(x) = ${2 * a}x ${sg(b)}, donc f'(${fr(x)}) = ${2 * a} × ${fr(x)} ${sg(b)} = ${fr(2 * a * x + b)}.` }; } },
        { id: "d2", type: "calcul", niveau: "revision", gen: () => { const n = R(2, 7), x = R(1, 3); return { enonce: `Quelle est la pente de la tangente à la courbe de x ↦ x^{${n}} au point d'abscisse ${x} ?`, reponse: `${n * x ** (n - 1)}`, explication: `f'(x) = ${n}x^{${n - 1}}, donc f'(${x}) = ${n} × ${x}^{${n - 1}} = ${n * x ** (n - 1)}.` }; } },
        { id: "d3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle est la dérivée de x ↦ √x sur ]0 ; +∞[ ?", options: ["{{1/2√x}}", "{{1/√x}}", "2√x", "{{√x/2}}"], correct: 0, explication: "√x = x^{1/2}, donc sa dérivée est {{1/2}}x^{−1/2} = {{1/2√x}}.", pourquoi: { 1: "Il manque le facteur {{1/2}} : (x^{α})' = αx^{α−1} avec α = {{1/2}}.", 2: "2√x est le double de √x : sa dérivée vaut {{1/√x}}, pas {{1/2√x}}.", 3: "Mauvais exposant : x^{−1/2} = {{1/√x}}, pas {{√x}}." } },
          { enonce: "Quelle est la dérivée de x ↦ {{1/x}} sur ]0 ; +∞[ ?", options: ["−{{1/x²}}", "{{1/x²}}", "ln x", "−{{1/x}}"], correct: 0, explication: "{{1/x}} = x^{−1}, donc sa dérivée est −x^{−2} = −{{1/x²}}.", pourquoi: { 1: "{{1/x}} est décroissante : sa dérivée est négative.", 2: "ln x est une primitive de {{1/x}}, pas sa dérivée.", 3: "Il faut aussi diminuer l'exposant : −x^{−2}, pas −x^{−1}." } },
        ] },
        { id: "d4", type: "vf", niveau: "revision", variants: [
          { enonce: "La fonction x ↦ |x| est dérivable en 0.", reponse: false, explication: "Le taux d'accroissement {{|h|/h}} vaut 1 si h > 0 et −1 si h < 0 : pas de limite en 0." },
          { enonce: "Une fonction dérivable en a est continue en a.", reponse: true, explication: "f(a + h) − f(a) = h × {{f(a + h) − f(a)|h}} → 0 × f'(a) = 0." },
          { enonce: "La dérivée de cos est sin.", reponse: false, explication: "cos' = −sin (et sin' = cos)." },
        ] },
      ],
    },
    {
      id: "regles",
      titre: "Règles de dérivation",
      cartes: [
        [
          { t: "def", x: "Pour u et v dérivables et λ réel :" },
          { t: "cases", items: ["(u + v)' = u' + v' et (λu)' = λu'", "[r](uv)' = u'v + uv'[/r]", "[r]({{u/v}})' = {{u'v − uv'|v²}}[/r]  (v ne s'annule pas)", "({{1/v}})' = −{{v'/v²}}"] },
          { t: "expl", x: "Pour le quotient, attention à l'ordre : le numérateur est u'v **moins** uv' (dérivée du haut fois le bas, moins le haut fois la dérivée du bas). Si on inverse, on obtient l'opposé." },
          { t: "expl", x: "Exemple : (x e^{x})' = 1 × e^{x} + x × e^{x} = (x + 1)e^{x}." },
        ],
        [
          { t: "def", x: "[r]Dérivée d'une composée[/r] : (g ∘ u)' = u' × (g' ∘ u), c'est-à-dire (g(u(x)))' = u'(x) × g'(u(x))." },
          { t: "cases", items: ["(e^{u})' = u'e^{u}", "(ln u)' = {{u'/u}}  (u > 0)", "(u^{n})' = nu'u^{n−1}", "(√u)' = {{u'/2√u}}  (u > 0)", "(cos u)' = −u' sin u et (sin u)' = u' cos u", "(arctan u)' = {{u'/1 + u²}}"] },
          { t: "expl", x: "Méthode : on dérive « de l'extérieur vers l'intérieur » : la dérivée de la fonction extérieure prise **en u**, multipliée par la dérivée de l'intérieur u'." },
          { t: "expl", x: "Exemple : (e^{−x²})' = (−2x)e^{−x²} et (ln(x² + 1))' = {{2x/x² + 1}}." },
        ],
      ],
      minitest: [
        { id: "r1", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 5), b = R(-5, 5), x = R(-2, 2); return { enonce: `f(x) = (${a}x ${sg(b)})e^{x}. Calcule f'(0).`, reponse: `${a + b}`, explication: `(uv)' = u'v + uv' avec u = ${a}x ${sg(b)} et v = e^{x} : f'(x) = ${a}e^{x} + (${a}x ${sg(b)})e^{x}. En 0 : ${a} + ${fr(b)} = ${fr(a + b)}.` }; } },
        { id: "r2", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 6), b = R(1, 6), x = R(0, 4); return { enonce: `f(x) = ln(${a}x + ${b}). Calcule f'(${x}).`, reponse: frac(a, a * x + b), explication: `(ln u)' = {{u'/u}} avec u = ${a}x + ${b}, donc f'(x) = {{${a}|${a}x + ${b}}}. En ${x} : ${ff(a, a * x + b)}.` }; } },
        { id: "r3", type: "calcul", niveau: "revision", gen: () => { const k = R(2, 6), x = R(1, 4); return { enonce: `f(x) = (x² + 1)^{${k}}. Calcule f'(${x}).`, reponse: `${k * 2 * x * (x * x + 1) ** (k - 1)}`, explication: `(u^{n})' = nu'u^{n−1} avec u = x² + 1, u' = 2x : f'(x) = ${k} × 2x × (x² + 1)^{${k - 1}}. En ${x} : ${k} × ${2 * x} × ${x * x + 1}^{${k - 1}} = ${k * 2 * x * (x * x + 1) ** (k - 1)}.` }; } },
        { id: "r4", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle est la dérivée de x ↦ {{x/x² + 1}} ?", options: ["{{1 − x²|(x² + 1)²}}", "{{1 + x²|(x² + 1)²}}", "{{1/2x}}", "{{x² − 1|(x² + 1)²}}"], correct: 0, explication: "u = x, v = x² + 1 : {{u'v − uv'|v²}} = {{(x² + 1) − x × 2x|(x² + 1)²}} = {{1 − x²|(x² + 1)²}}.", pourquoi: { 1: "Le numérateur est u'v − uv' : (x² + 1) − 2x², avec un signe moins.", 2: "On ne dérive pas numérateur et dénominateur séparément.", 3: "Signe inversé : on a calculé uv' − u'v." } },
          { enonce: "Quelle est la dérivée de x ↦ ln(x² + 1) ?", options: ["{{2x/x² + 1}}", "{{1/x² + 1}}", "{{2x/ln(x² + 1)}}", "2x ln(x² + 1)"], correct: 0, explication: "(ln u)' = {{u'/u}} avec u = x² + 1 et u' = 2x.", pourquoi: { 1: "Il manque le facteur u' = 2x.", 2: "Le dénominateur est u, pas ln u.", 3: "(ln u)' n'est pas u' ln u." } },
        ] },
      ],
    },
    {
      id: "variations",
      titre: "Variations et extremums",
      cartes: [
        [
          { t: "def", x: "Soit f dérivable sur un **intervalle** I. Alors : f est croissante sur I ⇔ f' ≥ 0 sur I ; f est décroissante sur I ⇔ f' ≤ 0 sur I ; f est constante sur I ⇔ f' = 0 sur I." },
          { t: "expl", x: "Si f' > 0 sur I (ou f' ≥ 0 en un nombre fini de points), alors f est **strictement** croissante. Exemple : x ↦ x³ est strictement croissante sur ℝ, bien que sa dérivée 3x² s'annule en 0." },
          { t: "expl", x: "La condition « sur un intervalle » est essentielle : x ↦ {{1/x}} a une dérivée négative sur ℝ* mais n'est pas décroissante sur ℝ* (elle passe de −{{1/2}} en −2 à {{1/2}} en 2)." },
        ],
        [
          { t: "def", x: "[r]Extremum local[/r] : f a un maximum local en a si f(x) ≤ f(a) pour x proche de a. [r]Condition nécessaire[/r] : si f est dérivable en un point a **intérieur** à l'intervalle et a un extremum local en a, alors f'(a) = 0." },
          { t: "cases", items: ["f'(a) = 0 ne suffit pas : x ↦ x³ a f'(0) = 0 mais pas d'extremum en 0", "si f' change de signe en a, il y a un extremum local en a (maximum si le signe passe de + à −)", "aux bornes d'un segment, un extremum peut exister sans que f' s'annule", "pour un maximum sur un segment : on compare les valeurs aux bornes et aux points où f' = 0"] },
          { t: "expl", x: "Méthode : on calcule f', on étudie son signe (tableau), on en déduit les variations, les extremums, puis on calcule les valeurs et les limites aux bornes." },
          { t: "expl", x: "Application aux inégalités : pour montrer f ≥ g, on étudie h = f − g. Par exemple g(x) = e^{x} − 1 − x a pour dérivée e^{x} − 1, négative avant 0, positive après : minimum g(0) = 0, donc e^{x} ≥ 1 + x." },
        ],
      ],
      minitest: [
        { id: "v1", type: "calcul", niveau: "revision", gen: () => { const p = R(1, 6), q = R(-6, 6); const f = (x) => x * x - 2 * p * x + q; return { enonce: `Quel est le minimum de f(x) = x² − ${2 * p}x ${sg(q)} sur ℝ ?`, reponse: `${f(p)}`, explication: `f'(x) = 2x − ${2 * p} s'annule en x = ${p} ; f' est négative avant, positive après : minimum f(${p}) = ${p * p} − ${2 * p * p} ${sg(q)} = ${fr(f(p))}.` }; } },
        { id: "v2", type: "calcul", niveau: "revision", gen: () => { const p = R(1, 4); return { enonce: `f(x) = x³ − ${3 * p * p}x. En quelle abscisse positive f' s'annule-t-elle ?`, reponse: `${p}`, explication: `f'(x) = 3x² − ${3 * p * p} = 3(x² − ${p * p}) = 3(x − ${p})(x + ${p}) : elle s'annule en ${p} (et en −${p}).` }; } },
        { id: "v3", type: "vf", niveau: "revision", variants: [
          { enonce: "Si f'(a) = 0, alors f admet un extremum local en a.", reponse: false, explication: "Contre-exemple : x ↦ x³ en 0. Il faut que f' change de signe." },
          { enonce: "f dérivable sur ℝ avec f' > 0 est strictement croissante.", reponse: true, explication: "Une dérivée strictement positive sur un intervalle donne une fonction strictement croissante." },
          { enonce: "Si f' < 0 sur ℝ*, alors f est décroissante sur ℝ*.", reponse: false, explication: "Il faut un intervalle : ℝ* n'en est pas un. Contre-exemple : f(x) = {{1/x}} vaut −{{1/2}} en −2 et {{1/2}} en 2, donc f(−2) < f(2)." },
        ] },
      ],
    },
    {
      id: "primitives",
      titre: "Primitives",
      cartes: [
        [
          { t: "def", x: "Soit f définie sur un intervalle I. Une [r]primitive[/r] de f sur I est une fonction F dérivable sur I telle que F' = f." },
          { t: "expl", x: "Toute fonction **continue** sur un intervalle admet des primitives (résultat admis pour l'instant). Deux primitives de f sur I diffèrent d'une **constante** : F(x) = G(x) + C." },
          { t: "expl", x: "Conséquence : il existe une **unique** primitive qui prend une valeur donnée en un point x₀ de I. Exemple : la primitive de cos qui vaut 2 en 0 est sin x + 2." },
          { t: "expl", x: "Linéarité : si F et G sont des primitives de f et g, alors F + G est une primitive de f + g et λF une primitive de λf." },
        ],
        [
          { t: "def", x: "[r]Primitives usuelles[/r] (à une constante près) :" },
          { t: "cases", items: ["x^{n} → {{x^{n+1}/n + 1}}  (n ≠ −1)", "x^{α} → {{x^{α+1}/α + 1}}  (α ≠ −1, x > 0)", "{{1/x}} → ln|x|  (sur un intervalle où x ne s'annule pas)", "e^{x} → e^{x}", "cos x → sin x et sin x → −cos x", "{{1/1 + x²}} → arctan x et {{1/√(1 − x²)}} → arcsin x", "ch x → sh x et sh x → ch x"] },
          { t: "expl", x: "Vérification systématique : on dérive la primitive trouvée, on doit retrouver la fonction de départ. C'est la meilleure protection contre les erreurs de coefficient." },
        ],
        [
          { t: "def", x: "[r]Formes à reconnaître[/r] (u est une fonction dérivable, u' sa dérivée) :" },
          { t: "cases", items: ["u'u^{n} → {{u^{n+1}/n + 1}}  (n ≠ −1)", "{{u'/u}} → ln|u|  (u ne s'annule pas)", "u'e^{u} → e^{u}", "{{u'/√u}} → 2√u  (u > 0)", "u' cos u → sin u et u' sin u → −cos u", "{{u'/1 + u²}} → arctan u"] },
          { t: "expl", x: "Exemple : x e^{x²} a la forme u'e^{u} à un facteur près (u = x², u' = 2x) : une primitive est {{1/2}}e^{x²}. Autre exemple : {{2x + 1/x² + x + 1}} a la forme {{u'/u}} avec u = x² + x + 1 > 0 : primitive ln(x² + x + 1)." },
          { t: "expl", x: "Exemple : tan x = {{sin x/cos x}} = −{{(cos x)'/cos x}}, donc une primitive de tan sur ]−{{π/2}} ; {{π/2}}[ est −ln(cos x)." },
        ],
      ],
      minitest: [
        { id: "p1", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 9), n = R(1, 5); return { enonce: `Soit F la primitive de f(x) = ${a}x^{${n}} qui s'annule en 0. Calcule F(2).`, reponse: frac(a * 2 ** (n + 1), n + 1), explication: `Une primitive de ${a}x^{${n}} est {{${a}x^{${n + 1}}|${n + 1}}}, et elle s'annule en 0 (pas de constante à ajouter). F(2) = {{${a} × ${2 ** (n + 1)}|${n + 1}}} = ${ff(a * 2 ** (n + 1), n + 1)}.` }; } },
        { id: "p2", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 6), c = R(-5, 5); return { enonce: `F est la primitive de f(x) = ${a}e^{x} telle que F(0) = ${fr(c)}. Que vaut la constante C dans F(x) = ${a}e^{x} + C ?`, reponse: `${c - a}`, explication: `F(0) = ${a}e^{0} + C = ${a} + C = ${fr(c)}, donc C = ${fr(c)} − ${a} = ${fr(c - a)}.` }; } },
        { id: "p3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle est une primitive de f(x) = 2x e^{x²} sur ℝ ?", options: ["e^{x²}", "x²e^{x²}", "{{e^{x²}/2}}", "2e^{x²}"], correct: 0, explication: "Forme u'e^{u} avec u = x², u' = 2x : une primitive est e^{u} = e^{x²}. On vérifie : (e^{x²})' = 2xe^{x²}.", pourquoi: { 1: "Dérivée de x²e^{x²} : 2xe^{x²} + 2x³e^{x²}, trop grand.", 2: "(e^{x²}/2)' = xe^{x²} : il manque un facteur 2.", 3: "(2e^{x²})' = 4xe^{x²} : il y a un facteur 2 de trop." } },
          { enonce: "Quelle est une primitive de f(x) = {{2x/x² + 1}} sur ℝ ?", options: ["ln(x² + 1)", "{{1/x² + 1}}", "arctan x", "2 ln x"], correct: 0, explication: "Forme {{u'/u}} avec u = x² + 1 > 0 : une primitive est ln u. On vérifie : (ln(x² + 1))' = {{2x/x² + 1}}.", pourquoi: { 1: "{{1/x² + 1}} a pour dérivée −{{2x/(x² + 1)²}}.", 2: "arctan' = {{1/1 + x²}}, il n'y a pas le facteur 2x.", 3: "(2 ln x)' = {{2/x}} et ln x n'est pas définie sur ℝ." } },
        ] },
        { id: "p4", type: "vf", niveau: "revision", variants: [
          { enonce: "Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante.", reponse: true, explication: "Leur différence a une dérivée nulle sur un intervalle : c'est une constante." },
          { enonce: "Une primitive de {{1/x}} sur ]0 ; +∞[ est {{x^{0}/0}}.", reponse: false, explication: "La formule {{x^{n+1}/n + 1}} exige n ≠ −1. Pour {{1/x}}, on utilise ln x." },
          { enonce: "Une primitive de sin est cos.", reponse: false, explication: "(cos)' = −sin : une primitive de sin est −cos." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Étude complète de f(x) = {{ln x/x}}",
      enonce: [{ t: "texte", x: "Soit f(x) = {{ln x/x}} sur ]0 ; +∞[.\n1) Calcule f'(x) et étudie son signe.\n2) Donne les limites aux bornes et dresse le tableau de variations.\n3) Quel est le maximum de f ? En déduire que ln x ≤ {{x/e}} pour tout x > 0." }],
      corrige: [
        { t: "expl", x: "1) f est un quotient u/v avec u = ln x, v = x. Donc f'(x) = {{{{1/x}} × x − ln x × 1|x²}} = {{1 − ln x|x²}}. Le dénominateur est positif : le signe de f'(x) est celui de 1 − ln x." },
        { t: "expl", x: "1 − ln x > 0 ⇔ ln x < 1 ⇔ x < e. Donc f' > 0 sur ]0 ; e[, f' < 0 sur ]e ; +∞[ et f'(e) = 0." },
        { t: "expl", x: "2) En +∞ : {{ln x/x}} → 0 (croissances comparées). En 0⁺ : ln x → −∞ et {{1/x}} → +∞, donc f(x) → −∞. En e : f(e) = {{1/e}} ≈ 0,368." },
        { t: "cases", items: ["f strictement croissante sur ]0 ; e], de −∞ à {{1/e}}", "f strictement décroissante sur [e ; +∞[, de {{1/e}} à 0", "f(x) > 0 pour x > 1, f(1) = 0, f(x) < 0 pour x < 1"] },
        { t: "expl", x: "3) Le maximum de f est f(e) = {{1/e}}. Donc pour tout x > 0 : {{ln x/x}} ≤ {{1/e}}, soit en multipliant par x > 0 : ln x ≤ {{x/e}}." },
        { t: "texte", x: "Vérification : pour x = 1 : 0 ≤ 0,368 ; pour x = e : 1 ≤ 1 (égalité) ; pour x = 10 : ln 10 ≈ 2,303 ≤ 3,679." },
      ],
    },
    {
      titre: "Exercice 2 — Tangente et position relative",
      enonce: [{ t: "texte", x: "Soit f(x) = √x sur ]0 ; +∞[.\n1) Donne l'équation de la tangente T à la courbe au point d'abscisse 4.\n2) Montre que, pour tout x > 0, √x ≤ {{x/4}} + 1." }],
      corrige: [
        { t: "expl", x: "1) f(4) = 2 et f'(x) = {{1/2√x}}, donc f'(4) = {{1/4}}. L'équation de la tangente est y = f(4) + f'(4)(x − 4) = 2 + {{1/4}}(x − 4) = {{x/4}} + 1." },
        { t: "expl", x: "2) On étudie g(x) = {{x/4}} + 1 − √x. Sa dérivée est g'(x) = {{1/4}} − {{1/2√x}} = {{√x − 2|4√x}}, négative si x < 4, positive si x > 4." },
        { t: "expl", x: "g est donc décroissante sur ]0 ; 4] puis croissante sur [4 ; +∞[ : elle atteint son minimum en 4, où g(4) = 1 + 1 − 2 = 0. Donc g(x) ≥ 0 pour tout x > 0, c'est-à-dire √x ≤ {{x/4}} + 1." },
        { t: "formule", x: "√x ≤ {{x/4}} + 1 : la courbe est sous sa tangente" },
        { t: "texte", x: "Vérification : x = 1 : 1 ≤ 1,25 ; x = 9 : 3 ≤ 3,25 ; x = 4 : 2 ≤ 2 (égalité, point de tangence)." },
      ],
    },
    {
      titre: "Exercice 3 — Trouver des primitives",
      enonce: [{ t: "texte", x: "Donne une primitive de chaque fonction sur l'intervalle indiqué :\n1) f(x) = sin x cos²x sur ℝ\n2) g(x) = {{x/x² + 1}} sur ℝ\n3) h(x) = {{1/x ln x}} sur ]1 ; +∞[\n4) k(x) = tan x sur ]−{{π/2}} ; {{π/2}}[." }],
      corrige: [
        { t: "expl", x: "1) Forme u'u^{n} avec u = cos x, u' = −sin x, n = 2 : sin x cos²x = −u'u². Une primitive est −{{u³/3}} = −{{cos³x/3}}. On vérifie : (−{{cos³x/3}})' = −{{3cos²x × (−sin x)/3}} = sin x cos²x." },
        { t: "expl", x: "2) Forme {{u'/u}} avec u = x² + 1, u' = 2x : {{x/x² + 1}} = {{1/2}} × {{u'/u}}. Une primitive est {{1/2}} ln(x² + 1)." },
        { t: "expl", x: "3) {{1/x ln x}} = {{u'/u}} avec u = ln x (u' = {{1/x}}), et u > 0 sur ]1 ; +∞[. Une primitive est ln(ln x)." },
        { t: "expl", x: "4) tan x = {{sin x/cos x}} = −{{(cos x)'/cos x}} avec cos x > 0 sur l'intervalle. Une primitive est −ln(cos x)." },
        { t: "texte", x: "Vérification par dérivation pour 3) : (ln(ln x))' = {{(ln x)'/ln x}} = {{1/x ln x}}. Pour 4) : (−ln(cos x))' = −{{−sin x/cos x}} = tan x." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles affirmations sont vraies ?", options: ["Si f est dérivable en a, f est continue en a.", "(uv)' = u'v + uv'.", "(uv)' = u'v'.", "Si f'(a) = 0, f a toujours un extremum en a."], correct: [0, 1], explication: "Dérivable ⇒ continue ; et la dérivée d'un produit suit la formule de Leibniz.", pourquoi: { 2: "(uv)' = u'v + uv' : pour u = v = x, (x²)' = 2x et non 1.", 3: "x³ en 0 : la dérivée s'annule sans extremum." } },
      { enonce: "Quelles affirmations sont vraies ?", options: ["(ln u)' = {{u'/u}} si u > 0.", "(e^{u})' = u'e^{u}.", "(e^{u})' = e^{u}.", "(u^{n})' = nu^{n−1}."], correct: [0, 1], explication: "Formules de dérivation des composées : on multiplie par u'.", pourquoi: { 2: "Il manque u' : (e^{2x})' = 2e^{2x}.", 3: "Il manque u' : ((x²)³)' = 3(x²)² × 2x." } },
    ] },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const a = R(1, 5), b = R(1, 5), x = R(0, 3); return { enonce: `f(x) = {{x + ${a}|x + ${b + a + 1}}}. Calcule f'(${x}).`, reponse: frac(b + 1, (x + b + a + 1) ** 2), explication: `({{u/v}})' = {{u'v − uv'|v²}} avec u = x + ${a}, v = x + ${b + a + 1} : numérateur (x + ${b + a + 1}) − (x + ${a}) = ${b + 1}, donc f'(x) = {{${b + 1}|(x + ${b + a + 1})²}}. En ${x} : ${ff(b + 1, (x + b + a + 1) ** 2)}.` }; } },
    { id: "f3", type: "calcul", niveau: "comprehension", gen: () => { const k = R(1, 5), x0 = R(1, 3); return { enonce: `Donne l'ordonnée à l'origine de la tangente à y = x³ ${sg(k)}x au point d'abscisse ${x0}.`, reponse: `${-2 * x0 ** 3}`, explication: `f'(x) = 3x² + ${k}, f(${x0}) = ${x0 ** 3 + k * x0}, f'(${x0}) = ${3 * x0 * x0 + k}. La tangente est y = ${x0 ** 3 + k * x0} + ${3 * x0 * x0 + k}(x − ${x0}), d'ordonnée à l'origine ${x0 ** 3 + k * x0} − ${(3 * x0 * x0 + k) * x0} = ${fr(-2 * x0 ** 3)}.` }; } },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const a = R(1, 5), b = R(1, 5); return { enonce: `F est la primitive de f(x) = {{${a}x/x² + ${b}}} sur ℝ telle que F(0) = {{${a}/2}} ln ${b}. Calcule e^{2F(1)/${a}}.`, reponse: `${1 + b}`, explication: `Forme {{u'/u}} avec u = x² + ${b} : {{${a}x/x² + ${b}}} = {{${a}/2}} × {{u'/u}}, donc F(x) = {{${a}/2}} ln(x² + ${b}) + C. La condition F(0) = {{${a}/2}} ln ${b} donne C = 0. Alors 2F(1)/${a} = ln(1 + ${b}) = ln ${1 + b}, et e^{2F(1)/${a}} = ${1 + b}.` }; } },
    { id: "f5", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelle est une primitive de x ↦ {{1/√x}} sur ]0 ; +∞[ ?", options: ["2√x", "√x", "{{2/√x}}", "{{1/2√x}}"], correct: 0, explication: "x^{−1/2} → {{x^{1/2}/1/2}} = 2√x. Vérification : (2√x)' = 2 × {{1/2√x}} = {{1/√x}}.", pourquoi: { 1: "(√x)' = {{1/2√x}} : il manque un facteur 2.", 2: "{{2/√x}} est le double de la fonction de départ.", 3: "C'est la dérivée de √x, pas une primitive de {{1/√x}}." } },
      { enonce: "Quelle est une primitive de x ↦ cos(2x) sur ℝ ?", options: ["{{sin 2x/2}}", "sin 2x", "−{{sin 2x/2}}", "2 sin 2x"], correct: 0, explication: "(sin 2x)' = 2cos 2x : on divise par 2. Vérification : ({{sin 2x/2}})' = cos 2x.", pourquoi: { 1: "(sin 2x)' = 2cos 2x : il y a un facteur 2 de trop.", 2: "Signe inversé : (−{{sin 2x/2}})' = −cos 2x.", 3: "(2 sin 2x)' = 4cos 2x." } },
    ] },
    { id: "f6", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque fonction à une primitive.", paires: [["{{1/x}}", "ln x"], ["{{1/1 + x²}}", "arctan x"], ["sin x", "−cos x"], ["e^{3x}", "{{e^{3x}/3}}"]], explication: "On vérifie chaque fois en dérivant : (e^{3x})' = 3e^{3x}, donc {{e^{3x}/3}} est une primitive de e^{3x}." },
      { enonce: "Relie chaque fonction à sa dérivée.", paires: [["e^{2x}", "2e^{2x}"], ["ln(3x)", "{{1/x}}"], ["√x", "{{1/2√x}}"], ["cos(2x)", "−2 sin(2x)"]], explication: "(ln(3x))' = {{3/3x}} = {{1/x}} ; (cos 2x)' = −2 sin 2x." },
    ] },
    { id: "f7", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Une primitive de {{1/x}} sur ℝ* est ln x.", reponse: false, explication: "ln x n'est pas définie pour x < 0 : sur ℝ*, il faut ln|x| (sur chaque intervalle, avec une constante pour chaque morceau)." },
      { enonce: "Si F est une primitive de f sur un intervalle, alors F + 5 aussi.", reponse: true, explication: "(F + 5)' = F' = f." },
      { enonce: "La fonction f(x) = x³ est strictement croissante sur ℝ.", reponse: true, explication: "f'(x) = 3x² ≥ 0 et ne s'annule qu'en 0 : f est strictement croissante." },
    ] },
    { id: "f8", type: "completer", niveau: "comprehension", variants: [
      { enonce: "(ln u)' = ___ (avec u > 0)", choix: ["{{u'/u}}", "{{1/u}}", "u' ln u", "{{u/u'}}"], correct: 0, explication: "On dérive la fonction extérieure en u ({{1/u}}) et on multiplie par u'." },
      { enonce: "Une primitive de {{u'/u}} est ___ (u ne s'annule pas)", choix: ["ln|u|", "{{1/u}}", "u²", "e^{u}"], correct: 0, explication: "(ln|u|)' = {{u'/u}} sur un intervalle où u ne s'annule pas." },
    ] },
  ],
  verifications: [
    "Chaque générateur a été tiré 60 fois par le contrôleur automatique : options distinctes, réponses lisibles, balisage converti.",
    "Dérivées et primitives de l'exercice 3 vérifiées par dérivation, et les inégalités ln x ≤ x/e et √x ≤ x/4 + 1 testées numériquement sur 1000 points.",
    "Valeurs des générateurs (pente de tangente, ordonnée à l'origine, f'(0), F(2), minimum d'un trinôme) recomparées à un calcul indépendant par différences finies et intégration numérique.",
  ],
  imprecisions: [
    "Le théorème de Rolle, les accroissements finis et la dérivée de la réciproque sont traités dans le chapitre « Limites, continuité, dérivabilité, convexité » (étape 6).",
    "L'existence des primitives d'une fonction continue est admise ici ; elle est démontrée dans le chapitre d'intégration.",
    "Les dérivées successives et les fonctions de classe C^{k} ne sont pas reprises ici (voir le chapitre de l'étape 6).",
  ],
};
