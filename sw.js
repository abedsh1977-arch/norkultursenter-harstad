/* Nor Kultursenter Harstad — Lightweight Offline Service Worker (v10.92) */
const CACHE_NAME = "nks-harstad-v10-92";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./greetings.html",
  "./manifest.json",
  "./js/boot-init.js?v=10.92",
  "./js/sw-register.js?v=10.92",
  "./css/nks-overrides.css?v=10.92",
  "./images/logo-main.png?v=10.92"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (req.headers && req.headers.get("range")) return;
  const url = new URL(req.url);
  if (/\.(?:mp3|wav|ogg|m4a)$/i.test(url.pathname)) return;
  if (url.origin !== self.location.origin) return;
  // Network-first with no-cache (ETag 304) for HTML/JS/CSS so newly uploaded updates appear immediately
  const isCodeOrHtml = req.mode === "navigate" || /\.(?:html|js|css)$/i.test(url.pathname) || url.pathname === "/";
  event.respondWith(
    fetch(req, isCodeOrHtml ? { cache: "no-cache" } : undefined)
      .then((res) => {
        if (res && res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
