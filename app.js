// Point d'entrée : connexion, accueil, tableau de bord, réglages et navigation.
import * as S from "./store.js";
import * as P from "./progress.js";
import * as PL from "./planning.js";
import * as CT from "./content.js";
import { APP_NAME } from "./config.js";
import { esc } from "./render.js";
import { top, mount, go, toast, modal, tag, readFile, $app } from "./ui.js";
import * as V from "./views-cours.js";
import { viewSemaine } from "./semaine.js";

S.setErrorHandler((m) => toast(m, 4000));

// ================= CONNEXION =================
function viewLogin(mode = S.authLinkType ? "setpwd" : "login") {
  const cloud = S.isCloudConfigured();
  let form = "";
  if (!cloud) {
    form = `<div class="box"><b>Mode essai</b><p class="small">Le service en ligne n'est pas encore branché. Tu peux tout tester : tes données restent sur cet appareil.</p><button class="btn full" data-demo>Commencer</button></div>`;
  } else if (mode === "setpwd") {
    form = `<div class="box"><b>${S.authLinkType === "invite" ? "Bienvenue ! Choisis ton mot de passe" : "Nouveau mot de passe"}</b>
      <label>Mot de passe (8 caractères minimum)</label><input type="password" data-p1 autocomplete="new-password">
      <label>Confirme le mot de passe</label><input type="password" data-p2 autocomplete="new-password">
      <div class="err" data-err></div><button class="btn full" data-setpwd>Valider</button></div>`;
  } else if (mode === "forgot") {
    form = `<div class="box"><b>Mot de passe oublié</b><label>Adresse e-mail</label><input type="email" data-email autocomplete="email">
      <div class="err" data-err></div><button class="btn full" data-forgot>Recevoir un lien</button><div class="btns"><button class="btn line sm" data-login>Retour</button></div></div>`;
  } else {
    form = `<div class="box"><label>Adresse e-mail</label><input type="email" data-email autocomplete="email">
      <label>Mot de passe</label><input type="password" data-pwd autocomplete="current-password">
      <div class="err" data-err></div><button class="btn full" data-signin>Se connecter</button>
      <div class="btns"><button class="btn line sm" data-forgotlink>Mot de passe oublié</button></div>
      <p class="small">Les comptes sont créés sur invitation. Pour obtenir un accès, demande à l'administrateur de l'application.</p></div>`;
  }
  const el = mount(`<div style="padding-top:12vh"><h1 style="font-size:30px;margin:0 0 4px">${esc(APP_NAME)}</h1><p style="margin:0 0 24px">Cours, révisions et tableau de bord.</p>${form}</div>`);
  document.getElementById("nav").innerHTML = "";
  const err = (m) => { const e = el.querySelector("[data-err]"); if (e) e.textContent = m; };
  el.querySelector("[data-demo]")?.addEventListener("click", () => { S.startDemo(); go("home"); render(); });
  el.querySelector("[data-forgotlink]")?.addEventListener("click", () => viewLogin("forgot"));
  el.querySelector("[data-login]")?.addEventListener("click", () => viewLogin("login"));
  el.querySelector("[data-signin]")?.addEventListener("click", async () => {
    try { await S.signIn(el.querySelector("[data-email]").value.trim(), el.querySelector("[data-pwd]").value); go("home"); render(); }
    catch (e) { err(e.message); }
  });
  el.querySelector("[data-pwd]")?.addEventListener("keydown", (e) => { if (e.key === "Enter") el.querySelector("[data-signin]").click(); });
  el.querySelector("[data-forgot]")?.addEventListener("click", async () => {
    try { await S.resetPassword(el.querySelector("[data-email]").value.trim()); err(""); toast("Si ce compte existe, un e-mail vient d'être envoyé."); viewLogin("login"); }
    catch (e) { err(e.message); }
  });
  el.querySelector("[data-setpwd]")?.addEventListener("click", async () => {
    const a = el.querySelector("[data-p1]").value, b = el.querySelector("[data-p2]").value;
    if (a.length < 8) return err("8 caractères minimum.");
    if (a !== b) return err("Les deux mots de passe sont différents.");
    try { await S.setPassword(a); go("home"); render(); } catch (e) { err(e.message); }
  });
}

