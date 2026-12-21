// CPGE — Étape 4 (Maths, MPSI et PTSI) : Nombres complexes.
// Contenu rédigé par Claude à partir du programme officiel 2021 (« Nombres complexes et trigonométrie »). Statut : à vérifier.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const M = (n) => (n < 0 ? `−${-n}` : `${n}`);
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(Math.abs(p), q) || 1; p /= g; q /= g; return q === 1 ? M(p) : `${p < 0 ? "−" : ""}${Math.abs(p)}/${q}`; };
// « −3/4 » -> « −{{3/4}} » (affichage empilé d'une réponse)
const S = (s) => (s.includes("/") ? `${s.startsWith("−") ? "−" : ""}{{${s.replace("−", "")}}}` : s);
const F = (p, q) => S(frac(p, q));
// nombre complexe a + ib écrit proprement
const cx = (a, b) => { if (b === 0) return M(a); const bi = Math.abs(b) === 1 ? "i" : `${Math.abs(b)}i`; if (a === 0) return b < 0 ? `−${bi}` : bi; return `${M(a)} ${b < 0 ? "−" : "+"} ${bi}`; };
const par = (a, b) => (a !== 0 && b !== 0 ? `(${cx(a, b)})` : b === 0 && a >= 0 ? cx(a, b) : `(${cx(a, b)})`);
// angle num·π/den ramené dans ]−π, π], écrit « −3π/4 », « π », « 0 »
const piArg = (num, den) => { let k = ((num % (2 * den)) + 2 * den) % (2 * den); if (k > den) k -= 2 * den; if (k === 0) return "0"; const g = gcd(Math.abs(k), den); const a = k / g, d = den / g; const top = a === 1 ? "π" : a === -1 ? "−π" : `${M(a)}π`; return d === 1 ? top : `${top}/${d}`; };
const COS6 = ["1", "√3/2", "1/2", "0", "−1/2", "−√3/2", "−1", "−√3/2", "−1/2", "0", "1/2", "√3/2"]; // cos(mπ/6)
const COS4 = ["1", "√2/2", "0", "−√2/2", "−1", "−√2/2", "0", "√2/2"]; // cos(mπ/4)

const AX = (ox, oy, W, H) => `<line x1="8" y1="${oy}" x2="${W - 8}" y2="${oy}" stroke="#fff" stroke-width="1"/><line x1="${ox}" y1="${H - 6}" x2="${ox}" y2="8" stroke="#fff" stroke-width="1"/><text x="${W - 26}" y="${oy - 6}" fill="#fff" font-size="12">Re</text><text x="${ox + 6}" y="20" fill="#fff" font-size="12">Im</text>`;
const SVG = (W, H, body) => `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

const FIG_PLAN = SVG(260, 200, AX(50, 160, 260, 200) +
  `<line x1="50" y1="160" x2="170" y2="80" stroke="#4ea4ff" stroke-width="2"/><line x1="170" y1="80" x2="170" y2="160" stroke="#fff" stroke-dasharray="4 3"/><line x1="170" y1="80" x2="50" y2="80" stroke="#fff" stroke-dasharray="4 3"/>` +
  `<circle cx="170" cy="80" r="4" fill="#ffa53a"/><text x="176" y="74" fill="#ffa53a" font-size="12">M(3 + 2i)</text><text x="160" y="178" fill="#4ea4ff" font-size="12">3</text><text x="34" y="84" fill="#35d07f" font-size="12">2</text><text x="36" y="176" fill="#fff" font-size="12">O</text>`);
const FIG_CONJ = SVG(280, 200, AX(90, 100, 280, 200) +
  `<line x1="90" y1="100" x2="180" y2="40" stroke="#4ea4ff" stroke-width="2"/><line x1="90" y1="100" x2="180" y2="160" stroke="#c792ff" stroke-width="2"/><line x1="180" y1="40" x2="180" y2="160" stroke="#fff" stroke-dasharray="4 3"/>` +
  `<circle cx="180" cy="40" r="4" fill="#4ea4ff"/><circle cx="180" cy="160" r="4" fill="#c792ff"/><text x="188" y="44" fill="#4ea4ff" font-size="12">z = 3 + 2i</text><text x="188" y="165" fill="#c792ff" font-size="12">z̄ = 3 − 2i</text><text x="112" y="62" fill="#ffa53a" font-size="12">|z|</text><text x="76" y="116" fill="#fff" font-size="12">O</text>`);
const FIG_TRIGO = SVG(280, 200, AX(110, 120, 280, 200) +
  `<circle cx="110" cy="120" r="80" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="3 3"/><line x1="110" y1="120" x2="161.4" y2="58.7" stroke="#fff" stroke-width="2"/>` +
  `<line x1="161.4" y1="58.7" x2="161.4" y2="120" stroke="#ffa53a" stroke-width="2" stroke-dasharray="4 3"/><line x1="110" y1="120" x2="161.4" y2="120" stroke="#4ea4ff" stroke-width="3"/>` +
  `<path d="M 135 120 A 25 25 0 0 0 126.1 100.8" fill="none" stroke="#35d07f" stroke-width="2"/><text x="139" y="112" fill="#35d07f" font-size="12">θ</text>` +
  `<circle cx="161.4" cy="58.7" r="4" fill="#fff"/><text x="168" y="54" fill="#fff" font-size="12">z</text><text x="116" y="80" fill="#fff" font-size="12">r</text>` +
  `<text x="112" y="137" fill="#4ea4ff" font-size="12">r cos θ</text><text x="169" y="96" fill="#ffa53a" font-size="12">r sin θ</text>`);
const FIG_EULER = SVG(280, 200, AX(90, 100, 280, 200) +
  `<circle cx="90" cy="100" r="70" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="3 3"/>` +
  `<line x1="90" y1="100" x2="143.6" y2="55" stroke="#4ea4ff" stroke-width="2"/><line x1="90" y1="100" x2="143.6" y2="145" stroke="#ffa53a" stroke-width="2"/>` +
  `<line x1="143.6" y1="55" x2="197.2" y2="100" stroke="#ffa53a" stroke-dasharray="4 3"/><line x1="143.6" y1="145" x2="197.2" y2="100" stroke="#4ea4ff" stroke-dasharray="4 3"/><line x1="90" y1="100" x2="197.2" y2="100" stroke="#35d07f" stroke-width="3"/>` +
  `<text x="148" y="50" fill="#4ea4ff" font-size="12">eⁱᶿ</text><text x="148" y="160" fill="#ffa53a" font-size="12">e⁻ⁱᶿ</text><text x="200" y="118" fill="#35d07f" font-size="12">2cos θ</text>`);
const hexPts = [0, 1, 2, 3, 4, 5].map((k) => [130 + 80 * Math.cos((k * Math.PI) / 3), 105 - 80 * Math.sin((k * Math.PI) / 3)].map((v) => +v.toFixed(1)));
const hexLab = ["ω⁰ = 1", "ω", "ω²", "ω³ = −1", "ω⁴", "ω⁵"];
const FIG_RACINES = SVG(280, 210, AX(130, 105, 280, 210) +
  `<circle cx="130" cy="105" r="80" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="3 3"/><polygon points="${hexPts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="#4ea4ff" stroke-width="1.5"/>` +
  hexPts.map((p, k) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#ffa53a"/><text x="${[214, 172, 64, 4, 70, 168][k]}" y="${[122, 22, 22, 88, 200, 200][k]}" fill="#ffa53a" font-size="12">${hexLab[k]}</text>`).join(""));
const FIG_ANGLE = SVG(280, 190,
  `<line x1="60" y1="150" x2="230" y2="125" stroke="#4ea4ff" stroke-width="2"/><line x1="60" y1="150" x2="120" y2="35" stroke="#ffa53a" stroke-width="2"/>` +
  `<path d="M 94.6 145 A 35 35 0 0 0 76.2 119" fill="none" stroke="#35d07f" stroke-width="2"/><text x="96" y="128" fill="#35d07f" font-size="12">θ</text>` +
  `<circle cx="60" cy="150" r="4" fill="#fff"/><circle cx="230" cy="125" r="4" fill="#4ea4ff"/><circle cx="120" cy="35" r="4" fill="#ffa53a"/>` +
  `<text x="40" y="168" fill="#fff" font-size="12">A(a)</text><text x="214" y="146" fill="#4ea4ff" font-size="12">B(b)</text><text x="128" y="36" fill="#ffa53a" font-size="12">C(c)</text><text x="150" y="160" fill="#4ea4ff" font-size="12">AB = |b − a|</text>`);
const FIG_Z3 = SVG(280, 205, AX(130, 105, 280, 205) +
  `<circle cx="130" cy="105" r="70" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="3 3"/><polygon points="190.6,70 69.4,70 130,175" fill="none" stroke="#4ea4ff" stroke-width="1.5"/>` +
  `<circle cx="190.6" cy="70" r="4" fill="#ffa53a"/><circle cx="69.4" cy="70" r="4" fill="#ffa53a"/><circle cx="130" cy="175" r="4" fill="#ffa53a"/>` +
  `<text x="196" y="64" fill="#ffa53a" font-size="12">√3 + i</text><text x="10" y="64" fill="#ffa53a" font-size="12">−√3 + i</text><text x="138" y="192" fill="#ffa53a" font-size="12">−2i</text>`);
const FIG_TRI = SVG(260, 200, AX(40, 170, 260, 200) +
  `<polygon points="80,130 160,90 40,50" fill="none" stroke="#4ea4ff" stroke-width="2"/><polyline points="88.9,125.5 84.5,116.6 75.5,121.1" fill="none" stroke="#fff" stroke-width="1.5"/>` +
  `<circle cx="80" cy="130" r="4" fill="#fff"/><circle cx="160" cy="90" r="4" fill="#fff"/><circle cx="40" cy="50" r="4" fill="#fff"/>` +
  `<text x="84" y="150" fill="#fff" font-size="12">A(1 + i)</text><text x="166" y="86" fill="#fff" font-size="12">B(3 + 2i)</text><text x="48" y="44" fill="#fff" font-size="12">C(3i)</text>`);

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "cos", x: "cosinus / partie réelle" }, { c: "sin", x: "sinus / partie imaginaire" }, { c: "v", x: "conjugué" }];

