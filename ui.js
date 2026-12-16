// Petits outils d'interface partagés.
import { esc } from "./render.js";
import * as S from "./store.js";

export const $app = () => document.getElementById("app");
export const go = (path) => { location.hash = "#/" + path; };
export const back = () => (history.length > 1 ? history.back() : go("home"));

export function top(titre, { backBtn = true, right = "" } = {}) {
  const essai = S.getMode() === "demo" ? `<span class="essai">mode essai</span>` : "";
  return `<div class="top">${backBtn ? `<button class="back" data-back aria-label="Retour">‹</button>` : ""}<h1>${esc(titre)}</h1>${essai}${right}</div>`;
}

export function mount(html) {
  const el = $app();
  el.innerHTML = html;
  el.querySelectorAll("[data-back]").forEach((b) => (b.onclick = back));
  el.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
  return el;
}

export function toast(msg, ms = 2400) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

// Fenêtre par-dessus l'écran. Renvoie l'élément intérieur ; close() pour fermer.
export function modal(html) {
  const m = document.createElement("div");
  m.className = "modal";
  m.innerHTML = `<div role="dialog" aria-modal="true">${html}</div>`;
  m.onclick = (e) => { if (e.target === m) m.remove(); };
  document.body.appendChild(m);
  const inner = m.firstElementChild;
  inner.close = () => m.remove();
  inner.querySelectorAll("[data-close]").forEach((b) => (b.onclick = () => m.remove()));
  return inner;
}

export const tag = (txt, color = "") => `<span class="tag ${color}">${esc(txt)}</span>`;
export const bar = (pct, vert = false) => `<div class="bar ${vert ? "vert" : ""}"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></div>`;

export function readFile(accept) {
  return new Promise((resolve) => {
    const i = document.createElement("input");
    i.type = "file"; i.accept = accept;
    i.onchange = () => {
      const f = i.files[0]; if (!f) return resolve(null);
      const r = new FileReader();
      r.onload = () => resolve({ name: f.name, text: r.result });
      r.readAsText(f);
    };
    i.click();
  });
}

export const SQ = (couleur, d) => `<span class="ico" style="background:${couleur}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg></span>`;
export const IC = {
  cours: '<path d="M4 5h6a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h7z"/>',
  ds: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>',
  rendu: '<path d="M5 12l5 5 9-10"/>',
  rev: '<path d="M20 11a8 8 0 1 0-2.3 5.6"/><path d="M20 4v7h-7"/>',
  junia: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  cpge: '<path d="M5 19L19 5"/><path d="M7 7h4M5 9v4M15 17h4M17 15v4"/>',
  sem: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  livre: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
  barres: '<path d="M6 20V11M12 20V5M18 20v-6"/>',
  langue: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  cible: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>'
};
const PAL = ["var(--bleu)", "var(--vert)", "var(--orange)", "var(--violet)", "var(--ciel)", "var(--rouge)", "var(--jaune)"];
export const couleurDe = (s) => { let h = 0; for (const c of String(s || "")) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PAL[h % PAL.length]; };
export const grp = (html) => `<div class="box grp">${html}</div>`;