// ================= ACCUEIL =================
const SQ = (couleur, d) => `<span class="ico" style="background:${couleur}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg></span>`;
const IC = {
  cours: '<path d="M4 5h6a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h7z"/>',
  ds: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>',
  rendu: '<path d="M5 12l5 5 9-10"/>',
  rev: '<path d="M20 11a8 8 0 1 0-2.3 5.6"/><path d="M20 4v7h-7"/>',
  junia: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  cpge: '<path d="M5 19L19 5"/><path d="M7 7h4M5 9v4M15 17h4M17 15v4"/>',
  sem: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  cible: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>'
};
const joursTxt = (iso) => { const j = P.daysUntil(iso); return j <= 0 ? "aujourd'hui" : j === 1 ? "demain" : `dans ${j} j`; };
function viewHome() {
  const c = PL.nextCourse(), ds = PL.upcomingDS()[0], r = PL.nextRendu();
  const due = P.dueReviews().length;
  const jDS = ds ? P.daysUntil(ds.start) : null;
  const aucun = !(PL.events().length || ds || r);
  const hero = aucun
    ? `<div class="box click" data-go="dash"><div class="row">${SQ("var(--bleu)", IC.sem)}<div class="grow"><b>Importe ton planning</b><div class="small">Fichier .ics de Mauria : prochain cours, DS et travaux à rendre apparaissent ici.</div></div><span class="chev">›</span></div></div>`
    : `<div class="box click hero" data-go="dash"><div class="small">Prochain cours</div><div class="heroT">${c ? esc(c.titre) : "Aucun cours à venir"}</div>${c ? `<div class="small">${P.daysUntil(c.start) === 0 ? "Aujourd'hui" : PL.fmtDay(c.start)} · ${PL.fmtTime(c.start)}${c.lieu ? " · " + esc(c.lieu) : ""}</div>` : ""}</div>`;
  const stats = `<div class="grid2" style="margin-bottom:12px">
    <div class="box click stat" data-go="dash" style="margin:0"><div class="statN" style="color:${jDS !== null && jDS <= 7 ? "var(--rouge)" : "var(--orange)"}">${ds ? (jDS <= 0 ? "Auj." : jDS + " j") : "–"}</div><div class="small">${ds ? "Prochain DS" : "Aucun DS"}</div></div>
    <div class="box click stat" data-go="rev" style="margin:0"><div class="statN" style="color:var(--vert)">${due}</div><div class="small">Révision${due > 1 ? "s" : ""} du jour</div></div></div>`;
  const rendu = r ? `<div class="label">À rendre</div><div class="box grp click" data-go="dash"><div class="row">${SQ("var(--orange)", IC.rendu)}<div class="grow"><div style="font-weight:600">${esc(r.titre)}</div><div class="small">${PL.fmtDay(r.date)} · ${joursTxt(r.date)}</div></div><span class="chev">›</span></div></div>` : "";
  const dsLigne = ds ? `<div class="label">Prochain DS</div><div class="box grp click" data-go="dash"><div class="row">${SQ("var(--rouge)", IC.ds)}<div class="grow"><div style="font-weight:600">${esc(ds.titre)}</div><div class="small">${PL.fmtDay(ds.start)} · ${joursTxt(ds.start)}</div></div><span class="chev">›</span></div></div>` : "";
  mount(top(APP_NAME, { backBtn: false, right: `<button class="back" data-go="reglages" aria-label="Réglages">⚙</button>` }) +
    hero + stats + dsLigne + rendu +
    `<div class="label">Modules</div><div class="box grp">
      <div class="row lig click" data-go="junia">${SQ("var(--bleu)", IC.junia)}<div class="grow"><div style="font-weight:600">Junia</div><div class="small">Mes cours · Anglais TOEIC</div></div><span class="chev">›</span></div>
      <div class="row lig click" data-go="cpge">${SQ("var(--violet)", IC.cpge)}<div class="grow"><div style="font-weight:600">CPGE</div><div class="small">MPSI · PTSI</div></div><span class="chev">›</span></div>
      <div class="row lig click" data-go="semaine">${SQ("var(--ciel)", IC.sem)}<div class="grow"><div style="font-weight:600">Emploi du temps</div><div class="small">Vue de la semaine</div></div><span class="chev">›</span></div>
    </div>`);
}

