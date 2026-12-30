/* Nor Kultursenter — Offline-Resilient PWA Service Worker (v12.48) */
const CACHE_NAME = "nks-harstad-v12-48";
const NAV_TIMEOUT_MS = 3500;
const MAX_RUNTIME_ENTRIES = 80;
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json?v=12.48",
  "./css/styles.css?v=12.48",
  "./css/nks-overrides.css?v=12.48",
  "./js/boot-init.js?v=12.48",
  "./js/translations.js?v=12.48",
  "./js/tawkit-engine.js?v=12.48",
  "./js/site-data.js?v=12.48",
  "./js/auth-admin.js?v=12.48",
  "./js/responsive-media.js?v=12.48",
  "./js/app.js?v=12.48",
  "./js/firebase-sync.js?v=12.48",
  "./images/logo-main.png?v=12.48",
  "./fonts/nks-arabic-regular.woff2?v=12.48",
  "./fonts/nks-latin-regular.woff2?v=12.48"
];

function offlineResponse() {
  return new Response("Offline", {
    status: 503,
    statusText: "Service Unavailable",
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}

function fetchWithTimeout(req, opts, timeoutMs) {
  if (typeof AbortController === "undefined") {
    return fetch(req, opts);
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const finalOpts = Object.assign({}, opts || {}, { signal: ctrl.signal });
  return fetch(req, finalOpts).finally(() => clearTimeout(timer));
}

let _trimTimer = null;
function scheduleCacheTrim() {
  if (_trimTimer) return;
  _trimTimer = setTimeout(() => {
    _trimTimer = null;
    caches.open(CACHE_NAME).then((cache) =>
      cache.keys().then((keys) => {
        if (keys.length <= MAX_RUNTIME_ENTRIES) return;
        const coreSet = new Set(CORE_ASSETS.map((u) => new URL(u, self.location.href).href));
        const evictable = keys.filter((r) => !coreSet.has(r.url));
        const excess = keys.length - MAX_RUNTIME_ENTRIES;
        return Promise.all(evictable.slice(0, excess).map((r) => cache.delete(r)));
      })
    ).catch(() => {});
  }, 1500);
}

function cachePutSafe(req, res) {
  if (!res || !res.ok || res.status !== 200 || res.type === "opaque") return;
  const copy = res.clone();
  caches.open(CACHE_NAME)
    .then((c) => c.put(req, copy))
    .then(() => scheduleCacheTrim())
    .catch(() => {});
}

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
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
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
  if (url.origin !== self.location.origin) return;
  if (/\.(?:mp3|wav|ogg|m4a)$/i.test(url.pathname)) return;
  // Bypass multi-MB PDF brochures so iOS Safari ~50 MB SW cache quota is never exhausted
  if (/\/docs\/[^/]+\.pdf$/i.test(url.pathname)) return;

  // Never cache version.json or live fuel/fx feeds so updates are detected immediately
  if (/(?:^|\/)version\.json$/i.test(url.pathname) || /data\/(?:fuel-prices|fx-rates)\.json$/i.test(url.pathname)) {
    event.respondWith(fetch(req, { cache: "no-store" }).catch(() => offlineResponse()));
    return;
  }

  // 1. Immutable versioned static assets (?v=...) -> Cache-First (0ms repeat mobile open)
  const isVersionedImmutable = url.searchParams.has("v")
    && /\.(?:js|css|woff2|webp|png|jpg|jpeg|svg|json)$/i.test(url.pathname);
  if (isVersionedImmutable) {
    event.respondWith(
      caches.match(req).then((hit) => {
        if (hit) return hit;
        return fetch(req).then((res) => {
          cachePutSafe(req, res);
          return res;
        }).catch(() => offlineResponse());
      })
    );
    return;
  }

  // 2. HTML navigations -> Network-First with fast 3.5s timeout fallback to cache (beats lie-fi/tunnels)
  const isNavHtml = req.mode === "navigate" || /\.html$/i.test(url.pathname) || url.pathname === "/";
  if (isNavHtml) {
    event.respondWith(
      fetchWithTimeout(req, { cache: "no-cache" }, NAV_TIMEOUT_MS)
        .then((res) => {
          cachePutSafe(req, res);
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => hit || caches.match("./index.html") || offlineResponse())
        )
    );
    return;
  }

  // 3. Unversioned local images/fonts/static assets -> Stale-While-Revalidate (instant paint + silent refresh)
  const isStaticMedia = /\.(?:webp|png|jpg|jpeg|svg|woff2|ico)$/i.test(url.pathname);
  if (isStaticMedia) {
    event.respondWith(
      caches.match(req).then((hit) => {
        const netPromise = fetch(req).then((res) => {
          cachePutSafe(req, res);
          return res;
        }).catch(() => hit || offlineResponse());
        return hit || netPromise;
      })
    );
    return;
  }

  // 4. Default Network-First fallback for remaining same-origin resources
  event.respondWith(
    fetch(req, { cache: "no-cache" })
      .then((res) => {
        cachePutSafe(req, res);
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || offlineResponse()))
  );
});
