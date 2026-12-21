// CPGE — Étape 6 (Informatique commune, MPSI et PTSI) : Dichotomie et récursivité.
// Contenu rédigé par Claude à partir du programme officiel d'informatique commune (2021). Statut : à vérifier par une autre IA.
// Tous les extraits de code ont été exécutés avec python3 (les sorties « # affiche : » sont vérifiées par script).

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const code = (...lignes) => ({ t: "code", x: lignes.join("\n") });
const pyl = (L) => "[" + L.join(", ") + "]";
const fr = (x) => String(x).replace("-", "−").replace(".", ",");
// Options toutes différentes : la bonne réponse en premier, puis les pièges distincts, puis des valeurs de secours.
const opts = (bonne, pieges, secours) => {
  const o = [String(bonne)];
  for (const p of [...pieges, ...secours]) { if (o.length >= 4) break; if (!o.includes(String(p))) o.push(String(p)); }
  return o;
};
// Liste triée de n entiers distincts
const listeTriee = (n) => { const s = new Set(); while (s.size < n) s.add(R(1, 99)); return [...s].sort((a, b) => a - b); };
// Simulation de recherche_dicho : indices m examinés (milieu arrondi vers le bas, ou vers le haut si haut = true)
const dicho = (L, x, haut = false) => { let g = 0, d = L.length - 1; const ms = []; while (g <= d) { const m = haut ? Math.ceil((g + d) / 2) : Math.floor((g + d) / 2); ms.push(m); if (L[m] === x) return { ms, res: m }; if (L[m] < x) g = m + 1; else d = m - 1; } return { ms, res: null }; };
const nbBits = (n) => n.toString(2).length;
// Exponentiation rapide : liste des n des appels successifs, nombre de multiplications
const appelsPuissance = (n) => { const t = [n]; while (n > 0) { n = Math.floor(n / 2); t.push(n); } return t; };
const multsPuissance = (n) => appelsPuissance(n).filter((k) => k > 0).reduce((s, k) => s + (k % 2 ? 2 : 1), 0);
const appelsFib = (n) => (n <= 1 ? 1 : 1 + appelsFib(n - 1) + appelsFib(n - 2));

// Petits outils de dessin (SVG sur fond noir)
const SV = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const TX = (x, y, s, c = "#fff", a = "middle", fs = 12) => `<text x="${x}" y="${y}" fill="${c}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const LN = (x1, y1, x2, y2, c = "#fff", w = 1.5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
const RC = (x, y, w, h, c = "#fff", f = "none") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${c}" stroke-width="1.5"/>`;

const EX = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];

// Figure : les trois tours de la recherche de 23 dans EX
const FIG_DICHO = (() => {
  const tours = [[0, 9, 4], [5, 9, 7], [5, 6, 5]];
  let s = "";
  tours.forEach(([g, d, m], r) => {
    const y = 22 + r * 72;
    s += TX(10, y + 19, `${r + 1}`, "#c792ff", "middle", 12);
    EX.forEach((v, i) => {
      const x = 22 + i * 29, dans = i >= g && i <= d;
      s += RC(x, y, 27, 27, dans ? "#fff" : "#555", i === m ? "#ffa53a" : "none");
      s += TX(x + 13.5, y + 18, v, dans ? (i === m ? "#000" : "#fff") : "#777", "middle", 12);
    });
    s += TX(22 + g * 29 + 13.5, y + 44, "g", "#4ea4ff") + TX(22 + d * 29 + 13.5, y + 44, "d", "#35d07f") + TX(22 + m * 29 + 13.5, y - 5, "m", "#ffa53a");
  });
  return SV(320, 222, s);
})();

// Figure : pile d'appels de fact(3) au moment le plus profond
const FIG_PILE = (() => {
  const lignes = [["fact(0)", "n = 0 : renvoie 1", "#35d07f"], ["fact(1)", "n = 1 : attend fact(0)", "#4ea4ff"], ["fact(2)", "n = 2 : attend fact(1)", "#4ea4ff"], ["fact(3)", "n = 3 : attend fact(2)", "#4ea4ff"]];
  let s = TX(160, 16, "sommet de la pile", "#ffa53a");
  lignes.forEach(([f, t, c], i) => { const y = 26 + i * 40; s += RC(40, y, 240, 34, c) + TX(52, y + 22, f, c, "start", 13) + TX(272, y + 22, t, "#fff", "end", 12); });
  s += TX(160, 206, "premier appel (en bas)", "#ffa53a");
  return SV(320, 215, s);
})();

// Figure : arbre des appels de fib(4)
const FIG_FIB = (() => {
  const nodes = []; const edges = [];
  const build = (n, x, y, w) => { const id = nodes.length; nodes.push([n, x, y]); if (n > 1) { const a = build(n - 1, x - w, y + 48, w / 2), b = build(n - 2, x + w, y + 48, w / 2); edges.push([id, a], [id, b]); } return id; };
  build(4, 160, 22, 80);
  let s = edges.map(([a, b]) => LN(nodes[a][1], nodes[a][2] + 9, nodes[b][1], nodes[b][2] - 12, "#777", 1.2)).join("");
  s += nodes.map(([n, x, y]) => TX(x, y + 4, `fib(${n})`, n === 2 ? "#ffa53a" : n <= 1 ? "#35d07f" : "#4ea4ff", "middle", 12)).join("");
  return SV(320, 200, s);
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "nom Python" }, { c: "v", x: "complexité" }];