// ================= TABLEAU DE BORD COMPLET =================
function viewDash() {
  const now = new Date();
  const evs = PL.events();
  const sameDay = (iso, d) => P.isoDay(iso) === P.isoDay(d);
  let jour = now, labelJour = "Aujourd'hui";
  let todays = evs.filter((e) => sameDay(e.start, now));
  if (!todays.some((e) => e.end > now.toISOString())) { jour = new Date(now); jour.setDate(now.getDate() + 1); labelJour = "Demain"; todays = evs.filter((e) => sameDay(e.start, jour)); }
  const next = PL.nextCourse();
  const evRow = (e) => `<div class="box ${e.type === "ds" ? "warn" : next && e.uid === next.uid ? "acc" : ""}" style="padding:10px 14px"><div class="row"><b class="heure ${e.type === "ds" ? "r" : ""}">${PL.fmtTime(e.start)}</b><div class="grow"><div style="font-weight:600">${esc(e.titre)}</div><div class="small">${esc(e.lieu)}${e.end ? ` · jusqu'à ${PL.fmtTime(e.end)}` : ""}</div></div>${e.type === "ds" ? tag("DS", "rouge") : ""}</div></div>`;
  const dsList = PL.upcomingDS();
  const chName = (id) => CT.getChapter(id)?.titre || "chapitre supprimé";
  const dsHtml = dsList.map((d) => {
    const links = PL.dsLinks(d.uid);
    const j = P.daysUntil(d.start);
    return `<div class="box ${j <= 7 ? "warn" : ""}"><div class="row">${SQ(j <= 7 ? "var(--rouge)" : "var(--orange)", IC.ds)}<div class="grow"><b>${esc(d.titre)}</b><div class="small">${PL.fmtDay(d.start)}${d.manuel ? "" : " " + PL.fmtTime(d.start)} · ${j <= 0 ? "aujourd'hui" : `dans ${j} j`}</div></div>${tag("DS", j <= 7 ? "rouge" : "orange")}</div>
      <div class="small" style="margin-top:6px">À réviser : ${links.length ? links.map((id) => `<a href="#/chap/${encodeURIComponent(id)}">${esc(chName(id))}</a>`).join(", ") : "aucun chapitre choisi"}</div>
      <div class="btns"><button class="btn line sm" data-link="${esc(d.uid)}">Choisir les chapitres</button>${d.manuel ? `<button class="btn line sm" data-delds="${esc(d.uid)}">Supprimer</button>` : ""}</div></div>`;
  }).join("") || `<p class="small">Aucun DS à venir.</p>`;
  const rendus = PL.rendus().filter((r) => !r.fait);
  const rHtml = rendus.map((r) => `<div class="box"><div class="row">${SQ("var(--orange)", IC.rendu)}<div class="grow"><b>${esc(r.titre)}</b><div class="small">${esc(r.matiere || "")} · pour le ${PL.fmtDay(r.date)}</div></div><button class="btn sm" data-fait="${esc(r.id)}">Fait ✓</button></div></div>`).join("") || `<p class="small">Rien à rendre.</p>`;
  const objectifs = Object.entries(S.list("progress")).filter(([, p]) => p.objectif).map(([id, p]) => ({ ch: CT.getChapter(id), ...p.objectif })).filter((o) => o.ch).sort((a, b) => a.date.localeCompare(b.date));
  const oHtml = objectifs.map((o) => { const pct = P.chapterPct(o.ch); const late = P.daysUntil(o.date) < 0 && pct < 100; return `<div class="box click ${late ? "warn" : ""}" data-go="chap/${encodeURIComponent(o.ch.id)}"><div class="row">${SQ("var(--violet)", IC.cible)}<div class="grow"><b>${esc(o.ch.titre)}</b><div class="small">${esc(o.ch.fil || "")} · acquis d'ici le ${PL.fmtDay(o.date)}</div></div><b>${pct} %</b></div></div>`; }).join("") || `<p class="small">Aucun objectif. Fixe-en un depuis un chapitre CPGE.</p>`;
  const meta = PL.planningMeta();
  const due = P.dueReviews().length;
  const el = mount(top("Tableau de bord") +
    `<div class="label">${labelJour} ${evs.length ? "" : ""}</div>` + (todays.length ? todays.map(evRow).join("") : `<p class="small">${evs.length ? "Pas de cours." : "Aucun planning importé."}</p>`) +
    `<div class="box grp click" data-go="semaine" style="margin-top:12px"><div class="row">${SQ("var(--ciel)", IC.sem)}<div class="grow"><b>Emploi du temps de la semaine</b><div class="small">Vue planning, semaine par semaine</div></div><span class="chev">›</span></div></div>` +
    `<h2>DS et examens</h2>${dsHtml}<div class="btns"><button class="btn line sm" data-addds>+ Ajouter un DS</button></div>` +
    `<h2>Travaux à rendre</h2>${rHtml}<div class="btns"><button class="btn line sm" data-addr>+ Ajouter un travail à rendre</button></div>` +
    `<h2>Révisions du jour</h2><div class="box grp click" data-go="rev"><div class="row">${SQ("var(--vert)", IC.rev)}<div class="grow"><b>${due}</b> notion${due > 1 ? "s" : ""} à revoir</div><span class="chev">›</span></div></div>` +
    `<h2>Objectifs CPGE</h2>${oHtml}` +
    `<hr><div class="small">${meta ? `Planning importé le ${PL.fmtDay(meta.date)} (${meta.n} créneaux).` : "Planning : pas encore importé."}</div><div class="btns"><button class="btn line" data-ics>Importer le planning Mauria (.ics)</button></div>`);
  el.querySelector("[data-ics]").onclick = importIcs;
  el.querySelector("[data-addr]").onclick = addRendu;
  el.querySelector("[data-addds]").onclick = addDS;
  el.querySelectorAll("[data-fait]").forEach((b) => (b.onclick = () => { const r = S.get("rendu", b.dataset.fait); S.set("rendu", b.dataset.fait, { ...r, fait: true }); viewDash(); toast("Bravo !"); }));
  el.querySelectorAll("[data-delds]").forEach((b) => (b.onclick = () => { S.del("ds", b.dataset.delds); viewDash(); }));
  el.querySelectorAll("[data-link]").forEach((b) => (b.onclick = () => linkModal(b.dataset.link)));
}

