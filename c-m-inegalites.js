// CPGE — Étape 1 (Maths, MPSI et PTSI) : Inégalités et valeur absolue.
// Contenu rédigé par Claude à partir du programme officiel 2021 (techniques fondamentales de calcul en analyse : inégalités dans ℝ ; nombres réels : partie entière). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };
const dfrac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; const s = p < 0 ? "−" : ""; return q === 1 ? `${s}${Math.abs(p)}` : `${s}{{${Math.abs(p)}/${q}}}`; };
const N = (x) => (x < 0 ? `−${Math.abs(x)}` : `${x}`); // entier affiché
const P = (x) => (x < 0 ? `(−${Math.abs(x)})` : `${x}`); // entier entre parenthèses s'il est négatif
const D = (t) => { const s = t < 0 ? "−" : "", a = Math.abs(t); return a % 10 ? `${s}${Math.floor(a / 10)},${a % 10}` : `${s}${a / 10}`; }; // t dixièmes -> « 3,7 »
const fl = (p, q) => Math.floor(p / q); // partie entière de p/q (entiers)
const xm = (a, v = "x") => (a < 0 ? `${v} + ${-a}` : a === 0 ? v : `${v} − ${a}`); // « x − a »
const cst = (c) => (c < 0 ? ` − ${-c}` : c > 0 ? ` + ${c}` : ""); // « + c » signé
const cf = (c) => (Math.abs(c) === 1 ? "" : `${Math.abs(c)}`); // coefficient sans 1
const poly = (cs) => { // [a, b, c] -> « a x^{2} + b x + c »
  const deg = cs.length - 1; let s = "";
  cs.forEach((c, i) => { if (!c) return; const d = deg - i, a = Math.abs(c), mon = d === 0 ? "" : d === 1 ? "x" : `x^{${d}}`; const coef = a === 1 && d > 0 ? "" : `${a}`; s += s ? ` ${c < 0 ? "−" : "+"} ${coef}${mon}` : `${c < 0 ? "−" : ""}${coef}${mon}`; });
  return s || "0";
};

// Petits outils de dessin (SVG sur fond noir)
const r1 = (x) => Math.round(x * 10) / 10;
const SV = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const TX = (x, y, s, c = "#fff", a = "middle", fs = 12) => `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const LN = (x1, y1, x2, y2, c = "#fff", w = 1.5, d = "") => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const DOT = (x, y, c = "#fff", r = 4) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const ODOT = (x, y, c = "#fff", r = 4) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="#000" stroke="${c}" stroke-width="1.5"/>`;
const ARROW = `<defs><marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#fff"/></marker></defs>`;
const AXE = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#fff" stroke-width="1.5" marker-end="url(#fl)"/>`;

const FIG_DIST = SV(320, 95, ARROW + AXE(10, 310, 50) + `<line x1="70" y1="50" x2="250" y2="50" stroke="#4ea4ff" stroke-width="6"/>` + DOT(70, 50, "#4ea4ff") + DOT(250, 50, "#4ea4ff") + DOT(160, 50, "#ffa53a") +
  TX(70, 75, "a − r") + TX(160, 75, "a", "#ffa53a") + TX(250, 75, "a + r") + TX(115, 36, "r", "#c792ff") + TX(205, 36, "r", "#c792ff") + LN(70, 28, 158, 28, "#c792ff", 1) + LN(162, 28, 250, 28, "#c792ff", 1));
const FIG_TRI = SV(320, 100, ARROW + AXE(10, 310, 60) + DOT(50, 60) + DOT(150, 60, "#ffa53a") + DOT(270, 60) + TX(50, 85, "x") + TX(150, 85, "y", "#ffa53a") + TX(270, 85, "z") +
  `<path d="M 50 52 Q 100 20 150 52" fill="none" stroke="#4ea4ff" stroke-width="1.5"/><path d="M 150 52 Q 210 20 270 52" fill="none" stroke="#4ea4ff" stroke-width="1.5"/><path d="M 50 68 Q 160 98 270 68" fill="none" stroke="#35d07f" stroke-width="1.5"/>` +
  TX(100, 24, "|x − y|", "#4ea4ff") + TX(210, 24, "|y − z|", "#4ea4ff") + TX(160, 97, "|x − z|", "#35d07f"));
const FIG_FLOOR = (() => {
  const X = (x) => 160 + 45 * x, Y = (y) => 110 - 30 * y;
  let s = LN(10, Y(0), 310, Y(0), "#fff", 1) + LN(X(0), 10, X(0), 200, "#fff", 1);
  for (let n = -3; n <= 2; n++) { s += LN(X(n), Y(n), X(n + 1), Y(n), "#4ea4ff", 2.5) + DOT(X(n), Y(n), "#4ea4ff") + ODOT(X(n + 1), Y(n), "#4ea4ff"); if (n) s += TX(X(n), Y(0) + 16, N(n), "#fff", "middle", 11); }
  for (const n of [-2, 1, 2]) s += TX(X(0) - 6, Y(n) + 4, N(n), "#fff", "end", 11);
  s += LN(X(-3.4), Y(-3.4), X(3.2), Y(3.2), "#ffa53a", 1, "4 4") + TX(X(2.4), Y(3.2) + 6, "y = x", "#ffa53a", "end");
  return SV(320, 210, s);
})();
const FIG_EXO1 = SV(320, 100, ARROW + AXE(10, 310, 50) + `<line x1="40" y1="50" x2="290" y2="50" stroke="#35d07f" stroke-width="6"/>` + [[-2, 40], [-1, 90], [2, 240], [3, 290]].map(([v, x]) => DOT(x, 50, v === -2 || v === 3 ? "#35d07f" : "#ffa53a") + TX(x, 75, N(v))).join("") +
  TX(65, 30, "−2x + 1", "#4ea4ff", "middle", 11) + TX(165, 30, "3", "#4ea4ff", "middle", 11) + TX(265, 30, "2x − 1", "#4ea4ff", "middle", 11));

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "piège classique" }, { c: "v", x: "valeur absolue, distance" }];

