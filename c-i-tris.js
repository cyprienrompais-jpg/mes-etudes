// CPGE — Étape 6 (Informatique commune, MPSI et PTSI) : Tris et traitement d'images.
// Contenu rédigé par Claude à partir du programme officiel d'informatique commune (2021). Statut : à vérifier par une autre IA.
// Tous les extraits de code ont été exécutés avec python3 (les sorties « # affiche : » sont vérifiées par script).

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const code = (...lignes) => ({ t: "code", x: lignes.join("\n") });
const pyl = (L) => "[" + L.join(", ") + "]";
const opts = (bonne, pieges, secours) => {
  const o = [String(bonne)];
  for (const p of [...pieges, ...secours]) { if (o.length >= 4) break; if (!o.includes(String(p))) o.push(String(p)); }
  return o;
};
// Liste de n entiers distincts dans un ordre aléatoire
const melange = (n, a = 1, b = 60) => { const s = new Set(); while (s.size < n) s.add(R(a, b)); return [...s]; };
// Simulations des tris du cours (sur une copie)
const insertion = (L0, passes = Infinity) => { const L = L0.slice(); let dec = 0, comp = 0; for (let i = 1; i < L.length && i <= passes; i++) { const x = L[i]; let j = i; while (j > 0) { comp++; if (L[j - 1] > x) { L[j] = L[j - 1]; j--; dec++; } else break; } L[j] = x; } return { L, dec, comp }; };
const selection = (L0, passes = Infinity) => { const L = L0.slice(); let comp = 0; for (let i = 0; i < L.length - 1 && i < passes; i++) { let im = i; for (let j = i + 1; j < L.length; j++) { comp++; if (L[j] < L[im]) im = j; } [L[i], L[im]] = [L[im], L[i]]; } return { L, comp }; };
const fusion = (A, B) => { const C = []; let i = 0, j = 0, comp = 0; while (i < A.length && j < B.length) { comp++; if (A[i] <= B[j]) C.push(A[i++]); else C.push(B[j++]); } return { C: C.concat(A.slice(i), B.slice(j)), comp }; };
const inversions = (L) => { let c = 0; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) if (L[i] > L[j]) c++; return c; };

// Petits outils de dessin (SVG sur fond noir)
const SV = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const TX = (x, y, s, c = "#fff", a = "middle", fs = 12) => `<text x="${x}" y="${y}" fill="${c}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const LN = (x1, y1, x2, y2, c = "#fff", w = 1.5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
const RC = (x, y, w, h, c = "#fff", f = "none") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${c}" stroke-width="1.5"/>`;

// Figure : tri par insertion, insertion de 1 dans la partie triée [2, 4, 5, 6]
const FIG_INS = (() => {
  const L = [2, 4, 5, 6, 1, 3]; let s = "";
  L.forEach((v, i) => { const x = 30 + i * 44; s += RC(x, 40, 38, 34, i < 4 ? "#35d07f" : i === 4 ? "#ffa53a" : "#fff", i === 4 ? "#ffa53a" : "none") + TX(x + 19, 62, v, i === 4 ? "#000" : "#fff", "middle", 14); });
  s += TX(30 + 2 * 44 - 3, 28, "partie déjà triée", "#35d07f") + TX(30 + 4 * 44 + 19, 28, "x = 1", "#ffa53a");
  for (let i = 0; i < 4; i++) { const x = 30 + i * 44 + 19; s += `<path d="M${x} 82 Q ${x + 22} 100 ${x + 40} 82" fill="none" stroke="#4ea4ff" stroke-width="1.5"/>` + `<polygon points="${x + 40},82 ${x + 33},84 ${x + 39},89" fill="#4ea4ff"/>`; }
  s += TX(30 + 2 * 44, 118, "6, 5, 4 et 2 sont décalés d'un cran à droite", "#4ea4ff") + TX(30 + 2 * 44, 138, "puis 1 est placé en tête", "#ffa53a");
  return SV(320, 150, s);
})();

// Figure : découpage du tri fusion sur [38, 27, 43, 3, 9, 82, 10]
const FIG_FUS = (() => {
  const niveaux = [[[38, 27, 43, 3, 9, 82, 10]], [[38, 27, 43], [3, 9, 82, 10]], [[38], [27, 43], [3, 9], [82, 10]], [[38], [27], [43], [3], [9], [82], [10]]];
  let s = ""; const pos = [];
  niveaux.forEach((niv, k) => {
    const y = 24 + k * 46; const tot = niv.reduce((a, l) => a + l.length, 0); let x = 20; const unit = 280 / tot; pos.push([]);
    niv.forEach((l) => { const w = l.length * unit - 6; const cx = x + w / 2; pos[k].push(cx); s += RC(Math.round(x), y - 15, Math.round(w), 22, k === 3 ? "#35d07f" : "#4ea4ff") + TX(Math.round(cx), y + 1, l.join(" "), "#fff", "middle", 12); x += l.length * unit; });
  });
  return SV(320, 185, s + TX(160, 182, "on coupe en deux jusqu'à des listes d'un élément", "#ffa53a", "middle", 11));
})();

// Figure : image 3 × 4 en niveaux de gris, avec ses indices
const IMG = [[0, 50, 100, 150], [50, 100, 150, 200], [100, 150, 200, 255]];
const FIG_PIX = (() => {
  let s = "";
  IMG.forEach((ligne, i) => ligne.forEach((p, j) => { const x = 70 + j * 55, y = 34 + i * 45; s += `<rect x="${x}" y="${y}" width="55" height="45" fill="rgb(${p},${p},${p})" stroke="#4ea4ff" stroke-width="1"/>` + TX(x + 27.5, y + 27, p, p > 120 ? "#000" : "#fff", "middle", 13); }));
  for (let j = 0; j < 4; j++) s += TX(70 + j * 55 + 27.5, 26, `j = ${j}`, "#ffa53a", "middle", 11);
  for (let i = 0; i < 3; i++) s += TX(62, 34 + i * 45 + 27, `i = ${i}`, "#35d07f", "end", 11);
  return SV(320, 175, s + TX(160, 170, "img[i][j] : ligne i, colonne j", "#fff", "middle", 12));
})();

// Figure : voisinage 3 × 3 utilisé par le flou
const FIG_FLOU = (() => {
  let s = "";
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const x = 85 + j * 30, y = 10 + i * 30, v = i >= 1 && i <= 3 && j >= 1 && j <= 3; s += RC(x, y, 30, 30, v ? "#ffa53a" : "#666", i === 2 && j === 2 ? "#ffa53a" : "none"); }
  return SV(320, 185, s + TX(160, 178, "le pixel central reçoit la moyenne des 9 cases", "#ffa53a", "middle", 12));
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "nom Python" }, { c: "v", x: "complexité" }];