async function importIcs() {
  const f = await readFile(".ics,text/calendar");
  if (!f) return;
  try { const n = PL.importICS(f.text); toast(`${n} créneaux importés`); render(); }
  catch (e) { toast(e.message, 5000); }
}

function addRendu() {
  const m = modal(`<h3>Travail à rendre</h3><label>Quoi ?</label><input type="text" data-t placeholder="Ex. : compte rendu de TP"><label>Matière</label><input type="text" data-m><label>Pour le</label><input type="date" data-d><div class="btns"><button class="btn" data-ok>Ajouter</button><button class="btn line" data-close>Annuler</button></div>`);
  m.querySelector("[data-ok]").onclick = () => {
    const titre = m.querySelector("[data-t]").value.trim(), date = m.querySelector("[data-d]").value;
    if (!titre || !date) return toast("Indique le travail et la date.");
    S.set("rendu", "r" + Date.now(), { titre, matiere: m.querySelector("[data-m]").value.trim(), date, fait: false });
    m.close(); render();
  };
}

function addDS() {
  const m = modal(`<h3>Ajouter un DS</h3><p class="small">Pour un DS absent du planning Mauria.</p><label>Intitulé</label><input type="text" data-t placeholder="Ex. : DS Maths 3"><label>Date</label><input type="date" data-d><div class="btns"><button class="btn" data-ok>Ajouter</button><button class="btn line" data-close>Annuler</button></div>`);
  m.querySelector("[data-ok]").onclick = () => {
    const titre = m.querySelector("[data-t]").value.trim(), date = m.querySelector("[data-d]").value;
    if (!titre || !date) return toast("Indique l'intitulé et la date.");
    const start = new Date(date + "T08:00:00").toISOString();
    S.set("ds", "d" + Date.now(), { titre, start, end: new Date(date + "T23:59:00").toISOString() });
    m.close(); render();
  };
}

