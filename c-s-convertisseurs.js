// CPGE — Étape 6 (SII, PTSI) : Convertisseurs statiques (hacheurs, onduleurs, redresseurs).
// Contenu rédigé par Claude à partir du programme officiel de SII PTSI (chaîne de puissance : moduler, convertir). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const nb = (x) => String(+x.toFixed(6)).replace(".", ",");

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "tension" }, { c: "v", x: "courant" }];

// ---------- Schémas (fond noir) ----------
const W = "#fff", BL = "#4ea4ff", OR = "#ffa53a", VE = "#35d07f", RO = "#ff5a5a", VI = "#c792ff";
const svg = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="12">${inner}</svg>`;
const T = (x, y, s, c = W, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}">${s}</text>`;
const L = (x1, y1, x2, y2, c = W, w = 2, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const P = (pts, c = W, w = 2, d = "") => `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const Ci = (x, y, r, c = W) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="2"/>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="${W}"/>`;
// flèche (tension ou courant) de (x1, y1) vers (x2, y2)
const arrow = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), s = 7; const p1 = [x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)], p2 = [x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)]; return L(x1, y1, x2, y2, c, 2) + `<polygon points="${x2},${y2} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${c}"/>`; };
// diode de P (anode) vers Q (cathode)
const diode = (x1, y1, x2, y2, c = W) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI; return L(x1, y1, x2, y2, c) + `<g transform="translate(${mx},${my}) rotate(${deg.toFixed(1)})"><polygon points="-7,-8 -7,8 7,0" fill="${c}"/>${L(7, -8, 7, 8, c)}</g>`; };
// interrupteur horizontal entre x1 et x2
const switchH = (x1, x2, y, c = W) => L(x1, y, x1 + 8, y, c) + L(x1 + 8, y, x2 - 6, y - 12, c) + L(x2 - 4, y, x2, y, c) + dot(x1 + 8, y) + dot(x2 - 4, y);
// interrupteur vertical entre y1 (haut) et y2 (bas)
const switchV = (x, y1, y2, c = W) => L(x, y1, x, y1 + 8, c) + L(x, y1 + 8, x - 12, y2 - 6, c) + L(x, y2 - 4, x, y2, c) + dot(x, y1 + 8) + dot(x, y2 - 4);
const bobine = (x1, y, n = 4, r = 7) => { let d = `M ${x1} ${y}`; for (let k = 0; k < n; k++) d += ` a ${r} ${r} 0 0 1 ${2 * r} 0`; return `<path d="${d}" fill="none" stroke="${W}" stroke-width="2"/>`; };

const FIG_HACHEUR = svg(340, 170,
  L(30, 30, 30, 72) + Ci(30, 85, 13) + L(30, 98, 30, 140) + arrow(52, 112, 52, 60, OR) + T(60, 90, "E", OR, "start") +
  L(30, 30, 75, 30) + switchH(75, 115, 30) + T(95, 14, "K (transistor)") + L(115, 30, 180, 30) + dot(150, 30) + dot(150, 140) +
  diode(150, 140, 150, 30) + T(138, 90, "D", W, "end") + arrow(172, 125, 172, 45, OR) + T(180, 90, "u", OR, "start") +
  bobine(185, 30, 3) + T(206, 18, "L") + L(227, 30, 290, 30) + arrow(240, 30, 265, 30, VI) + T(252, 22, "i", VI) +
  L(290, 30, 290, 69) + Ci(290, 85, 16) + T(290, 90, "M") + L(290, 101, 290, 140) + T(250, 160, "moteur (f.é.m. E′)", W) +
  L(30, 140, 290, 140));

// chronogramme du hacheur (alpha = 0,4)
const X0 = 50, TT = 120, aT = 48;
const FIG_HACHEUR_T = svg(340, 190,
  arrow(X0, 75, 320, 75, W) + arrow(X0, 75, X0, 15, W) + T(326, 80, "t", W, "start") + T(X0 - 6, 20, "u", OR, "end") +
  P([[X0, 30], [X0 + aT, 30], [X0 + aT, 75], [X0 + TT, 75], [X0 + TT, 30], [X0 + TT + aT, 30], [X0 + TT + aT, 75], [X0 + 2 * TT, 75], [X0 + 2 * TT, 30], [X0 + 2 * TT + 20, 30]], OR, 2.5) +
  L(X0, 57, 310, 57, VE, 1.5, "5,4") + T(X0 - 6, 34, "E", OR, "end") + T(X0 - 6, 61, "αE", VE, "end") + T(X0 + aT, 90, "αT") + T(X0 + TT, 90, "T") + T(X0 + 2 * TT, 90, "2T") +
  arrow(X0, 175, 320, 175, W) + arrow(X0, 175, X0, 100, W) + T(326, 180, "t", W, "start") + T(X0 - 6, 108, "i", VI, "end") +
  P([[X0, 150], [X0 + aT, 118], [X0 + TT, 150], [X0 + TT + aT, 118], [X0 + 2 * TT, 150], [X0 + 2 * TT + 20, 137]], VI, 2.5) +
  L(X0 + TT + aT + 6, 118, X0 + TT + aT + 6, 150, W, 1) + T(X0 + TT + aT + 10, 112, "Δi", W, "start") + T(X0 - 6, 138, "I", VI, "end") + L(X0, 134, 310, 134, VI, 1, "3,4"));

const FIG_CARAC = svg(340, 150,
  // diode
  arrow(20, 80, 150, 80, W) + arrow(85, 118, 85, 15, W) + T(150, 96, "v", OR, "end") + T(93, 22, "i", VI, "start") +
  L(85, 80, 85, 25, RO, 4) + L(85, 80, 25, 80, RO, 4) + T(85, 140, "Diode") + T(45, 100, "bloquée", W) + T(95, 50, "passante", W, "start") +
  // transistor
  arrow(190, 110, 330, 110, W) + arrow(205, 122, 205, 15, W) + T(330, 126, "v", OR, "end") + T(213, 22, "i", VI, "start") +
  L(205, 110, 205, 25, RO, 4) + L(205, 110, 320, 110, RO, 4) + T(213, 60, "fermé", W, "start") + T(270, 100, "ouvert", W) + T(268, 140, "Transistor"));

