// Registre des contenus : chapitres intégrés (CPGE, TOEIC) + chapitres privés importés (cours Junia).
import * as S from "./store.js";
import sommes from "./cpge-sommes.js";
import { toeicChapters } from "./toeic.js";
import { annee1, annee2 } from "./cpge-catalog.js";

// Chapitres CPGE rédigés (un fichier c-<id>.js par chapitre). Un fichier qui plante n'empêche pas l'application de démarrer.
const CPGE_FILES = ["i-dicho", "i-python", "i-tris", "m-complexes", "m-derivation", "m-edl", "m-fonctions", "m-geometrie", "m-integration", "m-inegalites", "m-limites", "m-polynomes", "m-matrices-sys", "m-dl", "m-ev", "m-matrices", "m-det", "m-raisonnement", "m-suites", "m-trigo", "p-arqs", "p-cinematique", "p-energie", "p-filtrage", "p-newton", "p-optique", "p-ordre1", "p-oscill", "p-propagation", "s-analyse", "s-asservis", "s-capteurs", "s-convertisseurs", "s-liaisons", "m-denombrement", "m-proba", "m-series", "p-induction", "p-thermo", "c-transfo", "c-solutions", "s-cinematique", "s-statique", "i-complexite", "i-graphes", "s-reponses"];
const cpgeCharges = (await Promise.all(CPGE_FILES.map((f) => import(`./c-${f}.js`).then((m) => m.default).catch((e) => { console.warn("Chapitre CPGE non chargé :", f, e); return null; })))).filter(Boolean);

const BUILTIN = Object.fromEntries([sommes, ...cpgeCharges, ...toeicChapters].map((c) => [c.id, c]));

// Un chapitre CPGE commun à MPSI et PTSI garde une progression séparée par filière :
// son identifiant de progression est « MPSI~cpge-sommes » ou « PTSI~cpge-sommes ».
export function getChapter(id) {
  if (!id) return null;
  if (id.includes("~")) {
    const [fil, base] = id.split("~");
    const b = BUILTIN[base] || S.myChapters()[base];
    return b ? { ...b, id, baseId: base, fil } : null;
  }
  const c = BUILTIN[id] || S.myChapters()[id];
  return c ? { ...c, baseId: id } : null;
}

export const juniaChapters = () => Object.values(S.myChapters()).filter((c) => c.module === "junia");
export const toeicList = () => toeicChapters;

// Catalogue CPGE : entrée du catalogue + contenu s'il existe.
export function cpgeYear1(fil) {
  return annee1.filter((e) => e.f.includes(fil)).map((e) => ({ ...e, pid: `${fil}~${e.id}`, ch: getChapter(`${fil}~${e.id}`) }));
}
export function cpgeYear2(fil, fil2) {
  return (annee2[fil2] || []).map((e) => ({ ...e, pid: `${fil}~${e.id}`, ch: getChapter(`${fil}~${e.id}`) }));
}
export const catalogTitle = (id) => annee1.find((e) => e.id === id)?.t || Object.values(annee2).flat().find((e) => e.id === id)?.t || id;

// Vérifie la forme d'un chapitre importé (fichier .json produit par Claude selon la charte).
export function validateChapter(ch) {
  const errs = [];
  if (!ch || typeof ch !== "object") return ["Le fichier ne contient pas un chapitre."];
  if (!ch.id || !/^[a-z0-9-]{3,80}$/.test(ch.id)) errs.push("Identifiant (id) manquant ou invalide.");
  if (!ch.titre) errs.push("Titre manquant.");
  if (ch.module !== "junia") errs.push("Seuls les chapitres du module Junia peuvent être importés (module: \"junia\").");
  if (!Array.isArray(ch.notions) || !ch.notions.length) errs.push("Aucune notion.");
  for (const n of ch.notions || []) {
    if (!n.id || !n.titre) errs.push("Une notion n'a pas d'id ou de titre.");
    for (const q of [...(n.minitest || [])]) if (!q.id || !q.type) errs.push(`Question invalide dans la notion « ${n.titre} ».`);
  }
  for (const q of ch.testFinal || []) if (!q.id || !q.type) errs.push("Question invalide dans le test final.");
  if (JSON.stringify(ch).length > 2_000_000) errs.push("Fichier trop gros (plus de 2 Mo).");
  return errs;
}
