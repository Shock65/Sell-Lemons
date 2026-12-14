// sw.js
importScripts("https://cdn.jsdelivr.net/npm/@titaniumnetwork-dev/ultraviolet@3.2.10/dist/uv.bundle.js");
importScripts("/Sell-Lemons/uv.config.js");
importScripts(__uv$config.sw);

const uv = new UVServiceWorker();

self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  event.respondWith((async () => {
    if (event.request.url.startsWith(location.origin + __uv$config.prefix)) {
      return await uv.fetch(event);
    }
    return await fetch(event.request);
  })());
});
