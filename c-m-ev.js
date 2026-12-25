// CPGE — m-ev. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "m-ev", matiere: "Maths", titre: "Espaces vectoriels et applications linéaires", filieres: ["MPSI", "PTSI"], etape: 9,
  prerequis: ["Calcul matriciel et systèmes linéaires"],
  intro: [
    intro("Vecteurs du plan, polynômes, suites, fonctions, solutions d'une équation différentielle : tous s'additionnent et se multiplient par un nombre. La notion d'espace vectoriel les traite d'un seul coup."),
    texte("Dans tout le chapitre, 𝕂 désigne ℝ ou ℂ."),
  ],
  notions: [
    { id: "sev", titre: "Sous-espaces vectoriels", cartes: [[
      def("F est un [r]sous-espace vectoriel[/r] de E si F contient 0 et si, pour tous x, y ∈ F et λ ∈ 𝕂, λx + y ∈ F."),
      cases("{(x, y, z) : x + y + z = 0} est un sev de ℝ³", "{(x, y, z) : x + y + z = 1} n'en est pas un (0 n'y est pas)", "L'intersection de deux sev est un sev", "La réunion de deux sev n'en est pas un en général"),
      def("[r]Vect(u_{1}, …, u_{p})[/r] est l'ensemble des combinaisons linéaires des u_{i} : c'est le plus petit sev qui les contient."),
    ], [
      def("La somme F + G = {f + g} est [r]directe[/r] (notée F ⊕ G) si F ∩ G = {0}. F et G sont [r]supplémentaires[/r] dans E si E = F ⊕ G : tout x de E s'écrit d'une seule façon f + g."),
      expl("Dans ℝ², deux droites distinctes passant par l'origine sont supplémentaires."),
    ]], minitest: [
      qcm("s1", "revision", [
        Q("Lequel est un sous-espace vectoriel de ℝ² ?", ["{(x, y) : y = 2x}", "{(x, y) : y = 2x + 1}", "{(x, y) : xy = 0}", "{(x, y) : x ≥ 0}"], "C'est une droite passant par l'origine.", { 1: "(0, 0) n'y est pas.", 2: "(1, 0) + (0, 1) = (1, 1) n'y est pas.", 3: "−1 × (1, 0) n'y est pas." }),
        Q("Lequel est un sev de l'espace des polynômes ?", ["les P tels que P(1) = 0", "les P de degré exactement 2", "les P tels que P(0) = 1", "les P à coefficients positifs"], "Stable par combinaison linéaire et contient 0.", { 1: "Le polynôme nul n'est pas de degré 2.", 2: "Le polynôme nul ne convient pas.", 3: "Multiplier par −1 fait sortir de l'ensemble." }),
      ]),
      vf("s2", "revision", [
        V("La réunion de deux droites distinctes passant par 0 est un sev.", false, "La somme de deux vecteurs pris sur chaque droite sort de la réunion."),
        V("Vect(u) est l'ensemble des λu.", true, "Ce sont les combinaisons linéaires d'un seul vecteur."),
      ]),
    ] },
    { id: "base", titre: "Familles libres, bases et dimension", cartes: [[
      def("(u_{1}, …, u_{p}) est [r]libre[/r] si λ_{1}u_{1} + … + λ_{p}u_{p} = 0 impose tous les λ_{i} = 0 ; sinon elle est [r]liée[/r]."),
      def("Elle est [r]génératrice[/r] de E si Vect(u_{1}, …, u_{p}) = E. Une [r]base[/r] est une famille libre et génératrice : tout vecteur a alors des coordonnées uniques."),
      def("Toutes les bases de E ont le même nombre d'éléments, la [r]dimension[/r] de E."),
      cases("dim 𝕂^{n} = n", "dim 𝕂_{n}[X] = n + 1 (polynômes de degré ≤ n)", "Dans un espace de dimension n : n vecteurs libres forment une base"),
    ], [
      def("[r]Formule de Grassmann[/r] : dim(F + G) = dim F + dim G − dim(F ∩ G)."),
      def("Le [r]rang[/r] d'une famille est la dimension de l'espace qu'elle engendre."),
    ]], minitest: [
      num("b1", "revision", () => { const n = R(2, 9); return { enonce: `Quelle est la dimension de 𝕂_{${n}}[X] ?`, reponse: `${n + 1}`, explication: `Base (1, X, …, X^{${n}}) : ${n + 1} éléments.` }; }),
      num("b2", "revision", () => { const a = R(3, 6), b = R(3, 6), n = R(6, 8), i = a + b - n; const bb = i < 0 ? n - a : b; const k = Math.max(0, a + bb - n); return { enonce: `F et G sont des sev de ℝ^{${n}} de dimensions ${a} et ${bb}, avec F + G = ℝ^{${n}}. Quelle est la dimension de F ∩ G ?`, reponse: `${a + bb - n}`, explication: `Grassmann : ${n} = ${a} + ${bb} − dim(F ∩ G), donc dim(F ∩ G) = ${a + bb - n}.` }; }),
      vf("b3", "revision", [
        V("Trois vecteurs de ℝ² forment toujours une famille liée.", true, "Une famille libre de ℝ² a au plus 2 éléments."),
        V("Une famille qui contient le vecteur nul peut être libre.", false, "1 × 0 = 0 est une relation non triviale."),
      ]),
    ] },
    { id: "al", titre: "Applications linéaires", cartes: [[
      def("f : E → F est [r]linéaire[/r] si f(λx + y) = λf(x) + f(y). On a alors f(0) = 0."),
      def("[r]Noyau[/r] : Ker f = {x : f(x) = 0}. [r]Image[/r] : Im f = {f(x)}. Ce sont des sev."),
      def("f est injective si et seulement si Ker f = {0} ; surjective si et seulement si Im f = F."),
      def("[r]Théorème du rang[/r] (E de dimension finie) : dim E = dim Ker f + rg f, avec rg f = dim Im f."),
    ], [
      expl("Si dim E = dim F (finie) : injective ⇔ surjective ⇔ bijective."),
      cases("[r]Projecteur[/r] : p ∘ p = p ; alors E = Ker p ⊕ Im p", "[r]Symétrie[/r] : s ∘ s = Id", "[r]Forme linéaire[/r] : application linéaire à valeurs dans 𝕂 ; son noyau non nul est un hyperplan"),
    ]], minitest: [
      num("a1", "revision", () => { const n = R(4, 9), r = R(1, 3); return { enonce: `f : ℝ^{${n}} → ℝ^{5} est linéaire de rang ${r}. Quelle est la dimension de Ker f ?`, reponse: `${n - r}`, explication: `Théorème du rang : ${n} − ${r} = ${n - r}.` }; }),
      qcm("a2", "revision", [
        Q("Quelle application est linéaire ?", ["(x, y) ↦ (x + y, 2x)", "(x, y) ↦ (x + 1, y)", "(x, y) ↦ xy", "x ↦ x²"], "Chaque composante est une combinaison linéaire de x et y.", { 1: "f(0, 0) ≠ 0.", 2: "Un produit n'est pas linéaire.", 3: "(2x)² = 4x², pas 2x²." }),
        Q("La dérivation P ↦ P' sur 𝕂_{3}[X] a pour noyau :", ["les polynômes constants", "{0}", "𝕂_{2}[X]", "Vect(X)"], "P' = 0 exactement quand P est constant.", { 1: "Les constantes non nulles ont une dérivée nulle.", 2: "C'est son image.", 3: "X' = 1 ≠ 0." }),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Base d'un plan", enonce: [texte("F = {(x, y, z) ∈ ℝ³ : x + 2y − z = 0}. Donne une base et la dimension de F.")], corrige: [
      expl("z = x + 2y, donc (x, y, z) = x(1, 0, 1) + y(0, 1, 2)."),
      expl("Les deux vecteurs ne sont pas proportionnels : ils forment une base, et dim F = 2."),
    ] },
    { titre: "Exercice 2 · Noyau et image", enonce: [texte("f(x, y, z) = (x − y, y − z, z − x). Détermine Ker f, puis le rang de f.")], corrige: [
      expl("f(x, y, z) = 0 ⇔ x = y = z : Ker f = Vect(1, 1, 1), de dimension 1."),
      expl("Par le théorème du rang, rg f = 3 − 1 = 2. L'image est le plan a + b + c = 0, car la somme des composantes est toujours nulle."),
    ] },
    { titre: "Exercice 3 · Liberté", enonce: [texte("La famille (1, 1, 0), (0, 1, 1), (1, 0, 1) est-elle une base de ℝ³ ?")], corrige: [
      expl("a(1,1,0) + b(0,1,1) + c(1,0,1) = 0 donne a + c = 0, a + b = 0, b + c = 0."),
      expl("En additionnant : a + b + c = 0, d'où a = b = c = 0. La famille est libre de 3 vecteurs : c'est une base."),
    ] },
  ],
  testFinal: [
    num("t1", "comprehension", () => { const n = R(2, 6); return { enonce: `Quelle est la dimension de {P ∈ 𝕂_{${n}}[X] : P(1) = 0} ?`, reponse: `${n}`, explication: `C'est le noyau de la forme linéaire non nulle P ↦ P(1) : ${n + 1} − 1 = ${n}.` }; }),
    num("t2", "comprehension", () => { const n = R(5, 12); return { enonce: `E est de dimension ${n} ; H₁ et H₂ sont deux hyperplans distincts. Quelle est dim(H₁ ∩ H₂) ?`, reponse: `${n - 2}`, explication: `H₁ + H₂ = E, donc ${n} = 2 × ${n - 1} − dim(H₁ ∩ H₂), soit ${n - 2}.` }; }),
    num("t3", "comprehension", () => { const m = R(2, 6); return { enonce: `Pour quel m la famille (1, ${m}) , (${m}, m) est-elle liée ?`, reponse: `${m * m}`, explication: `Liée si 1 × m − ${m} × ${m} = 0, soit m = ${m * m}.` }; }),
    num("t4", "comprehension", () => { const n = R(2, 8); return { enonce: `f : 𝕂_{${n}}[X] → 𝕂_{${n}}[X], P ↦ P'. Quel est son rang ?`, reponse: `${n}`, explication: `Noyau : les constantes (dim 1). Rang = ${n + 1} − 1 = ${n}.` }; }),
    qcm("t5", "comprehension", [
      Q("f ∘ f = 0 (f endomorphisme). Alors :", ["Im f ⊂ Ker f", "Ker f ⊂ Im f", "f = 0", "Ker f ∩ Im f = {0}"], "Pour y = f(x) : f(y) = f(f(x)) = 0.", { 1: "L'inclusion est dans l'autre sens.", 2: "(x, y) ↦ (y, 0) vérifie f ∘ f = 0 sans être nulle.", 3: "Au contraire Im f ⊂ Ker f." }),
      Q("p est un projecteur. Que vaut Im p ?", ["Ker(p − Id)", "Ker p", "E", "{0}"], "y = p(x) vérifie p(y) = y ; réciproquement y = p(y) est dans l'image.", { 1: "Ker p est un supplémentaire de l'image.", 2: "Seulement si p = Id.", 3: "Seulement si p = 0." }),
    ]),
    vf("t6", "comprehension", [
      V("Une application linéaire injective envoie une famille libre sur une famille libre.", true, "Une relation entre les images remonte par le noyau nul."),
      V("Il existe une application linéaire injective de ℝ³ dans ℝ².", false, "Le théorème du rang donne dim Ker f ≥ 1."),
      V("Une application linéaire est déterminée par les images d'une base.", true, "Par linéarité, f(Σ x_{i}e_{i}) = Σ x_{i}f(e_{i})."),
    ]),
  ],
  verifications: ["Exercices vérifiés par calcul du rang ; générateurs tirés 60 fois."],
  imprecisions: ["Les espaces de dimension infinie et les formes coordonnées ne sont que mentionnés."],
};
