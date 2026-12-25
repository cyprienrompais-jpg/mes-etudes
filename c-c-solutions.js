// CPGE — c-solutions. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "c-solutions", matiere: "Physique-chimie", titre: "Chimie : solutions aqueuses", filieres: ["MPSI", "PTSI"], etape: 10,
  prerequis: ["Chimie : transformations de la matière"],
  intro: [intro("Dans l'eau se jouent les équilibres acide-base, de précipitation et d'oxydoréduction : analyses, piles, corrosion, traitement de l'eau.")],
  notions: [
    { id: "acidebase", titre: "Acides et bases", cartes: [[
      def("Un [r]acide[/r] cède un proton H⁺, une [r]base[/r] en capte un. Produit ionique de l'eau à 25 °C : [H₃O⁺][HO⁻] = 10^{−14}."),
      def("pH = −log[H₃O⁺]. Pour un couple AH/A⁻ : K_{a} = {{[A⁻][H₃O⁺]/[AH]}} et pK_{a} = −log K_{a}."),
      def("[r]pH = pK_{a} + log({{[A⁻]/[AH]}})[/r]."),
      cases("pH < pK_{a} : l'acide AH prédomine", "pH > pK_{a} : la base A⁻ prédomine", "Plus le pK_{a} est petit, plus l'acide est fort"),
    ]], minitest: [
      num("a1", "revision", () => { const n = R(1, 6); return { enonce: `Solution d'acide fort à 10^{−${n}} mol/L. pH ?`, reponse: `${n}`, explication: `Dissociation totale : pH = ${n}.` }; }),
      num("a2", "revision", () => { const n = R(2, 5); return { enonce: `Solution de base forte à 10^{−${n}} mol/L à 25 °C. pH ?`, reponse: `${14 - n}`, explication: `[H₃O⁺] = 10^{−14}/10^{−${n}}, pH = ${14 - n}.` }; }),
      vf("a3", "revision", [
        V("À pH = pK_{a}, [AH] = [A⁻].", true, "Le logarithme est nul."),
        V("L'acide de pK_{a} 9 est plus fort que celui de pK_{a} 5.", false, "Plus le pK_{a} est petit, plus l'acide est fort."),
      ]),
    ] },
    { id: "precipitation", titre: "Précipitation", cartes: [[
      def("Pour AB(s) ⇌ A⁺ + B⁻ : [r]produit de solubilité[/r] K_{s} = [A⁺][B⁻] à saturation."),
      cases("Q < K_{s} : pas de précipité", "Q ≥ K_{s} : le solide existe à l'équilibre avec Q = K_{s}"),
      def("La [r]solubilité[/r] s est la quantité de solide dissoute par litre. Pour AB dans l'eau pure : s = √K_{s}."),
      expl("Un ion commun diminue la solubilité."),
    ]], minitest: [
      num("p1", "revision", () => { const n = R(3, 8); return { enonce: `AB a K_{s} = 10^{−${2 * n}}. Donne −log s dans l'eau pure.`, reponse: `${n}`, explication: `s = √K_{s} = 10^{−${n}}.` }; }),
      vf("p2", "revision", [
        V("Ajouter des ions Cl⁻ augmente la solubilité de AgCl (sans complexation).", false, "L'ion commun la diminue."),
        V("Tant qu'il n'y a pas de solide, le produit ionique est inférieur ou égal à K_{s}.", true, "Au-delà, le précipité se forme."),
      ]),
    ] },
    { id: "redox", titre: "Oxydoréduction", cartes: [[
      def("Un [r]oxydant[/r] capte des électrons, un [r]réducteur[/r] en cède : Ox + n e⁻ ⇌ Red."),
      def("[r]Loi de Nernst[/r] à 25 °C : E = E° + {{0,06/n}} log({{a(Ox)/a(Red)}})."),
      def("Dans une pile, l'oxydation a lieu à l'[r]anode[/r] (pôle −), la réduction à la [r]cathode[/r] (pôle +). La fem vaut E_{+} − E_{−}."),
      expl("La réaction spontanée est celle de l'oxydant le plus fort (E° le plus élevé) avec le réducteur le plus fort."),
    ]], minitest: [
      num("r1", "revision", () => { const a = R(3, 9), b = R(1, a - 1) * -1; return { enonce: `Pile : E₊ = 0,${a} V et E₋ = −0,${-b} V. Fem en volts ?`, reponse: frac(a - b, 10), explication: `0,${a} − (−0,${-b}) = ${fr((a - b) / 10)} V.` }; }),
      qcm("r2", "revision", [
        Q("E°(Cu²⁺/Cu) = 0,34 V et E°(Zn²⁺/Zn) = −0,76 V. La réaction spontanée est :", ["Cu²⁺ + Zn → Cu + Zn²⁺", "Cu + Zn²⁺ → Cu²⁺ + Zn", "Cu + Zn → rien", "Cu²⁺ + Zn²⁺ → Cu + Zn"], "L'oxydant le plus fort (Cu²⁺) réagit avec le réducteur le plus fort (Zn).", { 1: "C'est le sens inverse, non spontané.", 2: "Il faut un oxydant.", 3: "Deux oxydants ne réagissent pas entre eux." }),
        Q("Dans une pile, à l'anode il se produit :", ["une oxydation", "une réduction", "une précipitation", "une neutralisation"], "Anode = oxydation.", { 1: "La réduction est à la cathode.", 2: "Ce n'est pas la définition.", 3: "Il s'agit d'électrons, pas de protons." }),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Acide faible", enonce: [texte("Acide éthanoïque 0,10 mol/L, pK_{a} = 4,8. Estime le pH.")], corrige: [
      expl("Faiblement dissocié : [H₃O⁺] = [A⁻] = h et h²/0,10 = 10^{−4,8}."), expl("h = 10^{−2,9}, donc pH ≈ 2,9. On vérifie h ≪ 0,10."),
    ] },
    { titre: "Exercice 2 · Précipitation", enonce: [texte("K_{s}(AgCl) = 1,8 × 10^{−10}. On a [Ag⁺] = [Cl⁻] = 10^{−4} mol/L. Y a-t-il précipité ?")], corrige: [
      expl("Q = 10^{−8} > K_{s} : un précipité se forme."),
    ] },
    { titre: "Exercice 3 · Pile Daniell", enonce: [texte("[Cu²⁺] = 0,1 mol/L et [Zn²⁺] = 1 mol/L. Calcule la fem (E° : 0,34 et −0,76 V).")], corrige: [
      expl("E(Cu) = 0,34 + 0,03 log 0,1 = 0,31 V ; E(Zn) = −0,76 V."), expl("fem = 0,31 − (−0,76) = 1,07 V."),
    ] },
  ],
  testFinal: [
    num("t1", "comprehension", () => { const n = R(1, 4); return { enonce: `pH = pK_{a} + ${n}. Que vaut [A⁻]/[AH] ?`, reponse: `${10 ** n}`, explication: `10^{${n}} = ${10 ** n}.` }; }),
    num("t2", "comprehension", () => { const n = R(2, 6); return { enonce: `On dilue 10 fois un acide fort de pH ${n}. Nouveau pH ?`, reponse: `${n + 1}`, explication: `La concentration est divisée par 10 : pH + 1 (tant qu'on reste loin de 7).` }; }),
    num("t3", "comprehension", () => { const k = R(3, 8), c = R(1, 2); return { enonce: `K_{s}(AB) = 10^{−${2 * k}}. Dans une solution contenant B⁻ à 10^{−${c}} mol/L, donne −log s.`, reponse: `${2 * k - c}`, explication: `s = K_{s}/[B⁻] = 10^{−${2 * k - c}}.` }; }),
    num("t4", "comprehension", () => { const a = R(2, 9); return { enonce: `Titrage acide fort / base forte : ${a * 2} mL d'acide à 0,1 mol/L. Volume équivalent (mL) de soude à 0,2 mol/L ?`, reponse: `${a}`, explication: `n égales : 0,1 × ${a * 2} = 0,2 × V, V = ${a} mL.` }; }),
    qcm("t5", "comprehension", [
      Q("Un mélange équimolaire d'un acide faible et de sa base conjuguée :", ["a un pH voisin du pK_{a} et résiste aux variations", "a un pH égal à 7", "précipite", "est un acide fort"], "C'est une solution tampon.", { 1: "Le pH vaut pK_{a}.", 2: "Aucun rapport.", 3: "Il reste faible." }),
      Q("Le nombre d'oxydation du soufre dans SO₄²⁻ est :", ["+VI", "+IV", "−II", "+VIII"], "x + 4 × (−2) = −2 donne x = +6.", { 1: "C'est SO₂.", 2: "C'est H₂S.", 3: "Le calcul donne 6." }),
    ]),
    vf("t6", "comprehension", [
      V("Un réducteur est oxydé quand il réagit.", true, "Il cède des électrons."),
      V("L'équivalence d'un titrage acide faible / base forte se fait à pH 7.", false, "La base conjuguée formée rend la solution basique."),
      V("Le potentiel d'une électrode augmente quand on augmente la concentration de l'oxydant.", true, "Loi de Nernst."),
    ]),
  ],
  verifications: ["pH ≈ 2,9, Q = 10^{−8} et fem 1,07 V recalculés ; générateurs tirés 60 fois."],
  imprecisions: ["Les diagrammes E-pH et la complexation sont traités en partie en 2e année."],
};
