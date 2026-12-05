// Progression, statut des notions et répétition espacée (J+1, J+3, J+7, J+21 ; retour à J+1 en cas d'erreur).
import * as S from "./store.js";

export const INTERVALS = [1, 3, 7, 21];
export const today = () => isoDay(new Date());
export function isoDay(d) { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; }
export function addDays(n, from = new Date()) { const d = new Date(from); d.setDate(d.getDate() + n); return isoDay(d); }
export function daysUntil(dateLike) { const a = new Date(isoDay(new Date())); const b = new Date(isoDay(dateLike)); return Math.round((b - a) / 86400000); }

export const chapProg = (chId) => S.get("progress", chId, { notions: {} });
function saveProg(chId, p) { S.set("progress", chId, p); }

export const STATUTS = {
  a_decouvrir: { l: "À découvrir", c: "" },
  en_cours: { l: "En cours", c: "orange" },
  a_revoir: { l: "À revoir", c: "rouge" },
  acquise: { l: "Acquise", c: "vert" },
};

export function notionStatus(chId, nId) {
  const n = chapProg(chId).notions[nId];
  if (!n) return "a_decouvrir";
  const r = S.get("review", `${chId}::${nId}`);
  if (r && r.aRevoir) return "a_revoir";
  if (n.acquise) return "acquise";
  return "en_cours";
}

// Une notion vient d'être étudiée (mini-test terminé) : elle entre dans les révisions.
export function notionDone(chId, nId, pct) {
  const p = chapProg(chId);
  const n = p.notions[nId] || {};
  n.vu = true; n.mini = Math.max(n.mini || 0, pct); n.date = today();
  p.notions[nId] = n; saveProg(chId, p);
  const key = `${chId}::${nId}`;
  if (!S.get("review", key)) S.set("review", key, { box: 0, due: addDays(INTERVALS[0]), aRevoir: pct < 50 });
}

// Test final : 70 % ou plus = toutes les notions du chapitre deviennent acquises.
export function finalDone(ch, pct) {
  const p = chapProg(ch.id);
  p.final = { best: Math.max(p.final?.best || 0, pct), last: pct, date: today(), essais: (p.final?.essais || 0) + 1 };
  if (pct >= 70) {
    for (const n of ch.notions) {
      p.notions[n.id] = { ...(p.notions[n.id] || {}), vu: true, acquise: true };
      const key = `${ch.id}::${n.id}`;
      const r = S.get("review", key) || { box: 0 };
      S.set("review", key, { box: Math.max(r.box, 1), due: r.due && !r.aRevoir ? r.due : addDays(INTERVALS[1]), aRevoir: false });
    }
  }
  saveProg(ch.id, p);
}

export function chapterPct(ch) {
  if (!ch.notions?.length) return 0;
  const ok = ch.notions.filter((n) => notionStatus(ch.id, n.id) === "acquise").length;
  return Math.round((100 * ok) / ch.notions.length);
}
export function chapterStarted(ch) { return Object.keys(chapProg(ch.id).notions).length > 0; }

// Révisions dues aujourd'hui (ou en retard).
export function dueReviews() {
  const t = today();
  return Object.entries(S.list("review")).filter(([, r]) => r.due <= t).map(([key, r]) => {
    const [chId, nId] = key.split("::");
    return { key, chId, nId, ...r };
  });
}

export function reviewAnswer(key, knew) {
  const r = S.get("review", key) || { box: 0 };
  const [chId, nId] = key.split("::");
  if (knew) {
    const box = Math.min(r.box + 1, INTERVALS.length - 1);
    S.set("review", key, { box, due: addDays(INTERVALS[box]), aRevoir: false });
  } else {
    S.set("review", key, { box: 0, due: addDays(INTERVALS[0]), aRevoir: true });
    const p = chapProg(chId);
    if (p.notions[nId]) { p.notions[nId].acquise = false; saveProg(chId, p); }
  }
}

// Objectif CPGE : « notion / chapitre acquis d'ici N semaines ».
export function setObjectif(chId, semaines) {
  const p = chapProg(chId);
  p.objectif = semaines ? { date: addDays(7 * semaines), semaines } : null;
  saveProg(chId, p);
}
export const objectif = (chId) => chapProg(chId).objectif || null;

// Dernière étape atteinte dans le lecteur de chapitre.
export function setResume(chId, step) { const p = chapProg(chId); p.resume = step; saveProg(chId, p); }
