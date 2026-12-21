// Moteur de questions : 6 formes (QCM, vrai/faux, relier, compléter, calcul, placer sur un schéma).
// Chaque question a plusieurs variantes (ou un générateur) : l'énoncé change à chaque passage.
import { md, esc, blocks, circleSvg, ANGLES } from "./render.js";

const rand = (n) => Math.floor(Math.random() * n);
export const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const last = {};

// Choisit une variante, différente de la précédente quand c'est possible.
export function pickVariant(q) {
  if (typeof q.gen === "function") return { type: q.type, ...q.gen() };
  const vs = q.variants && q.variants.length ? q.variants : [q];
  let i = rand(vs.length);
  if (vs.length > 1 && last[q.id] === i) i = (i + 1 + rand(vs.length - 1)) % vs.length;
  last[q.id] = i;
  return { type: q.type, ...vs[i] };
}

// ----- Évaluation d'une réponse calculée : 1/2, 0,5, √3/2, 2π/3, sqrt(2), 3^2… -----
export function evalNumber(src) {
  const s = String(src).replace(/\s+/g, "").replace(/,/g, ".").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").toLowerCase();
  let i = 0;
  const peek = () => s[i];
  function expr() { let v = term(); while (peek() === "+" || peek() === "-") { const o = s[i++]; const w = term(); v = o === "+" ? v + w : v - w; } return v; }
  function term() {
    let v = power();
    for (;;) {
      if (peek() === "*" || peek() === "/") { const o = s[i++]; const w = power(); v = o === "*" ? v * w : v / w; }
      else if (peek() && /[0-9.(π√sp]/.test(peek())) v *= power(); // multiplication implicite : 2π, 3√2
      else return v;
    }
  }
  function power() { let v = unary(); if (peek() === "^") { i++; v = Math.pow(v, unary()); } return v; }
  function unary() { if (peek() === "-") { i++; return -unary(); } if (peek() === "+") { i++; return unary(); } return atom(); }
  function atom() {
    const c = peek();
    if (c === "(") { i++; const v = expr(); if (s[i++] !== ")") throw 0; return v; }
    if (c === "π") { i++; return Math.PI; }
    if (s.startsWith("pi", i)) { i += 2; return Math.PI; }
    if (c === "√") { i++; return Math.sqrt(power()); }
    if (s.startsWith("sqrt", i)) { i += 4; return Math.sqrt(atom()); }
    const m = /^[0-9]*\.?[0-9]+/.exec(s.slice(i));
    if (!m) throw 0;
    i += m[0].length; return parseFloat(m[0]);
  }
  try { const v = expr(); if (i !== s.length || !isFinite(v)) return NaN; return v; } catch { return NaN; }
}
// Lecture à voix haute en anglais (compréhension orale TOEIC), avec la voix du navigateur.
export function speak(text, lang = "en-US") {
  if (!("speechSynthesis" in window)) { alert("La lecture audio n'est pas disponible sur ce navigateur."); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = 0.9;
  const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.startsWith("en"));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}

const close = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));

// « −√2/2 » -> fraction empilée, comme le veut la charte.
function asFraction(r) {
  const m = /^([-−]?)\(?([^/()]+)\)?\/([^/]+)$/.exec(String(r).trim());
  return m ? `${m[1] ? "−" : ""}{{${m[2]}|${m[3]}}}` : String(r);
}

// Texte de la bonne réponse (pour la correction).
function answerText(v) {
  switch (v.type) {
    case "qcm": { const c = [].concat(v.correct); return c.map((k) => v.options[k]).join(" ; "); }
    case "vf": return v.reponse ? "Vrai" : "Faux";
    case "relier": return v.paires.map((p) => `${p[0]} → ${p[1]}`).join(" ; ");
    case "completer": return v.choix[v.correct];
    case "calcul": return asFraction(v.reponse) + (v.unite ? " " + v.unite : "");
    case "placer": return ANGLES[v.correct].l;
    default: return "";
  }
}

