// CPGE — m-series. Rédigé par Claude d'après le programme officiel 2021. Statut : à vérifier.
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
  ...base, id: "m-series", matiere: "Maths", titre: "Séries numériques", filieres: ["MPSI", "PTSI"], etape: 10,
  prerequis: ["Réels et suites"],
  intro: [intro("Une série est une somme infinie. Elle permet de définir des nombres et des fonctions (exponentielle), et d'étudier des phénomènes répétés comme des rebonds ou des intérêts.")],
  notions: [
    { id: "convergence", titre: "Convergence d'une série", cartes: [[
      def("La série Σu_{n} [r]converge[/r] si la suite des sommes partielles S_{N} = Σ[n=0;N] u_{n} a une limite finie S, appelée somme."),
      def("Si Σu_{n} converge, alors u_{n} → 0. La [r]réciproque est fausse[/r] : la série harmonique Σ{{1/n}} diverge."),
      expl("Si u_{n} ne tend pas vers 0, on dit que la série diverge grossièrement."),
    ], [
      def("[r]Série géométrique[/r] : Σq^{n} converge si et seulement si |q| < 1, et Σ[n=0;+∞] q^{n} = {{1/1 − q}}."),
      def("[r]Télescopage[/r] : Σ(a_{n+1} − a_{n}) converge si et seulement si la suite (a_{n}) converge."),
    ]], minitest: [
      num("c1", "revision", () => { const b = R(2, 9); return { enonce: `Calcule Σ[n=0;+∞] ({{1/${b}}})^{n}.`, reponse: frac(b, b - 1), explication: `{{1|1 − 1/${b}}} = ${ff(b, b - 1)}.` }; }),
      vf("c2", "revision", [
        V("Si u_{n} → 0, la série Σu_{n} converge.", false, "Σ{{1/n}} diverge."),
        V("La série Σ(−1)^{n} diverge grossièrement.", true, "Son terme général ne tend pas vers 0."),
      ]),
    ] },
    { id: "positifs", titre: "Séries à termes positifs", cartes: [[
      def("Si u_{n} ≥ 0, les sommes partielles croissent : la série converge si et seulement si elles sont majorées."),
      def("[r]Comparaison[/r] : si 0 ≤ u_{n} ≤ v_{n} et Σv_{n} converge, alors Σu_{n} converge."),
      def("Si u_{n} ∼ v_{n} avec des termes positifs, les deux séries sont de [r]même nature[/r]."),
      def("[r]Riemann[/r] : Σ{{1/n^{α}}} converge si et seulement si α > 1."),
      expl("On peut aussi comparer à une intégrale quand u_{n} = f(n) avec f décroissante."),
    ]], minitest: [
      qcm("p1", "revision", [
        Q("Quelle série converge ?", ["Σ{{1/n²}}", "Σ{{1/n}}", "Σ{{1/√n}}", "Σ1"], "Riemann avec α = 2 > 1.", { 1: "α = 1 : divergence.", 2: "α = {{1/2}} : divergence.", 3: "Le terme ne tend pas vers 0." }),
        Q("La série Σ{{n/n³ + 1}} :", ["converge", "diverge", "diverge grossièrement", "vaut 0"], "Le terme est équivalent à {{1/n²}}.", { 1: "Il est équivalent à {{1/n²}}.", 2: "Il tend vers 0.", 3: "Les termes sont positifs." }),
      ]),
      vf("p2", "revision", [
        V("Σ sin({{1/n}}) diverge.", true, "Terme positif équivalent à {{1/n}}."),
        V("Σ sin({{1/n²}}) diverge.", false, "Équivalent à {{1/n²}} : elle converge."),
      ]),
    ] },
    { id: "absolue", titre: "Convergence absolue et séries alternées", cartes: [[
      def("Σu_{n} est [r]absolument convergente[/r] si Σ|u_{n}| converge. Elle est alors convergente."),
      def("[r]Critère des séries alternées[/r] : si (a_{n}) est positive, décroissante et tend vers 0, alors Σ(−1)^{n}a_{n} converge, et le reste est majoré en valeur absolue par le premier terme négligé."),
      expl("Σ{{(−1)^{n}/n}} converge sans converger absolument."),
      def("[r]Exponentielle[/r] : pour tout x, Σ[n=0;+∞] {{x^{n}/n!}} = e^{x}."),
    ]], minitest: [
      vf("a1", "revision", [
        V("Une série absolument convergente est convergente.", true, "C'est un théorème du cours."),
        V("Une série convergente est absolument convergente.", false, "La série harmonique alternée est un contre-exemple."),
      ]),
      num("a2", "revision", () => { const k = R(1, 6); return { enonce: `Donne le logarithme népérien de Σ[n=0;+∞] {{${k}^{n}/n!}}.`, reponse: `${k}`, explication: `La somme vaut e^{${k}}.` }; }),
    ] },
  ],
  exercices: [
    { titre: "Exercice 1 · Télescopage", enonce: [texte("Montre que Σ[n≥1] {{1/n(n + 1)}} converge et calcule sa somme.")], corrige: [expl("{{1/n(n + 1)}} = {{1/n}} − {{1/n + 1}}, donc S_{N} = 1 − {{1/N + 1}} → 1.")] },
    { titre: "Exercice 2 · Balle qui rebondit", enonce: [texte("Une balle lâchée de 2 m remonte à chaque fois aux {{3/4}} de la hauteur précédente. Quelle distance totale parcourt-elle ?")], corrige: [
      expl("Descente initiale 2 m, puis chaque rebond compte montée et descente : 2 + 2 × Σ[k=1;+∞] 2 × (3/4)^{k}."),
      expl("Σ[k=1;+∞] (3/4)^{k} = 3, donc la distance vaut 2 + 4 × 3 = 14 m."),
    ] },
    { titre: "Exercice 3 · Nature", enonce: [texte("Nature de Σ ln(1 + {{1/n}}) et de Σ (1 − cos({{1/n}})).")], corrige: [
      expl("ln(1 + {{1/n}}) ∼ {{1/n}} : divergence. (Les sommes partielles valent ln(N + 1).)"),
      expl("1 − cos({{1/n}}) ∼ {{1/2n²}} : convergence."),
    ] },
  ],
  testFinal: [
    num("t1", "comprehension", () => { const a = R(2, 9), b = R(2, 5); return { enonce: `Calcule Σ[n=1;+∞] {{${a}/${b}^{n}}}.`, reponse: frac(a, b - 1), explication: `${a} × {{1/${b}}} × {{1|1 − 1/${b}}} = ${ff(a, b - 1)}.` }; }),
    num("t2", "comprehension", () => { const p = R(1, 8); return { enonce: `Calcule le nombre 0,${p}${p}${p}${p}… sous forme de fraction.`, reponse: frac(p, 9), explication: `${p} × Σ[n=1;+∞] 10^{−n} = ${ff(p, 9)}.` }; }),
    num("t3", "comprehension", () => { const k = R(1, 6); return { enonce: `Calcule Σ[n=${k};+∞] ({{1/n}} − {{1/n + 1}}).`, reponse: frac(1, k), explication: `Télescopage : il reste {{1/${k}}}.` }; }),
    qcm("t4", "comprehension", [
      Q("Pour quels α la série Σ{{1/n^{α}}} converge-t-elle ?", ["α > 1", "α ≥ 1", "α > 0", "α < 1"], "C'est le critère de Riemann.", { 1: "α = 1 donne la série harmonique, divergente.", 2: "α = {{1/2}} diverge.", 3: "Le sens est inversé." }),
      Q("Σ{{(−1)^{n}/√n}} :", ["converge mais pas absolument", "converge absolument", "diverge", "diverge grossièrement"], "Critère alterné ; en valeur absolue c'est une série de Riemann divergente.", { 1: "Σ{{1/√n}} diverge.", 2: "Le critère alterné s'applique.", 3: "Le terme tend vers 0." }),
    ]),
    vf("t5", "comprehension", [
      V("Si Σu_{n} et Σv_{n} convergent, Σ(u_{n} + v_{n}) converge.", true, "Les sommes partielles s'additionnent."),
      V("Si Σu_{n} converge avec u_{n} ≥ 0, alors Σu_{n}² converge.", true, "u_{n} → 0 donc u_{n}² ≤ u_{n} à partir d'un rang."),
      V("Si u_{n} ∼ v_{n} (signes quelconques), les séries ont la même nature.", false, "Le théorème exige des termes de signe constant."),
    ]),
    { id: "t6", type: "relier", niveau: "comprehension", variants: [
      { enonce: "Relie chaque série à sa somme (indices à partir de 0).", paires: [["Σ(1/2)^{n}", "2"], ["Σ(1/3)^{n}", "{{3/2}}"], ["Σ{{1/n!}}", "e"], ["Σ{{(−1)^{n}/n!}}", "{{1/e}}"]], explication: "Séries géométriques et exponentielle." },
      { enonce: "Relie chaque série à sa nature.", paires: [["Σ{{1/n²}}", "converge absolument"], ["Σ{{(−1)^{n}/n}}", "converge non absolument"], ["Σ{{1/n}}", "diverge, terme → 0"], ["Σn", "diverge grossièrement"]], explication: "Riemann, critère alterné, harmonique, terme ne tendant pas vers 0." },
    ] },
  ],
  verifications: ["Sommes des exercices comparées à des sommes partielles ; générateurs tirés 60 fois."],
  imprecisions: ["La règle de d'Alembert est à voir selon le cours de l'école."],
};
