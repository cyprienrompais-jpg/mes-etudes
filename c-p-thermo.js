// CPGE — p-thermo. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "p-thermo", matiere: "Physique-chimie", titre: "Thermodynamique (1er et 2e principes, machines)", filieres: ["MPSI", "PTSI"], etape: 10,
  intro: [intro("La thermodynamique suit l'énergie et le sens des transformations : moteurs, réfrigérateurs, pompes à chaleur, et les limites de leur rendement.")],
  notions: [
    { id: "etat", titre: "Système et gaz parfait", cartes: [[
      def("[r]Gaz parfait[/r] : P V = n R T, avec R = 8,314 J·K^{−1}·mol^{−1}, P en pascals, V en m³, T en kelvins."),
      def("L'énergie interne d'un gaz parfait ne dépend que de T : ΔU = n C_{v} ΔT. L'enthalpie H = U + PV vérifie ΔH = n C_{p} ΔT."),
      cases("Relation de Mayer : C_{p} − C_{v} = R", "γ = {{C_{p}/C_{v}}}", "Monoatomique : C_{v} = {{3/2}}R ; diatomique : C_{v} = {{5/2}}R"),
      cases("Isotherme : T constante", "Isobare : P constante", "Isochore : V constant", "Adiabatique : aucun transfert thermique"),
    ]], minitest: [
      num("e1", "revision", () => { const k = R(2, 5); return { enonce: `À température constante, on divise le volume d'un gaz parfait par ${k}. Par combien est multipliée la pression ?`, reponse: `${k}`, explication: `PV constant.` }; }),
      vf("e2", "revision", [
        V("Dans PV = nRT, T peut s'exprimer en degrés Celsius.", false, "T est en kelvins : T = θ + 273,15."),
        V("La détente isotherme d'un gaz parfait laisse U inchangée.", true, "U ne dépend que de T."),
      ]),
    ] },
    { id: "premier", titre: "Premier principe", cartes: [[
      def("[r]ΔU + ΔE_{m} = W + Q[/r] : l'énergie reçue par le système (travail W et chaleur Q comptés positivement quand ils sont reçus)."),
      def("Travail des forces de pression : W = −∫ P_{ext} dV."),
      cases("Isochore : W = 0, Q = ΔU", "Monobare (pression extérieure constante) entre deux états d'équilibre : Q = ΔH", "Isotherme réversible d'un gaz parfait : W = −nRT ln({{V_{f}/V_{i}}}), Q = −W", "Adiabatique réversible : P V^{γ} = constante (loi de Laplace)"),
    ]], minitest: [
      num("p1", "revision", () => { const W = R(-90, 90) * 10, q = R(-90, 90) * 10; return { enonce: `Un système reçoit W = ${fr(W)} J et Q = ${fr(q)} J. Calcule ΔU (J).`, reponse: `${W + q}`, explication: `ΔU = W + Q = ${fr(W + q)} J.` }; }),
      num("p2", "revision", () => { const P = R(1, 5), dv = R(1, 9); return { enonce: `Détente sous pression extérieure constante de ${P} bar : le volume augmente de ${dv} L. Travail reçu par le gaz (J) ?`, reponse: `${-P * dv * 100}`, explication: `W = −P ΔV = −${P}·10^{5} × ${dv}·10^{−3} = ${fr(-P * dv * 100)} J.` }; }),
    ] },
    { id: "second", titre: "Second principe et machines", cartes: [[
      def("Il existe une fonction d'état, l'[r]entropie[/r] S, avec ΔS = S_{échangée} + S_{créée} et S_{créée} ≥ 0 (nulle si la transformation est réversible). Pour un thermostat : S_{échangée} = {{Q/T}}."),
      def("Sur un cycle : ΔU = 0 et ΔS = 0. Avec deux sources (chaude T_{c}, froide T_{f}) : [r]inégalité de Clausius[/r] {{Q_{c}/T_{c}}} + {{Q_{f}/T_{f}}} ≤ 0."),
    ], [
      cases("Moteur : rendement η ≤ 1 − {{T_{f}/T_{c}}} (Carnot)", "Réfrigérateur : efficacité ≤ {{T_{f}/T_{c} − T_{f}}}", "Pompe à chaleur : efficacité ≤ {{T_{c}/T_{c} − T_{f}}}"),
      expl("On ne peut pas produire du travail cyclique avec une seule source de chaleur (énoncé de Kelvin). La chaleur ne passe pas seule du froid au chaud (Clausius)."),
    ]], minitest: [
      num("s1", "revision", () => { const f = 300, c = R(4, 9) * 100; return { enonce: `Rendement maximal d'un moteur entre ${c} K et ${f} K ?`, reponse: frac(c - f, c), explication: `1 − {{${f}/${c}}} = ${ff(c - f, c)}.` }; }),
      vf("s2", "revision", [
        V("L'entropie d'un système ne peut jamais diminuer.", false, "Elle peut diminuer si le système cède de la chaleur ; c'est l'entropie créée qui est positive."),
        V("Une transformation adiabatique réversible est isentropique.", true, "S échangée et créée sont nulles."),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Compression isotherme", enonce: [texte("Une mole de gaz parfait à 300 K est comprimée de façon isotherme réversible de V à {{V/2}}. Calcule W et Q.")], corrige: [
      expl("W = −nRT ln(1/2) = 8,314 × 300 × ln 2 ≈ 1729 J (reçu)."), expl("ΔU = 0 donc Q = −W ≈ −1729 J : le gaz cède de la chaleur."),
    ] },
    { titre: "Exercice 2 · Pompe à chaleur", enonce: [texte("Une pompe à chaleur fournit la chaleur à 293 K en la puisant à 273 K. Efficacité maximale ? Électricité minimale pour fournir 10 kJ ?")], corrige: [
      expl("e = {{293/293 − 273}} = 14,65."), expl("W ≥ {{10/14,65}} ≈ 0,68 kJ."),
    ] },
    { titre: "Exercice 3 · Mélange d'eau", enonce: [texte("On mélange 1 kg d'eau à 80 °C et 1 kg à 20 °C dans un calorimètre idéal. Température finale et signe de l'entropie créée ?")], corrige: [
      expl("Q total nul : (T − 80) + (T − 20) = 0, T = 50 °C."), expl("L'entropie créée est strictement positive : mc ln({{323²/353 × 293}}) > 0, transformation irréversible."),
    ] },
  ],
  testFinal: [
    num("t1", "comprehension", () => { const a = R(2, 9) * 100, q = a + R(2, 9) * 100; return { enonce: `Un moteur reçoit ${q} J de la source chaude et cède ${q - a} J à la source froide. Quel est son rendement ?`, reponse: frac(a, q), explication: `W fourni = ${a} J ; η = ${ff(a, q)}.` }; }),
    num("t2", "comprehension", () => { const Tf = R(25, 28) * 10, d = R(2, 4) * 10; return { enonce: `Efficacité maximale d'un réfrigérateur entre ${Tf} K (froid) et ${Tf + d} K ?`, reponse: frac(Tf, d), explication: `{{T_{f}/T_{c} − T_{f}}} = ${ff(Tf, d)}.` }; }),
    num("t3", "comprehension", () => { const n = R(1, 5), dT = R(1, 9) * 10; return { enonce: `${n} mol de gaz parfait monoatomique chauffées de ${dT} K à volume constant. Donne Q divisé par R.`, reponse: frac(3 * n * dT, 2), explication: `Q = n × {{3/2}}R × ${dT}, soit ${ff(3 * n * dT, 2)} R.` }; }),
    num("t4", "comprehension", () => { const Q1 = R(2, 9) * 300; return { enonce: `Un thermostat à 300 K reçoit ${Q1} J. Variation de son entropie (J/K) ?`, reponse: `${Q1 / 300}`, explication: `Q/T = ${Q1}/300 = ${Q1 / 300} J/K.` }; }),
    qcm("t5", "comprehension", [
      Q("Détente de Joule-Gay-Lussac (dans le vide, adiabatique) d'un gaz parfait : ", ["la température ne change pas", "la température baisse", "le travail est positif", "l'entropie ne change pas"], "W = 0 et Q = 0 donc ΔU = 0.", { 1: "ΔU = 0 impose T constante.", 2: "Il n'y a pas de pression extérieure.", 3: "La transformation est irréversible : S augmente." }),
      Q("Pour un cycle moteur, dans le diagramme (P, V), on le parcourt :", ["dans le sens horaire", "dans le sens trigonométrique", "en ligne droite", "à pression constante"], "Le travail reçu est alors négatif : le système en fournit.", { 1: "Ce serait un récepteur.", 2: "Un cycle enferme une aire.", 3: "Aucun travail net possible ainsi." }),
    ]),
    vf("t6", "comprehension", [
      V("Q et W dépendent du chemin suivi, contrairement à ΔU.", true, "U est une fonction d'état."),
      V("Un rendement de Carnot de 100 % est possible avec une source froide à 0 °C.", false, "Il faudrait T_{f} = 0 K."),
      V("Au cours d'une transformation adiabatique, la température reste constante.", false, "Adiabatique veut dire Q = 0, pas T constante."),
    ]),
  ],
  verifications: ["W = RT ln 2 ≈ 1729 J et efficacité 14,65 recalculés ; générateurs tirés 60 fois."],
  imprecisions: ["Les changements d'état et les diagrammes (P, h) sont à voir avec le cours."],
};
