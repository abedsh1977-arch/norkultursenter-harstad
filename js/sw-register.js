/* Nor Kultursenter — Auto-Update SW Registration, 9-Language Instant Update Bar & Cache Guard (v12.81, CSP-safe) */
(function () {
  const APP_VERSION = "12.81";
  const RELOAD_GUARD_KEY = "nks_sw_reloaded_v";
  let reloading = false;
  let pendingWorker = null;

  const SW_UPD_UI_9 = {
    nb: { msg: "✨ En ny versjon av appen er klar!", btn: "Oppdater nå", close: "Lukk" },
    en: { msg: "✨ A new version of the app is ready!", btn: "Update now", close: "Close" },
    ar: { msg: "✨ يتوفر تحديث جديد للتطبيق الآن!", btn: "تحديث فوري", close: "إغلاق" },
    so: { msg: "✨ Nooc cusub oo app-ka ah ayaa diyaar ah!", btn: "Cusbooneysii hadda", close: "Xir" },
    tr: { msg: "✨ Uygulamanın yeni sürümü hazır!", btn: "Şimdi güncelle", close: "Kapat" },
    ku: { msg: "✨ Guhertoyeke nû ya sepanê amade ye!", btn: "Niha nû bike", close: "Bigire" },
    ur: { msg: "✨ ایپ کا نیا ورژن دستیاب ہے!", btn: "ابھی اپ ڈیٹ کریں", close: "بند کریں" },
    fa: { msg: "✨ نسخه جدید برنامه آماده است!", btn: "به‌روزرسانی فوری", close: "بستن" },
    ps: { msg: "✨ د اپلیکیشن نوې نسخه چمتو ده!", btn: "اوس تازه کړئ", close: "تړل" }
  };

  function getActiveLang() {
    try {
      const l = document.documentElement.lang || localStorage.getItem("nks_lang") || "nb";
      return SW_UPD_UI_9[l] ? l : "nb";
    } catch (e) { return "nb"; }
  }

  function triggerSingleCleanReload(targetVer) {
    if (reloading) return;
    try {
      const guardVal = String(targetVer || APP_VERSION);
      if (sessionStorage.getItem(RELOAD_GUARD_KEY) === guardVal) return;
      sessionStorage.setItem(RELOAD_GUARD_KEY, guardVal);
    } catch (e) {}
    reloading = true;
    window.location.reload();
  }

  function showInstantUpdateBanner(targetVer, worker) {
    if (worker) pendingWorker = worker;
    if (!document.body || document.getElementById("nks-sw-update-bar")) return;
    const ui = SW_UPD_UI_9[getActiveLang()] || SW_UPD_UI_9.nb;
    const bar = document.createElement("div");
    bar.id = "nks-sw-update-bar";
    bar.className = "nks-sw-update-bar";
    bar.setAttribute("role", "status");
    bar.setAttribute("aria-live", "polite");

    const msg = document.createElement("span");
    msg.className = "nks-sw-upd-msg";
    msg.textContent = ui.msg;

    const acts = document.createElement("div");
    acts.className = "nks-sw-upd-acts";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nks-sw-upd-btn";
    btn.id = "btn-nks-sw-update-now";
    btn.textContent = ui.btn;
    btn.addEventListener("click", function () {
      btn.disabled = true;
      if (pendingWorker) {
        try { pendingWorker.postMessage({ type: "SKIP_WAITING" }); } catch (e) {}
      }
      if ("caches" in window) {
        caches.keys().then((ks) => Promise.all(ks.map((k) => caches.delete(k)))).finally(() => {
          triggerSingleCleanReload(targetVer || String(Date.now()));
        });
      } else {
        triggerSingleCleanReload(targetVer || String(Date.now()));
      }
    });

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "nks-sw-upd-close";
    closeBtn.setAttribute("aria-label", ui.close);
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", function () {
      if (bar.parentNode) bar.parentNode.removeChild(bar);
    });

    acts.appendChild(btn);
    acts.appendChild(closeBtn);
    bar.appendChild(msg);
    bar.appendChild(acts);
    document.body.appendChild(bar);
  }

  async function forceRefreshCache() {
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ("serviceWorker" in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      try { sessionStorage.removeItem(RELOAD_GUARD_KEY); } catch (e) {}
    } catch (e) {}
    const u = new URL(window.location.href);
    u.searchParams.set("_refresh", String(Date.now()));
    window.location.replace(u.toString());
  }

  window.NKS_FORCE_REFRESH_CACHE = forceRefreshCache;

  function checkRemoteVersion() {
    if (!/^https?:$/i.test(location.protocol)) return;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const tmr = ctrl ? setTimeout(() => ctrl.abort(), 5000) : null;
    fetch("version.json?t=" + Date.now(), ctrl ? { cache: "no-store", signal: ctrl.signal } : { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const remoteVer = data && data.version ? String(data.version).trim() : "";
        if (remoteVer && remoteVer !== APP_VERSION) {
          showInstantUpdateBanner(remoteVer, pendingWorker);
        }
      })
      .catch(() => {})
      .finally(() => { if (tmr) clearTimeout(tmr); });
  }

  if ("serviceWorker" in navigator && /^https?:$/i.test(location.protocol)) {
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      triggerSingleCleanReload(APP_VERSION);
    });

    function initServiceWorkerRegistration() {
      navigator.serviceWorker.register("sw.js?v=12.81", { updateViaCache: "none" })
        .then(function (reg) {
          if (reg && reg.waiting) {
            showInstantUpdateBanner("waiting", reg.waiting);
          }
          if (reg) {
            reg.addEventListener("updatefound", function () {
              const nw = reg.installing;
              if (!nw) return;
              nw.addEventListener("statechange", function () {
                if (nw.state === "installed" && navigator.serviceWorker.controller) {
                  showInstantUpdateBanner("installed", nw);
                }
              });
            });
            try { reg.update(); } catch (e) {}
          }
        })
        .catch(function () {});

      setTimeout(checkRemoteVersion, 1600);
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") checkRemoteVersion();
      });
    }
    if (document.readyState === "complete") {
      initServiceWorkerRegistration();
    } else {
      window.addEventListener("load", initServiceWorkerRegistration, { once: true });
    }
  }
})();
