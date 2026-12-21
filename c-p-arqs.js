// CPGE — Étape 3 (Physique-chimie, MPSI et PTSI) : Signaux électriques dans l'ARQS.
// Contenu rédigé par Claude à partir du programme officiel 2021 (circuits électriques dans l'ARQS). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const fr = (x, d = 6) => String(+(+x).toFixed(d)).replace("-", "−").replace(".", ",");
const num = (x, d = 6) => String(+(+x).toFixed(d)).replace(".", ",");
const retry = (g) => { for (let k = 0; k < 300; k++) { const v = g(); if (v) return v; } throw new Error("tirage impossible"); };
const isDec = (x, d = 3) => Math.abs(x * 10 ** d - Math.round(x * 10 ** d)) < 1e-9;
const par = (a, b) => (a * b) / (a + b);

// ---------- Schémas de circuits (fond noir) ----------
const W = "#fff", BL = "#4ea4ff", OR = "#ffa53a", VE = "#35d07f", RO = "#ff5a5a", VI = "#c792ff";
const r1 = (v) => Math.round(v * 10) / 10;
const ln = (x1, y1, x2, y2, c = W, w = 2, d = "") => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const tx = (x, y, s, c = W, a = "middle", sz = 13) => `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" font-size="${sz}" font-family="sans-serif" text-anchor="${a}">${s}</text>`;
const head = (x, y, ang, c, h = 9, s = 4.5) => { const bx = x - h * Math.cos(ang), by = y - h * Math.sin(ang); return `<polygon points="${r1(x)},${r1(y)} ${r1(bx + s * Math.sin(ang))},${r1(by - s * Math.cos(ang))} ${r1(bx - s * Math.sin(ang))},${r1(by + s * Math.cos(ang))}" fill="${c}"/>`; };
const arrow = (x1, y1, x2, y2, c = W, w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1); return ln(x1, y1, x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a), c, w) + head(x2, y2, a, c); };
const dot = (x, y, c = W, r = 3.5) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
// étiquette avec indice : lbl(x, y, "R", "1") -> R avec un petit 1 en indice
const cw = (t, k) => [...t].reduce((a, ch) => a + ("iIljrtf1".includes(ch) ? 0.36 : 0.62) * k, 0);
const lbl = (x, y, m, sub = "", c = W, a = "middle") => { const wm = cw(m, 14) + 1, ws = cw(sub, 11), x0 = a === "middle" ? x - (wm + ws) / 2 : a === "end" ? x - wm - ws : x; return tx(x0, y, m, c, "start", 14) + (sub ? tx(x0 + wm, y + 4, sub, c, "start", 11) : ""); };
// composant entre deux points alignés (horizontal ou vertical) : R, C, L, E (source idéale), V (voltmètre), D (dipôle quelconque)
const comp = (t, x1, y1, x2, y2, c = W) => {
  const hz = y1 === y2, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, h = { R: 18, D: 18, C: 4, L: 20, E: 13, V: 13 }[t];
  let s = hz ? ln(Math.min(x1, x2), y1, mx - h, my) + ln(mx + h, my, Math.max(x1, x2), y2) : ln(x1, Math.min(y1, y2), mx, my - h) + ln(mx, my + h, x2, Math.max(y1, y2));
  if (t === "R" || t === "D") s += hz ? `<rect x="${mx - 18}" y="${my - 7}" width="36" height="14" fill="none" stroke="${c}" stroke-width="2"/>` : `<rect x="${mx - 7}" y="${my - 18}" width="14" height="36" fill="none" stroke="${c}" stroke-width="2"/>`;
  if (t === "C") s += hz ? ln(mx - 4, my - 13, mx - 4, my + 13, c, 3) + ln(mx + 4, my - 13, mx + 4, my + 13, c, 3) : ln(mx - 13, my - 4, mx + 13, my - 4, c, 3) + ln(mx - 13, my + 4, mx + 13, my + 4, c, 3);
  if (t === "L") s += `<path d="M ${hz ? `${mx - 20} ${my}` : `${mx} ${my - 20}`}${(hz ? " a 5 5 0 0 1 10 0" : " a 5 5 0 0 1 0 10").repeat(4)}" fill="none" stroke="${c}" stroke-width="2"/>`;
  if (t === "E" || t === "V") s += `<circle cx="${mx}" cy="${my}" r="13" fill="none" stroke="${c}" stroke-width="2"/>` + (t === "E" ? (hz ? ln(mx - 13, my, mx + 13, my, c) : ln(mx, my - 13, mx, my + 13, c)) : tx(mx, my + 5, "V", c, "middle", 13));
  return s;
};
const wire = (...p) => `<polyline points="${p.map((q) => q.map(r1).join(",")).join(" ")}" fill="none" stroke="${W}" stroke-width="2"/>`;
// flèche de courant posée sur un fil (pointe en x, y), direction en degrés (0 = droite, 90 = bas)
const iArr = (x, y, d, c = OR) => head(x + 5 * Math.cos((d * Math.PI) / 180), y + 5 * Math.sin((d * Math.PI) / 180), (d * Math.PI) / 180, c, 11, 5.5);

