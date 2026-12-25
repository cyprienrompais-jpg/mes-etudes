// CPGE — m-matrices-sys. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "m-matrices-sys", matiere: "Maths", titre: "Calcul matriciel et systèmes linéaires", filieres: ["MPSI", "PTSI"], etape: 7,
  intro: [
    intro("Une matrice est un tableau de nombres sur lequel on calcule. Elle résume un système d'équations, une transformation géométrique ou un réseau, et c'est la base de tout le calcul scientifique."),
    texte("Notation utilisée ici : [1 2 ; 3 4] désigne la matrice de première ligne « 1 2 » et de deuxième ligne « 3 4 »."),
  ],
  notions: [
    { id: "operations", titre: "Somme et produit", cartes: [[
      def("Une matrice de taille [r]n × p[/r] a n lignes et p colonnes ; son coefficient ligne i, colonne j se note a_{ij}."),
      def("[r]Produit[/r] : AB existe si le nombre de colonnes de A égale le nombre de lignes de B. Si A est n × p et B est p × q, AB est n × q et (AB)_{ij} = Σ[k=1;p] a_{ik}b_{kj}."),
      expl("On « fait glisser » la ligne i de A sur la colonne j de B. Exemple : [1 2 ; 3 4] × [5 ; 6] = [17 ; 39]."),
      def("Attention : en général [r]AB ≠ BA[/r], et AB = 0 n'implique pas A = 0 ou B = 0."),
    ], [
      def("[r]Transposée[/r] : (A^{T})_{ij} = a_{ji}. On a (AB)^{T} = B^{T}A^{T}."),
      def("[r]Trace[/r] d'une matrice carrée : somme des coefficients diagonaux ; tr(AB) = tr(BA)."),
      expl("La [r]matrice identité[/r] I_{n} a des 1 sur la diagonale et des 0 ailleurs : AI = IA = A."),
    ]], minitest: [
      num("o1", "revision", () => { const [a, b, c, d, e, f, g, h] = Array.from({ length: 8 }, () => R(-4, 4)); return { enonce: `A = [${a} ${b} ; ${c} ${d}] et B = [${e} ${f} ; ${g} ${h}]. Calcule le coefficient ligne 2, colonne 1 de AB.`, reponse: `${c * e + d * g}`, explication: `Ligne 2 de A × colonne 1 de B : ${c} × ${e} + ${d} × ${g} = ${fr(c * e + d * g)}.` }; }),
      qcm("o2", "revision", [
        Q("A est 2 × 3 et B est 3 × 4. Quelle est la taille de AB ?", ["2 × 4", "3 × 3", "4 × 2", "AB n'existe pas"], "Les dimensions intérieures (3 et 3) concordent et les extérieures donnent la taille.", { 1: "Ce sont les dimensions intérieures.", 2: "L'ordre des lignes et colonnes est inversé.", 3: "3 colonnes pour A et 3 lignes pour B : le produit existe." }),
        Q("Que vaut (AB)^{T} ?", ["B^{T}A^{T}", "A^{T}B^{T}", "BA", "AB"], "La transposition inverse l'ordre du produit.", { 1: "Les dimensions ne concordent même pas en général.", 2: "Il faut transposer.", 3: "AB n'est pas symétrique en général." }),
      ]),
    ] },
    { id: "inverse", titre: "Matrices inversibles", cartes: [[
      def("A carrée est [r]inversible[/r] s'il existe B avec AB = BA = I. On note B = A^{−1}. Si A et B sont inversibles, (AB)^{−1} = B^{−1}A^{−1}."),
      def("Pour [a b ; c d] : inversible si et seulement si ad − bc ≠ 0, et l'inverse est {{1/ad − bc}} × [d −b ; −c a]."),
      expl("Exemple : [2 1 ; 5 3] a pour déterminant 1, son inverse est [3 −1 ; −5 2]."),
      expl("Une matrice diagonale ou triangulaire est inversible exactement quand tous ses coefficients diagonaux sont non nuls."),
    ]], minitest: [
      num("v1", "revision", () => { const a = R(2, 6), b = R(1, 4), c = R(1, 4), d = R(5, 9); return { enonce: `Calcule ad − bc pour la matrice [${a} ${b} ; ${c} ${d}].`, reponse: `${a * d - b * c}`, explication: `${a} × ${d} − ${b} × ${c} = ${a * d - b * c}.` }; }),
      vf("v2", "revision", [
        V("[1 2 ; 2 4] est inversible.", false, "1 × 4 − 2 × 2 = 0 : la deuxième ligne est le double de la première."),
        V("Si A et B sont inversibles, (AB)^{−1} = B^{−1}A^{−1}.", true, "(AB)(B^{−1}A^{−1}) = A I A^{−1} = I."),
        V("La somme de deux matrices inversibles est toujours inversible.", false, "I et −I sont inversibles mais leur somme est nulle."),
      ]),
    ] },
    { id: "systemes", titre: "Systèmes linéaires et pivot de Gauss", cartes: [[
      def("Un système linéaire s'écrit [r]AX = B[/r]. Les opérations [r]élémentaires[/r] sur les lignes ne changent pas les solutions : échanger deux lignes, multiplier une ligne par λ ≠ 0, ajouter à une ligne un multiple d'une autre (L_{i} ← L_{i} + λL_{j})."),
      def("[r]Pivot de Gauss[/r] : on élimine les inconnues colonne par colonne pour obtenir un système échelonné, puis on remonte."),
      cases("un pivot par inconnue : solution unique", "une ligne 0 = c avec c ≠ 0 : aucune solution", "moins de pivots que d'inconnues et système compatible : une infinité de solutions"),
      expl("Le [r]rang[/r] du système est le nombre de pivots."),
    ]], minitest: [
      num("s1", "revision", () => { const x = R(-5, 5), y = R(-5, 5); return { enonce: `Système : x + y = ${x + y} et 2x − y = ${2 * x - y}. Que vaut x ?`, reponse: `${x}`, explication: `On additionne : 3x = ${fr(3 * x)}, donc x = ${fr(x)} (et y = ${fr(y)}).` }; }),
      qcm("s2", "revision", [
        Q("Combien de solutions a le système x + y = 1 et 2x + 2y = 3 ?", ["Aucune", "Une seule", "Une infinité", "Deux"], "L_{2} − 2L_{1} donne 0 = 1.", { 1: "Les deux droites sont parallèles.", 2: "Il faudrait 2x + 2y = 2.", 3: "Un système linéaire a 0, 1 ou une infinité de solutions." }),
        Q("Combien de solutions a le système x + y = 1 et 2x + 2y = 2 ?", ["Une infinité", "Aucune", "Une seule", "Deux"], "La deuxième équation est le double de la première : les couples (x, 1 − x) conviennent.", { 1: "Le système est compatible.", 2: "Il n'y a qu'une équation utile pour deux inconnues.", 3: "Un système linéaire n'a jamais exactement deux solutions." }),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Pivot de Gauss", enonce: [texte("Résous :\nx + y + z = 6\n2x − y + z = 3\nx + 2y − z = 2")], corrige: [
      expl("L_{2} ← L_{2} − 2L_{1} : −3y − z = −9. L_{3} ← L_{3} − L_{1} : y − 2z = −4."),
      expl("De y = 2z − 4 : −3(2z − 4) − z = −9, soit −7z = −21 et z = 3. Puis y = 2 et x = 1."),
      texte("Vérification dans la 3e équation : 1 + 4 − 3 = 2."),
    ] },
    { titre: "Exercice 2 · Puissance d'une matrice", enonce: [texte("A = [1 1 ; 0 1]. Calcule A², A³, puis A^{n}.")], corrige: [
      expl("A² = [1 2 ; 0 1] et A³ = [1 3 ; 0 1]."),
      expl("On conjecture A^{n} = [1 n ; 0 1] et on le prouve par récurrence : A^{n+1} = [1 n ; 0 1] × [1 1 ; 0 1] = [1 n+1 ; 0 1]."),
    ] },
    { titre: "Exercice 3 · Inverse par relation", enonce: [texte("A = [2 1 ; 1 2]. Vérifie que A² − 4A + 3I = 0, puis en déduis A^{−1}.")], corrige: [
      expl("A² = [5 4 ; 4 5] et A² − 4A + 3I = [5 − 8 + 3 , 4 − 4 ; 4 − 4 , 5 − 8 + 3] = 0."),
      expl("Donc A(4I − A) = 3I et A^{−1} = {{1/3}}(4I − A) = {{1/3}} × [2 −1 ; −1 2]."),
    ] },
  ],
  testFinal: [
    num("t5", "comprehension", () => { const a = R(2, 7), b = R(2, 7), n = R(2, 3); return { enonce: `D = [${a} 0 ; 0 ${b}]. Calcule la trace de D^{${n}}.`, reponse: `${a ** n + b ** n}`, explication: `D^{${n}} est diagonale, de coefficients ${a}^{${n}} et ${b}^{${n}} : trace ${a ** n + b ** n}.` }; }),
    num("t6", "comprehension", () => { const x = R(-4, 4), y = R(-4, 4), z = R(-4, 4); return { enonce: `x + y = ${x + y}, y + z = ${y + z}, x + z = ${x + z}. Que vaut x ?`, reponse: `${x}`, explication: `La somme des trois équations donne x + y + z = ${fr(x + y + z)} ; on retire y + z = ${fr(y + z)} : x = ${fr(x)}.` }; }),
    num("t1", "comprehension", () => { const n = R(5, 40), k = R(2, 6); return { enonce: `A = [1 ${k} ; 0 1]. Quel est le coefficient en haut à droite de A^{${n}} ?`, reponse: `${n * k}`, explication: `Par récurrence A^{n} = [1 ${k}n ; 0 1], soit ${k} × ${n} = ${n * k}.` }; }),
    num("t2", "comprehension", () => { const a = R(2, 5), b = R(2, 5); return { enonce: `Pour quelle valeur de m la matrice [m ${a} ; ${b} ${a}] n'est-elle pas inversible ?`, reponse: `${b}`, explication: `Il faut m × ${a} − ${a} × ${b} = 0, donc m = ${b}.` }; }),
    qcm("t3", "comprehension", [
      Q("A est carrée avec A² = A et A ≠ I. Alors :", ["A n'est pas inversible", "A = 0", "A est inversible", "A² = I"], "Si A était inversible, en multipliant A² = A par A^{−1} on aurait A = I.", { 1: "[1 0 ; 0 0] vérifie A² = A sans être nulle.", 2: "Cela forcerait A = I.", 3: "A² = A ≠ I." }),
      Q("Un système de 3 équations à 4 inconnues peut :", ["n'avoir aucune solution ou en avoir une infinité", "avoir une solution unique", "seulement avoir une infinité de solutions", "avoir exactement 4 solutions"], "Il y a au plus 3 pivots pour 4 inconnues : jamais de solution unique, mais il peut être incompatible.", { 1: "Il manque au moins un pivot.", 2: "Il peut être incompatible (0 = 1).", 3: "Impossible pour un système linéaire." }),
    ]),
    vf("t4", "comprehension", [
      V("Si AB = 0 avec A inversible, alors B = 0.", true, "On multiplie à gauche par A^{−1}."),
      V("(A + B)² = A² + 2AB + B² pour toutes matrices carrées.", false, "(A + B)² = A² + AB + BA + B² ; il faut AB = BA."),
      V("tr(AB) = tr(A) × tr(B).", false, "Pour A = B = I_{2} : tr(AB) = 2 mais tr(A) × tr(B) = 4."),
    ]),
  ],
  verifications: ["Produits, inverses et système des exercices recalculés par programme ; générateurs tirés 60 fois."],
  imprecisions: ["La présentation des matrices élémentaires et le calcul d'inverse par pivot sur [A | I] sont à compléter avec le cours."],
};
