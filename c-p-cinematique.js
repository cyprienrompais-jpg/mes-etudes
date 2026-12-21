// CPGE — Étape 2 (Physique-chimie, MPSI et PTSI) : Cinématique du point.
// Contenu rédigé par Claude à partir du programme officiel 2021 (description et paramétrage du mouvement). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const fr = (x, d = 6) => String(+(+x).toFixed(d)).replace("-", "−").replace(".", ",");
const num = (x, d = 6) => String(+(+x).toFixed(d)).replace(".", ",");
const rad = (d) => (d * Math.PI) / 180;
const safeRound = (x, d) => { const s = x * 10 ** d; const f = s - Math.floor(s); return Math.abs(f - 0.5) < 0.06 ? null : Math.round(s) / 10 ** d; };
const retry = (g) => { for (let k = 0; k < 300; k++) { const v = g(); if (v) return v; } throw new Error("tirage impossible"); };
const isDec = (x, d = 3) => Math.abs(x * 10 ** d - Math.round(x * 10 ** d)) < 1e-9;

// ---------- Dessin SVG ----------
const W = "#fff", BL = "#4ea4ff", OR = "#ffa53a", VE = "#35d07f", RO = "#ff5a5a", VI = "#c792ff";
const r1 = (v) => Math.round(v * 10) / 10;
const ln = (x1, y1, x2, y2, c = W, w = 2, d = "") => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const tx = (x, y, s, c = W, a = "middle", sz = 13) => `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" font-size="${sz}" font-family="sans-serif" text-anchor="${a}">${s}</text>`;
const head = (x, y, ang, c, h = 9, s = 4.5) => { const bx = x - h * Math.cos(ang), by = y - h * Math.sin(ang); return `<polygon points="${r1(x)},${r1(y)} ${r1(bx + s * Math.sin(ang))},${r1(by - s * Math.cos(ang))} ${r1(bx - s * Math.sin(ang))},${r1(by + s * Math.cos(ang))}" fill="${c}"/>`; };
const arrow = (x1, y1, x2, y2, c = W, w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1); return ln(x1, y1, x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a), c, w) + head(x2, y2, a, c); };
const poly = (pts, c = W, w = 2, d = "") => `<polyline points="${pts.map((p) => p.map(r1).join(",")).join(" ")}" fill="none" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const dot = (x, y, c = W, r = 3.5) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
// étiquette de vecteur avec indice : « u⃗ » + indice plus petit
const vl = (x, y, base, sub, c, a = "start") => { const dx = a === "end" ? -(sub.length * 7 + 2) : 0; return tx(x + dx, y, base + "⃗", c, "start", 14) + (sub ? tx(x + dx + 9 * base.length, y + 4, sub, c, "start", 11) : ""); };

const FIG_CART = (() => {
  const O = [50, 170], M = [220, 60];
  let s = arrow(O[0], O[1], 300, O[1]) + arrow(O[0], O[1], O[0], 12) + tx(298, O[1] + 18, "x") + tx(O[0] - 12, 22, "y");
  s += ln(M[0], M[1], M[0], O[1], W, 1, "4 4") + ln(M[0], M[1], O[0], M[1], W, 1, "4 4");
  s += arrow(O[0], O[1], M[0], M[1], BL, 2.5) + dot(...M, OR, 4) + tx(M[0] + 8, M[1] - 6, "M", OR, "start");
  s += arrow(O[0], O[1], O[0] + 40, O[1], VE, 3) + arrow(O[0], O[1], O[0], O[1] - 40, VE, 3) + vl(O[0] + 22, O[1] + 18, "u", "x", VE) + vl(O[0] - 34, O[1] - 24, "u", "y", VE);
  s += tx(O[0] - 10, O[1] + 16, "O") + tx(M[0], O[1] + 18, "x(t)") + tx(O[0] - 8, M[1] + 4, "y(t)", W, "end") + tx(140, 100, "OM⃗", BL, "end", 14);
  // trajectoire
  s += poly([[90, 175], [130, 140], [170, 100], [220, 60], [262, 36]].map(([x, y]) => [x, y]), OR, 1.2, "2 4");
  return svg(320, 195, s);
})();
const FIG_POL = (() => {
  const O = [60, 170], r = 170, th = rad(38), M = [O[0] + r * Math.cos(th), O[1] - r * Math.sin(th)];
  const ur = [Math.cos(th), -Math.sin(th)], ut = [-Math.sin(th), -Math.cos(th)];
  let s = arrow(O[0], O[1], 310, O[1], W, 1.5) + tx(304, O[1] + 18, "x") + ln(...O, ...M, W, 1.5);
  const ap = []; for (let k = 0; k <= 16; k++) { const t = (th * k) / 16; ap.push([O[0] + 45 * Math.cos(t), O[1] - 45 * Math.sin(t)]); } s += poly(ap, W, 1.5) + tx(O[0] + 54, O[1] - 12, "θ", W, "start", 14);
  s += arrow(M[0], M[1], M[0] + 48 * ur[0], M[1] + 48 * ur[1], VE, 3) + arrow(M[0], M[1], M[0] + 48 * ut[0], M[1] + 48 * ut[1], BL, 3);
  s += vl(M[0] + 46 * ur[0] + 6, M[1] + 46 * ur[1] + 4, "u", "r", VE) + vl(M[0] + 48 * ut[0] - 4, M[1] + 48 * ut[1] - 2, "u", "θ", BL, "end");
  s += dot(...M, OR, 4) + tx(M[0] + 10, M[1] + 16, "M", OR, "start") + tx(O[0] - 10, O[1] + 16, "O") + tx((O[0] + M[0]) / 2 + 8, (O[1] + M[1]) / 2 + 14, "r", W, "start", 14);
  return svg(320, 190, s);
})();
const FIG_CYL = (() => {
  const O = [120, 165], z = [0, -1], X = [-0.6, 0.45], Y = [1, 0];
  const P = (a, b, c) => [O[0] + 70 * (a * X[0] + b * Y[0]), O[1] + 70 * (a * X[1] + b * Y[1]) - 70 * c];
  const th = rad(50), rr = 1.6, h = 1.3; const m = P(rr * Math.cos(th), rr * Math.sin(th), 0), M = P(rr * Math.cos(th), rr * Math.sin(th), h);
  let s = arrow(...O, ...P(0, 0, 2.1), W, 1.5) + arrow(...O, ...P(1.2, 0, 0), W, 1.5) + arrow(...O, ...P(0, 2.6, 0), W, 1.5);
  s += tx(...P(0, 0, 2.1).map((v, i) => v + (i ? 10 : 12)), "z") + tx(...P(1.2, 0, 0).map((v, i) => v + (i ? 4 : -10)), "x") + tx(...P(0, 2.75, 0).map((v, i) => v + (i ? 4 : 0)), "y");
  s += ln(...O, ...m, W, 1.5, "4 3") + ln(...m, ...M, W, 1.5, "4 3") + arrow(...O, ...M, BL, 2.5) + dot(...M, OR, 4) + dot(...m, W, 3);
  const ap = []; for (let k = 0; k <= 16; k++) { const t = (th * k) / 16; ap.push(P(0.55 * Math.cos(t), 0.55 * Math.sin(t), 0)); } s += poly(ap, W, 1.5);
  s += tx(...P(0.7 * Math.cos(th / 2), 0.7 * Math.sin(th / 2), 0).map((v, i) => v + (i ? 14 : 4)), "θ", W, "middle", 14) + tx(m[0] + 8, m[1] + 16, "m", W, "start") + tx(M[0] + 8, M[1] - 6, "M", OR, "start");
  s += tx((O[0] + m[0]) / 2 + 2, (O[1] + m[1]) / 2 + 20, "r", W, "middle", 14) + tx(m[0] + 10, (m[1] + M[1]) / 2, "z", W, "start", 14) + tx(O[0] - 12, O[1] + 12, "O", W, "end");
  s += tx(300, 40, "r = Om", W, "end", 12) + tx(300, 58, "z = cote de M", W, "end", 12);
  return svg(320, 215, s);
})();
const FIG_PARAB = (() => {
  const v0 = 12, al = rad(50), g = 9.81, L = (v0 * v0 * Math.sin(2 * al)) / g, H = (v0 * v0 * Math.sin(al) ** 2) / (2 * g);
  const k = 280 / L, O = [20, 165]; const P = (x, z) => [O[0] + k * x, O[1] - k * z];
  const pts = []; for (let i = 0; i <= 40; i++) { const x = (L * i) / 40; pts.push(P(x, x * Math.tan(al) - (g * x * x) / (2 * v0 * v0 * Math.cos(al) ** 2))); }
  let s = arrow(O[0], O[1], 312, O[1], W, 1.5) + arrow(O[0], O[1] + 5, O[0], 15, W, 1.5) + tx(306, O[1] + 18, "x") + tx(O[0] + 10, 22, "z", W, "start");
  s += poly(pts, OR, 2.5) + arrow(...O, O[0] + 55 * Math.cos(al), O[1] - 55 * Math.sin(al), OR, 3) + vl(O[0] + 40 * Math.cos(al) - 22, O[1] - 55 * Math.sin(al) + 4, "v", "0", OR);
  const S = P(L / 2, H); s += ln(S[0], S[1], S[0], O[1], W, 1, "4 3") + dot(...S, W) + tx(S[0] + 6, (S[1] + O[1]) / 2, "flèche H", W, "start", 12) + tx((O[0] + P(L, 0)[0]) / 2, O[1] + 20, "portée", W, "middle", 12);
  s += arrow(S[0] + 105, S[1] + 5, S[0] + 105, S[1] + 43, VI, 3) + vl(S[0] + 111, S[1] + 31, "g", "", VI) + tx(O[0] + 30, O[1] - 8, "α", W, "start", 14);
  return svg(320, 190, s);
})();
const circFig = (uniform) => {
  const C = [130, 105], Rr = 80, th = rad(35), M = [C[0] + Rr * Math.cos(th), C[1] - Rr * Math.sin(th)];
  const ur = [Math.cos(th), -Math.sin(th)], ut = [-Math.sin(th), -Math.cos(th)];
  let s = `<circle cx="${C[0]}" cy="${C[1]}" r="${Rr}" fill="none" stroke="${W}" stroke-width="1.5"/>` + dot(...C, W, 3) + tx(C[0] - 6, C[1] + 16, "O", W, "end") + ln(...C, ...M, W, 1, "4 3");
  s += arrow(M[0], M[1], M[0] + 70 * ut[0], M[1] + 70 * ut[1], OR, 3) + vl(M[0] + 70 * ut[0] - 6, M[1] + 70 * ut[1] - 4, "v", "", OR, "end");
  if (uniform) { s += arrow(M[0], M[1], M[0] - 55 * ur[0], M[1] - 55 * ur[1], VI, 3) + vl(M[0] - 35 * ur[0] + 12 * ut[0] - 8, M[1] - 35 * ur[1] + 12 * ut[1] + 4, "a", "", VI); s += tx(310, 40, "v constante :", W, "end", 12) + tx(310, 58, "a⃗ vers le centre", VI, "end", 12) + tx(310, 76, "a = v²", VI, "end", 12) + ln(285, 81, 310, 81, VI, 1) + tx(298, 95, "R", VI, "middle", 12); }
  else { const an = [-50 * ur[0], -50 * ur[1]], at = [30 * ut[0], 30 * ut[1]]; s += arrow(M[0], M[1], M[0] + an[0], M[1] + an[1], VI, 1.5) + arrow(M[0], M[1], M[0] + at[0], M[1] + at[1], VI, 1.5) + ln(M[0] + an[0], M[1] + an[1], M[0] + an[0] + at[0], M[1] + an[1] + at[1], VI, 1, "3 3") + ln(M[0] + at[0], M[1] + at[1], M[0] + an[0] + at[0], M[1] + an[1] + at[1], VI, 1, "3 3") + arrow(M[0], M[1], M[0] + an[0] + at[0], M[1] + an[1] + at[1], VI, 3) + vl(M[0] + an[0] + at[0] - 4, M[1] + an[1] + at[1] - 6, "a", "", VI, "end"); s += tx(310, 40, "v augmente :", W, "end", 12) + tx(310, 58, "a⃗ penche vers", VI, "end", 12) + tx(310, 74, "l'avant", VI, "end", 12); }
  s += dot(...M, OR, 4) + tx(M[0] + 8, M[1] + 16, "M", OR, "start") + tx((C[0] + M[0]) / 2 + 6, (C[1] + M[1]) / 2 + 16, "R", W, "start", 13);
  return svg(320, 200, s);
};
const FIG_CIRC_U = circFig(true), FIG_CIRC_NU = circFig(false);
const FIG_FRENET = (() => {
  // courbe y = 150 - 0,004 (x - 160)^2 ; point M en x = 110, cercle osculateur calculé
  const f = (x) => 60 + 0.006 * (x - 170) ** 2, fp = (x) => 0.012 * (x - 170), fpp = 0.012;
  const pts = []; for (let x = 20; x <= 310; x += 6) pts.push([x, f(x)]);
  const xm = 110, M = [xm, f(xm)], d = fp(xm), n = Math.hypot(1, d), T = [1 / n, d / n], N = [-d / n, 1 / n];
  const Rc = n ** 3 / fpp, C = [M[0] + Rc * N[0], M[1] + Rc * N[1]];
  let s = poly(pts, W, 2);
  s += `<circle cx="${r1(C[0])}" cy="${r1(C[1])}" r="${r1(Rc)}" fill="none" stroke="${BL}" stroke-width="1" stroke-dasharray="4 4"/>`;
  s += arrow(...M, M[0] + 55 * T[0], M[1] + 55 * T[1], OR, 3) + arrow(...M, M[0] + 55 * N[0], M[1] + 55 * N[1], VE, 3) + ln(...M, ...C, BL, 1, "2 3") + dot(...C, BL, 3);
  s += vl(M[0] + 55 * T[0] + 4, M[1] + 55 * T[1] - 6, "T", "", OR) + vl(M[0] + 55 * N[0] + 6, M[1] + 55 * N[1] + 6, "N", "", VE) + dot(...M, W, 4) + tx(M[0] - 8, M[1] - 8, "M", W, "end");
  s += tx(C[0] + 8, C[1] + 4, "C", BL, "start") + tx((M[0] + C[0]) / 2 - 16, (M[1] + C[1]) / 2 + 24, "R", BL, "start", 14) + tx((M[0] + C[0]) / 2 - 7, (M[1] + C[1]) / 2 + 28, "c", BL, "start", 11);
  return svg(320, 230, s);
})();
const FIG_SOLIDE = (() => {
  // rotation d'un disque autour de son axe : vitesses proportionnelles à la distance à l'axe
  const C = [90, 100], Rr = 70; let s = `<circle cx="${C[0]}" cy="${C[1]}" r="${Rr}" fill="${BL}" fill-opacity="0.15" stroke="${W}" stroke-width="1.5"/>` + dot(...C, W, 4) + tx(C[0] - 6, C[1] + 18, "axe", W, "end", 12);
  for (const [r, c] of [[35, VE], [70, OR]]) { const P = [C[0] + r, C[1]]; s += ln(...C, ...P, W, 1, "3 3") + dot(...P, c) + arrow(...P, P[0], P[1] - r * 0.9, c, 3); }
  s += tx(C[0] - 20, C[1] + 45, "v = rω", W, "middle", 12) + tx(C[0] + 2, 18, "rotation", W, "middle", 12);
  // translation circulaire : nacelle de grande roue
  const G = [245, 95], Rg = 50; s += `<circle cx="${G[0]}" cy="${G[1]}" r="${Rg}" fill="none" stroke="${W}" stroke-width="1.5"/>`;
  for (const t of [rad(90), rad(200), rad(330)]) { const p = [G[0] + Rg * Math.cos(t), G[1] - Rg * Math.sin(t)]; s += ln(...G, ...p, W, 1) + `<rect x="${r1(p[0] - 11)}" y="${r1(p[1])}" width="22" height="16" fill="none" stroke="${OR}" stroke-width="2"/>` + arrow(p[0], p[1] + 8, p[0] + 26 * -Math.sin(t) * 1, p[1] + 8 - 26 * Math.cos(t), VI, 2); }
  s += tx(G[0], 18, "translation circulaire", W, "middle", 12) + tx(222, 190, "nacelles horizontales", W, "middle", 11);
  return svg(320, 200, s);
})();
const FIG_EXO1 = (() => {
  const O = [40, 170], k = 30; const P = (x, y) => [O[0] + k * x, O[1] - k * y];
  const pts = []; for (let t = 0; t <= 2.0001; t += 0.1) pts.push(P(2 * t, 4 - t * t));
  let s = arrow(O[0], O[1], 300, O[1], W, 1.5) + arrow(O[0], O[1], O[0], 16, W, 1.5) + tx(296, O[1] + 18, "x (m)") + tx(O[0] + 8, 22, "y (m)", W, "start");
  s += poly(pts, OR, 2.5) + dot(...P(0, 4), OR) + dot(...P(4, 0), OR) + tx(P(0, 4)[0] + 10, P(0, 4)[1] - 8, "t = 0", OR, "start", 12) + tx(P(4, 0)[0] + 4, P(4, 0)[1] - 8, "t = 2 s", OR, "start", 12);
  s += arrow(...P(4, 0), P(4, 0)[0] + 2 * 6, P(4, 0)[1] + 4 * 6, OR, 2.5) + tx(O[0] - 6, O[1] + 16, "O", W, "end");
  for (const v of [1, 2, 3, 4]) s += ln(P(v, 0)[0], O[1] - 3, P(v, 0)[0], O[1] + 3, W, 1) + tx(P(v, 0)[0], O[1] + 16, `${v}`, W, "middle", 11) + ln(O[0] - 3, P(0, v)[1], O[0] + 3, P(0, v)[1], W, 1) + tx(O[0] - 8, P(0, v)[1] + 4, `${v}`, W, "end", 11);
  return svg(320, 200, s);
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "vitesse" }, { c: "v", x: "accélération" }];

export default {
  id: "p-cinematique",
  module: "cpge",
  matiere: "Physique-chimie",
  titre: "Cinématique du point",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 2,
  prerequis: ["Niveau bac : vecteurs vitesse et accélération, mouvements rectiligne et circulaire", "Trigonométrie (étape 1)", "Dérivation (étape 2)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "La cinématique **décrit** un mouvement sans chercher ses causes : où est le point, à quelle vitesse il va, comment sa vitesse change. Les causes (les forces) viendront avec les lois de Newton." },
    { t: "intro", x: "Ce chapitre est l'outil de base de toute la mécanique de prépa : choisir un repère adapté (cartésien, polaire, cylindrique) et y écrire vitesse et accélération sans erreur fait gagner énormément de temps." },
    { t: "liste", items: ["Choisir un référentiel et un repère", "Définir et calculer [o]vitesse[/o] et [v]accélération[/v]", "Utiliser les coordonnées cartésiennes, polaires et cylindriques", "Étudier les mouvements rectilignes et à accélération constante", "Étudier le mouvement circulaire (uniforme ou non)", "Utiliser la base de Frenet", "Décrire la translation et la rotation d'un solide"] },
  ],
  notions: [
    {
      id: "reperage",
      titre: "Référentiel, repère et vecteur position",
      cartes: [
        [
          { t: "def", x: "Un [r]référentiel[/r] est un solide de référence (le sol, la Terre, un train…) muni d'une **horloge**. Le mouvement d'un point n'a de sens que par rapport à un référentiel." },
          { t: "expl", x: "En mécanique classique (vitesses très petites devant c), le temps est **absolu** : il s'écoule de la même façon dans tous les référentiels." },
          { t: "def", x: "Un [r]repère d'espace[/r] est une origine O liée au référentiel et une base orthonormée directe, par exemple (u⃗_{x}, u⃗_{y}, u⃗_{z}). Les vecteurs sont notés avec une flèche : u⃗, v⃗, OM⃗." },
          { t: "def", x: "[r]Vecteur position[/r] en coordonnées cartésiennes : OM⃗ = x u⃗_{x} + y u⃗_{y} + z u⃗_{z}, avec OM = √(x^{2} + y^{2} + z^{2})." },
          { t: "figure", svg: FIG_CART, legende: "Repère cartésien : la base (u⃗_{x}, u⃗_{y}) est fixe ; M a pour coordonnées x(t) et y(t). En pointillés orange, la trajectoire." },
        ],
        [
          { t: "def", x: "La [r]trajectoire[/r] est l'ensemble des positions successives du point. Elle **dépend du référentiel**." },
          { t: "expl", x: "Exemple : la valve d'une roue de vélo décrit un cercle dans le référentiel du vélo, mais une courbe en arches (une cycloïde) dans le référentiel du sol." },
          { t: "formule", x: "M(3 m ; 4 m ; 0) : OM = √(9 + 16) = 5 m" },
          { t: "expl", x: "Référentiel et repère sont deux choses différentes : un même référentiel (le sol) peut être muni de plusieurs repères (cartésien, polaire…). Le choix du repère est une question de **commodité de calcul**." },
        ],
      ],
      minitest: [
        { id: "re1", type: "calcul", niveau: "revision", gen: () => { const [x, y, z] = pick([[3, 4, 0], [6, 8, 0], [1, 2, 2], [2, 3, 6], [2, 6, 9], [3, 4, 12], [5, 12, 0], [4, 4, 7]]); const d = Math.hypot(x, y, z); return { enonce: `Un point M a pour coordonnées (${x} m ; ${y} m ; ${z} m). Calcule la distance OM, en m.`, reponse: `${d}`, unite: "m", explication: `OM = √(${x}^{2} + ${y}^{2} + ${z}^{2}) = √${x * x + y * y + z * z} = ${d} m.` }; } },
        { id: "re2", type: "vf", niveau: "revision", variants: [
          { enonce: "La trajectoire d'un point dépend du référentiel choisi.", reponse: true, explication: "Exemple de la valve de vélo : cercle pour le cycliste, cycloïde pour le piéton." },
          { enonce: "Changer de repère (de cartésien à polaire) change la trajectoire.", reponse: false, explication: "Le repère n'est qu'une façon de repérer les positions ; seul un changement de **référentiel** change la trajectoire." },
          { enonce: "En mécanique classique, la durée d'un phénomène est la même dans tous les référentiels.", reponse: true, explication: "Le temps est absolu en mécanique classique (valable pour des vitesses très petites devant c)." },
        ] },
        { id: "re3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Un référentiel, c'est :", options: ["un solide de référence muni d'une horloge", "une base orthonormée", "un système de coordonnées", "la trajectoire du point"], correct: 0, explication: "Le référentiel est l'objet physique par rapport auquel on décrit le mouvement, avec une horloge.", pourquoi: { 1: "Une base sert à construire un **repère**, pas un référentiel.", 2: "Les coordonnées sont un outil choisi dans un repère." } },
          { enonce: "Un voyageur assis dans un train qui roule est :", options: ["immobile dans le référentiel du train", "immobile dans le référentiel terrestre", "en mouvement dans le référentiel du train", "immobile dans tous les référentiels"], correct: 0, explication: "Il est au repos par rapport au train, mais en mouvement par rapport au sol.", pourquoi: { 1: "Par rapport au sol, il se déplace avec le train." } },
        ] },
      ],
    },
    {
      id: "vitesse",
      titre: "Vitesse et accélération en cartésiennes",
      cartes: [
        [
          { t: "def", x: "[r]Vecteur vitesse[/r] : [o]v⃗ = {{dOM⃗|dt}}[/o], en m·s^{-1}. [r]Vecteur accélération[/r] : [v]a⃗ = {{dv⃗|dt}} = {{d^{2}OM⃗|dt^{2}}}[/v], en m·s^{-2}." },
          { t: "def", x: "Notation : ẋ = {{dx/dt}} (« x point ») et ẍ = {{d^{2}x|dt^{2}}} (« x point point »)." },
          { t: "def", x: "En cartésiennes, la base est **fixe** : on dérive seulement les coordonnées." },
          { t: "cases", items: ["[o]v⃗ = ẋ u⃗_{x} + ẏ u⃗_{y} + ż u⃗_{z}[/o]", "[v]a⃗ = ẍ u⃗_{x} + ÿ u⃗_{y} + z̈ u⃗_{z}[/v]", "norme : v = √(ẋ^{2} + ẏ^{2} + ż^{2})"] },
          { t: "expl", x: "Le vecteur vitesse est toujours **tangent à la trajectoire**, dans le sens du mouvement." },
        ],
        [
          { t: "def", x: "[r]Déplacement élémentaire[/r] : quand t augmente de dt, M se déplace de dOM⃗ = dx u⃗_{x} + dy u⃗_{y} + dz u⃗_{z}, et v⃗ = {{dOM⃗|dt}}." },
          { t: "formule", x: "x(t) = 2t^{2}, y(t) = 3t (SI) : v⃗ = 4t u⃗_{x} + 3 u⃗_{y} ; à t = 1 s, v = √(16 + 9) = 5 m·s^{-1} ; a⃗ = 4 u⃗_{x}" },
          { t: "expl", x: "Piège : la norme de l'accélération n'est **pas** la dérivée de la norme de la vitesse. Un point qui tourne à vitesse constante a une accélération non nulle." },
          { t: "expl", x: "Conversion utile : 1 m·s^{-1} = 3,6 km·h^{-1} ; donc 90 km·h^{-1} = {{90|3,6}} = 25 m·s^{-1}." },
        ],
      ],
      minitest: [
        { id: "vi1", type: "calcul", niveau: "revision", gen: () => { const [vx, vy] = pick([[3, 4], [6, 8], [8, 6], [4, 3], [12, 5], [5, 12], [8, 15]]); const t = pick([1, 2]); const a = vx / (2 * t); return { enonce: `Un point a pour coordonnées x(t) = ${fr(a)} t^{2} et y(t) = ${vy} t (unités SI). Calcule la norme de sa vitesse à t = ${t} s, en m·s^{-1}.`, reponse: `${Math.hypot(vx, vy)}`, unite: "m·s^{-1}", explication: `ẋ = ${fr(2 * a)} t = ${vx} m·s^{-1} et ẏ = ${vy} m·s^{-1} à t = ${t} s, donc v = √(${vx}^{2} + ${vy}^{2}) = ${Math.hypot(vx, vy)} m·s^{-1}.` }; } },
        { id: "vi2", type: "calcul", niveau: "revision", gen: () => { const c = R(2, 5), t = R(1, 4); return { enonce: `x(t) = ${c} t^{3} (SI). Calcule l'accélération ẍ à t = ${t} s, en m·s^{-2}.`, reponse: `${6 * c * t}`, unite: "m·s^{-2}", explication: `ẋ = ${3 * c} t^{2} puis ẍ = ${6 * c} t = ${6 * c * t} m·s^{-2} à t = ${t} s.` }; } },
        { id: "vi3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Le vecteur vitesse d'un point est toujours :", options: ["tangent à la trajectoire", "dirigé vers l'origine O", "perpendiculaire à la trajectoire", "parallèle à l'accélération"], correct: 0, explication: "v⃗ = {{dOM⃗|dt}} est porté par la tangente à la trajectoire, dans le sens du mouvement.", pourquoi: { 3: "Faux en général : dans un virage, a⃗ et v⃗ ne sont pas parallèles." } },
          { enonce: "Une vitesse de 72 km·h^{-1} vaut :", options: ["20 m·s^{-1}", "259 m·s^{-1}", "7,2 m·s^{-1}", "72 m·s^{-1}"], correct: 0, explication: "{{72|3,6}} = 20 m·s^{-1}.", pourquoi: { 1: "Tu as multiplié par 3,6 au lieu de diviser." } },
        ] },
      ],
    },
    {
      id: "polaires",
      titre: "Coordonnées polaires et cylindriques",
      cartes: [
        [
          { t: "def", x: "[r]Coordonnées polaires[/r] (mouvement plan) : r = OM ≥ 0 et l'angle θ = (u⃗_{x}, OM⃗). On a x = r cos θ et y = r sin θ." },
          { t: "def", x: "[r]Base polaire[/r] (u⃗_{r}, u⃗_{θ}) : u⃗_{r} part de O vers M, u⃗_{θ} s'en déduit par une rotation de +{{π/2}}. Cette base **tourne avec M** : elle dépend du temps." },
          { t: "figure", svg: FIG_POL, legende: "Base polaire en M : u⃗_{r} dans le sens de OM⃗, u⃗_{θ} dans le sens des θ croissants." },
          { t: "def", x: "[r]Dérivées des vecteurs de base[/r] : {{du⃗_{r}|dt}} = θ̇ u⃗_{θ} et {{du⃗_{θ}|dt}} = −θ̇ u⃗_{r}." },
          { t: "cases", items: ["OM⃗ = r u⃗_{r}", "[o]v⃗ = ṙ u⃗_{r} + r θ̇ u⃗_{θ}[/o]", "[v]a⃗ = (r̈ − r θ̇^{2}) u⃗_{r} + (2ṙ θ̇ + r θ̈) u⃗_{θ}[/v]", "dOM⃗ = dr u⃗_{r} + r dθ u⃗_{θ}"] },
        ],
        [
          { t: "def", x: "[r]Coordonnées cylindriques[/r] (r, θ, z) : on ajoute la cote z à la position polaire du projeté m de M dans le plan (xOy). Base locale (u⃗_{r}, u⃗_{θ}, u⃗_{z}), avec u⃗_{z} fixe." },
          { t: "figure", svg: FIG_CYL, legende: "Coordonnées cylindriques : r et θ repèrent le projeté m, z la hauteur de M." },
          { t: "cases", items: ["OM⃗ = r u⃗_{r} + z u⃗_{z}", "v⃗ = ṙ u⃗_{r} + r θ̇ u⃗_{θ} + ż u⃗_{z}", "a⃗ : on ajoute z̈ u⃗_{z} à l'expression polaire", "dOM⃗ = dr u⃗_{r} + r dθ u⃗_{θ} + dz u⃗_{z}"] },
          { t: "expl", x: "Retenir le déplacement élémentaire sur un schéma : si seul θ varie, M parcourt un petit arc de longueur r dθ ; d'où la composante r θ̇ de la vitesse." },
          { t: "expl", x: "Coordonnées sphériques (r, θ, φ), pour repérer un point sur une sphère : dOM⃗ = dr u⃗_{r} + r dθ u⃗_{θ} + r sin θ dφ u⃗_{φ}. On s'en sert surtout pour le déplacement élémentaire." },
          { t: "formule", x: "r = 2 m constant, θ̇ = 3 rad·s^{-1} constant : v = r θ̇ = 6 m·s^{-1} et a = r θ̇^{2} = 18 m·s^{-2} (vers O)" },
        ],
      ],
      minitest: [
        { id: "po1", type: "qcm", niveau: "revision", variants: [
          { enonce: "En coordonnées polaires, le vecteur vitesse s'écrit :", options: ["ṙ u⃗_{r} + r θ̇ u⃗_{θ}", "ṙ u⃗_{r} + θ̇ u⃗_{θ}", "ṙ u⃗_{r}", "r θ̇ u⃗_{r} + ṙ u⃗_{θ}"], correct: 0, explication: "On dérive OM⃗ = r u⃗_{r} sans oublier que u⃗_{r} tourne : {{du⃗_{r}|dt}} = θ̇ u⃗_{θ}.", pourquoi: { 1: "Problème d'homogénéité : θ̇ est en rad·s^{-1}, il manque le facteur r.", 2: "Tu as oublié la dérivée du vecteur u⃗_{r}." } },
          { enonce: "Que vaut {{du⃗_{θ}|dt}} ?", options: ["−θ̇ u⃗_{r}", "θ̇ u⃗_{r}", "θ̇ u⃗_{θ}", "0⃗"], correct: 0, explication: "u⃗_{θ} tourne avec M : sa dérivée vaut θ̇ fois le vecteur tourné de +{{π/2}}, c'est-à-dire −u⃗_{r}.", pourquoi: { 3: "Seule une base fixe (cartésienne) a des vecteurs de dérivée nulle." } },
        ] },
        { id: "po2", type: "calcul", niveau: "revision", gen: () => { const r = pick([0.5, 1, 1.5, 2, 3, 4]), w = pick([2, 3, 4, 5, 10]); return { enonce: `Un point tourne sur un cercle de rayon r = ${fr(r)} m avec θ̇ = ${w} rad·s^{-1} constant. Calcule la norme de sa vitesse en m·s^{-1}.`, reponse: num(r * w), unite: "m·s^{-1}", explication: `ṙ = 0 donc v⃗ = r θ̇ u⃗_{θ} et v = ${fr(r)} × ${w} = ${fr(r * w)} m·s^{-1}.` }; } },
        { id: "po3", type: "vf", niveau: "revision", variants: [
          { enonce: "La base polaire (u⃗_{r}, u⃗_{θ}) est fixe dans le référentiel.", reponse: false, explication: "Elle tourne avec M : u⃗_{r} est toujours dirigé de O vers M." },
          { enonce: "En polaires, la composante radiale de l'accélération est r̈.", reponse: false, explication: "Elle vaut r̈ − r θ̇^{2} : le terme −r θ̇^{2} vient de la rotation de la base." },
          { enonce: "En cylindriques, la composante de la vitesse sur u⃗_{z} est ż.", reponse: true, explication: "u⃗_{z} est fixe, donc on dérive simplement z." },
        ] },
      ],
    },
    {
      id: "rectiligne",
      titre: "Mouvements rectilignes et à accélération constante",
      cartes: [
        [
          { t: "def", x: "[r]Mouvement rectiligne uniforme[/r] : trajectoire droite, vitesse constante. x(t) = v_{0} t + x_{0}." },
          { t: "def", x: "[r]Mouvement rectiligne uniformément varié[/r] : accélération a constante." },
          { t: "cases", items: ["v(t) = a t + v_{0}", "x(t) = {{1/2}} a t^{2} + v_{0} t + x_{0}", "v^{2} − v_{0}^{2} = 2a (x − x_{0})"] },
          { t: "expl", x: "Méthode : on part de a, on **intègre** une fois pour v (constante v_{0}), puis une deuxième fois pour x (constante x_{0}). Les constantes viennent des conditions initiales." },
          { t: "formule", x: "Freinage : v_{0} = 20 m·s^{-1}, a = −5 m·s^{-2}. Arrêt à t = {{20/5}} = 4 s, après {{20^{2}|2 × 5}} = 40 m" },
        ],
        [
          { t: "def", x: "[r]Mouvement à vecteur accélération constant[/r] : a⃗ = g⃗ (chute libre sans frottement). Avec v⃗_{0} incliné de α sur l'horizontale, on intègre composante par composante." },
          { t: "cases", items: ["x(t) = v_{0} cos α × t", "z(t) = −{{1/2}} g t^{2} + v_{0} sin α × t", "trajectoire : z = −{{g|2v_{0}^{2} cos^{2} α}} x^{2} + x tan α"] },
          { t: "figure", svg: FIG_PARAB, legende: "Trajectoire parabolique (calculée pour v_{0} = 12 m·s^{-1}, α = 50°)." },
          { t: "cases", items: ["flèche : H = {{v_{0}^{2} sin^{2} α|2g}}", "portée : L = {{v_{0}^{2} sin 2α|g}}", "portée maximale pour α = 45°"] },
          { t: "expl", x: "Si v⃗_{0} est parallèle à g⃗ (ou nul), le mouvement est rectiligne ; sinon la trajectoire est une **parabole** dans le plan vertical contenant v⃗_{0}." },
        ],
      ],
      minitest: [
        { id: "rc1", type: "calcul", niveau: "revision", gen: () => { const [kmh, v] = pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30]]); const a = pick([2, 4, 5, 8]); return { enonce: `Une voiture roule à ${kmh} km·h^{-1} et freine avec une décélération constante de ${a} m·s^{-2}. Calcule sa distance de freinage en m.`, reponse: num((v * v) / (2 * a)), unite: "m", explication: `v_{0} = {{${kmh}|3,6}} = ${v} m·s^{-1}. Avec v^{2} − v_{0}^{2} = 2a d et v = 0 : d = {{v_{0}^{2}|2 × ${a}}} = {{${v * v}|${2 * a}}} = ${fr((v * v) / (2 * a))} m.` }; } },
        { id: "rc2", type: "calcul", niveau: "revision", gen: () => { const v0 = pick([4.9, 7, 9.8, 14, 19.6]); const h = (v0 * v0) / 19.6; return { enonce: `On lance une balle verticalement vers le haut à v_{0} = ${fr(v0)} m·s^{-1} (g = 9,8 m·s^{-2}, pas de frottement). Calcule la hauteur maximale atteinte (en m) au-dessus du point de lancement.`, reponse: num(h), unite: "m", explication: `Au sommet v = 0 : 0 − v_{0}^{2} = −2gH, donc H = {{v_{0}^{2}|2g}} = {{${fr(v0 * v0)}|19,6}} = ${fr(h)} m.` }; } },
        { id: "rc3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Un projectile est lancé obliquement, sans frottement. Sa trajectoire est :", options: ["une parabole", "une droite", "un cercle", "une hyperbole"], correct: 0, explication: "x est affine en t et z est du second degré en t : en éliminant t, z est un polynôme de degré 2 en x.", pourquoi: { 1: "Seulement si v⃗_{0} est vertical ou nul." } },
          { enonce: "Pour quel angle de tir la portée est-elle maximale (sol horizontal, sans frottement) ?", options: ["45°", "90°", "30°", "60°"], correct: 0, explication: "L = {{v_{0}^{2} sin 2α|g}} est maximale quand sin 2α = 1, soit α = 45°.", pourquoi: { 1: "À 90° la balle retombe à son point de départ : portée nulle." } },
        ] },
      ],
    },
    {
      id: "circulaire",
      titre: "Mouvement circulaire",
      cartes: [
        [
          { t: "def", x: "Mouvement [r]circulaire[/r] de centre O et de rayon R : en polaires, r = R constant, donc ṙ = r̈ = 0. La vitesse angulaire est ω = θ̇ (en rad·s^{-1})." },
          { t: "cases", items: ["[o]v⃗ = R θ̇ u⃗_{θ}[/o], donc v = R |θ̇|", "[v]a⃗ = −R θ̇^{2} u⃗_{r} + R θ̈ u⃗_{θ}[/v]", "[v]a⃗ = −{{v^{2}/R}} u⃗_{r} + {{dv/dt}} u⃗_{θ}[/v] (avec v = R θ̇)"] },
          { t: "expl", x: "La composante sur u⃗_{r} est toujours dirigée **vers le centre** : c'est l'accélération centripète. La composante sur u⃗_{θ} n'existe que si la vitesse change." },
          { t: "figure", svg: FIG_CIRC_U, legende: "Mouvement circulaire uniforme : v⃗ tangent, a⃗ dirigé vers le centre." },
        ],
        [
          { t: "def", x: "[r]Mouvement circulaire uniforme[/r] : v constante. Alors a⃗ = −{{v^{2}/R}} u⃗_{r} : l'accélération n'est **pas nulle**, elle est centripète, de norme {{v^{2}/R}} = R ω^{2}." },
          { t: "def", x: "[r]Période[/r] T = {{2π/ω}} = {{2πR/v}} (durée d'un tour) et fréquence f = {{1/T}}." },
          { t: "figure", svg: FIG_CIRC_NU, legende: "Mouvement circulaire accéléré : a⃗ a une composante vers le centre et une composante vers l'avant." },
          { t: "formule", x: "Rond-point : R = 20 m, v = 10 m·s^{-1} : a = {{10^{2}|20}} = 5 m·s^{-2} et T = {{2π × 20|10}} ≈ 12,6 s" },
        ],
      ],
      minitest: [
        { id: "ci1", type: "calcul", niveau: "revision", gen: () => { const v = pick([5, 10, 12, 15, 20, 30]), Rr = pick([10, 20, 25, 50, 100]); return { enonce: `Un véhicule décrit un cercle de rayon ${Rr} m à la vitesse constante de ${v} m·s^{-1}. Calcule la norme de son accélération en m·s^{-2}.`, reponse: num((v * v) / Rr), unite: "m·s^{-2}", explication: `Mouvement circulaire uniforme : a = {{v^{2}/R}} = {{${v * v}|${Rr}}} = ${fr((v * v) / Rr)} m·s^{-2}, dirigée vers le centre.` }; } },
        { id: "ci2", type: "calcul", niveau: "revision", gen: () => { const T = pick([2, 4, 5, 10, 20]); return { enonce: `Un manège fait un tour en T = ${T} s. Calcule sa vitesse angulaire ω en rad·s^{-1} (réponse exacte avec π).`, reponse: T === 2 ? "π" : T % 2 ? `2π/${T}` : `π/${T / 2}`, unite: "rad·s^{-1}", explication: `ω = {{2π/T}} = {{2π|${T}}}${T === 2 ? " = π" : T % 2 ? "" : ` = {{π|${T / 2}}}`} rad·s^{-1}.` }; } },
        { id: "ci3", type: "vf", niveau: "revision", variants: [
          { enonce: "Dans un mouvement circulaire uniforme, l'accélération est nulle.", reponse: false, explication: "La norme de v⃗ est constante mais sa direction tourne : a⃗ = −{{v^{2}/R}} u⃗_{r} ≠ 0⃗." },
          { enonce: "Dans un mouvement circulaire uniforme, a⃗ est dirigée vers le centre du cercle.", reponse: true, explication: "a⃗ = −{{v^{2}/R}} u⃗_{r} : accélération centripète." },
          { enonce: "Si la vitesse double sur le même cercle, l'accélération centripète double.", reponse: false, explication: "a = {{v^{2}/R}} : elle est multipliée par 4." },
        ] },
      ],
    },
    {
      id: "frenet",
      titre: "Base de Frenet",
      cartes: [
        [
          { t: "def", x: "Pour une trajectoire plane quelconque, la [r]base de Frenet[/r] en M est formée de T⃗, vecteur unitaire **tangent** dans le sens du mouvement, et de N⃗, vecteur unitaire **normal** dirigé vers l'intérieur de la courbure (la concavité)." },
          { t: "def", x: "Le [r]rayon de courbure[/r] R_{c} est le rayon du cercle qui épouse le mieux la trajectoire en M (cercle osculateur)." },
          { t: "figure", svg: FIG_FRENET, legende: "Base de Frenet (T⃗, N⃗) en M ; en pointillés, le cercle osculateur de centre C et de rayon R_{c}." },
          { t: "cases", items: ["[o]v⃗ = v T⃗[/o]", "[v]a⃗ = {{dv/dt}} T⃗ + {{v^{2}|R_{c}}} N⃗[/v]", "accélération tangentielle : {{dv/dt}}", "accélération normale : {{v^{2}|R_{c}}} ≥ 0"] },
        ],
        [
          { t: "expl", x: "Conséquence 1 : la composante normale est toujours positive, donc a⃗ pointe toujours **vers l'intérieur** du virage." },
          { t: "expl", x: "Conséquence 2 : si la vitesse est constante, a⃗ est perpendiculaire à v⃗. Si a⃗ a une composante vers l'avant, le mobile accélère ; vers l'arrière, il freine." },
          { t: "expl", x: "Pour un cercle, R_{c} = R, T⃗ = u⃗_{θ} et N⃗ = −u⃗_{r} (si θ augmente) : on retrouve l'expression polaire. Pour une droite, R_{c} est infini et a⃗ est purement tangentielle." },
          { t: "formule", x: "Virage de rayon R_{c} = 50 m pris à 72 km·h^{-1} = 20 m·s^{-1} : a_{N} = {{20^{2}|50}} = 8 m·s^{-2}" },
        ],
      ],
      minitest: [
        { id: "fr1", type: "calcul", niveau: "revision", gen: () => { const [kmh, v] = pick([[36, 10], [54, 15], [72, 20], [90, 25]]); const Rc = pick([25, 50, 100, 125]); return { enonce: `Une moto prend un virage de rayon de courbure ${Rc} m à ${kmh} km·h^{-1} constants. Calcule son accélération normale en m·s^{-2}.`, reponse: num((v * v) / Rc), unite: "m·s^{-2}", explication: `v = ${v} m·s^{-1}, a_{N} = {{v^{2}|R_{c}}} = {{${v * v}|${Rc}}} = ${fr((v * v) / Rc)} m·s^{-2}.` }; } },
        { id: "fr2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Dans un virage, le vecteur accélération pointe toujours :", options: ["vers l'intérieur du virage (côté concave)", "vers l'extérieur du virage", "dans le sens de la vitesse", "vers le haut"], correct: 0, explication: "La composante normale {{v^{2}|R_{c}}} est positive selon N⃗, dirigé vers la concavité.", pourquoi: { 1: "C'est l'impression ressentie par le passager (effet d'inertie), pas l'accélération.", 2: "Seulement sa composante tangentielle, et seulement si le mobile accélère." } },
          { enonce: "Un mobile parcourt une courbe à vitesse constante. Alors :", options: ["a⃗ est perpendiculaire à v⃗", "a⃗ = 0⃗", "a⃗ est parallèle à v⃗", "a⃗ est tangentielle"], correct: 0, explication: "{{dv/dt}} = 0 : il ne reste que la composante normale.", pourquoi: { 1: "Seulement sur une droite (R_{c} infini)." } },
        ] },
        { id: "fr3", type: "vf", niveau: "revision", variants: [
          { enonce: "Dans la base de Frenet, la composante tangentielle de l'accélération vaut {{dv/dt}}.", reponse: true, explication: "a⃗ = {{dv/dt}} T⃗ + {{v^{2}|R_{c}}} N⃗." },
          { enonce: "Le rayon de courbure d'une trajectoire rectiligne est nul.", reponse: false, explication: "Il est **infini** : une droite est un cercle de rayon infiniment grand, et l'accélération normale est nulle." },
        ] },
      ],
    },
    {
      id: "solide",
      titre: "Solide en translation ou en rotation autour d'un axe fixe",
      cartes: [
        [
          { t: "def", x: "Un [r]solide[/r] est un système **indéformable** : la distance entre deux quelconques de ses points ne change pas." },
          { t: "def", x: "[r]Translation[/r] : à chaque instant, tous les points du solide ont le **même vecteur vitesse**. Un segment du solide garde toujours la même direction." },
          { t: "expl", x: "Translation rectiligne (ascenseur), translation circulaire (nacelle de grande roue : chaque point décrit un cercle, mais la nacelle reste horizontale). Une translation n'est donc pas forcément rectiligne !" },
          { t: "def", x: "[r]Rotation autour d'un axe fixe[/r] Δ : chaque point M décrit un cercle centré sur l'axe, de rayon r (distance de M à l'axe). Tous les points ont la **même vitesse angulaire** ω." },
          { t: "formule", x: "v = r ω (la vitesse est proportionnelle à la distance à l'axe)" },
        ],
        [
          { t: "figure", svg: FIG_SOLIDE, legende: "À gauche, rotation : un point deux fois plus loin de l'axe va deux fois plus vite. À droite, translation circulaire : toutes les nacelles ont la même vitesse." },
          { t: "expl", x: "Conversion : N tours par minute correspondent à ω = {{2πN|60}} rad·s^{-1}." },
          { t: "formule", x: "Disque de rayon 10 cm à 3000 tr·min^{-1} : ω = {{2π × 3000|60}} = 100π ≈ 314 rad·s^{-1} et, au bord, v = 0,10 × 100π ≈ 31,4 m·s^{-1}" },
        ],
      ],
      minitest: [
        { id: "so1", type: "calcul", niveau: "revision", gen: () => { const N = pick([600, 1200, 1500, 3000, 6000]), r = pick([0.05, 0.1, 0.2, 0.5]); const k = (N / 30) * r; return { enonce: `Un disque de rayon ${fr(r)} m tourne à ${N} tr·min^{-1}. Calcule la vitesse d'un point du bord en m·s^{-1} (réponse exacte avec π, par exemple 10π).`, reponse: `${num(k)}π`, unite: "m·s^{-1}", explication: `ω = {{2π × ${N}|60}} = ${fr(N / 30)}π rad·s^{-1}, puis v = r ω = ${fr(r)} × ${fr(N / 30)}π = ${fr(k)}π ≈ ${fr(k * Math.PI, 2)} m·s^{-1}.` }; } },
        { id: "so2", type: "qcm", niveau: "revision", variants: [
          { enonce: "La nacelle d'une grande roue (qui reste toujours horizontale) est en :", options: ["translation circulaire", "rotation autour de l'axe de la roue", "translation rectiligne", "mouvement quelconque"], correct: 0, explication: "Elle garde son orientation : c'est une translation, et chacun de ses points décrit un cercle.", pourquoi: { 1: "En rotation, la nacelle se retournerait : un segment de la nacelle changerait de direction." } },
          { enonce: "Dans un solide en rotation autour d'un axe fixe, quelle grandeur est la même pour tous les points ?", options: ["la vitesse angulaire ω", "la vitesse v", "l'accélération", "le rayon de la trajectoire"], correct: 0, explication: "Tous les points tournent du même angle dans le même temps ; v = r ω dépend de r.", pourquoi: { 1: "v = r ω : plus un point est loin de l'axe, plus il va vite." } },
        ] },
        { id: "so3", type: "vf", niveau: "revision", variants: [
          { enonce: "Dans une translation, tous les points du solide ont le même vecteur vitesse à chaque instant.", reponse: true, explication: "C'est la définition de la translation." },
          { enonce: "Un solide en translation a forcément une trajectoire rectiligne.", reponse: false, explication: "Contre-exemple : la nacelle de grande roue (translation circulaire)." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Mouvement en coordonnées cartésiennes",
      enonce: [
        { t: "texte", x: "Dans un repère (O, u⃗_{x}, u⃗_{y}), un point M a pour coordonnées x(t) = 2t et y(t) = 4 − t^{2} (unités SI), pour t ≥ 0." },
        { t: "texte", x: "1) Calcule v⃗ et a⃗.\n2) Trouve l'équation de la trajectoire y en fonction de x.\n3) À quel instant M atteint-il l'axe (Ox) ? Quelle est alors sa vitesse ?" },
      ],
      corrige: [
        { t: "expl", x: "1) v⃗ = ẋ u⃗_{x} + ẏ u⃗_{y} = 2 u⃗_{x} − 2t u⃗_{y} ; a⃗ = −2 u⃗_{y} (accélération constante)." },
        { t: "expl", x: "2) t = {{x/2}}, donc y = 4 − {{x^{2}/4}} : c'est une parabole (normal, l'accélération est constante)." },
        { t: "figure", svg: FIG_EXO1, legende: "Trajectoire de t = 0 à t = 2 s et vitesse à l'arrivée sur l'axe (Ox)." },
        { t: "expl", x: "3) y = 0 pour t^{2} = 4, soit **t = 2 s** (t ≥ 0), en x = 4 m. Alors v⃗ = 2 u⃗_{x} − 4 u⃗_{y} et v = √(4 + 16) = √20 ≈ **4,47 m·s^{-1}**." },
        { t: "texte", x: "Vérification : d'après la trajectoire, x = 4 m donne bien y = 4 − 4 = 0." },
      ],
    },
    {
      titre: "Exercice 2 — Tir d'un ballon",
      enonce: [
        { t: "texte", x: "Un ballon est lancé depuis le sol avec une vitesse v_{0} = 12 m·s^{-1} faisant un angle α = 30° avec l'horizontale. On néglige les frottements (g = 9,81 m·s^{-2})." },
        { t: "texte", x: "1) Écris x(t) et z(t).\n2) Calcule la durée du vol, la flèche H et la portée L.\n3) Quel autre angle donnerait la même portée ?" },
      ],
      corrige: [
        { t: "expl", x: "1) a⃗ = g⃗ = −g u⃗_{z}. On intègre deux fois avec v⃗(0) = v⃗_{0} et M(0) = O : x(t) = v_{0} cos α t et z(t) = −{{1/2}} g t^{2} + v_{0} sin α t." },
        { t: "expl", x: "2) z = 0 pour t = 0 ou t_{vol} = {{2v_{0} sin α|g}} = {{2 × 12 × 0,5|9,81}} ≈ **1,22 s**." },
        { t: "expl", x: "Au sommet ż = 0 : H = {{v_{0}^{2} sin^{2} α|2g}} = {{144 × 0,25|19,62}} ≈ **1,83 m**. Portée : L = {{v_{0}^{2} sin 2α|g}} = {{144 × 0,866|9,81}} ≈ **12,7 m**." },
        { t: "expl", x: "3) sin 2α ne change pas si on remplace α par 90° − α : un tir à **60°** donne la même portée (mais une flèche plus haute)." },
        { t: "texte", x: "Vérification : x(t_{vol}) = 12 × cos 30° × 1,223 ≈ 12,7 m, c'est bien la portée." },
      ],
    },
    {
      titre: "Exercice 3 — Démarrage d'un manège",
      enonce: [
        { t: "texte", x: "Un siège de manège est à R = 5,0 m de l'axe. Au démarrage, θ(t) = {{1/2}} β t^{2} avec β = 0,20 rad·s^{-2}." },
        { t: "texte", x: "1) Exprime v⃗ et a⃗ dans la base polaire.\n2) Calcule v et les composantes de a⃗ à t = 5,0 s, puis la norme de a⃗." },
      ],
      corrige: [
        { t: "expl", x: "1) θ̇ = β t et θ̈ = β. Avec r = R constant : v⃗ = R β t u⃗_{θ} et a⃗ = −R β^{2} t^{2} u⃗_{r} + R β u⃗_{θ}." },
        { t: "expl", x: "2) À t = 5,0 s : θ̇ = 1,0 rad·s^{-1}, donc **v = 5,0 m·s^{-1}**. a_{r} = −5,0 × 1,0^{2} = **−5,0 m·s^{-2}** (vers l'axe) et a_{θ} = 5,0 × 0,20 = **1,0 m·s^{-2}** (vers l'avant)." },
        { t: "formule", x: "a = √(5,0^{2} + 1,0^{2}) = √26 ≈ 5,1 m·s^{-2}" },
        { t: "figure", svg: FIG_CIRC_NU, legende: "Comme sur ce schéma, a⃗ penche vers l'avant (v augmente) tout en pointant vers l'intérieur." },
        { t: "texte", x: "Vérification avec Frenet : {{dv/dt}} = R β = 1,0 m·s^{-2} et {{v^{2}/R}} = {{25|5,0}} = 5,0 m·s^{-2}. ✓" },
      ],
    },
    {
      titre: "Exercice 4 — La fourmi sur le disque",
      enonce: [
        { t: "texte", x: "Un disque tourne à vitesse angulaire constante ω = 0,50 rad·s^{-1}. Une fourmi part du centre et marche le long d'un rayon à vitesse constante v_{0} = 1,0 cm·s^{-1} par rapport au disque. Dans le référentiel du sol : r(t) = v_{0} t et θ(t) = ω t." },
        { t: "texte", x: "1) Exprime v⃗ et a⃗ en polaires.\n2) Calcule v et a à t = 4,0 s." },
      ],
      corrige: [
        { t: "expl", x: "1) ṙ = v_{0}, r̈ = 0, θ̇ = ω, θ̈ = 0. Donc v⃗ = v_{0} u⃗_{r} + v_{0} t ω u⃗_{θ}." },
        { t: "expl", x: "a⃗ = (0 − v_{0} t ω^{2}) u⃗_{r} + (2 v_{0} ω + 0) u⃗_{θ} = −v_{0} ω^{2} t u⃗_{r} + 2 v_{0} ω u⃗_{θ}." },
        { t: "expl", x: "2) À t = 4,0 s : v⃗ = 1,0 u⃗_{r} + 2,0 u⃗_{θ} (en cm·s^{-1}), donc **v = √5 ≈ 2,2 cm·s^{-1}**. a⃗ = −1,0 u⃗_{r} + 1,0 u⃗_{θ} (en cm·s^{-2}), donc **a = √2 ≈ 1,4 cm·s^{-2}**." },
        { t: "texte", x: "Remarque : la fourmi marche à vitesse constante sur le disque, et pourtant son accélération par rapport au sol n'est pas nulle. Le mouvement dépend du référentiel !" },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { const b = pick([1, 2, 3, 4]), w = pick([1, 2, 3]), t = pick([1, 2, 3]); return { enonce: `En polaires, un point a r(t) = ${b} t et θ(t) = ${w} t (SI). Calcule la composante radiale a_{r} de son accélération à t = ${t} s (en m·s^{-2}, avec son signe).`, reponse: `${-b * w * w * t}`, unite: "m·s^{-2}", explication: `a_{r} = r̈ − r θ̇^{2}. Ici r̈ = 0 et θ̇ = ${w}, donc a_{r} = −${b} t × ${w * w} = ${fr(-b * w * w * t)} m·s^{-2} à t = ${t} s. Piège : r̈ = 0 ne veut pas dire a_{r} = 0.` }; } },
    { id: "f2", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Pour un mouvement circulaire **uniforme** de rayon R, quelles affirmations sont vraies ?", options: ["a⃗ est perpendiculaire à v⃗.", "a = R ω^{2}.", "a⃗ = 0⃗ car la vitesse est constante.", "a⃗ est dirigée selon u⃗_{θ}."], correct: [0, 1], explication: "a⃗ = −R ω^{2} u⃗_{r} = −{{v^{2}/R}} u⃗_{r} : centripète, donc perpendiculaire à v⃗ (porté par u⃗_{θ}).", pourquoi: { 2: "La norme est constante mais pas la direction.", 3: "C'est la composante tangentielle, nulle si le mouvement est uniforme." } },
      { enonce: "Quelles affirmations sont vraies pour la base polaire ?", options: ["{{du⃗_{r}|dt}} = θ̇ u⃗_{θ}", "La composante orthoradiale de a⃗ est 2ṙ θ̇ + r θ̈.", "La composante radiale de v⃗ est r θ̇.", "La base est fixe si r est constant."], correct: [0, 1], explication: "v⃗ = ṙ u⃗_{r} + r θ̇ u⃗_{θ} et a⃗ = (r̈ − r θ̇^{2}) u⃗_{r} + (2ṙ θ̇ + r θ̈) u⃗_{θ}.", pourquoi: { 2: "r θ̇ est la composante **orthoradiale** (sur u⃗_{θ}).", 3: "La base tourne dès que θ change, même si r est constant (mouvement circulaire)." } },
    ] },
    { id: "f3", type: "calcul", niveau: "comprehension", gen: () => { const v0 = pick([7, 14, 9.8]), al = pick([15, 45, 75]); const L = (v0 * v0 * Math.sin(rad(2 * al))) / 9.8; return { enonce: `Un projectile est lancé du sol à ${fr(v0)} m·s^{-1} avec un angle de ${al}° au-dessus de l'horizontale (g = 9,8 m·s^{-2}, sans frottement). Calcule sa portée en m.`, reponse: num(L, 6), unite: "m", explication: `L = {{v_{0}^{2} sin 2α|g}} = {{${fr(v0 * v0)} × sin ${2 * al}°|9,8}} = ${fr(L)} m. ${al !== 45 ? `Remarque : ${90 - al}° donnerait la même portée (sin 2α identique).` : "C'est la portée maximale pour cette vitesse."}` }; } },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => retry(() => { const [aT, aN, n] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [12, 5, 13], [8, 6, 10]]); const t = R(1, 4); const v = aT * t, Rr = (v * v) / aN; if (!isDec(Rr, 2) || Rr > 200) return null; return { enonce: `Un point parcourt un cercle de rayon R = ${fr(Rr)} m ; sa vitesse augmente selon v(t) = ${aT} t (SI). Calcule la norme de son accélération à t = ${t} s, en m·s^{-2}.`, reponse: `${n}`, unite: "m·s^{-2}", explication: `Tangentielle : {{dv/dt}} = ${aT} m·s^{-2}. Normale : {{v^{2}/R}} = {{${v}^{2}|${fr(Rr)}}} = ${aN} m·s^{-2}. Norme : √(${aT}^{2} + ${aN}^{2}) = ${n} m·s^{-2}. Piège : ce n'est pas seulement {{dv/dt}}.` }; }) },
    { id: "f5", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Si la norme de la vitesse est constante, l'accélération est nulle.", reponse: false, explication: "Contre-exemple : le mouvement circulaire uniforme, où a = {{v^{2}/R}}." },
      { enonce: "Si la norme de la vitesse est constante (et non nulle), a⃗ est perpendiculaire à v⃗.", reponse: true, explication: "v^{2} = v⃗·v⃗ est constant, donc sa dérivée 2 a⃗·v⃗ est nulle." },
      { enonce: "Si l'accélération est nulle à chaque instant, le mouvement est rectiligne uniforme (ou M est immobile).", reponse: true, explication: "a⃗ = 0⃗ entraîne v⃗ constant : direction et norme fixes." },
      { enonce: "En polaires, si θ̇ est constant et r constant, l'accélération est nulle.", reponse: false, explication: "a⃗ = −r θ̇^{2} u⃗_{r} ≠ 0⃗ : c'est le mouvement circulaire uniforme." },
    ] },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => retry(() => { const lam = pick([0, 30, 45, 50, 60]); const v = safeRound(((2 * Math.PI * 6.4e6) / 86400) * Math.cos(rad(lam)), 0); if (v === null) return null; return { enonce: `La Terre tourne autour de l'axe des pôles en 24 h (on prend R_{T} = 6400 km). Calcule la vitesse, dans le référentiel géocentrique, d'un point du sol à la latitude ${lam}°, en m·s^{-1} arrondie à l'unité.`, reponse: `${v}`, unite: "m·s^{-1}", explication: `Rotation autour d'un axe fixe : v = r ω avec ω = {{2π|86 400 s}} et r = R_{T} cos λ (distance à l'**axe**, pas au centre). v = 6,4 × 10^{6} × cos ${lam}° × {{2π|86 400}} ≈ ${v} m·s^{-1}.` }; }) },
    { id: "f7", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque grandeur (coordonnées polaires) à son expression.", paires: [["vitesse radiale", "dr/dt"], ["vitesse orthoradiale", "r·dθ/dt"], ["accélération radiale", "d²r/dt² − r(dθ/dt)²"], ["accélération orthoradiale", "2(dr/dt)(dθ/dt) + r·d²θ/dt²"]], explication: "v⃗ = ṙ u⃗_{r} + r θ̇ u⃗_{θ} et a⃗ = (r̈ − r θ̇^{2}) u⃗_{r} + (2ṙ θ̇ + r θ̈) u⃗_{θ}." },
      { enonce: "Relie chaque mouvement à son accélération.", paires: [["rectiligne uniforme", "nulle"], ["circulaire uniforme", "centripète, de norme v²/R"], ["chute libre", "constante, égale à g"], ["circulaire accéléré", "composantes normale et tangentielle"]], explication: "Seul le mouvement rectiligne uniforme a une accélération nulle." },
    ] },
    { id: "f8", type: "calcul", niveau: "comprehension", gen: () => { const v = pick([10, 15, 20, 25]), a = pick([1, 2, 2.5, 4, 5]); return { enonce: `Une voiture B passe à vitesse constante ${v} m·s^{-1} devant une voiture A arrêtée. Au même instant, A démarre avec une accélération constante de ${fr(a)} m·s^{-2}. Au bout de combien de temps (en s) A rattrape-t-elle B ?`, reponse: num((2 * v) / a), unite: "s", explication: `x_{A} = {{1/2}} a t^{2} et x_{B} = v t. x_{A} = x_{B} pour t = 0 ou t = {{2v/a}} = {{${2 * v}|${fr(a)}}} = ${fr((2 * v) / a)} s. À cet instant, A roule à 2v : deux fois plus vite que B.` }; } },
  ],
  verifications: [
    "Expressions polaires de v⃗ et a⃗ vérifiées par dérivation numérique de trajectoires (r(t), θ(t)) quelconques (script Python).",
    "Formules de flèche, portée et durée de vol vérifiées par intégration numérique du tir (script).",
    "Base de Frenet : a_{T} = {{dv/dt}} et a_{N} = {{v^{2}|R_{c}}} vérifiés numériquement sur une ellipse (script).",
    "Corrigés des 4 exercices recalculés (√20 ≈ 4,47 ; H ≈ 1,83 m ; L ≈ 12,7 m ; √26 ≈ 5,1 ; √5 ; √2).",
    "Chaque générateur tiré des dizaines de fois et comparé à un calcul indépendant ; arrondis demandés loin des frontières d'arrondi.",
    "Schémas : parabole et cercle osculateur tracés à partir des formules exactes.",
  ],
  imprecisions: [
    "La base de Frenet n'est pas explicitement citée dans toutes les versions du programme 2021 de MPSI-PTSI ; elle est présentée ici comme un outil (accélérations tangentielle et normale), à vérifier selon l'enseignant.",
    "Les coordonnées sphériques sont seulement évoquées (déplacement élémentaire), comme le demande le programme ; les expressions de v⃗ et a⃗ en sphériques ne sont pas au programme.",
  ],
};
