// CPGE — Étape 1 (Maths, MPSI et PTSI) : Trigonométrie.
// Contenu rédigé par Claude à partir du programme officiel 2021 (nombres complexes et trigonométrie, fonctions circulaires). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };
const dfrac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; const s = p < 0 ? "−" : ""; return q === 1 ? `${s}${Math.abs(p)}` : `${s}{{${Math.abs(p)}/${q}}}`; };
const PI = Math.PI;

// Angle pπ/q : réponse évaluable (rep) et affichage avec fraction empilée (dis).
const ang = (p, q) => {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(p, q) || 1; p /= g; q /= g;
  if (p === 0) return { rep: "0", dis: "0" };
  const a = Math.abs(p), num = a === 1 ? "π" : `${a}π`;
  return q === 1 ? { rep: `${p < 0 ? "-" : ""}${num}`, dis: `${p < 0 ? "−" : ""}${num}` } : { rep: `${p < 0 ? "-" : ""}${num}/${q}`, dis: `${p < 0 ? "−" : ""}{{${num}/${q}}}` };
};
// Valeurs exactes usuelles (cos, sin, tan des angles remarquables).
const EXACT = [[0, "0", "0"], [0.5, "1/2", "{{1/2}}"], [Math.SQRT2 / 2, "√2/2", "{{√2/2}}"], [Math.sqrt(3) / 2, "√3/2", "{{√3/2}}"], [1, "1", "1"], [Math.sqrt(3) / 3, "√3/3", "{{√3/3}}"], [Math.sqrt(3), "√3", "√3"]];
const exact = (x) => {
  for (const [v, r, d] of EXACT) {
    if (Math.abs(x - v) < 1e-9) return { rep: r, dis: d };
    if (v && Math.abs(x + v) < 1e-9) return { rep: "-" + r, dis: "−" + d };
  }
  throw new Error("valeur non remarquable " + x);
};
// Angles du cercle cliquable (ordre de l'application), en douzièmes de π.
const T12 = [0, 2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22];
const mod = (n, m) => ((n % m) + m) % m;
// Réductions : angle n·π/U (U = nombre d'unités dans π).
const redPi = (n, U) => { let r = mod(n, 2 * U); if (r > U) r -= 2 * U; return r; }; // dans ]−U ; U]
const asinSin = (n, U) => { const r = redPi(n, U); return r > U / 2 ? U - r : r < -U / 2 ? -U - r : r; };
const acosCos = (n, U) => Math.abs(redPi(n, U));
const atanTan = (n, U) => { let r = mod(n, U); if (r > U / 2) r -= U; return r; };
const sqrtSimp = (s) => { let k = 1, m = s; for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; } return { k, m }; };
const rootStr = (s) => { const { k, m } = sqrtSimp(s); return m === 1 ? `${k}` : `${k === 1 ? "" : k}√${m}`; };

