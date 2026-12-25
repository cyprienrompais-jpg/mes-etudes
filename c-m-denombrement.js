// CPGE — m-denombrement. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "m-denombrement", matiere: "Maths", titre: "Dénombrement", filieres: ["MPSI", "PTSI"], etape: 10,
  intro: [intro("Dénombrer, c'est compter sans énumérer : mots de passe possibles, mains de cartes, chemins dans un réseau. C'est la base des probabilités.")],
  notions: [
    { id: "principes", titre: "Principes de base", cartes: [[
      def("Le [r]cardinal[/r] d'un ensemble fini est son nombre d'éléments."),
      cases("Card(A ∪ B) = Card A + Card B − Card(A ∩ B)", "Card(A × B) = Card A × Card B", "Complémentaire : Card(E ∖ A) = Card E − Card A"),
      def("[r]Principe multiplicatif[/r] : si un choix se fait en étapes successives avec n_{1}, n_{2}, … possibilités, le total est le produit."),
      expl("« Au moins un » se compte souvent par le complémentaire : total moins « aucun »."),
    ]], minitest: [
      num("p1", "revision", () => { const a = R(12, 25), b = R(10, 20), c = R(2, 9); return { enonce: `Card A = ${a}, Card B = ${b}, Card(A ∩ B) = ${c}. Calcule Card(A ∪ B).`, reponse: `${a + b - c}`, explication: `${a} + ${b} − ${c} = ${a + b - c}.` }; }),
      num("p2", "revision", () => { const e = R(3, 6), p = R(3, 6); return { enonce: `Un menu propose ${e} entrées et ${p} plats. Combien de repas entrée + plat ?`, reponse: `${e * p}`, explication: `${e} × ${p} = ${e * p}.` }; }),
    ] },
    { id: "listes", titre: "Listes et arrangements", cartes: [[
      def("[r]p-listes[/r] (ordre, répétitions autorisées) d'un ensemble à n éléments : n^{p}."),
      def("[r]Arrangements[/r] (ordre, sans répétition), pour p ≤ n : {{n!/(n − p)!}}."),
      def("[r]Permutations[/r] de n éléments : n!."),
      expl("Le nombre de parties d'un ensemble à n éléments est 2^{n} : chaque élément est pris ou non."),
    ]], minitest: [
      num("l1", "revision", () => { const n = R(2, 5), p = R(2, 4); return { enonce: `Combien de mots de ${p} lettres avec un alphabet de ${n} lettres ?`, reponse: `${n ** p}`, explication: `${n}^{${p}} = ${n ** p}.` }; }),
      num("l2", "revision", () => { const n = R(5, 9); return { enonce: `${n} coureurs : combien de podiums (1er, 2e, 3e) possibles ?`, reponse: `${n * (n - 1) * (n - 2)}`, explication: `${n} × ${n - 1} × ${n - 2} = ${n * (n - 1) * (n - 2)}.` }; }),
    ] },
    { id: "combinaisons", titre: "Combinaisons", cartes: [[
      def("Le nombre de [r]parties à p éléments[/r] d'un ensemble à n éléments est C[n;p] = {{n!/p!(n − p)!}}."),
      cases("C[n;0] = C[n;n] = 1", "Symétrie : C[n;p] = C[n;n−p]", "Pascal : C[n;p] = C[n−1;p−1] + C[n−1;p]"),
      def("[r]Binôme de Newton[/r] : (a + b)^{n} = Σ[k=0;n] C[n;k] a^{k}b^{n−k}."),
      expl("L'ordre compte : arrangement. L'ordre ne compte pas : combinaison."),
    ]], minitest: [
      num("c1", "revision", () => { const n = R(5, 10), p = R(2, 3); return { enonce: `Combien d'équipes de ${p} personnes peut-on former parmi ${n} ?`, reponse: `${C(n, p)}`, explication: `C[${n};${p}] = ${C(n, p)}.` }; }),
      num("c2", "revision", () => { const n = R(4, 8), k = R(1, 3); return { enonce: `Quel est le coefficient de x^{${k}} dans (1 + x)^{${n}} ?`, reponse: `${C(n, k)}`, explication: `C'est C[${n};${k}] = ${C(n, k)}.` }; }),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Mains de cartes", enonce: [texte("Dans un jeu de 32 cartes (4 couleurs, 8 valeurs), combien de mains de 5 cartes :\n1) au total ?\n2) avec exactement 2 rois ?\n3) avec au moins un roi ?")], corrige: [
      expl("1) C[32;5] = 201 376."), expl("2) C[4;2] × C[28;3] = 6 × 3 276 = 19 656."), expl("3) Total moins aucun roi : 201 376 − C[28;5] = 201 376 − 98 280 = 103 096."),
    ] },
    { titre: "Exercice 2 · Anagrammes", enonce: [texte("Combien d'anagrammes du mot BANANE ?")], corrige: [
      expl("6 lettres dont A deux fois et N deux fois : {{6!/2! × 2!}} = {{720/4}} = 180."),
    ] },
    { titre: "Exercice 3 · Une somme", enonce: [texte("Calcule Σ[k=0;n] k C[n;k].")], corrige: [
      expl("On dérive (1 + x)^{n} = Σ C[n;k]x^{k} : n(1 + x)^{n−1} = Σ k C[n;k]x^{k−1}."),
      expl("En x = 1 : Σ k C[n;k] = n × 2^{n−1}."),
    ] },
  ],
  testFinal: [
    num("t1", "comprehension", () => { const h = R(4, 6), f = R(4, 6); return { enonce: `Parmi ${h} hommes et ${f} femmes, combien de comités de 2 hommes et 2 femmes ?`, reponse: `${C(h, 2) * C(f, 2)}`, explication: `C[${h};2] × C[${f};2] = ${C(h, 2)} × ${C(f, 2)}.` }; }),
    num("t2", "comprehension", () => { const n = R(3, 6); return { enonce: `Combien de codes à ${n} chiffres contiennent au moins un 0 ?`, reponse: `${10 ** n - 9 ** n}`, explication: `Total 10^{${n}} moins les codes sans 0, 9^{${n}}.` }; }),
    num("t3", "comprehension", () => { const n = R(5, 10); return { enonce: `${n} personnes se serrent toutes la main une fois. Combien de poignées de main ?`, reponse: `${C(n, 2)}`, explication: `Une poignée = une paire : C[${n};2] = ${C(n, 2)}.` }; }),
    num("t4", "comprehension", () => { const n = R(3, 10); return { enonce: `Calcule Σ[k=0;${n}] C[${n};k].`, reponse: `${2 ** n}`, explication: `Binôme avec a = b = 1 : 2^{${n}}.` }; }),
    qcm("t5", "comprehension", [
      Q("Tirer 3 boules successivement sans remise parmi n, en notant l'ordre, donne :", ["n(n − 1)(n − 2) résultats", "n³ résultats", "C[n;3] résultats", "3n résultats"], "C'est un arrangement de 3 éléments.", { 1: "Ce serait avec remise.", 2: "L'ordre serait ignoré.", 3: "Les choix se multiplient." }),
      Q("Le nombre d'applications d'un ensemble à 3 éléments dans un ensemble à 5 éléments est :", ["125", "243", "60", "15"], "Chaque élément a 5 images possibles : 5³.", { 1: "Ce serait 3⁵.", 2: "C'est le nombre d'applications injectives.", 3: "Les choix se multiplient." }),
    ]),
    vf("t6", "comprehension", [
      V("C[10;3] = C[10;7].", true, "Choisir 3 éléments revient à écarter les 7 autres."),
      V("Il y a C[n;2] couples (i, j) avec i ≠ j.", false, "Les couples sont ordonnés : n(n − 1)."),
      V("Un ensemble à 4 éléments a 16 parties.", true, "2⁴ = 16."),
    ]),
  ],
  verifications: ["Résultats des exercices recalculés par programme ; générateurs tirés 60 fois."],
  imprecisions: ["Les combinaisons avec répétition ne sont pas au programme."],
};
