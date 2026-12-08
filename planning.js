// Planning : import du fichier .ics exporté depuis Mauria, DS, travaux à rendre, lien DS ↔ chapitres.
import * as S from "./store.js";

// Repère les DS, examens, soutenances… (texte mis en minuscules et sans accents avant le test).
const DS_RE = /(^|[^a-z])(ds|devoir surveille|exam|examen|partiel|soutenance|evaluation|controle|interro)([^a-z]|$)/;
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function parseDate(val, params) {
  // 20261207T080000Z (UTC) | 20261207T080000 (heure locale / TZID) | 20261207 (journée)
  const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/.exec(val.trim());
  if (!m) return null;
  const [, y, mo, d, h = "00", mi = "00", s = "00", z] = m;
  if (z) return new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s));
  return new Date(+y, +mo - 1, +d, +h, +mi, +s);
}

const unescapeIcs = (s) => s.replace(/\\n/gi, "\n").replace(/\\,/g, ",").replace(/\\;/g, ";").replace(/\\\\/g, "\\");

export function parseICS(text) {
  const lines = text.replace(/\r\n/g, "\n").replace(/\n[ \t]/g, "").split("\n"); // dépliage des lignes
  const events = [];
  let ev = null;
  for (const line of lines) {
    if (line === "BEGIN:VEVENT") { ev = {}; continue; }
    if (line === "END:VEVENT") {
      if (ev && ev.start) {
        const txt = `${ev.summary || ""} ${ev.categories || ""} ${ev.desc || ""}`;
        events.push({
          uid: ev.uid || `${ev.start.toISOString()}-${ev.summary}`,
          start: ev.start.toISOString(), end: (ev.end || ev.start).toISOString(),
          titre: ev.summary || "(sans titre)", lieu: ev.location || "", desc: (ev.desc || "").slice(0, 400),
          type: DS_RE.test(norm(txt)) ? "ds" : "cours",
        });
      }
      ev = null; continue;
    }
    if (!ev) continue;
    const i = line.indexOf(":"); if (i < 0) continue;
    const [name, ...params] = line.slice(0, i).split(";");
    const val = line.slice(i + 1);
    switch (name.toUpperCase()) {
      case "UID": ev.uid = val; break;
      case "SUMMARY": ev.summary = unescapeIcs(val); break;
      case "LOCATION": ev.location = unescapeIcs(val); break;
      case "DESCRIPTION": ev.desc = unescapeIcs(val); break;
      case "CATEGORIES": ev.categories = unescapeIcs(val); break;
      case "DTSTART": ev.start = parseDate(val, params); break;
      case "DTEND": ev.end = parseDate(val, params); break;
    }
  }
  return events.sort((a, b) => a.start.localeCompare(b.start));
}

export function importICS(text) {
  const evs = parseICS(text);
  if (!evs.length) throw new Error("Aucun cours trouvé dans ce fichier. Vérifie que c'est bien l'export .ics de Mauria.");
  S.set("planning", "events", evs);
  S.set("planning", "meta", { date: new Date().toISOString(), n: evs.length });
  return evs.length;
}

export const events = () => S.get("planning", "events", []);
export const planningMeta = () => S.get("planning", "meta", null);

// DS : ceux du planning + ceux ajoutés à la main.
export function allDS() {
  const fromPlanning = events().filter((e) => e.type === "ds");
  const manual = Object.entries(S.list("ds")).map(([id, d]) => ({ uid: id, manuel: true, type: "ds", ...d }));
  return [...fromPlanning, ...manual].sort((a, b) => a.start.localeCompare(b.start));
}
export function upcomingDS() { const now = new Date().toISOString(); return allDS().filter((d) => (d.end || d.start) >= now); }

export function nextCourse() {
  const now = new Date().toISOString();
  return events().find((e) => e.type === "cours" && e.end > now) || null;
}

export function rendus() {
  return Object.entries(S.list("rendu")).map(([id, r]) => ({ id, ...r })).sort((a, b) => (a.date || "").localeCompare(b.date || ""));
}
export function nextRendu() {
  const t = new Date(); t.setHours(0, 0, 0, 0);
  return rendus().find((r) => !r.fait && new Date(r.date) >= t) || null;
}

export const dsLinks = (uid) => S.get("dslink", uid, []);
export const setDsLinks = (uid, ids) => S.set("dslink", uid, ids);

// Prochain DS qui concerne un chapitre (pour trier les cours Junia par échéance).
export function nextDSForChapter(chId) {
  return upcomingDS().find((d) => dsLinks(d.uid).includes(chId)) || null;
}

export const fmtDay = (iso) => new Date(iso).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
export const fmtTime = (iso) => new Date(iso).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
