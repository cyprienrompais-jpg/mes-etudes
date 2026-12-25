// CPGE — i-complexite. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "i-complexite", matiere: "Informatique", titre: "Terminaison, invariants, complexité", filieres: ["MPSI", "PTSI"], etape: 8,
  intro: [intro("Trois questions sur tout programme : s'arrête-t-il, donne-t-il le bon résultat, et combien de temps met-il quand les données grossissent ?")],
  notions: [
    { id: "terminaison", titre: "Terminaison", cartes: [[
      def("Un [r]variant de boucle[/r] est une quantité entière, positive tant que la boucle tourne, qui [r]décroît strictement[/r] à chaque tour. Son existence prouve la terminaison."),
      { t: "code", x: "while b != 0:\n    a, b = b, a % b" },
      expl("Ici b est un variant (pour a, b entiers naturels) : a % b < b."),
      expl("Une boucle for sur un nombre fixé de tours termine toujours. Pour une fonction récursive, on cherche un variant sur les arguments et un cas de base."),
    ]], minitest: [
      vf("t1", "revision", [
        V("La boucle « while n > 0: n = n // 2 » termine pour tout entier n ≥ 0.", true, "n est un variant : n//2 < n quand n > 0."),
        V("La boucle « while n != 0: n = n - 2 » termine pour tout entier n ≥ 0.", false, "Pour n impair, n saute par-dessus 0."),
      ]),
      num("t2", "revision", () => { const a = R(5, 40), b = R(2, 9); return { enonce: `Que vaut a % b pour a = ${a} et b = ${b} ?`, reponse: `${a % b}`, explication: `${a} = ${b} × ${Math.floor(a / b)} + ${a % b}.` }; }),
    ] },
    { id: "correction", titre: "Correction et invariants", cartes: [[
      def("Un [r]invariant de boucle[/r] est une propriété vraie avant la boucle et conservée par chaque tour. À la sortie, il donne le résultat."),
      { t: "code", x: "s = 0\nfor i in range(n):\n    s = s + T[i]" },
      expl("Invariant : après le tour i, s est la somme de T[0..i]. À la fin, s est la somme de tout le tableau."),
      def("Correction [r]partielle[/r] : si le programme termine, le résultat est juste. Correction [r]totale[/r] : partielle + terminaison."),
    ]], minitest: [
      qcm("c1", "revision", [
        Q("Pour calculer le maximum d'un tableau en le parcourant avec m, quel invariant convient ?", ["m est le maximum des éléments déjà vus", "m est le maximum du tableau entier", "m est le dernier élément vu", "m augmente à chaque tour"], "C'est vrai au départ, conservé, et donne le résultat à la fin.", { 1: "C'est faux au milieu de la boucle.", 2: "Ce n'est pas ce que calcule la boucle.", 3: "m ne change pas toujours." }),
        Q("Pour p = 1 ; répéter n fois p = p * x, quel est l'invariant après k tours ?", ["p = x^{k}", "p = kx", "p = x^{n}", "p = x + k"], "Chaque tour multiplie par x.", { 1: "On multiplie, on n'additionne pas.", 2: "Ce n'est vrai qu'à la fin.", 3: "On n'ajoute rien." }),
      ]),
      vf("c2", "revision", [
        V("Prouver la terminaison suffit à prouver la correction.", false, "Un programme peut terminer avec un résultat faux."),
        V("Un invariant doit être vrai avant le premier tour.", true, "C'est l'initialisation de la récurrence."),
      ]),
    ] },
    { id: "complexite", titre: "Complexité", cartes: [[
      def("La [r]complexité[/r] compte les opérations élémentaires en fonction de la taille n, à une constante près : notation O."),
      cases("O(1) : accès à un élément", "O(log n) : dichotomie", "O(n) : parcours", "O(n log n) : tri fusion", "O(n²) : deux boucles imbriquées, tri par insertion au pire", "O(2^{n}) : énumération de toutes les parties"),
      expl("On distingue le pire cas, le meilleur cas et le cas moyen."),
    ]], minitest: [
      num("k1", "revision", () => { const n = R(5, 30); return { enonce: `for i in range(${n}): for j in range(i): … Combien de passages dans la boucle intérieure ?`, reponse: `${n * (n - 1) / 2}`, explication: `0 + 1 + … + ${n - 1} = ${n * (n - 1) / 2}.` }; }),
      num("k2", "revision", () => { const k = R(4, 16); return { enonce: `Dichotomie sur 2^{${k}} éléments triés : nombre de divisions par deux pour arriver à 1 élément ?`, reponse: `${k}`, explication: `log₂ 2^{${k}} = ${k}.` }; }),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Exponentiation rapide", enonce: [{ t: "code", x: "def puiss(x, n):\n    r = 1\n    while n > 0:\n        if n % 2 == 1:\n            r = r * x\n        x = x * x\n        n = n // 2\n    return r" }, texte("Donne un variant, un invariant et la complexité.")], corrige: [
      expl("Variant : n."), expl("Invariant : r × x^{n} est égal à la puissance demandée. À la sortie n = 0 donc r convient."), expl("n est divisé par deux à chaque tour : O(log n) multiplications."),
    ] },
    { titre: "Exercice 2 · Doublons", enonce: [texte("Compare deux méthodes pour détecter un doublon dans un tableau de n valeurs.")], corrige: [
      expl("Comparer toutes les paires : O(n²)."), expl("Trier puis comparer les voisins : O(n log n). Avec un ensemble (set) : O(n) en moyenne."),
    ] },
    { titre: "Exercice 3 · Recherche séquentielle", enonce: [texte("Donne le meilleur et le pire cas de la recherche d'une valeur dans un tableau non trié.")], corrige: [
      expl("Meilleur cas O(1) (trouvée en premier), pire cas O(n) (absente ou en dernier)."),
    ] },
  ],
  testFinal: [
    num("q1", "comprehension", () => { const k = R(2, 5); return { enonce: `Un algorithme en O(n²) met 1 s pour n = 1000. Durée estimée (s) pour n = ${k * 1000} ?`, reponse: `${k * k}`, explication: `n est multiplié par ${k}, le temps par ${k * k}.` }; }),
    num("q2", "comprehension", () => { const n = R(5, 40); return { enonce: `s = 0 ; for i in range(1, ${n + 1}): s = s + i. Valeur finale de s ?`, reponse: `${n * (n + 1) / 2}`, explication: `Invariant : s = 1 + … + i. Résultat ${n * (n + 1) / 2}.` }; }),
    num("q3", "comprehension", () => { const k = R(3, 12); return { enonce: `i = 1 ; while i < ${2 ** k}: i = 2 * i. Nombre de tours ?`, reponse: `${k}`, explication: `i vaut 2^{t} après t tours.` }; }),
    qcm("q4", "comprehension", [
      Q("Quelle complexité a : for i in range(n): for j in range(100): …", ["O(n)", "O(n²)", "O(100^{n})", "O(1)"], "La boucle intérieure est de taille constante.", { 1: "Elle ne dépend pas de n.", 2: "Aucune exponentielle ici.", 3: "La boucle extérieure dépend de n." }),
      Q("La complexité au pire du tri par insertion est :", ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], "Tableau trié à l'envers.", { 1: "C'est le tri fusion.", 2: "C'est son meilleur cas.", 3: "Il faut au moins lire le tableau." }),
    ]),
    vf("q5", "comprehension", [
      V("3n² + 5n = O(n²).", true, "Le terme dominant est n², à une constante près."),
      V("Un algorithme en O(n) est toujours plus rapide qu'un O(n²).", false, "Pour de petites tailles, les constantes peuvent inverser l'ordre."),
      V("Une fonction récursive sans cas de base peut ne pas terminer.", true, "Les appels se succèdent jusqu'à l'erreur de récursion."),
    ]),
    { id: "q6", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque algorithme à sa complexité au pire.", paires: [["dichotomie", "O(log n)"], ["recherche séquentielle", "O(n)"], ["tri fusion", "O(n log n)"], ["tri par sélection", "O(n²)"]], explication: "Résultats du cours." },
      { enonce: "Relie chaque notion à son rôle.", paires: [["variant", "prouve la terminaison"], ["invariant", "prouve la correction"], ["notation O", "mesure le coût"], ["cas de base", "arrête la récursion"]], explication: "Vocabulaire du chapitre." },
    ] },
  ],
  verifications: ["Exponentiation rapide exécutée et comparée à la puissance directe ; générateurs tirés 60 fois."],
  imprecisions: ["La complexité amortie et la complexité en mémoire sont seulement effleurées."],
};
