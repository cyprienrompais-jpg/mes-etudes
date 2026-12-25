// Écrans des cours : Junia, chapitre, lecteur de cartes, CPGE, TOEIC, révisions, progression.
import * as S from "./store.js";
import * as P from "./progress.js";
import * as PL from "./planning.js";
import * as CT from "./content.js";
import { ETAPES, SUITE, TEST_PASSAGE, annee1, annee2 } from "./cpge-catalog.js";
import { TOEIC_INFO, niveauTest, niveauEstime } from "./toeic.js";
import { esc, md, blocks, askClaudeUrl, plain, LEGENDE_TEXTE } from "./render.js";
import { runQuiz, renderQuestion, feedbackHtml, shuffle } from "./quiz.js";
import { top, mount, go, toast, modal, tag, bar, SQ, IC, couleurDe, grp } from "./ui.js";

const statutTag = (ch) => (ch.statut === "verifie" ? tag("vérifié", "vert") : tag("à vérifier", "orange"));
const moduleLabel = (ch) => (ch.module === "cpge" ? `CPGE ${ch.fil || ""}`.trim() : ch.module === "toeic" ? "Anglais (TOEIC)" : "Junia");

function chapterRow(ch, extra = "") {
  const pct = P.chapterPct(ch);
  const col = pct === 100 ? "var(--vert)" : ch.module === "cpge" ? "var(--violet)" : ch.module === "toeic" ? "var(--ciel)" : couleurDe(ch.matiere);
  return `<div class="lig click" data-go="chap/${encodeURIComponent(ch.id)}"><div class="row">${SQ(col, pct === 100 ? IC.check : IC.livre)}<div class="grow"><div style="font-weight:600">${esc(ch.titre)}</div><div class="small">${esc(ch.matiere || "")} · ${ch.notions.length} notions · ${pct} % acquis</div></div>${extra}<span class="chev">›</span></div><div style="margin:8px 0 2px 42px">${bar(pct, pct === 100)}</div></div>`;
}
const todoRow = (e, extra = "") => `<div class="lig click" data-go="todo/${encodeURIComponent(e.pid)}"><div class="row">${SQ("var(--carte2)", IC.livre)}<div class="grow"><div style="font-weight:600;color:#EBEBF5">${esc(e.t)}</div>${e.m ? `<div class="small">${esc(e.m)}</div>` : ""}</div>${extra}${tag("à rédiger")}<span class="chev">›</span></div></div>`;

// ================= JUNIA =================
// Écran 1 : la liste des matières. Écran 2 (junia/<matière>) : les chapitres de cette matière.
export function viewJunia(matiere) {
  const chs = CT.juniaChapters().map((c) => CT.getChapter(c.id)).filter(Boolean);
  const dsTag = (ds) => { if (!ds) return ""; const d = P.daysUntil(ds.start); return tag(`DS ${d <= 0 ? "aujourd'hui" : d === 1 ? "demain" : `dans ${d} j`}`, d <= 7 ? "rouge" : "orange"); };
  const parMatiere = {};
  chs.forEach((ch) => (parMatiere[ch.matiere || "Autres"] ||= []).push({ ch, ds: PL.nextDSForChapter(ch.id) }));

  if (matiere) {
    const list = parMatiere[matiere] || [];
    list.sort((a, b) => (a.ds && b.ds ? a.ds.start.localeCompare(b.ds.start) : a.ds ? -1 : b.ds ? 1 : a.ch.titre.localeCompare(b.ch.titre, "fr", { numeric: true })));
    return mount(top(matiere) +
      (list.length ? grp(list.map((x) => chapterRow(x.ch, dsTag(x.ds))).join("")) : `<p class="small">Aucun chapitre dans cette matière.</p>`));
  }

  const matieres = Object.entries(parMatiere).map(([m, list]) => {
    const pct = Math.round(list.reduce((s, x) => s + P.chapterPct(x.ch), 0) / list.length);
    const ds = list.map((x) => x.ds).filter(Boolean).sort((a, b) => a.start.localeCompare(b.start))[0] || null;
    return { m, n: list.length, pct, ds };
  });
  matieres.sort((a, b) => (a.ds && b.ds ? a.ds.start.localeCompare(b.ds.start) : a.ds ? -1 : b.ds ? 1 : a.m.localeCompare(b.m, "fr")));
  const st = S.getSessionStatus();
  const verrou = st === "accepted" ? "" : `<div class="box dashed"><b>${st === "pending" ? "En attente d'accord" : st === "refused" ? "Accès refusé" : "Accès indisponible"}</b><p class="small">${st === "pending" ? "Cette session doit être acceptée par l'administrateur pour afficher les cours Junia. Le TOEIC, le CPGE et les révisions restent disponibles. La page se met à jour dès l'accord." : st === "refused" ? "L'administrateur a refusé cette session : les cours Junia ne sont pas disponibles." : "Reconnecte-toi pour demander l'accès."}</p></div>`;
  mount(top("Junia", { backBtn: false }) + verrou +
    grp(`<div class="lig click" data-go="toeic"><div class="row">${SQ("var(--ciel)", IC.langue)}<div class="grow"><div style="font-weight:600">Anglais · préparation TOEIC</div><div class="small">Objectif ${TOEIC_INFO.objectif} points (B2)</div></div><span class="chev">›</span></div></div>`) +
    (matieres.length ? `<div class="label">Mes matières</div>` : "") +
    (matieres.length ? grp(matieres.map((x) => `<div class="lig click" data-go="junia/${encodeURIComponent(x.m)}"><div class="row">${SQ(couleurDe(x.m), IC.livre)}<div class="grow"><div style="font-weight:600">${esc(x.m)}</div><div class="small">${x.n} chapitre${x.n > 1 ? "s" : ""} · ${x.pct} % acquis</div></div>${dsTag(x.ds)}<span class="chev">›</span></div><div style="margin:8px 0 2px 42px">${bar(x.pct, x.pct === 100)}</div></div>`).join("")) : "") +
    (!chs.length ? `<div class="box dashed"><b>Aucun cours importé pour l'instant.</b><p class="small">Donne ton fichier de cours à Claude : il te rendra un fichier par chapitre (.json), transformé en cartes selon ta charte. Importe-les ici.</p></div>` : "") +
    `<div class="btns"><button class="btn line" data-go="reglages">Importer un chapitre</button></div>`);
}