// Petits outils de dessin (SVG sur fond noir)
const r1 = (x) => Math.round(x * 10) / 10;
const SV = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const TX = (x, y, s, c = "#fff", a = "middle", fs = 12) => `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const LN = (x1, y1, x2, y2, c = "#fff", w = 1.5, d = "") => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const DOT = (x, y, c = "#fff", r = 4) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const FT = (x, y, n, d, c = "#fff") => TX(x, y - 3, n, c, "middle", 11) + LN(x - 9, y + 1, x + 9, y + 1, c, 1) + TX(x, y + 13, d, c, "middle", 11);
const ARC = (cx, cy, r, a1, a2, c, w = 4) => { const p = (a) => `${r1(cx + r * Math.cos(a))} ${r1(cy - r * Math.sin(a))}`; return `<path d="M ${p(a1)} A ${r} ${r} 0 ${a2 - a1 > PI ? 1 : 0} 0 ${p(a2)}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };
const CIRC = (cx, cy, r) => LN(cx - r - 18, cy, cx + r + 18, cy, "#fff", 1) + LN(cx, cy - r - 18, cx, cy + r + 18, "#fff", 1) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="1.5"/>`;
const PT = (cx, cy, r, a, c = "#fff") => DOT(cx + r * Math.cos(a), cy - r * Math.sin(a), c);
function plot({ xmin, xmax, ymin, ymax, w = 320, h = 190, curves = [], extra = () => "" }) {
  const X = (x) => r1(((x - xmin) / (xmax - xmin)) * w), Y = (y) => r1(h - ((y - ymin) / (ymax - ymin)) * h);
  let s = "";
  if (ymin < 0 && ymax > 0) s += LN(0, Y(0), w, Y(0), "#fff", 1);
  if (xmin < 0 && xmax > 0) s += LN(X(0), 0, X(0), h, "#fff", 1);
  for (const c of curves) {
    const segs = []; let pts = []; const a = c.from ?? xmin, b = c.to ?? xmax, N = 300;
    for (let i = 0; i <= N; i++) { const x = a + ((b - a) * i) / N, y = c.f(x); if (!isFinite(y) || y < ymin - 0.3 || y > ymax + 0.3) { if (pts.length > 1) segs.push(pts); pts = []; continue; } pts.push(`${X(x)},${Y(y)}`); }
    if (pts.length > 1) segs.push(pts);
    s += segs.map((p) => `<polyline points="${p.join(" ")}" fill="none" stroke="${c.col}" stroke-width="2"${c.dash ? ` stroke-dasharray="${c.dash}"` : ""}/>`).join("");
  }
  return SV(w, h, s + extra(X, Y));
}

// Figures
const FIG_EQ = (() => {
  let s = CIRC(80, 95, 58) + LN(80 + 29, 22, 80 + 29, 168, "#4ea4ff", 1.5, "5 4") + PT(80, 95, 58, PI / 3, "#4ea4ff") + PT(80, 95, 58, -PI / 3, "#4ea4ff");
  s += FT(128, 30, "π", "3", "#4ea4ff") + TX(128, 166, "−", "#4ea4ff", "end") + FT(137, 162, "π", "3", "#4ea4ff");
  s += TX(80, 190, "cos x = ½", "#4ea4ff");
  s += CIRC(245, 95, 58) + LN(245 - 80, 95 - 29, 245 + 80, 95 - 29, "#ffa53a", 1.5, "5 4") + PT(245, 95, 58, PI / 6, "#ffa53a") + PT(245, 95, 58, (5 * PI) / 6, "#ffa53a");
  s += FT(308, 48, "π", "6", "#ffa53a") + FT(178, 48, "5π", "6", "#ffa53a") + TX(245, 188, "sin x = ½", "#ffa53a");
  return SV(330, 196, s);
})();
const FIG_INEQ = (() => {
  let s = CIRC(110, 100, 70) + ARC(110, 100, 70, -PI / 3, PI / 3, "#4ea4ff", 5) + LN(145, 20, 145, 180, "#4ea4ff", 1.5, "5 4");
  s += PT(110, 100, 70, PI / 3, "#fff") + PT(110, 100, 70, -PI / 3, "#fff") + FT(160, 28, "π", "3") + TX(158, 178, "−", "#fff", "end") + FT(168, 172, "π", "3") + TX(150, 112, "½", "#4ea4ff", "start");
  s += TX(205, 60, "arc où", "#4ea4ff", "start") + TX(205, 76, "cos x ≥ ½", "#4ea4ff", "start");
  return SV(300, 200, s);
})();
const FIG_RPHI = (() => {
  const O = [50, 150], k = 55, a = 1, b = Math.sqrt(3), M = [O[0] + k * a, O[1] - k * b];
  let s = LN(20, O[1], 250, O[1], "#fff", 1) + LN(O[0], 10, O[0], 175, "#fff", 1);
  s += LN(O[0], O[1], M[0], M[1], "#c792ff", 2) + LN(M[0], M[1], M[0], O[1], "#ffa53a", 1.5, "4 3") + LN(M[0], M[1], O[0], M[1], "#4ea4ff", 1.5, "4 3") + DOT(M[0], M[1]);
  s += TX(M[0], O[1] + 16, "a", "#4ea4ff") + TX(O[0] - 10, M[1] + 4, "b", "#ffa53a") + TX(M[0] + 8, M[1] - 4, "(a ; b)", "#fff", "start");
  s += TX(O[0] + 16, O[1] - 60, "R", "#c792ff") + `<path d="M ${O[0] + 30} ${O[1]} A 30 30 0 0 0 ${r1(O[0] + 30 * Math.cos(PI / 3))} ${r1(O[1] - 30 * Math.sin(PI / 3))}" fill="none" stroke="#35d07f" stroke-width="1.5"/>` + TX(O[0] + 38, O[1] - 12, "φ", "#35d07f", "start");
  s += TX(150, 40, "R = √(a² + b²)", "#c792ff", "start") + TX(150, 72, "cos φ =", "#4ea4ff", "start") + FT(210, 72, "a", "R", "#4ea4ff") + TX(150, 112, "sin φ =", "#ffa53a", "start") + FT(210, 112, "b", "R", "#ffa53a");
  return SV(300, 180, s);
})();
const FIG_COSSIN = plot({ xmin: -2 * PI - 0.7, xmax: 2 * PI + 0.7, ymin: -1.5, ymax: 1.5, w: 330, h: 170, curves: [{ f: Math.cos, col: "#4ea4ff" }, { f: Math.sin, col: "#ffa53a" }], extra: (X, Y) => [[-2, "−2π"], [-1, "−π"], [1, "π"], [2, "2π"]].map(([k, l]) => LN(X(k * PI), Y(0) - 3, X(k * PI), Y(0) + 3) + TX(X(k * PI), Y(0) + 16, l)).join("") + TX(X(0) - 4, Y(1) - 4, "1", "#fff", "end", 11) + TX(X(0) - 4, Y(-1) + 14, "−1", "#fff", "end", 11) + TX(X(5.3), Y(1.3), "cos", "#4ea4ff") + TX(X(-5), Y(1.3), "sin", "#ffa53a") });
const FIG_TAN = plot({ xmin: -1.6 * PI, xmax: 1.6 * PI, ymin: -4, ymax: 4, w: 320, h: 190, curves: [{ f: Math.tan, col: "#35d07f" }], extra: (X, Y) => [-1.5, -0.5, 0.5, 1.5].map((k) => LN(X(k * PI), 0, X(k * PI), 190, "#c792ff", 1, "4 4")).join("") + [[-1, "−π"], [1, "π"]].map(([k, l]) => TX(X(k * PI) + 10, Y(0) + 16, l)).join("") + FT(X(PI / 2) + 14, Y(0) + 16, "π", "2", "#c792ff") + TX(X(2.6), 16, "tan", "#35d07f") });
const FIG_ATAN = plot({ xmin: -6, xmax: 6, ymin: -2.4, ymax: 2.4, w: 320, h: 180, curves: [{ f: Math.atan, col: "#35d07f" }, { f: () => PI / 2, col: "#c792ff", dash: "4 4" }, { f: () => -PI / 2, col: "#c792ff", dash: "4 4" }], extra: (X, Y) => FT(X(-5.3), Y(PI / 2) + 18, "π", "2", "#c792ff") + TX(X(4.9), Y(-PI / 2) - 16, "−", "#c792ff", "end") + FT(X(5.3), Y(-PI / 2) - 20, "π", "2", "#c792ff") + TX(X(3), Y(0.9), "arctan", "#35d07f") });
const FIG_EXO1 = (() => { let s = CIRC(110, 100, 65) + LN(110 - 32.5, 20, 110 - 32.5, 180, "#4ea4ff", 1.5, "5 4"); s += PT(110, 100, 65, 0, "#35d07f") + PT(110, 100, 65, (2 * PI) / 3, "#4ea4ff") + PT(110, 100, 65, (4 * PI) / 3, "#4ea4ff"); s += TX(185, 94, "0", "#35d07f", "start") + FT(62, 30, "2π", "3", "#4ea4ff") + FT(62, 172, "4π", "3", "#4ea4ff") + TX(200, 50, "cos x = 1", "#35d07f", "start") + TX(200, 70, "cos x = −½", "#4ea4ff", "start"); return SV(300, 196, s); })();
const FIG_EXO3 = (() => { let s = CIRC(110, 100, 65) + ARC(110, 100, 65, PI / 6, PI / 2, "#35d07f", 5) + ARC(110, 100, 65, (5 * PI) / 6, (3 * PI) / 2, "#35d07f", 5); s += FT(186, 60, "π", "6") + FT(128, 22, "π", "2") + FT(36, 60, "5π", "6") + FT(128, 184, "3π", "2"); return SV(240, 200, s); })();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "cos", x: "cosinus" }, { c: "sin", x: "sinus" }, { c: "tan", x: "tangente" }, { c: "v", x: "angle φ, réciproques" }];

// Angles associés : expression, fonction ; les 4 réponses possibles sont ±cos x, ±sin x.
const ASSOC = [
  ["cos(π − x)", (x) => Math.cos(PI - x)], ["sin(π − x)", (x) => Math.sin(PI - x)], ["cos(π + x)", (x) => Math.cos(PI + x)], ["sin(π + x)", (x) => Math.sin(PI + x)],
  ["cos(−x)", (x) => Math.cos(-x)], ["sin(−x)", (x) => Math.sin(-x)], ["cos({{π/2}} − x)", (x) => Math.cos(PI / 2 - x)], ["sin({{π/2}} − x)", (x) => Math.sin(PI / 2 - x)],
  ["cos({{π/2}} + x)", (x) => Math.cos(PI / 2 + x)], ["sin({{π/2}} + x)", (x) => Math.sin(PI / 2 + x)], ["cos(x − π)", (x) => Math.cos(x - PI)], ["sin(x + 2π)", (x) => Math.sin(x + 2 * PI)],
];
const ASSOC_OPT = [["cos x", Math.cos], ["−cos x", (x) => -Math.cos(x)], ["sin x", Math.sin], ["−sin x", (x) => -Math.sin(x)]];
const same = (f, g) => [0.3, 1.1, 2.5, -0.7].every((x) => Math.abs(f(x) - g(x)) < 1e-9);

// a cos x + b sin x = R cos(x − φ) : couples (a, b) remarquables, φ en douzièmes de π.
const RPHI = [
  { t: "cos x + sin x", a: 1, b: 1, R: "√2", phi: 3 }, { t: "cos x + √3 sin x", a: 1, b: Math.sqrt(3), R: "2", phi: 4 }, { t: "√3 cos x + sin x", a: Math.sqrt(3), b: 1, R: "2", phi: 2 },
  { t: "cos x − sin x", a: 1, b: -1, R: "√2", phi: -3 }, { t: "−cos x + √3 sin x", a: -1, b: Math.sqrt(3), R: "2", phi: 8 }, { t: "√3 cos x − sin x", a: Math.sqrt(3), b: -1, R: "2", phi: -2 },
  { t: "−cos x − sin x", a: -1, b: -1, R: "√2", phi: -9 },
];
const shiftStr = (Rs, n) => { const A = ang(Math.abs(n), 12).dis; return `${Rs === "1" ? "" : Rs + " "}cos(x ${n >= 0 ? "−" : "+"} ${A})`; };

export default {
  id: "m-trigo",
  module: "cpge",
  matiere: "Maths",
  titre: "Trigonométrie",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 1,
  prerequis: ["Niveau bac : cercle trigonométrique, radians, cos et sin des angles remarquables", "Niveau bac : dérivées usuelles"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "La trigonométrie décrit tout ce qui **tourne** ou **oscille** : une roue, un pendule, une tension alternative, une onde. En prépa, elle sert dans presque tous les chapitres : nombres complexes, équations différentielles, intégrales, mécanique, électricité." },
    { t: "intro", x: "Ce chapitre rassemble les outils à connaître par cœur et à utiliser sans hésiter : valeurs exactes, formules d'addition, résolution d'équations et d'inéquations, fonctions [cos]cos[/cos], [sin]sin[/sin], [tan]tan[/tan] et leurs réciproques [v]arccos[/v], [v]arcsin[/v], [v]arctan[/v]." },
    { t: "liste", items: ["Lire [cos]cos[/cos] et [sin]sin[/sin] sur le cercle et utiliser les angles associés", "Connaître les formules d'addition et de duplication", "Transformer produits et sommes, écrire a cos x + b sin x = R cos(x − φ)", "Résoudre des équations trigonométriques", "Résoudre des inéquations trigonométriques", "Connaître les fonctions cos, sin, tan (graphes, dérivées, périodes)", "Utiliser arccos, arcsin, arctan"] },
  ],
  notions: [
    {
      id: "cercle",
      titre: "Cercle trigonométrique et angles associés",
      cartes: [
        [
          { t: "def", x: "Le [r]cercle trigonométrique[/r] est le cercle de centre O et de rayon 1. À tout réel x, on associe le point M(x) obtenu en partant du point (1 ; 0) et en tournant de x radians dans le sens direct (sens inverse des aiguilles d'une montre)." },
          { t: "def", x: "[cos]cos x[/cos] est l'**abscisse** de M(x) et [sin]sin x[/sin] son **ordonnée**. Comme M(x) est sur un cercle de rayon 1 : [r][cos]cos^{2} x[/cos] + [sin]sin^{2} x[/sin] = 1[/r]." },
          { t: "figure", ref: "cercle", legende: "Les 16 angles remarquables. [cos]cos[/cos] se lit sur l'axe horizontal, [sin]sin[/sin] sur l'axe vertical." },
          { t: "expl", x: "Un tour complet vaut 2π radians, soit 360°. Pour convertir : angle en radians = angle en degrés × {{π/180}}. Exemple : 60° = {{π/3}}." },
          { t: "expl", x: "x et x + 2kπ (k entier) donnent le même point : on dit que [cos]cos[/cos] et [sin]sin[/sin] sont **2π-périodiques**." },
        ],
        [
          { t: "def", x: "Valeurs à connaître par cœur :" },
          { t: "cases", items: ["[cos]cos 0 = 1[/cos] et [sin]sin 0 = 0[/sin]", "[cos]cos {{π/6}} = {{√3/2}}[/cos] et [sin]sin {{π/6}} = {{1/2}}[/sin]", "[cos]cos {{π/4}} = {{√2/2}}[/cos] et [sin]sin {{π/4}} = {{√2/2}}[/sin]", "[cos]cos {{π/3}} = {{1/2}}[/cos] et [sin]sin {{π/3}} = {{√3/2}}[/sin]", "[cos]cos {{π/2}} = 0[/cos] et [sin]sin {{π/2}} = 1[/sin]", "[tan]tan {{π/6}} = {{√3/3}}[/tan], [tan]tan {{π/4}} = 1[/tan], [tan]tan {{π/3}} = √3[/tan]"] },
          { t: "def", x: "[r]Angles associés[/r] (on les retrouve en dessinant le cercle) :" },
          { t: "cases", items: ["[cos]cos(−x) = cos x[/cos] et [sin]sin(−x) = −sin x[/sin]", "[cos]cos(π − x) = −cos x[/cos] et [sin]sin(π − x) = sin x[/sin]", "[cos]cos(π + x) = −cos x[/cos] et [sin]sin(π + x) = −sin x[/sin]", "[cos]cos({{π/2}} − x)[/cos] = [sin]sin x[/sin] et [sin]sin({{π/2}} − x)[/sin] = [cos]cos x[/cos]", "[cos]cos({{π/2}} + x)[/cos] = −[sin]sin x[/sin] et [sin]sin({{π/2}} + x)[/sin] = [cos]cos x[/cos]"] },
          { t: "expl", x: "Méthode : place un petit angle x positif sur le cercle, puis le point de l'angle demandé, et compare leurs coordonnées. Exemple : [cos]cos {{5π/6}}[/cos] = [cos]cos(π − {{π/6}})[/cos] = −{{√3/2}}." },
        ],
      ],
      minitest: [
        { id: "ce1", type: "calcul", niveau: "revision", gen: () => {
          const base = pick(T12.slice(1)), k = pick([-1, 0, 0, 1]), n = base + 24 * k, fn = pick(["cos", "sin"]);
          const v = exact(fn === "cos" ? Math.cos((n * PI) / 12) : Math.sin((n * PI) / 12)), A = ang(n, 12), B = ang(base, 12);
          const red = k ? `${A.dis} = ${B.dis} ${k > 0 ? "+" : "−"} 2π, donc [${fn}]${fn}(${A.dis}) = ${fn}(${B.dis})[/${fn}] (période 2π). ` : "";
          return { enonce: `Donne la valeur exacte de [${fn}]${fn}(${A.dis})[/${fn}].`, reponse: v.rep, explication: `${red}Le point associé à ${B.dis} a pour ${fn === "cos" ? "abscisse" : "ordonnée"} ${v.dis}.` };
        } },
        { id: "ce2", type: "placer", niveau: "revision", gen: () => {
          const i = R(1, 15), k = pick([-1, 1]), n = T12[i] + 24 * k, A = ang(n, 12), B = ang(T12[i], 12);
          return { enonce: `Place sur le cercle le point associé à l'angle ${A.dis}.`, correct: i, explication: `${A.dis} = ${B.dis} ${k > 0 ? "+" : "−"} 2π : on fait un tour complet de plus ${k > 0 ? "" : "en sens inverse "}et on retombe sur le point de ${B.dis}.` };
        } },
        { id: "ce3", type: "qcm", niveau: "revision", gen: () => {
          const [e, f] = pick(ASSOC), c = ASSOC_OPT.findIndex(([, g]) => same(f, g));
          return { enonce: `Simplifie ${e}.`, options: ASSOC_OPT.map((o) => o[0]), correct: c, explication: `Dessine x (petit angle positif) et l'angle demandé sur le cercle, puis compare : ${e} = ${ASSOC_OPT[c][0]}.`, pourquoi: Object.fromEntries(ASSOC_OPT.map((o, k) => [k, "Vérifie avec x = {{π/6}} : les deux membres ne donnent pas la même valeur."]).filter(([k]) => +k !== c)) };
        } },
      ],
    },
    {
      id: "addition",
      titre: "Formules d'addition et de duplication",
      cartes: [
        [
          { t: "def", x: "[r]Formules d'addition[/r] : pour tous réels a et b," },
          { t: "cases", items: ["[cos]cos(a + b) = cos a cos b − sin a sin b[/cos]", "[cos]cos(a − b) = cos a cos b + sin a sin b[/cos]", "[sin]sin(a + b) = sin a cos b + cos a sin b[/sin]", "[sin]sin(a − b) = sin a cos b − cos a sin b[/sin]"] },
          { t: "expl", x: "Il suffit d'en retenir une, par exemple cos(a − b) : on obtient cos(a + b) en remplaçant b par −b, puis les formules du sinus avec sin x = cos({{π/2}} − x)." },
          { t: "formule", x: "[cos]cos {{π/12}}[/cos] = cos({{π/3}} − {{π/4}}) = {{1/2}} × {{√2/2}} + {{√3/2}} × {{√2/2}} = {{√2 + √6/4}}" },
          { t: "def", x: "Quand tout est défini : [tan]tan(a + b) = {{tan a + tan b|1 − tan a tan b}}[/tan] et [tan]tan(a − b) = {{tan a − tan b|1 + tan a tan b}}[/tan]." },
        ],
        [
          { t: "def", x: "[r]Duplication[/r] (on prend b = a) :" },
          { t: "cases", items: ["[sin]sin 2a = 2 sin a cos a[/sin]", "[cos]cos 2a = cos^{2} a − sin^{2} a[/cos]", "[cos]cos 2a = 2 cos^{2} a − 1[/cos]", "[cos]cos 2a = 1 − 2 sin^{2} a[/cos]", "[tan]tan 2a = {{2 tan a|1 − tan^{2} a}}[/tan]"] },
          { t: "def", x: "[r]Linéarisation des carrés[/r] : [cos]cos^{2} a = {{1 + cos 2a/2}}[/cos] et [sin]sin^{2} a = {{1 − cos 2a/2}}[/sin]." },
          { t: "expl", x: "Ces formules transforment un carré en expression sans carré : indispensable pour calculer une primitive de cos^{2} ou sin^{2}." },
          { t: "formule", x: "[cos]cos^{2} {{π/8}}[/cos] = {{1 + cos {{π/4}}|2}} = {{2 + √2/4}}, donc [cos]cos {{π/8}} = {{√(2 + √2)|2}}[/cos] (car cos {{π/8}} > 0)" },
        ],
      ],
      minitest: [
        { id: "ad1", type: "calcul", niveau: "revision", gen: () => {
          const q = R(3, 7), p = R(1, q - 1), useCos = Math.random() < 0.5;
          const num = useCos ? 2 * p * p - q * q : q * q - 2 * p * p, ans = frac(num, q * q);
          return { enonce: `On sait que ${useCos ? "[cos]cos a" : "[sin]sin a"} = {{${p}/${q}}}${useCos ? "[/cos]" : "[/sin]"}. Calcule [cos]cos 2a[/cos].`, reponse: ans, explication: useCos ? `cos 2a = 2 cos^{2} a − 1 = 2 × {{${p * p}/${q * q}}} − 1 = ${dfrac(num, q * q)}.` : `cos 2a = 1 − 2 sin^{2} a = 1 − 2 × {{${p * p}/${q * q}}} = ${dfrac(num, q * q)}.` };
        } },
        { id: "ad2", type: "qcm", niveau: "revision", variants: [
          { enonce: "[sin]sin(a − b)[/sin] est égal à :", options: ["sin a cos b − cos a sin b", "sin a cos b + cos a sin b", "sin a sin b − cos a cos b", "cos a cos b + sin a sin b"], correct: 0, explication: "On remplace b par −b dans sin(a + b) = sin a cos b + cos a sin b, avec cos(−b) = cos b et sin(−b) = −sin b.", pourquoi: { 1: "C'est sin(a + b).", 3: "C'est cos(a − b)." } },
          { enonce: "Quelles expressions sont égales à [cos]cos 2a[/cos] ? (plusieurs réponses)", options: ["2 cos^{2} a − 1", "1 − 2 sin^{2} a", "2 sin a cos a", "cos^{2} a + sin^{2} a"], correct: [0, 1], explication: "cos 2a = cos^{2} a − sin^{2} a, puis on remplace sin^{2} a par 1 − cos^{2} a ou cos^{2} a par 1 − sin^{2} a.", pourquoi: { 2: "C'est sin 2a.", 3: "Cette somme vaut toujours 1." } },
          { enonce: "[cos]cos(a + b)[/cos] est égal à :", options: ["cos a cos b − sin a sin b", "cos a cos b + sin a sin b", "cos a + cos b", "sin a cos b + cos a sin b"], correct: 0, explication: "Formule d'addition : le signe est **moins** pour cos(a + b).", pourquoi: { 1: "C'est cos(a − b) : attention au signe.", 2: "Le cosinus n'est pas additif : cos({{π/2}} + {{π/2}}) = −1 ≠ 0." } },
        ] },
        { id: "ad3", type: "calcul", niveau: "revision", variants: [
          { enonce: "Calcule la valeur exacte de [cos]cos {{π/12}}[/cos] (indice : {{π/12}} = {{π/3}} − {{π/4}}).", reponse: "(√6+√2)/4", explication: "cos({{π/3}} − {{π/4}}) = {{1/2}} × {{√2/2}} + {{√3/2}} × {{√2/2}} = {{√2 + √6/4}}." },
          { enonce: "Calcule la valeur exacte de [sin]sin {{π/12}}[/sin] (indice : {{π/12}} = {{π/3}} − {{π/4}}).", reponse: "(√6-√2)/4", explication: "sin({{π/3}} − {{π/4}}) = {{√3/2}} × {{√2/2}} − {{1/2}} × {{√2/2}} = {{√6 − √2/4}}." },
          { enonce: "Calcule la valeur exacte de [cos]cos {{5π/12}}[/cos] (indice : {{5π/12}} = {{π/4}} + {{π/6}}).", reponse: "(√6-√2)/4", explication: "cos({{π/4}} + {{π/6}}) = {{√2/2}} × {{√3/2}} − {{√2/2}} × {{1/2}} = {{√6 − √2/4}}." },
          { enonce: "Calcule la valeur exacte de [sin]sin {{7π/12}}[/sin] (indice : {{7π/12}} = {{π/3}} + {{π/4}}).", reponse: "(√6+√2)/4", explication: "sin({{π/3}} + {{π/4}}) = {{√3/2}} × {{√2/2}} + {{1/2}} × {{√2/2}} = {{√6 + √2/4}}." },
        ] },
      ],
    },
    {
      id: "transformations",
      titre: "Transformations : produits, sommes, a cos x + b sin x",
      cartes: [
        [
          { t: "def", x: "[r]Produit en somme[/r] (on ajoute ou on soustrait deux formules d'addition) :" },
          { t: "cases", items: ["[cos]cos a cos b[/cos] = {{1/2}} [cos(a − b) + cos(a + b)]", "[sin]sin a sin b[/sin] = {{1/2}} [cos(a − b) − cos(a + b)]", "[sin]sin a cos b[/sin] = {{1/2}} [sin(a + b) + sin(a − b)]"] },
          { t: "expl", x: "Transformer un produit en somme s'appelle **linéariser**. C'est ce qu'on fait avant de chercher une primitive : cos(3x) cos(x) = {{1/2}} [cos(2x) + cos(4x)]." },
          { t: "def", x: "[r]Somme en produit[/r] (à savoir retrouver en posant p = a + b et q = a − b) :" },
          { t: "cases", items: ["cos p + cos q = 2 cos({{p + q/2}}) cos({{p − q/2}})", "cos p − cos q = −2 sin({{p + q/2}}) sin({{p − q/2}})", "sin p + sin q = 2 sin({{p + q/2}}) cos({{p − q/2}})", "sin p − sin q = 2 cos({{p + q/2}}) sin({{p − q/2}})"] },
        ],
        [
          { t: "def", x: "[r]Forme R cos(x − φ)[/r] : si (a ; b) ≠ (0 ; 0), on pose R = √(a^{2} + b^{2}). Il existe un angle [v]φ[/v] tel que [cos]cos φ = {{a/R}}[/cos] et [sin]sin φ = {{b/R}}[/sin], et alors pour tout x : a cos x + b sin x = R cos(x − φ)." },
          { t: "figure", svg: FIG_RPHI, legende: "φ est l'angle polaire du point (a ; b), et R sa distance à l'origine." },
          { t: "expl", x: "Preuve : R cos(x − φ) = R(cos x cos φ + sin x sin φ) = a cos x + b sin x." },
          { t: "formule", x: "cos x + √3 sin x = 2 cos(x − {{π/3}}) car R = 2, cos φ = {{1/2}}, sin φ = {{√3/2}}" },
          { t: "expl", x: "Conséquence : a cos x + b sin x varie entre −R et R. En physique, la somme de deux oscillations de même pulsation est encore une oscillation, d'amplitude R." },
        ],
      ],
      minitest: [
        { id: "tr1", type: "calcul", niveau: "revision", gen: () => {
          let a, b; do { a = R(-5, 5); b = R(-5, 5); } while (!a || !b);
          const s = a * a + b * b, rs = rootStr(s), bs = b < 0 ? `− ${Math.abs(b) === 1 ? "" : Math.abs(b) + " "}sin x` : `+ ${b === 1 ? "" : b + " "}sin x`, as = a === 1 ? "" : a === -1 ? "−" : `${a < 0 ? "−" : ""}${Math.abs(a)} `;
          return { enonce: `Quelle est la valeur maximale de f(x) = ${as}cos x ${bs} sur ℝ ? (valeur exacte)`, reponse: rs, explication: `f(x) = R cos(x − φ) avec R = √(${a * a} + ${b * b}) = √${s}${rs !== "√" + s ? " = " + rs : ""}. Le maximum de cos vaut 1, donc max f = ${rs}.` };
        } },
        { id: "tr2", type: "qcm", niveau: "revision", variants: [
          { enonce: "[cos]cos a cos b[/cos] est égal à :", options: ["{{1/2}} [cos(a − b) + cos(a + b)]", "{{1/2}} [cos(a − b) − cos(a + b)]", "cos(ab)", "{{1/2}} [sin(a + b) + sin(a − b)]"], correct: 0, explication: "On additionne cos(a + b) et cos(a − b) : la somme vaut 2 cos a cos b.", pourquoi: { 1: "C'est sin a sin b.", 2: "cos ne transforme pas un produit d'angles en produit de cosinus." } },
          { enonce: "[sin]sin p + sin q[/sin] est égal à :", options: ["2 sin({{p + q/2}}) cos({{p − q/2}})", "2 cos({{p + q/2}}) sin({{p − q/2}})", "sin(p + q)", "2 sin({{p + q/2}}) sin({{p − q/2}})"], correct: 0, explication: "Avec a = {{p + q/2}} et b = {{p − q/2}} : sin(a + b) + sin(a − b) = 2 sin a cos b.", pourquoi: { 1: "C'est sin p − sin q.", 2: "Le sinus n'est pas additif." } },
        ] },
        { id: "tr3", type: "qcm", niveau: "revision", gen: () => {
          const c = pick(RPHI), good = shiftStr(c.R, c.phi);
          const fGood = (x) => c.a * Math.cos(x) + c.b * Math.sin(x);
          const Rn = c.R === "2" ? 2 : Math.SQRT2;
          const pool = [
            { s: shiftStr(c.R, -c.phi), f: (x) => Rn * Math.cos(x + (c.phi * PI) / 12), w: "Le signe de φ est inversé : on écrit cos(x − φ) avec φ l'angle du point (a ; b)." },
            { s: shiftStr(c.R, 6 - c.phi), f: (x) => Rn * Math.cos(x - ((6 - c.phi) * PI) / 12), w: "Tu as échangé les rôles de a et b : cos φ = {{a/R}}, sin φ = {{b/R}}." },
            { s: shiftStr("1", c.phi), f: (x) => Math.cos(x - (c.phi * PI) / 12), w: "Il manque le facteur R = √(a^{2} + b^{2})." },
            { s: shiftStr(c.R === "2" ? "4" : "2", c.phi), f: (x) => (c.R === "2" ? 4 : 2) * Math.cos(x - (c.phi * PI) / 12), w: "R = √(a^{2} + b^{2}) : n'oublie pas la racine." },
          ].filter((o) => o.s !== good && !same(o.f, fGood));
          const opts = [good, ...pool.slice(0, 3).map((o) => o.s)];
          const pq = {}; pool.slice(0, 3).forEach((o, k) => (pq[k + 1] = o.w));
          return { enonce: `Écris ${c.t} sous la forme R cos(x − φ).`, options: opts, correct: 0, explication: `R = ${c.R} ; cos φ = {{a/R}} et sin φ = {{b/R}} donnent φ = ${ang(c.phi, 12).dis}.`, pourquoi: pq };
        } },
      ],
    },
    {
      id: "equations",
      titre: "Équations trigonométriques",
      cartes: [
        [
          { t: "def", x: "[r]x ≡ y [2π][/r] (« x congru à y modulo 2π ») signifie que x − y est un multiple entier de 2π : il existe k ∈ ℤ tel que x = y + 2kπ." },
          { t: "def", x: "Pour tous réels x et a :" },
          { t: "cases", items: ["[cos]cos x = cos a[/cos] ⟺ x ≡ a [2π] ou x ≡ −a [2π]", "[sin]sin x = sin a[/sin] ⟺ x ≡ a [2π] ou x ≡ π − a [2π]", "[tan]tan x = tan a[/tan] ⟺ x ≡ a [π] (x et a différents de {{π/2}} modulo π)"] },
          { t: "figure", svg: FIG_EQ, legende: "À gauche : deux points de même abscisse ({{π/3}} et −{{π/3}}). À droite : deux points de même ordonnée ({{π/6}} et {{5π/6}} = π − {{π/6}})." },
          { t: "expl", x: "Méthode : 1) écrire le second membre comme cos a (ou sin a) avec un angle remarquable ; 2) appliquer la règle ; 3) si on demande les solutions dans un intervalle, chercher les valeurs de k qui conviennent." },
        ],
        [
          { t: "formule", x: "[cos]cos x = {{1/2}}[/cos] ⟺ x = {{π/3}} + 2kπ ou x = −{{π/3}} + 2kπ (k ∈ ℤ)" },
          { t: "expl", x: "Cas particuliers à connaître : sin x = 0 ⟺ x = kπ ; cos x = 0 ⟺ x = {{π/2}} + kπ ; cos x = 1 ⟺ x = 2kπ ; sin x = 1 ⟺ x = {{π/2}} + 2kπ." },
          { t: "expl", x: "Avec un angle multiplié, comme cos 2x = cos a : on résout d'abord pour 2x, puis on divise **tout** par 2, y compris le 2kπ. On obtient x ≡ ±{{a/2}} [π] : il y a alors **4** solutions dans [0 ; 2π[ au lieu de 2." },
          { t: "expl", x: "Une équation du type a cos x + b sin x = c se ramène à R cos(x − φ) = c. Une équation polynomiale en cos x (comme 2cos^{2} x − cos x − 1 = 0) se résout en posant X = cos x." },
        ],
      ],
      minitest: [
        { id: "eq1", type: "calcul", niveau: "revision", gen: () => {
          const k = R(1, 4), fn = pick(["cos", "sin"]);
          const a = fn === "cos" ? pick([0, 2, 3, 4, 8, 9, 10]) : pick([2, 3, 4, 6, -2, -3, -4]); // angle en douzièmes de π
          const c = exact(fn === "cos" ? Math.cos((a * PI) / 12) : Math.sin((a * PI) / 12));
          const r1s = mod(a, 24), r2s = fn === "cos" ? mod(-a, 24) : mod(12 - a, 24);
          let cnt = 0; for (let m = 0; m < 24 * k; m++) if (mod(m, 24) === r1s || mod(m, 24) === r2s) cnt++;
          const kx = k === 1 ? "x" : `${k}x`;
          return { enonce: `Combien l'équation [${fn}]${fn}(${kx}) = ${c.dis}[/${fn}] a-t-elle de solutions dans [0 ; 2π[ ?`, reponse: `${cnt}`, explication: `${k === 1 ? "x parcourt" : "Quand x parcourt [0 ; 2π[, " + kx + " parcourt"} [0 ; ${k === 1 ? "2" : 2 * k}π[, soit ${k} tour${k > 1 ? "s" : ""} de cercle. ${r1s === r2s ? "Ici un seul point du cercle convient" : "À chaque tour, deux points du cercle conviennent"}, d'où ${cnt} solution${cnt > 1 ? "s" : ""}.` };
        } },
        { id: "eq2", type: "qcm", niveau: "revision", gen: () => {
          const fn = pick(["cos", "sin"]);
          const a = fn === "cos" ? pick([2, 3, 4, 8, 9, 10]) : pick([2, 3, 4, -2, -3, -4]);
          const c = exact(fn === "cos" ? Math.cos((a * PI) / 12) : Math.sin((a * PI) / 12)), A = ang(a, 12).dis, mA = ang(-a, 12).dis, pA = ang(12 - a, 12).dis;
          const S = (u, v, p = "2kπ") => v ? `x = ${u} + ${p} ou x = ${v} + ${p}` : `x = ${u} + ${p}`;
          const opts = fn === "cos" ? [S(A, mA), S(A, pA), S(A, mA, "kπ"), S(A)] : [S(A, pA), S(A, mA), S(A, null, "kπ"), S(A)];
          return { enonce: `Les solutions réelles de [${fn}]${fn} x = ${c.dis}[/${fn}] sont (k ∈ ℤ) :`, options: opts, correct: 0, explication: fn === "cos" ? `cos x = cos(${A}) ⟺ x ≡ ${A} [2π] ou x ≡ ${mA} [2π] (même abscisse).` : `sin x = sin(${A}) ⟺ x ≡ ${A} [2π] ou x ≡ π − (${A}) = ${pA} [2π] (même ordonnée).`, pourquoi: { 1: fn === "cos" ? "π − a correspond au sinus, pas au cosinus." : "−a correspond au cosinus, pas au sinus.", 2: "La période est 2π, pas π.", 3: "Il manque la deuxième famille de solutions." } };
        } },
        { id: "eq3", type: "vf", niveau: "revision", variants: [
          { enonce: "[tan]tan x = tan a[/tan] ⟺ x ≡ a [2π].", reponse: false, explication: "tan est π-périodique : tan x = tan a ⟺ x ≡ a [π]. Par exemple tan(a + π) = tan a." },
          { enonce: "[sin]sin x = sin a[/sin] ⟺ x ≡ a [2π] ou x ≡ π − a [2π].", reponse: true, explication: "Deux points du cercle ont la même ordonnée : celui de a et son symétrique par rapport à l'axe vertical, π − a." },
          { enonce: "[cos]cos x = cos a[/cos] ⟺ x ≡ a [2π].", reponse: false, explication: "Il manque x ≡ −a [2π] : cos(−a) = cos a." },
        ] },
      ],
    },
    {
      id: "inequations",
      titre: "Inéquations trigonométriques",
      cartes: [
        [
          { t: "expl", x: "Méthode : on trace sur le cercle la droite verticale x = c (pour cos) ou horizontale y = c (pour sin). Les points solutions forment un **arc** ; on lit les angles des extrémités." },
          { t: "figure", svg: FIG_INEQ, legende: "cos x ≥ {{1/2}} : arc à droite de la droite verticale d'abscisse {{1/2}}." },
          { t: "formule", x: "Dans ]−π ; π] : [cos]cos x ≥ {{1/2}}[/cos] ⟺ −{{π/3}} ≤ x ≤ {{π/3}}" },
          { t: "expl", x: "Sur ℝ, on ajoute la période : cos x ≥ {{1/2}} ⟺ il existe k ∈ ℤ tel que −{{π/3}} + 2kπ ≤ x ≤ {{π/3}} + 2kπ." },
          { t: "expl", x: "Choisis l'intervalle de travail pour que l'arc ne soit pas coupé en deux. Dans [0 ; 2π[, la même solution s'écrit [0 ; {{π/3}}] ∪ [{{5π/3}} ; 2π[." },
          { t: "formule", x: "Dans [0 ; 2π[ : [sin]sin x > {{1/2}}[/sin] ⟺ {{π/6}} < x < {{5π/6}}" },
        ],
      ],
      minitest: [
        { id: "in1", type: "qcm", niveau: "revision", gen: () => {
          const a = pick([2, 3, 4]), A = ang(a, 12).dis, form = R(0, 3);
          const cv = exact(Math.cos((a * PI) / 12)).dis, sv = exact(Math.sin((a * PI) / 12)).dis;
          const sets = [`[${ang(-a, 12).dis} ; ${A}]`, `[${A} ; ${ang(24 - a, 12).dis}]`, `[${A} ; ${ang(12 - a, 12).dis}]`, `[0 ; ${A}] ∪ [${ang(12 - a, 12).dis} ; 2π[`];
          const q = [`[cos]cos x ≥ ${cv}[/cos] dans ]−π ; π]`, `[cos]cos x ≤ ${cv}[/cos] dans [0 ; 2π[`, `[sin]sin x ≥ ${sv}[/sin] dans [0 ; 2π[`, `[sin]sin x ≤ ${sv}[/sin] dans [0 ; 2π[`][form];
          const ex = ["arc à droite de la verticale", "arc à gauche de la verticale", "arc au-dessus de l'horizontale", "arc au-dessous de l'horizontale (il passe par 0)"][form];
          const pq = {}; [0, 1, 2, 3].filter((k) => k !== form).forEach((k) => (pq[k] = "Dessine le cercle : cet ensemble correspond à une autre inéquation."));
          return { enonce: `Résous ${q}.`, options: sets, correct: form, explication: `Les extrémités sont les points d'angle ${A} et son associé ; la solution est l'${ex} : ${sets[form]}.`, pourquoi: pq };
        } },
        { id: "in2", type: "vf", niveau: "revision", variants: [
          { enonce: "Dans [0 ; 2π[, [cos]cos x ≥ {{1/2}}[/cos] ⟺ x ∈ [0 ; {{π/3}}].", reponse: false, explication: "Il manque l'arc [{{5π/3}} ; 2π[ : par exemple cos({{11π/6}}) = {{√3/2}} ≥ {{1/2}}." },
          { enonce: "Dans [0 ; 2π[, [sin]sin x < 0[/sin] ⟺ x ∈ ]π ; 2π[.", reponse: true, explication: "Le sinus est négatif strictement sur la moitié basse du cercle, entre π et 2π exclus." },
          { enonce: "Dans [0 ; 2π[, [sin]sin x ≥ {{√2/2}}[/sin] ⟺ x ∈ [{{π/4}} ; {{3π/4}}].", reponse: true, explication: "Arc au-dessus de la droite y = {{√2/2}}, entre {{π/4}} et π − {{π/4}} = {{3π/4}}." },
        ] },
      ],
    },
    {
      id: "fonctions",
      titre: "Les fonctions cos, sin et tan",
      cartes: [
        [
          { t: "def", x: "[cos]cos[/cos] et [sin]sin[/sin] sont définies sur ℝ, à valeurs dans [−1 ; 1], et **2π-périodiques**. [cos]cos[/cos] est **paire**, [sin]sin[/sin] est **impaire**." },
          { t: "figure", svg: FIG_COSSIN, legende: "[cos]cos[/cos] en bleu, [sin]sin[/sin] en orange : la courbe de sin est celle de cos décalée de {{π/2}} vers la droite." },
          { t: "cases", items: ["[cos]cos′ = −sin[/cos]", "[sin]sin′ = cos[/sin]", "cos est décroissante sur [0 ; π]", "sin est croissante sur [−{{π/2}} ; {{π/2}}]"] },
          { t: "expl", x: "Période d'une oscillation : t ↦ cos(ωt + φ) est de période {{2π/ω}} (ω > 0). Exemple : cos(3t) a pour période {{2π/3}}." },
        ],
        [
          { t: "def", x: "[tan]tan x = {{sin x/cos x}}[/tan], définie pour x ≠ {{π/2}} + kπ. Elle est **impaire** et **π-périodique**, strictement croissante sur ]−{{π/2}} ; {{π/2}}[, avec [tan]tan′ = 1 + tan^{2} = {{1/cos^{2}}}[/tan]." },
          { t: "figure", svg: FIG_TAN, legende: "[tan]tan[/tan] : asymptotes verticales en {{π/2}} + kπ (pointillés violets)." },
          { t: "def", x: "Inégalité à connaître : pour tout réel x, [r]|sin x| ≤ |x|[/r]." },
          { t: "expl", x: "Limite classique : {{sin x/x}} → 1 quand x → 0. C'est le taux d'accroissement de sin en 0, qui tend vers sin′(0) = cos 0 = 1." },
          { t: "expl", x: "Attention : tan est croissante sur **chaque** intervalle ]−{{π/2}} + kπ ; {{π/2}} + kπ[, mais pas sur leur réunion (tan 0 = 0 > tan {{3π/4}} = −1)." },
        ],
      ],
      minitest: [
        { id: "fo1", type: "calcul", niveau: "revision", gen: () => {
          const w = R(2, 9), fn = pick(["cos", "sin", "tan"]), phi = pick(["", " + 1", " − {{π/4}}"]);
          const P = fn === "tan" ? ang(1, w) : ang(2, w);
          return { enonce: `Quelle est la plus petite période strictement positive de t ↦ [${fn}]${fn}(${w}t${phi})[/${fn}] ?`, reponse: P.rep, explication: `${fn} est ${fn === "tan" ? "π" : "2π"}-périodique, donc t ↦ ${fn}(${w}t + …) a pour période {{${fn === "tan" ? "π" : "2π"}/${w}}}${fn !== "tan" && w % 2 === 0 ? " = " + P.dis : ""}. Le déphasage ne change pas la période.` };
        } },
        { id: "fo2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelles expressions sont égales à [tan]tan′(x)[/tan] ? (plusieurs réponses)", options: ["1 + tan^{2} x", "{{1/cos^{2} x}}", "{{1/sin^{2} x}}", "−{{1/cos^{2} x}}"], correct: [0, 1], explication: "Dérivée d'un quotient : {{cos^{2} x + sin^{2} x|cos^{2} x}} = 1 + tan^{2} x = {{1/cos^{2} x}}.", pourquoi: { 2: "C'est l'opposé de la dérivée de {{cos x/sin x}}.", 3: "tan est croissante : sa dérivée est positive." } },
          { enonce: "Quelles fonctions sont impaires ? (plusieurs réponses)", options: ["sin", "tan", "cos", "x ↦ cos x + sin x"], correct: [0, 1], explication: "sin(−x) = −sin x ; tan(−x) = {{−sin x/cos x}} = −tan x. cos est paire.", pourquoi: { 2: "cos(−x) = cos x : cos est paire.", 3: "En x = 0 elle vaut 1 ≠ 0 : une fonction impaire définie en 0 s'y annule." } },
        ] },
        { id: "fo3", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour tout réel x, |sin x| ≤ |x|.", reponse: true, explication: "C'est l'inégalité du cours : elle se démontre en étudiant x ↦ x − sin x sur [0 ; +∞[ (dérivée 1 − cos x ≥ 0), puis par imparité." },
          { enonce: "[cos]cos[/cos] est π-périodique.", reponse: false, explication: "cos(x + π) = −cos x : la plus petite période est 2π." },
          { enonce: "[tan]tan[/tan] est strictement croissante sur ]−{{π/2}} ; {{π/2}}[.", reponse: true, explication: "tan′ = 1 + tan^{2} > 0 sur cet intervalle." },
        ] },
      ],
    },
    {
      id: "reciproques",
      titre: "arccos, arcsin, arctan",
      cartes: [
        [
          { t: "def", x: "[sin]sin[/sin] est une bijection de [−{{π/2}} ; {{π/2}}] sur [−1 ; 1]. Pour y ∈ [−1 ; 1], [v]arcsin y[/v] est l'**unique** angle x ∈ [−{{π/2}} ; {{π/2}}] tel que sin x = y." },
          { t: "def", x: "[cos]cos[/cos] est une bijection de [0 ; π] sur [−1 ; 1]. Pour y ∈ [−1 ; 1], [v]arccos y[/v] est l'unique x ∈ [0 ; π] tel que cos x = y." },
          { t: "def", x: "[tan]tan[/tan] est une bijection de ]−{{π/2}} ; {{π/2}}[ sur ℝ. Pour tout réel y, [v]arctan y[/v] est l'unique x ∈ ]−{{π/2}} ; {{π/2}}[ tel que tan x = y." },
          { t: "cases", items: ["arcsin {{1/2}} = {{π/6}}", "arcsin(−{{√2/2}}) = −{{π/4}}", "arccos {{1/2}} = {{π/3}}", "arccos(−{{1/2}}) = {{2π/3}}", "arctan 1 = {{π/4}}", "arctan(−√3) = −{{π/3}}"] },
        ],
        [
          { t: "figure", svg: FIG_ATAN, legende: "arctan : croissante, impaire, asymptotes horizontales y = ±{{π/2}}." },
          { t: "expl", x: "Toujours vrai : sin(arcsin y) = y pour y ∈ [−1 ; 1], et tan(arctan y) = y pour tout réel y." },
          { t: "expl", x: "Piège : arcsin(sin x) = x **seulement** si x ∈ [−{{π/2}} ; {{π/2}}]. Exemple : arcsin(sin {{5π/6}}) = arcsin {{1/2}} = {{π/6}}." },
          { t: "expl", x: "Pour y ∈ [−1 ; 1] : cos(arcsin y) = √(1 − y^{2}), car arcsin y ∈ [−{{π/2}} ; {{π/2}}] où le cosinus est positif." },
          { t: "expl", x: "Leur étude complète (dérivées, graphes, arccos y + arcsin y = {{π/2}}) se fait dans le chapitre « Fonctions usuelles »." },
        ],
      ],
      minitest: [
        { id: "re1", type: "calcul", niveau: "revision", gen: () => {
          const fn = pick(["arcsin", "arccos", "arctan"]);
          const n = fn === "arcsin" ? pick([-6, -4, -3, -2, 0, 2, 3, 4, 6]) : fn === "arccos" ? pick([0, 2, 3, 4, 6, 8, 9, 10, 12]) : pick([-4, -3, -2, 0, 2, 3, 4]);
          const t = n * PI / 12, y = exact(fn === "arcsin" ? Math.sin(t) : fn === "arccos" ? Math.cos(t) : Math.tan(t)), A = ang(n, 12);
          const rng = { arcsin: "[−{{π/2}} ; {{π/2}}]", arccos: "[0 ; π]", arctan: "]−{{π/2}} ; {{π/2}}[" }[fn], base = fn.slice(3);
          return { enonce: `Calcule ${fn}(${y.dis}).`, reponse: A.rep, explication: `On cherche l'angle x ∈ ${rng} tel que ${base} x = ${y.dis} : c'est x = ${A.dis}.` };
        } },
        { id: "re2", type: "calcul", niveau: "revision", gen: () => {
          const fn = pick(["arcsin", "arccos"]), n = fn === "arcsin" ? pick([8, 9, 10, 14, 16, 20, -8, -10, 22]) : pick([14, 15, 16, 20, 22, -2, -4, -8]);
          const r = fn === "arcsin" ? asinSin(n, 12) : acosCos(n, 12), A = ang(n, 12), B = ang(r, 12);
          return { enonce: `Calcule ${fn}(${fn.slice(3)}(${A.dis})).`, reponse: B.rep, explication: `${A.dis} n'est pas dans ${fn === "arcsin" ? "[−{{π/2}} ; {{π/2}}]" : "[0 ; π]"}. On cherche l'angle de cet intervalle qui a le même ${fn === "arcsin" ? "sinus" : "cosinus"} : ${B.dis}.` };
        } },
        { id: "re3", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour tout réel x, arcsin(sin x) = x.", reponse: false, explication: "Vrai seulement si x ∈ [−{{π/2}} ; {{π/2}}]. Par exemple arcsin(sin π) = arcsin 0 = 0 ≠ π." },
          { enonce: "Pour tout réel y, tan(arctan y) = y.", reponse: true, explication: "arctan y est par définition un angle dont la tangente vaut y." },
          { enonce: "arccos(−{{1/2}}) = −{{π/3}}.", reponse: false, explication: "arccos prend ses valeurs dans [0 ; π] : arccos(−{{1/2}}) = {{2π/3}}." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Équation du second degré en cos x",
      enonce: [{ t: "texte", x: "Résous dans [0 ; 2π[ l'équation 2cos^{2} x − cos x − 1 = 0." }],
      corrige: [
        { t: "expl", x: "On pose X = cos x : 2X^{2} − X − 1 = 0. Discriminant Δ = 1 + 8 = 9, racines X = {{1 + 3/4}} = 1 et X = {{1 − 3/4}} = −{{1/2}}." },
        { t: "expl", x: "cos x = 1 dans [0 ; 2π[ donne x = 0. cos x = −{{1/2}} = cos {{2π/3}} donne x = {{2π/3}} ou x = −{{2π/3}} + 2π = {{4π/3}}." },
        { t: "figure", svg: FIG_EXO1, legende: "Les trois solutions sur le cercle." },
        { t: "formule", x: "S = { 0 ; {{2π/3}} ; {{4π/3}} }" },
        { t: "texte", x: "Vérification avec x = {{2π/3}} : 2 × {{1/4}} + {{1/2}} − 1 = 0." },
      ],
    },
    {
      titre: "Exercice 2 — Équation a cos x + b sin x = c",
      enonce: [{ t: "texte", x: "Résous dans ℝ l'équation cos x + √3 sin x = √2." }],
      corrige: [
        { t: "expl", x: "R = √(1 + 3) = 2, cos φ = {{1/2}} et sin φ = {{√3/2}}, donc φ = {{π/3}} : cos x + √3 sin x = 2 cos(x − {{π/3}})." },
        { t: "expl", x: "L'équation devient cos(x − {{π/3}}) = {{√2/2}} = cos {{π/4}}, donc x − {{π/3}} ≡ {{π/4}} [2π] ou x − {{π/3}} ≡ −{{π/4}} [2π]." },
        { t: "formule", x: "x = {{7π/12}} + 2kπ ou x = {{π/12}} + 2kπ (k ∈ ℤ)" },
        { t: "texte", x: "Vérification avec x = {{π/12}} : {{√6 + √2/4}} + √3 × {{√6 − √2/4}} = {{√6 + √2 + 3√2 − √6/4}} = √2." },
      ],
    },
    {
      titre: "Exercice 3 — Inéquation avec un produit",
      enonce: [{ t: "texte", x: "Résous dans [0 ; 2π[ l'inéquation sin 2x ≥ cos x." }],
      corrige: [
        { t: "expl", x: "sin 2x − cos x = 2 sin x cos x − cos x = cos x (2 sin x − 1). On étudie le signe de chaque facteur sur [0 ; 2π[." },
        { t: "expl", x: "cos x ≥ 0 sur [0 ; {{π/2}}] ∪ [{{3π/2}} ; 2π[. 2 sin x − 1 ≥ 0 ⟺ sin x ≥ {{1/2}} ⟺ x ∈ [{{π/6}} ; {{5π/6}}]." },
        { t: "expl", x: "Le produit est positif quand les deux facteurs ont le même signe : sur [{{π/6}} ; {{π/2}}] (les deux positifs) et sur [{{5π/6}} ; {{3π/2}}] (les deux négatifs)." },
        { t: "figure", svg: FIG_EXO3, legende: "Les deux arcs solutions, en vert." },
        { t: "formule", x: "S = [{{π/6}} ; {{π/2}}] ∪ [{{5π/6}} ; {{3π/2}}]" },
        { t: "texte", x: "Vérification avec x = π : sin 2π = 0 ≥ cos π = −1, et π est bien dans S." },
      ],
    },
    {
      titre: "Exercice 4 — Une formule avec arctan",
      enonce: [{ t: "texte", x: "Montre que arctan {{1/2}} + arctan {{1/3}} = {{π/4}}." }],
      corrige: [
        { t: "expl", x: "On pose a = arctan {{1/2}} et b = arctan {{1/3}}. Ce sont des angles de ]0 ; {{π/4}}[ car 0 < {{1/3}} < {{1/2}} < 1 = tan {{π/4}} et tan est croissante." },
        { t: "expl", x: "tan(a + b) = {{tan a + tan b|1 − tan a tan b}} = {{{{1/2}} + {{1/3}}|1 − {{1/6}}}} = {{5/6|5/6}} = 1." },
        { t: "expl", x: "Donc a + b ≡ {{π/4}} [π]. Or a + b ∈ ]0 ; {{π/2}}[, et le seul angle de cet intervalle de tangente 1 est {{π/4}}." },
        { t: "formule", x: "arctan {{1/2}} + arctan {{1/3}} = {{π/4}}" },
        { t: "texte", x: "Vérification numérique : 0,4636 + 0,3218 = 0,7854 ≈ {{π/4}}." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => {
      const [u, v, q] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
      const [p, r] = Math.random() < 0.5 ? [u, v] : [v, u];
      const quad = R(1, 4), sc = quad === 1 || quad === 4 ? 1 : -1, ss = quad <= 2 ? 1 : -1;
      const I = ["]0 ; {{π/2}}[", "]{{π/2}} ; π[", "]−π ; −{{π/2}}[", "]−{{π/2}} ; 0["][quad - 1];
      const givenSin = Math.random() < 0.5;
      const s = givenSin ? ss * p : ss * r, c = givenSin ? sc * r : sc * p, num = 2 * s * c;
      return { enonce: `On sait que ${givenSin ? `[sin]sin a = ${dfrac(s, q)}[/sin]` : `[cos]cos a = ${dfrac(c, q)}[/cos]`} et a ∈ ${I}. Calcule [sin]sin 2a[/sin].`, reponse: frac(num, q * q), explication: `${givenSin ? "cos" : "sin"}^{2} a = 1 − {{${p * p}/${q * q}}} = {{${r * r}/${q * q}}}. Dans ${I}, ${givenSin ? "le cosinus" : "le sinus"} est ${(givenSin ? sc : ss) > 0 ? "positif" : "négatif"} : ${givenSin ? `cos a = ${dfrac(c, q)}` : `sin a = ${dfrac(s, q)}`}. Alors sin 2a = 2 sin a cos a = ${dfrac(num, q * q)}.` };
    } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => {
      const k = R(2, 5), fn = pick(["cos", "sin"]);
      const a = fn === "cos" ? pick([0, 2, 3, 4, 8, 9, 10, 12]) : pick([2, 3, 4, 6, -2, -3, -4, -6]);
      const c = exact(fn === "cos" ? Math.cos((a * PI) / 12) : Math.sin((a * PI) / 12));
      const r1s = mod(a, 24), r2s = fn === "cos" ? mod(-a, 24) : mod(12 - a, 24);
      let cnt = 0; for (let m = 0; m <= 12 * k; m++) if (mod(m, 24) === r1s || mod(m, 24) === r2s) cnt++;
      return { enonce: `Combien l'équation [${fn}]${fn}(${k}x) = ${c.dis}[/${fn}] a-t-elle de solutions dans l'intervalle **fermé** [0 ; π] ?`, reponse: `${cnt}`, explication: `On pose t = ${k}x : t parcourt [0 ; ${k}π], soit ${k} demi-tours. On compte les t ≡ ${ang(a, 12).dis} ou t ≡ ${ang(fn === "cos" ? -a : 12 - a, 12).dis} [2π] dans [0 ; ${k}π], bornes comprises : on en trouve ${cnt}, et chacun donne un unique x = {{t/${k}}}.` };
    } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles égalités sont vraies pour tout réel x (là où tout est défini) ?", options: ["cos(x + π) = −cos x", "sin(x + {{π/2}}) = cos x", "tan(x + π) = tan x", "cos 2x = 2 cos x − 1", "sin(π − x) = −sin x"], correct: [0, 1, 2], explication: "Lis-les sur le cercle. tan est π-périodique.", pourquoi: { 3: "Il faut un carré : cos 2x = 2cos^{2} x − 1.", 4: "sin(π − x) = sin x (même ordonnée)." } },
      { enonce: "Quelles égalités sont vraies pour tout réel x ?", options: ["cos^{4} x − sin^{4} x = cos 2x", "sin x cos x = {{1/2}} sin 2x", "cos^{2} x = {{1 − cos 2x/2}}", "sin 3x = 3 sin x"], correct: [0, 1], explication: "cos^{4} − sin^{4} = (cos^{2} − sin^{2})(cos^{2} + sin^{2}) = cos 2x ; sin 2x = 2 sin x cos x.", pourquoi: { 2: "C'est la formule de sin^{2} x : pour cos^{2} x, c'est 1 **+** cos 2x.", 3: "Faux pour x = {{π/2}} : sin {{3π/2}} = −1 ≠ 3." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => {
      const fn = pick(["arcsin", "arccos", "arctan"]), q = pick([5, 7, 8, 9]);
      let p; do { p = R(-25, 25); } while (p % q === 0 || (fn === "arctan" && mod(2 * p, 2 * q) === q) || (q === 8 && mod(p, 8) === 4));
      const r = fn === "arcsin" ? asinSin(p, q) : fn === "arccos" ? acosCos(p, q) : atanTan(p, q), A = ang(p, q), B = ang(r, q);
      const I = { arcsin: "[−{{π/2}} ; {{π/2}}]", arccos: "[0 ; π]", arctan: "]−{{π/2}} ; {{π/2}}[" }[fn];
      return { enonce: `Calcule ${fn}(${fn.slice(3)}(${A.dis})).`, reponse: B.rep, explication: `On cherche l'angle de ${I} qui a le même ${{ sin: "sinus", cos: "cosinus", tan: "tangente" }[fn.slice(3)]} que ${A.dis}. ${fn === "arctan" ? "tan est π-périodique : on ajoute ou retranche des multiples de π" : fn === "arccos" ? "On ramène d'abord dans ]−π ; π] (période 2π), puis on utilise cos(−x) = cos x" : "On ramène d'abord dans ]−π ; π] (période 2π), puis on utilise sin(π − x) = sin x si besoin"} : on trouve ${B.dis}.` };
    } },
    { id: "f5", type: "qcm", niveau: "comprehension", gen: () => {
      const a = pick([2, 3, 4]), c = exact(Math.cos((a * PI) / 12)).dis, h = ang(a, 24).dis, H = ang(24 - a, 24).dis, A = ang(a, 12).dis, PA = ang(12 - a, 12).dis;
      return { enonce: `Résous dans [0 ; π] : [cos]cos 2x ≥ ${c}[/cos].`, options: [`[0 ; ${h}] ∪ [${H} ; π]`, `[0 ; ${h}]`, `[0 ; ${A}] ∪ [${PA} ; π]`, `[${h} ; ${H}]`], correct: 0, explication: `Avec t = 2x ∈ [0 ; 2π] : cos t ≥ cos(${A}) ⟺ t ∈ [0 ; ${A}] ∪ [2π − ${A} ; 2π]. On divise par 2 : x ∈ [0 ; ${h}] ∪ [${H} ; π].`, pourquoi: { 1: "t = 2x parcourt un tour complet : il y a un deuxième arc près de 2π.", 2: "Tu as oublié de diviser par 2 à la fin.", 3: "C'est l'ensemble où cos 2x ≤ " + c + "." } };
    } },
    { id: "f6", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Pour tout x ∈ [−1 ; 1], cos(arcsin x) = √(1 − x^{2}).", reponse: true, explication: "cos^{2}(arcsin x) = 1 − x^{2}, et arcsin x ∈ [−{{π/2}} ; {{π/2}}] où cos ≥ 0." },
      { enonce: "Pour tous réels x et y avec xy ≠ 1 : arctan x + arctan y = arctan({{x + y|1 − xy}}).", reponse: false, explication: "Les tangentes sont égales, mais les angles peuvent différer de π. Avec x = y = 2 : 2 arctan 2 ≈ 2,21 alors que arctan(−{{4/3}}) ≈ −0,93." },
      { enonce: "Pour tout x ∈ [−1 ; 1], arccos(−x) = π − arccos x.", reponse: true, explication: "Si θ = arccos x ∈ [0 ; π], alors π − θ ∈ [0 ; π] et cos(π − θ) = −x." },
    ] },
    { id: "f7", type: "calcul", niveau: "comprehension", gen: () => {
      let a, b; do { a = R(-4, 4); b = R(-4, 4); } while (!a || !b);
      const c = R(-5, 5), s = a * a + b * b, { k, m } = sqrtSimp(s), isMax = Math.random() < 0.5;
      const rs = rootStr(s), Rn = k * Math.sqrt(m);
      let rep; if (m === 1) rep = `${isMax ? c + k : c - k}`; else rep = `${c}${isMax ? "+" : "-"}${rs}`;
      const T = (n, t, first) => `${n < 0 ? (first ? "−" : "− ") : first ? "" : "+ "}${Math.abs(n) === 1 ? "" : Math.abs(n) + " "}${t}`;
      const disp = `${T(a, "cos x", true)} ${T(b, "sin x", false)}${c ? ` ${c > 0 ? "+" : "−"} ${Math.abs(c)}` : ""}`;
      return { enonce: `Quelle est la valeur ${isMax ? "maximale" : "minimale"} de g(x) = ${disp} sur ℝ ? (valeur exacte)`, reponse: rep, explication: `${T(a, "cos x", true)} ${T(b, "sin x", false)} = R cos(x − φ) avec R = √${s}${rs !== "√" + s ? " = " + rs : ""}, qui varie entre −R et R. Donc ${isMax ? "max" : "min"} g = ${c} ${isMax ? "+" : "−"} ${rs}${m === 1 ? " = " + rep.replace("-", "−") : ""}.` };
    } },
    { id: "f8", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "L'ensemble des solutions de cos 2x = cos x dans [0 ; 2π[ est :", options: ["{ 0 ; {{2π/3}} ; {{4π/3}} }", "{ 0 }", "{ 0 ; {{π/3}} ; π ; {{5π/3}} }", "{ {{2π/3}} ; {{4π/3}} }"], correct: 0, explication: "2x ≡ x [2π] donne x ≡ 0 [2π] ; 2x ≡ −x [2π] donne 3x ≡ 0 [2π], soit x ≡ 0 [{{2π/3}}].", pourquoi: { 1: "Tu as oublié la famille 2x ≡ −x [2π].", 2: "Ce sont les solutions de sin 2x = sin x.", 3: "x = 0 est aussi solution : cos 0 = cos 0." } },
      { enonce: "L'ensemble des solutions de sin 2x = sin x dans [0 ; 2π[ est :", options: ["{ 0 ; {{π/3}} ; π ; {{5π/3}} }", "{ 0 ; {{2π/3}} ; {{4π/3}} }", "{ {{π/3}} ; {{5π/3}} }", "{ 0 ; π }"], correct: 0, explication: "2x ≡ x [2π] donne x ≡ 0 [2π] ; 2x ≡ π − x [2π] donne x ≡ {{π/3}} [{{2π/3}}], soit {{π/3}}, π, {{5π/3}}. Autre méthode : sin x (2 cos x − 1) = 0.", pourquoi: { 1: "Ce sont les solutions de cos 2x = cos x.", 2: "Il manque sin x = 0, c'est-à-dire x = 0 et x = π.", 3: "Il manque cos x = {{1/2}}." } },
    ] },
  ],
  verifications: [
    "Valeurs exactes de cos, sin, tan des 16 angles remarquables, formules d'addition, duplication, linéarisation, produit-somme, somme-produit et a cos x + b sin x = R cos(x − φ) vérifiées numériquement par script (node) sur des centaines de valeurs.",
    "Chaque générateur tiré des centaines de fois : réponses comparées à un calcul indépendant (Math.cos, Math.asin, Math.atan, comptage numérique des solutions par Math.acos/Math.asin).",
    "Corrigés des 4 exercices vérifiés numériquement (solutions de l'équation, de l'inéquation par balayage fin de [0 ; 2π[, identité arctan).",
    "Questions « placer » : index du cercle vérifiés contre les angles de l'application.",
  ],
  imprecisions: [
    "Les formules somme → produit sont présentées « à savoir retrouver » (le programme 2021 exige surtout les formules d'addition, de duplication et produit → somme) ; les formules en tan({{x/2}}) ne sont pas traitées.",
  ],
};
