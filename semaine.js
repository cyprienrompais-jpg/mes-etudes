// Emploi du temps de la semaine, en grille façon planning (jours en colonnes, heures en lignes).
import * as PL from "./planning.js";
import * as P from "./progress.js";
import { esc } from "./render.js";
import { top, mount, go, modal, tag } from "./ui.js";

const H0 = 7, H1 = 20;          // plage horaire affichée
const PX = 44;                  // hauteur d'une heure en pixels
const COULEURS = ["var(--bleu)", "var(--vert)", "var(--violet)", "var(--orange)", "var(--blanc)"];

const court = (t) => t.replace(/^\[[^\]]*\]\s*/, "");
function couleur(titre) {
  const t = court(titre).replace(/\s+S\d$/, "");
  let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return COULEURS[h % COULEURS.length];
}
function lundi(offset) {
  const d = new Date(); d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + 7 * offset);
  return d;
}
const minutes = (iso) => { const d = new Date(iso); return d.getHours() * 60 + d.getMinutes(); };

const CSS = `<style>
.pl-nav{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.pl-nav b{flex:1;text-align:center}
.pl{display:grid;border:1px solid var(--blanc);border-radius:12px;overflow:hidden}
.pl-h{font-size:11px;font-weight:700;text-align:center;padding:6px 0;border-bottom:1px solid var(--blanc);line-height:1.2}
.pl-h.auj{background:var(--blanc);color:var(--noir)}
.pl-col{position:relative;border-left:1px solid var(--blanc)}
.pl-hr{position:relative}
.pl-hr span{position:absolute;right:4px;font-size:10px;transform:translateY(-50%)}
.pl-line{position:absolute;left:0;right:0;border-top:1px dashed var(--blanc);opacity:.35}
.pl-ev{position:absolute;left:2px;right:2px;border:1px solid;border-left-width:4px;border-radius:6px;background:var(--noir);padding:2px 3px;font-size:10.5px;line-height:1.2;overflow:hidden;cursor:pointer}
.pl-ev b{display:block;font-size:11px;overflow-wrap:anywhere;hyphens:auto}
.pl-ev.ds{background:var(--rouge);border-color:var(--rouge)!important;color:var(--noir)}
.pl-now{position:absolute;left:0;right:0;border-top:2px solid var(--rouge);z-index:2}
.pl-leg{display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:12px;font-size:12px}
.pl-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}
</style>`;

export function viewSemaine(offsetArg = "0") {
  const offset = parseInt(offsetArg, 10) || 0;
  const l = lundi(offset);
  const evs = PL.events();
  const jours = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(l); d.setDate(l.getDate() + i);
    const list = evs.filter((e) => P.isoDay(e.start) === P.isoDay(d));
    if (i < 5 || list.length) jours.push({ d, list });     // samedi et dimanche seulement s'il y a cours
  }
  const fin = jours[jours.length - 1].d;
  const titre = `${l.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })} – ${fin.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}`;
  const haut = (H1 - H0) * PX;
  const auj = P.isoDay(new Date());

  let lignes = "";
  for (let h = H0; h <= H1; h++) lignes += `<div class="pl-line" style="top:${(h - H0) * PX}px"></div>`;
  let heures = "";
  for (let h = H0 + 1; h < H1; h++) heures += `<span style="top:${(h - H0) * PX}px">${h}h</span>`;

  const tete = `<div class="pl-h"></div>` + jours.map(({ d }) => `<div class="pl-h ${P.isoDay(d) === auj ? "auj" : ""}">${d.toLocaleDateString("fr-FR", { weekday: "short" })}<br>${d.getDate()}</div>`).join("");
  const cols = jours.map(({ d, list }) => {
    const blocs = list.map((e) => {
      const a = Math.max(minutes(e.start), H0 * 60), b = Math.min(minutes(e.end || e.start), H1 * 60);
      const ds = e.type === "ds";
      const c = couleur(e.titre);
      return `<div class="pl-ev ${ds ? "ds" : ""}" data-ev="${esc(e.uid)}" style="top:${((a - H0 * 60) / 60) * PX}px;height:${Math.max(((b - a) / 60) * PX - 2, 16)}px;border-color:${c}">${ds ? "<b>DS</b>" : ""}<b>${esc(court(e.titre))}</b>${PL.fmtTime(e.start)}</div>`;
    }).join("");
    let now = "";
    if (P.isoDay(d) === auj) { const m = minutes(new Date().toISOString()); if (m > H0 * 60 && m < H1 * 60) now = `<div class="pl-now" style="top:${((m - H0 * 60) / 60) * PX}px"></div>`; }
    return `<div class="pl-col" style="height:${haut}px">${lignes}${blocs}${now}</div>`;
  }).join("");

  const matieres = [...new Set(jours.flatMap((j) => j.list.filter((e) => e.type !== "ds").map((e) => court(e.titre).replace(/\s+S\d$/, ""))))];
  const legende = matieres.map((m) => `<span><i style="background:${couleur(m)}"></i>${esc(m)}</span>`).join("") + (jours.some((j) => j.list.some((e) => e.type === "ds")) ? `<span><i style="background:var(--rouge)"></i>DS / examen</span>` : "");
  const vide = !jours.some((j) => j.list.length);

  const el = mount(CSS + top("Emploi du temps") +
    `<div class="pl-nav"><button class="back" data-sem="${offset - 1}" aria-label="Semaine précédente">‹</button><b>${titre}</b><button class="back" data-sem="${offset + 1}" aria-label="Semaine suivante">›</button></div>` +
    (offset ? `<div class="btns" style="margin:-4px 0 10px"><button class="btn line sm" data-sem="0">Cette semaine</button></div>` : "") +
    (evs.length ? "" : `<p class="small">Aucun planning importé.</p>`) +
    `<div class="pl" style="grid-template-columns:30px repeat(${jours.length},minmax(0,1fr))">${tete}<div class="pl-hr" style="height:${haut}px">${heures}</div>${cols}</div>` +
    (vide && evs.length ? `<p class="small" style="margin-top:10px">Pas de cours cette semaine.</p>` : "") +
    `<div class="pl-leg">${legende}</div>`);

  el.querySelectorAll("[data-sem]").forEach((b) => (b.onclick = () => go(`semaine/${b.dataset.sem}`)));
  el.querySelectorAll("[data-ev]").forEach((b) => (b.onclick = () => {
    const e = evs.find((x) => x.uid === b.dataset.ev); if (!e) return;
    const prof = (/Enseignant:\s*([^,]+)/.exec(e.desc || "") || [])[1];
    modal(`<h3>${esc(court(e.titre))} ${e.type === "ds" ? tag("DS", "rouge") : ""}</h3>
      <p>${PL.fmtDay(e.start)} · ${PL.fmtTime(e.start)} – ${PL.fmtTime(e.end)}</p>
      ${e.lieu ? `<p class="small">Salle : ${esc(e.lieu)}</p>` : ""}${prof && prof !== "Inconnu" ? `<p class="small">Enseignant : ${esc(prof)}</p>` : ""}
      <div class="btns"><button class="btn" data-close>Fermer</button></div>`);
  }));
}