// ================= APERÇU D'UN CHAPITRE =================
export function viewChapter(pid) {
  const ch = CT.getChapter(pid);
  if (!ch) return mount(top("Chapitre") + `<p>Ce chapitre n'existe pas (ou plus).</p>`);
  const prog = P.chapProg(ch.id);
  const pct = P.chapterPct(ch);
  const started = P.chapterStarted(ch);
  const ds = ch.module === "junia" ? PL.nextDSForChapter(ch.id) : null;
  const obj = P.objectif(ch.id);
  let objHtml = "";
  if (ch.module === "cpge") {
    const late = obj && P.daysUntil(obj.date) < 0 && pct < 100;
    objHtml = `<div class="box ${late ? "warn" : ""}"><div class="row"><div class="grow"><b>Objectif</b><div class="small">${obj ? `Acquis d'ici le ${PL.fmtDay(obj.date)}${pct === 100 ? " · atteint ✓" : late ? " · en retard" : ""}` : "Aucun objectif fixé"}</div></div>
      <select data-obj style="width:auto;margin:0"><option value="">—</option>${[1, 2, 3, 4, 6, 8].map((w) => `<option value="${w}" ${obj?.semaines === w ? "selected" : ""}>${w} sem.</option>`).join("")}</select></div></div>`;
  }
  const colStat = { vert: "var(--vert)", rouge: "var(--rouge)", orange: "var(--orange)", bleu: "var(--bleu)" };
  const notionsHtml = grp(ch.notions.map((n) => {
    const st = P.notionStatus(ch.id, n.id); const s = P.STATUTS[st];
    return `<div class="lig click" data-go="play/${encodeURIComponent(ch.id)}/notion:${n.id}/0"><div class="row">${SQ(colStat[s.c] || "var(--carte2)", s.c === "vert" ? IC.check : IC.livre)}<div class="grow" style="font-weight:600">${esc(n.titre)}</div>${tag(s.l, s.c)}<span class="chev">›</span></div></div>`;
  }).join(""));
  const el = mount(top(ch.titre) +
    `<div class="row" style="flex-wrap:wrap;gap:6px;margin-bottom:10px">${tag(moduleLabel(ch))}${tag(ch.matiere || "")}${statutTag(ch)}${ds ? tag(`DS le ${PL.fmtDay(ds.start)}`, "rouge") : ""}${ch.etape ? tag(`Étape ${ch.etape}`) : ""}</div>` +
    `<div class="box ${pct === 100 ? "ok" : ""}"><div class="row"><div class="grow"><b>${pct} % des notions acquises</b><div class="small">${prog.final ? `Meilleur score au test final : ${prog.final.best} %` : "Test final pas encore passé"}</div></div></div><div style="margin-top:8px">${bar(pct, pct === 100)}</div></div>` +
    objHtml +
    (ch.prerequis?.length ? `<div class="small" style="margin-bottom:10px"><b>Prérequis :</b> ${ch.prerequis.map(esc).join(" ; ")}</div>` : "") +
    `<div class="btns" style="margin-bottom:14px"><button class="btn" data-go="play/${encodeURIComponent(ch.id)}/complet/${started && prog.resume ? prog.resume : 0}">${started ? "Continuer" : "Commencer"}</button>
      <button class="btn line" data-go="play/${encodeURIComponent(ch.id)}/relecture/0">Relecture + test</button>
      <button class="btn line" data-go="play/${encodeURIComponent(ch.id)}/final/0">Test final</button></div>` +
    `<div class="small">« Relecture + test » : pour une notion déjà vue ailleurs, tu relis les cartes puis tu passes directement le test.</div>` +
    `<div class="label">Notions (cartes)</div>${notionsHtml}` +
    `<div class="btns noprint"><button class="btn line sm" data-go="print/${encodeURIComponent(ch.id)}">Exporter en PDF / imprimer</button></div>`);
  const sel = el.querySelector("[data-obj]");
  if (sel) sel.onchange = () => { P.setObjectif(ch.id, +sel.value || null); viewChapter(pid); toast(sel.value ? "Objectif enregistré" : "Objectif retiré"); };
}

// ================= LECTEUR DE CARTES =================
let rappelCache = { pid: null, items: [] };

function buildSteps(ch, mode) {
  const steps = [];
  if (mode === "final") { steps.push({ k: "final" }, { k: "fin" }); return steps; }
  if (mode.startsWith("notion:")) {
    const n = ch.notions.find((x) => x.id === mode.slice(7));
    if (!n) return [{ k: "fin" }];
    n.cartes.forEach((c, i) => steps.push({ k: "carte", n, i }));
    if (n.minitest?.length) steps.push({ k: "mini", n });
    steps.push({ k: "finNotion", n });
    return steps;
  }
  if (mode === "complet" && rappelCache.items.length) steps.push({ k: "rappel" });
  steps.push({ k: "intro" });
  for (const n of ch.notions) {
    n.cartes.forEach((c, i) => steps.push({ k: "carte", n, i }));
    if (mode === "complet" && n.minitest?.length) steps.push({ k: "mini", n });
  }
  if (mode === "complet") (ch.exercices || []).forEach((e, i) => steps.push({ k: "exo", e, i }));
  if (ch.testFinal?.length) steps.push({ k: "final" });
  steps.push({ k: "fin" });
  return steps;
}

function prepareRappel(ch) {
  if (rappelCache.pid === ch.id) return;
  const due = P.dueReviews().filter((r) => r.chId !== ch.id);
  const items = [];
  for (const r of shuffle(due).slice(0, 3)) {
    const c = CT.getChapter(r.chId); const n = c?.notions.find((x) => x.id === r.nId);
    if (n?.minitest?.length) items.push({ r, q: n.minitest[Math.floor(Math.random() * n.minitest.length)], titre: `${c.titre} · ${n.titre}` });
  }
  rappelCache = { pid: ch.id, items };
}

export function viewPlay(pid, mode = "complet", stepStr = "0") {
  const ch = CT.getChapter(pid);
  if (!ch) return go("home");
  if (mode === "complet" && stepStr === "0") rappelCache.pid = null;
  prepareRappel(ch);
  const steps = buildSteps(ch, mode);
  const k = Math.max(0, Math.min(steps.length - 1, parseInt(stepStr, 10) || 0));
  const st = steps[k];
  if (mode === "complet") P.setResume(ch.id, k);
  const url = (i) => `play/${encodeURIComponent(ch.id)}/${mode}/${i}`;
  const next = () => go(url(k + 1));
  const dots = `<div class="dots">${steps.map((_, i) => `<i class="${i <= k ? "on" : ""}"></i>`).join("")}</div>`;
  const ctx = { module: moduleLabel(ch), matiere: ch.matiere, chapitre: ch.titre };
  let kind = "", body = "", ctxCarte = "";

  switch (st.k) {
    case "rappel": kind = `<span class="c-b">Échauffement · notions précédentes</span>`; body = `<div data-quiz></div>`; break;
    case "intro": kind = `<span class="c-g">Introduction</span>`; body = blocks(ch.intro) + (ch.legende ? blocks([{ t: "legende", items: ch.legende }]) : ""); ctxCarte = plain(ch.intro); break;
    case "carte": {
      const nb = st.n.cartes.length;
      kind = `Cours · ${esc(st.n.titre)}${nb > 1 ? ` (${st.i + 1}/${nb})` : ""}`;
      body = blocks(st.n.cartes[st.i]) + blocks([{ t: "legende", items: ch.legende || LEGENDE_TEXTE }]);
      ctx.notion = st.n.titre; ctxCarte = plain(st.n.cartes[st.i]); break;
    }
    case "mini": kind = `<span class="c-b">Mini-test · ${esc(st.n.titre)}</span>`; body = `<div class="small">QCM de révision : correction après chaque question.</div><div data-quiz></div>`; ctx.notion = st.n.titre; break;
    case "exo": kind = `<span class="c-o">${esc(st.e.titre)}</span>`; body = blocks(st.e.enonce) + blocks([{ t: "corrige", x: st.e.corrige }]); ctxCarte = plain(st.e.enonce); break;
    case "final": kind = `<span class="c-r">Test final</span>`; body = `<div class="small">Questions de compréhension, plus difficiles. La correction arrive à la fin. 70 % pour valider le chapitre.</div><div data-quiz></div>`; break;
    case "finNotion": {
      const s = P.STATUTS[P.notionStatus(ch.id, st.n.id)];
      kind = "Notion terminée"; body = `<p><b>${esc(st.n.titre)}</b> ${tag(s.l, s.c)}</p><p>Elle revient dans tes révisions à J+1, J+3, J+7 puis J+21.</p><div class="btns"><button class="btn" data-go="chap/${encodeURIComponent(ch.id)}">Retour au chapitre</button></div>`; break;
    }
    case "fin": {
      const pct = P.chapterPct(ch); const prog = P.chapProg(ch.id);
      kind = "Bilan du chapitre";
      body = `<div class="score">${pct} %</div><p style="text-align:center">des notions acquises${prog.final ? ` · test final : ${prog.final.last} % (meilleur ${prog.final.best} %)` : ""}</p>` +
        (ch.verifications?.length ? `<h3>Points vérifiés</h3><ul class="list">${ch.verifications.map((v) => `<li>${md(v)}</li>`).join("")}</ul>` : "") +
        (ch.imprecisions?.length ? `<h3>Imprécisions signalées dans le cours d'origine</h3><ul class="list">${ch.imprecisions.map((v) => `<li>${md(v)}</li>`).join("")}</ul>` : "") +
        `<div class="btns"><button class="btn" data-go="chap/${encodeURIComponent(ch.id)}">Retour au chapitre</button><button class="btn line" data-go="rev">Mes révisions</button></div>`;
      break;
    }
  }

  const isQuiz = ["rappel", "mini", "final"].includes(st.k);
  const el = mount(top(ch.titre) + dots +
    `<div class="card"><div class="kind">${kind}</div>${body}</div>` +
    `<div class="btns noprint">${k > 0 ? `<button class="btn line" data-prev>‹ Précédent</button>` : ""}${!isQuiz && !["fin", "finNotion"].includes(st.k) ? `<button class="btn" data-next>Suivant ›</button>` : ""}${isQuiz ? `<button class="btn line sm" data-skip>Passer</button>` : ""}</div>` +
    `<div class="btns noprint"><a class="btn line sm" target="_blank" rel="noopener" href="${askClaudeUrl({ ...ctx, carte: ctxCarte })}">Demander à Claude</a><button class="btn line sm" data-report>Signaler une erreur</button></div>`);
  el.querySelector("[data-prev]")?.addEventListener("click", () => go(url(k - 1)));
  el.querySelector("[data-next]")?.addEventListener("click", next);
  el.querySelector("[data-skip]")?.addEventListener("click", next);
  el.querySelector("[data-report]").onclick = () => reportModal(ch, kind.replace(/<[^>]+>/g, ""));

  const qel = el.querySelector("[data-quiz]");
  if (st.k === "rappel") {
    runQuiz(qel, rappelCache.items.map((x) => x.q), { immediate: true, titre: "Rappel",
      onScore: ({ results }) => results.forEach((r, i) => P.reviewAnswer(rappelCache.items[i].r.key, r.correct)),
      onDone: next, onRetry: next });
  } else if (st.k === "mini") {
    const run = () => runQuiz(qel, st.n.minitest, { immediate: true, titre: st.n.titre,
      onScore: ({ pct }) => P.notionDone(ch.id, st.n.id, pct), onDone: next, onRetry: run });
    run();
  } else if (st.k === "final") {
    const run = () => runQuiz(qel, ch.testFinal, { immediate: false, titre: "Test final",
      onScore: ({ pct }) => P.finalDone(ch, pct), onDone: next, onRetry: run });
    run();
  }
}