function linkModal(uid) {
  const chs = CT.juniaChapters();
  const cur = new Set(PL.dsLinks(uid));
  const m = modal(`<h3>Chapitres à réviser pour ce DS</h3>${chs.length ? chs.map((c) => `<label style="display:flex;gap:10px;align-items:center;padding:6px 0"><input type="checkbox" value="${esc(c.id)}" ${cur.has(c.id) ? "checked" : ""}> ${esc(c.matiere || "")} · ${esc(c.titre)}</label>`).join("") : `<p class="small">Aucun chapitre Junia importé pour l'instant.</p>`}<div class="btns"><button class="btn" data-ok>Enregistrer</button><button class="btn line" data-close>Annuler</button></div>`);
  m.querySelector("[data-ok]").onclick = () => { PL.setDsLinks(uid, [...m.querySelectorAll("input:checked")].map((i) => i.value)); m.close(); render(); };
}

// ================= RÉGLAGES =================
let installEvt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; });

async function viewReglages() {
  const u = S.getUser();
  const mine = Object.values(S.myChapters());
  const el = mount(top("Réglages") +
    `<div class="box"><b>Compte</b><div class="small">${S.getMode() === "demo" ? "Mode essai : données enregistrées sur cet appareil uniquement." : `Connecté : ${esc(u.email)} · synchronisé sur tous tes appareils.`}</div><div class="btns"><button class="btn line sm" data-out>${S.getMode() === "demo" ? "Quitter le mode essai" : "Se déconnecter"}</button></div></div>` +
    `<div class="box"><b>Apparence</b><div class="small">Propre à cet appareil.</div>${choixHtml(lireApparence())}</div>` +
    `<div class="box"><b>Installer l'application</b>${installEvt ? `<div class="btns"><button class="btn sm" data-install>Installer</button></div>` : ""}<ul class="list small"><li>iPhone / iPad : dans Safari, bouton Partager puis « Sur l'écran d'accueil ».</li><li>Android : dans Chrome, menu ⋮ puis « Installer l'application ».</li><li>Windows : dans Edge ou Chrome, icône « Installer » à droite de la barre d'adresse.</li></ul></div>` +
    `<div class="box"><b>Planning Mauria</b><div class="small">${PL.planningMeta() ? `Importé le ${PL.fmtDay(PL.planningMeta().date)}.` : "Pas encore importé."} Dans Mauria : « Exporter le planning » (.ics), puis importe le fichier ici.</div><div class="btns"><button class="btn line sm" data-ics>Importer un fichier .ics</button></div></div>` +
    `<div class="box"><b>Mes chapitres Junia (privés)</b><div class="small">Fichiers .json préparés par Claude selon ta charte. Ils ne sont visibles que par toi.</div>
      ${mine.map((c) => `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--sep)"><div class="grow">${esc(c.matiere || "")} · ${esc(c.titre)}</div><button class="btn line sm" data-delch="${esc(c.id)}">Supprimer</button></div>`).join("")}
      <div class="btns"><button class="btn line sm" data-import>Importer un chapitre (.json)</button></div></div>` +
    `<div class="box"><b>Mes signalements d'erreurs</b><div data-reports class="small">Chargement…</div></div>`);
  brancherChoix(el, () => toast("Affichage modifié"));
  el.querySelector("[data-out]").onclick = async () => { await S.signOut(); go("login"); render(); };
  el.querySelector("[data-install]")?.addEventListener("click", async () => { installEvt.prompt(); installEvt = null; });
  el.querySelector("[data-ics]").onclick = importIcs;
  el.querySelector("[data-import]").onclick = importChapter;
  el.querySelectorAll("[data-delch]").forEach((b) => (b.onclick = () => {
    const m = modal(`<h3>Supprimer ce chapitre ?</h3><p class="small">Il disparaît de l'application. Ta progression est gardée : si tu le réimportes, tu la retrouves.</p><div class="btns"><button class="btn" data-yes>Supprimer</button><button class="btn line" data-close>Annuler</button></div>`);
    m.querySelector("[data-yes]").onclick = async () => { m.close(); try { await S.deleteChapter(b.dataset.delch); viewReglages(); } catch (e) { toast(e.message); } };
  }));
  try {
    const reps = await S.listReports();
    el.querySelector("[data-reports]").innerHTML = reps.length ? reps.map((r) => `<div style="padding:6px 0;border-bottom:1px solid var(--sep)"><b>${esc(CT.getChapter(r.chapter_id)?.titre || r.chapter_id)}</b> · ${esc(r.card || "")}<br>${esc(r.message)}<br><span>${new Date(r.created_at).toLocaleDateString("fr-FR")}</span></div>`).join("") : "Aucun signalement.";
  } catch (e) { el.querySelector("[data-reports]").textContent = "Impossible de charger : " + e.message; }
}