export default {
  id: "i-dicho",
  module: "cpge",
  matiere: "Informatique",
  titre: "Dichotomie et récursivité",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 6,
  prerequis: ["Python : bases, recherche séquentielle (étape 1)", "Niveau bac : logarithme, puissances de 2", "Réels et suites : suites adjacentes (utile pour la dichotomie)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Chercher un mot dans un dictionnaire papier : on ne lit pas toutes les pages, on ouvre au milieu et on élimine la moitié qui ne convient pas. C'est la **dichotomie**. Elle transforme une recherche en 1 000 000 d'étapes en une recherche en 20 étapes." },
    { t: "intro", x: "La **récursivité** est une autre façon de penser : une fonction qui s'appelle elle-même sur un problème plus petit. Elle donne des programmes courts et naturels (dichotomie, puissance rapide, tri fusion), à condition de bien comprendre la **pile d'appels** et de savoir prouver que le calcul s'arrête." },
    { t: "liste", items: ["Écrire une recherche dichotomique dans une liste triée", "Prouver la terminaison (variant) et la correction (invariant)", "Estimer le nombre de tours : complexité logarithmique", "Écrire une fonction récursive avec un cas de base", "Suivre la pile d'appels", "Programmer l'exponentiation rapide", "Repérer les récursions trop coûteuses"] },
  ],
  notions: [
    {
      id: "recherche",
      titre: "Recherche dichotomique dans une liste triée",
      cartes: [
        [
          { t: "def", x: "La [r]recherche dichotomique[/r] cherche x dans une liste L **triée** dans l'ordre croissant. On regarde l'élément du milieu : s'il vaut x, c'est fini ; s'il est plus petit que x, on cherche à droite ; sinon, on cherche à gauche." },
          { t: "expl", x: "On garde deux indices : [o]g[/o] (gauche) et [o]d[/o] (droite). La zone de recherche est formée des éléments d'indices g à d. Le milieu est m = ⌊{{g + d/2}}⌋ (quotient entier en Python)." },
          code(
            "def recherche_dicho(L, x):",
            "    \"\"\"L est une liste triée dans l'ordre croissant.",
            "    Renvoie un indice i tel que L[i] == x, ou None si x n'est pas dans L.\"\"\"",
            "    g, d = 0, len(L) - 1",
            "    while g <= d:",
            "        m = (g + d) // 2",
            "        if L[m] == x:",
            "            return m",
            "        elif L[m] < x:",
            "            g = m + 1      # x ne peut être qu'à droite de m",
            "        else:",
            "            d = m - 1      # x ne peut être qu'à gauche de m",
            "    return None",
            "",
            "L = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]",
            "print(recherche_dicho(L, 23))   # affiche : 5",
            "print(recherche_dicho(L, 7))    # affiche : None",
          ),
        ],
        [
          { t: "figure", svg: FIG_DICHO, legende: "Recherche de 23 : la zone (cases blanches) est coupée en deux à chaque tour. Le milieu m est en orange. Au 3e tour, L[m] = 23 : on renvoie 5." },
          { t: "expl", x: "Le test g ≤ d est important : quand g = d, il reste **un** élément à examiner. La boucle s'arrête quand la zone est vide (g > d) : x n'est pas dans la liste." },
          { t: "expl", x: "Si la liste n'est pas triée, l'algorithme peut répondre « absent » alors que x est présent : en éliminant une moitié, on suppose que tous ses éléments sont du mauvais côté de x." },
          { t: "expl", x: "Si x apparaît plusieurs fois, la fonction renvoie **un** indice de x, pas forcément le premier." },
        ],
      ],
      minitest: [
        { id: "rd1", type: "calcul", niveau: "revision", gen: () => { const L = listeTriee(R(7, 12)); const x = pick(L); const r = dicho(L, x); return { enonce: `Avec la fonction recherche_dicho du cours, combien de tours de boucle faut-il pour trouver ${x} dans la liste ${pyl(L)} ?`, reponse: `${r.ms.length}`, explication: `Les milieux examinés sont les indices ${r.ms.join(", ")} (valeurs ${r.ms.map((m) => L[m]).join(", ")}). Le dernier contient ${x} : ${r.ms.length} tour${r.ms.length > 1 ? "s" : ""}.` }; } },
        { id: "rd2", type: "vf", niveau: "revision", variants: [
          { enonce: "La recherche dichotomique fonctionne aussi sur une liste non triée.", reponse: false, explication: "Elle élimine une moitié en supposant la liste triée. Exemple : chercher 1 dans [5, 9, 1] examine 9, puis 5, et répond « absent »." },
          { enonce: "Si x apparaît plusieurs fois dans L, recherche_dicho renvoie toujours le plus petit indice de x.", reponse: false, explication: "Elle renvoie le premier milieu qui contient x. Dans [7, 7, 7], le premier milieu est l'indice 1, pas 0." },
          { enonce: "Dans recherche_dicho, quand g = d, il reste encore un élément à examiner.", reponse: true, explication: "La zone contient alors l'unique élément d'indice g : c'est pour cela que la condition est g ≤ d et non g < d." },
        ] },
        { id: "rd3", type: "completer", niveau: "revision", variants: [
          { enonce: "Dans la recherche dichotomique, si L[m] < x, on exécute ___ .", choix: ["g = m + 1", "g = m", "d = m - 1", "d = m"], correct: 0, explication: "L[m] est trop petit : x ne peut être qu'à droite de m, et m lui-même est exclu." },
          { enonce: "Dans la recherche dichotomique, si L[m] > x, on exécute ___ .", choix: ["d = m - 1", "d = m", "g = m + 1", "g = m"], correct: 0, explication: "L[m] est trop grand : x ne peut être qu'à gauche de m, et m lui-même est exclu." },
        ] },
      ],
    },
    {
      id: "terminaison",
      titre: "Terminaison, correction et complexité",
      cartes: [
        [
          { t: "def", x: "Un [r]variant[/r] de boucle est une quantité **entière**, **positive**, qui **décroît strictement** à chaque tour. S'il en existe un, la boucle s'arrête forcément (on ne peut pas descendre indéfiniment dans ℕ)." },
          { t: "expl", x: "Pour la dichotomie, le variant est d − g + 1, le nombre d'éléments de la zone. À chaque tour, soit on renvoie m, soit on enlève au moins l'élément m de la zone : la taille diminue d'au moins 1." },
          { t: "def", x: "Un [r]invariant[/r] de boucle est une propriété vraie avant la boucle et conservée par chaque tour. Il sert à prouver la **correction** (le résultat est le bon)." },
          { t: "expl", x: "Invariant de la dichotomie : « si x est dans L, alors x est parmi les éléments d'indices g à d ». En sortie de boucle, la zone est vide, donc x n'est pas dans L : renvoyer None est correct." },
        ],
        [
          { t: "def", x: "[v]Complexité[/v] : à chaque tour, la zone est au moins coupée en deux. Pour une liste de n éléments, le nombre de tours est au plus ⌊log_{2} n⌋ + 1 (le nombre de chiffres de n en binaire)." },
          { t: "cases", items: ["n = 10 : au plus 4 tours", "n = 1000 : au plus 10 tours", "n = 10^{6} : au plus 20 tours", "n = 10^{9} : au plus 30 tours"] },
          { t: "expl", x: "On dit que la complexité est [v]logarithmique[/v], en O(log n). La recherche séquentielle, elle, est [v]linéaire[/v], en O(n) : jusqu'à 10^{6} comparaisons pour n = 10^{6}." },
          code(
            "def nb_tours(L, x):",
            "    g, d, tours = 0, len(L) - 1, 0",
            "    while g <= d:",
            "        tours += 1",
            "        m = (g + d) // 2",
            "        if L[m] == x:",
            "            return tours",
            "        elif L[m] < x:",
            "            g = m + 1",
            "        else:",
            "            d = m - 1",
            "    return tours",
            "",
            "L = list(range(1000))",
            "print(nb_tours(L, 1000))   # affiche : 10  (x absent, plus grand que tout)",
          ),
        ],
      ],
      minitest: [
        { id: "te1", type: "calcul", niveau: "revision", gen: () => { const n = pick([R(5, 60), R(100, 900), R(1000, 5000)]); return { enonce: `Une liste triée contient ${n} éléments. Au plus combien de tours de boucle fait la recherche dichotomique ?`, reponse: `${nbBits(n)}`, explication: `Au plus ⌊log_{2} n⌋ + 1 tours, soit le nombre de chiffres de ${n} en binaire (${n.toString(2)}) : ${nbBits(n)}. En effet 2^{${nbBits(n) - 1}} = ${2 ** (nbBits(n) - 1)} ≤ ${n} < 2^{${nbBits(n)}} = ${2 ** nbBits(n)}.` }; } },
        { id: "te2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quel variant prouve que la boucle de recherche_dicho s'arrête ?", options: ["d − g + 1, la taille de la zone de recherche", "m, l'indice du milieu", "g, l'indice de gauche", "x, la valeur cherchée"], correct: 0, explication: "d − g + 1 est un entier positif (tant que g ≤ d) qui diminue d'au moins 1 à chaque tour.", pourquoi: { 1: "m peut augmenter (quand on part à droite).", 2: "g augmente ou reste fixe : il ne décroît pas.", 3: "x ne change jamais." } },
          { enonce: "Une boucle fait : tant que n > 0, remplacer n par le quotient entier de n par 2 (n entier positif au départ). Quel est un variant de cette boucle ?", options: ["n", "1 (une constante)", "−n", "le nombre de tours déjà faits"], correct: 0, explication: "n est un entier positif qui décroît strictement : le quotient entier de n par 2 est < n quand n > 0.", pourquoi: { 1: "Une constante ne décroît pas.", 2: "−n est négatif et croît.", 3: "Ce nombre augmente à chaque tour." } },
        ] },
        { id: "te3", type: "vf", niveau: "revision", variants: [
          { enonce: "Si on remplace « g = m + 1 » par « g = m » dans recherche_dicho, la boucle peut ne jamais s'arrêter.", reponse: true, explication: "Avec L = [1, 2] et x = 3 : g = 0, d = 1, m = 0, L[m] < x donc g = 0 à nouveau… la zone ne rétrécit plus." },
          { enonce: "La recherche dichotomique a une complexité linéaire en la taille de la liste.", reponse: false, explication: "Elle est logarithmique : au plus ⌊log_{2} n⌋ + 1 tours." },
          { enonce: "Un variant doit être un entier positif qui décroît strictement à chaque tour.", reponse: true, explication: "C'est la définition : une suite strictement décroissante d'entiers positifs est finie." },
        ] },
      ],
    },
    {
      id: "recursivite",
      titre: "Fonctions récursives",
      cartes: [
        [
          { t: "def", x: "Une fonction est [r]récursive[/r] si elle s'appelle elle-même. Elle contient toujours : un [r]cas de base[/r], traité sans appel récursif, et un ou plusieurs [r]appels récursifs[/r] sur un problème **plus petit**." },
          code(
            "def fact(n):",
            "    if n == 0:                 # cas de base",
            "        return 1",
            "    return n * fact(n - 1)     # appel récursif sur n - 1",
            "",
            "print(fact(5))   # affiche : 120",
          ),
          { t: "expl", x: "Terminaison : n diminue de 1 à chaque appel, donc on finit par atteindre le cas de base n = 0 (pour n entier ≥ 0). Correction : par récurrence sur n, fact(n) renvoie bien n!." },
          { t: "expl", x: "C'est exactement le principe d'une démonstration par récurrence : l'initialisation est le cas de base, l'hérédité est l'appel récursif." },
        ],
        [
          { t: "expl", x: "La recherche dichotomique s'écrit naturellement de façon récursive : on passe les bornes g et d en paramètres." },
          code(
            "def dicho_rec(L, x, g, d):",
            "    if g > d:                    # zone vide : x est absent",
            "        return None",
            "    m = (g + d) // 2",
            "    if L[m] == x:",
            "        return m",
            "    elif L[m] < x:",
            "        return dicho_rec(L, x, m + 1, d)",
            "    else:",
            "        return dicho_rec(L, x, g, m - 1)",
            "",
            "L = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]",
            "print(dicho_rec(L, 72, 0, len(L) - 1))   # affiche : 8",
          ),
          { t: "expl", x: "Erreurs fréquentes : oublier le cas de base, ou faire un appel sur un problème qui n'est pas plus petit. Python s'arrête alors avec une [o]RecursionError[/o]." },
        ],
      ],
      minitest: [
        { id: "rc1", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 5), b = R(2, 3), c = R(-3, 3), k = R(2, 4); let v = a; for (let i = 0; i < k; i++) v = b * v + c; const cc = c === 0 ? "" : c > 0 ? ` + ${c}` : ` - ${-c}`; return { enonce: `Que renvoie f(${k}) ?`, figure: code("def f(n):", "    if n == 0:", `        return ${a}`, `    return ${b} * f(n - 1)${cc}`), reponse: `${v}`, explication: `On remonte depuis le cas de base : f(0) = ${a}${Array.from({ length: k }, (_, i) => { let w = a; for (let j = 0; j <= i; j++) w = b * w + c; return `, f(${i + 1}) = ${w}`; }).join("")}.` }; } },
        { id: "rc2", type: "qcm", niveau: "revision", variants: [
          { enonce: "On oublie le cas de base dans une fonction récursive. Que se passe-t-il le plus souvent ?", options: ["Les appels s'enchaînent sans fin, et Python s'arrête avec une RecursionError", "La fonction renvoie 0", "La fonction renvoie None", "Python ignore l'appel récursif"], correct: 0, explication: "Sans cas de base, chaque appel en lance un autre. Python limite la profondeur (1000 appels par défaut) et lève une RecursionError.", pourquoi: { 1: "Aucune valeur n'est jamais renvoyée : on n'arrive jamais au bout.", 2: "None est renvoyé par une fonction qui se termine sans return ; ici, elle ne se termine pas." } },
          { enonce: "On définit g(n) : si n == 0, renvoyer 0 ; sinon renvoyer g(n − 2) + 1. Quels appels se terminent ?", options: ["g(4)", "g(6)", "g(3)", "g(−2)"], correct: [0, 1], explication: "Pour n pair positif, n − 2, n − 4, … finit par valoir 0. Pour n impair ou négatif, on saute le cas de base et on descend sans fin.", pourquoi: { 2: "3, 1, −1, −3… ne passe jamais par 0.", 3: "−2, −4, −6… s'éloigne de 0." } },
        ] },
        { id: "rc3", type: "vf", niveau: "revision", variants: [
          { enonce: "Une fonction récursive doit toujours contenir au moins un cas traité sans appel récursif.", reponse: true, explication: "C'est le cas de base : sans lui, les appels ne s'arrêtent jamais." },
          { enonce: "Pour prouver qu'une fonction récursive est correcte, on raisonne souvent par récurrence.", reponse: true, explication: "Le cas de base correspond à l'initialisation, l'appel récursif à l'hérédité." },
        ] },
      ],
    },
    {
      id: "pile",
      titre: "La pile d'appels",
      cartes: [
        [
          { t: "def", x: "Chaque appel de fonction crée un **contexte** (ses paramètres et ses variables locales), rangé dans la [r]pile d'appels[/r]. Le dernier appel lancé est le premier terminé : « dernier entré, premier sorti »." },
          { t: "figure", svg: FIG_PILE, legende: "Pendant le calcul de fact(3) : quatre appels sont empilés. Chacun a son propre n et attend le résultat de celui du dessus." },
          { t: "expl", x: "Ensuite, la pile se vide dans l'autre sens : fact(0) renvoie 1, puis fact(1) renvoie 1 × 1 = 1, fact(2) renvoie 2 × 1 = 2, et fact(3) renvoie 3 × 2 = 6." },
        ],
        [
          code(
            "def fact_trace(n, prof=0):",
            "    print(\"  \" * prof + \"appel fact(\" + str(n) + \")\")",
            "    if n == 0:",
            "        r = 1",
            "    else:",
            "        r = n * fact_trace(n - 1, prof + 1)",
            "    print(\"  \" * prof + \"fact(\" + str(n) + \") renvoie \" + str(r))",
            "    return r",
            "",
            "fact_trace(2)",
            "# affiche :",
            "# appel fact(2)",
            "#   appel fact(1)",
            "#     appel fact(0)",
            "#     fact(0) renvoie 1",
            "#   fact(1) renvoie 1",
            "# fact(2) renvoie 2",
          ),
          { t: "expl", x: "La pile occupe de la mémoire : fact(n) empile n + 1 appels. Python limite la profondeur à 1000 par défaut (valeur donnée par [o]sys.getrecursionlimit()[/o]) : fact(5000) provoque une [o]RecursionError[/o], alors qu'une boucle for calculerait 5000! sans problème." },
          { t: "expl", x: "Il ne faut pas confondre le **nombre total d'appels** (qui mesure le temps de calcul) et la **profondeur maximale de la pile** (qui mesure la mémoire). Pour fact, les deux valent n + 1." },
        ],
      ],
      minitest: [
        { id: "pi1", type: "qcm", niveau: "revision", gen: () => { const k = R(3, 9); return { enonce: `On lance fact(${k}). Au moment où fact(0) s'exécute, combien d'appels de fact sont dans la pile (fact(0) compris) ?`, options: [`${k + 1}`, `${k}`, "1", `${2 * k}`], correct: 0, explication: `fact(${k}), fact(${k - 1}), …, fact(0) : cela fait ${k + 1} appels empilés, aucun n'est encore terminé.`, pourquoi: { 1: "N'oublie pas fact(0) lui-même (ou fact(" + k + "), l'appel initial).", 2: "Les appels précédents ne sont pas terminés : ils attendent dans la pile." } }; } },
        { id: "pi2", type: "vf", niveau: "revision", variants: [
          { enonce: "La pile d'appels fonctionne selon le principe « dernier entré, premier sorti ».", reponse: true, explication: "L'appel le plus récent doit se terminer avant que celui qui l'a lancé puisse continuer." },
          { enonce: "Tous les appels récursifs d'une fonction partagent les mêmes variables locales.", reponse: false, explication: "Chaque appel a son propre contexte : le n de fact(3) et le n de fact(2) sont deux variables différentes." },
          { enonce: "En Python, fact(5000) écrite récursivement provoque une RecursionError avec les réglages par défaut.", reponse: true, explication: "Il faudrait 5001 appels empilés, au-delà de la limite par défaut de 1000." },
        ] },
      ],
    },
    {
      id: "expo",
      titre: "Exponentiation rapide",
      cartes: [
        [
          { t: "def", x: "[r]Exponentiation rapide[/r] : pour calculer x^{n}, on utilise x^{2k} = (x^{k})^{2} et x^{2k+1} = x × (x^{k})^{2}. On divise n par 2 à chaque étape, au lieu de lui retirer 1." },
          code(
            "def puissance(x, n):",
            "    \"\"\"Calcule x puissance n (n entier >= 0) par exponentiation rapide.\"\"\"",
            "    if n == 0:",
            "        return 1",
            "    y = puissance(x, n // 2)",
            "    if n % 2 == 0:",
            "        return y * y",
            "    else:",
            "        return x * y * y",
            "",
            "print(puissance(3, 13))   # affiche : 1594323",
          ),
          { t: "cases", items: ["puissance(3, 13) appelle puissance(3, 6)", "puissance(3, 6) appelle puissance(3, 3)", "puissance(3, 3) appelle puissance(3, 1)", "puissance(3, 1) appelle puissance(3, 0), qui renvoie 1"] },
        ],
        [
          { t: "expl", x: "Pour n ≥ 1, il y a ⌊log_{2} n⌋ + 2 appels (n, puis les quotients successifs par 2 jusqu'à 0), et au plus 2 multiplications par appel. Le nombre de multiplications est en [v]O(log n)[/v]." },
          { t: "cases", items: ["méthode naïve : n multiplications (n = 13 : 13 avec la boucle ci-dessous)", "puissance rapide pour n = 13 : 7 multiplications", "n = 10^{6} : 10^{6} multiplications contre 27 (au plus 40 d'après la majoration)"] },
          code(
            "def puissance_naive(x, n):",
            "    p = 1",
            "    for _ in range(n):",
            "        p = p * x",
            "    return p",
          ),
          { t: "expl", x: "Version itérative (sans récursion) : on lit les chiffres binaires de n. Si le chiffre courant vaut 1, on multiplie le résultat par x ; puis on élève x au carré et on divise n par 2." },
          code(
            "def puissance_iter(x, n):",
            "    res = 1",
            "    while n > 0:",
            "        if n % 2 == 1:",
            "            res = res * x",
            "        x = x * x",
            "        n = n // 2",
            "    return res",
            "",
            "print(puissance_iter(3, 13))   # affiche : 1594323",
          ),
        ],
      ],
      minitest: [
        { id: "ep1", type: "calcul", niveau: "revision", gen: () => { const n = R(5, 200); const t = appelsPuissance(n); return { enonce: `Combien d'appels à puissance (appel initial compris) l'instruction puissance(2, ${n}) provoque-t-elle ?`, reponse: `${t.length}`, explication: `Les valeurs de n successives sont ${t.join(", ")} : ${t.length} appels.` }; } },
        { id: "ep2", type: "qcm", niveau: "revision", gen: () => { const n = R(9, 60); const t = appelsPuissance(n); const sansZero = t.slice(0, -1); const haut = [n]; let k = n; while (k > 1) { k = Math.ceil(k / 2); haut.push(k); } haut.push(0); const moins = [n, n - 1, n - 2, "…", 0]; return { enonce: `Quelles sont les valeurs successives de n dans les appels de puissance(x, ${n}) ?`, options: opts(t.join(", "), [sansZero.join(", "), haut.join(", "), moins.join(", ")], [t.slice(1).join(", "), [n, ...t.slice(2)].join(", ")]), correct: 0, explication: `On prend à chaque fois le quotient entier par 2, jusqu'à 0 : ${t.join(", ")}.`, pourquoi: { 1: "L'appel avec n = 1 lance encore l'appel avec n = 0 (le cas de base)." } }; } },
        { id: "ep3", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour n = 2k pair, x^{n} = (x^{k})^{2}.", reponse: true, explication: "x^{2k} = x^{k} × x^{k}." },
          { enonce: "L'exponentiation rapide fait un nombre de multiplications proportionnel à n.", reponse: false, explication: "Il est proportionnel à log n : au plus 2(⌊log_{2} n⌋ + 1)." },
        ] },
      ],
    },
    {
      id: "pieges",
      titre: "Coût d'une récursion : l'exemple de Fibonacci",
      cartes: [
        [
          { t: "def", x: "Suite de Fibonacci : F_{0} = 0, F_{1} = 1 et F_{n} = F_{n−1} + F_{n−2}. La traduction directe en fonction récursive est correcte, mais **très lente**." },
          code(
            "def fib(n):",
            "    if n <= 1:",
            "        return n",
            "    return fib(n - 1) + fib(n - 2)",
            "",
            "print(fib(10))   # affiche : 55",
          ),
          { t: "figure", svg: FIG_FIB, legende: "Arbre des appels de fib(4) : 9 appels. fib(2) (en orange) est calculé deux fois, fib(1) trois fois." },
          { t: "expl", x: "Le nombre d'appels A_{n} vérifie A_{n} = 1 + A_{n−1} + A_{n−2}, et on montre que A_{n} = 2F_{n+1} − 1. Il croît comme une suite géométrique de raison environ 1,618 : la complexité est [v]exponentielle[/v]. fib(30) fait déjà 2 692 537 appels." },
        ],
        [
          { t: "expl", x: "Remède : une boucle qui garde les deux derniers termes. Elle fait n tours : complexité [v]linéaire[/v]. (En 2e année, on verra la mémoïsation, qui garde la récursion en stockant les résultats déjà calculés.)" },
          code(
            "def fib_iter(n):",
            "    a, b = 0, 1          # a = F(k), b = F(k + 1)",
            "    for _ in range(n):",
            "        a, b = b, a + b",
            "    return a",
            "",
            "print(fib_iter(30))   # affiche : 832040",
          ),
          { t: "expl", x: "Autre piège : les tranches. Dans une fonction qui renvoie L[0] + somme(L[1:]), chaque [o]L[1:][/o] **copie** la liste. Pour n éléments, on copie n − 1, puis n − 2, … éléments : le coût total devient quadratique, en O(n^{2}). On préfère passer un indice en paramètre." },
        ],
      ],
      minitest: [
        { id: "fi1", type: "calcul", niveau: "revision", gen: () => { const n = R(3, 12); return { enonce: `Combien d'appels à fib (appel initial compris) provoque fib(${n}) avec la version récursive du cours ?`, reponse: `${appelsFib(n)}`, explication: `A_{0} = A_{1} = 1 et A_{n} = 1 + A_{n−1} + A_{n−2}. On trouve A_{${n}} = ${appelsFib(n)} (= 2F_{${n + 1}} − 1).` }; } },
        { id: "fi2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Pourquoi la version récursive directe de fib est-elle si lente ?", options: ["Elle recalcule de nombreuses fois les mêmes valeurs", "Les additions de grands entiers sont lentes", "Python interdit plus de 30 appels", "Le cas de base est faux"], correct: 0, explication: "fib(n − 2) est calculé une fois directement et une fois à l'intérieur de fib(n − 1), et ainsi de suite : le travail est dupliqué à chaque niveau.", pourquoi: { 1: "Même pour de petits nombres, le nombre d'appels explose.", 3: "Le cas de base est correct : la fonction donne le bon résultat, mais lentement." } },
          { enonce: "Quelle est la complexité de fib_iter(n) ?", options: ["Linéaire : n tours de boucle", "Logarithmique", "Exponentielle", "Constante"], correct: 0, explication: "La boucle fait exactement n tours, chacun en temps constant.", pourquoi: { 2: "C'est la version récursive naïve qui est exponentielle." } },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Dérouler une recherche dichotomique",
      enonce: [{ t: "texte", x: "L = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]. Donne, tour par tour, les valeurs de g, d et m lors de l'appel recherche_dicho(L, 60), puis le résultat renvoyé." }],
      corrige: [
        { t: "cases", items: ["tour 1 : g = 0, d = 9, m = 4, L[m] = 16 < 60 donc g = 5", "tour 2 : g = 5, d = 9, m = 7, L[m] = 56 < 60 donc g = 8", "tour 3 : g = 8, d = 9, m = 8, L[m] = 72 > 60 donc d = 7", "fin : g = 8 > d = 7, la zone est vide"] },
        { t: "formule", x: "recherche_dicho(L, 60) renvoie None, après 3 tours" },
        { t: "texte", x: "Vérification : 60 n'est pas dans L, et il se trouverait entre 56 (indice 7) et 72 (indice 8) : c'est bien là que la zone s'est refermée. Avec n = 10, on a au plus ⌊log_{2} 10⌋ + 1 = 4 tours : 3 ≤ 4." },
      ],
    },
    {
      titre: "Exercice 2 — Dichotomie sur une fonction (lien avec le TVI)",
      enonce: [
        { t: "texte", x: "La fonction f(x) = x^{2} − 2 est continue, f(1) < 0 et f(2) > 0 : elle s'annule sur [1 ; 2] (en √2).\n1) Écris une fonction zero_dicho(f, a, b, eps) qui renvoie un intervalle de longueur au plus eps contenant un zéro de f.\n2) Combien de tours fait-elle pour a = 1, b = 2, eps = 10^{−3} ?" },
      ],
      corrige: [
        { t: "expl", x: "1) On coupe l'intervalle en deux et on garde la moitié où f change de signe (c'est le TVI qui garantit qu'un zéro s'y trouve)." },
        code(
          "def zero_dicho(f, a, b, eps):",
          "    \"\"\"f continue, f(a) et f(b) de signes contraires.",
          "    Renvoie (a, b) avec b - a <= eps et un zéro de f dans [a, b].\"\"\"",
          "    while b - a > eps:",
          "        m = (a + b) / 2",
          "        if f(a) * f(m) <= 0:",
          "            b = m",
          "        else:",
          "            a = m",
          "    return a, b",
          "",
          "def f(x):",
          "    return x ** 2 - 2",
          "",
          "print(zero_dicho(f, 1, 2, 1e-3))   # affiche : (1.4140625, 1.4150390625)",
        ),
        { t: "expl", x: "2) Après k tours, la longueur vaut {{1|2^{k}}}. On veut {{1|2^{k}}} ≤ 10^{−3}, soit 2^{k} ≥ 1000 : le plus petit k est 10 (2^{10} = 1024)." },
        { t: "formule", x: "10 tours, et 1,4140625 ≤ √2 ≤ 1,4150390625" },
        { t: "texte", x: "Vérification : √2 ≈ 1,41421, bien dans l'intervalle, de longueur {{1/1024}} ≈ 0,00098 ≤ 0,001. Les bornes a et b forment deux suites adjacentes." },
      ],
    },
    {
      titre: "Exercice 3 — Somme des chiffres, en récursif",
      enonce: [{ t: "texte", x: "1) Écris une fonction récursive somme_chiffres(n) qui renvoie la somme des chiffres d'un entier n ≥ 0.\n2) Justifie qu'elle se termine et compte les appels pour n = 2026." }],
      corrige: [
        { t: "expl", x: "1) Le dernier chiffre de n est le reste de n par 10 ; les autres chiffres sont ceux du quotient entier de n par 10. Cas de base : un nombre à un seul chiffre (n < 10)." },
        code(
          "def somme_chiffres(n):",
          "    if n < 10:                  # un seul chiffre",
          "        return n",
          "    return n % 10 + somme_chiffres(n // 10)",
          "",
          "print(somme_chiffres(2026))   # affiche : 10",
        ),
        { t: "expl", x: "2) Pour n ≥ 10, le quotient entier de n par 10 est un entier positif strictement plus petit que n : on finit par passer sous 10 et atteindre le cas de base." },
        { t: "cases", items: ["somme_chiffres(2026) = 6 + somme_chiffres(202)", "somme_chiffres(202) = 2 + somme_chiffres(20)", "somme_chiffres(20) = 0 + somme_chiffres(2)", "somme_chiffres(2) = 2 (cas de base)"] },
        { t: "formule", x: "4 appels (autant que de chiffres), résultat 6 + 2 + 0 + 2 = 10" },
      ],
    },
    {
      titre: "Exercice 4 — Exponentiation rapide à la main",
      enonce: [{ t: "texte", x: "1) Déroule puissance(3, 13) (version récursive du cours) et compte les multiplications.\n2) Compare avec puissance_naive(3, 13).\n3) Combien d'appels récursifs pour n = 10^{6} ?" }],
      corrige: [
        { t: "expl", x: "1) Les appels se font avec n = 13, 6, 3, 1, 0. On remonte depuis le cas de base :" },
        { t: "cases", items: ["n = 0 : renvoie 1", "n = 1 (impair) : 3 × 1 × 1 = 3, soit 2 multiplications", "n = 3 (impair) : 3 × 3 × 3 = 27, soit 2 multiplications", "n = 6 (pair) : 27 × 27 = 729, soit 1 multiplication", "n = 13 (impair) : 3 × 729 × 729 = 1 594 323, soit 2 multiplications"] },
        { t: "formule", x: "3^{13} = 1 594 323 avec 2 + 2 + 1 + 2 = 7 multiplications" },
        { t: "expl", x: "2) puissance_naive fait 13 multiplications (une par tour de boucle). Le gain est modeste ici, mais énorme pour n grand." },
        { t: "expl", x: "3) 10^{6} s'écrit avec 20 chiffres en binaire (2^{19} = 524 288 ≤ 10^{6} < 2^{20}). Il y a donc 20 appels avec n ≥ 1, plus l'appel avec n = 0 : 21 appels, contre 10^{6} tours de boucle pour la méthode naïve." },
        { t: "texte", x: "Vérification par Python : puissance(3, 13) == 3 ** 13 renvoie True, et le compteur d'appels donne bien 21 pour n = 10^{6}." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "qcm", niveau: "comprehension", gen: () => { for (;;) { const L = listeTriee(R(9, 15)); const x = Math.random() < 0.7 ? pick(L) : R(1, 99); const r = dicho(L, x), h = dicho(L, x, true); const seq = L.map((_, i) => i).slice(0, (L.indexOf(x) >= 0 ? L.indexOf(x) : L.length - 1) + 1); const o = opts(r.ms.join(", "), [h.ms.join(", "), r.ms.slice(0, -1).join(", "), seq.slice(0, 6).join(", ") + (seq.length > 6 ? ", …" : "")], [r.ms.map((m) => L[m]).join(", ")]); if (o.length < 4 || r.ms.length < 2) continue; return { enonce: `L = ${pyl(L)}. Quels indices m la fonction recherche_dicho(L, ${x}) examine-t-elle, dans l'ordre ?`, options: o, correct: 0, explication: `On part de g = 0 et d = ${L.length - 1}. Milieux successifs : ${r.ms.map((m) => `${m} (L[m] = ${L[m]})`).join(", ")}. ${r.res === null ? "La zone devient vide : x est absent, la fonction renvoie None." : `On trouve ${x} à l'indice ${r.res}.`}`, pourquoi: Object.fromEntries([[o.indexOf(h.ms.join(", ")), "Le milieu est arrondi vers le bas (quotient entier), pas vers le haut."], [o.indexOf(r.ms.slice(0, -1).join(", ")), "Il manque le dernier milieu examiné."]].filter(([k]) => k > 0)) }; } } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const n = pick([R(1000, 9999), R(10 ** 4, 10 ** 5), R(10 ** 5, 10 ** 6)]); return { enonce: `Au pire, combien de tours de boucle fait recherche_dicho sur une liste triée de ${n} éléments ?`, reponse: `${nbBits(n)}`, explication: `2^{${nbBits(n) - 1}} = ${2 ** (nbBits(n) - 1)} ≤ ${n} < 2^{${nbBits(n)}} : au plus ⌊log_{2} n⌋ + 1 = ${nbBits(n)} tours. Le pire cas est atteint par exemple quand x est plus grand que tous les éléments et que la zone de droite est la plus grande.` }; } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Dans recherche_dicho, on écrit « while g < d » au lieu de « while g <= d ». Quel est le problème ?", figure: code("g, d = 0, len(L) - 1", "while g < d:", "    m = (g + d) // 2", "    ..."), options: ["Quand il reste un seul élément (g = d), il n'est pas examiné : on peut répondre None alors que x est présent", "La boucle peut ne jamais s'arrêter", "La fonction renvoie toujours None", "Aucun problème"], correct: 0, explication: "Exemple : L = [5] et x = 5. Au départ g = d = 0 : on n'entre pas dans la boucle, on renvoie None.", pourquoi: { 1: "La zone diminue toujours d'au moins 1 : la boucle s'arrête.", 2: "Si x est au milieu dès le premier tour, il est trouvé.", 3: "Le cas g = d est mal traité." } },
      { enonce: "On remplace « g = m + 1 » par « g = m ». Quel est le problème ?", figure: code("    elif L[m] < x:", "        g = m"), options: ["La boucle peut ne jamais s'arrêter", "Quand g = d, l'élément n'est pas examiné", "La fonction renvoie un mauvais indice", "Aucun problème"], correct: 0, explication: "Avec L = [1, 2] et x = 3 : g = 0, d = 1, m = 0 et L[m] < x, donc g reste 0. La zone ne rétrécit plus : le variant d − g + 1 ne décroît pas.", pourquoi: { 2: "Quand la fonction renvoie un indice m, on a bien L[m] == x.", 3: "Le variant ne décroît plus strictement." } },
      { enonce: "Dans le calcul de m, on remplace la double barre (quotient entier) par une barre simple, comme dans le code ci-dessous. Que se passe-t-il ?", figure: code("    m = (g + d) / 2", "    if L[m] == x:"), options: ["m est un flottant : L[m] provoque une TypeError", "Le résultat est le même", "La boucle ne s'arrête jamais", "m est arrondi automatiquement à l'entier inférieur"], correct: 0, explication: "La barre simple donne toujours un float (par exemple 4.5 ou même 4.0), et un indice de liste doit être un entier : « list indices must be integers or slices, not float ».", pourquoi: { 1: "Même quand g + d est pair, le résultat est un float, par exemple 4.0.", 3: "Python n'arrondit jamais seul : il faut la double barre (quotient entier)." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const n = R(5, 100); const t = appelsPuissance(n).filter((k) => k > 0); return { enonce: `Combien de multiplications effectue puissance(x, ${n}) (version récursive du cours) ? On compte 1 multiplication pour y * y et 2 pour x * y * y.`, reponse: `${multsPuissance(n)}`, explication: `Appels avec n ≥ 1 : ${t.join(", ")}. Pairs : 1 multiplication ; impairs : 2. Total : ${t.map((k) => (k % 2 ? 2 : 1)).join(" + ")} = ${multsPuissance(n)} (contre ${n} pour la méthode naïve).` }; } },
    { id: "f5", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Doubler la taille d'une liste triée ajoute au plus un tour à la recherche dichotomique.", reponse: true, explication: "⌊log_{2}(2n)⌋ + 1 = ⌊log_{2} n⌋ + 2 : un tour de plus." },
      { enonce: "Le nombre d'appels de fib(n) récursive est égal à F_{n}.", reponse: false, explication: "Il vaut 2F_{n+1} − 1, bien plus que F_{n} : par exemple 9 appels pour fib(4) = 3." },
      { enonce: "La profondeur maximale de la pile pour fib(n) récursive (n ≥ 1) est n.", reponse: true, explication: "La plus longue chaîne d'appels est fib(n), fib(n − 1), …, fib(1) : n appels empilés, même si le nombre total d'appels est exponentiel." },
      { enonce: "Une fonction récursive qui fait deux appels sur n − 1 a un nombre d'appels proportionnel à n.", reponse: false, explication: "A_{n} = 1 + 2A_{n−1} donne A_{n} = 2^{n+1} − 1 (avec A_{0} = 1) : c'est exponentiel." },
    ] },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const n = R(13, 20); return { enonce: `fib(${n - 1}) (version récursive) provoque ${appelsFib(n - 1)} appels et fib(${n - 2}) en provoque ${appelsFib(n - 2)}. Combien d'appels provoque fib(${n}) ?`, reponse: `${appelsFib(n)}`, explication: `A_{${n}} = 1 + A_{${n - 1}} + A_{${n - 2}} = 1 + ${appelsFib(n - 1)} + ${appelsFib(n - 2)} = ${appelsFib(n)}. Le « 1 » compte l'appel fib(${n}) lui-même.` }; } },
    { id: "f7", type: "calcul", niveau: "comprehension", gen: () => { const L = pick([1, 2, 4, 8]), p = R(2, 6); let k = 0, l = L; while (l > 10 ** -p) { l /= 2; k++; } return { enonce: `On applique zero_dicho (exercice 2) sur un intervalle de longueur ${L} avec eps = 10^{−${p}}. Combien de tours de boucle fait-elle ?`, reponse: `${k}`, explication: `Après k tours, la longueur vaut {{${L}|2^{k}}}. On cherche le plus petit k tel que {{${L}|2^{k}}} ≤ 10^{−${p}}, c'est-à-dire 2^{k} ≥ ${L} × 10^{${p}} = ${L * 10 ** p} : k = ${k} (2^{${k}} = ${2 ** k}).` }; } },
    { id: "f8", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque algorithme à sa complexité (en nombre d'opérations, n = taille ou exposant).", paires: [["recherche séquentielle", "linéaire : O(n)"], ["recherche dichotomique", "logarithmique : O(log n)"], ["fib(n) récursive naïve", "exponentielle"], ["fib_iter(n)", "linéaire, avec seulement 2 variables : n tours"]], explication: "Dichotomie et puissance rapide divisent la taille par 2 ; la récursion double de Fibonacci explose ; les boucles simples sont linéaires." },
      { enonce: "Pour n = 1024, relie chaque calcul à son coût dans le pire cas.", paires: [["recherche séquentielle dans une liste de n éléments", "1024 comparaisons"], ["recherche dichotomique dans une liste de n éléments", "11 tours"], ["puissance(x, n), version rapide", "12 appels"], ["fact(500), version récursive", "501 appels empilés"]], explication: "1024 = 2^{10} a 11 chiffres binaires ; puissance fait un appel de plus (n = 0) ; fact(500) empile fact(500) à fact(0)." },
    ] },
  ],
  verifications: [
    "Tous les extraits de code exécutés avec python3 : les sorties « # affiche : » sont comparées automatiquement à l'exécution réelle (script d'extraction des blocs code).",
    "Les simulations JavaScript des générateurs (indices de la dichotomie, appels de puissance, multiplications, appels de fib) comparées à l'exécution Python des fonctions du cours sur 500 tirages.",
    "Nombre maximal de tours de la dichotomie : formule ⌊log_{2} n⌋ + 1 vérifiée par recherche exhaustive (toutes les valeurs x présentes et absentes) pour n de 1 à 2000.",
    "Exercices : trace de recherche_dicho(L, 60), zero_dicho (10 tours, bornes exactes), somme_chiffres(2026), 3^{13} et ses 7 multiplications, 21 appels pour n = 10^{6} vérifiés par script.",
  ],
  imprecisions: [
    "La mémoïsation est seulement mentionnée (elle relève du programme de 2e année, chapitre dictionnaires et programmation dynamique).",
  ],
};
