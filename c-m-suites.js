// CPGE — Étape 6 (Maths, MPSI et PTSI) : Nombres réels et suites numériques.
// Contenu rédigé par Claude à partir du programme officiel 2021 (analyse réelle). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[Math.floor(Math.random() * t.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };
const fr = (x) => String(x).replace("-", "−").replace(".", ",");

// Petits outils de dessin (SVG sur fond noir)
const SV = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const TX = (x, y, s, c = "#fff", a = "middle", fs = 12) => `<text x="${x}" y="${y}" fill="${c}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const LN = (x1, y1, x2, y2, c = "#fff", w = 1.5, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const DOT = (x, y, c = "#fff", r = 3.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const r1 = (x) => Math.round(x * 10) / 10;

// Figure : borne supérieure de A = [0 ; 1[
const FIG_SUP = SV(320, 90,
  LN(10, 50, 310, 50) +
  `<line x1="60" y1="50" x2="200" y2="50" stroke="#4ea4ff" stroke-width="6"/>` +
  `<line x1="200" y1="50" x2="310" y2="50" stroke="#ffa53a" stroke-width="3" stroke-dasharray="6 4"/>` +
  DOT(60, 50, "#4ea4ff") + `<circle cx="200" cy="50" r="5" fill="#000" stroke="#ff5a5a" stroke-width="2"/>` +
  TX(60, 75, "0") + TX(200, 75, "1 = sup A", "#ff5a5a") + TX(130, 35, "A = [0 ; 1[", "#4ea4ff") + TX(262, 35, "majorants", "#ffa53a"));

// Figure : bande de largeur 2ε autour de ℓ
const FIG_BANDE = (() => {
  let s = `<rect x="40" y="70" width="270" height="60" fill="#35d07f" fill-opacity="0.15" stroke="none"/>`;
  s += LN(40, 100, 310, 100, "#35d07f", 1.5, "5 4") + LN(40, 70, 310, 70, "#35d07f", 1, "2 3") + LN(40, 130, 310, 130, "#35d07f", 1, "2 3");
  s += LN(40, 180, 310, 180) + LN(40, 180, 40, 10);
  for (let n = 1; n <= 13; n++) { const u = 1 + (n % 2 ? 1 : -0.8) * 1.6 / n; const x = 40 + n * 20, y = 100 - 50 * (u - 1); s += DOT(x, r1(y), n >= 5 ? "#4ea4ff" : "#fff"); }
  s += LN(140, 175, 140, 15, "#ffa53a", 1.5, "4 3") + TX(140, 196, "N", "#ffa53a");
  s += TX(25, 104, "ℓ", "#35d07f") + TX(22, 74, "ℓ+ε", "#35d07f", "middle", 11) + TX(22, 134, "ℓ−ε", "#35d07f", "middle", 11);
  return SV(320, 205, s);
})();

// Figure : suites adjacentes
const FIG_ADJ = (() => {
  let s = LN(30, 110, 310, 110, "#35d07f", 1.5, "5 4") + TX(18, 114, "ℓ", "#35d07f");
  for (let n = 1; n <= 12; n++) { const x = 30 + n * 22; s += DOT(x, r1(110 - 80 / n), "#4ea4ff") + DOT(x, r1(110 + 70 / n), "#ffa53a"); }
  s += TX(290, 60, "v_n décroît", "#ffa53a", "end") + TX(290, 165, "u_n croît", "#4ea4ff", "end");
  return SV(320, 200, s.replace("TXT", ""));
})();

// Figure : escalier de u(n+1) = √(2 + u(n)), u(0) = 0
const FIG_ESC = (() => {
  const X = (x) => r1(30 + 110 * x), Y = (y) => r1(235 - 110 * y);
  let s = LN(X(0), Y(0), X(2.45), Y(0)) + LN(X(0), Y(0), X(0), Y(2.1));
  s += LN(X(0), Y(0), X(2.1), Y(2.1), "#35d07f", 1.5) + TX(X(2.1) + 4, Y(2.1) + 14, "y = x", "#35d07f", "start");
  let p = ""; for (let i = 0; i <= 40; i++) { const x = 2.4 * i / 40; p += `${i ? "L" : "M"}${X(x)} ${Y(Math.sqrt(2 + x))} `; }
  s += `<path d="${p}" fill="none" stroke="#4ea4ff" stroke-width="2"/>` + TX(X(0.15), Y(1.45) - 4, "y = f(x)", "#4ea4ff", "start");
  let u = 0, w = "";
  for (let n = 0; n < 5; n++) { const v = Math.sqrt(2 + u); w += `${n ? "" : `M${X(u)} ${Y(0)} `}L${X(u)} ${Y(v)} L${X(v)} ${Y(v)} `; s += LN(X(u), Y(0), X(u), Y(0) + 5); if (n < 3) s += TX(X(u), Y(0) + 18, `u${"₀₁₂"[n]}`, "#ffa53a", "middle", 11); u = v; }
  s += `<path d="${w}" fill="none" stroke="#ffa53a" stroke-width="1.5"/>`;
  s += LN(X(2), Y(0), X(2), Y(2), "#fff", 1, "3 3") + TX(X(2) + 8, Y(0) + 18, "ℓ = 2", "#fff", "start", 11);
  return SV(320, 260, s);
})();

const LEG = [{ c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "ε et rangs N" }];

export default {
  id: "m-suites",
  module: "cpge",
  matiere: "Maths",
  titre: "Réels et suites",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 6,
  prerequis: ["Sommes et produits (étape 1)", "Inégalités et valeur absolue (étape 1)", "Niveau bac : suites, limites de suites, récurrence"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "Au lycée, on « voit » qu'une suite tend vers une limite. En prépa, on le **démontre**, avec une définition précise et des théorèmes. Tout repose sur une propriété des nombres réels : la **borne supérieure**." },
    { t: "intro", x: "Les suites servent partout ensuite : approximations numériques (dichotomie, méthode de Newton), séries, intégrales, probabilités, et en physique pour les schémas numériques (méthode d'Euler)." },
    { t: "liste", items: ["Manipuler valeur absolue, partie entière et borne supérieure", "Écrire et utiliser la définition de la convergence", "Calculer des limites (opérations, formes indéterminées)", "Utiliser les théorèmes de comparaison et d'encadrement", "Utiliser la limite monotone et les suites adjacentes", "Utiliser les suites extraites", "Étudier une suite récurrente u_{n+1} = f(u_{n})"] },
  ],
  notions: [
    {
      id: "reels",
      titre: "Les réels : valeur absolue, partie entière, borne supérieure",
      cartes: [
        [
          { t: "def", x: "La [r]valeur absolue[/r] de x vaut |x| = x si x ≥ 0 et |x| = −x si x < 0. Le nombre |x − a| est la **distance** entre x et a sur la droite réelle." },
          { t: "cases", items: ["|x − a| ≤ r ⇔ a − r ≤ x ≤ a + r", "|xy| = |x| × |y|", "inégalité triangulaire : |x + y| ≤ |x| + |y|", "seconde forme : | |x| − |y| | ≤ |x − y|"] },
          { t: "def", x: "La [r]partie entière[/r] ⌊x⌋ est l'unique entier n tel que n ≤ x < n + 1." },
          { t: "cases", items: ["⌊3,7⌋ = 3", "⌊−2,3⌋ = −3 (et pas −2)", "⌊5⌋ = 5", "pour tout x : x − 1 < ⌊x⌋ ≤ x"] },
          { t: "expl", x: "Approximation décimale : le nombre {{⌊10^{n} x⌋|10^{n}}} est la valeur approchée de x **par défaut** à 10^{−n} près. Exemple avec x = π et n = 2 : ⌊314,15…⌋ = 314, donc 3,14." },
        ],
        [
          { t: "def", x: "Soit A une partie de ℝ. Un réel M est un [r]majorant[/r] de A si a ≤ M pour tout a ∈ A. Le [r]maximum[/r] (plus grand élément) de A est un majorant qui **appartient** à A." },
          { t: "def", x: "La [r]borne supérieure[/r] de A, notée sup A, est le **plus petit des majorants** de A. De même, la borne inférieure inf A est le plus grand des minorants." },
          { t: "formule", x: "Propriété fondamentale : toute partie de ℝ **non vide et majorée** admet une borne supérieure." },
          { t: "figure", svg: FIG_SUP, legende: "A = [0 ; 1[ : les majorants sont les réels ≥ 1, donc sup A = 1, mais 1 ∉ A." },
          { t: "expl", x: "Si A a un maximum, alors sup A = max A. Sinon, la borne supérieure existe quand même (si A est non vide et majorée), mais elle n'est pas dans A : [0 ; 1[ n'a pas de maximum." },
          { t: "expl", x: "Caractérisation : M = sup A ⇔ M majore A et, pour tout [o]ε[/o] > 0, il existe a ∈ A tel que M − ε < a. On peut s'approcher de M autant qu'on veut avec des éléments de A." },
          { t: "expl", x: "Cette propriété est fausse dans ℚ : l'ensemble des rationnels x ≥ 0 tels que x^{2} < 2 n'a pas de borne supérieure **dans ℚ** (ce serait √2). Enfin, ℚ et ℝ∖ℚ sont **denses** dans ℝ : entre deux réels distincts, il y a toujours un rationnel et un irrationnel." },
        ],
      ],
      minitest: [
        { id: "re1", type: "calcul", niveau: "revision", gen: () => { let t; do { t = R(-99, 99); } while (t % 10 === 0); const x = t / 10; return { enonce: `Calcule ⌊${fr(x)}⌋.`, reponse: `${Math.floor(x)}`, explication: `⌊x⌋ est le plus grand entier inférieur ou égal à x : ${Math.floor(x)} ≤ ${fr(x)} < ${Math.floor(x) + 1}.${x < 0 ? " Pour un nombre négatif, on descend : ce n'est pas la troncature." : ""}` }; } },
        { id: "re2", type: "qcm", niveau: "revision", variants: [
          { enonce: "A = ]2 ; 5]. Quelle affirmation est vraie ?", options: ["sup A = 5 et c'est un maximum", "sup A = 5 mais A n'a pas de maximum", "inf A = 2 et c'est un minimum", "A n'a pas de borne inférieure"], correct: 0, explication: "5 ∈ A (crochet fermé), donc max A = sup A = 5. En revanche inf A = 2 n'est pas atteint.", pourquoi: { 1: "Le crochet en 5 est fermé : 5 ∈ A, c'est un maximum.", 2: "2 ∉ A (crochet ouvert) : inf A = 2 mais ce n'est pas un minimum.", 3: "A est non vide et minorée par 2 : elle a une borne inférieure." } },
          { enonce: "A = { 1 − {{1/n}}, n ∈ ℕ^{*} }. Que vaut sup A ?", options: ["1, et ce n'est pas un maximum", "1, et c'est un maximum", "{{1/2}}", "A n'est pas majorée"], correct: 0, explication: "1 majore A, et 1 − {{1/n}} s'approche de 1 autant qu'on veut : sup A = 1. Mais 1 − {{1/n}} ≠ 1, donc 1 ∉ A.", pourquoi: { 1: "Aucun élément ne vaut 1 : 1 − {{1/n}} < 1.", 2: "{{1/2}} est atteint pour n = 2, mais 1 − {{1/3}} = {{2/3}} est plus grand." } },
        ] },
        { id: "re3", type: "vf", niveau: "revision", variants: [
          { enonce: "Toute partie non vide et majorée de ℝ possède un plus grand élément.", reponse: false, explication: "Elle possède une borne supérieure, mais pas forcément un maximum : [0 ; 1[ n'a pas de plus grand élément." },
          { enonce: "⌊−0,5⌋ = 0.", reponse: false, explication: "⌊−0,5⌋ = −1, car −1 ≤ −0,5 < 0." },
          { enonce: "Toute partie non vide et majorée de ℝ admet une borne supérieure.", reponse: true, explication: "C'est la propriété fondamentale de ℝ (propriété de la borne supérieure)." },
        ] },
      ],
    },
    {
      id: "convergence",
      titre: "Suites convergentes",
      cartes: [
        [
          { t: "def", x: "La suite (u_{n}) [r]converge vers ℓ[/r] si : pour tout [o]ε[/o] > 0, il existe un rang [o]N[/o] tel que, pour tout n ≥ N, |u_{n} − ℓ| ≤ ε. On note u_{n} → ℓ." },
          { t: "expl", x: "En mots : quelle que soit la largeur de la bande [ℓ − ε ; ℓ + ε], tous les termes finissent par y entrer et ne plus en sortir. Plus ε est petit, plus N est grand en général." },
          { t: "figure", svg: FIG_BANDE, legende: "À partir du rang N, tous les termes (en bleu) restent dans la bande verte." },
          { t: "formule", x: "Exemple : u_{n} = {{1/n}}. Pour ε = 0,01 : |u_{n} − 0| = {{1/n}} ≤ 0,01 dès que n ≥ 100. On peut prendre N = 100." },
        ],
        [
          { t: "def", x: "(u_{n}) [r]tend vers +∞[/r] si : pour tout réel A, il existe un rang N tel que, pour tout n ≥ N, u_{n} ≥ A. (Même idée pour −∞ avec u_{n} ≤ A.)" },
          { t: "cases", items: ["La limite, si elle existe, est **unique**.", "Toute suite convergente est **bornée**.", "Réciproque fausse : ((−1)^{n}) est bornée mais diverge.", "Divergente = qui ne converge pas (limite infinie ou pas de limite)."] },
          { t: "expl", x: "Conséquence utile : si u_{n} → ℓ avec ℓ > 0, alors u_{n} > 0 à partir d'un certain rang. Il suffit de prendre ε = {{ℓ/2}} dans la définition." },
          { t: "expl", x: "Suites complexes (MPSI) : même définition avec le module |z_{n} − ℓ|. Et (z_{n}) converge si et seulement si (Re z_{n}) et (Im z_{n}) convergent." },
        ],
      ],
      minitest: [
        { id: "cv1", type: "calcul", niveau: "revision", gen: () => { const c = R(2, 9), m = pick([10, 20, 50, 100]); let N = 1; while (c * m > N) N++; return { enonce: `On pose u_{n} = {{${c}/n}} pour n ≥ 1 : cette suite tend vers 0. Quel est le plus petit rang N tel que, pour tout n ≥ N, |u_{n}| ≤ {{1/${m}}} ?`, reponse: `${N}`, explication: `{{${c}/n}} ≤ {{1/${m}}} ⇔ n ≥ ${c} × ${m} = ${N}. Comme la suite décroît, tous les rangs n ≥ ${N} conviennent, et ${N - 1} ne convient pas.` }; } },
        { id: "cv2", type: "vf", niveau: "revision", variants: [
          { enonce: "Toute suite bornée converge.", reponse: false, explication: "Contre-exemple : ((−1)^{n}) est bornée par 1 mais n'a pas de limite." },
          { enonce: "Toute suite convergente est bornée.", reponse: true, explication: "À partir du rang N, |u_{n} − ℓ| ≤ 1 ; avant, il n'y a qu'un nombre fini de termes." },
          { enonce: "Une suite réelle peut converger vers deux limites différentes.", reponse: false, explication: "La limite est unique : si ℓ ≠ ℓ', on prend ε plus petit que la moitié de |ℓ − ℓ'| et on obtient une contradiction." },
        ] },
        { id: "cv3", type: "qcm", niveau: "revision", variants: [
          { enonce: "La suite ((−1)^{n}) :", options: ["est bornée et divergente", "converge vers 0", "tend vers +∞", "converge vers 1"], correct: 0, explication: "Elle vaut alternativement 1 et −1 : elle est bornée mais n'a pas de limite.", pourquoi: { 1: "Ses termes valent toujours ±1 : ils ne se rapprochent pas de 0.", 3: "Les termes de rang impair valent −1." } },
          { enonce: "La suite (n(−1)^{n}) :", options: ["n'est pas bornée et n'a pas de limite", "tend vers +∞", "est bornée", "converge vers 0"], correct: 0, explication: "Les termes de rang pair tendent vers +∞, ceux de rang impair vers −∞.", pourquoi: { 1: "Les termes de rang impair sont négatifs et tendent vers −∞." } },
        ] },
      ],
    },
    {
      id: "operations",
      titre: "Opérations sur les limites",
      cartes: [
        [
          { t: "def", x: "Si u_{n} → ℓ et v_{n} → ℓ' (deux réels), alors u_{n} + v_{n} → ℓ + ℓ', λu_{n} → λℓ, u_{n}v_{n} → ℓℓ' et, si ℓ' ≠ 0, {{u_{n}/v_{n}}} → {{ℓ/ℓ'}}." },
          { t: "cases", items: ["u_{n} → ℓ et v_{n} → +∞ ⇒ u_{n} + v_{n} → +∞", "u_{n} → ℓ > 0 et v_{n} → +∞ ⇒ u_{n}v_{n} → +∞", "v_{n} → ±∞ ⇒ {{1/v_{n}}} → 0", "v_{n} → 0 avec v_{n} > 0 ⇒ {{1/v_{n}}} → +∞"] },
          { t: "def", x: "Les 4 [r]formes indéterminées[/r] : ∞ − ∞, 0 × ∞, {{∞/∞}} et {{0/0}}. Pour elles, on ne peut pas conclure directement : il faut transformer l'expression." },
          { t: "expl", x: "Méthode 1 : factoriser par le terme **dominant** (le plus fort) en haut et en bas." },
          { t: "formule", x: "{{3n^{2} + n|2n^{2} − 5}} = {{3 + {{1/n}}|2 − {{5/n^{2}}}}} → {{3/2}}" },
        ],
        [
          { t: "expl", x: "Méthode 2 : la **quantité conjuguée**, pour une différence de racines." },
          { t: "formule", x: "√(n + 1) − √n = {{(n + 1) − n|√(n + 1) + √n}} = {{1|√(n + 1) + √n}} → 0" },
          { t: "expl", x: "Méthode 3 : les **croissances comparées** (pour a > 0, b > 0 et q > 1). Ce qui est à droite l'emporte sur ce qui est à gauche : (ln n)^{a} ≪ n^{b} ≪ q^{n} ≪ n!." },
          { t: "cases", items: ["{{(ln n)^{a}|n^{b}}} → 0", "{{n^{b}|q^{n}}} → 0 (q > 1)", "{{q^{n}|n!}} → 0", "q^{n} → 0 si |q| < 1, q^{n} → +∞ si q > 1"] },
          { t: "expl", x: "Exemple chiffré : {{n^{10}|2^{n}}} vaut environ 9,8 × 10^{6} pour n = 20, mais seulement environ 1,1 × 10^{−10} pour n = 200." },
        ],
      ],
      minitest: [
        { id: "op1", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 9) * pick([1, -1]), b = R(-9, 9), d = R(1, 9), e = R(1, 9); return { enonce: `Calcule la limite de u_{n} = {{${a}n^{2} ${b < 0 ? "−" : "+"} ${Math.abs(b)}n|${d}n^{2} + ${e}}}.`, reponse: frac(a, d), explication: `On factorise par n^{2} en haut et en bas : u_{n} = {{${a} ${b < 0 ? "−" : "+"} {{${Math.abs(b)}/n}}|${d} + {{${e}/n^{2}}}}} → {{${a}/${d}}}${frac(a, d) !== `${a}/${d}` ? ` = ${frac(a, d).replace("-", "−")}` : ""}.` }; } },
        { id: "op2", type: "qcm", niveau: "revision", variants: [
          { enonce: "Laquelle de ces situations est une forme indéterminée ?", options: ["u_{n} → +∞ et v_{n} → +∞ : limite de u_{n} − v_{n}", "u_{n} → +∞ et v_{n} → +∞ : limite de u_{n} + v_{n}", "u_{n} → +∞ et v_{n} → +∞ : limite de u_{n}v_{n}", "u_{n} → 0 et v_{n} → 5 : limite de u_{n}v_{n}"], correct: 0, explication: "∞ − ∞ est indéterminé. Les autres donnent +∞, +∞ et 0.", pourquoi: { 1: "+∞ + ∞ = +∞ : pas d'indétermination.", 2: "+∞ × (+∞) = +∞.", 3: "0 × 5 = 0." } },
          { enonce: "u_{n} → 0 et v_{n} → +∞. Que peut-on dire de u_{n}v_{n} ?", options: ["On ne peut pas conclure sans plus d'information", "u_{n}v_{n} → 0", "u_{n}v_{n} → +∞", "u_{n}v_{n} → 1"], correct: 0, explication: "0 × ∞ est indéterminé : {{1/n}} × n → 1, {{1/n}} × n^{2} → +∞, {{1/n^{2}}} × n → 0.", pourquoi: { 1: "Contre-exemple : {{1/n}} × n^{2} = n → +∞.", 2: "Contre-exemple : {{1/n^{2}}} × n = {{1/n}} → 0." } },
        ] },
        { id: "op3", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 9); return { enonce: `Calcule la limite de √(n^{2} + ${a}n) − n.`, reponse: frac(a, 2), explication: `Quantité conjuguée : √(n^{2} + ${a}n) − n = {{${a}n|√(n^{2} + ${a}n) + n}} = {{${a}|√(1 + {{${a}/n}}) + 1}} → {{${a}/2}}.` }; } },
      ],
    },
    {
      id: "comparaison",
      titre: "Théorèmes de comparaison et d'encadrement",
      cartes: [
        [
          { t: "def", x: "[r]Passage à la limite dans une inégalité[/r] : si u_{n} ≤ v_{n} à partir d'un certain rang, et si u_{n} → ℓ et v_{n} → ℓ', alors ℓ ≤ ℓ'." },
          { t: "expl", x: "Attention : les inégalités **strictes** deviennent **larges** à la limite. Exemple : {{1/n}} > 0 pour tout n ≥ 1, et pourtant la limite vaut 0." },
          { t: "def", x: "[r]Théorème d'encadrement[/r] (« des gendarmes ») : si v_{n} ≤ u_{n} ≤ w_{n} à partir d'un certain rang, et si (v_{n}) et (w_{n}) tendent vers la **même** limite ℓ, alors (u_{n}) converge et u_{n} → ℓ." },
          { t: "expl", x: "Différence avec le passage à la limite : ici, on n'a pas besoin de savoir à l'avance que (u_{n}) converge. Le théorème le démontre." },
          { t: "formule", x: "−{{1/n}} ≤ {{sin n/n}} ≤ {{1/n}}, donc {{sin n/n}} → 0" },
        ],
        [
          { t: "def", x: "[r]Théorème de comparaison[/r] (limites infinies) : si u_{n} ≥ v_{n} à partir d'un certain rang et v_{n} → +∞, alors u_{n} → +∞. De même, si u_{n} ≤ v_{n} et v_{n} → −∞, alors u_{n} → −∞." },
          { t: "cases", items: ["|u_{n} − ℓ| ≤ v_{n} et v_{n} → 0 ⇒ u_{n} → ℓ", "n + sin n ≥ n − 1 → +∞, donc n + sin n → +∞", "(u_{n}) bornée et v_{n} → 0 ⇒ u_{n}v_{n} → 0"] },
          { t: "expl", x: "Exemple classique : pour x réel, nx − 1 < ⌊nx⌋ ≤ nx, donc x − {{1/n}} < {{⌊nx⌋|n}} ≤ x. Par encadrement, {{⌊nx⌋|n}} → x." },
          { t: "expl", x: "Lien avec la borne supérieure : si M = sup A, il existe une suite (a_{n}) d'éléments de A qui tend vers M (on choisit a_{n} avec M − {{1/n}} < a_{n} ≤ M)." },
        ],
      ],
      minitest: [
        { id: "cmp1", type: "calcul", niveau: "revision", gen: () => { const k = R(2, 9); return { enonce: `Calcule la limite de u_{n} = {{${k}n + cos n|n + 1}}.`, reponse: `${k}`, explication: `Comme −1 ≤ cos n ≤ 1 : {{${k}n − 1|n + 1}} ≤ u_{n} ≤ {{${k}n + 1|n + 1}}. Les deux bornes tendent vers ${k} : par encadrement, u_{n} → ${k}.` }; } },
        { id: "cmp2", type: "vf", niveau: "revision", variants: [
          { enonce: "Si u_{n} < v_{n} pour tout n et si les deux suites convergent, alors lim u_{n} < lim v_{n}.", reponse: false, explication: "À la limite, l'inégalité devient large : u_{n} = 0 et v_{n} = {{1/n}} ont la même limite 0." },
          { enonce: "Si 0 ≤ u_{n} ≤ {{1/n}} pour tout n ≥ 1, alors (u_{n}) converge vers 0.", reponse: true, explication: "Encadrement entre 0 et {{1/n}}, qui tendent tous deux vers 0." },
          { enonce: "Si u_{n} ≥ n pour tout n, alors u_{n} → +∞.", reponse: true, explication: "Théorème de comparaison : n → +∞ et u_{n} est plus grand." },
        ] },
        { id: "cmp3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle est la limite de u_{n} = {{(−1)^{n}|√n}} ?", options: ["0", "Il n'y a pas de limite", "1", "−1"], correct: 0, explication: "|u_{n}| = {{1/√n}} → 0, donc u_{n} → 0.", pourquoi: { 1: "Le signe alterne, mais la taille |u_{n}| tend vers 0 : la suite converge vers 0." } },
          { enonce: "Quelle est la limite de u_{n} = n^{2} + (−1)^{n}n ?", options: ["+∞", "Il n'y a pas de limite", "0", "1"], correct: 0, explication: "u_{n} ≥ n^{2} − n = n(n − 1) → +∞ : par comparaison, u_{n} → +∞.", pourquoi: { 1: "Le terme (−1)^{n}n oscille, mais il est écrasé par n^{2}." } },
        ] },
      ],
    },
    {
      id: "monotones",
      titre: "Suites monotones et suites adjacentes",
      cartes: [
        [
          { t: "def", x: "(u_{n}) est [r]croissante[/r] si u_{n+1} ≥ u_{n} pour tout n, [r]décroissante[/r] si u_{n+1} ≤ u_{n} pour tout n, [r]monotone[/r] si elle est l'une ou l'autre." },
          { t: "expl", x: "Pour étudier le sens de variation : signe de u_{n+1} − u_{n} ou, si tous les u_{n} sont strictement positifs, comparer {{u_{n+1}/u_{n}}} à 1." },
          { t: "def", x: "[r]Théorème de la limite monotone[/r] : une suite croissante et majorée converge, vers sup { u_{n}, n ∈ ℕ }. Une suite croissante non majorée tend vers +∞." },
          { t: "cases", items: ["croissante + majorée ⇒ converge", "décroissante + minorée ⇒ converge", "croissante + non majorée ⇒ tend vers +∞", "décroissante + non minorée ⇒ tend vers −∞"] },
          { t: "expl", x: "Exemple : u_{n} = Σ[k=1;n] {{1/k^{2}}} est croissante (on ajoute des termes positifs). Pour k ≥ 2, {{1/k^{2}}} ≤ {{1|k(k − 1)}} = {{1|k − 1}} − {{1/k}}, donc par télescopage u_{n} ≤ 1 + 1 − {{1/n}} ≤ 2. Elle converge (sa limite est {{π^{2}/6}}, résultat admis ici)." },
        ],
        [
          { t: "def", x: "Deux suites (u_{n}) et (v_{n}) sont [r]adjacentes[/r] si l'une est croissante, l'autre décroissante, et v_{n} − u_{n} → 0." },
          { t: "def", x: "[r]Théorème des suites adjacentes[/r] : deux suites adjacentes convergent vers la **même** limite ℓ. Si (u_{n}) est la croissante : u_{n} ≤ ℓ ≤ v_{n} pour tout n." },
          { t: "figure", svg: FIG_ADJ, legende: "u_{n} monte, v_{n} descend, l'écart tend vers 0 : les deux suites se rejoignent en ℓ." },
          { t: "expl", x: "Intérêt : on encadre ℓ aussi finement qu'on veut. Exemple : u_{n} = Σ[k=0;n] {{1/k!}} et v_{n} = u_{n} + {{1|n × n!}} sont adjacentes, de limite e ≈ 2,718 (voir exercice 3)." },
          { t: "expl", x: "C'est aussi le principe de la **dichotomie** : à chaque étape on coupe l'intervalle [a_{n} ; b_{n}] en deux ; (a_{n}) croît, (b_{n}) décroît et b_{n} − a_{n} = {{b_{0} − a_{0}|2^{n}}} → 0." },
        ],
      ],
      minitest: [
        { id: "mo1", type: "vf", niveau: "revision", variants: [
          { enonce: "Une suite croissante converge toujours.", reponse: false, explication: "Il faut aussi qu'elle soit majorée : u_{n} = n est croissante et tend vers +∞." },
          { enonce: "Une suite décroissante et minorée par 0 converge vers 0.", reponse: false, explication: "Elle converge, mais pas forcément vers 0 : 1 + {{1/n}} décroît, est minorée par 0 et tend vers 1." },
          { enonce: "Une suite croissante et majorée par 5 converge vers une limite ℓ ≤ 5.", reponse: true, explication: "Limite monotone, puis passage à la limite dans u_{n} ≤ 5." },
        ] },
        { id: "mo2", type: "calcul", niveau: "revision", gen: () => { const c = R(5, 30); let n = 0; while ((n + 1) ** 2 - c * (n + 1) < n * n - c * n) n++; return { enonce: `On pose u_{n} = n^{2} − ${c}n. Quel est le plus petit entier n tel que u_{n+1} ≥ u_{n} ?`, reponse: `${n}`, explication: `u_{n+1} − u_{n} = 2n + 1 − ${c}. C'est ≥ 0 ⇔ n ≥ {{${c - 1}/2}}, donc le plus petit n est ${n}. À partir de ce rang, la suite est croissante.` }; } },
        { id: "mo3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quels couples (u_{n}, v_{n}) (n ≥ 1) sont formés de suites adjacentes ?", options: ["u_{n} = 1 − {{1/n}} et v_{n} = 1 + {{1/n}}", "u_{n} = −{{1/n}} et v_{n} = 1 + {{1/n}}", "u_{n} = {{1/n}} et v_{n} = {{2/n}}", "u_{n} = 1 − {{1/n^{2}}} et v_{n} = 1 + {{1/n}}"], correct: [0, 3], explication: "Il faut une suite croissante, une décroissante et un écart qui tend vers 0.", pourquoi: { 1: "L'écart v_{n} − u_{n} = 1 + {{2/n}} tend vers 1, pas vers 0.", 2: "Les deux suites sont décroissantes." } },
          { enonce: "(u_{n}) croissante, (v_{n}) décroissante, v_{n} − u_{n} → 0. Que peut-on affirmer ?", options: ["Elles convergent vers la même limite ℓ et u_{n} ≤ ℓ ≤ v_{n}", "Elles convergent, mais peut-être vers des limites différentes", "Seule (u_{n}) converge", "On ne peut rien dire sans savoir qu'elles sont bornées"], correct: 0, explication: "C'est le théorème des suites adjacentes : la bornitude est automatique (u_{0} ≤ u_{n} ≤ v_{n} ≤ v_{0}).", pourquoi: { 1: "L'écart tend vers 0, donc les limites sont égales.", 3: "Le théorème démontre lui-même que les suites sont bornées." } },
        ] },
      ],
    },
    {
      id: "extraites",
      titre: "Suites extraites",
      cartes: [
        [
          { t: "def", x: "Une [r]suite extraite[/r] (ou sous-suite) de (u_{n}) est une suite (u_{φ(n)}), où φ : ℕ → ℕ est **strictement croissante**. On garde certains termes, dans l'ordre." },
          { t: "cases", items: ["(u_{2n}) : les termes de rang pair", "(u_{2n+1}) : les termes de rang impair", "(u_{n+1}) : on oublie le premier terme", "propriété : φ(n) ≥ n pour tout n"] },
          { t: "def", x: "Si u_{n} → ℓ, alors **toute** suite extraite de (u_{n}) tend aussi vers ℓ." },
          { t: "expl", x: "Usage principal : montrer qu'une suite **n'a pas de limite**. Si deux suites extraites ont des limites différentes, (u_{n}) diverge. Exemple : pour ((−1)^{n}), u_{2n} = 1 → 1 et u_{2n+1} = −1 → −1." },
        ],
        [
          { t: "def", x: "Si (u_{2n}) et (u_{2n+1}) tendent toutes les deux vers la **même** limite ℓ, alors u_{n} → ℓ." },
          { t: "expl", x: "Exemple : u_{n} = {{(−1)^{n}|n + 1}}. On a u_{2n} = {{1|2n + 1}} → 0 et u_{2n+1} = −{{1|2n + 2}} → 0, donc u_{n} → 0." },
          { t: "def", x: "[r]Théorème de Bolzano-Weierstrass[/r] : de toute suite réelle **bornée**, on peut extraire une suite convergente." },
          { t: "expl", x: "Exemple : (cos n) est bornée par 1, donc elle possède une suite extraite convergente, même si on ne sait pas l'écrire explicitement. Le théorème reste vrai pour les suites complexes bornées." },
        ],
      ],
      minitest: [
        { id: "ex1", type: "calcul", niveau: "revision", gen: () => { const r = R(0, 3); const val = [1, 0, -1, 0][r]; return { enonce: `On pose u_{n} = cos({{nπ/2}}). Vers quoi tend la suite extraite (u_{4n${r ? ` + ${r}` : ""}}) ?`, reponse: `${val}`, explication: `u_{4n${r ? ` + ${r}` : ""}} = cos(2nπ${r ? ` + {{${r}π/2}}` : ""}) = cos(${r ? `{{${r}π/2}}` : "0"}) = ${fr(val)} pour tout n : cette suite extraite est constante. Comme les extraites n'ont pas toutes la même limite, (u_{n}) n'a pas de limite.` }; } },
        { id: "ex2", type: "vf", niveau: "revision", variants: [
          { enonce: "Si (u_{2n}) converge, alors (u_{n}) converge.", reponse: false, explication: "Contre-exemple : ((−1)^{n}), dont les termes de rang pair valent 1 mais qui diverge." },
          { enonce: "Une suite qui a deux suites extraites de limites différentes n'a pas de limite.", reponse: true, explication: "Si elle avait une limite ℓ, toutes ses suites extraites tendraient vers ℓ." },
          { enonce: "(u_{n+1}) est une suite extraite de (u_{n}).", reponse: true, explication: "Avec φ(n) = n + 1, qui est strictement croissante." },
        ] },
        { id: "ex3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Le théorème de Bolzano-Weierstrass s'applique à :", options: ["toute suite réelle bornée", "toute suite monotone", "toute suite réelle", "toute suite qui tend vers +∞"], correct: 0, explication: "L'hypothèse est « bornée ». La conclusion : il existe une suite extraite convergente.", pourquoi: { 1: "u_{n} = n est monotone et aucune de ses suites extraites ne converge.", 3: "Toutes ses suites extraites tendent vers +∞." } },
          { enonce: "La conclusion du théorème de Bolzano-Weierstrass est :", options: ["il existe une suite extraite convergente", "la suite converge", "toutes les suites extraites convergent", "la suite est monotone"], correct: 0, explication: "On obtient seulement l'existence d'**une** suite extraite convergente.", pourquoi: { 1: "((−1)^{n}) est bornée mais diverge.", 2: "Pour ((−1)^{n}), (u_{2n+1}) converge vers −1 et (u_{2n}) vers 1 : pas vers la même limite." } },
        ] },
      ],
    },
    {
      id: "recurrentes",
      titre: "Suites récurrentes u_{n+1} = f(u_{n})",
      cartes: [
        [
          { t: "def", x: "On étudie u_{n+1} = f(u_{n}) avec u_{0} donné. Un intervalle I est [r]stable[/r] par f si f(I) ⊂ I. Si u_{0} ∈ I et I est stable, alors tous les u_{n} sont dans I (récurrence) : la suite est bien définie." },
          { t: "def", x: "[r]Point fixe[/r] : si u_{n} → ℓ et si f est **continue** en ℓ, alors f(ℓ) = ℓ. Les limites possibles sont donc les solutions de f(x) = x." },
          { t: "expl", x: "Sens de variation : si f est **croissante** sur I, alors (u_{n}) est monotone, et son sens est donné par le signe de u_{1} − u_{0}. En effet, u_{n+1} − u_{n} et u_{n+2} − u_{n+1} = f(u_{n+1}) − f(u_{n}) ont le même signe." },
          { t: "expl", x: "Si f est **décroissante** sur I, ce ne sont pas (u_{n}) mais (u_{2n}) et (u_{2n+1}) qui sont monotones, de sens contraires." },
          { t: "expl", x: "Autre outil : le signe de f(x) − x sur I. Si f(x) ≥ x pour tout x ∈ I, alors u_{n+1} = f(u_{n}) ≥ u_{n} : la suite est croissante." },
        ],
        [
          { t: "formule", x: "Exemple : u_{0} = 0 et u_{n+1} = √(2 + u_{n})" },
          { t: "expl", x: "f(x) = √(2 + x) est croissante, et f([0 ; 2]) = [√2 ; 2] ⊂ [0 ; 2] : l'intervalle [0 ; 2] est stable. Comme u_{1} = √2 > u_{0}, la suite est croissante. Elle est majorée par 2, donc elle converge vers ℓ ∈ [0 ; 2]." },
          { t: "expl", x: "f est continue, donc √(2 + ℓ) = ℓ, soit ℓ^{2} − ℓ − 2 = 0, c'est-à-dire (ℓ − 2)(ℓ + 1) = 0. Comme ℓ ≥ 0 : ℓ = 2." },
          { t: "figure", svg: FIG_ESC, legende: "Diagramme en escalier : on monte jusqu'à la courbe, puis on revient sur la droite y = x. Les u_{n} montent vers le point fixe 2." },
          { t: "expl", x: "Cas affine (suite arithmético-géométrique) : u_{n+1} = au_{n} + b avec a ≠ 1. Le point fixe est ℓ = {{b|1 − a}} et u_{n} − ℓ = a^{n}(u_{0} − ℓ). Si |a| < 1, alors u_{n} → ℓ." },
        ],
      ],
      minitest: [
        { id: "rec1", type: "calcul", niveau: "revision", gen: () => { const q = R(2, 6), p = R(1, q - 1), b = R(1, 9); return { enonce: `On pose u_{0} = 0 et u_{n+1} = {{${p}/${q}}}u_{n} + ${b}. Quelle est la limite de (u_{n}) ?`, reponse: frac(b * q, q - p), explication: `Point fixe : ℓ = {{${p}/${q}}}ℓ + ${b} ⇔ ℓ(1 − {{${p}/${q}}}) = ${b} ⇔ ℓ = {{${b * q}/${q - p}}}${frac(b * q, q - p) !== `${b * q}/${q - p}` ? ` = ${frac(b * q, q - p)}` : ""}. Comme |{{${p}/${q}}}| < 1, u_{n} − ℓ = ({{${p}/${q}}})^{n}(u_{0} − ℓ) → 0.` }; } },
        { id: "rec2", type: "calcul", niveau: "revision", gen: () => { const k = R(2, 7), c = k * (k - 1); return { enonce: `On pose u_{0} = 0 et u_{n+1} = √(${c} + u_{n}). On admet que (u_{n}) converge. Quelle est sa limite ?`, reponse: `${k}`, explication: `f(x) = √(${c} + x) est continue, donc ℓ = √(${c} + ℓ) avec ℓ ≥ 0, soit ℓ^{2} − ℓ − ${c} = 0. Les racines sont ${k} et ${1 - k} ; comme ℓ ≥ 0, ℓ = ${k}.` }; } },
        { id: "rec3", type: "vf", niveau: "revision", variants: [
          { enonce: "Si f est croissante, la suite définie par u_{n+1} = f(u_{n}) est croissante.", reponse: false, explication: "Elle est monotone, mais elle peut être décroissante : tout dépend du signe de u_{1} − u_{0}." },
          { enonce: "Si u_{n} → ℓ et si f est continue en ℓ, alors f(ℓ) = ℓ.", reponse: true, explication: "On passe à la limite dans u_{n+1} = f(u_{n}) : à gauche ℓ, à droite f(ℓ) par continuité." },
          { enonce: "Si f est décroissante sur un intervalle stable I, la suite (u_{n}) est décroissante.", reponse: false, explication: "Avec f décroissante, ce sont (u_{2n}) et (u_{2n+1}) qui sont monotones, de sens contraires." },
        ] },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 — Borne supérieure",
      enonce: [{ t: "texte", x: "Soit A = { {{n/n + 1}}, n ∈ ℕ }.\n1) Montre que A est majorée par 1 et minorée par 0.\n2) Détermine inf A et dis si c'est un minimum.\n3) Montre que sup A = 1. Est-ce un maximum ?" }],
      corrige: [
        { t: "expl", x: "1) Pour tout n ∈ ℕ : 0 ≤ n < n + 1, donc 0 ≤ {{n/n + 1}} < 1." },
        { t: "expl", x: "2) 0 minore A et 0 ∈ A (pour n = 0). Donc min A = inf A = 0." },
        { t: "expl", x: "3) 1 majore A. Soit ε > 0. On cherche n avec 1 − ε < {{n/n + 1}}, c'est-à-dire {{1/n + 1}} < ε : c'est vrai dès que n + 1 > {{1/ε}}. Par la caractérisation, sup A = 1." },
        { t: "formule", x: "inf A = min A = 0 et sup A = 1, sans maximum" },
        { t: "texte", x: "1 n'est pas un maximum : {{n/n + 1}} = 1 donnerait n = n + 1, impossible. Vérification avec ε = 0,01 : n = 100 donne {{100/101}} ≈ 0,9901 > 0,99." },
      ],
    },
    {
      titre: "Exercice 2 — Encadrement d'une somme",
      enonce: [{ t: "texte", x: "Pour n ≥ 1, on pose u_{n} = Σ[k=1;n] {{n|n^{2} + k}}.\n1) Encadre chaque terme de la somme.\n2) En déduire la limite de (u_{n})." }],
      corrige: [
        { t: "expl", x: "1) Pour 1 ≤ k ≤ n : n^{2} + 1 ≤ n^{2} + k ≤ n^{2} + n. En passant à l'inverse (tout est positif) : {{n|n^{2} + n}} ≤ {{n|n^{2} + k}} ≤ {{n|n^{2} + 1}}." },
        { t: "expl", x: "2) On additionne les n inégalités (n termes) : {{n^{2}|n^{2} + n}} ≤ u_{n} ≤ {{n^{2}|n^{2} + 1}}." },
        { t: "expl", x: "À gauche : {{n^{2}|n^{2} + n}} = {{1|1 + {{1/n}}}} → 1. À droite : {{n^{2}|n^{2} + 1}} = {{1|1 + {{1/n^{2}}}}} → 1." },
        { t: "formule", x: "Par encadrement : u_{n} → 1" },
        { t: "texte", x: "Vérification numérique : u_{100} ≈ 0,99502 et u_{1000} ≈ 0,99950, de plus en plus proches de 1." },
      ],
    },
    {
      titre: "Exercice 3 — Suites adjacentes et nombre e",
      enonce: [{ t: "texte", x: "Pour n ≥ 1, on pose u_{n} = Σ[k=0;n] {{1/k!}} et v_{n} = u_{n} + {{1|n × n!}}.\n1) Montre que (u_{n}) est croissante.\n2) Montre que (v_{n}) est décroissante.\n3) En déduire que les suites convergent vers une même limite, et donne un encadrement avec n = 5." }],
      corrige: [
        { t: "expl", x: "1) u_{n+1} − u_{n} = {{1|(n + 1)!}} > 0 : (u_{n}) est croissante." },
        { t: "expl", x: "2) v_{n+1} − v_{n} = {{1|(n + 1)!}} + {{1|(n + 1)(n + 1)!}} − {{1|n × n!}}. On met tout sur le dénominateur commun n(n + 1)(n + 1)! (en écrivant n! = {{(n + 1)!|n + 1}}) :" },
        { t: "formule", x: "v_{n+1} − v_{n} = {{n(n + 1) + n − (n + 1)^{2}|n(n + 1)(n + 1)!}} = {{−1|n(n + 1)(n + 1)!}} < 0" },
        { t: "expl", x: "3) v_{n} − u_{n} = {{1|n × n!}} → 0. Les suites sont adjacentes : elles convergent vers une même limite (c'est le nombre e) et u_{n} ≤ e ≤ v_{n}." },
        { t: "texte", x: "Avec n = 5 : u_{5} = 1 + 1 + {{1/2}} + {{1/6}} + {{1/24}} + {{1/120}} = {{163/60}} ≈ 2,71667 et v_{5} = u_{5} + {{1/600}} ≈ 2,71833. Donc 2,716 ≤ e ≤ 2,719 (e ≈ 2,71828)." },
      ],
    },
    {
      titre: "Exercice 4 — Suite récurrente",
      enonce: [{ t: "texte", x: "On pose u_{0} = 0 et u_{n+1} = √(u_{n} + 6). On note f(x) = √(x + 6).\n1) Montre que [0 ; 3] est stable par f.\n2) Montre que (u_{n}) est croissante.\n3) Montre que (u_{n}) converge et calcule sa limite." }],
      corrige: [
        { t: "expl", x: "1) f est croissante sur [0 ; 3], f(0) = √6 ≈ 2,449 et f(3) = √9 = 3. Donc f([0 ; 3]) = [√6 ; 3] ⊂ [0 ; 3]. Par récurrence, u_{n} ∈ [0 ; 3] pour tout n." },
        { t: "expl", x: "2) f est croissante et u_{1} = √6 > 0 = u_{0}. Par récurrence, u_{n+1} ≥ u_{n} pour tout n (si u_{n+1} ≥ u_{n}, alors f(u_{n+1}) ≥ f(u_{n}), c'est-à-dire u_{n+2} ≥ u_{n+1})." },
        { t: "expl", x: "3) (u_{n}) est croissante et majorée par 3 : elle converge vers ℓ ∈ [0 ; 3]. Comme f est continue, ℓ = √(ℓ + 6), donc ℓ^{2} − ℓ − 6 = 0, soit (ℓ − 3)(ℓ + 2) = 0." },
        { t: "formule", x: "ℓ ≥ 0, donc u_{n} → 3" },
        { t: "texte", x: "Vérification numérique : u_{1} ≈ 2,449, u_{2} ≈ 2,908, u_{3} ≈ 2,985, u_{4} ≈ 2,998." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles affirmations sont vraies ?", options: ["Toute suite convergente est bornée.", "Toute suite croissante et majorée converge.", "Toute suite bornée converge.", "Si u_{n} < v_{n} pour tout n, alors lim u_{n} < lim v_{n} (quand elles existent)."], correct: [0, 1], explication: "Les deux premières sont des théorèmes du cours. ((−1)^{n}) est bornée et diverge ; les inégalités strictes deviennent larges à la limite.", pourquoi: { 2: "Contre-exemple : ((−1)^{n}).", 3: "Contre-exemple : 0 < {{1/n}} mais les deux limites valent 0." } },
      { enonce: "Quelles affirmations sont vraies ?", options: ["Si |u_{n}| → 0, alors u_{n} → 0.", "Si (u_{2n}) et (u_{2n+1}) convergent vers ℓ, alors u_{n} → ℓ.", "Si |u_{n}| → 1, alors (u_{n}) converge.", "Toute suite monotone converge."], correct: [0, 1], explication: "|u_{n} − 0| = |u_{n}| ; et le résultat sur les rangs pairs et impairs est un théorème du cours.", pourquoi: { 2: "((−1)^{n}) vérifie |u_{n}| = 1 mais diverge.", 3: "u_{n} = n est monotone et tend vers +∞." } },
    ] },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const a = R(1, 9), b = R(1, 9); return { enonce: `Calcule la limite de √(n^{2} + ${a}n + ${b}) − √(n^{2} + 1).`, reponse: frac(a, 2), explication: `Quantité conjuguée : la différence vaut {{${a}n + ${b - 1}|√(n^{2} + ${a}n + ${b}) + √(n^{2} + 1)}}. On divise en haut et en bas par n : le numérateur tend vers ${a} et le dénominateur vers 1 + 1 = 2. Limite : {{${a}/2}}.` }; } },
    { id: "f3", type: "calcul", niveau: "comprehension", gen: () => { const q = R(2, 7), p = R(1, q - 1) * pick([1, -1]), b = R(1, 9) * pick([1, -1]), u0 = R(-5, 5); return { enonce: `On pose u_{0} = ${fr(u0)} et u_{n+1} = ${p < 0 ? "−" : ""}{{${Math.abs(p)}/${q}}}u_{n} ${b < 0 ? "−" : "+"} ${Math.abs(b)}. Quelle est la limite de (u_{n}) ?`, reponse: frac(b * q, q - p), explication: `Point fixe : ℓ = {{${b}|1 − (${p}/${q})}} = {{${b * q}/${q - p}}}. Alors u_{n} − ℓ = (${fr(p)}/${q})^{n}(u_{0} − ℓ), et |${fr(p)}/${q}| < 1 : u_{n} → ${frac(b * q, q - p).replace("-", "−")}. La valeur de u_{0} n'intervient pas.`.replace(`{{${b}|1 − (${p}/${q})}}`, `{{${fr(b)}|1 − (${p < 0 ? "−" : ""}{{${Math.abs(p)}/${q}}})}}`).replace(`(${fr(p)}/${q})^{n}`, `(${p < 0 ? "−" : ""}{{${Math.abs(p)}/${q}}})^{n}`).replace(`|${fr(p)}/${q}|`, `{{${Math.abs(p)}/${q}}}`) }; } },
    { id: "f4", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "A = { (−1)^{n} + {{1/n}}, n ∈ ℕ^{*} }. Que valent sup A et inf A ?", options: ["sup A = {{3/2}} (c'est un maximum) et inf A = −1 (pas un minimum)", "sup A = 1 et inf A = −1", "sup A = 2 et inf A = −1", "sup A = {{3/2}} et inf A = 0"], correct: 0, explication: "Rangs pairs : 1 + {{1/n}} ≤ 1 + {{1/2}}, atteint en n = 2. Rangs impairs : −1 + {{1/n}} > −1 et s'approche de −1 ; n = 1 donne 0.", pourquoi: { 1: "1 est la limite des termes de rang pair, mais 1 + {{1/2}} est plus grand.", 2: "n = 1 est impair : il donne −1 + 1 = 0, pas 2.", 3: "Les termes de rang impair −1 + {{1/n}} descendent vers −1." } },
      { enonce: "A = { {{1/n}} − {{1/m}}, n ∈ ℕ^{*}, m ∈ ℕ^{*} }. Que vaut sup A ?", options: ["1, et ce n'est pas un maximum", "1, et c'est un maximum", "0", "2"], correct: 0, explication: "{{1/n}} − {{1/m}} < 1 et, avec n = 1 et m grand, on s'approche de 1. Mais {{1/m}} > 0 : la valeur 1 n'est jamais atteinte.", pourquoi: { 1: "Il faudrait {{1/m}} = 0, impossible.", 2: "0 est atteint (n = m), mais avec n = 1, m = 2 on obtient {{1/2}} > 0.", 3: "{{1/n}} ≤ 1 et on retranche un nombre positif." } },
    ] },
    { id: "f5", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Si (u_{2n}) et (u_{3n}) convergent, alors (u_{n}) converge.", reponse: false, explication: "Contre-exemple : u_{n} = 1 si n est premier, 0 sinon. Pour n ≥ 2, 2n et 3n ne sont pas premiers, donc u_{2n} → 0 et u_{3n} → 0. Mais il y a une infinité de nombres premiers : (u_{n}) ne converge pas." },
      { enonce: "Si (u_{2n}), (u_{2n+1}) et (u_{3n}) convergent, alors (u_{n}) converge.", reponse: true, explication: "(u_{6n}) est extraite de (u_{2n}) et de (u_{3n}), et (u_{6n+3}) de (u_{2n+1}) et de (u_{3n}) : les trois limites sont égales. Les rangs pairs et impairs ont alors la même limite." },
      { enonce: "Une suite croissante qui possède une suite extraite majorée converge.", reponse: true, explication: "Pour tout n, φ(n) ≥ n donc u_{n} ≤ u_{φ(n)} ≤ M : la suite est majorée, donc elle converge (limite monotone)." },
    ] },
    { id: "f6", type: "calcul", niveau: "comprehension", gen: () => { const a = R(2, 6), b = a + R(1, 5) * pick([1, -1]), m = pick([10, 100, 1000]); const D = Math.abs(b - a); let n = 0; while (D * m >= n + 1) n++; return { enonce: `On pose u_{n} = {{${a}n ${b < 0 ? "−" : "+"} ${Math.abs(b)}|n + 1}}, qui tend vers ${a}. Quel est le plus petit entier n tel que |u_{n} − ${a}| < {{1/${m}}} ?`, reponse: `${n}`, explication: `u_{n} − ${a} = {{${fr(b - a)}|n + 1}}, donc |u_{n} − ${a}| = {{${D}|n + 1}}. On veut {{${D}|n + 1}} < {{1/${m}}}, soit n + 1 > ${D * m}, c'est-à-dire n ≥ ${D * m}. (Inégalité stricte : n = ${D * m - 1} donne exactement l'égalité, il ne convient pas.)` }; } },
    { id: "f7", type: "qcm", niveau: "comprehension", gen: () => { const c = pick([["0,5", 0], ["−0,5", 0], ["1", 1], ["−1", 1], ["2", 2], ["−2", 2], ["0", 0]]); const opts = ["Elle converge vers 0.", "Elle converge vers 1.", "Elle tend vers +∞.", "Elle n'a pas de limite."]; const why = { 0: "Si |u_{0}| < 1, alors u_{n} = u_{0}^{2^{n}} → 0.", 1: "Si |u_{0}| = 1, alors u_{n} = 1 dès n = 1.", 2: "Si |u_{0}| > 1, alors u_{n} = u_{0}^{2^{n}} ≥ |u_{0}|^{n} → +∞." }; return { enonce: `On pose u_{0} = ${c[0]} et u_{n+1} = u_{n}^{2}. Que fait la suite (u_{n}) ?`, options: opts, correct: c[1], explication: `Par récurrence u_{n} = u_{0} puissance 2^{n}, qui est positif dès n = 1. Les points fixes de x ↦ x^{2} sont 0 et 1. ${why[c[1]]}`, pourquoi: { 3: "Dès n = 1 tous les termes sont positifs et la suite est monotone : elle a une limite." } }; } },
    { id: "f8", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque suite à sa limite.", paires: [["{{⌊3n⌋ + ⌊√n⌋|n}}", "3"], ["n sin({{1/n}})", "1"], ["{{2^{n}|n!}}", "0"], ["{{n^{3}|2^{n}}} × 2^{n}", "+∞"]], explication: "⌊√n⌋ ≤ √n donc {{⌊√n⌋|n}} → 0 ; sin x ≈ x près de 0 ; n! l'emporte sur 2^{n} ; le dernier vaut n^{3}." },
      { enonce: "Relie chaque suite à sa limite.", paires: [["{{n + (−1)^{n}|n}}", "1"], ["{{ln n|n}}", "0"], ["(1 + {{1/n}})^{n}", "e"], ["n − ln n", "+∞"]], explication: "(−1)^{n} est borné ; croissances comparées ; n ln(1 + {{1/n}}) → 1 ; n − ln n = n(1 − {{ln n/n}}) → +∞." },
    ] },
  ],
  verifications: [
    "Formules et valeurs numériques (u_{5}, v_{5}, u_{100}, u_{1000}, termes de √(u_{n} + 6), exemple {{n^{10}|2^{n}}}) recalculées par script Python.",
    "Monotonie de v_{n} = u_{n} + {{1|n × n!}} vérifiée symboliquement et numériquement pour n de 1 à 20.",
    "Chaque générateur tiré 500 fois et comparé à un calcul indépendant (limite par évaluation numérique pour n grand, rangs N par recherche exhaustive, suites récurrentes itérées).",
    "Contre-exemple « nombres premiers » de la question f5 vérifié numériquement sur les 10^{4} premiers rangs.",
  ],
  imprecisions: [
    "Le programme PTSI énonce Bolzano-Weierstrass avec une démonstration non exigible ; la densité de ℚ et les suites complexes sont présentées brièvement (plus détaillées en MPSI).",
    "La valeur {{π^{2}/6}} de Σ {{1/k^{2}}} est citée sans démonstration (hors programme de ce chapitre).",
  ],
};
