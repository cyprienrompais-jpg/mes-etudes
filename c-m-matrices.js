// CPGE — m-matrices. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "m-matrices", matiere: "Maths", titre: "Matrices et applications linéaires", filieres: ["MPSI", "PTSI"], etape: 9,
  prerequis: ["Espaces vectoriels et applications linéaires"],
  intro: [
    intro("En choisissant des bases, toute application linéaire devient un tableau de nombres. Composer des applications revient à multiplier des matrices, et changer de base peut transformer un calcul compliqué en calcul simple."),
    texte("Notation : [a b ; c d] a pour première ligne « a b » et pour deuxième « c d »."),
  ],
  notions: [
    { id: "representation", titre: "Matrice d'une application linéaire", cartes: [[
      def("La [r]matrice de f[/r] dans les bases (e_{j}) de E et (f_{i}) de F a pour colonne j les coordonnées de f(e_{j}) dans la base de F."),
      expl("Exemple : f(x, y) = (x + 2y, 3x) a pour matrice canonique [1 2 ; 3 0] : f(1, 0) = (1, 3) est la première colonne."),
      def("Les coordonnées vérifient Y = AX. La matrice de g ∘ f est le produit Mat(g) × Mat(f) ; f est bijective si et seulement si sa matrice est inversible."),
      def("La matrice a p colonnes (p = dim E) et n lignes (n = dim F)."),
    ]], minitest: [
      num("r1", "revision", () => { const [a, b, c, d] = [R(-5, 5), R(-5, 5), R(-5, 5), R(-5, 5)]; return { enonce: `f(x, y) = (${a}x ${sg(b)}y, ${c}x ${sg(d)}y). Quel est le coefficient ligne 1, colonne 2 de sa matrice canonique ?`, reponse: `${b}`, explication: `Colonne 2 = f(0, 1) = (${fr(b)}, ${fr(d)}) ; sa première coordonnée est ${fr(b)}.` }; }),
      qcm("r2", "revision", [
        Q("La matrice de la dérivation P ↦ P' de 𝕂_{2}[X] dans (1, X, X²) est :", ["[0 1 0 ; 0 0 2 ; 0 0 0]", "[0 0 0 ; 1 0 0 ; 0 2 0]", "[1 0 0 ; 0 1 0 ; 0 0 0]", "[0 1 0 ; 0 0 1 ; 0 0 0]"], "Colonnes : images 0, 1 et 2X.", { 1: "Lignes et colonnes sont échangées.", 2: "La dérivation ne fixe pas 1.", 3: "(X²)' = 2X : le coefficient est 2." }),
        Q("f : ℝ³ → ℝ² a une matrice de taille :", ["2 × 3", "3 × 2", "3 × 3", "2 × 2"], "2 lignes (dimension à l'arrivée) et 3 colonnes (au départ).", { 1: "C'est l'inverse.", 2: "L'arrivée est de dimension 2.", 3: "Le départ est de dimension 3." }),
      ]),
    ] },
    { id: "changement", titre: "Changement de base et matrices semblables", cartes: [[
      def("La [r]matrice de passage[/r] P de la base B à la base B' a pour colonnes les vecteurs de B' exprimés dans B. Alors X = PX'."),
      def("Pour un endomorphisme de matrice A dans B et A' dans B' : [r]A' = P^{−1}AP[/r]. A et A' sont dites [r]semblables[/r]."),
      def("Deux matrices semblables ont même trace, même rang et même déterminant."),
      expl("Si A' est diagonale, alors A^{n} = PA'^{n}P^{−1} se calcule facilement."),
    ]], minitest: [
      vf("c1", "revision", [
        V("Une matrice de passage est toujours inversible.", true, "Ses colonnes forment une base."),
        V("Deux matrices de même trace sont semblables.", false, "[1 0 ; 0 −1] et [0 0 ; 0 0] ont trace nulle mais des rangs différents."),
        V("La seule matrice semblable à I est I.", true, "P^{−1}IP = I."),
      ]),
      num("c2", "revision", () => { const a = R(-6, 6), d = R(-6, 6), b = R(1, 5); return { enonce: `A est semblable à [${a} ${b} ; 0 ${d}]. Quelle est la trace de A ?`, reponse: `${a + d}`, explication: `La trace est invariante par similitude : ${fr(a)} + ${fr(d)} = ${fr(a + d)}.` }; }),
    ] },
    { id: "rang", titre: "Rang d'une matrice", cartes: [[
      def("Le [r]rang[/r] de A est la dimension de l'espace engendré par ses colonnes. C'est aussi le rang de ses lignes : rg A = rg A^{T}."),
      def("Les opérations élémentaires sur les lignes ou les colonnes ne changent pas le rang : après échelonnement, le rang est le nombre de pivots."),
      cases("A carrée d'ordre n est inversible ⇔ rg A = n", "⇔ AX = 0 n'a que la solution nulle", "rg(AB) ≤ min(rg A, rg B)"),
    ]], minitest: [
      qcm("g1", "revision", [
        Q("Quel est le rang de [1 2 ; 2 4] ?", ["1", "2", "0", "4"], "La deuxième ligne est le double de la première.", { 1: "Les lignes sont proportionnelles.", 2: "La matrice n'est pas nulle.", 3: "Le rang est au plus 2." }),
        Q("Quel est le rang de la matrice 3 × 3 dont tous les coefficients valent 1 ?", ["1", "3", "0", "2"], "Toutes les colonnes sont égales.", { 1: "Les trois colonnes sont identiques.", 2: "La matrice n'est pas nulle.", 3: "Une seule colonne indépendante." }),
      ]),
      vf("g2", "revision", [
        V("rg(A + B) = rg A + rg B.", false, "B = −A donne rg 0."),
        V("rg A = rg A^{T}.", true, "Rang des lignes = rang des colonnes."),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Diagonaliser à la main", enonce: [texte("A = [2 1 ; 1 2], u = (1, 1), v = (1, −1).\n1) Calcule Au et Av.\n2) En déduire la matrice A' dans (u, v), puis A^{n}.")], corrige: [
      expl("1) Au = (3, 3) = 3u ; Av = (1, −1) = v."),
      expl("2) A' = [3 0 ; 0 1], P = [1 1 ; 1 −1], P^{−1} = {{1/2}}P."),
      expl("A^{n} = PA'^{n}P^{−1} = {{1/2}} × [3^{n}+1  3^{n}−1 ; 3^{n}−1  3^{n}+1]."),
      texte("Contrôle n = 1 : {{1/2}}[4 2 ; 2 4] = A."),
    ] },
    { titre: "Exercice 2 · Rang avec paramètre", enonce: [texte("Donne le rang de [1 1 ; 1 m] selon m.")], corrige: [expl("L_{2} − L_{1} = (0, m − 1). Si m ≠ 1 le rang est 2 ; si m = 1 le rang est 1.")] },
    { titre: "Exercice 3 · Rotation", enonce: [texte("Donne la matrice de la rotation d'angle θ du plan, puis celle de la composée de deux rotations.")], corrige: [
      expl("Colonnes : images de (1, 0) et (0, 1) : [cos θ −sin θ ; sin θ cos θ]."),
      expl("Le produit des matrices d'angles α et β est la matrice d'angle α + β : on retrouve les formules d'addition."),
    ] },
  ],
  testFinal: [
    num("t1", "comprehension", () => { const n = R(2, 5); return { enonce: `A = [2 1 ; 1 2]. Quel est le coefficient en haut à gauche de A^{${n}} ?`, reponse: `${(3 ** n + 1) / 2}`, explication: `Il vaut {{3^{${n}} + 1/2}} = ${(3 ** n + 1) / 2}.` }; }),
    num("t2", "comprehension", () => { const m = R(2, 7); return { enonce: `Pour quelle valeur de x la matrice [1 ${m} ; ${m} x] est-elle de rang 1 ?`, reponse: `${m * m}`, explication: `Déterminant nul : x − ${m}² = 0.` }; }),
    num("t3", "comprehension", () => { const n = R(3, 9); return { enonce: `Quel est le rang de la matrice de la dérivation sur 𝕂_{${n}}[X] ?`, reponse: `${n}`, explication: `Le noyau (les constantes) est de dimension 1 : rang ${n + 1} − 1 = ${n}.` }; }),
    num("t4", "comprehension", () => { const a = R(1, 6), b = R(1, 6); return { enonce: `f(x, y) = (${a}x, ${b}y). Quelle est la trace de la matrice de f ∘ f dans n'importe quelle base ?`, reponse: `${a * a + b * b}`, explication: `Dans la base canonique f ∘ f = diag(${a * a}, ${b * b}) ; la trace ne dépend pas de la base.` }; }),
    qcm("t5", "comprehension", [
      Q("A et B sont semblables. Laquelle de ces affirmations peut être fausse ?", ["A = B", "rg A = rg B", "tr A = tr B", "A² et B² sont semblables"], "Semblables ne veut pas dire égales.", { 1: "Le rang est invariant.", 2: "La trace est invariante.", 3: "B² = P^{−1}A²P." }),
      Q("La matrice d'un projecteur dans une base adaptée à Im p ⊕ Ker p est :", ["diagonale avec des 1 puis des 0", "l'identité", "nulle", "triangulaire sans 0"], "p vaut l'identité sur Im p et 0 sur Ker p.", { 1: "Seulement si p = Id.", 2: "Seulement si p = 0.", 3: "Elle est diagonale." }),
    ]),
    vf("t6", "comprehension", [
      V("La trace de AB est égale à la trace de BA.", true, "Les deux sommes contiennent les mêmes termes a_{ij}b_{ji}."),
      V("Si A² = 0 alors rg A = 0.", false, "[0 1 ; 0 0] a un carré nul et un rang 1."),
      V("rg(AB) ≤ rg A.", true, "Les colonnes de AB sont des combinaisons de celles de A."),
    ]),
  ],
  verifications: ["A^n de l'exercice 1 recalculé par produit itéré ; générateurs tirés 60 fois."],
  imprecisions: ["La diagonalisation générale (valeurs propres) est au programme de 2e année."],
};