function reportModal(ch, carte) {
  const m = modal(`<h3>Signaler une erreur</h3><p class="small">${esc(ch.titre)} · ${esc(carte)}</p><textarea data-msg placeholder="Qu'est-ce qui est faux ou pas clair ?"></textarea><div class="btns"><button class="btn" data-send>Envoyer</button><button class="btn line" data-close>Annuler</button></div>`);
  m.querySelector("[data-send]").onclick = async () => {
    const msg = m.querySelector("[data-msg]").value.trim(); if (!msg) return;
    try { await S.report({ chapter_id: ch.id, card: carte, message: msg }); m.close(); toast("Merci, c'est noté. Retrouve tes signalements dans Réglages."); }
    catch (e) { toast("Envoi impossible : " + e.message); }
  };
}

// ================= EXPORT PDF / IMPRESSION =================
export function viewPrint(pid) {
  const ch = CT.getChapter(pid); if (!ch) return go("home");
  const exos = (ch.exercices || []).map((e) => `<h3 class="c-o">${esc(e.titre)}</h3>${blocks(e.enonce)}`).join("");
  const corr = (ch.exercices || []).map((e) => `<h3>${esc(e.titre)}</h3>${blocks(e.corrige)}`).join("");
  const el = mount(top(ch.titre) + `<div class="btns noprint"><button class="btn" data-print>Imprimer / Enregistrer en PDF</button></div>` +
    `<h2 class="c-g">Introduction</h2>${blocks(ch.intro)}` +
    ch.notions.map((n, i) => `<h2>${i + 1}. ${esc(n.titre)}</h2>` + n.cartes.map(blocks).join("<hr>")).join("") +
    (exos ? `<h2>Exercices</h2>${exos}` : "") + (corr ? `<h2>Corrigés (à lire après avoir cherché)</h2>${corr}` : "") +
    blocks([{ t: "legende", items: ch.legende || LEGENDE_TEXTE }]));
  el.querySelector("[data-print]").onclick = () => window.print();
}