const FIG_ONDULEUR = svg(340, 190,
  L(30, 30, 30, 82) + Ci(30, 95, 13) + L(30, 108, 30, 160) + T(52, 100, "E", OR, "start") + arrow(46, 120, 46, 70, OR) +
  L(30, 30, 260, 30) + L(30, 160, 260, 160) + dot(120, 30) + dot(120, 160) +
  switchV(120, 30, 95) + switchV(120, 95, 160) + switchV(260, 30, 95) + switchV(260, 95, 160) +
  T(128, 65, "K1", W, "start") + T(128, 135, "K2", W, "start") + T(268, 65, "K3", W, "start") + T(268, 135, "K4", W, "start") +
  dot(120, 95) + dot(260, 95) + T(127, 89, "A", W, "start") + T(267, 100, "B", W, "start") +
  L(120, 95, 165, 95) + `<rect x="165" y="86" width="50" height="18" fill="none" stroke="${BL}" stroke-width="2"/>` + L(215, 95, 260, 95) + T(190, 122, "charge", BL) +
  arrow(220, 78, 160, 78, OR) + T(190, 72, "u", OR));

const sinPts = (x0, y0, per, amp, n, ph = 0, f = (s) => s) => Array.from({ length: n + 1 }, (_, k) => { const t = (k / n) * 2 * per; return [+(x0 + t).toFixed(1), +(y0 - amp * f(Math.sin((2 * Math.PI * t) / per + ph))).toFixed(1)]; });
const FIG_ONDULEUR_T = svg(340, 160,
  arrow(40, 80, 320, 80, W) + arrow(40, 150, 40, 10, W) + T(326, 85, "t", W, "start") + T(34, 18, "u", OR, "end") +
  P(sinPts(40, 80, 120, 51, 120), VE, 1.5, "5,4") +
  P([[40, 40], [100, 40], [100, 120], [160, 120], [160, 40], [220, 40], [220, 120], [280, 120], [280, 40], [300, 40]], OR, 2.5) +
  T(34, 44, "E", OR, "end") + T(34, 124, "−E", OR, "end") + T(88, 74, "T⁄2") + T(150, 74, "T") +
  T(242, 155, "fondamental (amplitude 4E⁄π)", VE));

const FIG_GRAETZ = svg(340, 215,
  diode(50, 150, 170, 25) + diode(290, 150, 170, 25) + diode(170, 110, 50, 150) + diode(170, 110, 290, 150) +
  L(170, 25, 170, 45) + `<rect x="162" y="45" width="16" height="42" fill="none" stroke="${BL}" stroke-width="2"/>` + L(170, 87, 170, 110) +
  T(170, 71, "R", BL) + arrow(150, 100, 150, 35, OR) + T(144, 72, "u", OR, "end") +
  dot(50, 150) + dot(290, 150) + dot(170, 25) + dot(170, 110) +
  L(50, 150, 50, 185) + L(50, 185, 156, 185) + Ci(170, 185, 14) + T(170, 190, "~") + L(184, 185, 290, 185) + L(290, 185, 290, 150) +
  T(170, 211, "v (tension alternative)", OR) + T(40, 147, "a", W, "end") + T(300, 147, "b", W, "start"));

const FIG_GRAETZ_T = svg(340, 150,
  arrow(40, 80, 320, 80, W) + arrow(40, 145, 40, 10, W) + T(326, 85, "t", W, "start") +
  P(sinPts(40, 80, 120, 50, 120), W, 1.5, "4,4") + P(sinPts(40, 80, 120, 50, 120, 0, Math.abs), OR, 2.5) +
  T(34, 34, "Û", W, "end") + L(36, 30, 44, 30) + T(330, 16, "v (pointillés), u = |v| (orange)", W, "end"));

