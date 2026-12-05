// Petits outils d'interface partagés.
import { esc } from "./render.js";
import * as S from "./store.js";

export const $app = () => document.getElementById("app");
export const go = (path) => { location.hash = "#/" + path; };
export const back = () => (history.length > 1 ? history.back() : go("home"));

export function top(titre, { backBtn = true, right = "" } = {}) {
  const essai = S.getMode() === "demo" ? `<span class="essai">mode essai</span>` : "";
  return `<div class="top">${backBtn ? `<button class="back" data-back aria-label="Retour">←</button>` : ""}<h1>${esc(titre)}</h1>${essai}${right}</div>`;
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
