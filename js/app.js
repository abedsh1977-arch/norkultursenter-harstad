/* ==========================================================================
   NOR KULTURSENTER HARSTAD — MAIN FRONTEND ENGINE (v10)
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
  window.__NKS_VER_APP = "11.54";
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
  const NO_FLAG_SVG_GLOBAL = '<svg class="no-flag-svg" viewBox="0 0 22 16" width="16" height="12" aria-hidden="true" focusable="false"><rect width="22" height="16" rx="2" fill="#ba0c2f"/><rect x="6" width="4" height="16" fill="#fff"/><rect y="6" width="22" height="4" fill="#fff"/><rect x="7" width="2" height="16" fill="#00205b"/><rect y="7" width="22" height="2" fill="#00205b"/></svg>';
  const maskFnrDisplay = (fnr) => { const c = String(fnr || "").replace(/\D/g, ""); return c.length === 11 ? `${c.slice(0, 6)} •••••` : String(fnr || ""); };

  function stripLeadingEmoji(str) {
    return String(str || "").replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]+/u, "").trim();
  }

  function nksIcoImg(iconKey, cls) {
    return `<img src="images/icon-${iconKey}.png?v=11.54" class="${cls || "nks-ico-inline"}" alt="" width="20" height="20" loading="lazy" />`;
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

  function getDealsUi(lang) {
    const l = lang || currentLang;
    return mergeUiWithCms("deals", DEALS_UI[l] || DEALS_UI.nb, l);
  }
  function getFuelUi(lang) {
    const l = lang || currentLang;
    return mergeUiWithCms("fuel", FUEL_UI[l] || FUEL_UI.nb, l);
  }
  function getHolidaysUi(lang) {
    const l = lang || currentLang;
    return mergeUiWithCms("holidays", HOLIDAYS_UI[l] || HOLIDAYS_UI.nb, l);
  }
  function getGreetingsUi(lang) {
    const l = lang || currentLang;
    return mergeUiWithCms("greetings", GREETINGS_UI[l] || GREETINGS_UI.nb, l);
  }


  let currentLang = U.getLang();
  let homeNewsCat = "all";
  let archiveNewsCat = "all";
  let archiveQuery = "";
  let galleryMode = "photos";
  let galleryCat = "all";
  let bylawsCat = "all";
  let bylawsShowOriginal = false;
  let wisdomCurrentItem = null;
  let wisdomBag = [];
  let wisdomTimer = null;
  let wisdomPaused = false;
  let heroSlideIdx = 0;
  let heroTimer = null;
  let activeArticleId = null;

  // BankID session state for Membership Portal
  let bankIdSession = null;
  let membershipActionTab = "register";
  let familyChildrenDraft = [];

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
    if ((id === "modal-news-archive" || id === "modal-article") && vis.news === false) return false;
    if (id === "modal-greetings" && vis.greetings === false) return false;
    return true;
  }

  let _lastModalTriggerEl = null;
  function openModal(id) {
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
    if (id === "modal-encyclopedia") {
      window.__NKS_PERF = window.__NKS_PERF || {};
      window.__NKS_PERF._encT0 = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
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
    // Close mobile nav & dropdown
    const nav = document.getElementById("main-nav");
    const dd = document.getElementById("pages-dropdown");
    if (nav) nav.classList.remove("open");
    if (dd) dd.classList.remove("open");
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
      if (el.id === "modal-admin-panel" && window.NKS_ADMIN && typeof window.NKS_ADMIN.flushPendingUi === "function") {
        window.NKS_ADMIN.flushPendingUi();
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
    else if (id === "modal-greetings") renderGreetingsModal();
    else if (id === "modal-quran-reader") renderQuranReaderModal();
    else if (id === "modal-holidays") renderHolidaysModal();
    else if (id === "modal-harstad-guide") renderHarstadGuideModal();
    else if (id === "modal-janazah") renderJanazahModal();
    else if (id === "modal-zakat") renderZakatModal();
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
    quranTransLang = null;
    quranViewMode = null;
    localStorage.setItem("nks_lang", lang);

    const dict = window.NKS_I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir || "ltr";
    if (lang === "ur" && !document.getElementById("nks-urdu-nastaliq-font")) {
      const uf = document.createElement("link");
      uf.id = "nks-urdu-nastaliq-font";
      uf.rel = "stylesheet";
      uf.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap";
      document.head.appendChild(uf);
    }

    const sel = document.getElementById("lang-selector");
    if (sel && sel.value !== lang) sel.value = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        let val = String(cmsText("i18n", key, dict[key], lang));
        if (key === "footerOrgNr" || key === "footerEmail") {
          val = val
            .replace(/(\d{3}\s\d{3}\s\d{3})/g, "\u2066$1\u2069")
            .replace(/([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g, "\u2066$1\u2069");
        }
        el.textContent = val;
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
    updateMobileUiLabels();
    const bk9 = ENC_BOOKLET_9[lang] || ENC_BOOKLET_9.nb;
    const bkLbl = document.getElementById("lbl-booklet-enc");
    const bkBtn = document.getElementById("btn-booklet-encyclopedia");
    if (bkLbl) bkLbl.textContent = bk9.btn;
    if (bkBtn) { bkBtn.title = bk9.title; bkBtn.setAttribute("aria-label", bk9.title); }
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
    nb: { waBtn: "Del på WhatsApp", waShort: "WhatsApp", waPdf: "WhatsApp (PDF)", dlPdf: "Lagre PDF (A4)", dlPdfDone: "Månedsplanen (PDF) er klar og lagret.", waPdfBusy: "Lager PDF...", waPdfFallback: "PDF-filen ble lastet ned – legg den ved i WhatsApp-meldingen som åpnes.", icsBtn: "Legg til i kalender (.ics)", icsAll: "Legg alle i kalender (.ics)", icsShort: "Kalender" },
    en: { waBtn: "Share on WhatsApp", waShort: "WhatsApp", waPdf: "WhatsApp (PDF)", dlPdf: "Save PDF (A4)", dlPdfDone: "Monthly prayer schedule PDF is ready.", waPdfBusy: "Building PDF...", waPdfFallback: "PDF downloaded — attach it in the WhatsApp message that opens.", icsBtn: "Add to Calendar (.ics)", icsAll: "Add All to Calendar (.ics)", icsShort: "Calendar" },
    ar: { waBtn: "مشاركة على واتساب", waShort: "واتساب", waPdf: "مشاركة PDF على واتساب", dlPdf: "حفظ PDF (A4)", dlPdfDone: "تم تجهيز وحفظ جدول مواقيت الصلاة الشهري بصيغة PDF.", waPdfBusy: "جارٍ تجهيز PDF...", waPdfFallback: "تم تنزيل ملف PDF بنجاح — يمكنك إرفاقه مباشرة في محادثة واتساب التي ستُفتح الآن.", icsBtn: "أضف إلى التقويم (.ics)", icsAll: "أضف الكل للتقويم (.ics)", icsShort: "للتقويم" },
    ur: { waBtn: "واٹس ایپ پر شیئر کریں", waShort: "واٹس ایپ", waPdf: "واٹس ایپ (PDF)", dlPdf: "PDF محفوظ کریں", dlPdfDone: "ماہانہ نماز شیڈول PDF تیار ہے۔", waPdfBusy: "PDF بن رہا ہے...", waPdfFallback: "PDF فائل ڈاؤن لوڈ ہو گئی — اب کھلنے والے واٹس ایپ پیغام میں منسلک کریں۔", icsBtn: "کیلنڈر میں شامل کریں (.ics)", icsAll: "سب کیلنڈر میں شامل کریں (.ics)", icsShort: "کیلنڈر" },
    fa: { waBtn: "اشتراک در واتساپ", waShort: "واتساپ", waPdf: "واتساپ (PDF)", dlPdf: "ذخیره PDF (A4)", dlPdfDone: "جدول ماهانه اوقات نماز (PDF) آماده و ذخیره شد.", waPdfBusy: "در حال ساخت PDF...", waPdfFallback: "فایل PDF دانلود شد — اکنون آن را در پیام واتساپ ضمیمه کنید.", icsBtn: "افزودن به تقویم (.ics)", icsAll: "افزودن همه به تقویم (.ics)", icsShort: "تقویم" },
    ps: { waBtn: "په واټساپ کې شریکول", waShort: "واټساپ", waPdf: "واټساپ (PDF)", dlPdf: "PDF ثبتول (A4)", dlPdfDone: "د میاشتني لمانځه مهالوېش PDF چمتو شو.", waPdfBusy: "PDF جوړېږي...", waPdfFallback: "PDF فایل ډاونلوډ شو — اوس یې د واټساپ پیغام سره مل کړئ.", icsBtn: "کالینډر ته ورزیاتول (.ics)", icsAll: "ټول کالینډر ته ورزیاتول (.ics)", icsShort: "کالینډر" },
    so: { waBtn: "La wadaag WhatsApp", waShort: "WhatsApp", waPdf: "WhatsApp (PDF)", dlPdf: "Kaydi PDF (A4)", dlPdfDone: "Jadwalka bisha (PDF) waa diyaar.", waPdfBusy: "Diyaarinaya PDF...", waPdfFallback: "Faylka PDF waa la soo dejiyay — ku lifaaq fariinta WhatsApp-ka.", icsBtn: "Ku dar Kalandarka (.ics)", icsAll: "Ku dar dhammaan (.ics)", icsShort: "Kalandar" },
    tr: { waBtn: "WhatsApp'ta Paylaş", waShort: "WhatsApp", waPdf: "WhatsApp (PDF)", dlPdf: "PDF Kaydet (A4)", dlPdfDone: "Aylık namaz vakitleri PDF hazırlandı.", waPdfBusy: "PDF hazırlanıyor...", waPdfFallback: "PDF indirildi — açılan WhatsApp sohbetine ekleyebilirsiniz.", icsBtn: "Takvime Ekle (.ics)", icsAll: "Tümünü Takvime Ekle (.ics)", icsShort: "Takvim" },
    ku: { waBtn: "Li WhatsApp Parve bike", waShort: "WhatsApp", waPdf: "WhatsApp (PDF)", dlPdf: "PDF Tomar bike", dlPdfDone: "Plana mehane ya PDF amade ye.", waPdfBusy: "PDF tê amadekirin...", waPdfFallback: "Pelê PDF hat daxistin — di peyama WhatsAppê de pêve bike.", icsBtn: "Li Salnameyê Zêde bike (.ics)", icsAll: "Hemûyan Zêde bike (.ics)", icsShort: "Salname" }
  };

  const DEALS_UI = {
    nb: {
      iconLabel: "Tilbud i Harstad",
      alertLabel: "Nye ukens tilbud i Harstad",
      modalTitle: "Tilbud & kundeaviser i Harstad",
      tabWeekly: "📰 Ukens kundeaviser",
      tabLocal: "⭐ Lokale & utvalgte tilbud",
      weekPrefix: "Uke",
      weeklyIntro: "Direkte offisielle lenker til ukens ferske kundeaviser og tilbud i Harstad-butikker (oppdateres automatisk hver mandag hos butikkene).",
      localIntro: "Spesialtilbud og lokale rabatter lagt inn av styret (f.eks. Kamils AS og sesongtilbud).",
      empty: "Ingen ekstra lokale tilbud lagt inn akkurat nå – sjekk fanen «Ukens kundeaviser» for alle ukens tilbud i Harstad.",
      openWeeklyBtn: "Åpne ukens tilbud ↗",
      mapBtn: "📍 Google Maps ↗",
      linkBtn: "🔗 Åpne tilbud ↗",
      catAll: "Alle butikker",
      catGro: "Dagligvare",
      catHome: "Hjem & fritid",
      catTech: "Elektronikk",
      endsIn: (d) => d <= 0 ? "⏳ Siste dag i dag!" : (d === 1 ? "⏳ Slutter i morgen" : `⏳ Slutter om ${d} dager`)
    },
    en: {
      iconLabel: "Harstad Deals",
      alertLabel: "New weekly deals in Harstad",
      modalTitle: "Harstad Deals & Weekly Flyers",
      tabWeekly: "📰 This Week's Flyers",
      tabLocal: "⭐ Local & Featured Deals",
      weekPrefix: "Week",
      weeklyIntro: "Direct official links to this week's flyers and store deals in Harstad (refreshed every Monday by the stores).",
      localIntro: "Special and local Harstad offers added by the center board (e.g. Kamils AS and seasonal discounts).",
      empty: "No extra local deals added right now — check the «This Week's Flyers» tab for all active weekly offers in Harstad.",
      openWeeklyBtn: "Open Weekly Deals ↗",
      mapBtn: "📍 Google Maps ↗",
      linkBtn: "🔗 Open Deal ↗",
      catAll: "All Stores",
      catGro: "Groceries",
      catHome: "Home & Everyday",
      catTech: "Electronics",
      endsIn: (d) => d <= 0 ? "⏳ Last day today!" : (d === 1 ? "⏳ Ends tomorrow" : `⏳ Ends in ${d} days`)
    },
    ar: {
      iconLabel: "عروض هارستاد",
      alertLabel: "صدرت عروض الأسبوع الجديد في هارستاد",
      modalTitle: "عروض وتخفيضات متاجر هارستاد",
      tabWeekly: "📰 نشرات هذا الأسبوع في هارستاد",
      tabLocal: "⭐ عروض مختارة ومحلية",
      weekPrefix: "الأسبوع",
      weeklyIntro: "روابط رسمية ومباشرة لنشرات وعروض هذا الأسبوع في أشهر متاجر هارستاد ومنصات العروض النرويجية (تتجدد تلقائياً كل يوم إثنين).",
      localIntro: "عروض محلية وخاصة في هارستاد تُضيفها إدارة المركز (مثل Kamils AS وعروض المواسم ورمضان).",
      empty: "لا توجد عروض محلية مضافة يدوياً حالياً — يمكنك تصفح جميع نشرات هذا الأسبوع مباشرة من تبويب «نشرات هذا الأسبوع في هارستاد».",
      openWeeklyBtn: "فتح عروض الأسبوع ↗",
      mapBtn: "📍 الموقع على الخريطة ↗",
      linkBtn: "🔗 رابط العرض ↗",
      catAll: "جميع المتاجر",
      catGro: "سوبرماركت ومواد غذائية",
      catHome: "المنزل واللوازم",
      catTech: "إلكترونيات",
      endsIn: (d) => d <= 0 ? "⏳ اليوم الأخير للعرض!" : (d === 1 ? "⏳ ينتهي غداً" : (d === 2 ? "⏳ ينتهي خلال يومين" : (d <= 10 ? `⏳ ينتهي خلال ${d} أيام` : `⏳ ينتهي خلال ${d} يوماً`)))
    },
    ur: {
      iconLabel: "ہارسٹاڈ آفرز",
      alertLabel: "ہارسٹاڈ میں اس ہفتے کی نئی رعایتیں",
      modalTitle: "ہارسٹاڈ دکانوں کی ہفتہ وار آفرز",
      tabWeekly: "📰 اس ہفتے کے اشتہارات",
      tabLocal: "⭐ مقامی اور خصوصی آفرز",
      weekPrefix: "ہفتہ",
      weeklyIntro: "ہارسٹاڈ کی مشہور دکانوں کی ہفتہ وار رعایتوں کے براہِ راست سرکاری لنکس (ہر پیر کو نئی آفرز)۔",
      localIntro: "مرکز کی انتظامیہ کی جانب سے شامل کردہ مقامی اور موسمی آفرز۔",
      empty: "اس وقت کوئی اضافی مقامی آفر شامل نہیں — اس ہفتے کی تمام آفرز پہلے ٹیب میں دیکھیں۔",
      openWeeklyBtn: "اس ہفتے کی آفرز کھولیں ↗",
      mapBtn: "📍 گوگل میپس ↗",
      linkBtn: "🔗 آفر کھولیں ↗",
      catAll: "تمام دکانیں",
      catGro: "گروسری",
      catHome: "گھریلو سامان",
      catTech: "الیکٹرانکس",
      endsIn: (d) => d <= 0 ? "⏳ آج آخری دن!" : (d === 1 ? "⏳ کل ختم ہو رہی ہے" : `⏳ ${d} دن باقی`)
    },
    fa: {
      iconLabel: "تخفیف‌های هارستاد",
      alertLabel: "تخفیف‌های جدید این هفته در هارستاد",
      modalTitle: "تخفیف‌ها و مجله‌های هفتگی هارستاد",
      tabWeekly: "📰 مجله‌های این هفته",
      tabLocal: "⭐ تخفیف‌های محلی و ویژه",
      weekPrefix: "هفته",
      weeklyIntro: "لینک‌های رسمی و مستقیم مجله‌های تخفیف این هفته فروشگاه‌های هارستاد (هر دوشنبه تازه‌سازی می‌شود).",
      localIntro: "تخفیف‌های ویژه و محلی هارستاد که توسط هیئت مدیره مرکز افزوده می‌شود (مانند Kamils AS).",
      empty: "اکنون تخفیف محلی جداگانه‌ای ثبت نشده — همه تخفیف‌های این هفته را در تب نخست ببینید.",
      openWeeklyBtn: "باز کردن تخفیف هفته ↗",
      mapBtn: "📍 گوگل مپس ↗",
      linkBtn: "🔗 باز کردن لینک ↗",
      catAll: "همه فروشگاه‌ها",
      catGro: "مواد غذایی",
      catHome: "لوازم منزل",
      catTech: "الکترونیک",
      endsIn: (d) => d <= 0 ? "⏳ امروز روز آخر است!" : (d === 1 ? "⏳ فردا پایان می‌یابد" : `⏳ ${d} روز باقی مانده`)
    },
    ps: {
      iconLabel: "د هارسټاد تخفیفونه",
      alertLabel: "په هارسټاد کې د دې اونۍ نوي تخفیفونه",
      modalTitle: "د هارسټاد پلورنځیو تخفیفونه او اوونیزې خبرتیاوې",
      tabWeekly: "📰 د دې اونۍ مجلې",
      tabLocal: "⭐ سیمه‌ییز او ځانګړي تخفیفونه",
      weekPrefix: "اونۍ",
      weeklyIntro: "د هارسټاد د مشهورو پلورنځیو د دې اونۍ تخفیفونو رسمي مستقیم لینکونه (هره دوشنبه تازه کېږي).",
      localIntro: "ځانګړي او سیمه‌ییز تخفیفونه چې د مرکز ادارې لخوا ورزیات شوي دي (لکه Kamils AS).",
      empty: "اوس مهال اضافي سیمه‌ییز تخفیف نشته — د دې اونۍ ټول تخفیفونه په لومړۍ برخه کې وګورئ.",
      openWeeklyBtn: "د اونۍ تخفیف پرانیزئ ↗",
      mapBtn: "📍 ګوګل نقشه ↗",
      linkBtn: "🔗 تخفیف پرانیزئ ↗",
      catAll: "ټول پلورنځي",
      catGro: "خوراکي توکي",
      catHome: "د کور سامان",
      catTech: "برېښنایي توکي",
      endsIn: (d) => d <= 0 ? "⏳ نن وروستۍ ورځ ده!" : (d === 1 ? "⏳ سبا پای ته رسېږي" : `⏳ ${d} ورځې پاتې دي`)
    },
    so: {
      iconLabel: "Qiimo-dhimis",
      alertLabel: "Qiimo-dhimiska toddobaadkan ee Harstad",
      modalTitle: "Qiimo-dhimista Dukaamada Harstad",
      tabWeekly: "📰 Wargeysyada Toddobaadkan",
      tabLocal: "⭐ Qiimo-dhimis Gaar ah",
      weekPrefix: "Usbuuca",
      weeklyIntro: "Xiriiriyayaal rasmi ah oo toos u furaya qiimo-dhimiska toddobaadkan ee dukaamada Harstad (Isniin kasta).",
      localIntro: "Qiimo-dhimis maxalli ah oo uu soo geliyay guddiga xarunta.",
      empty: "Hadda ma jiraan qiimo-dhimis maxalli ah — ka eeg qaybta «Wargeysyada Toddobaadkan».",
      openWeeklyBtn: "Fur qiimo-dhimiska ↗",
      mapBtn: "📍 Google Maps ↗",
      linkBtn: "🔗 Fur ↗",
      catAll: "Dhammaan dukaamada",
      catGro: "Raashinka",
      catHome: "Guriga",
      catTech: "Elektroonigga",
      endsIn: (d) => d <= 0 ? "⏳ Maalinta ugu dambaysa!" : (d === 1 ? "⏳ Berri ayay dhammaanaysaa" : `⏳ ${d} maalmood ayaa haray`)
    },
    tr: {
      iconLabel: "Harstad Fırsatları",
      alertLabel: "Harstad'da bu haftanın yeni indirimleri",
      modalTitle: "Harstad Haftalık İndirim & Fırsatlar",
      tabWeekly: "📰 Bu Haftanın Katalogları",
      tabLocal: "⭐ Yerel & Özel Fırsatlar",
      weekPrefix: "Hafta",
      weeklyIntro: "Harstad'daki mağazaların her Pazartesi yenilenen haftalık indirim kataloglarına doğrudan resmî bağlantılar.",
      localIntro: "Merkez yönetimi tarafından eklenen yerel ve dönemsel özel indirimler.",
      empty: "Şu anda eklenmiş yerel fırsat yok — tüm haftalık kataloglar için ilk sekmeye bakın.",
      openWeeklyBtn: "Haftalık Fırsatları Aç ↗",
      mapBtn: "📍 Google Maps ↗",
      linkBtn: "🔗 Fırsatı Aç ↗",
      catAll: "Tüm Mağazalar",
      catGro: "Market",
      catHome: "Ev & Yaşam",
      catTech: "Elektronik",
      endsIn: (d) => d <= 0 ? "⏳ Bugün son gün!" : (d === 1 ? "⏳ Yarın sona eriyor" : `⏳ ${d} gün kaldı`)
    },
    ku: {
      iconLabel: "Daxistinên Harstad",
      alertLabel: "Daxistinên vê hefteyê li Harstad",
      modalTitle: "Daxistinên Heftane yên Harstad",
      tabWeekly: "📰 Katalogên Vê Hefteyê",
      tabLocal: "⭐ Daxistinên Herêmî",
      weekPrefix: "Hefte",
      weeklyIntro: "Girêdanên fermî yên katalogên daxistinan ên vê hefteyê li firoşgehên Harstadê (her Duşemê nû dibin).",
      localIntro: "Daxistinên taybet ên ku ji aliyê rêveberiya navendê ve hatine zêdekirin.",
      empty: "Niha daxistineke herêmî ya zêde tune ye — katalogên heftane di beşa yekem de bibîne.",
      openWeeklyBtn: "Daxistinan Veke ↗",
      mapBtn: "📍 Google Maps ↗",
      linkBtn: "🔗 Pêşniyarê Veke ↗",
      catAll: "Hemû Firoşgeh",
      catGro: "Market",
      catHome: "Mal û Jiyan",
      catTech: "Elektronîk",
      endsIn: (d) => d <= 0 ? "⏳ Îro roja dawî ye!" : (d === 1 ? "⏳ Sibê diqede" : `⏳ ${d} roj man`)
    }
  };

  const WEEKLY_DEAL_STORES = [
    {
      id: "wk_etilbudsavis", name: "eTilbudsavis — Harstad", cat: "all", icon: "📲",
      url: "https://etilbudsavis.no/",
      desc: {
        nb: "Samler ukens kundeaviser fra alle store kjeder i Harstad og Norge på ett sted.",
        en: "All weekly store flyers across Harstad and Norway gathered in one place.",
        ar: "تطبيق ومنصة شاملة تجمع نشرات العروض الأسبوعية لجميع متاجر هارستاد والنرويج في مكان واحد.",
        ur: "ہارسٹاڈ اور ناروے کی تمام بڑی دکانوں کے ہفتہ وار اشتہارات ایک جگہ۔",
        fa: "مجله‌های تخفیف هفتگی همه فروشگاه‌های هارستاد و ناروی در یک جا.",
        ps: "د هارسټاد او ناروې د ټولو لویو پلورنځیو اوونیز تخفیفونه په یو ځای کې.",
        so: "Hal meel ka hel dhammaan wargeysyada qiimo-dhimiska Harstad iyo Norway.",
        tr: "Harstad ve Norveç'teki tüm büyük mağazaların haftalık broşürleri tek yerde.",
        ku: "Hemû katalogên heftane yên firoşgehên Harstad û Norwêcê li yek cihî."
      }
    },
    {
      id: "wk_mattilbud", name: "Mattilbud — Dagligvare", cat: "all", icon: "🛒",
      url: "https://mattilbud.no/",
      desc: {
        nb: "Sammenlign ukens mattilbud på tvers av REMA 1000, KIWI, Extra, Coop og Joker.",
        en: "Compare this week's grocery deals across REMA 1000, KIWI, Extra, Coop, and Joker.",
        ar: "مقارنة سريعة لأفضل عروض المواد الغذائية هذا الأسبوع بين REMA 1000 وKIWI وExtra وCoop وJoker.",
        ur: "REMA 1000، KIWI، Extra اور Coop کی ہفتہ وار گروسری قیمتوں کا موازنہ کریں۔",
        fa: "مقایسه سریع تخفیف‌های مواد غذایی این هفته بین REMA 1000، KIWI، Extra و Coop.",
        ps: "د REMA 1000، KIWI، Extra او Coop د دې اونۍ خوراکي بیو چټک پرتله.",
        so: "Isbarbardhig qiimo-dhimiska raashinka ee REMA 1000, KIWI, Extra iyo Coop.",
        tr: "REMA 1000, KIWI, Extra, Coop ve Joker haftalık gıda indirimlerini karşılaştırın.",
        ku: "Daxistinên xwarinê yên REMA 1000, KIWI, Extra û Coop bi hev re berawird bike."
      }
    },
    {
      id: "wk_rema", name: "REMA 1000", cat: "gro", icon: "🔵",
      url: "https://www.rema.no/kampanjer/",
      desc: {
        nb: "Ukens kundeavis og lave priser hos REMA 1000 i Harstad (bl.a. sentrum, Kanebogen og Seljestad).",
        en: "This week's circular and everyday offers at REMA 1000 branches in Harstad.",
        ar: "نشرة عروض هذا الأسبوع في فروع REMA 1000 بمدينة هارستاد (المركز وكانبوغن وغيرها).",
        ur: "ہارسٹاڈ میں REMA 1000 کی اس ہفتے کی رعایتیں۔",
        fa: "تخفیف‌های این هفته فروشگاه‌های REMA 1000 در هارستاد.",
        ps: "په هارسټاد کې د REMA 1000 د دې اونۍ تخفیفونه.",
        so: "Qiimo-dhimiska toddobaadkan ee REMA 1000 Harstad.",
        tr: "Harstad REMA 1000 şubelerinin bu haftaki indirim kataloğu.",
        ku: "Kataloga daxistinan a vê hefteyê ya REMA 1000 li Harstad."
      }
    },
    {
      id: "wk_kiwi", name: "KIWI", cat: "gro", icon: "🟢",
      url: "https://kiwi.no/kundeavis",
      desc: {
        nb: "Ukens tilbud, frukt & grønt og Trumf-fordeler hos KIWI i Harstad.",
        en: "Weekly deals, fresh produce, and Trumf savings at KIWI in Harstad.",
        ar: "عروض الأسبوع والخضار والفواكه الطازجة ومزايا Trumf في متاجر KIWI بهارستاد.",
        ur: "ہارسٹاڈ میں KIWI کے ہفتہ وار پھل، سبزیاں اور آفرز۔",
        fa: "تخفیف‌های هفته و میوه و سبزیجات تازه در KIWI هارستاد.",
        ps: "په هارسټاد کې د KIWI اوونیز تخفیفونه او تازه مېوې او سبزیجات.",
        so: "Qiimo-dhimiska toddobaadkan iyo khudaarta cusub ee KIWI Harstad.",
        tr: "Harstad KIWI şubelerinde haftalık indirimler ve taze ürünler.",
        ku: "Daxistinên heftane û fêkî û sebzeyên teze li KIWI Harstad."
      }
    },
    {
      id: "wk_extra", name: "Coop Extra", cat: "gro", icon: "🔴",
      url: "https://www.coop.no/extra/tilbud",
      desc: {
        nb: "Ukens kundeavis og medlemskupp hos Extra i Harstad.",
        en: "Weekly flyer and Coop member specials at Extra stores in Harstad.",
        ar: "نشرة هذا الأسبوع وعروض أعضاء Coop في فروع Coop Extra بهارستاد.",
        ur: "ہارسٹاڈ میں Coop Extra کے ہفتہ وار ممبر آفرز۔",
        fa: "مجله تخفیف این هفته در شعبات Coop Extra هارستاد.",
        ps: "په هارسټاد کې د Coop Extra د دې اونۍ تخفیفونه.",
        so: "Qiimo-dhimiska toddobaadkan ee Coop Extra Harstad.",
        tr: "Harstad Coop Extra mağazalarının haftalık broşürü ve üye fırsatları.",
        ku: "Kataloga vê hefteyê ya Coop Extra li Harstad."
      }
    },
    {
      id: "wk_coop", name: "Coop Obs & Coop Prix", cat: "gro", icon: "🛍️",
      url: "https://www.coop.no/kundeavis",
      desc: {
        nb: "Alle ukens kundeaviser fra Coop Obs, Coop Prix og Coop Mega (inkl. familiepakker).",
        en: "Weekly flyers from Coop Obs, Coop Prix, and Coop Mega including family packs.",
        ar: "نشرات الأسبوع من Coop Obs وCoop Prix وCoop Mega بما فيها عروض العبوات العائلية.",
        ur: "Coop Obs اور Coop Prix کی ہفتہ وار فیملی آفرز۔",
        fa: "تخفیف‌های این هفته Coop Obs و Coop Prix و بسته‌های خانوادگی.",
        ps: "د Coop Obs او Coop Prix اوونیز کورني تخفیفونه.",
        so: "Wargeysyada toddobaadkan ee Coop Obs iyo Coop Prix.",
        tr: "Coop Obs, Coop Prix ve Coop Mega haftalık aile paketi fırsatları.",
        ku: "Katalogên heftane yên Coop Obs û Coop Prix."
      }
    },
    {
      id: "wk_joker", name: "Joker", cat: "gro", icon: "🟠",
      url: "https://joker.no/finn-butikk/joker-bysenteret",
      desc: {
        nb: "Ukens tilbud, Joker-kupp og søndagsåpne nærbutikktilbud hos Joker i Harstad.",
        en: "Weekly deals, Joker specials, and convenient local offers at Joker in Harstad.",
        ar: "عروض الأسبوع والتخفيضات المختارة في متاجر Joker بهارستاد (مفيد أيضاً للتسوق أيام الأحد).",
        ur: "ہارسٹاڈ میں Joker اسٹور کی ہفتہ وار رعایتیں اور اتوار کو کھلی دکان کی آفرز۔",
        fa: "تخفیف‌های این هفته فروشگاه Joker در هارستاد (یکشنبه‌ها نیز باز).",
        ps: "په هارسټاد کې د Joker پلورنځي اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska toddobaadkan iyo dalabyada gaarka ah ee Joker Harstad.",
        tr: "Harstad Joker marketlerinde haftalık indirimler ve Pazar günleri açık yerel fırsatlar.",
        ku: "Daxistinên heftane û pêşniyarên taybet li firoşgehên Joker li Harstad."
      }
    },
    {
      id: "wk_europris", name: "Europris", cat: "home", icon: "🏠",
      url: "https://www.europris.no/kundeavis",
      desc: {
        nb: "Ukens kupp på husholdning, rengjøring, kjøkkenutstyr og sesongvarer i Harstad.",
        en: "Weekly bargains on household goods, cleaning supplies, kitchenware, and seasonal items.",
        ar: "عروض الأسبوع على مستلزمات المنزل والمنظفات وأدوات المطبخ واللوازم الموسمية في هارستاد.",
        ur: "گھریلو اشیاء، صفائی اور کچن کے سامان پر ہفتہ وار رعایتیں۔",
        fa: "تخفیف‌های هفته بر لوازم منزل، نظافت و آشپزخانه در Europris هارستاد.",
        ps: "په Europris هارسټاد کې د کور او پخلنځي پر توکو اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska alaabta guriga iyo jikada ee Europris Harstad.",
        tr: "Harstad Europris'te ev, temizlik ve mutfak ürünlerinde haftalık fırsatlar.",
        ku: "Daxistinên heftane yên kelûpelên malê li Europris Harstad."
      }
    },
    {
      id: "wk_elkjop", name: "Elkjøp", cat: "tech", icon: "⚡",
      url: "https://www.elkjop.no/kampanje/ukens-tilbud",
      desc: {
        nb: "Ukens kampanjer på elektronikk, hvitevarer og småelektrisk i Harstad.",
        en: "Weekly deals on electronics, home appliances, and tech in Harstad.",
        ar: "عروض الأسبوع على الإلكترونيات والأجهزة المنزلية والهواتف في Elkjøp بهارستاد.",
        ur: "الیکٹرانکس اور گھریلو آلات پر ہفتہ وار مہمات۔",
        fa: "تخفیف‌های این هفته لوازم برقی و الکترونیکی در Elkjøp هارستاد.",
        ps: "په Elkjøp هارسټاد کې پر برېښنایي وسایلو اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska qalabka korontada iyo elektiroonigga ee Elkjøp.",
        tr: "Elektronik ve beyaz eşyada haftalık Elkjøp kampanyaları.",
        ku: "Kampanyayên heftane yên elektronîk û amûrên malê li Elkjøp."
      }
    },
    {
      id: "wk_bunnpris", name: "Bunnpris", cat: "gro", icon: "🟡",
      url: "https://www.bunnpris.no/butikker/bunnpris-havnegata",
      desc: {
        nb: "Ukens tilbud og søndagsåpne kupp hos Bunnpris i Harstad.",
        en: "This week's grocery offers and deals at Bunnpris branches in Harstad.",
        ar: "عروض الأسبوع والتخفيضات الغذائية في فروع Bunnpris بمدينة هارستاد.",
        ur: "ہارسٹاڈ میں Bunnpris کی اس ہفتے کی گروسری آفرز۔",
        fa: "تخفیف‌های هفتگی مواد غذایی در شعب Bunnpris هارستاد.",
        ps: "په هارسټاد کې د Bunnpris اوونیز خوراکي تخفیفونه.",
        so: "Qiimo-dhimiska toddobaadlaha ah ee Bunnpris Harstad.",
        tr: "Harstad Bunnpris şubelerinde haftanın gıda indirimleri.",
        ku: "Daxistinên heftane yên Bunnpris li Harstad."
      }
    },
    {
      id: "wk_coop_mega", name: "Coop Mega", cat: "gro", icon: "🟢",
      url: "https://www.coop.no/coop-mega/kundeavis-fra-coop-mega",
      desc: {
        nb: "Ukens kundeavis og ferskvaretilbud hos Coop Mega i Harstad sentrum (Bertheus).",
        en: "Weekly circular and fresh produce deals at Coop Mega in Harstad city center.",
        ar: "نشرة الأسبوع وعروض المنتجات الطازجة في Coop Mega بوسط مدينة هارستاد.",
        ur: "ہارسٹاڈ سٹی سینٹر میں Coop Mega کی ہفتہ وار رعایتیں۔",
        fa: "مجله تخفیف هفتگی Coop Mega در مرکز شهر هارستاد.",
        ps: "د هارسټاد په مرکز کې د Coop Mega اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska toddobaadlaha ee Coop Mega bartamaha Harstad.",
        tr: "Harstad merkezdeki Coop Mega haftalık broşür ve taze ürün fırsatları.",
        ku: "Kataloga heftane ya Coop Mega li navenda Harstad."
      }
    },
    {
      id: "wk_coop_marked", name: "Coop Marked", cat: "gro", icon: "🔴",
      url: "https://www.coop.no/coop-marked-matkroken/kundeavisen",
      desc: {
        nb: "Ukens tilbud hos Coop Marked-nærbutikkene i Harstad kommune.",
        en: "Weekly local deals at Coop Marked neighborhood stores in Harstad municipality.",
        ar: "عروض الأسبوع في متاجر القرب Coop Marked في بلدية هارستاد.",
        ur: "ہارسٹاڈ میونسپلٹی میں Coop Marked کی ہفتہ وار آفرز۔",
        fa: "تخفیف‌های هفتگی فروشگاه‌های محلی Coop Marked در هارستاد.",
        ps: "په هارسټاد کې د Coop Marked محلي پلورنځیو اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska dukaamada xaafadda Coop Marked ee Harstad.",
        tr: "Harstad bölgesindeki Coop Marked mağazalarının haftalık fırsatları.",
        ku: "Daxistinên heftane yên Coop Marked li herêma Harstad."
      }
    },
    {
      id: "wk_clas_ohlson", name: "Clas Ohlson", cat: "home", icon: "🔷",
      url: "https://www.clasohlson.com/no/tilbudsavis",
      desc: {
        nb: "Ukens tilbud på hjem, verktøy, kjøkken og elektronikk hos Clas Ohlson på AMFI Kanebogen i Harstad.",
        en: "Weekly offers on home, tools, kitchen, and gadgets at Clas Ohlson (AMFI Kanebogen, Harstad).",
        ar: "عروض الأسبوع على مستلزمات المنزل والأدوات والمطبخ في Clas Ohlson بمجمع AMFI Kanebogen بهارستاد.",
        ur: "ہارسٹاڈ AMFI Kanebogen میں Clas Ohlson پر گھریلو اور الیکٹرانک اشیا کی رعایتیں۔",
        fa: "تخفیف‌های هفتگی لوازم منزل و ابزار در Clas Ohlson هارستاد (AMFI Kanebogen).",
        ps: "په هارسټاد AMFI Kanebogen کې د Clas Ohlson د کور او وسایلو اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska qalabka guriga ee Clas Ohlson (AMFI Kanebogen, Harstad).",
        tr: "Harstad AMFI Kanebogen Clas Ohlson'da ev, el aletleri ve teknoloji fırsatları.",
        ku: "Daxistinên amûrên malê li Clas Ohlson (AMFI Kanebogen, Harstad)."
      }
    },
    {
      id: "wk_spar", name: "EUROSPAR / SPAR", cat: "gro", icon: "🌲",
      url: "https://spar.no/kundeavis",
      desc: {
        nb: "Ukens tilbudsavis fra EUROSPAR Seljestad & SPAR — ferskvare, middagstips og dagligvare.",
        en: "Weekly offers from EUROSPAR Seljestad (Harstad) & SPAR — fresh food and groceries.",
        ar: "النشرة الأسبوعية لمتجر يوروسبار (EUROSPAR Seljestad) في هارستاد — مواد غذائية وطازجة.",
        ur: "یورو اسپار (EUROSPAR) ہارسٹاڈ کے ہفتہ وار کھانے پینے کے نرخ اور آفرز۔",
        fa: "تخفیف‌های هفتگی EUROSPAR هارستاد — مواد غذایی و تازه‌خوری.",
        ps: "د هارسټاد EUROSPAR اونیز تخفیفونه — خوراکي توکي.",
        so: "Qiimo-dhimista toddobaadlaha ah ee EUROSPAR Seljestad (Harstad).",
        tr: "EUROSPAR Seljestad (Harstad) haftalık market ve taze gıda indirimleri.",
        ku: "Daxistinên heftane yên EUROSPAR Seljestad (Harstad)."
      }
    }
  ];

  window.NKS_GET_WEEKLY_DEAL_STORES = function () {
    return WEEKLY_DEAL_STORES.map(s => ({
      id: s.id,
      name: s.name,
      icon: s.icon,
      cat: s.cat,
      url: s.url,
      defaultImage: DEAL_IMAGE_MAP[s.id] || "images/deals/deal-local-default.webp?v=11.54"
    }));
  };

  let dealsActiveTab = "weekly"; // "weekly" | "local"
  let dealsActiveCat = "all"; // "all" | "gro" | "home" | "tech"
  let dealsSearchQuery = "";
  let dealsFavOnly = false;

  const DEAL_BRAND_META = {
    wk_etilbudsavis: { code: "eT", bg: "#0b2239", fg: "#f6dc9b", border: "#c99738" },
    wk_mattilbud: { code: "MT", bg: "#0f766e", fg: "#ffffff", border: "#5eead4" },
    wk_rema: { code: "R1000", bg: "#00509e", fg: "#ffffff", border: "#60a5fa" },
    wk_kiwi: { code: "KIWI", bg: "#2e8b22", fg: "#ffffff", border: "#86efac" },
    wk_extra: { code: "EXTRA", bg: "#c8102e", fg: "#ffffff", border: "#fca5a5" },
    wk_coop: { code: "COOP", bg: "#b91c1c", fg: "#fef08a", border: "#f87171" },
    wk_joker: { code: "JOKER", bg: "#15803d", fg: "#fef08a", border: "#4ade80" },
    wk_europris: { code: "EP", bg: "#ea580c", fg: "#ffffff", border: "#fdba74" },
    wk_elkjop: { code: "ELK", bg: "#1e3a8a", fg: "#ffffff", border: "#93c5fd" },
    wk_bunnpris: { code: "BP", bg: "#e6b600", fg: "#0f172a", border: "#fde047" },
    wk_coop_mega: { code: "MEGA", bg: "#2e6b2d", fg: "#ffffff", border: "#86efac" },
    wk_coop_marked: { code: "CM", bg: "#c8102e", fg: "#ffffff", border: "#fca5a5" },
    wk_clas_ohlson: { code: "CO", bg: "#0098bc", fg: "#ffffff", border: "#7dd3fc" },
    wk_spar: { code: "SPAR", bg: "#e01424", fg: "#ffffff", border: "#86efac" }
  };

  const DEAL_IMAGE_MAP = {
    wk_etilbudsavis: "images/deals/deal-etilbudsavis.webp?v=11.54",
    wk_mattilbud: "images/deals/deal-mattilbud.webp?v=11.54",
    wk_rema: "images/deals/deal-rema.webp?v=11.54",
    wk_kiwi: "images/deals/deal-kiwi.webp?v=11.54",
    wk_extra: "images/deals/deal-extra.webp?v=11.54",
    wk_coop: "images/deals/deal-coop.webp?v=11.54",
    wk_joker: "images/deals/deal-joker.webp?v=11.54",
    wk_europris: "images/deals/deal-europris.webp?v=11.54",
    wk_elkjop: "images/deals/deal-elkjop.webp?v=11.54",
    wk_bunnpris: "images/deals/deal-bunnpris.webp?v=11.54",
    wk_coop_mega: "images/deals/deal-coop-mega.webp?v=11.54",
    wk_coop_marked: "images/deals/deal-coop-marked.webp?v=11.54",
    wk_clas_ohlson: "images/deals/deal-clas-ohlson.webp?v=11.54",
    wk_spar: "images/deals/deal-spar.webp?v=11.54"
  };

  const DEALS_EXTRA_I18N = {
    nb: { searchPh: "🔎 Søk etter butikk eller tilbud...", aggHead: "⭐ Samleplattformer for alle kundeaviser", storesHead: "🏪 Butikkjeder i Harstad", favFilter: "⭐ Favoritter", pinStore: "Fest som favoritt", unpinStore: "Fjern favoritt", noMatch: "Ingen butikker eller tilbud matcher søket ditt.", urgentTag: "🔥 Haster" },
    en: { searchPh: "🔎 Search stores or deals...", aggHead: "⭐ All-in-One Weekly Flyer Platforms", storesHead: "🏪 Harstad Store Chains", favFilter: "⭐ Favorites", pinStore: "Pin favorite store", unpinStore: "Remove favorite", noMatch: "No stores or deals match your filter.", urgentTag: "🔥 Ending soon" },
    ar: { searchPh: "🔎 ابحث عن متجر أو عرض في هارستاد...", aggHead: "⭐ منصّات مقارنة جميع نشرات العروض الأسبوعية", storesHead: "🏪 سلاسل المتاجر في هارستاد", favFilter: "⭐ المفضّلة", pinStore: "تثبيت في المفضلة", unpinStore: "إزالة من المفضلة", noMatch: "لا توجد متاجر أو عروض مطابقة لبحثك.", urgentTag: "🔥 ينتهي قريباً" },
    so: { searchPh: "🔎 Raadi dukaan ama qiimo-dhimis...", aggHead: "⭐ Goobaha Isku-darka Qiimo-dhimiska", storesHead: "🏪 Dukaamada Harstad", favFilter: "⭐ La jecel yahay", pinStore: "Ku dar kuwa la jecel yahay", unpinStore: "Ka saar", noMatch: "Wax u dhigma lama helin.", urgentTag: "🔥 Dhammaanaya" },
    tr: { searchPh: "🔎 Mağaza veya indirim ara...", aggHead: "⭐ Tüm Broşürleri Karşılaştıran Platformlar", storesHead: "🏪 Harstad Mağaza Zincirleri", favFilter: "⭐ Favoriler", pinStore: "Favorilere ekle", unpinStore: "Favorilerden çıkar", noMatch: "Aramanızla eşleşen mağaza veya fırsat yok.", urgentTag: "🔥 Bitmek üzere" },
    ku: { searchPh: "🔎 Li firoşgeh an daxistinê bigere...", aggHead: "⭐ Platformên Berawirdkirina Hemû Katalogan", storesHead: "🏪 Zincîreyên Firoşgehan li Harstad", favFilter: "⭐ Bijarte", pinStore: "Li bijartiyan zêde bike", unpinStore: "Ji bijartiyan rake", noMatch: "Tu encam nehat dîtin.", urgentTag: "🔥 Zû diqede" },
    ur: { searchPh: "🔎 اسٹور یا رعایت تلاش کریں...", aggHead: "⭐ تمام ہفتہ وار اشتہارات کے جامع پلیٹ فارمز", storesHead: "🏪 ہارسٹاڈ کے بڑے اسٹورز", favFilter: "⭐ پسندیدہ", pinStore: "پسندیدہ میں شامل کریں", unpinStore: "پسندیدہ سے ہٹائیں", noMatch: "کوئی مماثل اسٹور یا آفر نہیں ملی۔", urgentTag: "🔥 جلد ختم" },
    fa: { searchPh: "🔎 جستجوی فروشگاه یا تخفیف...", aggHead: "⭐ پلتفرم‌های جامع مقایسه همه تخفیف‌ها", storesHead: "🏪 فروشگاه‌های زنجیره‌ای هارستاد", favFilter: "⭐ برگزیده‌ها", pinStore: "افزودن به برگزیده‌ها", unpinStore: "حذف از برگزیده‌ها", noMatch: "موردی مطابق جستجوی شما یافت نشد.", urgentTag: "🔥 رو به پایان" },
    ps: { searchPh: "🔎 پلورنځی یا تخفیف ولټوئ...", aggHead: "⭐ د ټولو اوونیزو تخفیفونو جامع پلیټفارمونه", storesHead: "🏪 د هارسټاد لوی پلورنځي", favFilter: "⭐ خوښ شوي", pinStore: "په خوښ شویو کې ثبت کړئ", unpinStore: "لرې کړئ", noMatch: "ستاسو له لټون سره سم څه ونه موندل شول.", urgentTag: "🔥 ژر پای ته رسېږي" }
  };

  function getDealsExtraUi() {
    return DEALS_EXTRA_I18N[currentLang] || DEALS_EXTRA_I18N.nb;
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
    const mergedBuiltins = WEEKLY_DEAL_STORES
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
          ta.style.cssText = "position:fixed;top:-9999px;opacity:0;";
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
      ta.style.cssText = "position:fixed;top:-9999px;opacity:0;";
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
    return '<img src="images/icon-whatsapp.png?v=11.54" class="wa-ico-img" alt="" />';
  }
  function printIconImgHtml() {
    return '<img src="images/icon-print.png?v=11.54" class="act-ico-img" alt="" />';
  }
  function calIconImgHtml() {
    return '<img src="images/icon-calendar.png?v=11.54" class="act-ico-img" alt="" />';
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

  const FUEL_UI = {
    nb: {
      pillLbl: "Harstad",
      pillD: "Diesel",
      pillP: "Bensin 95",
      modalTitle: "⛽ Drivstoffpriser i Harstad",
      tabDiesel: "🛢️ Diesel",
      tabPetrol: "⛽ Bensin 95",
      lowest: "Lavest",
      spread: "Forskjell",
      highest: "Høyest",
      cheapestTag: "⭐ Billigst nå",
      updateBtn: "Oppdater",
      pricePh: "kr/L",
      mapBtn: "📍 Kart ↗",
      intro: "Gratis fellesskapstjeneste for Harstad – oppdater prisen du ser ved pumpen med ett klikk (synkroniseres automatisk via Firebase uten kostnad).",
      appBtn: "📱 Åpne DrivstoffAppen ↗",
      updatedOk: "✅ Prisen er oppdatert for alle i Harstad!",
      errRange: "⚠️ Oppgi en gyldig pris mellom 12 og 45 kr/L.",
      errCooldown: "⏳ Vent 30 sekunder før du oppdaterer samme stasjon på nytt.",
      justNow: "Akkurat nå",
      minsAgo: (m) => `${m} min siden`,
      hoursAgo: (h) => `${h} t siden`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)}d+ siden (kan være utdatert)`
    },
    en: {
      pillLbl: "Harstad",
      pillD: "Diesel",
      pillP: "Petrol 95",
      modalTitle: "⛽ Harstad Fuel Prices",
      tabDiesel: "🛢️ Diesel",
      tabPetrol: "⛽ Petrol 95",
      lowest: "Lowest",
      spread: "Spread",
      highest: "Highest",
      cheapestTag: "⭐ Cheapest now",
      updateBtn: "Update",
      pricePh: "NOK/L",
      mapBtn: "📍 Map ↗",
      intro: "Free community fuel tracker for Harstad — update the pump price you see with one tap (synced live via Firebase at zero cost).",
      appBtn: "📱 Open DrivstoffAppen ↗",
      updatedOk: "✅ Price updated live for Harstad!",
      errRange: "⚠️ Please enter a valid price between 12 and 45 NOK/L.",
      errCooldown: "⏳ Please wait 30 seconds before updating the same station again.",
      justNow: "Just now",
      minsAgo: (m) => `${m}m ago`,
      hoursAgo: (h) => `${h} hr ago`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)}d+ ago (likely outdated)`
    },
    ar: {
      pillLbl: "وقود هارستاد",
      pillD: "ديزل",
      pillP: "بنزين 95",
      modalTitle: "⛽ أسعار الوقود في هارستاد",
      tabDiesel: "🛢️ ديزل (Diesel)",
      tabPetrol: "⛽ بنزين 95 (Bensin)",
      lowest: "الأقل",
      spread: "الفرق",
      highest: "الأعلى",
      cheapestTag: "⭐ الأرخص حالياً",
      updateBtn: "تحديث السعر",
      pricePh: "السعر",
      mapBtn: "📍 الخريطة ↗",
      intro: "خدمة مجانية 100% لأبناء الجالية في هارستاد — يمكن لأي عضو أو مشرف تحديث سعر المحطة التي يمرّ بها بضغطة واحدة (تتزامن فوراً عبر Firebase بدون أي تكلفة).",
      appBtn: "📱 فتح تطبيق DrivstoffAppen ↗",
      updatedOk: "✅ تم تحديث سعر المحطة بنجاح للجميع في هارستاد!",
      errRange: "⚠️ يُرجى إدخال سعر منطقي بين 12 و 45 كرونة للتر.",
      errCooldown: "⏳ يُرجى الانتظار 30 ثانية قبل إعادة تحديث نفس المحطة.",
      justNow: "الآن",
      minsAgo: (m) => `منذ ${m} د`,
      hoursAgo: (h) => h === 1 ? "منذ ساعة" : (h === 2 ? "منذ ساعتين" : `منذ ${h} ساعات`),
      staleTag: (h) => `⚠️ منذ أكثر من ${Math.floor(h / 24)} يوم (قد يكون قديماً)`
    },
    ur: {
      pillLbl: "ہارسٹاڈ ایندھن",
      pillD: "ڈیزل",
      pillP: "پیٹرول 95",
      modalTitle: "⛽ ہارسٹاڈ ایندھن کی قیمتیں",
      tabDiesel: "🛢️ ڈیزل (Diesel)",
      tabPetrol: "⛽ پیٹرول 95",
      lowest: "کم ترین",
      spread: "فرق",
      highest: "زیادہ ترین",
      cheapestTag: "⭐ سب سے سستا",
      updateBtn: "اپ ڈیٹ",
      pricePh: "NOK",
      mapBtn: "📍 نقشہ ↗",
      intro: "ہارسٹاڈ کمیونٹی کے لیے 100% مفت سروس — پمپ پر دیکھی گئی قیمت ایک کلک میں اپ ڈیٹ کریں (Firebase کے ذریعے مفت ہم آہنگی)۔",
      appBtn: "📱 DrivstoffAppen کھولیں ↗",
      updatedOk: "✅ قیمت کامیابی سے اپ ڈیٹ ہو گئی!",
      errRange: "⚠️ 12 سے 45 NOK کے درمیان درست قیمت درج کریں۔",
      errCooldown: "⏳ اسی اسٹیشن کو دوبارہ اپ ڈیٹ کرنے سے پہلے 30 سیکنڈ انتظار کریں۔",
      justNow: "ابھی",
      minsAgo: (m) => `${m} منٹ پہلے`,
      hoursAgo: (h) => `${h} گھنٹے پہلے`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)} دن+ پرانی قیمت`
    },
    fa: {
      pillLbl: "تیل هارستاد",
      pillD: "دیزل",
      pillP: "پطرول 95",
      modalTitle: "⛽ قیمت تیل در هارستاد",
      tabDiesel: "🛢️ دیزل (Diesel)",
      tabPetrol: "⛽ پطرول 95 (Bensin)",
      lowest: "کمترین",
      spread: "تفاوت",
      highest: "بیشترین",
      cheapestTag: "⭐ ارزان‌ترین",
      updateBtn: "به‌روزرسانی",
      pricePh: "NOK",
      mapBtn: "📍 نقشه ↗",
      intro: "خدمت ۱۰۰٪ رایگان برای جامعه هارستاد — قیمتی را که در تانک تیل می‌بینید با یک کلیک به‌روزرسانی کنید (همگام‌سازی رایگان با Firebase).",
      appBtn: "📱 باز کردن DrivstoffAppen ↗",
      updatedOk: "✅ قیمت با موفقیت برای همه در هارستاد به‌روزرسانی شد!",
      errRange: "⚠️ لطفاً قیمت معتبری بین 12 تا 45 کرون وارد کنید.",
      errCooldown: "⏳ لطفاً ۳۰ ثانیه پیش از به‌روزرسانی مجدد همان ایستگاه صبر کنید.",
      justNow: "هم‌اکنون",
      minsAgo: (m) => `${m} دقیقه پیش`,
      hoursAgo: (h) => `${h} ساعت پیش`,
      staleTag: (h) => `⚠️ بیش از ${Math.floor(h / 24)} روز پیش (ممکن است قدیمی باشد)`
    },
    ps: {
      pillLbl: "د هارسټاد تیل",
      pillD: "ډیزل",
      pillP: "پټرول 95",
      modalTitle: "⛽ په هارسټاد کې د تیلو بیې",
      tabDiesel: "🛢️ ډیزل (Diesel)",
      tabPetrol: "⛽ پټرول 95 (Bensin)",
      lowest: "تر ټولو ټیټ",
      spread: "توپیر",
      highest: "تر ټولو لوړ",
      cheapestTag: "⭐ تر ټولو ارزانه",
      updateBtn: "تازه کول",
      pricePh: "NOK",
      mapBtn: "📍 نقشه ↗",
      intro: "د هارسټاد ټولنې لپاره ۱۰۰٪ وړیا خدمت — د تانک بیه په یوه کلیک تازه کړئ (د Firebase له لارې وړیا همغږي).",
      appBtn: "📱 DrivstoffAppen پرانیزئ ↗",
      updatedOk: "✅ بیه په بریالیتوب سره تازه شوه!",
      errRange: "⚠️ مهرباني وکړئ د 12 او 45 کرون ترمنځ سمه بیه ولیکئ.",
      errCooldown: "⏳ مهرباني وکړئ د همدې پمپ بیا تازه کولو دمخه ۳۰ ثانیې صبر وکړئ.",
      justNow: "همدا اوس",
      minsAgo: (m) => `${m} دقیقې مخکې`,
      hoursAgo: (h) => `${h} ساعته مخکې`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)} ورځې+ مخکې (کیدای شي زوړ وي)`
    },
    so: {
      pillLbl: "Shidaalka Harstad",
      pillD: "Diesel",
      pillP: "Bensin 95",
      modalTitle: "⛽ Qiimaha Shidaalka Harstad",
      tabDiesel: "🛢️ Diesel",
      tabPetrol: "⛽ Bensin 95",
      lowest: "Ugu hooseeya",
      spread: "Farqiga",
      highest: "Ugu sarreeya",
      cheapestTag: "⭐ Ugu jaban",
      updateBtn: "Cusboonaysii",
      pricePh: "KR",
      mapBtn: "📍 Khariidad ↗",
      intro: "Adeeg bulsho oo 100% bilaash ah oo loogu talagalay Harstad – hal gujis ku cusboonaysii qiimaha kaalinta (Firebase bilaash ah).",
      appBtn: "📱 Fur DrivstoffAppen ↗",
      updatedOk: "✅ Qiimaha waa la cusboonaysiiyay!",
      errRange: "⚠️ Geli qiimo sax ah oo u dhexeeya 12 ilaa 45 NOK.",
      errCooldown: "⏳ Sug 30 ilbiriqsi ka hor intaadan mar kale cusboonaysiin.",
      justNow: "Hadda",
      minsAgo: (m) => `${m} daqiiqo kahor`,
      hoursAgo: (h) => `${h} saac kahor`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)} maalin+ kahor (waa duugoobi karaa)`
    },
    tr: {
      pillLbl: "Harstad Yakıt",
      pillD: "Dizel",
      pillP: "Benzin 95",
      modalTitle: "⛽ Harstad Akaryakıt Fiyatları",
      tabDiesel: "🛢️ Dizel (Diesel)",
      tabPetrol: "⛽ Benzin 95",
      lowest: "En Düşük",
      spread: "Fark",
      highest: "En Yüksek",
      cheapestTag: "⭐ En Ucuz",
      updateBtn: "Güncelle",
      pricePh: "NOK",
      mapBtn: "📍 Harita ↗",
      intro: "Harstad topluluğu için %100 ücretsiz takip — istasyonda gördüğünüz fiyatı tek tıkla güncelleyin (Firebase ile ücretsiz senkronize edilir).",
      appBtn: "📱 DrivstoffAppen'i Aç ↗",
      updatedOk: "✅ Fiyat Harstad için güncellendi!",
      errRange: "⚠️ Lütfen 12 ile 45 NOK arasında geçerli bir fiyat girin.",
      errCooldown: "⏳ Aynı istasyonu tekrar güncellemeden önce 30 saniye bekleyin.",
      justNow: "Şimdi",
      minsAgo: (m) => `${m} dk önce`,
      hoursAgo: (h) => `${h} sa önce`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)} gün+ önce (güncel olmayabilir)`
    },
    ku: {
      pillLbl: "Şewata Harstad",
      pillD: "Dîzel",
      pillP: "Benzîn 95",
      modalTitle: "⛽ Bihayên Şewatê li Harstad",
      tabDiesel: "🛢️ Dîzel (Diesel)",
      tabPetrol: "⛽ Benzîn 95",
      lowest: "Herî Kêm",
      spread: "Cudahî",
      highest: "Herî Zêde",
      cheapestTag: "⭐ Herî Erzan",
      updateBtn: "Nû bike",
      pricePh: "NOK",
      mapBtn: "📍 Nexşe ↗",
      intro: "Xizmeta civakî ya %100 belaş ji bo Harstad – bihayê îstasyonê bi klîkekê nû bike (bi Firebase belaş tê hevdemkirin).",
      appBtn: "📱 DrivstoffAppen Veke ↗",
      updatedOk: "✅ Biha ji bo Harstad hat nûkirin!",
      errRange: "⚠️ Bihayekî rast di navbera 12 û 45 NOK de binivîse.",
      errCooldown: "⏳ Berî nûkirina heman îstasyonê 30 çirkeyan bisekine.",
      justNow: "Niha",
      minsAgo: (m) => `${m} xulek berê`,
      hoursAgo: (h) => `${h} saet berê`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)} roj+ berê (dibe ku kevn be)`
    }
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

  function shareFuelWhatsApp() {
    const ui = getFuelUi();
    const stations = getFuelStationsList();
    const field = fuelActiveTab === "petrol95" ? "petrol95" : "diesel";
    const sorted = stations.slice().sort((a, b) => (Number(a[field]) || 99) - (Number(b[field]) || 99));
    const origin = getSiteOriginUrl();
    const lines = [
      `*${ui.modalTitle}* (${fuelActiveTab === "petrol95" ? ui.pillP : ui.pillD})`,
      "",
      ...sorted.slice(0, 6).map((st, idx) => `${idx === 0 ? "⭐" : "•"} ${st.name}: *${formatKrPrice(st[field])} NOK*`),
      "",
      `🏛️ ${U.tMain("brandName")} – Harstad`,
      `🔗 ${origin}?open=fuel`
    ];
    openWhatsAppShare(lines.join("\n"));
  }

  let _lastFuelModalPull = 0;
  const FUEL_TOP_NOTE_9 = {
    nb: { badge: "🤝 Fellesskapsoppdatert", text: "Prisene oppdateres manuelt av medlemmer i Harstad (ikke automatisk sanntid). For live pumpepriser bruk DrivstoffAppen:" },
    en: { badge: "🤝 Community-Updated", text: "Prices are updated by Harstad community members (not live automatic feeds). For real-time pump prices open DrivstoffAppen:" },
    ar: { badge: "🤝 تحديث جماعي من الجالية", text: "الأسعار أدناه يحدّثها أبناء الجالية في هارستاد يدوياً (وليست تلقائية من المحطات). للاطلاع على الأسعار اللحظية افتح تطبيق DrivstoffAppen:" },
    ur: { badge: "🤝 کمیونٹی اپ ڈیٹ", text: "ذیل کی قیمتیں ہارسٹاڈ کے مقامی افراد دستی طور پر اپ ڈیٹ کرتے ہیں۔ تازہ ترین پمپ نرخوں کے لیے DrivstoffAppen کھولیں:" },
    fa: { badge: "🤝 به‌روزرسانی توسط جامعه", text: "قیمت‌های زیر به‌صورت دستی توسط اعضای جامعه در هارستاد به‌روزرسانی می‌شود. برای قیمت لحظه‌ای DrivstoffAppen را باز کنید:" },
    ps: { badge: "🤝 د ټولنې لخوا تازه کېږي", text: "لاندې بیې د هارسټاد د اوسېدونکو لخوا په لاسي ډول تازه کېږي. د ژوندیو بیو لپاره DrivstoffAppen پرانیزئ:" },
    so: { badge: "🤝 Cusboonaysiin Bulsho", text: "Qiimaha waxaa gacanta ku cusboonaysiiya bulshada Harstad. Qiimaha tooska ah ka eeg DrivstoffAppen:" },
    tr: { badge: "🤝 Topluluk Güncellemesi", text: "Fiyatlar Harstad sakinleri tarafından elle güncellenir (otomatik istasyon akışı değildir). Anlık fiyatlar için DrivstoffAppen'i açın:" },
    ku: { badge: "🤝 Nûkirina Civakî", text: "Biha ji aliyê civaka Harstad ve bi destan tên nûkirin. Ji bo bihayên zindî DrivstoffAppen veke:" }
  };

  function renderFuelModal() {
    const body = document.getElementById("fuel-modal-body");
    if (!body) return;
    if (S && typeof S.pullFuelFromFirestore === "function" && (Date.now() - _lastFuelModalPull) > 20000) {
      _lastFuelModalPull = Date.now();
      S.pullFuelFromFirestore();
    }
    const ui = getFuelUi();
    const titleEl = document.getElementById("fuel-modal-title");
    if (titleEl) titleEl.textContent = stripLeadingEmoji(ui.modalTitle);

    const stations = getFuelStationsList();
    const field = fuelActiveTab === "petrol95" ? "petrol95" : "diesel";
    const sorted = stations.slice().sort((a, b) => (Number(a[field]) || 99) - (Number(b[field]) || 99));
    const vals = sorted.map(s => Number(s[field])).filter(n => Number.isFinite(n) && n > 0);
    const minV = vals.length ? Math.min(...vals) : 0;
    const maxV = vals.length ? Math.max(...vals) : 0;
    const spreadV = Math.max(0, maxV - minV);

    const brandClass = (b) => {
      const k = String(b || "").toLowerCase();
      if (k.includes("uno")) return "br-unox";
      if (k.includes("circle")) return "br-circlek";
      if (k.includes("yx")) return "br-yx";
      if (k.includes("st1")) return "br-st1";
      return "";
    };

    const cardsHtml = sorted.map((st, idx) => {
      const price = Number(st[field]) || 0;
      const isCheapest = idx === 0 && price > 0;
      const age = formatFuelAge(st.updatedAt, ui);
      const mapUrl = st.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.name + " Harstad")}`;
      return `
        <article class="fuel-station-card ${isCheapest ? "is-cheapest" : ""}">
          <div class="fuel-station-top">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <span class="fuel-brand-badge ${brandClass(st.brand)}">${U.escapeHtml(st.brand || "Fuel")}</span>
              <div style="min-width:0;">
                <strong style="color:#0b2239;font-size:0.95rem;display:block;">${U.escapeHtml(st.name)} ${isCheapest ? `<span class="hg-badge is-green" style="margin-inline-start:4px;">${U.escapeHtml(ui.cheapestTag)}</span>` : ""}</strong>
                <small style="color:#64748b;">${U.escapeHtml(st.address || "Harstad")}</small>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:3px;">
              <span class="fuel-price-chip">${formatKrPrice(price)} KR</span>
              <span class="fuel-age-tag ${age.stale ? "is-stale" : ""}">● ${U.escapeHtml(age.text)}</span>
            </div>
          </div>
          <div class="fuel-update-row">
            <a href="${safeHref(mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.mapBtn)}</a>
            <form class="fuel-inline-form" data-fuel-form="${U.escapeHtml(st.id)}">
              <input type="number" step="0.01" min="12" max="45" value="${price.toFixed(2)}" placeholder="${U.escapeHtml(ui.pricePh)}" aria-label="${U.escapeHtml(st.name)}" required />
              <button type="submit" class="btn btn-gold btn-sm">↻ ${U.escapeHtml(ui.updateBtn)}</button>
            </form>
          </div>
        </article>`;
    }).join("");

    const fn9 = FUEL_TOP_NOTE_9[currentLang] || FUEL_TOP_NOTE_9.nb;
    body.innerHTML = `
      <div class="fuel-community-banner">
        <div class="fuel-community-copy">
          <span class="fuel-community-badge">${U.escapeHtml(fn9.badge)}</span>
          <p>${U.escapeHtml(fn9.text)}</p>
        </div>
        <a href="https://www.drivstoffappen.no/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn btn-primary btn-sm" style="white-space:nowrap;">${U.escapeHtml(ui.appBtn)}</a>
      </div>

      <div class="admin-tabs" style="margin-bottom:12px;">
        <button type="button" class="admin-tab-btn ${fuelActiveTab === "diesel" ? "active" : ""}" data-fuel-tab="diesel">${U.escapeHtml(ui.tabDiesel)}</button>
        <button type="button" class="admin-tab-btn ${fuelActiveTab === "petrol95" ? "active" : ""}" data-fuel-tab="petrol95">${U.escapeHtml(ui.tabPetrol)}</button>
      </div>

      <div class="fuel-summary-bar">
        <div class="fuel-stat-card is-low">
          <span class="fuel-stat-val">${formatKrPrice(minV)} KR</span>
          <span class="fuel-stat-lbl">▼ ${U.escapeHtml(ui.lowest)}</span>
        </div>
        <div class="fuel-stat-card is-spread">
          <span class="fuel-stat-val">${formatKrPrice(spreadV)} KR</span>
          <span class="fuel-stat-lbl">↔ ${U.escapeHtml(ui.spread)}</span>
        </div>
        <div class="fuel-stat-card is-high">
          <span class="fuel-stat-val">${formatKrPrice(maxV)} KR</span>
          <span class="fuel-stat-lbl">▲ ${U.escapeHtml(ui.highest)}</span>
        </div>
      </div>

      <div id="fuel-feedback-box" style="display:none;margin-bottom:10px;"></div>
      <div class="fuel-station-list">${cardsHtml}</div>

      <div class="mq-callout-strip" style="margin-top:14px;">
        <span style="flex:1 1 240px;font-size:0.82rem;color:#5b503b;">${U.escapeHtml(ui.intro)}</span>
        <a href="https://www.drivstoffappen.no/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${U.escapeHtml(ui.appBtn)}</a>
      </div>
    `;

    body.querySelectorAll("[data-fuel-tab]").forEach(btn => btn.addEventListener("click", () => {
      fuelActiveTab = btn.dataset.fuelTab === "petrol95" ? "petrol95" : "diesel";
      renderFuelModal();
    }));

    body.querySelectorAll("[data-fuel-form]").forEach(form => form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const sid = form.dataset.fuelForm;
      const inp = form.querySelector("input");
      const fb = document.getElementById("fuel-feedback-box");
      if (!inp || typeof S.updateFuelPrice !== "function") return;
      const res = S.updateFuelPrice(sid, fuelActiveTab, inp.value);
      if (!res.ok) {
        if (fb) {
          fb.className = "alert-box alert-warn";
          fb.style.display = "block";
          fb.textContent = res.reason === "cooldown" ? ui.errCooldown : ui.errRange;
        }
        return;
      }
      renderFuelModal();
      const fb2 = document.getElementById("fuel-feedback-box");
      if (fb2) {
        fb2.className = "alert-box alert-success";
        fb2.style.display = "block";
        fb2.textContent = ui.updatedOk;
      }
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.updatedOk, "success", 3200);
    }));
  }

  function renderDealsModal() {
    const body = document.getElementById("deals-modal-body");
    if (!body) return;
    const ui = getDealsUi();
    const xui = getDealsExtraUi();
    const wk = getHarstadIsoWeekInfo();
    const wkStores = getVisibleWeeklyDealStores();
    const deals = getActiveDeals();
    const favSet = loadDealFavs();

    const fp = getCombinedDealsAlertFingerprint();
    if (fp) {
      try { localStorage.setItem("nks_seen_deals_fp", fp); } catch {}
      renderDealsAlertPill();
    }

    if (highlightedDealId) {
      dealsActiveTab = "local";
    } else if (!wkStores.length && deals.length) {
      dealsActiveTab = "local";
    }

    const origin = getSiteOriginUrl();
    const today = getTodayHarstadISO();
    const q = dealsSearchQuery.trim().toLowerCase();
    const catLbl = (c) => c === "gro" ? ui.catGro : (c === "home" ? ui.catHome : (c === "tech" ? ui.catTech : ui.catAll));

    const tabsHtml = `
      <div class="admin-tabs" style="margin-bottom:12px;">
        ${wkStores.length ? `<button type="button" class="admin-tab-btn ${dealsActiveTab === "weekly" ? "active" : ""}" data-deals-tab="weekly">${U.escapeHtml(ui.tabWeekly)} (${ui.weekPrefix} ${wk.weekNum})</button>` : ""}
        <button type="button" class="admin-tab-btn ${dealsActiveTab === "local" ? "active" : ""}" data-deals-tab="local">${U.escapeHtml(ui.tabLocal)} (${deals.length})</button>
      </div>`;

    let contentHtml = "";
    if (dealsActiveTab === "weekly" && wkStores.length) {
      const aggStores = wkStores.filter(st => st.cat === "all");
      const chainStoresAll = wkStores.filter(st => st.cat !== "all");
      const catKeys = ["all", "gro", "home", "tech"];
      const catCounts = {
        all: chainStoresAll.length,
        gro: chainStoresAll.filter(s => s.cat === "gro").length,
        home: chainStoresAll.filter(s => s.cat === "home").length,
        tech: chainStoresAll.filter(s => s.cat === "tech").length
      };

      const filteredChains = chainStoresAll.filter(st => {
        if (dealsActiveCat !== "all" && st.cat !== dealsActiveCat) return false;
        if (dealsFavOnly && !favSet.has(st.id)) return false;
        if (q) {
          const hay = (st.name + " " + U.pickLang(st.desc, currentLang) + " " + catLbl(st.cat)).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }).sort((a, b) => (favSet.has(b.id) ? 1 : 0) - (favSet.has(a.id) ? 1 : 0));

      const aggBannerHtml = aggStores.length ? `
        <div class="deals-agg-box is-clean-stage">
          <div class="deals-subhead">${U.escapeHtml(xui.aggHead)}</div>
          <div class="deals-clean-grid is-agg-2col">
            ${aggStores.map(st => {
              const logoSrc = U.safeMediaUrl(st.image || "") || DEAL_IMAGE_MAP[st.id] || "images/deals/deal-local-default.webp?v=11.54";
              return `
                <article class="deal-clean-tile is-agg-tile">
                  <a href="${safeHref(st.url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="deal-clean-tile-link" aria-label="${U.escapeHtml(st.name)}">
                    <div class="deal-clean-logo-wrap">
                      <img src="${U.escapeHtml(logoSrc)}" alt="${U.escapeHtml(st.name)}" width="360" height="200" loading="lazy" decoding="async" class="deal-clean-logo-img" />
                    </div>
                    <div class="deal-clean-title-row">
                      <span class="deal-clean-name">${U.escapeHtml(st.name)}</span>
                      <span class="deal-week-mini" dir="ltr">${U.escapeHtml(ui.weekPrefix)} ${wk.weekNum}</span>
                    </div>
                  </a>
                </article>`;
            }).join("")}
          </div>
        </div>` : "";

      const filterBarHtml = `
        <div class="deals-toolbar">
          <div class="deals-search-row">
            <input type="search" id="deals-search-input" class="form-control" value="${U.escapeHtml(dealsSearchQuery)}" placeholder="${U.escapeHtml(xui.searchPh)}" />
            <button type="button" class="btn ${dealsFavOnly ? "btn-primary" : "btn-outline"} btn-sm" id="btn-deals-fav-filter" style="white-space:nowrap;">${U.escapeHtml(xui.favFilter)} (${favSet.size})</button>
          </div>
          <div class="filter-pills" style="margin:0;">
            ${catKeys.map(ck => `<button type="button" class="filter-pill ${dealsActiveCat === ck ? "active" : ""}" data-deals-cat="${ck}">${U.escapeHtml(catLbl(ck))} (${catCounts[ck] || 0})</button>`).join("")}
          </div>
        </div>`;

      const weeklyCards = filteredChains.length ? filteredChains.map(st => {
        const desc = U.pickLang(st.desc, currentLang);
        const isFav = favSet.has(st.id);
        const directUrl = `${origin}?open=deals&tab=weekly`;
        const waText = [
          `🏷️ *${st.name}* (${ui.weekPrefix} ${wk.weekNum} • ${wk.rangeDisp})`,
          desc,
          `🔗 ${st.url}`,
          `🏛️ ${U.tMain("brandName")} – Harstad`,
          `🌐 ${directUrl}`
        ].filter(Boolean).join("\n");
        const bannerSrc = U.safeMediaUrl(st.image || "") || DEAL_IMAGE_MAP[st.id] || "images/deals/deal-local-default.webp?v=11.54";
        return `
          <article class="deal-clean-tile ${isFav ? "is-deal-fav" : ""}">
            <div class="deal-clean-tile-actions">
              <button type="button" class="deal-clean-mini-btn deal-fav-btn ${isFav ? "active" : ""}" data-deal-fav-id="${U.escapeHtml(st.id)}" title="${U.escapeHtml(isFav ? xui.unpinStore : xui.pinStore)}" aria-label="${U.escapeHtml(isFav ? xui.unpinStore : xui.pinStore)}">${isFav ? "★" : "☆"}</button>
              <button type="button" class="deal-clean-mini-btn deal-clean-wa-btn" data-wa-text="${U.escapeHtml(waText)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
            </div>
            <a href="${safeHref(st.url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="deal-clean-tile-link" aria-label="${U.escapeHtml(st.name)}">
              <div class="deal-clean-logo-wrap">
                <img src="${U.escapeHtml(bannerSrc)}" alt="${U.escapeHtml(st.name)}" width="360" height="200" loading="lazy" decoding="async" class="deal-clean-logo-img" />
              </div>
              <span class="deal-clean-name">${U.escapeHtml(st.name)}</span>
            </a>
          </article>`;
      }).join("") : `<div class="alert-box alert-info">${U.escapeHtml(xui.noMatch)}</div>`;

      contentHtml = `
        <p class="alert-box alert-info" style="font-size:0.85rem;margin-bottom:10px;">📅 <strong>${U.escapeHtml(ui.weekPrefix)} ${wk.weekNum} (<span dir="ltr">${U.escapeHtml(wk.rangeDisp)}</span>)</strong> — ${U.escapeHtml(ui.weeklyIntro)}</p>
        ${aggBannerHtml}
        ${filterBarHtml}
        <div class="deals-clean-stage">
          <div class="deals-subhead" style="margin:0 0 10px;">${U.escapeHtml(xui.storesHead)}</div>
          <div class="deals-clean-grid">${weeklyCards}</div>
        </div>`;
    } else {
      const filteredLocal = deals.filter(d => {
        if (dealsFavOnly && !favSet.has(d.id)) return false;
        if (q) {
          const hay = (U.pickLang(d.title, currentLang) + " " + (d.storeName || "") + " " + U.pickLang(d.desc, currentLang)).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }).sort((a, b) => (favSet.has(b.id) ? 1 : 0) - (favSet.has(a.id) ? 1 : 0));

      const localSearchHtml = deals.length ? `
        <div class="deals-toolbar" style="margin-bottom:10px;">
          <div class="deals-search-row">
            <input type="search" id="deals-search-input" class="form-control" value="${U.escapeHtml(dealsSearchQuery)}" placeholder="${U.escapeHtml(xui.searchPh)}" />
            <button type="button" class="btn ${dealsFavOnly ? "btn-primary" : "btn-outline"} btn-sm" id="btn-deals-fav-filter" style="white-space:nowrap;">${U.escapeHtml(xui.favFilter)} (${favSet.size})</button>
          </div>
        </div>` : "";

      const cards = filteredLocal.map(d => {
        const title = U.pickLang(d.title, currentLang);
        const desc = U.pickLang(d.desc, currentLang);
        const daysLeft = d.endDate ? diffIsoDays(today, d.endDate) : 99;
        const isUrgent = Boolean(d.endDate && daysLeft <= 3);
        const isFav = favSet.has(d.id);
        const mapHref = d.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((d.storeName || "") + " " + (d.address || "Harstad"))}`;
        const directUrl = `${origin}?open=deals&id=${encodeURIComponent(d.id)}`;
        const waText = [
          `🏷️ *${title}*`,
          d.storeName ? `🏪 ${d.storeName}${d.address ? " – " + d.address : ""}` : "",
          d.badge ? `🔥 ${d.badge}` : "",
          desc || "",
          d.endDate ? `📅 ${d.startDate ? d.startDate + " → " : ""}${d.endDate}` : "",
          `🔗 ${directUrl}`,
          `🌐 ${origin}`
        ].filter(Boolean).join("\n");
        const isHl = highlightedDealId && highlightedDealId === d.id;
        const localImg = U.safeMediaUrl(d.image || "") || "images/deals/deal-local-default.webp?v=11.54";
        return `
          <article class="deal-card deal-ad-card ${isHl ? "is-highlighted" : ""} ${isFav ? "is-deal-fav" : ""}" data-deal-card-id="${U.escapeHtml(d.id)}">
            <div class="deal-ad-banner-wrap">
              <img src="${U.escapeHtml(localImg)}" alt="${U.escapeHtml(title)}" width="480" height="270" loading="lazy" decoding="async" class="deal-ad-img" />
              ${d.badge ? `<span class="deal-ad-cat-pill is-gold-pill">${U.escapeHtml(d.badge)}</span>` : ""}
              ${isUrgent ? `<span class="deal-urgent-badge deal-ad-urgent-overlay">${U.escapeHtml(xui.urgentTag)}</span>` : ""}
              <button type="button" class="deal-fav-btn deal-ad-fav-overlay ${isFav ? "active" : ""}" data-deal-fav-id="${U.escapeHtml(d.id)}" title="${U.escapeHtml(isFav ? xui.unpinStore : xui.pinStore)}" aria-label="${U.escapeHtml(isFav ? xui.unpinStore : xui.pinStore)}">${isFav ? "★" : "☆"}</button>
            </div>
            <div class="deal-ad-content">
              <h4 style="margin:0;color:var(--andalus-deep);font-size:0.96rem;">${U.escapeHtml(title)}</h4>
              <div style="font-size:0.8rem;font-weight:700;color:var(--andalus-royal);margin-top:2px;">🏪 ${U.escapeHtml(d.storeName || "")}${d.address ? ` • ${U.escapeHtml(d.address)}` : ""}</div>
              <p class="deal-ad-teaser" style="margin-top:6px;">${U.escapeHtml(desc)}</p>
              <div class="deal-card-foot" style="margin-top:8px;padding-top:8px;">
                <span class="deal-meta-dates ${isUrgent ? "is-urgent-date" : ""}">${d.endDate ? U.escapeHtml(ui.endsIn(daysLeft)) : ""}</span>
                <div class="deal-card-actions">
                  <a href="${safeHref(mapHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.mapBtn)}</a>
                  ${d.url ? `<a href="${safeHref(d.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${U.escapeHtml(ui.linkBtn)}</a>` : ""}
                  <button type="button" class="btn-wa-share" data-wa-text="${U.escapeHtml(waText)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
                </div>
              </div>
            </div>
          </article>`;
      }).join("");

      contentHtml = `
        <p class="alert-box alert-info" style="font-size:0.85rem;margin-bottom:10px;">${U.escapeHtml(ui.localIntro)}</p>
        ${localSearchHtml}
        ${filteredLocal.length ? `<div class="hg-grid deals-uniform-grid">${cards}</div>` : `<div class="alert-box alert-warn">${U.escapeHtml(deals.length ? xui.noMatch : ui.empty)}</div>`}`;
    }

    body.innerHTML = tabsHtml + contentHtml;

    const searchInp = document.getElementById("deals-search-input");
    if (searchInp) {
      searchInp.addEventListener("input", () => {
        dealsSearchQuery = searchInp.value;
        if (window._nksDealsSearchTimer) clearTimeout(window._nksDealsSearchTimer);
        window._nksDealsSearchTimer = setTimeout(() => {
          renderDealsModal();
          const fresh = document.getElementById("deals-search-input");
          if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
        }, 180);
      });
    }
    const favFilterBtn = document.getElementById("btn-deals-fav-filter");
    if (favFilterBtn) {
      favFilterBtn.addEventListener("click", () => {
        dealsFavOnly = !dealsFavOnly;
        renderDealsModal();
      });
    }
    body.querySelectorAll("[data-deals-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        dealsActiveCat = btn.dataset.dealsCat || "all";
        renderDealsModal();
      });
    });
    body.querySelectorAll("[data-deal-fav-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const fid = btn.dataset.dealFavId;
        if (!fid) return;
        const fset = loadDealFavs();
        if (fset.has(fid)) fset.delete(fid); else fset.add(fid);
        saveDealFavs(fset);
        renderDealsModal();
      });
    });

    if (highlightedDealId) {
      const targetEl = body.querySelector(`[data-deal-card-id="${highlightedDealId.replace(/"/g, "")}"]`);
      if (targetEl) setTimeout(() => targetEl.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
      highlightedDealId = "";
    }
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
      "PRODID:-//Nor Kultursenter Harstad//Website Calendar//NO",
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
      lines.push(`SUMMARY:${escapeIcsText(ev.title || "Nor Kultursenter Harstad")}`);
      if (ev.desc) lines.push(`DESCRIPTION:${escapeIcsText(ev.desc)}`);
      lines.push(`LOCATION:${escapeIcsText(ev.location || "Nor Kultursenter Harstad, Strandgata 19, 9405 Harstad")}`);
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
    nb: { btnShort: "Fredagsbønn & hendelser (.ics)", btnMini: "Kalender: Fredagsbønn (.ics)", summary: "Fredagsbønn (Jumuah) — Nor Kultursenter Harstad", desc: "Ukentlig fredagsbønn kl. {t} i Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ Kalenderfil (.ics) for ukentlig fredagsbønn og kommende hendelser er lastet ned!" },
    en: { btnShort: "Friday Prayer & Events (.ics)", btnMini: "Calendar: Friday Prayer (.ics)", summary: "Friday Prayer (Jumuah) — Nor Kultursenter Harstad", desc: "Weekly Friday prayer at {t} at Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ Calendar file (.ics) for weekly Friday prayer & upcoming events downloaded!" },
    ar: { btnShort: "رزنامة الجمعة والمناسبات (.ics)", btnMini: "أضف الجمعة للتقويم (.ics)", summary: "صلاة الجمعة — مركز نور الثقافي هارستاد", desc: "صلاة الجمعة الأسبوعية الساعة {t} في مقر المركز Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ تم تنزيل ملف التقويم (.ics) لصلاة الجمعة الأسبوعية والمناسبات القادمة!" },
    so: { btnShort: "Jimcaha & Munaasabadaha (.ics)", btnMini: "Kalandar: Jimcaha (.ics)", summary: "Salaadda Jimcaha — Nor Kultursenter Harstad", desc: "Salaadda Jimcaha toddobaadlaha ah {t} ee Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ Faylka kalandarka (.ics) ee Jimcaha iyo munaasabadaha waa la soo dejiyay!" },
    tr: { btnShort: "Cuma & Etkinlik Takvimi (.ics)", btnMini: "Takvim: Cuma Namazı (.ics)", summary: "Cuma Namazı — Nor Kultursenter Harstad", desc: "Haftalık Cuma namazı saat {t}, Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ Haftalık Cuma namazı ve yaklaşan etkinlikler takvim dosyası (.ics) indirildi!" },
    ku: { btnShort: "Salnameya Înê & Çalakiyan (.ics)", btnMini: "Salname: Nimêja Înê (.ics)", summary: "Nimêja Înê — Nor Kultursenter Harstad", desc: "Nimêja Înê ya heftane saet {t} li Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ Pelê salnameyê (.ics) ji bo Nimêja Înê û çalakiyan hat daxistin!" },
    ur: { btnShort: "جمعہ اور تقریبات کیلنڈر (.ics)", btnMini: "کیلنڈر: نمازِ جمعہ (.ics)", summary: "نمازِ جمعہ — نور کلچرل سینٹر ہارسٹاڈ", desc: "ہفتہ وار نمازِ جمعہ {t} بجے بمقام Strandgata 19, 9405 Harstad (norkultursenter.no)۔", toastOk: "✅ ہفتہ وار نمازِ جمعہ اور آئندہ تقریبات کی کیلنڈر فائل (.ics) ڈاؤن لوڈ ہو گئی!" },
    fa: { btnShort: "تقویم نماز جمعه و مناسبت‌ها (.ics)", btnMini: "افزودن جمعه به تقویم (.ics)", summary: "نماز جمعه — مرکز فرهنگی نور هارستاد", desc: "نماز جمعه هفتگی ساعت {t} در Strandgata 19, 9405 Harstad (norkultursenter.no).", toastOk: "✅ فایل تقویم (.ics) نماز جمعه هفتگی و رویدادهای پیش‌رو دانلود شد!" },
    ps: { btnShort: "د جمعې او مناسبتونو کالینډر (.ics)", btnMini: "کالینډر: د جمعې لمونځ (.ics)", summary: "د جمعې لمونځ — د هارسټاد نور کلتوري مرکز", desc: "اوونیز د جمعې لمونځ په {t} بجو په Strandgata 19, 9405 Harstad کې (norkultursenter.no).", toastOk: "✅ د جمعې لمانځه او راتلونکو پروګرامونو د کالینډر فایل (.ics) ډاونلوډ شو!" }
  };

  function downloadJumuahAndEventsIcs() {
    const jui = JUMUAH_ICS_UI[currentLang] || JUMUAH_ICS_UI.nb;
    const jumuahTime = String((S.get().settings && S.get().settings.jumuahTime) || "12:30").trim();
    const parts = jumuahTime.split(":");
    const hh = Math.max(0, Math.min(23, parseInt(parts[0], 10) || 12));
    const mm = Math.max(0, Math.min(59, parseInt(parts[1], 10) || 30));
    const endTotalMin = hh * 60 + mm + 45;
    const endHh = Math.floor(endTotalMin / 60) % 24;
    const endMm = endTotalMin % 60;

    // Find next Friday in Harstad
    const p = getHarstadNowParts();
    const d0 = new Date(Date.UTC(p.year, p.month - 1, p.day));
    const dow = d0.getUTCDay(); // 5 = Friday
    const addDays = (5 - dow + 7) % 7;
    const nextFri = new Date(d0.getTime() + addDays * 86400000);
    const friYmd = fmtIcsYmd(nextFri.getUTCFullYear(), nextFri.getUTCMonth() + 1, nextFri.getUTCDate());
    const startDt = `${friYmd}T${String(hh).padStart(2, "0")}${String(mm).padStart(2, "0")}00`;
    const endDt = `${friYmd}T${String(endHh).padStart(2, "0")}${String(endMm).padStart(2, "0")}00`;
    const nowStamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const loc = "Nor Kultursenter Harstad, Strandgata 19, 9405 Harstad";
    const origin = getSiteOriginUrl();

    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Nor Kultursenter Harstad//Jumuah & Events Calendar//NO",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      `X-WR-CALNAME:${escapeIcsText(U.tMain("brandName"))}`,
      "X-WR-TIMEZONE:Europe/Oslo",
      "BEGIN:VEVENT",
      `UID:nks-jumuah-weekly@norkultursenter.no`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;TZID=Europe/Oslo:${startDt}`,
      `DTEND;TZID=Europe/Oslo:${endDt}`,
      "RRULE:FREQ=WEEKLY;BYDAY=FR",
      `SUMMARY:${escapeIcsText(jui.summary)}`,
      `DESCRIPTION:${escapeIcsText(jui.desc.replace("{t}", jumuahTime) + "\n" + origin)}`,
      `LOCATION:${escapeIcsText(loc)}`,
      "END:VEVENT"
    ];

    // Append upcoming visible news/activities & Islamic Eids
    const todayIso = getTodayHarstadISO();
    const upcomingNews = getSortedNews().filter(n => n && n.date && n.date >= todayIso).slice(0, 8);
    upcomingNews.forEach(n => {
      const ymd = parseIsoDateYmd(n.date);
      if (!ymd) return;
      const stStr = fmtIcsYmd(ymd.y, ymd.m, ymd.d);
      const nextDt = new Date(Date.UTC(ymd.y, ymd.m - 1, ymd.d + 1));
      const enStr = fmtIcsYmd(nextDt.getUTCFullYear(), nextDt.getUTCMonth() + 1, nextDt.getUTCDate());
      lines.push("BEGIN:VEVENT");
      lines.push(`UID:nks-ev-${n.id}@norkultursenter.no`);
      lines.push(`DTSTAMP:${nowStamp}`);
      lines.push(`DTSTART;VALUE=DATE:${stStr}`);
      lines.push(`DTEND;VALUE=DATE:${enStr}`);
      lines.push(`SUMMARY:${escapeIcsText(U.pickLang(n.title, currentLang) + " — " + U.tMain("brandName"))}`);
      lines.push(`DESCRIPTION:${escapeIcsText(U.pickLang(n.excerpt, currentLang) + "\n" + origin)}`);
      lines.push(`LOCATION:${escapeIcsText(loc)}`);
      lines.push("END:VEVENT");
    });

    const curYr = p.year;
    const islUpcoming = [...getAllHolidaysForYear(curYr), ...getAllHolidaysForYear(curYr + 1)]
      .filter(h => h && (h.kind === "eid" || h.kind === "islamic") && h.iso >= todayIso)
      .slice(0, 10);
    islUpcoming.forEach((h, idx) => {
      const ymd = parseIsoDateYmd(h.iso);
      if (!ymd) return;
      const stStr = fmtIcsYmd(ymd.y, ymd.m, ymd.d);
      const nextDt = new Date(Date.UTC(ymd.y, ymd.m - 1, ymd.d + 1));
      const enStr = fmtIcsYmd(nextDt.getUTCFullYear(), nextDt.getUTCMonth() + 1, nextDt.getUTCDate());
      lines.push("BEGIN:VEVENT");
      lines.push(`UID:nks-isl-${stStr}-${idx}@norkultursenter.no`);
      lines.push(`DTSTAMP:${nowStamp}`);
      lines.push(`DTSTART;VALUE=DATE:${stStr}`);
      lines.push(`DTEND;VALUE=DATE:${enStr}`);
      lines.push(`SUMMARY:${escapeIcsText(U.pickLang(h.names, currentLang) + " — " + U.tMain("brandName"))}`);
      lines.push(`LOCATION:${escapeIcsText(loc)}`);
      lines.push("END:VEVENT");
    });

    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "NKS-Harstad-Jumuah-Events.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(jui.toastOk, "success", 4500);
  }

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
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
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
            fetch(raw, { mode: "cors" })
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
    const title = String(o.title || U.tMain("brandName") || "Nor Kultursenter Harstad");
    const orgName = U.tMain("footerOrgName") || "Nor Kultursenter Harstad";
    const orgAddr = U.tMain("footerAddress") || "Strandgata 19, 9405 Harstad";
    const orgNr = U.tMain("footerOrgNr") || "Org.nr. 995 361 485";
    const subLine = o.subtitle ? String(o.subtitle) : (title.trim() === orgName.trim() ? `${orgAddr} • ${orgNr}` : `${orgName} • ${orgAddr} • ${orgNr}`);
    const metaRight = o.metaRightHtml ? `<div class="nks-print-head-meta">${o.metaRightHtml}</div>` : "";
    const directUrl = String(o.directUrl || getSiteOriginUrl() || "https://norkultursenter.no/").trim();
    const fontFam = isRtl ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif';
    return `
      <table class="nks-print-layout" dir="${isRtl ? "rtl" : "ltr"}" style="font-family:${fontFam};">
        <thead>
          <tr>
            <td>
              <div class="nks-print-header">
                <div class="nks-print-header-main">
                  <img src="images/logo-main.png?v=11.54" class="print-brand-logo print-keep-color" alt="Nor Kultursenter Harstad" width="44" height="44" loading="eager" decoding="sync" />
                  <div style="min-width:0;flex:1;">
                    <h2 class="nks-print-head-title">${U.escapeHtml(title)}</h2>
                    <div class="nks-print-head-sub">${U.escapeHtml(subLine)}</div>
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
              <div class="nks-print-body">${o.bodyHtml || ""}</div>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td>
              <div class="nks-print-footer">
                <span class="nks-print-footer-url" dir="ltr">${U.escapeHtml(directUrl)}</span>
                <span class="nks-print-footer-page" dir="ltr">1 / 1</span>
                <span class="nks-print-footer-org">${U.escapeHtml(orgName)} • ${U.escapeHtml(orgAddr)}</span>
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

  function paginatePrintDocToA4Sheets(idoc, dirAttr, fontFam) {
    const tbl = idoc.querySelector("table.nks-print-layout");
    if (!tbl) return false;
    const headHtml = (tbl.querySelector(":scope > thead .nks-print-header") || {}).outerHTML || "";
    const footEl = tbl.querySelector(":scope > tfoot .nks-print-footer");
    const urlTxt = (footEl && footEl.querySelector(".nks-print-footer-url") && footEl.querySelector(".nks-print-footer-url").textContent) || "https://norkultursenter.no/";
    const orgTxt = (footEl && footEl.querySelector(".nks-print-footer-org") && footEl.querySelector(".nks-print-footer-org").textContent) || "Nor Kultursenter Harstad";
    const bodyRoot = tbl.querySelector(":scope > tbody .nks-print-body") || tbl.querySelector(":scope > tbody > tr > td");
    if (!bodyRoot) return false;

    // Collect granular flowable units — unwrap EVERY long .doc-a4-item & .enc-print-prose so multi-card section/track prints NEVER leave Page 1 blank or clip long cards!
    const rawUnits = [];
    const unwrapCardItem = (cardNode, addTrailingSep) => {
      Array.from(cardNode.children).forEach((child) => {
        const stAttr = child.getAttribute("style") || "";
        if (child.classList && child.classList.contains("enc-print-prose") && child.children.length > 0) {
          Array.from(child.children).forEach((pNode) => {
            if (stAttr) {
              const prevSt = pNode.getAttribute("style") || "";
              pNode.setAttribute("style", stAttr + (stAttr.endsWith(";") ? "" : ";") + prevSt);
            }
            rawUnits.push(pNode);
          });
        } else if (child.tagName === "DIV" && /white-space\s*:\s*pre-line/i.test(stAttr) && child.children.length === 0) {
          const paras = String(child.textContent || "").split(/\n+/).map(s => s.trim()).filter(Boolean);
          paras.forEach((pt) => {
            const pEl = idoc.createElement("p");
            pEl.setAttribute("style", stAttr.replace(/white-space\s*:\s*pre-line;?/i, "") + "margin:0 0 7px;");
            pEl.textContent = pt;
            rawUnits.push(pEl);
          });
        } else {
          rawUnits.push(child);
        }
      });
      if (addTrailingSep) {
        const sep = idoc.createElement("div");
        sep.className = "doc-a4-card-sep";
        rawUnits.push(sep);
      }
    };

    const topChildren = Array.from(bodyRoot.children);
    const totalCardItems = topChildren.filter(el => el.classList && el.classList.contains("doc-a4-item")).length;
    let cardItemSeen = 0;

    topChildren.forEach((ch) => {
      if (ch.classList && ch.classList.contains("doc-a4-item")) {
        cardItemSeen++;
        const isLongCard = Boolean(ch.querySelector(".enc-print-prose")) || (ch.textContent || "").length > 360;
        if (isLongCard) {
          unwrapCardItem(ch, cardItemSeen < totalCardItems);
        } else {
          rawUnits.push(ch);
        }
      } else if (ch.tagName === "DIV" && !ch.classList.contains("print-media-wrap") && !ch.classList.contains("article-inline-img-wrap") && !ch.classList.contains("article-img-grid") && !ch.classList.contains("doc-a4-claim") && !ch.classList.contains("doc-a4-sec-pill") && ch.children.length > 0) {
        const cs = ch.getAttribute("style") || "";
        Array.from(ch.children).forEach((sub) => {
          if (cs && !sub.getAttribute("style") && (sub.tagName === "P" || sub.tagName === "DIV")) {
            sub.setAttribute("style", cs);
          }
          rawUnits.push(sub);
        });
      } else {
        rawUnits.push(ch);
      }
    });
    if (!rawUnits.length) return false;

    const pagesWrap = idoc.createElement("div");
    pagesWrap.className = "nks-a4-pages";
    const pages = [];

    const makeSheet = () => {
      const sheet = idoc.createElement("section");
      sheet.className = "nks-a4-page";
      sheet.setAttribute("dir", dirAttr);
      if (fontFam) sheet.style.fontFamily = fontFam;
      sheet.innerHTML = `
        <div class="nks-a4-page-head">${headHtml}</div>
        <div class="nks-a4-page-body"></div>
        <div class="nks-a4-page-foot">
          <div class="nks-print-footer">
            <span class="nks-print-footer-url" dir="ltr"></span>
            <span class="nks-print-footer-page" dir="ltr"></span>
            <span class="nks-print-footer-org"></span>
          </div>
        </div>`;
      sheet.querySelector(".nks-print-footer-url").textContent = urlTxt;
      sheet.querySelector(".nks-print-footer-org").textContent = orgTxt;
      pagesWrap.appendChild(sheet);
      const bEl = sheet.querySelector(".nks-a4-page-body");
      pages.push({ sheet, body: bEl });
      return { sheet, body: bEl };
    };

    // Replace body temporarily with pagesWrap so layout measurements use exact A4 geometry!
    idoc.body.innerHTML = "";
    idoc.body.appendChild(pagesWrap);

    // Extract optional Deluxe Booklet Cover (.nks-booklet-cover) onto its own dedicated cover sheet
    const coverNodes = [];
    while (rawUnits.length && rawUnits[0].classList && rawUnits[0].classList.contains("nks-booklet-cover")) {
      coverNodes.push(rawUnits.shift());
    }
    coverNodes.forEach((cn) => {
      const cSheet = idoc.createElement("section");
      cSheet.className = "nks-a4-page is-booklet-cover-sheet";
      cSheet.setAttribute("dir", dirAttr);
      if (fontFam) cSheet.style.fontFamily = fontFam;
      cSheet.appendChild(cn.cloneNode(true));
      pagesWrap.appendChild(cSheet);
    });

    let cur = makeSheet();
    const overflows = (bEl) => (bEl.scrollHeight > bEl.clientHeight + 2);

    const appendUnit = (node) => {
      // Special handling for multi-row data <table>: split rows across pages with repeating <thead>!
      if (node.tagName === "TABLE" && !node.classList.contains("nks-print-layout")) {
        const thead = node.querySelector("thead");
        const rows = Array.from(node.querySelectorAll("tbody > tr"));
        if (rows.length > 0) {
          const makeTableChunk = () => {
            const tClone = idoc.createElement("table");
            tClone.className = node.className;
            if (node.getAttribute("style")) tClone.setAttribute("style", node.getAttribute("style"));
            if (thead) tClone.appendChild(thead.cloneNode(true));
            const tb = idoc.createElement("tbody");
            tClone.appendChild(tb);
            return { tClone, tb };
          };
          let chunk = makeTableChunk();
          cur.body.appendChild(chunk.tClone);
          rows.forEach((tr) => {
            const trClone = tr.cloneNode(true);
            chunk.tb.appendChild(trClone);
            if (overflows(cur.body)) {
              chunk.tb.removeChild(trClone);
              if (chunk.tb.children.length === 0) {
                cur.body.removeChild(chunk.tClone);
              }
              cur = makeSheet();
              chunk = makeTableChunk();
              cur.body.appendChild(chunk.tClone);
              chunk.tb.appendChild(trClone);
            }
          });
          return;
        }
      }

      // Explicit booklet page break
      if (node.classList && node.classList.contains("doc-a4-page-break")) {
        if (cur.body.children.length > 0) cur = makeSheet();
        return;
      }
      // Never place a card divider at the very top of a fresh page
      if (node.classList && node.classList.contains("doc-a4-card-sep") && cur.body.children.length === 0) {
        return;
      }

      const clone = node.cloneNode(true);
      cur.body.appendChild(clone);
      const isHeadingLike = /^H[1-4]$/.test(clone.tagName) || (clone.classList && clone.classList.contains("doc-a4-sec-pill"));
      const remSpace = cur.body.clientHeight - cur.body.scrollHeight;
      if ((overflows(cur.body) || (isHeadingLike && remSpace < 68)) && cur.body.children.length > 1) {
        cur.body.removeChild(clone);
        cur = makeSheet();
        if (!(clone.classList && clone.classList.contains("doc-a4-card-sep"))) {
          cur.body.appendChild(clone);
        }
      }
    };

    rawUnits.forEach(appendUnit);

    // Stamp exact "1 / N", "2 / N" page numbers into EVERY sheet's pinned bottom footer!
    const total = pages.length;
    pages.forEach((pg, idx) => {
      const pn = pg.sheet.querySelector(".nks-print-footer-page");
      if (pn) pn.textContent = `${idx + 1} / ${total}`;
    });
    return true;
  }

  async function triggerScopedDesktopPrint(pr) {
    await waitForPrintRootImages(pr, 2600);
    // Primary Path: Isolated Print Sandbox <iframe> with @page { margin: 0 !important; } (ZERO browser date/title/URL chrome!)
    // + True Physical A4 Flex Sheets (.nks-a4-page) guaranteeing repeating headers + pinned bottom footer + exact "1 / N" page numbers on EVERY page!
    try {
      const oldFrame = document.getElementById("nks-print-sandbox-frame");
      if (oldFrame) oldFrame.remove();

      const isMonthly = !!pr.querySelector(".mp-a4-sheet");
      const rootDir = (pr.querySelector("[dir]") && pr.querySelector("[dir]").getAttribute("dir")) || (isRtlLangCode(currentLang) ? "rtl" : "ltr");
      const docLang = document.documentElement.lang || currentLang || "nb";
      const fontFam = rootDir === "rtl" ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif';

      const iframe = document.createElement("iframe");
      iframe.id = "nks-print-sandbox-frame";
      iframe.setAttribute("aria-hidden", "true");
      iframe.style.cssText = "position:fixed;left:-10000px;top:0;width:210mm;height:297mm;border:0;opacity:0;pointer-events:none;";
      document.body.appendChild(iframe);

      const idoc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
      if (!idoc) throw new Error("Iframe document unavailable");

      const baseHref = location.href.split("#")[0];
      const fontsHref = "https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=Cairo:wght@700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
      // Bind load listener BEFORE idoc.open() so cached css/print.css resolves immediately (<100ms)!
      const iframeReady = new Promise((res) => {
        let done = false;
        const fin = () => { if (!done) { done = true; res(); } };
        iframe.addEventListener("load", fin, { once: true });
        setTimeout(fin, 1400);
      });
      idoc.open();
      idoc.write(`<!DOCTYPE html>
<html lang="${U.escapeHtml(docLang)}" dir="${U.escapeHtml(rootDir)}">
<head>
  <meta charset="UTF-8" />
  <base href="${U.escapeHtml(baseHref)}" />
  <title></title>
  <link rel="stylesheet" href="${fontsHref}" />
  <link rel="stylesheet" href="css/print.css?v=11.54" />
</head>
<body class="nks-print-sandbox ${isMonthly ? "is-monthly-print" : ""}">${pr.innerHTML}</body>
</html>`);
      idoc.close();

      await iframeReady;
      if (idoc.fonts && idoc.fonts.ready) {
        try { await Promise.race([idoc.fonts.ready, new Promise(r => setTimeout(r, 1200))]); } catch {}
      }
      await waitForPrintRootImages(idoc.body, 2200);

      // Paginate standard multi-page documents into exact 210mm x 296.4mm A4 sheets with pinned footer & "1 / N"
      if (!isMonthly) {
        paginatePrintDocToA4Sheets(idoc, rootDir, fontFam);
      }

      await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));

      const iwin = iframe.contentWindow;
      let removed = false;
      const cleanupIframe = () => {
        if (removed) return;
        removed = true;
        try { iwin.removeEventListener("afterprint", cleanupIframe); } catch {}
        try { window.removeEventListener("afterprint", cleanupIframe); } catch {}
        setTimeout(() => { try { iframe.remove(); } catch {} }, 300);
      };
      try { iwin.addEventListener("afterprint", cleanupIframe, { once: true }); } catch {}
      window.addEventListener("afterprint", cleanupIframe, { once: true });
      iwin.focus();
      iwin.print();
      setTimeout(cleanupIframe, 45000);
      return;
    } catch {}

    // Safe Fallback: Direct scoped window.print()
    document.body.classList.add("nks-printing");
    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      document.body.classList.remove("nks-printing");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    try {
      window.print();
    } finally {
      setTimeout(cleanup, 1200);
    }
  }

  async function exportPrintRootAsA4Pdf(fileName, docTitle, opts) {
    const pr = document.getElementById("print-root");
    const ui9 = DOC_PDF_UI_9[currentLang] || DOC_PDF_UI_9.nb;
    if (!pr) return false;
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui9.busy, "info", 2800);

    try {
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch {}
      }
      const W = 1240, H = 1754, SCALE = 1.5;
      const isRtl = (pr.querySelector("[dir]") && pr.querySelector("[dir]").getAttribute("dir") === "rtl") || isRtlLangCode(currentLang);
      const fontFam = isRtl ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif';
      const dispFam = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
      const logoIm = await loadImgForPdfCanvas("images/logo-main.png?v=11.54");
      const wmIm = await loadImgForPdfCanvas("images/watermark-shield.png?v=11.54");
      const safeName = (String(fileName || "NKS-Harstad-Document").replace(/[^A-Za-z0-9._-]+/g, "-") + (String(fileName || "").toLowerCase().endsWith(".pdf") ? "" : ".pdf"));
      const directUrlStr = String((opts && opts.directUrl) || (pr.querySelector(".nks-print-footer-url") && pr.querySelector(".nks-print-footer-url").textContent) || "https://norkultursenter.no/").trim();
      const pagesOut = [];

      // Fast path: Dedicated single-page A4 Poster PDF (e.g., Wudu / Prayer posters)
      if (opts && opts.posterUrl) {
        const posterIm = await loadImgForPdfCanvas(opts.posterUrl);
        if (posterIm) {
          const cv = document.createElement("canvas");
          cv.width = Math.round(W * SCALE);
          cv.height = Math.round(H * SCALE);
          const ctx = cv.getContext("2d");
          ctx.scale(SCALE, SCALE);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, W, H);
          if (logoIm) ctx.drawImage(logoIm, isRtl ? (W - 122) : 56, 26, 62, 62);
          ctx.fillStyle = "#0b2239";
          ctx.font = `800 28px ${dispFam}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText(String(docTitle || "Nor Kultursenter Harstad").slice(0, 74), W / 2, 42);
          ctx.fillStyle = "#c99738";
          ctx.fillRect(56, 98, W - 112, 4);
          const maxW = W - 92, maxH = H - 178;
          const ratio = Math.min(maxW / posterIm.naturalWidth, maxH / posterIm.naturalHeight);
          const dw = posterIm.naturalWidth * ratio;
          const dh = posterIm.naturalHeight * ratio;
          ctx.drawImage(posterIm, (W - dw) / 2, 112 + (maxH - dh) / 2, dw, dh);
          ctx.fillStyle = "#475569";
          ctx.font = `600 16px ${fontFam}`;
          ctx.fillText(`Nor Kultursenter Harstad • ${directUrlStr}`, W / 2, H - 46);
          pagesOut.push(await canvasToJpegPageObj(cv));
        }
      }

      // General multi-page A4 document renderer from #print-root DOM blocks
      if (!pagesOut.length) {
        const blocks = [];
        const seenTexts = new Set();
        const officialHeadEl = pr.querySelector(".nks-print-head-title");
        const officialSubEl = pr.querySelector(".nks-print-head-sub");
        const officialMetaEl = pr.querySelector(".nks-print-head-meta");
        const fallbackHeadEl = pr.querySelector("h1, h2");
        const headerTitle = String((officialHeadEl && officialHeadEl.textContent) || docTitle || (fallbackHeadEl && fallbackHeadEl.textContent) || U.tMain("brandName") || "Nor Kultursenter Harstad").trim();
        const orgLine = String((officialSubEl && officialSubEl.textContent) || `${U.tMain("footerOrgName")} • ${U.tMain("footerAddress")} • norkultursenter.no`).trim();
        const headerMetaLine = officialMetaEl ? officialMetaEl.textContent.replace(/\s+/g, " ").trim() : "";

        const walk = (node) => {
          if (!node || node.nodeType !== 1) return;
          const tag = node.tagName;
          if (tag === "SCRIPT" || tag === "STYLE") return;
          if (node.classList && (node.classList.contains("nks-print-header") || node.classList.contains("nks-print-footer") || node.classList.contains("doc-a4-header") || node.classList.contains("mp-a4-header"))) return;
          // Unwrap outer repeating-header layout table — walk ONLY its body!
          if (tag === "TABLE" && node.classList && node.classList.contains("nks-print-layout")) {
            const bodyCell = node.querySelector(":scope > tbody .nks-print-body") || node.querySelector(":scope > tbody");
            if (bodyCell) Array.from(bodyCell.children).forEach(walk);
            return;
          }
          if (node.classList && node.classList.contains("article-img-grid")) {
            const items = Array.from(node.querySelectorAll(".article-inline-img-wrap")).map(w => {
              const mi = w.querySelector("img:not(.img-watermark):not(.print-brand-logo)");
              return (mi && mi.getAttribute("src")) ? { src: mi.getAttribute("src"), hasWm: !!w.querySelector("img.img-watermark") } : null;
            }).filter(Boolean);
            if (items.length) blocks.push({ kind: "img_grid", items, cols: node.classList.contains("cols-3") ? 3 : 2 });
            return;
          }
          if (node.classList && (node.classList.contains("print-media-wrap") || node.classList.contains("article-inline-img-wrap"))) {
            const mainImg = node.querySelector("img:not(.img-watermark):not(.print-brand-logo)");
            const hasWm = !!node.querySelector("img.img-watermark");
            const isBp = node.classList.contains("is-blueprint-wrap");
            if (mainImg && mainImg.getAttribute("src")) {
              blocks.push({ kind: "img", src: mainImg.getAttribute("src"), hasWm, isBlueprint: isBp });
            }
            return;
          }
          if (tag === "IMG") {
            const s = node.getAttribute("src") || "";
            if (node.classList && (node.classList.contains("img-watermark") || node.classList.contains("print-brand-logo"))) return;
            if (s && !s.includes("logo-main.png") && !s.includes("watermark-shield.png")) {
              blocks.push({ kind: "img", src: s, hasWm: false });
            }
            return;
          }
          if (tag === "TABLE") {
            const trs = Array.from(node.querySelectorAll("tr"));
            trs.forEach((tr, ri) => {
              const cells = Array.from(tr.querySelectorAll("th, td")).map(c => c.textContent.replace(/\s+/g, " ").trim());
              if (cells.some(Boolean)) blocks.push({ kind: ri === 0 && tr.querySelector("th") ? "tr_head" : "tr", cells });
            });
            return;
          }
          if (/^H[1-5]$/.test(tag)) {
            const t = node.textContent.replace(/\s+/g, " ").trim();
            if (t && t !== headerTitle) blocks.push({ kind: "h", text: t });
            return;
          }
          if (tag === "LI") {
            const t = node.textContent.replace(/\s+/g, " ").trim();
            if (t) blocks.push({ kind: "li", text: "• " + t });
            return;
          }
          if (tag === "BLOCKQUOTE" && node.classList && node.classList.contains("enc-scholar-quote")) {
            const qt = stripEncMarkdown((node.querySelector(".enc-quote-text") && node.querySelector(".enc-quote-text").textContent) || "");
            const qa = stripEncMarkdown((node.querySelector(".enc-quote-author") && node.querySelector(".enc-quote-author").textContent) || "");
            const combined = [qt, qa].filter(Boolean).join("  ");
            if (combined) blocks.push({ kind: "claim", text: combined });
            return;
          }
          if (tag === "P" || (tag === "DIV" && !node.querySelector("div, p, h1, h2, h3, h4, h5, table, ul, ol, img"))) {
            const rawT = stripEncMarkdown(node.innerText || node.textContent || "");
            const lines = rawT.split(/\n+/).map(s => s.replace(/\s+/g, " ").trim()).filter(Boolean);
            const isQuote = node.classList && node.classList.contains("doc-a4-claim");
            const isSecPill = node.classList && node.classList.contains("doc-a4-sec-pill");
            lines.forEach((lnStr) => {
              if (!seenTexts.has(lnStr) || lnStr.length > 40) {
                seenTexts.add(lnStr);
                blocks.push({ kind: isSecPill ? "sec_pill" : (isQuote ? "claim" : "p"), text: lnStr });
              }
            });
            return;
          }
          Array.from(node.children).forEach(walk);
        };
        walk(pr);

        const M = 68;
        const CONTENT_W = W - M * 2;
        const FOOTER_Y = H - 78;
        const pagesCanvases = [];

        const makePage = (pageNum) => {
          const cv = document.createElement("canvas");
          cv.width = Math.round(W * SCALE);
          cv.height = Math.round(H * SCALE);
          const ctx = cv.getContext("2d");
          ctx.scale(SCALE, SCALE);
          ctx.direction = isRtl ? "rtl" : "ltr";
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, W, H);
          // Crisp outer hairline frame
          ctx.strokeStyle = "#cbd7e6";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(32, 32, W - 64, H - 64);
          // Navy top accent rule
          ctx.fillStyle = "#0b2239";
          ctx.fillRect(M, 48, CONTENT_W, 3);

          let y = 60;
          const logoSz = pageNum === 1 ? 74 : 48;
          const logoX = isRtl ? (W - M - logoSz) : M;
          if (logoIm) ctx.drawImage(logoIm, logoX, y, logoSz, logoSz);
          const tx = isRtl ? (W - M - logoSz - 18) : (M + logoSz + 18);
          ctx.textAlign = isRtl ? "right" : "left";
          ctx.textBaseline = "top";
          ctx.fillStyle = "#0b2239";
          ctx.font = pageNum === 1 ? `800 27px ${dispFam}` : `800 21px ${dispFam}`;
          const metaReserve = headerMetaLine ? 250 : 0;
          const titleLines = wrapCanvasLines(ctx, headerTitle, CONTENT_W - logoSz - 24 - metaReserve, pageNum === 1 ? 2 : 1);
          const lineH = pageNum === 1 ? 34 : 26;
          titleLines.forEach((tl, ti) => ctx.fillText(tl, tx, y + 2 + ti * lineH));
          ctx.fillStyle = "#475569";
          ctx.font = pageNum === 1 ? `600 17px ${fontFam}` : `600 15px ${fontFam}`;
          ctx.fillText(orgLine, tx, y + 4 + titleLines.length * lineH + 2);
          if (headerMetaLine) {
            ctx.textAlign = isRtl ? "left" : "right";
            ctx.fillStyle = "#0b2239";
            ctx.font = `700 17px ${dispFam}`;
            const mx = isRtl ? M : (W - M);
            const mLines = wrapCanvasLines(ctx, headerMetaLine, 240, 2);
            mLines.forEach((ml, mi) => ctx.fillText(ml, mx, y + 6 + mi * 24));
            ctx.textAlign = isRtl ? "right" : "left";
          }
          y = Math.max(y + logoSz + 12, y + titleLines.length * lineH + 34);
          ctx.fillStyle = "#c99738";
          ctx.fillRect(M, y, CONTENT_W, 3.5);
          y += 22;

          pagesCanvases.push(cv);
          return { cv, ctx, y };
        };

        let cur = makePage(1);
        const ensureSpace = (needH) => {
          if (cur.y + needH > FOOTER_Y - 14) {
            cur = makePage(pagesCanvases.length + 1);
          }
        };

        for (const blk of blocks) {
          if (pagesCanvases.length >= 16) break;
          const ctx = cur.ctx;
          ctx.textAlign = isRtl ? "right" : "left";
          ctx.textBaseline = "top";
          const xStart = isRtl ? (W - M) : M;

          const drawUncroppedPhotoBox = (pCtx, im, boxX, boxY, maxW, maxH, hasWm, wmSz) => {
            const iw = im.naturalWidth, ih = im.naturalHeight;
            const r = Math.min(maxW / iw, maxH / ih);
            const dw = Math.round(iw * r);
            const dh = Math.round(ih * r);
            const dx = Math.round(boxX + (maxW - dw) / 2);
            const dy = Math.round(boxY);
            pCtx.drawImage(im, dx, dy, dw, dh);
            pCtx.strokeStyle = "#dbe4ef";
            pCtx.lineWidth = 1;
            pCtx.strokeRect(dx, dy, dw, dh);
            if (hasWm && wmIm) {
              const s = Math.min(wmSz || 36, Math.round(Math.min(dw, dh) * 0.22));
              const wx = isRtl ? (dx + 8) : (dx + dw - s - 8);
              const wy = dy + dh - s - 8;
              pCtx.save();
              pCtx.globalAlpha = 0.88;
              pCtx.drawImage(wmIm, wx, wy, s, s);
              pCtx.restore();
            }
            return dh;
          };

          if (blk.kind === "img_grid") {
            const cols = blk.cols === 3 ? 3 : 2;
            const gap = 16;
            const cellW = Math.floor((CONTENT_W - gap * (cols - 1)) / cols);
            const maxCellH = cols === 3 ? 340 : 480;
            const loaded = [];
            for (const it of blk.items) {
              const im = await loadImgForPdfCanvas(it.src);
              if (im && im.naturalWidth > 0) loaded.push({ im, hasWm: it.hasWm });
            }
            for (let ri = 0; ri < loaded.length; ri += cols) {
              const rowItems = loaded.slice(ri, ri + cols);
              const rowHeights = rowItems.map(e => Math.round(e.im.naturalHeight * Math.min(cellW / e.im.naturalWidth, maxCellH / e.im.naturalHeight)));
              const rowMaxH = Math.max(...rowHeights, 100);
              ensureSpace(rowMaxH + 20);
              rowItems.forEach((entry, ci) => {
                const colIdx = isRtl ? (rowItems.length - 1 - ci) : ci;
                const rowW = rowItems.length * cellW + (rowItems.length - 1) * gap;
                const startX = rowItems.length < cols ? Math.round((W - rowW) / 2) : M;
                const dx = startX + colIdx * (cellW + gap);
                drawUncroppedPhotoBox(cur.ctx, entry.im, dx, cur.y, cellW, maxCellH, entry.hasWm, cols === 3 ? 28 : 34);
              });
              cur.y += rowMaxH + 18;
            }
            continue;
          }

          if (blk.kind === "img") {
            const im = await loadImgForPdfCanvas(blk.src);
            if (im && im.naturalWidth > 0) {
              const hasGridInPdf = blocks.some(b => b.kind === "img_grid");
              const maxH = blk.isBlueprint ? 520 : (hasGridInPdf ? 450 : (im.naturalHeight > im.naturalWidth ? 540 : 580));
              const r = Math.min(CONTENT_W / im.naturalWidth, maxH / im.naturalHeight);
              const estH = Math.round(im.naturalHeight * r);
              ensureSpace(estH + 22);
              const drawnH = drawUncroppedPhotoBox(cur.ctx, im, M, cur.y, CONTENT_W, maxH, blk.hasWm && !blk.isBlueprint, 38);
              cur.y += drawnH + 20;
            }
            continue;
          }
          if (blk.kind === "sec_pill") {
            ensureSpace(34);
            cur.ctx.fillStyle = "#8a6116";
            cur.ctx.font = `700 18px ${dispFam}`;
            cur.ctx.textAlign = isRtl ? "right" : "left";
            cur.ctx.fillText(blk.text, isRtl ? (W - M) : M, cur.y);
            cur.y += 30;
            continue;
          }
          if (blk.kind === "h") {
            cur.ctx.font = `800 24px ${dispFam}`;
            const lns = wrapCanvasLines(cur.ctx, blk.text, CONTENT_W, 4);
            ensureSpace(lns.length * 34 + 18);
            cur.ctx.fillStyle = "#0b2239";
            cur.ctx.font = `800 24px ${dispFam}`;
            cur.ctx.textAlign = isRtl ? "right" : "left";
            lns.forEach((l) => { cur.ctx.fillText(l, isRtl ? (W - M) : M, cur.y); cur.y += 34; });
            cur.y += 6;
            continue;
          }
          if (blk.kind === "claim") {
            cur.ctx.font = `700 21px ${fontFam}`;
            const lns = wrapCanvasLines(cur.ctx, blk.text, CONTENT_W - 26, 8);
            const hBox = lns.length * 31 + 14;
            ensureSpace(hBox + 12);
            cur.ctx.fillStyle = "#c99738";
            cur.ctx.fillRect(isRtl ? (W - M - 5) : M, cur.y, 5, hBox - 6);
            cur.ctx.fillStyle = "#0b2239";
            cur.ctx.font = `700 21px ${fontFam}`;
            cur.ctx.textAlign = isRtl ? "right" : "left";
            const cx = isRtl ? (W - M - 18) : (M + 18);
            lns.forEach((l) => { cur.ctx.fillText(l, cx, cur.y + 3); cur.y += 31; });
            cur.y += 12;
            continue;
          }
          if (blk.kind === "tr_head" || blk.kind === "tr") {
            const rowTxt = blk.cells.filter(Boolean).join("  |  ");
            cur.ctx.font = `${blk.kind === "tr_head" ? "800" : "500"} 18px ${fontFam}`;
            const lns = wrapCanvasLines(cur.ctx, rowTxt, CONTENT_W - 16, 4);
            const rowH = lns.length * 26 + 12;
            ensureSpace(rowH + 4);
            cur.ctx.strokeStyle = blk.kind === "tr_head" ? "#0b2239" : "#d5e0ec";
            cur.ctx.lineWidth = blk.kind === "tr_head" ? 2 : 1;
            cur.ctx.beginPath();
            cur.ctx.moveTo(M, cur.y + rowH - 2);
            cur.ctx.lineTo(W - M, cur.y + rowH - 2);
            cur.ctx.stroke();
            cur.ctx.fillStyle = blk.kind === "tr_head" ? "#0b2239" : "#1e293b";
            cur.ctx.font = `${blk.kind === "tr_head" ? "800" : "500"} 18px ${fontFam}`;
            cur.ctx.textAlign = isRtl ? "right" : "left";
            lns.forEach((l) => { cur.ctx.fillText(l, isRtl ? (W - M - 6) : (M + 6), cur.y + 4); cur.y += 26; });
            cur.y += 10;
            continue;
          }
          // Regular paragraph / list item
          cur.ctx.font = `500 21px ${fontFam}`;
          const lns = wrapCanvasLines(cur.ctx, blk.text, CONTENT_W - (blk.kind === "li" ? 18 : 0), 40);
          for (const l of lns) {
            ensureSpace(32);
            cur.ctx.fillStyle = "#1e293b";
            cur.ctx.font = `500 21px ${fontFam}`;
            cur.ctx.textAlign = isRtl ? "right" : "left";
            const px = blk.kind === "li" ? (isRtl ? (W - M - 14) : (M + 14)) : xStart;
            cur.ctx.fillText(l, px, cur.y);
            cur.y += 31;
          }
          cur.y += 9;
        }

        const totalP = pagesCanvases.length;
        const orgFootTxt = `${U.tMain("footerOrgName")} • ${U.tMain("footerAddress")}`;
        for (let pi = 0; pi < totalP; pi++) {
          const pctx = pagesCanvases[pi].getContext("2d");
          pctx.direction = "ltr";
          pctx.fillStyle = "#c99738";
          pctx.fillRect(M, FOOTER_Y, CONTENT_W, 2);
          pctx.fillStyle = "#0b2239";
          pctx.font = `700 14px ${fontFam}`;
          pctx.textAlign = "left";
          pctx.textBaseline = "top";
          pctx.fillText(directUrlStr.slice(0, 48), M, FOOTER_Y + 11);
          pctx.fillStyle = "#0b2239";
          pctx.font = `800 16px ${dispFam}`;
          pctx.textAlign = "center";
          pctx.fillText(`${pi + 1} / ${totalP}`, W / 2, FOOTER_Y + 10);
          pctx.direction = isRtl ? "rtl" : "ltr";
          pctx.fillStyle = "#475569";
          pctx.font = `600 14px ${fontFam}`;
          pctx.textAlign = "right";
          pctx.fillText(orgFootTxt.slice(0, 44), W - M, FOOTER_Y + 11);
          pagesOut.push(await canvasToJpegPageObj(pagesCanvases[pi]));
        }
      }

      const pdfBlob = wrapJpegPagesAsA4PdfBlob(pagesOut);
      const isIOS = typeof navigator !== "undefined" && (/iPad|iPhone|iPod/.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
      if (typeof File !== "undefined" && navigator.share && navigator.canShare) {
        try {
          const pdfFile = new File([pdfBlob], safeName, { type: "application/pdf" });
          if (navigator.canShare({ files: [pdfFile] })) {
            await navigator.share({ files: [pdfFile], title: (opts && opts.shareTitle) || docTitle || safeName });
            return true;
          }
        } catch (e) {
          if (e && e.name === "AbortError") return true;
        }
      }
      const blobUrl = URL.createObjectURL(pdfBlob);
      if (isIOS) {
        window.open(blobUrl, "_blank");
      } else {
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = safeName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
      setTimeout(() => URL.revokeObjectURL(blobUrl), 6000);
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui9.done, "success", 3600);
      return true;
    } catch {
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui9.err, "warn", 3200);
      await triggerScopedDesktopPrint(pr);
      return false;
    }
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
      await exportPrintRootAsA4Pdf(fileName || "NKS-Harstad.pdf", docTitle || "Nor Kultursenter Harstad", opts);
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
    const W = 1240;
    const H = 1754;
    const SCALE = 2.0; // True 300 DPI A4 (2480 x 3508 px) for razor-sharp emblem & print quality
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(W * SCALE);
    canvas.height = Math.round(H * SCALE);
    const ctx = canvas.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const isRtl = isRtlLangCode(currentLang);
    const fontFamily = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch {}
    }

    // White A4 background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    // Elegant double outer frame
    ctx.strokeStyle = "#c99738";
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 30, W - 60, H - 60);
    ctx.strokeStyle = "rgba(11, 34, 57, 0.22)";
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    // Light ink-saving print header with refined Andalusian borders & full-color center logo
    const hdrX = 44, hdrY = 44, hdrW = W - 88, hdrH = 152;
    const hdrGrad = ctx.createLinearGradient(hdrX, hdrY, hdrX + hdrW, hdrY + hdrH);
    hdrGrad.addColorStop(0, "#ffffff");
    hdrGrad.addColorStop(1, "#f7f9fc");
    ctx.fillStyle = hdrGrad;
    ctx.fillRect(hdrX, hdrY, hdrW, hdrH);
    ctx.strokeStyle = "#cbd7e6";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(hdrX, hdrY, hdrW, hdrH);
    ctx.fillStyle = "#0b2239";
    ctx.fillRect(hdrX, hdrY, hdrW, 4);
    ctx.fillStyle = "#c99738";
    ctx.fillRect(hdrX, hdrY + hdrH - 4, hdrW, 4);

    const loadImg = (src) => new Promise((resolve) => {
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
    const logoIm = await loadImg("images/logo-main.png?v=11.54");
    if (logoIm) {
      const logoSize = 122;
      const lx = isRtl ? hdrX + hdrW - 18 - logoSize : hdrX + 18;
      const ly = hdrY + Math.round((hdrH - logoSize) / 2);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(logoIm, lx, ly, logoSize, logoSize);
      ctx.restore();
    }

    const mpLocaleMap = { nb: "nb-NO", en: "en-GB", ar: "ar-EG", ur: "ur-PK", fa: "fa-AF", ps: "ps-AF", so: "so-SO", tr: "tr-TR", ku: "ku" };
    const monthTitle = new Intl.DateTimeFormat(mpLocaleMap[currentLang] || "nb-NO", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
    const hijriRange = formatHijriMonthRange(year, month, currentLang);
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";

    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = isRtl ? "right" : "left";
    ctx.textBaseline = "alphabetic";
    const textAnchorX = isRtl ? hdrX + hdrW - 160 : hdrX + 160;
    const maxHdrTextW = hdrW - 190;

    ctx.fillStyle = "#0b2239";
    ctx.font = `800 33px ${fontFamily}`;
    ctx.fillText(`${U.tMain("prayerTitle")} — ${monthTitle}`, textAnchorX, hdrY + 56, maxHdrTextW);

    ctx.fillStyle = "#8a6116";
    ctx.font = `700 22px ${fontFamily}`;
    ctx.fillText(`${hijriRange}   •   ${U.tMain("jumuah")}: ${jumuahTime}`, textAnchorX, hdrY + 96, maxHdrTextW);

    ctx.fillStyle = "#475569";
    ctx.font = `600 18px ${fontFamily}`;
    ctx.fillText(`${U.tMain("footerAddress")}   •   norkultursenter.no`, textAnchorX, hdrY + 130, maxHdrTextW);

    // Table geometry — dynamically fills 100% of A4 height for 28/29/30/31-day months
    const tableX = 48;
    const tableW = W - 96; // 1144px
    const startY = 212;
    const bottomTableY = 1656;
    const daysInMonth = new Date(year, month, 0).getDate();
    const headerH = 52;
    const rowH = (bottomTableY - startY - headerH) / daysInMonth;

    // Columns (8 columns: Full Date DD.MM.YYYY + Islamic Occasion | Day | 6 times; sum = 1144px)
    const mpUi = getMonthlyTableUi(currentLang);
    const colWidths = [310, 132, 117, 117, 117, 117, 117, 117];
    const colTitles = [
      mpUi.colDate,
      mpUi.colDay,
      U.tMain("fajr"),
      U.tMain("sunriseLabel"),
      U.tMain("dhuhr"),
      U.tMain("asr"),
      U.tMain("maghrib"),
      U.tMain("isha")
    ];
    const colOrder = isRtl ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    const colX = [];
    let cx = tableX;
    colOrder.forEach((ci) => {
      colX[ci] = { x: cx, w: colWidths[ci] };
      cx += colWidths[ci];
    });

    // Light ink-saving table header row
    ctx.fillStyle = "#eef3f8";
    ctx.fillRect(tableX, startY, tableW, headerH);
    ctx.strokeStyle = "#cbd7e6";
    ctx.lineWidth = 1;
    ctx.strokeRect(tableX, startY, tableW, headerH);
    ctx.fillStyle = "#c99738";
    ctx.fillRect(tableX, startY + headerH - 3, tableW, 3);

    ctx.fillStyle = "#0b2239";
    ctx.font = `800 21px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    colTitles.forEach((lbl, ci) => {
      ctx.fillText(lbl, colX[ci].x + colX[ci].w / 2, startY + headerH / 2 - 1, colX[ci].w - 10);
    });

    // Data rows (Islamic occasions & Eids ONLY)
    for (let d = 1; d <= daysInMonth; d++) {
      const ry = startY + headerH + (d - 1) * rowH;
      const t = window.TawkitEngine.computeDay(year, month, d);
      const dt = new Date(year, month - 1, d);
      const isFri = dt.getDay() === 5;
      const iso = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const islHols = getIslamicHolidaysOnIso(iso);

      if (islHols.length) {
        ctx.fillStyle = "#e8f8f0";
      } else if (isFri) {
        ctx.fillStyle = "#fdf5e2";
      } else {
        ctx.fillStyle = (d % 2 === 0) ? "#f8fafc" : "#ffffff";
      }
      ctx.fillRect(tableX, ry, tableW, rowH);

      // Subtle vertical accent bar for Fridays or Islamic occasions
      if (islHols.length || isFri) {
        ctx.fillStyle = islHols.length ? "#059669" : "#c99738";
        ctx.fillRect(isRtl ? tableX + tableW - 5 : tableX, ry, 5, rowH);
      }

      ctx.strokeStyle = "#d4dee8";
      ctx.lineWidth = 1;
      ctx.strokeRect(tableX, ry, tableW, rowH);

      const wkDay = formatWeekdayName(year, month, d, currentLang);
      const dateText = `${String(d).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year}`;
      const safeDateLtr = `⁦${dateText}⁩`;
      const holSuffix = islHols.length ? ` • ${U.pickLang(islHols[0].names, currentLang)}` : "";
      const dateFull = safeDateLtr + holSuffix;
      const vals = [dateFull, wkDay, t.fajr, t.sunrise, t.dhuhr, t.asr, t.maghrib, t.isha];

      vals.forEach((val, ci) => {
        ctx.fillStyle = (ci === 0 && islHols.length) ? "#065f46" : "#0b2239";
        const fSize = ci === 0 ? 18 : (ci === 1 ? 18.5 : 20.5);
        ctx.font = `${(isFri || islHols.length) ? "800" : "600"} ${fSize}px ${fontFamily}`;
        if (ci === 0) {
          ctx.textAlign = isRtl ? "right" : "left";
          const padX = isRtl ? colX[ci].x + colX[ci].w - 13 : colX[ci].x + 13;
          ctx.fillText(val, padX, ry + rowH / 2, colX[ci].w - 24);
        } else {
          ctx.textAlign = "center";
          ctx.fillText(val, colX[ci].x + colX[ci].w / 2, ry + rowH / 2, colX[ci].w - 10);
        }
      });
    }

    // Crisp outer border around the table
    ctx.strokeStyle = "#0b2239";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(tableX, startY, tableW, bottomTableY - startY);

    // Footer
    const moonNote = HIJRI_MOON_NOTE[currentLang] || HIJRI_MOON_NOTE.nb;
    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#334155";
    ctx.font = `700 17px ${fontFamily}`;
    ctx.fillText(`${U.tMain("footerOrgName")}  •  ${U.tMain("sourceTawkit")}  •  https://norkultursenter.no`, W / 2, 1684);
    ctx.fillStyle = "#64748b";
    ctx.font = `600 14.5px ${fontFamily}`;
    ctx.fillText(`🌙 ${moonNote}`, W / 2, 1709);

    const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.94);
    const b64 = jpegDataUrl.split(",")[1];
    const binStr = atob(b64);
    const bytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
    return wrapJpegBytesAsA4PdfBlob(bytes, canvas.width, canvas.height);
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
        window.open(blobUrl, "_blank");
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
      ["btn-footer-monthly-plan", vis.prayerMonthlyBtn !== false]
    ];
    map.forEach(([id, show]) => {
      const el = document.getElementById(id);
      if (el) el.style.display = show ? "" : "none";
    });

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
      el.style.display = vis[sk] !== false ? "" : "none";
    });

    // Individual services across Quick Icons, Dropdown, Top Nav & Footer
    document.querySelectorAll("[data-vis-service]").forEach(el => {
      const k = el.getAttribute("data-vis-service");
      el.style.display = svcs[k] !== false ? "" : "none";
    });

    // Quick Icons Grid adaptive columns & container visibility
    const qiSec = document.getElementById("section-quick-icons");
    const qiGrid = document.getElementById("quick-icons-grid");
    if (qiSec && qiGrid) {
      const visQiCnt = Array.from(qiGrid.querySelectorAll(".quick-icon-btn")).filter(b => b.style.display !== "none").length;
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
      const iconRaw = (pl.icon === "images/icon-quran.svg" ? "images/icon-quran-book.png?v=11.54" : pl.icon) || "images/icon-about.png?v=11.54";
      return `
      <article class="pillar-card ${pl.goldTop ? "gold-top" : ""}">
        <div class="pillar-main-row">
          <div class="pillar-text-col" dir="auto">
            <h3 dir="auto">${U.escapeHtml(pTitle)}</h3>
            <p dir="auto">${U.escapeHtml(pDesc)}</p>
          </div>
          <div class="pillar-icon-badge">
            <img src="${safeImg(iconRaw, "images/icon-about.png?v=11.54")}" alt="" loading="lazy" />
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

  function queueDynamicGreetingTranslation(item, field, sourceText, targetLang) {
    if (!sourceText || targetLang === "ar") return;
    const cacheKey = `${targetLang}::${sourceText}`;
    if (_grRuntimeTransCache[cacheKey]) return;
    _grRuntimeTransCache[cacheKey] = "pending";
    const runner = (U && typeof U.translateOneLang === "function")
      ? U.translateOneLang(sourceText, "ar", targetLang).then(r => (r && r.ok ? r.text : ""))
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

    // Detect if stored value is untranslated Arabic copied into a non-Arabic language key
    const isUnTranslatedArabic = !isRtlLangCode(currentLang) && isArabicScriptText(rawVal);
    const isDuplicateOfArabic = currentLang !== "ar" && arVal && rawVal === arVal;

    if (rawVal && !isUnTranslatedArabic && !isDuplicateOfArabic) {
      return rawVal;
    }

    // 1. Check built-in multilingual seed by ID or Arabic text signature
    const seed = matchSeedByArabicContent(item);
    if (seed && seed[currentLang] && seed[currentLang][field]) {
      if (obj && typeof obj === "object") obj[currentLang] = seed[currentLang][field];
      return seed[currentLang][field];
    }

    // 2. Check runtime translation cache or trigger live translation for custom Arabic cards
    const srcForTrans = arVal || rawVal || U.pickLang(obj, "ar");
    if (srcForTrans && currentLang !== "ar") {
      const cached = _grRuntimeTransCache[`${currentLang}::${srcForTrans}`];
      if (cached && cached !== "pending") return cached;
      queueDynamicGreetingTranslation(item, field, srcForTrans, currentLang);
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

  function printGreetingById(id) {
    const item = (S.get().greetings || []).find(g => g && g.id === id);
    if (!item) return;
    const ui = getGreetingsUi();
    const gx = GREETINGS_EXTRA_9[currentLang] || GREETINGS_EXTRA_9.nb;
    const isCond = item.type === "condolence";
    const badge = isCond ? ui.badgeCo : ui.badgeGr;
    const titleStr = resolveGreetingField(item, "title");
    const msgStr = resolveGreetingField(item, "message");
    const safePhoto = U.safeMediaUrl ? U.safeMediaUrl(item.image, "images/greeting-eid.jpg") : (item.image || "images/greeting-eid.jpg");
    const directUrl = `${getSiteOriginUrl()}greetings.html?id=${encodeURIComponent(item.id || "")}`;
    const bodyHtml = `
      ${isCond ? `<div class="doc-a4-claim" style="text-align:center;font-size:12pt;font-weight:700;margin:0 0 10px;">${U.escapeHtml(gx.condLine)}</div>` : ""}
      <h1 style="font-size:15.5pt;margin:0 0 10px;color:#0b2239;">${U.escapeHtml(titleStr)}</h1>
      <div class="print-media-wrap">
        <img src="${U.escapeHtml(safePhoto)}" class="print-content-img" alt="${U.escapeHtml(titleStr)}" loading="eager" decoding="sync" />
        ${U.watermarkImgHtml(safePhoto, item.cleanWatermark)}
      </div>
      <div style="font-size:11pt;line-height:1.78;white-space:pre-line;color:#111;">${U.escapeHtml(msgStr)}</div>
    `;
    const html = buildPrintLayoutHtml({
      title: stripLeadingEmoji(ui.title),
      metaRightHtml: `<div><strong>${U.escapeHtml(stripLeadingEmoji(badge))}</strong></div><div dir="ltr">${U.escapeHtml(item.date || "")}</div>`,
      bodyHtml,
      directUrl
    });
    printOrMobilePdf(html, `NKS-Occasion-${item.date || "card"}.pdf`, stripLeadingEmoji(ui.title), { directUrl, shareTitle: titleStr });
  }

  async function shareGreetingCardPng(id) {
    const item = (S.get().greetings || []).find(g => g && g.id === id);
    if (!item) return;
    const ui = getGreetingsUi();
    const gx = GREETINGS_EXTRA_9[currentLang] || GREETINGS_EXTRA_9.nb;
    const isCond = item.type === "condolence";
    const isRtl = isRtlLangCode(currentLang);
    const badge = isCond ? ui.badgeCo : ui.badgeGr;
    const titleStr = resolveGreetingField(item, "title");
    const msgStr = resolveGreetingField(item, "message");
    const lowHay = `${titleStr} ${item.image || ""}`.toLowerCase();
    const isEid = !isCond && /eid|عيد|عید|ramadan|رمضان|id al/.test(lowHay);

    try {
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch {}
      }
      const W = 1080, H = 1080;
      const cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      const ctx = cv.getContext("2d");
      ctx.direction = isRtl ? "rtl" : "ltr";

      // 1. Tailored rich ceremonial background per occasion type
      const bg = ctx.createLinearGradient(0, 0, W, H);
      if (isCond) {
        bg.addColorStop(0, "#0f1e30");
        bg.addColorStop(0.55, "#192d45");
        bg.addColorStop(1, "#0b1624");
      } else if (isEid) {
        bg.addColorStop(0, "#091d33");
        bg.addColorStop(0.5, "#12345a");
        bg.addColorStop(1, "#081729");
      } else {
        bg.addColorStop(0, "#fffdf7");
        bg.addColorStop(0.52, "#fbf1d8");
        bg.addColorStop(1, "#f4e1b4");
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const isDarkCard = isCond || isEid;
      const goldGrad = ctx.createLinearGradient(40, 40, W - 40, H - 40);
      goldGrad.addColorStop(0, "#b07d18");
      goldGrad.addColorStop(0.35, "#fae49a");
      goldGrad.addColorStop(0.68, "#d49f2a");
      goldGrad.addColorStop(1, "#9a6b12");
      const frameStroke = isCond ? "#94a3b8" : goldGrad;

      // 2. Double Andalusian ornamental frame + 4 corner 8-point stars
      ctx.strokeStyle = frameStroke;
      ctx.lineWidth = 6;
      ctx.strokeRect(36, 36, W - 72, H - 72);
      ctx.lineWidth = 2;
      ctx.strokeRect(52, 52, W - 104, H - 104);

      const drawStar = (sx, sy, rOut, rIn, col) => {
        ctx.save();
        ctx.beginPath();
        for (let k = 0; k < 16; k++) {
          const ang = (k * Math.PI) / 8 - Math.PI / 2;
          const r = k % 2 === 0 ? rOut : rIn;
          const px = sx + r * Math.cos(ang), py = sy + r * Math.sin(ang);
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = col;
        ctx.fill();
        ctx.restore();
      };
      const starCol = isCond ? "rgba(203, 213, 225, 0.35)" : "rgba(212, 159, 42, 0.55)";
      [[86, 86], [W - 86, 86], [86, H - 86], [W - 86, H - 86]].forEach(([sx, sy]) => drawStar(sx, sy, 20, 9, starCol));

      // 3. Center Logo + Brand Header
      const logoIm = await loadImgForPdfCanvas("images/logo-main.png?v=11.54");
      if (logoIm) {
        ctx.drawImage(logoIm, W / 2 - 58, 86, 116, 116);
      }
      const dispFam = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
      const bodyFam = isRtl ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif';
      const heriFam = '"Amiri", "IBM Plex Sans Arabic", Georgia, serif';

      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillStyle = isDarkCard ? "#f5d787" : "#7a520b";
      ctx.font = `700 28px ${dispFam}`;
      ctx.fillText(U.tMain("brandName") || "Nor Kultursenter Harstad", W / 2, 218);

      // 4. Occasion Pill Badge
      const pillTxt = stripLeadingEmoji(badge);
      ctx.font = `800 26px ${dispFam}`;
      const pw = Math.min(540, Math.max(220, ctx.measureText(pillTxt).width + 64));
      const px0 = (W - pw) / 2, py0 = 270;
      ctx.fillStyle = isCond ? "rgba(148, 163, 184, 0.22)" : (isEid ? "rgba(250, 228, 154, 0.18)" : "#0b2239");
      ctx.beginPath();
      ctx.roundRect(px0, py0, pw, 54, 27);
      ctx.fill();
      ctx.strokeStyle = isCond ? "#cbd5e1" : "#d9aa42";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = isCond ? "#f8fafc" : "#fae49a";
      ctx.fillText(pillTxt, W / 2, py0 + 12);

      // Optional dignified Arabic/localized condolence line
      let curY = 354;
      if (isCond) {
        ctx.fillStyle = "#e2e8f0";
        ctx.font = `700 34px ${heriFam}`;
        ctx.fillText(gx.condLine, W / 2, curY);
        curY += 62;
      }

      // 5. Occasion Title
      ctx.fillStyle = isDarkCard ? "#ffffff" : "#0b2239";
      ctx.font = `800 44px ${dispFam}`;
      const tLines = wrapCanvasLines(ctx, titleStr, W - 180, 3);
      tLines.forEach((l) => {
        ctx.fillText(l, W / 2, curY);
        curY += 58;
      });

      // Ornamental Divider
      curY += 12;
      ctx.fillStyle = isCond ? "#94a3b8" : "#d49f2a";
      ctx.fillRect(W / 2 - 140, curY, 280, 4);
      curY += 34;

      // 6. Message Body
      ctx.fillStyle = isDarkCard ? "#e2e8f0" : "#2d3a4b";
      ctx.font = `500 32px ${isRtl ? heriFam : bodyFam}`;
      const mLines = wrapCanvasLines(ctx, msgStr, W - 180, 8);
      mLines.forEach((l) => {
        ctx.fillText(l, W / 2, curY);
        curY += 48;
      });

      // 7. Footer bar (Date + norkultursenter.no)
      ctx.fillStyle = isCond ? "rgba(203, 213, 225, 0.25)" : "rgba(184, 134, 40, 0.3)";
      ctx.fillRect(110, H - 150, W - 220, 2);
      ctx.fillStyle = isDarkCard ? "#cbd5e1" : "#6b5a3c";
      ctx.font = `700 24px ${bodyFam}`;
      const footTxt = `${item.date ? item.date + "  •  " : ""}norkultursenter.no`;
      ctx.fillText(footTxt, W / 2, H - 126);

      const blob = await new Promise((res) => cv.toBlob(res, "image/png"));
      if (!blob) return;
      const fname = `NKS-Harstad-${isCond ? "Condolence" : "Greeting"}-${item.date || "card"}.png`;
      let shared = false;
      try {
        if (typeof File !== "undefined" && navigator.share && navigator.canShare) {
          const fObj = new File([blob], fname, { type: "image/png" });
          if (navigator.canShare({ files: [fObj] })) {
            await navigator.share({ files: [fObj], title: titleStr, text: `${titleStr}
${msgStr}
https://norkultursenter.no/` });
            shared = true;
          }
        }
      } catch (err) {
        if (err && err.name === "AbortError") shared = true;
      }
      if (!shared) {
        const u = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = u;
        a.download = fname;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(u), 5000);
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(gx.pngDone, "success", 3600);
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
            <span class="occasion-date date-with-ico"><img src="images/icon-calendar.png?v=11.54" class="date-ico-inline" alt="" width="15" height="15" loading="lazy" /><span>${U.escapeHtml(item.date || "")}</span></span>
            <div class="occasion-card-actions">
              <button type="button" class="btn-occasion-print" data-gr-print="${U.escapeHtml(item.id)}" title="${U.escapeHtml(gx.printTitle)}" aria-label="${U.escapeHtml(gx.printTitle)}">${U.escapeHtml(gx.printBtn)}</button>
              <button type="button" class="btn-occasion-png" data-gr-png="${U.escapeHtml(item.id)}" title="${U.escapeHtml(gx.pngTitle)}" aria-label="${U.escapeHtml(gx.pngTitle)}">${U.escapeHtml(gx.pngBtn)}</button>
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
      homeGrid.innerHTML = filtered.length
        ? filtered.slice(0, 3).map(buildGreetingCardHtml).join("")
        : `<div class="alert-box alert-info" style="grid-column:1/-1;text-align:center;">${U.escapeHtml(gx.empty)}</div>`;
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
  function getHarstadNowParts() {
    const now = new Date();
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Oslo",
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit",
        hour12: false
      });
      const parts = {};
      fmt.formatToParts(now).forEach(p => { parts[p.type] = p.value; });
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

  const HOLIDAYS_UI = {
    nb: {
      btnMini: "Offentlige helligdager",
      modalTitle: "🗓️ Helligdager, høytider & skoleruta i Norge",
      todayNo: "🇳🇴 Helligdag i dag:",
      todayEid: "🕌 Høytid i dag:",
      todayIsl: "🌙 Islamsk merkedag:",
      todaySch: "🏫 Skoleruta i dag:",
      nextPrefix: "⏳ Neste:",
      todayBadge: "🎉 I dag!",
      tomorrow: "I morgen",
      inDays: (n) => `Om ${n} dager`,
      passed: "Passert",
      filterAll: "Alle",
      filterNo: "🇳🇴 Offentlige helligdager (Norge)",
      filterIsl: "🌙 Islamske høytider",
      filterSch: "🏫 Skoleruta & skoleferier",
      autoLbl: "Automatisk",
      upcomingOnly: "⏳ Kun kommende",
      yearDividerLbl: (y, cnt) => `📅 År ${y} (${cnt})`,
      colDate: "Dato",
      colDay: "Dag",
      colName: "Helligdag / Høytid / Skoleruta",
      colType: "Kategori",
      colStatus: "Status",
      tagNo: "🇳🇴 Offentlig fridag",
      tagEid: "🕌 Islamsk høytid",
      tagIsl: "🌙 Merkedag",
      tagSch: "🏫 Skoleruta",
      legalTip: "⚖️ Trossamfunnsloven § 18 (Rett til fri): Arbeidstakere og elever som ikke tilhører Den norske kirke har rett til inntil 2 fridager per år ved egne religiøse høytider (som Id al-Fitr og Id al-Adha), ved varsel minst 14 dager i forveien.",
      moonNote: "🌙 Islamske datoer er beregnet etter Umm al-Qura-kalenderen og kan variere med ±1 dag ved måneobservasjon.",
      schoolNote: "🏫 Skolestart og skoleferier følger standard norsk skolerute for Harstad / Troms (vinterferie uke 9, høstferie uke 40) og kan variere med noen dager mellom kommuner og planleggingsdager."
    },
    en: {
      btnMini: "Public Holidays",
      modalTitle: "🗓️ Norwegian Public Holidays, School Calendar & Eids",
      todayNo: "🇳🇴 Public Holiday:",
      todayEid: "🕌 Eid Mubarak:",
      todayIsl: "🌙 Islamic Occasion:",
      todaySch: "🏫 School Calendar:",
      nextPrefix: "⏳ Next:",
      todayBadge: "🎉 Today!",
      tomorrow: "Tomorrow",
      inDays: (n) => `In ${n} days`,
      passed: "Passed",
      filterAll: "All",
      filterNo: "🇳🇴 Public Holidays (Norway)",
      filterIsl: "🌙 Islamic Eids & Occasions",
      filterSch: "🏫 School Start & Holidays",
      autoLbl: "Auto",
      upcomingOnly: "⏳ Upcoming Only",
      yearDividerLbl: (y, cnt) => `📅 Year ${y} (${cnt})`,
      colDate: "Date",
      colDay: "Day",
      colName: "Holiday / School Date",
      colType: "Category",
      colStatus: "Status",
      tagNo: "🇳🇴 Public Holiday",
      tagEid: "🕌 Islamic Eid",
      tagIsl: "🌙 Islamic Day",
      tagSch: "🏫 School Calendar",
      legalTip: "⚖️ Norwegian Religious Communities Act § 18: Employees and students outside the Church of Norway are entitled to up to 2 days off per year for their own religious holidays (such as Eid al-Fitr & Eid al-Adha) with at least 14 days' notice.",
      moonNote: "🌙 Islamic dates follow the Umm al-Qura calendar and may shift by ±1 day depending on moon sighting.",
      schoolNote: "🏫 School start and holiday dates follow the standard Harstad / Troms school calendar (winter break week 9, autumn break week 40) and may vary slightly by municipality or planning days."
    },
    ar: {
      btnMini: "العطلات الرسمية",
      modalTitle: "🗓️ العطلات الرسمية والأعياد والتقويم المدرسي في النرويج",
      todayNo: "🇳🇴 عطلة رسمية اليوم:",
      todayEid: "🕌 عيد مبارك اليوم:",
      todayIsl: "🌙 مناسبة إسلامية اليوم:",
      todaySch: "🏫 التقويم المدرسي اليوم:",
      nextPrefix: "⏳ القادمة:",
      todayBadge: "🎉 اليوم!",
      tomorrow: "غداً",
      inDays: (n) => n === 2 ? "بعد يومين" : (n >= 3 && n <= 10 ? `بعد ${n} أيام` : `بعد ${n} يوماً`),
      passed: "مضى",
      filterAll: "الكل",
      filterNo: "🇳🇴 العطلات الرسمية في النرويج",
      filterIsl: "🌙 الأعياد والمناسبات الإسلامية",
      filterSch: "🏫 الدراسة والعطل المدرسية",
      autoLbl: "تلقائي",
      upcomingOnly: "⏳ القادمة فقط",
      yearDividerLbl: (y, cnt) => `📅 عام ${y} (${cnt})`,
      colDate: "التاريخ",
      colDay: "اليوم",
      colName: "العطلة / المناسبة / المدرسة",
      colType: "التصنيف",
      colStatus: "الحالة",
      tagNo: "🇳🇴 عطلة رسمية",
      tagEid: "🕌 عيد إسلامي",
      tagIsl: "🌙 مناسبة إسلامية",
      tagSch: "🏫 التقويم المدرسي",
      legalTip: "⚖️ حق الإجازة في الأعياد الدينية في النرويج (Trossamfunnsloven § 18): يحق للموظفين والطلاب المسلمين في النرويج الحصول على يومي إجازة سنوياً في أعيادهم الدينية (مثل عيد الفطر وعيد الأضحى) بشرط إشعار جهة العمل أو المدرسة قبل 14 يوماً على الأقل.",
      moonNote: "🌙 التواريخ الإسلامية محسوبة وفق تقويم أم القرى وقد تختلف بمقدار ±1 يوم حسب ثبوت رؤية الهلال.",
      schoolNote: "🏫 تواريخ بداية الدراسة وبداية العطل المدرسية محسوبة وفق التقويم المدرسي القياسي لبلدية هارستاد ومقاطعة ترومس (العطلة الشتوية الأسبوع 9، والعطلة الخريفية الأسبوع 40)، وقد تختلف بفارق أيام قليلة حسب البلدية أو أيام التخطيط المدرسي."
    },
    ur: {
      btnMini: "سرکاری تعطیلات",
      modalTitle: "🗓️ ناروے کی سرکاری تعطیلات، اسکول کیلنڈر اور عیدیں",
      todayNo: "🇳🇴 آج سرکاری تعطیل:",
      todayEid: "🕌 عید مبارک:",
      todayIsl: "🌙 اسلامی موقع:",
      todaySch: "🏫 اسکول کیلنڈر:",
      nextPrefix: "⏳ آئندہ:",
      todayBadge: "🎉 آج!",
      tomorrow: "کل",
      inDays: (n) => `${n} دن بعد`,
      passed: "گزر چکا",
      filterAll: "سب",
      filterNo: "🇳🇴 ناروے کی سرکاری تعطیلات",
      filterIsl: "🌙 اسلامی عیدیں اور مواقع",
      filterSch: "🏫 اسکول اور تعطیلات",
      autoLbl: "خودکار",
      upcomingOnly: "⏳ صرف آئندہ",
      yearDividerLbl: (y, cnt) => `📅 سال ${y} (${cnt})`,
      colDate: "تاریخ",
      colDay: "دن",
      colName: "تعطیل / موقع / اسکول",
      colType: "قسم",
      colStatus: "حیثیت",
      tagNo: "🇳🇴 سرکاری تعطیل",
      tagEid: "🕌 اسلامی عید",
      tagIsl: "🌙 اسلامی دن",
      tagSch: "🏫 اسکول کیلنڈر",
      legalTip: "⚖️ ناروے کا قانون (Trossamfunnsloven § 18): ملازمین اور طلبہ کو اپنے مذہبی تہواروں (عید الفطر اور عید الاضحیٰ) پر سال میں 2 دن کی چھٹی کا قانونی حق حاصل ہے (کم از کم 14 دن پہلے اطلاع کے ساتھ)۔",
      moonNote: "🌙 اسلامی تاریخیں ام القریٰ کیلنڈر کے مطابق ہیں اور چاند نظر آنے کے مطابق ±1 دن کا فرق ہو سکتا ہے۔",
      schoolNote: "🏫 اسکول کے آغاز اور تعطیلات کی تاریخیں ہارسٹاڈ / ٹرومس کے معیاری اسکول کیلنڈر کے مطابق ہیں اور میونسپلٹی کے حساب سے معمولی فرق ہو سکتا ہے۔"
    },
    fa: {
      btnMini: "رخصتی‌های رسمی",
      modalTitle: "🗓️ رخصتی‌های رسمی ناروی، تقویم مکتب و اعیاد اسلامی",
      todayNo: "🇳🇴 امروز رخصتی رسمی است:",
      todayEid: "🕌 عید مبارک امروز:",
      todayIsl: "🌙 مناسبت اسلامی امروز:",
      todaySch: "🏫 تقویم مکتب امروز:",
      nextPrefix: "⏳ بعدی:",
      todayBadge: "🎉 امروز!",
      tomorrow: "فردا",
      inDays: (n) => `تا ${n} روز دیگر`,
      passed: "گذشته",
      filterAll: "همه",
      filterNo: "🇳🇴 رخصتی‌های رسمی ناروی",
      filterIsl: "🌙 اعیاد و مناسبت‌های اسلامی",
      filterSch: "🏫 شروع و رخصتی‌های مکاتب",
      autoLbl: "خودکار",
      upcomingOnly: "⏳ فقط آینده",
      yearDividerLbl: (y, cnt) => `📅 سال ${y} (${cnt})`,
      colDate: "تاریخ",
      colDay: "روز",
      colName: "رخصتی / مناسبت / مکتب",
      colType: "دسته",
      colStatus: "وضعیت",
      tagNo: "🇳🇴 رخصتی رسمی",
      tagEid: "🕌 عید اسلامی",
      tagIsl: "🌙 مناسبت اسلامی",
      tagSch: "🏫 تقویم مکتب",
      legalTip: "⚖️ قانون ناروی (Trossamfunnsloven § 18): کارمندان و شاگردان مسلمان حق قانونی دارند سالانه تا ۲ روز برای اعیاد دینی خود (عید فطر و عید قربان) با اطلاع‌دهی حداقل ۱۴ روز قبل رخصتی بگیرند.",
      moonNote: "🌙 تاریخ‌های اسلامی مطابق تقویم ام‌القری محاسبه شده و ممکن است با رؤیت هلال ±۱ روز تفاوت داشته باشد.",
      schoolNote: "🏫 تاریخ‌های شروع و رخصتی مکاتب مطابق تقویم معیاری هارستاد / ترومس (رخصتی زمستانی هفته ۹، رخصتی خزانی هفته ۴۰) است."
    },
    ps: {
      btnMini: "رسمي رخصتۍ",
      modalTitle: "🗓️ د ناروې رسمي رخصتۍ، د ښوونځیو تقویم او اخترونه",
      todayNo: "🇳🇴 نن رسمي رخصتي ده:",
      todayEid: "🕌 اختر مو مبارک:",
      todayIsl: "🌙 اسلامي مناسبت:",
      todaySch: "🏫 د ښوونځي تقویم:",
      nextPrefix: "⏳ راتلونکې:",
      todayBadge: "🎉 نن!",
      tomorrow: "سبا",
      inDays: (n) => `${n} ورځې وروسته`,
      passed: "تېر شوی",
      filterAll: "ټول",
      filterNo: "🇳🇴 د ناروې رسمي رخصتۍ",
      filterIsl: "🌙 اسلامي اخترونه او ورځې",
      filterSch: "🏫 ښوونځی او رخصتۍ",
      autoLbl: "اتومات",
      upcomingOnly: "⏳ یوازې راتلونکې",
      yearDividerLbl: (y, cnt) => `📅 کال ${y} (${cnt})`,
      colDate: "نېټه",
      colDay: "ورځ",
      colName: "رخصتي / مناسبت / ښوونځی",
      colType: "کټګوري",
      colStatus: "حالت",
      tagNo: "🇳🇴 رسمي رخصتي",
      tagEid: "🕌 اسلامي اختر",
      tagIsl: "🌙 اسلامي ورځ",
      tagSch: "🏫 د ښوونځي تقویم",
      legalTip: "⚖️ د ناروې قانون (Trossamfunnsloven § 18): مسلمان کارکوونکي او زده‌کوونکي قانوني حق لري چې په کال کې تر ۲ ورځو پورې د خپلو اخترونو (کوچنی او لوی اختر) لپاره رخصتي واخلي (لږ تر لږه ۱۴ ورځې مخکې خبر ورکول).",
      moonNote: "🌙 اسلامي نېټې د ام‌القری تقویم له مخې دي او د میاشتې لیدو پر بنسټ ±۱ ورځ توپیر کولی شي.",
      schoolNote: "🏫 د ښوونځي پیل او رخصتۍ د هارسټاد / ترومس د معیاري تقویم (د ژمي رخصتي ۹مه اونۍ، د مني رخصتي ۴۰مه اونۍ) له مخې دي."
    },
    so: {
      btnMini: "Maalmaha Fasaxa",
      modalTitle: "🗓️ Fasaxyada Norway, Dugsiyada & Ciidaha",
      todayNo: "🇳🇴 Maalin fasax ah:",
      todayEid: "🕌 Ciid Mubarak:",
      todayIsl: "🌙 Maalin Islaami ah:",
      todaySch: "🏫 Jadwalka Dugsiga:",
      nextPrefix: "⏳ Xiga:",
      todayBadge: "🎉 Maanta!",
      tomorrow: "Berri",
      inDays: (n) => `${n} maalmood kadib`,
      passed: "Dhammaaday",
      filterAll: "Dhammaan",
      filterNo: "🇳🇴 Fasaxyada Rasmiga ah (Norway)",
      filterIsl: "🌙 Ciidaha & Maalmaha Islaamka",
      filterSch: "🏫 Dugsiyada & Fasaxyada Dugsiga",
      autoLbl: "Toos",
      upcomingOnly: "⏳ Kuwa soo socda",
      yearDividerLbl: (y, cnt) => `📅 Sannadka ${y} (${cnt})`,
      colDate: "Taariikhda",
      colDay: "Maalinta",
      colName: "Fasaxa / Dugsiga",
      colType: "Nooca",
      colStatus: "Xaaladda",
      tagNo: "🇳🇴 Fasax Rasmi ah",
      tagEid: "🕌 Ciid Islaami ah",
      tagIsl: "🌙 Maalin Islaami ah",
      tagSch: "🏫 Jadwalka Dugsiga",
      legalTip: "⚖️ Sharciga Norway (Trossamfunnsloven § 18): Shaqaalaha iyo ardayda Muslimiinta waxay xaq u leeyihiin ilaa 2 maalmood oo fasax ah sannadkii maalmaha Ciidda (iyadoo la ogeysiinayo ugu yaraan 14 maalmood ka hor).",
      moonNote: "🌙 Taariikhaha Islaamku waxay ku xiran yihiin aragga bisha (±1 maalin).",
      schoolNote: "🏫 Taariikhaha dugsigu waxay raacaan jadwalka Harstad / Troms waxayna ku kala duwanaan karaan dhowr maalmood degmooyinka."
    },
    tr: {
      btnMini: "Resmi Tatiller",
      modalTitle: "🗓️ Norveç Resmi Tatilleri, Okul Takvimi & Bayramlar",
      todayNo: "🇳🇴 Bugün Resmi Tatil:",
      todayEid: "🕌 Bayramınız Mübarek:",
      todayIsl: "🌙 Dini Gün:",
      todaySch: "🏫 Okul Takvimi:",
      nextPrefix: "⏳ Sıradaki:",
      todayBadge: "🎉 Bugün!",
      tomorrow: "Yarın",
      inDays: (n) => `${n} gün sonra`,
      passed: "Geçti",
      filterAll: "Tümü",
      filterNo: "🇳🇴 Norveç Resmi Tatilleri",
      filterIsl: "🌙 İslami Bayramlar & Günler",
      filterSch: "🏫 Okul Başlangıcı & Tatilleri",
      autoLbl: "Otomatik",
      upcomingOnly: "⏳ Sadece Yaklaşanlar",
      yearDividerLbl: (y, cnt) => `📅 ${y} Yılı (${cnt})`,
      colDate: "Tarih",
      colDay: "Gün",
      colName: "Tatil / Okul Günü",
      colType: "Kategori",
      colStatus: "Durum",
      tagNo: "🇳🇴 Resmi Tatil",
      tagEid: "🕌 Dini Bayram",
      tagIsl: "🌙 Mübarek Gün",
      tagSch: "🏫 Okul Takvimi",
      legalTip: "⚖️ Norveç Dini Topluluklar Yasası § 18: Çalışanlar ve öğrenciler kendi dini bayramlarında (Ramazan ve Kurban Bayramı) en az 14 gün önceden bildirmek şartıyla yılda 2 güne kadar izin hakkına sahiptir.",
      moonNote: "🌙 Dini günler hilal görülmesine göre ±1 gün değişiklik gösterebilir.",
      schoolNote: "🏫 Okul başlangıç ve tatil tarihleri Harstad / Troms standart okul takvimine (kış tatili 9. hafta, sonbahar tatili 40. hafta) göredir; belediyelere göre birkaç gün değişebilir."
    },
    ku: {
      btnMini: "Betlaneyên Fermî",
      modalTitle: "🗓️ Betlaneyên Norwêcê, Salnameya Dibistanê û Cejn",
      todayNo: "🇳🇴 Îro Betlane ye:",
      todayEid: "🕌 Cejna we Pîroz be:",
      todayIsl: "🌙 Roja Îslamî:",
      todaySch: "🏫 Salnameya Dibistanê:",
      nextPrefix: "⏳ Ya Bê:",
      todayBadge: "🎉 Îro!",
      tomorrow: "Sibê",
      inDays: (n) => `Piştî ${n} rojan`,
      passed: "Derbas bû",
      filterAll: "Hemû",
      filterNo: "🇳🇴 Betlaneyên Fermî (Norwêc)",
      filterIsl: "🌙 Cejn û Rojên Îslamî",
      filterSch: "🏫 Dibistan û Betlaneyên Dibistanê",
      autoLbl: "Xweber",
      upcomingOnly: "⏳ Tenê Yên Bê",
      yearDividerLbl: (y, cnt) => `📅 Sala ${y} (${cnt})`,
      colDate: "Dîrok",
      colDay: "Roj",
      colName: "Betlane / Dibistan",
      colType: "Beş",
      colStatus: "Rewş",
      tagNo: "🇳🇴 Betlaneya Fermî",
      tagEid: "🕌 Cejna Îslamî",
      tagIsl: "🌙 Roja Îslamî",
      tagSch: "🏫 Salnameya Dibistanê",
      legalTip: "⚖️ Qanûna Norwêcê (Trossamfunnsloven § 18): Karker û xwendekarên misilman mafê heta 2 rojên betlaneyê di salê de di cejnên xwe yên olî de hene (bi agahdarkirina herî kêm 14 roj berê).",
      moonNote: "🌙 Dîrokên Îslamî li gorî dîtina heyvê dikarin ±1 roj biguherin.",
      schoolNote: "🏫 Dîrokên destpêka dibistanê û betlaneyan li gorî salnameya Harstad / Troms ne û dibe ku li gorî şaredariyan çend rojan biguherin."
    }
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

  function renderPrayerHolidayBar(force) {
    const bar = document.getElementById("prayer-holiday-bar");
    const statusEl = document.getElementById("prayer-holiday-status");
    const btnLbl = document.getElementById("lbl-open-holidays");
    if (!bar || !statusEl) return;

    const todayIso = getTodayHarstadISO();
    const off = getHijriOffsetDays();
    const hvSig = JSON.stringify((S.get().visibility && S.get().visibility.holidays) || {});
    const key = `${todayIso}::${currentLang}::${off}::${hvSig}`;
    if (!force && _lastHolidayBarKey === key) return;
    _lastHolidayBarKey = key;

    const ui = getHolidaysUi();
    if (btnLbl) btnLbl.textContent = ui.btnMini;

    const todayList = getHolidaysOnIso(todayIso);
    bar.classList.remove("is-today-no", "is-today-eid", "is-today-sch");

    if (todayList.length) {
      const hasEid = todayList.some(h => h.kind === "eid" || h.kind === "islamic");
      const hasNo = todayList.some(h => h.kind === "norway");
      const hasSch = todayList.some(h => h.kind === "school");
      bar.classList.add(hasEid ? "is-today-eid" : (hasNo ? "is-today-no" : (hasSch ? "is-today-sch" : "is-today-no")));
      statusEl.innerHTML = todayList.map(h => {
        const prefix = h.kind === "norway" ? ui.todayNo : (h.kind === "eid" ? ui.todayEid : (h.kind === "school" ? ui.todaySch : ui.todayIsl));
        return `<div class="prayer-holiday-today-badge"><span>${U.escapeHtml(prefix)}</span> <span>${U.escapeHtml(formatHolidayDisplayName(h, currentLang))}</span></div>`;
      }).join("");
    } else {
      const nextH = getNextUpcomingHoliday(todayIso);
      if (nextH) {
        const daysLeft = diffIsoDays(todayIso, nextH.iso);
        const countdownTxt = daysLeft === 1 ? ui.tomorrow : ui.inDays(daysLeft);
        const NO_FLAG_SVG = '<svg class="no-flag-svg" viewBox="0 0 22 16" width="16" height="12" aria-hidden="true" focusable="false"><rect width="22" height="16" rx="2" fill="#ba0c2f"/><rect x="6" width="4" height="16" fill="#fff"/><rect y="6" width="22" height="4" fill="#fff"/><rect x="7" width="2" height="16" fill="#00205b"/><rect y="7" width="22" height="2" fill="#00205b"/></svg>';
        const icon = nextH.kind === "norway" ? NO_FLAG_SVG : (nextH.kind === "eid" ? "🕌" : (nextH.kind === "school" ? "🏫" : "🌙"));
        statusEl.innerHTML = `<span class="prayer-holiday-next-hint">${U.escapeHtml(ui.nextPrefix)} ${icon} <strong>${U.escapeHtml(U.pickLang(nextH.names, currentLang))}</strong> (${U.escapeHtml(formatHolidayShortDate(nextH.iso, currentLang))} • ${U.escapeHtml(countdownTxt)})</span>`;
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

  function renderHolidaysModal() {
    const titleEl = document.getElementById("holidays-modal-title");
    const yearSel = document.getElementById("holidays-year-select");
    const body = document.getElementById("holidays-modal-body");
    if (!body) return;

    const ui = getHolidaysUi();
    const todayIso = getTodayHarstadISO();
    const curYear = parseInt(todayIso.slice(0, 4), 10);
    const smartYears = getSmartHolidayYears(todayIso);

    if (!holidaysModalYear) holidaysModalYear = "auto";
    const isAuto = holidaysModalYear === "auto";
    const activeYears = isAuto ? smartYears : [Number(holidaysModalYear) || curYear];
    const spanLabel = activeYears.length > 1
      ? `${activeYears[0]} – ${activeYears[activeYears.length - 1]}`
      : String(activeYears[0]);

    if (titleEl) titleEl.textContent = `${stripLeadingEmoji(ui.modalTitle)} (${spanLabel})`;

    if (yearSel) {
      const minY = Math.min(2024, curYear - 1);
      const maxY = Math.max(2035, curYear + 5);
      const smartSpan = smartYears.length > 1 ? `${smartYears[0]} – ${smartYears[1]}` : String(smartYears[0]);
      const opts = [
        `<option value="auto" ${isAuto ? "selected" : ""}>✨ ${smartSpan} (${U.escapeHtml(ui.autoLbl)})</option>`
      ];
      for (let y = minY; y <= maxY; y++) {
        opts.push(`<option value="${y}" ${!isAuto && y === activeYears[0] ? "selected" : ""}>${y}</option>`);
      }
      yearSel.innerHTML = opts.join("");
    }

    const allItems = [];
    activeYears.forEach(y => {
      getAllHolidaysForYear(y).forEach(item => allItems.push({ ...item, _year: y }));
    });

    const catFiltered = allItems.filter(h => {
      if (holidaysFilter === "norway") return h.kind === "norway";
      if (holidaysFilter === "islamic") return h.kind === "eid" || h.kind === "islamic";
      if (holidaysFilter === "school") return h.kind === "school";
      return true;
    });

    const filtered = holidaysUpcomingOnly
      ? catFiltered.filter(h => h.iso >= todayIso)
      : catFiltered;

    const todayHits = getHolidaysOnIso(todayIso);
    const nextOverall = getNextUpcomingHoliday(todayIso);

    let highlightBanner = "";
    if (todayHits.length) {
      highlightBanner = `
        <div class="alert-box alert-success" style="font-size:0.9rem;font-weight:700;">
          🎉 ${todayHits.map(h => `${h.kind === "norway" ? ui.todayNo : (h.kind === "eid" ? ui.todayEid : (h.kind === "school" ? ui.todaySch : ui.todayIsl))} <strong>${U.escapeHtml(formatHolidayDisplayName(h, currentLang))}</strong>`).join(" • ")}
        </div>`;
    } else if (nextOverall) {
      const dLeft = diffIsoDays(todayIso, nextOverall.iso);
      const dTxt = dLeft === 1 ? ui.tomorrow : ui.inDays(dLeft);
      highlightBanner = `
        <div class="alert-box alert-info" style="font-size:0.88rem;">
          ${U.escapeHtml(ui.nextPrefix)} <strong>${U.escapeHtml(formatHolidayDisplayName(nextOverall, currentLang))}</strong> — ${U.escapeHtml(formatHolidayWeekday(nextOverall.iso, currentLang))}, ${U.escapeHtml(formatHolidayShortDate(nextOverall.iso, currentLang))} ${nextOverall.iso.slice(0, 4)} (<strong>${U.escapeHtml(dTxt)}</strong>)
        </div>`;
    }

    const countBase = holidaysUpcomingOnly ? allItems.filter(h => h.iso >= todayIso) : allItems;
    const noCount = countBase.filter(h => h.kind === "norway").length;
    const islCount = countBase.filter(h => h.kind === "eid" || h.kind === "islamic").length;
    const schCount = countBase.filter(h => h.kind === "school").length;

    const filterPillsHtml = `
      <div class="filter-pills" id="holidays-filter-pills" style="margin-bottom:12px;">
        <button type="button" class="filter-pill ${holidaysFilter === "all" ? "active" : ""}" data-hol-filter="all">${U.escapeHtml(ui.filterAll)} (${countBase.length})</button>
        <button type="button" class="filter-pill ${holidaysFilter === "norway" ? "active" : ""}" data-hol-filter="norway">${U.escapeHtml(ui.filterNo)} (${noCount})</button>
        <button type="button" class="filter-pill ${holidaysFilter === "school" ? "active" : ""}" data-hol-filter="school">${U.escapeHtml(ui.filterSch)} (${schCount})</button>
        <button type="button" class="filter-pill ${holidaysFilter === "islamic" ? "active" : ""}" data-hol-filter="islamic">${U.escapeHtml(ui.filterIsl)} (${islCount})</button>
        <button type="button" class="filter-pill hol-toggle-upcoming ${holidaysUpcomingOnly ? "active" : ""}" id="btn-hol-toggle-upcoming">${U.escapeHtml(ui.upcomingOnly)}</button>
      </div>`;

    const nextInViewIso = (filtered.find(h => h.iso > todayIso) || {}).iso || "";
    const showYearDividers = activeYears.length > 1;
    const yearCounts = {};
    filtered.forEach(h => { yearCounts[h._year] = (yearCounts[h._year] || 0) + 1; });

    let lastDividerYear = null;
    const rowsHtmlParts = [];
    filtered.forEach(h => {
      if (showYearDividers && h._year !== lastDividerYear) {
        lastDividerYear = h._year;
        rowsHtmlParts.push(`
          <tr class="hol-year-divider">
            <td colspan="5">${U.escapeHtml(ui.yearDividerLbl(h._year, yearCounts[h._year] || 0))}</td>
          </tr>`);
      }
      const diff = diffIsoDays(todayIso, h.iso);
      const isToday = diff === 0;
      const isPast = diff < 0;
      const isNext = !isToday && h.iso === nextInViewIso;
      const rowCls = isToday ? "hol-row-today" : (isNext ? "hol-row-next" : (isPast ? "hol-row-past" : ""));
      const tagHtml = h.kind === "norway"
        ? `<span class="hol-badge-no">${U.escapeHtml(ui.tagNo)}</span>`
        : (h.kind === "eid"
            ? `<span class="hol-badge-eid">${U.escapeHtml(ui.tagEid)}</span>`
            : (h.kind === "school"
                ? `<span class="hol-badge-sch">${U.escapeHtml(ui.tagSch)}</span>`
                : `<span class="hol-badge-isl">${U.escapeHtml(ui.tagIsl)}</span>`));
      const statusTxt = isToday
        ? `<span style="color:#065f46;font-weight:800;">${U.escapeHtml(ui.todayBadge)}</span>`
        : (isPast
            ? `<span style="color:var(--ink-muted);">${U.escapeHtml(ui.passed)}</span>`
            : `<strong style="color:var(--andalus-royal);">${U.escapeHtml(diff === 1 ? ui.tomorrow : ui.inDays(diff))}</strong>`);
      const [yy, mm, dd] = h.iso.split("-");
      rowsHtmlParts.push(`
        <tr class="${rowCls}">
          <td dir="ltr" style="white-space:nowrap;font-weight:700;">${dd}.${mm}.${yy}</td>
          <td style="white-space:nowrap;">${U.escapeHtml(formatHolidayWeekday(h.iso, currentLang))}</td>
          <td style="white-space:normal;min-width:210px;"><strong>${U.escapeHtml(formatHolidayDisplayName(h, currentLang))}</strong></td>
          <td>${tagHtml}</td>
          <td style="white-space:nowrap;">${statusTxt} <button type="button" class="btn-wa-share wa-sm" style="margin-inline-start:4px;" data-wa-hol-iso="${h.iso}" data-wa-hol-title="${U.escapeHtml(formatHolidayDisplayName(h, currentLang))}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button><button type="button" class="btn-ico-action ico-sm" style="margin-inline-start:3px;" data-ics-hol-iso="${h.iso}" data-ics-hol-title="${U.escapeHtml(formatHolidayDisplayName(h, currentLang))}" title="${U.escapeHtml(getWaIcsUi().icsBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().icsBtn)}">${calIconImgHtml()}</button></td>
        </tr>`);
    });

    const tableHtml = `
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>${U.escapeHtml(ui.colDate)}</th>
              <th>${U.escapeHtml(ui.colDay)}</th>
              <th>${U.escapeHtml(ui.colName)}</th>
              <th>${U.escapeHtml(ui.colType)}</th>
              <th>${U.escapeHtml(ui.colStatus)}</th>
            </tr>
          </thead>
          <tbody>${rowsHtmlParts.join("")}</tbody>
        </table>
      </div>`;

    body.innerHTML = `
      ${highlightBanner}
      ${filterPillsHtml}
      ${tableHtml}
      <div class="alert-box alert-warn" style="margin-top:14px;font-size:0.83rem;line-height:1.65;">
        ${U.escapeHtml(ui.legalTip)}
        <div style="margin-top:6px;opacity:0.9;">${U.escapeHtml(ui.schoolNote)}</div>
        <div style="margin-top:6px;opacity:0.88;">${U.escapeHtml(ui.moonNote)}</div>
      </div>`;

    // Store clean print-ready HTML (with year dividers when spanning 2 years)
    const isRtl = document.documentElement.dir === "rtl";
    let lastPrintYear = null;
    const printRows = [];
    filtered.forEach(h => {
      if (showYearDividers && h._year !== lastPrintYear) {
        lastPrintYear = h._year;
        printRows.push(`<tr><td colspan="4" style="background:#eef4fa;font-weight:800;color:#0b2239;padding:4px 6px;">${U.escapeHtml(ui.yearDividerLbl(h._year, yearCounts[h._year] || 0))}</td></tr>`);
      }
      const [yy, mm, dd] = h.iso.split("-");
      const tLbl = h.kind === "norway" ? ui.tagNo : (h.kind === "eid" ? ui.tagEid : (h.kind === "school" ? ui.tagSch : ui.tagIsl));
      printRows.push(`<tr><td dir="ltr">${dd}.${mm}.${yy}</td><td>${U.escapeHtml(formatHolidayWeekday(h.iso, currentLang))}</td><td><strong>${U.escapeHtml(formatHolidayDisplayName(h, currentLang))}</strong></td><td>${U.escapeHtml(tLbl)}</td></tr>`);
    });

    window._nksLastHolidaysList = filtered.map(h => ({ uid: `hol-${h.iso}-${(h.holKey || "").replace(/[^a-z0-9]/gi, "")}`, iso: h.iso, title: formatHolidayDisplayName(h, currentLang), desc: `${U.tMain("brandName")} – Harstad\nhttps://norkultursenter.no` }));
    body.dataset.printHtml = buildPrintLayoutHtml({
      title: `${stripLeadingEmoji(ui.modalTitle)} (${spanLabel})`,
      bodyHtml: `
        <table class="print-prayer-table">
          <thead><tr><th>${U.escapeHtml(ui.colDate)}</th><th>${U.escapeHtml(ui.colDay)}</th><th>${U.escapeHtml(ui.colName)}</th><th>${U.escapeHtml(ui.colType)}</th></tr></thead>
          <tbody>${printRows.join("")}</tbody>
        </table>
        <div style="margin-top:10px;font-size:8.2pt;color:#333;line-height:1.55;">
          <div>${U.escapeHtml(ui.legalTip)}</div>
          <div style="margin-top:4px;">${U.escapeHtml(ui.schoolNote)}</div>
          <div style="margin-top:4px;">${U.escapeHtml(ui.moonNote)}</div>
        </div>`,
      directUrl: `${getSiteOriginUrl()}?open=holidays`,
      isRtl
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
  // 4C. AUTOMATIC PRAYER-TIME ADHAN ENGINE (audio/athan.mp3 + 9 Languages)
  // =========================================================================
  const ADHAN_AUDIO_SRC = "audio/athan.mp3?v=11.54";
  const ADHAN_SILENT_WAV = "data:audio/wav;base64,UklGRmQBAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";
  const ADHAN_PREF_KEY = "nks_adhan_enabled_v1";
  const ADHAN_LAST_KEY = "nks_adhan_last_played_v1";
  const ADHAN_UI = {"nb": {"onLbl": "🔔 Automatisk Adhan: På", "offLbl": "🔕 Automatisk Adhan: Av", "testBtn": "🔊 Lytt", "stopBtn": "⏹️ Stopp", "playNowBtn": "🔊 Spill Adhan", "nowTitle": "🕌 Tid for {p}-bønn ({t})", "testTitle": "🕌 Adhan (forhåndslytting)", "notifTitle": "🕌 Bønnetid i Harstad — {p}", "notifBody": "Det er nå tid for {p}-bønn ({t}). Nor Kultursenter Harstad.", "enabledToast": "🔔 Automatisk Adhan er aktivert for alle fem bønner når siden er åpen.", "disabledToast": "🔕 Automatisk Adhan er slått av.", "blockedNote": "Klikk «Spill Adhan» for å høre kallet til bønn."}, "en": {"onLbl": "🔔 Auto Adhan: On", "offLbl": "🔕 Auto Adhan: Off", "testBtn": "🔊 Listen", "stopBtn": "⏹️ Stop", "playNowBtn": "🔊 Play Adhan", "nowTitle": "🕌 Time for {p} Prayer ({t})", "testTitle": "🕌 Adhan (Preview)", "notifTitle": "🕌 Prayer Time in Harstad — {p}", "notifBody": "It is now time for {p} prayer ({t}). Nor Kultursenter Harstad.", "enabledToast": "🔔 Automatic Adhan enabled for all 5 daily prayers while the page is open.", "disabledToast": "🔕 Automatic Adhan turned off.", "blockedNote": "Click «Play Adhan» to hear the call to prayer."}, "ar": {"onLbl": "🔔 الأذان التلقائي: مفعّل", "offLbl": "🔕 الأذان التلقائي: متوقف", "testBtn": "🔊 استماع", "stopBtn": "⏹️ إيقاف", "playNowBtn": "🔊 تشغيل الأذان", "nowTitle": "🕌 حان الآن موعد أذان صلاة {p} ({t})", "testTitle": "🕌 الأذان (تجربة الصوت)", "notifTitle": "🕌 حان موعد الصلاة في هارستاد — {p}", "notifBody": "حان الآن موعد أذان صلاة {p} الساعة {t}. مركز نور الثقافي هارستاد.", "enabledToast": "🔔 تم تفعيل الأذان التلقائي عند دخول وقت كل صلاة (أبقِ الصفحة مفتوحة).", "disabledToast": "🔕 تم إيقاف الأذان التلقائي.", "blockedNote": "اضغط «تشغيل الأذان» لسماع الأذان الآن."}, "so": {"onLbl": "🔔 Aadaan Toos ah: Daaran", "offLbl": "🔕 Aadaan Toos ah: Dansan", "testBtn": "🔊 Dhageyso", "stopBtn": "⏹️ Jooji", "playNowBtn": "🔊 Daar Aadaanka", "nowTitle": "🕌 Waa waqtigii salaadda {p} ({t})", "testTitle": "🕌 Aadaanka (Tijaabo)", "notifTitle": "🕌 Waqtiga Salaadda Harstad — {p}", "notifBody": "Waxaa la gaaray waqtiga salaadda {p} ({t}). Nor Kultursenter Harstad.", "enabledToast": "🔔 Aadaanka tooska ah waa la daaray dhammaan 5-ta salaadood.", "disabledToast": "🔕 Aadaanka tooska ah waa la damiyay.", "blockedNote": "Guji «Daar Aadaanka» si aad u dhageysato."}, "tr": {"onLbl": "🔔 Otomatik Ezan: Açık", "offLbl": "🔕 Otomatik Ezan: Kapalı", "testBtn": "🔊 Dinle", "stopBtn": "⏹️ Durdur", "playNowBtn": "🔊 Ezanı Oynat", "nowTitle": "🕌 {p} Namazı Vakti ({t})", "testTitle": "🕌 Ezan (Önizleme)", "notifTitle": "🕌 Harstad Namaz Vakti — {p}", "notifBody": "{p} namazı vakti girdi ({t}). Nor Kultursenter Harstad.", "enabledToast": "🔔 Sayfa açıkken tüm 5 vakitte otomatik ezan etkinleştirildi.", "disabledToast": "🔕 Otomatik ezan kapatıldı.", "blockedNote": "Ezanı dinlemek için «Ezanı Oynat» düğmesine tıklayın."}, "ku": {"onLbl": "🔔 Ezanê Xweber: Vekirî", "offLbl": "🔕 Ezanê Xweber: Girtî", "testBtn": "🔊 Guhdarî bike", "stopBtn": "⏹️ Rawestîne", "playNowBtn": "🔊 Ezanê Bilîze", "nowTitle": "🕌 Dema Nimêja {p} ({t})", "testTitle": "🕌 Ezan (Ceribandin)", "notifTitle": "🕌 Dema Nimêjê li Harstad — {p}", "notifBody": "Niha dema nimêja {p} ye ({t}). Nor Kultursenter Harstad.", "enabledToast": "🔔 Ezanê xweber ji bo her 5 nimêjan hat çalakkirin.", "disabledToast": "🔕 Ezanê xweber hat girtin.", "blockedNote": "Ji bo guhdarîkirinê li «Ezanê Bilîze» bitikîne."}, "ur": {"onLbl": "🔔 خودکار اذان: فعال", "offLbl": "🔕 خودکار اذان: بند", "testBtn": "🔊 سنیں", "stopBtn": "⏹️ روکیں", "playNowBtn": "🔊 اذان چلائیں", "nowTitle": "🕌 نمازِ {p} کا وقت ہو گیا ({t})", "testTitle": "🕌 اذان (آواز کا تجربہ)", "notifTitle": "🕌 ہارسٹاڈ میں نماز کا وقت — {p}", "notifBody": "اب نمازِ {p} کا وقت ہو گیا ہے ({t})۔ نور کلچرل سینٹر ہارسٹاڈ۔", "enabledToast": "🔔 تمام پانچ نمازوں کے وقت خودکار اذان فعال کر دی گئی ہے۔", "disabledToast": "🔕 خودکار اذان بند کر دی گئی ہے۔", "blockedNote": "اذان سننے کے لیے «اذان چلائیں» پر کلک کریں۔"}, "fa": {"onLbl": "🔔 اذان خودکار: فعال", "offLbl": "🔕 اذان خودکار: خاموش", "testBtn": "🔊 شنیدن", "stopBtn": "⏹️ توقف", "playNowBtn": "🔊 پخش اذان", "nowTitle": "🕌 وقت اذان نماز {p} فرا رسید ({t})", "testTitle": "🕌 اذان (آزمایش صدا)", "notifTitle": "🕌 وقت نماز در هارستاد — {p}", "notifBody": "اکنون وقت نماز {p} است ({t}). مرکز فرهنگی نور هارستاد.", "enabledToast": "🔔 پخش خودکار اذان برای هر ۵ وقت نماز فعال شد.", "disabledToast": "🔕 پخش خودکار اذان خاموش شد.", "blockedNote": "برای شنیدن صدا روی «پخش اذان» کلیک کنید."}, "ps": {"onLbl": "🔔 اتومات اذان: فعال", "offLbl": "🔕 اتومات اذان: بند", "testBtn": "🔊 واورئ", "stopBtn": "⏹️ ودروئ", "playNowBtn": "🔊 اذان چالان کړئ", "nowTitle": "🕌 د {p} لمانځه وخت شو ({t})", "testTitle": "🕌 اذان (د غږ ازموینه)", "notifTitle": "🕌 په هارسټاد کې د لمانځه وخت — {p}", "notifBody": "اوس د {p} لمانځه وخت دی ({t}). د هارسټاد نور کلتوري مرکز.", "enabledToast": "🔔 د پنځو واړو لمونځونو لپاره اتومات اذان فعال شو.", "disabledToast": "🔕 اتومات اذان بند شو.", "blockedNote": "د اذان اورېدو لپاره پر «اذان چالان کړئ» کلیک وکړئ."}};

  let adhanEnabled = (() => {
    try {
      const saved = localStorage.getItem(ADHAN_PREF_KEY);
      return saved === null ? true : saved === "1";
    } catch { return true; }
  })();
  let _adhanAudioEl = null;
  let _adhanBlobUrl = "";
  let _adhanBlobPromise = null;
  let _adhanPlayToken = 0;
  let _adhanUnlocked = false;
  let _adhanPlaying = false;
  let _adhanBlockedPrompt = false;
  let _adhanCurrentPrayerKey = ""; // "" | "test" | "fajr" | "dhuhr" | "asr" | "maghrib" | "isha"
  let _adhanCurrentTimeStr = "";
  let _adhanLastPlayedMem = "";

  function getAdhanUi(lang) {
    const l = lang || currentLang;
    return ADHAN_UI[l] || ADHAN_UI.nb;
  }

  // Fetch the ENTIRE 442 KB audio/athan.mp3 once into a local in-memory Blob URL
  // Eliminates stale HTTP Range connections, CDN timeouts, and partial-buffer cutoffs!
  function ensureAdhanBlobUrl() {
    if (_adhanBlobUrl) return Promise.resolve(_adhanBlobUrl);
    if (_adhanBlobPromise) return _adhanBlobPromise;
    _adhanBlobPromise = fetch(ADHAN_AUDIO_SRC, { cache: "force-cache" })
      .then(res => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.blob();
      })
      .then(blob => {
        if (blob && blob.size > 100000) {
          _adhanBlobUrl = URL.createObjectURL(blob);
          return _adhanBlobUrl;
        }
        throw new Error("Incomplete Adhan blob");
      })
      .catch(() => {
        _adhanBlobPromise = null;
        return "";
      });
    return _adhanBlobPromise;
  }

  function recoverInterruptedAdhan(aud) {
    if (!_adhanPlaying || !aud) return;
    const resumeAt = Number.isFinite(aud.currentTime) && aud.currentTime > 0.5 ? aud.currentTime : 0;
    // Full Adhan is ~226s; only recover if stopped prematurely (e.g., < 190s) and not already on Blob
    if (resumeAt >= 190 || (aud.src && aud.src.startsWith("blob:"))) return;
    const myTok = _adhanPlayToken;
    ensureAdhanBlobUrl().then(bUrl => {
      if (!bUrl || myTok !== _adhanPlayToken || !_adhanPlaying) return;
      try {
        aud.src = bUrl;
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
      _adhanAudioEl.addEventListener("ended", () => {
        // Guard against browsers firing premature 'ended' on a truncated network Range stream
        const ct = Number(_adhanAudioEl.currentTime) || 0;
        if (_adhanPlaying && ct > 1 && ct < 180 && _adhanAudioEl.src && !_adhanAudioEl.src.startsWith("blob:")) {
          recoverInterruptedAdhan(_adhanAudioEl);
          return;
        }
        _adhanPlaying = false;
        _adhanBlockedPrompt = false;
        _adhanCurrentPrayerKey = "";
        _adhanCurrentTimeStr = "";
        renderAdhanControlsUI();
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
        renderAdhanControlsUI();
      });
      document.body.appendChild(_adhanAudioEl);
    }
    return _adhanAudioEl;
  }

  function unlockAdhanAudioOnce() {
    if (_adhanUnlocked || !adhanEnabled) return;
    _adhanUnlocked = true;
    // Pre-buffer full Adhan MP3 in memory right away
    ensureAdhanBlobUrl();
    try {
      const aud = getAdhanAudioEl();
      if (_adhanPlaying) return;
      const unlockTok = _adhanPlayToken;
      aud.muted = true;
      aud.src = ADHAN_SILENT_WAV;
      const pr = aud.play();
      if (pr && typeof pr.then === "function") {
        pr.then(() => {
          // Never pause or reset if real Adhan started in the meantime!
          if (_adhanPlaying || unlockTok !== _adhanPlayToken) return;
          try {
            aud.pause();
            aud.muted = false;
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
    if (adhanEnabled) {
      setTimeout(() => { if (adhanEnabled) ensureAdhanBlobUrl(); }, 3500);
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
    // Stop any Quran reader or interactive guide audio cleanly first
    if (window.NKS_INTERACTIVE_GUIDES && typeof window.NKS_INTERACTIVE_GUIDES.stopAudio === "function") {
      try { window.NKS_INTERACTIVE_GUIDES.stopAudio(); } catch {}
    }
    stopQuranAudio();

    const aud = getAdhanAudioEl();
    const myTok = ++_adhanPlayToken;
    _adhanCurrentPrayerKey = prayerKey || "test";
    _adhanCurrentTimeStr = timeStr || "";
    _adhanBlockedPrompt = false;

    const startPlayback = (srcUrl) => {
      if (myTok !== _adhanPlayToken) return;
      try {
        aud.muted = false;
        aud.preload = "auto";
        if (aud.src !== srcUrl) {
          aud.src = srcUrl;
          aud.load();
        } else {
          try { aud.currentTime = 0; } catch {}
        }
        const pr = aud.play();
        _adhanPlaying = true;
        renderAdhanControlsUI();
        if (pr && typeof pr.then === "function") {
          pr.then(() => {
            if (myTok !== _adhanPlayToken) return;
            _adhanUnlocked = true;
            _adhanPlaying = true;
            _adhanBlockedPrompt = false;
            renderAdhanControlsUI();
          }).catch(() => {
            if (myTok !== _adhanPlayToken) return;
            _adhanPlaying = false;
            _adhanBlockedPrompt = true;
            renderAdhanControlsUI();
            if (isAutoTrigger && typeof window.NKS_TOAST === "function") {
              const ui = getAdhanUi();
              const pName = prayerKey && prayerKey !== "test" ? U.tMain(prayerKey) : "";
              const title = pName ? ui.nowTitle.replace("{p}", pName).replace("{t}", timeStr || "") : ui.testTitle;
              window.NKS_TOAST(`${title} — ${ui.blockedNote}`, "info", 7000);
            }
          });
        }
      } catch {
        _adhanPlaying = false;
        _adhanBlockedPrompt = true;
        renderAdhanControlsUI();
      }
    };

    if (_adhanBlobUrl) {
      startPlayback(_adhanBlobUrl);
    } else if (isAutoTrigger) {
      // For automatic prayer-time trigger, fetch the full MP3 Blob first so it NEVER truncates mid-Adhan
      ensureAdhanBlobUrl().then(bUrl => {
        startPlayback(bUrl || ADHAN_AUDIO_SRC);
      });
    } else {
      // For manual button click (preserves synchronous user-gesture on iOS Safari), play immediately + prefetch Blob
      ensureAdhanBlobUrl();
      startPlayback(ADHAN_AUDIO_SRC);
    }
  }

  function fireAdhanBrowserNotification(prayerKey, timeStr) {
    try {
      if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
      const ui = getAdhanUi();
      const pName = U.tMain(prayerKey);
      const n = new Notification(ui.notifTitle.replace("{p}", pName), {
        body: ui.notifBody.replace("{p}", pName).replace("{t}", timeStr || ""),
        icon: "images/logo-main.png?v=11.54",
        tag: `nks-adhan-${prayerKey}`
      });
      n.onclick = () => { try { window.focus(); } catch {} };
    } catch {}
  }

  function renderAdhanControlsUI() {
    const ui = getAdhanUi();
    const toggleBtn = document.getElementById("btn-toggle-adhan");
    const toggleLbl = document.getElementById("lbl-adhan-toggle");
    const testBtn = document.getElementById("btn-test-adhan");
    const testLbl = document.getElementById("lbl-adhan-test");
    const playingBox = document.getElementById("prayer-adhan-playing");
    const nowLbl = document.getElementById("lbl-adhan-now");
    const playNowBtn = document.getElementById("btn-adhan-play-now");
    const stopBtn = document.getElementById("btn-adhan-stop");

    if (toggleBtn) {
      toggleBtn.classList.toggle("is-on", adhanEnabled);
      toggleBtn.setAttribute("aria-pressed", adhanEnabled ? "true" : "false");
    }
    if (toggleLbl) toggleLbl.textContent = adhanEnabled ? ui.onLbl : ui.offLbl;
    if (testBtn) testBtn.classList.toggle("is-playing", _adhanPlaying);
    if (testLbl) testLbl.textContent = _adhanPlaying ? ui.stopBtn : ui.testBtn;
    if (stopBtn) stopBtn.textContent = ui.stopBtn;
    if (playNowBtn) {
      playNowBtn.textContent = ui.playNowBtn;
      playNowBtn.style.display = _adhanBlockedPrompt ? "inline-flex" : "none";
    }

    if (playingBox) {
      const showBanner = _adhanPlaying || _adhanBlockedPrompt;
      playingBox.style.display = showBanner ? "flex" : "none";
      playingBox.classList.toggle("is-blocked", _adhanBlockedPrompt);
      if (showBanner && nowLbl) {
        if (_adhanCurrentPrayerKey && _adhanCurrentPrayerKey !== "test") {
          const pName = U.tMain(_adhanCurrentPrayerKey);
          nowLbl.textContent = ui.nowTitle.replace("{p}", pName).replace("{t}", _adhanCurrentTimeStr || "");
        } else {
          nowLbl.textContent = ui.testTitle;
        }
      }
    }
  }

  function checkAndTriggerAdhan(todayIso, nowSecs, prayers, prVis) {
    if (!adhanEnabled) return;
    const vis = (S.get().visibility) || {};
    if (vis.prayerCard === false || vis.prayerAdhan === false) return;

    let lastStored = _adhanLastPlayedMem;
    if (!lastStored) {
      try { lastStored = localStorage.getItem(ADHAN_LAST_KEY) || ""; } catch {}
    }

    for (const pr of prayers) {
      if (prVis && prVis[pr.key] === false) continue;
      const prSecs = timeToSecs(pr.time);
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
    const stopBtn = document.getElementById("btn-adhan-stop");
    const playNowBtn = document.getElementById("btn-adhan-play-now");

    // Silently unlock audio on the user's very first interaction anywhere on the page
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
        if (_adhanPlaying) {
          stopAdhanAudio();
        } else {
          playAdhanAudio("test", "", false);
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

  function renderClockAndPrayers(forceFull) {
    const p = getHarstadNowParts();
    const clockEl = document.getElementById("live-digital-clock");
    if (clockEl) {
      clockEl.textContent = `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}:${String(p.second).padStart(2, "0")}`;
    }

    const todayIso = `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
    renderPrayerHolidayBar(false);

    if (!window.TawkitEngine) return;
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
      const tmrTimes = window.TawkitEngine.computeDay(tmr.getFullYear(), tmr.getMonth() + 1, tmr.getDate());
      nextKey = "fajr";
      nextDiff = (86400 - nowSecs) + timeToSecs(tmrTimes.fajr);
      prayers[0].nextDisplayTime = tmrTimes.fajr;
    }

    const prVis = (S.get().visibility && S.get().visibility.prayers) || {};
    checkAndTriggerAdhan(todayIso, nowSecs, prayers, prVis);
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const srVal = liveWeather.sunrise || todayTimes.sunrise || "06:20";
    const ssVal = liveWeather.sunset || todayTimes.maghrib || "17:18";
    const domKey = `${todayIso}::${nextKey}::${currentLang}::${getHijriOffsetDays()}::${jumuahTime}::${JSON.stringify(offsets)}::${srVal}::${ssVal}::${JSON.stringify(prVis)}`;

    // Fast path (every second): update ONLY the countdown textContent without rebuilding DOM!
    const cdEl = document.getElementById("prayer-next-countdown");
    if (!forceFull && _lastPrayerDomKey === domKey && cdEl) {
      cdEl.textContent = formatCountdown(nextDiff);
      return;
    }
    _lastPrayerDomKey = domKey;

    const dateEl = document.getElementById("prayer-date-display");
    if (dateEl) {
      const gregStr = formatLocalizedDate(p.now, currentLang);
      const hijriStr = formatHijriDate(p.now, currentLang);
      const noteStr = HIJRI_MOON_NOTE[currentLang] || HIJRI_MOON_NOTE.nb;
      dateEl.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:2px;line-height:1.3;">
          <span style="font-weight:700;">${U.escapeHtml(gregStr)}</span>
          <span style="font-size:0.78rem;color:var(--gold-dark, #a6761d);font-weight:700;" dir="auto">🌙 ${U.escapeHtml(hijriStr)} <small style="opacity:0.78;font-weight:600;">(${U.escapeHtml(noteStr)})</small></span>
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
    const visiblePrayers = prayers.filter(pr => prVis[pr.key] !== false);
    const rowsHtml = visiblePrayers.map(pr => {
      const isNext = pr.key === nextKey;
      const iqTime = window.TawkitEngine.addMinutes(pr.time, pr.iq);
      return `
        <div class="prayer-row ${isNext ? "next-prayer" : ""}">
          <div class="prayer-name-wrap">
            ${isNext ? "▶" : ""}
            <span>${U.escapeHtml(U.tMain(pr.key))}</span>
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

  function buildYrWeatherSvg(kind, isNight, isWindy) {
    const sunG = `<g>
      <circle cx="18" cy="18" r="7.5" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
      <g stroke="#fcd34d" stroke-width="2" stroke-linecap="round">
        <line x1="18" y1="5.5" x2="18" y2="8.2"/><line x1="18" y1="27.8" x2="18" y2="30.5"/>
        <line x1="5.5" y1="18" x2="8.2" y2="18"/><line x1="27.8" y1="18" x2="30.5" y2="18"/>
        <line x1="9.2" y1="9.2" x2="11.2" y2="11.2"/><line x1="24.8" y1="24.8" x2="26.8" y2="26.8"/>
        <line x1="26.8" y1="9.2" x2="24.8" y2="11.2"/><line x1="11.2" y1="24.8" x2="9.2" y2="26.8"/>
      </g>
    </g>`;
    const moonG = `<g>
      <path d="M22.5 10.2a8.2 8.2 0 1 0 3.3 13.9 6.6 6.6 0 0 1-8.5-8.5 8.1 8.1 0 0 1 5.2-5.4z" fill="#fde68a" stroke="#f59e0b" stroke-width="0.9"/>
      <circle cx="26.5" cy="11" r="1.1" fill="#fef3c7"/><circle cx="29" cy="15.5" r="0.85" fill="#fef3c7"/>
    </g>`;
    const cloudMain = (fill, stroke, dy) => `<path d="M10.5 ${24.5 + dy}h15.2a4.6 4.6 0 0 0 .6-9.1 6.4 6.4 0 0 0-12.3-1.4 4.8 4.8 0 0 0-3.5 10.5z" fill="${fill}" stroke="${stroke}" stroke-width="0.9" stroke-linejoin="round"/>`;
    const windOverlay = isWindy ? `<g stroke="#7dd3fc" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.95"><path d="M4 29.5h15a2.2 2.2 0 1 0-2.2-2.2"/><path d="M7 33h19a2 2 0 1 1-2 2"/></g>` : "";

    let body = "";
    if (kind === "clear") {
      body = isNight ? moonG : sunG;
      if (isWindy) body = `<g transform="translate(0,-3) scale(0.92)">${body}</g>` + windOverlay;
    } else if (kind === "partly") {
      const orb = isNight
        ? `<g transform="translate(4,-3) scale(0.75)">${moonG}</g>`
        : `<g transform="translate(4,-3) scale(0.75)">${sunG}</g>`;
      body = orb + cloudMain("#f8fafc", "#cbd5e1", 2) + windOverlay;
    } else if (kind === "cloudy") {
      body = `<g transform="translate(5,-4) scale(0.78)" opacity="0.85">${cloudMain("#cbd5e1", "#94a3b8", 0)}</g>` + cloudMain("#f1f5f9", "#94a3b8", 2) + windOverlay;
    } else if (kind === "rain") {
      body = cloudMain("#cbd5e1", "#64748b", -2.5)
        + `<g stroke="#38bdf8" stroke-width="2" stroke-linecap="round"><line x1="12" y1="25" x2="10.2" y2="30.5"/><line x1="18" y1="25" x2="16.2" y2="31.5"/><line x1="24" y1="25" x2="22.2" y2="30.5"/></g>`
        + windOverlay;
    } else if (kind === "sleet") {
      body = cloudMain("#cbd5e1", "#64748b", -2.5)
        + `<line x1="12.5" y1="25" x2="10.8" y2="30.5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>`
        + `<circle cx="18.2" cy="28.2" r="1.9" fill="#e0f2fe" stroke="#bae6fd" stroke-width="0.6"/>`
        + `<line x1="24" y1="25" x2="22.3" y2="30.5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>`
        + windOverlay;
    } else if (kind === "snow") {
      body = cloudMain("#e2e8f0", "#94a3b8", -2.5)
        + `<g fill="#ffffff" stroke="#bae6fd" stroke-width="0.7"><circle cx="12" cy="27.2" r="1.9"/><circle cx="18" cy="30" r="2.1"/><circle cx="24.2" cy="27.2" r="1.9"/></g>`
        + windOverlay;
    } else if (kind === "thunder") {
      body = cloudMain("#94a3b8", "#475569", -3)
        + `<polygon points="18.5,21.5 13.5,28.2 17.4,28.2 15.6,34 22.8,26.2 18.8,26.2" fill="#facc15" stroke="#f59e0b" stroke-width="0.6" stroke-linejoin="round"/>`;
    } else if (kind === "fog") {
      body = cloudMain("#e2e8f0", "#94a3b8", -4)
        + `<g stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" opacity="0.92"><line x1="7" y1="25.5" x2="29" y2="25.5"/><line x1="9.5" y1="29.5" x2="26.5" y2="29.5"/><line x1="12" y1="33" x2="24" y2="33"/></g>`;
    } else {
      body = cloudMain("#f1f5f9", "#94a3b8", 1);
    }
    return `<svg class="yr-wx-svg" viewBox="0 0 36 36" width="30" height="30" aria-hidden="true" focusable="false">${body}</svg>`;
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
      const svgHtml = buildYrWeatherSvg(info.kind, info.night, isWindy);
      const descText = U.tMain(info.key) + (isWindy ? ` • ${wxMeta.windy}` : "");

      const pills = [];
      if (windVal !== null) {
        pills.push(`<span class="wx-metric-chip" title="${U.escapeHtml(wxMeta.wind)}">💨 <span dir="ltr">${windVal} m/s</span></span>`);
      }
      if (Number.isFinite(liveWeather.apparentTemp) && Number.isFinite(liveWeather.temp) && Math.abs(Math.round(liveWeather.apparentTemp) - Math.round(liveWeather.temp)) >= 2) {
        pills.push(`<span class="wx-metric-chip">${U.escapeHtml(wxMeta.feels)} <span dir="ltr">${Math.round(liveWeather.apparentTemp)}°C</span></span>`);
      }
      if (Number.isFinite(liveWeather.precip) && liveWeather.precip >= 0.1) {
        pills.push(`<span class="wx-metric-chip">💧 <span dir="ltr">${liveWeather.precip.toFixed(1)} mm</span></span>`);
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

  async function fetchLiveWeather() {
    // Primary: Open-Meteo using MET Norway Nordic model (identical backend model to Yr.no, CORS-friendly)
    try {
      const omUrl = "https://api.open-meteo.com/v1/forecast?latitude=68.7983&longitude=16.5416&current=temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day&daily=sunrise,sunset&wind_speed_unit=ms&timezone=Europe%2FOslo&models=metno_seamless";
      const r = await fetch(omUrl, { referrerPolicy: "no-referrer" });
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
      const r2 = await fetch(metUrl, { referrerPolicy: "no-referrer" });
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

  const FX_CONV_UI = {
    nb: { title: "Valutakalkulator (NOK)", sub: "Beregn umiddelbart med dagens veiledende kurser fra Norges Bank.", amount: "Beløp", from: "Fra", to: "Til", swap: "⇄ Bytt retning", result: "Resultat", copy: "📋 Kopier resultat", copied: "✅ Resultatet er kopiert!", rateLbl: "Gjeldende kurs:", srcLbl: "Kilde:" },
    en: { title: "Currency Converter (NOK)", sub: "Instant conversion using today's live indicative Norges Bank rates.", amount: "Amount", from: "From", to: "To", swap: "⇄ Swap", result: "Converted Result", copy: "📋 Copy Result", copied: "✅ Result copied!", rateLbl: "Current rate:", srcLbl: "Source:" },
    ar: { title: "محوّل العملات الفوري (NOK)", sub: "تحويل فوري ومباشر باستخدام أسعار الصرف الحيّة من البنك المركزي النرويجي (Norges Bank).", amount: "المبلغ", from: "من", to: "إلى", swap: "⇄ عكس التحويل", result: "النتيجة", copy: "📋 نسخ النتيجة", copied: "✅ تم نسخ النتيجة!", rateLbl: "سعر الصرف المعتمد:", srcLbl: "المصدر:" },
    ur: { title: "فوری کرنسی کنورٹر (NOK)", sub: "ناروے کے مرکزی بینک کے تازہ نرخوں کے ساتھ فوری تبدیلی۔", amount: "رقم", from: "سے", to: "میں", swap: "⇄ تبدیل کریں", result: "نتیجہ", copy: "📋 نتیجہ کاپی کریں", copied: "✅ کاپی ہو گیا!", rateLbl: "موجودہ نرخ:", srcLbl: "ماخذ:" },
    fa: { title: "مبدل فوری ارز (NOK)", sub: "تبدیل لحظه‌ای با نرخ‌های روز بانک مرکزی نروژ (Norges Bank).", amount: "مبلغ", from: "از", to: "به", swap: "⇄ جابه‌جایی", result: "نتیجه", copy: "📋 کپی نتیجه", copied: "✅ کپی شد!", rateLbl: "نرخ فعلی:", srcLbl: "منبع:" },
    ps: { title: "فوري اسعارو بدلوونکی (NOK)", sub: "د ناروې مرکزي بانک له تازه نرخونو سره سمدستي بدلون.", amount: "مقدار", from: "له", to: "ته", swap: "⇄ بدلول", result: "پایله", copy: "📋 پایله کاپي کړئ", copied: "✅ کاپي شو!", rateLbl: "اوسنی نرخ:", srcLbl: "سرچینه:" },
    so: { title: "Sariflaha Degdegga ah (NOK)", sub: "U beddel lacagta isla markiiba adigoo adeegsanaya qiimaha Norges Bank.", amount: "Qaddarka", from: "Ka", to: "Ku", swap: "⇄ Beddel", result: "Natiijada", copy: "📋 Koobiyee", copied: "✅ Waa la koobiyeeyay!", rateLbl: "Qiimaha hadda:", srcLbl: "Isha:" },
    tr: { title: "Anlık Döviz Çevirici (NOK)", sub: "Norges Bank güncel gösterge kurları ile anında hesaplayın.", amount: "Tutar", from: "Kaynak", to: "Hedef", swap: "⇄ Yön Değiştir", result: "Sonuç", copy: "📋 Sonucu Kopyala", copied: "✅ Sonuç kopyalandı!", rateLbl: "Güncel kur:", srcLbl: "Kaynak:" },
    ku: { title: "Veguherînerê Pereyan (NOK)", sub: "Bi nirxên rojane yên Norges Bank di cih de hesab bike.", amount: "Mîqdar", from: "Ji", to: "Bo", swap: "⇄ Biguherîne", result: "Encam", copy: "📋 Encamê Kopî bike", copied: "✅ Hat kopîkirin!", rateLbl: "Nirxa niha:", srcLbl: "Çavkanî:" }
  };

  let fxConvFrom = "NOK";
  let fxConvTo = "USD";
  let fxConvAmount = "1000";

  function renderCurrencyModal() {
    const body = document.getElementById("currency-modal-body");
    const titleEl = document.getElementById("currency-modal-title");
    if (!body) return;
    const F = FX_CONV_UI[currentLang] || FX_CONV_UI.nb;
    if (titleEl) titleEl.textContent = F.title;

    const usdRate = Number(liveFx.usd) > 1 ? Number(liveFx.usd) : 10.85;
    const eurRate = Number(liveFx.eur) > 1 ? Number(liveFx.eur) : 11.65;
    const toNok = { NOK: 1, USD: usdRate, EUR: eurRate };

    const computeVal = (amtNum, fr, to) => {
      const n = Number(amtNum);
      if (!Number.isFinite(n) || n < 0) return 0;
      const inNok = n * (toNok[fr] || 1);
      return inNok / (toNok[to] || 1);
    };

    const presets = [100, 500, 1000, 5000];
    body.innerHTML = `
      <p class="alert-box alert-info" style="font-size:0.84rem;margin-bottom:12px;">${U.escapeHtml(F.sub)}</p>
      <div class="fx-conv-rates-row">
        <span class="fx-conv-rate-chip" dir="ltr">💵 1 USD = <strong>${usdRate.toFixed(2)} NOK</strong></span>
        <span class="fx-conv-rate-chip" dir="ltr">💶 1 EUR = <strong>${eurRate.toFixed(2)} NOK</strong></span>
      </div>
      <div class="fx-conv-grid">
        <div class="form-group" style="margin:0;">
          <label for="fx-conv-amt">${U.escapeHtml(F.amount)}</label>
          <input type="number" id="fx-conv-amt" class="form-control" dir="ltr" min="0" step="any" value="${U.escapeHtml(fxConvAmount)}" />
        </div>
        <div class="form-group" style="margin:0;">
          <label for="fx-conv-from">${U.escapeHtml(F.from)}</label>
          <select id="fx-conv-from" class="form-control" dir="ltr">
            <option value="NOK" ${fxConvFrom === "NOK" ? "selected" : ""}>NOK (kr)</option>
            <option value="USD" ${fxConvFrom === "USD" ? "selected" : ""}>USD ($)</option>
            <option value="EUR" ${fxConvFrom === "EUR" ? "selected" : ""}>EUR (€)</option>
          </select>
        </div>
        <div class="form-group" style="margin:0;">
          <label for="fx-conv-to">${U.escapeHtml(F.to)}</label>
          <select id="fx-conv-to" class="form-control" dir="ltr">
            <option value="USD" ${fxConvTo === "USD" ? "selected" : ""}>USD ($)</option>
            <option value="EUR" ${fxConvTo === "EUR" ? "selected" : ""}>EUR (€)</option>
            <option value="NOK" ${fxConvTo === "NOK" ? "selected" : ""}>NOK (kr)</option>
          </select>
        </div>
      </div>
      <div class="fx-conv-presets">
        ${presets.map(p => `<button type="button" class="btn btn-outline btn-sm fx-preset-btn" data-fx-preset="${p}" dir="ltr">${p.toLocaleString("en-US")}</button>`).join("")}
        <button type="button" class="btn btn-outline btn-sm" id="btn-fx-swap">${U.escapeHtml(F.swap)}</button>
      </div>
      <div class="fx-conv-result-box">
        <span class="fx-conv-result-lbl">${U.escapeHtml(F.result)}</span>
        <strong class="fx-conv-result-val" id="fx-conv-out" dir="ltr">—</strong>
        <div class="fx-conv-result-meta" id="fx-conv-meta" dir="ltr"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px;">
        <span style="font-size:0.78rem;color:#64748b;">${U.escapeHtml(F.srcLbl)} <strong>${U.escapeHtml(liveFx.source || "Norges Bank")}</strong>${liveFx.date ? ` (<span dir="ltr">${U.escapeHtml(liveFx.date)}</span>)` : ""}</span>
        <button type="button" class="btn btn-gold btn-sm" id="btn-fx-copy">${U.escapeHtml(F.copy)}</button>
      </div>
    `;

    const amtInp = document.getElementById("fx-conv-amt");
    const frSel = document.getElementById("fx-conv-from");
    const toSel = document.getElementById("fx-conv-to");
    const outEl = document.getElementById("fx-conv-out");
    const metaEl = document.getElementById("fx-conv-meta");

    const recalc = () => {
      fxConvAmount = amtInp ? amtInp.value : "1000";
      fxConvFrom = frSel ? frSel.value : "NOK";
      fxConvTo = toSel ? toSel.value : "USD";
      const val = computeVal(fxConvAmount, fxConvFrom, fxConvTo);
      const unitRate = computeVal(1, fxConvFrom, fxConvTo);
      if (outEl) outEl.textContent = `${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${fxConvTo}`;
      if (metaEl) metaEl.textContent = `1 ${fxConvFrom} = ${unitRate.toFixed(4)} ${fxConvTo}`;
    };
    recalc();

    if (amtInp) amtInp.addEventListener("input", recalc);
    if (frSel) frSel.addEventListener("change", recalc);
    if (toSel) toSel.addEventListener("change", recalc);
    body.querySelectorAll(".fx-preset-btn").forEach(b => b.addEventListener("click", () => {
      if (amtInp) amtInp.value = b.dataset.fxPreset || "1000";
      recalc();
    }));
    document.getElementById("btn-fx-swap")?.addEventListener("click", () => {
      const tmp = fxConvFrom;
      fxConvFrom = fxConvTo;
      fxConvTo = tmp;
      if (frSel) frSel.value = fxConvFrom;
      if (toSel) toSel.value = fxConvTo;
      recalc();
    });
    document.getElementById("btn-fx-copy")?.addEventListener("click", () => {
      const txt = `${fxConvAmount || "0"} ${fxConvFrom} = ${outEl ? outEl.textContent : ""} (${liveFx.source || "Norges Bank"})`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(() => {});
      }
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(F.copied, "success", 2400);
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
            <span style="font-size:0.78rem;opacity:0.88;" dir="ltr">${U.escapeHtml(item.date)}</span>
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

  function getActiveWisdomPool() {
    const vis = (S.get().visibility) || {};
    const builtin = vis.showBuiltinWisdom === false ? [] : (window.NKS_WISDOM_ITEMS || []);
    const customAll = (S.get().customWisdom || []);
    const today = getTodayHarstadISO();

    const activeCustom = customAll.filter(d => {
      if (!d || d.active === false) return false;
      if (d.startDate && today < d.startDate) return false;
      if (d.endDate && today > d.endDate) return false;
      return true;
    });

    // If any scheduled seasonal dhikr has "priorityOnly" enabled (e.g. Ramadan), show those exclusively during its period!
    const prioritySeasonal = activeCustom.filter(d => d.priorityOnly);
    if (prioritySeasonal.length > 0) {
      return prioritySeasonal;
    }
    return [...activeCustom, ...builtin];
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
  // 8. HOME LATEST NEWS (FIXED 6 SLOTS) + FULL ARCHIVE + EDITORIAL DETAIL & PRINT
  // =========================================================================
  function buildNewsCardHtml(item) {
    const pdfBadge = item.pdfUrl ? `<span style="font-size:0.75rem;color:var(--andalus-royal);font-weight:800;">📄 PDF</span>` : "";
    const safeImg = U.safeMediaUrl ? U.safeMediaUrl(item.image, "images/mosque-exterior.jpg") : (item.image || "images/mosque-exterior.jpg");
    const titleStr = U.pickLang(item.title, currentLang);
    return `
      <article class="news-card">
        <div class="news-thumb-wrap">
          <img ${respImgAttrs(safeImg, "images/mosque-exterior.jpg", "(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 380px", { width: 480, height: 270 })} class="news-thumb" alt="${U.escapeHtml(titleStr)}" />
          ${U.watermarkImgHtml(safeImg, item.cleanWatermark)}
          <span class="news-cat-tag">${U.escapeHtml(getCategoryLabel(item.category))}</span>
        </div>
        <div class="news-body">
          <div class="news-meta">
            <span class="date-with-ico"><img src="images/icon-calendar.png?v=11.54" class="date-ico-inline" alt="" /><span>${U.escapeHtml(item.date)}</span></span>
            ${pdfBadge}
          </div>
          <h3 class="news-card-title">${U.escapeHtml(titleStr)}</h3>
          <p class="news-card-excerpt">${U.escapeHtml(U.pickLang(item.excerpt, currentLang))}</p>
          <div class="news-card-actions" style="flex-wrap:wrap;gap:6px;">
            <button type="button" class="btn btn-outline btn-sm" data-open-article="${item.id}">${U.escapeHtml(U.tMain("readMore"))}</button>
            <div style="display:inline-flex;gap:5px;">
              <button type="button" class="btn-wa-share" data-wa-article="${item.id}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
              <button type="button" class="btn-ico-action" data-ics-article="${item.id}" title="${U.escapeHtml(getWaIcsUi().icsBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().icsBtn)}">${calIconImgHtml()}</button>
              <button type="button" class="btn-ico-action" data-print-article-id="${item.id}" title="${U.escapeHtml(U.tMain("printArticle"))}" aria-label="${U.escapeHtml(U.tMain("printArticle"))}">${printIconImgHtml()}</button>
            </div>
          </div>
        </div>
      </article>`;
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
    // Strict cap of 6 news cards on Homepage for smooth browsing
    const capped = filtered.slice(0, (store.settings && store.settings.maxHomeNews) || 6);
    gridEl.innerHTML = capped.map(buildNewsCardHtml).join("");
  }

  function renderArchiveNews() {
    const filtersEl = document.getElementById("archive-news-filters");
    const gridEl = document.getElementById("archive-news-grid");
    if (!filtersEl || !gridEl) return;

    const store = S.get();
    const cats = store.settings.newsCategories || [];
    filtersEl.innerHTML =
      `<button type="button" class="filter-pill ${archiveNewsCat === "all" ? "active" : ""}" data-arch-cat="all">${U.escapeHtml(U.tMain("catAll"))}</button>` +
      cats.map(c => `<button type="button" class="filter-pill ${archiveNewsCat === c.key ? "active" : ""}" data-arch-cat="${c.key}">${U.escapeHtml(U.pickLang(c.labels, currentLang))}</button>`).join("");

    const q = archiveQuery.trim().toLowerCase();
    const filtered = getSortedNews().filter(n => {
      if (archiveNewsCat !== "all" && n.category !== archiveNewsCat) return false;
      if (!q) return true;
      const text = `${U.pickLang(n.title, currentLang)} ${U.pickLang(n.excerpt, currentLang)} ${U.pickLang(n.body, currentLang)}`.toLowerCase();
      return text.includes(q);
    });
    gridEl.innerHTML = filtered.map(buildNewsCardHtml).join("");
  }

  function renderArticleBodyWithInlineImages(item, opts) {
    const rawBody = U.pickLang(item.body, currentLang) || U.pickLang(item.excerpt, currentLang);
    const inlines = Array.isArray(item.inlineImages) ? item.inlineImages : [];
    const usedIdx = new Set();
    const tokens = [];
    const isPrintMode = !!(opts && opts.isPrint);

    const buildImgCard = (src, isClean, isCover) => {
      const cleanSrc = U.safeMediaUrl ? U.safeMediaUrl(src) : src;
      const loadAttr = isPrintMode ? 'loading="eager" decoding="sync"' : 'loading="lazy"';
      const wrapCls = (isPrintMode && isCover) ? "print-media-wrap" : "article-inline-img-wrap";
      const imgCls = (isPrintMode && isCover) ? "print-content-img" : "inline-photo";
      return `<div class="${wrapCls}"><img src="${U.escapeHtml(cleanSrc)}" class="${imgCls}" ${loadAttr} alt="" />${U.watermarkImgHtml(src, isClean)}</div>`;
    };

    if (opts && opts.includeCover && opts.coverSrc) {
      tokens.push({ type: "img", html: buildImgCard(opts.coverSrc, !!opts.coverClean, true) });
    }

    const paragraphs = rawBody.split(/\n+/).map(p => p.trim()).filter(Boolean);
    paragraphs.forEach(p => {
      const m = p.match(/^\[IMG(\d+)\]$/i);
      if (m) {
        const idx = parseInt(m[1], 10) - 1;
        if (inlines[idx]) {
          usedIdx.add(idx);
          const isClean = Array.isArray(item.inlineCleanFlags) && !!item.inlineCleanFlags[idx];
          tokens.push({ type: "img", html: buildImgCard(inlines[idx], isClean) });
        }
        return;
      }
      tokens.push({ type: "p", html: `<p>${U.escapeHtml(p)}</p>` });
    });

    // Append any extra inline images uploaded without explicit [IMGx] tags
    inlines.forEach((src, idx) => {
      if (src && !usedIdx.has(idx)) {
        const isClean = Array.isArray(item.inlineCleanFlags) && !!item.inlineCleanFlags[idx];
        tokens.push({ type: "img", html: buildImgCard(src, isClean) });
      }
    });

    // Group consecutive images into a unified full-width editorial grid (2-col or 3-col)
    const out = [];
    let imgRun = [];
    const flushImgRun = () => {
      if (!imgRun.length) return;
      if (imgRun.length === 1) {
        out.push(imgRun[0]);
      } else {
        const colsCls = imgRun.length === 3 ? "cols-3" : "cols-2";
        out.push(`<div class="article-img-grid ${colsCls}">${imgRun.join("")}</div>`);
      }
      imgRun = [];
    };
    tokens.forEach(tk => {
      if (tk.type === "img") {
        imgRun.push(tk.html);
      } else {
        flushImgRun();
        out.push(tk.html);
      }
    });
    flushImgRun();
    return out.join("");
  }

  function openArticleDetail(id) {
    if (!isModalAllowedByVisibility("modal-article")) return;
    const item = getSortedNews().find(n => n.id === id);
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
    if (titleEl) titleEl.textContent = U.pickLang(item.title, currentLang);

    const pdfBlock = item.pdfUrl ? `
      <div style="margin-top:16px;padding:12px;border:1px solid var(--border);border-radius:10px;background:#f4f8fc;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <span>📄 <strong>${U.escapeHtml(item.pdfName || "Attachment.pdf")}</strong></span>
        <div style="display:flex;gap:8px;">
          <a href="${safeHref(item.pdfUrl, true)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(U.tMain("downloadPdf"))}</a>
          <a href="${safeHref(item.pdfUrl, true)}" download="${U.escapeHtml(item.pdfName || "document.pdf")}" class="btn btn-primary btn-sm">⬇️ PDF</a>
        </div>
      </div>` : "";

    if (bodyEl) {
      bodyEl.innerHTML = `
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;font-size:0.85rem;color:var(--ink-muted);">
          <span class="board-role-badge">${U.escapeHtml(getCategoryLabel(item.category))}</span>
          <span class="date-with-ico"><img src="images/icon-calendar.png?v=11.54" class="date-ico-inline" alt="" /><span>${U.escapeHtml(item.date)}</span></span>
        </div>
        <div class="article-inline-img-wrap" style="margin-top:0;">
          <img src="${safeImg(item.image, "images/mosque-exterior.jpg")}" class="inline-photo" alt="" />
          ${U.watermarkImgHtml(item.image || "images/mosque-exterior.jpg", item.cleanWatermark)}
        </div>
        <div class="article-content-block">${renderArticleBodyWithInlineImages(item)}</div>
        ${pdfBlock}
      `;
    }
    const modal = document.getElementById("modal-article");
    if (modal) modal.classList.add("open");
  }

  function printArticleById(id, forcePdf) {
    const item = (S.get().news || []).find(n => n.id === id);
    if (!item) return;
    const titleStr = U.pickLang(item.title, currentLang);
    const coverSrc = safeImg(item.image, "images/mosque-exterior.jpg");
    const directUrl = `${getSiteOriginUrl()}?open=news&id=${encodeURIComponent(item.id)}`;
    const bodyHtml = `
      <h1 style="font-size:15.5pt;margin:0 0 10px;color:#0b2239;">${U.escapeHtml(titleStr)}</h1>
      <div style="font-size:10.4pt;line-height:1.74;">${renderArticleBodyWithInlineImages(item, { isPrint: true, includeCover: true, coverSrc, coverClean: item.cleanWatermark })}</div>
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
      const rowBg = islHols.length
        ? "background:#ecfdf5;font-weight:800;"
        : (isFri ? "font-weight:800;background:#fdf6e7;" : "");
      rows.push(`
        <tr class="${rowCls}" style="${rowBg}">
          <td style="white-space:normal;"><span dir="ltr" style="direction:ltr;unicode-bidi:isolate;white-space:nowrap;">${dateFullStr}</span>${holBadges}</td>
          <td style="white-space:nowrap;">${U.escapeHtml(wkDay)}</td>
          <td>${U.escapeHtml(t.fajr)}</td>
          <td>${U.escapeHtml(t.sunrise)}</td>
          <td>${U.escapeHtml(t.dhuhr)}</td>
          <td>${U.escapeHtml(t.asr)}</td>
          <td>${U.escapeHtml(t.maghrib)}</td>
          <td>${U.escapeHtml(t.isha)}</td>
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
      <div class="mp-a4-header" style="display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:2px solid #0b2239;padding-bottom:8px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="images/logo-main.png?v=11.54" style="width:60px;height:60px;object-fit:contain;" />
          <div>
            <h4 style="margin:0;font-size:1.12rem;color:#0b2239;">${U.escapeHtml(U.tMain("prayerTitle"))} — ${U.escapeHtml(monthTitle)}</h4>
            <div style="font-size:0.88rem;color:#8a6116;font-weight:700;margin-top:2px;">🌙 ${U.escapeHtml(hijriRange)} • 🕌 ${U.escapeHtml(U.tMain("jumuah"))}: ${U.escapeHtml(jumuahTime)}</div>
            <div style="font-size:0.78rem;color:#444;margin-top:1px;">${U.escapeHtml(U.tMain("footerAddress"))} • norkultursenter.no</div>
          </div>
        </div>
        <div style="font-size:0.78rem;color:#444;text-align:end;">${U.escapeHtml(U.tMain("sourceTawkit"))}</div>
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
      <div class="mp-a4-footer" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;padding-top:6px;border-top:1px solid #d9c89e;font-size:0.76rem;color:#475569;">
        <span>${U.escapeHtml(U.tMain("footerOrgName"))} • ${U.escapeHtml(U.tMain("footerOrgNr"))} • https://norkultursenter.no</span>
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

  const QURAN_LANG_EDITIONS = {
    nb: { edition: "no.berg", label: "Norsk (Einar Berg)", qcom: (p) => `https://quran.com/page/${p}?translations=41` },
    en: { edition: "en.sahih", label: "English (Saheeh International)", qcom: (p) => `https://quran.com/en/page/${p}` },
    ar: { edition: "ar.muyassar", label: "العربية (التفسير الميسر)", qcom: (p) => `https://quran.com/ar/page/${p}` },
    so: { edition: "so.abduh", label: "Soomaali (M. M. Cabduh)", qcom: (p) => `https://quran.com/page/${p}?translations=46` },
    tr: { edition: "tr.diyanet", label: "Türkçe (Diyanet İşleri)", qcom: (p) => `https://quran.com/tr/page/${p}` },
    ku: { edition: "ku.asan", label: "Kurdî (Burhan M. Amin)", qcom: (p) => `https://quran.com/page/${p}?translations=81` },
    ur: { edition: "ur.jalandhry", label: "اردو (جالندھری)", qcom: (p) => `https://quran.com/ur/page/${p}` },
    fa: { edition: "fa.makarem", label: "دری / فارسی (مکارم شیرازی)", qcom: (p) => `https://quran.com/fa/page/${p}` },
    ps: { edition: "ps.abdulwali", label: "پښتو (عبدالولي)", qcom: (p) => `https://quran.com/ps/page/${p}` }
  };

  const QURAN_READER_UI = {
    nb: {
      iconLabel: "Den hellige Koranen",
      modalTitle: "📖 Den hellige Koranen – Bokvisning",
      modeBook: "📖 Bokvisning (Mushaf)",
      modeTrans: "🌐 Med oversettelse",
      surahLbl: "Surah",
      pageLbl: "Side",
      juzLbl: "Juz",
      prevPage: "← Forrige side",
      nextPage: "Neste side →",
      audioLbl: "🔊 Lytt til resitasjon (Alafasy)",
      loading: "Laster koransiden...",
      errLoad: "Kunne ikke laste koransiden akkurat nå. Prøv igjen eller åpne direkte på Quran.com.",
      retry: "Prøv igjen",
      openQcom: "Åpne på Quran.com ↗",
      swipeHint: "Tips: Bla med knappene, piltastene (←/→) eller sveip på mobil."
    },
    ar: {
      iconLabel: "القرآن الكريم",
      modalTitle: "📖 المصحف الشريف – تصفح كالكتاب",
      modeBook: "📖 وضع المصحف (صفحتان)",
      modeTrans: "🌐 وضع الترجمة / التفسير",
      surahLbl: "السورة",
      pageLbl: "الصفحة",
      juzLbl: "الجزء",
      prevPage: "→ الصفحة السابقة",
      nextPage: "الصفحة التالية ←",
      audioLbl: "🔊 الاستماع للتلاوة (مشاري العفاسي)",
      loading: "جارٍ تحميل صفحات المصحف الشريف...",
      errLoad: "تعذّر تحميل الصفحة حالياً، يرجى المحاولة مرة أخرى أو الفتح المباشر في موقع Quran.com.",
      retry: "إعادة المحاولة",
      openQcom: "فتح في Quran.com ↗",
      swipeHint: "يمكنك تقليب الصفحات بالأزرار أو أسهم لوحة المفاتيح أو السحب على شاشة الهاتف."
    },
    en: {
      iconLabel: "The Holy Quran",
      modalTitle: "📖 The Holy Quran – Book Reader",
      modeBook: "📖 Book Spread (Mushaf)",
      modeTrans: "🌐 With Translation",
      surahLbl: "Surah",
      pageLbl: "Page",
      juzLbl: "Juz",
      prevPage: "← Previous Page",
      nextPage: "Next Page →",
      audioLbl: "🔊 Listen to Recitation (Alafasy)",
      loading: "Loading Quran page...",
      errLoad: "Could not load this page right now. Please retry or open directly on Quran.com.",
      retry: "Retry",
      openQcom: "Open on Quran.com ↗",
      swipeHint: "Flip pages using buttons, arrow keys (←/→), or swipe on mobile."
    },
    ur: {
      iconLabel: "قرآنِ کریم",
      modalTitle: "📖 قرآنِ کریم – کتابی مطالعہ",
      modeBook: "📖 مصحف (کتابی انداز)",
      modeTrans: "🌐 ترجمہ کے ساتھ",
      surahLbl: "سورۃ",
      pageLbl: "صفحہ",
      juzLbl: "پارہ",
      prevPage: "→ پچھلا صفحہ",
      nextPage: "اگلا صفحہ ←",
      audioLbl: "🔊 تلاوت سنیں (العفاسی)",
      loading: "قرآن کا صفحہ لوڈ ہو رہا ہے...",
      errLoad: "صفحہ لوڈ نہیں ہو سکا، دوبارہ کوشش کریں یا Quran.com پر کھولیں۔",
      retry: "دوبارہ کوشش کریں",
      openQcom: "Quran.com پر کھولیں ↗",
      swipeHint: "صفحات پلٹنے کے لیے بٹن یا موبائل پر سوائپ استعمال کریں۔"
    },
    fa: {
      iconLabel: "قرآن کریم",
      modalTitle: "📖 قرآن کریم – مطالعه کتابی",
      modeBook: "📖 حالت مصحف (دو صفحه)",
      modeTrans: "🌐 همراه با ترجمه",
      surahLbl: "سوره",
      pageLbl: "صفحه",
      juzLbl: "جزء",
      prevPage: "→ صفحه قبلی",
      nextPage: "صفحه بعدی ←",
      audioLbl: "🔊 شنیدن تلاوت (مشاری العفاسی)",
      loading: "در حال بارگذاری صفحه قرآن کریم...",
      errLoad: "بارگذاری صفحه ممکن نشد. دوباره تلاش کنید یا مستقیماً در Quran.com باز کنید.",
      retry: "تلاش دوباره",
      openQcom: "باز کردن در Quran.com ↗",
      swipeHint: "برای ورق زدن از دکمه‌ها، کلیدهای جهت‌نما یا کشیدن روی صفحه موبایل استفاده کنید."
    },
    ps: {
      iconLabel: "قرآن کریم",
      modalTitle: "📖 قرآن کریم – د کتاب په بڼه مطالعه",
      modeBook: "📖 مصحف (دوه پاڼې)",
      modeTrans: "🌐 له ژباړې سره",
      surahLbl: "سورت",
      pageLbl: "پاڼه",
      juzLbl: "سیپاره",
      prevPage: "→ مخکنۍ پاڼه",
      nextPage: "راتلونکې پاڼه ←",
      audioLbl: "🔊 تلاوت واورئ (العفاسي)",
      loading: "د قرآن پاڼه بارېږي...",
      errLoad: "پاڼه بار نه شوه. بیا هڅه وکړئ یا یې په Quran.com کې پرانیزئ.",
      retry: "بیا هڅه",
      openQcom: "په Quran.com کې پرانیزئ ↗",
      swipeHint: "د پاڼو اړولو لپاره تڼۍ یا پر موبایل سوایپ وکاروئ."
    },
    so: {
      iconLabel: "Quraanka Kariimka",
      modalTitle: "📖 Quraanka Kariimka – Habka Buugga",
      modeBook: "📖 Habka Kitaabka",
      modeTrans: "🌐 Turjumaadda",
      surahLbl: "Suuradda",
      pageLbl: "Bogga",
      juzLbl: "Juz",
      prevPage: "← Bogga hore",
      nextPage: "Bogga xiga →",
      audioLbl: "🔊 Dhageyso Akhriska (Alafasy)",
      loading: "Bogga Quraanka waa la soo dejinayaa...",
      errLoad: "Bogga lama soo dejin karin hadda. Isku day mar kale ama ku fur Quran.com.",
      retry: "Isku day mar kale",
      openQcom: "Ku fur Quran.com ↗",
      swipeHint: "U rog bogagga adigoo adeegsanaya badhamada ama fallaaraha."
    },
    tr: {
      iconLabel: "Kur'an-ı Kerim",
      modalTitle: "📖 Kur'an-ı Kerim – Kitap Görünümü",
      modeBook: "📖 Mushaf (Kitap Modu)",
      modeTrans: "🌐 Meal ile Oku",
      surahLbl: "Sure",
      pageLbl: "Sayfa",
      juzLbl: "Cüz",
      prevPage: "← Önceki Sayfa",
      nextPage: "Sonraki Sayfa →",
      audioLbl: "🔊 Tilavet Dinle (Alafasy)",
      loading: "Sayfa yükleniyor...",
      errLoad: "Sayfa şu anda yüklenemedi. Tekrar deneyin veya Quran.com üzerinden açın.",
      retry: "Tekrar Dene",
      openQcom: "Quran.com'da Aç ↗",
      swipeHint: "Sayfaları düğmelerle, ok tuşlarıyla veya mobilde kaydırarak çevirebilirsiniz."
    },
    ku: {
      iconLabel: "Qur'ana Pîroz",
      modalTitle: "📖 Qur'ana Pîroz – Xwendina Pirtûkê",
      modeBook: "📖 Şêwaza Pirtûkê",
      modeTrans: "🌐 Bi Wergerê re",
      surahLbl: "Sûre",
      pageLbl: "Rûpel",
      juzLbl: "Cuz",
      prevPage: "← Rûpela Berê",
      nextPage: "Rûpela Pêş →",
      audioLbl: "🔊 Guhdariya Xwendinê (Alafasy)",
      loading: "Rûpela Qur'anê tê barkirin...",
      errLoad: "Niha rûpel nehat barkirin. Dîsa biceribîne an li ser Quran.com veke.",
      retry: "Dîsa Biceribîne",
      openQcom: "Li Quran.com Veke ↗",
      swipeHint: "Bi bişkokan an tîrên klavyeyê rûpelan bizivirîne."
    }
  };

  let quranPage = Math.max(1, Math.min(604, parseInt(localStorage.getItem("nks_quran_last_page") || "1", 10) || 1));
  let quranViewMode = null; // null => auto ("book" for Arabic, "trans" for other languages)
  let quranTransLang = null; // null => follow active site currentLang
  let quranFontRem = Math.max(1.05, Math.min(2.35, Number(localStorage.getItem("nks_qr_font")) || 1.45));
  let quranLastFlipDir = "";
  let quranShowAudio = false;
  const quranPageCache = {};
  let quranRenderToken = 0;

  function getQuranUi() {
    return QURAN_READER_UI[currentLang] || QURAN_READER_UI.nb;
  }

  function updateQuranReaderLabels() {
    const ui = getQuranUi();
    const qiLbl = document.getElementById("qi-quran-book-label");
    if (qiLbl) qiLbl.textContent = ui.iconLabel;
    const ddLbl = document.getElementById("dd-quran-book-label");
    if (ddLbl) ddLbl.textContent = ui.iconLabel;
    const mTitle = document.getElementById("quran-reader-modal-title");
    if (mTitle) mTitle.textContent = stripLeadingEmoji(ui.modalTitle);
    const extBtn = document.getElementById("btn-open-quran-external");
    if (extBtn) {
      const tLang = quranTransLang || currentLang;
      const cfg = QURAN_LANG_EDITIONS[tLang] || QURAN_LANG_EDITIONS.en;
      extBtn.href = cfg.qcom(quranPage);
      extBtn.textContent = ui.openQcom;
    }
  }

  function toArabicIndicDigits(n) {
    return String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
  }

  function getSurahForPage(pageNum) {
    let found = QURAN_SURAHS[0];
    for (const s of QURAN_SURAHS) {
      if (s[3] <= pageNum) found = s;
      else break;
    }
    return found;
  }

  function readQuranSessionCache(key) {
    try {
      const raw = sessionStorage.getItem("nks_qr_pgcache_v1");
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return (obj && obj[key]) ? obj[key] : null;
    } catch { return null; }
  }

  function writeQuranSessionCache(key, data) {
    try {
      const raw = sessionStorage.getItem("nks_qr_pgcache_v1");
      const obj = raw ? (JSON.parse(raw) || {}) : {};
      obj[key] = data;
      const keys = Object.keys(obj);
      while (keys.length > 15) {
        const oldest = keys.shift();
        delete obj[oldest];
      }
      sessionStorage.setItem("nks_qr_pgcache_v1", JSON.stringify(obj));
    } catch {}
  }

  async function fetchQuranPageEdition(pageNum, edition) {
    const key = `${pageNum}::${edition}`;
    if (quranPageCache[key]) return quranPageCache[key];
    const cached = readQuranSessionCache(key);
    if (cached) {
      quranPageCache[key] = cached;
      return cached;
    }
    const url = `https://api.alquran.cloud/v1/page/${pageNum}/${edition}`;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 8000) : null;
    try {
      const res = await fetch(url, { referrerPolicy: "no-referrer", ...(ctrl ? { signal: ctrl.signal } : {}) });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const json = await res.json();
      if (!json || json.code !== 200 || !json.data || !Array.isArray(json.data.ayahs)) {
        throw new Error("Invalid payload");
      }
      quranPageCache[key] = json.data;
      writeQuranSessionCache(key, json.data);
      return json.data;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function stripLeadingBismillah(text, surahNum, ayahInSurah) {
    if (ayahInSurah !== 1 || surahNum === 1 || surahNum === 9) return text;
    // Strip standard Uthmani Bismillah prefix when API prepends it to ayah 1
    const cleaned = String(text || "").replace(/^بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/u, "").trim();
    return cleaned || text;
  }

  function buildMushafSinglePageHtml(pageData, pageNum, ui) {
    const ayahs = pageData.ayahs || [];
    const juz = ayahs[0] ? ayahs[0].juz : "";
    const surahNames = [...new Set(ayahs.map(a => a.surah && a.surah.name).filter(Boolean))].join(" • ");
    let bodyHtml = "";
    let flowOpen = false;

    ayahs.forEach((a) => {
      const sNum = a.surah ? a.surah.number : 1;
      const isStart = a.numberInSurah === 1;
      if (isStart) {
        if (flowOpen) { bodyHtml += "</div>"; flowOpen = false; }
        bodyHtml += `<div class="qr-surah-banner">${U.escapeHtml((a.surah && a.surah.name) || "")}</div>`;
        if (sNum !== 1 && sNum !== 9) {
          bodyHtml += `<div class="qr-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
        }
      }
      if (!flowOpen) {
        bodyHtml += `<div class="qr-arabic-flow" style="font-size:${quranFontRem}rem;">`;
        flowOpen = true;
      }
      const txt = stripLeadingBismillah(a.text, sNum, a.numberInSurah);
      bodyHtml += `${U.escapeHtml(txt)} <span class="qr-ayah-num">﴿${toArabicIndicDigits(a.numberInSurah)}﴾</span> `;
    });
    if (flowOpen) bodyHtml += "</div>";

    return `
      <div class="qr-mushaf-page">
        <div class="qr-page-frame">
          <div class="qr-page-meta">
            <span>${U.escapeHtml(surahNames)}</span>
            <span>${U.escapeHtml(ui.juzLbl)} ${U.escapeHtml(currentLang === "ar" ? toArabicIndicDigits(juz) : juz)}</span>
          </div>
          ${bodyHtml}
        </div>
        <div class="qr-page-foot">— ${U.escapeHtml(ui.pageLbl)} ${currentLang === "ar" ? toArabicIndicDigits(pageNum) : pageNum} —</div>
      </div>`;
  }

  function buildTranslationPageHtml(arData, trData, pageNum, ui, tLang) {
    const ayahs = arData.ayahs || [];
    const trAyahs = (trData && trData.ayahs) || [];
    const juz = ayahs[0] ? ayahs[0].juz : "";
    const surahNames = [...new Set(ayahs.map(a => a.surah && (currentLang === "ar" ? a.surah.name : `${a.surah.englishName} (${a.surah.name})` )).filter(Boolean))].join(" • ");
    const trDir = isRtlLangCode(tLang) ? "rtl" : "ltr";

    let itemsHtml = "";
    ayahs.forEach((a, idx) => {
      const sNum = a.surah ? a.surah.number : 1;
      if (a.numberInSurah === 1) {
        const sHead = tLang === "ar"
          ? ((a.surah && a.surah.name) || "")
          : `${(a.surah && a.surah.englishName) || ""} — ${(a.surah && a.surah.name) || ""}`;
        itemsHtml += `<div class="qr-surah-banner">${U.escapeHtml(sHead)}</div>`;
        if (sNum !== 1 && sNum !== 9) {
          itemsHtml += `<div class="qr-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
        }
      }
      const arTxt = stripLeadingBismillah(a.text, sNum, a.numberInSurah);
      const trItem = trAyahs[idx];
      const trTxt = trItem ? trItem.text : "";
      itemsHtml += `
        <div class="qr-trans-row">
          <div class="qr-trans-ar" style="font-size:${quranFontRem}rem;">
            ${U.escapeHtml(arTxt)} <span class="qr-ayah-num">﴿${toArabicIndicDigits(a.numberInSurah)}﴾</span>
          </div>
          ${trTxt ? `<div class="qr-trans-txt" dir="${trDir}"><strong>[${sNum}:${a.numberInSurah}]</strong> ${U.escapeHtml(trTxt)}</div>` : ""}
        </div>`;
    });

    return `
      <div class="qr-mushaf-page" dir="ltr">
        <div class="qr-page-frame">
          <div class="qr-page-meta" dir="${trDir}">
            <span>${U.escapeHtml(surahNames)}</span>
            <span>${U.escapeHtml(ui.juzLbl)} ${U.escapeHtml(juz)} • ${U.escapeHtml(ui.pageLbl)} ${pageNum} / 604</span>
          </div>
          <div class="qr-trans-list">${itemsHtml}</div>
        </div>
        <div class="qr-page-foot">— ${U.escapeHtml(ui.pageLbl)} ${pageNum} / 604 —</div>
      </div>`;
  }

  let quranZenMode = (function () { try { return localStorage.getItem("nks_qr_zen") === "1"; } catch { return false; } })();
  let quranFontManual = false;

  function fitQuranStageToViewport() {
    const stage = document.getElementById("qr-book-stage");
    if (!stage) return;
    stage.scrollTop = 0;
    const effectiveMode = quranViewMode || (currentLang === "ar" ? "book" : "trans");
    // In Book (Mushaf) mode, auto-scale font & line-height so the FULL Mushaf page fits inside the available viewport height without scrolling!
    if (effectiveMode !== "book" || quranFontManual) return;
    const availH = stage.clientHeight;
    if (!availH || availH < 180) return;
    const flows = Array.from(stage.querySelectorAll(".qr-arabic-flow"));
    const pages = Array.from(stage.querySelectorAll(".qr-mushaf-page"));
    if (!flows.length || !pages.length) return;
    const isMob = window.innerWidth <= 680;
    let sz = isMob ? 1.42 : Math.min(1.62, quranFontRem || 1.5);
    let lh = isMob ? 2.05 : 2.22;
    const minSz = isMob ? 0.88 : 1.02;
    const applySz = () => {
      flows.forEach(el => {
        el.style.fontSize = sz.toFixed(2) + "rem";
        el.style.lineHeight = lh.toFixed(2);
      });
    };
    applySz();
    const targetH = availH - 12;
    for (let step = 0; step < 26; step++) {
      const maxPageH = Math.max(...pages.map(p => p.scrollHeight));
      if (maxPageH <= targetH || sz <= minSz) break;
      sz = Math.max(minSz, sz - 0.05);
      lh = Math.max(1.72, lh - 0.04);
      applySz();
    }
  }
  const QR_ZEN_9 = {
    nb: { on: "⛶ Fokus", off: "⤢ Verktøy", pageShort: (p) => `Side ${p} / 604` },
    en: { on: "⛶ Focus", off: "⤢ Tools", pageShort: (p) => `Page ${p} / 604` },
    ar: { on: "⛶ تركيز", off: "⤢ الأدوات", pageShort: (p) => `صفحة ${p} / 604` },
    ur: { on: "⛶ فوکس", off: "⤢ ٹولز", pageShort: (p) => `صفحہ ${p} / 604` },
    fa: { on: "⛶ تمرکز", off: "⤢ ابزارها", pageShort: (p) => `صفحه ${p} / 604` },
    ps: { on: "⛶ تمرکز", off: "⤢ وسایل", pageShort: (p) => `پاڼه ${p} / 604` },
    so: { on: "⛶ Diirad", off: "⤢ Qalab", pageShort: (p) => `Bogga ${p} / 604` },
    tr: { on: "⛶ Odak", off: "⤢ Araçlar", pageShort: (p) => `Sayfa ${p} / 604` },
    ku: { on: "⛶ Fokus", off: "⤢ Amûr", pageShort: (p) => `Rûpel ${p} / 604` }
  };

  function isWideQuranSpread() {
    if (typeof window === "undefined") return false;
    return window.innerWidth > 860 || (window.innerWidth >= 560 && window.innerWidth > window.innerHeight);
  }

  function stepQuranPage(delta) {
    const effectiveMode = quranViewMode || (currentLang === "ar" ? "book" : "trans");
    const isSpread = effectiveMode === "book" && isWideQuranSpread();
    const step = isSpread ? (delta > 0 ? 2 : -2) : (delta > 0 ? 1 : -1);
    let target = quranPage + step;
    if (isSpread && target > 1 && target % 2 === 0) target = delta > 0 ? target + 1 : target - 1;
    quranPage = Math.max(1, Math.min(604, target));
    quranLastFlipDir = delta > 0 ? "next" : "prev";
    localStorage.setItem("nks_quran_last_page", String(quranPage));
    renderQuranReaderModal();
  }

  let _amiriFontLoaded = false;
  function ensureAmiriQuranFont() {
    if (_amiriFontLoaded) return;
    _amiriFontLoaded = true;
    const lnk = document.createElement("link");
    lnk.rel = "stylesheet";
    lnk.href = "https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&display=swap";
    document.head.appendChild(lnk);
  }

  const QURAN_JUZ_PAGES = [1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
  const QURAN_RECITERS = [
    { id: "ar.alafasy", name: "مشاري العفاسي — Mishary Alafasy" },
    { id: "ar.husary", name: "محمود خليل الحصري — Al-Husary" },
    { id: "ar.minshawi", name: "محمد صديق المنشاوي — Al-Minshawi" },
    { id: "ar.abdurrahmaansudais", name: "عبد الرحمن السديس — Al-Sudais" }
  ];
  const QURAN_PLUS_I18N = {"nb": {"juzLbl": "Juz", "reciterLbl": "Resitatør", "repeatOn": "🔁 Gjenta: PÅ", "repeatOff": "🔁 Gjenta", "speedLbl": "Hastighet", "themeCream": "📜 Krem", "themeSepia": "🌅 Sepia", "themeNight": "🌙 Natt", "searchPh": "🔎 Søk surah (f.eks. Kahf, Yasin, Mulk)...", "quickLbl": "Hurtigvalg:", "qKahf": "Al-Kahf", "qMulk": "Al-Mulk", "qYasin": "Ya-Sin", "qKursi": "Ayat al-Kursi", "qAmma": "Juz Amma", "bmSave": "🔖 Lagre bokmerke", "bmTitle": "Bokmerker", "bmSavedToast": "✅ Bokmerke lagret!", "khTitle": "Khatmah-fremdrift", "khRem": "sider igjen til fullført Khatmah (ca. {d} sider/dag i 30 dager)", "syHead": "📖 Ukens pensum i Koranskolen", "syOpenBtn": "🔊 Åpne ukens surah i Koranen med lyd"}, "en": {"juzLbl": "Juz", "reciterLbl": "Reciter", "repeatOn": "🔁 Repeat: ON", "repeatOff": "🔁 Repeat", "speedLbl": "Speed", "themeCream": "📜 Cream", "themeSepia": "🌅 Sepia", "themeNight": "🌙 Night", "searchPh": "🔎 Filter surah (e.g. Kahf, Yasin, Mulk)...", "quickLbl": "Quick Picks:", "qKahf": "Al-Kahf", "qMulk": "Al-Mulk", "qYasin": "Ya-Sin", "qKursi": "Ayat al-Kursi", "qAmma": "Juz Amma", "bmSave": "🔖 Save Bookmark", "bmTitle": "Bookmarks", "bmSavedToast": "✅ Bookmark saved!", "khTitle": "Khatmah Progress", "khRem": "pages remaining for Khatmah (~{d} pages/day for 30 days)", "syHead": "📖 This Week's Quran School Assignment", "syOpenBtn": "🔊 Open Weekly Surah in Mushaf with Audio"}, "ar": {"juzLbl": "الجزء", "reciterLbl": "القارئ", "repeatOn": "🔁 تكرار: مفعّل", "repeatOff": "🔁 تكرار للحفظ", "speedLbl": "السرعة", "themeCream": "📜 كريمي", "themeSepia": "🌅 دافئ", "themeNight": "🌙 ليلي", "searchPh": "🔎 ابحث عن سورة (مثال: الكهف، الملك، يس)...", "quickLbl": "أوراد وسور سريعة:", "qKahf": "الكهف", "qMulk": "الملك", "qYasin": "يس", "qKursi": "آية الكرسي", "qAmma": "جزء عمّ", "bmSave": "🔖 حفظ علامة هنا", "bmTitle": "العلامات المحفوظة", "bmSavedToast": "✅ تم حفظ العلامة المرجعية!", "khTitle": "متابع الختمة", "khRem": "صفحة متبقية لإتمام الختمة (بمعدل ~{d} صفحة يومياً لشهر)", "syHead": "📖 مقرر الأسبوع لطلاب مدرسة القرآن", "syOpenBtn": "🔊 افتح سورة المقرر في المصحف مع التلاوة"}, "so": {"juzLbl": "Juz", "reciterLbl": "Qari", "repeatOn": "🔁 Ku-celin: SHIDAN", "repeatOff": "🔁 Ku-celin", "speedLbl": "Xawaare", "themeCream": "📜 Caadi", "themeSepia": "🌅 Diirran", "themeNight": "🌙 Habeen", "searchPh": "🔎 Raadi suurad (Kahf, Mulk, Yasin)...", "quickLbl": "Xulasho degdeg:", "qKahf": "Al-Kahf", "qMulk": "Al-Mulk", "qYasin": "Ya-Sin", "qKursi": "Aayatul Kursi", "qAmma": "Juz Camma", "bmSave": "🔖 Calaamadee", "bmTitle": "Calaamadaha", "bmSavedToast": "✅ Waa la calaamadeeyay!", "khTitle": "Horumarka Khatmada", "khRem": "bog ayaa ka haray Khatmada (~{d} bog/maalin)", "syHead": "📖 Casharka Usbuuca ee Dugsiga Quraanka", "syOpenBtn": "🔊 Fur Suuradda Casharka Cod leh"}, "tr": {"juzLbl": "Cüz", "reciterLbl": "Kâri", "repeatOn": "🔁 Tekrar: AÇIK", "repeatOff": "🔁 Tekrar", "speedLbl": "Hız", "themeCream": "📜 Krem", "themeSepia": "🌅 Sepya", "themeNight": "🌙 Gece", "searchPh": "🔎 Sure ara (Kehf, Mülk, Yasin)...", "quickLbl": "Hızlı Seçim:", "qKahf": "Kehf", "qMulk": "Mülk", "qYasin": "Yasin", "qKursi": "Âyetel Kürsî", "qAmma": "Amme Cüzü", "bmSave": "🔖 Yer İmi Ekle", "bmTitle": "Yer İmleri", "bmSavedToast": "✅ Yer imi kaydedildi!", "khTitle": "Hatim İlerlemesi", "khRem": "sayfa kaldı (~günde {d} sayfa / 30 gün)", "syHead": "📖 Kur'an Okulu Haftalık Ödevi", "syOpenBtn": "🔊 Haftalık Sureyi Sesli Aç"}, "ku": {"juzLbl": "Cuz", "reciterLbl": "Xwendevan", "repeatOn": "🔁 Dubare: VEKIRÎ", "repeatOff": "🔁 Dubare", "speedLbl": "Lez", "themeCream": "📜 Krem", "themeSepia": "🌅 Germ", "themeNight": "🌙 Şev", "searchPh": "🔎 Li sûreyê bigere (Kehf, Mulk, Yasîn)...", "quickLbl": "Hilbijartina Bilez:", "qKahf": "Kehf", "qMulk": "Mulk", "qYasin": "Yasîn", "qKursi": "Ayeta Kursî", "qAmma": "Cuzê Emme", "bmSave": "🔖 Nîşan Tomar bike", "bmTitle": "Nîşanên Tomarkirî", "bmSavedToast": "✅ Nîşan hat tomarkirin!", "khTitle": "Pêşveçûna Xetmê", "khRem": "rûpel mane (~{d} rûpel/roj)", "syHead": "📖 Dersa Hefteyê ya Dibistana Quranê", "syOpenBtn": "🔊 Sûreya Dersê bi Deng Veke"}, "ur": {"juzLbl": "پارہ", "reciterLbl": "قاری", "repeatOn": "🔁 تکرار: جاری", "repeatOff": "🔁 تکرار برائے حفظ", "speedLbl": "رفتار", "themeCream": "📜 کریم", "themeSepia": "🌅 سیپیا", "themeNight": "🌙 نائٹ", "searchPh": "🔎 سورت تلاش کریں (کہف، ملک، یٰس)...", "quickLbl": "فوری سورتیں:", "qKahf": "الکہف", "qMulk": "الملک", "qYasin": "یٰس", "qKursi": "آیت الکرسی", "qAmma": "پارہ عمّ", "bmSave": "🔖 بک مارک محفوظ کریں", "bmTitle": "محفوظ بک مارکس", "bmSavedToast": "✅ بک مارک محفوظ ہو گیا!", "khTitle": "ختمِ قرآن پیشرفت", "khRem": "صفحات باقی ہیں (30 دن کے لیے ~{d} صفحات روزانہ)", "syHead": "📖 قرآن اسکول کا ہفتہ وار سبق", "syOpenBtn": "🔊 ہفتہ وار سورت تلاوت کے ساتھ کھولیں"}, "fa": {"juzLbl": "جزء", "reciterLbl": "قاری", "repeatOn": "🔁 تکرار: فعال", "repeatOff": "🔁 تکرار برای حفظ", "speedLbl": "سرعت", "themeCream": "📜 کرم", "themeSepia": "🌅 گرم", "themeNight": "🌙 شب", "searchPh": "🔎 جستجوی سوره (کهف، ملک، یس)...", "quickLbl": "دسترسی سریع:", "qKahf": "کهف", "qMulk": "ملک", "qYasin": "یس", "qKursi": "آیت‌الکرسی", "qAmma": "جزء عمّ", "bmSave": "🔖 ذخیره نشانک", "bmTitle": "نشانک‌های من", "bmSavedToast": "✅ نشانک ذخیره شد!", "khTitle": "پیشرفت ختم قرآن", "khRem": "صفحه باقی‌مانده (حدود {d} صفحه در روز)", "syHead": "📖 درس هفته مکتب قرآن", "syOpenBtn": "🔊 باز کردن سوره هفته با تلاوت"}, "ps": {"juzLbl": "سپاره", "reciterLbl": "قاري", "repeatOn": "🔁 تکرار: فعال", "repeatOff": "🔁 تکرار د حفظ لپاره", "speedLbl": "چټکتیا", "themeCream": "📜 کریم", "themeSepia": "🌅 تود", "themeNight": "🌙 شپه", "searchPh": "🔎 سورت ولټوئ (کهف، ملک، یس)...", "quickLbl": "چټک سورتونه:", "qKahf": "کهف", "qMulk": "ملک", "qYasin": "یس", "qKursi": "آیت الکرسي", "qAmma": "دېرشمه سپاره", "bmSave": "🔖 نښه خوندي کړئ", "bmTitle": "خوندي شوې نښې", "bmSavedToast": "✅ نښه خوندي شوه!", "khTitle": "د ختم پرمختګ", "khRem": "مخونه پاتې دي (په ۳۰ ورځو کې ~{d} مخه/ورځ)", "syHead": "📖 د قرآن مدرسې د اونۍ درس", "syOpenBtn": "🔊 د اونۍ سورت له تلاوت سره خلاص کړئ"}};

  let quranReciter = localStorage.getItem("nks_qr_reciter") || "ar.alafasy";
  let quranAudioLoop = false;
  let quranAudioSpeed = Number(localStorage.getItem("nks_qr_speed") || "1") || 1;
  let quranTheme = localStorage.getItem("nks_qr_theme") || "cream"; // cream | sepia | night
  let quranSurahQuery = "";

  function loadQuranBookmarks() {
    try {
      const arr = JSON.parse(localStorage.getItem("nks_qr_bookmarks_v1") || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }
  function saveQuranBookmarks(arr) {
    try { localStorage.setItem("nks_qr_bookmarks_v1", JSON.stringify(arr.slice(0, 12))); } catch {}
  }

  function openQuranAtPage(pageNum, enableAudio) {
    quranPage = Math.max(1, Math.min(604, parseInt(pageNum, 10) || 1));
    localStorage.setItem("nks_quran_last_page", String(quranPage));
    if (enableAudio) quranShowAudio = true;
    openModal("modal-quran-reader");
  }
  window.NKS_OPEN_QURAN_AT = openQuranAtPage;

  async function renderQuranReaderModal() {
    ensureAmiriQuranFont();
    updateQuranReaderLabels();
    const body = document.getElementById("quran-reader-body");
    if (!body) return;

    const ui = getQuranUi();
    const qp = QURAN_PLUS_I18N[currentLang] || QURAN_PLUS_I18N.nb;
    const effectiveMode = quranViewMode || (currentLang === "ar" ? "book" : "trans");
    const activeTLang = quranTransLang || currentLang;
    const tCfg = QURAN_LANG_EDITIONS[activeTLang] || QURAN_LANG_EDITIONS.en;
    const curSurah = getSurahForPage(quranPage);
    const isSpread = effectiveMode === "book" && isWideQuranSpread();
    let curJuz = 1;
    for (let ji = 0; ji < QURAN_JUZ_PAGES.length; ji++) {
      if (quranPage >= QURAN_JUZ_PAGES[ji]) curJuz = ji + 1;
    }

    const extBtn = document.getElementById("btn-open-quran-external");
    if (extBtn) {
      extBtn.href = tCfg.qcom(quranPage);
      extBtn.textContent = ui.openQcom;
    }

    const qSq = quranSurahQuery.trim().toLowerCase();
    const matchingSurahs = qSq
      ? QURAN_SURAHS.filter(s => `${s[0]} ${s[1]} ${s[2]}`.toLowerCase().includes(qSq))
      : QURAN_SURAHS;

    const surahOptions = (matchingSurahs.length ? matchingSurahs : QURAN_SURAHS).map(s =>
      `<option value="${s[3]}" ${s[0] === curSurah[0] ? "selected" : ""}>${s[0]}. ${U.escapeHtml(isRtlLangCode(currentLang) ? s[1] : `${s[2]} – ${s[1]}`)}</option>`
    ).join("");

    const juzOptions = QURAN_JUZ_PAGES.map((pg, idx) =>
      `<option value="${pg}" ${idx + 1 === curJuz ? "selected" : ""}>${U.escapeHtml(qp.juzLbl)} ${idx + 1}</option>`
    ).join("");

    const reciterOptions = QURAN_RECITERS.map(rc =>
      `<option value="${rc.id}" ${rc.id === quranReciter ? "selected" : ""}>${U.escapeHtml(rc.name)}</option>`
    ).join("");

    const langOptions = Object.keys(QURAN_LANG_EDITIONS).map(k =>
      `<option value="${k}" ${k === activeTLang ? "selected" : ""}>${U.escapeHtml(QURAN_LANG_EDITIONS[k].label)}</option>`
    ).join("");

    const bookmarks = loadQuranBookmarks();
    const khPct = Math.max(1, Math.min(100, Math.round((quranPage / 604) * 100)));
    const khRemPages = Math.max(0, 604 - quranPage);
    const khDaily = Math.max(1, Math.ceil(khRemPages / 30));
    const audioSrc = `https://cdn.islamic.network/quran/audio-surah/128/${encodeURIComponent(quranReciter)}/${curSurah[0]}.mp3`;
    const shellSig = `${effectiveMode}::${isSpread ? 2 : 1}::${currentLang}::${activeTLang}::${quranShowAudio ? 1 : 0}::${quranReciter}::${bookmarks.length}`;
    const existingStage = document.getElementById("qr-book-stage");
    const canUpdateInPlace = Boolean(existingStage && body.dataset.qrShellSig === shellSig);

    if (canUpdateInPlace) {
      // Preserve reader viewport & scroll position seamlessly without destroying toolbar or <audio>!
      const prevH = existingStage.offsetHeight || 420;
      existingStage.style.minHeight = Math.max(420, prevH) + "px";
      existingStage.classList.add("is-page-loading");
      const pgInp = document.getElementById("qr-page-input");
      if (pgInp) pgInp.value = String(quranPage);
      const sSel = document.getElementById("qr-surah-select");
      if (sSel) sSel.value = String(curSurah[3]);
      const jSel = document.getElementById("qr-juz-select");
      if (jSel) jSel.value = String(QURAN_JUZ_PAGES[curJuz - 1] || 1);
      const prevB = document.getElementById("qr-btn-prev");
      const nextB = document.getElementById("qr-btn-next");
      const topPrevB = document.getElementById("qr-top-prev");
      const topNextB = document.getElementById("qr-top-next");
      const topPill = document.getElementById("qr-top-page-pill");
      const z9i = QR_ZEN_9[currentLang] || QR_ZEN_9.nb;
      if (prevB) prevB.disabled = quranPage <= 1;
      if (nextB) nextB.disabled = quranPage >= 604;
      if (topPrevB) topPrevB.disabled = quranPage <= 1;
      if (topNextB) topNextB.disabled = quranPage >= 604;
      if (topPill) topPill.textContent = z9i.pageShort(quranPage);
      const khPctEl = document.getElementById("qr-kh-pct");
      const khRemEl = document.getElementById("qr-kh-rem");
      const khFillEl = document.getElementById("qr-kh-fill");
      if (khPctEl) khPctEl.textContent = `${khPct}% (${quranPage}/604)`;
      if (khRemEl) khRemEl.textContent = String(khRemPages) + " " + qp.khRem.replace("{d}", String(khDaily));
      if (khFillEl) khFillEl.style.width = `${khPct}%`;
      const audEl = document.getElementById("qr-surah-audio");
      const audLbl = document.getElementById("qr-audio-surah-lbl");
      if (audLbl) audLbl.textContent = `${ui.audioLbl} — ${curSurah[1]}`;
      if (audEl && audEl.dataset.surahNum !== String(curSurah[0])) {
        const wasPlaying = !audEl.paused;
        audEl.dataset.surahNum = String(curSurah[0]);
        audEl.src = audioSrc;
        try { audEl.playbackRate = quranAudioSpeed; } catch {}
        if (wasPlaying) { try { audEl.play().catch(() => {}); } catch {} }
      }
    } else {
      body.dataset.qrShellSig = shellSig;
      body.innerHTML = `
      <div class="qr-toolbar">
        <div class="qr-toolbar-group">
          <button type="button" class="btn ${effectiveMode === "book" ? "btn-primary" : "btn-outline"} btn-sm" id="qr-mode-book">${U.escapeHtml(ui.modeBook)}</button>
          <button type="button" class="btn ${effectiveMode === "trans" ? "btn-primary" : "btn-outline"} btn-sm" id="qr-mode-trans">${U.escapeHtml(ui.modeTrans)}</button>
        </div>
        <div class="qr-toolbar-group">
          <input type="search" id="qr-surah-search" class="form-control" value="${U.escapeHtml(quranSurahQuery)}" placeholder="${U.escapeHtml(qp.searchPh)}" style="width:160px;padding:4px 8px;font-size:0.78rem;" />
          <select id="qr-surah-select" aria-label="${U.escapeHtml(ui.surahLbl)}">${surahOptions}</select>
          <select id="qr-juz-select" aria-label="${U.escapeHtml(qp.juzLbl)}">${juzOptions}</select>
          <label style="font-size:0.82rem;font-weight:700;display:inline-flex;align-items:center;gap:4px;">
            ${U.escapeHtml(ui.pageLbl)}:
            <input type="number" id="qr-page-input" min="1" max="604" value="${quranPage}" style="width:62px;" />
            <span style="opacity:0.7;">/ 604</span>
          </label>
        </div>
        ${effectiveMode === "trans" ? `<select id="qr-trans-lang-select">${langOptions}</select>` : ""}
        <div class="qr-spacer"></div>
        <div class="qr-toolbar-group">
          <button type="button" class="btn ${quranTheme === "cream" ? "btn-primary" : "btn-outline"} btn-sm qr-theme-btn" data-qr-theme="cream" title="${U.escapeHtml(qp.themeCream)}">📜</button>
          <button type="button" class="btn ${quranTheme === "sepia" ? "btn-primary" : "btn-outline"} btn-sm qr-theme-btn" data-qr-theme="sepia" title="${U.escapeHtml(qp.themeSepia)}">🌅</button>
          <button type="button" class="btn ${quranTheme === "night" ? "btn-primary" : "btn-outline"} btn-sm qr-theme-btn" data-qr-theme="night" title="${U.escapeHtml(qp.themeNight)}">🌙</button>
          <button type="button" class="btn btn-outline btn-sm" id="qr-font-dec" title="A-">A-</button>
          <button type="button" class="btn btn-outline btn-sm" id="qr-font-inc" title="A+">A+</button>
          <button type="button" class="btn btn-outline btn-sm" id="qr-add-bookmark" title="${U.escapeHtml(qp.bmSave)}">🔖</button>
          <button type="button" class="btn ${quranShowAudio ? "btn-gold" : "btn-outline"} btn-sm" id="qr-toggle-audio">🔊</button>
        </div>
      </div>

      <div class="qr-quick-bar">
        <span class="qr-quick-lbl">${U.escapeHtml(qp.quickLbl)}</span>
        <button type="button" class="qr-quick-chip" data-qr-jump="293">${U.escapeHtml(qp.qKahf)}</button>
        <button type="button" class="qr-quick-chip" data-qr-jump="562">${U.escapeHtml(qp.qMulk)}</button>
        <button type="button" class="qr-quick-chip" data-qr-jump="440">${U.escapeHtml(qp.qYasin)}</button>
        <button type="button" class="qr-quick-chip" data-qr-jump="42">${U.escapeHtml(qp.qKursi)}</button>
        <button type="button" class="qr-quick-chip" data-qr-jump="582">${U.escapeHtml(qp.qAmma)}</button>
      </div>

      <div class="qr-khatmah-bar">
        <div class="qr-khatmah-meta">
          <strong>📖 ${U.escapeHtml(qp.khTitle)}: <span id="qr-kh-pct" dir="ltr">${khPct}% (${quranPage}/604)</span></strong>
          <span id="qr-kh-rem">${U.escapeHtml(String(khRemPages) + " " + qp.khRem.replace("{d}", String(khDaily)))}</span>
        </div>
        <div class="qr-khatmah-track"><div class="qr-khatmah-fill" id="qr-kh-fill" style="width:${khPct}%;"></div></div>
        ${bookmarks.length ? `
          <div class="qr-bm-row">
            <span class="qr-quick-lbl">🔖 ${U.escapeHtml(qp.bmTitle)}:</span>
            ${bookmarks.map((bm, bi) => `
              <span class="qr-bm-pill">
                <button type="button" class="qr-bm-go" data-qr-jump="${bm.page}">${U.escapeHtml(bm.label)} (${bm.page})</button>
                <button type="button" class="qr-bm-del" data-bm-idx="${bi}" aria-label="Remove">&times;</button>
              </span>`).join("")}
          </div>` : ""}
      </div>

      ${quranShowAudio ? `
        <div class="qr-audio-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;width:100%;justify-content:space-between;">
            <span id="qr-audio-surah-lbl" style="font-size:0.84rem;font-weight:700;color:var(--andalus-deep);">${U.escapeHtml(ui.audioLbl)} — ${U.escapeHtml(curSurah[1])}</span>
            <div style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <select id="qr-reciter-select" aria-label="${U.escapeHtml(qp.reciterLbl)}" style="font-size:0.78rem;padding:3px 7px;border-radius:7px;border:1px solid #cbd7e6;">${reciterOptions}</select>
              <button type="button" class="btn ${quranAudioLoop ? "btn-gold" : "btn-outline"} btn-sm" id="qr-audio-loop" style="padding:3px 8px;font-size:0.76rem;">${U.escapeHtml(quranAudioLoop ? qp.repeatOn : qp.repeatOff)}</button>
              <select id="qr-audio-speed" aria-label="${U.escapeHtml(qp.speedLbl)}" style="font-size:0.78rem;padding:3px 6px;border-radius:7px;border:1px solid #cbd7e6;">
                <option value="0.75" ${quranAudioSpeed === 0.75 ? "selected" : ""}>0.75x</option>
                <option value="1" ${quranAudioSpeed === 1 ? "selected" : ""}>1.0x</option>
                <option value="1.25" ${quranAudioSpeed === 1.25 ? "selected" : ""}>1.25x</option>
              </select>
            </div>
          </div>
          <audio id="qr-surah-audio" data-surah-num="${curSurah[0]}" controls preload="none" ${quranAudioLoop ? "loop" : ""} src="${safeHref(audioSrc)}" style="width:100%;"></audio>
        </div>` : ""}

      <div class="qr-top-nav-bar" id="qr-top-nav-bar">
        <button type="button" class="btn btn-primary btn-sm qr-top-nav-btn" id="qr-top-prev" ${quranPage <= 1 ? "disabled" : ""}>${U.escapeHtml(ui.prevPage)}</button>
        <span class="qr-top-page-pill" id="qr-top-page-pill" dir="ltr">${U.escapeHtml((QR_ZEN_9[currentLang] || QR_ZEN_9.nb).pageShort(quranPage))}</span>
        <button type="button" class="btn btn-primary btn-sm qr-top-nav-btn" id="qr-top-next" ${quranPage >= 604 ? "disabled" : ""}>${U.escapeHtml(ui.nextPage)}</button>
        <button type="button" class="btn btn-outline btn-sm btn-qr-mob-tools" id="qr-btn-mob-tools" aria-expanded="false">${U.escapeHtml((MOBILE_UI_9[currentLang] || MOBILE_UI_9.nb).qrTools)}</button>
        <button type="button" class="btn ${quranZenMode ? "btn-gold" : "btn-outline"} btn-sm qr-zen-btn" id="qr-btn-zen" aria-pressed="${quranZenMode ? "true" : "false"}">${U.escapeHtml(quranZenMode ? (QR_ZEN_9[currentLang] || QR_ZEN_9.nb).off : (QR_ZEN_9[currentLang] || QR_ZEN_9.nb).on)}</button>
      </div>

      <div class="qr-book-stage qr-theme-${U.escapeHtml(quranTheme)}" id="qr-book-stage">
        <div style="text-align:center;padding:48px 16px;font-weight:700;color:var(--andalus-deep);">
          📖 ${U.escapeHtml(ui.loading)}
        </div>
      </div>

      <div class="qr-nav-bar">
        <button type="button" class="btn btn-primary btn-sm" id="qr-btn-prev" ${quranPage <= 1 ? "disabled" : ""}>${U.escapeHtml(ui.prevPage)}</button>
        <span style="font-size:0.8rem;color:var(--ink-muted);text-align:center;">${U.escapeHtml(ui.swipeHint)}</span>
        <button type="button" class="btn btn-primary btn-sm" id="qr-btn-next" ${quranPage >= 604 ? "disabled" : ""}>${U.escapeHtml(ui.nextPage)}</button>
      </div>
    `;

    // Bind toolbar, reciter, speed, repeat, theme, bookmarks & navigation controls
    const qrAudioEl = document.getElementById("qr-surah-audio");
    if (qrAudioEl) {
      try { qrAudioEl.playbackRate = quranAudioSpeed; } catch {}
      qrAudioEl.addEventListener("play", () => {
        stopAdhanAudio();
        if (window.NKS_INTERACTIVE_GUIDES && typeof window.NKS_INTERACTIVE_GUIDES.stopAudio === "function") {
          try { window.NKS_INTERACTIVE_GUIDES.stopAudio(); } catch {}
        }
      });
    }
    const recSel = document.getElementById("qr-reciter-select");
    if (recSel) recSel.addEventListener("change", (e) => {
      quranReciter = e.target.value || "ar.alafasy";
      try { localStorage.setItem("nks_qr_reciter", quranReciter); } catch {}
      renderQuranReaderModal();
    });
    const loopBtn = document.getElementById("qr-audio-loop");
    if (loopBtn) loopBtn.addEventListener("click", () => {
      quranAudioLoop = !quranAudioLoop;
      const aud = document.getElementById("qr-surah-audio");
      if (aud) aud.loop = quranAudioLoop;
      loopBtn.textContent = quranAudioLoop ? qp.repeatOn : qp.repeatOff;
      loopBtn.classList.toggle("btn-gold", quranAudioLoop);
      loopBtn.classList.toggle("btn-outline", !quranAudioLoop);
    });
    const spdSel = document.getElementById("qr-audio-speed");
    if (spdSel) spdSel.addEventListener("change", (e) => {
      quranAudioSpeed = Number(e.target.value) || 1;
      try { localStorage.setItem("nks_qr_speed", String(quranAudioSpeed)); } catch {}
      const aud = document.getElementById("qr-surah-audio");
      if (aud) { try { aud.playbackRate = quranAudioSpeed; } catch {} }
    });
    const sSearch = document.getElementById("qr-surah-search");
    if (sSearch) sSearch.addEventListener("input", () => {
      quranSurahQuery = sSearch.value;
      const qLow = quranSurahQuery.trim().toLowerCase();
      const matches = qLow ? QURAN_SURAHS.filter(s => `${s[0]} ${s[1]} ${s[2]}`.toLowerCase().includes(qLow)) : QURAN_SURAHS;
      const sSel = document.getElementById("qr-surah-select");
      if (sSel) {
        const list = matches.length ? matches : QURAN_SURAHS;
        sSel.innerHTML = list.map(s =>
          `<option value="${s[3]}" ${s[0] === curSurah[0] ? "selected" : ""}>${s[0]}. ${U.escapeHtml(isRtlLangCode(currentLang) ? s[1] : `${s[2]} – ${s[1]}`)}</option>`
        ).join("");
      }
    });
    body.querySelectorAll(".qr-theme-btn").forEach(btn => btn.addEventListener("click", () => {
      quranTheme = btn.dataset.qrTheme || "cream";
      try { localStorage.setItem("nks_qr_theme", quranTheme); } catch {}
      const stg = document.getElementById("qr-book-stage");
      if (stg) {
        stg.classList.remove("qr-theme-cream", "qr-theme-sepia", "qr-theme-night");
        stg.classList.add("qr-theme-" + quranTheme);
      }
      body.querySelectorAll(".qr-theme-btn").forEach(b => {
        const isAct = (b.dataset.qrTheme || "cream") === quranTheme;
        b.classList.toggle("active", isAct);
      });
    }));
    body.querySelectorAll("[data-qr-jump]").forEach(btn => btn.addEventListener("click", () => {
      quranPage = Math.max(1, Math.min(604, parseInt(btn.dataset.qrJump, 10) || 1));
      localStorage.setItem("nks_quran_last_page", String(quranPage));
      renderQuranReaderModal();
    }));
    const addBmBtn = document.getElementById("qr-add-bookmark");
    if (addBmBtn) addBmBtn.addEventListener("click", () => {
      const list = loadQuranBookmarks().filter(x => x.page !== quranPage);
      list.unshift({ page: quranPage, label: isRtlLangCode(currentLang) ? curSurah[1] : curSurah[2] });
      saveQuranBookmarks(list);
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(qp.bmSavedToast, "success", 2800);
      renderQuranReaderModal();
    });
    body.querySelectorAll(".qr-bm-del").forEach(btn => btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.bmIdx);
      const list = loadQuranBookmarks();
      if (idx >= 0 && idx < list.length) {
        list.splice(idx, 1);
        saveQuranBookmarks(list);
        renderQuranReaderModal();
      }
    }));

    document.getElementById("qr-mode-book").addEventListener("click", () => { quranViewMode = "book"; renderQuranReaderModal(); });
    document.getElementById("qr-mode-trans").addEventListener("click", () => { quranViewMode = "trans"; renderQuranReaderModal(); });
    document.getElementById("qr-surah-select").addEventListener("change", (e) => {
      quranPage = Math.max(1, Math.min(604, parseInt(e.target.value, 10) || 1));
      quranLastFlipDir = "next";
      localStorage.setItem("nks_quran_last_page", String(quranPage));
      renderQuranReaderModal();
    });
    const jSel = document.getElementById("qr-juz-select");
    if (jSel) jSel.addEventListener("change", (e) => {
      quranPage = Math.max(1, Math.min(604, parseInt(e.target.value, 10) || 1));
      quranLastFlipDir = "next";
      localStorage.setItem("nks_quran_last_page", String(quranPage));
      renderQuranReaderModal();
    });
    document.getElementById("qr-page-input").addEventListener("change", (e) => {
      quranPage = Math.max(1, Math.min(604, parseInt(e.target.value, 10) || 1));
      quranLastFlipDir = "next";
      localStorage.setItem("nks_quran_last_page", String(quranPage));
      renderQuranReaderModal();
    });
    const tSel = document.getElementById("qr-trans-lang-select");
    if (tSel) tSel.addEventListener("change", (e) => { quranTransLang = e.target.value; renderQuranReaderModal(); });
    const applyQuranFontLive = (delta) => {
      quranFontManual = true;
      quranFontRem = Math.max(0.92, Math.min(2.35, +(quranFontRem + delta).toFixed(2)));
      try { localStorage.setItem("nks_qr_font", String(quranFontRem)); } catch {}
      body.querySelectorAll(".qr-arabic-flow, .qr-trans-ar, .qr-ayah-ar").forEach(el => {
        el.style.fontSize = quranFontRem + "rem";
        el.style.lineHeight = "";
      });
    };
    document.getElementById("qr-font-dec").addEventListener("click", () => applyQuranFontLive(-0.12));
    document.getElementById("qr-font-inc").addEventListener("click", () => applyQuranFontLive(0.12));
    document.getElementById("qr-toggle-audio").addEventListener("click", () => { quranShowAudio = !quranShowAudio; renderQuranReaderModal(); });
    document.getElementById("qr-btn-prev").addEventListener("click", () => stepQuranPage(-1));
    document.getElementById("qr-btn-next").addEventListener("click", () => stepQuranPage(1));
    document.getElementById("qr-top-prev")?.addEventListener("click", () => stepQuranPage(-1));
    document.getElementById("qr-top-next")?.addEventListener("click", () => stepQuranPage(1));
    const qrModalWrap = document.getElementById("modal-quran-reader");
    if (qrModalWrap) qrModalWrap.classList.toggle("is-qr-zen", !!quranZenMode);
    const qrMobToolsBtn = document.getElementById("qr-btn-mob-tools");
    if (qrMobToolsBtn) qrMobToolsBtn.addEventListener("click", () => {
      const mEl = document.getElementById("modal-quran-reader");
      if (!mEl) return;
      const openNow = mEl.classList.toggle("is-qr-tools-open");
      qrMobToolsBtn.setAttribute("aria-expanded", openNow ? "true" : "false");
      qrMobToolsBtn.classList.toggle("btn-gold", openNow);
      qrMobToolsBtn.classList.toggle("btn-outline", !openNow);
      requestAnimationFrame(() => fitQuranStageToViewport());
    });
        const zenBtn = document.getElementById("qr-btn-zen");
    if (zenBtn) zenBtn.addEventListener("click", () => {
      quranZenMode = !quranZenMode;
      try { localStorage.setItem("nks_qr_zen", quranZenMode ? "1" : "0"); } catch {}
      const mEl = document.getElementById("modal-quran-reader");
      if (mEl) mEl.classList.toggle("is-qr-zen", quranZenMode);
      const z9 = QR_ZEN_9[currentLang] || QR_ZEN_9.nb;
      zenBtn.textContent = quranZenMode ? z9.off : z9.on;
      zenBtn.setAttribute("aria-pressed", quranZenMode ? "true" : "false");
      zenBtn.classList.toggle("btn-gold", quranZenMode);
      zenBtn.classList.toggle("btn-outline", !quranZenMode);
      requestAnimationFrame(() => fitQuranStageToViewport());
    });

    // Touch swipe page flipping on mobile
    const stageBind = document.getElementById("qr-book-stage");
    let touchStartX = null;
    if (stageBind) {
      stageBind.addEventListener("touchstart", (ev) => {
        if (ev.touches && ev.touches.length === 1) touchStartX = ev.touches[0].clientX;
      }, { passive: true });
      stageBind.addEventListener("touchend", (ev) => {
        if (touchStartX === null || !ev.changedTouches || !ev.changedTouches.length) return;
        const dx = ev.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 55) {
          // In RTL Arabic book: swipe right => next page, swipe left => prev page
          const isRtlBook = effectiveMode === "book" || isRtlLangCode(currentLang);
          if (isRtlBook) stepQuranPage(dx > 0 ? 1 : -1);
          else stepQuranPage(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    } // end if (!canUpdateInPlace)

    // Fetch & render Mushaf pages (scroll-locked & smooth!)
    const stage = document.getElementById("qr-book-stage");
    if (!stage) return;
    const myToken = ++quranRenderToken;
    const flipCls = quranLastFlipDir === "next" ? "qr-flip-next" : (quranLastFlipDir === "prev" ? "qr-flip-prev" : "");
    quranLastFlipDir = "";

    try {
      if (effectiveMode === "book") {
        if (isSpread && quranPage < 604) {
          // Align spread: page 1 (Al-Fatihah) + page 2 (Al-Baqarah) OR odd right + even left
          const rightP = quranPage;
          const leftP = Math.min(604, quranPage + 1);
          const [pRight, pLeft] = await Promise.all([
            fetchQuranPageEdition(rightP, "quran-uthmani"),
            fetchQuranPageEdition(leftP, "quran-uthmani")
          ]);
          if (myToken !== quranRenderToken) return;
          stage.innerHTML = `<div class="qr-book-spread ${flipCls}">${buildMushafSinglePageHtml(pRight, rightP, ui)}${buildMushafSinglePageHtml(pLeft, leftP, ui)}</div>`;
        } else {
          const pData = await fetchQuranPageEdition(quranPage, "quran-uthmani");
          if (myToken !== quranRenderToken) return;
          stage.innerHTML = `<div class="qr-book-spread single-page ${flipCls}">${buildMushafSinglePageHtml(pData, quranPage, ui)}</div>`;
        }
      } else {
        const [arData, trData] = await Promise.all([
          fetchQuranPageEdition(quranPage, "quran-uthmani"),
          fetchQuranPageEdition(quranPage, tCfg.edition).catch(() => fetchQuranPageEdition(quranPage, "en.sahih").catch(() => null))
        ]);
        if (myToken !== quranRenderToken) return;
        stage.innerHTML = `<div class="qr-book-spread single-page ${flipCls}">${buildTranslationPageHtml(arData, trData, quranPage, ui, activeTLang)}</div>`;
      }
    } catch (err) {
      if (myToken !== quranRenderToken) return;
      stage.innerHTML = `
        <div class="alert-box alert-warn" style="text-align:center;padding:22px;">
          <p style="margin:0 0 12px;font-weight:700;">⚠️ ${U.escapeHtml(ui.errLoad)}</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="qr-retry-btn">↻ ${U.escapeHtml(ui.retry)}</button>
            <a href="${U.escapeHtml(tCfg.qcom(quranPage))}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">${U.escapeHtml(ui.openQcom)}</a>
          </div>
        </div>`;
      const rb = document.getElementById("qr-retry-btn");
      if (rb) rb.addEventListener("click", () => renderQuranReaderModal());
    } finally {
      if (myToken === quranRenderToken && stage) {
        stage.classList.remove("is-page-loading");
        stage.style.minHeight = "";
        stage.scrollTop = 0;
        requestAnimationFrame(() => fitQuranStageToViewport());
      }
    }
  }

  let qsShowAllArchive = false;
  let contactPreselectSubIdx = -1;

  const QS_EXTRA_9 = {
    nb: { regBtn: "📝 Påmelding / Kontakt Koranskolen", showAll: (n) => `Vis hele arkivet (${n})`, showLess: "Vis færre", waSylHead: "📖 Ukens pensum – Koranskolen (Harstad)" },
    en: { regBtn: "📝 Register Student / Contact Quran School", showAll: (n) => `Show Full Archive (${n})`, showLess: "Show Less", waSylHead: "📖 Weekly Syllabus – Harstad Quran School" },
    ar: { regBtn: "📝 تسجيل طالب / تواصل مع مدرسة القرآن", showAll: (n) => `عرض كل الأرشيف (${n})`, showLess: "عرض أقل", waSylHead: "📖 المنهج الأسبوعي – مدرسة القرآن الكريم (هارستاد)" },
    ur: { regBtn: "📝 طالب علم کا اندراج / قرآن اسکول سے رابطہ", showAll: (n) => `مکمل آرکائیو دیکھیں (${n})`, showLess: "کم دکھائیں", waSylHead: "📖 ہفتہ وار نصاب – ہارسٹاڈ قرآن اسکول" },
    fa: { regBtn: "📝 ثبت‌نام شاگرد / تماس با مدرسه قرآن", showAll: (n) => `نمایش کل بایگانی (${n})`, showLess: "نمایش کمتر", waSylHead: "📖 برنامه هفتگی – مدرسه قرآن هارستاد" },
    ps: { regBtn: "📝 د زده‌کوونکي نوم‌لیکنه / له قرآن مدرسې سره اړیکه", showAll: (n) => `ټول آرشیف وښایاست (${n})`, showLess: "لږ وښایاست", waSylHead: "📖 اونیز نصاب – د هارسټاد د قرآن مدرسه" },
    so: { regBtn: "📝 Diiwaangeli Arday / La xiriir Dugsiga Quraanka", showAll: (n) => `Muuji dhammaan (${n})`, showLess: "Muuji in yar", waSylHead: "📖 Manhajka Toddobaadlaha – Dugsiga Quraanka Harstad" },
    tr: { regBtn: "📝 Öğrenci Kaydı / Kuran Okulu İletişim", showAll: (n) => `Tüm Arşivi Göster (${n})`, showLess: "Daha Az Göster", waSylHead: "📖 Haftalık Müfredat – Harstad Kuran Okulu" },
    ku: { regBtn: "📝 Tomarkirina Xwendekaran / Têkilî bi Dibistana Quranê", showAll: (n) => `Hemû Arşîvê Nîşan Bide (${n})`, showLess: "Kêmtir Nîşan Bide", waSylHead: "📖 Bernameya Heftane – Dibistana Quranê Harstad" }
  };

  function renderQuranSchoolModal() {
    const body = document.getElementById("quran-school-body");
    if (!body) return;
    const qs = S.get().quranSchool || {};
    const vis = S.get().visibility || {};
    const qp = QURAN_PLUS_I18N[currentLang] || QURAN_PLUS_I18N.nb;
    const showKnight = vis.quranKnight !== false;
    const showArchive = vis.quranKnightArchive !== false;
    const showSchedule = vis.quranSchedule !== false;
    const showSyllabus = vis.quranSyllabus !== false;
    const kn = qs.knight || {};
    const syl = qs.weeklySyllabus || null;
    const qNews = getSortedNews().filter(n => n.category === "quran");

    const qx = QS_EXTRA_9[currentLang] || QS_EXTRA_9.nb;
    const knightHtml = showKnight ? `
      <div class="knight-banner">
        <img src="${safeImg(kn.photo, "images/activity-school.jpg")}" class="knight-photo" alt="${U.escapeHtml(getVerbatimKnightName(kn.name))}" width="92" height="92" loading="lazy" decoding="async" />
        <div class="knight-info">
          <span class="knight-badge">🏆 ${U.escapeHtml(U.tMain("knightTitle"))} — ${U.escapeHtml(U.pickLang(kn.month, currentLang))}</span>
          <h4 dir="auto">🌟 ${U.escapeHtml(getVerbatimKnightName(kn.name))}</h4>
          <p style="margin:0 0 6px;font-size:0.9rem;color:var(--ink);">${U.escapeHtml(U.pickLang(kn.message, currentLang))}</p>
          <small style="color:var(--ink-muted);">${U.escapeHtml(U.tMain("knightSubtitle"))}</small>
        </div>
      </div>` : "";

    const scheduleHtml = showSchedule ? `
      <div class="alert-box alert-info" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <span>🕒 <strong>${U.escapeHtml(U.pickLang(qs.schedule, currentLang))}</strong></span>
        <button type="button" class="btn btn-primary btn-sm" id="btn-qs-register-contact">${U.escapeHtml(qx.regBtn)}</button>
      </div>` : `<div style="margin-bottom:10px;"><button type="button" class="btn btn-primary btn-sm" id="btn-qs-register-contact">${U.escapeHtml(qx.regBtn)}</button></div>`;

    const sylSurah = (syl && syl.surahNum) ? QURAN_SURAHS.find(s => s[0] === Number(syl.surahNum)) : null;
    const sylPage = (syl && Number(syl.page) >= 1 && Number(syl.page) <= 604) ? Number(syl.page) : (sylSurah ? sylSurah[3] : 582);
    const sylTitleTxt = syl && syl.title ? U.pickLang(syl.title, currentLang) : (sylSurah ? `${sylSurah[1]} — ${sylSurah[2]}` : "");
    const sylNoteTxt = syl && syl.note ? U.pickLang(syl.note, currentLang) : "";
    const sylWaText = [
      qx.waSylHead,
      sylTitleTxt ? `✨ ${sylTitleTxt} (p. ${sylPage})` : "",
      sylNoteTxt || "",
      `🏛️ ${U.tMain("brandName")} – Harstad`,
      `🌐 https://norkultursenter.no/`
    ].filter(Boolean).join("\n");
    const syllabusHtml = (showSyllabus && syl && syl.enabled !== false && (sylTitleTxt || sylSurah)) ? `
      <div class="qs-syllabus-card">
        <div>
          <strong style="color:var(--andalus-deep);display:block;font-size:0.94rem;">${U.escapeHtml(qp.syHead)}</strong>
          <div style="font-size:0.88rem;font-weight:700;color:#704c0c;margin-top:3px;">${U.escapeHtml(sylTitleTxt)}</div>
          ${sylNoteTxt ? `<p style="margin:4px 0 0;font-size:0.84rem;color:#334155;">${U.escapeHtml(sylNoteTxt)}</p>` : ""}
        </div>
        <div style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold btn-sm" id="btn-qs-open-syllabus" data-syl-page="${sylPage}">${U.escapeHtml(qp.syOpenBtn)}</button>
          <button type="button" class="btn-wa-share" data-wa-text="${U.escapeHtml(sylWaText)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
        </div>
      </div>` : "";

    const allArchive = Array.isArray(qs.knightArchive) ? qs.knightArchive : [];
    const visArchive = qsShowAllArchive ? allArchive : allArchive.slice(0, 6);
    const archiveHtml = (showArchive && allArchive.length) ? `
      <h4 style="margin:16px 0 8px;color:var(--andalus-deep);">🏅 ${U.escapeHtml(U.tMain("knightArchive"))}</h4>
      <div class="board-grid">
        ${visArchive.map(a => `
          <div class="board-card">
            <span class="board-role-badge">${U.escapeHtml(U.pickLang(a.month, currentLang))}</span>
            <h4 dir="auto">⭐ ${U.escapeHtml(getVerbatimKnightName(a.name))}</h4>
            <p class="board-bio">${U.escapeHtml(U.pickLang(a.message, currentLang))}</p>
          </div>
        `).join("")}
      </div>
      ${allArchive.length > 6 ? `<div style="text-align:center;margin-top:10px;"><button type="button" class="btn btn-outline btn-sm" id="btn-qs-toggle-archive">${U.escapeHtml(qsShowAllArchive ? qx.showLess : qx.showAll(allArchive.length))}</button></div>` : ""}` : "";

    body.innerHTML = `
      ${knightHtml}
      ${scheduleHtml}
      ${syllabusHtml}
      <p style="font-size:0.95rem;line-height:1.75;">${U.escapeHtml(U.pickLang(qs.description, currentLang))}</p>

      ${archiveHtml}

      ${qNews.length ? `<h4 style="margin:20px 0 10px;color:var(--andalus-deep);">📖 ${U.escapeHtml(U.tMain("catQuran"))}</h4><div class="news-grid">${qNews.map(buildNewsCardHtml).join("")}</div>` : ""}
    `;

    const openSylBtn = document.getElementById("btn-qs-open-syllabus");
    if (openSylBtn) {
      openSylBtn.addEventListener("click", () => {
        const pg = parseInt(openSylBtn.dataset.sylPage, 10) || 582;
        closeModal(document.getElementById("modal-quran-school"));
        openQuranAtPage(pg, true);
      });
    }
    document.getElementById("btn-qs-toggle-archive")?.addEventListener("click", () => {
      qsShowAllArchive = !qsShowAllArchive;
      renderQuranSchoolModal();
    });
    document.getElementById("btn-qs-register-contact")?.addEventListener("click", () => {
      contactActiveTab = "message";
      contactPreselectSubIdx = 1; // Quran School & Registration option
      closeModal(document.getElementById("modal-quran-school"));
      openModal("modal-contact");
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

  const MOSQUE_PLAN_UI = {
    nb: {
      tabCurrent: "🕌 Dagens moské & Qibla",
      tabVision: "🏗️ Fremtidsvisjon & plantegninger",
      tabPlan: "📋 Gjennomføringsplan & faser",
      calloutText: "Se hvordan vi planlegger å oppgradere hele moskeen i Strandgata 19 – med innvendig og utvendig planløsning samt faser.",
      calloutBtnVision: "🏗️ Se fremtidige planer",
      calloutBtnPlan: "📋 Se gjennomføringsplan",
      visionBannerTitle: "Fremtidsvisjon – Nor Kultursenter Harstad etter helhetsoppgradering",
      interiorTitle: "📐 Innvendig plantegning & romfordeling (etter oppgradering)",
      exteriorTitle: "🏛️ Utvendig plan, fasade & tilgjengelighet",
      schematicInteriorNote: "Illustrativ planoversikt – styret kan laste opp endelige arkitekttegninger/3D-bilder direkte fra kontrollpanelet.",
      schematicExteriorNote: "Illustrativ fasadeskisse av senterbygget i Strandgata 19 – kan erstattes med arkitekttegning eller 3D-modell fra kontrollpanelet.",
      zoomHint: "🔍 Klikk på tegningen for å åpne i full størrelse",
      svgMenHall: "Hovedbønnesal (Menn)",
      svgQibla: "Qibla 146° SØ",
      svgWomenHall: "Bønnesal (Kvinner)",
      svgWudu: "Oppvarmet Wudu & HC",
      svgSchool: "Koranskolen (Klasserom)",
      svgFamily: "Familierom & Kjøkken",
      svgOffice: "Bibliotek & Kontor",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "Tak, snøsikring & isolasjon",
      svgSign: "NOR KULTURSENTER HARSTAD",
      svgRamp: "Rampe / HC-inngang",
      svgHeat: "Varmepumpe & Energi",
      svgPark: "Parkering & Barnevogn",
      interiorZones: [
        { icon: "🕌", t: "Hovedbønnesal (Menn)", d: "Utvidet sal orientert mot Qibla (146° SØ) med akustikkplater, varm belysning, nytt teppe og moderne lydanlegg." },
        { icon: "🧕", t: "Bønnesal for kvinner", d: "Skjermet, lys og komfortabel bønnesal med egen inngang, lydoverføring og rolig barnekrok." },
        { icon: "💧", t: "Oppvarmede Wudu- & HC-rom", d: "Moderne, sklisikre og oppvarmede vaskerom for menn og kvinner, inkludert universelt utformet toalett." },
        { icon: "📖", t: "Koranskolens klasserom", d: "Lyse undervisningsrom med tavler og ergonomiske pulter for barn og ungdom i helgene." },
        { icon: "☕", t: "Familie-, ungdomsrom & kjøkken", d: "Fellesareal for sosialt samvær, foredrag, Ramadan-iftar og ungdomskvelder." },
        { icon: "📚", t: "Bibliotek & administrasjon", d: "Stille lesehjørne med flerspråklig litteratur samt ryddig kontor for styret og rådgivning." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "Bevaringsverdig fasade & tak", d: "Skånsom rehabilitering av byggets historiske fasade, taktekking og sikker snø-/vanndrenering." },
        { icon: "❄️", t: "Arktisk isolasjon & oppvarming", d: "Etterisolering, nye energieffektive vinduer og varmepumper som gir lun varme og lavere strømregning." },
        { icon: "♿", t: "Universell utforming (Rampe)", d: "Trinnfri adkomst for rullestol, eldre og barnevogner med varm, innbydende utebelysning." },
        { icon: "🪧", t: "Verdig skilting & uteområde", d: "Tydelig NKS-skilt mot Strandgata, ryddig inngangsparti samt sone for sykler og parkering." }
      ],
      planBannerTitle: "Gjennomføringsplan, styring & kvalitetssikring",
      overallLbl: "Samlet fremdrift i vedlikeholdsplanen",
      stDone: "✅ Fullført",
      stProg: "🔨 Pågår nå",
      stPlan: "🗓️ Planlagt",
      pdfHead: "📄 Vedlagte arkitekttegninger & prosjektplan (PDF)",
      pdfOpen: "Åpne PDF ↗",
      pdfDl: "⬇️ Last ned PDF",
      supportCtaTitle: "💛 Vil du bidra til oppgraderingen av moskeen?",
      supportCtaDesc: "Alle bidrag – faste månedlige gaver eller engangsbeløp – går direkte til vedlikehold og utvikling av Strandgata 19.",
      supportCtaBtn: "💛 Støtt prosjektet nå"
    },
    en: {
      tabCurrent: "🕌 Current Mosque & Qibla",
      tabVision: "🏗️ Post-Renovation Vision & Plans",
      tabPlan: "📋 Execution Plan & Phases",
      calloutText: "Explore how we plan to fully renovate Strandgata 19 — including interior & exterior floorplans and our phased execution roadmap.",
      calloutBtnVision: "🏗️ View Future Plans",
      calloutBtnPlan: "📋 View Execution Plan",
      visionBannerTitle: "Future Vision – Nor Kultursenter Harstad After Full Renovation",
      interiorTitle: "📐 Interior Floorplan & Space Allocation (Post-Renovation)",
      exteriorTitle: "🏛️ Exterior Plan, Facade & Accessibility",
      schematicInteriorNote: "Illustrative schematic layout — the board can upload final architectural blueprints or 3D renders directly from the Admin Panel.",
      schematicExteriorNote: "Illustrative exterior schematic of the center building at Strandgata 19 — replaceable with official architectural drawings from the Admin Panel.",
      zoomHint: "🔍 Click blueprint image to view full size",
      svgMenHall: "Men's Main Prayer Hall",
      svgQibla: "Qibla 146° SE",
      svgWomenHall: "Women's Prayer Hall",
      svgWudu: "Heated Wudu & Accessible WC",
      svgSchool: "Quran School Classrooms",
      svgFamily: "Family Hall & Kitchen",
      svgOffice: "Library & Office",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "Roof, Snow Drainage & Insulation",
      svgSign: "NOR KULTURSENTER HARSTAD",
      svgRamp: "Step-Free Ramp Entry",
      svgHeat: "Heat Pumps & Energy",
      svgPark: "Parking & Stroller Bay",
      interiorZones: [
        { icon: "🕌", t: "Men's Main Prayer Hall", d: "Expanded Qibla-aligned hall (146° SE) with acoustic ceiling panels, warm LED lighting, new prayer carpet, and clear audio." },
        { icon: "🧕", t: "Women's Prayer Hall", d: "Bright, private hall with dedicated entrance, clear audio link, and a calm family/mother-child corner." },
        { icon: "💧", t: "Heated Wudu & Accessible WC", d: "Modern, slip-resistant heated ablution rooms for men and women plus a wheelchair-accessible restroom." },
        { icon: "📖", t: "Quran School Classrooms", d: "Well-lit classrooms with modern boards and comfortable seating for weekend Quran and Arabic lessons." },
        { icon: "☕", t: "Family/Youth Hall & Kitchen", d: "Welcoming shared lounge for community gatherings, Ramadan iftar, lectures, and youth evenings." },
        { icon: "📚", t: "Library & Center Office", d: "Quiet multilingual reading nook and organized administrative office for board services and counseling." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "Historic Facade & Roof", d: "Careful restoration of the building's historic facade, roof weatherproofing, and Arctic snow/rain drainage." },
        { icon: "❄️", t: "Arctic Insulation & Heating", d: "Upgraded thermal insulation, energy-efficient windows, and modern heat pumps for warm winters and lower energy costs." },
        { icon: "♿", t: "Accessible Entrance (Ramp)", d: "Step-free ramp for wheelchairs, elders, and strollers complemented by warm welcoming entrance lighting." },
        { icon: "🪧", t: "Dignified Signage & Grounds", d: "Clear NKS exterior sign facing Strandgata, tidy courtyard, and organized parking/bike bay." }
      ],
      planBannerTitle: "Implementation Strategy, Governance & Quality Assurance",
      overallLbl: "Overall Renovation Plan Progress",
      stDone: "✅ Completed",
      stProg: "🔨 In Progress",
      stPlan: "🗓️ Planned",
      pdfHead: "📄 Architectural Blueprints & Renovation Plan (PDF)",
      pdfOpen: "Open PDF ↗",
      pdfDl: "⬇️ Download PDF",
      supportCtaTitle: "💛 Would you like to support the mosque renovation?",
      supportCtaDesc: "Every contribution — monthly recurring gifts or one-time donations — goes directly toward upgrading Strandgata 19.",
      supportCtaBtn: "💛 Support the Project"
    },
    ar: {
      tabCurrent: "🕌 الوضع الحالي والقبلة",
      tabVision: "🏗️ المسجد بعد الصيانة والمخططات",
      tabPlan: "📋 خطة التنفيذ والمراحل",
      calloutText: "اطّلع على الرؤية المستقبلية لمسجدنا بعد إكمال الصيانة الشاملة (المخطط الداخلي والخارجي وخطة التنفيذ المرحلية).",
      calloutBtnVision: "🏗️ استعراض المخططات",
      calloutBtnPlan: "📋 خطة التنفيذ",
      visionBannerTitle: "الرؤية المستقبلية — كيف سيبدو مسجد ومركز نور الثقافي بعد إكمال الصيانة",
      interiorTitle: "📐 المخطط الداخلي وتوزيع القاعات والمرافق",
      exteriorTitle: "🏛️ المخطط الخارجي والواجهة وسهولة الوصول",
      schematicInteriorNote: "مخطط توضيحي افتراضي — يمكن لإدارة المركز رفع المخططات الهندسية أو التصاميم ثلاثية الأبعاد مباشرة من لوحة التحكم.",
      schematicExteriorNote: "تصوّر تخطيطي خارجي لمبنى المركز في Strandgata 19 — يمكن استبداله بصورة الواجهة أو المخطط الخارجي من لوحة التحكم.",
      zoomHint: "🔍 اضغط على المخطط لفتحه بالحجم الكامل",
      svgMenHall: "قاعة الصلاة الرئيسية (للرجال)",
      svgQibla: "اتجاه القبلة 146° جنوب شرق",
      svgWomenHall: "قاعة صلاة النساء المستقلة",
      svgWudu: "مواضئ مدفّأة ودورات مياه (HC)",
      svgSchool: "فصول مدرسة القرآن الكريم",
      svgFamily: "القاعة الأسرية والمطبخ",
      svgOffice: "المكتبة ومكتب الإدارة",
      svgFacadeTitle: "مقر مركز نور الثقافي – Strandgata 19",
      svgRoof: "صيانة السقف والعزل الحراري",
      svgSign: "مركز نور الثقافي هارستاد",
      svgRamp: "منحدر ميسّر لذوي الهمم",
      svgHeat: "مضخات التدفئة والطاقة",
      svgPark: "المواقف ومدخل العربات",
      interiorZones: [
        { icon: "🕌", t: "قاعة الصلاة الرئيسية للرجال", d: "توسعة وتهيئة المصلى باتجاه القبلة (146° جنوب شرق) بعزل صوتي وإضاءة دافئة وسجاد جديد ومحراب ونظام صوت متكامل." },
        { icon: "🧕", t: "قاعة صلاة النساء المستقلة", d: "قاعة مشرقة وهادئة بمدخل مستقل وربط صوتي واضح مع ركن مريح للأمهات والأطفال." },
        { icon: "💧", t: "مرافق الوضوء المدفّأة ودورات المياه", d: "مواضئ حديثة مانعة للانزلاق ومدفّأة للرجال والنساء مع دورة مياه مهيّأة لذوي الاحتياجات الخاصة." },
        { icon: "📖", t: "فصول مدرسة القرآن الكريم", d: "قاعات دراسية مشرقة ومجهّزة بسبورات حديثة ومقاعد مريحة لتعليم القرآن والعربية في عطلة نهاية الأسبوع." },
        { icon: "☕", t: "القاعة الأسرية والمطبخ التحضيري", d: "مساحة اجتماعية رحبة لإفطار رمضان، لقاءات الأسر، المحاضرات، وبرامج الشباب." },
        { icon: "📚", t: "المكتبة ومكتب الإدارة", d: "ركن قراءة هادئ بكتب متعددة اللغات ومكتب إداري منظّم لخدمة الأعضاء واستقبال الزوار." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "ترميم الواجهة التاريخية والسقف", d: "صيانة الواجهة الأصيلة لمبنى المركز وتجديد السقف ونظام تصريف الأمطار والثلوج." },
        { icon: "❄️", t: "العزل الحراري والتدفئة الموفّرة للطاقة", d: "تقوية العزل الحراري واستبدال النوافذ وتركيب مضخات تدفئة حديثة لمواجهة شتاء شمال النرويج بكفاءة." },
        { icon: "♿", t: "مدخل ميسّر ومنحدر للجميع", d: "تسهيل الدخول لكبار السن وذوي الاحتياجات الخاصة وعربات الأطفال مع إضاءة خارجية دافئة وآمنة." },
        { icon: "🪧", t: "لوحة تعريفية رسمية وتنظيم المحيط", d: "لوحة أنيقة باسم المركز على شارع Strandgata مع تنظيم المدخل ومواقف السيارات والدراجات." }
      ],
      planBannerTitle: "الخطة الموضوعة للتنفيذ والحوكمة والشفافية",
      overallLbl: "نسبة التقدّم الإجمالية في خطة الصيانة",
      stDone: "✅ مكتملة",
      stProg: "🔨 قيد التنفيذ",
      stPlan: "🗓️ مخطط لها",
      pdfHead: "📄 ملف المخططات الهندسية وخطة الصيانة الكاملة (PDF)",
      pdfOpen: "فتح الملف ↗",
      pdfDl: "⬇️ تنزيل PDF",
      supportCtaTitle: "💛 هل ترغب بالمساهمة في إعمار وصيانة مسجدنا؟",
      supportCtaDesc: "كل مساهمة — سواءً بتبرع شهري ثابت أو لمرة واحدة — تُخصَّص مباشرة لإتمام مراحل صيانة وتطوير مقر المركز في Strandgata 19.",
      supportCtaBtn: "💛 ساهم في دعم المشروع الآن"
    },
    ur: {
      tabCurrent: "🕌 موجودہ مسجد اور قبلہ",
      tabVision: "🏗️ مرمت کے بعد وژن اور نقشے",
      tabPlan: "📋 عملدرآمد کا منصوبہ اور مراحل",
      calloutText: "Strandgata 19 میں مسجد کی مکمل مرمت کے بعد اندرونی و بیرونی نقشے اور عملدرآمد کے مراحل دیکھیں۔",
      calloutBtnVision: "🏗️ مستقبل کے نقشے دیکھیں",
      calloutBtnPlan: "📋 عملدرآمد کے مراحل",
      visionBannerTitle: "مستقبل کا وژن – جامع مرمت کے بعد نور کلچرل سینٹر ہارسٹاڈ",
      interiorTitle: "📐 اندرونی نقشہ اور ہالز کی تقسیم",
      exteriorTitle: "🏛️ بیرونی منصوبہ، عمارت کا منظر اور رسائی",
      schematicInteriorNote: "توضیحی خاکہ – انتظامیہ کنٹرول پینل سے اصل انجینئرنگ نقشے اپ لوڈ کر سکتی ہے۔",
      schematicExteriorNote: "بیرونی عمارت کا توضیحی خاکہ – کنٹرول پینل سے تبدیل کیا جا سکتا ہے۔",
      zoomHint: "🔍 مکمل سائز میں دیکھنے کے لیے نقشے پر کلک کریں",
      svgMenHall: "مرکزی نماز ہال (مرد)",
      svgQibla: "قبلہ 146° جنوب مشرق",
      svgWomenHall: "نماز ہال (خواتین)",
      svgWudu: "گرم وضو خانے اور HC",
      svgSchool: "قرآن اسکول کلاس رومز",
      svgFamily: "فیملی ہال اور کچن",
      svgOffice: "لائبریری اور دفتر",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "چھت اور تھرمل انسولیشن",
      svgSign: "نور کلچرل سینٹر ہارسٹاڈ",
      svgRamp: "ریمپ / آسان داخلہ",
      svgHeat: "ہیٹ پمپ اور توانائی",
      svgPark: "پارکنگ اور سٹرولر ایریا",
      interiorZones: [
        { icon: "🕌", t: "مردوں کا مرکزی نماز ہال", d: "قبلہ رخ کشادہ ہال، جدید ساؤنڈ سسٹم، صوتی پینلز اور نیا قالین۔" },
        { icon: "🧕", t: "خواتین کا علیحدہ نماز ہال", d: "علیحدہ داخلے، واضح آڈیو اور ماؤں و بچوں کے لیے پرسکون گوشے کے ساتھ۔" },
        { icon: "💧", t: "جدید گرم وضو خانے", d: "مردوں اور خواتین کے لیے آرام دہ، غیر پھسلنے والے وضو خانے اور معذور افراد کے لیے سہولت۔" },
        { icon: "📖", t: "قرآن اسکول کلاس رومز", d: "بچوں کے لیے روشن، محفوظ اور جدید تعلیمی کمرے۔" },
        { icon: "☕", t: "فیملی ہال اور کچن", d: "رمضان افطار، خاندانی اجتماعات اور نوجوانوں کی سرگرمیوں کے لیے۔" },
        { icon: "📚", t: "لائبریری اور انتظامی دفتر", d: "کثیر لسانی مطالعہ گوشہ اور کمیونٹی رہنمائی کا دفتر۔" }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "تاریخی عمارت اور چھت کی مرمت", d: "عمارت کے بیرونی حسن کی بحالی اور برف و بارش کے نکاس کا بہتر نظام۔" },
        { icon: "❄️", t: "انسولیشن اور جدید ہیٹنگ", d: "سرد موسم کے لیے بہتر تھرمل انسولیشن، نئی کھڑکیاں اور ہیٹ پمپس۔" },
        { icon: "♿", t: "آسان رسائی (ریمپ)", d: "بزرگوں، وہیل چیئر اور بچوں کی سٹرولر کے لیے محفوظ راستہ۔" },
        { icon: "🪧", t: "نمایاں سائن بورڈ اور پارکنگ", d: "Strandgata پر خوبصورت سائن بورڈ اور منظم بیرونی احاطہ۔" }
      ],
      planBannerTitle: "عملدرآمد کی حکمتِ عملی اور شفافیت",
      overallLbl: "منصوبے کی مجموعی پیش رفت",
      stDone: "✅ مکمل",
      stProg: "🔨 جاری",
      stPlan: "🗓️ منصوبہ بند",
      pdfHead: "📄 مکمل نقشے اور پراجیکٹ پلان (PDF)",
      pdfOpen: "PDF کھولیں ↗",
      pdfDl: "⬇️ PDF ڈاؤن لوڈ",
      supportCtaTitle: "💛 کیا آپ مسجد کی مرمت میں حصہ ڈالنا چاہتے ہیں؟",
      supportCtaDesc: "آپ کا ہر عطیہ براہِ راست Strandgata 19 کی تعمیر و ترقی میں استعمال ہوتا ہے۔",
      supportCtaBtn: "💛 ابھی تعاون کریں"
    },
    fa: {
      tabCurrent: "🕌 وضعیت فعلی و قبله",
      tabVision: "🏗️ چشم‌انداز آینده و نقشه‌ها",
      tabPlan: "📋 پلان اجرایی و مراحل",
      calloutText: "چشم‌انداز بازسازی کامل مسجد در Strandgata 19 (نقشه داخلی، بیرونی و مراحل اجرا) را ببینید.",
      calloutBtnVision: "🏗️ مشاهده نقشه‌ها",
      calloutBtnPlan: "📋 پلان اجرایی",
      visionBannerTitle: "چشم‌انداز آینده – مرکز فرهنگی نور هارستاد پس از بازسازی کامل",
      interiorTitle: "📐 نقشه داخلی و تقسیم تالارها (پس از بازسازی)",
      exteriorTitle: "🏛️ طرح بیرونی، نما و دسترسی آسان",
      schematicInteriorNote: "طرح نمایشی — هیئت مدیره می‌تواند نقشه‌های مهندسی یا تصاویر سه‌بعدی را از پنل مدیریت آپلود کند.",
      schematicExteriorNote: "نمای نمایشی ساختمان مرکز در Strandgata 19 — قابل تعویض با طرح رسمی از پنل مدیریت.",
      zoomHint: "🔍 برای مشاهده اندازه کامل روی نقشه کلیک کنید",
      svgMenHall: "تالار نماز اصلی (مردان)",
      svgQibla: "قبله ۱۴۶° جنوب‌شرق",
      svgWomenHall: "تالار نماز زنان",
      svgWudu: "وضوخانه گرم و HC",
      svgSchool: "صنف‌های مکتب قرآن",
      svgFamily: "سالن خانواده و آشپزخانه",
      svgOffice: "کتابخانه و دفتر",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "سقف، برف‌گیر و عایق",
      svgSign: "مرکز فرهنگی نور هارستاد",
      svgRamp: "رمپ / ورودی آسان",
      svgHeat: "پمپ گرمایش و انرژی",
      svgPark: "پارکینگ و کالسکه",
      interiorZones: [
        { icon: "🕌", t: "تالار نماز اصلی مردان", d: "تالار وسیع رو به قبله (۱۴۶° جنوب‌شرق) با عایق صوتی، روشنایی گرم، فرش جدید و سیستم صوتی پیشرفته." },
        { icon: "🧕", t: "تالار نماز مستقل زنان", d: "فضای روشن و آرام با ورودی جداگانه، ارتباط صوتی شفاف و گوشه مادر و کودک." },
        { icon: "💧", t: "وضوخانه‌های گرم و تشناب معلولین", d: "وضوخانه‌های مدرن و ضدلغزش برای مردان و زنان همراه با تشناب استاندارد ویلچر." },
        { icon: "📖", t: "صنف‌های مکتب قرآن", d: "صنف‌های روشن و ایمن با تخته و میز مناسب برای آموزش کودکان و نوجوانان." },
        { icon: "☕", t: "سالن خانوادگی و آشپزخانه", d: "فضای صمیمی برای افطارهای رمضان، نشست‌های خانوادگی، سخنرانی‌ها و جوانان." },
        { icon: "📚", t: "کتابخانه و دفتر اداری", d: "گوشه مطالعه چندزبانه و دفتر منظم برای خدمات اعضا و مدیریت." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "ترمیم نمای تاریخی و سقف", d: "حفظ زیبایی تاریخی ساختمان و نوسازی سقف و سیستم تخلیه برف و باران." },
        { icon: "❄️", t: "عایق‌بندی قطبی و گرمایش", d: "عایق حرارتی قوی، کلکین‌های دوجداره و پمپ‌های گرمایش کم‌مصرف." },
        { icon: "♿", t: "ورودی همگانی (رمپ)", d: "مسیر هموار بدون پله برای ویلچر، سالمندان و کالسکه کودکان همراه با نورپردازی گرم." },
        { icon: "🪧", t: "تابلوی رسمی و محوطه منظم", d: "تابلوی شکیل مرکز رو به Strandgata و نظم‌دهی پارکینگ و بایسکل." }
      ],
      planBannerTitle: "استراتژی اجرا، نظارت و شفافیت مالی",
      overallLbl: "پیشرفت کلی پروژه بازسازی",
      stDone: "✅ تکمیل شده",
      stProg: "🔨 در حال اجرا",
      stPlan: "🗓️ برنامه‌ریزی شده",
      pdfHead: "📄 نقشه‌های مهندسی و پلان پروژه (PDF)",
      pdfOpen: "باز کردن PDF ↗",
      pdfDl: "⬇️ دانلود PDF",
      supportCtaTitle: "💛 می‌خواهید در بازسازی مسجد سهیم شوید؟",
      supportCtaDesc: "تمام کمک‌های شما — ماهانه یا یک‌باره — مستقیماً برای ارتقای مقر مرکز در Strandgata 19 مصرف می‌شود.",
      supportCtaBtn: "💛 حمایت از پروژه"
    },
    ps: {
      tabCurrent: "🕌 اوسنی جومات او قبله",
      tabVision: "🏗️ راتلونکی لید او نقشې",
      tabPlan: "📋 د پلي کولو پلان او مرحلې",
      calloutText: "په Strandgata 19 کې د جومات د بشپړې بیارغونې داخلي او بهرنۍ نقشې او مرحلې وګورئ.",
      calloutBtnVision: "🏗️ نقشې وګورئ",
      calloutBtnPlan: "📋 د پلي کولو پلان",
      visionBannerTitle: "راتلونکی لید – له بشپړې بیارغونې وروسته د هارسټاد نور کلتوري مرکز",
      interiorTitle: "📐 داخلي نقشه او د خونو وېش (له بیارغونې وروسته)",
      exteriorTitle: "🏛️ بهرنی پلان، نما او اسانه لاسرسی",
      schematicInteriorNote: "توضیحي خاکه — اداره کولی شي اصلي انجنیري نقشې د کنټرول پنل له لارې پورته کړي.",
      schematicExteriorNote: "د مرکز د ودانۍ (Strandgata 19) بهرنۍ خاکه — له اداري پنل څخه بدلیدای شي.",
      zoomHint: "🔍 په بشپړه اندازه د لیدلو لپاره پر نقشه کلیک وکړئ",
      svgMenHall: "د نارینه وو اصلي سالون",
      svgQibla: "قبله ۱۴۶° سویل ختیځ",
      svgWomenHall: "د ښځینه وو سالون",
      svgWudu: "ګرم اودس ځای او HC",
      svgSchool: "د قرآن مدرسې خونې",
      svgFamily: "کورنی هال او پخلنځی",
      svgOffice: "کتابتون او دفتر",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "بام او د تودوخې عایق",
      svgSign: "د هارسټاد نور کلتوري مرکز",
      svgRamp: "د ویلچر اسانه لاره",
      svgHeat: "هیټ پمپ او انرژي",
      svgPark: "پارکینګ او کراچۍ",
      interiorZones: [
        { icon: "🕌", t: "د نارینه وو اصلي د لمانځه سالون", d: "قبلې ته مخامخ پراخ سالون، غږیز عایق، نوې غالۍ، آرامه رڼا او عصري لوډسپیکر." },
        { icon: "🧕", t: "د ښځینه وو جلا سالون", d: "روښانه او ارامه فضا له جلا دروازې او د میندو او ماشومانو گوشې سره." },
        { icon: "💧", t: "عصري ګرم اودس ځایونه او HC", d: "د نارینه وو، ښځینه وو او معلولینو لپاره پاک او ګرم اودس ځایونه." },
        { icon: "📖", t: "د قرآن مدرسې درسي خونې", d: "د ماشومانو او ځوانانو لپاره روښانه او خوندي صنفونه." },
        { icon: "☕", t: "کورنی هال او پخلنځی", d: "د رمضان روژه مات، کورنیو غونډو او ځوانانو فعالیتونو لپاره." },
        { icon: "📚", t: "کتابتون او اداري دفتر", d: "د مطالعې ارامه گوشه او د غړو د خدمتونو دفتر." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "تاریخي نما او د بام ترمیم", d: "د ودانۍ د تاریخي ښکلا ساتنه او د واورې او باران د اوبو منظم وتل." },
        { icon: "❄️", t: "د ژمي عایق او تودوخه", d: "قوي عایق، نوې کړکۍ او کم‌مصرفه هیټ پمپونه." },
        { icon: "♿", t: "اسانه ننوتل (رمپ)", d: "د مشرانو، ویلچر او ماشومانو کراچۍ لپاره هواره لاره." },
        { icon: "🪧", t: "رسمي لوحه او پارکینګ", d: "پر Strandgata ښکلې رسمي لوحه او منظم بهرنی چاپیریال." }
      ],
      planBannerTitle: "د پلي کولو تګلاره او مالي روڼتیا",
      overallLbl: "د پروژې ټولیز پرمختګ",
      stDone: "✅ بشپړ شو",
      stProg: "🔨 روان دی",
      stPlan: "🗓️ پلان شوی",
      pdfHead: "📄 انجنیري نقشې او د پروژې پلان (PDF)",
      pdfOpen: "PDF پرانیزئ ↗",
      pdfDl: "⬇️ PDF ډاونلوډ",
      supportCtaTitle: "💛 آیا غواړئ د جومات په بیارغونه کې برخه واخلئ؟",
      supportCtaDesc: "ستاسو هره مرسته مستقیم د Strandgata 19 د بیارغونې لپاره لګول کېږي.",
      supportCtaBtn: "💛 له پروژې ملاتړ وکړئ"
    },
    so: {
      tabCurrent: "🕌 Masjidka Hadda & Qibla",
      tabVision: "🏗️ Aragtida Mustaqbalka & Naqshadaha",
      tabPlan: "📋 Qorshaha Fulinta & Marxaladaha",
      calloutText: "Eeg sida aan u qorshaynayno inaan u casriyeyno masjidka Strandgata 19 – naqshadaha gudaha, dibadda iyo marxaladaha fulinta.",
      calloutBtnVision: "🏗️ Eeg Naqshadaha",
      calloutBtnPlan: "📋 Eeg Qorshaha Fulinta",
      visionBannerTitle: "Aragtida Mustaqbalka – Nor Kultursenter Harstad Kaddib Dayactirka",
      interiorTitle: "📐 Naqshadda Gudaha & Qaybinta Hoolalka",
      exteriorTitle: "🏛️ Qorshaha Dibadda, Wajiga Dhismaha & Helitaanka",
      schematicInteriorNote: "Sawir tusaale ah – guddiga ayaa ka soo gelin kara naqshadaha rasmiga ah bogga maamulka.",
      schematicExteriorNote: "Tusaalaha wajiga dibadda ee dhismaha xarunta (Strandgata 19) – waxaa lagu beddeli karaa sawirka rasmiga ah.",
      zoomHint: "🔍 Guji sawirka si aad u aragto cabbir buuxa",
      svgMenHall: "Hoolka Salaadda (Ragga)",
      svgQibla: "Qibla 146° SE",
      svgWomenHall: "Hoolka Salaadda (Dumarka)",
      svgWudu: "Weesada Diirran & HC",
      svgSchool: "Fasallada Dugsiga Quraanka",
      svgFamily: "Hoolka Qoyska & Jikada",
      svgOffice: "Maktabadda & Xafiiska",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "Saqafka & Kulayl-xajinta",
      svgSign: "NOR KULTURSENTER HARSTAD",
      svgRamp: "Jidka Curyaamiinta",
      svgHeat: "Kuleyliyaha & Tamarta",
      svgPark: "Baarkinka & Gaariga Carruurta",
      interiorZones: [
        { icon: "🕌", t: "Hoolka Salaadda Ragga", d: "Hool ballaaran oo u jeeda Qiblada, lehna roog cusub, iftiin diirran iyo cod cad." },
        { icon: "🧕", t: "Hoolka Salaadda Dumarka", d: "Hool u gaar ah dumarka oo leh albaab gaar ah iyo meel deggen oo carruurta." },
        { icon: "💧", t: "Goobaha Weesada & Musqulaha", d: "Goobo weeso oo casri ah oo diirran iyo musqul u habboon dadka baahiyaha gaarka ah leh." },
        { icon: "📖", t: "Fasallada Dugsiga Quraanka", d: "Fasallo iftiin leh oo loogu talagalay waxbarashada carruurta iyo dhallinyarada." },
        { icon: "☕", t: "Hoolka Qoyska & Jikada", d: "Meel loogu talagalay afurka Ramadaan, kulamada qoysaska iyo hawlaha dhallinyarada." },
        { icon: "📚", t: "Maktabadda & Xafiiska", d: "Gees akhris iyo xafiiska maamulka xarunta." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "Wajiga Dhismaha & Saqafka", d: "Dayactirka saqafka, biyo-mareenka barafka iyo ilaalinta bilicda taariikhiga ah." },
        { icon: "❄️", t: "Kulayl-xajinta & Kuleyliyaha", d: "Daaqado cusub iyo kuleyliyeyaal tamar-badbaadin leh oo loogu talagalay jiilaalka." },
        { icon: "♿", t: "Albaab u Fudud Qof Kasta", d: "Jidka curyaamiinta, waayeelka iyo gaariga carruurta oo leh iftiin wanaagsan." },
        { icon: "🪧", t: "Calaamadda Xarunta & Baarkinka", d: "Boodhka rasmiga ah ee NKS iyo habaynta aagga baarkinka." }
      ],
      planBannerTitle: "Qorshaha Fulinta & Daahfurnaanta",
      overallLbl: "Horumarka Guud ee Mashruuca",
      stDone: "✅ Dhammaaday",
      stProg: "🔨 Socda",
      stPlan: "🗓️ Qorshaysan",
      pdfHead: "📄 Naqshadaha & Qorshaha Mashruuca (PDF)",
      pdfOpen: "Fur PDF ↗",
      pdfDl: "⬇️ Soo degso PDF",
      supportCtaTitle: "💛 Ma rabtaa inaad taageerto dayactirka masjidka?",
      supportCtaDesc: "Tabaruc kasta wuxuu toos u caawiyaa horumarinta xarunta Strandgata 19.",
      supportCtaBtn: "💛 Taageer Mashruuca"
    },
    tr: {
      tabCurrent: "🕌 Mevcut Cami & Kıble",
      tabVision: "🏗️ Yenileme Vizyonu & Planlar",
      tabPlan: "📋 Uygulama Planı & Aşamalar",
      calloutText: "Strandgata 19'daki camimizin kapsamlı yenileme sonrası iç/dış planlarını ve aşamalı uygulama takvimini inceleyin.",
      calloutBtnVision: "🏗️ Planları İncele",
      calloutBtnPlan: "📋 Uygulama Planı",
      visionBannerTitle: "Gelecek Vizyonu – Kapsamlı Yenileme Sonrası Nor Kultursenter Harstad",
      interiorTitle: "📐 İç Mekân Planı ve Bölüm Dağılımı",
      exteriorTitle: "🏛️ Dış Mekân Planı, Cephe ve Erişilebilirlik",
      schematicInteriorNote: "Örnek yerleşim şeması — yönetim, kesin mimari çizimleri veya 3B görselleri kontrol panelinden yükleyebilir.",
      schematicExteriorNote: "Strandgata 19 merkez binası örnek cephe şeması — kontrol panelinden resmî çizimle değiştirilebilir.",
      zoomHint: "🔍 Tam boyutta görmek için çizime tıklayın",
      svgMenHall: "Ana İbadet Salonu (Erkekler)",
      svgQibla: "Kıble 146° GD",
      svgWomenHall: "Kadınlar İbadet Salonu",
      svgWudu: "Isıtmalı Abdesthane & Engelli WC",
      svgSchool: "Kur'an Okulu Sınıfları",
      svgFamily: "Aile Salonu & Mutfak",
      svgOffice: "Kütüphane & Ofis",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "Çatı, Kar Tahliyesi & Yalıtım",
      svgSign: "NOR KULTURSENTER HARSTAD",
      svgRamp: "Engelsiz Giriş Rampası",
      svgHeat: "Isı Pompası & Enerji",
      svgPark: "Otopark & Bebek Arabası",
      interiorZones: [
        { icon: "🕌", t: "Erkekler Ana İbadet Salonu", d: "Kıble yönünde genişletilmiş salon, akustik tavan, sıcak aydınlatma, yeni halı ve kaliteli ses sistemi." },
        { icon: "🧕", t: "Kadınlar İbadet Salonu", d: "Bağımsız girişli, ferah, ses bağlantılı ve anne-çocuk köşeli özel salon." },
        { icon: "💧", t: "Isıtmalı Abdesthane & Engelli WC", d: "Kadın ve erkekler için modern kaymaz zeminli ısıtmalı abdesthaneler ve engelsiz lavabo." },
        { icon: "📖", t: "Kur'an Okulu Sınıfları", d: "Hafta sonu dersleri için aydınlık, modern tahtalı ve güvenli derslikler." },
        { icon: "☕", t: "Aile/Gençlik Salonu & Mutfak", d: "Ramazan iftarları, sohbetler ve gençlik etkinlikleri için ortak yaşam alanı." },
        { icon: "📚", t: "Kütüphane & Yönetim Ofisi", d: "Çok dilli kitap köşesi ve üye hizmetleri için düzenli yönetim ofisi." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "Tarihî Cephe & Çatı Restorasyonu", d: "Binanın tarihî dokusuna saygılı cephe yenileme ve kar/yağmur tahliyesi." },
        { icon: "❄️", t: "Arktik Isı Yalıtımı & Isıtma", d: "Güçlendirilmiş yalıtım, verimli pencereler ve düşük tüketimli modern ısı pompaları." },
        { icon: "♿", t: "Engelsiz Giriş Rampası", d: "Tekerlekli sandalye, yaşlılar ve bebek arabaları için basamaksız sıcak aydınlatmalı giriş." },
        { icon: "🪧", t: "Şık Tabela & Çevre Düzeni", d: "Strandgata cephesinde belirgin NKS tabelası, düzenli giriş ve park/bisiklet alanı." }
      ],
      planBannerTitle: "Uygulama Stratejisi, Yönetim ve Mali Şeffaflık",
      overallLbl: "Genel Yenileme İlerlemesi",
      stDone: "✅ Tamamlandı",
      stProg: "🔨 Devam Ediyor",
      stPlan: "🗓️ Planlandı",
      pdfHead: "📄 Mimari Çizimler & Proje Planı (PDF)",
      pdfOpen: "PDF Aç ↗",
      pdfDl: "⬇️ PDF İndir",
      supportCtaTitle: "💛 Cami yenileme projesine destek olmak ister misiniz?",
      supportCtaDesc: "Düzenli aylık veya tek seferlik tüm bağışlar doğrudan Strandgata 19'un yenilenmesine aktarılır.",
      supportCtaBtn: "💛 Projeyi Destekle"
    },
    ku: {
      tabCurrent: "🕌 Mizgefta Niha & Qible",
      tabVision: "🏗️ Dîtina Paşerojê & Plan",
      tabPlan: "📋 Plana Pêkanînê & Qonax",
      calloutText: "Bibîne ka em çawa plan dikin mizgefta Strandgata 19 bi temamî nûjen bikin – plana hundir, derve û qonaxên pêkanînê.",
      calloutBtnVision: "🏗️ Planan Bibîne",
      calloutBtnPlan: "📋 Plana Pêkanînê",
      visionBannerTitle: "Dîtina Paşerojê – Nor Kultursenter Harstad Piştî Nûjenkirinê",
      interiorTitle: "📐 Plana Hundirîn & Dabeşkirina Salonan",
      exteriorTitle: "🏛️ Plana Derve, Rûkar û Gihîştin",
      schematicInteriorNote: "Nexşeya mînakî – rêveberî dikare planên mîmarî yên dawî ji panela kontrolê bar bike.",
      schematicExteriorNote: "Nexşeya mînakî ya derve ya avahiya navendê (Strandgata 19) – dikare bi wêneya fermî were guhertin.",
      zoomHint: "🔍 Ji bo mezinbûna temam li ser wêneyê bitikîne",
      svgMenHall: "Salona Nimêjê (Mêr)",
      svgQibla: "Qible 146° BR",
      svgWomenHall: "Salona Nimêjê (Jin)",
      svgWudu: "Destnimêja Germ & HC",
      svgSchool: "Polên Dibistana Quranê",
      svgFamily: "Salona Malbatê & Metbex",
      svgOffice: "Pirtûkxane & Ofîs",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "Ban & Îzolasyona Germahiyê",
      svgSign: "NOR KULTURSENTER HARSTAD",
      svgRamp: "Rêya Astengdaran",
      svgHeat: "Pompeya Germahiyê",
      svgPark: "Park & Ereboka Zarokan",
      interiorZones: [
        { icon: "🕌", t: "Salona Nimêjê ya Mêran", d: "Salona fireh ber bi Qibleyê ve bi xalîçeya nû, ronahiya germ û sîstema deng." },
        { icon: "🧕", t: "Salona Nimêjê ya Jinan", d: "Salona taybet bi deriyê serbixwe û goşeyek aram ji bo dayik û zarokan." },
        { icon: "💧", t: "Destnimêja Germ & HC", d: "Cihên destnimêjê yên nûjen û germ ji bo mêr, jin û kesên astengdar." },
        { icon: "📖", t: "Polên Dibistana Quranê", d: "Polên ronak û ewle ji bo perwerdeya zarok û ciwanan." },
        { icon: "☕", t: "Salona Malbatê & Metbex", d: "Qada civakî ji bo îftara Remezanê, civînan û çalakiyên ciwanan." },
        { icon: "📚", t: "Pirtûkxane & Ofîsa Rêveberiyê", d: "Goşeya xwendinê ya pirzimanî û ofîsa rêveberiya navendê." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "Rûkarê Dîrokî & Ban", d: "Parastina rûkarê dîrokî yê avahiyê û nûjenkirina ban û avdestan." },
        { icon: "❄️", t: "Îzolasyon & Germkirin", d: "Îzolasyona zivistanê, paceyên nû û pompeyên germahiyê yên aborî." },
        { icon: "♿", t: "Deriyê Hêsan (Rampe)", d: "Rêya bê-pêpelûk ji bo astengdar, kal û erebokên zarokan." },
        { icon: "🪧", t: "Tabela Fermî & Park", d: "Tabelaya xuya ya NKS li ser Strandgata û qada parkê ya rêkûpêk." }
      ],
      planBannerTitle: "Plana Pêkanînê, Rêveberî & Zelalî",
      overallLbl: "Pêşketina Giştî ya Nûjenkirinê",
      stDone: "✅ Temam bû",
      stProg: "🔨 Berdewam e",
      stPlan: "🗓️ Plankirî",
      pdfHead: "📄 Planên Mîmarî & Plana Projeyê (PDF)",
      pdfOpen: "PDF Veke ↗",
      pdfDl: "⬇️ PDF Daxe",
      supportCtaTitle: "💛 Tu dixwazî piştgiriya nûjenkirina mizgeftê bikî?",
      supportCtaDesc: "Hemû bexş rasterast ji bo parastin û pêşxistina Strandgata 19 têne bikaranîn.",
      supportCtaBtn: "💛 Piştgiriya Projeyê Bike"
    }
  };

  function getMosqueRenovationData() {
    const s = S.get().settings || {};
    const def = (U && U.DEFAULT_MOSQUE_RENOVATION) || {
      visionIntro: {}, interiorPlanImage: "", interiorDesc: {},
      exteriorPlanImage: "", exteriorDesc: {}, planIntro: {},
      planPdfUrl: "", planPdfName: "", phases: []
    };
    const mr = s.mosqueRenovation || def;
    return {
      ...def,
      ...mr,
      phases: (Array.isArray(mr.phases) && mr.phases.length) ? mr.phases : (def.phases || [])
    };
  }

  function buildInteriorFloorplanSvg(ui) {
    return `
      <div class="mq-blueprint-svg-wrap">
        <svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${U.escapeHtml(ui.interiorTitle)}">
          <defs>
            <pattern id="mqGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#d8e4f0" stroke-width="0.7"/>
            </pattern>
          </defs>
          <rect x="6" y="6" width="748" height="318" rx="14" fill="url(#mqGrid)" stroke="#0b2239" stroke-width="3"/>
          <!-- Men's Main Prayer Hall (Left-Top, large Qibla hall) -->
          <rect x="22" y="22" width="350" height="190" rx="10" fill="#e9f4ee" stroke="#0b2239" stroke-width="2.2"/>
          <path d="M 356 88 Q 382 117 356 146" fill="#fef3c7" stroke="#c99738" stroke-width="3"/>
          <line x1="62" y1="54" x2="330" y2="54" stroke="#86efac" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="62" y1="86" x2="330" y2="86" stroke="#86efac" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="62" y1="118" x2="330" y2="118" stroke="#86efac" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="62" y1="150" x2="330" y2="150" stroke="#86efac" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="62" y1="182" x2="330" y2="182" stroke="#86efac" stroke-width="1.2" stroke-dasharray="6,4"/>
          <text x="190" y="106" text-anchor="middle" fill="#0b2239" font-size="16" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">🕌 ${U.escapeHtml(ui.svgMenHall)}</text>
          <rect x="115" y="122" width="150" height="24" rx="12" fill="#0b2239"/>
          <text x="190" y="138" text-anchor="middle" fill="#f6dc9b" font-size="11.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">🧭 ${U.escapeHtml(ui.svgQibla)}</text>

          <!-- Women's Prayer Hall (Right-Top) -->
          <rect x="394" y="22" width="212" height="145" rx="10" fill="#fdf6e7" stroke="#c99738" stroke-width="2.2"/>
          <text x="500" y="92" text-anchor="middle" fill="#5c3f08" font-size="14.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">🧕 ${U.escapeHtml(ui.svgWomenHall)}</text>
          <line x1="420" y1="115" x2="580" y2="115" stroke="#e5c87e" stroke-width="1.4" stroke-dasharray="5,4"/>
          <line x1="420" y1="138" x2="580" y2="138" stroke="#e5c87e" stroke-width="1.4" stroke-dasharray="5,4"/>

          <!-- Heated Wudu & Accessible WC (Far Right-Top) -->
          <rect x="618" y="22" width="120" height="145" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="678" y="88" text-anchor="middle" fill="#075985" font-size="12.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">💧</text>
          <text x="678" y="110" text-anchor="middle" fill="#075985" font-size="11.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">${U.escapeHtml(ui.svgWudu)}</text>

          <!-- Quran School Classrooms (Bottom-Left) -->
          <rect x="22" y="224" width="245" height="84" rx="10" fill="#eef4fb" stroke="#1d4e89" stroke-width="2"/>
          <text x="144" y="271" text-anchor="middle" fill="#0b2239" font-size="13.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">📖 ${U.escapeHtml(ui.svgSchool)}</text>

          <!-- Family/Youth Hall & Kitchen (Bottom-Middle) -->
          <rect x="279" y="224" width="246" height="84" rx="10" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2"/>
          <text x="402" y="271" text-anchor="middle" fill="#3b0764" font-size="13.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">☕ ${U.escapeHtml(ui.svgFamily)}</text>

          <!-- Library & Office (Bottom-Right) -->
          <rect x="537" y="180" width="201" height="128" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
          <text x="637" y="248" text-anchor="middle" fill="#1e293b" font-size="13.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">📚 ${U.escapeHtml(ui.svgOffice)}</text>

          <!-- Central Circulation Corridor -->
          <rect x="394" y="180" width="131" height="32" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="4,3"/>
          <text x="459" y="200" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700" font-family="Cairo,Plus Jakarta Sans,sans-serif">↕ Strandgata 19</text>
        </svg>
      </div>
      <div class="mq-blueprint-note">${U.escapeHtml(ui.schematicInteriorNote)}</div>`;
  }

  function buildExteriorElevationSvg(ui) {
    return `
      <div class="mq-blueprint-svg-wrap" style="background:linear-gradient(180deg, #e7f1fa 0%, #f8fafc 74%, #e8e2d5 74%, #ded5c3 100%);">
        <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${U.escapeHtml(ui.exteriorTitle)}">
          <!-- Roof & Arctic Snow Protection -->
          <polygon points="105,96 380,30 655,96" fill="#0b2239" stroke="#c99738" stroke-width="2.5"/>
          <rect x="255" y="12" width="250" height="22" rx="11" fill="#0b2239" stroke="#c99738" stroke-width="1.2"/>
          <text x="380" y="27" text-anchor="middle" fill="#f6dc9b" font-size="11.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">❄️ ${U.escapeHtml(ui.svgRoof)}</text>

          <!-- Main Historic Facade Body -->
          <rect x="130" y="96" width="500" height="128" rx="4" fill="#fffdf8" stroke="#0b2239" stroke-width="2.5"/>
          <!-- Upper Windows -->
          <rect x="160" y="114" width="54" height="38" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="234" y="114" width="54" height="38" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="472" y="114" width="54" height="38" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="546" y="114" width="54" height="38" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="1.8"/>

          <!-- Official Center Signage -->
          <rect x="302" y="112" width="156" height="34" rx="7" fill="#0b2239" stroke="#c99738" stroke-width="2"/>
          <text x="380" y="133" text-anchor="middle" fill="#f6dc9b" font-size="10.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">${U.escapeHtml(ui.svgSign)}</text>

          <!-- Warm Entrance Arch & Door -->
          <path d="M 342 224 L 342 174 Q 380 148 418 174 L 418 224 Z" fill="#133457" stroke="#c99738" stroke-width="2.5"/>
          <circle cx="380" cy="162" r="5" fill="#fde68a"/>

          <!-- Lower Windows -->
          <rect x="160" y="170" width="54" height="38" rx="4" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="234" y="170" width="54" height="38" rx="4" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="472" y="170" width="54" height="38" rx="4" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="546" y="170" width="54" height="38" rx="4" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="1.8"/>

          <!-- Accessible Step-Free Ramp -->
          <polygon points="295,224 465,224 492,240 268,240" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
          <rect x="295" y="246" width="170" height="22" rx="11" fill="#dcfce7" stroke="#15803d" stroke-width="1.2"/>
          <text x="380" y="261" text-anchor="middle" fill="#065f46" font-size="11" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">♿ ${U.escapeHtml(ui.svgRamp)}</text>

          <!-- Left Callout: Heat Pumps / Energy -->
          <rect x="18" y="162" width="96" height="44" rx="9" fill="#fef3c7" stroke="#c99738" stroke-width="1.5"/>
          <text x="66" y="182" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">⚡ ${U.escapeHtml(ui.svgHeat)}</text>
          <text x="66" y="198" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700" font-family="Cairo,Plus Jakarta Sans,sans-serif">Harstad</text>

          <!-- Right Callout: Parking & Strollers -->
          <rect x="646" y="162" width="98" height="44" rx="9" fill="#eef4fb" stroke="#1d4e89" stroke-width="1.5"/>
          <text x="695" y="188" text-anchor="middle" fill="#0b2239" font-size="10.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">🅿️ ${U.escapeHtml(ui.svgPark)}</text>
        </svg>
      </div>
      <div class="mq-blueprint-note">${U.escapeHtml(ui.schematicExteriorNote)}</div>`;
  }

  function shareMosqueWhatsApp() {
    const ui = MOSQUE_PLAN_UI[currentLang] || MOSQUE_PLAN_UI.nb;
    const mr = getMosqueRenovationData();
    const origin = getSiteOriginUrl();
    const directUrl = `${origin}?open=mosque&tab=${encodeURIComponent(mosqueActiveTab)}`;
    const visionTxt = U.pickLang(mr.visionIntro, currentLang);
    const phases = mr.phases || [];
    const avgPct = phases.length
      ? Math.round(phases.reduce((acc, p) => acc + (Number(p.progress) || 0), 0) / phases.length)
      : 0;
    const lines = [
      `🕌 *${U.tMain("mosqueModalTitle")} — ${U.tMain("brandName")}*`,
      mosqueActiveTab === "vision" ? `🏗️ ${ui.tabVision}` : (mosqueActiveTab === "plan" ? `📋 ${ui.tabPlan} (${avgPct}%)` : `📍 Strandgata 19, 9405 Harstad`),
      mosqueActiveTab === "current" ? `🧭 ${U.tMain("qiblaTitle")}: ${U.tMain("qiblaDesc")}` : visionTxt,
      `🔗 ${directUrl}`,
      `🌐 ${origin}`
    ].filter(Boolean);
    openWhatsAppShare(lines.join("\n"));
  }

  let _qiblaOrientHandler = null;
  function stopLiveQiblaCompass() {
    if (_qiblaOrientHandler) {
      try {
        window.removeEventListener("deviceorientationabsolute", _qiblaOrientHandler, true);
        window.removeEventListener("deviceorientation", _qiblaOrientHandler, true);
      } catch {}
      _qiblaOrientHandler = null;
    }
  }

  function renderMosqueModal() {
    stopLiveQiblaCompass();
    const body = document.getElementById("mosque-modal-body");
    if (!body) return;
    const isRtlLang = isRtlLangCode(currentLang);
    const ui = MOSQUE_PLAN_UI[currentLang] || MOSQUE_PLAN_UI.nb;
    const mosqueHtml = resolveMosquePageHtml();
    const mr = getMosqueRenovationData();
    const mqVis = (S.get().visibility && S.get().visibility.mosqueTabs) || {};
    const visibleTabs = ["current", "vision", "plan"].filter(t => mqVis[t] !== false);
    if (visibleTabs.length && !visibleTabs.includes(mosqueActiveTab)) {
      mosqueActiveTab = visibleTabs[0];
    }

    const tabsHtml = visibleTabs.length > 1 ? `
      <div class="mq-tabs-bar" role="tablist">
        ${mqVis.current !== false ? `<button type="button" class="mq-tab-btn ${mosqueActiveTab === "current" ? "active" : ""}" data-mq-tab="current" role="tab">${U.escapeHtml(ui.tabCurrent)}</button>` : ""}
        ${mqVis.vision !== false ? `<button type="button" class="mq-tab-btn ${mosqueActiveTab === "vision" ? "active" : ""}" data-mq-tab="vision" role="tab">${U.escapeHtml(ui.tabVision)}</button>` : ""}
        ${mqVis.plan !== false ? `<button type="button" class="mq-tab-btn ${mosqueActiveTab === "plan" ? "active" : ""}" data-mq-tab="plan" role="tab">${U.escapeHtml(ui.tabPlan)}</button>` : ""}
      </div>` : "";

    const phases = mr.phases || [];
    const overallPct = phases.length
      ? Math.round(phases.reduce((acc, p) => acc + Math.max(0, Math.min(100, Number(p.progress) || 0)), 0) / phases.length)
      : 0;

    const pdfBlockHtml = mr.planPdfUrl ? `
      <div style="margin:14px 0;padding:12px 14px;border:1.5px solid #cbd7e6;border-radius:12px;background:#f4f8fc;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <strong style="color:#0b2239;display:block;font-size:0.9rem;">${U.escapeHtml(ui.pdfHead)}</strong>
          <small style="color:#475569;">${U.escapeHtml(mr.planPdfName || "NKS-Mosque-Plan.pdf")}</small>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="${safeHref(mr.planPdfUrl, true)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.pdfOpen)}</a>
          <a href="${safeHref(mr.planPdfUrl, true)}" download="${U.escapeHtml(mr.planPdfName || "NKS-Mosque-Plan.pdf")}" class="btn btn-primary btn-sm">${U.escapeHtml(ui.pdfDl)}</a>
        </div>
      </div>` : "";

    const supportCtaHtml = `
      <div class="mq-callout-strip">
        <div style="flex:1 1 260px;">
          <strong style="color:#0b2239;display:block;font-size:0.94rem;">${U.escapeHtml(ui.supportCtaTitle)}</strong>
          <span style="font-size:0.83rem;color:#5b503b;">${U.escapeHtml(ui.supportCtaDesc)}</span>
        </div>
        <button type="button" class="btn btn-gold btn-sm" data-modal="modal-donate">${U.escapeHtml(ui.supportCtaBtn)}</button>
      </div>`;

    let panelHtml = "";

    if (mosqueActiveTab === "current") {
      panelHtml = `
        <div class="form-grid-2" style="align-items:center;margin-bottom:16px;">
          <div dir="${isRtlLang ? "rtl" : "ltr"}" style="font-size:0.95rem;line-height:1.8;text-align:${isRtlLang ? "right" : "left"};">${safeHtml(mosqueHtml)}</div>
          <div style="background:#f4f8fc;border:1.5px solid var(--gold);border-radius:14px;padding:16px;text-align:center;">
            <h4 style="margin:0 0 8px;color:var(--andalus-deep);">🧭 ${U.escapeHtml(U.tMain("qiblaTitle"))}</h4>
            <svg id="qibla-compass-svg" viewBox="0 0 140 140" width="126" height="126" style="margin:0 auto 8px;display:block;">
              <g id="qibla-compass-dial" style="transform-origin:70px 70px;transition:transform 0.14s ease-out;">
                <circle cx="70" cy="70" r="62" fill="#0b2239" stroke="#c99738" stroke-width="3"/>
                <text x="70" y="22" fill="#e3b963" font-size="11" font-weight="800" text-anchor="middle">N</text>
                <text x="70" y="126" fill="#fff" font-size="10" text-anchor="middle">S</text>
                <text x="122" y="74" fill="#fff" font-size="10" text-anchor="middle">E</text>
                <text x="18" y="74" fill="#fff" font-size="10" text-anchor="middle">W</text>
                <g transform="rotate(146 70 70)">
                  <polygon points="70,22 77,70 63,70" fill="#e8c66b"/>
                  <polygon points="70,114 75,70 65,70" fill="#4b6b8a"/>
                </g>
              </g>
              <circle cx="70" cy="70" r="5" fill="#fff"/>
            </svg>
            <p style="margin:0 0 8px;font-size:0.84rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("qiblaDesc"))}</p>
            <button type="button" class="btn btn-outline btn-sm" id="btn-qibla-live-compass">🧭 ${U.escapeHtml(({
              nb: "Aktiver live kompass (mobil)", en: "Enable Live Compass (Mobile)", ar: "تفعيل البوصلة الحية (للهواتف)",
              ur: "لائیو کمپاس فعال کریں (موبائل)", fa: "فعال‌سازی قطب‌نمای زنده (موبایل)", ps: "ژوندۍ قطب‌نما فعاله کړئ (موبایل)",
              so: "Daar Kumbaska Tooska ah (Mobil)", tr: "Canlı Pusulayı Aç (Mobil)", ku: "Qibleya Zindî Çalak bike (Mobîl)"
            })[currentLang] || "Enable Live Compass")}</button>
            <div id="qibla-live-status" style="font-size:0.76rem;color:#0f5132;margin-top:5px;min-height:16px;"></div>
          </div>
        </div>
        <div class="gallery-grid">
          <div class="gallery-card"><div class="gallery-media-wrap"><img ${respImgAttrs("images/mosque-exterior.jpg", "images/mosque-exterior.jpg", "(max-width: 640px) 92vw, 320px", { width: 480, height: 320 })} alt="Nor Kultursenter Harstad" /></div></div>
          <div class="gallery-card"><div class="gallery-media-wrap"><img ${respImgAttrs("images/mosque-hall-1.jpg", "images/mosque-hall-1.jpg", "(max-width: 640px) 92vw, 320px", { width: 480, height: 320 })} alt="Bønnesal – Harstad" /></div></div>
          <div class="gallery-card"><div class="gallery-media-wrap"><img ${respImgAttrs("images/mosque-hall-2.jpg", "images/mosque-hall-2.jpg", "(max-width: 640px) 92vw, 320px", { width: 480, height: 320 })} alt="Moské – Strandgata 19" /></div></div>
        </div>
        <div style="margin-top:14px;text-align:center;">
          <a href="https://maps.google.com/?q=Strandgata+19,+9405+Harstad,+Norway" target="_blank" rel="noopener noreferrer" class="btn btn-primary">📍 Strandgata 19, 9405 Harstad (Google Maps)</a>
        </div>
        ${(mqVis.vision !== false || mqVis.plan !== false) ? `
          <div class="mq-callout-strip">
            <div style="flex:1 1 250px;font-size:0.87rem;font-weight:700;color:#0b2239;">🏗️ ${U.escapeHtml(ui.calloutText)}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${mqVis.vision !== false ? `<button type="button" class="btn btn-gold btn-sm" data-mq-tab="vision">${U.escapeHtml(ui.calloutBtnVision)}</button>` : ""}
              ${mqVis.plan !== false ? `<button type="button" class="btn btn-outline btn-sm" data-mq-tab="plan">${U.escapeHtml(ui.calloutBtnPlan)}</button>` : ""}
            </div>
          </div>` : ""}`;
    } else if (mosqueActiveTab === "vision") {
      const lay = (mr && mr.layout && typeof mr.layout === "object") ? mr.layout : {};
      const showVisBanner = lay.showVisionBanner !== false;
      const showInt = lay.showInterior !== false;
      const showIntZones = lay.showInteriorZones !== false;
      const showExt = lay.showExterior !== false;
      const showExtZones = lay.showExteriorZones !== false;
      const showSvg = lay.showSvgFallback !== false;
      const showSupport = lay.showSupportCta !== false;
      const orderExtFirst = lay.order === "exterior_first";
      const isSideBySide = lay.gridMode === "side_by_side";

      const intImg = mr.interiorPlanImage ? U.safeMediaUrl(mr.interiorPlanImage) : "";
      const extImg = mr.exteriorPlanImage ? U.safeMediaUrl(mr.exteriorPlanImage) : "";
      const intVisual = intImg
        ? `<div class="mq-blueprint-frame"><a href="${safeHref(intImg)}" target="_blank" rel="noopener noreferrer" title="${U.escapeHtml(ui.zoomHint)}"><img src="${U.escapeHtml(intImg)}" alt="${U.escapeHtml(ui.interiorTitle)}" loading="lazy" decoding="async" /></a><div class="mq-blueprint-note">${U.escapeHtml(ui.zoomHint)}</div></div>`
        : (showSvg ? `<div class="mq-blueprint-frame">${buildInteriorFloorplanSvg(ui)}</div>` : "");
      const extVisual = extImg
        ? `<div class="mq-blueprint-frame"><a href="${safeHref(extImg)}" target="_blank" rel="noopener noreferrer" title="${U.escapeHtml(ui.zoomHint)}"><img src="${U.escapeHtml(extImg)}" alt="${U.escapeHtml(ui.exteriorTitle)}" loading="lazy" decoding="async" /></a><div class="mq-blueprint-note">${U.escapeHtml(ui.zoomHint)}</div></div>`
        : (showSvg ? `<div class="mq-blueprint-frame">${buildExteriorElevationSvg(ui)}</div>` : "");

      const interiorSecHtml = showInt ? `
        <section class="mq-plan-section">
          <div class="mq-plan-head">
            <h4>${U.escapeHtml(ui.interiorTitle)}</h4>
          </div>
          ${intVisual}
          <p style="margin:0 0 10px;font-size:0.9rem;line-height:1.75;color:#1e293b;">${U.escapeHtml(U.pickLang(mr.interiorDesc, currentLang))}</p>
          ${showIntZones ? `<div class="mq-zones-grid">${(ui.interiorZones || []).map(z => `
              <div class="mq-zone-card">
                <h5>${z.icon} ${U.escapeHtml(z.t)}</h5>
                <p>${U.escapeHtml(z.d)}</p>
              </div>`).join("")}</div>` : ""}
        </section>` : "";

      const exteriorSecHtml = showExt ? `
        <section class="mq-plan-section is-exterior">
          <div class="mq-plan-head">
            <h4>${U.escapeHtml(ui.exteriorTitle)}</h4>
          </div>
          ${extVisual}
          <p style="margin:0 0 10px;font-size:0.9rem;line-height:1.75;color:#1e293b;">${U.escapeHtml(U.pickLang(mr.exteriorDesc, currentLang))}</p>
          ${showExtZones ? `<div class="mq-zones-grid">${(ui.exteriorZones || []).map(z => `
              <div class="mq-zone-card">
                <h5>${z.icon} ${U.escapeHtml(z.t)}</h5>
                <p>${U.escapeHtml(z.d)}</p>
              </div>`).join("")}</div>` : ""}
        </section>` : "";

      panelHtml = `
        ${showVisBanner ? `
        <div class="mq-vision-banner">
          <h4>✨ ${U.escapeHtml(ui.visionBannerTitle)}</h4>
          <p>${U.escapeHtml(U.pickLang(mr.visionIntro, currentLang))}</p>
        </div>` : ""}

        <div class="${isSideBySide ? "mq-vision-grid-2" : ""}">
          ${orderExtFirst ? (exteriorSecHtml + interiorSecHtml) : (interiorSecHtml + exteriorSecHtml)}
        </div>

        ${pdfBlockHtml}
        ${showSupport ? supportCtaHtml : ""}`;
    } else {
      const stLabel = (st) => st === "done" ? ui.stDone : (st === "in_progress" ? ui.stProg : ui.stPlan);
      const phasesHtml = phases.map((ph, idx) => {
        const st = ph.status === "done" ? "done" : (ph.status === "in_progress" ? "in_progress" : "planned");
        const pct = Math.max(0, Math.min(100, Math.round(Number(ph.progress) || 0)));
        return `
          <div class="mq-phase-card st-${st}">
            <span class="mq-phase-num">${st === "done" ? "✓" : (idx + 1)}</span>
            <div class="mq-phase-body">
              <div class="mq-phase-top">
                <h5>${U.escapeHtml(U.pickLang(ph.title, currentLang))}</h5>
                <div style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${ph.timeframe ? `<span class="hg-badge">${U.escapeHtml(ph.timeframe)}</span>` : ""}
                  <span class="mq-status-pill st-${st}">${U.escapeHtml(stLabel(st))}</span>
                </div>
              </div>
              <p style="margin:0;font-size:0.86rem;line-height:1.68;color:#334155;">${U.escapeHtml(U.pickLang(ph.desc, currentLang))}</p>
              <div class="mq-phase-meta">
                <div class="mq-phase-bar"><div class="mq-phase-bar-fill" style="width:${pct}%;"></div></div>
                <strong style="font-size:0.8rem;color:#0b2239;direction:ltr;">${pct}%</strong>
              </div>
            </div>
          </div>`;
      }).join("");

      panelHtml = `
        <div class="mq-vision-banner">
          <h4>📋 ${U.escapeHtml(ui.planBannerTitle)}</h4>
          <p>${U.escapeHtml(U.pickLang(mr.planIntro, currentLang))}</p>
        </div>

        <div class="mq-overall-box">
          <div class="mq-overall-head">
            <strong style="color:#0b2239;font-size:0.93rem;">📊 ${U.escapeHtml(ui.overallLbl)}</strong>
            <span class="don-pct-pill">${overallPct}%</span>
          </div>
          <div class="don-prog-track" role="progressbar" aria-valuenow="${overallPct}" aria-valuemin="0" aria-valuemax="100">
            <div class="don-prog-fill" style="width:${overallPct}%;"></div>
          </div>
        </div>

        <div class="mq-timeline">${phasesHtml}</div>
        ${pdfBlockHtml}
        ${supportCtaHtml}`;
    }

    body.innerHTML = `${tabsHtml}${panelHtml}`;

    // Build complete print-ready summary (Current + Vision + Interior/Exterior Plans + Phased Execution Plan)
    const stLblPrint = (st) => st === "done" ? ui.stDone : (st === "in_progress" ? ui.stProg : ui.stPlan);
    body.dataset.printHtml = buildPrintLayoutHtml({
      title: `${stripLeadingEmoji(U.tMain("mosqueModalTitle"))} — ${U.tMain("brandName")}`,
      bodyHtml: `
        <h3 style="margin:0 0 6px;font-size:11pt;color:#0b2239;">${U.escapeHtml(ui.visionBannerTitle)}</h3>
        <p style="margin:0 0 10px;font-size:9.5pt;line-height:1.65;">${U.escapeHtml(U.pickLang(mr.visionIntro, currentLang))}</p>

        <h3 style="margin:10px 0 5px;font-size:11pt;color:#0b2239;">${U.escapeHtml(ui.interiorTitle)}</h3>
        ${mr.interiorPlanImage ? `<div class="print-media-wrap is-blueprint-wrap"><img src="${U.escapeHtml(U.safeMediaUrl(mr.interiorPlanImage))}" class="print-content-img" alt="" loading="eager" decoding="sync" /></div>` : ""}
        <p style="margin:0 0 10px;font-size:9.3pt;line-height:1.65;">${U.escapeHtml(U.pickLang(mr.interiorDesc, currentLang))}</p>

        <h3 style="margin:10px 0 5px;font-size:11pt;color:#0b2239;">${U.escapeHtml(ui.exteriorTitle)}</h3>
        ${mr.exteriorPlanImage ? `<div class="print-media-wrap is-blueprint-wrap"><img src="${U.escapeHtml(U.safeMediaUrl(mr.exteriorPlanImage))}" class="print-content-img" alt="" loading="eager" decoding="sync" /></div>` : ""}
        <p style="margin:0 0 10px;font-size:9.3pt;line-height:1.65;">${U.escapeHtml(U.pickLang(mr.exteriorDesc, currentLang))}</p>

        <h3 style="margin:12px 0 6px;font-size:11pt;color:#0b2239;">${U.escapeHtml(ui.planBannerTitle)} (${overallPct}%)</h3>
        <p style="margin:0 0 8px;font-size:9.3pt;line-height:1.65;">${U.escapeHtml(U.pickLang(mr.planIntro, currentLang))}</p>
        ${phases.map((ph, idx) => `
          <div class="doc-a4-item" style="margin-bottom:7px;padding:6px 8px;border:1px solid #cbd7e6;border-radius:6px;font-size:9pt;">
            <strong>${idx + 1}. ${U.escapeHtml(U.pickLang(ph.title, currentLang))}</strong> (${U.escapeHtml(ph.timeframe || "")} • ${U.escapeHtml(stLblPrint(ph.status))} • ${Number(ph.progress || 0)}%)
            <div style="color:#333;margin-top:2px;">${U.escapeHtml(U.pickLang(ph.desc, currentLang))}</div>
          </div>`).join("")}`,
      directUrl: `${getSiteOriginUrl()}?open=mosque`,
      isRtl: isRtlLang
    });

    const qiblaBtn = document.getElementById("btn-qibla-live-compass");
    if (qiblaBtn) {
      qiblaBtn.addEventListener("click", async () => {
        const stEl = document.getElementById("qibla-live-status");
        const dial = document.getElementById("qibla-compass-dial");
        const Q_MSG = {
          nb: { ok: "✅ Kompass aktivt — hold telefonen flatt mot Qibla (146° SØ)", unsup: "ℹ️ Enheten mangler kompassensor — bruk pilen ovenfor (146° SØ)." },
          en: { ok: "✅ Live compass active — hold phone flat toward Qibla (146° SE)", unsup: "ℹ️ Compass sensor unavailable on this device — follow 146° SE above." },
          ar: { ok: "✅ البوصلة الحية مفعّلة — أمسك الهاتف أفقياً باتجاه القبلة (146° جنوب شرق)", unsup: "ℹ️ حساس البوصلة غير متاح على هذا الجهاز — اعتمد السهم الثابت (146° جنوب شرق)." },
          ur: { ok: "✅ لائیو کمپاس فعال ہے — فون سیدھا رکھیں (146° جنوب مشرق)", unsup: "ℹ️ اس ڈیوائس پر کمپاس سینسر دستیاب نہیں — اوپر 146° سمت دیکھیں۔" },
          fa: { ok: "✅ قطب‌نما فعال شد — گوشی را صاف نگه دارید (146° جنوب شرق)", unsup: "ℹ️ حسگر قطب‌نما در این دستگاه در دسترس نیست — جهت 146° بالا را دنبال کنید." },
          ps: { ok: "✅ قطب‌نما فعاله شوه — موبایل هموار ونیسئ (146° سویل ختیځ)", unsup: "ℹ️ دا وسیله قطب‌نما سنسر نلري — پورتنۍ 146° لار وکاروئ." },
          so: { ok: "✅ Kumbasku wuu shaqaynayaa — qabo telefoonka si siman (146° SE)", unsup: "ℹ️ Qalabkani ma laha dareeme kumbas — raac 146° SE." },
          tr: { ok: "✅ Canlı pusula aktif — telefonu düz tutun (146° GD)", unsup: "ℹ️ Bu cihazda pusula sensörü yok — yukarıdaki 146° GD yönünü izleyin." },
          ku: { ok: "✅ Qibleya zindî çalak e — telefonê rast bigire (146° Başûrê Rojhilat)", unsup: "ℹ️ Sensora qibleyê li ser vê cîhazê tune — 146° bi kar bîne." }
        };
        const qm = Q_MSG[currentLang] || Q_MSG.nb;
        if (typeof window.DeviceOrientationEvent === "undefined") {
          if (stEl) stEl.textContent = qm.unsup;
          return;
        }
        try {
          if (typeof window.DeviceOrientationEvent.requestPermission === "function") {
            const perm = await window.DeviceOrientationEvent.requestPermission();
            if (perm !== "granted") { if (stEl) stEl.textContent = qm.unsup; return; }
          }
        } catch {
          if (stEl) stEl.textContent = qm.unsup;
          return;
        }
        stopLiveQiblaCompass();
        let gotReading = false;
        _qiblaOrientHandler = (ev) => {
          const heading = typeof ev.webkitCompassHeading === "number"
            ? ev.webkitCompassHeading
            : (typeof ev.alpha === "number" ? (360 - ev.alpha) % 360 : null);
          if (heading === null || !Number.isFinite(heading)) return;
          gotReading = true;
          if (dial) dial.style.transform = `rotate(${(-heading).toFixed(1)}deg)`;
          if (stEl) stEl.textContent = qm.ok;
        };
        window.addEventListener("deviceorientationabsolute", _qiblaOrientHandler, true);
        window.addEventListener("deviceorientation", _qiblaOrientHandler, true);
        setTimeout(() => {
          if (!gotReading && stEl) stEl.textContent = qm.unsup;
        }, 1600);
      });
    }
  }

  const GALLERY_UI = {
    nb: {
      emptyPhotos: "Ingen bilder i denne kategorien ennå.",
      emptyVideos: "Ingen videoer i denne kategorien ennå.",
      showAllBtn: "Vis alle kategorier",
      viewPhoto: "Åpne stort bilde",
      lightboxTitle: "Bildevisning",
      prevPhoto: "Forrige bilde",
      nextPhoto: "Neste bilde",
      closeLightbox: "Lukk bildevisning",
      noVideoUrl: "Videolenken er ikke tilgjengelig"
    },
    en: {
      emptyPhotos: "No photos in this category yet.",
      emptyVideos: "No videos in this category yet.",
      showAllBtn: "Show all categories",
      viewPhoto: "Open full photo",
      lightboxTitle: "Photo Preview",
      prevPhoto: "Previous photo",
      nextPhoto: "Next photo",
      closeLightbox: "Close photo preview",
      noVideoUrl: "Video link unavailable"
    },
    ar: {
      emptyPhotos: "لا توجد صور في هذا التصنيف حالياً.",
      emptyVideos: "لا توجد فيديوهات في هذا التصنيف حالياً.",
      showAllBtn: "عرض جميع التصنيفات",
      viewPhoto: "عرض الصورة بالحجم الكامل",
      lightboxTitle: "معاينة الصورة",
      prevPhoto: "الصورة السابقة",
      nextPhoto: "الصورة التالية",
      closeLightbox: "إغلاق معاينة الصورة",
      noVideoUrl: "رابط الفيديو غير متاح حالياً"
    },
    so: {
      emptyPhotos: "Weli ma jiraan sawirro qaybtan ku jira.",
      emptyVideos: "Weli ma jiraan muuqaallo qaybtan ku jira.",
      showAllBtn: "Muuji dhammaan qaybaha",
      viewPhoto: "Fur sawirka weyn",
      lightboxTitle: "Muuqaalka Sawirka",
      prevPhoto: "Sawirkii hore",
      nextPhoto: "Sawirka xiga",
      closeLightbox: "Xir muuqaalka sawirka",
      noVideoUrl: "Xiriirka muuqaalka lama heli karo"
    },
    tr: {
      emptyPhotos: "Bu kategoride henüz fotoğraf bulunmuyor.",
      emptyVideos: "Bu kategoride henüz video bulunmuyor.",
      showAllBtn: "Tüm kategorileri göster",
      viewPhoto: "Fotoğrafı büyük aç",
      lightboxTitle: "Fotoğraf Önizleme",
      prevPhoto: "Önceki fotoğraf",
      nextPhoto: "Sonraki fotoğraf",
      closeLightbox: "Önizlemeyi kapat",
      noVideoUrl: "Video bağlantısı kullanılamıyor"
    },
    ku: {
      emptyPhotos: "Hêj tu wêne di vê kategoriyê de nîn in.",
      emptyVideos: "Hêj tu vîdyo di vê kategoriyê de nîn in.",
      showAllBtn: "Hemû kategoriyan nîşan bide",
      viewPhoto: "Wêneyê mezin veke",
      lightboxTitle: "Pêşdîtina Wêneyê",
      prevPhoto: "Wêneyê berê",
      nextPhoto: "Wêneyê din",
      closeLightbox: "Pêşdîtina wêneyê bigire",
      noVideoUrl: "Girêdana vîdyoyê ne berdest e"
    },
    ur: {
      emptyPhotos: "اس زمرے میں ابھی کوئی تصویر موجود نہیں ہے۔",
      emptyVideos: "اس زمرے میں ابھی کوئی ویڈیو موجود نہیں ہے۔",
      showAllBtn: "تمام زمرے دکھائیں",
      viewPhoto: "تصویر بڑے سائز میں دیکھیں",
      lightboxTitle: "تصویر کا پیش نظارہ",
      prevPhoto: "پچھلی تصویر",
      nextPhoto: "اگلی تصویر",
      closeLightbox: "پیش نظارہ بند کریں",
      noVideoUrl: "ویڈیو لنک دستیاب نہیں ہے"
    },
    fa: {
      emptyPhotos: "هنوز عکسی در این دسته‌بندی وجود ندارد.",
      emptyVideos: "هنوز ویدیویی در این دسته‌بندی وجود ندارد.",
      showAllBtn: "نمایش همه دسته‌بندی‌ها",
      viewPhoto: "نمایش تصویر در اندازه بزرگ",
      lightboxTitle: "پیش‌نمایش تصویر",
      prevPhoto: "تصویر قبلی",
      nextPhoto: "تصویر بعدی",
      closeLightbox: "بستن پیش‌نمایش تصویر",
      noVideoUrl: "پیوند ویدیو در دسترس نیست"
    },
    ps: {
      emptyPhotos: "په دې کټګورۍ کې لا تر اوسه کوم انځور نشته.",
      emptyVideos: "په دې کټګورۍ کې لا تر اوسه کومه ویډیو نشته.",
      showAllBtn: "ټولې کټګورۍ وښایاست",
      viewPhoto: "انځور په لویه کچه وګورئ",
      lightboxTitle: "د انځور مخکتنه",
      prevPhoto: "مخکینی انځور",
      nextPhoto: "بل انځور",
      closeLightbox: "مخکتنه وتړئ",
      noVideoUrl: "د ویډیو لینک شتون نلري"
    }
  };

  let _activeGalleryPhotos = [];
  let _galleryLightboxIdx = -1;

  function renderGalleryLightbox() {
    const lb = document.getElementById("modal-gallery-lightbox");
    if (!lb || !lb.classList.contains("open")) return;
    if (!_activeGalleryPhotos.length) {
      closeGalleryLightbox();
      return;
    }
    const gUi = GALLERY_UI[currentLang] || GALLERY_UI.nb;
    if (_galleryLightboxIdx < 0) _galleryLightboxIdx = _activeGalleryPhotos.length - 1;
    if (_galleryLightboxIdx >= _activeGalleryPhotos.length) _galleryLightboxIdx = 0;

    const item = _activeGalleryPhotos[_galleryLightboxIdx];
    const headTxt = document.getElementById("gallery-lightbox-heading-text");
    const imgEl = document.getElementById("gallery-lightbox-img");
    const wmEl = document.getElementById("gallery-lightbox-wm");
    const capEl = document.getElementById("gallery-lightbox-caption");
    const cntEl = document.getElementById("gallery-lightbox-counter");
    const prevBtn = document.getElementById("gallery-lightbox-prev");
    const nextBtn = document.getElementById("gallery-lightbox-next");
    const closeBtn = document.getElementById("gallery-lightbox-close");

    const cap = U.pickLang(item.caption, currentLang) || "Nor Kultursenter Harstad";
    const safeSrc = U.safeMediaUrl ? U.safeMediaUrl(item.src, "images/logo-main.png?v=11.54") : item.src;

    if (headTxt) headTxt.textContent = gUi.lightboxTitle;
    if (imgEl) {
      imgEl.dataset.fbApplied = "";
      imgEl.classList.remove("is-fallback-img");
      imgEl.src = safeSrc;
      imgEl.alt = cap;
    }
    if (wmEl) wmEl.innerHTML = U.watermarkImgHtml(item.src, item.cleanWatermark);
    if (capEl) capEl.textContent = cap;
    if (cntEl) cntEl.textContent = `${_galleryLightboxIdx + 1} / ${_activeGalleryPhotos.length}`;
    const multi = _activeGalleryPhotos.length > 1;
    if (prevBtn) {
      prevBtn.style.display = multi ? "" : "none";
      prevBtn.setAttribute("aria-label", gUi.prevPhoto);
    }
    if (nextBtn) {
      nextBtn.style.display = multi ? "" : "none";
      nextBtn.setAttribute("aria-label", gUi.nextPhoto);
    }
    if (closeBtn) closeBtn.setAttribute("aria-label", gUi.closeLightbox);
  }

  function openGalleryLightbox(idx) {
    const lb = document.getElementById("modal-gallery-lightbox");
    if (!lb || !_activeGalleryPhotos.length) return;
    const n = parseInt(idx, 10);
    _galleryLightboxIdx = Number.isFinite(n) ? n : 0;
    if (lb.dataset.swipeBound !== "1") {
      lb.dataset.swipeBound = "1";
      let lbSx = 0, lbSy = 0;
      lb.addEventListener("touchstart", (ev) => {
        if (ev.touches && ev.touches.length === 1) { lbSx = ev.touches[0].clientX; lbSy = ev.touches[0].clientY; }
      }, { passive: true });
      lb.addEventListener("touchend", (ev) => {
        if (!ev.changedTouches || !ev.changedTouches.length || _activeGalleryPhotos.length <= 1) return;
        const dx = ev.changedTouches[0].clientX - lbSx;
        const dy = ev.changedTouches[0].clientY - lbSy;
        if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          const isRtl = document.documentElement.dir === "rtl";
          const step = (dx < 0) ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
          _galleryLightboxIdx += step;
          renderGalleryLightbox();
        }
      }, { passive: true });
    }
    lb.classList.add("open");
    renderGalleryLightbox();
    setTimeout(() => {
      const closeBtn = document.getElementById("gallery-lightbox-close");
      if (closeBtn && typeof closeBtn.focus === "function") {
        try { closeBtn.focus({ preventScroll: true }); } catch {}
      }
    }, 30);
  }

  function closeGalleryLightbox() {
    const lb = document.getElementById("modal-gallery-lightbox");
    if (lb) lb.classList.remove("open");
    _galleryLightboxIdx = -1;
  }

  function renderGalleryModal() {
    const filtersEl = document.getElementById("gallery-cat-filters");
    const gridEl = document.getElementById("gallery-content-grid");
    if (!filtersEl || !gridEl) return;

    const gUi = GALLERY_UI[currentLang] || GALLERY_UI.nb;
    const normCat = (U && typeof U.normalizeGalleryCategory === "function")
      ? U.normalizeGalleryCategory
      : (c => String(c || "general").toLowerCase());

    document.querySelectorAll("#gallery-mode-tabs .admin-tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.galMode === galleryMode);
    });

    const gal = S.get().gallery || { photos: [], videos: [] };
    const allowAutoNewsPhotos = !S.get().visibility || S.get().visibility.autoGalleryNews !== false;
    const newsById = new Map((S.get().news || []).filter(Boolean).map(n => [n.id, n]));
    const visiblePhotos = (gal.photos || []).filter(p => {
      if (!p || !p.src || p.visible === false) return false;
      if (p.sourceNewsId) {
        if (!allowAutoNewsPhotos) return false;
        const linked = newsById.get(p.sourceNewsId);
        if (!linked || linked.visible === false || linked.status === "draft") return false;
      }
      return true;
    });
    const visibleVideos = (gal.videos || []).filter(v => v && v.visible !== false);

    const activePool = galleryMode === "photos" ? visiblePhotos : visibleVideos;
    const cats = [
      ["all", U.tMain("galAll")], ["eid", U.tMain("galEid")], ["ramadan", U.tMain("galRamadan")],
      ["quran", U.tMain("galQuran")], ["women", U.tMain("galWomen")],
      ["general", U.tMain("galGeneral")], ["social", U.tMain("galSocial")]
    ];
    filtersEl.innerHTML = cats.map(([k, lbl]) => {
      const cnt = k === "all" ? activePool.length : activePool.filter(item => normCat(item.category) === k).length;
      return `<button type="button" class="filter-pill ${galleryCat === k ? "active" : ""}" data-gal-cat="${k}">${U.escapeHtml(lbl)} <span class="gal-cat-count" dir="ltr">(${cnt})</span></button>`;
    }).join("");

    if (galleryMode === "photos") {
      const items = visiblePhotos.filter(p => galleryCat === "all" || normCat(p.category) === galleryCat);
      _activeGalleryPhotos = items;
      if (!items.length) {
        gridEl.innerHTML = `
          <div class="gallery-empty-state">
            ${nksIcoImg("gallery", "gallery-empty-ico")}
            <p>${U.escapeHtml(gUi.emptyPhotos)}</p>
            ${galleryCat !== "all" ? `<button type="button" class="btn btn-outline btn-sm" data-gal-cat="all">${U.escapeHtml(gUi.showAllBtn)}</button>` : ""}
          </div>`;
        return;
      }
      gridEl.innerHTML = items.map((p, idx) => {
        const cap = U.pickLang(p.caption, currentLang) || "Nor Kultursenter Harstad";
        const safeSrc = U.safeMediaUrl ? U.safeMediaUrl(p.src, "images/logo-main.png?v=11.54") : p.src;
        return `
        <div class="gallery-card">
          <button type="button" class="gallery-media-btn" data-gal-lightbox-idx="${idx}" aria-label="${U.escapeHtml(gUi.viewPhoto + ": " + cap)}">
            <div class="gallery-media-wrap">
              <img ${respImgAttrs(safeSrc, "images/logo-main.png?v=11.54", "(max-width: 640px) 90vw, 360px", { width: 400, height: 260 })} alt="${U.escapeHtml(cap)}" />
              ${U.watermarkImgHtml(p.src, p.cleanWatermark)}
            </div>
          </button>
          <div class="gallery-caption">${U.escapeHtml(cap)}</div>
        </div>`;
      }).join("");
    } else {
      const vids = visibleVideos.filter(v => galleryCat === "all" || normCat(v.category) === galleryCat);
      if (!vids.length) {
        gridEl.innerHTML = `
          <div class="gallery-empty-state">
            ${nksIcoImg("gallery", "gallery-empty-ico")}
            <p>${U.escapeHtml(gUi.emptyVideos)}</p>
            ${galleryCat !== "all" ? `<button type="button" class="btn btn-outline btn-sm" data-gal-cat="all">${U.escapeHtml(gUi.showAllBtn)}</button>` : ""}
          </div>`;
        return;
      }
      gridEl.innerHTML = vids.map(v => {
        const cleanVid = (U && typeof U.sanitizeVideoEmbedUrl === "function") ? U.sanitizeVideoEmbedUrl(v.url) : "";
        const isMp4 = /\.mp4(\?|$)/i.test(cleanVid);
        const media = !cleanVid
          ? `<div class="gallery-empty-video">${nksIcoImg("gallery", "gallery-empty-ico")}<span>${U.escapeHtml(gUi.noVideoUrl)}</span></div>`
          : (isMp4
              ? `<video src="${U.escapeHtml(cleanVid)}" controls preload="none"></video>`
              : `<iframe src="${U.escapeHtml(cleanVid)}" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation"></iframe>`);
        return `
          <div class="gallery-card">
            <div class="gallery-media-wrap">${media}</div>
            <div class="gallery-caption">${U.escapeHtml(U.pickLang(v.title, currentLang))}</div>
          </div>`;
      }).join("");
    }
  }

  let boardFilter = "all"; // "all" | "regular" | "deputy" | "committees"
  const BOARD_UI = {"nb": {"filterAll": "Alle medlemmer", "filterRegular": "Faste medlemmer", "filterDeputy": "Varamedlemmer", "filterCommittees": "5 fagkomiteer", "secRegularTitle": "Faste styremedlemmer (inkludert leder og nestleder)", "secRegularSub": "Valgte faste medlemmer av styret med fullt styreansvar og stemmerett (7 faste plasser).", "secDeputyTitle": "Varamedlemmer i styret (Reserve)", "secDeputySub": "3 ekstra varamedlemmer som trer inn ved forfall i rekkefølge i henhold til senterets vedtekter.", "secCommTitle": "Organisering gjennom 5 fagkomiteer (Arbeidsplan 2026–2028)", "secCommSub": "Hvert fast styremedlem har hovedansvar for oppfølgingen av én fagkomité for å fordele oppgavene og involvere ressurspersoner i fellesskapet.", "commLeadLbl": "Ansvarlig styremedlem:", "commLeadUnassigned": "Tildeles av styret i kontrollpanelet", "commBadgePrefix": "Komité:", "tagRegular": "Fast styremedlem", "tagDeputy": "Varamedlem", "summaryBadge": "{r} faste • {d} vara (Totalt {t})", "emptyRegular": "Ingen faste styremedlemmer er synlige for øyeblikket.", "emptyDeputy": "Ingen varamedlemmer er synlige for øyeblikket."}, "en": {"filterAll": "All Board Members", "filterRegular": "Regular Members", "filterDeputy": "Reserve Members", "filterCommittees": "5 Committees", "secRegularTitle": "Regular Board Members (incl. Chair & Vice Chair)", "secRegularSub": "Elected full voting members of the Board of Directors (7 regular seats).", "secDeputyTitle": "Reserve (Alternate) Board Members", "secDeputySub": "3 additional reserve members who step in by rank whenever a regular member is absent, per the bylaws.", "secCommTitle": "5 Specialized Committees (Action Plan 2026–2028)", "secCommSub": "One regular board member oversees each of the five specialized committees to distribute workload and engage community talent.", "commLeadLbl": "Supervising Board Member:", "commLeadUnassigned": "Assigned by the Board in Admin Panel", "commBadgePrefix": "Committee:", "tagRegular": "Regular Member", "tagDeputy": "Reserve Member", "summaryBadge": "{r} Regular • {d} Reserve (Total {t})", "emptyRegular": "No regular board members are currently visible.", "emptyDeputy": "No reserve board members are currently visible."}, "ar": {"filterAll": "جميع الأعضاء", "filterRegular": "الأعضاء الأساسيون", "filterDeputy": "الأعضاء الاحتياطيون", "filterCommittees": "اللجان الخمس التخصصية", "secRegularTitle": "الأعضاء الأساسيون في مجلس الإدارة (بمن فيهم الرئيس ونائب الرئيس)", "secRegularSub": "أعضاء المجلس السبعة الأساسيون المنتخبون ذوو المسؤولية الإدارية الكاملة وحق التصويت (7 مقاعد أساسية).", "secDeputyTitle": "الأعضاء الاحتياطيون الإضافيون لمجلس الإدارة (الاحتياط)", "secDeputySub": "3 أعضاء احتياطيين إضافيين ينوبون عن الأعضاء الأساسيين بالترتيب عند الغياب وفق النظام الأساسي.", "secCommTitle": "تنظيم العمل عبر 5 لجان تخصصية (خطة العمل 2026–2028)", "secCommSub": "لتوزيع الجهد وإشراك كفاءات المجتمع، يُشرف عضو من مجلس الإدارة على متابعة كل لجنة من اللجان الخمس المعتمدة.", "commLeadLbl": "عضو مجلس الإدارة المشرف:", "commLeadUnassigned": "يُحدَّد من قِبل المجلس في لوحة التحكم", "commBadgePrefix": "اللجنة:", "tagRegular": "عضو أساسي", "tagDeputy": "عضو احتياط", "summaryBadge": "{r} أساسيون • {d} احتياط (الإجمالي {t})", "emptyRegular": "لا يوجد أعضاء أساسيون ظاهرون حالياً.", "emptyDeputy": "لا يوجد أعضاء احتياطيون ظاهرون حالياً."}, "so": {"filterAll": "Dhammaan Xubnaha", "filterRegular": "Xubnaha Rasmiga ah", "filterDeputy": "Xubnaha Kaydka", "filterCommittees": "5-ta Guddi Hoosaad", "secRegularTitle": "Xubnaha Rasmiga ah ee Guddiga (Guddoomiyaha & Ku-xigeenka)", "secRegularSub": "7-da xubnood ee rasmiga ah ee la doortay oo leh mas'uuliyad buuxda iyo xuquuqda codbixinta.", "secDeputyTitle": "Xubnaha Kaydka ee Dheeraadka ah (Varamedlemmer)", "secDeputySub": "3 xubnood oo kayd ah oo buuxiya booska marka xubin rasmi ah maqnaato sida ku cad xeerka xarunta.", "secCommTitle": "Habaynta Shaqada ee 5-ta Guddi Hoosaad (Qorshaha 2026–2028)", "secCommSub": "Xubin kasta oo guddiga ka mid ah ayaa mas'uul ka ah la socoshada hal guddi si shaqada loo qaybsado loogana qaybgeliyo xirfadlayaasha bulshada.", "commLeadLbl": "Xubinta Guddiga ee Kormeeraysa:", "commLeadUnassigned": "Waxaa lagu magacaabaa qaybta maamulka", "commBadgePrefix": "Guddiga:", "tagRegular": "Xubin Rasmi ah", "tagDeputy": "Xubin Kayd ah", "summaryBadge": "{r} Rasmi • {d} Kayd (Wadarta {t})", "emptyRegular": "Ma jiraan xubno rasmi ah oo hadda muuqda.", "emptyDeputy": "Ma jiraan xubno kayd ah oo hadda muuqda."}, "tr": {"filterAll": "Tüm Üyeler", "filterRegular": "Asıl Üyeler", "filterDeputy": "Yedek Üyeler", "filterCommittees": "5 Uzmanlık Komitesi", "secRegularTitle": "Yönetim Kurulu Asıl Üyeleri (Başkan ve Başkan Yardımcısı dahil)", "secRegularSub": "Genel Kurul tarafından seçilen tam yetkili ve oy hakkına sahip 7 asıl yönetim kurulu üyesi.", "secDeputyTitle": "Yönetim Kurulu Yedek Üyeleri", "secDeputySub": "Tüzük gereği asıl üyelerin yokluğunda sırayla göreve katılan 3 ek yedek üye.", "secCommTitle": "5 Uzmanlık Komitesi ile Görev Dağılımı (2026–2028 Çalışma Planı)", "secCommSub": "İş yükünü paylaşmak ve topluluk uzmanlarını dahil etmek amacıyla her komitenin takibinden bir yönetim kurulu üyesi sorumludur.", "commLeadLbl": "Sorumlu Yönetim Kurulu Üyesi:", "commLeadUnassigned": "Kontrol panelinden yönetim tarafından atanır", "commBadgePrefix": "Komite:", "tagRegular": "Asıl Üye", "tagDeputy": "Yedek Üye", "summaryBadge": "{r} Asıl • {d} Yedek (Toplam {t})", "emptyRegular": "Şu anda görünür asıl üye bulunmuyor.", "emptyDeputy": "Şu anda görünür yedek üye bulunmuyor."}, "ku": {"filterAll": "Hemû Endam", "filterRegular": "Endamên Sereke", "filterDeputy": "Endamên Yedek", "filterCommittees": "5 Komîteyên Pisporî", "secRegularTitle": "Endamên Sereke yên Desteya Rêveber (Serok û Cîgirê Serok jî di nav de)", "secRegularSub": "7 endamên hilbijartî yên sereke bi berpirsiyariya temam û mafê dengdanê.", "secDeputyTitle": "Endamên Yedek (Cîgir) ên Zêde", "secDeputySub": "3 endamên yedek ên ku li gorî rêziknameyê di nebûna endamên sereke de bi rêzê beşdar dibin.", "secCommTitle": "Rêxistinkirina Kar bi 5 Komîteyên Pisporî (Plana 2026–2028)", "secCommSub": "Ji bo parvekirina kar û tevlîkirina şarezayên civakê, endamekî desteyê berpirsê şopandina her komîteyekê ye.", "commLeadLbl": "Endamê Desteyê yê Berpirs:", "commLeadUnassigned": "Ji aliyê desteyê ve di panelê de tê diyarkirin", "commBadgePrefix": "Komîte:", "tagRegular": "Endamê Sereke", "tagDeputy": "Endamê Yedek", "summaryBadge": "{r} Sereke • {d} Yedek (Giştî {t})", "emptyRegular": "Niha tu endamê sereke nayê nîşandan.", "emptyDeputy": "Niha tu endamê yedek nayê nîşandan."}, "ur": {"filterAll": "تمام ارکان", "filterRegular": "بنیادی ارکان", "filterDeputy": "احتیاطی / متبادل ارکان", "filterCommittees": "5 خصوصی کمیٹیاں", "secRegularTitle": "بورڈ کے بنیادی ارکان (بشمول صدر اور نائب صدر)", "secRegularSub": "جنرل اسمبلی کے منتخب 7 بنیادی ارکان جنہیں مکمل انتظامی ذمہ داری اور حقِ رائے دہی حاصل ہے۔", "secDeputyTitle": "بورڈ کے اضافی احتیاطی / متبادل ارکان", "secDeputySub": "3 اضافی احتیاطی ارکان جو آئین کے مطابق کسی بنیادی رکن کی غیر حاضری میں ترتیب وار شریک ہوتے ہیں۔", "secCommTitle": "5 خصوصی کمیٹیوں کے ذریعے کام کی تقسیم (عملی منصوبہ 2026–2028)", "secCommSub": "ذمہ داریوں کی تقسیم اور کمیونٹی کے ماہرین کو شامل کرنے کے لیے ہر کمیٹی کی نگرانی بورڈ کا ایک رکن کرتا ہے۔", "commLeadLbl": "نگران رکنِ بورڈ:", "commLeadUnassigned": "کنٹرول پینل سے بورڈ کی جانب سے مقرر کیا جائے گا", "commBadgePrefix": "کمیٹی:", "tagRegular": "بنیادی رکن", "tagDeputy": "احتیاطی رکن", "summaryBadge": "{r} بنیادی • {d} احتیاطی (کل {t})", "emptyRegular": "اس وقت کوئی بنیادی رکن ظاہر نہیں ہے۔", "emptyDeputy": "اس وقت کوئی احتیاطی رکن ظاہر نہیں ہے۔"}, "fa": {"filterAll": "همه اعضا", "filterRegular": "اعضای اصلی", "filterDeputy": "اعضای علی‌البدل (احتیاطی)", "filterCommittees": "۵ کمیته تخصصی", "secRegularTitle": "اعضای اصلی هیئت مدیره (از جمله رئیس و نایب رئیس)", "secRegularSub": "۷ عضو اصلی منتخب مجمع عمومی با مسئولیت کامل اداری و حق رأی.", "secDeputyTitle": "اعضای علی‌البدل (احتیاطی) اضافی هیئت مدیره", "secDeputySub": "۳ عضو علی‌البدل اضافی که مطابق اساسنامه در غیاب اعضای اصلی به ترتیب جایگزین می‌شوند.", "secCommTitle": "سازماندهی کار از طریق ۵ کمیته تخصصی (برنامه کاری ۲۰۲۶–۲۰۲۸)", "secCommSub": "برای تقسیم وظایف و مشارکت نیروهای متخصص جامعه، یک عضو هیئت مدیره مسئول پیگیری هر کمیته است.", "commLeadLbl": "عضو مسئول هیئت مدیره:", "commLeadUnassigned": "توسط هیئت مدیره در پنل مدیریت تعیین می‌شود", "commBadgePrefix": "کمیته:", "tagRegular": "عضو اصلی", "tagDeputy": "عضو علی‌البدل", "summaryBadge": "{r} اصلی • {d} علی‌البدل (جمع {t})", "emptyRegular": "اکنون هیچ عضو اصلی قابل نمایش نیست.", "emptyDeputy": "اکنون هیچ عضو علی‌البدل قابل نمایش نیست."}, "ps": {"filterAll": "ټول غړي", "filterRegular": "اصلي غړي", "filterDeputy": "احتیاطي غړي", "filterCommittees": "۵ تخصصي کمېټې", "secRegularTitle": "د مدیره پلاوي اصلي غړي (د رئیس او مرستیال په ګډون)", "secRegularSub": "د عمومي غونډې ۷ منتخب اصلي غړي چې بشپړ اداري مسؤلیت او د رایې حق لري.", "secDeputyTitle": "د مدیره پلاوي اضافي احتیاطي غړي", "secDeputySub": "۳ اضافي احتیاطي غړي چې د اساسنامې له مخې د اصلي غړو په نشتون کې په ترتیب سره ګډون کوي.", "secCommTitle": "د ۵ تخصصي کمېټو له لارې د کار تنظیم (کاري پلان ۲۰۲۶–۲۰۲۸)", "secCommSub": "د دندو د وېش او د ټولنې د متخصصینو د ګډون لپاره، د مدیره پلاوي یو غړی د هرې کمېټې د څارنې مسؤل دی.", "commLeadLbl": "مسؤل د پلاوي غړی:", "commLeadUnassigned": "په اداري پنل کې د پلاوي لخوا ټاکل کېږي", "commBadgePrefix": "کمېټه:", "tagRegular": "اصلي غړی", "tagDeputy": "احتیاطي غړی", "summaryBadge": "{r} اصلي • {d} احتیاطي (ټول {t})", "emptyRegular": "اوس مهال کوم اصلي غړی نه ښکاري.", "emptyDeputy": "اوس مهال کوم احتیاطي غړی نه ښکاري."}};

  function isDeputyMember(m) {
    if (U && typeof U.isDeputyBoardMember === "function") return U.isDeputyBoardMember(m);
    return !!(m && (m.memberType === "deputy" || m.memberType === "reserve"));
  }

  function sortBoardGroup(arr) {
    return arr
      .map((item, idx) => ({ item, idx }))
      .sort((a, b) => {
        const oa = Number(a.item && a.item.sortOrder);
        const ob = Number(b.item && b.item.sortOrder);
        const hasA = Number.isFinite(oa) && oa > 0;
        const hasB = Number.isFinite(ob) && ob > 0;
        if (hasA && hasB && oa !== ob) return oa - ob;
        if (hasA && !hasB) return -1;
        if (!hasA && hasB) return 1;
        return a.idx - b.idx;
      })
      .map(x => x.item);
  }

  function renderBoardModal() {
    const grid = document.getElementById("board-members-grid");
    if (!grid) return;
    grid.classList.remove("board-grid");
    grid.classList.add("board-sections-wrap");

    const ui = BOARD_UI[currentLang] || BOARD_UI.nb;
    const vis = (S.get().visibility) || {};
    const showCommitteesFeature = vis.boardCommittees !== false;
    if (!showCommitteesFeature && boardFilter === "committees") boardFilter = "all";

    const allVisible = (S.get().board || []).filter(m => m && m.visible !== false);
    const regularList = sortBoardGroup(allVisible.filter(m => !isDeputyMember(m)));
    const deputyList = sortBoardGroup(allVisible.filter(m => isDeputyMember(m)));
    const committeesList = (U && Array.isArray(U.DEFAULT_BOARD_COMMITTEES)) ? U.DEFAULT_BOARD_COMMITTEES : [];

    const buildCard = (m, idx, isDep) => {
      const numDisp = (Number.isFinite(Number(m.sortOrder)) && Number(m.sortOrder) > 0) ? Number(m.sortOrder) : (idx + 1);
      const safePhone = m.phone && !String(m.phone).includes("000 00") ? String(m.phone).trim() : "";
      const comm = (showCommitteesFeature && !isDep && m.committeeKey && U && typeof U.getBoardCommitteeByKey === "function")
        ? U.getBoardCommitteeByKey(m.committeeKey)
        : null;
      let roleTxt = String(U.pickLang(m.roleBadge, currentLang) || "").trim();
      if (!comm) {
        roleTxt = roleTxt.replace(/\s*[•\-–—]\s*(?:Komit[eé]|Committee|اللجنة|Guddiga|Komite|Komîteya|کمیٹی|کمیته|کمېټه)\s*\d*.*$/i, "").trim();
      }
      return `
        <article class="board-card ${isDep ? "is-deputy" : "is-regular"}">
          <div class="board-card-top">
            <span class="board-role-badge ${isDep ? "is-deputy" : "is-regular"}">${U.escapeHtml(roleTxt)}</span>
            <span class="board-type-pill ${isDep ? "is-deputy" : "is-regular"}">${nksIcoImg(isDep ? "dsb-shield" : "member", "board-badge-ico")}<span>${U.escapeHtml(isDep ? ui.tagDeputy : ui.tagRegular)}</span> <b class="board-rank-num" dir="ltr">#${numDisp}</b></span>
          </div>
          <h4>${U.escapeHtml(U.pickLang(m.name, currentLang))}</h4>
          ${comm ? `<div class="board-comm-chip">${nksIcoImg(comm.iconKey || "bylaws", "board-chip-ico")}<strong>${U.escapeHtml(ui.commBadgePrefix)}</strong> <span>${comm.num}. ${U.escapeHtml(U.pickLang(comm.name, currentLang))}</span></div>` : ""}
          <div class="board-contact">
            <span>${U.escapeHtml(U.tMain("boardContactLbl"))}</span>
            <a href="mailto:${U.escapeHtml(m.email)}" dir="ltr" style="direction:ltr;unicode-bidi:isolate;">${U.escapeHtml(m.email)}</a>
            ${safePhone ? ` • <a href="tel:${U.escapeHtml(safePhone.replace(/\s+/g, ""))}" dir="ltr" style="direction:ltr;unicode-bidi:isolate;">${U.escapeHtml(safePhone)}</a>` : ""}
          </div>
          <p class="board-bio">
            <strong>${U.escapeHtml(U.tMain("boardBioLbl"))}</strong> ${U.escapeHtml(U.pickLang(m.bio, currentLang))}
          </p>
        </article>`;
    };

    const showRegular = boardFilter === "all" || boardFilter === "regular";
    const showDeputy = boardFilter === "all" || boardFilter === "deputy";
    const showCommittees = showCommitteesFeature && committeesList.length > 0 && (boardFilter === "all" || boardFilter === "committees");
    const totalCount = regularList.length + deputyList.length;
    const summaryText = ui.summaryBadge
      .replace("{r}", String(regularList.length))
      .replace("{d}", String(deputyList.length))
      .replace("{t}", String(totalCount));

    const filterBarHtml = `
      <div class="board-filter-bar">
        <div class="filter-pills" style="margin:0;">
          <button type="button" class="filter-pill filter-pill-ico ${boardFilter === "all" ? "active" : ""}" data-board-filter="all">${nksIcoImg("about", "board-pill-ico")}<span>${U.escapeHtml(ui.filterAll)} (${totalCount})</span></button>
          <button type="button" class="filter-pill filter-pill-ico ${boardFilter === "regular" ? "active" : ""}" data-board-filter="regular">${nksIcoImg("member", "board-pill-ico")}<span>${U.escapeHtml(ui.filterRegular)} (${regularList.length})</span></button>
          <button type="button" class="filter-pill filter-pill-ico ${boardFilter === "deputy" ? "active" : ""}" data-board-filter="deputy">${nksIcoImg("dsb-shield", "board-pill-ico")}<span>${U.escapeHtml(ui.filterDeputy)} (${deputyList.length})</span></button>
          ${showCommitteesFeature ? `<button type="button" class="filter-pill filter-pill-ico ${boardFilter === "committees" ? "active" : ""}" data-board-filter="committees">${nksIcoImg("bylaws", "board-pill-ico")}<span>${U.escapeHtml(ui.filterCommittees)} (${committeesList.length})</span></button>` : ""}
        </div>
        <span class="board-summary-pill">${U.escapeHtml(summaryText)}</span>
      </div>`;

    const regularSectionHtml = showRegular ? `
      <section class="board-section-block is-regular">
        <div class="board-section-head is-regular">
          <div class="board-section-head-text">
            <h4 class="nks-heading-ico">${nksIcoImg("member", "board-sec-ico")}<span>${U.escapeHtml(ui.secRegularTitle)}</span></h4>
            <p>${U.escapeHtml(ui.secRegularSub)}</p>
          </div>
          <span class="board-sec-count is-regular" dir="ltr">${regularList.length}</span>
        </div>
        ${regularList.length
          ? `<div class="board-grid is-regular-grid">${regularList.map((m, i) => buildCard(m, i, false)).join("")}</div>`
          : `<div class="alert-box alert-info">${U.escapeHtml(ui.emptyRegular)}</div>`}
      </section>` : "";

    const divider1Html = (showRegular && showDeputy) ? `<hr class="board-section-divider" />` : "";

    const deputySectionHtml = showDeputy ? `
      <section class="board-section-block is-deputy">
        <div class="board-section-head is-deputy">
          <div class="board-section-head-text">
            <h4 class="nks-heading-ico">${nksIcoImg("dsb-shield", "board-sec-ico")}<span>${U.escapeHtml(ui.secDeputyTitle)}</span></h4>
            <p>${U.escapeHtml(ui.secDeputySub)}</p>
          </div>
          <span class="board-sec-count is-deputy" dir="ltr">${deputyList.length}</span>
        </div>
        ${deputyList.length
          ? `<div class="board-grid is-deputy-grid">${deputyList.map((m, i) => buildCard(m, i, true)).join("")}</div>`
          : `<div class="alert-box alert-info">${U.escapeHtml(ui.emptyDeputy)}</div>`}
      </section>` : "";

    const divider2Html = ((showRegular || showDeputy) && showCommittees) ? `<hr class="board-section-divider" />` : "";

    const committeesSectionHtml = showCommittees ? `
      <section class="board-section-block is-committees">
        <div class="board-section-head is-committees">
          <div class="board-section-head-text">
            <h4 class="nks-heading-ico">${nksIcoImg("bylaws", "board-sec-ico")}<span>${U.escapeHtml(ui.secCommTitle)}</span></h4>
            <p>${U.escapeHtml(ui.secCommSub)}</p>
          </div>
          <span class="board-sec-count is-committees" dir="ltr">${committeesList.length}</span>
        </div>
        <div class="board-committees-grid">
          ${committeesList.map(c => {
            const lead = regularList.find(m => m && m.committeeKey === c.key) || allVisible.find(m => m && m.committeeKey === c.key);
            return `
              <article class="board-comm-card">
                <div class="board-comm-card-head">
                  <span class="board-comm-num" dir="ltr">${c.num}</span>
                  ${nksIcoImg(c.iconKey || "bylaws", "board-comm-ico")}
                  <h5>${U.escapeHtml(U.pickLang(c.name, currentLang))}</h5>
                </div>
                <p class="board-comm-tasks">${U.escapeHtml(U.pickLang(c.tasks, currentLang))}</p>
                <div class="board-comm-lead">
                  <span class="board-comm-lead-lbl">${U.escapeHtml(ui.commLeadLbl)}</span>
                  ${lead
                    ? `<strong>${U.escapeHtml(U.pickLang(lead.name, currentLang))}</strong>${lead.email ? ` • <a href="mailto:${U.escapeHtml(lead.email)}" dir="ltr" style="direction:ltr;unicode-bidi:isolate;">${U.escapeHtml(lead.email)}</a>` : ""}`
                    : `<span style="color:#64748b;">${U.escapeHtml(ui.commLeadUnassigned)}</span>`}
                </div>
              </article>`;
          }).join("")}
        </div>
      </section>` : "";

    grid.innerHTML = filterBarHtml + regularSectionHtml + divider1Html + deputySectionHtml + divider2Html + committeesSectionHtml;

    grid.querySelectorAll("[data-board-filter]").forEach(btn => btn.addEventListener("click", () => {
      boardFilter = btn.dataset.boardFilter || "all";
      renderBoardModal();
    }));

    const callout = document.getElementById("board-archive-callout");
    if (callout) {
      if (vis.annualArchive === false) {
        callout.innerHTML = "";
      } else {
        const aui = ANNUAL_ARCHIVE_UI[currentLang] || ANNUAL_ARCHIVE_UI.nb;
        callout.innerHTML = `
          <div class="mq-callout-strip" style="margin-top:16px;">
            <div style="flex:1 1 250px;">
              <strong class="nks-heading-ico" style="color:#0b2239;font-size:0.93rem;">${nksIcoImg("bylaws", "board-badge-ico")}<span>${U.escapeHtml(aui.boardCalloutTitle)}</span></strong>
              <span style="font-size:0.83rem;color:#5b503b;">${U.escapeHtml(aui.boardCalloutDesc)}</span>
            </div>
            <button type="button" class="btn btn-gold btn-sm filter-pill-ico" data-open-about-archive="1">${nksIcoImg("bylaws", "btn-ico-inline")}<span>${U.escapeHtml(aui.openArchiveBtn)}</span></button>
          </div>`;
      }
    }
  }

  let aboutActiveTab = "about"; // "about" | "archive"
  let archiveYearFilter = "all";
  let archiveCatFilter = "all";

  const ANNUAL_ARCHIVE_UI = {
    nb: {
      footerLbl: "Årsrapporter & arkiv",
      tabAbout: "🏛️ Om senteret & oppdrag",
      tabArchive: "📂 Åpenhetsarkiv & rapporter",
      bannerTitle: "Årlig arkiv for økonomisk åpenhet & generalforsamling",
      bannerDesc: "Offentlige årsrapporter, godkjente regnskaper og protokoller fra generalforsamlingen ved Nor Kultursenter Harstad (Org.nr. 995 361 485) – tilgjengelig for medlemmer, Harstad kommune og tilskuddsordninger.",
      allYears: "Alle år",
      allCats: "Alle dokumenter",
      cats: {
        annual_report: "📊 Årsrapport",
        general_assembly: "🏛️ Generalforsamling",
        financial: "💼 Årsregnskap & revisjon",
        grant_doc: "📄 Tilskudd & styring"
      },
      viewPdf: "👁️ Åpne PDF",
      dlPdf: "⬇️ Last ned PDF",
      pendingPdf: "⏳ Dokument klargjøres for opplasting",
      empty: "Ingen dokumenter funnet for valgt år/kategori.",
      printBtn: "🖨️ Skriv ut arkivoversikt",
      printHead: "Årlig arkiv for åpenhet og generalforsamling",
      colYear: "År",
      colCat: "Kategori",
      colTitle: "Dokument",
      colDate: "Dato",
      colStatus: "Status",
      statusAvail: "Tilgjengelig (PDF)",
      statusSoon: "Under klargjøring",
      boardCalloutTitle: "Økonomisk åpenhet & generalforsamling",
      boardCalloutDesc: "Se årsrapporter, godkjente regnskaper og protokoller fra generalforsamlingen i senterets åpenhetsarkiv.",
      openArchiveBtn: "Åpne årsarkiv"
    },
    en: {
      footerLbl: "Annual Reports & Archive",
      tabAbout: "🏛️ About & Mission",
      tabArchive: "📂 Transparency & Annual Archive",
      bannerTitle: "Annual Financial Transparency & General Assembly Archive",
      bannerDesc: "Official annual reports, audited financial statements, and General Assembly minutes for Nor Kultursenter Harstad (Org. no. 995 361 485) — open to members, Harstad municipality, and grant authorities.",
      allYears: "All Years",
      allCats: "All Documents",
      cats: {
        annual_report: "📊 Annual Report",
        general_assembly: "🏛️ General Assembly",
        financial: "💼 Financial Statement",
        grant_doc: "📄 Grants & Governance"
      },
      viewPdf: "👁️ View PDF",
      dlPdf: "⬇️ Download PDF",
      pendingPdf: "⏳ PDF being prepared for upload",
      empty: "No documents match the selected year/category.",
      printBtn: "🖨️ Print Archive Index",
      printHead: "Annual Transparency & General Assembly Archive",
      colYear: "Year",
      colCat: "Category",
      colTitle: "Document",
      colDate: "Date",
      colStatus: "Status",
      statusAvail: "Available (PDF)",
      statusSoon: "In preparation",
      boardCalloutTitle: "Financial Transparency & General Assembly",
      boardCalloutDesc: "Browse annual reports, audited accounts, and signed General Assembly minutes in our public archive.",
      openArchiveBtn: "Open Annual Archive"
    },
    ar: {
      footerLbl: "التقارير السنوية والأرشيف",
      tabAbout: "🏛️ عن المركز ورسالتنا",
      tabArchive: "📂 الأرشيف السنوي والشفافية",
      bannerTitle: "الأرشيف السنوي للشفافية المالية والجمعية العمومية",
      bannerDesc: "يضم هذا الأرشيف التقارير السنوية (Årsrapport)، ومحاضر الجمعية العمومية (Generalforsamling)، والتقارير المالية المدقَّقة لمركز نور الثقافي بهارستاد (Org.nr. 995 361 485)؛ تعزيزاً للشفافية أمام الأعضاء وبلدية هارستاد وجهات الدعم والمنح.",
      allYears: "جميع السنوات",
      allCats: "جميع المستندات",
      cats: {
        annual_report: "📊 التقرير السنوي (Årsrapport)",
        general_assembly: "🏛️ محضر الجمعية العمومية",
        financial: "💼 التقرير المالي والمراجعة",
        grant_doc: "📄 مستندات المنح والحوكمة"
      },
      viewPdf: "👁️ عرض PDF",
      dlPdf: "⬇️ تنزيل PDF",
      pendingPdf: "⏳ جاري تجهيز ملف PDF للرفع",
      empty: "لا توجد مستندات مطابقة للسنة أو التصنيف المختار حالياً.",
      printBtn: "🖨️ طباعة فهرس الأرشيف",
      printHead: "فهرس الأرشيف السنوي للشفافية المالية والجمعية العمومية",
      colYear: "السنة",
      colCat: "التصنيف",
      colTitle: "عنوان المستند",
      colDate: "التاريخ",
      colStatus: "الحالة",
      statusAvail: "متاح (PDF)",
      statusSoon: "قيد التجهيز",
      boardCalloutTitle: "الشفافية المالية والجمعية العمومية",
      boardCalloutDesc: "اطّلع على التقارير السنوية والحسابات الختامية ومحاضر الجمعية العمومية في أرشيف الشفافية المفتوح.",
      openArchiveBtn: "فتح الأرشيف السنوي"
    },
    ur: {
      footerLbl: "سالانہ رپورٹس اور آرکائیو",
      tabAbout: "🏛️ مرکز کا تعارف",
      tabArchive: "📂 سالانہ شفافیت آرکائیو",
      bannerTitle: "مالی شفافیت اور جنرل اسمبلی کا سالانہ آرکائیو",
      bannerDesc: "نور کلچرل سینٹر ہارسٹاڈ (Org.nr. 995 361 485) کی سرکاری سالانہ رپورٹس، مالیاتی گوشوارے اور جنرل اسمبلی کی کارروائیاں۔",
      allYears: "تمام سال",
      allCats: "تمام دستاویزات",
      cats: {
        annual_report: "📊 سالانہ رپورٹ",
        general_assembly: "🏛️ جنرل اسمبلی",
        financial: "💼 مالیاتی رپورٹ",
        grant_doc: "📄 گرانٹس اور گورننس"
      },
      viewPdf: "👁️ PDF دیکھیں",
      dlPdf: "⬇️ PDF ڈاؤن لوڈ",
      pendingPdf: "⏳ PDF اپ لوڈ کے لیے تیار کی جا رہی ہے",
      empty: "منتخب سال یا زمرے کے لیے کوئی دستاویز موجود نہیں۔",
      printBtn: "🖨️ آرکائیو فہرست پرنٹ کریں",
      printHead: "سالانہ شفافیت اور جنرل اسمبلی آرکائیو",
      colYear: "سال",
      colCat: "زمرہ",
      colTitle: "دستاویز",
      colDate: "تاریخ",
      colStatus: "حیثیت",
      statusAvail: "دستیاب (PDF)",
      statusSoon: "تیاری کے مراحل میں",
      boardCalloutTitle: "مالی شفافیت اور جنرل اسمبلی",
      boardCalloutDesc: "مرکز کے سالانہ آرکائیو میں سالانہ رپورٹس اور جنرل اسمبلی کی کارروائیاں دیکھیں۔",
      openArchiveBtn: "سالانہ آرکائیو کھولیں"
    },
    fa: {
      footerLbl: "گزارش‌های سالانه و آرشیف",
      tabAbout: "🏛️ درباره مرکز و رسالت",
      tabArchive: "📂 آرشیف سالانه و شفافیت",
      bannerTitle: "آرشیف سالانه شفافیت مالی و مجمع عمومی",
      bannerDesc: "گزارش‌های سالانه (Årsrapport)، صورت‌جلسات مجمع عمومی و گزارش‌های مالی مرکز فرهنگی نور هارستاد (Org.nr. 995 361 485) برای اعضا، شاروالی هارستاد و نهادهای حمایتی.",
      allYears: "همه سال‌ها",
      allCats: "همه اسناد",
      cats: {
        annual_report: "📊 گزارش سالانه",
        general_assembly: "🏛️ مجمع عمومی",
        financial: "💼 گزارش مالی و تفتیش",
        grant_doc: "📄 کمک‌هزینه و حاکمیت"
      },
      viewPdf: "👁️ مشاهده PDF",
      dlPdf: "⬇️ دانلود PDF",
      pendingPdf: "⏳ فایل PDF در حال آماده‌سازی است",
      empty: "سندی برای سال یا دسته انتخاب‌شده یافت نشد.",
      printBtn: "🖨️ چاپ فهرست آرشیف",
      printHead: "آرشیف سالانه شفافیت مالی و مجمع عمومی",
      colYear: "سال",
      colCat: "دسته",
      colTitle: "سند",
      colDate: "تاریخ",
      colStatus: "وضعیت",
      statusAvail: "موجود (PDF)",
      statusSoon: "در حال آماده‌سازی",
      boardCalloutTitle: "شفافیت مالی و مجمع عمومی",
      boardCalloutDesc: "گزارش‌های سالانه و صورت‌جلسات مجمع عمومی را در آرشیف شفافیت مشاهده کنید.",
      openArchiveBtn: "باز کردن آرشیف سالانه"
    },
    ps: {
      footerLbl: "کلني راپورونه او آرشیف",
      tabAbout: "🏛️ د مرکز په اړه",
      tabArchive: "📂 کلنی آرشیف او روڼتیا",
      bannerTitle: "د مالي روڼتیا او عمومي غونډې کلنی آرشیف",
      bannerDesc: "د هارسټاد نور کلتوري مرکز (Org.nr. 995 361 485) کلني راپورونه، مالي سندونه او د عمومي غونډو راپورونه.",
      allYears: "ټول کلونه",
      allCats: "ټول اسناد",
      cats: {
        annual_report: "📊 کلنی راپور",
        general_assembly: "🏛️ عمومي غونډه",
        financial: "💼 مالي راپور",
        grant_doc: "📄 مرستې او مدیریت"
      },
      viewPdf: "👁️ PDF کتل",
      dlPdf: "⬇️ PDF ډاونلوډ",
      pendingPdf: "⏳ PDF فایل د پورته کولو لپاره چمتو کېږي",
      empty: "د ټاکل شوي کال یا کټګورۍ لپاره کوم سند ونه موندل شو.",
      printBtn: "🖨️ د آرشیف فهرست چاپ",
      printHead: "د مالي روڼتیا او عمومي غونډې کلنی آرشیف",
      colYear: "کال",
      colCat: "کټګوري",
      colTitle: "سند",
      colDate: "نېټه",
      colStatus: "حالت",
      statusAvail: "شتون لري (PDF)",
      statusSoon: "چمتو کېږي",
      boardCalloutTitle: "مالي روڼتیا او عمومي غونډه",
      boardCalloutDesc: "کلني راپورونه او د عمومي غونډې سندونه په آرشیف کې وګورئ.",
      openArchiveBtn: "کلنی آرشیف پرانیزئ"
    },
    so: {
      footerLbl: "Warbixinnada Sannadlaha",
      tabAbout: "🏛️ Ku saabsan Xarunta",
      tabArchive: "📂 Kaydka Daahfurnaanta",
      bannerTitle: "Kaydka Sannadlaha ee Daahfurnaanta & Golaha Guud",
      bannerDesc: "Warbixinnada sannadlaha ah, xisaab-xirka la hubiyay iyo qoraallada Golaha Guud ee Nor Kultursenter Harstad (Org.nr. 995 361 485).",
      allYears: "Dhammaan",
      allCats: "Dhammaan dukumeentiyada",
      cats: {
        annual_report: "📊 Warbixinta Sannadka",
        general_assembly: "🏛️ Golaha Guud",
        financial: "💼 Xisaab-xirka Maaliyadda",
        grant_doc: "📄 Deeqaha & Maamulka"
      },
      viewPdf: "👁️ Fur PDF",
      dlPdf: "⬇️ Soo degso PDF",
      pendingPdf: "⏳ PDF waa la diyaarinayaa",
      empty: "Dukumeenti lagama helin sannadka ama qaybta la doortay.",
      printBtn: "🖨️ Daabac Liiska Kaydka",
      printHead: "Kaydka Sannadlaha ee Daahfurnaanta",
      colYear: "Sannad",
      colCat: "Qayb",
      colTitle: "Dukumeenti",
      colDate: "Taariikh",
      colStatus: "Xaalad",
      statusAvail: "Diyaar (PDF)",
      statusSoon: "La diyaarinayo",
      boardCalloutTitle: "Daahfurnaanta Maaliyadeed & Golaha Guud",
      boardCalloutDesc: "Ka eeg warbixinnada sannadlaha ah iyo qoraallada Golaha Guud kaydka xarunta.",
      openArchiveBtn: "Fur Kaydka Sannadka"
    },
    tr: {
      footerLbl: "Yıllık Raporlar & Arşiv",
      tabAbout: "🏛️ Merkez Hakkında",
      tabArchive: "📂 Yıllık Şeffaflık Arşivi",
      bannerTitle: "Yıllık Mali Şeffaflık ve Genel Kurul Arşivi",
      bannerDesc: "Nor Kultursenter Harstad (Org.nr. 995 361 485) resmî yıllık faaliyet raporları, denetlenmiş mali tablolar ve Genel Kurul tutanakları.",
      allYears: "Tüm Yıllar",
      allCats: "Tüm Belgeler",
      cats: {
        annual_report: "📊 Yıllık Faaliyet Raporu",
        general_assembly: "🏛️ Genel Kurul Tutanağı",
        financial: "💼 Mali Tablo & Denetim",
        grant_doc: "📄 Hibe & Yönetim"
      },
      viewPdf: "👁️ PDF Görüntüle",
      dlPdf: "⬇️ PDF İndir",
      pendingPdf: "⏳ PDF yükleme için hazırlanıyor",
      empty: "Seçilen yıl veya kategori için belge bulunamadı.",
      printBtn: "🖨️ Arşiv Listesini Yazdır",
      printHead: "Yıllık Mali Şeffaflık ve Genel Kurul Arşivi",
      colYear: "Yıl",
      colCat: "Kategori",
      colTitle: "Belge",
      colDate: "Tarih",
      colStatus: "Durum",
      statusAvail: "Mevcut (PDF)",
      statusSoon: "Hazırlanıyor",
      boardCalloutTitle: "Mali Şeffaflık ve Genel Kurul",
      boardCalloutDesc: "Yıllık raporları, mali tabloları ve Genel Kurul tutanaklarını şeffaflık arşivinde inceleyin.",
      openArchiveBtn: "Yıllık Arşivi Aç"
    },
    ku: {
      footerLbl: "Raporên Salane & Arşîv",
      tabAbout: "🏛️ Derbarê Navendê",
      tabArchive: "📂 Arşîva Salane û Zelalî",
      bannerTitle: "Arşîva Salane ya Zelaliya Darayî û Civata Giştî",
      bannerDesc: "Raporên salane, hesabên darayî û protokolên Civata Giştî yên Nor Kultursenter Harstad (Org.nr. 995 361 485).",
      allYears: "Hemû Sal",
      allCats: "Hemû Belge",
      cats: {
        annual_report: "📊 Rapora Salane",
        general_assembly: "🏛️ Civata Giştî",
        financial: "💼 Rapora Darayî",
        grant_doc: "📄 Piştgirî & Rêveberî"
      },
      viewPdf: "👁️ PDF Veke",
      dlPdf: "⬇️ PDF Daxe",
      pendingPdf: "⏳ PDF tê amadekirin",
      empty: "Ji bo sala an beşa hilbijartî tu belge nehat dîtin.",
      printBtn: "🖨️ Lîsteya Arşîvê Çap bike",
      printHead: "Arşîva Salane ya Zelaliya Darayî",
      colYear: "Sal",
      colCat: "Beş",
      colTitle: "Belge",
      colDate: "Dîrok",
      colStatus: "Rewş",
      statusAvail: "Berdest (PDF)",
      statusSoon: "Tê amadekirin",
      boardCalloutTitle: "Zelaliya Darayî û Civata Giştî",
      boardCalloutDesc: "Raporên salane û protokolên Civata Giştî di arşîva zelaliyê de bibîne.",
      openArchiveBtn: "Arşîva Salane Veke"
    }
  };

  const _aboutRuntimeTransCache = {};

  function resolveAboutPageHtml() {
    const sp = (S.get().staticPages && S.get().staticPages.about) || {};
    const raw = (typeof sp === "object" && sp[currentLang]) ? String(sp[currentLang]).trim() : "";
    const nbVal = (typeof sp === "object" && sp.nb) ? String(sp.nb).trim() : "";
    const isRtlLang = isRtlLangCode(currentLang);
    const looksNb = U.looksLikeNorwegianAbout && U.looksLikeNorwegianAbout(raw || nbVal);
    const badLang = (currentLang !== "nb") && (
      !raw ||
      raw === nbVal ||
      (U.looksLikeNorwegianAbout && U.looksLikeNorwegianAbout(raw)) ||
      (isRtlLang && !/[\u0600-\u06FF]/.test(raw))
    );

    if (raw && !badLang) return raw;

    // 1. Built-in verified 7-language translation for the Center mission text
    if (looksNb && U.ABOUT_CENTER_I18N && U.ABOUT_CENTER_I18N[currentLang]) {
      if (typeof sp === "object") sp[currentLang] = U.ABOUT_CENTER_I18N[currentLang];
      return U.ABOUT_CENTER_I18N[currentLang];
    }

    // 2. For any custom admin-edited About text missing a translation, translate live once
    const sourceHtml = nbVal || raw || U.pickLang(sp, "nb");
    if (sourceHtml && currentLang !== "nb") {
      const cacheKey = `${currentLang}::${sourceHtml.slice(0, 120)}`;
      if (_aboutRuntimeTransCache[cacheKey] && _aboutRuntimeTransCache[cacheKey] !== "pending") {
        return _aboutRuntimeTransCache[cacheKey];
      }
      if (!_aboutRuntimeTransCache[cacheKey] && U.autoTranslateToAllLangs) {
        _aboutRuntimeTransCache[cacheKey] = "pending";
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
            _aboutRuntimeTransCache[cacheKey] = htmlOut;
            if (typeof sp === "object") {
              sp[currentLang] = htmlOut;
              try { S.save(true); } catch {}
            }
            const m = document.getElementById("modal-about");
            if (m && m.classList.contains("open")) renderAboutModal();
          }
        }).catch(() => {});
      }
    }

    return (U.ABOUT_CENTER_I18N && U.ABOUT_CENTER_I18N[currentLang]) || U.pickLang(sp, currentLang);
  }

  function getVisibleAnnualArchiveDocs() {
    const raw = (S.get().settings && Array.isArray(S.get().settings.annualArchive)) ? S.get().settings.annualArchive : [];
    return raw
      .filter(d => d && d.visible !== false)
      .slice()
      .sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0) || String(b.date || "").localeCompare(String(a.date || "")));
  }

  function printAnnualArchiveSummary(forcePdf) {
    const pr = document.getElementById("print-root");
    if (!pr) return;
    const ui = ANNUAL_ARCHIVE_UI[currentLang] || ANNUAL_ARCHIVE_UI.nb;
    const docs = getVisibleAnnualArchiveDocs();
    const isRtl = isRtlLangCode(currentLang);
    const rows = docs.map(d => {
      const catLbl = (ui.cats && ui.cats[d.category]) || d.category || "";
      const hasPdf = Boolean(d.pdfUrl && String(d.pdfUrl).trim());
      return `
        <tr>
          <td style="text-align:center;font-weight:700;">${U.escapeHtml(d.year || "")}</td>
          <td>${U.escapeHtml(catLbl)}</td>
          <td><strong>${U.escapeHtml(U.pickLang(d.title, currentLang))}</strong><div style="font-size:8.3pt;color:#444;margin-top:2px;">${U.escapeHtml(U.pickLang(d.summary, currentLang))}</div></td>
          <td dir="ltr" style="text-align:center;white-space:nowrap;">${U.escapeHtml(d.date || "")}</td>
          <td style="text-align:center;">${U.escapeHtml(hasPdf ? ui.statusAvail : ui.statusSoon)}</td>
        </tr>`;
    }).join("");
    const aaDirect = `${getSiteOriginUrl()}?open=about`;
    const aaPrintHtml = buildPrintLayoutHtml({
      title: ui.printHead,
      bodyHtml: `
        <table class="aa-print-table">
          <thead>
            <tr>
              <th>${U.escapeHtml(ui.colYear)}</th>
              <th>${U.escapeHtml(ui.colCat)}</th>
              <th>${U.escapeHtml(ui.colTitle)}</th>
              <th>${U.escapeHtml(ui.colDate)}</th>
              <th>${U.escapeHtml(ui.colStatus)}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>`,
      directUrl: aaDirect,
      isRtl
    });
    printOrMobilePdf(aaPrintHtml, "NKS-Harstad-Annual-Archive.pdf", ui.printHead, { directUrl: aaDirect, forcePdf: !!forcePdf });
  }

  function renderAboutModal() {
    const body = document.getElementById("about-modal-body");
    if (!body) return;
    const isRtlLang = isRtlLangCode(currentLang);
    const vis = (S.get().visibility) || {};
    const showArchive = vis.annualArchive !== false;
    if (!showArchive) aboutActiveTab = "about";

    const ui = ANNUAL_ARCHIVE_UI[currentLang] || ANNUAL_ARCHIVE_UI.nb;
    const allDocs = getVisibleAnnualArchiveDocs();

    const tabsHtml = showArchive ? `
      <div class="mq-tabs-bar" role="tablist">
        <button type="button" class="mq-tab-btn ${aboutActiveTab === "about" ? "active" : ""}" data-about-tab="about" role="tab">${U.escapeHtml(ui.tabAbout)}</button>
        <button type="button" class="mq-tab-btn ${aboutActiveTab === "archive" ? "active" : ""}" data-about-tab="archive" role="tab">${U.escapeHtml(ui.tabArchive)} (${allDocs.length})</button>
      </div>` : "";

    let panelHtml = "";
    if (aboutActiveTab === "archive" && showArchive) {
      const years = [...new Set(allDocs.map(d => String(d.year || "")).filter(Boolean))].sort((a, b) => Number(b) - Number(a));
      if (archiveYearFilter !== "all" && !years.includes(archiveYearFilter)) archiveYearFilter = "all";

      const filtered = allDocs.filter(d => {
        if (archiveYearFilter !== "all" && String(d.year || "") !== archiveYearFilter) return false;
        if (archiveCatFilter !== "all" && d.category !== archiveCatFilter) return false;
        return true;
      });

      const origin = getSiteOriginUrl();
      const catKeys = ["annual_report", "general_assembly", "financial", "grant_doc"];
      const cardsHtml = filtered.length ? filtered.map(d => {
        const titleTxt = U.pickLang(d.title, currentLang);
        const sumTxt = U.pickLang(d.summary, currentLang);
        const catLbl = (ui.cats && ui.cats[d.category]) || d.category || "";
        const rawUrl = String(d.pdfUrl || "").trim();
        const isDataPdf = /^data:application\/pdf;base64,/i.test(rawUrl);
        const cleanHref = rawUrl ? safeHref(rawUrl, true) : "";
        const dlFile = d.pdfName || `NKS-${d.year || "doc"}-${d.category || "archive"}.pdf`;
        const waShareUrl = (!isDataPdf && rawUrl)
          ? (/^https?:\/\//i.test(rawUrl) ? rawUrl : `${origin}${rawUrl.replace(/^\/+/, "")}`)
          : `${origin}?open=archive`;
        const waMsg = [
          `📂 *${titleTxt}* (${d.year || ""})`,
          catLbl,
          sumTxt,
          `🔗 ${waShareUrl}`,
          `🏛️ ${U.tMain("brandName")} – Harstad`
        ].filter(Boolean).join("\n");

        return `
          <article class="aa-card">
            <div class="aa-card-top">
              <span class="aa-year-pill">${U.escapeHtml(d.year || "—")}</span>
              <span class="aa-cat-badge cat-${U.escapeHtml(d.category || "annual_report")}">${U.escapeHtml(catLbl)}</span>
              ${d.date ? `<span class="aa-date date-with-ico"><img src="images/icon-calendar.png?v=11.54" class="date-ico-inline" width="15" height="15" alt="" /><span>${U.escapeHtml(d.date)}</span></span>` : ""}
            </div>
            <h4 class="aa-title">${U.escapeHtml(titleTxt)}</h4>
            ${sumTxt ? `<p class="aa-summary">${U.escapeHtml(sumTxt)}</p>` : ""}
            <div class="aa-actions">
              ${cleanHref && cleanHref !== "#" ? `
                <a href="${cleanHref}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.viewPdf)}</a>
                <a href="${cleanHref}" download="${U.escapeHtml(dlFile)}" class="btn btn-primary btn-sm">${U.escapeHtml(ui.dlPdf)}</a>
                ${vis.whatsappShare !== false ? `<button type="button" class="btn-wa-share" data-wa-text="${U.escapeHtml(waMsg)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>` : ""}
              ` : `<span class="aa-pending-badge">${U.escapeHtml(ui.pendingPdf)}</span>`}
            </div>
          </article>`;
      }).join("") : `<div class="alert-box alert-warn">${U.escapeHtml(ui.empty)}</div>`;

      panelHtml = `
        <div class="aa-banner">
          <div style="flex:1 1 280px;">
            <h4>📂 ${U.escapeHtml(ui.bannerTitle)}</h4>
            <p>${U.escapeHtml(ui.bannerDesc)}</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><button type="button" class="btn btn-sm btn-pdf-save" id="btn-pdf-annual-archive" title="${U.escapeHtml((DOC_PDF_BTN_9[currentLang] || DOC_PDF_BTN_9.nb).title)}">⬇️ PDF</button><button type="button" class="btn btn-gold btn-sm" id="btn-print-annual-archive">${U.escapeHtml(ui.printBtn)}</button></div>
        </div>

        <div class="aa-filters-wrap">
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${archiveYearFilter === "all" ? "active" : ""}" data-aa-year="all">${U.escapeHtml(ui.allYears)} (${allDocs.length})</button>
            ${years.map(y => `<button type="button" class="filter-pill ${archiveYearFilter === y ? "active" : ""}" data-aa-year="${U.escapeHtml(y)}">${U.escapeHtml(y)}</button>`).join("")}
          </div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${archiveCatFilter === "all" ? "active" : ""}" data-aa-cat="all">${U.escapeHtml(ui.allCats)}</button>
            ${catKeys.map(ck => `<button type="button" class="filter-pill ${archiveCatFilter === ck ? "active" : ""}" data-aa-cat="${ck}">${U.escapeHtml((ui.cats && ui.cats[ck]) || ck)}</button>`).join("")}
          </div>
        </div>

        <div class="aa-grid">${cardsHtml}</div>
      `;
    } else {
      const contentHtml = resolveAboutPageHtml();
      panelHtml = `
        <div style="text-align:center;margin-bottom:14px;">
          <img src="images/logo-main.png?v=11.54" alt="Logo" width="88" height="88" loading="lazy" decoding="async" style="width:88px;height:88px;border-radius:14px;margin:0 auto 10px;border:2px solid var(--gold);" />
        </div>
        <div dir="${isRtlLang ? "rtl" : "ltr"}" style="font-size:0.95rem;line-height:1.8;text-align:${isRtlLang ? "right" : "left"};">${safeHtml(contentHtml)}</div>
        ${showArchive ? `
          <div class="mq-callout-strip" style="margin-top:18px;">
            <div style="flex:1 1 250px;">
              <strong class="nks-heading-ico" style="color:#0b2239;font-size:0.93rem;">${nksIcoImg("bylaws", "board-badge-ico")}<span>${U.escapeHtml(ui.boardCalloutTitle)}</span></strong>
              <span style="font-size:0.83rem;color:#5b503b;">${U.escapeHtml(ui.boardCalloutDesc)}</span>
            </div>
            <button type="button" class="btn btn-gold btn-sm" data-about-tab="archive">📂 ${U.escapeHtml(ui.openArchiveBtn)} (${allDocs.length})</button>
          </div>` : ""}
      `;
    }

    body.innerHTML = `${tabsHtml}${panelHtml}`;
  }


  const BYLAWS_PDF_LABELS = {
    nb: "📄 Last ned PDF",
    en: "📄 Download PDF",
    ar: "📄 تنزيل النظام الأساسي (PDF)",
    ur: "📄 PDF ڈاؤن لوڈ کریں",
    fa: "📄 دانلود اساسنامه (PDF)",
    ps: "📄 اساسنامه ډاونلوډ کړئ (PDF)",
    so: "📄 Soo degso PDF",
    tr: "📄 PDF İndir",
    ku: "📄 PDF Daxe"
  };

  const BYLAWS_ADOPTION_DATE = "06.12.2026";

  const BYLAWS_ADOPTION_NOTICE = {
    nb: "Vedtatt av generalforsamlingen den 06.12.2026",
    en: "Adopted by the General Assembly on 06.12.2026",
    ar: "تم اعتماد النظام الأساسي في الجمعية العمومية بتاريخ 06.12.2026",
    ur: "جنرل اسمبلی کی جانب سے 06.12.2026 کو منظور شدہ",
    fa: "مصوب مجمع عمومی به تاریخ 06.12.2026",
    ps: "د عمومي غونډې لخوا په 06.12.2026 نېټه تصویب شوې",
    so: "Waxaa ansixiyay Golaha Guud taariikhdu markay ahayd 06.12.2026",
    tr: "06.12.2026 tarihinde Genel Kurul tarafından kabul edilmiştir",
    ku: "Di 06.12.2026 de ji aliyê Civata Giştî ve hatiye pejirandin"
  };

  const BYLAWS_ADOPTION_FOOTER = {
    nb: "Nor Kultursenter Harstad — Vedtatt av generalforsamlingen den 06.12.2026",
    en: "Nor Kultursenter Harstad — Officially adopted by the General Assembly on 06.12.2026",
    ar: "مركز نور الثقافي هارستاد — تم اعتماد هذا النظام الأساسي في اجتماع الجمعية العمومية بتاريخ 06.12.2026",
    ur: "نور کلچرل سینٹر ہارسٹاڈ — جنرل اسمبلی کے اجلاس میں مورخہ 06.12.2026 کو باضابطہ منظور شدہ",
    fa: "مرکز فرهنگی نور هارستاد — مصوب رسمی مجمع عمومی به تاریخ 06.12.2026",
    ps: "د هارسټاد نور کلتوري مرکز — د 06.12.2026 عمومي غونډې لخوا په رسمي توګه تصویب شوې",
    so: "Nor Kultursenter Harstad — Waxaa si rasmi ah u ansixiyay Golaha Guud 06.12.2026",
    tr: "Nor Kultursenter Harstad — 06.12.2026 tarihli Genel Kurul toplantısında resmen kabul edilmiştir",
    ku: "Nor Kultursenter Harstad — Di civîna Civata Giştî ya 06.12.2026 de bi fermî hatiye pejirandin"
  };

  const BYLAWS_ADOPTION_KEYWORDS_RE = /(vedtatt|generalforsamling|ikraft|oppdatert|revidert|gjeldende|adopted|general assembly|effective|approved|الجمعية\s*العمومية|اعتماد|المعتمد|صودق|أُقر|أقر|منظور|ansixiyay|golaha\s*guud|genel\s*kurul|kabul|civata\s*giştî|pejirandin)/i;

  function replaceBylawsOldDates(str, lang, forceAny202xDate) {
    if (typeof str !== "string" || !str) return str;
    let out = str
      // Replace placeholder adoption dates (XX.XX.2026, XX.XX.XXXX, DD.MM.2026, __.__.2026, xxxxx, etc.)
      .replace(/\b(?:XX|DD|__)[.\/-](?:XX|MM|__)[.\/-](?:20\d\d|XXXX|YYYY|____|\d\d)\b/gi, BYLAWS_ADOPTION_DATE)
      .replace(/(?:\b|\s)X{3,}(?:[.\/-]X+)*(?:[.\/-](?:20\d\d|\d\d))?\b/gi, (m) => (m.startsWith(" ") ? " " : "") + BYLAWS_ADOPTION_DATE)
      .replace(/_{2,}[.\/-]_{2,}[.\/-](?:20\d\d|_{2,4})/g, BYLAWS_ADOPTION_DATE)
      // Replace explicit previous bylaws draft/revision dates (16.11.2026 / 16.11.26 / 16.11.2025 / Arabic-Indic)
      .replace(/\b16[.\/-]11[.\/-](?:20)?2[56]\b/g, BYLAWS_ADOPTION_DATE)
      .replace(/\b202[56]-11-16\b/g, BYLAWS_ADOPTION_DATE)
      .replace(/[١1][٦6][.\/-][١1][١1][.\/-](?:[٢2][٠0])?[٢2][٥5٦6]/g, BYLAWS_ADOPTION_DATE)
      .replace(/\b16\.?\s*november\s*202[56]\b/gi, lang === "nb" ? "06. desember 2026" : "06 December 2026")
      .replace(/\bnovember\s*16,?\s*202[56]\b/gi, "December 6, 2026")
      .replace(/(?:16|١٦)\s*(?:نوفمبر|تشرين\s*الثاني)\s*(?:202[56]|٢٠٢[٥٦])/g, BYLAWS_ADOPTION_DATE)
      .replace(/\b16\.?\s*kas[ıi]m\s*202[56]\b/gi, "06 Aralık 2026")
      .replace(/\b16\.?\s*nofeembar\s*202[56]\b/gi, "06 Diseembar 2026")
      .replace(/\b16\.?\s*mijdar\s*202[56]\b/gi, "06 Kanûna Pêşîn 2026")
      .replace(/(?:16|١٦)\s*نومبر\s*(?:202[56]|٢٠٢[٥٦])/g, BYLAWS_ADOPTION_DATE)
      .replace(/NKS_vedtekter_16\.11\.26\.pdf/gi, "NKS_vedtekter_06.12.2026.pdf");

    // In bylaws metadata or adoption/General Assembly clauses, normalize any 202x date or placeholder to 06.12.2026
    if (forceAny202xDate || BYLAWS_ADOPTION_KEYWORDS_RE.test(out)) {
      out = out
        .replace(/\b\d{1,2}[.\/-]\d{1,2}[.\/-](?:20)?2\d\b/g, BYLAWS_ADOPTION_DATE)
        .replace(/\b202\d-\d{2}-\d{2}\b/g, BYLAWS_ADOPTION_DATE)
        .replace(/[٠-٩]{1,2}[.\/-][٠-٩]{1,2}[.\/-](?:٢٠)?٢[٠-٩]/g, BYLAWS_ADOPTION_DATE)
        .replace(/\b\d{1,2}\.?\s*(?:januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember)\s*202\d\b/gi, "06. desember 2026")
        .replace(/\b\d{1,2}\s*(?:January|February|March|April|May|June|July|August|September|October|November|December)\s*202\d\b/gi, "06 December 2026")
        .replace(/(?:\d{1,2}|[٠-٩]{1,2})\s*(?:يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر|كانون\s*الثاني|شباط|آذار|نيسان|أيار|حزيران|تموز|آب|أيلول|تشرين\s*الأول|تشرين\s*الثاني|كانون\s*الأول)\s*(?:202\d|٢٠٢[٠-٩])/g, BYLAWS_ADOPTION_DATE);
    }
    return out;
  }

  let _bylawsDatePatched = false;
  let _bylawsObjDatePatched = false;
  function patchBylawsAdoptionDateEverywhere() {
    const needBylawsObj = Boolean(window.NKS_BYLAWS && !_bylawsObjDatePatched);
    if (_bylawsDatePatched && !needBylawsObj) return;
    _bylawsDatePatched = true;
    if (window.NKS_BYLAWS) _bylawsObjDatePatched = true;

    // 1. Patch window.NKS_BYLAWS (meta + all chapters/clauses across all languages)
    if (window.NKS_BYLAWS) {
      const meta = window.NKS_BYLAWS.meta;
      if (meta && typeof meta === "object") {
        Object.keys(meta).forEach(k => {
          if (k === "showOriginalBtn" || k === "bismillah") return;
          const v = meta[k];
          if (typeof v === "string") {
            meta[k] = replaceBylawsOldDates(v, "nb", true);
          } else if (v && typeof v === "object") {
            Object.keys(v).forEach(l => {
              if (typeof v[l] === "string") v[l] = replaceBylawsOldDates(v[l], l, true);
            });
          }
        });
      }
      const langsObj = window.NKS_BYLAWS.languages;
      if (langsObj && typeof langsObj === "object") {
        Object.keys(langsObj).forEach(l => {
          const chList = langsObj[l];
          if (!Array.isArray(chList)) return;
          chList.forEach(ch => {
            if (!ch) return;
            const isAdoptCh = typeof ch.title === "string" && (BYLAWS_ADOPTION_KEYWORDS_RE.test(ch.title) || /^IX\b/i.test(ch.title.trim()));
            if (typeof ch.title === "string") ch.title = replaceBylawsOldDates(ch.title, l, isAdoptCh);
            if (Array.isArray(ch.intro)) {
              ch.intro = ch.intro.map(p => replaceBylawsOldDates(p, l, isAdoptCh));
            }
            if (Array.isArray(ch.clauses)) {
              ch.clauses.forEach(cl => {
                if (!cl) return;
                if (typeof cl.text === "string") cl.text = replaceBylawsOldDates(cl.text, l, isAdoptCh);
                if (Array.isArray(cl.notes)) cl.notes = cl.notes.map(nt => replaceBylawsOldDates(nt, l, isAdoptCh));
                if (Array.isArray(cl.sub)) cl.sub = cl.sub.map(si => replaceBylawsOldDates(si, l, isAdoptCh));
              });
            }
          });
        });
      }
    }


    // Inject Dari (fa) & Pashto (ps) bylaws metadata + restore any cached translations
    if (window.NKS_BYLAWS && window.NKS_BYLAWS.meta) {
      if (window.NKS_BYLAWS.meta.legalNote && typeof window.NKS_BYLAWS.meta.legalNote === "object") {
        window.NKS_BYLAWS.meta.legalNote.fa = window.NKS_BYLAWS.meta.legalNote.fa || "اساسنامه رسمی ثبت‌شده مرکز فرهنگی نور هارستاد (مصوب 06.12.2026).";
        window.NKS_BYLAWS.meta.legalNote.ps = window.NKS_BYLAWS.meta.legalNote.ps || "د هارسټاد د نور کلتوري مرکز رسمي اساسنامه (د 06.12.2026 تصویب شوې).";
      }
      if (window.NKS_BYLAWS.meta.showOriginalBtn && typeof window.NKS_BYLAWS.meta.showOriginalBtn === "object") {
        window.NKS_BYLAWS.meta.showOriginalBtn.fa = window.NKS_BYLAWS.meta.showOriginalBtn.fa || "نمایش متن اصلی نارویژی";
        window.NKS_BYLAWS.meta.showOriginalBtn.ps = window.NKS_BYLAWS.meta.showOriginalBtn.ps || "اصلي نارویژي متن وښایاست";
      }
      ["fa", "ps"].forEach(lCode => {
        if (!window.NKS_BYLAWS.languages[lCode]) {
          try {
            const cached = localStorage.getItem("nks_bylaws_tr_v1_" + lCode);
            if (cached) {
              const parsed = JSON.parse(cached);
              if (Array.isArray(parsed) && parsed.length) window.NKS_BYLAWS.languages[lCode] = parsed;
            }
          } catch {}
        }
      });
    }

    // 2. Patch window.NKS_I18N (bylawsModalTitle and any other string referencing the old 16.11.2026 / 16.11.26 date)
    if (window.NKS_I18N && typeof window.NKS_I18N === "object") {
      Object.keys(window.NKS_I18N).forEach(l => {
        const dict = window.NKS_I18N[l];
        if (!dict || typeof dict !== "object") return;
        Object.keys(dict).forEach(k => {
          if (typeof dict[k] === "string") {
            const force = k === "bylawsModalTitle";
            dict[k] = replaceBylawsOldDates(dict[k], l, force);
          }
        });
      });
    }

    // 3. Patch any staticPages / communitySection strings referencing 16.11.2026 / 16.11.26
    try {
      const st = S && S.get();
      if (st && st.staticPages) {
        Object.keys(st.staticPages).forEach(pgKey => {
          const pg = st.staticPages[pgKey];
          if (pg && typeof pg === "object") {
            Object.keys(pg).forEach(l => {
              if (typeof pg[l] === "string") pg[l] = replaceBylawsOldDates(pg[l], l, false);
            });
          }
        });
      }
    } catch {}
  }

  function getBylawsAdoptionText(lang) {
    return BYLAWS_ADOPTION_NOTICE[lang] || BYLAWS_ADOPTION_NOTICE.nb;
  }

  function getBylawsAdoptionFooterText(lang) {
    return BYLAWS_ADOPTION_FOOTER[lang] || BYLAWS_ADOPTION_FOOTER.nb;
  }

  function updateBylawsPdfButtonLabel() {
    const btn = document.getElementById("btn-download-bylaws-pdf");
    if (btn) btn.innerHTML = `${nksIcoImg("bylaws", "btn-ico-inline")} <span>${U.escapeHtml(stripLeadingEmoji(BYLAWS_PDF_LABELS[currentLang] || BYLAWS_PDF_LABELS.nb))}</span>`;
  }

  function printBylawsFallbackPdf() {
    if (!window.NKS_BYLAWS) {
      ensureBylawsLoaded().then((ok) => { if (ok) printBylawsFallbackPdf(); });
      return;
    }
    patchBylawsAdoptionDateEverywhere();
    const pr = document.getElementById("print-root");
    if (!pr || !window.NKS_BYLAWS) return;
    const activeLang = (bylawsShowOriginal || !window.NKS_BYLAWS.languages[currentLang]) ? "nb" : currentLang;
    const chapters = window.NKS_BYLAWS.languages[activeLang] || [];
    const meta = window.NKS_BYLAWS.meta || {};
    const isRtl = isRtlLangCode(activeLang);
    const bylDirect = `${getSiteOriginUrl()}?open=bylaws`;
    const bylPrintHtml = buildPrintLayoutHtml({
      title: replaceBylawsOldDates(meta.orgTitle || "NOR KULTURSENTER HARSTAD", activeLang, true),
      subtitle: `${U.tMain("footerAddress")} • ${U.tMain("footerOrgNr")} • ${getBylawsAdoptionText(activeLang)}`,
      bodyHtml: `
        <p style="text-align:center;font-weight:700;margin:0 0 12px;font-size:11pt;">${U.escapeHtml(BYLAWS_BISMILLAH_I18N[activeLang] || meta.bismillah || "")}</p>
        ${chapters.map(ch => `
          <div class="doc-a4-item" style="margin-bottom:12px;">
            <h3 style="margin:0 0 6px;font-size:11pt;border-bottom:1px solid #cbd7e6;padding-bottom:3px;color:#0b2239;">${U.escapeHtml(ch.title)}</h3>
            ${(ch.intro || []).map(p => `<p style="margin:0 0 6px;font-size:9.5pt;"><em>${U.escapeHtml(p)}</em></p>`).join("")}
            ${(ch.clauses || []).map(cl => `
              <div style="margin:0 0 5px;font-size:9.5pt;">
                <strong>${cl.num}.</strong> ${U.escapeHtml(cl.text)}
                ${(cl.notes || []).map(nt => `<div style="margin:2px 0 2px 14px;color:#444;">${U.escapeHtml(nt)}</div>`).join("")}
                ${(cl.sub && cl.sub.length) ? `<ul style="margin:3px 0 5px 18px;padding:0;">${cl.sub.map(si => `<li>${U.escapeHtml(si)}</li>`).join("")}</ul>` : ""}
              </div>
            `).join("")}
          </div>
        `).join("")}
        <div style="margin-top:16px;padding-top:10px;border-top:2px solid #0b2239;font-size:9.5pt;font-weight:700;text-align:center;color:#0b2239;">
          ${U.escapeHtml(getBylawsAdoptionFooterText(activeLang))}
        </div>`,
      directUrl: bylDirect,
      isRtl
    });
    printOrMobilePdf(bylPrintHtml, "NKS-Harstad-Vedtekter.pdf", U.tMain("bylawsModalTitle"), { directUrl: bylDirect });
  }


  const BYLAWS_BISMILLAH_I18N = {
    nb: "BismiLLaahir-Rahmaanir-Rahiim (I Allahs navn, Den nåderike, Den barmhjertige)",
    en: "Bismillahir-Rahmanir-Rahim (In the name of Allah, the Most Gracious, the Most Merciful)",
    ar: "بسم الله الرحمن الرحيم",
    so: "Bismillaahir-Raxmaanir-Raxiim (Magaca Eebbe Naxariista Guud iyo tan Gaarka ah)",
    tr: "Bismillahirrahmanirrahim (Rahman ve Rahim olan Allah'ın adıyla)",
    ku: "Bismillahirrahmanirrahim (Bi navê Xwedayê dilovan û mihrîban)",
    ur: "بسم اللہ الرحمن الرحیم (اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے)",
    fa: "بسم الله الرحمن الرحیم (به نام خداوند بخشنده و مهربان)",
    ps: "بسم الله الرحمن الرحیم (د لوی او مهربان الله په نوم)"
  };

  const BYLAWS_TR_UI = {
    nb: { busy: (d, t) => `Oversetter vedtekter (${d}/${t})...`, err: "Kunne ikke fullføre oversettelsen akkurat nå (nettverk).", retry: "↻ Prøv oversettelse på nytt" },
    en: { busy: (d, t) => `Translating bylaws (${d}/${t})...`, err: "Could not complete translation right now (network).", retry: "↻ Retry translation" },
    ar: { busy: (d, t) => `جارٍ ترجمة النظام الأساسي (${d}/${t})...`, err: "تعذّر إكمال الترجمة حالياً بسبب الشبكة.", retry: "↻ إعادة المحاولة" },
    so: { busy: (d, t) => `Turjumidda xeerarka (${d}/${t})...`, err: "Turjumaadda lama dhammaystiri karin hadda.", retry: "↻ Isku day mar kale" },
    tr: { busy: (d, t) => `Tüzük çevriliyor (${d}/${t})...`, err: "Çeviri şu anda tamamlanamadı (ağ hatası).", retry: "↻ Tekrar dene" },
    ku: { busy: (d, t) => `Rêzikname tê wergerandin (${d}/${t})...`, err: "Wergerandin niha bi ser neket.", retry: "↻ Dîsa biceribîne" },
    ur: { busy: (d, t) => `آئین کا ترجمہ ہو رہا ہے (${d}/${t})...`, err: "ابھی ترجمہ مکمل نہیں ہو سکا (نیٹ ورک خرابی)۔", retry: "↻ دوبارہ کوشش کریں" },
    fa: { busy: (d, t) => `در حال ترجمه اساسنامه به زبان دری (${d} از ${t})...`, err: "تکمیل ترجمه هم‌اکنون ممکن نشد (مشکل شبکه).", retry: "↻ تلاش دوباره برای ترجمه" },
    ps: { busy: (d, t) => `اساسنامه پښتو ته ژباړل کېږي (${d} له ${t})...`, err: "اوس مهال ژباړه بشپړه نه شوه (د شبکې ستونزه).", retry: "↻ د ژباړې بیا هڅه" }
  };

  const _bylawsTranslating = {};
  const _bylawsProgress = {};
  const _bylawsFailed = {};

  function chapterLooksUntranslatedNorwegian(ch, langCode) {
    if (!ch || langCode === "nb") return false;
    const sample = String(ch.title || "") + " " + String((ch.clauses && ch.clauses[0] && ch.clauses[0].text) || "");
    if (isRtlLangCode(langCode) && !/[\u0600-\u06FF]/.test(sample)) return true;
    return /\b(NAVN,\s*STATUS|MÅLSETTINGER|SKAL VÆRE|SAMFUNNETS NAVN|GENERELFORSAMLING)\b/i.test(sample);
  }

  function hasValidBylawsForLang(langCode) {
    if (!window.NKS_BYLAWS || !window.NKS_BYLAWS.languages) return false;
    const arr = window.NKS_BYLAWS.languages[langCode];
    if (!Array.isArray(arr) || !arr.length) return false;
    if (langCode === "nb") return true;
    return !arr.every(ch => chapterLooksUntranslatedNorwegian(ch, langCode));
  }

  function restoreCachedBylawsLang(langCode) {
    if (!window.NKS_BYLAWS || !window.NKS_BYLAWS.languages) return;
    if (hasValidBylawsForLang(langCode)) return;
    try {
      const raw = localStorage.getItem("nks_bylaws_tr_v2_" + langCode) || localStorage.getItem("nks_bylaws_tr_v1_" + langCode);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length && !parsed.every(ch => chapterLooksUntranslatedNorwegian(ch, langCode))) {
          window.NKS_BYLAWS.languages[langCode] = parsed;
        }
      }
    } catch {}
  }

  async function translateSingleBylawsChapterFast(ch, srcLang, langCode) {
    // Pack every text slot of this chapter into one flat array and translate via fast batcher
    const slots = [];
    const addSlot = (txt) => {
      const idx = slots.length;
      slots.push(String(txt || ""));
      return idx;
    };
    const iTitle = addSlot(ch.title || "");
    const iIntros = (ch.intro || []).map(p => addSlot(p));
    const clauseMap = (ch.clauses || []).map(cl => ({
      num: cl.num,
      iText: addSlot(cl.text || ""),
      iNotes: (cl.notes || []).map(nt => addSlot(nt)),
      iSub: (cl.sub || []).map(si => addSlot(si))
    }));

    let translated = slots.slice();
    let ok = false;
    if (U && typeof U.translateBatchOneLang === "function") {
      const res = await U.translateBatchOneLang(slots, srcLang, langCode);
      if (res && Array.isArray(res.items) && res.items.length === slots.length) {
        translated = res.items;
        ok = !!(res.ok || res.partial);
      }
    } else if (U && typeof U.translateOneLang === "function") {
      let anyOk = false;
      translated = await Promise.all(slots.map(async (s) => {
        const r = await U.translateOneLang(s, srcLang, langCode);
        if (r && r.ok && r.text) { anyOk = true; return r.text; }
        return s;
      }));
      ok = anyOk;
    }

    const built = {
      cat: ch.cat,
      title: replaceBylawsOldDates(translated[iTitle] || ch.title || "", langCode, /^IX\b/i.test(String(ch.title || "").trim())),
      intro: iIntros.map(i => replaceBylawsOldDates(translated[i], langCode, false)),
      clauses: clauseMap.map(cm => ({
        num: cm.num,
        text: replaceBylawsOldDates(translated[cm.iText], langCode, false),
        ...(cm.iNotes.length ? { notes: cm.iNotes.map(i => replaceBylawsOldDates(translated[i], langCode, false)) } : {}),
        ...(cm.iSub.length ? { sub: cm.iSub.map(i => replaceBylawsOldDates(translated[i], langCode, false)) } : {})
      }))
    };
    return { ok, chapter: built };
  }

  function ensureBylawsLangTranslated(langCode, forceRetry) {
    if (!langCode || langCode === "nb" || !window.NKS_BYLAWS || !window.NKS_BYLAWS.languages) return;
    restoreCachedBylawsLang(langCode);
    if (!forceRetry && hasValidBylawsForLang(langCode)) return;
    if (_bylawsTranslating[langCode]) return;
    if (!forceRetry && _bylawsFailed[langCode]) return;

    const srcLang = (window.NKS_BYLAWS.languages.en && hasValidBylawsForLang("en"))
      ? "en"
      : ((window.NKS_BYLAWS.languages.ar && hasValidBylawsForLang("ar")) ? "ar" : "nb");
    const srcChapters = window.NKS_BYLAWS.languages[srcLang];
    if (!Array.isArray(srcChapters) || !srcChapters.length) return;

    _bylawsTranslating[langCode] = true;
    _bylawsFailed[langCode] = false;
    _bylawsProgress[langCode] = { done: 0, total: srcChapters.length };

    const existing = Array.isArray(window.NKS_BYLAWS.languages[langCode]) ? window.NKS_BYLAWS.languages[langCode].slice() : [];
    const outChapters = srcChapters.map((ch, idx) => (existing[idx] && !chapterLooksUntranslatedNorwegian(existing[idx], langCode)) ? existing[idx] : null);
    let anySuccess = outChapters.some(Boolean);
    let doneCount = outChapters.filter(Boolean).length;
    _bylawsProgress[langCode] = { done: doneCount, total: srcChapters.length };

    const refreshIfOpen = () => {
      const m = document.getElementById("modal-bylaws");
      if (m && m.classList.contains("open") && currentLang === langCode) {
        renderBylawsModal();
      }
    };

    (async () => {
      try {
        // Process 2 chapters concurrently so Chapters I & II appear in ~0.5s and all 9 finish in ~2-3s!
        let cursor = 0;
        const runWorker = async () => {
          while (cursor < srcChapters.length) {
            const idx = cursor++;
            if (outChapters[idx]) continue;
            const res = await translateSingleBylawsChapterFast(srcChapters[idx], srcLang, langCode);
            if (res && res.ok && !chapterLooksUntranslatedNorwegian(res.chapter, langCode)) {
              outChapters[idx] = res.chapter;
              anySuccess = true;
            } else {
              outChapters[idx] = res ? res.chapter : srcChapters[idx];
            }
            doneCount++;
            _bylawsProgress[langCode] = { done: doneCount, total: srcChapters.length };
            // Progressive publish & incremental cache after each chapter!
            const readyList = outChapters.map((c, j) => c || srcChapters[j]);
            if (anySuccess) {
              window.NKS_BYLAWS.languages[langCode] = readyList;
              try { localStorage.setItem("nks_bylaws_tr_v2_" + langCode, JSON.stringify(readyList)); } catch {}
            }
            refreshIfOpen();
          }
        };
        await Promise.all([runWorker(), runWorker()]);
        if (!anySuccess) {
          _bylawsFailed[langCode] = true;
        }
      } catch {
        if (!anySuccess) _bylawsFailed[langCode] = true;
      } finally {
        _bylawsTranslating[langCode] = false;
        refreshIfOpen();
      }
    })();
  }

  let _bylawsLoadPromise = null;
  function ensureBylawsLoaded() {
    if (window.NKS_BYLAWS) return Promise.resolve(true);
    if (_bylawsLoadPromise) return _bylawsLoadPromise;
    _bylawsLoadPromise = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = "js/bylaws.js?v=11.54";
      s.onload = () => {
        const ok = !!window.NKS_BYLAWS;
        if (ok) patchBylawsAdoptionDateEverywhere();
        else _bylawsLoadPromise = null;
        resolve(ok);
      };
      s.onerror = () => { _bylawsLoadPromise = null; resolve(false); };
      document.head.appendChild(s);
    });
    return _bylawsLoadPromise;
  }

  function renderBylawsModal() {
    if (!window.NKS_BYLAWS) {
      const container0 = document.getElementById("bylaws-content-container");
      if (container0) container0.innerHTML = buildEncyclopediaSkeletonHtml();
      ensureBylawsLoaded().then((ok) => {
        const m = document.getElementById("modal-bylaws");
        if (ok && m && m.classList.contains("open")) renderBylawsModal();
      });
      return;
    }
    patchBylawsAdoptionDateEverywhere();
    updateBylawsPdfButtonLabel();
    const filtersEl = document.getElementById("bylaws-cat-filters");
    const container = document.getElementById("bylaws-content-container");
    if (!filtersEl || !container || !window.NKS_BYLAWS) return;

    const cats = [
      ["all", U.tMain("bylawsCatAll")],
      ["identity", U.tMain("bylawsCatIdentity")],
      ["purpose", U.tMain("bylawsCatPurpose")],
      ["membership", U.tMain("bylawsCatMembership")],
      ["rules", U.tMain("bylawsCatRules")],
      ["assembly", U.tMain("bylawsCatAssembly")],
      ["board", U.tMain("bylawsCatBoard")],
      ["finance", U.tMain("bylawsCatFinance")],
      ["amendments", U.tMain("bylawsCatAmendments")]
    ];

    filtersEl.innerHTML = cats.map(([k, lbl]) =>
      `<button type="button" class="filter-pill ${bylawsCat === k ? "active" : ""}" data-bylaw-cat="${k}">${U.escapeHtml(lbl)}</button>`
    ).join("") + (currentLang !== "nb" ? `
      <button type="button" class="filter-pill ${bylawsShowOriginal ? "active" : ""}" id="btn-toggle-bylaws-orig" style="border-color:var(--gold);">
        ${NO_FLAG_SVG_GLOBAL} ${U.escapeHtml(U.pickLang(window.NKS_BYLAWS.meta.showOriginalBtn, currentLang))}
      </button>` : "");

    if (!bylawsShowOriginal && currentLang !== "nb") {
      restoreCachedBylawsLang(currentLang);
      if (!hasValidBylawsForLang(currentLang) && !_bylawsTranslating[currentLang] && !_bylawsFailed[currentLang]) {
        ensureBylawsLangTranslated(currentLang, false);
      }
    }

    const isBylTranslating = !bylawsShowOriginal && !!_bylawsTranslating[currentLang];
    const isBylFailed = !bylawsShowOriginal && !!_bylawsFailed[currentLang] && !hasValidBylawsForLang(currentLang);
    const hasLangReady = hasValidBylawsForLang(currentLang);
    const activeLang = (bylawsShowOriginal || !hasLangReady) ? "nb" : currentLang;
    const bylSearchPh = ({
      nb: "🔎 Søk i paragrafer og bestemmelser...", en: "🔎 Search bylaws clauses & keywords...",
      ar: "🔎 ابحث في بنود ومواد النظام الأساسي...", ur: "🔎 ضوابط اور دفعات تلاش کریں...",
      fa: "🔎 جستجو در مواد اساسنامه...", ps: "🔎 په اساسنامه کې لټون...",
      so: "🔎 Ka raadi qodobbada xeerka...", tr: "🔎 Tüzük maddelerinde ara...", ku: "🔎 Di xalên rêziknameyê de bigere..."
    })[currentLang] || "🔎 Search bylaws...";
    const bq = String(window._nksBylawsQuery || "").trim().toLowerCase();
    const chapters = (window.NKS_BYLAWS.languages[activeLang] || [])
      .filter(ch => bylawsCat === "all" || ch.cat === bylawsCat)
      .filter(ch => {
        if (!bq) return true;
        const hay = [
          ch.title || "",
          ...(ch.intro || []),
          ...(ch.clauses || []).map(cl => [cl.num, cl.text, ...(cl.notes || []), ...(cl.sub || [])].join(" "))
        ].join(" ").toLowerCase();
        return hay.includes(bq);
      });
    const meta = window.NKS_BYLAWS.meta || {};
    const cleanOrgTitle = replaceBylawsOldDates(meta.orgTitle || "NOR KULTURSENTER HARSTAD", activeLang, true);
    const cleanLegalNote = replaceBylawsOldDates(U.pickLang(meta.legalNote, activeLang), activeLang, true);
    const localizedBismillah = BYLAWS_BISMILLAH_I18N[activeLang] || meta.bismillah || "";
    const trUi = BYLAWS_TR_UI[currentLang] || BYLAWS_TR_UI.nb;
    const prog = _bylawsProgress[currentLang] || { done: 0, total: 9 };

    const statusBannerHtml = isBylTranslating
      ? `<div class="alert-box alert-warn" style="font-size:0.84rem;text-align:center;">⏳ ${U.escapeHtml(trUi.busy(prog.done, prog.total))}</div>`
      : (isBylFailed
          ? `<div class="alert-box alert-warn" style="font-size:0.84rem;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;"><span>⚠️ ${U.escapeHtml(trUi.err)}</span><button type="button" class="btn btn-gold btn-sm" id="btn-retry-bylaws-tr">${U.escapeHtml(trUi.retry)}</button></div>`
          : "");

    container.innerHTML = `
      <div style="margin-bottom:10px;">
        <input type="search" id="bylaws-search-input" class="form-control" value="${U.escapeHtml(window._nksBylawsQuery || "")}" placeholder="${U.escapeHtml(bylSearchPh)}" />
      </div>
      <div class="alert-box alert-info" style="font-size:0.84rem;">
        <div><strong>${U.escapeHtml(cleanOrgTitle)}</strong> — ${U.escapeHtml(cleanLegalNote)}</div>
        <div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(11,34,57,0.22);font-weight:800;color:var(--andalus-deep);">
          🏛️ ${U.escapeHtml(getBylawsAdoptionText(activeLang))}
        </div>
      </div>
      ${statusBannerHtml}
      <div dir="${isRtlLangCode(activeLang) ? "rtl" : "ltr"}">
        <p style="text-align:center;font-weight:700;color:var(--andalus-teal);margin-bottom:14px;">${U.escapeHtml(localizedBismillah)}</p>
        ${chapters.map(ch => `
          <section class="bylaw-chapter">
            <h4 dir="auto">${U.escapeHtml(ch.title)}</h4>
            ${(ch.intro || []).map(p => `<p class="bylaw-clause" dir="auto"><em>${U.escapeHtml(p)}</em></p>`).join("")}
            ${(ch.clauses || []).map(cl => `
              <div class="bylaw-clause" dir="auto">
                <strong>${cl.num}.</strong> ${U.escapeHtml(cl.text)}
                ${(cl.notes || []).map(nt => `<div style="margin:4px 0 4px 16px;color:var(--ink-muted);">${U.escapeHtml(nt)}</div>`).join("")}
                ${(cl.sub && cl.sub.length) ? `<ul class="bylaw-sublist">${cl.sub.map(si => `<li>${U.escapeHtml(si)}</li>`).join("")}</ul>` : ""}
              </div>
            `).join("")}
          </section>
        `).join("")}
        <div class="alert-box alert-success" style="margin-top:16px;text-align:center;font-weight:800;">
          🏛️ ${U.escapeHtml(getBylawsAdoptionFooterText(activeLang))}
        </div>
      </div>
    `;

    const retryBtn = document.getElementById("btn-retry-bylaws-tr");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        ensureBylawsLangTranslated(currentLang, true);
        renderBylawsModal();
      });
    }
    const bylInp = document.getElementById("bylaws-search-input");
    if (bylInp) {
      bylInp.addEventListener("input", () => {
        window._nksBylawsQuery = bylInp.value;
        if (window._nksBylawsSearchTimer) clearTimeout(window._nksBylawsSearchTimer);
        window._nksBylawsSearchTimer = setTimeout(() => {
          renderBylawsModal();
          const fresh = document.getElementById("bylaws-search-input");
          if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
        }, 180);
      });
    }
  }

  // =========================================================================
  // 11. MEMBERSHIP PORTAL — BANKID LOGIN FIRST -> REGISTER (18+ RULE) / WITHDRAW
  // =========================================================================
  function renderMembershipModal() {
    const body = document.getElementById("membership-modal-body");
    if (!body) return;
    const s = S.get().settings || {};

    // STEP 1: MUST SIGN IN WITH BANKID FIRST
    if (!bankIdSession) {
      body.innerHTML = `
        <div class="bankid-gate">
          <div class="bankid-badge">🔐 BankID Norge (OIDC)</div>
          <h4 style="margin:6px 0 8px;color:var(--andalus-deep);">${U.escapeHtml(U.tMain("bankIdStepTitle"))}</h4>
          <p style="max-width:600px;margin:0 auto 16px;font-size:0.9rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("bankIdStepDesc"))}</p>

          ${s.bankIdLiveMode === "live" && s.bankIdIssuerUrl && s.bankIdClientId ? `
            <div style="max-width:460px;margin:0 auto 14px;">
              <button type="button" id="btn-bankid-oidc-redirect" class="btn btn-primary" style="width:100%;padding:12px 16px;font-size:1rem;">
                🔐 ${U.escapeHtml(U.tMain("btnBankIdLogin"))} (Live OIDC)
              </button>
            </div>
          ` : `
            <form id="bankid-login-form" style="max-width:460px;margin:0 auto;text-align:start;">
              <div class="form-group">
                <label for="bid-fnr">${U.escapeHtml(U.tMain("bankIdFnrLabel"))}</label>
                <input type="text" id="bid-fnr" class="form-control" inputmode="numeric" autocomplete="off" maxlength="11" placeholder="DDMMYYXXXXX" required />
              </div>
              <div class="form-group">
                <label for="bid-name">${U.escapeHtml(U.tMain("bankIdNameLabel"))}</label>
                <input type="text" id="bid-name" class="form-control" required />
              </div>
              <div id="bid-err" class="alert-box alert-error" style="display:none;"></div>
              <button type="submit" class="btn btn-primary" style="width:100%;">🔐 ${U.escapeHtml(U.tMain("btnBankIdLogin"))}</button>
            </form>
          `}

          <p style="margin:14px 0 0;font-size:0.77rem;color:var(--ink-muted);">
            ${U.escapeHtml(U.tMain("bankIdProtocolNote"))}<br/>
            <code>Issuer: ${U.escapeHtml(s.bankIdIssuerUrl || "https://auth.bankid.no")} | Client: ${U.escapeHtml(s.bankIdClientId || "nks-harstad-oidc")}</code>
          </p>
        </div>`;

      const oidcBtn = document.getElementById("btn-bankid-oidc-redirect");
      if (oidcBtn) {
        oidcBtn.addEventListener("click", () => {
          const base = (s.bankIdIssuerUrl || "").replace(/\/+$/, "");
          const authEndpoint = base.includes("/authorize") ? base : `${base}/authorize`;
          const redirectUri = s.bankIdRedirectUri || (window.location.origin + window.location.pathname);
          const state = "nks_" + Math.random().toString(36).slice(2);
          sessionStorage.setItem("nks_bankid_state", state);
          const params = new URLSearchParams({
            client_id: s.bankIdClientId,
            response_type: "code",
            scope: "openid profile nnin",
            redirect_uri: redirectUri,
            state,
            acr_values: "urn:bankid:bis"
          });
          window.location.href = `${authEndpoint}?${params.toString()}`;
        });
        return;
      }

      const bidForm = document.getElementById("bankid-login-form");
      if (bidForm) bidForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fnr = document.getElementById("bid-fnr").value.replace(/\D/g, "");
        const fullName = document.getElementById("bid-name").value.trim();
        const parsed = U.parseNorwegianFnr(fnr);
        const err = document.getElementById("bid-err");
        if (!parsed.valid) {
          err.style.display = "block";
          err.textContent = U.tMain("errFnrInvalid");
          return;
        }
        const parts = fullName.split(/\s+/);
        bankIdSession = {
          fnr: parsed.clean,
          firstName: parts[0] || fullName,
          lastName: parts.slice(1).join(" ") || "",
          ageNow: parsed.ageNow
        };
        familyChildrenDraft = [];
        renderMembershipModal();
      });
      return;
    }

    // STEP 2: BANKID VERIFIED -> SHOW REGISTRATION OR WITHDRAWAL FORMS
    const childrenHtml = familyChildrenDraft.map((ch, idx) => `
      <div style="border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:8px;background:#f8fbff;">
        <div class="form-grid-2">
          <div class="form-group" style="margin:0;"><label>${U.escapeHtml(U.tMain("lblFirstName"))}</label><input type="text" class="form-control ch-fn" data-idx="${idx}" value="${U.escapeHtml(ch.firstName)}" required /></div>
          <div class="form-group" style="margin:0;"><label>${U.escapeHtml(U.tMain("lblFnr"))}</label><input type="text" class="form-control ch-fnr" data-idx="${idx}" maxlength="11" value="${U.escapeHtml(ch.fnr)}" placeholder="DDMMYYXXXXX" required /></div>
        </div>
        <div class="ch-age-msg" data-idx="${idx}" style="font-size:0.8rem;margin-top:6px;"></div>
        <button type="button" class="btn btn-danger btn-sm ch-remove" data-idx="${idx}" style="margin-top:6px;">${U.escapeHtml(U.tMain("btnDelete"))}</button>
      </div>
    `).join("");

    const MEM_PORTAL_I18N = {
      nb: {
        appDate: "Registreringsdato *", nat: "Nasjonalitet *", natPh: "Norsk / Syrisk...",
        confirmRegBtn: "Bekreft og send inn søknad", wDate: "Utmeldingsdato *",
        wReasonPh: "Skriv årsaken til utmelding (obligatorisk)...", confirmWBtn: "Bekreft og send inn utmelding",
        errAll: "❌ Alle felt i skjemaet er obligatoriske før lagring. Vennligst fyll ut alle påkrevde felt.",
        errPhone: "❌ Vennligst oppgi et gyldig telefonnummer (minst 8 siffer).",
        errEmail: "❌ Vennligst oppgi en gyldig e-postadresse.",
        errWAll: "❌ Alle felt inkludert årsak til utmelding er obligatoriske før lagring.",
        regSummary: (d, fnr, cnt) => `📋 Bekreft søknad om medlemskap: Navn: ${d.fn} ${d.ln} | Fødselsnr.: ${fnr} | Dato: ${d.regDate} | Familiemedlemmer: ${cnt}. Klikk «Bekreft og send inn søknad» for å lagre.`,
        wSummary: (d, fnr) => `⚠️ Bekreft utmelding: Navn: ${d.fn} ${d.ln} | Fødselsnr.: ${fnr} | Dato: ${d.wDate} | Årsak: «${d.reason}». Klikk «Bekreft og send inn utmelding» for å lagre.`
      },
      en: {
        appDate: "Application Date *", nat: "Nationality *", natPh: "Norwegian / Syrian...",
        confirmRegBtn: "Confirm & Submit Application", wDate: "Withdrawal Date *",
        wReasonPh: "Please enter your reason for withdrawal (required)...", confirmWBtn: "Confirm & Submit Withdrawal",
        errAll: "❌ All form fields are mandatory before saving. Please fill in every required field.",
        errPhone: "❌ Please enter a valid phone number (at least 8 digits).",
        errEmail: "❌ Please enter a valid email address.",
        errWAll: "❌ All fields including the reason for withdrawal are mandatory before saving.",
        regSummary: (d, fnr, cnt) => `📋 Confirm membership application: Name: ${d.fn} ${d.ln} | National ID: ${fnr} | Date: ${d.regDate} | Family members: ${cnt}. Click «Confirm & Submit Application» to save.`,
        wSummary: (d, fnr) => `⚠️ Confirm withdrawal: Name: ${d.fn} ${d.ln} | National ID: ${fnr} | Date: ${d.wDate} | Reason: «${d.reason}». Click «Confirm & Submit Withdrawal» to save.`
      },
      ar: {
        appDate: "تاريخ تقديم طلب الانتساب *", nat: "الجنسية *", natPh: "مثال: سوري / نرويجي...",
        confirmRegBtn: "تأكيد واعتماد طلب الانتساب", wDate: "تاريخ طلب الانسحاب *",
        wReasonPh: "يرجى كتابة سبب الانسحاب (حقل إجباري)...", confirmWBtn: "تأكيد واعتماد الانسحاب",
        errAll: "❌ جميع حقول النموذج إجبارية التعبئة قبل الحفظ. يرجى تعبئة كافة الحقول المطلوبة.",
        errPhone: "❌ يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).",
        errEmail: "❌ يرجى إدخال بريد إلكتروني صحيح.",
        errWAll: "❌ جميع الحقول بما فيها سبب الانسحاب إجبارية التعبئة قبل الحفظ.",
        regSummary: (d, fnr, cnt) => `📋 مراجعة وتأكيد طلب الانتساب: الاسم: ${d.fn} ${d.ln} | الرقم الوطني: ${fnr} | تاريخ التسجيل: ${d.regDate} | عدد أفراد الأسرة المضافين: ${cnt}. اضغط على زر «تأكيد واعتماد طلب الانتساب» لإتمام الحفظ.`,
        wSummary: (d, fnr) => `⚠️ تأكيد طلب الانسحاب: الاسم: ${d.fn} ${d.ln} | الرقم الوطني: ${fnr} | تاريخ الانسحاب: ${d.wDate} | السبب: «${d.reason}». اضغط على زر «تأكيد واعتماد الانسحاب» لإتمام الحفظ.`
      },
      ur: {
        appDate: "درخواست کی تاریخ *", nat: "قومیت *", natPh: "نارویجن / پاکستانی...",
        confirmRegBtn: "تصدیق کریں اور درخواست جمع کرائیں", wDate: "رکنیت ترک کرنے کی تاریخ *",
        wReasonPh: "براہِ کرم وجہ درج کریں (لازمی)...", confirmWBtn: "تصدیق کریں اور جمع کرائیں",
        errAll: "❌ محفوظ کرنے سے پہلے فارم کے تمام خانے پُر کرنا لازمی ہے۔",
        errPhone: "❌ براہِ کرم درست فون نمبر درج کریں (کم از کم 8 ہندسے)۔",
        errEmail: "❌ براہِ کرم درست ای میل پتہ درج کریں۔",
        errWAll: "❌ وجہ سمیت تمام خانے پُر کرنا لازمی ہے۔",
        regSummary: (d, fnr, cnt) => `📋 درخواست کی تصدیق: نام: ${d.fn} ${d.ln} | شناختی نمبر: ${fnr} | تاریخ: ${d.regDate} | اہلِ خانہ: ${cnt}۔`,
        wSummary: (d, fnr) => `⚠️ دستبرداری کی تصدیق: نام: ${d.fn} ${d.ln} | شناختی نمبر: ${fnr} | تاریخ: ${d.wDate} | وجہ: «${d.reason}»۔`
      },
      fa: {
        appDate: "تاریخ درخواست *", nat: "تابعیت *", natPh: "افغانستانی / نارویژی...",
        confirmRegBtn: "تأیید و ثبت نهایی درخواست", wDate: "تاریخ انصراف *",
        wReasonPh: "لطفاً دلیل انصراف را بنویسید (الزامی)...", confirmWBtn: "تأیید و ثبت انصراف",
        errAll: "❌ تمام خانه‌های فرم پیش از ذخیره الزامی هستند. لطفاً همه را تکمیل کنید.",
        errPhone: "❌ لطفاً شماره تیلفون معتبر وارد کنید (حداقل ۸ رقم).",
        errEmail: "❌ لطفاً ایمیل معتبر وارد کنید.",
        errWAll: "❌ تمام خانه‌ها از جمله علت انصراف الزامی هستند.",
        regSummary: (d, fnr, cnt) => `📋 تأیید درخواست عضویت: نام: ${d.fn} ${d.ln} | شماره ملی: ${fnr} | تاریخ: ${d.regDate} | اعضای خانواده: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ تأیید انصراف: نام: ${d.fn} ${d.ln} | شماره ملی: ${fnr} | تاریخ: ${d.wDate} | دلیل: «${d.reason}».`
      },
      ps: {
        appDate: "د غوښتنلیک نېټه *", nat: "تابعیت *", natPh: "افغان / نارویژي...",
        confirmRegBtn: "تایید او غوښتنلیک ثبتول", wDate: "د وتلو نېټه *",
        wReasonPh: "مهرباني وکړئ د وتلو لامل ولیکئ (اړین دی)...", confirmWBtn: "تایید او وتل ثبتول",
        errAll: "❌ د ثبتولو دمخه د فورم ټولې برخې ډکول اړین دي.",
        errPhone: "❌ مهرباني وکړئ سمه ټیلیفون شمېره ولیکئ (لږ تر لږه ۸ عددونه).",
        errEmail: "❌ مهرباني وکړئ سم برېښنالیک ولیکئ.",
        errWAll: "❌ د لامل په ګډون ټولې برخې ډکول اړین دي.",
        regSummary: (d, fnr, cnt) => `📋 د غړیتوب تایید: نوم: ${d.fn} ${d.ln} | ملي شمېره: ${fnr} | نېټه: ${d.regDate} | د کورنۍ غړي: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ د وتلو تایید: نوم: ${d.fn} ${d.ln} | ملي شمېره: ${fnr} | نېټه: ${d.wDate} | لامل: «${d.reason}».`
      },
      so: {
        appDate: "Taariikhda Codsiga *", nat: "Jinsiyadda *", natPh: "Norwiiji / Soomaali...",
        confirmRegBtn: "Xaqiiji oo dir codsiga", wDate: "Taariikhda Ka-bixidda *",
        wReasonPh: "Fadlan qor sababta ka-bixidda (waajib)...", confirmWBtn: "Xaqiiji oo dir ka-bixidda",
        errAll: "❌ Dhammaan goobaha foomku waa waajib ka hor kaydinta.",
        errPhone: "❌ Fadlan geli lambar telefoon oo sax ah (ugu yaraan 8 lambar).",
        errEmail: "❌ Fadlan geli cinwaan iimayl oo sax ah.",
        errWAll: "❌ Dhammaan goobaha oo ay ku jirto sababtu waa waajib.",
        regSummary: (d, fnr, cnt) => `📋 Xaqiiji codsiga: Magaca: ${d.fn} ${d.ln} | Aqoonsiga: ${fnr} | Taariikhda: ${d.regDate} | Qoyska: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ Xaqiiji ka-bixidda: Magaca: ${d.fn} ${d.ln} | Aqoonsiga: ${fnr} | Taariikhda: ${d.wDate} | Sababta: «${d.reason}».`
      },
      tr: {
        appDate: "Başvuru Tarihi *", nat: "Uyruk *", natPh: "Norveç / Türk...",
        confirmRegBtn: "Onayla ve Başvuruyu Gönder", wDate: "Ayrılma Tarihi *",
        wReasonPh: "Lütfen ayrılma nedeninizi yazın (zorunlu)...", confirmWBtn: "Onayla ve Ayrılmayı Gönder",
        errAll: "❌ Kaydetmeden önce formdaki tüm alanların doldurulması zorunludur.",
        errPhone: "❌ Lütfen geçerli bir telefon numarası girin (en az 8 rakam).",
        errEmail: "❌ Lütfen geçerli bir e-posta adresi girin.",
        errWAll: "❌ Ayrılma nedeni dahil tüm alanların doldurulması zorunludur.",
        regSummary: (d, fnr, cnt) => `📋 Başvuruyu onayla: Ad: ${d.fn} ${d.ln} | Kimlik No: ${fnr} | Tarih: ${d.regDate} | Aile bireyleri: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ Ayrılmayı onayla: Ad: ${d.fn} ${d.ln} | Kimlik No: ${fnr} | Tarih: ${d.wDate} | Neden: «${d.reason}».`
      },
      ku: {
        appDate: "Dîroka Daxwaznameyê *", nat: "Netewe *", natPh: "Norwêcî / Kurdî...",
        confirmRegBtn: "Piştrast bike û bişîne", wDate: "Dîroka Vekişînê *",
        wReasonPh: "Ji kerema xwe sedema vekişînê binivîse (pêwîst)...", confirmWBtn: "Piştrast bike û bişîne",
        errAll: "❌ Hemû qadên formê berî tomarkirinê pêwîst in.",
        errPhone: "❌ Ji kerema xwe hejmara telefonê ya rast binivîse (herî kêm 8 reqem).",
        errEmail: "❌ Ji kerema xwe navnîşana e-nameya rast binivîse.",
        errWAll: "❌ Hemû qad tevî sedema vekişînê pêwîst in.",
        regSummary: (d, fnr, cnt) => `📋 Daxwaznameyê piştrast bike: Nav: ${d.fn} ${d.ln} | Nasname: ${fnr} | Dîrok: ${d.regDate} | Endamên malbatê: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ Vekişînê piştrast bike: Nav: ${d.fn} ${d.ln} | Nasname: ${fnr} | Dîrok: ${d.wDate} | Sedem: «${d.reason}».`
      }
    };
    const MP = MEM_PORTAL_I18N[currentLang] || MEM_PORTAL_I18N.nb;

    body.innerHTML = `
      <div class="alert-box alert-success" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <span>✅ BankID: <strong>${U.escapeHtml(bankIdSession.firstName)} ${U.escapeHtml(bankIdSession.lastName)}</strong> (<span dir="ltr">${U.escapeHtml(maskFnrDisplay(bankIdSession.fnr))}</span>)</span>
        <button type="button" class="btn btn-outline btn-sm" id="btn-bid-logout">${U.escapeHtml(U.tMain("btnBankIdLogout"))}</button>
      </div>

      <h4 style="margin:0 0 10px;">${U.escapeHtml(U.tMain("memberActionChoose"))}</h4>
      <div class="admin-tabs">
        <button type="button" class="admin-tab-btn ${membershipActionTab === "register" ? "active" : ""}" data-mem-tab="register">${U.escapeHtml(U.tMain("tabRegisterMember"))}</button>
        <button type="button" class="admin-tab-btn ${membershipActionTab === "withdraw" ? "active" : ""}" data-mem-tab="withdraw">${U.escapeHtml(U.tMain("tabWithdrawMember"))}</button>
      </div>

      ${membershipActionTab === "register" ? `
        <form id="member-reg-form" novalidate>
          <div class="form-grid-2">
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFirstName"))} *</label><input type="text" id="mr-fn" class="form-control" value="${U.escapeHtml(bankIdSession.firstName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblLastName"))} *</label><input type="text" id="mr-ln" class="form-control" value="${U.escapeHtml(bankIdSession.lastName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFnr"))} *</label><input type="text" id="mr-fnr" class="form-control" dir="ltr" value="${U.escapeHtml(maskFnrDisplay(bankIdSession.fnr))}" readonly required /></div>
            <div class="form-group"><label>${U.escapeHtml(MP.appDate)}</label><input type="date" id="mr-date" class="form-control" value="${U.escapeHtml(getTodayHarstadISO())}" readonly required /></div>
            <div class="form-group"><label>${U.escapeHtml(MP.nat)}</label><input type="text" id="mr-nat" class="form-control" placeholder="${U.escapeHtml(MP.natPh)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblPhone"))} *</label><input type="tel" id="mr-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="+47 ..." required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblEmail"))} *</label><input type="email" id="mr-email" class="form-control" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblAddress"))} *</label><input type="text" id="mr-addr" class="form-control" required /></div>
          </div>

          <hr style="margin:14px 0;border:none;border-top:1px solid var(--border);" />
          <h4 style="margin:0 0 6px;color:var(--andalus-deep);">${U.escapeHtml(U.tMain("lblFamilySection"))}</h4>
          <div class="alert-box alert-warn" style="font-size:0.83rem;">⚠️ ${U.escapeHtml(U.tMain("lblAge18Rule"))}</div>
          <div id="children-list-wrap">${childrenHtml}</div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-add-child" style="margin-bottom:14px;">${U.escapeHtml(U.tMain("btnAddChild"))}</button>

          <div id="mr-confirm-box" class="alert-box alert-warn" style="display:none;margin-bottom:12px;"></div>
          <div id="mr-msg" style="display:none;margin-bottom:12px;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="submit" id="btn-mr-prepare" class="btn btn-primary" style="flex:1;">${U.escapeHtml(U.tMain("btnSubmitMember"))}</button>
            <button type="button" id="btn-mr-confirm-final" class="btn btn-gold" style="display:none;flex:1;">✅ ${U.escapeHtml(MP.confirmRegBtn)}</button>
          </div>
        </form>
      ` : `
        <form id="member-withdraw-form" novalidate>
          <div class="form-grid-2">
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFirstName"))} *</label><input type="text" id="mw-fn" class="form-control" value="${U.escapeHtml(bankIdSession.firstName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblLastName"))} *</label><input type="text" id="mw-ln" class="form-control" value="${U.escapeHtml(bankIdSession.lastName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFnr"))} *</label><input type="text" id="mw-fnr" class="form-control" dir="ltr" value="${U.escapeHtml(maskFnrDisplay(bankIdSession.fnr))}" readonly required /></div>
            <div class="form-group"><label>${U.escapeHtml(MP.wDate)}</label><input type="date" id="mw-date" class="form-control" value="${U.escapeHtml(getTodayHarstadISO())}" readonly required /></div>
          </div>
          <div class="form-group">
            <label>${U.escapeHtml(U.tMain("withdrawReasonLbl"))} *</label>
            <textarea id="mw-reason" rows="3" class="form-control" placeholder="${U.escapeHtml(MP.wReasonPh)}" required></textarea>
          </div>
          <div id="mw-confirm-box" class="alert-box alert-warn" style="display:none;margin-bottom:12px;"></div>
          <div id="mw-msg" style="display:none;margin-bottom:12px;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="submit" id="btn-mw-prepare" class="btn btn-danger" style="flex:1;">${U.escapeHtml(U.tMain("btnSubmitWithdraw"))}</button>
            <button type="button" id="btn-mw-confirm-final" class="btn btn-gold" style="display:none;flex:1;">✅ ${U.escapeHtml(MP.confirmWBtn)}</button>
          </div>
        </form>
      `}
    `;

    document.getElementById("btn-bid-logout").addEventListener("click", () => {
      bankIdSession = null;
      renderMembershipModal();
    });

    body.querySelectorAll("[data-mem-tab]").forEach(b => b.addEventListener("click", () => {
      membershipActionTab = b.dataset.memTab;
      renderMembershipModal();
    }));

    if (membershipActionTab === "register") {
      document.getElementById("btn-add-child").addEventListener("click", () => {
        familyChildrenDraft.push({ firstName: "", fnr: "" });
        renderMembershipModal();
      });

      body.querySelectorAll(".ch-fn").forEach(inp => inp.addEventListener("input", () => {
        familyChildrenDraft[Number(inp.dataset.idx)].firstName = inp.value;
      }));

      body.querySelectorAll(".ch-fnr").forEach(inp => inp.addEventListener("input", () => {
        const idx = Number(inp.dataset.idx);
        const val = inp.value.replace(/\D/g, "");
        familyChildrenDraft[idx].fnr = val;
        const msgBox = body.querySelector(`.ch-age-msg[data-idx="${idx}"]`);
        if (!msgBox) return;
        if (val.length === 11) {
          const parsed = U.parseNorwegianFnr(val);
          if (!parsed.valid) {
            msgBox.innerHTML = `<span style="color:var(--danger);font-weight:700;">❌ ${U.escapeHtml(U.tMain("errFnrInvalid"))}</span>`;
          } else if (parsed.ageNow >= 18) {
            msgBox.innerHTML = `<span style="color:var(--danger);font-weight:800;">⛔ (${parsed.ageNow}) ${U.escapeHtml(U.tMain("errAge18"))}</span>`;
          } else {
            msgBox.innerHTML = `<span style="color:var(--success);font-weight:700;">✅ OK (${parsed.ageNow})</span>`;
          }
        } else {
          msgBox.innerHTML = "";
        }
      }));

      body.querySelectorAll(".ch-remove").forEach(btn => btn.addEventListener("click", () => {
        familyChildrenDraft.splice(Number(btn.dataset.idx), 1);
        renderMembershipModal();
      }));

      const errRequiredAll = MP.errAll;

      function validateRegFields() {
        const fn = document.getElementById("mr-fn").value.trim();
        const ln = document.getElementById("mr-ln").value.trim();
        const regDate = document.getElementById("mr-date").value.trim() || getTodayHarstadISO();
        const nationality = document.getElementById("mr-nat").value.trim();
        const rawPhone = document.getElementById("mr-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone);
        const email = document.getElementById("mr-email").value.trim();
        const address = document.getElementById("mr-addr").value.trim();

        if (!fn || !ln || !regDate || !nationality || !rawPhone || !email || !address) {
          return { ok: false, msg: errRequiredAll };
        }
        if (phone.replace(/\D/g, "").length < 8) {
          return {
            ok: false,
            msg: MP.errPhone
          };
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return {
            ok: false,
            msg: MP.errEmail
          };
        }
        for (const ch of familyChildrenDraft) {
          if (!ch.firstName || !ch.firstName.trim() || !ch.fnr || !ch.fnr.trim()) {
            return { ok: false, msg: errRequiredAll };
          }
          const parsed = U.parseNorwegianFnr(ch.fnr);
          if (!parsed.valid) return { ok: false, msg: U.tMain("errFnrInvalid") };
          if (parsed.ageNow >= 18) return { ok: false, msg: U.tMain("errAge18") };
        }
        return { ok: true, data: { fn, ln, regDate, nationality, phone, email, address } };
      }

      const mrConfirmBox = document.getElementById("mr-confirm-box");
      const mrConfirmBtn = document.getElementById("btn-mr-confirm-final");
      const mrMsgEl = document.getElementById("mr-msg");

      document.getElementById("member-reg-form").addEventListener("submit", (e) => {
        e.preventDefault();
        mrMsgEl.style.display = "none";
        const check = validateRegFields();
        if (!check.ok) {
          mrConfirmBox.style.display = "none";
          mrConfirmBtn.style.display = "none";
          mrMsgEl.className = "alert-box alert-error";
          mrMsgEl.style.display = "block";
          mrMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        const summaryText = MP.regSummary(d, maskFnrDisplay(bankIdSession.fnr), familyChildrenDraft.length);
        mrConfirmBox.style.display = "block";
        mrConfirmBox.textContent = summaryText;
        mrConfirmBtn.style.display = "inline-flex";
      });

      mrConfirmBtn.addEventListener("click", () => {
        const check = validateRegFields();
        if (!check.ok) {
          mrConfirmBox.style.display = "none";
          mrConfirmBtn.style.display = "none";
          mrMsgEl.className = "alert-box alert-error";
          mrMsgEl.style.display = "block";
          mrMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        S.addMember({
          id: "m_" + Date.now(),
          firstName: d.fn,
          lastName: d.ln,
          fnr: bankIdSession.fnr,
          nationality: d.nationality,
          phone: d.phone,
          email: d.email,
          address: d.address,
          group: "all",
          status: "active",
          registeredAt: d.regDate,
          confirmedAfter15: true
        });

        familyChildrenDraft.forEach((ch, i) => {
          S.addMember({
            id: "mc_" + Date.now() + "_" + i,
            firstName: ch.firstName.trim(),
            lastName: d.ln,
            fnr: ch.fnr.replace(/\D/g, ""),
            nationality: d.nationality,
            phone: d.phone,
            email: d.email,
            address: d.address,
            group: "quran_parents",
            status: "active",
            registeredAt: d.regDate,
            confirmedAfter15: false
          });
        });

        familyChildrenDraft = [];
        mrConfirmBox.style.display = "none";
        mrConfirmBtn.style.display = "none";
        mrMsgEl.className = "alert-box alert-success";
        mrMsgEl.style.display = "block";
        mrMsgEl.textContent = `✅ ${U.tMain("msgMemberSaved")} (${d.regDate})`;
      });
    } else {
      const mwConfirmBox = document.getElementById("mw-confirm-box");
      const mwConfirmBtn = document.getElementById("btn-mw-confirm-final");
      const mwMsgEl = document.getElementById("mw-msg");
      const errWithdrawReq = MP.errWAll;

      function validateWithdrawFields() {
        const fn = document.getElementById("mw-fn").value.trim();
        const ln = document.getElementById("mw-ln").value.trim();
        const wDate = document.getElementById("mw-date").value.trim() || getTodayHarstadISO();
        const reason = document.getElementById("mw-reason").value.trim();
        if (!fn || !ln || !wDate || !reason) {
          return { ok: false, msg: errWithdrawReq };
        }
        return { ok: true, data: { fn, ln, wDate, reason } };
      }

      document.getElementById("member-withdraw-form").addEventListener("submit", (e) => {
        e.preventDefault();
        mwMsgEl.style.display = "none";
        const check = validateWithdrawFields();
        if (!check.ok) {
          mwConfirmBox.style.display = "none";
          mwConfirmBtn.style.display = "none";
          mwMsgEl.className = "alert-box alert-error";
          mwMsgEl.style.display = "block";
          mwMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        mwConfirmBox.style.display = "block";
        mwConfirmBox.textContent = MP.wSummary(d, maskFnrDisplay(bankIdSession.fnr));
        mwConfirmBtn.style.display = "inline-flex";
      });

      mwConfirmBtn.addEventListener("click", () => {
        const check = validateWithdrawFields();
        if (!check.ok) {
          mwConfirmBox.style.display = "none";
          mwConfirmBtn.style.display = "none";
          mwMsgEl.className = "alert-box alert-error";
          mwMsgEl.style.display = "block";
          mwMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        S.withdrawMember(bankIdSession.fnr, d.reason, d.wDate, d.fn, d.ln);
        mwConfirmBox.style.display = "none";
        mwConfirmBtn.style.display = "none";
        mwMsgEl.className = "alert-box alert-success";
        mwMsgEl.style.display = "block";
        mwMsgEl.textContent = `✅ ${U.tMain("msgWithdrawSaved")} (${d.wDate})`;
      });
    }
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
  function loadScriptOnce(src) {
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }
  const _encModPromises = {};
  let _encBgPrefetchStarted = false;
  let encVisibleLimit = 12;
  let _encLastPrintCtx = null;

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
      core: "js/encyclopedia-data.js?v=11.54",
      dialogue: "js/encyclopedia-dialogue.js?v=11.54",
      science: "js/encyclopedia-miracles-science.js?v=11.54",
      lang: "js/encyclopedia-miracles-lang.js?v=11.54"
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

  let encActiveGuide = ""; // "" | "islam" | "wudu" | "prayer"
  let _igLoadPromise = null;
  function ensureInteractiveGuidesLoaded() {
    if (window.NKS_INTERACTIVE_GUIDES && typeof window.NKS_INTERACTIVE_GUIDES.renderInto === "function") {
      return Promise.resolve(true);
    }
    if (_igLoadPromise) return _igLoadPromise;
    _igLoadPromise = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = "js/interactive-guides.js?v=11.54";
      s.onload = () => resolve(!!(window.NKS_INTERACTIVE_GUIDES && window.NKS_INTERACTIVE_GUIDES.renderInto));
      s.onerror = () => { _igLoadPromise = null; resolve(false); };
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
          ${showI ? `<button type="button" class="ig-hub-card" data-ig-open="islam"><img src="images/guides/islam-welcome.webp?v=11.54" alt="" loading="lazy" width="320" height="180" /><div class="ig-hub-card-body"><strong class="ig-card-title-row">${nksIcoImg("faith")} <span>${U.escapeHtml(stripLeadingEmoji(fb.i))}</span></strong><span>${U.escapeHtml(fb.is)}</span></div></button>` : ""}
          ${showW ? `<button type="button" class="ig-hub-card" data-ig-open="wudu"><img src="images/guides/wudu-1-hands.webp?v=11.54" alt="" loading="lazy" width="320" height="180" /><div class="ig-hub-card-body"><strong class="ig-card-title-row">${nksIcoImg("wudu")} <span>${U.escapeHtml(stripLeadingEmoji(fb.w))}</span></strong><span>${U.escapeHtml(fb.ws)}</span></div></button>` : ""}
          ${showP ? `<button type="button" class="ig-hub-card" data-ig-open="prayer"><img src="images/guides/prayer-1-takbir.webp?v=11.54" alt="" loading="lazy" width="320" height="180" /><div class="ig-hub-card-body"><strong class="ig-card-title-row">${nksIcoImg("kaaba")} <span>${U.escapeHtml(stripLeadingEmoji(fb.p))}</span></strong><span>${U.escapeHtml(fb.ps)}</span></div></button>` : ""}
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
    const aaUi = ANNUAL_ARCHIVE_UI[currentLang] || ANNUAL_ARCHIVE_UI.nb;
    setTxt("ft-annual-archive-label", aaUi.footerLbl);
  }

  function formatNokNum(val) {
    const n = Math.round(Number(val) || 0);
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  let donateActiveTab = "recurring"; // "recurring" | "onetime"
  let recurringAmount = 200;
  let recurringPurposeKey = "mosque"; // "mosque" | "quran" | "relief"

  const RECURRING_UI = {
    nb: {
      tabRec: "🔄 Fast månedlig giver",
      tabOne: "💛 Engangsdonasjon & kampanjer",
      heroTitle: "Bli fast månedlig giver (Faste gaver)",
      heroDesc: "Et fast månedlig bidrag gir Nor Kultursenter Harstad forutsigbarhet til å dekke drift, oppvarming, Koranskolen og fellesskapsaktiviteter hele året.",
      chooseAmt: "Velg månedlig beløp (NOK):",
      customAmtPh: "Eget beløp (NOK)",
      choosePurpose: "Velg formål:",
      purposes: { mosque: "Moskeen & generell drift", quran: "Koranskolen & barn/ungdom", relief: "Sosial støtte & fellesskap" },
      bankHead: "🏦 Alternativ 1: Fast bankoverføring / AvtaleGiro (0 % gebyr – klar nå)",
      lblAcc: "Kontonummer", lblAmt: "Månedlig beløp", lblMsg: "Melding / Referanse", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Slik oppretter du i nettbanken din (SpareBank 1 Nord-Norge, DNB m.fl.) på 1 minutt:\n1. Åpne «Fast betaling» eller «Ny overføring» i mobilbanken.\n2. Lim inn kontonummeret, beløpet og meldingen over.\n3. Velg gjentakelse «Månedlig» og bekreft med BankID.",
      vippsHead: "📱 Alternativ 2: Vipps Faste Betalinger (månedlig trekk)",
      vippsBtnLive: "Start fast avtale med Vipps ↗",
      vippsBtnLink: "Åpne Vipps fast giver-side ↗",
      vippsNotActive: "Vipps Faste Betalinger aktiveres direkte her så snart Vipps-avtalen er koblet til. Du kan bruke Vipps-nummeret nedenfor eller fast bankoverføring i dag.",
      vippsBusy: "⏳ Kobler til Vipps...",
      vippsErr: "Kunne ikke starte Vipps-avtale akkurat nå. Prøv fast bankoverføring eller prøv igjen senere.",
      taxNote: "🧾 Skattefradrag: Gaver fra kr 500 i året gir rett til skattefradrag etter gjeldende regler når fødselsnummer oppgis.",
      pledgeToggle: "✍️ Registrer deg som fast giver hos senteret (valgfritt)",
      pledgeDesc: "La styret vite at du har satt opp fast månedlig gave (lagres lokalt/konfidensielt for oversikt).",
      pledgeName: "Fullt navn *", pledgePhone: "Telefon / E-post *", pledgeBtn: "Registrer fast giver-avtale",
      pledgeOk: "✅ Tusen takk! Din faste giver-registrering er mottatt. Måtte Allah belønne deg rikelig."
    },
    en: {
      tabRec: "🔄 Monthly Recurring Donor",
      tabOne: "💛 One-Time Donation & Campaigns",
      heroTitle: "Become a Monthly Recurring Donor (Faste gaver)",
      heroDesc: "A regular monthly contribution gives Nor Kultursenter Harstad stable funding for mosque upkeep, heating, the Quran School, and community activities year-round.",
      chooseAmt: "Choose monthly amount (NOK):",
      customAmtPh: "Custom amount (NOK)",
      choosePurpose: "Select purpose:",
      purposes: { mosque: "Mosque & General Upkeep", quran: "Quran School & Youth", relief: "Social Relief & Community" },
      bankHead: "🏦 Option 1: Monthly Bank Standing Order / AvtaleGiro (0% fees – Ready Now)",
      lblAcc: "Bank Account", lblAmt: "Monthly Amount", lblMsg: "Payment Reference", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Set up in your Norwegian bank app (SpareBank 1 Nord-Norge, DNB, etc.) in 1 minute:\n1. Open “Fast betaling” (Standing Order) in your banking app.\n2. Paste the account number, monthly amount, and message above.\n3. Select “Monthly” frequency and confirm with BankID.",
      vippsHead: "📱 Option 2: Vipps Recurring Payments (Vipps Faste Betalinger)",
      vippsBtnLive: "Start Monthly Vipps Agreement ↗",
      vippsBtnLink: "Open Vipps Monthly Donor Link ↗",
      vippsNotActive: "Direct Vipps Recurring checkout will go live once the center's Vipps Recurring API is linked. You can use the Vipps number below or a monthly bank standing order today.",
      vippsBusy: "⏳ Connecting to Vipps...",
      vippsErr: "Could not start Vipps Recurring right now. Please use Bank Standing Order or try again.",
      taxNote: "🧾 Tax Deduction: Donations of 500 NOK or more per year qualify for Norwegian tax deduction (Skattefradrag) when your national ID is registered.",
      pledgeToggle: "✍️ Register your monthly pledge with the center (optional)",
      pledgeDesc: "Let the center track expected monthly support (stored confidentially).",
      pledgeName: "Full Name *", pledgePhone: "Phone or Email *", pledgeBtn: "Save Monthly Pledge",
      pledgeOk: "✅ Thank you! Your monthly donor pledge has been recorded. May Allah reward you abundantly."
    },
    ar: {
      tabRec: "🔄 التبرع الشهري الثابت (Faste gaver)",
      tabOne: "💛 تبرع لمرة واحدة والحملات",
      heroTitle: "كن متبرعاً شهرياً ثابتاً للمركز (الصدقة الجارية المستمرة)",
      heroDesc: "أحب الأعمال إلى الله أدومها وإن قلّ؛ تبرعك الشهري الثابت يمنح مركز نور الثقافي بهارستاد استقراراً لتغطية الإيجار والتدفئة ومدرسة القرآن وأنشطة الجالية طوال العام.",
      chooseAmt: "اختر قيمة التبرع الشهري (NOK):",
      customAmtPh: "مبلغ آخر (NOK)",
      choosePurpose: "اختر جهة الصرف:",
      purposes: { mosque: "المسجد والمصاريف التشغيلية العامة", quran: "مدرسة القرآن وأنشطة الأطفال والشباب", relief: "صندوق التكافل والإفطار الأسري" },
      bankHead: "🏦 الخيار الأول: التحويل البنكي الشهري التلقائي (Fast betaling / AvtaleGiro) — يعمل فوراً بدون عمولات",
      lblAcc: "رقم الحساب البنكي", lblAmt: "المبلغ الشهري", lblMsg: "رسالة التحويل (Melding)", lblKid: "رقم KID (إن وُجد)",
      bankSteps: "طريقة التفعيل في تطبيق بنكك النرويجي (SpareBank 1 Nord-Norge أو DNB وغيرها) خلال دقيقة واحدة:\n1. افتح خيار «Fast betaling» (دفع شهري ثابت) في تطبيق البنك.\n2. انسخ والصق رقم الحساب والمبلغ الشهري ورسالة التحويل أعلاه.\n3. اختر التكرار «Månedlig» (شهرياً) وأكّد عبر BankID.",
      vippsHead: "📱 الخيار الثاني: الاشتراك الشهري عبر Vipps (Vipps Faste Betalinger)",
      vippsBtnLive: "تفعيل الاشتراك الشهري عبر Vipps ↗",
      vippsBtnLink: "فتح رابط الاشتراك الشهري في Vipps ↗",
      vippsNotActive: "تم تجهيز البنية التقنية لـ Vipps Faste Betalinger بالكامل، وسيُفعّل الزر المباشر فور ربط مفاتيح Vipps من لوحة التحكم. يمكنك حالياً استخدام التحويل البنكي الشهري (بدون أي عمولة) أو رقم Vipps أدناه.",
      vippsBusy: "⏳ جارٍ الاتصال ببوابة Vipps...",
      vippsErr: "تعذّر بدء اشتراك Vipps الآن؛ يمكنك استخدام التحويل البنكي الشهري أو المحاولة لاحقاً.",
      taxNote: "🧾 الإعفاء الضريبي (Skattefradrag): التبرعات ابتداءً من 500 كرونة سنوياً مؤهلة للخصم الضريبي وفق قواعد Skatteetaten عند تزويد المركز بالرقم الوطني.",
      pledgeToggle: "✍️ تسجيل تعهّد متبرع شهري لدى إدارة المركز (اختياري)",
      pledgeDesc: "إشعار اختياري لإدارة المركز بضبطك للتحويل الشهري لمتابعة الاستدامة المالية (يُحفظ بسرّية).",
      pledgeName: "الاسم الكامل *", pledgePhone: "رقم الهاتف أو البريد الإلكتروني *", pledgeBtn: "تسجيل تعهّد التبرع الشهري",
      pledgeOk: "✅ جزاكم الله خيراً! تم تسجيل تعهّدكم بالتبرع الشهري بنجاح."
    },
    ur: {
      tabRec: "🔄 ماہانہ مستقل عطیہ (Faste gaver)",
      tabOne: "💛 یک وقتی عطیہ اور مہمات",
      heroTitle: "ماہانہ مستقل عطیہ دہندہ بنیں",
      heroDesc: "آپ کا مستقل ماہانہ تعاون ہارسٹاڈ میں مسجد، قرآن اسکول اور کمیونٹی کی سرگرمیوں کو پورا سال مستحکم رکھتا ہے۔",
      chooseAmt: "ماہانہ رقم منتخب کریں (NOK):",
      customAmtPh: "مخصوص رقم (NOK)",
      choosePurpose: "مقصد منتخب کریں:",
      purposes: { mosque: "مسجد اور عمومی اخراجات", quran: "قرآن اسکول اور نوجوان", relief: "سماجی امداد اور افطار" },
      bankHead: "🏦 طریقہ 1: ماہانہ بینک ٹرانسفر (Fast betaling / AvtaleGiro — 0% فیس)",
      lblAcc: "بینک اکاؤنٹ", lblAmt: "ماہانہ رقم", lblMsg: "حوالہ پیغام", lblKid: "KID نمبر",
      bankSteps: "اپنی نارویجن بینک ایپ میں 1 منٹ میں سیٹ کریں:\n1. «Fast betaling» کھولیں۔\n2. اوپر دیا گیا اکاؤنٹ، رقم اور پیغام کاپی پیسٹ کریں۔\n3. «Månedlig» (ماہانہ) منتخب کر کے BankID سے تصدیق کریں۔",
      vippsHead: "📱 طریقہ 2: Vipps ماہانہ ادائیگی (Vipps Faste Betalinger)",
      vippsBtnLive: "Vipps ماہانہ معاہدہ شروع کریں ↗",
      vippsBtnLink: "Vipps ماہانہ لنک کھولیں ↗",
      vippsNotActive: "Vipps Recurring API جڑنے کے بعد یہاں سے براہِ راست فعال ہو جائے گا۔ فی الحال بینک ٹرانسفر یا نیچے Vipps نمبر استعمال کریں۔",
      vippsBusy: "⏳ Vipps سے رابطہ ہو رہا ہے...",
      vippsErr: "ابھی Vipps شروع نہیں ہو سکا۔",
      taxNote: "🧾 ٹیکس رعایت (Skattefradrag): سالانہ 500 NOK یا زائد عطیہ پر ٹیکس چھوٹ ملتی ہے۔",
      pledgeToggle: "✍️ مرکز کے پاس اپنا ماہانہ عہد درج کریں (اختیاری)",
      pledgeDesc: "انتظامیہ کی آگاہی کے لیے خفیہ اندراج۔",
      pledgeName: "مکمل نام *", pledgePhone: "فون یا ای میل *", pledgeBtn: "ماہانہ عہد محفوظ کریں",
      pledgeOk: "✅ جزاک اللہ خیر! آپ کا ماہانہ عہد محفوظ ہو گیا۔"
    },
    fa: {
      tabRec: "🔄 کمک ماهانه ثابت (Faste gaver)",
      tabOne: "💛 کمک یک‌باره و کمپاین‌ها",
      heroTitle: "حامی ماهانه ثابت مرکز شوید (صدقه جاریه مستمر)",
      heroDesc: "کمک ماهانه ثابت شما ثبات مالی مرکز فرهنگی نور هارستاد را برای مصارف مسجد، گرمایش، مکتب قرآن و فعالیت‌های اجتماعی در طول سال تضمین می‌کند.",
      chooseAmt: "مبلغ ماهانه را انتخاب کنید (NOK):",
      customAmtPh: "مبلغ دلخواه (NOK)",
      choosePurpose: "انتخاب هدف مصرف:",
      purposes: { mosque: "مسجد و مصارف عمومی مرکز", quran: "مکتب قرآن و جوانان", relief: "صندوق کمک اجتماعی و افطار" },
      bankHead: "🏦 گزینه ۱: انتقال بانکی ماهانه (Fast betaling / AvtaleGiro — بدون کارمزد)",
      lblAcc: "شماره حساب بانکی", lblAmt: "مبلغ ماهانه", lblMsg: "پیام انتقال (Melding)", lblKid: "شماره KID",
      bankSteps: "در اپلیکیشن بانک ناروی خود در ۱ دقیقه تنظیم کنید:\n1. بخش «Fast betaling» را باز کنید.\n2. شماره حساب، مبلغ و پیام بالا را کاپی و پیست کنید.\n3. تکرار «Månedlig» (ماهانه) را انتخاب و با BankID تأیید نمایید.",
      vippsHead: "📱 گزینه ۲: پرداخت ماهانه Vipps (Vipps Faste Betalinger)",
      vippsBtnLive: "شروع اشتراک ماهانه با Vipps ↗",
      vippsBtnLink: "باز کردن صفحه حمایت ماهانه Vipps ↗",
      vippsNotActive: "به‌محض اتصال درگاه Vipps Recurring این گزینه مستقیم فعال می‌شود؛ هم‌اکنون می‌توانید از انتقال بانکی ماهانه یا شماره Vipps زیر استفاده کنید.",
      vippsBusy: "⏳ در حال اتصال به Vipps...",
      vippsErr: "شروع Vipps اکنون ممکن نشد؛ از انتقال بانکی ماهانه استفاده کنید.",
      taxNote: "🧾 کسر مالیات (Skattefradrag): کمک‌های از ۵۰۰ کرون در سال مشمول تخفیف مالیاتی هستند.",
      pledgeToggle: "✍️ ثبت تعهد حامی ماهانه نزد مدیریت مرکز (اختیاری)",
      pledgeDesc: "برای اطلاع مدیریت جهت برنامه‌ریزی مالی (به‌صورت محرمانه ذخیره می‌شود).",
      pledgeName: "نام کامل *", pledgePhone: "تیلفون یا ایمیل *", pledgeBtn: "ثبت تعهد ماهانه",
      pledgeOk: "✅ جزاکم الله خیراً! تعهد حمایت ماهانه شما با موفقیت ثبت شد."
    },
    ps: {
      tabRec: "🔄 میاشتنۍ دوامداره مرسته (Faste gaver)",
      tabOne: "💛 یو ځلي مرسته او کمپاینونه",
      heroTitle: "د مرکز میاشتنی دوامداره ملاتړی شئ (صدقه جاریه)",
      heroDesc: "ستاسو میاشتنۍ مرسته د هارسټاد نور کلتوري مرکز ته د جومات، تودوخې، قرآن مدرسې او ټولنیزو پروګرامونو لپاره کلنۍ ثبات ورکوي.",
      chooseAmt: "میاشتنۍ اندازه وټاکئ (NOK):",
      customAmtPh: "بله اندازه (NOK)",
      choosePurpose: "موخه وټاکئ:",
      purposes: { mosque: "جومات او عمومي لګښتونه", quran: "د قرآن مدرسه او ځوانان", relief: "ټولنیزه مرسته او روژه مات" },
      bankHead: "🏦 لومړۍ لاره: میاشتنی بانکي انتقال (Fast betaling — بې له فیسه)",
      lblAcc: "بانکي حساب", lblAmt: "میاشتنۍ اندازه", lblMsg: "د انتقال پیغام (Melding)", lblKid: "KID شمېره",
      bankSteps: "په خپل نارویژي بانکي اپلیکیشن کې په ۱ دقیقه کې تنظیم کړئ:\n1. «Fast betaling» پرانیزئ.\n2. پورته بانکي حساب، اندازه او پیغام کاپي او پیسټ کړئ.\n3. «Månedlig» (میاشتنی) وټاکئ او په BankID یې تایید کړئ.",
      vippsHead: "📱 دویمه لاره: د Vipps میاشتنی تړون (Vipps Faste Betalinger)",
      vippsBtnLive: "د Vipps میاشتنی تړون پیل کړئ ↗",
      vippsBtnLink: "د Vipps میاشتنۍ پاڼه پرانیزئ ↗",
      vippsNotActive: "د Vipps Recurring تر نښلولو پورې تاسو کولی شئ نن له بانکي میاشتني انتقال یا لاندې Vipps شمېرې څخه کار واخلئ.",
      vippsBusy: "⏳ له Vipps سره نښلول کېږي...",
      vippsErr: "اوس مهال Vipps پیل نه شو؛ بانکي انتقال وکاروئ.",
      taxNote: "🧾 د مالیې تخفیف (Skattefradrag): په کال کې له ۵۰۰ کرون څخه پورته مرستې د مالیې معافیت لري.",
      pledgeToggle: "✍️ له مرکز سره خپله میاشتنۍ ژمنه ثبت کړئ (اختیاري)",
      pledgeDesc: "د ادارې د خبرتیا لپاره په محرم ډول ثبتېږي.",
      pledgeName: "بشپړ نوم *", pledgePhone: "ټیلیفون یا برېښنالیک *", pledgeBtn: "میاشتنۍ ژمنه ثبت کړئ",
      pledgeOk: "✅ جزاکم الله خیراً! ستاسو میاشتنۍ ژمنه په بریالیتوب سره ثبت شوه."
    },
    so: {
      tabRec: "🔄 Tabaruc Billeed Joogto ah",
      tabOne: "💛 Tabaruc Hal Mar ah & Ololayaal",
      heroTitle: "Noqo Taageere Billeed Joogto ah (Faste gaver)",
      heroDesc: "Tabaruca billeedka ah wuxuu Nor Kultursenter Harstad siiyaa xasillooni dhaqaale oo sanadka oo dhan ah.",
      chooseAmt: "Dooro qaddarka bisha (NOK):",
      customAmtPh: "Qaddar kale (NOK)",
      choosePurpose: "Dooro ujeeddada:",
      purposes: { mosque: "Masjidka & hawlaha guud", quran: "Dugsiga Quraanka & dhallinyarada", relief: "Taageerada bulshada" },
      bankHead: "🏦 Habka 1aad: Xawaaladda Bangiga Billeedka (Fast betaling — 0% kharash)",
      lblAcc: "Koontada Bangiga", lblAmt: "Qaddarka Bisha", lblMsg: "Fariinta / Tixraaca", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Ku samee abka bangigaaga 1 daqiiqo:\n1. Fur «Fast betaling».\n2. Koobiyeey oo geli koontada, qaddarka iyo fariinta.\n3. Dooro «Månedlig» oo ku xaqiiji BankID.",
      vippsHead: "📱 Habka 2aad: Vipps Faste Betalinger (Billeed)",
      vippsBtnLive: "Bilow heshiiska Vipps ↗",
      vippsBtnLink: "Fur linkiga Vipps ↗",
      vippsNotActive: "Vipps Faste Betalinger halkan ayuu ka shaqayn doonaa marka la xiro API-ga. Hadda isticmaal bangiga ama lambarka Vipps.",
      vippsBusy: "⏳ Waxaa lagu xirmayaa Vipps...",
      vippsErr: "Vipps hadda ma furmin; fadlan isticmaal bangiga.",
      taxNote: "🧾 Canshuur-dhaafka (Skattefradrag): Tabaruca ka bilowda 500 NOK sanadkii wuxuu xaq u leeyahay canshuur-dhaaf.",
      pledgeToggle: "✍️ Diiwaangeli ballanqaadkaaga billeedka (ikhtiyaari)",
      pledgeDesc: "Si guddiga xaruntu u ogaado taageeradaada.",
      pledgeName: "Magaca oo buuxa *", pledgePhone: "Telefoon / Iimayl *", pledgeBtn: "Kaydi ballanqaadka",
      pledgeOk: "✅ Mahadsanid! Ballanqaadkaaga billeedka waa la diiwaangeliyay."
    },
    tr: {
      tabRec: "🔄 Aylık Düzenli Bağış",
      tabOne: "💛 Tek Seferlik Bağış & Kampanyalar",
      heroTitle: "Aylık Düzenli Bağışçı Olun (Faste gaver)",
      heroDesc: "Düzenli aylık katkınız, Nor Kultursenter Harstad'ın cami giderleri, ısınma, Kur'an Okulu ve toplum faaliyetleri için yıl boyu istikrar sağlar.",
      chooseAmt: "Aylık tutar seçin (NOK):",
      customAmtPh: "Diğer tutar (NOK)",
      choosePurpose: "Amaç seçin:",
      purposes: { mosque: "Cami & Genel Giderler", quran: "Kur'an Okulu & Gençlik", relief: "Sosyal Yardımlaşma" },
      bankHead: "🏦 Seçenek 1: Banka Otomatik Ödeme / AvtaleGiro (%0 komisyon – Hemen Hazır)",
      lblAcc: "Hesap Numarası", lblAmt: "Aylık Tutar", lblMsg: "Açıklama (Melding)", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Norveç banka uygulamanızda 1 dakikada kurun:\n1. «Fast betaling» menüsünü açın.\n2. Yukarıdaki hesap no, tutar ve açıklamayı yapıştırın.\n3. «Månedlig» (Aylık) seçip BankID ile onaylayın.",
      vippsHead: "📱 Seçenek 2: Vipps Düzenli Ödeme (Vipps Faste Betalinger)",
      vippsBtnLive: "Vipps Aylık Aboneliği Başlat ↗",
      vippsBtnLink: "Vipps Aylık Bağış Sayfasını Aç ↗",
      vippsNotActive: "Vipps Recurring API bağlantısı tamamlandığında doğrudan buradan aktif olacaktır. Bugün komisyonsuz banka talimatı veya aşağıdaki Vipps numarasını kullanabilirsiniz.",
      vippsBusy: "⏳ Vipps'e bağlanılıyor...",
      vippsErr: "Vipps şu anda başlatılamadı; banka talimatını kullanabilirsiniz.",
      taxNote: "🧾 Vergi İndirimi (Skattefradrag): Yıllık 500 NOK ve üzeri bağışlar vergi indirimine tabidir.",
      pledgeToggle: "✍️ Aylık bağış taahhüdünüzü merkeze bildirin (isteğe bağlı)",
      pledgeDesc: "Yönetimin aylık bütçe planlaması için gizli kayıt.",
      pledgeName: "Ad Soyad *", pledgePhone: "Telefon veya E-posta *", pledgeBtn: "Aylık Taahhüdü Kaydet",
      pledgeOk: "✅ Teşekkürler! Aylık bağış taahhüdünüz kaydedildi."
    },
    ku: {
      tabRec: "🔄 Bexşa Mehane ya Sabît",
      tabOne: "💛 Bexşa Yek-Carî & Kampanya",
      heroTitle: "Bibe Bexşkarê Mehane yê Sabît (Faste gaver)",
      heroDesc: "Alîkariya te ya mehane ya sabît ji bo mizgeft, germkirin, Dibistana Quranê û çalakiyên Nor Kultursenter Harstad aramiyê peyda dike.",
      chooseAmt: "Mîqdara mehane hilbijêre (NOK):",
      customAmtPh: "Mîqdareke din (NOK)",
      choosePurpose: "Armancê hilbijêre:",
      purposes: { mosque: "Mizgeft & Xizmetên Giştî", quran: "Dibistana Quranê & Ciwan", relief: "Alîkariya Civakî" },
      bankHead: "🏦 Rêya 1em: Veguhestina Bankê ya Mehane (Fast betaling — 0% komîsyon)",
      lblAcc: "Hejmara Hesabê", lblAmt: "Mîqdara Mehane", lblMsg: "Peyam (Melding)", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Di sepana bankê ya Norwêcê de di 1 deqîqeyê de saz bike:\n1. «Fast betaling» veke.\n2. Hejmara hesabê, mîqdar û peyamê kopî bike.\n3. «Månedlig» (Mehane) hilbijêre û bi BankID piştrast bike.",
      vippsHead: "📱 Rêya 2em: Vipps Faste Betalinger (Mehane)",
      vippsBtnLive: "Peymana Vipps a Mehane Dest Pê Bike ↗",
      vippsBtnLink: "Girêdana Vipps a Mehane Veke ↗",
      vippsNotActive: "Dema Vipps Recurring API were girêdan dê li vir rasterast bixebite. Îro tu dikarî veguhestina bankê ya mehane bikar bînî.",
      vippsBusy: "⏳ Bi Vipps re tê girêdan...",
      vippsErr: "Niha Vipps venebû; tu dikarî veguhestina bankê bikar bînî.",
      taxNote: "🧾 Kêmkirina Bacê (Skattefradrag): Bexşên ji 500 NOK salane mafê kêmkirina bacê hene.",
      pledgeToggle: "✍️ Soza xwe ya mehane li cem navendê tomar bike (bijarte)",
      pledgeDesc: "Ji bo plansaziya rêveberiyê bi nepenî tê parastin.",
      pledgeName: "Navê Temam *", pledgePhone: "Telefon an E-name *", pledgeBtn: "Soza Mehane Tomar bike",
      pledgeOk: "✅ Spas! Soza te ya bexşa mehane hat tomarkirin."
    }
  };

  let zakatDonatePrefill = null; // { amountNok, kind: "mal" | "fitr" }
  const ZAKAT_PREFILL_BANNER_9 = {
    nb: (amt, kind) => `⚖️ Beregnet ${kind === "fitr" ? "Zakat al-Fitr" : "Zakat al-Mal"}: ${amt} NOK — bruk Vipps eller bankkonto nedenfor og merk betalingen «Zakat».`,
    en: (amt, kind) => `⚖️ Calculated ${kind === "fitr" ? "Zakat al-Fitr" : "Zakat al-Mal"}: ${amt} NOK — pay via Vipps or bank account below and write "Zakat" as message.`,
    ar: (amt, kind) => `⚖️ مبلغ ${kind === "fitr" ? "زكاة الفطر" : "زكاة المال"} المحسوب: ${amt} NOK — يمكنك الدفع عبر Vipps أو الحساب البنكي أدناه مع كتابة «Zakat» في خانة الرسالة.`,
    ur: (amt, kind) => `⚖️ حساب شدہ ${kind === "fitr" ? "صدقہ فطر" : "زکوٰۃ المال"}: ${amt} NOK — نیچے Vipps یا بینک کے ذریعے ادا کریں اور «Zakat» لکھیں۔`,
    fa: (amt, kind) => `⚖️ مبلغ محاسبه‌شده ${kind === "fitr" ? "زکات فطر" : "زکات مال"}: ${amt} NOK — از طریق Vipps یا حساب بانکی زیر پرداخت کرده و «Zakat» بنویسید.`,
    ps: (amt, kind) => `⚖️ محاسبه شوې ${kind === "fitr" ? "د فطر زکات" : "د مال زکات"}: ${amt} NOK — د Vipps یا بانکي حساب له لارې یې ورکړئ او «Zakat» ولیکئ.`,
    so: (amt, kind) => `⚖️ Qaddarka ${kind === "fitr" ? "Zakat al-Fitr" : "Zakat al-Mal"}: ${amt} NOK — ku bixi Vipps ama bangiga hoose adigoo qoraya "Zakat".`,
    tr: (amt, kind) => `⚖️ Hesaplanan ${kind === "fitr" ? "Fitre" : "Zekat"}: ${amt} NOK — aşağıdaki Vipps veya banka hesabıyla ödeyip açıklamaya "Zakat" yazın.`,
    ku: (amt, kind) => `⚖️ Mîqdara ${kind === "fitr" ? "Zekata Fitrê" : "Zekata Mal"}: ${amt} NOK — bi Vipps an hesabê bankê bidin û "Zakat" binivîsin.`
  };

  function renderDonateModal() {
    const body = document.getElementById("donate-modal-body");
    if (!body) return;
    const s = S.get().settings || {};
    const visDon = (S.get().visibility) || {};
    const recCfg = s.recurringDonation || { enabled: true, amounts: [100, 200, 300, 500], vippsRecurringUrl: "", vippsRecurringApiUrl: "", avtaleGiroKid: "", taxDeductibleEnabled: false };
    const showRecurring = visDon.donationRecurring !== false && recCfg.enabled !== false;
    if (!showRecurring && donateActiveTab === "recurring") donateActiveTab = "onetime";

    const rui = RECURRING_UI[currentLang] || RECURRING_UI.nb;
    const vippsCode = (s.vippsCode || "").trim();
    const isVippsUrl = /^(https?:|vipps:)/i.test(vippsCode);
    const VIPPS_EXTRA_I18N = {
      nb: { code: "Vipps-kode / lenke:", open: "Åpne i Vipps ↗", campHead: "🎯 Aktive innsamlingskampanjer", raisedLbl: "Innsamlet", goalLbl: "Mål", zakatCta: "⚖️ Beregn Zakat & Zakat al-Fitr (NOK)" },
      en: { code: "Vipps Code / Link:", open: "Open in Vipps ↗", campHead: "🎯 Active Fundraising Campaigns", raisedLbl: "Raised", goalLbl: "Goal", zakatCta: "⚖️ Calculate Zakat & Zakat al-Fitr (NOK)" },
      ar: { code: "كود / رابط Vipps:", open: "فتح في Vipps ↗", campHead: "🎯 حملات ومشاريع التبرع الحالية", raisedLbl: "تم جمع", goalLbl: "الهدف", zakatCta: "⚖️ افتح حاسبة الزكاة وزكاة الفطر (NOK)" },
      ur: { code: "Vipps کوڈ / لنک:", open: "Vipps میں کھولیں ↗", campHead: "🎯 جاری عطیات مہمات", raisedLbl: "جمع شدہ", goalLbl: "ہدف", zakatCta: "⚖️ زکوٰۃ اور فطرانہ کیلکولیٹر کھولیں" },
      fa: { code: "کد / لینک Vipps:", open: "باز کردن در Vipps ↗", campHead: "🎯 کمپاین‌های فعال کمک مالی", raisedLbl: "جمع‌آوری‌شده", goalLbl: "هدف", zakatCta: "⚖️ ماشین‌حساب زکات و فطر (NOK)" },
      ps: { code: "د Vipps کوډ / لینک:", open: "په Vipps کې پرانیزئ ↗", campHead: "🎯 د مرستو روانې هڅې", raisedLbl: "راټول شوي", goalLbl: "موخه", zakatCta: "⚖️ د زکات او سرسایې محاسبه (NOK)" },
      so: { code: "Koodhka / Linkiga Vipps:", open: "Ku fur Vipps ↗", campHead: "🎯 Ololayaasha Tabaruca ee Socda", raisedLbl: "La ururiyay", goalLbl: "Hadafka", zakatCta: "⚖️ Xisaabi Zakada & Zakaatul Fidriga" },
      tr: { code: "Vipps Kodu / Bağlantısı:", open: "Vipps'te Aç ↗", campHead: "🎯 Aktif Bağış Kampanyaları", raisedLbl: "Toplanan", goalLbl: "Hedef", zakatCta: "⚖️ Zekât & Fitre Hesaplayıcıyı Aç (NOK)" },
      ku: { code: "Koda / Girêdana Vipps:", open: "Li Vipps Veke ↗", campHead: "🎯 Kampanyayên Bexşê yên Çalak", raisedLbl: "Komkirî", goalLbl: "Armanc", zakatCta: "⚖️ Hesabkerê Zekat û Fitrê Veke (NOK)" }
    };
    const vx = VIPPS_EXTRA_I18N[currentLang] || VIPPS_EXTRA_I18N.nb;

    const topTabsHtml = showRecurring ? `
      <div class="admin-tabs" style="margin-bottom:14px;">
        <button type="button" class="admin-tab-btn ${donateActiveTab === "recurring" ? "active" : ""}" data-donate-tab="recurring">${U.escapeHtml(rui.tabRec)}</button>
        <button type="button" class="admin-tab-btn ${donateActiveTab === "onetime" ? "active" : ""}" data-donate-tab="onetime">${U.escapeHtml(rui.tabOne)}</button>
      </div>` : "";

    if (showRecurring && donateActiveTab === "recurring") {
      const presetAmts = (Array.isArray(recCfg.amounts) && recCfg.amounts.length) ? recCfg.amounts : [100, 200, 300, 500];
      const bankAcc = s.bankAccount || "4750.00.00000";
      const purposeText = (rui.purposes && rui.purposes[recurringPurposeKey]) || "Moské";
      const refMessage = `Fast giver – ${recurringPurposeKey === "quran" ? "Koranskolen" : (recurringPurposeKey === "relief" ? "Sosial stotte" : "Nor Kultursenter")}`;

      body.innerHTML = `
        ${topTabsHtml}
        <div class="rec-hero-box">
          <h4>🔄 ${U.escapeHtml(rui.heroTitle)}</h4>
          <p>${U.escapeHtml(rui.heroDesc)}</p>
        </div>

        <div class="form-grid-2" style="margin-bottom:12px;">
          <div>
            <label style="font-weight:800;font-size:0.86rem;color:var(--andalus-deep);display:block;">${U.escapeHtml(rui.chooseAmt)}</label>
            <div class="rec-amt-pills">
              ${presetAmts.map(a => `<button type="button" class="rec-amt-btn ${recurringAmount === a ? "active" : ""}" data-rec-amt="${a}">${a} NOK</button>`).join("")}
            </div>
            <input type="number" id="rec-custom-amt" class="form-control" min="20" step="10" value="${recurringAmount}" placeholder="${U.escapeHtml(rui.customAmtPh)}" />
          </div>
          <div>
            <label for="rec-purpose-sel" style="font-weight:800;font-size:0.86rem;color:var(--andalus-deep);display:block;margin-bottom:8px;">${U.escapeHtml(rui.choosePurpose)}</label>
            <select id="rec-purpose-sel" class="form-control">
              <option value="mosque" ${recurringPurposeKey === "mosque" ? "selected" : ""}>🕌 ${U.escapeHtml(rui.purposes.mosque)}</option>
              <option value="quran" ${recurringPurposeKey === "quran" ? "selected" : ""}>📖 ${U.escapeHtml(rui.purposes.quran)}</option>
              <option value="relief" ${recurringPurposeKey === "relief" ? "selected" : ""}>🤝 ${U.escapeHtml(rui.purposes.relief)}</option>
            </select>
            ${recCfg.taxDeductibleEnabled ? `<div class="alert-box alert-info" style="margin-top:10px;font-size:0.8rem;">${U.escapeHtml(rui.taxNote)}</div>` : ""}
          </div>
        </div>

        <div class="form-grid-2">
          <!-- Path 1: Instant Bank Standing Order / AvtaleGiro -->
          <div class="board-card" style="border-color:#c99738;">
            <h4 style="margin:0 0 10px;color:var(--andalus-deep);font-size:0.95rem;">${U.escapeHtml(rui.bankHead)}</h4>
            <div class="rec-copy-row">
              <div><small>${U.escapeHtml(rui.lblAcc)}</small><strong dir="ltr">${U.escapeHtml(bankAcc)}</strong></div>
              <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(bankAcc)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            </div>
            <div class="rec-copy-row">
              <div><small>${U.escapeHtml(rui.lblAmt)}</small><strong id="rec-bank-amt-disp" dir="ltr">${recurringAmount} NOK / mnd</strong></div>
              <button type="button" class="btn btn-outline btn-sm" id="rec-copy-amt-btn" data-copy-val="${recurringAmount}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            </div>
            <div class="rec-copy-row">
              <div><small>${U.escapeHtml(rui.lblMsg)}</small><strong id="rec-bank-msg-disp" dir="ltr">${U.escapeHtml(refMessage)}</strong></div>
              <button type="button" class="btn btn-outline btn-sm" id="rec-copy-msg-btn" data-copy-val="${U.escapeHtml(refMessage)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            </div>
            ${recCfg.avtaleGiroKid ? `
              <div class="rec-copy-row">
                <div><small>${U.escapeHtml(rui.lblKid)}</small><strong dir="ltr">${U.escapeHtml(recCfg.avtaleGiroKid)}</strong></div>
                <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(recCfg.avtaleGiroKid)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
              </div>` : ""}
            <p style="margin:8px 0 0;font-size:0.8rem;color:var(--ink-muted);line-height:1.65;white-space:pre-line;">${U.escapeHtml(rui.bankSteps)}</p>
          </div>

          <!-- Path 2: Vipps Faste Betalinger (Recurring API + Direct Link Ready) -->
          <div class="board-card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <h4 style="margin:0 0 10px;color:var(--andalus-deep);font-size:0.95rem;">${U.escapeHtml(rui.vippsHead)}</h4>
              ${recCfg.vippsRecurringApiUrl ? `
                <button type="button" id="btn-start-vipps-recurring-api" class="btn" style="width:100%;background:var(--vipps,#ff5b24);color:#fff;font-weight:800;padding:11px 14px;border-radius:10px;">
                  💛 ${U.escapeHtml(rui.vippsBtnLive)} (<span id="rec-vipps-amt-lbl">${recurringAmount}</span> NOK)
                </button>
                <div id="rec-vipps-api-msg" class="alert-box alert-warn" style="display:none;margin-top:8px;font-size:0.82rem;"></div>
              ` : (recCfg.vippsRecurringUrl ? `
                <a href="${safeHref(recCfg.vippsRecurringUrl)}" target="_blank" rel="noopener noreferrer" class="btn" style="width:100%;display:inline-flex;justify-content:center;background:var(--vipps,#ff5b24);color:#fff;font-weight:800;padding:11px 14px;border-radius:10px;">
                  💛 ${U.escapeHtml(rui.vippsBtnLink)}
                </a>
              ` : `
                <div class="alert-box alert-info" style="font-size:0.82rem;line-height:1.6;">${U.escapeHtml(rui.vippsNotActive)}</div>
              `)}

              <div class="rec-copy-row" style="margin-top:10px;">
                <div><small>${U.escapeHtml(U.tMain("donateVippsLbl"))}</small><strong style="color:var(--vipps);" dir="ltr">${U.escapeHtml(s.vippsNumber || "123456")}</strong></div>
                <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(s.vippsNumber || "123456")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
              </div>
              ${s.vippsQrImage ? `<div style="text-align:center;margin-top:8px;"><img src="${U.escapeHtml(U.safeMediaUrl ? U.safeMediaUrl(s.vippsQrImage) : s.vippsQrImage)}" alt="Vipps QR" style="width:128px;height:128px;object-fit:contain;margin:0 auto;border:1px solid var(--border);border-radius:10px;" /></div>` : ""}
            </div>
            <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border);font-size:0.79rem;color:var(--ink-muted);">
              <strong>${U.escapeHtml(U.tMain("footerOrgName"))}</strong> • ${U.escapeHtml(U.tMain("footerOrgNr"))}
            </div>
          </div>
        </div>

        <!-- Optional Monthly Donor Pledge Registration -->
        <details style="margin-top:14px;border:1px solid var(--border);border-radius:12px;padding:12px;background:#f8fbff;">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.88rem;">${U.escapeHtml(rui.pledgeToggle)}</summary>
          <p style="margin:8px 0 10px;font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(rui.pledgeDesc)}</p>
          <form id="rec-pledge-form">
            <div class="form-grid-2">
              <div class="form-group"><label>${U.escapeHtml(rui.pledgeName)}</label><input type="text" id="rec-pl-name" class="form-control" required /></div>
              <div class="form-group"><label>${U.escapeHtml(rui.pledgePhone)}</label><input type="text" id="rec-pl-contact" class="form-control" dir="ltr" required /></div>
            </div>
            <button type="submit" class="btn btn-primary btn-sm">${U.escapeHtml(rui.pledgeBtn)}</button>
            <div id="rec-pl-feedback" class="alert-box alert-success" style="display:none;margin-top:8px;font-size:0.84rem;"></div>
          </form>
        </details>
      `;

      const syncRecurringDisplays = () => {
        const amtDisp = document.getElementById("rec-bank-amt-disp");
        const amtCopy = document.getElementById("rec-copy-amt-btn");
        const vLbl = document.getElementById("rec-vipps-amt-lbl");
        if (amtDisp) amtDisp.textContent = `${recurringAmount} NOK / mnd`;
        if (amtCopy) amtCopy.dataset.copyVal = String(recurringAmount);
        if (vLbl) vLbl.textContent = String(recurringAmount);
        body.querySelectorAll(".rec-amt-btn").forEach(b => {
          b.classList.toggle("active", Number(b.dataset.recAmt) === recurringAmount);
        });
      };

      body.querySelectorAll(".rec-amt-btn").forEach(btn => btn.addEventListener("click", () => {
        recurringAmount = Number(btn.dataset.recAmt) || 200;
        const inp = document.getElementById("rec-custom-amt");
        if (inp) inp.value = String(recurringAmount);
        syncRecurringDisplays();
      }));

      const custInp = document.getElementById("rec-custom-amt");
      if (custInp) custInp.addEventListener("input", () => {
        const v = Math.round(Number(custInp.value));
        if (Number.isFinite(v) && v >= 20) {
          recurringAmount = v;
          syncRecurringDisplays();
        }
      });

      const purpSel = document.getElementById("rec-purpose-sel");
      if (purpSel) purpSel.addEventListener("change", () => {
        recurringPurposeKey = purpSel.value || "mosque";
        const newRef = `Fast giver – ${recurringPurposeKey === "quran" ? "Koranskolen" : (recurringPurposeKey === "relief" ? "Sosial stotte" : "Nor Kultursenter")}`;
        const mDisp = document.getElementById("rec-bank-msg-disp");
        const mCopy = document.getElementById("rec-copy-msg-btn");
        if (mDisp) mDisp.textContent = newRef;
        if (mCopy) mCopy.dataset.copyVal = newRef;
      });

      const apiBtn = document.getElementById("btn-start-vipps-recurring-api");
      if (apiBtn && recCfg.vippsRecurringApiUrl) {
        apiBtn.addEventListener("click", async () => {
          const msgEl = document.getElementById("rec-vipps-api-msg");
          const origHtml = apiBtn.innerHTML;
          apiBtn.disabled = true;
          apiBtn.textContent = rui.vippsBusy;
          if (msgEl) msgEl.style.display = "none";
          const vCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
          const vTimer = vCtrl ? setTimeout(() => vCtrl.abort(), 10000) : null;
          try {
            const res = await fetch(recCfg.vippsRecurringApiUrl, {
              method: "POST",
              referrerPolicy: "no-referrer",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                amountNok: recurringAmount,
                purpose: purposeText,
                interval: "MONTH",
                lang: currentLang
              }),
              ...(vCtrl ? { signal: vCtrl.signal } : {})
            });
            const data = await res.json();
            if (res.ok && data && data.vippsConfirmationUrl) {
              let vUrl = null;
              try { vUrl = new URL(String(data.vippsConfirmationUrl).trim()); } catch {}
              const isTrustedVipps = Boolean(
                vUrl && vUrl.protocol === "https:" &&
                (vUrl.hostname === "vipps.no" || vUrl.hostname.endsWith(".vipps.no"))
              );
              if (isTrustedVipps) {
                window.location.href = vUrl.href;
                return;
              }
            }
            throw new Error((data && data.error) || "Vipps error");
          } catch {
            if (msgEl) { msgEl.style.display = "block"; msgEl.textContent = "⚠️ " + rui.vippsErr; }
          } finally {
            if (vTimer) clearTimeout(vTimer);
            apiBtn.disabled = false;
            apiBtn.innerHTML = origHtml;
          }
        });
      }

      const plForm = document.getElementById("rec-pledge-form");
      if (plForm) plForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nm = document.getElementById("rec-pl-name").value.trim();
        const ct = document.getElementById("rec-pl-contact").value.trim();
        if (!nm || !ct) return;
        if (typeof S.addRecurringPledge === "function") {
          S.addRecurringPledge({
            name: nm,
            phone: ct.includes("@") ? "" : ct,
            email: ct.includes("@") ? ct : "",
            amountNok: recurringAmount,
            purpose: purposeText,
            method: "Fast giver"
          });
        }
        const fb = document.getElementById("rec-pl-feedback");
        if (fb) { fb.style.display = "block"; fb.textContent = rui.pledgeOk; }
        plForm.reset();
      });
      return;
    }

    // TAB 2: ONE-TIME DONATIONS & FUNDRAISING CAMPAIGNS
    const activeCampaigns = visDon.donationCampaigns === false ? [] : (s.donationCampaigns || []).filter(c => c && c.active !== false);

    const campaignsHtml = activeCampaigns.length ? `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${U.escapeHtml(vx.campHead)}</h4>
      <div class="don-campaigns-wrap">
        ${activeCampaigns.map(c => {
          const target = Math.max(1, Number(c.targetNok) || 1);
          const raised = Math.max(0, Number(c.raisedNok) || 0);
          const pct = Math.min(100, Math.round((raised / target) * 100));
          const cVipps = (c.vippsCode || "").trim() || (s.vippsNumber || "123456");
          const cIsUrl = /^(https?:|vipps:)/i.test(cVipps);
          return `
            <div class="don-camp-card">
              <div>
                <div class="don-camp-head">
                  <h5 class="don-camp-title">${U.escapeHtml(U.pickLang(c.title, currentLang))}</h5>
                  <span class="don-pct-pill">${pct}%</span>
                </div>
                <p class="don-camp-desc">${U.escapeHtml(U.pickLang(c.desc, currentLang))}</p>
              </div>
              <div>
                <div class="don-prog-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="don-prog-fill" style="width:${pct}%;"></div>
                </div>
                <div class="don-camp-meta" style="margin-top:6px;">
                  <span dir="ltr">${formatNokNum(raised)} / ${formatNokNum(target)} NOK</span>
                  ${cIsUrl
                    ? `<a href="${safeHref(cVipps)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="background:var(--vipps);color:#fff;padding:3px 9px;font-size:0.74rem;">${U.escapeHtml(vx.open)}</a>`
                    : `<button type="button" class="btn btn-gold btn-sm" style="padding:3px 9px;font-size:0.74rem;" data-copy-val="${U.escapeHtml(cVipps)}">📋 Vipps ${U.escapeHtml(cVipps)}</button>`}
                </div>
              </div>
            </div>`;
        }).join("")}
      </div>` : "";

    const zkPrefillHtml = (zakatDonatePrefill && zakatDonatePrefill.amountNok > 0) ? `
      <div class="alert-box alert-success" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <span style="font-size:0.86rem;font-weight:700;">${U.escapeHtml((ZAKAT_PREFILL_BANNER_9[currentLang] || ZAKAT_PREFILL_BANNER_9.nb)(formatNokNum(zakatDonatePrefill.amountNok), zakatDonatePrefill.kind))}</span>
        <button type="button" class="btn btn-gold btn-sm" data-copy-val="${zakatDonatePrefill.amountNok}">📋 ${formatNokNum(zakatDonatePrefill.amountNok)} NOK</button>
      </div>` : "";

    body.innerHTML = `
      ${topTabsHtml}
      ${zkPrefillHtml}
      <div style="text-align:center;margin-bottom:14px;">
        <img src="images/icon-vipps.png?v=11.54" alt="Vipps" width="66" height="66" loading="lazy" decoding="async" style="width:66px;height:66px;margin:0 auto 6px;" />
        <p style="margin:0 0 10px;font-size:0.9rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateNote"))}</p>
        ${(!visDon.services || visDon.services.zakat !== false) ? `<button type="button" class="btn btn-outline btn-sm" data-modal="modal-zakat">${U.escapeHtml(vx.zakatCta)}</button>` : ""}
      </div>

      ${campaignsHtml}

      <div class="form-grid-2">
        <div class="board-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <div style="font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateVippsLbl"))}</div>
              <strong style="font-size:1.35rem;color:var(--vipps);" dir="ltr">${U.escapeHtml(s.vippsNumber || "123456")}</strong>
            </div>
            <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(s.vippsNumber || "123456")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
          </div>
          ${vippsCode ? `
            <div style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div style="min-width:0;flex:1;">
                <div style="font-size:0.8rem;color:var(--ink-muted);">${U.escapeHtml(vx.code)}</div>
                <code style="font-size:0.88rem;color:var(--andalus-deep);word-break:break-all;font-weight:700;" dir="ltr">${U.escapeHtml(vippsCode)}</code>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(vippsCode)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
                ${isVippsUrl ? `<a href="${safeHref(vippsCode)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="background:var(--vipps);color:#fff;">${U.escapeHtml(vx.open)}</a>` : ""}
              </div>
            </div>` : ""}
          ${s.vippsQrImage ? `<div style="text-align:center;margin-top:12px;"><img src="${U.escapeHtml(U.safeMediaUrl ? U.safeMediaUrl(s.vippsQrImage) : s.vippsQrImage)}" alt="Vipps QR" width="165" height="165" loading="lazy" decoding="async" style="width:165px;height:165px;object-fit:contain;margin:0 auto;border:1px solid var(--border);border-radius:10px;" /></div>` : ""}
        </div>

        <div class="board-card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <div style="font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateBankLbl"))}</div>
              <strong style="font-size:1.15rem;color:var(--andalus-deep);" dir="ltr">${U.escapeHtml(s.bankAccount || "4750.00.00000")}</strong>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(s.bankAccount || "4750.00.00000")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
          </div>
          <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--border);font-size:0.82rem;color:var(--ink-muted);">
            <strong>${U.escapeHtml(U.tMain("footerOrgName"))}</strong><br/>
            ${U.escapeHtml(U.tMain("footerOrgNr"))}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 12A. COMPREHENSIVE 7-LANGUAGE ISLAMIC ENCYCLOPEDIA + NORTHERN NORWAY + QAF AI
  // =========================================================================
  let encActiveCat = "all"; // "all" | "north_norway" | "islam_pillars" | "iman_pillars" | "worship" | "family_ethics"
  let encSearchQuery = "";
  let encEnumQuery = "";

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
    nb: { btn: "A4-hefte", title: "Skriv ut som komplett A4-hefte med forside og innholdsfortegnelse", toc: "Innholdsfortegnelse", items: "emner", issued: "Utgitt av", verse: "«Si: Er de som vet likestilt med de som ikke vet?» (Koranen 39:9)", openPrayer: "🕌 Åpne interaktiv bønneguide", openZakat: "🧮 Åpne Zakat-kalkulator", openNorth: "❄️ Se regler for Nord-Norge", openWudu: "💧 Åpne interaktiv Wudu-guide" },
    en: { btn: "A4 Booklet", title: "Print as a Deluxe A4 Booklet with Cover & Table of Contents", toc: "Table of Contents", items: "topics", issued: "Published by", verse: "“Say: Are those who know equal to those who do not know?” (Quran 39:9)", openPrayer: "🕌 Open Interactive Prayer Guide", openZakat: "🧮 Open Zakah Calculator", openNorth: "❄️ View North Norway Rulings", openWudu: "💧 Open Interactive Wudu Guide" },
    ar: { btn: "كتيب A4", title: "طباعة القسم ككتيب A4 فاخر بغلاف وفهرس محتويات", toc: "فهرس المحتويات", items: "موضوعاً", issued: "إصدار", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ [الزمر: 9]", openPrayer: "🕌 افتح دليل الصلاة التفاعلي", openZakat: "🧮 افتح حاسبة الزكاة", openNorth: "❄️ راجع أحكام شمال النرويج", openWudu: "💧 افتح دليل الوضوء التفاعلي" },
    ur: { btn: "A4 کتابچہ", title: "غلاف اور فہرست کے ساتھ A4 کتابچہ پرنٹ کریں", toc: "فہرستِ مضامین", items: "موضوعات", issued: "اشاعت", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (39:9)", openPrayer: "🕌 نماز کا انٹرایکٹو گائیڈ کھولیں", openZakat: "🧮 زکوٰۃ کیلکولیٹر کھولیں", openNorth: "❄️ شمالی ناروے کے احکام دیکھیں", openWudu: "💧 انٹرایکٹو وضو گائیڈ کھولیں" },
    fa: { btn: "کتابچه A4", title: "چاپ به صورت کتابچه A4 با جلد و فهرست مطالب", toc: "فهرست مطالب", items: "موضوع", issued: "انتشار", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (۳۹:۹)", openPrayer: "🕌 راهنمای تعاملی نماز", openZakat: "🧮 ماشین‌حساب زکات", openNorth: "❄️ احکام شمال نروژ", openWudu: "💧 راهنمای تعاملی وضو" },
    ps: { btn: "A4 کتابچه", title: "له پوښ او فهرست سره د A4 کتابچې چاپ", toc: "د منځپانګو فهرست", items: "موضوعات", issued: "خپرونه", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (۳۹:۹)", openPrayer: "🕌 د لمانځه تعاملي لارښود", openZakat: "🧮 د زکات محاسبه کوونکی", openNorth: "❄️ د شمالي ناروې احکام", openWudu: "💧 د اودس تعاملي لارښود" },
    so: { btn: "Buug A4", title: "Daabac Buug A4 ah oo leh dabool iyo tusmo", toc: "Tusmada Mawduucyada", items: "mawduuc", issued: "Waxaa daabacay", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (39:9)", openPrayer: "🕌 Fur Hagaha Salaadda", openZakat: "🧮 Fur Xisaabiyaha Zakada", openNorth: "❄️ Eeg Axkaamta Waqooyiga Norway", openWudu: "💧 Fur Hagaha Weesada" },
    tr: { btn: "A4 Kitapçık", title: "Kapak ve İçindekiler ile A4 Kitapçık olarak yazdır", toc: "İçindekiler", items: "konu", issued: "Yayınlayan", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (39:9)", openPrayer: "🕌 Etkileşimli Namaz Rehberi", openZakat: "🧮 Zekât Hesaplayıcı", openNorth: "❄️ Kuzey Norveç Hükümleri", openWudu: "💧 Etkileşimli Abdest Rehberi" },
    ku: { btn: "Pirtûkok A4", title: "Wek Pirtûkoka A4 bi berg û pêrist çap bike", toc: "Pêrist", items: "mijar", issued: "Weşan", verse: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ (39:9)", openPrayer: "🕌 Rêbera Nimêjê Veke", openZakat: "🧮 Hesabkerê Zekatê Veke", openNorth: "❄️ Rêzikên Bakurê Norwêcê", openWudu: "💧 Rêbera Destnimêjê Veke" }
  };

  function buildEncyclopediaBookletHtml(cfg) {
    const o = cfg || {};
    const bk = ENC_BOOKLET_9[currentLang] || ENC_BOOKLET_9.nb;
    const isRtl = typeof o.isRtl === "boolean" ? o.isRtl : isRtlLangCode(currentLang);
    const orgName = U.tMain("footerOrgName") || "Nor Kultursenter Harstad";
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
          <img src="images/logo-main.png?v=11.54" class="nks-booklet-cover-logo print-keep-color" alt="${U.escapeHtml(orgName)}" width="92" height="92" loading="eager" decoding="sync" />
          <div class="nks-booklet-cover-org">${U.escapeHtml(orgName)}</div>
          <div class="nks-booklet-cover-sub">${U.escapeHtml(orgAddr)} • ${U.escapeHtml(orgNr)}</div>
        </div>
        <div>
          <div class="nks-booklet-cover-rule"></div>
          <h1 class="nks-booklet-cover-title">${U.escapeHtml(secTitle)}</h1>
          <div class="nks-booklet-cover-verse">${U.escapeHtml(verseStr)}</div>
          <div class="nks-booklet-cover-rule"></div>
        </div>
        <div class="nks-booklet-cover-meta">
          <div>${U.escapeHtml(bk.issued)}: <strong>${U.escapeHtml(orgName)}</strong> • <span dir="ltr">${U.escapeHtml(todayStr)}</span>${tocList.length ? ` • ${tocList.length} ${U.escapeHtml(bk.items)}` : ""}</div>
          <div dir="ltr" style="color:#0b2239;font-weight:700;margin-top:3px;">${U.escapeHtml(directUrl)}</div>
        </div>
      </div>`;

    const tocHtml = tocList.length ? `
      <div class="nks-booklet-toc">
        <div class="nks-booklet-toc-title">${U.escapeHtml(bk.toc)} (${tocList.length})</div>
        ${tocList.map((t, idx) => `<div class="nks-booklet-toc-item"><strong>${idx + 1}.</strong> ${U.escapeHtml(t)}</div>`).join("")}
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

  const THEME_TOGGLE_9 = {
    nb: { toDark: "Bytt til mørk modus (skånsom om vinteren)", toLight: "Bytt til lys modus" },
    en: { toDark: "Switch to Dark Mode", toLight: "Switch to Light Mode" },
    ar: { toDark: "التبديل إلى الوضع الليلي الهادئ", toLight: "التبديل إلى الوضع النهاري" },
    ur: { toDark: "ڈارک موڈ آن کریں", toLight: "لائٹ موڈ آن کریں" },
    fa: { toDark: "فعال‌سازی حالت شب", toLight: "فعال‌سازی حالت روز" },
    ps: { toDark: "د شپې حالت فعال کړئ", toLight: "د ورځې حالت فعال کړئ" },
    so: { toDark: "U beddel qaabka habeenka", toLight: "U beddel qaabka maalinta" },
    tr: { toDark: "Karanlık moda geç", toLight: "Aydınlık moda geç" },
    ku: { toDark: "Biguherîne moda tarî", toLight: "Biguherîne moda ronî" }
  };

  const QURAN_BOOK_NAME_9 = {
    nb: "Koranen", en: "Quran", ar: "", ur: "قرآن", fa: "قرآن", ps: "قرآن", so: "Quraanka", tr: "Kur'an", ku: "Quran"
  };

  function formatLocalizedQuranRefHtml(qRef, lang) {
    const raw = String(qRef || "").trim();
    if (!raw) return "";
    const arSpan = `<span dir="rtl" lang="ar">${U.escapeHtml(raw)}</span>`;
    if (lang === "ar") return arSpan;
    const nums = [];
    raw.replace(/(\d{1,3}:\d{1,3}(?:[–-]\d{1,3})?)/g, (_, m) => { if (!nums.includes(m)) nums.push(m); return ""; });
    if (!nums.length) return arSpan;
    const bkLbl = QURAN_BOOK_NAME_9[lang] || "Quran";
    return `<span class="enc-qref-num" dir="ltr">${U.escapeHtml(bkLbl)} ${U.escapeHtml(nums.join(", "))}</span> <span class="enc-qref-sep">•</span> ${arSpan}`;
  }

    function resolveEncEntryDeepLink(it) {
    const cat = (it && it.cat) || "";
    const modeMap = {
      scientific_miracles: "science",
      linguistic_miracles: "lang",
      dialogue_apologetics: "dialogue",
      north_norway: "north",
      foundations: "foundations",
      islam_pillars: "islam_pillars",
      iman_pillars: "iman_pillars",
      worship: "worship",
      family_ethics: "family_ethics"
    };
    const mKey = modeMap[cat] || "all";
    const base = `${getSiteOriginUrl()}?open=encyclopedia`;
    if (it && it.id) {
      return mKey !== "all"
        ? `${base}&mode=${encodeURIComponent(mKey)}&entry=${encodeURIComponent(it.id)}`
        : `${base}&entry=${encodeURIComponent(it.id)}`;
    }
    return mKey !== "all" ? `${base}&mode=${encodeURIComponent(mKey)}` : base;
  }

  function buildEncScholarQuoteHtml(item, isPrint) {
    if (!item || !item.scholarQuote) return "";
    const qText = U.pickLang(item.scholarQuote.text, currentLang);
    const qAuth = U.pickLang(item.scholarQuote.author, currentLang);
    if (!qText) return "";
    const ct = ENC_CARD_TOOLS_9[currentLang] || ENC_CARD_TOOLS_9.nb;
    return `
      <blockquote class="enc-scholar-quote ${isPrint ? "is-print-quote" : ""}">
        <div class="enc-quote-lbl">${U.escapeHtml(ct.quoteLbl)}</div>
        <div class="enc-quote-text">${U.escapeHtml(qText)}</div>
        ${qAuth ? `<div class="enc-quote-author">— ${U.escapeHtml(qAuth)}</div>` : ""}
      </blockquote>`;
  }

  function getAllEncyclopediaEntries() {
    const cms = getSiteCms();
    const ovMap = cms.encyclopediaOverrides || {};
    const rawBuiltin = [
      ...(Array.isArray(window.NKS_ENCYCLOPEDIA_ENTRIES) ? window.NKS_ENCYCLOPEDIA_ENTRIES : []),
      ...(Array.isArray(window.NKS_DIALOGUE_ENTRIES) ? window.NKS_DIALOGUE_ENTRIES : []),
      ...(Array.isArray(window.NKS_SCI_MIRACLES_ENTRIES) ? window.NKS_SCI_MIRACLES_ENTRIES : []),
      ...(Array.isArray(window.NKS_LANG_MIRACLES_ENTRIES) ? window.NKS_LANG_MIRACLES_ENTRIES : [])
    ];
    const builtin = rawBuiltin
      .filter(e => e && !(ovMap[e.id] && ovMap[e.id].hidden))
      .map(e => {
        const ov = ovMap[e.id];
        if (!ov) return e;
        return {
          ...e,
          title: ov.title ? { ...(e.title || {}), ...ov.title } : e.title,
          claim: ov.claim ? { ...(e.claim || {}), ...ov.claim } : e.claim,
          body: ov.body ? { ...(e.body || {}), ...ov.body } : e.body,
          scholarQuote: ov.scholarQuote ? {
            author: ov.scholarQuote.author ? { ...((e.scholarQuote && e.scholarQuote.author) || {}), ...ov.scholarQuote.author } : (e.scholarQuote && e.scholarQuote.author),
            text: ov.scholarQuote.text ? { ...((e.scholarQuote && e.scholarQuote.text) || {}), ...ov.scholarQuote.text } : (e.scholarQuote && e.scholarQuote.text)
          } : e.scholarQuote,
          quranRefs: ov.quranRefs !== undefined ? ov.quranRefs : e.quranRefs,
          hadithRefs: ov.hadithRefs !== undefined ? ov.hadithRefs : e.hadithRefs,
          sources: ov.sources !== undefined ? ov.sources : e.sources
        };
      });
    const custom = ((S.get().settings && S.get().settings.customEncyclopedia) || []).filter(e => e && e.visible !== false);
    const vis = (S.get().visibility) || {};
    const combined = [...custom, ...builtin];
    return combined.filter(e => {
      if (e.cat === "north_norway" && vis.encyclopediaNorthNorway === false) return false;
      if (e.cat === "foundations" && vis.encyclopediaFoundations === false) return false;
      if (e.cat === "dialogue_apologetics" && vis.encyclopediaDialogue === false) return false;
      if (e.cat === "scientific_miracles" && vis.encyclopediaSciMiracles === false) return false;
      if (e.cat === "linguistic_miracles" && vis.encyclopediaLangMiracles === false) return false;
      return true;
    });
  }

  let encDialoguePath = "all";
  let encDialogueTopic = "all";
  let encDialogueScholar = "all";
  let encSciDomain = "all";
  let encLangGate = "all";
  let encFavOnly = false;
  let encOpenEntryId = "";

  function loadEncFavorites() {
    try {
      const a = JSON.parse(localStorage.getItem("nks_enc_favorites_v1") || "[]");
      return new Set(Array.isArray(a) ? a : []);
    } catch { return new Set(); }
  }
  function saveEncFavorites(setObj) {
    try { localStorage.setItem("nks_enc_favorites_v1", JSON.stringify(Array.from(setObj).slice(0, 80))); } catch {}
  }
  function loadDlgReadSet() {
    try {
      const a = JSON.parse(localStorage.getItem("nks_dlg_read_v1") || "[]");
      return new Set(Array.isArray(a) ? a : []);
    } catch { return new Set(); }
  }
  function saveDlgReadSet(setObj) {
    try { localStorage.setItem("nks_dlg_read_v1", JSON.stringify(Array.from(setObj).slice(0, 120))); } catch {}
  }
  function resolveQuranPageFromRef(refStr) {
    if (!refStr) return 0;
    const m = String(refStr).match(/(\d{1,3})\s*:/) || String(refStr).match(/\((\d{1,3})\)/);
    if (!m) return 0;
    const sNum = parseInt(m[1], 10);
    const hit = QURAN_SURAHS.find(s => s[0] === sNum);
    return hit ? hit[3] : 0;
  }

  const ENC_CAT_ICON_MAP = {
    all: "encyclopedia",
    foundations: "faith",
    dialogue_apologetics: "miracles-dialogue",
    scientific_miracles: "miracles-science",
    linguistic_miracles: "miracles-lang",
    north_norway: "north-norway",
    islam_pillars: "kaaba",
    iman_pillars: "faith",
    worship: "wudu",
    family_ethics: "family"
  };

  async function launchQafAiSearch(questionText, includeNorthCtx) {
    const s = S.get().settings || {};
    const ui = (window.NKS_ENCYCLOPEDIA_UI && (window.NKS_ENCYCLOPEDIA_UI[currentLang] || window.NKS_ENCYCLOPEDIA_UI.nb)) || {};
    const qafUrl = (s.qafUrl || "https://qaf.ai/").trim();
    const qafApi = (s.qafApiEndpoint || "").trim();

    let finalQ = String(questionText || "").trim();
    if (finalQ && includeNorthCtx) {
      const ctxMap = {
        nb: " (Bosatt i Nord-Norge – Harstad)",
        en: " (Living in Northern Norway – Harstad)",
        ar: " (أقيم في شمال النرويج – هارستاد)",
        so: " (Waxaan ku noolahay Waqooyiga Norway – Harstad)",
        tr: " (Kuzey Norveç – Harstad'da yaşıyorum)",
        ku: " (Li Bakurê Norwêcê – Harstad dijîm)",
        ur: " (شمالی ناروے – ہارسٹاڈ میں مقیم ہوں)",
        fa: " (ساکن شمال ناروی – هارستاد هستم)",
        ps: " (په شمالي ناروې – هارسټاد کې اوسېږم)"
      };
      const ctxTag = ctxMap[currentLang] || ctxMap.en;
      if (!finalQ.includes("Harstad") && !finalQ.includes("هارستاد")) finalQ += ctxTag;
    }

    if (finalQ && navigator.clipboard) {
      try { await navigator.clipboard.writeText(finalQ); } catch {}
    }

    // If an admin-configured Qaf API endpoint exists, query it live inside the modal
    if (qafApi && U.isSafeHttpsUrl && U.isSafeHttpsUrl(qafApi) && finalQ) {
      const replyEl = document.getElementById("enc-qaf-reply-box");
      if (replyEl) {
        replyEl.style.display = "block";
        replyEl.textContent = ui.qafApiLoading || "Loading...";
      }
      const qCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const qTimer = qCtrl ? setTimeout(() => qCtrl.abort(), 9000) : null;
      try {
        const res = await fetch(qafApi, {
          method: "POST",
          referrerPolicy: "no-referrer",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: finalQ, lang: currentLang }),
          ...(qCtrl ? { signal: qCtrl.signal } : {})
        });
        const data = await res.json();
        const ans = data && (data.answer || data.response || data.text);
        if (res.ok && ans && replyEl) {
          replyEl.textContent = ans;
          return;
        }
      } catch {}
      finally {
        if (qTimer) clearTimeout(qTimer);
      }
      if (replyEl) replyEl.textContent = ui.qafApiErr || "";
    }

    if (finalQ && typeof window.NKS_TOAST === "function") {
      window.NKS_TOAST(ui.qafCopied || "✅ Copied!", "success", 5500);
    }
    const targetUrl = finalQ ? (qafUrl + (qafUrl.includes("?") ? "&" : "?") + "q=" + encodeURIComponent(finalQ)) : qafUrl;
    window.open(targetUrl, "_blank", "noopener,noreferrer");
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

  const ENC_SHARE_CARD_BTN_9 = {
    nb: "🖼️ Del som bildekort (WhatsApp)",
    en: "🖼️ Share as Image Card (WhatsApp)",
    ar: "🖼️ مشاركة كبطاقة صورة (واتساب)",
    so: "🖼️ La wadaag Kaadh Sawir ah",
    tr: "🖼️ Görsel Kart Olarak Paylaş",
    ku: "🖼️ Wek Karta Wêneyî Parve bike",
    ur: "🖼️ بطور تصویری کارڈ شیئر کریں",
    fa: "🖼️ اشتراک به‌صورت کارت تصویری",
    ps: "🖼️ د انځور کارت په توګه شریک کړئ"
  };

  async function shareEncyclopediaCardImage(item) {
    if (!item) return;
    try {
      const W = 1080, H = 1080;
      const cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      const ctx = cv.getContext("2d");
      const isRtl = ["ar", "ur", "fa", "ps"].includes(currentLang);
      const tStr = U.pickLang(item.title, currentLang);
      const cStr = item.claim ? U.pickLang(item.claim, currentLang) : "";
      const bStr = U.pickLang(item.body, currentLang);

      const isSci = item.cat === "scientific_miracles";
      const isDlg = item.cat === "dialogue_apologetics";
      const isLang = item.cat === "linguistic_miracles";

      const langUi = (window.NKS_LANG_MIRACLES_UI && (window.NKS_LANG_MIRACLES_UI[currentLang] || window.NKS_LANG_MIRACLES_UI.nb)) || {};
      const sciUi = (window.NKS_SCI_MIRACLES_UI && (window.NKS_SCI_MIRACLES_UI[currentLang] || window.NKS_SCI_MIRACLES_UI.nb)) || {};
      const dlgUi = (window.NKS_DIALOGUE_UI && (window.NKS_DIALOGUE_UI[currentLang] || window.NKS_DIALOGUE_UI.nb)) || {};

      const sectionLabel = isSci
        ? stripLeadingEmoji(sciUi.modeSci || "Scientific Signs")
        : (isDlg ? stripLeadingEmoji(dlgUi.modeDialogue || "Horizons of Certainty") : stripLeadingEmoji(langUi.modeLang || "Linguistic Miracles"));
      const deepLinkMode = isSci ? "science" : (isDlg ? "dialogue" : "lang");

      // Tailored rich gradient per encyclopedia track
      const gr = ctx.createLinearGradient(0, 0, W, H);
      if (isSci) {
        gr.addColorStop(0, "#082032");
        gr.addColorStop(0.55, "#0e435c");
        gr.addColorStop(1, "#071a29");
      } else if (isDlg) {
        gr.addColorStop(0, "#0b2239");
        gr.addColorStop(0.55, "#19395d");
        gr.addColorStop(1, "#091a2d");
      } else {
        gr.addColorStop(0, "#0b2239");
        gr.addColorStop(0.55, "#231f4c");
        gr.addColorStop(1, "#091a2d");
      }
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, W, H);

      // Ornate double gold frame
      ctx.strokeStyle = "#c99738";
      ctx.lineWidth = 6;
      ctx.strokeRect(32, 32, W - 64, H - 64);
      ctx.strokeStyle = "rgba(246,220,155,0.35)";
      ctx.lineWidth = 2;
      ctx.strokeRect(46, 46, W - 92, H - 92);

      // Top header ribbon
      ctx.textAlign = "center";
      ctx.direction = isRtl ? "rtl" : "ltr";
      ctx.fillStyle = "#f6dc9b";
      ctx.font = "700 27px system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif";
      ctx.fillText("Nor Kultursenter Harstad  •  " + sectionLabel, W / 2, 106);

      ctx.fillStyle = "#c99738";
      ctx.fillRect(W / 2 - 140, 126, 280, 4);

      // Main Title
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 39px system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif";
      const tLines = wrapCanvasLines(ctx, tStr, W - 160, 2);
      let y = 192;
      tLines.forEach(ln => { ctx.fillText(ln, W / 2, y); y += 50; });

      if (isLang && item.wordA && item.wordB) {
        // Side-by-side lexical pair cards
        const cardW = 468, cardH = 420, topY = y + 18;
        const leftX = 64, rightX = W - 64 - cardW;
        const cols = [
          { x: isRtl ? rightX : leftX, w: item.wordA, accent: "#c99738", pillBg: "#0b2239", pillFg: "#f6dc9b" },
          { x: isRtl ? leftX : rightX, w: item.wordB, accent: "#38bdf8", pillBg: "#c99738", pillFg: "#0b2239" }
        ];
        cols.forEach(col => {
          ctx.fillStyle = "rgba(255,255,255,0.97)";
          ctx.beginPath();
          ctx.roundRect(col.x, topY, cardW, cardH, 20);
          ctx.fill();
          ctx.fillStyle = col.accent;
          ctx.fillRect(col.x, topY, cardW, 10);

          ctx.fillStyle = col.pillBg;
          ctx.beginPath();
          ctx.roundRect(col.x + 28, topY + 28, cardW - 56, 54, 12);
          ctx.fill();
          ctx.fillStyle = col.pillFg;
          ctx.textAlign = "center";
          ctx.direction = "rtl";
          ctx.font = "800 28px system-ui, -apple-system, Tahoma, sans-serif";
          ctx.fillText(col.w.ar, col.x + cardW / 2, topY + 65);

          ctx.fillStyle = "#1e293b";
          ctx.direction = isRtl ? "rtl" : "ltr";
          ctx.textAlign = isRtl ? "right" : "left";
          ctx.font = "600 23px system-ui, -apple-system, Tahoma, sans-serif";
          const mLines = wrapCanvasLines(ctx, U.pickLang(col.w.meaning, currentLang), cardW - 52, 6);
          let my = topY + 122;
          const tx = isRtl ? (col.x + cardW - 26) : (col.x + 26);
          mLines.forEach(ml => { ctx.fillText(ml, tx, my); my += 33; });

          ctx.fillStyle = "#f1f5f9";
          ctx.beginPath();
          ctx.roundRect(col.x + 18, topY + cardH - 102, cardW - 36, 84, 12);
          ctx.fill();
          ctx.fillStyle = "#0b2239";
          ctx.textAlign = "center";
          ctx.direction = "rtl";
          ctx.font = "700 21px system-ui, -apple-system, Tahoma, sans-serif";
          const vLines = wrapCanvasLines(ctx, col.w.verse, cardW - 64, 2);
          let vy = topY + cardH - 64;
          vLines.forEach(vl => { ctx.fillText(vl, col.x + cardW / 2, vy); vy += 30; });
        });
        y = topY + cardH + 46;
      } else {
        // Illuminated Insight Card with optional Scientific Fact / Dialogue Question highlight box!
        const bx = 72, bw = W - 144, by = y + 12, bh = 550;
        ctx.fillStyle = "rgba(255,255,255,0.97)";
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 22);
        ctx.fill();
        ctx.fillStyle = isSci ? "#0284c7" : "#c99738";
        ctx.fillRect(bx, by, bw, 10);

        let curY = by + 48;
        const tx = isRtl ? (bx + bw - 42) : (bx + 42);
        ctx.direction = isRtl ? "rtl" : "ltr";
        ctx.textAlign = isRtl ? "right" : "left";

        if (cStr) {
          const boxBg = isSci ? "#f0f9ff" : "#fffbeb";
          const boxAccent = isSci ? "#0284c7" : "#c99738";
          const cLbl = isSci ? (sciUi.factLbl || "🔬 Scientific Fact:") : (isDlg ? (dlgUi.claimLbl || "❓ Question:") : (langUi.insightLbl || "💡 Insight:"));
          ctx.font = "600 23px system-ui, -apple-system, Tahoma, sans-serif";
          const cLines = wrapCanvasLines(ctx, cStr, bw - 110, 3);
          const ch = 46 + cLines.length * 32 + 16;
          ctx.fillStyle = boxBg;
          ctx.beginPath();
          ctx.roundRect(bx + 28, curY - 18, bw - 56, ch, 14);
          ctx.fill();
          ctx.fillStyle = boxAccent;
          ctx.fillRect(isRtl ? (bx + bw - 34) : (bx + 28), curY - 18, 6, ch);

          ctx.fillStyle = isSci ? "#0369a1" : "#92400e";
          ctx.font = "800 22px system-ui, -apple-system, Tahoma, sans-serif";
          ctx.fillText(cLbl, tx, curY + 14);
          let cy = curY + 48;
          ctx.fillStyle = "#0f172a";
          ctx.font = "600 22px system-ui, -apple-system, Tahoma, sans-serif";
          cLines.forEach(cl => { ctx.fillText(cl, tx, cy); cy += 32; });
          curY += ch + 22;
        }

        // Main prose summary
        ctx.fillStyle = "#0f172a";
        ctx.font = "600 26px system-ui, -apple-system, Tahoma, sans-serif";
        const maxBodyLines = cStr ? 7 : 10;
        const bLines = wrapCanvasLines(ctx, bStr, bw - 84, maxBodyLines);
        bLines.forEach((bl, idx) => {
          const txt = (idx === maxBodyLines - 1 && bStr.length > 260) ? (bl + "…") : bl;
          ctx.fillText(txt, tx, curY);
          curY += 40;
        });
        y = by + bh + 40;
      }

      // Quran Ref + Footer URL
      ctx.textAlign = "center";
      ctx.direction = "rtl";
      ctx.fillStyle = "#fde68a";
      ctx.font = "700 25px system-ui, -apple-system, Tahoma, sans-serif";
      if (item.quranRefs) {
        ctx.fillText("📖 " + item.quranRefs, W / 2, Math.min(H - 120, y + 14));
      }
      ctx.direction = "ltr";
      ctx.fillStyle = "rgba(255,255,255,0.86)";
      ctx.font = "700 24px system-ui, -apple-system, sans-serif";
      ctx.fillText("norkultursenter.no  •  Harstad", W / 2, H - 70);

      const blob = await new Promise(res => cv.toBlob(res, "image/png"));
      if (!blob) return;
      const fname = `nks-quran-${(item.id || "card").replace(/[^a-z0-9_-]/gi, "")}.png`;
      const fileObj = (typeof File !== "undefined") ? new File([blob], fname, { type: "image/png" }) : null;
      if (fileObj && navigator.share && navigator.canShare && navigator.canShare({ files: [fileObj] })) {
        await navigator.share({
          files: [fileObj],
          title: tStr,
          text: `${tStr}\nhttps://norkultursenter.no/?open=encyclopedia&mode=${deepLinkMode}`
        });
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fname;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      if (typeof window.NKS_TOAST === "function") {
        window.NKS_TOAST(isRtl ? "✅ تم تحميل بطاقة الصورة — يمكنك مشاركتها مباشرة عبر واتساب!" : "✅ Image card saved — ready to share on WhatsApp!", "success", 3200);
      }
    } catch {}
  }

  function renderEncyclopediaModal() {
    const body = document.getElementById("encyclopedia-modal-body");
    if (!body) return;
    const _visCheck = (S.get().visibility) || {};
    if (encActiveGuide) {
      if ((encActiveGuide === "islam" && _visCheck.guideEnterIslam === false) ||
          (encActiveGuide === "wudu" && _visCheck.guideWudu === false) ||
          (encActiveGuide === "prayer" && _visCheck.guidePrayer === false)) {
        encActiveGuide = "";
      } else {
        if (!window.NKS_INTERACTIVE_GUIDES || typeof window.NKS_INTERACTIVE_GUIDES.renderInto !== "function") {
          body.innerHTML = `<div style="text-align:center;padding:38px 16px;font-weight:700;color:var(--andalus-deep);">⏳ ${U.escapeHtml((IG_HUB_FALLBACK[currentLang] || IG_HUB_FALLBACK.nb).h)}...</div>`;
          ensureInteractiveGuidesLoaded().then((ok) => {
            const m = document.getElementById("modal-encyclopedia");
            if (ok && m && m.classList.contains("open")) renderEncyclopediaModal();
            else if (!ok) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).ig)}</div>`;
          });
          return;
        }
        window.NKS_INTERACTIVE_GUIDES.renderInto(
          body,
          encActiveGuide,
          currentLang,
          _visCheck,
          () => { encActiveGuide = ""; renderEncyclopediaModal(); },
          (nextKey) => { encActiveGuide = nextKey || ""; renderEncyclopediaModal(); if (body) body.scrollTop = 0; }
        );
        return;
      }
    }
    const _reqMods = getRequiredEncModulesForCat(encActiveCat);
    const _missingReq = _reqMods.filter(m => !isEncModuleReady(m));
    if (_missingReq.length) {
      const fbLbl = (ENCYCLOPEDIA_NAV_FALLBACK[currentLang] || ENCYCLOPEDIA_NAV_FALLBACK.nb).iconLabel;
      body.innerHTML = buildEncyclopediaSkeletonHtml(fbLbl);
      ensureEncyclopediaForCat(encActiveCat).then((ok) => {
        if (ok) {
          updateCommunityToolLabels();
          const m = document.getElementById("modal-encyclopedia");
          if (m && m.classList.contains("open")) renderEncyclopediaModal();
        } else {
          body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[currentLang] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
        }
      });
      return;
    }
    // Kick off gentle idle background prefetch of remaining encyclopedia tabs
    scheduleEncBackgroundPrefetch();
    const rawEncUi = (window.NKS_ENCYCLOPEDIA_UI && (window.NKS_ENCYCLOPEDIA_UI[currentLang] || window.NKS_ENCYCLOPEDIA_UI.nb)) || {};
    const dlgUi = (window.NKS_DIALOGUE_UI && (window.NKS_DIALOGUE_UI[currentLang] || window.NKS_DIALOGUE_UI.nb)) || {};
    const sciUi = (window.NKS_SCI_MIRACLES_UI && (window.NKS_SCI_MIRACLES_UI[currentLang] || window.NKS_SCI_MIRACLES_UI.nb)) || {};
    const langUi = (window.NKS_LANG_MIRACLES_UI && (window.NKS_LANG_MIRACLES_UI[currentLang] || window.NKS_LANG_MIRACLES_UI.nb)) || {};
    const dlgScholars = Array.isArray(window.NKS_DIALOGUE_SCHOLARS) ? window.NKS_DIALOGUE_SCHOLARS : [];
    const scholarById = {};
    dlgScholars.forEach(sc => { if (sc && sc.id) scholarById[sc.id] = sc; });

    const ui = mergeUiWithCms("encyclopedia", rawEncUi);
    const cats = {
      ...(ui.cats || {}),
      dialogue_apologetics: dlgUi.catLabel || "✨ Horizons of Certainty & Dialogue",
      scientific_miracles: sciUi.catLabel || "🔭 Scientific Signs & Cosmic Verses",
      linguistic_miracles: langUi.catLabel || "✒️ Linguistic & Rhetorical Miracles"
    };
    const vis = (S.get().visibility) || {};
    const showNorth = vis.encyclopediaNorthNorway !== false;
    const showFound = vis.encyclopediaFoundations !== false;
    const showDialogue = vis.encyclopediaDialogue !== false;
    const showSciMiracles = vis.encyclopediaSciMiracles !== false;
    const showLangMiracles = vis.encyclopediaLangMiracles !== false;
    if (!showNorth && encActiveCat === "north_norway") encActiveCat = "all";
    if (!showFound && encActiveCat === "foundations") encActiveCat = "all";
    if (!showDialogue && encActiveCat === "dialogue_apologetics") encActiveCat = "all";
    if (!showSciMiracles && encActiveCat === "scientific_miracles") encActiveCat = "all";
    if (!showLangMiracles && encActiveCat === "linguistic_miracles") encActiveCat = "all";

    const isDialogueMode = encActiveCat === "dialogue_apologetics";
    const isSciMode = encActiveCat === "scientific_miracles";
    const isLangMode = encActiveCat === "linguistic_miracles";
    const encFavSet = loadEncFavorites();
    const dlgReadSet = loadDlgReadSet();
    const allEntries = getAllEncyclopediaEntries();
    const q = encSearchQuery.trim().toLowerCase();
    const filtered = allEntries.filter(item => {
      if (encActiveCat !== "all" && item.cat !== encActiveCat) return false;
      if (encFavOnly && !encFavSet.has(item.id)) return false;
      if (isSciMode) {
        if (encSciDomain !== "all" && item.domain !== encSciDomain) return false;
      }
      if (isLangMode) {
        if (encLangGate !== "all" && item.gate !== encLangGate) return false;
      }
      if (isDialogueMode) {
        if (encDialoguePath !== "all" && item.path !== encDialoguePath) return false;
        if (encDialogueTopic !== "all" && item.topicTag !== encDialogueTopic) return false;
        if (encDialogueScholar !== "all") {
          const sList = Array.isArray(item.scholars) ? item.scholars : (item.scholar ? [item.scholar] : []);
          if (!sList.includes(encDialogueScholar)) return false;
        }
      }
      if (!q) return true;
      const claimHay = item.claim ? `${U.pickLang(item.claim, currentLang)} ${U.pickLang(item.claim, "ar")} ${U.pickLang(item.claim, "nb")}` : "";
      const schHay = (Array.isArray(item.scholars) ? item.scholars : []).map(id => scholarById[id] ? `${U.pickLang(scholarById[id].name, currentLang)} ${U.pickLang(scholarById[id].name, "ar")}` : id).join(" ");
      const hay = `${U.pickLang(item.title, currentLang)} ${claimHay} ${U.pickLang(item.body, currentLang)} ${schHay} ${U.pickLang(item.title, "ar")} ${U.pickLang(item.title, "nb")}`.toLowerCase();
      return hay.includes(q);
    });

    const cmsEnc = getSiteCms();
    const enOv = cmsEnc.enumOverrides || {};
    const baseEnums = (Array.isArray(window.NKS_ENUMBERS_DATA) ? window.NKS_ENUMBERS_DATA : [])
      .filter(en => !(enOv[en.code] && enOv[en.code].hidden))
      .map(en => {
        const o = enOv[en.code];
        return o ? { ...en, code: o.code || en.code, status: o.status || en.status, info: o.info ? { ...(en.info || {}), ...o.info } : en.info } : en;
      });
    const custEnums = (Array.isArray(cmsEnc.customEnums) ? cmsEnc.customEnums : []).filter(en => en && en.visible !== false);
    const enumData = [...custEnums, ...baseEnums];
    const eq = (encEnumQuery || encSearchQuery).trim().toLowerCase();
    const filteredEnums = enumData.filter(en => {
      if (!eq) return true;
      return `${en.code} ${U.pickLang(en.info, currentLang)} ${en.info.nb || ""} ${en.info.ar || ""}`.toLowerCase().includes(eq);
    });
    const showEnumsTable = showNorth && (encActiveCat === "north_norway" || (q && filteredEnums.length > 0));

    const catOrder = ["all", ...(showDialogue ? ["dialogue_apologetics"] : []), ...(showSciMiracles ? ["scientific_miracles"] : []), ...(showLangMiracles ? ["linguistic_miracles"] : []), ...(showFound ? ["foundations"] : []), ...(showNorth ? ["north_norway"] : []), "islam_pillars", "iman_pillars", "worship", "family_ethics"];
    const knownLazyCounts = { dialogue_apologetics: 42, scientific_miracles: 14, linguistic_miracles: 52 };
    const catCounts = {};
    catOrder.forEach(c => {
      if (c === "all") return;
      const loadedCnt = allEntries.filter(e => e.cat === c).length;
      catCounts[c] = loadedCnt > 0 ? loadedCnt : (knownLazyCounts[c] || 0);
    });
    catCounts.all = catOrder.filter(c => c !== "all").reduce((acc, c) => acc + (catCounts[c] || 0), 0);

    const isNorthMode = encActiveCat === "north_norway";
    const origin = getSiteOriginUrl();

    const entryById = {};
    allEntries.forEach(e => { if (e && e.id) entryById[e.id] = e; });

    let effectiveLimit = encVisibleLimit;
    if (encOpenEntryId) {
      const openIdx = filtered.findIndex(it => it && it.id === encOpenEntryId);
      if (openIdx >= effectiveLimit) effectiveLimit = openIdx + 1;
    }
    const visibleItems = filtered.slice(0, effectiveLimit);
    const hasMoreCards = filtered.length > visibleItems.length;
    const pgUi = ENC_PAGINATION_UI[currentLang] || ENC_PAGINATION_UI.nb;

    const buildEncCardBodyHtml = (item) => {
      const tStr = U.pickLang(item.title, currentLang);
      const claimStr = item.claim ? U.pickLang(item.claim, currentLang) : "";
      const bStr = U.pickLang(item.body, currentLang);
      const isNorthItem = item.cat === "north_norway";
      const isDlgItem = item.cat === "dialogue_apologetics";
      const isSciItem = item.cat === "scientific_miracles";
      const isLangItem = item.cat === "linguistic_miracles";
      const isRichItem = isDlgItem || isSciItem || isLangItem;
      const itemScholars = (Array.isArray(item.scholars) ? item.scholars : (item.scholar ? [item.scholar] : []))
        .map(sid => scholarById[sid])
        .filter(Boolean);
      const nextEntry = (isDlgItem && item.nextId && entryById[item.nextId]) ? entryById[item.nextId] : null;
      const qRef = String(item.quranRefs || "").trim();
      const hRef = String(item.hadithRefs || "").trim();
      const sRef = String(item.sources || "").trim();
      const hasDoc = Boolean(qRef || hRef || sRef);
      const docHtml = hasDoc ? `
        <div class="enc-doc-box">
          <div class="enc-doc-badge">${U.escapeHtml(ui.verifiedBadge || "✓ Verified by Quran & Sunnah")}</div>
          ${qRef ? `<div class="enc-doc-row"><strong>${U.escapeHtml(ui.quranLbl || "📖 Quran:")}</strong> ${formatLocalizedQuranRefHtml(qRef, currentLang)}${(() => { const pg = resolveQuranPageFromRef(qRef); return pg ? ` <button type="button" class="btn btn-outline btn-sm dlg-open-quran-ref" data-qr-ref-page="${pg}" style="padding:1px 8px;font-size:0.74rem;margin-inline-start:6px;">${U.escapeHtml(dlgUi.openQuranBtn || "📖 Mushaf")}</button>` : ""; })()}</div>` : ""}
          ${hRef ? `<div class="enc-doc-row"><strong>${U.escapeHtml(ui.hadithLbl || "📜 Sunnah:")}</strong> <span dir="rtl" lang="ar">${U.escapeHtml(hRef)}</span></div>` : ""}
          ${sRef ? `<div class="enc-doc-row enc-doc-sources"><strong>${U.escapeHtml(ui.sourceLbl || "📚 Sources:")}</strong> <span>${U.escapeHtml(sRef)}</span></div>` : ""}
        </div>` : "";
      const lexCompareHtml = (isLangItem && item.wordA && item.wordB) ? `
        <div class="lex-compare-wrap">
          <div class="lex-compare-head">${U.escapeHtml(langUi.compareHead || "⚖️ Side-by-Side Lexical Comparison:")}</div>
          <div class="lex-compare-grid">
            <div class="lex-col is-a">
              <div class="lex-word-badge" dir="rtl" lang="ar">${U.escapeHtml(item.wordA.ar)}</div>
              <p class="lex-meaning">${U.escapeHtml(U.pickLang(item.wordA.meaning, currentLang))}</p>
              <div class="lex-verse" dir="rtl" lang="ar">${U.escapeHtml(item.wordA.verse)}</div>
            </div>
            <div class="lex-col is-b">
              <div class="lex-word-badge" dir="rtl" lang="ar">${U.escapeHtml(item.wordB.ar)}</div>
              <p class="lex-meaning">${U.escapeHtml(U.pickLang(item.wordB.meaning, currentLang))}</p>
              <div class="lex-verse" dir="rtl" lang="ar">${U.escapeHtml(item.wordB.verse)}</div>
            </div>
          </div>
        </div>` : "";
      const claimHtml = lexCompareHtml + (claimStr ? `
        <div class="${isSciItem ? "sci-fact-box" : (isLangItem ? "lang-claim-box" : "dlg-claim-box")}">
          <strong>${U.escapeHtml(isSciItem ? (sciUi.factLbl || "🔬 Scientific Fact:") : (isLangItem ? (langUi.insightLbl || "💡 Linguistic Insight:") : (dlgUi.claimLbl || "❓ Question:")))}</strong>
          <p>${U.escapeHtml(claimStr)}</p>
        </div>` : "");
      const scholarsChipsHtml = itemScholars.length ? `
        <div class="dlg-scholars-row">
          <span class="dlg-scholars-lbl">${U.escapeHtml(dlgUi.scholarsTag || "🎓 Scholars:")}</span>
          ${itemScholars.map(sc => `<button type="button" class="dlg-scholar-chip" data-dlg-scholar="${U.escapeHtml(sc.id)}">${U.escapeHtml(U.pickLang(sc.name, currentLang))}</button>`).join("")}
        </div>` : "";
      const isFav = encFavSet.has(item.id);
      const favBtnHtml = `<button type="button" class="btn ${isFav ? "btn-gold" : "btn-outline"} btn-sm enc-fav-toggle" data-enc-fav="${U.escapeHtml(item.id)}">${U.escapeHtml(isFav ? (dlgUi.favSaved || "⭐") : (dlgUi.favAdd || "☆"))}</button>`;
      const cleanVidUrl = (item.videoUrl && U && typeof U.sanitizeVideoEmbedUrl === "function") ? U.sanitizeVideoEmbedUrl(item.videoUrl) : "";
      const videoSlotHtml = cleanVidUrl ? `
        <div class="dlg-video-slot" data-dlg-vid-box="${U.escapeHtml(item.id)}">
          <button type="button" class="btn btn-outline btn-sm dlg-load-video-btn" data-dlg-load-video="${U.escapeHtml(cleanVidUrl)}" data-dlg-vid-target="${U.escapeHtml(item.id)}">
            ${U.escapeHtml(dlgUi.watchVideoBtn || "▶️ Watch Video")}
          </button>
        </div>` : "";
      const pdfOneMeta = DOC_PDF_BTN_9[currentLang] || DOC_PDF_BTN_9.nb;
      const printOneBtnHtml = isRichItem ? `
        <button type="button" class="btn btn-sm btn-pdf-save" data-dlg-pdf-one="${U.escapeHtml(item.id)}" title="${U.escapeHtml(pdfOneMeta.title)}">⬇️ PDF</button>
        <button type="button" class="btn btn-outline btn-sm dlg-print-one-btn" data-dlg-print-one="${U.escapeHtml(item.id)}">
          ${U.escapeHtml(isLangItem ? (langUi.printOneBtn || "🖨️ Print A4") : (isSciItem ? (sciUi.printOneBtn || "🖨️ Print A4") : (dlgUi.printOneBtn || "🖨️ Print A4")))}
        </button><button type="button" class="btn btn-gold btn-sm lang-share-card-btn" data-lang-share-id="${U.escapeHtml(item.id)}">${U.escapeHtml(ENC_SHARE_CARD_BTN_9[currentLang] || ENC_SHARE_CARD_BTN_9.nb)}</button>` : "";
      const nextPathHtml = nextEntry ? `
        <button type="button" class="btn btn-gold btn-sm dlg-next-btn" data-dlg-jump="${U.escapeHtml(nextEntry.id)}">
          ${U.escapeHtml(dlgUi.nextStepBtn || "Next →")}
        </button>` : "";
      const bk9Card = ENC_BOOKLET_9[currentLang] || ENC_BOOKLET_9.nb;
      const ct9Card = ENC_CARD_TOOLS_9[currentLang] || ENC_CARD_TOOLS_9.nb;
      const toolShortcutHtml =
        (item.id === "enc_isl_2" ? `<button type="button" class="btn btn-gold btn-sm" data-enc-action="prayer_guide">${U.escapeHtml(bk9Card.openPrayer)}</button>` : "") +
        (item.id === "enc_isl_3" || item.id === "enc_nn_3" ? `<button type="button" class="btn btn-gold btn-sm" data-enc-action="zakat_calc">${U.escapeHtml(bk9Card.openZakat)}</button>` : "") +
        (item.id === "enc_isl_4" ? `<button type="button" class="btn btn-gold btn-sm" data-enc-action="north_cat">${U.escapeHtml(bk9Card.openNorth)}</button>` : "") +
        (item.id === "enc_wor_1" ? `<button type="button" class="btn btn-gold btn-sm" data-enc-action="wudu_guide">${U.escapeHtml(bk9Card.openWudu)}</button>` : "");

      return `
        ${claimHtml}
        ${isDlgItem && dlgUi.answerLbl ? `<div class="dlg-answer-head">${U.escapeHtml(dlgUi.answerLbl)}</div>` : ""}
        <div class="enc-item-text">${formatEncEssayHtml(bStr)}</div>
        ${buildEncScholarQuoteHtml(item, false)}
        ${videoSlotHtml}
        ${scholarsChipsHtml}
        ${docHtml}
        <div class="enc-item-foot">
          <div class="enc-foot-quick">
            <button type="button" class="btn-wa-share" data-wa-enc-id="${U.escapeHtml(item.id)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
            <button type="button" class="btn btn-outline btn-sm btn-enc-copy-link" data-enc-copy-link="${U.escapeHtml(resolveEncEntryDeepLink(item))}" title="${U.escapeHtml(ct9Card.copyTitle)}">${U.escapeHtml(ct9Card.copyBtn)}</button>
            ${favBtnHtml}
            ${isRichItem ? `<button type="button" class="btn ${dlgReadSet.has(item.id) ? "btn-primary" : "btn-outline"} btn-sm dlg-read-toggle" data-dlg-read-id="${U.escapeHtml(item.id)}">${U.escapeHtml(dlgReadSet.has(item.id) ? (dlgUi.markUnreadBtn || "✓ Read") : (dlgUi.markReadBtn || "✓ Mark Read"))}</button>` : ""}
            <button type="button" class="btn btn-outline btn-sm enc-ask-qaf-topic" data-qaf-q="${U.escapeHtml(tStr)}" data-qaf-north="${isNorthItem ? "1" : "0"}">${nksIcoImg("qaf-ai", "nks-ico-inline")} ${U.escapeHtml(stripLeadingEmoji(ui.qafBtn || "Qaf AI ↗"))}</button>
          </div>
          <div class="enc-foot-primary">
            ${printOneBtnHtml}
            ${toolShortcutHtml}
            ${nextPathHtml}
            ${bStr.length > 900 ? `<button type="button" class="btn btn-outline btn-sm btn-enc-card-top" data-enc-card-top="enc-card-${U.escapeHtml(item.id)}" title="${U.escapeHtml(ct9Card.topTitle)}">${U.escapeHtml(ct9Card.topBtn)}</button>` : ""}
          </div>
        </div>`;
    };

    const cardsHtml = visibleItems.length ? visibleItems.map((item, idx) => {
      const tStr = U.pickLang(item.title, currentLang);
      const bStr = U.pickLang(item.body, currentLang);
      const catLabel = cats[item.cat] || item.cat;
      const isNorthItem = item.cat === "north_norway";
      const isDlgItem = item.cat === "dialogue_apologetics";
      const isSciItem = item.cat === "scientific_miracles";
      const isLangItem = item.cat === "linguistic_miracles";
      const isRichItem = isDlgItem || isSciItem || isLangItem;
      const hasDoc = Boolean(String(item.quranRefs || "").trim() || String(item.hadithRefs || "").trim() || String(item.sources || "").trim());
      const isOpen = (encOpenEntryId && encOpenEntryId === item.id) || (!encOpenEntryId && idx === 0 && (q || encActiveCat !== "all"));
      return `
        <details class="enc-item ${isNorthItem ? "is-north" : ""} ${isDlgItem ? "is-dialogue" : ""}" id="enc-card-${U.escapeHtml(item.id)}" ${isOpen ? "open" : ""}>
          <summary>
            <span class="enc-sum-title">${nksIcoImg(ENC_CAT_ICON_MAP[item.cat] || "encyclopedia", "enc-item-ico")}<span>${U.escapeHtml(tStr)}</span></span>
            <span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
              ${(isSciItem && item.domain && sciUi.domains && sciUi.domains[item.domain]) ? `<span class="sci-domain-pill">${U.escapeHtml(sciUi.domains[item.domain])}</span>` : ""}
              ${(isLangItem && item.gate && langUi.gates && langUi.gates[item.gate]) ? `<span class="lang-gate-pill">${U.escapeHtml(langUi.gates[item.gate])}</span>` : ""}
              ${isRichItem ? `<span class="dlg-read-time">⏱️ ${Math.max(1, Math.round(bStr.split(/\s+/).filter(Boolean).length / 170))} ${U.escapeHtml(dlgUi.readMin || "min")}</span>` : ""}
              ${(isRichItem && dlgReadSet.has(item.id)) ? `<span class="dlg-read-pill">${U.escapeHtml(dlgUi.readBadge || "✓ Read")}</span>` : ""}
              ${hasDoc ? `<span class="enc-verified-pill">✓</span>` : ""}
              <span class="hg-badge ${isNorthItem ? "is-green" : (isDlgItem ? "is-gold" : "")}">${U.escapeHtml(catLabel)}</span>
            </span>
          </summary>
          <div class="enc-item-body" data-lazy-body="${isOpen ? "0" : "1"}">${isOpen ? buildEncCardBodyHtml(item) : ""}</div>
        </details>`;
    }).join("") : `<div class="alert-box alert-warn">${U.escapeHtml(ui.empty || "")}</div>`;

    const activeScholarObj = (encDialogueScholar !== "all" && scholarById[encDialogueScholar]) ? scholarById[encDialogueScholar] : null;
    const langEntriesAll = allEntries.filter(e => e.cat === "linguistic_miracles");
    const langGateKeys = ["lexical_pairs", "rhetoric_touches", "asbab_nuzul", "raqaiq_surahs"];
    const dailyLangGem = langEntriesAll.length ? langEntriesAll[Math.floor(Date.now() / 86400000) % langEntriesAll.length] : null;
    const langTopHtml = isLangMode ? `
      <div class="lang-banner">
        <h4>${U.escapeHtml(langUi.bannerTitle || "✒️ Linguistic & Rhetorical Miracles")}</h4>
        <div class="dlg-charter-verse" dir="rtl" lang="ar">${U.escapeHtml(langUi.bannerVerse || "")}</div>
        <p>${U.escapeHtml(langUi.bannerBody || "")}</p>
        ${dailyLangGem ? `<button type="button" class="btn btn-gold btn-sm" id="btn-lang-daily-gem" data-gem-id="${U.escapeHtml(dailyLangGem.id)}" style="margin-top:9px;">${U.escapeHtml(langUi.dailyTouchBtn || "✨ Today's Gem")}: ${U.escapeHtml(U.pickLang(dailyLangGem.title, currentLang))}</button>` : ""}
      </div>
      ${(() => {
        const pool = encLangGate === "all" ? langEntriesAll : langEntriesAll.filter(e => e.gate === encLangGate);
        const rCnt = pool.filter(e => dlgReadSet.has(e.id)).length;
        const pct = pool.length ? Math.round((rCnt / pool.length) * 100) : 0;
        return `
        <div class="dlg-progress-bar">
          <div class="dlg-progress-meta">
            <span>✒️ <strong>${U.escapeHtml(dlgUi.progLbl || "Progress:")}</strong> <span dir="ltr">${rCnt} / ${pool.length} (${pct}%)</span></span>
          </div>
          <div class="dlg-progress-track"><div class="dlg-progress-fill" style="width:${pct}%;"></div></div>
        </div>`;
      })()}
      <div class="dlg-filter-panel">
        <div class="dlg-search-row">
          <input type="search" id="lang-inline-search" class="form-control" value="${U.escapeHtml(encSearchQuery)}" placeholder="${U.escapeHtml(langUi.searchPh || ui.searchPh || "")}" />
          <button type="button" class="btn btn-outline btn-sm btn-enc-mob-filters" data-enc-mob-filters="1" aria-expanded="false">${U.escapeHtml((MOBILE_UI_9[currentLang] || MOBILE_UI_9.nb).filters)}</button>
          <button type="button" class="btn ${encFavOnly ? "btn-primary" : "btn-outline"} btn-sm" id="btn-enc-fav-filter" style="white-space:nowrap;">${U.escapeHtml(dlgUi.favFilter || "⭐ Reading List")} (${encFavSet.size})</button>
          <button type="button" class="btn btn-sm btn-pdf-save" id="btn-dlg-pdf-track" style="white-space:nowrap;" title="${U.escapeHtml((DOC_PDF_BTN_9[currentLang] || DOC_PDF_BTN_9.nb).title)}">⬇️ PDF</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-dlg-print-track" style="white-space:nowrap;">${U.escapeHtml(langUi.printAllBtn || "🖨️ Print A4")}</button>
        </div>
        <div class="dlg-filter-group">
          <div class="dlg-filter-lbl">${U.escapeHtml(langUi.gatesLbl || "Category:")}</div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${encLangGate === "all" ? "active" : ""}" data-lang-gate="all">${U.escapeHtml(langUi.allGates || "All (52)")}</button>
            ${langGateKeys.map(gk => {
              const cnt = langEntriesAll.filter(e => e.gate === gk).length;
              return cnt ? `<button type="button" class="filter-pill ${encLangGate === gk ? "active" : ""}" data-lang-gate="${gk}">${U.escapeHtml((langUi.gates && langUi.gates[gk]) || gk)}</button>` : "";
            }).join("")}
          </div>
        </div>
      </div>` : "";
    const sciEntriesAll = allEntries.filter(e => e.cat === "scientific_miracles");
    const sciDomainKeys = ["cosmos", "medicine", "earth_seas", "biology", "scientists"];
    const sciTopHtml = isSciMode ? `
      <div class="sci-banner">
        <h4>${U.escapeHtml(sciUi.bannerTitle || "🌌 Scientific Signs in the Quran")}</h4>
        <div class="dlg-charter-verse">${U.escapeHtml(sciUi.bannerVerse || "")}</div>
        <p>${U.escapeHtml(sciUi.bannerBody || "")}</p>
      </div>
      ${(() => {
        const pool = encSciDomain === "all" ? sciEntriesAll : sciEntriesAll.filter(e => e.domain === encSciDomain);
        const rCnt = pool.filter(e => dlgReadSet.has(e.id)).length;
        const pct = pool.length ? Math.round((rCnt / pool.length) * 100) : 0;
        return `
        <div class="dlg-progress-bar">
          <div class="dlg-progress-meta">
            <span>🔭 <strong>${U.escapeHtml(dlgUi.progLbl || "Progress:")}</strong> <span dir="ltr">${rCnt} / ${pool.length} (${pct}%)</span></span>
          </div>
          <div class="dlg-progress-track"><div class="dlg-progress-fill" style="width:${pct}%;"></div></div>
        </div>`;
      })()}
      <div class="dlg-filter-panel">
        <div class="dlg-search-row">
          <input type="search" id="sci-inline-search" class="form-control" value="${U.escapeHtml(encSearchQuery)}" placeholder="${U.escapeHtml(sciUi.searchPh || ui.searchPh || "")}" />
          <button type="button" class="btn btn-outline btn-sm btn-enc-mob-filters" data-enc-mob-filters="1" aria-expanded="false">${U.escapeHtml((MOBILE_UI_9[currentLang] || MOBILE_UI_9.nb).filters)}</button>
          <button type="button" class="btn ${encFavOnly ? "btn-primary" : "btn-outline"} btn-sm" id="btn-enc-fav-filter" style="white-space:nowrap;">${U.escapeHtml(dlgUi.favFilter || "⭐ Reading List")} (${encFavSet.size})</button>
          <button type="button" class="btn btn-sm btn-pdf-save" id="btn-dlg-pdf-track" style="white-space:nowrap;" title="${U.escapeHtml((DOC_PDF_BTN_9[currentLang] || DOC_PDF_BTN_9.nb).title)}">⬇️ PDF</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-dlg-print-track" style="white-space:nowrap;">${U.escapeHtml(sciUi.printAllBtn || "🖨️ Print A4")}</button>
        </div>
        <div class="dlg-filter-group">
          <div class="dlg-filter-lbl">${U.escapeHtml(sciUi.domainsLbl || "Scientific Field:")}</div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${encSciDomain === "all" ? "active" : ""}" data-sci-domain="all">${U.escapeHtml(sciUi.allDomains || "All Fields")}</button>
            ${sciDomainKeys.map(dk => {
              const cnt = sciEntriesAll.filter(e => e.domain === dk).length;
              return cnt ? `<button type="button" class="filter-pill ${encSciDomain === dk ? "active" : ""}" data-sci-domain="${dk}">${U.escapeHtml((sciUi.domains && sciUi.domains[dk]) || dk)} (${cnt})</button>` : "";
            }).join("")}
          </div>
        </div>
      </div>` : "";
    const dlgEntriesAll = allEntries.filter(e => e.cat === "dialogue_apologetics");
    const dialogueControlsHtml = (isDialogueMode && showDialogue) ? `
      <div class="dlg-charter-box">
        <h4>${U.escapeHtml(dlgUi.charterTitle || "")}</h4>
        <blockquote class="dlg-charter-verse">${U.escapeHtml(dlgUi.charterVerse || "")}</blockquote>
        <p>${U.escapeHtml(dlgUi.charterBody || "")}</p>
      </div>

      ${Array.isArray(dlgUi.rules) && dlgUi.rules.length ? `
        <details class="dlg-rules-card">
          <summary>${U.escapeHtml(dlgUi.rulesTitle || "")}</summary>
          <ul class="dlg-rules-list">${dlgUi.rules.map(r => `<li>${U.escapeHtml(r)}</li>`).join("")}</ul>
        </details>` : ""}

      ${(() => {
        const trackPool = encDialoguePath === "all" ? dlgEntriesAll : dlgEntriesAll.filter(e => e.path === encDialoguePath);
        const readCnt = trackPool.filter(e => dlgReadSet.has(e.id)).length;
        const pct = trackPool.length ? Math.round((readCnt / trackPool.length) * 100) : 0;
        return `
        <div class="dlg-progress-bar">
          <div class="dlg-progress-meta">
            <span>📚 <strong>${U.escapeHtml(dlgUi.progLbl || "Progress:")}</strong> <span dir="ltr">${readCnt} / ${trackPool.length} (${pct}%)</span></span>
          </div>
          <div class="dlg-progress-track"><div class="dlg-progress-fill" style="width:${pct}%;"></div></div>
        </div>`;
      })()}
      <div class="dlg-filter-panel">
        <div class="dlg-search-row">
          <input type="search" id="dlg-inline-search" class="form-control" value="${U.escapeHtml(encSearchQuery)}" placeholder="${U.escapeHtml(dlgUi.searchPh || ui.searchPh || "")}" />
          <button type="button" class="btn btn-gold btn-sm" id="btn-dlg-daily-pick" style="white-space:nowrap;">${U.escapeHtml(dlgUi.dailyPickBtn || "✨ Today's Pick")}</button>
          <button type="button" class="btn btn-outline btn-sm btn-enc-mob-filters" data-enc-mob-filters="1" aria-expanded="false">${U.escapeHtml((MOBILE_UI_9[currentLang] || MOBILE_UI_9.nb).filters)}</button>
          <button type="button" class="btn ${encFavOnly ? "btn-primary" : "btn-outline"} btn-sm" id="btn-enc-fav-filter" style="white-space:nowrap;">${U.escapeHtml(dlgUi.favFilter || "⭐ Reading List")} (${encFavSet.size})</button>
          <button type="button" class="btn btn-sm btn-pdf-save" id="btn-dlg-pdf-track" style="white-space:nowrap;" title="${U.escapeHtml((DOC_PDF_BTN_9[currentLang] || DOC_PDF_BTN_9.nb).title)}">⬇️ PDF</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-dlg-print-track" style="white-space:nowrap;">${U.escapeHtml(dlgUi.printTrackBtn || "🖨️ Print A4")}</button>
        </div>
        <div class="dlg-filter-group">
          <div class="dlg-filter-lbl">${U.escapeHtml(dlgUi.pathsLbl || "")}</div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${encDialoguePath === "all" ? "active" : ""}" data-dlg-path="all">${U.escapeHtml(dlgUi.allPaths || "All")} (${dlgEntriesAll.length})</button>
            ${["mustafa_mahmoud", "christian_dialogue", "western_misconceptions", "rational_faith"].map(pk => {
              const pCnt = dlgEntriesAll.filter(e => e.path === pk).length;
              return `<button type="button" class="filter-pill ${encDialoguePath === pk ? "active" : ""}" data-dlg-path="${pk}">${U.escapeHtml((dlgUi.paths && dlgUi.paths[pk]) || pk)} (${pCnt})</button>`;
            }).join("")}
          </div>
        </div>
        <div class="dlg-filter-group">
          <div class="dlg-filter-lbl">${U.escapeHtml(dlgUi.topicsLbl || "")}</div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${encDialogueTopic === "all" ? "active" : ""}" data-dlg-topic="all">${U.escapeHtml(dlgUi.allTopics || "All Topics")}</button>
            ${Object.keys(dlgUi.topics || {}).map(tk => {
              const tCnt = dlgEntriesAll.filter(e => e.topicTag === tk).length;
              return tCnt ? `<button type="button" class="filter-pill ${encDialogueTopic === tk ? "active" : ""}" data-dlg-topic="${tk}">#${U.escapeHtml(dlgUi.topics[tk])} (${tCnt})</button>` : "";
            }).join("")}
          </div>
        </div>
        <div class="dlg-filter-group">
          <div class="dlg-filter-lbl">${U.escapeHtml(dlgUi.scholarsLbl || "")}</div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${encDialogueScholar === "all" ? "active" : ""}" data-dlg-scholar="all">${U.escapeHtml(dlgUi.allScholars || "All Scholars")}</button>
            ${dlgScholars.map(sc => `<button type="button" class="filter-pill ${encDialogueScholar === sc.id ? "active" : ""}" data-dlg-scholar="${U.escapeHtml(sc.id)}">🎓 ${U.escapeHtml(U.pickLang(sc.name, currentLang))}</button>`).join("")}
          </div>
        </div>
        ${activeScholarObj ? `
          <div class="dlg-scholar-spotlight">
            <strong>🎓 ${U.escapeHtml(U.pickLang(activeScholarObj.name, currentLang))}</strong>
            <p>${U.escapeHtml(U.pickLang(activeScholarObj.focus, currentLang))}</p>
          </div>` : ""}
      </div>` : "";

    const dialogueAskBoxHtml = (isDialogueMode && showDialogue) ? `
      <div class="dlg-ask-box">
        <div>
          <strong>${U.escapeHtml(dlgUi.askNewTitle || "")}</strong>
          <p>${U.escapeHtml(dlgUi.askNewDesc || "")}</p>
        </div>
        <button type="button" class="btn btn-gold btn-sm" id="btn-enc-ask-dialogue-q">${U.escapeHtml(dlgUi.askNewBtn || "Ask Question")}</button>
      </div>` : "";

    const enumsHtml = showEnumsTable ? `
      <div class="enc-enum-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h4 class="nks-heading-ico" style="margin:0;color:#065f46;font-size:0.96rem;">${nksIcoImg("halal", "nks-ico-inline")}<span>${U.escapeHtml(stripLeadingEmoji(ui.enumTitle || ""))}</span></h4>
          <input type="search" id="enc-enum-search" class="form-control" style="max-width:300px;padding:6px 10px;font-size:0.84rem;" value="${U.escapeHtml(encEnumQuery)}" placeholder="${U.escapeHtml(ui.enumSearchPh || "")}" />
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>${U.escapeHtml(ui.enumColCode || "Code")}</th>
                <th>${U.escapeHtml(ui.enumColStatus || "Status")}</th>
                <th>${U.escapeHtml(ui.enumColInfo || "Info")}</th>
              </tr>
            </thead>
            <tbody>
              ${filteredEnums.map(en => {
                const stCls = en.status === "halal" ? "enum-pill-halal" : (en.status === "avoid" ? "enum-pill-avoid" : "enum-pill-check");
                const stTxt = en.status === "halal" ? ui.stHalal : (en.status === "avoid" ? ui.stAvoid : ui.stCheck);
                return `
                  <tr>
                    <td style="white-space:nowrap;"><strong>${U.escapeHtml(en.code)}</strong></td>
                    <td><span class="${stCls}">${U.escapeHtml(stTxt || en.status)}</span></td>
                    <td style="white-space:normal;min-width:210px;">${U.escapeHtml(U.pickLang(en.info, currentLang))}</td>
                  </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>` : "";

    const isMobEnc = typeof window !== "undefined" && window.innerWidth <= 680;
    const rawGuidesHtml = buildInteractiveGuidesHubHtml(vis);
    const guidesFoldHtml = rawGuidesHtml ? (isMobEnc
      ? `<details class="enc-mobile-fold"><summary>✨ ${U.escapeHtml((IG_HUB_FALLBACK[currentLang] || IG_HUB_FALLBACK.nb).h.replace(/^✨\s*/, ""))}</summary><div class="enc-mobile-fold-body">${rawGuidesHtml}</div></details>`
      : rawGuidesHtml) : "";

    body.innerHTML = `
      ${guidesFoldHtml}
      <p class="alert-box alert-info enc-subtitle-mobile-hide" style="font-size:0.86rem;margin-bottom:12px;">${U.escapeHtml(ui.subtitle || "")}</p>

      ${(showNorth || showDialogue || showSciMiracles || showLangMiracles) ? `
        <div class="enc-mode-bar">
          <button type="button" class="enc-mode-btn ${(!isNorthMode && !isDialogueMode && !isSciMode && !isLangMode) ? "active" : ""}" data-enc-cat="all">${nksIcoImg("encyclopedia", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(ui.modeAll || "Full Encyclopedia"))}</span></button>
          ${showDialogue ? `<button type="button" class="enc-mode-btn is-dialogue ${isDialogueMode ? "active" : ""}" data-enc-cat="dialogue_apologetics">${nksIcoImg("miracles-dialogue", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(dlgUi.modeDialogue || "Horizons of Certainty"))}</span></button>` : ""}
          ${showSciMiracles ? `<button type="button" class="enc-mode-btn is-science ${isSciMode ? "active" : ""}" data-enc-cat="scientific_miracles">${nksIcoImg("miracles-science", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(sciUi.modeSci || "Scientific Signs"))}</span></button>` : ""}
          ${showLangMiracles ? `<button type="button" class="enc-mode-btn is-lang ${isLangMode ? "active" : ""}" data-enc-cat="linguistic_miracles">${nksIcoImg("miracles-lang", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(langUi.modeLang || "Linguistic Miracles"))}</span></button>` : ""}
          ${showNorth ? `<button type="button" class="enc-mode-btn is-north ${isNorthMode ? "active" : ""}" data-enc-cat="north_norway">${nksIcoImg("north-norway", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(ui.modeNorth || "Muslim in Northern Norway"))}</span></button>` : ""}
        </div>` : ""}

      <div style="margin-bottom:10px;">
        <input type="search" id="enc-search-input" class="form-control" value="${U.escapeHtml(encSearchQuery)}" placeholder="${U.escapeHtml(ui.searchPh || "")}" />
      </div>

      <div class="filter-pills" style="margin-bottom:12px;">
        ${catOrder.map(ck => `
          <button type="button" class="filter-pill filter-pill-ico ${encActiveCat === ck ? "active" : ""}" data-enc-cat="${ck}">
            ${nksIcoImg(ENC_CAT_ICON_MAP[ck] || "encyclopedia", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(cats[ck] || ck))}${catCounts[ck] ? ` (${catCounts[ck]})` : ""}</span>
          </button>`).join("")}
      </div>

      <!-- Qaf AI Research Integration Box (collapsible on mobile for maximum reading space) -->
      ${isMobEnc ? `<details class="enc-mobile-fold"><summary><span>${nksIcoImg("qaf-ai", "nks-ico-inline")} ${U.escapeHtml(stripLeadingEmoji(ui.qafTitle || "Qaf AI"))}</span></summary><div class="enc-mobile-fold-body">` : ""}
      <div class="enc-qaf-box">
        <h4 class="nks-heading-ico">${nksIcoImg("qaf-ai", "nks-ico-inline")}<span>${U.escapeHtml(stripLeadingEmoji(ui.qafTitle || "Qaf AI"))}</span></h4>
        <p>${U.escapeHtml(ui.qafDesc || "")}</p>
        <div class="enc-qaf-row">
          <input type="text" id="enc-qaf-input" value="${U.escapeHtml(encSearchQuery)}" placeholder="${U.escapeHtml(ui.qafPh || "")}" />
          <button type="button" class="btn btn-gold btn-sm" id="btn-enc-ask-qaf">${nksIcoImg("qaf-ai", "nks-ico-inline")} ${U.escapeHtml(stripLeadingEmoji(ui.qafBtn || "Ask Qaf AI ↗"))}</button>
        </div>
        ${showNorth ? `
          <label style="display:inline-flex;align-items:center;gap:6px;margin-top:8px;font-size:0.8rem;color:#fde68a;cursor:pointer;font-weight:700;">
            <input type="checkbox" id="enc-qaf-north-ctx" ${isNorthMode ? "checked" : ""} />
            <span>${U.escapeHtml(ui.qafCtx || "")}</span>
          </label>` : ""}
        <div id="enc-qaf-reply-box" class="enc-qaf-reply" style="display:none;"></div>
      </div>
      ${isMobEnc ? `</div></details>` : ""}

      ${dialogueControlsHtml}
      <div class="enc-list">${cardsHtml}</div>
      ${hasMoreCards ? `
        <div class="enc-load-more-bar">
          <span class="enc-load-more-meta">${U.escapeHtml(pgUi.showing(visibleItems.length, filtered.length))}</span>
          <div class="enc-load-more-actions">
            <button type="button" class="btn btn-primary btn-sm" id="btn-enc-show-more">${U.escapeHtml(pgUi.more(Math.min(12, filtered.length - visibleItems.length)))}</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-enc-show-all">${U.escapeHtml(pgUi.all(filtered.length))}</button>
          </div>
        </div>` : ""}
      ${dialogueAskBoxHtml}
      ${enumsHtml}

      <div class="alert-box alert-warn" style="margin-top:16px;font-size:0.82rem;line-height:1.65;">
        ${U.escapeHtml(ui.disclaimer || "")}
      </div>
      <div class="enc-back-top-wrap">
        <button type="button" class="btn btn-outline btn-sm" id="btn-enc-scroll-top">↑ ${U.escapeHtml(({
          nb: "Tilbake til toppen", en: "Back to Top", ar: "العودة للأعلى",
          ur: "اوپر جائیں", fa: "بازگشت به بالا", ps: "پورته لاړ شئ",
          so: "Ku noqo kor", tr: "Yukarı Dön", ku: "Vegere Jor"
        })[currentLang] || "Back to Top")}</button>
      </div>
    `;

    // Defer heavy print HTML generation until user actually clicks Print (big mobile speed win!)
    const isRtl = document.documentElement.dir === "rtl";
    _encLastPrintCtx = { filtered, ui, isRtl };
    delete body.dataset.printHtml;

    // Bind chunked Show More / Show All buttons
    const showMoreBtn = document.getElementById("btn-enc-show-more");
    if (showMoreBtn) {
      showMoreBtn.addEventListener("click", () => {
        encVisibleLimit += 12;
        renderEncyclopediaModal();
      });
    }
    const showAllBtn = document.getElementById("btn-enc-show-all");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        encVisibleLimit = filtered.length;
        renderEncyclopediaModal();
      });
    }

    // Record real Encyclopedia open duration (ms) for admin telemetry
    if (window.__NKS_PERF && typeof window.__NKS_PERF._encT0 === "number") {
      const _nowT = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
      window.__NKS_PERF.encOpenMs = Math.max(1, Math.round(_nowT - window.__NKS_PERF._encT0));
      delete window.__NKS_PERF._encT0;
      if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.updatePerfChip === "function") {
        window.__NKS_ADM_UI.updatePerfChip(currentLang);
      }
    }

    const scheduleEncSearchRerender = (focusId, loadAllIfNeeded) => {
      if (window._nksEncSearchTimer) clearTimeout(window._nksEncSearchTimer);
      window._nksEncSearchTimer = setTimeout(() => {
        if (loadAllIfNeeded && encSearchQuery.trim().length >= 2 && encActiveCat === "all" && (!isEncModuleReady("dialogue") || !isEncModuleReady("science") || !isEncModuleReady("lang"))) {
          ensureEncyclopediaLoaded().then(() => {
            const m = document.getElementById("modal-encyclopedia");
            if (m && m.classList.contains("open")) {
              renderEncyclopediaModal();
              const f2 = document.getElementById(focusId);
              if (f2) { f2.focus(); f2.setSelectionRange(f2.value.length, f2.value.length); }
            }
          });
        }
        renderEncyclopediaModal();
        const fresh = document.getElementById(focusId);
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      }, 200);
    };

    const sInp = document.getElementById("enc-search-input");
    if (sInp) {
      sInp.addEventListener("input", () => {
        encSearchQuery = sInp.value;
        encVisibleLimit = 12;
        scheduleEncSearchRerender("enc-search-input", true);
      });
    }
    const eInp = document.getElementById("enc-enum-search");
    if (eInp) {
      eInp.addEventListener("input", () => {
        encEnumQuery = eInp.value;
        scheduleEncSearchRerender("enc-enum-search", false);
      });
    }
    document.getElementById("btn-enc-scroll-top")?.addEventListener("click", () => {
      body.scrollTo({ top: 0, behavior: "smooth" });
    });
    const qBtn = document.getElementById("btn-enc-ask-qaf");
    if (qBtn) {
      qBtn.addEventListener("click", () => {
        const qVal = (document.getElementById("enc-qaf-input") && document.getElementById("enc-qaf-input").value) || "";
        const nCtx = !!(document.getElementById("enc-qaf-north-ctx") && document.getElementById("enc-qaf-north-ctx").checked);
        launchQafAiSearch(qVal, nCtx);
      });
    }
    const qInp = document.getElementById("enc-qaf-input");
    if (qInp) {
      qInp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          const nCtx = !!(document.getElementById("enc-qaf-north-ctx") && document.getElementById("enc-qaf-north-ctx").checked);
          launchQafAiSearch(qInp.value, nCtx);
        }
      });
    }
    body.querySelectorAll(":scope > :not(.enc-list) .enc-ask-qaf-topic").forEach(btn => {
      btn.addEventListener("click", () => {
        launchQafAiSearch(btn.dataset.qafQ || "", btn.dataset.qafNorth === "1");
      });
    });
    const langSearchInp = document.getElementById("lang-inline-search");
    if (langSearchInp) {
      langSearchInp.addEventListener("input", () => {
        encSearchQuery = langSearchInp.value;
        scheduleEncSearchRerender("lang-inline-search", false);
      });
    }
    body.querySelectorAll("[data-lang-gate]").forEach(btn => {
      btn.addEventListener("click", () => {
        encLangGate = btn.dataset.langGate || "all";
        encOpenEntryId = "";
        renderEncyclopediaModal();
      });
    });
    const gemBtn = document.getElementById("btn-lang-daily-gem");
    if (gemBtn) {
      gemBtn.addEventListener("click", () => {
        encLangGate = "all";
        encSearchQuery = "";
        encOpenEntryId = gemBtn.dataset.gemId || "";
        renderEncyclopediaModal();
        const el = document.getElementById("enc-card-" + encOpenEntryId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
    const sciSearchInp = document.getElementById("sci-inline-search");
    if (sciSearchInp) {
      sciSearchInp.addEventListener("input", () => {
        encSearchQuery = sciSearchInp.value;
        scheduleEncSearchRerender("sci-inline-search", false);
      });
    }
    body.querySelectorAll("[data-sci-domain]").forEach(btn => {
      btn.addEventListener("click", () => {
        encSciDomain = btn.dataset.sciDomain || "all";
        encOpenEntryId = "";
        renderEncyclopediaModal();
      });
    });
    const dlgSearchInp = document.getElementById("dlg-inline-search");
    if (dlgSearchInp) {
      dlgSearchInp.addEventListener("input", () => {
        encSearchQuery = dlgSearchInp.value;
        scheduleEncSearchRerender("dlg-inline-search", false);
      });
    }
    const favFilterBtn = document.getElementById("btn-enc-fav-filter");
    if (favFilterBtn) favFilterBtn.addEventListener("click", () => { encFavOnly = !encFavOnly; renderEncyclopediaModal(); });
    const dailyPickBtn = document.getElementById("btn-dlg-daily-pick");
    if (dailyPickBtn && dlgEntriesAll.length) {
      dailyPickBtn.addEventListener("click", () => {
        const dayIdx = Math.floor(Date.now() / 86400000) % dlgEntriesAll.length;
        const pick = dlgEntriesAll[dayIdx];
        if (!pick) return;
        encDialoguePath = "all";
        encDialogueTopic = "all";
        encDialogueScholar = "all";
        encFavOnly = false;
        encOpenEntryId = pick.id;
        renderEncyclopediaModal();
        setTimeout(() => {
          const el = document.getElementById("enc-card-" + pick.id);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    }
    body.querySelectorAll(":scope > :not(.enc-list) .lang-share-card-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const it = entryById[btn.dataset.langShareId];
        if (it) shareEncyclopediaCardImage(it);
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) .dlg-open-quran-ref").forEach(btn => {
      btn.addEventListener("click", () => {
        const pg = parseInt(btn.dataset.qrRefPage, 10) || 1;
        closeModal(document.getElementById("modal-encyclopedia"));
        openQuranAtPage(pg, false);
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) .dlg-read-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const rid = btn.dataset.dlgReadId;
        if (!rid) return;
        const rset = loadDlgReadSet();
        if (rset.has(rid)) rset.delete(rid); else rset.add(rid);
        saveDlgReadSet(rset);
        encOpenEntryId = rid;
        renderEncyclopediaModal();
      });
    });
    const bindHydratedCardButtons = (scopeEl) => {
      if (!scopeEl) return;
      scopeEl.querySelectorAll("[data-wa-enc-id]").forEach(btn => {
        btn.addEventListener("click", () => {
          const it = entryById[btn.dataset.waEncId];
          if (!it) return;
          const waMsg = [
            `📚 *${U.pickLang(it.title, currentLang)}*`,
            it.claim ? `❓ ${U.pickLang(it.claim, currentLang)}` : "",
            stripEncMarkdown(U.pickLang(it.body, currentLang)),
            it.quranRefs ? `📖 ${it.quranRefs}` : "",
            it.hadithRefs ? `📜 ${it.hadithRefs}` : "",
            it.sources ? `📚 ${it.sources}` : "",
            "",
            `🏛️ ${U.tMain("brandName")} – Harstad`,
            `🔗 ${resolveEncEntryDeepLink(it)}`
          ].filter(Boolean).join("\n");
          window.open("https://wa.me/?text=" + encodeURIComponent(waMsg), "_blank", "noopener,noreferrer");
        });
      });
      scopeEl.querySelectorAll(".enc-ask-qaf-topic").forEach(btn => {
        btn.addEventListener("click", () => launchQafAiSearch(btn.dataset.qafQ || "", btn.dataset.qafNorth === "1"));
      });
      scopeEl.querySelectorAll(".lang-share-card-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const it = entryById[btn.dataset.langShareId];
          if (it) shareEncyclopediaCardImage(it);
        });
      });
      scopeEl.querySelectorAll(".dlg-open-quran-ref").forEach(btn => {
        btn.addEventListener("click", () => {
          const pg = parseInt(btn.dataset.qrRefPage, 10) || 1;
          closeModal(document.getElementById("modal-encyclopedia"));
          openQuranAtPage(pg, false);
        });
      });
      scopeEl.querySelectorAll(".dlg-read-toggle").forEach(btn => {
        btn.addEventListener("click", () => {
          const rid = btn.dataset.dlgReadId;
          if (!rid) return;
          const rset = loadDlgReadSet();
          if (rset.has(rid)) rset.delete(rid); else rset.add(rid);
          saveDlgReadSet(rset);
          encOpenEntryId = rid;
          renderEncyclopediaModal();
        });
      });
      scopeEl.querySelectorAll(".enc-fav-toggle").forEach(btn => {
        btn.addEventListener("click", () => {
          const fid = btn.dataset.encFav;
          if (!fid) return;
          const set = loadEncFavorites();
          if (set.has(fid)) set.delete(fid); else set.add(fid);
          saveEncFavorites(set);
          renderEncyclopediaModal();
        });
      });
      scopeEl.querySelectorAll("[data-enc-action]").forEach(btn => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.encAction;
          if (act === "prayer_guide") { encActiveGuide = "prayer"; renderEncyclopediaModal(); }
          else if (act === "wudu_guide") { encActiveGuide = "wudu"; renderEncyclopediaModal(); }
          else if (act === "zakat_calc") { closeModal(document.getElementById("modal-encyclopedia")); openModal("modal-zakat"); }
          else if (act === "north_cat") { encActiveCat = "north_norway"; encOpenEntryId = ""; renderEncyclopediaModal(); }
        });
      });
      scopeEl.querySelectorAll("[data-enc-copy-link]").forEach(btn => {
        btn.addEventListener("click", () => {
          const url = btn.dataset.encCopyLink || `${getSiteOriginUrl()}?open=encyclopedia`;
          const ct9 = ENC_CARD_TOOLS_9[currentLang] || ENC_CARD_TOOLS_9.nb;
          copyTextResilient(url).then(() => {
            if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ct9.copied, "success", 2800);
          });
        });
      });
      scopeEl.querySelectorAll("[data-enc-card-top]").forEach(btn => {
        btn.addEventListener("click", () => {
          const cardEl = document.getElementById(btn.dataset.encCardTop || "");
          if (cardEl) cardEl.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
      scopeEl.querySelectorAll("[data-dlg-print-one]").forEach(btn => {
        btn.addEventListener("click", () => {
          const it = entryById[btn.dataset.dlgPrintOne];
          if (!it) return;
          const secLabel = stripLeadingEmoji((cats && cats[it.cat]) || ui.modalTitle || "Encyclopedia");
          const cardTitle = U.pickLang(it.title, currentLang);
          const dUrl = resolveEncCardDeepLink(it);
          printOrMobilePdf(buildDialoguePrintHtml([it], secLabel, dUrl), `NKS-Card-${it.id || "item"}.pdf`, U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: cardTitle });
        });
      });
      scopeEl.querySelectorAll("[data-dlg-pdf-one]").forEach(btn => {
        btn.addEventListener("click", () => {
          const it = entryById[btn.dataset.dlgPdfOne];
          if (!it) return;
          const secLabel = stripLeadingEmoji((cats && cats[it.cat]) || ui.modalTitle || "Encyclopedia");
          const cardTitle = U.pickLang(it.title, currentLang);
          const dUrl = resolveEncCardDeepLink(it);
          printOrMobilePdf(buildDialoguePrintHtml([it], secLabel, dUrl), `NKS-Card-${it.id || "item"}.pdf`, U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: cardTitle, forcePdf: true });
        });
      });
      scopeEl.querySelectorAll("[data-dlg-scholar]").forEach(btn => {
        btn.addEventListener("click", () => {
          encDialogueScholar = btn.dataset.dlgScholar || "all";
          encOpenEntryId = "";
          renderEncyclopediaModal();
        });
      });
      scopeEl.querySelectorAll("[data-dlg-jump]").forEach(btn => {
        btn.addEventListener("click", () => {
          const targetId = btn.dataset.dlgJump;
          if (!targetId) return;
          encDialoguePath = "all";
          encDialogueTopic = "all";
          encDialogueScholar = "all";
          encFavOnly = false;
          encOpenEntryId = targetId;
          renderEncyclopediaModal();
          setTimeout(() => {
            const el = document.getElementById("enc-card-" + targetId);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 60);
        });
      });
      scopeEl.querySelectorAll("[data-dlg-load-video]").forEach(btn => {
        btn.addEventListener("click", () => {
          const vUrl = btn.dataset.dlgLoadVideo || "";
          const tid = btn.dataset.dlgVidTarget || "";
          const slot = scopeEl.querySelector(`[data-dlg-vid-box="${tid}"]`);
          if (slot && vUrl) {
            slot.innerHTML = `<div class="dlg-video-frame"><iframe src="${U.escapeHtml(vUrl)}" loading="lazy" allowfullscreen referrerpolicy="no-referrer"></iframe></div>`;
          }
        });
      });
    };

    body.querySelectorAll("details.enc-item").forEach(det => {
      const bDiv = det.querySelector(".enc-item-body");
      if (det.open && bDiv && bDiv.dataset.lazyBody === "0") {
        bindHydratedCardButtons(bDiv);
      }
      det.addEventListener("toggle", () => {
        if (!det.open) return;
        const eid = (det.id || "").replace(/^enc-card-/, "");
        const itemObj = entryById[eid];
        if (bDiv && bDiv.dataset.lazyBody === "1" && itemObj) {
          bDiv.innerHTML = buildEncCardBodyHtml(itemObj);
          bDiv.dataset.lazyBody = "0";
          bindHydratedCardButtons(bDiv);
        }
        if (itemObj && (itemObj.cat === "dialogue_apologetics" || itemObj.cat === "scientific_miracles" || itemObj.cat === "linguistic_miracles")) {
          const rset = loadDlgReadSet();
          if (!rset.has(eid)) { rset.add(eid); saveDlgReadSet(rset); }
        }
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) .enc-fav-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const fid = btn.dataset.encFav;
        if (!fid) return;
        const set = loadEncFavorites();
        if (set.has(fid)) set.delete(fid);
        else set.add(fid);
        saveEncFavorites(set);
        renderEncyclopediaModal();
      });
    });
    const resolveEncCardDeepLink = (it) => {
      const mKey = it && it.cat === "scientific_miracles" ? "science" : (it && it.cat === "linguistic_miracles" ? "lang" : "dialogue");
      return it && it.id
        ? `${getSiteOriginUrl()}?open=encyclopedia&mode=${mKey}&entry=${encodeURIComponent(it.id)}`
        : `${getSiteOriginUrl()}?open=encyclopedia&mode=${mKey}`;
    };
    const buildDialoguePrintHtml = (itemsList, sectionStr, directUrlStr) => buildPrintLayoutHtml({
      title: U.tMain("footerOrgName"),
      metaRightHtml: "",
      bodyHtml: `
        ${(itemsList.length > 1 && sectionStr) ? `<div class="doc-a4-sec-pill">${U.escapeHtml(sectionStr)}</div>` : ""}
        ${itemsList.map(it => {
          const scNames = (Array.isArray(it.scholars) ? it.scholars : []).map(sid => scholarById[sid] ? U.pickLang(scholarById[sid].name, currentLang) : "").filter(Boolean).join(" • ");
          const itemTitle = U.pickLang(it.title, currentLang);
          const itemSecLbl = (itemsList.length === 1 && sectionStr) ? `<div class="doc-a4-sec-pill">${U.escapeHtml(sectionStr)}</div>` : "";
          return `
            <div class="doc-a4-item" style="margin-bottom:14px;border-bottom:1px solid #cbd7e6;padding-bottom:10px;color:#000;">
              ${itemSecLbl}
              <h3 style="margin:0 0 7px;font-size:12.5pt;color:#0b2239;line-height:1.42;">${U.escapeHtml(itemTitle)}</h3>
              ${it.claim ? `<div class="doc-a4-claim" style="font-size:9.6pt;font-weight:700;margin-bottom:8px;">${U.escapeHtml(U.pickLang(it.claim, currentLang))}</div>` : ""}
              <div class="enc-print-prose" style="font-size:9.6pt;line-height:1.74;color:#111;">${formatEncEssayHtml(U.pickLang(it.body, currentLang))}</div>
              ${buildEncScholarQuoteHtml(it, true)}
              <div style="margin-top:9px;padding-top:6px;border-top:1px dashed #cbd7e6;display:flex;flex-direction:column;gap:3px;">
                ${scNames ? `<div style="font-size:8.3pt;"><strong>${U.escapeHtml(dlgUi.scholarsTag || "Scholars:")}</strong> ${U.escapeHtml(scNames)}</div>` : ""}
                ${it.quranRefs ? `<div style="font-size:8.3pt;"><strong>${U.escapeHtml(ui.quranLbl || "Quran:")}</strong> ${U.escapeHtml(it.quranRefs)}</div>` : ""}
                ${it.hadithRefs ? `<div style="font-size:8.3pt;"><strong>${U.escapeHtml(ui.hadithLbl || "Sunnah:")}</strong> ${U.escapeHtml(it.hadithRefs)}</div>` : ""}
                ${it.sources ? `<div style="font-size:8pt;color:#333;"><strong>${U.escapeHtml(ui.sourceLbl || "Sources:")}</strong> ${U.escapeHtml(it.sources)}</div>` : ""}
              </div>
            </div>`;
        }).join("")}`,
      directUrl: directUrlStr || `${getSiteOriginUrl()}?open=encyclopedia`,
      isRtl
    });
    const printTrackBtn = document.getElementById("btn-dlg-print-track");
    if (printTrackBtn) {
      printTrackBtn.addEventListener("click", () => {
        if (!filtered.length) return;
        const secHead = stripLeadingEmoji(isLangMode ? (langUi.catLabel || ui.modalTitle || "") : (isSciMode ? (sciUi.catLabel || ui.modalTitle || "") : (dlgUi.catLabel || ui.modalTitle || "")));
        const trackMode = isLangMode ? "lang" : (isSciMode ? "science" : "dialogue");
        const dUrl = `${getSiteOriginUrl()}?open=encyclopedia&mode=${trackMode}`;
        printOrMobilePdf(buildDialoguePrintHtml(filtered, secHead, dUrl), "NKS-Harstad-Encyclopedia.pdf", U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: secHead });
      });
    }
    const pdfTrackBtn = document.getElementById("btn-dlg-pdf-track");
    if (pdfTrackBtn) {
      pdfTrackBtn.addEventListener("click", () => {
        if (!filtered.length) return;
        const secHead = stripLeadingEmoji(isLangMode ? (langUi.catLabel || ui.modalTitle || "") : (isSciMode ? (sciUi.catLabel || ui.modalTitle || "") : (dlgUi.catLabel || ui.modalTitle || "")));
        const trackMode = isLangMode ? "lang" : (isSciMode ? "science" : "dialogue");
        const dUrl = `${getSiteOriginUrl()}?open=encyclopedia&mode=${trackMode}`;
        printOrMobilePdf(buildDialoguePrintHtml(filtered, secHead, dUrl), "NKS-Harstad-Encyclopedia.pdf", U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: secHead, forcePdf: true });
      });
    }
    body.querySelectorAll("[data-enc-mob-filters]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mEl = document.getElementById("modal-encyclopedia");
        if (!mEl) return;
        const openNow = mEl.classList.toggle("is-enc-filters-open");
        btn.setAttribute("aria-expanded", openNow ? "true" : "false");
        btn.classList.toggle("btn-gold", openNow);
        btn.classList.toggle("btn-outline", !openNow);
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) [data-enc-action]").forEach(btn => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.encAction;
        if (act === "prayer_guide") { encActiveGuide = "prayer"; renderEncyclopediaModal(); }
        else if (act === "wudu_guide") { encActiveGuide = "wudu"; renderEncyclopediaModal(); }
        else if (act === "zakat_calc") { closeModal(document.getElementById("modal-encyclopedia")); openModal("modal-zakat"); }
        else if (act === "north_cat") { encActiveCat = "north_norway"; encOpenEntryId = ""; renderEncyclopediaModal(); }
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) [data-enc-copy-link]").forEach(btn => {
      btn.addEventListener("click", () => {
        const url = btn.dataset.encCopyLink || `${getSiteOriginUrl()}?open=encyclopedia`;
        const ct9 = ENC_CARD_TOOLS_9[currentLang] || ENC_CARD_TOOLS_9.nb;
        copyTextResilient(url).then(() => {
          if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ct9.copied, "success", 2800);
        });
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) [data-enc-card-top]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cardEl = document.getElementById(btn.dataset.encCardTop || "");
        if (cardEl) cardEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) [data-dlg-print-one]").forEach(btn => {
      btn.addEventListener("click", () => {
        const it = entryById[btn.dataset.dlgPrintOne];
        if (!it) return;
        const secLabel = stripLeadingEmoji((cats && cats[it.cat]) || ui.modalTitle || "Encyclopedia");
        const cardTitle = U.pickLang(it.title, currentLang);
        const dUrl = resolveEncCardDeepLink(it);
        printOrMobilePdf(buildDialoguePrintHtml([it], secLabel, dUrl), `NKS-Card-${it.id || "item"}.pdf`, U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: cardTitle });
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) [data-dlg-pdf-one]").forEach(btn => {
      btn.addEventListener("click", () => {
        const it = entryById[btn.dataset.dlgPdfOne];
        if (!it) return;
        const secLabel = stripLeadingEmoji((cats && cats[it.cat]) || ui.modalTitle || "Encyclopedia");
        const cardTitle = U.pickLang(it.title, currentLang);
        const dUrl = resolveEncCardDeepLink(it);
        printOrMobilePdf(buildDialoguePrintHtml([it], secLabel, dUrl), `NKS-Card-${it.id || "item"}.pdf`, U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: cardTitle, forcePdf: true });
      });
    });
    body.querySelectorAll("[data-dlg-load-video]").forEach(btn => {
      btn.addEventListener("click", () => {
        const url = btn.dataset.dlgLoadVideo || "";
        const tid = btn.dataset.dlgVidTarget || "";
        const slot = body.querySelector(`[data-dlg-vid-box="${tid}"]`);
        if (!url || !slot) return;
        slot.innerHTML = `<div class="dlg-video-embed"><iframe src="${U.escapeHtml(url)}" title="Video Lecture" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
      });
    });
    body.querySelectorAll("[data-dlg-path]").forEach(btn => {
      btn.addEventListener("click", () => {
        encDialoguePath = btn.dataset.dlgPath || "all";
        encDialogueTopic = "all";
        encOpenEntryId = "";
        renderEncyclopediaModal();
      });
    });
    body.querySelectorAll("[data-dlg-topic]").forEach(btn => {
      btn.addEventListener("click", () => {
        encDialogueTopic = btn.dataset.dlgTopic || "all";
        encOpenEntryId = "";
        renderEncyclopediaModal();
      });
    });
    body.querySelectorAll("[data-dlg-scholar]").forEach(btn => {
      btn.addEventListener("click", () => {
        encActiveCat = "dialogue_apologetics";
        encDialogueScholar = btn.dataset.dlgScholar || "all";
        encOpenEntryId = "";
        renderEncyclopediaModal();
      });
    });
    body.querySelectorAll("[data-dlg-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.dlgJump || "";
        const targetObj = entryById[targetId];
        if (!targetObj) return;
        encActiveCat = "dialogue_apologetics";
        encDialoguePath = targetObj.path || "all";
        encDialogueScholar = "all";
        encOpenEntryId = targetId;
        renderEncyclopediaModal();
        setTimeout(() => {
          const el = document.getElementById("enc-card-" + targetId);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    });
    const askDlgBtn = document.getElementById("btn-enc-ask-dialogue-q");
    if (askDlgBtn) {
      askDlgBtn.addEventListener("click", () => {
        closeModal(document.getElementById("modal-encyclopedia"));
        contactActiveTab = "message";
        openModal("modal-contact");
      });
    }
  }

  // =========================================================================
  // 12B. HARSTAD LIFE GUIDE (SERVICES, BUA & KIDS, HALAL DIRECTORY, TRANSPORT)
  // =========================================================================
  let harstadGuideTab = "services"; // services | kids | leisure | halal | transport
  let harstadLeisureFilter = "all"; // all | park | beach | kids

  const HARSTAD_LEISURE_BUILTINS = [
    {
      id: "hl_ls_folkeparken", cat: "park", icon: "🌲",
      name: "Folkeparken (Harstad)",
      address: "Folkeparken, 9404 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Folkeparken+Harstad",
      note: {
        nb: "Harstads største og mest populære friområde for familier: rolige skogsstier, tjern, tilrettelagte grillplasser for piknik, bærplukking om høsten og aking/ski om vinteren. God plass og ro for muslimske familier.",
        en: "Harstad's largest family forest & recreation park: peaceful walking trails, lakes, picnic & barbecue spots (grillplasser), autumn berry picking, and winter sledding/skiing. Plenty of quiet space for Muslim families.",
        ar: "أكبر متنزه طبيعي وعائلي في هارستاد: مسارات مشي هادئة بين الغابات، بحيرات صغيرة، أماكن مخصصة للشواء والنزهات الأسرية (Grillplasser)، قطف التوت في الخريف، والتزلج في الشتاء — مثالي لخصوصية الأسرة المسلمة.",
        ur: "ہارسٹاڈ کا سب سے بڑا خاندانی پارک: پرسکون پگڈنڈیاں، جھیلیں، فیملی باربی کیو اور پکنک کے مقامات، اور سردیوں میں برف پر کھیل۔ مسلم خاندانوں کے لیے پرامن اور مناسب جگہ۔",
        fa: "بزرگ‌ترین پارک طبیعی و خانوادگی هارستاد با مسیرهای پیاده‌روی آرام، جهیل‌ها، محل کباب و پیک‌نیک و بازی برف در زمستان — بسیار مناسب برای خانواده‌های مسلمان.",
        ps: "د هارسټاد تر ټولو لوی کورنی پارک: ارامې لارې، جهیلونه، د کباب او پکنک ځایونه او په ژمي کې د واورې لوبې — د مسلمانو کورنیو لپاره ډېر مناسب.",
        so: "Beerta ugu weyn ee qoysaska Harstad: waddooyin deggen oo kayn ah, harooyin, meelo hilibka lagu dubto (piknik) iyo baraf-ka-ciyaar jiilaalka. Waxay ku habboon tahay qoysaska Muslimiinta.",
        tr: "Harstad'ın en büyük aile doğa parkı: sakin yürüyüş yolları, göletler, aile piknik ve mangal alanları (grillplasser) ve kışın kızak/kayak imkânı. Müslüman aileler için huzurlu ve geniş bir alan.",
        ku: "Parka xwezayî ya herî mezin ji bo malbatan li Harstadê: rêyên meşê yên aram, gol, cihên pîknîk û biraştinê (grillplasser) û lîstika berfê di zivistanê de. Ji bo malbatên misilman guncav e."
      }
    },
    {
      id: "hl_ls_generalhagen", cat: "park", icon: "🌳",
      name: "Generalhagen (Harstad Sentrum)",
      address: "Sentrum, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Generalhagen+Harstad",
      note: {
        nb: "Koselig og sentral bypark med grøntområder, benker og lekeplass i gangavstand fra sentrum og Nor Kultursenter – ideell for en hyggelig familieettermiddag.",
        en: "Charming central green park with open lawns, benches, and a children's playground within walking distance of downtown and Nor Kultursenter — great for a relaxed family afternoon.",
        ar: "حديقة خضراء هادئة في وسط مدينة هارستاد على بُعد خطوات من المركز الثقافي، تضم مسطحات خضراء ومقاعد للجلوس ومنطقة ألعاب للأطفال — مثالية لنزهة عائلية سريعة ومريحة.",
        ur: "ہارسٹاڈ سینٹر اور نور کلچرل سینٹر کے قریب خوبصورت سرسبز پارک، جہاں بیٹھنے کی جگہ اور بچوں کا پلے گراؤنڈ موجود ہے۔",
        fa: "پارک سرسبز و مرکزی هارستاد در چند قدمی مرکز فرهنگی نور با چمنزار، چوکی و میدان بازی کودکان.",
        ps: "د هارسټاد په مرکز کې د نور کلتوري مرکز ته نږدې شین پارک چې د ماشومانو د لوبو ځای او د ناستې څوکۍ لري.",
        so: "Beer cagaaran oo ku taalla bartamaha Harstad oo u dhow xarunta, lehna meel carruurtu ku ciyaarto iyo kuraas nasasho.",
        tr: "Şehir merkezinde ve Nor Kultursenter'e yürüme mesafesinde yeşil alanlar, oturma bankları ve çocuk oyun alanı bulunan sakin şehir parkı.",
        ku: "Parkeke kesk li navenda Harstadê nêzîkî navendê bi qadên kesk, kursî û qada lîstikê ya zarokan."
      }
    },
    {
      id: "hl_ls_trondenes", cat: "park", icon: "🌊",
      name: "Trondenes Halvøy & Kyststien",
      address: "Trondenesveien, 9404 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Trondenes+Historiske+Senter+Harstad",
      note: {
        nb: "Nydelig og barnevognvennlig kyststi langs fjorden med åpne gressletter, frisk sjøluft og Trondenes Historiske Senter (familievennlig museum).",
        en: "Scenic, stroller-friendly coastal walking trail along the fjord with open green lawns, sea views, and the family-friendly Trondenes Historical Center.",
        ar: "ممشى ساحلي خلاب مناسب لعربات الأطفال على امتداد المضيق البحري مع مساحات خضراء واسعة وإطلالات بحرية هادئة ومركز تروندينس التاريخي المناسب للأسرة.",
        ur: "سمندر کے کنارے خوبصورت اور پرسکون واکنگ ٹریک (بچوں کی سٹرولر کے لیے موزوں)، ہریالی اور خاندانی میوزیم۔",
        fa: "مسیر پیاده‌روی ساحلی زیبا و مناسب کالسکه کودکان در کنار دریا همراه با موزیم تاریخی خانوادگی تروندنس.",
        ps: "د سمندر پر غاړه ښکلې او ارامه د ګرځېدو لاره (د ماشومانو کراچۍ لپاره مناسبه) او د تروندنس تاریخي موزیم.",
        so: "Waddo qurux badan oo xeebta dhinaceeda ah oo ku habboon qoysaska iyo gaariga carruurta, lehna muuqaal baddeed deggen.",
        tr: "Bebek arabasına uygun fiyort kıyısı yürüyüş yolu, geniş yeşil alanlar ve aile dostu Trondenes Tarih Merkezi.",
        ku: "Rêya meşê ya li ber peravê (ji bo ereboka zarokan guncav) bi dîmenên deryayê û Navenda Dîrokî ya Trondenes."
      }
    },
    {
      id: "hl_ls_grotavaer_ervika", cat: "beach", icon: "🏖️",
      name: "Grøtavær & Ervika (Strender & Kyst)",
      address: "Grøtavær / Ervika, Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gr%C3%B8tav%C3%A6r+Harstad",
      note: {
        nb: "Vakre, hvite sandstrender og stille viker rett utenfor Harstad sentrum. Perfekt for sommerpiknik, sandslott for barna og rolige stunder i naturen borte fra trengsel.",
        en: "Beautiful sandy beaches and quiet coastal coves just outside Harstad center. Ideal for summer family picnics, children's sand play, and calm views away from crowds.",
        ar: "شواطئ رملية بيضاء خلابة وخلجان هادئة قريبة من هارستاد؛ مثالية للرحلات الصيفية الأسرية ولعب الأطفال على الرمل وتأمل الغروب في أجواء هادئة بعيداً عن الازدحام.",
        ur: "ہارسٹاڈ کے قریب خوبصورت ریتیلے ساحل اور پرسکون مقامات، گرمیوں میں فیملی پکنک اور بچوں کے ریت پر کھیلنے کے لیے بہترین۔",
        fa: "سواحل شنی سفید و خلیج‌های آرام در بیرون شهر هارستاد؛ عالی برای پیک‌نیک تابستانی خانواده و بازی کودکان.",
        ps: "د هارسټاد په څنډه کې ښکلي شګلن ساحلونه او ارام ځایونه؛ د اوړي کورني پکنک او د ماشومانو لوبو لپاره غوره.",
        so: "Xeebaha bacaadka cad leh ee deggen ee u dhow Harstad, ku habboon piknikga xagaaga iyo ciyaarta carruurta.",
        tr: "Harstad merkeze yakın sakin kumsallar ve koylar; yazın kalabalıktan uzak aile pikniği ve çocukların kum oyunu için ideal.",
        ku: "Peravên qûma spî û aram nêzîkî Harstadê; ji bo pîknîka havînê ya malbatî û lîstika zarokan bê qerebalix."
      }
    },
    {
      id: "hl_ls_fjord_picnic", cat: "beach", icon: "🌅",
      name: "Åsegarden, Røkenes & Sørvika",
      address: "Harstad (Fjord & strandområder)",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=S%C3%B8rvika+Harstad",
      note: {
        nb: "Rolige og familievennlige fjord- og pikniksteder rundt Harstad der familier kan grille, fiske fra land eller nyte ettermiddagen i skjermede omgivelser.",
        en: "Calm, family-friendly fjord shores and picnic areas around Harstad where families can barbecue, fish from the shore, or enjoy a peaceful afternoon.",
        ar: "شواطئ ومضائق بحرية هادئة ومحبّبة للأسر حول هارستاد (أوسيغاردن، روكينيس، وسورفيكا) مناسبة للشواء العائلي، الصيد البسيط من الشاطئ، وجلسات الشاي الهادئة.",
        ur: "ہارسٹاڈ کے گرد پرسکون ساحلی اور پکنک کے مقامات جہاں خاندان باربی کیو اور ماہی گیری سے لطف اندوز ہو سکتے ہیں۔",
        fa: "سواحل آرام اطراف هارستاد برای کباب خانوادگی، ماهی‌گیری و عصرهای آرام در طبیعت.",
        ps: "د هارسټاد شاوخوا ارام ساحلونه چیرې چې کورنۍ پکنک او کبان نیول کولی شي.",
        so: "Meelo xeebeed oo deggen oo hareeraha Harstad ah oo qoysasku ku nastan karaan ama ku duban karaan cunto.",
        tr: "Harstad çevresinde ailece mangal yapabileceğiniz, kıyıdan balık tutabileceğiniz sakin fiyort ve piknik noktaları.",
        ku: "Peravên aram ên dora Harstadê ku malbat dikarin pîknîk bikin, masî bigirin û bêhna xwe vedin."
      }
    },
    {
      id: "hl_ls_ellis_lekeland", cat: "kids", icon: "🎪",
      name: "Ellis Lekeland",
      address: "Verkstedveien 15B, 9406 Harstad",
      phone: "+47 46 52 96 10",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ellis+Lekeland+Verkstedveien+15B+9406+Harstad",
      note: {
        nb: "Populært innendørs lekeland i Harstad med hoppeslott, sklier, klatrestativer og trygge lekeområder for barn – perfekt familieaktivitet på regnværs- og vinterdager. Tlf: +47 46 52 96 10.",
        en: "Popular indoor children's play center in Harstad featuring bouncy castles, slides, climbing structures, and safe play zones — an ideal family outing on rainy or cold days. Phone: +47 46 52 96 10.",
        ar: "مدينة ألعاب داخلية (مغلقة) مميزة ومناسبة جداً للأطفال والأسرة المسلمة في هارستاد، تضم نطاطيات هوائية وزحاليق ومساحات لعب آمنة؛ خيار مثالي للأيام الباردة أو الممطرة. الهاتف: 10 96 52 46 47+.",
        ur: "ہارسٹاڈ میں بچوں کا مشہور انڈور پلے لینڈ جہاں جمپنگ کاسل، سلائیڈز اور محفوظ کھیل کا ماحول موجود ہے — سردی اور بارش کے دنوں میں خاندانوں کے لیے بہترین۔ فون: +47 46 52 96 10۔",
        fa: "شهربازی سرپوشیده محبوب کودکان در هارستاد با قلعه بادی، سرسره و فضای بازی امن برای روزهای سرد و بارانی. تیلفون: +47 46 52 96 10.",
        ps: "په هارسټاد کې د ماشومانو مشهور سرپټی لوبغالی چې د یخو او باراني ورځو لپاره د کورنیو غوره انتخاب دی. ټیلیفون: +47 46 52 96 10.",
        so: "Goob ciyaar oo gudaha ah oo loogu talagalay carruurta Harstad, lehna ciyaaro ammaan ah — aad ugu fiican qoysaska maalmaha qabowga iyo roobka. Tel: +47 46 52 96 10.",
        tr: "Harstad'da şişme oyun alanları, kaydıraklar ve güvenli çocuk oyun bölümleri sunan popüler kapalı oyun parkı — yağmurlu ve soğuk günler için aile dostu ideal bir seçenek. Tel: +47 46 52 96 10.",
        ku: "Qada lîstika zarokan a hundirîn a naskirî li Harstadê bi lîstikên ewle ji bo zarokan — di rojên sar û baranê de ji bo malbatan pir guncav e. Tel: +47 46 52 96 10."
      }
    },
    {
      id: "hl_ls_playgrounds", cat: "kids", icon: "🎠",
      name: "Lekeparker & Skolegårder i Harstad",
      address: "Sentrum, Kanebogen, Seljestad & Heggen",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=lekeplass+Harstad",
      note: {
        nb: "Gratis, trygge og åpne lekeplasser og ballbinger ved nabolag og skoler (bl.a. Kanebogen, Seljestad, Stangnes og sentrum) – perfekt for aktiv og sunn barnelek hele året.",
        en: "Free, safe outdoor playgrounds and mini-pitches in Harstad neighborhoods and schoolyards (Kanebogen, Seljestad, Stangnes & center) — great for active, healthy kids' play.",
        ar: "ملاعب وحدائق أطفال مجانية وآمنة منتشرة في أحياء ومدارس هارستاد (وسط المدينة، كانبوغن، سيليستاد، هيغن) مزودة بأراجيح وملاعب كرة قدم مصغّرة للأطفال طوال العام.",
        ur: "ہارسٹاڈ کے محلوں اور اسکولوں میں بچوں کے لیے مفت اور محفوظ پلے گراؤنڈز اور کھیل کے میدان۔",
        fa: "میدان‌های بازی رایگان و امن کودکان در محله‌ها و مکاتب هارستاد در تمام طول سال.",
        ps: "د هارسټاد په کوڅو او ښوونځیو کې د ماشومانو لپاره وړیا او خوندي لوبغالي.",
        so: "Garoomada ciyaarta carruurta ee bilaashka ah oo ammaanka ah ee ku yaalla xaafadaha iyo dugsiyada Harstad.",
        tr: "Harstad mahalle ve okul bahçelerinde (Kanebogen, Seljestad, merkez) çocuklar için ücretsiz, güvenli oyun parkları ve mini sahalar.",
        ku: "Parkên lîstikê yên belaş û ewle ji bo zarokan li tax û dibistanên Harstadê."
      }
    },
    {
      id: "hl_ls_grottebadet", cat: "kids", icon: "🏊",
      name: "Grottebadet – Familiebadet i fjellet",
      address: "Tordenskjolds gate 1, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Grottebadet+Harstad",
      url: "https://www.grottebadet.no/",
      note: {
        nb: "Populært innendørs badeland inne i fjellet med varmt vann, sklier og barnebasseng. Merk for muslimske familier: heldekkende badetøy (burkini i rent badestoff) er tillatt; rolige formiddags- eller familietimer anbefales.",
        en: "Popular indoor warm waterpark inside the mountain with slides and kids' pools. Note for Muslim families: modest swimwear (clean burkini/swim fabric) is welcome; quieter morning/family hours are recommended.",
        ar: "مدينة ألعاب مائية داخلية دافئة مشهورة داخل الجبل في هارستاد بها منزلقات ومسابح للأطفال. ملاحظة للأسرة المسلمة: يُسمح بملابس السباحة المحتشمة (البوركيني المخصص للسباحة)، ويُنصح باختيار الساعات الصباحية أو الأوقات الأقل ازدحاماً.",
        ur: "پہاڑ کے اندر گرم پانی کا مشہور انڈور واٹر پارک اور بچوں کے پول۔ مسلم خاندانوں کے لیے نوٹ: باحیا سوئمنگ لباس (برقینی) کی اجازت ہے اور کم رش والے اوقات بہتر رہتے ہیں۔",
        fa: "پارک آبی سرپوشیده گرم داخل کوه با سرسره و حوض کودکان. نکته برای خانواده‌های مسلمان: لباس شنای محجبه (بورکینی) مجاز است و ساعات خلوت‌تر توصیه می‌شود.",
        ps: "د غره دننه ګرم اوبو پارک او د ماشومانو حوضونه. د مسلمانو کورنیو لپاره یادونه: اسلامي د لامبو جامې (بورکیني) اجازه لري او ارام وختونه غوره دي.",
        so: "Goob dabaal oo diirran oo ku dhex taal buurta Harstad. Ogeysiis qoysaska Muslimiinta: dharka dabaasha ee asturan (burkini) waa la oggol yahay.",
        tr: "Dağ içine kurulu sıcak sulu kapalı su parkı ve çocuk havuzları. Müslüman aileler için not: temiz yüzme kumaşından tesettür mayo (haşema) kabul edilmektedir; sakin saatler tercih edilebilir.",
        ku: "Parka avê ya hundirîn a germ di nav çiyê de bi hewzên zarokan. Têbînî ji bo malbatên misilman: cilên avjeniyê yên nixumandî (burkini) rêpêdayî ne."
      }
    },
    {
      id: "hl_ls_indoor_family", cat: "kids", icon: "📚",
      name: "Harstad Bibliotek, Kino & Sollifjellet",
      address: "Harstad Sentrum & Sollifjellet",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Harstad+Bibliotek",
      url: "https://www.harstadbibliotek.no/",
      note: {
        nb: "På regnværs- og vinterdager tilbyr Harstad Bibliotek en gratis, alkohol-fri barneavdeling med bøker, spill og lesekroker (og Harstad Kino har familiefilmer). På klare vinterkvelder er Sollifjellet flott for å se nordlys med familien.",
        en: "On rainy or cold days, Harstad Library offers a free, welcoming, alcohol-free children's corner with games and books (and Harstad Cinema shows family films). On clear winter nights, Sollifjellet is great for viewing the Northern Lights.",
        ar: "في الأيام الممطرة أو الباردة توفّر مكتبة هارستاد ركناً مجانياً وآمناً تماماً للأطفال للقراءة والألعاب الهادئة (خالي من أي أجواء غير مناسبة)، كما تعرض سينما هارستاد أفلاماً عائلية؛ وفي الليالي الصافية يُعد Sollifjellet مكاناً رائعاً لمشاهدة الشفق القطبي (Nordlys) مع الأسرة.",
        ur: "بارش یا سردی کے دنوں میں ہارسٹاڈ لائبریری میں بچوں کے لیے مفت کتابیں اور پرسکون کھیل کا گوشہ موجود ہے، اور صاف راتوں میں Sollifjellet سے شمالی روشنیاں (Nordlys) دیکھی جا سکتی ہیں۔",
        fa: "در روزهای بارانی و زمستانی، کتابخانه هارستاد بخش رایگان و امنی برای کودکان با کتاب‌ها و بازی‌های آرام دارد و در شب‌های صاف، کوه Sollifjellet برای تماشای شفق قطبی (Nordlys) با خانواده عالی است.",
        ps: "په باراني او یخو ورځو کې د هارسټاد کتابتون د ماشومانو لپاره وړیا او خوندي برخه لري او په صافه شپه کې Sollifjellet له کورنۍ سره د شمالي رڼا (Nordlys) د لیدو لپاره غوره ځای دی.",
        so: "Maalmaha roobka iyo qabowga, Maktabadda Harstad waxay leedahay qayb carruur oo bilaash ah oo ammaan ah; habeenada caddana Sollifjellet waxaa laga daawadaa iftiinka Nordlys.",
        tr: "Yağmurlu ve soğuk günlerde Harstad Kütüphanesi'nin ücretsiz ve huzurlu çocuk bölümü aileler için idealdir; açık kış gecelerinde ise Sollifjellet'te Kuzey Işıkları (Nordlys) izlenebilir.",
        ku: "Di rojên baran û sar de Pirtûkxaneya Harstadê beşa zarokan a belaş û aram pêşkêş dike; di şevên vekirî de li Sollifjellet ronahiya bakur (Nordlys) tê dîtin."
      }
    }
  ];


  const DSB_LOCAL_PDFS = {
    nb: { path: "docs/dsb-nb.pdf", filename: "DSB-Egenberedskap-Norsk.pdf" },
    en: { path: "docs/dsb-en.pdf", filename: "DSB-Self-Preparedness-English.pdf" },
    ar: { path: "docs/dsb-ar.pdf", filename: "DSB-Egenberedskap-Arabic.pdf" },
    fa: { path: "docs/dsb-fa.pdf", filename: "DSB-Egenberedskap-Persian.pdf" },
    so: { path: "docs/dsb-so.pdf", filename: "DSB-Egenberedskap-Somali.pdf" },
    tr: { path: "docs/dsb-tr.pdf", filename: "DSB-Egenberedskap-Turkish.pdf" },
    ur: { path: "docs/dsb-ur.pdf", filename: "DSB-Egenberedskap-Urdu.pdf" },
    ps: { path: "docs/dsb-nb.pdf", filename: "DSB-Egenberedskap-Norsk.pdf" },
    ku: { path: "docs/dsb-nb.pdf", filename: "DSB-Egenberedskap-Norsk.pdf" }
  };

  const EGENBEREDSKAP_I18N = {
    nb: {
      tabLbl: "🛡️ Egenberedskap (DSB)",
      badge: "DSB • PDF",
      title: "Egenberedskap i hjemmet (DSB-veileder)",
      summary: "Direktoratet for samfunnssikkerhet og beredskap (DSB) anbefaler at alle husstander i Norge kan klare seg selv i minst én uke ved strømbrudd, uvær eller bortfall av vann og mobilnett.",
      items: [
        "💧 Drikkevann (ca. 20 liter per person) og mat som tåler lagring uten kjøling eller koking",
        "🔥 Alternativ oppvarming, varme vinterklær, soveposer/pledd, lommelykt/hodelykt og stearinlys/fyrstikker",
        "📻 DAB-radio på batteri/sveiv, oppladet powerbank og nedskrevne viktige telefonnumre på papir",
        "🩺 Førstehjelpsutstyr, faste medisiner, hygieneartikler, jodtabletter (for barn/unge) og litt kontanter"
      ],
      cta: "⬇️ Last ned DSB-brosjyren (PDF – Norsk)",
      note: "Offisiell DSB-brosjyre «Slik bidrar du til Norges beredskap» – lastes ned direkte i PDF-format."
    },
    en: {
      tabLbl: "🛡️ Self-Preparedness (DSB)",
      badge: "DSB • PDF",
      title: "Emergency Self-Preparedness at Home (DSB Guide)",
      summary: "The Norwegian Directorate for Civil Protection (DSB) recommends every household be prepared to manage independently for at least one week during power, water, or telecom outages.",
      items: [
        "💧 Drinking water (~20 liters per person) and non-perishable food requiring no cooking",
        "🔥 Alternative heating, warm winter clothing, blankets/sleeping bags, flashlights, and candles/matches",
        "📻 Battery/crank DAB radio, charged power bank, and essential phone numbers written on paper",
        "🩺 First-aid kit, essential medications, hygiene supplies, iodine tablets (under 40), and some cash"
      ],
      cta: "⬇️ Download DSB Brochure (PDF – English)",
      note: "Official DSB brochure «Slik bidrar du til Norges beredskap» — downloads directly as PDF."
    },
    ar: {
      tabLbl: "🛡️ الاستعداد الذاتي للطوارئ (DSB)",
      badge: "DSB • PDF",
      title: "الاستعداد الذاتي للطوارئ في المنزل (تعليمات DSB النرويجية)",
      summary: "توصي مديرية الحماية المدنية والطوارئ النرويجية (DSB) بأن تكون كل أسرة مستعدة للاكتفاء الذاتي لمدة أسبوع على الأقل عند انقطاع الكهرباء أو الماء أو شبكات الاتصال أو العواصف الشتوية في شمال النرويج.",
      items: [
        "💧 مياه شرب مخزّنة (نحو 20 لتراً لكل فرد) وأغذية جافة أو معلّبة لا تحتاج إلى طهي أو تبريد",
        "🔥 تدفئة بديلة، ملابس شتوية دافئة وبطانيات، مصابيح يدوية ببطاريات، وشموع وأعواد ثقاب",
        "📻 راديو DAB يعمل بالبطارية أو اليد لمتابعة تنبيهات الطوارئ، باوربانك مشحون، وأرقام الطوارئ مكتوبة ورقياً",
        "🩺 حقيبة إسعافات أولية، الأدوية الأساسية، مستلزمات النظافة، أقراص اليود (لمن هم دون 40 عاماً)، ومبلغ نقدي احتياطي"
      ],
      cta: "⬇️ تحميل دليل DSB الإرشادي مباشرة (PDF – العربية)",
      note: "الكتيّب الرسمي الصادر عن DSB يُحمَّل مباشرة بصيغة PDF باللغة العربية."
    },
    ur: {
      tabLbl: "🛡️ ہنگامی تیاری (DSB)",
      badge: "DSB • PDF",
      title: "گھر میں ہنگامی خود انحصاری (DSB گائیڈ)",
      summary: "ناروے کا ادارہ برائے شہری تحفظ (DSB) سفارش کرتا ہے کہ ہر گھرانہ بجلی، پانی یا نیٹ ورک کی بندش کی صورت میں کم از کم ایک ہفتے کے لیے ضروری سامان تیار رکھے۔",
      items: [
        "💧 پینے کا پانی (تقریباً 20 لیٹر فی فرد) اور بغیر پکائے کھانے والی محفوظ اشیاء",
        "🔥 متبادل حرارت، گرم سردیوں کے کپڑے، کمبل، ٹارچ اور موم بتیاں/ماچس",
        "📻 بیٹری والا DAB ریڈیو، چارج شدہ پاور بینک اور کاغذ پر لکھے ہوئے اہم فون نمبرز",
        "🩺 فرسٹ ایڈ کٹ، ضروری ادویات، صفائی کا سامان اور کچھ نقد رقم"
      ],
      cta: "⬇️ DSB گائیڈ براہِ راست ڈاؤن لوڈ کریں (PDF – اردو)",
      note: "DSB کا سرکاری کتابچہ براہِ راست PDF فارمیٹ میں ڈاؤن لوڈ ہوتا ہے۔"
    },
    fa: {
      tabLbl: "🛡️ آمادگی اضطراری (DSB)",
      badge: "DSB • PDF",
      title: "آمادگی خودجوش اضطراری در منزل (راهنمای DSB)",
      summary: "اداره حفاظت ملکی ناروی (DSB) توصیه می‌کند هر خانواده برای حداقل یک هفته قطعی برق، آب یا مخابرات در شرایط زمستانی آماده باشد.",
      items: [
        "💧 آب آشامیدنی (حدود ۲۰ لیتر برای هر نفر) و مواد غذایی خشک و کنسروی بدون نیاز به پخت‌وپز",
        "🔥 گرمایش جایگزین، لباس گرم زمستانی، کمپل، چراغ‌قوه و شمع/گوگرد",
        "📻 رادیو DAB باتری‌دار، پاوربانک شارژشده و شماره‌های مهم نوشته‌شده روی کاغذ",
        "🩺 جعبه کمک‌های اولیه، داروهای ضروری، لوازم بهداشتی و مقدار کمی پول نقد"
      ],
      cta: "⬇️ دانلود مستقیم راهنمای DSB (PDF – فارسی / دری)",
      note: "بروشور رسمی DSB مستقیماً در فرمت PDF دانلود می‌شود."
    },
    ps: {
      tabLbl: "🛡️ د بیړنیو حالاتو چمتووالی (DSB)",
      badge: "DSB • PDF (Norsk)",
      title: "په کور کې د بیړنیو حالاتو چمتووالی (د DSB لارښود)",
      summary: "د ناروې د ملکي خوندیتوب اداره (DSB) سپارښتنه کوي چې هره کورنۍ د برېښنا، اوبو یا مخابراتو د پرې کېدو پر مهال لږ تر لږه د یوې اونۍ لپاره چمتووالی ولري.",
      items: [
        "💧 د څښاک پاکې اوبه (شاوخوا ۲۰ لیتره د هر کس لپاره) او وچ یا قطۍ خوراکي توکي",
        "🔥 بدیله تودوخه، تودې ژمنۍ جامې، کمپلې، لاسي څراغ او شمعې/اورلګیت",
        "📻 د بیټرۍ راډیو، چارج شوی پاوربانک او پر کاغذ لیکل شوې اړینې شمېرې",
        "🩺 د لومړنیو مرستو بکس، اړین درمل، د پاکوالي توکي او لږ نغدې پیسې"
      ],
      cta: "⬇️ د DSB لارښود مستقیم ډاونلوډ کړئ (PDF – Norsk)",
      note: "د DSB رسمي لارښود په نارویژي ژبه (Norsk) مستقیماً د PDF په بڼه ډاونلوډ کېږي."
    },
    so: {
      tabLbl: "🛡️ U-diyaargarowga Degdegga (DSB)",
      badge: "DSB • PDF",
      title: "U-diyaargarowga Xaaladaha Degdegga ah (Hagaha DSB)",
      summary: "Hay'adda DSB ee Norway waxay ku talinaysaa in qoys kastaa diyaar u ahaado inuu isku filnaado ugu yaraan hal toddobaad haddii korontadu ama biyuhu go'aan.",
      items: [
        "💧 Biyo cabitaan ah (~20 litir qofkiiba) iyo cunto qalalan oo aan u baahnayn karkarinta",
        "🔥 Kuleyl dheeraad ah, dhar diirran, bustayaal, toosh iyo shumacyo",
        "📻 Raadiye DAB oo baytari leh, power bank buuxa iyo telefoonno muhiim ah oo warqad ku qoran",
        "🩺 Sanduuqa gargaarka degdegga ah, daawooyinka muhiimka ah iyo xoogaa lacag kaash ah"
      ],
      cta: "⬇️ Soo degso Buug-yaraha DSB (PDF – Soomaali)",
      note: "Buug-yaraha rasmiga ah ee DSB wuxuu si toos ah ugu soo degayaa qaabka PDF."
    },
    tr: {
      tabLbl: "🛡️ Acil Durum Hazırlığı (DSB)",
      badge: "DSB • PDF",
      title: "Evde Acil Durum Hazırlığı (DSB Rehberi)",
      summary: "Norveç Sivil Koruma Müdürlüğü (DSB), elektrik, su veya iletişim kesintilerine karşı her hanenin en az bir hafta kendi kendine yetebilecek hazırlığa sahip olmasını önerir.",
      items: [
        "💧 İçme suyu (kişi başı yaklaşık 20 litre) ve pişirme gerektirmeyen dayanıklı gıdalar",
        "🔥 Yedek ısınma, sıcak kışlık giysiler, battaniye, el feneri ve mum/kibrit",
        "📻 Pilli/kurmalı DAB radyo, dolu powerbank ve kâğıda yazılı önemli telefon numaraları",
        "🩺 İlk yardım çantası, düzenli ilaçlar, hijyen malzemeleri ve bir miktar nakit para"
      ],
      cta: "⬇️ DSB Rehberini Doğrudan İndir (PDF – Türkçe)",
      note: "Resmî DSB broşürü doğrudan PDF olarak indirilir."
    },
    ku: {
      tabLbl: "🛡️ Amadekariya Lezgîn (DSB)",
      badge: "DSB • PDF (Norsk)",
      title: "Amadekariya Rewşên Lezgîn li Malê (Rêbera DSB)",
      summary: "Rêveberiya Parastina Sivîl a Norwêcê (DSB) pêşniyar dike ku her malbat ji bo qutbûna elektrîk, av an ragihandinê herî kêm hefteyekê amade be.",
      items: [
        "💧 Ava vexwarinê (nêzî 20 lître ji bo her kesî) û xwarinên hişk ên bê kelandin",
        "🔥 Germahiya cîgir, cilên zivistanê yên germ, betanî, çira û mûm/kibrît",
        "📻 Radyoya DAB a bi pîl, powerbanka dagirtî û hejmarên girîng ên li ser kaxezê nivîsandî",
        "🩺 Çenteyê alîkariya destpêkê, dermanên pêwîst, kelûpelên paqijiyê û hinek pereyê neqd"
      ],
      cta: "⬇️ Rêbera DSB Rasterast Daxe (PDF – Norsk)",
      note: "Rêbera fermî ya DSB bi zimanê Norwêcî (Norsk) rasterast wek PDF tê daxistin."
    }
  };

  const HG_I18N = {
      nb: {
        intro: "Praktisk oversikt for familier og nykommere i Harstad – offentlige tjenester, gratis fritidsutstyr for barn, familievennlige parker & strender, halal-mat og vintertrygghet.",
        tServ: "🏛️ Offentlige tjenester", tKids: "🎿 Barn & gratis utlån (BUA)", tLeisure: "🏖️ Familie, parker & strender", tHalal: "🥩 Halal & matbutikker", tTrans: "🚌 Transport & vinter",
        openBtn: "Åpne nettside ↗", mapBtn: "📍 Google Maps ↗", quranBtn: "📖 Gå til Koranskolen",
        halalTip: "💡 Tips: Du kan foreslå nye halal-butikker eller restauranter i Harstad via Kontakt-skjemaet, så legger styret dem inn her.",
        lsIntro: "🌿 Familievennlig fritidsguide for muslimske familier i Harstad: trygge, alkoholfrie og rolige parker, lekeplasser, strender og innendørsaktiviteter. Husk gjerne reisebønneteppe – bønnetider og Qibla (146° SØ) finner du alltid på forsiden!",
        lsAll: "Alle steder", lsPark: "🌳 Parker & natur", lsBeach: "🏖️ Strender & fjord", lsKids: "🎠 Barn & inneaktivitet",
        emHead: "🚨 Viktige nødnumre i Norge", emFire: "Brann", emPol: "Politi", emAmb: "Ambulanse", emLeg: "Legevakt (24/7)",
        typeGro: "Matbutikk", typeRes: "Restaurant", typeOth: "Annet",
        services: [
          { badge: "Kommune", title: "Barnehage, skole & SFO (Harstad kommune)", desc: "Søk barnehageplass, SFO-plass, skoleruta og søskenmoderasjon digitalt via Harstad kommune.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "Helse", title: "Helsenorge – Fastlege & resepter", desc: "Bytt eller finn fastlege, bestill legetime, se prøvesvar og vaksiner med BankID. Ved akutt behov utenom åpningstid: ring Legevakt 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "Familie & arbeid", title: "NAV Harstad", desc: "Barnetrygd, kontantstøtte, foreldrepenger, jobbsøking og økonomisk veiledning.", url: "https://www.nav.no/" },
          { badge: "Skatt & ID", title: "Skatteetaten", desc: "Skattekort, skattemelding, flyttemelding (Folkeregisteret) og fødselsnummer.", url: "https://www.skatteetaten.no/" },
          { badge: "Språk", title: "Harstad Voksenopplæring (Norskkurs)", desc: "Norskopplæring, samfunnskunnskap, forberedelse til Norskprøven og introduksjonsprogram.", url: "https://www.harstad.kommune.no/" },
          { badge: "Gratis", title: "Harstad Bibliotek", desc: "Gratis utlån av bøker på flere språk, stille lesesaler for elever, PC og hjelp med lekser.", url: "https://www.harstadbibliotek.no/" }
        ],
        kids: [
          { badge: "100% Gratis", gold: false, green: true, title: "BUA Harstad – Gratis lån av sportsutstyr", desc: "Lån ski, skøyter, akebrett, sykler, telt og friluftsutstyr helt gratis i én uke for barn, ungdom og voksne.", url: "https://www.bua.no/bua-harstad" },
          { badge: "Støtte", gold: true, green: false, title: "Fritidskortet / Aktivitetskortet i Harstad", desc: "Økonomisk støtte og gratis aktiviteter for barn og unge slik at alle kan delta i idrett, musikk, svømming (Grottebadet) og kultur.", url: "https://www.harstad.kommune.no/" },
          { badge: "Senteret", gold: true, green: false, title: "Koranskolen & ungdomsaktiviteter (NKS)", desc: "Helgeskole i Koran, arabisk og verdier samt trygge fellesskapsaktiviteter i Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "Buss & båt", title: "Svipper – Kollektivtransport i Harstad & Troms", desc: "Rutetabeller, reiseplanlegger og billettkjøp for buss og hurtigbåt i Harstad og Troms.", url: "https://svipper.no/" },
          { badge: "Vær", title: "Yr.no – Værvarsel & føreforhold (Harstad)", desc: "Følg temperatur, snøfall, vind og glatt føre før skolevei og bilturer.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "Vintertips", title: "Trygg vinter i Nord-Norge", desc: "• Bruk alltid refleks i mørketiden (nov–feb).\n• Kle barn etter trelagsprinsippet (ull innerst, fleece/ull i midten, vindtett ytterst).\n• Bruk brodder på skoene når det er isete i Harstad.", url: "" }
        ]
      },
      en: {
        intro: "Practical guide for families and newcomers in Harstad – public services, free kids' sports gear, Muslim-friendly family parks & beaches, halal food directory, and winter safety.",
        tServ: "🏛️ Public Services", tKids: "🎿 Kids & Free Gear (BUA)", tLeisure: "🏖️ Family Parks & Beaches", tHalal: "🥩 Halal & Groceries", tTrans: "🚌 Transport & Winter",
        openBtn: "Open Website ↗", mapBtn: "📍 Google Maps ↗", quranBtn: "📖 Open Quran School",
        halalTip: "💡 Tip: Know another halal shop or restaurant in Harstad? Send it via the Contact form so the board can add it here.",
        lsIntro: "🌿 Muslim-family leisure guide in Harstad: peaceful, alcohol-free parks, playgrounds, beaches, and indoor activities. Tip: Pack a travel prayer mat — live Harstad prayer times and Qibla (146° SE) are right on our homepage!",
        lsAll: "All Places", lsPark: "🌳 Parks & Nature", lsBeach: "🏖️ Beaches & Fjords", lsKids: "🎠 Kids & Indoor Play",
        emHead: "🚨 Emergency Numbers in Norway", emFire: "Fire", emPol: "Police", emAmb: "Ambulance", emLeg: "Out-of-hours Doctor",
        typeGro: "Grocery", typeRes: "Restaurant", typeOth: "Other",
        services: [
          { badge: "Municipality", title: "Kindergarten, School & SFO (Harstad kommune)", desc: "Apply for kindergarten (Barnehage), after-school care (SFO), school routes, and reduced fees.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "Health", title: "Helsenorge – GP (Fastlege) & Medical Care", desc: "Choose or change your GP, book appointments, and view prescriptions with BankID. Urgent medical care: call 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "Family & Work", title: "NAV Harstad", desc: "Child benefit (Barnetrygd), parental leave, job-seeking support, and family financial guidance.", url: "https://www.nav.no/" },
          { badge: "Tax & ID", title: "Skatteetaten (Norwegian Tax Administration)", desc: "Tax deduction card, tax return, change of address (National Registry), and ID numbers.", url: "https://www.skatteetaten.no/" },
          { badge: "Language", title: "Harstad Adult Education (Voksenopplæring)", desc: "Norwegian language courses, social studies, Norskprøven exam prep, and introduction program.", url: "https://www.harstad.kommune.no/" },
          { badge: "Free", title: "Harstad Public Library", desc: "Free multilingual books, quiet study spaces for students, computers, and homework help.", url: "https://www.harstadbibliotek.no/" }
        ],
        kids: [
          { badge: "100% Free", gold: false, green: true, title: "BUA Harstad – Free Sports & Outdoor Gear", desc: "Borrow skis, skates, sleds, bicycles, tents, and outdoor equipment completely free for up to a week.", url: "https://www.bua.no/bua-harstad" },
          { badge: "Support", gold: true, green: false, title: "Fritidskortet / Aktivitetskortet Harstad", desc: "Municipal support cards helping children and youth join sports clubs, swimming (Grottebadet), and cultural activities.", url: "https://www.harstad.kommune.no/" },
          { badge: "Center", gold: true, green: false, title: "Quran School & Youth Activities (NKS)", desc: "Weekend Quran, Arabic, and values classes plus safe family activities at Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "Bus & Ferry", title: "Svipper – Public Transport in Harstad & Troms", desc: "Bus & express boat schedules, route planner, and mobile tickets across Harstad and Troms.", url: "https://svipper.no/" },
          { badge: "Weather", title: "Yr.no – Harstad Weather & Road Conditions", desc: "Check temperature, snowfall, wind, and icy conditions before school or travel.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "Winter Tips", title: "Staying Safe in Northern Norway Winter", desc: "• Always wear a light reflector (Refleks) during dark months (Nov–Feb).\n• Dress kids in 3 layers (wool base layer, fleece/wool middle, wind/waterproof outer).\n• Use shoe ice-grips (Brodder) on icy Harstad sidewalks.", url: "" }
        ]
      },
      ar: {
        intro: "مرجع عملي شامل لأسر الجالية والقادمين الجدد في هارستاد — الخدمات الحكومية الأساسية، استعارة أدوات الأطفال مجاناً، دليل الترفيه والحدائق والشواطئ للأسرة المسلمة، دليل الحلال، والمواصلات والشتاء.",
        tServ: "🏛️ الخدمات الأساسية", tKids: "🎿 الأطفال و BUA المجانية", tLeisure: "🏖️ ترفيه الأسرة والحدائق والشواطئ", tHalal: "🥩 المحلات الحلال", tTrans: "🚌 المواصلات والشتاء",
        openBtn: "فتح الموقع الرسمي ↗", mapBtn: "📍 الموقع على الخريطة ↗", quranBtn: "📖 فتح مدرسة القرآن",
        halalTip: "💡 ملاحظة: يمكن لأي عضو اقتراح محل أو مطعم حلال جديد في هارستاد عبر نافذة التواصل ليضيفه المجلس فوراً من لوحة التحكم.",
        lsIntro: "🌿 دليل ترفيه واستجمام مختار بعناية للأسرة المسلمة في هارستاد: متنزهات هادئة، ملاعب أطفال، شواطئ عائلية، وأنشطة مغلقة آمنة وخالية من الأجواء غير المناسبة. نصيحة: اصطحب سجادة صلاة جيب، ومواقيت الصلاة واتجاه القبلة (146° جنوب شرق) متوفرة دائماً على الموقع!",
        lsAll: "جميع الأماكن", lsPark: "🌳 حدائق ومتنزهات", lsBeach: "🏖️ شواطئ ومضائق", lsKids: "🎠 ألعاب أطفال ومغلقة",
        emHead: "🚨 أرقام الطوارئ الأساسية في النرويج", emFire: "الإطفاء", emPol: "الشرطة", emAmb: "الإسعاف", emLeg: "الطوارئ الطبية 24/7",
        typeGro: "بقالة / سوبرماركت", typeRes: "مطعم / مقهى", typeOth: "أخرى",
        services: [
          { badge: "البلدية", title: "الروضة والمدرسة و SFO (بلدية هارستاد)", desc: "التسجيل الإلكتروني في الروضة (Barnehage) والنشاط ما بعد المدرسة (SFO) وتقديم طلب تخفيض الرسوم للأسر.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "الصحة", title: "منصة Helsenorge — الطبيب العام والوصفات", desc: "اختيار أو تغيير الطبيب العام (Fastlege)، حجز المواعيد، والاطلاع على التحاليل عبر BankID. للحالات العاجلة خارج الدوام: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "الأسرة والعمل", title: "مكتب العمل والرفاه (NAV Harstad)", desc: "التقديم على إعانة الأطفال (Barnetrygd)، إجازة الأمومة والأبوة، ودعم البحث عن عمل والاندماج.", url: "https://www.nav.no/" },
          { badge: "الضرائب والسجل", title: "دائرة الضرائب (Skatteetaten)", desc: "إصدار البطاقة الضريبية (Skattekort)، الإقرار الضريبي، وتحديث عنوان السكن الرسمي في السجل المدني.", url: "https://www.skatteetaten.no/" },
          { badge: "اللغة", title: "تعليم الكبار في هارستاد (Voksenopplæring)", desc: "دورات اللغة النرويجية، المواد الاجتماعية، التحضير لامتحان Norskprøven، وبرنامج التعريف للقادمين الجدد.", url: "https://www.harstad.kommune.no/" },
          { badge: "مجاني", title: "مكتبة هارستاد العامة (Harstad Bibliotek)", desc: "استعارة كتب مجانية بعدة لغات، قاعات دراسة هادئة للطلاب، أجهزة حاسوب، وأنشطة عائلية مجانية.", url: "https://www.harstadbibliotek.no/" }
        ],
        kids: [
          { badge: "مجاني 100%", gold: false, green: true, title: "BUA Harstad — استعارة مجانية لأدوات الرياضة والشتاء", desc: "يمكن لكل أسرة في هارستاد استعارة زلاجات الثلج، الزلاجات الجليدية، الدراجات، الخيام، وأدوات الرحلات مجاناً لمدة أسبوع كامل.", url: "https://www.bua.no/bua-harstad" },
          { badge: "دعم للأطفال", gold: true, green: false, title: "بطاقة الأنشطة (Aktivitetskortet / Fritidskortet)", desc: "دعم مالي وبطاقات مخفّضة أو مجانية من بلدية هارستاد لتسهيل مشاركة الأطفال في الأندية الرياضية والمسبح (Grottebadet).", url: "https://www.harstad.kommune.no/" },
          { badge: "المركز", gold: true, green: false, title: "مدرسة القرآن الكريم وأنشطة الشباب (المركز)", desc: "دروس نهاية الأسبوع في القرآن واللغة العربية والقيم مع أنشطة ترفيهية وتربوية آمنة في Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "الحافلات", title: "Svipper — مواصلات هارستاد ومقاطعة ترومس", desc: "مواعيد الحافلات والعبارات السريعة وتخطيط الرحلات وشراء التذاكر مباشرة عبر التطبيق والموقع.", url: "https://svipper.no/" },
          { badge: "الطقس", title: "Yr.no — طقس وحالة الطرق في هارستاد", desc: "متابعة درجات الحرارة والثلوج والرياح يومياً قبل التوجه للمدارس أو السفر بالسيارة.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "إرشادات الشتاء", title: "نصائح السلامة في شتاء شمال النرويج", desc: "• احرص دائماً على وضع العاكس الضوئي (Refleks) على معطفك وحقائب الأطفال خلال أشهر الظلام.\n• ألبس الأطفال قاعدة الطبقات الثلاث: صوف (Ull) ملاصق للجسم، ثم طبقة دافئة، ثم طبقة خارجية مقاومة للرياح والمطر.\n• استخدم مانعات الانزلاق للأحذية (Brodder) في الأيام الجليدية.", url: "" }
        ]
      },
      ur: {
        intro: "ہارسٹاڈ کے خاندانوں اور نئے آنے والوں کے لیے عملی رہنمائی – سرکاری خدمات، مفت BUA سامان، مسلم خاندانوں کے لیے پارکس و ساحل، حلال دکانیں اور موسمِ سرما کی حفاظت۔",
        tServ: "🏛️ سرکاری خدمات", tKids: "🎿 بچے اور مفت BUA", tLeisure: "🏖️ خاندانی تفریح، پارکس اور ساحل", tHalal: "🥩 حلال دکانیں", tTrans: "🚌 ٹرانسپورٹ اور سردی",
        openBtn: "ویب سائٹ کھولیں ↗", mapBtn: "📍 گوگل میپس ↗", quranBtn: "📖 قرآن اسکول کھولیں",
        halalTip: "💡 مشورہ: اگر آپ ہارسٹاڈ میں کسی اور حلال دکان کو جانتے ہیں تو رابطہ فارم کے ذریعے اطلاع دیں۔",
        lsIntro: "🌿 ہارسٹاڈ میں مسلم خاندانوں کے لیے پرسکون اور محفوظ تفریحی مقامات: پارکس، بچوں کے پلے گراؤنڈز، ساحل اور انڈور سرگرمیاں۔",
        lsAll: "تمام مقامات", lsPark: "🌳 پارکس اور فطرت", lsBeach: "🏖️ ساحل", lsKids: "🎠 بچوں کے کھیل",
        emHead: "🚨 ناروے کے ہنگامی نمبر", emFire: "فائر بریگیڈ", emPol: "پولیس", emAmb: "ایمبولینس", emLeg: "طبی ایمرجنسی",
        typeGro: "گروسری", typeRes: "ریستوران", typeOth: "دیگر",
        services: [
          { badge: "بلدیہ", title: "Barnehage، اسکول اور SFO (ہارسٹاڈ)", desc: "کنڈرگارٹن، اسکول اور SFO میں آن لائن رجسٹریشن اور فیس میں رعایت۔", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "صحت", title: "Helsenorge – فیملی ڈاکٹر اور طبی سہولت", desc: "BankID کے ذریعے ڈاکٹر کا انتخاب اور اپائنٹمنٹ۔ فوری طبی مدد: 116 117۔", url: "https://www.helsenorge.no/" },
          { badge: "خاندان", title: "NAV Harstad", desc: "چائلڈ بینیفٹ (Barnetrygd)، ملازمت اور خاندانی امداد۔", url: "https://www.nav.no/" },
          { badge: "ٹیکس", title: "Skatteetaten", desc: "ٹیکس کارڈ، پتہ کی تبدیلی اور شناختی ریکارڈ۔", url: "https://www.skatteetaten.no/" }
        ],
        kids: [
          { badge: "مفت", gold: false, green: true, title: "BUA Harstad – مفت کھیلوں اور سردیوں کا سامان", desc: "سکی، سائیکل اور آؤٹ ڈور سامان ایک ہفتے کے لیے بالکل مفت مستعار لیں۔", url: "https://www.bua.no/bua-harstad" },
          { badge: "تعاون", gold: true, green: false, title: "Aktivitetskortet / Fritidskortet", desc: "بچوں کی کھیلوں اور ثقافتی سرگرمیوں کے لیے بلدیاتی تعاون۔", url: "https://www.harstad.kommune.no/" },
          { badge: "مرکز", gold: true, green: false, title: "قرآن اسکول اور نوجوانوں کی سرگرمیاں", desc: "ہفتہ وار قرآن، عربی اور تربیتی کلاسز Strandgata 19 میں۔", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "بس", title: "Svipper – ہارسٹاڈ بس اور فیری", desc: "بسوں کے اوقات اور ٹکٹ کے لیے سرکاری ایپ اور ویب سائٹ۔", url: "https://svipper.no/" },
          { badge: "موسم", title: "Yr.no – ہارسٹاڈ موسم", desc: "روزانہ درجہ حرارت اور برفباری کی تازہ صورتحال۔", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "سردی", title: "شمالی ناروے میں سردی کی احتیاطی تدابیر", desc: "• اندھیرے میں ہمیشہ Refleks پہنیں۔\n• بچوں کو اونی لباس (Ull) اور برف پر پھسلن سے بچاؤ (Brodder) استعمال کرائیں۔", url: "" }
        ]
      },
      fa: {
        intro: "راهنمای عملی برای خانواده‌ها و تازه‌واردان در هارستاد – خدمات دولتی، وسایل رایگان BUA، پارک‌ها و سواحل خانوادگی، فروشگاه‌های حلال و ایمنی زمستان.",
        tServ: "🏛️ خدمات دولتی", tKids: "🎿 کودکان و امانت رایگان (BUA)", tLeisure: "🏖️ تفریح خانواده، پارک و ساحل", tHalal: "🥩 حلال و فروشگاه‌ها", tTrans: "🚌 ترانسپورت و زمستان",
        openBtn: "باز کردن وب‌سایت ↗", mapBtn: "📍 گوگل مپس ↗", quranBtn: "📖 رفتن به مکتب قرآن",
        halalTip: "💡 نکته: اگر فروشگاه یا رستورانت حلال دیگری در هارستاد می‌شناسید از طریق فرم تماس اطلاع دهید.",
        lsIntro: "🌿 راهنمای تفریح خانوادگی در هارستاد برای خانواده‌های مسلمان: پارک‌ها، میدان‌های بازی، سواحل آرام و مکان‌های سرپوشیده.",
        lsAll: "همه مکان‌ها", lsPark: "🌳 پارک و طبیعت", lsBeach: "🏖️ ساحل و دریا", lsKids: "🎠 بازی کودکان و سرپوشیده",
        emHead: "🚨 شماره‌های اضطراری در ناروی", emFire: "اطفائیه", emPol: "پولیس", emAmb: "آمبولانس", emLeg: "داکتر عاجل (24/7)",
        typeGro: "فروشگاه", typeRes: "رستورانت", typeOth: "سایر",
        services: [
          { badge: "شاروالی", title: "کودکستان، مکتب و SFO (شاروالی هارستاد)", desc: "درخواست آنلاین کودکستان، مکتب، SFO و تخفیف خواهر و برادر.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "صحت", title: "Helsenorge – داکتر فامیلی و نسخه‌ها", desc: "انتخاب داکتر فامیلی و گرفتن نوبت با BankID. موارد عاجل: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "خانواده", title: "NAV Harstad", desc: "کمک‌هزینه کودک (Barnetrygd)، جستجوی کار و مشاوره مالی.", url: "https://www.nav.no/" },
          { badge: "مالیات", title: "Skatteetaten", desc: "کارت مالیاتی، اظهارنامه و تغییر آدرس رسمی.", url: "https://www.skatteetaten.no/" }
        ],
        kids: [
          { badge: "۱۰۰٪ رایگان", gold: false, green: true, title: "BUA Harstad – امانت رایگان وسایل ورزشی", desc: "اسکی، بایسکل، اسکیت و وسایل تفریحی را برای یک هفته رایگان امانت بگیرید.", url: "https://www.bua.no/bua-harstad" },
          { badge: "حمایت", gold: true, green: false, title: "Aktivitetskortet / Fritidskortet", desc: "حمایت مالی شاروالی برای شرکت کودکان در ورزش، شنا (Grottebadet) و فرهنگ.", url: "https://www.harstad.kommune.no/" },
          { badge: "مرکز", gold: true, green: false, title: "مکتب قرآن و فعالیت‌های جوانان (NKS)", desc: "صنف‌های آخر هفته قرآن و ارزش‌های اسلامی در Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "بس و کشتی", title: "Svipper – ترانسپورت عامه هارستاد و ترومس", desc: "جدول اوقات و خرید تکت بس و کشتی تندرو.", url: "https://svipper.no/" },
          { badge: "آب‌وهوا", title: "Yr.no – پیش‌بینی آب‌وهوای هارستاد", desc: "بررسی دما، برف، باد و یخبندان پیش از سفر.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "زمستان", title: "نکات ایمنی زمستان در شمال ناروی", desc: "• در فصل تاریکی همیشه شب‌رنگ (Refleks) ببندید.\n• لباس سه‌لایه پشمی (Ull) برای کودکان و یخ‌شکن کفش (Brodder) در روزهای یخبندان استفاده کنید.", url: "" }
        ]
      },
      ps: {
        intro: "په هارسټاد کې د کورنیو او نویو راغلو کسانو لپاره عملي لارښود – دولتي خدمات، د ماشومانو لپاره وړیا BUA وسایل، کورني پارکونه او ساحلونه، حلال پلورنځي او د ژمي خوندیتوب.",
        tServ: "🏛️ دولتي خدمات", tKids: "🎿 ماشومان او وړیا BUA", tLeisure: "🏖️ کورنۍ تفریح، پارکونه او ساحل", tHalal: "🥩 حلال پلورنځي", tTrans: "🚌 ترانسپورت او ژمی",
        openBtn: "ویب‌سایټ پرانیزئ ↗", mapBtn: "📍 ګوګل نقشه ↗", quranBtn: "📖 د قرآن مدرسې ته ورشئ",
        halalTip: "💡 یادونه: که په هارسټاد کې بل حلال پلورنځی یا رستورانت پېژنئ د اړیکې فورم له لارې موږ ته خبر راکړئ.",
        lsIntro: "🌿 په هارسټاد کې د مسلمانو کورنیو لپاره ارام او خوندي تفریحي ځایونه: پارکونه، د ماشومانو لوبغالي، ساحلونه او د ننه لوبې.",
        lsAll: "ټول ځایونه", lsPark: "🌳 پارکونه او طبیعت", lsBeach: "🏖️ ساحل او سمندر", lsKids: "🎠 د ماشومانو لوبې",
        emHead: "🚨 په ناروې کې بېړنۍ شمېرې", emFire: "اور وژنه", emPol: "پولیس", emAmb: "امبولانس", emLeg: "بېړنی ډاکټر (24/7)",
        typeGro: "پلورنځی", typeRes: "رستورانت", typeOth: "نور",
        services: [
          { badge: "ښاروالي", title: "وړکتون، ښوونځی او SFO (د هارسټاد ښاروالي)", desc: "د وړکتون، ښوونځي او SFO لپاره آنلاین نوم‌لیکنه.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "روغتیا", title: "Helsenorge – کورنی ډاکټر او نسخې", desc: "د BankID له لارې د ډاکټر ټاکل او وخت اخیستل. بېړنۍ مرسته: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "کورنۍ", title: "NAV Harstad", desc: "د ماشومانو مرسته (Barnetrygd)، کار موندنه او مالي لارښوونه.", url: "https://www.nav.no/" },
          { badge: "مالیه", title: "Skatteetaten", desc: "مالیاتي کارت، د پتې بدلون او رسمي ثبت.", url: "https://www.skatteetaten.no/" }
        ],
        kids: [
          { badge: "۱۰۰٪ وړیا", gold: false, green: true, title: "BUA Harstad – وړیا ورزشي وسایل", desc: "سکي، بایسکل او د ژمي وسایل د یوې اونۍ لپاره په بشپړه توګه وړیا په امانت واخلئ.", url: "https://www.bua.no/bua-harstad" },
          { badge: "ملاتړ", gold: true, green: false, title: "Aktivitetskortet / Fritidskortet", desc: "په ورزش او لامبو (Grottebadet) کې د ماشومانو د ګډون مالي ملاتړ.", url: "https://www.harstad.kommune.no/" },
          { badge: "مرکز", gold: true, green: false, title: "د قرآن مدرسه او د ځوانانو فعالیتونه (NKS)", desc: "په Strandgata 19 کې د اونۍ پای قرآن او اسلامي زده‌کړې.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "بس او کښتۍ", title: "Svipper – د هارسټاد او ترومس بسونه", desc: "د بسونو مهالوېش او ټکټ اخیستل.", url: "https://svipper.no/" },
          { badge: "هوا", title: "Yr.no – د هارسټاد هوا پېژندنه", desc: "د تودوخې، واورې او یخ حالت ورځنۍ کتنه.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "ژمی", title: "په شمالي ناروې کې د ژمي خوندیتوب", desc: "• په تیاره موسم کې تل Refleks وکاروئ.\n• ماشومانو ته وړینې جامې (Ull) او پر یخ د بوټانو یخ‌ماتوونکي (Brodder) واغوندئ.", url: "" }
        ]
      },
      so: {
        intro: "Hage wax ku ool ah oo loogu talagalay qoysaska Harstad – adeegyada dowladda, BUA, beeraha & xeebaha qoysaska Muslimiinta, xalaasha iyo gaadiidka.",
        tServ: "🏛️ Adeegyada Guud", tKids: "🎿 Carruurta & BUA", tLeisure: "🏖️ Madadaalada Qoyska, Beeraha & Xeebaha", tHalal: "🥩 Goobaha Xalaasha", tTrans: "🚌 Gaadiidka & Jiilaalka",
        openBtn: "Fur bogga ↗", mapBtn: "📍 Google Maps ↗", quranBtn: "📖 Fur Dugsiga Quraanka",
        halalTip: "💡 Talo: Noo soo sheeg dukaamada cusub ee xalaasha adigoo adeegsanaya foomka xiriirka.",
        lsIntro: "🌿 Goobo ammaan ah oo deggen oo ku habboon qoysaska Muslimiinta ee Harstad: beero, meelo carruurtu ku ciyaarto, xeebaha iyo hawlaha gudaha.",
        lsAll: "Dhammaan", lsPark: "🌳 Beero & Dabeecad", lsBeach: "🏖️ Xeebaha", lsKids: "🎠 Carruurta & Gudaha",
        emHead: "🚨 Lambarrada Degdegga ah (Norway)", emFire: "Dab-damis", emPol: "Boolis", emAmb: "Ambalaas", emLeg: "Dhakhtarka Degdegga",
        typeGro: "Dukaan", typeRes: "Maqaayad", typeOth: "Kale",
        services: [
          { badge: "Degmada", title: "Barnehage, Dugsi & SFO (Harstad kommune)", desc: "Codso xanaanada carruurta (Barnehage) iyo SFO.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "Caafimaad", title: "Helsenorge – Fastlege & Legevakt", desc: "Dooro dhakhtarka qoyska adigoo adeegsanaya BankID. Xaalad degdeg ah: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "Qoys", title: "NAV Harstad", desc: "Lacagta carruurta (Barnetrygd) iyo taageerada shaqada.", url: "https://www.nav.no/" },
          { badge: "Canshuur", title: "Skatteetaten", desc: "Kaarka canshuurta iyo beddelka cinwaanka.", url: "https://www.skatteetaten.no/" }
        ],
        kids: [
          { badge: "Bilaash", gold: false, green: true, title: "BUA Harstad – Amaah Bilaash ah", desc: "Si bilaash ah uga amaaho qalabka barafka, baaskiilada iyo ciyaaraha.", url: "https://www.bua.no/bua-harstad" },
          { badge: "Taageero", gold: true, green: false, title: "Aktivitetskortet Harstad", desc: "Taageero dhaqaale oo loogu talagalay hawlaha carruurta.", url: "https://www.harstad.kommune.no/" },
          { badge: "Xarunta", gold: true, green: false, title: "Dugsiga Quraanka (NKS)", desc: "Waxbarashada Quraanka iyo hawlaha dhallinyarada ee Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "Bas", title: "Svipper – Gaadiidka Harstad & Troms", desc: "Jadwalka basaska iyo tigidhada.", url: "https://svipper.no/" },
          { badge: "Cimilo", title: "Yr.no – Cimilada Harstad", desc: "La soco heerkulka iyo barafka maalinlaha ah.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "Jiilaal", title: "Badbaadada Jiilaalka Waqooyiga Norway", desc: "• Had iyo jeer xiro iftiimiyaha (Refleks) xilliga mugdiga.\n• Isticmaal dharka dhogorta (Ull) iyo biraha barafka (Brodder).", url: "" }
        ]
      },
      tr: {
        intro: "Harstad'daki aileler ve yeni gelenler için pratik rehber – kamu hizmetleri, ücretsiz BUA ekipmanı, Müslüman ailelere uygun park & plajlar, helal marketler ve kış güvenliği.",
        tServ: "🏛️ Kamu Hizmetleri", tKids: "🎿 Çocuklar & Ücretsiz BUA", tLeisure: "🏖️ Aile Parkları, Oyun Alanları & Plajlar", tHalal: "🥩 Helal & Marketler", tTrans: "🚌 Ulaşım & Kış",
        openBtn: "Web Sitesini Aç ↗", mapBtn: "📍 Google Maps ↗", quranBtn: "📖 Kur'an Okulunu Aç",
        halalTip: "💡 İpucu: Harstad'da bildiğiniz başka bir helal market veya restoranı İletişim formundan bildirebilirsiniz.",
        lsIntro: "🌿 Harstad'daki Müslüman aileler için huzurlu, alkolsüz ve aile dostu parklar, çocuk oyun alanları, sakin plajlar ve kapalı mekânlar rehberi.",
        lsAll: "Tüm Yerler", lsPark: "🌳 Park & Doğa", lsBeach: "🏖️ Plaj & Fiyort", lsKids: "🎠 Çocuk & Kapalı Alan",
        emHead: "🚨 Norveç Acil Numaraları", emFire: "İtfaiye", emPol: "Polis", emAmb: "Ambulans", emLeg: "Nöbetçi Doktor",
        typeGro: "Market", typeRes: "Restoran", typeOth: "Diğer",
        services: [
          { badge: "Belediye", title: "Anaokulu, Okul & SFO (Harstad kommune)", desc: "Barnehage ve SFO başvuruları ile aile ücret indirimleri.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "Sağlık", title: "Helsenorge – Aile Hekimi (Fastlege)", desc: "BankID ile doktor seçimi ve randevu. Mesai dışı acil tıbbi destek: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "Aile & İş", title: "NAV Harstad", desc: "Çocuk yardımı (Barnetrygd), ebeveyn izni ve iş danışmanlığı.", url: "https://www.nav.no/" },
          { badge: "Vergi", title: "Skatteetaten", desc: "Vergi kartı (Skattekort) ve adres değişikliği bildirimi.", url: "https://www.skatteetaten.no/" },
          { badge: "Dil", title: "Harstad Yetişkin Eğitimi (Voksenopplæring)", desc: "Norveççe dil kursları ve Norskprøven hazırlığı.", url: "https://www.harstad.kommune.no/" },
          { badge: "Ücretsiz", title: "Harstad Halk Kütüphanesi", desc: "Ücretsiz kitap ödünç alma, çalışma odaları ve ödev desteği.", url: "https://www.harstadbibliotek.no/" }
        ],
        kids: [
          { badge: "%100 Ücretsiz", gold: false, green: true, title: "BUA Harstad – Ücretsiz Spor Ekipmanı", desc: "Kayak, paten, bisiklet ve kamp malzemelerini bir haftaya kadar ücretsiz ödünç alın.", url: "https://www.bua.no/bua-harstad" },
          { badge: "Destek", gold: true, green: false, title: "Fritidskortet / Aktivitetskortet Harstad", desc: "Çocukların spor kulüpleri ve Grottebadet etkinliklerine katılımı için belediye desteği.", url: "https://www.harstad.kommune.no/" },
          { badge: "Merkez", gold: true, green: false, title: "Kur'an Okulu & Gençlik Faaliyetleri", desc: "Strandgata 19'da hafta sonu Kur'an, değerler eğitimi ve güvenli etkinlikler.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "Otobüs", title: "Svipper – Harstad & Troms Toplu Taşıma", desc: "Otobüs ve feribot saatleri, güzergâh planlama ve biletler.", url: "https://svipper.no/" },
          { badge: "Hava", title: "Yr.no – Harstad Hava Durumu", desc: "Sıcaklık, kar yağışı ve buzlanma durumunu günlük takip edin.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "Kış İpuçları", title: "Kuzey Norveç Kış Güvenliği", desc: "• Karanlık aylarda mutlaka reflektör (Refleks) takın.\n• Çocuklara iç katman olarak yün (Ull) giydirin.\n• Buzlu günlerde ayakkabı kaymazı (Brodder) kullanın.", url: "" }
        ]
      },
      ku: {
        intro: "Rêbera pratîk ji bo malbat û nûhatiyên li Harstad – xizmetên giştî, BUA, park û peravên guncav ji bo malbatên misilman, firoşgehên helal û zivistan.",
        tServ: "🏛️ Xizmetên Giştî", tKids: "🎿 Zarok & BUA Belaş", tLeisure: "🏖️ Şahiyên Malbatê, Park û Perav", tHalal: "🥩 Helal & Market", tTrans: "🚌 Veguhastin & Zivistan",
        openBtn: "Malperê Veke ↗", mapBtn: "📍 Google Maps ↗", quranBtn: "📖 Dibistana Quranê",
        halalTip: "💡 Têbînî: Hûn dikarin firoşgeheke nû ya helal bi rêya forma têkiliyê pêşniyar bikin.",
        lsIntro: "🌿 Rêbera park, qadên lîstika zarokan û peravên aram û guncav ji bo malbatên misilman li Harstadê.",
        lsAll: "Hemû Cih", lsPark: "🌳 Park & Xweza", lsBeach: "🏖️ Perav", lsKids: "🎠 Zarok & Hundir",
        emHead: "🚨 Hejmarên Bilez li Norwêcê", emFire: "Agir", emPol: "Polîs", emAmb: "Ambûlans", emLeg: "Bijîşkê Bilez",
        typeGro: "Market", typeRes: "Xwaringeh", typeOth: "Din",
        services: [
          { badge: "Şaredarî", title: "Barnehage, Dibistan & SFO (Harstad)", desc: "Tomarkirina zarokan ji bo baxçeyê zarokan û SFO.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "Tenduristî", title: "Helsenorge – Bijîşkê Malbatê", desc: "Hilbijartina bijîşk û randevû bi BankID. Bijîşkê bilez: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "Malbat", title: "NAV Harstad", desc: "Alîkariya zarokan (Barnetrygd) û kar.", url: "https://www.nav.no/" },
          { badge: "Bac", title: "Skatteetaten", desc: "Karta bacê û guherandina navnîşanê.", url: "https://www.skatteetaten.no/" }
        ],
        kids: [
          { badge: "Belaş", gold: false, green: true, title: "BUA Harstad – Amûrên Werzişê yên Belaş", desc: "Skî, bîsîklet û kelûpelên derve heta hefteyekê belaş bistînin.", url: "https://www.bua.no/bua-harstad" },
          { badge: "Piştgirî", gold: true, green: false, title: "Aktivitetskortet Harstad", desc: "Piştgiriya şaredariyê ji bo çalakiyên zarokan.", url: "https://www.harstad.kommune.no/" },
          { badge: "Navend", gold: true, green: false, title: "Dibistana Quranê (NKS)", desc: "Dersên dawiya hefteyê li Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "Otobûs", title: "Svipper – Veguhastina Harstad & Troms", desc: "Demjimêrên otobûsan û bilêtan.", url: "https://svipper.no/" },
          { badge: "Hewa", title: "Yr.no – Hewaya Harstad", desc: "Germahî û berfê rojane bişopînin.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "Zivistan", title: "Ewlehiya Zivistana Bakurê Norwêcê", desc: "• Di tarîtiyê de her tim Refleks bi kar bînin.\n• Cilên hirî (Ull) û Brodder ji bo cemedê bi kar bînin.", url: "" }
        ]
      }
    };

  const HG_PLUS_I18N = {"nb": {"tNewcomer": "🧳 Ny i Harstad (30 dager)", "tRights": "⚖️ Rettigheter (Skole & Jobb)", "tArctic": "❄️ Arktisk vinter & sol", "emQuickHead": "📞 Hurtignumre i Harstad (trykk for å ringe)", "emKommune": "Harstad kommune", "emJanazah": "Janazah-komité (NKS)", "ncTitle": "🧳 Sjekkliste for nyinnflyttede i Harstad (første 30 dager)", "ncSub": "Huk av det du har fullført – fremdriften lagres lokalt på enheten din.", "ncSteps": [{"id": "skatt", "t": "1. Folkeregister, adresse & D-/fødselsnummer (Skatteetaten)", "d": "Meld flytting og bestill time for ID-kontroll hos Skatteetaten i Harstad for å få skattekort og registrert adresse.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. Velg fastlege & logg inn på Helsenorge", "d": "Velg fastlege for hele familien og sjekk resepter, vaksiner og timer via Helsenorge.no.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. Norsk bankkonto & BankID", "d": "Åpne konto i lokal bank (f.eks. SpareBank 1 Nord-Norge / DNB) og bestill BankID for offentlige tjenester.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. Barnehage, SFO & skole (Harstad kommune)", "d": "Søk barnehageplass eller skoleinnmelding, og informer tidlig om behov for halal-mat og morsmålsopplæring.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV, barnetrygd & introduksjonsprogram", "d": "Søk om barnetrygd og få oversikt over rettigheter, norskkurs og arbeidsveiledning via NAV.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ Muslimers rettigheter i norsk skole, barnehage og arbeidsliv", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 2 helligdager med rett til fri (Eid al-Fitr & Eid al-Adha)", "d": "Etter norsk lov (§ 18) har arbeidstakere som ikke tilhører Den norske kirke rett til fri fra arbeid inntil 2 dager hvert kalenderår ved religiøse høytider. Gi beskjed til arbeidsgiver minst 14 dager i forveien."}, {"badge": "Opplæringsloven", "t": "🏫 Fri fra skole på Eid & tilrettelegging for halal-mat", "d": "Foreldre kan søke om permisjon for barna på Eid. Barnehager og SFO i Harstad legger som hovedregel til rette for halal- eller vegetar-/fiskealternativ når foreldre gir tydelig skriftlig beskjed."}, {"badge": "Dialog & respekt", "t": "🌙 Faste i Ramadan, bønn & kroppsøving", "d": "En vennlig og tidlig dialog med kontaktlærer eller leder gjør det enkelt å finne gode ordninger under Ramadan eller korte bønnepauser."}], "rtLettersHead": "📄 Klare maler på norsk – kopier og send direkte", "rtCopyBtn": "📋 Kopier malen (Norsk)", "rtL1Title": "Mal 1: Søknad til arbeidsgiver om fri på Eid (Trossamfunnsloven § 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "Mal 2: Melding til barnehage / skole om halal-mat og Eid-fri", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ Praktisk guide til vinter og midnattssol i Harstad (68,8° N)", "arcCards": [{"badge": "16. okt – 1. mai", "t": "🚗 Vinterdekk & kjøring i Troms", "d": "I Troms er piggdekk tillatt fra 16. oktober til og med 1. mai (minst 3 mm mønsterdybde). Bruk alltid refleks i mørketiden og hold god avstand på glatt føre."}, {"badge": "Helse i mørketiden", "t": "☀️ D-vitamin, tran & trivsel i polarnatten", "d": "Fra slutten av november til midten av januar står solen under horisonten i Harstad. Velg daglig D-vitamin uten svinegelatin (flytende tran eller vegetabilske D-dråper)."}, {"badge": "Bønn & faste 68,8° N", "t": "🕌 Bønnetider og Ramadan i midnattssol", "d": "Følg alltid senterets lokalt tilpassede bønnetabell (Tawkit Harstad) og les detaljert veiledning i «Muslim i Nord-Norge» i leksikonet."}], "arcEncBtn": "❄️ Åpne «Muslim i Nord-Norge» i leksikonet"}, "en": {"tNewcomer": "🧳 New in Harstad (30 Days)", "tRights": "⚖️ School & Work Rights", "tArctic": "❄️ Arctic Winter & Sun", "emQuickHead": "📞 Quick Call Numbers in Harstad (tap to call)", "emKommune": "Harstad Municipality", "emJanazah": "Janazah Committee (NKS)", "ncTitle": "🧳 Newcomer Checklist in Harstad (First 30 Days)", "ncSub": "Check off completed steps—your progress is saved locally on your device.", "ncSteps": [{"id": "skatt", "t": "1. Tax Office, Address & National ID (Skatteetaten)", "d": "Report your address and book an ID check at Skatteetaten Harstad for your tax card and registration.", "url": "https://www.skatteetaten.no/en/"}, {"id": "fastlege", "t": "2. Choose a Family Doctor (Fastlege) & Helsenorge", "d": "Select your family GP and manage prescriptions and appointments on Helsenorge.no.", "url": "https://www.helsenorge.no/en/"}, {"id": "bankid", "t": "3. Norwegian Bank Account & BankID", "d": "Open a local bank account (SpareBank 1 Nord-Norge / DNB) and activate BankID.", "url": "https://www.bankid.no/en/"}, {"id": "skole", "t": "4. Kindergarten (Barnehage), SFO & School", "d": "Apply via Harstad Kommune and notify staff early about halal meals and mother-tongue support.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV, Child Benefit & Integration Support", "d": "Apply for child benefit (Barnetrygd) and explore Norwegian classes via NAV.", "url": "https://www.nav.no/en/"}], "rtTitle": "⚖️ Muslim Rights in Norwegian Schools, Kindergartens & Workplaces", "rtCards": [{"badge": "Religious Communities Act § 18", "t": "🎉 Right to 2 Days Off for Eid (§ 18)", "d": "Under Norwegian law (§ 18), Muslim employees are entitled to up to 2 days off per calendar year for Eid holidays (notify employer at least 14 days in advance)."}, {"badge": "Education Act", "t": "🏫 School Leave for Eid & Halal Meals", "d": "Parents may request excused leave on Eid. Kindergartens and schools in Harstad accommodate halal, fish, or vegetarian options upon clear written notice."}, {"badge": "Respectful Dialogue", "t": "🌙 Fasting in Ramadan & Quiet Prayer Breaks", "d": "Early, friendly communication with your teacher or manager makes Ramadan and brief prayer breaks easy to arrange."}], "rtLettersHead": "📄 Ready-to-Use Formal Norwegian Letter Templates (Copy & Send)", "rtCopyBtn": "📋 Copy Norwegian Template", "rtL1Title": "Template 1: Eid Leave Request to Employer (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "Template 2: Notice to Kindergarten / School (Halal Food & Eid Leave)", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ Living Through Arctic Winter & Midnight Sun in Harstad (68.8° N)", "arcCards": [{"badge": "Oct 16 – May 1", "t": "🚗 Winter Tires & Ice Driving in Troms", "d": "Studded winter tires are permitted Oct 16 – May 1 (min 3 mm tread). Wear reflectors in the Polar Night and keep safe braking distance."}, {"badge": "Polar Night Health", "t": "☀️ Vitamin D & Well-Being in Winter", "d": "Take daily halal Vitamin D (liquid fish oil or gelatin-free vegan drops) during the dark winter months."}, {"badge": "Prayers at 68.8° N", "t": "🕌 Prayer & Fasting Under the Midnight Sun", "d": "Follow Tawkit Harstad and read the detailed guidance inside 'Muslim in Northern Norway' in our Encyclopedia."}], "arcEncBtn": "❄️ Open 'Muslim in Northern Norway' in Encyclopedia"}, "ar": {"tNewcomer": "🧳 القادم الجديد (أول 30 يوماً)", "tRights": "⚖️ الحقوق (المدرسة والعمل)", "tArctic": "❄️ الشتاء القطبي والشمس", "emQuickHead": "📞 أرقام الطوارئ والخدمات السريعة في هارستاد (اضغط للاتصال)", "emKommune": "بلدية هارستاد", "emJanazah": "منسّق الجنائز (المركز)", "ncTitle": "🧳 دليل القادم الجديد إلى هارستاد (قائمة أول 30 يوماً)", "ncSub": "أشّر على كل خطوة تُنجزها — يُحفظ تقدمك تلقائياً على جهازك.", "ncSteps": [{"id": "skatt", "t": "1. تسجيل العنوان والرقم الوطني / المؤقت (Skatteetaten)", "d": "احجز موعد التحقق من الهوية في مكتب الضرائب بهارستاد لتسجيل العنوان والحصول على بطاقة الضريبة.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. اختيار طبيب العائلة (Fastlege) وفتح Helsenorge", "d": "اختر طبيب العائلة لجميع أفراد الأسرة وتابع المواعيد والوصفات الطبية عبر موقع Helsenorge.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. فتح حساب بنكي نرويجي وتفعيل BankID", "d": "افتح حساباً في أحد البنوك المحلية (مثل SpareBank 1 Nord-Norge أو DNB) لتفعيل BankID الضروري للمعاملات.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. تسجيل الروضة والمدرسة (Barnehage / SFO)", "d": "قدّم عبر موقع بلدية هارستاد وأبلغ الروضة أو المدرسة مبكراً بشأن الطعام الحلال وتعليم اللغة الأم.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. مخصصات الأطفال (Barnetrygd) وبرامج NAV", "d": "قدّم على مخصصات الأطفال وتعرّف على برامج اللغة النرويجية والتوجيه المهني عبر NAV.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ حقوق المسلم في المدرسة والروضة والعمل بالنرويج", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 حق يومَي إجازة دينية في العيدين (الفطر والأضحى)", "d": "يكفل القانون النرويجي (المادة 18 من قانون الطوائف الدينية) للموظف المسلم حق الحصول على إجازة تصل إلى يومين سنوياً للأعياد الدينية بشرط إبلاغ جهة العمل قبل 14 يوماً على الأقل."}, {"badge": "قانون التعليم النرويجي", "t": "🏫 إجازة العيد للطلاب والطعام الحلال في الروضة والمدرسة", "d": "يحق لأولياء الأمور طلب إذن غياب لأبنائهم في يومي العيدين، كما تتعاون رياض الأطفال والمدارس في هارستاد في توفير بدائل السمك أو النباتي أو الحلال عند تقديم إشعار خطي واضح."}, {"badge": "حوار هادئ ومبكر", "t": "🌙 مراعاة الصيام في رمضان والصلاة في الاستراحة", "d": "التواصل اللطيف والمبكر مع المعلم أو المدير يسهّل إيجاد ترتيبات مريحة للصيام أو لاستراحة صلاة هادئة دون أي إشكال."}], "rtLettersHead": "📄 نماذج رسائل رسمية جاهزة باللغة النرويجية (انسخها وأرسلها مباشرة)", "rtCopyBtn": "📋 نسخ النموذج بالنرويجية", "rtL1Title": "نموذج 1: طلب إجازة العيد لجهة العمل (وفق المادة 18 من القانون النرويجي)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "نموذج 2: رسالة للروضة / المدرسة حول الطعام الحلال وإجازة العيد", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ دليل الحياة في الشتاء القطبي وشمس منتصف الليل بهارستاد (68.8° شمالاً)", "arcCards": [{"badge": "16 أكتوبر – 1 مايو", "t": "🚗 إطارات الشتاء والقيادة الآمنة في شمال النرويج (Troms)", "d": "يُسمح بالإطارات المسنّنة (Piggdekk) في ترومس من 16 أكتوبر حتى 1 مايو (عمق نقشة لا يقل عن 3 ملم). احرص على ارتداء العاكس الضوئي (Refleks) في فترة الليل القطبي."}, {"badge": "الصحة في الشتاء القطبي", "t": "☀️ فيتامين D وزيت السمك (Tran) في شهور الظلام", "d": "تغيب الشمس تحت الأفق في هارستاد من أواخر نوفمبر حتى منتصف يناير؛ يُنصح بتناول فيتامين D يومياً (قطرات نباتية أو زيت سمك سائل خالٍ من جيلاتين الخنزير)."}, {"badge": "الصلاة والصيام 68.8° شمالاً", "t": "🕌 التكيف مع مواقيت الصلاة والصيام في الصيف القطبي", "d": "اعتمد دائماً جدول المركز المعايَر لهارستاد (Tawkit Harstad)، وراجع الأحكام الفقهية المفصّلة في قسم «المسلم في شمال النرويج» داخل الموسوعة الإسلامية."}], "arcEncBtn": "❄️ فتح قسم «المسلم في شمال النرويج» في الموسوعة"}, "so": {"tNewcomer": "🧳 Cusub Harstad (30 Maalmood)", "tRights": "⚖️ Xuquuqda (Dugsi & Shaqo)", "tArctic": "❄️ Jiilaalka & Qorraxda", "emQuickHead": "📞 Lambarrada Degdegga ah ee Harstad", "emKommune": "Degmada Harstad", "emJanazah": "Guddiga Janaasada (NKS)", "ncTitle": "🧳 Liiska Qofka Ku Cusub Harstad (30 Maalmood)", "ncSub": "Calaamadee wixii aad dhammayso – qalabkaaga ayuu ku kaydsamaa.", "ncSteps": [{"id": "skatt", "t": "1. Skatteetaten & Cinwaanka", "d": "Ballan ka qabso Skatteetaten si aad u hesho aqoonsiga iyo kaarka canshuurta.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. Dhakhtarka Qoyska (Fastlege) & Helsenorge", "d": "Ka dooro dhakhtarka qoyska bogga Helsenorge.no.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. Akoon Bangi & BankID", "d": "Furo akoon bangi maxalli ah oo hel BankID.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. Xanaanada & Dugsiga", "d": "Ka codso degmada Harstad una sheeg cuntada xalaasha ah.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV & Barnetrygd", "d": "Ka codso lacagta carruurta iyo hagidda shaqada NAV.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ Xuquuqda Muslimiinta ee Dugsiga iyo Shaqada Norway", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 2 Maalmood oo Fasax Ciid ah", "d": "Sharciga Norway (§ 18) wuxuu shaqaalaha Muslimiinta siinayaa xaq 2 maalmood oo fasax ciid ah sanadkii (ogeysiin 14 maalmood ka hor)."}, {"badge": "Sharciga Waxbarashada", "t": "🏫 Fasaxa Ciidda & Cuntada Xalaasha", "d": "Waalidiintu waxay codsan karaan fasax ciid iyo cunto xalaal/kalluun ah xanaanada iyo dugsiga."}], "rtLettersHead": "📄 Foomam Warqado Norwiiji ah oo Diyaar ah", "rtCopyBtn": "📋 Koobiyee (Norwiiji)", "rtL1Title": "Foomka 1: Codsiga Fasaxa Ciidda (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "Foomka 2: Ogeysiiska Cuntada Xalaasha & Ciidda", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ Nolosha Jiilaalka & Qorraxda Habeenka ee Harstad", "arcCards": [{"badge": "16 Okt – 1 May", "t": "🚗 Taayirrada Jiilaalka ee Troms", "d": "Taayirrada barafka waxaa la ogol yahay 16 Okt ilaa 1 May. Xiro iftiimiye (Refleks) xilliga mugdiga."}, {"badge": "Caafimaadka", "t": "☀️ Fitamiin D xilliga jiilaalka", "d": "Qaado Fitamiin D xalaal ah (saliidda kalluunka ama dhibco dhir ah oo aan lahayn jelatiin doofaar)."}], "arcEncBtn": "❄️ Fur «Muslimka Waqooyiga Norway»"}, "tr": {"tNewcomer": "🧳 Harstad'a Yeni Gelenler", "tRights": "⚖️ Okul & İş Hakları", "tArctic": "❄️ Kutup Kışı & Güneş", "emQuickHead": "📞 Harstad Hızlı Arama Numaraları", "emKommune": "Harstad Belediyesi", "emJanazah": "Cenaze Komitesi (NKS)", "ncTitle": "🧳 Harstad'a Yeni Taşınanlar İçin İlk 30 Gün", "ncSub": "Tamamladıklarınızı işaretleyin — cihazınızda otomatik kaydedilir.", "ncSteps": [{"id": "skatt", "t": "1. Adres Kaydı & Kimlik Kontrolü (Skatteetaten)", "d": "Vergi kartı ve nüfus kaydı için Skatteetaten Harstad'dan randevu alın.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. Aile Hekimi (Fastlege) & Helsenorge", "d": "Helsenorge.no üzerinden aile hekiminizi seçin.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. Norveç Banka Hesabı & BankID", "d": "Yerel bankada hesap açıp BankID etkinleştirin.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. Kreş (Barnehage), SFO & Okul", "d": "Harstad Belediyesi üzerinden başvurun; helal yemek hassasiyetinizi yazılı bildirin.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV & Çocuk Yardımı (Barnetrygd)", "d": "Barnetrygd başvurusu ve dil/iş rehberliği için NAV'a başvurun.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ Norveç'te Okul ve İş Hayatında Müslüman Hakları", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 Bayramlarda Yılda 2 Gün İzin Hakkı", "d": "Norveç yasasına (§ 18) göre Müslüman çalışanlar 14 gün önceden bildirerek yılda 2 gün bayram izni hakkına sahiptir."}, {"badge": "Eğitim Kanunu", "t": "🏫 Okulda Bayram İzni & Helal Yemek", "d": "Veliler bayram izni talep edebilir; kreş ve okullara yazılı bildirimle helal/balık/vejetaryen menü sağlanır."}], "rtLettersHead": "📄 Hazır Norveççe Resmi Dilekçe Şablonları", "rtCopyBtn": "📋 Norveççe Kopyala", "rtL1Title": "Şablon 1: İşverene Bayram İzni Dilekçesi (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "Şablon 2: Kreş / Okul Helal Gıda & Bayram Bildirimi", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ Harstad'da Kutup Kışı ve Geceyarısı Güneşi", "arcCards": [{"badge": "16 Eki – 1 May", "t": "🚗 Troms Kış Lastiği & Güvenli Sürüş", "d": "Troms bölgesinde çivili lastikler 16 Ekim – 1 Mayıs arası serbesttir. Karanlık dönemde reflektör takın."}, {"badge": "Kış Sağlığı", "t": "☀️ D Vitamini (Helal Seçenekler)", "d": "Kutup gecesinde domuz jelatini içermeyen sıvı balık yağı (tran) veya bitkisel D vitamini damlaları tercih edin."}], "arcEncBtn": "❄️ «Kuzey Norveç'te Müslüman» Bölümünü Aç"}, "ku": {"tNewcomer": "🧳 Nû li Harstad (30 Roj)", "tRights": "⚖️ Maf (Dibistan & Kar)", "tArctic": "❄️ Zivistana Bakur & Roj", "emQuickHead": "📞 Hejmarên Lezgîn li Harstad", "emKommune": "Şaredariya Harstad", "emJanazah": "Komîteya Cenaze (NKS)", "ncTitle": "🧳 Lîsteya 30 Rojên Yekem li Harstad", "ncSub": "Gavên ku te qedandin nîşan bike.", "ncSteps": [{"id": "skatt", "t": "1. Tomarkirina Navnîşan & Skatteetaten", "d": "Ji bo karta bacê li Skatteetaten randevû bigire.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. Bijîşkê Malbatê (Fastlege)", "d": "Li Helsenorge.no bijîşkê malbatê hilbijêre.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. Hesabê Bankê & BankID", "d": "Hesabê bankê veke û BankID çalak bike.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. Baxçeyê Zarokan & Dibistan", "d": "Li Harstad Kommune serlêdan bike û xwarina helal ragihîne.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV & Barnetrygd", "d": "Ji bo Barnetrygd û kursên ziman serî li NAV bide.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ Mafên Misilmanan li Dibistan û Kar li Norwêcê", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 Mafê 2 Rojên Betlaneya Cejnê", "d": "Li gorî qanûna Norwêcê (§ 18) karkerên Misilman dikarin salê 2 rojan ji bo Cejnan betlane bistînin."}, {"badge": "Qanûna Perwerdeyê", "t": "🏫 Betlaneya Cejnê & Xwarina Helal", "d": "Dê û bav dikarin ji bo Cejnê destûrê û xwarina helal/masî daxwaz bikin."}], "rtLettersHead": "📄 Nimûneyên Nameyên Fermî bi Norwêcî", "rtCopyBtn": "📋 Kopî bike (Norwêcî)", "rtL1Title": "Nimûne 1: Daxwaza Betlaneya Cejnê (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "Nimûne 2: Agahdarkirina Xwarina Helal & Cejnê", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ Rêbera Zivistana Bakur li Harstad", "arcCards": [{"badge": "16 Cot – 1 Gul", "t": "🚗 Tekerên Zivistanê li Troms", "d": "Tekerên zivistanê ji 16 Cotmehê heta 1 Gulanê destûrdar in."}, {"badge": "Tenduristî", "t": "☀️ Vîtamîna D di Zivistanê de", "d": "Vîtamîna D ya helal (bê jelatîna beraz) bikar bîne."}], "arcEncBtn": "❄️ Beşa «Misilman li Bakurê Norwêcê» Veke"}, "ur": {"tNewcomer": "🧳 ہارسٹاڈ میں نئے افراد (30 دن)", "tRights": "⚖️ حقوق (اسکول و ملازمت)", "tArctic": "❄️ قطبی سردی اور سورج", "emQuickHead": "📞 ہارسٹاڈ کے فوری رابطہ نمبرز", "emKommune": "ہارسٹاڈ بلدیہ", "emJanazah": "جنازہ کمیٹی (مرکز)", "ncTitle": "🧳 ہارسٹاڈ میں نئے خاندانوں کے لیے پہلے 30 دن کی چیک لسٹ", "ncSub": "مکمل مراحل پر نشان لگائیں — ریکارڈ آپ کے آلے پر محفوظ رہتا ہے۔", "ncSteps": [{"id": "skatt", "t": "1. پتہ رجسٹریشن اور شناختی نمبر (Skatteetaten)", "d": "ٹیکس کارڈ اور پتے کی رجسٹریشن کے لیے Skatteetaten میں وقت لیں۔", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. فیملی ڈاکٹر (Fastlege) اور Helsenorge", "d": "خاندان کے لیے ڈاکٹر منتخب کریں۔", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. بینک اکاؤنٹ اور BankID", "d": "مقامی بینک میں اکاؤنٹ کھول کر BankID فعال کروائیں۔", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. کنڈرگارٹن (Barnehage) اور اسکول", "d": "بلدیہ کے ذریعے درخواست دیں اور حلال خوراک کی تحریری اطلاع دیں۔", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV اور چائلڈ بینیفٹ (Barnetrygd)", "d": "بچوں کے الاؤنس اور زبان کی رہنمائی کے لیے NAV سے رابطہ کریں۔", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ ناروے کے اسکول اور ملازمت میں مسلمانوں کے حقوق", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 عیدین پر سالانہ 2 دن چھٹی کا حق", "d": "ناروے کے قانون (§ 18) کے تحت مسلم ملازمین 14 دن قبل اطلاع دے کر سال میں 2 دن عید کی چھٹی کے حقدار ہیں۔"}, {"badge": "قانونِ تعلیم", "t": "🏫 اسکول میں عید کی چھٹی اور حلال خوراک", "d": "والدین عید کی رخصت اور کنڈرگارٹن میں حلال/مچھلی/سبزی خوراک کی تحریری درخواست دے سکتے ہیں۔"}], "rtLettersHead": "📄 نارویجن زبان میں تیار رسمی درخواستیں", "rtCopyBtn": "📋 نارویجن نمونہ کاپی کریں", "rtL1Title": "نمونہ 1: آجر کے نام عید کی چھٹی کی درخواست (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "نمونہ 2: اسکول / کنڈرگارٹن کو حلال خوراک اور عید کی اطلاع", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ ہارسٹاڈ میں قطبی سردی اور آدھی رات کا سورج", "arcCards": [{"badge": "16 اکتوبر – 1 مئی", "t": "🚗 ٹرومس میں سردیوں کے ٹائر", "d": "16 اکتوبر سے 1 مئی تک سردیوں کے ٹائر استعمال کریں اور اندھیرے میں ریفلیکٹر پہنیں۔"}, {"badge": "سردیوں کی صحت", "t": "☀️ وٹامن D (حلال انتخاب)", "d": "خنزیر کے جیلاٹن سے پاک حلال وٹامن D (مائع مچھلی کا تیل یا نباتاتی قطرے) لیں۔"}], "arcEncBtn": "❄️ انسائیکلوپیڈیا میں «شمالی ناروے میں مسلمان» کھولیں"}, "fa": {"tNewcomer": "🧳 تازه‌وارد در هارستاد (۳۰ روز)", "tRights": "⚖️ حقوق (مکتب و کار)", "tArctic": "❄️ زمستان قطبی و آفتاب", "emQuickHead": "📞 شماره‌های فوری هارستاد", "emKommune": "شاروالی هارستاد", "emJanazah": "کمیته جنازه (مرکز)", "ncTitle": "🧳 فهرست کارهای ۳۰ روز نخست در هارستاد", "ncSub": "مراحل تکمیل‌شده را تیک بزنید — در دستگاهتان ذخیره می‌شود.", "ncSteps": [{"id": "skatt", "t": "1. ثبت آدرس و شماره شناسایی (Skatteetaten)", "d": "برای کارت مالیاتی و ثبت آدرس در Skatteetaten وقت بگیرید.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. داکتر خانواده (Fastlege) و Helsenorge", "d": "داکتر خانواده را در Helsenorge.no انتخاب کنید.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. حساب بانکی و BankID", "d": "حساب بانکی باز کرده و BankID را فعال کنید.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. کودکستان و مکتب", "d": "از طریق شاروالی ثبت‌نام کنید و موضوع غذای حلال را کتباً اطلاع دهید.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV و کمک‌هزینه اطفال", "d": "برای Barnetrygd و راهنمایی زبان به NAV مراجعه کنید.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ حقوق مسلمانان در مکتب و محیط کار در ناروی", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 حق ۲ روز رخصتی در عیدین", "d": "طبق ماده ۱۸ قانون ناروی، کارمندان مسلمان با اطلاع ۱۴ روز قبل سالانه حق ۲ روز رخصتی عید دارند."}, {"badge": "قانون آموزش", "t": "🏫 رخصتی عید و غذای حلال", "d": "والدین می‌توانند برای روزهای عید مرخصی و گزینه حلال/ماهی/گیاهی درخواست کنند."}], "rtLettersHead": "📄 نمونه‌نامه‌های رسمی آماده به زبان نارویژی", "rtCopyBtn": "📋 کپی نمونه نارویژی", "rtL1Title": "نمونه ۱: درخواست رخصتی عید (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "نمونه ۲: اطلاعیه غذای حلال و عید برای مکتب", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ راهنمای زمستان قطبی و آفتاب نیمه‌شب در هارستاد", "arcCards": [{"badge": "۱۶ اکتبر – ۱ می", "t": "🚗 تایر زمستانی در ترومس", "d": "از ۱۶ اکتبر تا ۱ می استفاده از تایر زمستانی مجاز است. در ماه‌های تاریک Refleks همراه داشته باشید."}, {"badge": "سلامت زمستانی", "t": "☀️ ویتامین D حلال", "d": "از ویتامین D حلال (روغن ماهی مایع یا قطره‌های گیاهی بدون ژلاتین خوک) استفاده کنید."}], "arcEncBtn": "❄️ باز کردن بخش «مسلمان در شمال ناروی»"}, "ps": {"tNewcomer": "🧳 هارسټاد کې نوي کسان (۳۰ ورځې)", "tRights": "⚖️ حقوق (ښوونځی او کار)", "tArctic": "❄️ قطبي ژمی او لمر", "emQuickHead": "📞 په هارسټاد کې بېړنۍ شمېرې", "emKommune": "د هارسټاد ښاروالي", "emJanazah": "د جنازې کمېټه (مرکز)", "ncTitle": "🧳 په هارسټاد کې د لومړیو ۳۰ ورځو لېست", "ncSub": "بشپړ شوي پړاوونه نښاني کړئ.", "ncSteps": [{"id": "skatt", "t": "1. د پتې ثبت او پېژندپاڼه (Skatteetaten)", "d": "د مالیې کارت او پتې ثبتولو لپاره په Skatteetaten کې وخت واخلئ.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. د کورنۍ ډاکټر (Fastlege)", "d": "په Helsenorge.no کې د کورنۍ ډاکټر وټاکئ.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. بانکي حساب او BankID", "d": "بانکي حساب خلاص او BankID فعال کړئ.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. وړکتون او ښوونځی", "d": "د ښاروالۍ له لارې غوښتنه وکړئ او د حلال خوړو خبر ورکړئ.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV او Barnetrygd", "d": "د ماشومانو مرستې او ژبې لارښوونې لپاره NAV ته مراجعه وکړئ.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ په ناروې کې د ښوونځي او کار په برخه کې حقوق", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 په اخترونو کې د ۲ ورځو رخصتۍ حق", "d": "د ناروې د قانون (۱۸ ماده) له مخې مسلمان کارکوونکي د ۱۴ ورځو مخکې خبرتیا سره په کال کې ۲ ورځې د اختر رخصتۍ حق لري."}, {"badge": "د پوهنې قانون", "t": "🏫 د اختر رخصتي او حلال خواړه", "d": "والدین کولی شي د اختر رخصتي او حلال یا کب/سبزیو خوړو غوښتنه وکړي."}], "rtLettersHead": "📄 په نارویژي ژبه چمتو رسمي لیکونه", "rtCopyBtn": "📋 نارویژي نمونه کاپي کړئ", "rtL1Title": "نمونه ۱: د اختر رخصتۍ غوښتنلیک (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "نمونه ۲: ښوونځي ته د حلال خوړو او اختر خبرتیا", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ په هارسټاد کې د قطبي ژمي او نیمې شپې لمر", "arcCards": [{"badge": "۱۶ اکتوبر – ۱ می", "t": "🚗 په ټرومس کې د ژمي ټایرونه", "d": "له ۱۶ اکتوبر تر ۱ می د ژمي ټایرونه اجازه لري او په تیاره میاشتو کې Refleks وکاروئ."}, {"badge": "د ژمي روغتیا", "t": "☀️ حلال ویټامین D", "d": "د خوګ له جلاتین پرته حلال ویټامین D (د کب مایع تیل یا نباتي څاڅکي) وکاروئ."}], "arcEncBtn": "❄️ په موسوعه کې «په شمالي ناروې کې مسلمان» خلاص کړئ"}};

  function renderHarstadGuideModal() {
    const body = document.getElementById("harstad-guide-body");
    if (!body) return;

    const cmsHg = getSiteCms();
    const ho = cmsHg.harstadOverrides || {};
    const gBase = HG_I18N[currentLang] || HG_I18N.nb;
    const g = mergeUiWithCms("harstadGuide", gBase);
    const ebBase = EGENBEREDSKAP_I18N[currentLang] || EGENBEREDSKAP_I18N.nb;
    const eb = {
      ...ebBase,
      tabLbl: cmsText("harstadGuide", "prepTabLbl", ebBase.tabLbl),
      title: cmsText("harstadGuide", "prepTitle", ebBase.title),
      summary: cmsText("harstadGuide", "prepSummary", ebBase.summary),
      note: cmsText("harstadGuide", "prepNote", ebBase.note)
    };
    const applyHgSectionOverrides = (arr, ovKey, cuKey) => {
      const ovMap = (ho && ho[ovKey]) || {};
      const built = (Array.isArray(arr) ? arr : [])
        .map((it, i) => ({ it, o: ovMap[String(i)] }))
        .filter(x => !(x.o && x.o.hidden))
        .map(({ it, o }) => o ? {
          ...it,
          badge: o.badge ? U.pickLang(o.badge, currentLang) : it.badge,
          title: o.title ? U.pickLang(o.title, currentLang) : it.title,
          desc: o.desc ? U.pickLang(o.desc, currentLang) : it.desc,
          url: o.url !== undefined ? o.url : it.url
        } : it);
      const cust = ((ho && Array.isArray(ho[cuKey])) ? ho[cuKey] : [])
        .filter(it => it && it.visible !== false)
        .map(it => ({
          badge: U.pickLang(it.badge, currentLang),
          title: U.pickLang(it.title, currentLang),
          desc: U.pickLang(it.desc, currentLang),
          url: it.url || ""
        }));
      return [...cust, ...built];
    };
    g.services = applyHgSectionOverrides(gBase.services, "servicesOverrides", "customServices");
    g.kids = applyHgSectionOverrides(gBase.kids, "kidsOverrides", "customKids");
    g.transport = applyHgSectionOverrides(gBase.transport, "transportOverrides", "customTransport");
    const hgVis = (S.get().visibility && S.get().visibility.harstadTabs) || {};
    const hgPlus = HG_PLUS_I18N[currentLang] || HG_PLUS_I18N.nb;
    const hgVisibleTabs = ["services", "newcomer", "rights", "kids", "leisure", "halal", "arctic", "transport", "preparedness"].filter(t => hgVis[t] !== false);
    if (hgVisibleTabs.length && !hgVisibleTabs.includes(harstadGuideTab)) harstadGuideTab = hgVisibleTabs[0];
    const halalPlaces = ((S.get().settings && S.get().settings.halalPlaces) || []).filter(h => h && h.visible !== false);

    let tabContentHtml = "";
    if (harstadGuideTab === "services") {
      tabContentHtml = `
        <div class="hg-grid">
          ${g.services.map(item => `
            <div class="hg-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(item.title)}</h4>
                  <span class="hg-badge">${U.escapeHtml(item.badge)}</span>
                </div>
                <p style="margin-top:6px;">${U.escapeHtml(item.desc)}</p>
              </div>
              <a href="${safeHref(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="align-self:flex-start;">${U.escapeHtml(g.openBtn)}</a>
            </div>
          `).join("")}
        </div>`;
    } else if (harstadGuideTab === "kids") {
      tabContentHtml = `
        <div class="hg-grid">
          ${g.kids.map(item => `
            <div class="hg-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(item.title)}</h4>
                  <span class="hg-badge ${item.green ? "is-green" : (item.gold ? "is-gold" : "")}">${U.escapeHtml(item.badge)}</span>
                </div>
                <p style="margin-top:6px;">${U.escapeHtml(item.desc)}</p>
              </div>
              ${item.modal
                ? `<button type="button" class="btn btn-gold btn-sm" style="align-self:flex-start;" data-modal="${item.modal}">${U.escapeHtml(g.quranBtn)}</button>`
                : `<a href="${safeHref(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="align-self:flex-start;">${U.escapeHtml(g.openBtn)}</a>`}
            </div>
          `).join("")}
        </div>`;
    } else if (harstadGuideTab === "leisure") {
      const customLs = ((S.get().settings && S.get().settings.customLeisurePlaces) || []).filter(x => x && x.visible !== false);
      const lsOv = (ho && ho.leisureOverrides) || {};
      const mergedBuiltLs = HARSTAD_LEISURE_BUILTINS
        .filter(it => !(lsOv[it.id] && lsOv[it.id].hidden))
        .map(it => {
          const o = lsOv[it.id];
          return o ? { ...it, name: o.name || it.name, address: o.address !== undefined ? o.address : it.address, phone: o.phone !== undefined ? o.phone : it.phone, url: o.url !== undefined ? o.url : it.url, note: o.note ? { ...(it.note || {}), ...o.note } : it.note } : it;
        });
      const allLeisure = [...customLs, ...mergedBuiltLs];
      const filteredLs = allLeisure.filter(item => harstadLeisureFilter === "all" || item.cat === harstadLeisureFilter);
      const catBadge = (c) => c === "beach" ? g.lsBeach : (c === "kids" ? g.lsKids : g.lsPark);
      const origin = getSiteOriginUrl();

      tabContentHtml = `
        <div class="alert-box alert-success" style="font-size:0.85rem;margin-bottom:10px;">${U.escapeHtml(g.lsIntro)}</div>
        <div class="filter-pills" style="margin-bottom:10px;">
          <button type="button" class="filter-pill ${harstadLeisureFilter === "all" ? "active" : ""}" data-ls-filter="all">${U.escapeHtml(g.lsAll)} (${allLeisure.length})</button>
          <button type="button" class="filter-pill ${harstadLeisureFilter === "park" ? "active" : ""}" data-ls-filter="park">${U.escapeHtml(g.lsPark)}</button>
          <button type="button" class="filter-pill ${harstadLeisureFilter === "beach" ? "active" : ""}" data-ls-filter="beach">${U.escapeHtml(g.lsBeach)}</button>
          <button type="button" class="filter-pill ${harstadLeisureFilter === "kids" ? "active" : ""}" data-ls-filter="kids">${U.escapeHtml(g.lsKids)}</button>
        </div>
        <div class="hg-grid">
          ${filteredLs.map(item => {
            const noteTxt = U.pickLang(item.note, currentLang);
            const mapHref = item.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((item.name || "") + " Harstad")}`;
            const waMsg = [
              `${item.icon || "🏖️"} *${item.name}*`,
              item.address ? `📍 ${item.address}` : "",
              item.phone ? `📞 ${item.phone}` : "",
              noteTxt,
              `🗺️ ${mapHref}`,
              `🏛️ ${U.tMain("brandName")} – ${origin}`
            ].filter(Boolean).join("\n");
            return `
              <div class="hg-card">
                <div>
                  <div class="hg-card-head">
                    <h4>${U.escapeHtml(item.icon || "🌿")} ${U.escapeHtml(item.name)}</h4>
                    <span class="hg-badge ${item.cat === "beach" ? "is-gold" : "is-green"}">${U.escapeHtml(catBadge(item.cat))}</span>
                  </div>
                  ${item.address ? `<div style="font-size:0.78rem;font-weight:700;color:var(--andalus-royal);margin-top:4px;">📍 ${U.escapeHtml(item.address)}</div>` : ""}
                  ${item.phone ? `<div style="font-size:0.78rem;font-weight:700;color:var(--andalus-deep);margin-top:2px;">📞 <a href="tel:${U.escapeHtml(item.phone.replace(/\s+/g, ""))}" dir="ltr" style="direction:ltr;unicode-bidi:isolate;color:inherit;text-decoration:underline;">${U.escapeHtml(item.phone)}</a></div>` : ""}
                  <p style="margin-top:6px;">${U.escapeHtml(noteTxt)}</p>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                  <a href="${safeHref(mapHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(g.mapBtn)}</a>
                  ${item.url ? `<a href="${safeHref(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${U.escapeHtml(g.openBtn)}</a>` : ""}
                  <button type="button" class="btn-wa-share" data-wa-text="${U.escapeHtml(waMsg)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
                </div>
              </div>`;
          }).join("")}
        </div>`;
    } else if (harstadGuideTab === "halal") {
      tabContentHtml = `
        <div class="hg-grid">
          ${halalPlaces.map(h => {
            const tLbl = h.type === "restaurant" ? g.typeRes : (h.type === "other" ? g.typeOth : g.typeGro);
            const mapHref = h.mapsUrl || `https://www.google.com/maps/search/${encodeURIComponent((h.name || "") + " " + (h.address || "Harstad"))}`;
            return `
              <div class="hg-card">
                <div>
                  <div class="hg-card-head">
                    <h4>${U.escapeHtml(h.name)}</h4>
                    <span class="hg-badge is-green">${U.escapeHtml(tLbl)}</span>
                  </div>
                  ${h.address ? `<div style="font-size:0.79rem;font-weight:700;color:var(--andalus-royal);margin-top:4px;">📍 ${U.escapeHtml(h.address)}</div>` : ""}
                  <p style="margin-top:6px;">${U.escapeHtml(U.pickLang(h.note, currentLang))}</p>
                </div>
                <a href="${safeHref(mapHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="align-self:flex-start;">${U.escapeHtml(g.mapBtn)}</a>
              </div>`;
          }).join("")}
        </div>
        <div class="alert-box alert-info" style="margin-top:12px;font-size:0.84rem;">${U.escapeHtml(g.halalTip)}</div>`;
    } else if (harstadGuideTab === "newcomer") {
      let ncSaved = {};
      try { ncSaved = JSON.parse(localStorage.getItem("nks_hg_newcomer_v1") || "{}"); } catch {}
      const doneCnt = (hgPlus.ncSteps || []).filter(st => ncSaved[st.id]).length;
      tabContentHtml = `
        <div class="alert-box alert-info" style="font-size:0.86rem;margin-bottom:12px;">
          <strong>${U.escapeHtml(hgPlus.ncTitle)}</strong> (${doneCnt}/${(hgPlus.ncSteps || []).length})<br/>
          <span>${U.escapeHtml(hgPlus.ncSub)}</span>
        </div>
        <div class="hg-newcomer-list">
          ${(hgPlus.ncSteps || []).map(st => `
            <div class="hg-card hg-nc-card ${ncSaved[st.id] ? "is-done" : ""}">
              <label class="hg-nc-check">
                <input type="checkbox" class="hg-nc-chk" data-nc-id="${U.escapeHtml(st.id)}" ${ncSaved[st.id] ? "checked" : ""} />
                <div>
                  <h4 style="margin:0 0 4px;">${U.escapeHtml(st.t)}</h4>
                  <p style="margin:0;font-size:0.86rem;">${U.escapeHtml(st.d)}</p>
                </div>
              </label>
              ${st.url ? `<a href="${safeHref(st.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="align-self:flex-start;">${U.escapeHtml(g.openBtn)}</a>` : ""}
            </div>`).join("")}
        </div>`;
    } else if (harstadGuideTab === "rights") {
      tabContentHtml = `
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${U.escapeHtml(hgPlus.rtTitle)}</h4>
        <div class="hg-grid" style="margin-bottom:16px;">
          ${(hgPlus.rtCards || []).map(c => `
            <div class="hg-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(c.t)}</h4>
                  <span class="hg-badge is-gold">${U.escapeHtml(c.badge)}</span>
                </div>
                <p style="margin-top:6px;">${U.escapeHtml(c.d)}</p>
              </div>
            </div>`).join("")}
        </div>
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${U.escapeHtml(hgPlus.rtLettersHead)}</h4>
        <div class="hg-letters-grid">
          <div class="hg-letter-card">
            <div class="hg-letter-head">
              <strong>${U.escapeHtml(hgPlus.rtL1Title)}</strong>
              <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(hgPlus.rtL1Text)}">${U.escapeHtml(hgPlus.rtCopyBtn)}</button>
            </div>
            <pre class="hg-letter-pre" dir="ltr">${U.escapeHtml(hgPlus.rtL1Text)}</pre>
          </div>
          <div class="hg-letter-card">
            <div class="hg-letter-head">
              <strong>${U.escapeHtml(hgPlus.rtL2Title)}</strong>
              <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(hgPlus.rtL2Text)}">${U.escapeHtml(hgPlus.rtCopyBtn)}</button>
            </div>
            <pre class="hg-letter-pre" dir="ltr">${U.escapeHtml(hgPlus.rtL2Text)}</pre>
          </div>
        </div>`;
    } else if (harstadGuideTab === "arctic") {
      tabContentHtml = `
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${U.escapeHtml(hgPlus.arcTitle)}</h4>
        <div class="hg-grid" style="margin-bottom:14px;">
          ${(hgPlus.arcCards || []).map(c => `
            <div class="hg-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(c.t)}</h4>
                  <span class="hg-badge is-green">${U.escapeHtml(c.badge)}</span>
                </div>
                <p style="margin-top:6px;">${U.escapeHtml(c.d)}</p>
              </div>
            </div>`).join("")}
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-hg-open-north-enc">${U.escapeHtml(hgPlus.arcEncBtn)}</button>`;
    } else if (harstadGuideTab === "preparedness") {
      const origin = getSiteOriginUrl();
      const dsbPdf = DSB_LOCAL_PDFS[currentLang] || DSB_LOCAL_PDFS.nb;
      const dsbDirectFullUrl = `${origin}${dsbPdf.path}`;
      const waPrepText = [
        `🛡️ *${eb.title}*`,
        eb.summary,
        "",
        ...eb.items,
        "",
        `📥 ${eb.cta}: ${dsbDirectFullUrl}`,
        `🏛️ ${U.tMain("brandName")} – ${origin}`
      ].join("\n");
      tabContentHtml = `
        <div class="hg-card hg-emergency-card" style="border:1.5px solid #c99738;background:linear-gradient(145deg,#fffdf8 0%,#f7f1e3 100%);">
          <div>
            <div class="hg-card-head">
              <h4 class="nks-heading-ico" style="font-size:1.05rem;">${nksIcoImg("dsb-shield", "nks-ico-inline")}<span>${U.escapeHtml(stripLeadingEmoji(eb.title))}</span></h4>
              <span class="hg-badge is-gold">${U.escapeHtml(eb.badge)}</span>
            </div>
            <p style="margin-top:8px;font-size:0.9rem;color:#1e293b;">${U.escapeHtml(eb.summary)}</p>
            <ul class="hg-checklist">
              ${eb.items.map(it => `<li>${U.escapeHtml(it)}</li>`).join("")}
            </ul>
            <p style="font-size:0.8rem;color:#64748b;margin-top:4px;">ℹ️ ${U.escapeHtml(eb.note)}</p>
          </div>
          <div class="hg-actions" style="margin-top:10px;padding-top:10px;border-top:1px dashed #dec07c;">
            <a href="${safeHref(dsbPdf.path)}" download="${U.escapeHtml(dsbPdf.filename)}" class="btn btn-primary btn-sm" aria-label="${U.escapeHtml(eb.cta)}">
              <img src="images/icon-bylaws.png?v=11.54" class="btn-ico-inline" alt="" width="18" height="18" loading="lazy" decoding="async" />
              <span>${U.escapeHtml(eb.cta)}</span>
            </a>
            <button type="button" class="btn-wa-share" data-wa-text="${U.escapeHtml(waPrepText)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
          </div>
        </div>
        <h4 style="margin:16px 0 6px;color:#991b1b;font-size:0.95rem;">${U.escapeHtml(g.emHead)}</h4>
        <div class="hg-emergency-strip">
          <div class="hg-em-box"><span class="hg-em-num">110</span><span class="hg-em-lbl">🚒 ${U.escapeHtml(g.emFire)}</span></div>
          <div class="hg-em-box"><span class="hg-em-num">112</span><span class="hg-em-lbl">🚓 ${U.escapeHtml(g.emPol)}</span></div>
          <div class="hg-em-box"><span class="hg-em-num">113</span><span class="hg-em-lbl">🚑 ${U.escapeHtml(g.emAmb)}</span></div>
          <div class="hg-em-box"><span class="hg-em-num">116 117</span><span class="hg-em-lbl">🏥 ${U.escapeHtml(g.emLeg)}</span></div>
        </div>`;
    } else {
      tabContentHtml = `
        <div class="hg-grid">
          ${g.transport.map(item => `
            <div class="hg-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(item.title)}</h4>
                  <span class="hg-badge">${U.escapeHtml(item.badge)}</span>
                </div>
                <p style="margin-top:6px;white-space:pre-line;">${U.escapeHtml(item.desc)}</p>
              </div>
              ${item.url ? `<a href="${safeHref(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="align-self:flex-start;">${U.escapeHtml(g.openBtn)}</a>` : ""}
            </div>
          `).join("")}
        </div>
        <h4 style="margin:16px 0 6px;color:#991b1b;font-size:0.95rem;">${U.escapeHtml(g.emHead)}</h4>
        <div class="hg-emergency-strip">
          <div class="hg-em-box"><span class="hg-em-num">110</span><span class="hg-em-lbl">🚒 ${U.escapeHtml(g.emFire)}</span></div>
          <div class="hg-em-box"><span class="hg-em-num">112</span><span class="hg-em-lbl">🚓 ${U.escapeHtml(g.emPol)}</span></div>
          <div class="hg-em-box"><span class="hg-em-num">113</span><span class="hg-em-lbl">🚑 ${U.escapeHtml(g.emAmb)}</span></div>
          <div class="hg-em-box"><span class="hg-em-num">116 117</span><span class="hg-em-lbl">🏥 ${U.escapeHtml(g.emLeg)}</span></div>
        </div>`;
    }

    const jzPhoneRaw = String((S.get().settings && S.get().settings.janazah && S.get().settings.janazah.phone) || "").trim();
    const jzPhoneSafe = jzPhoneRaw && !jzPhoneRaw.includes("000 00") ? jzPhoneRaw : "";

    body.innerHTML = `
      <p class="alert-box alert-info" style="font-size:0.87rem;">${U.escapeHtml(g.intro)}</p>
      <div class="admin-tabs">
        ${hgVis.services !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${harstadGuideTab === "services" ? "active" : ""}" data-hg-tab="services">${nksIcoImg("about", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(g.tServ))}</span></button>` : ""}
        ${hgVis.newcomer !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${harstadGuideTab === "newcomer" ? "active" : ""}" data-hg-tab="newcomer">${nksIcoImg("harstad-guide", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(hgPlus.tNewcomer))}</span></button>` : ""}
        ${hgVis.rights !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${harstadGuideTab === "rights" ? "active" : ""}" data-hg-tab="rights">${nksIcoImg("bylaws", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(hgPlus.tRights))}</span></button>` : ""}
        ${hgVis.kids !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${harstadGuideTab === "kids" ? "active" : ""}" data-hg-tab="kids">${nksIcoImg("kids-edu", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(g.tKids))}</span></button>` : ""}
        ${hgVis.leisure !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${harstadGuideTab === "leisure" ? "active" : ""}" data-hg-tab="leisure">${nksIcoImg("family", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(g.tLeisure))}</span></button>` : ""}
        ${hgVis.halal !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${harstadGuideTab === "halal" ? "active" : ""}" data-hg-tab="halal">${nksIcoImg("halal", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(g.tHalal))}</span></button>` : ""}
        ${hgVis.arctic !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${harstadGuideTab === "arctic" ? "active" : ""}" data-hg-tab="arctic">${nksIcoImg("north-norway", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(hgPlus.tArctic))}</span></button>` : ""}
        ${hgVis.transport !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${harstadGuideTab === "transport" ? "active" : ""}" data-hg-tab="transport">${nksIcoImg("fuel", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(g.tTrans))}</span></button>` : ""}
        ${hgVis.preparedness !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${harstadGuideTab === "preparedness" ? "active" : ""}" data-hg-tab="preparedness">${nksIcoImg("dsb-shield", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(eb.tabLbl))}</span></button>` : ""}
      </div>
      ${tabContentHtml}
      <div class="hg-quick-dial-bar">
        <div class="hg-quick-dial-head">${U.escapeHtml(hgPlus.emQuickHead)}</div>
        <div class="hg-quick-dial-grid">
          <a href="tel:110" class="hg-dial-pill is-em"><span dir="ltr">110</span><small>${U.escapeHtml(g.emFire)}</small></a>
          <a href="tel:112" class="hg-dial-pill is-em"><span dir="ltr">112</span><small>${U.escapeHtml(g.emPol)}</small></a>
          <a href="tel:113" class="hg-dial-pill is-em"><span dir="ltr">113</span><small>${U.escapeHtml(g.emAmb)}</small></a>
          <a href="tel:116117" class="hg-dial-pill is-med"><span dir="ltr">116 117</span><small>${U.escapeHtml(g.emLeg)}</small></a>
          <a href="tel:+4777026000" class="hg-dial-pill"><span dir="ltr">77 02 60 00</span><small>${U.escapeHtml(hgPlus.emKommune)}</small></a>
          ${jzPhoneSafe ? `<a href="tel:${U.escapeHtml(jzPhoneSafe.replace(/\s+/g, ""))}" class="hg-dial-pill is-gold"><span dir="ltr">${U.escapeHtml(jzPhoneSafe)}</span><small>${U.escapeHtml(hgPlus.emJanazah)}</small></a>` : ""}
        </div>
      </div>
    `;

    body.querySelectorAll(".hg-nc-chk").forEach(chk => {
      chk.addEventListener("change", () => {
        let cur = {};
        try { cur = JSON.parse(localStorage.getItem("nks_hg_newcomer_v1") || "{}"); } catch {}
        cur[chk.dataset.ncId] = chk.checked;
        try { localStorage.setItem("nks_hg_newcomer_v1", JSON.stringify(cur)); } catch {}
        renderHarstadGuideModal();
      });
    });
    const openNorthBtn = document.getElementById("btn-hg-open-north-enc");
    if (openNorthBtn) {
      openNorthBtn.addEventListener("click", () => {
        closeModal(document.getElementById("modal-harstad-guide"));
        encActiveCat = "north_norway";
        openModal("modal-encyclopedia");
      });
    }
  }

  // =========================================================================
  // 12C. JANAZAH & MUSLIM BURIAL PROCEDURES GUIDE (HARSTAD / NORWAY)
  // =========================================================================
  function renderJanazahModal() {
    const body = document.getElementById("janazah-modal-body");
    if (!body) return;

    const jz = (S.get().settings && S.get().settings.janazah) || {};
    const JZ_I18N = {
      nb: {
        ayah: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ — «Vi tilhører Allah, og til Ham skal vi vende tilbake.»",
        contactHead: "📞 Hurtigkontakt – Senterets Janazah-komité",
        phoneLbl: "Telefon:", emailLbl: "E-post:",
        cemHead: "🪦 Muslimsk gravfelt i Harstad",
        stepsHead: "Steg-for-steg ved dødsfall i Harstad / Norge",
        btnContact: "✉️ Send melding til senteret", btnGreetings: "🕊️ Kondolansekort",
        steps: [
          { t: "1. Medisinsk bekreftelse (Lege / 113 / 116 117)", d: "Tilkall lege eller legevakt (116 117) for å utstede dødsmelding. Informer sykehuset (UNN Harstad) eller legen umiddelbart om at familien ønsker islamsk gravferd så raskt som mulig." },
          { t: "2. Kontakt Janazah-komiteen ved Nor Kultursenter", d: "Ta kontakt med komiteen slik at imam og frivillige for rituell vask (Ghusl) og svøping (Kafan) kan mobiliseres, og tidspunkt for Janazah-bønn i moskeen kunngjøres til fellesskapet." },
          { t: "3. Begravelsesbyrå & gravferdsmelding", d: "Begravelsesbyrået bistår med transport, papirarbeid med kommunen/kirkevergen og bestilling av grav. Familien har rett til selv å utføre rituell vask og tilstedeværelse." },
          { t: "4. Begravelse på muslimsk gravfelt (Gravplassloven)", d: "Etter norsk lov har enhver bosatt i kommunen rett til fri gravplass i tråd med egen tro. Graven orienteres mot Qibla, og felles bønn (Janazah) holdes før nedsettelse." },
          { t: "5. Økonomisk støtte (NAV) & minnestund i senteret", d: "Familier med begrenset økonomi kan søke NAV om behovsprøvd gravferdsstønad. Senterets lokaler kan avtales for mottak av kondolanser (Azaa)." }
        ]
      },
      en: {
        ayah: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ — “To Allah we belong, and to Him we shall return.”",
        contactHead: "📞 Quick Contact – Center Janazah Committee",
        phoneLbl: "Phone:", emailLbl: "Email:",
        cemHead: "🪦 Muslim Burial Section in Harstad",
        stepsHead: "Step-by-Step Guide Upon a Death in Harstad / Norway",
        btnContact: "✉️ Contact the Center", btnGreetings: "🕊️ Condolence Notices",
        steps: [
          { t: "1. Medical Certification (Doctor / 113 / 116 117)", d: "Contact a doctor or urgent care (116 117) to issue the official death certificate (Dødsmelding). Inform the hospital (UNN Harstad) immediately that the family requests an Islamic burial." },
          { t: "2. Contact the Nor Kultursenter Janazah Committee", d: "Notify our committee promptly to arrange the Imam, volunteers for ritual washing (Ghusl) and shrouding (Kafan), and announce the Janazah prayer time to the Harstad community." },
          { t: "3. Funeral Agency (Begravelsesbyrå)", d: "A licensed funeral agency coordinates transport, municipal paperwork, and cemetery booking. Families have the right to perform Islamic washing and shrouding." },
          { t: "4. Burial at the Local Muslim Plot (Norwegian Funeral Act)", d: "Every resident in Norway has a legal right to a free burial plot in accordance with their faith, oriented toward Qibla, with Janazah prayer held at the mosque or graveside." },
          { t: "5. Financial Aid (NAV Gravferdsstønad) & Condolences", d: "Low-income families may apply to NAV for funeral cost assistance. The center hall can also be arranged for receiving condolences and posting a community notice." }
        ]
      },
      ar: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 التواصل السريع مع لجنة الجنائز في المركز",
        phoneLbl: "الهاتف:", emailLbl: "البريد الإلكتروني:",
        cemHead: "🪦 القسم الإسلامي في مقبرة هارستاد",
        stepsHead: "الإجراءات العملية خطوة بخطوة عند حدوث حالة وفاة في هارستاد / النرويج",
        btnContact: "✉️ التواصل مع إدارة المركز", btnGreetings: "🕊️ قسم التعازي والمناسبات",
        steps: [
          { t: "1. التبليغ الطبي وإصدار شهادة الوفاة (Lege / 113 / 116 117)", d: "في حالة الوفاة بالمنزل يُتصل بالطوارئ الطبية (116 117) أو الإسعاف (113) لحضور الطبيب وإصدار شهادة الوفاة (Dødsmelding). ويُبلّغ المستشفى (UNN Harstad) فوراً برغبة الأسرة في الدفن الإسلامي الشرعي." },
          { t: "2. التواصل الفوري مع لجنة الجنائز في مركز نور الثقافي", d: "تتولى اللجنة التنسيق مع الإمام وفريق التغسيل والتكفين (للرجال أو النساء)، وتحديد موعد صلاة الجنازة في المسجد وإبلاغ الجالية في هارستاد للمشاركة." },
          { t: "3. التواصل مع مكتب خدمات الجنائز (Begravelsesbyrå)", d: "يتولى المكتب الإجراءات الرسمية مع البلدية ونقل الجثمان وتجهيز الصندوق وحجز موعد الدفن، مع حفظ حق الأسرة واللجنة الكامل في التغسيل والتكفين وفق السنة النبوية." },
          { t: "4. الدفن في القسم الإسلامي بالمقبرة (قانون المقابر النرويجي)", d: "يكفل القانون النرويجي (Gravplassloven) لكل مقيم في البلدية حق الحصول على قبر مجاني وفق شعائر دينه، مع توجيه القبر نحو القبلة وإقامة صلاة الجنازة." },
          { t: "5. الدعم المالي من NAV واستقبال العزاء في المركز", d: "يمكن للأسر ذات الدخل المحدود التقدم بطلب دعم مصاريف الدفن من NAV (Gravferdsstønad). كما يمكن التنسيق مع إدارة المركز لفتح القاعة لاستقبال المعزّين ونشر بطاقة تعزية." }
        ]
      },
      ur: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 فوری رابطہ – مرکز جنازہ کمیٹی",
        phoneLbl: "فون:", emailLbl: "ای میل:",
        cemHead: "🪦 ہارسٹاڈ میں مسلم قبرستان سیکشن",
        stepsHead: "ناروے / ہارسٹاڈ میں وفات کی صورت میں مرحلہ وار رہنمائی",
        btnContact: "✉️ مرکز سے رابطہ کریں", btnGreetings: "🕊️ تعزیتی پیغامات",
        steps: [
          { t: "1. طبی تصدیق (ڈاکٹر / 113 / 116 117)", d: "ڈیتھ سرٹیفکیٹ (Dødsmelding) کے لیے ڈاکٹر یا 116 117 پر رابطہ کریں اور اسپتال (UNN Harstad) کو اسلامی تدفین کی خواہش سے آگاہ کریں۔" },
          { t: "2. نور کلچرل سینٹر کی جنازہ کمیٹی سے رابطہ", d: "امام، غسل و کفن کے رضاکاروں اور مسجد میں نمازِ جنازہ کے وقت کے اعلان کے لیے فوری رابطہ کریں۔" },
          { t: "3. فیونرل ایجنسی (Begravelsesbyrå)", d: "ایجنسی بلدیہ اور قبرستان کے کاغذات و ٹرانسپورٹ کا انتظام کرتی ہے جبکہ غسل و کفن اسلامی طریقے سے انجام دیا جاتا ہے۔" },
          { t: "4. مسلم قبرستان میں تدفین", d: "ناروے کے قانون کے مطابق ہر رہائشی کو اپنے مذہب کے مطابق مفت قبر کا حق حاصل ہے۔" },
          { t: "5. NAV مالی امداد اور تعزیت", d: "کم آمدنی والے خاندان NAV سے تدفین کے اخراجات کے لیے امداد کی درخواست دے سکتے ہیں۔" }
        ]
      },
      fa: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 تماس عاجل – کمیته جنازه مرکز",
        phoneLbl: "تیلفون:", emailLbl: "ایمیل:",
        cemHead: "🪦 بخش قبرستان مسلمانان در هارستاد",
        stepsHead: "راهنمای گام‌به‌گام هنگام وفات در ناروی / هارستاد",
        btnContact: "✉️ تماس با مرکز", btnGreetings: "🕊️ پیام‌های تسلیت",
        steps: [
          { t: "۱. تأیید طبی (داکتر / 113 / 116 117)", d: "برای صدور گواهی فوت (Dødsmelding) با داکتر یا 116 117 تماس بگیرید و شفاخانه (UNN Harstad) را از خواست دفن اسلامی آگاه سازید." },
          { t: "۲. تماس با کمیته جنازه مرکز فرهنگی نور", d: "برای هماهنگی با امام، داوطلبان غسل و کفن و اعلام وقت نماز جنازه در مسجد فوراً تماس بگیرید." },
          { t: "۳. دفتر خدمات جنازه (Begravelsesbyrå)", d: "دفتر جنازه امور اداری، انتقال و قبرستان را با شاروالی تنظیم می‌کند و غسل و کفن مطابق شریعت انجام می‌شود." },
          { t: "۴. دفن در بخش مسلمانان قبرستان", d: "مطابق قانون ناروی هر مقیم حق قانونی دریافت قبر رایگان مطابق دین خود (رو به قبله) را دارد." },
          { t: "۵. کمک‌هزینه NAV و تسلیت", d: "خانواده‌های کم‌درآمد می‌توانند برای کمک مصارف دفن به NAV درخواست دهند." }
        ]
      },
      ps: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 بېړنۍ اړیکه – د مرکز د جنازې کمیټه",
        phoneLbl: "ټیلیفون:", emailLbl: "برېښنالیک:",
        cemHead: "🪦 په هارسټاد کې د مسلمانانو هدیره",
        stepsHead: "په ناروې / هارسټاد کې د وفات پر مهال ګام په ګام لارښود",
        btnContact: "✉️ له مرکز سره اړیکه", btnGreetings: "🕊️ د تسلیت پیغامونه",
        steps: [
          { t: "۱. طبي تایید (ډاکټر / 113 / 116 117)", d: "د مړینې تصدیق (Dødsmelding) لپاره له ډاکټر یا 116 117 سره اړیکه ونیسئ او روغتون (UNN Harstad) د اسلامي تدفین څخه خبر کړئ." },
          { t: "۲. د نور کلتوري مرکز د جنازې کمیټې سره اړیکه", d: "د امام، غسل او کفن رضاکارانو او په جومات کې د جنازې لمانځه د وخت اعلان لپاره سمدستي اړیکه ونیسئ." },
          { t: "۳. د جنازې اداره (Begravelsesbyrå)", d: "دا اداره له ښاروالۍ سره رسمي اسناد او انتقال تنظیموي او غسل او کفن په اسلامي طریقه ترسره کېږي." },
          { t: "۴. د مسلمانانو په هدیره کې خښول", d: "د ناروې قانون له مخې هر اوسېدونکی د خپل دین مطابق د وړیا قبر قانوني حق لري." },
          { t: "۵. د NAV مالي مرسته او تسلیت", d: "کم عاید لرونکې کورنۍ کولی شي د تدفین لګښت لپاره له NAV څخه د مرستې غوښتنه وکړي." }
        ]
      },
      so: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 Xiriirka Degdegga ah – Guddiga Janaasada",
        phoneLbl: "Telefoon:", emailLbl: "Iimayl:",
        cemHead: "🪦 Qaybta Qabuuraha Muslimiinta ee Harstad",
        stepsHead: "Tallaabooyinka Aaska Islaamka ee Harstad / Norway",
        btnContact: "✉️ La xiriir Xarunta", btnGreetings: "🕊️ Tacsida",
        steps: [
          { t: "1. Xaqiijinta Dhakhtarka (113 / 116 117)", d: "La xiriir dhakhtarka si loo helo warqadda dhimashada (Dødsmelding), uguna sheeg isbitaalka (UNN Harstad) in la rabo aas Islaami ah." },
          { t: "2. La xiriir Guddiga Janaasada ee Xarunta", d: "Si degdeg ah ula xiriir guddiga si loo diyaariyo mayridda (Ghusl), karfanta (Kafan) iyo salaadda Janaasada." },
          { t: "3. Xafiiska Aaska (Begravelsesbyrå)", d: "Waxay caawiyaan gaadiidka, waraaqaha degmada iyo diyaarinta qabriga." },
          { t: "4. Aaska Qabuuraha Muslimiinta", d: "Sharciga Norway wuxuu siinayaa qof kasta oo deggen degmada xaq qabri bilaash ah oo waafaqsan diintiisa." },
          { badge: "", t: "5. Taageerada NAV & Tacsida", d: "Qoysaska dakhligoodu yar yahay waxay NAV ka codsan karaan taageerada kharashka aaska (Gravferdsstønad)." }
        ]
      },
      tr: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 Acil İletişim – Merkez Cenaze (Janazah) Komitesi",
        phoneLbl: "Telefon:", emailLbl: "E-posta:",
        cemHead: "🪦 Harstad Müslüman Mezarlığı Bölümü",
        stepsHead: "Harstad / Norveç'te Vefat Durumunda Adım Adım Rehber",
        btnContact: "✉️ Merkezle İletişime Geç", btnGreetings: "🕊️ Taziye Kartları",
        steps: [
          { t: "1. Tıbbi Bildirim (Doktor / 113 / 116 117)", d: "Ölüm belgesi (Dødsmelding) için doktoru veya 116 117'yi arayın. Hastaneye (UNN Harstad) İslami defin talebinizi hemen bildirin." },
          { t: "2. Nor Kultursenter Cenaze Komitesi ile İletişim", d: "İmam, gassal (gasl ve kefenleme) gönüllüleri ve camideki cenaze namazı duyurusu için komitemizle iletişime geçin." },
          { t: "3. Cenaze Hizmetleri Bürosu (Begravelsesbyrå)", d: "Resmî belediye işlemleri, nakil ve mezarlık koordinasyonunu sağlar; gasl ve kefenleme İslami usullere göre yapılır." },
          { t: "4. Müslüman Mezarlığına Defin (Gravplassloven)", d: "Norveç yasalarına göre belediyede ikamet eden herkes inancına uygun ücretsiz mezar yeri hakkına sahiptir." },
          { t: "5. NAV Maddi Desteği & Taziye Salonu", d: "Düşük gelirli aileler NAV cenaze yardımına (Gravferdsstønad) başvurabilir. Taziye kabulü için merkez salonu ayarlanabilir." }
        ]
      },
      ku: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 Têkiliya Bilez – Komîteya Cenazeyê ya Navendê",
        phoneLbl: "Telefon:", emailLbl: "E-name:",
        cemHead: "🪦 Beşa Goristana Misilmanan li Harstad",
        stepsHead: "Rêbera Gav bi Gav dema Mirinê li Harstad / Norwêcê",
        btnContact: "✉️ Têkilî bi Navendê re", btnGreetings: "🕊️ Sersaxî",
        steps: [
          { t: "1. Pejirandina Bijîşkî (113 / 116 117)", d: "Bi bijîşk an 116 117 re têkilî daynin ji bo belgeya mirinê (Dødsmelding) û nexweşxaneyê ji veşartina Îslamî agahdar bikin." },
          { t: "2. Têkilî bi Komîteya Cenazeyê ya Nor Kultursenter", d: "Ji bo şûştin (Xusl), kefenkirin û ragihandina nimêja cenazeyê li mizgeftê bi komîteyê re têkilî daynin." },
          { t: "3. Ofîsa Xizmetên Cenazeyê (Begravelsesbyrå)", d: "Karên fermî yên şaredariyê, veguhestin û amadekirina gorê birêve dibe." },
          { t: "4. Veşartin li Goristana Misilmanan", d: "Li gorî qanûna Norwêcê her niştecih mafê goreke belaş li gorî ola xwe heye." },
          { t: "5. Piştgiriya NAV û Sersaxî", d: "Malbatên kêm-dahat dikarin ji NAV alîkariya lêçûna cenazeyê (Gravferdsstønad) bixwazin." }
        ]
      }
    };

    const j = JZ_I18N[currentLang] || JZ_I18N.nb;
    const coord = jz.coordinator || "Nor Kultursenter Harstad – Janazah";
    const phone = jz.phone || "";
    const email = jz.email || "post@norkultursenter.no";
    const cemNote = U.pickLang(jz.cemeteryNote, currentLang);

    const stepsHtml = j.steps.map((st, idx) => `
      <div class="jz-step">
        <span class="jz-num">${idx + 1}</span>
        <div>
          <h5>${U.escapeHtml(st.t)}</h5>
          <p>${U.escapeHtml(st.d)}</p>
        </div>
      </div>`).join("");

    body.innerHTML = `
      <p style="text-align:center;font-weight:800;color:var(--andalus-deep);font-size:1rem;margin:0 0 12px;">${U.escapeHtml(j.ayah)}</p>
      <div class="jz-contact-box">
        <h4>${U.escapeHtml(j.contactHead)}</h4>
        <div style="font-size:0.9rem;line-height:1.7;">
          <div><strong>${U.escapeHtml(coord)}</strong></div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:4px;">
            ${phone ? `<span>${U.escapeHtml(j.phoneLbl)} <a href="tel:${U.escapeHtml(phone)}" dir="ltr" style="direction:ltr;unicode-bidi:isolate;">${U.escapeHtml(phone)}</a></span>` : ""}
            <span>${U.escapeHtml(j.emailLbl)} <a href="mailto:${U.escapeHtml(email)}" dir="ltr">${U.escapeHtml(email)}</a></span>
          </div>
        </div>
      </div>

      ${cemNote ? `
        <div class="alert-box alert-info" style="font-size:0.86rem;line-height:1.65;">
          <strong>${U.escapeHtml(j.cemHead)}:</strong> ${U.escapeHtml(cemNote)}
        </div>` : ""}

      <h4 style="margin:12px 0 10px;color:var(--andalus-deep);">${U.escapeHtml(j.stepsHead)}</h4>
      <div class="jz-steps">${stepsHtml}</div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
        <button type="button" class="btn btn-primary btn-sm" data-modal="modal-contact">${U.escapeHtml(j.btnContact)}</button>
        <button type="button" class="btn btn-outline btn-sm" data-modal="modal-greetings">${U.escapeHtml(j.btnGreetings)}</button>
      </div>
    `;

    const isRtl = document.documentElement.dir === "rtl";
    body.dataset.printHtml = buildPrintLayoutHtml({
      title: stripLeadingEmoji((COMMUNITY_TOOLS_NAV[currentLang] || COMMUNITY_TOOLS_NAV.nb).janazah),
      bodyHtml: `
        <p style="font-weight:800;margin:0 0 8px;">${U.escapeHtml(j.contactHead)}: ${U.escapeHtml(coord)} | <span dir="ltr">${U.escapeHtml(phone)}</span> | <span dir="ltr">${U.escapeHtml(email)}</span></p>
        ${cemNote ? `<p style="font-size:9.2pt;margin:0 0 10px;"><strong>${U.escapeHtml(j.cemHead)}:</strong> ${U.escapeHtml(cemNote)}</p>` : ""}
        ${j.steps.map(st => `<div class="doc-a4-item" style="margin-bottom:9px;font-size:9.5pt;"><strong>${U.escapeHtml(st.t)}</strong><div style="color:#333;margin-top:2px;">${U.escapeHtml(st.d)}</div></div>`).join("")}`,
      directUrl: `${getSiteOriginUrl()}?open=janazah`,
      isRtl
    });
  }

  // =========================================================================
  // 12D. INTERACTIVE ZAKAT & ZAKAT AL-FITR CALCULATOR (NOK)
  // =========================================================================
  let zakatActiveTab = "mal"; // mal | fitr
  let zakatNisabBasis = "gold"; // gold (85g) | silver (595g)
  let zakatFitrPeople = 4;

  function renderZakatModal() {
    const body = document.getElementById("zakat-modal-body");
    if (!body) return;
    const s = S.get().settings || {};
    const goldPerG = Number(s.zakatGoldNok) || 950;
    const silverPerG = Number(s.zakatSilverNok) || 12;
    const fitrPerPerson = Number(s.zakatFitrNok) || 120;

    const ZK_I18N = {
      nb: {
        tabMal: "⚖️ Zakat al-Mal (2,5 %)", tabFitr: "🌾 Zakat al-Fitr",
        nisabBasis: "Nisab-grunnlag:", optGold: "Gull (85 g)", optSilver: "Sølv (595 g)",
        rateLbl: "Pris pr. gram (NOK – kan justeres):", nisabValLbl: "Gjeldende Nisab:",
        cashLbl: "Kontanter & bankinnskudd (NOK)", goldValLbl: "Gull & sølv (markedsverdi i NOK)",
        sharesLbl: "Aksjer, fond & investeringer (NOK)", bizLbl: "Handelsvarer & utestående krav (NOK)",
        debtLbl: "Trekk fra kortsiktig gjeld som forfaller (NOK)",
        netLbl: "Netto zakat-pliktig formue", dueLbl: "Zakat å betale (2,5 %)",
        statusDue: "✅ Over Nisab – Zakat er pliktig (hvis eid i 1 måneår)", statusBelow: "ℹ️ Under Nisab – Ingen Zakat påkrevd",
        payDonateBtn: "💛 Betal via Vipps / Donasjon", resetBtn: "↺ Nullstill",
        fitrIntro: "Zakat al-Fitr er pliktig for hvert medlem av husstanden (voksne og barn) og betales før Id al-Fitr-bønnen.",
        fitrCountLbl: "Antall personer i familien", fitrRateLbl: "Sats pr. person (NOK)", fitrTotalLbl: "Total Zakat al-Fitr å betale",
        noteFx: "Merk: Satsene kan tilpasses fritt etter dagens gullpris eller beløp kunngjort av styret."
      },
      en: {
        tabMal: "⚖️ Zakat al-Mal (2.5%)", tabFitr: "🌾 Zakat al-Fitr",
        nisabBasis: "Nisab Standard:", optGold: "Gold (85g)", optSilver: "Silver (595g)",
        rateLbl: "Price per gram (NOK – editable):", nisabValLbl: "Current Nisab:",
        cashLbl: "Cash & Bank Balances (NOK)", goldValLbl: "Gold & Silver Savings (NOK)",
        sharesLbl: "Shares, Funds & Investments (NOK)", bizLbl: "Business Inventory & Receivables (NOK)",
        debtLbl: "Deduct Immediate Debts Due (NOK)",
        netLbl: "Net Zakatable Wealth", dueLbl: "Zakat Payable (2.5%)",
        statusDue: "✅ Above Nisab – Zakat is Due (if held for 1 lunar year)", statusBelow: "ℹ️ Below Nisab – No Zakat Due",
        payDonateBtn: "💛 Pay via Vipps / Donate", resetBtn: "↺ Reset",
        fitrIntro: "Zakat al-Fitr is obligatory for every member of the household (adults and children) and must be given before the Eid al-Fitr prayer.",
        fitrCountLbl: "Number of Family Members", fitrRateLbl: "Rate per Person (NOK)", fitrTotalLbl: "Total Zakat al-Fitr Due",
        noteFx: "Note: You can adjust the gram price or per-person rate freely according to current market rates."
      },
      ar: {
        tabMal: "⚖️ حاسبة زكاة المال (2.5%)", tabFitr: "🌾 حاسبة زكاة الفطر",
        nisabBasis: "معيار النصاب:", optGold: "الذهب (85 غرام)", optSilver: "الفضة (595 غرام)",
        rateLbl: "سعر الغرام بالكرونة (قابل للتعديل):", nisabValLbl: "قيمة النصاب الحالية:",
        cashLbl: "النقد والأرصدة البنكية (NOK)", goldValLbl: "قيمة الذهب والفضة المدّخرة (NOK)",
        sharesLbl: "الأسهم والصناديق والاستثمارات (NOK)", bizLbl: "عروض التجارة والديون المرجوّة (NOK)",
        debtLbl: "يُخصم: الديون والالتزامات الحالة (NOK)",
        netLbl: "صافي الوعاء الزكوي", dueLbl: "مقدار الزكاة الواجبة (2.5%)",
        statusDue: "✅ بلغ المال النصاب — تجب الزكاة (بشرط مرور حول هجري كامل)", statusBelow: "ℹ️ لم يبلغ المال النصاب — لا تجب فيه زكاة",
        payDonateBtn: "💛 الدفع عبر Vipps / نافذة التبرع", resetBtn: "↺ تصفير الحقول",
        fitrIntro: "زكاة الفطر واجبة عن كل فرد في الأسرة (الكبار والصغار)، والأفضل إخراجها قبل صلاة عيد الفطر لتصل للمستحقين في وقتها.",
        fitrCountLbl: "عدد أفراد الأسرة", fitrRateLbl: "قيمة زكاة الفطر للفرد (NOK)", fitrTotalLbl: "إجمالي زكاة الفطر الواجبة",
        noteFx: "ملاحظة: الأسعار الافتراضية مضبوطة من إدارة المركز ويمكنك تعديلها يدوياً في أي لحظة حسب سعر السوق اليومي."
      },
      ur: {
        tabMal: "⚖️ زکوٰۃ المال (2.5%)", tabFitr: "🌾 صدقہ فطر (زکوٰۃ الفطر)",
        nisabBasis: "نصاب کا معیار:", optGold: "سونا (85 گرام)", optSilver: "چاندی (595 گرام)",
        rateLbl: "فی گرام قیمت (NOK):", nisabValLbl: "موجودہ نصاب:",
        cashLbl: "نقد رقم اور بینک بیلنس (NOK)", goldValLbl: "سونا اور چاندی (NOK)",
        sharesLbl: "شیئرز اور سرمایہ کاری (NOK)", bizLbl: "تجارتی مال اور قابلِ وصول رقوم (NOK)",
        debtLbl: "واجب الادا قرض منہا کریں (NOK)",
        netLbl: "خالص قابلِ زکوٰۃ مال", dueLbl: "واجب الادا زکوٰۃ (2.5%)",
        statusDue: "✅ نصاب مکمل ہے – زکوٰۃ واجب ہے (ایک قمری سال گزرنے پر)", statusBelow: "ℹ️ نصاب سے کم – زکوٰۃ واجب نہیں",
        payDonateBtn: "💛 Vipps / عطیات کے ذریعے ادا کریں", resetBtn: "↺ ری سیٹ",
        fitrIntro: "صدقہ فطر گھر کے ہر فرد (بڑے اور بچے) پر واجب ہے اور نمازِ عید الفطر سے قبل ادا کرنا لازم ہے۔",
        fitrCountLbl: "خاندان کے افراد کی تعداد", fitrRateLbl: "فی فرد رقم (NOK)", fitrTotalLbl: "کل واجب الادا فطرانہ",
        noteFx: "نوٹ: آپ سونے/چاندی یا فطرانہ کی شرح بازار کے مطابق خود بھی تبدیل کر سکتے ہیں۔"
      },
      fa: {
        tabMal: "⚖️ زکات مال (2.5%)", tabFitr: "🌾 زکات فطر (سرسایه)",
        nisabBasis: "معیار نصاب:", optGold: "طلا (۸۵ گرام)", optSilver: "نقره (۵۹۵ گرام)",
        rateLbl: "قیمت فی گرام (NOK):", nisabValLbl: "نصاب فعلی:",
        cashLbl: "پول نقد و پس‌انداز بانکی (NOK)", goldValLbl: "ارزش طلا و نقره (NOK)",
        sharesLbl: "سهام و سرمایه‌گذاری (NOK)", bizLbl: "اموال تجاری و طلب‌ها (NOK)",
        debtLbl: "کسر بدهی‌های واجب‌الادا (NOK)",
        netLbl: "خالص مال مشمول زکات", dueLbl: "زکات واجب (2.5%)",
        statusDue: "✅ به حد نصاب رسیده — زکات واجب است (با گذشت یک سال قمری)", statusBelow: "ℹ️ کمتر از نصاب — زکات واجب نیست",
        payDonateBtn: "💛 پرداخت از طریق Vipps / بخش کمک‌ها", resetBtn: "↺ پاک کردن",
        fitrIntro: "زکات فطر بر هر فرد خانواده (بزرگ و کوچک) واجب است و باید پیش از نماز عید فطر پرداخت شود.",
        fitrCountLbl: "تعداد اعضای خانواده", fitrRateLbl: "مبلغ برای هر نفر (NOK)", fitrTotalLbl: "مجموع زکات فطر",
        noteFx: "نکته: قیمت روز طلا/نقره یا زکات فطر را می‌توانید مطابق بازار دستی تغییر دهید."
      },
      ps: {
        tabMal: "⚖️ د مال زکات (2.5%)", tabFitr: "🌾 صدقة الفطر (سرسایه)",
        nisabBasis: "د نصاب معیار:", optGold: "سره زر (۸۵ ګرامه)", optSilver: "سپین زر (۵۹۵ ګرامه)",
        rateLbl: "د یو ګرام بیه (NOK):", nisabValLbl: "اوسنی نصاب:",
        cashLbl: "نغدې پیسې او بانکي سپما (NOK)", goldValLbl: "د سرو او سپینو زرو ارزښت (NOK)",
        sharesLbl: "اسهام او پانګونه (NOK)", bizLbl: "تجارتي مال او راتلونکې پیسې (NOK)",
        debtLbl: "واجب الادا پورونه منفي کړئ (NOK)",
        netLbl: "خالص زکاتي شتمني", dueLbl: "واجب زکات (2.5%)",
        statusDue: "✅ نصاب بشپړ دی — زکات واجب دی (که یو قمري کال تېر شوی وي)", statusBelow: "ℹ️ له نصاب کم دی — زکات نشته",
        payDonateBtn: "💛 د Vipps / مرستو له لارې ورکړه", resetBtn: "↺ بیا تنظیم",
        fitrIntro: "سرسایه (صدقة الفطر) د کورنۍ پر هر غړي (لوی او کوچني) واجب ده او د کوچني اختر له لمانځه مخکې ورکول کېږي.",
        fitrCountLbl: "د کورنۍ د غړو شمېر", fitrRateLbl: "د هر کس اندازه (NOK)", fitrTotalLbl: "ټوله واجب سرسایه",
        noteFx: "یادونه: تاسو کولی شئ د سرو زرو یا سرسایې بیه د بازار مطابق پخپله بدله کړئ."
      },
      so: {
        tabMal: "⚖️ Zakaatul Maal (2.5%)", tabFitr: "🌾 Zakaatul Fidriga",
        nisabBasis: "Heerka Nisaabka:", optGold: "Dahab (85g)", optSilver: "Qalin (595g)",
        rateLbl: "Qiimaha garaamkiiba (NOK):", nisabValLbl: "Nisaabka hadda:",
        cashLbl: "Lacagta caddaanka & bangiga (NOK)", goldValLbl: "Dahab & Qalin (NOK)",
        sharesLbl: "Saamiyada & maalgashiga (NOK)", bizLbl: "Badeecad ganacsi (NOK)",
        debtLbl: "Ka jar deynta degdegga ah (NOK)",
        netLbl: "Hantida saafida ah", dueLbl: "Zakada waajibka ah (2.5%)",
        statusDue: "✅ Waa gaaray Nisaabka – Zako ayaa ku waajibtay", statusBelow: "ℹ️ Kama gaarin Nisaabka – Zako kuma waajibin",
        payDonateBtn: "💛 Ku bixi Vipps / Tabaruc", resetBtn: "↺ Nadiifi",
        fitrIntro: "Zakaatul Fidrigu waxay ku waajibtay qof kasta oo qoyska ka mid ah waxaana la bixiyaa ka hor salaadda Ciidda.",
        fitrCountLbl: "Tirada xubnaha qoyska", fitrRateLbl: "Qofkiiba (NOK)", fitrTotalLbl: "Wadarta Zakaatul Fidriga",
        noteFx: "Ogeysiis: Waad beddeli kartaa qiimaha garaamka ama qofkiiba."
      },
      tr: {
        tabMal: "⚖️ Zekât Hesaplama (%2,5)", tabFitr: "🌾 Fitre (Fıtır Sadakası)",
        nisabBasis: "Nisap Ölçütü:", optGold: "Altın (85 gr)", optSilver: "Gümüş (595 gr)",
        rateLbl: "Gram fiyatı (NOK – düzenlenebilir):", nisabValLbl: "Güncel Nisap:",
        cashLbl: "Nakit & Banka Birikimleri (NOK)", goldValLbl: "Altın & Gümüş Değeri (NOK)",
        sharesLbl: "Hisse, Fon & Yatırımlar (NOK)", bizLbl: "Ticari Mal & Alacaklar (NOK)",
        debtLbl: "Vadesi Gelen Borçları Düş (NOK)",
        netLbl: "Net Zekâta Tabi Varlık", dueLbl: "Ödenecek Zekât (%2,5)",
        statusDue: "✅ Nisap Üzerinde – Zekât Gereklidir (1 kamerî yıl elde tutulduysa)", statusBelow: "ℹ️ Nisap Altında – Zekât Gerekmez",
        payDonateBtn: "💛 Vipps / Bağış ile Öde", resetBtn: "↺ Sıfırla",
        fitrIntro: "Fitre (Fıtır Sadakası) hanedeki her birey için gereklidir ve Ramazan Bayramı namazından önce verilmesi gerekir.",
        fitrCountLbl: "Aile Bireyi Sayısı", fitrRateLbl: "Kişi Başı Fitre (NOK)", fitrTotalLbl: "Toplam Ödenecek Fitre",
        noteFx: "Not: Gram fiyatını veya kişi başı fitre tutarını güncel piyasa değerine göre değiştirebilirsiniz."
      },
      ku: {
        tabMal: "⚖️ Zekata Malê (2.5%)", tabFitr: "🌾 Zekata Fitrê",
        nisabBasis: "Pîvana Nîsabê:", optGold: "Zêr (85g)", optSilver: "Zîv (595g)",
        rateLbl: "Bihayê gramê (NOK):", nisabValLbl: "Nîsaba Niha:",
        cashLbl: "Pereyê dest û bankê (NOK)", goldValLbl: "Zêr û zîv (NOK)",
        sharesLbl: "Pişk û veberhênan (NOK)", bizLbl: "Malê bazirganiyê (NOK)",
        debtLbl: "Deynên niha jê derxe (NOK)",
        netLbl: "Sermayeya safî", dueLbl: "Zekata pêwîst (2.5%)",
        statusDue: "✅ Gihîştiye Nîsabê – Zekat pêwîst e", statusBelow: "ℹ️ Li jêr Nîsabê ye – Zekat ne pêwîst e",
        payDonateBtn: "💛 Bi Vipps / Bexşê Bide", resetBtn: "↺ Sifir bike",
        fitrIntro: "Zekata Fitrê li ser her endamê malbatê pêwîst e û berî nimêja Cejnê tê dayîn.",
        fitrCountLbl: "Hejmara endamên malbatê", fitrRateLbl: "Ji bo her kesî (NOK)", fitrTotalLbl: "Tevahiya Zekata Fitrê",
        noteFx: "Têbînî: Hûn dikarin nirxa gramê an fitrê bi destî biguherînin."
      }
    };
    const z = ZK_I18N[currentLang] || ZK_I18N.nb;

    const tabsHtml = `
      <div class="admin-tabs">
        <button type="button" class="admin-tab-btn ${zakatActiveTab === "mal" ? "active" : ""}" data-zk-tab="mal">${U.escapeHtml(z.tabMal)}</button>
        <button type="button" class="admin-tab-btn ${zakatActiveTab === "fitr" ? "active" : ""}" data-zk-tab="fitr">${U.escapeHtml(z.tabFitr)}</button>
      </div>`;

    if (zakatActiveTab === "mal") {
      const defRate = zakatNisabBasis === "silver" ? silverPerG : goldPerG;
      const grams = zakatNisabBasis === "silver" ? 595 : 85;
      body.innerHTML = `
        ${tabsHtml}
        <div class="zk-nisab-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${U.escapeHtml(z.nisabBasis)}</strong>
            <label style="cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              <input type="radio" name="zk-basis" value="gold" ${zakatNisabBasis === "gold" ? "checked" : ""} /> ${U.escapeHtml(z.optGold)}
            </label>
            <label style="cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              <input type="radio" name="zk-basis" value="silver" ${zakatNisabBasis === "silver" ? "checked" : ""} /> ${U.escapeHtml(z.optSilver)}
            </label>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <label for="zk-gram-rate" style="font-weight:700;">${U.escapeHtml(z.rateLbl)}</label>
            <input type="number" id="zk-gram-rate" class="form-control" style="width:92px;padding:4px 8px;" min="1" step="0.5" value="${defRate}" />
            <span style="font-weight:800;color:var(--andalus-deep);">${U.escapeHtml(z.nisabValLbl)} <strong id="zk-nisab-val" dir="ltr">${formatNokNum(grams * defRate)} NOK</strong></span>
          </div>
        </div>

        <div class="form-grid-2">
          <div class="form-group"><label for="zk-cash">${U.escapeHtml(z.cashLbl)}</label><input type="number" id="zk-cash" class="form-control zk-inp" min="0" step="100" placeholder="0" /></div>
          <div class="form-group"><label for="zk-gold">${U.escapeHtml(z.goldValLbl)}</label><input type="number" id="zk-gold" class="form-control zk-inp" min="0" step="100" placeholder="0" /></div>
          <div class="form-group"><label for="zk-shares">${U.escapeHtml(z.sharesLbl)}</label><input type="number" id="zk-shares" class="form-control zk-inp" min="0" step="100" placeholder="0" /></div>
          <div class="form-group"><label for="zk-biz">${U.escapeHtml(z.bizLbl)}</label><input type="number" id="zk-biz" class="form-control zk-inp" min="0" step="100" placeholder="0" /></div>
          <div class="form-group" style="grid-column:1/-1;"><label for="zk-debt" style="color:#991b1b;">${U.escapeHtml(z.debtLbl)}</label><input type="number" id="zk-debt" class="form-control zk-inp" min="0" step="100" placeholder="0" /></div>
        </div>

        <div class="zk-result-box">
          <div class="zk-result-grid">
            <div class="zk-stat">
              <span class="zk-stat-lbl">${U.escapeHtml(z.netLbl)}</span>
              <span class="zk-stat-val" id="zk-net-out">0 NOK</span>
            </div>
            <div class="zk-stat">
              <span class="zk-stat-lbl">${U.escapeHtml(z.dueLbl)}</span>
              <span class="zk-stat-val" id="zk-due-out" style="font-size:1.35rem;color:#fde68a;">0 NOK</span>
            </div>
          </div>
          <div id="zk-status-line" style="font-size:0.86rem;font-weight:700;margin-bottom:12px;color:#cbd5e1;">${U.escapeHtml(z.statusBelow)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-gold btn-sm" id="zk-mal-pay-btn">${U.escapeHtml(z.payDonateBtn)}</button>
            <button type="button" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.35);" id="zk-copy-btn" data-copy-val="0 NOK">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            <button type="button" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.35);" id="zk-reset-btn">${U.escapeHtml(z.resetBtn)}</button>
          </div>
        </div>
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">${U.escapeHtml(z.noteFx)}</p>
      `;

      const recalcMal = () => {
        const rate = Math.max(1, Number(document.getElementById("zk-gram-rate").value) || defRate);
        const nisab = grams * rate;
        const cash = Math.max(0, Number(document.getElementById("zk-cash").value) || 0);
        const gVal = Math.max(0, Number(document.getElementById("zk-gold").value) || 0);
        const sh = Math.max(0, Number(document.getElementById("zk-shares").value) || 0);
        const bz = Math.max(0, Number(document.getElementById("zk-biz").value) || 0);
        const db = Math.max(0, Number(document.getElementById("zk-debt").value) || 0);
        const net = Math.max(0, cash + gVal + sh + bz - db);
        const due = net >= nisab ? Math.round(net * 0.025) : 0;

        document.getElementById("zk-nisab-val").textContent = `${formatNokNum(nisab)} NOK`;
        document.getElementById("zk-net-out").textContent = `${formatNokNum(net)} NOK`;
        document.getElementById("zk-due-out").textContent = `${formatNokNum(due)} NOK`;
        const stLine = document.getElementById("zk-status-line");
        if (stLine) {
          stLine.textContent = net >= nisab ? z.statusDue : z.statusBelow;
          stLine.style.color = net >= nisab ? "#a7f3d0" : "#cbd5e1";
        }
        const cpBtn = document.getElementById("zk-copy-btn");
        if (cpBtn) cpBtn.dataset.copyVal = `${z.tabMal} | ${z.netLbl}: ${formatNokNum(net)} NOK | ${z.dueLbl}: ${formatNokNum(due)} NOK`;
        const payBtn = document.getElementById("zk-mal-pay-btn");
        if (payBtn) payBtn.dataset.zkAmt = String(due);
      };

      body.querySelectorAll('input[name="zk-basis"]').forEach(r => r.addEventListener("change", () => {
        zakatNisabBasis = r.value;
        renderZakatModal();
      }));
      body.querySelectorAll(".zk-inp, #zk-gram-rate").forEach(inp => inp.addEventListener("input", recalcMal));
      document.getElementById("zk-reset-btn").addEventListener("click", () => {
        body.querySelectorAll(".zk-inp").forEach(i => { i.value = ""; });
        recalcMal();
      });
      document.getElementById("zk-mal-pay-btn")?.addEventListener("click", (ev) => {
        const amt = Math.max(0, parseInt(ev.currentTarget.dataset.zkAmt || "0", 10) || 0);
        zakatDonatePrefill = amt > 0 ? { amountNok: amt, kind: "mal" } : null;
        if (amt >= 20) recurringAmount = amt;
        donateActiveTab = "onetime";
        closeModal(document.getElementById("modal-zakat"));
        openModal("modal-donate");
      });
      recalcMal();
    } else {
      body.innerHTML = `
        ${tabsHtml}
        <div class="alert-box alert-info" style="font-size:0.87rem;">🌾 ${U.escapeHtml(z.fitrIntro)}</div>
        <div class="form-grid-2" style="align-items:end;">
          <div class="form-group">
            <label for="zk-fitr-count">${U.escapeHtml(z.fitrCountLbl)}</label>
            <div class="zk-fitr-stepper">
              <button type="button" id="zk-fitr-dec" aria-label="-">−</button>
              <input type="number" id="zk-fitr-count" class="form-control" style="width:90px;text-align:center;font-weight:800;" min="1" max="50" value="${zakatFitrPeople}" />
              <button type="button" id="zk-fitr-inc" aria-label="+">+</button>
            </div>
          </div>
          <div class="form-group">
            <label for="zk-fitr-rate">${U.escapeHtml(z.fitrRateLbl)}</label>
            <input type="number" id="zk-fitr-rate" class="form-control" min="10" step="5" value="${fitrPerPerson}" />
          </div>
        </div>

        <div class="zk-result-box">
          <div class="zk-result-grid">
            <div class="zk-stat">
              <span class="zk-stat-lbl">${U.escapeHtml(z.fitrTotalLbl)}</span>
              <span class="zk-stat-val" id="zk-fitr-total" style="font-size:1.45rem;color:#fde68a;">${formatNokNum(zakatFitrPeople * fitrPerPerson)} NOK</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-gold btn-sm" id="zk-fitr-pay-btn" data-zk-amt="${zakatFitrPeople * fitrPerPerson}">${U.escapeHtml(z.payDonateBtn)}</button>
            <button type="button" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.35);" id="zk-fitr-copy" data-copy-val="${zakatFitrPeople * fitrPerPerson} NOK">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
          </div>
        </div>
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">${U.escapeHtml(z.noteFx)}</p>
      `;

      const recalcFitr = () => {
        const cntEl = document.getElementById("zk-fitr-count");
        const rateEl = document.getElementById("zk-fitr-rate");
        zakatFitrPeople = Math.max(1, Math.min(50, parseInt(cntEl.value, 10) || 1));
        const rate = Math.max(10, Number(rateEl.value) || fitrPerPerson);
        const total = Math.round(zakatFitrPeople * rate);
        document.getElementById("zk-fitr-total").textContent = `${formatNokNum(total)} NOK`;
        const cp = document.getElementById("zk-fitr-copy");
        if (cp) cp.dataset.copyVal = `${z.tabFitr} (${zakatFitrPeople} × ${rate} NOK) = ${formatNokNum(total)} NOK`;
        const payBtn = document.getElementById("zk-fitr-pay-btn");
        if (payBtn) payBtn.dataset.zkAmt = String(total);
      };

      document.getElementById("zk-fitr-dec").addEventListener("click", () => {
        const cntEl = document.getElementById("zk-fitr-count");
        cntEl.value = Math.max(1, (parseInt(cntEl.value, 10) || 1) - 1);
        recalcFitr();
      });
      document.getElementById("zk-fitr-inc").addEventListener("click", () => {
        const cntEl = document.getElementById("zk-fitr-count");
        cntEl.value = Math.min(50, (parseInt(cntEl.value, 10) || 1) + 1);
        recalcFitr();
      });
      document.getElementById("zk-fitr-count").addEventListener("input", recalcFitr);
      document.getElementById("zk-fitr-rate").addEventListener("input", recalcFitr);
      document.getElementById("zk-fitr-pay-btn")?.addEventListener("click", (ev) => {
        const amt = Math.max(0, parseInt(ev.currentTarget.dataset.zkAmt || "0", 10) || 0);
        zakatDonatePrefill = amt > 0 ? { amountNok: amt, kind: "fitr" } : null;
        if (amt >= 20) recurringAmount = amt;
        donateActiveTab = "onetime";
        closeModal(document.getElementById("modal-zakat"));
        openModal("modal-donate");
      });
    }
  }

  function renderPrivacyModal() {
    const body = document.getElementById("privacy-modal-body");
    if (!body) return;
    body.innerHTML = safeHtml((window.NKS_PRIVACY_HTML && window.NKS_PRIVACY_HTML[currentLang]) || (window.NKS_PRIVACY_HTML && window.NKS_PRIVACY_HTML.nb) || "");
  }

  function renderSitemapModal() {
    const body = document.getElementById("sitemap-modal-body");
    if (!body) return;
    const visSm = (S.get().visibility) || {};
    const svSm = visSm.services || {};
    const links = [
      ["modal-quran-reader", "__quranBook__", "images/icon-quran-book.png?v=11.54", svSm.quranReader !== false],
      ["modal-quran-school", "ddQuranSchool", "images/icon-quran-book.png?v=11.54", svSm.quranSchool !== false],
      ["modal-mosque", "ddMosque", "images/icon-mosque.png?v=11.54", svSm.mosque !== false],
      ["modal-gallery", "ddGallery", "images/icon-gallery.png?v=11.54", svSm.gallery !== false],
      ["modal-board", "ddBoard", "images/icon-member.png?v=11.54", svSm.board !== false],
      ["modal-about", "ddAbout", "images/icon-about.png?v=11.54", svSm.about !== false],
      ["__open_archive__", "__annualArchive__", "images/icon-bylaws.png?v=11.54", visSm.annualArchive !== false],
      ["modal-bylaws", "ddBylaws", "images/icon-bylaws.png?v=11.54", svSm.bylaws !== false],
      ["modal-membership", "navMember", "images/icon-member.png?v=11.54", svSm.membership !== false],
      ["modal-donate", "btnDonate", "images/icon-vipps.png?v=11.54", svSm.donate !== false],
      ["modal-news-archive", "navNews", "images/icon-about.png?v=11.54", visSm.news !== false],
      ["modal-monthly-plan", "monthlyPlanBtn", "images/icon-calendar.png?v=11.54", visSm.prayerMonthlyBtn !== false],
      ["modal-holidays", "__holidays__", "images/icon-calendar.png?v=11.54", visSm.prayerHolidayBar !== false],
      ["modal-encyclopedia", "__encyclopedia__", "images/icon-encyclopedia.png?v=11.54", svSm.encyclopedia !== false],
      ["modal-deals", "__deals__", "images/icon-deals.png?v=11.54", svSm.deals !== false],
      ["modal-fuel", "__fuel__", "images/icon-fuel.png?v=11.54", visSm.fuelPrices !== false],
      ["modal-harstad-guide", "__harstadGuide__", "images/icon-harstad-guide.png?v=11.54", svSm.harstadGuide !== false],
      ["modal-janazah", "__janazah__", "images/icon-janazah.png?v=11.54", svSm.janazah !== false],
      ["modal-zakat", "__zakat__", "images/icon-zakat.png?v=11.54", svSm.zakat !== false],
      ["modal-privacy", "footerPrivacy", "images/icon-bylaws.png?v=11.54", svSm.privacy !== false],
      ["modal-contact", "navContact", "images/icon-contact.png?v=11.54", svSm.contact !== false]
    ].filter(x => x[3]);

    const getSitemapLabel = (key) => {
      if (key === "__quranBook__") return stripLeadingEmoji(getQuranUi().iconLabel);
      if (key === "__holidays__") return stripLeadingEmoji((HOLIDAYS_UI[currentLang] || HOLIDAYS_UI.nb).modalTitle);
      if (key === "__encyclopedia__") return stripLeadingEmoji((window.NKS_ENCYCLOPEDIA_UI && (window.NKS_ENCYCLOPEDIA_UI[currentLang] || window.NKS_ENCYCLOPEDIA_UI.nb).modalTitle) || "Islamsk leksikon");
      if (key === "__deals__") return stripLeadingEmoji(getDealsUi().modalTitle);
      if (key === "__fuel__") return stripLeadingEmoji(getFuelUi().modalTitle);
      if (key === "__harstadGuide__") return (COMMUNITY_TOOLS_NAV[currentLang] || COMMUNITY_TOOLS_NAV.nb).guide;
      if (key === "__janazah__") return (COMMUNITY_TOOLS_NAV[currentLang] || COMMUNITY_TOOLS_NAV.nb).janazah;
      if (key === "__zakat__") return (COMMUNITY_TOOLS_NAV[currentLang] || COMMUNITY_TOOLS_NAV.nb).zakat;
      if (key === "__annualArchive__") return (ANNUAL_ARCHIVE_UI[currentLang] || ANNUAL_ARCHIVE_UI.nb).footerLbl;
      return U.tMain(key);
    };

    body.innerHTML = `
      <div class="board-grid">
        ${links.map(([mid, key, ico]) => `
          <button type="button" class="btn btn-outline" style="justify-content:flex-start;gap:10px;align-items:center;" ${mid === "__open_archive__" ? 'data-open-about-archive="1"' : `data-modal="${mid}"`}>
            <img src="${safeImg(ico, "images/icon-about.png?v=11.54")}" class="sm-ico" width="20" height="20" alt="" />
            <span>${U.escapeHtml(getSitemapLabel(key))}</span>
          </button>
        `).join("")}
      </div>`;
  }
  let contactActiveTab = "message"; // "message" | "help" | "suggestion"

  function detectContactTextLang(text, uiLang) {
    const s = String(text || "");
    if (/[؀-ۿ]/.test(s)) {
      if (uiLang === "ps" || /[ټډړڼځڅښږېۍ]/.test(s)) return "ps";
      if (uiLang === "ur" || /[ٹڈڑںےھ]/.test(s)) return "ur";
      if (uiLang === "fa" || /[پچژگ]/.test(s)) return "fa";
      return "ar";
    }
    if (uiLang && !isRtlLangCode(uiLang)) return uiLang;
    if (/[æøåÆØÅ]|(og|er|til|med|for|som|hei|takk|forslag|hjelp)/i.test(s)) return "nb";
    if (/[ğışçĞİŞÇ]/.test(s)) return "tr";
    return "en";
  }

  async function translateFieldForContact(text, srcLang, targetLang) {
    const clean = String(text || "").trim();
    if (!clean || srcLang === targetLang) return clean;
    if (U && typeof U.translateOneLang === "function") {
      try {
        const res = await U.translateOneLang(clean, srcLang, targetLang);
        if (res && res.text && res.text.trim()) return res.text.trim();
      } catch {}
    }
    return clean;
  }

  async function dispatchBilingualContactEmail(opts) {
    const {
      deptKey, deptTagNb, deptTagAr, fullName, phone, email, topic, titleLine, message,
      fbEl, submitBtn, ct
    } = opts;

    const s = S.get().settings || {};
    const cEmails = s.contactEmails || {};
    const cleanDeptEmail = (val, fb) => {
      const v = String(val || "").trim();
      if (!v || (String(v || "").trim().toLowerCase() === ("med" + "ia@norkultursenter.no"))) return fb;
      return v;
    };
    const toEmail = (
      deptKey === "help" ? cleanDeptEmail(cEmails.help, "sosialt@norkultursenter.no")
      : (deptKey === "suggestions" ? cleanDeptEmail(cEmails.suggestions, "styre@norkultursenter.no")
      : (deptKey === "membership" ? cleanDeptEmail(cEmails.membership, "medlem@norkultursenter.no")
      : cleanDeptEmail(cEmails.general, "post@norkultursenter.no")))
    );
    const webhookUrl = (cEmails.webhookUrl || "").trim();

    const origBtnHtml = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = ct.translatingSend;
    }
    fbEl.className = "alert-box alert-info";
    fbEl.style.display = "block";
    fbEl.textContent = ct.translatingSend;

    try {
      const detectedLang = detectContactTextLang(`${titleLine || ""} ${message || ""}`, currentLang);
      const topicSrcLang = currentLang;

      // Always generate BOTH Norwegian (nb) AND Arabic (ar) versions for every incoming message
      const [topicNb, topicAr, titleNb, titleAr, msgNb, msgAr] = await Promise.all([
        translateFieldForContact(topic, topicSrcLang, "nb"),
        translateFieldForContact(topic, topicSrcLang, "ar"),
        titleLine ? translateFieldForContact(titleLine, detectedLang, "nb") : Promise.resolve(""),
        titleLine ? translateFieldForContact(titleLine, detectedLang, "ar") : Promise.resolve(""),
        translateFieldForContact(message, detectedLang, "nb"),
        translateFieldForContact(message, detectedLang, "ar")
      ]);

      const todayIso = getTodayHarstadISO();
      const refId = `NKS-${todayIso.slice(0, 4)}-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const refLblMap = {
        nb: "Referansenummer:",
        en: "Reference ID:",
        ar: "الرقم المرجعي للمتابعة:",
        so: "Lambarka Tixraaca:",
        tr: "Takip Numarası:",
        ku: "Jimareya Şopandinê:",
        ur: "ریفرنس نمبر:",
        fa: "شماره پیگیری:",
        ps: "د تعقیب شمېره:"
      };
      const refLbl = refLblMap[currentLang] || refLblMap.nb;
      const lines = [
        `[${deptTagNb} / ${deptTagAr}] (${refId})`,
        `Referanse / الرقم المرجعي: ${refId}`,
        `Dato / التاريخ: ${todayIso}`,
        `Navn / الاسم الكامل: ${fullName}`,
        `Telefon / رقم الهاتف: ${phone}`,
        `E-post / البريد الإلكتروني: ${email}`,
        `Opprinnelig språk / لغة الإرسال الأصلية: ${detectedLang.toUpperCase()} (UI: ${currentLang.toUpperCase()})`,
        "",
        "========== NORSK (النسخة النرويجية) ==========",
        `Tema / Kategori: ${topicNb}`,
        ...(titleNb ? [`Tittel: ${titleNb}`] : []),
        msgNb,
        "",
        "========== العربية (النسخة العربية) ==========",
        `الموضوع / القسم: ${topicAr}`,
        ...(titleAr ? [`العنوان: ${titleAr}`] : []),
        msgAr
      ];

      // If originally written in a language other than Norwegian or Arabic (en, ur, so, tr, ku), also include verbatim original
      if (detectedLang !== "nb" && detectedLang !== "ar") {
        lines.push(
          "",
          `========== ORIGINAL (${detectedLang.toUpperCase()}) ==========`,
          `Topic: ${topic}`,
          ...(titleLine ? [`Title: ${titleLine}`] : []),
          message
        );
      }

      const bodyText = lines.join("\n");
      const mailSubject = `[${refId}] [${deptTagNb} / ${deptTagAr}] ${titleNb || topicNb} — ${fullName}`;
      const mailtoHref = `mailto:${encodeURIComponent(toEmail)}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(bodyText)}`;

      let sentViaWebhook = false;
      if (webhookUrl && U.isSafeHttpsUrl && U.isSafeHttpsUrl(webhookUrl)) {
        try {
          const r = await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              refId,
              department: deptKey,
              website_hp: "",
              subject: mailSubject,
              body: bodyText,
              sender: { fullName, phone, email },
              originalLang: detectedLang,
              norwegian: { topic: topicNb, title: titleNb, message: msgNb },
              arabic: { topic: topicAr, title: titleAr, message: msgAr }
            })
          });
          if (r.ok) sentViaWebhook = true;
        } catch {}
      }

      fbEl.className = "alert-box alert-success";
      fbEl.style.display = "block";
      const confirmMsg = sentViaWebhook ? ct.sentDirectOk : ct.sentOk;
      fbEl.innerHTML = `
        <div>✅ ${U.escapeHtml(confirmMsg)}</div>
        <div class="ct-ref-badge"><span>${U.escapeHtml(refLbl)}</span> <strong dir="ltr">${U.escapeHtml(refId)}</strong></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0;">
          ${sentViaWebhook ? "" : `<a href="${U.escapeHtml(mailtoHref)}" class="btn btn-primary btn-sm">✉️ ${U.escapeHtml(ct.openMailBtn)}</a>`}
          <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(bodyText)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
        </div>
        <pre style="white-space:pre-wrap;margin:6px 0 0;font-size:0.79rem;background:#fff;padding:8px;border-radius:6px;border:1px solid #b7e4c7;max-height:220px;overflow:auto;">${U.escapeHtml(bodyText)}</pre>
      `;

      if (typeof window.NKS_TOAST === "function") {
        window.NKS_TOAST(`✅ ${confirmMsg} (${refId})`, "success", 5500);
      }
      if (!sentViaWebhook) {
        window.location.href = mailtoHref;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnHtml;
      }
    }
  }

  function renderContactModal() {
    const body = document.getElementById("contact-modal-body");
    if (!body) return;

    const C_TXT = {
      nb: {
        tabMsg: "✉️ Kontakt oss",
        tabHelp: "🤝 Be om hjelp",
        tabSug: "💡 Send ditt forslag",
        allReqNote: "Alle felt merket med (*) er obligatoriske. Meldinger sendes automatisk med både norsk og arabisk versjon til riktig avdeling.",
        fullName: "Fullt navn (fornavn og etternavn) *",
        fullNamePh: "Skriv inn hele navnet ditt",
        phone: "Telefonnummer *",
        phonePh: "+47 XXX XX XXX",
        email: "E-postadresse *",
        emailPh: "navn@eksempel.no",
        subject: "Emne / Tema *",
        choosePh: "-- Velg fra listen --",
        subOpts: ["Generell henvendelse", "Koranskolen & påmelding", "Medlemskap", "Skole- eller nabobesøk i moskeen", "Frivillig arbeid / Dugnad", "Annet"],
        msgLbl: "Melding *",
        msgPh: "Skriv din melding her...",
        sendMsgBtn: "Send melding til senteret",
        helpNote: "Alle forespørsler om hjelp behandles strengt konfidensielt av senterets sosialkomité og ledelse.",
        helpType: "Type hjelp du trenger *",
        helpOpts: ["Sosial eller økonomisk bistand (Zakaat / Nødhjelp)", "Religiøs eller familieveiledning", "Praktisk hjelp, språkhjelp eller ny i Harstad", "Begravelseshjelp (Janazah)", "Annen støtte"],
        helpDesc: "Beskriv behovet ditt *",
        helpPh: "Forklar kort hvordan vi kan hjelpe deg...",
        sendHelpBtn: "Send hjelpeforespørsel (konfidensielt)",
        sugNote: "Er du medlem i Nor Kultursenter Harstad? Del dine ideer og forslag for å utvikle senteret, aktivitetene, Koranskolen eller nettstedet. Alle felt er obligatoriske.",
        sugArea: "Område for forslaget *",
        sugOpts: ["Moskeen & fasiliteter", "Koranskolen & barn/ungdom", "Kulturelle & sosiale aktiviteter", "Kvinne- og familieprogrammer", "Nettsted & digitale tjenester", "Generell forbedring / Annet"],
        sugTitle: "Kort tittel på forslaget *",
        sugTitlePh: "F.eks. Helgeaktivitet for familier...",
        sugDesc: "Beskriv forslaget ditt i detalj *",
        sugDescPh: "Forklar ideen din og hvordan den kan gagne fellesskapet...",
        sendSugBtn: "Send forslag til styret",
        translatingSend: "⏳ Oversetter meldingen til norsk & arabisk og klargjør e-post...",
        openMailBtn: "Åpne i e-postprogram",
        errAllRequired: "Alle felt er obligatoriske. Vennligst fyll ut samtlige felt før innsending.",
        errFullName: "Vennligst skriv inn både fornavn og etternavn (fullt navn).",
        errPhone: "Vennligst oppgi et gyldig telefonnummer (minst 8 siffer).",
        errEmail: "Vennligst oppgi en gyldig e-postadresse.",
        sentOk: "Forespørselen er klargjort på både norsk og arabisk for utsending til riktig avdeling.",
        sentDirectOk: "Forespørselen er sendt på både norsk og arabisk til riktig avdeling."
      },
      en: {
        tabMsg: "✉️ Contact Us",
        tabHelp: "🤝 Request Help",
        tabSug: "💡 Send Your Suggestion",
        allReqNote: "All fields marked with (*) are mandatory. Messages are automatically translated into BOTH Norwegian and Arabic before routing to the department email.",
        fullName: "Full Name (First & Last Name) *",
        fullNamePh: "Enter your full name",
        phone: "Phone Number *",
        phonePh: "+47 XXX XX XXX",
        email: "Email Address *",
        emailPh: "name@example.com",
        subject: "Subject / Topic *",
        choosePh: "-- Select an option --",
        subOpts: ["General Inquiry", "Quran School & Enrollment", "Membership", "Mosque Visit / School Tour", "Volunteering", "Other"],
        msgLbl: "Message *",
        msgPh: "Write your message here...",
        sendMsgBtn: "Send Message to the Center",
        helpNote: "All requests for assistance are handled strictly confidentially by the center's Social Committee and leadership.",
        helpType: "Type of Assistance Needed *",
        helpOpts: ["Social or Financial Aid (Zakaat / Relief)", "Religious or Family Counseling", "Practical / Language Support / New in Harstad", "Funeral Assistance (Janazah)", "Other Support"],
        helpDesc: "Describe how we can help *",
        helpPh: "Briefly describe your situation and how we can assist...",
        sendHelpBtn: "Submit Confidential Help Request",
        sugNote: "For members of Nor Kultursenter Harstad: share your ideas and suggestions to improve our mosque, Quran school, community activities, or website. Every field is mandatory.",
        sugArea: "Suggestion Area *",
        sugOpts: ["Mosque & Facilities", "Quran School & Youth", "Cultural & Social Activities", "Women & Family Programs", "Website & Digital Services", "General Improvement / Other"],
        sugTitle: "Suggestion Title *",
        sugTitlePh: "e.g., Weekend family outdoor activity...",
        sugDesc: "Detailed Suggestion *",
        sugDescPh: "Describe your suggestion and how it benefits the community...",
        sendSugBtn: "Submit Member Suggestion",
        translatingSend: "⏳ Translating your message into Norwegian & Arabic...",
        openMailBtn: "Open Email App",
        errAllRequired: "All fields are mandatory. Please complete every field before submitting.",
        errFullName: "Please enter your full name (both first and last name).",
        errPhone: "Please enter a valid phone number (at least 8 digits).",
        errEmail: "Please enter a valid email address.",
        sentOk: "Your message has been prepared in BOTH Norwegian & Arabic for the relevant department.",
        sentDirectOk: "Your message has been delivered in BOTH Norwegian & Arabic to the relevant department."
      },
      ar: {
        tabMsg: "✉️ راسلنا",
        tabHelp: "🤝 طلب المساعدة",
        tabSug: "💡 أرسل مقترحك",
        allReqNote: "جميع الخانات المشار إليها بعلامة (*) إجبارية التعبئة. تُترجم جميع الرسائل تلقائياً وتُرسل بالنرويجية والعربية معاً إلى البريد المخصص لكل قسم.",
        fullName: "الاسم الكامل (الاسم الأول واسم العائلة) *",
        fullNamePh: "أدخل اسمك الكامل",
        phone: "رقم الهاتف *",
        phonePh: "+47 XXX XX XXX",
        email: "البريد الإلكتروني *",
        emailPh: "example@email.com",
        subject: "موضوع الرسالة *",
        choosePh: "-- اختر من القائمة --",
        subOpts: ["استفسار عام", "مدرسة القرآن الكريم والتسجيل", "شؤون العضوية", "تنسيق زيارة للمسجد أو المدارس", "التطوع والمشاركة في الأنشطة", "أخرى"],
        msgLbl: "نص الرسالة *",
        msgPh: "اكتب رسالتك هنا...",
        sendMsgBtn: "إرسال الرسالة إلى المركز",
        helpNote: "تُعامل جميع طلبات المساعدة بسرّية وخصوصية تامة من قِبل اللجنة الاجتماعية وإدارة المركز.",
        helpType: "نوع المساعدة المطلوبة *",
        helpOpts: ["مساعدة اجتماعية أو مالية (صندوق الزكاة / التكافل)", "استشارة دينية أو أسرية", "مساعدة عملية أو لغوية أو استقبال أسر جديدة في هارستاد", "خدمات الجنائز والدفن", "مساعدة أخرى"],
        helpDesc: "تفاصيل طلب المساعدة *",
        helpPh: "اشرح باختصار كيف يمكننا مساعدتك...",
        sendHelpBtn: "إرسال طلب المساعدة (بسرّية تامة)",
        sugNote: "ركن مخصص لأعضاء مركز نور الثقافي هارستاد لتقديم أفكارهم ومقترحاتهم التطويرية للمسجد والأنشطة ومدرسة القرآن والموقع الإلكتروني. جميع البيانات إجبارية الإدخال.",
        sugArea: "مجال المقترح *",
        sugOpts: ["المسجد والمرافق", "مدرسة القرآن والأطفال والشباب", "الأنشطة الثقافية والاجتماعية", "برامج الأسرة والأخوات", "الموقع الإلكتروني والخدمات الرقمية", "تطوير عام / أخرى"],
        sugTitle: "عنوان المقترح *",
        sugTitlePh: "مثال: تنظيم رحلة عائلية صيفية...",
        sugDesc: "تفاصيل المقترح *",
        sugDescPh: "اكتب فكرتك بالتفصيل وكيف يمكن أن تفيد المركز والجالية...",
        sendSugBtn: "إرسال المقترح إلى مجلس الإدارة",
        translatingSend: "⏳ جارٍ تجهيز وترجمة رسالتك بالنرويجية والعربية معاً...",
        openMailBtn: "فتح تطبيق البريد",
        errAllRequired: "جميع الخانات إجبارية التعبئة. يرجى تعبئة كافة الحقول المطلوبة قبل الإرسال.",
        errFullName: "يرجى كتابة الاسم كاملاً (الاسم الأول واسم العائلة على الأقل).",
        errPhone: "يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).",
        errEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
        sentOk: "تم تجهيز رسالتك باللغتين النرويجية والعربية معاً وفتح تطبيق البريد لإرسالها إلى القسم المختص.",
        sentDirectOk: "تم إرسال رسالتك باللغتين النرويجية والعربية بنجاح إلى القسم المختص."
      },
      ur: {
        tabMsg: "✉️ رابطہ کریں",
        tabHelp: "🤝 مدد کی درخواست",
        tabSug: "💡 اپنی تجویز بھیجیں",
        allReqNote: "(*) سے نشان زد تمام خانے لازمی ہیں۔ ہر پیغام خودکار طور پر نارویجن اور عربی دونوں زبانوں میں متعلقہ ای میل پر بھیجا جائے گا۔",
        fullName: "مکمل نام (پہلا اور آخری نام) *",
        fullNamePh: "اپنا مکمل نام درج کریں",
        phone: "فون نمبر *",
        phonePh: "+47 XXX XX XXX",
        email: "ای میل *",
        emailPh: "example@email.com",
        subject: "موضوع *",
        choosePh: "-- فہرست سے منتخب کریں --",
        subOpts: ["عمومی استفسار", "قرآن اسکول", "رکنیت", "مسجد کا دورہ", "رضاکارانہ خدمت", "دیگر"],
        msgLbl: "پیغام *",
        msgPh: "اپنا پیغام یہاں لکھیں...",
        sendMsgBtn: "پیغام بھیجیں",
        helpNote: "مدد کی تمام درخواستیں مکمل رازداری کے ساتھ دیکھی جاتی ہیں۔",
        helpType: "مدد کی نوعیت *",
        helpOpts: ["سماجی یا مالی امداد (زکوٰۃ)", "دینی یا خاندانی مشاورت", "عملی مدد / ہارسٹاڈ میں نئے خاندان", "تجہیز و تکفین (جنازہ)", "دیگر"],
        helpDesc: "تفصیلات *",
        helpPh: "مختصراً بتائیں کہ ہم آپ کی کیسے مدد کر سکتے ہیں...",
        sendHelpBtn: "مدد کی درخواست بھیجیں",
        sugNote: "مرکز کے ارکان اپنی مفید تجاویز یہاں بھیج سکتے ہیں۔ تمام خانے پُر کرنا لازمی ہے۔",
        sugArea: "تجویز کا شعبہ *",
        sugOpts: ["مسجد اور سہولیات", "قرآن اسکول اور نوجوان", "ثقافتی و سماجی سرگرمیاں", "خواتین اور خاندانی پروگرام", "ویب سائٹ اور ڈیجیٹل خدمات", "عمومی بہتری / دیگر"],
        sugTitle: "تجویز کا عنوان *",
        sugTitlePh: "مثلاً: خاندانی تفریحی پروگرام...",
        sugDesc: "تجویز کی تفصیل *",
        sugDescPh: "اپنی تجویز تفصیل سے لکھیں...",
        sendSugBtn: "تجویز ارسال کریں",
        translatingSend: "⏳ پیغام کا نارویجن اور عربی میں ترجمہ کیا جا رہا ہے...",
        openMailBtn: "ای میل ایپ کھولیں",
        errAllRequired: "تمام خانے لازمی ہیں۔ براہِ کرم بھیجنے سے پہلے تمام معلومات درج کریں۔",
        errFullName: "براہِ کرم اپنا مکمل نام (پہلا اور آخری نام) لکھیں۔",
        errPhone: "براہِ کرم درست فون نمبر درج کریں۔",
        errEmail: "براہِ کرم درست ای میل پتہ درج کریں۔",
        sentOk: "آپ کا پیغام نارویجن اور عربی دونوں میں متعلقہ شعبے کے لیے تیار ہو گیا ہے۔",
        sentDirectOk: "آپ کا پیغام نارویجن اور عربی میں متعلقہ شعبے کو کامیابی سے بھیج دیا گیا۔"
      },
      fa: {
        tabMsg: "✉️ تماس با ما",
        tabHelp: "🤝 درخواست کمک",
        tabSug: "💡 ارسال پیشنهاد",
        allReqNote: "تمام خانه‌های علامت‌دار (*) الزامی است. هر پیام به‌طور خودکار به هر دو زبان نارویژی و عربی ترجمه و به ایمیل بخش مربوطه ارسال می‌شود.",
        fullName: "نام و تخلص کامل *",
        fullNamePh: "نام کامل خود را بنویسید",
        phone: "شماره تیلفون *",
        phonePh: "+47 XXX XX XXX",
        email: "ایمیل *",
        emailPh: "example@email.com",
        subject: "موضوع *",
        choosePh: "-- از فهرست انتخاب کنید --",
        subOpts: ["پرسش عمومی", "مکتب قرآن و ثبت‌نام", "عضویت", "بازدید از مسجد", "کار داوطلبانه", "سایر"],
        msgLbl: "پیام *",
        msgPh: "پیام خود را اینجا بنویسید...",
        sendMsgBtn: "ارسال پیام به مرکز",
        helpNote: "تمام درخواست‌های کمک به‌صورت کاملاً محرمانه توسط کمیته اجتماعی بررسی می‌شود.",
        helpType: "نوع کمک مورد نیاز *",
        helpOpts: ["کمک اجتماعی یا مالی (زکات)", "مشاوره دینی یا خانوادگی", "کمک عملی / تازه‌وارد در هارستاد", "خدمات جنازه", "سایر"],
        helpDesc: "توضیح نیاز شما *",
        helpPh: "به‌طور خلاصه توضیح دهید چگونه می‌توانیم کمک کنیم...",
        sendHelpBtn: "ارسال درخواست کمک (محرمانه)",
        sugNote: "اعضای مرکز فرهنگی نور می‌توانند پیشنهادهای خود را برای بهبود خدمات و فعالیت‌ها ارسال کنند. تمام خانه‌ها الزامی است.",
        sugArea: "بخش پیشنهاد *",
        sugOpts: ["مسجد و امکانات", "مکتب قرآن و جوانان", "فعالیت‌های فرهنگی و اجتماعی", "برنامه‌های زنان و خانواده", "وب‌سایت و خدمات دیجیتال", "بهبود عمومی / سایر"],
        sugTitle: "عنوان کوتاه پیشنهاد *",
        sugTitlePh: "مثال: برنامه خانوادگی آخر هفته...",
        sugDesc: "توضیح کامل پیشنهاد *",
        sugDescPh: "پیشنهاد خود و فایده آن برای جامعه را بنویسید...",
        sendSugBtn: "ارسال پیشنهاد به هیئت مدیره",
        translatingSend: "⏳ در حال ترجمه پیام به نارویژی و عربی و آماده‌سازی ایمیل...",
        openMailBtn: "باز کردن برنامه ایمیل",
        errAllRequired: "تمام خانه‌ها الزامی هستند. لطفاً همه را تکمیل کنید.",
        errFullName: "لطفاً نام و تخلص کامل خود را بنویسید.",
        errPhone: "لطفاً شماره تیلفون معتبر وارد کنید (حداقل ۸ رقم).",
        errEmail: "لطفاً آدرس ایمیل معتبر وارد کنید.",
        sentOk: "درخواست شما به دو زبان نارویژی و عربی برای بخش مربوطه آماده ارسال است.",
        sentDirectOk: "درخواست شما به دو زبان نارویژی و عربی با موفقیت به بخش مربوطه ارسال شد."
      },
      ps: {
        tabMsg: "✉️ له موږ سره اړیکه",
        tabHelp: "🤝 د مرستې غوښتنه",
        tabSug: "💡 خپل وړاندیز ولېږئ",
        allReqNote: "د (*) نښې لرونکې ټولې برخې اړینې دي. هر پیغام په اتومات ډول نارویژي او عربي دواړو ژبو ته ژباړل کېږي او اړوند برېښنالیک ته لېږل کېږي.",
        fullName: "بشپړ نوم او تخلص *",
        fullNamePh: "خپل بشپړ نوم ولیکئ",
        phone: "ټیلیفون شمېره *",
        phonePh: "+47 XXX XX XXX",
        email: "برېښنالیک *",
        emailPh: "example@email.com",
        subject: "موضوع *",
        choosePh: "-- له لیست څخه وټاکئ --",
        subOpts: ["عمومي پوښتنه", "د قرآن مدرسه او نوم‌لیکنه", "غړیتوب", "د جومات لیدنه", "رضاکارانه کار", "نور"],
        msgLbl: "پیغام *",
        msgPh: "خپل پیغام دلته ولیکئ...",
        sendMsgBtn: "مرکز ته پیغام ولېږئ",
        helpNote: "د مرستې ټولې غوښتنې په بشپړه توګه پټې او محرمې ساتل کېږي.",
        helpType: "د مرستې ډول *",
        helpOpts: ["ټولنیزه یا مالي مرسته (زکات)", "دیني یا کورنۍ مشوره", "عملي مرسته / هارسټاد کې نوي راغلي", "د جنازې مرسته", "نور"],
        helpDesc: "د اړتیا تشریح *",
        helpPh: "په لنډ ډول ولیکئ چې څنګه مرسته کولی شو...",
        sendHelpBtn: "د مرستې غوښتنه ولېږئ (محرم)",
        sugNote: "د هارسټاد نور کلتوري مرکز غړي کولی شي د مرکز د پرمختګ لپاره خپل وړاندیزونه ولېږي. ټولې برخې اړینې دي.",
        sugArea: "د وړاندیز برخه *",
        sugOpts: ["جومات او اسانتیاوې", "د قرآن مدرسه او ځوانان", "کلتوري او ټولنیز فعالیتونه", "د ښځو او کورنیو پروګرامونه", "ویب‌سایټ او ډیجیټل خدمات", "عمومي پرمختګ / نور"],
        sugTitle: "د وړاندیز لنډ سرلیک *",
        sugTitlePh: "بېلګه: د کورنیو تفریحي پروګرام...",
        sugDesc: "د وړاندیز بشپړه تشریح *",
        sugDescPh: "خپل نظر او ټولنې ته یې ګټه ولیکئ...",
        sendSugBtn: "اداري پلاوي ته وړاندیز ولېږئ",
        translatingSend: "⏳ پیغام نارویژي او عربي ته ژباړل کېږي...",
        openMailBtn: "د برېښنالیک اپلیکیشن پرانیزئ",
        errAllRequired: "ټولې برخې اړینې دي. مهرباني وکړئ ټولې ډکې کړئ.",
        errFullName: "مهرباني وکړئ خپل بشپړ نوم او تخلص ولیکئ.",
        errPhone: "مهرباني وکړئ سمه ټیلیفون شمېره ولیکئ (لږ تر لږه ۸ عددونه).",
        errEmail: "مهرباني وکړئ سم برېښنالیک ولیکئ.",
        sentOk: "ستاسو غوښتنه په نارویژي او عربي دواړو کې اړوندې برخې ته چمتو شوه.",
        sentDirectOk: "ستاسو غوښتنه په بریالیتوب سره په نارویژي او عربي کې اړوندې برخې ته ولېږل شوه."
      },
      so: {
        tabMsg: "✉️ Nala Soo Xiriir",
        tabHelp: "🤝 Codso Caawimaad",
        tabSug: "💡 Dir Soo-jeedintaada",
        allReqNote: "Dhammaan goobaha leh (*) waa waajib. Fariin kasta waxaa si toos ah loogu turjumaa Norwiiji iyo Carabi labadaba.",
        fullName: "Magaca Buuxa (Magaca Hore & Dambe) *",
        fullNamePh: "Geli magacaaga oo buuxa",
        phone: "Lambarka Telefoonka *",
        phonePh: "+47 XXX XX XXX",
        email: "Iimaylka *",
        emailPh: "magac@example.com",
        subject: "Mawduuca *",
        choosePh: "-- Ka dooro liiska --",
        subOpts: ["Su'aal Guud", "Dugsiga Quraanka", "Xubinnimada", "Booqashada Masjidka", "Mutadawacnimo", "Kale"],
        msgLbl: "Fariinta *",
        msgPh: "Halkan ku qor fariintaada...",
        sendMsgBtn: "Dir Fariinta",
        helpNote: "Dhammaan codsiyada caawimaadda waxaa loo maareeyaa si qarsoodi ah oo xushmad leh.",
        helpType: "Nooca Caawimaadda *",
        helpOpts: ["Taageero Bulsho ama Maaliyadeed (Zakaat)", "La-talin Diini ama Qoys", "Caawimaad Farsamo / Luqad / Qoys Cusub", "Adeegga Janaasada", "Kale"],
        helpDesc: "Faahfaahinta Codsiga *",
        helpPh: "Si kooban u sharax sida aan kuu caawin karno...",
        sendHelpBtn: "Dir Codsiga Caawimaadda",
        sugNote: "Xubnaha xaruntu waxay halkan ku soo diri karaan talooyinkooda iyo soo-jeedintooda. Dhammaan goobaha waa waajib.",
        sugArea: "Qaybta Soo-jeedinta *",
        sugOpts: ["Masjidka & agabka", "Dugsiga Quraanka & dhallinyarada", "Hawlaha dhaqanka & bulshada", "Barnaamijyada qoyska", "Bogga internetka", "Horumarin guud / Kale"],
        sugTitle: "Cinwaanka Soo-jeedinta *",
        sugTitlePh: "Tusaale: Dalxiis qoys...",
        sugDesc: "Faahfaahinta Soo-jeedinta *",
        sugDescPh: "Sharax fikraddaada...",
        sendSugBtn: "Dir Soo-jeedinta",
        translatingSend: "⏳ Fariinta waxaa loo turjumayaa Norwiiji & Carabi...",
        openMailBtn: "Fur Iimaylka",
        errAllRequired: "Dhammaan goobaha waa waajib. Fadlan buuxi dhammaan ka hor inta aanad dirin.",
        errFullName: "Fadlan geli magacaaga oo buuxa (magaca hore iyo kan dambe).",
        errPhone: "Fadlan geli lambar telefoon oo sax ah.",
        errEmail: "Fadlan geli cinwaan iimayl oo sax ah.",
        sentOk: "Fariintaada waxaa loogu diyaariyay Norwiiji iyo Carabi labadaba qaybta ku habboon.",
        sentDirectOk: "Fariintaada waxaa si guul leh loogu diray qaybta ku habboon."
      },
      tr: {
        tabMsg: "✉️ Bize Yazın",
        tabHelp: "🤝 Yardım Talebi",
        tabSug: "💡 Önerinizi Gönderin",
        allReqNote: "(*) ile işaretli tüm alanlar zorunludur. Gönderilen her mesaj otomatik olarak hem Norveççe hem Arapça hazırlanarak ilgili bölüm e-postasına yönlendirilir.",
        fullName: "Ad Soyad (Tam İsim) *",
        fullNamePh: "Adınızı ve soyadınızı yazın",
        phone: "Telefon Numarası *",
        phonePh: "+47 XXX XX XXX",
        email: "E-posta Adresi *",
        emailPh: "ornek@eposta.com",
        subject: "Konu *",
        choosePh: "-- Listeden seçiniz --",
        subOpts: ["Genel Bilgi", "Kur'an Okulu", "Üyelik", "Cami Ziyareti", "Gönüllülük", "Diğer"],
        msgLbl: "Mesajınız *",
        msgPh: "Mesajınızı buraya yazın...",
        sendMsgBtn: "Mesajı Gönder",
        helpNote: "Tüm yardım talepleri Sosyal Komite tarafından tamamen gizlilik içinde değerlendirilir.",
        helpType: "İhtiyaç Duyulan Destek Türü *",
        helpOpts: ["Sosyal veya Maddi Destek (Zekât)", "Dini veya Aile Danışmanlığı", "Harstad'a Yeni Gelenler / Dil & Pratik Destek", "Cenaze Hizmetleri", "Diğer"],
        helpDesc: "Talep Detayları *",
        helpPh: "Size nasıl yardımcı olabileceğimizi kısaca açıklayın...",
        sendHelpBtn: "Gizli Yardım Talebi Gönder",
        sugNote: "Nor Kultursenter Harstad üyeleri için öneri ve fikir köşesi. Tüm alanların doldurulması zorunludur.",
        sugArea: "Öneri Alanı *",
        sugOpts: ["Cami & İmkânlar", "Kur'an Okulu & Gençlik", "Kültürel & Sosyal Etkinlikler", "Kadın & Aile Programları", "Web Sitesi & Dijital Hizmetler", "Genel Geliştirme / Diğer"],
        sugTitle: "Öneri Başlığı *",
        sugTitlePh: "Ör. Aile hafta sonu etkinliği...",
        sugDesc: "Önerinizin Detayları *",
        sugDescPh: "Fikrinizi ve topluluğa katkısını açıklayın...",
        sendSugBtn: "Öneriyi Yönetime Gönder",
        translatingSend: "⏳ Mesajınız Norveççe ve Arapçaya çevriliyor...",
        openMailBtn: "E-posta Uygulamasını Aç",
        errAllRequired: "Tüm alanların doldurulması zorunludur. Lütfen eksik alan bırakmayınız.",
        errFullName: "Lütfen adınızı ve soyadınızı eksiksiz yazınız.",
        errPhone: "Lütfen geçerli bir telefon numarası giriniz.",
        errEmail: "Lütfen geçerli bir e-posta adresi giriniz.",
        sentOk: "Mesajınız hem Norveççe hem Arapça olarak ilgili birim için hazırlandı.",
        sentDirectOk: "Mesajınız hem Norveççe hem Arapça olarak ilgili birime iletildi."
      },
      ku: {
        tabMsg: "✉️ Ji Me Re Binivîse",
        tabHelp: "🤝 Daxwaza Alîkariyê",
        tabSug: "💡 Pêşniyara Xwe Bişîne",
        allReqNote: "Hemû qadên bi (*) pêwîst in. Hemû peyam bi xweber bi Norwêcî û Erebî têne wergerandin û şandin.",
        fullName: "Navê Temam (Nav û Paşnav) *",
        fullNamePh: "Nav û paşnavê xwe binivîse",
        phone: "Hejmara Telefonê *",
        phonePh: "+47 XXX XX XXX",
        email: "E-name *",
        emailPh: "nav@nimune.com",
        subject: "Mijar *",
        choosePh: "-- Ji lîsteyê hilbijêre --",
        subOpts: ["Pirsa Giştî", "Dibistana Quranê", "Endamtî", "Serdana Mizgeftê", "Dilxwazî", "Din"],
        msgLbl: "Peyam *",
        msgPh: "Peyama xwe li vir binivîse...",
        sendMsgBtn: "Peyamê Bişîne",
        helpNote: "Hemû daxwazên alîkariyê bi nepenîtiya temam têne parastin.",
        helpType: "Cureyê Alîkariyê *",
        helpOpts: ["Alîkariya Civakî an Darayî (Zekat)", "Şêwirmendiya Olî an Malbatî", "Alîkariya Ziman / Malbatên Nû li Harstad", "Xizmetên Cenazeyê", "Din"],
        helpDesc: "Hûrguliyên Daxwazê *",
        helpPh: "Bi kurtî binivîse em çawa dikarin alîkariya we bikin...",
        sendHelpBtn: "Daxwaza Alîkariyê Bişîne",
        sugNote: "Beşa pêşniyaran ji bo endamên Nor Kultursenter Harstad. Hemû qad pêwîst in.",
        sugArea: "Qada Pêşniyarê *",
        sugOpts: ["Mizgeft & Derfet", "Dibistana Quranê & Ciwan", "Çalakiyên Çandî & Civakî", "Bernameyên Malbatê", "Malper & Xizmetên Dîjîtal", "Pêşxistina Giştî / Din"],
        sugTitle: "Sernavê Pêşniyarê *",
        sugTitlePh: "Mînak: Çalakiya malbatî...",
        sugDesc: "Hûrguliyên Pêşniyarê *",
        sugDescPh: "Fikra xwe bi berfirehî binivîse...",
        sendSugBtn: "Pêşniyarê Bişîne",
        translatingSend: "⏳ Peyama te bi Norwêcî û Erebî tê wergerandin...",
        openMailBtn: "E-nameyê Veke",
        errAllRequired: "Hemû qad pêwîst in. Ji kerema xwe berî şandinê hemû qadan dagire.",
        errFullName: "Ji kerema xwe nav û paşnavê xwe bi temamî binivîse.",
        errPhone: "Ji kerema xwe hejmara telefonê ya rast binivîse.",
        errEmail: "Ji kerema xwe navnîşana e-nameya rast binivîse.",
        sentOk: "Peyama te bi Norwêcî û Erebî ji bo beşa pêwendîdar amade bû.",
        sentDirectOk: "Peyama te bi Norwêcî û Erebî ji bo beşa pêwendîdar hat şandin."
      }
    };

    const ct = C_TXT[currentLang] || C_TXT.nb;
    const CT_ROUTE_9 = {
      nb: { tabMem: "🪪 Medlemskap", memNote: "Spørsmål om innmelding, utmelding, familie-registrering eller medlemsregister sendes direkte til medlemsansvarlig.", memType: "Type medlemshenvendelse *", memOpts: ["Ny innmelding / BankID-hjelp", "Oppdatere adresse / telefon", "Familie & barn under 18 år", "Utmelding / bekreftelse", "Annet om medlemskap"], sendMemBtn: "Send til medlemsansvarlig", errSpam: "⏳ Vennligst vent noen sekunder før du sender en ny melding." },
      en: { tabMem: "🪪 Membership", memNote: "Questions about joining, withdrawal, family registration, or membership records are routed directly to our Membership desk.", memType: "Membership Inquiry Type *", memOpts: ["New Membership / BankID Help", "Update Address or Phone", "Family & Children Under 18", "Withdrawal / Confirmation", "Other Membership Question"], sendMemBtn: "Send to Membership Desk", errSpam: "⏳ Please wait a few seconds before sending another message." },
      ar: { tabMem: "🪪 شؤون العضوية", memNote: "جميع استفسارات التسجيل الجديد، وتحديث البيانات، وتسجيل الأطفال، أو الانسحاب تُوجَّه مباشرةً إلى بريد العضوية الرسمي.", memType: "نوع طلب العضوية *", memOpts: ["تسجيل عضو جديد / مساعدة BankID", "تحديث العنوان أو رقم الهاتف", "تسجيل الأسرة والأطفال دون 18 سنة", "تأكيد أو إلغاء العضوية", "استفسار آخر حول العضوية"], sendMemBtn: "إرسال إلى مسؤول العضوية", errSpam: "⏳ يُرجى الانتظار بضع ثوانٍ قبل إرسال رسالة أخرى." },
      so: { tabMem: "🪪 Xubinnimada", memNote: "Su'aalaha diiwaangelinta, cusboonaysiinta xogta, ama ka bixidda xubinnimada waxaa toos loogu diraa xafiiska xubinnimada.", memType: "Nooca codsiga xubinnimada *", memOpts: ["Is-diiwaangelin cusub / BankID", "Cusboonaysii cinwaan ama telefoon", "Qoyska & carruurta ka yar 18", "Ka bixidda / Xaqiijin", "Su'aal kale oo xubinnimo"], sendMemBtn: "U dir xafiiska xubinnimada", errSpam: "⏳ Fadlan sug dhowr ilbiriqsi ka hor intaadan fariin kale dirin." },
      tr: { tabMem: "🪪 Üyelik", memNote: "Üyelik kaydı, bilgi güncelleme, aile kaydı veya üyelikten ayrılma talepleri doğrudan üyelik birimimize yönlendirilir.", memType: "Üyelik Talep Türü *", memOpts: ["Yeni Üyelik / BankID Desteği", "Adres / Telefon Güncelleme", "Aile ve 18 Yaş Altı Çocuklar", "Üyelikten Ayrılma / Onay", "Diğer Üyelik Sorusu"], sendMemBtn: "Üyelik Birimine Gönder", errSpam: "⏳ Yeni bir mesaj göndermeden önce lütfen birkaç saniye bekleyin." },
      ku: { tabMem: "🪪 Endamtî", memNote: "Pirsên tomarkirinê, nûkirina agahiyan an vekişînê rasterast ji beşa endamtiyê re têne şandin.", memType: "Cureyê daxwaza endamtiyê *", memOpts: ["Endamtiya Nû / Alîkariya BankID", "Nûkirina Navnîşan / Telefon", "Malbat û Zarokên bin 18", "Vekişîn / Piştrastkirin", "Pirseke din a endamtiyê"], sendMemBtn: "Ji Beşa Endamtiyê re Bişîne", errSpam: "⏳ Ji kerema xwe berî şandina peyameke din çend çirkeyan bisekine." },
      ur: { tabMem: "🪪 رکنیت", memNote: "نئی رکنیت، معلومات کی تبدیلی، خاندانی رجسٹریشن یا رکنیت منسوخی کے سوالات براہِ راست رکنیت ڈیسک کو بھیجے جاتے ہیں۔", memType: "رکنیت کی درخواست کی قسم *", memOpts: ["نئی رکنیت / BankID مدد", "پتہ یا فون نمبر اپ ڈیٹ", "خاندان اور 18 سال سے کم بچے", "رکنیت کی تصدیق یا دستبرداری", "رکنیت سے متعلق دیگر سوال"], sendMemBtn: "رکنیت ڈیسک کو بھیجیں", errSpam: "⏳ نیا پیغام بھیجنے سے پہلے چند سیکنڈ انتظار کریں۔" },
      fa: { tabMem: "🪪 عضویت", memNote: "پرسش‌های ثبت‌نام جدید، به‌روزرسانی مشخصات، ثبت فرزندان یا انصراف از عضویت مستقیماً به بخش عضویت ارسال می‌شود.", memType: "نوع درخواست عضویت *", memOpts: ["ثبت عضویت جدید / راهنمایی BankID", "به‌روزرسانی آدرس یا تیلفون", "خانواده و فرزندان زیر ۱۸ سال", "انصراف یا تأیید عضویت", "سایر موارد عضویت"], sendMemBtn: "ارسال به بخش عضویت", errSpam: "⏳ لطفاً پیش از ارسال پیام بعدی چند ثانیه صبر کنید." },
      ps: { tabMem: "🪪 غړیتوب", memNote: "د نوي غړیتوب، د معلوماتو تازه کولو، د کورنۍ ثبت یا له غړیتوب څخه د وتلو پوښتنې مستقیم د غړیتوب برخې ته لېږل کېږي.", memType: "د غړیتوب غوښتنې ډول *", memOpts: ["نوی غړیتوب / د BankID مرسته", "د پتې یا ټیلیفون تازه کول", "کورنۍ او له ۱۸ کلونو کم ماشومان", "د غړیتوب تایید یا وتل", "د غړیتوب بله پوښتنه"], sendMemBtn: "د غړیتوب برخې ته یې ولېږئ", errSpam: "⏳ مهرباني وکړئ د بل پیغام لېږلو دمخه څو ثانیې صبر وکړئ." }
    };
    const ctr = CT_ROUTE_9[currentLang] || CT_ROUTE_9.nb;
    const contactOpenedAt = Date.now();
    const hpHtml = `<div class="nks-hp-field" aria-hidden="true"><label for="ct-website-hp">Website</label><input type="text" id="ct-website-hp" name="website_hp" tabindex="-1" autocomplete="off" value="" /></div>`;

    let formHtml = "";
    if (contactActiveTab === "message") {
      formHtml = `
        <form id="contact-send-form" novalidate>
          ${hpHtml}
          <div class="form-grid-2">
            <div class="form-group">
              <label for="ct-name">${U.escapeHtml(ct.fullName)}</label>
              <input type="text" id="ct-name" class="form-control" placeholder="${U.escapeHtml(ct.fullNamePh)}" required />
            </div>
            <div class="form-group">
              <label for="ct-phone">${U.escapeHtml(ct.phone)}</label>
              <input type="tel" id="ct-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.phonePh)}" required />
            </div>
            <div class="form-group">
              <label for="ct-email">${U.escapeHtml(ct.email)}</label>
              <input type="email" id="ct-email" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.emailPh)}" required />
            </div>
            <div class="form-group">
              <label for="ct-subject">${U.escapeHtml(ct.subject)}</label>
              <select id="ct-subject" class="form-control" required>
                <option value="" ${contactPreselectSubIdx < 0 ? "selected" : ""} disabled>${U.escapeHtml(ct.choosePh)}</option>
                ${ct.subOpts.map((o, oi) => `<option value="${U.escapeHtml(o)}" ${oi === contactPreselectSubIdx ? "selected" : ""}>${U.escapeHtml(o)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="ct-msg">${U.escapeHtml(ct.msgLbl)}</label>
            <textarea id="ct-msg" rows="4" class="form-control" placeholder="${U.escapeHtml(ct.msgPh)}" required></textarea>
          </div>
          <div id="ct-feedback" style="display:none;margin-bottom:10px;"></div>
          <button type="submit" id="btn-ct-submit" class="btn btn-primary" style="width:100%;">✉️ ${U.escapeHtml(ct.sendMsgBtn)}</button>
        </form>`;
    } else if (contactActiveTab === "help") {
      formHtml = `
        <div class="alert-box alert-warn" style="font-size:0.84rem;">🔒 ${U.escapeHtml(ct.helpNote)}</div>
        <form id="help-request-form" novalidate>
          ${hpHtml}
          <div class="form-grid-2">
            <div class="form-group">
              <label for="hlp-name">${U.escapeHtml(ct.fullName)}</label>
              <input type="text" id="hlp-name" class="form-control" placeholder="${U.escapeHtml(ct.fullNamePh)}" required />
            </div>
            <div class="form-group">
              <label for="hlp-phone">${U.escapeHtml(ct.phone)}</label>
              <input type="tel" id="hlp-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.phonePh)}" required />
            </div>
            <div class="form-group">
              <label for="hlp-email">${U.escapeHtml(ct.email)}</label>
              <input type="email" id="hlp-email" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.emailPh)}" required />
            </div>
            <div class="form-group">
              <label for="hlp-type">${U.escapeHtml(ct.helpType)}</label>
              <select id="hlp-type" class="form-control" required>
                <option value="" selected disabled>${U.escapeHtml(ct.choosePh)}</option>
                ${ct.helpOpts.map(o => `<option value="${U.escapeHtml(o)}">${U.escapeHtml(o)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="hlp-msg">${U.escapeHtml(ct.helpDesc)}</label>
            <textarea id="hlp-msg" rows="4" class="form-control" placeholder="${U.escapeHtml(ct.helpPh)}" required></textarea>
          </div>
          <div id="hlp-feedback" style="display:none;margin-bottom:10px;"></div>
          <button type="submit" id="btn-hlp-submit" class="btn btn-gold" style="width:100%;">🤝 ${U.escapeHtml(ct.sendHelpBtn)}</button>
        </form>`;
    } else if (contactActiveTab === "membership") {
      formHtml = `
        <div class="alert-box alert-info" style="font-size:0.84rem;">🪪 ${U.escapeHtml(ctr.memNote)}</div>
        <form id="membership-contact-form" novalidate>
          ${hpHtml}
          <div class="form-grid-2">
            <div class="form-group">
              <label for="memc-name">${U.escapeHtml(ct.fullName)}</label>
              <input type="text" id="memc-name" class="form-control" placeholder="${U.escapeHtml(ct.fullNamePh)}" required />
            </div>
            <div class="form-group">
              <label for="memc-phone">${U.escapeHtml(ct.phone)}</label>
              <input type="tel" id="memc-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.phonePh)}" required />
            </div>
            <div class="form-group">
              <label for="memc-email">${U.escapeHtml(ct.email)}</label>
              <input type="email" id="memc-email" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.emailPh)}" required />
            </div>
            <div class="form-group">
              <label for="memc-type">${U.escapeHtml(ctr.memType)}</label>
              <select id="memc-type" class="form-control" required>
                <option value="" selected disabled>${U.escapeHtml(ct.choosePh)}</option>
                ${ctr.memOpts.map(o => `<option value="${U.escapeHtml(o)}">${U.escapeHtml(o)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="memc-msg">${U.escapeHtml(ct.msgLbl)}</label>
            <textarea id="memc-msg" rows="4" class="form-control" placeholder="${U.escapeHtml(ct.msgPh)}" required></textarea>
          </div>
          <div id="memc-feedback" style="display:none;margin-bottom:10px;"></div>
          <button type="submit" id="btn-memc-submit" class="btn btn-primary" style="width:100%;">🪪 ${U.escapeHtml(ctr.sendMemBtn)}</button>
        </form>`;
    } else {
      formHtml = `
        <div class="alert-box alert-info" style="font-size:0.84rem;">💡 ${U.escapeHtml(ct.sugNote)}</div>
        <form id="suggestion-send-form" novalidate>
          ${hpHtml}
          <div class="form-grid-2">
            <div class="form-group">
              <label for="sug-name">${U.escapeHtml(ct.fullName)}</label>
              <input type="text" id="sug-name" class="form-control" placeholder="${U.escapeHtml(ct.fullNamePh)}" required />
            </div>
            <div class="form-group">
              <label for="sug-phone">${U.escapeHtml(ct.phone)}</label>
              <input type="tel" id="sug-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.phonePh)}" required />
            </div>
            <div class="form-group">
              <label for="sug-email">${U.escapeHtml(ct.email)}</label>
              <input type="email" id="sug-email" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.emailPh)}" required />
            </div>
            <div class="form-group">
              <label for="sug-area">${U.escapeHtml(ct.sugArea)}</label>
              <select id="sug-area" class="form-control" required>
                <option value="" selected disabled>${U.escapeHtml(ct.choosePh)}</option>
                ${ct.sugOpts.map(o => `<option value="${U.escapeHtml(o)}">${U.escapeHtml(o)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="sug-title">${U.escapeHtml(ct.sugTitle)}</label>
            <input type="text" id="sug-title" class="form-control" placeholder="${U.escapeHtml(ct.sugTitlePh)}" required />
          </div>
          <div class="form-group">
            <label for="sug-msg">${U.escapeHtml(ct.sugDesc)}</label>
            <textarea id="sug-msg" rows="4" class="form-control" placeholder="${U.escapeHtml(ct.sugDescPh)}" required></textarea>
          </div>
          <div id="sug-feedback" style="display:none;margin-bottom:10px;"></div>
          <button type="submit" id="btn-sug-submit" class="btn btn-primary" style="width:100%;">💡 ${U.escapeHtml(ct.sendSugBtn)}</button>
        </form>`;
    }

    body.innerHTML = `
      <div class="alert-box alert-info" style="font-size:0.86rem;">
        <strong>${U.escapeHtml(U.tMain("footerOrgName"))}</strong><br/>
        ${U.escapeHtml(U.tMain("footerAddress"))}<br/>
        ${U.escapeHtml(U.tMain("footerEmail"))} • ${U.escapeHtml(U.tMain("footerOrgNr"))}
      </div>

      <div class="admin-tabs" id="contact-mode-tabs">
        <button type="button" class="admin-tab-btn ${contactActiveTab === "message" ? "active" : ""}" data-ct-tab="message">${U.escapeHtml(ct.tabMsg)}</button>
        <button type="button" class="admin-tab-btn ${contactActiveTab === "membership" ? "active" : ""}" data-ct-tab="membership">${U.escapeHtml(ctr.tabMem)}</button>
        <button type="button" class="admin-tab-btn ${contactActiveTab === "suggestion" ? "active" : ""}" data-ct-tab="suggestion">${U.escapeHtml(ct.tabSug)}</button>
        <button type="button" class="admin-tab-btn ${contactActiveTab === "help" ? "active" : ""}" data-ct-tab="help">${U.escapeHtml(ct.tabHelp)}</button>
      </div>

      <p style="margin:0 0 10px;font-size:0.82rem;color:var(--ink-muted);font-weight:600;">ℹ️ ${U.escapeHtml(ct.allReqNote)}</p>
      ${formHtml}
    `;

    body.querySelectorAll("[data-ct-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        contactActiveTab = btn.dataset.ctTab;
        renderContactModal();
      });
    });

    function checkContactAntiSpam(fbEl) {
      const hp = document.getElementById("ct-website-hp");
      if (hp && hp.value && hp.value.trim().length > 0) {
        return false; // Silent honeypot drop for bots
      }
      const now = Date.now();
      if ((now - contactOpenedAt) < 1200) {
        fbEl.className = "alert-box alert-warn";
        fbEl.style.display = "block";
        fbEl.textContent = ctr.errSpam;
        return false;
      }
      const lastSent = Number(sessionStorage.getItem("nks_ct_last_sent_ts") || "0");
      if (lastSent && (now - lastSent) < 15000) {
        fbEl.className = "alert-box alert-warn";
        fbEl.style.display = "block";
        fbEl.textContent = ctr.errSpam;
        return false;
      }
      try { sessionStorage.setItem("nks_ct_last_sent_ts", String(now)); } catch {}
      return true;
    }

    function validateAllFields(fullName, phone, email, topic, msg, fbEl, extraReq) {
      if (!fullName || !phone || !email || !topic || !msg || (extraReq !== undefined && !extraReq)) {
        fbEl.className = "alert-box alert-error";
        fbEl.style.display = "block";
        fbEl.textContent = "❌ " + ct.errAllRequired;
        return false;
      }
      if (fullName.split(/\s+/).filter(Boolean).length < 2) {
        fbEl.className = "alert-box alert-error";
        fbEl.style.display = "block";
        fbEl.textContent = "❌ " + ct.errFullName;
        return false;
      }
      if (phone.replace(/\D/g, "").length < 8) {
        fbEl.className = "alert-box alert-error";
        fbEl.style.display = "block";
        fbEl.textContent = "❌ " + ct.errPhone;
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        fbEl.className = "alert-box alert-error";
        fbEl.style.display = "block";
        fbEl.textContent = "❌ " + ct.errEmail;
        return false;
      }
      return true;
    }

    const ctSubjectSel = document.getElementById("ct-subject");

    contactPreselectSubIdx = -1;
    const msgForm = document.getElementById("contact-send-form");
    if (msgForm) {
      msgForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fb = document.getElementById("ct-feedback");
        const fullName = document.getElementById("ct-name").value.trim();
        const rawPhone = document.getElementById("ct-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone) || rawPhone;
        const email = document.getElementById("ct-email").value.trim();
        const subject = document.getElementById("ct-subject").value.trim();
        const msg = document.getElementById("ct-msg").value.trim();
        if (!validateAllFields(fullName, phone, email, subject, msg, fb)) return;
        if (!checkContactAntiSpam(fb)) return;

        const isMemTopic = (ctSubjectSel && ctSubjectSel.selectedIndex === 3) || /medlemskap|membership|العضوية|رکنیت|عضویت|غړیتوب|xubinnimo|üyelik|endamtî/i.test(subject);
        await dispatchBilingualContactEmail({
          deptKey: isMemTopic ? "membership" : "general",
          deptTagNb: isMemTopic ? "Medlemskap" : "Kontakt",
          deptTagAr: isMemTopic ? "شؤون العضوية" : "راسلنا",
          fullName, phone, email,
          topic: subject,
          titleLine: "",
          message: msg,
          fbEl: fb,
          submitBtn: document.getElementById("btn-ct-submit"),
          ct
        });
      });
    }

    const helpForm = document.getElementById("help-request-form");
    if (helpForm) {
      helpForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fb = document.getElementById("hlp-feedback");
        const fullName = document.getElementById("hlp-name").value.trim();
        const rawPhone = document.getElementById("hlp-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone) || rawPhone;
        const email = document.getElementById("hlp-email").value.trim();
        const helpType = document.getElementById("hlp-type").value.trim();
        const msg = document.getElementById("hlp-msg").value.trim();
        if (!validateAllFields(fullName, phone, email, helpType, msg, fb)) return;
        if (!checkContactAntiSpam(fb)) return;

        await dispatchBilingualContactEmail({
          deptKey: "help",
          deptTagNb: "KONFIDENSIELT – Hjelpeforespørsel",
          deptTagAr: "سري – طلب مساعدة",
          fullName, phone, email,
          topic: helpType,
          titleLine: "",
          message: msg,
          fbEl: fb,
          submitBtn: document.getElementById("btn-hlp-submit"),
          ct
        });
      });
    }

    const sugForm = document.getElementById("suggestion-send-form");
    if (sugForm) {
      sugForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fb = document.getElementById("sug-feedback");
        const fullName = document.getElementById("sug-name").value.trim();
        const rawPhone = document.getElementById("sug-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone) || rawPhone;
        const email = document.getElementById("sug-email").value.trim();
        const area = document.getElementById("sug-area").value.trim();
        const sugTitle = document.getElementById("sug-title").value.trim();
        const msg = document.getElementById("sug-msg").value.trim();
        if (!validateAllFields(fullName, phone, email, area, msg, fb, sugTitle)) return;
        if (!checkContactAntiSpam(fb)) return;

        await dispatchBilingualContactEmail({
          deptKey: "suggestions",
          deptTagNb: "Medlemsforslag",
          deptTagAr: "مقترح عضو",
          fullName, phone, email,
          topic: area,
          titleLine: sugTitle,
          message: msg,
          fbEl: fb,
          submitBtn: document.getElementById("btn-sug-submit"),
          ct
        });
      });
    }

    const memcForm = document.getElementById("membership-contact-form");
    if (memcForm) {
      memcForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fb = document.getElementById("memc-feedback");
        const fullName = document.getElementById("memc-name").value.trim();
        const rawPhone = document.getElementById("memc-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone) || rawPhone;
        const email = document.getElementById("memc-email").value.trim();
        const memType = document.getElementById("memc-type").value.trim();
        const msg = document.getElementById("memc-msg").value.trim();
        if (!validateAllFields(fullName, phone, email, memType, msg, fb)) return;
        if (!checkContactAntiSpam(fb)) return;

        await dispatchBilingualContactEmail({
          deptKey: "membership",
          deptTagNb: "Medlemskap",
          deptTagAr: "شؤون العضوية",
          fullName, phone, email,
          topic: memType,
          titleLine: "",
          message: msg,
          fbEl: fb,
          submitBtn: document.getElementById("btn-memc-submit"),
          ct
        });
      });
    }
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
      const isDarkNow = document.documentElement.getAttribute("data-theme") === "dark";
      const tLbl = isDarkNow ? tm9.toLight : tm9.toDark;
      themeBtn.title = tLbl;
      themeBtn.setAttribute("aria-label", tLbl);
    }
    const admSel = document.getElementById("adm-mob-tab-select");
    if (admSel) {
      admSel.setAttribute("aria-label", m9.admNav);
      const tabBtns = Array.from(document.querySelectorAll("#modal-admin-panel .admin-tabs button[data-adm-tab]"));
      admSel.innerHTML = tabBtns
        .filter(tb => tb.style.display !== "none")
        .map(tb => `<option value="${U.escapeHtml(tb.dataset.admTab || "")}" ${tb.classList.contains("active") ? "selected" : ""}>${U.escapeHtml(tb.textContent.trim())}</option>`)
        .join("");
    }
  }

  function initMobileUiReengineering() {
    const m9 = MOBILE_UI_9[currentLang] || MOBILE_UI_9.nb;
    // 1. Unified '⋯' Action Popover on the 6 crowded modal headers (<= 680px)
    const crowdedModalIds = ["modal-holidays", "modal-monthly-plan", "modal-article", "modal-mosque", "modal-admin-panel"];
    crowdedModalIds.forEach((mid) => {
      const modal = document.getElementById(mid);
      if (!modal || modal.dataset.mobActionsInit === "1") return;
      const head = modal.querySelector(".modal-head");
      const actionsWrap = head && head.querySelector(":scope > div");
      if (!head || !actionsWrap) return;
      const closeBtn = actionsWrap.querySelector(".modal-close, #btn-admin-close-x");
      const movable = Array.from(actionsWrap.children).filter(el => el !== closeBtn);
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

        // 1D. Calm Arctic Dark Mode Toggle (#btn-theme-toggle) with localStorage persistence
    const themeToggleBtn = document.getElementById("btn-theme-toggle");
    const applyThemeMode = (darkOn) => {
      document.documentElement.setAttribute("data-theme", darkOn ? "dark" : "light");
      if (themeToggleBtn) {
        themeToggleBtn.textContent = darkOn ? "☀️" : "🌙";
        themeToggleBtn.setAttribute("aria-pressed", darkOn ? "true" : "false");
        const tm9 = THEME_TOGGLE_9[currentLang] || THEME_TOGGLE_9.nb;
        const lbl = darkOn ? tm9.toLight : tm9.toDark;
        themeToggleBtn.title = lbl;
        themeToggleBtn.setAttribute("aria-label", lbl);
      }
    };
    let savedDark = false;
    try { savedDark = localStorage.getItem("nks_theme") === "dark"; } catch (_) {}
    applyThemeMode(savedDark);
    if (themeToggleBtn && themeToggleBtn.dataset.themeInit !== "1") {
      themeToggleBtn.dataset.themeInit = "1";
      themeToggleBtn.addEventListener("click", () => {
        const nextDark = document.documentElement.getAttribute("data-theme") !== "dark";
        applyThemeMode(nextDark);
        try { localStorage.setItem("nks_theme", nextDark ? "dark" : "light"); } catch (_) {}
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
  }

  function bindEvents() {
    // Language selector
    const langSel = document.getElementById("lang-selector");
    if (langSel) {
      langSel.addEventListener("change", (e) => applyLanguage(e.target.value));
    }

    // Mobile menu & dropdown toggle
    const mobToggle = document.getElementById("mobile-menu-toggle");
    const mainNav = document.getElementById("main-nav");
    if (mobToggle && mainNav) {
      mobToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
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
        printOrMobilePdf(body.dataset.printHtml, "NKS-Harstad-Holidays.pdf", stripLeadingEmoji((HOLIDAYS_UI[currentLang] || HOLIDAYS_UI.nb).modalTitle), { directUrl: `${getSiteOriginUrl()}?open=holidays` });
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
      if (!_encLastPrintCtx) return;
      const { filtered: fList, ui: pUi, isRtl: pRtl } = _encLastPrintCtx;
      const encDirect = `${getSiteOriginUrl()}?open=encyclopedia`;
      const fullHtml = buildPrintLayoutHtml({
        title: U.tMain("footerOrgName"),
        metaRightHtml: "",
        bodyHtml: `
          <div class="doc-a4-sec-pill">${U.escapeHtml(stripLeadingEmoji(pUi.modalTitle || "Encyclopedia"))}</div>
          ${(fList || []).map(item => `
            <div class="doc-a4-item" style="margin-bottom:11px;border-bottom:1px solid #cbd7e6;padding-bottom:8px;color:#000;">
              <h4 style="margin:0 0 5px;font-size:11pt;color:#0b2239;">${U.escapeHtml(item.icon || "")} ${U.escapeHtml(U.pickLang(item.title, currentLang))}</h4>
              ${item.claim ? `<div class="doc-a4-claim" style="font-size:9pt;font-weight:700;margin-bottom:5px;">${U.escapeHtml(U.pickLang(item.claim, currentLang))}</div>` : ""}
              <div class="enc-print-prose" style="font-size:9.3pt;line-height:1.68;color:#111;">${formatEncEssayHtml(U.pickLang(item.body, currentLang))}</div>
              ${buildEncScholarQuoteHtml(item, true)}
              ${item.quranRefs ? `<div style="font-size:8.2pt;color:#222;margin-top:4px;"><strong>${U.escapeHtml(pUi.quranLbl || "Quran:")}</strong> ${U.escapeHtml(item.quranRefs)}</div>` : ""}
              ${item.hadithRefs ? `<div style="font-size:8.2pt;color:#222;margin-top:2px;"><strong>${U.escapeHtml(pUi.hadithLbl || "Sunnah:")}</strong> ${U.escapeHtml(item.hadithRefs)}</div>` : ""}
              ${item.sources ? `<div style="font-size:7.8pt;color:#444;margin-top:2px;"><strong>${U.escapeHtml(pUi.sourceLbl || "Sources:")}</strong> ${U.escapeHtml(item.sources)}</div>` : ""}
            </div>`).join("")}
          <p style="margin-top:10px;font-size:8pt;color:#475569;">${U.escapeHtml(pUi.disclaimer || "")}</p>`,
        directUrl: encDirect,
        isRtl: pRtl
      });
      printOrMobilePdf(fullHtml, "NKS-Harstad-Encyclopedia.pdf", U.tMain("footerOrgName"), { directUrl: encDirect, shareTitle: stripLeadingEmoji(pUi.modalTitle || "Encyclopedia") });
    });

    const encBookletBtn = document.getElementById("btn-booklet-encyclopedia");
    if (encBookletBtn) encBookletBtn.addEventListener("click", () => {
      if (!_encLastPrintCtx) return;
      const { filtered: fList, ui: pUi, isRtl: pRtl } = _encLastPrintCtx;
      const list = Array.isArray(fList) ? fList : [];
      if (!list.length) return;
      const secName = stripLeadingEmoji((encActiveCat !== "all" && pUi.cats && pUi.cats[encActiveCat]) || pUi.modalTitle || "Encyclopedia");
      const encDirect = `${getSiteOriginUrl()}?open=encyclopedia${encActiveCat !== "all" ? "&mode=" + encodeURIComponent(encActiveCat) : ""}`;
      const bodyItemsHtml = list.map((item, idx) => {
        const lexHtml = (item.wordA && item.wordB) ? `
          <div class="lex-print-compare">
            <div class="lex-print-col"><div class="lex-print-word" dir="rtl">${U.escapeHtml(item.wordA.ar)}</div><div class="lex-print-mean">${U.escapeHtml(U.pickLang(item.wordA.meaning, currentLang))}</div><div class="lex-print-verse" dir="rtl">${U.escapeHtml(item.wordA.verse)}</div></div>
            <div class="lex-print-col"><div class="lex-print-word" dir="rtl">${U.escapeHtml(item.wordB.ar)}</div><div class="lex-print-mean">${U.escapeHtml(U.pickLang(item.wordB.meaning, currentLang))}</div><div class="lex-print-verse" dir="rtl">${U.escapeHtml(item.wordB.verse)}</div></div>
          </div>` : "";
        return `
          <div class="doc-a4-item" style="margin-bottom:13px;border-bottom:1px solid #cbd7e6;padding-bottom:9px;color:#000;">
            <h3 style="margin:0 0 6px;font-size:12pt;color:#0b2239;line-height:1.4;">${idx + 1}. ${U.escapeHtml(U.pickLang(item.title, currentLang))}</h3>
            ${lexHtml}
            ${item.claim ? `<div class="doc-a4-claim" style="font-size:9.3pt;font-weight:700;margin-bottom:6px;">${U.escapeHtml(U.pickLang(item.claim, currentLang))}</div>` : ""}
            <div class="enc-print-prose" style="font-size:9.4pt;line-height:1.72;color:#111;">${formatEncEssayHtml(U.pickLang(item.body, currentLang))}</div>
            ${buildEncScholarQuoteHtml(item, true)}
            <div style="margin-top:6px;padding-top:5px;border-top:1px dashed #cbd7e6;font-size:8pt;color:#333;">
              ${item.quranRefs ? `<div><strong>${U.escapeHtml(pUi.quranLbl || "Quran:")}</strong> ${U.escapeHtml(item.quranRefs)}</div>` : ""}
              ${item.hadithRefs ? `<div><strong>${U.escapeHtml(pUi.hadithLbl || "Sunnah:")}</strong> ${U.escapeHtml(item.hadithRefs)}</div>` : ""}
              ${item.sources ? `<div><strong>${U.escapeHtml(pUi.sourceLbl || "Sources:")}</strong> ${U.escapeHtml(item.sources)}</div>` : ""}
            </div>
          </div>`;
      }).join("");
      window.NKS_PRINT_BOOKLET({
        sectionTitle: secName,
        tocItems: list.map(it => U.pickLang(it.title, currentLang)),
        bodyHtml: bodyItemsHtml,
        directUrl: encDirect,
        fileName: `NKS-Booklet-${encActiveCat || "all"}.pdf`,
        isRtl: pRtl
      });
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
        printOrMobilePdf(body.dataset.printHtml, "NKS-Harstad-Holidays.pdf", stripLeadingEmoji((HOLIDAYS_UI[currentLang] || HOLIDAYS_UI.nb).modalTitle), { directUrl: `${getSiteOriginUrl()}?open=holidays`, forcePdf: true });
      }
    });
    const encPdf = document.getElementById("btn-pdf-encyclopedia");
    if (encPdf) encPdf.addEventListener("click", () => {
      if (!_encLastPrintCtx) return;
      const { filtered: fList, ui: pUi, isRtl: pRtl } = _encLastPrintCtx;
      const encDirect = `${getSiteOriginUrl()}?open=encyclopedia`;
      const fullHtml = buildPrintLayoutHtml({
        title: U.tMain("footerOrgName"),
        metaRightHtml: "",
        bodyHtml: `
          <div class="doc-a4-sec-pill">${U.escapeHtml(stripLeadingEmoji(pUi.modalTitle || "Encyclopedia"))}</div>
          ${(fList || []).map(item => `
            <div class="doc-a4-item" style="margin-bottom:11px;border-bottom:1px solid #cbd7e6;padding-bottom:8px;color:#000;">
              <h4 style="margin:0 0 5px;font-size:11pt;color:#0b2239;">${U.escapeHtml(item.icon || "")} ${U.escapeHtml(U.pickLang(item.title, currentLang))}</h4>
              ${item.claim ? `<div class="doc-a4-claim" style="font-size:9pt;font-weight:700;margin-bottom:5px;">${U.escapeHtml(U.pickLang(item.claim, currentLang))}</div>` : ""}
              <div class="enc-print-prose" style="font-size:9.3pt;line-height:1.68;color:#111;">${formatEncEssayHtml(U.pickLang(item.body, currentLang))}</div>
              ${buildEncScholarQuoteHtml(item, true)}
              ${item.quranRefs ? `<div style="font-size:8.2pt;color:#222;margin-top:4px;"><strong>${U.escapeHtml(pUi.quranLbl || "Quran:")}</strong> ${U.escapeHtml(item.quranRefs)}</div>` : ""}
              ${item.hadithRefs ? `<div style="font-size:8.2pt;color:#222;margin-top:2px;"><strong>${U.escapeHtml(pUi.hadithLbl || "Sunnah:")}</strong> ${U.escapeHtml(item.hadithRefs)}</div>` : ""}
              ${item.sources ? `<div style="font-size:7.8pt;color:#444;margin-top:2px;"><strong>${U.escapeHtml(pUi.sourceLbl || "Sources:")}</strong> ${U.escapeHtml(item.sources)}</div>` : ""}
            </div>`).join("")}
          <p style="margin-top:10px;font-size:8pt;color:#475569;">${U.escapeHtml(pUi.disclaimer || "")}</p>`,
        directUrl: encDirect,
        isRtl: pRtl
      });
      printOrMobilePdf(fullHtml, "NKS-Harstad-Encyclopedia.pdf", U.tMain("footerOrgName"), { directUrl: encDirect, shareTitle: stripLeadingEmoji(pUi.modalTitle || "Encyclopedia"), forcePdf: true });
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
      if (dTab) { dealsActiveTab = dTab.dataset.dealsTab; renderDealsModal(); return; }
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

      // Gallery mode & category filters
      const gMode = e.target.closest("[data-gal-mode]");
      if (gMode) { galleryMode = gMode.dataset.galMode; renderGalleryModal(); return; }

      const gCat = e.target.closest("[data-gal-cat]");
      if (gCat) { galleryCat = gCat.dataset.galCat; renderGalleryModal(); return; }

      const gLbOpen = e.target.closest("[data-gal-lightbox-idx]");
      if (gLbOpen) { openGalleryLightbox(gLbOpen.dataset.galLightboxIdx); return; }

      if (e.target.closest("#gallery-lightbox-close")) { closeGalleryLightbox(); return; }
      if (e.target.closest("#gallery-lightbox-prev")) {
        _galleryLightboxIdx -= 1;
        renderGalleryLightbox();
        return;
      }
      if (e.target.closest("#gallery-lightbox-next")) {
        _galleryLightboxIdx += 1;
        renderGalleryLightbox();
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

      const pdfLink = e.target.closest("#btn-download-bylaws-pdf");
      if (pdfLink) {
        e.preventDefault();
        const candidates = [
          "docs/NKS_vedtekter_06.12.2026.pdf"
        ];
        (async () => {
          for (const href of candidates) {
            try {
              const res = await fetch(href, { method: "HEAD" });
              if (res.ok) {
                const a = document.createElement("a");
                a.href = href;
                a.download = href.split("/").pop();
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                return;
              }
            } catch {}
          }
          printBylawsFallbackPdf();
        })();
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
      if (hgTab) { harstadGuideTab = hgTab.dataset.hgTab; renderHarstadGuideModal(); return; }

      const mqTab = e.target.closest("[data-mq-tab]");
      if (mqTab) {
        mosqueActiveTab = mqTab.dataset.mqTab || "current";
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
      if (zkTab) { zakatActiveTab = zkTab.dataset.zkTab; renderZakatModal(); return; }

      const igOpenBtn = e.target.closest("[data-ig-open]");
      if (igOpenBtn) {
        encActiveGuide = igOpenBtn.dataset.igOpen || "";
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
      if (encCatBtn) { encActiveGuide = ""; encOpenEntryId = ""; encVisibleLimit = 12; encActiveCat = encCatBtn.dataset.encCat || "all"; renderEncyclopediaModal(); return; }

      const donTabBtn = e.target.closest("[data-donate-tab]");
      if (donTabBtn) { donateActiveTab = donTabBtn.dataset.donateTab || "recurring"; renderDonateModal(); return; }

      // Bylaws filters & Norwegian original toggle
      const bCat = e.target.closest("[data-bylaw-cat]");
      if (bCat) { bylawsCat = bCat.dataset.bylawCat; renderBylawsModal(); return; }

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
        const isRtlBook = (quranViewMode || (currentLang === "ar" ? "book" : "trans")) === "book" || isRtlLangCode(currentLang);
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
          _galleryLightboxIdx += step;
          renderGalleryLightbox();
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
      img.src = "images/logo-main.png?v=11.54";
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
    window.addEventListener("resize", onQrViewportChange);
    window.addEventListener("orientationchange", onQrViewportChange);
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
          bankIdSession = {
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
    patchBylawsAdoptionDateEverywhere();
    window.NKS_REFRESH_UI = refreshAllViews;
    bindEvents();
    checkBankIdCallbackReturn();
    applyLanguage(currentLang);
    fetchLiveWeather();
    fetchExchangeRates();
    setInterval(fetchExchangeRates, 60 * 60 * 1000);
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
        if (guideParam === "islam" || guideParam === "wudu" || guideParam === "prayer") encActiveGuide = guideParam;
        else if (modeParam === "north" || modeParam === "north_norway") encActiveCat = "north_norway";
        else if (modeParam === "foundations") encActiveCat = "foundations";
        else if (modeParam === "islam_pillars") encActiveCat = "islam_pillars";
        else if (modeParam === "iman_pillars") encActiveCat = "iman_pillars";
        else if (modeParam === "worship") encActiveCat = "worship";
        else if (modeParam === "family_ethics") encActiveCat = "family_ethics";
        else if (modeParam === "dialogue" || modeParam === "dialogue_apologetics") encActiveCat = "dialogue_apologetics";
        else if (modeParam === "science" || modeParam === "scientific_miracles") encActiveCat = "scientific_miracles";
        else if (modeParam === "lang" || modeParam === "linguistic" || modeParam === "linguistic_miracles") encActiveCat = "linguistic_miracles";
        if (entryParam) encOpenEntryId = entryParam;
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
        if (tParam === "recurring" || tParam === "onetime") donateActiveTab = tParam;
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
      } else if (openType === "prayers") {
        setTimeout(() => {
          const pc = document.querySelector(".prayer-card");
          if (pc) pc.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 200);
      }
    } catch {}
    bindAdhanControls();
    setInterval(() => renderClockAndPrayers(false), 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.NKS_STOP_ADHAN = stopAdhanAudio;
  window.NKS_STOP_QURAN_AUDIO = () => { const a = document.getElementById("qr-surah-audio"); if (a) { try { a.pause(); } catch {} } };
  window.NKS_ENSURE_ENCYCLOPEDIA = ensureEncyclopediaLoaded;
  window.NKS_GET_CMS_CATALOG = function (lang) {
    const l = lang || currentLang;
    return {
      dealsUi: DEALS_UI[l] || DEALS_UI.nb,
      weeklyStores: WEEKLY_DEAL_STORES,
      harstadGuide: HG_I18N[l] || HG_I18N.nb,
      egenberedskap: EGENBEREDSKAP_I18N[l] || EGENBEREDSKAP_I18N.nb,
      leisureBuiltins: HARSTAD_LEISURE_BUILTINS,
      fuelUi: FUEL_UI[l] || FUEL_UI.nb,
      holidaysUi: HOLIDAYS_UI[l] || HOLIDAYS_UI.nb,
      greetingsUi: GREETINGS_UI[l] || GREETINGS_UI.nb
    };
  };
})();