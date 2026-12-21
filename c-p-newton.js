// CPGE — Étape 3 (Physique-chimie, MPSI et PTSI) : Lois de Newton.
// Contenu rédigé par Claude à partir du programme officiel 2021 (mécanique : lois de Newton). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
// Nombre -> texte français (virgule décimale), sans bruit d'arrondi des flottants.
const num = (x) => String(+x.toPrecision(12)).replace(".", ",").replace("-", "−");
const rep = (x) => String(+x.toPrecision(12)).replace(".", ",");
const G0 = 9.8;

// ---------- Schémas (fond noir : traits blancs et couleurs de la charte) ----------
const COL = { w: "#fff", b: "#4ea4ff", o: "#ffa53a", g: "#35d07f", r: "#ff5a5a", v: "#c792ff" };
const DEFS = `<defs>${Object.entries(COL).map(([k, c]) => `<marker id="fl-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join("")}</defs>`;
const SVG = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="13">${DEFS}${body}</svg>`;
const Ln = (x1, y1, x2, y2, c = "w", w = 1.5, ex = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COL[c]}" stroke-width="${w}" ${ex}/>`;
const Ar = (x1, y1, x2, y2, c = "w", w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COL[c]}" stroke-width="${w}" marker-end="url(#fl-${c})"/>`;
const Tx = (x, y, s, c = "w", a = "start", fs = 13) => `<text x="${x}" y="${y}" fill="${COL[c]}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const poly = (pts, c = "w", w = 2, ex = "") => `<polyline points="${pts.map((p) => p.map((u) => +u.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${COL[c]}" stroke-width="${w}" ${ex}/>`;

// Forces sur un plan incliné (poids, réaction normale, frottement).
const FIG_PLAN = (() => {
  const a = (30 * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  const x0 = 20, y0 = 190, len = 290;
  const xt = x0 + len * ca, yt = y0 - len * sa;
  // bloc au milieu de la pente
  const s = 150, cx = x0 + s * ca, cy = y0 - s * sa;
  const nx = -sa, ny = -ca; // normale sortante (vers le haut-gauche)
  const tx = ca, ty = -sa; // direction qui monte la pente
  const h = 34, wb = 46;
  const p = (u, v) => [cx + u * tx + v * nx, cy + u * ty + v * ny];
  const corners = [p(-wb / 2, 0), p(wb / 2, 0), p(wb / 2, h), p(-wb / 2, h)];
  const [gx, gy] = p(0, h / 2);
  return SVG(330, 210,
    `<polygon points="${x0},${y0} ${xt.toFixed(1)},${yt.toFixed(1)} ${xt.toFixed(1)},${y0}" fill="none" stroke="#fff" stroke-width="1.5"/>` +
    `<polygon points="${corners.map((q) => q.map((u) => u.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="#fff" stroke-width="1.5"/>` +
    Ar(gx, gy, gx, gy + 70, "o") + Tx(gx + 6, gy + 66, "P⃗ = mg⃗", "o") +
    Ar(gx, gy, gx + 62 * nx, gy + 62 * ny, "b") + Tx(gx + 62 * nx - 10, gy + 62 * ny - 6, "N⃗", "b", "end") +
    Ar(gx, gy, gx + 60 * tx, gy + 60 * ty, "r") + Tx(gx + 60 * tx + 4, gy + 60 * ty - 4, "T⃗ (frottement)", "r") +
    `<path d="M ${x0 + 50} ${y0} A 50 50 0 0 0 ${(x0 + 50 * ca).toFixed(1)} ${(y0 - 50 * sa).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1.2"/>` + Tx(x0 + 56, y0 - 8, "α") +
    Tx(200, 205, "le bloc glisse vers le bas", "w", "middle", 12));
})();

// Pendule simple et base polaire.
const FIG_PENDULE = (() => {
  const ox = 160, oy = 25, Lp = 140, th = (28 * Math.PI) / 180;
  const mx = ox + Lp * Math.sin(th), my = oy + Lp * Math.cos(th);
  const ur = [Math.sin(th), Math.cos(th)], ut = [Math.cos(th), -Math.sin(th)];
  return SVG(320, 235,
    Ln(110, oy, 210, oy, "w", 2) + Ln(ox, oy, ox, oy + 175, "w", 1, `stroke-dasharray="4 4"`) +
    Ln(ox, oy, mx, my, "w", 1.5) + `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="8" fill="none" stroke="#fff" stroke-width="2"/>` +
    `<path d="M ${ox} ${oy + 45} A 45 45 0 0 0 ${(ox + 45 * Math.sin(th)).toFixed(1)} ${(oy + 45 * Math.cos(th)).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1.2"/>` +
    Tx(ox + 6, oy + 63, "θ") + Tx(ox - 6, oy - 6, "O", "w", "end") + Tx(ox + 40, oy + 105, "L", "w", "end") +
    Ar(mx, my, mx + 45 * ur[0], my + 45 * ur[1], "v") + Tx(mx + 45 * ur[0] + 6, my + 45 * ur[1] + 8, "u⃗ᵣ", "v") +
    Ar(mx, my, mx + 45 * ut[0], my + 45 * ut[1], "v") + Tx(mx + 45 * ut[0] + 6, my + 45 * ut[1], "u⃗θ", "v") +
    Ar(mx, my, mx, my + 62, "o") + Tx(mx - 6, my + 60, "P⃗", "o", "end") +
    Ar(mx, my, mx - 50 * ur[0], my - 50 * ur[1], "b") + Tx(mx - 50 * ur[0] - 8, my - 50 * ur[1] + 4, "T⃗", "b", "end"));
})();

// Trajectoire parabolique d'un projectile (v0 = 14 m/s, α = 45°, g = 9,8).
const FIG_PARABOLE = (() => {
  const sx = 13, sz = 26, X0 = 30, Z0 = 175; // 1 m = 13 px en x, 26 px en z
  const pts = []; for (let i = 0; i <= 40; i++) { const x = (20 * i) / 40; pts.push([X0 + sx * x, Z0 - sz * (x - (G0 * x * x) / (2 * 14 * 14 * 0.5))]); }
  return SVG(330, 200,
    Ar(X0 - 10, Z0, X0 + 285, Z0, "w", 1.5) + Tx(X0 + 285, Z0 + 16, "x", "w", "end") +
    Ar(X0, Z0 + 10, X0, 20, "w", 1.5) + Tx(X0 - 6, 28, "z", "w", "end") +
    poly(pts, "g") + Ar(X0, Z0, X0 + 50, Z0 - 50, "b") + Tx(X0 + 52, Z0 - 50, "v⃗₀", "b") +
    Tx(X0 + 22, Z0 - 6, "α", "w") +
    Ln(X0 + 130, Z0, X0 + 130, Z0 - 130, "o", 1.2, `stroke-dasharray="4 3"`) + Tx(X0 + 136, Z0 - 70, "flèche h", "o") +
    Tx(X0 + 260, Z0 + 16, "portée d", "o", "end") + Tx(X0 - 4, Z0 + 16, "O", "w", "end"));
})();

