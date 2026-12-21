// CPGE — Étape 3 (Physique-chimie, MPSI et PTSI) : Circuit linéaire du premier ordre.
// Contenu rédigé par Claude à partir du programme officiel 2021 (circuit linéaire du premier ordre). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const fr = (x, d = 6) => String(+(+x).toFixed(d)).replace("-", "−").replace(".", ",");
const num = (x, d = 6) => String(+(+x).toFixed(d)).replace(".", ",");
const safeRound = (x, d) => { const s = x * 10 ** d; const f = s - Math.floor(s); return Math.abs(f - 0.5) < 0.06 ? null : Math.round(s) / 10 ** d; };
const retry = (g) => { for (let k = 0; k < 300; k++) { const v = g(); if (v) return v; } throw new Error("tirage impossible"); };
const isDec = (x, d = 3) => Math.abs(x * 10 ** d - Math.round(x * 10 ** d)) < 1e-9;
const par = (a, b) => (a * b) / (a + b);

// ---------- Schémas (fond noir) ----------
const W = "#fff", BL = "#4ea4ff", OR = "#ffa53a", VE = "#35d07f", RO = "#ff5a5a", VI = "#c792ff";
const r1 = (v) => Math.round(v * 10) / 10;
const ln = (x1, y1, x2, y2, c = W, w = 2, d = "") => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const tx = (x, y, s, c = W, a = "middle", sz = 13) => `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" font-size="${sz}" font-family="sans-serif" text-anchor="${a}">${s}</text>`;
const head = (x, y, ang, c, h = 9, s = 4.5) => { const bx = x - h * Math.cos(ang), by = y - h * Math.sin(ang); return `<polygon points="${r1(x)},${r1(y)} ${r1(bx + s * Math.sin(ang))},${r1(by - s * Math.cos(ang))} ${r1(bx - s * Math.sin(ang))},${r1(by + s * Math.cos(ang))}" fill="${c}"/>`; };
const arrow = (x1, y1, x2, y2, c = W, w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1); return ln(x1, y1, x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a), c, w) + head(x2, y2, a, c); };
const dot = (x, y, c = W, r = 3.5) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const poly = (pts, c = W, w = 2, d = "") => `<polyline points="${pts.map((p) => p.map(r1).join(",")).join(" ")}" fill="none" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const cw = (t, k) => [...t].reduce((a, ch) => a + ("iIljrtf1".includes(ch) ? 0.36 : 0.62) * k, 0);
const lbl = (x, y, m, sub = "", c = W, a = "middle") => { const wm = cw(m, 14) + 1, ws = cw(sub, 11), x0 = a === "middle" ? x - (wm + ws) / 2 : a === "end" ? x - wm - ws : x; return tx(x0, y, m, c, "start", 14) + (sub ? tx(x0 + wm, y + 4, sub, c, "start", 11) : ""); };
const comp = (t, x1, y1, x2, y2, c = W) => {
  const hz = y1 === y2, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, h = { R: 18, C: 4, L: 20, E: 13, K: 16 }[t];
  let s = hz ? ln(Math.min(x1, x2), y1, mx - h, my) + ln(mx + h, my, Math.max(x1, x2), y2) : ln(x1, Math.min(y1, y2), mx, my - h) + ln(mx, my + h, x2, Math.max(y1, y2));
  if (t === "R") s += hz ? `<rect x="${mx - 18}" y="${my - 7}" width="36" height="14" fill="none" stroke="${c}" stroke-width="2"/>` : `<rect x="${mx - 7}" y="${my - 18}" width="14" height="36" fill="none" stroke="${c}" stroke-width="2"/>`;
  if (t === "C") s += hz ? ln(mx - 4, my - 13, mx - 4, my + 13, c, 3) + ln(mx + 4, my - 13, mx + 4, my + 13, c, 3) : ln(mx - 13, my - 4, mx + 13, my - 4, c, 3) + ln(mx - 13, my + 4, mx + 13, my + 4, c, 3);
  if (t === "L") s += `<path d="M ${hz ? `${mx - 20} ${my}` : `${mx} ${my - 20}`}${(hz ? " a 5 5 0 0 1 10 0" : " a 5 5 0 0 1 0 10").repeat(4)}" fill="none" stroke="${c}" stroke-width="2"/>`;
  if (t === "E") s += `<circle cx="${mx}" cy="${my}" r="13" fill="none" stroke="${c}" stroke-width="2"/>` + (hz ? ln(mx - 13, my, mx + 13, my, c) : ln(mx, my - 13, mx, my + 13, c));
  if (t === "K") s += dot(mx - 16, my, c, 3) + dot(mx + 16, my, c, 3) + ln(mx - 16, my, mx + 13, my - 14, c, 2);
  return s;
};
const iArr = (x, y, d, c = OR) => head(x + 5 * Math.cos((d * Math.PI) / 180), y + 5 * Math.sin((d * Math.PI) / 180), (d * Math.PI) / 180, c, 11, 5.5);

// Circuit série : source E, interrupteur K, résistance R, puis condensateur (C) ou bobine (L) à droite.
const serieFig = (t) => {
  let s = comp("E", 40, 45, 40, 155) + comp("K", 40, 45, 120, 45) + comp("R", 120, 45, 210, 45) + ln(210, 45, 270, 45) + comp(t, 270, 45, 270, 155) + ln(40, 155, 270, 155);
  s += arrow(18, 125, 18, 75, RO) + lbl(12, 104, "E", "", RO, "end") + lbl(80, 24, "K", "") + tx(80, 72, "fermé à t = 0", W, "middle", 11);
  s += iArr(240, 45, 0) + lbl(240, 35, "i", "", OR) + arrow(186, 24, 144, 24, VE) + lbl(196, 22, "u", "R", VE, "start") + lbl(165, 70, "R", "");
  s += arrow(298, 125, 298, 75, BL) + lbl(302, 104, "u", t, BL, "start") + lbl(252, 104, t, "", W, "end");
  return svg(320, 170, s);
};
const FIG_RC = serieFig("C"), FIG_RL = serieFig("L");
// Courbes exponentielles calculées : montée vers l'asymptote, ou décroissance.
const curveFig = (rise, yLab, yLabSub, top) => {
  const O = [56, 165], tau = 48, A = 120, X = (t) => O[0] + tau * t, Y = (v) => O[1] - A * v;
  let s = arrow(O[0], O[1], 312, O[1], W, 1.5) + arrow(O[0], O[1], O[0], 18, W, 1.5) + tx(310, O[1] - 8, "t", W, "end") + lbl(O[0] + 8, 26, yLab, yLabSub, W, "start");
  const pts = []; for (let k = 0; k <= 100; k++) { const t = (5.15 * k) / 100; pts.push([X(t), Y(rise ? 1 - Math.exp(-t) : Math.exp(-t))]); }
  s += poly(pts, BL, 2.5);
  if (rise) {
    s += ln(O[0], Y(1), 310, Y(1), W, 1, "5 4") + ln(...[X(0), Y(0)], X(1), Y(1), VE, 1.5) + ln(X(1), Y(1), X(1), O[1], VE, 1, "3 3") + ln(O[0], Y(1 - Math.exp(-1)), X(1), Y(1 - Math.exp(-1)), W, 1, "3 3") + ln(X(3), Y(1 - Math.exp(-3)), X(3), O[1], W, 1, "3 3");
    s += dot(X(1), Y(1 - Math.exp(-1)), OR) + dot(X(3), Y(1 - Math.exp(-3)), OR) + lbl(O[0] - 6, Y(1) + 5, top, "", W, "end") + tx(O[0] - 6, Y(0.63) + 5, "63 %", OR, "end", 11) + tx(X(3) + 6, Y(0.95) + 18, "95 %", OR, "start", 11);
  } else {
    s += ln(X(0), Y(1), X(1), Y(0), VE, 1.5) + ln(O[0], Y(Math.exp(-1)), X(1), Y(Math.exp(-1)), W, 1, "3 3") + ln(X(1), Y(Math.exp(-1)), X(1), O[1], W, 1, "3 3") + dot(X(1), Y(Math.exp(-1)), OR) + lbl(O[0] - 6, Y(1) + 5, top, "", W, "end") + tx(O[0] - 6, Y(0.37) + 5, "37 %", OR, "end", 11);
  }
  s += tx(X(1), O[1] + 18, "τ", VE) + tx(X(3), O[1] + 18, "3τ") + tx(X(5), O[1] + 18, "5τ") + tx(O[0] - 6, O[1] + 16, "0", W, "end");
  return svg(320, 190, s);
};
const FIG_CHARGE = curveFig(true, "u", "C", "E"), FIG_DECHARGE = curveFig(false, "u", "C", "U₀");
const FIG_2M = (() => {
  let s = comp("E", 40, 45, 40, 155) + comp("R", 40, 45, 170, 45) + ln(170, 45, 260, 45) + comp("R", 170, 45, 170, 155) + comp("C", 260, 45, 260, 155) + ln(40, 155, 260, 155) + dot(170, 45) + dot(170, 155);
  s += arrow(18, 125, 18, 75, RO) + lbl(12, 104, "E", "", RO, "end") + lbl(105, 30, "R", "1") + iArr(80, 45, 0) + lbl(80, 66, "i", "1", OR);
  s += lbl(186, 104, "R", "2", W, "start") + iArr(170, 75, 90, VE) + lbl(184, 78, "i", "2", VE, "start") + iArr(260, 75, 90, BL) + lbl(240, 78, "i", "C", BL, "end") + arrow(290, 125, 290, 75, VI) + lbl(296, 104, "u", "", VI, "start") + lbl(278, 140, "C", "", W, "start");
  return svg(320, 170, s);
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "courant" }, { c: "v", x: "tension" }];

export default {
  id: "p-ordre1",
  module: "cpge",
  matiere: "Physique-chimie",
  titre: "Circuit linéaire du premier ordre (RC, RL)",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 3,
  prerequis: ["Signaux électriques dans l'ARQS (étape 3)", "Équations différentielles linéaires d'ordre 1 (étape 3)", "Niveau bac : fonction exponentielle"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Quand on ferme un interrupteur, un circuit avec un condensateur ou une bobine ne passe pas instantanément à son nouvel état : il y a un **régime transitoire**, de forme exponentielle, avant le **régime permanent**." },
    { t: "intro", x: "Ce chapitre est le premier exemple d'équation différentielle en physique. La même méthode servira partout : mécanique (chute avec frottement), thermique, chimie (cinétique d'ordre 1)." },
    { t: "liste", items: ["Utiliser la continuité de [v]u_{C}[/v] et de [o]i_{L}[/o]", "Établir l'équation différentielle d'un circuit RC ou RL", "Trouver la constante de temps τ", "Résoudre la réponse à un échelon et le régime libre", "Lire τ sur une courbe", "Faire un bilan d'énergie"] },
  ],
  notions: [
    {
      id: "continuite",
      titre: "Condensateur et bobine : continuité et régime permanent",
      cartes: [
        [
          { t: "def", x: "Rappels (convention récepteur) : condensateur [o]i = C {{du_{C}|dt}}[/o] ; bobine idéale [v]u_{L} = L {{di|dt}}[/v]." },
          { t: "def", x: "[r]Continuité[/r] : la tension [v]u_{C}[/v] aux bornes d'un condensateur et l'intensité [o]i_{L}[/o] dans une bobine sont des fonctions **continues** du temps, même quand on bascule un interrupteur." },
          { t: "expl", x: "Pourquoi ? L'énergie stockée {{1/2}} C u_{C}^{2} ou {{1/2}} L i^{2} ne peut pas sauter : il faudrait une puissance infinie." },
          { t: "expl", x: "Attention : le courant dans un condensateur et la tension aux bornes d'une bobine, eux, **peuvent** sauter." },
          { t: "cases", items: ["régime permanent continu : condensateur = interrupteur ouvert (i = 0)", "régime permanent continu : bobine = fil (u = 0)"] },
        ],
        [
          { t: "def", x: "[r]Méthode des conditions initiales[/r] : 1) avant la commutation (t = 0^{−}), le circuit est souvent en régime permanent : on calcule u_{C}(0^{−}) ou i_{L}(0^{−}). 2) Par continuité, u_{C}(0^{+}) = u_{C}(0^{−}) ou i_{L}(0^{+}) = i_{L}(0^{−}). 3) On obtient les autres grandeurs à t = 0^{+} avec les lois de Kirchhoff." },
          { t: "formule", x: "Charge d'un condensateur déchargé (E = 10 V, R = 1 kΩ) : u_{C}(0^{+}) = 0, donc u_{R}(0^{+}) = E et i(0^{+}) = {{E/R}} = 10 mA" },
          { t: "expl", x: "Juste après la fermeture, le condensateur déchargé se comporte comme un **fil** (u_{C} = 0) ; au bout d'un long moment, comme un **interrupteur ouvert** (i = 0)." },
        ],
      ],
      minitest: [
        { id: "cn1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle grandeur est toujours continue ?", options: ["la tension aux bornes d'un condensateur", "le courant dans un condensateur", "la tension aux bornes d'une bobine", "le courant dans une résistance"], correct: 0, explication: "u_{C} est continue (énergie {{1/2}} C u_{C}^{2} continue).", pourquoi: { 1: "i = C {{du_{C}|dt}} peut sauter (il saute à la fermeture d'un circuit RC).", 2: "C'est le **courant** de la bobine qui est continu." } },
          { enonce: "Quelle grandeur est toujours continue ?", options: ["le courant dans une bobine", "la tension aux bornes d'une bobine", "le courant dans un condensateur", "la tension aux bornes d'une résistance"], correct: 0, explication: "i_{L} est continu (énergie {{1/2}} L i^{2} continue).", pourquoi: { 1: "u_{L} = L {{di|dt}} peut sauter." } },
        ] },
        { id: "cn2", type: "calcul", niveau: "revision", gen: () => { const E = pick([5, 6, 10, 12]), Rr = pick([1, 2, 5, 10]); return { enonce: `Un condensateur déchargé est branché en série avec R = ${Rr} kΩ sur une source E = ${E} V ; on ferme l'interrupteur à t = 0. Calcule i(0^{+}), en mA.`, reponse: num(E / Rr), unite: "mA", explication: `u_{C}(0^{+}) = u_{C}(0^{−}) = 0 par continuité, donc toute la tension est aux bornes de R : i(0^{+}) = {{E/R}} = {{${E}|${Rr} kΩ}} = ${fr(E / Rr)} mA.` }; } },
        { id: "cn3", type: "vf", niveau: "revision", variants: [
          { enonce: "En régime permanent continu, une bobine idéale se comporte comme un fil.", reponse: true, explication: "i constant donc u = L {{di|dt}} = 0." },
          { enonce: "Juste après la fermeture de l'interrupteur, le courant dans un circuit RC série (condensateur déchargé) est nul.", reponse: false, explication: "C'est u_{C} qui est nulle ; le courant saute à {{E/R}}." },
        ] },
      ],
    },
    {
      id: "equation",
      titre: "Établir l'équation différentielle",
      cartes: [
        [
          { t: "figure", svg: FIG_RC, legende: "Circuit RC série : à t = 0, on ferme K (échelon de tension)." },
          { t: "expl", x: "Pour t > 0, loi des mailles : E = u_{R} + u_{C} = R i + u_{C}. Et i = C {{du_{C}|dt}}. On remplace i pour ne garder que u_{C}, la grandeur continue :" },
          { t: "formule", x: "RC {{du_{C}|dt}} + u_{C} = E" },
          { t: "def", x: "[r]Forme canonique[/r] : [r]{{du_{C}|dt}} + {{u_{C}|τ}} = {{E|τ}}[/r], avec la **constante de temps** [r]τ = RC[/r]." },
          { t: "expl", x: "Vérification d'unité : R = {{u/i}} et C = {{i dt|du}}, donc RC est bien un temps (Ω·F = s)." },
        ],
        [
          { t: "figure", svg: FIG_RL, legende: "Circuit RL série." },
          { t: "expl", x: "Pour le RL : E = R i + L {{di|dt}}. On garde i, la grandeur continue de la bobine :" },
          { t: "formule", x: "{{di|dt}} + {{i|τ}} = {{E|L}}, avec τ = {{L/R}}" },
          { t: "cases", items: ["R = 10 kΩ, C = 100 nF : τ = RC = 1 ms", "R = 1 kΩ, C = 1 µF : τ = 1 ms", "R = 100 Ω, L = 10 mH : τ = {{L/R}} = 0,1 ms"] },
          { t: "expl", x: "Circuit à deux mailles : on écrit les lois des nœuds et des mailles, puis on élimine tout sauf u_{C} (ou i_{L}). On obtient encore une équation du premier ordre (voir l'exercice 3)." },
        ],
      ],
      minitest: [
        { id: "eq1", type: "calcul", niveau: "revision", gen: () => { const Rr = pick([1, 2, 5, 10, 47, 100]), C = pick([1, 2, 10, 100]); const t = Rr * C; return { enonce: `R = ${Rr} kΩ et C = ${C} µF. Calcule la constante de temps τ = RC, en ms.`, reponse: num(t), unite: "ms", explication: `τ = ${Rr} × 10^{3} × ${C} × 10^{-6} = ${fr(t / 1000)} s = ${fr(t)} ms.` }; } },
        { id: "eq2", type: "calcul", niveau: "revision", gen: () => { const L = pick([10, 20, 50, 100, 500]), Rr = pick([10, 20, 50, 100]); return { enonce: `Un circuit RL a L = ${L} mH et R = ${Rr} Ω. Calcule τ, en ms.`, reponse: num(L / Rr), unite: "ms", explication: `τ = {{L/R}} = {{${L} × 10^{-3}|${Rr}}} = ${fr(L / Rr)} ms.` }; } },
        { id: "eq3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Pour un circuit RL série, la constante de temps vaut :", options: ["{{L/R}}", "RL", "{{R/L}}", "√(LR)"], correct: 0, explication: "E = R i + L {{di|dt}} donne {{L|R}} {{di|dt}} + i = {{E|R}} : τ = {{L/R}}.", pourquoi: { 2: "{{R/L}} est l'inverse d'un temps (s^{-1}).", 1: "RL n'est pas homogène à un temps." } },
          { enonce: "L'équation d'un RC série soumis à un échelon E s'écrit :", options: ["RC {{du_{C}|dt}} + u_{C} = E", "{{du_{C}|dt}} + RC u_{C} = E", "RC {{du_{C}|dt}} − u_{C} = E", "R {{du_{C}|dt}} + C u_{C} = E"], correct: 0, explication: "E = R i + u_{C} avec i = C {{du_{C}|dt}}.", pourquoi: { 1: "Pas homogène : RC est un temps, il doit multiplier la dérivée.", 2: "Le signe − donnerait une solution qui explose." } },
        ] },
      ],
    },
    {
      id: "echelon",
      titre: "Réponse à un échelon : la charge du condensateur",
      cartes: [
        [
          { t: "def", x: "Solution de {{du|dt}} + {{u|τ}} = {{E|τ}} : solution particulière constante (le régime permanent u = E) + solution de l'équation homogène (A e^{−{{t/τ}}}) : u_{C}(t) = E + A e^{−{{t/τ}}}." },
          { t: "expl", x: "La constante A se trouve **à la fin**, avec la condition initiale sur la solution complète : u_{C}(0^{+}) = 0 donne A = −E." },
          { t: "formule", x: "u_{C}(t) = E (1 − e^{−{{t/τ}}}) et i(t) = C {{du_{C}|dt}} = {{E/R}} e^{−{{t/τ}}}" },
          { t: "def", x: "[r]Forme générale[/r] à retenir : x(t) = x_{∞} + (x(0^{+}) − x_{∞}) e^{−{{t/τ}}}, où x_{∞} est la valeur en régime permanent." },
        ],
        [
          { t: "figure", svg: FIG_CHARGE, legende: "Charge : la tangente à l'origine (en vert) coupe l'asymptote u = E en t = τ." },
          { t: "cases", items: ["u_{C}(τ) ≈ 0,63 E", "u_{C}(3τ) ≈ 0,95 E", "u_{C}(5τ) ≈ 0,99 E", "tangente à l'origine : coupe l'asymptote en t = τ"] },
          { t: "def", x: "[r]Temps de réponse à 5 %[/r] : durée pour arriver à 5 % près de la valeur finale : t_{5%} = τ ln 20 ≈ 3τ. Au-delà de 5τ environ, on considère le régime permanent atteint." },
          { t: "formule", x: "τ = 2 ms : u_{C} atteint 95 % de E au bout de 6 ms environ" },
        ],
      ],
      minitest: [
        { id: "ec1", type: "calcul", niveau: "revision", gen: () => { const Rr = pick([1, 2, 5, 10]), C = pick([1, 2, 10, 100]); return { enonce: `Circuit RC série (R = ${Rr} kΩ, C = ${C} µF) soumis à un échelon. Avec l'approximation t_{5%} ≈ 3τ, au bout de combien de temps (en ms) le régime permanent est-il atteint à 5 % près ?`, reponse: num(3 * Rr * C), unite: "ms", explication: `τ = RC = ${fr(Rr * C)} ms, donc t_{5%} ≈ 3τ = ${fr(3 * Rr * C)} ms.` }; } },
        { id: "ec2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Sur la courbe de charge u_{C}(t), comment lire τ ?", options: ["La tangente à l'origine coupe l'asymptote en t = τ.", "u_{C}(τ) = {{E/2}}.", "u_{C}(τ) = E.", "La courbe coupe l'axe des temps en t = τ."], correct: 0, explication: "Pente à l'origine : {{E/τ}}. La tangente atteint E en t = τ. Autre méthode : u_{C}(τ) ≈ 0,63 E.", pourquoi: { 1: "u_{C} = {{E/2}} en t = τ ln 2 ≈ 0,69τ, pas en τ.", 2: "u_{C} n'atteint E qu'au bout d'un temps infini." } },
          { enonce: "Pour u_{C}(t) = E + A e^{−{{t/τ}}} avec u_{C}(0) = 0, la constante A vaut :", options: ["−E", "E", "0", "{{E/τ}}"], correct: 0, explication: "u_{C}(0) = E + A = 0, donc A = −E.", pourquoi: { 1: "On aurait u_{C}(0) = 2E." } },
        ] },
        { id: "ec3", type: "vf", niveau: "revision", variants: [
          { enonce: "Au bout de t = τ, le condensateur est chargé à environ 63 %.", reponse: true, explication: "1 − e^{−1} ≈ 0,632." },
          { enonce: "La constante A de la solution se détermine avant d'ajouter la solution particulière.", reponse: false, explication: "On applique la condition initiale à la solution **complète** (homogène + particulière)." },
        ] },
      ],
    },
    {
      id: "libre",
      titre: "Régime libre : la décharge",
      cartes: [
        [
          { t: "def", x: "[r]Régime libre[/r] : il n'y a plus de source (E = 0) ; le circuit évolue seulement grâce à l'énergie qu'il avait stockée." },
          { t: "expl", x: "Décharge d'un condensateur chargé sous U_{0} dans R : R i + u_{C} = 0, d'où RC {{du_{C}|dt}} + u_{C} = 0." },
          { t: "formule", x: "u_{C}(t) = U_{0} e^{−{{t/τ}}} et i(t) = −{{U_{0}|R}} e^{−{{t/τ}}} (courant dans le sens de la flèche de charge)" },
          { t: "figure", svg: FIG_DECHARGE, legende: "Décharge : la tangente à l'origine coupe l'axe des temps en t = τ ; u_{C}(τ) ≈ 0,37 U_{0}." },
        ],
        [
          { t: "def", x: "[r]Temps de demi-décroissance[/r] : u_{C} est divisée par 2 au bout de t_{½} = τ ln 2 ≈ 0,69τ, puis encore par 2 au bout de 2t_{½}, etc." },
          { t: "expl", x: "Pour un RL dont on court-circuite la source : i(t) = I_{0} e^{−{{t/τ}}} avec τ = {{L/R}}. Même forme, même lecture de τ." },
          { t: "formule", x: "U_{0} = 10 V, τ = 2 s : u_{C}(2 s) = 10 e^{−1} ≈ 3,7 V ; u_{C}(10 s) = 10 e^{−5} ≈ 0,07 V" },
        ],
      ],
      minitest: [
        { id: "li1", type: "calcul", niveau: "revision", gen: () => { const U0 = pick([8, 12, 16, 20, 24, 32]), n = R(1, 3); return { enonce: `Un condensateur chargé sous U_{0} = ${U0} V se décharge dans une résistance. Que vaut u_{C} au bout de ${n} fois le temps de demi-décroissance t_{½} = τ ln 2 (en V) ?`, reponse: num(U0 / 2 ** n), unite: "V", explication: `À chaque t_{½}, la tension est divisée par 2 : u_{C} = {{${U0}|2^{${n}}}} = ${fr(U0 / 2 ** n)} V. (En effet e^{−n ln 2} = 2^{−n}.)` }; } },
        { id: "li2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Sur la courbe de décharge u_{C}(t) = U_{0} e^{−{{t/τ}}}, la tangente à l'origine coupe l'axe des temps en :", options: ["t = τ", "t = τ ln 2", "t = 5τ", "t = 0"], correct: 0, explication: "Pente à l'origine : −{{U_{0}|τ}} : la tangente atteint 0 en t = τ.", pourquoi: { 1: "C'est l'instant où u_{C} vaut {{U_{0}|2}}." } },
          { enonce: "Au bout de t = τ, la tension d'un condensateur qui se décharge vaut environ :", options: ["37 % de U_{0}", "63 % de U_{0}", "50 % de U_{0}", "5 % de U_{0}"], correct: 0, explication: "e^{−1} ≈ 0,37.", pourquoi: { 1: "63 % est ce qui a été **perdu** (ou la valeur atteinte lors d'une charge)." } },
        ] },
      ],
    },
    {
      id: "rl",
      titre: "Circuit RL soumis à un échelon",
      cartes: [
        [
          { t: "expl", x: "Circuit RL série (figure plus haut), bobine sans courant à t = 0^{−}. Par continuité, i(0^{+}) = 0. En régime permanent, la bobine est un fil : i_{∞} = {{E/R}}." },
          { t: "formule", x: "i(t) = {{E/R}} (1 − e^{−{{t/τ}}}) avec τ = {{L/R}}" },
          { t: "formule", x: "u_{L}(t) = L {{di|dt}} = E e^{−{{t/τ}}}" },
          { t: "expl", x: "La tension u_{L} saute de 0 à E à la fermeture : c'est permis, seule i doit être continue." },
          { t: "formule", x: "E = 10 V, R = 100 Ω, L = 50 mH : τ = 0,5 ms et i_{∞} = 0,1 A" },
        ],
        [
          { t: "expl", x: "Ouverture brutale d'un circuit qui contient une bobine : le courant voudrait passer instantanément à 0, ce qui est impossible. Une très grande tension L {{di|dt}} apparaît et provoque une **étincelle** aux bornes de l'interrupteur." },
          { t: "expl", x: "Solution pratique : une diode « de roue libre » en parallèle sur la bobine laisse le courant décroître doucement, en régime libre." },
          { t: "cases", items: ["RC : grandeur continue u_{C}, τ = RC", "RL : grandeur continue i, τ = {{L/R}}", "plus R est grand, plus le RC est lent", "plus R est grand, plus le RL est rapide"] },
        ],
      ],
      minitest: [
        { id: "rl1", type: "calcul", niveau: "revision", gen: () => { const E = pick([5, 6, 10, 12, 24]), Rr = pick([10, 20, 50, 100]); return { enonce: `Un circuit RL série (R = ${Rr} Ω) est alimenté par un échelon E = ${E} V. Quelle est l'intensité en régime permanent, en A ?`, reponse: num(E / Rr), unite: "A", explication: `En régime permanent la bobine est un fil : i_{∞} = {{E/R}} = {{${E}|${Rr}}} = ${fr(E / Rr)} A.` }; } },
        { id: "rl2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Juste après la fermeture d'un circuit RL série (i nul avant), la tension aux bornes de la bobine vaut :", options: ["E", "0", "{{E/2}}", "RE"], correct: 0, explication: "i(0^{+}) = 0 donc u_{R}(0^{+}) = 0 et u_{L}(0^{+}) = E.", pourquoi: { 1: "C'est le **courant** qui est nul à 0^{+}, pas la tension de la bobine." } },
          { enonce: "Si on double R dans un circuit RL, la constante de temps :", options: ["est divisée par 2", "double", "ne change pas", "est multipliée par 4"], correct: 0, explication: "τ = {{L/R}} : elle est inversement proportionnelle à R.", pourquoi: { 1: "C'est vrai pour un RC (τ = RC), pas pour un RL." } },
        ] },
      ],
    },
    {
      id: "energie",
      titre: "Bilans d'énergie",
      cartes: [
        [
          { t: "expl", x: "Méthode : on multiplie la loi des mailles par i. Pour le RC : E i = R i^{2} + u_{C} C {{du_{C}|dt}}." },
          { t: "formule", x: "E i = R i^{2} + {{d|dt}}({{1/2}} C u_{C}^{2})" },
          { t: "expl", x: "Lecture : puissance fournie par la source = puissance dissipée par effet Joule + variation de l'énergie stockée dans le condensateur." },
          { t: "def", x: "[r]Bilan de la charge complète[/r] (de 0 à E) : la source fournit W_{g} = E × Q = C E^{2} ; le condensateur stocke {{1/2}} C E^{2} ; la résistance dissipe donc [r]{{1/2}} C E^{2}, quelle que soit la valeur de R[/r]." },
          { t: "formule", x: "C = 1 mF, E = 10 V : W_{g} = 0,1 J, stocké 0,05 J, dissipé 0,05 J (rendement 50 %)" },
        ],
        [
          { t: "expl", x: "Pour le RL : E i = R i^{2} + {{d|dt}}({{1/2}} L i^{2}). En régime permanent, toute la puissance de la source part en effet Joule (E i_{∞} = R i_{∞}^{2})." },
          { t: "expl", x: "En régime libre (décharge), toute l'énergie stockée au départ finit dissipée dans la résistance : {{1/2}} C U_{0}^{2} pour un RC, {{1/2}} L I_{0}^{2} pour un RL." },
          { t: "expl", x: "Pourquoi R n'intervient pas dans le bilan de charge : une petite résistance donne un grand courant pendant peu de temps, une grande résistance un petit courant pendant longtemps ; l'énergie dissipée est la même." },
        ],
      ],
      minitest: [
        { id: "en1", type: "calcul", niveau: "revision", gen: () => { const C = pick([10, 47, 100, 220, 1000]), E = pick([5, 10, 12, 20]); const W = 0.5 * C * E * E / 1000; return { enonce: `On charge complètement un condensateur de ${C} µF, initialement déchargé, sous E = ${E} V à travers une résistance. Quelle énergie est dissipée dans la résistance, en mJ ?`, reponse: num(W), unite: "mJ", explication: `La source fournit C E^{2}, le condensateur en garde {{1/2}} C E^{2} : la résistance dissipe {{1/2}} C E^{2} = {{1/2}} × ${C} × 10^{-6} × ${E * E} = ${fr(W)} mJ.` }; } },
        { id: "en2", type: "calcul", niveau: "revision", gen: () => { const L = pick([10, 50, 100, 200, 500]), I = pick([0.1, 0.2, 0.5, 1, 2]); const W = 0.5 * L * I * I; return { enonce: `Une bobine de ${L} mH est parcourue par ${fr(I)} A. Quelle énergie stocke-t-elle, en mJ ?`, reponse: num(W), unite: "mJ", explication: `E_{L} = {{1/2}} L i^{2} = {{1/2}} × ${L} × 10^{-3} × ${fr(I * I)} = ${fr(W / 1000)} J = ${fr(W)} mJ.` }; } },
        { id: "en3", type: "vf", niveau: "revision", variants: [
          { enonce: "Lors de la charge d'un condensateur à travers R, l'énergie dissipée par effet Joule dépend de R.", reponse: false, explication: "Elle vaut toujours {{1/2}} C E^{2}, quelle que soit R ; seule la durée de la charge dépend de R." },
          { enonce: "Lors d'une charge complète, la source fournit deux fois l'énergie finalement stockée dans le condensateur.", reponse: true, explication: "W_{g} = C E^{2} = 2 × {{1/2}} C E^{2}." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Charge d'un condensateur",
      enonce: [
        { t: "texte", x: "Un circuit RC série (R = 10 kΩ, C = 100 µF, condensateur déchargé) est soumis à t = 0 à un échelon E = 5,0 V." },
        { t: "texte", x: "1) Calcule τ et i(0^{+}).\n2) Calcule u_{C} à t = 2,0 s.\n3) À quel instant u_{C} atteint-elle 4,0 V ?" },
      ],
      corrige: [
        { t: "expl", x: "1) τ = RC = 10^{4} × 10^{-4} = **1,0 s**. Par continuité u_{C}(0^{+}) = 0, donc i(0^{+}) = {{E/R}} = {{5,0|10^{4}}} = **0,50 mA**." },
        { t: "expl", x: "2) u_{C}(t) = E(1 − e^{−{{t/τ}}}), donc u_{C}(2,0 s) = 5,0 × (1 − e^{−2}) ≈ **4,3 V**." },
        { t: "expl", x: "3) 1 − e^{−{{t/τ}}} = {{4,0|5,0}} donne e^{−{{t/τ}}} = 0,20, soit t = τ ln 5 ≈ **1,6 s**." },
        { t: "texte", x: "Vérification : 1,6 s est entre τ (63 %, soit 3,2 V) et 2τ (4,3 V) : cohérent avec 4,0 V." },
      ],
    },
    {
      titre: "Exercice 2 — Établissement du courant dans une bobine",
      enonce: [
        { t: "texte", x: "Un circuit RL série (E = 12 V, R = 24 Ω, L = 0,48 H) est fermé à t = 0, sans courant auparavant." },
        { t: "texte", x: "1) Calcule τ et l'intensité finale.\n2) Donne u_{L}(0^{+}) et i(τ).\n3) Quelle énergie la bobine stocke-t-elle en régime permanent ?" },
      ],
      corrige: [
        { t: "expl", x: "1) τ = {{L/R}} = {{0,48|24}} = **20 ms** ; i_{∞} = {{E/R}} = {{12|24}} = **0,50 A**." },
        { t: "expl", x: "2) i(0^{+}) = 0 par continuité, donc u_{R}(0^{+}) = 0 et **u_{L}(0^{+}) = E = 12 V**. Puis i(τ) = 0,50 × (1 − e^{−1}) ≈ **0,32 A**." },
        { t: "expl", x: "3) E_{L} = {{1/2}} L i_{∞}^{2} = {{1/2}} × 0,48 × 0,25 = **0,060 J**." },
        { t: "figure", svg: curveFig(true, "i", "", "0,5 A"), legende: "Allure de i(t) : même forme que la charge d'un condensateur, avec τ = 20 ms." },
      ],
    },
    {
      titre: "Exercice 3 — Un circuit à deux mailles",
      enonce: [
        { t: "texte", x: "La source E = 12 V alimente R_{1} = 2,0 kΩ, suivie de R_{2} = 2,0 kΩ en parallèle avec C = 1,0 µF (déchargé). On ferme le circuit à t = 0." },
        { t: "figure", svg: FIG_2M, legende: "u est la tension commune à R_{2} et C." },
        { t: "texte", x: "1) Établis l'équation différentielle vérifiée par u.\n2) Donne τ, la valeur finale u_{∞} et u(t).\n3) Calcule i_{1}(0^{+})." },
      ],
      corrige: [
        { t: "expl", x: "1) Loi des nœuds : i_{1} = i_{2} + i_{C}, avec i_{1} = {{E − u|R_{1}}}, i_{2} = {{u|R_{2}}} et i_{C} = C {{du|dt}}." },
        { t: "expl", x: "Donc C {{du|dt}} + u({{1|R_{1}}} + {{1|R_{2}}}) = {{E|R_{1}}}, soit τ {{du|dt}} + u = {{R_{2}|R_{1} + R_{2}}} E, avec τ = C {{R_{1} R_{2}|R_{1} + R_{2}}}." },
        { t: "expl", x: "2) τ = 10^{-6} × 10^{3} = **1,0 ms** ; u_{∞} = {{1|2}} × 12 = **6,0 V** (en régime permanent, C est un interrupteur ouvert : diviseur de tension). Avec u(0^{+}) = 0 : **u(t) = 6,0 (1 − e^{−{{t/τ}}})** (en V)." },
        { t: "expl", x: "3) À t = 0^{+}, u = 0 : le condensateur court-circuite R_{2}. i_{1}(0^{+}) = {{E|R_{1}}} = **6,0 mA**." },
        { t: "texte", x: "Remarque : τ = R_{éq} C, où R_{éq} = R_{1} ∥ R_{2} est la résistance « vue » par le condensateur, source éteinte." },
      ],
    },
    {
      titre: "Exercice 4 — Où passe l'énergie ?",
      enonce: [
        { t: "texte", x: "On charge un condensateur C = 1,0 mF (déchargé) sous E = 10 V à travers R = 100 Ω." },
        { t: "texte", x: "1) Calcule l'énergie fournie par la source, stockée par C, dissipée dans R.\n2) Que deviennent ces valeurs si R = 200 Ω ?\n3) Vérifie la valeur dissipée en calculant ∫ R i^{2} dt." },
      ],
      corrige: [
        { t: "expl", x: "1) Charge finale Q = C E = 10^{-2} C. Source : W_{g} = E Q = **0,10 J**. Stockée : {{1/2}} C E^{2} = **0,050 J**. Dissipée : 0,10 − 0,050 = **0,050 J**." },
        { t: "expl", x: "2) **Rien ne change** : ces énergies ne dépendent pas de R. Seule la durée de la charge double (τ passe de 0,1 s à 0,2 s)." },
        { t: "expl", x: "3) i = {{E/R}} e^{−{{t/τ}}}, donc ∫[0;∞] R i^{2} dt = {{E^{2}/R}} × {{τ|2}} = {{E^{2}|R}} × {{RC|2}} = {{1/2}} C E^{2} = 0,050 J. ✓" },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => retry(() => { const E = pick([5, 10, 12, 15]), tau = pick([1, 2, 5]), t = pick([0.5, 1, 2, 3, 4, 5]); const u = safeRound(E * (1 - Math.exp(-t / tau)), 2); if (u === null) return null; return { enonce: `Un condensateur déchargé se charge dans un RC série (τ = ${tau} ms) sous E = ${E} V. Calcule u_{C} à t = ${fr(t)} ms, en V, arrondie au centième.`, reponse: num(u), unite: "V", explication: `u_{C} = E(1 − e^{−{{t/τ}}}) = ${E} × (1 − e^{−${fr(t / tau)}}) ≈ ${fr(u)} V.` }; }) },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const [a, b] = pick([[2, 2], [6, 3], [4, 4], [12, 6], [10, 15], [20, 30], [3, 6]]); const C = pick([1, 2, 10]); return { enonce: `Une source E alimente R_{1} = ${a} kΩ en série avec (R_{2} = ${b} kΩ en parallèle avec C = ${C} µF). Calcule la constante de temps du circuit, en ms.`, reponse: num(par(a, b) * C), unite: "ms", explication: `L'équation donne τ = C {{R_{1} R_{2}|R_{1} + R_{2}}} = ${C} µF × ${fr(par(a, b))} kΩ = ${fr(par(a, b) * C)} ms. Piège : ce n'est ni R_{1} C ni (R_{1} + R_{2}) C.` }; } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Un RC série (condensateur déchargé) est soumis à un échelon E. Quelles valeurs sont correctes à t = 0^{+} ?", options: ["u_{C} = 0", "i = {{E/R}}", "u_{R} = 0", "{{du_{C}|dt}} = 0"], correct: [0, 1], explication: "u_{C} est continue (0), donc u_{R} = E et i = {{E/R}}. Et {{du_{C}|dt}} = {{i/C}} = {{E|RC}} ≠ 0.", pourquoi: { 2: "u_{R} = E − u_{C} = E.", 3: "La pente à l'origine vaut {{E/τ}} : c'est elle qui donne la tangente." } },
      { enonce: "Un RL série (aucun courant avant) est soumis à un échelon E. Quelles valeurs sont correctes à t = 0^{+} ?", options: ["i = 0", "u_{L} = E", "u_{L} = 0", "i = {{E/R}}"], correct: [0, 1], explication: "i est continu (0), donc u_{R} = 0 et u_{L} = E.", pourquoi: { 2: "u_{L} = 0 en régime permanent, pas à 0^{+}.", 3: "{{E/R}} est la valeur finale, atteinte au bout de quelques τ." } },
    ] },
    { id: "f4", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles grandeurs sont forcément continues lors d'une commutation ?", options: ["la charge q d'un condensateur", "le courant dans une bobine", "le courant dans un condensateur", "la tension aux bornes d'une résistance en série avec un condensateur"], correct: [0, 1], explication: "q = C u_{C} est continue comme u_{C} ; i_{L} est continu. Les autres peuvent sauter.", pourquoi: { 2: "i = C {{du_{C}|dt}} saute à la fermeture.", 3: "u_{R} = R i saute avec i." } },
      { enonce: "Quelles affirmations sur τ sont vraies ?", options: ["Pour un RC, τ augmente si R augmente.", "Pour un RL, τ diminue si R augmente.", "τ se mesure en s^{-1}.", "Au bout de τ, le régime permanent est atteint."], correct: [0, 1], explication: "τ = RC et τ = {{L/R}} sont des temps. Au bout de τ, on n'est qu'à 63 % de l'évolution ; il faut environ 3τ à 5τ.", pourquoi: { 2: "τ est un temps (en s).", 3: "À t = τ, il reste 37 % de l'écart à la valeur finale." } },
    ] },
    { id: "f5", type: "calcul", niveau: "comprehension", gen: () => { const C = pick([100, 220, 470, 1000]), E = pick([6, 10, 12]), Rr = pick([10, 100, 1000]); const W = 0.5 * C * E * E / 1000; return { enonce: `Un condensateur de ${C} µF, déchargé, est chargé sous ${E} V à travers une résistance de ${Rr} Ω. Quelle énergie la résistance a-t-elle dissipée à la fin de la charge, en mJ ?`, reponse: num(W), unite: "mJ", explication: `W_{Joule} = {{1/2}} C E^{2} = {{1/2}} × ${C} × 10^{-6} × ${E * E} = ${fr(W)} mJ. La valeur de R (${Rr} Ω) ne sert à rien : elle ne change que la durée de la charge.` }; } },
    { id: "f6", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Le temps de réponse à 5 % d'un circuit du premier ordre vaut exactement 3τ.", reponse: false, explication: "Il vaut τ ln 20 ≈ 2,996τ : 3τ est une très bonne approximation, pas une valeur exacte." },
      { enonce: "La solution u_{C}(t) = E + (u_{C}(0^{+}) − E) e^{−{{t/τ}}} reste valable si le condensateur est déjà partiellement chargé à t = 0.", reponse: true, explication: "C'est la forme générale x_{∞} + (x(0^{+}) − x_{∞}) e^{−{{t/τ}}}." },
      { enonce: "Dans un RL soumis à un échelon, le courant atteint {{E/R}} au bout de t = τ.", reponse: false, explication: "Au bout de τ, i ≈ 0,63 {{E/R}}. Il ne fait que tendre vers {{E/R}}." },
      { enonce: "L'ouverture brutale d'un circuit contenant une bobine parcourue par un courant peut créer une étincelle.", reponse: true, explication: "i ne peut pas s'annuler instantanément : L {{di|dt}} devient très grand." },
    ] },
    { id: "f7", type: "calcul", niveau: "comprehension", gen: () => { const tau = pick([1, 2, 4, 5, 10]), Rr = pick([1, 2, 5, 10]); return { enonce: `Sur la courbe de charge d'un RC (R = ${Rr} kΩ), la tangente à l'origine coupe l'asymptote horizontale à t = ${tau} ms. Calcule C, en µF.`, reponse: num(tau / Rr), unite: "µF", explication: `La tangente coupe l'asymptote en t = τ, donc τ = ${tau} ms et C = {{τ/R}} = {{${tau} × 10^{-3}|${Rr} × 10^{3}}} = ${fr(tau / Rr)} × 10^{-6} F = ${fr(tau / Rr)} µF.` }; } },
    { id: "f8", type: "calcul", niveau: "comprehension", gen: () => { const U0 = pick([2, 4, 6, 10]), E = pick([12, 16, 20]); return { enonce: `Un condensateur déjà chargé sous U_{0} = ${U0} V est branché à t = 0 dans un RC série alimenté par E = ${E} V. Que vaut u_{C} à t = τ ln 2, en V ?`, reponse: num(E + (U0 - E) / 2), unite: "V", explication: `u_{C}(t) = E + (U_{0} − E) e^{−{{t/τ}}}, et e^{−ln 2} = {{1/2}}. Donc u_{C} = ${E} + {{${U0} − ${E}|2}} = ${fr(E + (U0 - E) / 2)} V : la moitié de l'écart initial a été comblée.` }; } },
  ],
  verifications: [
    "Solutions u_{C}(t), i(t), u_{L}(t) comparées à une intégration numérique (méthode d'Euler, pas fin) des équations différentielles (script Python).",
    "Bilan d'énergie de la charge (W_{g} = C E^{2}, Joule = {{1/2}} C E^{2} pour plusieurs R) vérifié par intégration numérique de R i^{2} (script).",
    "Circuit à deux mailles : τ et u_{∞} vérifiés par simulation numérique du circuit (script).",
    "Corrigés recalculés : 4,32 V ; ln 5 ≈ 1,61 s ; 0,316 A ; 0,060 J ; 6,0 V ; 6,0 mA.",
    "Chaque générateur tiré des centaines de fois et comparé à un calcul indépendant à partir des nombres de l'énoncé ; arrondis demandés loin des frontières d'arrondi.",
    "Les courbes exponentielles des schémas sont calculées (tangente, 63 %, 95 %, 37 %).",
  ],
  imprecisions: [
    "La diode de roue libre est mentionnée comme culture technique : elle n'est pas exigible au programme.",
  ],
};
