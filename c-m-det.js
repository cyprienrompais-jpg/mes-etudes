// CPGE — m-det. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "m-det", matiere: "Maths", titre: "Déterminants (et groupe symétrique en MPSI)", filieres: ["MPSI", "PTSI"], etape: 9,
  prerequis: ["Matrices et applications linéaires"],
  intro: [
    intro("Le déterminant est un nombre qui dit si une matrice est inversible. Géométriquement, c'est l'aire (en dimension 2) ou le volume (en dimension 3) orienté multiplié par la transformation."),
    texte("Notation : [a b ; c d] a pour première ligne « a b » et pour deuxième « c d »."),
  ],
  notions: [
    { id: "permutations", titre: "Permutations (surtout MPSI)", cartes: [[
      def("Une [r]permutation[/r] de {1, …, n} est une bijection de cet ensemble sur lui-même. Il y en a n!."),
      def("Une [r]transposition[/r] échange deux éléments. Toute permutation est un produit de transpositions."),
      def("La [r]signature[/r] ε(σ) vaut +1 si le nombre de transpositions est pair, −1 s'il est impair. ε(σ ∘ τ) = ε(σ)ε(τ)."),
      expl("Un cycle de longueur k s'écrit avec k − 1 transpositions : sa signature est (−1)^{k−1}."),
    ]], minitest: [
      num("p1", "revision", () => { const n = R(3, 6); return { enonce: `Combien y a-t-il de permutations de ${n} éléments ?`, reponse: `${fact(n)}`, explication: `${n}! = ${fact(n)}.` }; }),
      num("p2", "revision", () => { const k = R(2, 9); return { enonce: `Quelle est la signature d'un cycle de longueur ${k} ?`, reponse: `${(-1) ** (k - 1)}`, explication: `(−1)^{${k - 1}} = ${fr((-1) ** (k - 1))}.` }; }),
    ] },
    { id: "calcul", titre: "Définition et règles de calcul", cartes: [[
      def("Le [r]déterminant[/r] est l'unique forme n-linéaire alternée des colonnes qui vaut 1 sur I_{n}."),
      cases("det [a b ; c d] = ad − bc", "Échanger deux colonnes change le signe", "Ajouter à une colonne un multiple d'une autre ne change rien", "Multiplier une colonne par λ multiplie det par λ", "det(λA) = λ^{n} det A", "Deux colonnes égales ou proportionnelles : det = 0"),
      expl("Les mêmes règles valent pour les lignes, car det A^{T} = det A."),
    ], [
      def("[r]Matrice triangulaire[/r] : det = produit des coefficients diagonaux."),
      def("[r]Développement selon une ligne ou colonne[/r] : det A = Σ (−1)^{i+j} a_{ij} Δ_{ij}, où Δ_{ij} est le déterminant obtenu en supprimant la ligne i et la colonne j."),
      expl("On développe selon la ligne ou la colonne qui contient le plus de zéros."),
    ]], minitest: [
      num("d1", "revision", () => { const [a, b, c, d] = [R(-6, 6), R(-6, 6), R(-6, 6), R(-6, 6)]; return { enonce: `Calcule det [${a} ${b} ; ${c} ${d}].`, reponse: `${a * d - b * c}`, explication: `ad − bc = ${fr(a * d - b * c)}.` }; }),
      num("d2", "revision", () => { const a = nz(-4, 4), b = nz(-4, 4), c = nz(-4, 4); return { enonce: `Calcule det [${a} 7 2 ; 0 ${b} 5 ; 0 0 ${c}].`, reponse: `${a * b * c}`, explication: `Matrice triangulaire : ${fr(a)} × ${fr(b)} × ${fr(c)} = ${fr(a * b * c)}.` }; }),
      num("d3", "revision", () => { const d = R(2, 6), k = R(2, 3); return { enonce: `A est 3 × 3 avec det A = ${d}. Calcule det(${k}A).`, reponse: `${k ** 3 * d}`, explication: `det(λA) = λ³ det A = ${k ** 3} × ${d}.` }; }),
    ] },
    { id: "proprietes", titre: "Propriétés et applications", cartes: [[
      def("A est [r]inversible ⇔ det A ≠ 0[/r]."),
      def("det(AB) = det A × det B ; det(A^{−1}) = {{1/det A}}. Deux matrices semblables ont le même déterminant."),
      expl("Attention : det(A + B) n'est pas det A + det B."),
      def("En base orthonormée directe, |det(u, v)| est l'aire du parallélogramme et |det(u, v, w)| le volume du parallélépipède."),
    ]], minitest: [
      vf("r1", "revision", [
        V("det(A + B) = det A + det B.", false, "Pour A = B = I_{2} : det(2I) = 4 ≠ 2."),
        V("Si det A = 0, les colonnes de A sont liées.", true, "A n'est pas inversible, donc ses colonnes ne forment pas une base."),
      ]),
      num("r2", "revision", () => { const a = R(1, 5), b = R(1, 5), c = R(1, 5), d = R(6, 9); return { enonce: `Aire du parallélogramme porté par (${d}, ${a}) et (${b}, ${c}) ?`, reponse: `${Math.abs(d * c - a * b)}`, explication: `|${d} × ${c} − ${b} × ${a}| = ${Math.abs(d * c - a * b)}.` }; }),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Déterminant 3 × 3", enonce: [texte("Calcule det [1 2 0 ; 3 1 0 ; 4 5 2].")], corrige: [expl("On développe selon la 3e colonne : 2 × det [1 2 ; 3 1] = 2 × (1 − 6) = −10.")] },
    { titre: "Exercice 2 · Vandermonde 3 × 3", enonce: [texte("Factorise det [1 1 1 ; a b c ; a² b² c²].")], corrige: [
      expl("C_{2} − C_{1} et C_{3} − C_{1}, puis on développe selon la 1re ligne : det [b−a c−a ; b²−a² c²−a²]."),
      expl("On factorise (b − a)(c − a) det [1 1 ; b+a c+a] = (b − a)(c − a)(c − b)."),
    ] },
    { titre: "Exercice 3 · Inversibilité", enonce: [texte("Pour quelles valeurs de m la matrice [m 1 1 ; 1 m 1 ; 1 1 m] est-elle inversible ?")], corrige: [
      expl("C_{1} ← C_{1} + C_{2} + C_{3} fait apparaître m + 2 en facteur. Puis L_{2} − L_{1} et L_{3} − L_{1} donnent une matrice triangulaire."),
      expl("det = (m + 2)(m − 1)² : inversible si et seulement si m ≠ 1 et m ≠ −2."),
    ] },
  ],
  testFinal: [
    num("t1", "comprehension", () => { const m = R(2, 5); return { enonce: `Calcule det [${m} 1 1 ; 1 ${m} 1 ; 1 1 ${m}].`, reponse: `${(m + 2) * (m - 1) ** 2}`, explication: `(m + 2)(m − 1)² = ${m + 2} × ${(m - 1) ** 2}.` }; }),
    num("t2", "comprehension", () => { const a = R(1, 3), b = a + R(1, 3), c = b + R(1, 3); return { enonce: `Calcule det [1 1 1 ; ${a} ${b} ${c} ; ${a * a} ${b * b} ${c * c}].`, reponse: `${(b - a) * (c - a) * (c - b)}`, explication: `Vandermonde : (${b} − ${a})(${c} − ${a})(${c} − ${b}) = ${(b - a) * (c - a) * (c - b)}.` }; }),
    num("t3", "comprehension", () => { const d = R(2, 9); return { enonce: `det A = ${d}. Calcule det(A^{−1}A^{T}A).`, reponse: `${d}`, explication: `{{1/${d}}} × ${d} × ${d} = ${d}.` }; }),
    num("t4", "comprehension", () => { const d = R(2, 9); return { enonce: `det(u, v, w) = ${d}. Calcule det(v, u, w + 3u).`, reponse: `${-d}`, explication: `Ajouter 3u ne change rien ; échanger u et v change le signe : ${fr(-d)}.` }; }),
    qcm("t5", "comprehension", [
      Q("A est 3 × 3 antisymétrique (A^{T} = −A). Alors :", ["det A = 0", "det A = 1", "A est inversible", "det A < 0"], "det A = det A^{T} = (−1)³ det A.", { 1: "La relation impose det A = −det A.", 2: "Son déterminant est nul.", 3: "Il est nul." }),
      Q("La signature de la permutation qui envoie (1, 2, 3) sur (2, 3, 1) vaut :", ["1", "−1", "3", "0"], "C'est un cycle de longueur 3 : (−1)² = 1.", { 1: "Il faut deux transpositions, nombre pair.", 2: "La signature vaut ±1.", 3: "La signature vaut ±1." }),
    ]),
    vf("t6", "comprehension", [
      V("det(−A) = −det A pour toute matrice 3 × 3.", true, "(−1)³ = −1."),
      V("Le déterminant d'une matrice à coefficients entiers est entier.", true, "Il s'obtient par sommes et produits."),
      V("Si det A = det B, alors A et B sont semblables.", false, "I et [1 1 ; 0 1] ont le même déterminant sans être semblables."),
    ]),
  ],
  verifications: ["Déterminants des exercices recalculés par programme ; générateurs tirés 60 fois."],
  imprecisions: ["La partie sur le groupe symétrique est réduite à l'essentiel ; comatrice et formules de Cramer à compléter selon le cours."],
};
