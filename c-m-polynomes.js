// CPGE — m-polynomes. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a, b) => { let x = 0; while (!x) x = R(a, b); return x; };
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };
const fr = (x) => String(x).replace("-", "−").replace(".", ",");
const sg = (k) => (k < 0 ? `− ${-k}` : `+ ${k}`);
const ff = (p, q) => { const s = frac(p, q); if (!s.includes("/")) return fr(s); const [a, b] = s.split("/"); return `${a.startsWith("-") ? "−" : ""}{{${a.replace("-", "")}/${b}}}`; };
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const C = (n, k) => fact(n) / (fact(k) * fact(n - k));
const num = (id, niveau, gen) => ({ id, type: "calcul", niveau, gen });
const qcm = (id, niveau, variants) => ({ id, type: "qcm", niveau, variants });
const vf = (id, niveau, variants) => ({ id, type: "vf", niveau, variants });
const Q = (enonce, options, explication, pourquoi = {}) => ({ enonce, options, correct: 0, explication, pourquoi });
const V = (enonce, reponse, explication) => ({ enonce, reponse, explication });
const def = (x) => ({ t: "def", x });
const expl = (x) => ({ t: "expl", x });
const cases = (...items) => ({ t: "cases", items });
const texte = (x) => ({ t: "texte", x });
const intro = (x) => ({ t: "intro", x });
const LEG = [{ c: "r", x: "définition / formule à retenir" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "conditions et précisions" }];
const base = { module: "cpge", annee: 1, statut: "a_verifier", legende: LEG };

