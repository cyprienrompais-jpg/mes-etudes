// CPGE — Étape 4 (Physique-chimie, MPSI et PTSI) : Oscillateurs libres et forcés.
// Contenu rédigé par Claude à partir du programme officiel 2021 (oscillateur harmonique, circuits du 2e ordre,
// régime sinusoïdal forcé, résonance). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
// Nombre -> texte français (virgule décimale), sans bruit d'arrondi des flottants.
const num = (x) => String(+x.toPrecision(12)).replace(".", ",").replace("-", "−");
const rep = (x) => String(+x.toPrecision(12)).replace(".", ",");

// ---------- Schémas (fond noir : traits blancs et couleurs de la charte) ----------
const COL = { w: "#fff", b: "#4ea4ff", o: "#ffa53a", g: "#35d07f", r: "#ff5a5a", v: "#c792ff" };
const DEFS = `<defs>${Object.entries(COL).map(([k, c]) => `<marker id="fl-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join("")}</defs>`;
const SVG = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="13">${DEFS}${body}</svg>`;
const Ln = (x1, y1, x2, y2, c = "w", w = 1.5, ex = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COL[c]}" stroke-width="${w}" ${ex}/>`;
const Ar = (x1, y1, x2, y2, c = "w", w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COL[c]}" stroke-width="${w}" marker-end="url(#fl-${c})"/>`;
const Tx = (x, y, s, c = "w", a = "start", fs = 13) => `<text x="${x}" y="${y}" fill="${COL[c]}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const poly = (pts, c = "w", w = 2, ex = "") => `<polyline points="${pts.map((p) => p.map((u) => +u.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${COL[c]}" stroke-width="${w}" ${ex}/>`;
const DASH = `stroke-dasharray="4 4"`;

// Masse accrochée à un ressort horizontal.
const FIG_RESSORT = (() => {
  const zz = []; const x0 = 30, x1 = 170, n = 10;
  zz.push([x0, 80]); for (let i = 0; i < n; i++) zz.push([x0 + 10 + ((x1 - x0 - 20) * (i + 0.5)) / n, i % 2 ? 68 : 92]); zz.push([x1 - 10, 80], [x1, 80]);
  let hatch = ""; for (let y = 45; y <= 115; y += 10) hatch += Ln(20, y, 30, y - 8, "w", 1);
  return SVG(330, 150,
    Ln(30, 40, 30, 120, "w", 2) + hatch + poly(zz, "w", 1.5) +
    `<rect x="170" y="58" width="50" height="44" fill="none" stroke="#fff" stroke-width="2"/>` + Tx(195, 85, "m", "w", "middle") +
    Ln(10, 125, 320, 125, "w", 1.5) +
    Ln(150, 135, 150, 115, "w", 1, DASH) + Tx(150, 147, "x = 0", "w", "middle", 12) +
    Ar(195, 135, 290, 135, "b", 1.5) + Tx(300, 140, "x", "b") +
    Ar(170, 50, 125, 50, "o") + Tx(122, 40, "F = −kx", "o", "end") + Tx(100, 62, "k", "w", "middle"));
})();

// Les trois régimes libres : x(0) = 1, vitesse initiale nulle, ω0 = 1.
const xLibre = (Q, t) => {
  const l = 1 / (2 * Q);
  if (Math.abs(Q - 0.5) < 1e-9) return (1 + t) * Math.exp(-t);
  if (Q > 0.5) { const W = Math.sqrt(1 - l * l); return Math.exp(-l * t) * (Math.cos(W * t) + (l / W) * Math.sin(W * t)); }
  const d = Math.sqrt(l * l - 1), r1 = -l + d, r2 = -l - d; return (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
};
const FIG_REGIMES = (() => {
  const X0 = 30, Y0 = 100, W = 290, H = 70, Tm = 20;
  const curve = (Q, c) => { const pts = []; for (let i = 0; i <= 200; i++) { const t = (Tm * i) / 200; pts.push([X0 + (W * t) / Tm, Y0 - H * xLibre(Q, t)]); } return poly(pts, c); };
  return SVG(330, 200,
    Ar(X0, Y0, X0 + W + 5, Y0, "w", 1.5) + Tx(X0 + W, Y0 + 16, "t", "w", "end") + Ar(X0, 185, X0, 15, "w", 1.5) + Tx(X0 - 5, 25, "x", "w", "end") +
    curve(5, "b") + curve(0.5, "g") + curve(0.2, "o") +
    Tx(130, 150, "Q = 5 : pseudo-périodique", "b", "start", 12) + Tx(130, 166, "Q = 0,5 : critique", "g", "start", 12) + Tx(130, 182, "Q = 0,2 : apériodique", "o", "start", 12));
})();

// Circuit RLC série alimenté par un générateur.
const FIG_RLC = (() => {
  let coil = ""; for (let i = 0; i < 4; i++) coil += `<path d="M ${200 + 15 * i} 40 a 7.5 7.5 0 0 1 15 0" fill="none" stroke="#fff" stroke-width="2"/>`;
  return SVG(330, 170,
    Ln(40, 40, 90, 40) + `<rect x="90" y="30" width="50" height="20" fill="none" stroke="#fff" stroke-width="2"/>` + Tx(115, 22, "R", "w", "middle") +
    Ln(140, 40, 200, 40) + coil + Tx(230, 22, "L", "w", "middle") + Ln(260, 40, 290, 40) + Ln(290, 40, 290, 70) +
    Ln(275, 70, 305, 70, "w", 2.5) + Ln(275, 80, 305, 80, "w", 2.5) + Tx(268, 80, "C", "w", "end") + Ln(290, 80, 290, 140) +
    Ln(290, 140, 40, 140) + Ln(40, 140, 40, 110) + `<circle cx="40" cy="90" r="20" fill="none" stroke="#fff" stroke-width="2"/>` + `<path d="M 28 90 q 6 -10 12 0 q 6 10 12 0" fill="none" stroke="#fff" stroke-width="1.5"/>` + Ln(40, 70, 40, 40) +
    Tx(68, 95, "e(t)", "o") + Ar(165, 40, 185, 40, "b") + Tx(170, 62, "i", "b", "middle") + Tx(310, 118, "uC", "v", "end") +
    Ar(318, 100, 318, 58, "v", 1.5));
})();

// Résonance en élongation : amplitude réduite Xm / (Fm/k) en fonction de u = ω/ω0.
const FIG_RESO_X = (() => {
  const X0 = 35, Y0 = 175, W = 280, Hs = 50, Um = 2.5;
  const A = (Q, u) => 1 / Math.sqrt((1 - u * u) ** 2 + (u * u) / (Q * Q));
  const curve = (Q, c) => { const pts = []; for (let i = 0; i <= 200; i++) { const u = (Um * i) / 200; pts.push([X0 + (W * u) / Um, Y0 - Hs * A(Q, u)]); } return poly(pts, c); };
  const xu = (u) => X0 + (W * u) / Um;
  return SVG(330, 205,
    Ar(X0, Y0, X0 + W + 5, Y0, "w", 1.5) + Tx(X0 + W, Y0 + 18, "ω", "w", "end") + Ar(X0, Y0, X0, 10, "w", 1.5) + Tx(X0 + 6, 18, "Xm", "w") +
    Ln(xu(1), Y0, xu(1), 20, "w", 1, DASH) + Tx(xu(1), Y0 + 18, "ω₀", "w", "middle") +
    Ln(X0 - 4, Y0 - Hs, X0, Y0 - Hs) + Tx(X0 - 7, Y0 - Hs + 4, "A", "w", "end") + Ln(X0 - 4, Y0 - 3 * Hs, X0, Y0 - 3 * Hs) + Tx(X0 - 7, Y0 - 3 * Hs + 4, "3A", "w", "end") +
    curve(3, "b") + curve(1, "g") + curve(0.5, "o") +
    Tx(xu(1.25), 45, "Q = 3", "b") + Tx(xu(1.5), 128, "Q = 1", "g") + Tx(xu(0.25), 165, "Q = 0,5", "o"));
})();

// Résonance en intensité : Im / Imax en fonction de u = ω/ω0, bande passante à 1/√2.
const FIG_RESO_I = (() => {
  const X0 = 40, Y0 = 165, W = 275, Hs = 130, Um = 3;
  const A = (Q, u) => (u === 0 ? 0 : 1 / Math.sqrt(1 + Q * Q * (u - 1 / u) ** 2));
  const curve = (Q, c) => { const pts = []; for (let i = 0; i <= 240; i++) { const u = (Um * i) / 240; pts.push([X0 + (W * u) / Um, Y0 - Hs * A(Q, u)]); } return poly(pts, c); };
  const xu = (u) => X0 + (W * u) / Um;
  const Q = 4, u1 = Math.sqrt(1 + 1 / (4 * Q * Q)) - 1 / (2 * Q), u2 = u1 + 1 / Q, yb = Y0 - Hs / Math.SQRT2;
  return SVG(330, 195,
    Ar(X0, Y0, X0 + W + 5, Y0, "w", 1.5) + Tx(X0 + W, Y0 + 18, "ω", "w", "end") + Ar(X0, Y0, X0, 12, "w", 1.5) + Tx(X0 + 6, 18, "Im", "w") +
    Ln(X0 - 4, Y0 - Hs, X0, Y0 - Hs) + Tx(X0 - 5, Y0 - Hs + 4, "Imax", "w", "end", 11) +
    Ln(X0, yb, xu(2.2), yb, "r", 1, DASH) + Tx(xu(2.25), yb + 4, "0,707 Imax", "r", "start", 12) +
    curve(1, "g") + curve(Q, "b") +
    Ln(xu(u1), yb, xu(u1), Y0, "b", 1, DASH) + Ln(xu(u2), yb, xu(u2), Y0, "b", 1, DASH) + Tx(xu(1), Y0 + 18, "Δω", "b", "middle") +
    Tx(xu(1.45), 60, "Q = 4", "b") + Tx(xu(2.1), 132, "Q = 1", "g"));
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "résultat à retenir" }, { c: "v", x: "unités et ordres de grandeur" }];

// Couples (L en H, C en F, √(L/C) en Ω, ω0 en rad/s) qui tombent juste.
const LC = [[0.1, 10e-6, 100, 1000], [1, 1e-6, 1000, 1000], [0.01, 1e-6, 100, 10000], [0.4, 10e-6, 200, 500], [0.05, 0.2e-6, 500, 10000], [0.2, 5e-6, 200, 1000]];
const uF = (c) => num(c * 1e6);

export default {
  id: "p-oscill",
  module: "cpge",
  matiere: "Physique-chimie",
  titre: "Oscillateurs libres et forcés, résonance",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 4,
  prerequis: ["Nombres complexes (étape 4)", "Équations différentielles linéaires d'ordre 2 (étape 3)", "Lois de Newton (étape 3)", "Signaux électriques dans l'ARQS (étape 3)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Une masse au bout d'un ressort, un circuit RLC, une corde de guitare, un pont qui vibre : tous obéissent à la **même équation différentielle**. Ce chapitre étudie cet « oscillateur » une fois pour toutes." },
    { t: "intro", x: "Laissé à lui-même, l'oscillateur oscille puis s'arrête (oscillations libres). Excité par une force ou une tension sinusoïdale, il peut répondre très fort à certaines fréquences : c'est la **résonance**, utile (radio, horloge à quartz) ou dangereuse (ponts, machines)." },
    { t: "liste", items: ["Établir et résoudre l'équation de l'oscillateur harmonique", "Écrire une équation amortie sous forme canonique (ω₀, Q)", "Reconnaître les trois régimes libres", "Utiliser la notation complexe et les impédances", "Étudier la résonance en intensité d'un RLC série", "Étudier la résonance en élongation d'un oscillateur mécanique"] },
  ],
  notions: [
    {
      id: "harmonique",
      titre: "Oscillateur harmonique",
      cartes: [
        [
          { t: "def", x: "Un [r]oscillateur harmonique[/r] est un système dont la grandeur x(t) vérifie ẍ + ω_{0}^{2} x = 0, où ẍ = {{d^{2}x|dt^{2}}}. ω_{0} est la **pulsation propre** (en rad·s^{−1})." },
          { t: "figure", svg: FIG_RESSORT, legende: "Masse m reliée à un ressort de raideur k, sans frottement ; x est l'allongement du ressort." },
          { t: "expl", x: "Masse-ressort horizontal : le ressort exerce F = −kx (x = ℓ − ℓ_{0}, allongement). La deuxième loi donne m ẍ = −kx, donc [o]ω_{0} = √({{k/m}})[/o]." },
          { t: "expl", x: "Circuit LC (condensateur qui se décharge dans une bobine) : L q̈ + {{q/C}} = 0, donc [o]ω_{0} = {{1|√(LC)}}[/o]. Même équation, autre domaine." },
        ],
        [
          { t: "cases", items: ["Solution : x(t) = X_{m} cos(ω_{0} t + φ) = A cos(ω_{0} t) + B sin(ω_{0} t)", "Conditions initiales : A = x(0) et B = {{ẋ(0)|ω_{0}}}", "Amplitude : X_{m} = √(A^{2} + B^{2})", "Période propre : T_{0} = {{2π|ω_{0}}} ; fréquence f_{0} = {{1|T_{0}}}"] },
          { t: "expl", x: "La période ne dépend pas de l'amplitude (**isochronisme**). L'énergie se conserve : E = {{1/2}} m ẋ^{2} + {{1/2}} k x^{2} = {{1/2}} k X_{m}^{2}, elle passe sans cesse de la forme cinétique à la forme potentielle." },
          { t: "formule", x: "Exemple : m = 0,20 kg, k = 20 N·m^{−1} : ω_{0} = √100 = 10 rad·s^{−1}, T_{0} = {{2π|10}} ≈ 0,63 s." },
        ],
      ],
      minitest: [
        { id: "ha1", type: "calcul", niveau: "revision", gen: () => { const w = pick([2, 4, 5, 10, 20]), m = pick([0.1, 0.2, 0.25, 0.5, 1, 2]); const k = m * w * w; return { enonce: `Une masse de ${num(m)} kg est accrochée à un ressort de raideur k = ${num(k)} N·m^{−1}. Calcule la pulsation propre ω_{0} (en rad·s^{−1}).`, reponse: `${w}`, unite: "rad·s⁻¹", explication: `ω_{0} = √({{k/m}}) = √({{${num(k)}|${num(m)}}}) = √${w * w} = ${w} rad·s^{−1}.` }; } },
        { id: "ha2", type: "calcul", niveau: "revision", gen: () => { const w = pick([2, 5, 10]); const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5]]); return { enonce: `Oscillateur harmonique de pulsation ω_{0} = ${w} rad·s^{−1}. À t = 0 : x(0) = ${a} cm et ẋ(0) = ${b * w} cm·s^{−1}. Calcule l'amplitude X_{m} (en cm).`, reponse: `${c}`, unite: "cm", explication: `A = x(0) = ${a} cm et B = {{ẋ(0)|ω_{0}}} = {{${b * w}|${w}}} = ${b} cm, donc X_{m} = √(${a}^{2} + ${b}^{2}) = ${c} cm. Piège : l'amplitude n'est pas x(0).` }; } },
        { id: "ha3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Pulsation propre d'un circuit LC idéal :", options: ["ω_{0} = {{1|√(LC)}}", "ω_{0} = √(LC)", "ω_{0} = √({{L/C}})", "ω_{0} = {{1|LC}}"], correct: 0, explication: "L q̈ + {{q/C}} = 0 donne q̈ + {{1|LC}} q = 0, donc ω_{0}^{2} = {{1|LC}}.", pourquoi: { 2: "√({{L/C}}) est en ohms, pas en rad·s^{−1}.", 3: "C'est ω_{0}^{2}, pas ω_{0}." } },
          { enonce: "Si on double l'amplitude d'un oscillateur harmonique, sa période :", options: ["ne change pas", "double", "est divisée par 2", "est multipliée par √2"], correct: 0, explication: "T_{0} = {{2π|ω_{0}}} ne dépend que de k et m : c'est l'isochronisme.", pourquoi: { 1: "L'amplitude n'apparaît pas dans ω_{0} = √({{k/m}})." } },
        ] },
      ],
    },
    {
      id: "amorti",
      titre: "Oscillateur amorti : forme canonique",
      cartes: [
        [
          { t: "def", x: "Forme canonique d'un [r]oscillateur amorti[/r] : ẍ + {{ω_{0}|Q}} ẋ + ω_{0}^{2} x = 0. Q est le **facteur de qualité** (sans unité) : plus Q est grand, plus l'amortissement est faible." },
          { t: "expl", x: "Masse-ressort avec frottement fluide −αẋ : m ẍ + α ẋ + k x = 0. On divise par m et on identifie : ω_{0} = √({{k/m}}) et {{ω_{0}|Q}} = {{α/m}}, donc [o]Q = {{m ω_{0}|α}} = {{√(km)|α}}[/o]." },
          { t: "expl", x: "Circuit RLC série en régime libre : L q̈ + R q̇ + {{q/C}} = 0. On divise par L : ω_{0} = {{1|√(LC)}} et {{ω_{0}|Q}} = {{R/L}}, donc [o]Q = {{1/R}} √({{L/C}}) = {{L ω_{0}|R}}[/o]." },
        ],
        [
          { t: "figure", svg: FIG_RLC, legende: "Circuit RLC série : la même intensité i traverse R, L et C." },
          { t: "expl", x: "Bilan d'énergie du RLC : {{d|dt}}({{1/2}} L i^{2} + {{q^{2}|2C}}) = −R i^{2} ≤ 0. L'énergie stockée diminue : elle est dissipée par effet Joule dans R." },
          { t: "formule", x: "Exemple : L = 0,1 H, C = 10 µF, R = 20 Ω : ω_{0} = {{1|√(10^{−6})}} = 1000 rad·s^{−1} et Q = {{1|20}} × √({{0,1|10^{−5}}}) = {{100|20}} = 5." },
        ],
      ],
      minitest: [
        { id: "am1", type: "calcul", niveau: "revision", gen: () => { const [L, C, z] = pick(LC); const Rr = pick([10, 20, 25, 50, 100, 200, 400]); return { enonce: `Circuit RLC série : L = ${num(L)} H, C = ${uF(C)} µF, R = ${Rr} Ω. Calcule le facteur de qualité Q.`, reponse: rep(z / Rr), explication: `Q = {{1/R}} √({{L/C}}) = {{1|${Rr}}} × √({{${num(L)}|${uF(C)} × 10^{−6}}}) = {{${z}|${Rr}}} = ${num(z / Rr)}.` }; } },
        { id: "am2", type: "calcul", niveau: "revision", gen: () => { const w = pick([2, 5, 10, 20]), Q = pick([0.25, 0.5, 1, 2, 2.5, 5, 10]); const b = w / Q; return { enonce: `Une grandeur vérifie ẍ + ${num(b)} ẋ + ${w * w} x = 0 (unités SI). Calcule le facteur de qualité Q.`, reponse: rep(Q), explication: `ω_{0}^{2} = ${w * w} donc ω_{0} = ${w} rad·s^{−1}. Puis {{ω_{0}|Q}} = ${num(b)}, donc Q = {{${w}|${num(b)}}} = ${num(Q)}.` }; } },
        { id: "am3", type: "vf", niveau: "revision", variants: [
          { enonce: "Plus le facteur de qualité Q est grand, plus l'amortissement est fort.", reponse: false, explication: "C'est l'inverse : le terme d'amortissement est {{ω_{0}|Q}} ẋ, il diminue quand Q augmente." },
          { enonce: "Pour un RLC série, augmenter R diminue le facteur de qualité.", reponse: true, explication: "Q = {{1/R}} √({{L/C}}) : Q est inversement proportionnel à R." },
          { enonce: "Pour un masse-ressort amorti, Q = {{√(km)|α}}.", reponse: true, explication: "Q = {{m ω_{0}|α}} et m ω_{0} = m √({{k/m}}) = √(km)." },
        ] },
      ],
    },
    {
      id: "regimes",
      titre: "Les trois régimes libres",
      cartes: [
        [
          { t: "def", x: "On cherche des solutions e^{rt} : r vérifie l'[r]équation caractéristique[/r] r^{2} + {{ω_{0}|Q}} r + ω_{0}^{2} = 0, de discriminant Δ = ω_{0}^{2}({{1|Q^{2}}} − 4)." },
          { t: "cases", items: ["Q < {{1/2}} (Δ > 0) : régime **apériodique**, x = A e^{r_{1} t} + B e^{r_{2} t}, retour sans osciller", "Q = {{1/2}} (Δ = 0) : régime **critique**, x = (A + Bt) e^{−ω_{0} t}, retour le plus rapide sans osciller", "Q > {{1/2}} (Δ < 0) : régime **pseudo-périodique**, x = e^{−{{t/τ}}}(A cos Ωt + B sin Ωt)"] },
          { t: "figure", svg: FIG_REGIMES, legende: "Même ω₀, même lâcher (x = 1, vitesse nulle), trois valeurs de Q." },
        ],
        [
          { t: "titre", x: "Régime pseudo-périodique (Q > {{1/2}})" },
          { t: "cases", items: ["Temps d'amortissement : τ = {{2Q|ω_{0}}}", "Pseudo-pulsation : Ω = ω_{0} √(1 − {{1|4Q^{2}}}) (un peu plus petite que ω_{0})", "Pseudo-période : T = {{2π|Ω}} (un peu plus grande que T_{0})", "Nombre d'oscillations visibles : de l'ordre de Q"] },
          { t: "expl", x: "Dans tous les cas, x(t) tend vers 0 : c'est le **régime transitoire**. Il dure quelques τ. Les constantes A et B se trouvent avec x(0) et ẋ(0)." },
          { t: "formule", x: "Exemple : ω_{0} = 1000 rad·s^{−1}, Q = 5 : τ = {{10|1000}} = 10 ms et Ω = 1000 √(0,99) ≈ 995 rad·s^{−1}." },
        ],
      ],
      minitest: [
        { id: "re1", type: "qcm", niveau: "revision", gen: () => { const Q = pick([0.2, 0.3, 0.4, 0.5, 0.8, 2, 10]); const c = Q < 0.5 ? 1 : Q === 0.5 ? 2 : 0; return { enonce: `Un oscillateur amorti a un facteur de qualité Q = ${num(Q)}. Quel est son régime libre ?`, options: ["pseudo-périodique", "apériodique", "critique", "harmonique (sans amortissement)"], correct: c, explication: `On compare Q à {{1/2}} : ${Q < 0.5 ? "Q < {{1/2}}, régime apériodique" : Q === 0.5 ? "Q = {{1/2}}, régime critique" : "Q > {{1/2}}, régime pseudo-périodique"}.`, pourquoi: { 3: "Il y a un amortissement (Q fini) : ce n'est pas un oscillateur harmonique." } }; } },
        { id: "re2", type: "calcul", niveau: "revision", gen: () => { const Q = pick([2, 5, 10, 20]), w = pick([100, 200, 500, 1000]); return { enonce: `Oscillateur pseudo-périodique : ω_{0} = ${w} rad·s^{−1} et Q = ${Q}. Calcule le temps d'amortissement τ = {{2Q|ω_{0}}}, en millisecondes.`, reponse: rep((2 * Q * 1000) / w), unite: "ms", explication: `τ = {{2 × ${Q}|${w}}} = ${num((2 * Q) / w)} s = ${num((2 * Q * 1000) / w)} ms.` }; } },
        { id: "re3", type: "calcul", niveau: "revision", gen: () => { const [L, C, z] = pick(LC); return { enonce: `RLC série avec L = ${num(L)} H et C = ${uF(C)} µF. Quelle résistance (en Ω) donne le régime critique ?`, reponse: `${2 * z}`, unite: "Ω", explication: `Régime critique : Q = {{1/2}}, soit {{1/R}} √({{L/C}}) = {{1/2}}, donc R_{c} = 2 √({{L/C}}) = 2 × ${z} = ${2 * z} Ω.` }; } },
      ],
    },
    {
      id: "complexe",
      titre: "Régime sinusoïdal forcé et notation complexe",
      cartes: [
        [
          { t: "intro", x: "Si on excite l'oscillateur par un signal sinusoïdal de pulsation ω, après le régime transitoire (quelques τ), la réponse est sinusoïdale **de même pulsation ω** : c'est le régime sinusoïdal forcé." },
          { t: "def", x: "À x(t) = X_{m} cos(ωt + φ) on associe le [r]signal complexe[/r] x̲(t) = X_{m} e^{j(ωt + φ)} = X̲ e^{jωt}, avec l'**amplitude complexe** X̲ = X_{m} e^{jφ} (j^{2} = −1). On retrouve x = Re(x̲), X_{m} = |X̲| et φ = arg(X̲)." },
          { t: "cases", items: ["Dériver : multiplier par jω", "Dériver deux fois : multiplier par (jω)^{2} = −ω^{2}", "Intégrer (sans constante) : diviser par jω"] },
        ],
        [
          { t: "def", x: "[r]Impédance complexe[/r] d'un dipôle : Z = {{U̲|I̲}} (en ohms). Les impédances s'additionnent en série ; en parallèle, ce sont les {{1/Z}} qui s'additionnent." },
          { t: "cases", items: ["Résistance : Z_{R} = R", "Bobine : Z_{L} = jLω", "Condensateur : Z_{C} = {{1|jCω}}", "Basse fréquence : bobine = fil, condensateur = interrupteur ouvert", "Haute fréquence : bobine = interrupteur ouvert, condensateur = fil"] },
          { t: "formule", x: "Exemple : R = 30 Ω en série avec L = 40 mH, à ω = 1000 rad·s^{−1} : Z = 30 + 40j, |Z| = √(30^{2} + 40^{2}) = 50 Ω." },
          { t: "expl", x: "Pour lire une phase, regarde le **signe de la partie réelle** : arg(a + jb) = arctan({{b/a}}) seulement si a > 0." },
        ],
      ],
      minitest: [
        { id: "co1", type: "calcul", niveau: "revision", gen: () => { const k = pick([1, 2, 5, 10]); const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [12, 5, 13]]); const Rr = a * k, X = b * k; return { enonce: `Une résistance R = ${Rr} Ω est en série avec une bobine L = ${X} mH. Calcule le module de l'impédance (en Ω) à ω = 1000 rad·s^{−1}.`, reponse: `${c * k}`, unite: "Ω", explication: `Lω = ${X} × 10^{−3} × 1000 = ${X} Ω. Z = ${Rr} + ${X}j, donc |Z| = √(${Rr}^{2} + ${X}^{2}) = ${c * k} Ω.` }; } },
        { id: "co2", type: "qcm", niveau: "revision", variants: [
          { enonce: "En notation complexe, dériver x(t) par rapport au temps revient à :", options: ["multiplier par jω", "diviser par jω", "multiplier par ω", "multiplier par −ω^{2}"], correct: 0, explication: "{{d|dt}} X̲ e^{jωt} = jω X̲ e^{jωt}.", pourquoi: { 1: "Diviser par jω correspond à intégrer.", 3: "−ω^{2} correspond à dériver deux fois." } },
          { enonce: "Impédance complexe d'un condensateur de capacité C :", options: ["{{1|jCω}}", "jCω", "{{C|jω}}", "−jCω"], correct: 0, explication: "i = C {{du/dt}} donne I̲ = jCω U̲, donc Z = {{U̲|I̲}} = {{1|jCω}}.", pourquoi: { 1: "C'est l'admittance {{1/Z}}, pas l'impédance." } },
        ] },
        { id: "co3", type: "vf", niveau: "revision", variants: [
          { enonce: "À haute fréquence, un condensateur se comporte comme un interrupteur ouvert.", reponse: false, explication: "|Z_{C}| = {{1|Cω}} tend vers 0 : il se comporte comme un fil." },
          { enonce: "À basse fréquence, une bobine idéale se comporte comme un fil.", reponse: true, explication: "|Z_{L}| = Lω tend vers 0 quand ω tend vers 0." },
          { enonce: "En régime sinusoïdal forcé, la réponse a la pulsation propre ω_{0} de l'oscillateur.", reponse: false, explication: "Elle a la pulsation ω de l'excitation. ω_{0} n'intervient que dans l'amplitude et la phase." },
        ] },
      ],
    },
    {
      id: "resointensite",
      titre: "Résonance en intensité du RLC série",
      cartes: [
        [
          { t: "expl", x: "RLC série alimenté par e(t) = E_{m} cos(ωt). Loi des mailles en complexe : E̲ = (R + jLω + {{1|jCω}}) I̲, donc I̲ = {{E̲|R + j(Lω − {{1|Cω}})}}." },
          { t: "formule", x: "I_{m}(ω) = {{E_{m}|√(R^{2} + (Lω − {{1|Cω}})^{2})}}" },
          { t: "def", x: "[r]Résonance en intensité[/r] : I_{m} est maximale quand Lω = {{1|Cω}}, soit [o]ω = ω_{0} = {{1|√(LC)}}, quelle que soit R[/o]. Alors I_{max} = {{E_{m}|R}} et i est en phase avec e." },
          { t: "figure", svg: FIG_RESO_I, legende: "Plus Q est grand, plus le pic est étroit ; Δω est mesurée à {{I_{max}|√2}} ≈ 0,707 I_{max}." },
        ],
        [
          { t: "def", x: "La [r]bande passante[/r] est l'intervalle [ω_{1} ; ω_{2}] où I_{m} ≥ {{I_{max}|√2}}. Sa largeur vaut [o]Δω = ω_{2} − ω_{1} = {{ω_{0}|Q}}[/o] (pour le RLC série : Δω = {{R/L}})." },
          { t: "expl", x: "Forme réduite, avec u = {{ω|ω_{0}}} : I_{m} = {{I_{max}|√(1 + Q^{2}(u − {{1/u}})^{2})}}. Un grand Q donne une résonance **aiguë** (très sélective)." },
          { t: "expl", x: "À la résonance, les tensions aux bornes de L et de C se compensent, mais chacune vaut Q × E_{m} : avec Q = 5 et E_{m} = 2 V, on mesure 10 V aux bornes du condensateur (**surtension**)." },
          { t: "formule", x: "Exemple : R = 20 Ω, L = 0,1 H, C = 10 µF, E_{m} = 2 V : ω_{0} = 1000 rad·s^{−1}, I_{max} = 0,1 A, Q = 5, Δω = 200 rad·s^{−1}." },
        ],
      ],
      minitest: [
        { id: "ri1", type: "calcul", niveau: "revision", gen: () => { const E = pick([1, 2, 5, 10, 12]), Rr = pick([10, 20, 50, 100, 200]); return { enonce: `RLC série alimenté par une tension sinusoïdale d'amplitude ${E} V, avec R = ${Rr} Ω. Quelle est l'amplitude de l'intensité à la résonance (en A) ?`, reponse: rep(E / Rr), unite: "A", explication: `À ω = ω_{0}, Lω = {{1|Cω}} : l'impédance se réduit à R. I_{max} = {{E_{m}|R}} = {{${E}|${Rr}}} = ${num(E / Rr)} A.` }; } },
        { id: "ri2", type: "calcul", niveau: "revision", gen: () => { const w = pick([1000, 2000, 5000, 10000]), Q = pick([2, 4, 5, 10, 20, 25]); return { enonce: `Un circuit résonne en intensité à ω_{0} = ${w} rad·s^{−1}, avec Q = ${Q}. Calcule la largeur de la bande passante Δω (en rad·s^{−1}).`, reponse: rep(w / Q), unite: "rad·s⁻¹", explication: `Δω = {{ω_{0}|Q}} = {{${w}|${Q}}} = ${num(w / Q)} rad·s^{−1}.` }; } },
        { id: "ri3", type: "vf", niveau: "revision", variants: [
          { enonce: "La résonance en intensité du RLC série a lieu à ω_{0} quelle que soit la résistance R.", reponse: true, explication: "Le maximum de I_{m} est obtenu pour Lω − {{1|Cω}} = 0, condition qui ne dépend pas de R." },
          { enonce: "À la résonance en intensité, la tension aux bornes du condensateur est nulle.", reponse: false, explication: "u_{L} et u_{C} se compensent mais ne sont pas nulles : chacune a une amplitude Q E_{m}." },
        ] },
      ],
    },
    {
      id: "resoelongation",
      titre: "Résonance en élongation (oscillateur mécanique)",
      cartes: [
        [
          { t: "expl", x: "Masse-ressort amorti soumis à F(t) = F_{m} cos(ωt) : m ẍ + α ẋ + k x = F(t). En complexe (dérivée → jω) : (ω_{0}^{2} − ω^{2} + j {{ω ω_{0}|Q}}) X̲ = {{F_{m}|m}}." },
          { t: "formule", x: "X_{m}(ω) = {{F_{m}|k}} × {{1|√((1 − u^{2})^{2} + {{u^{2}|Q^{2}}})}} avec u = {{ω|ω_{0}}}" },
          { t: "def", x: "[r]Résonance en élongation[/r] : elle n'existe que si [o]Q > {{1|√2}}[/o], et elle a lieu à ω_{r} = ω_{0} √(1 − {{1|2Q^{2}}}), **un peu en dessous** de ω_{0}." },
          { t: "figure", svg: FIG_RESO_X, legende: "A = {{F_{m}|k}} est l'amplitude à basse fréquence. Pour Q = 0,5 (< {{1|√2}}), pas de pic : l'amplitude décroît." },
        ],
        [
          { t: "cases", items: ["Basse fréquence : X_{m} → {{F_{m}|k}} (le ressort suit la force)", "En ω = ω_{0} : X_{m} = Q {{F_{m}|k}}, x en retard de {{π/2}} sur F", "Haute fréquence : X_{m} → 0, x en opposition de phase avec F", "Grand Q : ω_{r} ≈ ω_{0} et pic ≈ Q {{F_{m}|k}}"] },
          { t: "expl", x: "La **vitesse** V̲ = jω X̲ résonne toujours exactement à ω_{0}, comme l'intensité du RLC (analogie i = q̇ ↔ v = ẋ). La tension u_{C} du RLC série se comporte comme l'élongation x." },
          { t: "formule", x: "Exemple : F_{m} = 1 N, k = 50 N·m^{−1}, Q = 2,5 : en ω = ω_{0}, X_{m} = 2,5 × 2 cm = 5 cm." },
        ],
      ],
      minitest: [
        { id: "rx1", type: "vf", niveau: "revision", gen: () => { const Q = pick([0.3, 0.5, 0.6, 0.8, 1, 3, 10]); const ok = Q > 1 / Math.SQRT2; return { enonce: `Un oscillateur mécanique forcé a un facteur de qualité Q = ${num(Q)}. Il présente une résonance en élongation.`, reponse: ok, explication: `Il faut Q > {{1|√2}} ≈ 0,707. Ici Q = ${num(Q)} : ${ok ? "il y a résonance." : "pas de résonance, l'amplitude décroît quand ω augmente."}` }; } },
        { id: "rx2", type: "calcul", niveau: "revision", gen: () => { const Q = pick([2, 4, 5, 8, 10]), fk = pick([0.2, 0.4, 0.5, 1, 2]); return { enonce: `Oscillateur forcé : {{F_{m}|k}} = ${num(fk)} cm et Q = ${Q}. Quelle est l'amplitude X_{m} (en cm) quand ω = ω_{0} ?`, reponse: rep(Q * fk), unite: "cm", explication: `En u = 1 : X_{m} = {{F_{m}|k}} × {{1|√(0 + {{1|Q^{2}}})}} = Q {{F_{m}|k}} = ${Q} × ${num(fk)} = ${num(Q * fk)} cm.` }; } },
        { id: "rx3", type: "calcul", niveau: "revision", gen: () => { const Q = pick([1, 2, 2.5, 5, 10]); return { enonce: `Résonance en élongation avec Q = ${num(Q)}. Calcule ({{ω_{r}|ω_{0}}})^{2}.`, reponse: rep(1 - 1 / (2 * Q * Q)), explication: `({{ω_{r}|ω_{0}}})^{2} = 1 − {{1|2Q^{2}}} = 1 − {{1|${num(2 * Q * Q)}}} = ${num(1 - 1 / (2 * Q * Q))}. La résonance est un peu en dessous de ω_{0}.` }; } },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Masse-ressort lancé",
      enonce: [
        { t: "texte", x: "Une masse m = 200 g, sur un rail horizontal sans frottement, est accrochée à un ressort de raideur k = 20 N·m^{−1}. À t = 0, elle est à x_{0} = 3,0 cm de sa position d'équilibre et on la lance avec la vitesse v_{0} = 40 cm·s^{−1} (vers les x croissants)." },
        { t: "texte", x: "1) Établis l'équation du mouvement.\n2) Calcule ω_{0} et T_{0}.\n3) Donne x(t), puis l'amplitude X_{m}.\n4) Calcule l'énergie mécanique de deux façons." },
        { t: "figure", svg: FIG_RESSORT, legende: "x = 0 : position d'équilibre (ressort à vide)." },
      ],
      corrige: [
        { t: "expl", x: "1) Référentiel terrestre galiléen. Poids et réaction du rail sont verticaux et se compensent. Sur l'axe : m ẍ = −kx, soit ẍ + ω_{0}^{2} x = 0." },
        { t: "expl", x: "2) ω_{0} = √({{20|0,200}}) = 10 rad·s^{−1} ; T_{0} = {{2π|10}} ≈ 0,63 s." },
        { t: "expl", x: "3) x(t) = A cos(10t) + B sin(10t) avec A = x_{0} = 3,0 cm et B = {{v_{0}|ω_{0}}} = {{40|10}} = 4,0 cm." },
        { t: "formule", x: "x(t) = 3,0 cos(10t) + 4,0 sin(10t) (en cm), X_{m} = √(9 + 16) = 5,0 cm" },
        { t: "expl", x: "4) À t = 0 : E = {{1/2}} m v_{0}^{2} + {{1/2}} k x_{0}^{2} = 0,5 × 0,200 × 0,40^{2} + 0,5 × 20 × 0,030^{2} = 0,016 + 0,009 = 0,025 J. Avec l'amplitude : E = {{1/2}} k X_{m}^{2} = 0,5 × 20 × 0,050^{2} = 0,025 J." },
        { t: "texte", x: "Vérification : les deux calculs d'énergie concordent, et la vitesse maximale ω_{0} X_{m} = 50 cm·s^{−1} est bien plus grande que v_{0}." },
      ],
    },
    {
      titre: "Exercice 2 — Décharge d'un condensateur dans un RLC",
      enonce: [
        { t: "texte", x: "Un condensateur C = 10 µF, chargé sous E = 5,0 V, est relié à t = 0 à une bobine L = 0,10 H et une résistance R = 20 Ω en série. À t = 0, i = 0." },
        { t: "texte", x: "1) Établis l'équation vérifiée par u_{C} et mets-la sous forme canonique.\n2) Calcule ω_{0}, Q et donne le régime.\n3) Calcule τ et la pseudo-période T.\n4) Quelle résistance donnerait le régime critique ?" },
        { t: "figure", svg: FIG_RLC, legende: "Même circuit, générateur remplacé par un fil pour t > 0." },
      ],
      corrige: [
        { t: "expl", x: "1) Loi des mailles : u_{C} + Ri + L {{di/dt}} = 0 avec i = C {{du_{C}|dt}}. D'où LC ü_{C} + RC u̇_{C} + u_{C} = 0, soit ü_{C} + {{ω_{0}|Q}} u̇_{C} + ω_{0}^{2} u_{C} = 0." },
        { t: "expl", x: "2) ω_{0} = {{1|√(0,10 × 10^{−5})}} = 1000 rad·s^{−1} ; Q = {{1|20}} √({{0,10|10^{−5}}}) = {{100|20}} = 5. Q > {{1/2}} : régime **pseudo-périodique**." },
        { t: "expl", x: "3) τ = {{2Q|ω_{0}}} = 10 ms. Ω = ω_{0} √(1 − {{1|100}}) ≈ 995 rad·s^{−1}, donc T = {{2π|Ω}} ≈ 6,32 ms, à peine plus que T_{0} ≈ 6,28 ms." },
        { t: "formule", x: "u_{C}(t) = E e^{−{{t/τ}}} (cos Ωt + {{1|Ωτ}} sin Ωt)" },
        { t: "expl", x: "Les constantes viennent de u_{C}(0) = E et u̇_{C}(0) = {{i(0)|C}} = 0. On voit environ Q = 5 oscillations avant que le signal ne disparaisse." },
        { t: "expl", x: "4) Q = {{1/2}} pour R_{c} = 2 √({{L/C}}) = 2 × 100 = 200 Ω." },
        { t: "texte", x: "Vérification : {{1|Ωτ}} ≈ 0,1 est petit car Q est assez grand ; pour R → 0, on retrouve u_{C} = E cos(ω_{0} t)." },
      ],
    },
    {
      titre: "Exercice 3 — Résonance en intensité et surtension",
      enonce: [
        { t: "texte", x: "Le même circuit (R = 20 Ω, L = 0,10 H, C = 10 µF) est alimenté par e(t) = E_{m} cos(ωt), E_{m} = 2,0 V." },
        { t: "texte", x: "1) Exprime I_{m}(ω). Pour quelle pulsation est-elle maximale ? Que vaut I_{max} ?\n2) Calcule la bande passante Δω, puis ω_{1} et ω_{2}.\n3) Calcule l'amplitude de u_{C} à la résonance. Commente." },
      ],
      corrige: [
        { t: "expl", x: "1) I_{m} = {{E_{m}|√(R^{2} + (Lω − {{1|Cω}})^{2})}}, maximale pour Lω = {{1|Cω}}, soit ω_{0} = 1000 rad·s^{−1} (f_{0} ≈ 159 Hz). I_{max} = {{2,0|20}} = 0,10 A." },
        { t: "expl", x: "2) Δω = {{ω_{0}|Q}} = {{R/L}} = 200 rad·s^{−1}. Les bornes vérifient |Lω − {{1|Cω}}| = R ; on obtient ω_{1,2} = ω_{0} (√(1 + {{1|4Q^{2}}}) ∓ {{1|2Q}}) ≈ 905 et 1105 rad·s^{−1}." },
        { t: "expl", x: "3) U_{C} = {{I_{max}|C ω_{0}}} = {{0,10|10^{−5} × 1000}} = 10 V = Q E_{m}." },
        { t: "texte", x: "Commentaire : la tension aux bornes du condensateur est 5 fois plus grande que celle du générateur (surtension). Il faut en tenir compte pour ne pas détruire le composant. Vérification : 1105 − 905 = 200 rad·s^{−1}." },
      ],
    },
    {
      titre: "Exercice 4 — Résonance en élongation",
      enonce: [
        { t: "texte", x: "Une masse m = 0,50 kg, reliée à un ressort k = 50 N·m^{−1}, subit un frottement −αẋ (α = 2,0 kg·s^{−1}) et une force F = F_{m} cos(ωt) avec F_{m} = 1,0 N." },
        { t: "texte", x: "1) Calcule ω_{0} et Q.\n2) Établis l'amplitude complexe X̲, puis X_{m}(ω).\n3) Y a-t-il résonance ? À quelle pulsation ?\n4) Calcule X_{m} en ω = ω_{0}, puis l'amplitude maximale." },
      ],
      corrige: [
        { t: "expl", x: "1) ω_{0} = √({{50|0,50}}) = 10 rad·s^{−1} ; Q = {{√(km)|α}} = {{5,0|2,0}} = 2,5." },
        { t: "expl", x: "2) En complexe : (−mω^{2} + jαω + k) X̲ = F_{m}, donc X̲ = {{F_{m}|k}} × {{1|1 − u^{2} + j {{u/Q}}}} avec u = {{ω|ω_{0}}}, et X_{m} = {{F_{m}|k}} × {{1|√((1 − u^{2})^{2} + {{u^{2}|Q^{2}}})}}." },
        { t: "expl", x: "3) Q = 2,5 > {{1|√2}} : il y a résonance, à ω_{r} = 10 √(1 − {{1|12,5}}) = 10 √0,92 ≈ 9,59 rad·s^{−1}." },
        { t: "expl", x: "4) {{F_{m}|k}} = 2,0 cm. En ω_{0} : X_{m} = Q × 2,0 = 5,0 cm. Au maximum : X_{max} = {{Q|√(1 − {{1|4Q^{2}}})}} × {{F_{m}|k}} = {{5,0|√0,96}} ≈ 5,1 cm." },
        { t: "texte", x: "Vérification : X_{max} est à peine supérieur à X_{m}(ω_{0}), et ω_{r} est proche de ω_{0}, comme prévu pour Q de quelques unités." },
      ],
    },
  ],
  testFinal: [
    { id: "of1", type: "calcul", niveau: "comprehension", gen: () => { const [L, C, w] = pick([[10, 100, 1000], [40, 100, 500], [1, 10, 10000], [25, 10, 2000], [100, 10, 1000], [40, 1, 5000]]); return { enonce: `Circuit LC idéal : L = ${L} mH et C = ${num(C)} µF. Calcule ω_{0} (en rad·s^{−1}).`, reponse: `${w}`, unite: "rad·s⁻¹", explication: `Attention aux unités : L = ${L} × 10^{−3} H et C = ${num(C)} × 10^{−6} F, donc LC = ${num((L * C) / 1e9)} s^{2}. ω_{0} = {{1|√(LC)}} = ${w} rad·s^{−1}.` }; } },
    { id: "of2", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Régime libre pseudo-périodique (Q = 10). Quelles affirmations sont vraies ?", options: ["La pseudo-période est un peu plus grande que T_{0}", "L'enveloppe décroît comme e^{−{{t/τ}}} avec τ = {{2Q|ω_{0}}}", "On voit environ 10 oscillations", "Les oscillations ont exactement la pulsation ω_{0}"], correct: [0, 1, 2], explication: "Ω = ω_{0} √(1 − {{1|4Q^{2}}}) < ω_{0}, donc T > T_{0} ; τ = {{2Q|ω_{0}}} ; environ Q oscillations sont visibles.", pourquoi: { 3: "La pseudo-pulsation Ω est légèrement inférieure à ω_{0}." } },
      { enonce: "RLC série forcé. Quelles affirmations sont vraies ?", options: ["La résonance en intensité a lieu à ω_{0} pour toute valeur de R", "La bande passante vaut {{R/L}}", "La tension u_{C} présente toujours une résonance", "À la résonance, i est en phase avec e"], correct: [0, 1, 3], explication: "Z = R + j(Lω − {{1|Cω}}) est réelle et minimale en ω_{0} ; Δω = {{ω_{0}|Q}} = {{R/L}}.", pourquoi: { 2: "u_{C} se comporte comme une élongation : pas de résonance si Q ≤ {{1|√2}}." } },
    ] },
    { id: "of3", type: "calcul", niveau: "comprehension", gen: () => { const [m, k, s] = pick([[0.5, 50, 5], [0.2, 20, 2], [1, 100, 10], [0.1, 40, 2], [0.25, 100, 5]]); const a = pick([0.5, 1, 2, 4, 5]); return { enonce: `Masse-ressort amorti : m = ${num(m)} kg, k = ${k} N·m^{−1}, frottement −αẋ avec α = ${num(a)} kg·s^{−1}. Calcule le facteur de qualité Q.`, reponse: rep(s / a), explication: `m ẍ + α ẋ + k x = 0 donne {{ω_{0}|Q}} = {{α/m}}, donc Q = {{m ω_{0}|α}} = {{√(km)|α}} = {{${s}|${num(a)}}} = ${num(s / a)}. ${s / a > 0.5 ? "Régime pseudo-périodique." : s / a === 0.5 ? "Régime critique." : "Régime apériodique."}` }; } },
    { id: "of4", type: "calcul", niveau: "comprehension", gen: () => { const L = pick([0.1, 0.2, 0.5, 1]), Rr = pick([10, 20, 50, 100]), C = pick([1, 2, 5, 10]); return { enonce: `RLC série : R = ${Rr} Ω, L = ${num(L)} H, C = ${C} µF. Calcule la largeur de la bande passante en intensité Δω (en rad·s^{−1}).`, reponse: rep(Rr / L), unite: "rad·s⁻¹", explication: `Δω = {{ω_{0}|Q}} avec Q = {{L ω_{0}|R}}, donc Δω = {{R/L}} = {{${Rr}|${num(L)}}} = ${num(Rr / L)} rad·s^{−1}. Astuce : C n'intervient pas !` }; } },
    { id: "of5", type: "calcul", niveau: "comprehension", gen: () => { const [L, C, z] = pick(LC); const Rr = pick([10, 20, 25, 50, 100]); const E = pick([1, 2, 5]); const Q = z / Rr; return { enonce: `RLC série : L = ${num(L)} H, C = ${uF(C)} µF, R = ${Rr} Ω, alimenté par une tension d'amplitude ${E} V à la pulsation ω_{0}. Calcule l'amplitude de la tension aux bornes du condensateur (en V).`, reponse: rep(Q * E), unite: "V", explication: `À ω_{0} : I_{max} = {{E_{m}|R}} et U_{C} = {{I_{max}|Cω_{0}}} = {{1|RCω_{0}}} E_{m} = Q E_{m}. Q = {{1/R}} √({{L/C}}) = {{${z}|${Rr}}} = ${num(Q)}, donc U_{C} = ${num(Q * E)} V.` }; } },
    { id: "of6", type: "vf", niveau: "comprehension", variants: [
      { enonce: "La résonance en élongation d'un oscillateur mécanique a toujours lieu exactement à ω_{0}.", reponse: false, explication: "Elle a lieu à ω_{r} = ω_{0} √(1 − {{1|2Q^{2}}}) < ω_{0}, et seulement si Q > {{1|√2}}. C'est la vitesse qui résonne à ω_{0}." },
      { enonce: "La résonance en vitesse d'un oscillateur mécanique forcé a lieu à ω_{0} quel que soit Q.", reponse: true, explication: "V̲ = jω X̲ : comme l'intensité du RLC série, le maximum est toujours en ω_{0}." },
      { enonce: "À ω = ω_{0}, l'élongation est en retard de {{π/2}} sur la force excitatrice.", reponse: true, explication: "En u = 1, X̲ = {{F_{m}|k}} × {{Q|j}} = −jQ {{F_{m}|k}} : argument −{{π/2}}." },
      { enonce: "Si Q = 0,6, l'oscillateur mécanique présente une résonance en élongation.", reponse: false, explication: "0,6 < {{1|√2}} ≈ 0,707 : pas de résonance (même si le régime libre est pseudo-périodique, car 0,6 > 0,5)." },
    ] },
    { id: "of7", type: "qcm", niveau: "comprehension", gen: () => { const a = R(1, 6); const sx = pick([1, -1]), sy = pick([1, -1]); const ph = ["{{π/4}}", "{{3π/4}}", "−{{π/4}}", "−{{3π/4}}"]; const c = sx > 0 ? (sy > 0 ? 0 : 2) : sy > 0 ? 1 : 3; const re = `${sx < 0 ? "−" : ""}${a}`, im = `${sy < 0 ? "−" : "+"} ${a}j`; return { enonce: `L'amplitude complexe d'une tension vaut U̲ = ${re} ${im} (en V). Quelle est sa phase φ = arg(U̲) ?`, options: ph, correct: c, explication: `Partie réelle ${sx > 0 ? "positive" : "négative"}, partie imaginaire ${sy > 0 ? "positive" : "négative"} : U̲ est dans le ${sx > 0 ? (sy > 0 ? "1er" : "4e") : sy > 0 ? "2e" : "3e"} quadrant, donc φ = ${ph[c]}. L'amplitude vaut ${a}√2 V.`, pourquoi: Object.fromEntries([0, 1, 2, 3].filter((i) => i !== c).map((i) => [i, sx < 0 && i === (sy > 0 ? 2 : 0) ? "arctan({{b/a}}) donne cette valeur, mais elle n'est valable que si la partie réelle est positive." : "Place U̲ dans le plan complexe : regarde les signes des parties réelle et imaginaire."])) }; } },
    { id: "of8", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque situation à son comportement ou son expression.", paires: [["Condensateur en très basse fréquence", "interrupteur ouvert"], ["Bobine en très basse fréquence", "fil (court-circuit)"], ["Impédance d'une résistance", "R"], ["Impédance d'un condensateur", "1/(jCω)"]], explication: "|Z_{C}| = {{1|Cω}} est infinie à ω → 0 ; |Z_{L}| = Lω est nulle à ω → 0." },
      { enonce: "Relie chaque grandeur à son expression.", paires: [["Impédance d'une bobine", "jLω"], ["Pulsation propre d'un RLC", "1/√(LC)"], ["Facteur de qualité d'un RLC série", "(1/R)·√(L/C)"], ["Bande passante en intensité", "ω₀/Q"]], explication: "Z_{L} = jLω ; ω_{0} = {{1|√(LC)}} ; Q = {{1/R}} √({{L/C}}) ; Δω = {{ω_{0}|Q}}." },
    ] },
  ],
  verifications: [
    "Solutions des trois régimes libres (formules des figures et de l'exercice 2) comparées à une intégration numérique de l'équation différentielle (script Python, écart < 10⁻⁶).",
    "Résonance : maximum de Xm(u) trouvé numériquement à u = √(1 − 1/(2Q²)) avec la valeur Q/√(1 − 1/(4Q²)) ; bande passante de l'intensité = ω₀/Q vérifiée numériquement (Q = 1 à 20).",
    "Exercices recalculés par script : E = 0,025 J (ex. 1) ; ω₀ = 1000 rad·s⁻¹, Q = 5, τ = 10 ms, T = 6,315 ms, R_c = 200 Ω (ex. 2) ; ω₁ ≈ 905, ω₂ ≈ 1105 rad·s⁻¹, U_C = 10 V (ex. 3) ; ωr = 9,59 rad·s⁻¹, Xmax = 5,10 cm (ex. 4).",
    "Chaque générateur de question tiré 500 fois et sa réponse comparée à un calcul indépendant fait à partir des nombres de l'énoncé (script Node).",
  ],
};