// Vitesse d'une chute avec frottement linéaire : v(t) = v_lim(1 − e^{−t/τ}).
const FIG_VLIM = (() => {
  const X0 = 40, Z0 = 160, W = 270, H = 120; // t de 0 à 5τ
  const pts = []; for (let i = 0; i <= 60; i++) { const t = (5 * i) / 60; pts.push([X0 + (W * t) / 5, Z0 - H * (1 - Math.exp(-t))]); }
  return SVG(330, 190,
    Ar(X0, Z0, X0 + W + 15, Z0, "w", 1.5) + Tx(X0 + W + 12, Z0 + 16, "t", "w", "end") +
    Ar(X0, Z0, X0, 22, "w", 1.5) + Tx(X0 - 6, 30, "v", "w", "end") +
    Ln(X0, Z0 - H, X0 + W, Z0 - H, "r", 1.2, `stroke-dasharray="5 4"`) + Tx(X0 - 4, Z0 - H + 4, "vₗᵢₘ", "r", "end") +
    Ln(X0, Z0, X0 + W / 5, Z0 - H, "b", 1.2, `stroke-dasharray="3 3"`) +
    Ln(X0 + W / 5, Z0, X0 + W / 5, Z0 - H, "w", 1, `stroke-dasharray="2 3"`) + Tx(X0 + W / 5, Z0 + 16, "τ", "b", "middle") +
    Tx(X0 + (3 * W) / 5, Z0 + 16, "3τ", "w", "middle") + Ln(X0 + (3 * W) / 5, Z0, X0 + (3 * W) / 5, Z0 - 0.95 * H, "w", 1, `stroke-dasharray="2 3"`) +
    poly(pts, "g") + Tx(X0 + 150, Z0 - 60, "95 % de vₗᵢₘ à 3τ", "w", "start", 12));
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "résultat à retenir" }, { c: "v", x: "unités et ordres de grandeur" }];

