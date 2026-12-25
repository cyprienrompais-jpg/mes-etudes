// Couche de données : mode essai (appareil) ou Supabase (compte en ligne, synchronisé).
// Les données de l'utilisateur sont gardées en mémoire après le chargement ;
// chaque modification est enregistrée aussitôt (appareil ou serveur).
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const LS_KEY = "mes-etudes-essai-v1";
let sb = null;            // client Supabase
let mode = "demo";        // "demo" | "cloud"
let user = null;          // { id, email }
let cache = {};           // cache[kind][key] = value
let chapters = {};        // chapitres privés importés : id -> objet chapitre
let onError = (m) => console.error(m);
let sessStatus = "none";  // état de cette session : none | pending | accepted | refused | cut
let admin = false;        // compte administrateur ?
let onSession = () => {}; // appelé quand l'état de la session change
let pollTimer = null;
let pendingSeen = 0;

export const isCloudConfigured = () => !!(SUPABASE_URL && SUPABASE_ANON_KEY);
export const getMode = () => mode;
export const getUser = () => user;
export const setErrorHandler = (fn) => { onError = fn; };
export const getSessionStatus = () => (mode === "cloud" ? sessStatus : "accepted");
export const isAdmin = () => mode === "cloud" && admin;
export const setSessionHandler = (fn) => { onSession = fn; };

function lsLoad() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch { return {}; }
}
function lsSave() {
  try { localStorage.setItem(LS_KEY, JSON.stringify({ cache, chapters, reports: lsReports })); }
  catch (e) { onError("Impossible d'enregistrer sur cet appareil (stockage plein ou bloqué)."); }
}
let lsReports = [];

// Lien reçu par e-mail (invitation ou mot de passe oublié) : il faut choisir un mot de passe.
export const authLinkType = (() => {
  const h = location.hash || "";
  if (h.includes("type=invite")) return "invite";
  if (h.includes("type=recovery")) return "recovery";
  return null;
})();

export async function init() {
  if (isCloudConfigured() && window.supabase) {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
    const { data } = await sb.auth.getSession();
    // Arrivée par un lien d'invitation ou de réinitialisation : on demande d'abord le mot de passe.
    if (authLinkType) return { connected: false };
    if (data.session) {
      mode = "cloud";
      user = { id: data.session.user.id, email: data.session.user.email };
      await registerSession();
      await loadCloud();
      startPolling();
      return { connected: true };
    }
    return { connected: false };
  }
  const saved = localStorage.getItem(LS_KEY + "-on");
  if (saved) { startDemo(); return { connected: true }; }
  return { connected: false };
}

export function startDemo() {
  mode = "demo";
  user = { id: "essai", email: "mode essai" };
  const d = lsLoad();
  cache = d.cache || {};
  chapters = d.chapters || {};
  lsReports = d.reports || [];
  try { localStorage.setItem(LS_KEY + "-on", "1"); } catch {}
}

// Nom lisible de l'appareil (système + navigateur), pour l'espace administrateur
function deviceLabel() {
  const ua = navigator.userAgent;
  const os = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS X/.test(ua) ? "Mac" : /Linux/.test(ua) ? "Linux" : "Appareil";
  const nav = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "navigateur";
  return `${os} · ${nav}`;
}

// Enregistre cette session auprès du serveur : elle doit être acceptée pour accéder aux cours Junia.
async function registerSession() {
  sessStatus = "none"; admin = false;
  try {
    const r = await sb.rpc("register_session", { p_device: deviceLabel(), p_ua: navigator.userAgent });
    if (r.error) throw r.error;
    sessStatus = r.data || "none";
    const a = await sb.rpc("is_admin");
    admin = a.data === true;
  } catch (e) {
    // Serveur pas encore à jour (fonctions absentes) : on ne bloque pas l'application.
    if (/register_session|function|schema cache/i.test(e.message || "")) sessStatus = "accepted";
    else onError("Vérification de la session impossible : " + (e.message || e));
  }
}

// Vérifie toutes les 20 s l'état de la session (accord, refus, coupure) et les demandes en attente (administrateur)
function startPolling() {
  clearInterval(pollTimer);
  pollTimer = setInterval(async () => {
    if (mode !== "cloud" || !sb) return;
    try {
      const r = await sb.rpc("my_session_status");
      if (r.error || !r.data) return;
      if (r.data !== sessStatus) {
        const before = sessStatus; sessStatus = r.data;
        if (sessStatus === "accepted" && before !== "accepted") await loadCloud();
        onSession(before, sessStatus);
      }
      if (admin && sessStatus === "accepted") {
        const l = await sb.rpc("admin_list_sessions");
        if (!l.error) { const n = l.data.filter((x) => x.status === "pending").length; if (n > pendingSeen) onSession("pending-admin", String(n)); pendingSeen = n; }
      }
    } catch {}
  }, 20000);
}

