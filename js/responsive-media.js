/* ==========================================================================
   NOR KULTURSENTER HARSTAD — RESPONSIVE WEBP, NETWORK-AWARE MEDIA & JSON-LD (v10.99)
   - Automatically serves device-appropriate WebP sizes (480w / 960w / 1600w)
   - Detects Save-Data & slow mobile networks (2G/3G) to prefer lightweight 480w WebP
   - Injects Schema.org JSON-LD (Mosque + NGO + Harstad Address) CSP-safely
   ========================================================================== */
(function () {
  const VER = "?v=11.38";
  const MEDIA_MAP = {"images/activity-family.jpg": {"w": 1280, "h": 720, "v": [[480, "images/responsive/activity-family-480w.webp"], [960, "images/responsive/activity-family-960w.webp"], [1280, "images/responsive/activity-family-1280w.webp"]]}, "images/activity-family.png": {"w": 1200, "h": 750, "v": [[480, "images/responsive/activity-family-480w.webp"], [960, "images/responsive/activity-family-960w.webp"], [1200, "images/responsive/activity-family-1200w.webp"]]}, "images/activity-quran.png": {"w": 1200, "h": 750, "v": [[480, "images/responsive/activity-quran-480w.webp"], [960, "images/responsive/activity-quran-960w.webp"], [1200, "images/responsive/activity-quran-1200w.webp"]]}, "images/activity-school.jpg": {"w": 1280, "h": 720, "v": [[480, "images/responsive/activity-school-480w.webp"], [960, "images/responsive/activity-school-960w.webp"], [1280, "images/responsive/activity-school-1280w.webp"]]}, "images/activity-women.jpg": {"w": 1280, "h": 720, "v": [[480, "images/responsive/activity-women-480w.webp"], [960, "images/responsive/activity-women-960w.webp"], [1280, "images/responsive/activity-women-1280w.webp"]]}, "images/activity-women.png": {"w": 1200, "h": 750, "v": [[480, "images/responsive/activity-women-480w.webp"], [960, "images/responsive/activity-women-960w.webp"], [1200, "images/responsive/activity-women-1200w.webp"]]}, "images/activity-youth.jpg": {"w": 1280, "h": 720, "v": [[480, "images/responsive/activity-youth-480w.webp"], [960, "images/responsive/activity-youth-960w.webp"], [1280, "images/responsive/activity-youth-1280w.webp"]]}, "images/activity-youth.png": {"w": 1200, "h": 750, "v": [[480, "images/responsive/activity-youth-480w.webp"], [960, "images/responsive/activity-youth-960w.webp"], [1200, "images/responsive/activity-youth-1200w.webp"]]}, "images/building-exterior.png": {"w": 1800, "h": 900, "v": [[480, "images/responsive/building-exterior-480w.webp"], [960, "images/responsive/building-exterior-960w.webp"], [1600, "images/responsive/building-exterior-1600w.webp"]]}, "images/greeting-condolence.jpg": {"w": 800, "h": 500, "v": [[480, "images/responsive/greeting-condolence-480w.webp"], [800, "images/responsive/greeting-condolence-800w.webp"]]}, "images/greeting-eid.jpg": {"w": 800, "h": 500, "v": [[480, "images/responsive/greeting-eid-480w.webp"], [800, "images/responsive/greeting-eid-800w.webp"]]}, "images/greeting-marriage.jpg": {"w": 800, "h": 500, "v": [[480, "images/responsive/greeting-marriage-480w.webp"], [800, "images/responsive/greeting-marriage-800w.webp"]]}, "images/mosque-community.jpg": {"w": 576, "h": 1024, "v": [[480, "images/responsive/mosque-community-480w.webp"], [576, "images/responsive/mosque-community-576w.webp"]]}, "images/mosque-exterior.jpg": {"w": 520, "h": 540, "v": [[480, "images/responsive/mosque-exterior-480w.webp"]]}, "images/mosque-hall-1.jpg": {"w": 704, "h": 483, "v": [[480, "images/responsive/mosque-hall-1-480w.webp"], [704, "images/responsive/mosque-hall-1-704w.webp"]]}, "images/mosque-hall-2.jpg": {"w": 1024, "h": 576, "v": [[480, "images/responsive/mosque-hall-2-480w.webp"], [960, "images/responsive/mosque-hall-2-960w.webp"]]}, "images/mosque-hall-3.jpg": {"w": 576, "h": 1024, "v": [[480, "images/responsive/mosque-hall-3-480w.webp"], [576, "images/responsive/mosque-hall-3-576w.webp"]]}, "images/news-banner.png": {"w": 1500, "h": 675, "v": [[480, "images/responsive/news-banner-480w.webp"], [960, "images/responsive/news-banner-960w.webp"], [1500, "images/responsive/news-banner-1500w.webp"]]}, "images/rajab.jpg": {"w": 1400, "h": 784, "v": [[480, "images/responsive/rajab-480w.webp"], [960, "images/responsive/rajab-960w.webp"], [1400, "images/responsive/rajab-1400w.webp"]]}};

  function isConstrainedNetwork() {
    try {
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (!conn) return false;
      if (conn.saveData === true) return true;
      if (typeof conn.effectiveType === "string" && /^(?:slow-2g|2g|3g)$/i.test(conn.effectiveType)) return true;
    } catch {}
    return false;
  }

  function normalizeImgKey(src) {
    return String(src || "").trim().split("?")[0].split("#")[0].replace(/^\.\//, "");
  }

  function getBestSrc(rawSrc, preferSmall) {
    const key = normalizeImgKey(rawSrc);
    const meta = MEDIA_MAP[key];
    if (!meta || !Array.isArray(meta.v) || !meta.v.length) return rawSrc;
    const constrained = preferSmall || isConstrainedNetwork() || (typeof window !== "undefined" && window.innerWidth <= 540);
    const pick = constrained ? meta.v[0] : (meta.v[1] || meta.v[0]);
    return pick[1] + VER;
  }

  function buildImgAttrs(rawSrc, sizesAttr, opts) {
    const options = opts || {};
    const key = normalizeImgKey(rawSrc);
    const meta = MEDIA_MAP[key];
    const constrained = isConstrainedNetwork();
    const esc = (window.NKS_UTILS && window.NKS_UTILS.escapeHtml) || (s => String(s || "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" })[c]));

    if (!meta || !Array.isArray(meta.v) || !meta.v.length) {
      const wAttr = options.width ? ` width="${options.width}"` : "";
      const hAttr = options.height ? ` height="${options.height}"` : "";
      const ld = options.eager ? (constrained ? "" : ' fetchpriority="high"') : ' loading="lazy"';
      return `src="${esc(rawSrc)}" decoding="async"${ld}${wAttr}${hAttr}`;
    }

    const bestSrc = constrained ? (meta.v[0][1] + VER) : ((meta.v[1] || meta.v[0])[1] + VER);
    const srcsetStr = constrained
      ? `${meta.v[0][1] + VER} ${meta.v[0][0]}w`
      : meta.v.map(([w, path]) => `${path + VER} ${w}w`).join(", ");
    const sizesVal = sizesAttr || "(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 680px";
    const loadingAttr = (options.eager && !constrained) ? ' fetchpriority="high"' : ' loading="lazy"';
    return `src="${esc(bestSrc)}" srcset="${esc(srcsetStr)}" sizes="${esc(sizesVal)}" width="${meta.w}" height="${meta.h}" decoding="async"${loadingAttr}`;
  }

  function injectLocalSeoSchema() {
    try {
      if (document.getElementById("nks-jsonld-schema")) return;
      const schema = {
        "@context": "https://schema.org",
        "@type": ["Mosque", "NGO"],
        "name": "Nor Kultursenter Harstad",
        "alternateName": "مركز نور الثقافي هارستاد",
        "url": "https://norkultursenter.no/",
        "logo": "https://norkultursenter.no/images/icon-512.png?v=11.38",
        "image": "https://norkultursenter.no/images/responsive/mosque-exterior-480w.webp?v=11.38",
        "email": "mailto:post@norkultursenter.no",
        "taxID": "995361485",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Strandgata 19",
          "postalCode": "9405",
          "addressLocality": "Harstad",
          "addressRegion": "Troms",
          "addressCountry": "NO"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 68.7983,
          "longitude": 16.5416
        },
        "areaServed": {
          "@type": "City",
          "name": "Harstad"
        },
        "inLanguage": ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"]
      };
      const s = document.createElement("script");
      s.id = "nks-jsonld-schema";
      s.type = "application/ld+json";
      s.textContent = JSON.stringify(schema);
      document.head.appendChild(s);
    } catch {}
  }

  window.NKS_MEDIA = {
    isConstrainedNetwork,
    getBestSrc,
    buildImgAttrs,
    MEDIA_MAP
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectLocalSeoSchema);
  } else {
    injectLocalSeoSchema();
  }
})();