// ================= CPGE =================
function filStats(fil) {
  const list = CT.cpgeYear1(fil).filter((e) => e.ch);
  const acq = list.reduce((s, e) => s + P.chapterPct(e.ch), 0);
  return { pct: list.length ? Math.round(acq / list.length) : 0, rediges: list.length, total: CT.cpgeYear1(fil).length };
}

export function viewCpge() {
  mount(top("CPGE", { backBtn: false }) +
    `<p class="small">Deux parcours séparés : chacun a sa propre progression.</p>` +
    grp(["MPSI", "PTSI"].map((f) => { const s = filStats(f); return `<div class="lig click" data-go="cpge/${f}"><div class="row">${SQ(f === "MPSI" ? "var(--violet)" : "var(--ciel)", IC.cpge)}<div class="grow"><div style="font-weight:600;font-size:19px">${f}</div><div class="small">${s.pct} % des chapitres rédigés acquis · ${s.rediges}/${s.total} chapitres rédigés</div></div><span class="chev">›</span></div><div style="margin:8px 0 2px 42px">${bar(s.pct)}</div></div>`; }).join("")));
}

const getAnnee = (fil) => S.get("settings", `annee-${fil}`, 1);
const getSuite = (fil) => S.get("settings", `suite-${fil}`, fil === "PTSI" ? "PT" : null);

