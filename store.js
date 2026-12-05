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

export const isCloudConfigured = () => !!(SUPABASE_URL && SUPABASE_ANON_KEY);
export const getMode = () => mode;
export const getUser = () => user;
export const setErrorHandler = (fn) => { onError = fn; };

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
      await loadCloud();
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

async function loadCloud() {
  cache = {}; chapters = {};
  const { data, error } = await sb.from("user_data").select("kind,key,value");
  if (error) { onError("Chargement impossible : " + error.message); return; }
  for (const r of data) (cache[r.kind] ||= {})[r.key] = r.value;
  const ch = await sb.from("user_chapters").select("id,data");
  if (ch.error) { onError("Chargement des cours impossible : " + ch.error.message); return; }
  for (const r of ch.data) chapters[r.id] = r.data;
}

export async function signIn(email, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw new Error(traduire(error.message));
  mode = "cloud";
  user = { id: data.user.id, email: data.user.email };
  await loadCloud();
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
  await loadCloud();
}

export async function signOut() {
  if (mode === "cloud" && sb) await sb.auth.signOut();
  else try { localStorage.removeItem(LS_KEY + "-on"); } catch {}
  user = null; cache = {}; chapters = {};
}

function traduire(m) {
  if (/Invalid login credentials/i.test(m)) return "E-mail ou mot de passe incorrect.";
  if (/Email not confirmed/i.test(m)) return "Adresse e-mail pas encore confirmée.";
  if (/Password should be at least/i.test(m)) return "Le mot de passe doit faire au moins 8 caractères.";
  if (/failed to fetch|network|load failed/i.test(m)) return "Serveur injoignable. Vérifie ta connexion internet et réessaie.";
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
