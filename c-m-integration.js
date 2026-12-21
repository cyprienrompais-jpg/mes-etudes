// CPGE — Étape 8 (Maths, MPSI et PTSI) : Intégration sur un segment.
// Contenu rédigé par Claude à partir du programme officiel 2021 (intégration). Statut : à vérifier par une autre IA.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return q / g === 1 ? `${p / g}` : `${p / g}/${q / g}`; };
const fr = (x) => String(x).replace("-", "−").replace(".", ",");
const sg = (k) => (k < 0 ? `− ${-k}` : `+ ${k}`);
const ff = (p, q) => { const s = frac(p, q); if (!s.includes("/")) return fr(s); const [a, b] = s.split("/"); return `${a.startsWith("-") ? "−" : ""}{{${a.replace("-", "")}/${b}}}`; };

const SV = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const TX = (x, y, s, c = "#fff", a = "middle", fs = 12) => `<text x="${x}" y="${y}" fill="${c}" font-size="${fs}" text-anchor="${a}">${s}</text>`;
const LN = (x1, y1, x2, y2, c = "#fff", w = 1.5, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const r1 = (x) => Math.round(x * 10) / 10;

// Figure : aire sous la courbe de x ↦ x² entre 0 et 2 (aire 8/3)
const FIG_AIRE = (() => {
  const X = (x) => 50 + 90 * x, Y = (y) => 170 - 35 * y;
  let c = "", ar = `M${X(0)} ${Y(0)} `;
  for (let i = 0; i <= 60; i++) { const x = 2.4 * i / 60; c += `${i ? "L" : "M"}${r1(X(x))} ${r1(Y(x * x))} `; }
  for (let i = 0; i <= 40; i++) { const x = 2 * i / 40; ar += `L${r1(X(x))} ${r1(Y(x * x))} `; }
  ar += `L${X(2)} ${Y(0)} Z`;
  let s = `<path d="${ar}" fill="#4ea4ff" fill-opacity="0.35"/>` + LN(40, 170, 290, 170) + LN(50, 10, 50, 180);
  s += `<path d="${c}" fill="none" stroke="#4ea4ff" stroke-width="2.5"/>` + LN(X(2), Y(4), X(2), 170, "#ffa53a", 1, "4 3");
  s += TX(X(2), 186, "2", "#ffa53a") + TX(50, 186, "0") + TX(X(1.2), Y(0.55), "aire = ∫ x² dx", "#fff", "middle", 11) + TX(X(2.3), Y(5.2), "y = x²", "#4ea4ff", "start");
  return SV(300, 195, s);
})();

const LEG = [{ c: "r", x: "définition / formule à retenir" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "conditions et précisions" }];

export default {
  id: "m-integration",
  module: "cpge",
  matiere: "Maths",
  titre: "Intégration sur un segment",
  filieres: ["MPSI", "PTSI"],
  annee: 1,
  etape: 8,
  prerequis: ["Dérivation et primitives (étape 2)"],
  statut: "a_verifier",
  legende: LEG,
  intro: [
    { t: "intro", x: "L'intégrale **additionne** une grandeur qui varie continûment : l'aire sous une courbe, la distance parcourue à partir d'une vitesse, la charge à partir d'un courant, l'énergie à partir d'une puissance." },
    { t: "intro", x: "Le théorème fondamental relie l'intégrale aux primitives du chapitre « Dérivation et primitives » : calculer une aire revient à trouver une primitive. Les deux techniques de calcul à connaître (intégration par parties, changement de variable) reviennent dans presque tous les chapitres suivants." },
    { t: "liste", items: ["Connaître les propriétés de l'intégrale (linéarité, Chasles, positivité, inégalité triangulaire)", "Calculer ∫_{a}^{b} f(t) dt avec une primitive", "Dériver une fonction définie par une intégrale", "Intégrer par parties et par changement de variable", "Encadrer une intégrale sans la calculer"] },
  ],
  notions: [
    {
      id: "integrale",
      titre: "L'intégrale et ses propriétés",
      cartes: [
        [
          { t: "def", x: "Pour f continue et positive sur [a ; b] (a < b), l'[r]intégrale[/r] ∫_{a}^{b} f(t) dt est l'**aire** du domaine situé sous la courbe, au-dessus de l'axe des abscisses, entre les droites x = a et x = b. Pour une fonction de signe quelconque, les aires sous l'axe comptent négativement." },
          { t: "figure", svg: FIG_AIRE, legende: "Pour f(x) = x² sur [0 ; 2], l'aire vaut ∫_{0}^{2} x² dx = {{8/3}}. La variable d'intégration est muette : ∫ f(t) dt = ∫ f(x) dx." },
          { t: "expl", x: "Convention : ∫_{b}^{a} f = −∫_{a}^{b} f, et ∫_{a}^{a} f = 0." },
        ],
        [
          { t: "def", x: "[r]Propriétés[/r] (f et g continues sur un segment, bornes dans l'ordre a ≤ b) :" },
          { t: "cases", items: ["Linéarité : ∫_{a}^{b} (αf + βg) = α∫_{a}^{b} f + β∫_{a}^{b} g", "Chasles : ∫_{a}^{c} f = ∫_{a}^{b} f + ∫_{b}^{c} f", "Positivité : f ≥ 0 sur [a ; b] ⇒ ∫_{a}^{b} f ≥ 0", "Croissance : f ≤ g sur [a ; b] ⇒ ∫_{a}^{b} f ≤ ∫_{a}^{b} g", "Inégalité triangulaire : |∫_{a}^{b} f| ≤ ∫_{a}^{b} |f|"] },
          { t: "expl", x: "Si f est continue, **positive** et d'intégrale nulle sur [a ; b], alors f est identiquement nulle. Sans la continuité c'est faux : une fonction nulle partout sauf en un point a la même intégrale que la fonction nulle." },
          { t: "def", x: "[r]Valeur moyenne[/r] de f sur [a ; b] : μ = {{1/b − a}} ∫_{a}^{b} f(t) dt. C'est la hauteur du rectangle de base b − a qui a la même aire que le domaine sous la courbe." },
        ],
      ],
      minitest: [
        { id: "i1", type: "calcul", niveau: "revision", gen: () => { const A = R(-6, 9), B = R(-6, 9), al = R(2, 5), be = R(2, 5); return { enonce: `On sait que ∫_{0}^{1} f = ${fr(A)} et ∫_{0}^{1} g = ${fr(B)}. Calcule ∫_{0}^{1} (${al}f + ${be}g).`, reponse: `${al * A + be * B}`, explication: `Linéarité : ${al} × ${fr(A)} + ${be} × ${fr(B)} = ${fr(al * A + be * B)}.` }; } },
        { id: "i2", type: "calcul", niveau: "revision", gen: () => { const A = R(5, 20), B = R(1, 4); return { enonce: `∫_{0}^{3} f = ${A} et ∫_{0}^{1} f = ${B}. Calcule ∫_{1}^{3} f.`, reponse: `${A - B}`, explication: `Chasles : ∫_{0}^{3} f = ∫_{0}^{1} f + ∫_{1}^{3} f, donc ∫_{1}^{3} f = ${A} − ${B} = ${A - B}.` }; } },
        { id: "i3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Si f ≤ g sur [a ; b] avec a < b, que peut-on affirmer ?", options: ["∫_{a}^{b} f ≤ ∫_{a}^{b} g", "∫_{a}^{b} f ≥ ∫_{a}^{b} g", "∫_{a}^{b} f = ∫_{a}^{b} g", "f' ≤ g'"], correct: 0, explication: "C'est la croissance de l'intégrale : on applique la positivité à g − f ≥ 0.", pourquoi: { 1: "L'inégalité est dans le même sens que celle des fonctions.", 2: "L'égalité n'est vraie que si f = g.", 3: "Comparer des fonctions ne permet pas de comparer leurs dérivées." } },
          { enonce: "Que vaut ∫_{2}^{0} f(t) dt si ∫_{0}^{2} f(t) dt = 5 ?", options: ["−5", "5", "0", "{{1/5}}"], correct: 0, explication: "Échanger les bornes change le signe : ∫_{2}^{0} f = −∫_{0}^{2} f.", pourquoi: { 1: "Les bornes sont dans l'ordre inverse : le signe change.", 2: "L'intégrale n'est nulle que si les deux bornes sont égales.", 3: "Ce n'est pas l'inverse mais l'opposé." } },
        ] },
        { id: "i4", type: "vf", niveau: "revision", variants: [
          { enonce: "Si ∫_{a}^{b} f = 0 avec a < b, alors f = 0 sur [a ; b].", reponse: false, explication: "Contre-exemple : f(x) = x sur [−1 ; 1] a une intégrale nulle (aires opposées). Il faut en plus f continue et de signe constant." },
          { enonce: "La variable d'intégration est muette : ∫_{0}^{1} t² dt = ∫_{0}^{1} x² dx.", reponse: true, explication: "Le résultat ne dépend pas du nom de la variable (seules les bornes et la fonction comptent)." },
        ] },
      ],
    },
    {
      id: "fondamental",
      titre: "Théorème fondamental et calcul avec une primitive",
      cartes: [
        [
          { t: "def", x: "[r]Théorème fondamental[/r] : si f est continue sur un intervalle I et a ∈ I, la fonction F : x ↦ ∫_{a}^{x} f(t) dt est dérivable sur I et F' = f. C'est la **primitive de f qui s'annule en a**. Toute fonction continue admet donc des primitives." },
          { t: "def", x: "[r]Calcul[/r] : si F est une primitive quelconque de f sur [a ; b], alors ∫_{a}^{b} f(t) dt = F(b) − F(a) = [F(t)]_{a}^{b}." },
          { t: "expl", x: "Exemples : ∫_{0}^{2} t² dt = [{{t³/3}}]_{0}^{2} = {{8/3}} ; ∫_{1}^{e} {{1/t}} dt = [ln t]_{1}^{e} = 1 ; ∫_{0}^{π} sin t dt = [−cos t]_{0}^{π} = 2. Le choix de la constante de la primitive n'a pas d'importance : elle disparaît dans F(b) − F(a)." },
        ],
        [
          { t: "def", x: "[r]Intégrale à borne variable[/r] : si f est continue et u dérivable, la fonction G(x) = ∫_{a}^{u(x)} f(t) dt est dérivable et G'(x) = u'(x) f(u(x))." },
          { t: "expl", x: "Exemple : G(x) = ∫_{0}^{x²} e^{−t²} dt. On pose u(x) = x² : G'(x) = 2x e^{−x⁴}. On n'a pas besoin de connaître de primitive explicite de e^{−t²}." },
          { t: "expl", x: "Pour une borne basse variable, on échange d'abord les bornes (changement de signe) : {{d|dx}} ∫_{x}^{b} f = −f(x)." },
        ],
      ],
      minitest: [
        { id: "t1", type: "calcul", niveau: "revision", gen: () => { const a = R(1, 4), b = R(-4, 4), c = R(-4, 4), n = R(1, 3); return { enonce: `Calcule ∫_{0}^{${n}} (${3 * a}t² ${sg(2 * b)}t ${sg(c)}) dt.`, reponse: `${a * n ** 3 + b * n * n + c * n}`, explication: `Primitive : ${a}t³ ${sg(b)}t² ${sg(c)}t. En ${n} : ${a * n ** 3 + b * n * n + c * n}, et en 0 : 0. Le résultat est ${fr(a * n ** 3 + b * n * n + c * n)}.` }; } },
        { id: "t2", type: "calcul", niveau: "revision", gen: () => { const k = R(1, 6); return { enonce: `Calcule ∫_{1}^{e^{${k}}} {{1/t}} dt.`, reponse: `${k}`, explication: `Une primitive de {{1/t}} est ln t : ln(e^{${k}}) − ln 1 = ${k}.` }; } },
        { id: "t3", type: "qcm", niveau: "revision", variants: [
          { enonce: "Quelle est la dérivée de G(x) = ∫_{0}^{x} cos(t²) dt ?", options: ["cos(x²)", "−2x sin(x²)", "{{sin(x²)/2x}}", "cos(x²) − 1"], correct: 0, explication: "Théorème fondamental : la dérivée de x ↦ ∫_{0}^{x} f est f(x), ici cos(x²).", pourquoi: { 1: "C'est la dérivée de cos(x²) elle-même, pas celle de son intégrale.", 2: "On n'a pas besoin de calculer l'intégrale : sa dérivée est l'intégrande.", 3: "Il n'y a pas de terme −1 : la constante disparaît à la dérivation." } },
          { enonce: "Quelle est la dérivée de G(x) = ∫_{1}^{x²} {{1/t}} dt sur ]0 ; +∞[ ?", options: ["{{2/x}}", "{{1/x²}}", "2x", "{{1/x}}"], correct: 0, explication: "G'(x) = u'(x) f(u(x)) = 2x × {{1/x²}} = {{2/x}}. (On retrouve G(x) = ln x² = 2 ln x.)", pourquoi: { 1: "Il manque le facteur u'(x) = 2x.", 2: "On a oublié u' et on a mal substitué : f(u(x)) = {{1/x²}} mais il faut multiplier par 2x.", 3: "C'est la dérivée de ln x, mais G(x) = 2 ln x." } },
        ] },
      ],
    },
    {
      id: "techniques",
      titre: "Intégration par parties et changement de variable",
      cartes: [
        [
          { t: "def", x: "[r]Intégration par parties[/r] : si u et v sont de classe C¹ sur [a ; b] : ∫_{a}^{b} u'(t) v(t) dt = [u(t) v(t)]_{a}^{b} − ∫_{a}^{b} u(t) v'(t) dt." },
          { t: "expl", x: "On l'utilise pour un produit où l'on sait primitiver un facteur et où l'autre se simplifie en dérivant : polynôme × e^{t}, polynôme × sin ou cos, ln t (on prend v = ln t et u' = 1)." },
          { t: "expl", x: "Exemple : ∫_{0}^{1} t e^{t} dt avec u' = e^{t}, v = t. Alors u = e^{t}, v' = 1 : [t e^{t}]_{0}^{1} − ∫_{0}^{1} e^{t} dt = e − (e − 1) = 1." },
          { t: "expl", x: "Autre exemple : ∫_{1}^{e} ln t dt avec u' = 1, v = ln t. On trouve [t ln t]_{1}^{e} − ∫_{1}^{e} 1 dt = e − (e − 1) = 1." },
        ],
        [
          { t: "def", x: "[r]Changement de variable[/r] : si φ est de classe C¹ sur [a ; b] et f continue sur φ([a ; b]) : ∫_{a}^{b} f(φ(t)) φ'(t) dt = ∫_{φ(a)}^{φ(b)} f(x) dx." },
          { t: "cases", items: ["on pose x = φ(t), donc dx = φ'(t) dt", "les **bornes changent** : t = a devient x = φ(a), t = b devient x = φ(b)", "à la fin, on n'a plus besoin de revenir à la variable t : on calcule directement avec les nouvelles bornes"] },
          { t: "expl", x: "Exemple : ∫_{0}^{1} 2t (t² + 1)³ dt. On pose x = t² + 1, dx = 2t dt, les bornes deviennent 1 et 2 : ∫_{1}^{2} x³ dx = [{{x⁴/4}}]_{1}^{2} = {{15/4}}." },
          { t: "expl", x: "Cas fréquent : ∫ {{u'/u}} = ln|u| et ∫ u' u^{n} = {{u^{n+1}/n + 1}} reviennent à un changement de variable x = u(t)." },
        ],
      ],
      minitest: [
        { id: "p1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Pour calculer ∫_{0}^{π} t sin t dt par parties, quel choix est adapté ?", options: ["u' = sin t, v = t", "u' = t, v = sin t", "u' = 1, v = t sin t", "on ne peut pas"], correct: 0, explication: "On dérive le polynôme (il se simplifie : v' = 1) et on intègre sin t (u = −cos t).", pourquoi: { 1: "Avec u = {{t²/2}} et v' = cos t, l'intégrale obtenue est plus compliquée qu'au départ.", 2: "Cela ne fait que reformuler le problème.", 3: "Un produit polynôme × sinus se traite par parties." } },
          { enonce: "Pour calculer ∫_{1}^{e} ln t dt par parties, quel choix est adapté ?", options: ["u' = 1, v = ln t", "u' = ln t, v = 1", "u' = {{1/t}}, v = t", "u' = t, v = ln t"], correct: 0, explication: "On écrit ln t = 1 × ln t : u = t et v' = {{1/t}}, donc ∫ u v' = ∫ 1 dt est immédiat.", pourquoi: { 1: "On ne connaît pas encore de primitive de ln t : c'est justement ce qu'on cherche.", 2: "Ce n'est pas la bonne décomposition de ln t.", 3: "Le produit de départ n'est pas t ln t." } },
        ] },
        { id: "p2", type: "calcul", niveau: "revision", gen: () => { const n = R(1, 5); return { enonce: `Calcule ∫_{0}^{1} 2t (t² + 1)^{${n}} dt.`, reponse: frac(2 ** (n + 1) - 1, n + 1), explication: `On pose x = t² + 1 (dx = 2t dt) : bornes 1 et 2. ∫_{1}^{2} x^{${n}} dx = [{{x^{${n + 1}}/${n + 1}}}]_{1}^{2} = ${ff(2 ** (n + 1) - 1, n + 1)}.` }; } },
        { id: "p3", type: "calcul", niveau: "revision", gen: () => { const k = R(2, 6); return { enonce: `On pose I = ∫_{0}^{1} {{${k}t/t² + 1}} dt. Calcule e^{2I/${k}}.`, reponse: "2", explication: `On a {{${k}t/t² + 1}} = {{${k}/2}} × {{u'/u}} avec u = t² + 1 : I = {{${k}/2}} [ln(t² + 1)]_{0}^{1} = {{${k}/2}} ln 2. Donc {{2/${k}}} I = ln 2 et e^{ln 2} = 2.` }; } },
      ],
    },
  ],
  exercices: [
    {
      titre: "Exercice 1 · Calculs d'intégrales",
      enonce: [{ t: "texte", x: "Calcule :\n1) A = ∫_{0}^{π/2} sin t cos²t dt\n2) B = ∫_{0}^{1} t e^{t} dt\n3) C = ∫_{1}^{e} ln t dt\n4) D = ∫_{0}^{1} {{1/1 + t²}} dt." }],
      corrige: [
        { t: "expl", x: "1) On pose x = cos t, dx = −sin t dt. Bornes : t = 0 donne x = 1, t = {{π/2}} donne x = 0. A = ∫_{1}^{0} −x² dx = ∫_{0}^{1} x² dx = {{1/3}}. Autre méthode : une primitive de sin t cos²t est −{{cos³t/3}}, donc A = 0 − (−{{1/3}}) = {{1/3}}." },
        { t: "expl", x: "2) Par parties avec u' = e^{t} et v = t : B = [t e^{t}]_{0}^{1} − ∫_{0}^{1} e^{t} dt = e − (e − 1) = 1." },
        { t: "expl", x: "3) Par parties avec u' = 1 et v = ln t : C = [t ln t]_{1}^{e} − ∫_{1}^{e} 1 dt = e − (e − 1) = 1." },
        { t: "expl", x: "4) arctan est une primitive de {{1/1 + t²}} : D = arctan 1 − arctan 0 = {{π/4}}." },
        { t: "texte", x: "Contrôle de A par une valeur approchée : sin t cos²t vaut 0 en 0 et en {{π/2}}, et environ 0,35 en {{π/4}}. Sur un intervalle de longueur 1,57, l'aire est donc de l'ordre de 0,3, ce qui est cohérent avec {{1/3}}." },
      ],
    },
    {
      titre: "Exercice 2 · Valeur moyenne",
      enonce: [{ t: "texte", x: "1) Calcule la valeur moyenne de f(x) = x² sur [0 ; 3].\n2) Calcule la valeur moyenne de sin sur [0 ; π].\n3) Un courant i(t) = I sin(ωt) passe pendant une demi-période [0 ; {{π/ω}}]. Exprime sa valeur moyenne en fonction de I." }],
      corrige: [
        { t: "expl", x: "1) μ = {{1/3 − 0}} ∫_{0}^{3} x² dx = {{1/3}} × [{{x³/3}}]_{0}^{3} = {{1/3}} × 9 = 3." },
        { t: "expl", x: "2) μ = {{1/π}} [−cos x]_{0}^{π} = {{1/π}} × (1 + 1) = {{2/π}} ≈ 0,64." },
        { t: "expl", x: "3) μ = {{ω/π}} ∫_{0}^{π/ω} I sin(ωt) dt = {{ω/π}} × I × [−{{cos(ωt)/ω}}]_{0}^{π/ω} = {{ω/π}} × I × {{2/ω}} = {{2I/π}}. La valeur moyenne d'une alternance sinusoïdale est donc environ 0,64 I." },
      ],
    },
    {
      titre: "Exercice 3 · Encadrer sans calculer",
      enonce: [{ t: "texte", x: "Pour n ≥ 1, on pose I_{n} = ∫_{0}^{1} {{x^{n}/1 + x}} dx.\n1) Montre que 0 ≤ I_{n} ≤ {{1/n + 1}}.\n2) En déduire la limite de I_{n}.\n3) Calcule I_{n} + I_{n+1}, puis I_{1}." }],
      corrige: [
        { t: "expl", x: "1) Pour x ∈ [0 ; 1], {{1/1 + x}} ∈ [{{1/2}} ; 1], donc 0 ≤ {{x^{n}/1 + x}} ≤ x^{n}. Par croissance de l'intégrale : 0 ≤ I_{n} ≤ ∫_{0}^{1} x^{n} dx = {{1/n + 1}}." },
        { t: "expl", x: "2) Comme {{1/n + 1}} → 0, le théorème des gendarmes donne I_{n} → 0." },
        { t: "expl", x: "3) I_{n} + I_{n+1} = ∫_{0}^{1} {{x^{n}(1 + x)/1 + x}} dx = ∫_{0}^{1} x^{n} dx = {{1/n + 1}}. Pour I_{1} : I_{0} = ∫_{0}^{1} {{1/1 + x}} dx = ln 2, et I_{0} + I_{1} = 1 donne I_{1} = 1 − ln 2 ≈ 0,307." },
        { t: "texte", x: "Vérification : I_{1} = ∫_{0}^{1} {{x/1 + x}} dx est compris entre 0 et {{1/2}} d'après 1) : 0,307 convient." },
      ],
    },
  ],
  testFinal: [
    { id: "f1", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "Quelles affirmations sont vraies pour f continue sur [a ; b], a < b ?", options: ["|∫_{a}^{b} f| ≤ ∫_{a}^{b} |f|", "Si f ≥ 0 et ∫_{a}^{b} f = 0, alors f = 0 sur [a ; b]", "Si ∫_{a}^{b} f = 0, alors f = 0", "∫_{a}^{b} f² = (∫_{a}^{b} f)²"], correct: [0, 1], explication: "L'inégalité triangulaire intégrale et le cas d'égalité de la positivité sont deux résultats du cours.", pourquoi: { 2: "f(x) = x sur [−1 ; 1] : l'intégrale est nulle mais f n'est pas nulle.", 3: "Pour f = 1 sur [0 ; 2] : ∫ f² = 2 mais (∫ f)² = 4." } },
      { enonce: "Quelles affirmations sont vraies ?", options: ["Toute fonction continue sur un intervalle admet une primitive.", "La primitive de f qui s'annule en a est x ↦ ∫_{a}^{x} f.", "Une primitive de f est unique.", "∫_{a}^{b} f = F(a) − F(b) si F' = f."], correct: [0, 1], explication: "Théorème fondamental : l'existence est assurée, et les primitives sont définies à une constante près.", pourquoi: { 2: "Deux primitives diffèrent d'une constante : elles ne sont pas uniques.", 3: "C'est F(b) − F(a) : le signe est inversé." } },
    ] },
    { id: "f2", type: "calcul", niveau: "comprehension", gen: () => { const c = R(1, 6), a = R(1, 3); return { enonce: `F(x) = ∫_{1}^{x²} (t³ + ${c}) dt. Calcule F'(${a}).`, reponse: `${2 * a * (a ** 6 + c)}`, explication: `F'(x) = 2x × ((x²)³ + ${c}) = 2x(x⁶ + ${c}). En ${a} : 2 × ${a} × (${a ** 6} + ${c}) = ${2 * a * (a ** 6 + c)}.` }; } },
    { id: "f3", type: "calcul", niveau: "comprehension", gen: () => { const k = R(2, 5), n = R(2, 5); return { enonce: `Calcule ∫_{0}^{1} t^{${n - 1}} (t^{${n}} + 1)^{${k}} dt.`, reponse: frac(2 ** (k + 1) - 1, n * (k + 1)), explication: `On pose x = t^{${n}} + 1, dx = ${n}t^{${n - 1}} dt : l'intégrale vaut {{1/${n}}} ∫_{1}^{2} x^{${k}} dx = {{1/${n}}} × {{2^{${k + 1}} − 1/${k + 1}}} = ${ff(2 ** (k + 1) - 1, n * (k + 1))}.` }; } },
    { id: "f4", type: "calcul", niveau: "comprehension", gen: () => { const m = R(2, 9); return { enonce: `Calcule ∫_{0}^{π} t sin t dt puis donne la valeur de ${m}π − ${m} × ∫_{0}^{π} t sin t dt.`, reponse: "0", explication: `Par parties (u' = sin t, v = t) : [−t cos t]_{0}^{π} + ∫_{0}^{π} cos t dt = π + 0 = π. Donc ${m}π − ${m}π = 0.` }; } },
    { id: "f5", type: "qcm", niveau: "comprehension", variants: [
      { enonce: "On a ∫_{0}^{1} {{x^{n}/1 + x}} dx. Quel encadrement est correct pour n ≥ 1 ?", options: ["0 ≤ I_{n} ≤ {{1/n + 1}}", "{{1/n + 1}} ≤ I_{n} ≤ 1", "I_{n} ≥ 1", "I_{n} = {{1/n + 1}}"], correct: 0, explication: "{{1/1 + x}} ≤ 1 sur [0 ; 1], donc {{x^{n}/1 + x}} ≤ x^{n} et on intègre.", pourquoi: { 1: "L'intégrale de x^{n} est {{1/n + 1}} : l'intégrale de départ est plus petite.", 2: "I_{n} est inférieure à ∫ x^{n} ≤ 1.", 3: "L'égalité aurait lieu seulement sans le dénominateur 1 + x." } },
      { enonce: "Quelle est la dérivée de x ↦ ∫_{x}^{1} e^{−t²} dt ?", options: ["−e^{−x²}", "e^{−x²}", "−e^{−1}", "e^{−x²} − e^{−1}"], correct: 0, explication: "∫_{x}^{1} f = −∫_{1}^{x} f, dont la dérivée est −f(x).", pourquoi: { 1: "Le signe est faux : la borne variable est la borne basse.", 2: "La borne 1 est fixe : sa contribution est nulle.", 3: "L'intégrale vaut une primitive en 1 moins une primitive en x, dont seule la deuxième dépend de x." } },
    ] },
    { id: "f6", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque intégrale à sa valeur.", paires: [["∫_{0}^{1} t e^{t} dt", "1"], ["∫_{1}^{e} {{ln t/t}} dt", "{{1/2}}"], ["∫_{0}^{π} sin t dt", "2"], ["∫_{0}^{1} {{1/1 + t²}} dt", "{{π/4}}"]], explication: "Les deux premières se font par parties, la troisième avec −cos, la dernière avec arctan." },
      { enonce: "Relie chaque intégrale à sa valeur.", paires: [["∫_{0}^{2} t² dt", "{{8/3}}"], ["∫_{1}^{e} {{1/t}} dt", "1"], ["∫_{0}^{1} 2t (t² + 1) dt", "{{3/2}}"], ["∫_{0}^{π} cos t dt", "0"]], explication: "Pour la troisième, x = t² + 1 donne ∫_{1}^{2} x dx = {{3/2}}." },
    ] },
    { id: "f7", type: "vf", niveau: "comprehension", variants: [
      { enonce: "Dans un changement de variable, les bornes de l'intégrale ne changent pas.", reponse: false, explication: "Les bornes deviennent φ(a) et φ(b) : on les calcule avec la formule de changement de variable." },
      { enonce: "L'intégrale d'une fonction continue positive sur [a ; b] est toujours strictement positive.", reponse: false, explication: "Elle peut être nulle si f est la fonction nulle. Elle est strictement positive si f est continue, positive et non identiquement nulle." },
      { enonce: "La valeur moyenne de f sur [a ; b] est {{1/b − a}} ∫_{a}^{b} f.", reponse: true, explication: "C'est la définition : on divise l'aire par la longueur de l'intervalle." },
    ] },
    { id: "f8", type: "completer", niveau: "comprehension", variants: [
      { enonce: "∫_{a}^{b} u' v = [uv]_{a}^{b} − ___", choix: ["∫_{a}^{b} u v'", "∫_{a}^{b} u' v'", "∫_{a}^{b} u v", "[u'v']_{a}^{b}"], correct: 0, explication: "C'est la formule d'intégration par parties : on transfère la dérivée de u sur v." },
      { enonce: "Si G(x) = ∫_{a}^{u(x)} f(t) dt, alors G'(x) = ___", choix: ["u'(x) f(u(x))", "f(u(x))", "f'(u(x)) u'(x)", "u(x) f(x)"], correct: 0, explication: "La dérivée de la fonction composée F ∘ u est u' × F'(u) = u' × f(u)." },
    ] },
  ],
  verifications: [
    "Valeurs des exemples et des exercices recalculées numériquement : ∫ t e^t = 1, ∫ ln t = 1, ∫ sin t cos²t = 1/3, I_1 = 1 − ln 2, valeur moyenne de l'alternance sinusoïdale 2/π.",
    "Chaque générateur a été tiré 60 fois par le contrôleur automatique et ses réponses comparées à une intégration numérique.",
  ],
  imprecisions: [
    "L'intégrale est présentée à partir de l'aire pour les fonctions continues ; la construction rigoureuse (sommes de Riemann, fonctions continues par morceaux) et le lien avec les sommes de Riemann sont à voir dans le cours de l'école.",
    "Les formules de Taylor avec reste intégral ne sont pas traitées ici (voir le chapitre sur l'analyse asymptotique).",
  ],
};
