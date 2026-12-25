// Affichage des contenus de cours selon la charte (couleurs, fractions empilées, cases lisibles seules).

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Mini-balisage du texte (appliqué après échappement, donc sans risque) :
//  {{a/b}} ou {{a|b}}  -> fraction empilée
//  x^{2}  x_{n}        -> exposant / indice
//  [cos]…[/cos] [sin] [tan] [r] [g] [b] [o] [v] -> couleurs
//  **gras**
const COLORS = { cos: "cos", sin: "sin", tan: "tan", r: "c-r", g: "c-g", b: "c-b", o: "c-o", v: "c-v" };

// Fractions {{num/den}} ou {{num|den}}, avec accolades imbriquées (x^{n+1}, fractions dans les fractions).
function fractions(s) {
  let out = "", i = 0;
  while (i < s.length) {
    if (s.startsWith("{{", i)) {
      let j = i + 2, depth = 0, end = -1;
      for (; j < s.length; j++) {
        if (s[j] === "{") depth++;
        else if (s[j] === "}") { if (depth === 0 && s[j + 1] === "}") { end = j; break; } depth--; }
      }
      if (end < 0) { out += s.slice(i); break; }
      const inner = s.slice(i + 2, end);
      // séparateur : « | » de premier niveau, sinon le premier « / » de premier niveau (hors balises [/cos])
      let sep = -1, d = 0;
      for (let k = 0; k < inner.length && sep < 0; k++) { const c = inner[k]; if (c === "{") d++; else if (c === "}") d--; else if (c === "|" && d === 0) sep = k; }
      if (sep < 0) { d = 0; for (let k = 0; k < inner.length && sep < 0; k++) { const c = inner[k]; if (c === "{") d++; else if (c === "}") d--; else if (c === "/" && d === 0 && inner[k - 1] !== "[") sep = k; } }
      out += sep < 0 ? fractions(inner) : `<span class="fr"><span>${fractions(inner.slice(0, sep))}</span><span>${fractions(inner.slice(sep + 1))}</span></span>`;
      i = end + 2;
    } else { out += s[i++]; }
  }
  return out;
}

// Exposants x^{…} et indices u_{…}, accolades imbriquées acceptées (e^{−x^{2}}).
function supsub(s) {
  let out = "", i = 0;
  while (i < s.length) {
    if ((s[i] === "^" || s[i] === "_") && s[i + 1] === "{") {
      let j = i + 2, d = 0;
      for (; j < s.length; j++) { if (s[j] === "{") d++; else if (s[j] === "}") { if (d === 0) break; d--; } }
      if (j >= s.length) { out += s.slice(i); break; }
      const tag = s[i] === "^" ? "sup" : "sub";
      out += `<${tag}>${supsub(s.slice(i + 2, j))}</${tag}>`; i = j + 1;
    } else out += s[i++];
  }
  return out;
}

export function md(text) {
  let s = fractions(esc(text));
  for (let i = 0; i < 3; i++) {
    s = s.replace(/\[(cos|sin|tan|r|g|b|o|v)\]([\s\S]*?)\[\/\1\]/g, (_, k, inner) => `<span class="${COLORS[k]}">${inner}</span>`);
  }
  // Σ[k=1;n] ou Π[k=1;n] -> symbole avec les bornes au-dessus et en dessous
  s = s.replace(/([ΣΠ])\[([^;\]]+);([^\]]+)\]/g, (_, sym, lo, hi) => `<span class="sum"><span>${hi}</span><span class="sig">${sym}</span><span>${lo}</span></span>`);
  // C[n;k] -> coefficient binomial « k parmi n »
  s = s.replace(/C\[([^;\]]+);([^\]]+)\]/g, (_, n, k) => `<span class="binom">(<span class="fr nb"><span>${n}</span><span>${k}</span></span>)</span>`);
  s = supsub(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  return s.replace(/\n/g, "<br>");
}

// Nettoyage d'un SVG venant d'un fichier importé : pas de script, pas d'événements, pas de liens.
export function cleanSvg(svg) {
  try {
    const doc = new DOMParser().parseFromString(String(svg), "image/svg+xml");
    const root = doc.documentElement;
    if (!root || root.nodeName.toLowerCase() !== "svg") return "";
    root.querySelectorAll("script, foreignObject, iframe, image, use, a, animate, set").forEach((n) => n.remove());
    root.querySelectorAll("*").forEach((n) => {
      for (const a of [...n.attributes]) {
        const v = a.value.toLowerCase();
        if (a.name.startsWith("on") || v.includes("javascript:") || a.name.includes("href")) n.removeAttribute(a.name);
      }
    });
    for (const a of [...root.attributes]) if (a.name.startsWith("on")) root.removeAttribute(a.name);
    return new XMLSerializer().serializeToString(root);
  } catch { return ""; }
}

// Cercle trigonométrique avec les angles remarquables (cos en bleu, sin en orange).
export const ANGLES = [
  { a: 0, l: "0" }, { a: Math.PI / 6, l: "{{π/6}}" }, { a: Math.PI / 4, l: "{{π/4}}" }, { a: Math.PI / 3, l: "{{π/3}}" },
  { a: Math.PI / 2, l: "{{π/2}}" }, { a: 2 * Math.PI / 3, l: "{{2π/3}}" }, { a: 3 * Math.PI / 4, l: "{{3π/4}}" }, { a: 5 * Math.PI / 6, l: "{{5π/6}}" },
  { a: Math.PI, l: "π" }, { a: 7 * Math.PI / 6, l: "{{7π/6}}" }, { a: 5 * Math.PI / 4, l: "{{5π/4}}" }, { a: 4 * Math.PI / 3, l: "{{4π/3}}" },
  { a: 3 * Math.PI / 2, l: "{{3π/2}}" }, { a: 5 * Math.PI / 3, l: "{{5π/3}}" }, { a: 7 * Math.PI / 4, l: "{{7π/4}}" }, { a: 11 * Math.PI / 6, l: "{{11π/6}}" },
];

