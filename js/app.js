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
  const U = window.NKS_UTILS;
  const S = window.NKS_STORE;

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
  let liveWeather = { temp: null, code: null, sunrise: null, sunset: null, loaded: false };
  let liveFx = { usd: null, eur: null };

  // =========================================================================
  // 1. MODAL & NAVIGATION HELPERS
  // =========================================================================
  function openModal(id) {
    document.querySelectorAll(".modal-backdrop.open").forEach(m => {
      if (m.id !== "modal-admin-panel") m.classList.remove("open");
    });
    const el = document.getElementById(id);
    if (!el) return;
    renderModalContent(id);
    el.classList.add("open");
    // Close mobile nav & dropdown
    const nav = document.getElementById("main-nav");
    const dd = document.getElementById("pages-dropdown");
    if (nav) nav.classList.remove("open");
    if (dd) dd.classList.remove("open");
  }

  function closeModal(el) {
    if (el) el.classList.remove("open");
  }

  function renderModalContent(id) {
    if (id === "modal-news-archive") renderArchiveNews();
    else if (id === "modal-quran-school") renderQuranSchoolModal();
    else if (id === "modal-mosque") renderMosqueModal();
    else if (id === "modal-gallery") renderGalleryModal();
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
  }

  // =========================================================================
  // 2. LANGUAGE SWITCHING (100% UNIFIED ACROSS ENTIRE SITE & ALL MODALS)
  // =========================================================================
  function applyLanguage(lang) {
    if (!window.NKS_I18N || !window.NKS_I18N[lang]) lang = "nb";
    currentLang = lang;
    localStorage.setItem("nks_lang", lang);

    const dict = window.NKS_I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir || "ltr";

    const sel = document.getElementById("lang-selector");
    if (sel && sel.value !== lang) sel.value = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    updateBylawsPdfButtonLabel();
    const archSearch = document.getElementById("archive-search-input");
    if (archSearch) archSearch.placeholder = dict.searchMembersPh ? `${dict.navNews}...` : "...";

    refreshAllViews();
    const admModal = document.getElementById("modal-admin-panel");
    if (admModal && admModal.classList.contains("open") && window.NKS_ADMIN && typeof window.NKS_ADMIN.refreshLanguage === "function") {
      window.NKS_ADMIN.refreshLanguage();
    }
  }

  function applySectionVisibility() {
    const vis = (S.get().visibility) || {};
    const map = [
      ["section-ticker-bar", vis.ticker !== false],
      ["section-currency-bar", vis.currency !== false],
      ["wisdom-card", vis.wisdom !== false],
      ["section-quick-icons", vis.quickIcons !== false],
      ["section-pillars", vis.pillars !== false],
      ["news-section", vis.news !== false]
    ];
    map.forEach(([id, show]) => {
      const el = document.getElementById(id);
      if (el) el.style.display = show ? "" : "none";
    });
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

    if (cs && titleEl) titleEl.textContent = U.pickLang(cs.title, currentLang) || U.tMain("pillarsTitle");
    if (cs && subEl) subEl.textContent = U.pickLang(cs.subtitle, currentLang) || U.tMain("pillarsSub");

    const pillars = (cs && Array.isArray(cs.pillars)) ? cs.pillars.filter(p => p.visible !== false) : [];
    if (!pillars.length) {
      sec.style.display = "none";
      return;
    }
    sec.style.display = "";
    grid.innerHTML = pillars.map(pl => `
      <article class="pillar-card ${pl.goldTop ? "gold-top" : ""}">
        <div class="pillar-icon-badge">
          <img src="${U.escapeHtml(pl.icon || "images/icon-about.png")}" alt="" />
        </div>
        <h3>${U.escapeHtml(U.pickLang(pl.title, currentLang))}</h3>
        <p>${U.escapeHtml(U.pickLang(pl.desc, currentLang))}</p>
        <button type="button" class="pillar-btn" data-modal="${U.escapeHtml(pl.modalTarget || "modal-about")}">${U.escapeHtml(U.pickLang(pl.btnLabel, currentLang))}</button>
      </article>
    `).join("");
  }


  let greetingsFilter = "all"; // all | greeting | condolence

  const GREETINGS_UI = {
    nb: {
      title: "💐 Hilsener & kondolanser",
      sub: "Nyeste hilsener og kondolanser til familiene i Harstad",
      allBtn: "Vis alle hilsener & kondolanser",
      allPill: "Alle",
      grPill: "🎉 Hilsener",
      coPill: "🕊️ Kondolanser"
    },
    en: {
      title: "💐 Greetings & Condolences",
      sub: "Latest greetings and condolences for families in Harstad",
      allBtn: "View all greetings & condolences",
      allPill: "All",
      grPill: "🎉 Greetings",
      coPill: "🕊️ Condolences"
    },
    ar: {
      title: "💐 مناسبات اجتماعية",
      sub: "أحدث التهاني والمواساة لأسر الجالية في هارستاد",
      allBtn: "عرض جميع المناسبات الاجتماعية",
      allPill: "الكل",
      grPill: "🎉 التهاني",
      coPill: "🕊️ التعازي"
    },
    ur: {
      title: "💐 مبارکباد اور تعزیت",
      sub: "ہارسٹاڈ کے خاندانوں کے لیے تازہ ترین مبارکباد اور تعزیت",
      allBtn: "تمام مبارکباد اور تعزیت دیکھیں",
      allPill: "سب",
      grPill: "🎉 مبارکباد",
      coPill: "🕊️ تعزیت"
    },
    so: {
      title: "💐 Hambalyo & Tacsi",
      sub: "Hambalyadii iyo tacsadii ugu dambaysay ee qoysaska Harstad",
      allBtn: "Eeg dhammaan hambalyada & tacsida",
      allPill: "Dhammaan",
      grPill: "🎉 Hambalyo",
      coPill: "🕊️ Tacsi"
    },
    tr: {
      title: "💐 Tebrikler & Taziye",
      sub: "Harstad aileleri için en güncel tebrik ve taziye kartları",
      allBtn: "Tüm tebrik ve taziyeleri gör",
      allPill: "Tümü",
      grPill: "🎉 Tebrikler",
      coPill: "🕊️ Taziye"
    },
    ku: {
      title: "💐 Pîrozbahî & Sersaxî",
      sub: "Pîrozbahî û sersaxiyên herî dawî ji bo malbatên li Harstad",
      allBtn: "Hemû pîrozbahî û sersaxiyan bibîne",
      allPill: "Hemû",
      grPill: "🎉 Pîrozbahî",
      coPill: "🕊️ Sersaxî"
    }
  };

  function getSortedGreetings() {
    const arr = (S.get().greetings || []).slice();
    return arr.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  }


  const GREETING_FALLBACKS = {
    gr_3: {
      nb: { title: "Gratulerer med høytiden til familiene i Harstad", message: "Styret ved Nor Kultursenter sender de varmeste hilsener og ønsker om fred, glede og velsignelse." },
      en: { title: "Warmest Eid & Holiday Greetings to Families in Harstad", message: "The board of Nor Kultursenter extends warm wishes for peace, joy, and blessings to all families." },
      ur: { title: "ہارسٹاڈ کے خاندانوں کو عید مبارک", message: "نور کلچرل سینٹر کی انتظامیہ تمام خاندانوں کو دل کی گہرائیوں سے مبارکباد پیش کرتی ہے۔" },
      so: { title: "Ciid Mubarak qoysaska reer Harstad", message: "Guddiga Nor Kultursenter wuxuu hambalyo iyo duco u dirayaa dhammaan qoysaska." },
      tr: { title: "Harstad ailelerine mübarek bayram dileklerimizle", message: "Nor Kultursenter yönetimi tüm ailelere sağlık, huzur ve bereket diler." },
      ku: { title: "Cejna we pîroz be ji bo malbatên li Harstad", message: "Desteya rêveber a Nor Kultursenter pîrozbahiyeke germ pêşkêşî hemû malbatan dike." },
      ar: { title: "تهانينا بحلول العيد المبارك لأسر الجالية في هارستاد", message: "يتقدم مجلس إدارة مركز نور الثقافي بأصدق التهاني والتبريكات لجميع الأسر والأبناء، سائلين الله أن يعيده بالخير واليمن والبركات." }
    },
    gr_2: {
      nb: { title: "Gratulerer med bryllupet til familien i fellesskapet", message: "Vi ønsker ekteparet et liv fylt med kjærlighet, harmoni og velsignelse." },
      en: { title: "Congratulations on the Blessed Marriage", message: "May Allah bless the couple and unite them in goodness and happiness." },
      ur: { title: "نکاح و شادی کی دلی مبارکباد", message: "اللہ تعالیٰ نوبیاہتا جوڑے کو برکت، محبت اور سکون عطا فرمائے۔" },
      so: { title: "Hambalyo aroos barakaysan", message: "Alle ha barakeeyo lamaanaha cusub, khayr iyo farxadna ha mideeyo." },
      tr: { title: "Mutlu evlilik için en içten tebriklerimizle", message: "Allah çiftimize saadet, muhabbet ve bereket versin." },
      ku: { title: "Pîrozbahiyeke ji dil ji bo zewaca pîroz", message: "Xwedê bereketa xwe bide ser zewaca wan." },
      ar: { title: "مبارك الزواج السعيد لأسرة المركز الكريمة", message: "بارك الله لكما وبارك عليكما وجمع بينكما في خير، وألف مبروك للأسرة الكريمة." }
    },
    gr_1: {
      nb: { title: "Våre varmeste kondolanser ved bortgang i fellesskapet", message: "Vi lyser fred over minnet og ber om styrke og tålmodighet for familien." },
      en: { title: "Heartfelt Condolences to the Bereaved Family", message: "To Allah we belong and to Him we return; may the departed rest in mercy and peace." },
      ur: { title: "مرحوم کے اہلِ خانہ سے دلی تعزیت", message: "انا للہ وانا الیہ راجعون؛ اللہ مرحوم کی مغفرت فرمائے اور اہلِ خانہ کو صبر دے۔" },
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
    const apiMap = { nb: "no", en: "en", ar: "ar", ur: "ur", so: "so", tr: "tr", ku: "ku" };
    const toCode = apiMap[targetLang] || "no";
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(sourceText.slice(0, 480))}&langpair=ar|${toCode}`;
    fetch(url)
      .then(r => r.ok ? r.json() : null)
      .then(j => {
        const translated = j && j.responseData && j.responseData.translatedText;
        if (translated && !/MYMEMORY WARNING/i.test(translated) && translated.trim() !== sourceText.trim()) {
          _grRuntimeTransCache[cacheKey] = translated.trim();
          if (item && item[field] && typeof item[field] === "object") {
            item[field][targetLang] = translated.trim();
            try { S.save(true); } catch {}
          }
          renderGreetingsSection();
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
    const isUnTranslatedArabic = currentLang !== "ar" && currentLang !== "ur" && isArabicScriptText(rawVal);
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
        en: { title: "Condolences", message: "May the departed rest in mercy and peace." },
        ur: { title: "تعزیت", message: "اللہ مرحوم کی مغفرت فرمائے اور اہلِ خانہ کو صبر دے۔" },
        so: { title: "Tacsi", message: "Eebbe ha u naxariisto marxuumka." },
        tr: { title: "Başsağlığı", message: "Merhuma rahmet, ailesine sabır dileriz." },
        ku: { title: "Sersaxî", message: "Xwedê rehma xwe lê bike." }
      }[currentLang];
      if (condFb && condFb[field] && !srcForTrans) return condFb[field];
    }

    return rawVal || U.pickLang(obj, currentLang);
  }

  function buildGreetingCardHtml(item) {
    const isCond = item.type === "condolence";
    const badge = isCond
      ? (currentLang === "ar" ? "🕊️ تعزية ومواساة" : "🕊️ Kondolanse")
      : (currentLang === "ar" ? "🎉 تهنئة" : "🎉 Hilsen");
    return `
      <article class="news-card">
        <div class="news-thumb-wrap">
          <img src="${item.image || ""}" class="news-thumb" alt="${U.escapeHtml(resolveGreetingField(item, "title"))}" />
          <img src="images/logo.png" class="img-watermark" alt="" />
          <span class="news-cat-tag">${U.escapeHtml(badge)}</span>
        </div>
        <div class="news-body">
          <div class="news-meta"><span>📅 ${U.escapeHtml(item.date || "")}</span></div>
          <h3 class="news-card-title">${U.escapeHtml(resolveGreetingField(item, "title"))}</h3>
          <p class="news-card-excerpt">${U.escapeHtml(resolveGreetingField(item, "message"))}</p>
        </div>
      </article>`;
  }

  function renderGreetingsSection() {
    const ui = GREETINGS_UI[currentLang] || GREETINGS_UI.nb;
    const tEl = document.getElementById("greetings-section-title");
    const sEl = document.getElementById("greetings-section-sub");
    const bEl = document.getElementById("btn-open-all-greetings");
    const mEl = document.getElementById("greetings-modal-title");
    const customTitle = (S.get().settings && S.get().settings.greetingsTitle && S.get().settings.greetingsTitle[currentLang]);
    if (tEl) tEl.textContent = (customTitle && customTitle.trim()) ? customTitle.trim() : ui.title;
    if (sEl) sEl.textContent = ui.sub;
    if (bEl) bEl.textContent = ui.allBtn;
    if (mEl) mEl.textContent = ui.title;

    const homeGrid = document.getElementById("home-greetings-grid");
    if (homeGrid) {
      homeGrid.innerHTML = getSortedGreetings().slice(0, 3).map(buildGreetingCardHtml).join("");
    }
  }

  function renderGreetingsModal() {
    const ui = GREETINGS_UI[currentLang] || GREETINGS_UI.nb;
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

  function refreshAllViews() {
    applySectionVisibility();
    renderTicker();
    renderClockAndPrayers();
    renderWeatherUI();
    renderHeroCarousel();
    renderWisdomCard();
    renderPillarsSection();
    renderHomeNews();
    renderGreetingsSection();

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
    const today = new Date().toISOString().slice(0, 10);
    const activeItems = (store.ticker || []).filter(tk => {
      if (!tk.active) return false;
      if (tk.startDate && today < tk.startDate) return false;
      if (tk.endDate && today > tk.endDate) return false;
      return true;
    });

    const texts = activeItems.map(tk => U.pickLang(tk.text, currentLang)).filter(Boolean);
    if (!texts.length) {
      texts.push(`${U.tMain("brandName")} — ${U.tMain("footerAddress")}`);
    }

    const sec = (store.settings && Number(store.settings.tickerSpeedSec)) || 72;
    track.style.setProperty("--ticker-duration", `${Math.max(25, sec)}s`);
    const unit = texts.map(txt => `<span class="ticker-item">${U.escapeHtml(txt)}</span>`).join(`<span class="ticker-sep">✦</span>`);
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
    const locale = (lang === "ar" || lang === "ur") ? "ar-SA" : "en-US";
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

  function formatLocalizedDate(dateObj, lang) {
    const localeMap = {
      nb: "nb-NO", en: "en-GB", ar: "ar-EG", ur: "ur-PK", so: "so-SO", tr: "tr-TR", ku: "ku"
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

  function renderClockAndPrayers() {
    const p = getHarstadNowParts();
    const clockEl = document.getElementById("live-digital-clock");
    if (clockEl) {
      clockEl.textContent = `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}:${String(p.second).padStart(2, "0")}`;
    }

    const dateEl = document.getElementById("prayer-date-display");
    if (dateEl) {
      const gregStr = formatLocalizedDate(p.now, currentLang);
      const hijriStr = formatHijriDate(p.now, currentLang);
      const noteStr = currentLang === "ar" ? "±1 يوم حسب الرؤية" : "±1d moon sighting";
      dateEl.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:2px;line-height:1.3;">
          <span style="font-weight:700;">${U.escapeHtml(gregStr)}</span>
          <span style="font-size:0.78rem;color:var(--gold-dark, #a6761d);font-weight:700;" dir="auto">🌙 ${U.escapeHtml(hijriStr)} <small style="opacity:0.78;font-weight:600;">(${U.escapeHtml(noteStr)})</small></span>
        </div>`;
    }

    if (!window.TawkitEngine) return;
    const todayTimes = window.TawkitEngine.computeDay(p.year, p.month, p.day);
    const offsets = window.TawkitEngine.getIqamahOffsets();

    // Update Sunrise & Sunset accurately from live solar data or calibrated Tawkit schedule (never blank "—")
    const srEl = document.getElementById("sun-sunrise");
    const ssEl = document.getElementById("sun-sunset");
    if (srEl) srEl.textContent = liveWeather.sunrise || todayTimes.sunrise || "06:20";
    if (ssEl) ssEl.textContent = liveWeather.sunset || todayTimes.maghrib || "17:18";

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
      // Next prayer is tomorrow's Fajr
      const tmr = new Date(p.now.getTime() + 86400000);
      const tmrTimes = window.TawkitEngine.computeDay(tmr.getFullYear(), tmr.getMonth() + 1, tmr.getDate());
      nextKey = "fajr";
      nextDiff = (86400 - nowSecs) + timeToSecs(tmrTimes.fajr);
      prayers[0].nextDisplayTime = tmrTimes.fajr;
    }

    const listEl = document.getElementById("prayer-times-list");
    if (!listEl) return;

    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const isFridayHarstad = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay() === 5;
    const jumuahRowHtml = isFridayHarstad ? `
      <div class="prayer-row">
        <div class="prayer-name-wrap">🕌 <span>${U.escapeHtml(U.tMain("jumuah"))}</span></div>
        <div class="prayer-time-wrap"><span class="prayer-time-val">${U.escapeHtml(jumuahTime)}</span></div>
      </div>` : "";
    const rowsHtml = prayers.map(pr => {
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
            ${isNext ? `<span class="prayer-countdown">${formatCountdown(nextDiff)}</span>` : `<span class="prayer-iqamah-note">+${pr.iq}m (${iqTime})</span>`}
            <span class="prayer-time-val">${U.escapeHtml(pr.time)}</span>
          </div>
        </div>`;
    }).join("") + jumuahRowHtml;

    listEl.innerHTML = rowsHtml;
  }

  // =========================================================================
  // 5. LIVE WEATHER FOR HARSTAD (MET Norway / Yr.no + Open-Meteo Fallback)
  // =========================================================================
  function mapWeatherSymbol(code, isMetSymbol) {
    if (isMetSymbol) {
      const s = String(code || "").toLowerCase();
      if (s.includes("thunder")) return { icon: "⛈️", key: "wxThunder" };
      if (s.includes("sleet")) return { icon: "🌨️", key: "wxSleet" };
      if (s.includes("snow")) return { icon: "❄️", key: "wxSnow" };
      if (s.includes("rain") || s.includes("drizzle")) return { icon: "🌧️", key: "wxRain" };
      if (s.includes("fog")) return { icon: "🌫️", key: "wxFog" };
      if (s.includes("partlycloudy") || s.includes("fair")) return { icon: "⛅", key: "wxPartly" };
      if (s.includes("cloudy")) return { icon: "☁️", key: "wxCloudy" };
      return { icon: "☀️", key: "wxClear" };
    }
    // WMO Weather interpretation codes (Open-Meteo MET Norway model)
    const c = Number(code);
    if (c === 0) return { icon: "☀️", key: "wxClear" };
    if (c === 1 || c === 2) return { icon: "⛅", key: "wxPartly" };
    if (c === 3) return { icon: "☁️", key: "wxCloudy" };
    if (c === 45 || c === 48) return { icon: "🌫️", key: "wxFog" };
    if ((c >= 51 && c <= 65) || (c >= 80 && c <= 82)) return { icon: "🌧️", key: "wxRain" };
    if (c === 66 || c === 67) return { icon: "🌨️", key: "wxSleet" };
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return { icon: "❄️", key: "wxSnow" };
    if (c >= 95) return { icon: "⛈️", key: "wxThunder" };
    return { icon: "⛅", key: "wxPartly" };
  }

  function renderWeatherUI() {
    const tempEl = document.getElementById("weather-temp");
    const statusEl = document.getElementById("weather-status-display");
    if (tempEl) {
      tempEl.textContent = liveWeather.temp !== null ? `${Math.round(liveWeather.temp)}°C` : "-1°C";
    }
    if (statusEl) {
      const info = mapWeatherSymbol(liveWeather.code, liveWeather.isMet);
      statusEl.innerHTML = `${info.icon} <span id="weather-desc-text">${U.escapeHtml(U.tMain(info.key))}</span>`;
    }
  }

  async function fetchLiveWeather() {
    // Primary: Open-Meteo using MET Norway Nordic model (identical source to Yr.no, CORS-friendly)
    try {
      const omUrl = "https://api.open-meteo.com/v1/forecast?latitude=68.7983&longitude=16.5416&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=Europe%2FOslo&models=metno_seamless";
      const r = await fetch(omUrl);
      if (r.ok) {
        const d = await r.json();
        if (d && d.current) {
          liveWeather.temp = d.current.temperature_2m;
          liveWeather.code = d.current.weather_code;
          liveWeather.isMet = false;
          liveWeather.loaded = true;
          if (d.daily && d.daily.sunrise && d.daily.sunrise[0] && d.daily.sunrise[0].includes("T")) {
            const sr = d.daily.sunrise[0].split("T")[1].slice(0, 5);
            const ss = d.daily.sunset[0].split("T")[1].slice(0, 5);
            // During Polar Night Open-Meteo may return identical/empty times; only override if distinct valid daylight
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
      const r2 = await fetch(metUrl);
      if (r2.ok) {
        const j = await r2.json();
        const ts = j.properties.timeseries[0];
        liveWeather.temp = ts.data.instant.details.air_temperature;
        liveWeather.code = (ts.data.next_1_hours && ts.data.next_1_hours.summary.symbol_code) || "partlycloudy_day";
        liveWeather.isMet = true;
        liveWeather.loaded = true;
        renderWeatherUI();
      }
    } catch {
      renderWeatherUI();
    }
  }

  // =========================================================================
  // 6. LIVE NOK EXCHANGE RATES (USD & EUR)
  // =========================================================================
  async function fetchExchangeRates() {
    const usdEl = document.getElementById("fx-usd");
    const eurEl = document.getElementById("fx-eur");
    try {
      const r = await fetch("https://api.frankfurter.app/latest?from=NOK&to=USD,EUR");
      if (r.ok) {
        const j = await r.json();
        if (j && j.rates && j.rates.USD && j.rates.EUR) {
          liveFx.usd = (1 / j.rates.USD).toFixed(2);
          liveFx.eur = (1 / j.rates.EUR).toFixed(2);
        }
      }
    } catch {
      try {
        const r2 = await fetch("https://open.er-api.com/v6/latest/NOK");
        if (r2.ok) {
          const j2 = await r2.json();
          if (j2 && j2.rates && j2.rates.USD && j2.rates.EUR) {
            liveFx.usd = (1 / j2.rates.USD).toFixed(2);
            liveFx.eur = (1 / j2.rates.EUR).toFixed(2);
          }
        }
      } catch {}
    }
    if (usdEl) usdEl.textContent = liveFx.usd ? `${liveFx.usd}` : "10.85";
    if (eurEl) eurEl.textContent = liveFx.eur ? `${liveFx.eur}` : "11.65";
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

  function renderHeroCarousel() {
    const slidesWrap = document.getElementById("hero-carousel-slides");
    const dotsWrap = document.getElementById("carousel-dots");
    if (!slidesWrap || !dotsWrap) return;

    const store = S.get();
    const maxSlides = (store.settings && store.settings.maxHeroSlides) || 6;
    const slides = (store.news || []).slice(0, maxSlides);
    if (!slides.length) return;
    if (heroSlideIdx >= slides.length) heroSlideIdx = 0;

    slidesWrap.innerHTML = slides.map((item, idx) => `
      <div class="carousel-slide ${idx === heroSlideIdx ? "active" : ""}" data-slide-idx="${idx}">
        <img src="${item.image || "images/mosque-exterior.jpg"}" alt="${U.escapeHtml(resolveGreetingField(item, "title"))}" />
        <img src="images/logo.png" class="img-watermark" alt="" />
        <div class="carousel-overlay" style="padding:14px 18px;">
          <span class="carousel-cat-pill">${U.escapeHtml(getCategoryLabel(item.category))}</span>
          <h2 class="carousel-title" style="margin:4px 0 8px;">${U.escapeHtml(U.pickLang(item.title, currentLang))}</h2>
          <div class="carousel-controls">
            <button type="button" class="carousel-btn-read" data-open-article="${item.id}">${U.escapeHtml(U.tMain("readMore"))} →</button>
            <span style="font-size:0.78rem;opacity:0.85;">${U.escapeHtml(item.date)}</span>
          </div>
        </div>
      </div>
    `).join("");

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

  function startHeroTimer(count) {
    if (heroTimer) clearInterval(heroTimer);
    if (count <= 1) return;
    const sec = (S.get().settings && S.get().settings.carouselIntervalSec) || 40;
    heroTimer = setInterval(() => goToHeroSlide(heroSlideIdx + 1), sec * 1000);
  }

  function getTodayHarstadISO() {
    const p = getHarstadNowParts();
    return `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
  }

  function getActiveWisdomPool() {
    const builtin = window.NKS_WISDOM_ITEMS || [];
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
    if (elAr) elAr.textContent = w.arabic || "";
    if (elTxt) elTxt.textContent = U.pickLang(w.text, currentLang);
    if (elRef) elRef.textContent = U.pickLang(w.ref, currentLang);
    if (elSea) elSea.textContent = U.pickLang(w.season, currentLang);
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
      if (!wisdomPaused) advanceWisdomSmoothly();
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
    return `
      <article class="news-card">
        <div class="news-thumb-wrap">
          <img src="${item.image || "images/mosque-exterior.jpg"}" class="news-thumb" alt="${U.escapeHtml(resolveGreetingField(item, "title"))}" />
          <img src="images/logo.png" class="img-watermark" alt="" />
          <span class="news-cat-tag">${U.escapeHtml(getCategoryLabel(item.category))}</span>
        </div>
        <div class="news-body">
          <div class="news-meta">
            <span>📅 ${U.escapeHtml(item.date)}</span>
            ${pdfBadge}
          </div>
          <h3 class="news-card-title">${U.escapeHtml(resolveGreetingField(item, "title"))}</h3>
          <p class="news-card-excerpt">${U.escapeHtml(U.pickLang(item.excerpt, currentLang))}</p>
          <div class="news-card-actions">
            <button type="button" class="btn btn-outline btn-sm" data-open-article="${item.id}">${U.escapeHtml(U.tMain("readMore"))}</button>
            <button type="button" class="btn btn-sm" style="background:#f1f5f9;color:var(--andalus-deep);" data-print-article-id="${item.id}" title="${U.escapeHtml(U.tMain("printArticle"))}">🖨️</button>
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

    const filtered = (store.news || []).filter(n => homeNewsCat === "all" || n.category === homeNewsCat);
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
    const filtered = (store.news || []).filter(n => {
      if (archiveNewsCat !== "all" && n.category !== archiveNewsCat) return false;
      if (!q) return true;
      const text = `${U.pickLang(n.title, currentLang)} ${U.pickLang(n.excerpt, currentLang)} ${U.pickLang(n.body, currentLang)}`.toLowerCase();
      return text.includes(q);
    });
    gridEl.innerHTML = filtered.map(buildNewsCardHtml).join("");
  }

  function renderArticleBodyWithInlineImages(item) {
    const rawBody = U.pickLang(item.body, currentLang) || U.pickLang(item.excerpt, currentLang);
    const inlines = item.inlineImages || [];
    const usedIdx = new Set();

    const paragraphs = rawBody.split(/\n+/).map(p => p.trim()).filter(Boolean);
    const blocks = paragraphs.map(p => {
      const m = p.match(/^\[IMG(\d+)\]$/i);
      if (m) {
        const idx = parseInt(m[1], 10) - 1;
        if (inlines[idx]) {
          usedIdx.add(idx);
          return `<div class="article-inline-img-wrap"><img src="${inlines[idx]}" class="inline-photo" alt="" /><img src="images/logo.png" class="img-watermark" alt="" /></div>`;
        }
        return "";
      }
      return `<p>${U.escapeHtml(p)}</p>`;
    });

    // Append any extra inline images that were uploaded without explicit [IMGx] tags
    inlines.forEach((src, idx) => {
      if (!usedIdx.has(idx)) {
        blocks.push(`<div class="article-inline-img-wrap"><img src="${src}" class="inline-photo" alt="" /><img src="images/logo.png" class="img-watermark" alt="" /></div>`);
      }
    });

    return blocks.join("");
  }

  function openArticleDetail(id) {
    const item = (S.get().news || []).find(n => n.id === id);
    if (!item) return;
    activeArticleId = id;
    const titleEl = document.getElementById("article-modal-title");
    const bodyEl = document.getElementById("article-modal-body");
    if (titleEl) titleEl.textContent = U.pickLang(item.title, currentLang);

    const pdfBlock = item.pdfUrl ? `
      <div style="margin-top:16px;padding:12px;border:1px solid var(--border);border-radius:10px;background:#f4f8fc;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <span>📄 <strong>${U.escapeHtml(item.pdfName || "Attachment.pdf")}</strong></span>
        <div style="display:flex;gap:8px;">
          <a href="${item.pdfUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">${U.escapeHtml(U.tMain("downloadPdf"))}</a>
          <a href="${item.pdfUrl}" download="${U.escapeHtml(item.pdfName || "document.pdf")}" class="btn btn-primary btn-sm">⬇️ PDF</a>
        </div>
      </div>` : "";

    if (bodyEl) {
      bodyEl.innerHTML = `
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;font-size:0.85rem;color:var(--ink-muted);">
          <span class="board-role-badge">${U.escapeHtml(getCategoryLabel(item.category))}</span>
          <span>📅 ${U.escapeHtml(item.date)}</span>
        </div>
        <div class="article-inline-img-wrap" style="margin-top:0;">
          <img src="${item.image || "images/mosque-exterior.jpg"}" class="inline-photo" alt="" />
          <img src="images/logo.png" class="img-watermark" alt="" />
        </div>
        <div class="article-content-block">${renderArticleBodyWithInlineImages(item)}</div>
        ${pdfBlock}
      `;
    }
    const modal = document.getElementById("modal-article");
    if (modal) modal.classList.add("open");
  }

  function printArticleById(id) {
    const item = (S.get().news || []).find(n => n.id === id);
    const pr = document.getElementById("print-root");
    if (!item || !pr) return;
    const isRtl = document.documentElement.dir === "rtl";
    pr.innerHTML = `
      <div dir="${isRtl ? "rtl" : "ltr"}" style="font-family:Cairo,sans-serif;padding:4mm;">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #0b2239;padding-bottom:8px;margin-bottom:14px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="images/logo.png" style="width:54px;height:54px;border-radius:8px;" />
            <div>
              <div style="font-size:13pt;font-weight:800;">${U.escapeHtml(U.tMain("footerOrgName"))}</div>
              <div style="font-size:8.5pt;color:#444;">${U.escapeHtml(U.tMain("footerAddress"))} • ${U.escapeHtml(U.tMain("footerOrgNr"))}</div>
            </div>
          </div>
          <div style="font-size:9pt;text-align:end;">
            <div><strong>${U.escapeHtml(getCategoryLabel(item.category))}</strong></div>
            <div>${U.escapeHtml(item.date)}</div>
          </div>
        </div>
        <h1 style="font-size:16pt;margin:0 0 10px;">${U.escapeHtml(U.pickLang(item.title, currentLang))}</h1>
        <img src="${item.image || "images/mosque-exterior.jpg"}" style="width:100%;max-height:260px;object-fit:cover;border-radius:8px;margin-bottom:12px;" />
        <div style="font-size:10.5pt;line-height:1.7;">${renderArticleBodyWithInlineImages(item)}</div>
      </div>`;
    window.print();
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
      rows.push(`
        <tr style="${isFri ? "font-weight:800;background:#fdf6e7;" : ""}">
          <td>${String(d).padStart(2, "0")}.${String(month).padStart(2, "0")}</td>
          <td>${U.escapeHtml(t.fajr)}</td>
          <td>${U.escapeHtml(t.sunrise)}</td>
          <td>${U.escapeHtml(t.dhuhr)}</td>
          <td>${U.escapeHtml(t.asr)}</td>
          <td>${U.escapeHtml(t.maghrib)}</td>
          <td>${U.escapeHtml(t.isha)}</td>
        </tr>`);
    }

    const monthTitle = new Intl.DateTimeFormat(currentLang === "ar" ? "ar-EG" : (currentLang === "en" ? "en-GB" : "nb-NO"), {
      month: "long", year: "numeric"
    }).format(new Date(year, month - 1, 1));

    const tableHtml = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:2px solid #0b2239;padding-bottom:8px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="images/logo.png" style="width:50px;height:50px;border-radius:8px;object-fit:cover;" />
          <div>
            <h4 style="margin:0;font-size:1.05rem;">${U.escapeHtml(U.tMain("prayerTitle"))} — ${U.escapeHtml(monthTitle)} <span style="font-size:0.86rem;color:#8a6116;">(${U.escapeHtml(formatHijriDate(new Date(year, month - 1, 15), currentLang))})</span></h4>
            <div style="font-size:0.8rem;color:#444;">${U.escapeHtml(U.tMain("footerAddress"))} • ${U.escapeHtml(U.tMain("jumuah"))}: ${U.escapeHtml(jumuahTime)}</div>
          </div>
        </div>
        <div style="font-size:0.78rem;color:#444;">${U.escapeHtml(U.tMain("sourceTawkit"))}</div>
      </div>
      <div class="table-responsive">
        <table class="data-table print-prayer-table">
          <thead>
            <tr>
              <th>#</th>
              <th>${U.escapeHtml(U.tMain("fajr"))}</th>
              <th>${U.escapeHtml(U.tMain("sunriseLabel"))}</th>
              <th>${U.escapeHtml(U.tMain("dhuhr"))}</th>
              <th>${U.escapeHtml(U.tMain("asr"))}</th>
              <th>${U.escapeHtml(U.tMain("maghrib"))}</th>
              <th>${U.escapeHtml(U.tMain("isha"))}</th>
            </tr>
          </thead>
          <tbody>${rows.join("")}</tbody>
        </table>
      </div>`;

    body.innerHTML = tableHtml;
    body.dataset.printHtml = tableHtml;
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

  function renderQuranSchoolModal() {
    const body = document.getElementById("quran-school-body");
    if (!body) return;
    const qs = S.get().quranSchool || {};
    const kn = qs.knight || {};
    const qNews = (S.get().news || []).filter(n => n.category === "quran");

    const archiveHtml = (qs.knightArchive || []).length ? `
      <h4 style="margin:16px 0 8px;color:var(--andalus-deep);">🏅 ${U.escapeHtml(U.tMain("knightArchive"))}</h4>
      <div class="board-grid">
        ${qs.knightArchive.map(a => `
          <div class="board-card">
            <span class="board-role-badge">${U.escapeHtml(U.pickLang(a.month, currentLang))}</span>
            <h4 dir="auto">⭐ ${U.escapeHtml(getVerbatimKnightName(a.name))}</h4>
            <p class="board-bio">${U.escapeHtml(U.pickLang(a.message, currentLang))}</p>
          </div>
        `).join("")}
      </div>` : "";

    body.innerHTML = `
      <div class="knight-banner">
        <img src="${kn.photo || "images/activity-school.jpg"}" class="knight-photo" alt="${U.escapeHtml(kn.name || "")}" />
        <div class="knight-info">
          <span class="knight-badge">🏆 ${U.escapeHtml(U.tMain("knightTitle"))} — ${U.escapeHtml(U.pickLang(kn.month, currentLang))}</span>
          <h4 dir="auto">🌟 ${U.escapeHtml(getVerbatimKnightName(kn.name))}</h4>
          <p style="margin:0 0 6px;font-size:0.9rem;color:var(--ink);">${U.escapeHtml(U.pickLang(kn.message, currentLang))}</p>
          <small style="color:var(--ink-muted);">${U.escapeHtml(U.tMain("knightSubtitle"))}</small>
        </div>
      </div>

      <div class="alert-box alert-info">🕒 <strong>${U.escapeHtml(U.pickLang(qs.schedule, currentLang))}</strong></div>
      <p style="font-size:0.95rem;line-height:1.75;">${U.escapeHtml(U.pickLang(qs.description, currentLang))}</p>

      ${archiveHtml}

      ${qNews.length ? `<h4 style="margin:20px 0 10px;color:var(--andalus-deep);">📖 ${U.escapeHtml(U.tMain("catQuran"))}</h4><div class="news-grid">${qNews.map(buildNewsCardHtml).join("")}</div>` : ""}
    `;
  }

  function renderMosqueModal() {
    const body = document.getElementById("mosque-modal-body");
    if (!body) return;
    const sp = (S.get().staticPages && S.get().staticPages.mosque) || {};
    body.innerHTML = `
      <div class="form-grid-2" style="align-items:center;margin-bottom:16px;">
        <div>${U.pickLang(sp, currentLang)}</div>
        <div style="background:#f4f8fc;border:1.5px solid var(--gold);border-radius:14px;padding:16px;text-align:center;">
          <h4 style="margin:0 0 8px;color:var(--andalus-deep);">🧭 ${U.escapeHtml(U.tMain("qiblaTitle"))}</h4>
          <svg viewBox="0 0 140 140" width="120" height="120" style="margin:0 auto 8px;display:block;">
            <circle cx="70" cy="70" r="62" fill="#0b2239" stroke="#c99738" stroke-width="3"/>
            <text x="70" y="22" fill="#e3b963" font-size="11" font-weight="800" text-anchor="middle">N</text>
            <text x="70" y="126" fill="#fff" font-size="10" text-anchor="middle">S</text>
            <text x="122" y="74" fill="#fff" font-size="10" text-anchor="middle">E</text>
            <text x="18" y="74" fill="#fff" font-size="10" text-anchor="middle">W</text>
            <g transform="rotate(146 70 70)">
              <polygon points="70,22 77,70 63,70" fill="#c99738"/>
              <polygon points="70,114 75,70 65,70" fill="#4b6b8a"/>
            </g>
            <circle cx="70" cy="70" r="5" fill="#fff"/>
          </svg>
          <p style="margin:0;font-size:0.84rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("qiblaDesc"))}</p>
        </div>
      </div>
      <div class="gallery-grid">
        <div class="gallery-card"><div class="gallery-media-wrap"><img src="images/mosque-exterior.jpg" alt="" /></div></div>
        <div class="gallery-card"><div class="gallery-media-wrap"><img src="images/mosque-hall-1.jpg" alt="" /></div></div>
        <div class="gallery-card"><div class="gallery-media-wrap"><img src="images/mosque-hall-2.jpg" alt="" /></div></div>
      </div>
      <div style="margin-top:14px;text-align:center;">
        <a href="https://maps.google.com/?q=Strandgata+19,+9405+Harstad,+Norway" target="_blank" rel="noopener" class="btn btn-primary">📍 Strandgata 19, 9405 Harstad (Google Maps)</a>
      </div>
    `;
  }

  function renderGalleryModal() {
    const filtersEl = document.getElementById("gallery-cat-filters");
    const gridEl = document.getElementById("gallery-content-grid");
    if (!filtersEl || !gridEl) return;

    document.querySelectorAll("#gallery-mode-tabs .admin-tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.galMode === galleryMode);
    });

    const cats = [
      ["all", U.tMain("galAll")], ["eid", U.tMain("galEid")], ["ramadan", U.tMain("galRamadan")],
      ["quran", U.tMain("galQuran")], ["women", U.tMain("galWomen")],
      ["general", U.tMain("galGeneral")], ["social", U.tMain("galSocial")]
    ];
    filtersEl.innerHTML = cats.map(([k, lbl]) =>
      `<button type="button" class="filter-pill ${galleryCat === k ? "active" : ""}" data-gal-cat="${k}">${U.escapeHtml(lbl)}</button>`
    ).join("");

    const gal = S.get().gallery || { photos: [], videos: [] };
    if (galleryMode === "photos") {
      const items = (gal.photos || []).filter(p => galleryCat === "all" || p.category === galleryCat);
      gridEl.innerHTML = items.map(p => `
        <div class="gallery-card">
          <div class="gallery-media-wrap">
            <img src="${p.src}" alt="${U.escapeHtml(U.pickLang(p.caption, currentLang))}" />
            <img src="images/logo.png" class="img-watermark" alt="" />
          </div>
          <div class="gallery-caption">${U.escapeHtml(U.pickLang(p.caption, currentLang))}</div>
        </div>
      `).join("");
    } else {
      const vids = (gal.videos || []).filter(v => galleryCat === "all" || v.category === galleryCat);
      gridEl.innerHTML = vids.map(v => {
        const isMp4 = /\.mp4(\?|$)/i.test(v.url || "");
        const media = isMp4
          ? `<video src="${U.escapeHtml(v.url)}" controls></video>`
          : `<iframe src="${U.escapeHtml(v.url)}" allowfullscreen loading="lazy"></iframe>`;
        return `
          <div class="gallery-card">
            <div class="gallery-media-wrap">${media}</div>
            <div class="gallery-caption">${U.escapeHtml(U.pickLang(v.title, currentLang))}</div>
          </div>`;
      }).join("");
    }
  }

  function renderBoardModal() {
    const grid = document.getElementById("board-members-grid");
    if (!grid) return;
    const list = S.get().board || [];
    grid.innerHTML = list.map(m => `
      <article class="board-card">
        <span class="board-role-badge">${U.escapeHtml(U.pickLang(m.roleBadge, currentLang))}</span>
        <h4>${U.escapeHtml(U.pickLang(m.name, currentLang))}</h4>
        <div class="board-contact">
          <span>${U.escapeHtml(U.tMain("boardContactLbl"))}</span>
          <a href="mailto:${U.escapeHtml(m.email)}">${U.escapeHtml(m.email)}</a>
          ${m.phone && !m.phone.includes("000 00") ? ` • <a href="tel:${U.escapeHtml(m.phone)}">${U.escapeHtml(m.phone)}</a>` : ""}
        </div>
        <p class="board-bio">
          <strong>${U.escapeHtml(U.tMain("boardBioLbl"))}</strong> ${U.escapeHtml(U.pickLang(m.bio, currentLang))}
        </p>
      </article>
    `).join("");
  }

  function renderAboutModal() {
    const body = document.getElementById("about-modal-body");
    if (!body) return;
    const sp = (S.get().staticPages && S.get().staticPages.about) || {};
    body.innerHTML = `
      <div style="text-align:center;margin-bottom:14px;">
        <img src="images/logo.png" alt="Logo" style="width:88px;height:88px;border-radius:14px;margin:0 auto 10px;border:2px solid var(--gold);" />
      </div>
      <div style="font-size:0.95rem;line-height:1.75;">${U.pickLang(sp, currentLang)}</div>
    `;
  }


  const BYLAWS_PDF_LABELS = {
    nb: "📄 Last ned PDF",
    en: "📄 Download PDF",
    ar: "📄 تنزيل النظام الأساسي (PDF)",
    ur: "📄 PDF ڈاؤن لوڈ کریں",
    so: "📄 Soo degso PDF",
    tr: "📄 PDF İndir",
    ku: "📄 PDF Daxe"
  };

  const BYLAWS_ADOPTION_NOTICE = {
    nb: "Vedtatt av generalforsamlingen den 06.12.2026",
    en: "Adopted by the General Assembly on 06.12.2026",
    ar: "تم اعتماد النظام الأساسي من خلال الجمعية العمومية بتاريخ 06.12.2026",
    ur: "جنرل اسمبلی کی جانب سے 06.12.2026 کو منظور شدہ",
    so: "Waxaa ansixiyay Golaha Guud taariikhdu markay ahayd 06.12.2026",
    tr: "06.12.2026 tarihinde Genel Kurul tarafından kabul edilmiştir",
    ku: "Di 06.12.2026 de ji aliyê Civata Giştî ve hatiye pejirandin"
  };

  function getBylawsAdoptionText(lang) {
    return BYLAWS_ADOPTION_NOTICE[lang] || BYLAWS_ADOPTION_NOTICE.nb;
  }

  function updateBylawsPdfButtonLabel() {
    const btn = document.getElementById("btn-download-bylaws-pdf");
    if (btn) btn.textContent = BYLAWS_PDF_LABELS[currentLang] || BYLAWS_PDF_LABELS.nb;
  }

  function printBylawsFallbackPdf() {
    const pr = document.getElementById("print-root");
    if (!pr || !window.NKS_BYLAWS) return;
    const activeLang = (bylawsShowOriginal || !window.NKS_BYLAWS.languages[currentLang]) ? "nb" : currentLang;
    const chapters = window.NKS_BYLAWS.languages[activeLang] || [];
    const meta = window.NKS_BYLAWS.meta || {};
    const isRtl = activeLang === "ar" || activeLang === "ur";
    pr.innerHTML = `
      <div dir="${isRtl ? "rtl" : "ltr"}" style="font-family:Cairo,Plus Jakarta Sans,sans-serif;padding:4mm;">
        <div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #0b2239;padding-bottom:8px;margin-bottom:10px;">
          <img src="images/logo.png" style="width:52px;height:52px;border-radius:8px;object-fit:cover;" />
          <div>
            <div style="font-size:13pt;font-weight:800;">${U.escapeHtml(meta.orgTitle || "NOR KULTURSENTER HARSTAD")}</div>
            <div style="font-size:8.5pt;color:#444;">${U.escapeHtml(U.tMain("footerAddress"))} • ${U.escapeHtml(U.tMain("footerOrgNr"))}</div>
            <div style="font-size:9pt;font-weight:700;color:#0b2239;margin-top:3px;">${U.escapeHtml(getBylawsAdoptionText(activeLang))}</div>
          </div>
        </div>
        <p style="text-align:center;font-weight:700;margin:0 0 12px;">${U.escapeHtml(meta.bismillah || "")}</p>
        ${chapters.map(ch => `
          <div style="margin-bottom:12px;page-break-inside:avoid;">
            <h3 style="margin:0 0 6px;font-size:11pt;border-bottom:1px solid #ccc;padding-bottom:3px;">${U.escapeHtml(ch.title)}</h3>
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
      </div>`;
    window.print();
  }

  function renderBylawsModal() {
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
        🇳🇴 ${U.escapeHtml(U.pickLang(window.NKS_BYLAWS.meta.showOriginalBtn, currentLang))}
      </button>` : "");

    const activeLang = (bylawsShowOriginal || !window.NKS_BYLAWS.languages[currentLang]) ? "nb" : currentLang;
    const chapters = window.NKS_BYLAWS.languages[activeLang].filter(ch => bylawsCat === "all" || ch.cat === bylawsCat);
    const meta = window.NKS_BYLAWS.meta;

    container.innerHTML = `
      <div class="alert-box alert-info" style="font-size:0.84rem;">
        <div><strong>${U.escapeHtml(meta.orgTitle)}</strong> — ${U.escapeHtml(U.pickLang(meta.legalNote, currentLang))}</div>
        <div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(11,34,57,0.22);font-weight:800;color:var(--andalus-deep);">
          🏛️ ${U.escapeHtml(getBylawsAdoptionText(activeLang))}
        </div>
      </div>
      <div dir="${activeLang === "ar" || activeLang === "ur" ? "rtl" : "ltr"}">
        <p style="text-align:center;font-weight:700;color:var(--andalus-teal);margin-bottom:14px;">${U.escapeHtml(meta.bismillah)}</p>
        ${chapters.map(ch => `
          <section class="bylaw-chapter">
            <h4>${U.escapeHtml(ch.title)}</h4>
            ${(ch.intro || []).map(p => `<p class="bylaw-clause"><em>${U.escapeHtml(p)}</em></p>`).join("")}
            ${(ch.clauses || []).map(cl => `
              <div class="bylaw-clause">
                <strong>${cl.num}.</strong> ${U.escapeHtml(cl.text)}
                ${(cl.notes || []).map(nt => `<div style="margin:4px 0 4px 16px;color:var(--ink-muted);">${U.escapeHtml(nt)}</div>`).join("")}
                ${(cl.sub && cl.sub.length) ? `<ul class="bylaw-sublist">${cl.sub.map(si => `<li>${U.escapeHtml(si)}</li>`).join("")}</ul>` : ""}
              </div>
            `).join("")}
          </section>
        `).join("")}
      </div>
    `;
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
                <input type="text" id="bid-fnr" class="form-control" maxlength="11" placeholder="DDMMYYXXXXX" required />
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

    body.innerHTML = `
      <div class="alert-box alert-success" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <span>✅ BankID: <strong>${U.escapeHtml(bankIdSession.firstName)} ${U.escapeHtml(bankIdSession.lastName)}</strong> (${U.escapeHtml(bankIdSession.fnr)})</span>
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
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFnr"))} *</label><input type="text" id="mr-fnr" class="form-control" value="${U.escapeHtml(bankIdSession.fnr)}" readonly required /></div>
            <div class="form-group"><label>${currentLang === "ar" ? "تاريخ تقديم طلب الانتساب *" : (currentLang === "en" ? "Application Date *" : "Registreringsdato *")}</label><input type="date" id="mr-date" class="form-control" value="${U.escapeHtml(getTodayHarstadISO())}" readonly required /></div>
            <div class="form-group"><label>${currentLang === "ar" ? "الجنسية *" : (currentLang === "en" ? "Nationality *" : "Nasjonalitet *")}</label><input type="text" id="mr-nat" class="form-control" placeholder="${currentLang === "ar" ? "مثال: سوري / نرويجي..." : "Norsk / Syrisk..."}" required /></div>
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
            <button type="button" id="btn-mr-confirm-final" class="btn btn-gold" style="display:none;flex:1;">✅ ${currentLang === "ar" ? "تأكيد واعتماد طلب الانتساب" : (currentLang === "en" ? "Confirm & Submit Application" : "Bekreft og send inn søknad")}</button>
          </div>
        </form>
      ` : `
        <form id="member-withdraw-form" novalidate>
          <div class="form-grid-2">
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFirstName"))} *</label><input type="text" id="mw-fn" class="form-control" value="${U.escapeHtml(bankIdSession.firstName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblLastName"))} *</label><input type="text" id="mw-ln" class="form-control" value="${U.escapeHtml(bankIdSession.lastName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFnr"))} *</label><input type="text" id="mw-fnr" class="form-control" value="${U.escapeHtml(bankIdSession.fnr)}" readonly required /></div>
            <div class="form-group"><label>${currentLang === "ar" ? "تاريخ طلب الانسحاب *" : (currentLang === "en" ? "Withdrawal Date *" : "Utmeldingsdato *")}</label><input type="date" id="mw-date" class="form-control" value="${U.escapeHtml(getTodayHarstadISO())}" readonly required /></div>
          </div>
          <div class="form-group">
            <label>${U.escapeHtml(U.tMain("withdrawReasonLbl"))} *</label>
            <textarea id="mw-reason" rows="3" class="form-control" placeholder="${currentLang === "ar" ? "يرجى كتابة سبب الانسحاب (حقل إجباري)..." : (currentLang === "en" ? "Please enter your reason for withdrawal (required)..." : "Skriv årsaken til utmelding (obligatorisk)...")}" required></textarea>
          </div>
          <div id="mw-confirm-box" class="alert-box alert-warn" style="display:none;margin-bottom:12px;"></div>
          <div id="mw-msg" style="display:none;margin-bottom:12px;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="submit" id="btn-mw-prepare" class="btn btn-danger" style="flex:1;">${U.escapeHtml(U.tMain("btnSubmitWithdraw"))}</button>
            <button type="button" id="btn-mw-confirm-final" class="btn btn-gold" style="display:none;flex:1;">✅ ${currentLang === "ar" ? "تأكيد واعتماد الانسحاب" : (currentLang === "en" ? "Confirm & Submit Withdrawal" : "Bekreft og send inn utmelding")}</button>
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

      const errRequiredAll = currentLang === "ar"
        ? "❌ جميع حقول النموذج إجبارية التعبئة قبل الحفظ. يرجى تعبئة كافة الحقول المطلوبة."
        : (currentLang === "en"
            ? "❌ All form fields are mandatory before saving. Please fill in every required field."
            : "❌ Alle felt i skjemaet er obligatoriske før lagring. Vennligst fyll ut alle påkrevde felt.");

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
            msg: currentLang === "ar" ? "❌ يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل)." : "❌ Vennligst oppgi et gyldig telefonnummer (minst 8 siffer)."
          };
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return {
            ok: false,
            msg: currentLang === "ar" ? "❌ يرجى إدخال بريد إلكتروني صحيح." : "❌ Vennligst oppgi en gyldig e-postadresse."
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
        const summaryText = currentLang === "ar"
          ? `📋 مراجعة وتأكيد طلب الانتساب: الاسم: ${d.fn} ${d.ln} | الرقم الوطني: ${bankIdSession.fnr} | تاريخ التسجيل: ${d.regDate} | عدد أفراد الأسرة المضافين: ${familyChildrenDraft.length}. اضغط على زر «تأكيد واعتماد طلب الانتساب» لإتمام الحفظ.`
          : `📋 Bekreft søknad om medlemskap: Navn: ${d.fn} ${d.ln} | Fødselsnr.: ${bankIdSession.fnr} | Dato: ${d.regDate} | Familiemedlemmer: ${familyChildrenDraft.length}. Klikk «Bekreft og send inn søknad» for å lagre.`;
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
      const errWithdrawReq = currentLang === "ar"
        ? "❌ جميع الحقول بما فيها سبب الانسحاب إجبارية التعبئة قبل الحفظ."
        : (currentLang === "en"
            ? "❌ All fields including the reason for withdrawal are mandatory before saving."
            : "❌ Alle felt inkludert årsak til utmelding er obligatoriske før lagring.");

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
        mwConfirmBox.textContent = currentLang === "ar"
          ? `⚠️ تأكيد طلب الانسحاب: الاسم: ${d.fn} ${d.ln} | الرقم الوطني: ${bankIdSession.fnr} | تاريخ الانسحاب: ${d.wDate} | السبب: «${d.reason}». اضغط على زر «تأكيد واعتماد الانسحاب» لإتمام الحفظ.`
          : `⚠️ Bekreft utmelding: Navn: ${d.fn} ${d.ln} | Fødselsnr.: ${bankIdSession.fnr} | Dato: ${d.wDate} | Årsak: «${d.reason}». Klikk «Bekreft og send inn utmelding» for å lagre.`;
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
  function renderDonateModal() {
    const body = document.getElementById("donate-modal-body");
    if (!body) return;
    const s = S.get().settings || {};
    const vippsCode = (s.vippsCode || "").trim();
    const isVippsUrl = /^(https?:|vipps:)/i.test(vippsCode);
    const codeLbl = currentLang === "ar" ? "كود / رابط Vipps:" : "Vipps-kode / lenke:";
    const openVippsLbl = currentLang === "ar" ? "فتح في Vipps ↗" : "Åpne i Vipps ↗";

    body.innerHTML = `
      <div style="text-align:center;margin-bottom:14px;">
        <img src="images/icon-vipps.png" alt="Vipps" style="width:74px;height:74px;margin:0 auto 8px;" />
        <p style="margin:0;font-size:0.9rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateNote"))}</p>
      </div>
      <div class="board-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <div style="font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateVippsLbl"))}</div>
            <strong style="font-size:1.35rem;color:var(--vipps);">${U.escapeHtml(s.vippsNumber || "123456")}</strong>
          </div>
          <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(s.vippsNumber || "123456")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
        </div>
        ${vippsCode ? `
          <div style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:0;flex:1;">
              <div style="font-size:0.8rem;color:var(--ink-muted);">${U.escapeHtml(codeLbl)}</div>
              <code style="font-size:0.9rem;color:var(--andalus-deep);word-break:break-all;font-weight:700;">${U.escapeHtml(vippsCode)}</code>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(vippsCode)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
              ${isVippsUrl ? `<a href="${U.escapeHtml(vippsCode)}" target="_blank" rel="noopener" class="btn btn-sm" style="background:var(--vipps);color:#fff;">${U.escapeHtml(openVippsLbl)}</a>` : ""}
            </div>
          </div>` : ""}
        ${s.vippsQrImage ? `<div style="text-align:center;margin-top:12px;"><img src="${s.vippsQrImage}" alt="Vipps QR" style="width:180px;height:180px;object-fit:contain;margin:0 auto;border:1px solid var(--border);border-radius:10px;" /></div>` : ""}
      </div>
      <div class="board-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <div style="font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateBankLbl"))}</div>
            <strong style="font-size:1.15rem;color:var(--andalus-deep);">${U.escapeHtml(s.bankAccount || "4750.00.00000")}</strong>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(s.bankAccount || "4750.00.00000")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
        </div>
      </div>
    `;
  }

  function renderPrivacyModal() {
    const body = document.getElementById("privacy-modal-body");
    if (!body) return;
    body.innerHTML = (window.NKS_PRIVACY_HTML && window.NKS_PRIVACY_HTML[currentLang]) || window.NKS_PRIVACY_HTML.nb;
  }

  function renderSitemapModal() {
    const body = document.getElementById("sitemap-modal-body");
    if (!body) return;
    const links = [
      ["modal-quran-school", "ddQuranSchool"],
      ["modal-mosque", "ddMosque"],
      ["modal-gallery", "ddGallery"],
      ["modal-board", "ddBoard"],
      ["modal-about", "ddAbout"],
      ["modal-bylaws", "ddBylaws"],
      ["modal-membership", "navMember"],
      ["modal-donate", "btnDonate"],
      ["modal-news-archive", "navNews"],
      ["modal-monthly-plan", "monthlyPlanBtn"],
      ["modal-privacy", "footerPrivacy"],
      ["modal-contact", "navContact"]
    ];
    body.innerHTML = `
      <div class="board-grid">
        ${links.map(([mid, key]) => `
          <button type="button" class="btn btn-outline" style="justify-content:flex-start;" data-modal="${mid}">
            🔗 ${U.escapeHtml(U.tMain(key))}
          </button>
        `).join("")}
      </div>`;
  }

  let contactActiveTab = "message"; // "message" (راسلنا) | "help" (طلب المساعدة)

  function renderContactModal() {
    const body = document.getElementById("contact-modal-body");
    if (!body) return;

    const C_TXT = {
      nb: {
        tabMsg: "✉️ Kontakt oss (Send melding)",
        tabHelp: "🤝 Be om hjelp & støtte",
        fullName: "Fullt navn (fornavn og etternavn) *",
        fullNamePh: "Skriv inn hele navnet ditt",
        phone: "Telefonnummer *",
        phonePh: "+47 XXX XX XXX",
        email: "E-postadresse *",
        emailOpt: "E-postadresse (valgfritt)",
        subject: "Emne / Tema",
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
        errFullName: "Vennligst skriv inn både fornavn og etternavn (fullt navn).",
        errPhone: "Vennligst oppgi et gyldig telefonnummer (minst 8 siffer).",
        sentOk: "Forespørselen er klargjort og åpnet i e-postprogrammet ditt. Du kan også kopiere teksten under ved behov:"
      },
      en: {
        tabMsg: "✉️ Contact Us (Send Message)",
        tabHelp: "🤝 Request Help & Support",
        fullName: "Full Name (First & Last Name) *",
        fullNamePh: "Enter your full name",
        phone: "Phone Number *",
        phonePh: "+47 XXX XX XXX",
        email: "Email Address *",
        emailOpt: "Email Address (optional)",
        subject: "Subject / Topic",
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
        errFullName: "Please enter your full name (both first and last name).",
        errPhone: "Please enter a valid phone number (at least 8 digits).",
        sentOk: "Your request has been prepared in your email app. You can also copy the message below if needed:"
      },
      ar: {
        tabMsg: "✉️ راسلنا (استفسار عام)",
        tabHelp: "🤝 طلب المساعدة والدعم",
        fullName: "الاسم الكامل (الاسم الأول واسم العائلة) *",
        fullNamePh: "أدخل اسمك الكامل",
        phone: "رقم الهاتف *",
        phonePh: "+47 XXX XX XXX",
        email: "البريد الإلكتروني *",
        emailOpt: "البريد الإلكتروني (اختياري)",
        subject: "موضوع الرسالة",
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
        errFullName: "يرجى كتابة الاسم كاملاً (الاسم الأول واسم العائلة على الأقل).",
        errPhone: "يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).",
        sentOk: "تم تجهيز رسالتك وفتح تطبيق البريد لإرسالها، كما يمكنك نسخ نصها مباشرة من الأسفل:"
      },
      ur: {
        tabMsg: "✉️ ہم سے رابطہ کریں",
        tabHelp: "🤝 مدد کی درخواست",
        fullName: "مکمل نام (پہلا اور آخری نام) *",
        fullNamePh: "اپنا مکمل نام درج کریں",
        phone: "فون نمبر *",
        phonePh: "+47 XXX XX XXX",
        email: "ای میل *",
        emailOpt: "ای میل (اختیاری)",
        subject: "موضوع",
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
        errFullName: "براہِ کرم اپنا مکمل نام (پہلا اور آخری نام) لکھیں۔",
        errPhone: "براہِ کرم درست فون نمبر درج کریں۔",
        sentOk: "آپ کی درخواست ای میل کے لیے تیار ہو گئی ہے:"
      },
      so: {
        tabMsg: "✉️ Nala Soo Xiriir (Fariin)",
        tabHelp: "🤝 Codso Caawimaad",
        fullName: "Magaca Buuxa (Magaca Hore & Dambe) *",
        fullNamePh: "Geli magacaaga oo buuxa",
        phone: "Lambarka Telefoonka *",
        phonePh: "+47 XXX XX XXX",
        email: "Iimaylka *",
        emailOpt: "Iimaylka (ikhtiyaari)",
        subject: "Mawduuca",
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
        errFullName: "Fadlan geli magacaaga oo buuxa (magaca hore iyo kan dambe).",
        errPhone: "Fadlan geli lambar telefoon oo sax ah.",
        sentOk: "Codsigaaga waa loo diyaariyey iimaylka:"
      },
      tr: {
        tabMsg: "✉️ Bize Yazın (Mesaj)",
        tabHelp: "🤝 Yardım & Destek Talebi",
        fullName: "Ad Soyad (Tam İsim) *",
        fullNamePh: "Adınızı ve soyadınızı yazın",
        phone: "Telefon Numarası *",
        phonePh: "+47 XXX XX XXX",
        email: "E-posta Adresi *",
        emailOpt: "E-posta (isteğe bağlı)",
        subject: "Konu",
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
        errFullName: "Lütfen adınızı ve soyadınızı eksiksiz yazınız.",
        errPhone: "Lütfen geçerli bir telefon numarası giriniz.",
        sentOk: "Talebiniz e-posta uygulamanızda hazırlandı:"
      },
      ku: {
        tabMsg: "✉️ Ji Me Re Binivîse (Peyam)",
        tabHelp: "🤝 Daxwaza Alîkariyê",
        fullName: "Navê Temam (Nav û Paşnav) *",
        fullNamePh: "Nav û paşnavê xwe binivîse",
        phone: "Hejmara Telefonê *",
        phonePh: "+47 XXX XX XXX",
        email: "E-name *",
        emailOpt: "E-name (bijarte)",
        subject: "Mijar",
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
        errFullName: "Ji kerema xwe nav û paşnavê xwe bi temamî binivîse.",
        errPhone: "Ji kerema xwe hejmara telefonê ya rast binivîse.",
        sentOk: "Daxwaza we ji bo e-nameyê amade bû:"
      }
    };

    const ct = C_TXT[currentLang] || C_TXT.nb;

    body.innerHTML = `
      <div class="alert-box alert-info" style="font-size:0.86rem;">
        <strong>${U.escapeHtml(U.tMain("footerOrgName"))}</strong><br/>
        ${U.escapeHtml(U.tMain("footerAddress"))}<br/>
        ${U.escapeHtml(U.tMain("footerEmail"))} • ${U.escapeHtml(U.tMain("footerOrgNr"))}
      </div>

      <div class="admin-tabs" id="contact-mode-tabs">
        <button type="button" class="admin-tab-btn ${contactActiveTab === "message" ? "active" : ""}" data-ct-tab="message">${U.escapeHtml(ct.tabMsg)}</button>
        <button type="button" class="admin-tab-btn ${contactActiveTab === "help" ? "active" : ""}" data-ct-tab="help">${U.escapeHtml(ct.tabHelp)}</button>
      </div>

      ${contactActiveTab === "message" ? `
        <form id="contact-send-form">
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
              <input type="email" id="ct-email" class="form-control" required />
            </div>
            <div class="form-group">
              <label for="ct-subject">${U.escapeHtml(ct.subject)}</label>
              <select id="ct-subject" class="form-control">
                ${ct.subOpts.map(o => `<option value="${U.escapeHtml(o)}">${U.escapeHtml(o)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="ct-msg">${U.escapeHtml(ct.msgLbl)}</label>
            <textarea id="ct-msg" rows="4" class="form-control" placeholder="${U.escapeHtml(ct.msgPh)}" required></textarea>
          </div>
          <div id="ct-feedback" style="display:none;"></div>
          <button type="submit" class="btn btn-primary" style="width:100%;">✉️ ${U.escapeHtml(ct.sendMsgBtn)}</button>
        </form>
      ` : `
        <div class="alert-box alert-warn" style="font-size:0.84rem;">🔒 ${U.escapeHtml(ct.helpNote)}</div>
        <form id="help-request-form">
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
              <label for="hlp-email">${U.escapeHtml(ct.emailOpt)}</label>
              <input type="email" id="hlp-email" class="form-control" />
            </div>
            <div class="form-group">
              <label for="hlp-type">${U.escapeHtml(ct.helpType)}</label>
              <select id="hlp-type" class="form-control">
                ${ct.helpOpts.map(o => `<option value="${U.escapeHtml(o)}">${U.escapeHtml(o)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="hlp-msg">${U.escapeHtml(ct.helpDesc)}</label>
            <textarea id="hlp-msg" rows="4" class="form-control" placeholder="${U.escapeHtml(ct.helpPh)}" required></textarea>
          </div>
          <div id="hlp-feedback" style="display:none;"></div>
          <button type="submit" class="btn btn-gold" style="width:100%;">🤝 ${U.escapeHtml(ct.sendHelpBtn)}</button>
        </form>
      `}
    `;

    body.querySelectorAll("[data-ct-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        contactActiveTab = btn.dataset.ctTab;
        renderContactModal();
      });
    });

    function validateNameAndPhone(fullName, phone, fbEl) {
      if (fullName.split(/\s+/).filter(Boolean).length < 2) {
        fbEl.className = "alert-box alert-error";
        fbEl.style.display = "block";
        fbEl.textContent = ct.errFullName;
        return false;
      }
      if (phone.replace(/\D/g, "").length < 8) {
        fbEl.className = "alert-box alert-error";
        fbEl.style.display = "block";
        fbEl.textContent = ct.errPhone;
        return false;
      }
      return true;
    }

    const msgForm = document.getElementById("contact-send-form");
    if (msgForm) {
      msgForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fb = document.getElementById("ct-feedback");
        const fullName = document.getElementById("ct-name").value.trim();
        const phone = U.normalizeNorwayPhone(document.getElementById("ct-phone").value.trim()) || document.getElementById("ct-phone").value.trim();
        const email = document.getElementById("ct-email").value.trim();
        const subject = document.getElementById("ct-subject").value;
        const msg = document.getElementById("ct-msg").value.trim();
        if (!validateNameAndPhone(fullName, phone, fb)) return;

        const bodyText = `Navn / الاسم الكامل: ${fullName}\nTelefon / رقم الهاتف: ${phone}\nE-post / البريد الإلكتروني: ${email}\nEmne / الموضوع: ${subject}\n\n${msg}`;
        fb.className = "alert-box alert-success";
        fb.style.display = "block";
        fb.innerHTML = `✅ ${U.escapeHtml(ct.sentOk)}<pre style="white-space:pre-wrap;margin:8px 0 0;font-size:0.8rem;background:#fff;padding:8px;border-radius:6px;border:1px solid #b7e4c7;">${U.escapeHtml(bodyText)}</pre>`;
        window.location.href = `mailto:post@norkultursenter.no?subject=${encodeURIComponent("[Kontakt] " + subject + " - " + fullName)}&body=${encodeURIComponent(bodyText)}`;
      });
    }

    const helpForm = document.getElementById("help-request-form");
    if (helpForm) {
      helpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fb = document.getElementById("hlp-feedback");
        const fullName = document.getElementById("hlp-name").value.trim();
        const phone = U.normalizeNorwayPhone(document.getElementById("hlp-phone").value.trim()) || document.getElementById("hlp-phone").value.trim();
        const email = document.getElementById("hlp-email").value.trim() || "—";
        const helpType = document.getElementById("hlp-type").value;
        const msg = document.getElementById("hlp-msg").value.trim();
        if (!validateNameAndPhone(fullName, phone, fb)) return;

        const bodyText = `[KONFIDENSIELT / سري - طلب مساعدة]\nNavn / الاسم الكامل: ${fullName}\nTelefon / رقم الهاتف: ${phone}\nE-post / البريد الإلكتروني: ${email}\nType / نوع المساعدة: ${helpType}\n\n${msg}`;
        fb.className = "alert-box alert-success";
        fb.style.display = "block";
        fb.innerHTML = `✅ ${U.escapeHtml(ct.sentOk)}<pre style="white-space:pre-wrap;margin:8px 0 0;font-size:0.8rem;background:#fff;padding:8px;border-radius:6px;border:1px solid #b7e4c7;">${U.escapeHtml(bodyText)}</pre>`;
        window.location.href = `mailto:post@norkultursenter.no?subject=${encodeURIComponent("[Hjelpeforespørsel / طلب مساعدة] " + helpType + " - " + fullName)}&body=${encodeURIComponent(bodyText)}`;
      });
    }
  }

  // =========================================================================
  // 13. GLOBAL EVENT LISTENERS & BOOTSTRAP
  // =========================================================================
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

    const mpPrint = document.getElementById("btn-print-monthly-plan");
    if (mpPrint) mpPrint.addEventListener("click", () => {
      const pr = document.getElementById("print-root");
      const body = document.getElementById("monthly-plan-body");
      if (pr && body) {
        pr.innerHTML = body.dataset.printHtml || body.innerHTML;
        window.print();
      }
    });

    const artPrint = document.getElementById("btn-print-article");
    if (artPrint) artPrint.addEventListener("click", () => {
      if (activeArticleId) printArticleById(activeArticleId);
    });

    const archSearch = document.getElementById("archive-search-input");
    if (archSearch) archSearch.addEventListener("input", (e) => {
      archiveQuery = e.target.value;
      renderArchiveNews();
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
        openModal("modal-greetings");
        return;
      }

      if (e.target.closest("#btn-open-all-news")) {
        openModal("modal-news-archive");
        return;
      }

      // Close modal buttons (with unsaved-draft protection on Admin Panel)
      if (e.target.closest("[data-close-modal]")) {
        const modalEl = e.target.closest(".modal-backdrop");
        if (modalEl && modalEl.id === "modal-admin-panel" && window.NKS_ADMIN && window.NKS_ADMIN.hasUnsavedDraft && window.NKS_ADMIN.hasUnsavedDraft()) {
          const isAr = currentLang === "ar";
          const msg = isAr
            ? "لديك مسودة خبر/نشاط لم تُنشر بعد. هل تريد إغلاق لوحة التحكم؟ (سيتم الاحتفاظ بالمسودة مؤقتاً)"
            : "Du har et utkast som ikke er publisert ennå. Vil du lukke kontrollpanelet?";
          if (!confirm(msg)) return;
        }
        closeModal(modalEl);
        return;
      }
      // Backdrop click closes normal visitor modals ONLY — NEVER accidentally closes Admin Panel!
      if (e.target.classList && e.target.classList.contains("modal-backdrop")) {
        if (e.target.id === "modal-admin-panel" || e.target.id === "modal-admin-login") {
          return;
        }
        closeModal(e.target);
        return;
      }

      // Carousel controls
      if (e.target.closest("#carousel-prev")) { goToHeroSlide(heroSlideIdx - 1); return; }
      if (e.target.closest("#carousel-next")) { goToHeroSlide(heroSlideIdx + 1); return; }
      const dot = e.target.closest("[data-dot-idx]");
      if (dot) { goToHeroSlide(Number(dot.dataset.dotIdx)); return; }

      // Wisdom next button (smooth random transition + reset timer)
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

      // Bylaws PDF download (checks uploaded PDF in docs/, or falls back cleanly to formatted A4 Print-to-PDF)
      const pdfLink = e.target.closest("#btn-download-bylaws-pdf");
      if (pdfLink) {
        e.preventDefault();
        const candidates = [
          "docs/NKS_vedtekter_06.12.2026.pdf",
          "docs/NKS_vedtekter.pdf",
          "docs/NKS_vedtekter_16.11.26.pdf"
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

      // Bylaws filters & Norwegian original toggle
      const bCat = e.target.closest("[data-bylaw-cat]");
      if (bCat) { bylawsCat = bCat.dataset.bylawCat; renderBylawsModal(); return; }

      if (e.target.closest("#btn-toggle-bylaws-orig")) {
        bylawsShowOriginal = !bylawsShowOriginal;
        renderBylawsModal();
        return;
      }

      // Copy buttons (Vipps / Bank account)
      const cp = e.target.closest("[data-copy-val]");
      if (cp) {
        const v = cp.dataset.copyVal;
        if (navigator.clipboard) navigator.clipboard.writeText(v).catch(() => {});
        const orig = cp.textContent;
        cp.textContent = "✅";
        setTimeout(() => { cp.textContent = orig; }, 1200);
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
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach(m => {
          if (m.id !== "modal-admin-panel") m.classList.remove("open");
        });
      }
    });
  }

  function checkBankIdCallbackReturn() {
    try {
      const qs = new URLSearchParams(window.location.search);
      const fnr = (qs.get("bankid_fnr") || "").replace(/\D/g, "");
      const name = (qs.get("bankid_name") || "").trim();
      if (fnr.length === 11 && name) {
        const parsed = U.parseNorwegianFnr(fnr);
        if (parsed.valid) {
          const parts = name.split(/\s+/);
          bankIdSession = {
            fnr: parsed.clean,
            firstName: parts[0] || name,
            lastName: parts.slice(1).join(" ") || "",
            ageNow: parsed.ageNow
          };
          history.replaceState({}, document.title, window.location.pathname);
          setTimeout(() => openModal("modal-membership"), 120);
        }
      }
    } catch {}
  }

  function init() {
    window.NKS_REFRESH_UI = refreshAllViews;
    bindEvents();
    checkBankIdCallbackReturn();
    applyLanguage(currentLang);
    fetchLiveWeather();
    fetchExchangeRates();
    setInterval(renderClockAndPrayers, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