export default {
  id: "m-complexes",
  module: "cpge",
  matiere: "Maths",
  titre: "Nombres complexes",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 4,
  prerequis: ["Trigonométrie (étape 1)", "Niveau bac : équations du second degré, vecteurs du plan"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Les nombres complexes ajoutent aux réels un nombre **i** tel que i^{2} = −1. Avec eux, toute équation du second degré a des solutions, et la trigonométrie devient du simple calcul de puissances." },
    { t: "intro", x: "En physique, ils servent à traiter les signaux sinusoïdaux (impédances, filtres, oscillateurs forcés) ; en géométrie, ils décrivent rotations et similitudes du plan." },
    { t: "liste", items: ["Calculer en forme algébrique", "Utiliser le conjugué et le module", "Passer en forme trigonométrique et exponentielle", "Utiliser les formules d'Euler et de Moivre", "Trouver les racines n-ièmes", "Résoudre une équation du second degré dans ℂ", "Traduire une situation géométrique en complexes"] },
  ],
  notions: [
    {
      id: "algebrique",
      titre: "Forme algébrique et opérations",
      cartes: [
        [
          { t: "def", x: "Tout nombre complexe s'écrit de façon unique [r]z = a + ib[/r] avec a et b réels. a = [cos]Re(z)[/cos] est la **partie réelle**, b = [sin]Im(z)[/sin] la **partie imaginaire**. On a [r]i^{2} = −1[/r]." },
          { t: "expl", x: "Unicité : a + ib = a' + ib' (a, b, a', b' réels) si et seulement si a = a' **et** b = b'. On identifie donc parties réelles et parties imaginaires." },
          { t: "cases", items: ["z réel : Im(z) = 0", "z imaginaire pur : Re(z) = 0", "i^{3} = −i", "i^{4} = 1", "(a + ib)(c + id) = (ac − bd) + i(ad + bc)"] },
          { t: "expl", x: "On calcule comme avec des réels, en remplaçant i^{2} par −1 : (2 + 3i)(1 − i) = 2 − 2i + 3i − 3i^{2} = 5 + i." },
          { t: "figure", svg: FIG_PLAN, legende: "Dans le plan muni d'un repère orthonormé, le point M(a ; b) a pour **affixe** z = a + ib." },
        ],
      ],
      minitest: [
        { id: "al1", type: "calcul", niveau: "revision", gen: () => { const a = R(-5, 5), b = R(1, 5) * pick([1, -1]), c = R(-5, 5), d = R(1, 5) * pick([1, -1]); return { enonce: `Calcule la partie réelle de ${par(a, b)}${par(c, d)}.`, reponse: M(a * c - b * d), explication: `Re = ac − bd = ${M(a)} × ${M(c)} − (${M(b)}) × (${M(d)}) = ${M(a * c - b * d)}. Le produit des parties imaginaires donne un i^{2} = −1.` }; } },
        { id: "al2", type: "calcul", niveau: "revision", gen: () => { const a = R(-5, 5), b = R(1, 5) * pick([1, -1]), c = R(-5, 5), d = R(1, 5) * pick([1, -1]); return { enonce: `Calcule la partie imaginaire de ${par(a, b)}${par(c, d)}.`, reponse: M(a * d + b * c), explication: `Im = ad + bc = ${M(a)} × ${M(d)} + ${M(b)} × ${M(c)} = ${M(a * d + b * c)}. Le produit vaut ${cx(a * c - b * d, a * d + b * c)}.` }; } },
        { id: "al3", type: "qcm", niveau: "revision", gen: () => { const n = R(5, 40); const opts = ["1", "i", "−1", "−i"]; return { enonce: `Que vaut i^{${n}} ?`, options: opts, correct: n % 4, explication: `Les puissances de i se répètent tous les 4 : i^{4} = 1. Or ${n} = 4 × ${Math.floor(n / 4)} + ${n % 4}, donc i^{${n}} = i^{${n % 4}} = ${opts[n % 4]}.` }; } },
      ],
    },
    {
      id: "conjugue-module",
      titre: "Conjugué et module",
      cartes: [
        [
          { t: "def", x: "Le [v]conjugué[/v] de z = a + ib est [r]z̄ = a − ib[/r]. Le **module** de z est [r]|z| = √(a^{2} + b^{2})[/r] : c'est la distance OM." },
          { t: "cases", items: ["z + z̄ = 2Re(z)", "z − z̄ = 2i Im(z)", "z réel ⇔ z̄ = z", "z imaginaire pur ⇔ z̄ = −z", "conjugué de z + w = z̄ + w̄", "conjugué de zw = z̄ × w̄"] },
          { t: "def", x: "Relation clé : [r]z z̄ = |z|^{2}[/r] (réel positif). Pour z ≠ 0 : {{1/z}} = {{z̄|∣z∣^{2}}}." },
          { t: "expl", x: "Pour mettre {{1/a + ib}} sous forme algébrique, on multiplie en haut et en bas par le conjugué : {{1/2 + i}} = {{2 − i|(2 + i)(2 − i)}} = {{2 − i/5}} = {{2/5}} − {{1/5}}i." },
          { t: "figure", svg: FIG_CONJ, legende: "z̄ est le symétrique de z par rapport à l'axe réel ; |z| est la distance de O au point d'affixe z." },
        ],
        [
          { t: "def", x: "Propriétés du module : |zw| = |z| × |w|, |{{z/w}}| = {{∣z∣|∣w∣}} (w ≠ 0), |z̄| = |z|, |z^{n}| = |z|^{n}." },
          { t: "def", x: "[r]Inégalité triangulaire[/r] : |z + w| ≤ |z| + |w|. Il y a égalité si et seulement si w = 0 ou z = λw avec λ réel positif (même direction et même sens)." },
          { t: "expl", x: "Piège : |z + w| n'est **pas** |z| + |w| en général. Exemple : |1 + i| = √2, alors que |1| + |i| = 2." },
          { t: "expl", x: "Exemple : |(3 + 4i)(1 − i)| = |3 + 4i| × |1 − i| = 5√2, sans développer." },
        ],
      ],
      minitest: [
        { id: "cm1", type: "calcul", niveau: "revision", gen: () => { const [a, b, m] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 15, 17], [1, 1, "√2"], [1, 2, "√5"], [2, 3, "√13"]]); const sa = pick([1, -1]), sb = pick([1, -1]); return { enonce: `Calcule |${cx(sa * a, sb * b)}|.`, reponse: `${m}`, explication: `|z| = √(${a * a} + ${b * b}) = √${a * a + b * b} = ${m}. Les signes ne changent pas le module.` }; } },
        { id: "cm2", type: "calcul", niveau: "revision", gen: () => { const a = R(-4, 4) || 1, b = R(1, 4) * pick([1, -1]); return { enonce: `Calcule la partie réelle de {{1|${cx(a, b)}}}.`, reponse: frac(a, a * a + b * b), explication: `{{1|${cx(a, b)}}} = {{${cx(a, -b)}|${a * a + b * b}}} (on multiplie par le conjugué, et ${par(a, b)}${par(a, -b)} = ${a * a} + ${b * b}). Partie réelle : ${F(a, a * a + b * b)}.` }; } },
        { id: "cm3", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour tous complexes z et w : |z + w| = |z| + |w|.", reponse: false, explication: "Contre-exemple : z = 1, w = i : |1 + i| = √2 mais |1| + |i| = 2. On a seulement |z + w| ≤ |z| + |w|." },
          { enonce: "Pour tout complexe z : z z̄ = |z|^{2}.", reponse: true, explication: "(a + ib)(a − ib) = a^{2} − (ib)^{2} = a^{2} + b^{2}." },
          { enonce: "Si z̄ = −z, alors z est imaginaire pur.", reponse: true, explication: "z + z̄ = 2Re(z) = 0, donc Re(z) = 0." },
        ] },
      ],
    },
    {
      id: "forme-trigo",
      titre: "Forme trigonométrique et exponentielle",
      cartes: [
        [
          { t: "def", x: "Pour θ réel, on pose [r]e^{iθ} = [cos]cos θ[/cos] + i [sin]sin θ[/sin][/r]. C'est un complexe de module 1 : le point du cercle trigonométrique d'angle θ." },
          { t: "def", x: "Tout complexe z ≠ 0 s'écrit [r]z = re^{iθ}[/r] avec r = |z| > 0. θ est **un argument** de z, défini à 2π près : on note arg(z) ≡ θ [2π]." },
          { t: "expl", x: "Pour trouver θ : cos θ = {{a/r}} et sin θ = {{b/r}}. On cherche l'angle remarquable qui a ce cosinus et ce sinus." },
          { t: "cases", items: ["1 + i = √2 e^{i{{π/4}}}", "1 + i√3 = 2e^{i{{π/3}}}", "−1 = e^{iπ}", "i = e^{i{{π/2}}}", "−2i = 2e^{−i{{π/2}}}", "√3 − i = 2e^{−i{{π/6}}}"] },
          { t: "figure", svg: FIG_TRIGO, legende: "z = re^{iθ} : r est la distance à O, θ l'angle avec l'axe réel ; a = r cos θ et b = r sin θ." },
        ],
        [
          { t: "def", x: "Règle de calcul : [r]e^{iθ} × e^{iθ'} = e^{i(θ + θ')}[/r]. Donc, à 2π près : arg(zw) ≡ arg z + arg w, arg({{1/z}}) ≡ −arg z, arg(z̄) ≡ −arg z, arg(z^{n}) ≡ n arg z." },
          { t: "expl", x: "Multiplier, c'est multiplier les modules et **additionner** les arguments. Exemple : (1 + i)^{8} = (√2)^{8} e^{8i{{π/4}}} = 16e^{2iπ} = 16." },
          { t: "def", x: "[r]Exponentielle complexe[/r] : pour z = x + iy, e^{z} = e^{x}e^{iy}. Donc |e^{z}| = e^{Re(z)}, et e^{z} = e^{z'} si et seulement si z − z' ∈ 2iπℤ." },
          { t: "expl", x: "En Python, les complexes existent directement (j joue le rôle de i) :" },
          { t: "code", x: "import cmath\nz = 1 + 1j\nprint(abs(z))          # 1.4142... = √2\nprint(cmath.phase(z))  # 0.7853... = π/4\nprint(z**8)            # (16+0j)" },
        ],
      ],
      minitest: [
        { id: "ft1", type: "qcm", niveau: "revision", gen: () => { const L = [["1 + i", "π/4"], ["1 − i", "−π/4"], ["−1 + i", "3π/4"], ["√3 + i", "π/6"], ["1 + i√3", "π/3"], ["−1 − i√3", "−2π/3"], ["−√3 + i", "5π/6"], ["−5", "π"], ["3i", "π/2"]]; const k = R(0, L.length - 1); const others = ["π/4", "−π/4", "3π/4", "π/6", "π/3", "−2π/3", "5π/6", "π", "π/2", "2π/3", "−π/6"].filter((x) => x !== L[k][1]); const o = []; while (o.length < 3) { const x = pick(others); if (!o.includes(x)) o.push(x); } return { enonce: `Un argument de ${L[k][0]} est :`, options: [S(L[k][1]), ...o.map(S)], correct: 0, explication: `On divise par le module r pour trouver cos θ et sin θ, puis on reconnaît l'angle : arg(${L[k][0]}) ≡ ${S(L[k][1])} [2π]. Fais un dessin pour vérifier le quadrant.` }; } },
        { id: "ft2", type: "calcul", niveau: "revision", gen: () => { const [z, m] = pick([["1 + i", "√2"], ["√3 + i", "2"], ["1 − i√3", "2"], ["2i", "2"], ["1 − i", "√2"]]); const n = R(2, 7); const ans = m === "2" ? `${2 ** n}` : n % 2 === 0 ? `${2 ** (n / 2)}` : `${2 ** ((n - 1) / 2) === 1 ? "" : 2 ** ((n - 1) / 2)}√2`; return { enonce: `Calcule |(${z})^{${n}}|. (Réponse exacte, par exemple 4√2.)`, reponse: ans, explication: `|${z}| = ${m}, et |z^{n}| = |z|^{n} : (${m})^{${n}} = ${ans}.` }; } },
        { id: "ft3", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour tout réel θ : |e^{iθ}| = 1.", reponse: true, explication: "|e^{iθ}|^{2} = cos^{2}θ + sin^{2}θ = 1." },
          { enonce: "Un argument du produit zw est arg(z) × arg(w).", reponse: false, explication: "Les arguments s'**additionnent** : arg(zw) ≡ arg z + arg w [2π]." },
          { enonce: "e^{i{{π/2}}} = i.", reponse: true, explication: "cos {{π/2}} + i sin {{π/2}} = 0 + i × 1 = i." },
        ] },
      ],
    },
    {
      id: "euler-moivre",
      titre: "Formules d'Euler et de Moivre",
      cartes: [
        [
          { t: "def", x: "[r]Formules d'Euler[/r] : pour θ réel, [cos]cos θ = {{e^{iθ} + e^{−iθ}/2}}[/cos] et [sin]sin θ = {{e^{iθ} − e^{−iθ}/2i}}[/sin]." },
          { t: "figure", svg: FIG_EULER, legende: "e^{iθ} et e^{−iθ} sont symétriques par rapport à l'axe réel : leur somme est le réel 2cos θ." },
          { t: "def", x: "[r]Formule de Moivre[/r] : pour θ réel et n entier, (cos θ + i sin θ)^{n} = cos(nθ) + i sin(nθ), c'est-à-dire (e^{iθ})^{n} = e^{inθ}." },
          { t: "expl", x: "Usage 1 de Moivre : exprimer cos(nθ) avec cos θ. On développe (cos θ + i sin θ)^{2} = cos^{2}θ − sin^{2}θ + 2i sin θ cos θ, donc cos 2θ = cos^{2}θ − sin^{2}θ et sin 2θ = 2 sin θ cos θ." },
        ],
        [
          { t: "def", x: "[r]Linéarisation[/r] : écrire cos^{n}θ ou sin^{n}θ comme une somme de cos(kθ) et sin(kθ), sans puissances. Méthode : Euler, puis binôme, puis on regroupe e^{ikθ} et e^{−ikθ}." },
          { t: "cases", items: ["[cos]cos^{2}θ[/cos] = {{1 + cos 2θ/2}}", "[sin]sin^{2}θ[/sin] = {{1 − cos 2θ/2}}", "[cos]cos^{3}θ[/cos] = {{cos 3θ + 3cos θ/4}}", "[sin]sin^{3}θ[/sin] = {{3sin θ − sin 3θ/4}}", "cos 3θ = 4cos^{3}θ − 3cos θ", "sin 3θ = 3sin θ − 4sin^{3}θ"] },
          { t: "def", x: "[r]Technique de l'angle moitié[/r] : on factorise par l'exponentielle de la demi-somme. e^{ia} + e^{ib} = e^{i{{a + b/2}}} × 2cos({{a − b/2}})." },
          { t: "expl", x: "Cas utile : 1 + e^{iθ} = e^{i{{θ/2}}}(e^{−i{{θ/2}}} + e^{i{{θ/2}}}) = 2cos({{θ/2}}) e^{i{{θ/2}}}. Le module est donc 2|cos({{θ/2}})|." },
        ],
      ],
      minitest: [
        { id: "em1", type: "completer", niveau: "revision", variants: [
          { enonce: "Moivre : cos 3θ = 4cos^{3}θ − ___", choix: ["3cos θ", "3sin θ", "cos θ", "4cos θ"], correct: 0, explication: "Partie réelle de (cos θ + i sin θ)^{3} : cos^{3}θ − 3cos θ sin^{2}θ = cos^{3}θ − 3cos θ(1 − cos^{2}θ) = 4cos^{3}θ − 3cos θ." },
          { enonce: "Euler : sin θ = (e^{iθ} − e^{−iθ}) divisé par ___", choix: ["2i", "2", "i", "−2"], correct: 0, explication: "e^{iθ} − e^{−iθ} = 2i sin θ : on divise par 2i." },
          { enonce: "Linéarisation : cos^{2}θ = (1 + ___) divisé par 2", choix: ["cos 2θ", "sin 2θ", "cos θ", "2cos θ"], correct: 0, explication: "cos 2θ = 2cos^{2}θ − 1, donc cos^{2}θ = {{1 + cos 2θ/2}}." },
        ] },
        { id: "em2", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque expression à sa forme linéarisée.", paires: [["cos^{2}θ", "(1 + cos 2θ) / 2"], ["sin^{2}θ", "(1 − cos 2θ) / 2"], ["cos^{3}θ", "(cos 3θ + 3cos θ) / 4"]], explication: "Formules obtenues avec Euler puis le binôme." },
          { enonce: "Relie chaque expression à son écriture avec Euler.", paires: [["cos θ", "(e^(iθ) + e^(−iθ)) / 2"], ["sin θ", "(e^(iθ) − e^(−iθ)) / (2i)"], ["cos 2θ", "(e^(2iθ) + e^(−2iθ)) / 2"]], explication: "Formules d'Euler avec θ puis 2θ." },
        ] },
        { id: "em3", type: "calcul", niveau: "revision", gen: () => { const m = pick([0, 2, 3, 4, 6]); const sg = m === 6 ? 1 : pick([1, -1]); const th = piArg(sg * m, 6), half = piArg(sg * m, 12); const ans = ["2", "", "√3", "√2", "1", "", "0"][m]; return { enonce: `Avec 1 + e^{iθ} = 2cos({{θ/2}}) e^{i{{θ/2}}}, calcule |1 + e^{iθ}| pour θ = ${S(th)}. (Réponse exacte, par exemple √3.)`, reponse: ans, explication: `|1 + e^{iθ}| = 2|cos({{θ/2}})| avec {{θ/2}} = ${S(half)} : 2 × |cos(${S(half)})| = ${ans}.` }; } },
      ],
    },
    {
      id: "racines-n",
      titre: "Racines n-ièmes",
      cartes: [
        [
          { t: "def", x: "Pour n ≥ 1, les [r]racines n-ièmes de l'unité[/r] sont les solutions de z^{n} = 1. Il y en a exactement n : [r]ω_{k} = e^{i{{2kπ/n}}}[/r], pour k = 0, 1, …, n − 1. On note 𝕌_{n} leur ensemble." },
          { t: "expl", x: "Ce sont les sommets d'un polygone régulier à n côtés inscrit dans le cercle unité, dont un sommet est 1. Avec ω = e^{i{{2π/n}}}, ce sont 1, ω, ω^{2}, …, ω^{n−1}." },
          { t: "def", x: "Pour n ≥ 2, leur **somme est nulle** : 1 + ω + … + ω^{n−1} = {{1 − ω^{n}|1 − ω}} = 0 (car ω^{n} = 1 et ω ≠ 1)." },
          { t: "cases", items: ["𝕌_{2} = {1 ; −1}", "𝕌_{4} = {1 ; i ; −1 ; −i}", "𝕌_{3} = {1 ; j ; j^{2}} avec j = e^{i{{2π/3}}} = −{{1/2}} + i{{√3/2}}", "1 + j + j^{2} = 0"] },
          { t: "figure", svg: FIG_RACINES, legende: "Les 6 racines sixièmes de l'unité : ω = e^{i{{π/3}}} et ses puissances forment un hexagone régulier." },
        ],
        [
          { t: "def", x: "Racines n-ièmes d'un complexe a = re^{iθ} ≠ 0 : l'équation z^{n} = a a exactement n solutions, [r]z_{k} = ⁿ√r × e^{i({{θ/n}} + {{2kπ/n}})}[/r], k = 0, …, n − 1." },
          { t: "expl", x: "Méthode : on écrit z = ρe^{iφ}. Alors z^{n} = a donne ρ^{n} = r (modules) et nφ ≡ θ [2π] (arguments), donc ρ = ⁿ√r et φ = {{θ/n}} + {{2kπ/n}}." },
          { t: "expl", x: "Autre écriture : si z_{0} est **une** racine n-ième de a, toutes les autres sont z_{0} × ω_{k}." },
          { t: "expl", x: "Exemple : z^{2} = −4 = 4e^{iπ}. ρ = 2 et φ = {{π/2}} ou {{π/2}} + π : z = 2i ou z = −2i." },
        ],
      ],
      minitest: [
        { id: "rn1", type: "calcul", niveau: "revision", gen: () => { const n = pick([3, 4, 6, 8, 12]); const k = R(1, n - 1); const ans = n === 8 ? COS4[k % 8] : COS6[((12 / n) * k) % 12]; return { enonce: `Calcule la partie réelle de ω = e^{i{{2 × ${k}π/${n}}}}, racine ${n}-ième de l'unité. (Réponse exacte, par exemple −√3/2.)`, reponse: ans, explication: `{{2 × ${k}π/${n}}} = ${S(piArg(2 * k, n))} (à 2π près) et cos(${S(piArg(2 * k, n))}) = ${S(ans)}.` }; } },
        { id: "rn2", type: "calcul", niveau: "revision", gen: () => { const n = R(2, 9); return { enonce: `Combien vaut la somme des ${n} racines ${n}-ièmes de l'unité ?`, reponse: "0", explication: `Somme géométrique : 1 + ω + … + ω^{${n - 1}} = {{1 − ω^{${n}}|1 − ω}} = 0 car ω^{${n}} = 1 et ω ≠ 1 (n = ${n} ≥ 2).` }; } },
        { id: "rn3", type: "calcul", niveau: "revision", gen: () => { const n = R(2, 5), m = R(2, 3); const r = m ** n; return { enonce: `Les solutions de z^{${n}} = ${r}e^{i{{π/7}}} ont toutes le même module. Lequel ?`, reponse: `${m}`, explication: `ρ^{${n}} = ${r}, donc ρ = ${m} (racine ${n}-ième de ${r}). Seul l'argument change d'une solution à l'autre.` }; } },
      ],
    },
    {
      id: "second-degre",
      titre: "Racines carrées et équations du second degré",
      cartes: [
        [
          { t: "def", x: "Tout complexe w ≠ 0 a exactement **deux** racines carrées, opposées : δ et −δ (δ^{2} = w)." },
          { t: "expl", x: "Méthode algébrique pour w = a + ib : on cherche δ = x + iy. On écrit trois équations : x^{2} − y^{2} = a (partie réelle), 2xy = b (partie imaginaire), x^{2} + y^{2} = |w| (modules)." },
          { t: "expl", x: "Exemple : w = 3 + 4i, |w| = 5. x^{2} − y^{2} = 3 et x^{2} + y^{2} = 5 donnent x^{2} = 4, y^{2} = 1. Comme 2xy = 4 > 0, x et y ont le même signe : δ = ±(2 + i)." },
          { t: "expl", x: "Interdit : écrire √w pour un complexe w non réel positif. Le symbole √ est réservé aux réels positifs." },
        ],
        [
          { t: "def", x: "Équation [r]az^{2} + bz + c = 0[/r] (a, b, c complexes, a ≠ 0). Discriminant Δ = b^{2} − 4ac. Si δ est une racine carrée de Δ, les solutions sont [r]z = {{−b ± δ/2a}}[/r] (une racine double si Δ = 0)." },
          { t: "cases", items: ["Coefficients réels, Δ > 0 : {{−b ± √Δ/2a}}", "Coefficients réels, Δ = 0 : −{{b/2a}}", "Coefficients réels, Δ < 0 : {{−b ± i√(−Δ)/2a}} (conjuguées)"] },
          { t: "def", x: "[r]Relations coefficients-racines[/r] : z_{1} + z_{2} = −{{b/a}} et z_{1}z_{2} = {{c/a}}." },
          { t: "expl", x: "Exemple : z^{2} − 2z + 5 = 0. Δ = 4 − 20 = −16 = (4i)^{2}. z = {{2 ± 4i/2}} = 1 ± 2i. Vérification : somme 2, produit 1 + 4 = 5." },
        ],
      ],
      minitest: [
        { id: "sd1", type: "qcm", niveau: "revision", gen: () => { const p = R(1, 4) * pick([1, -1]), q = R(1, 5); const b = -2 * p, c = p * p + q * q; return { enonce: `Les solutions de z^{2}${b === 0 ? "" : b < 0 ? ` − ${-b}z` : ` + ${b}z`} + ${c} = 0 sont :`, options: [`${cx(p, q)} et ${cx(p, -q)}`, `${cx(-p, q)} et ${cx(-p, -q)}`, `${cx(p, 2 * q)} et ${cx(p, -2 * q)}`, "aucune solution"], correct: 0, explication: `Δ = ${b * b} − ${4 * c} = ${M(b * b - 4 * c)} = (${2 * q}i)^{2}. z = {{${M(-b)} ± ${2 * q}i/2}} = ${cx(p, 0)} ± ${q === 1 ? "" : q}i.`.replace("{{0 ±", "{{±").replace("= 0 ±", "= ±"), pourquoi: { 1: "Signe : la somme des racines vaut −{{b/a}}.", 2: "N'oublie pas de diviser δ par 2a.", 3: "Dans ℂ, une équation du second degré a toujours des solutions." } }; } },
        { id: "sd2", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 4), b = R(-9, 9), c = R(-9, 9) || 2; const which = pick(["somme", "produit"]); return { enonce: `z_{1} et z_{2} sont les solutions de ${a === 1 ? "" : a}z^{2}${b === 0 ? "" : b < 0 ? ` − ${-b}z` : ` + ${b}z`}${c < 0 ? ` − ${-c}` : ` + ${c}`} = 0. Calcule leur ${which}.`, reponse: which === "somme" ? frac(-b, a) : frac(c, a), explication: which === "somme" ? `z_{1} + z_{2} = −{{b/a}} = ${F(-b, a)}.` : `z_{1}z_{2} = {{c/a}} = ${F(c, a)}.` }; } },
        { id: "sd3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Les racines carrées de 3 + 4i sont :", options: ["2 + i et −2 − i", "2 − i et −2 + i", "√3 + 2i et −√3 − 2i", "1 + 2i et −1 − 2i"], correct: 0, explication: "(2 + i)^{2} = 4 + 4i − 1 = 3 + 4i.", pourquoi: { 1: "(2 − i)^{2} = 3 − 4i : signe de la partie imaginaire.", 3: "(1 + 2i)^{2} = −3 + 4i." } },
          { enonce: "Les racines carrées de −5 + 12i sont :", options: ["2 + 3i et −2 − 3i", "3 + 2i et −3 − 2i", "2 − 3i et −2 + 3i", "√5 + 2i√3 et son opposé"], correct: 0, explication: "x^{2} − y^{2} = −5, x^{2} + y^{2} = 13 : x^{2} = 4, y^{2} = 9, et 2xy = 12 > 0 : δ = ±(2 + 3i).", pourquoi: { 1: "(3 + 2i)^{2} = 5 + 12i.", 2: "(2 − 3i)^{2} = −5 − 12i." } },
        ] },
      ],
    },
    {
      id: "geometrie",
      titre: "Interprétation géométrique",
      cartes: [
        [
          { t: "def", x: "Si A et B ont pour affixes a et b, le vecteur AB⃗ a pour affixe [r]b − a[/r] et la distance vaut [r]AB = |b − a|[/r]." },
          { t: "def", x: "Pour A, B, C distincts : une mesure de l'angle orienté (AB⃗, AC⃗) est [r]arg({{c − a|b − a}})[/r]." },
          { t: "cases", items: ["A, B, C alignés ⇔ {{c − a|b − a}} réel", "(AB) ⊥ (AC) ⇔ {{c − a|b − a}} imaginaire pur", "milieu de [AB] : {{a + b/2}}", "|z − a| = R : cercle de centre A, de rayon R"] },
          { t: "figure", svg: FIG_ANGLE, legende: "θ est l'angle orienté (AB⃗, AC⃗), mesuré par l'argument de {{c − a|b − a}}." },
        ],
        [
          { t: "def", x: "Transformations du plan, écrites z ↦ z' :" },
          { t: "cases", items: ["z' = z + b : translation de vecteur d'affixe b", "z' = kz (k réel non nul) : homothétie de centre O, de rapport k", "z' = e^{iθ}z : rotation de centre O, d'angle θ", "z' = z̄ : symétrie par rapport à l'axe réel", "z' − ω = e^{iθ}(z − ω) : rotation de centre Ω(ω), d'angle θ"] },
          { t: "def", x: "Plus généralement, [r]z ↦ az + b[/r] (a ≠ 0, a = ke^{iθ} avec k > 0) est une **similitude directe** : composée d'une rotation d'angle θ, d'une homothétie de rapport k et d'une translation. Elle multiplie les distances par |a| = k." },
          { t: "expl", x: "Multiplier par i, c'est tourner d'un quart de tour (+{{π/2}}). Exemple : l'image de 2 + i par la rotation de centre O d'angle {{π/2}} est i(2 + i) = −1 + 2i." },
        ],
      ],
      minitest: [
        { id: "ge1", type: "calcul", niveau: "revision", gen: () => { const [dx, dy, m] = pick([[3, 4, "5"], [5, 12, "13"], [6, 8, "10"], [1, 1, "√2"], [2, 1, "√5"]]); const ax = R(-4, 4), ay = R(-4, 4); const sx = pick([1, -1]), sy = pick([1, -1]); return { enonce: `A a pour affixe ${cx(ax, ay)} et B a pour affixe ${cx(ax + sx * dx, ay + sy * dy)}. Calcule AB.`, reponse: m, explication: `b − a = ${cx(sx * dx, sy * dy)}, donc AB = |b − a| = √(${dx * dx} + ${dy * dy}) = ${m}.` }; } },
        { id: "ge2", type: "qcm", niveau: "revision", gen: () => { const k = pick([2, 3, -2, -1]); const t = pick([["i", "rectangle en A"], ["2", "alignés"]]); return { enonce: `A, B, C ont pour affixes a, b, c avec {{c − a|b − a}} = ${t[0] === "i" ? (k === -1 ? "−i" : `${M(k)}i`) : M(k)}. Que dire de A, B, C ?`, options: ["ABC est rectangle en A", "A, B, C sont alignés", "ABC est équilatéral", "ABC est rectangle en B"], correct: t[0] === "i" ? 0 : 1, explication: t[0] === "i" ? "Le quotient est imaginaire pur : (AB) ⊥ (AC), le triangle est rectangle en A." : "Le quotient est réel : AB⃗ et AC⃗ sont colinéaires, les points sont alignés.", pourquoi: { 2: "Équilatéral demanderait un quotient e^{±i{{π/3}}}.", 3: "L'angle étudié est celui au sommet A." } }; } },
        { id: "ge3", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque écriture complexe à la transformation.", paires: [["z' = z + 2 − i", "translation"], ["z' = iz", "rotation de centre O, d'angle π/2"], ["z' = 3z", "homothétie de centre O, de rapport 3"], ["z' = conjugué de z", "symétrie d'axe (Ox)"]], explication: "Ajouter = translater ; multiplier par e^{iθ} = tourner ; multiplier par un réel = homothétie ; conjuguer = symétrie axiale." },
          { enonce: "Relie chaque écriture complexe à la transformation.", paires: [["z' = −z", "symétrie centrale de centre O"], ["z' = e^{i{{π/3}}}z", "rotation de centre O, d'angle π/3"], ["z' = z + 4", "translation de vecteur 4u⃗"], ["z' = −i z", "rotation de centre O, d'angle −π/2"]], explication: "−1 = e^{iπ} : demi-tour ; −i = e^{−i{{π/2}}}." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Équation à coefficients complexes",
      enonce: [{ t: "texte", x: "Résous dans ℂ : z^{2} − 3z + 3 − i = 0." }],
      corrige: [
        { t: "expl", x: "1) Δ = (−3)^{2} − 4(3 − i) = 9 − 12 + 4i = −3 + 4i." },
        { t: "expl", x: "2) Racine carrée de Δ : δ = x + iy avec x^{2} − y^{2} = −3, x^{2} + y^{2} = |Δ| = 5, 2xy = 4. Donc x^{2} = 1, y^{2} = 4, x et y de même signe : δ = 1 + 2i." },
        { t: "expl", x: "3) z = {{3 ± (1 + 2i)|2}} : z_{1} = {{4 + 2i/2}} = 2 + i et z_{2} = {{2 − 2i/2}} = 1 − i." },
        { t: "formule", x: "S = {2 + i ; 1 − i}" },
        { t: "texte", x: "Vérification : z_{1} + z_{2} = 3 = −{{b/a}} et z_{1}z_{2} = (2 + i)(1 − i) = 2 − 2i + i + 1 = 3 − i = {{c/a}}." },
      ],
    },
    {
      titre: "Exercice 2 — Moivre et linéarisation",
      enonce: [{ t: "texte", x: "1) Avec la formule de Moivre, exprime cos 3θ en fonction de cos θ.\n2) Avec les formules d'Euler, linéarise cos^{3}θ.\n3) En déduire ∫ de 0 à {{π/2}} de cos^{3}θ dθ." }],
      corrige: [
        { t: "expl", x: "1) (cos θ + i sin θ)^{3} = cos^{3}θ + 3i cos^{2}θ sin θ − 3cos θ sin^{2}θ − i sin^{3}θ. Partie réelle : cos 3θ = cos^{3}θ − 3cos θ sin^{2}θ = cos^{3}θ − 3cos θ(1 − cos^{2}θ)." },
        { t: "formule", x: "cos 3θ = 4cos^{3}θ − 3cos θ" },
        { t: "expl", x: "2) cos^{3}θ = ({{e^{iθ} + e^{−iθ}/2}})^{3} = {{1/8}}(e^{3iθ} + 3e^{iθ} + 3e^{−iθ} + e^{−3iθ}) = {{1/8}}(2cos 3θ + 6cos θ)." },
        { t: "formule", x: "cos^{3}θ = {{cos 3θ + 3cos θ/4}}" },
        { t: "expl", x: "3) Une primitive est {{1/4}}({{sin 3θ/3}} + 3sin θ). Entre 0 et {{π/2}} : {{1/4}}({{−1/3}} + 3) = {{1/4}} × {{8/3}} = {{2/3}}." },
        { t: "texte", x: "Vérification : la formule du 1) avec θ = 0 donne 1 = 4 − 3 ; l'intégrale {{2/3}} ≈ 0,667 a été confirmée numériquement." },
      ],
    },
    {
      titre: "Exercice 3 — Racines cubiques de 8i",
      enonce: [{ t: "texte", x: "Résous z^{3} = 8i. Donne les solutions sous forme exponentielle puis algébrique, et place-les dans le plan." }],
      corrige: [
        { t: "expl", x: "1) 8i = 8e^{i{{π/2}}}. On pose z = ρe^{iφ} : ρ^{3} = 8 et 3φ ≡ {{π/2}} [2π]." },
        { t: "expl", x: "2) ρ = 2 et φ = {{π/6}} + {{2kπ/3}}, k ∈ {0, 1, 2}, soit φ = {{π/6}}, {{5π/6}}, {{3π/2}}." },
        { t: "cases", items: ["2e^{i{{π/6}}} = √3 + i", "2e^{i{{5π/6}}} = −√3 + i", "2e^{i{{3π/2}}} = −2i"] },
        { t: "figure", svg: FIG_Z3, legende: "Les trois solutions sont sur le cercle de rayon 2 et forment un triangle équilatéral." },
        { t: "texte", x: "Vérification : (−2i)^{3} = −8i^{3} = −8 × (−i) = 8i. La somme des trois solutions est nulle (√3 − √3 + i + i − 2i = 0), comme pour les racines de l'unité." },
      ],
    },
    {
      titre: "Exercice 4 — Un triangle avec les complexes",
      enonce: [{ t: "texte", x: "On donne A(1 + i), B(3 + 2i) et C(3i). Calcule {{c − a|b − a}} et en déduire la nature du triangle ABC. Calcule son aire." }],
      corrige: [
        { t: "expl", x: "1) b − a = 2 + i et c − a = −1 + 2i." },
        { t: "expl", x: "2) {{−1 + 2i|2 + i}} = {{(−1 + 2i)(2 − i)|(2 + i)(2 − i)}} = {{−2 + i + 4i + 2|5}} = {{5i/5}} = i." },
        { t: "expl", x: "3) |i| = 1, donc AC = AB ; arg(i) = {{π/2}}, donc (AB⃗, AC⃗) = {{π/2}}. ABC est **rectangle isocèle en A** (C est l'image de B par la rotation de centre A d'angle {{π/2}})." },
        { t: "figure", svg: FIG_TRI, legende: "Le triangle ABC, rectangle isocèle en A." },
        { t: "expl", x: "4) AB = |2 + i| = √5, donc l'aire vaut {{AB × AC/2}} = {{5/2}}." },
        { t: "texte", x: "Vérification : a + i(b − a) = 1 + i + i(2 + i) = 1 + i + 2i − 1 = 3i = c." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "calcul", niveau: "comprehension", gen: () => { const L = [["3 + 4i", 5], ["5 − 12i", 13], ["6 + 8i", 10], ["−4 + 3i", 5], ["2i", 2], ["1 + i√3", 2]]; let i, j; do { i = R(0, L.length - 1); j = R(0, L.length - 1); } while (i === j); const n = R(2, 3); return { enonce: `Calcule |{{(${L[i][0]})^{${n}}|${L[j][0]}}}|.`, reponse: frac(L[i][1] ** n, L[j][1]), explication: `Le module d'un quotient est le quotient des modules, et |z^{n}| = |z|^{n} : {{${L[i][1]}^{${n}}|${L[j][1]}}} = ${F(L[i][1] ** n, L[j][1])}. Inutile de développer.` }; } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const B = [["1 + i", 1, 4], ["1 − i", -1, 4], ["1 + i√3", 1, 3], ["√3 + i", 1, 6], ["−1 + i", 3, 4], ["√3 − i", -1, 6]]; const [z, num, den] = pick(B); const n = R(3, 13); const ans = piArg(n * num, den); const raw = n * num; return { enonce: `Donne l'argument principal (dans ]−π ; π]) de (${z})^{${n}}.`, reponse: ans, explication: `arg(${z}) ≡ ${S(piArg(num, den))}, donc arg(z^{${n}}) ≡ ${n} × ${S(piArg(num, den))} = ${raw < 0 ? "−" : ""}{{${Math.abs(raw)}π/${den}}} [2π]. On ajoute ou retire des multiples de 2π pour arriver dans ]−π ; π] : ${S(ans)}.` }; } },
    { id: "f3", type: "qcm", niveau: "comprehension", gen: () => { const s = pick([1, -1]); const n = R(3, 21); const k = (((s * n) % 8) + 8) % 8; const cat = k === 0 ? 0 : k === 4 ? 1 : k % 2 === 0 ? 2 : 3; return { enonce: `Le nombre (1 ${s > 0 ? "+" : "−"} i)^{${n}} est :`, options: ["un réel strictement positif", "un réel strictement négatif", "un imaginaire pur non nul", "ni réel ni imaginaire pur"], correct: cat, explication: `1 ${s > 0 ? "+" : "−"} i = √2 e^{${s > 0 ? "" : "−"}i{{π/4}}}, donc z^{${n}} = (√2)^{${n}} e^{i{{${M(s * n)}π/4}}}. Or ${M(s * n)} ≡ ${k} modulo 8 : l'argument est ${S(piArg(k, 4))} à 2π près.`, pourquoi: Object.fromEntries(Object.entries({ 0: "Il faudrait un argument multiple de 2π.", 1: "Il faudrait un argument égal à π modulo 2π.", 2: "Il faudrait un argument égal à ±{{π/2}} modulo 2π.", 3: "L'argument est un multiple de {{π/2}} : le nombre est réel ou imaginaire pur." }).filter(([k]) => +k !== cat)) }; } },
    { id: "f4", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles affirmations sont vraies pour tous complexes z et w non nuls ?", options: ["|zw| = |z| × |w|", "arg(z + w) ≡ arg z + arg w [2π]", "arg({{z/w}}) ≡ arg z − arg w [2π]", "|z − w| ≥ ||z| − |w||"], correct: [0, 2, 3], explication: "Le module est multiplicatif ; les arguments s'additionnent pour un **produit**, pas pour une somme ; la dernière est l'inégalité triangulaire « à l'envers ».", pourquoi: { 1: "Contre-exemple : z = 1, w = i : arg(1 + i) = {{π/4}} alors que 0 + {{π/2}} = {{π/2}}." } },
      { enonce: "Soit z = a + ib, avec a, b réels. Quelles affirmations sont vraies ?", options: ["|Re(z)| ≤ |z|", "z^{2} = |z|^{2}", "si |z| = 1, alors {{1/z}} = z̄", "z^{2} est réel si et seulement si z est réel"], correct: [0, 2], explication: "|a| ≤ √(a^{2} + b^{2}) ; z z̄ = |z|^{2} = 1 donne {{1/z}} = z̄. z^{2} = |z|^{2} seulement si z est réel ; z = i donne z^{2} = −1 réel.", pourquoi: { 1: "C'est z z̄ qui vaut |z|^{2}. Exemple : i^{2} = −1 alors que |i|^{2} = 1.", 3: "z = i n'est pas réel mais z^{2} = −1 l'est : z^{2} est réel si z est réel **ou** imaginaire pur." } },
    ] },
    { id: "f5", type: "calcul", niveau: "comprehension", gen: () => { const n = R(2, 11); return { enonce: `Calcule le **produit** des ${n} racines ${n}-ièmes de l'unité.`, reponse: n % 2 === 0 ? "−1" : "1", explication: `Le produit vaut e^{i{{2π(0 + 1 + … + ${n - 1})|${n}}}} = e^{i{{2π|${n}}} × {{${n - 1} × ${n}/2}}} = e^{i(${n - 1})π} = (−1)^{${n - 1}} = ${n % 2 === 0 ? "−1" : "1"}.` }; } },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { let a, b, c, d; do { a = R(-3, 3); b = R(-3, 3); c = R(-3, 3); d = R(-3, 3); } while ((b === 0 && d === 0) || (a === c && b === d)); const Sr = a + c, Si = b + d, Pr = a * c - b * d, Pi = a * d + b * c; const sTerm = Sr === 0 && Si === 0 ? "" : ` − ${par(Sr, Si)}z`; const pTerm = Pr === 0 && Pi === 0 ? "" : ` + ${par(Pr, Pi)}`; return { enonce: `z_{1} et z_{2} sont les solutions de z^{2}${sTerm}${pTerm} = 0. Calcule |z_{1}|^{2} + |z_{2}|^{2}.`, reponse: `${a * a + b * b + c * c + d * d}`, explication: `Les solutions sont ${cx(a, b)} et ${cx(c, d)} (vérification : somme ${cx(Sr, Si)}, produit ${cx(Pr, Pi)}). Donc |z_{1}|^{2} + |z_{2}|^{2} = ${a * a + b * b} + ${c * c + d * d} = ${a * a + b * b + c * c + d * d}. Piège : ce n'est pas |z_{1}^{2} + z_{2}^{2}|.` }; } },
    { id: "f7", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Pour tout complexe z, z^{2} ≥ 0.", reponse: false, explication: "Il n'y a pas d'ordre sur ℂ compatible avec les opérations, et i^{2} = −1 < 0 : l'inégalité n'a pas de sens pour z non réel." },
      { enonce: "Pour z complexe : e^{z} = 1 si et seulement si z ∈ 2iπℤ.", reponse: true, explication: "e^{x + iy} = 1 impose e^{x} = 1 (module) donc x = 0, puis e^{iy} = 1 donc y ∈ 2πℤ." },
      { enonce: "L'équation z^{4} = −16 a exactement 4 solutions dans ℂ.", reponse: true, explication: "−16 ≠ 0 a exactement 4 racines quatrièmes : 2e^{i({{π/4}} + {{kπ/2}})}, k = 0, 1, 2, 3." },
      { enonce: "Si z = re^{iθ} avec r < 0, alors |z| = r.", reponse: false, explication: "Un module est positif : z = re^{iθ} = |r|e^{i(θ + π)}, donc |z| = −r. Dans la forme exponentielle, on impose r > 0." },
    ] },
    { id: "f8", type: "calcul", niveau: "comprehension", gen: () => { const ax = R(-3, 3), ay = R(-3, 3), bx = R(-3, 3), by = R(-3, 3); const ux = bx - ax, uy = by - ay; const s = pick([1, -1]); const cxr = ax - s * uy, cyi = ay + s * ux; const part = pick(["réelle", "imaginaire"]); if (ux === 0 && uy === 0) return { enonce: `A a pour affixe ${cx(ax, ay)}. Quelle est la partie ${part} de l'image de A par la rotation de centre A d'angle {{π/2}} ?`, reponse: M(part === "réelle" ? ax : ay), explication: "Le centre d'une rotation est fixe : l'image de A est A." }; return { enonce: `A a pour affixe ${cx(ax, ay)} et B pour affixe ${cx(bx, by)}. C est l'image de B par la rotation de centre A d'angle ${s > 0 ? "" : "−"}{{π/2}}. Donne la partie ${part} de c.`, reponse: M(part === "réelle" ? cxr : cyi), explication: `c − a = ${s > 0 ? "i" : "−i"}(b − a) = ${s > 0 ? "i" : "−i"}${par(ux, uy)} = ${cx(-s * uy, s * ux)}, donc c = ${cx(cxr, cyi)}.` }; } },
  ],
  verifications: [
    "Formes exponentielles, arguments, racines carrées, linéarisations (cos^{2}, sin^{2}, cos^{3}, sin^{3}), formules de Moivre et de l'angle moitié vérifiées numériquement par script (Python, module cmath).",
    "Corrigés des 4 exercices vérifiés par script : solutions de l'équation, intégrale {{2/3}}, cubes des trois racines égaux à 8i, quotient égal à i.",
    "Chaque générateur tiré des centaines de fois et comparé à un calcul indépendant en nombres complexes flottants (module, argument principal, produit des racines, |z_{1}|^{2} + |z_{2}|^{2}, rotation).",
    "Le bloc Python a été exécuté (sortie √2, {{π/4}}, 16).",
  ],
  imprecisions: [
    "Le programme MPSI 2021 place la trigonométrie et les complexes dans un même chapitre ; ici la trigonométrie réelle est supposée vue (étape 1). Les similitudes directes z ↦ az + b sont présentées comme interprétation géométrique, sans étude détaillée.",
  ],
};
