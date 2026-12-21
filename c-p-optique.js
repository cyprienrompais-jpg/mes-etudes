// CPGE — Étape 1 (Physique-chimie, MPSI et PTSI) : Formation des images (optique géométrique).
// Contenu rédigé par Claude à partir du programme officiel 2021 (partie « Formation des images »). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const fr = (x, d = 6) => String(+(+x).toFixed(d)).replace("-", "−").replace(".", ",");
const num = (x, d = 6) => String(+(+x).toFixed(d)).replace(".", ","); // réponse « calcul » (signe - ASCII)
const deg = (r) => (r * 180) / Math.PI;
const rad = (d) => (d * Math.PI) / 180;
// arrondi « sûr » : null si la valeur tombe trop près d'une frontière d'arrondi (on retire alors un autre tirage)
const safeRound = (x, d) => { const s = x * 10 ** d; const f = s - Math.floor(s); return Math.abs(f - 0.5) < 0.06 ? null : Math.round(s) / 10 ** d; };
const retry = (g) => { for (let k = 0; k < 200; k++) { const v = g(); if (v) return v; } throw new Error("tirage impossible"); };

// ---------- Dessin SVG (fond noir de l'appli : traits blancs, couleurs de la charte) ----------
const W = "#fff", BL = "#4ea4ff", OR = "#ffa53a", VE = "#35d07f", RO = "#ff5a5a", VI = "#c792ff";
const r1 = (v) => Math.round(v * 10) / 10;
const ln = (x1, y1, x2, y2, c = W, w = 2, d = "") => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const tx = (x, y, s, c = W, a = "middle", sz = 13) => `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" font-size="${sz}" font-family="sans-serif" text-anchor="${a}">${s}</text>`;
const head = (x, y, ang, c, h = 9, s = 4.5) => { const bx = x - h * Math.cos(ang), by = y - h * Math.sin(ang); return `<polygon points="${r1(x)},${r1(y)} ${r1(bx + s * Math.sin(ang))},${r1(by - s * Math.cos(ang))} ${r1(bx - s * Math.sin(ang))},${r1(by + s * Math.cos(ang))}" fill="${c}"/>`; };
const arrow = (x1, y1, x2, y2, c = W, w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1); return ln(x1, y1, x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a), c, w) + head(x2, y2, a, c); };
// rayon avec une flèche au milieu (sens de propagation)
const ray = (x1, y1, x2, y2, c = OR, w = 2, d = "") => { const a = Math.atan2(y2 - y1, x2 - x1); const mx = (x1 + x2) / 2 + 5 * Math.cos(a), my = (y1 + y2) / 2 + 5 * Math.sin(a); return ln(x1, y1, x2, y2, c, w, d) + (d ? "" : head(mx, my, a, c, 8, 4)); };
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
// point à la distance r de (cx, cy), angle t en degrés mesuré depuis la verticale montante, sens horaire à l'écran
const pt = (cx, cy, r, t) => [cx + r * Math.sin(rad(t)), cy - r * Math.cos(rad(t))];
const arc = (cx, cy, r, t0, t1, c = W) => { const p = []; for (let k = 0; k <= 16; k++) p.push(pt(cx, cy, r, t0 + ((t1 - t0) * k) / 16).map(r1).join(",")); return `<polyline points="${p.join(" ")}" fill="none" stroke="${c}" stroke-width="1.5"/>`; };
const lens = (x, y0, hh, conv, c = W) => ln(x, y0 - hh, x, y0 + hh, c, 2.5) + (conv
  ? `<polyline points="${x - 6},${y0 - hh + 7} ${x},${y0 - hh} ${x + 6},${y0 - hh + 7}" fill="none" stroke="${c}" stroke-width="2.5"/><polyline points="${x - 6},${y0 + hh - 7} ${x},${y0 + hh} ${x + 6},${y0 + hh - 7}" fill="none" stroke="${c}" stroke-width="2.5"/>`
  : `<polyline points="${x - 6},${y0 - hh - 7} ${x},${y0 - hh} ${x + 6},${y0 - hh - 7}" fill="none" stroke="${c}" stroke-width="2.5"/><polyline points="${x - 6},${y0 + hh + 7} ${x},${y0 + hh} ${x + 6},${y0 + hh + 7}" fill="none" stroke="${c}" stroke-width="2.5"/>`);

// Réfraction / réflexion sur un dioptre plan horizontal, milieu 1 en haut, angles calculés par Snell-Descartes.
function snellFig(n1, n2, i1, lab1, lab2) {
  const Wd = 320, Hd = 220, ix = 160, iy = 110, L = 105;
  const s2 = (n1 * Math.sin(rad(i1))) / n2;
  let b = `<rect x="0" y="${iy}" width="${Wd}" height="${Hd - iy}" fill="${BL}" fill-opacity="0.12"/>` + ln(0, iy, Wd, iy) + ln(ix, 12, ix, Hd - 12, W, 1.5, "5 4");
  const [sx, sy] = pt(ix, iy, L, -i1), [rx, ry] = pt(ix, iy, L, i1);
  b += ray(sx, sy, ix, iy, OR) + ray(ix, iy, rx, ry, OR, 1.5) + arc(ix, iy, 34, -i1, 0) + arc(ix, iy, 40, 0, i1);
  b += tx(...pt(ix, iy, 50, -i1 / 2), "i₁", OR) + tx(...pt(ix, iy, 56, i1 / 2), "r", OR);
  if (s2 <= 1) { const i2 = deg(Math.asin(s2)); const [tx2, ty2] = pt(ix, iy, L, 180 - i2); b += ray(ix, iy, tx2, ty2, VE) + arc(ix, iy, 36, 180 - i2, 180) + tx(...pt(ix, iy + 5, 52, 180 - i2 / 2), "i₂", VE); }
  b += tx(8, iy - 10, lab1, W, "start") + tx(8, iy + 22, lab2, W, "start") + tx(ix + 6, 24, "normale", W, "start", 11) + tx(ix + 6, iy - 6, "I", W, "start", 12);
  return svg(Wd, Hd, b);
}

// Construction de l'image d'un objet AB par une lentille mince (calculs exacts : relation de conjugaison).
// f, a = OA, h = AB en unités ; kx, ky : pixels par unité ; xO, y0 : position de O ; hh : demi-hauteur de la lentille.
function lensFig({ f, a, h, kx, ky, xO, y0, hh, Wd = 320, Hd, labA = 1 }) {
  const ap = (f * a) / (f + a), hp = (h * ap) / a, real = ap > 0;
  const X = (u) => xO + kx * u, Y = (v) => y0 - ky * v;
  const B = [X(a), Y(h)], Bp = [X(ap), Y(hp)];
  let s = ln(4, y0, Wd - 4, y0, W, 1, "6 4") + lens(xO, y0, hh, f > 0);
  const end = (P, d) => { let t = (Wd - 6 - P[0]) / d[0]; let E = [P[0] + t * d[0], P[1] + t * d[1]]; if (E[1] < 6 || E[1] > Hd - 6) { const yl = E[1] < 6 ? 6 : Hd - 6; t = (yl - P[1]) / d[1]; E = [P[0] + t * d[0], yl]; } return E; };
  const cols = [OR, BL, VE];
  [[xO, B[1]], [xO, y0], [xO, Bp[1]]].forEach((P, k) => {
    s += ray(B[0], B[1], P[0], P[1], cols[k]);
    const d = real ? [Bp[0] - P[0], Bp[1] - P[1]] : [P[0] - Bp[0], P[1] - Bp[1]];
    const E = end(P, d); s += ray(P[0], P[1], E[0], E[1], cols[k]);
    if (!real) s += ln(P[0], P[1], Bp[0], Bp[1], cols[k], 1.2, "4 3");
  });
  s += arrow(B[0], y0, B[0], B[1], OR, 3) + (real ? arrow(Bp[0], y0, Bp[0], Bp[1], VI, 3) : ln(Bp[0], y0, Bp[0], Bp[1] + (hp > 0 ? 8 : -8), VI, 2.5, "5 3") + head(Bp[0], Bp[1], hp > 0 ? -Math.PI / 2 : Math.PI / 2, VI));
  const below = (v) => (v > 0 ? y0 + 16 : y0 - 7);
  s += tx(B[0], below(h), "A", OR) + tx(B[0], B[1] + (h > 0 ? -6 : 16), "B", OR);
  s += tx(Bp[0], below(hp), "A'", VI) + tx(Bp[0], Bp[1] + (hp > 0 ? -6 : 16), "B'", VI);
  const xF = X(-f), xFp = X(f);
  s += `<circle cx="${r1(xF)}" cy="${y0}" r="3" fill="${W}"/><circle cx="${r1(xFp)}" cy="${y0}" r="3" fill="${W}"/>` + tx(xF, y0 + 16 * labA, "F") + tx(xFp, y0 + 16 * labA, "F'") + tx(xO + 9, y0 + 15, "O", W, "start");
  return svg(Wd, Hd, s);
}

