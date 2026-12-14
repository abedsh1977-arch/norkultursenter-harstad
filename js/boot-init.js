/* Nor Kultursenter Harstad — Early RTL/LTR & Language Boot (CSP-safe, no unsafe-inline) */
(function () {
  try {
    var l = localStorage.getItem("nks_lang");
    if (l && /^(nb|en|ar|ur|fa|ps|so|tr|ku)$/.test(l)) {
      document.documentElement.lang = l;
      document.documentElement.dir = (l === "ar" || l === "ur" || l === "fa" || l === "ps") ? "rtl" : "ltr";
    }
  } catch (e) {}
})();
