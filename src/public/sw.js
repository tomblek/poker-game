// Offline play. Pages and the manifest: network first, so a new build shows up. Hashed assets never change: cache first.
const CACHE = "thursday-v1";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "./manifest.webmanifest", "./icon-192.png"])));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  const save = (res) => {
    if (res.ok) {
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(r, copy)));
    }
    return res;
  };
  const fresh = r.mode === "navigate" || !r.url.includes("/assets/");
  if (fresh) e.respondWith(fetch(r).then(save).catch(() => caches.match(r).then((m) => m || caches.match("./"))));
  else e.respondWith(caches.match(r).then((m) => m || fetch(r).then(save)));
});