export function circleSvg({ highlight = null, clickable = false, showLabels = true, size = 300 } = {}) {
  const c = size / 2, R = size * 0.36;
  let s = `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cercle trigonométrique">`;
  s += `<line x1="8" y1="${c}" x2="${size - 8}" y2="${c}" stroke="#fff" stroke-width="1"/>`;
  s += `<line x1="${c}" y1="8" x2="${c}" y2="${size - 8}" stroke="#fff" stroke-width="1"/>`;
  s += `<circle cx="${c}" cy="${c}" r="${R}" fill="none" stroke="#fff" stroke-width="1.5"/>`;
  s += `<text x="${size - 30}" y="${c + 18}" fill="#4ea4ff" font-size="12">cos</text><text x="${c + 6}" y="16" fill="#ffa53a" font-size="12">sin</text>`;
  ANGLES.forEach((p, i) => {
    const x = c + R * Math.cos(p.a), y = c - R * Math.sin(p.a);
    if (highlight === i) {
      s += `<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="#fff" stroke-width="1.5"/>`;
      s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${c}" stroke="#ffa53a" stroke-width="2" stroke-dasharray="4 3"/>`;
      s += `<line x1="${x}" y1="${y}" x2="${c}" y2="${y}" stroke="#4ea4ff" stroke-width="2" stroke-dasharray="4 3"/>`;
    }
    const r = clickable ? 9 : 4;
    s += `<circle class="${clickable ? "circle-pt" : ""}" data-i="${i}" cx="${x}" cy="${y}" r="${r}" fill="${highlight === i ? "#fff" : "#000"}" stroke="#fff" stroke-width="1.5"/>`;
    if (showLabels) {
      const lx = c + (R + 22) * Math.cos(p.a), ly = c - (R + 22) * Math.sin(p.a);
      const txt = p.l.replace(/\{\{(.+?)\/(.+?)\}\}/, "$1/$2");
      s += `<text x="${lx}" y="${ly + 4}" fill="#fff" font-size="11" text-anchor="middle">${txt}</text>`;
    }
  });
  return s + "</svg>";
}

const FIGURES = { cercle: () => circleSvg() };

// Rendu d'une liste de blocs de cours.
export function blocks(list = []) {
  return list.map(block).join("");
}

function block(b) {
  if (typeof b === "string") return `<p class="blk">${md(b)}</p>`;
  switch (b.t) {
    case "titre": return `<h3>${md(b.x)}</h3>`;
    case "intro": return `<div class="blk intro">${md(b.x)}</div>`;
    case "def": return `<div class="blk def"><b>Définition.</b> ${md(b.x)}</div>`;
    case "expl": return `<div class="blk expl">${md(b.x)}</div>`;
    case "texte": return `<p class="blk">${md(b.x)}</p>`;
    // Formules et cases : présentées en tableau, une égalité par ligne, sans retour à la ligne (demande du 9/12).
    case "formule": return `<div class="tabwrap"><table class="tab"><tbody><tr><td>${md(b.x)}</td></tr></tbody></table></div>`;
    case "cases": return `<div class="tabwrap"><table class="tab"><tbody>${(b.items || []).map((x) => `<tr><td>${md(x)}</td></tr>`).join("")}</tbody></table></div>`;
    case "code": return `<pre class="code"><code>${esc(b.x)}</code></pre>`;
    case "liste": return `<ul class="list">${(b.items || []).map((x) => `<li>${md(x)}</li>`).join("")}</ul>`;
    case "figure": {
      const svg = b.ref && FIGURES[b.ref] ? FIGURES[b.ref]() : cleanSvg(b.svg);
      return `<div class="figure">${svg}${b.legende ? `<div class="small">${md(b.legende)}</div>` : ""}</div>`;
    }
    case "legende": return `<div class="legend">${(b.items || []).map((i) => `<span class="${COLORS[i.c] || ""}">${esc(i.x)}</span>`).join("")}</div>`;
    case "corrige": return `<details><summary>Voir le corrigé (après avoir cherché)</summary>${blocks(b.x)}</details>`;
    default: return b.x ? `<p class="blk">${md(b.x)}</p>` : "";
  }
}

// Légende par défaut des couleurs de texte.
export const LEGENDE_TEXTE = [
  { c: "r", x: "définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" },
];

// Lien « Demander à Claude » avec le contexte pré-rempli.
export function askClaudeUrl(ctx) {
  const q = `J'utilise mon application de révision. Je n'ai pas compris ce point :\n` +
    `- Module : ${ctx.module}\n- Matière : ${ctx.matiere}\n- Chapitre : ${ctx.chapitre}\n` +
    (ctx.notion ? `- Notion : ${ctx.notion}\n` : "") +
    (ctx.carte ? `- Contenu de la carte : ${ctx.carte}\n` : "") +
    `\nExplique-le-moi simplement, étape par étape, avec un exemple. Ma question : `;
  return "https://claude.ai/new?q=" + encodeURIComponent(q);
}

// Texte brut d'une liste de blocs (pour le lien Claude et la recherche).
export function plain(list = []) {
  return list.map((b) => (typeof b === "string" ? b : b.x && typeof b.x === "string" ? b.x : (b.items || []).map((i) => (typeof i === "string" ? i : i.x)).join(" ; ")))
    .join(" ").replace(/\{\{(.+?)[|/](.+?)\}\}/g, "($1)/($2)").replace(/\[\/?(cos|sin|tan|r|g|b|o|v)\]/g, "").replace(/\*\*/g, "").slice(0, 900);
}
