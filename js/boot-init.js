/* Nor Kultursenter — Early RTL/LTR, Language, Auto/Dark/Light Theme, Non-Blocking Fonts & Idle Boot (v12.81) */
(function () {
  try {
    var l = localStorage.getItem("nks_lang");
    if (!l || !/^(nb|en|ar|ur|fa|ps|so|tr|ku)$/.test(l)) l = "nb";
    document.documentElement.lang = l;
    document.documentElement.dir = (l === "ar" || l === "ur" || l === "fa" || l === "ps") ? "rtl" : "ltr";
    var isRtlScript = (l === "ar" || l === "ur" || l === "fa" || l === "ps");
    try {
      var fp = document.createElement("link");
      fp.rel = "preload";
      fp.as = "font";
      fp.type = "font/woff2";
      fp.crossOrigin = "anonymous";
      fp.href = isRtlScript ? "fonts/nks-arabic-regular.woff2?v=12.81" : "fonts/nks-latin-regular.woff2?v=12.81";
      document.head.appendChild(fp);
    } catch (e) {}
    var wmMap = {"ar": {"file": "ar", "ar": 6.068}, "ur": {"file": "ur", "ar": 5.443}, "fa": {"file": "fa", "ar": 6.943}, "ps": {"file": "ps", "ar": 6.773}, "nb": {"file": "latin", "ar": 9.909}, "en": {"file": "latin", "ar": 9.909}, "so": {"file": "latin", "ar": 9.909}, "tr": {"file": "latin", "ar": 9.909}, "ku": {"file": "latin", "ar": 9.909}};
    var cgAr = {"ar": 1.8, "nb": 2.043, "en": 1.529, "so": 1.95, "tr": 1.614, "ku": 3.957, "ur": 1.943, "fa": 2.129, "ps": 2.0};
    var eidAr = {"ar": 2.269, "nb": 1.856, "en": 2.8, "so": 3.45, "tr": 1.994, "ku": 3.619, "ur": 2.294, "fa": 2.112, "ps": 2.5};
    var wm = wmMap[l] || wmMap.nb;
    var rootStyle = document.documentElement.style;
    rootStyle.setProperty("--nks-wm-url", "url('../images/wordmark-" + wm.file + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-wm-ar", String(wm.ar));
    rootStyle.setProperty("--nks-callig-url", "url('../images/callig-ramadan-" + l + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-callig-ar", String(cgAr[l] || 1.8));
    var nyAr = {"ar": 3.331, "nb": 2.061, "en": 2.45, "so": 2.65, "tr": 1.611, "ku": 2.025, "ur": 1.35, "fa": 1.296, "ps": 1.861};
    var maiAr = {"ar": 3.425, "nb": 2.468, "en": 2.311, "so": 2.343, "tr": 2.393, "ku": 2.364, "ur": 1.396, "fa": 1.607, "ps": 1.829};
    rootStyle.setProperty("--nks-eid-callig-url", "url('../images/callig-eid-" + l + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-eid-callig-ar", String(eidAr[l] || 2.27));
    rootStyle.setProperty("--nks-ny-callig-url", "url('../images/callig-newyear-" + l + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-ny-callig-ar", String(nyAr[l] || 3.4));
    rootStyle.setProperty("--nks-mai-callig-url", "url('../images/callig-17mai-" + l + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-mai-callig-ar", String(maiAr[l] || 3.5));
    var hijriAr = {"ar": 1.514, "ur": 1.289, "fa": 1.193, "ps": 2.486, "nb": 1.968, "en": 2.439, "so": 2.396, "tr": 2.532, "ku": 2.407};
    rootStyle.setProperty("--nks-hijri-callig-url", "url('../images/callig-hijri-" + l + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-hijri-callig-ar", String(hijriAr[l] || 5.8));
    var israAr = {"ar": 1.079, "ur": 2.761, "fa": 3.346, "ps": 2.65, "nb": 2.143, "en": 2.143, "so": 2.418, "tr": 2.65, "ku": 2.546};
    rootStyle.setProperty("--nks-isra-callig-url", "url('../images/callig-isra-" + l + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-isra-callig-ar", String(israAr[l] || 7.2));
    var shabanAr = {"ar": 1.443, "ur": 2.632, "fa": 1.882, "ps": 2.65, "nb": 1.846, "en": 2.554, "so": 2.161, "tr": 2.65, "ku": 2.486};
    rootStyle.setProperty("--nks-shaban-callig-url", "url('../images/callig-shaban-" + l + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-shaban-callig-ar", String(shabanAr[l] || 7.2));
    var mawlidAr = {"ar": 1.3, "ur": 2.289, "fa": 2.15, "ps": 2.268, "nb": 1.939, "en": 1.939, "so": 2.186, "tr": 2.65, "ku": 2.65};
    rootStyle.setProperty("--nks-mawlid-callig-url", "url('../images/callig-mawlid-" + l + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-mawlid-callig-ar", String(mawlidAr[l] || 7.2));
    var ashuraAr = {"ar": 1.539, "ur": 2.279, "fa": 3.114, "ps": 2.461, "nb": 2.65, "en": 2.65, "so": 2.504, "tr": 2.65, "ku": 2.65};
    rootStyle.setProperty("--nks-ashura-callig-url", "url('../images/callig-ashura-" + l + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-ashura-callig-ar", String(ashuraAr[l] || 7.5));
    var nordlysAr = {"ar": 2.425, "nb": 1.711, "en": 1.779, "so": 2.214, "tr": 1.596, "ku": 1.861, "ur": 2.211, "fa": 2.211, "ps": 3.382};
    rootStyle.setProperty("--nks-nordlys-callig-url", "url('../images/callig-nordlys-" + l + ".webp?v=12.81')");
    rootStyle.setProperty("--nks-nordlys-callig-ar", String(nordlysAr[l] || 3.2));
    var pref = localStorage.getItem("nks_theme") || "auto";
    try {
      var ppFlag = localStorage.getItem("nks_pure_palette");
      var rawCfg = ppFlag === null ? (localStorage.getItem("nks_harstad_v10_store") || "") : "";
      if (ppFlag === "1" || (rawCfg && rawCfg.indexOf('"siteThemePurePalette":true') !== -1)) {
        document.documentElement.classList.add("is-nks-pure-palette");
      }
    } catch (e) {}
    var isDark = pref === "dark" || (pref === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme-pref", (pref === "dark" || pref === "light") ? pref : "auto");
    try {
      var stForTone = localStorage.getItem("nks_season_theme") || "off";
      var lightHdrSet = { pearl_gold:1, sage_zellige:1, eid_rosegold:1, national_17mai_ivory:1, new_year_pearl:1, hijri_quds_sandstone:1, isra_rock_pearl:1, shaban_moonlight_silk:1, mawlid_madinah_pearl:1, eid_adha_arafah_pearl:1, ashura_parchment_calm:1 };
      var isLightHdrBoot = (!isDark && !!lightHdrSet[stForTone]);
      document.documentElement.setAttribute("data-nks-hdr-tone", isLightHdrBoot ? "light" : "dark");
      var cachedStatusBg = localStorage.getItem("nks_status_bg");
      var bootStatusBg = (cachedStatusBg && /^#[0-9a-f]{6}$/i.test(cachedStatusBg)) ? cachedStatusBg : (isDark ? "#081829" : "#0b2239");
      rootStyle.setProperty("--nks-status-bg", bootStatusBg);
      var bootMetaTc = document.querySelector('meta[name="theme-color"]');
      if (bootMetaTc) bootMetaTc.setAttribute("content", bootStatusBg);
      var bootMetaSb = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
      if (bootMetaSb) bootMetaSb.setAttribute("content", isLightHdrBoot ? "default" : "black");
    } catch (e) {}
    var stCache = localStorage.getItem("nks_season_theme");
    if (stCache && stCache !== "off" && /^[a-z0-9_]+$/.test(stCache) && !document.getElementById("nks-seasonal-css")) {
      var sl = document.createElement("link");
      sl.id = "nks-seasonal-css";
      sl.rel = "stylesheet";
      sl.href = "css/nks-seasonal-themes.css?v=12.81";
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

  function ensureModalsCssLink() {
    try {
      if (document.getElementById("nks-modals-css")) return;
      var lnk = document.createElement("link");
      lnk.id = "nks-modals-css";
      lnk.rel = "stylesheet";
      lnk.href = "css/nks-modals.css?v=12.81";
      var ov = document.querySelector('link[href*="css/nks-overrides.css"]');
      if (ov && ov.parentNode) ov.insertAdjacentElement("afterend", lnk);
      else document.head.appendChild(lnk);
    } catch (e) {}
  }
  window.NKS_ENSURE_MODALS_CSS = ensureModalsCssLink;

  function ensurePrintDocsCssLink() {
    try {
      if (document.getElementById("nks-print-docs-css")) return;
      var lnk = document.createElement("link");
      lnk.id = "nks-print-docs-css";
      lnk.rel = "stylesheet";
      lnk.media = "print";
      lnk.href = "css/print-docs.css?v=12.81";
      document.head.appendChild(lnk);
    } catch (e) {}
  }
  window.NKS_ENSURE_PRINT_DOCS_CSS = ensurePrintDocsCssLink;
  window.addEventListener("beforeprint", ensurePrintDocsCssLink);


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
    injectScriptOnce("nks-sw-register-script", "js/sw-register.js?v=12.81");
    // Idle-load PWA install helper off critical mobile boot path
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(function () {
        ensureModalsCssLink();
        injectScriptOnce("nks-wisdom-pack-script", "js/i18n/wisdom-pack.js?v=12.81");
        injectScriptOnce("nks-pwa-install-script", "js/pwa-install.js?v=12.81");
      }, { timeout: 2200 });
    } else {
      setTimeout(function () {
        ensureModalsCssLink();
        injectScriptOnce("nks-wisdom-pack-script", "js/i18n/wisdom-pack.js?v=12.81");
        injectScriptOnce("nks-pwa-install-script", "js/pwa-install.js?v=12.81");
      }, 1400);
    }
  }, { once: true });
})();
