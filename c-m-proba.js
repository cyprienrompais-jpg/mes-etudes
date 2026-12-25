// CPGE — m-proba. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "m-proba", matiere: "Maths", titre: "Probabilités", filieres: ["MPSI", "PTSI"], etape: 10,
  prerequis: ["Dénombrement"],
  intro: [intro("Les probabilités mesurent l'incertitude : fiabilité d'un composant, résultat d'un test, bruit d'un signal. En 1re année on travaille sur des univers finis.")],
  notions: [
    { id: "espace", titre: "Univers et probabilité", cartes: [[
      def("L'[r]univers[/r] Ω est l'ensemble des résultats possibles ; un [r]événement[/r] est une partie de Ω."),
      def("Une [r]probabilité[/r] P vérifie 0 ≤ P(A) ≤ 1, P(Ω) = 1 et P(A ∪ B) = P(A) + P(B) si A ∩ B = ∅."),
      cases("P(contraire de A) = 1 − P(A)", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)"),
      def("[r]Équiprobabilité[/r] : P(A) = {{Card A/Card Ω}}."),
    ]], minitest: [
      num("e1", "revision", () => { const n = R(2, 5); return { enonce: `On lance un dé équilibré à 6 faces. Probabilité d'obtenir au plus ${n} ?`, reponse: frac(n, 6), explication: `${n} cas favorables sur 6 : ${ff(n, 6)}.` }; }),
      num("e2", "revision", () => { const a = R(3, 6), b = R(2, 5), c = R(1, 2); return { enonce: `P(A) = ${a}/10, P(B) = ${b}/10, P(A ∩ B) = ${c}/10. Calcule P(A ∪ B).`, reponse: frac(a + b - c, 10), explication: `{{${a} + ${b} − ${c}|10}} = ${ff(a + b - c, 10)}.` }; }),
    ] },
    { id: "cond", titre: "Conditionnement et indépendance", cartes: [[
      def("Si P(B) > 0 : [r]P_{B}(A)[/r] = {{P(A ∩ B)/P(B)}}."),
      def("[r]Probabilités totales[/r] : si (B_{1}, …, B_{n}) est un système complet, P(A) = Σ[i=1;n] P(B_{i}) P_{B_{i}}(A)."),
      def("[r]Bayes[/r] : P_{A}(B) = {{P(B) P_{B}(A)/P(A)}}."),
      def("A et B sont [r]indépendants[/r] si P(A ∩ B) = P(A)P(B)."),
      expl("Incompatible (A ∩ B = ∅) n'a rien à voir avec indépendant."),
    ]], minitest: [
      num("c1", "revision", () => { const p = R(2, 5), q = R(6, 9), r = R(1, 3); return { enonce: `P(B) = ${p}/10, P_{B}(A) = ${q}/10, P_{non B}(A) = ${r}/10. Calcule P(A).`, reponse: frac(p * q + (10 - p) * r, 100), explication: `{{${p} × ${q} + ${10 - p} × ${r}|100}} = ${ff(p * q + (10 - p) * r, 100)}.` }; }),
      vf("c2", "revision", [
        V("Deux événements incompatibles de probabilités non nulles sont indépendants.", false, "P(A ∩ B) = 0 ≠ P(A)P(B)."),
        V("Si A et B sont indépendants et P(B) > 0, alors P_{B}(A) = P(A).", true, "{{P(A)P(B)/P(B)}} = P(A)."),
      ]),
    ] },
    { id: "va", titre: "Variables aléatoires", cartes: [[
      def("Une [r]variable aléatoire[/r] X associe un nombre à chaque résultat. Sa loi est la donnée des P(X = x)."),
      cases("Espérance : E(X) = Σ x P(X = x)", "Linéarité : E(aX + b) = aE(X) + b", "Variance : V(X) = E(X²) − E(X)²", "V(aX + b) = a²V(X)"),
    ], [
      cases("Bernoulli(p) : E = p, V = p(1 − p)", "Binomiale(n, p) : P(X = k) = C[n;k] p^{k}(1 − p)^{n−k}, E = np, V = np(1 − p)", "Uniforme sur {1, …, n} : E = {{n + 1/2}}"),
      def("[r]Bienaymé-Tchebychev[/r] : P(|X − E(X)| ≥ ε) ≤ V(X) divisé par ε²."),
    ]], minitest: [
      num("v1", "revision", () => { const n = R(10, 40) * 5; return { enonce: `X suit la loi binomiale (${n} ; 0,2). Calcule E(X).`, reponse: `${n / 5}`, explication: `np = ${n} × 0,2 = ${n / 5}.` }; }),
      num("v2", "revision", () => { const a = R(2, 5), b = R(1, 9), v = R(1, 6); return { enonce: `V(X) = ${v}. Calcule V(${a}X + ${b}).`, reponse: `${a * a * v}`, explication: `${a}² × ${v} = ${a * a * v}.` }; }),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Test de dépistage", enonce: [texte("Une maladie touche 1 % d'une population. Un test est positif pour 99 % des malades et pour 5 % des non-malades. Une personne est positive : quelle est la probabilité qu'elle soit malade ?")], corrige: [
      expl("P(+) = 0,01 × 0,99 + 0,99 × 0,05 = 0,0099 + 0,0495 = 0,0594."), expl("P_{+}(M) = {{0,0099/0,0594}} = {{1/6}} : environ 17 % seulement, car les non-malades sont très nombreux."),
    ] },
    { titre: "Exercice 2 · Loi binomiale", enonce: [texte("On lance 4 fois une pièce équilibrée ; X est le nombre de « pile ». Calcule P(X = 2) et P(X ≥ 1).")], corrige: [
      expl("P(X = 2) = C[4;2] × {{1/16}} = {{3/8}}."), expl("P(X ≥ 1) = 1 − {{1/16}} = {{15/16}}."),
    ] },
    { titre: "Exercice 3 · Jeu équitable", enonce: [texte("On mise m euros, on lance un dé : on reçoit 12 € si l'on fait 6, rien sinon. Pour quelle mise le jeu est-il équitable ?")], corrige: [
      expl("Gain net : G = X − m avec E(X) = 12 × {{1/6}} = 2. E(G) = 0 donne m = 2 €."),
    ] },
  ],
  testFinal: [
    num("t1", "comprehension", () => { const r = R(2, 5), n = R(2, 5), t = r + n; return { enonce: `Une urne contient ${r} rouges et ${n} noires. On tire 2 boules sans remise. Probabilité de 2 rouges ?`, reponse: frac(r * (r - 1), t * (t - 1)), explication: `{{${r}/${t}}} × {{${r - 1}/${t - 1}}} = ${ff(r * (r - 1), t * (t - 1))}.` }; }),
    num("t2", "comprehension", () => { const n = R(2, 5); return { enonce: `On lance ${n} dés. Probabilité d'obtenir au moins un 6 ?`, reponse: frac(6 ** n - 5 ** n, 6 ** n), explication: `1 − (5/6)^{${n}} = ${ff(6 ** n - 5 ** n, 6 ** n)}.` }; }),
    num("t3", "comprehension", () => { const a = R(1, 6), b = R(1, 6); return { enonce: `X vaut ${a} ou ${a + 2 * b} avec la même probabilité. Calcule V(X).`, reponse: `${b * b}`, explication: `E = ${a + b}, les écarts à la moyenne valent ±${b} : V = ${b * b}.` }; }),
    num("t4", "comprehension", () => { const n = R(2, 6); return { enonce: `X suit la loi binomiale (${n} ; 1/2). Calcule P(X = 0).`, reponse: frac(1, 2 ** n), explication: `(1/2)^{${n}} = ${ff(1, 2 ** n)}.` }; }),
    qcm("t5", "comprehension", [
      Q("A et B indépendants avec P(A) = 0,5 et P(B) = 0,4. P(A ∪ B) vaut :", ["0,7", "0,9", "0,2", "0,1"], "0,5 + 0,4 − 0,2 = 0,7.", { 1: "Il faut retirer P(A ∩ B).", 2: "C'est P(A ∩ B).", 3: "Ce n'est pas la formule." }),
      Q("La variance d'une variable aléatoire constante est :", ["0", "1", "la constante", "le carré de la constante"], "Aucun écart à la moyenne.", { 1: "Il n'y a pas de dispersion.", 2: "C'est son espérance.", 3: "C'est E(X²), pas la variance." }),
    ]),
    vf("t6", "comprehension", [
      V("E(X + Y) = E(X) + E(Y) même si X et Y ne sont pas indépendantes.", true, "La linéarité de l'espérance est toujours vraie."),
      V("V(X + Y) = V(X) + V(Y) pour toutes variables X, Y.", false, "C'est vrai si elles sont indépendantes ; pour Y = X on obtient 4V(X)."),
      V("P_{B}(A) = P_{A}(B) en général.", false, "Les dénominateurs P(B) et P(A) diffèrent."),
    ]),
  ],
  verifications: ["Exercices recalculés par programme ; générateurs tirés 60 fois."],
  imprecisions: ["Les couples de variables et la covariance sont à compléter selon le cours."],
};
