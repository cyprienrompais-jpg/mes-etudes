// CPGE — Étape 5 (SII, MPSI et PTSI) : Liaisons, graphe de liaisons, schéma cinématique.
// Contenu rédigé par Claude à partir du programme officiel de SII (modéliser les liaisons d'un mécanisme). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nb = (x) => String(+x.toFixed(6)).replace(".", ",");

// Les liaisons normalisées : nombre de rotations (r) et de translations (t) autorisées.
const LIAISONS = [
  { n: "encastrement", r: 0, t: 0, mv: "aucun mouvement" },
  { n: "pivot", r: 1, t: 0, mv: "1 rotation autour de l'axe" },
  { n: "glissière", r: 0, t: 1, mv: "1 translation selon la direction" },
  { n: "hélicoïdale", r: 1, t: 1, lie: true, mv: "1 rotation et 1 translation liées par le pas" },
  { n: "pivot glissant", r: 1, t: 1, mv: "1 rotation et 1 translation selon le même axe" },
  { n: "sphérique à doigt", r: 2, t: 0, mv: "2 rotations autour du centre" },
  { n: "sphérique (rotule)", r: 3, t: 0, mv: "3 rotations autour du centre" },
  { n: "appui plan", r: 1, t: 2, mv: "2 translations dans le plan et 1 rotation autour de la normale" },
  { n: "sphère-cylindre (linéaire annulaire)", r: 3, t: 1, mv: "3 rotations et 1 translation selon l'axe" },
  { n: "cylindre-plan (linéaire rectiligne)", r: 2, t: 2, mv: "2 translations et 2 rotations" },
  { n: "sphère-plan (ponctuelle)", r: 3, t: 2, mv: "3 rotations et 2 translations dans le plan" },
];
const ddl = (l) => (l.lie ? 1 : l.r + l.t);

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "translation" }, { c: "v", x: "rotation" }];

