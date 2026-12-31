/* ==========================================================================
   NOR KULTURSENTER — MAIN FRONTEND ENGINE (v10)
   - Full 7-Language UI Engine (nb, en, ar, ur, so, tr, ku) with RTL/LTR
   - Live Digital Clock (Europe/Oslo) & Tawkit Prayer Times + Countdown
   - Live Weather for Harstad (MET Norway / Yr.no Nordic model via CORS-safe API)
   - Live NOK Exchange Rates (USD / EUR)
   - News Ticker (50% white transparent, date-filtered, 7-language)
   - Main Hero Carousel (40s interval, max 6 slides) + Daily Wisdom / Ayah Box
   - Fixed 6 Home News Cards + Full Searchable Archive Modal
   - Editorial Article View (Inline Images, Watermark, PDF, Formatted Print)
   - Single-Page A4 Printable Monthly Prayer Timetable (with Logo & Month)
   - Quran School + Knight of the Month ("فارس الشهر") + Archive
   - Photo Gallery (6 Categories) + Video Gallery
   - Verbatim Bylaws with Chapter Filter & Toggle Original Norwegian
   - BankID-First Membership Portal (18+ Family Member Rule via DDMMYY + Withdrawal)
   ========================================================================== */
(function () {
  window.__NKS_VER_APP = "12.84";
  const U = window.NKS_UTILS;
  const S = window.NKS_STORE;
  const safeMediaUrl = (u, fb) => (U && typeof U.safeMediaUrl === "function") ? U.safeMediaUrl(u, fb || "") : String(u || fb || "");
  const safeHref = (u, allowPdf) => U.escapeHtml((U && typeof U.sanitizeUrl === "function") ? (U.sanitizeUrl(u, allowPdf) || "#") : String(u || "#"));
  const safeImg = (u, fb) => U.escapeHtml((U && typeof U.safeMediaUrl === "function") ? U.safeMediaUrl(u, fb || "images/mosque-exterior.jpg") : String(u || fb || "images/mosque-exterior.jpg"));
  const respImgAttrs = (u, fb, sizes, opts) => {
    const clean = (U && typeof U.safeMediaUrl === "function") ? U.safeMediaUrl(u, fb || "images/mosque-exterior.jpg") : String(u || fb || "images/mosque-exterior.jpg");
    if (window.NKS_MEDIA && typeof window.NKS_MEDIA.buildImgAttrs === "function") {
      return window.NKS_MEDIA.buildImgAttrs(clean, sizes, opts);
    }
    const o = opts || {};
    return `src="${U.escapeHtml(clean)}" decoding="async"${o.eager ? "" : ' loading="lazy"'}${o.width ? ` width="${o.width}"` : ""}${o.height ? ` height="${o.height}"` : ""}`;
  };
  const safeHtml = (h) => (U && typeof U.sanitizeHtml === "function") ? U.sanitizeHtml(h) : U.escapeHtml(String(h || ""));
  const isRtlLangCode = (l) => l === "ar" || l === "ur" || l === "fa" || l === "ps";
  const NO_FLAG_SVG_GLOBAL = '<img src="images/icon-no-emblem-3d.webp?v=12.84" class="nks-ico-no-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />';
  const maskFnrDisplay = (fnr) => { const c = String(fnr || "").replace(/\D/g, ""); return c.length === 11 ? `${c.slice(0, 6)} •••••` : String(fnr || ""); };

  function stripLeadingEmoji(str) {
    return String(str || "").replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]+/u, "").trim();
  }

  function nksIcoImg(iconKey, cls) {
    return `<img src="images/icon-${iconKey}.png?v=12.84" class="${cls || "nks-ico-inline"}" alt="" width="20" height="20" loading="lazy" />`;
  }

  function getSiteCms() {
    const s = (S && S.get && S.get().settings) || {};
    return (s.siteCms && typeof s.siteCms === "object") ? s.siteCms : {};
  }

  function cmsText(section, key, fallback, lang) {
    const l = lang || currentLang;
    const cms = getSiteCms();
    const ov = cms.textOverrides && cms.textOverrides[section] && cms.textOverrides[section][key];
    if (ov && typeof ov === "object" && ov[l] !== undefined && String(ov[l]).trim() !== "") {
      return String(ov[l]);
    }
    return fallback;
  }

  function mergeUiWithCms(section, baseObj, lang) {
    const l = lang || currentLang;
    const cms = getSiteCms();
    const secOv = cms.textOverrides && cms.textOverrides[section];
    if (!secOv || typeof secOv !== "object") return baseObj;
    const out = { ...baseObj };
    Object.keys(secOv).forEach(k => {
      const m = secOv[k];
      if (m && typeof m === "object" && m[l] !== undefined && String(m[l]).trim() !== "") {
        out[k] = String(m[l]);
      }
    });
    return out;
  }

  function getBrandLogoUrl() {
    const cms = getSiteCms();
    const custom = cms && cms.brandLogo ? U.safeMediaUrl(cms.brandLogo, "") : "";
    return custom || "images/logo-main.png?v=12.84";
  }
  function applyBrandLogoEverywhere() {
    const src = getBrandLogoUrl();
    document.querySelectorAll('img[src*="logo-main.png"], img[data-nks-brand-logo="1"]').forEach((img) => {
      if (img.id === "gallery-lightbox-img") return;
      img.setAttribute("data-nks-brand-logo", "1");
      if (img.getAttribute("src") !== src) img.src = src;
    });
  }

    function getDealsUi(lang) {
    const l = lang || currentLang;
    const full = window.__NKS_MOD_FUEL_DEALS && window.__NKS_MOD_FUEL_DEALS.DEALS_UI;
    const base = Object.assign({}, DEALS_PILL_UI_9[l] || DEALS_PILL_UI_9.nb, (full && (full[l] || full.nb)) || {});
    return mergeUiWithCms("deals", base, l);
  }
  function getFuelUi(lang) {
    const l = lang || currentLang;
    const full = window.__NKS_MOD_FUEL_DEALS && window.__NKS_MOD_FUEL_DEALS.FUEL_UI;
    const base = Object.assign({}, FUEL_PILL_UI_9[l] || FUEL_PILL_UI_9.nb, (full && (full[l] || full.nb)) || {});
    return mergeUiWithCms("fuel", base, l);
  }
  function getHolidaysUi(lang) {
    const l = lang || currentLang;
    const full = window.__NKS_MOD_HOLIDAYS && window.__NKS_MOD_HOLIDAYS.HOLIDAYS_UI;
    const base = Object.assign({}, HOLIDAY_BAR_UI_9[l] || HOLIDAY_BAR_UI_9.nb, (full && (full[l] || full.nb)) || {});
    return mergeUiWithCms("holidays", base, l);
  }
  function getGreetingsUi(lang) {
    const l = lang || currentLang;
    return mergeUiWithCms("greetings", GREETINGS_UI[l] || GREETINGS_UI.nb, l);
  }


  let currentLang = U.getLang();
  let homeNewsCat = "all";
  let archiveNewsCat = "all";
  let archiveNewsYear = "all";
  let archiveQuery = "";
  let galleryMode = "photos";
  let galleryCat = "all";
  let bylawsCat = "all";
  let bylawsShowOriginal = false;
  let aboutActiveTab = "about";
  let archiveYearFilter = "all";
  let archiveCatFilter = "all";
  let wisdomCurrentItem = null;
  let wisdomBag = [];
  let wisdomTimer = null;
  let wisdomPaused = false;
  let heroSlideIdx = 0;
  let heroTimer = null;
  let activeArticleId = null;

  // BankID session state for Membership Portal
  const mdState = {
    bankIdSession: null,
    membershipActionTab: "register",
    membershipChannel: "",
    membershipPaperDoc: "register",
    membershipFillMode: "blank",
    membershipPreviewInNo: false,
    paperPrefillReg: null,
    paperPrefillWd: null,
    familyChildrenDraft: [],
    donateActiveTab: "recurring",
    recurringAmount: 200,
    recurringPurposeKey: "mosque",
    zakatDonatePrefill: null
  };

  // Cached live weather & FX state
  let liveWeather = { temp: null, apparentTemp: null, windSpeed: null, precip: null, isDay: 1, code: null, sunrise: null, sunset: null, isMet: false, loaded: false };
  const FX_CACHE_KEY = "nks_fx_rates_cache_v1";
  let liveFx = { usd: null, eur: null, date: "", source: "", updatedAt: 0 };

  // =========================================================================
  // 1. MODAL & NAVIGATION HELPERS
  // =========================================================================
  function isModalAllowedByVisibility(id) {
    const vis = (S.get().visibility) || {};
    const svcs = vis.services || {};
    const svcMap = {
      "modal-quran-reader": "quranReader",
      "modal-quran-school": "quranSchool",
      "modal-mosque": "mosque",
      "modal-gallery": "gallery",
      "modal-board": "board",
      "modal-about": "about",
      "modal-bylaws": "bylaws",
      "modal-membership": "membership",
      "modal-donate": "donate",
      "modal-deals": "deals",
      "modal-encyclopedia": "encyclopedia",
      "modal-harstad-guide": "harstadGuide",
      "modal-janazah": "janazah",
      "modal-zakat": "zakat",
      "modal-contact": "contact",
      "modal-privacy": "privacy",
      "modal-sitemap": "sitemap"
    };
    if (svcMap[id] && svcs[svcMap[id]] === false) return false;
    if (id === "modal-fuel" && vis.fuelPrices === false) return false;
    if (id === "modal-currency" && vis.currency === false) return false;
    if (id === "modal-holidays" && vis.prayerHolidayBar === false) return false;
    if (id === "modal-monthly-plan" && vis.prayerMonthlyBtn === false) return false;
    if (id === "modal-astronomy" && vis.astronomyTools === false) return false;
    if (id === "modal-mosque-tv" && vis.mosqueTvMode === false) return false;
    if ((id === "modal-news-archive" || id === "modal-article") && vis.news === false) return false;
    if (id === "modal-greetings" && vis.greetings === false) return false;
    return true;
  }

  let _lastModalTriggerEl = null;
  // =========================================================================
  // 1B. GDPR-SAFE ANONYMOUS VISITOR & SECTION COUNTER (Firestore: nks_stats)
  // Zero cookies, zero IP/PII, excludes admin sessions, batched writes (Spark-safe)
  // =========================================================================
  const VSTATS_SESS_KEY = "nks_vstats_s1";
  const VSTATS_MODAL_MAP = {
    "modal-encyclopedia": "encyclopedia",
    "modal-quran-reader": "quran_reader",
    "modal-mosque": "mosque",
    "modal-news-archive": "news",
    "modal-article": "news",
    "modal-monthly-plan": "monthly_plan",
    "modal-ramadan-plan": "ramadan_plan",
    "modal-greeting-studio": "greeting_studio",
    "modal-holidays": "holidays",
    "modal-harstad-guide": "harstad_guide",
    "modal-deals": "deals",
    "modal-fuel": "fuel",
    "modal-currency": "currency",
    "modal-zakat": "zakat",
    "modal-janazah": "janazah",
    "modal-donate": "donate",
    "modal-membership": "membership",
    "modal-bylaws": "bylaws",
    "modal-gallery": "gallery",
    "modal-greetings": "greetings",
    "modal-quran-school": "quran_school",
    "modal-board": "board",
    "modal-about": "about",
    "modal-contact": "contact",
    "modal-privacy": "privacy",
    "modal-sitemap": "sitemap"
  };
  const _vStatsQueue = {};
  const _vStatsEncQueue = {};
  const _vStatsSubQueue = {};
  let _vStatsTimer = null;
  let _vStatsFlushing = false;

  function isVisitorStatsExcluded() {
    try {
      if (sessionStorage.getItem("nks_admin_session_user")) return true;
      if (typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser) return true;
      const ua = String((navigator && navigator.userAgent) || "");
      if (/bot|crawl|spider|slurp|headless|lighthouse/i.test(ua)) return true;
    } catch {}
    return false;
  }

  function loadVStatsSession(todayIso) {
    try {
      const raw = sessionStorage.getItem(VSTATS_SESS_KEY);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && obj.day === todayIso && Array.isArray(obj.secs)) {
          if (!Array.isArray(obj.encIds)) obj.encIds = [];
          if (!Array.isArray(obj.subs)) obj.subs = [];
          return obj;
        }
      }
    } catch {}
    return { visited: false, day: todayIso, secs: [], encIds: [], subs: [] };
  }

  function saveVStatsSession(obj) {
    try { sessionStorage.setItem(VSTATS_SESS_KEY, JSON.stringify(obj)); } catch {}
  }

  function flushVisitorStats() {
    if (_vStatsFlushing) return;
    if (isVisitorStatsExcluded()) {
      Object.keys(_vStatsQueue).forEach((k) => delete _vStatsQueue[k]);
      Object.keys(_vStatsEncQueue).forEach((k) => delete _vStatsEncQueue[k]);
      Object.keys(_vStatsSubQueue).forEach((k) => delete _vStatsSubQueue[k]);
      return;
    }
    const keys = Object.keys(_vStatsQueue).filter((k) => _vStatsQueue[k] > 0);
    const encKeys = Object.keys(_vStatsEncQueue).filter((k) => _vStatsEncQueue[k] > 0);
    const subKeys = Object.keys(_vStatsSubQueue).filter((k) => _vStatsSubQueue[k] > 0);
    if (!keys.length && !encKeys.length && !subKeys.length) return;
    try {
      if (typeof firebase === "undefined" || !firebase.apps || !firebase.apps.length || typeof firebase.firestore !== "function") return;
      const db = firebase.firestore();
      const inc = firebase.firestore.FieldValue && typeof firebase.firestore.FieldValue.increment === "function"
        ? firebase.firestore.FieldValue.increment
        : null;
      if (!db || !inc) return;
      _vStatsFlushing = true;
      const todayIso = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : new Date().toISOString().slice(0, 10);
      const ymStr = todayIso.slice(0, 7);
      const monthId = "m_" + ymStr;
      const encMonthId = "et_" + ymStr;
      const nowIso = new Date().toISOString();
      const batch = db.batch();
      if (keys.length) {
        const snap = {};
        keys.forEach((k) => { snap[k] = _vStatsQueue[k]; delete _vStatsQueue[k]; });
        const sumPayload = { updatedAt: nowIso };
        const monPayload = { updatedAt: nowIso };
        Object.keys(snap).forEach((k) => {
          const n = Math.min(1, Math.max(1, Number(snap[k]) || 1));
          if (k.startsWith("d_")) {
            monPayload[k] = inc(n);
          } else {
            sumPayload[k] = inc(n);
            monPayload[k] = inc(n);
          }
        });
        batch.set(db.collection("nks_stats").doc("summary"), sumPayload, { merge: true });
        batch.set(db.collection("nks_stats").doc(monthId), monPayload, { merge: true });
      }
      if (encKeys.length) {
        const encSnap = {};
        encKeys.slice(0, 20).forEach((k) => { encSnap[k] = _vStatsEncQueue[k]; delete _vStatsEncQueue[k]; });
        const encPayload = { updatedAt: nowIso };
        Object.keys(encSnap).forEach((k) => { encPayload[k] = inc(1); });
        batch.set(db.collection("nks_stats").doc("enc_topics"), encPayload, { merge: true });
        batch.set(db.collection("nks_stats").doc(encMonthId), encPayload, { merge: true });
      }
      if (subKeys.length) {
        const subSnap = {};
        subKeys.slice(0, 20).forEach((k) => { subSnap[k] = _vStatsSubQueue[k]; delete _vStatsSubQueue[k]; });
        const subPayload = { updatedAt: nowIso };
        Object.keys(subSnap).forEach((k) => { subPayload[k] = inc(1); });
        batch.set(db.collection("nks_stats").doc("sub_sections"), subPayload, { merge: true });
        batch.set(db.collection("nks_stats").doc("ss_" + ymStr), subPayload, { merge: true });
      }
      batch.commit().catch(() => {}).finally(() => { _vStatsFlushing = false; });
    } catch {
      _vStatsFlushing = false;
    }
  }

  function scheduleVStatsFlush(delayMs) {
    if (_vStatsTimer) clearTimeout(_vStatsTimer);
    _vStatsTimer = setTimeout(flushVisitorStats, typeof delayMs === "number" ? delayMs : 8000);
  }

  function trackVisitorSection(secKey) {
    const clean = String(secKey || "").replace(/[^a-z0-9_]/gi, "").slice(0, 32);
    if (!clean || isVisitorStatsExcluded()) return;
    const todayIso = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : new Date().toISOString().slice(0, 10);
    const sess = loadVStatsSession(todayIso);
    if (sess.secs.includes(clean)) return;
    sess.secs.push(clean);
    saveVStatsSession(sess);
    _vStatsQueue["sec_" + clean] = 1;
    scheduleVStatsFlush(8000);
  }

  function trackVisitorEncTopic(entryId) {
    const clean = String(entryId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
    if (!clean || isVisitorStatsExcluded()) return;
    const todayIso = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : new Date().toISOString().slice(0, 10);
    const sess = loadVStatsSession(todayIso);
    if (sess.encIds.includes(clean) || sess.encIds.length >= 40) return;
    sess.encIds.push(clean);
    saveVStatsSession(sess);
    _vStatsEncQueue["t_" + clean] = 1;
    scheduleVStatsFlush(8000);
  }

  function trackVisitorSubSection(subKey) {
    const clean = String(subKey || "").replace(/[^a-z0-9_]/gi, "").toLowerCase().slice(0, 36);
    if (!clean || isVisitorStatsExcluded()) return;
    const todayIso = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : new Date().toISOString().slice(0, 10);
    const sess = loadVStatsSession(todayIso);
    if (sess.subs.includes(clean) || sess.subs.length >= 60) return;
    sess.subs.push(clean);
    saveVStatsSession(sess);
    _vStatsSubQueue["s_" + clean] = 1;
    scheduleVStatsFlush(8000);
  }

  function initVisitorStatsTracker() {
    setTimeout(() => {
      if (isVisitorStatsExcluded()) return;
      const todayIso = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : new Date().toISOString().slice(0, 10);
      const sess = loadVStatsSession(todayIso);
      if (!sess.visited) {
        sess.visited = true;
        saveVStatsSession(sess);
        const dayNum = todayIso.slice(8, 10);
        const langCode = ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"].includes(currentLang) ? currentLang : "nb";
        const isMob = typeof window !== "undefined" && window.innerWidth <= 820;
        _vStatsQueue.visits = 1;
        _vStatsQueue.sec_home = 1;
        if (/^\d{2}$/.test(dayNum)) _vStatsQueue["d_" + dayNum] = 1;
        const wkIdx = new Date(todayIso + "T12:00:00Z").getUTCDay();
        if (Number.isInteger(wkIdx) && wkIdx >= 0 && wkIdx <= 6) _vStatsQueue["w_" + wkIdx] = 1;
        _vStatsQueue["lang_" + langCode] = 1;
        _vStatsQueue[isMob ? "dev_mobile" : "dev_desktop"] = 1;
        scheduleVStatsFlush(5500);
      }
    }, 3500);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) flushVisitorStats();
    });
    window.addEventListener("pagehide", flushVisitorStats);
  }

  let _nksModalHistPushed = false;
  let _nksClosingFromPopstate = false;
  if (typeof window !== "undefined" && !window.__nksModalPopBound) {
    window.__nksModalPopBound = true;
    window.addEventListener("popstate", () => {
      const openVis = Array.from(document.querySelectorAll(".modal-backdrop.open")).filter((m) => m.id !== "modal-admin-panel");
      if (openVis.length) {
        _nksClosingFromPopstate = true;
        _nksModalHistPushed = false;
        closeModal(openVis[openVis.length - 1]);
        _nksClosingFromPopstate = false;
      } else {
        _nksModalHistPushed = false;
      }
    });
  }

  function openModal(id) {
    if (typeof window.NKS_ENSURE_MODALS_CSS === "function") window.NKS_ENSURE_MODALS_CSS();
    if (id !== "modal-admin-panel" && id !== "modal-admin-login" && !isModalAllowedByVisibility(id)) {
      return;
    }
    if (document.activeElement && !document.activeElement.closest(".modal-backdrop")) {
      _lastModalTriggerEl = document.activeElement;
    }
    document.querySelectorAll(".modal-backdrop.open").forEach(m => {
      if (m.id !== "modal-admin-panel") m.classList.remove("open");
    });
    const el = document.getElementById(id);
    if (!el) return;
    const admOpen = document.getElementById("modal-admin-panel")?.classList.contains("open");
    if (admOpen && id !== "modal-admin-panel") {
      el.classList.add("is-cms-preview");
    }
    if (VSTATS_MODAL_MAP[id]) trackVisitorSection(VSTATS_MODAL_MAP[id]);
    if (id === "modal-harstad-guide") trackVisitorSubSection("hg_" + (harstadGuideTab || "services"));
    else if (id === "modal-bylaws") trackVisitorSubSection("byl_" + (bylawsCat || "all"));
    else if (id === "modal-mosque") trackVisitorSubSection("mq_" + (mosqueActiveTab || "current"));
    else if (id === "modal-zakat") trackVisitorSubSection("zk_" + (zakatActiveTab || "mal"));
    else if (id === "modal-deals") trackVisitorSubSection("dl_" + (dealsActiveTab || "weekly"));
    else if (id === "modal-donate") trackVisitorSubSection("dn_" + (mdState.donateActiveTab || "recurring"));
    else if (id === "modal-about") trackVisitorSubSection("ab_" + (aboutActiveTab || "about"));
    else if (id === "modal-contact") trackVisitorSubSection("ct_" + (contactActiveTab || "message"));
    if (id === "modal-encyclopedia") {
      window.__NKS_PERF = window.__NKS_PERF || {};
      window.__NKS_PERF._encT0 = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
      if (encState.scrollTop > 0) encState.shouldRestoreScroll = true;
    }
    if ((id === "modal-gallery" || id === "modal-admin-panel") && window.NKS_FIREBASE && typeof window.NKS_FIREBASE.ensureGalleryLoaded === "function") {
      window.NKS_FIREBASE.ensureGalleryLoaded().then((loaded) => {
        if (loaded && id === "modal-gallery") renderModalContent("modal-gallery");
      });
    }
    if (id === "modal-encyclopedia") {
      el.classList.add("open");
      const _eb = document.getElementById("encyclopedia-modal-body");
      if (_eb && !_eb.children.length) {
        const _fbLbl = (ENCYCLOPEDIA_NAV_FALLBACK[currentLang] || ENCYCLOPEDIA_NAV_FALLBACK.nb).iconLabel;
        _eb.innerHTML = buildEncyclopediaSkeletonHtml(_fbLbl);
      }
      requestAnimationFrame(() => {
        if (el.classList.contains("open")) renderModalContent(id);
      });
    } else {
      renderModalContent(id);
      el.classList.add("open");
    }
    // Accessibility: focus the modal dialog close button or first focusable element
    setTimeout(() => {
      const firstBtn = el.querySelector(".modal-close, button, [href], input, select, textarea");
      if (firstBtn && typeof firstBtn.focus === "function") {
        try { firstBtn.focus({ preventScroll: true }); } catch {}
      }
    }, 30);
    if (id !== "modal-admin-panel" && !_nksModalHistPushed && window.history && typeof window.history.pushState === "function") {
      try {
        window.history.pushState({ nksModal: id }, "");
        _nksModalHistPushed = true;
      } catch {}
    }
    // Close mobile nav & dropdown
    const nav = document.getElementById("main-nav");
    const dd = document.getElementById("pages-dropdown");
    if (nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      if (typeof window.__nksSyncNavBackdrop === "function") window.__nksSyncNavBackdrop();
    }
    if (dd && dd.classList.contains("open")) dd.classList.remove("open");
  }

  function closeModal(el) {
    if (el) {
      if (el.id === "modal-quran-reader") {
        const aud = el.querySelector("audio");
        if (aud) { try { aud.pause(); } catch {} }
      }
      if (el.id === "modal-encyclopedia" && window.NKS_INTERACTIVE_GUIDES && typeof window.NKS_INTERACTIVE_GUIDES.stopAudio === "function") {
        window.NKS_INTERACTIVE_GUIDES.stopAudio();
      }
      if (el.id === "modal-mosque") stopLiveQiblaCompass();
      el.classList.remove("open");
      el.classList.remove("is-cms-preview");
      if (el.id === "modal-admin-panel" && window.NKS_ADMIN && typeof window.NKS_ADMIN.flushPendingUi === "function") {
        window.NKS_ADMIN.flushPendingUi();
      }
      if (el && el.id === "modal-mosque-tv" && window.__NKS_MOD_MOSQUE_TV && typeof window.__NKS_MOD_MOSQUE_TV.stop === "function") {
        window.__NKS_MOD_MOSQUE_TV.stop();
      }
      const stillOpenVis = Array.from(document.querySelectorAll(".modal-backdrop.open")).some((m) => m.id !== "modal-admin-panel");
      if (!stillOpenVis && _nksModalHistPushed && !_nksClosingFromPopstate && window.history && window.history.state && window.history.state.nksModal) {
        _nksModalHistPushed = false;
        try { window.history.back(); } catch {}
      }
      if (_lastModalTriggerEl && typeof _lastModalTriggerEl.focus === "function" && !document.querySelector(".modal-backdrop.open")) {
        try { _lastModalTriggerEl.focus({ preventScroll: true }); } catch {}
        _lastModalTriggerEl = null;
      }
    }
  }

  function renderModalContent(id) {
    if (id === "modal-news-archive") renderArchiveNews();
    else if (id === "modal-quran-school") renderQuranSchoolModal();
    else if (id === "modal-mosque") renderMosqueModal();
    else if (id === "modal-gallery") renderGalleryModal();
    else if (id === "modal-gallery-lightbox") renderGalleryLightbox();
    else if (id === "modal-board") renderBoardModal();
    else if (id === "modal-about") renderAboutModal();
    else if (id === "modal-bylaws") renderBylawsModal();
    else if (id === "modal-membership") renderMembershipModal();
    else if (id === "modal-donate") renderDonateModal();
    else if (id === "modal-privacy") renderPrivacyModal();
    else if (id === "modal-sitemap") renderSitemapModal();
    else if (id === "modal-contact") renderContactModal();
    else if (id === "modal-monthly-plan") renderMonthlyPlanModal();
    else if (id === "modal-ramadan-plan") renderRamadanPlanModal();
    else if (id === "modal-greeting-studio") renderGreetingStudioModal();
    else if (id === "modal-greetings") renderGreetingsModal();
    else if (id === "modal-quran-reader") renderQuranReaderModal();
    else if (id === "modal-holidays") renderHolidaysModal();
    else if (id === "modal-harstad-guide") renderHarstadGuideModal();
    else if (id === "modal-janazah") renderJanazahModal();
    else if (id === "modal-zakat") renderZakatModal();
    else if (id === "modal-astronomy") renderAstronomyModal();
    else if (id === "modal-mosque-tv") renderMosqueTvModal();
    else if (id === "modal-deals") renderDealsModal();
    else if (id === "modal-fuel") renderFuelModal();
    else if (id === "modal-currency") renderCurrencyModal();
    else if (id === "modal-encyclopedia") renderEncyclopediaModal();
  }

  // =========================================================================
  // 2. LANGUAGE SWITCHING (100% UNIFIED ACROSS ENTIRE SITE & ALL MODALS)
  // =========================================================================
  function applyLanguage(lang) {
    if (!window.NKS_I18N || !window.NKS_I18N[lang]) lang = "nb";
    currentLang = lang;
    quranState.transLang = null;
    quranState.viewMode = null;
    localStorage.setItem("nks_lang", lang);

    const dict = window.NKS_I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir || "ltr";
    try {
      const wmInfo = ({"ar": {"file": "ar", "ar": 6.068}, "ur": {"file": "ur", "ar": 5.443}, "fa": {"file": "fa", "ar": 6.943}, "ps": {"file": "ps", "ar": 6.773}, "nb": {"file": "latin", "ar": 9.909}, "en": {"file": "latin", "ar": 9.909}, "so": {"file": "latin", "ar": 9.909}, "tr": {"file": "latin", "ar": 9.909}, "ku": {"file": "latin", "ar": 9.909}})[lang] || { file: "latin", ar: 9.909 };
      const cgArMap = {"ar": 1.8, "nb": 2.043, "en": 1.529, "so": 1.95, "tr": 1.614, "ku": 3.957, "ur": 1.943, "fa": 2.129, "ps": 2.0};
      const rs = document.documentElement.style;
      rs.setProperty("--nks-wm-url", `url('../images/wordmark-${wmInfo.file}.webp?v=12.84')`);
      rs.setProperty("--nks-wm-ar", String(wmInfo.ar));
      rs.setProperty("--nks-callig-url", `url('../images/callig-ramadan-${lang}.webp?v=12.84')`);
      rs.setProperty("--nks-callig-ar", String(cgArMap[lang] || 1.8));
      const eidArMap = {"ar": 2.269, "nb": 1.856, "en": 2.8, "so": 3.45, "tr": 1.994, "ku": 3.619, "ur": 2.294, "fa": 2.112, "ps": 2.5};
      rs.setProperty("--nks-eid-callig-url", `url('../images/callig-eid-${lang}.webp?v=12.84')`);
      rs.setProperty("--nks-eid-callig-ar", String(eidArMap[lang] || 2.27));
      const nyArMap = {"ar": 3.331, "nb": 2.061, "en": 2.45, "so": 2.65, "tr": 1.611, "ku": 2.025, "ur": 1.35, "fa": 1.296, "ps": 1.861};
      rs.setProperty("--nks-ny-callig-url", `url('../images/callig-newyear-${lang}.webp?v=12.84')`);
      rs.setProperty("--nks-ny-callig-ar", String(nyArMap[lang] || 3.4));
      const maiArMap = {"ar": 3.425, "nb": 2.468, "en": 2.311, "so": 2.343, "tr": 2.393, "ku": 2.364, "ur": 1.396, "fa": 1.607, "ps": 1.829};
      rs.setProperty("--nks-mai-callig-url", `url('../images/callig-17mai-${lang}.webp?v=12.84')`);
      rs.setProperty("--nks-mai-callig-ar", String(maiArMap[lang] || 3.5));
      const hijriArMap = {"ar": 1.514, "ur": 1.289, "fa": 1.193, "ps": 2.486, "nb": 1.968, "en": 2.439, "so": 2.396, "tr": 2.532, "ku": 2.407};
      rs.setProperty("--nks-hijri-callig-url", `url('../images/callig-hijri-${lang}.webp?v=12.84')`);
      rs.setProperty("--nks-hijri-callig-ar", String(hijriArMap[lang] || 5.8));
      const israArMap = {"ar": 1.079, "ur": 2.761, "fa": 3.346, "ps": 2.65, "nb": 2.143, "en": 2.143, "so": 2.418, "tr": 2.65, "ku": 2.546};
      rs.setProperty("--nks-isra-callig-url", `url('../images/callig-isra-${lang}.webp?v=12.84')`);
      rs.setProperty("--nks-isra-callig-ar", String(israArMap[lang] || 7.2));
      const shabanArMap = {"ar": 1.443, "ur": 2.632, "fa": 1.882, "ps": 2.65, "nb": 1.846, "en": 2.554, "so": 2.161, "tr": 2.65, "ku": 2.486};
      rs.setProperty("--nks-shaban-callig-url", `url('../images/callig-shaban-${lang}.webp?v=12.84')`);
      rs.setProperty("--nks-shaban-callig-ar", String(shabanArMap[lang] || 7.2));
      const mawlidArMap = {"ar": 1.3, "ur": 2.289, "fa": 2.15, "ps": 2.268, "nb": 1.939, "en": 1.939, "so": 2.186, "tr": 2.65, "ku": 2.65};
      rs.setProperty("--nks-mawlid-callig-url", `url('../images/callig-mawlid-${lang}.webp?v=12.84')`);
      rs.setProperty("--nks-mawlid-callig-ar", String(mawlidArMap[lang] || 7.2));
      const ashuraArMap = {"ar": 1.539, "ur": 2.279, "fa": 3.114, "ps": 2.461, "nb": 2.65, "en": 2.65, "so": 2.504, "tr": 2.65, "ku": 2.65};
      rs.setProperty("--nks-ashura-callig-url", `url('../images/callig-ashura-${lang}.webp?v=12.84')`);
      rs.setProperty("--nks-ashura-callig-ar", String(ashuraArMap[lang] || 7.5));
      const nordlysArMap = {"ar": 2.425, "nb": 1.711, "en": 1.779, "so": 2.214, "tr": 1.596, "ku": 1.861, "ur": 2.211, "fa": 2.211, "ps": 3.382};
      rs.setProperty("--nks-nordlys-callig-url", `url('../images/callig-nordlys-${lang}.webp?v=12.84')`);
      rs.setProperty("--nks-nordlys-callig-ar", String(nordlysArMap[lang] || 3.2));
    } catch (_) {}
    if (lang === "ur" && !document.getElementById("nks-urdu-nastaliq-font")) {
      const uf = document.createElement("link");
      uf.id = "nks-urdu-nastaliq-font";
      uf.rel = "stylesheet";
      uf.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap";
      document.head.appendChild(uf);
    }

    const sel = document.getElementById("lang-selector");
    if (sel && sel.value !== lang) sel.value = lang;
    try {
      const ARIA_9 = {
        nb: { close: "Lukk", prev: "Forrige", next: "Neste", dismiss: "Lukk varsel", prayers: "Bønnetider", lang: "Velg språk", theme: "Bytt mellom lys og mørk modus", mobNav: "Hurtignavigasjon for mobil", wa: "Del på WhatsApp", copy: "Kopier", pdf: "Last ned PDF", ics: "Legg til i kalender (.ics)", card: "Hilsenkort (PNG)", shareToday: "Del dagens tider", copyToday: "Kopier dagens tider", backTop: "Til toppen" },
        en: { close: "Close", prev: "Previous", next: "Next", dismiss: "Dismiss alert", prayers: "Prayer Times", lang: "Select language", theme: "Toggle light / dark mode", mobNav: "Mobile quick navigation", wa: "Share on WhatsApp", copy: "Copy", pdf: "Download PDF", ics: "Add to Calendar (.ics)", card: "Greeting Card (PNG)", shareToday: "Share today's times", copyToday: "Copy today's times", backTop: "Back to top" },
        ar: { close: "إغلاق", prev: "السابق", next: "التالي", dismiss: "إخفاء التنبيه", prayers: "مواقيت الصلاة", lang: "اختر اللغة", theme: "التبديل بين الوضع النهاري والليلي", mobNav: "شريط التنقل السريع للهاتف", wa: "مشاركة عبر واتساب", copy: "نسخ", pdf: "تحميل ملف PDF", ics: "إضافة إلى التقويم (.ics)", card: "بطاقة تهنئة (PNG)", shareToday: "مشاركة أوقات اليوم", copyToday: "نسخ أوقات اليوم", backTop: "الرجوع للأعلى" },
        so: { close: "Xir", prev: "Hore", next: "Xiga", dismiss: "Qari ogeysiiska", prayers: "Waqtiyada Salaadda", lang: "Dooro luqadda", theme: "Beddel habka iftiinka / mugdiga", mobNav: "Hagista degdegga ah ee mobilka", wa: "La wadaag WhatsApp", copy: "Koobiyee", pdf: "Soo dejiso PDF", ics: "Ku dar Jadwalka (.ics)", card: "Kaarka Hambalyada (PNG)", shareToday: "La wadaag waqtiyada maanta", copyToday: "Koobiyee waqtiyada maanta", backTop: "Ku noqo kor" },
        tr: { close: "Kapat", prev: "Önceki", next: "Sonraki", dismiss: "Bildirimi gizle", prayers: "Namaz Vakitleri", lang: "Dil seçin", theme: "Açık / koyu tema değiştir", mobNav: "Mobil hızlı menü", wa: "WhatsApp ile paylaş", copy: "Kopyala", pdf: "PDF İndir", ics: "Takvime Ekle (.ics)", card: "Tebrik Kartı (PNG)", shareToday: "Bugünün vakitlerini paylaş", copyToday: "Bugünün vakitlerini kopyala", backTop: "Yukarı çık" },
        ku: { close: "Bigire", prev: "Berê", next: "Pêş", dismiss: "Agahdariyê veşêre", prayers: "Demên Nimêjê", lang: "Ziman hilbijêre", theme: "Moda ronahî / tarî biguhêre", mobNav: "Navîgasyona bilez a mobîlê", wa: "Li ser WhatsAppê parve bike", copy: "Kopî bike", pdf: "PDF dakêşe", ics: "Li Salnameyê zêde bike (.ics)", card: "Karta Pîrozbahiyê (PNG)", shareToday: "Demên îro parve bike", copyToday: "Demên îro kopî bike", backTop: "Vegere jor" },
        ur: { close: "بند کریں", prev: "پچھلا", next: "اگلا", dismiss: "اطلاع بند کریں", prayers: "اوقاتِ نماز", lang: "زبان منتخب کریں", theme: "لائٹ / ڈارک موڈ تبدیل کریں", mobNav: "موبائل فوری نیویگیشن", wa: "واٹس ایپ پر شیئر کریں", copy: "کاپی کریں", pdf: "PDF ڈاؤن لوڈ کریں", ics: "کیلنڈر میں شامل کریں (.ics)", card: "مبارکباد کارڈ (PNG)", shareToday: "آج کے اوقات شیئر کریں", copyToday: "آج کے اوقات کاپی کریں", backTop: "اوپر جائیں" },
        fa: { close: "بستن", prev: "قبلی", next: "بعدی", dismiss: "بستن اعلان", prayers: "اوقات شرعی", lang: "انتخاب زبان", theme: "تغییر حالت روشن / تاریک", mobNav: "ناوبری سریع موبایل", wa: "اشتراک در واتساپ", copy: "کپی", pdf: "دانلود PDF", ics: "افزودن به تقویم (.ics)", card: "کارت تبریک (PNG)", shareToday: "اشتراک اوقات امروز", copyToday: "کپی اوقات امروز", backTop: "بازگشت به بالا" },
        ps: { close: "تړل", prev: "مخکینی", next: "بل", dismiss: "خبرتیا پټول", prayers: "د لمانځه وختونه", lang: "ژبه وټاکئ", theme: "روښانه / تیاره حالت بدلول", mobNav: "د موبایل چټک مینو", wa: "په واټساپ کې شریکول", copy: "کاپي", pdf: "PDF ډاونلوډ", ics: "جنتري ته اضافه کول (.ics)", card: "د مبارکۍ کارت (PNG)", shareToday: "د نن وختونه شریکول", copyToday: "د نن وختونه کاپي کول", backTop: "پورته تلل" }
      };
      const A9 = ARIA_9[lang] || ARIA_9.nb;
      document.querySelectorAll(".modal-close").forEach((b) => { b.setAttribute("aria-label", A9.close); b.title = A9.close; });
      const _setA = (id, lbl, alsoTitle) => { const e = document.getElementById(id); if (e) { e.setAttribute("aria-label", lbl); if (alsoTitle) e.title = lbl; } };
      _setA("lang-selector", A9.lang, false);
      _setA("btn-theme-toggle", A9.theme, true);
      _setA("carousel-prev", A9.prev, true);
      _setA("carousel-next", A9.next, true);
      _setA("btn-dismiss-deals-alert", A9.dismiss, true);
      _setA("nks-mobile-quick-bar", A9.mobNav, false);
      _setA("nks-mob-back-top", A9.backTop, true);
      _setA("btn-wisdom-copy", A9.copy, true);
      _setA("btn-wisdom-png", A9.card, true);
      const WK7_9 = { nb: "7 dager (Uke)", en: "7-Day Week", ar: "أوقات الأسبوع (7 أيام)", so: "7 Maalmood", tr: "7 Günlük", ku: "7 Roj (Hefte)", ur: "ہفتہ وار (7 دن)", fa: "هفتگی (۷ روز)", ps: "اونیز (۷ ورځې)" };
      const MONTHLY_SHORT_9 = { nb: "Månedsplan", en: "Monthly Plan", ar: "جدول الشهر", so: "Jadwalka Bisha", tr: "Aylık Takvim", ku: "Bernameya Mehane", ur: "ماہانہ جدول", fa: "جدول ماهانه", ps: "میاشتنی مهالوېش" };
      const mpSpan = document.querySelector("#btn-open-monthly-plan > span");
      if (mpSpan) {
        mpSpan.setAttribute("data-short-label", MONTHLY_SHORT_9[lang] || MONTHLY_SHORT_9.nb);
      }
      const wkLblEl = document.getElementById("lbl-print-weekly-plan");
      if (wkLblEl) wkLblEl.textContent = WK7_9[lang] || WK7_9.nb;
      _setA("btn-print-weekly-plan", WK7_9[lang] || WK7_9.nb, true);
      _setA("btn-wisdom-wa", A9.wa, true);
      _setA("btn-wa-share-prayers", A9.wa, true);
      _setA("btn-wa-ramadan-today", A9.shareToday, true);
      _setA("btn-copy-ramadan-today", A9.copyToday, true);
      _setA("btn-card-ramadan-png", A9.card, true);
      _setA("btn-ics-ramadan-plan", A9.ics, true);
      document.querySelectorAll(".btn-pdf-save").forEach((b) => { b.title = A9.pdf; });
      document.querySelectorAll(".btn-wa-share").forEach((b) => { if (!b.id || b.id.startsWith("btn-wa-")) b.title = A9.wa; });
      document.querySelectorAll(".btn-ics-cal").forEach((b) => { b.title = A9.ics; });
      const pAside = document.querySelector("aside.prayer-card");
      if (pAside) pAside.setAttribute("aria-label", A9.prayers);
    } catch {}

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        let val = String(cmsText("i18n", key, dict[key], lang));
        if (key === "footerOrgName" || key === "brandName" || key === "footerCopy" || key === "siteTitle") {
          val = val
            .replace(/NOR KULTURSENTER\s*[-–]?\s*HARSTAD/g, "NOR KULTURSENTER")
            .replace(/Nor Kultursenter\s*[-–]?\s*Harstad/g, "Nor Kultursenter")
            .replace(/مركز نور الثقافي\s*[-–ـ]?\s*هارستاد/g, "مركز نور الثقافي")
            .replace(/نور کلچرل سینٹر\s*[-–]?\s*ہارسٹاڈ/g, "نور کلچرل سینٹر")
            .replace(/مرکز فرهنگی نور\s*[-–]?\s*هارستاد/g, "مرکز فرهنگی نور")
            .replace(/د هارسټاډ نور کلتوري مرکز/g, "نور کلتوري مرکز");
        }
        if (key === "footerOrgNr" || key === "footerEmail" || key === "footerAddress") {
          if (U.isolateLtrHtml) {
            el.innerHTML = U.isolateLtrHtml(U.escapeHtml(val));
          } else {
            el.textContent = val
              .replace(/(\d{3}[\s\u00A0]\d{3}[\s\u00A0]\d{3})/g, "\u2066$1\u2069")
              .replace(/([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g, "\u2066$1\u2069");
          }
        } else if (el.hasAttribute("data-short-label")) {
          const shortLbl = el.getAttribute("data-short-label") || val;
          el.innerHTML = `<span class="mp-lbl-full">${U.escapeHtml(val)}</span><span class="mp-lbl-short">${U.escapeHtml(shortLbl)}</span>`;
        } else {
          el.textContent = val;
        }
      }
    });

    updateBylawsPdfButtonLabel();
    updateQuranReaderLabels();
    updateCommunityToolLabels();
    updateWaIcsLabels();
    const pdfMeta9 = DOC_PDF_BTN_9[lang] || DOC_PDF_BTN_9.nb;
    if (lang === "ur" || lang === "fa") {
      if (!document.getElementById("nks-gulzar-font-link")) {
        const gl = document.createElement("link");
        gl.id = "nks-gulzar-font-link";
        gl.rel = "stylesheet";
        gl.href = "https://fonts.googleapis.com/css2?family=Gulzar&display=swap";
        document.head.appendChild(gl);
      }
    }
    updateRamadanButtonLabels();
    updateMobileUiLabels();
    const bk9 = ENC_BOOKLET_9[lang] || ENC_BOOKLET_9.nb;
    const bkLbl = document.getElementById("lbl-booklet-enc");
    const bkBtn = document.getElementById("btn-booklet-encyclopedia");
    if (bkLbl) bkLbl.textContent = bk9.btn;
    if (bkBtn) { bkBtn.title = bk9.title; bkBtn.setAttribute("aria-label", bk9.title); }
    const bkAllLbl = document.getElementById("lbl-booklet-all-enc");
    const bkAllBtn = document.getElementById("btn-booklet-all-encyclopedia");
    if (bkAllLbl && bk9.btnAll) bkAllLbl.textContent = bk9.btnAll;
    if (bkAllBtn && bk9.titleAll) { bkAllBtn.title = bk9.titleAll; bkAllBtn.setAttribute("aria-label", bk9.titleAll); }
    ["btn-pdf-article", "btn-pdf-mosque", "btn-pdf-encyclopedia", "btn-pdf-janazah", "btn-pdf-holidays"].forEach(pid => {
      const bEl = document.getElementById(pid);
      if (bEl) { bEl.title = pdfMeta9.title; bEl.setAttribute("aria-label", pdfMeta9.title); }
    });
    const skipMap = { nb: "Hopp til hovedinnhold", en: "Skip to main content", ar: "تخطّي إلى المحتوى الرئيسي", so: "U gudub nuxurka ugu muhiimsan", tr: "Ana içeriğe geç", ku: "Derbasî naveroka sereke bibe", ur: "مرکزی مواد پر جائیں", fa: "رفتن به محتوای اصلی", ps: "اصلي منځپانګې ته لاړ شئ" };
    const closeMap = { nb: "Lukk", en: "Close", ar: "إغلاق", so: "Xir", tr: "Kapat", ku: "Bigire", ur: "بند کریں", fa: "بستن", ps: "تړل" };
    const skipEl = document.querySelector(".skip-to-content");
    if (skipEl) skipEl.textContent = skipMap[lang] || skipMap.nb;
    const cacheRefreshMap = {
      nb: "↻ Oppdater versjon (tøm hurtiglager)",
      en: "↻ Refresh Version (Clear Cache)",
      ar: "↻ تحديث النسخة وتنظيف الكاش",
      so: "↻ Cusboonaysii nooca (nadiifi kaydka)",
      tr: "↻ Sürümü Yenile (Önbelleği Temizle)",
      ku: "↻ Guhertoyê Nû bike (Kaşê Paqij bike)",
      ur: "↻ ورژن اپ ڈیٹ کریں (کیش صاف کریں)",
      fa: "↻ به‌روزرسانی نسخه (پاک‌سازی کش)",
      ps: "↻ نسخه تازه کړئ (کیش پاکول)"
    };
    const cacheBtn = document.getElementById("btn-force-cache-refresh");
    if (cacheBtn) cacheBtn.textContent = cacheRefreshMap[lang] || cacheRefreshMap.nb;
    const closeLbl = closeMap[lang] || closeMap.nb;
    document.querySelectorAll(".modal-close").forEach(b => b.setAttribute("aria-label", closeLbl));
    const archSearch = document.getElementById("archive-search-input");
    if (archSearch) archSearch.placeholder = dict.searchMembersPh ? `${dict.navNews}...` : "...";

    refreshAllViews();
    const admModal = document.getElementById("modal-admin-panel");
    if (admModal && admModal.classList.contains("open") && window.NKS_ADMIN && typeof window.NKS_ADMIN.refreshLanguage === "function") {
      window.NKS_ADMIN.refreshLanguage();
    }
  }

  // =========================================================================
  // 2B. WHATSAPP SHARE & PHONE CALENDAR (.ICS) HELPERS (9 LANGUAGES)
  // =========================================================================
  const WA_ICS_UI = {
    nb: { waBtn: "Del på WhatsApp", waShort: "WhatsApp", waPdf: "WhatsApp (PDF)", dlPdf: "Lagre PDF (A4)", dlPdfDone: "Månedsplanen (PDF) er klar og lagret.", waPdfBusy: "Lager PDF...", waPdfFallback: "PDF-filen ble lastet ned – legg den ved i WhatsApp-meldingen som åpnes.", icsBtn: "Legg til i kalender (.ics)", icsAll: "Legg alle i kalender (.ics)", icsShort: "Kalender", dlPng: "PNG (Måned)", dlWeekPng: "7 dager PNG", pngBusy: "⏳ Lager PNG...", pngDone: "✅ Bønnetabell (PNG) er klar!", todayPngTip: "Last ned / del dagens bønnetider som bilde (PNG 1:1)" },
    en: { waBtn: "Share on WhatsApp", waShort: "WhatsApp", waPdf: "WhatsApp (PDF)", dlPdf: "Save PDF (A4)", dlPdfDone: "Monthly prayer schedule PDF is ready.", waPdfBusy: "Building PDF...", waPdfFallback: "PDF downloaded — attach it in the WhatsApp message that opens.", icsBtn: "Add to Calendar (.ics)", icsAll: "Add All to Calendar (.ics)", icsShort: "Calendar", dlPng: "PNG (Month)", dlWeekPng: "7-Day PNG", pngBusy: "⏳ Creating PNG...", pngDone: "✅ Prayer schedule (PNG) is ready!", todayPngTip: "Download / share today's prayer times as image (PNG 1:1)" },
    ar: { waBtn: "مشاركة على واتساب", waShort: "واتساب", waPdf: "مشاركة PDF على واتساب", dlPdf: "حفظ PDF (A4)", dlPdfDone: "تم تجهيز وحفظ جدول مواقيت الصلاة الشهري بصيغة PDF.", waPdfBusy: "جارٍ تجهيز PDF...", waPdfFallback: "تم تنزيل ملف PDF بنجاح — يمكنك إرفاقه مباشرة في محادثة واتساب التي ستُفتح الآن.", icsBtn: "أضف إلى التقويم (.ics)", icsAll: "أضف الكل للتقويم (.ics)", icsShort: "للتقويم", dlPng: "صورة PNG (الشهر)", dlWeekPng: "صورة 7 أيام PNG", pngBusy: "⏳ جارٍ تجهيز الصورة...", pngDone: "✅ تم تجهيز صورة جدول المواقيت (PNG)!", todayPngTip: "تنزيل / مشاركة بطاقة مواقيت اليوم كصورة (PNG 1:1)" },
    ur: { waBtn: "واٹس ایپ پر شیئر کریں", waShort: "واٹس ایپ", waPdf: "واٹس ایپ (PDF)", dlPdf: "PDF محفوظ کریں", dlPdfDone: "ماہانہ نماز شیڈول PDF تیار ہے۔", waPdfBusy: "PDF بن رہا ہے...", waPdfFallback: "PDF فائل ڈاؤن لوڈ ہو گئی — اب کھلنے والے واٹس ایپ پیغام میں منسلک کریں۔", icsBtn: "کیلنڈر میں شامل کریں (.ics)", icsAll: "سب کیلنڈر میں شامل کریں (.ics)", icsShort: "کیلنڈر", dlPng: "PNG (ماہانہ)", dlWeekPng: "7 دن PNG", pngBusy: "⏳ PNG تیار ہو رہی ہے...", pngDone: "✅ اوقاتِ نماز کی تصویر (PNG) تیار ہے!", todayPngTip: "آج کے اوقاتِ نماز بطور تصویر (PNG 1:1) محفوظ / شیئر کریں" },
    fa: { waBtn: "اشتراک در واتساپ", waShort: "واتساپ", waPdf: "واتساپ (PDF)", dlPdf: "ذخیره PDF (A4)", dlPdfDone: "جدول ماهانه اوقات نماز (PDF) آماده و ذخیره شد.", waPdfBusy: "در حال ساخت PDF...", waPdfFallback: "فایل PDF دانلود شد — اکنون آن را در پیام واتساپ ضمیمه کنید.", icsBtn: "افزودن به تقویم (.ics)", icsAll: "افزودن همه به تقویم (.ics)", icsShort: "تقویم", dlPng: "تصویر PNG (ماه)", dlWeekPng: "تصویر ۷ روزه PNG", pngBusy: "⏳ در حال ساخت PNG...", pngDone: "✅ تصویر جدول اوقات نماز (PNG) آماده است!", todayPngTip: "دانلود / اشتراک کارت اوقات شرعی امروز به صورت تصویر (PNG 1:1)" },
    ps: { waBtn: "په واټساپ کې شریکول", waShort: "واټساپ", waPdf: "واټساپ (PDF)", dlPdf: "PDF ثبتول (A4)", dlPdfDone: "د میاشتني لمانځه مهالوېش PDF چمتو شو.", waPdfBusy: "PDF جوړېږي...", waPdfFallback: "PDF فایل ډاونلوډ شو — اوس یې د واټساپ پیغام سره مل کړئ.", icsBtn: "کالینډر ته ورزیاتول (.ics)", icsAll: "ټول کالینډر ته ورزیاتول (.ics)", icsShort: "کالینډر", dlPng: "انځور PNG (میاشت)", dlWeekPng: "۷ ورځې PNG", pngBusy: "⏳ PNG چمتو کېږي...", pngDone: "✅ د لمانځه جدول انځور (PNG) چمتو شو!", todayPngTip: "د نن ورځې د لمانځه وختونه د انځور (PNG 1:1) په توګه شریکول" },
    so: { waBtn: "La wadaag WhatsApp", waShort: "WhatsApp", waPdf: "WhatsApp (PDF)", dlPdf: "Kaydi PDF (A4)", dlPdfDone: "Jadwalka bisha (PDF) waa diyaar.", waPdfBusy: "Diyaarinaya PDF...", waPdfFallback: "Faylka PDF waa la soo dejiyay — ku lifaaq fariinta WhatsApp-ka.", icsBtn: "Ku dar Kalandarka (.ics)", icsAll: "Ku dar dhammaan (.ics)", icsShort: "Kalandar", dlPng: "PNG (Bisha)", dlWeekPng: "7 Maalmood PNG", pngBusy: "⏳ Diyaarinaya PNG...", pngDone: "✅ Sawirka jadwalka (PNG) waa diyaar!", todayPngTip: "Soo deji / la wadaag waqtiyada maanta sawir ahaan (PNG 1:1)" },
    tr: { waBtn: "WhatsApp'ta Paylaş", waShort: "WhatsApp", waPdf: "WhatsApp (PDF)", dlPdf: "PDF Kaydet (A4)", dlPdfDone: "Aylık namaz vakitleri PDF hazırlandı.", waPdfBusy: "PDF hazırlanıyor...", waPdfFallback: "PDF indirildi — açılan WhatsApp sohbetine ekleyebilirsiniz.", icsBtn: "Takvime Ekle (.ics)", icsAll: "Tümünü Takvime Ekle (.ics)", icsShort: "Takvim", dlPng: "PNG (Ay)", dlWeekPng: "7 Günlük PNG", pngBusy: "⏳ PNG hazırlanıyor...", pngDone: "✅ Namaz vakitleri görseli (PNG) hazır!", todayPngTip: "Bugünün namaz vakitlerini görsel olarak indir / paylaş (PNG 1:1)" },
    ku: { waBtn: "Li WhatsApp Parve bike", waShort: "WhatsApp", waPdf: "WhatsApp (PDF)", dlPdf: "PDF Tomar bike", dlPdfDone: "Plana mehane ya PDF amade ye.", waPdfBusy: "PDF tê amadekirin...", waPdfFallback: "Pelê PDF hat daxistin — di peyama WhatsAppê de pêve bike.", icsBtn: "Li Salnameyê Zêde bike (.ics)", icsAll: "Hemûyan Zêde bike (.ics)", icsShort: "Salname", dlPng: "PNG (Meh)", dlWeekPng: "7 Roj PNG", pngBusy: "⏳ PNG tê çêkirin...", pngDone: "✅ Wêneya tabloya nimêjê (PNG) amade ye!", todayPngTip: "Demên nimêjê yên îro wekî wêne (PNG 1:1) daxe / parve bike" }
  };

  const DEALS_PILL_UI_9 = {
    nb: { iconLabel: "Tilbud i Harstad", modalTitle: "Tilbud & kundeaviser i Harstad", alertLabel: "Nye ukens tilbud i Harstad", weekPrefix: "Uke" },
    en: { iconLabel: "Harstad Deals", modalTitle: "Harstad Deals & Weekly Flyers", alertLabel: "New weekly deals in Harstad", weekPrefix: "Week" },
    ar: { iconLabel: "عروض هارستاد", modalTitle: "عروض وتخفيضات متاجر هارستاد", alertLabel: "صدرت عروض الأسبوع الجديد في هارستاد", weekPrefix: "الأسبوع" },
    so: { iconLabel: "Qiimo-dhimis", modalTitle: "Qiimo-dhimista Dukaamada Harstad", alertLabel: "Qiimo-dhimiska toddobaadkan ee Harstad", weekPrefix: "Usbuuca" },
    tr: { iconLabel: "Harstad Fırsatları", modalTitle: "Harstad Haftalık İndirim & Fırsatlar", alertLabel: "Harstad'da bu haftanın yeni indirimleri", weekPrefix: "Hafta" },
    ku: { iconLabel: "Daxistinên Harstad", modalTitle: "Daxistinên Heftane yên Harstad", alertLabel: "Daxistinên vê hefteyê li Harstad", weekPrefix: "Hefte" },
    ur: { iconLabel: "ہارسٹاڈ آفرز", modalTitle: "ہارسٹاڈ دکانوں کی ہفتہ وار آفرز", alertLabel: "ہارسٹاڈ میں اس ہفتے کی نئی رعایتیں", weekPrefix: "ہفتہ" },
    fa: { iconLabel: "تخفیف‌های هارستاد", modalTitle: "تخفیف‌ها و مجله‌های هفتگی هارستاد", alertLabel: "تخفیف‌های جدید این هفته در هارستاد", weekPrefix: "هفته" },
    ps: { iconLabel: "د هارسټاد تخفیفونه", modalTitle: "د هارسټاد پلورنځیو تخفیفونه او اوونیزې خبرتیاوې", alertLabel: "په هارسټاد کې د دې اونۍ نوي تخفیفونه", weekPrefix: "اونۍ" },
  };

  const WEEKLY_DEAL_STORES_META = [
    { id: "wk_etilbudsavis", name: "eTilbudsavis — Harstad", cat: "all", icon: "📲", url: "https://etilbudsavis.no/" },
    { id: "wk_mattilbud", name: "Mattilbud — Dagligvare", cat: "all", icon: "🛒", url: "https://mattilbud.no/" },
    { id: "wk_rema", name: "REMA 1000", cat: "gro", icon: "🔵", url: "https://www.rema.no/kampanjer/" },
    { id: "wk_kiwi", name: "KIWI", cat: "gro", icon: "🟢", url: "https://kiwi.no/kundeavis" },
    { id: "wk_extra", name: "Coop Extra", cat: "gro", icon: "🔴", url: "https://www.coop.no/extra/tilbud" },
    { id: "wk_coop", name: "Coop Obs & Coop Prix", cat: "gro", icon: "🛍️", url: "https://www.coop.no/kundeavis" },
    { id: "wk_joker", name: "Joker", cat: "gro", icon: "🟠", url: "https://joker.no/finn-butikk/joker-bysenteret" },
    { id: "wk_europris", name: "Europris", cat: "home", icon: "🏠", url: "https://www.europris.no/kundeavis" },
    { id: "wk_elkjop", name: "Elkjøp", cat: "tech", icon: "⚡", url: "https://www.elkjop.no/kampanje/ukens-tilbud" },
    { id: "wk_bunnpris", name: "Bunnpris", cat: "gro", icon: "🟡", url: "https://www.bunnpris.no/butikker/bunnpris-havnegata" },
    { id: "wk_coop_mega", name: "Coop Mega", cat: "gro", icon: "🟢", url: "https://www.coop.no/coop-mega/kundeavis-fra-coop-mega" },
    { id: "wk_coop_marked", name: "Coop Marked", cat: "gro", icon: "🔴", url: "https://www.coop.no/coop-marked-matkroken/kundeavisen" },
    { id: "wk_clas_ohlson", name: "Clas Ohlson", cat: "home", icon: "🔷", url: "https://www.clasohlson.com/no/tilbudsavis" },
    { id: "wk_spar", name: "EUROSPAR / SPAR", cat: "gro", icon: "🌲", url: "https://spar.no/kundeavis" }
  ];

  window.NKS_GET_WEEKLY_DEAL_STORES = function () {
    const srcList = (window.__NKS_MOD_FUEL_DEALS && window.__NKS_MOD_FUEL_DEALS.WEEKLY_DEAL_STORES) || WEEKLY_DEAL_STORES_META;
    return srcList.map(s => ({
      id: s.id,
      name: s.name,
      icon: s.icon,
      cat: s.cat,
      url: s.url,
      defaultImage: DEAL_IMAGE_MAP[s.id] || "images/deals/deal-local-default.webp?v=12.84"
    }));
  };

  let dealsActiveTab = "weekly"; // "weekly" | "local"
  let dealsActiveCat = "all"; // "all" | "gro" | "home" | "tech"
  let dealsSearchQuery = "";
  let dealsFavOnly = false;


  const DEAL_IMAGE_MAP = {
    wk_etilbudsavis: "images/deals/deal-etilbudsavis.webp?v=12.84",
    wk_mattilbud: "images/deals/deal-mattilbud.webp?v=12.84",
    wk_rema: "images/deals/deal-rema.webp?v=12.84",
    wk_kiwi: "images/deals/deal-kiwi.webp?v=12.84",
    wk_extra: "images/deals/deal-extra.webp?v=12.84",
    wk_coop: "images/deals/deal-coop.webp?v=12.84",
    wk_joker: "images/deals/deal-joker.webp?v=12.84",
    wk_europris: "images/deals/deal-europris.webp?v=12.84",
    wk_elkjop: "images/deals/deal-elkjop.webp?v=12.84",
    wk_bunnpris: "images/deals/deal-bunnpris.webp?v=12.84",
    wk_coop_mega: "images/deals/deal-coop-mega.webp?v=12.84",
    wk_coop_marked: "images/deals/deal-coop-marked.webp?v=12.84",
    wk_clas_ohlson: "images/deals/deal-clas-ohlson.webp?v=12.84",
    wk_spar: "images/deals/deal-spar.webp?v=12.84"
  };


  function getDealsExtraUi() {
    const fullEx = window.__NKS_MOD_FUEL_DEALS && window.__NKS_MOD_FUEL_DEALS.DEALS_EXTRA_I18N;
    return (fullEx && (fullEx[currentLang] || fullEx.nb)) || {};
  }
  function loadDealFavs() {
    try {
      const a = JSON.parse(localStorage.getItem("nks_fav_deal_stores_v1") || "[]");
      return new Set(Array.isArray(a) ? a : []);
    } catch { return new Set(); }
  }
  function saveDealFavs(setObj) {
    try { localStorage.setItem("nks_fav_deal_stores_v1", JSON.stringify(Array.from(setObj).slice(0, 50))); } catch {}
  }
  let highlightedDealId = "";

  function getHarstadIsoWeekInfo() {
    const p = getHarstadNowParts();
    const d = new Date(Date.UTC(p.year, p.month - 1, p.day));
    const dayNum = d.getUTCDay() || 7; // Mon=1 .. Sun=7
    const mon = new Date(d.getTime() - (dayNum - 1) * 86400000);
    const sun = new Date(mon.getTime() + 6 * 86400000);
    const thurs = new Date(mon.getTime() + 3 * 86400000);
    const isoYear = thurs.getUTCFullYear();
    const yearStart = new Date(Date.UTC(isoYear, 0, 1));
    const weekNum = Math.ceil((((thurs - yearStart) / 86400000) + 1) / 7);
    const fmtDm = (dt) => `${String(dt.getUTCDate()).padStart(2, "0")}.${String(dt.getUTCMonth() + 1).padStart(2, "0")}`;
    return {
      isoYear,
      weekNum,
      weekKey: `${isoYear}-W${String(weekNum).padStart(2, "0")}`,
      rangeDisp: `${fmtDm(mon)} – ${fmtDm(sun)}`
    };
  }

  function getVisibleWeeklyDealStores() {
    const vis = (S.get().visibility) || {};
    if (vis.dealsWeekly === false) return [];
    const hidden = new Set(Array.isArray(vis.hiddenWeeklyStores) ? vis.hiddenWeeklyStores : []);
    const cms = getSiteCms();
    const ovMap = cms.weeklyStoreOverrides || {};
    const customList = Array.isArray(cms.customWeeklyStores) ? cms.customWeeklyStores : [];
    const srcBuiltins = (window.__NKS_MOD_FUEL_DEALS && window.__NKS_MOD_FUEL_DEALS.WEEKLY_DEAL_STORES) || WEEKLY_DEAL_STORES_META;
    const mergedBuiltins = srcBuiltins
      .filter(st => !hidden.has(st.id) && !(ovMap[st.id] && ovMap[st.id].hidden))
      .map(st => {
        const ov = ovMap[st.id];
        if (!ov) return st;
        return {
          ...st,
          name: ov.name || st.name,
          url: ov.url || st.url,
          icon: ov.icon || st.icon,
          cat: ov.cat || st.cat,
          image: ov.image || st.image || "",
          desc: ov.desc ? { ...(st.desc || {}), ...ov.desc } : st.desc
        };
      });
    const mergedCustom = customList.filter(st => st && st.visible !== false && !hidden.has(st.id));
    return [...mergedCustom, ...mergedBuiltins];
  }

  function getSiteOriginUrl() {
    try {
      if (window.location && /^https?:/i.test(window.location.protocol) && !/localhost|127\.0\.0\.1/i.test(window.location.hostname)) {
        return window.location.origin + window.location.pathname.replace(/[^/]*$/, "");
      }
    } catch {}
    return "https://norkultursenter.no/";
  }

  function getWaIcsUi() {
    return WA_ICS_UI[currentLang] || WA_ICS_UI.nb;
  }

  const COPY_WA_FB_9 = {
    nb: { copied: "✅ Kopiert til utklippstavlen!", waFb: "📋 Meldingen er kopiert — lim den inn i WhatsApp." },
    en: { copied: "✅ Copied to clipboard!", waFb: "📋 Message copied — paste it directly into WhatsApp." },
    ar: { copied: "✅ تم النسخ إلى الحافظة بنجاح!", waFb: "📋 تم نسخ النص — يمكنك لصقه مباشرةً في واتساب." },
    ur: { copied: "✅ کلپ بورڈ پر کاپی ہو گیا!", waFb: "📋 پیغام کاپی ہو گیا — واٹس ایپ میں پیسٹ کریں۔" },
    fa: { copied: "✅ در حافظه کپی شد!", waFb: "📋 پیام کپی شد — آن را در واتساپ جای‌گذاری کنید." },
    ps: { copied: "✅ کاپي شو!", waFb: "📋 پیغام کاپي شو — په واټساپ کې یې ولیکئ." },
    so: { copied: "✅ Waa la koobiyeeyay!", waFb: "📋 Fariinta waa la koobiyeeyay — ku dheji WhatsApp." },
    tr: { copied: "✅ Panoya kopyalandı!", waFb: "📋 Mesaj kopyalandı — WhatsApp'a yapıştırabilirsiniz." },
    ku: { copied: "✅ Hat kopîkirin!", waFb: "📋 Peyam hat kopîkirin — li WhatsAppê pêve bike." }
  };

  function copyTextResilient(str) {
    const val = String(str || "");
    if (!val) return Promise.resolve(false);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(val).then(() => true).catch(() => {
        try {
          const ta = document.createElement("textarea");
          ta.value = val;
          ta.setAttribute("readonly", "");
          ta.className = "nks-sr-copy-ta";
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand("copy");
          ta.remove();
          return !!ok;
        } catch { return false; }
      });
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.className = "nks-sr-copy-ta";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return Promise.resolve(!!ok);
    } catch { return Promise.resolve(false); }
  }

  function openWhatsAppShare(text) {
    const raw = String(text || "").trim();
    if (!raw) return;
    const clean = raw.length > 3800 ? (raw.slice(0, 3797) + "...") : raw;
    const waUrl = "https://wa.me/?text=" + encodeURIComponent(clean);
    let opened = false;
    try {
      const a = document.createElement("a");
      a.href = waUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
      opened = true;
    } catch {}
    if (!opened) {
      try {
        const w = window.open(waUrl, "_blank", "noopener,noreferrer");
        if (w) opened = true;
      } catch {}
    }
    if (!opened) {
      copyTextResilient(clean);
      const L = COPY_WA_FB_9[currentLang] || COPY_WA_FB_9.nb;
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(L.waFb, "info", 4200);
    }
  }

  function waIconImgHtml() {
    return '<img src="images/icon-whatsapp.png?v=12.84" class="wa-ico-img" alt="" width="20" height="20" loading="lazy" decoding="async" />';
  }
  function printIconImgHtml() {
    return '<img src="images/icon-print.png?v=12.84" class="act-ico-img" alt="" width="18" height="18" loading="lazy" decoding="async" />';
  }
  function calIconImgHtml() {
    return '<img src="images/icon-calendar.png?v=12.84" class="act-ico-img" alt="" width="18" height="18" loading="lazy" decoding="async" />';
  }

  function updateWaIcsLabels() {
    const ui = getWaIcsUi();
    const dui = getDealsUi();
    const setT = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
    const setBtnMeta = (id, label) => {
      const el = document.getElementById(id);
      if (el) { el.title = label; el.setAttribute("aria-label", label); }
    };
    setBtnMeta("btn-wa-share-prayers", ui.waBtn);
    setBtnMeta("btn-wa-article", ui.waBtn);
    setBtnMeta("btn-wa-mosque", ui.waBtn);
    setBtnMeta("btn-wa-fuel", ui.waBtn);
    setBtnMeta("btn-wa-holidays", ui.waBtn);
    setBtnMeta("btn-wa-monthly-pdf", ui.waPdf);
    setT("lbl-wa-monthly-pdf", "PDF");
    setT("lbl-dl-monthly-pdf", ui.dlPdf);
    setT("lbl-dl-monthly-png", ui.dlPng || "PNG");
    setT("lbl-dl-weekly-png", ui.dlWeekPng || "7 dager PNG");
    const tPngBtn = document.getElementById("btn-prayer-today-png");
    if (tPngBtn && ui.todayPngTip) { tPngBtn.setAttribute("title", ui.todayPngTip); tPngBtn.setAttribute("aria-label", ui.todayPngTip); }
    setT("lbl-ics-article", ui.icsShort);
    setT("lbl-ics-hol-all", ui.icsAll);
    setT("qi-deals-label", dui.iconLabel);
    setT("dd-deals-label", dui.modalTitle);
    setT("ft-deals-label", dui.iconLabel);
    setT("deals-modal-title", dui.modalTitle);
  }

  function getActiveDeals() {
    const store = S.get();
    const today = getTodayHarstadISO();
    return ((store.settings && store.settings.deals) || []).filter(d => {
      if (!d || d.active === false || d.visible === false) return false;
      if (d.startDate && today < d.startDate) return false;
      if (d.endDate && today > d.endDate) return false;
      return true;
    });
  }

  function getDealsFingerprint(deals) {
    return deals.map(d => `${d.id}:${d.updatedAt || ""}:${d.startDate || ""}:${d.endDate || ""}:${d.badge || ""}:${d.storeName || ""}`).join("|");
  }

  function getCombinedDealsAlertFingerprint() {
    const wkStores = getVisibleWeeklyDealStores();
    const customDeals = getActiveDeals();
    const wk = getHarstadIsoWeekInfo();
    const wkPart = wkStores.length ? `WK:${wk.weekKey}` : "";
    const custPart = customDeals.length ? `CU:${getDealsFingerprint(customDeals)}` : "";
    return [wkPart, custPart].filter(Boolean).join("|");
  }

  function renderDealsAlertPill() {
    const row = document.getElementById("section-deals-alert");
    const txtEl = document.getElementById("deals-alert-text");
    const cntEl = document.getElementById("deals-alert-count");
    if (!row) return;
    const vis = (S.get().visibility) || {};
    if (vis.dealsAlert === false) {
      row.style.display = "none";
      return;
    }
    const wkStores = getVisibleWeeklyDealStores();
    const customDeals = getActiveDeals();
    const totalCount = wkStores.length + customDeals.length;
    if (!totalCount) {
      row.style.display = "none";
      return;
    }
    const fp = getCombinedDealsAlertFingerprint();
    const seenFp = localStorage.getItem("nks_seen_deals_fp") || "";
    if (seenFp === fp) {
      row.style.display = "none";
      return;
    }
    const ui = getDealsUi();
    const wk = getHarstadIsoWeekInfo();
    const featuredNames = [
      ...customDeals.map(d => d.storeName).filter(Boolean),
      ...wkStores.filter(s => s.cat === "gro").map(s => s.name)
    ];
    const previewNames = [...new Set(featuredNames)].slice(0, 3).join(" • ");
    if (txtEl) {
      txtEl.textContent = `${ui.alertLabel} (${ui.weekPrefix} ${wk.weekNum})${previewNames ? " — " + previewNames : ""}`;
    }
    if (cntEl) cntEl.textContent = String(totalCount);
    row.style.display = "flex";
  }

  // =========================================================================
  // 2C. HARSTAD FUEL PRICES MODULE (FREE COMMUNITY + ADMIN SYNC VIA FIREBASE)
  // =========================================================================
  let fuelActiveTab = "diesel"; // "diesel" | "petrol95"

  const FUEL_PILL_UI_9 = {
    nb: { pillLbl: "Harstad", pillD: "Diesel", pillP: "Bensin 95", modalTitle: "⛽ Drivstoffpriser i Harstad" },
    en: { pillLbl: "Harstad", pillD: "Diesel", pillP: "Petrol 95", modalTitle: "⛽ Harstad Fuel Prices" },
    ar: { pillLbl: "وقود هارستاد", pillD: "ديزل", pillP: "بنزين 95", modalTitle: "⛽ أسعار الوقود في هارستاد" },
    so: { pillLbl: "Shidaalka Harstad", pillD: "Diesel", pillP: "Bensin 95", modalTitle: "⛽ Qiimaha Shidaalka Harstad" },
    tr: { pillLbl: "Harstad Yakıt", pillD: "Dizel", pillP: "Benzin 95", modalTitle: "⛽ Harstad Akaryakıt Fiyatları" },
    ku: { pillLbl: "Şewata Harstad", pillD: "Dîzel", pillP: "Benzîn 95", modalTitle: "⛽ Bihayên Şewatê li Harstad" },
    ur: { pillLbl: "ہارسٹاڈ ایندھن", pillD: "ڈیزل", pillP: "پیٹرول 95", modalTitle: "⛽ ہارسٹاڈ ایندھن کی قیمتیں" },
    fa: { pillLbl: "تیل هارستاد", pillD: "دیزل", pillP: "پطرول 95", modalTitle: "⛽ قیمت تیل در هارستاد" },
    ps: { pillLbl: "د هارسټاد تیل", pillD: "ډیزل", pillP: "پټرول 95", modalTitle: "⛽ په هارسټاد کې د تیلو بیې" },
  };

  function getFuelStationsList() {
    const s = S.get().settings || {};
    const vis = S.get().visibility || {};
    const hidden = new Set(Array.isArray(vis.hiddenFuelStations) ? vis.hiddenFuelStations : []);
    return (Array.isArray(s.fuelStations) ? s.fuelStations : []).filter(st => st && !hidden.has(st.id));
  }

  function formatFuelAge(isoStr, ui) {
    if (!isoStr) return { text: "", stale: true };
    const ms = Date.now() - Date.parse(isoStr);
    if (!Number.isFinite(ms) || ms < 0) return { text: ui.justNow, stale: false };
    const mins = Math.floor(ms / 60000);
    if (mins < 2) return { text: ui.justNow, stale: false };
    if (mins < 60) return { text: ui.minsAgo(mins), stale: false };
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return { text: ui.hoursAgo(hrs), stale: false };
    return { text: ui.staleTag(hrs), stale: true };
  }

  function formatKrPrice(val) {
    const n = Number(val);
    if (!Number.isFinite(n) || n <= 0) return "—";
    return n.toFixed(2).replace(".", ",");
  }

  function renderFuelPill() {
    const pill = document.getElementById("fuel-prices-pill");
    if (!pill) return;
    const ui = getFuelUi();
    const stations = getFuelStationsList();
    const dPrices = stations.map(s => Number(s.diesel)).filter(n => Number.isFinite(n) && n > 0);
    const pPrices = stations.map(s => Number(s.petrol95)).filter(n => Number.isFinite(n) && n > 0);
    const minD = dPrices.length ? Math.min(...dPrices) : null;
    const minP = pPrices.length ? Math.min(...pPrices) : null;

    const setT = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
    setT("fuel-pill-label", ui.pillLbl);
    setT("fuel-pill-d-lbl", ui.pillD);
    setT("fuel-pill-p-lbl", ui.pillP);
    setT("fuel-pill-diesel", minD !== null ? `${formatKrPrice(minD)} kr` : "—");
    setT("fuel-pill-petrol", minP !== null ? `${formatKrPrice(minP)} kr` : "—");
    setT("fuel-modal-title", stripLeadingEmoji(ui.modalTitle));
    pill.title = ui.modalTitle;
  }

  function ensureFuelDealsModule() {
    return ensureAppModule("fuel_deals", "js/mod-fuel-deals.js?v=12.84", () => !!window.__NKS_MOD_FUEL_DEALS);
  }
  function shareFuelWhatsApp() {
    ensureFuelDealsModule().then((ok) => {
      if (ok && window.__NKS_MOD_FUEL_DEALS) window.__NKS_MOD_FUEL_DEALS.shareFuelWhatsApp();
    });
  }
  function renderFuelModal() {
    if (window.__NKS_MOD_FUEL_DEALS) { window.__NKS_MOD_FUEL_DEALS.renderFuelModal(); return; }
    const body = document.getElementById("fuel-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml();
    ensureFuelDealsModule().then((ok) => {
      const m = document.getElementById("modal-fuel");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_FUEL_DEALS.renderFuelModal();
    });
  }
  function renderDealsModal() {
    if (window.__NKS_MOD_FUEL_DEALS) { window.__NKS_MOD_FUEL_DEALS.renderDealsModal(); return; }
    const body = document.getElementById("deals-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml();
    ensureFuelDealsModule().then((ok) => {
      const m = document.getElementById("modal-deals");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_FUEL_DEALS.renderDealsModal();
    });
  }

  function escapeIcsText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/\r?\n/g, "\\n")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,");
  }

  function parseIsoDateYmd(dateStr) {
    const s = String(dateStr || "").trim();
    const m1 = s.match(/^(\d{4})[-.\/](\d{1,2})[-.\/](\d{1,2})/);
    if (m1) return { y: Number(m1[1]), m: Number(m1[2]), d: Number(m1[3]) };
    const m2 = s.match(/^(\d{1,2})[-.\/](\d{1,2})[-.\/](\d{4})/);
    if (m2) return { y: Number(m2[3]), m: Number(m2[2]), d: Number(m2[1]) };
    return null;
  }

  function fmtIcsYmd(y, m, d) {
    return `${y}${String(m).padStart(2, "0")}${String(d).padStart(2, "0")}`;
  }

  function downloadIcsFile(filename, events) {
    if (!Array.isArray(events) || !events.length) return;
    const nowStamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Nor Kultursenter//Website Calendar//NO",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH"
    ];
    events.forEach((ev, idx) => {
      const ymd = parseIsoDateYmd(ev.iso);
      if (!ymd) return;
      const startStr = fmtIcsYmd(ymd.y, ymd.m, ymd.d);
      const nextDt = new Date(Date.UTC(ymd.y, ymd.m - 1, ymd.d + 1));
      const endStr = fmtIcsYmd(nextDt.getUTCFullYear(), nextDt.getUTCMonth() + 1, nextDt.getUTCDate());
      const uid = `${ev.uid || ("nks-" + startStr + "-" + idx)}@norkultursenter.no`;
      lines.push("BEGIN:VEVENT");
      lines.push(`UID:${uid}`);
      lines.push(`DTSTAMP:${nowStamp}`);
      lines.push(`DTSTART;VALUE=DATE:${startStr}`);
      lines.push(`DTEND;VALUE=DATE:${endStr}`);
      lines.push(`SUMMARY:${escapeIcsText(ev.title || "Nor Kultursenter")}`);
      if (ev.desc) lines.push(`DESCRIPTION:${escapeIcsText(ev.desc)}`);
      lines.push(`LOCATION:${escapeIcsText(ev.location || "Nor Kultursenter, Strandgata 19, 9405 Harstad")}`);
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename || "norkultursenter-harstad.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  function shareTodayPrayersWhatsApp() {
    if (!window.TawkitEngine) return;
    const p = getHarstadNowParts();
    const t = window.TawkitEngine.computeDay(p.year, p.month, p.day);
    const gregStr = formatLocalizedDate(p.now, currentLang);
    const hijriStr = formatHijriDate(p.now, currentLang);
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const isFri = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay() === 5;
    const origin = getSiteOriginUrl();
    const lines = [
      `🕌 *${U.tMain("prayerTitle")}*`,
      `📅 ${gregStr}`,
      `🌙 ${hijriStr}`,
      "",
      `• ${U.tMain("fajr")}: *${t.fajr}*`,
      `• ${U.tMain("sunriseLabel")}: ${t.sunrise}`,
      `• ${U.tMain("dhuhr")}: *${t.dhuhr}*`,
      `• ${U.tMain("asr")}: *${t.asr}*`,
      `• ${U.tMain("maghrib")}: *${t.maghrib}*`,
      `• ${U.tMain("isha")}: *${t.isha}*`
    ];
    if (isFri) lines.push(`• ${U.tMain("jumuah")}: *${jumuahTime}*`);
    lines.push(
      "",
      `📍 ${U.tMain("brandName")} – Strandgata 19, Harstad`,
      `🔗 ${origin}?open=prayers`,
      `🌐 ${origin}`
    );
    openWhatsAppShare(lines.join("\n"));
  }

  function shareArticleWhatsApp(id) {
    const item = (S.get().news || []).find(n => n.id === id);
    if (!item) return;
    const title = U.pickLang(item.title, currentLang);
    const excerpt = U.pickLang(item.excerpt, currentLang);
    const cat = getCategoryLabel(item.category);
    const origin = getSiteOriginUrl();
    const directUrl = `${origin}?open=news&id=${encodeURIComponent(item.id)}`;
    const lines = [
      `📰 *${title}*`,
      `🏷️ ${cat} | 📅 ${item.date || ""}`,
      excerpt ? `\n${excerpt}` : "",
      `\n🏛️ ${U.tMain("brandName")} – Harstad`,
      `🔗 ${directUrl}`,
      `🌐 ${origin}`
    ].filter(Boolean);
    openWhatsAppShare(lines.join("\n"));
  }

  function downloadArticleIcs(id) {
    const item = (S.get().news || []).find(n => n.id === id);
    if (!item) return;
    const title = U.pickLang(item.title, currentLang);
    const excerpt = U.pickLang(item.excerpt, currentLang);
    const origin = getSiteOriginUrl();
    downloadIcsFile(`NKS-${item.date || "event"}.ics`, [{
      uid: `news-${item.id}`,
      iso: item.date || getTodayHarstadISO(),
      title: `${title} — ${U.tMain("brandName")}`,
      desc: `${excerpt}\n${origin}?open=news&id=${encodeURIComponent(item.id)}\n${origin}`
    }]);
  }

  const JUMUAH_ICS_UI = {
    nb: { btnShort: "Fredagsbønn & hendelser (.ics)", btnMini: "Kalender: Fredagsbønn (.ics)", summary: "Fredagsbønn (Jumuah) — Nor Kultursenter", desc: "Ukentlig fredagsbønn kl. {t} i Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ Kalenderfil (.ics) for ukentlig fredagsbønn og kommende hendelser er lastet ned!" },
    en: { btnShort: "Friday Prayer & Events (.ics)", btnMini: "Calendar: Friday Prayer (.ics)", summary: "Friday Prayer (Jumuah) — Nor Kultursenter", desc: "Weekly Friday prayer at {t} at Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ Calendar file (.ics) for weekly Friday prayer & upcoming events downloaded!" },
    ar: { btnShort: "رزنامة الجمعة والمناسبات (.ics)", btnMini: "أضف الجمعة للتقويم (.ics)", summary: "صلاة الجمعة — مركز نور الثقافي", desc: "صلاة الجمعة الأسبوعية الساعة {t} في مقر المركز Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ تم تنزيل ملف التقويم (.ics) لصلاة الجمعة الأسبوعية والمناسبات القادمة!" },
    so: { btnShort: "Jimcaha & Munaasabadaha (.ics)", btnMini: "Kalandar: Jimcaha (.ics)", summary: "Salaadda Jimcaha — Nor Kultursenter", desc: "Salaadda Jimcaha toddobaadlaha ah {t} ee Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ Faylka kalandarka (.ics) ee Jimcaha iyo munaasabadaha waa la soo dejiyay!" },
    tr: { btnShort: "Cuma & Etkinlik Takvimi (.ics)", btnMini: "Takvim: Cuma Namazı (.ics)", summary: "Cuma Namazı — Nor Kultursenter", desc: "Haftalık Cuma namazı saat {t}, Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ Haftalık Cuma namazı ve yaklaşan etkinlikler takvim dosyası (.ics) indirildi!" },
    ku: { btnShort: "Salnameya Înê & Çalakiyan (.ics)", btnMini: "Salname: Nimêja Înê (.ics)", summary: "Nimêja Înê — Nor Kultursenter", desc: "Nimêja Înê ya heftane saet {t} li Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ Pelê salnameyê (.ics) ji bo Nimêja Înê û çalakiyan hat daxistin!" },
    ur: { btnShort: "جمعہ اور تقریبات کیلنڈر (.ics)", btnMini: "کیلنڈر: نمازِ جمعہ (.ics)", summary: "نمازِ جمعہ — نور کلچرل سینٹر", desc: "ہفتہ وار نمازِ جمعہ {t} بجے بمقام Strandgata 19, 9405 Harstad (norkultursenter.no)۔", toastOk: "✅ ہفتہ وار نمازِ جمعہ اور آئندہ تقریبات کی کیلنڈر فائل (.ics) ڈاؤن لوڈ ہو گئی!" },
    fa: { btnShort: "تقویم نماز جمعه و مناسبت‌ها (.ics)", btnMini: "افزودن جمعه به تقویم (.ics)", summary: "نماز جمعه — مرکز فرهنگی نور", desc: "نماز جمعه هفتگی ساعت {t} در Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ فایل تقویم (.ics) نماز جمعه هفتگی و رویدادهای پیش‌رو دانلود شد!" },
    ps: { btnShort: "د جمعې او مناسبتونو کالینډر (.ics)", btnMini: "کالینډر: د جمعې لمونځ (.ics)", summary: "د جمعې لمونځ — د هارسټاد نور کلتوري مرکز", desc: "اوونیز د جمعې لمونځ په {t} بجو په Strandgata 19, 9405 Harstad کې (norkultursenter.no).", toastOk: "✅ د جمعې لمانځه او راتلونکو پروګرامونو د کالینډر فایل (.ics) ډاونلوډ شو!" }
  };


  function shareGreetingWhatsApp(id) {
    const item = (S.get().greetings || []).find(g => g.id === id);
    if (!item) return;
    const ui = getGreetingsUi();
    const badge = item.type === "condolence" ? ui.badgeCo : ui.badgeGr;
    const title = resolveGreetingField(item, "title");
    const msg = resolveGreetingField(item, "message");
    const origin = getSiteOriginUrl();
    const directUrl = `${origin}greetings.html?id=${encodeURIComponent(item.id)}`;
    const lines = [
      badge,
      `*${title}*`,
      msg,
      `📅 ${item.date || ""}`,
      `🏛️ ${U.tMain("brandName")} – Harstad`,
      `🔗 ${directUrl}`,
      `🌐 ${origin}`
    ].filter(Boolean);
    openWhatsAppShare(lines.join("\n"));
  }

  function shareSingleHolidayWhatsApp(iso, title) {
    const origin = getSiteOriginUrl();
    const [yy, mm, dd] = String(iso || "").split("-");
    const dateDisp = (dd && mm && yy) ? `${dd}.${mm}.${yy}` : iso;
    const dayName = iso ? formatHolidayWeekday(iso, currentLang) : "";
    const lines = [
      `🗓️ *${title}*`,
      `📅 ${dayName ? dayName + " – " : ""}${dateDisp}`,
      `🏛️ ${U.tMain("brandName")} – Harstad`,
      `🔗 ${origin}?open=holidays`,
      `🌐 ${origin}`
    ].filter(Boolean);
    openWhatsAppShare(lines.join("\n"));
  }

  function shareHolidaysListWhatsApp() {
    const list = window._nksLastHolidaysList || [];
    const ui = getHolidaysUi();
    const origin = getSiteOriginUrl();
    const todayIso = getTodayHarstadISO();
    const upcoming = list.filter(h => h.iso >= todayIso).slice(0, 8);
    const chosen = upcoming.length ? upcoming : list.slice(0, 8);
    const lines = [
      `*${ui.modalTitle}*`,
      "",
      ...chosen.map(h => {
        const [yy, mm, dd] = String(h.iso || "").split("-");
        return `• ${dd}.${mm}.${yy} — ${h.title}`;
      }),
      "",
      `🏛️ ${U.tMain("brandName")} – Harstad`,
      `🔗 ${origin}?open=holidays`,
      `🌐 ${origin}`
    ];
    openWhatsAppShare(lines.join("\n"));
  }

  // Pure-browser A4 Single-Page JPEG-in-PDF builder (100% offline, full Arabic/Urdu/Norwegian font rendering via Canvas)
  function wrapJpegPagesAsA4PdfBlob(pages) {
    const list = Array.isArray(pages) && pages.length ? pages : [];
    const enc = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let pos = 0;
    const pushStr = (s) => {
      const b = enc.encode(s);
      chunks.push(b);
      pos += b.length;
    };
    const pushBytes = (u8) => {
      chunks.push(u8);
      pos += u8.length;
    };

    pushStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    // 1: Catalog
    offsets.push(pos);
    pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    // 2: Pages (kids are 3, 6, 9, ...)
    const kidRefs = list.map((_, idx) => `${3 + idx * 3} 0 R`).join(" ");
    offsets.push(pos);
    pushStr(`2 0 obj\n<< /Type /Pages /Kids [${kidRefs}] /Count ${list.length} >>\nendobj\n`);

    list.forEach((pg, idx) => {
      const pageObjId = 3 + idx * 3;
      const imgObjId = 4 + idx * 3;
      const cntObjId = 5 + idx * 3;
      offsets.push(pos);
      pushStr(`${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im${idx} ${imgObjId} 0 R >> >> /Contents ${cntObjId} 0 R >>\nendobj\n`);
      offsets.push(pos);
      pushStr(`${imgObjId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pg.imgWidth} /Height ${pg.imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.jpegUint8.length} >>\nstream\n`);
      pushBytes(pg.jpegUint8);
      pushStr("\nendstream\nendobj\n");
      const content = `q\n595.28 0 0 841.89 0 0 cm\n/Im${idx} Do\nQ\n`;
      offsets.push(pos);
      pushStr(`${cntObjId} 0 obj\n<< /Length ${content.length} >>\nstream\n${content}endstream\nendobj\n`);
    });

    const xrefPos = pos;
    pushStr(`xref\n0 ${offsets.length}\n`);
    pushStr("0000000000 65535 f \n");
    for (let i = 1; i < offsets.length; i++) {
      pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
    }
    pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);
    return new Blob(chunks, { type: "application/pdf" });
  }

  function wrapJpegBytesAsA4PdfBlob(jpegUint8, imgWidth, imgHeight) {
    return wrapJpegPagesAsA4PdfBlob([{ jpegUint8, imgWidth, imgHeight }]);
  }

  const DOC_PDF_UI_9 = {
    nb: { busy: "⏳ Lager A4 PDF-fil...", done: "✅ PDF-filen er klar og lagret!", err: "⚠️ Kunne ikke lage PDF — prøver utskrift." },
    en: { busy: "⏳ Generating A4 PDF...", done: "✅ A4 PDF is ready!", err: "⚠️ Could not build PDF — falling back to print." },
    ar: { busy: "⏳ جارٍ تجهيز ملف PDF (A4)...", done: "✅ تم تجهيز ملف PDF بنجاح!", err: "⚠️ تعذّر إنشاء PDF — جارٍ فتح الطباعة." },
    ur: { busy: "⏳ A4 PDF تیار کی جا رہی ہے...", done: "✅ PDF فائل تیار ہے!", err: "⚠️ PDF نہیں بن سکی — پرنٹ کھولا جا رہا ہے۔" },
    fa: { busy: "⏳ در حال ساخت فایل PDF (A4)...", done: "✅ فایل PDF آماده شد!", err: "⚠️ ساخت PDF ممکن نشد — در حال باز کردن چاپ." },
    ps: { busy: "⏳ د A4 PDF فایل جوړېږي...", done: "✅ PDF فایل چمتو شو!", err: "⚠️ PDF جوړ نه شو — چاپ پرانیستل کېږي." },
    so: { busy: "⏳ Waxaa la samaynayaa A4 PDF...", done: "✅ Faylka PDF waa diyaar!", err: "⚠️ PDF lagama samayn karin — daabacaad ayaa la furayaa." },
    tr: { busy: "⏳ A4 PDF hazırlanıyor...", done: "✅ PDF dosyası hazır!", err: "⚠️ PDF oluşturulamadı — yazdırma açılıyor." },
    ku: { busy: "⏳ Pelê A4 PDF tê amadekirin...", done: "✅ Pelê PDF amade ye!", err: "⚠️ PDF nehat çêkirin — çapkirin vedibe." }
  };

  async function canvasToJpegPageObj(canvas) {
    if (typeof canvas.toBlob === "function") {
      try {
        const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.88));
        if (blob && typeof blob.arrayBuffer === "function") {
          const buf = await blob.arrayBuffer();
          return { jpegUint8: new Uint8Array(buf), imgWidth: canvas.width, imgHeight: canvas.height };
        }
      } catch {}
    }
    const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
    const b64 = dataUrl.split(",")[1] || "";
    const bin = atob(b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return { jpegUint8: u8, imgWidth: canvas.width, imgHeight: canvas.height };
  }

  function loadImgForPdfCanvas(src) {
    return new Promise((resolve) => {
      if (!src) { resolve(null); return; }
      const raw = String(src).trim();
      const isDataOrLocal = raw.startsWith("data:") || raw.startsWith("blob:") || !/^https?:\/\//i.test(raw) || raw.startsWith(location.origin);
      const tryDirect = () => {
        const im = new Image();
        if (!isDataOrLocal) im.crossOrigin = "anonymous";
        im.onload = () => resolve(im.naturalWidth > 0 ? im : null);
        im.onerror = () => {
          if (!isDataOrLocal && typeof fetch === "function") {
            fetchRawWithTimeout(raw, { mode: "cors" }, 7000)
              .then(r => r.ok ? r.blob() : null)
              .then(bl => {
                if (!bl) { resolve(null); return; }
                const bu = URL.createObjectURL(bl);
                const im2 = new Image();
                im2.onload = () => { URL.revokeObjectURL(bu); resolve(im2.naturalWidth > 0 ? im2 : null); };
                im2.onerror = () => { URL.revokeObjectURL(bu); resolve(null); };
                im2.src = bu;
              })
              .catch(() => resolve(null));
          } else {
            resolve(null);
          }
        };
        im.src = raw;
      };
      tryDirect();
    });
  }

  function buildPrintLayoutHtml(cfg) {
    const o = cfg || {};
    const isRtl = typeof o.isRtl === "boolean" ? o.isRtl : isRtlLangCode(currentLang);
    const title = String(o.title || U.tMain("brandName") || "Nor Kultursenter");
    const orgName = U.tMain("footerOrgName") || "Nor Kultursenter";
    const orgAddr = U.tMain("footerAddress") || "Strandgata 19, 9405 Harstad";
    const orgNr = U.tMain("footerOrgNr") || "Org.nr. 995 361 485";
    const subLine = o.subtitle ? String(o.subtitle) : (title.trim() === orgName.trim() ? `${orgAddr} • ${orgNr}` : `${orgName} • ${orgAddr} • ${orgNr}`);
    const isoH = (s) => (isRtl && U && typeof U.isolateLtrHtml === "function") ? U.isolateLtrHtml(s) : s;
    const subLineHtml = isoH(U.escapeHtml(subLine));
    const metaRight = o.metaRightHtml ? `<div class="nks-print-head-meta">${isoH(o.metaRightHtml)}</div>` : "";
    const safeBodyHtml = isoH(o.bodyHtml || "");
    const footOrgHtml = isoH(`${U.escapeHtml(orgName)} • ${U.escapeHtml(orgAddr)}`);
    const directUrl = String(o.directUrl || getSiteOriginUrl() || "https://norkultursenter.no/").trim();
    const fontFam = isRtl ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif';
    return `
      <table class="nks-print-layout" dir="${isRtl ? "rtl" : "ltr"}" data-nks-ff="${fontFam}">
        <thead>
          <tr>
            <td>
              <div class="nks-print-header">
                <div class="nks-print-header-main">
                  <img src="${U.escapeHtml(getBrandLogoUrl())}" class="print-brand-logo print-keep-color" alt="Nor Kultursenter" width="44" height="44" loading="eager" decoding="sync" />
                  <div class="nks-u-23">
                    <h2 class="nks-print-head-title">${isoH(U.escapeHtml(title))}</h2>
                    <div class="nks-print-head-sub">${subLineHtml}</div>
                  </div>
                </div>
                ${metaRight}
              </div>
            </td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div class="nks-print-body">${safeBodyHtml}</div>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td>
              <div class="nks-print-footer">
                <span class="nks-print-footer-url" dir="ltr">${U.escapeHtml(directUrl)}</span>
                <span class="nks-print-footer-page" dir="ltr">1 / 1</span>
                <span class="nks-print-footer-org">${footOrgHtml}</span>
              </div>
            </td>
          </tr>
        </tfoot>
      </table>`;
  }
  window.NKS_BUILD_PRINT_LAYOUT = buildPrintLayoutHtml;

  function escapeCssPrintStr(s) {
    return String(s || "").replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ").trim();
  }

  function waitForPrintRootImages(pr, timeoutMs) {
    if (!pr) return Promise.resolve();
    const imgs = Array.from(pr.querySelectorAll("img"));
    if (!imgs.length) return Promise.resolve();
    const waitList = imgs.map((im) => {
      try {
        im.setAttribute("loading", "eager");
        im.setAttribute("decoding", "sync");
      } catch {}
      if (im.complete && im.naturalWidth > 0) {
        return (typeof im.decode === "function") ? im.decode().catch(() => {}) : Promise.resolve();
      }
      return new Promise((res) => {
        const done = () => {
          im.removeEventListener("load", done);
          im.removeEventListener("error", done);
          if (typeof im.decode === "function" && im.naturalWidth > 0) {
            im.decode().catch(() => {}).finally(res);
          } else {
            res();
          }
        };
        im.addEventListener("load", done, { once: true });
        im.addEventListener("error", done, { once: true });
        const curSrc = im.getAttribute("src");
        if (curSrc && !im.complete) {
          im.src = curSrc;
        }
      });
    });
    const maxWait = Number(timeoutMs) || 2600;
    return Promise.race([
      Promise.all(waitList),
      new Promise((res) => setTimeout(res, maxWait))
    ]).then(() => {
      // Smart zero-crop physical sizing: when an article has >=3 photos (grid + standalone), balance standalone photo height (86mm) so text + photos fit cleanly without orphan trailing pages!
      const allMediaWraps = pr.querySelectorAll(".print-media-wrap, .article-inline-img-wrap");
      const isMultiPhotoDoc = allMediaWraps.length >= 3 || !!pr.querySelector(".article-img-grid");
      allMediaWraps.forEach((wrap) => {
        if (wrap.closest(".article-img-grid")) return;
        const im = wrap.querySelector("img:not(.img-watermark):not(.print-brand-logo)");
        if (!im || !im.naturalWidth || !im.naturalHeight) return;
        const ratio = im.naturalWidth / im.naturalHeight;
        const isBp = wrap.classList.contains("is-blueprint-wrap");
        const maxWmm = 188;
        const maxHmm = isBp ? 100 : (isMultiPhotoDoc ? 86 : (ratio < 0.92 ? 102 : 114));
        const fitWmm = Math.min(maxWmm, Math.max(48, maxHmm * ratio));
        wrap.style.width = fitWmm.toFixed(1) + "mm";
        wrap.style.maxWidth = "100%";
      });
    });
  }

  function ensurePrintPdfModule() {
    return ensureAppModule("print_pdf", "js/mod-print-pdf.js?v=12.84", () => !!window.__NKS_MOD_PRINT_PDF);
  }
  async function triggerScopedDesktopPrint(pr) {
    const ok = await ensurePrintPdfModule();
    if (ok) return window.__NKS_MOD_PRINT_PDF.triggerScopedDesktopPrint(pr);
  }
  async function exportPrintRootAsA4Pdf(fileName, docTitle, opts) {
    const ok = await ensurePrintPdfModule();
    if (ok) return window.__NKS_MOD_PRINT_PDF.exportPrintRootAsA4Pdf(fileName, docTitle, opts);
    return false;
  }

  const DOC_PDF_BTN_9 = {
    nb: { lbl: "PDF", title: "Last ned offisiell A4 PDF" },
    en: { lbl: "PDF", title: "Download Official A4 PDF" },
    ar: { lbl: "PDF", title: "تحميل ملف PDF رسمي (A4)" },
    ur: { lbl: "PDF", title: "سرکاری A4 PDF ڈاؤن لوڈ کریں" },
    fa: { lbl: "PDF", title: "دانلود فایل PDF رسمی (A4)" },
    ps: { lbl: "PDF", title: "رسمي A4 PDF ډاونلوډ کړئ" },
    so: { lbl: "PDF", title: "Soo dejiso A4 PDF rasmi ah" },
    tr: { lbl: "PDF", title: "Resmî A4 PDF İndir" },
    ku: { lbl: "PDF", title: "A4 PDF ya Fermî Daxe" }
  };

  async function printOrMobilePdf(htmlContent, fileName, docTitle, opts) {
    const pr = document.getElementById("print-root");
    if (!pr) return;
    if (typeof htmlContent === "string") pr.innerHTML = htmlContent;
    if ((opts && opts.forcePdf) || isMobileOrTabletDevice()) {
      await exportPrintRootAsA4Pdf(fileName || "NKS-Harstad.pdf", docTitle || "Nor Kultursenter", opts);
    } else {
      await triggerScopedDesktopPrint(pr);
    }
  }
  window.NKS_PRINT_OR_PDF = printOrMobilePdf;

  function isMobileOrTabletDevice() {
    try {
      if (typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || "")) {
        return true;
      }
      if (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(pointer: coarse)").matches && window.innerWidth <= 1024) {
        return true;
      }
    } catch {}
    return false;
  }

  async function buildMonthlyPrayerA4PdfBlob(year, month) {
    const ok = await ensurePrintPdfModule();
    return ok ? window.__NKS_MOD_PRINT_PDF.buildMonthlyPrayerA4PdfBlob(year, month) : null;
  }

  function getSelectedMonthlyPlanYm() {
    const picker = document.getElementById("monthly-plan-picker");
    if (picker && !picker.value) {
      const p = getHarstadNowParts();
      picker.value = `${p.year}-${String(p.month).padStart(2, "0")}`;
    }
    const raw = (picker && picker.value) ? picker.value : "";
    const [yStr, mStr] = raw.split("-");
    const p = getHarstadNowParts();
    return {
      year: parseInt(yStr, 10) || p.year,
      month: parseInt(mStr, 10) || p.month
    };
  }

  async function downloadPrayerSchedulePng(mode, triggerLblId) {
    if (!window.TawkitEngine) return;
    const ui = getWaIcsUi();
    const lblEl = triggerLblId ? document.getElementById(triggerLblId) : null;
    const origTxt = lblEl ? lblEl.textContent : "";
    if (lblEl) lblEl.textContent = ui.pngBusy || "⏳ PNG...";
    try {
      const ok = await ensurePrintPdfModule();
      if (!ok || !window.__NKS_MOD_PRINT_PDF) return;
      let blob = null;
      let fileName = "";
      if (mode === "today") {
        blob = await window.__NKS_MOD_PRINT_PDF.buildTodayPrayerCardPngBlob();
        fileName = `NKS-Harstad-Today-${getTodayHarstadISO()}.png`;
      } else if (mode === "weekly") {
        blob = await window.__NKS_MOD_PRINT_PDF.buildWeeklyPrayerPngBlob();
        fileName = `NKS-Harstad-7Days-${getTodayHarstadISO()}.png`;
      } else {
        const { year, month } = getSelectedMonthlyPlanYm();
        blob = await window.__NKS_MOD_PRINT_PDF.buildMonthlyPrayerPngBlob(year, month);
        fileName = `NKS-Harstad-PrayerTimes-${year}-${String(month).padStart(2, "0")}.png`;
      }
      if (!blob) return;
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
      if (isMobile && typeof File !== "undefined" && navigator.share && navigator.canShare) {
        try {
          const pngFile = new File([blob], fileName, { type: "image/png" });
          if (navigator.canShare({ files: [pngFile] })) {
            await navigator.share({ files: [pngFile], title: fileName });
            return;
          }
        } catch (e) {
          if (e && e.name === "AbortError") return;
        }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => { try { URL.revokeObjectURL(url); } catch {} }, 60000);
      if (typeof window.NKS_TOAST === "function") {
        window.NKS_TOAST(ui.pngDone || "✅ PNG!", "success", 3200);
      }
    } catch {
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST("⚠️ PNG", "warn", 3000);
    } finally {
      if (lblEl) lblEl.textContent = origTxt;
    }
  }

  async function downloadMonthlyPlanPdf(triggerLblId) {
    if (!window.TawkitEngine) return;
    const { year, month } = getSelectedMonthlyPlanYm();
    const ui = getWaIcsUi();
    const lblEl = triggerLblId ? document.getElementById(triggerLblId) : null;
    const origText = lblEl ? lblEl.textContent : "";
    if (lblEl) lblEl.textContent = ui.waPdfBusy;

    try {
      const pdfBlob = await buildMonthlyPrayerA4PdfBlob(year, month);
      const fileName = `NKS-Harstad-PrayerTimes-${year}-${String(month).padStart(2, "0")}.pdf`;
      const isIOS = typeof navigator !== "undefined" && (/iPad|iPhone|iPod/.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));

      // On iPhone/iPad, native Share sheet lets the user save directly to Files or AirPrint with 1 tap
      if (isIOS && typeof File !== "undefined" && navigator.share && navigator.canShare) {
        try {
          const pdfFile = new File([pdfBlob], fileName, { type: "application/pdf" });
          if (navigator.canShare({ files: [pdfFile] })) {
            await navigator.share({ files: [pdfFile], title: fileName });
            return;
          }
        } catch (e) {
          if (e && e.name === "AbortError") return;
        }
      }

      const blobUrl = URL.createObjectURL(pdfBlob);
      if (isIOS) {
        window.open(blobUrl, "_blank", "noopener,noreferrer");
      } else {
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = fileName;
        a.rel = "noopener";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      if (typeof window.NKS_TOAST === "function") {
        window.NKS_TOAST(`✅ ${ui.dlPdfDone}`, "success", 4000);
      }
    } finally {
      if (lblEl && origText) lblEl.textContent = origText;
    }
  }

  async function shareMonthlyPlanPdfWhatsApp() {
    const btnLbl = document.getElementById("lbl-wa-monthly-pdf");
    if (!window.TawkitEngine) return;
    const { year, month } = getSelectedMonthlyPlanYm();
    const ui = getWaIcsUi();
    if (btnLbl) btnLbl.textContent = "⏳";

    try {
      const pdfBlob = await buildMonthlyPrayerA4PdfBlob(year, month);
      const fileName = `NKS-Harstad-PrayerTimes-${year}-${String(month).padStart(2, "0")}.pdf`;
      const origin = getSiteOriginUrl();
      const directUrl = `${origin}?open=monthly-plan&month=${year}-${String(month).padStart(2, "0")}`;
      const mpLocaleMap = { nb: "nb-NO", en: "en-GB", ar: "ar-EG", ur: "ur-PK", fa: "fa-AF", ps: "ps-AF", so: "so-SO", tr: "tr-TR", ku: "ku" };
      const monthTitle = new Intl.DateTimeFormat(mpLocaleMap[currentLang] || "nb-NO", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
      const shareMsg = [
        `🕌 *${U.tMain("prayerTitle")} — ${monthTitle}*`,
        `📍 ${U.tMain("brandName")} – Strandgata 19, Harstad`,
        `🔗 ${directUrl}`,
        `🌐 ${origin}`
      ].join("\n");

      let sharedNative = false;
      try {
        if (typeof File !== "undefined" && navigator.share && navigator.canShare) {
          const pdfFile = new File([pdfBlob], fileName, { type: "application/pdf" });
          if (navigator.canShare({ files: [pdfFile] })) {
            await navigator.share({ files: [pdfFile], title: `${U.tMain("prayerTitle")} — ${monthTitle}`, text: shareMsg });
            sharedNative = true;
          }
        }
      } catch (e) {
        if (e && e.name === "AbortError") {
          sharedNative = true;
        }
      }

      if (!sharedNative) {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(pdfBlob);
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(a.href), 2500);
        if (typeof window.NKS_TOAST === "function") {
          window.NKS_TOAST(ui.waPdfFallback, "info", 5500);
        }
        openWhatsAppShare(shareMsg);
      }
    } finally {
      if (btnLbl) btnLbl.textContent = "PDF";
    }
  }

  function applySectionVisibility() {
    const vis = (S.get().visibility) || {};
    const svcs = vis.services || {};

    const showPrayer = vis.prayerCard !== false;
    const showCar = vis.heroCarousel !== false;
    const showWis = vis.wisdom !== false;
    const showRightCol = showCar || showWis;

    const map = [
      ["section-ticker-bar", vis.ticker !== false],
      ["currency-rates-pill", vis.currency !== false],
      ["fuel-prices-pill", vis.fuelPrices !== false],
      ["section-currency-bar", (vis.currency !== false) || (vis.fuelPrices !== false)],
      ["hero-carousel", showCar],
      ["wisdom-card", showWis],
      ["section-pillars", vis.pillars !== false],
      ["news-section", vis.news !== false],
      ["greetings-section", vis.greetings !== false],
      ["prayer-holiday-bar", vis.prayerHolidayBar !== false],
      ["prayer-adhan-bar", vis.prayerAdhan !== false],
      ["btn-open-monthly-plan", vis.prayerMonthlyBtn !== false],
      ["prayer-ramadan-row", isRamadanTimetableActive() && vis.prayerRamadanBtn !== false],
      ["prayer-celestial-strip", vis.prayerAstrolabeHeader !== false],
      ["nks-kinetic-sculpture", vis.andalusEmblem !== false],
      ["btn-open-astronomy", vis.astronomyTools !== false],
      ["btn-open-mosque-tv", vis.mosqueTvMode !== false],
      ["prayer-astro-row", (vis.astronomyTools !== false) || (vis.mosqueTvMode !== false)],
      ["btn-footer-monthly-plan", vis.prayerMonthlyBtn !== false]
    ];
    map.forEach(([id, show]) => {
      const el = document.getElementById(id);
      if (el) { el.classList.toggle("nks-init-hidden", !show); el.style.display = show ? "" : "none"; }
    });
    applyRamadanSiteTheme();
    applyCivicHolidayTheme();

    // Prayer card & internal sub-blocks
    const pCard = document.querySelector(".prayer-card");
    if (pCard) pCard.style.display = showPrayer ? "" : "none";
    const clkBox = document.querySelector(".digital-clock-box");
    if (clkBox) clkBox.style.display = vis.prayerClock !== false ? "" : "none";
    const wxGrid = document.querySelector(".weather-sun-grid");
    if (wxGrid) wxGrid.style.display = vis.prayerWeather !== false ? "" : "none";
    const wxBar = document.querySelector(".weather-condition-bar");
    if (wxBar) wxBar.style.display = vis.prayerWeather !== false ? "" : "none";

    // Hero grid responsive adaptation if one side or both are hidden
    const heroRight = document.querySelector(".hero-right-col");
    if (heroRight) heroRight.style.display = showRightCol ? "" : "none";
    const heroGrid = document.querySelector(".hero-grid");
    if (heroGrid) heroGrid.classList.toggle("single-col", !showPrayer || !showRightCol);
    const heroSec = document.querySelector(".hero-section");
    if (heroSec) heroSec.style.display = (showPrayer || showRightCol) ? "" : "none";

    // Section-linked nav elements (e.g. News link)
    document.querySelectorAll("[data-vis-section]").forEach(el => {
      const sk = el.getAttribute("data-vis-section");
      const show = vis[sk] !== false;
      el.hidden = !show;
      el.classList.toggle("nks-vis-hidden", !show);
      el.style.display = show ? "" : "none";
    });

    // Individual services across Quick Icons, Dropdown, Top Nav & Footer
    document.querySelectorAll("[data-vis-service]").forEach(el => {
      const k = el.getAttribute("data-vis-service");
      const show = svcs[k] !== false;
      el.hidden = !show;
      el.classList.toggle("nks-vis-hidden", !show);
      el.style.display = show ? "" : "none";
    });

    // Quick Icons Grid adaptive columns & container visibility
    const qiSec = document.getElementById("section-quick-icons");
    const qiGrid = document.getElementById("quick-icons-grid");
    if (qiSec && qiGrid) {
      const visQiCnt = Array.from(qiGrid.querySelectorAll(".quick-icon-btn")).filter(b => !b.hidden && !b.classList.contains("nks-vis-hidden") && b.style.display !== "none").length;
      qiSec.style.display = (vis.quickIcons !== false && visQiCnt > 0) ? "" : "none";
      const cols = visQiCnt >= 11 ? 6 : (visQiCnt >= 9 ? 5 : (visQiCnt === 8 ? 4 : (visQiCnt > 0 ? visQiCnt : 5)));
      qiGrid.style.setProperty("--qi-cols", String(cols));
    }

    // Hide Pages dropdown if all its items are hidden
    const ddWrap = document.getElementById("pages-dropdown");
    if (ddWrap) {
      const visDdCnt = Array.from(ddWrap.querySelectorAll(".dropdown-item")).filter(b => b.style.display !== "none").length;
      ddWrap.style.display = visDdCnt > 0 ? "" : "none";
    }

    // Global WhatsApp share button visibility toggle
    const showWa = vis.whatsappShare !== false;
    document.querySelectorAll(".btn-wa-share, .btn-wa-prayer, .occasion-wa-btn").forEach(el => {
      el.style.display = showWa ? "" : "none";
    });

    // Footer Legal & Services columns adaptive visibility
    const ftLegCol = document.getElementById("footer-col-legal");
    if (ftLegCol) {
      const visLegCnt = Array.from(ftLegCol.querySelectorAll("li")).filter(li => li.style.display !== "none").length;
      ftLegCol.style.display = (vis.footerLegal !== false && visLegCnt > 0) ? "" : "none";
    }
    const ftSvcCol = document.getElementById("footer-col-services");
    const ftGrid = document.querySelector(".site-footer .footer-grid");
    if (ftSvcCol) {
      const visFtCnt = Array.from(ftSvcCol.querySelectorAll("li")).filter(li => li.style.display !== "none").length;
      ftSvcCol.style.display = visFtCnt > 0 ? "" : "none";
      const hiddenCols = (ftSvcCol.style.display === "none" ? 1 : 0) + (ftLegCol && ftLegCol.style.display === "none" ? 1 : 0);
      if (ftGrid) ftGrid.classList.toggle("cols-3", hiddenCols === 1);
    }
  }

  function pickPillarLangOrDefault(obj, i18nKey) {
    const raw = (obj && typeof obj === "object" && obj[currentLang]) ? String(obj[currentLang]).trim() : "";
    const nbVal = (obj && typeof obj === "object" && obj.nb) ? String(obj.nb).trim() : "";
    const defTxt = U.tMain(i18nKey);
    const isRtl = isRtlLangCode(currentLang);
    const badFallback = (currentLang !== "nb") && (!raw || (isRtl && !/[\u0600-\u06FF]/.test(raw)) || (raw === nbVal && defTxt && defTxt !== nbVal));
    if (!badFallback && raw) return raw;
    if (defTxt && defTxt !== i18nKey) return defTxt;
    return U.pickLang(obj, currentLang) || "";
  }

  function renderPillarsSection() {
    const sec = document.getElementById("section-pillars");
    const grid = document.getElementById("home-pillars-grid");
    const titleEl = document.getElementById("pillars-section-title");
    const subEl = document.getElementById("pillars-section-sub");
    if (!sec || !grid) return;

    const store = S.get();
    const vis = store.visibility || {};
    const cs = store.communitySection;
    if (vis.pillars === false) {
      sec.style.display = "none";
      return;
    }

    if (titleEl) titleEl.textContent = pickPillarLangOrDefault(cs && cs.title, "pillarsTitle");
    if (subEl) subEl.textContent = pickPillarLangOrDefault(cs && cs.subtitle, "pillarsSub");

    const pillars = (cs && Array.isArray(cs.pillars)) ? cs.pillars.filter(p => p.visible !== false) : [];
    if (!pillars.length) {
      sec.style.display = "none";
      return;
    }
    const pillarKeyMap = {
      p1: ["pillar1Title", "pillar1Desc", "pillar1Btn"],
      p2: ["pillar2Title", "pillar2Desc", "pillar2Btn"],
      p3: ["pillar3Title", "pillar3Desc", "pillar3Btn"]
    };
    sec.style.display = "";
    grid.innerHTML = pillars.map((pl, idx) => {
      const kSet = pillarKeyMap[pl.id] || pillarKeyMap["p" + (idx + 1)] || ["", "", ""];
      const pTitle = kSet[0] ? pickPillarLangOrDefault(pl.title, kSet[0]) : U.pickLang(pl.title, currentLang);
      const pDesc = kSet[1] ? pickPillarLangOrDefault(pl.desc, kSet[1]) : U.pickLang(pl.desc, currentLang);
      const pBtn = kSet[2] ? pickPillarLangOrDefault(pl.btnLabel, kSet[2]) : U.pickLang(pl.btnLabel, currentLang);
      const iconRaw = (pl.icon === "images/icon-quran.svg" ? "images/icon-quran-book.png?v=12.84" : pl.icon) || "images/icon-about.png?v=12.84";
      return `
      <article class="pillar-card ${pl.goldTop ? "gold-top" : ""}">
        <div class="pillar-main-row">
          <div class="pillar-text-col" dir="auto">
            <h3 dir="auto">${U.escapeHtml(pTitle)}</h3>
            <p dir="auto">${U.escapeHtml(pDesc)}</p>
          </div>
          <div class="pillar-icon-badge">
            <img src="${safeImg(iconRaw, "images/icon-about.png?v=12.84")}" alt="" width="44" height="44" loading="lazy" decoding="async" />
          </div>
        </div>
        <div class="pillar-footer-row">
          <button type="button" class="pillar-btn" data-modal="${U.escapeHtml(pl.modalTarget || "modal-about")}">${U.escapeHtml(pBtn)}</button>
        </div>
      </article>`;
    }).join("");
  }


  let greetingsFilter = "all"; // all | greeting | condolence

  const GREETINGS_UI = {
    nb: {
      title: "💐 Hilsener & kondolanser",
      sub: "Nyeste hilsener og kondolanser til familiene i Harstad",
      allBtn: "Vis alle hilsener & kondolanser",
      allPill: "Alle",
      grPill: "🎉 Hilsener",
      coPill: "🕊️ Kondolanser",
      badgeGr: "🎉 Hilsen",
      badgeCo: "🕊️ Kondolanse"
    },
    en: {
      title: "💐 Greetings & Condolences",
      sub: "Latest greetings and condolences for families in Harstad",
      allBtn: "View all greetings & condolences",
      allPill: "All",
      grPill: "🎉 Greetings",
      coPill: "🕊️ Condolences",
      badgeGr: "🎉 Greeting",
      badgeCo: "🕊️ Condolence"
    },
    ar: {
      title: "💐 مناسبات اجتماعية",
      sub: "أحدث التهاني والمواساة لأسر الجالية في هارستاد",
      allBtn: "عرض جميع المناسبات الاجتماعية",
      allPill: "الكل",
      grPill: "🎉 التهاني",
      coPill: "🕊️ التعازي",
      badgeGr: "🎉 تهنئة",
      badgeCo: "🕊️ تعزية ومواساة"
    },
    ur: {
      title: "💐 مبارکباد اور تعزیت",
      sub: "ہارسٹاڈ کے خاندانوں کے لیے تازہ ترین مبارکباد اور تعزیت",
      allBtn: "تمام مبارکباد اور تعزیت دیکھیں",
      allPill: "سب",
      grPill: "🎉 مبارکباد",
      coPill: "🕊️ تعزیت",
      badgeGr: "🎉 مبارکباد",
      badgeCo: "🕊️ تعزیت"
    },
    fa: {
      title: "💐 مناسبت‌های اجتماعی",
      sub: "تازه‌ترین تبریکات و پیام‌های تسلیت برای خانواده‌های هارستاد",
      allBtn: "مشاهده تمام مناسبت‌های اجتماعی",
      allPill: "همه",
      grPill: "🎉 تبریکات",
      coPill: "🕊️ تسلیت‌ها",
      badgeGr: "🎉 تبریک",
      badgeCo: "🕊️ تسلیت و همدردی"
    },
    ps: {
      title: "💐 ټولنیزې مناسبتونه",
      sub: "د هارسټاد کورنیو لپاره تازه مبارکۍ او د تسلیت پیغامونه",
      allBtn: "ټول ټولنیز مناسبتونه وګورئ",
      allPill: "ټول",
      grPill: "🎉 مبارکۍ",
      coPill: "🕊️ تسلیتونه",
      badgeGr: "🎉 مبارکي",
      badgeCo: "🕊️ تسلیت او خواخوږي"
    },
    so: {
      title: "💐 Hambalyo & Tacsi",
      sub: "Hambalyadii iyo tacsadii ugu dambaysay ee qoysaska Harstad",
      allBtn: "Eeg dhammaan hambalyada & tacsida",
      allPill: "Dhammaan",
      grPill: "🎉 Hambalyo",
      coPill: "🕊️ Tacsi",
      badgeGr: "🎉 Hambalyo",
      badgeCo: "🕊️ Tacsi"
    },
    tr: {
      title: "💐 Tebrikler & Taziye",
      sub: "Harstad aileleri için en güncel tebrik ve taziye kartları",
      allBtn: "Tüm tebrik ve taziyeleri gör",
      allPill: "Tümü",
      grPill: "🎉 Tebrikler",
      coPill: "🕊️ Taziye",
      badgeGr: "🎉 Tebrikler",
      badgeCo: "🕊️ Taziye"
    },
    ku: {
      title: "💐 Pîrozbahî & Sersaxî",
      sub: "Pîrozbahî û sersaxiyên herî dawî ji bo malbatên li Harstad",
      allBtn: "Hemû pîrozbahî û sersaxiyan bibîne",
      allPill: "Hemû",
      grPill: "🎉 Pîrozbahî",
      coPill: "🕊️ Sersaxî",
      badgeGr: "🎉 Pîrozbahî",
      badgeCo: "🕊️ Sersaxî"
    }
  };

  function getSortedGreetings() {
    const arr = (S.get().greetings || []).filter(g => g && g.visible !== false).slice();
    return arr.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  }


  const GREETING_FALLBACKS = {
    gr_3: {
      nb: { title: "Gratulerer med høytiden til familiene i Harstad", message: "Styret ved Nor Kultursenter sender de varmeste hilsener og ønsker om fred, glede og velsignelse." },
      en: { title: "Warmest Eid & Holiday Greetings to Families in Harstad", message: "The board of Nor Kultursenter extends warm wishes for peace, joy, and blessings to all families." },
      ur: { title: "ہارسٹاڈ کے خاندانوں کو عید مبارک", message: "نور کلچرل سینٹر کی انتظامیہ تمام خاندانوں کو دل کی گہرائیوں سے مبارکباد پیش کرتی ہے۔" },
      fa: { title: "عید مبارک برای خانواده‌های گرامی در هارستاد", message: "هیئت مدیره مرکز فرهنگی نور بهترین تبریکات و آرزوهای صلح، خوشی و برکت را به همه خانواده‌ها تقدیم می‌دارد." },
      ps: { title: "د هارسټاد درنو کورنیو ته د اختر مبارکي", message: "د نور کلتوري مرکز اداره ټولو کورنیو ته د زړه له کومې د اختر مبارکي او د سولې او برکت دعاوې وړاندې کوي." },
      so: { title: "Ciid Mubarak qoysaska reer Harstad", message: "Guddiga Nor Kultursenter wuxuu hambalyo iyo duco u dirayaa dhammaan qoysaska." },
      tr: { title: "Harstad ailelerine mübarek bayram dileklerimizle", message: "Nor Kultursenter yönetimi tüm ailelere sağlık, huzur ve bereket diler." },
      ku: { title: "Cejna we pîroz be ji bo malbatên li Harstad", message: "Desteya rêveber a Nor Kultursenter pîrozbahiyeke germ pêşkêşî hemû malbatan dike." },
      ar: { title: "تهانينا بحلول العيد المبارك لأسر الجالية في هارستاد", message: "يتقدم مجلس إدارة مركز نور الثقافي بأصدق التهاني والتبريكات لجميع الأسر والأبناء، سائلين الله أن يعيده بالخير واليمن والبركات." }
    },
    gr_2: {
      nb: { title: "Gratulerer med bryllupet til familien i fellesskapet", message: "Vi ønsker ekteparet et liv fylt med kjærlighet, harmoni og velsignelse." },
      en: { title: "Congratulations on the Blessed Marriage", message: "May Allah bless the couple and unite them in goodness and happiness." },
      ur: { title: "نکاح و شادی کی دلی مبارکباد", message: "اللہ تعالیٰ نوبیاہتا جوڑے کو برکت، محبت اور سکون عطا فرمائے۔" },
      fa: { title: "تبریک ازدواج خجسته خانواده گرامی مرکز", message: "خداوند به زوج جوان برکت، محبت، خوشبختی و آرامش عطا فرماید." },
      ps: { title: "د درنې کورنۍ د مبارک واده مبارکي", message: "الله تعالی دې نوي جوړې ته برکت، مینه، خوښي او سکون ورکړي." },
      so: { title: "Hambalyo aroos barakaysan", message: "Alle ha barakeeyo lamaanaha cusub, khayr iyo farxadna ha mideeyo." },
      tr: { title: "Mutlu evlilik için en içten tebriklerimizle", message: "Allah çiftimize saadet, muhabbet ve bereket versin." },
      ku: { title: "Pîrozbahiyeke ji dil ji bo zewaca pîroz", message: "Xwedê bereketa xwe bide ser zewaca wan." },
      ar: { title: "مبارك الزواج السعيد لأسرة المركز الكريمة", message: "بارك الله لكما وبارك عليكما وجمع بينكما في خير، وألف مبروك للأسرة الكريمة." }
    },
    gr_1: {
      nb: { title: "Våre varmeste kondolanser ved bortgang i fellesskapet", message: "Vi lyser fred over minnet og ber om styrke og tålmodighet for familien." },
      en: { title: "Heartfelt Condolences to the Bereaved Family", message: "To Allah we belong and to Him we return; may the departed rest in mercy and peace." },
      ur: { title: "مرحوم کے اہلِ خانہ سے دلی تعزیت", message: "انا للہ وانا الیہ راجعون؛ اللہ مرحوم کی مغفرت فرمائے اور اہلِ خانہ کو صبر دے۔" },
      fa: { title: "تسلیت و همدردی صمیمانه به خانواده مرحوم", message: "إنا لله وإنا إليه راجعون؛ از خداوند برای مرحوم رحمت و مغفرت و برای بازماندگان صبر جمیل مسألت داریم." },
      ps: { title: "د مرحوم درنې کورنۍ ته د زړه له کومې تسلیت", message: "إنا لله وإنا إليه راجعون؛ الله دې مرحوم ته جنت الفردوس او کورنۍ ته یې جمیل صبر ورکړي." },
      so: { title: "Tacsi tiiraanyo leh oo ku socota qoyska", message: "Innaa lillaahi wa innaa ilayhi raajicuun; Eebbe ha u naxariisto marxuumka." },
      tr: { title: "Merhumun ailesine başsağlığı ve sabır dileriz", message: "İnna lillah ve inna ileyhi raciun; merhuma rahmet, ailesine sabır dileriz." },
      ku: { title: "Sersaxiya ji dil ji bo malbata koçkirî", message: "Înna lîllah û înna îleyhî racîûn; Xwedê rehma xwe lê bike." },
      ar: { title: "تعازينا ومواساتنا القلبية في فقيد الجالية", message: "إنا لله وإنا إليه راجعون؛ نسأل الله للفقيد الرحمة والمغفرة ولذويه جميل الصبر والسلوان." }
    }
  };

  const _grRuntimeTransCache = {};

  function isArabicScriptText(str) {
    return /[\u0600-\u06FF]/.test(String(str || ""));
  }

  function matchSeedByArabicContent(item) {
    if (!item) return null;
    if (item.id && GREETING_FALLBACKS[item.id]) return GREETING_FALLBACKS[item.id];
    const arTitle = (item.title && (item.title.ar || U.pickLang(item.title, "ar"))) || "";
    const arMsg = (item.message && (item.message.ar || U.pickLang(item.message, "ar"))) || "";
    const combined = `${arTitle} ${arMsg}`;
    if (combined.includes("العيد المبارك")) return GREETING_FALLBACKS.gr_3;
    if (combined.includes("الزواج السعيد")) return GREETING_FALLBACKS.gr_2;
    if (combined.includes("فقيد الجالية") || combined.includes("إنا لله وإنا إليه راجعون")) return GREETING_FALLBACKS.gr_1;
    return null;
  }

  function queueDynamicGreetingTranslation(item, field, sourceText, targetLang, srcLangHint) {
    const cleanSrc = String(sourceText || "").trim();
    if (!cleanSrc || !targetLang) return;
    const srcLang = srcLangHint || (isArabicScriptText(cleanSrc) ? "ar" : "nb");
    if (targetLang === srcLang) return;
    const cacheKey = `${srcLang}=>${targetLang}::${cleanSrc}`;
    if (_grRuntimeTransCache[cacheKey]) return;
    _grRuntimeTransCache[cacheKey] = "pending";
    const runner = (U && typeof U.translateOneLang === "function")
      ? U.translateOneLang(cleanSrc, srcLang, targetLang).then(r => (r && r.ok ? r.text : ""))
      : Promise.resolve("");
    runner
      .then(translated => {
        if (translated && translated.trim() && translated.trim() !== sourceText.trim()) {
          _grRuntimeTransCache[cacheKey] = translated.trim();
          if (item && item[field] && typeof item[field] === "object") {
            item[field][targetLang] = translated.trim();
            try { S.save(true); } catch {}
          }
          renderGreetingsSection();
    renderDealsAlertPill();
          renderHomeNews();
          if (document.getElementById("modal-greetings") && document.getElementById("modal-greetings").classList.contains("open")) {
            renderGreetingsModal();
          }
        }
      })
      .catch(() => {});
  }

  function resolveGreetingField(item, field) {
    const obj = item && item[field];
    const rawVal = (obj && typeof obj === "object" && obj[currentLang]) ? String(obj[currentLang]).trim() : "";
    const arVal = (obj && typeof obj === "object" && obj.ar) ? String(obj.ar).trim() : "";
    const nbVal = (obj && typeof obj === "object" && obj.nb) ? String(obj.nb).trim() : "";
    const enVal = (obj && typeof obj === "object" && obj.en) ? String(obj.en).trim() : "";

    // Detect untranslated Arabic in LTR OR untranslated Norwegian/Latin copied into other languages
    const isUnTranslatedArabic = !isRtlLangCode(currentLang) && isArabicScriptText(rawVal);
    const isDuplicateOfArabic = currentLang !== "ar" && arVal && rawVal === arVal;
    const isDuplicateOfNorwegian = currentLang !== "nb" && nbVal && rawVal === nbVal && nbVal.length >= 6;
    const isDuplicateOfEnglish = currentLang !== "en" && currentLang !== "nb" && enVal && rawVal === enVal && enVal.length >= 8;
    const isLatinInsideRtl = isRtlLangCode(currentLang) && rawVal && !isArabicScriptText(rawVal) && /[A-Za-zÆØÅæøå]{3,}/.test(rawVal);

    if (rawVal && !isUnTranslatedArabic && !isDuplicateOfArabic && !isDuplicateOfNorwegian && !isDuplicateOfEnglish && !isLatinInsideRtl) {
      return rawVal;
    }

    // 1. Check built-in multilingual seed by ID or Arabic text signature
    const seed = matchSeedByArabicContent(item);
    if (seed && seed[currentLang] && seed[currentLang][field]) {
      if (obj && typeof obj === "object") obj[currentLang] = seed[currentLang][field];
      return seed[currentLang][field];
    }

    // 2. Detect true source language (nb / en / ar) and translate dynamically to currentLang
    let srcLangHint = "ar";
    let srcForTrans = "";
    if (isDuplicateOfNorwegian || (isLatinInsideRtl && nbVal)) {
      srcLangHint = "nb";
      srcForTrans = nbVal || rawVal;
    } else if (isDuplicateOfEnglish || (isLatinInsideRtl && enVal)) {
      srcLangHint = "en";
      srcForTrans = enVal || rawVal;
    } else if (arVal && isArabicScriptText(arVal)) {
      srcLangHint = "ar";
      srcForTrans = arVal;
    } else if (nbVal) {
      srcLangHint = "nb";
      srcForTrans = nbVal;
    } else if (enVal) {
      srcLangHint = "en";
      srcForTrans = enVal;
    } else {
      srcForTrans = rawVal || U.pickLang(obj, "nb") || U.pickLang(obj, "ar");
      srcLangHint = isArabicScriptText(srcForTrans) ? "ar" : "nb";
    }

    if (srcForTrans && currentLang !== srcLangHint) {
      const cached = _grRuntimeTransCache[`${srcLangHint}=>${currentLang}::${srcForTrans}`];
      if (cached && cached !== "pending") return cached;
      queueDynamicGreetingTranslation(item, field, srcForTrans, currentLang, srcLangHint);
    }

    // 3. Fallback by type if non-Arabic UI and no source text
    if (currentLang !== "ar" && item && item.type === "condolence") {
      const condFb = {
        nb: { title: "Kondolanse", message: "Vi lyser fred over minnet og ber om styrke for familien." },
        ar: { title: "تعزية ومواساة", message: "إنا لله وإنا إليه راجعون؛ نسأل الله للفقيد الرحمة والمغفرة ولذويه جميل الصبر والسلوان." },
        en: { title: "Condolences", message: "May the departed rest in mercy and peace." },
        ur: { title: "تعزیت", message: "اللہ مرحوم کی مغفرت فرمائے اور اہلِ خانہ کو صبر دے۔" },
        fa: { title: "تسلیت", message: "خداوند مرحوم را رحمت و به خانواده صبر جمیل عطا فرماید." },
        ps: { title: "تسلیت", message: "الله دې مرحوم وبښي او کورنۍ ته یې صبر ورکړي." },
        so: { title: "Tacsi", message: "Eebbe ha u naxariisto marxuumka." },
        tr: { title: "Başsağlığı", message: "Merhuma rahmet, ailesine sabır dileriz." },
        ku: { title: "Sersaxî", message: "Xwedê rehma xwe lê bike." }
      }[currentLang];
      if (condFb && condFb[field] && !srcForTrans) return condFb[field];
    }

    return rawVal || U.pickLang(obj, currentLang);
  }

  let homeGreetingsFilter = "all"; // all | greeting | condolence
  const GREETINGS_EXTRA_9 = {
    nb: { more: "Les mer", less: "Vis mindre", pngBtn: "🖼️ Kort", pngTitle: "Lagre / del som bildekort (PNG)", pngDone: "✅ Bildekortet (PNG) er klart!", printBtn: "🖨️", printTitle: "Skriv ut / lagre som PDF (A4)", empty: "Ingen innlegg i denne kategorien ennå.", condLine: "Innaa lillaahi wa innaa ilayhi raaji'uun" },
    en: { more: "Read more", less: "Show less", pngBtn: "🖼️ Card", pngTitle: "Save / Share as Greeting Card (PNG)", pngDone: "✅ Greeting card (PNG) is ready!", printBtn: "🖨️", printTitle: "Print / Save as PDF (A4)", empty: "No occasions in this category yet.", condLine: "Inna lillahi wa inna ilayhi raji'un" },
    ar: { more: "اقرأ المزيد", less: "عرض أقل", pngBtn: "🖼️ بطاقة", pngTitle: "حفظ / مشاركة كبطاقة معايدة (PNG)", pngDone: "✅ تم تجهيز بطاقة المناسبة (PNG) بنجاح!", printBtn: "🖨️", printTitle: "طباعة / حفظ كملف PDF (A4)", empty: "لا توجد مناسبات في هذا التصنيف حالياً.", condLine: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ" },
    ur: { more: "مزید پڑھیں", less: "کم دکھائیں", pngBtn: "🖼️ کارڈ", pngTitle: "کارڈ تصویر (PNG) محفوظ یا شیئر کریں", pngDone: "✅ کارڈ (PNG) تیار ہے!", printBtn: "🖨️", printTitle: "پرنٹ / PDF محفوظ کریں (A4)", empty: "اس زمرے میں فی الحال کوئی پیغام نہیں۔", condLine: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ" },
    fa: { more: "بیشتر بخوانید", less: "نمایش کمتر", pngBtn: "🖼️ کارت", pngTitle: "ذخیره / اشتراک کارت تصویری (PNG)", pngDone: "✅ کارت تصویری (PNG) آماده شد!", printBtn: "🖨️", printTitle: "چاپ / ذخیره PDF (A4)", empty: "هنوز موردی در این دسته ثبت نشده است.", condLine: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ" },
    ps: { more: "نور ولولئ", less: "لږ وښایاست", pngBtn: "🖼️ کارت", pngTitle: "د انځور کارت (PNG) ثبت یا شریکول", pngDone: "✅ د انځور کارت (PNG) چمتو شو!", printBtn: "🖨️", printTitle: "چاپ / د PDF ثبت (A4)", empty: "په دې برخه کې اوس مهال کوم پیغام نشته.", condLine: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ" },
    so: { more: "Akhri wax badan", less: "Muuji in yar", pngBtn: "🖼️ Kaar", pngTitle: "Kaydi / La wadaag Kaarka Sawirka (PNG)", pngDone: "✅ Kaarka sawirka (PNG) waa diyaar!", printBtn: "🖨️", printTitle: "Daabac / Kaydi PDF (A4)", empty: "Weli waxba kuma jiraan qaybtan.", condLine: "Innaa lillaahi wa innaa ilayhi raajicuun" },
    tr: { more: "Devamını oku", less: "Daha az", pngBtn: "🖼️ Kart", pngTitle: "Tebrik Kartı Olarak Kaydet / Paylaş (PNG)", pngDone: "✅ Tebrik kartı (PNG) hazır!", printBtn: "🖨️", printTitle: "Yazdır / PDF Kaydet (A4)", empty: "Bu kategoride henüz paylaşım yok.", condLine: "İnnâ lillâhi ve innâ ileyhi râciûn" },
    ku: { more: "Zêdetir bixwîne", less: "Kêmtir", pngBtn: "🖼️ Kart", pngTitle: "Wekî Karta Wêne Tomar / Parve bike (PNG)", pngDone: "✅ Karta wêne (PNG) amade ye!", printBtn: "🖨️", printTitle: "Çap bike / PDF tomar bike (A4)", empty: "Di vê beşê de hê tiştek tune.", condLine: "İnna lîllahî we înna îleyhî racîûn" }
  };

  async function buildGreetingCardCanvasById(id) {
    const item = (S.get().greetings || []).find(g => g && g.id === id);
    if (!item) return null;
    const ui = getGreetingsUi();
    const gx = GREETINGS_EXTRA_9[currentLang] || GREETINGS_EXTRA_9.nb;
    const isCond = item.type === "condolence";
    const isRtl = isRtlLangCode(currentLang);
    const badge = isCond ? ui.badgeCo : ui.badgeGr;
    const titleStr = resolveGreetingField(item, "title");
    const msgStr = resolveGreetingField(item, "message");
    const lowHay = `${titleStr} ${item.image || ""}`.toLowerCase();
    const isEid = !isCond && /eid|عيد|عید|ramadan|رمضان|id al/.test(lowHay);

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch {}
    }

    // v12.84 Unified Social Occasion Card: ALWAYS preserve item.image via NKS_LUXURY_CARD (no Eid template hijack!)
    if (window.NKS_LUXURY_CARD && typeof window.NKS_LUXURY_CARD.renderCanvas === "function") {
      const safePhoto = U.safeMediaUrl ? U.safeMediaUrl(item.image, "") : (item.image || "");
      const cvSq = await window.NKS_LUXURY_CARD.renderCanvas({
        isCond, isEid, isRtl, lang: currentLang,
        title: titleStr, message: msgStr, badge,
        condLine: gx.condLine, date: item.date || "",
        photoUrl: safePhoto,
        logoUrl: getBrandLogoUrl(),
        brandName: U.tMain("brandName") || "Nor Kultursenter"
      });
      if (cvSq) return { canvas: cvSq, isVertical: false, item, titleStr, msgStr, badge, isCond, isEid, gx };
    }
    return null;
  }

  async function printGreetingById(id) {
    try {
      const built = await buildGreetingCardCanvasById(id);
      if (!built || !built.canvas) return;
      if (isMobileOrTabletDevice()) {
        if (window.NKS_LUXURY_CARD && typeof window.NKS_LUXURY_CARD.shareCanvasWithPreview === "function") {
          await window.NKS_LUXURY_CARD.shareCanvasWithPreview(built.canvas, {
            isCond: built.isCond, isEid: built.isEid, lang: currentLang,
            title: built.titleStr, message: built.msgStr,
            date: built.item.date || "", doneMsg: built.gx.pngDone
          });
        }
        return;
      }
      const sizeMode = (window.NKS_LUXURY_CARD && typeof window.NKS_LUXURY_CARD.choosePrintSize === "function")
        ? await window.NKS_LUXURY_CARD.choosePrintSize(built.canvas, { lang: currentLang, isVertical: built.isVertical })
        : "single";
      if (!sizeMode) return;
      const dataUrl = built.canvas.toDataURL("image/png");
      const pr = document.getElementById("print-root");
      if (!pr) return;
      const wPx = 1080;
      const hPx = built.isVertical ? 1920 : 1080;
      if (sizeMode === "a6_duo") {
        const duoCls = built.isVertical ? "is-a6-duo-vert" : "is-a6-duo";
        pr.innerHTML = `
          <div class="nks-card-exact-print-wrap ${duoCls}">
            <img src="${dataUrl}" class="nks-card-exact-print-img" alt="${U.escapeHtml(built.titleStr)}" width="${wPx}" height="${hPx}" loading="eager" decoding="sync" />
            <div class="nks-card-cut-line" aria-hidden="true"></div>
            <img src="${dataUrl}" class="nks-card-exact-print-img" alt="${U.escapeHtml(built.titleStr)}" width="${wPx}" height="${hPx}" loading="eager" decoding="sync" />
          </div>
        `;
      } else {
        const aspectCls = built.isVertical ? "is-vertical" : "is-square";
        pr.innerHTML = `
          <div class="nks-card-exact-print-wrap ${aspectCls}">
            <img src="${dataUrl}" class="nks-card-exact-print-img" alt="${U.escapeHtml(built.titleStr)}" width="${wPx}" height="${hPx}" loading="eager" decoding="sync" />
          </div>
        `;
      }
      await triggerScopedDesktopPrint(pr);
    } catch {}
  }

  async function shareGreetingCardPng(id) {
    try {
      const built = await buildGreetingCardCanvasById(id);
      if (!built || !built.canvas) return;
      if (window.NKS_LUXURY_CARD && typeof window.NKS_LUXURY_CARD.shareCanvasWithPreview === "function") {
        await window.NKS_LUXURY_CARD.shareCanvasWithPreview(built.canvas, {
          isCond: built.isCond, isEid: built.isEid, lang: currentLang,
          title: built.titleStr, message: built.msgStr,
          date: built.item.date || "", doneMsg: built.gx.pngDone
        });
      }
    } catch {}
  }

  function buildGreetingCardHtml(item) {
    const ui = getGreetingsUi();
    const gx = GREETINGS_EXTRA_9[currentLang] || GREETINGS_EXTRA_9.nb;
    const isCond = item.type === "condolence";
    const badge = isCond ? ui.badgeCo : ui.badgeGr;
    const themeCls = isCond ? "is-condolence" : "is-greeting";
    const safeImg = U.safeMediaUrl ? U.safeMediaUrl(item.image, "images/greeting-eid.jpg") : (item.image || "");
    const titleStr = resolveGreetingField(item, "title");
    const msgStr = resolveGreetingField(item, "message");
    const isLong = msgStr.length > 118;
    return `
      <article class="occasion-card ${themeCls}">
        <div class="occasion-media-frame">
          <div class="occasion-thumb-wrap">
            <img ${respImgAttrs(safeImg, "images/greeting-eid.jpg", "(max-width: 640px) 92vw, 360px", { width: 480, height: 300 })} class="occasion-thumb" alt="${U.escapeHtml(titleStr)}" />
            ${U.watermarkImgHtml(safeImg, item.cleanWatermark)}
            <span class="occasion-pill">${U.escapeHtml(badge)}</span>
          </div>
        </div>
        <div class="occasion-body">
          <h3 class="occasion-title">${U.escapeHtml(titleStr)}</h3>
          <p class="occasion-msg ${isLong ? "is-clamped" : ""}">${U.escapeHtml(msgStr)}</p>
          ${isLong ? `<button type="button" class="occasion-read-toggle" data-more="${U.escapeHtml(gx.more)}" data-less="${U.escapeHtml(gx.less)}" aria-expanded="false">${U.escapeHtml(gx.more)}</button>` : ""}
          <div class="occasion-foot">
            <span class="occasion-date date-with-ico"><img src="images/icon-calendar.png?v=12.84" class="date-ico-inline" alt="" width="15" height="15" loading="lazy" /><span>${U.escapeHtml(item.date || "")}</span></span>
            <div class="occasion-card-actions">
              <button type="button" class="btn-occasion-print" data-gr-print="${U.escapeHtml(item.id)}" title="${U.escapeHtml(gx.printTitle)}" aria-label="${U.escapeHtml(gx.printTitle)}">${U.escapeHtml(gx.printBtn)}</button>
              <button type="button" class="btn-occasion-png" data-gr-png="${U.escapeHtml(item.id)}" title="${U.escapeHtml(gx.pngTitle)}" aria-label="${U.escapeHtml(gx.pngTitle)}"><img src="images/icon-ui-card-png-3d.webp?v=12.84" class="nks-ico-3d-ui is-png-sm" alt="" width="17" height="17" loading="lazy" decoding="async" /> <span>${U.escapeHtml(stripLeadingEmoji(gx.pngBtn))}</span></button>
              <button type="button" class="btn-wa-share occasion-wa-btn" data-wa-greeting="${U.escapeHtml(item.id)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderGreetingsSection() {
    const ui = getGreetingsUi();
    const gx = GREETINGS_EXTRA_9[currentLang] || GREETINGS_EXTRA_9.nb;
    const tEl = document.getElementById("greetings-section-title");
    const sEl = document.getElementById("greetings-section-sub");
    const bEl = document.getElementById("btn-open-all-greetings");
    const mEl = document.getElementById("greetings-modal-title");
    const customTitle = (S.get().settings && S.get().settings.greetingsTitle && S.get().settings.greetingsTitle[currentLang]);
    if (tEl) tEl.textContent = stripLeadingEmoji((customTitle && customTitle.trim()) ? customTitle.trim() : ui.title);
    if (sEl) sEl.textContent = ui.sub;
    if (bEl) bEl.textContent = ui.allBtn;
    if (mEl) mEl.textContent = stripLeadingEmoji(ui.title);
    const admTabGr = document.getElementById("adm-tab-greetings-btn") || document.querySelector('[data-adm-tab="adm-greetings"]');
    if (admTabGr) admTabGr.textContent = ui.title;

    const allList = getSortedGreetings();
    const grCnt = allList.filter(g => g.type !== "condolence").length;
    const coCnt = allList.filter(g => g.type === "condolence").length;
    const fWrap = document.getElementById("home-greetings-filters");
    if (fWrap) {
      fWrap.innerHTML =
        `<button type="button" class="filter-pill ${homeGreetingsFilter === "all" ? "active" : ""}" data-home-gr-filter="all">${U.escapeHtml(ui.allPill)} (${allList.length})</button>` +
        `<button type="button" class="filter-pill ${homeGreetingsFilter === "greeting" ? "active" : ""}" data-home-gr-filter="greeting">${U.escapeHtml(ui.grPill)} (${grCnt})</button>` +
        `<button type="button" class="filter-pill ${homeGreetingsFilter === "condolence" ? "active" : ""}" data-home-gr-filter="condolence">${U.escapeHtml(ui.coPill)} (${coCnt})</button>`;
    }

    const homeGrid = document.getElementById("home-greetings-grid");
    if (homeGrid) {
      const filtered = allList.filter(g => homeGreetingsFilter === "all" || (homeGreetingsFilter === "condolence" ? g.type === "condolence" : g.type !== "condolence"));
      const cappedGr = filtered.slice(0, 6);
      homeGrid.innerHTML = cappedGr.length
        ? cappedGr.map((item, idx) => {
            const h = buildGreetingCardHtml(item);
            return idx >= 3 ? h.replace('<article class="occasion-card', '<article class="occasion-card is-mob-extra-gr') : h;
          }).join("")
        : `<div class="alert-box alert-info">${U.escapeHtml(gx.empty)}</div>`;
      let grMoreWrap = document.getElementById("home-gr-mob-more-wrap");
      if (!grMoreWrap && homeGrid.parentNode) {
        grMoreWrap = document.createElement("div");
        grMoreWrap.id = "home-gr-mob-more-wrap";
        grMoreWrap.className = "home-gr-mob-more-wrap";
        homeGrid.parentNode.insertBefore(grMoreWrap, homeGrid.nextSibling);
      }
      if (grMoreWrap) {
        const extraGrCnt = Math.max(0, cappedGr.length - 3);
        if (extraGrCnt > 0) {
          const expGr = homeGrid.classList.contains("is-mob-gr-expanded");
          const MG9 = {
            nb: { more: `Vis ${extraGrCnt} flere anledninger`, less: "Vis færre" },
            en: { more: `Show ${extraGrCnt} more occasions`, less: "Show fewer" },
            ar: { more: `عرض ${extraGrCnt} مناسبات إضافية`, less: "عرض أقل" },
            so: { more: `Muuji ${extraGrCnt} munaasabad oo dheeri ah`, less: "Muuji in yar" },
            tr: { more: `${extraGrCnt} tebrik/taziye daha göster`, less: "Daha az göster" },
            ku: { more: `${extraGrCnt} boneyên din nîşan bide`, less: "Kêmtir nîşan bide" },
            ur: { more: `مزید ${extraGrCnt} مواقع دیکھیں`, less: "کم دکھائیں" },
            fa: { more: `نمایش ${extraGrCnt} مناسبت بیشتر`, less: "نمایش کمتر" },
            ps: { more: `${extraGrCnt} نور مناسبتونه وښایاست`, less: "لږ وښایاست" }
          };
          const gTxt = MG9[currentLang] || MG9.nb;
          grMoreWrap.style.display = "";
          grMoreWrap.innerHTML = `<button type="button" class="btn btn-outline btn-sm" id="btn-home-gr-mob-more">${U.escapeHtml(expGr ? gTxt.less : gTxt.more)}</button>`;
          document.getElementById("btn-home-gr-mob-more")?.addEventListener("click", () => {
            homeGrid.classList.toggle("is-mob-gr-expanded");
            renderHomeGreetings();
          });
        } else {
          grMoreWrap.style.display = "none";
          grMoreWrap.innerHTML = "";
        }
      }
    }
  }

  function renderGreetingsModal() {
    const ui = getGreetingsUi();
    const pills = document.getElementById("greetings-filter-pills");
    const grid = document.getElementById("archive-greetings-grid");
    if (pills) {
      pills.innerHTML =
        `<button type="button" class="filter-pill ${greetingsFilter === "all" ? "active" : ""}" data-gr-filter="all">${U.escapeHtml(ui.allPill)}</button>` +
        `<button type="button" class="filter-pill ${greetingsFilter === "greeting" ? "active" : ""}" data-gr-filter="greeting">${U.escapeHtml(ui.grPill)}</button>` +
        `<button type="button" class="filter-pill ${greetingsFilter === "condolence" ? "active" : ""}" data-gr-filter="condolence">${U.escapeHtml(ui.coPill)}</button>`;
    }
    if (grid) {
      const list = getSortedGreetings().filter(g => greetingsFilter === "all" || g.type === greetingsFilter);
      const sortedAll = getSortedGreetings().filter(g => greetingsFilter === "all" || g.type === greetingsFilter);
      grid.innerHTML = sortedAll.map(buildGreetingCardHtml).join("");
    }
  }


  // Non-blocking on-the-fly translator for legacy site-data items (news/ticker/wisdom) missing fa/ps keys
  const _afghanLiveCache = {};
  function ensureAfghanDynamicTranslations(targetLang) {
    if (targetLang !== "fa" && targetLang !== "ps") return;
    if (!U || typeof U.translateOneLang !== "function") return;
    const store = S.get();
    const queue = [];

    const enqueueObj = (obj, field) => {
      if (!obj || typeof obj !== "object") return;
      const targetObj = field ? obj[field] : obj;
      if (!targetObj || typeof targetObj !== "object") return;
      if (targetObj[targetLang] && String(targetObj[targetLang]).trim()) return;
      const srcLang = targetObj.ar ? "ar" : (targetObj.en ? "en" : (targetObj.nb ? "nb" : ""));
      const srcTxt = srcLang ? String(targetObj[srcLang] || "").trim() : "";
      if (!srcTxt) return;
      const ck = `${targetLang}::${srcLang}::${srcTxt.slice(0, 80)}::${srcTxt.length}`;
      if (_afghanLiveCache[ck] === "pending") return;
      if (_afghanLiveCache[ck]) {
        targetObj[targetLang] = _afghanLiveCache[ck];
        return;
      }
      _afghanLiveCache[ck] = "pending";
      queue.push({ targetObj, srcLang, srcTxt, ck });
    };

    // Active ticker items
    (store.ticker || []).filter(t => t && t.active).slice(0, 6).forEach(tk => enqueueObj(tk, "text"));
    // Latest 6 visible news cards (title & excerpt)
    getSortedNews().slice(0, 6).forEach(n => {
      enqueueObj(n, "title");
      enqueueObj(n, "excerpt");
    });
    // Currently displayed wisdom item
    if (wisdomCurrentItem) {
      enqueueObj(wisdomCurrentItem, "text");
      enqueueObj(wisdomCurrentItem, "season");
      enqueueObj(wisdomCurrentItem, "ref");
    }
    // Quran School, Board members, Gallery captions, and News categories
    if (store.quranSchool) {
      enqueueObj(store.quranSchool, "schedule");
      enqueueObj(store.quranSchool, "description");
      if (store.quranSchool.knight) {
        enqueueObj(store.quranSchool.knight, "month");
        enqueueObj(store.quranSchool.knight, "message");
      }
      (store.quranSchool.knightArchive || []).slice(0, 4).forEach(a => {
        enqueueObj(a, "month");
        enqueueObj(a, "message");
      });
    }
    (store.board || []).slice(0, 8).forEach(m => {
      enqueueObj(m, "roleBadge");
      enqueueObj(m, "bio");
    });
    ((store.gallery && store.gallery.photos) || []).slice(0, 8).forEach(ph => enqueueObj(ph, "caption"));
    ((store.gallery && store.gallery.videos) || []).slice(0, 4).forEach(v => enqueueObj(v, "title"));
    ((store.settings && store.settings.newsCategories) || []).forEach(c => enqueueObj(c, "labels"));

    if (!queue.length) return;
    let updated = false;
    Promise.all(queue.slice(0, 18).map(async (job) => {
      try {
        const res = await U.translateOneLang(job.srcTxt, job.srcLang, targetLang);
        if (res && res.ok && res.text && res.text.trim()) {
          _afghanLiveCache[job.ck] = res.text.trim();
          job.targetObj[targetLang] = res.text.trim();
          updated = true;
        } else {
          delete _afghanLiveCache[job.ck];
        }
      } catch {
        delete _afghanLiveCache[job.ck];
      }
    })).then(() => {
      if (updated && currentLang === targetLang) {
        try { S.save(true); } catch {}
        renderTicker();
        renderHeroCarousel();
        renderHomeNews();
        if (wisdomCurrentItem) applyWisdomDom(wisdomCurrentItem);
        document.querySelectorAll(".modal-backdrop.open").forEach(m => {
          if (m.id === "modal-quran-school") renderQuranSchoolModal();
          else if (m.id === "modal-board") renderBoardModal();
          else if (m.id === "modal-gallery") renderGalleryModal();
          else if (m.id === "modal-gallery-lightbox") renderGalleryLightbox();
        });
      }
    });
  }

  function refreshAllViews() {
    applyBrandLogoEverywhere();
    applySectionVisibility();
    if (window.NKS_PWA && typeof window.NKS_PWA.refreshLanguage === "function") window.NKS_PWA.refreshLanguage();
    renderTicker();
    renderClockAndPrayers(true);
    renderAdhanControlsUI();
    renderPrayerHolidayBar(true);
    renderWeatherUI();
    renderExchangeRatesUI();
    renderFuelPill();
    renderHeroCarousel();
    renderWisdomCard();
    renderPillarsSection();
    renderHomeNews();
    renderGreetingsSection();
    if (typeof applyRamadanSiteTheme === "function") applyRamadanSiteTheme();
    if (typeof applyCivicHolidayTheme === "function") applyCivicHolidayTheme();
    if (typeof updateAstronomyButtonLabel === "function") updateAstronomyButtonLabel();
    if (typeof renderPrayerCelestialHeader === "function") renderPrayerCelestialHeader(true);
    if (typeof updateHeroPauseBtnUi === "function") updateHeroPauseBtnUi();
    if (typeof updateRamadanLiveCountdown === "function") updateRamadanLiveCountdown();
    ensureAfghanDynamicTranslations(currentLang);

    // Refresh any currently open modal so language updates live everywhere
    document.querySelectorAll(".modal-backdrop.open").forEach(m => {
      if (m.id === "modal-article" && activeArticleId) openArticleDetail(activeArticleId);
      else if (m.id === "modal-admin-panel" && window.NKS_ADMIN) window.NKS_ADMIN.refresh();
      else renderModalContent(m.id);
    });
  }

  // =========================================================================
  // 3. LIVE NEWS TICKER (Date-filtered + 7-Language Guaranteed)
  // =========================================================================
  function renderTicker() {
    const track = document.getElementById("news-ticker-track");
    if (!track) return;
    const store = S.get();
    const today = getTodayHarstadISO();
    const activeItems = (store.ticker || []).filter(tk => {
      if (!tk.active) return false;
      if (tk.startDate && today < tk.startDate) return false;
      if (tk.endDate && today > tk.endDate) return false;
      return true;
    });

    const entries = activeItems
      .map(tk => ({ text: U.pickLang(tk.text, currentLang), important: !!tk.important }))
      .filter(e => e.text);
    if (!entries.length) {
      entries.push({ text: `${U.tMain("brandName")} — ${U.tMain("footerAddress")}`, important: false });
    }

    const sec = (store.settings && Number(store.settings.tickerSpeedSec)) || 72;
    const totalChars = entries.reduce((acc, e) => acc + String((e && e.text) || "").length, 0);
    const mobileFactor = totalChars > 260 ? 0.62 : (totalChars > 140 ? 0.70 : 0.78);
    track.style.setProperty("--ticker-duration", `${Math.max(25, sec)}s`);
    track.style.setProperty("--nks-ticker-mobile-factor", String(mobileFactor));
    const unit = entries.map(e =>
      `<span class="ticker-item${e.important ? " ticker-item-important" : ""}">${U.escapeHtml(e.text)}</span>`
    ).join(`<span class="ticker-sep">✦</span>`);
    track.innerHTML = unit + `<span class="ticker-sep">✦</span>` + unit + `<span class="ticker-sep">✦</span>`;
  }

  // =========================================================================
  // 4. LIVE DIGITAL CLOCK, PRAYER TIMES & COUNTDOWN (Europe/Oslo / Tawkit)
  // =========================================================================
  let _harstadDtf = null;
  try {
    _harstadDtf = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Oslo",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: false
    });
  } catch {}

  function getHarstadNowParts() {
    const now = new Date();
    try {
      const fmt = _harstadDtf || new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Oslo",
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit",
        hour12: false
      });
      const parts = {};
      const list = fmt.formatToParts(now);
      for (let i = 0; i < list.length; i++) parts[list[i].type] = list[i].value;
      return {
        year: parseInt(parts.year, 10),
        month: parseInt(parts.month, 10),
        day: parseInt(parts.day, 10),
        hour: parseInt(parts.hour === "24" ? "0" : parts.hour, 10),
        minute: parseInt(parts.minute, 10),
        second: parseInt(parts.second, 10),
        now
      };
    } catch {
      return {
        year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate(),
        hour: now.getHours(), minute: now.getMinutes(), second: now.getSeconds(), now
      };
    }
  }

  function getHijriOffsetDays() {
    const off = Number((S.get().settings && S.get().settings.hijriOffsetDays) || 0);
    return Number.isFinite(off) ? Math.max(-3, Math.min(3, Math.round(off))) : 0;
  }

  function formatHijriDate(dateObj, lang) {
    const offDays = getHijriOffsetDays();
    const shifted = new Date(dateObj.getTime() + offDays * 86400000);
    const locale = isRtlLangCode(lang) ? "ar-SA" : "en-US";
    const opts = { timeZone: "Europe/Oslo", day: "numeric", month: "long", year: "numeric" };
    try {
      return new Intl.DateTimeFormat(`${locale}-u-ca-islamic-umalqura`, opts).format(shifted);
    } catch {
      try {
        return new Intl.DateTimeFormat(`${locale}-u-ca-islamic-civil`, opts).format(shifted);
      } catch {
        return shifted.toLocaleDateString();
      }
    }
  }

  function formatHijriMonthRange(year, month, lang) {
    const offDays = getHijriOffsetDays();
    const locale = isRtlLangCode(lang) ? "ar-SA" : "en-US";
    const daysInMonth = new Date(year, month, 0).getDate();
    const d1 = new Date(Date.UTC(year, month - 1, 1, 12) + offDays * 86400000);
    const d2 = new Date(Date.UTC(year, month - 1, daysInMonth, 12) + offDays * 86400000);
    const getMY = (dt) => {
      for (const cal of ["islamic-umalqura", "islamic-civil"]) {
        try {
          const parts = new Intl.DateTimeFormat(`${locale}-u-ca-${cal}`, { timeZone: "UTC", month: "long", year: "numeric" }).formatToParts(dt);
          let m = "", y = "", e = "";
          parts.forEach(p => {
            if (p.type === "month") m = p.value;
            else if (p.type === "year") y = p.value;
            else if (p.type === "era") e = p.value;
          });
          if (m && y) return { m, y, e };
        } catch {}
      }
      return null;
    };
    const p1 = getMY(d1);
    const p2 = getMY(d2);
    if (!p1 || !p2) return formatHijriDate(new Date(year, month - 1, 15), lang);
    const era = p2.e ? ` ${p2.e}` : "";
    if (p1.m === p2.m && p1.y === p2.y) return `${p1.m} ${p1.y}${era}`;
    if (p1.y === p2.y) return `${p1.m} – ${p2.m} ${p1.y}${era}`;
    return `${p1.m} ${p1.y} – ${p2.m} ${p2.y}${era}`;
  }

  const MP_TABLE_I18N = {
    nb: {
      colDate: "Dato",
      colDay: "Dag",
      days: ["Søndag", "Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag"]
    },
    en: {
      colDate: "Date",
      colDay: "Day",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    },
    ar: {
      colDate: "التاريخ",
      colDay: "اليوم",
      days: ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"]
    },
    ur: {
      colDate: "تاریخ",
      colDay: "دن",
      days: ["اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ", "ہفتہ"]
    },
    fa: {
      colDate: "تاریخ",
      colDay: "روز",
      days: ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"]
    },
    ps: {
      colDate: "نېټه",
      colDay: "ورځ",
      days: ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"]
    },
    so: {
      colDate: "Taariikhda",
      colDay: "Maalinta",
      days: ["Axad", "Isniin", "Talaado", "Arbaco", "Khamiis", "Jimce", "Sabti"]
    },
    tr: {
      colDate: "Tarih",
      colDay: "Gün",
      days: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"]
    },
    ku: {
      colDate: "Dîrok",
      colDay: "Roj",
      days: ["Yekşem", "Duşem", "Sêşem", "Çarşem", "Pêncşem", "În", "Şemî"]
    }
  };

  function getMonthlyTableUi(lang) {
    return MP_TABLE_I18N[lang] || MP_TABLE_I18N.nb;
  }

  function formatWeekdayName(year, month, day, lang) {
    const dow = new Date(Date.UTC(year, month - 1, day, 12)).getUTCDay();
    const tbl = getMonthlyTableUi(lang);
    return (tbl.days && tbl.days[dow]) || "";
  }

  function formatLocalizedDate(dateObj, lang) {
    const localeMap = {
      nb: "nb-NO", en: "en-GB", ar: "ar-EG", ur: "ur-PK", fa: "fa-AF", ps: "ps-AF", so: "so-SO", tr: "tr-TR", ku: "ku"
    };
    try {
      return new Intl.DateTimeFormat(localeMap[lang] || "nb-NO", {
        timeZone: "Europe/Oslo", weekday: "short", day: "numeric", month: "short", year: "numeric"
      }).format(dateObj);
    } catch {
      return dateObj.toLocaleDateString();
    }
  }

  function timeToSecs(hhmm) {
    const [h, m] = String(hhmm || "00:00").split(":").map(Number);
    return (h * 3600) + (m * 60);
  }

  function formatCountdown(diffSec) {
    if (diffSec < 0) diffSec += 86400;
    const h = Math.floor(diffSec / 3600);
    const m = Math.floor((diffSec % 3600) / 60);
    const s = diffSec % 60;
    return `-${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  // =========================================================================
  // 4B. NORWEGIAN PUBLIC HOLIDAYS (RØDE DAGER), SCHOOL CALENDAR & ISLAMIC EIDS
  // =========================================================================
  let holidaysModalYear = "auto"; // "auto" (smart rolling year window) or explicit year integer
  let holidaysFilter = "all"; // all | norway | islamic | school
  let holidaysUpcomingOnly = false;
  const _holidaysYearCache = {};
  let _lastHolidayBarKey = "";

  const HOLIDAY_BAR_UI_9 = {
    nb: { btnMini: "Offentlige helligdager", modalTitle: "🗓️ Helligdager, høytider & skoleruta i Norge", todayNo: "Helligdag i dag:", todayEid: "Høytid i dag:", todaySch: "Skoleruta i dag:", todayIsl: "Islamsk merkedag:", nextPrefix: "⏳ Neste:", tomorrow: "I morgen", inDays: (n) => `Om ${n} dager` },
    en: { btnMini: "Public Holidays", modalTitle: "🗓️ Norwegian Public Holidays, School Calendar & Eids", todayNo: "Public Holiday:", todayEid: "Eid Mubarak:", todaySch: "School Calendar:", todayIsl: "Islamic Occasion:", nextPrefix: "⏳ Next:", tomorrow: "Tomorrow", inDays: (n) => `In ${n} days` },
    ar: { btnMini: "العطلات الرسمية", modalTitle: "🗓️ العطلات الرسمية والأعياد والتقويم المدرسي في النرويج", todayNo: "عطلة رسمية اليوم:", todayEid: "عيدكم مبارك اليوم:", todaySch: "التقويم المدرسي اليوم:", todayIsl: "مناسبة إسلامية اليوم:", nextPrefix: "⏳ القادمة:", tomorrow: "غداً", inDays: (n) => n === 2 ? "بعد يومين" : (n >= 3 && n <= 10 ? `بعد ${n} أيام` : `بعد ${n} يوماً`) },
    so: { btnMini: "Maalmaha Fasaxa", modalTitle: "🗓️ Fasaxyada Norway, Dugsiyada & Ciidaha", todayNo: "Maalin fasax ah:", todayEid: "Ciid Mubarak:", todaySch: "Jadwalka Dugsiga:", todayIsl: "Maalin Islaami ah:", nextPrefix: "⏳ Xiga:", tomorrow: "Berri", inDays: (n) => `${n} maalmood kadib` },
    tr: { btnMini: "Resmi Tatiller", modalTitle: "🗓️ Norveç Resmi Tatilleri, Okul Takvimi & Bayramlar", todayNo: "Bugün Resmi Tatil:", todayEid: "Bayramınız Mübarek:", todaySch: "Okul Takvimi:", todayIsl: "Dini Gün:", nextPrefix: "⏳ Sıradaki:", tomorrow: "Yarın", inDays: (n) => `${n} gün sonra` },
    ku: { btnMini: "Betlaneyên Fermî", modalTitle: "🗓️ Betlaneyên Norwêcê, Salnameya Dibistanê û Cejn", todayNo: "Îro Betlane ye:", todayEid: "Cejna we Pîroz be:", todaySch: "Salnameya Dibistanê:", todayIsl: "Roja Îslamî:", nextPrefix: "⏳ Ya Bê:", tomorrow: "Sibê", inDays: (n) => `Piştî ${n} rojan` },
    ur: { btnMini: "سرکاری تعطیلات", modalTitle: "🗓️ ناروے کی سرکاری تعطیلات، اسکول کیلنڈر اور عیدیں", todayNo: "آج سرکاری تعطیل:", todayEid: "عید مبارک:", todaySch: "اسکول کیلنڈر:", todayIsl: "اسلامی موقع:", nextPrefix: "⏳ آئندہ:", tomorrow: "کل", inDays: (n) => `${n} دن بعد` },
    fa: { btnMini: "رخصتی‌های رسمی", modalTitle: "🗓️ رخصتی‌های رسمی ناروی، تقویم مکتب و اعیاد اسلامی", todayNo: "امروز رخصتی رسمی است:", todayEid: "عید مبارک امروز:", todaySch: "تقویم مکتب امروز:", todayIsl: "مناسبت اسلامی امروز:", nextPrefix: "⏳ بعدی:", tomorrow: "فردا", inDays: (n) => `تا ${n} روز دیگر` },
    ps: { btnMini: "رسمي رخصتۍ", modalTitle: "🗓️ د ناروې رسمي رخصتۍ، د ښوونځیو تقویم او اخترونه", todayNo: "نن رسمي رخصتي ده:", todayEid: "اختر مو مبارک:", todaySch: "د ښوونځي تقویم:", todayIsl: "اسلامي مناسبت:", nextPrefix: "⏳ راتلونکې:", tomorrow: "سبا", inDays: (n) => `${n} ورځې وروسته` },
  };

  function computeGregorianEasterUTC(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(Date.UTC(year, month - 1, day));
  }

  function formatUtcIso(dt) {
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
    const d = String(dt.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addUtcDays(dt, days) {
    return new Date(dt.getTime() + days * 86400000);
  }

  function getIsoWeekMondayUTC(year, isoWeek) {
    // ISO week 1 always contains Jan 4; find Monday of week 1 then add (isoWeek - 1) weeks
    const jan4 = new Date(Date.UTC(year, 0, 4));
    const dow = jan4.getUTCDay() || 7; // 1=Mon .. 7=Sun
    const week1Mon = addUtcDays(jan4, 1 - dow);
    return addUtcDays(week1Mon, (isoWeek - 1) * 7);
  }

  function getNorwegianSchoolDatesForYear(year) {
    const ea = computeGregorianEasterUTC(year);

    // 1. Start of Spring Semester (first Mon–Thu on or after Jan 2)
    let springStart = new Date(Date.UTC(year, 0, 2));
    while (springStart.getUTCDay() === 0 || springStart.getUTCDay() === 5 || springStart.getUTCDay() === 6) {
      springStart = addUtcDays(springStart, 1);
    }

    // 2. Winter School Holiday Start (Vinterferie – Harstad / Troms: ISO Week 9)
    const winterStart = getIsoWeekMondayUTC(year, 9);

    // 3. Easter School Holiday Start (Påskeferie – Monday of Holy Week, Easter - 6 days)
    const easterBreakStart = addUtcDays(ea, -6);

    // 4. Summer School Holiday Start (Sommerferie – first Monday on or after June 19)
    let summerStart = new Date(Date.UTC(year, 5, 19));
    while (summerStart.getUTCDay() !== 1) {
      summerStart = addUtcDays(summerStart, 1);
    }

    // 5. Start of New School Year (Skolestart – first Monday on or after August 16)
    let schoolYearStart = new Date(Date.UTC(year, 7, 16));
    while (schoolYearStart.getUTCDay() !== 1) {
      schoolYearStart = addUtcDays(schoolYearStart, 1);
    }

    // 6. Autumn School Holiday Start (Høstferie – Harstad / Troms: ISO Week 40)
    const autumnBreakStart = getIsoWeekMondayUTC(year, 40);

    // 7. Christmas School Holiday Start (Juleferie – first weekday on or after Dec 21)
    let xmasBreakStart = new Date(Date.UTC(year, 11, 21));
    while (xmasBreakStart.getUTCDay() === 0 || xmasBreakStart.getUTCDay() === 6) {
      xmasBreakStart = addUtcDays(xmasBreakStart, 1);
    }

    return [
      {
        iso: formatUtcIso(springStart), kind: "school", nbOfficial: "Skolestart etter juleferie",
        names: {
          nb: "Skolestart (etter juleferie / vårsemester)",
          en: "School Resumes (Spring Term Start)",
          ar: "بداية الدراسة (الفصل الربيعي بعد عطلة الشتاء)",
          ur: "اسکول کا آغاز (موسمِ بہار سمسٹر)",
          fa: "شروع مکاتب (سمستر بهاری پس از رخصتی زمستان)",
          ps: "د ښوونځیو پیل (د پسرلي سمستر)",
          so: "Bilowga Dugsiga (Kaddib fasaxa jiilaalka)",
          tr: "Okul Başlangıcı (Bahar Dönemi)",
          ku: "Destpêka Dibistanê (Demsala Biharê)"
        }
      },
      {
        iso: formatUtcIso(winterStart), kind: "school", nbOfficial: "Vinterferie (uke 9)",
        names: {
          nb: "Start på vinterferie (uke 9 – Harstad/Troms)",
          en: "Start of Winter School Holiday (Week 9 – Harstad/Troms)",
          ar: "بداية العطلة المدرسية الشتوية (الأسبوع 9 – هارستاد/ترومس)",
          ur: "سردیوں کی اسکول تعطیلات کا آغاز (ہفتہ 9)",
          fa: "شروع رخصتی زمستانی مکاتب (هفته ۹ – هارستاد/ترومس)",
          ps: "د ښوونځیو د ژمي رخصتۍ پیل (۹مه اونۍ – هارسټاد)",
          so: "Bilowga Fasaxa Jiilaalka ee Dugsiga (Usbuuca 9)",
          tr: "Kış Okul Tatili Başlangıcı (9. Hafta – Harstad/Troms)",
          ku: "Destpêka Betlaneya Zivistanê ya Dibistanê (Hefteya 9)"
        }
      },
      {
        iso: formatUtcIso(easterBreakStart), kind: "school", nbOfficial: "Påskeferie (skole)",
        names: {
          nb: "Start på påskeferie for skolene",
          en: "Start of Easter School Holiday",
          ar: "بداية عطلة الفصح المدرسية",
          ur: "ایسٹر اسکول تعطیلات کا آغاز",
          fa: "شروع رخصتی عید پاک مکاتب",
          ps: "د ښوونځیو د ایستر رخصتۍ پیل",
          so: "Bilowga Fasaxa Easter ee Dugsiyada",
          tr: "Paskalya Okul Tatili Başlangıcı",
          ku: "Destpêka Betlaneya Paskalyayê ya Dibistanan"
        }
      },
      {
        iso: formatUtcIso(summerStart), kind: "school", nbOfficial: "Sommerferie (skole)",
        names: {
          nb: "Start på sommerferie for skolene",
          en: "Start of Summer School Holiday",
          ar: "بداية العطلة المدرسية الصيفية",
          ur: "گرمیوں کی اسکول تعطیلات کا آغاز",
          fa: "شروع رخصتی تابستانی مکاتب",
          ps: "د ښوونځیو د اوړي رخصتۍ پیل",
          so: "Bilowga Fasaxa Xagaaga ee Dugsiyada",
          tr: "Yaz Okul Tatili Başlangıcı",
          ku: "Destpêka Betlaneya Havînê ya Dibistanan"
        }
      },
      {
        iso: formatUtcIso(schoolYearStart), kind: "school", nbOfficial: "Skolestart (nytt skoleår)",
        names: {
          nb: "Skolestart – nytt skoleår (høstsemester)",
          en: "Start of New School Year (Autumn Term)",
          ar: "بداية العام الدراسي الجديد (الفصل الخريفي)",
          ur: "نئے تعلیمی سال کا آغاز (خزاں سمسٹر)",
          fa: "شروع سال تعلیمی جدید (سمستر خزانی)",
          ps: "د نوي تعلیمي کال پیل (د مني سمستر)",
          so: "Bilowga Sannad-dugsiyeedka Cusub",
          tr: "Yeni Eğitim-Öğretim Yılı Başlangıcı",
          ku: "Destpêka Sala Nû ya Xwendinê"
        }
      },
      {
        iso: formatUtcIso(autumnBreakStart), kind: "school", nbOfficial: "Høstferie (uke 40)",
        names: {
          nb: "Start på høstferie (uke 40 – Harstad/Troms)",
          en: "Start of Autumn School Holiday (Week 40 – Harstad/Troms)",
          ar: "بداية العطلة المدرسية الخريفية (الأسبوع 40 – هارستاد/ترومس)",
          ur: "خزاں کی اسکول تعطیلات کا آغاز (ہفتہ 40)",
          fa: "شروع رخصتی خزانی مکاتب (هفته ۴۰ – هارستاد/ترومس)",
          ps: "د ښوونځیو د مني رخصتۍ پیل (۴۰مه اونۍ – هارسټاد)",
          so: "Bilowga Fasaxa Dayrta ee Dugsiga (Usbuuca 40)",
          tr: "Sonbahar Okul Tatili Başlangıcı (40. Hafta – Harstad/Troms)",
          ku: "Destpêka Betlaneya Payîzê ya Dibistanê (Hefteya 40)"
        }
      },
      {
        iso: formatUtcIso(xmasBreakStart), kind: "school", nbOfficial: "Juleferie (skole)",
        names: {
          nb: "Start på juleferie for skolene",
          en: "Start of Christmas School Holiday",
          ar: "بداية عطلة عيد الميلاد المدرسية",
          ur: "کرسمس اسکول تعطیلات کا آغاز",
          fa: "شروع رخصتی کریسمس مکاتب",
          ps: "د ښوونځیو د کرسمس رخصتۍ پیل",
          so: "Bilowga Fasaxa Kirismaska ee Dugsiyada",
          tr: "Noel / Yılbaşı Okul Tatili Başlangıcı",
          ku: "Destpêka Betlaneya Noelê ya Dibistanan"
        }
      }
    ];
  }

  function getNorwegianHolidaysForYear(year) {
    const ea = computeGregorianEasterUTC(year);
    return [
      {
        iso: `${year}-01-01`, kind: "norway", nbOfficial: "1. nyttårsdag",
        names: { nb: "Første nyttårsdag", en: "New Year's Day", ar: "رأس السنة الميلادية", ur: "نیا سال", fa: "روز سال نو میلادی", ps: "نوی میلادي کال", so: "Sannadka Cusub", tr: "Yılbaşı", ku: "Sersala Nû" }
      },
      {
        iso: formatUtcIso(addUtcDays(ea, -3)), kind: "norway", nbOfficial: "Skjærtorsdag",
        names: { nb: "Skjærtorsdag", en: "Maundy Thursday", ar: "خميس الفصح (عطلة الفصح)", ur: "ماونڈی جمعرات (ایسٹر تعطیل)", fa: "پنج‌شنبه عید پاک (رخصتی رسمی)", ps: "د ایستر پنجشنبه (رسمي رخصتي)", so: "Khamiista Easter", tr: "Kutsal Perşembe (Paskalya Tatili)", ku: "Pêncşema Pîroz" }
      },
      {
        iso: formatUtcIso(addUtcDays(ea, -2)), kind: "norway", nbOfficial: "Langfredag",
        names: { nb: "Langfredag", en: "Good Friday", ar: "الجمعة العظيمة (عطلة الفصح)", ur: "گڈ فرائیڈے (ایسٹر تعطیل)", fa: "جمعه عید پاک (رخصتی رسمی)", ps: "د ایستر جمعه (رسمي رخصتي)", so: "Jimcaha Wanaagsan", tr: "Kutsal Cuma (Paskalya Tatili)", ku: "Îna Pîroz" }
      },
      {
        iso: formatUtcIso(ea), kind: "norway", nbOfficial: "1. påskedag",
        names: { nb: "Første påskedag", en: "Easter Sunday", ar: "أول أيام عيد الفصح", ur: "ایسٹر اتوار", fa: "روز اول عید پاک", ps: "د ایستر لومړۍ ورځ", so: "Maalinta 1aad ee Easter", tr: "Paskalya Pazarı", ku: "Roja 1em a Paskalyayê" }
      },
      {
        iso: formatUtcIso(addUtcDays(ea, 1)), kind: "norway", nbOfficial: "2. påskedag",
        names: { nb: "Andre påskedag", en: "Easter Monday", ar: "ثاني أيام عيد الفصح", ur: "ایسٹر پیر", fa: "روز دوم عید پاک", ps: "د ایستر دویمه ورځ", so: "Maalinta 2aad ee Easter", tr: "Paskalya Pazartesisi", ku: "Roja 2em a Paskalyayê" }
      },
      {
        iso: `${year}-05-01`, kind: "norway", nbOfficial: "Arbeidernes dag",
        names: { nb: "Arbeidernes internasjonale kampdag", en: "Labour Day", ar: "عيد العمال العالمي", ur: "یومِ مزدور", fa: "روز جهانی کارگر", ps: "د کارګرانو نړیواله ورځ", so: "Maalinta Shaqaalaha", tr: "Emek ve Dayanışma Günü", ku: "Roja Karkeran" }
      },
      {
        iso: `${year}-05-17`, kind: "norway", nbOfficial: "Grunnlovsdagen (17. mai)",
        names: { nb: "Grunnlovsdagen (Nasjonaldagen)", en: "Norwegian Constitution Day", ar: "اليوم الوطني النرويجي (يوم الدستور)", ur: "ناروے کا یومِ آئین (قومی دن)", fa: "روز ملی ناروی (روز قانون اساسی ۱۷ می)", ps: "د ناروې ملي ورځ (د اساسي قانون ورځ ۱۷ می)", so: "Maalinta Dastuurka Norway", tr: "Norveç Anayasa Günü (Ulusal Gün)", ku: "Roja Destûrê ya Norwêcê" }
      },
      {
        iso: formatUtcIso(addUtcDays(ea, 39)), kind: "norway", nbOfficial: "Kristi himmelfartsdag",
        names: { nb: "Kristi himmelfartsdag", en: "Ascension Day", ar: "عيد الصعود (عطلة رسمية)", ur: "یومِ عروج (سرکاری تعطیل)", fa: "روز صعود (رخصتی رسمی)", ps: "د عروج ورځ (رسمي رخصتي)", so: "Maalinta Kor-u-qaadista", tr: "Yükseliş Günü (Resmi Tatil)", ku: "Roja Hilkişînê" }
      },
      {
        iso: formatUtcIso(addUtcDays(ea, 49)), kind: "norway", nbOfficial: "1. pinsedag",
        names: { nb: "Første pinsedag", en: "Whit Sunday (Pentecost)", ar: "أول أيام عيد العنصرة", ur: "پینٹیکوسٹ اتوار", fa: "روز اول پنطیکاست (رخصتی رسمی)", ps: "د پینس لومړۍ ورځ", so: "Maalinta 1aad ee Pinse", tr: "Pentekost Pazarı", ku: "Roja 1em a Pînsê" }
      },
      {
        iso: formatUtcIso(addUtcDays(ea, 50)), kind: "norway", nbOfficial: "2. pinsedag",
        names: { nb: "Andre pinsedag", en: "Whit Monday", ar: "ثاني أيام عيد العنصرة", ur: "پینٹیکوسٹ پیر", fa: "روز دوم پنطیکاست (رخصتی رسمی)", ps: "د پینس دویمه ورځ", so: "Maalinta 2aad ee Pinse", tr: "Pentekost Pazartesisi", ku: "Roja 2em a Pînsê" }
      },
      {
        iso: `${year}-12-25`, kind: "norway", nbOfficial: "1. juledag",
        names: { nb: "Første juledag", en: "Christmas Day", ar: "أول أيام عيد الميلاد", ur: "کرسمس کا پہلا دن", fa: "روز اول کریسمس", ps: "د کرسمس لومړۍ ورځ", so: "Maalinta 1aad ee Kirismaska", tr: "Noel (1. Gün)", ku: "Roja 1em a Noelê" }
      },
      {
        iso: `${year}-12-26`, kind: "norway", nbOfficial: "2. juledag",
        names: { nb: "Andre juledag", en: "Boxing Day", ar: "ثاني أيام عيد الميلاد", ur: "کرسمس کا دوسرا دن", fa: "روز دوم کریسمس", ps: "د کرسمس دویمه ورځ", so: "Maalinta 2aad ee Kirismaska", tr: "Noel (2. Gün)", ku: "Roja 2em a Noelê" }
      }
    ];
  }

  function getHijriNumericPartsUTC(utcDate, offsetDays) {
    const shifted = new Date(utcDate.getTime() + (offsetDays || 0) * 86400000);
    const calendars = ["en-u-ca-islamic-umalqura-nu-latn", "en-u-ca-islamic-civil-nu-latn", "en-u-ca-islamic-nu-latn"];
    for (const loc of calendars) {
      try {
        const fmt = new Intl.DateTimeFormat(loc, { timeZone: "UTC", year: "numeric", month: "numeric", day: "numeric" });
        const parts = fmt.formatToParts(shifted);
        let y = 0, m = 0, d = 0;
        parts.forEach(p => {
          if (p.type === "year") y = parseInt(p.value, 10);
          else if (p.type === "month") m = parseInt(p.value, 10);
          else if (p.type === "day") d = parseInt(p.value, 10);
        });
        if (y > 1300 && m >= 1 && m <= 12 && d >= 1 && d <= 30) {
          return { year: y, month: m, day: d };
        }
      } catch {}
    }
    const jd = Math.floor(shifted.getTime() / 86400000) + 2440588;
    let l = jd - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    const j = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719)) + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
    l = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
    const month = Math.floor((24 * l) / 709);
    const day = l - Math.floor((709 * month) / 24);
    const year = 30 * n + j - 30;
    return { year, month, day };
  }

  const ISLAMIC_EVENTS_MAP = {
    "9-1": {
      kind: "islamic",
      names: { nb: "Første dag i Ramadan", en: "Start of Ramadan", ar: "بداية شهر رمضان المبارك", ur: "یکم رمضان المبارک", fa: "آغاز ماه مبارک رمضان", ps: "د رمضان میاشتې پیل", so: "Bilowga Bisha Ramadaan", tr: "Ramazan Ayının Başlangıcı", ku: "Destpêka Meha Remezanê" }
    },
    "10-1": {
      kind: "eid",
      names: { nb: "Id al-Fitr (1. dag)", en: "Eid al-Fitr (Day 1)", ar: "عيد الفطر المبارك (اليوم الأول)", ur: "عید الفطر (پہلا دن)", fa: "عید سعید فطر (روز اول)", ps: "کوچنی اختر (لومړۍ ورځ)", so: "Ciidul Fitr (Maalinta 1aad)", tr: "Ramazan Bayramı (1. Gün)", ku: "Cejna Remezanê (Roja 1em)" }
    },
    "10-2": {
      kind: "eid",
      names: { nb: "Id al-Fitr (2. dag)", en: "Eid al-Fitr (Day 2)", ar: "عيد الفطر المبارك (اليوم الثاني)", ur: "عید الفطر (دوسرا دن)", fa: "عید سعید فطر (روز دوم)", ps: "کوچنی اختر (دویمه ورځ)", so: "Ciidul Fitr (Maalinta 2aad)", tr: "Ramazan Bayramı (2. Gün)", ku: "Cejna Remezanê (Roja 2em)" }
    },
    "10-3": {
      kind: "eid",
      names: { nb: "Id al-Fitr (3. dag)", en: "Eid al-Fitr (Day 3)", ar: "عيد الفطر المبارك (اليوم الثالث)", ur: "عید الفطر (تیسرا دن)", fa: "عید سعید فطر (روز سوم)", ps: "کوچنی اختر (دریمه ورځ)", so: "Ciidul Fitr (Maalinta 3aad)", tr: "Ramazan Bayramı (3. Gün)", ku: "Cejna Remezanê (Roja 3em)" }
    },
    "12-9": {
      kind: "islamic",
      names: { nb: "Arafat-dagen", en: "Day of Arafah", ar: "يوم عرفة المبارك", ur: "یومِ عرفہ", fa: "روز عرفه", ps: "د عرفې ورځ", so: "Maalinta Carafo", tr: "Arefe Günü", ku: "Roja Erefeyê" }
    },
    "12-10": {
      kind: "eid",
      names: { nb: "Id al-Adha (1. dag)", en: "Eid al-Adha (Day 1)", ar: "عيد الأضحى المبارك (اليوم الأول)", ur: "عید الاضحیٰ (پہلا دن)", fa: "عید سعید قربان (روز اول)", ps: "لوی اختر (لومړۍ ورځ)", so: "Ciidul Adxaa (Maalinta 1aad)", tr: "Kurban Bayramı (1. Gün)", ku: "Cejna Qurbanê (Roja 1em)" }
    },
    "12-11": {
      kind: "eid",
      names: { nb: "Id al-Adha (2. dag)", en: "Eid al-Adha (Day 2)", ar: "عيد الأضحى المبارك (اليوم الثاني)", ur: "عید الاضحیٰ (دوسرا دن)", fa: "عید سعید قربان (روز دوم)", ps: "لوی اختر (دویمه ورځ)", so: "Ciidul Adxaa (Maalinta 2aad)", tr: "Kurban Bayramı (2. Gün)", ku: "Cejna Qurbanê (Roja 2em)" }
    },
    "12-12": {
      kind: "eid",
      names: { nb: "Id al-Adha (3. dag)", en: "Eid al-Adha (Day 3)", ar: "عيد الأضحى المبارك (اليوم الثالث)", ur: "عید الاضحیٰ (تیسرا دن)", fa: "عید سعید قربان (روز سوم)", ps: "لوی اختر (دریمه ورځ)", so: "Ciidul Adxaa (Maalinta 3aad)", tr: "Kurban Bayramı (3. Gün)", ku: "Cejna Qurbanê (Roja 3em)" }
    },
    "12-13": {
      kind: "eid",
      names: { nb: "Id al-Adha (4. dag)", en: "Eid al-Adha (Day 4)", ar: "عيد الأضحى المبارك (اليوم الرابع)", ur: "عید الاضحیٰ (چوتھا دن)", fa: "عید سعید قربان (روز چهارم)", ps: "لوی اختر (څلورمه ورځ)", so: "Ciidul Adxaa (Maalinta 4aad)", tr: "Kurban Bayramı (4. Gün)", ku: "Cejna Qurbanê (Roja 4em)" }
    },
    "1-1": {
      kind: "islamic",
      names: { nb: "Islamsk nyttår (1. Muharram)", en: "Islamic New Year (1 Muharram)", ar: "رأس السنة الهجرية (1 محرم)", ur: "اسلامی نیا سال (یکم محرم)", fa: "سال نو هجری قمری (۱ محرم)", ps: "اسلامي نوی کال (۱ محرم)", so: "Sannadka Cusub ee Hijriga", tr: "Hicri Yılbaşı (1 Muharrem)", ku: "Sersala Hicrî (1 Muherem)" }
    },
    "1-10": {
      kind: "islamic",
      names: { nb: "Ashura-dagen (10. Muharram)", en: "Day of Ashura (10 Muharram)", ar: "يوم عاشوراء (10 محرم)", ur: "یومِ عاشورہ (10 محرم)", fa: "روز عاشورا (۱۰ محرم)", ps: "د عاشورا ورځ (۱۰ محرم)", so: "Maalinta Caashuura", tr: "Aşure Günü (10 Muharrem)", ku: "Roja Aşûrayê" }
    },
    "3-12": {
      kind: "islamic",
      names: { nb: "Mawlid al-Nabi (12. Rabi' al-Awwal)", en: "Mawlid al-Nabi (12 Rabi' al-Awwal)", ar: "المولد النبوي الشريف (12 ربيع الأول)", ur: "عید میلاد النبی ﷺ (12 ربیع الاول)", fa: "میلاد پیامبر اکرم ﷺ (۱۲ ربیع‌الاول)", ps: "د نبي کریم ﷺ میلاد (۱۲ ربیع‌الاول)", so: "Mawliidka Nebiga ﷺ (12 Rabiicul-Awwal)", tr: "Mevlid Kandili (12 Rebiülevvel)", ku: "Mewlûda Pêxember ﷺ (12 Rebîulewel)" }
    },
    "7-27": {
      kind: "islamic",
      names: { nb: "Al-Isra wal-Mi'raj (27. Rajab)", en: "Al-Isra wal-Mi'raj (27 Rajab)", ar: "ذكرى الإسراء والمعراج (27 رجب)", ur: "شبِ معراج النبی ﷺ (27 رجب)", fa: "شب اسراء و معراج (۲۷ رجب)", ps: "د اسراء او معراج شپه (۲۷ رجب)", so: "Israa & Micraaj (27 Rajab)", tr: "Miraç Kandili (27 Recep)", ku: "Şeva Îsra û Mîracê (27 Receb)" }
    },
    "8-15": {
      kind: "islamic",
      names: { nb: "Midt i Sha'ban (15. Sha'ban)", en: "Mid-Sha'ban Night (15 Sha'ban)", ar: "ليلة النصف من شعبان (15 شعبان)", ur: "شبِ براءت (15 شعبان)", fa: "شب نیمه شعبان (۱۵ شعبان)", ps: "د شعبان نیمايي شپه (۱۵ شعبان)", so: "Bartamaha Shacbaan (15 Shacbaan)", tr: "Berat Kandili (15 Şaban)", ku: "Şeva Nîvê Şebanê (15 Şeban)" }
    }
  };

  function isHolidayVisible(h) {
    const hv = (S.get().visibility && S.get().visibility.holidays) || {};
    if (h.kind === "norway" && hv.norway === false) return false;
    if (h.kind === "school" && hv.school === false) return false;
    if ((h.kind === "eid" || h.kind === "islamic") && hv.islamic === false) return false;
    if (h.holKey && Array.isArray(hv.hiddenKeys) && hv.hiddenKeys.includes(h.holKey)) return false;
    return true;
  }

  function getRawHolidaysForYear(year) {
    const off = getHijriOffsetDays();
    const cacheKey = `${year}::${off}`;
    if (_holidaysYearCache[cacheKey]) return _holidaysYearCache[cacheKey];

    const list = [
      ...getNorwegianHolidaysForYear(year).map(h => ({ ...h, holKey: `no:${h.nbOfficial}` })),
      ...getNorwegianSchoolDatesForYear(year).map(h => ({ ...h, holKey: `sch:${h.nbOfficial}` }))
    ];
    const startUtc = Date.UTC(year, 0, 1);
    const endUtc = Date.UTC(year + 1, 0, 1);
    for (let ts = startUtc; ts < endUtc; ts += 86400000) {
      const dt = new Date(ts);
      const hp = getHijriNumericPartsUTC(dt, off);
      const mdKey = `${hp.month}-${hp.day}`;
      const ev = ISLAMIC_EVENTS_MAP[mdKey];
      if (ev) {
        list.push({
          iso: formatUtcIso(dt),
          kind: ev.kind,
          holKey: `isl:${mdKey}`,
          hijriYear: hp.year,
          names: ev.names
        });
      }
    }

    const kindOrder = { norway: 0, eid: 1, islamic: 2, school: 3 };
    list.sort((a, b) => a.iso.localeCompare(b.iso) || ((kindOrder[a.kind] || 9) - (kindOrder[b.kind] || 9)));
    _holidaysYearCache[cacheKey] = list;
    return list;
  }

  function getAllHolidaysForYear(year) {
    return getRawHolidaysForYear(year).filter(isHolidayVisible);
  }

  window.NKS_GET_HOLIDAY_CATALOG = function (lang) {
    const l = lang || currentLang;
    const refYear = parseInt(getTodayHarstadISO().slice(0, 4), 10) || 2026;
    const seen = new Set();
    const out = [];
    const addList = [
      ...getNorwegianHolidaysForYear(refYear).map(h => ({ holKey: `no:${h.nbOfficial}`, kind: "norway", label: U.pickLang(h.names, l) })),
      ...getNorwegianSchoolDatesForYear(refYear).map(h => ({ holKey: `sch:${h.nbOfficial}`, kind: "school", label: U.pickLang(h.names, l) })),
      ...Object.keys(ISLAMIC_EVENTS_MAP).map(md => ({ holKey: `isl:${md}`, kind: ISLAMIC_EVENTS_MAP[md].kind, label: U.pickLang(ISLAMIC_EVENTS_MAP[md].names, l) }))
    ];
    addList.forEach(item => {
      if (!seen.has(item.holKey)) {
        seen.add(item.holKey);
        out.push(item);
      }
    });
    return out;
  };

  function getHolidaysOnIso(isoDate) {
    const y = parseInt(String(isoDate || "").slice(0, 4), 10);
    if (!y) return [];
    return getAllHolidaysForYear(y).filter(h => h.iso === isoDate);
  }

  function getIslamicHolidaysOnIso(isoDate) {
    return getHolidaysOnIso(isoDate).filter(h => h && (h.kind === "eid" || h.kind === "islamic"));
  }

  function diffIsoDays(fromIso, toIso) {
    const [y1, m1, d1] = fromIso.split("-").map(Number);
    const [y2, m2, d2] = toIso.split("-").map(Number);
    return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
  }

  function getNextUpcomingHoliday(todayIso) {
    const y = parseInt(todayIso.slice(0, 4), 10);
    const combined = [...getAllHolidaysForYear(y), ...getAllHolidaysForYear(y + 1)];
    // Prioritize official Norwegian public holidays, Islamic Eids, and school dates (skip days 2-4 of Eid)
    const found = combined.find(h => {
      if (h.iso <= todayIso) return false;
      if (h.kind === "norway" || h.kind === "school") return true;
      const nbTxt = (h.names && h.names.nb) || "";
      if (h.kind === "eid") return nbTxt.includes("1. dag");
      return true;
    });
    return found || null;
  }

  function formatHolidayDisplayName(h, lang) {
    const base = U.pickLang(h.names, lang);
    if ((h.kind === "norway" || h.kind === "school") && lang !== "nb" && h.nbOfficial) {
      return `${base} (${h.nbOfficial})`;
    }
    return base;
  }

  function formatHolidayShortDate(iso, lang) {
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const localeMap = { nb: "nb-NO", en: "en-GB", ar: "ar-EG", ur: "ur-PK", fa: "fa-AF", ps: "ps-AF", so: "so-SO", tr: "tr-TR", ku: "ku" };
    try {
      return new Intl.DateTimeFormat(localeMap[lang] || "nb-NO", { timeZone: "UTC", day: "numeric", month: "short" }).format(dt);
    } catch {
      return `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}`;
    }
  }

  function formatHolidayWeekday(iso, lang) {
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const localeMap = { nb: "nb-NO", en: "en-GB", ar: "ar-EG", ur: "ur-PK", fa: "fa-AF", ps: "ps-AF", so: "so-SO", tr: "tr-TR", ku: "ku" };
    try {
      return new Intl.DateTimeFormat(localeMap[lang] || "nb-NO", { timeZone: "UTC", weekday: "long" }).format(dt);
    } catch {
      return "";
    }
  }

  let _lastHolidayFastSig = "";
  function renderPrayerHolidayBar(force, preTodayIso) {
    const todayIso = preTodayIso || getTodayHarstadISO();
    const off = getHijriOffsetDays();
    const fastSig = `${todayIso}|${currentLang}|${off}`;
    if (!force && _lastHolidayFastSig === fastSig && _lastHolidayBarKey) return;

    const bar = document.getElementById("prayer-holiday-bar");
    const statusEl = document.getElementById("prayer-holiday-status");
    const btnLbl = document.getElementById("lbl-open-holidays");
    if (!bar || !statusEl) return;

    const hvSig = JSON.stringify((S.get().visibility && S.get().visibility.holidays) || {});
    const key = `${todayIso}::${currentLang}::${off}::${hvSig}`;
    if (!force && _lastHolidayBarKey === key) { _lastHolidayFastSig = fastSig; return; }
    _lastHolidayBarKey = key;
    _lastHolidayFastSig = fastSig;

    const ui = getHolidaysUi();
    if (btnLbl) btnLbl.textContent = ui.btnMini;
    updateAstronomyButtonLabel();

    const todayList = getHolidaysOnIso(todayIso);
    bar.classList.remove("is-today-no", "is-today-eid", "is-today-sch");

    if (todayList.length) {
      const hasEid = todayList.some(h => h.kind === "eid" || h.kind === "islamic");
      const hasNo = todayList.some(h => h.kind === "norway");
      const hasSch = todayList.some(h => h.kind === "school");
      bar.classList.add(hasEid ? "is-today-eid" : (hasNo ? "is-today-no" : (hasSch ? "is-today-sch" : "is-today-no")));
      statusEl.innerHTML = todayList.map(h => {
        const prefix = h.kind === "norway" ? ui.todayNo : (h.kind === "eid" ? ui.todayEid : (h.kind === "school" ? ui.todaySch : ui.todayIsl));
        const hIco = h.kind === "norway" ? '<img src="images/icon-no-emblem-3d.webp?v=12.84" class="nks-ico-no-3d nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />' : (h.kind === "eid" ? '<img src="images/icon-mosque.png?v=12.84" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />' : (h.kind === "school" ? '<img src="images/icon-kids-edu.png?v=12.84" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />' : '<img src="images/ramadan-icon-3.webp?v=12.84" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />'));
        return `<div class="prayer-holiday-today-badge"><span class="nks-no-inline-wrap">${hIco}<span>${U.escapeHtml(prefix)}</span></span> <span>${U.escapeHtml(formatHolidayDisplayName(h, currentLang))}</span></div>`;
      }).join("");
    } else {
      const nextH = getNextUpcomingHoliday(todayIso);
      if (nextH) {
        const daysLeft = diffIsoDays(todayIso, nextH.iso);
        const countdownTxt = daysLeft === 1 ? ui.tomorrow : ui.inDays(daysLeft);
        const NO_FLAG_SVG = '<img src="images/icon-no-emblem-3d.webp?v=12.84" class="nks-ico-no-3d nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />';
        const icon = nextH.kind === "norway" ? NO_FLAG_SVG : (nextH.kind === "eid" ? '<img src="images/icon-mosque.png?v=12.84" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />' : (nextH.kind === "school" ? '<img src="images/icon-kids-edu.png?v=12.84" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />' : '<img src="images/ramadan-icon-3.webp?v=12.84" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />'));
        statusEl.innerHTML = `<span class="prayer-holiday-next-hint">${U.escapeHtml(ui.nextPrefix)} ${icon} <strong>${U.escapeHtml(U.pickLang(nextH.names, currentLang))}</strong> (<bdi dir="ltr" class="nks-ltr-iso">${U.escapeHtml(formatHolidayShortDate(nextH.iso, currentLang))}</bdi> • ${U.escapeHtml(countdownTxt)})</span>`;
      } else {
        statusEl.innerHTML = "";
      }
    }
  }

  function getSmartHolidayYears(todayIso) {
    const parts = String(todayIso || "").split("-");
    const curYear = parseInt(parts[0], 10) || new Date().getFullYear();
    const curMonth = parseInt(parts[1], 10) || (new Date().getMonth() + 1);
    // Final quarter (Oct–Dec): approaching the new year -> automatically display current year + next year (e.g. 2026 & 2027)
    // From Jan 1 – Sep 30: display current year only (e.g. 2027 only), then Oct 2027 -> automatically 2027 & 2028!
    return curMonth >= 10 ? [curYear, curYear + 1] : [curYear];
  }

  function ensureHolidaysModule() {
    return ensureAppModule("holidays", "js/mod-holidays.js?v=12.84", () => !!window.__NKS_MOD_HOLIDAYS);
  }
  function renderHolidaysModal() {
    if (window.__NKS_MOD_HOLIDAYS) { window.__NKS_MOD_HOLIDAYS.renderHolidaysModal(); return; }
    const body = document.getElementById("holidays-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml();
    ensureHolidaysModule().then((ok) => {
      const m = document.getElementById("modal-holidays");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_HOLIDAYS.renderHolidaysModal();
    });
  }

  const HIJRI_MOON_NOTE = {
    nb: "±1 dag etter måneobservasjon",
    en: "±1d moon sighting",
    ar: "±1 يوم حسب الرؤية",
    ur: "چاند نظر آنے کے مطابق ±1 دن",
    fa: "±۱ روز مطابق رؤیت هلال",
    ps: "د میاشتې لیدو له مخې ±۱ ورځ",
    so: "±1 maalin aragga bisha",
    tr: "Hilal görülmesine göre ±1 gün",
    ku: "±1 roj li gorî dîtina heyvê"
  };


  // =========================================================================
  // 4C. AUTOMATIC PRAYER-TIME ADHAN ENGINE (Regular + Dedicated Fajr + Per-Prayer + 10-Min Pre-Alert + Progress + Volume + Post-Adhan Dua)
  // =========================================================================
  const ADHAN_AUDIO_SRC = "audio/athan.mp3?v=12.84";
  const ADHAN_FAJR_AUDIO_SRC = "audio/athan-fajr.mp3?v=12.84";
  const ADHAN_SILENT_WAV = "data:audio/wav;base64,UklGRmQBAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";
  const ADHAN_PREF_KEY = "nks_adhan_enabled_v1";
  const ADHAN_LAST_KEY = "nks_adhan_last_played_v1";
  const ADHAN_VOL_KEY = "nks_adhan_vol_v1";
  const ADHAN_PRAYERS_KEY = "nks_adhan_prayers_v1";
  const ADHAN_PRE10_KEY = "nks_adhan_pre10_v1";
  const ADHAN_PRE10_LAST_KEY = "nks_adhan_pre10_last_v1";
  const POST_ADHAN_DUA_AR = "اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ";
  const ADHAN_UI = {"nb": {"onLbl": "🔔 Automatisk Adhan: På", "offLbl": "🔕 Automatisk Adhan: Av", "testBtn": "🔊 Lytt", "stopBtn": "⏹️ Stopp", "playNowBtn": "🔊 Spill Adhan", "nowTitle": "🕌 Tid for {p}-bønn ({t})", "testTitle": "🕌 Adhan (forhåndslytting)", "notifTitle": "🕌 Bønnetid i Harstad — {p}", "notifBody": "Det er nå tid for {p}-bønn ({t}). Nor Kultursenter.", "enabledToast": "🔔 Automatisk Adhan er aktivert for alle fem bønner når siden er åpen.", "disabledToast": "🔕 Automatisk Adhan er slått av.", "blockedNote": "Klikk «Spill Adhan» for å høre kallet til bønn.", "testFajrBtn": "🌅 Fajr", "testFajrTitle": "🌅 Fajr-Adhan (forhåndslytting)", "testFajrTip": "Lytt til Fajr-Adhan", "volLbl": "Lydstyrke for Adhan", "duaHead": "🤲 Dua etter Adhan", "duaTr": "O Allah, Herre over dette fullkomne kallet og bønnen som skal reises: gi Muhammed al-Wasilah og al-Fadilah, og oppreis ham til den prisverdige plassen Du har lovet ham.", "duaRef": "Sahih al-Bukhari (614)", "duaCopy": "📋 Kopier", "duaCopied": "✅ Dua ble kopiert!", "duaOpenTip": "Vis dua etter Adhan", "prefsTip": "Adhan-innstillinger (velg bønner & 10-min varsel)", "prefsHead": "🔔 Velg bønner for automatisk Adhan:", "pre10Lbl": "⏰ Varsel 10 min før bønn", "pre10Toast": "⏰ 10 minutter til {p}-bønn ({t})", "pre10NotifTitle": "⏰ Snart {p}-bønn i Harstad", "pre10NotifBody": "Det er 10 minutter igjen til {p}-bønn ({t}). Nor Kultursenter."}, "en": {"onLbl": "🔔 Auto Adhan: On", "offLbl": "🔕 Auto Adhan: Off", "testBtn": "🔊 Listen", "stopBtn": "⏹️ Stop", "playNowBtn": "🔊 Play Adhan", "nowTitle": "🕌 Time for {p} Prayer ({t})", "testTitle": "🕌 Adhan (Preview)", "notifTitle": "🕌 Prayer Time in Harstad — {p}", "notifBody": "It is now time for {p} prayer ({t}). Nor Kultursenter.", "enabledToast": "🔔 Automatic Adhan enabled for all 5 daily prayers while the page is open.", "disabledToast": "🔕 Automatic Adhan turned off.", "blockedNote": "Click «Play Adhan» to hear the call to prayer.", "testFajrBtn": "🌅 Fajr", "testFajrTitle": "🌅 Fajr Adhan (Preview)", "testFajrTip": "Listen to Fajr Adhan", "volLbl": "Adhan Volume", "duaHead": "🤲 Supplication After Adhan", "duaTr": "O Allah, Lord of this perfect call and established prayer, grant Muhammad the intercession and favor, and raise him to the honored station You have promised him.", "duaRef": "Sahih al-Bukhari (614)", "duaCopy": "📋 Copy", "duaCopied": "✅ Dua copied!", "duaOpenTip": "Show supplication after Adhan", "prefsTip": "Adhan preferences (select prayers & 10-min alert)", "prefsHead": "🔔 Select prayers for automatic Adhan:", "pre10Lbl": "⏰ Alert 10 min before prayer", "pre10Toast": "⏰ 10 minutes until {p} prayer ({t})", "pre10NotifTitle": "⏰ {p} Prayer in 10 Minutes — Harstad", "pre10NotifBody": "10 minutes remaining until {p} prayer ({t}). Nor Kultursenter."}, "ar": {"onLbl": "🔔 الأذان التلقائي: مفعّل", "offLbl": "🔕 الأذان التلقائي: متوقف", "testBtn": "🔊 استماع", "stopBtn": "⏹️ إيقاف", "playNowBtn": "🔊 تشغيل الأذان", "nowTitle": "🕌 حان الآن موعد أذان صلاة {p} ({t})", "testTitle": "🕌 الأذان (تجربة الصوت)", "notifTitle": "🕌 حان موعد الصلاة في هارستاد — {p}", "notifBody": "حان الآن موعد أذان صلاة {p} الساعة {t}. مركز نور الثقافي.", "enabledToast": "🔔 تم تفعيل الأذان التلقائي عند دخول وقت كل صلاة (أبقِ الصفحة مفتوحة).", "disabledToast": "🔕 تم إيقاف الأذان التلقائي.", "blockedNote": "اضغط «تشغيل الأذان» لسماع الأذان الآن.", "testFajrBtn": "🌅 الفجر", "testFajrTitle": "🌅 أذان صلاة الفجر (تجربة الصوت)", "testFajrTip": "الاستماع لأذان الفجر", "volLbl": "مستوى صوت الأذان", "duaHead": "🤲 دعاء ما بعد الأذان", "duaTr": "", "duaRef": "رواه البخاري (614)", "duaCopy": "📋 نسخ الدعاء", "duaCopied": "✅ تم نسخ دعاء ما بعد الأذان!", "duaOpenTip": "عرض دعاء ما بعد الأذان", "prefsTip": "تخصيص الصلوات للأذان التلقائي والتنبيه قبل 10 دقائق", "prefsHead": "🔔 اختر الصلوات المفعّلة للأذان التلقائي:", "pre10Lbl": "⏰ تنبيه قبل دخول الصلاة بـ 10 دقائق", "pre10Toast": "⏰ بقي 10 دقائق على صلاة {p} ({t})", "pre10NotifTitle": "⏰ اقترب وقت صلاة {p} في هارستاد", "pre10NotifBody": "بقي 10 دقائق على دخول وقت صلاة {p} الساعة {t}. مركز نور الثقافي."}, "so": {"onLbl": "🔔 Aadaan Toos ah: Daaran", "offLbl": "🔕 Aadaan Toos ah: Dansan", "testBtn": "🔊 Dhageyso", "stopBtn": "⏹️ Jooji", "playNowBtn": "🔊 Daar Aadaanka", "nowTitle": "🕌 Waa waqtigii salaadda {p} ({t})", "testTitle": "🕌 Aadaanka (Tijaabo)", "notifTitle": "🕌 Waqtiga Salaadda Harstad — {p}", "notifBody": "Waxaa la gaaray waqtiga salaadda {p} ({t}). Nor Kultursenter.", "enabledToast": "🔔 Aadaanka tooska ah waa la daaray dhammaan 5-ta salaadood.", "disabledToast": "🔕 Aadaanka tooska ah waa la damiyay.", "blockedNote": "Guji «Daar Aadaanka» si aad u dhageysato.", "testFajrBtn": "🌅 Fajr", "testFajrTitle": "🌅 Aadaanka Fajr (Tijaabo)", "testFajrTip": "Dhageyso Aadaanka Fajr", "volLbl": "Codka Aadaanka", "duaHead": "🤲 Ducada Aadaanka ka dib", "duaTr": "Alloow Rabbigii yeeritaankan dhammaystiran iyo salaaddan taaganow, sii Nebi Muxammed al-Wasiilah iyo fadliga, oo gaarsii maqaamka la ammaano ee aad u ballanqaadday.", "duaRef": "Saxiix al-Bukhaari (614)", "duaCopy": "📋 Koobiyee", "duaCopied": "✅ Ducada waa la koobiyeeyay!", "duaOpenTip": "Muuji ducada Aadaanka ka dib", "prefsTip": "Dejinta Aadaanka (dooro salaadaha & digniinta 10 daqiiqo)", "prefsHead": "🔔 Dooro salaadaha Aadaanka tooska ah:", "pre10Lbl": "⏰ Digniin 10 daqiiqo ka hor salaadda", "pre10Toast": "⏰ 10 daqiiqo ayaa ka haray salaadda {p} ({t})", "pre10NotifTitle": "⏰ Salaadda {p} 10 daqiiqo kadib", "pre10NotifBody": "10 daqiiqo ayaa ka haray waqtiga salaadda {p} ({t}). Nor Kultursenter."}, "tr": {"onLbl": "🔔 Otomatik Ezan: Açık", "offLbl": "🔕 Otomatik Ezan: Kapalı", "testBtn": "🔊 Dinle", "stopBtn": "⏹️ Durdur", "playNowBtn": "🔊 Ezanı Oynat", "nowTitle": "🕌 {p} Namazı Vakti ({t})", "testTitle": "🕌 Ezan (Önizleme)", "notifTitle": "🕌 Harstad Namaz Vakti — {p}", "notifBody": "{p} namazı vakti girdi ({t}). Nor Kultursenter.", "enabledToast": "🔔 Sayfa açıkken tüm 5 vakitte otomatik ezan etkinleştirildi.", "disabledToast": "🔕 Otomatik ezan kapatıldı.", "blockedNote": "Ezanı dinlemek için «Ezanı Oynat» düğmesine tıklayın.", "testFajrBtn": "🌅 Sabah", "testFajrTitle": "🌅 Sabah Ezanı (Önizleme)", "testFajrTip": "Sabah Ezanını Dinle", "volLbl": "Ezan Ses Seviyesi", "duaHead": "🤲 Ezan Sonrası Duası", "duaTr": "Ey bu eksiksiz davetin ve kılınacak namazın Rabbi olan Allah'ım! Muhammed'e vesileyi ve fazileti ver; O'nu vadettiğin Makam-ı Mahmud'a ulaştır.", "duaRef": "Sahih-i Buhârî (614)", "duaCopy": "📋 Kopyala", "duaCopied": "✅ Ezan duası kopyalandı!", "duaOpenTip": "Ezan sonrası duasını göster", "prefsTip": "Ezan ayarları (vakit seçimi & 10 dk öncesi uyarı)", "prefsHead": "🔔 Otomatik ezan için vakitleri seçin:", "pre10Lbl": "⏰ Namazdan 10 dk önce hatırlatma", "pre10Toast": "⏰ {p} namazına 10 dakika kaldı ({t})", "pre10NotifTitle": "⏰ {p} Namazına 10 Dakika — Harstad", "pre10NotifBody": "{p} namazına 10 dakika kaldı ({t}). Nor Kultursenter."}, "ku": {"onLbl": "🔔 Ezanê Xweber: Vekirî", "offLbl": "🔕 Ezanê Xweber: Girtî", "testBtn": "🔊 Guhdarî bike", "stopBtn": "⏹️ Rawestîne", "playNowBtn": "🔊 Ezanê Bilîze", "nowTitle": "🕌 Dema Nimêja {p} ({t})", "testTitle": "🕌 Ezan (Ceribandin)", "notifTitle": "🕌 Dema Nimêjê li Harstad — {p}", "notifBody": "Niha dema nimêja {p} ye ({t}). Nor Kultursenter.", "enabledToast": "🔔 Ezanê xweber ji bo her 5 nimêjan hat çalakkirin.", "disabledToast": "🔕 Ezanê xweber hat girtin.", "blockedNote": "Ji bo guhdarîkirinê li «Ezanê Bilîze» bitikîne.", "testFajrBtn": "🌅 Fecr", "testFajrTitle": "🌅 Ezanê Fecrê (Ceribandin)", "testFajrTip": "Guhdarîkirina Ezanê Fecrê", "volLbl": "Asta Dengê Ezanê", "duaHead": "🤲 Duaya Piştî Ezanê", "duaTr": "Ya Xwedê, Rebbê vê banga temam û nimêja ku tê kirin; wesîle û fazîletê bide Muhemmed û wî bigihîne meqamê pesindayî yê ku te soz daye wî.", "duaRef": "Sehîhê Buxarî (614)", "duaCopy": "📋 Kopî bike", "duaCopied": "✅ Dua hate kopîkirin!", "duaOpenTip": "Duaya piştî ezanê nîşan bide", "prefsTip": "Mîhengên ezanê (hilbijartina nimêjan & hişyariya 10 deqîqe)", "prefsHead": "🔔 Nimêjan ji bo ezanê xweber hilbijêre:", "pre10Lbl": "⏰ Hişyarî 10 deqîqe berî nimêjê", "pre10Toast": "⏰ 10 deqîqe ma ji bo nimêja {p} ({t})", "pre10NotifTitle": "⏰ 10 Deqîqe berî Nimêja {p}", "pre10NotifBody": "10 deqîqe ma ji bo dema nimêja {p} ({t}). Nor Kultursenter."}, "ur": {"onLbl": "🔔 خودکار اذان: فعال", "offLbl": "🔕 خودکار اذان: بند", "testBtn": "🔊 سنیں", "stopBtn": "⏹️ روکیں", "playNowBtn": "🔊 اذان چلائیں", "nowTitle": "🕌 نمازِ {p} کا وقت ہو گیا ({t})", "testTitle": "🕌 اذان (آواز کا تجربہ)", "notifTitle": "🕌 ہارسٹاڈ میں نماز کا وقت — {p}", "notifBody": "اب نمازِ {p} کا وقت ہو گیا ہے ({t})۔ نور کلچرل سینٹر۔", "enabledToast": "🔔 تمام پانچ نمازوں کے وقت خودکار اذان فعال کر دی گئی ہے۔", "disabledToast": "🔕 خودکار اذان بند کر دی گئی ہے۔", "blockedNote": "اذان سننے کے لیے «اذان چلائیں» پر کلک کریں۔", "testFajrBtn": "🌅 فجر", "testFajrTitle": "🌅 اذانِ فجر (آواز کا تجربہ)", "testFajrTip": "اذانِ فجر سنیں", "volLbl": "اذان کی آواز کی سطح", "duaHead": "🤲 اذان کے بعد کی دعا", "duaTr": "اے اللہ! اس کامل پکار اور قائم ہونے والی نماز کے رب، محمد ﷺ کو وسیلہ اور فضیلت عطا فرما، اور انہیں مقامِ محمود پر فائز فرما جس کا تو نے ان سے وعدہ فرمایا ہے۔", "duaRef": "صحیح بخاری (614)", "duaCopy": "📋 کاپی کریں", "duaCopied": "✅ دعا کاپی ہو گئی!", "duaOpenTip": "اذان کے بعد کی دعا دیکھیں", "prefsTip": "اذان کی ترتیبات (نمازوں کا انتخاب اور 10 منٹ قبل تنبیہ)", "prefsHead": "🔔 خودکار اذان کے لیے نمازیں منتخب کریں:", "pre10Lbl": "⏰ نماز سے 10 منٹ پہلے اطلاع", "pre10Toast": "⏰ نمازِ {p} میں 10 منٹ باقی ہیں ({t})", "pre10NotifTitle": "⏰ نمازِ {p} کا وقت قریب ہے — ہارسٹاڈ", "pre10NotifBody": "نمازِ {p} ({t}) میں 10 منٹ باقی ہیں۔ نور کلچرل سینٹر۔"}, "fa": {"onLbl": "🔔 اذان خودکار: فعال", "offLbl": "🔕 اذان خودکار: خاموش", "testBtn": "🔊 شنیدن", "stopBtn": "⏹️ توقف", "playNowBtn": "🔊 پخش اذان", "nowTitle": "🕌 وقت اذان نماز {p} فرا رسید ({t})", "testTitle": "🕌 اذان (آزمایش صدا)", "notifTitle": "🕌 وقت نماز در هارستاد — {p}", "notifBody": "اکنون وقت نماز {p} است ({t}). مرکز فرهنگی نور.", "enabledToast": "🔔 پخش خودکار اذان برای هر ۵ وقت نماز فعال شد.", "disabledToast": "🔕 پخش خودکار اذان خاموش شد.", "blockedNote": "برای شنیدن صدا روی «پخش اذان» کلیک کنید.", "testFajrBtn": "🌅 صبح", "testFajrTitle": "🌅 اذان صبح (آزمایش صدا)", "testFajrTip": "شنیدن اذان صبح", "volLbl": "میزان صدای اذان", "duaHead": "🤲 دعای پس از اذان", "duaTr": "خدایا، ای پروردگار این دعوت کامل و نماز برپاشونده، به محمد ﷺ وسیله و فضیلت عطا فرما و او را به مقام محمودی که وعده‌اش داده‌ای برانگیز.", "duaRef": "صحیح بخاری (۶۱۴)", "duaCopy": "📋 کپی", "duaCopied": "✅ دعا کپی شد!", "duaOpenTip": "نمایش دعای پس از اذان", "prefsTip": "تنظیمات اذان (انتخاب نمازها و هشدار ۱۰ دقیقه پیش از نماز)", "prefsHead": "🔔 نمازهای فعال برای اذان خودکار را انتخاب کنید:", "pre10Lbl": "⏰ هشدار ۱۰ دقیقه پیش از وقت نماز", "pre10Toast": "⏰ ۱۰ دقیقه تا وقت نماز {p} ({t})", "pre10NotifTitle": "⏰ ۱۰ دقیقه تا نماز {p} — هارستاد", "pre10NotifBody": "۱۰ دقیقه تا فرا رسیدن وقت نماز {p} ({t}) باقی است. مرکز فرهنگی نور."}, "ps": {"onLbl": "🔔 اتومات اذان: فعال", "offLbl": "🔕 اتومات اذان: بند", "testBtn": "🔊 واورئ", "stopBtn": "⏹️ ودروئ", "playNowBtn": "🔊 اذان چالان کړئ", "nowTitle": "🕌 د {p} لمانځه وخت شو ({t})", "testTitle": "🕌 اذان (د غږ ازموینه)", "notifTitle": "🕌 په هارسټاد کې د لمانځه وخت — {p}", "notifBody": "اوس د {p} لمانځه وخت دی ({t}). د هارسټاد نور کلتوري مرکز.", "enabledToast": "🔔 د پنځو واړو لمونځونو لپاره اتومات اذان فعال شو.", "disabledToast": "🔕 اتومات اذان بند شو.", "blockedNote": "د اذان اورېدو لپاره پر «اذان چالان کړئ» کلیک وکړئ.", "testFajrBtn": "🌅 سهار", "testFajrTitle": "🌅 د سهار اذان (د غږ ازموینه)", "testFajrTip": "د سهار اذان واورئ", "volLbl": "د اذان د غږ کچه", "duaHead": "🤲 تر اذان وروسته دعا", "duaTr": "اې الله! د دې بشپړې بلنې او ولاړېدونکي لمانځه ربه، محمد ﷺ ته وسیله او فضیلت ورکړه او هغه دې هغه محمود مقام ته ورسوه چې تا یې ژمنه ورسره کړې ده.", "duaRef": "صحیح بخاري (۶۱۴)", "duaCopy": "📋 کاپي", "duaCopied": "✅ دعا کاپي شوه!", "duaOpenTip": "تر اذان وروسته دعا وښایاست", "prefsTip": "د اذان ترتیبات (د لمونځونو ټاکنه او ۱۰ دقیقې مخکې خبرتیا)", "prefsHead": "🔔 د اتومات اذان لپاره لمونځونه وټاکئ:", "pre10Lbl": "⏰ له لمانځه ۱۰ دقیقې مخکې خبرتیا", "pre10Toast": "⏰ د {p} لمانځه ته ۱۰ دقیقې پاتې دي ({t})", "pre10NotifTitle": "⏰ د {p} لمانځه ته ۱۰ دقیقې — هارسټاډ", "pre10NotifBody": "د {p} لمانځه ({t}) ته ۱۰ دقیقې پاتې دي. د هارسټاډ نور کلتوري مرکز."}};

  let adhanEnabled = (() => {
    try {
      const saved = localStorage.getItem(ADHAN_PREF_KEY);
      return saved === null ? true : saved === "1";
    } catch { return true; }
  })();
  let _adhanVolPct = (() => {
    try {
      const v = parseInt(localStorage.getItem(ADHAN_VOL_KEY), 10);
      return (Number.isFinite(v) && v >= 10 && v <= 100) ? v : 90;
    } catch { return 90; }
  })();
  const _adhanPrayerMap = (() => {
    const def = { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true };
    try {
      const raw = JSON.parse(localStorage.getItem(ADHAN_PRAYERS_KEY) || "null");
      if (raw && typeof raw === "object") {
        Object.keys(def).forEach((k) => { if (typeof raw[k] === "boolean") def[k] = raw[k]; });
      }
    } catch {}
    return def;
  })();
  let _adhanPre10Enabled = (() => {
    try { return localStorage.getItem(ADHAN_PRE10_KEY) === "1"; } catch { return false; }
  })();
  let _adhanPre10LastMem = "";
  let _adhanPrefsOpen = false;
  let _adhanAudioEl = null;
  const _adhanBlobUrls = { regular: "", fajr: "" };
  const _adhanBlobPromises = { regular: null, fajr: null };
  let _adhanPlayToken = 0;
  let _adhanUnlocked = false;
  let _adhanPlaying = false;
  let _adhanBlockedPrompt = false;
  let _adhanCurrentPrayerKey = ""; // "" | "test" | "test_fajr" | "fajr" | "dhuhr" | "asr" | "maghrib" | "isha"
  let _adhanCurrentTimeStr = "";
  let _adhanLastPlayedMem = "";
  let _postAdhanDuaVisible = false;
  let _postAdhanDuaTimer = null;
  let _postAdhanDuaPaused = false;

  function getAdhanUi(lang) {
    const l = lang || currentLang;
    return ADHAN_UI[l] || ADHAN_UI.nb;
  }

  function isDedicatedFajrAdhanEnabled() {
    const vis = (S.get().visibility) || {};
    return vis.prayerAdhanFajrDedicated !== false;
  }

  function isPostAdhanDuaEnabled() {
    const vis = (S.get().visibility) || {};
    return vis.prayerPostAdhanDua !== false;
  }

  function formatAdhanMmSs(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function updateAdhanProgressUI(resetZero) {
    const fill = document.getElementById("adhan-prog-fill");
    const lbl = document.getElementById("lbl-adhan-prog-time");
    if (!fill && !lbl) return;
    if (resetZero || !_adhanAudioEl || !_adhanPlaying) {
      if (fill) fill.style.width = "0%";
      if (lbl) lbl.textContent = "00:00 / 00:00";
      return;
    }
    const ct = Number(_adhanAudioEl.currentTime) || 0;
    const dur = Number(_adhanAudioEl.duration);
    const estDur = Number.isFinite(dur) && dur > 5 ? dur : (getAdhanTrackKey(_adhanCurrentPrayerKey) === "fajr" ? 292 : 226);
    const pct = Math.max(0, Math.min(100, (ct / estDur) * 100));
    if (fill) fill.style.width = `${pct.toFixed(1)}%`;
    if (lbl) lbl.textContent = `${formatAdhanMmSs(ct)} / ${formatAdhanMmSs(estDur)}`;
  }

  function applyAdhanVolumeToEl(aud) {
    if (!aud) return;
    const v = Math.max(0.1, Math.min(1, _adhanVolPct / 100));
    try { aud.volume = v; } catch {}
  }

  function hidePostAdhanDua() {
    _postAdhanDuaVisible = false;
    _postAdhanDuaPaused = false;
    if (_postAdhanDuaTimer) { clearTimeout(_postAdhanDuaTimer); _postAdhanDuaTimer = null; }
    const box = document.getElementById("prayer-adhan-dua");
    if (box) { box.style.display = "none"; box.classList.add("nks-init-hidden"); }
    const btn = document.getElementById("btn-adhan-dua-open");
    if (btn) btn.classList.remove("is-active");
  }

  function schedulePostAdhanDuaHide(ms) {
    if (_postAdhanDuaTimer) { clearTimeout(_postAdhanDuaTimer); _postAdhanDuaTimer = null; }
    if (!_postAdhanDuaVisible || _postAdhanDuaPaused) return;
    _postAdhanDuaTimer = setTimeout(() => {
      if (!_postAdhanDuaPaused) hidePostAdhanDua();
    }, ms || 18000);
  }

  function showPostAdhanDua(autoHideMs) {
    if (!isPostAdhanDuaEnabled()) return;
    _postAdhanDuaVisible = true;
    _postAdhanDuaPaused = false;
    renderAdhanControlsUI();
    schedulePostAdhanDuaHide(autoHideMs || 18000);
  }

  // Strictly route ONLY Fajr prayer (and Fajr preview) to dedicated audio/athan-fajr.mp3 when Admin toggle is ON
  function getAdhanTrackKey(prayerKey) {
    if (!isDedicatedFajrAdhanEnabled()) return "regular";
    return (prayerKey === "fajr" || prayerKey === "test_fajr") ? "fajr" : "regular";
  }

  function getAdhanAudioSrc(trackKey) {
    return trackKey === "fajr" ? ADHAN_FAJR_AUDIO_SRC : ADHAN_AUDIO_SRC;
  }

  function getAdhanMinDuration(trackKey) {
    // Regular Adhan ~226s (guard 180s), Fajr Adhan ~292s (guard 250s)
    return trackKey === "fajr" ? 250 : 180;
  }

  // Fetch the full MP3 track once into a local in-memory Blob URL
  // Eliminates stale HTTP Range connections, CDN timeouts, and partial-buffer cutoffs!
  function ensureAdhanBlobUrl(trackKey) {
    const tk = (trackKey === "fajr" && isDedicatedFajrAdhanEnabled()) ? "fajr" : "regular";
    if (_adhanBlobUrls[tk]) return Promise.resolve(_adhanBlobUrls[tk]);
    if (_adhanBlobPromises[tk]) return _adhanBlobPromises[tk];
    const srcUrl = getAdhanAudioSrc(tk);
    _adhanBlobPromises[tk] = fetch(srcUrl, { cache: "force-cache" })
      .then(res => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.blob();
      })
      .then(blob => {
        if (blob && blob.size > 100000) {
          _adhanBlobUrls[tk] = URL.createObjectURL(blob);
          return _adhanBlobUrls[tk];
        }
        throw new Error("Incomplete Adhan blob");
      })
      .catch(() => {
        _adhanBlobPromises[tk] = null;
        return "";
      });
    return _adhanBlobPromises[tk];
  }

  function recoverInterruptedAdhan(aud) {
    if (!_adhanPlaying || !aud) return;
    const tk = getAdhanTrackKey(_adhanCurrentPrayerKey);
    const minDur = getAdhanMinDuration(tk);
    const resumeAt = Number.isFinite(aud.currentTime) && aud.currentTime > 0.5 ? aud.currentTime : 0;
    // Only recover if stopped prematurely and not already playing from local Blob
    if (resumeAt >= minDur || (aud.src && aud.src.startsWith("blob:"))) return;
    const myTok = _adhanPlayToken;
    ensureAdhanBlobUrl(tk).then(bUrl => {
      if (!bUrl || myTok !== _adhanPlayToken || !_adhanPlaying) return;
      try {
        aud.src = bUrl;
        applyAdhanVolumeToEl(aud);
        aud.load();
        const seekAndPlay = () => {
          if (myTok !== _adhanPlayToken || !_adhanPlaying) return;
          try { aud.currentTime = resumeAt; } catch {}
          const pr = aud.play();
          if (pr && typeof pr.catch === "function") pr.catch(() => {});
        };
        if (aud.readyState >= 1) seekAndPlay();
        else aud.addEventListener("loadedmetadata", seekAndPlay, { once: true });
      } catch {}
    });
  }

  function getAdhanAudioEl() {
    if (!_adhanAudioEl) {
      _adhanAudioEl = document.createElement("audio");
      _adhanAudioEl.id = "nks-adhan-audio";
      _adhanAudioEl.preload = "auto";
      _adhanAudioEl.style.display = "none";
      applyAdhanVolumeToEl(_adhanAudioEl);
      _adhanAudioEl.addEventListener("timeupdate", () => { if (_adhanPlaying) updateAdhanProgressUI(false); });
      _adhanAudioEl.addEventListener("loadedmetadata", () => { if (_adhanPlaying) updateAdhanProgressUI(false); });
      _adhanAudioEl.addEventListener("ended", () => {
        // Guard against browsers firing premature 'ended' on a truncated network Range stream
        const ct = Number(_adhanAudioEl.currentTime) || 0;
        const minDur = getAdhanMinDuration(getAdhanTrackKey(_adhanCurrentPrayerKey));
        if (_adhanPlaying && ct > 1 && ct < minDur && _adhanAudioEl.src && !_adhanAudioEl.src.startsWith("blob:")) {
          recoverInterruptedAdhan(_adhanAudioEl);
          return;
        }
        const finishedRealAdhan = _adhanPlaying && ct >= 15;
        _adhanPlaying = false;
        _adhanBlockedPrompt = false;
        _adhanCurrentPrayerKey = "";
        _adhanCurrentTimeStr = "";
        updateAdhanProgressUI(true);
        renderAdhanControlsUI();
        if (finishedRealAdhan) showPostAdhanDua(18000);
      });
      _adhanAudioEl.addEventListener("stalled", () => {
        if (_adhanPlaying) recoverInterruptedAdhan(_adhanAudioEl);
      });
      _adhanAudioEl.addEventListener("error", () => {
        if (_adhanPlaying && _adhanAudioEl.src && !_adhanAudioEl.src.startsWith("blob:")) {
          recoverInterruptedAdhan(_adhanAudioEl);
          return;
        }
        _adhanPlaying = false;
        updateAdhanProgressUI(true);
        renderAdhanControlsUI();
      });
      document.body.appendChild(_adhanAudioEl);
    }
    return _adhanAudioEl;
  }

  function unlockAdhanAudioOnce() {
    if (_adhanUnlocked || !adhanEnabled) return;
    _adhanUnlocked = true;
    // Pre-buffer lightweight regular Adhan MP3 in memory; Fajr Adhan is smart-prefetched 5 min before Fajr or on demand
    ensureAdhanBlobUrl("regular");
    try {
      const aud = getAdhanAudioEl();
      if (_adhanPlaying) return;
      const unlockTok = _adhanPlayToken;
      aud.muted = true;
      aud.src = ADHAN_SILENT_WAV;
      const pr = aud.play();
      if (pr && typeof pr.then === "function") {
        pr.then(() => {
          if (_adhanPlaying || unlockTok !== _adhanPlayToken) return;
          try {
            aud.pause();
            aud.muted = false;
            applyAdhanVolumeToEl(aud);
            aud.removeAttribute("src");
            aud.load();
          } catch {}
        }).catch(() => {
          if (!_adhanPlaying) { try { aud.muted = false; } catch {} }
        });
      } else {
        aud.muted = false;
      }
    } catch {}
  }

  function stopAdhanAudio() {
    _adhanPlayToken++;
    _adhanPlaying = false;
    _adhanBlockedPrompt = false;
    _adhanCurrentPrayerKey = "";
    _adhanCurrentTimeStr = "";
    if (_adhanAudioEl) {
      try {
        _adhanAudioEl.pause();
        _adhanAudioEl.currentTime = 0;
      } catch {}
    }
    updateAdhanProgressUI(true);
    if (adhanEnabled) {
      setTimeout(() => { if (adhanEnabled) ensureAdhanBlobUrl("regular"); }, 3500);
    }
    renderAdhanControlsUI();
  }

  function stopQuranAudio() {
    try {
      const qrAud = document.getElementById("qr-surah-audio") || document.querySelector("#modal-quran-reader audio");
      if (qrAud && !qrAud.paused) qrAud.pause();
    } catch {}
  }
  window.NKS_STOP_QURAN_AUDIO = stopQuranAudio;

  function playAdhanAudio(prayerKey, timeStr, isAutoTrigger) {
    if (window.NKS_INTERACTIVE_GUIDES && typeof window.NKS_INTERACTIVE_GUIDES.stopAudio === "function") {
      try { window.NKS_INTERACTIVE_GUIDES.stopAudio(); } catch {}
    }
    stopQuranAudio();
    hidePostAdhanDua();

    const aud = getAdhanAudioEl();
    const myTok = ++_adhanPlayToken;
    const effKey = prayerKey || "test";
    const trackKey = getAdhanTrackKey(effKey);
    const directSrc = getAdhanAudioSrc(trackKey);
    _adhanCurrentPrayerKey = effKey;
    _adhanCurrentTimeStr = timeStr || "";
    _adhanBlockedPrompt = false;

    const startPlayback = (srcUrl) => {
      if (myTok !== _adhanPlayToken) return;
      try {
        aud.muted = false;
        applyAdhanVolumeToEl(aud);
        aud.preload = "auto";
        if (aud.src !== srcUrl) {
          aud.src = srcUrl;
          aud.load();
        } else {
          try { aud.currentTime = 0; } catch {}
        }
        const pr = aud.play();
        _adhanPlaying = true;
        updateAdhanProgressUI(false);
        renderAdhanControlsUI();
        if (pr && typeof pr.then === "function") {
          pr.then(() => {
            if (myTok !== _adhanPlayToken) return;
            _adhanUnlocked = true;
            _adhanPlaying = true;
            _adhanBlockedPrompt = false;
            updateAdhanProgressUI(false);
            renderAdhanControlsUI();
          }).catch(() => {
            if (myTok !== _adhanPlayToken) return;
            _adhanPlaying = false;
            _adhanBlockedPrompt = true;
            updateAdhanProgressUI(true);
            renderAdhanControlsUI();
            if (isAutoTrigger && typeof window.NKS_TOAST === "function") {
              const ui = getAdhanUi();
              const isPreview = (effKey === "test" || effKey === "test_fajr");
              const pName = !isPreview ? U.tMain(effKey) : "";
              const title = pName ? ui.nowTitle.replace("{p}", pName).replace("{t}", timeStr || "") : (effKey === "test_fajr" ? (ui.testFajrTitle || ui.testTitle) : ui.testTitle);
              window.NKS_TOAST(`${title} — ${ui.blockedNote}`, "info", 7000);
            }
          });
        }
      } catch {
        _adhanPlaying = false;
        _adhanBlockedPrompt = true;
        updateAdhanProgressUI(true);
        renderAdhanControlsUI();
      }
    };

    if (_adhanBlobUrls[trackKey]) {
      startPlayback(_adhanBlobUrls[trackKey]);
    } else if (isAutoTrigger) {
      ensureAdhanBlobUrl(trackKey).then(bUrl => {
        startPlayback(bUrl || directSrc);
      });
    } else {
      ensureAdhanBlobUrl(trackKey);
      startPlayback(directSrc);
    }
  }

  function fireAdhanBrowserNotification(prayerKey, timeStr) {
    try {
      if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
      const ui = getAdhanUi();
      const pName = U.tMain(prayerKey);
      const n = new Notification(ui.notifTitle.replace("{p}", pName), {
        body: ui.notifBody.replace("{p}", pName).replace("{t}", timeStr || ""),
        icon: "images/logo-main.png?v=12.84",
        tag: `nks-adhan-${prayerKey}`
      });
      n.onclick = () => { try { window.focus(); } catch {} };
    } catch {}
  }

  function firePrePrayer10MinAlert(prayerKey, timeStr) {
    const ui = getAdhanUi();
    const pName = U.tMain(prayerKey);
    if (typeof window.NKS_TOAST === "function") {
      const msg = (ui.pre10Toast || "⏰ 10 min — {p} ({t})").replace("{p}", pName).replace("{t}", timeStr || "");
      window.NKS_TOAST(msg, "info", 7000);
    }
    try {
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        const n = new Notification((ui.pre10NotifTitle || "⏰ {p}").replace("{p}", pName), {
          body: (ui.pre10NotifBody || "{p} ({t})").replace("{p}", pName).replace("{t}", timeStr || ""),
          icon: "images/logo-main.png?v=12.84",
          tag: `nks-pre10-${prayerKey}`
        });
        n.onclick = () => { try { window.focus(); } catch {} };
      }
    } catch {}
  }

  function renderAdhanControlsUI() {
    const ui = getAdhanUi();
    const toggleBtn = document.getElementById("btn-toggle-adhan");
    const toggleLbl = document.getElementById("lbl-adhan-toggle");
    const testBtn = document.getElementById("btn-test-adhan");
    const testLbl = document.getElementById("lbl-adhan-test");
    const fajrTestBtn = document.getElementById("btn-test-adhan-fajr");
    const fajrTestLbl = document.getElementById("lbl-adhan-test-fajr");
    const duaOpenBtn = document.getElementById("btn-adhan-dua-open");
    const prefsBtn = document.getElementById("btn-adhan-prefs");
    const prefsPanel = document.getElementById("prayer-adhan-prefs");
    const prefsHead = document.getElementById("lbl-adhan-prefs-head");
    const pre10Chk = document.getElementById("chk-adhan-pre10");
    const pre10Lbl = document.getElementById("lbl-adhan-pre10");
    const playingBox = document.getElementById("prayer-adhan-playing");
    const nowLbl = document.getElementById("lbl-adhan-now");
    const playNowBtn = document.getElementById("btn-adhan-play-now");
    const stopBtn = document.getElementById("btn-adhan-stop");
    const volSlider = document.getElementById("adhan-vol-slider");
    const volPctLbl = document.getElementById("lbl-adhan-vol-pct");
    const duaBox = document.getElementById("prayer-adhan-dua");
    const duaHead = document.getElementById("lbl-adhan-dua-head");
    const duaTr = document.getElementById("lbl-adhan-dua-tr");
    const duaRef = document.getElementById("lbl-adhan-dua-ref");
    const duaCopyBtn = document.getElementById("btn-adhan-dua-copy");

    const showDedicatedFajr = isDedicatedFajrAdhanEnabled();
    const showDuaFeature = isPostAdhanDuaEnabled();
    const isFajrPlayingNow = _adhanPlaying && showDedicatedFajr && getAdhanTrackKey(_adhanCurrentPrayerKey) === "fajr";
    const isRegPlayingNow = _adhanPlaying && !isFajrPlayingNow;

    if (toggleBtn) {
      toggleBtn.classList.toggle("is-on", adhanEnabled);
      toggleBtn.setAttribute("aria-pressed", adhanEnabled ? "true" : "false");
    }
    if (toggleLbl) toggleLbl.textContent = stripLeadingEmoji(adhanEnabled ? ui.onLbl : ui.offLbl);
    if (testBtn) testBtn.classList.toggle("is-playing", isRegPlayingNow);
    if (testLbl) testLbl.textContent = isRegPlayingNow ? ui.stopBtn : stripLeadingEmoji(ui.testBtn);
    if (fajrTestBtn) {
      fajrTestBtn.style.display = showDedicatedFajr ? "" : "none";
      fajrTestBtn.classList.toggle("is-playing", isFajrPlayingNow);
      if (ui.testFajrTip) fajrTestBtn.setAttribute("title", ui.testFajrTip);
    }
    if (fajrTestLbl) fajrTestLbl.textContent = isFajrPlayingNow ? ui.stopBtn : stripLeadingEmoji(ui.testFajrBtn || "Fajr");
    if (duaOpenBtn) {
      duaOpenBtn.style.display = showDuaFeature ? "" : "none";
      duaOpenBtn.classList.toggle("is-active", _postAdhanDuaVisible && showDuaFeature);
      if (ui.duaOpenTip) { duaOpenBtn.setAttribute("title", ui.duaOpenTip); duaOpenBtn.setAttribute("aria-label", ui.duaOpenTip); }
    }
    if (prefsBtn) {
      prefsBtn.classList.toggle("is-active", _adhanPrefsOpen);
      prefsBtn.setAttribute("aria-expanded", _adhanPrefsOpen ? "true" : "false");
      if (ui.prefsTip) { prefsBtn.setAttribute("title", ui.prefsTip); prefsBtn.setAttribute("aria-label", ui.prefsTip); }
    }
    if (prefsPanel) {
      prefsPanel.style.display = _adhanPrefsOpen ? "flex" : "none";
      prefsPanel.classList.toggle("nks-init-hidden", !_adhanPrefsOpen);
    }
    if (prefsHead && ui.prefsHead) prefsHead.textContent = ui.prefsHead;
    document.querySelectorAll("#adhan-prefs-chips [data-adhan-pr]").forEach((btn) => {
      const pk = btn.dataset.adhanPr;
      const on = _adhanPrayerMap[pk] !== false;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      const sp = btn.querySelector("[data-adhan-pr-lbl]");
      if (sp && pk) sp.textContent = U.tMain(pk);
    });
    if (pre10Chk) pre10Chk.checked = _adhanPre10Enabled;
    if (pre10Lbl && ui.pre10Lbl) pre10Lbl.textContent = ui.pre10Lbl;
    if (stopBtn) stopBtn.textContent = ui.stopBtn;
    if (playNowBtn) {
      playNowBtn.textContent = ui.playNowBtn;
      playNowBtn.style.display = _adhanBlockedPrompt ? "inline-flex" : "none";
    }
    if (volSlider) {
      volSlider.value = String(_adhanVolPct);
      if (ui.volLbl) volSlider.setAttribute("aria-label", ui.volLbl);
    }
    if (volPctLbl) volPctLbl.textContent = `${_adhanVolPct}%`;

    if (playingBox) {
      const showBanner = _adhanPlaying || _adhanBlockedPrompt;
      playingBox.style.display = showBanner ? "flex" : "none";
      playingBox.classList.toggle("is-blocked", _adhanBlockedPrompt);
      if (showBanner && nowLbl) {
        if (_adhanCurrentPrayerKey === "test_fajr" && showDedicatedFajr) {
          nowLbl.textContent = ui.testFajrTitle || ui.testTitle;
        } else if (_adhanCurrentPrayerKey && _adhanCurrentPrayerKey !== "test" && _adhanCurrentPrayerKey !== "test_fajr") {
          const pName = U.tMain(_adhanCurrentPrayerKey);
          nowLbl.textContent = ui.nowTitle.replace("{p}", pName).replace("{t}", _adhanCurrentTimeStr || "");
        } else {
          nowLbl.textContent = ui.testTitle;
        }
      }
    }

    if (duaBox) {
      const showDua = _postAdhanDuaVisible && showDuaFeature;
      duaBox.style.display = showDua ? "block" : "none";
      duaBox.classList.toggle("nks-init-hidden", !showDua);
      if (duaHead) duaHead.textContent = ui.duaHead || "🤲 Dua etter Adhan";
      if (duaTr) duaTr.textContent = ui.duaTr || "";
      if (duaRef) duaRef.textContent = ui.duaRef || "Sahih al-Bukhari (614)";
      if (duaCopyBtn) duaCopyBtn.textContent = ui.duaCopy || "📋";
    }
  }

  function checkAndTriggerAdhan(todayIso, nowSecs, prayers, prVis) {
    const vis = (S.get().visibility) || {};
    if (vis.prayerCard === false || vis.prayerAdhan === false) return;

    // 1. Optional 10-minute pre-prayer notification (respects per-prayer toggles, works even if audio Adhan is muted)
    if (_adhanPre10Enabled) {
      let lastPre = _adhanPre10LastMem;
      if (!lastPre) {
        try { lastPre = localStorage.getItem(ADHAN_PRE10_LAST_KEY) || ""; } catch {}
      }
      for (const pr of prayers) {
        if (prVis && prVis[pr.key] === false) continue;
        if (_adhanPrayerMap[pr.key] === false) continue;
        const untilSecs = timeToSecs(pr.time) - nowSecs;
        if (untilSecs > 540 && untilSecs <= 600) {
          const preStamp = `${todayIso}::${pr.key}`;
          if (lastPre !== preStamp) {
            _adhanPre10LastMem = preStamp;
            try { localStorage.setItem(ADHAN_PRE10_LAST_KEY, preStamp); } catch {}
            firePrePrayer10MinAlert(pr.key, pr.time);
          }
          break;
        }
      }
    }

    if (!adhanEnabled) return;

    let lastStored = _adhanLastPlayedMem;
    if (!lastStored) {
      try { lastStored = localStorage.getItem(ADHAN_LAST_KEY) || ""; } catch {}
    }

    for (const pr of prayers) {
      if (prVis && prVis[pr.key] === false) continue;
      if (_adhanPrayerMap[pr.key] === false) continue;
      const prSecs = timeToSecs(pr.time);
      const untilSecs = prSecs - nowSecs;
      // Smart pre-buffer for dedicated Fajr Adhan 5 minutes before Fajr so it plays seamlessly without wasting daytime data
      if (pr.key === "fajr" && isDedicatedFajrAdhanEnabled() && untilSecs > 0 && untilSecs <= 300 && !_adhanBlobUrls.fajr && !_adhanBlobPromises.fajr) {
        ensureAdhanBlobUrl("fajr");
      }
      const elapsed = nowSecs - prSecs;
      // 60-second trigger window resilient to background-tab timer throttling, strictly once per prayer per day
      if (elapsed >= 0 && elapsed <= 59) {
        const stamp = `${todayIso}::${pr.key}`;
        if (lastStored === stamp) return;
        _adhanLastPlayedMem = stamp;
        try { localStorage.setItem(ADHAN_LAST_KEY, stamp); } catch {}
        fireAdhanBrowserNotification(pr.key, pr.time);
        playAdhanAudio(pr.key, pr.time, true);
        return;
      }
    }
  }

  function bindAdhanControls() {
    const toggleBtn = document.getElementById("btn-toggle-adhan");
    const testBtn = document.getElementById("btn-test-adhan");
    const fajrTestBtn = document.getElementById("btn-test-adhan-fajr");
    const duaOpenBtn = document.getElementById("btn-adhan-dua-open");
    const prefsBtn = document.getElementById("btn-adhan-prefs");
    const pre10Chk = document.getElementById("chk-adhan-pre10");
    const stopBtn = document.getElementById("btn-adhan-stop");
    const playNowBtn = document.getElementById("btn-adhan-play-now");
    const volSlider = document.getElementById("adhan-vol-slider");
    const duaBox = document.getElementById("prayer-adhan-dua");
    const duaCloseBtn = document.getElementById("btn-adhan-dua-close");
    const duaCopyBtn = document.getElementById("btn-adhan-dua-copy");

    const onFirstGesture = () => {
      unlockAdhanAudioOnce();
      document.removeEventListener("pointerdown", onFirstGesture);
      document.removeEventListener("keydown", onFirstGesture);
    };
    document.addEventListener("pointerdown", onFirstGesture, { passive: true });
    document.addEventListener("keydown", onFirstGesture, { passive: true });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        adhanEnabled = !adhanEnabled;
        try { localStorage.setItem(ADHAN_PREF_KEY, adhanEnabled ? "1" : "0"); } catch {}
        if (adhanEnabled) {
          _adhanUnlocked = false;
          unlockAdhanAudioOnce();
          if (typeof Notification !== "undefined" && Notification.permission === "default") {
            try { Notification.requestPermission().catch(() => {}); } catch {}
          }
        } else {
          stopAdhanAudio();
        }
        renderAdhanControlsUI();
        if (typeof window.NKS_TOAST === "function") {
          const ui = getAdhanUi();
          window.NKS_TOAST(adhanEnabled ? ui.enabledToast : ui.disabledToast, "info", 3800);
        }
      });
    }

    if (testBtn) {
      testBtn.addEventListener("click", () => {
        if (_adhanPlaying && (!isDedicatedFajrAdhanEnabled() || getAdhanTrackKey(_adhanCurrentPrayerKey) !== "fajr")) {
          stopAdhanAudio();
        } else {
          playAdhanAudio("test", "", false);
        }
      });
    }

    if (fajrTestBtn) {
      fajrTestBtn.addEventListener("click", () => {
        if (_adhanPlaying && getAdhanTrackKey(_adhanCurrentPrayerKey) === "fajr") {
          stopAdhanAudio();
        } else {
          playAdhanAudio("test_fajr", "", false);
        }
      });
    }

    if (duaOpenBtn) {
      duaOpenBtn.addEventListener("click", () => {
        if (_postAdhanDuaVisible) hidePostAdhanDua();
        else showPostAdhanDua(30000);
      });
    }

    if (prefsBtn) {
      prefsBtn.addEventListener("click", () => {
        _adhanPrefsOpen = !_adhanPrefsOpen;
        renderAdhanControlsUI();
      });
    }

    document.querySelectorAll("#adhan-prefs-chips [data-adhan-pr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pk = btn.dataset.adhanPr;
        if (!pk) return;
        _adhanPrayerMap[pk] = _adhanPrayerMap[pk] === false;
        try { localStorage.setItem(ADHAN_PRAYERS_KEY, JSON.stringify(_adhanPrayerMap)); } catch {}
        renderAdhanControlsUI();
      });
    });

    if (pre10Chk) {
      pre10Chk.addEventListener("change", () => {
        _adhanPre10Enabled = Boolean(pre10Chk.checked);
        try { localStorage.setItem(ADHAN_PRE10_KEY, _adhanPre10Enabled ? "1" : "0"); } catch {}
        if (_adhanPre10Enabled && typeof Notification !== "undefined" && Notification.permission === "default") {
          try { Notification.requestPermission().catch(() => {}); } catch {}
        }
        renderAdhanControlsUI();
      });
    }

    if (volSlider) {
      const onVolChange = () => {
        const v = parseInt(volSlider.value, 10);
        _adhanVolPct = (Number.isFinite(v) && v >= 10 && v <= 100) ? v : 90;
        try { localStorage.setItem(ADHAN_VOL_KEY, String(_adhanVolPct)); } catch {}
        applyAdhanVolumeToEl(_adhanAudioEl);
        const pctEl = document.getElementById("lbl-adhan-vol-pct");
        if (pctEl) pctEl.textContent = `${_adhanVolPct}%`;
      };
      volSlider.addEventListener("input", onVolChange);
      volSlider.addEventListener("change", onVolChange);
    }

    if (duaBox) {
      duaBox.addEventListener("mouseenter", () => { _postAdhanDuaPaused = true; if (_postAdhanDuaTimer) { clearTimeout(_postAdhanDuaTimer); _postAdhanDuaTimer = null; } });
      duaBox.addEventListener("mouseleave", () => { _postAdhanDuaPaused = false; schedulePostAdhanDuaHide(8000); });
      duaBox.addEventListener("focusin", () => { _postAdhanDuaPaused = true; if (_postAdhanDuaTimer) { clearTimeout(_postAdhanDuaTimer); _postAdhanDuaTimer = null; } });
      duaBox.addEventListener("focusout", () => { _postAdhanDuaPaused = false; schedulePostAdhanDuaHide(8000); });
    }

    if (duaCloseBtn) {
      duaCloseBtn.addEventListener("click", () => hidePostAdhanDua());
    }

    if (duaCopyBtn) {
      duaCopyBtn.addEventListener("click", () => {
        const ui = getAdhanUi();
        const copyTxt = [POST_ADHAN_DUA_AR, ui.duaTr || "", ui.duaRef || ""].filter(Boolean).join("\n");
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(copyTxt).catch(() => {});
        }
        if (typeof window.NKS_TOAST === "function") {
          window.NKS_TOAST(ui.duaCopied || "✅", "success", 2800);
        }
      });
    }

    if (stopBtn) {
      stopBtn.addEventListener("click", () => stopAdhanAudio());
    }

    if (playNowBtn) {
      playNowBtn.addEventListener("click", () => {
        playAdhanAudio(_adhanCurrentPrayerKey || "test", _adhanCurrentTimeStr || "", false);
      });
    }

    renderAdhanControlsUI();
  }

  let _lastPrayerDomKey = "";

  let _cachedDayKey = "", _cachedDayTimes = null, _cachedTmrKey = "", _cachedTmrTimes = null;
  let _elClock = null, _elMspName = null, _elMspTime = null, _elMspCd = null, _elPrCd = null;
  let _lastMspNameTxt = "", _lastMspTimeTxt = "";
  function getMemoizedDayTimes(y, m, d) {
    const k = `${y}-${m}-${d}`;
    if (_cachedDayKey === k && _cachedDayTimes) return _cachedDayTimes;
    _cachedDayKey = k;
    _cachedDayTimes = window.TawkitEngine.computeDay(y, m, d);
    return _cachedDayTimes;
  }
  function getMemoizedTmrTimes(y, m, d) {
    const k = `${y}-${m}-${d}`;
    if (_cachedTmrKey === k && _cachedTmrTimes) return _cachedTmrTimes;
    _cachedTmrKey = k;
    _cachedTmrTimes = window.TawkitEngine.computeDay(y, m, d);
    return _cachedTmrTimes;
  }

  function renderClockAndPrayers(forceFull) {
    const p = getHarstadNowParts();
    if (!_elClock || !_elClock.isConnected) _elClock = document.getElementById("live-digital-clock");
    if (_elClock) {
      _elClock.textContent = `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}:${String(p.second).padStart(2, "0")}`;
    }

    const todayIso = `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
    renderPrayerHolidayBar(false, todayIso);

    if (!window.TawkitEngine) return;
    const todayTimes = getMemoizedDayTimes(p.year, p.month, p.day);
    const _baseOffsets = window.TawkitEngine.getIqamahOffsets();
    const _savedIq = (S.get().settings && S.get().settings.iqamahOffsets && typeof S.get().settings.iqamahOffsets === "object") ? S.get().settings.iqamahOffsets : {};
    const offsets = {
      fajr: Number.isFinite(Number(_savedIq.fajr)) ? Number(_savedIq.fajr) : _baseOffsets.fajr,
      dhuhr: Number.isFinite(Number(_savedIq.dhuhr)) ? Number(_savedIq.dhuhr) : _baseOffsets.dhuhr,
      asr: Number.isFinite(Number(_savedIq.asr)) ? Number(_savedIq.asr) : _baseOffsets.asr,
      maghrib: Number.isFinite(Number(_savedIq.maghrib)) ? Number(_savedIq.maghrib) : _baseOffsets.maghrib,
      isha: Number.isFinite(Number(_savedIq.isha)) ? Number(_savedIq.isha) : _baseOffsets.isha
    };

    const nowSecs = p.hour * 3600 + p.minute * 60 + p.second;
    const prayers = [
      { key: "fajr", time: todayTimes.fajr, iq: offsets.fajr },
      { key: "dhuhr", time: todayTimes.dhuhr, iq: offsets.dhuhr },
      { key: "asr", time: todayTimes.asr, iq: offsets.asr },
      { key: "maghrib", time: todayTimes.maghrib, iq: offsets.maghrib },
      { key: "isha", time: todayTimes.isha, iq: offsets.isha }
    ];

    let nextKey = "fajr";
    let nextDiff = null;
    for (const pr of prayers) {
      const diff = timeToSecs(pr.time) - nowSecs;
      if (diff > 0) {
        nextKey = pr.key;
        nextDiff = diff;
        break;
      }
    }
    if (nextDiff === null) {
      const tmr = new Date(p.now.getTime() + 86400000);
      const tmrTimes = getMemoizedTmrTimes(tmr.getFullYear(), tmr.getMonth() + 1, tmr.getDate());
      nextKey = "fajr";
      nextDiff = (86400 - nowSecs) + timeToSecs(tmrTimes.fajr);
      prayers[0].nextDisplayTime = tmrTimes.fajr;
    }

    const prVis = (S.get().visibility && S.get().visibility.prayers) || {};
    checkAndTriggerAdhan(todayIso, nowSecs, prayers, prVis);
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const srVal = liveWeather.sunrise || todayTimes.sunrise || "06:20";
    const ssVal = liveWeather.sunset || todayTimes.maghrib || "17:18";
    const isRamadanNow = isTodayInRamadanMonth(todayIso, p.now);
    const domKey = `${todayIso}::${nextKey}::${currentLang}::${getHijriOffsetDays()}::${jumuahTime}::${JSON.stringify(offsets)}::${srVal}::${ssVal}::${JSON.stringify(prVis)}::${isRamadanNow ? "ram" : "std"}`;

    // Fast path (every second): update ONLY changed textContent with cached DOM refs (0 layout thrash!)
    if (!_elPrCd || !_elPrCd.isConnected) _elPrCd = document.getElementById("prayer-next-countdown");
    updateRamadanLiveCountdown(todayIso, nowSecs, todayTimes, p.now);
    if (!_elMspName || !_elMspName.isConnected) _elMspName = document.getElementById("msp-next-name");
    if (!_elMspTime || !_elMspTime.isConnected) _elMspTime = document.getElementById("msp-next-time");
    if (!_elMspCd || !_elMspCd.isConnected) _elMspCd = document.getElementById("msp-next-cd");
    const nextPrObj = prayers.find(x => x.key === nextKey) || prayers[0];
    const cdFmtNow = formatCountdown(nextDiff);
    if (_elMspCd) _elMspCd.textContent = cdFmtNow;
    if (_elMspName) {
      const basePN = U.tMain(nextKey);
      const nextNm = (isRamadanNow && nextKey === "maghrib") ? `${basePN} (${RAMADAN_IFTAR_BADGE_9[currentLang] || "Iftar"})` : basePN;
      if (nextNm !== _lastMspNameTxt) { _elMspName.textContent = nextNm; _lastMspNameTxt = nextNm; }
    }
    if (_elMspTime && nextPrObj) {
      const nextTm = nextPrObj.nextDisplayTime || nextPrObj.time || "";
      if (nextTm !== _lastMspTimeTxt) { _elMspTime.textContent = nextTm; _lastMspTimeTxt = nextTm; }
    }
    if (!forceFull && _lastPrayerDomKey === domKey && _elPrCd) {
      _elPrCd.textContent = cdFmtNow;
      return;
    }
    _lastPrayerDomKey = domKey;

    const dateEl = document.getElementById("prayer-date-display");
    if (dateEl) {
      const gregStr = formatLocalizedDate(p.now, currentLang);
      const hijriStr = formatHijriDate(p.now, currentLang);
      const noteStr = HIJRI_MOON_NOTE[currentLang] || HIJRI_MOON_NOTE.nb;
      dateEl.innerHTML = `
        <div class="nks-p-023">
          <span class="nks-u-37">${U.escapeHtml(gregStr)}</span>
          <span class="prayer-hijri-line" dir="auto">🌙 ${U.escapeHtml(hijriStr)} <small class="nks-p-024">(${U.escapeHtml(noteStr)})</small></span>
        </div>`;
    }

    const srEl = document.getElementById("sun-sunrise");
    const ssEl = document.getElementById("sun-sunset");
    if (srEl) srEl.textContent = srVal;
    if (ssEl) ssEl.textContent = ssVal;

    const listEl = document.getElementById("prayer-times-list");
    if (!listEl) return;

    const isFridayHarstad = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay() === 5;
    const showIqamah = prVis.iqamah !== false;
    const jumuahRowHtml = (isFridayHarstad && prVis.jumuah !== false) ? `
      <div class="prayer-row">
        <div class="prayer-name-wrap">🕌 <span>${U.escapeHtml(U.tMain("jumuah"))}</span></div>
        <div class="prayer-time-wrap"><span class="prayer-time-val">${U.escapeHtml(jumuahTime)}</span></div>
      </div>` : "";
    const iftarLbl = RAMADAN_IFTAR_BADGE_9[currentLang] || RAMADAN_IFTAR_BADGE_9.nb;
    const visiblePrayers = prayers.filter(pr => prVis[pr.key] !== false);
    const rowsHtml = visiblePrayers.map(pr => {
      const isNext = pr.key === nextKey;
      const isIftarRow = isRamadanNow && pr.key === "maghrib";
      const iqTime = window.TawkitEngine.addMinutes(pr.time, pr.iq);
      const rowCls = ["prayer-row", isNext ? "next-prayer" : "", isIftarRow ? "is-ramadan-iftar" : ""].filter(Boolean).join(" ");
      return `
        <div class="${rowCls}">
          <div class="prayer-name-wrap">
            ${isNext ? "▶" : (isIftarRow ? "🌙" : "")}
            <span>${U.escapeHtml(U.tMain(pr.key))}</span>
            ${isIftarRow ? `<span class="ram-iftar-badge">${U.escapeHtml(iftarLbl)}</span>` : ""}
            ${isNext ? `<span class="next-badge">${U.escapeHtml(U.tMain("nextLabel"))}</span>` : ""}
          </div>
          <div class="prayer-time-wrap">
            ${isNext ? `<span class="prayer-countdown" id="prayer-next-countdown">${formatCountdown(nextDiff)}</span>` : (showIqamah ? `<span class="prayer-iqamah-note">+${pr.iq}m (${iqTime})</span>` : "")}
            <span class="prayer-time-val">${U.escapeHtml(pr.time)}</span>
          </div>
        </div>`;
    }).join("") + jumuahRowHtml;

    listEl.innerHTML = rowsHtml;
  }

  // =========================================================================
  // 5. LIVE WEATHER FOR HARSTAD (Yr.no Visual Illustrations + MET Norway API)
  // =========================================================================
  const WX_META_I18N = {
    nb: { wind: "Vind", feels: "Føles", windy: "Vindfullt" },
    en: { wind: "Wind", feels: "Feels", windy: "Windy" },
    ar: { wind: "رياح", feels: "المحسوسة", windy: "عاصف" },
    so: { wind: "Dabayl", feels: "Dareen", windy: "Dabaylo" },
    tr: { wind: "Rüzgâr", feels: "Hissedilen", windy: "Rüzgârlı" },
    ku: { wind: "Ba", feels: "Hestkirî", windy: "Bi ba" },
    ur: { wind: "ہوا", feels: "محسوس", windy: "تیز ہوا" },
    fa: { wind: "باد", feels: "احساس‌شده", windy: "بادخیز" },
    ps: { wind: "باد", feels: "محسوس", windy: "باد لرونکی" }
  };

  function mapWeatherSymbol(code, isMetSymbol, isDayFlag) {
    const night = isDayFlag === 0;
    if (isMetSymbol) {
      const s = String(code || "").toLowerCase();
      const metNight = s.includes("night") || s.includes("polartwilight") || night;
      if (s.includes("thunder")) return { kind: "thunder", night: metNight, key: "wxThunder" };
      if (s.includes("sleet")) return { kind: "sleet", night: metNight, key: "wxSleet" };
      if (s.includes("snow")) return { kind: "snow", night: metNight, key: "wxSnow" };
      if (s.includes("rain") || s.includes("drizzle")) return { kind: "rain", night: metNight, key: "wxRain" };
      if (s.includes("fog")) return { kind: "fog", night: metNight, key: "wxFog" };
      if (s.includes("partlycloudy") || s.includes("fair")) return { kind: "partly", night: metNight, key: "wxPartly" };
      if (s.includes("cloudy")) return { kind: "cloudy", night: metNight, key: "wxCloudy" };
      return { kind: "clear", night: metNight, key: "wxClear" };
    }
    const c = Number(code);
    if (c === 0) return { kind: "clear", night, key: "wxClear" };
    if (c === 1 || c === 2) return { kind: "partly", night, key: "wxPartly" };
    if (c === 3) return { kind: "cloudy", night, key: "wxCloudy" };
    if (c === 45 || c === 48) return { kind: "fog", night, key: "wxFog" };
    if ((c >= 51 && c <= 65) || (c >= 80 && c <= 82)) return { kind: "rain", night, key: "wxRain" };
    if (c === 66 || c === 67) return { kind: "sleet", night, key: "wxSleet" };
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return { kind: "snow", night, key: "wxSnow" };
    if (c >= 95) return { kind: "thunder", night, key: "wxThunder" };
    return { kind: "partly", night, key: "wxPartly" };
  }


  function renderWeatherUI() {
    const tempEl = document.getElementById("weather-temp");
    const statusEl = document.getElementById("weather-status-display");
    if (tempEl) {
      tempEl.textContent = liveWeather.temp !== null ? `${Math.round(liveWeather.temp)}°C` : "—°C";
    }
    if (statusEl) {
      const info = mapWeatherSymbol(liveWeather.code, liveWeather.isMet, liveWeather.isDay);
      const wxMeta = WX_META_I18N[currentLang] || WX_META_I18N.nb;
      const windVal = Number.isFinite(liveWeather.windSpeed) ? Math.round(liveWeather.windSpeed) : null;
      const isWindy = windVal !== null && windVal >= 8;
      const wx3dFile = (info.kind === "thunder")
        ? "icon-wx-thunder-3d.webp"
        : ((info.kind === "snow" || info.kind === "sleet")
          ? "icon-wx-snow-3d.webp"
          : (info.kind === "rain"
            ? "icon-wx-rain-3d.webp"
            : (info.kind === "fog"
              ? "icon-wx-fog-wind-3d.webp"
              : (info.kind === "cloudy"
                ? "icon-wx-cloudy-3d.webp"
                : (info.night
                  ? "icon-wx-night-aurora-3d.webp"
                  : (info.kind === "clear" ? "icon-wx-sun-3d.webp" : "icon-wx-partly-3d.webp"))))));
      const svgHtml = `<img src="images/${wx3dFile}?v=12.84" class="yr-wx-3d-img" alt="" width="36" height="36" loading="eager" decoding="async" />`;
      const descText = U.tMain(info.key) + (isWindy ? ` • ${wxMeta.windy}` : "");

      const pills = [];
      if (windVal !== null) {
        pills.push(`<span class="wx-metric-chip" title="${U.escapeHtml(wxMeta.wind)}"><svg class="wx-chip-svg" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M2 7h10a2 2 0 1 0-2-2M2 11h13a2 2 0 1 1-2 2M2 15h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg> <span dir="ltr">${windVal} m/s</span></span>`);
      }
      if (Number.isFinite(liveWeather.apparentTemp) && Number.isFinite(liveWeather.temp) && Math.abs(Math.round(liveWeather.apparentTemp) - Math.round(liveWeather.temp)) >= 2) {
        pills.push(`<span class="wx-metric-chip">${U.escapeHtml(wxMeta.feels)} <span dir="ltr">${Math.round(liveWeather.apparentTemp)}°C</span></span>`);
      }
      if (Number.isFinite(liveWeather.precip) && liveWeather.precip >= 0.1) {
        pills.push(`<span class="wx-metric-chip"><svg class="wx-chip-svg is-drop" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M10 2.5C10 2.5 4.5 8.8 4.5 12.6a5.5 5.5 0 0 0 11 0C15.5 8.8 10 2.5 10 2.5z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/></svg> <span dir="ltr">${liveWeather.precip.toFixed(1)} mm</span></span>`);
      }

      statusEl.innerHTML = `
        <span class="yr-wx-main">
          ${svgHtml}
          <span class="yr-wx-text-wrap">
            <span id="weather-desc-text" class="yr-wx-desc">${U.escapeHtml(descText)}</span>
            ${pills.length ? `<span class="yr-wx-metrics">${pills.join("")}</span>` : ""}
          </span>
        </span>`;
    }
  }

  const NKS_WX_CACHE_KEY = "nks_harstad_wx_swr_v1";
  function hydrateWeatherFromCache() {
    try {
      const raw = localStorage.getItem(NKS_WX_CACHE_KEY);
      if (!raw) return false;
      const c = JSON.parse(raw);
      if (!c || typeof c.temp !== "number" || !c.updatedAt) return false;
      if ((Date.now() - c.updatedAt) > 6 * 3600 * 1000) return false;
      Object.assign(liveWeather, c, { loaded: true });
      renderWeatherUI();
      return (Date.now() - c.updatedAt) < 30 * 60 * 1000;
    } catch { return false; }
  }
  function saveWeatherToCache() {
    try {
      if (liveWeather && liveWeather.loaded && typeof liveWeather.temp === "number") {
        localStorage.setItem(NKS_WX_CACHE_KEY, JSON.stringify({
          temp: liveWeather.temp, apparentTemp: liveWeather.apparentTemp, windSpeed: liveWeather.windSpeed,
          precip: liveWeather.precip, isDay: liveWeather.isDay, code: liveWeather.code,
          isMet: liveWeather.isMet, sunrise: liveWeather.sunrise, sunset: liveWeather.sunset,
          updatedAt: liveWeather.updatedAt || Date.now()
        }));
      }
    } catch {}
  }

  async function fetchLiveWeather() {
    hydrateWeatherFromCache();
    // Primary: Open-Meteo using MET Norway Nordic model (identical backend model to Yr.no, CORS-friendly)
    try {
      const omUrl = "https://api.open-meteo.com/v1/forecast?latitude=68.7983&longitude=16.5416&current=temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day&daily=sunrise,sunset&wind_speed_unit=ms&timezone=Europe%2FOslo&models=metno_seamless";
      const r = await fetchRawWithTimeout(omUrl, { referrerPolicy: "no-referrer" }, 7000);
      if (r.ok) {
        const d = await r.json();
        if (d && d.current) {
          const validNum = (v, lo, hi) => (typeof v === "number" && Number.isFinite(v) && v >= lo && v <= hi) ? v : null;
          liveWeather.temp = validNum(d.current.temperature_2m, -45, 45);
          liveWeather.apparentTemp = validNum(d.current.apparent_temperature, -60, 50);
          liveWeather.windSpeed = validNum(d.current.wind_speed_10m, 0, 60);
          liveWeather.precip = validNum(d.current.precipitation, 0, 200);
          liveWeather.updatedAt = Date.now();
          liveWeather.isDay = typeof d.current.is_day === "number" ? d.current.is_day : 1;
          liveWeather.code = d.current.weather_code;
          liveWeather.isMet = false;
          liveWeather.loaded = true;
          saveWeatherToCache();
          if (d.daily && d.daily.sunrise && d.daily.sunrise[0] && d.daily.sunrise[0].includes("T")) {
            const sr = d.daily.sunrise[0].split("T")[1].slice(0, 5);
            const ss = d.daily.sunset[0].split("T")[1].slice(0, 5);
            if (sr && ss && sr !== ss) {
              liveWeather.sunrise = sr;
              liveWeather.sunset = ss;
            }
          }
          renderWeatherUI();
          renderClockAndPrayers();
          return;
        }
      }
    } catch {}

    // Secondary: Direct MET Norway Locationforecast API (Yr.no backend)
    try {
      const metUrl = "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=68.7983&lon=16.5416";
      const r2 = await fetchRawWithTimeout(metUrl, { referrerPolicy: "no-referrer" }, 7000);
      if (r2.ok) {
        const j = await r2.json();
        const ts = j.properties.timeseries[0];
        const det = (ts && ts.data && ts.data.instant && ts.data.instant.details) || {};
        const n1 = (ts && ts.data && ts.data.next_1_hours) || {};
        const validNum2 = (v, lo, hi) => (typeof v === "number" && Number.isFinite(v) && v >= lo && v <= hi) ? v : null;
        liveWeather.temp = validNum2(det.air_temperature, -45, 45);
        liveWeather.windSpeed = validNum2(det.wind_speed, 0, 60);
        liveWeather.precip = n1.details ? validNum2(n1.details.precipitation_amount, 0, 200) : null;
        liveWeather.updatedAt = Date.now();
        liveWeather.code = (n1.summary && n1.summary.symbol_code) || "partlycloudy_day";
        liveWeather.isDay = String(liveWeather.code).includes("night") ? 0 : 1;
        liveWeather.isMet = true;
        liveWeather.loaded = true;
        renderWeatherUI();
      }
    } catch {
      renderWeatherUI();
    }
  }

  // =========================================================================
  // 6. LIVE NOK EXCHANGE RATES (Primary: Norges Bank API + Fallbacks + Cache)
  // =========================================================================
  function fetchRawWithTimeout(url, opts, timeoutMs) {
    if (typeof AbortController === "undefined") return fetch(url, opts);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs || 7000);
    return fetch(url, Object.assign({}, opts || {}, { signal: ctrl.signal })).finally(() => clearTimeout(timer));
  }

  async function fetchJsonWithTimeout(url, timeoutMs) {
    const ms = timeoutMs || 7000;
    const isExtUrl = /^https?:\/\//i.test(String(url || ""));
    const fOpts = isExtUrl ? { referrerPolicy: "no-referrer" } : {};
    if (typeof AbortController === "undefined") {
      const r = await fetch(url, fOpts);
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const r = await fetch(url, { ...fOpts, signal: ctrl.signal });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function loadCachedExchangeRates() {
    try {
      const raw = localStorage.getItem(FX_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.usd && parsed.eur) return parsed;
    } catch {}
    return null;
  }

  function saveCachedExchangeRates(fx) {
    try {
      localStorage.setItem(FX_CACHE_KEY, JSON.stringify({
        usd: fx.usd,
        eur: fx.eur,
        date: fx.date || "",
        source: fx.source || "",
        updatedAt: fx.updatedAt || Date.now()
      }));
    } catch {}
  }

  function parseNorgesBankSdmxJson(json) {
    const root = (json && json.data) || json;
    if (!root || !root.dataSets || !root.dataSets[0] || !root.structure) return null;
    const seriesMap = root.dataSets[0].series || {};
    const dims = root.structure.dimensions || {};
    const seriesDims = Array.isArray(dims.series) ? dims.series : [];
    const obsDims = Array.isArray(dims.observation) ? dims.observation : [];
    const baseIdx = seriesDims.findIndex(d => d && d.id === "BASE_CUR");
    if (baseIdx < 0) return null;
    const baseVals = seriesDims[baseIdx].values || [];

    const seriesAttrs = (root.structure.attributes && Array.isArray(root.structure.attributes.series))
      ? root.structure.attributes.series
      : [];
    const unitMultIdx = seriesAttrs.findIndex(a => a && a.id === "UNIT_MULT");
    const unitMultVals = unitMultIdx >= 0 ? (seriesAttrs[unitMultIdx].values || []) : [];

    const timeDim = obsDims.find(d => d && d.id === "TIME_PERIOD") || obsDims[0];
    const timeVals = (timeDim && Array.isArray(timeDim.values)) ? timeDim.values : [];

    const out = { usd: null, eur: null, date: "" };
    Object.keys(seriesMap).forEach(seriesKey => {
      const keyParts = seriesKey.split(":");
      const curObj = baseVals[Number(keyParts[baseIdx])];
      const curCode = curObj && curObj.id;
      if (curCode !== "USD" && curCode !== "EUR") return;

      const sObj = seriesMap[seriesKey] || {};
      const obs = sObj.observations || {};
      const obsKeys = Object.keys(obs);
      if (!obsKeys.length) return;
      const lastObsKey = obsKeys[obsKeys.length - 1];
      const rawVal = Array.isArray(obs[lastObsKey]) ? Number(obs[lastObsKey][0]) : Number(obs[lastObsKey]);
      if (!Number.isFinite(rawVal) || rawVal <= 0) return;

      let divisor = 1;
      if (unitMultIdx >= 0 && Array.isArray(sObj.attributes)) {
        const multValIdx = sObj.attributes[unitMultIdx];
        const multObj = unitMultVals[Number(multValIdx)];
        const exp = multObj && Number(multObj.id);
        if (Number.isFinite(exp) && exp > 0) divisor = Math.pow(10, exp);
      }
      const perOneUnit = rawVal / divisor;
      if (curCode === "USD") out.usd = perOneUnit.toFixed(2);
      if (curCode === "EUR") out.eur = perOneUnit.toFixed(2);

      const tObj = timeVals[Number(lastObsKey)];
      if (tObj && tObj.id && (!out.date || tObj.id > out.date)) out.date = tObj.id;
    });

    return (out.usd && out.eur) ? out : null;
  }

  function renderExchangeRatesUI() {
    const usdEl = document.getElementById("fx-usd");
    const eurEl = document.getElementById("fx-eur");
    const pillEl = document.getElementById("currency-rates-pill");
    const srcEl = document.getElementById("fx-source-text");
    if (usdEl) usdEl.textContent = liveFx.usd ? `${liveFx.usd}` : "10.85";
    if (eurEl) eurEl.textContent = liveFx.eur ? `${liveFx.eur}` : "11.65";

    const srcPrefixMap = {
      nb: "Kilde:",
      en: "Source:",
      ar: "المصدر:",
      ur: "ماخذ:",
      fa: "منبع:",
      ps: "سرچینه:",
      so: "Isha:",
      tr: "Kaynak:",
      ku: "Çavkanî:"
    };
    const rawSrc = liveFx.source || "Norges Bank";
    const prefix = srcPrefixMap[currentLang] || srcPrefixMap.nb;
    if (srcEl) {
      srcEl.textContent = `${prefix} ${rawSrc}`;
    }
    if (pillEl) {
      const nbTipMap = {
        nb: "Norges Bank — Veiledende kurser for generell visning",
        en: "Norges Bank — Indicative rates for general reference",
        ar: "البنك المركزي النرويجي (Norges Bank) — أسعار إرشادية للعرض العام",
        so: "Norges Bank — Qiimaha sarifka guud (tilmaamid)",
        tr: "Norges Bank — Genel bilgilendirme amaçlı gösterge kurlar",
        ku: "Norges Bank — Nirxên giştî yên rênîşander",
        ur: "ناروے کا مرکزی بینک (Norges Bank) — عمومی رہنمائی کے نرخ",
        fa: "بانک مرکزی ناروی (Norges Bank) — نرخ‌های راهنما برای نمایش عمومی",
        ps: "د ناروې مرکزي بانک (Norges Bank) — د عمومي معلوماتو لپاره لارښود نرخونه"
      };
      const tooltipSrc = (rawSrc === "Norges Bank" && nbTipMap[currentLang]) ? nbTipMap[currentLang] : rawSrc;
      pillEl.title = liveFx.date ? `${tooltipSrc} (${liveFx.date})` : tooltipSrc;
    }
  }

  function ensureExtrasModule() {
    return ensureAppModule("extras", "js/mod-extras.js?v=12.84", () => !!window.__NKS_MOD_EXTRAS);
  }
  function renderCurrencyModal() {
    if (window.__NKS_MOD_EXTRAS) return window.__NKS_MOD_EXTRAS.renderCurrency();
    const body = document.getElementById("currency-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml();
    ensureExtrasModule().then((ok) => {
      const m = document.getElementById("modal-currency");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_EXTRAS.renderCurrency();
    });
  }

  async function fetchExchangeRates() {
    // 1. Show last cached real rate immediately so there is no flash or stale hardcoded fallback
    const cached = loadCachedExchangeRates();
    if (cached && !liveFx.usd) {
      liveFx = { ...liveFx, ...cached };
      renderExchangeRatesUI();
    }

    let fetched = null;

    // 2. Primary isolated source: local `data/fx-rates.json` updated automatically via GitHub Actions Secrets
    try {
      const localFx = await fetchJsonWithTimeout("data/fx-rates.json?t=" + Math.floor(Date.now() / 600000), 4500);
      const rObj = localFx && localFx.rates;
      const uVal = rObj && Number(rObj.USD);
      const eVal = rObj && Number(rObj.EUR);
      if (Number.isFinite(uVal) && uVal > 1 && uVal < 50 && Number.isFinite(eVal) && eVal > 1 && eVal < 50) {
        fetched = {
          usd: uVal.toFixed(2),
          eur: eVal.toFixed(2),
          date: String(localFx.date || "").slice(0, 10),
          source: String(localFx.source || "Norges Bank")
        };
        liveFx = { ...fetched, updatedAt: Date.now() };
        saveCachedExchangeRates(liveFx);
        renderExchangeRatesUI();
        // If isolated file was refreshed within last 24h, skip external browser requests cleanly
        const tsMs = Date.parse(localFx.updatedAt || "") || 0;
        if (tsMs && (Date.now() - tsMs) < 24 * 3600 * 1000) return;
      }
    } catch {}

    // 3. Secondary live fallback: Norges Bank Official SDMX-JSON API
    try {
      const nbJson = await fetchJsonWithTimeout(
        "https://data.norges-bank.no/api/data/EXR/B.USD+EUR.NOK.SP?format=sdmx-json&lastNObservations=1&locale=en",
        7000
      );
      const parsed = parseNorgesBankSdmxJson(nbJson);
      if (parsed) {
        fetched = { usd: parsed.usd, eur: parsed.eur, date: parsed.date, source: "Norges Bank" };
      }
    } catch {}

    // 3. Fallback 1: Frankfurter API (European Central Bank reference rates)
    if (!fetched) {
      try {
        const j = await fetchJsonWithTimeout("https://api.frankfurter.app/latest?from=NOK&to=USD,EUR", 6500);
        if (j && j.rates && Number.isFinite(1 / j.rates.USD) && Number.isFinite(1 / j.rates.EUR) && (1 / j.rates.USD) > 1 && (1 / j.rates.USD) < 50 && (1 / j.rates.EUR) > 1 && (1 / j.rates.EUR) < 50) {
          fetched = {
            usd: (1 / j.rates.USD).toFixed(2),
            eur: (1 / j.rates.EUR).toFixed(2),
            date: j.date || "",
            source: "Frankfurter (ECB)"
          };
        }
      } catch {}
    }

    // 4. Fallback 2: ExchangeRate-API
    if (!fetched) {
      try {
        const j2 = await fetchJsonWithTimeout("https://open.er-api.com/v6/latest/NOK", 6500);
        if (j2 && j2.rates && j2.rates.USD && j2.rates.EUR) {
          const dt = j2.time_last_update_utc ? new Date(j2.time_last_update_utc).toISOString().slice(0, 10) : "";
          fetched = {
            usd: (1 / j2.rates.USD).toFixed(2),
            eur: (1 / j2.rates.EUR).toFixed(2),
            date: dt,
            source: "ExchangeRate-API"
          };
        }
      } catch {}
    }

    if (fetched) {
      liveFx = { ...fetched, updatedAt: Date.now() };
      saveCachedExchangeRates(liveFx);
    }
    renderExchangeRatesUI();
  }

  // =========================================================================
  // 7. HERO CAROUSEL (Auto-advances every 40s, max 6 activities) & WISDOM BOX
  // =========================================================================
  function getCategoryLabel(catKey) {
    const cats = (S.get().settings && S.get().settings.newsCategories) || [];
    const found = cats.find(c => c.key === catKey);
    if (found) return U.pickLang(found.labels, currentLang);
    return catKey;
  }

  function parseNewsDateScore(dateStr) {
    const s = String(dateStr || "").trim();
    if (!s) return 0;
    const iso = s.match(/^(\d{4})[-.\/](\d{1,2})[-.\/](\d{1,2})/);
    if (iso) return Date.UTC(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])) || 0;
    const dmy = s.match(/^(\d{1,2})[-.\/](\d{1,2})[-.\/](\d{4})/);
    if (dmy) return Date.UTC(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1])) || 0;
    const t = Date.parse(s);
    return Number.isNaN(t) ? 0 : t;
  }

  function getSortedNews() {
    const todayIso = getTodayHarstadISO();
    return (S.get().news || [])
      .filter(item => {
        if (!item || item.visible === false) return false;
        if (item.status === "draft") return false;
        if (item.publishAt && String(item.publishAt).trim() > todayIso) return false;
        return true;
      })
      .map((item, idx) => ({ item, idx }))
      .sort((a, b) => {
        const diff = parseNewsDateScore(b.item && b.item.date) - parseNewsDateScore(a.item && a.item.date);
        if (diff !== 0) return diff;
        const idA = Number(String((a.item && a.item.id) || "").replace(/\D/g, "")) || 0;
        const idB = Number(String((b.item && b.item.id) || "").replace(/\D/g, "")) || 0;
        if (idB !== idA) return idB - idA;
        return a.idx - b.idx;
      })
      .map(x => x.item);
  }

  function renderHeroCarousel() {
    const slidesWrap = document.getElementById("hero-carousel-slides");
    const dotsWrap = document.getElementById("carousel-dots");
    if (!slidesWrap || !dotsWrap) return;

    const store = S.get();
    const maxSlides = (store.settings && store.settings.maxHeroSlides) || 6;
    const slides = getSortedNews().slice(0, maxSlides);
    if (!slides.length) return;
    if (heroSlideIdx >= slides.length) heroSlideIdx = 0;

    slidesWrap.innerHTML = slides.map((item, idx) => {
      const imgSrc = item.image || "images/mosque-exterior.jpg";
      const isCleanBanner = Boolean(item.hideHeroTitle || /images\/rajab\.jpg/i.test(String(imgSrc || "")));
      return `
      <div class="carousel-slide ${idx === heroSlideIdx ? "active" : ""}" data-slide-idx="${idx}">
        <img ${respImgAttrs(imgSrc, "images/mosque-exterior.jpg", "(max-width: 768px) 96vw, 720px", { eager: idx === 0, width: 960, height: 540 })} alt="${U.escapeHtml(U.pickLang(item.title, currentLang))}" />
        ${U.watermarkImgHtml(imgSrc, item.cleanWatermark)}
        <div class="carousel-overlay ${isCleanBanner ? "is-clean-banner" : ""}">
          ${isCleanBanner ? "" : `<span class="carousel-cat-pill">${U.escapeHtml(getCategoryLabel(item.category))}</span>`}
          ${isCleanBanner ? "" : `<h2 class="carousel-title">${U.escapeHtml(U.pickLang(item.title, currentLang))}</h2>`}
          <div class="carousel-controls">
            <button type="button" class="carousel-btn-read" data-open-article="${item.id}">${U.escapeHtml(U.tMain("readMore"))} →</button>
            <span class="nks-p-028" dir="ltr">${U.escapeHtml(item.date)}</span>
          </div>
        </div>
      </div>`;
    }).join("");

    dotsWrap.innerHTML = slides.map((_, idx) => `
      <button type="button" class="carousel-dot ${idx === heroSlideIdx ? "active" : ""}" data-dot-idx="${idx}" aria-label="Slide ${idx + 1}"></button>
    `).join("");

    startHeroTimer(slides.length);
  }

  function goToHeroSlide(idx) {
    const slides = document.querySelectorAll("#hero-carousel-slides .carousel-slide");
    const dots = document.querySelectorAll("#carousel-dots .carousel-dot");
    if (!slides.length) return;
    heroSlideIdx = ((idx % slides.length) + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === heroSlideIdx));
    dots.forEach((d, i) => d.classList.toggle("active", i === heroSlideIdx));
  }

  let heroUserPaused = false;
  let heroSlideCount = 0;

  const HERO_PAUSE_UI = {
    nb: { pause: "Sett bildekarusell på pause", play: "Fortsett bildekarusell" },
    en: { pause: "Pause slideshow", play: "Resume slideshow" },
    ar: { pause: "إيقاف مؤقت للسلايدر", play: "استئناف حركة السلايدر" },
    ur: { pause: "سلائیڈ شو روکیں", play: "سلائیڈ شو جاری رکھیں" },
    fa: { pause: "توقف موقت اسلایدر", play: "ادامه حرکت اسلایدر" },
    ps: { pause: "سلایډر ودرول", play: "سلایډر بیا پیلول" },
    so: { pause: "Haki sawirrada", play: "Sii wad sawirrada" },
    tr: { pause: "Slaytı duraklat", play: "Slaytı devam ettir" },
    ku: { pause: "Slaydê bisekinîne", play: "Slaydê bidomîne" }
  };

  function updateHeroPauseBtnUi() {
    const btn = document.getElementById("carousel-pause-btn");
    if (!btn) return;
    const L = HERO_PAUSE_UI[currentLang] || HERO_PAUSE_UI.nb;
    btn.setAttribute("aria-pressed", heroUserPaused ? "true" : "false");
    btn.textContent = heroUserPaused ? "▶" : "⏸";
    const lbl = heroUserPaused ? L.play : L.pause;
    btn.title = lbl;
    btn.setAttribute("aria-label", lbl);
  }

  function startHeroTimer(count) {
    if (typeof count === "number") heroSlideCount = count;
    if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
    updateHeroPauseBtnUi();
    if (heroSlideCount <= 1 || heroUserPaused) return;
    if (typeof document !== "undefined" && document.hidden) return;
    try {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    } catch {}
    const sec = (S.get().settings && S.get().settings.carouselIntervalSec) || 40;
    heroTimer = setInterval(() => {
      if (!document.hidden && !heroUserPaused) goToHeroSlide(heroSlideIdx + 1);
    }, sec * 1000);
  }

  function getTodayHarstadISO() {
    const p = getHarstadNowParts();
    return `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
  }

  let _seasonalRemindersLoadPromise = null;
  function ensureSeasonalRemindersLoaded() {
    if (Array.isArray(window.NKS_SEASONAL_REMINDERS) && window.NKS_SEASONAL_REMINDERS.length) {
      return Promise.resolve(true);
    }
    if (_seasonalRemindersLoadPromise) return _seasonalRemindersLoadPromise;
    _seasonalRemindersLoadPromise = new Promise((resolve) => {
      const sc = document.createElement("script");
      sc.src = "js/seasonal-reminders-data.js?v=12.84";
      sc.async = true;
      sc.onload = () => {
        const ok = Array.isArray(window.NKS_SEASONAL_REMINDERS) && window.NKS_SEASONAL_REMINDERS.length > 0;
        if (!ok) _seasonalRemindersLoadPromise = null;
        try { if (ok) renderWisdomCard(false); } catch {}
        resolve(ok);
      };
      sc.onerror = () => {
        try { sc.remove(); } catch {}
        _seasonalRemindersLoadPromise = null;
        resolve(false);
      };
      document.head.appendChild(sc);
    });
    return _seasonalRemindersLoadPromise;
  }
  window.NKS_ENSURE_SEASONAL_REMINDERS = ensureSeasonalRemindersLoaded;
  try {
    const _schedSr = () => { ensureSeasonalRemindersLoaded(); };
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(_schedSr, { timeout: 1800 });
    else setTimeout(_schedSr, 1100);
  } catch {}

  function getHarstadHijriParts(dateObj) {
    const base = dateObj instanceof Date ? dateObj : new Date();
    const shifted = new Date(base.getTime() + getHijriOffsetDays() * 86400000);
    let year = 1448, month = 1, day = 1;
    try {
      const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {
        timeZone: "Europe/Oslo", year: "numeric", month: "numeric", day: "numeric"
      }).formatToParts(shifted);
      for (const pt of parts) {
        if (pt.type === "year") year = parseInt(pt.value, 10) || year;
        else if (pt.type === "month") month = parseInt(pt.value, 10) || month;
        else if (pt.type === "day") day = parseInt(pt.value, 10) || day;
      }
    } catch {}
    let weekday = base.getDay();
    try {
      const wdStr = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Oslo", weekday: "short" }).format(base);
      const wdMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      if (wdStr in wdMap) weekday = wdMap[wdStr];
    } catch {}
    return { year, month, day, weekday, isoDate: getTodayHarstadISO() };
  }
  window.NKS_GET_HARSTAD_HIJRI_PARTS = getHarstadHijriParts;

  function isSeasonalPackAutoMatched(packMeta, hParts, rt) {
    if (!packMeta) return false;
    if (typeof packMeta.weekday === "number") {
      return hParts.weekday === packMeta.weekday;
    }
    if ((packMeta.key === "ramadan" || packMeta.key === "eid_fitr") && rt && typeof rt.startDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rt.startDate.trim())) {
      const [sy, sm, sd] = rt.startDate.trim().split("-").map(Number);
      const [ty, tm, td] = hParts.isoDate.split("-").map(Number);
      const diff = Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(sy, sm - 1, sd)) / 86400000);
      const rDays = Number(rt.days) === 29 ? 29 : 30;
      if (packMeta.key === "ramadan") return diff >= 0 && diff < rDays;
      if (packMeta.key === "eid_fitr") return diff >= rDays && diff < (rDays + 6);
    }
    const months = Array.isArray(packMeta.hijriMonths) ? packMeta.hijriMonths : [];
    const days = Array.isArray(packMeta.hijriDays) ? packMeta.hijriDays : [1, 30];
    return months.includes(hParts.month) && hParts.day >= (days[0] || 1) && hParts.day <= (days[1] || 30);
  }
  window.NKS_IS_SEASONAL_PACK_AUTO_MATCHED = isSeasonalPackAutoMatched;

  function getActiveWisdomPool() {
    const storeNow = S.get();
    const vis = storeNow.visibility || {};
    const builtin = vis.showBuiltinWisdom === false ? [] : (window.NKS_WISDOM_ITEMS || []);
    const customAll = (storeNow.customWisdom || []);
    const today = getTodayHarstadISO();

    const activeCustom = customAll.filter(d => {
      if (!d || d.active === false) return false;
      if (d.startDate && today < d.startDate) return false;
      if (d.endDate && today > d.endDate) return false;
      return true;
    });

    const srCfg = (storeNow.settings && storeNow.settings.seasonalReminders) || {};
    const srModes = (srCfg.modes && typeof srCfg.modes === "object") ? srCfg.modes : {};
    const srPrios = (srCfg.priorities && typeof srCfg.priorities === "object") ? srCfg.priorities : {};
    const srDisSet = new Set(Array.isArray(srCfg.disabledIds) ? srCfg.disabledIds : []);
    const packs = Array.isArray(window.NKS_SEASONAL_PACKS) ? window.NKS_SEASONAL_PACKS : [];
    const allSeasonal = Array.isArray(window.NKS_SEASONAL_REMINDERS) ? window.NKS_SEASONAL_REMINDERS : [];
    const hParts = getHarstadHijriParts();
    const rtCfg = (storeNow.settings && storeNow.settings.ramadanTimetable) || {};

    const activePackKeys = new Set();
    const priorityPackKeys = new Set();
    packs.forEach((pk) => {
      const mode = srModes[pk.key] || (pk.defaultAuto ? "auto" : "disabled");
      if (mode === "disabled") return;
      const on = (mode === "force_on") || (mode === "auto" && isSeasonalPackAutoMatched(pk, hParts, rtCfg));
      if (on) {
        activePackKeys.add(pk.key);
        const isPrio = typeof srPrios[pk.key] === "boolean" ? srPrios[pk.key] : !!pk.defaultPriority;
        if (isPrio) priorityPackKeys.add(pk.key);
      }
    });

    const activeSeasonal = allSeasonal.filter((item) => item && activePackKeys.has(item.pack) && !srDisSet.has(item.id));
    const priorityBuiltInSeasonal = activeSeasonal.filter((item) => priorityPackKeys.has(item.pack));

    const priorityCustom = activeCustom.filter(d => d.priorityOnly);
    if (priorityCustom.length > 0 || priorityBuiltInSeasonal.length > 0) {
      return [...priorityCustom, ...priorityBuiltInSeasonal];
    }
    return [...activeCustom, ...activeSeasonal, ...builtin];
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickNextRandomWisdom() {
    const pool = getActiveWisdomPool();
    if (!pool.length) return null;
    if (!wisdomBag.length) {
      wisdomBag = shuffleArray(pool);
      // Avoid immediate back-to-back repeat when reshuffling
      if (wisdomBag.length > 1 && wisdomCurrentItem && wisdomBag[0].arabic === wisdomCurrentItem.arabic) {
        wisdomBag.push(wisdomBag.shift());
      }
    }
    wisdomCurrentItem = wisdomBag.shift();
    return wisdomCurrentItem;
  }

  function applyWisdomDom(w) {
    if (!w) return;
    const elAr = document.getElementById("wisdom-arabic");
    const elTxt = document.getElementById("wisdom-text");
    const elRef = document.getElementById("wisdom-ref");
    const elSea = document.getElementById("wisdom-season");
    if (elAr) {
      const arStr = String(w.arabic || "");
      const refAr = String((w.ref && (w.ref.ar || w.ref.en || w.ref.nb)) || "");
      const isAyah = arStr.includes("﴿") || arStr.includes("﴾") || (/سورة|القرآن|Quran|Koranen/i.test(refAr) && !/صحيح|البخاري|مسلم|الترمذي|أبو داود|حديث|Hadith/i.test(refAr));
      elAr.classList.toggle("is-quran-ayah", isAyah);
      elAr.textContent = arStr;
    }
    if (elTxt) elTxt.textContent = U.pickLang(w.text, currentLang);
    if (elRef) elRef.textContent = U.pickLang(w.ref, currentLang);
    if (elSea) elSea.textContent = U.pickLang(w.season, currentLang);
    const cpBtn = document.getElementById("btn-wisdom-copy");
    if (cpBtn) {
      const cpMap = { nb: "Kopier påminnelse", en: "Copy reminder", ar: "نسخ الذكر", ur: "کاپی کریں", fa: "کپی ذکر", ps: "کاپي کول", so: "Koobiyee", tr: "Kopyala", ku: "Kopî bike" };
      const lbl = cpMap[currentLang] || cpMap.nb;
      cpBtn.title = lbl;
      cpBtn.setAttribute("aria-label", lbl);
    }
    const waBtn = document.getElementById("btn-wisdom-wa");
    if (waBtn) {
      const waLbl = getWaIcsUi().waBtn;
      waBtn.title = waLbl;
      waBtn.setAttribute("aria-label", waLbl);
    }
    updateHeroPauseBtnUi();
  }

  function advanceWisdomSmoothly() {
    const card = document.getElementById("wisdom-card");
    const nextItem = pickNextRandomWisdom();
    if (!nextItem) return;
    if (!card) {
      applyWisdomDom(nextItem);
      return;
    }
    card.classList.add("is-fading");
    setTimeout(() => {
      applyWisdomDom(nextItem);
      card.classList.remove("is-fading");
    }, 340);
  }

  function startWisdomTimer() {
    if (wisdomTimer) clearInterval(wisdomTimer);
    const sec = (S.get().settings && Number(S.get().settings.wisdomIntervalSec)) || 30;
    wisdomTimer = setInterval(() => {
      if (!wisdomPaused && !document.hidden) advanceWisdomSmoothly();
    }, Math.max(8, sec) * 1000);
  }

  function renderWisdomCard(forceNew) {
    const pool = getActiveWisdomPool();
    if (!pool.length) return;
    const stillValid = wisdomCurrentItem && pool.some(p => p.arabic === wisdomCurrentItem.arabic);
    if (forceNew || !stillValid) {
      wisdomBag = [];
      pickNextRandomWisdom();
    }
    applyWisdomDom(wisdomCurrentItem);
    startWisdomTimer();
  }

  // =========================================================================
  // 8. HOME LATEST NEWS (EDITORIAL LEAD + MAGAZINE CARDS) + ARCHIVE + EDITORIAL READER (v12.84)
  // =========================================================================
  const ARTICLE_ED_UI_9 = {
    nb: {
      minRead: (m) => `${m} min lesetid`,
      photos: (n) => `${n} bilder`,
      copyLink: "Kopier lenke",
      copied: "✅ Lenke kopiert!",
      fontDec: "Mindre tekst",
      fontInc: "Større tekst",
      prevArt: "Forrige nyhet",
      nextArt: "Neste nyhet",
      zoomHint: "Trykk for å forstørre",
      morePhotos: (n) => `+${n} flere bilder`,
      leadBadge: "Aktuelt",
      addCal: "Legg til i kalender",
      upcoming: "Kommende aktivitet",
      allYears: "Alle år",
      cardPng: "Kort (PNG)"
    },
    en: {
      minRead: (m) => `${m} min read`,
      photos: (n) => `${n} photos`,
      copyLink: "Copy link",
      copied: "✅ Link copied!",
      fontDec: "Smaller text",
      fontInc: "Larger text",
      prevArt: "Previous story",
      nextArt: "Next story",
      zoomHint: "Tap to zoom",
      morePhotos: (n) => `+${n} more photos`,
      leadBadge: "Featured",
      addCal: "Add to calendar",
      upcoming: "Upcoming activity",
      allYears: "All years",
      cardPng: "Card (PNG)"
    },
    ar: {
      minRead: (m) => `${m} د قراءة`,
      photos: (n) => `${n} صور`,
      copyLink: "نسخ الرابط",
      copied: "✅ تم نسخ رابط الخبر!",
      fontDec: "تصغير الخط",
      fontInc: "تكبير الخط",
      prevArt: "الخبر السابق",
      nextArt: "الخبر التالي",
      zoomHint: "اضغط للتكبير",
      morePhotos: (n) => `+${n} صور إضافية`,
      leadBadge: "خبر بارز",
      addCal: "إضافة للتقويم",
      upcoming: "نشاط قادم",
      allYears: "كل السنوات",
      cardPng: "بطاقة PNG"
    },
    so: {
      minRead: (m) => `${m} daqiiqo akhris`,
      photos: (n) => `${n} sawir`,
      copyLink: "Koobiyeey xiriirka",
      copied: "✅ Xiriirka waa la koobiyeeyay!",
      fontDec: "Yaree qoraalka",
      fontInc: "Weynee qoraalka",
      prevArt: "Warkii hore",
      nextArt: "Warka xiga",
      zoomHint: "Taabo si aad u weynayso",
      morePhotos: (n) => `+${n} sawir dheeri ah`,
      leadBadge: "Muhiim",
      addCal: "Ku dar jadwalka",
      upcoming: "Hawl soo socota",
      allYears: "Dhammaan sannadaha",
      cardPng: "Kaar (PNG)"
    },
    tr: {
      minRead: (m) => `${m} dk okuma`,
      photos: (n) => `${n} fotoğraf`,
      copyLink: "Bağlantıyı kopyala",
      copied: "✅ Bağlantı kopyalandı!",
      fontDec: "Yazıyı küçült",
      fontInc: "Yazıyı büyüt",
      prevArt: "Önceki haber",
      nextArt: "Sonraki haber",
      zoomHint: "Büyütmek için dokunun",
      morePhotos: (n) => `+${n} fotoğraf daha`,
      leadBadge: "Öne Çıkan",
      addCal: "Takvime ekle",
      upcoming: "Yaklaşan etkinlik",
      allYears: "Tüm yıllar",
      cardPng: "Kart (PNG)"
    },
    ku: {
      minRead: (m) => `${m} deqe xwendin`,
      photos: (n) => `${n} wêne`,
      copyLink: "Girêdanê kopî bike",
      copied: "✅ Girêdan hate kopîkirin!",
      fontDec: "Nivîsê biçûk bike",
      fontInc: "Nivîsê mezin bike",
      prevArt: "Nûçeya berê",
      nextArt: "Nûçeya din",
      zoomHint: "Ji bo mezinkirinê bitikîne",
      morePhotos: (n) => `+${n} wêneyên din`,
      leadBadge: "Sereke",
      addCal: "Li salnameyê zêde bike",
      upcoming: "Çalakiya pêş",
      allYears: "Hemû sal",
      cardPng: "Kart (PNG)"
    },
    ur: {
      minRead: (m) => `${m} منٹ مطالعہ`,
      photos: (n) => `${n} تصاویر`,
      copyLink: "لنک کاپی کریں",
      copied: "✅ خبر کا لنک کاپی ہو گیا!",
      fontDec: "متن چھوٹا کریں",
      fontInc: "متن بڑا کریں",
      prevArt: "پچھلی خبر",
      nextArt: "اگلی خبر",
      zoomHint: "بڑا دیکھنے کے لیے کلک کریں",
      morePhotos: (n) => `+${n} مزید تصاویر`,
      leadBadge: "اہم خبر",
      addCal: "کیلنڈر میں شامل کریں",
      upcoming: "آنے والی سرگرمی",
      allYears: "تمام سال",
      cardPng: "کارڈ (PNG)"
    },
    fa: {
      minRead: (m) => `${m} دقیقه مطالعه`,
      photos: (n) => `${n} تصویر`,
      copyLink: "کپی لینک",
      copied: "✅ لینک خبر کپی شد!",
      fontDec: "کوچک‌کردن متن",
      fontInc: "بزرگ‌کردن متن",
      prevArt: "خبر قبلی",
      nextArt: "خبر بعدی",
      zoomHint: "برای بزرگ‌نمایی لمس کنید",
      morePhotos: (n) => `+${n} تصویر دیگر`,
      leadBadge: "خبر برگزیده",
      addCal: "افزودن به تقویم",
      upcoming: "رویداد پیش‌رو",
      allYears: "همه سال‌ها",
      cardPng: "کارت (PNG)"
    },
    ps: {
      minRead: (m) => `${m} دقیقې لوستل`,
      photos: (n) => `${n} انځورونه`,
      copyLink: "لینک کاپي کړئ",
      copied: "✅ د خبر لینک کاپي شو!",
      fontDec: "متن کوچنی کړئ",
      fontInc: "متن لوی کړئ",
      prevArt: "مخکینی خبر",
      nextArt: "راتلونکی خبر",
      zoomHint: "د لویولو لپاره کیکاږئ",
      morePhotos: (n) => `+${n} نور انځورونه`,
      leadBadge: "مهم خبر",
      addCal: "جنتري ته زیات کړئ",
      upcoming: "راتلونکی فعالیت",
      allYears: "ټول کلونه",
      cardPng: "کارت (PNG)"
    }
  };

  function getArticleEdUi() {
    return ARTICLE_ED_UI_9[currentLang] || ARTICLE_ED_UI_9.nb;
  }

  function estimateArticleReadMin(item) {
    const raw = `${U.pickLang(item && item.title, currentLang) || ""} ${U.pickLang(item && item.excerpt, currentLang) || ""} ${U.pickLang(item && item.body, currentLang) || ""}`;
    const cleaned = raw.replace(/\[IMG\d+[^\]]*\]/gi, " ").trim();
    const wc = cleaned ? cleaned.split(/\s+/).filter(Boolean).length : 0;
    return Math.max(1, Math.min(25, Math.round(wc / 170) || 1));
  }

  let _activeArticlePhotos = [];
  let _articleFontStep = (() => {
    try {
      const v = parseInt(localStorage.getItem("nks_art_fs_v1") || "0", 10);
      return Number.isFinite(v) ? Math.max(-1, Math.min(2, v)) : 0;
    } catch { return 0; }
  })();

  function buildNewsCardHtml(item, opts) {
    const isLead = !!(opts && opts.isLead);
    const pdfBadge = item.pdfUrl ? `<span class="nks-p-029">📄 PDF</span>` : "";
    const safeImg = U.safeMediaUrl ? U.safeMediaUrl(item.image, "images/mosque-exterior.jpg") : (item.image || "images/mosque-exterior.jpg");
    const titleStr = U.pickLang(item.title, currentLang);
    const excerptStr = U.pickLang(item.excerpt, currentLang);
    const inlineCnt = Array.isArray(item.inlineImages) ? item.inlineImages.filter(Boolean).length : 0;
    const edUi = getArticleEdUi();
    const readMin = estimateArticleReadMin(item);
    const photoCntBadge = inlineCnt > 0
      ? `<span class="news-photo-cnt" aria-hidden="true">📷 +${inlineCnt}</span>`
      : "";
    const todayIsoNow = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : new Date().toISOString().slice(0, 10);
    const isUpcomingAct = Boolean(item.date && /^\d{4}-\d{2}-\d{2}$/.test(String(item.date)) && String(item.date) > todayIsoNow);
    const upcomingPill = isUpcomingAct
      ? `<span class="news-upcoming-pill">🗓️ ${U.escapeHtml(edUi.upcoming)}</span>`
      : "";
    const leadPill = isLead
      ? `<span class="news-lead-pill">✦ ${U.escapeHtml(edUi.leadBadge)}</span>`
      : "";
    const readChip = `<span class="news-read-chip">⏱ ${U.escapeHtml(edUi.minRead(readMin))}</span>`;
    return `
      <article class="news-card${isLead ? " is-lead-news" : ""}">
        <button type="button" class="news-thumb-wrap news-thumb-trigger" data-open-article="${item.id}" aria-label="${U.escapeHtml(titleStr)}">
          <img ${respImgAttrs(safeImg, "images/mosque-exterior.jpg", isLead ? "(max-width: 680px) 96vw, (max-width: 1024px) 92vw, 680px" : "(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 380px", { width: isLead ? 720 : 480, height: isLead ? 405 : 270 })} class="news-thumb" alt="${U.escapeHtml(titleStr)}" />
          ${U.watermarkImgHtml(safeImg, item.cleanWatermark)}
          <span class="news-cat-tag">${U.escapeHtml(getCategoryLabel(item.category))}</span>
          ${photoCntBadge}
        </button>
        <div class="news-body">
          <div class="news-meta">
            <span class="news-meta-left">
              ${leadPill}${upcomingPill}
              <span class="date-with-ico"><img src="images/icon-calendar.png?v=12.84" class="date-ico-inline" alt="" width="15" height="15" loading="lazy" decoding="async" /><span dir="ltr">${U.escapeHtml(item.date)}</span></span>
            </span>
            <span class="news-meta-right">${readChip}${pdfBadge}</span>
          </div>
          <h3 class="news-card-title"><button type="button" class="news-title-trigger" data-open-article="${item.id}">${U.escapeHtml(titleStr)}</button></h3>
          <p class="news-card-excerpt">${U.escapeHtml(excerptStr)}</p>
          <div class="news-card-actions nks-p-030">
            <button type="button" class="btn btn-outline btn-sm" data-open-article="${item.id}">${U.escapeHtml(U.tMain("readMore"))}</button>
            <div class="nks-p-031">
              <button type="button" class="btn-wa-share" data-wa-article="${item.id}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
              <button type="button" class="btn-ico-action" data-ics-article="${item.id}" title="${U.escapeHtml(getWaIcsUi().icsBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().icsBtn)}">${calIconImgHtml()}</button>
              <button type="button" class="btn-ico-action" data-print-article-id="${item.id}" title="${U.escapeHtml(U.tMain("printArticle"))}" aria-label="${U.escapeHtml(U.tMain("printArticle"))}">${printIconImgHtml()}</button>
            </div>
          </div>
        </div>
      </article>`;
  }


  function syncMobileSnapDots(gridSel, dotsId) {
    const grid = document.querySelector(gridSel);
    if (!grid || !grid.parentNode) return;
    const cards = Array.from(grid.children).filter((el) => el && el.nodeType === 1 && el.offsetParent !== null);
    let dotsWrap = document.getElementById(dotsId);
    if (cards.length < 2) {
      if (dotsWrap) dotsWrap.remove();
      return;
    }
    if (!dotsWrap) {
      dotsWrap = document.createElement("div");
      dotsWrap.id = dotsId;
      dotsWrap.className = "nks-mob-snap-dots";
      dotsWrap.setAttribute("role", "tablist");
      grid.parentNode.insertBefore(dotsWrap, grid.nextSibling);
    }
    dotsWrap.innerHTML = cards.map((_, i) =>
      `<button type="button" class="nmsd-dot${i === 0 ? " is-active" : ""}" data-snap-idx="${i}" aria-label="${i + 1} / ${cards.length}" aria-selected="${i === 0 ? "true" : "false"}"></button>`
    ).join("");
    const dotBtns = Array.from(dotsWrap.querySelectorAll(".nmsd-dot"));
    const setActiveDot = (idx) => {
      dotBtns.forEach((b, k) => {
        const on = k === idx;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
    };
    dotBtns.forEach((b, i) => {
      b.addEventListener("click", () => {
        if (cards[i]) cards[i].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
        setActiveDot(i);
      });
    });
    if (grid.dataset.snapDotsBound !== "1") {
      grid.dataset.snapDotsBound = "1";
      let rafId = 0;
      grid.addEventListener("scroll", () => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          const kids = Array.from(grid.children).filter((el) => el && el.nodeType === 1);
          const wrap = document.getElementById(dotsId);
          if (!kids.length || !wrap) return;
          const gRect = grid.getBoundingClientRect();
          const gMid = gRect.left + gRect.width / 2;
          let bestIdx = 0, bestDist = Infinity;
          kids.forEach((c, idx) => {
            const r = c.getBoundingClientRect();
            const d = Math.abs((r.left + r.width / 2) - gMid);
            if (d < bestDist) { bestDist = d; bestIdx = idx; }
          });
          wrap.querySelectorAll(".nmsd-dot").forEach((b, k) => {
            const on = k === bestIdx;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-selected", on ? "true" : "false");
          });
        });
      }, { passive: true });
    }
  }

  function renderHomeNews() {
    const filtersEl = document.getElementById("home-news-filters");
    const gridEl = document.getElementById("home-news-grid");
    if (!filtersEl || !gridEl) return;

    const store = S.get();
    const cats = store.settings.newsCategories || [];
    filtersEl.innerHTML =
      `<button type="button" class="filter-pill ${homeNewsCat === "all" ? "active" : ""}" data-home-cat="all">${U.escapeHtml(U.tMain("catAll"))}</button>` +
      cats.map(c => `<button type="button" class="filter-pill ${homeNewsCat === c.key ? "active" : ""}" data-home-cat="${c.key}">${U.escapeHtml(U.pickLang(c.labels, currentLang))}</button>`).join("");

    const filtered = getSortedNews().filter(n => homeNewsCat === "all" || n.category === homeNewsCat);
    const capped = filtered.slice(0, (store.settings && store.settings.maxHomeNews) || 6);
    const useLead = homeNewsCat === "all" && capped.length >= 2;
    gridEl.innerHTML = capped.map((item, idx) => {
      const h = buildNewsCardHtml(item, { isLead: useLead && idx === 0 });
      return idx >= 3 ? h.replace('<article class="news-card', '<article class="news-card is-mob-extra-news') : h;
    }).join("");
    let mobMoreWrap = document.getElementById("home-news-mob-more-wrap");
    if (!mobMoreWrap && gridEl.parentNode) {
      mobMoreWrap = document.createElement("div");
      mobMoreWrap.id = "home-news-mob-more-wrap";
      mobMoreWrap.className = "home-news-mob-more-wrap";
      gridEl.parentNode.insertBefore(mobMoreWrap, gridEl.nextSibling);
    }
    if (mobMoreWrap) {
      const extraCnt = Math.max(0, capped.length - 3);
      if (extraCnt > 0) {
        const expNow = gridEl.classList.contains("is-mob-news-expanded");
        const MN9 = {
          nb: { more: `Vis ${extraCnt} flere nyheter`, less: "Vis færre" },
          en: { more: `Show ${extraCnt} more news`, less: "Show fewer" },
          ar: { more: `عرض ${extraCnt} أخبار إضافية`, less: "عرض أقل" },
          so: { more: `Muuji ${extraCnt} war oo dheeri ah`, less: "Muuji in yar" },
          tr: { more: `${extraCnt} haber daha göster`, less: "Daha az göster" },
          ku: { more: `${extraCnt} nûçeyên din nîşan bide`, less: "Kêmtir nîşan bide" },
          ur: { more: `مزید ${extraCnt} خبریں دیکھیں`, less: "کم دکھائیں" },
          fa: { more: `نمایش ${extraCnt} خبر بیشتر`, less: "نمایش کمتر" },
          ps: { more: `${extraCnt} نور خبرونه وښایاست`, less: "لږ وښایاست" }
        };
        const mTxt = MN9[currentLang] || MN9.nb;
        mobMoreWrap.style.display = "";
        mobMoreWrap.innerHTML = `<button type="button" class="btn btn-outline btn-sm" id="btn-home-news-mob-more">${U.escapeHtml(expNow ? mTxt.less : mTxt.more)}</button>`;
        document.getElementById("btn-home-news-mob-more")?.addEventListener("click", () => {
          gridEl.classList.toggle("is-mob-news-expanded");
          renderHomeNews();
        });
      } else {
        mobMoreWrap.style.display = "none";
        mobMoreWrap.innerHTML = "";
      }
    }
  }

  function renderArchiveNews() {
    const filtersEl = document.getElementById("archive-news-filters");
    const yearEl = document.getElementById("archive-year-filters");
    const gridEl = document.getElementById("archive-news-grid");
    if (!filtersEl || !gridEl) return;

    const store = S.get();
    const cats = store.settings.newsCategories || [];
    const allSorted = getSortedNews();
    const edUi = getArticleEdUi();

    filtersEl.innerHTML =
      `<button type="button" class="filter-pill ${archiveNewsCat === "all" ? "active" : ""}" data-arch-cat="all">${U.escapeHtml(U.tMain("catAll"))}</button>` +
      cats.map(c => `<button type="button" class="filter-pill ${archiveNewsCat === c.key ? "active" : ""}" data-arch-cat="${c.key}">${U.escapeHtml(U.pickLang(c.labels, currentLang))}</button>`).join("");

    // Dynamic Year Filter pills (clean wrap, zero side-scroll, hidden only if 0 years)
    if (yearEl) {
      const years = Array.from(new Set(
        allSorted.map(n => String(n && n.date || "").slice(0, 4)).filter(y => /^20\d{2}$/.test(y))
      )).sort((a, b) => b.localeCompare(a));
      if (archiveNewsYear !== "all" && !years.includes(archiveNewsYear)) archiveNewsYear = "all";
      if (years.length >= 1) {
        yearEl.classList.remove("nks-init-hidden");
        yearEl.innerHTML =
          `<button type="button" class="filter-pill ${archiveNewsYear === "all" ? "active" : ""}" data-arch-year="all">📅 ${U.escapeHtml(edUi.allYears)}</button>` +
          years.map(yr => `<button type="button" class="filter-pill ${archiveNewsYear === yr ? "active" : ""}" data-arch-year="${yr}" dir="ltr">${U.escapeHtml(yr)}</button>`).join("");
      } else {
        yearEl.classList.add("nks-init-hidden");
        yearEl.innerHTML = "";
      }
    }

    const q = archiveQuery.trim().toLowerCase();
    const filtered = allSorted.filter(n => {
      if (archiveNewsCat !== "all" && n.category !== archiveNewsCat) return false;
      if (archiveNewsYear !== "all" && String(n.date || "").slice(0, 4) !== archiveNewsYear) return false;
      if (!q) return true;
      const text = `${U.pickLang(n.title, currentLang)} ${U.pickLang(n.excerpt, currentLang)} ${U.pickLang(n.body, currentLang)}`.toLowerCase();
      return text.includes(q);
    });
    gridEl.innerHTML = filtered.map((item) => buildNewsCardHtml(item, { isLead: false })).join("");
  }

  function parseImgMarkerLine(line) {
    const m = String(line || "").trim().match(/^\[IMG(\d+)(?::(auto|wide|side|center|small))?(?:\|([^\]]+))?\]$/i);
    if (!m) return null;
    return {
      idx: parseInt(m[1], 10) - 1,
      mode: (m[2] || "auto").toLowerCase(),
      caption: (m[3] || "").trim()
    };
  }

  function renderArticleBodyWithInlineImages(item, opts) {
    const rawBody = U.pickLang(item.body, currentLang) || U.pickLang(item.excerpt, currentLang);
    const inlines = Array.isArray(item.inlineImages) ? item.inlineImages : [];
    const usedIdx = new Set();
    const tokens = [];
    const isPrintMode = !!(opts && opts.isPrint);
    const photoList = (opts && Array.isArray(opts.photoList)) ? opts.photoList : null;
    const titleFallback = U.pickLang(item.title, currentLang) || "Nor Kultursenter";
    const edUi = getArticleEdUi();

    const registerPhoto = (src, isClean, cap) => {
      if (!photoList) return -1;
      const cleanSrc = U.safeMediaUrl ? U.safeMediaUrl(src) : src;
      const idx = photoList.length;
      photoList.push({ src: cleanSrc, cleanWatermark: !!isClean, caption: cap || titleFallback });
      return idx;
    };

    const buildPrintImgCard = (src, isClean, isCover, cap) => {
      const cleanSrc = U.safeMediaUrl ? U.safeMediaUrl(src) : src;
      const wrapCls = isCover ? "print-media-wrap" : "article-inline-img-wrap";
      const imgCls = isCover ? "print-content-img" : "inline-photo";
      const capHtml = cap ? `<figcaption class="art-print-cap">${U.escapeHtml(cap)}</figcaption>` : "";
      return `<figure class="${wrapCls}"><img src="${U.escapeHtml(cleanSrc)}" class="${imgCls}" loading="eager" decoding="sync" width="640" height="400" alt="${U.escapeHtml(cap || titleFallback)}" />${U.watermarkImgHtml(src, isClean)}${capHtml}</figure>`;
    };

    const buildScreenImgToken = (src, isClean, mode, cap) => {
      const cleanSrc = U.safeMediaUrl ? U.safeMediaUrl(src) : src;
      const lbIdx = registerPhoto(src, isClean, cap);
      return { type: "img", src: cleanSrc, rawSrc: src, isClean: !!isClean, mode: mode || "auto", cap: cap || "", lbIdx };
    };

    if (isPrintMode && opts && opts.includeCover && opts.coverSrc) {
      tokens.push({ type: "img", html: buildPrintImgCard(opts.coverSrc, !!opts.coverClean, true, "") });
    }

    const paragraphs = rawBody.split(/\n+/).map(p => p.trim()).filter(Boolean);
    const skipFirstPara = !isPrintMode && opts && opts.skipLeadingText ? String(opts.skipLeadingText).trim() : "";

    paragraphs.forEach((p, pIdx) => {
      const mk = parseImgMarkerLine(p);
      if (mk) {
        if (inlines[mk.idx]) {
          usedIdx.add(mk.idx);
          const isClean = Array.isArray(item.inlineCleanFlags) && !!item.inlineCleanFlags[mk.idx];
          if (isPrintMode) {
            tokens.push({ type: "img", html: buildPrintImgCard(inlines[mk.idx], isClean, false, mk.caption) });
          } else {
            tokens.push(buildScreenImgToken(inlines[mk.idx], isClean, mk.mode, mk.caption));
          }
        }
        return;
      }
      if (!isPrintMode && pIdx === 0 && skipFirstPara && p === skipFirstPara) {
        return;
      }
      if (isPrintMode) {
        tokens.push({ type: "p", html: `<p>${U.escapeHtml(p)}</p>` });
        return;
      }
      // Smart Editorial Typography (safe escaped HTML — zero raw markup injection)
      const listMatch = p.match(/^(?:[-•*✓✅]|\d+[.)])\s+(.+)$/);
      if (listMatch) {
        tokens.push({ type: "li", text: listMatch[1].trim() });
        return;
      }
      const isQuote = (p.length >= 24 && p.length <= 260) && (
        (p.startsWith("«") && p.endsWith("»")) ||
        (p.startsWith("“") && p.endsWith("”")) ||
        (p.startsWith('"') && p.endsWith('"'))
      );
      if (isQuote) {
        tokens.push({ type: "quote", html: `<blockquote class="art-ed-quote">${U.escapeHtml(p)}</blockquote>` });
        return;
      }
      const isSubhead = p.length >= 4 && p.length <= 92 && !/^https?:/i.test(p) && (p.endsWith(":") || p.endsWith("："));
      if (isSubhead) {
        tokens.push({ type: "sub", html: `<h4 class="art-ed-subhead">${U.escapeHtml(p)}</h4>` });
        return;
      }
      tokens.push({ type: "p", html: `<p>${U.escapeHtml(p)}</p>` });
    });

    // Append any extra inline images uploaded without explicit [IMGx] tags (unless album mode placed them at top)
    if (!(opts && opts.omitTrailingInlines)) {
      inlines.forEach((src, idx) => {
        if (src && !usedIdx.has(idx)) {
          const isClean = Array.isArray(item.inlineCleanFlags) && !!item.inlineCleanFlags[idx];
          if (isPrintMode) {
            tokens.push({ type: "img", html: buildPrintImgCard(src, isClean, false, "") });
          } else {
            tokens.push(buildScreenImgToken(src, isClean, "auto", ""));
          }
        }
      });
    }

    // Print mode keeps exact legacy editorial grid intact!
    if (isPrintMode) {
      const outP = [];
      let imgRunP = [];
      const flushP = () => {
        if (!imgRunP.length) return;
        if (imgRunP.length === 1) outP.push(imgRunP[0]);
        else outP.push(`<div class="article-img-grid ${imgRunP.length === 3 ? "cols-3" : "cols-2"}">${imgRunP.join("")}</div>`);
        imgRunP = [];
      };
      tokens.forEach(tk => {
        if (tk.type === "img") imgRunP.push(tk.html);
        else { flushP(); outP.push(tk.html); }
      });
      flushP();
      return outP.join("");
    }

    // Screen Mode (v12.84): ZERO-FLOAT Editorial Story Rows + Smart Proximity Pairing (0 mid-word splits!)
    // Step 1: Collapse consecutive <li> into 'ul' blocks and consecutive 'img' into 'imgGroup' blocks
    const blocks = [];
    let liRun = [];
    let imgRun = [];
    const flushLi = () => {
      if (!liRun.length) return;
      const rawLen = liRun.reduce((s, t) => s + t.length, 0);
      blocks.push({ type: "ul", html: `<ul class="art-ed-list">${liRun.map(t => `<li>${U.escapeHtml(t)}</li>`).join("")}</ul>`, rawLen });
      liRun = [];
    };
    const flushImgs = () => {
      if (!imgRun.length) return;
      blocks.push({ type: "imgGroup", imgs: imgRun.slice() });
      imgRun = [];
    };
    tokens.forEach((tk) => {
      if (tk.type === "img") {
        flushLi();
        imgRun.push(tk);
      } else if (tk.type === "li") {
        flushImgs();
        liRun.push(tk.text);
      } else {
        flushImgs();
        flushLi();
        const plainLen = String(tk.html || "").replace(/<[^>]+>/g, "").trim().length;
        blocks.push({ type: tk.type, html: tk.html, rawLen: plainLen });
      }
    });
    flushImgs();
    flushLi();

    const renderMosaicHtml = (imgs) => {
      const cnt = imgs.length;
      const visList = cnt > 4 ? imgs.slice(0, 4) : imgs;
      const extra = Math.max(0, cnt - 4);
      const gridCls = cnt === 2 ? "is-count-2" : (cnt === 3 ? "is-count-3" : "is-count-4");
      const tilesHtml = visList.map((im, idx) => {
        const isMoreTile = extra > 0 && idx === 3;
        return `
          <button type="button" class="article-inline-img-wrap art-mosaic-tile${idx === 0 && cnt === 3 ? " is-lead-tile" : ""}" data-art-lb-idx="${im.lbIdx}" aria-label="${U.escapeHtml(im.cap || edUi.zoomHint)}">
            <img src="${U.escapeHtml(im.src)}" class="inline-photo" loading="lazy" decoding="async" width="520" height="390" alt="${U.escapeHtml(im.cap || titleFallback)}" />
            ${U.watermarkImgHtml(im.rawSrc, im.isClean)}
            ${isMoreTile ? `<span class="art-mosaic-more">${U.escapeHtml(edUi.morePhotos(extra))}</span>` : `<span class="art-zoom-badge" aria-hidden="true">🔍</span>`}
          </button>`;
      }).join("");
      return `<div class="article-img-grid art-mosaic ${gridCls}">${tilesHtml}</div>`;
    };

    const renderStandaloneFig = (im, forceCls) => {
      const cls = forceCls || (im.mode === "wide" ? "art-fig art-fig-wide" : (im.mode === "small" ? "art-fig art-fig-small" : "art-fig art-fig-center"));
      const capHtml = im.cap ? `<figcaption class="art-fig-cap">${U.escapeHtml(im.cap)}</figcaption>` : "";
      return `
        <figure class="${cls}" data-img-mode="${U.escapeHtml(im.mode)}">
          <button type="button" class="article-inline-img-wrap art-fig-btn" data-art-lb-idx="${im.lbIdx}" aria-label="${U.escapeHtml(edUi.zoomHint)}">
            <img src="${U.escapeHtml(im.src)}" class="inline-photo" loading="lazy" decoding="async" width="640" height="400" alt="${U.escapeHtml(im.cap || titleFallback)}" />
            ${U.watermarkImgHtml(im.rawSrc, im.isClean)}
            <span class="art-zoom-badge" aria-hidden="true">🔍</span>
          </button>
          ${capHtml}
        </figure>`;
    };

    const renderStoryRow = (im, textBlocks, rev) => {
      const capHtml = im.cap ? `<figcaption class="art-fig-cap">${U.escapeHtml(im.cap)}</figcaption>` : "";
      const modeCls = `is-mode-${im.mode || "auto"}`;
      return `
        <div class="art-story-row ${modeCls}${rev ? " is-rev" : ""}" data-img-mode="${U.escapeHtml(im.mode || "auto")}">
          <div class="art-story-text">${textBlocks.map(b => b.html).join("")}</div>
          <figure class="art-fig art-story-media">
            <button type="button" class="article-inline-img-wrap art-fig-btn" data-art-lb-idx="${im.lbIdx}" aria-label="${U.escapeHtml(edUi.zoomHint)}">
              <img src="${U.escapeHtml(im.src)}" class="inline-photo" loading="lazy" decoding="async" width="540" height="360" alt="${U.escapeHtml(im.cap || titleFallback)}" />
              ${U.watermarkImgHtml(im.rawSrc, im.isClean)}
              <span class="art-zoom-badge" aria-hidden="true">🔍</span>
            </button>
            ${capHtml}
          </figure>
        </div>`;
    };

    // Step 2: Smart Proximity Pairing + Isolated CSS Grid Story Rows (ZERO floats!)
    const out = [];
    let rowFlip = 0;
    let bi = 0;
    const isFlowText = (b) => b && (b.type === "p" || b.type === "ul");
    const isSideEligible = (b) => b && b.type === "imgGroup" && b.imgs.length === 1 && (b.imgs[0].mode === "auto" || b.imgs[0].mode === "side" || b.imgs[0].mode === "small");

    while (bi < blocks.length) {
      const cur = blocks[bi];
      if (cur.type !== "imgGroup") {
        out.push(cur.html);
        bi++;
        continue;
      }
      if (cur.imgs.length > 1) {
        out.push(renderMosaicHtml(cur.imgs));
        bi++;
        continue;
      }
      const im = cur.imgs[0];
      if (im.mode === "wide" || im.mode === "center") {
        out.push(renderStandaloneFig(im));
        bi++;
        continue;
      }

      // Smart Proximity Pairing: if another single image follows after a short text (< 220 chars),
      // emit the short text at FULL reading width, then display both photos together in a 2-col Bento Pair!
      let tEnd = bi + 1;
      let betweenLen = 0;
      const betweenText = [];
      while (tEnd < blocks.length && isFlowText(blocks[tEnd]) && betweenText.length < 2) {
        betweenText.push(blocks[tEnd]);
        betweenLen += blocks[tEnd].rawLen || 0;
        tEnd++;
      }
      if (betweenText.length > 0 && betweenLen < 220 && tEnd < blocks.length && isSideEligible(blocks[tEnd])) {
        betweenText.forEach(tb => out.push(tb.html));
        out.push(renderMosaicHtml([im, blocks[tEnd].imgs[0]]));
        bi = tEnd + 1;
        continue;
      }

      // Isolated CSS Grid Story Row: pair this photo cleanly with its following paragraph(s) (never floats!)
      if (betweenText.length > 0) {
        const pairTexts = [betweenText[0]];
        let stepAdv = 2;
        if (betweenText.length === 2 && (betweenText[0].rawLen || 0) < 150) {
          pairTexts.push(betweenText[1]);
          stepAdv = 3;
        }
        out.push(renderStoryRow(im, pairTexts, rowFlip % 2 === 1));
        rowFlip++;
        bi += stepAdv;
        continue;
      }

      // Trailing single image with no following paragraph: clean centered/wide figure
      out.push(renderStandaloneFig(im, im.mode === "small" ? "art-fig art-fig-small" : "art-fig art-fig-center"));
      bi++;
    }

    return out.join("");
  }

  function classifyArticleMedia(bodyEl, layoutMode) {
    if (!bodyEl) return;
    const heroEl = bodyEl.querySelector(".art-hero");
    const heroImg = heroEl ? heroEl.querySelector(".art-hero-img") : null;
    const applyHeroRatio = () => {
      if (!heroEl || !heroImg || !heroImg.naturalWidth || !heroImg.naturalHeight) return;
      const ar = heroImg.naturalWidth / heroImg.naturalHeight;
      if (layoutMode === "event" || (layoutMode === "auto" && ar < 0.88)) {
        heroEl.classList.add("is-split-hero");
        heroEl.classList.remove("is-wide-hero");
      } else {
        heroEl.classList.add("is-wide-hero");
        heroEl.classList.remove("is-split-hero");
        if (ar < 1.12) heroEl.classList.add("is-contained-cover");
      }
    };
    if (heroImg) {
      if (heroImg.complete && heroImg.naturalWidth) applyHeroRatio();
      else heroImg.addEventListener("load", applyHeroRatio, { once: true });
    }

    // Classify Story Rows by natural image aspect ratio (zero floats!)
    bodyEl.querySelectorAll(".art-story-row").forEach((row) => {
      const img = row.querySelector("img.inline-photo");
      if (!img) return;
      const applyRowRatio = () => {
        if (!img.naturalWidth || !img.naturalHeight) return;
        const ar = img.naturalWidth / img.naturalHeight;
        const mode = row.dataset.imgMode || "auto";
        row.classList.remove("is-promoted-wide", "is-portrait-poster");
        if (mode === "auto" && ar > 1.42) {
          row.classList.add("is-promoted-wide");
        } else if (ar < 0.82) {
          row.classList.add("is-portrait-poster");
        }
      };
      if (img.complete && img.naturalWidth) applyRowRatio();
      else img.addEventListener("load", applyRowRatio, { once: true });
    });
  }

  function applyArticleFontStepClass(bodyEl) {
    if (!bodyEl) return;
    bodyEl.classList.remove("art-fs-sm", "art-fs-lg", "art-fs-xl");
    if (_articleFontStep === -1) bodyEl.classList.add("art-fs-sm");
    else if (_articleFontStep === 1) bodyEl.classList.add("art-fs-lg");
    else if (_articleFontStep >= 2) bodyEl.classList.add("art-fs-xl");
  }

  function openArticleDetail(id, draftPreviewObj) {
    const isDraftPreview = Boolean(draftPreviewObj && typeof draftPreviewObj === "object");
    if (!isDraftPreview && !isModalAllowedByVisibility("modal-article")) return;
    const allSorted = isDraftPreview ? [] : getSortedNews();
    const curIdx = isDraftPreview ? -1 : allSorted.findIndex(n => n.id === id);
    const item = isDraftPreview ? draftPreviewObj : (curIdx >= 0 ? allSorted[curIdx] : null);
    if (!item) return;
    if ((currentLang === "fa" || currentLang === "ps") && U && typeof U.translateOneLang === "function" && item.body && typeof item.body === "object" && !item.body[currentLang]) {
      const srcL = item.body.ar ? "ar" : (item.body.en ? "en" : "nb");
      const srcB = String(item.body[srcL] || "").trim();
      const bKey = `artbody::${currentLang}::${item.id}`;
      if (srcB && !_afghanLiveCache[bKey]) {
        _afghanLiveCache[bKey] = "pending";
        U.translateOneLang(srcB, srcL, currentLang).then(r => {
          if (r && r.ok && r.text && r.text.trim()) {
            _afghanLiveCache[bKey] = r.text.trim();
            item.body[currentLang] = r.text.trim();
            try { S.save(true); } catch {}
            if (activeArticleId === item.id) openArticleDetail(item.id);
          } else {
            delete _afghanLiveCache[bKey];
          }
        }).catch(() => { delete _afghanLiveCache[bKey]; });
      }
    }
    activeArticleId = id;
    const titleEl = document.getElementById("article-modal-title");
    const bodyEl = document.getElementById("article-modal-body");
    const titleStr = U.pickLang(item.title, currentLang) || "Nor Kultursenter";
    const excerptStr = String(U.pickLang(item.excerpt, currentLang) || "").trim();
    const rawBodyStr = String(U.pickLang(item.body, currentLang) || "").trim();
    if (titleEl) titleEl.textContent = titleStr;

    const edUi = getArticleEdUi();
    const layoutMode = ["auto", "report", "event", "album"].includes(String(item.layoutMode || "")) ? String(item.layoutMode) : "auto";
    const coverSrc = safeImg(item.image, "images/mosque-exterior.jpg");
    const inlines = Array.isArray(item.inlineImages) ? item.inlineImages.filter(Boolean) : [];
    const totalPhotos = 1 + inlines.length;
    const readMin = estimateArticleReadMin(item);

    // Ordered photo list for native #modal-gallery-lightbox (index 0 = cover, 1..N = inline photos)
    const photoList = [{ src: coverSrc, cleanWatermark: !!item.cleanWatermark, caption: titleStr }];

    // Album-first mode puts all inline photos in a top Bento Mosaic right after Lead Deck!
    let topAlbumHtml = "";
    const useTopAlbum = layoutMode === "album" && inlines.length >= 2;
    if (useTopAlbum) {
      const albumObjs = inlines.map((src, idx) => {
        const cleanSrc = U.safeMediaUrl ? U.safeMediaUrl(src) : src;
        const isClean = Array.isArray(item.inlineCleanFlags) && !!item.inlineCleanFlags[idx];
        const lbIdx = photoList.length;
        photoList.push({ src: cleanSrc, cleanWatermark: isClean, caption: titleStr });
        return { src: cleanSrc, rawSrc: src, isClean, lbIdx };
      });
      const visAlb = albumObjs.length > 4 ? albumObjs.slice(0, 4) : albumObjs;
      const extraAlb = Math.max(0, albumObjs.length - 4);
      const albCls = albumObjs.length === 2 ? "is-count-2" : (albumObjs.length === 3 ? "is-count-3" : "is-count-4");
      topAlbumHtml = `<div class="article-img-grid art-mosaic art-top-album ${albCls}">${visAlb.map((im, idx) => `
        <button type="button" class="article-inline-img-wrap art-mosaic-tile${idx === 0 && albumObjs.length === 3 ? " is-lead-tile" : ""}" data-art-lb-idx="${im.lbIdx}" aria-label="${U.escapeHtml(edUi.zoomHint)}">
          <img src="${U.escapeHtml(im.src)}" class="inline-photo" loading="lazy" decoding="async" width="520" height="390" alt="${U.escapeHtml(titleStr)}" />
          ${U.watermarkImgHtml(im.rawSrc, im.isClean)}
          ${extraAlb > 0 && idx === 3 ? `<span class="art-mosaic-more">${U.escapeHtml(edUi.morePhotos(extraAlb))}</span>` : `<span class="art-zoom-badge" aria-hidden="true">🔍</span>`}
        </button>`).join("")}</div>`;
    }

    const showLeadDeck = Boolean(excerptStr && rawBodyStr && excerptStr !== titleStr);
    const bodyHtml = renderArticleBodyWithInlineImages(item, {
      photoList,
      skipLeadingText: showLeadDeck ? excerptStr : "",
      omitTrailingInlines: useTopAlbum
    });
    _activeArticlePhotos = photoList;

    const pdfBlock = item.pdfUrl ? `
      <div class="nks-p-032 art-pdf-card">
        <span>📄 <strong>${U.escapeHtml(item.pdfName || "Attachment.pdf")}</strong></span>
        <div class="nks-p-033">
          <a href="${safeHref(item.pdfUrl, true)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(U.tMain("downloadPdf"))}</a>
          <a href="${safeHref(item.pdfUrl, true)}" download="${U.escapeHtml(item.pdfName || "document.pdf")}" class="btn btn-primary btn-sm">⬇️ PDF</a>
        </div>
      </div>` : "";

    // Prev / Next navigation cards
    const prevItem = curIdx > 0 ? allSorted[curIdx - 1] : null;
    const nextItem = (curIdx >= 0 && curIdx < allSorted.length - 1) ? allSorted[curIdx + 1] : null;
    const buildNavBtn = (navIt, dirCls, lbl) => {
      if (!navIt) return `<div class="art-nav-spacer" aria-hidden="true"></div>`;
      const nt = U.pickLang(navIt.title, currentLang) || "—";
      const ni = safeImg(navIt.image, "images/mosque-exterior.jpg");
      return `
        <button type="button" class="art-nav-card ${dirCls}" data-open-article="${navIt.id}">
          <img src="${U.escapeHtml(ni)}" class="art-nav-thumb" alt="" width="64" height="48" loading="lazy" decoding="async" />
          <span class="art-nav-copy">
            <span class="art-nav-lbl">${U.escapeHtml(lbl)}</span>
            <strong class="art-nav-title">${U.escapeHtml(nt)}</strong>
          </span>
        </button>`;
    };
    const prevNextHtml = (prevItem || nextItem)
      ? `<nav class="art-prev-next" aria-label="${U.escapeHtml(U.tMain("navNews"))}">${buildNavBtn(prevItem, "is-prev", edUi.prevArt)}${buildNavBtn(nextItem, "is-next", edUi.nextArt)}</nav>`
      : "";

    const initHeroCls = layoutMode === "event" ? "is-split-hero" : "is-wide-hero";
    const splitSideHtml = `
      <div class="art-hero-copy">
        <span class="board-role-badge">${U.escapeHtml(getCategoryLabel(item.category))}</span>
        <h2 class="art-hero-headline">${U.escapeHtml(titleStr)}</h2>
        ${excerptStr ? `<p class="art-hero-lead">${U.escapeHtml(excerptStr)}</p>` : ""}
        <div class="art-hero-meta-row">
          <span class="date-with-ico"><img src="images/icon-calendar.png?v=12.84" class="date-ico-inline" alt="" width="15" height="15" loading="lazy" decoding="async" /><span dir="ltr">${U.escapeHtml(item.date)}</span></span>
          <button type="button" class="btn btn-outline btn-sm" data-ics-article="${item.id}">${calIconImgHtml()} <span>${U.escapeHtml(edUi.addCal)}</span></button>
        </div>
      </div>`;

    if (bodyEl) {
      bodyEl.innerHTML = `
        <div class="art-read-progress-track" aria-hidden="true"><div class="art-read-progress-fill" id="art-read-progress-fill"></div></div>
        <div class="art-comfort-bar">
          <div class="art-meta-chips">
            <span class="board-role-badge">${U.escapeHtml(getCategoryLabel(item.category))}</span>
            ${(item.date && /^\d{4}-\d{2}-\d{2}$/.test(String(item.date)) && String(item.date) > (typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : new Date().toISOString().slice(0, 10))) ? `<span class="news-upcoming-pill">🗓️ ${U.escapeHtml(edUi.upcoming)}</span>` : ""}
            <span class="date-with-ico"><img src="images/icon-calendar.png?v=12.84" class="date-ico-inline" alt="" width="15" height="15" loading="lazy" decoding="async" /><span dir="ltr">${U.escapeHtml(item.date)}</span></span>
            <span class="art-meta-pill">⏱ ${U.escapeHtml(edUi.minRead(readMin))}</span>
            ${totalPhotos > 1 ? `<button type="button" class="art-meta-pill is-clickable" data-art-lb-idx="0">📷 ${U.escapeHtml(edUi.photos(totalPhotos))}</button>` : ""}
          </div>
          <div class="art-comfort-acts">
            <button type="button" class="art-comfort-btn is-card-btn" id="btn-art-card-png" title="${U.escapeHtml(edUi.cardPng)}" aria-label="${U.escapeHtml(edUi.cardPng)}"><img src="images/icon-ui-card-png-3d.webp?v=12.84" class="nks-ico-3d-ui is-png-sm" alt="" width="16" height="16" loading="lazy" decoding="async" /> <span>${U.escapeHtml(edUi.cardPng)}</span></button>
            <button type="button" class="art-comfort-btn" id="btn-art-fs-dec" title="${U.escapeHtml(edUi.fontDec)}" aria-label="${U.escapeHtml(edUi.fontDec)}">A-</button>
            <button type="button" class="art-comfort-btn" id="btn-art-fs-inc" title="${U.escapeHtml(edUi.fontInc)}" aria-label="${U.escapeHtml(edUi.fontInc)}">A+</button>
            <button type="button" class="art-comfort-btn" id="btn-art-copy-link" title="${U.escapeHtml(edUi.copyLink)}" aria-label="${U.escapeHtml(edUi.copyLink)}">🔗</button>
          </div>
        </div>

        <div class="art-hero ${initHeroCls}">
          <button type="button" class="article-inline-img-wrap art-hero-media" data-art-lb-idx="0" aria-label="${U.escapeHtml(edUi.zoomHint)}">
            <img src="${U.escapeHtml(coverSrc)}" class="inline-photo art-hero-img" width="760" height="440" alt="${U.escapeHtml(titleStr)}" loading="eager" decoding="async" />
            ${U.watermarkImgHtml(item.image || "images/mosque-exterior.jpg", item.cleanWatermark)}
            <span class="art-zoom-badge" aria-hidden="true">🔍</span>
          </button>
          ${splitSideHtml}
        </div>

        ${showLeadDeck ? `<div class="art-lead-deck">${U.escapeHtml(excerptStr)}</div>` : ""}
        ${topAlbumHtml}
        <div class="article-content-block is-editorial">${bodyHtml}</div>
        ${pdfBlock}
        ${prevNextHtml}
      `;

      applyArticleFontStepClass(bodyEl);
      classifyArticleMedia(bodyEl, layoutMode);
      bodyEl.scrollTop = 0;

      // Bind lightweight reading progress bar once on #article-modal-body (passive + rAF, zero thrash!)
      if (bodyEl.dataset.readProgBound !== "1") {
        bodyEl.dataset.readProgBound = "1";
        let progRaf = 0;
        bodyEl.addEventListener("scroll", () => {
          if (progRaf) return;
          progRaf = requestAnimationFrame(() => {
            progRaf = 0;
            const fill = document.getElementById("art-read-progress-fill");
            if (!fill) return;
            const maxSc = Math.max(1, bodyEl.scrollHeight - bodyEl.clientHeight);
            const pct = Math.max(0, Math.min(1, bodyEl.scrollTop / maxSc));
            fill.style.transform = `scaleX(${pct.toFixed(4)})`;
          });
        }, { passive: true });
      }

      document.getElementById("btn-art-fs-dec")?.addEventListener("click", () => {
        _articleFontStep = Math.max(-1, _articleFontStep - 1);
        try { localStorage.setItem("nks_art_fs_v1", String(_articleFontStep)); } catch {}
        applyArticleFontStepClass(bodyEl);
      });
      document.getElementById("btn-art-fs-inc")?.addEventListener("click", () => {
        _articleFontStep = Math.min(2, _articleFontStep + 1);
        try { localStorage.setItem("nks_art_fs_v1", String(_articleFontStep)); } catch {}
        applyArticleFontStepClass(bodyEl);
      });
      document.getElementById("btn-art-copy-link")?.addEventListener("click", async () => {
        const directUrl = `${getSiteOriginUrl()}?open=news&id=${encodeURIComponent(item.id)}`;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(directUrl);
          } else {
            const ta = document.createElement("textarea");
            ta.value = directUrl; document.body.appendChild(ta); ta.select();
            document.execCommand("copy"); ta.remove();
          }
          if (typeof nksShowToast === "function") nksShowToast(edUi.copied, "success", 2200);
        } catch {}
      });
      document.getElementById("btn-art-card-png")?.addEventListener("click", async () => {
        try {
          if (!window.NKS_LUXURY_CARD || typeof window.NKS_LUXURY_CARD.share !== "function") return;
          const cleanBodySum = rawBodyStr.replace(/\[IMG\d+[^\]]*\]/gi, " ").replace(/\s+/g, " ").trim();
          const cardMsg = excerptStr || cleanBodySum.slice(0, 220);
          await window.NKS_LUXURY_CARD.share({
            isNews: true,
            filePrefix: "News",
            lang: currentLang,
            isRtl: isRtlLangCode(currentLang),
            title: titleStr,
            message: cardMsg,
            badge: getCategoryLabel(item.category),
            date: item.date || "",
            photoUrl: coverSrc,
            logoUrl: getBrandLogoUrl(),
            brandName: U.tMain("footerOrgName") || "Nor Kultursenter"
          });
        } catch {}
      });
    }
    const modal = document.getElementById("modal-article");
    if (modal) {
      modal.classList.toggle("is-cms-preview", isDraftPreview);
      modal.classList.add("open");
    }
  }

  window.NKS_PREVIEW_ARTICLE_DRAFT = function (draftObj) {
    if (!draftObj || typeof draftObj !== "object") return;
    openArticleDetail(draftObj.id || "draft_preview", draftObj);
  };

  function printArticleById(id, forcePdf) {
    const item = (S.get().news || []).find(n => n.id === id);
    if (!item) return;
    const titleStr = U.pickLang(item.title, currentLang);
    const coverSrc = safeImg(item.image, "images/mosque-exterior.jpg");
    const directUrl = `${getSiteOriginUrl()}?open=news&id=${encodeURIComponent(item.id)}`;
    const bodyHtml = `
      <h1 class="nks-u-24">${U.escapeHtml(titleStr)}</h1>
      <div class="nks-p-036">${renderArticleBodyWithInlineImages(item, { isPrint: true, includeCover: true, coverSrc, coverClean: item.cleanWatermark })}</div>
    `;
    const artPrintHtml = buildPrintLayoutHtml({
      title: U.tMain("footerOrgName"),
      metaRightHtml: `<div><strong>${U.escapeHtml(getCategoryLabel(item.category))}</strong></div><div dir="ltr">${U.escapeHtml(item.date || "")}</div>`,
      bodyHtml,
      directUrl
    });
    printOrMobilePdf(artPrintHtml, `NKS-Article-${item.date || "news"}.pdf`, U.tMain("footerOrgName"), { directUrl, shareTitle: titleStr, forcePdf: !!forcePdf });
  }

  // =========================================================================
  // 9. SINGLE-PAGE A4 MONTHLY PRAYER TIMETABLE (With Logo & Month Info)
  // =========================================================================
  const RAMADAN_BTN_9 = {"nb": "Ramadan-bønnetabell", "en": "Ramadan Timetable", "ar": "إمساكية رمضان", "so": "Jadwalka Ramadaan", "tr": "Ramazan İmsakiyesi", "ku": "Îmsakiyeya Remezanê", "ur": "رمضان اوقاتِ نماز", "fa": "تقویم ماه رمضان", "ps": "د رمضان مهالوېش"};

  function isRamadanTimetableActive() {
    const rt = (S.get().settings && S.get().settings.ramadanTimetable) || {};
    return !!(rt.enabled && typeof rt.startDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rt.startDate.trim()));
  }

  const RAMADAN_IFTAR_BADGE_9 = {"nb": "Iftar", "en": "Iftar", "ar": "الإفطار", "so": "Afur", "tr": "İftar", "ku": "Fitar", "ur": "افطار", "fa": "افطار", "ps": "روژه ماتی"};

  function isTodayInRamadanMonth(todayIso, dateObj) {
    const rt = (S.get().settings && S.get().settings.ramadanTimetable) || {};
    if (typeof rt.startDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rt.startDate.trim())) {
      const [sy, sm, sd] = rt.startDate.trim().split("-").map(Number);
      const iso = todayIso || getTodayHarstadISO();
      const [ty, tm, td] = String(iso || "").split("-").map(Number);
      if (sy && ty) {
        const diff = Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(sy, sm - 1, sd)) / 86400000);
        const days = Number(rt.days) === 29 ? 29 : 30;
        return diff >= 0 && diff < days;
      }
    }
    try {
      const base = dateObj instanceof Date ? dateObj : new Date();
      const shifted = new Date(base.getTime() + getHijriOffsetDays() * 86400000);
      const mStr = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", { timeZone: "Europe/Oslo", month: "numeric" }).format(shifted);
      return parseInt(mStr, 10) === 9;
    } catch {
      return false;
    }
  }

  const RAMADAN_LIVE_9 = {"nb": {"day": "Ramadan dag {d}", "toIftar": "Til Iftar (Maghrib)", "toSuhoor": "Til Fajr / Suhoor", "mubarak": "Ramadan Mubarak!", "eidTitle": "Eid Mubarak!", "cta": "Ramadan-bønnetabell", "studioTitle": "Hilsenkort-studio (Ramadan & Eid)", "studioBtn": "Lag hilsenkort (PNG)"}, "en": {"day": "Ramadan Day {d}", "toIftar": "Until Iftar (Maghrib)", "toSuhoor": "Until Fajr / Suhoor", "mubarak": "Ramadan Mubarak!", "eidTitle": "Eid Mubarak!", "cta": "Ramadan Timetable", "studioTitle": "Greeting Card Studio (Ramadan & Eid)", "studioBtn": "Create Greeting Card (PNG)"}, "ar": {"day": "اليوم {d} من رمضان", "toIftar": "المتبقي للإفطار (المغرب)", "toSuhoor": "المتبقي للسحور (الفجر)", "mubarak": "رمضان مبارك!", "eidTitle": "عيدكم مبارك!", "cta": "إمساكية رمضان", "studioTitle": "استوديو بطاقات التهنئة (رمضان والعيد)", "studioBtn": "تصميم بطاقة تهنئة (PNG)"}, "so": {"day": "Ramadaan Maalinta {d}", "toIftar": "Ilaa Afurka (Maghrib)", "toSuhoor": "Ilaa Suxuurta (Fajr)", "mubarak": "Ramadaan Mubaarak!", "eidTitle": "Ciid Mubaarak!", "cta": "Jadwalka Ramadaan", "studioTitle": "Sameynta Kaarka Hambalyada (Ramadaan & Ciid)", "studioBtn": "Samee Kaar Hambalyo (PNG)"}, "tr": {"day": "Ramazan {d}. Gün", "toIftar": "İftara Kalan (Akşam)", "toSuhoor": "Sahura Kalan (Fecir)", "mubarak": "Ramazan Mübarek!", "eidTitle": "Bayramınız Mübarek!", "cta": "Ramazan İmsakiyesi", "studioTitle": "Tebrik Kartı Stüdyosu (Ramazan & Bayram)", "studioBtn": "Tebrik Kartı Oluştur (PNG)"}, "ku": {"day": "Roja {d} a Remezanê", "toIftar": "Heta Fitarê (Mexrîb)", "toSuhoor": "Heta Paşîvê (Fecr)", "mubarak": "Remezana we pîroz be!", "eidTitle": "Cejna we pîroz be!", "cta": "Îmsakiyeya Remezanê", "studioTitle": "Studyoya Kartên Pîrozbahiyê (Remezan & Cejn)", "studioBtn": "Karta Pîrozbahiyê Çêke (PNG)"}, "ur": {"day": "رمضان دن {d}", "toIftar": "افطار (مغرب) میں باقی", "toSuhoor": "سحری (فجر) میں باقی", "mubarak": "رمضان مبارک!", "eidTitle": "عید مبارک!", "cta": "رمضان کیلنڈر", "studioTitle": "مبارکباد کارڈ اسٹوڈیو (رمضان اور عید)", "studioBtn": "مبارکباد کارڈ بنائیں (PNG)"}, "fa": {"day": "روز {d} رمضان", "toIftar": "مانده تا افطار (مغرب)", "toSuhoor": "مانده تا سحری (فجر)", "mubarak": "رمضان مبارک!", "eidTitle": "عید مبارک!", "cta": "جدول رمضان", "studioTitle": "استودیو کارت تبریک (رمضان و عید)", "studioBtn": "ساخت کارت تبریک (PNG)"}, "ps": {"day": "د رمضان {d} ورځ", "toIftar": "تر روژه ماتي (ماښام)", "toSuhoor": "تر پېشلمي (سهار)", "mubarak": "رمضان مو مبارک شه!", "eidTitle": "اختر مو مبارک شه!", "cta": "د رمضان مهالوېش", "studioTitle": "د مبارکۍ کارت سټوډیو (رمضان او اختر)", "studioBtn": "د مبارکۍ کارت جوړول (PNG)"}};

  function isTodayInHijriNewYearWindow(overrideParts) {
    try {
      let m = 0, d = 0;
      if (overrideParts && Number.isFinite(overrideParts.month) && Number.isFinite(overrideParts.day)) {
        m = overrideParts.month; d = overrideParts.day;
      } else {
        const now = new Date();
        for (const cal of ["en-u-ca-islamic-umalqura-nu-latn", "en-u-ca-islamic-civil-nu-latn"]) {
          try {
            const parts = new Intl.DateTimeFormat(cal, { timeZone: "Europe/Oslo", month: "numeric", day: "numeric" }).formatToParts(now);
            const pm = parseInt((parts.find(p => p.type === "month") || {}).value, 10);
            const pd = parseInt((parts.find(p => p.type === "day") || {}).value, 10);
            if (Number.isFinite(pm) && Number.isFinite(pd)) { m = pm; d = pd; break; }
          } catch {}
        }
      }
      // Strict 3-day Hijri New Year boundary window: T-1 (29/30 Dhul Hijjah), Day (1 Muharram), T+1 (2 Muharram); T+2 (3 Muharram) -> false!
      return (m === 12 && d >= 29) || (m === 1 && (d === 1 || d === 2));
    } catch { return false; }
  }

  function getTodayHijriMonthDay(overrideParts) {
    if (overrideParts && Number.isFinite(overrideParts.month) && Number.isFinite(overrideParts.day)) {
      return { month: overrideParts.month, day: overrideParts.day };
    }
    const now = new Date();
    for (const cal of ["en-u-ca-islamic-umalqura-nu-latn", "en-u-ca-islamic-civil-nu-latn"]) {
      try {
        const parts = new Intl.DateTimeFormat(cal, { timeZone: "Europe/Oslo", month: "numeric", day: "numeric" }).formatToParts(now);
        const pm = parseInt((parts.find(p => p.type === "month") || {}).value, 10);
        const pd = parseInt((parts.find(p => p.type === "day") || {}).value, 10);
        if (Number.isFinite(pm) && Number.isFinite(pd)) return { month: pm, day: pd };
      } catch {}
    }
    return { month: 0, day: 0 };
  }
  function isTodayInIsraWindow(overrideParts) {
    try {
      const { month, day } = getTodayHijriMonthDay(overrideParts);
      // 26 Rajab (T-1), 27 Rajab (Day), 28 Rajab (T+1); 29 Rajab -> false!
      return month === 7 && (day === 26 || day === 27 || day === 28);
    } catch { return false; }
  }
  function isTodayInShabanWindow(overrideParts) {
    try {
      const { month, day } = getTodayHijriMonthDay(overrideParts);
      // 14 Sha'ban (T-1), 15 Sha'ban (Day), 16 Sha'ban (T+1); 17 Sha'ban -> false!
      return month === 8 && (day === 14 || day === 15 || day === 16);
    } catch { return false; }
  }
  function isTodayInMawlidWindow(overrideParts) {
    try {
      const { month, day } = getTodayHijriMonthDay(overrideParts);
      // 11 Rabi' al-Awwal (T-1), 12 Rabi' al-Awwal (Day), 13 Rabi' al-Awwal (T+1); 14 -> false!
      return month === 3 && (day === 11 || day === 12 || day === 13);
    } catch { return false; }
  }
  function isTodayInAdhaWindow(overrideParts) {
    try {
      const { month, day } = getTodayHijriMonthDay(overrideParts);
      // 9 Dhul Hijjah (Arafah) through 13 Dhul Hijjah (4th day Eid al-Adha); 14 -> false!
      return month === 12 && (day >= 9 && day <= 13);
    } catch { return false; }
  }
  function isTodayInAshuraWindow(overrideParts) {
    try {
      const { month, day } = getTodayHijriMonthDay(overrideParts);
      // 9 Muharram (Tasu'a), 10 Muharram (Ashura), 11 Muharram (T+1); 12 -> false!
      return month === 1 && (day === 9 || day === 10 || day === 11);
    } catch { return false; }
  }

  function resolveYearRoundAutoTheme(rt, simCtx) {
    const hOv = (simCtx && simCtx.hijri) ? simCtx.hijri : null;
    const isoNow = (simCtx && simCtx.isoDate) ? simCtx.isoDate : getTodayHarstadISO();
    if (rt.autoScheduleHijri === true && isTodayInHijriNewYearWindow(hOv)) {
      return {
        theme: ["hijri_madinah_olive", "hijri_samarkand_turquoise", "hijri_quds_sandstone"].includes(rt.autoHijriTheme) ? rt.autoHijriTheme : "hijri_madinah_olive",
        tier: 2, reason: "auto_hijri"
      };
    }
    if (rt.autoScheduleAshura === true && isTodayInAshuraWindow(hOv)) {
      return {
        theme: ["ashura_obsidian_bronze", "ashura_dusk_slate", "ashura_parchment_calm"].includes(rt.autoAshuraTheme) ? rt.autoAshuraTheme : "ashura_obsidian_bronze",
        tier: 2, reason: "auto_ashura"
      };
    }
    if (rt.autoScheduleMawlid === true && isTodayInMawlidWindow(hOv)) {
      return {
        theme: ["mawlid_rawdah_emerald", "mawlid_nur_amber", "mawlid_madinah_pearl"].includes(rt.autoMawlidTheme) ? rt.autoMawlidTheme : "mawlid_rawdah_emerald",
        tier: 2, reason: "auto_mawlid"
      };
    }
    if (rt.autoScheduleIsra === true && isTodayInIsraWindow(hOv)) {
      return {
        theme: ["isra_aqsa_celestial", "isra_miraj_sapphire", "isra_rock_pearl"].includes(rt.autoIsraTheme) ? rt.autoIsraTheme : "isra_aqsa_celestial",
        tier: 2, reason: "auto_isra"
      };
    }
    if (rt.autoScheduleShaban === true && isTodayInShabanWindow(hOv)) {
      return {
        theme: ["shaban_badr_silver", "shaban_breeze_jade", "shaban_moonlight_silk"].includes(rt.autoShabanTheme) ? rt.autoShabanTheme : "shaban_badr_silver",
        tier: 2, reason: "auto_shaban"
      };
    }
    if (rt.autoScheduleAdha === true && isTodayInAdhaWindow(hOv)) {
      return {
        theme: ["eid_adha_gold", "eid_adha_kiswah", "eid_adha_arafah_pearl"].includes(rt.autoAdhaTheme) ? rt.autoAdhaTheme : "eid_adha_kiswah",
        tier: 2, reason: "auto_adha"
      };
    }
    if (rt.autoNordlysWinter === true) {
      const mmddNow = String(isoNow || "").slice(5, 10);
      const inCivicNow = (mmddNow === "12-31" || mmddNow === "01-01" || mmddNow === "01-02" || mmddNow === "05-16" || mmddNow === "05-17" || mmddNow === "05-18");
      const inPolarNight = (mmddNow >= "11-15" || mmddNow <= "01-31");
      if (inPolarNight && !inCivicNow) return { theme: "nordlys_winter", tier: 4, reason: "auto_nordlys" };
    }
    return { theme: "off", tier: 0, reason: "standard" };
  }

  function resolveActiveRamadanSiteTheme(rt, simCtx) {
    const ALL_SEASON_THEMES = ["navy_royal", "emerald_light", "pearl_gold", "alhambra_ruby", "damascus_lapis", "mamluk_bronze", "sage_zellige", "eid_emerald", "eid_amethyst", "eid_rosegold", "national_17mai", "national_17mai_gold", "national_17mai_ivory", "new_year_gold", "new_year_indigo", "new_year_pearl", "nordlys_winter", "eid_adha_gold", "hijri_madinah_olive", "hijri_samarkand_turquoise", "hijri_quds_sandstone", "isra_aqsa_celestial", "isra_miraj_sapphire", "isra_rock_pearl", "shaban_badr_silver", "shaban_breeze_jade", "shaban_moonlight_silk", "mawlid_rawdah_emerald", "mawlid_nur_amber", "mawlid_madinah_pearl", "eid_adha_kiswah", "eid_adha_arafah_pearl", "ashura_obsidian_bronze", "ashura_dusk_slate", "ashura_parchment_calm"];
    const rawTh = ALL_SEASON_THEMES.includes(rt.siteTheme) ? rt.siteTheme : "off";
    if (rawTh === "off") {
      return resolveYearRoundAutoTheme(rt, simCtx).theme;
    }
    // Civic themes (17. mai / New Year) and Year-round Pure Color Palette Mode activate immediately!
    if (rawTh.startsWith("national_17mai") || rawTh.startsWith("new_year_") || rawTh.startsWith("hijri_") || rawTh.startsWith("isra_") || rawTh.startsWith("shaban_") || rawTh.startsWith("mawlid_") || rawTh.startsWith("ashura_") || rawTh.startsWith("eid_adha_") || rawTh === "nordlys_winter") return rawTh;
    if (rt.siteThemePurePalette === true) return rawTh;
    if (rt.autoScheduleTheme === true && typeof rt.startDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rt.startDate.trim())) {
      const todayIso = (simCtx && simCtx.isoDate) ? simCtx.isoDate : getTodayHarstadISO();
      const [sy, sm, sd] = rt.startDate.trim().split("-").map(Number);
      const [ty, tm, td] = todayIso.split("-").map(Number);
      const diff = Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(sy, sm - 1, sd)) / 86400000);
      const days = Number(rt.days) === 29 ? 29 : 30;
      const bef = Number.isFinite(Number(rt.autoDaysBefore)) ? Math.max(0, Math.min(14, Number(rt.autoDaysBefore))) : 3;
      const aft = Number.isFinite(Number(rt.autoDaysAfter)) ? Math.max(0, Math.min(14, Number(rt.autoDaysAfter))) : 4;
      if (diff >= days && diff < (days + aft)) {
        return rt.autoSwitchToEid !== false ? (rawTh.startsWith("eid_") ? rawTh : "eid_emerald") : rawTh;
      }
      // v12.84 Audit Fix: Outside Ramadan/Eid window, seamlessly fall through to year-round Islamic/Nordlys auto-schedules!
      if (diff < -bef || diff >= (days + aft)) {
        return resolveYearRoundAutoTheme(rt, simCtx).theme;
      }
      return rawTh.startsWith("eid_") ? "navy_royal" : rawTh;
    }
    return rawTh;
  }

  window.NKS_SIMULATE_SEASON_DATE = function (rtInput, opts) {
    const rt = (rtInput && typeof rtInput === "object") ? rtInput : getEffectiveRamadanSettings();
    const vis = (S.get().visibility) || {};
    const o = opts || {};
    const isoDate = (typeof o.isoDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(o.isoDate)) ? o.isoDate : getTodayHarstadISO();
    let hParts = null;
    if (Number.isFinite(Number(o.hijriMonth)) && Number.isFinite(Number(o.hijriDay)) && Number(o.hijriMonth) >= 1 && Number(o.hijriMonth) <= 12) {
      hParts = { month: Number(o.hijriMonth), day: Number(o.hijriDay) };
    } else {
      try {
        const [gy, gm, gd] = isoDate.split("-").map(Number);
        const hCalc = gregorianToHijri(gy, gm, gd);
        hParts = { month: hCalc.month, day: hCalc.day };
      } catch {
        hParts = getTodayHijriMonthDay();
      }
    }
    const simCtx = { isoDate, hijri: hParts };
    const simRt = o.ignoreManual === true ? { ...rt, siteTheme: "off" } : rt;
    const yrRes = resolveYearRoundAutoTheme(simRt, simCtx);
    const fullTheme = resolveActiveRamadanSiteTheme(simRt, simCtx);
    const autoCivic = (vis.autoCivicThemes !== false && fullTheme === "off") ? resolveAutoCivicTheme(isoDate) : "";
    let finalTheme = fullTheme !== "off" ? fullTheme : (autoCivic || "off");
    let tier = 0;
    let reason = "standard";
    if (fullTheme !== "off") {
      if (simRt.siteTheme && simRt.siteTheme !== "off" && yrRes.theme !== fullTheme) {
        tier = 1;
        reason = simRt.autoScheduleTheme === true ? "ramadan_eid_auto" : "manual_override";
      } else {
        tier = yrRes.tier || 2;
        reason = yrRes.reason || "auto_islamic";
      }
    } else if (autoCivic) {
      tier = 3;
      reason = autoCivic.startsWith("national_17mai") ? "auto_civic_17mai" : "auto_civic_newyear";
    }
    return { theme: finalTheme, tier, reason, isoDate, hijriMonth: hParts.month, hijriDay: hParts.day };
  };

  function getEffectiveRamadanSettings() {
    const base = (S.get().settings && S.get().settings.ramadanTimetable) || {};
    const ov = window.__NKS_TEMP_THEME_PREVIEW;
    if (ov && typeof ov === "object") {
      return { ...base, ...ov, autoScheduleTheme: false };
    }
    return base;
  }

  const THEME_DEFAULT_ICON_MAP = {"navy_royal":"3","emerald_light":"1","pearl_gold":"2","eid_emerald":"4","alhambra_ruby":"5","damascus_lapis":"6","mamluk_bronze":"7","sage_zellige":"8","eid_amethyst":"9","eid_rosegold":"10"};
  function ensureSeasonalThemeCss() {
    if (document.getElementById("nks-seasonal-css")) return;
    const lnk = document.createElement("link");
    lnk.id = "nks-seasonal-css";
    lnk.rel = "stylesheet";
    lnk.href = "css/nks-seasonal-themes.css?v=12.84";
    if (!document.getElementById("nks-callig-fonts-css")) {
      const cf = document.createElement("link");
      cf.id = "nks-callig-fonts-css";
      cf.rel = "stylesheet";
      cf.href = "https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=Cinzel+Decorative:wght@700&display=swap";
      document.head.appendChild(cf);
    }
    const ovLink = document.querySelector('link[href*="nks-overrides.css"]');
    if (ovLink && ovLink.parentNode) ovLink.parentNode.insertBefore(lnk, ovLink.nextSibling);
    else document.head.appendChild(lnk);
  }
  window.NKS_ENSURE_SEASONAL_CSS = ensureSeasonalThemeCss;

  function getAutoHijriNewYear() {
    try {
      const now = new Date();
      for (const cal of ["en-u-ca-islamic-umalqura-nu-latn", "en-u-ca-islamic-civil-nu-latn"]) {
        try {
          const parts = new Intl.DateTimeFormat(cal, { timeZone: "Europe/Oslo", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
          const y = parseInt((parts.find(p => p.type === "year") || {}).value, 10);
          const m = parseInt((parts.find(p => p.type === "month") || {}).value, 10);
          const d = parseInt((parts.find(p => p.type === "day") || {}).value, 10);
          if (Number.isFinite(y) && y >= 1440 && Number.isFinite(m)) {
            return (m === 1 && d <= 20) ? y : (y + 1);
          }
        } catch {}
      }
    } catch {}
    return 1449;
  }

  function getUpcomingHijriYear(rtOverride) {
    try {
      const rtCfg = (rtOverride && typeof rtOverride === "object") ? rtOverride : getEffectiveRamadanSettings();
      const raw = String((rtCfg && rtCfg.hijriNewYearYear) || "").trim();
      const num = parseInt(raw, 10);
      if (/^\d{4}$/.test(raw) && num >= 1400 && num <= 1600) return num;
    } catch {}
    return getAutoHijriNewYear();
  }

  function getAutoNewYearDisplayYear() {
    const todayDateObj = new Date();
    return todayDateObj.getMonth() === 11 ? (todayDateObj.getFullYear() + 1) : todayDateObj.getFullYear();
  }

  function getNewYearDisplayYear(rtOverride) {
    try {
      const rtCfg = (rtOverride && typeof rtOverride === "object") ? rtOverride : getEffectiveRamadanSettings();
      const raw = String((rtCfg && rtCfg.gregorianNewYearYear) || "").trim();
      const num = parseInt(raw, 10);
      if (/^\d{4}$/.test(raw) && num >= 2020 && num <= 2150) return num;
    } catch {}
    return getAutoNewYearDisplayYear();
  }

  function buildHijriYearMedallionHtml(yearNum, langCode) {
    const l = langCode || currentLang || "nb";
    const sfxMap = { ar: "هـ", ur: "ھ", ps: "هـ", fa: "ق", nb: "H", en: "AH", so: "H", tr: "H", ku: "H" };
    const sfx = sfxMap[l] || "H";
    const yrStr = String(yearNum || 1449);
    const isRtlL = ["ar", "ur", "fa", "ps"].includes(l);
    return `
      <span class="hym-star-halo" aria-hidden="true">
        <svg viewBox="0 0 100 100" class="hym-star-svg" focusable="false" aria-hidden="true">
          <polygon points="50,3 63,20 84,16 80,37 97,50 80,63 84,84 63,80 50,97 37,80 16,84 20,63 3,50 20,37 16,16 37,20" class="hym-star-outer" />
          <polygon points="50,12 61,25 77,23 75,39 88,50 75,61 77,77 61,75 50,88 39,75 23,77 25,61 12,50 25,39 23,23 39,25" class="hym-star-inner" />
        </svg>
      </span>
      <span class="hym-core">
        <span class="hym-gleam" aria-hidden="true"></span>
        <bdi dir="ltr" class="hym-digits">${U.escapeHtml(yrStr)}</bdi>
        <span class="hym-sfx" dir="${isRtlL ? "rtl" : "ltr"}">${U.escapeHtml(sfx)}</span>
      </span>`;
  }
  window.NKS_GET_UPCOMING_HIJRI_YEAR = getUpcomingHijriYear;
  window.NKS_GET_AUTO_HIJRI_YEAR = getAutoHijriNewYear;
  window.NKS_GET_NEW_YEAR_DISPLAY_YEAR = getNewYearDisplayYear;
  window.NKS_GET_AUTO_NEW_YEAR = getAutoNewYearDisplayYear;
  window.NKS_BUILD_HIJRI_MEDALLION_HTML = buildHijriYearMedallionHtml;

  function syncThemeColorMeta(themeOverride) {
    try {
      const th = themeOverride || document.documentElement.getAttribute("data-ramadan-theme") || "off";
      const isDarkNow = document.documentElement.getAttribute("data-theme") === "dark";
      const tcMap = {
        off: isDarkNow ? "#081829" : "#0b2239",
        navy_royal: isDarkNow ? "#081829" : "#061322",
        emerald_light: isDarkNow ? "#061c15" : "#07291f",
        pearl_gold: isDarkNow ? "#15110b" : "#f5ecd6",
        alhambra_ruby: isDarkNow ? "#1a060c" : "#2a0612",
        damascus_lapis: isDarkNow ? "#07162b" : "#0d2342",
        mamluk_bronze: isDarkNow ? "#1a0f08" : "#2e190b",
        sage_zellige: isDarkNow ? "#0c1912" : "#f5f7ee",
        eid_emerald: isDarkNow ? "#051c1a" : "#05322b",
        eid_amethyst: isDarkNow ? "#17071b" : "#240928",
        eid_rosegold: isDarkNow ? "#1c0c12" : "#fdf8f4",
        national_17mai: isDarkNow ? "#08142e" : "#00205b",
        national_17mai_gold: isDarkNow ? "#101b33" : "#162e58",
        national_17mai_ivory: isDarkNow ? "#0c1830" : "#faf6ec",
        new_year_gold: isDarkNow ? "#071324" : "#091b33",
        new_year_indigo: isDarkNow ? "#0e1130" : "#161b48",
        new_year_pearl: isDarkNow ? "#14110b" : "#fbf6e8",
        nordlys_winter: isDarkNow ? "#051424" : "#071629",
        eid_adha_gold: isDarkNow ? "#06191b" : "#0a2224",
        hijri_madinah_olive: isDarkNow ? "#101b11" : "#152416",
        hijri_samarkand_turquoise: isDarkNow ? "#051e2d" : "#072b40",
        hijri_quds_sandstone: isDarkNow ? "#24130b" : "#fbf4e9",
        isra_aqsa_celestial: isDarkNow ? "#160a26" : "#1a0d2e",
        isra_miraj_sapphire: isDarkNow ? "#071430" : "#0b1e46",
        isra_rock_pearl: isDarkNow ? "#161224" : "#fcf9f2",
        shaban_badr_silver: isDarkNow ? "#091a1f" : "#0b2126",
        shaban_breeze_jade: isDarkNow ? "#0b1f18" : "#0d261e",
        shaban_moonlight_silk: isDarkNow ? "#0d1a20" : "#f8faf8",
        mawlid_rawdah_emerald: isDarkNow ? "#071f14" : "#0a2b1c",
        mawlid_nur_amber: isDarkNow ? "#1f1206" : "#2e1a09",
        mawlid_madinah_pearl: isDarkNow ? "#0a1c13" : "#f9fbf7",
        eid_adha_kiswah: isDarkNow ? "#0c0b0e" : "#121016",
        eid_adha_arafah_pearl: isDarkNow ? "#1c130a" : "#fcfaf4",
        ashura_obsidian_bronze: isDarkNow ? "#141114" : "#1c161b",
        ashura_dusk_slate: isDarkNow ? "#0d141c" : "#121c26",
        ashura_parchment_calm: isDarkNow ? "#161412" : "#f8f6f2"
      };
      const LIGHT_HDR_TH = new Set(["pearl_gold","sage_zellige","eid_rosegold","national_17mai_ivory","new_year_pearl","hijri_quds_sandstone","isra_rock_pearl","shaban_moonlight_silk","mawlid_madinah_pearl","eid_adha_arafah_pearl","ashura_parchment_calm"]);
      const isLightHdrNow = !isDarkNow && LIGHT_HDR_TH.has(th);
      document.documentElement.setAttribute("data-nks-hdr-tone", isLightHdrNow ? "light" : "dark");
      const metaSb = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
      if (metaSb) metaSb.setAttribute("content", isLightHdrNow ? "default" : "black");
      const hex = tcMap[th] || tcMap.off;
      const metaTc = document.querySelector('meta[name="theme-color"]');
      if (metaTc) metaTc.setAttribute("content", hex);
      document.documentElement.style.setProperty("--nks-status-bg", hex);
      if (!window.__NKS_TEMP_THEME_PREVIEW) {
        try { localStorage.setItem("nks_status_bg", hex); } catch {}
      }
    } catch {}
  }

  function applyRamadanSiteTheme() {
    const rt = getEffectiveRamadanSettings();
    const th = resolveActiveRamadanSiteTheme(rt);
    if (th !== "off") {
      ensureSeasonalThemeCss();
      document.documentElement.setAttribute("data-ramadan-theme", th);
    } else {
      document.documentElement.removeAttribute("data-ramadan-theme");
    }
    if (!window.__NKS_TEMP_THEME_PREVIEW) {
      try { localStorage.setItem("nks_season_theme", th); } catch {}
    }
    syncThemeColorMeta(th);
    const isPurePalette = rt.siteThemePurePalette === true;
    document.documentElement.classList.toggle("is-nks-pure-palette", isPurePalette);
    if (!window.__NKS_TEMP_THEME_PREVIEW) {
      try { localStorage.setItem("nks_pure_palette", isPurePalette ? "1" : "0"); } catch {}
    }
    const ornSzPref = ["medium", "large"].includes(String(rt.ornamentDisplaySize || "")) ? String(rt.ornamentDisplaySize) : "large";
    const embSpdPref = ["off", "slow", "normal", "fast"].includes(String(rt.emblemSpinSpeed || "")) ? String(rt.emblemSpinSpeed) : "normal";
    document.documentElement.setAttribute("data-nks-orn-size", ornSzPref);
    const embSizePref = ["off", "small", "medium", "large"].includes(String(rt.emblemSize || "")) ? String(rt.emblemSize) : "medium";
    if (embSizePref === "medium") document.documentElement.removeAttribute("data-nks-emblem-size");
    else document.documentElement.setAttribute("data-nks-emblem-size", embSizePref);
    document.documentElement.setAttribute("data-nks-emblem-speed", embSpdPref);
    const isCivicSiteTh = (th.startsWith("national_17mai") || th.startsWith("new_year_"));
    const ban = document.getElementById("ramadan-site-banner");
    if (ban) {
      const showBan = th !== "off" && !isCivicSiteTh && !isPurePalette;
      ban.classList.toggle("nks-init-hidden", !showBan);
      ban.setAttribute("aria-hidden", showBan ? "false" : "true");
      if (showBan) {
        ban.style.removeProperty("display");
        ban.style.removeProperty("min-height");
        ban.style.removeProperty("height");
        ban.style.removeProperty("padding");
        ban.style.removeProperty("margin");
      } else {
        ban.style.setProperty("display", "none", "important");
        ban.style.setProperty("min-height", "0", "important");
        ban.style.setProperty("height", "0", "important");
        ban.style.setProperty("padding", "0", "important");
        ban.style.setProperty("margin", "0", "important");
      }
      const isEidTh = th.startsWith("eid_");
      const isEidAdhaTh = th.startsWith("eid_adha_");
      const isNordlysTh = th === "nordlys_winter";
      const isHijriTh = th.startsWith("hijri_");
      const isIsraTh = th.startsWith("isra_");
      const isShabanTh = th.startsWith("shaban_");
      const isMawlidTh = th.startsWith("mawlid_");
      const isAshuraTh = th.startsWith("ashura_");
      const isLightSeasonTh = (th === "pearl_gold" || th === "sage_zellige" || th === "eid_rosegold" || th === "hijri_quds_sandstone" || th === "isra_rock_pearl" || th === "shaban_moonlight_silk" || th === "mawlid_madinah_pearl" || th === "eid_adha_arafah_pearl" || th === "ashura_parchment_calm");
      ban.classList.toggle("is-theme-navy", th === "navy_royal");
      ban.classList.toggle("is-theme-emerald", th === "emerald_light");
      ban.classList.toggle("is-theme-pearl", th === "pearl_gold");
      ban.classList.toggle("is-theme-ruby", th === "alhambra_ruby");
      ban.classList.toggle("is-theme-lapis", th === "damascus_lapis");
      ban.classList.toggle("is-theme-bronze", th === "mamluk_bronze");
      ban.classList.toggle("is-theme-sage", th === "sage_zellige");
      ban.classList.toggle("is-theme-eid", th === "eid_emerald");
      ban.classList.toggle("is-theme-eid-adha", th === "eid_adha_gold");
      ban.classList.toggle("is-theme-adha-kiswah", th === "eid_adha_kiswah");
      ban.classList.toggle("is-theme-adha-arafah", th === "eid_adha_arafah_pearl");
      ban.classList.toggle("is-theme-nordlys", isNordlysTh);
      ban.classList.toggle("is-theme-hijri-olive", th === "hijri_madinah_olive");
      ban.classList.toggle("is-theme-hijri-turquoise", th === "hijri_samarkand_turquoise");
      ban.classList.toggle("is-theme-hijri-sandstone", th === "hijri_quds_sandstone");
      ban.classList.toggle("is-theme-isra-aqsa", th === "isra_aqsa_celestial");
      ban.classList.toggle("is-theme-isra-miraj", th === "isra_miraj_sapphire");
      ban.classList.toggle("is-theme-isra-rock", th === "isra_rock_pearl");
      ban.classList.toggle("is-theme-shaban-badr", th === "shaban_badr_silver");
      ban.classList.toggle("is-theme-shaban-breeze", th === "shaban_breeze_jade");
      ban.classList.toggle("is-theme-shaban-moonlight", th === "shaban_moonlight_silk");
      ban.classList.toggle("is-theme-mawlid-rawdah", th === "mawlid_rawdah_emerald");
      ban.classList.toggle("is-theme-mawlid-nur", th === "mawlid_nur_amber");
      ban.classList.toggle("is-theme-mawlid-pearl", th === "mawlid_madinah_pearl");
      ban.classList.toggle("is-theme-ashura-obsidian", th === "ashura_obsidian_bronze");
      ban.classList.toggle("is-theme-ashura-dusk", th === "ashura_dusk_slate");
      ban.classList.toggle("is-theme-ashura-parchment", th === "ashura_parchment_calm");
      ban.classList.toggle("is-theme-eid-amethyst", th === "eid_amethyst");
      ban.classList.toggle("is-theme-eid-rosegold", th === "eid_rosegold");
      ban.classList.toggle("is-light-season", isLightSeasonTh);
      ban.classList.toggle("is-ramadan-callig", th !== "off" && !isEidTh && !isNordlysTh && !isHijriTh && !isIsraTh && !isShabanTh && !isMawlidTh && !isAshuraTh);
      ban.classList.toggle("is-eid-callig", isEidTh);
      ban.classList.toggle("is-adha-3d-emblem", isEidAdhaTh);
      ban.classList.toggle("is-hijri-callig", isHijriTh);
      ban.classList.toggle("is-isra-callig", isIsraTh);
      ban.classList.toggle("is-shaban-callig", isShabanTh);
      ban.classList.toggle("is-mawlid-callig", isMawlidTh);
      ban.classList.toggle("is-ashura-callig", isAshuraTh);
      ban.classList.toggle("is-nordlys-callig", isNordlysTh);
      const hyEl = document.getElementById("ram-sb-hijri-year");
      if (hyEl) {
        hyEl.classList.toggle("nks-init-hidden", !isHijriTh);
        hyEl.style.display = isHijriTh ? "" : "none";
        if (isHijriTh) {
          hyEl.innerHTML = buildHijriYearMedallionHtml(getUpcomingHijriYear(rt), currentLang);
        }
      }
      const crEl = document.getElementById("ram-sb-crescent");
      if (crEl) {
        const showCr = (th !== "off" && !isEidTh && !isNordlysTh && !isHijriTh) || isEidAdhaTh;
        crEl.style.display = showCr ? "" : "none";
        if (showCr) {
          const isDarkSite = document.documentElement.getAttribute("data-theme") === "dark";
          const usePearlCr = (isLightSeasonTh && !isDarkSite);
          const _pickBanIco = (k, def1, pk) => {
            const v = ["1", "2", "3"].includes(String(rt[pk] || "")) ? String(rt[pk]) : "1";
            return v === "1" ? `images/${def1}?v=12.84` : `images/icon-${k}-${v}.webp?v=12.84`;
          };
          const crSrc = isMawlidTh
            ? _pickBanIco("mawlid", "icon-mawlid-3d.webp", "mawlidIconStyle")
            : (isAshuraTh
              ? _pickBanIco("ashura", "icon-ashura-3d.webp", "ashuraIconStyle")
              : (isEidAdhaTh
                ? _pickBanIco("adha", "icon-adha-3d.webp", "eidAdhaIconStyle")
                : (isIsraTh
                  ? _pickBanIco("isra", "icon-isra-3d.webp", "israIconStyle")
                  : (isShabanTh
                    ? _pickBanIco("shaban", "icon-shaban-3d.webp", "shabanIconStyle")
                    : (usePearlCr ? "images/ramadan-crescent-karem-pearl.webp?v=12.84" : "images/ramadan-crescent-karem-gold.webp?v=12.84")))));
          if (crEl.getAttribute("src") !== crSrc) crEl.setAttribute("src", crSrc);
        }
      }
      if (th !== "off") {
        const rl = RAMADAN_LIVE_9[currentLang] || RAMADAN_LIVE_9.nb;
        const tEl = document.getElementById("ram-sb-title");
        const sEl = document.getElementById("ram-sb-sub");
        const NORDLYS_BAN_9 = {
          nb: "🌌 Vinter & Nordlys i Harstad — Fred, varme og fellesskap",
          en: "🌌 Harstad Arctic Winter & Aurora — Peace, Warmth & Community",
          ar: "🌌 شتاء هارستاد والشفق القطبي — دفء الألفة ونور الطاعة",
          so: "🌌 Jiilaalka & Iftiinka Waqooyiga Harstad — Nabad iyo Midnimo",
          tr: "🌌 Harstad Kışı & Kuzey Işıkları — Huzur, Bereket ve Kardeşlik",
          ku: "🌌 Zivistan & Ronahiya Bakur a Harstad — Aştî û Biratî",
          ur: "🌌 ہارسٹاڈ کی سردی اور قطبی شفق — امن، محبت اور اخوت",
          fa: "🌌 زمستان و شفق قطبی هارستاد — آرامش، مهربانی و همبستگی",
          ps: "🌌 د هارسټاډ ژمی او قطبي شفق — سوله، مینه او یووالی"
        };
        const EID_ADHA_BAN_9 = {
          nb: "🕌 Eid al-Adha Mubarak! Taqabbal Allahu minna wa minkum",
          en: "🕌 Eid al-Adha Mubarak! May Allah accept our good deeds",
          ar: "🕌 عيد أضحى مبارك — تقبّل الله منّا ومنكم صالح الأعمال",
          so: "🕌 Ciidul-Adxa Wanaagsan! Taqabbal Allaahu minnaa wa minkum",
          tr: "🕌 Kurban Bayramınız Mübarek Olsun!",
          ku: "🕌 Cejna Qurbanê li We Pîroz Be!",
          ur: "🕌 عید الاضحیٰ مبارک! تقبل اللہ منا ومنکم",
          fa: "🕌 عید سعید قربان مبارک باد!",
          ps: "🕌 لوی اختر مو مبارک شه! تقبل الله منا ومنکم"
        };
        const HIJRI_BAN_9 = {
          nb: "Godt nytt hijri-år {yr} H — Måtte Allah gjøre det til et år med godhet og velsignelse",
          en: "Blessed Hijri New Year {yr} AH — May Allah make it a year of goodness and blessings",
          ar: "عام هجري مبارك {yr} هـ — اللهم اجعله عام خيرٍ وبركة",
          so: "Sannad Hijri Cusub oo Barakaysan {yr} H — Alloow ka dhig sannad khayr iyo barako leh",
          tr: "Hicri Yeni Yılınız Mübarek {yr} H — Allahım, hayır ve bereket dolu bir yıl eyle",
          ku: "Sala Nû ya Hîcrî Pîroz Be {yr} H — Ya Rebbî, bike sala xêr û bereketê",
          ur: "نیا ہجری سال {yr} ھ مبارک — یا اللہ اسے خیر و برکت کا سال بنا",
          fa: "سال نو هجری قمری {yr} ق مبارک — خدایا آن را سال خیر و برکت گردان",
          ps: "نوی هجري کال {yr} هـ مبارک — یا الله دا د خیر او برکت کال کړه"
        };
        const hijriYrStr = String(getUpcomingHijriYear(rt));
        const ISRA_BAN_9 = {
          nb: "Velsignet Isra og Mi'raj (27. Rajab) — Måtte Allah velsigne oss med lys og veiledning",
          en: "Blessed Al-Isra wal-Mi'raj (27 Rajab) — May Allah bless us with light and guidance",
          ar: "ذكرى الإسراء والمعراج المباركة (27 رجب) — بارك الله لنا في رجب وشعبان وبلّغنا رمضان",
          so: "Xuska Barakaysan ee Israa & Micraaj (27 Rajab) — Alle ha noo barakeeyo",
          tr: "Miraç Kandiliniz Mübarek Olsun (27 Recep) — Hayır, nur ve bereketle",
          ku: "Şeva Îsra û Mîracê Pîroz Be (27 Receb) — Bi ronahî û bereket",
          ur: "شبِ معراج النبی ﷺ مبارک (27 رجب) — نور و ہدایت کی برکتوں کے ساتھ",
          fa: "شب اسراء و معراج مبارک باد (۲۷ رجب) — سرشار از نور و برکت",
          ps: "د اسراء او معراج مبارکه شپه (۲۷ رجب) — له رڼا او برکت سره"
        };
        const SHABAN_BAN_9 = {
          nb: "Velsignet midt i Sha'ban (15. Sha'ban) — Tilgivelse, fred og forberedelse til Ramadan",
          en: "Blessed Mid-Sha'ban Night (15 Sha'ban) — Mercy, forgiveness, and peace",
          ar: "ليلة النصف من شعبان المباركة — اللهم اغفر لنا وبارك لنا وبلّغنا رمضان",
          so: "Habeenka Barakaysan ee Bartamaha Shacbaan (15 Shacbaan) — Naxariis iyo dambi-dhaaf",
          tr: "Berat Kandiliniz Mübarek Olsun (15 Şaban) — Mağfiret, rahmet ve huzurla",
          ku: "Şeva Nîvê Şebanê Pîroz Be (15 Şeban) — Bi rehmet û efûkirinê",
          ur: "شبِ براءت (نصف شعبان) مبارک — رحمت، مغفرت اور برکت کی رات",
          fa: "شب نیمه شعبان مبارک باد — شب رحمت، آمرزش و آرامش دل‌ها",
          ps: "د شعبان د نیمايي مبارکه شپه — د رحمت، مغفرت او برکت شپه"
        };
        const MAWLID_BAN_9 = {
          nb: "Velsignet Mawlid al-Nabi (12. Rabi' al-Awwal) — En nåde for alle verdener",
          en: "Blessed Mawlid al-Nabi (12 Rabi' al-Awwal) — A Mercy to All Worlds",
          ar: "ذكرى المولد النبوي الشريف (12 ربيع الأول) — وما أرسلناك إلا رحمة للعالمين",
          so: "Xuska Barakaysan ee Mawliidka Nebiga ﷺ — Naxariista Caalamka",
          tr: "Mevlid Kandiliniz Mübarek Olsun (12 Rebiülevvel) — Alemlere Rahmet",
          ku: "Mewlûda Pêxember ﷺ Pîroz Be (12 Rebîulewel) — Rehmeta Cîhanan",
          ur: "عید میلاد النبی ﷺ مبارک (12 ربیع الاول) — رحمۃ للعالمین",
          fa: "میلاد با سعادت پیامبر اکرم ﷺ مبارک (۱۲ ربیع‌الاول) — رحمت برای جهانیان",
          ps: "د نبي کریم ﷺ میلاد مبارک (۱۲ ربیع‌الاول) — د عالمونو لپاره رحمت"
        };
        const ASHURA_BAN_9 = {
          nb: "Velsignet Ashura-dagen (10. Muharram) — Faste, takknemlighet og håp",
          en: "Blessed Day of Ashura (10 Muharram) — Fasting, gratitude, and renewal",
          ar: "يوم عاشوراء المبارك (10 محرم) — صيام وتوبة ورجاء وتكفير سنة ماضية",
          so: "Maalinta Barakaysan ee Caashuuraa (10 Muxarram) — Soon iyo duco",
          tr: "Aşure Gününüz Mübarek Olsun (10 Muharrem) — Şükür, oruç ve bereket",
          ku: "Roja Aşûrayê Pîroz Be (10 Muherem) — Rojî, şukir û dua",
          ur: "یومِ عاشوراء (10 محرم) مبارک — روزہ، توبہ اور دعا کا دن",
          fa: "روز عاشورا (۱۰ محرم) — روزه، توبه، شکرگزاری و دعا",
          ps: "د عاشوراء مبارکه ورځ (۱۰ محرم) — روژه، توبه او دعا"
        };
        if (tEl) tEl.textContent = isMawlidTh
          ? (MAWLID_BAN_9[currentLang] || MAWLID_BAN_9.nb)
          : (isAshuraTh
            ? (ASHURA_BAN_9[currentLang] || ASHURA_BAN_9.nb)
            : (isIsraTh
          ? (ISRA_BAN_9[currentLang] || ISRA_BAN_9.nb)
          : (isShabanTh
            ? (SHABAN_BAN_9[currentLang] || SHABAN_BAN_9.nb)
            : (isHijriTh
              ? (HIJRI_BAN_9[currentLang] || HIJRI_BAN_9.nb).replace("{yr}", hijriYrStr)
              : (isNordlysTh ? (NORDLYS_BAN_9[currentLang] || NORDLYS_BAN_9.nb) : (isEidAdhaTh ? (EID_ADHA_BAN_9[currentLang] || EID_ADHA_BAN_9.nb) : (isEidTh ? rl.eidTitle : rl.mubarak)))))));
        if (sEl) sEl.textContent = U.tMain("footerOrgName") || "Nor Kultursenter";
        const capPrefixMap = {
          navy_royal: "images/banner-cap-navy",
          emerald_light: "images/banner-cap-emerald",
          pearl_gold: "images/banner-cap-pearl",
          alhambra_ruby: "images/banner-cap-ruby",
          damascus_lapis: "images/banner-cap-lapis",
          mamluk_bronze: "images/banner-cap-bronze",
          sage_zellige: "images/banner-cap-sage",
          eid_emerald: "images/banner-cap-eid",
          eid_amethyst: "images/banner-cap-amethyst",
          eid_rosegold: "images/banner-cap-rosegold",
          eid_adha_gold: "images/banner-cap-eid",
          nordlys_winter: "images/banner-cap-nordlys",
          hijri_madinah_olive: "images/banner-cap-hijri",
          hijri_samarkand_turquoise: "images/banner-cap-hijri",
          hijri_quds_sandstone: "images/banner-cap-hijri",
          isra_aqsa_celestial: "images/banner-cap-isra",
          isra_miraj_sapphire: "images/banner-cap-isra",
          isra_rock_pearl: "images/banner-cap-isra",
          shaban_badr_silver: "images/banner-cap-shaban",
          shaban_breeze_jade: "images/banner-cap-shaban",
          shaban_moonlight_silk: "images/banner-cap-shaban",
          mawlid_rawdah_emerald: "images/banner-cap-mawlid",
          mawlid_nur_amber: "images/banner-cap-mawlid",
          mawlid_madinah_pearl: "images/banner-cap-mawlid",
          eid_adha_kiswah: "images/banner-cap-adha",
          eid_adha_arafah_pearl: "images/banner-cap-adha",
          ashura_obsidian_bronze: "images/banner-cap-ashura",
          ashura_dusk_slate: "images/banner-cap-ashura",
          ashura_parchment_calm: "images/banner-cap-ashura"
        };
        const cPref = capPrefixMap[th] || capPrefixMap.navy_royal;
        const capL = document.getElementById("ram-sb-cap-l");
        const capR = document.getElementById("ram-sb-cap-r");
        const srcL = `${cPref}-l.webp?v=12.84`;
        const srcR = `${cPref}-r.webp?v=12.84`;
        if (capL && capL.getAttribute("src") !== srcL) capL.setAttribute("src", srcL);
        if (capR && capR.getAttribute("src") !== srcR) capR.setAttribute("src", srcR);
      }
    }
    // Independent Detached 3D Gold Hanging Lanterns (Ramadan) / Crescent-Star Ornaments (Eid)
    // Desktop: flanks of <main> | Mobile: dedicated hanging ribbon cleanly BETWEEN ticker/banner & Prayer Card!
    function syncSeasonalOrnamentsDom(effTh, effRt) {
      const spoWrapEl = document.getElementById("seasonal-page-ornaments");
      if (!spoWrapEl) return;
      const isPureP = effRt.siteThemePurePalette === true;
      const showO = Boolean(effTh && effTh !== "off" && !isPureP && effRt.showFloatingOrnaments !== false);
      const isCiv = Boolean(effTh && (effTh.startsWith("national_17mai") || effTh.startsWith("new_year_")));
      const mobSz = ["normal", "small", "hidden"].includes(String(effRt.mobileLanternSize || "")) ? String(effRt.mobileLanternSize) : "normal";
      let srcs;
      if (effTh.startsWith("national_17mai")) {
        srcs = ["images/orn-17mai-1.webp?v=12.84", "images/orn-17mai-2.webp?v=12.84", "images/orn-17mai-1.webp?v=12.84", "images/orn-17mai-2.webp?v=12.84"];
      } else if (effTh === "nordlys_winter") {
        srcs = ["images/orn-nordlys-1.webp?v=12.84", "images/orn-nordlys-2.webp?v=12.84", "images/orn-nordlys-1.webp?v=12.84", "images/orn-nordlys-2.webp?v=12.84"];
      } else if (effTh.startsWith("new_year_")) {
        srcs = ["images/orn-newyear-1.webp?v=12.84", "images/orn-newyear-2.webp?v=12.84", "images/orn-newyear-1.webp?v=12.84", "images/orn-newyear-2.webp?v=12.84"];
      } else if (effTh.startsWith("isra_")) {
        srcs = ["images/orn-isra-1.webp?v=12.84", "images/orn-isra-2.webp?v=12.84", "images/orn-isra-1.webp?v=12.84", "images/orn-isra-2.webp?v=12.84"];
      } else if (effTh.startsWith("shaban_")) {
        srcs = ["images/orn-shaban-1.webp?v=12.84", "images/orn-shaban-2.webp?v=12.84", "images/orn-shaban-1.webp?v=12.84", "images/orn-shaban-2.webp?v=12.84"];
      } else if (effTh.startsWith("mawlid_")) {
        srcs = ["images/orn-mawlid-1.webp?v=12.84", "images/orn-mawlid-2.webp?v=12.84", "images/orn-mawlid-1.webp?v=12.84", "images/orn-mawlid-2.webp?v=12.84"];
      } else if (effTh.startsWith("eid_adha_")) {
        srcs = ["images/orn-adha-1.webp?v=12.84", "images/orn-adha-2.webp?v=12.84", "images/orn-adha-1.webp?v=12.84", "images/orn-adha-2.webp?v=12.84"];
      } else if (effTh.startsWith("ashura_")) {
        srcs = ["images/orn-ashura-1.webp?v=12.84", "images/orn-ashura-2.webp?v=12.84", "images/orn-ashura-1.webp?v=12.84", "images/orn-ashura-2.webp?v=12.84"];
      } else if (effTh.startsWith("hijri_")) {
        srcs = ["images/orn-hijri-1.webp?v=12.84", "images/orn-hijri-2.webp?v=12.84", "images/orn-hijri-1.webp?v=12.84", "images/orn-hijri-2.webp?v=12.84"];
      } else if (effTh.startsWith("eid_")) {
        const est = ["mix", "1", "2", "3", "4"].includes(String(effRt.eidOrnamentStyle || "")) ? String(effRt.eidOrnamentStyle) : "mix";
        srcs = est === "mix"
          ? ["images/eid-ornament-1.webp?v=12.84", "images/eid-ornament-2.webp?v=12.84", "images/eid-ornament-4.webp?v=12.84", "images/eid-ornament-3.webp?v=12.84"]
          : [`images/eid-ornament-${est}.webp?v=12.84`, `images/eid-ornament-${est}.webp?v=12.84`, `images/eid-ornament-${est}.webp?v=12.84`, `images/eid-ornament-${est}.webp?v=12.84`];
      } else {
        const rst = ["mix", "1", "2"].includes(String(effRt.ramadanLanternStyle || "")) ? String(effRt.ramadanLanternStyle) : "mix";
        const g1 = "images/ramadan-lantern-gold-1.webp?v=12.84";
        const g2 = "images/ramadan-lantern-gold-2.webp?v=12.84";
        srcs = rst === "1" ? [g1, g1, g1, g1] : (rst === "2" ? [g2, g2, g2, g2] : [g1, g2, g1, g2]);
      }
      spoWrapEl.classList.toggle("nks-init-hidden", !showO);
      if (showO) { spoWrapEl.style.removeProperty("display"); }
      else { spoWrapEl.style.setProperty("display", "none", "important"); }
      spoWrapEl.classList.toggle("is-orn-active", showO);
      spoWrapEl.classList.toggle("is-eid-orn", effTh.startsWith("eid_") || isCiv);
      spoWrapEl.classList.toggle("is-civic-orn", isCiv);
      spoWrapEl.setAttribute("data-mob-orn", mobSz);
      if (showO) {
        ["page-orn-start-main", "page-orn-start-sub", "page-orn-end-main", "page-orn-end-sub"].forEach((oid, idx) => {
          const oEl = document.getElementById(oid);
          if (oEl && oEl.getAttribute("src") !== srcs[idx]) oEl.setAttribute("src", srcs[idx]);
        });
      }
    }
    window.__NKS_SYNC_ORNAMENTS = syncSeasonalOrnamentsDom;
    syncSeasonalOrnamentsDom(th, rt);
    // Dedicated Eid Prayer Time & Location Announcement Bar (9 languages + .ics + Map + WhatsApp)
    const epBar = document.getElementById("eid-prayer-banner");
    const epInner = document.getElementById("eid-prayer-banner-inner");
    const ep = (rt.eidPrayer && typeof rt.eidPrayer === "object") ? rt.eidPrayer : null;
    if (epBar && epInner) {
      const _epDateIso = (ep && typeof ep.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(ep.date.trim())) ? ep.date.trim() : "";
      const _epExpired = Boolean(_epDateIso && !window.__NKS_TEMP_THEME_PREVIEW && diffIsoDays(_epDateIso, getTodayHarstadISO()) >= 2);
      const showEp = !!(ep && ep.enabled && !_epExpired);
      epBar.classList.toggle("nks-init-hidden", !showEp); epBar.style.display = showEp ? "" : "none";
      if (showEp) {
        const epMap = {"nb": {"head": "🕌 Eid-bønn:", "takbir": "Takbirat", "prayer": "Bønn", "place": "Sted", "map": "Kart", "ics": "Kalender (.ics)", "wa": "Del", "icsOk": "✅ Eid-bønn lagt til i kalenderfil (.ics)!"}, "en": {"head": "🕌 Eid Prayer:", "takbir": "Takbirat", "prayer": "Prayer", "place": "Location", "map": "Map", "ics": "Calendar (.ics)", "wa": "Share", "icsOk": "✅ Eid Prayer calendar (.ics) downloaded!"}, "ar": {"head": "🕌 صلاة العيد:", "takbir": "التكبيرات", "prayer": "الصلاة", "place": "المكان", "map": "الخريطة", "ics": "تقويم (.ics)", "wa": "مشاركة", "icsOk": "✅ تم تنزيل ملف تقويم صلاة العيد (.ics)!"}, "so": {"head": "🕌 Salaadda Ciidda:", "takbir": "Takbiirta", "prayer": "Salaadda", "place": "Goobta", "map": "Khariidad", "ics": "Kalandar (.ics)", "wa": "Wadaag", "icsOk": "✅ Kalandarka Salaadda Ciidda (.ics) waa la soo dejiyay!"}, "tr": {"head": "🕌 Bayram Namazı:", "takbir": "Tekbirler", "prayer": "Namaz", "place": "Yer", "map": "Harita", "ics": "Takvim (.ics)", "wa": "Paylaş", "icsOk": "✅ Bayram Namazı takvimi (.ics) indirildi!"}, "ku": {"head": "🕌 Nimêja Cejnê:", "takbir": "Tekbîr", "prayer": "Nimêj", "place": "Cih", "map": "Nexşe", "ics": "Salname (.ics)", "wa": "Parve bike", "icsOk": "✅ Salnameya Nimêja Cejnê (.ics) hat daxistin!"}, "ur": {"head": "🕌 نمازِ عید:", "takbir": "تکبیرات", "prayer": "نماز", "place": "مقام", "map": "نقشہ", "ics": "کیلنڈر (.ics)", "wa": "شیئر", "icsOk": "✅ نمازِ عید کیلنڈر (.ics) ڈاؤن لوڈ ہو گیا!"}, "fa": {"head": "🕌 نماز عید:", "takbir": "تکبیرات", "prayer": "نماز", "place": "مکان", "map": "نقشه", "ics": "تقویم (.ics)", "wa": "اشتراک", "icsOk": "✅ فایل تقویم نماز عید (.ics) دانلود شد!"}, "ps": {"head": "🕌 د اختر لمونځ:", "takbir": "تکبیرونه", "prayer": "لمونځ", "place": "ځای", "map": "نقشه", "ics": "کلیزه (.ics)", "wa": "شریکول", "icsOk": "✅ د اختر لمانځه کلیزه (.ics) ډاونلوډ شوه!"}};
        const eu = epMap[currentLang] || epMap.nb;
        const dateIso = (ep.date && /^\d{4}-\d{2}-\d{2}$/.test(ep.date.trim())) ? ep.date.trim() : "";
        const dateFmt = dateIso ? dateIso.split("-").reverse().join(".") : "";
        const locTxt = (ep.location && U.pickLang(ep.location, currentLang)) || (U.DEFAULT_EID_PRAYER_LOC && (U.DEFAULT_EID_PRAYER_LOC[currentLang] || U.DEFAULT_EID_PRAYER_LOC.nb)) || "Strandgata 19, 9405 Harstad";
        const noteTxt = (ep.note && U.pickLang(ep.note, currentLang).trim()) || "";
        const rawMapUrl = (typeof ep.mapUrl === "string" && ep.mapUrl.trim()) ? ep.mapUrl.trim() : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locTxt || "Strandgata 19, 9405 Harstad")}`;
        const safeMapHref = safeHref(rawMapUrl);
        const parts = [`<strong class="epb-head">${U.escapeHtml(eu.head)}</strong>`];
        if (dateFmt) parts.push(`<span class="epb-pill">📅 <bdi dir="ltr">${U.escapeHtml(dateFmt)}</bdi></span>`);
        if (ep.takbirTime) parts.push(`<span class="epb-pill">🔊 ${U.escapeHtml(eu.takbir)}: <bdi dir="ltr">${U.escapeHtml(ep.takbirTime)}</bdi></span>`);
        if (ep.prayerTime) parts.push(`<span class="epb-pill is-highlight">🕒 ${U.escapeHtml(eu.prayer)}: <bdi dir="ltr">${U.escapeHtml(ep.prayerTime)}</bdi></span>`);
        if (locTxt) parts.push(`<span class="epb-pill">📍 ${U.escapeHtml(locTxt)}</span>`);
        if (noteTxt) parts.push(`<span class="epb-note">${U.escapeHtml(noteTxt)}</span>`);
        const acts = [];
        if (safeMapHref && safeMapHref !== "#") {
          acts.push(`<a href="${safeMapHref}" target="_blank" rel="noopener noreferrer" class="epb-act-btn">🗺️ ${U.escapeHtml(eu.map)}</a>`);
        }
        if (dateIso) {
          acts.push(`<button type="button" class="epb-act-btn" id="btn-eid-prayer-ics">📅 ${U.escapeHtml(eu.ics)}</button>`);
        }
        acts.push(`<button type="button" class="epb-act-btn is-wa" id="btn-eid-prayer-wa"><img src="images/icon-whatsapp.png?v=12.84" alt="" width="15" height="15" /> ${U.escapeHtml(eu.wa)}</button>`);
        parts.push(`<span class="epb-actions">${acts.join("")}</span>`);
        epInner.innerHTML = parts.join("");

        document.getElementById("btn-eid-prayer-ics")?.addEventListener("click", () => {
          const ymd = dateIso.replace(/-/g, "");
          const toHHMMSS = (tStr, addM) => {
            const m = String(tStr || "09:00").match(/^(\d{1,2}):(\d{2})$/);
            const mins = ((m ? (parseInt(m[1], 10) * 60 + parseInt(m[2], 10)) : 540) + (addM || 0) + 1440) % 1440;
            return `${String(Math.floor(mins / 60)).padStart(2, "0")}${String(mins % 60).padStart(2, "0")}00`;
          };
          const escI = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
          const startHH = ep.takbirTime || ep.prayerTime || "08:30";
          const endHH = toHHMMSS(ep.prayerTime || startHH, 60);
          const nowSt = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
          const sumTxt = `${eu.head.replace(/^🕌\s*/, "").replace(/:$/, "")} — ${U.tMain("footerOrgName") || "Nor Kultursenter"}`;
          const descLines = [
            ep.takbirTime ? `${eu.takbir}: ${ep.takbirTime}` : "",
            ep.prayerTime ? `${eu.prayer}: ${ep.prayerTime}` : "",
            `${eu.place}: ${locTxt}`,
            noteTxt || "",
            safeMapHref && safeMapHref !== "#" ? safeMapHref : ""
          ].filter(Boolean).join("\n");
          const icsLines = [
            "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Nor Kultursenter//Eid Prayer//NO",
            "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-TIMEZONE:Europe/Oslo",
            "BEGIN:VEVENT",
            `UID:nks-eid-prayer-${ymd}@norkultursenter.no`,
            `DTSTAMP:${nowSt}`,
            `DTSTART;TZID=Europe/Oslo:${ymd}T${toHHMMSS(startHH, 0)}`,
            `DTEND;TZID=Europe/Oslo:${ymd}T${endHH}`,
            `SUMMARY:${escI(sumTxt)}`,
            `DESCRIPTION:${escI(descLines)}`,
            `LOCATION:${escI(locTxt)}`,
            "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-PT30M", `DESCRIPTION:${escI(sumTxt)}`, "END:VALARM",
            "END:VEVENT", "END:VCALENDAR"
          ];
          const bl = new Blob([icsLines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
          const u = URL.createObjectURL(bl);
          const a = document.createElement("a");
          a.href = u; a.download = `NKS-Harstad-Eid-Prayer-${dateIso}.ics`;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => { try { URL.revokeObjectURL(u); } catch {} }, 4000);
          if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(eu.icsOk, "success", 3400);
        });

        document.getElementById("btn-eid-prayer-wa")?.addEventListener("click", () => {
          const msgLines = [
            `${eu.head} ${U.tMain("footerOrgName") || "Nor Kultursenter"}`,
            dateFmt ? `📅 ${dateFmt}` : "",
            ep.takbirTime ? `🔊 ${eu.takbir}: ${ep.takbirTime}` : "",
            ep.prayerTime ? `🕒 ${eu.prayer}: ${ep.prayerTime}` : "",
            locTxt ? `📍 ${eu.place}: ${locTxt}` : "",
            noteTxt ? `ℹ️ ${noteTxt}` : "",
            safeMapHref && safeMapHref !== "#" ? `🗺️ ${safeMapHref}` : "",
            "🌐 https://norkultursenter.no/"
          ].filter(Boolean).join("\n");
          openWhatsAppShare(msgLines);
        });
      }
    }
    const icoImg = document.getElementById("ramadan-btn-icon-img");
    if (icoImg) {
      const activeThNow = resolveActiveRamadanSiteTheme(rt);
      const autoIc = (rt.autoSyncIconWithTheme === true && activeThNow !== "off" && THEME_DEFAULT_ICON_MAP[activeThNow]) ? THEME_DEFAULT_ICON_MAP[activeThNow] : "";
      const icNum = autoIc || (["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(String(rt.iconStyle || "")) ? String(rt.iconStyle) : "3");
      const wantSrc = `images/ramadan-icon-${icNum}.webp?v=12.84`;
      if (icoImg.getAttribute("src") !== wantSrc) icoImg.setAttribute("src", wantSrc);
    }
    const rlNow = RAMADAN_LIVE_9[currentLang] || RAMADAN_LIVE_9.nb;
    const stTitle = document.getElementById("lbl-greeting-studio-title");
    if (stTitle) stTitle.textContent = rlNow.studioTitle;
    const stBtnLbl = document.getElementById("lbl-open-studio-greetings");
    if (stBtnLbl) stBtnLbl.textContent = rlNow.studioBtn;
    const copyLbl9 = { nb: "Kopier dagens tider", en: "Copy Today", ar: "نسخ أوقات اليوم", so: "Koobiyee maanta", tr: "Bugünü Kopyala", ku: "Îro Kopî bike", ur: "آج کے اوقات کاپی", fa: "کپی اوقات امروز", ps: "د نن وختونه کاپي" };
    const cpLblEl = document.getElementById("lbl-copy-ramadan-today");
    if (cpLblEl) cpLblEl.textContent = copyLbl9[currentLang] || copyLbl9.nb;
    if (typeof applyCivicHolidayTheme === "function") applyCivicHolidayTheme();
  }

  function updateRamadanLiveCountdown(todayIso, nowSecs, todayTimes, nowDateObj) {
    const bar = document.getElementById("prayer-ramadan-countdown");
    if (!bar) return;
    if (!isRamadanTimetableActive()) {
      if (bar.style.display !== "none") bar.style.display = "none";
      return;
    }
    const rt = (S.get().settings && S.get().settings.ramadanTimetable) || {};
    const [sy, sm, sd] = String(rt.startDate || "").split("-").map(Number);
    const [ty, tm, td] = String(todayIso || "").split("-").map(Number);
    if (!sy || !ty) { bar.style.display = "none"; return; }
    const diffDays = Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(sy, sm - 1, sd)) / 86400000);
    const maxDays = Number(rt.days) === 29 ? 29 : 30;
    if (diffDays < 0 || diffDays >= maxDays) {
      if (bar.style.display !== "none") bar.style.display = "none";
      return;
    }
    const ramDay = diffDays + 1;
    const rl = RAMADAN_LIVE_9[currentLang] || RAMADAN_LIVE_9.nb;
    const fajrSecs = timeToSecs(todayTimes.fajr);
    const maghribSecs = timeToSecs(todayTimes.maghrib);
    let targetLbl = rl.toIftar;
    let remSecs = 0;
    if (nowSecs < fajrSecs) {
      targetLbl = rl.toSuhoor;
      remSecs = fajrSecs - nowSecs;
    } else if (nowSecs < maghribSecs) {
      targetLbl = rl.toIftar;
      remSecs = maghribSecs - nowSecs;
    } else {
      targetLbl = rl.toSuhoor;
      const tmr = new Date((nowDateObj ? nowDateObj.getTime() : Date.now()) + 86400000);
      const tmrTimes = window.TawkitEngine.computeDay(tmr.getFullYear(), tmr.getMonth() + 1, tmr.getDate());
      remSecs = (86400 - nowSecs) + timeToSecs(tmrTimes.fajr);
    }
    if (bar.style.display !== "flex") bar.style.display = "flex";
    const dEl = document.getElementById("ram-live-cd-day");
    const lEl = document.getElementById("ram-live-cd-lbl");
    const tEl = document.getElementById("ram-live-cd-time");
    const dayStr = `🌙 ${rl.day.replace("{d}", String(ramDay))}`;
    if (dEl && dEl.textContent !== dayStr) dEl.textContent = dayStr;
    if (lEl && lEl.textContent !== targetLbl) lEl.textContent = targetLbl;
    if (tEl) tEl.textContent = formatCountdown(remSecs);
  }

    function updateRamadanButtonLabels() {
    const rt = getEffectiveRamadanSettings();
    applyRamadanSiteTheme();
    const baseTxt = RAMADAN_BTN_9[currentLang] || RAMADAN_BTN_9.nb;
    const daysNum = Number(rt.days) === 29 ? 29 : 30;
    const finalTxt = baseTxt.replace(/30|۳۰/g, (m) => m === "۳۰" ? (daysNum === 29 ? "۲۹" : "۳۰") : String(daysNum));
    const btnLbl = document.getElementById("lbl-ramadan-plan-btn");
    if (btnLbl) btnLbl.textContent = finalTxt;
    const modTitle = document.getElementById("lbl-ramadan-modal-title");
    if (modTitle) modTitle.textContent = finalTxt;
    const pdfMeta = DOC_PDF_BTN_9[currentLang] || DOC_PDF_BTN_9.nb;
    const dlLbl = document.getElementById("lbl-dl-ramadan-pdf");
    if (dlLbl) dlLbl.textContent = pdfMeta.save;
    const waLbl = document.getElementById("lbl-wa-ramadan-pdf");
    if (waLbl) waLbl.textContent = "PDF";
    const todayWaLbl = document.getElementById("lbl-wa-ramadan-today");
    if (todayWaLbl) todayWaLbl.textContent = ({"nb": "Del dagens tider", "en": "Share Today", "ar": "مشاركة مواقيت اليوم", "so": "Wadaag Maanta", "tr": "Bugünü Paylaş", "ku": "Îro Parve bike", "ur": "آج کے اوقات شیئر کریں", "fa": "اشتراک اوقات امروز", "ps": "د نن وختونه شریکول"})[currentLang] || "Del dagens tider";
        const cardLbl = document.getElementById("lbl-card-ramadan-png");
    if (cardLbl) cardLbl.textContent = ({"nb": "Hilsenkort (PNG)", "en": "Greeting Card (PNG)", "ar": "بطاقة تهنئة (PNG)", "so": "Kaarka Hambalyada", "tr": "Tebrik Kartı (PNG)", "ku": "Karta Pîrozbahiyê", "ur": "مبارکباد کارڈ (PNG)", "fa": "کارت تبریک (PNG)", "ps": "د مبارکۍ کارت (PNG)"})[currentLang] || "Hilsenkort (PNG)";
    const openRamBtn = document.getElementById("btn-open-ramadan-plan");
    if (openRamBtn) openRamBtn.setAttribute("aria-label", finalTxt);
        const icsLbl = document.getElementById("lbl-ics-ramadan-plan");
    if (icsLbl) icsLbl.textContent = ({"nb": "Kalender (.ics)", "en": "Calendar (.ics)", "ar": "تقويم الهاتف (.ics)", "so": "Kalandarka (.ics)", "tr": "Takvime Ekle (.ics)", "ku": "Salname (.ics)", "ur": "کیلنڈر (.ics)", "fa": "تقویم گوشی (.ics)", "ps": "کلیزه (.ics)"})[currentLang] || "Kalender (.ics)";
  }

  function ensureRamadanModule() {
    return ensureAppModule("ramadan", "js/mod-ramadan.js?v=12.84", () => !!window.__NKS_MOD_RAMADAN);
  }

  function renderRamadanPlanModal() {
    updateRamadanButtonLabels();
    if (window.__NKS_MOD_RAMADAN && typeof window.__NKS_MOD_RAMADAN.render === "function") {
      return window.__NKS_MOD_RAMADAN.render();
    }
    const body = document.getElementById("ramadan-plan-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(RAMADAN_BTN_9[currentLang] || RAMADAN_BTN_9.nb);
    ensureRamadanModule().then((ok) => {
      const m = document.getElementById("modal-ramadan-plan");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_RAMADAN.render();
      else if (!ok && body) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
    });
  }

  let _pendingStudioOccasion = "";
  function renderGreetingStudioModal(initialOccasion) {
    if (initialOccasion) _pendingStudioOccasion = initialOccasion;
    updateRamadanButtonLabels();
    const occ = _pendingStudioOccasion || "";
    if (window.__NKS_MOD_RAMADAN && typeof window.__NKS_MOD_RAMADAN.renderStudio === "function") {
      return window.__NKS_MOD_RAMADAN.renderStudio(occ);
    }
    const body = document.getElementById("greeting-studio-body");
    const rl = RAMADAN_LIVE_9[currentLang] || RAMADAN_LIVE_9.nb;
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(rl.studioTitle);
    ensureRamadanModule().then((ok) => {
      const m = document.getElementById("modal-greeting-studio");
      if (ok && m && m.classList.contains("open") && typeof window.__NKS_MOD_RAMADAN.renderStudio === "function") {
        window.__NKS_MOD_RAMADAN.renderStudio(occ);
      } else if (!ok && body) {
        body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
      }
    });
  }

    function renderMonthlyPlanModal() {
    const picker = document.getElementById("monthly-plan-picker");
    const body = document.getElementById("monthly-plan-body");
    if (!picker || !body || !window.TawkitEngine) return;

    if (!picker.value) {
      const p = getHarstadNowParts();
      picker.value = `${p.year}-${String(p.month).padStart(2, "0")}`;
    }

    const [yStr, mStr] = picker.value.split("-");
    const year = parseInt(yStr, 10);
    const month = parseInt(mStr, 10);
    const daysInMonth = new Date(year, month, 0).getDate();
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";

    const rows = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const t = window.TawkitEngine.computeDay(year, month, d);
      const dt = new Date(year, month - 1, d);
      const isFri = dt.getDay() === 5;
      const iso = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const islHols = getIslamicHolidaysOnIso(iso);
      const wkDay = formatWeekdayName(year, month, d, currentLang);
      const dateFullStr = `${String(d).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year}`;
      const holBadges = islHols.map(h => {
        const nm = U.pickLang(h.names, currentLang);
        const ic = h.kind === "eid" ? "🕌" : "🌙";
        return `<span class="mp-hol-tag is-isl" title="${U.escapeHtml(formatHolidayDisplayName(h, currentLang))}">${ic} ${U.escapeHtml(nm)}</span>`;
      }).join("");
      const rowCls = islHols.length ? "mp-row-isl" : (isFri ? "mp-row-fri" : "");
      const rowBgCls = islHols.length ? "nks-mp-isl" : (isFri ? "nks-mp-fri" : "");
      rows.push(`
        <tr class="${rowCls} ${rowBgCls}">
          <td class="nks-p-037"><span class="nks-p-038" dir="ltr">${dateFullStr}</span>${holBadges}</td>
          <td class="nks-u-02">${U.escapeHtml(wkDay)}</td>
          <td dir="ltr">${U.escapeHtml(t.fajr)}</td>
          <td dir="ltr">${U.escapeHtml(t.sunrise)}</td>
          <td dir="ltr">${U.escapeHtml(t.dhuhr)}</td>
          <td dir="ltr">${U.escapeHtml(t.asr)}</td>
          <td dir="ltr">${U.escapeHtml(t.maghrib)}</td>
          <td dir="ltr">${U.escapeHtml(t.isha)}</td>
        </tr>`);
    }

    const mpLocaleMap = { nb: "nb-NO", en: "en-GB", ar: "ar-EG", ur: "ur-PK", fa: "fa-AF", ps: "ps-AF", so: "so-SO", tr: "tr-TR", ku: "ku" };
    const monthTitle = new Intl.DateTimeFormat(mpLocaleMap[currentLang] || "nb-NO", {
      month: "long", year: "numeric"
    }).format(new Date(year, month - 1, 1));
    const hijriRange = formatHijriMonthRange(year, month, currentLang);
    const moonNote = HIJRI_MOON_NOTE[currentLang] || HIJRI_MOON_NOTE.nb;
    const isRtl = document.documentElement.dir === "rtl";

    const headerHtml = `
      <div class="mp-a4-header nks-p-039">
        <div class="nks-p-040">
          <img class="nks-p-041" src="${U.escapeHtml(getBrandLogoUrl())}" alt="Nor Kultursenter" width="44" height="44" loading="eager" decoding="sync" />
          <div>
            <h4 class="nks-p-042">${U.escapeHtml(U.tMain("prayerTitle"))} — ${U.escapeHtml(monthTitle)}</h4>
            <div class="nks-p-043">🌙 ${U.escapeHtml(hijriRange)} • 🕌 ${U.escapeHtml(U.tMain("jumuah"))}: ${U.escapeHtml(jumuahTime)}</div>
            <div class="nks-p-044">${U.escapeHtml(U.tMain("footerAddress"))} • norkultursenter.no</div>
          </div>
        </div>
        <div class="nks-p-045">${U.escapeHtml(U.tMain("sourceTawkit"))}</div>
      </div>`;

    const mpTblUi = getMonthlyTableUi(currentLang);
    const tableMarkup = `
      <table class="data-table print-prayer-table">
        <thead>
          <tr>
            <th>${U.escapeHtml(mpTblUi.colDate)}</th>
            <th>${U.escapeHtml(mpTblUi.colDay)}</th>
            <th>${U.escapeHtml(U.tMain("fajr"))}</th>
            <th>${U.escapeHtml(U.tMain("sunriseLabel"))}</th>
            <th>${U.escapeHtml(U.tMain("dhuhr"))}</th>
            <th>${U.escapeHtml(U.tMain("asr"))}</th>
            <th>${U.escapeHtml(U.tMain("maghrib"))}</th>
            <th>${U.escapeHtml(U.tMain("isha"))}</th>
          </tr>
        </thead>
        <tbody>${rows.join("")}</tbody>
      </table>`;

    const footerHtml = `
      <div class="mp-a4-footer nks-p-046">
        <span>${U.escapeHtml(U.tMain("footerOrgName"))} • ${isRtl && U.isolateLtrHtml ? U.isolateLtrHtml(U.escapeHtml(U.tMain("footerOrgNr"))) : U.escapeHtml(U.tMain("footerOrgNr"))} • <bdi dir="ltr" class="nks-ltr-iso">https://norkultursenter.no</bdi></span>
        <span>🌙 ${U.escapeHtml(moonNote)}</span>
      </div>`;

    body.innerHTML = `${headerHtml}<div class="table-responsive">${tableMarkup}</div>${footerHtml}`;
    body.dataset.printHtml = `<div class="mp-a4-sheet" dir="${isRtl ? "rtl" : "ltr"}">${headerHtml}<div class="mp-a4-table-wrap">${tableMarkup}</div>${footerHtml}</div>`;
  }

  // =========================================================================
  // 10. QURAN SCHOOL + KNIGHT OF THE MONTH, MOSQUE & QIBLA, GALLERY, BOARD, BYLAWS
  // =========================================================================
  function getVerbatimKnightName(nameVal) {
    if (!nameVal) return "—";
    if (typeof nameVal === "string") return nameVal.trim();
    if (typeof nameVal === "object") {
      if (nameVal.ar && String(nameVal.ar).trim()) return String(nameVal.ar).trim();
      for (const k of ["nb", "en", "ur", "so", "tr", "ku"]) {
        if (nameVal[k] && String(nameVal[k]).trim()) return String(nameVal[k]).trim();
      }
    }
    return String(nameVal);
  }

  // =========================================================================
  // 10A. HOLY QURAN BOOK-STYLE READER (604 Pages, 9 Languages, Flip & Audio)
  // =========================================================================
  const QURAN_SURAHS = [[1, "الفاتحة", "Al-Fatihah", 1], [2, "البقرة", "Al-Baqarah", 2], [3, "آل عمران", "Ali 'Imran", 50], [4, "النساء", "An-Nisa", 77], [5, "المائدة", "Al-Ma'idah", 106], [6, "الأنعام", "Al-An'am", 128], [7, "الأعراف", "Al-A'raf", 151], [8, "الأنفال", "Al-Anfal", 177], [9, "التوبة", "At-Tawbah", 187], [10, "يونس", "Yunus", 208], [11, "هود", "Hud", 221], [12, "يوسف", "Yusuf", 235], [13, "الرعد", "Ar-Ra'd", 249], [14, "إبراهيم", "Ibrahim", 255], [15, "الحجر", "Al-Hijr", 262], [16, "النحل", "An-Nahl", 267], [17, "الإسراء", "Al-Isra", 282], [18, "الكهف", "Al-Kahf", 293], [19, "مريم", "Maryam", 305], [20, "طه", "Taha", 312], [21, "الأنبياء", "Al-Anbya", 322], [22, "الحج", "Al-Hajj", 332], [23, "المؤمنون", "Al-Mu'minun", 342], [24, "النور", "An-Nur", 350], [25, "الفرقان", "Al-Furqan", 359], [26, "الشعراء", "Ash-Shu'ara", 367], [27, "النمل", "An-Naml", 377], [28, "القصص", "Al-Qasas", 385], [29, "العنكبوت", "Al-'Ankabut", 396], [30, "الروم", "Ar-Rum", 404], [31, "لقمان", "Luqman", 411], [32, "السجدة", "As-Sajdah", 415], [33, "الأحزاب", "Al-Ahzab", 418], [34, "سبأ", "Saba", 428], [35, "فاطر", "Fatir", 434], [36, "يس", "Ya-Sin", 440], [37, "الصافات", "As-Saffat", 446], [38, "ص", "Sad", 453], [39, "الزمر", "Az-Zumar", 458], [40, "غافر", "Ghafir", 467], [41, "فصلت", "Fussilat", 477], [42, "الشورى", "Ash-Shuraa", 483], [43, "الزخرف", "Az-Zukhruf", 489], [44, "الدخان", "Ad-Dukhan", 496], [45, "الجاثية", "Al-Jathiyah", 499], [46, "الأحقاف", "Al-Ahqaf", 502], [47, "محمد", "Muhammad", 507], [48, "الفتح", "Al-Fath", 511], [49, "الحجرات", "Al-Hujurat", 515], [50, "ق", "Qaf", 518], [51, "الذاريات", "Adh-Dhariyat", 520], [52, "الطور", "At-Tur", 523], [53, "النجم", "An-Najm", 526], [54, "القمر", "Al-Qamar", 528], [55, "الرحمن", "Al-Rahman", 531], [56, "الواقعة", "Al-Waqi'ah", 534], [57, "الحديد", "Al-Hadid", 537], [58, "المجادلة", "Al-Mujadila", 542], [59, "الحشر", "Al-Hashr", 545], [60, "الممتحنة", "Al-Mumtahanah", 549], [61, "الصف", "As-Saf", 551], [62, "الجمعة", "Al-Jumu'ah", 553], [63, "المنافقون", "Al-Munafiqun", 554], [64, "التغابن", "At-Taghabun", 556], [65, "الطلاق", "At-Talaq", 558], [66, "التحريم", "At-Tahrim", 560], [67, "الملك", "Al-Mulk", 562], [68, "القلم", "Al-Qalam", 564], [69, "الحاقة", "Al-Haqqah", 566], [70, "المعارج", "Al-Ma'arij", 568], [71, "نوح", "Nuh", 570], [72, "الجن", "Al-Jinn", 572], [73, "المزمل", "Al-Muzzammil", 574], [74, "المدثر", "Al-Muddaththir", 575], [75, "القيامة", "Al-Qiyamah", 577], [76, "الإنسان", "Al-Insan", 578], [77, "المرسلات", "Al-Mursalat", 580], [78, "النبأ", "An-Naba", 582], [79, "النازعات", "An-Nazi'at", 583], [80, "عبس", "'Abasa", 585], [81, "التكوير", "At-Takwir", 586], [82, "الانفطار", "Al-Infitar", 587], [83, "المطففين", "Al-Mutaffifin", 587], [84, "الانشقاق", "Al-Inshiqaq", 589], [85, "البروج", "Al-Buruj", 590], [86, "الطارق", "At-Tariq", 591], [87, "الأعلى", "Al-A'la", 591], [88, "الغاشية", "Al-Ghashiyah", 592], [89, "الفجر", "Al-Fajr", 593], [90, "البلد", "Al-Balad", 594], [91, "الشمس", "Ash-Shams", 595], [92, "الليل", "Al-Layl", 595], [93, "الضحى", "Ad-Duhaa", 596], [94, "الشرح", "Ash-Sharh", 596], [95, "التين", "At-Tin", 597], [96, "العلق", "Al-'Alaq", 597], [97, "القدر", "Al-Qadr", 598], [98, "البينة", "Al-Bayyinah", 598], [99, "الزلزلة", "Az-Zalzalah", 599], [100, "العاديات", "Al-'Adiyat", 599], [101, "القارعة", "Al-Qari'ah", 600], [102, "التكاثر", "At-Takathur", 600], [103, "العصر", "Al-'Asr", 601], [104, "الهمزة", "Al-Humazah", 601], [105, "الفيل", "Al-Fil", 601], [106, "قريش", "Quraysh", 602], [107, "الماعون", "Al-Ma'un", 602], [108, "الكوثر", "Al-Kawthar", 602], [109, "الكافرون", "Al-Kafirun", 603], [110, "النصر", "An-Nasr", 603], [111, "المسد", "Al-Masad", 603], [112, "الإخلاص", "Al-Ikhlas", 604], [113, "الفلق", "Al-Falaq", 604], [114, "الناس", "An-Nas", 604]];

  const QURAN_NAV_FALLBACK_9 = {
    nb: { iconLabel: "Den hellige Koranen", modalTitle: "📖 Den hellige Koranen – Bokvisning", openQcom: "Åpne på Quran.com ↗", qcom: (p) => `https://quran.com/page/${p}?translations=41` },
    en: { iconLabel: "The Holy Quran", modalTitle: "📖 The Holy Quran – Book Reader", openQcom: "Open on Quran.com ↗", qcom: (p) => `https://quran.com/en/page/${p}` },
    ar: { iconLabel: "القرآن الكريم", modalTitle: "📖 المصحف الشريف – تصفح كالكتاب", openQcom: "فتح في Quran.com ↗", qcom: (p) => `https://quran.com/ar/page/${p}` },
    so: { iconLabel: "Quraanka Kariimka", modalTitle: "📖 Quraanka Kariimka – Habka Buugga", openQcom: "Ku fur Quran.com ↗", qcom: (p) => `https://quran.com/page/${p}?translations=46` },
    tr: { iconLabel: "Kur'an-ı Kerim", modalTitle: "📖 Kur'an-ı Kerim – Kitap Görünümü", openQcom: "Quran.com'da Aç ↗", qcom: (p) => `https://quran.com/tr/page/${p}` },
    ku: { iconLabel: "Qur'ana Pîroz", modalTitle: "📖 Qur'ana Pîroz – Xwendina Pirtûkê", openQcom: "Li Quran.com Veke ↗", qcom: (p) => `https://quran.com/page/${p}?translations=81` },
    ur: { iconLabel: "قرآنِ کریم", modalTitle: "📖 قرآنِ کریم – کتابی مطالعہ", openQcom: "Quran.com پر کھولیں ↗", qcom: (p) => `https://quran.com/ur/page/${p}` },
    fa: { iconLabel: "قرآن کریم", modalTitle: "📖 قرآن کریم – مطالعه کتابی", openQcom: "باز کردن در Quran.com ↗", qcom: (p) => `https://quran.com/fa/page/${p}` },
    ps: { iconLabel: "قرآن کریم", modalTitle: "📖 قرآن کریم – د کتاب په بڼه مطالعه", openQcom: "په Quran.com کې پرانیزئ ↗", qcom: (p) => `https://quran.com/page/${p}?translations=118` }
  };
  const quranState = {
    page: Math.max(1, Math.min(604, parseInt(localStorage.getItem("nks_quran_last_page") || "1", 10) || 1)),
    viewMode: null,
    transLang: null,
    showAudio: false
  };
    const QURAN_PLUS_I18N = {"nb": {"juzLbl": "Juz", "reciterLbl": "Resitatør", "repeatOn": "🔁 Gjenta: PÅ", "repeatOff": "🔁 Gjenta", "speedLbl": "Hastighet", "themeCream": "📜 Krem", "themeSepia": "🌅 Sepia", "themeNight": "🌙 Natt", "searchPh": "🔎 Søk surah (f.eks. Kahf, Yasin, Mulk)...", "quickLbl": "Hurtigvalg:", "qKahf": "Al-Kahf", "qMulk": "Al-Mulk", "qYasin": "Ya-Sin", "qKursi": "Ayat al-Kursi", "qAmma": "Juz Amma", "bmSave": "🔖 Lagre bokmerke", "bmTitle": "Bokmerker", "bmSavedToast": "✅ Bokmerke lagret!", "khTitle": "Khatmah-fremdrift", "khRem": "sider igjen til fullført Khatmah (ca. {d} sider/dag i 30 dager)", "syHead": "📖 Ukens pensum i Koranskolen", "syOpenBtn": "🔊 Åpne ukens surah i Koranen med lyd"}, "en": {"juzLbl": "Juz", "reciterLbl": "Reciter", "repeatOn": "🔁 Repeat: ON", "repeatOff": "🔁 Repeat", "speedLbl": "Speed", "themeCream": "📜 Cream", "themeSepia": "🌅 Sepia", "themeNight": "🌙 Night", "searchPh": "🔎 Filter surah (e.g. Kahf, Yasin, Mulk)...", "quickLbl": "Quick Picks:", "qKahf": "Al-Kahf", "qMulk": "Al-Mulk", "qYasin": "Ya-Sin", "qKursi": "Ayat al-Kursi", "qAmma": "Juz Amma", "bmSave": "🔖 Save Bookmark", "bmTitle": "Bookmarks", "bmSavedToast": "✅ Bookmark saved!", "khTitle": "Khatmah Progress", "khRem": "pages remaining for Khatmah (~{d} pages/day for 30 days)", "syHead": "📖 This Week's Quran School Assignment", "syOpenBtn": "🔊 Open Weekly Surah in Mushaf with Audio"}, "ar": {"juzLbl": "الجزء", "reciterLbl": "القارئ", "repeatOn": "🔁 تكرار: مفعّل", "repeatOff": "🔁 تكرار للحفظ", "speedLbl": "السرعة", "themeCream": "📜 كريمي", "themeSepia": "🌅 دافئ", "themeNight": "🌙 ليلي", "searchPh": "🔎 ابحث عن سورة (مثال: الكهف، الملك، يس)...", "quickLbl": "أوراد وسور سريعة:", "qKahf": "الكهف", "qMulk": "الملك", "qYasin": "يس", "qKursi": "آية الكرسي", "qAmma": "جزء عمّ", "bmSave": "🔖 حفظ علامة هنا", "bmTitle": "العلامات المحفوظة", "bmSavedToast": "✅ تم حفظ العلامة المرجعية!", "khTitle": "متابع الختمة", "khRem": "صفحة متبقية لإتمام الختمة (بمعدل ~{d} صفحة يومياً لشهر)", "syHead": "📖 مقرر الأسبوع لطلاب مدرسة القرآن", "syOpenBtn": "🔊 افتح سورة المقرر في المصحف مع التلاوة"}, "so": {"juzLbl": "Juz", "reciterLbl": "Qari", "repeatOn": "🔁 Ku-celin: SHIDAN", "repeatOff": "🔁 Ku-celin", "speedLbl": "Xawaare", "themeCream": "📜 Caadi", "themeSepia": "🌅 Diirran", "themeNight": "🌙 Habeen", "searchPh": "🔎 Raadi suurad (Kahf, Mulk, Yasin)...", "quickLbl": "Xulasho degdeg:", "qKahf": "Al-Kahf", "qMulk": "Al-Mulk", "qYasin": "Ya-Sin", "qKursi": "Aayatul Kursi", "qAmma": "Juz Camma", "bmSave": "🔖 Calaamadee", "bmTitle": "Calaamadaha", "bmSavedToast": "✅ Waa la calaamadeeyay!", "khTitle": "Horumarka Khatmada", "khRem": "bog ayaa ka haray Khatmada (~{d} bog/maalin)", "syHead": "📖 Casharka Usbuuca ee Dugsiga Quraanka", "syOpenBtn": "🔊 Fur Suuradda Casharka Cod leh"}, "tr": {"juzLbl": "Cüz", "reciterLbl": "Kâri", "repeatOn": "🔁 Tekrar: AÇIK", "repeatOff": "🔁 Tekrar", "speedLbl": "Hız", "themeCream": "📜 Krem", "themeSepia": "🌅 Sepya", "themeNight": "🌙 Gece", "searchPh": "🔎 Sure ara (Kehf, Mülk, Yasin)...", "quickLbl": "Hızlı Seçim:", "qKahf": "Kehf", "qMulk": "Mülk", "qYasin": "Yasin", "qKursi": "Âyetel Kürsî", "qAmma": "Amme Cüzü", "bmSave": "🔖 Yer İmi Ekle", "bmTitle": "Yer İmleri", "bmSavedToast": "✅ Yer imi kaydedildi!", "khTitle": "Hatim İlerlemesi", "khRem": "sayfa kaldı (~günde {d} sayfa / 30 gün)", "syHead": "📖 Kur'an Okulu Haftalık Ödevi", "syOpenBtn": "🔊 Haftalık Sureyi Sesli Aç"}, "ku": {"juzLbl": "Cuz", "reciterLbl": "Xwendevan", "repeatOn": "🔁 Dubare: VEKIRÎ", "repeatOff": "🔁 Dubare", "speedLbl": "Lez", "themeCream": "📜 Krem", "themeSepia": "🌅 Germ", "themeNight": "🌙 Şev", "searchPh": "🔎 Li sûreyê bigere (Kehf, Mulk, Yasîn)...", "quickLbl": "Hilbijartina Bilez:", "qKahf": "Kehf", "qMulk": "Mulk", "qYasin": "Yasîn", "qKursi": "Ayeta Kursî", "qAmma": "Cuzê Emme", "bmSave": "🔖 Nîşan Tomar bike", "bmTitle": "Nîşanên Tomarkirî", "bmSavedToast": "✅ Nîşan hat tomarkirin!", "khTitle": "Pêşveçûna Xetmê", "khRem": "rûpel mane (~{d} rûpel/roj)", "syHead": "📖 Dersa Hefteyê ya Dibistana Quranê", "syOpenBtn": "🔊 Sûreya Dersê bi Deng Veke"}, "ur": {"juzLbl": "پارہ", "reciterLbl": "قاری", "repeatOn": "🔁 تکرار: جاری", "repeatOff": "🔁 تکرار برائے حفظ", "speedLbl": "رفتار", "themeCream": "📜 کریم", "themeSepia": "🌅 سیپیا", "themeNight": "🌙 نائٹ", "searchPh": "🔎 سورت تلاش کریں (کہف، ملک، یٰس)...", "quickLbl": "فوری سورتیں:", "qKahf": "الکہف", "qMulk": "الملک", "qYasin": "یٰس", "qKursi": "آیت الکرسی", "qAmma": "پارہ عمّ", "bmSave": "🔖 بک مارک محفوظ کریں", "bmTitle": "محفوظ بک مارکس", "bmSavedToast": "✅ بک مارک محفوظ ہو گیا!", "khTitle": "ختمِ قرآن پیشرفت", "khRem": "صفحات باقی ہیں (30 دن کے لیے ~{d} صفحات روزانہ)", "syHead": "📖 قرآن اسکول کا ہفتہ وار سبق", "syOpenBtn": "🔊 ہفتہ وار سورت تلاوت کے ساتھ کھولیں"}, "fa": {"juzLbl": "جزء", "reciterLbl": "قاری", "repeatOn": "🔁 تکرار: فعال", "repeatOff": "🔁 تکرار برای حفظ", "speedLbl": "سرعت", "themeCream": "📜 کرم", "themeSepia": "🌅 گرم", "themeNight": "🌙 شب", "searchPh": "🔎 جستجوی سوره (کهف، ملک، یس)...", "quickLbl": "دسترسی سریع:", "qKahf": "کهف", "qMulk": "ملک", "qYasin": "یس", "qKursi": "آیت‌الکرسی", "qAmma": "جزء عمّ", "bmSave": "🔖 ذخیره نشانک", "bmTitle": "نشانک‌های من", "bmSavedToast": "✅ نشانک ذخیره شد!", "khTitle": "پیشرفت ختم قرآن", "khRem": "صفحه باقی‌مانده (حدود {d} صفحه در روز)", "syHead": "📖 درس هفته مکتب قرآن", "syOpenBtn": "🔊 باز کردن سوره هفته با تلاوت"}, "ps": {"juzLbl": "سپاره", "reciterLbl": "قاري", "repeatOn": "🔁 تکرار: فعال", "repeatOff": "🔁 تکرار د حفظ لپاره", "speedLbl": "چټکتیا", "themeCream": "📜 کریم", "themeSepia": "🌅 تود", "themeNight": "🌙 شپه", "searchPh": "🔎 سورت ولټوئ (کهف، ملک، یس)...", "quickLbl": "چټک سورتونه:", "qKahf": "کهف", "qMulk": "ملک", "qYasin": "یس", "qKursi": "آیت الکرسي", "qAmma": "دېرشمه سپاره", "bmSave": "🔖 نښه خوندي کړئ", "bmTitle": "خوندي شوې نښې", "bmSavedToast": "✅ نښه خوندي شوه!", "khTitle": "د ختم پرمختګ", "khRem": "مخونه پاتې دي (په ۳۰ ورځو کې ~{d} مخه/ورځ)", "syHead": "📖 د قرآن مدرسې د اونۍ درس", "syOpenBtn": "🔊 د اونۍ سورت له تلاوت سره خلاص کړئ"}};
  function getQuranUi() {
    if (window.__NKS_MOD_QURAN && typeof window.__NKS_MOD_QURAN.getUi === "function") return window.__NKS_MOD_QURAN.getUi();
    return QURAN_NAV_FALLBACK_9[currentLang] || QURAN_NAV_FALLBACK_9.nb;
  }
  function isWideQuranSpread() {
    if (window.innerWidth <= 560) return false;
    return window.innerWidth > 860 || (window.innerWidth >= 560 && window.innerWidth > window.innerHeight);
  }
  function updateQuranReaderLabels() {
    if (window.__NKS_MOD_QURAN && typeof window.__NKS_MOD_QURAN.updateLabels === "function") {
      window.__NKS_MOD_QURAN.updateLabels();
      return;
    }
    const ui = getQuranUi();
    const qiLbl = document.getElementById("qi-quran-book-label");
    if (qiLbl) qiLbl.textContent = ui.iconLabel;
    const ddLbl = document.getElementById("dd-quran-book-label");
    if (ddLbl) ddLbl.textContent = ui.iconLabel;
    const mTitle = document.getElementById("quran-reader-modal-title");
    if (mTitle) mTitle.textContent = stripLeadingEmoji(ui.modalTitle);
    const extBtn = document.getElementById("btn-open-quran-external");
    if (extBtn) {
      const cfg = QURAN_NAV_FALLBACK_9[quranState.transLang || currentLang] || QURAN_NAV_FALLBACK_9.en;
      extBtn.href = cfg.qcom(quranState.page);
      extBtn.textContent = ui.openQcom;
    }
  }
  function fitQuranStageToViewport() {
    if (window.__NKS_MOD_QURAN && typeof window.__NKS_MOD_QURAN.fitStage === "function") window.__NKS_MOD_QURAN.fitStage();
  }
  function stepQuranPage(delta) {
    if (window.__NKS_MOD_QURAN && typeof window.__NKS_MOD_QURAN.stepPage === "function") window.__NKS_MOD_QURAN.stepPage(delta);
  }
  function openQuranAtPage(pageNum, enableAudio) {
    quranState.page = Math.max(1, Math.min(604, parseInt(pageNum, 10) || 1));
    localStorage.setItem("nks_quran_last_page", String(quranState.page));
    if (enableAudio) quranState.showAudio = true;
    openModal("modal-quran-reader");
  }
  window.NKS_OPEN_QURAN_AT = openQuranAtPage;

  const QR_MOB_CLOSE_9 = {
    nb: "Lukk Koranen",
    en: "Close Quran",
    ar: "إغلاق المصحف",
    so: "Xir Quraanka",
    tr: "Kur'an'ı Kapat",
    ku: "Quranê Bigire",
    ur: "قرآن بند کریں",
    fa: "بستن قرآن",
    ps: "قرآن وتړئ"
  };

  function syncQuranMobileQuickClose() {
    const qBody = document.getElementById("quran-reader-body");
    if (!qBody) return;
    const bar = qBody.querySelector(".qr-top-nav-bar");
    if (!bar) return;
    const lbl = QR_MOB_CLOSE_9[currentLang] || QR_MOB_CLOSE_9.nb;
    let btn = bar.querySelector("#qr-mob-quick-close");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "qr-mob-quick-close";
      btn.className = "btn btn-sm qr-mob-close-btn";
      btn.setAttribute("data-close-modal", "");
      btn.innerHTML = "&times;";
      bar.appendChild(btn);
    }
    btn.setAttribute("aria-label", lbl);
    btn.setAttribute("title", lbl);
  }

  function ensureQuranMobileQuickCloseObserver() {
    const qBody = document.getElementById("quran-reader-body");
    if (!qBody || qBody.dataset.qrMobCloseObs === "1") {
      syncQuranMobileQuickClose();
      return;
    }
    qBody.dataset.qrMobCloseObs = "1";
    syncQuranMobileQuickClose();
    if (typeof MutationObserver === "function") {
      const obs = new MutationObserver(() => {
        if (qBody.querySelector(".qr-top-nav-bar") && !qBody.querySelector("#qr-mob-quick-close")) {
          syncQuranMobileQuickClose();
        }
      });
      obs.observe(qBody, { childList: true, subtree: true });
    }
  }

  function renderQuranReaderModal() {
    ensureQuranMobileQuickCloseObserver();
    if (window.__NKS_MOD_QURAN && typeof window.__NKS_MOD_QURAN.render === "function") {
      return window.__NKS_MOD_QURAN.render();
    }
    const body = document.getElementById("quran-reader-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(getQuranUi().modalTitle));
    ensureAppModule("quran", "js/mod-quran-reader.js?v=12.84", () => !!window.__NKS_MOD_QURAN).then((ok) => {
      const m = document.getElementById("modal-quran-reader");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_QURAN.render();
      else if (!ok && body) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
    });
  }
  let qsShowAllArchive = false;
  let contactPreselectSubIdx = -1;

  function renderQuranSchoolModal() {
    if (window.__NKS_MOD_EXTRAS) return window.__NKS_MOD_EXTRAS.renderQuranSchool();
    const body = document.getElementById("quran-school-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(U.tMain("quranModalTitle")));
    ensureExtrasModule().then((ok) => {
      const m = document.getElementById("modal-quran-school");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_EXTRAS.renderQuranSchool();
    });
  }

  const _mosqueRuntimeTransCache = {};

  function resolveMosquePageHtml() {
    const sp = (S.get().staticPages && S.get().staticPages.mosque) || {};
    const raw = (typeof sp === "object" && sp[currentLang]) ? String(sp[currentLang]).trim() : "";
    const nbVal = (typeof sp === "object" && sp.nb) ? String(sp.nb).trim() : "";
    const isRtlLang = isRtlLangCode(currentLang);
    const looksNb = U.looksLikeNorwegianMosque && U.looksLikeNorwegianMosque(raw || nbVal);
    const badLang = (currentLang !== "nb") && (
      !raw ||
      raw === nbVal ||
      (U.looksLikeNorwegianMosque && U.looksLikeNorwegianMosque(raw)) ||
      (isRtlLang && !/[\u0600-\u06FF]/.test(raw))
    );

    if (raw && !badLang) return raw;

    // 1. Built-in verified 7-language translation for the Mosque page text
    if (looksNb && U.MOSQUE_PAGE_I18N && U.MOSQUE_PAGE_I18N[currentLang]) {
      if (typeof sp === "object") sp[currentLang] = U.MOSQUE_PAGE_I18N[currentLang];
      return U.MOSQUE_PAGE_I18N[currentLang];
    }

    // 2. For any custom admin-edited Mosque text missing a translation, translate live once
    const sourceHtml = nbVal || raw || U.pickLang(sp, "nb");
    if (sourceHtml && currentLang !== "nb") {
      const cacheKey = `${currentLang}::${sourceHtml.slice(0, 120)}`;
      if (_mosqueRuntimeTransCache[cacheKey] && _mosqueRuntimeTransCache[cacheKey] !== "pending") {
        return _mosqueRuntimeTransCache[cacheKey];
      }
      if (!_mosqueRuntimeTransCache[cacheKey] && U.autoTranslateToAllLangs) {
        _mosqueRuntimeTransCache[cacheKey] = "pending";
        const plain = sourceHtml
          .replace(/<\/p>\s*<p>/gi, "\n")
          .replace(/<br\s*\/?>/gi, "\n")
          .replace(/<\/li>/gi, "\n")
          .replace(/<[^>]+>/g, "")
          .trim();
        U.autoTranslateToAllLangs(plain, "nb").then(trMap => {
          const translated = trMap && trMap[currentLang];
          if (translated && translated.trim() && translated.trim() !== plain) {
            const htmlOut = translated.split(/\n+/).map(s => s.trim()).filter(Boolean)
              .map(line => `<p>${U.escapeHtml(line)}</p>`).join("");
            _mosqueRuntimeTransCache[cacheKey] = htmlOut;
            if (typeof sp === "object") {
              sp[currentLang] = htmlOut;
              try { S.save(true); } catch {}
            }
            const m = document.getElementById("modal-mosque");
            if (m && m.classList.contains("open")) renderMosqueModal();
          }
        }).catch(() => {});
      }
    }

    return (U.MOSQUE_PAGE_I18N && U.MOSQUE_PAGE_I18N[currentLang]) || U.pickLang(sp, currentLang);
  }

  let mosqueActiveTab = "current"; // "current" | "vision" | "plan"

  function stopLiveQiblaCompass() {
    if (window.__NKS_MOD_MOSQUE && typeof window.__NKS_MOD_MOSQUE.stopQibla === "function") window.__NKS_MOD_MOSQUE.stopQibla();
  }
  function shareMosqueWhatsApp() {
    if (window.__NKS_MOD_MOSQUE && typeof window.__NKS_MOD_MOSQUE.shareWhatsApp === "function") {
      window.__NKS_MOD_MOSQUE.shareWhatsApp();
      return;
    }
    Promise.all([(typeof window.NKS_ENSURE_DEFAULTS_SEED === "function" ? window.NKS_ENSURE_DEFAULTS_SEED() : Promise.resolve(true)), ensureAppModule("mosque", "js/mod-mosque.js?v=12.84", () => !!window.__NKS_MOD_MOSQUE)]).then((r) => Boolean(r[1])).then((ok) => {
      if (ok) window.__NKS_MOD_MOSQUE.shareWhatsApp();
    });
  }
  function renderMosqueModal() {
    if (window.__NKS_MOD_MOSQUE && typeof window.__NKS_MOD_MOSQUE.render === "function") {
      return window.__NKS_MOD_MOSQUE.render();
    }
    const body = document.getElementById("mosque-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(U.tMain("mosqueModalTitle")));
    Promise.all([(typeof window.NKS_ENSURE_DEFAULTS_SEED === "function" ? window.NKS_ENSURE_DEFAULTS_SEED() : Promise.resolve(true)), ensureAppModule("mosque", "js/mod-mosque.js?v=12.84", () => !!window.__NKS_MOD_MOSQUE)]).then((r) => Boolean(r[1])).then((ok) => {
      const m = document.getElementById("modal-mosque");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_MOSQUE.render();
      else if (!ok && body) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
    });
  }
  function renderGalleryLightbox() {
    if (window.__NKS_MOD_EXTRAS) return window.__NKS_MOD_EXTRAS.renderGalleryLightbox();
  }
  function openGalleryLightbox(idx) {
    if (window.__NKS_MOD_EXTRAS) return window.__NKS_MOD_EXTRAS.openGalleryLightbox(idx);
    ensureExtrasModule().then((ok) => {
      if (ok && window.__NKS_MOD_EXTRAS) window.__NKS_MOD_EXTRAS.openGalleryLightbox(idx);
    });
  }
  function closeGalleryLightbox() {
    if (window.__NKS_MOD_EXTRAS) return window.__NKS_MOD_EXTRAS.closeGalleryLightbox();
    const lb = document.getElementById("modal-gallery-lightbox");
    if (lb) lb.classList.remove("open");
  }
  function renderGalleryModal() {
    if (window.__NKS_MOD_EXTRAS) return window.__NKS_MOD_EXTRAS.renderGallery();
    const gridEl = document.getElementById("gallery-content-grid");
    if (gridEl) gridEl.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(U.tMain("galleryModalTitle")));
    ensureExtrasModule().then((ok) => {
      const m = document.getElementById("modal-gallery");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_EXTRAS.renderGallery();
    });
  }

  let boardFilter = "all"; // "all" | "regular" | "deputy" | "committees"
  const BYLAWS_PDF_LABELS_FAST = {
    nb: "Last ned PDF (Vedtatt 06.12.2026)",
    en: "Download PDF (Adopted 06.12.2026)",
    ar: "تحميل PDF (معتمدة 06.12.2026)",
    so: "Soo deji PDF (La ansixiyay 06.12.2026)",
    tr: "PDF İndir (Kabul: 06.12.2026)",
    ku: "PDF Daxe (Pejirandî 06.12.2026)",
    ur: "PDF ڈاؤن لوڈ (منظور شدہ 06.12.2026)",
    fa: "دانلود PDF (مصوب 06.12.2026)",
    ps: "PDF ډاونلوډ (منظور شوې 06.12.2026)"
  };
  const BYLAWS_ED_FAST_9 = {
    nb: { disp: "Utskrift / PDF (visning)", nbReady: "Norsk utgave (06.12.2026)" },
    en: { disp: "Print / PDF (Current Lang)", nbReady: "Norwegian Edition (06.12.2026)" },
    ar: { disp: "نسخة بلغة العرض (PDF/طباعة)", nbReady: "النسخة النرويجية الرسمية (06.12.2026)" },
    so: { disp: "Daabac / PDF (Luqadda hadda)", nbReady: "Nuqulka Noorwiijiga (06.12.2026)" },
    tr: { disp: "Yazdır / PDF (Mevcut Dil)", nbReady: "Norveççe Resmi Sürüm (06.12.2026)" },
    ku: { disp: "Çapkirin / PDF (Zimanê niha)", nbReady: "Çapa Norwêcî ya Fermî (06.12.2026)" },
    ur: { disp: "موجودہ زبان میں نسخہ (PDF/پرنٹ)", nbReady: "نارویجن سرکاری نسخہ (06.12.2026)" },
    fa: { disp: "نسخه به زبان نمایش (PDF/چاپ)", nbReady: "نسخه رسمی نروژی (06.12.2026)" },
    ps: { disp: "د اوسنۍ ژبې نسخه (PDF/چاپ)", nbReady: "رسمي ناروېژي نسخه (06.12.2026)" }
  };
  function updateBylawsPdfButtonLabel() {
    const btn = document.getElementById("btn-download-bylaws-pdf");
    if (btn) {
      const sp = btn.querySelector("span");
      const txt = BYLAWS_PDF_LABELS_FAST[currentLang] || BYLAWS_PDF_LABELS_FAST.nb;
      if (sp) sp.textContent = txt; else btn.textContent = txt;
    }
    const ed = BYLAWS_ED_FAST_9[currentLang] || BYLAWS_ED_FAST_9.nb;
    const bDisp = document.getElementById("btn-bylaws-print-display");
    if (bDisp) {
      const sp = bDisp.querySelector("span");
      if (sp) sp.textContent = ed.disp; else bDisp.textContent = ed.disp;
      bDisp.classList.toggle("nks-init-hidden", currentLang === "nb");
    }
    const bNb = document.getElementById("btn-bylaws-print-nb");
    if (bNb) {
      const sp = bNb.querySelector("span");
      if (sp) sp.textContent = ed.nbReady; else bNb.textContent = ed.nbReady;
    }
  }
  function ensureBoardAboutModule() {
    return Promise.all([(typeof window.NKS_ENSURE_DEFAULTS_SEED === "function" ? window.NKS_ENSURE_DEFAULTS_SEED() : Promise.resolve(true)), ensureAppModule("board_about", "js/mod-board-about.js?v=12.84", () => !!window.__NKS_MOD_BOARD_ABOUT)]).then((r) => Boolean(r[1]));
  }
  function renderBoardModal() {
    if (window.__NKS_MOD_BOARD_ABOUT) { window.__NKS_MOD_BOARD_ABOUT.renderBoardModal(); return; }
    const body = document.getElementById("board-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(U.tMain("boardModalTitle")));
    ensureBoardAboutModule().then((ok) => {
      const m = document.getElementById("modal-board");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_BOARD_ABOUT.renderBoardModal();
    });
  }
  function renderAboutModal() {
    if (window.__NKS_MOD_BOARD_ABOUT) { window.__NKS_MOD_BOARD_ABOUT.renderAboutModal(); return; }
    const body = document.getElementById("about-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(U.tMain("ddAbout")));
    ensureBoardAboutModule().then((ok) => {
      const m = document.getElementById("modal-about");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_BOARD_ABOUT.renderAboutModal();
    });
  }
  const ANNUAL_ARCHIVE_FOOTER_9 = {
    nb: "Årsrapporter & arkiv", en: "Annual Reports & Archive", ar: "التقارير السنوية والأرشيف",
    so: "Warbixinno Sannadeed & Kayd", tr: "Yıllık Raporlar & Arşiv", ku: "Raporên Salane & Arşîv",
    ur: "سالانہ رپورٹس اور آرکائیو", fa: "گزارش‌های سالانه و بایگانی", ps: "کلني راپورونه او آرشیف"
  };
  function printBylawsFallbackPdf() {
    ensureBoardAboutModule().then((ok) => { if (ok && window.__NKS_MOD_BOARD_ABOUT.printBylawsFallbackPdf) window.__NKS_MOD_BOARD_ABOUT.printBylawsFallbackPdf(); });
  }
  function printAnnualArchiveSummary(forcePdf) {
    ensureBoardAboutModule().then((ok) => { if (ok) window.__NKS_MOD_BOARD_ABOUT.printAnnualArchiveSummary(forcePdf); });
  }
  function ensureBylawsLoaded() {
    return ensureBoardAboutModule().then((ok) => ok ? window.__NKS_MOD_BOARD_ABOUT.ensureBylawsLoaded() : false);
  }
  function renderBylawsModal() {
    if (window.__NKS_MOD_BOARD_ABOUT) { window.__NKS_MOD_BOARD_ABOUT.renderBylawsModal(); return; }
    const body = document.getElementById("bylaws-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(U.tMain("bylawsModalTitle")));
    ensureBoardAboutModule().then((ok) => {
      const m = document.getElementById("modal-bylaws");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_BOARD_ABOUT.renderBylawsModal();
    });
  }

  function renderMembershipModal() {
    if (window.__NKS_MOD_MEM_DONATE && typeof window.__NKS_MOD_MEM_DONATE.renderMembership === "function") {
      return window.__NKS_MOD_MEM_DONATE.renderMembership();
    }
    const body = document.getElementById("membership-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(U.tMain("memModalTitle")));
    Promise.all([(typeof window.NKS_ENSURE_DEFAULTS_SEED === "function" ? window.NKS_ENSURE_DEFAULTS_SEED() : Promise.resolve(true)), ensureAppModule("mem_donate", "js/mod-membership-donate.js?v=12.84", () => !!window.__NKS_MOD_MEM_DONATE)]).then((r) => Boolean(r[1])).then((ok) => {
      const m = document.getElementById("modal-membership");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_MEM_DONATE.renderMembership();
      else if (!ok && body) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
    });
  }
  // =========================================================================
  // 12. DONATE (Vipps/Bank/QR), PRIVACY (GDPR), SITEMAP & CONTACT MODALS
  // =========================================================================
  const COMMUNITY_TOOLS_NAV = {
    nb: { guide: "Guide til Harstad & Halal", janazah: "Gravferd & Janazah", zakat: "Zakat- & Fitr-kalkulator", footerServicesHead: "Tjenester & guider" },
    en: { guide: "Harstad & Halal Guide", janazah: "Janazah & Burial Guide", zakat: "Zakat & Fitr Calculator", footerServicesHead: "Services & Guides" },
    ar: { guide: "دليل هارستاد والحلال", janazah: "دليل الجنائز والدفن", zakat: "حاسبة الزكاة والفطر", footerServicesHead: "الخدمات والأدلة المجتمعية" },
    ur: { guide: "ہارسٹاڈ اور حلال گائیڈ", janazah: "جنازہ اور تدفین گائیڈ", zakat: "زکوٰۃ اور فطرانہ کیلکولیٹر", footerServicesHead: "سماجی خدمات اور گائیڈز" },
    fa: { guide: "راهنمای هارستاد و حلال", janazah: "راهنمای جنازه و دفن", zakat: "ماشین‌حساب زکات و فطر", footerServicesHead: "خدمات و راهنماهای جامعه" },
    ps: { guide: "د هارسټاد او حلال لارښود", janazah: "د جنازې او تدفین لارښود", zakat: "د زکات او سرسایې محاسبه", footerServicesHead: "ټولنیز خدمات او لارښودونه" },
    so: { guide: "Hagaha Harstad & Xalaal", janazah: "Hagaha Janaasada & Aaska", zakat: "Xisaabiyaha Zakada & Fidriga", footerServicesHead: "Adeegyada & Hagayaasha" },
    tr: { guide: "Harstad & Helal Rehberi", janazah: "Cenaze (Janazah) Rehberi", zakat: "Zekât & Fitre Hesaplayıcı", footerServicesHead: "Hizmetler & Rehberler" },
    ku: { guide: "Rêbera Harstad & Helal", janazah: "Rêbera Cenaze û Veşartinê", zakat: "Hesabkerê Zekat û Fitrê", footerServicesHead: "Xizmet û Rêbername" }
  };

  const ENCYCLOPEDIA_NAV_FALLBACK = {
    nb: { iconLabel: "Islamsk leksikon", modalTitle: "📚 Islamsk leksikon & Muslim i Nord-Norge" },
    en: { iconLabel: "Islamic Encyclopedia", modalTitle: "📚 Islamic Encyclopedia & Muslim in Northern Norway" },
    ar: { iconLabel: "الموسوعة الإسلامية", modalTitle: "📚 الموسوعة الإسلامية ومسلمو شمال النرويج" },
    ur: { iconLabel: "اسلامی انسائیکلوپیڈیا", modalTitle: "📚 اسلامی انسائیکلوپیڈیا اور شمالی ناروے" },
    fa: { iconLabel: "دایره‌المعارف اسلامی", modalTitle: "📚 دایره‌المعارف اسلامی و مسلمانان شمال ناروی" },
    ps: { iconLabel: "اسلامي پوهنغونډ", modalTitle: "📚 اسلامي پوهنغونډ او د شمالي ناروې مسلمانان" },
    so: { iconLabel: "Qaamuuska Islaamka", modalTitle: "📚 Qaamuuska Islaamka & Waqooyiga Norway" },
    tr: { iconLabel: "İslami Ansiklopedi", modalTitle: "📚 İslami Ansiklopedi & Kuzey Norveç" },
    ku: { iconLabel: "Ansîklopediya Îslamî", modalTitle: "📚 Ansîklopediya Îslamî & Bakurê Norwêcê" }
  };
  let _encLoadPromise = null;
  function loadScriptOnce(src, _retryLeft) {
    const retries = typeof _retryLeft === "number" ? _retryLeft : 1;
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => {
        try { s.remove(); } catch {}
        if (retries > 0 && (typeof navigator === "undefined" || navigator.onLine !== false)) {
          setTimeout(() => {
            loadScriptOnce(src, retries - 1).then(resolve);
          }, 900);
        } else {
          resolve(false);
        }
      };
      document.head.appendChild(s);
    });
  }
  const _appModPromises = {};
  function ensureAppModule(key, src, isReadyFn) {
    if (typeof isReadyFn === "function" && isReadyFn()) return Promise.resolve(true);
    if (_appModPromises[key]) return _appModPromises[key];
    _appModPromises[key] = loadScriptOnce(src).then(() => {
      const ok = typeof isReadyFn === "function" ? !!isReadyFn() : true;
      if (!ok) delete _appModPromises[key];
      return ok;
    });
    return _appModPromises[key];
  }
  const _encModPromises = {};
  let _encBgPrefetchStarted = false;
  const encState = {
    activeCat: "all", activeGuide: "", openEntryId: "",
    searchQuery: "", enumQuery: "", favOnly: false,
    visibleLimit: 12, scrollTop: 0, shouldRestoreScroll: false,
    lastPrintCtx: null, dialoguePath: "all", dialogueTopic: "all",
    dialogueScholar: "all", sciDomain: "all", langGate: "all"
  };

  const ENC_PAGINATION_UI = {
    nb: { showing: (a, b) => `Viser ${a} av ${b} emner`, more: (n) => `↓ Vis ${n} til`, all: (b) => `Vis alle (${b})`, loading: "Laster seksjonen..." },
    en: { showing: (a, b) => `Showing ${a} of ${b} topics`, more: (n) => `↓ Show ${n} more`, all: (b) => `Show all (${b})`, loading: "Loading section..." },
    ar: { showing: (a, b) => `عرض ${a} من أصل ${b} موضوعاً`, more: (n) => `↓ عرض ${n} إضافية`, all: (b) => `عرض الكل (${b})`, loading: "جارٍ تحميل القسم..." },
    ur: { showing: (a, b) => `${b} میں سے ${a} موضوعات`, more: (n) => `↓ مزید ${n} دکھائیں`, all: (b) => `سب دکھائیں (${b})`, loading: "سیکشن لوڈ ہو رہا ہے..." },
    fa: { showing: (a, b) => `نمایش ${a} از ${b} موضوع`, more: (n) => `↓ نمایش ${n} مورد بیشتر`, all: (b) => `نمایش همه (${b})`, loading: "در حال بارگذاری بخش..." },
    ps: { showing: (a, b) => `له ${b} څخه ${a} موضوعات ښودل کېږي`, more: (n) => `↓ ${n} نور وښایاست`, all: (b) => `ټول وښایاست (${b})`, loading: "برخه پورته کېږي..." },
    so: { showing: (a, b) => `Waxaa muuqda ${a} ka mid ah ${b}`, more: (n) => `↓ Muuji ${n} kale`, all: (b) => `Muuji dhammaan (${b})`, loading: "Waa la soo dejinayaa..." },
    tr: { showing: (a, b) => `${b} konudan ${a} tanesi gösteriliyor`, more: (n) => `↓ ${n} konu daha göster`, all: (b) => `Tümünü göster (${b})`, loading: "Bölüm yükleniyor..." },
    ku: { showing: (a, b) => `Ji ${b} mijaran ${a} tên nîşandan`, more: (n) => `↓ ${n} mijarên din nîşan bide`, all: (b) => `Hemûyan nîşan bide (${b})`, loading: "Beş tê barkirin..." }
  };

  function isEncModuleReady(modKey) {
    if (modKey === "core") return !!(window.NKS_ENCYCLOPEDIA_ENTRIES && window.NKS_ENCYCLOPEDIA_UI);
    if (modKey === "dialogue") return !!(window.NKS_DIALOGUE_ENTRIES && window.NKS_DIALOGUE_UI);
    if (modKey === "science") return !!(window.NKS_SCI_MIRACLES_ENTRIES && window.NKS_SCI_MIRACLES_UI);
    if (modKey === "lang") return !!(window.NKS_LANG_MIRACLES_ENTRIES && window.NKS_LANG_MIRACLES_UI);
    return true;
  }

  function loadEncModule(modKey) {
    if (isEncModuleReady(modKey)) return Promise.resolve(true);
    if (_encModPromises[modKey]) return _encModPromises[modKey];
    const fileMap = {
      core: "js/encyclopedia-data.js?v=12.84",
      dialogue: "js/encyclopedia-dialogue.js?v=12.84",
      science: "js/encyclopedia-miracles-science.js?v=12.84",
      lang: "js/encyclopedia-miracles-lang.js?v=12.84"
    };
    const src = fileMap[modKey];
    if (!src) return Promise.resolve(true);
    _encModPromises[modKey] = loadScriptOnce(src).then(() => {
      const ok = isEncModuleReady(modKey);
      if (!ok) delete _encModPromises[modKey];
      return ok;
    });
    return _encModPromises[modKey];
  }

  function getRequiredEncModulesForCat(cat) {
    if (cat === "dialogue_apologetics") return ["core", "dialogue"];
    if (cat === "scientific_miracles") return ["core", "science"];
    if (cat === "linguistic_miracles") return ["core", "lang"];
    return ["core"];
  }

  function ensureEncyclopediaForCat(cat) {
    const reqs = getRequiredEncModulesForCat(cat);
    const missing = reqs.filter(m => !isEncModuleReady(m));
    if (!missing.length) return Promise.resolve(true);
    return Promise.all(missing.map(loadEncModule)).then(() => reqs.every(isEncModuleReady));
  }

  function scheduleEncBackgroundPrefetch() {
    // v11.54 Mobile Speed Optimization: Strictly load dialogue/science/lang on-demand when clicked or searched
    // instead of auto-downloading 1.68 MB & re-rendering 3 times right after opening on mobile!
    _encBgPrefetchStarted = true;
  }

  function ensureEncyclopediaLoaded() {
    return Promise.all(["core", "dialogue", "science", "lang"].map(loadEncModule)).then(() => isEncModuleReady("core"));
  }

  function buildEncyclopediaSkeletonHtml(titleStr) {
    const pgUi = ENC_PAGINATION_UI[currentLang] || ENC_PAGINATION_UI.nb;
    return `
      <div class="enc-skel-wrap" aria-busy="true">
        <div class="enc-skel-head">
          <span class="enc-skel-spinner" aria-hidden="true"></span>
          <strong>${U.escapeHtml(titleStr || pgUi.loading)}</strong>
        </div>
        <div class="enc-skel-pills"><span></span><span></span><span></span><span></span></div>
        <div class="enc-skel-card"></div>
        <div class="enc-skel-card"></div>
        <div class="enc-skel-card"></div>
      </div>`;
  }

  const ENC_SESSION_KEY = "nks_enc_session_state";
  function saveEncSessionState() {
    try {
      sessionStorage.setItem(ENC_SESSION_KEY, JSON.stringify({
        cat: encState.activeCat || "all",
        guide: encState.activeGuide || "",
        entry: encState.openEntryId || "",
        scrollTop: Math.max(0, Math.round(encState.scrollTop || 0))
      }));
    } catch (_) {}
  }
  function loadEncSessionState() {
    try {
      const raw = sessionStorage.getItem(ENC_SESSION_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return (obj && typeof obj === "object") ? obj : null;
    } catch (_) { return null; }
  }
  const _initEncSess = loadEncSessionState();
  if (_initEncSess) {
    if (typeof _initEncSess.scrollTop === "number" && _initEncSess.scrollTop > 0) { encState.scrollTop = _initEncSess.scrollTop; encState.shouldRestoreScroll = true; }
    if (typeof _initEncSess.guide === "string") encState.activeGuide = _initEncSess.guide;
    if (typeof _initEncSess.cat === "string" && _initEncSess.cat) encState.activeCat = _initEncSess.cat;
    if (typeof _initEncSess.entry === "string") encState.openEntryId = _initEncSess.entry;
  }
  let _igLoadPromise = null;
  function ensureInteractiveGuidesLoaded() {
    if (window.NKS_INTERACTIVE_GUIDES && typeof window.NKS_INTERACTIVE_GUIDES.renderInto === "function") {
      return Promise.resolve(true);
    }
    if (_igLoadPromise) return _igLoadPromise;
    _igLoadPromise = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = "js/interactive-guides.js?v=12.84";
      s.onload = () => {
        const ok = !!(window.NKS_INTERACTIVE_GUIDES && window.NKS_INTERACTIVE_GUIDES.renderInto);
        if (!ok) _igLoadPromise = null;
        resolve(ok);
      };
      s.onerror = () => { try { s.remove(); } catch {} _igLoadPromise = null; resolve(false); };
      document.head.appendChild(s);
    });
    return _igLoadPromise;
  }

  const IG_HUB_FALLBACK = {
    nb: { h: "✨ Interaktive læringsguider (realistiske bilder & video)", s: "Lær trinn for trinn med lyd, kilder og utskriftsklare plakater.", i: "🌙 Hvordan bli muslim", is: "Introduksjon, Shahadah & dag 1", w: "💧 Lær Wudu (10 trinn)", ws: "Bilder, du'a & plakat", p: "🕌 Lær Bønn (12 trinn)", ps: "Fajr–Isha, Qibla 146° & plakat" },
    en: { h: "✨ Interactive Learning Guides (Realistic Photos & Video)", s: "Learn step by step with audio, evidence & printable posters.", i: "🌙 How to Enter Islam", is: "Overview, Shahadah & Day 1", w: "💧 Interactive Wudu Guide", ws: "10 steps, photos & poster", p: "🕌 Interactive Prayer Simulator", ps: "12 steps, Qibla 146° & poster" },
    ar: { h: "✨ الأدلة التفاعلية المصوّرة (صور واقعية وفيديو حسب اللغة)", s: "تعلّم خطوة بخطوة مع النطق الصوتي والأدلة واللوحات الكاملة للطباعة.", i: "🌙 كيف تدخل في الإسلام؟", is: "الشروط، نطق الشهادتين وخارطة اليوم الأول", w: "💧 تعليم الوضوء التفاعلي", ws: "10 خطوات مصوّرة ولوحة كاملة", p: "🕌 محاكي تعليم الصلاة", ps: "12 خطوة، الصلوات الخمس وقبلة 146°" },
    so: { h: "✨ Hagayaasha Waxbarasho (Sawirro & Fiidiyow)", s: "Baro tallaabo tallaabo adigoo helaya cod, caddeymo & boodh.", i: "🌙 Sida Loo Soo Galo Islaamka", is: "Shahaadada & maalinta 1-aad", w: "💧 Hagaha Waysada (10)", ws: "Sawirro & boodh", p: "🕌 Barashada Salaadda (12)", ps: "Qiblada 146° & boodh" },
    tr: { h: "✨ Etkileşimli Eğitim Rehberleri (Fotoğraf & Video)", s: "Sesli telaffuz, kaynaklar ve posterlerle adım adım öğrenin.", i: "🌙 İslam'a Nasıl Girilir?", is: "Şehadet şartları & ilk gün", w: "💧 Abdest Rehberi (10 Adım)", ws: "Görseller, dua & poster", p: "🕌 Namaz Rehberi (12 Adım)", ps: "Kıble 146° & poster" },
    ku: { h: "✨ Rêberên Fêrbûnê yên Çalak (Wêne & Vîdyo)", s: "Gav bi gav bi deng, delîl û posteran fêr bibe.", i: "🌙 Çawa Dikevin Îslamê?", is: "Şehadet & roja 1-ê", w: "💧 Rêbera Destnimêjê (10)", ws: "Wêne, dua & poster", p: "🕌 Rêbera Nimêjê (12)", ps: "Qible 146° & poster" },
    ur: { h: "✨ انٹرایکٹو تعلیمی گائیڈز (حقیقی تصاویر اور ویڈیو)", s: "آواز، دلائل اور پرنٹ کے قابل پوسٹرز کے ساتھ مرحلہ وار سیکھیں۔", i: "🌙 اسلام میں داخل ہونے کا طریقہ", is: "شہادت، آواز اور پہلا دن", w: "💧 وضو کا انٹرایکٹو طریقہ", ws: "10 مراحل اور اردو پوسٹر", p: "🕌 نماز کا انٹرایکٹو گائیڈ", ps: "12 مراحل، قبلہ 146° اور پوسٹر" },
    fa: { h: "✨ راهنماهای تعاملی آموزشی (تصاویر واقعی و ویدیو)", s: "گام‌به‌گام با تلفظ صوتی، مستندات و پوسترهای قابل چاپ بیاموزید.", i: "🌙 چگونه مسلمان شویم؟", is: "شرایط شهادتین و روز اول", w: "💧 آموزش تعاملی وضو", ws: "۱۰ مرحله و پوستر کامل", p: "🕌 شبیه‌ساز تعاملی نماز", ps: "۱۲ مرحله، قبله ۱۴۶° و پوستر" },
    ps: { h: "✨ تعاملي زده‌کړیز لارښودونه (انځورونه او ویډیو)", s: "ګام په ګام له غږ، دلائلو او پوسترونو سره زده کړه وکړئ.", i: "🌙 اسلام ته څنګه داخل شو؟", is: "شهادت او لومړۍ ورځ", w: "💧 د اودس تعاملي لارښود", ws: "۱۰ پړاوونه او پوستر", p: "🕌 د لمانځه تعاملي لارښود", ps: "۱۲ پړاوونه، قبله ۱۴۶° او پوستر" }
  };

  function buildInteractiveGuidesHubHtml(vis) {
    if (window.NKS_INTERACTIVE_GUIDES && typeof window.NKS_INTERACTIVE_GUIDES.buildHubBannerHtml === "function") {
      return window.NKS_INTERACTIVE_GUIDES.buildHubBannerHtml(currentLang, vis);
    }
    const showI = vis.guideEnterIslam !== false;
    const showW = vis.guideWudu !== false;
    const showP = vis.guidePrayer !== false;
    if (!showI && !showW && !showP) return "";
    const fb = IG_HUB_FALLBACK[currentLang] || IG_HUB_FALLBACK.nb;
    return `
      <div class="ig-hub-box">
        <div class="ig-hub-head">
          <h4>${U.escapeHtml(fb.h)}</h4>
          <p>${U.escapeHtml(fb.s)}</p>
        </div>
        <div class="ig-hub-grid">
          ${showI ? `<button type="button" class="ig-hub-card" data-ig-open="islam"><img src="images/guides/islam-welcome.webp?v=12.84" alt="" loading="lazy" width="320" height="180" /><div class="ig-hub-card-body"><strong class="ig-card-title-row">${nksIcoImg("faith")} <span>${U.escapeHtml(stripLeadingEmoji(fb.i))}</span></strong><span>${U.escapeHtml(fb.is)}</span></div></button>` : ""}
          ${showW ? `<button type="button" class="ig-hub-card" data-ig-open="wudu"><img src="images/guides/wudu-1-hands.webp?v=12.84" alt="" loading="lazy" width="320" height="180" /><div class="ig-hub-card-body"><strong class="ig-card-title-row">${nksIcoImg("wudu")} <span>${U.escapeHtml(stripLeadingEmoji(fb.w))}</span></strong><span>${U.escapeHtml(fb.ws)}</span></div></button>` : ""}
          ${showP ? `<button type="button" class="ig-hub-card" data-ig-open="prayer"><img src="images/guides/prayer-1-takbir.webp?v=12.84" alt="" loading="lazy" width="320" height="180" /><div class="ig-hub-card-body"><strong class="ig-card-title-row">${nksIcoImg("kaaba")} <span>${U.escapeHtml(stripLeadingEmoji(fb.p))}</span></strong><span>${U.escapeHtml(fb.ps)}</span></div></button>` : ""}
        </div>
      </div>`;
  }

  function updateCommunityToolLabels() {
    const lbl = COMMUNITY_TOOLS_NAV[currentLang] || COMMUNITY_TOOLS_NAV.nb;
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setTxt("dd-harstad-guide-label", lbl.guide);
    setTxt("dd-janazah-label", lbl.janazah);
    setTxt("dd-zakat-label", lbl.zakat);
    setTxt("qi-harstad-guide-label", lbl.guide);
    setTxt("qi-janazah-label", lbl.janazah);
    setTxt("qi-zakat-label", lbl.zakat);
    setTxt("ft-services-head", lbl.footerServicesHead || "Tjenester & guider");
    setTxt("ft-harstad-guide-label", lbl.guide);
    setTxt("ft-janazah-label", lbl.janazah);
    setTxt("ft-zakat-label", lbl.zakat);
    setTxt("harstad-guide-modal-title", lbl.guide);
    setTxt("janazah-modal-title", lbl.janazah);
    setTxt("zakat-modal-title", lbl.zakat + " (NOK)");
    const encUi = mergeUiWithCms("encyclopedia", (window.NKS_ENCYCLOPEDIA_UI && (window.NKS_ENCYCLOPEDIA_UI[currentLang] || window.NKS_ENCYCLOPEDIA_UI.nb)) || ENCYCLOPEDIA_NAV_FALLBACK[currentLang] || ENCYCLOPEDIA_NAV_FALLBACK.nb);
    setTxt("dd-encyclopedia-label", encUi.iconLabel);
    setTxt("qi-encyclopedia-label", encUi.iconLabel);
    setTxt("ft-encyclopedia-label", stripLeadingEmoji(encUi.iconLabel));
    setTxt("encyclopedia-modal-title", stripLeadingEmoji(encUi.modalTitle));
    setTxt("ft-annual-archive-label", ANNUAL_ARCHIVE_FOOTER_9[currentLang] || ANNUAL_ARCHIVE_FOOTER_9.nb);
  }

  function formatNokNum(val) {
    const n = Math.round(Number(val) || 0);
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }



  function renderDonateModal() {
    if (window.__NKS_MOD_MEM_DONATE && typeof window.__NKS_MOD_MEM_DONATE.renderDonate === "function") {
      return window.__NKS_MOD_MEM_DONATE.renderDonate();
    }
    const body = document.getElementById("donate-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(U.tMain("donateModalTitle")));
    Promise.all([(typeof window.NKS_ENSURE_DEFAULTS_SEED === "function" ? window.NKS_ENSURE_DEFAULTS_SEED() : Promise.resolve(true)), ensureAppModule("mem_donate", "js/mod-membership-donate.js?v=12.84", () => !!window.__NKS_MOD_MEM_DONATE)]).then((r) => Boolean(r[1])).then((ok) => {
      const m = document.getElementById("modal-donate");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_MEM_DONATE.renderDonate();
      else if (!ok && body) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
    });
  }
  // =========================================================================
  // 12A. COMPREHENSIVE 7-LANGUAGE ISLAMIC ENCYCLOPEDIA + NORTHERN NORWAY + QAF AI
  // =========================================================================


  function stripEncMarkdown(rawText) {
    return String(rawText || "")
      .replace(/\*\*([^*\n]+)\*\*/g, "$1")
      .replace(/(^|[\s(«"'])\*([^*\n]+)\*(?=[\s.,;:!?»)"']|$)/g, "$1$2")
      .replace(/`([^`\n]+)`/g, "$1");
  }

  function formatEncEssayHtml(rawText) {
    const paras = String(rawText || "").split(/\n+/).map(s => s.trim()).filter(Boolean);
    if (!paras.length) return "";
    return paras.map((p) => {
      let safe = U.escapeHtml(p)
        .replace(/﴿([^﴾]+)﴾/g, '<span class="enc-ayah-inline" dir="rtl" lang="ar">﴿$1﴾</span>')
        .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
        .replace(/(^|[\s(«&quot;'])\*([^*\n]+)\*(?=[\s.,;:!?»)&quot;']|$)/g, "$1<em>$2</em>")
        .replace(/`([^`\n]+)`/g, '<span class="enc-formula-inline" dir="ltr">$1</span>');
      const isBullet = p.startsWith("• ") || p.startsWith("- ") || /^[1-9][.)]\s+/.test(p);
      return `<p class="${isBullet ? "enc-essay-point" : "enc-essay-p"}">${safe}</p>`;
    }).join("");
  }

  const ENC_CARD_TOOLS_9 = {
    nb: { copyBtn: "🔗 Kopier lenke", copyTitle: "Kopier direkte lenke til dette kortet", copied: "✅ Direkte lenke til kortet er kopiert!", topBtn: "↑ Toppen", topTitle: "Tilbake til toppen av kortet", quoteLbl: "💬 Sitert fra forsker / lærd:" },
    en: { copyBtn: "🔗 Copy Link", copyTitle: "Copy direct link to this card", copied: "✅ Direct card link copied!", topBtn: "↑ Top", topTitle: "Scroll to top of this card", quoteLbl: "💬 Scholar Quote:" },
    ar: { copyBtn: "🔗 نسخ الرابط", copyTitle: "نسخ الرابط المباشر لهذه البطاقة", copied: "✅ تم نسخ الرابط المباشر للبطاقة!", topBtn: "↑ أعلى البطاقة", topTitle: "العودة إلى أعلى هذه البطاقة", quoteLbl: "💬 من كلام العالم / الشهادة الموثّقة:" },
    ur: { copyBtn: "🔗 لنک کاپی کریں", copyTitle: "اس کارڈ کا براہِ راست لنک کاپی کریں", copied: "✅ کارڈ کا براہِ راست لنک کاپی ہو گیا!", topBtn: "↑ اوپر", topTitle: "اس کارڈ کے آغاز پر جائیں", quoteLbl: "💬 عالمِ دین / سائنسدان کا قول:" },
    fa: { copyBtn: "🔗 کپی لینک", copyTitle: "کپی لینک مستقیم این کارت", copied: "✅ لینک مستقیم کارت کپی شد!", topBtn: "↑ بالای کارت", topTitle: "بازگشت به بالای این کارت", quoteLbl: "💬 نقل‌قول از عالم / پژوهشگر:" },
    ps: { copyBtn: "🔗 لینک کاپي", copyTitle: "د دې کارت مستقیم لینک کاپي کړئ", copied: "✅ د کارت مستقیم لینک کاپي شو!", topBtn: "↑ پورته", topTitle: "د دې کارت سر ته لاړ شئ", quoteLbl: "💬 د عالم / پوه وینا:" },
    so: { copyBtn: "🔗 Koobiyee Link", copyTitle: "Koobiyee linkiga tooska ah ee kaarkan", copied: "✅ Linkiga kaarka waa la koobiyeeyay!", topBtn: "↑ Kor", topTitle: "Ku noqo korka kaarkan", quoteLbl: "💬 Hadalka Caalimka:" },
    tr: { copyBtn: "🔗 Bağlantı", copyTitle: "Bu kartın doğrudan bağlantısını kopyala", copied: "✅ Kartın doğrudan bağlantısı kopyalandı!", topBtn: "↑ Başa", topTitle: "Bu kartın başına dön", quoteLbl: "💬 Âlim / Bilim İnsanı Sözü:" },
    ku: { copyBtn: "🔗 Girêdanê Kopî", copyTitle: "Girêdana rasterast a vê kartê kopî bike", copied: "✅ Girêdana rasterast a kartê hate kopîkirin!", topBtn: "↑ Jor", topTitle: "Vegere serê vê kartê", quoteLbl: "💬 Gotina Zanyarî:" }
  };

  const ENC_BOOKLET_9 = {
    nb: { btn: "A4-hefte", title: "Skriv ut som komplett A4-hefte med forside og innholdsfortegnelse", toc: "Innholdsfortegnelse", items: "emner", issued: "Utgitt av", verse: "«Si: Er de som vet likestilt med de som ikke vet?» (Koranen 39:9)", openPrayer: "🕌 Åpne interaktiv bønneguide", openZakat: "🧮 Åpne Zakat-kalkulator", openNorth: "❄️ Se regler for Nord-Norge", openWudu: "💧 Åpne interaktiv Wudu-guide", btnAll: "Komplett A4-hefte (alle seksjoner)", titleAll: "Skriv ut hele leksikonet (alle seksjoner og 142 emner samlet) som ett A4-hefte med forside og innholdsfortegnelse", allVolTitle: "Komplett Islamsk Leksikon — Alle seksjoner", loadingAll: "⏳ Laster alle leksikonseksjoner for komplett hefte...", prevCard: "← Forrige", nextCard: "Neste →" },
    en: { btn: "A4 Booklet", title: "Print as a Deluxe A4 Booklet with Cover & Table of Contents", toc: "Table of Contents", items: "topics", issued: "Published by", verse: "“Say: Are those who know equal to those who do not know?” (Quran 39:9)", openPrayer: "🕌 Open Interactive Prayer Guide", openZakat: "🧮 Open Zakah Calculator", openNorth: "❄️ View North Norway Rulings", openWudu: "💧 Open Interactive Wudu Guide", btnAll: "Complete A4 Booklet (All Sections)", titleAll: "Export the entire Encyclopedia (all sections and 142 topics together) as one unified A4 Booklet with Cover & TOC", allVolTitle: "Complete Islamic Encyclopedia — All Sections", loadingAll: "⏳ Loading all encyclopedia sections for complete booklet...", prevCard: "← Prev", nextCard: "Next →" },
    ar: { btn: "كتيب A4", title: "طباعة القسم ككتيب A4 فاخر بغلاف وفهرس محتويات", toc: "فهرس المحتويات", items: "موضوعاً", issued: "إصدار", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ [الزمر: 9]", openPrayer: "🕌 افتح دليل الصلاة التفاعلي", openZakat: "🧮 افتح حاسبة الزكاة", openNorth: "❄️ راجع أحكام شمال النرويج", openWudu: "💧 افتح دليل الوضوء التفاعلي", btnAll: "كتيب A4 شامل (كافة الأقسام)", titleAll: "تصدير الموسوعة الكاملة بجميع أقسامها الرئيسية والفرعية (142 موضوعاً دفعةً واحدة) ككتيب A4 فاخر بغلاف وفهرس مقسّم", allVolTitle: "الموسوعة الإسلامية الشاملة — كافة الأقسام", loadingAll: "⏳ جارٍ تحميل جميع أقسام الموسوعة لتجهيز الكتيب الشامل...", prevCard: "← السابقة", nextCard: "التالية →" },
    ur: { btn: "A4 کتابچہ", title: "غلاف اور فہرست کے ساتھ A4 کتابچہ پرنٹ کریں", toc: "فہرستِ مضامین", items: "موضوعات", issued: "اشاعت", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (39:9)", openPrayer: "🕌 نماز کا انٹرایکٹو گائیڈ کھولیں", openZakat: "🧮 زکوٰۃ کیلکولیٹر کھولیں", openNorth: "❄️ شمالی ناروے کے احکام دیکھیں", openWudu: "💧 انٹرایکٹو وضو گائیڈ کھولیں", btnAll: "مکمل A4 کتابچہ (تمام شعبے)", titleAll: "مکمل انسائیکلوپیڈیا (تمام شعبے اور 142 موضوعات ایک ساتھ) غلاف اور فہرست کے ساتھ A4 کتابچہ پرنٹ کریں", allVolTitle: "مکمل اسلامی انسائیکلوپیڈیا — تمام شعبے", loadingAll: "⏳ مکمل کتابچے کے لیے تمام شعبے لوڈ ہو رہے ہیں...", prevCard: "← پچھلا", nextCard: "اگلا →" },
    fa: { btn: "کتابچه A4", title: "چاپ به صورت کتابچه A4 با جلد و فهرست مطالب", toc: "فهرست مطالب", items: "موضوع", issued: "انتشار", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (۳۹:۹)", openPrayer: "🕌 راهنمای تعاملی نماز", openZakat: "🧮 ماشین‌حساب زکات", openNorth: "❄️ احکام شمال نروژ", openWudu: "💧 راهنمای تعاملی وضو", btnAll: "کتابچه کامل A4 (همه بخش‌ها)", titleAll: "خروجی کامل دانشنامه شامل همه بخش‌ها و ۱۴۲ موضوع به صورت یک کتابچه یکپارچه A4 با جلد و فهرست", allVolTitle: "دانشنامه کامل اسلامی — همه بخش‌ها", loadingAll: "⏳ در حال بارگذاری همه بخش‌ها برای کتابچه کامل...", prevCard: "← قبلی", nextCard: "بعدی →" },
    ps: { btn: "A4 کتابچه", title: "له پوښ او فهرست سره د A4 کتابچې چاپ", toc: "د منځپانګو فهرست", items: "موضوعات", issued: "خپرونه", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (۳۹:۹)", openPrayer: "🕌 د لمانځه تعاملي لارښود", openZakat: "🧮 د زکات محاسبه کوونکی", openNorth: "❄️ د شمالي ناروې احکام", openWudu: "💧 د اودس تعاملي لارښود", btnAll: "بشپړ A4 کتابچه (ټولې برخې)", titleAll: "د ټول پوهنغونډ (ټولې برخې او ۱۴۲ موضوعات یوځای) د پوښ او فهرست سره د A4 کتابچې چاپ", allVolTitle: "بشپړ اسلامي پوهنغونډ — ټولې برخې", loadingAll: "⏳ د بشپړې کتابچې لپاره ټولې برخې بارېږي...", prevCard: "← مخکینی", nextCard: "راتلونکی →" },
    so: { btn: "Buug A4", title: "Daabac Buug A4 ah oo leh dabool iyo tusmo", toc: "Tusmada Mawduucyada", items: "mawduuc", issued: "Waxaa daabacay", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (39:9)", openPrayer: "🕌 Fur Hagaha Salaadda", openZakat: "🧮 Fur Xisaabiyaha Zakada", openNorth: "❄️ Eeg Axkaamta Waqooyiga Norway", openWudu: "💧 Fur Hagaha Weesada", btnAll: "Buug A4 Dhammaystiran (Dhammaan)", titleAll: "Daabac dhammaan qaybaha Qaamuuska (142 mawduuc hal mar) iyagoo hal buug A4 ah oo leh dabool iyo tusmo", allVolTitle: "Qaamuuska Islaamka oo Dhammaystiran — Dhammaan Qaybaha", loadingAll: "⏳ Waxaa la soo dejinayaa dhammaan qaybaha buugga...", prevCard: "← Hore", nextCard: "Xiga →" },
    tr: { btn: "A4 Kitapçık", title: "Kapak ve İçindekiler ile A4 Kitapçık olarak yazdır", toc: "İçindekiler", items: "konu", issued: "Yayınlayan", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (39:9)", openPrayer: "🕌 Etkileşimli Namaz Rehberi", openZakat: "🧮 Zekât Hesaplayıcı", openNorth: "❄️ Kuzey Norveç Hükümleri", openWudu: "💧 Etkileşimli Abdest Rehberi", btnAll: "Tam A4 Kitapçık (Tüm Bölümler)", titleAll: "Tüm ansiklopediyi (bütün bölümler ve 142 konu bir arada) kapaklı ve içindekiler listeli tek A4 kitapçık olarak yazdır", allVolTitle: "Kapsamlı İslam Ansiklopedisi — Tüm Bölümler", loadingAll: "⏳ Tam kitapçık için tüm bölümler yükleniyor...", prevCard: "← Önceki", nextCard: "Sonraki →" },
    ku: { btn: "Pirtûkok A4", title: "Wek Pirtûkoka A4 bi berg û pêrist çap bike", toc: "Pêrist", items: "mijar", issued: "Weşan", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (39:9)", openPrayer: "🕌 Rêbera Nimêjê Veke", openZakat: "🧮 Hesabkerê Zekatê Veke", openNorth: "❄️ Rêzikên Bakurê Norwêcê", openWudu: "💧 Rêbera Destnimêjê Veke", btnAll: "Pirtûkoka A4 ya Temam (Hemû Beş)", titleAll: "Hemû ansîklopediyê (hemû beş û 142 mijar bi hev re) wek yek pirtûkoka A4 bi berg û pêrist çap bike", allVolTitle: "Ansîklopediya Îslamî ya Temam — Hemû Beş", loadingAll: "⏳ Hemû beş ji bo pirtûkoka temam tên barkirin...", prevCard: "← Berê", nextCard: "Pêş →" }
  };

  function buildEncyclopediaBookletHtml(cfg) {
    const o = cfg || {};
    const bk = ENC_BOOKLET_9[currentLang] || ENC_BOOKLET_9.nb;
    const isRtl = typeof o.isRtl === "boolean" ? o.isRtl : isRtlLangCode(currentLang);
    const orgName = U.tMain("footerOrgName") || "Nor Kultursenter";
    const orgAddr = U.tMain("footerAddress") || "Strandgata 19, 9405 Harstad";
    const orgNr = U.tMain("footerOrgNr") || "Org.nr. 995 361 485";
    const secTitle = String(o.sectionTitle || "Encyclopedia").trim();
    const verseStr = String(o.verse || bk.verse).trim();
    const directUrl = String(o.directUrl || `${getSiteOriginUrl()}?open=encyclopedia`).trim();
    const todayStr = new Date().toISOString().slice(0, 10);
    const tocList = Array.isArray(o.tocItems) ? o.tocItems : [];

    const coverHtml = `
      <div class="nks-booklet-cover">
        <div>
          <img src="${U.escapeHtml(getBrandLogoUrl())}" class="nks-booklet-cover-logo print-keep-color" alt="${U.escapeHtml(orgName)}" width="92" height="92" loading="eager" decoding="sync" />
          <div class="nks-booklet-cover-org">${U.escapeHtml(orgName)}</div>
          <div class="nks-booklet-cover-sub">${isRtl && U.isolateLtrHtml ? U.isolateLtrHtml(`${U.escapeHtml(orgAddr)} • ${U.escapeHtml(orgNr)}`) : `${U.escapeHtml(orgAddr)} • ${U.escapeHtml(orgNr)}`}</div>
        </div>
        <div>
          <div class="nks-booklet-cover-rule"></div>
          <h1 class="nks-booklet-cover-title">${U.escapeHtml(secTitle)}</h1>
          <div class="nks-booklet-cover-verse">${U.escapeHtml(verseStr)}</div>
          <div class="nks-booklet-cover-rule"></div>
        </div>
        <div class="nks-booklet-cover-meta">
          <div>${U.escapeHtml(bk.issued)}: <strong>${U.escapeHtml(orgName)}</strong> • <span dir="ltr">${U.escapeHtml(todayStr)}</span>${(() => { const _realCnt = tocList.filter(t => !(t && typeof t === "object" && t.isSecHeader)).length; return _realCnt ? ` • ${_realCnt} ${U.escapeHtml(bk.items)}` : ""; })()}</div>
          <div class="nks-p-056" dir="ltr">${U.escapeHtml(directUrl)}</div>
        </div>
      </div>`;

    const tocHtml = tocList.length ? `
      <div class="nks-booklet-toc">
        <div class="nks-booklet-toc-title">${U.escapeHtml(bk.toc)} (${tocList.filter(t => !(t && typeof t === "object" && t.isSecHeader)).length})</div>
        ${(() => {
          let seqNum = 0;
          return tocList.map((t) => {
            if (t && typeof t === "object" && t.isSecHeader) {
              return `<div class="nks-booklet-toc-sec">${U.escapeHtml(t.label)} (${t.count})</div>`;
            }
            seqNum += 1;
            const txt = (t && typeof t === "object") ? (t.label || "") : String(t || "");
            return `<div class="nks-booklet-toc-item"><strong>${seqNum}.</strong> ${U.escapeHtml(txt)}</div>`;
          }).join("");
        })()}
      </div>
      <div class="doc-a4-page-break"></div>` : "";

    return buildPrintLayoutHtml({
      title: orgName,
      metaRightHtml: "",
      bodyHtml: coverHtml + tocHtml + (o.bodyHtml || ""),
      directUrl,
      isRtl
    });
  }

  window.NKS_PRINT_BOOKLET = (cfg) => {
    const o = cfg || {};
    const html = buildEncyclopediaBookletHtml(o);
    printOrMobilePdf(html, o.fileName || "NKS-Harstad-Booklet.pdf", U.tMain("footerOrgName"), {
      directUrl: o.directUrl || `${getSiteOriginUrl()}?open=encyclopedia`,
      shareTitle: o.sectionTitle || "NKS Booklet"
    });
  };

  const ENC_MOD_FALLBACK_9 = {"nb": {"modeDialogue": "✨ Visshet & kunnskapsdialog", "catLabel": "✨ Visshetens horisonter & kunnskapsdialog", "modeSci": "🔭 Vitenskapelige tegn", "catSci": "🔭 Koranen & vitenskapelige tegn", "modeLang": "✒️ Språklig mirakel & retorikk", "catLang": "✒️ Språklig mirakel, retorikk & åpenbaringsårsaker", "favAdd": "☆ Lagre", "favSaved": "⭐ Lagret", "favFilter": "⭐ Min leseliste", "openQuranBtn": "📖 Åpne verset i Koranen", "progLbl": "Leseprogresjon i denne løypen:", "readMin": "min lesing", "readBadge": "✓ Lest", "markReadBtn": "✓ Merk som lest", "markUnreadBtn": "↺ Fjern lest-merke", "printOneBtn": "🖨️ Skriv ut tema (A4)"}, "en": {"modeDialogue": "✨ Horizons of Certainty", "catLabel": "✨ Horizons of Certainty & Thoughtful Dialogue", "modeSci": "🔭 Scientific Signs", "catSci": "🔭 Scientific Signs & Cosmic Verses", "modeLang": "✒️ Linguistic & Rhetorical", "catLang": "✒️ Linguistic Miracles, Rhetoric & Asbab al-Nuzul", "favAdd": "☆ Save", "favSaved": "⭐ Saved", "favFilter": "⭐ My Reading List", "openQuranBtn": "📖 Open Verse in Mushaf", "progLbl": "Track Reading Progress:", "readMin": "min read", "readBadge": "✓ Read", "markReadBtn": "✓ Mark as Read", "markUnreadBtn": "↺ Unmark Read", "printOneBtn": "🖨️ Print Topic (A4)"}, "ar": {"modeDialogue": "✨ آفاق اليقين والحوار", "catLabel": "✨ آفاق اليقين والحوار المعرفي", "modeSci": "🔭 الإعجاز العلمي والكوني", "catSci": "🔭 الإعجاز العلمي والآيات الكونية", "modeLang": "✒️ الإعجاز اللغوي والبياني", "catLang": "✒️ الإعجاز اللغوي والبياني وأسباب النزول", "favAdd": "☆ حفظ للمفضلة", "favSaved": "⭐ محفوظ", "favFilter": "⭐ قائمة القراءة المفضلة", "openQuranBtn": "📖 افتح الآية الشاهدة في المصحف", "progLbl": "تقدمك في قراءة هذا المسار:", "readMin": "دقيقة قراءة", "readBadge": "✓ مقروء", "markReadBtn": "✓ تمّت القراءة", "markUnreadBtn": "↺ إلغاء علامة القراءة", "printOneBtn": "🖨️ طباعة هذه البطاقة (A4)"}, "so": {"modeDialogue": "✨ Yaqiinta & Wada-hadalka", "catLabel": "✨ Aragtida Yaqiinta & Wada-hadalka Aqoonta", "modeSci": "🔭 Mucjisooyinka Cilmiga", "catSci": "🔭 Mucjisooyinka Cilmiga ee Quraanka", "modeLang": "✒️ Mucjisada Luqadda", "catLang": "✒️ Mucjisada Luqadda Quraanka & Sababaha Soo-degidda", "favAdd": "☆ Kaydi", "favSaved": "⭐ Kaydsan", "favFilter": "⭐ Liiskayga Akhriska", "openQuranBtn": "📖 Fur Aayadda Quraanka", "progLbl": "Horumarka Akhriska Waddadan:", "readMin": "daqiiqo akhris", "readBadge": "✓ La akhriyay", "markReadBtn": "✓ Calaamadee in la akhriyay", "markUnreadBtn": "↺ Ka saar calaamadda", "printOneBtn": "🖨️ Daabac Mawduucan (A4)"}, "tr": {"modeDialogue": "✨ Yakin Ufukları & Diyalog", "catLabel": "✨ Yakin Ufukları ve Bilgi Diyaloğu", "modeSci": "🔭 Bilimsel İşaretler", "catSci": "🔭 Kur'an'da Bilimsel ve Kevnî İşaretler", "modeLang": "✒️ Dil Mucizesi & Belâgat", "catLang": "✒️ Kur'an'ın Dil Mucizesi, Belâgat & Nüzul Sebepleri", "favAdd": "☆ Kaydet", "favSaved": "⭐ Kayıtlı", "favFilter": "⭐ Okuma Listem", "openQuranBtn": "📖 Ayeti Mushaf'ta Aç", "progLbl": "Bu Parkurdaki Okuma İlerlemeniz:", "readMin": "dk okuma", "readBadge": "✓ Okundu", "markReadBtn": "✓ Okundu İşaretle", "markUnreadBtn": "↺ İşareti Kaldır", "printOneBtn": "🖨️ Bu Konuyu Yazdır (A4)"}, "ku": {"modeDialogue": "✨ Asoyên Yaqînê & Diyalog", "catLabel": "✨ Asoyên Yaqînê & Diyaloga Zanistî", "modeSci": "🔭 Nîşanên Zanistî", "catSci": "🔭 Nîşanên Zanistî yên Quranê", "modeLang": "✒️ Mucîzeya Zimanî", "catLang": "✒️ Mucîzeya Zimanî ya Quranê & Sedemên Daketinê", "favAdd": "☆ Tomar bike", "favSaved": "⭐ Tomarkirî", "favFilter": "⭐ Lîsteya Min a Xwendinê", "openQuranBtn": "📖 Ayetê di Quranê de Veke", "progLbl": "Pêşveçûna Xwendina te di vê Rêçê de:", "readMin": "xulek xwendin", "readBadge": "✓ Hat xwendin", "markReadBtn": "✓ Wek Xwendî Nîşan bike", "markUnreadBtn": "↺ Nîşanê Rake", "printOneBtn": "🖨️ Vê Mijarê Çap bike (A4)"}, "ur": {"modeDialogue": "✨ آفاقِ یقین و مکالمہ", "catLabel": "✨ آفاقِ یقین اور علمی مکالمہ", "modeSci": "🔭 سائنسی اعجاز", "catSci": "🔭 قرآن کے سائنسی اور کائناتی اعجاز", "modeLang": "✒️ لسانی و بیانی اعجاز", "catLang": "✒️ قرآن کا لسانی و بیانی اعجاز اور اسبابِ نزول", "favAdd": "☆ محفوظ کریں", "favSaved": "⭐ محفوظ شدہ", "favFilter": "⭐ میری مطالعہ فہرست", "openQuranBtn": "📖 مصحف میں متعلقہ آیت کھولیں", "progLbl": "اس سلسلے میں آپ کے مطالعے کی پیشرفت:", "readMin": "منٹ مطالعہ", "readBadge": "✓ مطالعہ مکمل", "markReadBtn": "✓ مطالعہ شدہ نشان لگائیں", "markUnreadBtn": "↺ نشان ہٹائیں", "printOneBtn": "🖨️ یہ موضوع پرنٹ کریں (A4)"}, "fa": {"modeDialogue": "✨ افق‌های یقین و گفتگو", "catLabel": "✨ افق‌های یقین و گفتگوی معرفتی", "modeSci": "🔭 اعجاز علمی و کیهانی", "catSci": "🔭 اعجاز علمی و آیات کیهانی قرآن", "modeLang": "✒️ اعجاز زبانی و بیانی", "catLang": "✒️ اعجاز زبانی و بیانی قرآن و اسباب نزول", "favAdd": "☆ ذخیره", "favSaved": "⭐ ذخیره‌شده", "favFilter": "⭐ فهرست مطالعه من", "openQuranBtn": "📖 گشودن آیه شاهد در مصحف", "progLbl": "پیشرفت مطالعه شما در این مسیر:", "readMin": "دقیقه مطالعه", "readBadge": "✓ خوانده‌شده", "markReadBtn": "✓ نشان‌گذاری به‌عنوان خوانده‌شده", "markUnreadBtn": "↺ حذف نشان", "printOneBtn": "🖨️ چاپ این موضوع (A4)"}, "ps": {"modeDialogue": "✨ د یقین افقونه او مکالمه", "catLabel": "✨ د یقین افقونه او علمي مکالمه", "modeSci": "🔭 علمي او کایناتي اعجاز", "catSci": "🔭 د قرآن علمي او کایناتي اعجاز", "modeLang": "✒️ ژبنی او بیاني اعجاز", "catLang": "✒️ د قرآن ژبني او بیاني اعجاز او د نزول اسباب", "favAdd": "☆ خوندي کول", "favSaved": "⭐ خوندي شو", "favFilter": "⭐ زما د لوستلو لېست", "openQuranBtn": "📖 اړوند آیت په مصحف کې خلاص کړئ", "progLbl": "په دې لار کې ستاسو د لوستلو پرمختګ:", "readMin": "دقیقې لوستل", "readBadge": "✓ لوستل شوی", "markReadBtn": "✓ د لوستل شوي نښه", "markUnreadBtn": "↺ نښه لرې کړئ", "printOneBtn": "🖨️ دا موضوع چاپ کړئ (A4)"}};

  const ENC_LOAD_ERR_9 = {
    nb: { enc: "⚠️ Kunne ikke laste leksikondata. Vennligst oppdater siden.", ig: "⚠️ Kunne ikke laste interaktive guider. Vennligst oppdater siden." },
    en: { enc: "⚠️ Could not load encyclopedia data. Please refresh.", ig: "⚠️ Could not load interactive guides. Please refresh." },
    ar: { enc: "⚠️ تعذّر تحميل بيانات الموسوعة. يرجى تحديث الصفحة.", ig: "⚠️ تعذّر تحميل الأدلة التفاعلية. يرجى تحديث الصفحة." },
    ur: { enc: "⚠️ انسائیکلوپیڈیا کا ڈیٹا لوڈ نہ ہو سکا۔ براہِ کرم صفحہ ریفریش کریں۔", ig: "⚠️ انٹرایکٹو گائیڈز لوڈ نہ ہو سکے۔ براہِ کرم صفحہ ریفریش کریں۔" },
    fa: { enc: "⚠️ بارگذاری داده‌های دانشنامه ممکن نشد. لطفاً صفحه را تازه‌سازی کنید.", ig: "⚠️ بارگذاری راهنماهای تعاملی ممکن نشد. لطفاً صفحه را تازه‌سازی کنید." },
    ps: { enc: "⚠️ د پوهنغونډ معلومات بار نه شول. مهرباني وکړئ پاڼه تازه کړئ.", ig: "⚠️ تعاملي لارښودونه بار نه شول. مهرباني وکړئ پاڼه تازه کړئ." },
    so: { enc: "⚠️ Lama soo dejin karin xogta qaamuuska. Fadlan cusboonaysii bogga.", ig: "⚠️ Lama soo dejin karin hagayaasha. Fadlan cusboonaysii bogga." },
    tr: { enc: "⚠️ Ansiklopedi verileri yüklenemedi. Lütfen sayfayı yenileyin.", ig: "⚠️ Etkileşimli rehberler yüklenemedi. Lütfen sayfayı yenileyin." },
    ku: { enc: "⚠️ Daneyên ansîklopediyê nehatin barkirin. Ji kerema xwe rûpelê nû bikin.", ig: "⚠️ Rêberên înteraktîf nehatin barkirin. Ji kerema xwe rûpelê nû bikin." }
  };

  const ENC_LARGE_MOBILE_PDF_9 = {
    nb: (n) => `Du er i ferd med å eksportere ${n} emner samtidig på mobil. Det kan ta litt tid eller bruke mye minne. For raskest resultat anbefaler vi å velge en enkelt kategori eller bruke datamaskin.\n\nVil du fortsette likevel?`,
    en: (n) => `You are about to export ${n} topics at once on mobile. This may take a few seconds or use significant memory. For best speed, consider selecting a single category or using a computer.\n\nContinue anyway?`,
    ar: (n) => `أنت على وشك طباعة/تصدير ${n} موضوعاً دفعةً واحدة على الهاتف، وقد يستغرق ذلك بضع ثوانٍ أو يستهلك ذاكرة الجهاز. للحصول على أسرع نتيجة يُنصح باختيار قسم فرعي محدد أو استخدام الحاسوب.\n\nهل تودّ المتابعة الآن؟`,
    ur: (n) => `آپ موبائل پر ایک ساتھ ${n} موضوعات ایکسپورٹ کرنے جا رہے ہیں، جس میں کچھ وقت لگ سکتا ہے۔ تیز تر نتیجے کے لیے کوئی ایک ذیلی سیکشن یا کمپیوٹر منتخب کریں۔\n\nکیا آپ جاری رکھنا چاہتے ہیں؟`,
    fa: (n) => `در حال خروجی گرفتن از ${n} موضوع به صورت همزمان در موبایل هستید که ممکن است چند ثانیه زمان ببرد. برای سرعت بیشتر، انتخاب یک بخش فرعی یا استفاده از کامپیوتر پیشنهاد می‌شود.\n\nآیا مایل به ادامه هستید؟`,
    ps: (n) => `تاسو په موبایل کې یوځای ${n} موضوعات صادروئ چې ممکن څو ثانیې وخت ونیسي. د چټکتیا لپاره یوې ځانګړې برخې یا کمپیوټر کارول غوره دي.\n\nآیا دوام ورکوئ؟`,
    so: (n) => `Waxaad mobilka ku daabacaysaa ${n} mawduuc hal mar, taas oo qaadan karta dhowr ilbiriqsi. Waxaa habboon inaad doorato qayb gaar ah ama kombiyuutar.\n\nMa sii waddaa?`,
    tr: (n) => `Mobilde aynı anda ${n} konu dışa aktarmak üzeresiniz; bu işlem birkaç saniye sürebilir. Daha hızlı sonuç için tek bir alt bölüm veya bilgisayar önerilir.\n\nYine de devam edilsin mi?`,
    ku: (n) => `Hûn li ser telefonê bi hev re ${n} mijaran derdixin; dibe ku çend çirkeyan bigire. Ji bo leza çêtir beşek taybet an kompîtur tê pêşniyarkirin.\n\nHûn dixwazin bidomînin?`
  };
  function confirmLargeMobileExport(count) {
    if (count <= 25) return true;
    const isMob = typeof window !== "undefined" && window.innerWidth <= 768;
    if (!isMob) return true;
    const fn = ENC_LARGE_MOBILE_PDF_9[currentLang] || ENC_LARGE_MOBILE_PDF_9.nb;
    return typeof window.confirm === "function" ? window.confirm(fn(count)) : true;
  }

  function wrapCanvasLines(ctx, text, maxWidth, maxLines) {
    const words = String(text || "").replace(/\s+/g, " ").trim().split(" ");
    const lines = [];
    let cur = "";
    for (let i = 0; i < words.length; i++) {
      const test = cur ? (cur + " " + words[i]) : words[i];
      if (ctx.measureText(test).width <= maxWidth) {
        cur = test;
      } else {
        if (cur) lines.push(cur);
        cur = words[i];
        if (maxLines && lines.length >= maxLines - 1) break;
      }
    }
    if (cur) lines.push(cur);
    return maxLines ? lines.slice(0, maxLines) : lines;
  }


  function ensureEncUiModule() {
    return ensureAppModule("enc_ui", "js/mod-encyclopedia.js?v=12.84", () => !!window.__NKS_MOD_ENC);
  }

  function renderEncyclopediaModal() {
    if (window.__NKS_MOD_ENC && typeof window.__NKS_MOD_ENC.render === "function") {
      return window.__NKS_MOD_ENC.render();
    }
    const body = document.getElementById("encyclopedia-modal-body");
    const fbLbl = (ENCYCLOPEDIA_NAV_FALLBACK[currentLang] || ENCYCLOPEDIA_NAV_FALLBACK.nb).iconLabel;
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(fbLbl);
    ensureEncUiModule().then((ok) => {
      const m = document.getElementById("modal-encyclopedia");
      if (ok && m && m.classList.contains("open") && window.__NKS_MOD_ENC) window.__NKS_MOD_ENC.render();
      else if (!ok && body) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
    });
  }

  // =========================================================================
  // 12B. HARSTAD LIFE GUIDE (SERVICES, BUA & KIDS, HALAL DIRECTORY, TRANSPORT)
  // =========================================================================
  let harstadGuideTab = "services"; // services | kids | leisure | halal | transport
  let harstadLeisureFilter = "all"; // all | park | beach | kids

  function renderHarstadGuideModal() {
    if (window.__NKS_MOD_HARSTAD && typeof window.__NKS_MOD_HARSTAD.render === "function") {
      return window.__NKS_MOD_HARSTAD.render();
    }
    const body = document.getElementById("harstad-guide-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji((COMMUNITY_TOOLS_NAV[currentLang] || COMMUNITY_TOOLS_NAV.nb).guide));
    Promise.all([(typeof window.NKS_ENSURE_DEFAULTS_SEED === "function" ? window.NKS_ENSURE_DEFAULTS_SEED() : Promise.resolve(true)), ensureAppModule("harstad", "js/mod-harstad-guide.js?v=12.84", () => !!window.__NKS_MOD_HARSTAD)]).then((r) => Boolean(r[1])).then((ok) => {
      const m = document.getElementById("modal-harstad-guide");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_HARSTAD.render();
      else if (!ok && body) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
    });
  }
  // =========================================================================
  // 12C. JANAZAH & MUSLIM BURIAL PROCEDURES GUIDE (HARSTAD / NORWAY)
  // =========================================================================
  function renderJanazahModal() {
    if (window.__NKS_MOD_CONTACT_JANAZAH && typeof window.__NKS_MOD_CONTACT_JANAZAH.renderJanazah === "function") {
      return window.__NKS_MOD_CONTACT_JANAZAH.renderJanazah();
    }
    const body = document.getElementById("janazah-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji((COMMUNITY_TOOLS_NAV[currentLang] || COMMUNITY_TOOLS_NAV.nb).janazah));
    ensureAppModule("contact_janazah", "js/mod-contact-janazah.js?v=12.84", () => !!window.__NKS_MOD_CONTACT_JANAZAH).then((ok) => {
      const m = document.getElementById("modal-janazah");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_CONTACT_JANAZAH.renderJanazah();
      else if (!ok && body) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
    });
  }
  // =========================================================================
  // 12D. INTERACTIVE ZAKAT & ZAKAT AL-FITR CALCULATOR (NOK)
  // =========================================================================
  let zakatActiveTab = "mal"; // mal | fitr

  const ASTRO_BTN_9 = {
    nb: "Astronomi & Månefase (Harstad)",
    en: "Astronomy & Moon Phase (Harstad)",
    ar: "الفلك وطور الهلال (هارستاد)",
    so: "Xiddigiska & Dayaxa (Harstad)",
    tr: "Astronomi & Ay Evresi (Harstad)",
    ku: "Stêrnasî & Qonaxa Heyvê",
    ur: "فلکیات اور چاند کا مرحلہ",
    fa: "نجوم و فاز ماه (هارستاد)",
    ps: "ستورپوهنه او د سپوږمۍ پړاو"
  };

  const CELESTIAL_HDR_9 = {
    nb: { east: "Øst", noon: "Zaval", west: "Vest", polarNight: "Mørketid", midnightSun: "Midnattssol", longDay: "Lyse netter", normal: "Solbane · Harstad" },
    en: { east: "East", noon: "Noon", west: "West", polarNight: "Polar Night", midnightSun: "Midnight Sun", longDay: "Bright Nights", normal: "Sun Arc · Harstad" },
    ar: { east: "شرق", noon: "زوال", west: "غرب", polarNight: "الليل القطبي", midnightSun: "شمس منتصف الليل", longDay: "ليالٍ مضيئة", normal: "مسار الشمس · هارستاد" },
    so: { east: "Bari", noon: "Duhur", west: "Galbeed", polarNight: "Habeen Qutbi", midnightSun: "Qorraxda Saqda Dhexe", longDay: "Habeenno Iftiin", normal: "Qorraxda · Harstad" },
    tr: { east: "Doğu", noon: "Zeval", west: "Batı", polarNight: "Kutup Gecesi", midnightSun: "Gece Yarısı Güneşi", longDay: "Aydınlık Geceler", normal: "Güneş Yayı · Harstad" },
    ku: { east: "Rojhilat", noon: "Nîvro", west: "Rojava", polarNight: "Şeva Qutbî", midnightSun: "Roja Nîvê Şevê", longDay: "Şevên Ronahî", normal: "Rêça Rojê · Harstad" },
    ur: { east: "مشرق", noon: "زوال", west: "مغرب", polarNight: "قطبی رات", midnightSun: "نصف شب کا سورج", longDay: "روشن راتیں", normal: "سورج کا قوس · ہارسٹاڈ" },
    fa: { east: "شرق", noon: "زوال", west: "غرب", polarNight: "شب قطبی", midnightSun: "خورشید نیمه‌شب", longDay: "شب‌های روشن", normal: "قوس خورشید · هارستاد" },
    ps: { east: "ختیځ", noon: "زوال", west: "لوېدیځ", polarNight: "قطبي شپه", midnightSun: "د نیمې شپې لمر", longDay: "روښانه شپې", normal: "د لمر لاره · هارسټاډ" }
  };

  function computeHarstadCelestial(nowDate) {
    const d = nowDate instanceof Date ? nowDate : new Date();
    const lat = 68.798 * Math.PI / 180;
    const lon = 16.541;
    const start = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const doy = Math.floor((d.getTime() - start.getTime()) / 86400000) + 1;
    const decl = (23.44 * Math.PI / 180) * Math.sin(2 * Math.PI * (284 + doy) / 365);
    const utcHrs = d.getUTCHours() + d.getUTCMinutes() / 60;
    const solarHrs = (utcHrs + lon / 15 + 24) % 24;
    const ha = (solarHrs - 12) * 15 * Math.PI / 180;
    const sinAlt = Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(ha);
    const altDeg = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * 180 / Math.PI;
    const cosH = -Math.tan(lat) * Math.tan(decl);
    let seasonKey = "normal";
    if (cosH >= 1) seasonKey = "polarNight";
    else if (cosH <= -1) seasonKey = "midnightSun";
    else if ((2 * Math.acos(cosH) * 180 / Math.PI) * 4 >= 1140) seasonKey = "longDay";
    const SYNODIC = 29.53058867;
    const age = (((d.getTime() - Date.UTC(2000, 0, 6, 18, 14, 0)) / 86400000) % SYNODIC + SYNODIC) % SYNODIC;
    const frac = age / SYNODIC;
    const illumPct = Math.round(((1 - Math.cos(2 * Math.PI * frac)) / 2) * 100);
    const phaseIdx = Math.floor(((frac * 8) + 0.5) % 8);
    return { solarHrs, altDeg, seasonKey, frac, illumPct, phaseIdx };
  }

  let _lastCelestialKey = "";
  function renderPrayerCelestialHeader(force) {
    const stage = document.getElementById("pcs-arc-stage");
    if (!stage) return;
    const now = new Date();
    const key = `${currentLang}::${now.getUTCFullYear()}-${now.getUTCMonth()}-${now.getUTCDate()}-${now.getUTCHours()}-${now.getUTCMinutes()}`;
    if (!force && _lastCelestialKey === key) return;
    _lastCelestialKey = key;

    const c = computeHarstadCelestial(now);
    const ui = CELESTIAL_HDR_9[currentLang] || CELESTIAL_HDR_9.nb;
    const sEl = document.getElementById("pcs-season-label");
    const mEl = document.getElementById("prayer-moon-badge");
    const eEl = document.getElementById("pcs-lbl-east");
    const wEl = document.getElementById("pcs-lbl-west");
    const aEl = document.getElementById("pcs-solar-alt");
    if (sEl) sEl.textContent = ui[c.seasonKey] || ui.normal;
    if (eEl) eEl.textContent = ui.east;
    if (wEl) wEl.textContent = ui.west;
    if (aEl) aEl.textContent = `${c.altDeg >= 0 ? "+" : ""}${c.altDeg.toFixed(1)}° · 68.8° N`;
    if (mEl) mEl.innerHTML = `<img src="images/moon-phase-${c.phaseIdx}.webp?v=12.84" class="pcs-moon-photo" alt="" width="20" height="20" loading="lazy" decoding="async" /><bdi dir="ltr" class="nks-ltr-iso">${c.illumPct}%</bdi>`;

    // Graduated Andalusian Brass Protractor & Arctic Fjord Solar Observatory (NO astrolabe — clean open center)
    const cx = 160;
    const hy = 116;
    const rOuter = 136;
    const rInner = 100;
    let ticksSvg = "";
    for (let deg = -80; deg <= 80; deg += 10) {
      const rad = (deg - 90) * Math.PI / 180;
      const isMaj = (deg % 20 === 0);
      const r1 = rOuter - (isMaj ? 8 : 5);
      const x1 = cx + Math.cos(rad) * r1;
      const y1 = hy + Math.sin(rad) * (r1 * 0.78);
      const x2 = cx + Math.cos(rad) * rOuter;
      const y2 = hy + Math.sin(rad) * (rOuter * 0.78);
      ticksSvg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--nks-arc-tick, #fff0bf)" stroke-opacity="${isMaj ? "0.95" : "0.48"}" stroke-width="${isMaj ? 1.25 : 0.75}"/>`;
    }
    const fracDay = Math.max(0.06, Math.min(0.94, c.solarHrs / 24));
    const theta = Math.PI * (1 - fracDay);
    const above = c.seasonKey !== "polarNight" && c.altDeg >= 0;
    const altScale = Math.max(0.18, Math.min(1.0, Math.abs(c.altDeg) / 42));
    const sunX = cx + Math.cos(theta) * rInner;
    const sunY = above
      ? (hy - Math.sin(theta) * (rInner * 0.74) * (0.45 + 0.55 * altScale))
      : (hy + Math.sin(theta) * 24 * (0.55 + 0.45 * altScale));
    const sunSz = above ? 48 : 30;
    const sunOp = above ? "1" : "0.56";
    const sunCls = above ? "nks-sun-halo" : "nks-sun-sub-img";
    const noonTxt = U.escapeHtml(ui.noon || "Zaval");
    const polarTxt = U.escapeHtml(ui.polarNight || "Polar Night");

    stage.innerHTML = `<svg class="pcs-arc-svg" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <radialGradient id="pcsSkyDome" cx="50%" cy="76%" r="74%">
          <stop offset="0%" class="nks-dome-stop-0" stop-opacity="0.96"/>
          <stop offset="55%" class="nks-dome-stop-1" stop-opacity="0.98"/>
          <stop offset="100%" class="nks-dome-stop-2" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="pcsBrassBand" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" class="nks-gold-stop-0"/><stop offset="28%" class="nks-gold-stop-1"/><stop offset="50%" class="nks-gold-stop-peak"/><stop offset="72%" class="nks-gold-stop-1"/><stop offset="100%" class="nks-gold-stop-0"/>
        </linearGradient>
        <linearGradient id="pcsFjordMtn" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" class="nks-mtn-stop-0" stop-opacity="0.9"/>
          <stop offset="100%" class="nks-mtn-stop-1" stop-opacity="0.98"/>
        </linearGradient>
        <clipPath id="pcsDomeClip">
          <path d="M 14 116 A 146 106 0 0 1 306 116 L 306 148 L 14 148 Z"/>
        </clipPath>
      </defs>
      <path d="M 14 116 A 146 106 0 0 1 306 116 L 306 146 L 14 146 Z" fill="url(#pcsSkyDome)"/>
      <g clip-path="url(#pcsDomeClip)" opacity="0.68">
        <polyline points="68,48 96,40 116,54 104,70" fill="none" stroke="var(--nks-arc-tick, rgba(255,240,191,0.32))" stroke-width="0.8"/>
        <polyline points="206,38 228,50 246,42 258,60" fill="none" stroke="var(--nks-arc-tick, rgba(255,240,191,0.32))" stroke-width="0.8"/>
        <circle cx="68" cy="48" r="1.3" fill="var(--nks-arc-text, #fff6dc)"/><circle cx="96" cy="40" r="1.5" fill="var(--nks-arc-text, #ffe299)"/>
        <circle cx="116" cy="54" r="1.1" fill="var(--nks-arc-text, #fff6dc)"/><circle cx="160" cy="24" r="1.6" fill="var(--nks-arc-text, #ffe299)"/>
        <circle cx="206" cy="38" r="1.4" fill="var(--nks-arc-text, #ffe299)"/><circle cx="246" cy="42" r="1.4" fill="var(--nks-arc-text, #dbeafe)"/>
      </g>
      <g clip-path="url(#pcsDomeClip)">
        <path d="M 14 116 L 54 98 L 88 106 L 124 90 L 154 108 L 180 100 L 214 89 L 252 102 L 284 94 L 306 116 Z" fill="url(#pcsFjordMtn)"/>
        <rect x="14" y="116" width="292" height="32" class="nks-arc-sub-rect" opacity="0.88"/>
      </g>
      <path d="M 24 116 A 136 102 0 0 1 296 116" fill="none" stroke="url(#pcsBrassBand)" stroke-width="8" stroke-linecap="round" opacity="0.28"/>
      <path d="M 24 116 A 136 102 0 0 1 296 116" fill="none" stroke="url(#pcsBrassBand)" stroke-width="2"/>
      <path d="M 34 116 A 126 94 0 0 1 286 116" fill="none" stroke="var(--nks-arc-tick, rgba(255,240,191,0.52))" stroke-width="1"/>
      ${ticksSvg}
      <text x="160" y="9" text-anchor="middle" fill="var(--nks-arc-text, #fff0bf)" font-size="8.8" font-weight="800">${noonTxt}</text>
      <text x="160" y="21" text-anchor="middle" fill="var(--nks-arc-text, #fff6dc)" font-size="7.4" font-weight="700" opacity="0.88">0°</text>
      <text x="92" y="36" text-anchor="middle" fill="var(--nks-arc-text, #fff0bf)" font-size="7" opacity="0.8">40°</text>
      <text x="228" y="36" text-anchor="middle" fill="var(--nks-arc-text, #fff0bf)" font-size="7" opacity="0.8">40°</text>
      <text x="50" y="76" text-anchor="middle" fill="var(--nks-arc-text, #fff0bf)" font-size="6.8" opacity="0.75">70°</text>
      <text x="270" y="76" text-anchor="middle" fill="var(--nks-arc-text, #fff0bf)" font-size="6.8" opacity="0.75">70°</text>
      <line x1="8" y1="116" x2="312" y2="116" stroke="var(--nks-arc-horizon, rgba(255,243,196,0.7))" stroke-width="1.5"/>
      <path d="M 24 116 Q 160 148 296 116" fill="none" stroke="var(--nks-arc-tick, rgba(255,240,191,0.45))" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="160" y="143" text-anchor="middle" fill="var(--nks-arc-text, rgba(255,240,191,0.8))" font-size="7.4" font-weight="700">${polarTxt}</text>
      <image href="images/sun-3d-gold.webp?v=12.84" class="${sunCls}" x="${(sunX - sunSz / 2).toFixed(1)}" y="${(sunY - sunSz / 2).toFixed(1)}" width="${sunSz}" height="${sunSz}" opacity="${sunOp}" preserveAspectRatio="xMidYMid meet" />
    </svg>`;
  }

  function updateAstronomyButtonLabel() {
    const lbl = document.getElementById("lbl-open-astronomy");
    if (lbl) lbl.textContent = ASTRO_BTN_9[currentLang] || ASTRO_BTN_9.nb;
    const tvLbl = document.getElementById("lbl-open-mosque-tv");
    if (tvLbl) tvLbl.textContent = MOSQUE_TV_BTN_9[currentLang] || MOSQUE_TV_BTN_9.nb;

    // v12.84 Mobile Battery & GPU Guard: Pause off-screen continuous animations automatically
    if (typeof IntersectionObserver === "function" && !window.__nksAnimIoBound) {
      window.__nksAnimIoBound = true;
      const animTargets = [
        document.getElementById("section-ticker-bar"),
        document.getElementById("ramadan-site-banner"),
        document.getElementById("civic-holiday-banner"),
        document.getElementById("seasonal-page-ornaments"),
        document.getElementById("wisdom-card")
      ].filter(Boolean);
      if (animTargets.length) {
        const animIo = new IntersectionObserver((entries) => {
          for (let i = 0; i < entries.length; i++) {
            const en = entries[i];
            if (en && en.target) {
              en.target.classList.toggle("nks-anim-paused", !en.isIntersecting);
            }
          }
        }, { rootMargin: "80px 0px" });
        animTargets.forEach((el) => animIo.observe(el));
      }
    }

    renderPrayerCelestialHeader(true);
    applyCivicHolidayTheme();
    const mTv = document.getElementById("modal-mosque-tv");
    if (mTv && mTv.classList.contains("open") && window.__NKS_MOD_MOSQUE_TV && typeof window.__NKS_MOD_MOSQUE_TV.renderModal === "function") {
      window.__NKS_MOD_MOSQUE_TV.renderModal();
    }
    const mAst = document.getElementById("modal-astronomy");
    if (mAst && mAst.classList.contains("open") && window.__NKS_MOD_ASTRONOMY && typeof window.__NKS_MOD_ASTRONOMY.renderModal === "function") {
      window.__NKS_MOD_ASTRONOMY.renderModal();
    }
  }

  function renderAstronomyModal() {
    if (window.__NKS_MOD_ASTRONOMY && typeof window.__NKS_MOD_ASTRONOMY.renderModal === "function") {
      window.__NKS_MOD_ASTRONOMY.renderModal();
      return;
    }
    const body = document.getElementById("astronomy-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml();
    ensureAppModule("astronomy", "js/mod-astronomy.js?v=12.84", () => !!window.__NKS_MOD_ASTRONOMY).then((ok) => {
      const m = document.getElementById("modal-astronomy");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_ASTRONOMY.renderModal();
    });
  }

  const MOSQUE_TV_BTN_9 = {
    nb: "Moskéskjerm", en: "Mosque TV", ar: "شاشة المسجد",
    so: "Shaashad TV", tr: "Cami Ekranı", ku: "Ekrana TV",
    ur: "مسجد اسکرین", fa: "نمایشگر مسجد", ps: "د جومات سکرین"
  };

  const CIVIC_BANNER_9 = {
    nb: {
      maiTitle: "Gratulerer med 17. mai!",
      maiSub: "Nor Kultursenter Harstad ønsker alle familier og naboer en varm og gledelig grunnlovsdag.",
      maiCta: "Lag 17. mai-kort",
      nyTitle: "Godt nytt år 2027!",
      nySub: "Nor Kultursenter Harstad ønsker alle et fredfullt, trygt og velsignet nytt år.",
      nyCta: "Lag Nyttårskort"
    },
    en: {
      maiTitle: "Happy 17. mai — Constitution Day!",
      maiSub: "Nor Kultursenter Harstad wishes all families and neighbors a warm and joyful celebration.",
      maiCta: "Create 17. mai Card",
      nyTitle: "Happy New Year 2027!",
      nySub: "Nor Kultursenter Harstad wishes everyone a peaceful, safe, and blessed new year.",
      nyCta: "Create New Year Card"
    },
    ar: {
      maiTitle: "تهنئة باليوم الوطني النرويجي — 17 مايو!",
      maiSub: "يتقدّم مركز نور الثقافي بهارستاد بأطيب التهاني لجميع الأسر والجيران بهذه المناسبة.",
      maiCta: "بطاقة 17 مايو",
      nyTitle: "عام جديد سعيد 2027!",
      nySub: "يتمنّى مركز نور الثقافي بهارستاد للجميع عاماً جديداً مليئاً بالخير والسلام والبركة.",
      nyCta: "بطاقة السنة الجديدة"
    },
    so: {
      maiTitle: "Hambalyo 17. mai — Maalinta Qaranka!",
      maiSub: "Nor Kultursenter Harstad waxay qoysaska iyo deriska u rajaynaysaa maalin farxad leh.",
      maiCta: "Kaarka 17. mai",
      nyTitle: "Sannad Cusub oo Wanaagsan 2027!",
      nySub: "Nor Kultursenter Harstad waxay idiin rajaynaysaa sannad nabad iyo barwaaqo leh.",
      nyCta: "Kaarka Sannadka"
    },
    tr: {
      maiTitle: "17 Mayıs Ulusal Günü Kutlu Olsun!",
      maiSub: "Nor Kultursenter Harstad tüm ailelere ve komşulara huzurlu ve neşeli bir gün diler.",
      maiCta: "17 Mayıs Kartı",
      nyTitle: "Mutlu Yeni Yıllar 2027!",
      nySub: "Nor Kultursenter Harstad herkese sağlık, huzur ve bereket dolu bir yıl diler.",
      nyCta: "Yeni Yıl Kartı"
    },
    ku: {
      maiTitle: "17. mai Roja Neteweyî Pîroz Be!",
      maiSub: "Navenda Çandî ya Nor li Harstadê rojeke xweş û bi aştî ji bo hemû malbatan dixwaze.",
      maiCta: "Karta 17. mai",
      nyTitle: "Sala Nû ya 2027 Pîroz Be!",
      nySub: "Navenda Çandî ya Nor sala nû bi tenduristî û aştiyê li we pîroz dike.",
      nyCta: "Karta Sala Nû"
    },
    ur: {
      maiTitle: "ناروے کا قومی دن 17 مئی مبارک!",
      maiSub: "نور کلچرل سینٹر ہارسٹاڈ کی جانب سے تمام خاندانوں اور پڑوسیوں کو دلی مبارکباد۔",
      maiCta: "17 مئی کارڈ",
      nyTitle: "نیا سال 2027 مبارک!",
      nySub: "نور کلچرل سینٹر ہارسٹاڈ آپ سب کو امن، صحت اور برکتوں بھرے نئے سال کی مبارکباد دیتا ہے۔",
      nyCta: "نیا سال کارڈ"
    },
    fa: {
      maiTitle: "روز ملی نروژ ۱۷ مه خجسته باد!",
      maiSub: "مرکز فرهنگی نور هارستاد این روز را به همه خانواده‌ها و همسایگان شادباش می‌گوید.",
      maiCta: "کارت ۱۷ مه",
      nyTitle: "سال نو ۲۰۲۷ مبارک!",
      nySub: "مرکز فرهنگی نور هارستاد سالی سرشار از صلح، تندرستی و برکت برای همگان آرزو می‌کند.",
      nyCta: "کارت سال نو"
    },
    ps: {
      maiTitle: "د ناروې ملي ورځ ۱۷ مه مو مبارک!",
      maiSub: "د هارسټاډ نور کلتوري مرکز ټولو کورنیو او ګاونډیانو ته مبارکي وایي.",
      maiCta: "د ۱۷ مې کارت",
      nyTitle: "نوی کال ۲۰۲۷ مو مبارک!",
      nySub: "د هارسټاډ نور کلتوري مرکز ټولو ته د سولې، روغتیا او برکت ډک نوی کال غواړي.",
      nyCta: "د نوي کال کارت"
    }
  };

  function resolveAutoCivicTheme(isoDateStr) {
    const mmdd = String(isoDateStr || "").slice(5, 10);
    if (mmdd === "05-16" || mmdd === "05-17" || mmdd === "05-18") return "national_17mai";
    if (mmdd === "12-31" || mmdd === "01-01" || mmdd === "01-02") return "new_year_gold";
    return "";
  }

  let _civicBannerDismissed = false;
  let _activeCivicOccKey = "";
  const _hadLocalStoreAtBoot = (() => { try { return Boolean(localStorage.getItem("nks_harstad_v10_store")); } catch { return false; } })();
  let _autoCivicCloudWaitDone = _hadLocalStoreAtBoot;
  let _autoCivicCloudWaitTimer = null;
  function applyCivicHolidayTheme(manualOverride) {
    if (typeof manualOverride === "string") {
      window.__NKS_MANUAL_CIVIC_PREVIEW = manualOverride;
      _civicBannerDismissed = false;
    }
    const vis = (S.get().visibility) || {};
    const rt = getEffectiveRamadanSettings();
    const resolvedSiteTh = resolveActiveRamadanSiteTheme(rt);
    const html = document.documentElement;
    const isAdminCivic = (resolvedSiteTh.startsWith("national_17mai") || resolvedSiteTh.startsWith("new_year_"));
    const hasNonCivicRamadan = resolvedSiteTh !== "off" && !isAdminCivic;
    const manualRaw = typeof window.__NKS_MANUAL_CIVIC_PREVIEW === "string" ? window.__NKS_MANUAL_CIVIC_PREVIEW : "";
    const manualNorm = manualRaw === "national-17mai" ? "national_17mai" : (manualRaw === "new-year-gold" ? "new_year_gold" : manualRaw);

    let activeCivic = "";
    if (isAdminCivic) {
      activeCivic = resolvedSiteTh;
    } else if (manualNorm.startsWith("national_17mai") || manualNorm.startsWith("new_year_")) {
      activeCivic = manualNorm;
    } else if (vis.autoCivicThemes !== false && !hasNonCivicRamadan && rt.siteThemePurePalette !== true) {
      const autoCandidate = resolveAutoCivicTheme(getTodayHarstadISO());
      if (autoCandidate) {
        if (!_autoCivicCloudWaitDone && !window.__NKS_CLOUD_SYNCED) {
          if (!_autoCivicCloudWaitTimer) {
            _autoCivicCloudWaitTimer = setTimeout(() => {
              _autoCivicCloudWaitDone = true;
              _autoCivicCloudWaitTimer = null;
              applyCivicHolidayTheme();
            }, 900);
          }
          activeCivic = "";
        } else {
          activeCivic = autoCandidate;
        }
      }
    }

    const isMai = activeCivic.startsWith("national_17mai");
    if (activeCivic) {
      ensureSeasonalThemeCss();
      html.setAttribute("data-nks-holiday-preview", isMai ? "national-17mai" : "new-year-gold");
      if (!isAdminCivic && !hasNonCivicRamadan) {
        html.setAttribute("data-ramadan-theme", activeCivic);
        syncThemeColorMeta(activeCivic);
        html.classList.toggle("is-nks-pure-palette", rt.siteThemePurePalette === true);
        if (typeof window.__NKS_SYNC_ORNAMENTS === "function") window.__NKS_SYNC_ORNAMENTS(activeCivic, rt);
      }
    } else {
      html.removeAttribute("data-nks-holiday-preview");
      const curAttr = html.getAttribute("data-ramadan-theme") || "";
      if (curAttr.startsWith("national_17mai") || curAttr.startsWith("new_year_")) {
        html.removeAttribute("data-ramadan-theme");
        syncThemeColorMeta("off");
      }
      if (!hasNonCivicRamadan && typeof window.__NKS_SYNC_ORNAMENTS === "function") {
        window.__NKS_SYNC_ORNAMENTS("off", rt);
      }
    }

    const cui = CIVIC_BANNER_9[currentLang] || CIVIC_BANNER_9.nb;
    const maiIco = ["1", "2", "3"].includes(String(rt.civic17MaiIconStyle || "")) ? String(rt.civic17MaiIconStyle) : "1";
    const nyIco = ["1", "2", "3"].includes(String(rt.civicNewYearIconStyle || "")) ? String(rt.civicNewYearIconStyle) : "1";
    const activeSeasonForCard = resolveActiveRamadanSiteTheme(rt);
    const isHijriCardActive = !activeCivic && activeSeasonForCard.startsWith("hijri_");
    const isIsraCardActive = !activeCivic && activeSeasonForCard.startsWith("isra_");
    const isShabanCardActive = !activeCivic && activeSeasonForCard.startsWith("shaban_");
    const isMawlidCardActive = !activeCivic && activeSeasonForCard.startsWith("mawlid_");
    const isAshuraCardActive = !activeCivic && activeSeasonForCard.startsWith("ashura_");
    const isAdhaCardActive = !activeCivic && activeSeasonForCard.startsWith("eid_adha_");
    const isEidFitrCardActive = !activeCivic && activeSeasonForCard.startsWith("eid_") && !isAdhaCardActive && vis.prayerRamadanBtn === false;
    const isNordlysCardActive = !activeCivic && activeSeasonForCard === "nordlys_winter";
    const hasIslamicOccCard = isHijriCardActive || isIsraCardActive || isShabanCardActive || isMawlidCardActive || isAshuraCardActive || isAdhaCardActive || isEidFitrCardActive || isNordlysCardActive;
    const _pickOccIco = (k, def1, prefKey) => {
      const v = ["1", "2", "3"].includes(String(rt[prefKey] || "")) ? String(rt[prefKey]) : "1";
      return v === "1" ? `images/${def1}?v=12.84` : `images/icon-${k}-${v}.webp?v=12.84`;
    };
    const chosenIconSrc = isNordlysCardActive
      ? _pickOccIco("nordlys", "icon-nordlys-3d.webp", "nordlysIconStyle")
      : (isMawlidCardActive
      ? _pickOccIco("mawlid", "icon-mawlid-3d.webp", "mawlidIconStyle")
      : (isAshuraCardActive
        ? _pickOccIco("ashura", "icon-ashura-3d.webp", "ashuraIconStyle")
        : (isAdhaCardActive
          ? _pickOccIco("adha", "icon-adha-3d.webp", "eidAdhaIconStyle")
          : (isEidFitrCardActive
            ? _pickOccIco("eid", "icon-eid-1.webp", "eidFitrIconStyle")
            : (isIsraCardActive
              ? _pickOccIco("isra", "icon-isra-3d.webp", "israIconStyle")
              : (isShabanCardActive
                ? _pickOccIco("shaban", "icon-shaban-3d.webp", "shabanIconStyle")
                : (isHijriCardActive
                  ? _pickOccIco("hijri", "icon-hijri-3d.webp", "hijriIconStyle")
                  : (isMai ? `images/icon-17mai-${maiIco}.webp?v=12.84` : `images/icon-newyear-${nyIco}.webp?v=12.84`))))))));
    const occKey = isNordlysCardActive ? "nordlys_winter" : (isMawlidCardActive ? "mawlid_nabi" : (isAshuraCardActive ? "ashura_day" : ((isAdhaCardActive || isEidFitrCardActive) ? "eid" : (isIsraCardActive ? "isra_miraj" : (isShabanCardActive ? "mid_shaban" : (isHijriCardActive ? "hijri_new_year" : (isMai ? "national_17mai" : "")))))));
    _activeCivicOccKey = (activeCivic || hasIslamicOccCard) ? occKey : "";

    // 1. Dedicated 3D Greeting Card Icon Button inside Prayer Card (auto-hides when theme ends!)
    const cardRow = document.getElementById("prayer-civic-card-row");
    const cardBtn = document.getElementById("btn-open-civic-card");
    const cardIco = document.getElementById("civic-btn-icon-img");
    const cardLbl = document.getElementById("lbl-civic-card-btn");
    if (cardRow) {
      const isPurePalCard = rt.siteThemePurePalette === true;
      const showCardBtn = !isPurePalCard && Boolean(occKey && (activeCivic || hasIslamicOccCard));
      cardRow.classList.toggle("nks-init-hidden", !showCardBtn);
      cardRow.setAttribute("aria-hidden", showCardBtn ? "false" : "true");
      if (showCardBtn) { cardRow.style.removeProperty("display"); }
      else { cardRow.style.setProperty("display", "none", "important"); }
      if (showCardBtn) {
        if (cardIco && cardIco.getAttribute("src") !== chosenIconSrc) cardIco.setAttribute("src", chosenIconSrc);
        const GREET_CARD_BTN_9 = { nb: "Hilsenkort", en: "Greeting Cards", ar: "بطاقات التهنئة", so: "Kaararka Hambalyada", tr: "Tebrik Kartları", ku: "Kartên Pîrozbahiyê", ur: "مبارکباد کارڈز", fa: "کارت‌های تبریک", ps: "د مبارکۍ کارتونه" };
        const cardBtnText = GREET_CARD_BTN_9[currentLang] || GREET_CARD_BTN_9.nb;
        if (cardLbl) cardLbl.textContent = cardBtnText;
        if (cardBtn) {
          cardBtn.setAttribute("aria-label", cardBtnText);
          cardBtn.classList.toggle("is-civic-17mai", isMai);
          cardBtn.classList.toggle("is-civic-newyear", !isMai);
        }
      }
    }

    // 2. Top Ceremonial Civic Holiday Banner (Real Calligraphy Masks + Photorealistic Fireworks / 17. mai Ribbon Caps across all 9 languages)
    const ban = document.getElementById("civic-holiday-banner");
    if (!ban) return;
    const isPurePal = rt.siteThemePurePalette === true;
    if (!activeCivic || isPurePal) {
      ban.className = "civic-holiday-banner nks-init-hidden";
      ban.setAttribute("aria-hidden", "true");
      ban.style.setProperty("display", "none", "important");
      ban.style.setProperty("min-height", "0", "important");
      ban.style.setProperty("height", "0", "important");
      ban.style.setProperty("padding", "0", "important");
      ban.style.setProperty("margin", "0", "important");
      ban.innerHTML = "";
      return;
    }
    const dynNyYear = getNewYearDisplayYear(rt);
    const rawTitle = (isMai ? cui.maiTitle : cui.nyTitle).replace(/2027|۲۰۲۷/g, String(dynNyYear));
    const civicVariantCls = activeCivic ? `is-var-${activeCivic.replace(/_/g, "-")}` : "";
    const isDarkSiteNow = document.documentElement.getAttribute("data-theme") === "dark";
    const capPrefix = isMai
      ? ((activeCivic === "national_17mai_ivory" && !isDarkSiteNow) ? "images/banner-cap-17mai-ivory" : "images/banner-cap-17mai")
      : ((activeCivic === "new_year_pearl" && !isDarkSiteNow) ? "images/banner-cap-newyear-pearl" : (activeCivic === "new_year_indigo" ? "images/banner-cap-newyear-indigo" : "images/banner-cap-newyear"));
    const orgLbl = U.tMain("footerOrgName") || "Nor Kultursenter";
    ban.className = `civic-holiday-banner is-ceremonial-mask-banner ${isMai ? "is-civic-17mai is-mai-callig" : "is-civic-newyear is-ny-callig"} ${civicVariantCls}`;
    ban.setAttribute("aria-hidden", "false");
    ban.style.removeProperty("display");
    ban.style.removeProperty("min-height");
    ban.style.removeProperty("height");
    ban.style.removeProperty("padding");
    ban.style.removeProperty("margin");
    ban.innerHTML = `
      <div class="ram-sb-bg-clip" aria-hidden="true">
        <img src="${capPrefix}-l.webp?v=12.84" class="ram-sb-cap is-left civic-photo-cap" alt="" width="340" height="200" loading="lazy" decoding="async" />
        <img src="${capPrefix}-r.webp?v=12.84" class="ram-sb-cap is-right civic-photo-cap" alt="" width="340" height="200" loading="lazy" decoding="async" />
      </div>
      <div class="container ram-site-banner-inner">
        <div class="ram-sb-center civic-sb-center">
          <span class="civic-callig-mask ${isMai ? "is-mai-mask" : "is-ny-mask"}" aria-hidden="true"></span>
          ${!isMai ? `<bdi dir="ltr" class="civic-ny-year-badge">${U.escapeHtml(String(dynNyYear))}</bdi>` : ""}
          <span class="sr-only">${U.escapeHtml(rawTitle)}</span>
          <span class="ram-sb-sep" aria-hidden="true">✦</span>
          <span class="ram-sb-sub-wrap">
            <span class="nks-wordmark-mask is-banner-wm" aria-hidden="true"></span>
            <span class="ram-sb-sub sr-only">${U.escapeHtml(orgLbl)}</span>
          </span>
        </div>
      </div>`;
  }
  window.NKS_APPLY_CIVIC_THEME = applyCivicHolidayTheme;

  // Off-screen animation pause via IntersectionObserver (saves mobile GPU & battery)
  (function initOffscreenMotionObserver() {
    if (typeof IntersectionObserver !== "function") return;
    const setup = () => {
      const targets = [
        document.getElementById("seasonal-page-ornaments"),
        document.getElementById("nks-kinetic-sculpture"),
        document.getElementById("civic-holiday-banner")
      ].filter(Boolean);
      if (!targets.length) return;
      const io = new IntersectionObserver((entries) => {
        entries.forEach((ent) => {
          ent.target.classList.toggle("is-offscreen-paused", !ent.isIntersecting);
        });
      }, { rootMargin: "80px 0px" });
      targets.forEach((el) => io.observe(el));
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup, { once: true });
    else setup();
  })();

  function getMosqueTvSnapshot() {
    if (!window.TawkitEngine) return null;
    const p = getHarstadNowParts();
    const todayIso = `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
    const todayTimes = window.TawkitEngine.computeDay(p.year, p.month, p.day);
    const _baseOffsets = window.TawkitEngine.getIqamahOffsets();
    const _savedIq = (S.get().settings && S.get().settings.iqamahOffsets && typeof S.get().settings.iqamahOffsets === "object") ? S.get().settings.iqamahOffsets : {};
    const offsets = {
      fajr: Number.isFinite(Number(_savedIq.fajr)) ? Number(_savedIq.fajr) : _baseOffsets.fajr,
      dhuhr: Number.isFinite(Number(_savedIq.dhuhr)) ? Number(_savedIq.dhuhr) : _baseOffsets.dhuhr,
      asr: Number.isFinite(Number(_savedIq.asr)) ? Number(_savedIq.asr) : _baseOffsets.asr,
      maghrib: Number.isFinite(Number(_savedIq.maghrib)) ? Number(_savedIq.maghrib) : _baseOffsets.maghrib,
      isha: Number.isFinite(Number(_savedIq.isha)) ? Number(_savedIq.isha) : _baseOffsets.isha
    };
    const prayers = [
      { key: "fajr", time: todayTimes.fajr, iq: offsets.fajr },
      { key: "dhuhr", time: todayTimes.dhuhr, iq: offsets.dhuhr },
      { key: "asr", time: todayTimes.asr, iq: offsets.asr },
      { key: "maghrib", time: todayTimes.maghrib, iq: offsets.maghrib },
      { key: "isha", time: todayTimes.isha, iq: offsets.isha }
    ];
    const nowSecs = p.hour * 3600 + p.minute * 60 + p.second;
    let nextKey = "fajr";
    let nextDiff = null;
    for (const pr of prayers) {
      const diff = timeToSecs(pr.time) - nowSecs;
      if (diff > 0) { nextKey = pr.key; nextDiff = diff; break; }
    }
    if (nextDiff === null) {
      const tmr = new Date(p.now.getTime() + 86400000);
      const tmrTimes = window.TawkitEngine.computeDay(tmr.getFullYear(), tmr.getMonth() + 1, tmr.getDate());
      nextDiff = (86400 - nowSecs) + timeToSecs(tmrTimes.fajr);
    }
    const prVis = (S.get().visibility && S.get().visibility.prayers) || {};
    const showIqNow = prVis.iqamah !== false;
    const rawAdMin = parseInt(S.get().settings && S.get().settings.mosqueTvAdhanMin, 10);
    const adhanWinSecs = ((Number.isFinite(rawAdMin) && rawAdMin >= 1 && rawAdMin <= 10) ? rawAdMin : 4) * 60;
    let activePhase = { phase: "next", key: "", iqCountdown: "" };
    for (const pr of prayers) {
      if (prVis[pr.key] === false) continue;
      const elapsed = nowSecs - timeToSecs(pr.time);
      const iqSecs = Math.max(5, Number(pr.iq) || 10) * 60;
      if (elapsed >= 0 && elapsed < Math.min(adhanWinSecs, iqSecs)) {
        activePhase = { phase: "adhan", key: pr.key, iqCountdown: showIqNow ? formatAdhanMmSs(Math.max(0, iqSecs - elapsed)) : "" };
        break;
      } else if (showIqNow && elapsed >= Math.min(adhanWinSecs, iqSecs) && elapsed < iqSecs) {
        activePhase = { phase: "iqamah", key: pr.key, iqCountdown: formatAdhanMmSs(iqSecs - elapsed) };
        break;
      } else if (showIqNow && elapsed >= iqSecs && elapsed < iqSecs + 120) {
        activePhase = { phase: "stand", key: pr.key, iqCountdown: "" };
        break;
      }
    }
    return {
      todayIso,
      clockStr: `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}:${String(p.second).padStart(2, "0")}`,
      gregStr: formatLocalizedDate(p.now, currentLang),
      hijriStr: formatHijriDate(p.now, currentLang),
      prayers,
      nextKey,
      nextCountdown: formatCountdown(nextDiff),
      activePhase,
      jumuahTime: (S.get().settings && S.get().settings.jumuahTime) || "12:30",
      showIqamah: showIqNow,
      iqamahChime: Boolean(S.get().settings && S.get().settings.mosqueTvIqamahChime === true),
      tvNotice: (S.get().settings && S.get().settings.mosqueTvNotice) ? U.pickLang(S.get().settings.mosqueTvNotice, currentLang) : "",
      celestial: computeHarstadCelestial(p.now)
    };
  }

  function renderMosqueTvModal() {
    if (window.__NKS_MOD_MOSQUE_TV && typeof window.__NKS_MOD_MOSQUE_TV.renderModal === "function") {
      window.__NKS_MOD_MOSQUE_TV.renderModal();
      return;
    }
    const body = document.getElementById("mosque-tv-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml();
    ensureAppModule("mosqueTv", "js/mod-mosque-tv.js?v=12.84", () => !!window.__NKS_MOD_MOSQUE_TV).then((ok) => {
      const m = document.getElementById("modal-mosque-tv");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_MOSQUE_TV.renderModal();
    });
  }

  function renderZakatModal() {
    if (window.__NKS_MOD_ZAKAT && typeof window.__NKS_MOD_ZAKAT.render === "function") {
      return window.__NKS_MOD_ZAKAT.render();
    }
    const body = document.getElementById("zakat-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji((COMMUNITY_TOOLS_NAV[currentLang] || COMMUNITY_TOOLS_NAV.nb).zakat));
    ensureAppModule("zakat", "js/mod-zakat.js?v=12.84", () => !!window.__NKS_MOD_ZAKAT).then((ok) => {
      const m = document.getElementById("modal-zakat");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_ZAKAT.render();
      else if (!ok && body) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
    });
  }
  function renderPrivacyModal() {
    const body = document.getElementById("privacy-modal-body");
    if (!body) return;
    const cms = getSiteCms();
    const customPriv = cms && cms.privacyHtml ? U.pickLang(cms.privacyHtml, currentLang) : "";
    if (customPriv && String(customPriv).trim()) {
      const hasTags = /<(?:p|h[1-6]|ul|ol|li|div|br|strong)\b/i.test(customPriv);
      const htmlOut = hasTags
        ? customPriv
        : customPriv.split(/\n\s*\n/).map(p => `<p>${U.escapeHtml(p).replace(/\n/g, "<br/>")}</p>`).join("");
      body.innerHTML = safeHtml(htmlOut);
      return;
    }
    const _rawPrivHtml = safeHtml((window.NKS_PRIVACY_HTML && window.NKS_PRIVACY_HTML[currentLang]) || (window.NKS_PRIVACY_HTML && window.NKS_PRIVACY_HTML.nb) || "");
    body.innerHTML = (isRtlLangCode(currentLang) && U.isolateLtrHtml) ? U.isolateLtrHtml(_rawPrivHtml) : _rawPrivHtml;
  }

  function renderSitemapModal() {
    if (window.__NKS_MOD_EXTRAS) return window.__NKS_MOD_EXTRAS.renderSitemap();
    const body = document.getElementById("sitemap-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(U.tMain("sitemapModalTitle")));
    ensureExtrasModule().then((ok) => {
      const m = document.getElementById("modal-sitemap");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_EXTRAS.renderSitemap();
    });
  }
  let contactActiveTab = "message"; // "message" | "help" | "suggestion"

  function renderContactModal() {
    if (window.__NKS_MOD_CONTACT_JANAZAH && typeof window.__NKS_MOD_CONTACT_JANAZAH.renderContact === "function") {
      return window.__NKS_MOD_CONTACT_JANAZAH.renderContact();
    }
    const body = document.getElementById("contact-modal-body");
    if (body) body.innerHTML = buildEncyclopediaSkeletonHtml(stripLeadingEmoji(U.tMain("contactModalTitle")));
    ensureAppModule("contact_janazah", "js/mod-contact-janazah.js?v=12.84", () => !!window.__NKS_MOD_CONTACT_JANAZAH).then((ok) => {
      const m = document.getElementById("modal-contact");
      if (ok && m && m.classList.contains("open")) window.__NKS_MOD_CONTACT_JANAZAH.renderContact();
      else if (!ok && body) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
    });
  }
  // =========================================================================
  // 13. GLOBAL EVENT LISTENERS & BOOTSTRAP
  // =========================================================================
  const MOBILE_UI_9 = {
    nb: { more: "Flere valg", filters: "🎛️ Filter", qrTools: "⚙️ Verktøy", admNav: "Velg seksjon:", expLbl: "Skriv ut / Eksport ▾", ayahSzTitle: "Bytt skriftstørrelse for koranvers (100 % / 115 %)" },
    en: { more: "More actions", filters: "🎛️ Filters", qrTools: "⚙️ Tools", admNav: "Select section:", expLbl: "Print / Export ▾", ayahSzTitle: "Toggle Qur'anic verse font size (100% / 115%)" },
    ar: { more: "خيارات إضافية", filters: "🎛️ تصفية", qrTools: "⚙️ أدوات", admNav: "اختر القسم:", expLbl: "طباعة / تصدير ▾", ayahSzTitle: "تبديل حجم خط الآيات القرآنية (100% / 115%)" },
    ur: { more: "مزید اختیارات", filters: "🎛️ فلٹر", qrTools: "⚙️ ٹولز", admNav: "سیکشن منتخب کریں:", expLbl: "پرنٹ / ایکسپورٹ ▾", ayahSzTitle: "قرآنی آیات کے فونٹ کا سائز بدلیں (100% / 115%)" },
    fa: { more: "گزینه‌های بیشتر", filters: "🎛️ فیلتر", qrTools: "⚙️ ابزارها", admNav: "انتخاب بخش:", expLbl: "چاپ / خروجی ▾", ayahSzTitle: "تغییر اندازه خط آیات قرآن (100% / 115%)" },
    ps: { more: "نور انتخابونه", filters: "🎛️ فلټر", qrTools: "⚙️ وسایل", admNav: "برخه وټاکئ:", expLbl: "چاپ / صادرول ▾", ayahSzTitle: "د قرآني آیتونو د خط اندازه بدلول (100% / 115%)" },
    so: { more: "Xulashooyin dheeraad ah", filters: "🎛️ Sifee", qrTools: "⚙️ Qalab", admNav: "Dooro qayb:", expLbl: "Daabac / PDF ▾", ayahSzTitle: "Beddel cabbirka qoraalka aayadaha (100% / 115%)" },
    tr: { more: "Diğer işlemler", filters: "🎛️ Filtrele", qrTools: "⚙️ Araçlar", admNav: "Bölüm seçin:", expLbl: "Yazdır / Dışa Aktar ▾", ayahSzTitle: "Kur'an ayetlerinin yazı boyutunu değiştir (%100 / %115)" },
    ku: { more: "Vebijarkên din", filters: "🎛️ Fîltre", qrTools: "⚙️ Amûr", admNav: "Beş hilbijêre:", expLbl: "Çap / PDF ▾", ayahSzTitle: "Mezinahiya nivîsa ayetan biguherîne (100% / 115%)" }
  };

  const THEME_TOGGLE_9 = {
    nb: { auto: "Fargevalg: Automatisk (følger enheten) — klikk for mørk modus", toDark: "Mørk modus aktiv — klikk for lys modus", toLight: "Lys modus aktiv — klikk for automatisk" },
    en: { auto: "Theme: Auto (follows device) — click for Dark Mode", toDark: "Dark Mode active — click for Light Mode", toLight: "Light Mode active — click for Auto" },
    ar: { auto: "المظهر: تلقائي (حسب إعدادات الجهاز) — اضغط للوضع الليلي", toDark: "الوضع الليلي مفعّل — اضغط للوضع النهاري", toLight: "الوضع النهاري مفعّل — اضغط للوضع التلقائي" },
    ur: { auto: "تھیم: خودکار (ڈیوائس کے مطابق) — ڈارک موڈ کے لیے کلک کریں", toDark: "ڈارک موڈ فعال ہے — لائٹ موڈ کے لیے کلک کریں", toLight: "لائٹ موڈ فعال ہے — خودکار کے لیے کلک کریں" },
    fa: { auto: "حالت نمایش: خودکار (مطابق دستگاه) — کلیک برای حالت شب", toDark: "حالت شب فعال است — کلیک برای حالت روز", toLight: "حالت روز فعال است — کلیک برای حالت خودکار" },
    ps: { auto: "بڼه: اتومات (د وسیلې مطابق) — د شپې حالت لپاره کلیک وکړئ", toDark: "د شپې حالت فعال دی — د ورځې حالت لپاره کلیک وکړئ", toLight: "د ورځې حالت فعال دی — د اتومات لپاره کلیک وکړئ" },
    so: { auto: "Muuqaalka: Otomaatig (qalabka) — guji habka habeenka", toDark: "Habka habeenka waa furan yahay — guji maalinta", toLight: "Habka maalinta waa furan yahay — guji otomaatig" },
    tr: { auto: "Tema: Otomatik (cihaz ayarı) — karanlık mod için tıklayın", toDark: "Karanlık mod aktif — aydınlık mod için tıklayın", toLight: "Aydınlık mod aktif — otomatik için tıklayın" },
    ku: { auto: "Tema: Xweber (li gorî cîhazê) — ji bo moda tarî bikirtîne", toDark: "Moda tarî çalak e — ji bo moda ronî bikirtîne", toLight: "Moda ronî çalak e — ji bo xweber bikirtîne" }
  };

  const MOBILE_QUICK_BAR_9 = {"nb": {"prayers": "Bønnetider", "news": "Nyheter", "quran": "Koranen", "ramadan": "Ramadan", "menu": "Meny"}, "en": {"prayers": "Prayers", "news": "News", "quran": "Quran", "ramadan": "Ramadan", "menu": "Menu"}, "ar": {"prayers": "المواقيت", "news": "الأخبار", "quran": "القرآن", "ramadan": "الإمساكية", "menu": "القائمة"}, "so": {"prayers": "Salaadda", "news": "Wararka", "quran": "Quraanka", "ramadan": "Ramadaan", "menu": "Liiska"}, "tr": {"prayers": "Vakitler", "news": "Haberler", "quran": "Kur'an", "ramadan": "İmsakiye", "menu": "Menü"}, "ku": {"prayers": "Nimêj", "news": "Nûçe", "quran": "Quran", "ramadan": "Remezan", "menu": "Menû"}, "ur": {"prayers": "اوقات", "news": "خبریں", "quran": "قرآن", "ramadan": "رمضان", "menu": "مینو"}, "fa": {"prayers": "اوقات", "news": "اخبار", "quran": "قرآن", "ramadan": "رمضان", "menu": "منو"}, "ps": {"prayers": "لمونځ", "news": "خبرونه", "quran": "قرآن", "ramadan": "رمضان", "menu": "مینو"}};

  function updateMobileUiLabels() {
    const m9 = MOBILE_UI_9[currentLang] || MOBILE_UI_9.nb;
    document.querySelectorAll(".nks-mob-act-trigger").forEach(b => {
      b.title = m9.more;
      b.setAttribute("aria-label", m9.more);
    });
    document.querySelectorAll(".btn-qr-mob-tools").forEach(b => {
      b.textContent = m9.qrTools;
    });
    document.querySelectorAll(".btn-enc-mob-filters").forEach(b => {
      b.textContent = m9.filters;
    });
    const encExpLbl = document.getElementById("lbl-enc-export");
    if (encExpLbl) encExpLbl.textContent = m9.expLbl;
    const ayahSzBtn = document.getElementById("btn-enc-ayah-size");
    if (ayahSzBtn) {
      const isRtlA = ["ar", "ur", "fa", "ps"].includes(currentLang);
      const isLgA = ayahSzBtn.getAttribute("aria-pressed") === "true";
      ayahSzBtn.innerHTML = `<span class="ayah-glyph">${isRtlA ? "آ+" : "A+"}</span><span class="ayah-pct"> ${isLgA ? "115%" : "100%"}</span>`;
      if (m9.ayahSzTitle) {
        ayahSzBtn.title = m9.ayahSzTitle;
        ayahSzBtn.setAttribute("aria-label", m9.ayahSzTitle);
      }
    }
    const themeBtn = document.getElementById("btn-theme-toggle");
    if (themeBtn) {
      const tm9 = THEME_TOGGLE_9[currentLang] || THEME_TOGGLE_9.nb;
      const prefNow = document.documentElement.getAttribute("data-theme-pref") || "auto";
      const tLbl = prefNow === "auto" ? tm9.auto : (prefNow === "dark" ? tm9.toDark : tm9.toLight);
      themeBtn.title = tLbl;
      themeBtn.setAttribute("aria-label", tLbl);
    }
    syncQuranMobileQuickClose();
    const mqb9 = MOBILE_QUICK_BAR_9[currentLang] || MOBILE_QUICK_BAR_9.nb;
    const setMqb = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
    setMqb("mqb-lbl-prayers", mqb9.prayers);
    setMqb("mqb-lbl-news", mqb9.news);
    setMqb("mqb-lbl-menu", mqb9.menu);
    setMqb("mqb-lbl-quran", mqb9.quran);
    setMqb("mqb-lbl-ramadan", mqb9.ramadan);
    const ramOn = isRamadanTimetableActive();
    const ramMqbBtn = document.getElementById("mqb-ramadan");
    const mqbNavEl = document.getElementById("nks-mobile-quick-bar");
    if (ramMqbBtn) { ramMqbBtn.classList.toggle("nks-init-hidden", !ramOn); ramMqbBtn.style.display = ramOn ? "" : "none"; }
    if (mqbNavEl) mqbNavEl.classList.toggle("has-ramadan", ramOn);
    const admSel = document.getElementById("adm-mob-tab-select");
    if (admSel) {
      admSel.setAttribute("aria-label", m9.admNav);
      const tabBtns = Array.from(document.querySelectorAll("#modal-admin-panel .admin-tabs button[data-adm-tab]"));
      admSel.innerHTML = tabBtns
        .filter(tb => tb.style.display !== "none" && !tb.classList.contains("nks-init-hidden"))
        .map(tb => `<option value="${U.escapeHtml(tb.dataset.admTab || "")}" ${tb.classList.contains("active") ? "selected" : ""}>${U.escapeHtml(tb.textContent.trim())}</option>`)
        .join("");
    }
  }

  function initMobileUiReengineering() {
    const m9 = MOBILE_UI_9[currentLang] || MOBILE_UI_9.nb;
    // 1. Unified '⋯' Action Popover on the 6 crowded modal headers (<= 680px)
    const crowdedModalIds = ["modal-holidays", "modal-monthly-plan", "modal-article", "modal-mosque", "modal-janazah", "modal-bylaws", "modal-admin-panel", "modal-ramadan-plan"];
    crowdedModalIds.forEach((mid) => {
      const modal = document.getElementById(mid);
      if (!modal || modal.dataset.mobActionsInit === "1") return;
      const head = modal.querySelector(".modal-head");
      const actionsWrap = head && head.querySelector(":scope > div");
      if (!head || !actionsWrap) return;
      const closeBtn = actionsWrap.querySelector(".modal-close, #btn-admin-close-x");
      const keepInlineIds = [];
      const movable = Array.from(actionsWrap.children).filter(el => el !== closeBtn && !keepInlineIds.includes(el.id));
      if (movable.length < 2) return;

      const menu = document.createElement("div");
      menu.className = "nks-mob-act-menu";
      movable.forEach(el => menu.appendChild(el));

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "nks-mob-act-trigger";
      trigger.textContent = "⋯";
      trigger.title = m9.more;
      trigger.setAttribute("aria-label", m9.more);
      trigger.setAttribute("aria-expanded", "false");

      actionsWrap.insertBefore(menu, closeBtn || null);
      actionsWrap.insertBefore(trigger, closeBtn || null);
      modal.classList.add("has-mob-actions");
      modal.dataset.mobActionsInit = "1";

      trigger.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const isOpen = modal.classList.toggle("is-mob-menu-open");
        trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
      menu.addEventListener("click", (ev) => {
        if (ev.target && ev.target.closest("button, a")) {
          modal.classList.remove("is-mob-menu-open");
          trigger.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Close any open mobile action popover on outside click or Escape
    document.addEventListener("click", (ev) => {
      if (ev.target && ev.target.closest(".nks-mob-act-menu, .nks-mob-act-trigger")) return;
      document.querySelectorAll(".modal-backdrop.is-mob-menu-open").forEach(m => {
        m.classList.remove("is-mob-menu-open");
        const tr = m.querySelector(".nks-mob-act-trigger");
        if (tr) tr.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.is-mob-menu-open").forEach(m => {
          m.classList.remove("is-mob-menu-open");
          const tr = m.querySelector(".nks-mob-act-trigger");
          if (tr) tr.setAttribute("aria-expanded", "false");
        });
      }
    });

    // 1B. Unified Encyclopedia Print/Export dropdown (Desktop & Mobile)
    const encDrop = document.getElementById("enc-export-drop");
    const encDropBtn = document.getElementById("btn-enc-export-toggle");
    const encDropMenu = document.getElementById("enc-export-menu");
    if (encDrop && encDropBtn && encDropMenu && encDrop.dataset.dropInit !== "1") {
      encDrop.dataset.dropInit = "1";
      encDropBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const isOpen = encDrop.classList.toggle("is-open");
        encDropBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
      encDropMenu.addEventListener("click", () => {
        encDrop.classList.remove("is-open");
        encDropBtn.setAttribute("aria-expanded", "false");
      });
      document.addEventListener("click", (ev) => {
        if (!ev.target || !ev.target.closest("#enc-export-drop")) {
          encDrop.classList.remove("is-open");
          encDropBtn.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") {
          encDrop.classList.remove("is-open");
          encDropBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

        // 1C. Qur'anic Verse Font Size Toggle (100% / 115%) in Encyclopedia
    const ayahBtn = document.getElementById("btn-enc-ayah-size");
    const encModalEl = document.getElementById("modal-encyclopedia");
    if (ayahBtn && encModalEl && ayahBtn.dataset.ayahInit !== "1") {
      ayahBtn.dataset.ayahInit = "1";
      const syncAyahBtn = (isLg) => {
        encModalEl.classList.toggle("is-ayah-lg", isLg);
        ayahBtn.classList.toggle("btn-gold", isLg);
        ayahBtn.classList.toggle("btn-outline", !isLg);
        ayahBtn.setAttribute("aria-pressed", isLg ? "true" : "false");
        const isRtlL = ["ar", "ur", "fa", "ps"].includes(currentLang);
        ayahBtn.innerHTML = `<span class="ayah-glyph">${isRtlL ? "آ+" : "A+"}</span><span class="ayah-pct"> ${isLg ? "115%" : "100%"}</span>`;
      };
      let savedLg = false;
      try { savedLg = localStorage.getItem("nks_enc_ayah_lg") === "1"; } catch (_) {}
      syncAyahBtn(savedLg);
      ayahBtn.addEventListener("click", () => {
        const nextLg = !encModalEl.classList.contains("is-ayah-lg");
        syncAyahBtn(nextLg);
        try { localStorage.setItem("nks_enc_ayah_lg", nextLg ? "1" : "0"); } catch (_) {}
      });
    }

        // 1D. Auto (System Default) / Dark / Light Theme Toggle (#btn-theme-toggle) with live OS sync
    function nksMobileHaptic(ms) {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate(ms || 10);
    } catch {}
  }
  const themeToggleBtn = document.getElementById("btn-theme-toggle");
    const themeMq = (typeof window !== "undefined" && window.matchMedia) ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const applyThemePref = (pref) => {
      const cleanPref = (pref === "dark" || pref === "light") ? pref : "auto";
      const darkOn = cleanPref === "dark" || (cleanPref === "auto" && !!(themeMq && themeMq.matches));
      document.documentElement.setAttribute("data-theme", darkOn ? "dark" : "light");
      syncThemeColorMeta();
      document.documentElement.setAttribute("data-theme-pref", cleanPref);
      if (themeToggleBtn) {
        const _tIco = darkOn ? "images/icon-ui-sun-3d.webp?v=12.84" : "images/icon-ui-moon-3d.webp?v=12.84"; themeToggleBtn.innerHTML = `<img src="${_tIco}" class="nks-ico-3d-ui is-theme-ico" alt="" width="22" height="22" decoding="async" />`;
        themeToggleBtn.setAttribute("aria-pressed", darkOn ? "true" : "false");
        const tm9 = THEME_TOGGLE_9[currentLang] || THEME_TOGGLE_9.nb;
        const lbl = cleanPref === "auto" ? tm9.auto : (cleanPref === "dark" ? tm9.toDark : tm9.toLight);
        themeToggleBtn.title = lbl;
        themeToggleBtn.setAttribute("aria-label", lbl);
      }
      if (typeof applyRamadanSiteTheme === "function") applyRamadanSiteTheme();
      if (typeof applyCivicHolidayTheme === "function") applyCivicHolidayTheme();
    };
    let savedPref = "auto";
    try {
      const rawP = localStorage.getItem("nks_theme");
      if (rawP === "dark" || rawP === "light" || rawP === "auto") savedPref = rawP;
    } catch (_) {}
    applyThemePref(savedPref);
    if (themeMq && typeof themeMq.addEventListener === "function" && !window.__nksThemeMqBound) {
      window.__nksThemeMqBound = true;
      themeMq.addEventListener("change", () => {
        if ((document.documentElement.getAttribute("data-theme-pref") || "auto") === "auto") {
          applyThemePref("auto");
        }
      });
    }
    if (themeToggleBtn && themeToggleBtn.dataset.themeInit !== "1") {
      themeToggleBtn.dataset.themeInit = "1";
      themeToggleBtn.addEventListener("click", () => { nksMobileHaptic(10);
        const cur = document.documentElement.getAttribute("data-theme-pref") || "auto";
        const nextPref = cur === "auto" ? "dark" : (cur === "dark" ? "light" : "auto");
        applyThemePref(nextPref);
        try { localStorage.setItem("nks_theme", nextPref); } catch (_) {}
      });
    }

        // 2. Admin Panel Mobile Quick Tab Switcher (<select>) synced with .admin-tabs
    const admModal = document.getElementById("modal-admin-panel");
    const admTabs = admModal && admModal.querySelector(".admin-tabs");
    if (admModal && admTabs && !document.getElementById("adm-mob-tab-select")) {
      const bar = document.createElement("div");
      bar.className = "adm-mob-tab-bar";
      const sel = document.createElement("select");
      sel.id = "adm-mob-tab-select";
      sel.setAttribute("aria-label", m9.admNav);
      bar.appendChild(sel);
      admTabs.parentNode.insertBefore(bar, admTabs);

      sel.addEventListener("change", () => {
        const targetBtn = admTabs.querySelector(`button[data-adm-tab="${sel.value}"]`);
        if (targetBtn) targetBtn.click();
      });
      admTabs.addEventListener("click", () => {
        setTimeout(updateMobileUiLabels, 60);
      });
      updateMobileUiLabels();
    }

    // 3. Mobile Bottom Quick Bar (<= 680px — thumb-friendly 4-action dock)
    const mqbNav = document.getElementById("nks-mobile-quick-bar");
    if (mqbNav && mqbNav.dataset.mqbInit !== "1") {
      mqbNav.dataset.mqbInit = "1";
      mqbNav.addEventListener("click", (ev) => {
        const btn = ev.target && ev.target.closest("[data-mqb-action]");
        if (!btn) return;
        const act = btn.getAttribute("data-mqb-action");
        if (act === "prayers") {
          const pc = document.querySelector(".prayer-card");
          if (pc) pc.scrollIntoView({ behavior: "smooth", block: "start" });
          else window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (act === "news") {
          const ns = document.getElementById("news-section");
          if (ns) ns.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (act === "quran") {
          openModal("modal-quran-reader");
        } else if (act === "ramadan") {
          openModal("modal-ramadan-plan");
        } else if (act === "menu") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          const mn = document.getElementById("main-nav");
          if (mn) {
            mn.classList.toggle("open");
            if (typeof window.__nksSyncNavBackdrop === "function") window.__nksSyncNavBackdrop();
          }
        }
      });
    }

    // 4. Mobile Sticky Mini Prayer Countdown (<= 680px — appears quietly when Prayer Card scrolls out of view)
    const stickyPr = document.getElementById("nks-mob-sticky-prayer");
    if (stickyPr && stickyPr.dataset.mspInit !== "1") {
      stickyPr.dataset.mspInit = "1";
      stickyPr.addEventListener("click", () => {
        const pc = document.querySelector(".prayer-card");
        if (pc) pc.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      });
      const bttInitBtn = document.getElementById("nks-mob-back-top");
      if (bttInitBtn && bttInitBtn.dataset.bttInit !== "1") {
        bttInitBtn.dataset.bttInit = "1";
        bttInitBtn.addEventListener("click", () => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
      let mspRaf = 0;
      let _prevShowSticky = null, _prevShowBtt = null, _prevInNews = null;
      const _pcRef = document.querySelector(".prayer-card");
      const _bttRef = document.getElementById("nks-mob-back-top");
      const _bPrRef = document.getElementById("mqb-prayers");
      const _bNwRef = document.getElementById("mqb-news");
      const _nsRef = document.getElementById("news-section");
      const syncStickyPrayer = () => {
        mspRaf = 0;
        const vw = window.innerWidth;
        if (vw > 680) {
          if (_prevShowSticky !== false) {
            _prevShowSticky = false;
            stickyPr.classList.remove("is-visible");
            stickyPr.setAttribute("aria-hidden", "true");
            stickyPr.tabIndex = -1;
          }
          if (_bttRef && _prevShowBtt !== false) {
            _prevShowBtt = false;
            _bttRef.classList.remove("is-visible");
            _bttRef.setAttribute("aria-hidden", "true");
            _bttRef.tabIndex = -1;
          }
          return;
        }
        // Batch all layout reads BEFORE any DOM writes (prevents forced synchronous reflow on iOS 120Hz scroll!)
        const pcBottom = _pcRef ? _pcRef.getBoundingClientRect().bottom : 999;
        const nsTop = _nsRef ? _nsRef.getBoundingClientRect().top : 9999;
        const scY = window.scrollY;
        const vh = window.innerHeight;
        const anyModalOpen = !!document.querySelector(".modal-backdrop.open");
        const liveBarOpen = !!document.getElementById("nks-live-theme-preview-bar");

        const showIt = !anyModalOpen && pcBottom < 30;
        if (showIt !== _prevShowSticky) {
          _prevShowSticky = showIt;
          stickyPr.classList.toggle("is-visible", showIt);
          stickyPr.setAttribute("aria-hidden", showIt ? "false" : "true");
          stickyPr.tabIndex = showIt ? 0 : -1;
        }
        if (_bttRef) {
          const showBtt = !anyModalOpen && !liveBarOpen && scY > 520;
          if (showBtt !== _prevShowBtt) {
            _prevShowBtt = showBtt;
            _bttRef.classList.toggle("is-visible", showBtt);
            _bttRef.setAttribute("aria-hidden", showBtt ? "false" : "true");
            _bttRef.tabIndex = showBtt ? 0 : -1;
          }
        }
        if (_bPrRef && _bNwRef) {
          const inNews = nsTop <= vh * 0.45;
          if (inNews !== _prevInNews) {
            _prevInNews = inNews;
            _bPrRef.classList.toggle("is-active", !inNews);
            _bNwRef.classList.toggle("is-active", inNews);
          }
        }
      };
      window.addEventListener("scroll", () => {
        if (!mspRaf) mspRaf = requestAnimationFrame(syncStickyPrayer);
      }, { passive: true });
      window.addEventListener("resize", () => {
        if (!mspRaf) mspRaf = requestAnimationFrame(syncStickyPrayer);
      }, { passive: true });
    }

    // 5. Touch Swipe-to-Close handled cleanly by unified v12.84 dynamic __nksModalSwipeBound (zero duplicate listeners!)
  }

  function bindEvents() {
    // Language selector
    const langSel = document.getElementById("lang-selector");
    if (langSel) {
      langSel.addEventListener("change", (e) => applyLanguage(e.target.value));
    }

    // Mobile menu & dropdown toggle + v12.84 Zero-Lag Backdrop Tap & Dynamic Swipe-Up Dismissal (No MutationObserver!)
    const mobToggle = document.getElementById("mobile-menu-toggle");
    const mainNav = document.getElementById("main-nav");
    let navBackdrop = document.getElementById("nks-nav-backdrop");
    if (mobToggle && mainNav && !window.__nksNavSwipeBound) {
      window.__nksNavSwipeBound = true;
      if (!navBackdrop && document.body) {
        navBackdrop = document.createElement("div");
        navBackdrop.id = "nks-nav-backdrop";
        navBackdrop.className = "nks-nav-backdrop";
        navBackdrop.setAttribute("aria-hidden", "true");
        document.body.appendChild(navBackdrop);
      }
      if (!mainNav.querySelector(".nks-nav-drag-handle")) {
        const handleEl = document.createElement("div");
        handleEl.className = "nks-nav-drag-handle";
        handleEl.setAttribute("aria-hidden", "true");
        mainNav.appendChild(handleEl);
      }
      const syncNavBackdrop = () => {
        const isOpen = mainNav.classList.contains("open");
        mobToggle.setAttribute("aria-expanded", String(isOpen));
        if (navBackdrop) {
          navBackdrop.classList.toggle("open", isOpen);
          navBackdrop.setAttribute("aria-hidden", String(!isOpen));
        }
        if (!isOpen) {
          if (mainNav.classList.contains("is-nav-swiping")) mainNav.classList.remove("is-nav-swiping");
          if (mainNav.style.transform) mainNav.style.transform = "";
          if (mainNav.style.opacity) mainNav.style.opacity = "";
          if (mainNav.style.transition) mainNav.style.transition = "";
        }
      };
      window.__nksSyncNavBackdrop = syncNavBackdrop;
      const closeMobileNav = () => {
        if (mainNav.classList.contains("open")) mainNav.classList.remove("open");
        syncNavBackdrop();
      };
      mobToggle.addEventListener("click", () => {
        mainNav.classList.toggle("open");
        syncNavBackdrop();
      });
      if (navBackdrop) {
        navBackdrop.addEventListener("click", () => {
          if (typeof nksMobileHaptic === "function") nksMobileHaptic(8);
          closeMobileNav();
        });
      }
      // Close mobile nav cleanly when clicking any link inside it (zero MutationObserver needed!)
      mainNav.addEventListener("click", (ev) => {
        const aLink = ev.target && ev.target.closest && ev.target.closest("a.nav-link");
        if (aLink && mainNav.classList.contains("open")) {
          closeMobileNav();
        }
      });
      let nSwActive = false, nSwDrag = false, nSwStartX = 0, nSwStartY = 0, nSwDy = 0, nSwStartT = 0, nSwTimer = null;
      const nReduced = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      const onNavTouchMove = (ev) => {
        if (!nSwActive || !ev.touches || ev.touches.length !== 1) return;
        const dy = ev.touches[0].clientY - nSwStartY;
        const dx = Math.abs(ev.touches[0].clientX - nSwStartX);
        if (!nSwDrag) {
          if (dy > -10) return;
          if (dx > Math.abs(dy) * 1.15) {
            nSwActive = false;
            mainNav.removeEventListener("touchmove", onNavTouchMove);
            return;
          }
          nSwDrag = true;
          mainNav.classList.add("is-nav-swiping");
          mainNav.style.transition = "none";
        }
        if (ev.cancelable) ev.preventDefault();
        nSwDy = Math.min(0, Math.max(dy, -mainNav.offsetHeight));
        mainNav.style.transform = `translate3d(0, ${Math.round(nSwDy)}px, 0)`;
        mainNav.style.opacity = String(Math.max(0.45, 1 + nSwDy / 360));
      };
      const endNavSwipe = (cancelled) => {
        if (!nSwActive) return;
        mainNav.removeEventListener("touchmove", onNavTouchMove);
        const wasDrag = nSwDrag;
        const distUp = Math.abs(nSwDy);
        const vy = distUp / Math.max(1, Date.now() - nSwStartT);
        nSwActive = false; nSwDrag = false; nSwDy = 0;
        if (!wasDrag) return;
        const shouldClose = !cancelled && (distUp >= 64 || (distUp >= 30 && vy >= 0.38));
        if (shouldClose) {
          if (typeof nksMobileHaptic === "function") nksMobileHaptic(10);
          if (nReduced()) {
            closeMobileNav();
          } else {
            mainNav.style.transition = "transform 0.17s ease-in, opacity 0.15s ease-in";
            mainNav.style.transform = "translate3d(0, -100%, 0)";
            mainNav.style.opacity = "0";
            nSwTimer = setTimeout(() => { nSwTimer = null; closeMobileNav(); }, 165);
          }
        } else if (nReduced()) {
          mainNav.classList.remove("is-nav-swiping");
          mainNav.style.transform = ""; mainNav.style.opacity = ""; mainNav.style.transition = "";
        } else {
          mainNav.style.transition = "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.18s ease";
          mainNav.style.transform = "translate3d(0, 0, 0)";
          mainNav.style.opacity = "1";
          nSwTimer = setTimeout(() => {
            nSwTimer = null;
            mainNav.classList.remove("is-nav-swiping");
            mainNav.style.transform = ""; mainNav.style.opacity = ""; mainNav.style.transition = "";
          }, 210);
        }
      };
      mainNav.addEventListener("touchstart", (ev) => {
        if (window.innerWidth > 960 || !mainNav.classList.contains("open") || !ev.touches || ev.touches.length !== 1) return;
        const atBottom = (mainNav.scrollHeight - mainNav.clientHeight - mainNav.scrollTop) <= 8;
        const onHandle = Boolean(ev.target && ev.target.closest && ev.target.closest(".nks-nav-drag-handle"));
        if (!atBottom && !onHandle) return;
        if (nSwTimer) { clearTimeout(nSwTimer); nSwTimer = null; }
        nSwActive = true; nSwDrag = false; nSwDy = 0;
        nSwStartX = ev.touches[0].clientX;
        nSwStartY = ev.touches[0].clientY;
        nSwStartT = Date.now();
        mainNav.addEventListener("touchmove", onNavTouchMove, { passive: false });
      }, { passive: true });
      mainNav.addEventListener("touchend", () => endNavSwipe(false), { passive: true });
      mainNav.addEventListener("touchcancel", () => endNavSwipe(true), { passive: true });
    }

    const ddBtn = document.getElementById("pages-dropdown-btn");
    const ddWrap = document.getElementById("pages-dropdown");
    if (ddBtn && ddWrap) {
      ddBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = ddWrap.classList.toggle("open");
        ddBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    // Monthly plan picker & print button
    const mpPicker = document.getElementById("monthly-plan-picker");
    if (mpPicker) mpPicker.addEventListener("change", renderMonthlyPlanModal);

    const holYearSel = document.getElementById("holidays-year-select");
    if (holYearSel) holYearSel.addEventListener("change", (e) => {
      holidaysModalYear = e.target.value === "auto"
        ? "auto"
        : (parseInt(e.target.value, 10) || parseInt(getTodayHarstadISO().slice(0, 4), 10));
      renderHolidaysModal();
    });

    const holPrev = document.getElementById("btn-hol-year-prev");
    if (holPrev) holPrev.addEventListener("click", () => {
      const todayIso = getTodayHarstadISO();
      const smartY = getSmartHolidayYears(todayIso);
      const curY = parseInt(todayIso.slice(0, 4), 10);
      const base = holidaysModalYear === "auto" ? smartY[0] : (Number(holidaysModalYear) || curY);
      holidaysModalYear = Math.max(Math.min(2024, curY - 1), base - 1);
      renderHolidaysModal();
    });

    const holNext = document.getElementById("btn-hol-year-next");
    if (holNext) holNext.addEventListener("click", () => {
      const todayIso = getTodayHarstadISO();
      const smartY = getSmartHolidayYears(todayIso);
      const curY = parseInt(todayIso.slice(0, 4), 10);
      const base = holidaysModalYear === "auto" ? smartY[smartY.length - 1] : (Number(holidaysModalYear) || curY);
      holidaysModalYear = Math.min(Math.max(2035, curY + 5), base + 1);
      renderHolidaysModal();
    });

    const holPrint = document.getElementById("btn-print-holidays");
    if (holPrint) holPrint.addEventListener("click", () => {
      const body = document.getElementById("holidays-modal-body");
      if (body && body.dataset.printHtml) {
        printOrMobilePdf(body.dataset.printHtml, "NKS-Harstad-Holidays.pdf", stripLeadingEmoji(getHolidaysUi().modalTitle), { directUrl: `${getSiteOriginUrl()}?open=holidays` });
      }
    });

    const jzPrint = document.getElementById("btn-print-janazah");
    if (jzPrint) jzPrint.addEventListener("click", () => {
      const body = document.getElementById("janazah-modal-body");
      if (body && body.dataset.printHtml) {
        printOrMobilePdf(body.dataset.printHtml, "NKS-Harstad-Janazah.pdf", stripLeadingEmoji((COMMUNITY_TOOLS_NAV[currentLang] || COMMUNITY_TOOLS_NAV.nb).janazah), { directUrl: `${getSiteOriginUrl()}?open=janazah` });
      }
    });

    const encPrint = document.getElementById("btn-print-encyclopedia");
    if (encPrint) encPrint.addEventListener("click", () => {
      ensureEncUiModule().then((ok) => { if (ok && window.__NKS_MOD_ENC) window.__NKS_MOD_ENC.exportPrintOrPdf(false); });
    });
    const encBookletBtn = document.getElementById("btn-booklet-encyclopedia");
    if (encBookletBtn) encBookletBtn.addEventListener("click", () => {
      ensureEncUiModule().then((ok) => { if (ok && window.__NKS_MOD_ENC) window.__NKS_MOD_ENC.exportBooklet(false); });
    });
    const encBookletAllBtn = document.getElementById("btn-booklet-all-encyclopedia");
    if (encBookletAllBtn) encBookletAllBtn.addEventListener("click", () => {
      ensureEncUiModule().then((ok) => { if (ok && window.__NKS_MOD_ENC) window.__NKS_MOD_ENC.exportBooklet(true); });
    });

    const mqPrint = document.getElementById("btn-print-mosque");
    if (mqPrint) mqPrint.addEventListener("click", () => {
      const body = document.getElementById("mosque-modal-body");
      if (body && body.dataset.printHtml) {
        printOrMobilePdf(body.dataset.printHtml, "NKS-Harstad-Mosque-Plan.pdf", stripLeadingEmoji(U.tMain("mosqueModalTitle")), { directUrl: `${getSiteOriginUrl()}?open=mosque` });
      }
    });

    const waMqBtn = document.getElementById("btn-wa-mosque");
    if (waMqBtn) waMqBtn.addEventListener("click", shareMosqueWhatsApp);

    const waFuelBtn = document.getElementById("btn-wa-fuel");
    if (waFuelBtn) waFuelBtn.addEventListener("click", shareFuelWhatsApp);

    const mpDlPdf = document.getElementById("btn-download-monthly-pdf");
    if (mpDlPdf) mpDlPdf.addEventListener("click", () => downloadMonthlyPlanPdf("lbl-dl-monthly-pdf"));
    const mpDlPng = document.getElementById("btn-download-monthly-png");
    if (mpDlPng) mpDlPng.addEventListener("click", () => downloadPrayerSchedulePng("monthly", "lbl-dl-monthly-png"));
    const wkDlPng = document.getElementById("btn-download-weekly-png");
    if (wkDlPng) wkDlPng.addEventListener("click", () => downloadPrayerSchedulePng("weekly", "lbl-dl-weekly-png"));
    const todayPngBtn = document.getElementById("btn-prayer-today-png");
    if (todayPngBtn) todayPngBtn.addEventListener("click", () => downloadPrayerSchedulePng("today", "lbl-prayer-today-png"));

    const ramTodayCopyBtn = document.getElementById("btn-copy-ramadan-today");
    if (ramTodayCopyBtn) ramTodayCopyBtn.addEventListener("click", () => {
      ensureRamadanModule().then((ok) => { if (ok && typeof window.__NKS_MOD_RAMADAN.copyTodayTimes === "function") window.__NKS_MOD_RAMADAN.copyTodayTimes(); });
    });
    const ramTodayWaBtn = document.getElementById("btn-wa-ramadan-today");
    if (ramTodayWaBtn) ramTodayWaBtn.addEventListener("click", () => {
      ensureRamadanModule().then((ok) => { if (ok && typeof window.__NKS_MOD_RAMADAN.shareTodayWhatsApp === "function") window.__NKS_MOD_RAMADAN.shareTodayWhatsApp(); });
    });
        const ramCardBtn = document.getElementById("btn-card-ramadan-png");
    if (ramCardBtn) ramCardBtn.addEventListener("click", () => {
      _pendingStudioOccasion = "ramadan";
      openModal("modal-greeting-studio");
    });
    const grStudioBtn = document.getElementById("btn-open-greeting-studio-from-greetings");
    if (grStudioBtn) grStudioBtn.addEventListener("click", () => {
      const rt = (S.get().settings && S.get().settings.ramadanTimetable) || {};
      _pendingStudioOccasion = resolveActiveRamadanSiteTheme(rt).startsWith("eid_") ? "eid" : "ramadan";
      openModal("modal-greeting-studio");
    });
        const ramIcsBtn = document.getElementById("btn-ics-ramadan-plan");
    if (ramIcsBtn) ramIcsBtn.addEventListener("click", () => {
      ensureRamadanModule().then((ok) => { if (ok && typeof window.__NKS_MOD_RAMADAN.downloadIcs === "function") window.__NKS_MOD_RAMADAN.downloadIcs(); });
    });
        const ramDlPdf = document.getElementById("btn-download-ramadan-pdf");
    if (ramDlPdf) ramDlPdf.addEventListener("click", () => {
      ensureRamadanModule().then((ok) => { if (ok) window.__NKS_MOD_RAMADAN.downloadPdf("lbl-dl-ramadan-pdf"); });
    });
    const ramWaPdf = document.getElementById("btn-wa-ramadan-pdf");
    if (ramWaPdf) ramWaPdf.addEventListener("click", () => {
      ensureRamadanModule().then((ok) => { if (ok) window.__NKS_MOD_RAMADAN.shareWhatsApp(); });
    });
    const ramPrint = document.getElementById("btn-print-ramadan-plan");
    if (ramPrint) ramPrint.addEventListener("click", () => {
      ensureRamadanModule().then((ok) => { if (ok) window.__NKS_MOD_RAMADAN.printPlan(); });
    });

    const wkPrint = document.getElementById("btn-print-weekly-plan");
    if (wkPrint) wkPrint.addEventListener("click", () => {
      const pr = document.getElementById("print-root");
      if (!pr) return;
      const isRtl = ["ar", "ur", "fa", "ps"].includes(currentLang);
      const orgName = U.tMain("footerOrgName") || "Nor Kultursenter";
      const rows = [];
      const base = new Date();
      for (let d = 0; d < 7; d++) {
        const dt = new Date(base.getTime() + d * 86400000);
        const p = getHarstadNowParts(dt);
        const iso = `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
        const tms = (typeof getPrayerTimesForDate === "function") ? getPrayerTimesForDate(p.month, p.day) : null;
        if (!tms) continue;
        const wd = dt.toLocaleDateString(currentLang === "nb" ? "nb-NO" : currentLang, { weekday: "short", timeZone: "Europe/Oslo" });
        rows.push(`<tr><td>${U.escapeHtml(wd)}</td><td dir="ltr">${U.escapeHtml(iso)}</td><td dir="ltr">${U.escapeHtml(tms.fajr)}</td><td dir="ltr">${U.escapeHtml(tms.sunrise)}</td><td dir="ltr">${U.escapeHtml(tms.dhuhr)}</td><td dir="ltr">${U.escapeHtml(tms.asr)}</td><td dir="ltr"><strong>${U.escapeHtml(tms.maghrib)}</strong></td><td dir="ltr">${U.escapeHtml(tms.isha)}</td></tr>`);
      }
      pr.innerHTML = `<div class="nks-p-058" dir="${isRtl ? "rtl" : "ltr"}">
        <h2 class="nks-p-059">${U.escapeHtml(orgName)} — ${U.escapeHtml(document.getElementById("lbl-print-weekly-plan")?.textContent || "7 Days")}</h2>
        <p class="nks-p-060">Strandgata 19, 9405 Harstad • norkultursenter.no</p>
        <table class="data-table nks-p-061">
          <thead><tr><th>${U.escapeHtml(U.tMain("dayLbl") || "Dag")}</th><th>${U.escapeHtml(U.tMain("dateLbl") || "Dato")}</th><th>${U.escapeHtml(U.tMain("fajr"))}</th><th>${U.escapeHtml(U.tMain("sunriseLabel"))}</th><th>${U.escapeHtml(U.tMain("dhuhr"))}</th><th>${U.escapeHtml(U.tMain("asr"))}</th><th>${U.escapeHtml(U.tMain("maghrib"))}</th><th>${U.escapeHtml(U.tMain("isha"))}</th></tr></thead>
          <tbody>${rows.join("")}</tbody>
        </table>
      </div>`;
      triggerScopedDesktopPrint(pr);
    });
        const mpPrint = document.getElementById("btn-print-monthly-plan");
    if (mpPrint) mpPrint.addEventListener("click", () => {
      if (isMobileOrTabletDevice()) {
        downloadMonthlyPlanPdf("lbl-print-monthly-plan");
        return;
      }
      const pr = document.getElementById("print-root");
      const body = document.getElementById("monthly-plan-body");
      if (pr && body) {
        pr.innerHTML = body.dataset.printHtml || body.innerHTML;
        triggerScopedDesktopPrint(pr);
      }
    });

    initMobileUiReengineering();
        const artPrint = document.getElementById("btn-print-article");
    if (artPrint) artPrint.addEventListener("click", () => {
      if (activeArticleId) printArticleById(activeArticleId);
    });

    const artPdf = document.getElementById("btn-pdf-article");
    if (artPdf) artPdf.addEventListener("click", () => {
      if (activeArticleId) printArticleById(activeArticleId, true);
    });
    const mqPdf = document.getElementById("btn-pdf-mosque");
    if (mqPdf) mqPdf.addEventListener("click", () => {
      const body = document.getElementById("mosque-modal-body");
      if (body && body.dataset.printHtml) {
        printOrMobilePdf(body.dataset.printHtml, "NKS-Harstad-Mosque-Plan.pdf", stripLeadingEmoji(U.tMain("mosqueModalTitle")), { directUrl: `${getSiteOriginUrl()}?open=mosque`, forcePdf: true });
      }
    });
    const jzPdf = document.getElementById("btn-pdf-janazah");
    if (jzPdf) jzPdf.addEventListener("click", () => {
      const body = document.getElementById("janazah-modal-body");
      if (body && body.dataset.printHtml) {
        printOrMobilePdf(body.dataset.printHtml, "NKS-Harstad-Janazah.pdf", stripLeadingEmoji((COMMUNITY_TOOLS_NAV[currentLang] || COMMUNITY_TOOLS_NAV.nb).janazah), { directUrl: `${getSiteOriginUrl()}?open=janazah`, forcePdf: true });
      }
    });
    const holPdf = document.getElementById("btn-pdf-holidays");
    if (holPdf) holPdf.addEventListener("click", () => {
      const body = document.getElementById("holidays-modal-body");
      if (body && body.dataset.printHtml) {
        printOrMobilePdf(body.dataset.printHtml, "NKS-Harstad-Holidays.pdf", stripLeadingEmoji(getHolidaysUi().modalTitle), { directUrl: `${getSiteOriginUrl()}?open=holidays`, forcePdf: true });
      }
    });
    const encPdf = document.getElementById("btn-pdf-encyclopedia");
    if (encPdf) encPdf.addEventListener("click", () => {
      ensureEncUiModule().then((ok) => { if (ok && window.__NKS_MOD_ENC) window.__NKS_MOD_ENC.exportPrintOrPdf(true); });
    });

    const waPrBtn = document.getElementById("btn-wa-share-prayers");
    if (waPrBtn) waPrBtn.addEventListener("click", shareTodayPrayersWhatsApp);

    const waArtBtn = document.getElementById("btn-wa-article");
    if (waArtBtn) waArtBtn.addEventListener("click", () => {
      if (activeArticleId) shareArticleWhatsApp(activeArticleId);
    });

    const icsArtBtn = document.getElementById("btn-ics-article");
    if (icsArtBtn) icsArtBtn.addEventListener("click", () => {
      if (activeArticleId) downloadArticleIcs(activeArticleId);
    });

    const icsHolAllBtn = document.getElementById("btn-ics-holidays-all");
    if (icsHolAllBtn) icsHolAllBtn.addEventListener("click", () => {
      const list = window._nksLastHolidaysList || [];
      if (list.length) downloadIcsFile("NKS-Harstad-Holidays.ics", list);
    });

    const waHolBtn = document.getElementById("btn-wa-holidays");
    if (waHolBtn) waHolBtn.addEventListener("click", shareHolidaysListWhatsApp);

    const waMpPdfBtn = document.getElementById("btn-wa-monthly-pdf");
    if (waMpPdfBtn) waMpPdfBtn.addEventListener("click", shareMonthlyPlanPdfWhatsApp);

    const archSearch = document.getElementById("archive-search-input");
    if (archSearch) archSearch.addEventListener("input", (e) => {
      archiveQuery = e.target.value;
      if (window._nksArchiveSearchTimer) clearTimeout(window._nksArchiveSearchTimer);
      window._nksArchiveSearchTimer = setTimeout(() => { renderArchiveNews(); }, 180);
    });

    // Global delegated clicks
    document.addEventListener("click", (e) => {
      // Close dropdown when clicking outside
      if (ddWrap && !e.target.closest("#pages-dropdown")) {
        ddWrap.classList.remove("open");
      }

      // Open modal buttons
      const modalTrigger = e.target.closest("[data-modal]");
      if (modalTrigger) {
        e.preventDefault();
        openModal(modalTrigger.getAttribute("data-modal"));
        return;
      }

      if (e.target.closest("#btn-open-monthly-plan") || e.target.closest("#btn-footer-monthly-plan")) {
        openModal("modal-monthly-plan");
        return;
      }

      if (e.target.closest("#btn-open-ramadan-plan") || e.target.closest("#btn-ram-banner-open")) {
        openModal("modal-ramadan-plan");
        return;
      }

      if (e.target.closest("#btn-open-all-greetings")) {
        e.preventDefault();
        openModal("modal-greetings");
        return;
      }

      if (e.target.closest("#btn-open-all-news")) {
        openModal("modal-news-archive");
        return;
      }

      // Close modal buttons (with unsaved display-changes & news-draft protection on Admin Panel)
      if (e.target.closest("[data-close-modal]")) {
        const modalEl = e.target.closest(".modal-backdrop");
        if (modalEl && modalEl.id === "modal-admin-panel" && window.NKS_ADMIN && typeof window.NKS_ADMIN.confirmDiscardUnsaved === "function") {
          if (!e.target.closest("#btn-admin-close-x")) {
            if (!window.NKS_ADMIN.confirmDiscardUnsaved()) return;
          }
        }
        closeModal(modalEl);
        return;
      }
      // Backdrop click closes normal visitor modals ONLY — NEVER accidentally closes Admin Panel!
      if (e.target.classList && e.target.classList.contains("modal-backdrop")) {
        if (e.target.id === "modal-admin-panel" || e.target.id === "modal-admin-login") {
          return;
        }
        if (e.target.id === "modal-gallery-lightbox") {
          closeGalleryLightbox();
          return;
        }
        closeModal(e.target);
        return;
      }

      // Carousel controls (prev / next / pause-play / dots)
      if (e.target.closest("#carousel-prev")) { goToHeroSlide(heroSlideIdx - 1); return; }
      if (e.target.closest("#carousel-next")) { goToHeroSlide(heroSlideIdx + 1); return; }
      if (e.target.closest("#carousel-pause-btn")) {
        heroUserPaused = !heroUserPaused;
        startHeroTimer(heroSlideCount);
        return;
      }
      const dot = e.target.closest("[data-dot-idx]");
      if (dot) { goToHeroSlide(Number(dot.dataset.dotIdx)); return; }

      if (e.target.closest("#btn-wisdom-png")) {
        const w = wisdomCurrentItem;
        if (!w) return;
        (async () => {
          try {
            if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch {} }
            const cv = document.createElement("canvas");
            const W = 1080, H = 1080;
            cv.width = W; cv.height = H;
            const ctx = cv.getContext("2d");
            ctx.imageSmoothingEnabled = true;
            try { ctx.imageSmoothingQuality = "high"; } catch {}
            const isDark = document.documentElement.getAttribute("data-theme") === "dark";
            const isRtl = ["ar", "ur", "fa", "ps"].includes(currentLang);
            const isNast = (currentLang === "ur" || currentLang === "fa");
            const g = ctx.createLinearGradient(0, 0, W, H);
            if (isDark) { g.addColorStop(0, "#081829"); g.addColorStop(1, "#123254"); }
            else { g.addColorStop(0, "#fdfaf0"); g.addColorStop(1, "#f3e7ca"); }
            ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
            ctx.strokeStyle = "#c99738"; ctx.lineWidth = 5; ctx.strokeRect(36, 36, W - 72, H - 72);
            ctx.lineWidth = 1.6; ctx.strokeRect(52, 52, W - 104, H - 104);

            const logoIm = await loadImgForPdfCanvas(getBrandLogoUrl());
            if (logoIm) {
              ctx.save();
              ctx.shadowColor = isDark ? "rgba(0, 0, 0, 0.48)" : "rgba(11, 34, 57, 0.18)";
              ctx.shadowBlur = 14;
              ctx.shadowOffsetY = 4;
              ctx.fillStyle = isDark ? "#0b2239" : "#fffdf7";
              ctx.beginPath(); ctx.arc(W / 2, 110, 48, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
              ctx.save();
              ctx.beginPath(); ctx.arc(W / 2, 110, 46, 0, Math.PI * 2); ctx.clip();
              ctx.drawImage(logoIm, W / 2 - 46, 64, 92, 92);
              ctx.restore();
              ctx.save();
              ctx.strokeStyle = "#c99738"; ctx.lineWidth = 2.6;
              ctx.beginPath(); ctx.arc(W / 2, 110, 47.5, 0, Math.PI * 2); ctx.stroke();
              ctx.strokeStyle = "rgba(201, 151, 56, 0.36)"; ctx.lineWidth = 1.2;
              ctx.beginPath(); ctx.arc(W / 2, 110, 53, 0, Math.PI * 2); ctx.stroke();
              ctx.restore();
            }

            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.direction = isRtl ? "rtl" : "ltr";
            const sea = U.pickLang(w.season, currentLang) || U.tMain("wisdomTitle") || "";
            const uiFont = isNast ? '"Noto Nastaliq Urdu", "Amiri", "Cairo", serif' : (isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif');
            ctx.fillStyle = isDark ? "#f6dc9b" : "#7a520b";
            ctx.font = `800 ${isNast ? 25 : 28}px ${uiFont}`;
            ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(sea.slice(0, 56)) : sea.slice(0, 56), W / 2, 188, W - 180);
            ctx.fillStyle = "rgba(201, 151, 56, 0.52)";
            ctx.fillRect(W / 2 - 116, 218, 232, 2);

            const wrapLines = (txt, maxW, maxL) => {
              const wds = String(txt || "").trim().split(/\s+/).filter(Boolean);
              const out = []; let cur = "";
              for (const wd of wds) {
                const t = cur ? cur + " " + wd : wd;
                if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = wd; } else cur = t;
              }
              if (cur) out.push(cur);
              return out.slice(0, maxL);
            };

            const wAr = String(w.arabic || "").trim();
            const wTxt = String(U.pickLang(w.text, currentLang) || "").trim();
            const wRef = String(U.pickLang(w.ref, currentLang) || "").trim();
            const zoneTop = 242, zoneBot = 890, availH = zoneBot - zoneTop;

            // Adaptive non-overlapping vertical solver across all 9 languages (incl. tall Nastaliq)
            let scW = 1.0, arPx = 42, arLH = 64, trPx = 29, trLH = 46, refPx = 23, arLines = [], trLines = [], totalH = 0;
            for (let att = 0; att < 6; att++) {
              arPx = Math.max(26, Math.round(42 * scW));
              arLH = Math.round(arPx * 1.58);
              trPx = Math.max(19, Math.round((isNast ? 25 : 29) * scW));
              trLH = Math.round(trPx * (isNast ? 1.88 : 1.54));
              refPx = Math.max(18, Math.round((isNast ? 20 : 23) * Math.min(1, scW)));
              ctx.direction = "rtl";
              ctx.font = `700 ${arPx}px "Amiri", "Cairo", serif`;
              arLines = wAr ? wrapLines(wAr, W - 180, 5) : [];
              ctx.direction = isRtl ? "rtl" : "ltr";
              ctx.font = `600 ${trPx}px ${uiFont}`;
              trLines = wTxt ? wrapLines(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(wTxt) : wTxt, W - 190, 6) : [];
              const gap1 = (arLines.length && trLines.length) ? 30 : 0;
              const gap2 = wRef ? 34 : 0;
              const refH = wRef ? (isNast ? 42 : 30) : 0;
              totalH = arLines.length * arLH + gap1 + trLines.length * trLH + gap2 + refH;
              if (totalH <= availH) break;
              scW *= Math.max(0.75, (availH - 12) / totalH);
            }

            let y = Math.round(zoneTop + Math.max(0, (availH - totalH) / 2));
            if (arLines.length) {
              ctx.save();
              ctx.direction = "rtl";
              ctx.fillStyle = isDark ? "#fffbeb" : "#0b2239";
              ctx.font = `700 ${arPx}px "Amiri", "Cairo", serif`;
              arLines.forEach((ln) => { ctx.fillText(ln, W / 2, y + arLH / 2, W - 176); y += arLH; });
              ctx.restore();
              if (trLines.length) y += 30;
            }
            if (trLines.length) {
              ctx.save();
              ctx.direction = isRtl ? "rtl" : "ltr";
              ctx.fillStyle = isDark ? "#dbeafe" : "#1e293b";
              ctx.font = `600 ${trPx}px ${uiFont}`;
              trLines.forEach((ln) => { ctx.fillText(ln, W / 2, y + trLH / 2, W - 184); y += trLH; });
              ctx.restore();
            }
            if (wRef) {
              y += 34;
              ctx.save();
              ctx.direction = isRtl ? "rtl" : "ltr";
              ctx.fillStyle = isDark ? "#f6dc9b" : "#0f513d";
              ctx.font = `700 ${refPx}px ${uiFont}`;
              const refClean = isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(wRef.slice(0, 80)) : wRef.slice(0, 80);
              ctx.fillText(refClean, W / 2, Math.min(zoneBot - 16, y + 14), W - 180);
              ctx.restore();
            }

            ctx.fillStyle = "rgba(201, 151, 56, 0.36)";
            ctx.fillRect(110, 914, W - 220, 2);
            ctx.direction = isRtl ? "rtl" : "ltr";
            ctx.fillStyle = isDark ? "#f6dc9b" : "#7a520b";
            ctx.font = `800 25px ${uiFont}`;
            ctx.fillText(U.tMain("footerOrgName") || "Nor Kultursenter", W / 2, 952, W - 180);
            ctx.direction = "ltr";
            ctx.fillStyle = isDark ? "#cbd5e1" : "#475569";
            ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
            ctx.fillText("norkultursenter.no", W / 2, 990);

            const blob = await new Promise((res) => cv.toBlob((b) => res(b), "image/png"));
            if (!blob) return;
            const fname = `NKS-Reminder-${currentLang}.png`;
            if (navigator.share && navigator.canShare) {
              const fObj = new File([blob], fname, { type: "image/png" });
              if (navigator.canShare({ files: [fObj] })) {
                await navigator.share({ files: [fObj], title: sea || "Nor Kultursenter" });
                return;
              }
            }
            const u = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = u; a.download = fname;
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(u), 2000);
          } catch {}
        })();
        return;
      }
            // Wisdom copy, WhatsApp share & next button
      if (e.target.closest("#btn-wisdom-copy") || e.target.closest("#btn-wisdom-wa")) {
        const w = wisdomCurrentItem;
        if (!w) return;
        const wTxt = U.pickLang(w.text, currentLang);
        const wRef = U.pickLang(w.ref, currentLang);
        const shareStr = [
          w.arabic ? `✨ ${w.arabic}` : "",
          wTxt || "",
          wRef ? `📖 ${wRef}` : "",
          `🏛️ ${U.tMain("brandName")} – Harstad`,
          `🌐 https://norkultursenter.no/`
        ].filter(Boolean).join("\n");
        if (e.target.closest("#btn-wisdom-wa")) {
          openWhatsAppShare(shareStr);
        } else {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareStr).catch(() => {});
          }
          const copiedMap = {
            nb: "✅ Påminnelsen er kopiert!", en: "✅ Reminder copied!", ar: "✅ تم نسخ الذكر بنجاح!",
            ur: "✅ ذکر کاپی ہو گیا!", fa: "✅ ذکر کپی شد!", ps: "✅ ذکر کاپي شو!",
            so: "✅ Waa la koobiyeeyay!", tr: "✅ Zikir kopyalandı!", ku: "✅ Hat kopîkirin!"
          };
          if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(copiedMap[currentLang] || copiedMap.nb, "success", 2400);
        }
        return;
      }
      if (e.target.closest("#btn-wisdom-next")) {
        advanceWisdomSmoothly();
        startWisdomTimer();
        return;
      }

      // Article open & print buttons
      const artBtn = e.target.closest("[data-open-article]");
      if (artBtn) { openArticleDetail(artBtn.dataset.openArticle); return; }

      const prBtn = e.target.closest("[data-print-article-id]");
      if (prBtn) { printArticleById(prBtn.dataset.printArticleId); return; }

      const waArt = e.target.closest("[data-wa-article]");
      if (waArt) { e.stopPropagation(); shareArticleWhatsApp(waArt.dataset.waArticle); return; }

      const icsArt = e.target.closest("[data-ics-article]");
      if (icsArt) { e.stopPropagation(); downloadArticleIcs(icsArt.dataset.icsArticle); return; }

      const waGr = e.target.closest("[data-wa-greeting]");
      if (waGr) { e.stopPropagation(); shareGreetingWhatsApp(waGr.dataset.waGreeting); return; }

      const waTxt = e.target.closest("[data-wa-text]");
      if (waTxt) { e.stopPropagation(); openWhatsAppShare(waTxt.dataset.waText); return; }

      const waHolRow = e.target.closest("[data-wa-hol-iso]");
      if (waHolRow) { e.stopPropagation(); shareSingleHolidayWhatsApp(waHolRow.dataset.waHolIso, waHolRow.dataset.waHolTitle || ""); return; }

      if (e.target.closest("#btn-dismiss-deals-alert")) {
        e.stopPropagation();
        const fp = getCombinedDealsAlertFingerprint();
        if (fp) {
          try { localStorage.setItem("nks_seen_deals_fp", fp); } catch {}
        }
        renderDealsAlertPill();
        return;
      }
      const dTab = e.target.closest("[data-deals-tab]");
      if (dTab) { dealsActiveTab = dTab.dataset.dealsTab; trackVisitorSubSection("dl_" + dealsActiveTab); renderDealsModal(); return; }
      if (e.target.closest("#btn-open-deals-alert")) {
        openModal("modal-deals");
        return;
      }

      const icsHol = e.target.closest("[data-ics-hol-iso]");
      if (icsHol) {
        downloadIcsFile(`NKS-${icsHol.dataset.icsHolIso}.ics`, [{
          uid: `hol-${icsHol.dataset.icsHolIso}`,
          iso: icsHol.dataset.icsHolIso,
          title: icsHol.dataset.icsHolTitle || "Holiday",
          desc: `${U.tMain("brandName")} – Harstad\nhttps://norkultursenter.no`
        }]);
        return;
      }

      // News category filters (Home & Archive)
      const hCat = e.target.closest("[data-home-cat]");
      if (hCat) { homeNewsCat = hCat.dataset.homeCat; renderHomeNews(); return; }

      const aCat = e.target.closest("[data-arch-cat]");
      if (aCat) { archiveNewsCat = aCat.dataset.archCat; renderArchiveNews(); return; }
      const aYr = e.target.closest("[data-arch-year]");
      if (aYr) { archiveNewsYear = aYr.dataset.archYear; renderArchiveNews(); return; }

      // Gallery mode & category filters
      const gMode = e.target.closest("[data-gal-mode]");
      if (gMode) { galleryMode = gMode.dataset.galMode; renderGalleryModal(); return; }

      const gCat = e.target.closest("[data-gal-cat]");
      if (gCat) { galleryCat = gCat.dataset.galCat; renderGalleryModal(); return; }

      const artLbOpen = e.target.closest("[data-art-lb-idx]");
      if (artLbOpen && _activeArticlePhotos.length) {
        const aIdx = parseInt(artLbOpen.dataset.artLbIdx, 10) || 0;
        ensureExtrasModule().then((ok) => {
          if (ok && window.__NKS_MOD_EXTRAS && typeof window.__NKS_MOD_EXTRAS.openPhotoLightbox === "function") {
            window.__NKS_MOD_EXTRAS.openPhotoLightbox(_activeArticlePhotos, aIdx);
          }
        });
        return;
      }
      const gLbOpen = e.target.closest("[data-gal-lightbox-idx]");
      if (gLbOpen) { openGalleryLightbox(gLbOpen.dataset.galLightboxIdx); return; }

      if (e.target.closest("#gallery-lightbox-close")) { closeGalleryLightbox(); return; }
      if (e.target.closest("#gallery-lightbox-prev")) {
        if (window.__NKS_MOD_EXTRAS) window.__NKS_MOD_EXTRAS.stepGalleryLightbox(-1);
        return;
      }
      if (e.target.closest("#gallery-lightbox-next")) {
        if (window.__NKS_MOD_EXTRAS) window.__NKS_MOD_EXTRAS.stepGalleryLightbox(1);
        return;
      }

      // Bylaws PDF download (checks uploaded PDF in docs/, or falls back cleanly to formatted A4 Print-to-PDF)
      const cacheRefBtn = e.target.closest("#btn-force-cache-refresh");
      if (cacheRefBtn) {
        e.preventDefault();
        cacheRefBtn.disabled = true;
        if (typeof window.NKS_FORCE_REFRESH_CACHE === "function") {
          window.NKS_FORCE_REFRESH_CACHE();
        } else {
          window.location.reload();
        }
        return;
      }

      if (e.target.closest("#btn-bylaws-print-display")) {
        e.preventDefault();
        ensureBoardAboutModule().then((ok) => {
          if (ok && window.__NKS_MOD_BOARD_ABOUT && window.__NKS_MOD_BOARD_ABOUT.generateBylawsEdition) {
            window.__NKS_MOD_BOARD_ABOUT.generateBylawsEdition("display", false);
          }
        });
        return;
      }
      if (e.target.closest("#btn-bylaws-print-nb")) {
        e.preventDefault();
        ensureBoardAboutModule().then((ok) => {
          if (ok && window.__NKS_MOD_BOARD_ABOUT && window.__NKS_MOD_BOARD_ABOUT.generateBylawsEdition) {
            window.__NKS_MOD_BOARD_ABOUT.generateBylawsEdition("nb", false);
          }
        });
        return;
      }

      const pdfLink = e.target.closest("#btn-download-bylaws-pdf");
      if (pdfLink) {
        e.preventDefault();
        ensureBoardAboutModule().then((ok) => {
          if (ok && window.__NKS_MOD_BOARD_ABOUT && typeof window.__NKS_MOD_BOARD_ABOUT.generateBylawsEdition === "function") {
            const targetMode = (bylawsShowOriginal || currentLang === "nb") ? "nb" : "display";
            window.__NKS_MOD_BOARD_ABOUT.generateBylawsEdition(targetMode, true);
          } else {
            printBylawsFallbackPdf();
          }
        });
        return;
      }

      // Greetings modal category filter (All / Greetings / Condolences)
      const grF = e.target.closest("[data-gr-filter]");
      if (grF) { greetingsFilter = grF.dataset.grFilter; renderGreetingsModal(); return; }

      const homeGrF = e.target.closest("[data-home-gr-filter]");
      if (homeGrF) { homeGreetingsFilter = homeGrF.dataset.homeGrFilter || "all"; renderGreetingsSection(); return; }

      const grPngBtn = e.target.closest("[data-gr-png]");
      if (grPngBtn) { e.stopPropagation(); shareGreetingCardPng(grPngBtn.dataset.grPng); return; }

      const grPrintBtn = e.target.closest("[data-gr-print]");
      if (grPrintBtn) { e.stopPropagation(); printGreetingById(grPrintBtn.dataset.grPrint); return; }

      const occToggle = e.target.closest(".occasion-read-toggle");
      if (occToggle) {
        const msgEl = occToggle.previousElementSibling;
        if (msgEl && msgEl.classList.contains("occasion-msg")) {
          const isExp = !msgEl.classList.toggle("is-clamped");
          occToggle.textContent = isExp ? (occToggle.dataset.less || "") : (occToggle.dataset.more || "");
          occToggle.setAttribute("aria-expanded", isExp ? "true" : "false");
        }
        return;
      }

      // Holidays modal category filter & upcoming-only toggle
      const holF = e.target.closest("[data-hol-filter]");
      if (holF) { holidaysFilter = holF.dataset.holFilter; renderHolidaysModal(); return; }

      if (e.target.closest("#btn-hol-toggle-upcoming")) {
        holidaysUpcomingOnly = !holidaysUpcomingOnly;
        renderHolidaysModal();
        return;
      }

      // Harstad Guide tabs & Zakat Calculator tabs
      const hgTab = e.target.closest("[data-hg-tab]");
      if (hgTab) { harstadGuideTab = hgTab.dataset.hgTab; trackVisitorSubSection("hg_" + harstadGuideTab); renderHarstadGuideModal(); return; }

      const mqTab = e.target.closest("[data-mq-tab]");
      if (mqTab) {
        mosqueActiveTab = mqTab.dataset.mqTab || "current";
        trackVisitorSubSection("mq_" + mosqueActiveTab);
        renderMosqueModal();
        const mqBody = document.getElementById("mosque-modal-body");
        if (mqBody) mqBody.scrollTop = 0;
        return;
      }

      const openAboutArch = e.target.closest("[data-open-about-archive]");
      if (openAboutArch) {
        aboutActiveTab = "archive";
        openModal("modal-about");
        return;
      }
      const aboutTab = e.target.closest("[data-about-tab]");
      if (aboutTab) {
        aboutActiveTab = aboutTab.dataset.aboutTab || "about";
        trackVisitorSubSection("ab_" + aboutActiveTab);
        renderAboutModal();
        const abBody = document.getElementById("about-modal-body");
        if (abBody) abBody.scrollTop = 0;
        return;
      }
      const aaYearBtn = e.target.closest("[data-aa-year]");
      if (aaYearBtn) { archiveYearFilter = aaYearBtn.dataset.aaYear || "all"; renderAboutModal(); return; }
      const aaCatBtn = e.target.closest("[data-aa-cat]");
      if (aaCatBtn) { archiveCatFilter = aaCatBtn.dataset.aaCat || "all"; renderAboutModal(); return; }
      if (e.target.closest("#btn-print-annual-archive")) { printAnnualArchiveSummary(); return; }
      if (e.target.closest("#btn-pdf-annual-archive")) { printAnnualArchiveSummary(true); return; }

      const lsF = e.target.closest("[data-ls-filter]");
      if (lsF) { harstadLeisureFilter = lsF.dataset.lsFilter || "all"; renderHarstadGuideModal(); return; }

      const zkTab = e.target.closest("[data-zk-tab]");
      if (zkTab) { zakatActiveTab = zkTab.dataset.zkTab; trackVisitorSubSection("zk_" + zakatActiveTab); renderZakatModal(); return; }

      const igOpenBtn = e.target.closest("[data-ig-open]");
      if (igOpenBtn) {
        encState.activeGuide = igOpenBtn.dataset.igOpen || "";
        const mEnc = document.getElementById("modal-encyclopedia");
        if (mEnc && mEnc.classList.contains("open")) {
          renderEncyclopediaModal();
          const bEnc = document.getElementById("encyclopedia-modal-body");
          if (bEnc) bEnc.scrollTop = 0;
        } else {
          openModal("modal-encyclopedia");
        }
        return;
      }

      const encCatBtn = e.target.closest("[data-enc-cat]");
      if (encCatBtn) { encState.activeGuide = ""; encState.openEntryId = ""; encState.scrollTop = 0; encState.shouldRestoreScroll = false; encState.visibleLimit = 12; encState.activeCat = encCatBtn.dataset.encCat || "all"; renderEncyclopediaModal(); return; }

      const donTabBtn = e.target.closest("[data-donate-tab]");
      if (donTabBtn) { mdState.donateActiveTab = donTabBtn.dataset.donateTab || "recurring"; trackVisitorSubSection("dn_" + mdState.donateActiveTab); renderDonateModal(); return; }

      // Bylaws filters & Norwegian original toggle
      const bCat = e.target.closest("[data-bylaw-cat]");
      if (bCat) { bylawsCat = bCat.dataset.bylawCat; trackVisitorSubSection("byl_" + bylawsCat); renderBylawsModal(); return; }

      if (e.target.closest("#btn-toggle-bylaws-orig")) {
        bylawsShowOriginal = !bylawsShowOriginal;
        renderBylawsModal();
        return;
      }

      // Copy buttons (Vipps / Bank account / Zakat)
      const cp = e.target.closest("[data-copy-val]");
      if (cp) {
        const v = cp.dataset.copyVal || "";
        copyTextResilient(v);
        if (!cp.dataset.origLabel) cp.dataset.origLabel = cp.textContent;
        cp.textContent = "✅";
        clearTimeout(cp._cpResetTimer);
        cp._cpResetTimer = setTimeout(() => { cp.textContent = cp.dataset.origLabel || ""; }, 1200);
        const L = COPY_WA_FB_9[currentLang] || COPY_WA_FB_9.nb;
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(L.copied, "success", 2200);
      }
    });

    // Pause calm wisdom auto-rotation while user hovers to read
    const wCard = document.getElementById("wisdom-card");
    if (wCard) {
      wCard.addEventListener("mouseenter", () => { wisdomPaused = true; });
      wCard.addEventListener("mouseleave", () => { wisdomPaused = false; });
    }

    // Escape closes normal visitor modals ONLY (never accidentally closes Admin Panel!)
    document.addEventListener("keydown", (e) => {
      const qrModal = document.getElementById("modal-quran-reader");
      if (qrModal && qrModal.classList.contains("open") && (!document.activeElement || (document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "SELECT" && document.activeElement.tagName !== "TEXTAREA"))) {
        const isRtlBook = (quranState.viewMode || (currentLang === "ar" ? "book" : "trans")) === "book" || isRtlLangCode(currentLang);
        if (e.key === "ArrowLeft") { e.preventDefault(); stepQuranPage(isRtlBook ? 1 : -1); return; }
        if (e.key === "ArrowRight") { e.preventDefault(); stepQuranPage(isRtlBook ? -1 : 1); return; }
      }
      if (e.key === "Tab") {
        const openModals = Array.from(document.querySelectorAll(".modal-backdrop.open"));
        const topModal = openModals[openModals.length - 1];
        if (topModal) {
          const focusables = Array.from(topModal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
            .filter(el => el.offsetParent !== null);
          if (focusables.length) {
            const first = focusables[0], last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); return; }
            if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); return; }
          }
        }
      }
      if (e.key === "Tab") {
        const openModals = Array.from(document.querySelectorAll(".modal-backdrop.open"));
        const topModal = openModals[openModals.length - 1];
        if (topModal) {
          const focusables = Array.from(topModal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
          if (focusables.length) {
            const first = focusables[0], last = focusables[focusables.length - 1];
            if (e.shiftKey && (document.activeElement === first || !topModal.contains(document.activeElement))) {
              e.preventDefault(); last.focus();
            } else if (!e.shiftKey && (document.activeElement === last || !topModal.contains(document.activeElement))) {
              e.preventDefault(); first.focus();
            }
          }
        }
      }
      const lbModal = document.getElementById("modal-gallery-lightbox");
      if (lbModal && lbModal.classList.contains("open")) {
        if (e.key === "Escape") {
          closeGalleryLightbox();
          return;
        }
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          const isRtl = U.isRtlCode ? U.isRtlCode(currentLang) : false;
          const step = (e.key === "ArrowRight") ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
          if (window.__NKS_MOD_EXTRAS) window.__NKS_MOD_EXTRAS.stepGalleryLightbox(step);
          return;
        }
      }
      if (e.key === "Escape") {
        const openDd = document.getElementById("pages-dropdown");
        if (openDd && openDd.classList.contains("open")) {
          openDd.classList.remove("open");
          const ddBtnEl = document.getElementById("pages-dropdown-btn");
          if (ddBtnEl) { ddBtnEl.setAttribute("aria-expanded", "false"); try { ddBtnEl.focus(); } catch {} }
        }
        const openNav = document.getElementById("main-nav");
        if (openNav && openNav.classList.contains("open")) {
          openNav.classList.remove("open");
          if (typeof window.__nksSyncNavBackdrop === "function") window.__nksSyncNavBackdrop();
          const mobBtnEl = document.getElementById("mobile-menu-toggle");
          if (mobBtnEl) { try { mobBtnEl.focus(); } catch {} }
        }
        document.querySelectorAll(".modal-backdrop.open").forEach(m => {
          if (m.id !== "modal-admin-panel") closeModal(m);
        });
      }
    });

    // CSP-safe delegated image error fallback for gallery cards & lightbox (prevents broken icons on missing local JPGs)
    document.addEventListener("error", (ev) => {
      const img = ev.target;
      if (!img || img.tagName !== "IMG") return;
      if (!img.matches(".gallery-media-wrap > img, #gallery-lightbox-img")) return;
      if (img.dataset.fbApplied === "1") return;
      img.dataset.fbApplied = "1";
      img.classList.add("is-fallback-img");
      img.src = "images/logo-main.png?v=12.84";
    }, true);

    // Responsive Quran book spread adaptation when rotating phone/tablet (Portrait <-> Landscape)
    let _qrResizeTimer = null;
    let _qrLastWasWide = isWideQuranSpread();
    const onQrViewportChange = () => {
      clearTimeout(_qrResizeTimer);
      _qrResizeTimer = setTimeout(() => {
        const isWide = isWideQuranSpread();
        const qrModal = document.getElementById("modal-quran-reader");
        if (qrModal && qrModal.classList.contains("open")) {
          if (isWide !== _qrLastWasWide) {
            _qrLastWasWide = isWide;
            renderQuranReaderModal();
          } else {
            fitQuranStageToViewport();
          }
        }
      }, 160);
    };
    window.addEventListener("resize", onQrViewportChange, { passive: true });
    window.addEventListener("orientationchange", onQrViewportChange, { passive: true });
  }

  function checkBankIdCallbackReturn() {
    try {
      const qs = new URLSearchParams(window.location.search);
      const fnr = (qs.get("bankid_fnr") || "").replace(/\D/g, "");
      const name = (qs.get("bankid_name") || "").trim();
      const returnedState = (qs.get("state") || "").trim();
      const expectedState = sessionStorage.getItem("nks_bankid_state") || "";
      const s = (S.get() && S.get().settings) || {};
      if (fnr.length === 11 && name) {
        // Always scrub sensitive query parameters from browser history immediately
        history.replaceState({}, document.title, window.location.pathname);
        // Security: require active live OIDC mode and matching one-time CSRF state token
        if (s.bankIdLiveMode !== "live" || !expectedState || returnedState !== expectedState) {
          return;
        }
        sessionStorage.removeItem("nks_bankid_state");
        const parsed = U.parseNorwegianFnr(fnr);
        if (parsed.valid) {
          const parts = name.slice(0, 120).split(/\s+/);
          mdState.bankIdSession = {
            fnr: parsed.clean,
            firstName: parts[0] || name.slice(0, 60),
            lastName: parts.slice(1).join(" ") || "",
            ageNow: parsed.ageNow
          };
          setTimeout(() => openModal("modal-membership"), 120);
        }
      }
    } catch {}
  }

  function init() {
    window.NKS_REFRESH_UI = refreshAllViews;
    initVisitorStatsTracker();
    bindEvents();
    checkBankIdCallbackReturn();
    applyLanguage(currentLang);
    const _runDeferredFeeds = () => {
      fetchLiveWeather();
      fetchExchangeRates();
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(_runDeferredFeeds, { timeout: 600 });
    } else {
      setTimeout(_runDeferredFeeds, 120);
    }
    setInterval(fetchExchangeRates, 60 * 60 * 1000);

    // Warm-load css/nks-modals.css on earliest pointer touch of any modal trigger (0ms FOUC)
    if (!window.__nksModCssWarmBound) {
      window.__nksModCssWarmBound = true;
      document.addEventListener("pointerdown", (ev) => {
        if (ev.target && ev.target.closest && ev.target.closest("[data-modal],[data-open-about-archive]")) {
          if (typeof window.NKS_ENSURE_MODALS_CSS === "function") window.NKS_ENSURE_MODALS_CSS();
        }
      }, { passive: true });
    }


    // v12.84 Native iOS-Style Swipe-Down from .modal-head (Dynamic touchmove — ZERO permanent non-passive doc listener!)
    if (!window.__nksModalSwipeBound && typeof document !== "undefined") {
      window.__nksModalSwipeBound = true;
      let swActive = false, swDragging = false, swStartX = 0, swStartY = 0, swDy = 0, swStartT = 0;
      let swBackdrop = null, swDialog = null, swResetTimer = null;
      const SW_INTERACTIVE_SEL = "button, a, input, select, textarea, label, .nks-mob-act-menu, .enc-export-menu";
      const prefersReducedMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      const clearDialogInline = (dlg) => {
        if (!dlg) return;
        if (dlg.classList.contains("is-swipe-dragging")) dlg.classList.remove("is-swipe-dragging");
        if (dlg.style.transform) dlg.style.transform = "";
        if (dlg.style.opacity) dlg.style.opacity = "";
        if (dlg.style.transition) dlg.style.transition = "";
      };
      const onModalSwipeMove = (ev) => {
        if (!swActive || !swDialog || !ev.touches || ev.touches.length !== 1) return;
        const dy = ev.touches[0].clientY - swStartY;
        const dx = Math.abs(ev.touches[0].clientX - swStartX);
        if (!swDragging) {
          if (dy < 8) return;
          if (dx > dy * 1.15) { resetSwipeState(); return; }
          swDragging = true;
          swDialog.classList.add("is-swipe-dragging");
          swDialog.style.transition = "none";
        }
        if (ev.cancelable) ev.preventDefault();
        swDy = Math.max(0, Math.min(dy, window.innerHeight * 0.85));
        swDialog.style.transform = `translate3d(0, ${Math.round(swDy)}px, 0)`;
        swDialog.style.opacity = String(Math.max(0.55, 1 - swDy / 520));
      };
      const resetSwipeState = () => {
        if (swActive) document.removeEventListener("touchmove", onModalSwipeMove);
        swActive = false;
        swDragging = false;
        swDy = 0;
        swBackdrop = null;
        swDialog = null;
      };
      const dismissSwipedModal = (bd) => {
        if (!bd) return;
        if (bd.id === "modal-gallery-lightbox") {
          if (typeof closeGalleryLightbox === "function") closeGalleryLightbox();
          else { const c = document.getElementById("gallery-lightbox-close"); if (c) c.click(); }
          return;
        }
        if (bd.id === "nks-card-quick-preview") {
          const c = bd.querySelector("#nks-cpv-close");
          if (c) c.click(); else bd.remove();
          return;
        }
        closeModal(bd);
      };
      document.addEventListener("touchstart", (ev) => {
        if (window.innerWidth > 768 || !ev.touches || ev.touches.length !== 1) return;
        const tgt = ev.target;
        if (!tgt || !tgt.closest) return;
        if (tgt.closest(SW_INTERACTIVE_SEL)) return;
        const head = tgt.closest(".modal-head");
        if (!head) return;
        const bd = head.closest(".modal-backdrop.open");
        if (!bd || bd.id === "modal-admin-panel") return;
        const dlg = bd.querySelector(".modal-dialog");
        if (!dlg) return;
        if (swResetTimer) { clearTimeout(swResetTimer); swResetTimer = null; }
        clearDialogInline(dlg);
        swActive = true;
        swDragging = false;
        swBackdrop = bd;
        swDialog = dlg;
        swStartX = ev.touches[0].clientX;
        swStartY = ev.touches[0].clientY;
        swStartT = Date.now();
        swDy = 0;
        document.addEventListener("touchmove", onModalSwipeMove, { passive: false });
      }, { passive: true });
      const finishSwipe = (cancelled) => {
        if (!swActive) return;
        const dlg = swDialog;
        const bd = swBackdrop;
        const wasDragging = swDragging;
        const finalDy = swDy;
        const dt = Math.max(1, Date.now() - swStartT);
        const vy = finalDy / dt;
        resetSwipeState();
        if (!wasDragging || !dlg) {
          clearDialogInline(dlg);
          return;
        }
        const shouldClose = !cancelled && (finalDy >= 84 || (finalDy >= 40 && vy >= 0.42));
        if (shouldClose) {
          if (typeof nksMobileHaptic === "function") nksMobileHaptic(10);
          if (prefersReducedMotion()) {
            clearDialogInline(dlg);
            dismissSwipedModal(bd);
          } else {
            dlg.style.transition = "transform 0.18s ease-in, opacity 0.16s ease-in";
            dlg.style.transform = "translate3d(0, 105%, 0)";
            dlg.style.opacity = "0";
            swResetTimer = setTimeout(() => {
              swResetTimer = null;
              clearDialogInline(dlg);
              dismissSwipedModal(bd);
            }, 175);
          }
        } else if (prefersReducedMotion()) {
          clearDialogInline(dlg);
        } else {
          dlg.style.transition = "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease";
          dlg.style.transform = "translate3d(0, 0, 0)";
          dlg.style.opacity = "1";
          swResetTimer = setTimeout(() => {
            swResetTimer = null;
            clearDialogInline(dlg);
          }, 230);
        }
      };
      document.addEventListener("touchend", () => finishSwipe(false), { passive: true });
      document.addEventListener("touchcancel", () => finishSwipe(true), { passive: true });
    }

    // v12.84 Native-Feel Mobile PWA Pull-to-Refresh (9 Languages, Passive, Modal/Admin-Safe)
    if (!window.__nksPtrBound && typeof document !== "undefined") {
      window.__nksPtrBound = true;
      const PTR_UI_9 = {
        nb: { pull: "↓ Dra ned for å oppdatere", release: "↻ Slipp for å oppdatere", busy: "⏳ Oppdaterer...", done: "✅ Oppdatert!" },
        en: { pull: "↓ Pull down to refresh", release: "↻ Release to refresh", busy: "⏳ Refreshing...", done: "✅ Refreshed!" },
        ar: { pull: "↓ اسحب للأسفل للتحديث", release: "↻ أفلت للتحديث الآن", busy: "⏳ جارٍ التحديث...", done: "✅ تم التحديث!" },
        so: { pull: "↓ Hoos u jiid si aad u cusboonaysiiso", release: "↻ Sii daa si loo cusboonaysiiyo", busy: "⏳ Waa la cusboonaysiinayaa...", done: "✅ Waa la cusboonaysiiyay!" },
        tr: { pull: "↓ Yenilemek için aşağı çekin", release: "↻ Yenilemek için bırakın", busy: "⏳ Yenileniyor...", done: "✅ Güncellendi!" },
        ku: { pull: "↓ Ji bo nûkirinê bikişîne xwarê", release: "↻ Ji bo nûkirinê berde", busy: "⏳ Tê nûkirin...", done: "✅ Hat nûkirin!" },
        ur: { pull: "↓ تازہ کرنے کے لیے نیچے کھینچیں", release: "↻ تازہ کرنے کے لیے چھوڑ دیں", busy: "⏳ تازہ ہو رہا ہے...", done: "✅ تازہ ہو گیا!" },
        fa: { pull: "↓ برای تازه‌سازی به پایین بکشید", release: "↻ رها کنید تا تازه شود", busy: "⏳ در حال تازه‌سازی...", done: "✅ به‌روزرسانی شد!" },
        ps: { pull: "↓ د تازه کولو لپاره ښکته کش کړئ", release: "↻ د تازه کولو لپاره پرېږدئ", busy: "⏳ تازه کېږي...", done: "✅ تازه شو!" }
      };
      let ptrPill = document.getElementById("nks-ptr-pill");
      if (!ptrPill && document.body) {
        ptrPill = document.createElement("div");
        ptrPill.id = "nks-ptr-pill";
        ptrPill.className = "nks-ptr-pill";
        ptrPill.setAttribute("role", "status");
        ptrPill.setAttribute("aria-live", "polite");
        ptrPill.setAttribute("aria-hidden", "true");
        document.body.appendChild(ptrPill);
      }
      let ptrTracking = false, ptrStartY = 0, ptrStartX = 0, ptrDist = 0, ptrBusy = false, ptrLastRun = 0;
      const PTR_THRESHOLD = 74;
      const resetPtr = () => {
        ptrTracking = false;
        ptrDist = 0;
        if (ptrPill && !ptrBusy) {
          ptrPill.classList.remove("is-pulling", "is-ready");
          ptrPill.style.transform = "";
          ptrPill.style.opacity = "";
          ptrPill.setAttribute("aria-hidden", "true");
        }
      };
      document.addEventListener("touchstart", (ev) => {
        if (ptrBusy || window.innerWidth > 900 || !ev.touches || ev.touches.length !== 1) return;
        if ((window.scrollY || document.documentElement.scrollTop || 0) > 4) return;
        if (document.querySelector(".modal-backdrop.open")) return;
        const tgt = ev.target;
        if (tgt && tgt.closest && tgt.closest("input, select, textarea, .hero-carousel, .quick-icons-grid, .news-grid")) return;
        ptrTracking = true;
        ptrStartY = ev.touches[0].clientY;
        ptrStartX = ev.touches[0].clientX;
        ptrDist = 0;
      }, { passive: true });
      document.addEventListener("touchmove", (ev) => {
        if (!ptrTracking || ptrBusy || !ev.touches || ev.touches.length !== 1) return;
        if ((window.scrollY || document.documentElement.scrollTop || 0) > 4) { resetPtr(); return; }
        const dy = ev.touches[0].clientY - ptrStartY;
        const dx = Math.abs(ev.touches[0].clientX - ptrStartX);
        if (dy <= 10 || dx > dy * 0.85) {
          if (ptrDist > 0) resetPtr();
          return;
        }
        ptrDist = Math.min(115, dy * 0.58);
        if (ptrPill) {
          const ui = PTR_UI_9[currentLang] || PTR_UI_9.nb;
          const isReady = ptrDist >= PTR_THRESHOLD;
          ptrPill.textContent = isReady ? ui.release : ui.pull;
          ptrPill.classList.add("is-pulling");
          ptrPill.classList.toggle("is-ready", isReady);
          ptrPill.setAttribute("aria-hidden", "false");
          ptrPill.style.opacity = String(Math.min(1, ptrDist / 46));
          ptrPill.style.transform = `translate3d(-50%, ${Math.round(-32 + ptrDist * 0.55)}px, 0)`;
        }
      }, { passive: true });
      const endPtr = () => {
        if (!ptrTracking) return;
        const pulled = ptrDist;
        ptrTracking = false;
        ptrDist = 0;
        const nowTs = Date.now();
        if (pulled >= PTR_THRESHOLD && !ptrBusy && (nowTs - ptrLastRun) >= 4000) {
          ptrBusy = true;
          ptrLastRun = nowTs;
          const ui = PTR_UI_9[currentLang] || PTR_UI_9.nb;
          if (ptrPill) {
            ptrPill.classList.remove("is-pulling", "is-ready");
            ptrPill.classList.add("is-refreshing");
            ptrPill.textContent = ui.busy;
            ptrPill.setAttribute("aria-hidden", "false");
          }
          try { renderClockAndPrayers(true); } catch {}
          try { renderPrayerCelestialHeader(true); } catch {}
          Promise.allSettled([
            Promise.resolve(fetchLiveWeather()),
            Promise.resolve(fetchExchangeRates())
          ]).finally(() => {
            try { refreshAllViews(); } catch {}
            if (ptrPill) ptrPill.textContent = ui.done;
            setTimeout(() => {
              ptrBusy = false;
              if (ptrPill) {
                ptrPill.classList.remove("is-refreshing", "is-ready", "is-pulling");
                ptrPill.style.transform = "";
                ptrPill.style.opacity = "";
                ptrPill.setAttribute("aria-hidden", "true");
              }
            }, 900);
          });
        } else {
          resetPtr();
        }
      };
      document.addEventListener("touchend", endPtr, { passive: true });
      document.addEventListener("touchcancel", endPtr, { passive: true });
    }

    // Tap-to-Pause / Resume on News Ticker for touch devices
    const tkBar = document.getElementById("section-ticker-bar");
    if (tkBar && tkBar.dataset.tapPauseBound !== "1") {
      tkBar.dataset.tapPauseBound = "1";
      tkBar.addEventListener("click", (ev) => {
        if (ev.target && ev.target.closest("a, button")) return;
        tkBar.classList.toggle("is-ticker-paused");
      });
    }

    // Touch Swipe support on Hero Carousel (RTL-aware)
    const heroEl = document.getElementById("hero-carousel");
    if (heroEl && heroEl.dataset.swipeBound !== "1") {
      heroEl.dataset.swipeBound = "1";
      let swX = 0, swY = 0;
      heroEl.addEventListener("touchstart", (ev) => {
        if (ev.touches && ev.touches.length === 1) {
          swX = ev.touches[0].clientX;
          swY = ev.touches[0].clientY;
        }
      }, { passive: true });
      heroEl.addEventListener("touchend", (ev) => {
        if (!ev.changedTouches || !ev.changedTouches.length) return;
        const dx = ev.changedTouches[0].clientX - swX;
        const dy = ev.changedTouches[0].clientY - swY;
        if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          const isRtl = document.documentElement.dir === "rtl";
          const goNext = isRtl ? (dx > 0) : (dx < 0);
          goToHeroSlide(heroSlideIdx + (goNext ? 1 : -1));
        }
      }, { passive: true });
    }

    // Page Visibility API: pause background timers while tab is hidden, resume smoothly on return
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
      } else {
        startHeroTimer(heroSlideCount);
        renderClockAndPrayers(false);
        if (!liveFx.updatedAt || (Date.now() - liveFx.updatedAt) >= 60 * 60 * 1000) {
          fetchExchangeRates();
        }
        if (!liveWeather.updatedAt || (Date.now() - liveWeather.updatedAt) >= 30 * 60 * 1000) {
          fetchLiveWeather();
        }
      }
    });
    try {
      const sp = new URLSearchParams(window.location.search);
      const openType = (sp.get("open") || "").toLowerCase();
      const itemId = sp.get("id") || sp.get("article") || "";
      const monthParam = sp.get("month") || "";
      if (openType === "news" || (!openType && sp.get("article"))) {
        if (itemId) setTimeout(() => openArticleDetail(itemId), 200);
        else setTimeout(() => openModal("modal-news-archive"), 200);
      } else if (openType === "greeting") {
        setTimeout(() => openModal("modal-greetings"), 200);
      } else if (openType === "holidays") {
        setTimeout(() => openModal("modal-holidays"), 200);
      } else if (openType === "mosque") {
        const mqParam = (sp.get("tab") || "").toLowerCase();
        if (mqParam === "current" || mqParam === "vision" || mqParam === "plan") mosqueActiveTab = mqParam;
        setTimeout(() => openModal("modal-mosque"), 200);
      } else if (openType === "archive" || openType === "about") {
        const abParam = (sp.get("tab") || "").toLowerCase();
        aboutActiveTab = (openType === "archive" || abParam === "archive") ? "archive" : "about";
        setTimeout(() => openModal("modal-about"), 200);
      } else if (openType === "fuel") {
        setTimeout(() => openModal("modal-fuel"), 200);
      } else if (openType === "encyclopedia") {
        const modeParam = (sp.get("mode") || "").toLowerCase();
        const guideParam = (sp.get("guide") || "").toLowerCase();
        const entryParam = (sp.get("entry") || sp.get("id") || "").trim();
        if (guideParam === "islam" || guideParam === "wudu" || guideParam === "prayer") encState.activeGuide = guideParam;
        else if (modeParam === "north" || modeParam === "north_norway") encState.activeCat = "north_norway";
        else if (modeParam === "foundations") encState.activeCat = "foundations";
        else if (modeParam === "islam_pillars") encState.activeCat = "islam_pillars";
        else if (modeParam === "iman_pillars") encState.activeCat = "iman_pillars";
        else if (modeParam === "worship") encState.activeCat = "worship";
        else if (modeParam === "family_ethics") encState.activeCat = "family_ethics";
        else if (modeParam === "dialogue" || modeParam === "dialogue_apologetics") encState.activeCat = "dialogue_apologetics";
        else if (modeParam === "science" || modeParam === "scientific_miracles") encState.activeCat = "scientific_miracles";
        else if (modeParam === "lang" || modeParam === "linguistic" || modeParam === "linguistic_miracles") encState.activeCat = "linguistic_miracles";
        if (modeParam && !guideParam) encState.activeGuide = "";
        if (entryParam) encState.openEntryId = entryParam;
        else if (modeParam || guideParam) encState.openEntryId = "";
        saveEncSessionState();
        setTimeout(() => {
          openModal("modal-encyclopedia");
          if (entryParam) {
            setTimeout(() => {
              const targetCard = document.getElementById("enc-card-" + entryParam);
              if (targetCard) targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 650);
          }
        }, 200);
      } else if (openType === "donate") {
        const tParam = (sp.get("tab") || "").toLowerCase();
        if (tParam === "recurring" || tParam === "onetime") mdState.donateActiveTab = tParam;
        setTimeout(() => openModal("modal-donate"), 200);
      } else if (openType === "deals") {
        const tParam = (sp.get("tab") || "").toLowerCase();
        if (tParam === "weekly" || tParam === "local") dealsActiveTab = tParam;
        highlightedDealId = itemId || "";
        setTimeout(() => openModal("modal-deals"), 200);
      } else if (openType === "monthly-plan") {
        setTimeout(() => {
          const pk = document.getElementById("monthly-plan-picker");
          if (pk && /^\d{4}-\d{2}$/.test(monthParam)) pk.value = monthParam;
          openModal("modal-monthly-plan");
        }, 200);
      } else if (openType === "ramadan") {
        setTimeout(() => openModal("modal-ramadan-plan"), 200);
      } else if (openType === "cards" || openType === "greeting-studio" || openType === "ramadan-card" || openType === "eid-card" || openType === "17mai-card" || openType === "newyear-card") {
        const occParam = (sp.get("occasion") || "").toLowerCase();
        if (occParam === "eid" || openType === "eid-card") _pendingStudioOccasion = "eid";
        else if (occParam === "national_17mai" || occParam === "17mai" || openType === "17mai-card") _pendingStudioOccasion = "national_17mai";
        else if (occParam === "school_start" || occParam === "school" || openType === "school-card") _pendingStudioOccasion = "school_start";
        else if (occParam === "ramadan" || openType === "ramadan-card") _pendingStudioOccasion = "ramadan";
        setTimeout(() => openModal("modal-greeting-studio"), 200);
            } else if (openType === "mosque-tv" || openType === "kiosk" || openType === "tv") {
        setTimeout(() => openModal("modal-mosque-tv"), 220);
      } else if (openType === "prayers") {
        setTimeout(() => {
          const pc = document.querySelector(".prayer-card");
          if (pc) pc.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 200);
      }
    } catch {}
    bindAdhanControls();
    document.getElementById("btn-open-civic-card")?.addEventListener("click", () => {
      if (_activeCivicOccKey && typeof window.NKS_OPEN_GREETING_STUDIO === "function") {
        window.NKS_OPEN_GREETING_STUDIO(_activeCivicOccKey);
      }
    });
    renderPrayerCelestialHeader(true);
    setInterval(() => { if (!document.hidden) renderClockAndPrayers(false); }, 1000);
    setInterval(() => { if (!document.hidden) renderPrayerCelestialHeader(false); }, 60000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        renderClockAndPrayers(true);
        renderPrayerCelestialHeader(true);
      }
    });
  }

  window.__NKS_APP_BRIDGE = {
    S, U,
    getLang: () => currentLang,
    DEAL_IMAGE_MAP, getFuelUi, getFuelStationsList, formatKrPrice, formatFuelAge,
    getDealsUi, getDealsExtraUi, getHarstadIsoWeekInfo, getVisibleWeeklyDealStores,
    getActiveDeals, loadDealFavs, saveDealFavs, getCombinedDealsAlertFingerprint,
    renderDealsAlertPill, renderFuelPill, calIconImgHtml,
    getHolidaysUi, getSmartHolidayYears, getAllHolidaysForYear, getHolidaysOnIso, getNextUpcomingHoliday,
    diffIsoDays, formatHolidayDisplayName, formatHolidayShortDate, formatHolidayWeekday,
    getFuelTab: () => fuelActiveTab,
    setFuelTab: (v) => { fuelActiveTab = v || "diesel"; },
    getDealsTab: () => dealsActiveTab,
    setDealsTab: (v) => { dealsActiveTab = v || "weekly"; },
    getDealsSearch: () => dealsSearchQuery,
    setDealsSearch: (v) => { dealsSearchQuery = String(v || ""); },
    getDealsFavOnly: () => dealsFavOnly,
    setDealsFavOnly: (v) => { dealsFavOnly = Boolean(v); },
    getDealsCat: () => dealsActiveCat,
    setDealsCat: (v) => { dealsActiveCat = v || "all"; },
    getHighlightedDealId: () => highlightedDealId,
    setHighlightedDealId: (v) => { highlightedDealId = String(v || ""); },
    getHolidaysYear: () => holidaysModalYear,
    setHolidaysYear: (v) => { holidaysModalYear = v || "auto"; },
    getHolidaysFilter: () => holidaysFilter,
    getHolidaysUpcoming: () => holidaysUpcomingOnly,

    getMosqueTvSnapshot,
    encState,
    DOC_PDF_BTN_9, ENCYCLOPEDIA_NAV_FALLBACK, ENC_BOOKLET_9, ENC_CARD_TOOLS_9,
    ENC_LOAD_ERR_9, ENC_MOD_FALLBACK_9, ENC_PAGINATION_UI, IG_HUB_FALLBACK,
    buildEncyclopediaSkeletonHtml, buildInteractiveGuidesHubHtml,
    copyTextResilient, ensureEncyclopediaForCat, ensureEncyclopediaLoaded, ensureInteractiveGuidesLoaded,
    isEncModuleReady, getRequiredEncModulesForCat,
    formatEncEssayHtml, openQuranAtPage, printOrMobilePdf, saveEncSessionState,
    scheduleEncBackgroundPrefetch, stripEncMarkdown, trackVisitorEncTopic, trackVisitorSection,
    updateCommunityToolLabels, wrapCanvasLines, confirmLargeMobileExport,
    QURAN_SURAHS, QURAN_PLUS_I18N, MOBILE_UI_9, COMMUNITY_TOOLS_NAV,
    quranState,
    isRtlLangCode, safeHref, safeHtml, safeMediaUrl,
    stopAdhanAudio, stripLeadingEmoji, isWideQuranSpread,
    buildPrintLayoutHtml, getSiteOriginUrl, getTodayHarstadISO, formatLocalizedDate, formatHijriDate,
    openWhatsAppShare, resolveMosquePageHtml, respImgAttrs,
    closeModal, openModal, cmsText, getSiteCms, getWaIcsUi,
    mergeUiWithCms, nksIcoImg, waIconImgHtml, formatNokNum,
    getMosqueTab: () => mosqueActiveTab,
    setMosqueTab: (v) => { mosqueActiveTab = v || "current"; },
    getHarstadTab: () => harstadGuideTab,
    setHarstadTab: (v) => { harstadGuideTab = v || "services"; },
    getHarstadFilter: () => harstadLeisureFilter,
    setHarstadFilter: (v) => { harstadLeisureFilter = v || "all"; },
    openEncNorthNorway: () => { encState.activeCat = "north_norway"; openModal("modal-encyclopedia"); },
    getZakatTab: () => zakatActiveTab,
    applyZakatToDonate: (amt, kind) => {
      mdState.zakatDonatePrefill = amt > 0 ? { amountNok: amt, kind: kind || "mal" } : null;
      if (amt >= 20) mdState.recurringAmount = amt;
      mdState.donateActiveTab = "onetime";
    },
    mdState, maskFnrDisplay, getBrandLogoUrl, wrapJpegPagesAsA4PdfBlob, canvasToJpegPageObj, loadImgForPdfCanvas, triggerScopedDesktopPrint, trackVisitorSubSection, formatWeekdayName, isMobileOrTabletDevice, HIJRI_MOON_NOTE,
    openHarstadGuide: (tabKey) => {
      if (tabKey) harstadGuideTab = String(tabKey);
      closeModal(document.getElementById("modal-membership"));
      openModal("modal-harstad-guide");
    },
    openQuranSchool: () => {
      closeModal(document.getElementById("modal-membership"));
      openModal("modal-quran-school");
    },
    openZakatFitr: () => {
      zakatActiveTab = "fitr";
      closeModal(document.getElementById("modal-ramadan-plan"));
      openModal("modal-zakat");
    },
    openDonateFromRamadan: () => {
      mdState.donateActiveTab = "onetime";
      closeModal(document.getElementById("modal-ramadan-plan"));
      openModal("modal-donate");
    },
    openPhotoLightbox: (items, idx) => {
      if (!Array.isArray(items) || !items.length) return;
      ensureExtrasModule().then((ok) => {
        if (ok && window.__NKS_MOD_EXTRAS) window.__NKS_MOD_EXTRAS.openPhotoLightbox(items, idx || 0);
      });
    },
    getContactTab: () => contactActiveTab,
    setContactTab: (v) => { contactActiveTab = v || "message"; trackVisitorSubSection("ct_" + contactActiveTab); },
    getContactPreselect: () => contactPreselectSubIdx,
    setContactPreselect: (v) => { contactPreselectSubIdx = v; },
    DOC_PDF_UI_9, NO_FLAG_SVG_GLOBAL, waitForPrintRootImages, formatHijriMonthRange,
    getIslamicHolidaysOnIso, getMonthlyTableUi, wrapJpegBytesAsA4PdfBlob,
    getBoardFilter: () => boardFilter,
    setBoardFilter: (v) => { boardFilter = v || "all"; },
    getBylawsCat: () => bylawsCat,
    setBylawsCat: (v) => { bylawsCat = v || "all"; },
    getLiveFx: () => liveFx,
    getGalleryMode: () => galleryMode,
    getGalleryCat: () => galleryCat,
    getSortedNews, buildNewsCardHtml, safeImg, getVerbatimKnightName,
    getQuranUi, HOLIDAYS_UI: HOLIDAY_BAR_UI_9, ANNUAL_ARCHIVE_FOOTER_9,
    openQuranSchoolContact: () => {
      contactActiveTab = "message";
      contactPreselectSubIdx = 1;
      closeModal(document.getElementById("modal-quran-school"));
      openModal("modal-contact");
    },
    getBylawsShowOrig: () => bylawsShowOriginal,
    setBylawsShowOrig: (v) => { bylawsShowOriginal = Boolean(v); },
    getAboutTab: () => aboutActiveTab,
    setAboutTab: (v) => { aboutActiveTab = v || "about"; },
    getArchiveYear: () => archiveYearFilter,
    setArchiveYear: (v) => { archiveYearFilter = v || "all"; },
    getArchiveCat: () => archiveCatFilter,
    setArchiveCat: (v) => { archiveCatFilter = v || "all"; }
  };

  window.NKS_STOP_ADHAN = stopAdhanAudio;
  window.NKS_STOP_QURAN_AUDIO = () => { const a = document.getElementById("qr-surah-audio"); if (a) { try { a.pause(); } catch {} } };
  window.NKS_ENSURE_ENCYCLOPEDIA = ensureEncyclopediaLoaded;
  window.NKS_ENSURE_INTERACTIVE_GUIDES = ensureInteractiveGuidesLoaded;
  window.NKS_PREVIEW_MODAL = function (modalId, opts) {
    const mid = String(modalId || "").trim();
    if (!mid) return;
    if (mid === "modal-encyclopedia") {
      if (opts && opts.guide) {
        encState.activeGuide = String(opts.guide);
      } else {
        encState.activeGuide = "";
      }
      if (opts && opts.entryId) {
        const eid = String(opts.entryId).trim();
        encState.activeCat = (opts.cat && typeof opts.cat === "string") ? opts.cat : "all";
        encState.searchQuery = "";
        encState.favOnly = false;
        encState.openEntryId = eid;
        encState.visibleLimit = 200;
        encState.scrollTop = 0;
        encState.shouldRestoreScroll = false;
        saveEncSessionState();
        openModal(mid);
        const el = document.getElementById(mid);
        if (el) el.classList.add("is-cms-preview");
        ensureEncUiModule().then((ok) => {
          if (ok && window.__NKS_MOD_ENC && typeof window.__NKS_MOD_ENC.previewEntryById === "function") {
            window.__NKS_MOD_ENC.previewEntryById(eid);
          }
        });
        return;
      }
    }
    openModal(mid);
    const el = document.getElementById(mid);
    if (el && mid !== "modal-admin-panel") {
      el.classList.add("is-cms-preview");
    }
  };
    window.NKS_OPEN_GREETING_STUDIO = (occ) => {
      _pendingStudioOccasion = occ || "";
      window.__NKS_PENDING_STUDIO_OCC = occ || "";
      openModal("modal-greeting-studio");
      const gsEl = document.getElementById("modal-greeting-studio");
      if (gsEl && (document.getElementById("modal-admin-panel")?.classList.contains("open") || document.getElementById("modal-ramadan-plan")?.classList.contains("open"))) {
        gsEl.classList.add("is-cms-preview");
      }
    };
    window.NKS_SET_TEMP_THEME_PREVIEW = (rtOverride) => {
      const isPrev = Boolean(rtOverride && typeof rtOverride === "object");
      window.__NKS_TEMP_THEME_PREVIEW = isPrev ? { ...rtOverride } : null;
      if (isPrev) document.documentElement.setAttribute("data-nks-theme-preview", "1");
      else document.documentElement.removeAttribute("data-nks-theme-preview");
      applyRamadanSiteTheme();
      updateRamadanButtonLabels();
      renderClockAndPrayers(true);
      const rmMod = document.getElementById("modal-ramadan-plan");
      if (rmMod && rmMod.classList.contains("open")) {
        ensureRamadanModule().then((ok) => { if (ok && typeof window.__NKS_MOD_RAMADAN.renderModal === "function") window.__NKS_MOD_RAMADAN.renderModal(); });
      }
    };
    window.NKS_OPEN_RAMADAN_PLAN_PREVIEW = () => {
      openModal("modal-ramadan-plan");
      ensureRamadanModule().then((ok) => { if (ok && typeof window.__NKS_MOD_RAMADAN.renderModal === "function") window.__NKS_MOD_RAMADAN.renderModal(); });
    };
    window.NKS_CLOSE_RAMADAN_PLAN_PREVIEW = () => {
      closeModal(document.getElementById("modal-ramadan-plan"));
    };
    window.NKS_RUN_RAMADAN_DIAG = () => ensureRamadanModule().then((ok) => (ok && typeof window.__NKS_MOD_RAMADAN.runDiagnostics === "function") ? window.__NKS_MOD_RAMADAN.runDiagnostics() : null);
    window.NKS_SHARE_RAMADAN_CARD = (lblId) => ensureRamadanModule().then((ok) => { if (ok && typeof window.__NKS_MOD_RAMADAN.shareGreetingCard === "function") return window.__NKS_MOD_RAMADAN.shareGreetingCard(lblId); });
    window.NKS_DOWNLOAD_RAMADAN_ICS = () => ensureRamadanModule().then((ok) => { if (ok && typeof window.__NKS_MOD_RAMADAN.downloadIcs === "function") window.__NKS_MOD_RAMADAN.downloadIcs(); });
    window.NKS_DOWNLOAD_RAMADAN_PDF = (lblId) => ensureRamadanModule().then((ok) => { if (ok) return window.__NKS_MOD_RAMADAN.downloadPdf(lblId); });
  
  // v12.84 Phase 2: 9-Language Offline / Reconnect Status Guard (Weak-Network Resilience)
  const NKS_NET_UI_9 = {
    nb: { off: "📡 Ingen internettforbindelse — viser lagret innhold lokalt.", on: "✅ Tilkoblingen er tilbake! Oppdaterer data..." },
    en: { off: "📡 Offline mode — showing cached local content.", on: "✅ Back online! Refreshing live data..." },
    ar: { off: "📡 لا يوجد اتصال بالإنترنت — يتم عرض النسخة المحفوظة محلياً.", on: "✅ عاد الاتصال بالإنترنت! جارٍ تحديث البيانات..." },
    so: { off: "📡 Internet la'aan — waxaa la muujinayaa xogta kaydsan.", on: "✅ Internetkii wuu soo noqday! Xogta waa la cusboonaysiinayaa..." },
    tr: { off: "📡 Çevrimdışı mod — önbelleğe alınmış içerik gösteriliyor.", on: "✅ Bağlantı geri geldi! Veriler güncelleniyor..." },
    ku: { off: "📡 Bê înternet — naveroka tomarkirî tê nîşandan.", on: "✅ Girêdan vegeriya! Dane tên nûkirin..." },
    ur: { off: "📡 انٹرنیٹ دستیاب نہیں — محفوظ شدہ مواد دکھایا جا رہا ہے۔", on: "✅ انٹرنیٹ بحال ہو گیا! ڈیٹا اپ ڈیٹ ہو رہا ہے..." },
    fa: { off: "📡 اتصال اینترنت قطع است — محتوای ذخیره‌شده نمایش داده می‌شود.", on: "✅ اتصال برقرار شد! در حال بروزرسانی داده‌ها..." },
    ps: { off: "📡 انټرنېټ نشته — خوندي شوې محتوا ښودل کېږي.", on: "✅ انټرنېټ بېرته وصل شو! معلومات تازه کېږي..." }
  };
  if (typeof window !== "undefined" && !window.__NKS_NET_GUARD_BOUND) {
    window.__NKS_NET_GUARD_BOUND = true;
    window.addEventListener("offline", () => {
      const m = NKS_NET_UI_9[currentLang] || NKS_NET_UI_9.nb;
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(m.off, "warn", 5000);
    });
    window.addEventListener("online", () => {
      const m = NKS_NET_UI_9[currentLang] || NKS_NET_UI_9.nb;
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(m.on, "success", 3200);
      try { if (typeof fetchLiveWeather === "function") fetchLiveWeather(); } catch {}
    });
  }

  window.NKS_ENSURE_BYLAWS = ensureBylawsLoaded;
  window.NKS_ENSURE_CONTACT_JANAZAH = () => ensureAppModule("contact_janazah", "js/mod-contact-janazah.js?v=12.84", () => !!window.__NKS_MOD_CONTACT_JANAZAH);
  window.NKS_ENSURE_ZAKAT = () => ensureAppModule("zakat", "js/mod-zakat.js?v=12.84", () => !!window.__NKS_MOD_ZAKAT);
  window.NKS_ENSURE_MEM_DONATE = () => Promise.all([(typeof window.NKS_ENSURE_DEFAULTS_SEED === "function" ? window.NKS_ENSURE_DEFAULTS_SEED() : Promise.resolve(true)), ensureAppModule("mem_donate", "js/mod-membership-donate.js?v=12.84", () => !!window.__NKS_MOD_MEM_DONATE)]).then((r) => Boolean(r[1]));
    window.NKS_ENSURE_HARSTAD_GUIDE = () => ensureAppModule("harstad", "js/mod-harstad-guide.js?v=12.84", () => !!window.__NKS_MOD_HARSTAD);
  window.NKS_ENSURE_FUEL_DEALS = ensureFuelDealsModule;
  window.NKS_ENSURE_HOLIDAYS = ensureHolidaysModule;
  window.NKS_GET_CMS_CATALOG = function (lang) {
    const l = lang || currentLang;
    const hgCat = (window.__NKS_MOD_HARSTAD && typeof window.__NKS_MOD_HARSTAD.getCatalog === "function")
      ? window.__NKS_MOD_HARSTAD.getCatalog(l)
      : { harstadGuide: {}, egenberedskap: {}, leisureBuiltins: [] };
    return {
      dealsUi: getDealsUi(l),
      weeklyStores: (window.__NKS_MOD_FUEL_DEALS && window.__NKS_MOD_FUEL_DEALS.WEEKLY_DEAL_STORES) || WEEKLY_DEAL_STORES_META,
      harstadGuide: hgCat.harstadGuide,
      egenberedskap: hgCat.egenberedskap,
      leisureBuiltins: hgCat.leisureBuiltins,
      fuelUi: getFuelUi(l),
      holidaysUi: getHolidaysUi(l),
      greetingsUi: GREETINGS_UI[l] || GREETINGS_UI.nb
    };
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
