/* Nor Kultursenter — Early RTL/LTR, Language, Auto/Dark/Light Theme, Non-Blocking Fonts & Idle Boot (v12.43) */
(function () {
  try {
    var l = localStorage.getItem("nks_lang");
    if (!l || !/^(nb|en|ar|ur|fa|ps|so|tr|ku)$/.test(l)) l = "nb";
    document.documentElement.lang = l;
    document.documentElement.dir = (l === "ar" || l === "ur" || l === "fa" || l === "ps") ? "rtl" : "ltr";
    var wmMap = {"ar": {"file": "ar", "ar": 6.068}, "ur": {"file": "ur", "ar": 5.443}, "fa": {"file": "fa", "ar": 6.943}, "ps": {"file": "ps", "ar": 6.773}, "nb": {"file": "latin", "ar": 9.909}, "en": {"file": "latin", "ar": 9.909}, "so": {"file": "latin", "ar": 9.909}, "tr": {"file": "latin", "ar": 9.909}, "ku": {"file": "latin", "ar": 9.909}};
    var cgAr = {"ar": 1.8, "nb": 2.043, "en": 1.529, "so": 1.95, "tr": 1.614, "ku": 3.957, "ur": 1.943, "fa": 2.129, "ps": 2.0};
    var eidAr = {"ar": 2.269, "nb": 1.856, "en": 2.8, "so": 3.45, "tr": 1.994, "ku": 3.619, "ur": 2.294, "fa": 2.112, "ps": 2.5};
    var wm = wmMap[l] || wmMap.nb;
    var rootStyle = document.documentElement.style;
    rootStyle.setProperty("--nks-wm-url", "url('../images/wordmark-" + wm.file + ".webp?v=12.43')");
    rootStyle.setProperty("--nks-wm-ar", String(wm.ar));
    rootStyle.setProperty("--nks-callig-url", "url('../images/callig-ramadan-" + l + ".webp?v=12.43')");
    rootStyle.setProperty("--nks-callig-ar", String(cgAr[l] || 1.8));
    var nyAr = {"ar": 3.331, "nb": 4.0, "en": 4.0, "so": 4.0, "tr": 4.0, "ku": 4.0, "ur": 3.2, "fa": 3.138, "ps": 4.0};
    var maiAr = {"ar": 3.425, "nb": 4.0, "en": 4.0, "so": 4.0, "tr": 4.0, "ku": 4.0, "ur": 4.0, "fa": 3.913, "ps": 4.0};
    rootStyle.setProperty("--nks-eid-callig-url", "url('../images/callig-eid-" + l + ".webp?v=12.43')");
    rootStyle.setProperty("--nks-eid-callig-ar", String(eidAr[l] || 2.27));
    rootStyle.setProperty("--nks-ny-callig-url", "url('../images/callig-newyear-" + l + ".webp?v=12.43')");
    rootStyle.setProperty("--nks-ny-callig-ar", String(nyAr[l] || 3.4));
    rootStyle.setProperty("--nks-mai-callig-url", "url('../images/callig-17mai-" + l + ".webp?v=12.43')");
    rootStyle.setProperty("--nks-mai-callig-ar", String(maiAr[l] || 3.5));
    var hijriAr = {"ar": 6.656, "ur": 4.706, "fa": 8.544, "ps": 8.387, "nb": 13.181, "en": 12.769, "so": 13.406, "tr": 13.287, "ku": 11.944};
    rootStyle.setProperty("--nks-hijri-callig-url", "url('../images/callig-hijri-" + l + ".webp?v=12.43')");
    rootStyle.setProperty("--nks-hijri-callig-ar", String(hijriAr[l] || 5.8));
    var israAr = {"ar": 7.138, "ur": 4.225, "fa": 7.644, "ps": 7.581, "nb": 7.825, "en": 8.625, "so": 11.675, "tr": 10.694, "ku": 8.206};
    rootStyle.setProperty("--nks-isra-callig-url", "url('../images/callig-isra-" + l + ".webp?v=12.43')");
    rootStyle.setProperty("--nks-isra-callig-ar", String(israAr[l] || 7.2));
    var shabanAr = {"ar": 7.131, "ur": 5.544, "fa": 7.044, "ps": 6.912, "nb": 8.156, "en": 8.919, "so": 11.4, "tr": 12.269, "ku": 8.731};
    rootStyle.setProperty("--nks-shaban-callig-url", "url('../images/callig-shaban-" + l + ".webp?v=12.43')");
    rootStyle.setProperty("--nks-shaban-callig-ar", String(shabanAr[l] || 7.2));
    var mawlidAr = {"ar": 5.969, "ur": 3.913, "fa": 8.012, "ps": 7.1, "nb": 12.787, "en": 9.294, "so": 12.281, "tr": 12.775, "ku": 11.144};
    rootStyle.setProperty("--nks-mawlid-callig-url", "url('../images/callig-mawlid-" + l + ".webp?v=12.43')");
    rootStyle.setProperty("--nks-mawlid-callig-ar", String(mawlidAr[l] || 7.2));
    var ashuraAr = {"ar": 8.25, "ur": 6.206, "fa": 8.306, "ps": 6.95, "nb": 12.6, "en": 12.131, "so": 11.525, "tr": 10.369, "ku": 11.456};
    rootStyle.setProperty("--nks-ashura-callig-url", "url('../images/callig-ashura-" + l + ".webp?v=12.43')");
    rootStyle.setProperty("--nks-ashura-callig-ar", String(ashuraAr[l] || 7.5));
    var pref = localStorage.getItem("nks_theme") || "auto";
    var isDark = pref === "dark" || (pref === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme-pref", (pref === "dark" || pref === "light") ? pref : "auto");
    var stCache = localStorage.getItem("nks_season_theme");
    if (stCache && stCache !== "off" && /^[a-z0-9_]+$/.test(stCache) && !document.getElementById("nks-seasonal-css")) {
      var sl = document.createElement("link");
      sl.id = "nks-seasonal-css";
      sl.rel = "stylesheet";
      sl.href = "css/nks-seasonal-themes.css?v=12.43";
      document.head.appendChild(sl);
    }
  } catch (e) {}
})();

// v12.11 Phase 2: Non-blocking Google Fonts enhancement + idle script offloading (CSP-safe, zero inline handlers)
(function loadDeferredBootEnhancements() {
  function injectGoogleFonts() {
    try {
      if (document.getElementById("nks-gfonts-css")) return;
      var gf = document.createElement("link");
      gf.id = "nks-gfonts-css";
      gf.rel = "stylesheet";
      gf.href = "https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=Cairo:wght@700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
      document.head.appendChild(gf);
    } catch (e) {}
  }

  function injectScriptOnce(id, src) {
    try {
      if (document.getElementById(id)) return;
      var s = document.createElement("script");
      s.id = id;
      s.src = src;
      s.defer = true;
      document.body.appendChild(s);
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectGoogleFonts, { once: true });
  } else {
    injectGoogleFonts();
  }

  window.addEventListener("load", function () {
    // Register Service Worker off critical path immediately after load
    injectScriptOnce("nks-sw-register-script", "js/sw-register.js?v=12.43");
    // Idle-load PWA install helper off critical mobile boot path
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(function () {
        injectScriptOnce("nks-wisdom-pack-script", "js/i18n/wisdom-pack.js?v=12.43");
        injectScriptOnce("nks-pwa-install-script", "js/pwa-install.js?v=12.43");
      }, { timeout: 2200 });
    } else {
      setTimeout(function () {
        injectScriptOnce("nks-wisdom-pack-script", "js/i18n/wisdom-pack.js?v=12.43");
        injectScriptOnce("nks-pwa-install-script", "js/pwa-install.js?v=12.43");
      }, 1400);
    }
  }, { once: true });
})();