export default {
  ...base, id: "m-polynomes", matiere: "Maths", titre: "Polynômes et fractions rationnelles", filieres: ["MPSI", "PTSI"], etape: 7,
  prerequis: ["Nombres complexes"],
  intro: [
    intro("Les polynômes sont les fonctions les plus simples à calculer : on les retrouve dans les équations, les développements limités, l'algèbre linéaire et les fonctions de transfert en sciences de l'ingénieur."),
    { t: "liste", items: ["Manipuler degré, coefficients et division euclidienne", "Trouver racines et multiplicités", "Factoriser dans ℂ et dans ℝ", "Décomposer une fraction rationnelle en éléments simples"] },
  ],
  notions: [
    { id: "degre", titre: "Degré et division euclidienne", cartes: [[
      def("Un [r]polynôme[/r] à coefficients dans 𝕂 (ℝ ou ℂ) s'écrit P = Σ[k=0;n] a_{k}X^{k}. Si a_{n} ≠ 0, n est le [r]degré[/r] de P et a_{n} son coefficient dominant. Par convention, le polynôme nul a pour degré −∞."),
      cases("deg(PQ) = deg P + deg Q", "deg(P + Q) ≤ max(deg P, deg Q)", "deg P' = deg P − 1 si deg P ≥ 1"),
    ], [
      def("[r]Division euclidienne[/r] : pour B ≠ 0, il existe un unique couple (Q, R) tel que A = BQ + R avec deg R < deg B."),
      expl("Exemple : X³ + 1 divisé par X − 1. On obtient X³ + 1 = (X − 1)(X² + X + 1) + 2. Le reste vaut 2 = A(1) : le reste de la division par X − a est toujours A(a)."),
      expl("B [r]divise[/r] A quand le reste est nul."),
    ]], minitest: [
      num("d1", "revision", () => { const a = R(-3, 3), b = R(-5, 5), c = R(-5, 5); return { enonce: `Quel est le reste de la division de X³ ${sg(b)}X ${sg(c)} par X − (${fr(a)}) ?`, reponse: `${a ** 3 + b * a + c}`, explication: `Le reste de la division par X − a est A(a) = (${fr(a)})³ ${sg(b)} × (${fr(a)}) ${sg(c)} = ${fr(a ** 3 + b * a + c)}.` }; }),
      vf("d2", "revision", [
        V("deg(P + Q) = max(deg P, deg Q) pour tous polynômes P et Q.", false, "Les termes dominants peuvent s'annuler : (X² + X) + (−X²) = X, de degré 1."),
        V("deg(PQ) = deg P + deg Q.", true, "Le coefficient dominant de PQ est le produit des coefficients dominants, qui n'est pas nul."),
      ]),
    ] },
    { id: "racines", titre: "Racines et factorisation", cartes: [[
      def("a est [r]racine[/r] de P si P(a) = 0, ce qui équivaut à : X − a divise P."),
      def("a est racine de [r]multiplicité m[/r] si (X − a)^{m} divise P mais pas (X − a)^{m+1}. Cela équivaut à : P(a) = P'(a) = … = P^{(m−1)}(a) = 0 et P^{(m)}(a) ≠ 0."),
      expl("Un polynôme non nul de degré n a au plus n racines, comptées avec multiplicité. Donc un polynôme qui a une infinité de racines est nul."),
    ], [
      def("[r]Théorème de d'Alembert-Gauss[/r] : tout polynôme non constant à coefficients complexes a au moins une racine dans ℂ. Il se factorise donc en produit de facteurs de degré 1 dans ℂ."),
      def("Dans ℝ, les facteurs irréductibles sont les polynômes de degré 1 et ceux de degré 2 à discriminant strictement négatif."),
      expl("Exemple : X⁴ − 1 = (X − 1)(X + 1)(X² + 1) dans ℝ, et (X − 1)(X + 1)(X − i)(X + i) dans ℂ."),
      def("[r]Relations coefficients-racines[/r] pour aX² + bX + c : somme des racines = −{{b/a}}, produit = {{c/a}}. Pour un polynôme de degré n : somme des racines = −{{a_{n−1}/a_{n}}}."),
    ]], minitest: [
      num("r1", "revision", () => { const a = nz(-5, 5), b = nz(-5, 5), k = R(2, 4); return { enonce: `Quelle est la somme des racines de ${k}X² ${sg(-k * (a + b))}X ${sg(k * a * b)} ?`, reponse: `${a + b}`, explication: `Somme = −{{b/a}} = ${fr(a + b)} (les racines sont ${fr(a)} et ${fr(b)}).` }; }),
      qcm("r2", "revision", [
        Q("Quelle est la multiplicité de la racine 1 dans (X − 1)²(X + 1)(X² − 1) ?", ["3", "2", "1", "4"], "X² − 1 = (X − 1)(X + 1) apporte un facteur X − 1 de plus : (X − 1)³(X + 1)².", { 1: "Le facteur X² − 1 contient aussi X − 1.", 2: "Il y a trois facteurs X − 1.", 3: "Seuls trois facteurs X − 1 apparaissent." }),
        Q("Lequel est irréductible dans ℝ[X] ?", ["X² + X + 1", "X² − 2", "X² − 2X + 1", "X³ + 1"], "Son discriminant vaut 1 − 4 = −3 < 0.", { 1: "X² − 2 = (X − √2)(X + √2).", 2: "C'est (X − 1)².", 3: "Un polynôme réel de degré 3 a toujours une racine réelle." }),
      ]),
    ] },
    { id: "fractions", titre: "Fractions rationnelles", cartes: [[
      def("Une [r]fraction rationnelle[/r] est un quotient {{P/Q}} de polynômes avec Q ≠ 0. Ses [r]pôles[/r] sont les racines de Q (la fraction étant écrite sous forme irréductible)."),
      def("[r]Décomposition en éléments simples[/r] : si deg P < deg Q et si Q = (X − a)(X − b) avec a ≠ b, alors {{P/Q}} = {{α/X − a}} + {{β/X − b}}."),
      expl("Calcul de α : on multiplie par X − a puis on remplace X par a. Exemple : {{1/(X − 1)(X + 1)}} donne α = {{1/2}} et β = −{{1/2}}."),
      expl("Si deg P ≥ deg Q, on fait d'abord la division euclidienne pour isoler la **partie entière**. Pour un pôle double a, on ajoute {{β/(X − a)²}}."),
    ]], minitest: [
      num("f1", "revision", () => { const a = R(-4, 4), d = nz(-4, 4), b = a + d, k = R(1, 9); return { enonce: `On écrit {{${k}/(X − (${fr(a)}))(X − (${fr(b)}))}} = {{α/X − (${fr(a)})}} + {{β/X − (${fr(b)})}}. Calcule α.`, reponse: frac(k, a - b), explication: `α = {{${k}|${fr(a)} − (${fr(b)})}} = ${ff(k, a - b)}.` }; }),
      vf("f2", "revision", [
        V("{{X²/X² − 1}} a une partie entière égale à 1.", true, "X² = (X² − 1) × 1 + 1, donc la fraction vaut 1 + {{1/X² − 1}}."),
        V("Les pôles de {{X − 1/X² − 1}} sont 1 et −1.", false, "La fraction se simplifie en {{1/X + 1}} : son seul pôle est −1."),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Racine double", enonce: [texte("Soit P = X³ − 3X + 2.\n1) Vérifie que 1 est racine et donne sa multiplicité.\n2) Factorise P.")], corrige: [
      expl("1) P(1) = 1 − 3 + 2 = 0. P' = 3X² − 3 et P'(1) = 0. P'' = 6X et P''(1) = 6 ≠ 0 : la multiplicité est 2."),
      expl("2) P = (X − 1)²(X − c). La somme des racines vaut 0 (pas de terme en X²), donc 1 + 1 + c = 0 et c = −2 : P = (X − 1)²(X + 2)."),
    ] },
    { titre: "Exercice 2 · Factorisation réelle", enonce: [texte("Factorise X⁴ + 4 en produit de polynômes irréductibles de ℝ[X].")], corrige: [
      expl("On force un carré : X⁴ + 4 = (X² + 2)² − 4X² = (X² − 2X + 2)(X² + 2X + 2)."),
      expl("Les deux discriminants valent 4 − 8 = −4 < 0 : les facteurs sont irréductibles dans ℝ."),
    ] },
    { titre: "Exercice 3 · Éléments simples et somme", enonce: [texte("1) Décompose {{1/X(X + 1)}}.\n2) En déduire S_{n} = Σ[k=1;n] {{1/k(k + 1)}}.")], corrige: [
      expl("1) {{1/X(X + 1)}} = {{1/X}} − {{1/X + 1}}."),
      expl("2) La somme est télescopique : S_{n} = 1 − {{1/n + 1}} = {{n/n + 1}}, qui tend vers 1."),
    ] },
  ],
  testFinal: [
    num("t5", "comprehension", () => { const a = R(1, 5), b = R(1, 5); return { enonce: `Les racines de X² − ${a + b}X + ${a * b} sont r et s. Calcule r² + s².`, reponse: `${a * a + b * b}`, explication: `r² + s² = (r + s)² − 2rs = ${(a + b) ** 2} − ${2 * a * b} = ${a * a + b * b}.` }; }),
    num("t6", "comprehension", () => { const n = R(3, 30); return { enonce: `Calcule Σ[k=1;${n}] {{1/k(k + 1)}}.`, reponse: frac(n, n + 1), explication: `Avec {{1/k}} − {{1/k + 1}}, la somme est télescopique : 1 − {{1/${n + 1}}} = ${ff(n, n + 1)}.` }; }),
    num("t1", "comprehension", () => { const a = nz(-4, 4); return { enonce: `Pour quelle valeur de m le nombre ${fr(a)} est-il racine de X² + mX ${sg(a)} ?`, reponse: `${-(a + 1)}`, explication: `On écrit (${fr(a)})² + m × (${fr(a)}) ${sg(a)} = 0, puis on divise par ${fr(a)} : ${fr(a)} + m + 1 = 0, donc m = ${fr(-(a + 1))}.` }; }),
    num("t2", "comprehension", () => { const n = R(3, 9); return { enonce: `Quel est le reste constant de la division de X^{${2 * n}} + X^{${n}} + 1 par X + 1 ?`, reponse: `${1 + (-1) ** n + 1}`, explication: `Le reste est la valeur en −1 : (−1)^{${2 * n}} + (−1)^{${n}} + 1 = ${1 + (-1) ** n + 1}.` }; }),
    qcm("t3", "comprehension", [
      Q("Le reste de la division de A par (X − 1)(X − 2), avec A(1) = 3 et A(2) = 5, est :", ["2X + 1", "X + 2", "8", "3X + 5"], "Le reste est de degré < 2 : R = aX + b avec R(1) = 3 et R(2) = 5.", { 1: "R(1) vaudrait 3 mais R(2) vaudrait 4.", 2: "Un reste constant ne peut pas prendre deux valeurs différentes.", 3: "R(1) vaudrait 8." }),
      Q("P ∈ ℝ[X] a pour racine 1 + i. Que peut-on affirmer ?", ["X² − 2X + 2 divise P", "1 − i n'est pas racine", "P est de degré 2", "X² + 2 divise P"], "Les coefficients étant réels, le conjugué 1 − i est aussi racine : (X − 1 − i)(X − 1 + i) = X² − 2X + 2.", { 1: "Le conjugué d'une racine est racine.", 2: "P peut avoir d'autres racines.", 3: "X² + 2 s'annule en ±i√2, pas en 1 ± i." }),
    ]),
    vf("t4", "comprehension", [
      V("Un polynôme réel de degré impair a au moins une racine réelle.", true, "Ses limites en −∞ et +∞ sont de signes opposés (théorème des valeurs intermédiaires)."),
      V("Si P(a) = P'(a) = 0, alors a est racine de multiplicité exactement 2.", false, "La multiplicité est au moins 2 ; elle vaut 3 pour (X − a)³."),
      V("Un polynôme de degré 3 peut avoir 4 racines distinctes.", false, "Un polynôme non nul de degré n a au plus n racines."),
    ]),
  ],
  verifications: ["Factorisations et décompositions des exercices recalculées en plusieurs points par programme ; générateurs tirés 60 fois."],
  imprecisions: ["L'arithmétique des polynômes (PGCD, Bézout) et les polynômes de Lagrange ne sont pas traités ici : à compléter selon le cours."],
};
