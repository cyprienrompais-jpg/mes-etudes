// CPGE — Étape 6 (Physique, MPSI et PTSI) : Propagation d'un signal, interférences, diffraction.
// Contenu rédigé par Claude à partir du programme officiel de 1re année (partie « Propagation d'un signal »). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const nb = (x) => String(+x.toFixed(6)).replace(".", ",");
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
// multiple de π sous forme de chaîne : p π / q
const piFrac = (p, q) => { if (p === 0) return "0"; const g = gcd(p, q); p /= g; q /= g; const num = p === 1 ? "π" : `${p}π`; return q === 1 ? num : `${num}/${q}`; };
const piTxt = (p, q) => { if (p === 0) return "0"; const g = gcd(p, q); p /= g; q /= g; const num = p === 1 ? "π" : `${p}π`; return q === 1 ? num : `{{${num}/${q}}}`; };

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "périodicité temporelle (T, f, ω)" }, { c: "v", x: "périodicité spatiale (λ, k)" }];

// ---------- Schémas (fond noir) ----------
const W = "#fff", BL = "#4ea4ff", OR = "#ffa53a", VE = "#35d07f", RO = "#ff5a5a", VI = "#c792ff";
const svg = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="12">${inner}</svg>`;
const T = (x, y, s, c = W, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}">${s}</text>`;
const L = (x1, y1, x2, y2, c = W, w = 2, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const P = (pts, c = W, w = 2, d = "") => `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const arrow = (x1, y1, x2, y2, c = W, w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1), s = 7; const p1 = [x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)], p2 = [x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)]; return L(x1, y1, x2, y2, c, w) + `<polygon points="${x2},${y2} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${c}"/>`; };
const dbl = (x1, y1, x2, y2, c = W) => arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, c, 1.5) + arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, c, 1.5);
const curve = (x0, x1, f, c, w = 2.5, d = "") => P(Array.from({ length: 121 }, (_, k) => { const x = x0 + ((x1 - x0) * k) / 120; return [+x.toFixed(1), +f(x).toFixed(1)]; }), c, w, d);

const FIG_SPECTRE = svg(340, 158,
  arrow(40, 120, 320, 120) + arrow(40, 120, 40, 15) + T(336, 154, "fréquence", W, "end") + T(46, 20, "amplitude", W, "start") +
  [[1, 90], [2, 50], [3, 34], [4, 22], [5, 15]].map(([n, h]) => L(40 + 50 * n, 120, 40 + 50 * n, 120 - h, n === 1 ? OR : BL, 6) + T(40 + 50 * n, 136, n === 1 ? "f" : `${n}f`, n === 1 ? OR : BL)).join("") +
  T(100, 42, "fondamental", OR, "start") + T(250, 70, "harmoniques", BL));

const bump = (c) => (x) => 110 - 45 * Math.exp(-(((x - c) / 14) ** 2));
const FIG_IMPULSION = svg(340, 150,
  arrow(20, 110, 320, 110) + T(318, 128, "x", W, "end") +
  curve(30, 160, bump(85), BL) + curve(160, 300, bump(225), OR) +
  T(85, 55, "instant t", BL) + T(225, 55, "instant t + Δt", OR) + arrow(95, 40, 215, 40, VE) + T(155, 32, "déplacement c Δt", VE) +
  T(170, 142, "La forme est la même : elle s'est seulement décalée."));

const FIG_SINUS = svg(340, 220,
  T(20, 16, "À un instant fixé : s en fonction de x", VI, "start") + arrow(20, 60, 320, 60) + T(318, 78, "x", W, "end") +
  curve(30, 310, (x) => 60 - 25 * Math.cos((2 * Math.PI * (x - 60)) / 120), BL) + L(60, 35, 60, 92, W, 1, "3,3") + L(180, 35, 180, 92, W, 1, "3,3") + dbl(60, 92, 180, 92, VI) + T(120, 106, "λ", VI) +
  T(20, 132, "En un point fixé : s en fonction de t", OR, "start") + arrow(20, 175, 320, 175) + T(318, 193, "t", W, "end") +
  curve(30, 310, (x) => 175 - 25 * Math.cos((2 * Math.PI * (x - 60)) / 100), BL) + L(60, 150, 60, 207, W, 1, "3,3") + L(160, 150, 160, 207, W, 1, "3,3") + dbl(60, 207, 160, 207, OR) + T(110, 219, "T", OR));

const FIG_RETARD = svg(340, 140,
  arrow(20, 70, 320, 70) + T(318, 88, "t", W, "end") +
  curve(30, 310, (x) => 70 - 35 * Math.cos((2 * Math.PI * (x - 70)) / 120), BL) + curve(30, 310, (x) => 70 - 35 * Math.cos((2 * Math.PI * (x - 100)) / 120), OR, 2.5, "6,3") +
  L(70, 25, 70, 120, W, 1, "3,3") + L(100, 25, 100, 120, W, 1, "3,3") + dbl(70, 120, 100, 120, W) + T(85, 136, "τ") +
  T(250, 20, "en M1", BL) + T(250, 132, "en M2 (pointillés)", OR));

const ang = (60 * Math.PI) / 180, A2x = 200 + 100 * Math.cos(ang), A2y = 140 - 100 * Math.sin(ang);
const FIG_FRESNEL = svg(340, 170,
  arrow(60, 140, 200, 140, BL, 2.5) + arrow(200, 140, +A2x.toFixed(1), +A2y.toFixed(1), OR, 2.5) + arrow(60, 140, +A2x.toFixed(1), +A2y.toFixed(1), VE, 2.5) +
  L(200, 140, 290, 140, W, 1, "3,3") + `<path d="M 235 140 A 35 35 0 0 0 ${(200 + 35 * Math.cos(ang)).toFixed(1)} ${(140 - 35 * Math.sin(ang)).toFixed(1)}" fill="none" stroke="${W}" stroke-width="1.5"/>` +
  T(130, 158, "A1", BL) + T(262, 100, "A2", OR, "start") + T(140, 80, "A (résultante)", VE, "end") + T(244, 132, "Δφ", W, "start") + T(52, 145, "O", W, "end"));

const arcs = (x, y, c) => [15, 30, 45, 60].map((r) => `<path d="M ${x} ${y - r} A ${r} ${r} 0 0 1 ${x} ${y + r}" fill="none" stroke="${c}" stroke-width="1" stroke-dasharray="3,3"/>`).join("");
const FIG_2SOURCES = svg(340, 180,
  arcs(40, 60, BL) + arcs(40, 120, OR) + `<circle cx="40" cy="60" r="4" fill="${BL}"/><circle cx="40" cy="120" r="4" fill="${OR}"/>` +
  T(30, 64, "S1", BL, "end") + T(30, 124, "S2", OR, "end") + `<circle cx="290" cy="70" r="4" fill="${W}"/>` + T(298, 74, "M", W, "start") +
  L(40, 60, 290, 70, BL, 1.5) + L(40, 120, 290, 70, OR, 1.5) + T(170, 56, "r1", BL) + T(170, 112, "r2", OR) +
  T(170, 168, "différence de marche δ = r2 − r1"));

const FIG_YOUNG = svg(340, 180,
  arrow(15, 85, 60, 85, RO) + T(15, 72, "laser", RO, "start") + L(80, 15, 80, 70, W, 3) + L(80, 76, 80, 94, W, 3) + L(80, 100, 80, 155, W, 3) +
  T(90, 80, "a", W, "start") + L(290, 15, 290, 155, W, 2) +
  [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => L(290, 85 + 16 * k, 302, 85 + 16 * k, RO, 5)).join("") +
  dbl(312, 85, 312, 101, W) + T(318, 98, "i", W, "start") + L(80, 85, 290, 85, W, 1, "3,3") + dbl(80, 168, 290, 168, W) + T(185, 164, "D") +
  T(290, 12, "écran", W, "end") + T(185, 40, "franges brillantes", RO));

const FIG_DIFF = svg(340, 180,
  [40, 55, 70].map((x) => L(x, 60, x, 110, RO, 1.5)).join("") + arrow(20, 85, 95, 85, RO) + L(110, 15, 110, 76, W, 3) + L(110, 94, 110, 155, W, 3) + T(118, 72, "a", W, "start") +
  L(110, 85, 300, 40, RO, 1.5) + L(110, 85, 300, 130, RO, 1.5) + L(110, 85, 300, 85, W, 1, "3,3") +
  `<path d="M 170 85 A 60 60 0 0 0 168.4 71.2" fill="none" stroke="${W}" stroke-width="1.5"/>` + T(178, 76, "θ", W, "start") +
  L(300, 15, 300, 155) + L(306, 40, 306, 130, RO, 5) + T(314, 90, "L", RO, "start") + dbl(110, 168, 300, 168) + T(205, 164, "D"));

export default {
  id: "p-propagation",
  module: "cpge",
  matiere: "Physique-chimie",
  titre: "Propagation d'un signal, interférences, diffraction",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 6,
  prerequis: ["Niveau bac : ondes mécaniques, longueur d'onde, λ = cT", "Trigonométrie : cos(a + b), angles remarquables (étape 1)", "Formation des images (étape 1) pour le vocabulaire de l'optique"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Le son d'une voix, la lumière d'une lampe, une vague sur l'eau, le signal Wi-Fi : ce sont des **ondes**. Une perturbation se déplace d'un point à un autre en transportant de l'énergie, mais sans transporter de matière." },
    { t: "intro", x: "Ce chapitre donne le langage commun à toutes les ondes : retard, célérité, longueur d'onde, déphasage. On voit ensuite deux phénomènes typiquement ondulatoires : les **interférences** (deux ondes qui s'ajoutent ou se détruisent) et la **diffraction** (une onde qui s'étale après une ouverture)." },
    { t: "liste", items: ["Décrire une onde progressive par un retard", "Écrire une onde sinusoïdale et relier λ, T, f, c, k, ω", "Calculer le déphasage entre deux points", "Prévoir des interférences constructives ou destructives", "Estimer l'angle de diffraction par une ouverture"] },
  ],
  notions: [
    {
      id: "signal",
      titre: "Signaux et ondes",
      cartes: [
        [
          { t: "def", x: "Une [r]onde[/r] est la propagation d'une perturbation dans un milieu (ou dans le vide pour la lumière), **sans transport de matière** mais **avec transport d'énergie**." },
          { t: "cases", items: ["Son dans l'air (20 °C) : c ≈ 340 m·s^{−1}", "Son dans l'eau : c ≈ 1 500 m·s^{−1}", "Lumière dans le vide : c = 3,00 × 10^{8} m·s^{−1}", "Onde sur une corde : de quelques m·s^{−1} à quelques centaines de m·s^{−1}"] },
          { t: "def", x: "Une onde est [r]transversale[/r] si la perturbation est perpendiculaire à la direction de propagation (corde, lumière), [r]longitudinale[/r] si elle est parallèle (son, ressort que l'on comprime)." },
        ],
        [
          { t: "def", x: "Un signal périodique de fréquence f est une somme de sinusoïdes de fréquences f (le [r]fondamental[/r]), 2f, 3f… (les [r]harmoniques[/r]). Le [r]spectre[/r] représente l'amplitude de chaque sinusoïde en fonction de sa fréquence." },
          { t: "figure", svg: FIG_SPECTRE, legende: "Spectre d'un signal périodique : des raies aux multiples de la fréquence fondamentale." },
          { t: "cases", items: ["Sons audibles : 20 Hz à 20 kHz", "Ultrasons : au-delà de 20 kHz", "Lumière visible : λ de 400 nm (violet) à 800 nm (rouge) environ"] },
          { t: "expl", x: "Deux instruments qui jouent la même note ont le même fondamental mais des harmoniques différents : c'est le **timbre**." },
        ],
      ],
      minitest: [
        { id: "si1", type: "vf", niveau: "revision", variants: [
          { enonce: "Une onde sonore transporte de l'air de la source jusqu'à l'oreille.", reponse: false, explication: "Les molécules d'air oscillent autour de leur position : l'onde transporte de l'énergie, pas de matière." },
          { enonce: "Le son est une onde longitudinale.", reponse: true, explication: "Les couches d'air sont comprimées et dilatées dans la direction de propagation." },
          { enonce: "La lumière a besoin d'un milieu matériel pour se propager.", reponse: false, explication: "La lumière se propage dans le vide (c'est ainsi qu'elle nous arrive du Soleil), contrairement au son." },
        ] },
        { id: "si2", type: "calcul", niveau: "revision", gen: () => { const f = pick([50, 100, 110, 220, 440, 500]), n = R(2, 6); return { enonce: `Un signal périodique a une fréquence fondamentale de ${f} Hz. Quelle est la fréquence (en Hz) de son harmonique de rang ${n} ?`, reponse: `${n * f}`, unite: "Hz", explication: `L'harmonique de rang ${n} a la fréquence ${n} × f = ${n} × ${f} = ${n * f} Hz.` }; } },
        { id: "si3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle est la célérité du son dans l'air à température ambiante ?", options: ["environ 340 m·s^{−1}", "environ 1 500 m·s^{−1}", "3,00 × 10^{8} m·s^{−1}", "environ 34 m·s^{−1}"], correct: 0, explication: "Environ 340 m·s^{−1} (343 m·s^{−1} à 20 °C).", pourquoi: { 1: "C'est dans l'eau.", 2: "C'est la lumière dans le vide." } },
          { enonce: "Deux instruments jouent la même note. Qu'ont-ils en commun ?", options: ["La fréquence du fondamental", "Les amplitudes de tous les harmoniques", "Le timbre", "Rien du tout"], correct: 0, explication: "Même note = même fondamental. Les harmoniques diffèrent : c'est le timbre.", pourquoi: { 2: "Le timbre dépend des harmoniques, qui diffèrent d'un instrument à l'autre." } },
        ] },
      ],
    },
    {
      id: "progressive",
      titre: "Onde progressive, retard et célérité",
      cartes: [
        [
          { t: "def", x: "Une onde est [r]progressive[/r] si la perturbation avance à la célérité c. Sans atténuation ni déformation (propagation **non dispersive**), le point d'abscisse x reproduit ce qu'a fait le point O, avec un [r]retard[/r] [o]τ = {{x/c}}[/o]." },
          { t: "formule", x: "s(x, t) = s(0, t − {{x/c}})" },
          { t: "figure", svg: FIG_IMPULSION, legende: "Une impulsion qui se propage vers les x croissants : entre t et t + Δt, elle avance de c Δt." },
        ],
        [
          { t: "def", x: "Onde progressive vers les **x croissants** : s(x, t) = f(t − {{x/c}}). Vers les **x décroissants** : s(x, t) = g(t + {{x/c}})." },
          { t: "expl", x: "Moyen de retenir : avec « t − {{x/c}} », il faut un t plus grand pour retrouver la même valeur quand x augmente : l'onde arrive plus tard plus loin, elle va vers les x croissants." },
          { t: "expl", x: "On écrit aussi s(x, t) = F(x − ct) vers les x croissants et G(x + ct) vers les x décroissants : c'est la même idée." },
          { t: "formule", x: "Deux micros distants de 1,7 m : τ = {{1,7/340}} = 5 × 10^{−3} s = 5 ms" },
        ],
      ],
      minitest: [
        { id: "pg1", type: "calcul", niveau: "revision", gen: () => { const tau = pick([2, 3, 4, 5, 10, 20]), d = pick([0.68, 1.02, 1.7, 3.4, 6.8]); const c = d / (tau * 1e-3); return { enonce: `Un même clap est enregistré par deux micros alignés avec la source, distants de ${nb(d)} m, avec un décalage de ${tau} ms. Quelle est la célérité du son (en m·s^{−1}) ?`, reponse: nb(c), unite: "m·s^{−1}", explication: `c = {{d/τ}} = {{${nb(d)}/${nb(tau / 1000)}}} = ${nb(c)} m·s^{−1}.` }; } },
        { id: "pg2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Dans quel sens se propage l'onde s(x, t) = f(t + {{x/c}}) ?", options: ["Vers les x décroissants", "Vers les x croissants", "Elle ne se propage pas", "Dans les deux sens"], correct: 0, explication: "« t + {{x/c}} » : l'onde va vers les x décroissants.", pourquoi: { 1: "C'est le cas de f(t − {{x/c}})." } },
          { enonce: "Dans quel sens se propage l'onde s(x, t) = F(x − ct) ?", options: ["Vers les x croissants", "Vers les x décroissants", "Elle ne se propage pas", "Dans les deux sens"], correct: 0, explication: "F(x − ct) = F(−c(t − {{x/c}})) : c'est une fonction de t − {{x/c}}, l'onde va vers les x croissants.", pourquoi: { 1: "Il faudrait x + ct." } },
        ] },
        { id: "pg3", type: "calcul", niveau: "revision", gen: () => { const c = pick([2, 4, 5, 10, 20]), x = pick([1, 2, 3, 4, 6, 8]); return { enonce: `Une perturbation se propage le long d'une corde à c = ${c} m·s^{−1}. Avec quel retard (en s) arrive-t-elle à ${x} m de la source ?`, reponse: nb(x / c), unite: "s", explication: `τ = {{x/c}} = {{${x}/${c}}} = ${nb(x / c)} s.` }; } },
      ],
    },
    {
      id: "sinusoidale",
      titre: "Onde progressive sinusoïdale",
      cartes: [
        [
          { t: "def", x: "[r]Onde progressive sinusoïdale[/r] vers les x croissants : s(x, t) = A cos([o]ω[/o]t − [v]k[/v]x + φ), avec la pulsation [o]ω = 2πf = {{2π/T}}[/o] et le nombre d'onde [v]k = {{2π/λ}}[/v]." },
          { t: "formule", x: "λ = cT = {{c/f}} et c = {{ω/k}}" },
          { t: "figure", svg: FIG_SINUS, legende: "Double périodicité : période spatiale λ (photo à un instant) et période temporelle T (en un point)." },
        ],
        [
          { t: "expl", x: "La [v]longueur d'onde λ[/v] est la distance parcourue par l'onde pendant une période [o]T[/o]. C'est aussi la plus petite distance entre deux points qui vibrent en phase." },
          { t: "cases", items: ["Son : f = 680 Hz, c = 340 m·s^{−1} → λ = 0,5 m", "Lumière : λ = 600 nm → f = {{3 × 10^{8}|6 × 10^{−7}}} = 5 × 10^{14} Hz", "s = A cos(100πt − 2πx) : f = 50 Hz, λ = 1 m, c = 50 m·s^{−1}"] },
          { t: "expl", x: "La fréquence est fixée par la **source** ; la célérité par le **milieu**. Quand une onde change de milieu, f reste la même et λ change." },
        ],
      ],
      minitest: [
        { id: "sn1", type: "calcul", niveau: "revision", gen: () => { const c = pick([340, 1500]), f = c === 340 ? pick([170, 340, 680, 850, 1700]) : pick([750, 1500, 3000, 7500]); return { enonce: `Une onde sonore de fréquence ${f} Hz se propage à c = ${c} m·s^{−1}. Calcule sa longueur d'onde (en m).`, reponse: nb(c / f), unite: "m", explication: `λ = {{c/f}} = {{${c}/${f}}} = ${nb(c / f)} m.` }; } },
        { id: "sn2", type: "calcul", niveau: "revision", gen: () => { const w = pick([20, 50, 100, 200, 400]), k = pick([1, 2, 4, 5, 10]); return { enonce: `Une onde s'écrit s(x, t) = A cos(${w}πt − ${k}πx) (t en s, x en m). Calcule sa célérité (en m·s^{−1}).`, reponse: nb(w / k), unite: "m·s^{−1}", explication: `ω = ${w}π rad·s^{−1}, k = ${k}π rad·m^{−1}, c = {{ω/k}} = {{${w}π|${k}π}} = ${nb(w / k)} m·s^{−1}. (Ou : f = ${nb(w / 2)} Hz, λ = ${nb(2 / k)} m, c = λf.)` }; } },
        { id: "sn3", type: "vf", niveau: "revision", variants: [
          { enonce: "Quand un son passe de l'air dans l'eau, sa fréquence change.", reponse: false, explication: "La fréquence est imposée par la source ; c'est la célérité, donc λ, qui change." },
          { enonce: "Dans un milieu non dispersif, doubler la fréquence divise la longueur d'onde par 2.", reponse: true, explication: "λ = {{c/f}} avec c fixe." },
        ] },
      ],
    },
    {
      id: "dephasage",
      titre: "Déphasage",
      cartes: [
        [
          { t: "def", x: "Deux points M1 et M2 distants de d sur la direction de propagation vibrent avec un retard τ = {{d/c}}. Leur [r]déphasage[/r] vaut Δφ = ωτ = [v]{{2πd/λ}}[/v]." },
          { t: "figure", svg: FIG_RETARD, legende: "Le signal en M2 est le signal en M1 décalé du retard τ : déphasage Δφ = {{2πτ/T}}." },
          { t: "cases", items: ["En phase : d = nλ (Δφ = 2nπ)", "En opposition de phase : d = (n + {{1/2}})λ (Δφ = π modulo 2π)", "En quadrature : d = {{λ/4}} + n{{λ/2}} (Δφ = {{π/2}} modulo π)"] },
        ],
        [
          { t: "expl", x: "Le déphasage n'est défini qu'à 2π près : un retard d'une période entière ne change rien au signal sinusoïdal." },
          { t: "expl", x: "Mesure de λ en TP : on place deux micros en phase, puis on éloigne l'un des deux jusqu'à ce qu'ils soient de nouveau en phase. La distance parcourue vaut λ (on en compte plusieurs pour plus de précision)." },
          { t: "formule", x: "λ = 0,5 m, d = 1,25 m : Δφ = {{2π × 1,25/0,5}} = 5π ≡ π : opposition de phase" },
          { t: "expl", x: "Entre deux signaux sinusoïdaux de même période T décalés de Δt : Δφ = {{2πΔt/T}}. Si Δt = {{T/4}}, Δφ = {{π/2}}." },
        ],
      ],
      minitest: [
        { id: "dp1", type: "qcm", niveau: "revision", gen: () => { const lam = pick([0.2, 0.4, 0.5, 0.8, 1]); const m = pick([2, 3, 4, 5, 6, 7, 9, 10]); const d = (m * lam) / 2; const etat = m % 2 === 0 ? 0 : 1; return { enonce: `λ = ${nb(lam)} m. Deux points distants de ${nb(d)} m sur la direction de propagation vibrent :`, options: ["en phase", "en opposition de phase", "en quadrature"], correct: etat, explication: `{{d/λ}} = ${nb(d / lam)} : ${etat === 0 ? "nombre entier, donc en phase" : "entier + 0,5, donc en opposition de phase"}.` }; } },
        { id: "dp2", type: "calcul", niveau: "revision", gen: () => { const lam = pick([0.4, 0.8, 1.2, 2]), m = R(1, 3); const d = (m * lam) / 8; return { enonce: `λ = ${nb(lam)} m. Calcule le déphasage (en rad, avec π, par exemple π/2) entre deux points distants de ${nb(d)} m.`, reponse: piFrac(m, 4), explication: `Δφ = {{2πd/λ}} = 2π × {{${nb(d)}/${nb(lam)}}} = 2π × ${nb(m / 8)} = ${piTxt(m, 4)}.` }; } },
        { id: "dp3", type: "vf", niveau: "revision", variants: [
          { enonce: "Deux points séparés d'une demi-longueur d'onde vibrent en opposition de phase.", reponse: true, explication: "Δφ = 2π × {{1/2}} = π." },
          { enonce: "Deux points séparés de 3λ vibrent en opposition de phase.", reponse: false, explication: "Δφ = 6π ≡ 0 : ils sont en phase." },
        ] },
      ],
    },
    {
      id: "interferences",
      titre: "Interférences de deux ondes",
      cartes: [
        [
          { t: "def", x: "Quand deux ondes se superposent, les signaux s'**ajoutent** : s = s_{1} + s_{2}. Il y a [r]interférences[/r] (figure stable) si les deux sources ont **la même fréquence** et un déphasage constant." },
          { t: "def", x: "En un point M où s_{1} = A_{1} cos(ωt) et s_{2} = A_{2} cos(ωt − Δφ), l'amplitude résultante vaut : [r]A^{2} = A_{1}^{2} + A_{2}^{2} + 2A_{1}A_{2} cos Δφ[/r]." },
          { t: "figure", svg: FIG_FRESNEL, legende: "Construction de Fresnel : chaque signal est un vecteur tournant ; l'amplitude résultante est la longueur de la somme des vecteurs." },
          { t: "cases", items: ["Constructives : Δφ = 2nπ → A = A_{1} + A_{2}", "Destructives : Δφ = (2n + 1)π → A = |A_{1} − A_{2}|", "Quadrature : Δφ = {{π/2}} → A = √(A_{1}^{2} + A_{2}^{2})"] },
        ],
        [
          { t: "figure", svg: FIG_2SOURCES, legende: "Deux sources en phase : en M, l'onde issue de S2 a parcouru δ de plus." },
          { t: "def", x: "Pour deux sources **en phase**, le déphasage en M vient de la [r]différence de marche[/r] δ = r_{2} − r_{1} : Δφ = {{2πδ/λ}}. Constructives si δ = nλ ; destructives si δ = (n + {{1/2}})λ." },
          { t: "expl", x: "Exemple : λ = 0,2 m, r_{1} = 2,00 m, r_{2} = 2,30 m. δ = 0,30 m = 1,5λ : interférences destructives (si A_{1} = A_{2}, on n'entend presque rien)." },
          { t: "expl", x: "Pour la lumière (trous d'Young), deux trous distants de a éclairés par le même laser : sur un écran à la distance D, on observe des franges ; la différence de marche est δ ≈ {{ax/D}} (formule donnée) et l'[r]interfrange[/r] vaut i = {{λD/a}}." },
          { t: "figure", svg: FIG_YOUNG, legende: "Trous d'Young : franges brillantes régulièrement espacées de i." },
        ],
      ],
      minitest: [
        { id: "it1", type: "calcul", niveau: "revision", gen: () => { const A1 = R(2, 6), A2 = R(1, 5), cons = Math.random() < 0.5; return { enonce: `Deux ondes d'amplitudes ${A1} et ${A2} interfèrent de façon ${cons ? "constructive" : "destructive"}. Quelle est l'amplitude résultante ?`, reponse: `${cons ? A1 + A2 : Math.abs(A1 - A2)}`, explication: cons ? `Constructives : A = A_{1} + A_{2} = ${A1 + A2}.` : `Destructives : A = |A_{1} − A_{2}| = ${Math.abs(A1 - A2)}.` }; } },
        { id: "it2", type: "qcm", niveau: "revision", gen: () => { const lam = pick([0.1, 0.2, 0.4, 0.5]); const m = pick([1, 2, 3, 4, 5, 6]); const d = (m * lam) / 2; const cons = m % 2 === 0; return { enonce: `Deux haut-parleurs en phase émettent un son de longueur d'onde ${nb(lam)} m. En un point M, la différence de marche vaut ${nb(d)} m. Les interférences sont :`, options: ["constructives", "destructives", "impossibles à prévoir"], correct: cons ? 0 : 1, explication: `{{δ/λ}} = ${nb(d / lam)} : ${cons ? "entier, interférences constructives" : "entier + 0,5, interférences destructives"}.` }; } },
        { id: "it3", type: "calcul", niveau: "revision", gen: () => { const c = pick([[600, 0.2, 1, 3], [500, 0.5, 2, 2], [650, 0.13, 1, 5], [400, 0.2, 1.5, 3], [600, 0.3, 2, 4]]); return { enonce: `Trous d'Young : λ = ${c[0]} nm, a = ${nb(c[1])} mm, D = ${nb(c[2])} m. Calcule l'interfrange i = {{λD/a}} en mm.`, reponse: nb(c[3]), unite: "mm", explication: `i = {{${c[0]} × 10^{−9} × ${nb(c[2])}|${nb(c[1])} × 10^{−3}}} = ${nb(c[3])} × 10^{−3} m = ${nb(c[3])} mm.` }; } },
      ],
    },
    {
      id: "diffraction",
      titre: "Diffraction",
      cartes: [
        [
          { t: "def", x: "La [r]diffraction[/r] est l'étalement d'une onde qui traverse une ouverture (ou contourne un obstacle) de taille a. Elle est importante quand a n'est pas très grand devant λ." },
          { t: "figure", svg: FIG_DIFF, legende: "Diffraction par une fente de largeur a : la lumière s'étale dans un cône de demi-angle θ." },
          { t: "formule", x: "sin θ ≈ {{λ/a}}" },
          { t: "expl", x: "Plus l'ouverture est **petite**, plus l'onde s'étale. Si a est très grand devant λ, θ ≈ 0 : l'onde passe tout droit (optique géométrique)." },
        ],
        [
          { t: "expl", x: "Aux petits angles, sin θ ≈ tan θ ≈ θ (en radians). Sur un écran à la distance D, la tache centrale a pour largeur L = 2D tan θ ≈ {{2λD/a}}." },
          { t: "formule", x: "λ = 650 nm, a = 0,13 mm, D = 2 m : θ ≈ {{650 × 10^{−9}|0,13 × 10^{−3}}} = 5 × 10^{−3} rad et L = 2 × 2 × 5 × 10^{−3} = 2 cm" },
          { t: "expl", x: "Le son (λ de quelques cm à quelques m) diffracte fortement par une porte : on entend quelqu'un sans le voir. La lumière (λ ≈ 0,5 µm) ne diffracte presque pas par la même porte." },
          { t: "expl", x: "La diffraction limite la finesse des détails visibles avec un instrument d'optique, et explique pourquoi chaque trou d'Young éclaire une large zone de l'écran." },
        ],
      ],
      minitest: [
        { id: "df1", type: "calcul", niveau: "revision", gen: () => { const c = pick([[500, 0.1, 5], [600, 0.2, 3], [650, 0.13, 5], [400, 0.05, 8], [600, 0.06, 10]]); return { enonce: `Une fente de largeur a = ${nb(c[1])} mm est éclairée par un laser de longueur d'onde ${c[0]} nm. Calcule θ ≈ {{λ/a}} en milliradians (mrad).`, reponse: nb(c[2]), unite: "mrad", explication: `θ ≈ {{${c[0]} × 10^{−9}|${nb(c[1])} × 10^{−3}}} = ${nb(c[2])} × 10^{−3} rad = ${nb(c[2])} mrad.` }; } },
        { id: "df2", type: "qcm", niveau: "revision", variants: [
          { enonce: "On remplace une fente par une fente deux fois plus étroite. La tache centrale de diffraction :", options: ["devient deux fois plus large", "devient deux fois plus étroite", "ne change pas", "disparaît"], correct: 0, explication: "L ≈ {{2λD/a}} : diviser a par 2 multiplie L par 2.", pourquoi: { 1: "C'est l'inverse : plus l'ouverture est petite, plus l'onde s'étale." } },
          { enonce: "Pourquoi entend-on une personne cachée derrière une porte ouverte, alors qu'on ne la voit pas ?", options: ["La longueur d'onde du son est comparable à la largeur de la porte : il diffracte beaucoup", "Le son va plus vite que la lumière", "La lumière ne peut pas traverser l'air", "Le son se propage en ligne droite"], correct: 0, explication: "λ_{son} est de l'ordre du mètre, λ_{lumière} de l'ordre du µm : seul le son est fortement diffracté par la porte.", pourquoi: { 1: "C'est faux : la lumière est près d'un million de fois plus rapide." } },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Mesure de la célérité du son",
      enonce: [
        { t: "texte", x: "Deux micros M1 et M2 sont alignés avec une source sonore, M2 étant 3,40 m plus loin que M1. Un clap bref arrive en M2 avec 10,0 ms de retard sur M1.\n1) Calcule la célérité du son.\n2) Le signal enregistré en M1 est s_{1}(t). Exprime le signal s_{2}(t) en M2.\n3) La source émet ensuite un son de 500 Hz. Les micros sont-ils en phase ?" },
      ],
      corrige: [
        { t: "expl", x: "1) c = {{d/τ}} = {{3,40|10,0 × 10^{−3}}} = 340 m·s^{−1}." },
        { t: "expl", x: "2) Même forme, avec un retard τ : s_{2}(t) = s_{1}(t − τ) = s_{1}(t − 0,010) (t en s)." },
        { t: "expl", x: "3) λ = {{c/f}} = {{340/500}} = 0,68 m, puis {{d/λ}} = {{3,40/0,68}} = 5 : nombre entier, les micros sont **en phase**." },
        { t: "texte", x: "Vérification : τ = 10 ms = 5 × T (T = 2 ms) : un nombre entier de périodes, cohérent." },
      ],
    },
    {
      titre: "Exercice 2 — Lire une onde sinusoïdale",
      enonce: [
        { t: "texte", x: "Une onde sur une corde s'écrit s(x, t) = 2 cos(100πt − 5πx), s en mm, t en s, x en m.\n1) Donne l'amplitude, la fréquence, la période, le nombre d'onde et la longueur d'onde.\n2) Calcule la célérité et le sens de propagation.\n3) Quel est le déphasage entre les points x = 0 et x = 0,3 m ?" },
      ],
      corrige: [
        { t: "expl", x: "1) A = 2 mm ; ω = 100π rad·s^{−1}, donc f = {{ω/2π}} = 50 Hz et T = 20 ms ; k = 5π rad·m^{−1}, donc λ = {{2π/k}} = 0,4 m." },
        { t: "expl", x: "2) c = {{ω/k}} = {{100π/5π}} = 20 m·s^{−1}, vers les x croissants (signe − entre ωt et kx)." },
        { t: "expl", x: "3) Δφ = k × 0,3 = 1,5π ≡ −{{π/2}} modulo 2π : les deux points sont **en quadrature**." },
        { t: "texte", x: "Vérification : c = λf = 0,4 × 50 = 20 m·s^{−1}, et {{0,3/0,4}} = 0,75 = {{3/4}} de longueur d'onde, d'où 2π × {{3/4}} = 1,5π." },
      ],
    },
    {
      titre: "Exercice 3 — Deux haut-parleurs",
      enonce: [
        { t: "texte", x: "Deux haut-parleurs S1 et S2, alimentés par le même générateur (sources en phase), émettent un son de 1 700 Hz (c = 340 m·s^{−1}). Un micro M est à r_{1} = 2,00 m de S1 et r_{2} = 2,30 m de S2.\n1) Calcule λ et la différence de marche. Quel type d'interférences en M ?\n2) Les amplitudes en M sont A_{1} = 3 et A_{2} = 2 (unités arbitraires). Calcule l'amplitude résultante.\n3) De combien faut-il au minimum éloigner M de S2 (r_{1} fixe) pour obtenir des interférences constructives ?" },
        { t: "figure", svg: FIG_2SOURCES, legende: "Les deux sources et le point M." },
      ],
      corrige: [
        { t: "expl", x: "1) λ = {{340/1700}} = 0,2 m. δ = r_{2} − r_{1} = 0,30 m = 1,5λ : interférences **destructives**." },
        { t: "expl", x: "2) Δφ = 2π × 1,5 = 3π ≡ π : A = |A_{1} − A_{2}| = 1. Avec la formule : A^{2} = 9 + 4 + 2 × 3 × 2 × (−1) = 1." },
        { t: "expl", x: "3) Constructives pour δ = 2λ = 0,40 m (le multiple entier de λ juste au-dessus de 0,30 m) : il faut r_{2} = 2,40 m, soit éloigner M de 0,10 m de S2." },
        { t: "texte", x: "Vérification : δ = 0,40 m = 2λ, Δφ = 4π ≡ 0 et A = 3 + 2 = 5." },
      ],
    },
    {
      titre: "Exercice 4 — Fentes et franges",
      enonce: [
        { t: "texte", x: "Un laser de longueur d'onde λ = 600 nm éclaire successivement :\n1) deux trous d'Young distants de a = 0,2 mm, avec un écran à D = 1 m. Calcule l'interfrange (on donne i = {{λD/a}}) ;\n2) une fente unique de largeur a′ = 0,1 mm, avec un écran à D′ = 2 m. Calcule le demi-angle θ et la largeur L de la tache centrale.\n3) Que devient i si l'on remplace le laser rouge par un laser vert (λ = 532 nm) ?" },
        { t: "figure", svg: FIG_YOUNG, legende: "Dispositif des trous d'Young." },
      ],
      corrige: [
        { t: "expl", x: "1) i = {{600 × 10^{−9} × 1|0,2 × 10^{−3}}} = 3 × 10^{−3} m = 3 mm." },
        { t: "expl", x: "2) θ ≈ {{λ/a′}} = {{600 × 10^{−9}|0,1 × 10^{−3}}} = 6 × 10^{−3} rad (petit angle, l'approximation est justifiée)." },
        { t: "formule", x: "L ≈ 2D′θ = 2 × 2 × 6 × 10^{−3} = 2,4 × 10^{−2} m = 2,4 cm" },
        { t: "expl", x: "3) i est proportionnel à λ : i′ = 3 × {{532/600}} ≈ 2,66 mm. Les franges se resserrent." },
        { t: "texte", x: "Vérification des ordres de grandeur : franges de quelques mm et tache de quelques cm, ce qu'on observe en TP." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { const lam = pick([400, 500, 600, 750]); return { enonce: `Une lumière de longueur d'onde ${lam} nm se propage dans le vide (c = 3,00 × 10^{8} m·s^{−1}). Quelle est sa fréquence, en unités de 10^{14} Hz ?`, reponse: nb(3000 / lam), unite: "× 10^{14} Hz", explication: `f = {{c/λ}} = {{3,00 × 10^{8}|${lam} × 10^{−9}}} = ${nb(3000 / lam)} × 10^{14} Hz.` }; } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const m = R(1, 15); const d4 = pick([0.1, 0.05, 0.2]); const lam = 4 * d4; const d = m * d4; return { enonce: `λ = ${nb(lam)} m. Donne le déphasage entre deux points distants de ${nb(d)} m, ramené dans l'intervalle [0 ; 2π[ (avec π, par exemple 3π/2 ; écris 0 s'ils sont en phase).`, reponse: piFrac((m % 4), 2), explication: `Δφ = {{2πd/λ}} = 2π × ${nb(d / lam)} = ${piTxt(m, 2)}, et modulo 2π : ${piTxt(m % 4, 2)}.` }; } },
    { id: "f3", type: "calcul", niveau: "comprehension", gen: () => {
      const A1 = R(1, 5), A2 = R(1, 5); const dp = pick([[0, "0", 1], [1, "π", -1], [2, "{{π/2}}", 0], [3, "{{π/3}}", 0.5], [4, "{{2π/3}}", -0.5]]);
      const A2r = A1 * A1 + A2 * A2 + 2 * A1 * A2 * dp[2]; const s = Math.round(Math.sqrt(A2r)); const rep = s * s === A2r ? `${s}` : `√${A2r}`;
      return { enonce: `Deux ondes de même fréquence, d'amplitudes A_{1} = ${A1} et A_{2} = ${A2}, arrivent en M avec un déphasage Δφ = ${dp[1]}. Donne l'amplitude résultante exacte (par exemple 5 ou √7).`, reponse: rep, explication: `A^{2} = A_{1}^{2} + A_{2}^{2} + 2A_{1}A_{2} cos Δφ = ${A1 * A1} + ${A2 * A2} + 2 × ${A1} × ${A2} × (${nb(dp[2]).replace("-", "−")}) = ${A2r}, donc A = ${rep}.` };
    } },
    { id: "f4", type: "qcm", niveau: "comprehension", gen: () => {
      const lam = pick([0.2, 0.4, 0.5]); const ds = [1, 2, 3, 4, 5, 6, 7].sort(() => Math.random() - 0.5).slice(0, 4); if (ds.every((m) => m % 2 === 0)) ds[0] = 1; if (ds.every((m) => m % 2 === 1)) ds[0] = 2;
      const opts = ds.map((m) => `δ = ${nb((m * lam) / 2)} m`); const correct = ds.map((m, i) => (m % 2 === 1 ? i : -1)).filter((i) => i >= 0);
      const pourquoi = {}; ds.forEach((m, i) => { if (m % 2 === 0) pourquoi[i] = `{{δ/λ}} = ${nb(m / 2)} est entier : interférences constructives.`; });
      return { enonce: `Deux sources en phase émettent une onde de longueur d'onde λ = ${nb(lam)} m. Pour quelles différences de marche les interférences sont-elles destructives ?`, options: opts, correct, explication: `Destructives si δ = (n + {{1/2}})λ, c'est-à-dire si {{δ/λ}} est un entier plus 0,5 : ${ds.map((m) => `${nb((m * lam) / 2)} → ${nb(m / 2)}`).join(" ; ")}.`, pourquoi };
    } },
    { id: "f5", type: "calcul", niveau: "comprehension", gen: () => { const c = pick([[600, 0.2, 1], [500, 0.25, 1], [600, 0.3, 2], [640, 0.32, 1.5], [400, 0.1, 0.5]]); const i = (c[0] * 1e-9 * c[2]) / (c[1] * 1e-3) * 1e3; const N = R(3, 8); return { enonce: `Trous d'Young : λ = ${c[0]} nm, a = ${nb(c[1])} mm, D = ${nb(c[2])} m (i = {{λD/a}}). Quelle distance (en mm) sépare le centre de la frange centrale du centre de la ${N}e frange brillante qui la suit ?`, reponse: nb(N * i), unite: "mm", explication: `i = {{${c[0]} × 10^{−9} × ${nb(c[2])}|${nb(c[1])} × 10^{−3}}} = ${nb(i)} mm. Les franges brillantes sont espacées de i : ${N} × ${nb(i)} = ${nb(N * i)} mm.` }; } },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const [lam, D, L] = pick([[500, 1, 1], [500, 2, 2], [600, 1, 1.2], [600, 2, 2.4], [650, 2, 2.6], [500, 2, 1], [600, 1, 2.4], [650, 1, 1.3], [640, 2.5, 3.2]]); const a = (2 * lam * D) / L / 1e4; return { enonce: `Un laser de longueur d'onde ${lam} nm éclaire une fente. Sur un écran à ${nb(D)} m, la tache centrale mesure ${nb(L)} cm (L ≈ {{2λD/a}}). Quelle est la largeur de la fente, en mm ?`, reponse: nb(a), unite: "mm", explication: `a = {{2λD/L}} = {{2 × ${lam} × 10^{−9} × ${nb(D)}|${nb(L)} × 10^{−2}}} = ${nb(a)} × 10^{−3} m = ${nb(a)} mm.` }; } },
    { id: "f7", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Deux haut-parleurs alimentés par deux générateurs réglés sur 440 Hz et 445 Hz donnent une figure d'interférences fixe.", reponse: false, explication: "Les fréquences diffèrent : le déphasage varie sans cesse, la figure n'est pas stable (on entend des battements à 5 Hz)." },
      { enonce: "L'onde s(x, t) = A cos(ωt + kx) se propage vers les x croissants.", reponse: false, explication: "cos(ωt + kx) = cos(ω(t + {{x/c}})) : propagation vers les x décroissants." },
      { enonce: "Si deux ondes d'amplitudes 3 et 4 sont en quadrature, l'amplitude résultante vaut 5.", reponse: true, explication: "cos({{π/2}}) = 0 : A = √(9 + 16) = 5." },
      { enonce: "En diminuant la largeur d'une fente, on rend la diffraction plus visible.", reponse: true, explication: "θ ≈ {{λ/a}} augmente quand a diminue." },
      { enonce: "Pour des interférences destructives entre deux ondes d'amplitudes différentes, l'amplitude résultante est nulle.", reponse: false, explication: "Elle vaut |A_{1} − A_{2}|, nulle seulement si A_{1} = A_{2}." },
    ] },
    { id: "f8", type: "qcm", niveau: "comprehension", gen: () => {
      const w = pick([100, 200, 400]), k = pick([2, 4, 5]), sg = Math.random() < 0.5 ? "−" : "+"; const c = w / k; const sens = sg === "−" ? "croissants" : "décroissants", autre = sg === "−" ? "décroissants" : "croissants";
      return { enonce: `L'onde s(x, t) = 3 cos(${w}πt ${sg} ${k}πx) (t en s, x en m) se propage :`, options: [`vers les x ${sens} à ${nb(c)} m·s^{−1}`, `vers les x ${autre} à ${nb(c)} m·s^{−1}`, `vers les x ${sens} à ${nb(k / w)} m·s^{−1}`, `vers les x ${sens} à ${nb(w * k)} m·s^{−1}`], correct: 0, explication: `c = {{ω/k}} = {{${w}π|${k}π}} = ${nb(c)} m·s^{−1} ; le signe ${sg} entre ωt et kx donne le sens : x ${sens}.`, pourquoi: { 1: `Avec « ωt ${sg} kx », l'onde va vers les x ${sens}.`, 2: "Tu as calculé {{k/ω}} au lieu de {{ω/k}}.", 3: "La célérité est un quotient, pas un produit." } };
    } },
  ],
  verifications: [
    "Relations λ = cT, c = {{ω/k}}, déphasage {{2πd/λ}} et formule A^{2} = A_{1}^{2} + A_{2}^{2} + 2A_{1}A_{2} cos Δφ vérifiées numériquement (somme de deux sinusoïdes échantillonnées, amplitude mesurée par script).",
    "Corrigés recalculés par script : 340 m·s^{−1} et d = 5λ ; f = 50 Hz, λ = 0,4 m, c = 20 m·s^{−1}, Δφ = 1,5π ; λ = 0,2 m, A = 1, r2 = 2,40 m ; i = 3 mm, θ = 6 mrad, L = 2,4 cm, i′ ≈ 2,66 mm.",
    "Générateurs tirés plusieurs centaines de fois et comparés à un calcul indépendant (déphasages ramenés modulo 2π, amplitudes résultantes, conditions constructives et destructives).",
    "Schémas SVG rendus en image et relus.",
  ],
  imprecisions: [
    "Le programme 2021 traite les interférences surtout pour des ondes acoustiques ou mécaniques ; le dispositif des trous d'Young est présenté avec la différence de marche donnée, comme dans la plupart des sujets. À adapter si le professeur ne l'aborde pas en 1re année.",
    "Les ondes stationnaires ne sont pas traitées ici (elles ne figurent pas dans la demande pour ce chapitre) ; vérifier si elles sont au programme de la classe.",
  ],
};