async function importChapter() {
  const f = await readFile(".json,application/json");
  if (!f) return;
  let ch;
  try { ch = JSON.parse(f.text); } catch { return toast("Ce fichier n'est pas un chapitre valide (JSON illisible).", 5000); }
  const list = Array.isArray(ch) ? ch : [ch];
  for (const c of list) {
    const errs = CT.validateChapter(c);
    if (errs.length) return modal(`<h3>Import impossible</h3><ul class="list">${errs.map((e) => `<li>${esc(e)}</li>`).join("")}</ul><div class="btns"><button class="btn" data-close>OK</button></div>`);
  }
  try { for (const c of list) await S.saveChapter(c); toast(`${list.length} chapitre${list.length > 1 ? "s" : ""} importé${list.length > 1 ? "s" : ""}`); render(); }
  catch (e) { toast("Enregistrement impossible : " + e.message, 5000); }
}

// ================= APPARENCE (choisie sur chaque appareil) =================
const CLE_APPARENCE = "mes-etudes-apparence";
const verrePossible = () => !!(window.CSS && (CSS.supports("backdrop-filter", "blur(2px)") || CSS.supports("-webkit-backdrop-filter", "blur(2px)")));
function lireApparence() { try { return localStorage.getItem(CLE_APPARENCE); } catch { return "sombre"; } }
function appliquerApparence(m = lireApparence()) {
  document.documentElement.dataset.mode = m === "verre" && verrePossible() ? "verre" : "sombre";
}
function choisirApparence(m) { try { localStorage.setItem(CLE_APPARENCE, m); } catch {} appliquerApparence(m); }
appliquerApparence();

