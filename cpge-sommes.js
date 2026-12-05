// CPGE — Étape 1 (Maths, MPSI et PTSI) : Sommes et produits.
// Contenu rédigé par Claude à partir du programme officiel (calcul algébrique). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { const g = gcd(p, q); return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "indice de sommation" }];

export default {
  id: "cpge-sommes",
  module: "cpge",
  matiere: "Maths",
  titre: "Sommes et produits (Σ, Π)",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 1,
  prerequis: ["Niveau bac : suites arithmétiques et géométriques, puissances"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Écrire 1 + 2 + 3 + … + 100 prend de la place, et on ne voit pas tout de suite la règle. Le symbole **Σ** (« sigma ») permet d'écrire une somme de beaucoup de termes en une seule ligne, et de la calculer avec des formules." },
    { t: "intro", x: "En prépa, les sommes reviennent partout : suites, probabilités, séries, polynômes, physique (énergie d'un système de particules). Savoir les manipuler vite et sans erreur fait gagner beaucoup de temps." },
    { t: "liste", items: ["Lire et écrire une somme avec Σ", "Utiliser la linéarité", "Connaître les sommes usuelles", "Calculer une somme géométrique", "Changer d'indice et télescoper", "Utiliser Π, n! et le binôme de Newton"] },
  ],
  notions: [
    {
      id: "sigma",
      titre: "Le symbole Σ",
      cartes: [
        [
          { t: "def", x: "Pour des nombres a_{p}, a_{p+1}, …, a_{n} (avec p ≤ n), on note [r]Σ[k=p;n] a_{k} = a_{p} + a_{p+1} + … + a_{n}[/r]." },
          { t: "expl", x: "[o]k[/o] est l'**indice** : il prend toutes les valeurs entières de p à n. On l'appelle indice **muet** : on peut le remplacer par une autre lettre sans rien changer." },
          { t: "formule", x: "Σ[k=1;4] k^{2} = 1 + 4 + 9 + 16 = 30" },
          { t: "cases", items: ["Σ[k=1;n] a_{k} = Σ[i=1;n] a_{i}", "nombre de termes de Σ[k=p;n] = n − p + 1", "Σ[k=0;3] 2k = 0 + 2 + 4 + 6 = 12"] },
          { t: "expl", x: "Attention au nombre de termes : de k = 1 à k = n il y en a n, mais de k = 0 à k = n il y en a **n + 1**." },
        ],
      ],
      minitest: [
        { id: "sig1", type: "calcul", niveau: "revision", gen: () => { const n = R(3, 6); const s = (n * (n + 1) * (2 * n + 1)) / 6; return { enonce: `Calcule Σ[k=1;${n}] k^{2}.`, reponse: `${s}`, explication: `On additionne les carrés de 1 à ${n} : ${Array.from({ length: n }, (_, i) => (i + 1) ** 2).join(" + ")} = ${s}.` }; } },
        { id: "sig2", type: "qcm", niveau: "revision", gen: () => { const p = R(2, 4), n = R(8, 15); const good = n - p + 1; return { enonce: `Combien de termes contient la somme Σ[k=${p};${n}] a_{k} ?`, options: [`${good}`, `${n - p}`, `${n}`, `${n + 1}`], correct: 0, explication: `Nombre de termes = n − p + 1 = ${n} − ${p} + 1 = ${good}.`, pourquoi: { 1: "Tu as oublié de compter le premier terme (le « + 1 »)." } }; } },
        { id: "sig3", type: "vf", niveau: "revision", variants: [
          { enonce: "Σ[k=1;n] k^{3} et Σ[j=1;n] j^{3} sont égales.", reponse: true, explication: "L'indice est muet : changer k en j ne change pas la somme." },
          { enonce: "Σ[k=1;n] a_{k} dépend de k.", reponse: false, explication: "Le résultat ne dépend que de n (et des a_{k}), pas de k, qui est un indice muet." },
        ] },
      ],
    },
    {
      id: "linearite",
      titre: "Linéarité et somme d'une constante",
      cartes: [
        [
          { t: "def", x: "[r]Linéarité[/r] : pour tous réels λ et μ, Σ[k=p;n] (λ a_{k} + μ b_{k}) = λ Σ[k=p;n] a_{k} + μ Σ[k=p;n] b_{k}." },
          { t: "expl", x: "On peut couper une somme en plusieurs morceaux et sortir les constantes (les nombres qui ne dépendent pas de k)." },
          { t: "def", x: "[r]Somme d'une constante[/r] : Σ[k=p;n] c = (n − p + 1) × c." },
          { t: "cases", items: ["Σ[k=1;n] 5 = 5n", "Σ[k=0;n] 1 = n + 1", "Σ[k=1;n] (3k + 2) = 3 Σ[k=1;n] k + 2n"] },
          { t: "expl", x: "Piège classique : la somme d'un **produit** n'est pas le produit des sommes. En général, Σ a_{k} b_{k} ≠ (Σ a_{k}) × (Σ b_{k})." },
        ],
      ],
      minitest: [
        { id: "lin1", type: "calcul", niveau: "revision", gen: () => { const n = R(5, 20), c = R(2, 9); return { enonce: `Calcule Σ[k=1;${n}] ${c}.`, reponse: `${n * c}`, explication: `Il y a ${n} termes, tous égaux à ${c} : ${n} × ${c} = ${n * c}.` }; } },
        { id: "lin2", type: "calcul", niveau: "revision", gen: () => { const n = R(4, 12); return { enonce: `Calcule Σ[k=0;${n}] 1.`, reponse: `${n + 1}`, explication: `De k = 0 à k = ${n}, il y a ${n} + 1 = ${n + 1} termes égaux à 1.` }; } },
        { id: "lin3", type: "vf", niveau: "revision", variants: [
          { enonce: "Σ[k=1;n] a_{k} b_{k} = (Σ[k=1;n] a_{k}) × (Σ[k=1;n] b_{k}) pour toutes suites (a_{k}) et (b_{k}).", reponse: false, explication: "Contre-exemple avec n = 2 et a_{k} = b_{k} = 1 : à gauche 1 + 1 = 2, à droite 2 × 2 = 4." },
          { enonce: "Σ[k=1;n] 7a_{k} = 7 Σ[k=1;n] a_{k}.", reponse: true, explication: "7 ne dépend pas de k : on peut le sortir de la somme (linéarité)." },
        ] },
      ],
    },
    {
      id: "usuelles",
      titre: "Sommes usuelles",
      cartes: [
        [
          { t: "def", x: "Pour tout entier n ≥ 1 :" },
          { t: "cases", items: ["Σ[k=1;n] k = {{n(n + 1)/2}}", "Σ[k=1;n] k^{2} = {{n(n + 1)(2n + 1)/6}}", "Σ[k=1;n] k^{3} = ({{n(n + 1)/2}})^{2}"] },
          { t: "expl", x: "Idée de la première formule (Gauss) : on écrit la somme à l'endroit et à l'envers, puis on additionne terme à terme. Chaque paire vaut n + 1, et il y a n paires : 2S = n(n + 1)." },
          { t: "formule", x: "Σ[k=1;100] k = {{100 × 101/2}} = 5050" },
          { t: "expl", x: "Vérifie toujours une formule sur un petit n : pour n = 2, Σ k^{2} = 1 + 4 = 5 et {{2 × 3 × 5/6}} = 5." },
        ],
      ],
      minitest: [
        { id: "us1", type: "calcul", niveau: "revision", gen: () => { const n = R(10, 60); return { enonce: `Calcule Σ[k=1;${n}] k.`, reponse: `${(n * (n + 1)) / 2}`, explication: `{{n(n + 1)/2}} avec n = ${n} : {{${n} × ${n + 1}/2}} = ${(n * (n + 1)) / 2}.` }; } },
        { id: "us2", type: "relier", niveau: "revision", variants: [{ enonce: "Relie chaque somme à sa formule.", paires: [["Σ k", "n(n + 1) / 2"], ["Σ k²", "n(n + 1)(2n + 1) / 6"], ["Σ k³", "(n(n + 1) / 2)²"]] }] },
        { id: "us3", type: "vf", niveau: "revision", variants: [
          { enonce: "Σ[k=1;n] k^{3} = (Σ[k=1;n] k)^{2}.", reponse: true, explication: "C'est la formule : la somme des cubes est le carré de la somme des entiers." },
          { enonce: "Σ[k=1;n] k^{2} = (Σ[k=1;n] k)^{2}.", reponse: false, explication: "Faux dès n = 2 : 1 + 4 = 5 alors que (1 + 2)^{2} = 9." },
        ] },
      ],
    },
    {
      id: "geometrique",
      titre: "Somme géométrique",
      cartes: [
        [
          { t: "def", x: "Pour un réel q ≠ 1 et un entier n ≥ 0 : [r]Σ[k=0;n] q^{k} = 1 + q + … + q^{n} = {{1 − q^{n+1}|1 − q}}[/r]. Si q = 1, la somme vaut n + 1." },
          { t: "expl", x: "Démonstration : on note S la somme. Alors qS = q + q^{2} + … + q^{n+1}. En soustrayant, presque tout s'annule : S − qS = 1 − q^{n+1}, d'où S(1 − q) = 1 − q^{n+1}." },
          { t: "expl", x: "Moyen de retenir : {{premier terme − terme suivant le dernier|1 − raison}}. Cela marche aussi si la somme ne commence pas à k = 0." },
          { t: "cases", items: ["Σ[k=0;n] 2^{k} = 2^{n+1} − 1", "Σ[k=1;n] 2^{k} = 2^{n+1} − 2", "Σ[k=0;n] ({{1/2}})^{k} = 2 − ({{1/2}})^{n}"] },
          { t: "expl", x: "N'oublie pas le cas q = 1 : la formule divise par 1 − q, qui vaut alors 0." },
        ],
      ],
      minitest: [
        { id: "geo1", type: "calcul", niveau: "revision", gen: () => { const q = R(2, 4), n = R(2, 5); const s = (q ** (n + 1) - 1) / (q - 1); return { enonce: `Calcule Σ[k=0;${n}] ${q}^{k}.`, reponse: `${s}`, explication: `{{1 − ${q}^{${n + 1}}|1 − ${q}}} = {{${q ** (n + 1)} − 1/${q - 1}}} = ${s}. Vérification : ${Array.from({ length: n + 1 }, (_, k) => q ** k).join(" + ")} = ${s}.` }; } },
        { id: "geo2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Que vaut Σ[k=0;n] 1^{k} ?", options: ["n + 1", "n", "{{1 − 1^{n+1}|1 − 1}}", "1"], correct: 0, explication: "Si q = 1, tous les termes valent 1 et il y a n + 1 termes.", pourquoi: { 2: "La formule ne s'applique pas : on diviserait par 0.", 1: "De k = 0 à n, il y a n + 1 termes." } },
          { enonce: "Pour q ≠ 1, Σ[k=0;n] q^{k} vaut :", options: ["{{1 − q^{n+1}|1 − q}}", "{{1 − q^{n}|1 − q}}", "{{q^{n+1}|1 − q}}", "(n + 1)q"], correct: 0, explication: "Premier terme 1, terme suivant le dernier q^{n+1}, raison q.", pourquoi: { 1: "Il manque un terme : l'exposant au numérateur est n + 1." } },
        ] },
      ],
    },
    {
      id: "telescopage",
      titre: "Changement d'indice et télescopage",
      cartes: [
        [
          { t: "def", x: "[r]Changement d'indice[/r] : en posant j = k + 1, Σ[k=0;n−1] a_{k+1} = Σ[j=1;n] a_{j}. On décale l'indice ET les deux bornes." },
          { t: "expl", x: "Vérification rapide : quand k = 0, j = 1 ; quand k = n − 1, j = n. Les mêmes termes sont additionnés." },
          { t: "def", x: "[r]Somme télescopique[/r] : Σ[k=0;n] (a_{k+1} − a_{k}) = a_{n+1} − a_{0}." },
          { t: "expl", x: "En écrivant les termes, chacun s'annule avec le suivant : (a_{1} − a_{0}) + (a_{2} − a_{1}) + … + (a_{n+1} − a_{n}). Il ne reste que le dernier et le premier." },
          { t: "formule", x: "Σ[k=1;n] ({{1/k}} − {{1/k + 1}}) = 1 − {{1/n + 1}} = {{n/n + 1}}" },
        ],
      ],
      minitest: [
        { id: "tel1", type: "calcul", niveau: "revision", gen: () => { const n = R(3, 12); return { enonce: `Calcule Σ[k=1;${n}] ({{1/k}} − {{1/k + 1}}).`, reponse: frac(n, n + 1), explication: `Télescopage : 1 − {{1/${n + 1}}} = {{${n}/${n + 1}}}.` }; } },
        { id: "tel2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Avec j = k − 1, la somme Σ[k=1;n] a_{k−1} devient :", options: ["Σ[j=0;n−1] a_{j}", "Σ[j=1;n] a_{j}", "Σ[j=0;n] a_{j}", "Σ[j=2;n+1] a_{j}"], correct: 0, explication: "k = 1 donne j = 0 et k = n donne j = n − 1.", pourquoi: { 1: "Tu as changé le terme mais pas les bornes." } },
          { enonce: "Σ[k=0;n] (a_{k+1} − a_{k}) vaut :", options: ["a_{n+1} − a_{0}", "a_{n} − a_{0}", "a_{n+1} − a_{1}", "0"], correct: 0, explication: "Il reste le dernier « a_{k+1} » (k = n) et le premier « a_{k} » (k = 0)." },
        ] },
      ],
    },
    {
      id: "produits",
      titre: "Produits Π et factorielle",
      cartes: [
        [
          { t: "def", x: "[r]Π[k=p;n] a_{k} = a_{p} × a_{p+1} × … × a_{n}[/r]. Le symbole Π (« pi » majuscule) joue pour les produits le rôle de Σ pour les sommes." },
          { t: "def", x: "[r]Factorielle[/r] : pour n ≥ 1, n! = Π[k=1;n] k = 1 × 2 × … × n, et par convention 0! = 1." },
          { t: "cases", items: ["Π[k=1;n] λ = λ^{n}", "Π[k=1;n] (λ a_{k}) = λ^{n} Π[k=1;n] a_{k}", "{{n!/(n − 1)!}} = n", "5! = 120"] },
          { t: "expl", x: "Attention : dans un produit, une constante sort avec une **puissance** (λ^{n}), pas multipliée par n comme dans une somme." },
          { t: "expl", x: "Lien somme-produit : si tous les a_{k} sont strictement positifs, ln(Π a_{k}) = Σ ln(a_{k})." },
        ],
      ],
      minitest: [
        { id: "pro1", type: "calcul", niveau: "revision", gen: () => { const n = R(3, 7); return { enonce: `Calcule ${n}!.`, reponse: `${fact(n)}`, explication: `${Array.from({ length: n }, (_, i) => i + 1).join(" × ")} = ${fact(n)}.` }; } },
        { id: "pro2", type: "qcm", niveau: "revision", gen: () => { const l = R(2, 5); return { enonce: `Que vaut Π[k=1;n] ${l} ?`, options: [`${l}^{n}`, `${l}n`, `n^{${l}}`, `${l}`], correct: 0, explication: `On multiplie ${l} par lui-même n fois : ${l}^{n}.`, pourquoi: { 1: "C'est le résultat pour une somme, pas pour un produit." } }; } },
      ],
    },
    {
      id: "binome",
      titre: "Coefficients binomiaux et binôme de Newton",
      cartes: [
        [
          { t: "def", x: "Pour 0 ≤ k ≤ n : [r]C[n;k] = {{n!/k! (n − k)!}}[/r], lu « k parmi n ». C'est le nombre de façons de choisir k objets parmi n." },
          { t: "cases", items: ["C[n;0] = 1", "C[n;1] = n", "C[n;2] = {{n(n − 1)/2}}", "C[n;k] = C[n;n−k] (symétrie)", "C[n;k] + C[n;k+1] = C[n+1;k+1] (Pascal)"] },
          { t: "def", x: "[r]Binôme de Newton[/r] : (a + b)^{n} = Σ[k=0;n] C[n;k] a^{k} b^{n−k}." },
          { t: "expl", x: "Avec a = b = 1, on obtient Σ[k=0;n] C[n;k] = 2^{n}. Avec a = −1 et b = 1 (n ≥ 1), Σ[k=0;n] (−1)^{k} C[n;k] = 0." },
          { t: "expl", x: "Le triangle de Pascal permet de retrouver les coefficients : chaque nombre est la somme des deux au-dessus. Ligne n = 4 : 1, 4, 6, 4, 1." },
        ],
      ],
      minitest: [
        { id: "bin1", type: "calcul", niveau: "revision", gen: () => { const n = R(4, 10), k = R(2, 3); return { enonce: `Calcule C[${n};${k}] = {{${n}!/${k}! (${n} − ${k})!}}.`, reponse: `${C(n, k)}`, explication: `C[${n};${k}] = ${C(n, k)}.` }; } },
        { id: "bin2", type: "calcul", niveau: "revision", gen: () => { const n = R(3, 8); return { enonce: `Calcule Σ[k=0;${n}] C[${n};k].`, reponse: `${2 ** n}`, explication: `Binôme avec a = b = 1 : (1 + 1)^{${n}} = 2^{${n}} = ${2 ** n}.` }; } },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Somme des impairs",
      enonce: [{ t: "texte", x: "Calcule S_{n} = Σ[k=0;n−1] (2k + 1), la somme des n premiers nombres impairs. Vérifie ton résultat pour n = 3." }],
      corrige: [
        { t: "expl", x: "Linéarité : S_{n} = 2 Σ[k=0;n−1] k + Σ[k=0;n−1] 1." },
        { t: "expl", x: "Σ[k=0;n−1] k = 0 + 1 + … + (n − 1) = {{(n − 1)n/2}}, et Σ[k=0;n−1] 1 = n (il y a n termes)." },
        { t: "formule", x: "S_{n} = (n − 1)n + n = n^{2}" },
        { t: "texte", x: "Vérification n = 3 : 1 + 3 + 5 = 9 = 3^{2}." },
      ],
    },
    {
      titre: "Exercice 2 — Télescopage",
      enonce: [{ t: "texte", x: "1) Vérifie que pour tout k ≥ 1 : {{1/k(k + 1)}} = {{1/k}} − {{1/k + 1}}.\n2) En déduire T_{n} = Σ[k=1;n] {{1/k(k + 1)}}." }],
      corrige: [
        { t: "expl", x: "1) {{1/k}} − {{1/k + 1}} = {{(k + 1) − k|k(k + 1)}} = {{1/k(k + 1)}}." },
        { t: "expl", x: "2) Somme télescopique avec a_{k} = −{{1/k}} : T_{n} = 1 − {{1/n + 1}}." },
        { t: "formule", x: "T_{n} = {{n/n + 1}}" },
        { t: "texte", x: "Vérification n = 2 : {{1/2}} + {{1/6}} = {{2/3}}." },
      ],
    },
    {
      titre: "Exercice 3 — Somme géométrique",
      enonce: [{ t: "texte", x: "Calcule U_{n} = Σ[k=1;n] 3^{k}, puis donne U_{3}." }],
      corrige: [
        { t: "expl", x: "Premier terme 3, terme suivant le dernier 3^{n+1}, raison 3 : U_{n} = {{3 − 3^{n+1}|1 − 3}}." },
        { t: "formule", x: "U_{n} = {{3^{n+1} − 3/2}}" },
        { t: "texte", x: "U_{3} = {{81 − 3/2}} = 39. Vérification : 3 + 9 + 27 = 39." },
      ],
    },
    {
      titre: "Exercice 4 — Binôme",
      enonce: [{ t: "texte", x: "Développe (x + 1)^{4} avec la formule du binôme, puis vérifie avec x = 1." }],
      corrige: [
        { t: "expl", x: "Coefficients de la ligne n = 4 du triangle de Pascal : 1, 4, 6, 4, 1." },
        { t: "formule", x: "(x + 1)^{4} = x^{4} + 4x^{3} + 6x^{2} + 4x + 1" },
        { t: "texte", x: "Avec x = 1 : 1 + 4 + 6 + 4 + 1 = 16 = 2^{4}." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { const n = R(3, 8); const s = (n * (n + 1) * (2 * n + 1)) / 6 + n * (n + 1) + n; return { enonce: `Calcule Σ[k=1;${n}] (k + 1)^{2}.`, reponse: `${s}`, explication: `(k + 1)^{2} = k^{2} + 2k + 1, donc la somme vaut {{${n}×${n + 1}×${2 * n + 1}/6}} + ${n}×${n + 1} + ${n} = ${s}. (Autre méthode : changement d'indice, c'est Σ[j=2;${n + 1}] j^{2}.)` }; } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const q = R(2, 3), p = R(1, 2), n = R(4, 6); let s = 0; for (let k = p; k <= n; k++) s += q ** k; return { enonce: `Calcule Σ[k=${p};${n}] ${q}^{k}.`, reponse: `${s}`, explication: `La somme ne commence pas à 0 : {{${q}^{${p}} − ${q}^{${n + 1}}|1 − ${q}}} = ${s}.` }; } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles égalités sont vraies pour tout n ≥ 1 ?", options: ["Σ[k=1;n] (2k) = n(n + 1)", "Σ[k=0;n] k = Σ[k=1;n] k", "Σ[k=1;n] k^{2} = {{n(n + 1)(2n + 1)/3}}", "Σ[k=1;n] (k + 1) = Σ[k=2;n] k"], correct: [0, 1], explication: "2 Σ k = n(n + 1) ; le terme k = 0 est nul ; la bonne formule divise par 6 ; Σ[k=1;n] (k + 1) = Σ[j=2;n+1] j.", pourquoi: { 2: "La formule divise par 6, pas par 3.", 3: "Le changement d'indice décale aussi la borne du haut : j va jusqu'à n + 1." } },
      { enonce: "Quelles égalités sont vraies pour tout n ≥ 1 ?", options: ["Π[k=1;n] 3 = 3^{n}", "Π[k=1;n] (2k) = 2^{n} n!", "Π[k=1;n] (2k) = 2n!", "Σ[k=1;n] 3 = 3^{n}"], correct: [0, 1], explication: "Π (2k) = 2^{n} × (1 × 2 × … × n) = 2^{n} n!. Une somme de constantes donne 3n, pas 3^{n}.", pourquoi: { 2: "Le facteur 2 apparaît n fois : il sort en 2^{n}.", 3: "Pour une somme, c'est 3n." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const n = R(4, 9); return { enonce: `Calcule Σ[k=2;${n}] ({{1/k − 1}} − {{1/k}}).`, reponse: frac(n - 1, n), explication: `Télescopage : il reste {{1/1}} − {{1/${n}}} = {{${n - 1}/${n}}}.` }; } },
    { id: "f5", type: "qcm", niveau: "comprehension", gen: () => { const odd = Math.random() < 0.5; const m = R(3, 9); const N = odd ? 2 * m + 1 : 2 * m; return { enonce: `Que vaut Σ[k=1;${N}] (−1)^{k} ?`, options: ["0", "−1", "1", `${N}`], correct: odd ? 1 : 0, explication: odd ? `Les termes s'annulent deux par deux (−1 + 1) et il reste le dernier, k = ${N} impair : −1.` : `Les ${N} termes forment ${m} paires (−1 + 1) = 0.` }; } },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const n = R(5, 12); return { enonce: `Combien de poignées de main échangent ${n} personnes si chacune serre la main de toutes les autres une seule fois ?`, reponse: `${C(n, 2)}`, explication: `On choisit 2 personnes parmi ${n} : C[${n};2] = {{${n} × ${n - 1}/2}} = ${C(n, 2)}.` }; } },
    { id: "f7", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Pour tout réel q ≠ 1 : Σ[k=1;n] q^{k} = {{1 − q^{n+1}|1 − q}}.", reponse: false, explication: "La somme commence à k = 1 : le premier terme est q, donc on obtient {{q − q^{n+1}|1 − q}}." },
      { enonce: "Pour n ≥ 1 : Σ[k=0;n] (−1)^{k} C[n;k] = 0.", reponse: true, explication: "Binôme avec a = −1, b = 1 : (−1 + 1)^{n} = 0." },
      { enonce: "Σ[k=1;n] (a_{k} + 1) = Σ[k=1;n] a_{k} + 1.", reponse: false, explication: "Le 1 est ajouté n fois : on obtient Σ a_{k} + n." },
    ] },
    { id: "f8", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque somme à sa valeur (n ≥ 1).", paires: [["Σ (k=0 à n) 1", "n + 1"], ["Σ (k=0 à n) 2^k", "2^(n+1) − 1"], ["Σ (k=0 à n) C(n, k)", "2^n"], ["Σ (k=1 à n) k", "n(n + 1)/2"]] },
    ] },
  ],
  verifications: [
    "Formules des sommes usuelles, géométrique, télescopique et du binôme vérifiées numériquement pour n de 1 à 30 (script de contrôle).",
    "Corrigés des 4 exercices vérifiés sur des petites valeurs.",
    "Les questions à valeurs aléatoires calculent leur réponse automatiquement : aucune réponse écrite à la main.",
  ],
};
