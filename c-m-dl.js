// CPGE — m-dl. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "m-dl", matiere: "Maths", titre: "Analyse asymptotique (développements limités)", filieres: ["MPSI", "PTSI"], etape: 8,
  prerequis: ["Limites, continuité, dérivabilité, convexité"],
  intro: [
    intro("Près d'un point, une fonction compliquée ressemble à un polynôme. Le développement limité donne ce polynôme et mesure l'erreur : c'est l'outil pour lever les formes indéterminées, placer une courbe par rapport à sa tangente et linéariser un système en physique."),
  ],
  notions: [
    { id: "comparaison", titre: "Négligeabilité et équivalents", cartes: [[
      def("Au voisinage de a, f = [r]o(g)[/r] (f négligeable devant g) si {{f(x)/g(x)}} → 0 ; f [r]∼[/r] g (équivalentes) si {{f(x)/g(x)}} → 1. (On suppose g non nulle près de a.)"),
      cases("En 0 : sin x ∼ x", "En 0 : ln(1 + x) ∼ x", "En 0 : e^{x} − 1 ∼ x", "En 0 : 1 − cos x ∼ {{x²/2}}", "En 0 : (1 + x)^{α} − 1 ∼ αx (α ≠ 0)"),
      def("On peut [r]multiplier et diviser[/r] des équivalents, mais [r]pas les ajouter[/r] ni les composer sans précaution."),
    ]], minitest: [
      num("c1", "revision", () => { const a = R(2, 9), b = R(2, 9); return { enonce: `Calcule la limite en 0 de {{sin(${a}x)/ln(1 + ${b}x)}}.`, reponse: frac(a, b), explication: `sin(${a}x) ∼ ${a}x et ln(1 + ${b}x) ∼ ${b}x, donc le quotient tend vers ${ff(a, b)}.` }; }),
      vf("c2", "revision", [
        V("En 0, x² = o(x).", true, "{{x²/x}} = x → 0."),
        V("En +∞, x² = o(x).", false, "{{x²/x}} = x → +∞ : c'est x qui est négligeable devant x²."),
        V("En +∞, x² + x ∼ x².", true, "Le quotient vaut 1 + {{1/x}} → 1."),
      ]),
    ] },
    { id: "dl", titre: "Développements limités usuels", cartes: [[
      def("f admet un [r]DL à l'ordre n[/r] en 0 si f(x) = a_{0} + a_{1}x + … + a_{n}x^{n} + o(x^{n}). S'il existe, il est unique."),
      def("[r]Formule de Taylor-Young[/r] : si f est de classe C^{n} près de 0, f(x) = Σ[k=0;n] {{f^{(k)}(0)/k!}} x^{k} + o(x^{n})."),
      cases("e^{x} = 1 + x + {{x²/2}} + {{x³/6}} + o(x³)", "sin x = x − {{x³/6}} + o(x³)", "cos x = 1 − {{x²/2}} + {{x⁴/24}} + o(x⁴)", "{{1/1 − x}} = 1 + x + x² + x³ + o(x³)", "ln(1 + x) = x − {{x²/2}} + {{x³/3}} + o(x³)", "(1 + x)^{α} = 1 + αx + {{α(α − 1)/2}}x² + o(x²)", "tan x = x + {{x³/3}} + o(x³)"),
      expl("La parité aide : une fonction paire n'a que des puissances paires, une impaire que des impaires."),
    ]], minitest: [
      num("l1", "revision", () => { const a = nz(-4, 4); return { enonce: `Quel est le coefficient de x² dans le DL en 0 de e^{(${fr(a)})x} ?`, reponse: frac(a * a, 2), explication: `On remplace x par (${fr(a)})x : le terme en x² est {{(${fr(a)}x)²/2}}, soit ${ff(a * a, 2)} x².` }; }),
      qcm("l2", "revision", [
        Q("Quel est le DL à l'ordre 2 de √(1 + x) en 0 ?", ["1 + {{x/2}} − {{x²/8}}", "1 + {{x/2}} + {{x²/8}}", "1 + {{x/2}} − {{x²/4}}", "1 + x − {{x²/2}}"], "α = {{1/2}} : {{α(α − 1)/2}} = −{{1/8}}.", { 1: "α − 1 est négatif, donc le terme en x² aussi.", 2: "Il manque la division par 2.", 3: "Le premier coefficient est α = {{1/2}}." }),
        Q("Quel est le DL à l'ordre 2 de {{1/1 + x}} en 0 ?", ["1 − x + x²", "1 + x + x²", "1 − x − x²", "1 − x + {{x²/2}}"], "On remplace x par −x dans {{1/1 − x}}.", { 1: "C'est le DL de {{1/1 − x}}.", 2: "(−x)² = +x².", 3: "Il n'y a pas de factorielle ici." }),
      ]),
    ] },
    { id: "operations", titre: "Opérations et applications", cartes: [[
      def("On peut [r]additionner, multiplier, composer[/r] des DL (en tronquant à l'ordre voulu) et les [r]primitiver[/r] terme à terme."),
      expl("Exemple : e^{x} cos x = (1 + x + {{x²/2}})(1 − {{x²/2}}) + o(x²) = 1 + x + o(x²)."),
      expl("Primitivation : {{1/1 + x²}} = 1 − x² + o(x²), donc arctan x = x − {{x³/3}} + o(x³)."),
      def("[r]Position par rapport à la tangente[/r] : si f(x) = a_{0} + a_{1}x + a_{p}x^{p} + o(x^{p}) avec a_{p} ≠ 0 et p ≥ 2, le signe de a_{p}x^{p} donne la position. p pair : pas de traversée ; p impair : point d'inflexion."),
    ]], minitest: [
      num("p1", "revision", () => { const k = R(1, 6); return { enonce: `Calcule la limite en 0 de {{${k}(1 − cos x)/x²}}.`, reponse: frac(k, 2), explication: `1 − cos x ∼ {{x²/2}}, donc la limite est ${ff(k, 2)}.` }; }),
      qcm("p2", "revision", [
        Q("f(x) = 1 + 2x + 3x² + o(x²). En 0, la courbe est :", ["au-dessus de sa tangente", "au-dessous de sa tangente", "traversée par sa tangente", "confondue avec sa tangente"], "f(x) − (1 + 2x) ∼ 3x² > 0.", { 1: "3x² est positif.", 2: "Il faudrait un premier terme non nul d'ordre impair.", 3: "La différence n'est pas nulle." }),
        Q("f(x) = x − x³ + o(x³). En 0, la courbe :", ["traverse sa tangente", "reste au-dessus", "reste au-dessous", "n'a pas de tangente"], "f(x) − x ∼ −x³ change de signe.", { 1: "Pour x > 0 la différence est négative.", 2: "Pour x < 0 la différence est positive.", 3: "La tangente est y = x." }),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Forme indéterminée", enonce: [texte("Calcule la limite en 0 de {{e^{x} − 1 − x|x²}}.")], corrige: [expl("e^{x} = 1 + x + {{x²/2}} + o(x²), donc le numérateur vaut {{x²/2}} + o(x²) et la limite est {{1/2}}.")] },
    { titre: "Exercice 2 · Ordre 3", enonce: [texte("Calcule la limite en 0 de {{x − sin x|x³}}, puis de {{tan x − sin x|x³}}.")], corrige: [
      expl("sin x = x − {{x³/6}} + o(x³), donc la première limite vaut {{1/6}}."),
      expl("tan x − sin x = (x + {{x³/3}}) − (x − {{x³/6}}) + o(x³) = {{x³/2}} + o(x³) : la limite vaut {{1/2}}."),
    ] },
    { titre: "Exercice 3 · Position d'une courbe", enonce: [texte("f(x) = ln(1 + x) + {{x²/2}}. Donne la tangente en 0 et la position de la courbe.")], corrige: [
      expl("f(x) = x − {{x²/2}} + {{x³/3}} + {{x²/2}} + o(x³) = x + {{x³/3}} + o(x³)."),
      expl("Tangente : y = x. La différence équivaut à {{x³/3}}, qui change de signe : point d'inflexion."),
    ] },
  ],
  testFinal: [
    num("t5", "comprehension", () => { const a = R(1, 6); return { enonce: `Calcule la limite en 0 de {{e^{${a}x} − 1 − ${a}x|x²}}.`, reponse: frac(a * a, 2), explication: `e^{${a}x} = 1 + ${a}x + {{${a * a}x²/2}} + o(x²) : limite ${ff(a * a, 2)}.` }; }),
    num("t6", "comprehension", () => { const a = R(2, 8); return { enonce: `Calcule la limite en 0 de {{√(1 + ${a}x) − 1/x}}.`, reponse: frac(a, 2), explication: `√(1 + ${a}x) = 1 + {{${a}x/2}} + o(x) : limite ${ff(a, 2)}.` }; }),
    num("t1", "comprehension", () => { const a = R(2, 6); return { enonce: `Calcule la limite en 0 de {{1 − cos(${a}x)/x sin x}}.`, reponse: frac(a * a, 2), explication: `1 − cos(${a}x) ∼ {{${a * a}x²/2}} et x sin x ∼ x² : limite ${ff(a * a, 2)}.` }; }),
    num("t2", "comprehension", () => { const n = R(2, 9); return { enonce: `Calcule la limite de (1 + {{${n}/x}})^{x} en +∞, puis donne son logarithme népérien.`, reponse: `${n}`, explication: `x ln(1 + {{${n}/x}}) ∼ x × {{${n}/x}} = ${n}. La limite est e^{${n}}, de logarithme ${n}.` }; }),
    qcm("t3", "comprehension", [
      Q("En 0, x + x² ∼ x et −x ∼ −x. Que vaut un équivalent de (x + x²) + (−x) ?", ["x²", "0", "x", "2x²"], "La somme vaut exactement x² : on n'additionne pas des équivalents, on repart des DL.", { 1: "Additionner les équivalents donne 0, ce qui est faux.", 2: "Les termes en x s'annulent.", 3: "La somme vaut x², sans facteur 2." }),
      Q("Le DL à l'ordre 3 de sin(2x) en 0 est :", ["2x − {{4x³/3}}", "2x − {{x³/3}}", "2x − {{x³/6}}", "2x − 8x³"], "On remplace x par 2x : 2x − {{8x³/6}}.", { 1: "Il faut élever 2 au cube.", 2: "On a oublié de remplacer x par 2x dans x³.", 3: "Il manque la division par 6." }),
    ]),
    vf("t4", "comprehension", [
      V("Si f ∼ g en a, alors e^{f} ∼ e^{g}.", false, "f = x + 1 et g = x en +∞ : e^{f}/e^{g} = e ≠ 1."),
      V("Une fonction paire a un DL en 0 sans terme de degré impair.", true, "L'unicité du DL appliquée à f(−x) = f(x) annule les coefficients impairs."),
      V("En +∞, ln x = o(√x).", true, "Croissances comparées : {{ln x/√x}} → 0."),
    ]),
  ],
  verifications: ["DL usuels et limites des exercices comparés numériquement près de 0 ; générateurs tirés 60 fois."],
  imprecisions: ["Les développements asymptotiques en +∞ et les asymptotes obliques sont à compléter avec le cours."],
};
