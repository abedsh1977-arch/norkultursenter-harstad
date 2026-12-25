/* Nor Kultursenter — Early RTL/LTR, Language, Auto/Dark/Light Theme & Wordmark/Calligraphy Vars (v12.09) */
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
    rootStyle.setProperty("--nks-wm-url", "url('../images/wordmark-" + wm.file + ".webp?v=12.09')");
    rootStyle.setProperty("--nks-wm-ar", String(wm.ar));
    rootStyle.setProperty("--nks-callig-url", "url('../images/callig-ramadan-" + l + ".webp?v=12.09')");
    rootStyle.setProperty("--nks-callig-ar", String(cgAr[l] || 1.8));
    rootStyle.setProperty("--nks-eid-callig-url", "url('../images/callig-eid-" + l + ".webp?v=12.09')");
    rootStyle.setProperty("--nks-eid-callig-ar", String(eidAr[l] || 2.27));
    var pref = localStorage.getItem("nks_theme") || "auto";
    var isDark = pref === "dark" || (pref === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme-pref", (pref === "dark" || pref === "light") ? pref : "auto");
    var stCache = localStorage.getItem("nks_season_theme");
    if (stCache && stCache !== "off" && /^[a-z_]+$/.test(stCache) && !document.getElementById("nks-seasonal-css")) {
      var sl = document.createElement("link");
      sl.id = "nks-seasonal-css";
      sl.rel = "stylesheet";
      sl.href = "css/nks-seasonal-themes.css?v=12.09";
      document.head.appendChild(sl);
    }
  } catch (e) {}
})();

// v12.09: Idle-load js/pwa-install.js off the critical initial mobile render path
(function loadPwaInstallOnIdle() {
  function inject() {
    if (document.getElementById("nks-pwa-install-script")) return;
    var s = document.createElement("script");
    s.id = "nks-pwa-install-script";
    s.src = "js/pwa-install.js?v=12.09";
    s.defer = true;
    document.body.appendChild(s);
  }
  window.addEventListener("load", function () {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(inject, { timeout: 2200 });
    } else {
      setTimeout(inject, 1400);
    }
  }, { once: true });
})();