const FIG_NOEUD = (() => {
  const N = [160, 85]; let s = ln(30, 85, 160, 85) + ln(160, 15, 160, 155) + ln(160, 85, 290, 85) + dot(...N, W, 5);
  s += iArr(95, 85, 0) + lbl(95, 75, "i", "1", OR) + iArr(160, 45, 90) + lbl(176, 48, "i", "2", OR, "start") + iArr(230, 85, 0, BL) + lbl(230, 75, "i", "3", BL) + iArr(160, 125, 90, BL) + lbl(176, 128, "i", "4", BL, "start");
  s += tx(150, 102, "N", W, "end");
  return svg(320, 165, s);
})();
const FIG_MAILLE = (() => {
  let s = comp("E", 60, 40, 60, 150) + comp("R", 60, 40, 270, 40) + comp("R", 270, 40, 270, 150) + ln(60, 150, 270, 150);
  s += iArr(110, 40, 0) + lbl(110, 30, "i", "", OR);
  s += arrow(36, 120, 36, 72, RO, 2) + lbl(26, 100, "E", "", RO, "end");
  s += arrow(185, 20, 140, 20, VE, 2) + lbl(165, 14, "u", "1", VE) + lbl(165, 62, "R", "1");
  s += arrow(296, 118, 296, 72, BL, 2) + lbl(304, 100, "u", "2", BL, "start") + lbl(248, 100, "R", "2", W, "end");
  s += `<path d="M 150 110 a 28 22 0 1 1 30 0" fill="none" stroke="${W}" stroke-width="1.5"/>` + head(180, 110, 1.9, W, 8, 4) + tx(165, 140, "sens de parcours", W, "middle", 11);
  return svg(320, 165, s);
})();
const FIG_CONV = (() => {
  let s = comp("D", 20, 60, 140, 60) + iArr(42, 60, 0) + lbl(42, 50, "i", "", OR) + arrow(102, 34, 58, 34, BL) + lbl(80, 26, "u", "", BL);
  s += comp("D", 180, 60, 300, 60) + iArr(202, 60, 0) + lbl(202, 50, "i", "", OR) + arrow(218, 34, 262, 34, BL) + lbl(240, 26, "u", "", BL);
  s += tx(80, 92, "récepteur", W, "middle", 13) + tx(80, 108, "flèches opposées", W, "middle", 11) + tx(240, 92, "générateur", W, "middle", 13) + tx(240, 108, "flèches dans le même sens", W, "middle", 11);
  return svg(320, 118, s);
})();
const FIG_DIPOLES = (() => {
  let s = ""; [["R", "résistance", 35], ["C", "condensateur", 100], ["L", "bobine", 165]].forEach(([t, nom, y]) => {
    s += comp(t, 30, y, 170, y) + iArr(48, y, 0) + lbl(48, y - 10, "i", "", OR) + arrow(122, y - 18, 78, y - 18, BL) + lbl(128, y - 13, "u", "", BL, "start") + lbl(100, y + 26, t, "", W) + tx(190, y + 5, nom, W, "start", 13);
  });
  return svg(320, 200, s);
})();
const FIG_THEV = (() => {
  let s = comp("E", 40, 40, 40, 130) + comp("R", 40, 40, 150, 40) + ln(40, 130, 150, 130) + `<circle cx="150" cy="40" r="4" fill="none" stroke="${W}" stroke-width="2"/><circle cx="150" cy="130" r="4" fill="none" stroke="${W}" stroke-width="2"/>`;
  s += arrow(18, 105, 18, 65, RO) + lbl(12, 90, "E", "", RO, "end") + lbl(95, 28, "r", "", W) + iArr(128, 40, 0) + lbl(128, 62, "i", "", OR);
  s += arrow(168, 115, 168, 55, BL) + lbl(176, 90, "u", "", BL, "start") + tx(150, 24, "A") + tx(150, 152, "B");
  // caractéristique u(i)
  const O = [205, 140]; s += arrow(O[0], O[1], 312, O[1], W, 1.5) + arrow(O[0], O[1], O[0], 20, W, 1.5) + tx(310, O[1] + 16, "i", W, "end") + tx(O[0] + 8, 28, "u", W, "start");
  s += ln(O[0], 50, 290, O[1], VE, 2.5) + lbl(O[0] - 4, 55, "E", "", VE, "end") + lbl(290, O[1] + 16, "I", "cc", VE);
  return svg(320, 165, s);
})();
const FIG_ASSOC = (() => {
  let s = comp("R", 20, 40, 160, 40) + comp("R", 160, 40, 300, 40) + lbl(90, 24, "R", "1") + lbl(230, 24, "R", "2") + tx(160, 70, "en série : même courant", W, "middle", 12);
  s += ln(20, 130, 90, 130) + ln(90, 105, 90, 155) + comp("R", 90, 105, 230, 105) + comp("R", 90, 155, 230, 155) + ln(230, 105, 230, 155) + ln(230, 130, 300, 130) + dot(90, 130) + dot(230, 130);
  s += lbl(160, 92, "R", "1") + lbl(160, 180, "R", "2") + tx(160, 202, "en parallèle : même tension", W, "middle", 12);
  return svg(320, 210, s);
})();
const divT = (volt) => {
  let s = comp("E", 50, 30, 50, 170) + ln(50, 30, 200, 30) + comp("R", 200, 30, 200, 100) + comp("R", 200, 100, 200, 170) + ln(50, 170, 200, 170) + dot(200, 100);
  s += arrow(28, 125, 28, 75, RO) + lbl(20, 104, "E", "", RO, "end") + iArr(120, 30, 0) + lbl(120, 20, "i", "", OR) + lbl(185, 70, "R", "1", W, "end") + lbl(185, 140, "R", "2", W, "end");
  if (volt) s += ln(200, 100, 262, 100) + comp("V", 262, 100, 262, 170) + ln(200, 170, 262, 170) + dot(200, 170) + arrow(288, 158, 288, 112, BL) + lbl(296, 140, "u", "", BL, "start");
  else s += arrow(225, 158, 225, 112, BL) + lbl(233, 140, "u", "2", BL, "start");
  return svg(320, 185, s);
};
const FIG_DIVT = divT(false), FIG_VOLT = divT(true);
const FIG_DIVI = (() => {
  let s = ln(20, 95, 90, 95) + ln(90, 50, 90, 140) + comp("R", 90, 50, 230, 50) + comp("R", 90, 140, 230, 140) + ln(230, 50, 230, 140) + ln(230, 95, 300, 95) + dot(90, 95) + dot(230, 95);
  s += iArr(50, 95, 0) + lbl(50, 85, "i", "", OR) + iArr(118, 50, 0, VE) + lbl(118, 40, "i", "1", VE) + iArr(118, 140, 0, BL) + lbl(118, 130, "i", "2", BL) + lbl(160, 34, "R", "1") + lbl(160, 168, "R", "2");
  return svg(320, 180, s);
})();
const FIG_EXO2 = (() => {
  let s = comp("E", 40, 40, 40, 160) + comp("R", 40, 40, 180, 40) + ln(180, 40, 270, 40) + comp("R", 180, 40, 180, 160) + comp("R", 270, 40, 270, 160) + ln(40, 160, 270, 160) + dot(180, 40) + dot(180, 160);
  s += arrow(18, 125, 18, 75, RO) + lbl(12, 104, "E", "", RO, "end") + lbl(110, 26, "R", "1") + iArr(75, 40, 0) + lbl(75, 30, "I", "", OR);
  s += lbl(196, 105, "R", "2", W, "start") + iArr(180, 70, 90, VE) + lbl(194, 72, "I", "2", VE, "start") + lbl(286, 105, "R", "3", W, "start") + iArr(270, 70, 90, BL) + lbl(284, 72, "I", "3", BL, "start");
  return svg(320, 175, s);
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "courant (intensité)" }, { c: "v", x: "tension" }];

