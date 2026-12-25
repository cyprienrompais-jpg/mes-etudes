// CPGE — p-induction. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "p-induction", matiere: "Physique-chimie", titre: "Induction et forces de Laplace", filieres: ["MPSI", "PTSI"], etape: 9,
  intro: [intro("Un aimant qui bouge près d'une bobine crée un courant : c'est le principe de l'alternateur, du transformateur, de la plaque à induction et du freinage électromagnétique.")],
  notions: [
    { id: "laplace", titre: "Champ magnétique et forces de Laplace", cartes: [[
      def("Le champ magnétique B se mesure en [r]teslas (T)[/r]. Un barreau de longueur L parcouru par un courant I dans un champ B perpendiculaire subit la [r]force de Laplace[/r] F = I L B."),
      expl("En vecteurs : F = I L ∧ B, où L est orienté dans le sens du courant. Le sens se trouve avec la règle de la main droite."),
      def("Une spire de surface S parcourue par I a un [r]moment magnétique[/r] m = I S (normale orientée par la règle de la main droite). Dans B uniforme, elle subit un couple Γ = m ∧ B qui tend à aligner m sur B."),
    ]], minitest: [
      num("l1", "revision", () => { const I = R(2, 9), L = R(1, 5), B = R(2, 8); return { enonce: `Barreau de ${L}0 cm, courant ${I} A, champ 0,${B} T perpendiculaire. Force en newtons ?`, reponse: frac(I * L * B, 100), explication: `F = I L B = ${I} × 0,${L} × 0,${B} = ${fr(I * L * B / 100)} N.` }; }),
      vf("l2", "revision", [
        V("Si le barreau est parallèle au champ, la force de Laplace est nulle.", true, "Le produit vectoriel L ∧ B est nul."),
        V("Le couple sur une spire est maximal quand m est aligné avec B.", false, "Γ = mB sin θ : il est nul quand m est aligné, maximal à 90°."),
      ]),
    ] },
    { id: "faraday", titre: "Flux et loi de Faraday", cartes: [[
      def("Le [r]flux[/r] de B uniforme à travers un circuit plan de surface S est Φ = B S cos θ, θ étant l'angle entre B et la normale. Unité : le weber (Wb)."),
      def("[r]Loi de Faraday[/r] : un flux variable crée une force électromotrice e = −dΦ/dt."),
      def("[r]Loi de Lenz[/r] : le courant induit s'oppose par ses effets à la cause qui lui donne naissance."),
      expl("Le flux peut varier parce que B change (circuit fixe) ou parce que le circuit bouge ou tourne."),
      def("[r]Auto-induction[/r] : Φ = L i, donc u = L {{di/dt}} (convention récepteur). L'énergie stockée est {{1/2}} L i². Entre deux circuits, on parle d'inductance mutuelle M."),
    ]], minitest: [
      num("f1", "revision", () => { const d = R(2, 9), t = R(2, 5); return { enonce: `Le flux à travers une spire passe de 0 à ${d * t} mWb en ${t} ms de façon régulière. Quelle est la valeur absolue de la fem (en V) ?`, reponse: `${d}`, explication: `|e| = ΔΦ/Δt = ${d * t} mWb / ${t} ms = ${d} V.` }; }),
      qcm("f2", "revision", [
        Q("On approche le pôle nord d'un aimant d'une bobine fermée. La face de la bobine vue par l'aimant devient :", ["un pôle nord", "un pôle sud", "neutre", "alternativement nord et sud"], "Loi de Lenz : la bobine repousse l'aimant qui approche.", { 1: "Elle attirerait l'aimant et favoriserait la cause.", 2: "Un courant induit apparaît.", 3: "Le flux varie toujours dans le même sens." }),
        Q("Un flux constant dans un circuit produit :", ["aucune fem induite", "une fem constante", "une fem croissante", "une fem proportionnelle au flux"], "e = −dΦ/dt = 0.", { 1: "Seule la variation compte.", 2: "La dérivée est nulle.", 3: "La fem dépend de la dérivée, pas de la valeur." }),
      ]),
    ] },
    { id: "conversion", titre: "Conversion de puissance et rail de Laplace", cartes: [[
      def("[r]Rail de Laplace[/r] : une barre de longueur a glisse à la vitesse v sur deux rails dans B perpendiculaire. La fem induite a pour valeur B a v et la force de Laplace I a B s'oppose au mouvement."),
      def("La puissance de la force de Laplace et celle de la fem induite sont opposées : [r]P_{Laplace} + e i = 0[/r]. C'est la conversion parfaite entre mécanique et électrique."),
      expl("Avec une résistance R : i = {{Bav/R}} et la force de freinage vaut {{B²a²v/R}}. La vitesse décroît exponentiellement avec τ = {{mR/B²a²}}."),
    ]], minitest: [
      num("c1", "revision", () => { const B = R(1, 5), a = R(2, 5), v = R(2, 9); return { enonce: `B = ${B} T, a = ${a}0 cm, v = ${v} m/s. Valeur de la fem induite (V) ?`, reponse: frac(B * a * v, 10), explication: `e = B a v = ${B} × 0,${a} × ${v} = ${fr(B * a * v / 10)} V.` }; }),
      vf("c2", "revision", [
        V("La force de Laplace sur la barre d'un rail freiné travaille négativement.", true, "Elle s'oppose au mouvement (Lenz)."),
        V("Dans un rail de Laplace, doubler la résistance double la force de freinage.", false, "F = B²a²v/R : elle est divisée par 2."),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Freinage sur rails", enonce: [texte("m = 0,1 kg, a = 0,2 m, B = 0,5 T, R = 0,1 Ω, vitesse initiale 2 m/s. Calcule la constante de temps τ et l'énergie dissipée au total.")], corrige: [
      expl("τ = {{mR/B²a²}} = {{0,1 × 0,1/0,25 × 0,04}} = 1 s."),
      expl("Toute l'énergie cinétique finit en chaleur : {{1/2}} × 0,1 × 4 = 0,2 J."),
    ] },
    { titre: "Exercice 2 · Spire tournante", enonce: [texte("Une bobine de N spires de surface S tourne à la vitesse angulaire ω dans B. Donne la fem.")], corrige: [
      expl("Φ = N B S cos(ωt), donc e = −dΦ/dt = N B S ω sin(ωt) : tension sinusoïdale d'amplitude N B S ω (alternateur)."),
    ] },
    { titre: "Exercice 3 · Bobine", enonce: [texte("L = 0,2 H, le courant passe de 0 à 3 A en 10 ms (linéaire). Calcule la tension et l'énergie finale.")], corrige: [
      expl("u = L {{di/dt}} = 0,2 × 300 = 60 V."), expl("E = {{1/2}} × 0,2 × 9 = 0,9 J."),
    ] },
  ],
  testFinal: [
    num("t1", "comprehension", () => { const N = R(1, 5) * 100, S = R(1, 5), B = R(1, 5); return { enonce: `${N} spires de ${S} dm², champ 0,${B} T perpendiculaire. Flux total (Wb) ?`, reponse: frac(N * S * B, 1000), explication: `Φ = N B S = ${N} × 0,${B} × 0,0${S} = ${fr(N * S * B / 1000)} Wb.` }; }),
    num("t2", "comprehension", () => { const L = R(2, 9), I = R(2, 6); return { enonce: `Énergie (J) stockée dans une bobine de ${L} H traversée par ${I} A ?`, reponse: frac(L * I * I, 2), explication: `{{1/2}} × ${L} × ${I}² = ${ff(L * I * I, 2)} J.` }; }),
    num("t3", "comprehension", () => { const k = R(2, 6); return { enonce: `Sur un rail de Laplace, on multiplie B par ${k}. Par combien est multipliée la force de freinage à vitesse égale ?`, reponse: `${k * k}`, explication: `F = B²a²v/R : facteur ${k}².` }; }),
    qcm("t4", "comprehension", [
      Q("Un aimant tombe dans un tube de cuivre. Il :", ["tombe plus lentement qu'en chute libre", "tombe en chute libre", "est arrêté et remonte", "accélère plus que g"], "Les courants induits dans le tube s'opposent à la chute.", { 1: "Le cuivre est conducteur : des courants sont induits.", 2: "Sans vitesse il n'y aurait plus de courant.", 3: "Cela contredit Lenz." }),
      Q("Quelle situation ne crée aucune fem dans une spire ?", ["translation dans un champ uniforme et constant", "rotation dans un champ uniforme", "champ qui augmente", "spire qui se déforme dans B"], "Le flux reste constant.", { 1: "θ change donc Φ change.", 2: "B varie donc Φ varie.", 3: "La surface change." }),
    ]),
    vf("t5", "comprehension", [
      V("Le courant dans une bobine ne peut pas varier instantanément.", true, "Il faudrait une tension L di/dt infinie."),
      V("La loi de Lenz est une conséquence du signe moins de la loi de Faraday.", true, "Ce signe traduit l'opposition à la cause."),
      V("Une bobine idéale dissipe de l'énergie en chaleur.", false, "Elle la stocke et la restitue."),
    ]),
    num("t6", "comprehension", () => { const a = R(2, 9), b = R(2, 9); return { enonce: `u = L di/dt avec L = ${a} mH et di/dt = ${b}000 A/s. Tension en volts ?`, reponse: `${a * b}`, explication: `${a} × 10^{−3} × ${b} × 10^{3} = ${a * b} V.` }; }),
  ],
  verifications: ["Exercices numériques recalculés ; générateurs tirés 60 fois."],
  imprecisions: ["Le transformateur et le haut-parleur électrodynamique sont à compléter avec le cours."],
};