export default {
  id: "s-convertisseurs",
  module: "cpge",
  matiere: "SII",
  titre: "Convertisseurs statiques (hacheurs, onduleurs, redresseurs)",
  filieres: ["PTSI"],
  annee: 1,
  etape: 6,
  prerequis: ["Signaux électriques dans l'ARQS (étape 3)", "Analyse fonctionnelle, chaîne de puissance (étape 2)", "Niveau bac : intégrale, valeur moyenne d'une fonction"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Une batterie donne une tension continue, le réseau une tension alternative à 50 Hz, et un moteur a besoin d'une tension réglable. Les **convertisseurs statiques** font le lien : ils transforment l'énergie électrique d'une forme à une autre, sans pièce mobile." },
    { t: "intro", x: "Dans la chaîne de puissance, ils forment le bloc **moduler** (pré-actionneur) : c'est eux qui dosent l'énergie envoyée au moteur. On les trouve dans les trottinettes, les chargeurs, les panneaux solaires, les trains." },
    { t: "liste", items: ["Connaître les interrupteurs électroniques et les règles d'association des sources", "Calculer une valeur moyenne et une valeur efficace", "Comprendre le hacheur série et calculer αE", "Comprendre l'onduleur et le redresseur", "Faire un bilan de puissance"] },
  ],
  notions: [
    {
      id: "principe",
      titre: "Convertisseurs et sources",
      cartes: [
        [
          { t: "def", x: "Un [r]convertisseur statique[/r] transforme l'énergie électrique d'une source en une forme adaptée à la charge, uniquement avec des **interrupteurs électroniques** (et éventuellement des bobines et condensateurs), sans pièce en mouvement." },
          { t: "cases", items: ["Hacheur : continu → continu (tension réglable)", "Onduleur : continu → alternatif", "Redresseur : alternatif → continu", "Gradateur : alternatif → alternatif (valeur efficace réglable)"] },
          { t: "expl", x: "Les interrupteurs sont soit ouverts, soit fermés : idéalement ils ne consomment aucune puissance. Le rendement peut ainsi dépasser 95 %, bien mieux qu'une résistance qui « jette » l'énergie en trop." },
        ],
        [
          { t: "def", x: "Une [r]source de tension[/r] impose la tension à ses bornes quel que soit le courant (batterie, condensateur de forte capacité). Une [r]source de courant[/r] impose le courant (bobine de forte inductance, moteur avec son inductance)." },
          { t: "expl", x: "Une bobine s'oppose aux variations brutales de courant ([v]i[/v] ne peut pas sauter) ; un condensateur s'oppose aux variations brutales de tension ([o]u[/o] ne peut pas sauter)." },
          { t: "cases", items: ["Règle 1 : ne jamais court-circuiter une source de tension", "Règle 2 : ne jamais ouvrir le circuit d'une source de courant", "Conséquence : on relie une source de tension à une source de courant"] },
          { t: "expl", x: "Exemple : dans un hacheur, la batterie (source de tension) alimente un moteur dont l'inductance fait une source de courant. Quand le transistor s'ouvre, une diode doit laisser passer le courant du moteur (règle 2)." },
        ],
      ],
      minitest: [
        { id: "pr1", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque convertisseur à la conversion qu'il réalise.", paires: [["Hacheur", "continu → continu"], ["Onduleur", "continu → alternatif"], ["Redresseur", "alternatif → continu"], ["Gradateur", "alternatif → alternatif"]], explication: "Hacheur : DC-DC ; onduleur : DC-AC ; redresseur : AC-DC ; gradateur : AC-AC." },
          { enonce: "Relie chaque besoin au convertisseur adapté.", paires: [["Régler la vitesse d'un moteur à courant continu sur batterie", "hacheur"], ["Injecter l'énergie de panneaux solaires sur le réseau", "onduleur"], ["Charger une batterie depuis une prise secteur", "redresseur"], ["Régler un radiateur branché sur le secteur", "gradateur"]], explication: "On regarde la forme de l'énergie à l'entrée et à la sortie : continu ou alternatif." },
        ] },
        { id: "pr2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle association est interdite ?", options: ["Fermer un interrupteur directement aux bornes d'une batterie", "Relier une batterie à un moteur inductif par un interrupteur", "Mettre une diode en parallèle sur un moteur", "Relier un condensateur à une bobine"], correct: 0, explication: "Court-circuiter une source de tension crée un courant énorme : règle 1.", pourquoi: { 2: "C'est la diode de roue libre du hacheur : elle est nécessaire." } },
          { enonce: "Pourquoi ne doit-on jamais ouvrir brutalement le circuit d'une bobine parcourue par un courant ?", options: ["Le courant ne peut pas s'annuler instantanément : une surtension énorme apparaît", "La bobine se décharge trop lentement", "La bobine se transforme en source de tension", "Le courant double"], correct: 0, explication: "u = L {{di/dt}} : si i passe de I à 0 en un temps très court, u devient très grand (étincelle, destruction du transistor)." },
        ] },
        { id: "pr3", type: "vf", niveau: "revision", variants: [
          { enonce: "Un interrupteur électronique idéal ne dissipe aucune puissance.", reponse: true, explication: "Fermé, sa tension est nulle ; ouvert, son courant est nul : dans les deux cas p = u × i = 0." },
          { enonce: "Un condensateur de forte capacité se comporte comme une source de courant.", reponse: false, explication: "Sa tension ne peut pas varier brutalement : il se comporte comme une source de tension." },
        ] },
      ],
    },
    {
      id: "interrupteurs",
      titre: "Les interrupteurs électroniques",
      cartes: [
        [
          { t: "def", x: "Un [r]interrupteur électronique[/r] a deux états : **fermé** (passant, tension nulle à ses bornes) ou **ouvert** (bloqué, courant nul). On le décrit par sa caractéristique i(v) et par la façon dont il change d'état (commutation)." },
          { t: "figure", svg: FIG_CARAC, legende: "Caractéristiques idéales (en rouge) : la diode et le transistor ne laissent passer le courant que dans un sens." },
          { t: "cases", items: ["Diode : commutation spontanée (passante si i > 0, bloquée si v < 0)", "Transistor (MOSFET, IGBT) : fermeture et ouverture commandées", "Thyristor : fermeture commandée (si v > 0), ouverture spontanée quand i s'annule"] },
        ],
        [
          { t: "expl", x: "La **diode** ne se commande pas : c'est le circuit qui l'ouvre ou la ferme. Le **transistor** se commande par un signal électrique (sur sa grille) : c'est lui qui « hache » la tension." },
          { t: "expl", x: "Un interrupteur est **réversible en courant** s'il laisse passer le courant dans les deux sens : on l'obtient en plaçant une diode en antiparallèle d'un transistor (montage très utilisé dans les onduleurs)." },
          { t: "expl", x: "Les interrupteurs réels dissipent un peu d'énergie : pertes par **conduction** (petite tension quand ils sont fermés) et par **commutation** (à chaque changement d'état). Ces pertes augmentent avec la fréquence de découpage." },
        ],
      ],
      minitest: [
        { id: "in1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quel composant a une fermeture ET une ouverture commandées ?", options: ["Le transistor", "La diode", "Le thyristor", "La bobine"], correct: 0, explication: "Le transistor s'ouvre et se ferme sur ordre de sa commande.", pourquoi: { 1: "La diode commute spontanément, sans commande.", 2: "Le thyristor s'amorce sur commande, mais se bloque seul quand son courant s'annule." } },
          { enonce: "Quand une diode idéale est passante :", options: ["la tension à ses bornes est nulle et le courant est positif", "le courant est nul et la tension est négative", "la tension et le courant sont positifs", "le courant peut être négatif"], correct: 0, explication: "Diode passante = interrupteur fermé : v = 0, i > 0.", pourquoi: { 1: "Ce sont les conditions de la diode bloquée." } },
        ] },
        { id: "in2", type: "vf", niveau: "revision", variants: [
          { enonce: "Un thyristor peut être bloqué en agissant sur sa gâchette alors qu'il conduit.", reponse: false, explication: "Le thyristor se bloque seulement quand son courant s'annule (blocage spontané)." },
          { enonce: "Une diode en antiparallèle d'un transistor rend l'ensemble réversible en courant.", reponse: true, explication: "Le transistor fait passer le courant dans un sens, la diode dans l'autre." },
        ] },
      ],
    },
    {
      id: "grandeurs",
      titre: "Valeur moyenne et valeur efficace",
      cartes: [
        [
          { t: "def", x: "Pour un signal u(t) de période T : [r]valeur moyenne[/r] ⟨u⟩ = {{1/T}} ∫_{0}^{T} u(t) dt." },
          { t: "expl", x: "Graphiquement : ⟨u⟩ est l'aire sous la courbe sur une période, divisée par T (aires négatives comptées en moins). Un voltmètre en mode **DC** mesure ⟨u⟩." },
          { t: "def", x: "[r]Valeur efficace[/r] : U_{eff} = √(⟨u^{2}⟩) = √({{1/T}} ∫_{0}^{T} u^{2}(t) dt). C'est la tension continue qui donnerait le même effet Joule dans une résistance." },
          { t: "expl", x: "Un voltmètre en mode **AC + DC** (« TRMS ») mesure U_{eff}. On a toujours U_{eff} ≥ |⟨u⟩|." },
        ],
        [
          { t: "cases", items: ["Créneau 0 ou E (rapport cyclique α) : ⟨u⟩ = αE", "Créneau 0 ou E : U_{eff} = E√α", "Créneau +E ou −E (moitié-moitié) : ⟨u⟩ = 0 et U_{eff} = E", "Sinusoïde d'amplitude Û : ⟨u⟩ = 0 et U_{eff} = {{Û/√2}}", "|sinusoïde| (double alternance) : ⟨u⟩ = {{2Û/π}} et U_{eff} = {{Û/√2}}", "Simple alternance : ⟨u⟩ = {{Û/π}} et U_{eff} = {{Û/2}}"] },
          { t: "formule", x: "E = 24 V, α = 0,25 : ⟨u⟩ = 0,25 × 24 = 6 V et U_{eff} = 24 × √0,25 = 12 V" },
          { t: "expl", x: "Le secteur : U_{eff} = 230 V, donc Û = 230√2 ≈ 325 V. Le « 230 V » est une valeur efficace." },
          { t: "code", x: "import math\n\ndef moy_eff(u, T, n=100000):\n    \"\"\"Valeur moyenne et valeur efficace de u sur une période T (méthode des rectangles).\"\"\"\n    dt = T / n\n    s1 = s2 = 0.0\n    for k in range(n):\n        x = u(k * dt)\n        s1 += x * dt\n        s2 += x * x * dt\n    return s1 / T, math.sqrt(s2 / T)\n\nE, a, T = 24.0, 0.25, 1e-3\ncreneau = lambda t: E if (t % T) < a * T else 0.0\nprint(moy_eff(creneau, T))   # (6.0, 12.0) environ" },
        ],
      ],
      minitest: [
        { id: "gd1", type: "calcul", niveau: "revision", gen: () => { const E = pick([12, 24, 48, 100, 200]), a = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]); return { enonce: `Une tension en créneau vaut ${E} V pendant α T et 0 V le reste de la période, avec α = ${nb(a)}. Calcule sa valeur moyenne (en V).`, reponse: nb(a * E), unite: "V", explication: `⟨u⟩ = αE = ${nb(a)} × ${E} = ${nb(a * E)} V.` }; } },
        { id: "gd2", type: "calcul", niveau: "revision", gen: () => { const E = pick([10, 20, 50, 100]), s = pick([0.2, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]); const a = +(s * s).toFixed(2); return { enonce: `Même créneau 0 ou E avec E = ${E} V et α = ${nb(a)}. Calcule sa valeur efficace (en V).`, reponse: nb(E * s), unite: "V", explication: `U_{eff} = E√α = ${E} × √${nb(a)} = ${E} × ${nb(s)} = ${nb(E * s)} V.` }; } },
        { id: "gd3", type: "qcm", niveau: "revision", variants: [
          { enonce: "La tension du secteur a une valeur efficace de 230 V. Son amplitude vaut environ :", options: ["325 V", "230 V", "163 V", "460 V"], correct: 0, explication: "Û = U_{eff} √2 = 230 × 1,414 ≈ 325 V.", pourquoi: { 2: "Tu as divisé par √2 au lieu de multiplier." } },
          { enonce: "Quelle est la valeur moyenne d'une tension sinusoïdale d'amplitude 10 V ?", options: ["0 V", "{{10/√2}} V", "{{20/π}} V", "10 V"], correct: 0, explication: "Les alternances positive et négative ont la même aire : la moyenne est nulle.", pourquoi: { 1: "C'est la valeur efficace.", 2: "C'est la moyenne de la sinusoïde redressée double alternance." } },
        ] },
      ],
    },
    {
      id: "hacheur",
      titre: "Le hacheur série",
      cartes: [
        [
          { t: "def", x: "Le [r]hacheur série[/r] (abaisseur) relie une source de tension E à une charge inductive par un transistor K commandé à la fréquence f = {{1/T}} : K est fermé de 0 à αT, ouvert de αT à T. Le nombre α (entre 0 et 1) est le [r]rapport cyclique[/r]." },
          { t: "figure", svg: FIG_HACHEUR, legende: "Hacheur série alimentant un moteur à courant continu. La diode D est la diode de roue libre." },
          { t: "expl", x: "K fermé : la diode est bloquée et [o]u = E[/o]. K ouvert : le courant de la bobine (source de courant) ne peut pas s'arrêter, il passe par la diode, qui devient passante : [o]u = 0[/o] (si le courant ne s'annule pas : conduction continue)." },
        ],
        [
          { t: "figure", svg: FIG_HACHEUR_T, legende: "Chronogrammes pour α = 0,4 : tension u en créneau, courant i qui ondule autour de sa valeur moyenne I." },
          { t: "formule", x: "⟨u⟩ = αE" },
          { t: "expl", x: "En régime permanent, la tension moyenne aux bornes d'une bobine est nulle. Pour un moteur de f.é.m. E′ et de résistance négligeable : αE = E′. On règle donc la vitesse en réglant α." },
          { t: "def", x: "[r]Ondulation du courant[/r] (crête à crête, moteur de résistance négligeable) : Δi = {{α(1 − α)E|Lf}}. Elle est maximale pour α = 0,5 : Δi_{max} = {{E/4Lf}}." },
          { t: "expl", x: "Pour réduire l'ondulation, on augmente L ou la fréquence de découpage f (souvent plusieurs kHz à plusieurs dizaines de kHz)." },
        ],
      ],
      minitest: [
        { id: "ha1", type: "calcul", niveau: "revision", gen: () => { const E = pick([24, 48, 60, 120, 200]), a = pick([0.25, 0.4, 0.5, 0.6, 0.75]); return { enonce: `Un hacheur série est alimenté sous E = ${E} V avec un rapport cyclique α = ${nb(a)}. Quelle est la valeur moyenne de la tension u en sortie (en V) ?`, reponse: nb(a * E), unite: "V", explication: `⟨u⟩ = αE = ${nb(a)} × ${E} = ${nb(a * E)} V.` }; } },
        { id: "ha2", type: "calcul", niveau: "revision", gen: () => { const E = pick([20, 40, 50, 100]), k = R(1, 9); const U = (E * k) / 10; return { enonce: `On veut ⟨u⟩ = ${nb(U)} V en sortie d'un hacheur série alimenté sous ${E} V. Quel rapport cyclique α faut-il ? (nombre décimal)`, reponse: nb(k / 10), explication: `α = {{⟨u⟩/E}} = {{${nb(U)}/${E}}} = ${nb(k / 10)}.` }; } },
        { id: "ha3", type: "vf", niveau: "revision", variants: [
          { enonce: "Dans un hacheur série, quand le transistor est ouvert, le courant de la charge passe par la diode de roue libre.", reponse: true, explication: "La bobine impose la continuité du courant : la diode devient passante et u = 0." },
          { enonce: "Plus la fréquence de découpage est grande, plus l'ondulation du courant est grande.", reponse: false, explication: "Δi = {{α(1 − α)E|Lf}} : l'ondulation diminue quand f augmente." },
        ] },
      ],
    },
    {
      id: "onduleur",
      titre: "L'onduleur",
      cartes: [
        [
          { t: "def", x: "Un [r]onduleur[/r] fabrique une tension alternative à partir d'une source continue E. Le montage de base est le **pont complet** (pont en H) à 4 interrupteurs." },
          { t: "figure", svg: FIG_ONDULEUR, legende: "Onduleur en pont complet : K1 et K4 fermés donnent u = +E ; K2 et K3 fermés donnent u = −E." },
          { t: "expl", x: "K1 et K2 (même bras) ne doivent **jamais** être fermés en même temps : ce serait un court-circuit de la source E (règle 1). Même chose pour K3 et K4." },
          { t: "expl", x: "Avec une charge inductive (moteur), le courant est en retard sur la tension : chaque interrupteur doit être réversible en courant (transistor + diode en antiparallèle)." },
        ],
        [
          { t: "def", x: "[r]Commande pleine onde[/r] : u = +E pendant {{T/2}}, puis −E pendant {{T/2}}. La fréquence f = {{1/T}} est fixée par la commande, pas par la source." },
          { t: "figure", svg: FIG_ONDULEUR_T, legende: "Tension pleine onde (orange) et son fondamental (sinusoïde verte d'amplitude {{4E/π}})." },
          { t: "cases", items: ["⟨u⟩ = 0", "U_{eff} = E", "Amplitude du fondamental : {{4E/π}} ≈ 1,27 E", "Fréquence réglable : on change T"] },
          { t: "expl", x: "La **MLI** (modulation de largeur d'impulsion) hache la tension très vite en faisant varier le rapport cyclique au cours de la période : après filtrage par l'inductance de la charge, le courant est presque sinusoïdal." },
        ],
      ],
      minitest: [
        { id: "on1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Dans le pont en H (K1, K2 sur le bras gauche ; K3, K4 sur le bras droit), quelle combinaison est interdite ?", options: ["K1 et K2 fermés", "K1 et K4 fermés", "K2 et K3 fermés", "K1 et K3 fermés"], correct: 0, explication: "K1 et K2 fermés court-circuitent la source E.", pourquoi: { 1: "Cette combinaison donne u = +E : elle est utilisée.", 2: "Cette combinaison donne u = −E : elle est utilisée." } },
          { enonce: "Quelle est la valeur efficace d'une tension pleine onde ±E ?", options: ["E", "{{E/√2}}", "0", "{{4E/π}}"], correct: 0, explication: "u^{2} = E^{2} en permanence, donc U_{eff} = E.", pourquoi: { 1: "C'est la valeur efficace d'une sinusoïde d'amplitude E, pas d'un créneau.", 2: "C'est la valeur moyenne.", 3: "C'est l'amplitude du fondamental." } },
        ] },
        { id: "on2", type: "calcul", niveau: "revision", gen: () => { const f = pick([25, 40, 50, 100, 200, 250, 500]); return { enonce: `Un onduleur en commande pleine onde doit produire une tension de fréquence ${f} Hz. Pendant combien de millisecondes chaque paire d'interrupteurs reste-t-elle fermée (une demi-période) ?`, reponse: nb(1000 / (2 * f)), unite: "ms", explication: `T = {{1/f}} = ${nb(1000 / f)} ms, et une demi-période vaut ${nb(1000 / (2 * f))} ms.` }; } },
      ],
    },
    {
      id: "redresseur",
      titre: "Le redresseur",
      cartes: [
        [
          { t: "def", x: "Un [r]redresseur[/r] transforme une tension alternative v(t) = Û sin(ωt) en une tension de valeur moyenne non nulle. Le montage le plus courant est le **pont de Graëtz** à 4 diodes (redressement double alternance)." },
          { t: "figure", svg: FIG_GRAETZ, legende: "Pont de Graëtz : quand v > 0, le courant passe par les diodes a → haut et milieu → b ; quand v < 0, par les deux autres." },
          { t: "expl", x: "À chaque alternance, deux diodes conduisent et le courant traverse la charge R **toujours dans le même sens** : [o]u = |v|[/o] (diodes idéales)." },
        ],
        [
          { t: "figure", svg: FIG_GRAETZ_T, legende: "Tension redressée double alternance u = |v|." },
          { t: "cases", items: ["Double alternance : ⟨u⟩ = {{2Û/π}} ≈ 0,64 Û", "Double alternance : U_{eff} = {{Û/√2}}", "Simple alternance (1 diode) : ⟨u⟩ = {{Û/π}} ≈ 0,32 Û", "Période de u en double alternance : {{T/2}}"] },
          { t: "expl", x: "Pour obtenir une tension presque constante, on ajoute un **condensateur de lissage** en parallèle sur la charge : il se charge aux sommets et se décharge entre deux, ce qui laisse une petite ondulation." },
          { t: "expl", x: "Avec des **thyristors** à la place des diodes, on retarde l'instant de conduction : c'est un redresseur commandé, dont on règle la tension moyenne." },
        ],
      ],
      minitest: [
        { id: "re1", type: "calcul", niveau: "revision", gen: () => { const U = pick([10, 15, 20, 30, 50, 100]); return { enonce: `Un pont de Graëtz redresse une tension sinusoïdale d'amplitude Û = ${U} V (diodes idéales). Donne la valeur moyenne exacte de la tension redressée, en V (avec π, par exemple 40/π).`, reponse: `${2 * U}/π`, unite: "V", explication: `⟨u⟩ = {{2Û/π}} = {{${2 * U}/π}} ≈ ${nb(Math.round(((2 * U) / Math.PI) * 100) / 100)} V.` }; } },
        { id: "re2", type: "qcm", niveau: "revision", variants: [
          { enonce: "La tension redressée double alternance d'une sinusoïde de fréquence 50 Hz a pour fréquence :", options: ["100 Hz", "50 Hz", "25 Hz", "0 Hz"], correct: 0, explication: "|v| se répète à chaque demi-période : période 10 ms, fréquence 100 Hz.", pourquoi: { 1: "La valeur absolue « replie » les alternances négatives : la période est divisée par 2." } },
          { enonce: "Dans un pont de Graëtz qui conduit, combien de diodes sont passantes à un instant donné ?", options: ["2", "1", "3", "4"], correct: 0, explication: "Une diode « aller » et une diode « retour » : 2 diodes par alternance.", pourquoi: { 3: "Les 4 diodes passantes court-circuiteraient la source." } },
        ] },
      ],
    },
    {
      id: "puissance",
      titre: "Puissances et rendement",
      cartes: [
        [
          { t: "def", x: "[r]Puissance instantanée[/r] reçue par un dipôle (convention récepteur) : p(t) = u(t) × i(t). [r]Puissance moyenne[/r] (puissance active) : P = ⟨p⟩ = ⟨u × i⟩." },
          { t: "expl", x: "Attention : en général ⟨u × i⟩ ≠ ⟨u⟩ × ⟨i⟩. Mais si l'une des deux grandeurs est **constante**, on peut la sortir de la moyenne : si i = I constant, P = ⟨u⟩ × I." },
          { t: "cases", items: ["Résistance : P = R I_{eff}^{2} = {{U_{eff}^{2}/R}}", "Sinusoïdal : P = U_{eff} I_{eff} cos φ", "Bobine ou condensateur parfaits en régime périodique : P = 0", "Rendement : η = {{P_{utile}/P_{absorbée}}}"] },
        ],
        [
          { t: "expl", x: "Bilan du hacheur série idéal (courant de charge supposé constant égal à I) : la source débite I quand K est fermé, 0 sinon, donc ⟨i_{E}⟩ = αI." },
          { t: "formule", x: "P_{E} = E × αI = (αE) × I = ⟨u⟩ × I = P_{charge}" },
          { t: "expl", x: "Le convertisseur idéal transmet toute la puissance (η = 1) : il abaisse la tension moyenne et « augmente » le courant moyen dans le même rapport, comme un transformateur." },
          { t: "expl", x: "Exemple : E = 48 V, α = 0,5, I = 10 A. ⟨u⟩ = 24 V, P = 24 × 10 = 240 W, et la batterie débite en moyenne 5 A : 48 × 5 = 240 W." },
        ],
      ],
      minitest: [
        { id: "pu1", type: "calcul", niveau: "revision", gen: () => { const E = pick([24, 48, 100]), a = pick([0.25, 0.5, 0.75]), I = R(2, 12); return { enonce: `Hacheur série idéal : E = ${E} V, α = ${nb(a)}, courant de charge constant I = ${I} A. Quel est le courant moyen fourni par la source (en A) ?`, reponse: nb(a * I), unite: "A", explication: `La source ne débite que quand K est fermé : ⟨i_{E}⟩ = αI = ${nb(a)} × ${I} = ${nb(a * I)} A. Vérification : E⟨i_{E}⟩ = ${nb(E * a * I)} W = αE × I.` }; } },
        { id: "pu2", type: "calcul", niveau: "revision", gen: () => { const Ue = pick([10, 20, 30, 50, 100]), Rr = pick([5, 10, 20, 25, 50]); return { enonce: `Une résistance R = ${Rr} Ω est soumise à une tension de valeur efficace ${Ue} V. Quelle puissance moyenne reçoit-elle (en W) ?`, reponse: nb((Ue * Ue) / Rr), unite: "W", explication: `P = {{U_{eff}^{2}/R}} = {{${Ue}^{2}/${Rr}}} = ${nb((Ue * Ue) / Rr)} W.` }; } },
        { id: "pu3", type: "vf", niveau: "revision", variants: [
          { enonce: "La puissance moyenne reçue par un dipôle vaut toujours ⟨u⟩ × ⟨i⟩.", reponse: false, explication: "C'est faux en général (par exemple une résistance sous tension sinusoïdale : ⟨u⟩ = ⟨i⟩ = 0 mais P > 0). C'est vrai si u ou i est constant." },
          { enonce: "En régime périodique, une bobine parfaite reçoit une puissance moyenne nulle.", reponse: true, explication: "Elle stocke de l'énergie puis la rend : en moyenne sur une période, P = 0." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Hacheur pour un moteur de trottinette",
      enonce: [
        { t: "texte", x: "Un moteur à courant continu (résistance négligeable, f.é.m. E′ = kω avec k = 0,3 V·s·rad^{−1}) est alimenté par un hacheur série sous E = 48 V. Fréquence de découpage f = 20 kHz, inductance totale L = 2 mH.\n1) Quel rapport cyclique donne ω = 100 rad·s^{−1} ?\n2) Calcule l'ondulation Δi du courant pour ce réglage.\n3) Pour quel α l'ondulation est-elle maximale ? Calcule-la." },
        { t: "figure", svg: FIG_HACHEUR, legende: "Montage étudié." },
      ],
      corrige: [
        { t: "expl", x: "1) E′ = kω = 0,3 × 100 = 30 V. En régime permanent ⟨u_{L}⟩ = 0, donc αE = E′ et α = {{30/48}} = 0,625." },
        { t: "expl", x: "2) Quand K est fermé (durée αT), L {{di/dt}} = E − E′ = 18 V : le courant monte de Δi = {{(E − E′) αT|L}}." },
        { t: "formule", x: "Δi = {{18 × 0,625|2 × 10^{−3} × 20 000}} = {{11,25/40}} ≈ 0,28 A" },
        { t: "expl", x: "C'est bien la formule du cours : {{α(1 − α)E|Lf}} = {{0,625 × 0,375 × 48|40}} = 0,281 25 A." },
        { t: "expl", x: "3) α(1 − α) est maximal pour α = 0,5 (sommet de la parabole) : Δi_{max} = {{E/4Lf}} = {{48/160}} = 0,3 A." },
        { t: "texte", x: "Vérification : 0,281 A < 0,3 A, cohérent avec un maximum à α = 0,5." },
      ],
    },
    {
      titre: "Exercice 2 — Mesures au multimètre",
      enonce: [
        { t: "texte", x: "Une tension u vaut 20 V pendant αT et 0 V le reste de la période, avec α = 0,36. Elle est appliquée à une résistance R = 10 Ω.\n1) Que lit un voltmètre en mode DC ? En mode AC + DC (TRMS) ?\n2) Calcule la puissance reçue par R.\n3) Un élève calcule P = {{⟨u⟩^{2}/R}}. Quelle valeur trouve-t-il ? Pourquoi est-ce faux ?" },
      ],
      corrige: [
        { t: "expl", x: "1) Mode DC : ⟨u⟩ = αE = 0,36 × 20 = 7,2 V. Mode TRMS : U_{eff} = E√α = 20 × 0,6 = 12 V." },
        { t: "formule", x: "2) P = {{U_{eff}^{2}/R}} = {{144/10}} = 14,4 W" },
        { t: "expl", x: "Autre calcul : pendant αT, la résistance reçoit {{E^{2}/R}} = 40 W, et 0 W le reste du temps : P = 0,36 × 40 = 14,4 W." },
        { t: "expl", x: "3) {{7,2^{2}/10}} ≈ 5,2 W : faux, car l'effet Joule dépend de u^{2}, et la moyenne d'un carré n'est pas le carré de la moyenne. Il faut la valeur efficace." },
      ],
    },
    {
      titre: "Exercice 3 — Alimentation redressée",
      enonce: [
        { t: "texte", x: "Un transformateur délivre une tension sinusoïdale de valeur efficace 12 V, 50 Hz. Elle est redressée par un pont de Graëtz (diodes idéales) qui alimente une résistance R = 10 Ω.\n1) Calcule l'amplitude Û, puis la valeur moyenne ⟨u⟩.\n2) Calcule le courant moyen et la puissance reçue par R.\n3) Quelle est la fréquence de u ?" },
        { t: "figure", svg: FIG_GRAETZ, legende: "Pont de Graëtz." },
      ],
      corrige: [
        { t: "expl", x: "1) Û = 12√2 ≈ 16,97 V. ⟨u⟩ = {{2Û/π}} = {{24√2/π}} ≈ 10,8 V." },
        { t: "expl", x: "2) ⟨i⟩ = {{⟨u⟩/R}} ≈ 1,08 A. La valeur efficace de |v| est celle de v : U_{eff} = 12 V." },
        { t: "formule", x: "P = {{U_{eff}^{2}/R}} = {{144/10}} = 14,4 W" },
        { t: "expl", x: "3) |v| a pour période {{T/2}} = 10 ms : fréquence 100 Hz." },
        { t: "texte", x: "Vérification : le redressement ne change pas u^{2}, donc la résistance reçoit la même puissance que si elle était branchée directement sur le transformateur ({{12^{2}/10}} = 14,4 W)." },
      ],
    },
    {
      titre: "Exercice 4 — Onduleur pleine onde",
      enonce: [
        { t: "texte", x: "Un onduleur en pont complet, alimenté sous E = 100 V, est commandé en pleine onde à 50 Hz. Il alimente une résistance R = 50 Ω.\n1) Donne la séquence de commande des interrupteurs (K1, K2 bras gauche ; K3, K4 bras droit).\n2) Calcule ⟨u⟩, U_{eff} et la puissance reçue par R.\n3) Donne l'amplitude et la valeur efficace du fondamental de u.\n4) Pourquoi faut-il des diodes en antiparallèle si la charge est un moteur ?" },
      ],
      corrige: [
        { t: "expl", x: "1) De 0 à 10 ms : K1 et K4 fermés (u = +E). De 10 à 20 ms : K2 et K3 fermés (u = −E). Jamais K1 avec K2, ni K3 avec K4." },
        { t: "expl", x: "2) ⟨u⟩ = 0 (aires égales et opposées), U_{eff} = E = 100 V, P = {{100^{2}/50}} = 200 W." },
        { t: "expl", x: "3) Amplitude du fondamental : {{4E/π}} = {{400/π}} ≈ 127 V ; valeur efficace {{4E|π√2}} ≈ 90 V." },
        { t: "expl", x: "4) Un moteur est inductif : son courant ne s'inverse pas en même temps que la tension. Juste après une commutation, le courant garde son sens et doit passer à travers les interrupteurs « à l'envers » : ce sont les diodes qui le font passer (et qui renvoient de l'énergie à la source)." },
        { t: "texte", x: "Vérification : 90 V < 100 V, normal : la tension créneau contient aussi des harmoniques qui portent une partie de la valeur efficace." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { const E = pick([24, 48, 100]), a = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), L = pick([1, 2, 4, 5]), f = pick([10, 20, 25, 50]); const di = (a * (1 - a) * E) / (L * 1e-3 * f * 1e3); return { enonce: `Hacheur série alimentant un moteur (résistance négligeable) : E = ${E} V, α = ${nb(a)}, L = ${L} mH, f = ${f} kHz. Calcule l'ondulation crête à crête du courant Δi, en A (valeur exacte décimale).`, reponse: nb(di), unite: "A", explication: `Δi = {{α(1 − α)E|Lf}} = {{${nb(a)} × ${nb(1 - a)} × ${E}|${L} × 10^{−3} × ${f} × 10^{3}}} = ${nb(di)} A.` }; } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const E = pick([10, 20, 50, 100]), a = pick([0.25, 0.3, 0.4, 0.6, 0.7, 0.75, 0.8]); return { enonce: `Une tension vaut +${E} V pendant αT et −${E} V pendant le reste de la période, avec α = ${nb(a)}. Calcule sa valeur moyenne (en V).`, reponse: nb((2 * a - 1) * E), unite: "V", explication: `⟨u⟩ = αE + (1 − α)(−E) = (2α − 1)E = ${nb(2 * a - 1)} × ${E} = ${nb((2 * a - 1) * E)} V. (Sa valeur efficace, elle, vaut toujours ${E} V.)` }; } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles affirmations sont vraies ?", options: ["Pour tout signal périodique, U_{eff} ≥ |⟨u⟩|", "U_{eff} = {{Û/√2}} pour tout signal périodique d'amplitude Û", "Un voltmètre en mode DC mesure la valeur moyenne", "La valeur efficace d'une tension continue E vaut {{E/√2}}"], correct: [0, 2], explication: "U_{eff}^{2} − ⟨u⟩^{2} est la variance de u, toujours positive. La formule {{Û/√2}} n'est valable que pour une sinusoïde (et la sinusoïde redressée). Une tension continue E a pour valeur efficace E.", pourquoi: { 1: "Seulement pour une sinusoïde : un créneau ±E a U_{eff} = E.", 3: "Pour une tension constante, u^{2} = E^{2}, donc U_{eff} = E." } },
      { enonce: "Pour un hacheur série idéal en conduction continue, quelles affirmations sont vraies ?", options: ["⟨u⟩ = αE", "La puissance fournie par la source égale la puissance reçue par la charge", "Le courant moyen fourni par la source vaut le courant moyen de la charge", "⟨u⟩ peut dépasser E si α est proche de 1"], correct: [0, 1], explication: "⟨u⟩ = αE ≤ E (hacheur abaisseur), et le bilan de puissance donne ⟨i_{E}⟩ = α⟨i⟩.", pourquoi: { 2: "La source ne débite que pendant αT : ⟨i_{E}⟩ = αI.", 3: "α ≤ 1 donc ⟨u⟩ ≤ E : c'est un abaisseur." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const E = pick([10, 20, 30, 40]), a = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75]), Rr = pick([2, 4, 5, 10]); const P = (a * E * E) / Rr; return { enonce: `Une résistance R = ${Rr} Ω reçoit une tension créneau 0 ou ${E} V de rapport cyclique α = ${nb(a)}. Calcule la puissance moyenne reçue (en W).`, reponse: nb(P), unite: "W", explication: `P = {{U_{eff}^{2}/R}} = {{αE^{2}/R}} = {{${nb(a)} × ${E * E}|${Rr}}} = ${nb(P)} W. Piège : {{⟨u⟩^{2}/R}} = ${nb((a * E) ** 2 / Rr)} W est faux.` }; } },
    { id: "f5", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Dans un onduleur en pont complet, on peut fermer K1 et K2 pendant un très court instant pour obtenir u = 0.", reponse: false, explication: "K1 et K2 sont sur le même bras : les fermer ensemble court-circuite la source E. Pour avoir u = 0, on ferme K1 et K3 (ou K2 et K4)." },
      { enonce: "Si le courant d'un moteur alimenté par hacheur est parfaitement lissé (i = I), la puissance reçue par le moteur vaut ⟨u⟩ × I.", reponse: true, explication: "i est constant, on le sort de la moyenne : ⟨u × I⟩ = ⟨u⟩ × I." },
      { enonce: "Un redresseur double alternance double la valeur efficace de la tension par rapport à la sinusoïde d'entrée.", reponse: false, explication: "|v|^{2} = v^{2} : la valeur efficace ne change pas (seule la valeur moyenne change, de 0 à {{2Û/π}})." },
      { enonce: "Si l'on double la fréquence de découpage d'un hacheur, l'ondulation de courant est divisée par deux.", reponse: true, explication: "Δi = {{α(1 − α)E|Lf}} est inversement proportionnel à f." },
    ] },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const U = pick([6, 9, 12, 15, 24]); return { enonce: `Une tension sinusoïdale de valeur efficace ${U} V est redressée en double alternance (diodes idéales). Donne la valeur moyenne exacte de la tension redressée, en V (écris-la avec √ et π, par exemple 2√2/π).`, reponse: `${2 * U}√2/π`, unite: "V", explication: `Û = ${U}√2, puis ⟨u⟩ = {{2Û/π}} = {{${2 * U}√2/π}} ≈ ${nb(Math.round(((2 * U * Math.SQRT2) / Math.PI) * 100) / 100)} V.` }; } },
    { id: "f7", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "On remplace la diode de roue libre d'un hacheur série alimentant un moteur par un simple fil coupé (circuit ouvert). Que se passe-t-il à l'ouverture du transistor ?", options: ["Une surtension détruit le transistor (le courant de la bobine ne peut pas s'annuler instantanément)", "Le moteur s'arrête doucement sans problème", "La tension moyenne double", "Rien, la diode ne sert qu'à protéger la batterie"], correct: 0, explication: "On ouvrirait une source de courant (règle 2) : u = L {{di/dt}} devient énorme.", pourquoi: { 1: "Le courant ne peut pas s'annuler sans chemin : il n'y a pas d'arrêt « doux » sans diode.", 3: "La diode protège le transistor en laissant circuler le courant de la charge." } },
      { enonce: "Un onduleur pleine onde alimente une charge très inductive. Juste après le passage de u de +E à −E, le courant :", options: ["garde son sens un moment et passe par les diodes antiparallèles", "s'inverse instantanément", "devient nul pendant une demi-période", "passe par K1 et K2"], correct: 0, explication: "L'inductance impose la continuité du courant : il garde son sens puis décroît ; pendant ce temps il passe par les diodes et renvoie de l'énergie à la source.", pourquoi: { 1: "Le courant d'une bobine ne peut pas sauter.", 3: "K1 et K2 fermés ensemble = court-circuit, interdit." } },
    ] },
    { id: "f8", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque signal à sa valeur efficace.", paires: [["Sinusoïde d'amplitude 10 V", "10/√2 V"], ["Créneau ±10 V", "10 V"], ["Créneau 0 ou 10 V, α = 0,25", "5 V"], ["Tension continue 7 V", "7 V"]], explication: "Sinusoïde : {{Û/√2}} ; créneau ±E : E ; créneau 0 ou E : E√α = 10 × 0,5 ; continu : la valeur elle-même." },
      { enonce: "Relie chaque signal à sa valeur moyenne.", paires: [["Créneau 0 ou 10 V, α = 0,3", "3 V"], ["Sinusoïde d'amplitude 10 V", "0 V"], ["Double alternance, Û = 10 V", "20/π V"], ["Simple alternance, Û = 10 V", "10/π V"]], explication: "αE ; 0 ; {{2Û/π}} ; {{Û/π}}." },
    ] },
  ],
  verifications: [
    "Valeurs moyennes et efficaces (créneau 0 ou E, créneau ±E, sinusoïde, simple et double alternance) vérifiées par intégration numérique en Python ; le script du cours a été exécuté (résultat 6,0 et 12,0).",
    "Ondulation Δi = α(1 − α)E sur Lf redémontrée et vérifiée par simulation numérique du hacheur (moteur E′ = αE, R = 0) ; corrigés numériques des 4 exercices recalculés par script (0,28125 A ; 0,3 A ; 14,4 W ; 10,8 V ; 127 V ; 90 V).",
    "Amplitude du fondamental de la pleine onde (4E sur π) vérifiée par calcul numérique du coefficient de Fourier.",
    "Générateurs tirés plusieurs centaines de fois et comparés à un calcul indépendant ; schémas SVG rendus en image et relus.",
  ],
  imprecisions: [
    "Le niveau de détail attendu en PTSI (formule de l'ondulation, MLI, redresseur commandé à thyristors) varie selon les sujets : la MLI et le redresseur commandé sont présentés seulement qualitativement.",
    "Le gradateur est cité pour compléter la classification, sans être étudié.",
  ],
};
