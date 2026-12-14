/* Nor Kultursenter Harstad — Service Worker Registration (CSP-safe) */
(function () {
  if ("serviceWorker" in navigator && /^https?:$/i.test(location.protocol)) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js?v=10.87").catch(function () {});
    });
  }
})();