// ---------- Schémas (fond noir : traits blancs, une couleur par solide) ----------
const W = "#fff", BL = "#4ea4ff", OR = "#ffa53a", VE = "#35d07f", VI = "#c792ff";
const svg = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="12">${inner}</svg>`;
const T = (x, y, s, c = W, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}">${s}</text>`;
const L = (x1, y1, x2, y2, c = W, w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
const Rc = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="2"/>`;
const Ci = (x, y, r, c, f = "none") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="2"/>`;

// Symboles d'axe horizontal (vue de côté) : solide 1 en bleu, solide 2 en orange.
const symAxe = (cx, cy, kind) => {
  let s = Rc(cx - 20, cy - 12, 40, 24, BL) + L(cx, cy + 12, cx, cy + 30, BL);
  if (kind === "glissiere") s += Rc(cx - 55, cy - 4, 110, 8, OR);
  else s += L(cx - 55, cy, cx + 55, cy, OR);
  if (kind === "pivot") s += L(cx - 27, cy - 9, cx - 27, cy + 9, OR, 3) + L(cx + 27, cy - 9, cx + 27, cy + 9, OR, 3);
  if (kind === "helico") s += `<polyline points="${[-18, -9, 0, 9, 18].map((d, i) => `${cx + d},${cy + (i % 2 ? 9 : -9)}`).join(" ")}" fill="none" stroke="${OR}" stroke-width="1.5"/>`;
  return s;
};
const FIG_AXE = svg(340, 210,
  symAxe(85, 40, "pivot") + T(85, 92, "Pivot") +
  symAxe(255, 40, "pg") + T(255, 92, "Pivot glissant") +
  symAxe(85, 140, "glissiere") + T(85, 192, "Glissière") +
  symAxe(255, 140, "helico") + T(255, 192, "Hélicoïdale"));

const FIG_SPH = svg(340, 210,
  // rotule
  Ci(85, 45, 12, OR) + L(85, 33, 85, 12, OR) + `<path d="M 68 45 A 17 17 0 0 0 102 45" fill="none" stroke="${BL}" stroke-width="2"/>` + L(85, 62, 85, 78, BL) + T(85, 96, "Sphérique (rotule)") +
  // appui plan
  L(220, 50, 290, 50, BL) + L(255, 50, 255, 75, BL) + L(230, 43, 280, 43, OR) + L(255, 43, 255, 18, OR) + T(255, 96, "Appui plan") +
  // sphère-plan
  L(50, 160, 120, 160, BL) + L(85, 160, 85, 180, BL) + Ci(85, 148, 12, OR) + L(85, 136, 85, 116, OR) + T(85, 200, "Sphère-plan") +
  // sphère-cylindre
  L(225, 132, 285, 132, BL) + L(225, 158, 285, 158, BL) + L(255, 158, 255, 180, BL) + Ci(255, 145, 12, OR) + L(267, 145, 305, 145, OR) + T(255, 200, "Sphère-cylindre"));

// Bielle-manivelle : bâti 0 (blanc), manivelle 1 (bleu), bielle 2 (orange), piston 3 (vert).
const hach = (x1, x2, y) => { let s = L(x1, y, x2, y); for (let x = x1 + 4; x <= x2; x += 8) s += L(x, y, x - 6, y + 7, W, 1); return s; };
const FIG_BM = svg(340, 190,
  // pivot A (0/1) + support du bâti
  Ci(60, 120, 6, W) + `<polygon points="60,126 50,142 70,142" fill="none" stroke="${W}" stroke-width="2"/>` + hach(44, 76, 142) +
  // manivelle AB
  L(64, 115, 106, 64, BL) + Ci(110, 60, 6, BL) +
  // bielle BC
  L(116, 62, 214, 108, OR) + Ci(220, 110, 6, OR) +
  // piston 3 et pivot glissant 3/0 (tige du bâti)
  L(226, 110, 250, 110, VE) + Rc(250, 98, 40, 24, VE) + L(244, 110, 320, 110, W) + L(320, 90, 320, 130) +
  [96, 104, 112, 120, 128].map((y) => L(320, y, 327, y - 6, W, 1)).join("") +
  T(50, 115, "A", W, "end") + T(110, 46, "B") + T(220, 132, "C") +
  T(78, 98, "1", BL) + T(160, 76, "2", OR) + T(270, 92, "3", VE) + T(34, 150, "0") +
  // repère
  L(250, 170, 285, 170) + `<polygon points="285,166 293,170 285,174" fill="${W}"/>` + L(250, 170, 250, 140) + `<polygon points="246,140 250,132 254,140" fill="${W}"/>` +
  T(300, 174, "x", W, "start") + T(258, 140, "y", W, "start") + Ci(250, 170, 3, W, W) + T(242, 186, "z (vers toi)", W, "start"));

const node = (x, y, s, c) => Ci(x, y, 16, c) + T(x, y + 4, s, c);
const FIG_GRAPHE = svg(340, 200,
  L(76, 92, 154, 43) + L(186, 43, 264, 92) + L(264, 108, 186, 157) + L(154, 157, 76, 108) +
  node(60, 100, "0", W) + node(170, 35, "1", BL) + node(280, 100, "2", OR) + node(170, 165, "3", VE) +
  T(88, 52, "Pivot (A, z)", W, "end") + T(252, 52, "Pivot (B, z)", W, "start") +
  T(252, 158, "Pivot (C, z)", W, "start") + T(30, 140, "Pivot glissant", W, "start") + T(30, 155, "(C, x)", W, "start"));

const FIG_CHAINES = svg(340, 120,
  node(30, 40, "0", W) + L(46, 40, 74, 40) + node(90, 40, "1", BL) + L(106, 40, 134, 40) + node(150, 40, "2", OR) + T(90, 85, "Chaîne ouverte") +
  node(240, 30, "0", W) + node(300, 30, "1", BL) + node(270, 82, "2", OR) + L(256, 30, 284, 30) + L(292, 44, 278, 68) + L(248, 44, 262, 68) + T(270, 115, "Chaîne fermée (1 cycle)"));

// Vecteurs notés avec une flèche.
const X = "x⃗", Y = "y⃗", Z = "z⃗";

export default {
  id: "s-liaisons",
  module: "cpge",
  matiere: "SII",
  titre: "Liaisons, graphe de liaisons, schéma cinématique",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 5,
  prerequis: ["Niveau bac : vecteurs, repère orthonormé", "Produit vectoriel (vu en physique ou en maths, rappelé ici)", "Analyse fonctionnelle et chaîne de puissance (étape 2)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Un robot, une pompe ou un vélo sont faits de pièces qui bougent les unes par rapport aux autres. Pour étudier leurs mouvements, on ne garde que l'essentiel : **quelles pièces bougent ensemble**, et **comment** elles sont reliées entre elles." },
    { t: "intro", x: "Ce chapitre donne le vocabulaire et les outils de base de la mécanique en SII : liaisons normalisées, torseur cinématique, graphe des liaisons et schéma cinématique. Ils servent ensuite pour la loi entrée-sortie, la cinématique et la statique." },
    { t: "liste", items: ["Compter les degrés de liberté d'un solide", "Reconnaître les liaisons normalisées à partir des surfaces de contact", "Écrire le torseur cinématique de chaque liaison", "Tracer le graphe des liaisons d'un mécanisme", "Dessiner un schéma cinématique minimal avec les symboles normalisés"] },
  ],
  notions: [
    {
      id: "ddl",
      titre: "Classes d'équivalence et degrés de liberté",
      cartes: [
        [
          { t: "def", x: "Une [r]classe d'équivalence cinématique[/r] est un ensemble de pièces **sans mouvement relatif** entre elles (vissées, collées, soudées…). On la modélise par un seul solide." },
          { t: "def", x: "Le [r]nombre de degrés de liberté[/r] (ddl) d'un solide par rapport à un autre est le nombre de mouvements élémentaires **indépendants** qu'il peut faire." },
          { t: "expl", x: "Dans l'espace, un solide libre a **6 ddl** dans un repère (O, x⃗, y⃗, z⃗) : 3 [o]translations[/o] T_{x}, T_{y}, T_{z} et 3 [v]rotations[/v] R_{x}, R_{y}, R_{z}." },
          { t: "cases", items: ["Solide libre dans l'espace : 6 ddl", "Solide libre dans un plan : 3 ddl (2 translations, 1 rotation)", "Deux pièces vissées ensemble : 0 ddl, même classe"] },
        ],
        [
          { t: "def", x: "Une [r]liaison[/r] entre deux solides est un ensemble de contacts qui **supprime** certains mouvements relatifs. Nombre de ddl de la liaison = 6 − nombre de mouvements supprimés." },
          { t: "expl", x: "La liaison est **parfaite** (modèle utilisé ici) si les contacts sont géométriquement parfaits, sans jeu et sans frottement." },
          { t: "cases", items: ["Contact ponctuel : sphère sur plan", "Contact linéique : cylindre sur plan (ligne)", "Contact surfacique : plan sur plan, cylindre dans cylindre, sphère dans sphère"] },
          { t: "expl", x: "Exemple : une bille posée sur une table. Elle ne peut pas s'enfoncer (T_{z} supprimée), mais elle peut glisser selon x⃗ et y⃗ et tourner autour des 3 axes : 6 − 1 = **5 ddl**." },
        ],
      ],
      minitest: [
        { id: "dd1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Combien de degrés de liberté a un solide libre dans l'espace ?", options: ["6", "3", "5", "12"], correct: 0, explication: "3 translations et 3 rotations.", pourquoi: { 1: "3, c'est pour un solide libre dans un plan." } },
          { enonce: "Combien de degrés de liberté a un solide libre qui reste dans un plan (mouvement plan) ?", options: ["3", "6", "2", "4"], correct: 0, explication: "2 translations dans le plan et 1 rotation autour de la normale au plan.", pourquoi: { 1: "6, c'est dans l'espace.", 2: "Tu as oublié la rotation autour de la normale au plan." } },
        ] },
        { id: "dd2", type: "calcul", niveau: "revision", gen: () => { const k = R(1, 5); return { enonce: `Une liaison supprime ${k} mouvement${k > 1 ? "s" : ""} élémentaire${k > 1 ? "s" : ""} indépendant${k > 1 ? "s" : ""}. Combien de degrés de liberté laisse-t-elle ?`, reponse: `${6 - k}`, explication: `Nombre de ddl = 6 − ${k} = ${6 - k}.` }; } },
        { id: "dd3", type: "vf", niveau: "revision", variants: [
          { enonce: "Une vis et l'écrou qui la serre à fond sur une pièce appartiennent à la même classe d'équivalence que cette pièce.", reponse: true, explication: "Une fois serrées, ces pièces n'ont plus de mouvement relatif : même classe d'équivalence." },
          { enonce: "Deux pièces d'une même classe d'équivalence peuvent tourner l'une par rapport à l'autre.", reponse: false, explication: "Par définition, les pièces d'une même classe n'ont aucun mouvement relatif." },
          { enonce: "Une bille posée sur un plan a 5 degrés de liberté par rapport au plan.", reponse: true, explication: "Seule la translation selon la normale au plan est supprimée : 6 − 1 = 5." },
        ] },
      ],
    },
    {
      id: "normalisees",
      titre: "Les liaisons normalisées",
      cartes: [
        [
          { t: "def", x: "Les [r]liaisons normalisées[/r] (norme NF EN ISO 3952) sont les modèles de liaison usuels. Chacune est définie par ses **mouvements autorisés** et sa **caractéristique géométrique** (point, axe, direction, normale)." },
          { t: "cases", items: [
            "Encastrement : 0 ddl",
            "Pivot d'axe (A, x⃗) : 1 ddl, [v]R_{x}[/v]",
            "Glissière de direction x⃗ : 1 ddl, [o]T_{x}[/o]",
            "Hélicoïdale d'axe (A, x⃗) : 1 ddl, [v]R_{x}[/v] et [o]T_{x}[/o] liées par le pas",
            "Pivot glissant d'axe (A, x⃗) : 2 ddl, [v]R_{x}[/v] et [o]T_{x}[/o]",
            "Sphérique à doigt de centre O : 2 ddl, 2 [v]rotations[/v]",
          ] },
          { t: "expl", x: "Dans une hélicoïdale (vis-écrou), un tour de vis fait avancer d'un **pas** p : la translation n'est pas indépendante de la rotation, donc 1 seul ddl." },
        ],
        [
          { t: "cases", items: [
            "Sphérique (rotule) de centre O : 3 ddl, [v]R_{x}, R_{y}, R_{z}[/v]",
            "Appui plan de normale z⃗ : 3 ddl, [o]T_{x}, T_{y}[/o], [v]R_{z}[/v]",
            "Sphère-cylindre (linéaire annulaire) de centre A, d'axe x⃗ : 4 ddl, [o]T_{x}[/o] + 3 [v]rotations[/v]",
            "Cylindre-plan (linéaire rectiligne) de normale z⃗, de ligne (A, x⃗) : 4 ddl, [o]T_{x}, T_{y}[/o], [v]R_{x}, R_{z}[/v]",
            "Sphère-plan (ponctuelle) de normale (A, z⃗) : 5 ddl, [o]T_{x}, T_{y}[/o] + 3 [v]rotations[/v]",
          ] },
          { t: "expl", x: "Pour reconnaître une liaison, on regarde la forme des surfaces en contact : cylindre long dans un alésage → pivot glissant ; si en plus des épaulements bloquent la translation → pivot ; sphère dans une sphère creuse → rotule." },
          { t: "expl", x: "Les anciens noms (entre parenthèses) sont encore très utilisés dans les sujets : il faut connaître les deux." },
        ],
      ],
      minitest: [
        { id: "no1", type: "qcm", niveau: "revision", gen: () => {
          const l = pick(LIAISONS); const d = ddl(l);
          const others = shuffle([0, 1, 2, 3, 4, 5].filter((k) => k !== d)).slice(0, 3);
          return { enonce: `Combien de degrés de liberté a une liaison ${l.n} ?`, options: [`${d}`, ...others.map(String)], correct: 0, explication: `Liaison ${l.n} : ${l.mv}, soit ${d} ddl.` };
        } },
        { id: "no2", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque liaison à ses mouvements autorisés.", paires: [["Pivot d'axe (A, x⃗)", "R_x seule"], ["Glissière de direction x⃗", "T_x seule"], ["Pivot glissant d'axe (A, x⃗)", "R_x et T_x indépendantes"], ["Rotule de centre A", "R_x, R_y, R_z"]], explication: "Pivot : une rotation ; glissière : une translation ; pivot glissant : les deux ; rotule : les trois rotations." },
          { enonce: "Relie chaque liaison à son nombre de degrés de liberté.", paires: [["Sphère-plan (ponctuelle)", "5"], ["Cylindre-plan (linéaire rectiligne)", "4"], ["Appui plan", "3"], ["Hélicoïdale", "1"]], explication: "Sphère-plan 5, cylindre-plan 4, appui plan 3, hélicoïdale 1 (rotation et translation liées)." },
        ] },
        { id: "no3", type: "vf", niveau: "revision", variants: [
          { enonce: "La liaison hélicoïdale a 2 degrés de liberté, car elle autorise une rotation et une translation.", reponse: false, explication: "La translation est liée à la rotation par le pas : un seul mouvement indépendant, donc 1 ddl." },
          { enonce: "Un arbre cylindrique long dans un alésage, sans épaulement, est modélisé par une liaison pivot glissant.", reponse: true, explication: "Rien n'empêche la translation le long de l'axe ni la rotation autour : pivot glissant (2 ddl)." },
          { enonce: "La liaison appui plan de normale z⃗ autorise la rotation autour de x⃗.", reponse: false, explication: "Elle n'autorise que T_{x}, T_{y} et R_{z} : tourner autour de x⃗ ferait décoller les plans." },
        ] },
      ],
    },
    {
      id: "torseur",
      titre: "Le torseur cinématique",
      cartes: [
        [
          { t: "def", x: "Le mouvement d'un solide 2 par rapport à un solide 1 est décrit par le [r]torseur cinématique[/r] {V(2/1)} = { Ω⃗(2/1) ; V⃗(A, 2/1) }_{A} : le vecteur rotation Ω⃗(2/1) et la vitesse V⃗(A, 2/1) du point A." },
          { t: "expl", x: "La notation « 2/1 » se lit « 2 par rapport à 1 » : ce n'est pas une division." },
          { t: "expl", x: "Ω⃗(2/1) est le même pour tous les points du solide : c'est la **résultante** du torseur. La vitesse, elle, dépend du point : c'est le **moment** du torseur." },
          { t: "def", x: "[r]Changement de point[/r] (relation de Varignon) : V⃗(B, 2/1) = V⃗(A, 2/1) + BA⃗ ∧ Ω⃗(2/1). Moyen mnémotechnique : « BABAR »." },
        ],
        [
          { t: "expl", x: "Rappel du produit vectoriel dans une base orthonormée directe : x⃗ ∧ y⃗ = z⃗, y⃗ ∧ z⃗ = x⃗, z⃗ ∧ x⃗ = y⃗, et u⃗ ∧ v⃗ = −v⃗ ∧ u⃗." },
          { t: "formule", x: "Pivot d'axe (O, z⃗), ω = 10 rad·s^{−1}, OB⃗ = 0,2 x⃗ : V⃗(B) = BO⃗ ∧ ω z⃗ = −0,2 x⃗ ∧ 10 z⃗ = 2 y⃗ (m·s^{−1})" },
          { t: "expl", x: "On retrouve le résultat connu du mouvement circulaire : la vitesse vaut R × ω = 0,2 × 10 = 2 m·s^{−1} et elle est perpendiculaire au rayon." },
          { t: "cases", items: ["Unité de Ω : rad·s^{−1}", "Unité de V : m·s^{−1}", "N en tr·min^{−1} → ω = {{2πN/60}} en rad·s^{−1}"] },
        ],
      ],
      minitest: [
        { id: "to1", type: "calcul", niveau: "revision", gen: () => { const w = R(2, 20), r = pick([0.1, 0.2, 0.3, 0.5]); return { enonce: `Un solide tourne autour d'un axe fixe à ω = ${w} rad·s^{−1}. Quelle est la vitesse (en m·s^{−1}) d'un point situé à ${nb(r)} m de l'axe ?`, reponse: nb(r * w), unite: "m·s^{−1}", explication: `V = R ω = ${nb(r)} × ${w} = ${nb(r * w)} m·s^{−1}.` }; } },
        { id: "to2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle relation permet de passer de la vitesse en A à la vitesse en B ?", options: ["V⃗(B) = V⃗(A) + BA⃗ ∧ Ω⃗", "V⃗(B) = V⃗(A) + Ω⃗ ∧ BA⃗", "V⃗(B) = V⃗(A) + AB⃗ ∧ Ω⃗", "V⃗(B) = V⃗(A)"], correct: 0, explication: "Formule « BABAR » : V⃗(B) = V⃗(A) + BA⃗ ∧ Ω⃗. On peut aussi écrire V⃗(A) + Ω⃗ ∧ AB⃗, qui est égal.", pourquoi: { 1: "L'ordre du produit vectoriel compte : Ω⃗ ∧ BA⃗ = −BA⃗ ∧ Ω⃗, le signe est faux.", 2: "AB⃗ ∧ Ω⃗ = −BA⃗ ∧ Ω⃗ : signe faux.", 3: "Vrai seulement si Ω⃗ = 0⃗ (translation)." } },
          { enonce: "Dans le torseur cinématique {V(2/1)}, quel élément est le même en tout point ?", options: ["Le vecteur rotation Ω⃗(2/1)", "La vitesse V⃗(A, 2/1)", "Les deux", "Aucun"], correct: 0, explication: "Ω⃗(2/1) est la résultante : elle ne dépend pas du point. La vitesse change avec le point (formule BABAR).", pourquoi: { 2: "La vitesse est la même partout seulement pour une translation." } },
        ] },
        { id: "to3", type: "calcul", niveau: "revision", gen: () => { const N = pick([60, 120, 300, 600, 1500, 3000]); return { enonce: `Un moteur tourne à N = ${N} tr·min^{−1}. Que vaut ω en rad·s^{−1} ? (réponse exacte avec π, par exemple 4π)`, reponse: `${N / 30}π`, explication: `ω = {{2πN/60}} = {{2π × ${N}/60}} = ${N / 30}π rad·s^{−1} ≈ ${nb(Math.round((N / 30) * Math.PI * 10) / 10)} rad·s^{−1}.` }; } },
      ],
    },
    {
      id: "torseurs-liaisons",
      titre: "Torseurs cinématiques des liaisons",
      cartes: [
        [
          { t: "def", x: "Le [r]torseur cinématique d'une liaison[/r] contient une composante non nulle (inconnue) par degré de liberté : **nombre d'inconnues cinématiques = nombre de ddl**." },
          { t: "cases", items: [
            "Pivot d'axe (A, x⃗) : { ω_{x} x⃗ ; 0⃗ }, en tout point de l'axe",
            "Glissière de direction x⃗ : { 0⃗ ; v_{x} x⃗ }, en tout point",
            "Pivot glissant d'axe (A, x⃗) : { ω_{x} x⃗ ; v_{x} x⃗ }, en tout point de l'axe",
            "Hélicoïdale d'axe (A, x⃗), de pas p : { ω_{x} x⃗ ; v_{x} x⃗ } avec v_{x} = {{p/2π}} ω_{x} (pas à droite)",
            "Encastrement : { 0⃗ ; 0⃗ }",
          ] },
          { t: "expl", x: "Pour une pivot, la vitesse est nulle **seulement sur l'axe**. En un point B hors de l'axe, V⃗(B) = BA⃗ ∧ ω_{x} x⃗ n'est pas nulle : la forme du torseur dépend du point choisi." },
        ],
        [
          { t: "cases", items: [
            "Sphérique de centre O : { ω_{x} x⃗ + ω_{y} y⃗ + ω_{z} z⃗ ; 0⃗ }, au point O",
            "Appui plan de normale z⃗ : { ω_{z} z⃗ ; v_{x} x⃗ + v_{y} y⃗ }, en tout point",
            "Sphère-cylindre de centre A, d'axe x⃗ : { ω_{x} x⃗ + ω_{y} y⃗ + ω_{z} z⃗ ; v_{x} x⃗ }, au point A",
            "Cylindre-plan de normale z⃗, de ligne (A, x⃗) : { ω_{x} x⃗ + ω_{z} z⃗ ; v_{x} x⃗ + v_{y} y⃗ }, en tout point du plan (A, x⃗, z⃗)",
            "Sphère-plan de normale (A, z⃗) : { ω_{x} x⃗ + ω_{y} y⃗ + ω_{z} z⃗ ; v_{x} x⃗ + v_{y} y⃗ }, en tout point de la normale",
          ] },
          { t: "expl", x: "Astuce : chaque [v]rotation[/v] autorisée donne une composante de Ω⃗, chaque [o]translation[/o] autorisée donne une composante de la vitesse. On compte ensuite les inconnues pour vérifier." },
          { t: "expl", x: "Exemple chiffré : une vis de pas p = 2 mm tourne d'un tour : l'écrou avance de 2 mm. À 120 tr·min^{−1} (2 tours par seconde), il avance à 4 mm·s^{−1}." },
        ],
      ],
      minitest: [
        { id: "tl1", type: "qcm", niveau: "revision", gen: () => {
          const ax = pick([[X, "x"], [Y, "y"], [Z, "z"]]); const [u, c] = ax;
          return { enonce: `Quel est le torseur cinématique d'une liaison pivot glissant d'axe (A, ${u}), écrit au point A ?`, options: [`{ ω_{${c}} ${u} ; v_{${c}} ${u} }`, `{ ω_{${c}} ${u} ; 0⃗ }`, `{ 0⃗ ; v_{${c}} ${u} }`, `{ 0⃗ ; 0⃗ }`], correct: 0, explication: `Pivot glissant : rotation et translation selon le même axe ${u}, indépendantes : 2 inconnues.`, pourquoi: { 1: "C'est le torseur d'une pivot (pas de translation).", 2: "C'est le torseur d'une glissière (pas de rotation).", 3: "C'est un encastrement." } };
        } },
        { id: "tl2", type: "calcul", niveau: "revision", gen: () => { const p = R(1, 5), N = pick([60, 120, 180, 300, 600]); return { enonce: `Une vis de pas p = ${p} mm tourne à N = ${N} tr·min^{−1} dans un écrou fixe. À quelle vitesse avance-t-elle, en mm·s^{−1} ?`, reponse: `${(p * N) / 60}`, unite: "mm·s^{−1}", explication: `${N} tr·min^{−1} = ${N / 60} tr·s^{−1}. À chaque tour la vis avance de ${p} mm : v = ${p} × ${N / 60} = ${(p * N) / 60} mm·s^{−1}.` }; } },
        { id: "tl3", type: "vf", niveau: "revision", variants: [
          { enonce: "Le torseur cinématique d'une liaison appui plan contient 3 inconnues.", reponse: true, explication: "Appui plan : 3 ddl (2 translations dans le plan, 1 rotation autour de la normale), donc 3 inconnues cinématiques." },
          { enonce: "Pour une liaison pivot d'axe (A, x⃗), la vitesse V⃗(B, 2/1) est nulle en tout point B du solide 2.", reponse: false, explication: "Elle n'est nulle que sur l'axe. Ailleurs V⃗(B) = BA⃗ ∧ ω_{x} x⃗, non nul si B n'est pas sur l'axe." },
        ] },
      ],
    },
    {
      id: "graphe",
      titre: "Le graphe des liaisons",
      cartes: [
        [
          { t: "def", x: "Le [r]graphe des liaisons[/r] représente un mécanisme : chaque **classe d'équivalence** est un sommet (un cercle numéroté), chaque **liaison** est un trait entre deux sommets, avec son nom et sa caractéristique géométrique." },
          { t: "expl", x: "Méthode : 1) repérer les classes d'équivalence (on numérote 0 le bâti, la pièce fixe) ; 2) chercher les surfaces de contact entre classes ; 3) associer à chaque contact une liaison normalisée ; 4) dessiner le graphe." },
          { t: "figure", svg: FIG_GRAPHE, legende: "Graphe des liaisons d'un système bielle-manivelle (compresseur) : bâti 0, manivelle 1, bielle 2, piston 3." },
        ],
        [
          { t: "def", x: "Une [r]chaîne ouverte[/r] n'a pas de boucle (bras de robot). Une [r]chaîne fermée[/r] forme une boucle (bielle-manivelle). Une chaîne **complexe** contient plusieurs boucles." },
          { t: "figure", svg: FIG_CHAINES, legende: "À gauche, chaîne ouverte ; à droite, chaîne fermée." },
          { t: "def", x: "[r]Nombre cyclomatique[/r] : γ = L − S + 1, nombre de cycles (boucles) indépendants, avec L le nombre de liaisons et S le nombre de sommets (classes d'équivalence)." },
          { t: "cases", items: ["Bielle-manivelle : L = 4, S = 4 → γ = 1", "Bras à 3 segments + bâti : L = 3, S = 4 → γ = 0 (ouverte)", "γ = 2 : deux boucles indépendantes"] },
        ],
      ],
      minitest: [
        { id: "gr1", type: "calcul", niveau: "revision", gen: () => { const S = R(3, 8), L = S - 1 + R(0, 3); return { enonce: `Un mécanisme a ${S} classes d'équivalence et ${L} liaisons. Combien de cycles indépendants contient son graphe des liaisons ?`, reponse: `${L - S + 1}`, explication: `γ = L − S + 1 = ${L} − ${S} + 1 = ${L - S + 1}.` }; } },
        { id: "gr2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Dans un graphe des liaisons, que représente un sommet ?", options: ["Une classe d'équivalence cinématique", "Une pièce, même si elle est vissée à une autre", "Une liaison", "Un point de contact"], correct: 0, explication: "Un sommet = une classe d'équivalence ; un trait = une liaison.", pourquoi: { 1: "Des pièces vissées ensemble forment une seule classe, donc un seul sommet.", 2: "Les liaisons sont les traits entre les sommets." } },
          { enonce: "Un bras de robot (bâti + 3 segments reliés en série) forme :", options: ["une chaîne ouverte", "une chaîne fermée", "une chaîne complexe", "un graphe sans liaison"], correct: 0, explication: "Les liaisons s'enchaînent sans revenir au bâti : pas de boucle, γ = 3 − 4 + 1 = 0.", pourquoi: { 1: "Il faudrait que le dernier segment soit relié au bâti." } },
        ] },
      ],
    },
    {
      id: "schema",
      titre: "Le schéma cinématique minimal",
      cartes: [
        [
          { t: "def", x: "Le [r]schéma cinématique minimal[/r] représente le mécanisme avec les **symboles normalisés** des liaisons, une **couleur par classe d'équivalence**, en respectant la position et l'orientation des caractéristiques géométriques (axes, centres, normales)." },
          { t: "figure", svg: FIG_AXE, legende: "Symboles (vue de côté, axe horizontal) : solide 1 en bleu, solide 2 en orange. Les petites barres de la pivot (épaulements) bloquent la translation." },
          { t: "figure", svg: FIG_SPH, legende: "Symboles des liaisons à centre ou à normale : solide 1 en bleu, solide 2 en orange." },
        ],
        [
          { t: "expl", x: "Le bâti (classe 0) se dessine avec des hachures. Une pivot d'axe perpendiculaire à la feuille se dessine par un petit cercle." },
          { t: "figure", svg: FIG_BM, legende: "Schéma cinématique minimal plan du système bielle-manivelle : pivots en A, B, C d'axe z⃗ et pivot glissant 3/0 d'axe (C, x⃗)." },
          { t: "expl", x: "« Minimal » : on ne dessine qu'une liaison entre deux classes (la liaison équivalente), sans détailler les roulements ou les vis. On garde seulement ce qui sert à comprendre les mouvements." },
          { t: "expl", x: "Un schéma **plan** suffit quand tous les mouvements ont lieu dans un même plan (ici le plan (x⃗, y⃗)) : les pivots ont alors un axe perpendiculaire à ce plan." },
        ],
      ],
      minitest: [
        { id: "sc1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Sur un schéma cinématique, un rectangle traversé par un trait, avec deux petites barres de part et d'autre du rectangle, représente :", options: ["une liaison pivot", "une liaison pivot glissant", "une liaison glissière", "une rotule"], correct: 0, explication: "Les deux barres (épaulements) bloquent la translation : il ne reste que la rotation.", pourquoi: { 1: "Le pivot glissant n'a pas de barres : la translation est permise." } },
          { enonce: "Sur un schéma cinématique, une sphère partiellement entourée d'un arc de cercle représente :", options: ["une liaison sphérique (rotule)", "une liaison sphère-plan", "une liaison pivot", "une liaison appui plan"], correct: 0, explication: "La sphère dans une sphère creuse autorise les 3 rotations : rotule.", pourquoi: { 1: "Sphère-plan : la sphère est posée sur un trait droit (le plan)." } },
        ] },
        { id: "sc2", type: "vf", niveau: "revision", variants: [
          { enonce: "Dans un schéma cinématique, on utilise une couleur par classe d'équivalence.", reponse: true, explication: "Cela permet de voir immédiatement quelles pièces bougent ensemble." },
          { enonce: "Le schéma cinématique minimal doit représenter chaque roulement et chaque vis du mécanisme.", reponse: false, explication: "Il ne garde qu'une liaison par couple de classes d'équivalence ; les vis et roulements sont regroupés." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Reconnaître les liaisons",
      enonce: [
        { t: "texte", x: "Pour chaque contact, donne la liaison normalisée, sa caractéristique géométrique et son nombre de ddl :\na) un arbre cylindrique long dans un alésage d'axe (A, x⃗), avec deux épaulements qui bloquent la translation ;\nb) une bille de centre B coincée dans un tube d'axe (B, y⃗) ;\nc) un patin plan qui glisse sur une table de normale z⃗ ;\nd) une vis d'axe (C, z⃗) dans un écrou." },
      ],
      corrige: [
        { t: "expl", x: "a) Cylindre long → rotation et translation selon x⃗ ; les épaulements suppriment la translation : **pivot d'axe (A, x⃗)**, 1 ddl." },
        { t: "expl", x: "b) Sphère dans un cylindre : 3 rotations autour de B et translation le long du tube : **sphère-cylindre (linéaire annulaire) de centre B, d'axe y⃗**, 4 ddl." },
        { t: "expl", x: "c) Plan sur plan : 2 translations dans le plan et rotation autour de la normale : **appui plan de normale z⃗**, 3 ddl." },
        { t: "expl", x: "d) Vis-écrou : rotation et translation liées par le pas : **hélicoïdale d'axe (C, z⃗)**, 1 ddl." },
        { t: "texte", x: "Vérification : on compte les mouvements supprimés : a) 5, b) 2, c) 3, d) 5, et 6 − supprimés redonne bien 1, 4, 3, 1." },
      ],
    },
    {
      titre: "Exercice 2 — Graphe et schéma d'un compresseur",
      enonce: [
        { t: "texte", x: "Un compresseur est formé d'un carter (fixe), d'un vilebrequin qui tourne dans le carter autour de (A, z⃗), d'une bielle articulée sur le vilebrequin en B (axe z⃗), et d'un piston articulé sur la bielle en C (axe z⃗) qui coulisse dans un cylindre d'axe (C, x⃗) du carter. Le cylindre est vissé sur le carter.\n1) Donne les classes d'équivalence.\n2) Trace le graphe des liaisons et calcule γ.\n3) Dessine le schéma cinématique minimal plan." },
      ],
      corrige: [
        { t: "expl", x: "1) Le cylindre est vissé au carter : même classe. Classes : **0** = carter + cylindre, **1** = vilebrequin, **2** = bielle, **3** = piston." },
        { t: "expl", x: "2) Liaisons : 0-1 pivot (A, z⃗) ; 1-2 pivot (B, z⃗) ; 2-3 pivot (C, z⃗) ; 3-0 pivot glissant (C, x⃗) (piston cylindrique dans le cylindre)." },
        { t: "figure", svg: FIG_GRAPHE, legende: "Graphe des liaisons : une seule boucle." },
        { t: "formule", x: "γ = L − S + 1 = 4 − 4 + 1 = 1 : chaîne fermée à une boucle" },
        { t: "figure", svg: FIG_BM, legende: "3) Schéma cinématique minimal plan : une couleur par classe, bâti hachuré." },
        { t: "texte", x: "Vérification : chaque classe apparaît une fois dans le graphe et chaque liaison du texte est un trait du graphe et un symbole du schéma." },
      ],
    },
    {
      titre: "Exercice 3 — Vitesse d'un point d'une manivelle",
      enonce: [
        { t: "texte", x: "La manivelle 1 tourne par rapport au bâti 0 autour de (A, z⃗) à N = 300 tr·min^{−1}. Le point B vérifie AB⃗ = 0,03 x⃗ + 0,04 y⃗ (en m).\n1) Écris le torseur cinématique {V(1/0)} au point A.\n2) Calcule V⃗(B, 1/0) et sa norme." },
      ],
      corrige: [
        { t: "expl", x: "1) ω = {{2πN/60}} = {{2π × 300/60}} = 10π rad·s^{−1} ≈ 31,4 rad·s^{−1}. Pivot : {V(1/0)} = { 10π z⃗ ; 0⃗ }_{A}." },
        { t: "expl", x: "2) BABAR : V⃗(B) = V⃗(A) + BA⃗ ∧ Ω⃗ = 0⃗ + (−0,03 x⃗ − 0,04 y⃗) ∧ 10π z⃗." },
        { t: "expl", x: "x⃗ ∧ z⃗ = −y⃗ et y⃗ ∧ z⃗ = x⃗, donc V⃗(B) = −0,03 × 10π × (−y⃗) − 0,04 × 10π x⃗ = −0,4π x⃗ + 0,3π y⃗." },
        { t: "formule", x: "‖V⃗(B)‖ = 10π × √(0,03^{2} + 0,04^{2}) = 10π × 0,05 = 0,5π ≈ 1,57 m·s^{−1}" },
        { t: "texte", x: "Vérification : la vitesse est perpendiculaire à AB⃗ (produit scalaire : 0,03 × (−0,4π) + 0,04 × 0,3π = 0) et sa norme vaut bien R ω avec R = AB = 0,05 m." },
      ],
    },
    {
      titre: "Exercice 4 — Vérin à vis",
      enonce: [
        { t: "texte", x: "Un vérin électrique utilise une vis de pas p = 5 mm (pas à droite), d'axe (O, x⃗), entraînée par un moteur à N = 1 200 tr·min^{−1}. L'écrou est guidé en translation par une glissière.\n1) Quelle est la liaison vis/écrou ? Combien d'inconnues a son torseur cinématique ?\n2) Calcule la vitesse de sortie de l'écrou.\n3) Combien de tours faut-il pour une course de 150 mm ?" },
      ],
      corrige: [
        { t: "expl", x: "1) Liaison **hélicoïdale** d'axe (O, x⃗) : { ω_{x} x⃗ ; v_{x} x⃗ } avec v_{x} = {{p/2π}} ω_{x}. Deux composantes écrites, mais liées : **1 seule inconnue indépendante** (1 ddl)." },
        { t: "expl", x: "2) N = 1 200 tr·min^{−1} = 20 tr·s^{−1}. À chaque tour, l'écrou avance de 5 mm : v = 5 × 20 = 100 mm·s^{−1} = 0,1 m·s^{−1}." },
        { t: "expl", x: "Avec la formule : ω = 40π rad·s^{−1}, v = {{p/2π}} ω = {{0,005 × 40π|2π}} = 0,1 m·s^{−1}." },
        { t: "formule", x: "3) n = {{course/p}} = {{150/5}} = 30 tours" },
        { t: "texte", x: "Vérification : 30 tours à 20 tr·s^{−1} prennent 1,5 s, et 150 mm à 100 mm·s^{−1} aussi." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => {
      const w = R(2, 12), a = pick([-0.3, -0.2, -0.1, 0.1, 0.2, 0.3, 0.4]), b = pick([-0.4, -0.2, -0.1, 0.1, 0.2, 0.5]), c = pick([0, 0.1, 0.2]);
      const comp = pick(["x", "y"]); const val = comp === "x" ? -b * w : a * w;
      return { enonce: `Liaison pivot d'axe (O, z⃗) entre 2 et 1, avec Ω⃗(2/1) = ${w} z⃗ (rad·s^{−1}). Le point B a pour coordonnées (${nb(a)} ; ${nb(b)} ; ${nb(c)}) en m. Donne la composante selon ${comp}⃗ de V⃗(B, 2/1), en m·s^{−1}.`, reponse: nb(val), unite: "m·s^{−1}", explication: `V⃗(B) = BO⃗ ∧ Ω⃗ avec BO⃗ = (${nb(-a)} ; ${nb(-b)} ; ${nb(-c)}). Le produit vectoriel par ${w} z⃗ donne V_{x} = −y_{B} ω = ${nb(-b * w)} et V_{y} = x_{B} ω = ${nb(a * w)} (V_{z} = 0). La cote z_{B} ne joue pas : le point tourne dans un plan perpendiculaire à l'axe.` };
    } },
    { id: "f2", type: "qcm", niveau: "comprehension", gen: () => {
      const props = [
        { q: "autorisent au moins une translation", f: (l) => l.t > 0 },
        { q: "ont exactement 2 degrés de liberté", f: (l) => ddl(l) === 2 },
        { q: "n'autorisent aucune translation", f: (l) => l.t === 0 },
        { q: "autorisent les 3 rotations", f: (l) => l.r === 3 },
        { q: "ont au moins 3 degrés de liberté", f: (l) => ddl(l) >= 3 },
      ];
      for (;;) {
        const p = pick(props); const ls = shuffle(LIAISONS).slice(0, 4); const correct = ls.map((l, i) => (p.f(l) ? i : -1)).filter((i) => i >= 0);
        if (!correct.length || correct.length === 4) continue;
        const pourquoi = {}; ls.forEach((l, i) => { if (!correct.includes(i)) pourquoi[i] = `${l.n} : ${l.mv} (${ddl(l)} ddl).`; });
        return { enonce: `Parmi ces liaisons, lesquelles ${p.q} ?`, options: ls.map((l) => l.n), correct, explication: ls.map((l) => `${l.n} : ${l.mv}, ${ddl(l)} ddl`).join(" ; ") + ".", pourquoi };
      }
    } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "À quelle liaison correspond le torseur { ω_{x} x⃗ + ω_{z} z⃗ ; v_{x} x⃗ + v_{y} y⃗ }_{A} ?", options: ["Cylindre-plan de normale z⃗ et de ligne (A, x⃗)", "Appui plan de normale z⃗", "Sphère-plan de normale (A, z⃗)", "Pivot glissant d'axe (A, x⃗)"], correct: 0, explication: "2 rotations (autour de la ligne de contact x⃗ et de la normale z⃗) et 2 translations dans le plan : cylindre-plan, 4 ddl.", pourquoi: { 1: "L'appui plan n'a qu'une rotation (autour de la normale).", 2: "La sphère-plan a 3 rotations.", 3: "Le pivot glissant n'a pas de translation selon y⃗." } },
      { enonce: "À quelle liaison correspond le torseur { ω_{x} x⃗ + ω_{y} y⃗ + ω_{z} z⃗ ; v_{y} y⃗ }_{A} ?", options: ["Sphère-cylindre de centre A et d'axe y⃗", "Sphère-cylindre de centre A et d'axe x⃗", "Sphérique de centre A", "Sphère-plan de normale (A, y⃗)"], correct: 0, explication: "3 rotations et une seule translation, selon y⃗ : la sphère coulisse dans un cylindre d'axe y⃗.", pourquoi: { 1: "La translation autorisée est selon l'axe du cylindre : ici y⃗.", 2: "La rotule n'autorise aucune translation.", 3: "La sphère-plan autorise 2 translations, perpendiculaires à la normale." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const p = pick([1, 1.5, 2, 2.5, 4, 5]), n = R(4, 40); const d = p * n; return { enonce: `Une vis de pas p = ${nb(p)} mm doit faire avancer un écrou de ${nb(d)} mm. Combien de tours doit-elle faire ?`, reponse: `${n}`, explication: `Chaque tour fait avancer de p : n = {{${nb(d)}/${nb(p)}}} = ${n} tours.` }; } },
    { id: "f5", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Pour une liaison pivot d'axe (A, x⃗), le torseur cinématique s'écrit { ω_{x} x⃗ ; 0⃗ } en n'importe quel point de l'espace.", reponse: false, explication: "Cette forme n'est valable que sur l'axe (A, x⃗). Ailleurs la vitesse vaut BA⃗ ∧ ω_{x} x⃗, non nulle." },
      { enonce: "Pour une liaison glissière, le torseur cinématique a la même forme en tout point.", reponse: true, explication: "Ω⃗ = 0⃗, donc V⃗(B) = V⃗(A) + BA⃗ ∧ 0⃗ = V⃗(A) : la vitesse est la même partout (translation)." },
      { enonce: "Deux pièces reliées par une liaison pivot, mais immobilisées par une goupille, font partie de la même classe d'équivalence.", reponse: true, explication: "La goupille supprime le dernier mouvement : plus de mouvement relatif, donc même classe." },
      { enonce: "Si un mécanisme a S classes d'équivalence et S − 1 liaisons, et que son graphe est connexe, c'est une chaîne ouverte.", reponse: true, explication: "γ = (S − 1) − S + 1 = 0 : aucune boucle." },
    ] },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => {
      const S = R(5, 9), L = S + R(0, 2); const g = L - S + 1;
      return { enonce: `Un robot parallèle comporte un bâti, ${S - 1} pièces mobiles (chacune est une classe d'équivalence) et ${L} liaisons ; son graphe est d'un seul tenant. Combien de boucles indépendantes faut-il étudier pour écrire ses fermetures de chaîne ?`, reponse: `${g}`, explication: `S = ${S - 1} + 1 = ${S} (n'oublie pas le bâti). γ = L − S + 1 = ${L} − ${S} + 1 = ${g}.` };
    } },
    { id: "f7", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Un arbre est guidé par deux roulements à billes montés dans un carter. Le modèle « minimal » du schéma cinématique pour la liaison arbre/carter est le plus souvent :", options: ["une liaison pivot", "deux liaisons rotule", "une liaison encastrement", "une liaison hélicoïdale"], correct: 0, explication: "Le schéma minimal remplace l'ensemble des roulements par la liaison équivalente : l'arbre ne peut que tourner, c'est une pivot.", pourquoi: { 1: "Ce serait un schéma détaillé (dit architectural), pas le schéma minimal.", 2: "L'arbre tourne : il y a bien un mouvement relatif." } },
      { enonce: "Un tiroir glisse dans un meuble grâce à deux rails à section rectangulaire. Le mouvement du tiroir par rapport au meuble est modélisé par :", options: ["une glissière", "un pivot glissant", "un appui plan", "une sphère-plan"], correct: 0, explication: "Une seule translation possible (on ne peut pas faire tourner le tiroir) : glissière, 1 ddl.", pourquoi: { 1: "Un pivot glissant permettrait de faire tourner le tiroir autour de l'axe des rails.", 2: "Un appui plan permettrait de déplacer le tiroir latéralement." } },
    ] },
    { id: "f8", type: "completer", niveau: "comprehension", variants: [
      { enonce: "Dans un système bielle-manivelle, la manivelle 1 et la bielle 2 sont reliées par une liaison ___ d'axe perpendiculaire au plan du mouvement.", choix: ["pivot", "glissière", "sphère-plan", "encastrement"], correct: 0, explication: "La bielle ne peut que tourner autour du maneton de la manivelle : pivot." },
      { enonce: "Une liaison pivot glissant a ___ inconnues dans son torseur cinématique.", choix: ["2", "1", "3", "4"], correct: 0, explication: "2 ddl (une rotation, une translation indépendantes) donc 2 inconnues : ω_{x} et v_{x}." },
      { enonce: "La liaison sphère-plan supprime ___ mouvement(s) élémentaire(s).", choix: ["1", "2", "3", "5"], correct: 0, explication: "Elle a 5 ddl : un seul mouvement supprimé, la translation selon la normale." },
    ] },
  ],
  verifications: [
    "Nombres de ddl des 11 liaisons et formes des torseurs cinématiques vérifiés un par un (une composante par mouvement autorisé) ; les domaines de validité (axe, plan (A, x⃗, z⃗) pour cylindre-plan, normale pour sphère-plan) vérifiés par la formule de changement de point dans un script.",
    "Formule BABAR et exemples chiffrés (2 y⃗ m·s^{−1} ; −0,4π x⃗ + 0,3π y⃗, norme 0,5π) vérifiés par produit vectoriel numérique (numpy).",
    "Générateurs (vitesse d'un point, vis-écrou, nombre cyclomatique, QCM par propriété) tirés plusieurs centaines de fois et comparés à un calcul indépendant.",
    "Schémas SVG rendus en image et relus (pas de chevauchement de texte, couleurs lisibles sur fond noir).",
    "La notation « 2/1 » (mouvement de 2 par rapport à 1) est la notation officielle de SII, ce n'est pas une division : elle reste en ligne.",
  ],
  imprecisions: [
    "Le nombre cyclomatique γ est présenté en 1re année comme outil de lecture du graphe ; son usage pour le degré d'hyperstatisme relève de la suite du programme (isostatisme, 2e année).",
    "Les symboles 2D sont dessinés de façon simplifiée ; la norme NF EN ISO 3952 donne aussi des vues de bout et des symboles 3D, non reproduits ici.",
  ],
};
