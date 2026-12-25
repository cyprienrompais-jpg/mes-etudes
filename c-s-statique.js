// CPGE — s-statique. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "s-statique", matiere: "SII", titre: "Statique", filieres: ["MPSI", "PTSI"], etape: 8,
  intro: [intro("La statique calcule les efforts sur un système à l'équilibre : réaction des appuis d'une poutre, effort dans un vérin, force nécessaire pour retenir une charge.")],
  notions: [
    { id: "actions", titre: "Forces et moments", cartes: [[
      def("Une action mécanique se décrit par une [r]force[/r] (en N) et un [r]moment[/r] (en N·m) en un point."),
      def("Moment au point A d'une force F appliquée en M : M_{A} = AM ∧ F. En plan : valeur F × d, d étant le [r]bras de levier[/r] (distance de A à la droite d'action), avec un signe selon le sens."),
      def("[r]Changement de point[/r] : M_{B} = M_{A} + BA ∧ R."),
      expl("Le poids s'applique au centre de gravité : P = mg."),
    ]], minitest: [
      num("m1", "revision", () => { const F = R(2, 30) * 10, d = R(2, 9); return { enonce: `Force de ${F} N, bras de levier 0,${d} m. Valeur du moment (N·m) ?`, reponse: `${F * d / 10}`, explication: `${F} × 0,${d} = ${F * d / 10}.` }; }),
      vf("m2", "revision", [
        V("Une force dont la droite d'action passe par A a un moment nul en A.", true, "Le bras de levier est nul."),
        V("Un couple a une résultante non nulle.", false, "Deux forces opposées : résultante nulle, moment non nul."),
      ]),
    ] },
    { id: "liaisons", titre: "Actions de liaison et frottement", cartes: [[
      def("Une liaison parfaite transmet des efforts dans les directions où elle [r]bloque le mouvement[/r]."),
      cases("Pivot (problème plan) : force (X, Y), moment nul", "Glissière : force normale et moment, pas de force le long de la glissière", "Ponctuelle sans frottement : force suivant la normale", "Encastrement : X, Y et un moment"),
      def("[r]Coulomb[/r] : à l'adhérence |T| ≤ f |N| ; en glissement |T| = f |N|, opposée à la vitesse de glissement."),
    ]], minitest: [
      num("l1", "revision", () => { const N = R(2, 9) * 100, f = R(2, 6); return { enonce: `N = ${N} N, coefficient de frottement 0,${f}. Effort tangentiel maximal avant glissement (N) ?`, reponse: `${N * f / 10}`, explication: `T ≤ f N = ${N * f / 10}.` }; }),
      qcm("l2", "revision", [
        Q("Dans un problème plan, un appui ponctuel sans frottement introduit :", ["1 inconnue", "2 inconnues", "3 inconnues", "aucune"], "Seule la valeur de la force normale est inconnue.", { 1: "C'est le pivot.", 2: "C'est l'encastrement.", 3: "L'appui exerce une force." }),
        Q("Un encastrement plan introduit :", ["3 inconnues", "2 inconnues", "1 inconnue", "6 inconnues"], "X, Y et le moment.", { 1: "Il manque le moment.", 2: "Il bloque trois mouvements.", 3: "Ce serait dans l'espace." }),
      ]),
    ] },
    { id: "pfs", titre: "Principe fondamental de la statique", cartes: [[
      def("Un système à l'équilibre dans un repère galiléen vérifie : [r]somme des forces extérieures nulle[/r] et [r]somme des moments nulle[/r] en tout point."),
      cases("Problème plan : 3 équations (X, Y, moment)", "Solide soumis à 2 forces : elles sont opposées, portées par la droite qui joint leurs points", "Solide soumis à 3 forces : droites concourantes ou parallèles, somme nulle"),
      expl("Méthode : isoler, faire le bilan des actions extérieures, écrire le moment au point qui élimine le plus d'inconnues."),
    ]], minitest: [
      num("p1", "revision", () => { const P = R(2, 9) * 100; return { enonce: `Poutre sur deux appuis simples aux extrémités, charge de ${P} N au milieu. Réaction d'un appui (N) ?`, reponse: `${P / 2}`, explication: `Par symétrie : ${P}/2.` }; }),
      vf("p2", "revision", [
        V("Les actions intérieures au système isolé interviennent dans le PFS.", false, "Seules les actions extérieures comptent."),
        V("Une biellette articulée aux deux bouts, de poids négligé, transmet un effort dirigé selon son axe.", true, "Solide soumis à deux forces."),
      ]),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Poutre", enonce: [texte("Poutre de 4 m sur appuis A (x = 0) et B (x = 4), charge de 800 N à x = 1. Calcule les réactions.")], corrige: [
      expl("Moment en A : 4 R_{B} = 800 × 1, donc R_{B} = 200 N."), expl("Forces verticales : R_{A} = 800 − 200 = 600 N."),
    ] },
    { titre: "Exercice 2 · Plan incliné", enonce: [texte("Un bloc est posé sur un plan incliné d'angle α avec un coefficient f = 0,5. Jusqu'à quel angle reste-t-il immobile ?")], corrige: [
      expl("T = mg sin α et N = mg cos α. Adhérence si tan α ≤ f."), expl("α_{max} = arctan 0,5 ≈ 26,6°."),
    ] },
    { titre: "Exercice 3 · Levier", enonce: [texte("Une barre pivote en O. Une charge de 600 N est à 0,2 m de O ; on appuie de l'autre côté à 1,2 m. Quelle force ?")], corrige: [
      expl("F × 1,2 = 600 × 0,2, donc F = 100 N. Le pivot reprend 700 N."),
    ] },
  ],
  testFinal: [
    num("q1", "comprehension", () => { const L = R(4, 8), a = R(1, 3), P = L * R(2, 9) * 10; return { enonce: `Poutre de ${L} m sur appuis aux extrémités A et B ; charge de ${P} N à ${a} m de A. Réaction en B (N) ?`, reponse: `${P * a / L}`, explication: `R_B × ${L} = ${P} × ${a}.` }; }),
    num("q2", "comprehension", () => { const P = R(2, 9) * 10, L = R(2, 5); return { enonce: `Potence encastrée, longueur ${L} m, charge ${P} N au bout. Valeur du moment d'encastrement (N·m) ?`, reponse: `${P * L}`, explication: `M = P × L.` }; }),
    num("q3", "comprehension", () => { const m = R(2, 9) * 10, f = R(2, 5); return { enonce: `Bloc de ${m} kg sur sol horizontal, f = 0,${f}, g = 10 m/s². Force horizontale minimale pour le faire glisser (N) ?`, reponse: `${m * f}`, explication: `F > f m g = 0,${f} × ${m * 10} = ${m * f}.` }; }),
    num("q4", "comprehension", () => { const F = R(2, 9) * 100, k = R(2, 5); return { enonce: `Levier : on veut soulever ${F * k} N avec ${F} N. Rapport des bras de levier (effort/charge) ?`, reponse: `${k}`, explication: `F × d1 = ${k}F × d2.` }; }),
    qcm("q5", "comprehension", [
      Q("Pour éliminer les inconnues d'un pivot en A, on écrit :", ["l'équation des moments en A", "la somme des forces horizontales", "la somme des forces verticales", "les moments en un point quelconque"], "Les forces passant par A ont un moment nul.", { 1: "X_A y apparaît.", 2: "Y_A y apparaît.", 3: "Les inconnues de A apparaîtraient." }),
      Q("Trois forces non parallèles maintiennent un solide en équilibre. Leurs droites d'action :", ["sont concourantes", "sont perpendiculaires", "forment un triangle non dégénéré", "sont confondues"], "Sinon l'une aurait un moment non compensé.", { 1: "Rien ne l'impose.", 2: "Le moment serait non nul.", 3: "Ce n'est pas nécessaire." }),
    ]),
    vf("q6", "comprehension", [
      V("À l'adhérence, T vaut toujours f N.", false, "T ≤ f N ; l'égalité n'a lieu qu'à la limite du glissement."),
      V("Si la somme des forces est nulle, le solide est forcément à l'équilibre.", false, "Un couple peut le faire tourner."),
      V("L'action de 1 sur 2 est l'opposée de l'action de 2 sur 1.", true, "Principe des actions réciproques."),
    ]),
  ],
  verifications: ["Réactions et angle limite recalculés ; générateurs tirés 60 fois."],
  imprecisions: ["La notation en torseurs et la statique dans l'espace sont à compléter avec le cours."],
};
