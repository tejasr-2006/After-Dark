const CACHE_NAME = "afterdark-v10";
const CORE_FILES = ["./", "./index.html", "./style.css", "./script.js", "./manifest.json", "./icon.svg"];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_FILES);
    // cards.js is intentionally optional here: some users keep it private/local.
    try { const response = await fetch("./cards.js"); if (response.ok) await cache.put("./cards.js", response); } catch {}
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("afterdark-") && k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    try {
      const response = await fetch(request);
      if (response.ok && (request.destination === "script" || request.mode === "navigate" || request.destination === "style")) {
        cache.put(request, response.clone());
      }
      return response;
    } catch {
      return cached || (request.mode === "navigate" ? cache.match("./index.html") : Response.error());
    }
  })());
});
