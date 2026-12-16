// Service worker : nécessaire pour installer l'application. Pas de mode hors connexion :
// le réseau passe toujours en premier (et revérifie toujours auprès du serveur, sans cache navigateur), la copie locale ne sert que si le réseau tombe un instant.
const CACHE = "mes-etudes-v2";
self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return; // jamais les données Supabase
  e.respondWith(fetch(req, { cache: "no-cache" }).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy));
    return res;
  }).catch(() => caches.match(req)));
});
