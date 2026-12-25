// CPGE — c-transfo. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a, b) => { let x = 0; while (!x) x = R(a, b); return x; };
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };
const fr = (x) => String(x).replace("-", "−").replace(".", ",");
const sg = (k) => (k < 0 ? `− ${-k}` : `+ ${k}`);
const ff = (p, q) => { const s = frac(p, q); if (!s.includes("/")) return fr(s); const [a, b] = s.split("/"); return `${a.startsWith("-") ? "−" : ""}{{${a.replace("-", "")}/${b}}}`; };
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const C = (n, k) => fact(n) / (fact(k) * fact(n - k));
const num = (id, niveau, gen) => ({ id, type: "calcul", niveau, gen });
const qcm = (id, niveau, variants) => ({ id, type: "qcm", niveau, variants });
const vf = (id, niveau, variants) => ({ id, type: "vf", niveau, variants });
const Q = (enonce, options, explication, pourquoi = {}) => ({ enonce, options, correct: 0, explication, pourquoi });
const V = (enonce, reponse, explication) => ({ enonce, reponse, explication });
const def = (x) => ({ t: "def", x });
const expl = (x) => ({ t: "expl", x });
const cases = (...items) => ({ t: "cases", items });
const texte = (x) => ({ t: "texte", x });
const intro = (x) => ({ t: "intro", x });
const LEG = [{ c: "r", x: "définition / formule à retenir" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "conditions et précisions" }];
const base = { module: "cpge", annee: 1, statut: "a_verifier", legende: LEG };