export default {
  id: "p-arqs",
  module: "cpge",
  matiere: "Physique-chimie",
  titre: "Signaux électriques dans l'ARQS",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 3,
  prerequis: ["Niveau bac : loi d'Ohm, loi des nœuds et loi des mailles", "Niveau bac : puissance électrique P = UI"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Un circuit électrique transporte de l'énergie et de l'information. Ce chapitre donne les règles de base pour **calculer les courants et les tensions** dans n'importe quel circuit : ce sont les outils de toute l'électrocinétique de prépa." },
    { t: "intro", x: "Tout repose sur une approximation, l'**ARQS** : le circuit est assez petit pour que le signal électrique s'y propage instantanément. Les lois de Kirchhoff, les associations et les ponts diviseurs permettent ensuite de résoudre presque tous les exercices." },
    { t: "liste", items: ["Définir charge, [o]intensité[/o], potentiel et [v]tension[/v]", "Savoir quand l'ARQS s'applique", "Appliquer la loi des nœuds et la loi des mailles", "Connaître les dipôles R, C, L et le modèle de Thévenin", "Associer des résistances en série et en parallèle", "Utiliser les ponts diviseurs de tension et de courant", "Faire un bilan de puissance et d'énergie"] },
  ],
  notions: [
    {
      id: "courant",
      titre: "Charge, intensité et ARQS",
      cartes: [
        [
          { t: "def", x: "La [r]charge électrique[/r] q se mesure en coulombs (C). Elle est **quantifiée** : q = N e, avec la charge élémentaire e = 1,6 × 10^{-19} C (un électron porte −e). Dans un système isolé, la charge totale se **conserve**." },
          { t: "def", x: "L'[r]intensité[/r] du courant est le débit de charge à travers une section du conducteur : [o]i = {{dq/dt}}[/o], en ampères (A). Si i = I est constant, la charge qui passe en Δt vaut Q = I Δt." },
          { t: "expl", x: "Le courant est une grandeur **algébrique** : on choisit un sens avec une flèche sur le fil. Si i < 0, le courant circule en fait dans l'autre sens. Le sens conventionnel est opposé au mouvement des électrons." },
          { t: "formule", x: "I = 2,0 A pendant 10 s : Q = 20 C, soit N = {{20|1,6 × 10^{-19}}} = 1,25 × 10^{20} électrons" },
          { t: "cases", items: ["DEL : i ≈ 10 mA", "chargeur de téléphone : i ≈ 1 A", "radiateur : i ≈ 10 A", "pile : 1,5 V", "port USB : 5 V", "prise du secteur : 230 V"] },
        ],
        [
          { t: "def", x: "[r]ARQS[/r] (approximation des régimes quasi stationnaires) : on néglige le temps de propagation du signal électrique dans le circuit. C'est valable si la taille L du circuit est très petite devant la longueur d'onde : [r]L ≪ λ = {{c/f}}[/r]." },
          { t: "expl", x: "Conséquence essentielle : dans l'ARQS, l'intensité est **la même en tout point d'une branche** (d'un ensemble de dipôles en série)." },
          { t: "cases", items: ["f = 50 Hz (secteur) : λ = 6 × 10^{6} m = 6000 km", "f = 1 MHz : λ = 300 m", "f = 1 GHz (Wi-Fi, téléphone) : λ = 30 cm"] },
          { t: "expl", x: "Un circuit de TP (taille environ 1 m) est donc dans l'ARQS jusqu'à quelques MHz, mais **pas** à 1 GHz." },
        ],
      ],
      minitest: [
        { id: "co1", type: "calcul", niveau: "revision", gen: () => { const I = pick([20, 50, 100, 200, 500]), t = pick([1, 2, 5, 10]); return { enonce: `Un courant constant de ${I} mA circule pendant ${t} min. Quelle charge traverse une section du fil, en C ?`, reponse: num((I / 1000) * t * 60), unite: "C", explication: `Q = I Δt = ${fr(I / 1000)} A × ${t * 60} s = ${fr((I / 1000) * t * 60)} C. Attention aux unités : A et s.` }; } },
        { id: "co2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Un circuit de 50 cm est alimenté à la fréquence f. Dans quel cas l'ARQS est-elle valable ?", options: ["f = 10 kHz", "f = 2 GHz", "f = 600 MHz", "Jamais"], correct: 0, explication: "À 10 kHz, λ = {{3 × 10^{8}|10^{4}}} = 30 km ≫ 0,5 m.", pourquoi: { 1: "λ = 15 cm, plus petit que le circuit.", 2: "λ = 50 cm, comparable au circuit : pas d'ARQS." } },
          { enonce: "Dans l'ARQS, deux dipôles en série sont parcourus :", options: ["par le même courant", "par des courants opposés", "par des courants différents en général", "par aucun courant"], correct: 0, explication: "Dans l'ARQS, l'intensité est la même tout le long d'une branche.", pourquoi: { 2: "Ce serait le cas hors ARQS (propagation), pas dans les circuits étudiés ici." } },
        ] },
        { id: "co3", type: "vf", niveau: "revision", variants: [
          { enonce: "Une intensité i = −2 A signifie qu'un courant de 2 A circule dans le sens inverse de la flèche.", reponse: true, explication: "i est algébrique : son signe se lit par rapport au sens choisi." },
          { enonce: "Le sens conventionnel du courant est celui du déplacement des électrons.", reponse: false, explication: "C'est l'inverse : les électrons (charge négative) se déplacent en sens opposé au courant." },
        ] },
      ],
    },
    {
      id: "kirchhoff",
      titre: "Tension et lois de Kirchhoff",
      cartes: [
        [
          { t: "def", x: "Chaque point d'un circuit a un [r]potentiel[/r] V (en volts). Il est défini à une constante près : on choisit un point de référence, la **masse**, où V = 0." },
          { t: "def", x: "[r]Tension[/r] entre A et B : [v]u_{AB} = V_{A} − V_{B}[/v]. On la représente par une flèche qui pointe **vers A**." },
          { t: "cases", items: ["u_{BA} = −u_{AB}", "additivité : u_{AC} = u_{AB} + u_{BC}", "un fil idéal : tension nulle entre ses extrémités"] },
          { t: "def", x: "[r]Loi des nœuds[/r] : en un nœud, la somme des courants qui arrivent est égale à la somme des courants qui partent. C'est la conservation de la charge (dans l'ARQS)." },
          { t: "figure", svg: FIG_NOEUD, legende: "Loi des nœuds en N : i_{1} + i_{2} = i_{3} + i_{4}." },
        ],
        [
          { t: "def", x: "[r]Loi des mailles[/r] : on parcourt une maille (boucle fermée) dans un sens choisi. La somme des tensions est nulle, en comptant + une tension dont la flèche est dans le sens du parcours et − sinon." },
          { t: "figure", svg: FIG_MAILLE, legende: "Parcours dans le sens horaire : E − u_{1} − u_{2} = 0, donc E = u_{1} + u_{2}." },
          { t: "expl", x: "Méthode : ne cherche pas les signes « au feeling ». Dessine les flèches, choisis un sens de parcours, puis applique la règle mécaniquement." },
          { t: "formule", x: "E = 12 V et u_{1} = 5 V : u_{2} = 12 − 5 = 7 V" },
        ],
      ],
      minitest: [
        { id: "ki1", type: "calcul", niveau: "revision", gen: () => { const i1 = R(2, 9), i2 = R(1, 6), i3 = R(1, i1 + i2 - 1); return { enonce: `En un nœud, i_{1} = ${i1} A et i_{2} = ${i2} A arrivent, i_{3} = ${i3} A et i_{4} repartent. Calcule i_{4} en A.`, reponse: `${i1 + i2 - i3}`, unite: "A", explication: `Loi des nœuds : i_{1} + i_{2} = i_{3} + i_{4}, donc i_{4} = ${i1} + ${i2} − ${i3} = ${i1 + i2 - i3} A.` }; } },
        { id: "ki2", type: "calcul", niveau: "revision", gen: () => { const ab = R(-9, 12), bc = R(-9, 9); return { enonce: `Dans un circuit, u_{AB} = ${fr(ab)} V et u_{BC} = ${fr(bc)} V. Calcule u_{CA} en V.`, reponse: `${-(ab + bc)}`, unite: "V", explication: `u_{AB} + u_{BC} + u_{CA} = (V_{A} − V_{B}) + (V_{B} − V_{C}) + (V_{C} − V_{A}) = 0, donc u_{CA} = −(${fr(ab)} + ${fr(bc)}) = ${fr(-(ab + bc))} V.` }; } },
        { id: "ki3", type: "vf", niveau: "revision", variants: [
          { enonce: "u_{AB} = V_{A} − V_{B}, et sa flèche pointe vers A.", reponse: true, explication: "Convention française : la flèche de u_{AB} pointe vers le premier point, A." },
          { enonce: "La loi des nœuds traduit la conservation de l'énergie.", reponse: false, explication: "Elle traduit la conservation de la **charge** : il n'y a pas d'accumulation de charges en un nœud." },
          { enonce: "Le potentiel d'un point est défini à une constante près.", reponse: true, explication: "Seules les différences de potentiel (tensions) ont un sens physique : on fixe V = 0 à la masse." },
        ] },
      ],
    },
    {
      id: "dipoles",
      titre: "Conventions et dipôles R, C, L",
      cartes: [
        [
          { t: "def", x: "Un [r]dipôle[/r] est un composant à deux bornes, caractérisé par la relation entre [v]u[/v] et [o]i[/o]. Deux façons d'orienter les flèches :" },
          { t: "figure", svg: FIG_CONV, legende: "Convention récepteur : flèches de u et de i en sens opposés. Convention générateur : même sens." },
          { t: "def", x: "[r]Résistance[/r] (convention récepteur) : [r]u = R i[/r] (loi d'Ohm), R en ohms (Ω). Conductance : G = {{1/R}}, en siemens (S)." },
          { t: "def", x: "[r]Condensateur[/r] : q = C u et [r]i = C {{du/dt}}[/r], C en farads (F). [r]Bobine idéale[/r] : [r]u = L {{di/dt}}[/r], L en henrys (H). Les deux en convention récepteur." },
          { t: "figure", svg: FIG_DIPOLES, legende: "Symboles normalisés, en convention récepteur." },
        ],
        [
          { t: "cases", items: ["résistances usuelles : de 10 Ω à 1 MΩ", "condensateurs usuels : du pF au mF (souvent quelques µF)", "bobines usuelles : du µH à environ 1 H (souvent quelques mH)"] },
          { t: "expl", x: "En **régime continu** (tout est constant), {{du/dt}} = 0 et {{di/dt}} = 0. Donc un condensateur a i = 0 : il se comporte comme un **interrupteur ouvert**. Une bobine a u = 0 : elle se comporte comme un **fil**." },
          { t: "formule", x: "R = 220 Ω et i = 20 mA : u = 220 × 0,020 = 4,4 V" },
          { t: "formule", x: "C = 10 µF, u augmente régulièrement de 5 V en 1 ms : i = 10 × 10^{-6} × {{5|10^{-3}}} = 0,050 A = 50 mA" },
          { t: "expl", x: "Piège : avec la convention générateur, la loi d'Ohm devient u = −R i." },
        ],
      ],
      minitest: [
        { id: "di1", type: "calcul", niveau: "revision", gen: () => { const Rr = pick([100, 150, 220, 330, 470, 1000]), i = pick([5, 10, 20, 30, 50]); return { enonce: `Une résistance R = ${Rr} Ω est parcourue par i = ${i} mA (convention récepteur). Calcule la tension u à ses bornes, en V.`, reponse: num((Rr * i) / 1000), unite: "V", explication: `u = R i = ${Rr} × ${fr(i / 1000)} = ${fr((Rr * i) / 1000)} V (i doit être en A).` }; } },
        { id: "di2", type: "calcul", niveau: "revision", gen: () => { const C = pick([1, 2, 5, 10, 47, 100]), dU = pick([2, 5, 10]), dt = pick([1, 2, 5, 10]); const i = ((C * 1e-6 * dU) / (dt * 1e-3)) * 1000; return { enonce: `La tension aux bornes d'un condensateur de ${C} µF augmente régulièrement de ${dU} V en ${dt} ms. Calcule le courant qui le traverse (convention récepteur), en mA.`, reponse: num(i), unite: "mA", explication: `i = C {{du/dt}} = ${C} × 10^{-6} × {{${dU}|${dt} × 10^{-3}}} = ${fr(i / 1000)} A = ${fr(i)} mA.` }; } },
        { id: "di3", type: "qcm", niveau: "revision", variants: [
          { enonce: "En régime continu permanent, un condensateur se comporte comme :", options: ["un interrupteur ouvert", "un fil", "une résistance nulle", "une source de courant"], correct: 0, explication: "u constante donc i = C {{du/dt}} = 0 : aucun courant ne le traverse.", pourquoi: { 1: "C'est le cas de la **bobine** (u = L {{di/dt}} = 0)." } },
          { enonce: "En régime continu permanent, une bobine idéale se comporte comme :", options: ["un fil", "un interrupteur ouvert", "une résistance infinie", "un condensateur"], correct: 0, explication: "i constant donc u = L {{di/dt}} = 0 : c'est un fil.", pourquoi: { 1: "C'est le cas du **condensateur**." } },
        ] },
      ],
    },
    {
      id: "sources",
      titre: "Sources, modèle de Thévenin et point de fonctionnement",
      cartes: [
        [
          { t: "def", x: "[r]Source idéale de tension[/r] : elle impose u = E, quel que soit le courant qu'elle débite. E est sa force électromotrice (f.é.m.)." },
          { t: "def", x: "[r]Modèle de Thévenin[/r] d'une source réelle : une source idéale E en série avec une **résistance interne** r. En convention générateur : [r]u = E − r i[/r]." },
          { t: "figure", svg: FIG_THEV, legende: "Modèle de Thévenin et sa caractéristique : u = E à vide (i = 0), u = 0 en court-circuit (i = I_{cc} = {{E/r}})." },
          { t: "def", x: "[r]Point de fonctionnement[/r] : quand on branche une résistance R aux bornes de la source, u et i vérifient en même temps u = E − r i et u = R i. D'où [r]i = {{E|R + r}}[/r]." },
          { t: "formule", x: "E = 12 V, r = 1 Ω, R = 5 Ω : i = {{12|6}} = 2 A et u = 5 × 2 = 10 V (et non 12 V)" },
        ],
        [
          { t: "def", x: "Tout appareil a une [r]résistance d'entrée[/r] (vue depuis ses bornes d'entrée) ; une source a une [r]résistance de sortie[/r] (sa résistance interne)." },
          { t: "cases", items: ["voltmètre, oscilloscope : grande résistance d'entrée (1 MΩ à 10 MΩ)", "ampèremètre : petite résistance d'entrée", "générateur basse fréquence (GBF) : résistance de sortie 50 Ω"] },
          { t: "expl", x: "Un bon voltmètre doit avoir une résistance d'entrée **très grande** devant les résistances du circuit, sinon il dévie du courant et fausse la mesure (voir l'exercice 4)." },
          { t: "expl", x: "Un dipôle est **linéaire** si sa caractéristique u(i) est une droite (résistance, source de Thévenin). Une diode est un exemple de dipôle non linéaire." },
        ],
      ],
      minitest: [
        { id: "so1", type: "calcul", niveau: "revision", gen: () => retry(() => { const E = pick([4.5, 6, 9, 12, 24]), r = pick([0.5, 1, 2, 3]), Rr = pick([2, 4, 5, 7, 10, 15]); const i = E / (Rr + r); if (!isDec(i, 3)) return null; return { enonce: `Une source (E = ${fr(E)} V, r = ${fr(r)} Ω) alimente une résistance R = ${Rr} Ω. Calcule le courant i, en A.`, reponse: num(i), unite: "A", explication: `Loi des mailles : E = r i + R i, donc i = {{E|R + r}} = {{${fr(E)}|${fr(Rr + r)}}} = ${fr(i)} A.` }; }) },
        { id: "so2", type: "calcul", niveau: "revision", gen: () => { const E = pick([6, 9, 12]), r = pick([0.5, 1, 2]), i = pick([0.5, 1, 2]); return { enonce: `Une pile (E = ${E} V, r = ${fr(r)} Ω) débite un courant i = ${fr(i)} A. Calcule la tension u à ses bornes (convention générateur), en V.`, reponse: num(E - r * i), unite: "V", explication: `u = E − r i = ${E} − ${fr(r)} × ${fr(i)} = ${fr(E - r * i)} V. Une partie de la f.é.m. est « perdue » dans la résistance interne.` }; } },
        { id: "so3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Pour perturber le moins possible le circuit, un voltmètre doit avoir une résistance d'entrée :", options: ["très grande", "très petite", "égale à celle du circuit", "nulle"], correct: 0, explication: "Branché en parallèle, il ne doit presque pas dériver de courant.", pourquoi: { 1: "C'est ce qu'on veut pour un **ampèremètre**, branché en série." } },
          { enonce: "La tension à vide d'une source de Thévenin (aucun courant débité) vaut :", options: ["E", "0", "r × E", "{{E/r}}"], correct: 0, explication: "u = E − r × 0 = E.", pourquoi: { 3: "{{E/r}} est le courant de court-circuit, pas une tension." } },
        ] },
      ],
    },
    {
      id: "associations",
      titre: "Associations de résistances",
      cartes: [
        [
          { t: "def", x: "[r]En série[/r] (même courant) : les tensions s'ajoutent, donc [r]R_{éq} = R_{1} + R_{2}[/r]." },
          { t: "def", x: "[r]En parallèle[/r] (même tension) : les courants s'ajoutent, donc les **conductances** s'ajoutent : [r]{{1|R_{éq}}} = {{1|R_{1}}} + {{1|R_{2}}}[/r], soit R_{éq} = {{R_{1} R_{2}|R_{1} + R_{2}}}." },
          { t: "figure", svg: FIG_ASSOC, legende: "Résistances en série (en haut) et en parallèle (en bas)." },
          { t: "cases", items: ["6 Ω et 3 Ω en série : 9 Ω", "6 Ω et 3 Ω en parallèle : {{18/9}} = 2 Ω", "n résistances R en parallèle : {{R/n}}", "deux résistances R en parallèle : {{R/2}}"] },
        ],
        [
          { t: "expl", x: "Vérification rapide : en série, R_{éq} est **plus grande** que la plus grande ; en parallèle, R_{éq} est **plus petite** que la plus petite." },
          { t: "expl", x: "Démonstration (série) : u = u_{1} + u_{2} = R_{1} i + R_{2} i = (R_{1} + R_{2}) i. (Parallèle) : i = i_{1} + i_{2} = {{u|R_{1}}} + {{u|R_{2}}}." },
          { t: "expl", x: "Pour un réseau, on simplifie **pas à pas** en repérant les associations élémentaires : deux dipôles ne sont en série que s'il n'y a aucun nœud entre eux." },
        ],
      ],
      minitest: [
        { id: "as1", type: "calcul", niveau: "revision", gen: () => { const [a, b] = pick([[6, 3], [4, 4], [12, 6], [10, 15], [20, 30], [12, 4], [6, 12], [30, 60], [10, 40]]); return { enonce: `Calcule la résistance équivalente à ${a} Ω et ${b} Ω branchées en parallèle, en Ω.`, reponse: num(par(a, b)), unite: "Ω", explication: `R_{éq} = {{R_{1} R_{2}|R_{1} + R_{2}}} = {{${a * b}|${a + b}}} = ${fr(par(a, b))} Ω (plus petite que ${Math.min(a, b)} Ω, c'est cohérent).` }; } },
        { id: "as2", type: "calcul", niveau: "revision", gen: () => { const n = R(2, 6), Rr = pick([10, 20, 60, 120]); return { enonce: `${n} résistances identiques de ${Rr} Ω sont branchées en parallèle. Calcule la résistance équivalente en Ω.`, reponse: num(Rr / n), unite: "Ω", explication: `Les conductances s'ajoutent : G_{éq} = {{${n}|${Rr}}}, donc R_{éq} = {{${Rr}|${n}}} = ${fr(Rr / n)} Ω.` }; } },
        { id: "as3", type: "vf", niveau: "revision", variants: [
          { enonce: "Deux résistances en parallèle ont une résistance équivalente plus grande que chacune d'elles.", reponse: false, explication: "C'est l'inverse : en parallèle on ouvre un chemin de plus, R_{éq} est plus petite que la plus petite." },
          { enonce: "Pour des résistances en parallèle, ce sont les conductances qui s'ajoutent.", reponse: true, explication: "G_{éq} = G_{1} + G_{2}, avec G = {{1/R}}." },
        ] },
      ],
    },
    {
      id: "diviseurs",
      titre: "Ponts diviseurs de tension et de courant",
      cartes: [
        [
          { t: "def", x: "[r]Diviseur de tension[/r] : deux résistances **en série**, parcourues par le même courant, sous la tension E. La tension aux bornes de R_{2} vaut [r]u_{2} = {{R_{2}|R_{1} + R_{2}}} E[/r]." },
          { t: "figure", svg: FIG_DIVT, legende: "Pont diviseur de tension : la tension E se partage proportionnellement aux résistances." },
          { t: "expl", x: "Condition d'utilisation : R_{1} et R_{2} doivent être parcourues par le **même** courant. Si on branche quelque chose au point milieu qui consomme du courant, la formule ne s'applique plus directement." },
          { t: "formule", x: "E = 12 V, R_{1} = 1 kΩ, R_{2} = 2 kΩ : u_{2} = {{2|3}} × 12 = 8 V" },
        ],
        [
          { t: "def", x: "[r]Diviseur de courant[/r] : deux résistances **en parallèle**, traversées au total par le courant i. Le courant dans R_{1} vaut [r]i_{1} = {{R_{2}|R_{1} + R_{2}}} i = {{G_{1}|G_{1} + G_{2}}} i[/r]." },
          { t: "figure", svg: FIG_DIVI, legende: "Pont diviseur de courant : le courant passe davantage par la plus petite résistance." },
          { t: "expl", x: "Piège classique : pour i_{1}, c'est R_{2} (l'**autre** résistance) qui est au numérateur. Vérifie toujours : la plus petite résistance reçoit le plus grand courant." },
          { t: "formule", x: "i = 30 mA, R_{1} = 100 Ω, R_{2} = 200 Ω : i_{1} = {{200|300}} × 30 = 20 mA et i_{2} = 10 mA" },
        ],
      ],
      minitest: [
        { id: "dv1", type: "calcul", niveau: "revision", gen: () => retry(() => { const E = pick([5, 6, 9, 10, 12, 15]), a = pick([1, 2, 3, 4, 10]), b = pick([1, 2, 3, 5, 6]); const u = (b / (a + b)) * E; if (!isDec(u, 3)) return null; return { enonce: `Pont diviseur de tension : E = ${E} V, R_{1} = ${a} kΩ, R_{2} = ${b} kΩ (rien n'est branché au point milieu). Calcule u_{2}, en V.`, reponse: num(u), unite: "V", explication: `u_{2} = {{R_{2}|R_{1} + R_{2}}} E = {{${b}|${a + b}}} × ${E} = ${fr(u)} V.` }; }) },
        { id: "dv2", type: "calcul", niveau: "revision", gen: () => retry(() => { const i = pick([10, 20, 30, 60, 90]), a = pick([10, 20, 30, 50, 100]), b = pick([10, 20, 40, 50, 60]); if (a === b) return null; const i1 = (b / (a + b)) * i; if (!isDec(i1, 3)) return null; return { enonce: `Un courant i = ${i} mA se partage entre R_{1} = ${a} Ω et R_{2} = ${b} Ω en parallèle. Calcule le courant i_{1} dans R_{1}, en mA.`, reponse: num(i1), unite: "mA", explication: `i_{1} = {{R_{2}|R_{1} + R_{2}}} i = {{${b}|${a + b}}} × ${i} = ${fr(i1)} mA. ${a < b ? "R_{1} est la plus petite : elle reçoit le plus de courant." : "R_{1} est la plus grande : elle reçoit le moins de courant."}` }; }) },
        { id: "dv3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Dans un diviseur de courant (R_{1} ∥ R_{2}, courant total i), i_{2} vaut :", options: ["{{R_{1}|R_{1} + R_{2}}} i", "{{R_{2}|R_{1} + R_{2}}} i", "{{R_{1} + R_{2}|R_{1}}} i", "{{R_{1}|R_{2}}} i"], correct: 0, explication: "C'est l'**autre** résistance (R_{1}) qui est au numérateur. Ou bien : i_{2} = {{G_{2}|G_{1} + G_{2}}} i.", pourquoi: { 1: "C'est la formule du diviseur de **tension**, appliquée à tort au courant." } },
          { enonce: "Dans un diviseur de tension (R_{1} en série avec R_{2}, sous E), u_{1} vaut :", options: ["{{R_{1}|R_{1} + R_{2}}} E", "{{R_{2}|R_{1} + R_{2}}} E", "{{R_{1}|R_{2}}} E", "E"], correct: 0, explication: "Même courant {{E|R_{1} + R_{2}}}, donc u_{1} = R_{1} × {{E|R_{1} + R_{2}}}.", pourquoi: { 1: "Ça, c'est u_{2}." } },
        ] },
      ],
    },
    {
      id: "puissance",
      titre: "Puissance et énergie",
      cartes: [
        [
          { t: "def", x: "[r]Puissance électrique[/r] : P = u i, en watts (W). En **convention récepteur**, P est la puissance **reçue** par le dipôle ; en **convention générateur**, c'est la puissance **fournie**." },
          { t: "expl", x: "Si la puissance reçue calculée est négative, le dipôle fournit en réalité de l'énergie (il se comporte en générateur)." },
          { t: "def", x: "[r]Effet Joule[/r] : une résistance reçoit P = R i^{2} = {{u^{2}/R}} ≥ 0, toujours convertie en chaleur." },
          { t: "def", x: "[r]Énergie[/r] reçue pendant Δt à puissance constante : W = P Δt, en joules (J). Unité pratique : 1 kWh = 3,6 × 10^{6} J." },
          { t: "formule", x: "R = 100 Ω, i = 0,20 A : P = 100 × 0,20^{2} = 4,0 W ; en 1 h : W = 4,0 × 3600 = 14 400 J = 4,0 Wh" },
        ],
        [
          { t: "def", x: "[r]Énergie stockée[/r] : un condensateur stocke [r]E_{C} = {{1/2}} C u^{2}[/r] ; une bobine stocke [r]E_{L} = {{1/2}} L i^{2}[/r]." },
          { t: "expl", x: "Démonstration (condensateur) : P = u i = u C {{du/dt}} = {{d|dt}}({{1/2}} C u^{2}). La puissance reçue est la dérivée de l'énergie stockée." },
          { t: "expl", x: "Conséquence : une énergie ne peut pas varier instantanément (il faudrait une puissance infinie). Donc la tension d'un condensateur et le courant d'une bobine sont **continus** ; ce sera la clé du chapitre suivant." },
          { t: "formule", x: "C = 100 µF chargé sous 10 V : E_{C} = {{1/2}} × 100 × 10^{-6} × 10^{2} = 5,0 mJ" },
        ],
      ],
      minitest: [
        { id: "pu1", type: "calcul", niveau: "revision", gen: () => { const Rr = pick([10, 20, 50, 100, 200]), i = pick([0.1, 0.2, 0.5, 1, 2]); return { enonce: `Une résistance de ${Rr} Ω est parcourue par ${fr(i)} A. Calcule la puissance dissipée par effet Joule, en W.`, reponse: num(Rr * i * i), unite: "W", explication: `P = R i^{2} = ${Rr} × ${fr(i)}^{2} = ${fr(Rr * i * i)} W.` }; } },
        { id: "pu2", type: "calcul", niveau: "revision", gen: () => { const C = pick([10, 47, 100, 220, 1000]), U = pick([5, 10, 12, 20]); const E = 0.5 * C * 1e-6 * U * U * 1000; return { enonce: `Un condensateur de ${C} µF est chargé sous ${U} V. Calcule l'énergie stockée, en mJ.`, reponse: num(E), unite: "mJ", explication: `E_{C} = {{1/2}} C u^{2} = {{1/2}} × ${C} × 10^{-6} × ${U * U} = ${fr(E / 1000)} J = ${fr(E)} mJ.` }; } },
        { id: "pu3", type: "vf", niveau: "revision", variants: [
          { enonce: "En convention récepteur, un dipôle avec u = 4 V et i = −3 A reçoit −12 W, donc il fournit 12 W.", reponse: true, explication: "P_{reçue} = u i = −12 W < 0 : il se comporte en générateur." },
          { enonce: "Une résistance peut fournir de l'énergie au circuit.", reponse: false, explication: "P = R i^{2} ≥ 0 : une résistance reçoit toujours de l'énergie (dissipée en chaleur)." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Batterie de téléphone",
      enonce: [
        { t: "texte", x: "Une batterie de téléphone porte l'indication « 3000 mAh ; 3,7 V »." },
        { t: "texte", x: "1) Quelle charge (en C) la batterie peut-elle débiter ? Combien d'électrons cela représente-t-il ?\n2) Le téléphone consomme en moyenne 200 mA. Quelle est son autonomie ?\n3) Quelle énergie la batterie stocke-t-elle (en J puis en Wh) ?" },
      ],
      corrige: [
        { t: "expl", x: "1) « mAh » est une unité de charge : Q = 3,000 A × 3600 s = **10 800 C**, soit N = {{10 800|1,6 × 10^{-19}}} = **6,75 × 10^{22}** électrons." },
        { t: "expl", x: "2) Δt = {{Q/I}} = {{10 800|0,200}} = 54 000 s = **15 h**." },
        { t: "expl", x: "3) W = Q U = 10 800 × 3,7 ≈ **4,0 × 10^{4} J**, soit {{39 960|3600}} ≈ **11 Wh**." },
        { t: "texte", x: "Vérification : 3,0 A × 3,7 V × 1 h ≈ 11 Wh. ✓" },
      ],
    },
    {
      titre: "Exercice 2 — Résoudre un circuit à deux mailles",
      enonce: [
        { t: "texte", x: "Une source idéale E = 12 V alimente R_{1} = 2 Ω en série avec l'association en parallèle de R_{2} = 6 Ω et R_{3} = 3 Ω." },
        { t: "figure", svg: FIG_EXO2, legende: "Circuit étudié." },
        { t: "texte", x: "1) Calcule la résistance équivalente et le courant I.\n2) Calcule I_{2} et I_{3}.\n3) Fais le bilan de puissance." },
      ],
      corrige: [
        { t: "expl", x: "1) R_{2} ∥ R_{3} = {{6 × 3|6 + 3}} = 2 Ω, puis R_{éq} = 2 + 2 = 4 Ω. Donc **I = {{12|4}} = 3 A**." },
        { t: "expl", x: "2) Tension aux bornes du bloc parallèle : U = 2 × 3 = 6 V. I_{2} = {{6|6}} = **1 A** et I_{3} = {{6|3}} = **2 A** (ou diviseur de courant : I_{2} = {{3|9}} × 3 = 1 A)." },
        { t: "expl", x: "Vérification avec la loi des nœuds : I_{2} + I_{3} = 3 A = I. ✓" },
        { t: "expl", x: "3) La source fournit E I = 36 W. Reçu : R_{1} I^{2} = 18 W, R_{2} I_{2}^{2} = 6 W, R_{3} I_{3}^{2} = 12 W, total 36 W. ✓" },
      ],
    },
    {
      titre: "Exercice 3 — Puissance maximale",
      enonce: [
        { t: "texte", x: "Une pile (E = 9,0 V, r = 3,0 Ω) alimente une résistance de charge R." },
        { t: "texte", x: "1) Pour R = 6,0 Ω, calcule i, u et la puissance P reçue par R.\n2) Exprime P en fonction de R, puis trouve la valeur de R qui rend P maximale. Que vaut P_{max} ?" },
      ],
      corrige: [
        { t: "expl", x: "1) i = {{E|R + r}} = {{9,0|9,0}} = **1,0 A**, u = R i = **6,0 V**, P = u i = **6,0 W**." },
        { t: "expl", x: "2) P = R i^{2} = {{R E^{2}|(R + r)^{2}}}. En dérivant par rapport à R : {{dP|dR}} = E^{2} {{(R + r)^{2} − 2R(R + r)|(R + r)^{4}}} = E^{2} {{r − R|(R + r)^{3}}}." },
        { t: "expl", x: "La dérivée s'annule pour **R = r** (positive avant, négative après : c'est un maximum). Alors P_{max} = {{E^{2}|4r}} = {{81|12}} = **6,75 W**." },
        { t: "texte", x: "Vérification : R = r = 3 Ω donne i = 1,5 A et P = 3 × 1,5^{2} = 6,75 W. ✓ (C'est l'adaptation d'impédance.)" },
      ],
    },
    {
      titre: "Exercice 4 — Le voltmètre qui perturbe la mesure",
      enonce: [
        { t: "texte", x: "Un pont diviseur est formé de R_{1} = R_{2} = 1,0 MΩ sous E = 10 V. On mesure u aux bornes de R_{2} avec un voltmètre de résistance d'entrée R_{V}." },
        { t: "figure", svg: FIG_VOLT, legende: "Le voltmètre est en parallèle sur R_{2}." },
        { t: "texte", x: "1) Quelle tension attend-on sans voltmètre ?\n2) Que mesure-t-on avec R_{V} = 1,0 MΩ ? Avec R_{V} = 10 MΩ ?" },
      ],
      corrige: [
        { t: "expl", x: "1) Diviseur de tension : u = {{1,0|2,0}} × 10 = **5,0 V**." },
        { t: "expl", x: "2) Le voltmètre est en parallèle sur R_{2} : on remplace R_{2} par R' = R_{2} ∥ R_{V}, puis on applique le diviseur avec R_{1} et R'." },
        { t: "expl", x: "R_{V} = 1,0 MΩ : R' = 0,50 MΩ et u = {{0,50|1,50}} × 10 ≈ **3,3 V** (erreur de 33 %)." },
        { t: "expl", x: "R_{V} = 10 MΩ : R' = {{10|11}} ≈ 0,91 MΩ et u = {{0,909|1,909}} × 10 ≈ **4,8 V** (erreur d'environ 5 %)." },
        { t: "texte", x: "Conclusion : la mesure n'est fiable que si R_{V} est très grande devant les résistances du circuit." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { const [a, b] = pick([[6, 3], [4, 4], [12, 6], [10, 15], [20, 30], [12, 4], [6, 12]]); const r = R(1, 10); return { enonce: `Une résistance de ${r} Ω est en série avec l'association en parallèle de ${a} Ω et ${b} Ω. Calcule la résistance équivalente totale, en Ω.`, reponse: num(r + par(a, b)), unite: "Ω", explication: `D'abord le parallèle : {{${a} × ${b}|${a} + ${b}}} = ${fr(par(a, b))} Ω. Puis la série : ${r} + ${fr(par(a, b))} = ${fr(r + par(a, b))} Ω.` }; } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => retry(() => { const i = pick([12, 24, 30, 60]), a = pick([10, 20, 40, 50]), b = pick([10, 30, 60, 100]); if (a === b) return null; const i2 = (a / (a + b)) * i; if (!isDec(i2, 3)) return null; return { enonce: `Un courant de ${i} mA arrive sur deux résistances en parallèle, R_{1} = ${a} Ω et R_{2} = ${b} Ω. Calcule le courant dans **R_{2}**, en mA.`, reponse: num(i2), unite: "mA", explication: `i_{2} = {{R_{1}|R_{1} + R_{2}}} i = {{${a}|${a + b}}} × ${i} = ${fr(i2)} mA. Piège : au numérateur, c'est l'autre résistance (R_{1}).` }; }) },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Un dipôle étudié en convention **générateur** a u = 6 V et i = −2 A. Quelles affirmations sont vraies ?", options: ["Il fournit −12 W, donc il reçoit 12 W.", "Il se comporte en récepteur.", "Il fournit 12 W.", "Ce peut être une source idéale."], correct: [0, 1, 3], explication: "En convention générateur, u i = −12 W est la puissance fournie : elle est négative, donc le dipôle reçoit 12 W. Une source idéale qu'on « recharge » (batterie en charge) est dans ce cas.", pourquoi: { 2: "En convention générateur, u i est la puissance fournie : ici −12 W." } },
      { enonce: "Quelles affirmations sur l'ARQS sont vraies ?", options: ["L'intensité est la même en tout point d'une branche.", "Elle demande que la taille du circuit soit petite devant {{c/f}}.", "Elle est valable pour une antenne de 15 cm à 2 GHz.", "La loi des nœuds n'y est plus valable."], correct: [0, 1], explication: "Dans l'ARQS, la propagation est instantanée : même courant le long d'une branche, et lois de Kirchhoff valables. À 2 GHz, λ = 15 cm : pas d'ARQS.", pourquoi: { 2: "λ = {{3 × 10^{8}|2 × 10^{9}}} = 15 cm, égal à la taille de l'antenne.", 3: "C'est justement dans l'ARQS que les lois de Kirchhoff s'appliquent." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => retry(() => { const E = pick([6, 9, 12, 15, 24]), r = pick([0.5, 1, 2, 4]), Rr = pick([4, 5, 8, 10, 20]); const u = (E * Rr) / (Rr + r); if (!isDec(u, 3)) return null; return { enonce: `Une source réelle (E = ${E} V, r = ${fr(r)} Ω) alimente une résistance R = ${Rr} Ω. Calcule la tension u aux bornes de R, en V.`, reponse: num(u), unite: "V", explication: `C'est un diviseur de tension entre r et R : u = {{R|R + r}} E = {{${Rr}|${fr(Rr + r)}}} × ${E} = ${fr(u)} V. Piège : ce n'est pas E.` }; }) },
    { id: "f5", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Si on ajoute une résistance en parallèle sur un circuit alimenté par une source idéale de tension, le courant débité par la source augmente.", reponse: true, explication: "R_{éq} diminue (en parallèle), donc I = {{E|R_{éq}}} augmente." },
      { enonce: "Dans le diviseur de tension, on peut brancher n'importe quel appareil au point milieu sans changer u_{2}.", reponse: false, explication: "L'appareil se met en parallèle sur R_{2} et change la résistance équivalente, sauf s'il a une résistance très grande (voltmètre idéal)." },
      { enonce: "Deux résistances en parallèle de 1 Ω et 1 MΩ ont une résistance équivalente légèrement inférieure à 1 Ω.", reponse: true, explication: "R_{éq} = {{10^{6}|10^{6} + 1}} Ω ≈ 0,999999 Ω : elle est inférieure à la plus petite." },
      { enonce: "La puissance dissipée dans deux résistances en parallèle sous la même tension est plus grande dans la plus grande résistance.", reponse: false, explication: "P = {{u^{2}/R}} : à tension égale, c'est la **plus petite** résistance qui dissipe le plus." },
    ] },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const [k, E] = pick([[1, 12], [1, 9], [2, 10], [2, 15], [4, 9], [4, 18], [12, 25]]); const Rr = pick([10, 100, 470]); const u = (E * k) / (1 + 2 * k); return { enonce: `Un pont diviseur R_{1} = R_{2} = ${Rr} kΩ est alimenté sous E = ${E} V. On mesure la tension aux bornes de R_{2} avec un voltmètre de résistance d'entrée R_{V} = ${fr(k * Rr)} kΩ. Quelle tension affiche-t-il, en V ?`, reponse: num(u), unite: "V", explication: `R_{2} ∥ R_{V} = {{${Rr} × ${k * Rr}|${Rr + k * Rr}}} = ${fr(par(Rr, k * Rr))} kΩ. Diviseur : u = {{${fr(par(Rr, k * Rr))}|${Rr} + ${fr(par(Rr, k * Rr))}}} × ${E} = ${fr(u)} V, au lieu de ${fr(E / 2)} V sans voltmètre.` }; } },
    { id: "f7", type: "calcul", niveau: "comprehension", gen: () => { const E = pick([10, 12, 15, 20]), u1 = R(2, 6), u3 = R(1, 3); return { enonce: `Une maille contient une source E = ${E} V et trois résistances en série. Les tensions, toutes fléchées en convention récepteur pour le même courant, valent u_{1} = ${u1} V et u_{3} = ${u3} V. Calcule u_{2}, en V.`, reponse: `${E - u1 - u3}`, unite: "V", explication: `Loi des mailles : E = u_{1} + u_{2} + u_{3}, donc u_{2} = ${E} − ${u1} − ${u3} = ${E - u1 - u3} V.` }; } },
    { id: "f8", type: "calcul", niveau: "comprehension", gen: () => { const U = pick([6, 10, 12, 20]), a = pick([2, 4, 5, 10]), b = pick([20, 25, 40, 50]); const P = (U * U) / a + (U * U) / b; return { enonce: `Deux résistances, ${a} Ω et ${b} Ω, sont en parallèle sous une tension de ${U} V. Calcule la puissance totale qu'elles reçoivent, en W.`, reponse: num(P), unite: "W", explication: `Même tension : P = {{U^{2}|R_{1}}} + {{U^{2}|R_{2}}} = {{${U * U}|${a}}} + {{${U * U}|${b}}} = ${fr(P)} W. On retrouve {{U^{2}|R_{éq}}} avec R_{éq} = ${fr(par(a, b))} Ω.` }; } },
  ],
  verifications: [
    "Corrigés des 4 exercices recalculés par script (résolution des circuits, bilan de puissance, maximum de P(R) par balayage numérique, effet du voltmètre).",
    "Formules d'association, de diviseurs de tension et de courant vérifiées numériquement sur des valeurs aléatoires (script).",
    "Énergie stockée E_{C} = {{1/2}} C u^{2} vérifiée en intégrant numériquement P = u i lors d'une charge linéaire (script).",
    "Chaque générateur tiré des centaines de fois et comparé à un calcul indépendant à partir des nombres de l'énoncé ; tirages filtrés pour des résultats décimaux exacts.",
    "Longueurs d'onde de l'ARQS (6000 km ; 300 m ; 30 cm ; 15 cm) recalculées.",
  ],
  imprecisions: [
    "Les valeurs « usuelles » de résistances d'entrée (1 MΩ pour un oscilloscope, 10 MΩ pour un multimètre) et de sortie (50 Ω pour un GBF) sont des ordres de grandeur courants en TP, pas des valeurs du programme.",
    "La source idéale de courant (modèle de Norton) n'est pas présentée : le programme 2021 de MPSI-PTSI ne retient que le modèle de Thévenin (à vérifier selon les années).",
  ],
};
