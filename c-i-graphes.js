// CPGE — i-graphes. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "i-graphes", matiere: "Informatique", titre: "Graphes et parcours", filieres: ["MPSI", "PTSI"], etape: 10,
  intro: [intro("Un graphe modélise des objets reliés : routes, réseau informatique, amis, états d'un jeu. Les parcours permettent d'explorer et de trouver des chemins.")],
  notions: [
    { id: "vocabulaire", titre: "Vocabulaire et représentations", cartes: [[
      def("Un [r]graphe[/r] est un ensemble de sommets reliés par des arêtes (non orienté) ou des arcs (orienté). Il peut être [r]pondéré[/r]."),
      def("Le [r]degré[/r] d'un sommet est son nombre d'arêtes. La somme des degrés vaut 2 fois le nombre d'arêtes."),
      cases("Matrice d'adjacence : mémoire O(n²), test d'arête en O(1)", "Listes d'adjacence : mémoire O(n + m), parcours des voisins rapide"),
      { t: "code", x: "G = {0: [1, 2], 1: [0, 3], 2: [0], 3: [1]}" },
    ]], minitest: [
      num("v1", "revision", () => { const m = R(5, 40); return { enonce: `Un graphe non orienté a ${m} arêtes. Somme des degrés ?`, reponse: `${2 * m}`, explication: `Chaque arête compte deux fois.` }; }),
      num("v2", "revision", () => { const n = R(4, 12); return { enonce: `Nombre maximal d'arêtes d'un graphe simple non orienté à ${n} sommets ?`, reponse: `${C(n, 2)}`, explication: `C[${n};2] = ${C(n, 2)}.` }; }),
    ] },
    { id: "parcours", titre: "Parcours en largeur et en profondeur", cartes: [[
      def("[r]Largeur (BFS)[/r] : on visite les voisins, puis les voisins des voisins. On utilise une [r]file[/r] (premier entré, premier sorti)."),
      { t: "code", x: "from collections import deque\ndef bfs(G, s):\n    dist = {s: 0}\n    f = deque([s])\n    while f:\n        u = f.popleft()\n        for v in G[u]:\n            if v not in dist:\n                dist[v] = dist[u] + 1\n                f.append(v)\n    return dist" },
      def("[r]Profondeur (DFS)[/r] : on va le plus loin possible avant de revenir. On utilise une [r]pile[/r] ou la récursivité."),
      expl("Le BFS donne les plus courts chemins en nombre d'arêtes. Complexité des deux parcours : O(n + m)."),
    ]], minitest: [
      qcm("p1", "revision", [
        Q("Quelle structure utilise le parcours en largeur ?", ["une file", "une pile", "un arbre binaire de recherche", "un tableau trié"], "Premier entré, premier sorti : on traite par distance croissante.", { 1: "La pile donne un parcours en profondeur.", 2: "Ce n'est pas nécessaire.", 3: "Aucun tri n'est requis." }),
        Q("G = {0:[1,2], 1:[0,3], 2:[0], 3:[1]}. Distance de 0 à 3 ?", ["2", "1", "3", "0"], "0 → 1 → 3.", { 1: "0 et 3 ne sont pas voisins.", 2: "Il existe un chemin de 2 arêtes.", 3: "Ce sont des sommets distincts." }),
      ]),
      vf("p2", "revision", [
        V("Le BFS donne le plus court chemin dans un graphe non pondéré.", true, "Les sommets sont découverts par distance croissante."),
        V("Le DFS donne toujours le plus court chemin.", false, "Il peut trouver d'abord un long détour."),
      ]),
    ] },
    { id: "pcc", titre: "Plus courts chemins pondérés", cartes: [[
      def("[r]Dijkstra[/r] (poids positifs) : on choisit à chaque étape le sommet non traité de plus petite distance, puis on met à jour ses voisins (relâchement)."),
      { t: "code", x: "si d[u] + w(u,v) < d[v]:\n    d[v] = d[u] + w(u,v)" },
      expl("Avec une file de priorité : O((n + m) log n). Des poids négatifs rendent Dijkstra incorrect."),
      def("[r]A*[/r] ajoute une heuristique qui estime la distance restante pour explorer moins de sommets."),
    ]], minitest: [
      num("d1", "revision", () => { const a = R(2, 9), b = R(2, 9), c = R(3, 15); return { enonce: `Arêtes A–B : ${a}, B–C : ${b}, A–C : ${c}. Distance la plus courte de A à C ?`, reponse: `${Math.min(a + b, c)}`, explication: `min(${a} + ${b}, ${c}) = ${Math.min(a + b, c)}.` }; }),
      vf("d2", "revision", [
        V("Dijkstra accepte les poids négatifs.", false, "Un sommet déjà traité pourrait encore être amélioré."),
        V("Avec des poids tous égaux à 1, Dijkstra et BFS donnent les mêmes distances.", true, "La distance est le nombre d'arêtes."),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · BFS à la main", enonce: [texte("Arêtes : 1–2, 1–3, 2–4, 3–4, 4–5. Depuis 1, donne les distances.")], corrige: [expl("d(1) = 0 ; d(2) = d(3) = 1 ; d(4) = 2 ; d(5) = 3.")] },
    { titre: "Exercice 2 · Dijkstra", enonce: [texte("S–A : 4, S–B : 1, B–A : 2, A–T : 1, B–T : 5. Plus court chemin de S à T ?")], corrige: [
      expl("d(B) = 1, puis d(A) = 1 + 2 = 3, puis d(T) = 3 + 1 = 4."), expl("Chemin : S → B → A → T, longueur 4."),
    ] },
    { titre: "Exercice 3 · Connexité", enonce: [texte("Comment savoir si un graphe non orienté est connexe ?")], corrige: [expl("On lance un parcours depuis un sommet : le graphe est connexe si tous les sommets sont visités.")] },
  ],
  testFinal: [
    num("q1", "comprehension", () => { const n = R(5, 30); return { enonce: `Un arbre (graphe connexe sans cycle) a ${n} sommets. Nombre d'arêtes ?`, reponse: `${n - 1}`, explication: `n − 1.` }; }),
    num("q2", "comprehension", () => { const n = R(5, 20); return { enonce: `Graphe complet à ${n} sommets : degré de chaque sommet ?`, reponse: `${n - 1}`, explication: `Relié à tous les autres.` }; }),
    num("q3", "comprehension", () => { const a = R(1, 5), b = R(1, 5), c = R(1, 5); return { enonce: `Chemin S–A (${a}), A–B (${b}), B–T (${c}), et arête directe S–T (${a + b + c + 2}). Distance de S à T ?`, reponse: `${a + b + c}`, explication: `${a} + ${b} + ${c} = ${a + b + c}, plus court que l'arête directe.` }; }),
    num("q4", "comprehension", () => { const n = R(10, 60); return { enonce: `Matrice d'adjacence d'un graphe à ${n} sommets : nombre de cases ?`, reponse: `${n * n}`, explication: `n².` }; }),
    qcm("q5", "comprehension", [
      Q("Pour un graphe creux de grande taille, on préfère :", ["les listes d'adjacence", "la matrice d'adjacence", "un tableau de tous les chemins", "aucune représentation"], "La mémoire est proportionnelle à n + m.", { 1: "Elle prend n² cases presque toutes nulles.", 2: "Il y en a beaucoup trop.", 3: "Il faut bien le représenter." }),
      Q("La matrice d'adjacence d'un graphe non orienté est :", ["symétrique", "diagonale", "triangulaire", "inversible"], "L'arête (i, j) est aussi (j, i).", { 1: "Les arêtes relient des sommets distincts.", 2: "Les deux moitiés sont identiques.", 3: "Pas en général." }),
    ]),
    vf("q6", "comprehension", [
      V("Un parcours doit mémoriser les sommets visités pour éviter de boucler.", true, "Sinon un cycle est parcouru sans fin."),
      V("Le nombre de sommets de degré impair d'un graphe est toujours pair.", true, "La somme des degrés est paire."),
      V("Dans un graphe orienté, s'il y a un chemin de u à v, il y en a un de v à u.", false, "Les arcs ont un sens."),
    ]),
  ],
  verifications: ["BFS et Dijkstra des exercices recalculés ; générateurs tirés 60 fois."],
  imprecisions: ["La détection de cycles et le tri topologique ne sont pas traités."],
};