const MINI = (verre) => `<div class="mini ${verre ? "verre" : ""}"><b>Aujourd'hui</b><span><i style="background:#0A84FF"></i>Prochain cours</span><span><i style="background:#FF453A"></i>DS dans 5 jours</span><span><i style="background:#30D158"></i>Révisions du jour</span><span><i style="background:#BF5AF2"></i>CPGE</span></div>`;
function choixHtml(actuel) {
  return `<div class="choix">
    <button data-mode="sombre" class="${actuel !== "verre" ? "on" : ""}" aria-label="Apple sombre">${MINI(false)}<span class="radio">Apple sombre</span><span class="small">Net et léger</span></button>
    <button data-mode="verre" class="${actuel === "verre" ? "on" : ""}" aria-label="Verre dépoli">${MINI(true)}<span class="radio">Verre dépoli</span><span class="small">Reflets de couleur</span></button>
  </div>${verrePossible() ? "" : `<p class="small">Cet appareil ne peut pas afficher l'effet de verre : l'affichage Apple sombre sera utilisé.</p>`}`;
}
function brancherChoix(el, auChoix, enregistrer = true) {
  el.querySelectorAll(".choix button").forEach((b) => (b.onclick = () => {
    el.querySelectorAll(".choix button").forEach((x) => x.classList.toggle("on", x === b));
    if (enregistrer) choisirApparence(b.dataset.mode); else appliquerApparence(b.dataset.mode);
    if (auChoix) auChoix(b.dataset.mode);
  }));
}
// Première connexion sur cet appareil : on demande l'affichage voulu.
function viewChoixApparence() {
  document.getElementById("nav").innerHTML = "";
  let choix = "sombre"; appliquerApparence(choix);
  const el = mount(`<div style="padding-top:8vh;text-align:center"><h1 style="font-size:30px;margin:0;letter-spacing:-.02em">Choisis ton affichage</h1><p class="small" style="margin-top:8px">Pour cet appareil. Tu pourras changer à tout moment dans Réglages → Apparence.</p></div>` +
    choixHtml(choix) + `<button class="btn full" data-ok>Continuer</button>`);
  brancherChoix(el, (m) => (choix = m), false);
  el.querySelector("[data-ok]").onclick = () => { choisirApparence(choix); render(); };
}

// ================= NAVIGATION =================
const ICON = (d) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const NAV = [
  ["home", ICON('<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>'), "Accueil"],
  ["junia", ICON('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'), "Junia"],
  ["cpge", ICON('<path d="M18 4H6l7 8-7 8h12"/>'), "CPGE"],
  ["rev", ICON('<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>'), "Révisions"],
  ["prog", ICON('<path d="M5 20v-8M12 20V5M19 20v-9"/>'), "Progrès"],
];
const ROUTES = {
  home: viewHome, dash: viewDash, semaine: viewSemaine, reglages: viewReglages, login: () => go("home"),
  junia: V.viewJunia, chap: V.viewChapter, play: V.viewPlay, print: V.viewPrint,
  cpge: (fil) => (fil ? V.viewCpgeFil(fil) : V.viewCpge()), lib: V.viewLib, passage: V.viewPassage, todo: V.viewTodo,
  toeic: V.viewToeic, "toeic-niveau": V.viewToeicNiveau, rev: V.viewRev, prog: V.viewProg,
};
const SECTION = { home: "home", dash: "home", semaine: "home", reglages: "home", junia: "junia", toeic: "junia", "toeic-niveau": "junia", cpge: "cpge", lib: "cpge", passage: "cpge", todo: "cpge", rev: "rev", prog: "prog" };

function render() {
  if (!S.getUser()) return viewLogin();
  if (!lireApparence()) return viewChoixApparence();
  const [name = "home", ...args] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  const fn = ROUTES[name] || viewHome;
  let section = SECTION[name];
  if (!section && ["chap", "play", "print"].includes(name)) { const ch = CT.getChapter(args[0]); section = ch?.module === "cpge" ? "cpge" : ch ? "junia" : "home"; }
  document.getElementById("nav").innerHTML = `<div>${NAV.map(([k, i, l]) => `<button data-nav="${k}" class="${section === k ? "on" : ""}"><span class="i">${i}</span>${l}</button>`).join("")}</div>`;
  document.querySelectorAll("[data-nav]").forEach((b) => (b.onclick = () => go(b.dataset.nav)));
  try { fn(...args); } catch (e) { console.error(e); mount(top("Oups") + `<p>Une erreur est survenue : ${esc(e.message)}</p><button class="btn" data-go="home">Accueil</button>`); }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);

(async () => {
  $app().innerHTML = `<p style="padding-top:30vh;text-align:center">Chargement…</p>`;
  try { await S.init(); } catch (e) { console.error(e); toast("Connexion au service en ligne impossible."); }
  render();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("./sw.js").catch(() => {});
})();