export default {
  id: "p-newton",
  module: "cpge",
  matiere: "Physique-chimie",
  titre: "Lois de Newton (dynamique du point)",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 3,
  prerequis: ["Cinématique du point (étape 2)", "Équations différentielles linéaires d'ordre 1 et 2 (étape 3)", "Niveau bac : vecteurs, dérivées, deuxième loi de Newton"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "La cinématique décrit un mouvement ; la **dynamique** l'explique. Les trois lois de Newton relient les forces subies par un objet à la façon dont sa vitesse change." },
    { t: "intro", x: "Avec une seule méthode (système, référentiel, bilan des forces, deuxième loi, projection), on traite la chute d'une balle, une bille freinée par l'huile, une caisse sur une pente ou un pendule. Cette méthode sert ensuite dans toute la physique de prépa." },
    { t: "liste", items: ["Choisir un référentiel galiléen et énoncer le principe d'inertie", "Connaître les forces usuelles et la loi des actions réciproques", "Appliquer la deuxième loi de Newton avec méthode", "Résoudre la chute libre (tir parabolique)", "Traiter une chute avec frottement fluide (vitesse limite)", "Étudier un solide sur un plan incliné, avec ou sans frottement", "Mettre en équation le pendule simple"] },
  ],
  notions: [
    {
      id: "referentiel",
      titre: "Référentiels galiléens et principe d'inertie",
      cartes: [
        [
          { t: "def", x: "Un [r]référentiel[/r] est un objet de référence (supposé indéformable) muni d'un repère d'espace et d'une horloge. Un mouvement n'a de sens que par rapport à un référentiel." },
          { t: "def", x: "La [r]quantité de mouvement[/r] d'un point de masse m et de vitesse v⃗ est p⃗ = m v⃗ (en kg·m·s^{−1}). Pour un système de masse m dont le centre de masse G a la vitesse v⃗_{G} : p⃗ = m v⃗_{G}." },
          { t: "def", x: "[r]Première loi (principe d'inertie)[/r] : il existe des référentiels, dits **galiléens**, dans lesquels un point isolé (aucune force) ou pseudo-isolé (forces qui se compensent) est soit immobile, soit en mouvement rectiligne uniforme." },
          { t: "expl", x: "Tout référentiel en **translation rectiligne uniforme** par rapport à un référentiel galiléen est lui aussi galiléen. Un référentiel qui tourne ou qui accélère ne l'est pas." },
        ],
        [
          { t: "titre", x: "Les trois référentiels usuels" },
          { t: "cases", items: ["Héliocentrique (centre du Soleil, axes vers des étoiles lointaines) : galiléen avec une très bonne précision", "Géocentrique (centre de la Terre, axes parallèles à ceux de l'héliocentrique) : galiléen pour une durée courte devant 1 an", "Terrestre (lié au sol) : galiléen pour une expérience courte devant 1 jour (la Terre tourne sur elle-même)"] },
          { t: "expl", x: "En pratique, pour une balle, une voiture ou un pendule au laboratoire, on prend le référentiel terrestre et on le **suppose galiléen**. Il faut toujours l'écrire dans une copie." },
          { t: "formule", x: "Exemple : un coureur de 70 kg à 5 m·s^{−1} a une quantité de mouvement p = 70 × 5 = 350 kg·m·s^{−1}." },
        ],
      ],
      minitest: [
        { id: "ref1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Pour étudier la révolution de la Terre autour du Soleil, quel référentiel choisir ?", options: ["Héliocentrique", "Géocentrique", "Terrestre", "Celui de la Lune"], correct: 0, explication: "On étudie le mouvement de la Terre : il faut un référentiel extérieur à la Terre, galiléen sur une durée d'un an : l'héliocentrique.", pourquoi: { 1: "Dans le référentiel géocentrique, le centre de la Terre est immobile : on ne voit pas sa révolution.", 2: "Le référentiel terrestre est lié à la Terre : elle y est immobile." } },
          { enonce: "Que dit le principe d'inertie ?", options: ["Dans un référentiel galiléen, un point pseudo-isolé est immobile ou en mouvement rectiligne uniforme", "Si un objet bouge, une force le pousse dans le sens du mouvement", "Tout objet finit par s'arrêter quand aucune force n'agit", "Un point isolé est toujours immobile"], correct: 0, explication: "Sans force (ou avec des forces qui se compensent), la vitesse reste constante en direction et en norme ; elle peut être nulle.", pourquoi: { 1: "C'est l'idée d'Aristote, fausse : un mouvement rectiligne uniforme ne demande aucune force résultante.", 2: "Un objet s'arrête à cause des frottements, qui sont des forces.", 3: "Il peut aussi avoir un mouvement rectiligne uniforme." } },
        ] },
        { id: "ref2", type: "vf", niveau: "revision", variants: [
          { enonce: "Un référentiel en translation rectiligne uniforme par rapport à un référentiel galiléen est galiléen.", reponse: true, explication: "C'est une propriété du cours : les vitesses diffèrent d'un vecteur constant, donc les accélérations sont les mêmes." },
          { enonce: "Le référentiel d'un manège qui tourne à vitesse constante est galiléen.", reponse: false, explication: "Un référentiel en rotation n'est pas galiléen : un objet posé sans frottement y semble « poussé » vers l'extérieur sans force réelle." },
          { enonce: "Le référentiel terrestre peut être considéré comme galiléen pour une expérience qui dure quelques secondes.", reponse: true, explication: "La rotation de la Terre (un tour par jour) a un effet négligeable sur une durée courte devant 1 jour." },
        ] },
        { id: "ref3", type: "calcul", niveau: "revision", gen: () => { const m = R(40, 110), v = R(2, 9); return { enonce: `Un cycliste et son vélo (masse totale ${m} kg) roulent à ${v} m·s^{−1}. Calcule la norme de leur quantité de mouvement (en kg·m·s^{−1}).`, reponse: `${m * v}`, unite: "kg·m·s⁻¹", explication: `p = m v = ${m} × ${v} = ${m * v} kg·m·s^{−1}.` }; } },
      ],
    },
    {
      id: "forces",
      titre: "Forces usuelles et troisième loi",
      cartes: [
        [
          { t: "def", x: "Une [r]force[/r] modélise une action mécanique : c'est un vecteur (direction, sens, norme en newtons N) appliqué en un point." },
          { t: "cases", items: ["Poids : P⃗ = m g⃗, vertical vers le bas, g ≈ 9,8 m·s^{−2} sur Terre", "Gravitation : F = G {{m_{1} m_{2}|r^{2}}}, attractive, avec G = 6,67 × 10^{−11} N·m^{2}·kg^{−2}", "Tension d'un fil tendu : le long du fil, dirigée du point vers le fil", "Réaction d'un support : R⃗ = N⃗ + T⃗ (N⃗ normale au support, T⃗ frottement tangent)", "Frottement fluide linéaire (faibles vitesses) : f⃗ = −α v⃗", "Frottement fluide quadratique (grandes vitesses) : f⃗ = −β ‖v⃗‖ v⃗"] },
          { t: "expl", x: "Un frottement fluide est toujours **opposé à la vitesse**. α s'exprime en kg·s^{−1} et β en kg·m^{−1}. Sans frottement, la réaction d'un support est perpendiculaire au support (T⃗ = 0⃗)." },
        ],
        [
          { t: "def", x: "[r]Troisième loi (actions réciproques)[/r] : si A exerce sur B la force F⃗_{A→B}, alors B exerce sur A la force F⃗_{B→A} = −F⃗_{A→B}, de même droite d'action." },
          { t: "expl", x: "Les deux forces ont **la même norme**, même si les objets ont des masses très différentes. Elles s'appliquent à deux objets différents : elles ne se compensent jamais dans le bilan d'un seul système." },
          { t: "formule", x: "Exemple : une pomme de 0,1 kg subit un poids de 0,1 × 9,8 = 0,98 N. Elle attire la Terre avec une force de 0,98 N aussi." },
        ],
      ],
      minitest: [
        { id: "fo1", type: "calcul", niveau: "revision", gen: () => { const m = R(2, 60) / 10; return { enonce: `Calcule le poids (en N) d'un objet de masse ${num(m)} kg, avec g = 9,8 m·s^{−2}.`, reponse: rep(m * G0), unite: "N", explication: `P = m g = ${num(m)} × 9,8 = ${num(m * G0)} N.` }; } },
        { id: "fo2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle expression modélise un frottement fluide linéaire ?", options: ["f⃗ = −α v⃗", "f⃗ = α v⃗", "f⃗ = −α v⃗^{2}", "f⃗ = −α a⃗"], correct: 0, explication: "Le frottement est proportionnel à la vitesse et de sens opposé.", pourquoi: { 1: "Le frottement s'oppose au mouvement : il faut un signe moins.", 2: "Un vecteur au carré n'a pas de sens ; le modèle quadratique s'écrit −β ‖v⃗‖ v⃗.", 3: "Le frottement dépend de la vitesse, pas de l'accélération." } },
          { enonce: "Sans frottement, la réaction d'un support plan sur un objet est :", options: ["perpendiculaire au support", "parallèle au support", "toujours verticale", "toujours égale au poids"], correct: 0, explication: "Sans frottement, la composante tangentielle T⃗ est nulle : il ne reste que N⃗, normale au support.", pourquoi: { 2: "Elle n'est verticale que si le support est horizontal.", 3: "Sur un plan incliné ou dans un ascenseur qui accélère, N ≠ mg." } },
        ] },
        { id: "fo3", type: "vf", niveau: "revision", variants: [
          { enonce: "La Terre attire une pomme avec une force plus grande que celle que la pomme exerce sur la Terre.", reponse: false, explication: "Troisième loi : les deux forces ont la même norme. C'est l'effet (l'accélération) qui est très différent, à cause des masses." },
          { enonce: "Le poids d'un livre posé sur une table et la réaction de la table sur le livre forment un couple « action-réaction ».", reponse: false, explication: "Les deux forces s'appliquent au même objet (le livre). La réaction de « livre sur table » est la force du livre sur la table ; celle du poids est l'attraction du livre sur la Terre." },
        ] },
      ],
    },
    {
      id: "pfd",
      titre: "Deuxième loi de Newton et méthode",
      cartes: [
        [
          { t: "def", x: "[r]Deuxième loi (principe fondamental de la dynamique)[/r] : dans un référentiel **galiléen**, {{dp⃗|dt}} = Σ F⃗. Pour un système fermé de masse constante : m a⃗ = Σ F⃗." },
          { t: "expl", x: "Les forces donnent l'**accélération**, pas la vitesse. Une force résultante vers le bas n'empêche pas de monter : elle fait ralentir." },
          { t: "titre", x: "La méthode, toujours dans cet ordre" },
          { t: "liste", items: ["1. Système étudié (et sa masse)", "2. Référentiel, supposé galiléen", "3. Bilan des forces, avec un schéma", "4. Deuxième loi de Newton", "5. Projection sur des axes bien choisis", "6. Résolution, puis vérification (unités, cas limites)"] },
        ],
        [
          { t: "formule", x: "Exemple : un palet de 2 kg tiré horizontalement par une force de 6 N, sans frottement. Sur l'axe horizontal : m a = F, donc a = {{6/2}} = 3 m·s^{−2}. Sur l'axe vertical : 0 = N − mg, donc N = 19,6 N." },
          { t: "expl", x: "Choix des axes : on prend un axe dans la direction du mouvement attendu (ou de l'accélération) ; beaucoup de forces y ont alors une composante nulle." },
          { t: "expl", x: "Vérification utile : chaque terme de l'équation doit être en newtons (kg·m·s^{−2})." },
        ],
      ],
      minitest: [
        { id: "pf1", type: "calcul", niveau: "revision", gen: () => { const m = pick([0.5, 1, 2, 4, 5, 8, 10]), F = R(2, 40); return { enonce: `Un mobile de masse ${num(m)} kg, sur un rail horizontal sans frottement, est tiré par une force horizontale de ${F} N. Calcule son accélération (en m·s^{−2}).`, reponse: rep(F / m), unite: "m·s⁻²", explication: `Sur l'axe du rail, le poids et la réaction (verticaux) n'interviennent pas : m a = F, donc a = {{${F}|${num(m)}}} = ${num(F / m)} m·s^{−2}.` }; } },
        { id: "pf2", type: "completer", niveau: "revision", variants: [
          { enonce: "Pour un système de masse constante, dans un référentiel galiléen : m ___ = Σ F⃗.", choix: ["a⃗ (accélération)", "v⃗ (vitesse)", "OM⃗ (position)"], correct: 0, explication: "La deuxième loi relie la somme des forces à l'accélération." },
          { enonce: "La deuxième loi de Newton n'est valable que dans un référentiel ___.", choix: ["galiléen", "terrestre", "lié à l'objet"], correct: 0, explication: "C'est la condition d'application. Le référentiel terrestre n'est galiléen qu'en bonne approximation." },
        ] },
        { id: "pf3", type: "vf", niveau: "revision", variants: [
          { enonce: "Si un objet monte, la somme des forces qu'il subit est forcément dirigée vers le haut.", reponse: false, explication: "Une balle lancée vers le haut monte alors que seul le poids (vers le bas) agit : elle ralentit." },
          { enonce: "Un objet en mouvement rectiligne uniforme, dans un référentiel galiléen, subit une somme de forces nulle.", reponse: true, explication: "a⃗ = 0⃗, donc Σ F⃗ = m a⃗ = 0⃗." },
        ] },
      ],
    },
    {
      id: "chutelibre",
      titre: "Chute libre et tir parabolique",
      cartes: [
        [
          { t: "def", x: "Un objet est en [r]chute libre[/r] s'il n'est soumis qu'à son poids. La deuxième loi donne m a⃗ = m g⃗, donc [o]a⃗ = g⃗[/o] : le mouvement ne dépend pas de la masse." },
          { t: "expl", x: "Axes : Ox horizontal, Oz vertical **vers le haut**, lancement depuis O avec la vitesse v_{0} faisant l'angle α avec l'horizontale. On intègre deux fois a_{x} = 0 et a_{z} = −g." },
          { t: "cases", items: ["x(t) = v_{0} cos α · t", "z(t) = −{{1/2}} g t^{2} + v_{0} sin α · t", "v_{x} = v_{0} cos α (constante)", "v_{z} = −g t + v_{0} sin α"] },
          { t: "figure", svg: FIG_PARABOLE, legende: "Tir parabolique : v⃗₀ fait l'angle α avec l'horizontale." },
        ],
        [
          { t: "def", x: "En éliminant t : la trajectoire est une [r]parabole[/r], z = −{{g|2 v_{0}^{2} cos^{2} α}} x^{2} + x tan α." },
          { t: "cases", items: ["Flèche (hauteur maximale, quand v_{z} = 0) : h = {{v_{0}^{2} sin^{2} α|2g}}", "Portée (retour à z = 0) : d = {{v_{0}^{2} sin(2α)|g}}", "Portée maximale pour α = 45°", "Chute verticale depuis le repos : v = √(2gh) après une hauteur h"] },
          { t: "formule", x: "Exemple : v_{0} = 14 m·s^{−1}, α = 45°, g = 9,8 m·s^{−2} : d = {{14^{2} × 1|9,8}} = 20 m et h = {{196 × 0,5|19,6}} = 5 m." },
          { t: "expl", x: "Au sommet, v_{z} = 0 mais v_{x} ≠ 0 : la vitesse n'est pas nulle. Et l'accélération vaut toujours g⃗, même au sommet." },
        ],
      ],
      minitest: [
        { id: "cl1", type: "calcul", niveau: "revision", gen: () => { const k = R(1, 6), h = 2.5 * k * k; return { enonce: `Une pierre est lâchée sans vitesse d'une hauteur de ${num(h)} m. On néglige l'air et g = 9,8 m·s^{−2}. Calcule sa vitesse en arrivant au sol (en m·s^{−1}).`, reponse: `${7 * k}`, unite: "m·s⁻¹", explication: `v = √(2gh) = √(2 × 9,8 × ${num(h)}) = √${num(19.6 * h)} = ${7 * k} m·s^{−1}.` }; } },
        { id: "cl2", type: "calcul", niveau: "revision", gen: () => { const k = R(1, 5), v0 = 7 * k; return { enonce: `Une balle est lancée verticalement vers le haut à ${v0} m·s^{−1}. Sans frottement et avec g = 9,8 m·s^{−2}, quelle hauteur maximale gagne-t-elle (en m) ?`, reponse: rep(2.5 * k * k), unite: "m", explication: `Avec α = 90° : h = {{v_{0}^{2}|2g}} = {{${v0 * v0}|19,6}} = ${num(2.5 * k * k)} m.` }; } },
        { id: "cl3", type: "qcm", niveau: "revision", variants: [
          { enonce: "En chute libre, l'accélération d'un objet de masse double est :", options: ["la même", "deux fois plus grande", "deux fois plus petite", "nulle"], correct: 0, explication: "a⃗ = g⃗ : la masse se simplifie dans m a⃗ = m g⃗.", pourquoi: { 1: "Le poids double, mais la masse à accélérer aussi." } },
          { enonce: "Quelle est la forme de la trajectoire d'un tir oblique en chute libre ?", options: ["Une parabole", "Une droite", "Un arc de cercle", "Une hyperbole"], correct: 0, explication: "z est un polynôme de degré 2 en x : c'est une parabole.", pourquoi: { 1: "C'est une droite seulement si le tir est vertical." } },
        ] },
      ],
    },
    {
      id: "frottements",
      titre: "Chute avec frottement fluide, vitesse limite",
      cartes: [
        [
          { t: "def", x: "Chute verticale avec un [r]frottement linéaire[/r] f⃗ = −α v⃗ (axe vers le bas, départ au repos). La deuxième loi donne m {{dv/dt}} = mg − αv, soit {{dv/dt}} + {{v/τ}} = g avec [o]τ = {{m/α}}[/o]." },
          { t: "formule", x: "v(t) = v_{lim}(1 − e^{−t/τ}) avec v_{lim} = gτ = {{mg/α}}" },
          { t: "expl", x: "La vitesse limite est atteinte quand le frottement compense le poids : αv_{lim} = mg. Au bout de 3τ, la vitesse vaut 95 % de v_{lim} ; au bout de 5τ, plus de 99 %." },
          { t: "figure", svg: FIG_VLIM, legende: "La tangente à l'origine (pente g) coupe l'asymptote v = vₗᵢₘ en t = τ." },
        ],
        [
          { t: "def", x: "Avec un [r]frottement quadratique[/r] (f = βv^{2}), l'équation m {{dv/dt}} = mg − βv^{2} n'est pas linéaire. La vitesse limite vérifie βv_{lim}^{2} = mg, donc v_{lim} = √({{mg/β}})." },
          { t: "expl", x: "On résout cette équation **numériquement** avec la méthode d'Euler : sur un petit pas dt, v(t + dt) ≈ v(t) + {{dv/dt}} × dt." },
          { t: "code", x: "m, g, beta = 0.1, 9.8, 0.002   # kg, m/s^2, kg/m\ndt, t, v = 0.01, 0.0, 0.0\nfor i in range(1000):          # 10 s de chute\n    a = g - beta / m * v**2    # 2e loi projetee vers le bas\n    v = v + a * dt             # methode d'Euler\n    t = t + dt\nprint(round(v, 2), \"m/s ; v_lim =\", round((m * g / beta) ** 0.5, 2))\n# affiche : 22.13 m/s ; v_lim = 22.14" },
          { t: "formule", x: "Exemple linéaire : m = 10 g, α = 0,020 kg·s^{−1} : τ = {{0,010|0,020}} = 0,5 s et v_{lim} = 9,8 × 0,5 = 4,9 m·s^{−1}." },
        ],
      ],
      minitest: [
        { id: "fr1", type: "calcul", niveau: "revision", gen: () => { const mg = R(1, 9), a = pick([0.002, 0.004, 0.005, 0.01, 0.02, 0.025, 0.04, 0.05]); const m = mg / 1000; return { enonce: `Une bille de ${mg} g tombe dans l'huile avec un frottement f = αv, α = ${num(a)} kg·s^{−1} (poussée d'Archimède négligée, g = 9,8 m·s^{−2}). Calcule sa vitesse limite (en m·s^{−1}).`, reponse: rep((m * G0) / a), unite: "m·s⁻¹", explication: `v_{lim} = {{mg/α}} = {{${num(m)} × 9,8|${num(a)}}} = ${num((m * G0) / a)} m·s^{−1}.` }; } },
        { id: "fr2", type: "calcul", niveau: "revision", gen: () => { const mg = R(1, 9) * 2, a = pick([0.002, 0.004, 0.005, 0.01, 0.02, 0.04]); return { enonce: `Même modèle linéaire : m = ${mg} g et α = ${num(a)} kg·s^{−1}. Calcule le temps caractéristique τ (en s).`, reponse: rep(mg / 1000 / a), unite: "s", explication: `τ = {{m/α}} = {{${num(mg / 1000)}|${num(a)}}} = ${num(mg / 1000 / a)} s (attention : la masse en kg).` }; } },
        { id: "fr3", type: "vf", niveau: "revision", variants: [
          { enonce: "Avec un frottement linéaire, la vitesse atteint environ 95 % de la vitesse limite au bout de 3τ.", reponse: true, explication: "1 − e^{−3} ≈ 0,950." },
          { enonce: "Avec un frottement linéaire, la vitesse limite ne dépend pas de la masse.", reponse: false, explication: "v_{lim} = {{mg/α}} : à α égal, un objet deux fois plus lourd tombe deux fois plus vite en régime limite." },
          { enonce: "Avec un frottement quadratique, la vitesse limite vaut √({{mg/β}}).", reponse: true, explication: "En régime limite, βv^{2} = mg." },
        ] },
      ],
    },
    {
      id: "plan",
      titre: "Plan incliné, avec ou sans frottement solide",
      cartes: [
        [
          { t: "expl", x: "Axes conseillés : x le long de la pente (vers le bas), y perpendiculaire à la pente. Le poids se décompose : mg sin α le long de la pente, mg cos α perpendiculairement." },
          { t: "figure", svg: FIG_PLAN, legende: "Bloc sur un plan incliné d'angle α : poids, réaction normale, frottement opposé au glissement." },
          { t: "def", x: "[r]Sans frottement[/r] : sur y, N = mg cos α ; sur x, m a = mg sin α, donc a = g sin α (indépendant de la masse)." },
          { t: "formule", x: "Exemple : α = 30°, a = 9,8 × 0,5 = 4,9 m·s^{−2}." },
        ],
        [
          { t: "def", x: "[r]Lois de Coulomb du frottement solide[/r] (coefficient f, sans unité). La réaction a une partie normale N et une partie tangentielle T. **Sans glissement** : T ≤ f N. **Avec glissement** : T = f N, et T⃗ est opposée à la vitesse de glissement." },
          { t: "expl", x: "Objet immobile sur la pente : T = mg sin α et N = mg cos α. La condition T ≤ f N donne [o]tan α ≤ f[/o]. Au-delà de l'angle α tel que tan α = f, l'objet glisse." },
          { t: "expl", x: "Pendant la descente : m a = mg sin α − f mg cos α, donc [o]a = g (sin α − f cos α)[/o]." },
          { t: "expl", x: "Modèle simplifié : on prend le même f à l'arrêt et en glissement. En réalité, le coefficient statique est souvent un peu plus grand." },
        ],
      ],
      minitest: [
        { id: "pl1", type: "calcul", niveau: "revision", gen: () => { const s = pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.5]); return { enonce: `Un chariot descend sans frottement une pente telle que sin α = ${num(s)}. Calcule son accélération (en m·s^{−2}) avec g = 9,8 m·s^{−2}.`, reponse: rep(G0 * s), unite: "m·s⁻²", explication: `a = g sin α = 9,8 × ${num(s)} = ${num(G0 * s)} m·s^{−2}.` }; } },
        { id: "pl2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Sur un plan incliné d'angle α, sans frottement, la réaction normale vaut :", options: ["mg cos α", "mg", "mg sin α", "mg tan α"], correct: 0, explication: "Pas de mouvement perpendiculaire à la pente : N = mg cos α.", pourquoi: { 1: "N = mg seulement si le support est horizontal (α = 0).", 2: "mg sin α est la composante du poids le long de la pente." } },
          { enonce: "Un objet est posé sur une pente d'angle α, avec un coefficient de frottement f. Il reste immobile si :", options: ["tan α ≤ f", "sin α ≤ f", "cos α ≤ f", "α ≤ f"], correct: 0, explication: "Équilibre : T = mg sin α ≤ f N = f mg cos α, d'où tan α ≤ f.", pourquoi: { 1: "Il faut comparer T à fN, et N = mg cos α, pas mg." } },
        ] },
        { id: "pl3", type: "vf", niveau: "revision", variants: [
          { enonce: "Sans frottement, une caisse lourde descend une pente plus vite qu'une caisse légère.", reponse: false, explication: "a = g sin α : la masse n'intervient pas." },
          { enonce: "Quand un objet glisse, la force de frottement solide vaut f N.", reponse: true, explication: "C'est la loi de Coulomb en glissement : T = fN." },
        ] },
      ],
    },
    {
      id: "pendule",
      titre: "Pendule simple",
      cartes: [
        [
          { t: "def", x: "Un [r]pendule simple[/r] est un point de masse m attaché à un fil inextensible, de masse négligeable et de longueur L, dont l'autre bout est fixe en O. On repère la position par l'angle θ avec la verticale." },
          { t: "figure", svg: FIG_PENDULE, legende: "Base polaire (u⃗ᵣ, u⃗θ) : u⃗ᵣ part de O vers la masse." },
          { t: "expl", x: "Mouvement circulaire de rayon L : en base polaire, a⃗ = −L θ̇^{2} u⃗_{r} + L θ̈ u⃗_{θ} (θ̇ = {{dθ/dt}}, θ̈ = {{d^{2}θ|dt^{2}}}). Forces : poids et tension T⃗ = −T u⃗_{r}." },
        ],
        [
          { t: "cases", items: ["Sur u⃗_{θ} : m L θ̈ = −mg sin θ", "Sur u⃗_{r} : T = mg cos θ + m L θ̇^{2}", "Petits angles (sin θ ≈ θ) : θ̈ + {{g/L}} θ = 0", "Pulsation ω_{0} = √({{g/L}}), période T_{0} = 2π √({{L/g}})"] },
          { t: "expl", x: "Aux petits angles, c'est un **oscillateur harmonique** : θ(t) = θ_{0} cos(ω_{0} t) s'il est lâché sans vitesse. La période ne dépend ni de la masse, ni de l'amplitude (isochronisme). Pour de grandes amplitudes, la période augmente." },
          { t: "formule", x: "Exemple : L = 2,45 m, g = 9,8 m·s^{−2} : T_{0} = 2π √(0,25) = π ≈ 3,14 s." },
        ],
      ],
      minitest: [
        { id: "pe1", type: "calcul", niveau: "revision", gen: () => { const [k, f] = pick([[4, "2"], [9, "3"], [16, "4"], [0.25, "1/2"], [0.25, "1/2"], [4, "2"]]); return { enonce: `On multiplie la longueur d'un pendule simple par ${num(k)}. Par combien sa période (petites oscillations) est-elle multipliée ?`, reponse: f, explication: `T_{0} = 2π √({{L/g}}) est proportionnelle à √L : facteur √${num(k)} = ${f.replace("1/2", "0,5")}.` }; } },
        { id: "pe2", type: "calcul", niveau: "revision", gen: () => { const s = pick([0.1, 0.2, 0.3, 0.4, 0.5, 1]); const L = G0 * s * s; return { enonce: `Pendule simple de longueur L = ${num(L)} m, g = 9,8 m·s^{−2}. Calcule la période des petites oscillations, en écrivant la réponse comme un multiple de π (par exemple 0,6π).`, reponse: `${rep(2 * s)}π`, unite: "s", explication: `T_{0} = 2π √({{${num(L)}|9,8}}) = 2π √${num(s * s)} = 2π × ${num(s)} = ${num(2 * s)}π s.` }; } },
        { id: "pe3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Équation du pendule simple pour les petits angles :", options: ["θ̈ + {{g/L}} θ = 0", "θ̈ + {{L/g}} θ = 0", "θ̈ − {{g/L}} θ = 0", "θ̇ + {{g/L}} θ = 0"], correct: 0, explication: "m L θ̈ = −mg sin θ ≈ −mg θ.", pourquoi: { 1: "Vérifie l'unité : {{g/L}} est en s^{−2}, comme θ̈.", 2: "Avec un signe moins, θ divergerait : pas d'oscillation." } },
          { enonce: "La période des petites oscillations d'un pendule simple dépend :", options: ["de L et g seulement", "de la masse", "de l'amplitude", "de L, g et m"], correct: 0, explication: "T_{0} = 2π √({{L/g}}).", pourquoi: { 1: "La masse se simplifie (elle est dans le poids et dans m a⃗).", 2: "Aux petits angles, la période ne dépend pas de l'amplitude (isochronisme)." } },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Tir d'un ballon",
      enonce: [
        { t: "texte", x: "Un ballon part du sol (point O) avec une vitesse v_{0} = 14 m·s^{−1} faisant l'angle α avec l'horizontale. On néglige l'air ; g = 9,8 m·s^{−2}." },
        { t: "texte", x: "1) Établis les équations horaires x(t) et z(t).\n2) Déduis-en l'équation de la trajectoire.\n3) Pour α = 45°, calcule la flèche h et la portée d.\n4) Même question pour α = 30°." },
        { t: "figure", svg: FIG_PARABOLE, legende: "Axes : x horizontal, z vertical vers le haut." },
      ],
      corrige: [
        { t: "expl", x: "1) Système : ballon. Référentiel terrestre supposé galiléen. Une seule force : le poids. Deuxième loi : a⃗ = g⃗, soit a_{x} = 0 et a_{z} = −g. On intègre avec v⃗(0) = (v_{0} cos α ; v_{0} sin α) et la position initiale O." },
        { t: "formule", x: "x(t) = v_{0} cos α · t et z(t) = −{{1/2}} g t^{2} + v_{0} sin α · t" },
        { t: "expl", x: "2) t = {{x|v_{0} cos α}}, que l'on remplace dans z : z = −{{g|2 v_{0}^{2} cos^{2} α}} x^{2} + x tan α (une parabole)." },
        { t: "expl", x: "3) Au sommet v_{z} = 0, donc t_{s} = {{v_{0} sin α|g}} et h = {{v_{0}^{2} sin^{2} α|2g}} = {{196 × 0,5|19,6}} = 5 m. Au retour au sol, z = 0 avec x ≠ 0 : d = {{v_{0}^{2} sin(2α)|g}} = {{196 × 1|9,8}} = 20 m." },
        { t: "expl", x: "4) Avec α = 30° : h = {{196 × 0,25|19,6}} = 2,5 m et d = {{196 × sin 60°|9,8}} = 20 × 0,866 ≈ 17,3 m." },
        { t: "texte", x: "Vérification : h et d sont bien en mètres ({{(m·s^{−1})^{2}|m·s^{−2}}} = m) ; la portée est maximale pour α = 45°, et le tir à 30° va moins loin, comme attendu." },
      ],
    },
    {
      titre: "Exercice 2 — Bille dans l'huile",
      enonce: [
        { t: "texte", x: "Une bille de masse m = 10 g est lâchée sans vitesse dans une grande éprouvette d'huile. L'huile exerce un frottement f⃗ = −α v⃗ avec α = 0,020 kg·s^{−1}. On néglige la poussée d'Archimède ; g = 9,8 m·s^{−2}." },
        { t: "texte", x: "1) Établis l'équation différentielle vérifiée par la vitesse v (axe vertical vers le bas).\n2) Résous-la.\n3) Calcule τ et v_{lim}.\n4) Au bout de combien de temps la bille atteint-elle 99 % de v_{lim} ?" },
      ],
      corrige: [
        { t: "expl", x: "1) Système : bille ; référentiel terrestre supposé galiléen ; forces : poids mg (vers le bas) et frottement −αv. Projection : m {{dv/dt}} = mg − αv, soit {{dv/dt}} + {{v/τ}} = g avec τ = {{m/α}}." },
        { t: "expl", x: "2) Solution = solution générale de l'équation homogène A e^{−t/τ} + solution particulière constante gτ. Avec v(0) = 0 : A = −gτ." },
        { t: "formule", x: "v(t) = gτ (1 − e^{−t/τ})" },
        { t: "expl", x: "3) τ = {{0,010|0,020}} = 0,50 s et v_{lim} = gτ = 9,8 × 0,50 = 4,9 m·s^{−1}." },
        { t: "expl", x: "4) 1 − e^{−t/τ} = 0,99 donne e^{−t/τ} = 0,01, soit t = τ ln(100) = 0,50 × 4,61 ≈ 2,3 s." },
        { t: "texte", x: "Vérification : αv_{lim} = 0,020 × 4,9 = 0,098 N = mg. Le frottement compense bien le poids en régime limite." },
      ],
    },
    {
      titre: "Exercice 3 — Caisse sur une rampe",
      enonce: [
        { t: "texte", x: "Une caisse de masse m = 20 kg est posée sur une rampe inclinée de α = 30°. Le coefficient de frottement caisse-rampe est f = 0,30 (le même à l'arrêt et en glissement). g = 9,8 m·s^{−2}." },
        { t: "texte", x: "1) La caisse peut-elle rester immobile ?\n2) Calcule son accélération pendant la descente.\n3) Partie du repos, quelle est sa vitesse après 2,0 m de descente ?\n4) À partir de quel angle la caisse commence-t-elle à glisser ?" },
        { t: "figure", svg: FIG_PLAN, legende: "Forces sur la caisse." },
      ],
      corrige: [
        { t: "expl", x: "1) Immobile, il faudrait tan α ≤ f. Or tan 30° ≈ 0,577 > 0,30 : la caisse **glisse**." },
        { t: "expl", x: "2) Axe x vers le bas de la pente, y perpendiculaire. Sur y : N = mg cos α. Sur x (glissement, T = fN) : m a = mg sin α − f mg cos α." },
        { t: "formule", x: "a = g (sin α − f cos α) = 9,8 × (0,5 − 0,30 × 0,866) ≈ 2,35 m·s^{−2}" },
        { t: "expl", x: "3) Accélération constante, départ au repos : v^{2} = 2 a d = 2 × 2,35 × 2,0 ≈ 9,4, donc v ≈ 3,1 m·s^{−1}." },
        { t: "expl", x: "4) Le glissement commence quand tan α = f = 0,30, soit α ≈ 16,7°." },
        { t: "texte", x: "Vérification : la masse (20 kg) n'apparaît pas dans le résultat, et a < g sin α = 4,9 m·s^{−2} : le frottement ralentit bien la descente." },
      ],
    },
    {
      titre: "Exercice 4 — Pendule de longueur 2,45 m",
      enonce: [
        { t: "texte", x: "Un pendule simple (L = 2,45 m, m = 200 g) est écarté de θ_{0} = 10° puis lâché sans vitesse. g = 9,8 m·s^{−2}." },
        { t: "texte", x: "1) Établis l'équation du mouvement, puis sa forme aux petits angles.\n2) Donne θ(t) et la période.\n3) Calcule la tension du fil au moment du lâcher.\n4) Avec la solution aux petits angles, calcule la vitesse angulaire maximale, puis la tension au point le plus bas." },
        { t: "figure", svg: FIG_PENDULE, legende: "Pendule simple et base polaire." },
      ],
      corrige: [
        { t: "expl", x: "1) Référentiel terrestre galiléen, forces : poids et tension. Sur u⃗_{θ} : m L θ̈ = −mg sin θ. Aux petits angles (10° ≈ 0,175 rad, sin θ ≈ θ) : θ̈ + ω_{0}^{2} θ = 0 avec ω_{0} = √({{g/L}}) = √({{9,8|2,45}}) = 2 rad·s^{−1}." },
        { t: "expl", x: "2) θ(0) = θ_{0} et θ̇(0) = 0 donnent θ(t) = θ_{0} cos(2t). Période : T_{0} = {{2π|ω_{0}}} = π ≈ 3,14 s." },
        { t: "expl", x: "3) Sur u⃗_{r} : T = mg cos θ + m L θ̇^{2}. Au lâcher θ̇ = 0 : T = 0,200 × 9,8 × cos 10° ≈ 1,93 N." },
        { t: "expl", x: "4) θ̇ = −2θ_{0} sin(2t), de valeur maximale 2θ_{0} = 2 × 0,1745 ≈ 0,349 rad·s^{−1}, atteinte en θ = 0. Alors T = mg + m L θ̇^{2} = 1,96 + 0,200 × 2,45 × 0,1218 ≈ 2,02 N." },
        { t: "texte", x: "Vérification : la tension est plus grande en bas (2,02 N) qu'au lâcher (1,93 N), et un peu plus grande que le poids (1,96 N) car il faut une force vers O pour faire tourner la masse." },
      ],
    },
  ],
  testFinal: [
    { id: "nf1", type: "calcul", niveau: "comprehension", gen: () => {
      const m = R(50, 90), a = pick([0.5, 1, 1.5, 2]);
      const cas = pick([["monte en accélérant", 1], ["monte en ralentissant", -1], ["descend en accélérant", -1], ["descend en ralentissant", 1]]);
      const N = m * (G0 + cas[1] * a);
      return { enonce: `Une personne de ${m} kg est debout dans un ascenseur qui ${cas[0]}, avec une accélération de norme ${num(a)} m·s^{−2}. Calcule la force exercée par le plancher (en N), avec g = 9,8 m·s^{−2}.`, reponse: rep(N), unite: "N", explication: `L'accélération est dirigée vers le ${cas[1] > 0 ? "haut" : "bas"} (${cas[0]}). Sur un axe vertical vers le haut : m a_{z} = N − mg, avec a_{z} = ${cas[1] > 0 ? "+" : "−"}${num(a)}. Donc N = ${m} × (9,8 ${cas[1] > 0 ? "+" : "−"} ${num(a)}) = ${num(N)} N. Piège : « ralentir en descendant » donne une accélération vers le haut.` };
    } },
    { id: "nf2", type: "calcul", niveau: "comprehension", gen: () => {
      const k = R(1, 4), v0 = 7 * k; const [al, s2] = pick([[15, 0.5], [45, 1], [75, 0.5]]);
      const d = (v0 * v0 * s2) / G0;
      return { enonce: `Un projectile part du sol à ${v0} m·s^{−1}, avec un angle de ${al}° au-dessus de l'horizontale. Sans frottement et avec g = 9,8 m·s^{−2}, calcule sa portée (en m) sur un sol horizontal.`, reponse: rep(d), unite: "m", explication: `d = {{v_{0}^{2} sin(2α)|g}} = {{${v0 * v0} × sin ${2 * al}°|9,8}} = {{${v0 * v0} × ${num(s2)}|9,8}} = ${num(d)} m.${al !== 45 ? " Remarque : les tirs à 15° et 75° ont la même portée." : ""}` };
    } },
    { id: "nf3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Tir oblique en chute libre. Quelles affirmations sont vraies ?", options: ["La composante horizontale de la vitesse est constante", "La trajectoire ne dépend pas de la masse", "Au sommet, la vitesse est nulle", "Au sommet, l'accélération est nulle"], correct: [0, 1], explication: "a_{x} = 0 donc v_{x} constante ; a⃗ = g⃗ ne dépend pas de m. Au sommet, seule v_{z} s'annule, et a⃗ = g⃗ partout.", pourquoi: { 2: "Au sommet, v_{z} = 0 mais v_{x} = v_{0} cos α ≠ 0.", 3: "L'accélération vaut g⃗ à chaque instant, y compris au sommet." } },
      { enonce: "Quelles affirmations sur la troisième loi de Newton sont vraies ?", options: ["Les deux forces ont la même norme", "Les deux forces s'appliquent à deux systèmes différents", "Le poids d'un objet posé et la réaction du support forment une paire action-réaction", "La force la plus grande est exercée par l'objet le plus lourd"], correct: [0, 1], explication: "F⃗_{A→B} = −F⃗_{B→A} : même norme, sens opposés, et l'une agit sur A, l'autre sur B.", pourquoi: { 2: "Ces deux forces agissent sur le même objet : elles ne sont pas réciproques.", 3: "Les normes sont toujours égales." } },
    ] },
    { id: "nf4", type: "calcul", niveau: "comprehension", gen: () => { const tau = pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 1.5]); return { enonce: `Une bille tombe avec un frottement linéaire. On mesure sur l'enregistrement un temps caractéristique τ = ${num(tau)} s. Sans connaître ni m ni α, calcule sa vitesse limite (en m·s^{−1}), avec g = 9,8 m·s^{−2}.`, reponse: rep(G0 * tau), unite: "m·s⁻¹", explication: `v_{lim} = {{mg/α}} = g × {{m/α}} = g τ = 9,8 × ${num(tau)} = ${num(G0 * tau)} m·s^{−1}.` }; } },
    { id: "nf5", type: "calcul", niveau: "comprehension", gen: () => { const v = pick([5, 7, 10, 14]), m = pick([0.05, 0.1, 0.2, 0.5, 1]); const b = (m * G0) / (v * v); return { enonce: `Un objet de ${num(m)} kg tombe dans l'air avec un frottement quadratique f = βv^{2}, β = ${num(b)} kg·m^{−1}, g = 9,8 m·s^{−2}. Calcule sa vitesse limite (en m·s^{−1}).`, reponse: `${v}`, unite: "m·s⁻¹", explication: `βv_{lim}^{2} = mg donne v_{lim} = √({{mg/β}}) = √({{${num(m * G0)}|${num(b)}}}) = √${v * v} = ${v} m·s^{−1}.` }; } },
    { id: "nf6", type: "calcul", niveau: "comprehension", gen: () => { const [s, c] = pick([[0.6, 0.8], [0.8, 0.6]]); const fmax = s / c; const f = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5].filter((x) => x < fmax)); const a = G0 * (s - f * c); return { enonce: `Un bloc glisse vers le bas d'une pente avec sin α = ${num(s)} et cos α = ${num(c)}. Coefficient de frottement f = ${num(f)}, g = 9,8 m·s^{−2}. Calcule son accélération (en m·s^{−2}).`, reponse: rep(a), unite: "m·s⁻²", explication: `En glissement, T = fN = f mg cos α. Le long de la pente : a = g (sin α − f cos α) = 9,8 × (${num(s)} − ${num(f)} × ${num(c)}) = ${num(a)} m·s^{−2}. (Il glisse bien : tan α = ${num(fmax)} > f.)` }; } },
    { id: "nf7", type: "calcul", niveau: "comprehension", gen: () => { const m = pick([0.1, 0.2, 0.5]), L = pick([0.5, 1, 2]), v = pick([1, 2, 3]); const T = m * G0 + (m * v * v) / L; return { enonce: `Un pendule simple (m = ${num(m)} kg, L = ${num(L)} m) passe par sa position la plus basse à la vitesse ${v} m·s^{−1}. Calcule la tension du fil à cet instant (en N), avec g = 9,8 m·s^{−2}.`, reponse: rep(T), unite: "N", explication: `Sur u⃗_{r} en θ = 0 : T = mg + m L θ̇^{2} = mg + {{m v^{2}|L}} = ${num(m * G0)} + ${num((m * v * v) / L)} = ${num(T)} N. Piège : T n'est pas égale au poids, car la masse a une accélération centripète.` }; } },
    { id: "nf8", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Pour de grandes amplitudes, la période d'un pendule simple est plus grande que 2π √({{L/g}}).", reponse: true, explication: "|sin θ| < |θ| : le « rappel » est plus faible que dans le modèle linéaire, les oscillations sont plus lentes." },
      { enonce: "Dans un référentiel galiléen, si la somme des forces est nulle, le point est forcément immobile.", reponse: false, explication: "Il peut aussi être en mouvement rectiligne uniforme (principe d'inertie)." },
      { enonce: "Un parachutiste qui tombe à sa vitesse limite subit une somme de forces nulle.", reponse: true, explication: "Vitesse constante en ligne droite : a⃗ = 0⃗, donc le frottement compense exactement le poids." },
      { enonce: "Sur un plan incliné avec frottement, l'accélération de descente dépend de la masse du bloc.", reponse: false, explication: "a = g (sin α − f cos α) : la masse se simplifie, car N et donc T sont proportionnelles à m." },
    ] },
  ],
  verifications: [
    "Formules de la chute libre (flèche, portée, trajectoire) vérifiées par intégration numérique (script Python) et sur l'exemple v₀ = 14 m·s⁻¹ : h = 5 m, d = 20 m à 45° ; 2,5 m et 17,3 m à 30°.",
    "Solution v(t) = gτ(1 − e^{−t/τ}) comparée à une intégration d'Euler ; 1 − e^{−3} = 0,950 ; τ ln 100 = 2,30 s pour τ = 0,5 s.",
    "Code Python d'Euler (frottement quadratique) exécuté : il affiche bien 22.13 m/s ; v_lim = 22.14.",
    "Exercice 3 : a = 2,35 m·s⁻², v = 3,07 m·s⁻¹, angle limite 16,7° recalculés par script. Exercice 4 : ω₀ = 2 rad·s⁻¹, T = 1,93 N au lâcher et 2,02 N en bas recalculés par script.",
    "Chaque générateur de question tiré 500 fois et sa réponse comparée à un calcul indépendant fait à partir des nombres de l'énoncé (script Node).",
  ],
  imprecisions: [
    "Les lois de Coulomb du frottement solide (cas d'un solide en translation) sont présentées avec un coefficient unique f (statique = dynamique), simplification courante en 1re année ; vérifier selon le professeur si le frottement solide est traité en 1re année ou repoussé en 2e année.",
  ],
};