// Affiche une question dans el. onAnswer({ correct, v, why }) est appelé à la validation.
export function renderQuestion(el, q, onAnswer) {
  const v = pickVariant(q);
  const fig = v.figure ? blocks([typeof v.figure === "string" ? { t: "figure", svg: v.figure } : v.figure]) : "";
  let body = "";
  let state = null;
  const audio = v.audio ? `<button class="btn line sm" data-audio>▶ Écouter${v.audioFois ? "" : ""}</button>` : "";
  const head = `${audio}<div class="enonce">${md(v.enonce || "")}</div>${fig}`;
  setTimeout(() => {
    const a = el.querySelector("[data-audio]");
    if (a) a.onclick = () => speak(v.audio);
  });

  if (v.type === "qcm") {
    const correct = [].concat(v.correct);
    const multi = v.multi || correct.length > 1;
    const order = shuffle(v.options.map((_, k) => k));
    state = new Set();
    body = (multi ? `<div class="small">Plusieurs réponses possibles.</div>` : "") +
      order.map((k) => `<button class="opt" data-k="${k}">${md(v.options[k])}</button>`).join("");
    el.innerHTML = `<div class="q">${head}${body}<div class="btns"><button class="btn" data-ok>Valider</button></div><div data-fb></div></div>`;
    el.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
      const k = +b.dataset.k;
      if (!multi) { state.clear(); el.querySelectorAll(".opt").forEach((o) => o.classList.remove("sel")); }
      if (state.has(k)) { state.delete(k); b.classList.remove("sel"); } else { state.add(k); b.classList.add("sel"); }
    });
    el.querySelector("[data-ok]").onclick = () => {
      if (!state.size) return;
      const ok = state.size === correct.length && correct.every((k) => state.has(k));
      el.querySelectorAll(".opt").forEach((o) => {
        const k = +o.dataset.k; o.disabled = true;
        if (correct.includes(k)) o.classList.add("good"); else if (state.has(k)) o.classList.add("bad");
      });
      const wrong = [...state].find((k) => !correct.includes(k));
      done(ok, wrong !== undefined && v.pourquoi ? v.pourquoi[wrong] : "");
    };
  } else if (v.type === "vf") {
    el.innerHTML = `<div class="q">${head}<div class="grid2"><button class="opt" data-k="1">Vrai</button><button class="opt" data-k="0">Faux</button></div><div data-fb></div></div>`;
    el.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
      const ans = b.dataset.k === "1";
      el.querySelectorAll(".opt").forEach((o) => { o.disabled = true; if ((o.dataset.k === "1") === v.reponse) o.classList.add("good"); });
      if (ans !== v.reponse) b.classList.add("bad"); else b.classList.add("sel");
      done(ans === v.reponse);
    });
  } else if (v.type === "relier") {
    const rights = shuffle(v.paires.map((p) => p[1]));
    el.innerHTML = `<div class="q">${head}${v.paires.map((p, k) => `<div class="pair"><div>${md(p[0])}</div><select data-k="${k}"><option value="">— choisir —</option>${rights.map((r) => `<option>${esc(r)}</option>`).join("")}</select></div>`).join("")}<div class="btns"><button class="btn" data-ok>Valider</button></div><div data-fb></div></div>`;
    el.querySelector("[data-ok]").onclick = () => {
      const sels = [...el.querySelectorAll("select")];
      if (sels.some((s) => !s.value)) return;
      let ok = true;
      sels.forEach((s) => { const good = s.value === v.paires[+s.dataset.k][1]; ok = ok && good; s.style.borderColor = good ? "var(--vert)" : "var(--rouge)"; s.disabled = true; });
      done(ok);
    };
  } else if (v.type === "completer") {
    const sel = `<select data-c style="display:inline-block;width:auto;margin:0 4px"><option value="">…</option>${shuffle(v.choix.map((c, k) => k)).map((k) => `<option value="${k}">${esc(v.choix[k])}</option>`).join("")}</select>`;
    const parts = md(v.enonce).split("___");
    el.innerHTML = `<div class="q"><div class="enonce">${parts[0]}${sel}${parts.slice(1).join("___")}</div>${fig}<div class="btns"><button class="btn" data-ok>Valider</button></div><div data-fb></div></div>`;
    el.querySelector("[data-ok]").onclick = () => {
      const s = el.querySelector("[data-c]"); if (s.value === "") return;
      const ok = +s.value === v.correct; s.disabled = true; s.style.borderColor = ok ? "var(--vert)" : "var(--rouge)";
      done(ok);
    };
  } else if (v.type === "calcul") {
    el.innerHTML = `<div class="q">${head}<input type="text" data-in inputmode="text" autocomplete="off" placeholder="Ta réponse${v.unite ? " (en " + esc(plainUnit(v.unite)) + ")" : ""}"><div class="small">Tu peux écrire par exemple : 1/2, 0,5, √3/2, 2π/3, 3^2.</div><div class="btns"><button class="btn" data-ok>Valider</button></div><div data-fb></div></div>`;
    const inp = el.querySelector("[data-in]");
    const go = () => {
      const x = evalNumber(inp.value);
      if (isNaN(x)) { el.querySelector("[data-fb]").innerHTML = `<div class="fb bad">Je ne comprends pas cette écriture, essaie autrement.</div>`; return; }
      const ok = close(x, evalNumber(v.reponse)); inp.disabled = true; inp.style.borderColor = ok ? "var(--vert)" : "var(--rouge)";
      done(ok);
    };
    el.querySelector("[data-ok]").onclick = go;
    inp.onkeydown = (e) => { if (e.key === "Enter") go(); };
  } else if (v.type === "placer") {
    el.innerHTML = `<div class="q">${head}<div class="figure" data-fig>${circleSvg({ clickable: true, showLabels: false })}</div><div class="small">Touche le point qui correspond.</div><div class="btns"><button class="btn" data-ok>Valider</button></div><div data-fb></div></div>`;
    let chosen = null;
    const wire = () => el.querySelectorAll(".circle-pt").forEach((p) => p.onclick = () => {
      chosen = +p.dataset.i;
      el.querySelectorAll(".circle-pt").forEach((o) => o.setAttribute("fill", "#000"));
      p.setAttribute("fill", "#4ea4ff");
    });
    wire();
    el.querySelector("[data-ok]").onclick = () => {
      if (chosen === null) return;
      const ok = chosen === v.correct;
      el.querySelector("[data-fig]").innerHTML = circleSvg({ highlight: v.correct, showLabels: true });
      done(ok);
    };
  } else {
    el.innerHTML = `<div class="q">Question au format inconnu.</div>`;
  }

  function done(ok, why = "") {
    const b = el.querySelector("[data-ok]"); if (b) b.remove();
    onAnswer({ correct: ok, v, why, answer: answerText(v) });
  }
  return v;
}

