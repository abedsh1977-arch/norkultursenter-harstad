/* Nor Kultursenter — Offline-Resilient PWA Service Worker (v12.09) */
const CACHE_NAME = "nks-harstad-v12-09";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./greetings.html",
  "./manifest.json?v=12.09",
  "./css/styles.css?v=12.09",
  "./css/nks-overrides.css?v=12.09",
  "./css/nks-seasonal-themes.css?v=12.09",
  "./css/print.css?v=12.09",
  "./js/boot-init.js?v=12.09",
  "./js/translations.js?v=12.09",
  "./js/tawkit-engine.js?v=12.09",
  "./js/site-data.js?v=12.09",
  "./js/auth-admin.js?v=12.09",
  "./js/responsive-media.js?v=12.09",
  "./js/seasonal-reminders-data.js?v=12.09",
  "./js/app.js?v=12.09",
  "./js/pwa-install.js?v=12.09",
  "./js/firebase-sync.js?v=12.09",
  "./js/sw-register.js?v=12.09",
  "./images/logo-main.png?v=12.09",
  "./images/icon-192.png?v=12.09",
  "./images/apple-touch-icon-180.png?v=12.09",
  "./fonts/nks-arabic-regular.woff2?v=12.09",
  "./fonts/nks-arabic-bold.woff2?v=12.09",
  "./fonts/nks-latin-regular.woff2?v=12.09",
  "./fonts/nks-latin-bold.woff2?v=12.09"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((u) => cache.add(u)))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  const msg = event && event.data;
  if (!msg) return;
  if (msg === "SKIP_WAITING" || msg.type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (msg === "PURGE_ALL_CACHES" || msg.type === "PURGE_ALL_CACHES") {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    );
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  // Strictly bypass HTTP Range requests and audio files so Safari/iOS Adhan & Quran playback never stalls
  if (req.headers && req.headers.get("range")) return;
  const url = new URL(req.url);
  if (/\.(?:mp3|wav|ogg|m4a)$/i.test(url.pathname)) return;
  if (url.origin !== self.location.origin) return;
  // Never cache version.json or live fuel JSON so updates are detected immediately
  if (/(?:^|\/)version\.json$/i.test(url.pathname) || /data\/(?:fuel-prices|fx-rates)\.json$/i.test(url.pathname)) {
    event.respondWith(fetch(req, { cache: "no-store" }));
    return;
  }
  // Cache-First for immutable versioned JS/CSS assets (?v=...) -> instant mobile open (0ms network after first load!)
  const isVersionedAsset = url.searchParams.has("v") && /\.(?:js|css)$/i.test(url.pathname);
  if (isVersionedAsset) {
    event.respondWith(
      caches.match(req).then((hit) => {
        if (hit) return hit;
        return fetch(req).then((res) => {
          if (res && res.ok && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }
  const isCodeOrHtml = req.mode === "navigate" || /\.(?:html|js|css|json)$/i.test(url.pathname) || url.pathname === "/";
  event.respondWith(
    fetch(req, isCodeOrHtml ? { cache: "no-cache" } : undefined)
      .then((res) => {
        if (res && res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((hit) => hit || (req.mode === "navigate" ? caches.match("./index.html") : undefined))
      )
  );
});
