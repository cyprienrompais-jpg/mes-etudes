// CPGE — Étape 1 (Informatique commune, MPSI et PTSI) : Python, bases et recherche séquentielle.
// Contenu rédigé par Claude à partir du programme officiel d'informatique commune (2021). Statut : à vérifier par une autre IA.
// Tous les extraits de code ont été exécutés avec python3 (les sorties « # affiche : » sont vérifiées par script).

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const py = (...lignes) => lignes.join("\n");
const code = (...lignes) => ({ t: "code", x: lignes.join("\n") });
const pyl = (L) => "[" + L.join(", ") + "]";
const fdiv = (a, b) => Math.floor(a / b); // division entière de Python (arrondi vers le bas)
const fmod = (a, b) => a - b * Math.floor(a / b); // reste de Python (du signe du diviseur)
const liste = (n, a, b) => Array.from({ length: n }, () => R(a, b));
// Options toutes différentes : la bonne réponse en premier, puis les pièges distincts, puis des valeurs de secours.
const opts = (bonne, pieges, secours) => {
  const o = [String(bonne)];
  for (const p of [...pieges, ...secours]) { if (o.length >= 4) break; if (!o.includes(String(p))) o.push(String(p)); }
  return o;
};

const LEG = [
  { c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" },
  { c: "o", x: "instruction Python" }, { c: "v", x: "type d'une valeur" },
];

export default {
  id: "i-python",
  module: "cpge",
  matiere: "Informatique",
  titre: "Python : bases, recherche séquentielle",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 1,
  prerequis: ["Aucun prérequis en programmation", "Niveau bac : division euclidienne, notion de fonction"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Python est le langage de l'informatique commune en prépa, dans toutes les filières. Il sert en TP d'informatique, mais aussi en physique et en SII : simulations, traitement de mesures, tracés de courbes." },
    { t: "intro", x: "Ce chapitre pose les bases : ranger des valeurs dans des variables, prendre des décisions, répéter des actions, écrire des fonctions, parcourir des listes et des chaînes. Il se termine par les premiers algorithmes du programme : la **recherche séquentielle** (recherche d'un élément, du maximum, comptage d'occurrences)." },
    { t: "liste", items: ["Connaître les types de base et les opérations", "Écrire des conditions et des boucles", "Écrire une fonction qui renvoie un résultat", "Manipuler listes, n-uplets et chaînes", "Écrire une recherche séquentielle et compter ses comparaisons"] },
  ],
  notions: [
    {
      id: "types",
      titre: "Variables, types et opérations",
      cartes: [
        [
          { t: "def", x: "Une [r]variable[/r] est un nom qui désigne une valeur rangée en mémoire. L'[r]affectation[/r] [o]x = 5[/o] se lit « x reçoit 5 »." },
          { t: "expl", x: "Le signe = n'est pas une égalité mathématique : [o]x = x + 1[/o] veut dire « calcule x + 1, puis range le résultat dans x »." },
          { t: "cases", items: ["[v]int[/v] : entier, par exemple 42 ou −7", "[v]float[/v] : nombre à virgule (flottant), par exemple 3.14 ou 2e-3", "[v]bool[/v] : booléen, True ou False", "[v]str[/v] : chaîne de caractères, par exemple \"chat\""] },
          { t: "expl", x: "En Python, la virgule décimale s'écrit avec un **point** : 3.14. La fonction [o]type[/o] donne le type d'une valeur." },
          code("x = 7", "y = 2.5", "print(type(x), type(y))   # affiche : <class 'int'> <class 'float'>", "x = x + 1", "print(x)                  # affiche : 8"),
        ],
        [
          { t: "def", x: "Opérations sur les nombres : + − * (produit), ** (puissance), la barre simple (division décimale, résultat toujours [v]float[/v]), la double barre (quotient entier) et % (reste)." },
          code("print(7 + 2, 7 * 2, 7 ** 2)   # affiche : 9 14 49", "print(7 / 2)                  # affiche : 3.5", "print(7 // 2, 7 % 2)          # affiche : 3 1", "print(-7 // 2, -7 % 2)        # affiche : -4 1"),
          { t: "expl", x: "Le quotient entier arrondit **vers le bas** : pour −7 et 2, il vaut −4 (et non −3), et le reste vaut 1. On a toujours a == (a // b) * b + a % b." },
          { t: "expl", x: "Les flottants sont des valeurs **approchées** : 0.1 + 0.2 == 0.3 vaut False. On compare deux flottants avec une tolérance : abs(x − y) < 1e-9." },
          { t: "cases", items: ["int(3.9) donne 3 (partie entière vers zéro)", "int(\"12\") donne 12", "float(3) donne 3.0", "str(5) donne \"5\""] },
        ],
      ],
      minitest: [
        { id: "ty1", type: "calcul", niveau: "revision", gen: () => { const a = R(20, 90), b = R(3, 9); const q = Math.random() < 0.5; const r = q ? fdiv(a, b) : fmod(a, b); return { enonce: `Qu'affiche ce programme ?`, figure: code(`print(${a} ${q ? "//" : "%"} ${b})`), reponse: `${r}`, explication: `${a} = ${b} × ${fdiv(a, b)} + ${fmod(a, b)}. Le quotient entier vaut ${fdiv(a, b)} et le reste ${fmod(a, b)} : le programme affiche ${r}.` }; } },
        { id: "ty2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quel est le type de la valeur affichée ?", figure: code("print(8 / 4)"), options: ["float", "int", "bool", "str"], correct: 0, explication: "La division avec une barre simple donne toujours un flottant : 8 / 4 vaut 2.0.", pourquoi: { 1: "Même si la division tombe juste, la barre simple renvoie un float (2.0)." } },
          { enonce: "Quel est le type de la valeur affichée ?", figure: code("print(3 > 2)"), options: ["bool", "int", "str", "float"], correct: 0, explication: "Une comparaison vaut True ou False : c'est un booléen.", pourquoi: { 1: "Le résultat est True, pas 1." } },
          { enonce: "Quel est le type de la valeur affichée ?", figure: code("print(\"4\" + \"3\")"), options: ["str", "int", "float", "bool"], correct: 0, explication: "Les guillemets font de \"4\" et \"3\" des chaînes : + les met bout à bout, on obtient la chaîne \"43\".", pourquoi: { 1: "Ce ne sont pas des nombres mais des chaînes : le résultat est \"43\", pas 7." } },
        ] },
        { id: "ty3", type: "vf", niveau: "revision", variants: [
          { enonce: "Après les instructions x = 3 puis x = x + 2, la variable x vaut 5.", reponse: true, explication: "On calcule x + 2 = 5 avec l'ancienne valeur, puis on range 5 dans x." },
          { enonce: "En Python, l'expression 0.1 + 0.2 == 0.3 vaut True.", reponse: false, explication: "0.1 et 0.2 ne sont pas représentés exactement : la somme vaut 0.30000000000000004. Il faut comparer avec une tolérance." },
          { enonce: "int(3.9) vaut 4.", reponse: false, explication: "int supprime la partie décimale (troncature vers zéro) : int(3.9) vaut 3." },
        ] },
      ],
    },
    {
      id: "conditions",
      titre: "Booléens et instructions conditionnelles",
      cartes: [
        [
          { t: "def", x: "Un [r]booléen[/r] vaut True ou False. Comparaisons : == (égal), != (différent), <, <=, >, >=. Opérateurs logiques : [o]and[/o], [o]or[/o], [o]not[/o]." },
          { t: "expl", x: "Ne confonds pas == qui **teste** une égalité et = qui **affecte** une valeur." },
          { t: "def", x: "Instruction conditionnelle : [o]if[/o] condition : bloc, puis éventuellement [o]elif[/o] et [o]else[/o]. Seul le **premier** bloc dont la condition est vraie est exécuté." },
          code("note = 13", "if note >= 16:", "    print(\"très bien\")", "elif note >= 12:", "    print(\"bien\")", "elif note >= 10:", "    print(\"passable\")", "else:", "    print(\"ajourné\")", "# affiche : bien"),
          { t: "expl", x: "La ligne de l'if se termine par deux-points, et le bloc est **indenté** (décalé de 4 espaces). C'est l'indentation qui indique où le bloc s'arrête." },
          { t: "expl", x: "Évaluation paresseuse : dans « a and b », si a est False, b n'est même pas calculé ; dans « a or b », si a est True, b n'est pas calculé. Exemple utile : i < len(L) and L[i] == x ne sort jamais de la liste." },
        ],
      ],
      minitest: [
        { id: "co1", type: "qcm", niveau: "revision", gen: () => { const n = R(0, 20); const t = ["très bien", "bien", "passable", "ajourné"]; const k = n >= 16 ? 0 : n >= 12 ? 1 : n >= 10 ? 2 : 3; return { enonce: `Qu'affiche ce programme ?`, figure: code(`note = ${n}`, "if note >= 16:", "    print(\"très bien\")", "elif note >= 12:", "    print(\"bien\")", "elif note >= 10:", "    print(\"passable\")", "else:", "    print(\"ajourné\")"), options: t, correct: k, explication: `Les conditions sont testées dans l'ordre et seule la première vraie compte : avec note = ${n}, on affiche « ${t[k]} ».` }; } },
        { id: "co2", type: "vf", niveau: "revision", gen: () => { const a = R(1, 20), b = R(1, 20); const f = Math.random() < 0.5; const v = f ? (a > b && a % 2 === 0) : (a < b || b % 3 === 0); const e = f ? `${a} > ${b} and ${a} % 2 == 0` : `${a} < ${b} or ${b} % 3 == 0`; const d = f ? `${a} > ${b} vaut ${a > b ? "True" : "False"} et ${a} % 2 == 0 vaut ${a % 2 === 0 ? "True" : "False"} ; « and » demande les deux.` : `${a} < ${b} vaut ${a < b ? "True" : "False"} et ${b} % 3 == 0 vaut ${b % 3 === 0 ? "True" : "False"} ; « or » demande au moins un des deux.`; return { enonce: `L'expression Python ${e} vaut True.`, reponse: v, explication: d }; } },
        { id: "co3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle ligne teste correctement si x est égal à 3 ?", options: ["if x == 3:", "if x = 3:", "if x == 3", "if (x equal 3):"], correct: 0, explication: "On teste avec == et la ligne se termine par deux-points.", pourquoi: { 1: "= sert à affecter, pas à comparer : c'est une erreur de syntaxe.", 2: "Il manque les deux-points à la fin de la ligne." } },
          { enonce: "Quelles lignes testent correctement si x est dans l'intervalle [0 ; 10] ?", options: ["if 0 <= x and x <= 10:", "if 0 <= x or x <= 10:", "if 0 <= x <= 10:", "if x >= 0 and <= 10:"], correct: [0, 2], explication: "Il faut les deux conditions à la fois (and). Python accepte aussi l'écriture enchaînée 0 <= x <= 10.", pourquoi: { 1: "Avec or, x = 50 vérifie 0 <= x : la condition serait vraie.", 3: "Erreur de syntaxe : « <= 10 » n'a pas de membre de gauche." } },
        ] },
      ],
    },
    {
      id: "boucles",
      titre: "Boucles for et while",
      cartes: [
        [
          { t: "def", x: "[o]for i in range(n):[/o] répète le bloc pour i = 0, 1, …, n − 1 : c'est **n tours**, et n n'est pas atteint." },
          { t: "cases", items: ["range(5) : 0, 1, 2, 3, 4", "range(2, 6) : 2, 3, 4, 5", "range(1, 10, 3) : 1, 4, 7", "range(5, 0, -1) : 5, 4, 3, 2, 1", "range(a, b) contient b − a valeurs (si a ≤ b)"] },
          { t: "expl", x: "Patron de l'**accumulateur** : on initialise avant la boucle (s = 0 pour une somme, p = 1 pour un produit), on met à jour dans la boucle, on utilise le résultat après." },
          code("s = 0", "for k in range(1, 11):", "    s = s + k ** 2", "print(s)   # affiche : 385"),
          { t: "expl", x: "Ce programme calcule 1^{2} + 2^{2} + … + 10^{2} = 385. On peut aussi parcourir directement une liste ou une chaîne : for x in L." },
        ],
        [
          { t: "def", x: "[o]while condition:[/o] répète le bloc **tant que** la condition est vraie. La condition est testée avant chaque tour." },
          code("n = 0", "while 2 ** n <= 1000:", "    n = n + 1", "print(n)   # affiche : 10"),
          { t: "expl", x: "Ce programme donne le plus petit entier n tel que 2^{n} > 1000 : 2^{9} = 512 et 2^{10} = 1024." },
          { t: "expl", x: "Le bloc doit faire évoluer la condition, sinon la boucle ne s'arrête jamais (boucle infinie). On utilise for quand le nombre de tours est connu à l'avance, while sinon." },
        ],
      ],
      minitest: [
        { id: "bo1", type: "calcul", niveau: "revision", gen: () => { const a = R(0, 4), b = R(6, 12); let s = 0; for (let i = a; i < b; i++) s += i; return { enonce: "Qu'affiche ce programme ?", figure: code("s = 0", `for i in range(${a}, ${b}):`, "    s = s + i", "print(s)"), reponse: `${s}`, explication: `i prend les valeurs de ${a} à ${b - 1} (${b} est exclu) : ${Array.from({ length: b - a }, (_, k) => a + k).join(" + ")} = ${s}.` }; } },
        { id: "bo2", type: "calcul", niveau: "revision", gen: () => { const a = R(0, 5), p = R(2, 4), b = a + R(7, 20); const n = Math.ceil((b - a) / p); return { enonce: `Combien de tours fait la boucle for i in range(${a}, ${b}, ${p}) ?`, reponse: `${n}`, explication: `i prend les valeurs ${Array.from({ length: n }, (_, k) => a + k * p).join(", ")} (on s'arrête avant ${b}) : ${n} tours.` }; } },
        { id: "bo3", type: "calcul", niveau: "revision", gen: () => { const q = R(2, 3), N = R(10, 300); let n = 0; while (q ** n < N) n++; return { enonce: "Qu'affiche ce programme ?", figure: code("n = 0", `while ${q} ** n < ${N}:`, "    n = n + 1", "print(n)"), reponse: `${n}`, explication: `La boucle s'arrête au premier n tel que ${q}^{n} ≥ ${N} : ${n > 0 ? `${q}^{${n - 1}} = ${q ** (n - 1)} < ${N} et ` : ""}${q}^{${n}} = ${q ** n} ≥ ${N}. Il affiche ${n}.` }; } },
      ],
    },
    {
      id: "fonctions",
      titre: "Fonctions",
      cartes: [
        [
          { t: "def", x: "Une [r]fonction[/r] se définit par [o]def nom(paramètres):[/o] suivi d'un bloc indenté. L'instruction [o]return[/o] renvoie le résultat et **arrête** la fonction." },
          code("def aire_rectangle(longueur, largeur):", "    \"\"\"Renvoie l'aire d'un rectangle (longueur et largeur positives).\"\"\"", "    return longueur * largeur", "", "print(aire_rectangle(3, 4))   # affiche : 12"),
          { t: "expl", x: "return n'est pas print : print affiche à l'écran, mais une fonction sans return renvoie None et on ne peut pas réutiliser son résultat. Une fonction de calcul doit **renvoyer** son résultat." },
          { t: "expl", x: "Les variables créées dans une fonction sont **locales** : elles disparaissent à la fin de l'appel." },
        ],
        [
          { t: "def", x: "La [r]spécification[/r] d'une fonction décrit ce qu'elle fait : les **préconditions** (ce qu'on suppose sur les entrées) et la **postcondition** (ce que vérifie le résultat). On l'écrit dans la chaîne de documentation, sous la ligne def." },
          { t: "expl", x: "[o]assert[/o] condition arrête le programme avec une erreur si la condition est fausse : c'est une façon de vérifier une précondition." },
          code("def division(a, b):", "    \"\"\"a entier, b entier non nul : renvoie le quotient et le reste.\"\"\"", "    assert b != 0", "    return a // b, a % b", "", "q, r = division(17, 5)", "print(q, r)   # affiche : 3 2"),
          { t: "expl", x: "Pour renvoyer plusieurs valeurs, on renvoie un n-uplet ; l'affectation multiple q, r = … les récupère." },
        ],
      ],
      minitest: [
        { id: "fo1", type: "calcul", niveau: "revision", gen: () => { const a = R(2, 5), b = R(-5, 5), c = R(-3, 4); const f = (x) => a * x + b; const r = f(f(c)); return { enonce: "Qu'affiche ce programme ?", figure: code("def f(x):", `    return ${a} * x + ${b < 0 ? `(${b})` : b}`, "", `print(f(f(${c})))`), reponse: `${r}`, explication: `On calcule d'abord f(${c}) = ${a} × ${c < 0 ? `(${c})` : c} + ${b < 0 ? `(${b})` : b} = ${f(c)}, puis f(${f(c)}) = ${r}.` }; } },
        { id: "fo2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Qu'affiche ce programme ?", figure: code("def double(x):", "    print(2 * x)", "", "y = double(4)", "print(y)"), options: ["8 puis None", "8 puis 8", "8 seulement", "None seulement"], correct: 0, explication: "L'appel double(4) affiche 8, mais la fonction n'a pas de return : elle renvoie None, qui est rangé dans y puis affiché.", pourquoi: { 1: "print affiche mais ne renvoie rien : y vaut None.", 2: "Le second print(y) affiche aussi quelque chose : None." } },
          { enonce: "Qu'affiche ce programme ?", figure: code("def f(n):", "    for i in range(n):", "        return i", "", "print(f(5))"), options: ["0", "4", "5", "0 1 2 3 4"], correct: 0, explication: "return arrête la fonction dès le premier tour de boucle, quand i vaut 0.", pourquoi: { 1: "La boucle ne va pas jusqu'au bout : return l'interrompt au premier tour.", 3: "return ne fait pas d'affichage et ne s'exécute qu'une fois." } },
        ] },
        { id: "fo3", type: "vf", niveau: "revision", variants: [
          { enonce: "Une variable créée à l'intérieur d'une fonction est encore utilisable après l'appel, dans le programme principal.", reponse: false, explication: "Elle est locale : elle n'existe que pendant l'exécution de la fonction." },
          { enonce: "Une fonction qui ne contient aucun return renvoie None.", reponse: true, explication: "C'est la valeur renvoyée par défaut en Python." },
          { enonce: "Les instructions placées dans une fonction après un return exécuté ne sont pas exécutées.", reponse: true, explication: "return termine immédiatement l'appel de la fonction." },
        ] },
      ],
    },
    {
      id: "listes",
      titre: "Listes et n-uplets",
      cartes: [
        [
          { t: "def", x: "Une [r]liste[/r] est une suite ordonnée de valeurs : L = [4, 7, 1, 9]. Les indices vont de 0 à len(L) − 1. Une liste est **modifiable** : L[1] = 10 remplace un élément, L.append(x) ajoute x à la fin." },
          { t: "cases", items: ["avec L = [4, 7, 1, 9] : len(L) vaut 4", "avec L = [4, 7, 1, 9] : L[0] vaut 4", "avec L = [4, 7, 1, 9] : L[-1] vaut 9 (dernier élément)", "avec L = [4, 7, 1, 9] : L[1:3] vaut [7, 1] (indices 1 et 2)", "[1, 2] + [3] vaut [1, 2, 3]", "[0] * 3 vaut [0, 0, 0]"] },
          { t: "expl", x: "L[len(L)] n'existe pas : Python lève une erreur IndexError. La tranche L[a:b] va de l'indice a inclus à l'indice b **exclu**, comme range." },
          code("L = [4, 7, 1, 9]", "L.append(5)", "L[0] = 2", "print(L, len(L))   # affiche : [2, 7, 1, 9, 5] 5", "carres = [k ** 2 for k in range(5)]", "print(carres)      # affiche : [0, 1, 4, 9, 16]"),
          { t: "expl", x: "La dernière ligne est une liste **en compréhension** : on construit la liste des k^{2} pour k allant de 0 à 4. Un tableau à deux dimensions est une liste de listes : T[i][j] est l'élément de la ligne i, colonne j." },
        ],
        [
          { t: "def", x: "[r]Alias[/r] : M = L ne copie pas la liste. M et L désignent la **même** liste, donc modifier M modifie aussi L. Pour une vraie copie : M = L.copy() (ou L[:])." },
          code("L = [1, 2, 3]", "M = L", "M[0] = 99", "print(L)   # affiche : [99, 2, 3]", "N = L.copy()", "N[1] = 0", "print(L)   # affiche : [99, 2, 3]"),
          { t: "def", x: "Un [r]n-uplet[/r] (tuple) s'écrit t = (3, 5) : il se manipule comme une liste (t[0], len(t)) mais **n'est pas modifiable**." },
          { t: "expl", x: "Affectation multiple : a, b = b, a échange les valeurs de a et b en une seule ligne." },
        ],
      ],
      minitest: [
        { id: "li1", type: "calcul", niveau: "revision", gen: () => { const n = R(5, 7); const L = liste(n, 0, 30); const k = Math.random() < 0.5 ? R(1, n - 1) : -R(1, 3); const v = L[k < 0 ? n + k : k]; return { enonce: "Qu'affiche ce programme ?", figure: code(`L = ${pyl(L)}`, `print(L[${k}])`), reponse: `${v}`, explication: k < 0 ? `Un indice négatif compte depuis la fin : L[${k}] = L[len(L) − ${-k}] = L[${n + k}] = ${v}.` : `Les indices commencent à 0 : L[${k}] est le ${k + 1}e élément, ${v}.` }; } },
        { id: "li2", type: "qcm", niveau: "revision", gen: () => { const a = R(1, 5), b = R(6, 9), c = R(10, 20); const alias = Math.random() < 0.5; const res = alias ? [c, b] : [a, b]; return { enonce: "Qu'affiche ce programme ?", figure: code(`L = [${a}, ${b}]`, alias ? "M = L" : "M = L.copy()", `M[0] = ${c}`, "print(L)"), options: [pyl(res), pyl(alias ? [a, b] : [c, b]), pyl([a, c]), pyl([c, c])], correct: 0, explication: alias ? "M = L ne crée pas de copie : M et L sont la même liste. Modifier M[0] modifie L." : "M est une copie indépendante : modifier M ne change pas L.", pourquoi: { 1: alias ? "Piège de l'alias : M = L ne copie pas, les deux noms désignent la même liste." : "L.copy() crée une nouvelle liste : L n'est pas touchée." } }; } },
        { id: "li3", type: "completer", niveau: "revision", variants: [
          { enonce: "Pour ajouter 5 à la fin d'une liste L, on écrit L.___(5).", choix: ["append", "add", "push", "insert"], correct: 0, explication: "La méthode append ajoute un élément à la fin d'une liste." },
          { enonce: "Le dernier élément d'une liste L non vide est L[___].", choix: ["-1", "len(L)", "0", "len(L) + 1"], correct: 0, explication: "L[-1], ou L[len(L) − 1]. L[len(L)] provoque une erreur IndexError." },
        ] },
      ],
    },
    {
      id: "chaines",
      titre: "Chaînes de caractères",
      cartes: [
        [
          { t: "def", x: "Une [r]chaîne de caractères[/r] ([v]str[/v]) s'écrit entre guillemets : s = \"prepa\". Comme une liste : len(s), s[0], s[-1], tranches s[a:b], parcours for c in s." },
          { t: "cases", items: ["len(\"chat\") vaut 4", "\"chat\"[1] vaut \"h\"", "\"chat\"[1:3] vaut \"ha\"", "\"ab\" + \"cd\" vaut \"abcd\" (concaténation)", "\"ab\" * 3 vaut \"ababab\"", "\"at\" in \"chat\" vaut True"] },
          { t: "expl", x: "Une chaîne n'est **pas modifiable** : s[0] = \"P\" provoque une erreur TypeError. Pour « modifier » une chaîne, on en construit une nouvelle." },
          code("def inverse(s):", "    r = \"\"", "    for c in s:", "        r = c + r", "    return r", "", "print(inverse(\"python\"))   # affiche : nohtyp"),
          { t: "expl", x: "Attention aux types : \"12\" + \"3\" vaut \"123\" alors que 12 + 3 vaut 15, et \"12\" + 3 provoque une erreur. On convertit avec int ou str." },
        ],
      ],
      minitest: [
        { id: "ch1", type: "calcul", niveau: "revision", gen: () => { const m = pick(["informatique", "abracadabra", "anticonstitutionnellement", "ornithorynque", "mississippi", "parallelepipede", "banane", "barbapapa"]); const lettres = [...new Set(m)]; const c = pick(lettres); const n = [...m].filter((x) => x === c).length; return { enonce: "Qu'affiche ce programme ?", figure: code("n = 0", `for c in "${m}":`, `    if c == "${c}":`, "        n = n + 1", "print(n)"), reponse: `${n}`, explication: `On parcourt les ${m.length} lettres de « ${m} » et on compte les « ${c} » : il y en a ${n}.` }; } },
        { id: "ch2", type: "qcm", niveau: "revision", gen: () => { const m = pick(["informatique", "ingenieur", "mathematiques", "physique", "chimie", "programme", "algorithme"]); const a = R(1, 3), b = a + R(2, 4); const s = (x, y) => m.slice(Math.max(0, x), Math.min(m.length, y)); return { enonce: "Qu'affiche ce programme ?", figure: code(`s = "${m}"`, `print(s[${a}:${b}])`), options: opts(s(a, b), [s(a, b + 1), s(a + 1, b + 1), s(a - 1, b), s(a + 1, b)], [m.slice(0, 2), m.slice(-2), m.slice(-3)]), correct: 0, explication: `La tranche va de l'indice ${a} inclus à l'indice ${b} exclu (le premier caractère a l'indice 0) : « ${s(a, b)} ».`, pourquoi: { 1: "L'indice de fin est exclu.", 2: "Le premier caractère a l'indice 0, pas 1." } }; } },
        { id: "ch3", type: "vf", niveau: "revision", variants: [
          { enonce: "Après s = \"chat\", l'instruction s[0] = \"C\" transforme s en \"Chat\".", reponse: false, explication: "Les chaînes ne sont pas modifiables : cette instruction provoque une erreur TypeError. On écrit plutôt s = \"C\" + s[1:]." },
          { enonce: "\"3\" + \"4\" vaut \"34\".", reponse: true, explication: "Le + entre deux chaînes les met bout à bout (concaténation)." },
          { enonce: "len(\"prépa\") vaut 4.", reponse: false, explication: "La chaîne contient 5 caractères : p, r, é, p, a." },
        ] },
      ],
    },
    {
      id: "recherche",
      titre: "Recherche séquentielle : élément, maximum, occurrences",
      cartes: [
        [
          { t: "def", x: "[r]Recherche séquentielle[/r] d'un élément x dans une liste L : on parcourt L du début à la fin et on s'arrête dès qu'on trouve x." },
          code("def appartient(x, L):", "    for y in L:", "        if y == x:", "            return True", "    return False   # atteint seulement si x n'a jamais été trouvé", "", "print(appartient(3, [5, 3, 8]))   # affiche : True", "print(appartient(4, [5, 3, 8]))   # affiche : False"),
          { t: "expl", x: "Piège classique : écrire « else: return False » **dans** la boucle. La fonction s'arrête alors dès le premier élément différent de x." },
          code("def indice(x, L):", "    \"\"\"Renvoie l'indice de la première occurrence de x dans L, ou -1.\"\"\"", "    for i in range(len(L)):", "        if L[i] == x:", "            return i", "    return -1", "", "print(indice(7, [2, 7, 4, 7]))   # affiche : 1"),
          { t: "expl", x: "Coût : dans le pire cas (x absent), on fait n comparaisons pour une liste de n éléments. Le temps est proportionnel à n : on dit que la complexité est **linéaire**." },
        ],
        [
          { t: "def", x: "[r]Recherche du maximum[/r] : on garde dans m le plus grand élément vu jusqu'ici. On l'initialise avec le **premier élément** de la liste." },
          code("def maximum(L):", "    \"\"\"L : liste non vide de nombres.\"\"\"", "    m = L[0]", "    for y in L:", "        if y > m:", "            m = y", "    return m", "", "print(maximum([3, -2, 11, 5]))   # affiche : 11", "print(maximum([-4, -1, -9]))     # affiche : -1"),
          { t: "expl", x: "Initialiser m à 0 serait faux : pour [−4, −1, −9], la fonction renverrait 0, qui n'est même pas dans la liste." },
          { t: "def", x: "[r]Comptage d'occurrences[/r] : un compteur c part de 0 et augmente de 1 à chaque élément égal à x." },
          code("def occurrences(x, L):", "    c = 0", "    for y in L:", "        if y == x:", "            c = c + 1", "    return c", "", "print(occurrences(2, [2, 5, 2, 2, 1]))   # affiche : 3"),
          { t: "expl", x: "Même patron pour la moyenne : on accumule la somme, puis on divise par len(L). Avec deux boucles imbriquées, on peut chercher un mot dans un texte ou les deux valeurs les plus proches d'une liste (voir les exercices)." },
        ],
      ],
      minitest: [
        { id: "re1", type: "calcul", niveau: "revision", gen: () => { const L = liste(R(7, 10), 1, 5); const x = R(1, 5); const c = L.filter((y) => y === x).length; return { enonce: "Qu'affiche ce programme ?", figure: code("def occurrences(x, L):", "    c = 0", "    for y in L:", "        if y == x:", "            c = c + 1", "    return c", "", `print(occurrences(${x}, ${pyl(L)}))`), reponse: `${c}`, explication: `On compte les éléments égaux à ${x} dans ${pyl(L)} : il y en a ${c}.` }; } },
        { id: "re2", type: "qcm", niveau: "revision", gen: () => { let L; do { L = liste(R(4, 6), -20, -1); } while (new Set(L).size !== L.length); const mx = Math.max(...L), mn = Math.min(...L); return { enonce: "Cette fonction contient une erreur. Qu'affiche le programme ?", figure: code("def maximum(L):", "    m = 0", "    for y in L:", "        if y > m:", "            m = y", "    return m", "", `print(maximum(${pyl(L)}))`), options: opts(0, [mx, mn, L[0]], [L[1], L[2]]), correct: 0, explication: `Tous les éléments sont négatifs : aucun n'est plus grand que 0, donc m reste à 0. Il fallait initialiser m avec L[0] (le bon maximum est ${mx}).`, pourquoi: { 1: "C'est le vrai maximum, mais la fonction est fausse : m = 0 n'est jamais dépassé." } }; } },
        { id: "re3", type: "calcul", niveau: "revision", gen: () => { const L = liste(R(6, 8), 0, 9); const x = Math.random() < 0.8 ? pick(L) : R(10, 12); const r = L.indexOf(x); return { enonce: "Qu'affiche ce programme ?", figure: code("def indice(x, L):", "    for i in range(len(L)):", "        if L[i] == x:", "            return i", "    return -1", "", `print(indice(${x}, ${pyl(L)}))`), reponse: `${r}`, explication: r < 0 ? `${x} n'est pas dans la liste : la boucle se termine sans return, la fonction renvoie -1.` : `La première occurrence de ${x} est à l'indice ${r} (on compte à partir de 0) ; return arrête la recherche.` }; } },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Moyenne et variance",
      enonce: [
        { t: "texte", x: "La variance d'une liste de n nombres x_{0}, …, x_{n−1} de moyenne m vaut V = {{1/n}} Σ[i=0;n−1] (x_{i} − m)^{2}." },
        { t: "texte", x: "1) Écris une fonction moyenne(L) pour une liste L non vide.\n2) Écris une fonction variance(L) qui utilise moyenne.\n3) Teste-les sur [2, 4, 4, 4, 5, 5, 7, 9]." },
      ],
      corrige: [
        { t: "expl", x: "1) Patron de l'accumulateur pour la somme, puis division par le nombre d'éléments." },
        code("def moyenne(L):", "    \"\"\"L : liste non vide de nombres.\"\"\"", "    s = 0", "    for x in L:", "        s = s + x", "    return s / len(L)", "", "def variance(L):", "    m = moyenne(L)   # calculée une seule fois, avant la boucle", "    s = 0", "    for x in L:", "        s = s + (x - m) ** 2", "    return s / len(L)", "", "L = [2, 4, 4, 4, 5, 5, 7, 9]", "print(moyenne(L), variance(L))   # affiche : 5.0 4.0"),
        { t: "expl", x: "2) On calcule m **avant** la boucle : appeler moyenne(L) à chaque tour donnerait le même résultat, mais en refaisant n additions à chaque fois." },
        { t: "texte", x: "3) Vérification à la main : la somme vaut 40 et n = 8, donc m = {{40/8}} = 5. Les écarts au carré sont 9, 1, 1, 1, 0, 0, 4, 16, de somme 32, donc V = {{32/8}} = 4." },
      ],
    },
    {
      titre: "Exercice 2 — Indice du maximum, trace d'exécution",
      enonce: [
        { t: "texte", x: "1) Écris une fonction indice_max(L) qui renvoie l'indice de la **première** occurrence du maximum d'une liste non vide.\n2) Fais la trace (valeurs successives des variables) pour L = [3, 8, 2, 8, 5].\n3) Que faut-il changer pour obtenir la **dernière** occurrence ?" },
      ],
      corrige: [
        code("def indice_max(L):", "    k = 0", "    for i in range(1, len(L)):", "        if L[i] > L[k]:", "            k = i", "    return k", "", "print(indice_max([3, 8, 2, 8, 5]))   # affiche : 1"),
        { t: "cases", items: ["départ : k = 0 (L[0] = 3)", "i = 1 : 8 > 3, donc k = 1", "i = 2 : 2 > 8 est faux, k reste 1", "i = 3 : 8 > 8 est faux, k reste 1", "i = 4 : 5 > 8 est faux, k reste 1", "résultat : 1"] },
        { t: "expl", x: "3) Avec une inégalité large (L[i] >= L[k]), le second 8 remplace le premier : la fonction renvoie 3, l'indice de la dernière occurrence." },
        code("def indice_max_dernier(L):", "    k = 0", "    for i in range(1, len(L)):", "        if L[i] >= L[k]:", "            k = i", "    return k", "", "print(indice_max_dernier([3, 8, 2, 8, 5]))   # affiche : 3"),
        { t: "texte", x: "Nombre de comparaisons : n − 1 pour une liste de n éléments, quelle que soit la liste." },
      ],
    },
    {
      titre: "Exercice 3 — Rechercher un mot dans un texte",
      enonce: [
        { t: "texte", x: "On veut savoir si un mot m apparaît dans un texte t (par exemple \"pre\" dans \"la prepa\"), sans utiliser l'opérateur in sur les chaînes.\n1) Écris une fonction est_facteur(m, t) avec deux boucles imbriquées.\n2) Combien de comparaisons de caractères fait-elle au maximum si t a n caractères et m en a p ?" },
        { t: "figure", svg: "<svg viewBox=\"0 0 320 110\" width=\"320\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" font-family=\"monospace\" fill=\"#fff\" text-anchor=\"middle\"><rect x=\"20\" y=\"20\" width=\"240\" height=\"28\" fill=\"none\" stroke=\"#fff\"/><text x=\"35\" y=\"39\">l</text><text x=\"65\" y=\"39\">a</text><text x=\"95\" y=\"39\"> </text><text x=\"125\" y=\"39\" fill=\"#35d07f\">p</text><text x=\"155\" y=\"39\" fill=\"#35d07f\">r</text><text x=\"185\" y=\"39\" fill=\"#35d07f\">e</text><text x=\"215\" y=\"39\">p</text><text x=\"245\" y=\"39\">a</text><rect x=\"110\" y=\"62\" width=\"90\" height=\"28\" fill=\"none\" stroke=\"#ffa53a\"/><text x=\"125\" y=\"81\" fill=\"#ffa53a\">p</text><text x=\"155\" y=\"81\" fill=\"#ffa53a\">r</text><text x=\"185\" y=\"81\" fill=\"#ffa53a\">e</text></g><text x=\"270\" y=\"39\" font-size=\"12\" fill=\"#fff\">t</text><text x=\"210\" y=\"81\" font-size=\"12\" fill=\"#ffa53a\">m (i = 3)</text></svg>", legende: "On fait glisser le mot m sous le texte t ; à la position i = 3, les 3 caractères coïncident." },
      ],
      corrige: [
        { t: "expl", x: "1) Pour chaque position de départ i possible (de 0 à n − p), on compare m[j] et t[i + j] tant qu'ils sont égaux. Si on arrive à j = p, tout le mot coïncide." },
        code("def est_facteur(m, t):", "    n, p = len(t), len(m)", "    for i in range(n - p + 1):", "        j = 0", "        while j < p and t[i + j] == m[j]:", "            j = j + 1", "        if j == p:", "            return True", "    return False", "", "print(est_facteur(\"pre\", \"la prepa\"))   # affiche : True", "print(est_facteur(\"pra\", \"la prepa\"))   # affiche : False"),
        { t: "expl", x: "Le test j < p est écrit **avant** t[i + j] == m[j] : grâce à l'évaluation paresseuse de and, on ne lit jamais m[p], qui n'existe pas." },
        { t: "expl", x: "2) Il y a n − p + 1 positions de départ, et au plus p comparaisons pour chacune : au maximum (n − p + 1) × p comparaisons." },
        { t: "texte", x: "Exemple : t de 1000 caractères et m de 10 caractères, au plus 991 × 10 = 9910 comparaisons." },
      ],
    },
    {
      titre: "Exercice 4 — Les deux valeurs les plus proches",
      enonce: [
        { t: "texte", x: "Écris une fonction plus_proches(L) qui renvoie deux éléments d'indices différents de L dont l'écart (valeur absolue de la différence) est le plus petit. Teste-la sur [10, 3, 17, 8, 12] et compte les comparaisons d'écarts." },
      ],
      corrige: [
        { t: "expl", x: "On examine tous les couples d'indices i < j avec deux boucles imbriquées, et on garde le meilleur couple trouvé (même idée que la recherche du maximum)." },
        code("def plus_proches(L):", "    \"\"\"L : liste d'au moins deux nombres.\"\"\"", "    a, b = L[0], L[1]", "    for i in range(len(L)):", "        for j in range(i + 1, len(L)):", "            if abs(L[i] - L[j]) < abs(a - b):", "                a, b = L[i], L[j]", "    return a, b", "", "print(plus_proches([10, 3, 17, 8, 12]))   # affiche : (10, 8)"),
        { t: "expl", x: "Les écarts 10 − 8 et 12 − 10 valent tous les deux 2 ; l'inégalité stricte garde le premier couple trouvé, (10, 8)." },
        { t: "texte", x: "Nombre de couples i < j : 4 + 3 + 2 + 1 = 10 = {{5 × 4/2}}. Pour n éléments : {{n(n − 1)/2}} comparaisons, la complexité est quadratique." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "qcm", niveau: "comprehension", gen: () => { const a = -R(7, 40), b = R(2, 6); let fa = a; while (fmod(fa, b) === 0) fa = -R(7, 40); const q = fdiv(fa, b), r = fmod(fa, b); const qt = Math.trunc(fa / b), rt = fa - b * qt; return { enonce: "Qu'affiche ce programme ?", figure: code(`print(${fa} // ${b}, ${fa} % ${b})`), options: opts(`${q} ${r}`, [`${qt} ${rt}`, `${qt} ${-rt}`, `${q} ${-r}`], [`${q + 1} ${r}`, `${q - 1} ${r}`]), correct: 0, explication: `Le quotient entier arrondit vers le bas : ${fa} = ${b} × (${q}) + ${r}, avec un reste ${r} compris entre 0 et ${b - 1}.`, pourquoi: { 1: "C'est la troncature vers zéro (comme en C). Python arrondit vers le bas et donne un reste positif." } }; } },
    { id: "f2", type: "qcm", niveau: "comprehension", gen: () => { let L; do { L = liste(R(3, 5), 1, 9); } while (new Set(L).size !== L.length); const x = L[R(1, L.length - 1)]; return { enonce: "Qu'affiche ce programme ?", figure: code("def cherche(x, L):", "    for y in L:", "        if y == x:", "            return True", "        else:", "            return False", "", `print(cherche(${x}, ${pyl(L)}))`), options: ["False", "True", "None", "Une erreur"], correct: 0, explication: `Au premier tour, y = ${L[0]} est différent de ${x} : le else exécute return False et la fonction s'arrête sans regarder la suite. Le return False doit être placé après la boucle.`, pourquoi: { 1: `${x} est bien dans la liste, mais la fonction s'arrête avant de l'atteindre.`, 2: "Chaque tour exécute un return : on ne sort jamais de la boucle sans renvoyer quelque chose." } }; } },
    { id: "f3", type: "calcul", niveau: "comprehension", gen: () => { const n = R(5, 15); const strict = Math.random() < 0.5; let c = 0; for (let i = 0; i < n; i++) for (let j = strict ? i + 1 : i; j < n; j++) c++; return { enonce: "Qu'affiche ce programme ?", figure: code("c = 0", `for i in range(${n}):`, `    for j in range(${strict ? "i + 1" : "i"}, ${n}):`, "        c = c + 1", "print(c)"), reponse: `${c}`, explication: strict ? `Pour i donné, j va de i + 1 à ${n - 1} : ${n} − i − 1 tours. Total ${n - 1} + ${n - 2} + … + 0 = {{${n} × ${n - 1}/2}} = ${c}.` : `Pour i donné, j va de i à ${n - 1} : ${n} − i tours. Total ${n} + ${n - 1} + … + 1 = {{${n} × ${n + 1}/2}} = ${c}.` }; } },
    { id: "f4", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Qu'affiche ce programme ?", figure: code("def f(L):", "    L.append(0)", "    L = [1]", "    return L", "", "A = [5]", "B = f(A)", "print(A, B)"), options: ["[5, 0] [1]", "[5] [1]", "[1] [1]", "[5, 0] [5, 0]"], correct: 0, explication: "Au moment de l'appel, L désigne la même liste que A : append(0) modifie A. Ensuite L = [1] fait désigner à L une nouvelle liste, sans toucher A. La fonction renvoie [1].", pourquoi: { 1: "append modifie la liste passée en paramètre : A et L désignent la même liste.", 2: "L = [1] change seulement ce que désigne le nom local L, pas la liste A." } },
      { enonce: "Qu'affiche ce programme ?", figure: code("T = [[0, 0]] * 2", "T[0][0] = 7", "print(T)"), options: ["[[7, 0], [7, 0]]", "[[7, 0], [0, 0]]", "[[7, 7], [0, 0]]", "Une erreur"], correct: 0, explication: "[[0, 0]] * 2 répète deux fois **la même** liste intérieure (deux alias). Modifier T[0][0] modifie donc aussi T[1][0]. Pour créer une vraie matrice : [[0, 0] for i in range(2)].", pourquoi: { 1: "Ce serait le cas si les deux lignes étaient des listes différentes ; ici ce sont deux alias de la même liste." } },
    ] },
    { id: "f5", type: "vf", niveau: "comprehension", variants: [
      { enonce: "La boucle « while i < len(L) and L[i] != x: i = i + 1 » (avec i = 0 au départ) ne provoque jamais d'erreur IndexError, même si x n'est pas dans L.", reponse: true, explication: "Quand i atteint len(L), la première condition est fausse et, grâce à l'évaluation paresseuse de and, L[i] n'est pas lu." },
      { enonce: "La boucle « while L[i] != x and i < len(L): i = i + 1 » (avec i = 0 au départ) ne provoque jamais d'erreur IndexError, même si x n'est pas dans L.", reponse: false, explication: "L'ordre compte : quand i vaut len(L), on évalue d'abord L[i], qui n'existe pas. Il faut tester i < len(L) en premier." },
      { enonce: "Une recherche séquentielle dans une liste de n éléments peut faire moins de n comparaisons.", reponse: true, explication: "Si x est trouvé tôt, return arrête la recherche. Le pire cas (x absent ou en dernière position) demande n comparaisons." },
    ] },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const N = R(3, 30); let n = N, k = 0; while (n !== 1) { n = n % 2 === 0 ? n / 2 : 3 * n + 1; k++; } return { enonce: "Qu'affiche ce programme ?", figure: code(`n = ${N}`, "k = 0", "while n != 1:", "    if n % 2 == 0:", "        n = n // 2", "    else:", "        n = 3 * n + 1", "    k = k + 1", "print(k)"), reponse: `${k}`, explication: `k compte les tours de boucle. Valeurs successives de n : ${(() => { const t = [N]; let m = N; while (m !== 1) { m = m % 2 === 0 ? m / 2 : 3 * m + 1; t.push(m); } return t.join(", "); })()}. Il y a ${k} passages, donc le programme affiche ${k}.` }; } },
    { id: "f7", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles lignes affichent les entiers de 1 à 5 (un par ligne) ?", options: ["for i in range(1, 6): print(i)", "for i in range(5): print(i + 1)", "for i in range(1, 5): print(i)", "for i in range(6): print(i)"], correct: [0, 1], explication: "range(1, 6) donne 1 à 5 ; range(5) donne 0 à 4, donc i + 1 va de 1 à 5.", pourquoi: { 2: "range(1, 5) s'arrête à 4 : la borne de droite est exclue.", 3: "range(6) commence à 0 : on affiche 0, 1, …, 5." } },
      { enonce: "On veut le nombre d'éléments strictement positifs d'une liste L. Quelles expressions conviennent ?", options: ["len([x for x in L if x > 0])", "sum([1 for x in L if x > 0])", "len(L) - len([x for x in L if x < 0])", "len([x > 0 for x in L])"], correct: [0, 1], explication: "On garde les x > 0 puis on les compte (len), ou on additionne un 1 par élément positif (sum).", pourquoi: { 2: "Les zéros ne sont ni positifs strictement ni négatifs : ils seraient comptés à tort.", 3: "Cette liste contient un booléen par élément de L : sa longueur est len(L)." } },
    ] },
    { id: "f8", type: "calcul", niveau: "comprehension", gen: () => { let L; do { L = liste(R(6, 8), 1, 6); } while (L.filter((y) => y === Math.max(...L)).length < 2); let k = 0; for (let i = 0; i < L.length; i++) if (L[i] >= L[k]) k = i; return { enonce: "Qu'affiche ce programme ?", figure: code("def f(L):", "    k = 0", "    for i in range(len(L)):", "        if L[i] >= L[k]:", "            k = i", "    return k", "", `print(f(${pyl(L)}))`), reponse: `${k}`, explication: `Avec l'inégalité large, chaque nouvelle occurrence du maximum (${Math.max(...L)}) remplace la précédente : la fonction renvoie l'indice de la **dernière** occurrence, ${k}.` }; } },
  ],
  verifications: [
    "Chaque extrait de code des cartes et des corrigés a été exécuté avec python3 : les sorties annoncées dans les commentaires « # affiche : » ont été comparées automatiquement à la sortie réelle (script /tmp/v/verif_python.mjs).",
    "Chaque générateur de question a été tiré 300 fois : le programme Python affiché dans la question a été exécuté par python3 et sa sortie comparée à la réponse calculée en JavaScript (division entière et reste négatifs, tranches, alias, boucles imbriquées, suite de Syracuse).",
    "Variance de [2, 4, 4, 4, 5, 5, 7, 9] (= 4), trace de indice_max et nombre de comparaisons de l'exercice 4 (10) recalculés.",
  ],
  imprecisions: [
    "Le programme d'informatique commune range la recherche d'un facteur dans un texte et la recherche des deux valeurs les plus proches parmi les algorithmes à boucles imbriquées du 1er semestre : ils sont traités ici en exercices. Les tris sont laissés au chapitre « Tris et traitement d'images ».",
    "Les méthodes de chaînes (split, etc.) et les dictionnaires ne sont pas traités ici ; le programme les introduit au fil de l'année.",
  ],
};
