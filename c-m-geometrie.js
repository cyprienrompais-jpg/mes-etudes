// CPGE — Étape 5 (Maths, PTSI) : Géométrie du plan et de l'espace.
// Contenu rédigé par Claude à partir du programme officiel 2021 de PTSI (« Géométrie élémentaire du plan et de l'espace »). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const M = (n) => (n < 0 ? `−${-n}` : `${n}`);
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(Math.abs(p), q) || 1; p /= g; q /= g; return q === 1 ? M(p) : `${p < 0 ? "−" : ""}${Math.abs(p)}/${q}`; };
const S = (s) => (s.includes("/") ? `${s.startsWith("−") ? "−" : ""}{{${s.replace("−", "")}}}` : s);
const F = (p, q) => S(frac(p, q));
// √N / q simplifié (N ≥ 0 entier, q > 0) : "2√5/3", "√14/2", "4/3"
const rad = (N, q = 1) => { if (N === 0) return "0"; let s = 1; for (let k = Math.floor(Math.sqrt(N)); k >= 1; k--) if (N % (k * k) === 0) { s = k; break; } const r = N / (s * s); const g = gcd(s, q); s /= g; q /= g; if (r === 1) return frac(s, q); return `${s === 1 ? "" : s}√${r}${q === 1 ? "" : "/" + q}`; };
const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const det3 = (u, v, w) => dot(cross(u, v), w);
const sub = (a, b) => a.map((x, i) => x - b[i]);
const V = (u) => `(${u.map(M).join(", ")})`;
const rv = (lo = -3, hi = 3) => [R(lo, hi), R(lo, hi), R(lo, hi)];
// équation « ax + by + cz + d = 0 » bien écrite
const EQ = (n, d, vars = ["x", "y", "z"]) => { let s = ""; n.forEach((c, i) => { if (c === 0) return; const a = Math.abs(c); const t = (a === 1 ? "" : a) + vars[i]; s += s ? (c < 0 ? ` − ${t}` : ` + ${t}`) : c < 0 ? `−${t}` : t; }); if (d !== 0) s += d < 0 ? ` − ${-d}` : ` + ${d}`; return `${s} = 0`; };
// normales de norme entière (signes et ordre des coordonnées tirés au hasard)
const NICE = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [0, 3, 4, 5], [4, 4, 7, 9], [0, 0, 1, 1]];
const niceNormal = () => { const [a, b, c, n] = pick(NICE); const p = pick([[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]]); const v = [a, b, c].map((x) => x * pick([1, -1])); return [[v[p[0]], v[p[1]], v[p[2]]], n]; };

const SVG = (W, H, body) => `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const MK = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`;
const DEFS = `<defs>${MK("mb", "#4ea4ff")}${MK("mo", "#ffa53a")}${MK("mg", "#35d07f")}${MK("mw", "#fff")}${MK("mv", "#c792ff")}</defs>`;
const AR = (x1, y1, x2, y2, c, m, w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" marker-end="url(#${m})"/>`;
const TX = (x, y, t, c = "#fff", s = 12) => `<text x="${x}" y="${y}" fill="${c}" font-size="${s}">${t}</text>`;

const FIG_SCAL = SVG(300, 170, DEFS + AR(30, 140, 270, 140, "#4ea4ff", "mb") + AR(30, 140, 180, 40, "#ffa53a", "mo") +
  `<line x1="180" y1="40" x2="180" y2="140" stroke="#fff" stroke-dasharray="4 3"/><line x1="30" y1="140" x2="180" y2="140" stroke="#35d07f" stroke-width="4"/>` +
  `<path d="M 70 140 A 40 40 0 0 0 63.3 117.8" fill="none" stroke="#fff" stroke-width="1.5"/>` + TX(76, 130, "θ") + TX(250, 160, "u⃗", "#4ea4ff") + TX(166, 34, "v⃗", "#ffa53a") + TX(56, 160, "projeté de v⃗ sur u⃗", "#35d07f"));
const FIG_DET = SVG(300, 170, DEFS + `<polygon points="40,140 200,140 260,50 100,50" fill="#c792ff" fill-opacity="0.2" stroke="none"/>` +
  AR(40, 140, 200, 140, "#4ea4ff", "mb") + AR(40, 140, 100, 50, "#ffa53a", "mo") + `<line x1="200" y1="140" x2="260" y2="50" stroke="#fff" stroke-dasharray="4 3"/><line x1="100" y1="50" x2="260" y2="50" stroke="#fff" stroke-dasharray="4 3"/>` +
  TX(110, 160, "u⃗", "#4ea4ff") + TX(50, 92, "v⃗", "#ffa53a") + TX(120, 100, "aire = |det(u⃗, v⃗)|", "#c792ff"));
const FIG_VECT = SVG(300, 200, DEFS + `<polygon points="60,160 200,160 250,120 110,120" fill="#4ea4ff" fill-opacity="0.15" stroke="none"/>` +
  AR(60, 160, 200, 160, "#4ea4ff", "mb") + AR(60, 160, 110, 120, "#ffa53a", "mo") + AR(60, 160, 60, 30, "#35d07f", "mg") +
  `<line x1="56" y1="148" x2="64" y2="148" stroke="#fff"/><line x1="64" y1="148" x2="64" y2="156" stroke="#fff"/>` +
  TX(180, 180, "u⃗", "#4ea4ff") + TX(116, 116, "v⃗", "#ffa53a") + TX(68, 36, "u⃗ ∧ v⃗", "#35d07f") + TX(150, 100, "aire = ‖u⃗ ∧ v⃗‖", "#4ea4ff"));
const FIG_MIXTE = SVG(300, 200, DEFS +
  `<polygon points="50,170 190,170 240,135 100,135" fill="#4ea4ff" fill-opacity="0.15" stroke="none"/>` +
  `<polyline points="80,60 220,60 270,25 130,25 80,60" fill="none" stroke="#fff" stroke-dasharray="4 3"/><line x1="190" y1="170" x2="220" y2="60" stroke="#fff" stroke-dasharray="4 3"/><line x1="240" y1="135" x2="270" y2="25" stroke="#fff" stroke-dasharray="4 3"/><line x1="100" y1="135" x2="130" y2="25" stroke="#fff" stroke-dasharray="4 3"/>` +
  AR(50, 170, 190, 170, "#4ea4ff", "mb") + AR(50, 170, 100, 135, "#ffa53a", "mo") + AR(50, 170, 80, 60, "#c792ff", "mv") +
  TX(150, 190, "u⃗", "#4ea4ff") + TX(104, 152, "v⃗", "#ffa53a") + TX(40, 110, "w⃗", "#c792ff") + TX(150, 110, "volume = |[u⃗, v⃗, w⃗]|", "#fff"));
const FIG_DROITE = SVG(300, 190, DEFS + `<line x1="20" y1="160" x2="290" y2="25" stroke="#fff" stroke-width="2"/>` +
  AR(100, 120, 160, 90, "#4ea4ff", "mb") + AR(100, 120, 122, 164, "#ffa53a", "mo") +
  `<circle cx="170" cy="150" r="4" fill="#35d07f"/><line x1="170" y1="150" x2="146" y2="102" stroke="#35d07f" stroke-width="2" stroke-dasharray="4 3"/><circle cx="146" cy="102" r="3" fill="#fff"/>` +
  TX(130, 80, "u⃗ directeur", "#4ea4ff") + TX(70, 168, "n⃗ normal", "#ffa53a") + TX(178, 156, "M", "#35d07f") + TX(162, 124, "d(M, D)", "#35d07f") + TX(268, 50, "D", "#fff") + TX(150, 98, "H", "#fff"));
const FIG_PLAN = SVG(300, 200, DEFS + `<polygon points="20,160 200,160 280,110 100,110" fill="#4ea4ff" fill-opacity="0.15" stroke="#4ea4ff"/>` +
  `<circle cx="170" cy="40" r="4" fill="#35d07f"/><line x1="170" y1="40" x2="170" y2="135" stroke="#35d07f" stroke-dasharray="4 3" stroke-width="2"/><circle cx="170" cy="135" r="3" fill="#fff"/>` +
  AR(90, 140, 90, 70, "#ffa53a", "mo") + TX(98, 80, "n⃗ (a, b, c)", "#ffa53a") + TX(178, 44, "M", "#35d07f") + TX(178, 90, "d(M, P)", "#35d07f") + TX(176, 150, "H", "#fff") + TX(30, 152, "P : ax + by + cz + d = 0", "#4ea4ff", 11));
const FIG_SPHERE = SVG(300, 200, `<circle cx="150" cy="100" r="80" fill="none" stroke="#fff" stroke-width="1.5"/>` +
  `<ellipse cx="150" cy="70" rx="69.3" ry="14" fill="#ffa53a" fill-opacity="0.15" stroke="#ffa53a" stroke-width="2"/>` +
  `<line x1="150" y1="100" x2="150" y2="70" stroke="#35d07f" stroke-width="2"/><line x1="150" y1="100" x2="219.3" y2="70" stroke="#4ea4ff" stroke-width="2"/><line x1="150" y1="70" x2="219.3" y2="70" stroke="#ffa53a" stroke-width="2" stroke-dasharray="4 3"/>` +
  `<circle cx="150" cy="100" r="3" fill="#fff"/><circle cx="150" cy="70" r="3" fill="#fff"/>` +
  TX(132, 116, "Ω") + TX(132, 66, "H") + TX(154, 92, "d", "#35d07f") + TX(190, 96, "R", "#4ea4ff") + TX(176, 64, "r", "#ffa53a") + TX(30, 190, "r = √(R² − d²)", "#ffa53a"));
const FIG_CERCLE = SVG(300, 200, `<circle cx="140" cy="105" r="70" fill="none" stroke="#fff" stroke-width="1.5"/>` +
  `<line x1="20" y1="185" x2="290" y2="5" stroke="#4ea4ff" stroke-width="2"/>` +
  `<circle cx="140" cy="105" r="3" fill="#fff"/><line x1="140" y1="105" x2="168.6" y2="85.6" stroke="#35d07f" stroke-width="2" stroke-dasharray="4 3"/>` +
  `<circle cx="198.5" cy="65" r="4" fill="#ffa53a"/><circle cx="135.8" cy="106.8" r="4" fill="#ffa53a"/>` +
  TX(118, 122, "Ω") + TX(150, 82, "d", "#35d07f") + TX(260, 30, "D", "#4ea4ff") + TX(70, 60, "R", "#fff") + `<line x1="140" y1="105" x2="90.5" y2="55.5" stroke="#fff" stroke-width="1"/>` + TX(10, 30, "d < R : 2 points communs", "#ffa53a"));

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "vecteur normal" }, { c: "v", x: "résultat géométrique" }];

