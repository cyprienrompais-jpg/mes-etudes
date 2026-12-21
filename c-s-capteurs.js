// CPGE — Étape 6 (SII, PTSI) : Capteurs et carte programmable.
// Contenu rédigé par Claude à partir du programme officiel de SII PTSI (chaîne d'information : acquérir, traiter). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nb = (x) => String(+x.toFixed(6)).replace(".", ",");

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "grandeur mesurée" }, { c: "v", x: "signal de sortie" }];

// ---------- Schémas (fond noir) ----------
const W = "#fff", BL = "#4ea4ff", OR = "#ffa53a", VE = "#35d07f", RO = "#ff5a5a", VI = "#c792ff";
const svg = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="12">${inner}</svg>`;
const T = (x, y, s, c = W, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}">${s}</text>`;
const L = (x1, y1, x2, y2, c = W, w = 2, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const P = (pts, c = W, w = 2) => `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const Rc = (x, y, w, h, c = W) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="2" rx="3"/>`;
const arrow = (x1, y1, x2, y2, c = W) => { const a = Math.atan2(y2 - y1, x2 - x1), s = 7; const p1 = [x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)], p2 = [x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)]; return L(x1, y1, x2, y2, c, 2) + `<polygon points="${x2},${y2} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${c}"/>`; };
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="${W}"/>`;
const masse = (x, y) => L(x - 10, y, x + 10, y) + L(x - 6, y + 4, x + 6, y + 4) + L(x - 2, y + 8, x + 2, y + 8);

const box = (y, s, c) => Rc(60, y, 110, 28, c) + T(115, y + 18, s, c);
const FIG_CHAINE = svg(340, 225,
  T(115, 14, "grandeur physique", OR) + arrow(115, 18, 115, 30) + box(30, "Capteur", BL) + arrow(115, 58, 115, 80) + T(180, 73, "signal électrique", VI, "start") +
  box(80, "Conditionneur", BL) + arrow(115, 108, 115, 130) + T(180, 123, "tension analogique", VI, "start") +
  box(130, "CAN", BL) + arrow(115, 158, 115, 180) + T(180, 173, "nombre N (binaire)", VI, "start") +
  box(180, "Traiter (µC)", VE) + T(180, 192, "→ communiquer,", W, "start") + T(180, 207, "commander", W, "start"));

const FIG_CARAC = svg(340, 196,
  arrow(40, 160, 320, 160) + arrow(40, 160, 40, 15) + T(336, 192, "mesurande m", OR, "end") + T(46, 20, "sortie s", VI, "start") +
  L(70, 140, 280, 40, VI, 3) + L(70, 160, 70, 140, W, 1, "3,3") + L(280, 160, 280, 40, W, 1, "3,3") +
  T(70, 176, "m min") + T(280, 176, "m max") + L(76, 150, 274, 150, OR, 1.5) + T(175, 146, "étendue de mesure", OR) +
  L(150, 102, 220, 102, W, 1.5) + L(220, 102, 220, 69, W, 1.5) + T(185, 117, "Δm") + T(226, 90, "Δs", W, "start") + T(90, 60, "S = Δs ⁄ Δm", VE, "start"));

const disk = () => { let s = `<circle cx="65" cy="70" r="50" fill="none" stroke="${BL}" stroke-width="2"/><circle cx="65" cy="70" r="6" fill="none" stroke="${BL}" stroke-width="2"/>`; for (let k = 0; k < 16; k++) { const a = (k * Math.PI) / 8; const x1 = 65 + 36 * Math.cos(a), y1 = 70 + 36 * Math.sin(a), x2 = 65 + 46 * Math.cos(a), y2 = 70 + 46 * Math.sin(a); s += L(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), BL, 4); } return s; };
const sq = (x0, y0, per, shift, n) => { const pts = []; let x = x0; let hi = false; pts.push([x0, y0]); let t = shift; while (t < n * per) { const xx = x0 + t; pts.push([xx, hi ? y0 - 22 : y0]); hi = !hi; pts.push([xx, hi ? y0 - 22 : y0]); t += per / 2; } pts.push([x0 + n * per, pts[pts.length - 1][1]]); return pts; };
const FIG_CODEUR = svg(340, 150,
  disk() + T(65, 138, "disque à N fentes", BL) +
  T(140, 44, "A", VI, "end") + P(sq(150, 50, 60, 0, 3), VI) + T(140, 94, "B", OR, "end") + P(sq(150, 100, 60, 15, 3), OR) +
  L(180, 112, 195, 112, W, 1) + L(180, 108, 180, 116, W, 1) + L(195, 108, 195, 116, W, 1) + T(188, 128, "¼ de période") + T(330, 145, "temps →", W, "end"));

const FIG_US = svg(340, 132,
  Rc(20, 35, 40, 50, BL) + T(40, 64, "E⁄R", BL) + T(40, 102, "capteur", BL) +
  L(300, 20, 300, 110, W, 3) + [30, 45, 60, 75, 90, 105].map((y) => L(300, y, 308, y - 8, W, 1)).join("") + T(294, 14, "obstacle", W, "end") +
  arrow(65, 50, 292, 50, OR) + T(180, 42, "aller", OR) + arrow(292, 72, 65, 72, VI) + T(180, 90, "retour (écho)", VI) +
  L(62, 112, 298, 112, W, 1) + L(62, 107, 62, 117, W, 1) + L(298, 107, 298, 117, W, 1) + T(180, 128, "d"));

// quantification sur 3 bits
const stairs = () => { const pts = [[40, 170]]; for (let k = 0; k < 8; k++) { const x = 40 + k * 32, y = 170 - k * 18; pts.push([x, y], [x + 32, y]); } return pts; };
const FIG_CAN = svg(340, 206,
  arrow(40, 170, 320, 170) + arrow(40, 170, 40, 15) + T(336, 202, "tension u", OR, "end") + T(46, 20, "N", VI, "start") +
  P(stairs(), VI, 2.5) + L(40, 170, 296, 26, OR, 1.5, "5,4") +
  [0, 1, 2, 3, 4, 5, 6, 7].map((k) => T(34, 174 - k * 18, `${k}`, VI, "end")).join("") +
  T(40, 186, "0") + T(72, 186, "q") + T(104, 186, "2q") + T(296, 186, "8q") + L(296, 166, 296, 174) + T(80, 60, "3 bits : 8 valeurs", W, "start"));

const FIG_CARTE = svg(340, 200,
  Rc(120, 25, 100, 155, VE) + T(170, 45, "microcontrôleur", VE) +
  T(126, 74, "D2 entrée", W, "start") + T(214, 74, "A0", W, "end") + T(214, 144, "D5 MLI", W, "end") +
  // bouton avec pull-up
  T(60, 14, "3,3 V") + L(60, 18, 60, 30) + Rc(53, 30, 14, 30) + T(48, 50, "pull-up", W, "end") + L(60, 60, 60, 80) + dot(60, 70) + L(60, 70, 120, 70) +
  L(60, 80, 60, 86) + L(60, 86, 48, 108) + L(60, 110, 60, 120) + dot(60, 86) + dot(60, 110) + T(44, 104, "bouton", W, "end") + masse(60, 120) +
  // potentiomètre sur A0
  T(285, 14, "3,3 V") + L(285, 18, 285, 45) + Rc(278, 45, 14, 50) + L(285, 95, 285, 110) + masse(285, 110) + arrow(220, 70, 276, 70) + T(285, 130, "potentiomètre", W) +
  // LED sur D5
  L(220, 150, 232, 150) + Rc(232, 144, 30, 12) + L(262, 150, 300, 150) + L(300, 150, 300, 160) + `<polygon points="292,160 308,160 300,172" fill="${RO}"/>` + L(292, 172, 308, 172, RO) + L(300, 172, 300, 180) + masse(300, 180) + T(290, 192, "LED", RO, "end") + T(247, 174, "R"));

// Codes de Gray sur 3 bits
const GRAY = ["000", "001", "011", "010", "110", "111", "101", "100"];

export default {
  id: "s-capteurs",
  module: "cpge",
  matiere: "SII",
  titre: "Capteurs et carte programmable",
  filieres: ["PTSI"],
  annee: 1,
  etape: 6,
  prerequis: ["Analyse fonctionnelle, chaîne d'information (étape 2)", "Signaux électriques dans l'ARQS (étape 3)", "Niveau bac : puissances de 2, logarithme"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Un système automatique doit d'abord **savoir** : la température de la pièce, la position du bras, la présence d'un obstacle. Ce sont les **capteurs** qui transforment ces grandeurs physiques en signaux électriques." },
    { t: "intro", x: "Ces signaux sont ensuite lus et traités par une **carte programmable** (Arduino, ESP32…), qui décide quoi faire. Capteurs + carte forment le cœur de la chaîne d'information : acquérir, traiter, communiquer." },
    { t: "liste", items: ["Situer le capteur dans la chaîne d'information", "Connaître les caractéristiques d'un capteur (sensibilité, résolution…)", "Choisir un capteur usuel selon la grandeur à mesurer", "Exploiter un codeur incrémental ou absolu", "Calculer le quantum et la résolution d'un CAN", "Connaître les entrées et sorties d'une carte microcontrôleur"] },
  ],
  notions: [
    {
      id: "chaine",
      titre: "Le capteur dans la chaîne d'information",
      cartes: [
        [
          { t: "def", x: "Un [r]capteur[/r] convertit une grandeur physique à mesurer, le **mesurande** ([o]température, position, force…[/o]), en une grandeur exploitable, en général un [v]signal électrique[/v]." },
          { t: "figure", svg: FIG_CHAINE, legende: "Fonction « acquérir » de la chaîne d'information, jusqu'au traitement par le microcontrôleur." },
          { t: "expl", x: "Le **conditionneur** met en forme le signal : il transforme par exemple une variation de résistance en tension (pont diviseur, pont de Wheatstone) et l'amplifie." },
        ],
        [
          { t: "def", x: "Selon la forme du signal de sortie, un capteur est : [r]logique[/r] ou TOR (tout ou rien : 0 ou 1), [r]analogique[/r] (signal continu proportionnel au mesurande) ou [r]numérique[/r] (il fournit directement un nombre codé en binaire)." },
          { t: "cases", items: ["Capteur actif : produit lui-même un signal électrique (thermocouple, génératrice tachymétrique, piézoélectrique)", "Capteur passif : une de ses propriétés varie (résistance…), il faut l'alimenter (thermistance, potentiomètre, jauge de déformation)"] },
          { t: "expl", x: "Exemple : un potentiomètre linéaire de course 100 mm alimenté sous 5 V donne u = {{5x/100}} = 0,05x (x en mm). À x = 40 mm, u = 2 V." },
        ],
      ],
      minitest: [
        { id: "ch1", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque capteur au type de signal qu'il fournit.", paires: [["Interrupteur de fin de course", "logique (TOR)"], ["Potentiomètre alimenté", "analogique"], ["Codeur absolu", "numérique"]], explication: "Fin de course : 0 ou 1 ; potentiomètre : tension proportionnelle à la position ; codeur absolu : nombre binaire." },
          { enonce: "Relie chaque capteur à sa catégorie (actif ou passif) et à son principe.", paires: [["Thermocouple", "actif : crée une tension liée à la température"], ["Thermistance", "passif : sa résistance varie avec la température"], ["Génératrice tachymétrique", "actif : crée une tension proportionnelle à ω"], ["Jauge de déformation", "passif : sa résistance varie avec l'allongement"]], explication: "Actif : il crée une tension (effet thermoélectrique, induction). Passif : sa résistance varie, il faut l'alimenter." },
        ] },
        { id: "ch2", type: "calcul", niveau: "revision", gen: () => { const E = pick([5, 10]), c = pick([50, 100, 200]), x = R(1, 9) * (c / 10); return { enonce: `Un potentiomètre linéaire de course ${c} mm est alimenté sous ${E} V. Quelle tension (en V) donne-t-il pour x = ${x} mm ?`, reponse: nb((E * x) / c), unite: "V", explication: `u = {{E x/course}} = {{${E} × ${x}/${c}}} = ${nb((E * x) / c)} V.` }; } },
        { id: "ch3", type: "vf", niveau: "revision", variants: [
          { enonce: "Un capteur passif a besoin d'une alimentation pour fournir un signal.", reponse: true, explication: "Sa résistance (ou autre propriété) varie : il faut une source pour transformer cette variation en tension." },
          { enonce: "Le conditionneur est la partie du système qui commande les moteurs.", reponse: false, explication: "Le conditionneur met en forme le signal du capteur (chaîne d'information) ; la commande des moteurs relève de la chaîne de puissance." },
        ] },
      ],
    },
    {
      id: "caracteristiques",
      titre: "Caractéristiques d'un capteur",
      cartes: [
        [
          { t: "figure", svg: FIG_CARAC, legende: "Caractéristique d'un capteur linéaire : sortie s en fonction du mesurande m." },
          { t: "def", x: "[r]Étendue de mesure[/r] : intervalle des valeurs du mesurande que le capteur peut mesurer correctement." },
          { t: "def", x: "[r]Sensibilité[/r] : S = {{Δs/Δm}}, variation de la sortie pour une variation du mesurande (pente de la caractéristique). Exemple : 10 mV·°C^{−1}." },
          { t: "def", x: "[r]Linéarité[/r] : le capteur est linéaire si s est proportionnelle (ou affine) en m, avec une sensibilité constante." },
        ],
        [
          { t: "def", x: "[r]Résolution[/r] : plus petite variation du mesurande que l'on peut détecter. [r]Précision[/r] : écart maximal entre la valeur mesurée et la vraie valeur." },
          { t: "def", x: "[r]Rapidité[/r] : aptitude à suivre les variations du mesurande, caractérisée par le temps de réponse (souvent à 5 %)." },
          { t: "expl", x: "Ne pas confondre : une grande **sensibilité** (pente forte) n'implique pas une bonne **précision**, et la **résolution** dépend aussi de la chaîne qui suit (CAN)." },
          { t: "formule", x: "Pt100 : R = R_{0}(1 + aθ) avec R_{0} = 100 Ω et a = 3,85 × 10^{−3} °C^{−1}" },
          { t: "expl", x: "Sensibilité : S = R_{0} a = 0,385 Ω·°C^{−1}. À θ = 50 °C : R = 100 × (1 + 0,1925) = 119,25 Ω." },
        ],
      ],
      minitest: [
        { id: "ca1", type: "calcul", niveau: "revision", gen: () => { const S = pick([2, 5, 10, 20, 25]), th = R(5, 40); return { enonce: `Un capteur de température linéaire a une sensibilité S = ${S} mV·°C^{−1} et délivre 0 V à 0 °C. Quelle tension (en mV) délivre-t-il à ${th} °C ?`, reponse: `${S * th}`, unite: "mV", explication: `u = S θ = ${S} × ${th} = ${S * th} mV.` }; } },
        { id: "ca2", type: "calcul", niveau: "revision", gen: () => { const th = pick([10, 20, 40, 60, 80, 100]); const Rv = 100 * (1 + 0.00385 * th); return { enonce: `Une sonde Pt100 vérifie R = 100(1 + 3,85 × 10^{−3} θ) (R en Ω, θ en °C). Calcule R à ${th} °C (en Ω).`, reponse: nb(Rv), unite: "Ω", explication: `R = 100 × (1 + 0,00385 × ${th}) = 100 × ${nb(1 + 0.00385 * th)} = ${nb(Rv)} Ω.` }; } },
        { id: "ca3", type: "qcm", niveau: "revision", variants: [
          { enonce: "La plus petite variation du mesurande que l'on peut détecter s'appelle :", options: ["la résolution", "la sensibilité", "l'étendue de mesure", "la rapidité"], correct: 0, explication: "C'est la définition de la résolution.", pourquoi: { 1: "La sensibilité est la pente {{Δs/Δm}}." } },
          { enonce: "La pente de la caractéristique s(m) d'un capteur s'appelle :", options: ["la sensibilité", "la résolution", "la précision", "la linéarité"], correct: 0, explication: "S = {{Δs/Δm}}.", pourquoi: { 3: "La linéarité dit seulement si cette pente est constante." } },
        ] },
      ],
    },
    {
      id: "usuels",
      titre: "Capteurs usuels",
      cartes: [
        [
          { t: "cases", items: [
            "Présence (TOR) : interrupteur de fin de course, ILS (aimant), capteur inductif (métal), capacitif, photoélectrique",
            "Position : potentiomètre, codeur incrémental ou absolu",
            "Vitesse de rotation : génératrice tachymétrique (u = kω), codeur incrémental",
            "Température : thermistance, sonde Pt100, thermocouple, capteur intégré (LM35 : 10 mV·°C^{−1})",
            "Force, pression : jauge de déformation, capteur piézoélectrique",
            "Accélération, rotation : accéléromètre, gyroscope (puces MEMS)",
          ] },
          { t: "expl", x: "Pour choisir, on regarde : la grandeur, l'étendue de mesure, la résolution voulue, le type de sortie compatible avec la carte, le prix et l'environnement (poussière, eau…)." },
        ],
        [
          { t: "def", x: "Un [r]capteur à ultrasons[/r] émet une salve sonore et mesure la durée Δt de l'aller-retour de l'écho : d = {{c Δt/2}}, avec c ≈ 340 m·s^{−1} dans l'air." },
          { t: "figure", svg: FIG_US, legende: "Le son parcourt 2d pendant Δt : il faut diviser par 2." },
          { t: "formule", x: "Δt = 2 ms : d = {{340 × 0,002/2}} = 0,34 m" },
          { t: "expl", x: "Une génératrice tachymétrique de constante k = 0,02 V·s·rad^{−1} tournant à 150 rad·s^{−1} donne u = 0,02 × 150 = 3 V." },
        ],
      ],
      minitest: [
        { id: "us1", type: "calcul", niveau: "revision", gen: () => { const dt = pick([1, 2, 3, 4, 5, 6, 10]); return { enonce: `Un capteur à ultrasons mesure un aller-retour de l'écho en Δt = ${dt} ms. Avec c = 340 m·s^{−1}, à quelle distance (en m) est l'obstacle ?`, reponse: nb((340 * dt * 1e-3) / 2), unite: "m", explication: `d = {{c Δt/2}} = {{340 × ${nb(dt / 1000)}/2}} = ${nb((340 * dt * 1e-3) / 2)} m.` }; } },
        { id: "us2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quel capteur choisir pour détecter sans contact le passage d'une pièce métallique ?", options: ["Un capteur inductif", "Une thermistance", "Une génératrice tachymétrique", "Une jauge de déformation"], correct: 0, explication: "Le capteur inductif détecte les objets métalliques proches, sans contact, en TOR.", pourquoi: { 1: "Elle mesure une température.", 3: "Elle mesure une déformation, avec contact." } },
          { enonce: "Quel capteur fournit une tension proportionnelle à la vitesse de rotation ?", options: ["Une génératrice tachymétrique", "Un codeur absolu", "Un ILS", "Une sonde Pt100"], correct: 0, explication: "u = kω : c'est un petit générateur à courant continu.", pourquoi: { 1: "Le codeur absolu donne une position sous forme de nombre binaire." } },
        ] },
        { id: "us3", type: "calcul", niveau: "revision", gen: () => { const k = pick([0.01, 0.02, 0.05]), w = pick([50, 100, 150, 200, 300]); return { enonce: `Une génératrice tachymétrique a pour constante k = ${nb(k)} V·s·rad^{−1}. Quelle tension (en V) donne-t-elle à ω = ${w} rad·s^{−1} ?`, reponse: nb(k * w), unite: "V", explication: `u = kω = ${nb(k)} × ${w} = ${nb(k * w)} V.` }; } },
      ],
    },
    {
      id: "codeurs",
      titre: "Codeurs incrémentaux et absolus",
      cartes: [
        [
          { t: "def", x: "Un [r]codeur incrémental[/r] est un disque à N fentes (N points par tour) éclairé par une source lumineuse : chaque fente qui passe crée une impulsion. On **compte** les impulsions pour connaître l'angle parcouru." },
          { t: "figure", svg: FIG_CODEUR, legende: "Les voies A et B sont décalées d'un quart de période : selon que A est en avance ou en retard sur B, on connaît le sens de rotation." },
          { t: "cases", items: ["Résolution en comptant les fronts montants de A : {{360°/N}}", "En comptant tous les fronts de A et B (×4) : {{360°/4N}}", "Voie Z : une impulsion par tour (« top zéro »)"] },
          { t: "expl", x: "Exemple : N = 500 points par tour, comptage ×4 : 2 000 impulsions par tour, résolution {{360/2000}} = 0,18°." },
        ],
        [
          { t: "def", x: "Un [r]codeur absolu[/r] à n pistes donne directement la position sous forme d'un nombre de n bits : 2^{n} positions par tour, résolution {{360°/2^{n}}}. Il garde la position même après une coupure de courant." },
          { t: "def", x: "On utilise le [r]code de Gray[/r] : entre deux positions voisines, **un seul bit** change. Cela évite les lectures fausses quand plusieurs bits changeraient au même instant." },
          { t: "cases", items: GRAY.map((g, k) => `Position ${k} : ${g}`) },
          { t: "expl", x: "Vitesse avec un codeur incrémental : si l'on compte n impulsions pendant Δt, avec N_{i} impulsions par tour, la vitesse vaut {{n|N_{i} Δt}} en tours par seconde." },
        ],
      ],
      minitest: [
        { id: "co1", type: "calcul", niveau: "revision", gen: () => { const N = pick([100, 200, 250, 360, 500, 1000]), x4 = Math.random() < 0.5; const r = 360 / (x4 ? 4 * N : N); return { enonce: `Un codeur incrémental a ${N} points par tour. Quelle est sa résolution en degrés si l'on compte ${x4 ? "tous les fronts des voies A et B (×4)" : "seulement les fronts montants de la voie A"} ?`, reponse: nb(r), unite: "°", explication: `Nombre d'impulsions par tour : ${x4 ? `4 × ${N} = ${4 * N}` : N}. Résolution : {{360/${x4 ? 4 * N : N}}} = ${nb(r)}°.` }; } },
        { id: "co2", type: "calcul", niveau: "revision", gen: () => { const n = R(4, 12); return { enonce: `Combien de positions différentes par tour donne un codeur absolu à ${n} pistes ?`, reponse: `${2 ** n}`, explication: `Chaque piste donne un bit : 2^{${n}} = ${2 ** n} positions.` }; } },
        { id: "co3", type: "vf", niveau: "revision", variants: [
          { enonce: "Avec une seule voie, un codeur incrémental permet de connaître le sens de rotation.", reponse: false, explication: "Il faut deux voies A et B décalées d'un quart de période pour connaître le sens." },
          { enonce: "En code de Gray, deux positions voisines ne diffèrent que d'un bit.", reponse: true, explication: "C'est tout l'intérêt du code de Gray : pas d'erreur de lecture pendant les transitions." },
          { enonce: "Un codeur incrémental donne la position absolue dès la mise sous tension.", reponse: false, explication: "Il compte des impulsions à partir d'une origine : il faut une prise d'origine (voie Z ou butée). C'est le codeur absolu qui connaît sa position dès le démarrage." },
        ] },
      ],
    },
    {
      id: "can",
      titre: "Conversion analogique-numérique",
      cartes: [
        [
          { t: "def", x: "Un [r]CAN[/r] (convertisseur analogique-numérique) transforme une tension u en un nombre entier N codé sur n bits, de 0 à 2^{n} − 1." },
          { t: "def", x: "[r]Échantillonnage[/r] : on prélève la valeur de u toutes les T_{e} secondes (fréquence f_{e} = {{1/T_{e}}}). Condition de Shannon : f_{e} > 2 f_{max}, où f_{max} est la plus grande fréquence du signal." },
          { t: "def", x: "[r]Quantification[/r] : la plage 0 → V_{ref} (pleine échelle) est découpée en 2^{n} paliers de largeur q = {{V_{ref}/2^{n}}}, le [r]quantum[/r] : c'est la résolution du CAN, en volts." },
          { t: "figure", svg: FIG_CAN, legende: "Quantification sur 3 bits : la tension (pointillés orange) est remplacée par un palier (violet), N de 0 à 7." },
        ],
        [
          { t: "formule", x: "N = partie entière de {{u/q}}, puis u ≈ N × q" },
          { t: "cases", items: ["Arduino Uno : 10 bits, V_{ref} = 5 V → q = {{5/1024}} ≈ 4,9 mV", "ESP32 : 12 bits, V_{ref} ≈ 3,3 V → q ≈ 0,81 mV", "V_{ref} = 4,096 V sur 12 bits → q = 1 mV", "Un bit de plus → q divisé par 2"] },
          { t: "expl", x: "Erreur de quantification : au plus un quantum q (ou {{q/2}} si le CAN arrondit au lieu de tronquer)." },
          { t: "expl", x: "Résolution en grandeur physique : on divise le quantum par la sensibilité du capteur. LM35 (10 mV·°C^{−1}) sur un Arduino : {{4,9 mV|10 mV·°C^{−1}}} ≈ 0,49 °C." },
          { t: "code", x: "def tension(N, n=12, vref=3.3):\n    \"\"\"Tension (en V) correspondant à la valeur N lue par un CAN de n bits.\"\"\"\n    return N * vref / 2**n\n\ndef temperature_lm35(N, n=10, vref=5.0):\n    \"\"\"LM35 : 10 mV par degré Celsius.\"\"\"\n    return tension(N, n, vref) / 0.010\n\nprint(tension(2048))          # 1.65\nprint(temperature_lm35(51))   # 24.90234375" },
        ],
      ],
      minitest: [
        { id: "cn1", type: "calcul", niveau: "revision", gen: () => { const c = pick([[4.096, 12, 1], [4.096, 10, 4], [5.12, 10, 5], [2.56, 8, 10], [2.048, 11, 1], [3.2, 8, 12.5]]); return { enonce: `Un CAN de ${c[1]} bits a une pleine échelle V_{ref} = ${nb(c[0])} V. Calcule son quantum q en mV.`, reponse: nb(c[2]), unite: "mV", explication: `q = {{V_{ref}/2^{n}}} = {{${nb(c[0])}/${2 ** c[1]}}} V = ${nb(c[2])} mV.` }; } },
        { id: "cn2", type: "calcul", niveau: "revision", gen: () => { const n = R(6, 16); return { enonce: `Un CAN travaille sur ${n} bits. Quelle est la plus grande valeur de N qu'il peut fournir ?`, reponse: `${2 ** n - 1}`, explication: `N va de 0 à 2^{${n}} − 1 = ${2 ** n - 1} (soit 2^{${n}} = ${2 ** n} valeurs).` }; } },
        { id: "cn3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Un signal contient des fréquences jusqu'à 5 kHz. Quelle fréquence d'échantillonnage convient ?", options: ["12 kHz", "5 kHz", "8 kHz", "2,5 kHz"], correct: 0, explication: "Shannon : f_{e} > 2 × 5 = 10 kHz.", pourquoi: { 1: "Il faut plus du double de la fréquence maximale.", 2: "8 kHz < 10 kHz : le signal serait mal reconstruit." } },
          { enonce: "Que devient le quantum si l'on passe de 10 à 12 bits (même V_{ref}) ?", options: ["Il est divisé par 4", "Il est divisé par 2", "Il est multiplié par 4", "Il ne change pas"], correct: 0, explication: "2^{12} = 4 × 2^{10} : 4 fois plus de paliers, chacun 4 fois plus petit.", pourquoi: { 1: "Chaque bit supplémentaire divise q par 2 : 2 bits → divisé par 4." } },
        ] },
      ],
    },
    {
      id: "carte",
      titre: "La carte microcontrôleur",
      cartes: [
        [
          { t: "def", x: "Un [r]microcontrôleur[/r] (µC) réunit sur une seule puce un processeur, de la mémoire (programme et données) et des **périphériques** : entrées-sorties, CAN, compteurs (timers), bus de communication." },
          { t: "figure", svg: FIG_CARTE, legende: "Un bouton sur une entrée numérique (avec résistance de tirage), un potentiomètre sur une entrée analogique, une LED sur une sortie MLI." },
          { t: "cases", items: ["Entrée numérique (TOR) : lit 0 (0 V) ou 1 (V_{cc}, soit 3,3 V ou 5 V selon la carte)", "Sortie numérique : impose 0 V ou V_{cc}", "Entrée analogique : passe par le CAN", "Sortie MLI : créneau de rapport cyclique α réglable"] },
        ],
        [
          { t: "expl", x: "Résistance de **tirage** (pull-up) : bouton relâché, l'entrée est tirée à 3,3 V (lecture 1) ; bouton appuyé, elle est reliée à la masse (lecture 0). Sans elle, l'entrée « flotte » et lit n'importe quoi." },
          { t: "expl", x: "Un bouton mécanique **rebondit** : il fait plusieurs contacts en quelques millisecondes. On filtre par logiciel (attendre quelques ms) ou par un condensateur : c'est l'**anti-rebond**." },
          { t: "def", x: "[r]Sortie MLI[/r] (PWM) : la broche délivre un créneau 0 ou V_{cc} de rapport cyclique α ; sa valeur moyenne vaut αV_{cc}. Sur 8 bits, la consigne va de 0 à 255 et α = {{consigne/255}}." },
          { t: "expl", x: "Une broche ne fournit que quelques dizaines de mA : pour un moteur, elle commande un **pré-actionneur** (transistor, pont en H), jamais le moteur directement." },
          { t: "expl", x: "Bus de communication : liaison série (UART), I2C (2 fils, plusieurs capteurs adressés sur le même bus), SPI (rapide). Le programme fait une initialisation, puis une **boucle infinie** : lire les capteurs → calculer → commander." },
        ],
      ],
      minitest: [
        { id: "ct1", type: "calcul", niveau: "revision", gen: () => { const c = pick([51, 102, 153, 204, 255]); return { enonce: `Une sortie MLI sur 8 bits (consigne de 0 à 255) d'une carte alimentée en 5 V reçoit la consigne ${c}. Quelle est la valeur moyenne de la tension (en V) ?`, reponse: nb((5 * c) / 255), unite: "V", explication: `α = {{${c}/255}} = ${nb(c / 255)}, donc ⟨u⟩ = αV_{cc} = ${nb(c / 255)} × 5 = ${nb((5 * c) / 255)} V.` }; } },
        { id: "ct2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Avec un bouton câblé entre l'entrée et la masse, et une résistance de tirage vers 3,3 V, que lit l'entrée quand le bouton est appuyé ?", options: ["0", "1", "une valeur au hasard", "3,3"], correct: 0, explication: "Le bouton relie l'entrée à la masse : niveau bas, 0.", pourquoi: { 1: "C'est la lecture bouton relâché (tirage vers 3,3 V).", 2: "La résistance de tirage évite justement une entrée flottante." } },
          { enonce: "Pour faire tourner un moteur à courant continu de 12 V avec une carte Arduino, il faut :", options: ["un pré-actionneur (transistor ou pont en H) commandé par la carte", "brancher le moteur directement sur une sortie numérique", "brancher le moteur sur une entrée analogique", "remplacer le moteur par un capteur"], correct: 0, explication: "La broche ne fournit que quelques dizaines de mA sous 5 V : elle commande un pré-actionneur qui délivre la puissance.", pourquoi: { 1: "La broche serait détruite : courant et tension insuffisants." } },
        ] },
        { id: "ct3", type: "vf", niveau: "revision", variants: [
          { enonce: "Le bus I2C permet de brancher plusieurs capteurs sur les deux mêmes fils.", reponse: true, explication: "Chaque composant a une adresse : le microcontrôleur dialogue avec chacun à tour de rôle." },
          { enonce: "Une sortie MLI de rapport cyclique 0,5 sur une carte 3,3 V donne une valeur moyenne de 1,65 V.", reponse: true, explication: "⟨u⟩ = αV_{cc} = 0,5 × 3,3 = 1,65 V." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Thermomètre avec LM35",
      enonce: [
        { t: "texte", x: "Un capteur LM35 délivre u = 10 mV·°C^{−1} × θ. Il est relié à l'entrée analogique d'une carte dont le CAN fait 10 bits, avec V_{ref} = 5 V.\n1) Calcule le quantum q.\n2) Quelle est la résolution en température ?\n3) Quelle valeur N lit-on à 25 °C ?\n4) On choisit V_{ref} = 1,1 V. Nouvelle résolution ? Quelle température maximale peut-on encore mesurer ?" },
      ],
      corrige: [
        { t: "expl", x: "1) q = {{5/1024}} ≈ 4,88 mV." },
        { t: "expl", x: "2) Résolution : {{q/S}} = {{4,88/10}} ≈ 0,49 °C." },
        { t: "expl", x: "3) u = 0,25 V, {{u/q}} = {{0,25 × 1024|5}} = 51,2, donc N = 51." },
        { t: "expl", x: "4) q = {{1,1/1024}} ≈ 1,07 mV, résolution ≈ 0,11 °C. La tension maximale est 1,1 V, soit θ_{max} = {{1100/10}} = 110 °C." },
        { t: "texte", x: "Vérification : avec le code du cours, temperature_lm35(51) donne 24,9 °C : l'écart avec 25 °C est inférieur à la résolution de 0,49 °C." },
      ],
    },
    {
      titre: "Exercice 2 — Axe linéaire avec codeur",
      enonce: [
        { t: "texte", x: "Un moteur entraîne directement une vis de pas p = 4 mm. Sur l'arbre moteur, un codeur incrémental de 500 points par tour est lu en comptage ×4.\n1) Calcule la résolution angulaire et la résolution du déplacement de l'écrou.\n2) La carte compte 600 impulsions en 10 ms. Calcule la vitesse du moteur (en tr·min^{−1} et en rad·s^{−1}) et la vitesse de l'écrou.\n3) Combien d'impulsions pour un déplacement de 50 mm ?" },
        { t: "figure", svg: FIG_CODEUR, legende: "Codeur incrémental à deux voies." },
      ],
      corrige: [
        { t: "expl", x: "1) 4 × 500 = 2 000 impulsions par tour : {{360/2000}} = 0,18°. Un tour = 4 mm, donc {{4/2000}} = 0,002 mm = 2 µm par impulsion." },
        { t: "expl", x: "2) {{600/2000}} = 0,3 tour en 10 ms, soit 30 tr·s^{−1} = 1 800 tr·min^{−1}. ω = 2π × 30 = 60π ≈ 188,5 rad·s^{−1}." },
        { t: "expl", x: "Vitesse de l'écrou : 30 tr·s^{−1} × 4 mm = 120 mm·s^{−1}." },
        { t: "formule", x: "3) {{50 mm|0,002 mm}} = 25 000 impulsions" },
        { t: "texte", x: "Vérification : 25 000 impulsions = 12,5 tours, et 12,5 × 4 mm = 50 mm." },
      ],
    },
    {
      titre: "Exercice 3 — Télémètre à ultrasons",
      enonce: [
        { t: "texte", x: "Un capteur à ultrasons mesure la durée Δt de l'aller-retour de l'écho ; la carte mesure les durées à 1 µs près. On prend c = 340 m·s^{−1}.\n1) Calcule la distance si Δt = 5,8 ms.\n2) Quelle est la résolution en distance ?\n3) Le programme abandonne la mesure si l'écho n'arrive pas avant 25 ms. Quelle est la portée maximale ?\n4) Pourquoi la mesure change-t-elle un peu quand la température de l'air change ?" },
        { t: "figure", svg: FIG_US, legende: "Principe de la mesure." },
      ],
      corrige: [
        { t: "expl", x: "1) d = {{340 × 5,8 × 10^{−3}|2}} = 0,986 m ≈ 0,99 m." },
        { t: "expl", x: "2) Δt connu à 1 µs : δd = {{340 × 10^{−6}|2}} = 1,7 × 10^{−4} m = 0,17 mm (en pratique, la précision réelle est bien moins bonne : forme de l'obstacle, bruit)." },
        { t: "expl", x: "3) d_{max} = {{340 × 0,025/2}} = 4,25 m." },
        { t: "expl", x: "4) La vitesse du son dépend de la température (environ 331 m·s^{−1} à 0 °C et 343 m·s^{−1} à 20 °C) : avec c fixée à 340 m·s^{−1}, la distance calculée est légèrement faussée." },
      ],
    },
    {
      titre: "Exercice 4 — Codeur absolu en code de Gray",
      enonce: [
        { t: "texte", x: "Un codeur absolu a 8 pistes.\n1) Combien de positions distingue-t-il ? Quelle est sa résolution ?\n2) En binaire naturel sur 4 bits, on passe de 7 (0111) à 8 (1000). Combien de bits changent ? Quel est le risque ?\n3) Donne le code de Gray des positions 3 et 4 sur 3 bits et vérifie la propriété du code." },
      ],
      corrige: [
        { t: "expl", x: "1) 2^{8} = 256 positions ; résolution {{360/256}} = 1,406 25°." },
        { t: "expl", x: "2) Les 4 bits changent. Les pistes ne basculent jamais exactement au même instant : pendant la transition, on peut lire n'importe quel nombre de 0 à 15, donc une position complètement fausse." },
        { t: "expl", x: "3) Position 3 : 010 ; position 4 : 110. Un seul bit change (le premier) : au pire, on lit 3 ou 4, jamais une position éloignée." },
        { t: "cases", items: GRAY.map((g, k) => `Position ${k} : ${g}`) },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { const c = pick([[4096, 12, 1], [4096, 10, 4], [5120, 10, 5], [2560, 8, 10]]); const qmV = c[2]; const umV = R(1, Math.floor(c[0] * 0.9)) + pick([0, 0.3, 0.5, 0.7]); const N = Math.floor(umV / qmV); return { enonce: `Un CAN de ${c[1]} bits, de pleine échelle ${nb(c[0] / 1000)} V, tronque (partie entière). Quelle valeur N fournit-il pour u = ${nb(umV / 1000)} V ?`, reponse: `${N}`, explication: `q = {{${nb(c[0] / 1000)}/${2 ** c[1]}}} = ${qmV} mV. {{u/q}} = {{${nb(umV)}/${qmV}}} = ${nb(umV / qmV)}, partie entière : N = ${N}.` }; } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const c = pick([[4096, 12, 1], [4096, 10, 4], [5120, 10, 5], [2560, 8, 10]]); const S = pick([2, 5, 10, 20]); return { enonce: `Un capteur de température de sensibilité ${S} mV·°C^{−1} est lu par un CAN de ${c[1]} bits et de pleine échelle ${nb(c[0] / 1000)} V. Quelle est la résolution en température (en °C) ?`, reponse: nb(c[2] / S), unite: "°C", explication: `q = ${c[2]} mV ; résolution = {{q/S}} = {{${c[2]}/${S}}} = ${nb(c[2] / S)} °C.` }; } },
    { id: "f3", type: "calcul", niveau: "comprehension", gen: () => { const E = pick([100, 200, 360, 500, 1000]), r = pick([0.1, 0.05, 0.02, 0.5, 0.25]); const n = Math.ceil(Math.log2(E / r) - 1e-12); return { enonce: `On veut mesurer une grandeur sur une étendue de ${E} unités avec une résolution d'au moins ${nb(r)} unité. Quel est le nombre minimal de bits du CAN (en utilisant toute l'étendue) ?`, reponse: `${n}`, explication: `Il faut 2^{n} ≥ {{${E}/${nb(r)}}} = ${nb(E / r)}. Or 2^{${n - 1}} = ${2 ** (n - 1)} < ${nb(E / r)} ≤ 2^{${n}} = ${2 ** n} : n = ${n} bits.` }; } },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const N = pick([100, 250, 500, 1000]), x4 = Math.random() < 0.5, dt = pick([10, 20, 50, 100]); const imp = x4 ? 4 * N : N; let trs, n; do { trs = pick([5, 10, 20, 25, 50]); n = (imp * trs * dt) / 1000; } while (!Number.isInteger(n)); return { enonce: `Un codeur de ${N} points par tour est lu ${x4 ? "en comptage ×4" : "en ne comptant que les fronts montants de la voie A"}. La carte compte ${nb(n)} impulsions en ${dt} ms. Quelle est la vitesse de rotation en tr·min^{−1} ?`, reponse: `${trs * 60}`, unite: "tr·min^{−1}", explication: `${imp} impulsions par tour. Tours en ${dt} ms : {{${nb(n)}/${imp}}} = ${nb(n / imp)}. Vitesse : {{${nb(n / imp)}|${nb(dt / 1000)} s}} = ${trs} tr·s^{−1} = ${trs * 60} tr·min^{−1}.` }; } },
    { id: "f5", type: "qcm", niveau: "comprehension", gen: () => {
      let items;
      do { items = shuffle([["thermocouple", true], ["génératrice tachymétrique", true], ["capteur piézoélectrique", true], ["thermistance", false], ["potentiomètre", false], ["jauge de déformation", false], ["sonde Pt100", false]]).slice(0, 4); } while (items.every((it) => it[1]) || items.every((it) => !it[1]));
      const c2 = items.map((it, i) => (it[1] ? i : -1)).filter((i) => i >= 0);
      const pourquoi = {}; items.forEach((it, i) => { if (!it[1]) pourquoi[i] = `${it[0]} : capteur passif (une résistance varie, il faut l'alimenter).`; });
      return { enonce: "Parmi ces capteurs, lesquels sont actifs (ils produisent eux-mêmes un signal électrique) ?", options: items.map((it) => it[0]), correct: c2, explication: "Actifs : thermocouple (effet thermoélectrique), génératrice (induction), piézoélectrique (charges créées par la déformation). Passifs : thermistance, Pt100, potentiomètre, jauge.", pourquoi };
    } },
    { id: "f6", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Un CAN de 12 bits a toujours une meilleure résolution, en volts, qu'un CAN de 10 bits.", reponse: false, explication: "Cela dépend aussi de la pleine échelle : 10 bits sur 1,024 V donne q = 1 mV, 12 bits sur 8,192 V donne q = 2 mV." },
      { enonce: "Augmenter la sensibilité d'un capteur (par exemple avec un amplificateur avant le CAN) peut améliorer la résolution en grandeur physique.", reponse: true, explication: "Résolution = {{q/S}} : si S augmente (sans dépasser la pleine échelle), la résolution s'améliore." },
      { enonce: "Pour échantillonner correctement un son contenant des fréquences jusqu'à 20 kHz, une fréquence d'échantillonnage de 30 kHz suffit.", reponse: false, explication: "Shannon impose f_{e} > 40 kHz (les CD utilisent 44,1 kHz)." },
      { enonce: "Si l'on remplace un codeur de 500 points par tour par un codeur de 1 000 points (même comptage), la résolution angulaire est divisée par 2.", reponse: true, explication: "Résolution = {{360°/N}} (ou {{360°/4N}}) : doubler N divise la résolution par 2." },
    ] },
    { id: "f7", type: "calcul", niveau: "comprehension", gen: () => { const p = pick([1, 2, 4, 5, 10]), N = pick([100, 250, 500, 1000]), x4 = Math.random() < 0.5; const imp = x4 ? 4 * N : N; return { enonce: `Une vis de pas ${p} mm porte directement un codeur incrémental de ${N} points par tour, lu ${x4 ? "en comptage ×4" : "sur les fronts montants de A seulement"}. Quelle est la résolution du déplacement de l'écrou, en µm ?`, reponse: nb((p * 1000) / imp), unite: "µm", explication: `Un tour = ${p} mm = ${p * 1000} µm et ${imp} impulsions par tour : {{${p * 1000}/${imp}}} = ${nb((p * 1000) / imp)} µm par impulsion.` }; } },
    { id: "f8", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Un bouton est câblé entre une entrée numérique et la masse, SANS résistance de tirage. Bouton relâché, l'entrée :", options: ["est flottante : sa lecture est imprévisible", "lit toujours 1", "lit toujours 0", "est en court-circuit"], correct: 0, explication: "Rien n'impose le potentiel de l'entrée quand le bouton est ouvert : elle capte les parasites. On ajoute une résistance de tirage (souvent intégrée au µC et activable par logiciel).", pourquoi: { 1: "Il faudrait une résistance de tirage vers V_{cc} pour lire 1 de façon sûre.", 3: "Le bouton ouvert ne relie rien." } },
      { enonce: "Quelles affirmations sur une carte microcontrôleur sont vraies ?", options: ["Une entrée analogique passe par un CAN", "Une sortie MLI de rapport cyclique α a pour valeur moyenne αV_{cc}", "Une sortie numérique peut fournir le courant d'un moteur de 12 V", "Le programme s'arrête une fois que tous les capteurs ont été lus"], correct: [0, 1], explication: "Le CAN numérise les entrées analogiques ; la MLI donne ⟨u⟩ = αV_{cc}. Le moteur passe par un pré-actionneur, et le programme tourne en boucle infinie.", pourquoi: { 2: "Une broche donne quelques dizaines de mA sous 3,3 V ou 5 V : il faut un pré-actionneur.", 3: "Le programme d'un système embarqué est une boucle infinie : lire, calculer, commander, recommencer." } },
    ] },
  ],
  verifications: [
    "Quanta et valeurs N recalculés en arithmétique entière (mV) par script ; code Python du cours exécuté (1.65 et 24.90234375).",
    "Exercices recalculés par script : LM35 (4,88 mV ; 0,49 °C ; N = 51 ; 1,07 mV ; 110 °C), codeur (0,18° ; 2 µm ; 1 800 tr·min^{−1} ; 188,5 rad·s^{−1} ; 25 000 impulsions), ultrasons (0,986 m ; 0,17 mm ; 4,25 m), Gray (table vérifiée : un seul bit change entre voisins, y compris 7 → 0).",
    "Générateurs tirés plusieurs centaines de fois et comparés à un calcul indépendant (nombre de bits minimal par recherche directe de la plus petite puissance de 2 suffisante).",
    "Schémas SVG rendus en image et relus.",
  ],
  imprecisions: [
    "Selon les sources, le quantum est défini par V_{ref} sur 2^{n} (convention des microcontrôleurs, retenue ici) ou par V_{ref} sur (2^{n} − 1) ; l'écart est négligeable pour n ≥ 8.",
    "La liste des capteurs « à connaître » n'est pas fixée précisément par le programme : on a retenu les capteurs les plus fréquents dans les sujets et les TP.",
  ],
};