// Lunette afocale : rayons inclinés d'un angle alpha, F1' = F2 (calculs géométriques exacts).
function lunetteFig() {
  const y0 = 100, x1 = 30, f1 = 160, f2 = 40, x2 = x1 + f1 + f2, al = rad(8), Wd = 320;
  const P = [x1 + f1, y0 + f1 * Math.tan(al)];
  let s = ln(4, y0, Wd - 4, y0, W, 1, "6 4") + lens(x1, y0, 42, true) + lens(x2, y0, 42, true);
  [-22, 0, 22].forEach((dy, k) => {
    const c = [OR, BL, VE][k], yk = y0 + dy, ys = yk - x1 * Math.tan(al);
    s += ray(0, ys, x1, yk, c) + ray(x1, yk, P[0], P[1], c);
    const y2 = P[1] + ((P[1] - yk) * f2) / f1; s += ray(P[0], P[1], x2, y2, c);
    const sl = (y0 - P[1]) / f2; s += ray(x2, y2, Wd - 6, y2 + sl * (Wd - 6 - x2), c);
  });
  s += `<circle cx="${P[0]}" cy="${y0}" r="3" fill="${W}"/>` + tx(P[0], y0 - 8, "F₁' = F₂", W, "middle", 12);
  s += tx(x1, y0 - 50, "L₁", W) + tx(x2, y0 - 50, "L₂", W) + tx(x1 + 8, y0 + 60, "objectif", W, "middle", 11) + tx(x2, y0 + 60, "oculaire", W, "middle", 11);
  s += tx(14, y0 - 24, "α", OR) + tx(Wd - 16, y0 - 34, "α'", OR);
  return svg(Wd, 175, s);
}

const FIG_SNELL = snellFig(1, 1.5, 40, "air  n₁ = 1,00", "verre  n₂ = 1,50");
const FIG_TOTALE = (() => {
  const Wd = 320, Hd = 200, iy = 60, S = [50, 185]; const il = deg(Math.asin(1 / 1.5));
  let s = `<rect x="0" y="${iy}" width="${Wd}" height="${Hd - iy}" fill="${BL}" fill-opacity="0.12"/>` + ln(0, iy, Wd, iy);
  const hit = (i) => [S[0] + (S[1] - iy) * Math.tan(rad(i)), iy];
  const I1 = hit(20), I2 = hit(il), I3 = hit(58);
  s += ray(S[0], S[1], ...I1, BL) + ray(...I1, ...pt(...I1, 55, deg(Math.asin(1.5 * Math.sin(rad(20))))), BL) + ln(...I1, I1[0] + 30 * Math.tan(rad(20)), iy + 30, BL, 1, "3 3");
  s += ray(S[0], S[1], ...I2, VE) + ray(...I2, I2[0] + 50, iy - 1.5, VE);
  s += ray(S[0], S[1], ...I3, OR) + ray(...I3, I3[0] + 100 * Math.tan(rad(58)) * 0.6, iy + 60, OR);
  s += `<circle cx="${S[0]}" cy="${S[1]}" r="3.5" fill="${W}"/>` + tx(S[0] - 8, S[1] - 4, "S", W, "end");
  s += tx(8, iy - 10, "air  n = 1,00", W, "start") + tx(Wd - 8, Hd - 10, "verre  n = 1,50", W, "end");
  s += tx(I1[0] - 26, iy - 34, "réfracté", BL, "middle", 11) + tx(I2[0] + 18, iy - 10, "rasant", VE, "start", 11) + tx(I3[0] - 10, iy + 80, "réflexion totale", OR, "end", 11);
  return svg(Wd, Hd, s);
})();
const FIG_FIBRE = (() => {
  const Wd = 320, top = 55, bot = 115, xe = 30, th = 30, r = deg(Math.asin(Math.sin(rad(th)) / 1.5));
  let s = `<rect x="${xe}" y="25" width="${Wd - xe}" height="120" fill="${VI}" fill-opacity="0.15"/><rect x="${xe}" y="${top}" width="${Wd - xe}" height="${bot - top}" fill="${BL}" fill-opacity="0.2"/>` + ln(xe, 25, xe, 145) + ln(xe, top, Wd, top, W, 1) + ln(xe, bot, Wd, bot, W, 1) + ln(0, 85, Wd, 85, W, 1, "5 4");
  const t = Math.tan(rad(r)); let P = [xe, 85];
  s += ray(xe - 26 / Math.tan(rad(th)) * 0 - 40, 85 + 40 * Math.tan(rad(th)), xe, 85, OR);
  let up = true; for (let k = 0; k < 4; k++) { const yt = up ? top : bot; let x = P[0] + Math.abs(P[1] - yt) / t; let y = yt; if (x > Wd - 4) { y = P[1] + (up ? -1 : 1) * (Wd - 4 - P[0]) * t; x = Wd - 4; } s += ray(P[0], P[1], x, y, OR); P = [x, y]; up = !up; if (x >= Wd - 4) break; }
  s += arc(xe, 85, 22, 270 - th, 270, W).replace("polyline", "polyline") + tx(8, 80, "θ", OR, "start");
  s += tx(Wd - 6, 40, "gaine  n_g", VI, "end", 12) + tx(Wd - 6, 100, "cœur  n_c", BL, "end", 12);
  return svg(Wd, 155, s);
})();
const FIG_MIROIR = (() => {
  const Wd = 320, Hd = 180, xm = 170, A = [95, 95], Ap = [245, 95];
  let s = ln(xm, 20, xm, 165, W, 3); for (let y = 24; y < 165; y += 12) s += ln(xm, y, xm + 9, y - 9, W, 1);
  [40, 150].forEach((yi, k) => { const c = k ? BL : OR; const d = [xm - Ap[0], yi - Ap[1]]; const t = (20 - xm) / d[0]; s += ray(A[0], A[1], xm, yi, c) + ray(xm, yi, xm + t * d[0], yi + t * d[1], c) + ln(xm, yi, Ap[0], Ap[1], c, 1.2, "4 3"); });
  s += `<circle cx="${A[0]}" cy="${A[1]}" r="4" fill="${OR}"/><circle cx="${Ap[0]}" cy="${Ap[1]}" r="4" fill="${VI}"/>` + tx(A[0] + 2, A[1] + 20, "A (objet)", OR) + tx(Ap[0] + 4, Ap[1] + 20, "A' (image)", VI) + ln(A[0], A[1], Ap[0], Ap[1], W, 1, "2 4");
  s += tx(xm, 14, "miroir", W, "middle", 12);
  return svg(Wd, Hd, s);
})();
const FIG_LENTILLES = (() => {
  const y0 = 70; let s = ln(4, y0, 156, y0, W, 1, "6 4") + ln(164, y0, 316, y0, W, 1, "6 4") + lens(80, y0, 45, true) + lens(240, y0, 45, false);
  for (const [x, l] of [[35, "F"], [125, "F'"], [195, "F'"], [285, "F"]]) s += `<circle cx="${x}" cy="${y0}" r="3" fill="${W}"/>` + tx(x, y0 + 18, l);
  s += tx(88, y0 + 18, "O", W, "start") + tx(248, y0 + 18, "O", W, "start") + tx(80, 140, "convergente", VE) + tx(240, 140, "divergente", RO) + tx(80, 155, "f' > 0", VE, "middle", 12) + tx(240, 155, "f' < 0", RO, "middle", 12);
  return svg(320, 165, s);
})();
const FIG_CONV = lensFig({ f: 2, a: -3, h: 1, kx: 30, ky: 28, xO: 110, y0: 70, hh: 66, Hd: 150 });
const FIG_DIV = lensFig({ f: -3, a: -4.5, h: 1.25, kx: 30, ky: 40, xO: 190, y0: 105, hh: 62, Hd: 160 });
const FIG_LOUPE = lensFig({ f: 3, a: -2, h: 1, kx: 24, ky: 26, xO: 220, y0: 115, hh: 90, Hd: 195 });
const FIG_EXO2 = lensFig({ f: 20, a: -30, h: 2, kx: 3.2, ky: 13, xO: 112, y0: 65, hh: 58, Hd: 135 });
const FIG_LUNETTE = lunetteFig();
const FIG_OEIL = (() => {
  const y0 = 80, xc = 110, xr = 200;
  let s = `<ellipse cx="160" cy="${y0}" rx="70" ry="58" fill="none" stroke="${W}" stroke-width="1.5"/>` + `<path d="M ${xr - 8} ${y0 - 45} Q ${xr + 22} ${y0} ${xr - 8} ${y0 + 45}" fill="none" stroke="${RO}" stroke-width="3"/>` + lens(xc, y0, 32, true, BL) + ln(4, y0, 316, y0, W, 1, "6 4");
  const xf = xr + 6; [-22, 0, 22].forEach((dy) => { s += ray(8, y0 + dy, xc, y0 + dy, OR) + ray(xc, y0 + dy, xf, y0, OR); });
  s += tx(xc, y0 - 44, "cristallin", BL, "middle", 12) + tx(xr + 34, y0 - 40, "rétine", RO, "start", 12) + tx(160, 160, "œil au repos : objet à l'infini net", W, "middle", 12);
  return svg(320, 168, s);
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "objet (A, B) et lumière incidente" }, { c: "v", x: "image (A', B')" }];