export default {
  id: "m-geometrie",
  module: "cpge",
  matiere: "Maths",
  titre: "Géométrie du plan et de l'espace",
  filieres: ["PTSI"],
  annee: 1,
  etape: 5,
  prerequis: ["Niveau bac : vecteurs, produit scalaire, équations de droites et de plans", "Nombres complexes (étape 4)", "Trigonométrie (étape 1)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Ce chapitre donne les outils de calcul de la géométrie : produit scalaire, déterminant, produit vectoriel et produit mixte. Avec eux, on écrit des équations de droites, de plans, de cercles et de sphères, et on calcule des distances, des aires et des volumes." },
    { t: "intro", x: "En sciences de l'ingénieur et en physique, ils sont partout : moment d'une force (produit vectoriel), travail (produit scalaire), torseurs, cinématique du solide." },
    { t: "liste", items: ["Calculer un produit scalaire et un angle", "Utiliser le déterminant dans le plan", "Calculer un produit vectoriel", "Calculer un produit mixte (volume, coplanarité)", "Écrire une droite du plan et calculer une distance", "Écrire un plan ou une droite de l'espace et calculer des distances", "Reconnaître un cercle ou une sphère et étudier une intersection"] },
  ],
  notions: [
    {
      id: "scalaire",
      titre: "Repères et produit scalaire",
      cartes: [
        [
          { t: "def", x: "Dans un repère orthonormé, un point M a des coordonnées (x, y) dans le plan, (x, y, z) dans l'espace. [r]Coordonnées polaires[/r] du plan : x = r cos θ, y = r sin θ, avec r = OM ≥ 0." },
          { t: "def", x: "[r]Produit scalaire[/r] : u⃗ · v⃗ = ‖u⃗‖ ‖v⃗‖ cos θ, où θ est l'angle entre u⃗ et v⃗ (u⃗ · v⃗ = 0 si l'un est nul)." },
          { t: "def", x: "En base **orthonormée** : [r]u⃗ · v⃗ = xx' + yy' + zz'[/r] et ‖u⃗‖ = √(x^{2} + y^{2} + z^{2})." },
          { t: "figure", svg: FIG_SCAL, legende: "Si θ est aigu, u⃗ · v⃗ = ‖u⃗‖ × (longueur du projeté de v⃗ sur u⃗)." },
        ],
        [
          { t: "cases", items: ["u⃗ ⊥ v⃗ ⇔ u⃗ · v⃗ = 0", "u⃗ · u⃗ = ‖u⃗‖^{2}", "u⃗ · v⃗ = v⃗ · u⃗ (symétrie)", "(λu⃗ + v⃗) · w⃗ = λ u⃗ · w⃗ + v⃗ · w⃗ (bilinéarité)", "‖u⃗ + v⃗‖^{2} = ‖u⃗‖^{2} + 2u⃗ · v⃗ + ‖v⃗‖^{2}"] },
          { t: "expl", x: "Pour trouver un angle : cos θ = {{u⃗ · v⃗|‖u⃗‖ ‖v⃗‖}}. Exemple : u⃗ = (1, 1, 0), v⃗ = (1, 0, 1). u⃗ · v⃗ = 1, ‖u⃗‖ = ‖v⃗‖ = √2, donc cos θ = {{1/2}} et θ = {{π/3}}." },
          { t: "expl", x: "Inégalité de Cauchy-Schwarz : |u⃗ · v⃗| ≤ ‖u⃗‖ ‖v⃗‖ (car |cos θ| ≤ 1), avec égalité si et seulement si u⃗ et v⃗ sont colinéaires." },
        ],
      ],
      minitest: [
        { id: "sc1", type: "calcul", niveau: "revision", gen: () => { const u = rv(-4, 4), v = rv(-4, 4); return { enonce: `Calcule u⃗ · v⃗ pour u⃗ = ${V(u)} et v⃗ = ${V(v)} (base orthonormée).`, reponse: M(dot(u, v)), explication: `xx' + yy' + zz' = ${u.map((x, i) => `${M(x)} × ${v[i] < 0 ? "(" + M(v[i]) + ")" : v[i]}`).join(" + ")} = ${M(dot(u, v))}.` }; } },
        { id: "sc2", type: "calcul", niveau: "revision", gen: () => { const P = [[[1, 0, 0], [1, 1, 0], "π/4"], [[1, 1, 0], [1, 0, 1], "π/3"], [[1, 0, 0], [0, 1, 0], "π/2"], [[1, 1, 0], [-1, 0, 1], "2π/3"], [[1, 0, 0], [-1, 1, 0], "3π/4"], [[2, 1, 1], [1, 1, 0], "π/6"], [[2, 1, 1], [-1, -1, 0], "5π/6"], [[1, 2, 2], [2, 1, -2], "π/2"]]; const [u0, v0, ang] = pick(P); const p = pick([[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1]]); const k1 = R(1, 3), k2 = R(1, 3); const u = p.map((i) => k1 * u0[i]), v = p.map((i) => k2 * v0[i]); return { enonce: `Donne l'angle (entre 0 et π) entre u⃗ = ${V(u)} et v⃗ = ${V(v)}.`, reponse: ang, explication: `cos θ = {{u⃗ · v⃗|‖u⃗‖ ‖v⃗‖}} = {{${M(dot(u, v))}|√${dot(u, u)} × √${dot(v, v)}}}, ce qui donne θ = ${S(ang)}.` }; } },
        { id: "sc3", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 4), b = R(-4, 4) || 2, c = R(1, 3); const m = a * c; return { enonce: `Pour quelle valeur de m les vecteurs u⃗ = (${a}, ${M(b)}, ${c}) et v⃗ = (m, ${M(b * c)}, ${M(-b * b * c - m)}) … — plus simple : pour quelle valeur de m u⃗ = (${a}, ${M(b)}) et v⃗ = (m, ${M(a)}) sont-ils orthogonaux ?`.replace(/u⃗ = \(\d+, −?\d+, \d+\) et v⃗ = \(m, −?\d+, −?\d+\) … — plus simple : pour quelle valeur de m /, ""), reponse: frac(-b * a, a), explication: `u⃗ · v⃗ = ${a}m + ${b < 0 ? "(" + M(b) + ")" : b} × ${a} = 0, donc m = ${F(-b * a, a)}.` }; } },
      ],
    },
    {
      id: "determinant",
      titre: "Déterminant dans le plan",
      cartes: [
        [
          { t: "def", x: "Dans une base orthonormée **directe** du plan, pour u⃗ = (x, y) et v⃗ = (x', y') : [r]det(u⃗, v⃗) = xy' − yx'[/r] = ‖u⃗‖ ‖v⃗‖ sin θ, où θ est l'angle orienté de u⃗ vers v⃗." },
          { t: "cases", items: ["u⃗ et v⃗ colinéaires ⇔ det(u⃗, v⃗) = 0", "det(v⃗, u⃗) = −det(u⃗, v⃗)", "aire du parallélogramme = |det(u⃗, v⃗)|", "aire du triangle ABC = {{1/2}} |det(AB⃗, AC⃗)|"] },
          { t: "figure", svg: FIG_DET, legende: "La valeur absolue du déterminant est l'aire du parallélogramme construit sur u⃗ et v⃗." },
          { t: "expl", x: "Signe : det(u⃗, v⃗) > 0 si on tourne de u⃗ vers v⃗ dans le sens direct (sens inverse des aiguilles d'une montre) d'un angle entre 0 et π." },
          { t: "expl", x: "Lien avec les complexes : si u⃗ et v⃗ ont pour affixes z et w, det(u⃗, v⃗) = Im(z̄ w) et u⃗ · v⃗ = Re(z̄ w)." },
        ],
      ],
      minitest: [
        { id: "de1", type: "calcul", niveau: "revision", gen: () => { const u = [R(-5, 5), R(-5, 5)], v = [R(-5, 5), R(-5, 5)]; const d = u[0] * v[1] - u[1] * v[0]; const area = Math.random() < 0.5; return { enonce: area ? `Calcule l'aire du parallélogramme construit sur u⃗ = ${V(u)} et v⃗ = ${V(v)}.` : `Calcule det(u⃗, v⃗) pour u⃗ = ${V(u)} et v⃗ = ${V(v)}.`, reponse: M(area ? Math.abs(d) : d), explication: `det = xy' − yx' = ${M(u[0])} × ${v[1] < 0 ? "(" + M(v[1]) + ")" : v[1]} − ${u[1] < 0 ? "(" + M(u[1]) + ")" : u[1]} × ${v[0] < 0 ? "(" + M(v[0]) + ")" : v[0]} = ${M(d)}.${area ? ` L'aire est la valeur absolue : ${Math.abs(d)}.` : ""}` }; } },
        { id: "de2", type: "calcul", niveau: "revision", gen: () => { let a, b, c; do { a = R(-6, 6); b = R(1, 6) * pick([1, -1]); c = R(-6, 6); } while ((a * c) % b !== 0 || a === 0); return { enonce: `Pour quelle valeur de m les vecteurs u⃗ = ${V([a, b])} et v⃗ = (m, ${M(c)}) sont-ils colinéaires ?`, reponse: M((a * c) / b), explication: `det(u⃗, v⃗) = ${M(a)} × ${c < 0 ? "(" + M(c) + ")" : c} − ${b < 0 ? "(" + M(b) + ")" : b} × m = 0, donc m = {{${M(a * c)}|${M(b)}}} = ${M((a * c) / b)}.` }; } },
        { id: "de3", type: "vf", niveau: "revision", variants: [
          { enonce: "det(u⃗, v⃗) = det(v⃗, u⃗) pour tous vecteurs u⃗, v⃗ du plan.", reponse: false, explication: "Échanger les vecteurs change le signe : det(v⃗, u⃗) = −det(u⃗, v⃗)." },
          { enonce: "Si det(u⃗, v⃗) = 0, alors u⃗ et v⃗ sont colinéaires.", reponse: true, explication: "C'est la caractérisation de la colinéarité par le déterminant." },
        ] },
      ],
    },
    {
      id: "vectoriel",
      titre: "Produit vectoriel (espace)",
      cartes: [
        [
          { t: "def", x: "Dans l'espace orienté, le [r]produit vectoriel[/r] u⃗ ∧ v⃗ est le vecteur : orthogonal à u⃗ et à v⃗, de norme ‖u⃗‖ ‖v⃗‖ |sin θ|, et tel que (u⃗, v⃗, u⃗ ∧ v⃗) soit **direct** (règle de la main droite)." },
          { t: "def", x: "En base orthonormée directe, pour u⃗ = (x, y, z) et v⃗ = (x', y', z') :" },
          { t: "formule", x: "u⃗ ∧ v⃗ = (yz' − zy' ; zx' − xz' ; xy' − yx')" },
          { t: "figure", svg: FIG_VECT, legende: "u⃗ ∧ v⃗ est perpendiculaire au plan de u⃗ et v⃗ ; sa norme est l'aire du parallélogramme." },
          { t: "expl", x: "Moyen de retenir : chaque coordonnée est un déterminant 2 × 2 obtenu en « cachant » une ligne, avec l'ordre circulaire (y, z), (z, x), (x, y)." },
        ],
        [
          { t: "cases", items: ["v⃗ ∧ u⃗ = −u⃗ ∧ v⃗", "u⃗ ∧ u⃗ = 0⃗", "u⃗, v⃗ colinéaires ⇔ u⃗ ∧ v⃗ = 0⃗", "i⃗ ∧ j⃗ = k⃗, j⃗ ∧ k⃗ = i⃗, k⃗ ∧ i⃗ = j⃗", "aire du triangle ABC = {{1/2}} ‖AB⃗ ∧ AC⃗‖"] },
          { t: "expl", x: "Exemple : (1, 2, 3) ∧ (0, 1, 1) = (2 × 1 − 3 × 1 ; 3 × 0 − 1 × 1 ; 1 × 1 − 2 × 0) = (−1, −1, 1). Vérification : (−1, −1, 1) · (1, 2, 3) = −1 − 2 + 3 = 0." },
          { t: "expl", x: "Le produit vectoriel est bilinéaire mais **pas associatif** : (i⃗ ∧ i⃗) ∧ j⃗ = 0⃗ alors que i⃗ ∧ (i⃗ ∧ j⃗) = i⃗ ∧ k⃗ = −j⃗." },
          { t: "code", x: "def vect(u, v):\n    x, y, z = u\n    a, b, c = v\n    return (y*c - z*b, z*a - x*c, x*b - y*a)\n\nprint(vect((1, 2, 3), (0, 1, 1)))  # (-1, -1, 1)" },
        ],
      ],
      minitest: [
        { id: "ve1", type: "calcul", niveau: "revision", gen: () => { const u = rv(), v = rv(); const w = cross(u, v); const k = R(0, 2); const nm = ["première", "deuxième", "troisième"][k]; return { enonce: `u⃗ = ${V(u)}, v⃗ = ${V(v)}. Calcule la ${nm} coordonnée de u⃗ ∧ v⃗.`, reponse: M(w[k]), explication: `u⃗ ∧ v⃗ = (yz' − zy' ; zx' − xz' ; xy' − yx') = ${V(w)}. Vérification : (u⃗ ∧ v⃗) · u⃗ = ${dot(w, u)} et (u⃗ ∧ v⃗) · v⃗ = ${dot(w, v)}.` }; } },
        { id: "ve2", type: "calcul", niveau: "revision", gen: () => { let u, v, w; do { u = rv(-2, 2); v = rv(-2, 2); w = cross(u, v); } while (dot(w, w) === 0); const A = rv(); const B = A.map((x, i) => x + u[i]), C = A.map((x, i) => x + v[i]); const ans = rad(dot(w, w), 2); return { enonce: `Calcule l'aire du triangle ABC avec A${V(A)}, B${V(B)}, C${V(C)}. (Réponse exacte, par exemple √14/2.)`, reponse: ans, explication: `AB⃗ = ${V(u)}, AC⃗ = ${V(v)}, AB⃗ ∧ AC⃗ = ${V(w)}, de norme √${dot(w, w)}. Aire = {{1/2}} ‖AB⃗ ∧ AC⃗‖ = ${S(ans)}.` }; } },
        { id: "ve3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Dans une base orthonormée directe (i⃗, j⃗, k⃗), que vaut j⃗ ∧ i⃗ ?", options: ["−k⃗", "k⃗", "0⃗", "i⃗"], correct: 0, explication: "i⃗ ∧ j⃗ = k⃗ et le produit vectoriel est antisymétrique.", pourquoi: { 1: "L'ordre compte : j⃗ ∧ i⃗ = −(i⃗ ∧ j⃗).", 2: "i⃗ et j⃗ ne sont pas colinéaires." } },
          { enonce: "Que vaut u⃗ ∧ (2u⃗) ?", options: ["0⃗", "2‖u⃗‖^{2}", "2u⃗", "u⃗"], correct: 0, explication: "u⃗ et 2u⃗ sont colinéaires : leur produit vectoriel est nul.", pourquoi: { 1: "Un produit vectoriel est un vecteur, pas un nombre (tu confonds avec le produit scalaire)." } },
        ] },
      ],
    },
    {
      id: "mixte",
      titre: "Produit mixte et déterminant 3 × 3",
      cartes: [
        [
          { t: "def", x: "Le [r]produit mixte[/r] de trois vecteurs de l'espace est [r][u⃗, v⃗, w⃗] = (u⃗ ∧ v⃗) · w⃗[/r]. En base orthonormée directe, c'est le déterminant 3 × 3 des coordonnées, noté det(u⃗, v⃗, w⃗)." },
          { t: "cases", items: ["volume du parallélépipède = |[u⃗, v⃗, w⃗]|", "volume du tétraèdre ABCD = {{1/6}} |[AB⃗, AC⃗, AD⃗]|", "u⃗, v⃗, w⃗ coplanaires ⇔ [u⃗, v⃗, w⃗] = 0", "[u⃗, v⃗, w⃗] = [v⃗, w⃗, u⃗] = [w⃗, u⃗, v⃗]", "[v⃗, u⃗, w⃗] = −[u⃗, v⃗, w⃗]"] },
          { t: "figure", svg: FIG_MIXTE, legende: "Le produit mixte mesure le volume (avec un signe) du parallélépipède construit sur u⃗, v⃗, w⃗." },
          { t: "expl", x: "Calcul pratique : on calcule u⃗ ∧ v⃗, puis son produit scalaire avec w⃗. Exemple : [(1, 0, 0), (0, 2, 0), (1, 1, 3)] = (0, 0, 2) · (1, 1, 3) = 6." },
          { t: "expl", x: "Échanger deux vecteurs change le signe ; une permutation circulaire ne change rien." },
        ],
      ],
      minitest: [
        { id: "mx1", type: "calcul", niveau: "revision", gen: () => { const u = rv(), v = rv(), w = rv(); return { enonce: `Calcule le produit mixte [u⃗, v⃗, w⃗] pour u⃗ = ${V(u)}, v⃗ = ${V(v)}, w⃗ = ${V(w)}.`, reponse: M(det3(u, v, w)), explication: `u⃗ ∧ v⃗ = ${V(cross(u, v))}, puis (u⃗ ∧ v⃗) · w⃗ = ${M(det3(u, v, w))}.` }; } },
        { id: "mx2", type: "calcul", niveau: "revision", gen: () => { let u, v, w, d; do { u = rv(-2, 3); v = rv(-2, 3); w = rv(-2, 3); d = det3(u, v, w); } while (d === 0); const A = rv(); const P = (t) => V(A.map((x, i) => x + t[i])); return { enonce: `Calcule le volume du tétraèdre ABCD avec A${V(A)}, B${P(u)}, C${P(v)}, D${P(w)}.`, reponse: frac(Math.abs(d), 6), explication: `AB⃗ = ${V(u)}, AC⃗ = ${V(v)}, AD⃗ = ${V(w)}. [AB⃗, AC⃗, AD⃗] = ${M(d)}, donc le volume vaut {{1/6}} × ${Math.abs(d)} = ${F(Math.abs(d), 6)}.` }; } },
        { id: "mx3", type: "vf", niveau: "revision", variants: [
          { enonce: "Si [u⃗, v⃗, w⃗] = 0, alors u⃗, v⃗, w⃗ sont coplanaires.", reponse: true, explication: "Le parallélépipède est « aplati » : son volume est nul." },
          { enonce: "[u⃗, v⃗, w⃗] = [v⃗, u⃗, w⃗].", reponse: false, explication: "Échanger deux vecteurs change le signe : [v⃗, u⃗, w⃗] = −[u⃗, v⃗, w⃗]." },
          { enonce: "[u⃗, v⃗, w⃗] = [w⃗, u⃗, v⃗].", reponse: true, explication: "Une permutation circulaire ne change pas le produit mixte." },
        ] },
      ],
    },
    {
      id: "droites-plan",
      titre: "Droites du plan",
      cartes: [
        [
          { t: "def", x: "La droite D passant par A et de [r]vecteur directeur[/r] u⃗ ≠ 0⃗ est l'ensemble des points M = A + t u⃗, t ∈ ℝ (**représentation paramétrique**). Autre caractérisation : M ∈ D ⇔ det(AM⃗, u⃗) = 0." },
          { t: "def", x: "Toute droite du plan a une [r]équation cartésienne[/r] ax + by + c = 0 avec (a, b) ≠ (0, 0). Alors [o]n⃗ = (a, b)[/o] est un **vecteur normal** et u⃗ = (−b, a) un vecteur directeur." },
          { t: "def", x: "[r]Distance d'un point M_{0}(x_{0}, y_{0}) à D[/r] : d(M_{0}, D) = {{∣ax_{0} + by_{0} + c∣|√(a^{2} + b^{2})}}." },
          { t: "figure", svg: FIG_DROITE, legende: "n⃗ est orthogonal à D, u⃗ la dirige ; H est le projeté orthogonal de M sur D et d(M, D) = MH." },
          { t: "expl", x: "Exemple : D : 3x + 4y − 5 = 0 et M_{0}(2, 1). d = {{∣6 + 4 − 5∣|√(9 + 16)}} = {{5/5}} = 1." },
        ],
      ],
      minitest: [
        { id: "dp1", type: "calcul", niveau: "revision", gen: () => { const [a0, b0, n] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [1, 0, 1], [0, 1, 1], [8, 15, 17]]); const a = a0 * pick([1, -1]), b = b0 * pick([1, -1]), c = R(-9, 9); const x0 = R(-4, 4), y0 = R(-4, 4); const v = a * x0 + b * y0 + c; return { enonce: `Calcule la distance du point M_{0}(${M(x0)}, ${M(y0)}) à la droite D : ${EQ([a, b], c, ["x", "y"])}.`, reponse: frac(Math.abs(v), n), explication: `d = {{∣ax_{0} + by_{0} + c∣|√(a^{2} + b^{2})}} = {{∣${M(v)}∣|√${n * n}}} = ${F(Math.abs(v), n)}.` }; } },
        { id: "dp2", type: "qcm", niveau: "revision", gen: () => { let a, b; do { a = R(-5, 5); b = R(-5, 5); } while (a === 0 || b === 0 || Math.abs(a) === Math.abs(b)); let c; do { c = R(-9, 9); } while (c === b); const dir = Math.random() < 0.5; return { enonce: `Un vecteur ${dir ? "directeur" : "normal"} de la droite ${EQ([a, b], c, ["x", "y"])} est :`, options: dir ? [V([-b, a]), V([a, b]), V([b, a]), V([a, -b])] : [V([a, b]), V([-b, a]), V([b, a]), V([a, c])], correct: 0, explication: `Pour ax + by + c = 0 : n⃗ = (a, b) est normal et u⃗ = (−b, a) est directeur (n⃗ · u⃗ = −ab + ba = 0).`, pourquoi: dir ? { 1: "(a, b) est un vecteur **normal**, pas directeur." } : { 1: "(−b, a) est un vecteur **directeur**, pas normal." } }; } },
        { id: "dp3", type: "vf", niveau: "revision", variants: [
          { enonce: "Les droites 2x − y + 1 = 0 et 4x − 2y + 7 = 0 sont parallèles.", reponse: true, explication: "Leurs vecteurs normaux (2, −1) et (4, −2) sont colinéaires." },
          { enonce: "Les droites x + 2y = 0 et 2x − y + 3 = 0 sont perpendiculaires.", reponse: true, explication: "Leurs vecteurs normaux (1, 2) et (2, −1) ont un produit scalaire nul." },
          { enonce: "La droite 3x + 4y − 5 = 0 passe par l'origine.", reponse: false, explication: "En (0, 0) : −5 ≠ 0." },
        ] },
      ],
    },
    {
      id: "espace",
      titre: "Plans et droites de l'espace",
      cartes: [
        [
          { t: "def", x: "Le plan P passant par A et dirigé par deux vecteurs non colinéaires u⃗, v⃗ est l'ensemble des M = A + s u⃗ + t v⃗ (s, t réels). M ∈ P ⇔ [AM⃗, u⃗, v⃗] = 0." },
          { t: "def", x: "Tout plan a une [r]équation cartésienne[/r] ax + by + cz + d = 0, (a, b, c) ≠ (0, 0, 0), et [o]n⃗ = (a, b, c)[/o] est un **vecteur normal**. Pour le plan passant par A, B, C non alignés, on peut prendre n⃗ = AB⃗ ∧ AC⃗." },
          { t: "def", x: "[r]Distance d'un point M_{0} au plan P[/r] : d(M_{0}, P) = {{∣ax_{0} + by_{0} + cz_{0} + d∣|√(a^{2} + b^{2} + c^{2})}}." },
          { t: "figure", svg: FIG_PLAN, legende: "H est le projeté orthogonal de M sur P : HM⃗ est colinéaire à n⃗ et d(M, P) = MH." },
        ],
        [
          { t: "def", x: "Une [r]droite de l'espace[/r] est donnée par un point A et un vecteur directeur u⃗ (M = A + t u⃗), ou comme intersection de deux plans non parallèles (système de deux équations cartésiennes)." },
          { t: "def", x: "[r]Distance d'un point M à la droite D(A, u⃗)[/r] : d(M, D) = {{‖AM⃗ ∧ u⃗‖|‖u⃗‖}}." },
          { t: "expl", x: "Un vecteur directeur de la droite intersection des plans de normales n⃗_{1} et n⃗_{2} est n⃗_{1} ∧ n⃗_{2}." },
          { t: "expl", x: "Exemple : P : 2x − y + 2z − 1 = 0 et M(1, −2, 3). d = {{∣2 + 2 + 6 − 1∣|√(4 + 1 + 4)}} = {{9/3}} = 3." },
          { t: "expl", x: "Intersection droite-plan : on remplace x, y, z par leur expression en t dans l'équation du plan, et on résout en t." },
        ],
      ],
      minitest: [
        { id: "es1", type: "calcul", niveau: "revision", gen: () => { const [n, nn] = niceNormal(); const d = R(-9, 9), P = rv(-4, 4); const v = dot(n, P) + d; return { enonce: `Calcule la distance du point M${V(P)} au plan ${EQ(n, d)}.`, reponse: frac(Math.abs(v), nn), explication: `d = {{∣${M(v)}∣|√${nn * nn}}} = ${F(Math.abs(v), nn)} (on a remplacé x, y, z par les coordonnées de M, et ‖n⃗‖ = √${nn * nn} = ${nn}).` }; } },
        { id: "es2", type: "calcul", niveau: "revision", gen: () => { let n; do { n = rv(-4, 4); } while (n.every((x) => x === 0)); const A = rv(-4, 4); return { enonce: `Le plan passant par A${V(A)} de vecteur normal n⃗ = ${V(n)} a pour équation ${EQ(n, 0).replace(" = 0", "")} + d = 0. Que vaut d ?`, reponse: M(-dot(n, A)), explication: `A est dans le plan : ${M(dot(n, A))} + d = 0, donc d = ${M(-dot(n, A))}.` }; } },
        { id: "es3", type: "qcm", niveau: "revision", variants: [
          { enonce: "A(1, 0, 0), B(0, 1, 0), C(0, 0, 1). Un vecteur normal au plan (ABC) est :", options: ["(1, 1, 1)", "(1, −1, 0)", "(1, 0, 0)", "(1, 1, 0)"], correct: 0, explication: "AB⃗ ∧ AC⃗ = (−1, 1, 0) ∧ (−1, 0, 1) = (1, 1, 1). Le plan est x + y + z = 1.", pourquoi: { 1: "(1, −1, 0) est colinéaire à AB⃗ : il est **dans** le plan." } },
          { enonce: "La droite intersection des plans x + y = 0 et z = 2 a pour vecteur directeur :", options: ["(1, −1, 0)", "(1, 1, 0)", "(0, 0, 1)", "(1, 1, 1)"], correct: 0, explication: "n⃗_{1} ∧ n⃗_{2} = (1, 1, 0) ∧ (0, 0, 1) = (1, −1, 0).", pourquoi: { 1: "C'est un vecteur normal au premier plan.", 2: "C'est un vecteur normal au second plan." } },
        ] },
      ],
    },
    {
      id: "cercles-spheres",
      titre: "Cercles et sphères",
      cartes: [
        [
          { t: "def", x: "Le [r]cercle[/r] de centre Ω(a, b) et de rayon R > 0 a pour équation (x − a)^{2} + (y − b)^{2} = R^{2}, et pour paramétrage x = a + R cos t, y = b + R sin t." },
          { t: "expl", x: "Reconnaître un cercle : x^{2} + y^{2} + αx + βy + γ = 0. On complète les carrés : (x + {{α/2}})^{2} + (y + {{β/2}})^{2} = {{α^{2} + β^{2}/4}} − γ. C'est un cercle si le membre de droite est > 0, un point s'il est nul, l'ensemble vide s'il est < 0." },
          { t: "def", x: "[r]Cercle de diamètre [AB][/r] : M est sur ce cercle si et only si MA⃗ · MB⃗ = 0." },
          { t: "expl", x: "Position d'une droite D : avec d = d(Ω, D), si d < R il y a 2 points communs, si d = R la droite est **tangente** (perpendiculaire au rayon), si d > R aucun point commun." },
          { t: "figure", svg: FIG_CERCLE, legende: "La droite D est sécante au cercle car la distance d du centre à D est inférieure à R." },
        ],
        [
          { t: "def", x: "La [r]sphère[/r] de centre Ω(a, b, c) et de rayon R a pour équation (x − a)^{2} + (y − b)^{2} + (z − c)^{2} = R^{2}." },
          { t: "def", x: "[r]Intersection avec un plan P[/r] : soit d = d(Ω, P). Si d < R, c'est le cercle de centre H (projeté de Ω sur P) et de rayon [v]r = √(R^{2} − d^{2})[/v]. Si d = R, un seul point (plan tangent). Si d > R, rien." },
          { t: "figure", svg: FIG_SPHERE, legende: "Le triangle ΩHM est rectangle en H : r^{2} + d^{2} = R^{2} (Pythagore)." },
          { t: "expl", x: "Exemple : sphère de centre O et de rayon 5, plan z = 3. d = 3 < 5, intersection : cercle de rayon √(25 − 9) = 4." },
        ],
      ],
      minitest: [
        { id: "cs1", type: "calcul", niveau: "revision", gen: () => { const a = R(-5, 5), b = R(-5, 5), r = R(1, 7); const al = -2 * a, be = -2 * b, ga = a * a + b * b - r * r; const ask = pick(["R", "a"]); return { enonce: `L'équation x^{2} + y^{2}${al ? (al < 0 ? ` − ${-al}x` : ` + ${al}x`) : ""}${be ? (be < 0 ? ` − ${-be}y` : ` + ${be}y`) : ""}${ga ? (ga < 0 ? ` − ${-ga}` : ` + ${ga}`) : ""} = 0 est celle d'un cercle de centre Ω(a, b) et de rayon R. ${ask === "R" ? "Que vaut R ?" : "Que vaut a ?"}`, reponse: M(ask === "R" ? r : a), explication: `On complète les carrés : (x ${a < 0 ? "+" : "−"} ${Math.abs(a)})^{2} + (y ${b < 0 ? "+" : "−"} ${Math.abs(b)})^{2} = ${a * a} + ${b * b} ${ga < 0 ? "+ " + -ga : "− " + ga} = ${r * r}. Donc Ω(${M(a)}, ${M(b)}) et R = ${r}.` }; } },
        { id: "cs2", type: "calcul", niveau: "revision", gen: () => { const [Rr, d, r] = pick([[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [10, 6, 8], [10, 8, 6], [17, 8, 15]]); const c = R(-4, 4), h = c + d * pick([1, -1]); return { enonce: `La sphère de centre Ω(${M(R(-3, 3))}, ${M(R(-3, 3))}, ${M(c)}) et de rayon ${Rr} coupe le plan z = ${M(h)} selon un cercle. Quel est son rayon ?`, reponse: `${r}`, explication: `d(Ω, P) = |${M(h)} − ${c < 0 ? "(" + M(c) + ")" : c}| = ${d} < ${Rr}, donc r = √(${Rr}^{2} − ${d}^{2}) = √${Rr * Rr - d * d} = ${r}.` }; } },
        { id: "cs3", type: "vf", niveau: "revision", variants: [
          { enonce: "L'équation x^{2} + y^{2} + 2x + 5 = 0 est celle d'un cercle.", reponse: false, explication: "(x + 1)^{2} + y^{2} = −4 < 0 : c'est l'ensemble vide." },
          { enonce: "Un point M est sur le cercle de diamètre [AB] si et seulement si MA⃗ · MB⃗ = 0.", reponse: true, explication: "C'est le théorème de l'angle droit inscrit (M = A ou M = B compris, car alors un vecteur est nul)." },
          { enonce: "Une droite est tangente à un cercle de centre Ω et de rayon R si et seulement si d(Ω, D) = R.", reponse: true, explication: "Elle a alors un seul point commun avec le cercle, et elle est perpendiculaire au rayon en ce point." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Plan passant par trois points",
      enonce: [{ t: "texte", x: "A(1, 2, 0), B(3, 1, 1), C(0, 1, 2).\n1) Calcule AB⃗ ∧ AC⃗.\n2) Donne une équation du plan (ABC).\n3) Calcule l'aire du triangle ABC et la distance de O au plan (ABC)." }],
      corrige: [
        { t: "expl", x: "1) AB⃗ = (2, −1, 1), AC⃗ = (−1, −1, 2). AB⃗ ∧ AC⃗ = ((−1) × 2 − 1 × (−1) ; 1 × (−1) − 2 × 2 ; 2 × (−1) − (−1) × (−1)) = (−1, −5, −3)." },
        { t: "expl", x: "2) On prend [o]n⃗ = (1, 5, 3)[/o] (opposé). Équation x + 5y + 3z + d = 0, et A donne 1 + 10 + d = 0, d = −11." },
        { t: "formule", x: "(ABC) : x + 5y + 3z − 11 = 0" },
        { t: "expl", x: "Vérification : B : 3 + 5 + 3 − 11 = 0 ; C : 0 + 5 + 6 − 11 = 0." },
        { t: "expl", x: "3) Aire = {{1/2}} ‖AB⃗ ∧ AC⃗‖ = {{√(1 + 25 + 9)|2}} = [v]{{√35/2}}[/v] ≈ 2,96. Distance : d(O, P) = {{∣−11∣|√35}} = [v]{{11|√35}}[/v] ≈ 1,86." },
      ],
    },
    {
      titre: "Exercice 2 — Distance d'un point à une droite de l'espace",
      enonce: [{ t: "texte", x: "D est la droite passant par A(0, 0, 1) de vecteur directeur u⃗ = (1, 2, 2). Calcule la distance de M(1, 1, 1) à D, puis le projeté orthogonal H de M sur D." }],
      corrige: [
        { t: "expl", x: "1) AM⃗ = (1, 1, 0). AM⃗ ∧ u⃗ = (1 × 2 − 0 × 2 ; 0 × 1 − 1 × 2 ; 1 × 2 − 1 × 1) = (2, −2, 1), de norme √9 = 3. ‖u⃗‖ = 3." },
        { t: "formule", x: "d(M, D) = {{3/3}} = 1" },
        { t: "expl", x: "2) H = A + t u⃗ avec t = {{AM⃗ · u⃗|‖u⃗‖^{2}}} = {{1 + 2 + 0/9}} = {{1/3}}. Donc H = ({{1/3}}, {{2/3}}, {{5/3}})." },
        { t: "texte", x: "Vérification : MH⃗ = (−{{2/3}}, −{{1/3}}, {{2/3}}) ; MH⃗ · u⃗ = −{{2/3}} − {{2/3}} + {{4/3}} = 0 et MH = √({{4 + 1 + 4/9}}) = 1." },
      ],
    },
    {
      titre: "Exercice 3 — Cercle et droite",
      enonce: [{ t: "texte", x: "𝒞 : x^{2} + y^{2} − 4x + 6y − 3 = 0 et D : y = x − 1.\n1) Montre que 𝒞 est un cercle, donne son centre et son rayon.\n2) Étudie la position de D par rapport à 𝒞, puis calcule les points d'intersection." }],
      corrige: [
        { t: "expl", x: "1) (x − 2)^{2} − 4 + (y + 3)^{2} − 9 − 3 = 0, soit (x − 2)^{2} + (y + 3)^{2} = 16. Cercle de centre Ω(2, −3) et de rayon R = 4." },
        { t: "expl", x: "2) D : x − y − 1 = 0. d(Ω, D) = {{∣2 + 3 − 1∣|√2}} = {{4|√2}} = 2√2 ≈ 2,83 < 4 : D coupe 𝒞 en deux points." },
        { t: "expl", x: "On remplace y par x − 1 : x^{2} + (x − 1)^{2} − 4x + 6(x − 1) − 3 = 0, soit 2x^{2} − 8 = 0, donc x = 2 ou x = −2." },
        { t: "formule", x: "D ∩ 𝒞 = {(2, 1) ; (−2, −3)}" },
        { t: "texte", x: "Vérification : (2, 1) : 4 + 1 − 8 + 6 − 3 = 0 ; (−2, −3) : 4 + 9 + 8 − 18 − 3 = 0. La corde mesure √(16 + 16) = 4√2 = 2√(R^{2} − d^{2}) = 2√8." },
      ],
    },
    {
      titre: "Exercice 4 — Sphère coupée par un plan",
      enonce: [{ t: "texte", x: "𝒮 est la sphère de centre Ω(1, −2, 3) et de rayon 5 ; P : 2x − y + 2z − 1 = 0. Montre que 𝒮 ∩ P est un cercle et donne son centre et son rayon." }],
      corrige: [
        { t: "expl", x: "1) d(Ω, P) = {{∣2 + 2 + 6 − 1∣|√(4 + 1 + 4)}} = {{9/3}} = 3 < 5 : l'intersection est un cercle." },
        { t: "expl", x: "2) Rayon : r = √(25 − 9) = 4." },
        { t: "expl", x: "3) Centre : H = Ω − λn⃗ avec n⃗ = (2, −1, 2) et λ = {{2 × 1 − (−2) + 2 × 3 − 1|‖n⃗‖^{2}}} = {{9/9}} = 1. Donc H = (1 − 2, −2 + 1, 3 − 2) = (−1, −1, 1)." },
        { t: "figure", svg: FIG_SPHERE, legende: "Ici ΩH = d = 3, R = 5 et r = 4." },
        { t: "formule", x: "cercle de centre H(−1, −1, 1) et de rayon 4, dans le plan P" },
        { t: "texte", x: "Vérification : H ∈ P car −2 + 1 + 2 − 1 = 0, et ΩH = √(4 + 1 + 4) = 3." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { let u, nu, A, Mp, w; do { [u, nu] = niceNormal(); A = rv(); Mp = rv(); w = cross(sub(Mp, A), u); } while (dot(w, w) === 0); const ans = rad(dot(w, w), nu); return { enonce: `D passe par A${V(A)} et a pour vecteur directeur u⃗ = ${V(u)}. Calcule la distance de M${V(Mp)} à D. (Réponse exacte, par exemple 2√5/3.)`, reponse: ans, explication: `AM⃗ = ${V(sub(Mp, A))}, AM⃗ ∧ u⃗ = ${V(w)} de norme √${dot(w, w)}, et ‖u⃗‖ = ${nu}. d = {{‖AM⃗ ∧ u⃗‖|‖u⃗‖}} = ${S(ans)}.` }; } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { let A, B, C, D, d; do { A = rv(); B = rv(); C = rv(); D = rv(); d = det3(sub(B, A), sub(C, A), sub(D, A)); } while (d === 0); return { enonce: `Calcule le volume du tétraèdre ABCD : A${V(A)}, B${V(B)}, C${V(C)}, D${V(D)}.`, reponse: frac(Math.abs(d), 6), explication: `AB⃗ = ${V(sub(B, A))}, AC⃗ = ${V(sub(C, A))}, AD⃗ = ${V(sub(D, A))}. [AB⃗, AC⃗, AD⃗] = ${M(d)}, donc V = {{∣${M(d)}∣|6}} = ${F(Math.abs(d), 6)}. Piège : ne pas oublier le {{1/6}} (et la valeur absolue).` }; } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles égalités sont vraies pour tous vecteurs u⃗, v⃗, w⃗ de l'espace ?", options: ["‖u⃗ ∧ v⃗‖^{2} + (u⃗ · v⃗)^{2} = ‖u⃗‖^{2} ‖v⃗‖^{2}", "u⃗ ∧ (v⃗ ∧ w⃗) = (u⃗ ∧ v⃗) ∧ w⃗", "(u⃗ ∧ v⃗) · u⃗ = 0", "u⃗ ∧ v⃗ = v⃗ ∧ u⃗"], correct: [0, 2], explication: "sin^{2}θ + cos^{2}θ = 1 donne la première ; u⃗ ∧ v⃗ est orthogonal à u⃗. Le produit vectoriel n'est ni associatif ni commutatif.", pourquoi: { 1: "Contre-exemple : (i⃗ ∧ i⃗) ∧ j⃗ = 0⃗ mais i⃗ ∧ (i⃗ ∧ j⃗) = −j⃗.", 3: "Il est antisymétrique : v⃗ ∧ u⃗ = −u⃗ ∧ v⃗." } },
      { enonce: "u⃗ et v⃗ sont deux vecteurs de l'espace. Quelles affirmations sont vraies ?", options: ["si u⃗ · v⃗ = 0 et u⃗ ∧ v⃗ = 0⃗, alors u⃗ = 0⃗ ou v⃗ = 0⃗", "si u⃗ ∧ v⃗ = u⃗ ∧ w⃗ avec u⃗ ≠ 0⃗, alors v⃗ = w⃗", "‖u⃗ ∧ v⃗‖ ≤ ‖u⃗‖ ‖v⃗‖", "u⃗ ∧ v⃗ est colinéaire à u⃗ + v⃗"], correct: [0, 2], explication: "Si les deux sont nuls : ‖u⃗‖^{2}‖v⃗‖^{2} = ‖u⃗ ∧ v⃗‖^{2} + (u⃗ · v⃗)^{2} = 0. Et |sin θ| ≤ 1.", pourquoi: { 1: "On peut seulement dire que v⃗ − w⃗ est colinéaire à u⃗ (exemple : w⃗ = v⃗ + u⃗).", 3: "u⃗ ∧ v⃗ est orthogonal à u⃗ + v⃗." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { let n, u, A, d, nu; do { n = rv(-3, 3); u = rv(-3, 3); A = rv(-3, 3); d = R(-6, 6); nu = dot(n, u); } while (n.every((x) => x === 0) || nu === 0); const k = R(0, 2); const tn = -(dot(n, A) + d); const coord = frac(A[k] * nu + tn * u[k], nu); return { enonce: `La droite D : M = A + t u⃗ avec A${V(A)}, u⃗ = ${V(u)} coupe le plan ${EQ(n, d)} en un point I. Donne la ${["première (x)", "deuxième (y)", "troisième (z)"][k]} coordonnée de I.`, reponse: coord, explication: `On remplace : ${M(dot(n, A) + d)} + ${nu < 0 ? "(" + M(nu) + ")" : nu}t = 0, donc t = ${F(tn, nu)}. Puis ${["x", "y", "z"][k]} = ${M(A[k])} + ${F(tn, nu)} × ${u[k] < 0 ? "(" + M(u[k]) + ")" : u[k]} = ${S(coord)}.` }; } },
    { id: "f5", type: "qcm", niveau: "comprehension", gen: () => { const [a0, b0, n] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10]]); const a = a0 * pick([1, -1]), b = b0 * pick([1, -1]); const x0 = R(-3, 3), y0 = R(-3, 3), r = R(1, 4); const kind = R(0, 2); const target = (kind === 0 ? r - 1 : kind === 1 ? r : r + R(1, 3)) * n; const c = pick([1, -1]) * target - (a * x0 + b * y0); const dd = Math.abs(a * x0 + b * y0 + c) / n; const cat = dd < r ? 0 : dd === r ? 1 : 2; return { enonce: `Position de la droite D : ${EQ([a, b], c, ["x", "y"])} par rapport au cercle de centre Ω(${M(x0)}, ${M(y0)}) et de rayon ${r} ?`, options: ["sécante (2 points communs)", "tangente (1 point commun)", "extérieure (aucun point commun)", "on ne peut pas savoir sans résoudre un système"], correct: cat, explication: `d(Ω, D) = {{∣${M(a * x0 + b * y0 + c)}∣|${n}}} = ${dd} ${cat === 0 ? "<" : cat === 1 ? "=" : ">"} ${r} = R.`, pourquoi: Object.fromEntries(Object.entries({ 0: "Compare d(Ω, D) et R : ici d n'est pas inférieure à R.", 1: "Tangente seulement si d = R exactement.", 2: "Compare d(Ω, D) et R : ici d n'est pas supérieure à R.", 3: "La distance du centre à la droite suffit à conclure." }).filter(([k]) => +k !== cat)) }; } },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const [n, nn] = niceNormal(); const d1 = R(-9, 9); let d2; do { d2 = R(-9, 9); } while (d2 === d1); const k = pick([2, 3, -2]); return { enonce: `Calcule la distance entre les plans parallèles P : ${EQ(n, d1)} et P' : ${EQ(n.map((x) => k * x), k * d2)}.`, reponse: frac(Math.abs(d1 - d2), nn), explication: `On divise d'abord l'équation de P' par ${M(k)} : ${EQ(n, d2)}. Les deux plans ont la même normale n⃗ = ${V(n)}, de norme ${nn}. Distance = {{∣d − d'∣|‖n⃗‖}} = {{∣${M(d1)} − (${M(d2)})∣|${nn}}} = ${F(Math.abs(d1 - d2), nn)}.` }; } },
    { id: "f7", type: "vf", niveau: "comprehension", variants: [
      { enonce: "[u⃗, v⃗, w⃗] = [v⃗, w⃗, u⃗] pour tous vecteurs u⃗, v⃗, w⃗.", reponse: true, explication: "Une permutation circulaire ne change pas le produit mixte (c'est un nombre de transpositions pair)." },
      { enonce: "Le plan 2x − y + 2z = 0 et la droite M = (1, 0, 0) + t(1, 2, 0) sont parallèles.", reponse: true, explication: "u⃗ · n⃗ = 2 − 2 + 0 = 0 : la droite est parallèle au plan (et elle n'y est pas contenue car (1, 0, 0) donne 2 ≠ 0)." },
      { enonce: "L'ensemble des points vérifiant x^{2} + y^{2} + z^{2} − 2x + 4z + 5 = 0 est une sphère de rayon non nul.", reponse: false, explication: "(x − 1)^{2} + y^{2} + (z + 2)^{2} = 1 + 4 − 5 = 0 : c'est le seul point (1, 0, −2)." },
      { enonce: "Pour deux vecteurs du plan, det(u⃗, v⃗)^{2} + (u⃗ · v⃗)^{2} = ‖u⃗‖^{2} ‖v⃗‖^{2}.", reponse: true, explication: "sin^{2}θ + cos^{2}θ = 1, multiplié par ‖u⃗‖^{2}‖v⃗‖^{2}." },
    ] },
    { id: "f8", type: "calcul", niveau: "comprehension", gen: () => { const a = R(-3, 3), b = R(-3, 3), c = R(-3, 3); let Rr, h; do { Rr = R(2, 7); h = c + R(-Rr + 1, Rr - 1); } while (Rr * Rr - (h - c) ** 2 <= 0); const al = -2 * a, be = -2 * b, ga = -2 * c, de = a * a + b * b + c * c - Rr * Rr; const t = (k, v) => (k ? (k < 0 ? ` − ${-k}${v}` : ` + ${k}${v}`) : ""); const ans = rad(Rr * Rr - (h - c) ** 2); return { enonce: `La sphère x^{2} + y^{2} + z^{2}${t(al, "x")}${t(be, "y")}${t(ga, "z")}${t(de, "")} = 0 coupe le plan z = ${M(h)} selon un cercle. Quel est son rayon ? (Réponse exacte, par exemple 2√6.)`, reponse: ans, explication: `Forme canonique : centre Ω(${M(a)}, ${M(b)}, ${M(c)}), R^{2} = ${Rr * Rr}. Distance de Ω au plan : |${M(h)} − (${M(c)})| = ${Math.abs(h - c)}. Rayon : √(${Rr * Rr} − ${(h - c) ** 2}) = ${ans}.` }; } },
  ],
  verifications: [
    "Formules du produit vectoriel, du produit mixte, des distances point-droite (plan et espace), point-plan et de l'intersection sphère-plan vérifiées par script sur des vecteurs aléatoires (comparaison avec une projection orthogonale calculée directement).",
    "Corrigés des 4 exercices vérifiés par script (équation du plan, aire √35/2, distance 1 et projeté H, points d'intersection cercle-droite, centre et rayon du cercle de section).",
    "Chaque générateur tiré des centaines de fois et comparé à un calcul indépendant (angles par arccos, distances par projection, volumes par déterminant, intersection droite-plan par substitution).",
    "Le bloc Python a été exécuté (sortie (-1, -1, 1)).",
  ],
  imprecisions: [
    "Le programme de PTSI fixe un contenu précis (repérage, produit scalaire, déterminant, produit vectoriel et mixte, droites, plans, cercles et sphères) ; certains points secondaires (équation normale x cos φ + y sin φ = p d'une droite, étude détaillée de l'orientation de l'espace) sont seulement évoqués ici.",
  ],
};
