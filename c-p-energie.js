// CPGE — Étape 5 (Physique-chimie, MPSI et PTSI) : Approche énergétique du mouvement d'un point matériel.
// Contenu rédigé par Claude à partir du programme officiel 2021 (puissance, travail, énergies cinétique, potentielle
// et mécanique, mouvement conservatif à une dimension, équilibre et stabilité). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
// Nombre -> texte français (virgule décimale), sans bruit d'arrondi des flottants.
const num = (x) => String(+x.toPrecision(12)).replace(".", ",").replace("-", "−");
const rep = (x) => String(+x.toPrecision(12)).replace(".", ",");
const G0 = 9.8;
const COS = { 0: 1, 60: 0.5, 90: 0, 120: -0.5, 180: -1 };

// ---------- Schémas (fond noir : traits blancs et couleurs de la charte) ----------
const COL = { w: "#fff", b: "#4ea4ff", o: "#ffa53a", g: "#35d07f", r: "#ff5a5a", v: "#c792ff" };
const DEFS = `<defs>${Object.entries(COL).map(([k, c]) => `<marker id="fl-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join("")}</defs>`;
const SVG = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="13">${DEFS}${body}</svg>`;
const f1 = (u) => +(+u).toFixed(1);
const Ln = (x1, y1, x2, y2, c = "w", w = 1.5, ex = "") => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${COL[c]}" stroke-width="${w}" ${ex}/>`;
const Ar = (x1, y1, x2, y2, c = "w", w = 2) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${COL[c]}" stroke-width="${w}" marker-end="url(#fl-${c})"/>`;
const Tx = (x, y, s, c = "w", a = "start", fs = 13) => `<text x="${f1(x)}" y="${f1(y)}" fill="${COL[c]}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const poly = (pts, c = "w", w = 2, ex = "") => `<polyline points="${pts.map((p) => p.map(f1).join(",")).join(" ")}" fill="none" stroke="${COL[c]}" stroke-width="${w}" ${ex}/>`;
const Dot = (x, y, c = "w") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="3.5" fill="${COL[c]}"/>`;
const DASH = `stroke-dasharray="5 4"`;
// Racine par dichotomie (pour placer les points de rebroussement sur les figures).
const bisect = (f, a, b) => { for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };

// Travail d'une force constante sur un déplacement rectiligne AB.
const FIG_TRAVAIL = SVG(320, 130,
  Ln(20, 100, 300, 100, "w", 1) + Dot(60, 100) + Tx(60, 120, "A", "w", "middle") + Dot(260, 100) + Tx(260, 120, "B", "w", "middle") +
  Ar(60, 100, 255, 100, "b") + Tx(160, 92, "AB⃗", "b", "middle") +
  Ar(60, 100, 60 + 100 * Math.cos(Math.PI / 3), 100 - 100 * Math.sin(Math.PI / 3), "o") + Tx(118, 22, "F⃗", "o") +
  `<path d="M 95 100 A 35 35 0 0 0 ${f1(60 + 35 * Math.cos(Math.PI / 3))} ${f1(100 - 35 * Math.sin(Math.PI / 3))}" fill="none" stroke="#fff" stroke-width="1.2"/>` + Tx(100, 82, "θ") +
  Tx(300, 60, "W = F · AB · cos θ", "w", "end", 12));

// Pendule lâché depuis θ₀ : la masse descend de h = L(1 − cos θ₀).
const FIG_PENDULE_E = (() => {
  const ox = 120, oy = 20, L = 130, t = Math.PI / 3; const mx = ox + L * Math.sin(t), my = oy + L * Math.cos(t);
  return SVG(320, 175,
    Ln(70, oy, 170, oy, "w", 2) + Ln(ox, oy, ox, oy + L + 10, "w", 1, DASH) + Ln(ox, oy, mx, my) + Ln(ox, oy, ox, oy + L, "w", 1.2) +
    `<circle cx="${f1(mx)}" cy="${f1(my)}" r="7" fill="none" stroke="#fff" stroke-width="2"/>` + `<circle cx="${ox}" cy="${oy + L}" r="7" fill="none" stroke="#4ea4ff" stroke-width="2"/>` +
    `<path d="M ${ox} ${oy + 40} A 40 40 0 0 0 ${f1(ox + 40 * Math.sin(t))} ${f1(oy + 40 * Math.cos(t))}" fill="none" stroke="#fff" stroke-width="1.2"/>` + Tx(ox + 10, oy + 56, "θ₀") +
    Tx(ox + 45, oy + 70, "L") + Ln(mx, my, 290, my, "w", 1, DASH) + Ln(ox + 10, oy + L, 290, oy + L, "w", 1, DASH) +
    Ar(280, oy + L, 280, my + 2, "o", 1.5) + Ar(280, my, 280, oy + L - 2, "o", 1.5) + Tx(275, (my + oy + L) / 2 + 4, "h", "o", "end") +
    Tx(ox, oy + L + 25, "vitesse maximale en bas", "b", "middle", 12));
})();

// Profil d'énergie potentielle : puits entre deux barrières ; deux niveaux d'énergie mécanique.
const FIG_PROFIL = (() => {
  const Ep = (u) => (u * u - 1) * Math.exp((-u * u) / 6);
  const X0 = 160, sx = 24, Y0 = 115, sy = 32; const X = (u) => X0 + sx * u, Y = (e) => Y0 - sy * e;
  const pts = []; for (let i = 0; i <= 240; i++) { const u = -6 + (12 * i) / 240; pts.push([X(u), Y(Ep(u))]); }
  const E1 = 1, xr = bisect((u) => Ep(u) - E1, 0, Math.sqrt(7));
  return SVG(330, 170,
    Ar(X(-6.2), Y0, X(6.4), Y0, "w", 1.2) + Tx(X(6.4), Y0 + 16, "x", "w", "end") + Ar(X0, 165, X0, 12, "w", 1.2) + Tx(X0 + 5, 22, "Ep", "w") +
    poly(pts, "w") + Ln(X(-xr), Y(E1), X(xr), Y(E1), "g", 2) + Dot(X(-xr), Y(E1), "g") + Dot(X(xr), Y(E1), "g") + Tx(X(xr) + 6, Y(E1) + 16, "Em₁ : état lié", "g", "start", 12) +
    Ln(X(-6.2), Y(2.4), X(6.2), Y(2.4), "o", 2, DASH) + Tx(X(-6.2), Y(2.4) - 6, "Em₂ : au-dessus des barrières (diffusion)", "o", "start", 12) +
    Tx(X(2.7), Y(1.87) - 6, "barrière", "w", "middle", 11) + Tx(X0 + 4, Y(-1) + 16, "puits", "w", "start", 11));
})();

// Double puits : Ep = E₀[(x/a)⁴ − 2(x/a)²].
const FIG_DOUBLE = (() => {
  const Ep = (u) => u ** 4 - 2 * u * u;
  const X0 = 165, sx = 80, Y0 = 75, sy = 45; const X = (u) => X0 + sx * u, Y = (e) => Y0 - sy * e;
  const pts = []; for (let i = 0; i <= 200; i++) { const u = -1.75 + (3.5 * i) / 200; pts.push([X(u), Y(Ep(u))]); }
  const ua = bisect((u) => Ep(u) + 0.5, 1, 1.6), ub = bisect((u) => Ep(u) + 0.5, 0, 1), uc = Math.sqrt(1 + Math.sqrt(1.5));
  return SVG(330, 150,
    Ar(X(-1.95), Y0, X(1.95), Y0, "w", 1.2) + Tx(X(1.95), Y0 + 16, "x", "w", "end") + Ar(X0, 145, X0, 8, "w", 1.2) + Tx(X0 + 5, 16, "Ep", "w") +
    poly(pts, "w") + Ln(X(ub), Y(-0.5), X(ua), Y(-0.5), "g", 2) + Tx(X(1.25), Y(-0.5) + 28, "Em = −E₀/2", "g", "middle", 11) +
    Ln(X(-uc), Y(0.5), X(uc), Y(0.5), "o", 2) + Tx(X(-1.6), Y(0.5) - 6, "Em = +E₀/2", "o", "start", 11) +
    Tx(X(1), Y0 + 16, "a", "w", "middle") + Tx(X(-1), Y0 + 16, "−a", "w", "middle") + Ln(X(1), Y0 - 3, X(1), Y0 + 3) + Ln(X(-1), Y0 - 3, X(-1), Y0 + 3) +
    Dot(X(1), Y(-1), "b") + Dot(X(-1), Y(-1), "b") + Dot(X0, Y0, "r") + Tx(X(1), Y(-1) + 18, "stable", "b", "middle", 11) + Tx(X0 + 6, Y0 - 8, "instable", "r", "start", 11));
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "résultat à retenir" }, { c: "v", x: "unités et ordres de grandeur" }];

export default {
  id: "p-energie",
  module: "cpge",
  matiere: "Physique-chimie",
  titre: "Approche énergétique du mouvement d'un point matériel",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 5,
  prerequis: ["Lois de Newton (étape 3)", "Oscillateurs libres : oscillateur harmonique (étape 4)", "Niveau bac : produit scalaire, dérivées, énergie cinétique et potentielle"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "La deuxième loi de Newton donne tout, mais elle demande de projeter des vecteurs et de résoudre des équations. Quand on veut seulement une **vitesse** à un endroit donné, ou savoir **jusqu'où** un objet peut aller, l'énergie est beaucoup plus rapide : une seule équation scalaire." },
    { t: "intro", x: "Ce chapitre introduit le travail et la puissance d'une force, puis les énergies cinétique, potentielle et mécanique. Il se termine par une méthode graphique très puissante : lire un mouvement sur la courbe d'énergie potentielle." },
    { t: "liste", items: ["Calculer la puissance et le travail d'une force", "Utiliser le théorème de l'énergie cinétique", "Connaître les énergies potentielles usuelles et le lien force-énergie potentielle", "Utiliser la conservation (ou non) de l'énergie mécanique", "Lire un graphe d'énergie potentielle : zones permises, état lié, état de diffusion", "Trouver les positions d'équilibre, leur stabilité, et la pulsation des petites oscillations"] },
  ],
  notions: [
    {
      id: "travail",
      titre: "Puissance et travail d'une force",
      cartes: [
        [
          { t: "def", x: "[r]Puissance[/r] d'une force F⃗ appliquée à un point de vitesse v⃗ : P = F⃗ · v⃗ (en watts W). [r]Travail élémentaire[/r] : δW = F⃗ · dOM⃗ = P dt." },
          { t: "def", x: "[r]Travail[/r] de A à B : W_{A→B} = somme des δW le long du trajet (en joules J). Pour une force **constante** et un trajet quelconque : W = F⃗ · AB⃗." },
          { t: "figure", svg: FIG_TRAVAIL, legende: "Force constante faisant l'angle θ avec le déplacement." },
          { t: "cases", items: ["W > 0 : travail **moteur** (θ < 90°)", "W < 0 : travail **résistant** (θ > 90°)", "W = 0 : force perpendiculaire au déplacement (réaction normale d'un support fixe, tension du fil d'un pendule)"] },
        ],
        [
          { t: "cases", items: ["Poids (axe z vers le haut) : W_{A→B} = mg(z_{A} − z_{B}), quel que soit le chemin", "Frottement de norme f constante, opposé à la vitesse, sur une longueur parcourue ℓ : W = −f ℓ", "Force de norme F parallèle au déplacement, sur une distance d : W = F d"] },
          { t: "formule", x: "Exemple : on tire un chariot avec F = 50 N, à θ = 60° du déplacement, sur 10 m : W = 50 × 10 × cos 60° = 250 J." },
          { t: "expl", x: "Le poids travaille positivement quand l'objet **descend** (z_{A} > z_{B}) et négativement quand il monte." },
        ],
      ],
      minitest: [
        { id: "tw1", type: "calcul", niveau: "revision", gen: () => { const F = pick([10, 20, 40, 50, 100]), d = pick([2, 5, 10, 20]), th = pick([0, 60, 90, 120, 180]); const W = F * d * COS[th]; return { enonce: `Une force constante de ${F} N fait un angle de ${th}° avec un déplacement rectiligne de ${d} m. Calcule son travail (en J).`, reponse: rep(W), unite: "J", explication: `W = F × AB × cos θ = ${F} × ${d} × cos ${th}° = ${F} × ${d} × (${num(COS[th])}) = ${num(W)} J. ${W > 0 ? "Travail moteur." : W < 0 ? "Travail résistant." : "Force perpendiculaire : travail nul."}` }; } },
        { id: "tw2", type: "calcul", niveau: "revision", gen: () => { const m = pick([0.5, 1, 2, 5, 10]); let zA = R(0, 20), zB = R(0, 20); if (zA === zB) zB = zA + 3; const W = m * G0 * (zA - zB); return { enonce: `Un objet de ${num(m)} kg passe de l'altitude z_{A} = ${zA} m à l'altitude z_{B} = ${zB} m (axe z vers le haut, g = 9,8 m·s^{−2}). Calcule le travail de son poids (en J).`, reponse: rep(W), unite: "J", explication: `W = mg(z_{A} − z_{B}) = ${num(m)} × 9,8 × (${zA} − ${zB}) = ${num(W)} J. ${W > 0 ? "L'objet descend : travail moteur." : "L'objet monte : travail résistant."}` }; } },
        { id: "tw3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Le travail de la tension du fil d'un pendule simple est :", options: ["nul", "toujours positif", "toujours négatif", "égal à mgL"], correct: 0, explication: "La tension est dirigée le long du fil, perpendiculaire à la vitesse (mouvement circulaire) : P = T⃗ · v⃗ = 0.", pourquoi: { 3: "mgL a la dimension d'un travail, mais la tension ne travaille pas." } },
          { enonce: "Unité de la puissance d'une force :", options: ["le watt (J·s^{−1})", "le joule", "le newton", "le J·s"], correct: 0, explication: "P = {{δW|dt}} : des joules par seconde, donc des watts.", pourquoi: { 1: "Le joule est l'unité du travail." } },
        ] },
      ],
    },
    {
      id: "tec",
      titre: "Théorème de l'énergie cinétique",
      cartes: [
        [
          { t: "def", x: "[r]Énergie cinétique[/r] d'un point de masse m et de vitesse v : E_{c} = {{1/2}} m v^{2} (en J)." },
          { t: "def", x: "[r]Théorème de l'énergie cinétique[/r] (référentiel galiléen) : entre deux instants, [o]ΔE_{c} = E_{c}(B) − E_{c}(A) = Σ W_{A→B}(F⃗)[/o], la somme portant sur toutes les forces." },
          { t: "def", x: "[r]Théorème de la puissance cinétique[/r] : {{dE_{c}|dt}} = Σ P(F⃗)." },
          { t: "expl", x: "D'où vient-il ? On multiplie m {{dv⃗|dt}} = Σ F⃗ scalairement par v⃗ : à gauche on obtient {{d|dt}}({{1/2}} m v^{2}), à droite la somme des puissances. C'est donc la deuxième loi « projetée sur la vitesse »." },
        ],
        [
          { t: "expl", x: "Avantage : une seule équation, sans projection. Limite : elle ne donne qu'une inconnue (souvent une vitesse ou une distance), pas la trajectoire complète." },
          { t: "formule", x: "Exemple : une voiture de 1000 kg roulant à 20 m·s^{−1} freine jusqu'à l'arrêt. ΔE_{c} = 0 − {{1/2}} × 1000 × 20^{2} = −200 kJ : c'est le travail des forces de freinage." },
          { t: "expl", x: "Avec une force de freinage constante F, la distance d'arrêt vérifie −F d = −{{1/2}} m v^{2}, donc d = {{m v^{2}|2F}} : à vitesse double, la distance de freinage est **quatre fois** plus grande." },
        ],
      ],
      minitest: [
        { id: "tc1", type: "calcul", niveau: "revision", gen: () => { const m = pick([0.5, 2, 4, 10, 1000, 1500]), v = pick([2, 3, 4, 5, 10, 20]); return { enonce: `Calcule l'énergie cinétique (en J) d'un objet de ${num(m)} kg qui va à ${v} m·s^{−1}.`, reponse: rep(0.5 * m * v * v), unite: "J", explication: `E_{c} = {{1/2}} m v^{2} = 0,5 × ${num(m)} × ${v}^{2} = ${num(0.5 * m * v * v)} J.` }; } },
        { id: "tc2", type: "calcul", niveau: "revision", gen: () => { const m = pick([800, 1000, 1200, 1500]), v = pick([10, 20, 30]), F = pick([2000, 4000, 5000, 8000]); const d = (m * v * v) / (2 * F); return { enonce: `Une voiture de ${m} kg roulant à ${v} m·s^{−1} freine avec une force constante de ${F} N (route horizontale). Calcule sa distance d'arrêt (en m).`, reponse: rep(d), unite: "m", explication: `Théorème de l'énergie cinétique : 0 − {{1/2}} m v^{2} = −F d (le poids et la réaction normale ne travaillent pas). d = {{m v^{2}|2F}} = {{${m} × ${v * v}|${2 * F}}} = ${num(d)} m.` }; } },
        { id: "tc3", type: "vf", niveau: "revision", variants: [
          { enonce: "Si on double la vitesse d'une voiture, son énergie cinétique double.", reponse: false, explication: "E_{c} est proportionnelle à v^{2} : elle est multipliée par 4." },
          { enonce: "Le théorème de l'énergie cinétique s'applique dans un référentiel galiléen.", reponse: true, explication: "Il découle de la deuxième loi de Newton, qui suppose un référentiel galiléen." },
          { enonce: "Pour un objet qui tourne à vitesse constante sur un cercle, la somme des puissances des forces est nulle.", reponse: true, explication: "v constante donc E_{c} constante : {{dE_{c}|dt}} = Σ P = 0, même si la somme des forces n'est pas nulle." },
        ] },
      ],
    },
    {
      id: "potentielle",
      titre: "Forces conservatives et énergie potentielle",
      cartes: [
        [
          { t: "def", x: "Une force est [r]conservative[/r] si son travail entre A et B ne dépend pas du chemin suivi. On peut alors lui associer une [r]énergie potentielle[/r] E_{p} telle que [o]W_{A→B} = E_{p}(A) − E_{p}(B) = −ΔE_{p}[/o]." },
          { t: "expl", x: "Lien force-énergie : δW = −dE_{p}. À une dimension, [o]F_{x} = −{{dE_{p}|dx}}[/o] ; en général F⃗ = −grad⃗ E_{p}. La force est dirigée vers les E_{p} décroissantes." },
          { t: "expl", x: "E_{p} est définie à une constante près : on choisit librement l'origine (le « zéro »). Seules les **différences** d'énergie potentielle ont un sens physique." },
        ],
        [
          { t: "cases", items: ["Pesanteur (z vers le haut) : E_{p} = mgz", "Ressort (raideur k, longueur à vide ℓ_{0}) : E_{p} = {{1/2}} k (ℓ − ℓ_{0})^{2}", "Gravitation (masse M au centre, distance r) : E_{p} = −{{G M m|r}}", "Électrostatique (charge q, potentiel V) : E_{p} = qV", "Frottements : non conservatifs, pas d'énergie potentielle"] },
          { t: "formule", x: "Exemple : un ressort de raideur 200 N·m^{−1} comprimé de 5 cm stocke E_{p} = 0,5 × 200 × 0,05^{2} = 0,25 J." },
          { t: "expl", x: "Vérification sur le poids : F_{z} = −{{d(mgz)|dz}} = −mg. On retrouve bien une force vers le bas." },
        ],
      ],
      minitest: [
        { id: "ep1", type: "calcul", niveau: "revision", gen: () => { const k = pick([20, 50, 100, 200, 400, 1000]), dl = pick([1, 2, 5, 10, 20]); return { enonce: `Un ressort de raideur k = ${k} N·m^{−1} est allongé de ${dl} cm. Calcule son énergie potentielle élastique (en J), avec E_{p} = 0 pour le ressort à vide.`, reponse: rep(0.5 * k * (dl / 100) ** 2), unite: "J", explication: `E_{p} = {{1/2}} k (ℓ − ℓ_{0})^{2} = 0,5 × ${k} × ${num(dl / 100)}^{2} = ${num(0.5 * k * (dl / 100) ** 2)} J (allongement converti en mètres).` }; } },
        { id: "ep2", type: "qcm", niveau: "revision", gen: () => { const a = pick([2, 3, 5, 10]); return { enonce: `L'énergie potentielle d'un point vaut E_{p}(x) = ${a} x^{2} (unités SI). Quelle est la force F_{x} ?`, options: [`F_{x} = −${2 * a} x`, `F_{x} = ${2 * a} x`, `F_{x} = −${a} x^{2}`, `F_{x} = ${a} x`], correct: 0, explication: `F_{x} = −{{dE_{p}|dx}} = −${2 * a} x : une force de rappel vers x = 0 (comme un ressort de raideur ${2 * a} N·m^{−1}).`, pourquoi: { 1: "Il manque le signe moins : la force va vers les E_{p} décroissantes.", 2: "Il faut dériver E_{p}, pas seulement changer son signe." } }; } },
        { id: "ep3", type: "vf", niveau: "revision", variants: [
          { enonce: "Le travail d'une force de frottement dépend du chemin suivi.", reponse: true, explication: "W = −f ℓ dépend de la longueur ℓ du trajet : le frottement n'est pas conservatif." },
          { enonce: "Avec un axe z orienté vers le bas, l'énergie potentielle de pesanteur s'écrit mgz.", reponse: false, explication: "Avec z vers le bas, E_{p} = −mgz (+ constante) : l'énergie potentielle diminue quand on descend." },
          { enonce: "On peut ajouter une constante à une énergie potentielle sans rien changer à la physique.", reponse: true, explication: "Seules les différences E_{p}(A) − E_{p}(B) interviennent, et F_{x} = −{{dE_{p}|dx}} ne change pas." },
        ] },
      ],
    },
    {
      id: "mecanique",
      titre: "Énergie mécanique : conservation ou non",
      cartes: [
        [
          { t: "def", x: "[r]Énergie mécanique[/r] : E_{m} = E_{c} + E_{p}, où E_{p} regroupe les énergies potentielles de toutes les forces conservatives." },
          { t: "def", x: "[r]Théorème de l'énergie mécanique[/r] (référentiel galiléen) : [o]ΔE_{m} = W(forces non conservatives)[/o]. En puissance : {{dE_{m}|dt}} = P(forces non conservatives)." },
          { t: "cases", items: ["Si les forces non conservatives ne travaillent pas (ou sont absentes) : E_{m} se **conserve**", "Avec des frottements : E_{m} **diminue** (W < 0), l'énergie perdue part en chaleur", "Un moteur peut au contraire augmenter E_{m}"] },
        ],
        [
          { t: "figure", svg: FIG_PENDULE_E, legende: "La masse descend de h = L(1 − cos θ₀) entre le lâcher et le point bas." },
          { t: "expl", x: "Pendule lâché sans vitesse depuis θ_{0} : la tension ne travaille pas, E_{m} se conserve. Entre le lâcher et le point bas : {{1/2}} m v^{2} = mgh, donc [o]v = √(2gL(1 − cos θ_{0}))[/o]." },
          { t: "formule", x: "Exemple : L = 5,0 m, θ_{0} = 60°, g = 9,8 m·s^{−2} : v = √(2 × 9,8 × 5,0 × 0,5) = √49 = 7,0 m·s^{−1}." },
          { t: "expl", x: "Astuce : dériver E_{m} = constante par rapport au temps redonne l'équation du mouvement. Pour le pendule : {{1/2}} m L^{2} θ̇^{2} + mgL(1 − cos θ) = cte donne θ̈ + {{g/L}} sin θ = 0." },
        ],
      ],
      minitest: [
        { id: "me1", type: "calcul", niveau: "revision", gen: () => { const [h, v0, v] = pick([[22.5, 20, 29], [22.5, 28, 35], [40, 21, 35], [2.5, 24, 25], [40, 45, 53]]); return { enonce: `Une luge passe au sommet d'une bosse à ${v0} m·s^{−1}, puis descend de ${num(h)} m sans frottement (g = 9,8 m·s^{−2}). Calcule sa vitesse en bas (en m·s^{−1}).`, reponse: `${v}`, unite: "m·s⁻¹", explication: `Conservation de E_{m} : {{1/2}} m v^{2} = {{1/2}} m v_{0}^{2} + mgh, donc v = √(v_{0}^{2} + 2gh) = √(${v0 * v0} + ${num(2 * G0 * h)}) = √${v * v} = ${v} m·s^{−1}. Piège : on n'ajoute pas les vitesses, on ajoute les énergies.` }; } },
        { id: "me2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Vitesse au point bas d'un pendule simple lâché sans vitesse depuis l'angle θ_{0} :", options: ["√(2gL(1 − cos θ_{0}))", "√(2gL cos θ_{0})", "√(2gL)", "√(gL sin θ_{0})"], correct: 0, explication: "La masse descend de h = L − L cos θ_{0} ; E_{m} se conserve, donc v = √(2gh).", pourquoi: { 1: "L cos θ_{0} est la hauteur sous O au départ, pas la hauteur de chute.", 2: "Ce serait le cas pour θ_{0} = 90° seulement." } },
          { enonce: "Un palet glisse sur une table horizontale avec frottement. Son énergie mécanique :", options: ["diminue", "se conserve", "augmente", "est nulle"], correct: 0, explication: "Le frottement a un travail négatif : ΔE_{m} = W_{frottement} < 0.", pourquoi: { 1: "Elle ne se conserve que si les forces non conservatives ne travaillent pas." } },
        ] },
        { id: "me3", type: "vf", niveau: "revision", variants: [
          { enonce: "Sur une piste sans frottement, la vitesse en bas ne dépend pas de la forme de la piste, seulement de la hauteur de descente.", reponse: true, explication: "La réaction ne travaille pas ; E_{m} se conserve : v^{2} = v_{0}^{2} + 2gh." },
          { enonce: "Si l'énergie mécanique se conserve, l'énergie cinétique se conserve aussi.", reponse: false, explication: "E_{c} et E_{p} s'échangent : c'est seulement leur somme qui reste constante." },
        ] },
      ],
    },
    {
      id: "graphe",
      titre: "Lire un graphe d'énergie potentielle",
      cartes: [
        [
          { t: "intro", x: "Mouvement conservatif à une dimension : E_{m} = {{1/2}} m ẋ^{2} + E_{p}(x) est constante. Comme E_{c} ≥ 0, on a toujours [o]E_{p}(x) ≤ E_{m}[/o]." },
          { t: "cases", items: ["Zone permise : là où la courbe E_{p}(x) est sous la droite horizontale E_{m}", "Point de rebroussement : E_{p}(x) = E_{m}, la vitesse s'annule et change de sens", "Vitesse ailleurs : v = √({{2(E_{m} − E_{p}(x))|m}})"] },
          { t: "figure", svg: FIG_PROFIL, legende: "Avec Em₁, le point reste piégé dans le puits entre deux points de rebroussement ; avec Em₂, il passe les barrières." },
        ],
        [
          { t: "def", x: "[r]État lié[/r] : le mouvement reste dans une zone bornée (le point est « piégé » dans un puits de potentiel). [r]État de diffusion[/r] : le point peut partir aussi loin qu'il veut." },
          { t: "def", x: "Une [r]barrière de potentiel[/r] est un maximum local de E_{p}. Elle est franchie seulement si E_{m} est supérieure à sa hauteur." },
          { t: "formule", x: "Exemple : m = 2,0 kg, E_{m} = 10 J et E_{p}(x_{1}) = 1 J. En x_{1} : v = √({{2 × 9|2,0}}) = 3,0 m·s^{−1}." },
        ],
      ],
      minitest: [
        { id: "gr1", type: "calcul", niveau: "revision", gen: () => { const m = pick([0.5, 2, 8]), v = R(1, 6); const dE = (m * v * v) / 2; const Ep = R(-3, 5); return { enonce: `Mouvement conservatif d'une masse m = ${num(m)} kg : E_{m} = ${num(Ep + dE)} J. En un point x_{1}, E_{p}(x_{1}) = ${num(Ep)} J. Calcule la vitesse en x_{1} (en m·s^{−1}).`, reponse: `${v}`, unite: "m·s⁻¹", explication: `E_{c} = E_{m} − E_{p} = ${num(dE)} J, donc v = √({{2E_{c}|m}}) = √({{${num(2 * dE)}|${num(m)}}}) = ${v} m·s^{−1}.` }; } },
        { id: "gr2", type: "qcm", niveau: "revision", variants: [
          { enonce: "En un point de rebroussement d'un mouvement conservatif à une dimension :", options: ["E_{p} = E_{m} et la vitesse est nulle", "E_{p} est minimale", "la force est nulle", "E_{c} est maximale"], correct: 0, explication: "E_{c} = E_{m} − E_{p} = 0 : la vitesse s'annule et le mouvement repart en sens inverse.", pourquoi: { 2: "La force est nulle à une position d'équilibre, pas à un point de rebroussement (en général).", 3: "E_{c} est maximale là où E_{p} est minimale." } },
          { enonce: "Un point est dans un puits de potentiel entouré de deux barrières de hauteur 5 J. Son énergie mécanique vaut 3 J. Son état est :", options: ["lié", "de diffusion", "impossible", "immobile forcément"], correct: 0, explication: "E_{m} = 3 J < 5 J : il ne franchit pas les barrières, il reste piégé (état lié).", pourquoi: { 1: "Il faudrait E_{m} supérieure à la hauteur des barrières.", 3: "Il oscille entre deux points de rebroussement ; il n'est immobile que si E_{m} vaut le minimum de E_{p}." } },
        ] },
        { id: "gr3", type: "vf", niveau: "revision", variants: [
          { enonce: "Dans un mouvement conservatif, le point ne peut pas aller dans une zone où E_{p}(x) > E_{m}.", reponse: true, explication: "Il faudrait une énergie cinétique négative, impossible." },
          { enonce: "La vitesse est maximale là où l'énergie potentielle est maximale.", reponse: false, explication: "E_{c} = E_{m} − E_{p} : la vitesse est maximale là où E_{p} est **minimale**." },
        ] },
      ],
    },
    {
      id: "equilibre",
      titre: "Équilibre, stabilité et petites oscillations",
      cartes: [
        [
          { t: "def", x: "x_{e} est une [r]position d'équilibre[/r] si la force y est nulle : [o]{{dE_{p}|dx}}(x_{e}) = 0[/o] (tangente horizontale)." },
          { t: "cases", items: ["Minimum de E_{p} ({{d^{2}E_{p}|dx^{2}}} > 0) : équilibre **stable**, la force ramène vers x_{e}", "Maximum de E_{p} ({{d^{2}E_{p}|dx^{2}}} < 0) : équilibre **instable**, la force éloigne de x_{e}"] },
          { t: "figure", svg: FIG_DOUBLE, legende: "Double puits : deux équilibres stables (±a), un instable (0)." },
        ],
        [
          { t: "expl", x: "Près d'un minimum, E_{p}(x) ≈ E_{p}(x_{e}) + {{1/2}} K (x − x_{e})^{2} avec K = {{d^{2}E_{p}|dx^{2}}}(x_{e}). C'est l'énergie d'un ressort de raideur K : les petits mouvements sont **harmoniques**." },
          { t: "formule", x: "ω_{0} = √({{K|m}}) avec K = {{d^{2}E_{p}|dx^{2}}}(x_{e})" },
          { t: "formule", x: "Exemple : E_{p}(x) = x^{3} − 3x (SI), m = 1,5 kg. E_{p}'(x) = 3x^{2} − 3 = 0 pour x = ±1. E_{p}''(x) = 6x : x = 1 stable (K = 6), x = −1 instable. ω_{0} = √({{6|1,5}}) = 2 rad·s^{−1}." },
          { t: "expl", x: "Vérification avec le ressort : E_{p} = {{1/2}} k x^{2} donne K = k et ω_{0} = √({{k/m}}), le résultat connu." },
        ],
      ],
      minitest: [
        { id: "eq1", type: "calcul", niveau: "revision", gen: () => { const b = pick([1, 2, 3, 4]); const s = Math.random() < 0.5 ? 1 : -1; return { enonce: `E_{p}(x) = ${s < 0 ? "−" : ""}x^{3} ${s < 0 ? "+" : "−"} ${3 * b * b} x (unités SI). Donne l'abscisse de la position d'équilibre **stable**.`, reponse: `${s * b}`, unite: "m", explication: `E_{p}'(x) = ${s < 0 ? "−" : ""}3x^{2} ${s < 0 ? "+" : "−"} ${3 * b * b} = 0 donne x = ±${b}. E_{p}''(x) = ${s < 0 ? "−" : ""}6x est positive en x = ${num(s * b)} : c'est le minimum, donc l'équilibre stable.` }; } },
        { id: "eq2", type: "calcul", niveau: "revision", gen: () => { const w = pick([2, 4, 5, 10]), m = pick([0.1, 0.2, 0.5, 1, 2]); const K = m * w * w; return { enonce: `Au voisinage d'un équilibre stable, {{d^{2}E_{p}|dx^{2}}}(x_{e}) = ${num(K)} N·m^{−1}. La masse vaut ${num(m)} kg. Calcule la pulsation des petites oscillations (en rad·s^{−1}).`, reponse: `${w}`, unite: "rad·s⁻¹", explication: `ω_{0} = √({{K|m}}) = √({{${num(K)}|${num(m)}}}) = √${w * w} = ${w} rad·s^{−1}.` }; } },
        { id: "eq3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Une position d'équilibre qui correspond à un maximum de E_{p} est :", options: ["instable", "stable", "impossible", "un point de rebroussement"], correct: 0, explication: "Si on s'écarte un peu, la force pousse vers les E_{p} décroissantes, donc s'éloigne de l'équilibre.", pourquoi: { 1: "Stable correspond à un minimum." } },
          { enonce: "Pour un pendule (E_{p} = mgL(1 − cos θ)), la position θ = π (masse en haut, tige rigide) est :", options: ["un équilibre instable", "un équilibre stable", "pas un équilibre", "un état de diffusion"], correct: 0, explication: "{{dE_{p}|dθ}} = mgL sin θ s'annule en π, et E_{p} y est maximale (2mgL).", pourquoi: { 2: "sin π = 0 : la dérivée est nulle, c'est bien un équilibre." } },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Skieur et frottements",
      enonce: [
        { t: "texte", x: "Un skieur de masse m = 80 kg part sans vitesse en haut d'une piste de longueur ℓ = 200 m et de dénivelé h = 40 m. Il arrive en bas à v = 20 m·s^{−1}. g = 9,8 m·s^{−2}." },
        { t: "texte", x: "1) Quelle serait sa vitesse en bas sans frottement ?\n2) Calcule le travail des forces de frottement.\n3) On modélise les frottements par une force de norme f constante, opposée à la vitesse. Calcule f." },
      ],
      corrige: [
        { t: "expl", x: "1) Sans frottement, la réaction de la piste ne travaille pas, E_{m} se conserve : {{1/2}} m v^{2} = mgh, donc v = √(2gh) = √(2 × 9,8 × 40) = √784 = 28 m·s^{−1}." },
        { t: "expl", x: "2) Théorème de l'énergie mécanique : W_{f} = ΔE_{m} = ({{1/2}} m v^{2} + 0) − (0 + mgh) = 0,5 × 80 × 400 − 80 × 9,8 × 40." },
        { t: "formule", x: "W_{f} = 16 000 − 31 360 = −15 360 J ≈ −15 kJ" },
        { t: "expl", x: "3) W_{f} = −f ℓ, donc f = {{15 360|200}} ≈ 77 N." },
        { t: "texte", x: "Vérification : W_{f} < 0 (frottement résistant) et la vitesse réelle (20 m·s^{−1}) est bien inférieure à 28 m·s^{−1}. Près de la moitié de l'énergie potentielle a été dissipée." },
      ],
    },
    {
      titre: "Exercice 2 — Pendule : vitesse et tension",
      enonce: [
        { t: "texte", x: "Un pendule simple (L = 5,0 m, m = 2,0 kg) est lâché sans vitesse depuis θ_{0} = 60°. g = 9,8 m·s^{−2}." },
        { t: "figure", svg: FIG_PENDULE_E, legende: "Hauteur de chute h = L(1 − cos θ₀)." },
        { t: "texte", x: "1) Calcule la vitesse au point le plus bas.\n2) Calcule la tension du fil en ce point (deuxième loi de Newton en base polaire).\n3) Montre que, de façon générale, cette tension vaut mg(3 − 2 cos θ_{0})." },
      ],
      corrige: [
        { t: "expl", x: "1) La tension ne travaille pas (perpendiculaire à la vitesse) : E_{m} se conserve. h = L(1 − cos 60°) = 2,5 m, donc v = √(2gh) = √49 = 7,0 m·s^{−1}." },
        { t: "expl", x: "2) Au point bas, sur u⃗_{r} (dirigé de O vers la masse) : −m {{v^{2}|L}} = mg − T, donc T = mg + m {{v^{2}|L}} = 2,0 × 9,8 + 2,0 × {{49|5,0}} = 19,6 + 19,6 = 39,2 N." },
        { t: "expl", x: "3) Avec v^{2} = 2gL(1 − cos θ_{0}) : T = mg + 2mg(1 − cos θ_{0}) = mg(3 − 2 cos θ_{0})." },
        { t: "formule", x: "T_{bas} = mg(3 − 2 cos θ_{0}) ; ici 2mg = 39,2 N" },
        { t: "texte", x: "Vérification : pour θ_{0} = 0 (pas de mouvement), on retrouve T = mg." },
      ],
    },
    {
      titre: "Exercice 3 — Lanceur à ressort",
      enonce: [
        { t: "texte", x: "Un ressort vertical de raideur k = 400 N·m^{−1} est comprimé de 10 cm par une bille de masse m = 50 g posée dessus. On lâche : la bille est lancée vers le haut. On néglige l'air ; g = 9,8 m·s^{−2}." },
        { t: "texte", x: "1) Calcule l'énergie stockée dans le ressort comprimé.\n2) Calcule la hauteur maximale atteinte, mesurée depuis la position de départ (ressort comprimé).\n3) Calcule la vitesse de la bille quand elle quitte le ressort (ressort revenu à sa longueur à vide)." },
      ],
      corrige: [
        { t: "expl", x: "1) E_{p,él} = {{1/2}} k (Δℓ)^{2} = 0,5 × 400 × 0,10^{2} = 2,0 J." },
        { t: "expl", x: "2) Seules des forces conservatives travaillent : E_{m} se conserve. Au départ : E_{c} = 0, E_{p,él} = 2,0 J, E_{pp} = 0. Au sommet : E_{c} = 0, ressort à vide, E_{pp} = mgH. Donc mgH = 2,0 J." },
        { t: "formule", x: "H = {{2,0|0,050 × 9,8}} ≈ 4,1 m" },
        { t: "expl", x: "3) Quand la bille quitte le ressort, elle est montée de 0,10 m : {{1/2}} m v^{2} = 2,0 − 0,050 × 9,8 × 0,10 = 2,0 − 0,049 = 1,951 J, donc v = √({{2 × 1,951|0,050}}) ≈ 8,8 m·s^{−1}." },
        { t: "texte", x: "Vérification : depuis ce point, la bille monte encore de {{v^{2}|2g}} ≈ 3,98 m, et 3,98 + 0,10 ≈ 4,1 m : cohérent avec la question 2." },
      ],
    },
    {
      titre: "Exercice 4 — Double puits de potentiel",
      enonce: [
        { t: "texte", x: "Un point de masse m = 1,0 kg se déplace sur un axe avec E_{p}(x) = E_{0} [({{x/a}})^{4} − 2({{x/a}})^{2}], où E_{0} = 2,0 J et a = 0,50 m. Seule cette force agit." },
        { t: "figure", svg: FIG_DOUBLE, legende: "Allure de Ep(x) et deux niveaux d'énergie mécanique." },
        { t: "texte", x: "1) Trouve les positions d'équilibre et leur stabilité.\n2) Calcule la pulsation des petites oscillations autour d'un équilibre stable.\n3) Décris le mouvement si E_{m} = −1,0 J, puis si E_{m} = +1,0 J (donne les points de rebroussement dans ce dernier cas)." },
      ],
      corrige: [
        { t: "expl", x: "1) {{dE_{p}|dx}} = E_{0}({{4x^{3}|a^{4}}} − {{4x|a^{2}}}) = {{4E_{0} x|a^{4}}}(x^{2} − a^{2}) : nulle en x = 0 et x = ±a." },
        { t: "expl", x: "{{d^{2}E_{p}|dx^{2}}} = E_{0}({{12x^{2}|a^{4}}} − {{4|a^{2}}}). En 0 : −{{4E_{0}|a^{2}}} < 0, équilibre **instable**. En ±a : {{8E_{0}|a^{2}}} > 0, équilibres **stables**." },
        { t: "expl", x: "2) K = {{8E_{0}|a^{2}}} = {{8 × 2,0|0,25}} = 64 N·m^{−1}, donc ω_{0} = √({{64|1,0}}) = 8,0 rad·s^{−1}." },
        { t: "expl", x: "3) E_{p}(±a) = −E_{0} = −2,0 J et E_{p}(0) = 0. Si E_{m} = −1,0 J : E_{m} < 0, le point ne franchit pas la barrière en x = 0 ; il oscille dans **un seul** puits (état lié)." },
        { t: "expl", x: "Si E_{m} = +1,0 J > 0 : il franchit la barrière et va d'un puits à l'autre. Rebroussement : u^{2} − 2u = 0,5 avec u = ({{x/a}})^{2}, soit u = 1 + √1,5 ≈ 2,22 et x = ±a√2,22 ≈ ±0,75 m. Mouvement borné : état lié encore." },
        { t: "texte", x: "Vérification : E_{p}(0,75 m) = 2,0 × (4,95 − 4,45) ≈ 1,0 J = E_{m}, c'est bien un point de rebroussement." },
      ],
    },
  ],
  testFinal: [
    { id: "nf1", type: "calcul", niveau: "comprehension", gen: () => { const m = pick([800, 1000, 1200, 1500]), v = pick([10, 15, 20, 25, 30]), d = pick([20, 25, 40, 50, 100]); const F = (m * v * v) / (2 * d); return { enonce: `Une voiture de ${m} kg roulant à ${v} m·s^{−1} s'arrête sur ${d} m (route horizontale). En supposant la force de freinage constante, calcule sa norme (en N).`, reponse: rep(F), unite: "N", explication: `Théorème de l'énergie cinétique : 0 − {{1/2}} m v^{2} = −F d, donc F = {{m v^{2}|2d}} = {{${m} × ${v * v}|${2 * d}}} = ${num(F)} N.` }; } },
    { id: "nf2", type: "calcul", niveau: "comprehension", gen: () => { let m, h, v; do { m = pick([2, 5, 10]); h = pick([1, 2, 5]); v = pick([2, 3, 4, 5, 6]); } while (G0 * h <= (v * v) / 2); const W = 0.5 * m * v * v - m * G0 * h; return { enonce: `Un objet de ${m} kg part sans vitesse du haut d'une rampe de hauteur ${h} m et arrive en bas à ${v} m·s^{−1} (g = 9,8 m·s^{−2}). Calcule le travail des frottements (en J).`, reponse: rep(W), unite: "J", explication: `W_{frott} = ΔE_{m} = {{1/2}} m v^{2} − mgh = ${num(0.5 * m * v * v)} − ${num(m * G0 * h)} = ${num(W)} J (négatif : travail résistant).` }; } },
    { id: "nf3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles affirmations sont vraies ?", options: ["Le travail du poids ne dépend que des altitudes de départ et d'arrivée", "Une force perpendiculaire à la vitesse ne travaille pas", "Le travail d'une force de frottement est indépendant du chemin", "Si Σ F⃗ = 0⃗, l'énergie mécanique se conserve forcément"], correct: [0, 1], explication: "W_{poids} = mg(z_{A} − z_{B}) ; P = F⃗ · v⃗ = 0 si F⃗ ⊥ v⃗.", pourquoi: { 2: "Il dépend de la longueur parcourue : W = −f ℓ.", 3: "Contre-exemple : une caisse poussée à vitesse constante sur un sol avec frottement ; ΣF⃗ = 0⃗ mais le frottement dissipe de l'énergie (compensée par la poussée qui n'est pas conservative). Une bille qui tombe à vitesse limite perd aussi de l'énergie mécanique." } },
      { enonce: "Mouvement conservatif à une dimension. Quelles affirmations sont vraies ?", options: ["La vitesse est maximale là où E_{p} est minimale", "Aux points de rebroussement, E_{p} = E_{m}", "À une position d'équilibre stable, E_{p} est maximale", "Un état lié peut être une oscillation entre deux points de rebroussement"], correct: [0, 1, 3], explication: "E_{c} = E_{m} − E_{p} ; aux points de rebroussement E_{c} = 0 ; un point piégé dans un puits oscille entre deux points de rebroussement.", pourquoi: { 2: "Un équilibre stable correspond à un minimum de E_{p}." } },
    ] },
    { id: "nf4", type: "calcul", niveau: "comprehension", gen: () => { const m = pick([0.1, 0.2, 0.5, 1, 2]), c = pick([0.5, 0, 0.8, 0.9, 0.6]); const T = m * G0 * (3 - 2 * c); return { enonce: `Un pendule simple de masse ${num(m)} kg est lâché sans vitesse depuis un angle θ_{0} tel que cos θ_{0} = ${num(c)}. Calcule la tension du fil au point le plus bas (en N), avec g = 9,8 m·s^{−2}.`, reponse: rep(T), unite: "N", explication: `Énergie : v^{2} = 2gL(1 − cos θ_{0}). Newton sur u⃗_{r} : T = mg + {{m v^{2}|L}} = mg(3 − 2 cos θ_{0}) = ${num(m)} × 9,8 × (3 − ${num(2 * c)}) = ${num(T)} N. La longueur L n'intervient pas !` }; } },
    { id: "nf5", type: "calcul", niveau: "comprehension", gen: () => { const [k, m, r] = pick([[400, 0.25, 40], [100, 0.25, 20], [900, 0.25, 60], [100, 1, 10], [400, 1, 20], [250, 0.1, 50]]); const dl = pick([0.05, 0.1, 0.2]); return { enonce: `Un ressort horizontal (k = ${k} N·m^{−1}) comprimé de ${num(dl * 100)} cm propulse un palet de ${num(m)} kg sur une table horizontale sans frottement. Calcule la vitesse du palet quand il quitte le ressort (en m·s^{−1}).`, reponse: rep(r * dl), unite: "m·s⁻¹", explication: `Conservation de E_{m} : {{1/2}} k Δℓ^{2} = {{1/2}} m v^{2}, donc v = Δℓ √({{k/m}}) = ${num(dl)} × √${num(k / m)} = ${num(dl)} × ${r} = ${num(r * dl)} m·s^{−1}.` }; } },
    { id: "nf6", type: "calcul", niveau: "comprehension", gen: () => { const w = pick([2, 4, 5, 8, 10]), a = pick([0.5, 1, 2]), m = pick([0.5, 1, 2]); const E0 = (w * w * m * a * a) / 8; return { enonce: `E_{p}(x) = E_{0} [({{x/a}})^{4} − 2({{x/a}})^{2}] avec E_{0} = ${num(E0)} J et a = ${num(a)} m ; la masse vaut ${num(m)} kg. Calcule la pulsation des petites oscillations autour de x = a (en rad·s^{−1}).`, reponse: `${w}`, unite: "rad·s⁻¹", explication: `{{d^{2}E_{p}|dx^{2}}} = E_{0}({{12x^{2}|a^{4}}} − {{4|a^{2}}}), qui vaut K = {{8E_{0}|a^{2}}} = ${num((8 * E0) / (a * a))} N·m^{−1} en x = a. ω_{0} = √({{K|m}}) = √${num((8 * E0) / (a * a) / m)} = ${w} rad·s^{−1}.` }; } },
    { id: "nf7", type: "qcm", niveau: "comprehension", gen: () => { const U0 = R(2, 5), U1 = R(3, 6); const cas = pick(["sous", "puits", "dessus"]); const Em = cas === "sous" ? -U0 - R(1, 3) : cas === "puits" ? R(-U0 + 1, U1 - 1) : U1 + R(1, 4); return { enonce: `E_{p}(x) a un minimum −${U0} J en x = 0, deux barrières de hauteur ${U1} J en x = ±a, et tend vers 0 à l'infini. Un point est lâché près de x = 0 avec une énergie mécanique de ${num(Em)} J. Quel est son état ?`, options: ["état lié : il oscille dans le puits", "état de diffusion : il franchit une barrière et part à l'infini", "situation impossible", "il reste immobile en x = 0"], correct: cas === "sous" ? 2 : cas === "puits" ? 0 : 1, explication: cas === "sous" ? `E_{m} = ${num(Em)} J est inférieure au minimum de E_{p} (−${U0} J) : il faudrait E_{c} < 0, c'est impossible.` : cas === "puits" ? `−${U0} J < E_{m} = ${num(Em)} J < ${U1} J : il ne franchit pas les barrières, il oscille entre deux points de rebroussement (état lié).` : `E_{m} = ${num(Em)} J > ${U1} J : il passe la barrière, puis E_{p} < E_{m} jusqu'à l'infini, il s'éloigne indéfiniment (état de diffusion).`, pourquoi: { 3: "Il n'est immobile que si E_{m} vaut exactement le minimum de E_{p}." } }; } },
    { id: "nf8", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Le théorème de l'énergie cinétique permet de trouver la vitesse sans connaître la forme exacte de la trajectoire, si l'on sait calculer les travaux.", reponse: true, explication: "C'est son grand avantage : une équation scalaire, sans projection." },
      { enonce: "Pour une balle qui monte puis redescend dans l'air (avec frottement), elle repasse au point de lancement avec la même vitesse qu'au départ.", reponse: false, explication: "Le frottement fait perdre de l'énergie mécanique sur tout le trajet : elle revient moins vite." },
      { enonce: "Si E_{p}(x) = {{1/2}} k x^{2} + mgx (ressort vertical, axe vers le haut), la position d'équilibre est x_{e} = −{{mg|k}}.", reponse: true, explication: "{{dE_{p}|dx}} = kx + mg = 0 donne x_{e} = −{{mg|k}} : le ressort est comprimé par le poids, et K = k donc ω_{0} = √({{k/m}}) reste inchangée." },
      { enonce: "Une position où la force est nulle et où E_{p} est maximale est un équilibre stable.", reponse: false, explication: "Maximum de E_{p} : équilibre instable (la force éloigne le point dès qu'il s'écarte)." },
    ] },
  ],
  verifications: [
    "Formules (TEC, conservation de Em, tension mg(3 − 2cos θ₀), petites oscillations ω₀ = √(Ep''/m)) vérifiées par intégration numérique (script Python : pendule, double puits, ressort).",
    "Exercices recalculés par script : 28 m·s⁻¹, −15 360 J, f = 76,8 N (ex. 1) ; 7,0 m·s⁻¹ et 39,2 N (ex. 2) ; 2,0 J, H = 4,08 m, v = 8,83 m·s⁻¹ (ex. 3) ; ω₀ = 8 rad·s⁻¹, rebroussement ±0,746 m (ex. 4).",
    "Triplets (h, v₀, v) de la question me1 choisis pour que v₀² + 2gh soit un carré parfait (vérifié par script).",
    "Chaque générateur de question tiré 500 fois et sa réponse comparée à un calcul indépendant fait à partir des nombres de l'énoncé (script Node).",
  ],
};