export default {
  ...base, id: "c-transfo", matiere: "Physique-chimie", titre: "Chimie : transformations de la matière (équilibre, cinétique)", filieres: ["MPSI", "PTSI"], etape: 7,
  intro: [intro("Deux questions pour toute réaction : jusqu'où va-t-elle (équilibre) et à quelle vitesse (cinétique) ?")],
  notions: [
    { id: "avancement", titre: "Avancement et activités", cartes: [[
      def("Pour a A + b B → c C + d D, l'[r]avancement[/r] ξ vérifie n_{i} = n_{i,0} + ν_{i}ξ, avec ν_{i} positif pour les produits et négatif pour les réactifs."),
      def("Le [r]réactif limitant[/r] est celui qui s'épuise le premier : il donne ξ_{max}."),
      cases("Gaz parfait : activité = {{p_{i}/p°}} avec p° = 1 bar", "Soluté dilué : activité = {{c_{i}/c°}} avec c° = 1 mol/L", "Solide ou liquide pur, solvant : activité = 1"),
    ]], minitest: [
      num("a1", "revision", () => { const a = R(2, 9), b = R(2, 9); return { enonce: `N₂ + 3 H₂ → 2 NH₃ avec ${a} mol de N₂ et ${3 * b} mol de H₂. Quel est ξ max (mol) ?`, reponse: `${Math.min(a, b)}`, explication: `ξ ≤ ${a} (N₂) et ≤ ${3 * b}/3 = ${b} (H₂).` }; }),
      vf("a2", "revision", [
        V("L'activité d'un solide pur vaut 1.", true, "C'est la convention."),
        V("Un catalyseur modifie ξ à l'équilibre.", false, "Il change la vitesse, pas la constante d'équilibre."),
      ]),
    ] },
    { id: "equilibre", titre: "Quotient réactionnel et équilibre", cartes: [[
      def("[r]Quotient réactionnel[/r] : Q = Π des activités^{ν_{i}} (produits au numérateur, réactifs au dénominateur)."),
      def("La constante [r]K°[/r] ne dépend que de la température. À l'équilibre, Q = K°."),
      cases("Q < K° : évolution dans le sens direct", "Q > K° : évolution dans le sens inverse", "Q = K° : équilibre"),
      expl("K° très grand (≫ 10^{4}) : réaction quasi totale ; très petit : réaction très limitée."),
    ]], minitest: [
      num("q1", "revision", () => { const a = R(2, 5), b = R(2, 5); return { enonce: `A ⇌ B en solution avec [A] = ${a} mol/L et [B] = ${a * b} mol/L. Que vaut Q ?`, reponse: `${b}`, explication: `Q = [B]/[A] = ${b}.` }; }),
      qcm("q2", "revision", [
        Q("On a Q = 10 et K° = 100. Le système :", ["évolue dans le sens direct", "évolue dans le sens inverse", "est à l'équilibre", "n'évolue pas"], "Q < K° : il faut former des produits.", { 1: "Ce serait Q > K°.", 2: "Il faudrait Q = K°.", 3: "Il évolue jusqu'à Q = K°." }),
        Q("De quoi dépend K° ?", ["de la température seulement", "des concentrations initiales", "du catalyseur", "du volume"], "K° est une fonction de T.", { 1: "Elles modifient Q au départ.", 2: "Le catalyseur ne change pas l'équilibre.", 3: "Le volume peut changer Q, pas K°." }),
      ]),
    ] },
    { id: "cinetique", titre: "Cinétique chimique", cartes: [[
      def("[r]Vitesse de réaction[/r] (volume constant) : v = {{1/ν_{i}}} × {{d[X_{i}]/dt}}, toujours positive dans le sens direct."),
      def("Ordre : v = k [A]^{α}[B]^{β}. La constante k suit la [r]loi d'Arrhenius[/r] k = A e^{−E_{a}/RT}."),
      cases("Ordre 0 : [A] = [A]_{0} − kt, t_{1/2} = {{[A]_{0}/2k}}", "Ordre 1 : [A] = [A]_{0} e^{−kt}, t_{1/2} = {{ln 2/k}}", "Ordre 2 : {{1/[A]}} = {{1/[A]_{0}}} + kt, t_{1/2} = {{1/k[A]_{0}}}"),
      expl("Ces formules supposent la réaction A → produits, de coefficient 1. On identifie l'ordre en cherchant la fonction de [A] qui donne une droite en fonction du temps."),
    ]], minitest: [
      num("k1", "revision", () => { const n = R(2, 5); return { enonce: `Ordre 1 : après ${n} temps de demi-réaction, quelle fraction de A reste-t-il ?`, reponse: frac(1, 2 ** n), explication: `(1/2)^{${n}} = ${ff(1, 2 ** n)}.` }; }),
      vf("k2", "revision", [
        V("Pour un ordre 1, t_{1/2} ne dépend pas de la concentration initiale.", true, "t_{1/2} = ln 2 / k."),
        V("L'ordre d'une réaction est toujours égal au coefficient stœchiométrique.", false, "Ce n'est vrai que pour un acte élémentaire ; en général l'ordre se mesure."),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Taux d'avancement", enonce: [texte("A ⇌ B en solution, K° = 4, [A]₀ = 1 mol/L, [B]₀ = 0. Concentrations à l'équilibre ?")], corrige: [expl("x/(1 − x) = 4 donne x = 0,8 : [A] = 0,2 mol/L et [B] = 0,8 mol/L.")] },
    { titre: "Exercice 2 · Ordre 1", enonce: [texte("Une réaction d'ordre 1 a k = 0,10 min⁻¹. Donne t_{1/2} et la durée pour consommer 90 % de A.")], corrige: [
      expl("t_{1/2} = {{ln 2/0,10}} ≈ 6,9 min."), expl("e^{−0,1t} = 0,1 donne t = 10 ln 10 ≈ 23 min."),
    ] },
    { titre: "Exercice 3 · Arrhenius", enonce: [texte("k double quand T passe de 300 K à 310 K. Estime E_{a}.")], corrige: [
      expl("ln 2 = {{E_{a}/R}} × ({{1/300}} − {{1/310}})."), expl("E_{a} = {{8,314 × ln 2 × 300 × 310/10}} ≈ 53,6 kJ/mol."),
    ] },
  ],
  testFinal: [
    num("t1", "comprehension", () => { const K = R(2, 9); return { enonce: `A ⇌ B, K° = ${K}, [A]₀ = 1 mol/L, [B]₀ = 0. Valeur de [B] à l'équilibre ?`, reponse: frac(K, K + 1), explication: `x/(1 − x) = ${K}, x = ${ff(K, K + 1)}.` }; }),
    num("t2", "comprehension", () => { const c = R(2, 9), k = R(2, 5); return { enonce: `Ordre 0 : [A]₀ = ${c * k} mol/L et k = ${k} mol·L⁻¹·s⁻¹. Durée de disparition totale (s) ?`, reponse: `${c}`, explication: `t = [A]₀/k = ${c} s.` }; }),
    num("t3", "comprehension", () => { const c = R(2, 5), k = R(2, 5); return { enonce: `Ordre 2 : [A]₀ = ${c} mol/L, k = ${k} L·mol⁻¹·s⁻¹. Temps de demi-réaction (s) ?`, reponse: frac(1, k * c), explication: `t_{1/2} = 1/(k[A]₀) = ${ff(1, k * c)} s.` }; }),
    num("t4", "comprehension", () => { const a = R(2, 5); return { enonce: `Si K° = ${a} pour A ⇌ B, quelle est la constante de B ⇌ A ?`, reponse: frac(1, a), explication: `Réaction inverse : ${ff(1, a)}.` }; }),
    qcm("t5", "comprehension", [
      Q("2 A ⇌ B en solution. Le quotient réactionnel est :", ["[B] c° / [A]²", "[B] / (2[A])", "2[A] / [B]", "[A]² / [B] c°"], "Les activités sont élevées à la puissance du coefficient.", { 1: "Le coefficient est un exposant.", 2: "Les produits sont au numérateur.", 3: "C'est l'inverse." }),
      Q("Augmenter la température d'une réaction :", ["augmente généralement la constante de vitesse", "diminue toujours k", "ne change pas k", "rend la réaction totale"], "Loi d'Arrhenius avec E_{a} > 0.", { 1: "L'exponentielle croît avec T.", 2: "k dépend de T.", 3: "Cela dépend de K°." }),
    ]),
    vf("t6", "comprehension", [
      V("Une réaction rapide a forcément une grande constante d'équilibre.", false, "Cinétique et thermodynamique sont indépendantes."),
      V("En doublant [A] dans une réaction d'ordre 2 en A, la vitesse est multipliée par 4.", true, "v = k[A]²."),
      V("Ajouter un solide pur en excès ne déplace pas un équilibre où il intervient.", true, "Son activité reste égale à 1."),
    ]),
  ],
  verifications: ["x = 0,8, t = 23 min et E_a ≈ 53,6 kJ/mol recalculés ; générateurs tirés 60 fois."],
  imprecisions: ["Les mécanismes réactionnels et l'AEQS sont à compléter avec le cours."],
};