export default {
  id: "m-inegalites",
  module: "cpge",
  matiere: "Maths",
  titre: "Inégalités et valeur absolue",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 1,
  prerequis: ["Niveau bac : calcul algébrique, résolution d'inéquations, tableaux de signes"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "En analyse, on passe son temps à **comparer** : montrer qu'une quantité est petite, qu'une suite est bornée, qu'une erreur d'approximation est inférieure à 10^{−3}. En physique, on vérifie qu'un terme est négligeable devant un autre." },
    { t: "intro", x: "Ce chapitre donne les règles pour manipuler les inégalités **sans se tromper de sens**, ainsi que deux outils très utilisés : la valeur absolue (une distance) et la partie entière." },
    { t: "liste", items: ["Appliquer les règles de calcul sur les inégalités et encadrer", "Utiliser la valeur absolue comme une distance", "Utiliser l'inégalité triangulaire", "Calculer et encadrer une partie entière", "Majorer, minorer, borner (majorant, maximum)", "Résoudre une inéquation sans perdre de solution"] },
  ],
  notions: [
    {
      id: "regles",
      titre: "Règles de calcul sur les inégalités",
      cartes: [
        [
          { t: "def", x: "Pour tous réels a, b, c : [r]a ≤ b ⟺ a + c ≤ b + c[/r]. On peut ajouter ou retrancher un même nombre des deux côtés." },
          { t: "def", x: "Multiplier par un nombre : si c > 0, [r]a ≤ b ⟺ ac ≤ bc[/r] ; si c < 0, [r]a ≤ b ⟺ ac ≥ bc[/r] (le sens **change**)." },
          { t: "cases", items: ["a ≤ b et c ≤ d ⟹ a + c ≤ b + d (on peut **additionner**)", "0 ≤ a ≤ b et 0 ≤ c ≤ d ⟹ ac ≤ bd (on multiplie si **tout est positif**)", "0 < a ≤ b ⟹ {{1/b}} ≤ {{1/a}} (inverse de positifs : le sens change)", "0 ≤ a ≤ b ⟹ a^{2} ≤ b^{2} et √a ≤ √b"] },
          { t: "expl", x: "[o]Piège[/o] : on ne **soustrait** jamais deux inégalités membre à membre. Pour majorer a − c, on majore a et on **minore** c, car a − c = a + (−c)." },
          { t: "expl", x: "Pour comparer deux nombres, on étudie souvent le signe de leur différence. Exemple : x^{2} + 1 − 2x = (x − 1)^{2} ≥ 0, donc x^{2} + 1 ≥ 2x pour tout réel x." },
        ],
        [
          { t: "def", x: "[r]Intervalles[/r] : x ∈ [a ; b] ⟺ a ≤ x ≤ b ; x ∈ ]a ; b[ ⟺ a < x < b ; x ∈ [a ; +∞[ ⟺ x ≥ a." },
          { t: "expl", x: "Encadrer, c'est trouver une borne inférieure et une borne supérieure. Exemple avec 2 ≤ x ≤ 3 et 1 ≤ y ≤ 4 :" },
          { t: "cases", items: ["x + y ∈ [3 ; 7]", "x − y ∈ [2 − 4 ; 3 − 1] = [−2 ; 2]", "xy ∈ [2 ; 12] (tout est positif)", "{{x/y}} ∈ [{{2/4}} ; {{3/1}}] = [{{1/2}} ; 3]"] },
          { t: "expl", x: "Pour {{x/y}} : le plus petit quotient s'obtient avec le plus petit numérateur et le plus **grand** dénominateur." },
        ],
      ],
      minitest: [
        { id: "re1", type: "calcul", niveau: "revision", gen: () => {
          const a = R(1, 5), b = a + R(1, 5), c = R(1, 5), d = c + R(1, 5), k = R(0, 5);
          const Q = [["la valeur maximale de x + y", `${b + d}`, `${b} + ${d}`, N(b + d)], ["la valeur minimale de x − y", `${a - d}`, `${a} − ${d}`, N(a - d)], ["la valeur maximale de x − y", `${b - c}`, `${b} − ${c}`, N(b - c)], ["la valeur maximale de xy", `${b * d}`, `${b} × ${d}`, N(b * d)], ["la valeur minimale de {{x/y}}", frac(a, d), `{{${a}/${d}}}`, dfrac(a, d)], ["la valeur maximale de {{x/y}}", frac(b, c), `{{${b}/${c}}}`, dfrac(b, c)]][k];
          return { enonce: `On sait que ${a} ≤ x ≤ ${b} et ${c} ≤ y ≤ ${d}. Donne ${Q[0]}.`, reponse: Q[1], explication: `${[0, 3].includes(k) ? "On prend les deux plus grandes valeurs" : k === 1 ? "On prend x le plus petit et y le plus grand (on soustrait le plus possible)" : k === 2 ? "On prend x le plus grand et y le plus petit" : k === 4 ? "Plus petit numérateur, plus grand dénominateur" : "Plus grand numérateur, plus petit dénominateur"} : ${Q[2]} = ${Q[3]}.` };
        } },
        { id: "re2", type: "qcm", niveau: "revision", gen: () => {
          const k = R(2, 9);
          return { enonce: `On sait que a ≤ b. Quelle inégalité est toujours vraie ?`, options: [`−${k}a ≥ −${k}b`, `−${k}a ≤ −${k}b`, `a − ${k} ≥ b − ${k}`, `{{a|−${k}}} ≤ {{b|−${k}}}`], correct: 0, explication: `On multiplie par −${k} < 0 : le sens de l'inégalité change.`, pourquoi: { 1: `Multiplier par un nombre négatif change le sens.`, 2: `Retrancher ${k} ne change pas le sens : a − ${k} ≤ b − ${k}.`, 3: `Diviser par −${k} revient à multiplier par un négatif : le sens change.` } };
        } },
        { id: "re3", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour tous réels a et b : a ≤ b ⟹ a^{2} ≤ b^{2}.", reponse: false, explication: "Faux pour des négatifs : −3 ≤ 1 mais 9 > 1. La règle n'est vraie que si 0 ≤ a ≤ b." },
          { enonce: "Si 0 < a ≤ b, alors {{1/a}} ≥ {{1/b}}.", reponse: true, explication: "La fonction inverse est décroissante sur ]0 ; +∞[ : le sens change." },
          { enonce: "Si a ≤ b et c ≤ d, alors a − c ≤ b − d.", reponse: false, explication: "On ne soustrait pas des inégalités. Contre-exemple : 0 ≤ 1 et 0 ≤ 5 mais 0 − 0 = 0 > 1 − 5 = −4." },
        ] },
      ],
    },
    {
      id: "valabs",
      titre: "Valeur absolue",
      cartes: [
        [
          { t: "def", x: "[r]Valeur absolue[/r] : |x| = x si x ≥ 0, et |x| = −x si x < 0. Autrement dit, |x| = max(x ; −x)." },
          { t: "cases", items: ["|−5| = 5 et |5| = 5", "|x| ≥ 0, et |x| = 0 ⟺ x = 0", "|xy| = |x| × |y|", "|{{x/y}}| = {{∣x∣/∣y∣}} (y ≠ 0)", "√(x^{2}) = |x|", "|x|^{2} = x^{2}"] },
          { t: "expl", x: "[o]Piège[/o] : √(x^{2}) n'est pas égal à x quand x < 0. Par exemple √((−3)^{2}) = √9 = 3 = |−3|." },
        ],
        [
          { t: "def", x: "[v]|x − a|[/v] est la **distance** entre x et a sur la droite réelle. En particulier |x| est la distance de x à 0." },
          { t: "def", x: "Pour r ≥ 0 : [r]|x − a| ≤ r ⟺ a − r ≤ x ≤ a + r[/r], c'est-à-dire x ∈ [a − r ; a + r]." },
          { t: "figure", svg: FIG_DIST, legende: "Les x à distance au plus r de a forment l'intervalle [a − r ; a + r]." },
          { t: "cases", items: ["|x| ≤ r ⟺ −r ≤ x ≤ r", "|x − a| < r ⟺ x ∈ ]a − r ; a + r[", "|x − a| > r ⟺ x < a − r ou x > a + r"] },
          { t: "formule", x: "|2x − 3| ≤ 5 ⟺ −5 ≤ 2x − 3 ≤ 5 ⟺ −2 ≤ 2x ≤ 8 ⟺ −1 ≤ x ≤ 4" },
        ],
      ],
      minitest: [
        { id: "va1", type: "calcul", niveau: "revision", gen: () => {
          const k = R(1, 3), a = R(-6, 9), r = R(1, 8), up = Math.random() < 0.5;
          const kx = k === 1 ? "x" : `${k}x`, b = up ? a + r : a - r;
          return { enonce: `|${xm(a, kx)}| ≤ ${r} ⟺ x ∈ [α ; β]. Donne ${up ? "β" : "α"}.`, reponse: frac(b, k), explication: `−${r} ≤ ${xm(a, kx)} ≤ ${r} ⟺ ${N(a - r)} ≤ ${kx} ≤ ${N(a + r)}${k > 1 ? ` ⟺ ${dfrac(a - r, k)} ≤ x ≤ ${dfrac(a + r, k)}` : ""}. Donc ${up ? "β" : "α"} = ${dfrac(b, k)}.` };
        } },
        { id: "va2", type: "qcm", niveau: "revision", gen: () => {
          let a; do { a = R(-6, 6); } while (!a); const r = R(1, 5);
          return { enonce: `|${xm(a)}| < ${r} ⟺ x ∈ …`, options: [`]${N(a - r)} ; ${N(a + r)}[`, `]−∞ ; ${N(a + r)}[`, `]−${r} ; ${r}[`, `[${N(a - r)} ; ${N(a + r)}]`], correct: 0, explication: `Les x à distance strictement inférieure à ${r} de ${N(a)} : ]${N(a)} − ${r} ; ${N(a)} + ${r}[.`, pourquoi: { 1: `Il manque la borne de gauche : −${r} < ${xm(a)} aussi.`, 2: `C'est |x| < ${r} : le centre est ${N(a)}, pas 0.`, 3: "L'inégalité est stricte : les bornes sont exclues." } };
        } },
        { id: "va3", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour tout réel x, √(x^{2}) = x.", reponse: false, explication: "√(x^{2}) = |x|. Pour x = −2 : √4 = 2 ≠ −2." },
          { enonce: "Pour tous réels a et b, |a − b| = |b − a|.", reponse: true, explication: "b − a = −(a − b) et |−y| = |y| : la distance de a à b est celle de b à a." },
          { enonce: "Pour tous réels x et y, |x + y| = |x| + |y|.", reponse: false, explication: "Faux pour x = 1, y = −1 : |0| = 0 ≠ 2. On a seulement l'inégalité triangulaire |x + y| ≤ |x| + |y|." },
        ] },
      ],
    },
    {
      id: "triangulaire",
      titre: "Inégalité triangulaire",
      cartes: [
        [
          { t: "def", x: "[r]Inégalité triangulaire[/r] : pour tous réels x et y, |x + y| ≤ |x| + |y|. Il y a égalité si et seulement si x et y sont de même signe (xy ≥ 0)." },
          { t: "def", x: "Seconde forme : pour tous réels x et y, [r]||x| − |y|| ≤ |x − y|[/r]." },
          { t: "expl", x: "Preuve : −|x| ≤ x ≤ |x| et −|y| ≤ y ≤ |y|. On additionne : −(|x| + |y|) ≤ x + y ≤ |x| + |y|, c'est-à-dire |x + y| ≤ |x| + |y|." },
          { t: "figure", svg: FIG_TRI, legende: "En distances : |x − z| ≤ |x − y| + |y − z|. Passer par y ne raccourcit jamais le trajet." },
        ],
        [
          { t: "expl", x: "Elle se généralise à n termes : |Σ[k=1;n] a_{k}| ≤ Σ[k=1;n] |a_{k}|." },
          { t: "expl", x: "Usage typique : **majorer** une expression quand on connaît une borne de |x|. On majore chaque terme en valeur absolue." },
          { t: "formule", x: "Si |x| ≤ 2 : |x^{3} − 3x + 1| ≤ |x|^{3} + 3|x| + 1 ≤ 8 + 6 + 1 = 15" },
          { t: "expl", x: "[o]Attention[/o] : l'inégalité triangulaire donne une borne, souvent pas la meilleure. Ici le vrai maximum de |x^{3} − 3x + 1| sur [−2 ; 2] vaut 3 : 15 est un majorant correct mais large." },
        ],
      ],
      minitest: [
        { id: "tr1", type: "calcul", niveau: "revision", gen: () => {
          let a, b, c; do { a = R(-4, 4); b = R(-6, 6); c = R(-5, 5); } while (!a || !b || !c);
          const m = R(1, 3), M = Math.abs(a) * m * m + Math.abs(b) * m + Math.abs(c);
          return { enonce: `On sait que |x| ≤ ${m}. Quel majorant de |${poly([a, b, c])}| obtient-on avec l'inégalité triangulaire (en majorant chaque terme) ?`, reponse: `${M}`, explication: `|${poly([a, b, c])}| ≤ ${cf(a)}|x|^{2} + ${cf(b)}|x| + ${Math.abs(c)} ≤ ${Math.abs(a)} × ${m * m} + ${Math.abs(b)} × ${m} + ${Math.abs(c)} = ${M}.` };
        } },
        { id: "tr2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelles inégalités sont vraies pour tous réels x et y ? (plusieurs réponses)", options: ["|x − y| ≤ |x| + |y|", "|x| − |y| ≤ |x − y|", "|x + y| ≥ |x| + |y|", "|x − y| ≤ |x| − |y|"], correct: [0, 1], explication: "|x − y| = |x + (−y)| ≤ |x| + |y| ; la seconde forme donne |x| − |y| ≤ ||x| − |y|| ≤ |x − y|.", pourquoi: { 2: "C'est le sens inverse de l'inégalité triangulaire (faux pour x = 1, y = −1).", 3: "Faux pour x = 0, y = 1 : 1 ≤ −1 est faux." } },
          { enonce: "Dans quel cas a-t-on |x + y| = |x| + |y| ?", options: ["Si et seulement si xy ≥ 0", "Si et seulement si x = y", "Toujours", "Jamais"], correct: 0, explication: "Égalité si x et y sont de même signe (ou l'un est nul), c'est-à-dire xy ≥ 0.", pourquoi: { 1: "x = 1 et y = 2 donnent aussi l'égalité.", 2: "Faux pour x = 1, y = −1." } },
        ] },
        { id: "tr3", type: "vf", niveau: "revision", gen: () => {
          let x, y; do { x = R(-9, 9); y = R(-9, 9); } while (!x || !y);
          const l = Math.abs(x + y), r = Math.abs(x) + Math.abs(y);
          return { enonce: `|${N(x)} + ${P(y)}| = |${N(x)}| + |${N(y)}|.`, reponse: l === r, explication: `À gauche : |${N(x + y)}| = ${l}. À droite : ${Math.abs(x)} + ${Math.abs(y)} = ${r}. ${l === r ? "Égalité : les deux nombres sont de même signe." : "Les deux nombres sont de signes contraires : l'inégalité est stricte."}` };
        } },
      ],
    },
    {
      id: "partie-entiere",
      titre: "Partie entière",
      cartes: [
        [
          { t: "def", x: "Pour tout réel x, il existe un **unique** entier n tel que n ≤ x < n + 1. C'est la [r]partie entière[/r] de x, notée ⌊x⌋." },
          { t: "cases", items: ["⌊3,7⌋ = 3", "⌊5⌋ = 5", "⌊π⌋ = 3", "⌊−2,3⌋ = −3 (et pas −2 !)", "⌊−4⌋ = −4"] },
          { t: "figure", svg: FIG_FLOOR, legende: "Graphe de x ↦ ⌊x⌋ : un escalier. Point plein à gauche de chaque marche (valeur atteinte), point creux à droite." },
        ],
        [
          { t: "def", x: "[r]Encadrements[/r] : pour tout réel x, ⌊x⌋ ≤ x < ⌊x⌋ + 1, et de façon équivalente x − 1 < ⌊x⌋ ≤ x." },
          { t: "expl", x: "Pour tout entier k : ⌊x + k⌋ = ⌊x⌋ + k. [o]Mais[/o] en général ⌊x + y⌋ ≠ ⌊x⌋ + ⌊y⌋ : ⌊0,5 + 0,5⌋ = 1 alors que ⌊0,5⌋ + ⌊0,5⌋ = 0." },
          { t: "expl", x: "Pour un nombre négatif, on arrondit vers le **bas** (vers −∞), pas vers 0." },
          { t: "formule", x: "Nombre de multiples de 7 entre 1 et 100 : ⌊{{100/7}}⌋ = ⌊14,28…⌋ = 14" },
          { t: "expl", x: "Pour montrer que ⌊x⌋ = n, il suffit de prouver que n est un entier et que n ≤ x < n + 1." },
        ],
      ],
      minitest: [
        { id: "pe1", type: "calcul", niveau: "revision", gen: () => {
          const t = R(-99, 99) * 10 + R(1, 9) * (Math.random() < 0.5 ? 1 : -1); // dixièmes, non entier
          const f = fl(t, 10);
          return { enonce: `Calcule ⌊${D(t)}⌋.`, reponse: `${f}`, explication: `${N(f)} ≤ ${D(t)} < ${N(f + 1)}, donc ⌊${D(t)}⌋ = ${N(f)}.${t < 0 ? " Pour un négatif, on descend vers −∞." : ""}` };
        } },
        { id: "pe2", type: "calcul", niveau: "revision", gen: () => {
          const k = R(3, 13), n = R(50, 500), c = fl(n, k);
          return { enonce: `Combien y a-t-il de multiples de ${k} entre 1 et ${n} (inclus) ?`, reponse: `${c}`, explication: `Les multiples sont ${k}, ${2 * k}, …, ${k}m avec ${k}m ≤ ${n}, soit m ≤ {{${n}/${k}}}. Il y en a ⌊{{${n}/${k}}}⌋ = ${c}.` };
        } },
        { id: "pe3", type: "vf", niveau: "revision", variants: [
          { enonce: "⌊−1,5⌋ = −1.", reponse: false, explication: "−2 ≤ −1,5 < −1, donc ⌊−1,5⌋ = −2." },
          { enonce: "Pour tout réel x et tout entier k, ⌊x + k⌋ = ⌊x⌋ + k.", reponse: true, explication: "De ⌊x⌋ ≤ x < ⌊x⌋ + 1 on tire ⌊x⌋ + k ≤ x + k < ⌊x⌋ + k + 1, et ⌊x⌋ + k est entier." },
          { enonce: "Pour tous réels x et y, ⌊x + y⌋ = ⌊x⌋ + ⌊y⌋.", reponse: false, explication: "Contre-exemple : x = y = 0,5 donne ⌊1⌋ = 1 mais ⌊0,5⌋ + ⌊0,5⌋ = 0." },
        ] },
      ],
    },
    {
      id: "majorer",
      titre: "Majorer, minorer, borner",
      cartes: [
        [
          { t: "def", x: "Une partie A de ℝ est [r]majorée[/r] s'il existe un réel M tel que x ≤ M pour tout x ∈ A ; M est un **majorant**. A est **minorée** s'il existe m tel que m ≤ x pour tout x ∈ A. A est **bornée** si elle est majorée et minorée." },
          { t: "def", x: "Le [r]maximum[/r] de A est un majorant qui **appartient** à A (s'il existe, il est unique). De même pour le minimum." },
          { t: "expl", x: "Exemple : A = ]0 ; 1[. 1 est un majorant, 5 aussi, mais A n'a pas de maximum car 1 ∉ A (et aucun élément de A n'est plus grand que tous les autres)." },
          { t: "def", x: "Une fonction f est [r]bornée[/r] sur I s'il existe M ≥ 0 tel que |f(x)| ≤ M pour tout x ∈ I." },
        ],
        [
          { t: "expl", x: "Majorer une **fraction** de termes positifs : on majore le numérateur et on **minore** le dénominateur." },
          { t: "formule", x: "Pour x ∈ [1 ; 2] : 0 ≤ {{x^{2}|x + 3}} ≤ {{2^{2}|1 + 3}} = 1" },
          { t: "expl", x: "Majorer une **somme** : on majore chaque terme. Majorer une **différence** a − b : on majore a et on minore b." },
          { t: "expl", x: "Les fonctions cos et sin sont bornées par 1 : pour tout réel x, |{{sin x|x^{2} + 1}}| ≤ {{1|x^{2} + 1}} ≤ 1." },
          { t: "expl", x: "Un majorant obtenu ainsi n'est pas forcément le plus petit : il suffit qu'il soit **vrai**." },
        ],
      ],
      minitest: [
        { id: "ma1", type: "calcul", niveau: "revision", gen: () => {
          const a = R(1, 9), b = R(1, 6), p = R(1, 4), q = p + R(1, 3);
          return { enonce: `Pour x ∈ [${p} ; ${q}], on majore {{x^{2} + ${a}|x + ${b}}} en majorant le numérateur et en minorant le dénominateur. Quel majorant obtient-on ?`, reponse: frac(q * q + a, p + b), explication: `Numérateur ≤ ${q}^{2} + ${a} = ${q * q + a} ; dénominateur ≥ ${p} + ${b} = ${p + b} > 0. Majorant : ${dfrac(q * q + a, p + b)}.` };
        } },
        { id: "ma2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelles parties possèdent un maximum ? (plusieurs réponses)", options: ["[0 ; 1]", "{ {{1/n}} : n entier ≥ 1 }", "]0 ; 1[", "[0 ; +∞["], correct: [0, 1], explication: "Le maximum de [0 ; 1] est 1 ; celui de { {{1/n}} } est 1 (pour n = 1).", pourquoi: { 2: "1 majore ]0 ; 1[ mais n'en fait pas partie.", 3: "Cette partie n'est pas majorée." } },
          { enonce: "Quelles parties possèdent un minimum ? (plusieurs réponses)", options: ["[2 ; 5[", "ℕ", "{ {{1/n}} : n entier ≥ 1 }", "]2 ; 5]"], correct: [0, 1], explication: "Le minimum de [2 ; 5[ est 2 ; celui de ℕ est 0.", pourquoi: { 2: "0 minore cet ensemble mais n'y appartient pas, et {{1/n}} peut devenir aussi petit qu'on veut.", 3: "2 est exclu : pas de minimum." } },
        ] },
        { id: "ma3", type: "vf", niveau: "revision", variants: [
          { enonce: "Si M est un majorant de A, alors M + 1 est aussi un majorant de A.", reponse: true, explication: "Pour tout x ∈ A, x ≤ M ≤ M + 1." },
          { enonce: "Toute partie bornée non vide de ℝ possède un maximum.", reponse: false, explication: "]0 ; 1[ est bornée mais n'a pas de maximum." },
          { enonce: "f est bornée sur I si et seulement s'il existe M tel que |f(x)| ≤ M pour tout x ∈ I.", reponse: true, explication: "|f(x)| ≤ M ⟺ −M ≤ f(x) ≤ M : f est à la fois majorée et minorée." },
        ] },
      ],
    },
    {
      id: "inequations",
      titre: "Résoudre une inéquation",
      cartes: [
        [
          { t: "expl", x: "Méthode sûre : tout passer d'un côté, **factoriser**, puis faire un tableau de signes. [o]Ne multiplie jamais[/o] par une expression dont tu ne connais pas le signe." },
          { t: "formule", x: "{{1/x}} ≤ 1 ⟺ {{1 − x/x}} ≤ 0 ⟺ x < 0 ou x ≥ 1" },
          { t: "expl", x: "Si on avait multiplié par x sans réfléchir, on aurait trouvé 1 ≤ x et **perdu** toutes les solutions négatives." },
          { t: "expl", x: "Avec des valeurs absolues : on distingue les cas selon le signe de ce qu'il y a dedans, ou on élève au carré quand les deux membres sont positifs. Exemple : |x − 1| ≤ |x + 2| ⟺ (x − 1)^{2} ≤ (x + 2)^{2} ⟺ −2x + 1 ≤ 4x + 4 ⟺ x ≥ −{{1/2}}." },
        ],
        [
          { t: "def", x: "[r]Deux inégalités classiques[/r] : pour tous réels a et b, 2ab ≤ a^{2} + b^{2} (car (a − b)^{2} ≥ 0). Pour a ≥ 0 et b ≥ 0 : √(ab) ≤ {{a + b/2}}." },
          { t: "expl", x: "La seconde se déduit de la première appliquée à √a et √b. Elle dit que la moyenne géométrique est inférieure à la moyenne arithmétique, avec égalité si a = b." },
          { t: "formule", x: "Pour x > 0 : x + {{1/x}} ≥ 2 car x + {{1/x}} − 2 = {{(x − 1)^{2}|x}} ≥ 0" },
        ],
      ],
      minitest: [
        { id: "iq1", type: "qcm", niveau: "revision", gen: () => {
          let a, b; do { a = R(-6, 4); b = a + R(1, 6); } while (!a || !b); const le = Math.random() < 0.5;
          const inside = `[${N(a)} ; ${N(b)}]`, outside = `]−∞ ; ${N(a)}] ∪ [${N(b)} ; +∞[`;
          return { enonce: `Résous (${xm(a)})(${xm(b)}) ${le ? "≤" : "≥"} 0.`, options: [le ? inside : outside, le ? outside : inside, `]${N(a)} ; ${N(b)}[`, `[${N(b)} ; +∞[`], correct: 0, explication: `Le produit est négatif entre les racines ${N(a)} et ${N(b)}, positif à l'extérieur, nul aux racines (bornes incluses). Solution : ${le ? inside : outside}.`, pourquoi: { 1: `C'est la solution de l'inéquation ${le ? "≥" : "≤"} 0.`, 2: "L'inégalité est large : les racines sont solutions.", 3: "Il manque une partie : fais le tableau de signes des deux facteurs." } };
        } },
        { id: "iq2", type: "qcm", niveau: "revision", gen: () => {
          const c = R(2, 9);
          return { enonce: `Résous {{1/x}} < ${c} (x ≠ 0).`, options: [`]−∞ ; 0[ ∪ ]{{1/${c}}} ; +∞[`, `]{{1/${c}}} ; +∞[`, `]0 ; {{1/${c}}}[`, `]−∞ ; {{1/${c}}}[`], correct: 0, explication: `{{1/x}} − ${c} = {{1 − ${c}x/x}} < 0 : tableau de signes avec les valeurs 0 et {{1/${c}}}. Tout x < 0 convient (car {{1/x}} < 0 < ${c}).`, pourquoi: { 1: "Tu as multiplié par x sans connaître son signe : les x négatifs sont aussi solutions.", 2: `Ce sont les x où {{1/x}} > ${c}.`, 3: "0 est interdit, et les x de ]0 ; {{1/" + c + "}}] ne conviennent pas." } };
        } },
        { id: "iq3", type: "vf", niveau: "revision", variants: [
          { enonce: "Pour tous réels a et b, 2ab ≤ a^{2} + b^{2}.", reponse: true, explication: "a^{2} + b^{2} − 2ab = (a − b)^{2} ≥ 0." },
          { enonce: "Pour tous réels non nuls x et y : x ≤ y ⟹ {{1/x}} ≥ {{1/y}}.", reponse: false, explication: "Contre-exemple : −1 ≤ 1 mais {{1/−1}} = −1 < 1. La règle exige que x et y soient de même signe." },
          { enonce: "Pour tout réel x > 0, x + {{1/x}} ≥ 2.", reponse: true, explication: "x + {{1/x}} − 2 = {{(x − 1)^{2}|x}} ≥ 0 pour x > 0." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Somme de deux valeurs absolues",
      enonce: [{ t: "texte", x: "Résous dans ℝ l'inéquation |x − 2| + |x + 1| ≤ 5." }],
      corrige: [
        { t: "expl", x: "Les expressions changent de signe en x = 2 et x = −1 : on étudie trois cas." },
        { t: "expl", x: "Si x ≤ −1 : |x − 2| + |x + 1| = (2 − x) + (−x − 1) = −2x + 1. Alors −2x + 1 ≤ 5 ⟺ x ≥ −2. Solutions : [−2 ; −1]." },
        { t: "expl", x: "Si −1 ≤ x ≤ 2 : (2 − x) + (x + 1) = 3 ≤ 5, toujours vrai. Solutions : [−1 ; 2]." },
        { t: "expl", x: "Si x ≥ 2 : (x − 2) + (x + 1) = 2x − 1 ≤ 5 ⟺ x ≤ 3. Solutions : [2 ; 3]." },
        { t: "figure", svg: FIG_EXO1, legende: "Expression sur chaque zone (en bleu) et ensemble des solutions (en vert)." },
        { t: "formule", x: "S = [−2 ; 3]" },
        { t: "texte", x: "Vérification : en x = 3, |1| + |4| = 5 ≤ 5 ; en x = 3,1, 1,1 + 4,1 = 5,2 > 5." },
      ],
    },
    {
      titre: "Exercice 2 — Majorer avec l'inégalité triangulaire",
      enonce: [{ t: "texte", x: "Montre que pour tout x ∈ [−1 ; 2], |x^{3} − 2x + 1| ≤ 13." }],
      corrige: [
        { t: "expl", x: "Pour x ∈ [−1 ; 2], on a |x| ≤ 2." },
        { t: "expl", x: "Inégalité triangulaire : |x^{3} − 2x + 1| ≤ |x|^{3} + 2|x| + 1." },
        { t: "formule", x: "|x^{3} − 2x + 1| ≤ 2^{3} + 2 × 2 + 1 = 13" },
        { t: "texte", x: "Remarque : 13 est un majorant correct mais large. Une étude de fonction montre que le maximum de |x^{3} − 2x + 1| sur [−1 ; 2] vaut 5 (atteint en x = 2)." },
      ],
    },
    {
      titre: "Exercice 3 — Partie entière de 2x",
      enonce: [{ t: "texte", x: "Montre que pour tout réel x, ⌊2x⌋ − 2⌊x⌋ vaut 0 ou 1." }],
      corrige: [
        { t: "expl", x: "On pose n = ⌊x⌋ et r = x − n. Par définition, 0 ≤ r < 1." },
        { t: "expl", x: "2x = 2n + 2r avec 0 ≤ 2r < 2. Comme 2n est entier, ⌊2x⌋ = 2n + ⌊2r⌋." },
        { t: "expl", x: "Si 0 ≤ r < {{1/2}} : 0 ≤ 2r < 1, donc ⌊2r⌋ = 0. Si {{1/2}} ≤ r < 1 : 1 ≤ 2r < 2, donc ⌊2r⌋ = 1." },
        { t: "formule", x: "⌊2x⌋ − 2⌊x⌋ = ⌊2r⌋ ∈ {0 ; 1}" },
        { t: "texte", x: "Vérification : x = 1,3 donne ⌊2,6⌋ − 2 × 1 = 0 ; x = 1,7 donne ⌊3,4⌋ − 2 = 1 ; x = −0,3 donne ⌊−0,6⌋ − 2 × (−1) = −1 + 2 = 1." },
      ],
    },
    {
      titre: "Exercice 4 — Une inégalité classique",
      enonce: [{ t: "texte", x: "Montre que pour tous réels a > 0 et b > 0 : (a + b)({{1/a}} + {{1/b}}) ≥ 4. Quand a-t-on égalité ?" }],
      corrige: [
        { t: "expl", x: "On développe : (a + b)({{1/a}} + {{1/b}}) = 1 + {{a/b}} + {{b/a}} + 1 = 2 + {{a/b}} + {{b/a}}." },
        { t: "expl", x: "{{a/b}} + {{b/a}} − 2 = {{a^{2} + b^{2} − 2ab|ab}} = {{(a − b)^{2}|ab}} ≥ 0, car ab > 0." },
        { t: "formule", x: "(a + b)({{1/a}} + {{1/b}}) = 4 + {{(a − b)^{2}|ab}} ≥ 4" },
        { t: "texte", x: "Égalité si et seulement si (a − b)^{2} = 0, c'est-à-dire a = b. Vérification : a = 1, b = 3 donne 4 × {{4/3}} = {{16/3}} ≥ 4." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "qcm", niveau: "comprehension", gen: () => {
      let a; do { a = R(-6, 6); } while (!a); const r = R(1, 5);
      return { enonce: `Résous |${xm(a)}| ≥ ${r}.`, options: [`]−∞ ; ${N(a - r)}] ∪ [${N(a + r)} ; +∞[`, `[${N(a - r)} ; ${N(a + r)}]`, `[${N(a + r)} ; +∞[`, `]−∞ ; ${N(a - r)}[ ∪ ]${N(a + r)} ; +∞[`], correct: 0, explication: `Les x à distance au moins ${r} de ${N(a)} : x ≤ ${N(a - r)} ou x ≥ ${N(a + r)} (bornes incluses car l'inégalité est large).`, pourquoi: { 1: "C'est |x − a| ≤ r : ici on veut être loin du centre.", 2: `Il manque les x ≤ ${N(a - r)}.`, 3: "Les bornes sont solutions (inégalité large)." } };
    } },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => {
      const a = R(-6, 3), b = a + R(1, 6), c = b - a + R(1, 8), up = Math.random() < 0.5;
      const v = up ? a + b + c : a + b - c;
      return { enonce: `L'ensemble des solutions de |${xm(a)}| + |${xm(b)}| ≤ ${c} est un intervalle [α ; β]. Donne ${up ? "β" : "α"}.`, reponse: frac(v, 2), explication: `Pour x ≥ ${N(b)} : (${xm(a)}) + (${xm(b)}) = 2x${cst(-a - b)} ≤ ${c} ⟺ x ≤ ${dfrac(a + b + c, 2)}. Pour x ≤ ${N(a)} : (${xm(-a, "−x").replace("−x + ", "−x + ")}) + (${xm(-b, "−x")}) = −2x${cst(a + b)} ≤ ${c} ⟺ x ≥ ${dfrac(a + b - c, 2)}. Entre les deux, la somme vaut ${b - a} ≤ ${c}. Donc ${up ? "β" : "α"} = ${dfrac(v, 2)}.` };
    } },
    { id: "f3", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles implications sont vraies pour tous réels x, y, z, t ?", options: ["x ≤ y ⟹ x^{3} ≤ y^{3}", "0 < x ≤ y ⟹ {{1/x}} ≥ {{1/y}}", "x ≤ y ⟹ x^{2} ≤ y^{2}", "x ≤ y et z ≤ t ⟹ x − z ≤ y − t"], correct: [0, 1], explication: "x ↦ x^{3} est croissante sur ℝ ; x ↦ {{1/x}} est décroissante sur ]0 ; +∞[.", pourquoi: { 2: "Faux avec x = −3 et y = 1.", 3: "On ne soustrait pas des inégalités : x = z = 0, y = 1, t = 5 donne 0 ≤ −4, faux." } },
      { enonce: "Quelles affirmations sont vraies pour tous réels x et y ?", options: ["|x| ≤ |y| ⟹ x^{2} ≤ y^{2}", "x ≤ y ⟹ ⌊x⌋ ≤ ⌊y⌋", "⌊x⌋ ≤ ⌊y⌋ ⟹ x ≤ y", "⌊−x⌋ = −⌊x⌋"], correct: [0, 1], explication: "Le carré est croissant sur [0 ; +∞[ ; la partie entière est croissante.", pourquoi: { 2: "Faux pour x = 1,8 et y = 1,2 : ⌊x⌋ = ⌊y⌋ = 1 mais x > y.", 3: "Faux pour x = 0,5 : ⌊−0,5⌋ = −1 alors que −⌊0,5⌋ = 0." } },
    ] },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => {
      const integer = Math.random() < 0.25, t = integer ? R(-20, 20) * 10 : R(-99, 99) * 10 + R(1, 9) * pick([1, -1]);
      const s = fl(t, 10) + fl(-t, 10);
      return { enonce: `Calcule ⌊${D(t)}⌋ + ⌊${D(-t)}⌋.`, reponse: `${s}`, explication: `⌊${D(t)}⌋ = ${N(fl(t, 10))} et ⌊${D(-t)}⌋ = ${N(fl(-t, 10))}, d'où ${N(s)}. En général ⌊x⌋ + ⌊−x⌋ vaut 0 si x est entier et −1 sinon.` };
    } },
    { id: "f5", type: "calcul", niveau: "comprehension", gen: () => {
      const a = R(1, 5), b = a + R(1, 4), c = R(1, 5), d = c + R(1, 4), wantMin = Math.random() < 0.5;
      const v = wantMin ? -b * d : -a * c;
      return { enonce: `On sait que ${a} ≤ x ≤ ${b} et −${d} ≤ y ≤ −${c}. Quelle est la valeur ${wantMin ? "minimale" : "maximale"} de xy ?`, reponse: `${v}`, explication: `xy = −x(−y) avec x ∈ [${a} ; ${b}] et −y ∈ [${c} ; ${d}] positifs : x(−y) ∈ [${a * c} ; ${b * d}], donc xy ∈ [−${b * d} ; −${a * c}]. Le ${wantMin ? "minimum" : "maximum"} vaut ${N(v)}.` };
    } },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => {
      const a = R(-50, 50), r = R(5, 60); // en dixièmes
      const hi = fl(a + r, 10), lo = -fl(-(a - r), 10), n = hi - lo + 1;
      return { enonce: `Combien d'entiers k vérifient |k − ${a < 0 ? `(${D(a)})` : D(a)}| ≤ ${D(r)} ?`, reponse: `${n}`, explication: `|k − a| ≤ r ⟺ ${D(a - r)} ≤ k ≤ ${D(a + r)}. Les entiers de cet intervalle vont de ${N(lo)} à ${N(hi)} : il y en a ${N(hi)} − ${P(lo)} + 1 = ${n}.` };
    } },
    { id: "f7", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Si |x| ≤ ε pour tout réel ε > 0, alors x = 0.", reponse: true, explication: "Si x ≠ 0, le choix ε = {{∣x∣/2}} donne |x| ≤ {{∣x∣/2}}, impossible. Ce raisonnement revient souvent en analyse." },
      { enonce: "Toute partie non vide et majorée de ℝ admet un maximum.", reponse: false, explication: "[0 ; 1[ est majorée par 1 mais n'a pas de maximum. (Elle admet en revanche une borne supérieure, notion vue plus tard.)" },
      { enonce: "Si |x − 1| < {{1/2}}, alors x > {{1/2}}.", reponse: true, explication: "|x − 1| < {{1/2}} ⟺ {{1/2}} < x < {{3/2}}." },
    ] },
    { id: "f8", type: "relier", niveau: "comprehension", gen: () => {
      let a; do { a = R(-5, 5); } while (!a); const r = R(1, 4), L = N(a - r), H = N(a + r);
      return { enonce: "Relie chaque inéquation à son ensemble de solutions.", paires: [[`|${xm(a)}| < ${r}`, `]${L} ; ${H}[`], [`|${xm(a)}| ≤ ${r}`, `[${L} ; ${H}]`], [`|${xm(a)}| > ${r}`, `]−∞ ; ${L}[ ∪ ]${H} ; +∞[`], [`|${xm(a)}| ≥ ${r}`, `]−∞ ; ${L}] ∪ [${H} ; +∞[`]], explication: `Centre ${N(a)}, rayon ${r}. « < r » ou « ≤ r » : proche du centre ; « > r » ou « ≥ r » : loin du centre. Inégalité stricte : bornes exclues.` };
    } },
  ],
  verifications: [
    "Chaque générateur tiré des centaines de fois et comparé à un calcul indépendant par script (node) : encadrements testés par balayage de x et y, inéquations |x − a| ≤ r et |x − a| + |x − b| ≤ c résolues par balayage fin, parties entières par Math.floor, nombres d'entiers par énumération.",
    "Ensembles des QCM d'inéquations vérifiés point par point (balayage) ; une seule option correspond à l'ensemble des solutions.",
    "Corrigés : exercice 1 vérifié par balayage de [−5 ; 5] ; exercice 2 (majorant 13, vrai maximum 5) et exercice 3 (⌊2x⌋ − 2⌊x⌋ ∈ {0 ; 1}) vérifiés numériquement sur des milliers de valeurs ; exercice 4 vérifié sur des couples aléatoires.",
    "Exemple du cours : maximum de |x^{3} − 3x + 1| sur [−2 ; 2] (égal à 3) vérifié numériquement.",
  ],
  imprecisions: [
    "Le programme 2021 place la partie entière dans le chapitre « Nombres réels » ; elle est traitée ici à la demande, avec les seules propriétés de base.",
  ],
};