export function viewCpgeFil(fil) {
  const annee = getAnnee(fil);
  const seg = `<div class="seg"><button data-an="1" class="${annee === 1 ? "on" : ""}">1re année</button><button data-an="2" class="${annee === 2 ? "on" : ""}">2e année</button></div>`;
  let html = top(fil) + seg;
  if (annee === 1) {
    const list = CT.cpgeYear1(fil);
    const current = ETAPES.findIndex((_, i) => list.some((e) => e.e === i + 1 && e.ch && P.chapterPct(e.ch) < 100));
    const prochain = list.find((e) => e.ch && P.chapterPct(e.ch) < 100);
    if (prochain) html += `<div class="box click acc" data-go="chap/${encodeURIComponent(prochain.pid)}"><div class="small">Prochaine étape du parcours</div><div class="big">${esc(prochain.t)}</div><div class="small">${esc(prochain.m)} · étape ${prochain.e}</div></div>`;
    html += `<div class="btns" style="margin-bottom:6px"><button class="btn line" data-go="lib/${fil}">Bibliothèque libre (tous les cours)</button><button class="btn line" data-go="passage/${fil}">Test de passage en 2e année</button></div>`;
    html += `<p class="small">Parcours guidé : l'ordre suit les prérequis. Rien n'est verrouillé : tout reste ouvert dans la bibliothèque.</p>`;
    ETAPES.forEach((nom, i) => {
      const items = list.filter((e) => e.e === i + 1);
      const redig = items.filter((e) => e.ch);
      const done = redig.length && redig.every((e) => P.chapterPct(e.ch) === 100);
      html += `<div class="label">Étape ${i + 1} · ${esc(nom)} ${i === current ? tag("en cours", "bleu") : done ? tag("terminée", "vert") : ""}</div>`;
      html += grp(items.map((e) => e.ch ? chapterRow(e.ch) : todoRow(e)).join(""));
    });
  } else {
    const suite = getSuite(fil);
    if (!suite) {
      html += `<div class="box"><b>Après la MPSI, quelle 2e année ?</b><p class="small">Tu pourras changer plus tard.</p><div class="btns">${SUITE[fil].map((s) => `<button class="btn" data-suite="${s}">${s}</button>`).join("")}</div></div>`;
    } else {
      if (!S.get("settings", `passage-propose-${fil}`)) {
        html += `<div class="box acc"><b>Test de passage conseillé</b><p class="small">Il fait le point sur les notions de 1re année qui servent en 2e année. Il n'est pas obligatoire.</p><div class="btns"><button class="btn" data-go="passage/${fil}">Faire le test</button><button class="btn line" data-later>Plus tard</button></div></div>`;
      }
      html += `<div class="row" style="margin-bottom:8px"><div class="grow">${tag(`2e année ${suite}`, "bleu")}</div>${SUITE[fil].length > 1 ? `<button class="btn line sm" data-change>Changer</button>` : ""}</div>`;
      const list = CT.cpgeYear2(fil, suite);
      const mats = [...new Set(list.map((e) => e.m))];
      mats.forEach((m) => {
        html += `<div class="label">${esc(m)}</div>`;
        html += grp(list.filter((e) => e.m === m).map((e) => {
          const pre = (e.pre || []).map((id) => {
            const c = CT.getChapter(`${fil}~${id}`);
            const st = c ? (P.chapterPct(c) === 100 ? ["acquis", "vert"] : P.chapterStarted(c) ? ["à revoir", "rouge"] : ["non vérifié", ""]) : ["non vérifié", ""];
            return `<span class="small">${esc(CT.catalogTitle(id))} ${tag(st[0], st[1])}</span>`;
          }).join(" · ");
          return e.ch ? chapterRow(e.ch) : `<div class="lig click" data-go="todo/${encodeURIComponent(e.pid)}"><div class="row">${SQ("var(--carte2)", IC.livre)}<div class="grow" style="font-weight:600;color:#EBEBF5">${esc(e.t)}</div>${tag("à rédiger")}<span class="chev">›</span></div>${pre ? `<div class="small" style="margin:4px 0 2px 42px">Prérequis : ${pre}</div>` : ""}</div>`;
        }).join(""));
      });
    }
  }
  const el = mount(html);
  el.querySelectorAll("[data-an]").forEach((b) => (b.onclick = () => { S.set("settings", `annee-${fil}`, +b.dataset.an); viewCpgeFil(fil); }));
  el.querySelectorAll("[data-suite]").forEach((b) => (b.onclick = () => { S.set("settings", `suite-${fil}`, b.dataset.suite); viewCpgeFil(fil); }));
  el.querySelector("[data-change]")?.addEventListener("click", () => { S.del("settings", `suite-${fil}`); viewCpgeFil(fil); });
  el.querySelector("[data-later]")?.addEventListener("click", () => { S.set("settings", `passage-propose-${fil}`, true); viewCpgeFil(fil); });
}