export function feedbackHtml(r) {
  return `<div class="fb ${r.correct ? "good" : "bad"}"><b>${r.correct ? "Juste !" : "Pas tout à fait."}</b>` +
    (!r.correct ? `<div>Bonne réponse : <b>${md(r.answer)}</b></div>` : "") +
    (r.why ? `<div>${md(r.why)}</div>` : "") +
    (r.v.explication ? `<div class="expl">${md(r.v.explication)}</div>` : "") + `</div>`;
}

// Enchaîne une série de questions.
// immediate = true : correction après chaque question (révision) ; false : correction à la fin (compréhension).
// Unité lisible dans un champ de saisie : 10^{8} m·s^{-1} -> 10⁸ m·s⁻¹
const SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "−": "⁻", "+": "⁺" };
function plainUnit(u) {
  return String(u).replace(/\^\{([^}]*)\}/g, (_, e) => [...e].map((c) => SUP[c] ?? c).join("")).replace(/_\{([^}]*)\}/g, "$1").replace(/\{\{([^|/]+)[|/]([^}]+)\}\}/g, "$1/$2");
}

export function runQuiz(el, questions, { immediate = true, titre = "", onDone = () => {}, onRetry = null, onScore = () => {} } = {}) {
  const results = [];
  let i = 0;
  const qs = questions.slice();
  function show() {
    if (i >= qs.length) return end();
    el.innerHTML = `<div class="small">${esc(titre)} · question ${i + 1} sur ${qs.length}</div><div data-q></div><div data-next></div>`;
    renderQuestion(el.querySelector("[data-q]"), qs[i], (r) => {
      results.push(r);
      if (immediate) {
        el.querySelector("[data-fb]").innerHTML = feedbackHtml(r);
        el.querySelector("[data-next]").innerHTML = `<div class="btns"><button class="btn">${i + 1 < qs.length ? "Question suivante" : "Voir mon score"}</button></div>`;
        el.querySelector("[data-next] button").onclick = () => { i++; show(); };
      } else { i++; setTimeout(show, 250); }
    });
  }
  function end() {
    const score = results.filter((r) => r.correct).length;
    const pct = Math.round((100 * score) / (results.length || 1));
    onScore({ score, total: results.length, pct, results });
    let html = `<div class="score ${pct >= 70 ? "ok" : "ko"}">${score} / ${results.length}</div><div class="bar ${pct >= 70 ? "vert" : ""}"><i style="width:${pct}%"></i></div><p style="text-align:center">${pct >= 70 ? "Réussi (70 % ou plus)." : "Pas encore : il faut 70 %. Relis les cartes puis recommence."}</p>`;
    if (!immediate) {
      html += `<h3>Correction</h3>` + results.map((r, k) => `<div class="box ${r.correct ? "ok" : "warn"}"><div class="small">Question ${k + 1}</div><div>${md(r.v.enonce || "")}</div>${feedbackHtml(r)}</div>`).join("");
    }
    html += `<div class="btns"><button class="btn line" data-retry>Recommencer (nouveaux énoncés)</button><button class="btn" data-cont>Continuer</button></div>`;
    el.innerHTML = html;
    el.querySelector("[data-retry]").onclick = () => { if (onRetry) onRetry(); else { results.length = 0; i = 0; show(); } };
    el.querySelector("[data-cont]").onclick = () => onDone({ score, total: results.length, pct, results });
  }
  show();
}
