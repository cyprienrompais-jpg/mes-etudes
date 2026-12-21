// CPGE — Étape 4 (Physique-chimie, MPSI et PTSI) : Filtrage linéaire, diagramme de Bode.
// Contenu rédigé par Claude à partir du programme officiel 2021 (signaux périodiques, spectre, filtrage linéaire).
// Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
// Nombre -> texte français (virgule décimale), sans bruit d'arrondi des flottants.
const num = (x) => String(+x.toPrecision(12)).replace(".", ",").replace("-", "−");
const rep = (x) => String(+x.toPrecision(12)).replace(".", ",");
const log10 = (x) => Math.log10(x);

// ---------- Petits calculs complexes (pour tracer les diagrammes de Bode) ----------
const cx = (re, im = 0) => ({ re, im });
const cdiv = (a, b) => { const d = b.re * b.re + b.im * b.im; return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
const cmod = (a) => Math.hypot(a.re, a.im);
const carg = (a) => Math.atan2(a.im, a.re);
const PB1 = (x) => cdiv(cx(1), cx(1, x));
const PH1 = (x) => cdiv(cx(0, x), cx(1, x));
const PB2 = (Q) => (x) => cdiv(cx(1), cx(1 - x * x, x / Q));
const PBD = (Q) => (x) => cdiv(cx(1), cx(1, Q * (x - 1 / x)));

// ---------- Schémas (fond noir : traits blancs et couleurs de la charte) ----------
const COL = { w: "#fff", b: "#4ea4ff", o: "#ffa53a", g: "#35d07f", r: "#ff5a5a", v: "#c792ff" };
const DEFS = `<defs>${Object.entries(COL).map(([k, c]) => `<marker id="fl-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join("")}</defs>`;
const SVG = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="13">${DEFS}${body}</svg>`;
const Ln = (x1, y1, x2, y2, c = "w", w = 1.5, ex = "") => `<line x1="${+(+x1).toFixed(1)}" y1="${+(+y1).toFixed(1)}" x2="${+(+x2).toFixed(1)}" y2="${+(+y2).toFixed(1)}" stroke="${COL[c]}" stroke-width="${w}" ${ex}/>`;
const Ar = (x1, y1, x2, y2, c = "w", w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COL[c]}" stroke-width="${w}" marker-end="url(#fl-${c})"/>`;
const Tx = (x, y, s, c = "w", a = "start", fs = 13) => `<text x="${+(+x).toFixed(1)}" y="${+(+y).toFixed(1)}" fill="${COL[c]}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const poly = (pts, c = "w", w = 2, ex = "") => `<polyline points="${pts.map((p) => p.map((u) => +u.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${COL[c]}" stroke-width="${w}" ${ex}/>`;
const DASH = `stroke-dasharray="5 4"`;
const GRID = `stroke-opacity="0.35"`;

// Diagramme de Bode : gain (et phase si demandée), log10(ω/ω₀) de −2 à 2.
// curves : [[H, couleur]] ; asym : points [log x, dB] de la courbe asymptotique ; notes(lx, yg) : textes en plus.
const bode = ({ curves, asym, top, bot, w0 = "ωc", ph = null, phAsym = null, notes = () => "" }) => {
  const X0 = 50, W = 268, Y0 = 10, Hg = 130;
  const lx = (l) => X0 + ((l + 2) * W) / 4;
  const yg = (db) => Y0 + ((top - Math.min(top, Math.max(bot, db))) * Hg) / (top - bot);
  let s = "";
  for (let db = top; db >= bot; db -= 20) s += Ln(X0, yg(db), X0 + W, yg(db), "w", 0.6, GRID) + Tx(X0 - 4, yg(db) + 4, db === 0 ? "0 dB" : num(db), "w", "end", 11);
  for (const l of [-1, 0, 1]) s += Ln(lx(l), Y0, lx(l), Y0 + Hg, "w", 0.6, GRID);
  s += Ln(X0, Y0, X0, Y0 + Hg, "w", 1.2);
  if (asym) s += poly(asym.map(([l, db]) => [lx(l), yg(db)]), "o", 2, DASH);
  for (const [H, c] of curves) { const pts = []; for (let i = 0; i <= 200; i++) { const l = -2 + (4 * i) / 200; pts.push([lx(l), yg(20 * log10(cmod(H(10 ** l))))]); } s += poly(pts, c); }
  s += notes(lx, yg);
  let yb = Y0 + Hg;
  if (ph) {
    const Y1 = Y0 + Hg + 14, Hp = 80;
    const yp = (d) => Y1 + ((ph[0] - d) * Hp) / (ph[0] - ph[1]);
    for (let d = ph[0]; d >= ph[1]; d -= 90) s += Ln(X0, yp(d), X0 + W, yp(d), "w", 0.6, GRID) + Tx(X0 - 4, yp(d) + 4, `${d > 0 ? "+" : d < 0 ? "−" : ""}${Math.abs(d)}°`, "w", "end", 11);
    for (const l of [-1, 0, 1]) s += Ln(lx(l), Y1, lx(l), Y1 + Hp, "w", 0.6, GRID);
    s += Ln(X0, Y1, X0, Y1 + Hp, "w", 1.2);
    if (phAsym) s += poly(phAsym.map(([l, d]) => [lx(l), yp(d)]), "o", 1.5, DASH);
    for (const [H, c] of curves) { const pts = []; for (let i = 0; i <= 200; i++) { const l = -2 + (4 * i) / 200; pts.push([lx(l), yp((carg(H(10 ** l)) * 180) / Math.PI)]); } s += poly(pts, c === "b" ? "g" : c); }
    yb = Y1 + Hp;
  }
  s += Tx(lx(-1), yb + 15, `0,1${w0}`, "w", "middle", 11) + Tx(lx(0), yb + 15, w0, "w", "middle", 11) + Tx(lx(1), yb + 15, `10${w0}`, "w", "middle", 11) + Tx(X0 + W, yb + 15, "ω", "w", "end", 12);
  return SVG(330, yb + 22, s);
};

const FIG_BODE_PB1 = bode({ curves: [[PB1, "b"]], asym: [[-2, 0], [0, 0], [2, -40]], top: 20, bot: -40, ph: [0, -90], phAsym: [[-2, 0], [0, 0], [0, -90], [2, -90]],
  notes: (lx, yg) => Tx(lx(0.9), yg(-8), "−20 dB/déc", "o", "start", 12) + Tx(lx(-1.9), yg(9), "gain", "b", "start", 12) + `<circle cx="${lx(0)}" cy="${yg(-3).toFixed(1)}" r="3" fill="#4ea4ff"/>` + Tx(lx(-0.1), yg(-12), "−3 dB", "b", "end", 11) });
const FIG_BODE_PH1 = bode({ curves: [[PH1, "b"]], asym: [[-2, -40], [0, 0], [2, 0]], top: 20, bot: -40,
  notes: (lx, yg) => Tx(lx(-1.95), yg(-14), "+20 dB/déc", "o", "start", 12) + Tx(lx(1), yg(8), "0 dB", "o", "middle", 12) });
const FIG_BODE_PB2 = bode({ curves: [[PB2(5), "b"], [PB2(0.5), "g"]], asym: [[-2, 0], [0, 0], [2, -80]], top: 20, bot: -80, w0: "ω₀",
  notes: (lx, yg) => Tx(lx(0.1), yg(14), "Q = 5", "b", "start", 12) + Tx(lx(-1.2), yg(-14), "Q = 0,5", "g", "start", 12) + Tx(lx(0.75), yg(-6), "−40 dB/déc", "o", "start", 12) });
const FIG_BODE_PBD = bode({ curves: [[PBD(2), "b"]], asym: [[-2, -46.02], [0, -6.02], [2, -46.02]], top: 20, bot: -60, w0: "ω₀", ph: [90, -90], phAsym: [[-2, 90], [0, 90], [0, -90], [2, -90]],
  notes: (lx, yg) => Tx(lx(-1.95), yg(-11), "+20 dB/déc", "o", "start", 12) + Tx(lx(1.95), yg(-11), "−20 dB/déc", "o", "end", 12) + Tx(lx(0), yg(6), "Q = 2", "b", "middle", 12) });

// Circuit RC (entrée e, sortie s aux bornes de C : passe-bas).
const FIG_RC = SVG(330, 150,
  `<circle cx="40" cy="30" r="3" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="40" cy="120" r="3" fill="none" stroke="#fff" stroke-width="1.5"/>` +
  Ln(43, 30, 110, 30) + `<rect x="110" y="20" width="50" height="20" fill="none" stroke="#fff" stroke-width="2"/>` + Tx(135, 13, "R", "w", "middle") + Ln(160, 30, 290, 30) +
  Ln(210, 30, 210, 68) + Ln(192, 68, 228, 68, "w", 2.5) + Ln(192, 80, 228, 80, "w", 2.5) + Tx(236, 79, "C") + Ln(210, 80, 210, 120) + Ln(43, 120, 290, 120) +
  `<circle cx="290" cy="30" r="3" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="290" cy="120" r="3" fill="none" stroke="#fff" stroke-width="1.5"/>` +
  Ar(30, 115, 30, 38, "o") + Tx(22, 80, "e", "o", "end") + Ar(305, 115, 305, 38, "b") + Tx(313, 80, "s", "b") + Tx(165, 142, "sortie ouverte (rien de branché)", "w", "middle", 11));

// Signal périodique : s(t) = 1 + 1,5 cos(2πt/T), avec sa valeur moyenne.
const FIG_PERIODE = (() => {
  const X0 = 30, Y0 = 110, W = 290, A = 30; const pts = [];
  for (let i = 0; i <= 200; i++) { const t = (2.5 * i) / 200; pts.push([X0 + (W * t) / 2.5, Y0 - A * (1 + 1.5 * Math.cos(2 * Math.PI * t))]); }
  const xT0 = X0, xT1 = X0 + W / 2.5;
  return SVG(330, 175,
    Ar(X0, Y0, X0 + W + 5, Y0, "w", 1.2) + Tx(X0 + W, Y0 + 16, "t", "w", "end") + Ar(X0, 170, X0, 12, "w", 1.2) + Tx(X0 - 5, 20, "s", "w", "end") +
    Ln(X0, Y0 - A, X0 + W, Y0 - A, "r", 1.2, DASH) + Tx(X0 + 8, 165, "- - -  valeur moyenne ⟨s⟩", "r", "start", 12) + poly(pts, "b") +
    Ln(xT0, 25, xT0, 32, "w", 1) + Ln(xT1, 22, xT1, 40, "w", 1, DASH) + Ar(xT0 + 40, 26, xT1 - 2, 26, "o", 1.5) + Ar(xT0 + 40, 26, xT0 + 2, 26, "o", 1.5) + Tx((xT0 + xT1) / 2, 18, "T", "o", "middle"));
})();

// Spectre d'amplitude d'un créneau ±E : raies impaires d'amplitude 4E/(nπ).
const FIG_SPECTRE = (() => {
  const X0 = 30, Y0 = 140, dx = 36, H = 85; let s = "";
  for (let n = 1; n <= 7; n++) { const x = X0 + n * dx; if (n % 2) { const h = H / n; s += Ln(x, Y0, x, Y0 - h, "b", 5) + Tx(x, Y0 + 16, n === 1 ? "f₁" : `${n}f₁`, "w", "middle", 11); } else s += Tx(x, Y0 + 16, "·", "w", "middle", 11); }
  return SVG(330, 170, Ar(X0, Y0, X0 + 290, Y0, "w", 1.2) + Tx(X0 + 290, Y0 + 16, "f", "w", "end") + Ar(X0, Y0, X0, 25, "w", 1.2) + Tx(X0 + 6, 30, "amplitude", "w") + s +
    Tx(X0 + dx + 8, Y0 - H + 4, "A₁ ≈ 1,27 E", "b", "start", 12) + Tx(X0 + 3 * dx + 8, Y0 - H / 3 + 2, "÷3", "b", "start", 12) + Tx(X0 + 5 * dx + 8, Y0 - H / 5 + 2, "÷5", "b", "start", 12) + Tx(X0 + 4 * dx - 10, 60, "pas de raie paire", "w", "start", 11));
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "résultat à retenir" }, { c: "v", x: "unités et ordres de grandeur" }];

export default {
  id: "p-filtrage",
  module: "cpge",
  matiere: "Physique-chimie",
  titre: "Filtrage linéaire, diagramme de Bode",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 4,
  prerequis: ["Oscillateurs libres et forcés : notation complexe, impédances (étape 4)", "Nombres complexes : module et argument (étape 4)", "Niveau bac : logarithme décimal"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Un signal réel (son, mesure d'un capteur, signal radio) est une somme de sinusoïdes de fréquences différentes. Un **filtre** garde certaines fréquences et en atténue d'autres : il enlève un bruit, isole une station radio, extrait une valeur moyenne." },
    { t: "intro", x: "Pour un filtre linéaire, tout se résume à une fonction complexe, la **fonction de transfert** H(jω). Le diagramme de Bode la représente d'un coup d'œil, et on sait le tracer à la main avec des droites (asymptotes)." },
    { t: "liste", items: ["Calculer valeur moyenne et valeur efficace d'un signal périodique", "Lire le spectre d'un signal périodique", "Définir fonction de transfert, gain, gain en décibels, phase", "Étudier les filtres d'ordre 1 (passe-bas, passe-haut)", "Étudier les filtres d'ordre 2 (passe-bas, passe-bande, passe-haut)", "Tracer un diagramme de Bode asymptotique", "Prévoir l'action d'un filtre sur un signal périodique"] },
  ],
  notions: [
    {
      id: "periodiques",
      titre: "Signaux périodiques : moyenne et valeur efficace",
      cartes: [
        [
          { t: "def", x: "Un signal s(t) est [r]périodique[/r] de période T si s(t + T) = s(t) pour tout t. Fréquence f = {{1/T}} (en Hz), pulsation ω = 2πf (en rad·s^{−1})." },
          { t: "def", x: "[r]Valeur moyenne[/r] : ⟨s⟩ = {{1/T}} ∫ s(t) dt, l'intégrale étant prise sur une période. C'est la « composante continue » du signal." },
          { t: "def", x: "[r]Valeur efficace[/r] : S_{eff} = √⟨s^{2}⟩ (racine de la moyenne du carré). C'est la grandeur qui compte pour l'effet Joule." },
          { t: "figure", svg: FIG_PERIODE, legende: "Signal périodique de période T et sa valeur moyenne." },
        ],
        [
          { t: "cases", items: ["Sinusoïde S_{m} cos(ωt + φ) : moyenne 0", "Sinusoïde S_{m} cos(ωt + φ) : S_{eff} = {{S_{m}|√2}}", "S_{0} + S_{m} cos(ωt) : moyenne S_{0}", "S_{0} + S_{m} cos(ωt) : S_{eff} = √(S_{0}^{2} + {{S_{m}^{2}|2}})", "Créneau symétrique ±E : moyenne 0 et S_{eff} = E"] },
          { t: "formule", x: "Exemple : le secteur a une tension efficace de 230 V, donc une amplitude 230 × √2 ≈ 325 V, à f = 50 Hz (T = 20 ms)." },
          { t: "expl", x: "Piège : la valeur efficace d'une somme n'est pas la somme des valeurs efficaces. On calcule d'abord ⟨s^{2}⟩." },
        ],
      ],
      minitest: [
        { id: "pe1", type: "calcul", niveau: "revision", gen: () => { const [a, b, c] = pick([[1, 4, 3], [2, 8, 6], [7, 12, 11], [3, 12, 9], [0.5, 2, 1.5]]); return { enonce: `Calcule la valeur efficace (en V) de s(t) = ${num(a)} + ${num(b)} cos(ωt), en volts.`, reponse: rep(c), unite: "V", explication: `S_{eff} = √(S_{0}^{2} + {{S_{m}^{2}|2}}) = √(${num(a * a)} + {{${num(b * b)}|2}}) = √${num(c * c)} = ${num(c)} V. Piège : ce n'est pas √(${num(a)}^{2} + ${num(b)}^{2}).` }; } },
        { id: "pe2", type: "calcul", niveau: "revision", gen: () => { const T = pick([0.5, 1, 2, 2.5, 4, 5, 20]); return { enonce: `Un signal a une période T = ${num(T)} ms. Calcule sa fréquence (en Hz).`, reponse: rep(1000 / T), unite: "Hz", explication: `f = {{1/T}} = {{1|${num(T)} × 10^{−3}}} = ${num(1000 / T)} Hz.` }; } },
        { id: "pe3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Valeur efficace d'une tension sinusoïdale d'amplitude U_{m} (sans composante continue) :", options: ["{{U_{m}|√2}}", "{{U_{m}|2}}", "U_{m} √2", "0"], correct: 0, explication: "⟨cos^{2}⟩ = {{1/2}}, donc U_{eff} = √({{U_{m}^{2}|2}}) = {{U_{m}|√2}}.", pourquoi: { 3: "C'est la valeur moyenne qui est nulle, pas la valeur efficace.", 2: "Tu as multiplié au lieu de diviser : U_{eff} < U_{m}." } },
          { enonce: "Valeur moyenne de s(t) = 4 + 3 cos(ωt) :", options: ["4", "7", "3", "5"], correct: 0, explication: "La moyenne du cosinus sur une période est nulle : ⟨s⟩ = 4.", pourquoi: { 3: "5 = √(4^{2} + 3^{2}) ne correspond à rien ici ; la valeur efficace serait √(16 + 4,5)." } },
        ] },
      ],
    },
    {
      id: "spectre",
      titre: "Décomposition en sinusoïdes, spectre",
      cartes: [
        [
          { t: "def", x: "Tout signal périodique de fréquence f_{1} (raisonnable) est une somme de sinusoïdes : [r]s(t) = A_{0} + Σ[n=1;∞] A_{n} cos(2πn f_{1} t + φ_{n})[/r] (décomposition de Fourier)." },
          { t: "cases", items: ["A_{0} : valeur moyenne (composante continue)", "n = 1 : le fondamental, de fréquence f_{1}", "n ≥ 2 : l'harmonique de rang n, de fréquence n f_{1}"] },
          { t: "def", x: "Le [r]spectre en amplitude[/r] est le graphe des A_{n} en fonction de la fréquence : une raie par harmonique." },
        ],
        [
          { t: "figure", svg: FIG_SPECTRE, legende: "Créneau symétrique ±E : raies impaires seulement, d'amplitude {{4E|nπ}}." },
          { t: "cases", items: ["Sinusoïde pure : une seule raie", "Créneau ±E : harmoniques impaires, A_{n} = {{4E|nπ}} (décroît en {{1/n}})", "Triangle : harmoniques impaires, décroissance en {{1|n^{2}}}"] },
          { t: "expl", x: "Plus un signal a des variations brutales (sauts), plus ses harmoniques de rang élevé sont importantes : il est « riche en hautes fréquences »." },
          { t: "formule", x: "Exemple : s(t) = 2 + 3 cos(2π × 100 t) + cos(2π × 300 t) : moyenne 2, fondamental 100 Hz (amplitude 3), harmonique de rang 3 à 300 Hz (amplitude 1)." },
        ],
      ],
      minitest: [
        { id: "sp1", type: "calcul", niveau: "revision", gen: () => { const f = pick([50, 100, 200, 250, 440, 500, 1000]), n = R(2, 7); return { enonce: `Un signal périodique a une fréquence de ${f} Hz. Quelle est la fréquence (en Hz) de son harmonique de rang ${n} ?`, reponse: `${n * f}`, unite: "Hz", explication: `L'harmonique de rang n a la fréquence n f_{1} = ${n} × ${f} = ${n * f} Hz.` }; } },
        { id: "sp2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelles raies contient le spectre d'un créneau symétrique ±E de fréquence f_{1} ?", options: ["f_{1}, 3f_{1}, 5f_{1}… (rangs impairs)", "f_{1}, 2f_{1}, 3f_{1}… (tous les rangs)", "2f_{1}, 4f_{1}… (rangs pairs)", "seulement f_{1}"], correct: 0, explication: "Le créneau symétrique ne contient que des harmoniques impaires, d'amplitude {{4E|nπ}}.", pourquoi: { 3: "Une seule raie correspond à une sinusoïde pure, pas à un créneau." } },
          { enonce: "Dans s(t) = A_{0} + Σ A_{n} cos(2πn f_{1} t + φ_{n}), que représente A_{0} ?", options: ["la valeur moyenne", "la valeur efficace", "l'amplitude du fondamental", "la fréquence"], correct: 0, explication: "Les cosinus ont une moyenne nulle : il reste ⟨s⟩ = A_{0}.", pourquoi: { 2: "Le fondamental a l'amplitude A_{1}." } },
        ] },
        { id: "sp3", type: "vf", niveau: "revision", variants: [
          { enonce: "Le spectre d'un créneau symétrique contient des harmoniques de rang pair.", reponse: false, explication: "Seulement des rangs impairs : f_{1}, 3f_{1}, 5f_{1}…" },
          { enonce: "Les harmoniques d'un triangle décroissent plus vite que celles d'un créneau.", reponse: true, explication: "En {{1|n^{2}}} pour le triangle (signal sans saut), en {{1/n}} pour le créneau." },
        ] },
      ],
    },
    {
      id: "transfert",
      titre: "Fonction de transfert, gain en décibels",
      cartes: [
        [
          { t: "def", x: "Un [r]filtre linéaire[/r] transforme une entrée e(t) en une sortie s(t) liées par une équation différentielle linéaire à coefficients constants. En régime sinusoïdal forcé, sa [r]fonction de transfert[/r] est H(jω) = {{S̲|E̲}}." },
          { t: "cases", items: ["Gain : G(ω) = |H(jω)|", "Déphasage : φ(ω) = arg H(jω)", "Entrée E_{m} cos(ωt) → sortie G E_{m} cos(ωt + φ)", "Gain en décibels : G_{dB} = 20 log G (log décimal)"] },
          { t: "expl", x: "Un filtre linéaire ne crée **aucune fréquence nouvelle** : une sinusoïde reste une sinusoïde de même fréquence, seules l'amplitude et la phase changent." },
        ],
        [
          { t: "cases", items: ["G = 1 : 0 dB", "G = 10 : +20 dB", "G = 0,1 : −20 dB", "G = 0,01 : −40 dB", "G = {{1|√2}} : −3 dB", "G = 2 : +6 dB"] },
          { t: "def", x: "[r]Pulsation de coupure[/r] ω_{c} : G(ω_{c}) = {{G_{max}|√2}}, soit G_{dB} = G_{dB,max} − 3 dB. La [r]bande passante[/r] est l'ensemble des ω tels que G ≥ {{G_{max}|√2}}." },
          { t: "def", x: "[r]Diagramme de Bode[/r] : G_{dB} et φ tracés en fonction de log ω. Une **décade** correspond à ω multipliée par 10." },
          { t: "expl", x: "Deux filtres en cascade : H = H_{1} × H_{2} **seulement si** le second ne perturbe pas le premier, c'est-à-dire si l'impédance d'entrée du second est très grande devant l'impédance de sortie du premier." },
        ],
      ],
      minitest: [
        { id: "tr1", type: "calcul", niveau: "revision", gen: () => { const e = pick([-3, -2, -1, 0, 1, 2, 3]); return { enonce: `Un filtre a un gain G = ${num(10 ** e)} à une certaine fréquence. Calcule G_{dB}.`, reponse: `${20 * e}`, unite: "dB", explication: `G_{dB} = 20 log(${num(10 ** e)}) = 20 × (${num(e)}) = ${num(20 * e)} dB.` }; } },
        { id: "tr2", type: "calcul", niveau: "revision", gen: () => { const e = pick([-3, -2, -1, 1, 2]); return { enonce: `Un filtre a un gain de ${num(20 * e)} dB. Calcule son gain G (sans unité).`, reponse: rep(10 ** e), explication: `G = 10^{n} avec n = {{G_{dB}|20}} = {{${num(20 * e)}|20}} = ${num(e)}, donc G = 10^{${num(e)}} = ${num(10 ** e)}.` }; } },
        { id: "tr3", type: "calcul", niveau: "revision", gen: () => { const E = pick([1, 2, 5, 10, 12]), e = pick([-2, -1, 1]); return { enonce: `On envoie une sinusoïde d'amplitude ${E} V dans un filtre dont le gain vaut ${num(20 * e)} dB à cette fréquence. Calcule l'amplitude de la sortie (en V).`, reponse: rep(E * 10 ** e), unite: "V", explication: `${num(20 * e)} dB correspond à G = ${num(10 ** e)}, donc S_{m} = G E_{m} = ${num(10 ** e)} × ${E} = ${num(E * 10 ** e)} V.` }; } },
      ],
    },
    {
      id: "ordre1",
      titre: "Filtres du premier ordre",
      cartes: [
        [
          { t: "figure", svg: FIG_RC, legende: "Filtre RC : sortie aux bornes du condensateur." },
          { t: "expl", x: "Pont diviseur de tension (sortie ouverte) : H = {{Z_{C}|R + Z_{C}}} = {{1|1 + jRCω}}." },
          { t: "def", x: "[r]Passe-bas d'ordre 1[/r] : H = {{H_{0}|1 + j {{ω|ω_{c}}}}}, avec ici H_{0} = 1 et [o]ω_{c} = {{1|RC}}[/o]. Gain G = {{1|√(1 + x^{2})}} où x = {{ω|ω_{c}}}." },
          { t: "cases", items: ["Basse fréquence (x ≪ 1) : H ≈ 1, asymptote 0 dB, φ → 0", "Haute fréquence (x ≫ 1) : H ≈ {{1|jx}}, asymptote de pente −20 dB par décade, φ → −90°", "En ω = ω_{c} : G_{dB} = −3 dB et φ = −45°"] },
        ],
        [
          { t: "figure", svg: FIG_BODE_PB1, legende: "Bode du passe-bas d'ordre 1 : gain (bleu), phase (vert), asymptotes (orange)." },
          { t: "def", x: "[r]Passe-haut d'ordre 1[/r] (on échange R et C, sortie aux bornes de R) : H = {{j x|1 + j x}}. Asymptotes : +20 dB par décade en basse fréquence (φ → +90°), 0 dB en haute fréquence (φ → 0). En ω_{c} : −3 dB et φ = +45°." },
          { t: "figure", svg: FIG_BODE_PH1, legende: "Gain du passe-haut d'ordre 1." },
          { t: "formule", x: "Exemple : R = 1,0 kΩ, C = 100 nF : ω_{c} = {{1|10^{3} × 10^{−7}}} = 10^{4} rad·s^{−1}, f_{c} = {{ω_{c}|2π}} ≈ 1,59 kHz." },
        ],
      ],
      minitest: [
        { id: "o1", type: "calcul", niveau: "revision", gen: () => { const Rk = pick([1, 2, 5, 10]), Cn = pick([10, 20, 50, 100]); return { enonce: `Filtre RC passe-bas : R = ${Rk} kΩ et C = ${Cn} nF. Calcule la pulsation de coupure ω_{c} (en rad·s^{−1}).`, reponse: rep(1 / (Rk * 1e3 * Cn * 1e-9)), unite: "rad·s⁻¹", explication: `RC = ${Rk} × 10^{3} × ${Cn} × 10^{−9} = ${num(Rk * Cn * 1e-6)} s, donc ω_{c} = {{1|RC}} = ${num(1 / (Rk * 1e3 * Cn * 1e-9))} rad·s^{−1}.` }; } },
        { id: "o2", type: "calcul", niveau: "revision", gen: () => { const k = pick([1, 2, 3]); const ph = Math.random() < 0.5; return ph ? { enonce: `D'après le diagramme asymptotique d'un passe-haut d'ordre 1, que vaut G_{dB} pour ω = {{ω_{c}|${10 ** k}}} ?`, reponse: `${-20 * k}`, unite: "dB", explication: `En basse fréquence, H ≈ jx : G_{dB} ≈ 20 log x = 20 log(${num(10 ** -k)}) = ${num(-20 * k)} dB (+20 dB par décade, ${k} décade${k > 1 ? "s" : ""} sous ω_{c}).` } : { enonce: `D'après le diagramme asymptotique d'un passe-bas d'ordre 1, que vaut G_{dB} pour ω = ${10 ** k} ω_{c} ?`, reponse: `${-20 * k}`, unite: "dB", explication: `En haute fréquence, H ≈ {{1|jx}} : G_{dB} ≈ −20 log x = −20 log(${10 ** k}) = ${num(-20 * k)} dB (${k} décade${k > 1 ? "s" : ""} à −20 dB chacune).` }; } },
        { id: "o3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Déphasage d'un passe-bas d'ordre 1 à la pulsation de coupure :", options: ["−45°", "−90°", "0°", "+45°"], correct: 0, explication: "H(ω_{c}) = {{1|1 + j}} : argument −arctan(1) = −45°.", pourquoi: { 1: "−90° est la limite en haute fréquence.", 3: "+45° est la valeur pour le passe-haut." } },
          { enonce: "Gain d'un filtre d'ordre 1 à sa pulsation de coupure, par rapport au maximum :", options: ["−3 dB", "−6 dB", "−20 dB", "0 dB"], correct: 0, explication: "G = {{G_{max}|√2}} et 20 log({{1|√2}}) ≈ −3 dB.", pourquoi: { 1: "−6 dB correspondrait à G divisé par 2.", 2: "−20 dB correspond à G divisé par 10." } },
        ] },
      ],
    },
    {
      id: "ordre2",
      titre: "Filtres du second ordre",
      cartes: [
        [
          { t: "intro", x: "Le circuit RLC série donne trois filtres selon le composant aux bornes duquel on prend la sortie. On note x = {{ω|ω_{0}}}, avec ω_{0} = {{1|√(LC)}} et Q = {{1/R}} √({{L/C}})." },
          { t: "cases", items: ["Passe-bas (sortie sur C) : H = {{H_{0}|1 − x^{2} + j {{x/Q}}}}", "Passe-bande (sortie sur R) : H = {{H_{0}|1 + jQ(x − {{1/x}})}}", "Passe-haut (sortie sur L) : H = {{−H_{0} x^{2}|1 − x^{2} + j {{x/Q}}}}"] },
          { t: "expl", x: "Pour le RLC, H_{0} = 1. On reconnaît un filtre d'ordre 2 au x^{2} (ou au produit x × {{1/x}}) dans la fonction de transfert." },
        ],
        [
          { t: "titre", x: "Passe-bas d'ordre 2" },
          { t: "cases", items: ["BF : H ≈ H_{0}, asymptote horizontale", "HF : H ≈ −{{H_{0}|x^{2}}}, pente −40 dB par décade, φ → −180°", "En x = 1 : H = −jQ H_{0}, G = Q H_{0} et φ = −90°", "Si Q > {{1|√2}} : surtension (bosse) près de ω_{0}"] },
          { t: "figure", svg: FIG_BODE_PB2, legende: "Passe-bas d'ordre 2 : Q = 5 donne un pic de +14 dB en ω₀ ; Q = 0,5, aucun pic." },
          { t: "expl", x: "Passe-haut d'ordre 2 : c'est le symétrique : +40 dB par décade en BF, asymptote horizontale en HF." },
        ],
      ],
      minitest: [
        { id: "d1", type: "calcul", niveau: "revision", gen: () => { const e = pick([-1, 0, 1, 2]); const Q = 10 ** e; return { enonce: `Passe-bas d'ordre 2 de forme H = {{1|1 − x^{2} + j {{x/Q}}}} avec Q = ${num(Q)}. Que vaut G_{dB} à la pulsation ω_{0} ?`, reponse: `${20 * e}`, unite: "dB", explication: `En x = 1 : H = {{Q|j}} = −jQ, donc G = Q = ${num(Q)} et G_{dB} = 20 log(${num(Q)}) = ${num(20 * e)} dB.` }; } },
        { id: "d2", type: "relier", niveau: "revision", variants: [
          { enonce: "RLC série : relie chaque sortie au filtre obtenu.", paires: [["Sortie aux bornes de C", "passe-bas"], ["Sortie aux bornes de R", "passe-bande"], ["Sortie aux bornes de L", "passe-haut"]], explication: "En BF, C est un interrupteur ouvert (toute la tension est sur C) ; en HF, L est un interrupteur ouvert (toute la tension est sur L) ; R n'a de tension que près de ω_{0}." },
          { enonce: "Relie chaque filtre à ses pentes asymptotiques (BF puis HF).", paires: [["Passe-bas d'ordre 2", "0 puis −40 dB/décade"], ["Passe-bande d'ordre 2", "+20 puis −20 dB/décade"], ["Passe-haut d'ordre 2", "+40 puis 0 dB/décade"], ["Passe-bas d'ordre 1", "0 puis −20 dB/décade"]], explication: "La pente d'une asymptote vaut 20 dB par décade fois l'exposant de x dans l'équivalent." },
        ] },
        { id: "d3", type: "calcul", niveau: "revision", gen: () => { const f0 = pick([1000, 2000, 5000, 10000]), Q = pick([2, 4, 5, 10, 20, 50]); return { enonce: `Un passe-bande d'ordre 2 a une fréquence centrale f_{0} = ${f0} Hz et un facteur de qualité Q = ${Q}. Calcule la largeur de sa bande passante Δf (en Hz).`, reponse: rep(f0 / Q), unite: "Hz", explication: `Δf = {{f_{0}|Q}} = {{${f0}|${Q}}} = ${num(f0 / Q)} Hz (même relation que Δω = {{ω_{0}|Q}}).` }; } },
      ],
    },
    {
      id: "bode",
      titre: "Tracer un diagramme de Bode asymptotique",
      cartes: [
        [
          { t: "titre", x: "La méthode" },
          { t: "liste", items: ["1. Écrire H sous forme canonique avec x = {{ω|ω_{0}}}", "2. Chercher l'équivalent de H quand x → 0 (BF)", "3. Chercher l'équivalent de H quand x → ∞ (HF)", "4. Chaque équivalent est de la forme K (jx)^{n} : c'est une droite de pente 20n dB par décade, de phase n × 90° (ajouter 180° si K < 0)", "5. Calculer la valeur exacte en x = 1, puis tracer la courbe réelle"] },
          { t: "expl", x: "Une pente de −20 dB par décade signifie : quand ω est multipliée par 10, le gain est divisé par 10. Avec −40 dB par décade, il est divisé par 100." },
        ],
        [
          { t: "titre", x: "Exemple : passe-bande H = {{1|1 + jQ(x − {{1/x}})}}" },
          { t: "cases", items: ["BF : H ≈ {{1|−j {{Q/x}}}} = {{j x|Q}}, pente +20 dB par décade, φ → +90°", "HF : H ≈ {{1|jQx}}, pente −20 dB par décade, φ → −90°", "En x = 1 : H = 1, G_{dB} = 0 dB et φ = 0", "Les deux asymptotes se coupent en x = 1 à −20 log Q"] },
          { t: "figure", svg: FIG_BODE_PBD, legende: "Passe-bande, Q = 2 : les asymptotes se croisent à −6 dB en ω₀ ; la courbe passe par 0 dB." },
          { t: "expl", x: "Lecture inverse : en regardant les pentes d'un diagramme, on reconnaît le type de filtre et son ordre." },
        ],
      ],
      minitest: [
        { id: "b1", type: "qcm", niveau: "revision", gen: () => { const n = pick([-2, -1, 1, 2]); const expr = n > 0 ? (n === 1 ? "j x" : "(j x)^{2}") : n === -1 ? "{{1|j x}}" : "{{1|(j x)^{2}}}"; const opts = ["+40 dB par décade", "+20 dB par décade", "−20 dB par décade", "−40 dB par décade"]; const c = { 2: 0, 1: 1, "-1": 2, "-2": 3 }[n]; return { enonce: `Dans un domaine de fréquences, H ≈ ${expr} (x = {{ω|ω_{0}}}). Quelle est la pente de l'asymptote du gain ?`, options: opts, correct: c, explication: `|H| = x^{${n}}, donc G_{dB} = ${num(20 * n)} log x : pente de ${num(20 * n)} dB par décade.`, pourquoi: { [c === 1 ? 2 : c === 2 ? 1 : c === 0 ? 3 : 0]: "Attention au signe : une puissance de x au dénominateur donne une pente négative." } }; } },
        { id: "b2", type: "calcul", niveau: "revision", gen: () => { const n = pick([-2, -1, 1, 2]); const expr = n > 0 ? (n === 1 ? "j x" : "(j x)^{2}") : n === -1 ? "{{1|j x}}" : "{{1|(j x)^{2}}}"; return { enonce: `Dans un domaine de fréquences, H ≈ ${expr}. Quelle est la phase φ correspondante, en degrés ?`, reponse: `${90 * n}`, unite: "°", explication: `arg(j) = 90°, donc arg((j x)^{n}) = n × 90° = ${num(90 * n)}°.` }; } },
        { id: "b3", type: "vf", niveau: "revision", variants: [
          { enonce: "Sur une asymptote de pente −20 dB par décade, le gain est divisé par 10 quand ω est multipliée par 10.", reponse: true, explication: "−20 dB correspond à un facteur {{1|10}}." },
          { enonce: "Sur une asymptote de pente −20 dB par décade, le gain est divisé par 2 quand ω est multipliée par 2.", reponse: true, explication: "G ∝ {{1/ω}} sur cette asymptote : doubler ω divise G par 2 (soit −6 dB par octave)." },
          { enonce: "La courbe réelle du gain d'un passe-bas d'ordre 1 passe au-dessus de ses asymptotes en ω_{c}.", reponse: false, explication: "En ω_{c}, la courbe réelle est à −3 dB, donc 3 dB **sous** le point anguleux des asymptotes (0 dB)." },
        ] },
      ],
    },
    {
      id: "action",
      titre: "Action d'un filtre sur un signal périodique",
      cartes: [
        [
          { t: "def", x: "[r]Principe de superposition[/r] : on décompose l'entrée en sinusoïdes ; le filtre multiplie chaque harmonique de rang n par G(nω_{1}) et la décale de φ(nω_{1}) ; la sortie est la somme des harmoniques ainsi transformées." },
          { t: "cases", items: ["Passe-bas avec ω_{c} ≪ ω_{1} : il ne reste que la valeur moyenne (filtre moyenneur)", "Passe-haut avec ω_{c} ≪ ω_{1} : la composante continue est supprimée, le reste passe", "Passe-bande étroit centré sur nω_{1} : il ne reste que l'harmonique de rang n (une sinusoïde)"] },
          { t: "expl", x: "Passe-bas d'ordre 1 pour ω ≫ ω_{c} : H ≈ {{ω_{c}|jω}}, diviser par jω revient à intégrer : il se comporte en **intégrateur** (un créneau devient un triangle). Passe-haut d'ordre 1 pour ω ≪ ω_{c} : H ≈ {{jω|ω_{c}}}, c'est un **dérivateur** (un triangle devient un créneau)." },
        ],
        [
          { t: "expl", x: "Simulation (capacité numérique du programme) : on applique un passe-bas d'ordre 1 aux premières harmoniques d'un créneau." },
          { t: "code", x: "import cmath, math\nf1, fc, E = 1000, 500, 1.0          # creneau +/-E de frequence f1, passe-bas de coupure fc\nH = lambda f: 1 / (1 + 1j * f / fc)  # passe-bas d'ordre 1\nfor n in (1, 3, 5, 7):               # harmoniques impaires du creneau\n    A = 4 * E / (n * math.pi)        # amplitude a l'entree\n    h = H(n * f1)\n    print(n, round(A, 3), \"->\", round(abs(h) * A, 3), \"V ; phase\", round(math.degrees(cmath.phase(h))), \"deg\")\n# 1 1.273 -> 0.569 V ; phase -63 deg\n# 3 0.424 -> 0.07 V ; phase -81 deg\n# 5 0.255 -> 0.025 V ; phase -84 deg\n# 7 0.182 -> 0.013 V ; phase -86 deg" },
          { t: "expl", x: "Les harmoniques sont d'autant plus atténuées que leur rang est élevé : la sortie ressemble à un triangle arrondi." },
          { t: "formule", x: "Exemple : e(t) = 2 + 3 cos(ω_{1} t) dans un passe-bas avec ω_{c} = {{ω_{1}|100}} : la sortie vaut 2 V plus une petite ondulation d'amplitude 3 × {{1|√(1 + 100^{2})}} ≈ 0,03 V." },
        ],
      ],
      minitest: [
        { id: "ac1", type: "calcul", niveau: "revision", gen: () => { const H0 = pick([1, 2, 5, 10]), a = pick([0.5, 1, 1.5, 2, 3]), b = pick([1, 2, 4]); return { enonce: `On envoie e(t) = ${num(a)} + ${b} cos(ω t) (en V) dans un passe-bas d'ordre 1 de gain statique H_{0} = ${H0} et de pulsation de coupure ω_{c} = {{ω|1000}}. Quelle est la valeur moyenne de la sortie (en V) ?`, reponse: rep(H0 * a), unite: "V", explication: `La composante continue (ω = 0) est multipliée par H(0) = H_{0} = ${H0} : ⟨s⟩ = ${H0} × ${num(a)} = ${num(H0 * a)} V. La sinusoïde, 3 décades au-dessus de ω_{c}, est presque supprimée.` }; } },
        { id: "ac2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Un créneau de fréquence très grande devant f_{c} traverse un passe-bas d'ordre 1. La sortie ressemble à :", options: ["un triangle de faible amplitude", "un créneau identique", "une constante non nulle", "un créneau d'amplitude doublée"], correct: 0, explication: "Pour ω ≫ ω_{c}, le passe-bas d'ordre 1 intègre : l'intégrale d'un créneau est un triangle, et le gain est petit.", pourquoi: { 2: "Le créneau symétrique a une moyenne nulle : la composante continue de sortie est nulle." } },
          { enonce: "Pour supprimer la composante continue d'un signal sans toucher à ses variations rapides, on utilise :", options: ["un passe-haut de fréquence de coupure basse", "un passe-bas de fréquence de coupure basse", "un passe-bande très étroit", "un simple fil"], correct: 0, explication: "Le passe-haut a un gain nul en ω = 0 et proche de 1 au-dessus de ω_{c}.", pourquoi: { 1: "Le passe-bas ferait l'inverse : il ne garderait que la composante continue." } },
        ] },
        { id: "ac3", type: "vf", niveau: "revision", variants: [
          { enonce: "Un filtre linéaire peut faire apparaître en sortie une fréquence absente de l'entrée.", reponse: false, explication: "Chaque sinusoïde ressort avec la même fréquence : le spectre de sortie n'a pas de raie nouvelle." },
          { enonce: "Un passe-bas d'ordre 1 se comporte comme un intégrateur pour les pulsations très supérieures à ω_{c}.", reponse: true, explication: "H ≈ {{ω_{c}|jω}} : diviser par jω correspond à intégrer." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Filtre RC passe-bas",
      enonce: [
        { t: "texte", x: "On considère le filtre RC de la figure avec R = 1,0 kΩ et C = 100 nF, sortie ouverte." },
        { t: "figure", svg: FIG_RC, legende: "Entrée e, sortie s aux bornes de C." },
        { t: "texte", x: "1) Établis la fonction de transfert H(jω).\n2) Calcule ω_{c} et f_{c}.\n3) Donne les asymptotes du diagramme de Bode (gain et phase).\n4) L'entrée est e(t) = 5,0 cos(ωt) avec ω = 10^{5} rad·s^{−1}. Donne s(t)." },
      ],
      corrige: [
        { t: "expl", x: "1) Pont diviseur : H = {{Z_{C}|R + Z_{C}}} avec Z_{C} = {{1|jCω}}. On multiplie haut et bas par jCω : H = {{1|1 + jRCω}} = {{1|1 + j {{ω|ω_{c}}}}}." },
        { t: "expl", x: "2) ω_{c} = {{1|RC}} = {{1|10^{3} × 10^{−7}}} = 1,0 × 10^{4} rad·s^{−1} et f_{c} = {{ω_{c}|2π}} ≈ 1,6 kHz." },
        { t: "expl", x: "3) BF : H ≈ 1, G_{dB} = 0 et φ = 0. HF : H ≈ {{ω_{c}|jω}}, G_{dB} = −20 log({{ω|ω_{c}}}) (pente −20 dB par décade) et φ = −90°. Les asymptotes se coupent en ω_{c}." },
        { t: "expl", x: "4) x = {{10^{5}|10^{4}}} = 10. G = {{1|√(1 + 100)}} ≈ 0,0995 et φ = −arctan(10) ≈ −84°." },
        { t: "formule", x: "s(t) ≈ 0,50 cos(10^{5} t − 1,47) (en V, phase en radians)" },
        { t: "texte", x: "Vérification avec l'asymptote : une décade au-dessus de ω_{c}, G ≈ 0,1, donc S_{m} ≈ 0,5 V. Cohérent." },
      ],
    },
    {
      titre: "Exercice 2 — Séparer continu et variable",
      enonce: [
        { t: "texte", x: "Un capteur délivre e(t) = E_{0} + E_{m} cos(2πft) avec E_{0} = 2,0 V, E_{m} = 3,0 V et f = 1,0 kHz. On dispose d'un passe-bas et d'un passe-haut d'ordre 1, tous deux de fréquence de coupure f_{c} = 10 Hz, et de gain maximal 1." },
        { t: "texte", x: "1) Que donne le passe-haut ? Calcule précisément l'amplitude et la phase de sa sortie.\n2) Que donne le passe-bas ? Calcule l'amplitude de l'ondulation restante." },
      ],
      corrige: [
        { t: "expl", x: "1) Passe-haut H = {{jx|1 + jx}} avec x = {{f|f_{c}}}. Composante continue (x = 0) : H = 0, elle est supprimée. Sinusoïde (x = 100) : G = {{100|√(1 + 100^{2})}} ≈ 0,99995 et φ = 90° − arctan(100) ≈ 0,57°." },
        { t: "formule", x: "Sortie du passe-haut ≈ 3,0 cos(2πft) : la partie variable seule" },
        { t: "expl", x: "2) Passe-bas H = {{1|1 + jx}}. Composante continue : H(0) = 1, elle passe entièrement. Sinusoïde : G = {{1|√(1 + 100^{2})}} ≈ 0,0100, l'ondulation a une amplitude 3,0 × 0,0100 ≈ 0,030 V." },
        { t: "formule", x: "Sortie du passe-bas ≈ 2,0 V (+ une ondulation de 0,03 V)" },
        { t: "texte", x: "Vérification : f est 2 décades au-dessus de f_{c}, l'asymptote du passe-bas donne −40 dB, soit un facteur {{1|100}} : 3,0 × 0,01 = 0,03 V." },
      ],
    },
    {
      titre: "Exercice 3 — Passe-bande RLC",
      enonce: [
        { t: "texte", x: "Circuit RLC série alimenté par e, sortie s aux bornes de R. R = 20 Ω, L = 0,10 H, C = 10 µF." },
        { t: "texte", x: "1) Montre que H = {{1|1 + jQ(x − {{1/x}})}} et donne ω_{0} et Q.\n2) Donne les asymptotes et leur point d'intersection.\n3) Calcule la bande passante." },
        { t: "figure", svg: FIG_BODE_PBD, legende: "Allure du diagramme d'un passe-bande (ici tracé pour Q = 2)." },
      ],
      corrige: [
        { t: "expl", x: "1) Pont diviseur : H = {{R|R + j(Lω − {{1|Cω}})}} = {{1|1 + j({{Lω|R}} − {{1|RCω}})}}. Avec ω_{0} = {{1|√(LC)}} et Q = {{L ω_{0}|R}} = {{1|RCω_{0}}}, on obtient {{Lω|R}} = Qx et {{1|RCω}} = {{Q/x}}." },
        { t: "expl", x: "ω_{0} = {{1|√(10^{−6})}} = 1000 rad·s^{−1} et Q = {{0,10 × 1000|20}} = 5." },
        { t: "expl", x: "2) BF : H ≈ {{jx|Q}}, pente +20 dB par décade, φ = +90°. HF : H ≈ {{1|jQx}}, pente −20 dB par décade, φ = −90°. Elles se coupent en x = 1 au niveau −20 log 5 ≈ −14 dB. La courbe réelle passe par 0 dB en ω_{0}." },
        { t: "expl", x: "3) Δω = {{ω_{0}|Q}} = 200 rad·s^{−1}, soit Δf = {{200|2π}} ≈ 32 Hz autour de f_{0} ≈ 159 Hz." },
        { t: "texte", x: "Vérification : Δω = {{R/L}} = {{20|0,10}} = 200 rad·s^{−1}, même résultat." },
      ],
    },
    {
      titre: "Exercice 4 — Extraire un harmonique",
      enonce: [
        { t: "texte", x: "Un créneau symétrique ±E (E = 1,0 V) de fréquence f_{1} = 1,0 kHz attaque un passe-bande H = {{1|1 + jQ(x − {{1/x}})}} de fréquence centrale f_{0} = 3,0 kHz et de facteur de qualité Q = 30." },
        { t: "figure", svg: FIG_SPECTRE, legende: "Spectre du créneau d'entrée." },
        { t: "texte", x: "1) Donne les amplitudes des raies 1, 3 et 5 du créneau.\n2) Calcule le gain du filtre pour chacune.\n3) Décris la sortie." },
      ],
      corrige: [
        { t: "expl", x: "1) A_{n} = {{4E|nπ}} : A_{1} ≈ 1,27 V ; A_{3} ≈ 0,424 V ; A_{5} ≈ 0,255 V." },
        { t: "expl", x: "2) Raie 3 : x = 1, G = 1. Raie 1 : x = {{1/3}}, x − {{1/x}} = −{{8/3}}, G = {{1|√(1 + 80^{2})}} ≈ 0,0125. Raie 5 : x = {{5/3}}, x − {{1/x}} = {{16|15}}, G = {{1|√(1 + 32^{2})}} ≈ 0,031." },
        { t: "expl", x: "3) Amplitudes en sortie : raie 3 : 0,424 V ; raie 1 : 1,27 × 0,0125 ≈ 0,016 V ; raie 5 : 0,255 × 0,031 ≈ 0,008 V." },
        { t: "formule", x: "s(t) ≈ 0,42 cos(2π × 3000 t) : une sinusoïde à 3 kHz" },
        { t: "texte", x: "Vérification : les raies parasites font moins de 4 % de la raie gardée. Le filtre est assez sélectif (Δf = {{3000|30}} = 100 Hz ≪ 1 kHz entre deux raies)." },
      ],
    },
  ],
  testFinal: [
    { id: "ff1", type: "calcul", niveau: "comprehension", gen: () => { const [wc, w, num13] = pick([[4000, 3000, false], [3000, 4000, false], [8000, 6000, false], [6000, 8000, false], [5000, 12000, true], [12000, 5000, true]]); const E = num13 ? pick([13, 26]) : pick([5, 10, 15, 20]); const x = w / wc, G = 1 / Math.sqrt(1 + x * x); return { enonce: `Passe-bas d'ordre 1 : H = {{1|1 + j {{ω|ω_{c}}}}} avec ω_{c} = ${wc} rad·s^{−1}. L'entrée est ${E} cos(${w} t) (en V). Calcule l'amplitude exacte de la sortie (en V).`, reponse: rep(E * G), unite: "V", explication: `x = {{${w}|${wc}}} = ${num(x)}, G = {{1|√(1 + x^{2})}} = {{1|√${num(1 + x * x)}}} = ${num(G)}, donc S_{m} = ${E} × ${num(G)} = ${num(E * G)} V.` }; } },
    { id: "ff2", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Passe-bas d'ordre 1 de pulsation de coupure ω_{c}. Quelles affirmations sont vraies ?", options: ["En ω_{c}, le gain est à −3 dB du gain maximal", "En ω_{c}, le gain vaut la moitié du gain maximal", "Au-delà de ω_{c}, l'asymptote a une pente de −20 dB par décade", "En ω_{c}, la sortie est en retard de 45° sur l'entrée"], correct: [0, 2, 3], explication: "G(ω_{c}) = {{G_{max}|√2}} (−3 dB), pente −20 dB par décade en HF, φ(ω_{c}) = −45°.", pourquoi: { 1: "C'est {{G_{max}|√2}} ≈ 0,707 G_{max}, pas la moitié (qui ferait −6 dB)." } },
      { enonce: "Passe-bande d'ordre 2 de forme H = {{1|1 + jQ(x − {{1/x}})}}. Quelles affirmations sont vraies ?", options: ["Le gain maximal vaut 1 (0 dB), atteint en ω_{0}", "Les asymptotes se coupent à −20 log Q en ω_{0}", "La bande passante vaut Q ω_{0}", "En ω_{0}, la sortie est en phase avec l'entrée"], correct: [0, 1, 3], explication: "En x = 1, H = 1 ; asymptotes {{jx|Q}} et {{1|jQx}} qui valent toutes deux {{1/Q}} en module en x = 1 ; Δω = {{ω_{0}|Q}}.", pourquoi: { 2: "La bande passante est {{ω_{0}|Q}} : elle rétrécit quand Q augmente." } },
    ] },
    { id: "ff3", type: "calcul", niveau: "comprehension", gen: () => { const tau = pick([1e-3, 2e-4, 5e-4, 1e-4, 2.5e-4, 5e-5, 2e-3]); return { enonce: `Un filtre a pour fonction de transfert H = {{1|1 + j × ${num(tau)} × ω}} (ω en rad·s^{−1}). Calcule sa pulsation de coupure (en rad·s^{−1}).`, reponse: rep(1 / tau), unite: "rad·s⁻¹", explication: `On identifie H = {{1|1 + j {{ω|ω_{c}}}}} : {{1|ω_{c}}} = ${num(tau)} s, donc ω_{c} = {{1|${num(tau)}}} = ${num(1 / tau)} rad·s^{−1}.` }; } },
    { id: "ff4", type: "calcul", niveau: "comprehension", gen: () => { const e = pick([0, 1, 2, -1]); const Q = 10 ** e; return { enonce: `Passe-bande d'ordre 2, H = {{1|1 + jQ(x − {{1/x}})}} avec Q = ${num(Q)}. À quel niveau (en dB) se coupent les deux asymptotes du gain ?`, reponse: `${-20 * e}`, unite: "dB", explication: `Les asymptotes sont {{jx|Q}} (BF) et {{1|jQx}} (HF). En x = 1, elles valent toutes deux {{1/Q}} en module : −20 log(${num(Q)}) = ${num(-20 * e)} dB. Piège : ce n'est pas 0 dB (valeur de la courbe réelle en ω_{0}).` }; } },
    { id: "ff5", type: "qcm", niveau: "comprehension", gen: () => { const n = pick([2, 3, 4, 5]); const odd = n % 2 === 1; const opts = ["presque rien (aucune raie à cette fréquence)", `une sinusoïde de ${n} kHz`, `un créneau de ${n} kHz`, "une sinusoïde de 1 kHz"]; return { enonce: `Un créneau symétrique de 1 kHz traverse un passe-bande très sélectif centré sur ${n} kHz. Qu'obtient-on en sortie ?`, options: opts, correct: odd ? 1 : 0, explication: odd ? `Le créneau contient l'harmonique de rang ${n} (impair), d'amplitude {{4E|${n}π}} : le filtre ne garde qu'elle, une sinusoïde à ${n} kHz.` : `Le créneau symétrique n'a pas d'harmonique paire : à ${n} kHz il n'y a aucune raie, donc la sortie est quasi nulle.`, pourquoi: odd ? { 0: `Le rang ${n} est impair : cette raie existe bien dans le créneau.`, 2: "Un filtre très sélectif ne garde qu'une raie : la sortie est sinusoïdale.", 3: "Le fondamental est hors de la bande passante, il est fortement atténué." } : { 1: `Le rang ${n} est pair : un créneau symétrique n'a pas cette raie.`, 2: "Un filtre linéaire ne crée pas de raie absente de l'entrée.", 3: "Le fondamental est hors de la bande passante, il est fortement atténué." } }; } },
    { id: "ff6", type: "calcul", niveau: "comprehension", gen: () => { const wc = pick([100, 200, 500, 1000]), k = pick([10, 20, 50, 100]), E = pick([1, 2, 5, 10]); const w = wc * k; return { enonce: `Un passe-bas d'ordre 1 (ω_{c} = ${wc} rad·s^{−1}) reçoit une sinusoïde d'amplitude ${E} V à ω = ${w} rad·s^{−1}. Avec l'équivalent haute fréquence (comportement intégrateur), calcule l'amplitude de la sortie (en V).`, reponse: rep((E * wc) / w), unite: "V", explication: `Pour ω ≫ ω_{c}, H ≈ {{ω_{c}|jω}}, donc G ≈ {{ω_{c}|ω}} = {{${wc}|${w}}} et S_{m} ≈ ${E} × {{1|${k}}} = ${num((E * wc) / w)} V.` }; } },
    { id: "ff7", type: "calcul", niveau: "comprehension", gen: () => { const [S0, Sm, c] = pick([[1, 4, 3], [2, 8, 6], [7, 12, 11], [3, 12, 9]]); const passe = pick(["bas", "haut"]); const res = passe === "bas" ? S0 : Sm / Math.SQRT2; const resTxt = passe === "bas" ? `${S0}` : `${Sm / 2}√2`; return { enonce: `Le signal e(t) = ${S0} + ${Sm} cos(ωt) (en V) traverse un passe-${passe} idéal de gain 1, dont la pulsation de coupure est 100 fois plus petite que ω. Quelle est la valeur efficace de la sortie (en V) ?${passe === "haut" ? " Donne la valeur exacte (par exemple 3√2)." : ""}`, reponse: passe === "bas" ? `${S0}` : `${Sm / 2}√2`, unite: "V", explication: passe === "bas" ? `Le passe-bas ne garde que la composante continue : s ≈ ${S0} V, de valeur efficace ${S0} V. (L'entrée, elle, avait S_{eff} = ${c} V.)` : `Le passe-haut supprime la composante continue et garde la sinusoïde : S_{eff} = {{${Sm}|√2}} = ${resTxt} V ≈ ${num(+res.toFixed(2))} V.` }; } },
    { id: "ff8", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Si on branche deux filtres l'un après l'autre, la fonction de transfert totale est toujours le produit des deux.", reponse: false, explication: "Seulement si le second filtre ne « charge » pas le premier (impédance d'entrée du second très grande devant l'impédance de sortie du premier)." },
      { enonce: "Un passe-bas d'ordre 2 avec Q = 5 amplifie les signaux de pulsation proche de ω_{0}.", reponse: true, explication: "En ω_{0}, G = Q = 5, soit +14 dB : il y a surtension." },
      { enonce: "Un signal triangulaire passe dans un passe-haut d'ordre 1 avec ω ≪ ω_{c} : la sortie est (presque) un créneau.", reponse: true, explication: "Pour ω ≪ ω_{c}, H ≈ {{jω|ω_{c}}} : le filtre dérive, et la dérivée d'un triangle est un créneau." },
      { enonce: "La pente asymptotique en haute fréquence d'un passe-bas d'ordre 2 est −20 dB par décade.", reponse: false, explication: "H ≈ −{{H_{0}|x^{2}}} : la pente est −40 dB par décade." },
    ] },
  ],
  verifications: [
    "Diagrammes de Bode tracés à partir des fonctions de transfert exactes (calcul complexe dans le fichier) ; asymptotes et valeurs particulières (−3 dB et −45° en ω_c, G = Q en ω₀, intersection à −20 log Q) contrôlées par script Python.",
    "Code Python de simulation exécuté : la sortie affichée en commentaire est celle obtenue.",
    "Exercices recalculés par script : G = 0,0995 et φ = −84,3° (ex. 1) ; 0,99995, 0,57° et 0,0300 V (ex. 2) ; ω₀ = 1000 rad·s⁻¹, Q = 5, −14 dB, Δf = 31,8 Hz (ex. 3) ; gains 0,0125 et 0,0312, amplitudes 0,016 et 0,008 V (ex. 4).",
    "Valeurs efficaces des exemples (paires S₀, Sm donnant un résultat entier) vérifiées par intégration numérique.",
    "Chaque générateur de question tiré 500 fois et sa réponse comparée à un calcul indépendant fait à partir des nombres de l'énoncé (script Node).",
  ],
};
