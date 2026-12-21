// CPGE — Étape 2 (Maths, MPSI et PTSI) : Fonctions usuelles.
// Contenu rédigé par Claude à partir du programme officiel 2021 (fonctions usuelles). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };
const fr = (x) => String(x).replace("-", "−").replace(".", ",");
const sg = (k) => (k < 0 ? `− ${-k}` : `+ ${k}`);
// Fraction empilée (charte) : ff(3, 4) → « {{3/4}} »
const ff = (p, q) => { const s = frac(p, q); if (!s.includes("/")) return fr(s); const [a, b] = s.split("/"); return `${a.startsWith("-") ? "−" : ""}{{${a.replace("-", "")}/${b}}}`; };
// Multiple de π : dpi(p, q) → p/q × π, avec fraction empilée
const dpi = (p, q) => { const g = gcd(p, q) || 1; p /= g; q /= g; if (p === 0) return "0"; const s = p < 0 ? "−" : ""; const a = Math.abs(p); const num = a === 1 ? "" : String(a); return q === 1 ? `${s}${num}π` : `${s}{{${num}π|${q}}}`; };

// Petits outils de dessin (SVG sur fond noir)
const SV = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const TX = (x, y, s, c = "#fff", a = "middle", fs = 12) => `<text x="${x}" y="${y}" fill="${c}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const LN = (x1, y1, x2, y2, c = "#fff", w = 1.5, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const r1 = (x) => Math.round(x * 10) / 10;
const PATH = (P, t0, t1, c = "#4ea4ff", w = 2, n = 80) => { let d = ""; for (let i = 0; i <= n; i++) { const [x, y] = P(t0 + (t1 - t0) * i / n); d += `${i ? "L" : "M"}${r1(x)} ${r1(y)} `; } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };

// Figure : arctan et ses deux asymptotes horizontales
const FIG_ARCTAN = (() => {
  const X = (x) => 160 + 24 * x, Y = (y) => 100 - 50 * y;
  let s = LN(10, 100, 310, 100) + LN(160, 10, 160, 190);
  s += LN(10, r1(Y(Math.PI / 2)), 310, r1(Y(Math.PI / 2)), "#ffa53a", 1, "5 4") + LN(10, r1(Y(-Math.PI / 2)), 310, r1(Y(-Math.PI / 2)), "#ffa53a", 1, "5 4");
  s += PATH((t) => [X(t), Y(Math.atan(t))], -6.2, 6.2, "#4ea4ff", 2.5, 120);
  s += TX(308, r1(Y(Math.PI / 2)) - 5, "π/2", "#ffa53a", "end", 11) + TX(308, r1(Y(-Math.PI / 2)) + 15, "−π/2", "#ffa53a", "end", 11) + TX(236, 62, "arctan", "#4ea4ff", "start", 12);
  return SV(320, 200, s);
})();

// Figure : ch, sh et exp(x)/2
const FIG_HYP = (() => {
  const X = (x) => 160 + 55 * x, Y = (y) => 170 - 28 * y;
  let s = LN(10, 170, 310, 170) + LN(160, 10, 160, 190);
  s += PATH((t) => [X(t), Y(Math.exp(t) / 2)], -2.7, 1.9, "#ffffff", 1.2, 80).replace('stroke-width="1.2"', 'stroke-width="1.2" stroke-dasharray="4 4"');
  s += PATH((t) => [X(t), Y(Math.cosh(t))], -2.7, 1.9, "#35d07f", 2.5, 80);
  s += PATH((t) => [X(t), Y(Math.sinh(t))], -2.7, 1.9, "#ff8a3a", 2.5, 80);
  s += TX(262, 28, "ch", "#35d07f", "start") + TX(262, 140, "sh", "#ff8a3a", "start") + TX(300, 78, "e^x/2", "#fff", "end", 11);
  return SV(320, 200, s);
})();

const LEG = [{ c: "r", x: "définition / formule à retenir" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "valeurs et domaines (précisions)" }];

// Arcsin(sin(nπ/6)) : valeur principale en sixièmes de π
const asin6 = (n) => Math.round(Math.asin(Math.sin(n * Math.PI / 6)) * 6 / Math.PI);
const acos6 = (n) => Math.round(Math.acos(Math.cos(n * Math.PI / 6)) * 6 / Math.PI);
const opts6 = (good, others) => { const o = [dpi(good, 6)]; for (const k of others) { const s = dpi(k, 6); if (!o.includes(s)) o.push(s); } let k = -6; while (o.length < 4) { const s = dpi(k++, 6); if (!o.includes(s)) o.push(s); } return o.slice(0, 4); };

export default {
  id: "m-fonctions",
  module: "cpge",
  matiere: "Maths",
  titre: "Fonctions usuelles",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 2,
  prerequis: ["Inégalités et valeur absolue (étape 1)", "Trigonométrie (étape 1)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Toutes les sciences de l'ingénieur s'écrivent avec un petit nombre de fonctions : exponentielle et logarithme (croissances, décharges, décibels), fonctions circulaires et leurs réciproques (angles, oscillations), fonctions hyperboliques (câbles, ondes). Ce chapitre fixe leurs propriétés : on devra les connaître sans hésiter." },
    { t: "intro", x: "Retenir une fonction, c'est connaître son **domaine**, sa **parité**, ses **variations**, ses **limites** et quelques **valeurs** remarquables. C'est ce qui permet de tracer son graphe de tête et de résoudre des équations sans calculatrice." },
    { t: "liste", items: ["Étudier la parité et la périodicité, et transformer un graphe", "Manipuler exp, ln et les puissances a^{b}", "Utiliser les croissances comparées", "Connaître ch, sh, th et leurs formules", "Utiliser arcsin, arccos, arctan : domaines, valeurs, pièges"] },
  ],
  notions: [
    {
      id: "generalites",
      titre: "Parité, périodicité, transformations",
      cartes: [
        [
          { t: "def", x: "Soit f définie sur un ensemble D **symétrique par rapport à 0**. f est [r]paire[/r] si f(−x) = f(x) pour tout x ∈ D ; f est [r]impaire[/r] si f(−x) = −f(x) pour tout x ∈ D." },
          { t: "cases", items: ["f paire : le graphe est symétrique par rapport à l'axe des ordonnées (exemples : cos, x², |x|, ch)", "f impaire : le graphe est symétrique par rapport à l'origine (exemples : sin, x³, arctan, sh)", "f impaire définie en 0 : f(0) = 0", "ln et √ ne sont ni paires ni impaires : leur domaine n'est pas symétrique"] },
          { t: "expl", x: "Intérêt : on étudie f sur [0 ; +∞[ seulement, puis on complète le graphe par symétrie." },
          { t: "def", x: "f est [r]T-périodique[/r] (T > 0) si f(x + T) = f(x) pour tout x. On l'étudie sur un intervalle de longueur T. Exemples : cos et sin sont 2π-périodiques, tan est π-périodique." },
        ],
        [
          { t: "def", x: "[r]Transformations du graphe[/r] de f (a et k sont des réels, k > 0) :" },
          { t: "cases", items: ["x ↦ f(x) + a : translation verticale de a (vers le haut si a > 0)", "x ↦ f(x − a) : translation horizontale de a (vers la droite si a > 0)", "x ↦ −f(x) : symétrie par rapport à l'axe des abscisses", "x ↦ f(−x) : symétrie par rapport à l'axe des ordonnées", "x ↦ f(kx) : le graphe est comprimé horizontalement d'un facteur k"] },
          { t: "expl", x: "Piège classique : f(x − a) décale vers la **droite** (et non la gauche). Test : le point (0 ; f(0)) devient (a ; f(0)), car f(a − a) = f(0)." },
          { t: "def", x: "f est [r]croissante[/r] sur I si x ≤ y ⇒ f(x) ≤ f(y) ; [r]strictement croissante[/r] si x < y ⇒ f(x) < f(y). Même idée pour décroissante. Une fonction monotone garde le même sens de variation sur tout l'intervalle." },
        ],
      ],
      minitest: [
        { id: "g1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle fonction est impaire ?", options: ["x ↦ x³ − x", "x ↦ x² + 1", "x ↦ |x|", "x ↦ cos x"], correct: 0, explication: "(−x)³ − (−x) = −x³ + x = −(x³ − x) : f(−x) = −f(x).", pourquoi: { 1: "(−x)² + 1 = x² + 1 : elle est paire.", 2: "|−x| = |x| : elle est paire.", 3: "cos(−x) = cos x : elle est paire." } },
          { enonce: "Quelle fonction est paire ?", options: ["x ↦ x⁴ + 3x²", "x ↦ x³ + x²", "x ↦ sin x", "x ↦ e^{x}"], correct: 0, explication: "(−x)⁴ + 3(−x)² = x⁴ + 3x² : f(−x) = f(x).", pourquoi: { 1: "(−x)³ + (−x)² = −x³ + x², ni x³ + x² ni son opposé.", 2: "sin(−x) = −sin x : elle est impaire.", 3: "e^{−x} n'est ni e^{x} ni −e^{x}." } },
        ] },
        { id: "g2", type: "calcul", niveau: "revision", gen: () => { const a = R(2, 9), b = R(1, 9); return { enonce: `f est impaire, f(${a}) = ${b} et f est définie en ${fr(-a)}. Que vaut f(${fr(-a)}) ?`, reponse: `${-b}`, explication: `f impaire : f(−${a}) = −f(${a}) = −${b} = ${fr(-b)}.` }; } },
        { id: "g3", type: "qcm", niveau: "revision", variants: [
          { enonce: "On trace le graphe de x ↦ f(x − 2). Par rapport à celui de f, il est :", options: ["décalé de 2 vers la droite", "décalé de 2 vers la gauche", "décalé de 2 vers le haut", "décalé de 2 vers le bas"], correct: 0, explication: "Le point (0 ; f(0)) du graphe de f devient (2 ; f(0)) : tout le graphe se décale de 2 vers la droite.", pourquoi: { 1: "Test : en x = 2, la nouvelle fonction vaut f(0).", 2: "Un décalage vertical s'écrit f(x) + a.", 3: "Un décalage vertical s'écrit f(x) + a." } },
          { enonce: "On trace le graphe de x ↦ f(x) + 3. Par rapport à celui de f, il est :", options: ["décalé de 3 vers le haut", "décalé de 3 vers le bas", "décalé de 3 vers la droite", "décalé de 3 vers la gauche"], correct: 0, explication: "Chaque ordonnée augmente de 3 : translation verticale vers le haut.", pourquoi: { 1: "Ce serait f(x) − 3.", 2: "Un décalage horizontal s'écrit f(x − a).", 3: "Un décalage horizontal s'écrit f(x + a)." } },
        ] },
      ],
    },
    {
      id: "expln",
      titre: "Exponentielle, logarithme et puissances",
      cartes: [
        [
          { t: "def", x: "L'[r]exponentielle[/r] est la fonction définie sur ℝ, strictement croissante, à valeurs dans ]0 ; +∞[, égale à sa dérivée, avec exp(0) = 1. On note exp(x) = e^{x}, où e ≈ 2,718." },
          { t: "cases", items: ["e^{a+b} = e^{a}e^{b}", "e^{−a} = {{1/e^{a}}}", "e^{a−b} = {{e^{a}/e^{b}}}", "(e^{a})^{n} = e^{na}", "e^{x} > 0 pour tout x", "e^{x} ≥ 1 + x pour tout x"] },
          { t: "def", x: "Le [r]logarithme népérien[/r] ln est la réciproque de exp : défini sur ]0 ; +∞[, strictement croissant, ln(e^{x}) = x pour tout x réel et e^{ln x} = x pour tout x > 0. Sa dérivée est {{1/x}}." },
          { t: "cases", items: ["ln(ab) = ln a + ln b", "ln({{a/b}}) = ln a − ln b", "ln(a^{n}) = n ln a", "ln 1 = 0 et ln e = 1", "ln x ≤ x − 1 pour tout x > 0", "ln x < 0 si 0 < x < 1, ln x > 0 si x > 1"] },
        ],
        [
          { t: "def", x: "Pour a > 0 et b réel : [r]a^{b} = e^{b ln a}[/r]. Cette écriture définit les puissances non entières, par exemple √a = a^{1/2} = e^{{{ln a/2}}}." },
          { t: "cases", items: ["a^{b+c} = a^{b}a^{c}", "(a^{b})^{c} = a^{bc}", "(ab)^{c} = a^{c}b^{c}", "x ↦ x^{α} est croissante sur ]0 ; +∞[ si α > 0, décroissante si α < 0"] },
          { t: "def", x: "Logarithme de base a (a > 0, a ≠ 1) : [r]log_{a} x = {{ln x/ln a}}[/r]. En particulier log_{10} x = {{ln x/ln 10}} (décibels, pH)." },
          { t: "expl", x: "Pour résoudre a^{x} = b avec a > 0 et b > 0, on prend le logarithme : x ln a = ln b, donc x = {{ln b/ln a}}." },
        ],
        [
          { t: "def", x: "[r]Croissances comparées[/r] : pour tous réels α > 0 et β > 0 :" },
          { t: "cases", items: ["{{e^{x}/x^{α}}} → +∞ quand x → +∞ (l'exponentielle l'emporte sur toute puissance)", "{{ln x/x^{α}}} → 0 quand x → +∞ (toute puissance l'emporte sur le logarithme)", "x^{α}e^{−x} → 0 quand x → +∞", "x^{α} ln x → 0 quand x → 0⁺"] },
          { t: "expl", x: "Ordre de domination en +∞ : ln x ≪ x^{α} ≪ e^{x}. Par exemple x^{100} est négligeable devant e^{x}, et √x est dominé par x mais domine ln x." },
          { t: "expl", x: "Pour un quotient, on isole le terme dominant : {{x² + e^{x}|3x + 1}} = {{e^{x}|x}} × {{1 + x²e^{−x}|3 + {{1/x}}}} → +∞." },
        ],
      ],
      minitest: [
        { id: "e1", type: "calcul", niveau: "revision", gen: () => { const a = R(-8, 8), b = R(1, 12); return { enonce: `Simplifie ln(e^{${fr(a)}}) + e^{ln ${b}} et donne la valeur.`, reponse: `${a + b}`, explication: `ln(e^{${fr(a)}}) = ${fr(a)} et e^{ln ${b}} = ${b}. La somme vaut ${fr(a + b)}.` }; } },
        { id: "e2", type: "calcul", niveau: "revision", gen: () => { const a = R(2, 5), n = R(2, 6), m = R(1, 5); return { enonce: `On sait que ln ${a} = L. Écris ln(${a}^{${n}}) − ln(${a}^{${m}}) sous la forme k × L. Donne k.`, reponse: `${n - m}`, explication: `ln(${a}^{${n}}) = ${n}L et ln(${a}^{${m}}) = ${m}L, donc la différence vaut (${n} − ${m})L = ${n - m}L.` }; } },
        { id: "e3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle est la limite de {{ln x/x}} quand x tend vers +∞ ?", options: ["0", "1", "+∞", "−∞"], correct: 0, explication: "Croissances comparées : x l'emporte sur ln x, donc le quotient tend vers 0.", pourquoi: { 1: "Ce serait le cas si ln x et x avaient la même vitesse de croissance, ce qui est faux.", 2: "ln x croît beaucoup plus lentement que x.", 3: "ln x et x sont positifs pour x grand." } },
          { enonce: "Quelle est la limite de x²e^{−x} quand x tend vers +∞ ?", options: ["0", "+∞", "1", "−∞"], correct: 0, explication: "x²e^{−x} = {{x²/e^{x}}} : l'exponentielle l'emporte sur toute puissance, donc la limite est 0.", pourquoi: { 1: "e^{−x} tend vers 0 plus vite que x² ne tend vers l'infini.", 2: "Le produit « +∞ × 0 » est indéterminé : il faut comparer les croissances.", 3: "x²e^{−x} reste positif." } },
        ] },
        { id: "e4", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour tous a > 0 et b > 0, ln(a + b) = ln a + ln b.", reponse: false, explication: "C'est ln(ab) qui vaut ln a + ln b. Contre-exemple : ln(1 + 1) = ln 2 ≈ 0,69 alors que ln 1 + ln 1 = 0." },
          { enonce: "Pour tout x réel, e^{x} ≥ 1 + x.", reponse: true, explication: "La courbe de exp est au-dessus de sa tangente en 0, qui est y = 1 + x." },
          { enonce: "Pour tout x réel, ln(e^{x}) = x.", reponse: true, explication: "ln est la réciproque de exp." },
          { enonce: "Pour tout x réel, e^{ln x} = x.", reponse: false, explication: "e^{ln x} n'existe que pour x > 0 (ln n'est pas définie sinon). Pour x > 0, l'égalité est vraie." },
        ] },
      ],
    },
    {
      id: "hyperboliques",
      titre: "Fonctions hyperboliques",
      cartes: [
        [
          { t: "def", x: "Pour x réel : [r]ch x = {{e^{x} + e^{−x}/2}}[/r] (cosinus hyperbolique), [r]sh x = {{e^{x} − e^{−x}/2}}[/r] (sinus hyperbolique), [r]th x = {{sh x/ch x}}[/r] (tangente hyperbolique)." },
          { t: "cases", items: ["ch est paire, sh et th sont impaires", "ch x ≥ 1 pour tout x, ch 0 = 1, sh 0 = 0", "ch x + sh x = e^{x} et ch x − sh x = e^{−x}", "th x ∈ ]−1 ; 1[ pour tout x"] },
          { t: "formule", x: "ch²x − sh²x = 1" },
          { t: "expl", x: "Preuve : (ch x + sh x)(ch x − sh x) = e^{x} × e^{−x} = 1. Cette relation joue pour le point (ch t ; sh t) le rôle de cos²t + sin²t = 1 : il décrit une **hyperbole** x² − y² = 1 (et non un cercle)." },
        ],
        [
          { t: "figure", svg: FIG_HYP, legende: "ch (vert) et sh (orange) sont toutes deux proches de e^{x}/2 (pointillés) pour x grand ; ch est au-dessus, sh en dessous." },
          { t: "cases", items: ["ch' = sh et sh' = ch", "th' = 1 − th²x = {{1/ch²x}}", "ch est décroissante sur ]−∞ ; 0] et croissante sur [0 ; +∞[ : minimum 1 en 0", "sh est strictement croissante sur ℝ, de limites −∞ et +∞", "th est strictement croissante sur ℝ, de limites −1 et 1"] },
          { t: "expl", x: "Attention aux signes : (ch)' = sh (sans signe moins), alors que cos' = −sin. Autre différence : ch et sh ne sont pas périodiques et ne sont pas bornées." },
        ],
      ],
      minitest: [
        { id: "h1", type: "calcul", niveau: "revision", gen: () => { const [s, c, q] = pick([[3, 5, 4], [5, 13, 12], [4, 5, 3], [8, 17, 15], [12, 13, 5], [24, 25, 7]]); return { enonce: `Sachant que sh x = ${ff(s, q)}, calcule ch x.`, reponse: frac(c, q), explication: `ch²x = 1 + sh²x = 1 + ${ff(s * s, q * q)} = ${ff(q * q + s * s, q * q)} = ${ff(c * c, q * q)}. Comme ch x > 0, ch x = ${ff(c, q)}.` }; } },
        { id: "h2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle est la dérivée de ch ?", options: ["sh", "−sh", "ch", "th"], correct: 0, explication: "ch x = {{e^{x} + e^{−x}/2}}, donc ch'(x) = {{e^{x} − e^{−x}/2}} = sh x.", pourquoi: { 1: "Le signe moins est pour cos' = −sin, pas pour ch.", 2: "C'est exp qui est égale à sa dérivée, pas ch.", 3: "th = {{sh/ch}} est un quotient, pas la dérivée de ch." } },
          { enonce: "Quelle est la valeur minimale de ch sur ℝ ?", options: ["1", "0", "−1", "Elle n'a pas de minimum"], correct: 0, explication: "ch est paire, décroissante puis croissante, et ch 0 = {{1 + 1/2}} = 1 : le minimum vaut 1.", pourquoi: { 1: "ch x = {{e^{x} + e^{−x}/2}} est toujours supérieur ou égal à 1.", 2: "ch x est toujours positif.", 3: "Le minimum 1 est atteint en x = 0." } },
        ] },
        { id: "h3", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour tout x réel, ch²x + sh²x = 1.", reponse: false, explication: "La relation est ch²x − sh²x = 1. Pour x = 0, ch²x + sh²x = 1, mais pour x = 1, ch²1 + sh²1 ≈ 3,76." },
          { enonce: "La fonction sh est impaire.", reponse: true, explication: "sh(−x) = {{e^{−x} − e^{x}/2}} = −sh x." },
          { enonce: "La fonction th est bornée par −1 et 1.", reponse: true, explication: "|sh x| < ch x pour tout x (car ch²x − sh²x = 1 > 0), donc |th x| < 1." },
        ] },
      ],
    },
    {
      id: "reciproques",
      titre: "Fonctions circulaires réciproques",
      cartes: [
        [
          { t: "def", x: "Sur [−{{π/2}} ; {{π/2}}], sin est continue et strictement croissante : elle réalise une bijection sur [−1 ; 1]. Sa réciproque est [r]arcsin[/r] : [−1 ; 1] → [−{{π/2}} ; {{π/2}}]." },
          { t: "def", x: "Sur [0 ; π], cos est strictement décroissante : bijection sur [−1 ; 1]. Sa réciproque est [r]arccos[/r] : [−1 ; 1] → [0 ; π]." },
          { t: "def", x: "Sur ]−{{π/2}} ; {{π/2}}[, tan est strictement croissante : bijection sur ℝ. Sa réciproque est [r]arctan[/r] : ℝ → ]−{{π/2}} ; {{π/2}}[." },
          { t: "expl", x: "Règle : arcsin x est **l'unique angle** de [−{{π/2}} ; {{π/2}}] dont le sinus vaut x. De même arccos x est l'unique angle de [0 ; π] dont le cosinus vaut x, et arctan x l'unique angle de ]−{{π/2}} ; {{π/2}}[ dont la tangente vaut x." },
        ],
        [
          { t: "cases", items: ["arcsin 0 = 0, arcsin {{1/2}} = {{π/6}}, arcsin {{√2/2}} = {{π/4}}, arcsin {{√3/2}} = {{π/3}}, arcsin 1 = {{π/2}}", "arccos 1 = 0, arccos {{√3/2}} = {{π/6}}, arccos {{√2/2}} = {{π/4}}, arccos {{1/2}} = {{π/3}}, arccos 0 = {{π/2}}, arccos(−1) = π", "arctan 0 = 0, arctan 1 = {{π/4}}, arctan √3 = {{π/3}}, arctan {{1/√3}} = {{π/6}}"] },
          { t: "cases", items: ["arcsin et arctan sont impaires : arcsin(−x) = −arcsin x", "arccos(−x) = π − arccos x", "arcsin x + arccos x = {{π/2}} pour tout x ∈ [−1 ; 1]", "pour x > 0 : arctan x + arctan({{1/x}}) = {{π/2}}"] },
          { t: "figure", svg: FIG_ARCTAN, legende: "arctan est impaire, strictement croissante, et ses limites en ±∞ valent ±{{π/2}} (droites orange)." },
        ],
        [
          { t: "def", x: "[r]Composées[/r] : sin(arcsin x) = x pour tout x ∈ [−1 ; 1], cos(arccos x) = x pour tout x ∈ [−1 ; 1], tan(arctan x) = x pour tout x réel." },
          { t: "def", x: "[r]Dans l'autre sens[/r], il faut faire attention : arcsin(sin x) = x **seulement si** x ∈ [−{{π/2}} ; {{π/2}}], et arccos(cos x) = x seulement si x ∈ [0 ; π]. Sinon on se ramène dans l'intervalle." },
          { t: "expl", x: "Exemple : arcsin(sin {{5π/6}}). Comme sin {{5π/6}} = sin({{π − 5π/6}}) = sin {{π/6}} et {{π/6}} ∈ [−{{π/2}} ; {{π/2}}], le résultat vaut {{π/6}} (et non {{5π/6}})." },
          { t: "formule", x: "cos(arcsin x) = √(1 − x²) et sin(arccos x) = √(1 − x²)" },
          { t: "expl", x: "La racine est positive car arcsin x ∈ [−{{π/2}} ; {{π/2}}], donc son cosinus est positif. Même raisonnement pour sin(arccos x), avec arccos x ∈ [0 ; π]." },
          { t: "cases", items: ["arcsin'(x) = {{1/√(1 − x²)}} pour x ∈ ]−1 ; 1[", "arccos'(x) = −{{1/√(1 − x²)}} pour x ∈ ]−1 ; 1[", "arctan'(x) = {{1/1 + x²}} pour x réel", "arcsin et arccos ne sont pas dérivables en ±1 (tangente verticale)"] },
        ],
      ],
      minitest: [
        { id: "r1", type: "qcm", niveau: "revision", gen: () => { let n; do { n = R(-9, 9); } while (n >= -3 && n <= 3); const g = asin6(n); const others = [n, 6 - g, -g, g + 6]; const o = opts6(g, others); return { enonce: `Que vaut arcsin(sin(${dpi(n, 6)})) ?`, options: o, correct: 0, explication: `arcsin renvoie un angle de [−{{π/2}} ; {{π/2}}] qui a le même sinus que ${dpi(n, 6)}. Ici sin(${dpi(n, 6)}) = sin(${dpi(g, 6)}) et ${dpi(g, 6)} est dans [−{{π/2}} ; {{π/2}}] : le résultat est ${dpi(g, 6)}.`, pourquoi: Object.fromEntries(o.slice(1).map((t, i) => [i + 1, t === dpi(n, 6) ? `${dpi(n, 6)} n'est pas dans [−{{π/2}} ; {{π/2}}] : arcsin(sin x) = x n'est vrai que dans cet intervalle.` : "Cet angle n'a pas le même sinus, ou n'est pas dans [−{{π/2}} ; {{π/2}}]."])) }; } },
        { id: "r2", type: "calcul", niveau: "revision", gen: () => { const [a, b] = pick([[3, 5], [5, 13], [8, 17], [7, 25], [20, 29], [12, 13]]); const c = Math.round(Math.sqrt(b * b - a * a)); return { enonce: `Calcule cos(arcsin(${ff(a, b)})).`, reponse: frac(c, b), explication: `cos(arcsin x) = √(1 − x²) = √(1 − ${ff(a * a, b * b)}) = √(${ff(c * c, b * b)}) = ${ff(c, b)}. La racine est positive car arcsin x ∈ [−{{π/2}} ; {{π/2}}].` }; } },
        { id: "r3", type: "calcul", niveau: "revision", gen: () => { const a = R(-6, 6); return { enonce: `Calcule arctan'(${fr(a)}) (la dérivée de arctan au point ${fr(a)}).`, reponse: frac(1, 1 + a * a), explication: `arctan'(x) = {{1/1 + x²}}, donc en ${fr(a)} : {{1|1 + ${a * a}}} = ${ff(1, 1 + a * a)}.` }; } },
        { id: "r4", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour tout x réel, arcsin(sin x) = x.", reponse: false, explication: "C'est vrai seulement pour x ∈ [−{{π/2}} ; {{π/2}}]. Contre-exemple : arcsin(sin π) = arcsin 0 = 0 ≠ π." },
          { enonce: "Pour tout x ∈ [−1 ; 1], sin(arcsin x) = x.", reponse: true, explication: "arcsin est la réciproque de sin restreinte à [−{{π/2}} ; {{π/2}}] : sin ∘ arcsin = identité sur [−1 ; 1]." },
          { enonce: "arctan est bornée.", reponse: true, explication: "arctan prend ses valeurs dans ]−{{π/2}} ; {{π/2}}[." },
          { enonce: "arccos 0 = 0.", reponse: false, explication: "arccos 0 est l'angle de [0 ; π] de cosinus 0, c'est-à-dire {{π/2}} (c'est arccos 1 qui vaut 0)." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Résoudre des équations",
      enonce: [{ t: "texte", x: "Résous dans ℝ :\n1) ln x + ln(x − 1) = ln 6\n2) e^{2x} − 3e^{x} + 2 = 0\n3) sh x = 1 (on donnera la solution avec un logarithme)." }],
      corrige: [
        { t: "expl", x: "1) Domaine : il faut x > 0 et x − 1 > 0, donc x > 1. Sur ce domaine, l'équation s'écrit ln(x(x − 1)) = ln 6, soit x² − x = 6, c'est-à-dire x² − x − 6 = 0, ou (x − 3)(x + 2) = 0. Les solutions de l'équation du second degré sont 3 et −2, mais seule 3 vérifie x > 1." },
        { t: "formule", x: "S = {3}" },
        { t: "expl", x: "2) On pose X = e^{x}, avec X > 0. L'équation devient X² − 3X + 2 = 0, soit (X − 1)(X − 2) = 0. Donc X = 1 ou X = 2, c'est-à-dire e^{x} = 1 ou e^{x} = 2." },
        { t: "formule", x: "S = {0 ; ln 2}" },
        { t: "expl", x: "3) sh x = 1 ⇔ {{e^{x} − e^{−x}/2}} = 1. On pose X = e^{x} > 0 : X − {{1/X}} = 2, soit X² − 2X − 1 = 0. Le discriminant vaut 8, les racines sont 1 + √2 et 1 − √2. Comme 1 − √2 < 0, seule X = 1 + √2 convient." },
        { t: "formule", x: "x = ln(1 + √2) ≈ 0,881" },
        { t: "texte", x: "Vérification numérique : e^{0,881} ≈ 2,414 et e^{−0,881} ≈ 0,414, donc sh(0,881) ≈ {{2,414 − 0,414/2}} = 1." },
      ],
    },
    {
      titre: "Exercice 2 — Une identité avec arctan",
      enonce: [{ t: "texte", x: "Montre que, pour tout x > 0, arctan x + arctan({{1/x}}) = {{π/2}}.\nPuis calcule arctan 2 + arctan {{1/2}}." }],
      corrige: [
        { t: "expl", x: "Pour x > 0, on pose θ = arctan x ∈ ]0 ; {{π/2}}[. Alors tan θ = x." },
        { t: "expl", x: "L'angle {{π/2}} − θ est aussi dans ]0 ; {{π/2}}[ et tan({{π/2}} − θ) = {{cos θ/sin θ}} = {{1/tan θ}} = {{1/x}}." },
        { t: "expl", x: "Donc arctan({{1/x}}) = {{π/2}} − θ (l'unique angle de ]−{{π/2}} ; {{π/2}}[ de tangente {{1/x}}). En ajoutant θ des deux côtés : arctan x + arctan({{1/x}}) = {{π/2}}." },
        { t: "formule", x: "arctan 2 + arctan {{1/2}} = {{π/2}}" },
        { t: "texte", x: "Vérification numérique : arctan 2 ≈ 1,1071 et arctan 0,5 ≈ 0,4636 ; leur somme vaut 1,5707 ≈ {{π/2}}." },
        { t: "expl", x: "Pour x < 0 la relation devient arctan x + arctan({{1/x}}) = −{{π/2}} (par imparité)." },
      ],
    },
    {
      titre: "Exercice 3 — Valeurs de composées",
      enonce: [{ t: "texte", x: "Calcule :\n1) arccos(cos {{7π/6}})\n2) arcsin(sin {{4π/3}})\n3) cos(arctan 2) et sin(arctan 2)." }],
      corrige: [
        { t: "expl", x: "1) cos {{7π/6}} = cos(2π − {{7π/6}}) = cos {{5π/6}}. Or {{5π/6}} ∈ [0 ; π], donc arccos(cos {{7π/6}}) = {{5π/6}}." },
        { t: "expl", x: "2) sin {{4π/3}} = sin(π − {{4π/3}}) = sin(−{{π/3}}). Or −{{π/3}} ∈ [−{{π/2}} ; {{π/2}}], donc arcsin(sin {{4π/3}}) = −{{π/3}}." },
        { t: "expl", x: "3) Soit θ = arctan 2 ∈ ]0 ; {{π/2}}[, donc cos θ > 0 et sin θ > 0. On sait que 1 + tan²θ = {{1/cos²θ}}, donc cos²θ = {{1/5}} et cos θ = {{1/√5}}. Puis sin θ = tan θ × cos θ = {{2/√5}}." },
        { t: "formule", x: "cos(arctan 2) = {{1/√5}} et sin(arctan 2) = {{2/√5}}" },
        { t: "texte", x: "Vérification : cos²θ + sin²θ = {{1/5}} + {{4/5}} = 1, et arctan 2 ≈ 1,107 rad : cos 1,107 ≈ 0,447 ≈ {{1/√5}}." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles affirmations sont vraies ?", options: ["ch est paire.", "sh est impaire.", "Pour tout x, ch x ≤ sh x.", "th est périodique."], correct: [0, 1], explication: "ch(−x) = ch x et sh(−x) = −sh x.", pourquoi: { 2: "ch x − sh x = e^{−x} > 0 : ch x est toujours strictement supérieur à sh x.", 3: "th est strictement croissante, donc pas périodique." } },
      { enonce: "Quelles affirmations sont vraies ?", options: ["ln(ab) = ln a + ln b pour a, b > 0.", "(e^{a})^{n} = e^{na}.", "ln(a + b) = ln a + ln b.", "e^{a + b} = e^{a} + e^{b}."], correct: [0, 1], explication: "Ce sont les deux propriétés de base : l'exponentielle transforme les sommes en produits.", pourquoi: { 2: "Le logarithme transforme les **produits** en sommes, pas les sommes.", 3: "e^{a+b} = e^{a}e^{b} (produit), pas une somme." } },
    ] },
    { id: "f2", type: "qcm", niveau: "comprehension", gen: () => { const k = pick([-9, -7, -5, 5, 7, 9, 11, 13]); const x = k; const g = asin6(x); const o = opts6(g, [x, -g, 6 - g, g + 6]); return { enonce: `Que vaut arcsin(sin(${dpi(x, 6)})) ?`, options: o, correct: 0, explication: `sin(${dpi(x, 6)}) = sin(${dpi(g, 6)}) avec ${dpi(g, 6)} ∈ [−{{π/2}} ; {{π/2}}] : le résultat est ${dpi(g, 6)}.` }; } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Que vaut arccos(−{{1/2}}) ?", options: ["{{2π/3}}", "−{{π/3}}", "{{π/3}}", "−{{2π/3}}"], correct: 0, explication: "arccos x est dans [0 ; π] : arccos(−x) = π − arccos x, donc π − {{π/3}} = {{2π/3}}.", pourquoi: { 1: "arccos est à valeurs dans [0 ; π] : un résultat négatif est impossible.", 2: "arccos {{1/2}} = {{π/3}}, mais ici l'argument est négatif.", 3: "arccos est à valeurs dans [0 ; π] : un résultat négatif est impossible." } },
      { enonce: "Que vaut arcsin(−{{√3/2}}) ?", options: ["−{{π/3}}", "{{2π/3}}", "{{π/3}}", "−{{2π/3}}"], correct: 0, explication: "arcsin est impaire et arcsin {{√3/2}} = {{π/3}}, donc arcsin(−{{√3/2}}) = −{{π/3}}.", pourquoi: { 1: "arcsin est à valeurs dans [−{{π/2}} ; {{π/2}}] : {{2π/3}} est trop grand.", 2: "Le signe est faux : l'argument est négatif.", 3: "arcsin est à valeurs dans [−{{π/2}} ; {{π/2}}] : −{{2π/3}} est trop petit." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const [s, c, q] = pick([[3, 5, 4], [5, 13, 12], [8, 17, 15], [12, 13, 5], [24, 25, 7]]); return { enonce: `On sait que ch x = ${ff(c, q)} et x > 0. Calcule sh x.`, reponse: frac(s, q), explication: `sh²x = ch²x − 1 = ${ff(c * c, q * q)} − 1 = ${ff(s * s, q * q)}. Comme x > 0, sh x > 0 : sh x = ${ff(s, q)}.` }; } },
    { id: "f5", type: "calcul", niveau: "comprehension", gen: () => { const a = R(2, 5), b = R(2, 5); return { enonce: `Combien vaut x pour que ${a}^{x} = ${b}^{${a}} ? On donne ln ${a} = L_a et ln ${b} = L_b. Écris x sous la forme k × {{L_b/L_a}} et donne k.`, reponse: `${a}`, explication: `On prend le logarithme : x ln ${a} = ${a} ln ${b}, donc x = ${a} × {{L_b/L_a}}. Ici k = ${a}.` }; } },
    { id: "f6", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque fonction à sa dérivée.", paires: [["ch", "sh"], ["sh", "ch"], ["arctan", "{{1/1 + x²}}"], ["ln", "{{1/x}}"]], explication: "ch' = sh, sh' = ch, arctan'(x) = {{1/1 + x²}} et ln'(x) = {{1/x}}." },
      { enonce: "Relie chaque expression à sa valeur.", paires: [["arcsin(1)", "{{π/2}}"], ["arccos(1)", "0"], ["arctan(1)", "{{π/4}}"], ["arccos(−1)", "π"]], explication: "sin {{π/2}} = 1, cos 0 = 1, tan {{π/4}} = 1 et cos π = −1." },
    ] },
    { id: "f7", type: "completer", niveau: "comprehension", variants: [
      { enonce: "ch²x − sh²x = ___", choix: ["1", "−1", "ch 2x", "0"], correct: 0, explication: "(ch x + sh x)(ch x − sh x) = e^{x}e^{−x} = 1." },
      { enonce: "x^{α}e^{−x} tend vers ___ quand x tend vers +∞", choix: ["0", "+∞", "1", "α"], correct: 0, explication: "Croissances comparées : l'exponentielle l'emporte sur toute puissance." },
    ] },
    { id: "f8", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Pour tout x ∈ [−1 ; 1], arcsin x + arccos x = {{π/2}}.", reponse: true, explication: "En effet cos({{π/2}} − arcsin x) = sin(arcsin x) = x et {{π/2}} − arcsin x ∈ [0 ; π] : c'est donc arccos x." },
      { enonce: "Pour tout x réel, arctan x + arctan({{1/x}}) = {{π/2}}.", reponse: false, explication: "Vrai seulement pour x > 0 (la fonction {{1/x}} n'est même pas définie en 0). Pour x < 0, la somme vaut −{{π/2}}." },
      { enonce: "ln x ≤ x − 1 pour tout x > 0.", reponse: true, explication: "ln est concave et sa tangente en 1 est y = x − 1 : la courbe est sous sa tangente." },
    ] },
  ],
  verifications: [
    "Chaque générateur a été tiré 60 fois par le contrôleur automatique : options distinctes, réponses lisibles, balisage converti.",
    "Les couples (sh, ch) utilisés pour ch²x − sh²x = 1 sont (3/4, 5/4), (5/12, 13/12), (4/3, 5/3), (8/15, 17/15), (12/5, 13/5), (24/7, 25/7), vérifiés par calcul.",
    "arcsin(sin(nπ/6)) et la valeur principale proposée dans les corrigés sont recalculées par Math.asin ; cos(arcsin(a/b)) est comparé à √(1 − (a/b)²).",
    "Valeurs numériques des exercices recalculées : ln(1 + √2) ≈ 0,8814, arctan 2 + arctan 0,5 = π/2, cos(arctan 2) = 1/√5.",
  ],
  imprecisions: [
    "Les fonctions hyperboliques réciproques (argsh, argch, argth) ne sont pas traitées ici : leur place exacte selon la filière est à confirmer.",
    "La fonction partie entière et les fonctions affines par morceaux ne sont pas reprises ; elles apparaissent plutôt dans les chapitres sur les réels et les limites.",
    "Pour la PTSI, certains programmes limitent la dérivée de arcsin et arccos ; elles sont données ici car elles servent pour les primitives (chapitre suivant).",
  ],
};