async function loadCloud() {
  cache = {}; chapters = {};
  const { data, error } = await sb.from("user_data").select("kind,key,value");
  if (error) { onError("Chargement impossible : " + error.message); return; }
  for (const r of data) (cache[r.kind] ||= {})[r.key] = r.value;
  if (sessStatus !== "accepted") return;
  const ch = await sb.from("user_chapters").select("id,data");
  if (ch.error) { onError("Chargement des cours impossible : " + ch.error.message); return; }
  for (const r of ch.data) chapters[r.id] = r.data;
}

export async function signIn(email, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw new Error(traduire(error.message));
  mode = "cloud";
  user = { id: data.user.id, email: data.user.email };
  await registerSession();
  await loadCloud();
  startPolling();
}

// Inscription (seulement si elle est ouverte). Renvoie true si l'e-mail doit encore être confirmé.
export async function signUp(email, password) {
  const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } });
  if (error) throw new Error(traduire(error.message));
  if (!data.session) return true;
  mode = "cloud";
  user = { id: data.user.id, email: data.user.email };
  await registerSession();
  await loadCloud();
  startPolling();
  return false;
}

export async function resetPassword(email) {
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
  if (error) throw new Error(traduire(error.message));
}

export async function setPassword(password) {
  const { data, error } = await sb.auth.updateUser({ password });
  if (error) throw new Error(traduire(error.message));
  mode = "cloud";
  user = { id: data.user.id, email: data.user.email };
  history.replaceState(null, "", location.pathname);
  await registerSession();
  await loadCloud();
  startPolling();
}

export async function signOut() {
  clearInterval(pollTimer); sessStatus = "none"; admin = false; pendingSeen = 0;
  if (mode === "cloud" && sb) await sb.auth.signOut();
  else try { localStorage.removeItem(LS_KEY + "-on"); } catch {}
  user = null; cache = {}; chapters = {};
}

function traduire(m) {
  if (/Invalid login credentials/i.test(m)) return "E-mail ou mot de passe incorrect.";
  if (/Email not confirmed/i.test(m)) return "Adresse e-mail pas encore confirmée.";
  if (/Password should be at least/i.test(m)) return "Le mot de passe doit faire au moins 8 caractères.";
  if (/failed to fetch|network|load failed/i.test(m)) return "Serveur injoignable. Vérifie ta connexion internet et réessaie.";
  if (/already registered/i.test(m)) return "Un compte existe déjà avec cette adresse.";
  if (/signups? (are )?(not allowed|disabled)/i.test(m)) return "Les inscriptions sont fermées pour le moment.";
  if (/not authorized|sending confirmation/i.test(m)) return "L'e-mail de confirmation n'a pas pu être envoyé. Préviens l'administrateur.";
  if (/rate limit/i.test(m)) return "Trop de tentatives, réessaie dans quelques minutes.";
  return m;
}

// ----- Données génériques -----
export const get = (kind, key, def = undefined) => (cache[kind] && key in cache[kind] ? cache[kind][key] : def);
export const list = (kind) => cache[kind] || {};

export function set(kind, key, value) {
  (cache[kind] ||= {})[key] = value;
  if (mode === "demo") return lsSave();
  sb.from("user_data")
    .upsert({ user_id: user.id, kind, key, value, updated_at: new Date().toISOString() })
    .then(({ error }) => error && onError("Synchronisation impossible : " + error.message));
}

export function del(kind, key) {
  if (cache[kind]) delete cache[kind][key];
  if (mode === "demo") return lsSave();
  sb.from("user_data").delete().match({ user_id: user.id, kind, key })
    .then(({ error }) => error && onError("Suppression impossible : " + error.message));
}

// ----- Chapitres privés (cours Junia importés) -----
export const myChapters = () => chapters;

export async function saveChapter(ch) {
  chapters[ch.id] = ch;
  if (mode === "demo") return lsSave();
  const { error } = await sb.from("user_chapters").upsert({ user_id: user.id, id: ch.id, data: ch, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);
}

export async function deleteChapter(id) {
  delete chapters[id];
  if (mode === "demo") return lsSave();
  const { error } = await sb.from("user_chapters").delete().match({ user_id: user.id, id });
  if (error) throw new Error(error.message);
}

// ----- Signalements d'erreurs -----
export async function report(r) {
  const row = { ...r, created_at: new Date().toISOString() };
  if (mode === "demo") { lsReports.push(row); return lsSave(); }
  const { error } = await sb.from("error_reports").insert({ user_id: user.id, chapter_id: r.chapter_id, card: r.card, message: r.message });
  if (error) throw new Error(error.message);
}

export async function listReports() {
  if (mode === "demo") return lsReports.slice().reverse();
  const { data, error } = await sb.from("error_reports").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
}

// ----- Administration (compte administrateur, session acceptée) -----
const rpc = async (fn, args) => { const { data, error } = await sb.rpc(fn, args); if (error) throw new Error(error.message); return data; };
export const adminSessions = () => rpc("admin_list_sessions");
export const adminAccounts = () => rpc("admin_list_accounts");
export const adminSetSession = (id, status) => rpc("admin_set_session", { p_id: id, p_status: status });
export const adminSetJunia = (userId, blocked) => rpc("admin_set_junia", { p_user: userId, p_blocked: blocked });