export default {
  id: "i-tris",
  module: "cpge",
  matiere: "Informatique",
  titre: "Tris et traitement d'images",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 6,
  prerequis: ["Python : bases, recherche séquentielle (étape 1)", "Dichotomie et récursivité (étape 6) : utile pour le tri fusion", "Niveau bac : logarithme"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Trier des données est l'une des opérations les plus fréquentes en informatique : classements, recherche rapide (la dichotomie exige une liste triée), détection de doublons, calcul d'une médiane." },
    { t: "intro", x: "On étudie trois tris : deux tris simples (insertion et sélection) et un tri efficace (le tri fusion). On compare leurs coûts. Puis on manipule des **images** : ce sont des tableaux de nombres, qu'on parcourt avec deux boucles imbriquées, comme dans les tris." },
    { t: "liste", items: ["Écrire et dérouler le tri par insertion", "Écrire et dérouler le tri par sélection", "Écrire le tri fusion (diviser pour régner)", "Comparer les coûts : n^{2} contre n log n", "Représenter une image par un tableau de pixels", "Passer en niveaux de gris", "Programmer des filtres simples (négatif, seuillage, miroir, flou)"] },
  ],
  notions: [
    {
      id: "insertion",
      titre: "Tri par insertion",
      cartes: [
        [
          { t: "def", x: "[r]Tri par insertion[/r] : comme pour ranger des cartes dans sa main. On prend les éléments un par un, de gauche à droite, et on **insère** chacun à sa place dans la partie déjà triée, en décalant vers la droite les éléments plus grands." },
          { t: "figure", svg: FIG_INS, legende: "Passage i = 4 sur la liste [5, 2, 4, 6, 1, 3] : les 4 premiers éléments sont déjà triés, on insère 1." },
          code(
            "def tri_insertion(L):",
            "    \"\"\"Trie la liste L en place, dans l'ordre croissant.\"\"\"",
            "    for i in range(1, len(L)):",
            "        x = L[i]                 # élément à insérer",
            "        j = i",
            "        while j > 0 and L[j - 1] > x:",
            "            L[j] = L[j - 1]      # décalage vers la droite",
            "            j = j - 1",
            "        L[j] = x",
            "",
            "L = [5, 2, 4, 6, 1, 3]",
            "tri_insertion(L)",
            "print(L)   # affiche : [1, 2, 3, 4, 5, 6]",
          ),
        ],
        [
          { t: "expl", x: "Invariant : au début du passage i, les éléments d'indices 0 à i − 1 sont triés (ce sont ceux de départ, réordonnés). À la fin, i = n : toute la liste est triée." },
          { t: "expl", x: "Le tri se fait **en place** : la fonction modifie L et ne renvoie rien (elle renvoie None). Il n'utilise pas de mémoire supplémentaire, à part quelques variables." },
          { t: "def", x: "[v]Coût[/v] : le nombre de décalages est égal au nombre d'**inversions** (couples d'éléments mal ordonnés). Pire cas (liste triée à l'envers) : {{n(n − 1)/2}} comparaisons, en O(n^{2}). Meilleur cas (liste déjà triée) : n − 1 comparaisons, en O(n)." },
          { t: "cases", items: ["[5, 2, 4, 6, 1, 3] : 9 inversions, donc 9 décalages", "liste triée de 1000 éléments : 999 comparaisons", "liste de 1000 éléments à l'envers : 499 500 comparaisons"] },
        ],
      ],
      minitest: [
        { id: "in1", type: "calcul", niveau: "revision", gen: () => { const L = melange(6); const r = insertion(L); return { enonce: `Combien de décalages (exécutions de L[j] = L[j − 1]) fait tri_insertion sur ${pyl(L)} ?`, reponse: `${r.dec}`, explication: `Le nombre de décalages est le nombre d'inversions, c'est-à-dire de couples (a, b) où a est placé avant b alors que a > b : il y en a ${inversions(L)}.` }; } },
        { id: "in2", type: "qcm", niveau: "revision", gen: () => { for (;;) { const L = melange(6), k = R(2, 3); const ok = insertion(L, k).L, sel = selection(L, k).L, av = insertion(L, k - 1).L, ap = insertion(L, k + 1).L; const o = opts(pyl(ok), [pyl(sel), pyl(av), pyl(ap)], []); if (o.length < 4) continue; return { enonce: `On applique tri_insertion à ${pyl(L)}. Quelle est la liste à la fin du passage i = ${k} ?`, options: o, correct: 0, explication: `Après le passage i = ${k}, les ${k + 1} premiers éléments de départ (${L.slice(0, k + 1).join(", ")}) sont triés entre eux, le reste n'a pas bougé : ${pyl(ok)}.`, pourquoi: { [o.indexOf(pyl(sel))]: "C'est l'état du tri par sélection : il place les plus petits éléments de toute la liste.", [o.indexOf(pyl(av))]: "C'est l'état un passage plus tôt.", [o.indexOf(pyl(ap))]: "C'est l'état un passage plus tard." } }; } } },
        { id: "in3", type: "vf", niveau: "revision", variants: [
          { enonce: "Sur une liste déjà triée de n éléments, le tri par insertion fait n − 1 comparaisons.", reponse: true, explication: "À chaque passage, la première comparaison L[j − 1] > x est fausse : on s'arrête tout de suite." },
          { enonce: "tri_insertion(L) renvoie une nouvelle liste triée et laisse L inchangée.", reponse: false, explication: "Le tri se fait en place : L est modifiée et la fonction renvoie None." },
          { enonce: "Sur une liste triée à l'envers de n éléments, le tri par insertion fait {{n(n − 1)/2}} décalages.", reponse: true, explication: "Tous les couples sont des inversions : il y en a {{n(n − 1)/2}}." },
        ] },
      ],
    },
    {
      id: "selection",
      titre: "Tri par sélection",
      cartes: [
        [
          { t: "def", x: "[r]Tri par sélection[/r] : on cherche le plus petit élément et on l'échange avec le premier ; puis on cherche le plus petit parmi les suivants et on l'échange avec le deuxième, et ainsi de suite." },
          code(
            "def tri_selection(L):",
            "    \"\"\"Trie la liste L en place, dans l'ordre croissant.\"\"\"",
            "    n = len(L)",
            "    for i in range(n - 1):",
            "        imin = i",
            "        for j in range(i + 1, n):",
            "            if L[j] < L[imin]:",
            "                imin = j",
            "        L[i], L[imin] = L[imin], L[i]   # échange",
            "",
            "L = [5, 2, 4, 6, 1, 3]",
            "tri_selection(L)",
            "print(L)   # affiche : [1, 2, 3, 4, 5, 6]",
          ),
          { t: "cases", items: ["passage i = 0 : minimum 1, échangé avec 5 → [1, 2, 4, 6, 5, 3]", "passage i = 1 : minimum 2, déjà en place → [1, 2, 4, 6, 5, 3]", "passage i = 2 : minimum 3, échangé avec 4 → [1, 2, 3, 6, 5, 4]", "passages i = 3 et 4 → [1, 2, 3, 4, 5, 6]"] },
        ],
        [
          { t: "expl", x: "Invariant : après le passage i, les éléments d'indices 0 à i sont les i + 1 plus petits de la liste, à leur place définitive." },
          { t: "def", x: "[v]Coût[/v] : le passage i fait n − 1 − i comparaisons, donc au total (n − 1) + (n − 2) + … + 1 = {{n(n − 1)/2}} comparaisons, **quelle que soit** la liste de départ. C'est toujours en O(n^{2})." },
          { t: "expl", x: "Avantage : au plus n − 1 échanges, ce qui est utile si déplacer un élément coûte cher. Inconvénient : il ne profite pas d'une liste presque triée, contrairement au tri par insertion." },
        ],
      ],
      minitest: [
        { id: "se1", type: "calcul", niveau: "revision", gen: () => { const n = R(5, 200); return { enonce: `Combien de comparaisons L[j] < L[imin] fait tri_selection sur une liste de ${n} éléments ?`, reponse: `${(n * (n - 1)) / 2}`, explication: `(n − 1) + (n − 2) + … + 1 = {{n(n − 1)/2}} = {{${n} × ${n - 1}/2}} = ${(n * (n - 1)) / 2}, quel que soit l'ordre de départ.` }; } },
        { id: "se2", type: "qcm", niveau: "revision", gen: () => { for (;;) { const L = melange(6), k = R(2, 3); const ok = selection(L, k).L, ins = insertion(L, k).L, av = selection(L, k - 1).L, tri = L.slice().sort((a, b) => a - b); const o = opts(pyl(ok), [pyl(ins), pyl(av), pyl(tri)], []); if (o.length < 4) continue; return { enonce: `On applique tri_selection à ${pyl(L)}. Quelle est la liste après ${k} passages (i = 0 à ${k - 1}) ?`, options: o, correct: 0, explication: `Après ${k} passages, les ${k} plus petits éléments (${tri.slice(0, k).join(", ")}) sont en tête, dans l'ordre ; les autres ont été déplacés par les échanges : ${pyl(ok)}.`, pourquoi: { [o.indexOf(pyl(ins))]: "C'est l'état du tri par insertion.", [o.indexOf(pyl(av))]: "C'est l'état un passage plus tôt.", [o.indexOf(pyl(tri))]: "La liste n'est pas encore entièrement triée." } }; } } },
        { id: "se3", type: "vf", niveau: "revision", variants: [
          { enonce: "Sur une liste déjà triée, le tri par sélection fait moins de comparaisons.", reponse: false, explication: "Il fait toujours {{n(n − 1)/2}} comparaisons : il cherche le minimum sans savoir que la liste est triée." },
          { enonce: "Le tri par sélection fait au plus n − 1 échanges.", reponse: true, explication: "Un échange par passage, et il y a n − 1 passages." },
        ] },
      ],
    },
    {
      id: "fusion",
      titre: "Tri fusion",
      cartes: [
        [
          { t: "def", x: "[r]Tri fusion[/r] (méthode « diviser pour régner ») : on coupe la liste en deux moitiés, on trie chaque moitié **récursivement**, puis on **fusionne** les deux moitiés triées." },
          { t: "def", x: "[r]Fusion[/r] de deux listes triées : on compare leurs premiers éléments restants, on prend le plus petit, et on recommence. Quand une liste est vide, on recopie le reste de l'autre." },
          code(
            "def fusion(A, B):",
            "    \"\"\"A et B sont triées : renvoie une nouvelle liste triée avec leurs éléments.\"\"\"",
            "    C = []",
            "    i, j = 0, 0",
            "    while i < len(A) and j < len(B):",
            "        if A[i] <= B[j]:",
            "            C.append(A[i])",
            "            i += 1",
            "        else:",
            "            C.append(B[j])",
            "            j += 1",
            "    return C + A[i:] + B[j:]      # l'une des deux tranches est vide",
            "",
            "def tri_fusion(L):",
            "    if len(L) <= 1:               # cas de base : déjà triée",
            "        return L",
            "    m = len(L) // 2",
            "    return fusion(tri_fusion(L[:m]), tri_fusion(L[m:]))",
            "",
            "print(fusion([1, 4, 9], [2, 3, 10, 12]))        # affiche : [1, 2, 3, 4, 9, 10, 12]",
            "print(tri_fusion([38, 27, 43, 3, 9, 82, 10]))   # affiche : [3, 9, 10, 27, 38, 43, 82]",
          ),
        ],
        [
          { t: "figure", svg: FIG_FUS, legende: "Phase de découpage. On fusionne ensuite en remontant : [27, 43], [3, 9], [10, 82], puis [27, 38, 43] et [3, 9, 10, 82], puis la liste triée." },
          { t: "expl", x: "Fusionner deux listes de tailles p et q coûte au plus p + q − 1 comparaisons : en O(p + q). Chaque « étage » du découpage fusionne en tout n éléments, et il y a environ log_{2} n étages." },
          { t: "def", x: "[v]Coût du tri fusion[/v] : O(n log n) comparaisons, dans **tous** les cas. Mais il n'est pas en place : il crée de nouvelles listes (mémoire supplémentaire en O(n))." },
          { t: "expl", x: "Le **tri rapide** est un autre tri « diviser pour régner » : on choisit un pivot, on place les plus petits à gauche et les plus grands à droite, puis on trie chaque côté. Il est en O(n log n) en moyenne, mais en O(n^{2}) dans le pire cas." },
        ],
      ],
      minitest: [
        { id: "fu1", type: "qcm", niveau: "revision", gen: () => { for (;;) { const t = melange(7).sort((a, b) => a - b); const A = t.filter(() => Math.random() < 0.5).sort((a, b) => a - b); const B = t.filter((x) => !A.includes(x)); if (A.length < 2 || B.length < 2) continue; const C = fusion(A, B).C; const alt = []; for (let k = 0; k < Math.max(A.length, B.length); k++) { if (k < A.length) alt.push(A[k]); if (k < B.length) alt.push(B[k]); } const o = opts(pyl(C), [pyl(A.concat(B)), pyl(alt), pyl(B.concat(A))], [pyl(C.slice().reverse())]); if (o.length < 4) continue; return { enonce: `Que renvoie fusion(${pyl(A)}, ${pyl(B)}) ?`, options: o, correct: 0, explication: `On prend à chaque fois le plus petit des deux premiers éléments restants : ${pyl(C)}.`, pourquoi: Object.fromEntries(Object.entries({ [o.indexOf(pyl(A.concat(B)))]: "Ce n'est pas une simple concaténation : on compare les éléments.", [o.indexOf(pyl(alt))]: "On ne prend pas un élément de chaque liste à tour de rôle, mais le plus petit des deux." }).filter(([k]) => Number(k) > 0)) }; } } },
        { id: "fu2", type: "calcul", niveau: "revision", gen: () => { for (;;) { const t = melange(8).sort((a, b) => a - b); const A = t.filter(() => Math.random() < 0.5); const B = t.filter((x) => !A.includes(x)); if (A.length < 2 || B.length < 2) continue; const r = fusion(A, B); return { enonce: `Combien de comparaisons A[i] <= B[j] fait fusion(${pyl(A)}, ${pyl(B)}) ?`, reponse: `${r.comp}`, explication: `On compte un tour de boucle par élément placé tant que les deux listes sont non vides. Ici ${r.comp} éléments sont placés ainsi, puis le reste est recopié sans comparaison. (Maximum possible : ${A.length} + ${B.length} − 1 = ${A.length + B.length - 1}.)` }; } } },
        { id: "fu3", type: "vf", niveau: "revision", variants: [
          { enonce: "tri_fusion(L) modifie la liste L en place.", reponse: false, explication: "Elle renvoie une **nouvelle** liste triée ; les tranches L[:m] et L[m:] sont des copies." },
          { enonce: "Le tri fusion fait O(n log n) comparaisons, même dans le pire cas.", reponse: true, explication: "Environ log_{2} n étages, chacun coûtant O(n) comparaisons." },
        ] },
      ],
    },
    {
      id: "couts",
      titre: "Comparaison des coûts",
      cartes: [
        [
          { t: "cases", items: ["insertion : O(n) si la liste est déjà triée, O(n^{2}) dans le pire cas", "sélection : O(n^{2}) dans tous les cas", "fusion : O(n log n) dans tous les cas, mais pas en place", "tri rapide : O(n log n) en moyenne, O(n^{2}) dans le pire cas", "sorted(L) et L.sort() de Python : O(n log n)"] },
          { t: "expl", x: "Ordres de grandeur pour n = 10^{6} : n^{2} = 10^{12} opérations, contre n log_{2} n ≈ 2 × 10^{7}. Avec environ 10^{7} opérations simples par seconde en Python, cela fait environ 28 heures contre 2 secondes." },
          { t: "def", x: "[v]Règle d'extrapolation[/v] : pour un algorithme en O(n^{2}), multiplier n par k multiplie le temps par environ k^{2}. Pour un algorithme en O(n log n), le temps est multiplié par un peu plus que k." },
          { t: "formule", x: "tri par insertion (pire cas) : 2 s pour n = 10^{4} ⇒ environ 2 × 10^{2} = 200 s pour n = 10^{5}" },
          { t: "expl", x: "En pratique, pour de petites listes (quelques dizaines d'éléments), le tri par insertion est très rapide ; c'est pourquoi les tris de bibliothèque l'utilisent sur les petits morceaux." },
        ],
      ],
      minitest: [
        { id: "co1", type: "calcul", niveau: "revision", gen: () => { const t = R(1, 5), k = pick([2, 3, 4, 5, 10]); return { enonce: `Un tri par insertion met ${t} s sur une liste de n éléments triée à l'envers. Environ combien de secondes met-il sur une liste de ${k}n éléments triée à l'envers ?`, reponse: `${t * k * k}`, explication: `Le pire cas est en O(n^{2}) : multiplier n par ${k} multiplie le temps par ${k}^{2} = ${k * k}. ${t} × ${k * k} = ${t * k * k} s.` }; } },
        { id: "co2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quel tri est en O(n log n) dans tous les cas ?", options: ["Le tri fusion", "Le tri par insertion", "Le tri par sélection", "Le tri rapide"], correct: 0, explication: "Le tri fusion coupe toujours en deux moitiés égales (à un près).", pourquoi: { 1: "Il est en O(n^{2}) dans le pire cas.", 2: "Il est en O(n^{2}) dans tous les cas.", 3: "Il est en O(n^{2}) dans le pire cas (pivot mal choisi)." } },
          { enonce: "On doit trier une liste presque triée (quelques éléments déplacés). Quel tri simple est le plus adapté ?", options: ["Le tri par insertion", "Le tri par sélection", "Les deux font le même nombre de comparaisons", "Aucun des deux ne fonctionne"], correct: 0, explication: "Le tri par insertion fait peu de décalages quand il y a peu d'inversions : il est presque linéaire.", pourquoi: { 1: "Il fait toujours {{n(n − 1)/2}} comparaisons.", 2: "Le tri par insertion s'adapte à l'ordre initial, pas le tri par sélection." } },
        ] },
      ],
    },
    {
      id: "images",
      titre: "Images : tableaux de pixels, niveaux de gris",
      cartes: [
        [
          { t: "def", x: "Une [r]image numérique[/r] est un tableau de **pixels** (points) : h lignes et w colonnes. En Python, on la représente par une liste de lignes (une liste de listes) ou par un tableau numpy." },
          { t: "def", x: "Image en [r]niveaux de gris[/r] : chaque pixel est un entier de 0 (noir) à 255 (blanc), codé sur 8 bits (1 octet)." },
          { t: "figure", svg: FIG_PIX, legende: "Une image de 3 lignes et 4 colonnes. img[0][0] = 0 est noir, img[2][3] = 255 est blanc." },
          code(
            "img = [[  0,  50, 100, 150],",
            "       [ 50, 100, 150, 200],",
            "       [100, 150, 200, 255]]",
            "h, w = len(img), len(img[0])   # hauteur = nombre de lignes, largeur = nombre de colonnes",
            "print(h, w)        # affiche : 3 4",
            "print(img[2][3])   # affiche : 255",
          ),
          { t: "expl", x: "Attention à l'ordre : img[i][j] est le pixel de la **ligne** i (en partant du haut) et de la **colonne** j (en partant de la gauche). Ce n'est pas l'ordre (x, y) des maths." },
        ],
        [
          { t: "def", x: "Image en [r]couleurs[/r] (RVB, ou RGB en anglais) : chaque pixel est un triplet (r, g, b) d'intensités de rouge, vert et bleu, chacune de 0 à 255. Un pixel occupe 3 octets." },
          { t: "cases", items: ["(255, 0, 0) : rouge", "(255, 255, 255) : blanc", "(0, 0, 0) : noir", "taille d'une image 1920 × 1080 en couleurs : 1920 × 1080 × 3 = 6 220 800 octets"] },
          { t: "expl", x: "Passage en niveaux de gris : on remplace chaque pixel par la moyenne {{r + g + b/3}} (quotient entier en Python). Variante plus fidèle à l'œil : 0,299r + 0,587g + 0,114b (l'œil est plus sensible au vert)." },
          code(
            "def gris(img):",
            "    \"\"\"img : liste de lignes de pixels [r, g, b]. Renvoie l'image en niveaux de gris.\"\"\"",
            "    h, w = len(img), len(img[0])",
            "    res = [[0] * w for _ in range(h)]",
            "    for i in range(h):",
            "        for j in range(w):",
            "            r, g, b = img[i][j]",
            "            res[i][j] = (r + g + b) // 3",
            "    return res",
            "",
            "print(gris([[[255, 0, 0], [30, 60, 90]]]))   # affiche : [[85, 60]]",
          ),
          { t: "expl", x: "Piège classique : [o][[0] * w] * h[/o] crée h fois **la même** ligne ; modifier une case modifie toute la colonne. On écrit [o][[0] * w for _ in range(h)][/o]." },
          code(
            "T = [[0] * 3] * 2",
            "T[0][0] = 9",
            "print(T)   # affiche : [[9, 0, 0], [9, 0, 0]]",
          ),
          { t: "expl", x: "Avec numpy, une image est un tableau de type [o]uint8[/o] (entiers de 0 à 255). Les calculs se font **modulo 256** : 200 + 200 donne 144 (400 − 256). On convertit d'abord avec [o]astype(int)[/o] pour éviter ce débordement." },
          code(
            "import numpy as np",
            "a = np.array([200, 100], dtype=np.uint8)",
            "print(a + a)                         # affiche : [144 200]",
            "print(a.astype(int) + a.astype(int))  # affiche : [400 200]",
          ),
        ],
      ],
      minitest: [
        { id: "im1", type: "calcul", niveau: "revision", gen: () => { const [w, h] = pick([[640, 480], [800, 600], [1280, 720], [1024, 768], [320, 240], [1920, 1080]]); const coul = Math.random() < 0.6; return { enonce: `Combien d'octets occupent les pixels d'une image de ${w} × ${h} pixels ${coul ? "en couleurs RVB (1 octet par couleur)" : "en niveaux de gris (1 octet par pixel)"} ?`, reponse: `${w * h * (coul ? 3 : 1)}`, explication: `${w} × ${h} = ${w * h} pixels${coul ? `, et 3 octets par pixel : ${w * h} × 3 = ${w * h * 3}` : `, 1 octet chacun : ${w * h}`} octets.` }; } },
        { id: "im2", type: "calcul", niveau: "revision", gen: () => { const r = R(0, 255), g = R(0, 255), b = R(0, 255); return { enonce: `Avec la fonction gris du cours, quelle valeur reçoit le pixel [${r}, ${g}, ${b}] ?`, reponse: `${Math.floor((r + g + b) / 3)}`, explication: `${r} + ${g} + ${b} = ${r + g + b}, et le quotient entier par 3 vaut ${Math.floor((r + g + b) / 3)}.` }; } },
        { id: "im3", type: "qcm", niveau: "revision", variants: [
          { enonce: "img est une liste de lignes de pixels. Que représente len(img) ?", options: ["La hauteur (le nombre de lignes)", "La largeur (le nombre de colonnes)", "Le nombre total de pixels", "La valeur du premier pixel"], correct: 0, explication: "img est la liste des lignes : len(img) compte les lignes. La largeur est len(img[0]).", pourquoi: { 1: "La largeur est len(img[0]), la longueur d'une ligne.", 2: "Il faudrait multiplier hauteur et largeur." } },
          { enonce: "Dans img[i][j], que désignent i et j ?", options: ["i est le numéro de ligne (depuis le haut), j le numéro de colonne (depuis la gauche)", "i est l'abscisse x, j l'ordonnée y (depuis le bas)", "i est la colonne, j la ligne", "i est la couleur, j l'intensité"], correct: 0, explication: "img[i] est la ligne i, puis [j] choisit le j-ième pixel de cette ligne.", pourquoi: { 1: "Les lignes sont numérotées depuis le haut, et i vient en premier : ce n'est pas l'ordre (x, y).", 2: "img[i] est une ligne entière : i est donc le numéro de ligne." } },
        ] },
      ],
    },
    {
      id: "filtres",
      titre: "Filtres simples",
      cartes: [
        [
          { t: "def", x: "Un [r]filtre[/r] calcule une nouvelle image à partir de l'ancienne. Les filtres **ponctuels** traitent chaque pixel seul ; les filtres de **voisinage** utilisent aussi les pixels autour." },
          code(
            "def negatif(img):",
            "    return [[255 - p for p in ligne] for ligne in img]",
            "",
            "def seuillage(img, s):",
            "    \"\"\"Pixels >= s en blanc, les autres en noir.\"\"\"",
            "    return [[255 if p >= s else 0 for p in ligne] for ligne in img]",
            "",
            "def miroir(img):",
            "    \"\"\"Symétrie gauche-droite : la colonne j reçoit la colonne w - 1 - j.\"\"\"",
            "    w = len(img[0])",
            "    return [[ligne[w - 1 - j] for j in range(w)] for ligne in img]",
            "",
            "img = [[0, 50, 100], [150, 200, 255]]",
            "print(negatif(img))         # affiche : [[255, 205, 155], [105, 55, 0]]",
            "print(seuillage(img, 128))  # affiche : [[0, 0, 0], [255, 255, 255]]",
            "print(miroir(img))          # affiche : [[100, 50, 0], [255, 200, 150]]",
          ),
          { t: "cases", items: ["négatif : p devient 255 − p", "seuillage : p devient 255 si p ≥ s, 0 sinon", "miroir : le pixel (i, j) reçoit le pixel (i, w − 1 − j)", "éclaircir : p devient min(255, p + c)"] },
        ],
        [
          { t: "def", x: "[r]Flou[/r] (filtre moyenneur) : chaque pixel est remplacé par la moyenne de son voisinage 3 × 3 (lui-même et ses 8 voisins). Les pixels du bord, qui n'ont pas tous leurs voisins, sont ici recopiés tels quels." },
          { t: "figure", svg: FIG_FLOU, legende: "Le voisinage 3 × 3 (en orange) du pixel central." },
          code(
            "def flou(img):",
            "    h, w = len(img), len(img[0])",
            "    res = [ligne[:] for ligne in img]      # copie : les bords restent identiques",
            "    for i in range(1, h - 1):",
            "        for j in range(1, w - 1):",
            "            s = 0",
            "            for di in (-1, 0, 1):",
            "                for dj in (-1, 0, 1):",
            "                    s += img[i + di][j + dj]",
            "            res[i][j] = s // 9",
            "    return res",
          ),
          { t: "expl", x: "On lit toujours dans img et on écrit dans res : sinon, les pixels déjà modifiés fausseraient les moyennes suivantes." },
          { t: "expl", x: "Détection de **contours** : on compare un pixel à ses voisins de droite et du bas. Si la différence d'intensité est grande, on est sur un bord. Coût de ces filtres : proportionnel au nombre de pixels h × w." },
          code(
            "def contours(img, s):",
            "    \"\"\"Noir (0) là où l'intensité varie fortement, blanc (255) ailleurs.\"\"\"",
            "    h, w = len(img), len(img[0])",
            "    res = [[255] * w for _ in range(h)]",
            "    for i in range(h - 1):",
            "        for j in range(w - 1):",
            "            gx = img[i][j + 1] - img[i][j]",
            "            gy = img[i + 1][j] - img[i][j]",
            "            if gx * gx + gy * gy > s * s:",
            "                res[i][j] = 0",
            "    return res",
            "",
            "print(contours([[0, 0, 200], [0, 0, 200], [0, 0, 200]], 50))",
            "# affiche :",
            "# [[255, 0, 255], [255, 0, 255], [255, 255, 255]]",
          ),
        ],
      ],
      minitest: [
        { id: "fl1", type: "calcul", niveau: "revision", gen: () => { const p = R(0, 255); if (Math.random() < 0.5) return { enonce: `Avec le filtre négatif, que devient un pixel de valeur ${p} ?`, reponse: `${255 - p}`, explication: `255 − ${p} = ${255 - p}.` }; const s = R(50, 200); return { enonce: `Avec seuillage(img, ${s}), que devient un pixel de valeur ${p} ?`, reponse: `${p >= s ? 255 : 0}`, explication: `${p} ${p >= s ? "≥" : "<"} ${s}, donc le pixel devient ${p >= s ? "blanc (255)" : "noir (0)"}.` }; } },
        { id: "fl2", type: "calcul", niveau: "revision", gen: () => { const V = [0, 1, 2].map(() => [0, 1, 2].map(() => R(0, 25) * 10)); const s = V.flat().reduce((a, b) => a + b, 0); return { enonce: "Voici le voisinage 3 × 3 d'un pixel (au centre). Quelle valeur reçoit ce pixel avec la fonction flou du cours ?", figure: code(`V = [${V.map(pyl).join(",\n     ")}]`), reponse: `${Math.floor(s / 9)}`, explication: `Somme des 9 valeurs : ${s}. Quotient entier par 9 : ${Math.floor(s / 9)}.` }; } },
        { id: "fl3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Pourquoi la fonction flou écrit-elle dans une copie res au lieu de modifier img directement ?", options: ["Pour que les moyennes soient calculées avec les valeurs d'origine", "Parce qu'une liste ne peut pas être modifiée", "Pour aller plus vite", "Pour flouter aussi les bords"], correct: 0, explication: "Si on modifiait img au fur et à mesure, le pixel suivant utiliserait des voisins déjà floutés.", pourquoi: { 1: "Les listes Python sont modifiables.", 3: "Les bords sont justement recopiés sans changement." } },
          { enonce: "Que devient une image après deux applications successives du filtre négatif ?", options: ["L'image de départ", "Une image toute noire", "Une image toute blanche", "Le négatif de l'image"], correct: 0, explication: "255 − (255 − p) = p : le négatif du négatif redonne l'image.", pourquoi: { 3: "On applique deux fois le filtre : les deux changements s'annulent." } },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Dérouler le tri par insertion",
      enonce: [{ t: "texte", x: "On applique tri_insertion à L = [5, 2, 4, 6, 1, 3].\n1) Donne la liste à la fin de chaque passage.\n2) Compte les décalages et les comparisons L[j − 1] > x." }],
      corrige: [
        { t: "cases", items: ["i = 1 (x = 2) : [2, 5, 4, 6, 1, 3], 1 décalage, 1 comparaison", "i = 2 (x = 4) : [2, 4, 5, 6, 1, 3], 1 décalage, 2 comparaisons", "i = 3 (x = 6) : [2, 4, 5, 6, 1, 3], 0 décalage, 1 comparaison", "i = 4 (x = 1) : [1, 2, 4, 5, 6, 3], 4 décalages, 4 comparaisons", "i = 5 (x = 3) : [1, 2, 3, 4, 5, 6], 3 décalages, 4 comparaisons"] },
        { t: "formule", x: "9 décalages et 12 comparaisons" },
        { t: "expl", x: "Au passage i = 4, x = 1 est plus petit que tout : on décale 4 éléments et j atteint 0, ce qui arrête la boucle sans nouvelle comparaison (la condition j > 0 est fausse, et le and ne teste pas la suite)." },
        { t: "texte", x: "Vérification : la liste a 9 inversions (5 > 2, 5 > 4, 5 > 1, 5 > 3, 2 > 1, 4 > 1, 4 > 3, 6 > 1, 6 > 3), égal au nombre de décalages. Et 12 ≤ {{6 × 5/2}} = 15, le maximum." },
      ],
    },
    {
      titre: "Exercice 2 — Tri fusion à la main",
      enonce: [{ t: "texte", x: "On appelle tri_fusion([38, 27, 43, 3, 9, 82, 10]).\n1) Donne les découpages successifs.\n2) Donne les fusions successives et le nombre de comparaisons de chacune." }],
      corrige: [
        { t: "expl", x: "1) m = 3 : [38, 27, 43] et [3, 9, 82, 10]. Puis [38] et [27, 43] ; [3, 9] et [82, 10]. Puis des listes d'un élément (voir la figure du cours)." },
        { t: "cases", items: ["fusion([27], [43]) = [27, 43] : 1 comparaison", "fusion([38], [27, 43]) = [27, 38, 43] : 2 comparaisons", "fusion([3], [9]) = [3, 9] : 1 comparaison", "fusion([82], [10]) = [10, 82] : 1 comparaison", "fusion([3, 9], [10, 82]) = [3, 9, 10, 82] : 2 comparaisons", "fusion([27, 38, 43], [3, 9, 10, 82]) : 6 comparaisons"] },
        { t: "formule", x: "Résultat [3, 9, 10, 27, 38, 43, 82] avec 13 comparaisons" },
        { t: "texte", x: "Vérification : pour n = 7, le tri par sélection ferait {{7 × 6/2}} = 21 comparaisons. Dans la dernière fusion, 3, 9 et 10 passent d'abord ; puis 27, 38 et 43 sont comparés à 82 : 6 comparaisons en tout, et 82 est recopié à la fin." },
      ],
    },
    {
      titre: "Exercice 3 — Gris, négatif, seuillage",
      enonce: [
        { t: "texte", x: "Soit l'image en couleurs (2 lignes, 3 colonnes) :" },
        code("img = [[[255, 0, 0], [0, 255, 0], [0, 0, 255]],", "       [[255, 255, 255], [30, 60, 90], [200, 100, 0]]]"),
        { t: "texte", x: "1) Calcule G = gris(img).\n2) Calcule negatif(G), puis seuillage(G, 100).\n3) Que remarques-tu sur les trois premiers pixels ?" },
      ],
      corrige: [
        { t: "expl", x: "1) Moyennes (quotient entier par 3) : 255 // 3 = 85 pour les trois couleurs pures ; 765 // 3 = 255 pour le blanc ; 180 // 3 = 60 ; 300 // 3 = 100." },
        code(
          "G = [[85, 85, 85], [255, 60, 100]]",
          "print(negatif(G))         # affiche : [[170, 170, 170], [0, 195, 155]]",
          "print(seuillage(G, 100))  # affiche : [[0, 0, 0], [255, 0, 255]]",
        ),
        { t: "expl", x: "2) Négatif : 255 − p pour chaque pixel. Seuillage : 100 ≥ 100, donc le dernier pixel devient blanc." },
        { t: "expl", x: "3) Rouge, vert et bleu purs donnent le **même** gris (85) avec la moyenne simple. Avec la formule 0,299r + 0,587g + 0,114b, on obtiendrait environ 76, 150 et 29 : le vert paraît plus clair, comme pour l'œil humain." },
        { t: "texte", x: "Vérification : le code ci-dessus a été exécuté avec les fonctions du cours, et gris(img) renvoie bien [[85, 85, 85], [255, 60, 100]]." },
      ],
    },
    {
      titre: "Exercice 4 — Flou sur une petite image",
      enonce: [
        { t: "texte", x: "Applique la fonction flou du cours à l'image suivante (4 × 4) : un carré clair au centre sur fond sombre." },
        code("img = [[10,  10,  10, 10],", "       [10, 100, 100, 10],", "       [10, 100, 100, 10],", "       [10,  10,  10, 10]]"),
      ],
      corrige: [
        { t: "expl", x: "Seuls les pixels (1, 1), (1, 2), (2, 1) et (2, 2) ont 8 voisins : les autres (le bord) sont recopiés." },
        { t: "expl", x: "Pixel (1, 1) : lignes 0 à 2, colonnes 0 à 2. Somme = (10 + 10 + 10) + (10 + 100 + 100) + (10 + 100 + 100) = 450, et 450 // 9 = 50. Par symétrie, les trois autres pixels centraux valent aussi 50." },
        code(
          "print(flou(img))",
          "# affiche :",
          "# [[10, 10, 10, 10], [10, 50, 50, 10], [10, 50, 50, 10], [10, 10, 10, 10]]",
        ),
        { t: "formule", x: "Le carré central passe de 100 à 50 : le contraste avec le fond est adouci" },
        { t: "figure", svg: SV(320, 120, [[10, 10, 10, 10], [10, 100, 100, 10], [10, 100, 100, 10], [10, 10, 10, 10]].map((l, i) => l.map((p, j) => `<rect x="${30 + j * 25}" y="${10 + i * 25}" width="25" height="25" fill="rgb(${Math.round(p * 2.4)},${Math.round(p * 2.4)},${Math.round(p * 2.4)})" stroke="#4ea4ff" stroke-width="1"/>`).join("")).join("") + [[10, 10, 10, 10], [10, 50, 50, 10], [10, 50, 50, 10], [10, 10, 10, 10]].map((l, i) => l.map((p, j) => `<rect x="${190 + j * 25}" y="${10 + i * 25}" width="25" height="25" fill="rgb(${Math.round(p * 2.4)},${Math.round(p * 2.4)},${Math.round(p * 2.4)})" stroke="#4ea4ff" stroke-width="1"/>`).join("")).join("") + LN(150, 60, 178, 60, "#ffa53a", 2) + `<polygon points="182,60 174,55 174,65" fill="#ffa53a"/>` + TX(80, 118, "avant", "#fff") + TX(240, 118, "après le flou", "#fff")), legende: "Intensités affichées éclaircies pour être visibles : le carré central devient plus sombre, plus proche du fond." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { const L = melange(R(5, 6)); const r = insertion(L); return { enonce: `Combien de comparaisons L[j − 1] > x fait tri_insertion sur ${pyl(L)} ? (Quand j vaut 0, la comparaison n'est pas faite.)`, reponse: `${r.comp}`, explication: `À chaque passage, on compte une comparaison par décalage, plus une comparaison finale (fausse) sauf si x arrive en tête (j = 0). Ici : ${r.dec} décalages (= nombre d'inversions), et au total ${r.comp} comparaisons.` }; } },
    { id: "f2", type: "qcm", niveau: "comprehension", gen: () => { for (;;) { const L = melange(6), k = R(2, 3); const a = insertion(L, k).L, b = selection(L, k - 1 + 1).L; if (pyl(a) === pyl(b)) continue; const ins = Math.random() < 0.5; const etat = ins ? a : b; return { enonce: `On trie L = ${pyl(L)}. Après exactement ${k} passages de la boucle principale (i = ${ins ? 1 : 0} à ${ins ? k : k - 1}), on obtient ${pyl(etat)}. Quel tri a été utilisé ?`, options: ["Le tri par insertion", "Le tri par sélection", "Les deux sont possibles", "Aucun des deux"], correct: ins ? 0 : 1, explication: ins ? `Les ${k + 1} premiers éléments de départ ont été réordonnés entre eux, et le reste est intact : c'est le tri par insertion. Le tri par sélection aurait donné ${pyl(b)}.` : `Les ${k} plus petits éléments de toute la liste sont en tête : c'est le tri par sélection. Le tri par insertion aurait donné ${pyl(a)}.`, pourquoi: { 2: "Les deux tris donnent ici des états différents après ce nombre de passages." } }; } } },
    { id: "f3", type: "calcul", niveau: "comprehension", gen: () => { const t = R(1, 4); if (Math.random() < 0.5) { const p = pick([10, 12]), q = 2 * p; return { enonce: `Un tri fusion met ${t} s pour n = 2^{${p}} éléments. En supposant le temps proportionnel à n log_{2} n, combien de secondes pour n = 2^{${q}} ?`, reponse: `${t * 2 ** (q - p) * 2}`, explication: `Rapport : {{2^{${q}} × ${q}|2^{${p}} × ${p}}} = 2^{${q - p}} × 2 = ${2 ** (q - p) * 2}. Donc ${t} × ${2 ** (q - p) * 2} = ${t * 2 ** (q - p) * 2} s. (Un tri en n^{2} aurait été multiplié par 2^{${2 * (q - p)}} !)` }; } const k = pick([10, 100]); return { enonce: `Un tri par sélection met ${t} s pour n éléments. Combien de secondes pour ${k}n éléments ?`, reponse: `${t * k * k}`, explication: `Le tri par sélection est en O(n^{2}) dans tous les cas : le temps est multiplié par ${k}^{2} = ${k * k}, soit ${t * k * k} s.` }; } },
    { id: "f4", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles affirmations sont vraies ?", options: ["Le tri par insertion est en O(n) sur une liste déjà triée.", "Le tri fusion est en O(n log n) dans tous les cas.", "Le tri par sélection est en O(n) sur une liste déjà triée.", "Le tri fusion trie la liste en place, sans mémoire supplémentaire."], correct: [0, 1], explication: "Insertion : n − 1 comparaisons si la liste est triée. Fusion : O(n log n) toujours, mais avec des listes auxiliaires.", pourquoi: { 2: "Il fait toujours {{n(n − 1)/2}} comparaisons.", 3: "Il crée de nouvelles listes (tranches et résultat de fusion)." } },
      { enonce: "Quelles affirmations sont vraies ?", options: ["Le nombre de décalages du tri par insertion est égal au nombre d'inversions de la liste.", "Fusionner deux listes triées de tailles p et q demande au plus p + q − 1 comparaisons.", "Le tri par sélection fait au plus n − 1 comparaisons.", "Le tri rapide est en O(n log n) dans tous les cas."], correct: [0, 1], explication: "Chaque décalage corrige exactement une inversion ; chaque comparaison de la fusion place un élément, et le dernier est placé sans comparaison.", pourquoi: { 2: "Il fait au plus n − 1 échanges, mais {{n(n − 1)/2}} comparaisons.", 3: "Son pire cas est en O(n^{2})." } },
    ] },
    { id: "f5", type: "qcm", niveau: "comprehension", gen: () => { const a = R(130, 250), b = R(130, 250); const s = a + b; return { enonce: `a = np.array([${a}], dtype=np.uint8) et b = np.array([${b}], dtype=np.uint8). Que contient a + b ?`, options: [`[${s % 256}]`, `[${s}]`, "[255]", `[${s - 255}]`], correct: 0, explication: `Le type uint8 calcule modulo 256 : ${s} − 256 = ${s % 256}. Il n'y a ni erreur ni plafonnement à 255. Pour obtenir ${s}, on convertit d'abord avec astype(int).`, pourquoi: { 1: "Un uint8 ne peut pas contenir de valeur au-delà de 255.", 2: "numpy ne plafonne pas à 255 : il calcule modulo 256.", 3: "Le calcul se fait modulo 256, pas en retirant 255." } }; } },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const h = R(5, 40), w = R(5, 40); return { enonce: `Combien de fois l'instruction s += img[i + di][j + dj] est-elle exécutée quand on applique flou à une image de ${h} lignes et ${w} colonnes ?`, reponse: `${(h - 2) * (w - 2) * 9}`, explication: `Les pixels intérieurs vont de la ligne 1 à ${h - 2} et de la colonne 1 à ${w - 2} : ${h - 2} × ${w - 2} = ${(h - 2) * (w - 2)} pixels, avec 9 additions chacun. Total : ${(h - 2) * (w - 2) * 9}.` }; } },
    { id: "f7", type: "calcul", niveau: "comprehension", gen: () => { for (;;) { const t = melange(R(8, 10)).sort((a, b) => a - b); const A = t.filter(() => Math.random() < 0.5); const B = t.filter((x) => !A.includes(x)); if (A.length < 3 || B.length < 3) continue; const L = A.concat(B); const r = fusion(A, B); return { enonce: `Dans tri_fusion, on doit fusionner A = ${pyl(A)} et B = ${pyl(B)}. Combien de comparaisons fait fusion(A, B) ?`, reponse: `${r.comp}`, explication: `On place les éléments un par un tant que les deux listes sont non vides : la boucle s'arrête quand la dernière valeur ${A[A.length - 1] < B[B.length - 1] ? `de A (${A[A.length - 1]})` : `de B (${B[B.length - 1]})`} est placée. Les éléments plus grands restant dans l'autre liste (${A[A.length - 1] < B[B.length - 1] ? B.filter((x) => x > A[A.length - 1]).join(", ") : A.filter((x) => x > B[B.length - 1]).join(", ")}) sont recopiés sans comparaison. Total : ${L.length} − ${L.length - r.comp} = ${r.comp}.` }; } } },
    { id: "f8", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque tri à son coût.", paires: [["tri par insertion", "O(n²) au pire, O(n) si déjà triée"], ["tri par sélection", "O(n²) dans tous les cas"], ["tri fusion", "O(n log n) dans tous les cas, pas en place"], ["tri rapide", "O(n log n) en moyenne, O(n²) au pire"]], explication: "Seul le tri fusion garantit O(n log n) ; le tri par insertion est le seul à profiter d'une liste presque triée." },
      { enonce: "Relie chaque filtre à ce qu'il fait au pixel p (ou au pixel en position (i, j)).", paires: [["négatif", "255 − p"], ["seuillage au niveau s", "255 si p ≥ s, 0 sinon"], ["miroir gauche-droite", "reçoit le pixel (i, w − 1 − j)"], ["flou", "moyenne du voisinage 3 × 3"]], explication: "Négatif et seuillage sont ponctuels ; le miroir déplace les pixels ; le flou utilise les voisins." },
    ] },
  ],
  verifications: [
    "Tous les extraits de code exécutés avec python3 (et numpy 2) : les sorties « # affiche : » sont comparées automatiquement à l'exécution réelle.",
    "Les simulations JavaScript des générateurs (décalages, comparaisons, états intermédiaires des tris, fusions) comparées à l'exécution Python des fonctions du cours sur 300 tirages par question.",
    "Exercices 1 à 4 recalculés par script (9 décalages et 12 comparaisons ; 13 comparaisons pour le tri fusion ; images de l'exercice 3 ; flou de l'exercice 4).",
    "Débordement uint8 de numpy (200 + 200 → 144) vérifié avec numpy 2.5.",
  ],
  imprecisions: [
    "Le tri rapide est seulement présenté (principe et coût) ; selon les établissements, il est traité en détail en 1re année.",
    "Les coefficients 0,299 ; 0,587 ; 0,114 de la conversion en gris sont ceux de la norme vidéo usuelle (ITU-R BT.601) ; d'autres conventions existent.",
    "L'estimation « 10^{7} opérations simples par seconde en Python » est un ordre de grandeur, qui dépend de la machine.",
  ],
};
