"use strict";
/* Giroventi service worker: shell in cache, eventi sempre freschi se c'è rete. */
const CACHE = "giroventi-v91";
const SHELL = ["./", "index.html", "style.css", "app.js", "firebase-account.js", "firebase-config.js", "elimina-account.html", "favicon.ico", "icon-48.png", "icon-192.png", "icon-512.png", "apple-touch-icon.png",
               "manifest.webmanifest", "privacy.html", "cookie.html", "termini.html"];

self.addEventListener("install", (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (ev) => {
  const url = new URL(ev.request.url);
  if (ev.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (/\.(json|html|js|css)$/.test(url.pathname) || url.pathname.endsWith("/")) {
    // Network-first: eventi e codice sempre freschi, cache solo offline.
    ev.respondWith(
      fetch(ev.request)
        .then((res) => {
          // Mai mettere in cache errori (404/500): resterebbero serviti offline.
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(ev.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(ev.request))
    );
    return;
  }
  ev.respondWith(
    caches.match(ev.request).then((hit) => hit || fetch(ev.request))
  );
});
