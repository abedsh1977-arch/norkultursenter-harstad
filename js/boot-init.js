/* Nor Kultursenter — Early RTL/LTR, Language & Auto/Dark/Light Theme Boot (CSP-safe, zero FOUC) */
(function () {
  try {
    var l = localStorage.getItem("nks_lang");
    if (l && /^(nb|en|ar|ur|fa|ps|so|tr|ku)$/.test(l)) {
      document.documentElement.lang = l;
      document.documentElement.dir = (l === "ar" || l === "ur" || l === "fa" || l === "ps") ? "rtl" : "ltr";
    }
    var pref = localStorage.getItem("nks_theme") || "auto";
    var isDark = pref === "dark" || (pref === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme-pref", (pref === "dark" || pref === "light") ? pref : "auto");
  } catch (e) {}
})();
