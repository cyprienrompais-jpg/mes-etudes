// CPGE — s-cinematique. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "s-cinematique", matiere: "SII", titre: "Cinématique du solide, transmetteurs", filieres: ["MPSI", "PTSI"], etape: 8,
  intro: [intro("La cinématique décrit les mouvements sans s'occuper des forces : quelle vitesse en sortie d'un réducteur, au bout d'un bras de robot, sur la jante d'une roue ?")],
  notions: [
    { id: "vitesses", titre: "Vitesse des points d'un solide", cartes: [[
      def("Un solide est [r]indéformable[/r] : la distance entre deux de ses points reste constante."),
      def("[r]Champ des vitesses[/r] : V(B) = V(A) + BA ∧ Ω, où Ω est le vecteur vitesse de rotation."),
      expl("En rotation autour d'un axe fixe à la vitesse ω, un point à la distance R a une vitesse de norme V = Rω, perpendiculaire au rayon."),
      def("[r]Équiprojectivité[/r] : les projections de V(A) et V(B) sur la droite (AB) sont égales."),
      expl("En mouvement plan, le [r]centre instantané de rotation[/r] est le point de vitesse nulle : il est à l'intersection des perpendiculaires aux vitesses."),
    ]], minitest: [
      num("v1", "revision", () => { const R0 = R(2, 9), w = R(3, 20); return { enonce: `Un point à ${R0}0 cm de l'axe, ω = ${w} rad/s. Vitesse (m/s) ?`, reponse: frac(R0 * w, 10), explication: `V = Rω = 0,${R0} × ${w} = ${fr(R0 * w / 10)} m/s.` }; }),
      vf("v2", "revision", [
        V("Tous les points d'un solide en translation ont la même vitesse.", true, "Ω = 0 donc V(B) = V(A)."),
        V("Une translation circulaire est une rotation.", false, "Les trajectoires sont des cercles de même rayon, mais le solide ne tourne pas."),
      ]),
    ] },
    { id: "composition", titre: "Composition des mouvements", cartes: [[
      def("Pour les solides 0, 1, 2 : [r]V(M, 2/0) = V(M, 2/1) + V(M, 1/0)[/r] et Ω(2/0) = Ω(2/1) + Ω(1/0)."),
      expl("Le solide 1 sert d'intermédiaire. On a aussi V(M, 1/2) = −V(M, 2/1)."),
      def("[r]Roulement sans glissement[/r] : au point de contact I, V(I, 2/1) = 0. Pour une roue de rayon R sur le sol : V(centre) = Rω."),
    ]], minitest: [
      num("c1", "revision", () => { const r = R(2, 6), w = R(5, 30); return { enonce: `Roue de rayon 0,${r} m roulant sans glisser à ω = ${w} rad/s. Vitesse du centre (m/s) ?`, reponse: frac(r * w, 10), explication: `V = Rω = ${fr(r * w / 10)} m/s.` }; }),
      vf("c2", "revision", [
        V("Au contact d'un roulement sans glissement, les vitesses des deux solides sont égales.", true, "La vitesse de glissement est nulle."),
        V("La vitesse du haut d'une roue qui roule est égale à celle du centre.", false, "Elle vaut 2Rω, le double."),
      ]),
    ] },
    { id: "transmetteurs", titre: "Transmetteurs", cartes: [[
      def("[r]Rapport de transmission[/r] r = {{ω_{sortie}/ω_{entrée}}}."),
      cases("Engrenages extérieurs : |r| = {{Z_{menante}/Z_{menée}}}, le sens s'inverse", "Train à plusieurs étages : |r| = produit des Z menantes divisé par le produit des Z menées", "Poulies-courroie : r = {{D_{menante}/D_{menée}}}, même sens", "Vis-écrou : v = {{p ω/2π}} (p = pas)", "Pignon-crémaillère : v = Rω"),
      def("Avec un rendement η : P_{sortie} = η P_{entrée}, et P = C ω pour un arbre."),
    ]], minitest: [
      num("t1", "revision", () => { const a = R(12, 25), k = R(2, 5); return { enonce: `Pignon menant ${a} dents, roue menée ${a * k} dents, entrée à ${k * 100} tr/min. Vitesse de sortie (tr/min, en valeur absolue) ?`, reponse: "100", explication: `|r| = {{${a}/${a * k}}} = {{1/${k}}} : ${k * 100}/${k} = 100.` }; }),
      num("t2", "revision", () => { const p = R(2, 6), n = R(1, 9) * 60; return { enonce: `Vis de pas ${p} mm tournant à ${n} tr/min. Vitesse de l'écrou (mm/s) ?`, reponse: `${p * n / 60}`, explication: `${n}/60 = ${n / 60} tr/s, fois ${p} mm = ${p * n / 60} mm/s.` }; }),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Réducteur à deux étages", enonce: [texte("Z1 = 20 entraîne Z2 = 60 ; Z3 = 15 (solidaire de Z2) entraîne Z4 = 45. Entrée à 1800 tr/min. Sortie ?")], corrige: [
      expl("r = {{20 × 15/60 × 45}} = {{1/9}}."), expl("Sortie : 200 tr/min, même sens que l'entrée (deux inversions)."),
    ] },
    { titre: "Exercice 2 · Treuil", enonce: [texte("Moteur à 1500 tr/min, réducteur 1/30, tambour de rayon 0,1 m. Vitesse de montée ?")], corrige: [
      expl("ω = 1500 × {{2π/60}} ÷ 30 = {{5π/3}} rad/s."), expl("v = Rω = 0,1 × {{5π/3}} ≈ 0,52 m/s."),
    ] },
    { titre: "Exercice 3 · Échelle qui glisse", enonce: [texte("Une barre AB glisse, A sur le sol, B contre un mur vertical. Où est le centre instantané de rotation ?")], corrige: [
      expl("V(A) est horizontale et V(B) verticale. Le CIR est à l'intersection de la verticale passant par A et de l'horizontale passant par B : le quatrième sommet du rectangle OAIB."),
    ] },
  ],
  testFinal: [
    num("q1", "comprehension", () => { const a = R(2, 4), b = R(2, 4); return { enonce: `Deux étages de réduction 1/${a} puis 1/${b}, entrée à ${a * b * 150} tr/min. Sortie (tr/min) ?`, reponse: "150", explication: `On divise par ${a * b}.` }; }),
    num("q2", "comprehension", () => { const r = R(2, 6), v = r * R(2, 9); return { enonce: `Roue de rayon 0,${r} m, voiture à ${fr(v / 10)} m/s sans glissement. ω (rad/s) ?`, reponse: `${v / r}`, explication: `ω = V/R = ${v / r}.` }; }),
    num("q3", "comprehension", () => { const v = R(2, 9); return { enonce: `Roue roulant sans glisser, centre à ${v} m/s. Vitesse du point le plus haut (m/s) ?`, reponse: `${2 * v}`, explication: `Le CIR est au sol : le haut est deux fois plus loin que le centre.` }; }),
    num("q4", "comprehension", () => { const C0 = R(2, 9), k = R(3, 9); return { enonce: `Réducteur de rapport 1/${k}, rendement 0,8, couple d'entrée ${C0 * 5} N·m. Couple de sortie (N·m) ?`, reponse: `${C0 * 4 * k}`, explication: `C_s = η C_e/r = 0,8 × ${C0 * 5} × ${k} = ${C0 * 4 * k}.` }; }),
    qcm("q5", "comprehension", [
      Q("Une courroie relie deux poulies (sans croisement). Les poulies tournent :", ["dans le même sens", "en sens inverses", "à la même vitesse toujours", "autour du même axe"], "La courroie impose le même sens.", { 1: "Ce serait le cas d'engrenages extérieurs.", 2: "Seulement si les diamètres sont égaux.", 3: "Les axes sont distincts." }),
      Q("Deux points A et B d'un solide : V(A) est perpendiculaire à (AB). Alors V(B) :", ["est perpendiculaire à (AB) ou nulle", "est parallèle à (AB)", "égale V(A)", "est nulle"], "Équiprojectivité : la projection de V(B) sur (AB) est nulle.", { 1: "Sa projection sur (AB) doit être nulle.", 2: "Seulement en translation.", 3: "Pas forcément." }),
    ]),
    vf("q6", "comprehension", [
      V("Une roue libre intermédiaire dans un train d'engrenages change le rapport.", false, "Elle change seulement le sens."),
      V("Une vis-écrou transforme une rotation en translation.", true, "v = pω/2π."),
      V("La puissance de sortie d'un réducteur réel dépasse celle d'entrée.", false, "Le rendement est inférieur à 1."),
    ]),
  ],
  verifications: ["Exercices recalculés ; générateurs tirés 60 fois."],
  imprecisions: ["Les torseurs cinématiques et les trains épicycloïdaux sont à compléter avec le cours."],
};