export function viewLib(fil, q = "") {
  const all = [...CT.cpgeYear1(fil).map((e) => ({ ...e, an: 1 })), ...SUITE[fil].flatMap((s) => CT.cpgeYear2(fil, s).map((e) => ({ ...e, an: 2, suite: s })))];
  const render = (query) => {
    const n = query.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const f = all.filter((e) => !n || (e.t + " " + e.m + (e.ch ? " " + e.ch.notions.map((x) => x.titre).join(" ") : "")).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").includes(n));
    const mats = [...new Set(f.map((e) => e.m))];
    return mats.map((m) => `<div class="label">${esc(m)}</div>` + grp(f.filter((e) => e.m === m).map((e) => e.ch ? chapterRow(e.ch, tag(e.an === 1 ? "1re année" : e.suite)) : todoRow({ ...e, m: "" }, tag(e.an === 1 ? "1re année" : e.suite))).join(""))).join("") || `<p>Aucun résultat.</p>`;
  };
  const el = mount(top(`Bibliothèque ${fil}`) + `<input type="search" data-q placeholder="Rechercher une notion, un chapitre…" value="${esc(q)}"><div data-res>${render(q)}</div>`);
  const inp = el.querySelector("[data-q]");
  inp.oninput = () => { el.querySelector("[data-res]").innerHTML = render(inp.value); el.querySelectorAll("[data-res] [data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go))); };
}

const NB_PASSAGE = { Maths: 16, "Physique-chimie": 12, SII: 6, Informatique: 6 };
const DUREE_PASSAGE = 3600; // secondes

// Tire les questions d'une matière, à tour de rôle dans les tests finaux de ses chapitres.
function tirePassage(chs, n) {
  const piles = shuffle(chs.map((ch) => ({ ch, qs: shuffle(ch.testFinal.slice()) })));
  const res = [];
  while (res.length < n && piles.some((p) => p.qs.length)) {
    for (const p of piles) if (res.length < n && p.qs.length) res.push({ ch: p.ch, q: p.qs.pop() });
  }
  return res;
}

export function viewPassage(fil) {
  S.set("settings", `passage-propose-${fil}`, true);
  const parMat = Object.entries(TEST_PASSAGE).map(([m, ids]) => {
    const chs = ids.map((id) => CT.getChapter(`${fil}~${id}`)).filter(Boolean);
    return { m, chs, total: ids.length, ok: chs.filter((c) => P.chapterPct(c) === 100).length, n: NB_PASSAGE[m] || 6 };
  });
  const total = parMat.reduce((s, x) => s + x.total, 0), ok = parMat.reduce((s, x) => s + x.ok, 0);
  const pct = Math.round((100 * ok) / total);
  const last = S.get("settings", `passage-${fil}`);
  const el = mount(top("Test de passage") +
    `<p>Facultatif. Il porte sur les notions de 1re année qui servent en 2e année : ${parMat.reduce((s, x) => s + x.n, 0)} questions en 1 h, sans correction avant la fin. Réussite : <b>70 % au total</b> et <b>50 % dans chaque matière</b>.</p>` +
    (last ? `<div class="box ${last.ok ? "ok" : "warn"}"><b>Dernier essai : ${last.pct} % · ${last.ok ? "réussi" : "pas encore"}</b><div class="small">Le ${new Date(last.date).toLocaleDateString("fr-FR")}</div></div>` : "") +
    `<div class="box"><b>Notions de 1re année acquises : ${pct} %</b><div class="small">Conseillé : au moins 80 % avant de tenter le test.</div><div style="margin-top:8px">${bar(pct, pct >= 80)}</div></div>` +
    parMat.map((x) => `<div class="box"><div class="row"><div class="grow"><b>${esc(x.m)}</b><div class="small">${x.n} questions · ${x.ok}/${x.total} chapitres acquis</div></div></div></div>`).join("") +
    `<div class="btns"><button class="btn" data-start>Commencer le test (1 h)</button></div>` +
    `<p class="small">Si tu quittes l'écran pendant le test, il faudra le recommencer.</p>`);
  el.querySelector("[data-start]").onclick = () => lancePassage(fil, parMat);
}

function lancePassage(fil, parMat) {
  const liste = parMat.flatMap((x) => tirePassage(x.chs, x.n).map((e) => ({ ...e, m: x.m })));
  const res = liste.map(() => null);
  const fin = Date.now() + DUREE_PASSAGE * 1000;
  const el = mount(top("Test de passage") + `<div class="small" data-temps></div><div class="card"><div data-zone></div></div>`);
  const zone = el.querySelector("[data-zone]"), temps = el.querySelector("[data-temps]");
  let i = 0, fini = false;
  const tic = () => {
    if (fini || !zone.isConnected) return clearInterval(minuteur);
    const r = Math.max(0, Math.round((fin - Date.now()) / 1000));
    temps.textContent = `Temps restant : ${Math.floor(r / 60)} min ${String(r % 60).padStart(2, "0")} s`;
    if (r === 0) bilan();
  };
  const minuteur = setInterval(tic, 1000);

  function question() {
    if (fini) return;
    if (i >= liste.length) return bilan();
    zone.innerHTML = `<div class="small">${esc(liste[i].m)} · question ${i + 1} sur ${liste.length}</div><div data-q></div><div class="btns"><button class="btn line sm" data-passer>Passer</button></div>`;
    const k = i;
    const v = renderQuestion(zone.querySelector("[data-q]"), liste[k].q, (r) => { res[k] = r; suite(k); });
    zone.querySelector("[data-passer]").onclick = () => { if (res[k]) return; res[k] = { correct: false, v, answer: "", passee: true }; suite(k); };
  }
  function suite(k) { if (k !== i) return; i++; setTimeout(question, 200); }

  function bilan() {
    if (fini) return;
    fini = true; clearInterval(minuteur); temps.textContent = "";
    const mats = parMat.map((x) => {
      const idx = liste.map((e, k) => k).filter((k) => liste[k].m === x.m);
      const bons = idx.filter((k) => res[k]?.correct).length;
      return { m: x.m, bons, n: idx.length, pct: idx.length ? Math.round((100 * bons) / idx.length) : 0 };
    });
    const bons = res.filter((r) => r?.correct).length;
    const pct = Math.round((100 * bons) / liste.length);
    const reussi = pct >= 70 && mats.every((x) => x.pct >= 50);
    S.set("settings", `passage-${fil}`, { pct, ok: reussi, date: P.today(), mats: mats.map(({ m, pct }) => ({ m, pct })) });
    // Chapitre raté (au moins la moitié de ses questions fausses) : ses notions passent « à revoir ».
    const parCh = new Map();
    liste.forEach((e, k) => { const c = parCh.get(e.ch.id) || { ch: e.ch, n: 0, faux: 0 }; c.n++; if (!res[k]?.correct) c.faux++; parCh.set(e.ch.id, c); });
    const rates = [...parCh.values()].filter((c) => c.faux * 2 >= c.n);
    rates.forEach((c) => c.ch.notions.forEach((n) => P.reviewAnswer(`${c.ch.id}::${n.id}`, false)));
    zone.innerHTML = `<div class="score ${reussi ? "ok" : "ko"}">${pct} %</div><p style="text-align:center">${reussi ? "Test réussi." : "Pas encore : il faut 70 % au total et 50 % dans chaque matière."}</p>` +
      mats.map((x) => `<div class="box ${x.pct >= 50 ? "ok" : "warn"}"><b>${esc(x.m)} : ${x.bons}/${x.n}</b>${bar(x.pct, x.pct >= 50)}</div>`).join("") +
      (rates.length ? `<div class="box"><b>Chapitres mis « à revoir »</b><ul class="list">${rates.map((c) => `<li>${esc(c.ch.titre)}</li>`).join("")}</ul></div>` : "") +
      `<h3>Correction</h3>` + liste.map((e, k) => {
        const r = res[k];
        const corps = r && !r.passee ? feedbackHtml(r) : `<div class="fb bad"><b>${r ? "Question passée." : "Sans réponse (temps écoulé)."}</b>${r?.v.explication ? `<div class="expl">${md(r.v.explication)}</div>` : ""}</div>`;
        return `<div class="box"><div class="small">Question ${k + 1} · ${esc(e.ch.titre)}</div><div>${md(r?.v.enonce || "")}</div>${corps}</div>`;
      }).join("") +
      `<div class="btns"><button class="btn" data-fin>Terminer</button></div>`;
    zone.querySelector("[data-fin]").onclick = () => go(`cpge/${fil}`);
  }
  tic(); question();
}

// ================= TOEIC =================
export function viewToeic() {
  const niv = S.get("toeic", "niveau");
  mount(top("Anglais · TOEIC") +
    `<div class="box acc"><div class="big">Objectif : ${TOEIC_INFO.objectif} points</div><ul class="list small">${TOEIC_INFO.lignes.map((l) => `<li>${md(l)}</li>`).join("")}</ul></div>` +
    `<div class="box ${niv ? "ok" : ""}"><div class="row"><div class="grow"><b>Test de niveau</b><div class="small">${niv ? `Dernier résultat : ${niv.score}/15 → niveau estimé ${niv.cecrl} (${niv.toeic}). Estimation indicative.` : "15 questions (grammaire, vocabulaire, écoute) pour situer ton point de départ."}</div></div><button class="btn sm" data-go="toeic-niveau">${niv ? "Repasser" : "Commencer"}</button></div></div>` +
    `<div class="label">Chapitres</div>` + grp(CT.toeicList().map((c) => chapterRow(CT.getChapter(c.id), tag(c.niveauCECRL))).join("")) +
    `<p class="small">Pour l'écoute, touche « Écouter » : c'est la voix de synthèse de ton appareil. Mets le son.</p>`);
}

export function viewToeicNiveau() {
  const el = mount(top("Test de niveau TOEIC") + `<div class="card"><div data-quiz></div></div>`);
  runQuiz(el.querySelector("[data-quiz]"), niveauTest, { immediate: false, titre: "Test de niveau",
    onScore: ({ score }) => S.set("toeic", "niveau", { score, ...niveauEstime(score), date: P.today() }),
    onDone: () => go("toeic"), onRetry: () => viewToeicNiveau() });
}

// ================= RÉVISIONS =================
export function viewRev() {
  const due = P.dueReviews().map((r) => ({ ...r, ch: CT.getChapter(r.chId) })).filter((r) => r.ch && r.ch.notions.some((n) => n.id === r.nId));
  const total = Object.keys(S.list("review")).length;
  if (!due.length) {
    return mount(top("Révisions", { backBtn: false }) + `<div class="box ok"><div class="row" style="align-items:flex-start">${SQ("var(--vert)", IC.check)}<div class="grow"><b>Rien à réviser aujourd'hui.</b><p class="small">${total ? `${total} notions sont dans ta boucle de révision.` : "Les notions entrent ici dès que tu termines leur mini-test."} Elles reviennent à J+1, J+3, J+7 puis J+21, et repartent à J+1 si tu te trompes.</p></div></div></div>`);
  }
  const item = due[0];
  const n = item.ch.notions.find((x) => x.id === item.nId);
  const pool = [...(n.minitest || [])];
  const el = mount(top("Révisions", { backBtn: false }) +
    `<div class="small">${due.length} notion${due.length > 1 ? "s" : ""} à revoir aujourd'hui · boîte ${item.box + 1}/4</div>` +
    `<div class="card"><div class="kind c-b">${esc(item.ch.titre)} · ${esc(n.titre)}</div><div data-q></div><div data-after></div>
      <details><summary>Revoir la carte de cours</summary>${n.cartes.map(blocks).join("<hr>")}</details></div>`);
  const after = el.querySelector("[data-after]");
  const buttons = (correct) => {
    after.innerHTML = `<div class="btns"><button class="btn line" data-no>À revoir</button><button class="btn" data-yes ${correct === false ? "disabled" : ""}>Je savais</button></div>`;
    after.querySelector("[data-no]").onclick = () => { P.reviewAnswer(item.key, false); viewRev(); };
    after.querySelector("[data-yes]").onclick = () => { P.reviewAnswer(item.key, true); viewRev(); };
  };
  if (pool.length) {
    const qel = el.querySelector("[data-q]");
    renderQuestion(qel, pool[Math.floor(Math.random() * pool.length)], (r) => { qel.querySelector("[data-fb]").innerHTML = feedbackHtml(r); buttons(r.correct); });
  } else buttons(null);
}

// ================= PROGRESSION =================
export function viewProg() {
  const row = (titre, list, ic, col) => {
    const chs = list.filter(Boolean);
    const pct = chs.length ? Math.round(chs.reduce((s, c) => s + P.chapterPct(c), 0) / chs.length) : 0;
    const notions = chs.reduce((s, c) => s + c.notions.filter((n) => P.notionStatus(c.id, n.id) === "acquise").length, 0);
    return `<div class="lig"><div class="row">${SQ(col, ic)}<div class="grow"><div style="font-weight:600">${esc(titre)}</div><div class="small">${notions} notion${notions > 1 ? "s" : ""} acquise${notions > 1 ? "s" : ""} · ${chs.length} chapitre${chs.length > 1 ? "s" : ""} disponible${chs.length > 1 ? "s" : ""}</div></div><b class="pctN" style="color:${pct === 100 ? "var(--vert)" : "#fff"}">${pct} %</b></div><div style="margin:8px 0 2px 42px">${bar(pct, pct === 100)}</div></div>`;
  };
  const junia = CT.juniaChapters().map((c) => CT.getChapter(c.id));
  const y1 = (f) => CT.cpgeYear1(f).map((e) => e.ch);
  const y2 = (f) => SUITE[f].flatMap((s) => CT.cpgeYear2(f, s).map((e) => e.ch));
  const due = P.dueReviews().length;
  const totalRev = Object.keys(S.list("review")).length;
  mount(top("Progression", { backBtn: false }) +
    `<div class="label">Junia</div>` + grp(row("Cours Junia", junia, IC.junia, "var(--bleu)") + row("Anglais · TOEIC", CT.toeicList().map((c) => CT.getChapter(c.id)), IC.langue, "var(--ciel)")) +
    `<div class="label">CPGE · MPSI</div>` + grp(row("1re année", y1("MPSI"), IC.cpge, "var(--violet)") + row("2e année", y2("MPSI"), IC.cpge, "var(--violet)")) +
    `<div class="label">CPGE · PTSI</div>` + grp(row("1re année", y1("PTSI"), IC.cpge, "var(--ciel)") + row("2e année (PT)", y2("PTSI"), IC.cpge, "var(--ciel)")) +
    `<div class="label">Révisions</div>` + grp(`<div class="lig click" data-go="rev"><div class="row">${SQ("var(--vert)", IC.rev)}<div class="grow"><b>${due}</b> à faire aujourd'hui · ${totalRev} notions suivies</div><span class="chev">›</span></div></div>`) +
    `<p class="small">Les acquis Junia et les acquis CPGE sont comptés à part, et MPSI et PTSI aussi.</p>`);
}

// ================= CHAPITRE CPGE PAS ENCORE RÉDIGÉ =================
export function viewTodo(pid) {
  const [fil, id] = String(pid).split("~");
  let e = annee1.find((x) => x.id === id), an = "1re année";
  if (!e) { for (const [k, list] of Object.entries(annee2)) { const f = list.find((x) => x.id === id); if (f) { e = f; an = `2e année (${k})`; } } }
  if (!e) return go("cpge");
  const pre = (e.pre || []).map((p) => `<li><a href="#/chap/${encodeURIComponent(`${fil}~${p}`)}">${esc(CT.catalogTitle(p))}</a></li>`).join("");
  const url = askClaudeUrl({ module: `CPGE ${fil} (${an})`, matiere: e.m, chapitre: e.t, carte: "Ce chapitre n'est pas encore rédigé dans mon application : fais-moi un cours clair et basique, avec une introduction, les définitions, des exemples, puis un petit exercice corrigé." });
  mount(top(e.t) +
    `<div class="row" style="flex-wrap:wrap;gap:6px;margin-bottom:10px">${tag(`CPGE ${fil}`)}${tag(e.m)}${tag(an)}${e.e ? tag(`Étape ${e.e}`) : ""}${tag("à rédiger", "orange")}</div>` +
    `<div class="box dashed"><b>Ce chapitre n'est pas encore rédigé.</b><p class="small">Les chapitres CPGE sont écrits un par un, dans l'ordre du parcours guidé, avec cartes, mini-tests, exercices et test final. Seul « Sommes et produits » est prêt pour l'instant.</p></div>` +
    (pre ? `<div class="box"><b>Prérequis</b><ul class="list small">${pre}</ul></div>` : "") +
    `<div class="btns"><a class="btn" target="_blank" rel="noopener" href="${url}">Apprendre avec Claude en attendant</a><button class="btn line" data-back>Retour</button></div>`);
}