export default {
  id: "p-optique",
  module: "cpge",
  matiere: "Physique-chimie",
  titre: "Formation des images (optique géométrique)",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 1,
  prerequis: ["Niveau bac : lentille mince convergente, relation de conjugaison, grandissement", "Niveau bac : fonctions sinus et arcsinus à la calculatrice"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Pourquoi voit-on son reflet dans un miroir ? Comment une loupe grossit-elle ? Comment ton œil, un appareil photo ou une lunette forment-ils une image nette ? L'**optique géométrique** répond à ces questions avec un seul outil : le **rayon lumineux**." },
    { t: "intro", x: "C'est le premier chapitre de physique de prépa : il est court, très visuel, et il sert d'entraînement aux mesures algébriques, aux constructions et aux petits angles, que tu retrouveras partout ensuite." },
    { t: "liste", items: ["Connaître le modèle du rayon lumineux et l'indice d'un milieu", "Appliquer les lois de Snell-Descartes", "Prévoir une réflexion totale (fibre optique)", "Trouver l'image donnée par un miroir plan", "Construire l'image donnée par une lentille mince", "Utiliser les relations de conjugaison et de grandissement", "Modéliser l'œil, l'appareil photo et la lunette astronomique"] },
  ],
  notions: [
    {
      id: "lumiere",
      titre: "Sources lumineuses, indice et rayon lumineux",
      cartes: [
        [
          { t: "def", x: "La lumière est une onde électromagnétique. Dans le vide, elle se propage à la vitesse [r]c = 3,00 × 10^{8} m·s^{-1}[/r]. La lumière **visible** a une longueur d'onde dans le vide λ_{0} comprise entre environ **400 nm** (violet) et **800 nm** (rouge)." },
          { t: "def", x: "Dans un milieu transparent, la lumière va moins vite. L'[r]indice[/r] du milieu est [r]n = {{c/v}}[/r], où v est la vitesse de la lumière dans le milieu. On a toujours n ≥ 1." },
          { t: "cases", items: ["vide : n = 1 exactement", "air : n ≈ 1,00", "eau : n ≈ 1,33", "verre : n ≈ 1,5", "diamant : n ≈ 2,4"] },
          { t: "expl", x: "Quand la lumière entre dans un milieu, sa **fréquence ne change pas**, mais sa longueur d'onde diminue : λ = {{λ_{0}/n}}." },
          { t: "formule", x: "Laser rouge (λ_{0} = 633 nm) dans l'eau : v = {{3,00 × 10^{8}|1,33}} ≈ 2,26 × 10^{8} m·s^{-1} et λ = {{633|1,33}} ≈ 476 nm" },
          { t: "expl", x: "L'indice dépend un peu de la longueur d'onde : c'est la **dispersion**. Dans le verre, n est plus grand pour le bleu que pour le rouge ; c'est ce qui permet à un prisme de décomposer la lumière blanche." },
        ],
        [
          { t: "def", x: "[r]Spectres des sources[/r] : une lampe à incandescence ou le Soleil donnent un spectre **continu** (lumière blanche) ; une lampe spectrale (sodium, mercure…) donne un spectre de **raies** ; un laser émet une lumière quasi **monochromatique** (une seule longueur d'onde)." },
          { t: "expl", x: "Modèle utilisé dans tout le chapitre : la **source ponctuelle monochromatique** (un point qui émet une seule longueur d'onde)." },
          { t: "def", x: "[r]Approximation de l'optique géométrique[/r] : si les ouvertures et obstacles sont très grands devant la longueur d'onde, on peut décrire la lumière par des **rayons lumineux**, des lignes qui indiquent le sens de propagation." },
          { t: "liste", items: ["Dans un milieu transparent, homogène et isotrope, les rayons sont des **droites**.", "Les rayons sont **indépendants** : deux faisceaux qui se croisent ne se gênent pas.", "**Retour inverse** : un trajet suivi dans un sens peut être suivi dans l'autre sens."] },
          { t: "expl", x: "Si l'ouverture devient comparable à λ (fente de quelques micromètres), la lumière s'étale : c'est la **diffraction**, et le modèle du rayon ne suffit plus." },
        ],
      ],
      minitest: [
        { id: "lu1", type: "calcul", niveau: "revision", gen: () => { const n = pick([1.2, 1.25, 1.5, 1.6, 2, 2.4]); const v = 3 / n; return { enonce: `Un milieu a pour indice n = ${fr(n)}. Calcule la vitesse de la lumière dans ce milieu, en 10^{8} m·s^{-1} (c = 3,00 × 10^{8} m·s^{-1}).`, reponse: num(v), unite: "× 10^{8} m·s^{-1}", explication: `v = {{c/n}} = {{3,00 × 10^{8}|${fr(n)}}} = ${fr(v)} × 10^{8} m·s^{-1}.` }; } },
        { id: "lu2", type: "calcul", niveau: "revision", gen: () => retry(() => { const n = pick([1.25, 1.5, 1.6]); const l = R(250, 600); const l0 = n * l; if (Math.abs(l0 - Math.round(l0)) > 1e-9 || l0 < 400 || l0 > 780) return null; return { enonce: `Une radiation de longueur d'onde dans le vide λ_{0} = ${Math.round(l0)} nm entre dans un verre d'indice n = ${fr(n)}. Quelle est sa longueur d'onde λ dans le verre, en nm ?`, reponse: `${l}`, unite: "nm", explication: `La fréquence ne change pas, donc λ = {{λ_{0}/n}} = {{${Math.round(l0)}|${fr(n)}}} = ${l} nm.` }; }) },
        { id: "lu3", type: "vf", niveau: "revision", variants: [
          { enonce: "Quand la lumière passe de l'air à l'eau, sa fréquence diminue.", reponse: false, explication: "La fréquence est fixée par la source : elle ne change pas. C'est la vitesse et la longueur d'onde qui diminuent (λ = {{λ_{0}/n}})." },
          { enonce: "Le modèle du rayon lumineux est valable si les ouvertures sont très grandes devant la longueur d'onde.", reponse: true, explication: "C'est l'approximation de l'optique géométrique ; sinon il faut tenir compte de la diffraction." },
          { enonce: "Un verre peut avoir un indice n = 0,8.", reponse: false, explication: "n = {{c/v}} avec v ≤ c dans un milieu matériel transparent usuel : n ≥ 1." },
        ] },
      ],
    },
    {
      id: "snell",
      titre: "Lois de Snell-Descartes",
      cartes: [
        [
          { t: "def", x: "Un rayon arrive sur la surface de séparation de deux milieux (un **dioptre**) au point I. Les angles se mesurent **par rapport à la normale** (la droite perpendiculaire à la surface en I), jamais par rapport à la surface." },
          { t: "figure", svg: FIG_SNELL, legende: "Rayon incident (avec l'angle i_{1}), rayon réfléchi (angle r) et rayon réfracté (angle i_{2}). Angles calculés pour i_{1} = 40°." },
          { t: "def", x: "[r]1re loi[/r] : les rayons réfléchi et réfracté sont dans le **plan d'incidence** (plan qui contient le rayon incident et la normale)." },
          { t: "def", x: "[r]Réflexion[/r] : r = i_{1} (le rayon réfléchi est le symétrique du rayon incident par rapport à la normale)." },
          { t: "def", x: "[r]Réfraction[/r] : [r]n_{1} sin i_{1} = n_{2} sin i_{2}[/r]." },
        ],
        [
          { t: "expl", x: "Si n_{2} > n_{1} (milieu 2 plus réfringent), alors sin i_{2} < sin i_{1} : le rayon réfracté **se rapproche** de la normale." },
          { t: "expl", x: "Si n_{2} < n_{1}, le rayon réfracté **s'éloigne** de la normale." },
          { t: "formule", x: "Air → verre, i_{1} = 30°, n_{2} = 1,5 : sin i_{2} = {{1 × sin 30°|1,5}} = {{0,5|1,5}} ≈ 0,333, donc i_{2} ≈ 19,5°" },
          { t: "expl", x: "En incidence normale (i_{1} = 0), le rayon traverse sans être dévié : i_{2} = 0." },
          { t: "expl", x: "À chaque dioptre, une partie de la lumière est toujours réfléchie (c'est pour cela qu'on voit son reflet dans une vitre)." },
        ],
      ],
      minitest: [
        { id: "sn1", type: "calcul", niveau: "revision", gen: () => retry(() => { const n2 = pick([1.33, 1.5, 1.6]); const i1 = pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 70]); const i2 = safeRound(deg(Math.asin(Math.sin(rad(i1)) / n2)), 0); if (i2 === null) return null; return { enonce: `Un rayon passe de l'air (n_{1} = 1,00) dans un milieu d'indice n_{2} = ${fr(n2)}, avec un angle d'incidence i_{1} = ${i1}°. Calcule l'angle de réfraction i_{2} en degrés, arrondi à l'unité.`, reponse: `${i2}`, unite: "°", explication: `sin i_{2} = {{n_{1} sin i_{1}|n_{2}}} = {{sin ${i1}°|${fr(n2)}}} ≈ ${fr(Math.sin(rad(i1)) / n2, 3)}, d'où i_{2} ≈ ${i2}°. On a bien i_{2} < i_{1} : le rayon se rapproche de la normale.` }; }) },
        { id: "sn2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Un rayon passe du verre (n = 1,5) à l'air (n = 1,0). Le rayon réfracté :", options: ["s'éloigne de la normale", "se rapproche de la normale", "n'est pas dévié", "est forcément réfléchi"], correct: 0, explication: "n_{2} < n_{1}, donc sin i_{2} = {{n_{1}|n_{2}}} sin i_{1} > sin i_{1} : i_{2} > i_{1}.", pourquoi: { 1: "C'est le cas inverse (passage vers un milieu plus réfringent).", 3: "La réflexion totale n'arrive qu'au-delà d'un angle limite, pas toujours." } },
          { enonce: "Un rayon arrive sur un miroir avec un angle de 35° par rapport à la **surface** du miroir. L'angle de réflexion (par rapport à la normale) vaut :", options: ["55°", "35°", "70°", "110°"], correct: 0, explication: "Par rapport à la normale, l'angle d'incidence vaut 90° − 35° = 55°, et r = i.", pourquoi: { 1: "Piège : les angles se mesurent par rapport à la normale, pas à la surface." } },
        ] },
        { id: "sn3", type: "vf", niveau: "revision", variants: [
          { enonce: "La loi de la réfraction s'écrit n_{1} sin i_{1} = n_{2} sin i_{2}.", reponse: true, explication: "C'est la 2e loi de Snell-Descartes pour la réfraction." },
          { enonce: "La loi de la réfraction s'écrit n_{1} i_{2} = n_{2} i_{1}.", reponse: false, explication: "Ce sont les **sinus** des angles qui interviennent, et chaque indice est associé à l'angle de son milieu : n_{1} sin i_{1} = n_{2} sin i_{2}." },
          { enonce: "Le rayon réfléchi est dans le plan d'incidence.", reponse: true, explication: "1re loi de Snell-Descartes : réfléchi et réfracté sont dans le plan d'incidence." },
        ] },
      ],
    },
    {
      id: "totale",
      titre: "Réflexion totale et fibre optique",
      cartes: [
        [
          { t: "def", x: "Si la lumière passe d'un milieu **plus** réfringent à un milieu **moins** réfringent (n_{1} > n_{2}), la réfraction n'existe que si sin i_{1} ≤ {{n_{2}/n_{1}}}." },
          { t: "def", x: "[r]Angle limite[/r] : sin i_{lim} = {{n_{2}/n_{1}}}. Si i_{1} > i_{lim}, il n'y a plus de rayon réfracté : toute la lumière est réfléchie, c'est la [r]réflexion totale[/r]." },
          { t: "figure", svg: FIG_TOTALE, legende: "Depuis le verre vers l'air : en dessous de l'angle limite (41,8°) le rayon sort ; à l'angle limite il sort rasant ; au-delà il est totalement réfléchi." },
          { t: "cases", items: ["verre (1,5) → air : i_{lim} ≈ 41,8°", "eau (1,33) → air : i_{lim} ≈ 48,8°", "diamant (2,4) → air : i_{lim} ≈ 24,6°", "air → verre : jamais de réflexion totale"] },
          { t: "expl", x: "Piège : dans le sens air → verre (n_{1} < n_{2}), il y a toujours un rayon réfracté, quel que soit l'angle." },
        ],
        [
          { t: "def", x: "[r]Fibre optique à saut d'indice[/r] : un **cœur** cylindrique d'indice n_{c} entouré d'une **gaine** d'indice n_{g} < n_{c}. La lumière est guidée par réflexions totales successives sur la gaine." },
          { t: "figure", svg: FIG_FIBRE, legende: "Le rayon entre avec l'angle θ, se réfracte puis rebondit par réflexion totale entre cœur et gaine." },
          { t: "expl", x: "Le rayon est guidé seulement s'il arrive assez incliné sur la gaine, donc assez **peu** incliné sur l'axe à l'entrée. En combinant la réfraction à l'entrée et la condition d'angle limite, on trouve l'angle d'entrée maximal θ_{max} (depuis l'air) :" },
          { t: "formule", x: "sin θ_{max} = √(n_{c}^{2} − n_{g}^{2}) (ouverture numérique)" },
          { t: "formule", x: "n_{c} = 1,50 et n_{g} = 1,44 : sin θ_{max} = √(2,25 − 2,0736) = 0,42, donc θ_{max} ≈ 24,8°" },
        ],
      ],
      minitest: [
        { id: "to1", type: "calcul", niveau: "revision", gen: () => retry(() => { const n1 = pick([1.33, 1.4, 1.5, 1.6, 1.8, 2.4]); const il = safeRound(deg(Math.asin(1 / n1)), 1); if (il === null) return null; return { enonce: `Calcule l'angle limite de réflexion totale pour un passage d'un milieu d'indice ${fr(n1)} vers l'air (n = 1,00). Donne le résultat en degrés, arrondi au dixième.`, reponse: num(il), unite: "°", explication: `sin i_{lim} = {{n_{2}/n_{1}}} = {{1|${fr(n1)}}} ≈ ${fr(1 / n1, 4)}, donc i_{lim} ≈ ${fr(il)}°.` }; }) },
        { id: "to2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Dans quel cas une réflexion totale est-elle possible ?", options: ["Du verre vers l'air", "De l'air vers le verre", "De l'air vers l'eau", "Dans tous les cas, si l'angle est assez grand"], correct: 0, explication: "Il faut passer vers un milieu **moins** réfringent (n_{1} > n_{2}).", pourquoi: { 1: "Vers un milieu plus réfringent, il y a toujours un rayon réfracté.", 3: "Seulement si n_{1} > n_{2}." } },
          { enonce: "Dans une fibre optique, l'indice de la gaine doit être :", options: ["plus petit que celui du cœur", "plus grand que celui du cœur", "égal à celui du cœur", "égal à 1"], correct: 0, explication: "La réflexion totale sur la gaine demande n_{g} < n_{c}.", pourquoi: { 1: "La lumière ne serait plus guidée : pas de réflexion totale possible du cœur vers la gaine." } },
        ] },
        { id: "to3", type: "vf", niveau: "revision", variants: [
          { enonce: "Au-delà de l'angle limite, une partie de la lumière ressort quand même du milieu le plus réfringent.", reponse: false, explication: "Au-delà de l'angle limite, la réflexion est **totale** : aucun rayon réfracté." },
          { enonce: "Plus l'indice du milieu de départ est grand, plus l'angle limite vers l'air est petit.", reponse: true, explication: "sin i_{lim} = {{1/n_{1}}} diminue quand n_{1} augmente (diamant : 24,6° seulement)." },
        ] },
      ],
    },
    {
      id: "miroir",
      titre: "Objets, images, miroir plan, conditions de Gauss",
      cartes: [
        [
          { t: "def", x: "Un système optique donne d'un point objet [o]A[/o] une [r]image[/r] [v]A'[/v] si tous les rayons issus de A passent, après le système, par A' : on dit que le système est [r]stigmatique[/r] pour A." },
          { t: "def", x: "[r]Image réelle[/r] : les rayons émergents se croisent vraiment en A'. On peut la recueillir sur un écran. [r]Image virtuelle[/r] : ce sont les **prolongements** des rayons émergents qui se croisent ; on la voit en regardant dans l'instrument, mais pas sur un écran." },
          { t: "def", x: "[r]Objet réel[/r] : les rayons incidents partent vraiment de A (situé avant le système). [r]Objet virtuel[/r] : les rayons incidents convergent vers un point situé après la face d'entrée (c'est souvent l'image donnée par un premier instrument)." },
          { t: "def", x: "[r]Miroir plan[/r] : l'image [v]A'[/v] est le **symétrique** de [o]A[/o] par rapport au plan du miroir. Le miroir plan est **rigoureusement stigmatique** pour tous les points." },
          { t: "figure", svg: FIG_MIROIR, legende: "Les rayons réfléchis semblent venir de A' : l'image d'un objet réel est virtuelle, derrière le miroir." },
        ],
        [
          { t: "expl", x: "Exemple chiffré : tu es à 1,5 m d'un miroir plan. Ton image est 1,5 m **derrière** le miroir, donc à 3,0 m de toi. Elle a la même taille que toi (grandissement 1)." },
          { t: "def", x: "Les lentilles et miroirs sphériques ne sont **pas** rigoureusement stigmatiques. Ils le sont de façon approchée dans les [r]conditions de Gauss[/r] : rayons **peu inclinés** sur l'axe optique et **proches** de l'axe (rayons **paraxiaux**)." },
          { t: "def", x: "[r]Aplanétisme[/r] : un petit objet plan perpendiculaire à l'axe donne une image plane, elle aussi perpendiculaire à l'axe. Dans les conditions de Gauss, les lentilles sont approximativement stigmatiques et aplanétiques." },
          { t: "expl", x: "En pratique, on se met dans les conditions de Gauss avec un **diaphragme** qui ne laisse passer que les rayons proches de l'axe. Les angles sont alors petits : sin θ ≈ tan θ ≈ θ (en radians)." },
          { t: "formule", x: "θ = 0,1 rad (5,7°) : sin θ ≈ 0,0998, l'erreur faite en écrivant sin θ ≈ θ est de 0,2 %" },
        ],
      ],
      minitest: [
        { id: "mi1", type: "calcul", niveau: "revision", gen: () => { const d = pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]); return { enonce: `Une personne se tient à ${fr(d)} m d'un miroir plan. À quelle distance d'elle-même voit-elle son image (en m) ?`, reponse: num(2 * d), unite: "m", explication: `L'image est symétrique par rapport au miroir : ${fr(d)} m derrière lui, donc à ${fr(d)} + ${fr(d)} = ${fr(2 * d)} m de la personne.` }; } },
        { id: "mi2", type: "qcm", niveau: "revision", variants: [
          { enonce: "On peut recueillir sur un écran :", options: ["une image réelle", "une image virtuelle", "les deux", "aucune des deux"], correct: 0, explication: "Une image réelle est un vrai point de croisement des rayons : l'écran placé là reçoit la lumière.", pourquoi: { 1: "Une image virtuelle est un croisement de **prolongements** : aucune lumière n'y arrive vraiment." } },
          { enonce: "L'image d'un objet réel donnée par un miroir plan est :", options: ["virtuelle, de même taille", "réelle, de même taille", "virtuelle, deux fois plus petite", "réelle et renversée"], correct: 0, explication: "Symétrique de l'objet par rapport au miroir : derrière le miroir (virtuelle), de même taille.", pourquoi: { 1: "Elle est derrière le miroir : aucun rayon n'y passe vraiment." } },
        ] },
        { id: "mi3", type: "vf", niveau: "revision", variants: [
          { enonce: "Les conditions de Gauss imposent des rayons proches de l'axe et peu inclinés sur l'axe.", reponse: true, explication: "Ce sont les deux conditions des rayons paraxiaux." },
          { enonce: "Une lentille mince est rigoureusement stigmatique pour tous les rayons.", reponse: false, explication: "Seulement de façon **approchée**, dans les conditions de Gauss. Le miroir plan, lui, est rigoureusement stigmatique." },
        ] },
      ],
    },
    {
      id: "lentilles",
      titre: "Lentilles minces : foyers et constructions",
      cartes: [
        [
          { t: "def", x: "Une [r]lentille mince[/r] a une épaisseur faible devant ses rayons de courbure. Elle a un **centre optique** O et un **axe optique** (perpendiculaire à la lentille en O). Une lentille à bords minces est **convergente**, une lentille à bords épais est **divergente**." },
          { t: "def", x: "[r]Foyer image F'[/r] : image d'un point à l'infini sur l'axe. [r]Foyer objet F[/r] : point de l'axe dont l'image est à l'infini. F et F' sont symétriques par rapport à O." },
          { t: "def", x: "[r]Distance focale image[/r] f' = OF' (mesure algébrique, comptée positivement dans le sens de la lumière). [r]Vergence[/r] V = {{1/f'}}, en **dioptries** (δ = m^{-1})." },
          { t: "figure", svg: FIG_LENTILLES, legende: "Symboles : convergente (F' après O, f' > 0) et divergente (F' avant O, f' < 0)." },
          { t: "formule", x: "V = 5 δ : f' = {{1/5}} = 0,20 m = 20 cm ;  V = −4 δ : f' = −0,25 m" },
        ],
        [
          { t: "def", x: "[r]Les trois rayons utiles[/r] (lumière de gauche à droite) :" },
          { t: "liste", items: ["[b]Rayon passant par O[/b] : il n'est pas dévié.", "[b]Rayon incident parallèle à l'axe[/b] : il émerge en passant par F' (ou en semblant venir de F' pour une divergente).", "[b]Rayon incident passant par F[/b] (ou dirigé vers F pour une divergente) : il émerge parallèle à l'axe."] },
          { t: "figure", svg: FIG_CONV, legende: "Lentille convergente, objet avant F : image réelle et renversée. Les trois rayons se croisent en B'." },
          { t: "figure", svg: FIG_DIV, legende: "Lentille divergente, objet réel : image virtuelle, droite et plus petite (en pointillés, les prolongements)." },
          { t: "expl", x: "Rayons parallèles entre eux mais inclinés : ils convergent en un point du **plan focal image** (plan perpendiculaire à l'axe passant par F'). Pour le trouver, on trace le rayon parallèle passant par O." },
        ],
      ],
      minitest: [
        { id: "le1", type: "calcul", niveau: "revision", gen: () => { const f = pick([10, 20, 25, 50, -20, -25, -50, 12.5, 40]); const V = 100 / f; return { enonce: `Une lentille a une distance focale f' = ${fr(f)} cm. Calcule sa vergence en dioptries.`, reponse: num(V), unite: "δ", explication: `V = {{1/f'}} avec f' **en mètres** : V = {{1|${fr(f / 100)}}} = ${fr(V)} δ. ${f > 0 ? "Positive : convergente." : "Négative : divergente."}` }; } },
        { id: "le2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Un rayon arrive parallèle à l'axe sur une lentille convergente. Il ressort :", options: ["en passant par F'", "en passant par F", "parallèle à l'axe", "sans être dévié"], correct: 0, explication: "Définition du foyer image : les rayons parallèles à l'axe convergent en F'.", pourquoi: { 1: "F est avant la lentille : c'est le rayon passant par F qui ressort parallèle." } },
          { enonce: "Quel rayon traverse une lentille mince sans être dévié ?", options: ["Celui qui passe par O", "Celui qui passe par F", "Celui qui passe par F'", "Celui qui est parallèle à l'axe"], correct: 0, explication: "Au centre optique, la lentille se comporte comme une lame à faces parallèles très fine : pas de déviation.", pourquoi: { 1: "Il ressort parallèle à l'axe : il est dévié." } },
        ] },
        { id: "le3", type: "vf", niveau: "revision", variants: [
          { enonce: "Une lentille divergente a une distance focale image f' positive.", reponse: false, explication: "Pour une divergente, F' est avant O : f' = OF' < 0, et la vergence est négative." },
          { enonce: "Une lentille de vergence 10 δ a une distance focale de 10 cm.", reponse: true, explication: "f' = {{1/10}} m = 0,10 m = 10 cm." },
        ] },
      ],
    },
    {
      id: "conjugaison",
      titre: "Relations de conjugaison et grandissement",
      cartes: [
        [
          { t: "def", x: "Convention : dans les formules, OA, OA', F'A'… sont des **mesures algébriques** sur l'axe, orienté dans le sens de la lumière (vers la droite). Un objet réel avant la lentille a donc OA < 0." },
          { t: "def", x: "[r]Relation de Descartes[/r] (origine au centre) : [r]{{1|OA'}} − {{1|OA}} = {{1|f'}}[/r]" },
          { t: "def", x: "[r]Grandissement[/r] : [r]γ = {{A'B'|AB}} = {{OA'|OA}}[/r]" },
          { t: "def", x: "[r]Relation de Newton[/r] (origine aux foyers) : [r]FA × F'A' = −f'^{2}[/r], et γ = −{{F'A'|f'}} = {{f'|FA}}." },
          { t: "cases", items: ["OA' > 0 : image réelle (après la lentille)", "OA' < 0 : image virtuelle (avant la lentille)", "γ < 0 : image renversée", "γ > 0 : image droite", "|γ| > 1 : image agrandie"] },
        ],
        [
          { t: "formule", x: "f' = 10 cm, OA = −15 cm : {{1|OA'}} = {{1|10}} + {{1|−15}} = {{1|30}}, donc OA' = 30 cm et γ = {{30|−15}} = −2" },
          { t: "expl", x: "Vérification avec Newton : FA = OA − OF = −15 + 10 = −5 cm et F'A' = 30 − 10 = 20 cm. FA × F'A' = −100 = −f'^{2}. ✓" },
          { t: "figure", svg: FIG_LOUPE, legende: "Objet entre F et O (loupe) : image virtuelle, droite et agrandie." },
          { t: "def", x: "[r]Projection sur un écran[/r] : pour former l'image réelle d'un objet réel sur un écran placé à la distance D de l'objet, il faut [r]D ≥ 4f'[/r]." },
          { t: "expl", x: "Démonstration : on pose OA = −x et OA' = D − x. La relation de Descartes donne x^{2} − Dx + Df' = 0. Ce trinôme a des solutions seulement si son discriminant D^{2} − 4Df' est positif ou nul, d'où D ≥ 4f'." },
        ],
      ],
      minitest: [
        { id: "co1", type: "calcul", niveau: "revision", gen: () => retry(() => { const f = pick([5, 10, 15, 20, 25, 30]); const a = -R(f + 1, 5 * f); const ap = (f * a) / (f + a); if (Math.abs(ap - Math.round(ap)) > 1e-9 || ap > 200) return null; return { enonce: `Lentille convergente de distance focale f' = ${f} cm. L'objet est tel que OA = ${fr(a)} cm. Calcule OA' en cm.`, reponse: `${Math.round(ap)}`, unite: "cm", explication: `{{1|OA'}} = {{1|f'}} + {{1|OA}} = {{1|${f}}} − {{1|${-a}}}, d'où OA' = {{f' × OA|f' + OA}} = {{${f} × (${fr(a)})|${f} ${fr(a)}}} = ${Math.round(ap)} cm (image réelle).` }; }) },
        { id: "co2", type: "calcul", niveau: "revision", gen: () => retry(() => { const a = -R(10, 60), ap = pick([10, 15, 20, 30, 40, 60, 90]); const g = ap / a; if (Math.abs(g * 100 - Math.round(g * 100)) > 1e-9) return null; return { enonce: `Pour une lentille mince, OA = ${fr(a)} cm et OA' = ${ap} cm. Calcule le grandissement γ.`, reponse: num(g), explication: `γ = {{OA'|OA}} = {{${ap}|${fr(a)}}} = ${fr(g)}. ${g < 0 ? "Négatif : image renversée." : ""}` }; }) },
        { id: "co3", type: "vf", niveau: "revision", variants: [
          { enonce: "Si γ = −3, l'image est renversée et trois fois plus grande que l'objet.", reponse: true, explication: "Signe négatif : renversée ; |γ| = 3 : trois fois plus grande." },
          { enonce: "Avec une lentille de distance focale 20 cm, on peut projeter l'image d'un objet sur un écran situé à 60 cm de l'objet.", reponse: false, explication: "Il faut D ≥ 4f' = 80 cm. Avec 60 cm, aucune position de la lentille ne donne d'image nette." },
          { enonce: "Si OA' < 0, l'image est virtuelle.", reponse: true, explication: "L'image est alors avant la lentille, du côté de la lumière incidente : on ne peut pas la recueillir sur un écran." },
        ] },
      ],
    },
    {
      id: "instruments",
      titre: "Œil, appareil photo et lunette astronomique",
      cartes: [
        [
          { t: "def", x: "[r]Modèle de l'œil[/r] : une lentille convergente de **vergence variable** (le cristallin) et un **capteur fixe** (la rétine), à environ 17 mm derrière." },
          { t: "figure", svg: FIG_OEIL, legende: "Œil normal au repos : les rayons venant de l'infini convergent sur la rétine." },
          { t: "def", x: "[r]Accommodation[/r] : pour voir net un objet proche, le cristallin se bombe (sa vergence augmente). [r]Punctum remotum[/r] (PR) : point le plus éloigné vu net, à l'infini pour un œil normal. [r]Punctum proximum[/r] (PP) : point le plus proche vu net, environ **25 cm** pour un œil normal adulte." },
          { t: "def", x: "[r]Limite de résolution angulaire[/r] de l'œil : environ **1 minute d'angle**, soit 3 × 10^{-4} rad. Deux points vus sous un angle plus petit sont confondus." },
          { t: "def", x: "[r]Appareil photo[/r] : une lentille convergente (l'objectif) et un **capteur** plan. Pour faire la mise au point, on déplace l'objectif par rapport au capteur. Le **diaphragme** règle la quantité de lumière ; le **temps de pose** aussi." },
          { t: "expl", x: "Profondeur de champ : zone d'objets vus nets (tache sur le capteur plus petite qu'un pixel). Fermer le diaphragme augmente la profondeur de champ, mais demande un temps de pose plus long." },
        ],
        [
          { t: "def", x: "[r]Lunette astronomique[/r] : un **objectif** L_{1} (grande focale f'_{1}) et un **oculaire** L_{2} (petite focale f'_{2}), avec [r]F'_{1} = F_{2}[/r]. Un objet à l'infini donne une image à l'infini : la lunette est **afocale**, et l'œil l'observe sans accommoder." },
          { t: "figure", svg: FIG_LUNETTE, legende: "Un faisceau incliné de α converge dans le plan focal commun, puis ressort parallèle, incliné de α'." },
          { t: "def", x: "[r]Grossissement[/r] : G = {{α'|α}} = −{{f'_{1}|f'_{2}}}. Il est négatif : l'image est **renversée**." },
          { t: "expl", x: "Démonstration (petits angles) : l'image intermédiaire A_{1}B_{1} est dans le plan focal commun. Vue depuis O_{1} : α ≈ {{A_{1}B_{1}|f'_{1}}} ; vue depuis O_{2} : α' ≈ −{{A_{1}B_{1}|f'_{2}}}. On divise." },
          { t: "formule", x: "f'_{1} = 1,00 m et f'_{2} = 2,0 cm : G = −{{100|2,0}} = −50 et la lunette mesure f'_{1} + f'_{2} = 1,02 m" },
        ],
      ],
      minitest: [
        { id: "in1", type: "calcul", niveau: "revision", gen: () => { const f1 = pick([50, 60, 80, 90, 100, 120]), f2 = pick([1, 2, 2.5, 4, 5]); return { enonce: `Une lunette afocale a un objectif de focale f'_{1} = ${f1} cm et un oculaire de focale f'_{2} = ${fr(f2)} cm. Calcule son grossissement G.`, reponse: num(-f1 / f2), explication: `G = −{{f'_{1}|f'_{2}}} = −{{${f1}|${fr(f2)}}} = ${fr(-f1 / f2)} (image renversée).` }; } },
        { id: "in2", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque élément de l'œil à son modèle.", paires: [["Cristallin", "lentille de vergence variable"], ["Rétine", "capteur (écran) fixe"], ["Punctum proximum", "point le plus proche vu net"], ["Punctum remotum", "point le plus éloigné vu net"]], explication: "L'œil est modélisé par une lentille de vergence variable et un capteur fixe ; PP et PR limitent la zone de vision nette." },
          { enonce: "Relie chaque grandeur à son ordre de grandeur (œil normal).", paires: [["Punctum proximum", "25 cm"], ["Punctum remotum", "l'infini"], ["Résolution angulaire", "3 × 10^-4 rad"], ["Distance cristallin-rétine", "environ 17 mm"]], explication: "Valeurs usuelles pour un œil normal adulte." },
        ] },
        { id: "in3", type: "vf", niveau: "revision", variants: [
          { enonce: "Dans une lunette afocale, le foyer image de l'objectif est confondu avec le foyer objet de l'oculaire.", reponse: true, explication: "F'_{1} = F_{2} : c'est la condition pour qu'un objet à l'infini donne une image à l'infini." },
          { enonce: "Pour voir un objet proche, le cristallin diminue sa vergence.", reponse: false, explication: "Il l'**augmente** (il se bombe) : c'est l'accommodation." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Laser dans un aquarium",
      enonce: [
        { t: "texte", x: "Un laser placé dans l'eau (n_{1} = 1,33) envoie un rayon vers la surface de l'eau (au-dessus : de l'air, n_{2} = 1,00)." },
        { t: "texte", x: "1) L'angle d'incidence vaut i_{1} = 30°. Calcule l'angle de réfraction i_{2}.\n2) Calcule l'angle limite i_{lim}.\n3) Que se passe-t-il pour i_{1} = 60° ?" },
        { t: "figure", svg: snellFig(1.33, 1, 30, "eau  n₁ = 1,33", "air  n₂ = 1,00"), legende: "Schéma pour i_{1} = 30° (milieu 1 dessiné en haut)." },
      ],
      corrige: [
        { t: "expl", x: "1) Snell-Descartes : sin i_{2} = {{n_{1} sin i_{1}|n_{2}}} = 1,33 × 0,5 = 0,665, donc **i_{2} ≈ 41,7°**. Le rayon s'éloigne de la normale (n_{2} < n_{1}), c'est cohérent." },
        { t: "expl", x: "2) sin i_{lim} = {{n_{2}/n_{1}}} = {{1|1,33}} ≈ 0,752, donc **i_{lim} ≈ 48,8°**." },
        { t: "expl", x: "3) 60° > 48,8° : il n'y a pas de rayon réfracté. Le rayon subit une **réflexion totale** et repart dans l'eau avec un angle de 60° par rapport à la normale." },
        { t: "texte", x: "Vérification : pour i_{1} = 60°, la formule donnerait sin i_{2} = 1,33 × 0,866 ≈ 1,15 > 1, impossible : c'est bien le signe d'une réflexion totale." },
      ],
    },
    {
      titre: "Exercice 2 — Image par une lentille convergente",
      enonce: [
        { t: "texte", x: "Une lentille convergente a une distance focale f' = 20 cm. Un objet AB de hauteur 2,0 cm est placé perpendiculairement à l'axe, avec OA = −30 cm." },
        { t: "texte", x: "1) Calcule OA' et le grandissement γ.\n2) Donne la taille et la nature de l'image.\n3) Vérifie avec la relation de Newton." },
      ],
      corrige: [
        { t: "expl", x: "1) {{1|OA'}} = {{1|f'}} + {{1|OA}} = {{1|20}} − {{1|30}} = {{3 − 2|60}} = {{1|60}}, donc **OA' = 60 cm**. Puis γ = {{OA'|OA}} = {{60|−30}} = **−2**." },
        { t: "expl", x: "2) A'B' = γ × AB = −2 × 2,0 = −4,0 cm : l'image mesure 4,0 cm, elle est **réelle** (OA' > 0), **renversée** (γ < 0) et deux fois plus grande." },
        { t: "figure", svg: FIG_EXO2, legende: "Construction à l'échelle : les trois rayons issus de B se croisent en B', 60 cm après la lentille." },
        { t: "expl", x: "3) FA = OA − OF = −30 + 20 = −10 cm et F'A' = OA' − OF' = 60 − 20 = 40 cm. FA × F'A' = −400 cm^{2} = −f'^{2}. ✓ Et γ = −{{F'A'|f'}} = −{{40|20}} = −2. ✓" },
      ],
    },
    {
      titre: "Exercice 3 — Projecteur de diapositives",
      enonce: [
        { t: "texte", x: "On veut projeter une diapositive sur un écran situé à D = 1,00 m de la diapositive, avec une image renversée 4 fois plus grande (γ = −4)." },
        { t: "texte", x: "1) Calcule OA et OA'.\n2) En déduire la distance focale f' de la lentille.\n3) Vérifie la condition D ≥ 4f'." },
      ],
      corrige: [
        { t: "expl", x: "1) γ = {{OA'|OA}} = −4 donc OA' = −4 OA. De plus, AA' = OA' − OA = D, soit −5 OA = 100 cm : **OA = −20 cm** et **OA' = 80 cm**." },
        { t: "expl", x: "2) {{1|f'}} = {{1|OA'}} − {{1|OA}} = {{1|80}} + {{1|20}} = {{5|80}} = {{1|16}}, donc **f' = 16 cm**." },
        { t: "expl", x: "3) 4f' = 64 cm ≤ 100 cm : la projection est bien possible. ✓" },
        { t: "texte", x: "Remarque : l'autre position possible de la lentille (OA = −80 cm, OA' = 20 cm) donnerait γ = −{{1/4}} : une image 4 fois plus petite." },
      ],
    },
    {
      titre: "Exercice 4 — Observer la Lune à la lunette",
      enonce: [
        { t: "texte", x: "Une lunette afocale a un objectif de focale f'_{1} = 500 mm et un oculaire de focale f'_{2} = 25 mm. La Lune est vue à l'œil nu sous un angle α = 9,0 × 10^{-3} rad." },
        { t: "texte", x: "1) Calcule le grossissement G et la longueur de la lunette.\n2) Sous quel angle α' voit-on la Lune dans la lunette ?\n3) Deux cratères sont séparés de 1,0 × 10^{-5} rad vus de la Terre. Les distingue-t-on dans la lunette (résolution de l'œil : 3 × 10^{-4} rad) ?" },
      ],
      corrige: [
        { t: "expl", x: "1) G = −{{f'_{1}|f'_{2}}} = −{{500|25}} = **−20**. Longueur : O_{1}O_{2} = f'_{1} + f'_{2} = **525 mm**." },
        { t: "expl", x: "2) |α'| = |G| × α = 20 × 9,0 × 10^{-3} = **0,18 rad** (environ 10°), et l'image est renversée." },
        { t: "expl", x: "3) Dans la lunette, l'écart devient 20 × 1,0 × 10^{-5} = 2,0 × 10^{-4} rad < 3 × 10^{-4} rad : les deux cratères sont **encore confondus**. Il faudrait un grossissement d'au moins 30." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => retry(() => { const f = pick([6, 8, 10, 12, 15, 20]); const a = -R(1, f - 1); const ap = (f * a) / (f + a); if (Math.abs(ap - Math.round(ap)) > 1e-9) return null; return { enonce: `On utilise une lentille convergente de focale f' = ${f} cm comme loupe : l'objet est à OA = ${a} cm. Calcule OA' (en cm, avec son signe).`, reponse: `${Math.round(ap)}`, unite: "cm", explication: `OA' = {{f' × OA|f' + OA}} = {{${f} × (${a})|${f} − ${-a}}} = ${fr(Math.round(ap))} cm. Le signe négatif indique une image **virtuelle** (avant la lentille), droite et agrandie : γ = {{${fr(Math.round(ap))}|${a}}} = ${fr(ap / a, 3)}.` }; }) },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => retry(() => { const f = -pick([10, 12, 15, 20, 30]); const a = -R(5, 60); const ap = (f * a) / (f + a); if (Math.abs(ap * 10 - Math.round(ap * 10)) > 1e-9) return null; return { enonce: `Lentille **divergente** de focale f' = ${f} cm, objet réel avec OA = ${a} cm. Calcule OA' (en cm, avec son signe).`, reponse: num(ap), unite: "cm", explication: `Même formule, avec f' < 0 : OA' = {{f' × OA|f' + OA}} = {{(${f}) × (${a})|${f} − ${-a}}} = ${fr(ap)} cm. Image virtuelle, droite et plus petite (γ = ${fr(ap / a, 3)}). Une divergente donne toujours une image virtuelle d'un objet réel.` }; }) },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Pour une lentille **convergente** et un objet réel, quelles affirmations sont vraies ?", options: ["Si l'objet est entre F et O, l'image est virtuelle et droite.", "Si OA = −2f', alors OA' = 2f' et γ = −1.", "L'image est toujours réelle.", "Si l'objet est en F, l'image est en F'."], correct: [0, 1], explication: "Entre F et O : loupe (image virtuelle droite). Pour OA = −2f' : {{1|OA'}} = {{1|f'}} − {{1|2f'}} = {{1|2f'}}. Objet en F : image à l'infini.", pourquoi: { 2: "Pas entre F et O : l'image est alors virtuelle (loupe).", 3: "Un objet dans le plan focal objet a son image à l'infini." } },
      { enonce: "Quelles affirmations sur la réflexion totale sont vraies ?", options: ["Elle n'existe que si n_{1} > n_{2}.", "sin i_{lim} = {{n_{2}/n_{1}}}.", "Elle peut se produire de l'air vers l'eau.", "Au-delà de i_{lim}, une partie de la lumière est réfractée."], correct: [0, 1], explication: "Elle demande un passage vers un milieu moins réfringent, et i_{1} > i_{lim} avec sin i_{lim} = {{n_{2}/n_{1}}}.", pourquoi: { 2: "Air vers eau : n_{1} < n_{2}, il y a toujours un rayon réfracté.", 3: "Elle est **totale** : aucune lumière réfractée." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const [nc, ng] = pick([[1.5, 1.2], [1.3, 1.2], [1.5, 1.44], [1.45, 1.44], [1.25, 1.2]]); const on = Math.sqrt(nc * nc - ng * ng); return { enonce: `Fibre optique à saut d'indice : cœur n_{c} = ${fr(nc)}, gaine n_{g} = ${fr(ng)}. Calcule l'ouverture numérique sin θ_{max} (rayon entrant depuis l'air).`, reponse: num(on, 4), explication: `À l'entrée : sin θ = n_{c} sin r. Sur la gaine, l'angle d'incidence vaut 90° − r et il faut sin(90° − r) = cos r ≥ {{n_{g}/n_{c}}}. Donc sin θ ≤ n_{c} √(1 − {{n_{g}^{2}|n_{c}^{2}}}) = √(n_{c}^{2} − n_{g}^{2}) = √(${fr(nc * nc, 4)} − ${fr(ng * ng, 4)}) = ${fr(on, 4)}.` }; } },
    { id: "f5", type: "calcul", niveau: "comprehension", gen: () => { const [x1, x2] = pick([[20, 80], [30, 60], [10, 40], [40, 60], [15, 60], [20, 30], [12, 36]]); const D = x1 + x2, f = (x1 * x2) / D; return { enonce: `Un objet et un écran sont fixés à D = ${D} cm l'un de l'autre. Avec une lentille de focale f' = ${fr(f)} cm, deux positions de la lentille donnent une image nette. Donne la plus petite des deux distances objet-lentille, en cm.`, reponse: `${x1}`, unite: "cm", explication: `Avec OA = −x et OA' = D − x : x^{2} − ${D}x + ${fr(D * f)} = 0. Discriminant : ${D * D} − ${fr(4 * D * f)} = ${fr(D * D - 4 * D * f)}, racines x = {{${D} ± ${fr(Math.sqrt(D * D - 4 * D * f))}|2}}, soit ${x1} cm et ${x2} cm. Les deux positions sont symétriques : on échange objet et image (retour inverse).` }; } },
    { id: "f6", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Si on éloigne un objet réel d'une lentille convergente (en restant au-delà de F), son image réelle se rapproche de F'.", reponse: true, explication: "Newton : F'A' = −{{f'^{2}|FA}}. Quand |FA| augmente, F'A' diminue : l'image tend vers F' (objet à l'infini → image en F')." },
      { enonce: "Une image virtuelle ne peut pas servir d'objet pour une deuxième lentille.", reponse: false, explication: "Si : les rayons émergents semblent venir de cette image, elle joue le rôle d'objet (réel ou virtuel selon sa position) pour la lentille suivante. C'est le cas dans les instruments à plusieurs lentilles." },
      { enonce: "Dans une lame de verre à faces parallèles, le rayon émergent est parallèle au rayon incident.", reponse: true, explication: "Air → verre : sin i_{1} = n sin r ; verre → air : n sin r = sin i_{3}. Donc i_{3} = i_{1} : le rayon ressort parallèle (seulement décalé)." },
    ] },
    { id: "f7", type: "calcul", niveau: "comprehension", gen: () => retry(() => { const i1 = pick([20, 30, 40, 50, 60]); const n3 = pick([1.5, 1.6, 1.7]); const i3 = safeRound(deg(Math.asin(Math.sin(rad(i1)) / n3)), 0); if (i3 === null) return null; return { enonce: `Un rayon passe de l'air (n = 1,00) dans une couche d'eau (n = 1,33) à faces parallèles, puis dans un verre d'indice ${fr(n3)}. L'incidence dans l'air vaut ${i1}°. Calcule l'angle de réfraction dans le verre, en degrés arrondi à l'unité.`, reponse: `${i3}`, unite: "°", explication: `Les dioptres sont parallèles, donc l'angle de réfraction d'un dioptre est l'angle d'incidence du suivant : 1,00 × sin ${i1}° = 1,33 sin i_{2} = ${fr(n3)} sin i_{3}. La couche d'eau ne change rien au résultat final : sin i_{3} = {{sin ${i1}°|${fr(n3)}}}, i_{3} ≈ ${i3}°.` }; }) },
    { id: "f8", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Lunette afocale : objectif f'_{1} = 80 cm, oculaire f'_{2} = 4,0 cm. Quelles affirmations sont vraies ?", options: ["G = −20", "La distance entre les lentilles vaut 84 cm.", "L'image est droite.", "G = −{{4,0|80}}"], correct: [0, 1], explication: "G = −{{f'_{1}|f'_{2}}} = −20 et O_{1}O_{2} = f'_{1} + f'_{2} = 84 cm. G < 0 : image renversée.", pourquoi: { 2: "G est négatif : l'image est renversée.", 3: "C'est l'inverse : la grande focale (objectif) est au numérateur." } },
      { enonce: "Un objet ponctuel A est à 3 m d'un miroir plan. Le miroir recule de 1 m. Quelles affirmations sont vraies ?", options: ["L'image s'éloigne de 2 m.", "L'image est maintenant à 8 m de A.", "L'image s'éloigne de 1 m.", "L'image devient réelle."], correct: [0, 1], explication: "Au départ l'image est à 6 m de A ; ensuite le miroir est à 4 m, l'image à 8 m de A : elle a reculé de 2 m.", pourquoi: { 2: "L'image est symétrique : la distance A-image vaut deux fois la distance A-miroir, donc elle double aussi le déplacement.", 3: "Pour un objet réel, l'image dans un miroir plan reste virtuelle." } },
    ] },
  ],
  verifications: [
    "Angles de réfraction et angles limites (41,8° ; 48,8° ; 24,6° ; 41,7° ; 19,5°) recalculés par script Python.",
    "Relations de Descartes, de Newton et des deux expressions du grandissement vérifiées numériquement sur des centaines de couples (f', OA) par script.",
    "Condition de projection D ≥ 4f' et les deux positions de la lentille vérifiées par résolution du trinôme (script).",
    "Ouverture numérique de la fibre vérifiée en cherchant numériquement l'angle d'entrée limite (script).",
    "Les schémas de lentilles sont calculés à partir de la relation de conjugaison : les trois rayons passent bien par B' (contrôlé par script) ; schémas Snell et lunette tracés avec les angles calculés.",
    "Chaque générateur tiré des dizaines de fois et comparé à un calcul indépendant ; arrondis demandés seulement loin d'une frontière d'arrondi.",
    "Corrigés des 4 exercices recalculés par script.",
  ],
  imprecisions: [
    "Le programme 2021 traite la fibre optique à saut d'indice et l'appareil photo ; le niveau de détail attendu sur la profondeur de champ (construction géométrique) n'est pas développé ici, seulement l'idée qualitative.",
    "La lunette astronomique est traitée comme exemple d'association de lentilles ; selon les années elle est vue en cours ou en TP.",
    "Distance cristallin-rétine « environ 17 mm » : ordre de grandeur du modèle réduit de l'œil, les manuels donnent des valeurs de 15 à 17 mm.",
  ],
};
