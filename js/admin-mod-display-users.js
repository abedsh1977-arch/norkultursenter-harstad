/* ==========================================================================
   NOR KULTURSENTER — LAZY ADMIN MODULE: DISPLAY CONTROL & RBAC USERS (v12.76)
   Tabs: adm-display, adm-users
   ========================================================================== */
(function () {
  const B = window.__NKS_ADM_BRIDGE;
  if (!B) return;
  const {
    LANGS, STORE, ADMIN_PERMISSION_DEFS, ALL_TAB_KEYS, DEFAULT_GREETINGS, DEFAULT_GALLERY_PHOTOS, DEFAULT_JANAZAH_CONFIG, DEFAULT_MEMBERSHIP_FROZEN_NOTICE, DEFAULT_RAMADAN_WELCOME, DEFAULT_RAMADAN_TARAWEEH, DEFAULT_EID_GREETING, DEFAULT_EID_PRAYER_LOC,
    normalizeGalleryCategory, restoreDefaultGalleryPhotos, cleanupGallerySmart,
    markAdminDirty, clearAdminDirty, isAdminFormDirty, getAdminSyncState, getAdminConflictNotice, clearAdminConflictNotice,
    logPublicationEvent, isPrimaryAdminOnly, uploadMediaToCloudOrKeep, mergeCloudPubAuditItems, isCloudStorageUploadActive, cleanupOrphanCloudUrls,
    applyLogoWatermark, autoTranslateToAllLangs, buildDefaultCommunitySection, buildDefaultVisibility,
    clearAdminDomPanels, closeModalById, enforceAdminPermissions, escapeHtml, formatTranslateWarning,
    getAdminUsers, getCurrentAdminSession, getHarstadTodayISO, getLang, hashUserPassword, hasPermission,
    hydrateCommunityToolsDefaults, importMembersSpreadsheet, DEFAULT_BOARD_COMMITTEES, getBoardCommitteeByKey,
    isDeputyBoardMember, isGenericBoardPlaceholderName, isLoggedIn, isRtlCode, isSafeHttpsUrl,
    isSuperAdmin, logAdminAction, mergeVisibility, normalizeNorwayPhone, openModalById, parseNorwegianFnr,
    pickLang, resetTranslateReport, safeMediaUrl, sanitizeCsvCell, saveStore, setAdminUsers,
    syncNewsPhotoToGallery, tAdm, tMain, wasRegisteredBefore15, watermarkImgHtml
  } = B;
  const C = window.__NKS_ADM_CORE;
  if (!C) return;
  const {
    renderPermIconHtml, ext9, notifyQuickSaved, renderAdminWorkspaceChrome,
    jumpToAdminTarget, registerAdminUndo, updateAdminPerfChip, renderAdminPanel,
    renderSingleAdminTab, markAdminTabDirty, renderAdmDisplaySafe,
    getAdmSettingsGroup, setAdmSettingsGroup, getMemberFilterMode, setMemberFilterMode
  } = C;

  function toast(msg, type, durationMs) {
    if (typeof window.NKS_TOAST === "function") {
      try { window.NKS_TOAST(String(msg || ""), type || "info", durationMs || 4200); } catch {}
    }
  }

  let _openDisplayGroups = new Set(["sections", "services"]);
  let _displayPendingChanges = 0;
  let _displayLastSavedMsg = "";
  let _displayLastSavedType = "success";

  function renderAdmDisplay() {
    const box = document.getElementById("adm-display");
    if (!box) return;
    if (!hasPermission("adm-display")) {
      box.innerHTML = "";
      return;
    }

    const lang = getLang();
    STORE.visibility = mergeVisibility(STORE.visibility);
    const vis = STORE.visibility;

    const D_I18N = {
      nb: {
        head: "👁️ Full kontroll over visning & innhold på nettstedet",
        intro: "Kryss av for det som skal vises på nettstedet, og fjern avkryssingen for å skjule det umiddelbart. Gjelder både hele seksjoner og hvert enkelt element (nyheter, nyhetsstripe, bønnetider, helligdager, ikoner, galleri m.m.).",
        btnResetAll: "🔄 Vis alt (tilbakestill standard)",
        btnAll: "☑️ Vis alle",
        btnNone: "☐ Skjul alle",
        gSections: "1. Hovedseksjoner på nettstedet (samlet)",
        gServices: "2. Hurtigikoner & tjenester (forside, meny & bunntekst)",
        gPrayer: "3. Bønnetider – kort, elementer & hver enkelt bønn",
        gHolidays: "4. Helligdager, skoleruta & islamske høytider (samlet & detaljert)",
        gNews: "5. Nyheter & aktiviteter (hvert enkelt innlegg)",
        gTickerDhikr: "6. Nyhetsstripe & dhikr/påminnelser (detaljert)",
        gGreetingsPillars: "7. Hilsener/kondolanser & fellesskapskort (detaljert)",
        gTools: "8. Donasjonskampanjer, Harstad-guide & halal-steder",
        gGalleryBoard: "9. Bilde-/videogalleri & styremedlemmer",
        secTicker: "📢 Nyhetsstripe", secCurrency: "💱 Valutakurser (NOK/USD/EUR)",
        secPrayerCard: "🕌 Bønnetidskort (hele kortet)", secCarousel: "🖼️ Hovedkarusell (bilder)",
        secWisdom: "✨ Påminnelse- & dhikr-boks", secIcons: "⚡ Hurtigikoner (hele raden)",
        secPillars: "🏛️ Fellesskap & kjerneaktiviteter", secNews: "📰 Siste nyheter & aktiviteter (hele seksjonen)",
        secGreetings: "💐 Hilsener & kondolanser (hele seksjonen)", secDealsAlert: "🏷️ Tilbudsvarsel på forsiden (forsvinner etter visning)", autoGalNews: "🖼️ Lagre nyhetsbilder automatisk i galleriet (med tittel & dato)", dealsSub: "Lokale tilbud i Harstad:", wkDealsGlobal: "📰 Vis ukens kundeaviser (automatisk mandagsvarsel)", wkStoresSub: "Butikker i «Ukens kundeaviser»:",
        prClock: "🕒 Digital klokke (Harstad)", prHolBar: "🗓️ Helligdagsstripe i bønnekortet",
        prWeather: "⛅ Vær, soloppgang & solnedgang", prMonthly: "📅 Knapp for Månedsplan (utskrift)",
        prIqamah: "⏱️ Iqamah-tider (+min)",
        holCatNo: "Alle offentlige helligdager (Norge)", holCatSch: "Hele skoleruta & skoleferier", holCatIsl: "Alle islamske høytider & merkedager",
        holItemsSub: "Enkeltdager (fjern hake for å skjule en spesifikk dag):",
        builtinDhikr: "✨ Vis de 30 innebygde påminnelsene",
        campGlobal: "🎯 Vis donasjonskampanjer i «Støtt oss»",
        hgTabsSub: "Faner i Harstad-guiden:",
        hgTabServ: "🏛️ Offentlige tjenester", hgTabKids: "🎿 Barn & BUA", hgTabLeisure: "🏖️ Familie, parker & strender", hgTabHalal: "🥩 Halal & matbutikker", hgTabTrans: "🚌 Transport & vinter",
        photosSub: "Bildealbum:", videosSub: "Videogalleri:", boardSub: "Styremedlemmer:",
        sv: { membership: "Medlemskap (BankID)", donate: "Støtt oss (Vipps)", bylaws: "Vedtekter", mosque: "Vår moské", gallery: "Galleri", quranReader: "Den hellige Koranen", quranSchool: "Koranskolen", board: "Styret", about: "Om senteret", encyclopedia: "Islamsk leksikon", deals: "Tilbud i Harstad", harstadGuide: "Guide til Harstad & Halal", janazah: "Gravferd & Janazah", zakat: "Zakat- & Fitr-kalkulator", contact: "Kontakt & Hjelp" },
        resetConfirm: "Vil du vise alle seksjoner, elementer, bønnetider og helligdager igjen?"
      },
      en: {
        head: "👁️ Full Website Display & Visibility Control (Super Admin Only)",
        intro: "Check any section or individual item to display it on the website, or uncheck to hide it immediately. Works globally and granularly across News, Ticker, Prayer Times, Holidays, Quick Icons, Gallery, and more.",
        btnResetAll: "🔄 Show Everything (Reset Defaults)",
        btnAll: "☑️ Show All",
        btnNone: "☐ Hide All",
        gSections: "1. Main Website Sections (Global)",
        gServices: "2. Quick Icons & Services (Homepage, Menu & Footer)",
        gPrayer: "3. Prayer Times Card – Elements & Individual Prayers",
        gHolidays: "4. Public Holidays, School Calendar & Eids (Global & Granular)",
        gNews: "5. News & Activities (Individual Posts)",
        gTickerDhikr: "6. News Ticker & Dhikr / Reminders (Granular)",
        gGreetingsPillars: "7. Social Occasions & Community Cards (Granular)",
        gTools: "8. Donation Campaigns, Harstad Guide Tabs & Halal Places",
        gGalleryBoard: "9. Photo/Video Gallery & Board Members",
        secTicker: "📢 News Ticker", secCurrency: "💱 Currency Exchange Strip",
        secPrayerCard: "🕌 Prayer Times Card (Entire Card)", secCarousel: "🖼️ Main Hero Carousel",
        secWisdom: "✨ Daily Reminder & Dhikr Box", secIcons: "⚡ Quick Icons Bar (Entire Row)",
        secPillars: "🏛️ Community Overview Section", secNews: "📰 Latest News & Activities (Entire Section)",
        secGreetings: "💐 Greetings & Condolences (Entire Section)", secDealsAlert: "🏷️ Homepage Deals Alert Strip (hides after viewed)", autoGalNews: "🖼️ Auto-save news images to Gallery (with title & date)", dealsSub: "Local Harstad Deals:", wkDealsGlobal: "📰 Show Weekly Store Flyers (auto Monday alert)", wkStoresSub: "Weekly Flyer Stores:",
        prClock: "🕒 Live Digital Clock", prHolBar: "🗓️ Holiday Indicator inside Prayer Card",
        prWeather: "⛅ Weather, Sunrise & Sunset", prMonthly: "📅 Monthly Plan Print Button",
        prIqamah: "⏱️ Iqamah Offset Times (+min)",
        holCatNo: "All Norwegian Public Holidays", holCatSch: "All School Calendar Dates", holCatIsl: "All Islamic Eids & Occasions",
        holItemsSub: "Individual Dates (uncheck to hide a specific date):",
        builtinDhikr: "✨ Show 30 Built-in Reminders",
        campGlobal: "🎯 Show Fundraising Campaigns in Donate Modal",
        hgTabsSub: "Harstad Guide Tabs:",
        hgTabServ: "🏛️ Public Services", hgTabKids: "🎿 Kids & BUA", hgTabLeisure: "🏖️ Family Parks & Beaches", hgTabHalal: "🥩 Halal & Groceries", hgTabTrans: "🚌 Transport & Winter",
        photosSub: "Photo Album:", videosSub: "Video Gallery:", boardSub: "Board Members:",
        sv: { membership: "Membership (BankID)", donate: "Donate (Vipps)", bylaws: "Bylaws", mosque: "Our Mosque", gallery: "Gallery", quranReader: "The Holy Quran", quranSchool: "Quran School", board: "Board", about: "About Center", encyclopedia: "Islamic Encyclopedia", deals: "Harstad Deals", harstadGuide: "Harstad & Halal Guide", janazah: "Janazah & Burial", zakat: "Zakat & Fitr Calculator", contact: "Contact & Help" },
        resetConfirm: "Restore visibility for all sections, posts, prayers, and holidays?"
      },
      ar: {
        head: "👁️ التحكم الشامل بما يظهر على الموقع إجمالاً وتفصيلاً (حصرياً لـ admin)",
        intro: "حدّد المربع بجانب أي قسم أو عنصر ليظهر فوراً في الموقع، أو أزل التحديد لإخفائه دون حذفه. يشمل التحكم الكامل بالأقسام العامة وكل خبر ونشاط، وشريط الأخبار، ومواقيت الصلاة، والعطلات الرسمية والمدرسية والأعياد، والأيقونات السريعة، والمعرض، ومجلس الإدارة.",
        btnResetAll: "🔄 إظهار الكل (إعادة الضبط الافتراضي)",
        btnAll: "☑️ إظهار الكل",
        btnNone: "☐ إخفاء الكل",
        gSections: "1. الأقسام الرئيسية للموقع (بشكل إجمالي)",
        gServices: "2. الأيقونات السريعة والخدمات (الرئيسية والقائمة المنسدلة والتذييل)",
        gPrayer: "3. مواقيت الصلاة (البطاقة وعناصرها وكل صلاة بالتفصيل)",
        gHolidays: "4. جدول العطلات والإجازات (إجمالي بالتصنيف وتفصيلي لكل عطلة)",
        gNews: "5. الأخبار والأنشطة بالتفصيل (تحديد كل خبر أو نشاط)",
        gTickerDhikr: "6. شريط الأخبار المتحرك والأذكار بالتفصيل",
        gGreetingsPillars: "7. المناسبات الاجتماعية (التهاني والتعازي) وبطاقات المجتمع",
        gTools: "8. حملات التبرع وتبويبات دليل هارستاد والمحلات الحلال",
        gGalleryBoard: "9. معرض الصور والفيديو وأعضاء مجلس الإدارة",
        secTicker: "📢 شريط الأخبار المتحرك", secCurrency: "💱 شريط أسعار الصرف (NOK/USD/EUR)",
        secPrayerCard: "🕌 بطاقة مواقيت الصلاة بالكامل", secCarousel: "🖼️ المعرض الرئيسي المتحرك للصور",
        secWisdom: "✨ مربع الأذكار والتذكيرات العشوائية", secIcons: "⚡ شريط الأيقونات السريعة بالكامل",
        secPillars: "🏛️ قسم «نبذة عن المجتمع وبرامجنا»", secNews: "📰 قسم «الأخبار والأنشطة» بالكامل",
        secGreetings: "💐 قسم «مناسبات اجتماعية» بالكامل", secDealsAlert: "🏷️ تنبيه العروض بالصفحة الرئيسية (يختفي بعد الاطلاع)", autoGalNews: "🖼️ حفظ صور الأخبار والأنشطة تلقائياً في المعرض (مع العنوان والتاريخ)", dealsSub: "العروض المحلية المضافة يدوياً:", wkDealsGlobal: "📰 عرض نشرات هذا الأسبوع لمتاجر هارستاد (تنبيه تلقائي كل إثنين)", wkStoresSub: "متاجر نشرات الأسبوع:",
        prClock: "🕒 الساعة الرقمية الحية", prHolBar: "🗓️ شريط العطلات داخل بطاقة الصلاة",
        prWeather: "⛅ الطقس والشروق والغروب", prMonthly: "📅 زر «الخطة الشهرية للطباعة»",
        prIqamah: "⏱️ أوقات الإقامة (+دقيقة)",
        holCatNo: "جميع العطلات الرسمية في النرويج", holCatSch: "جميع تواريخ الدراسة والعطل المدرسية", holCatIsl: "جميع الأعياد والمناسبات الإسلامية",
        holItemsSub: "التحكم التفصيلي بكل عطلة ومناسبة (أزل التحديد لإخفائها):",
        builtinDhikr: "✨ عرض الأذكار والتذكيرات الـ 30 الجاهزة",
        campGlobal: "🎯 عرض حملات التبرع بشريط التقدّم في نافذة التبرع",
        hgTabsSub: "تبويبات دليل هارستاد:",
        hgTabServ: "🏛️ الخدمات الأساسية", hgTabKids: "🎿 الأطفال و BUA", hgTabLeisure: "🏖️ ترفيه الأسرة والحدائق والشواطئ", hgTabHalal: "🥩 المحلات الحلال", hgTabTrans: "🚌 المواصلات والشتاء",
        photosSub: "ألبوم الصور:", videosSub: "معرض الفيديو:", boardSub: "أعضاء مجلس الإدارة:",
        sv: { membership: "العضوية (BankID)", donate: "ادعمنا (Vipps)", bylaws: "النظام الأساسي", mosque: "مسجدنا والقبلة", gallery: "المعرض", quranReader: "القرآن الكريم", quranSchool: "مدرسة القرآن", board: "مجلس الإدارة", about: "عن المركز", encyclopedia: "الموسوعة الإسلامية", deals: "عروض وتخفيضات هارستاد", harstadGuide: "دليل هارستاد والحلال", janazah: "دليل الجنائز والدفن", zakat: "حاسبة الزكاة والفطر", contact: "اتصل بنا وطلب المساعدة" },
        resetConfirm: "هل تريد إعادة إظهار جميع الأقسام والعناصر ومواقيت الصلاة والعطل على الموقع؟"
      },
      ur: {
        head: "👁️ ویب سائٹ کے ڈسپلے اور ظہور کا مکمل کنٹرول (صرف admin)",
        intro: "ویب سائٹ پر دکھانے کے لیے کسی بھی سیکشن یا آئٹم پر نشان لگائیں، یا فوراً چھپانے کے لیے نشان ہٹائیں۔",
        btnResetAll: "🔄 سب دکھائیں (ڈیفالٹ بحال کریں)",
        btnAll: "☑️ سب دکھائیں", btnNone: "☐ سب چھپائیں",
        gSections: "1. ویب سائٹ کے مرکزی سیکشنز", gServices: "2. فوری آئیکونز اور خدمات",
        gPrayer: "3. نماز کے اوقات (کارڈ اور ہر نماز)", gHolidays: "4. تعطیلات، اسکول کیلنڈر اور عیدیں",
        gNews: "5. خبریں اور سرگرمیاں (انفرادی)", gTickerDhikr: "6. نیوز ٹکر اور اذکار",
        gGreetingsPillars: "7. مبارکباد/تعزیت اور کمیونٹی کارڈز", gTools: "8. عطیات مہمات، ہارسٹاڈ گائیڈ اور حلال",
        gGalleryBoard: "9. گیلری اور بورڈ ارکان",
        secTicker: "📢 نیوز ٹکر", secCurrency: "💱 کرنسی ریٹس", secPrayerCard: "🕌 نماز کارڈ",
        secCarousel: "🖼️ مین سلائیڈر", secWisdom: "✨ روزانہ اذکار", secIcons: "⚡ فوری آئیکونز",
        secPillars: "🏛️ کمیونٹی سیکشن", secNews: "📰 خبریں اور سرگرمیاں", secGreetings: "💐 مبارکباد اور تعزیت", secDealsAlert: "🏷️ ہوم پیج پر آفرز الرٹ", autoGalNews: "🖼️ خبروں کی تصاویر خودکار گیلری میں محفوظ کریں", dealsSub: "مقامی آفرز:", wkDealsGlobal: "📰 ہفتہ وار دکانوں کے اشتہارات دکھائیں", wkStoresSub: "ہفتہ وار دکانیں:",
        prClock: "🕒 ڈیجیٹل گھڑی", prHolBar: "🗓️ تعطیلات بار", prWeather: "⛅ موسم اور طلوع/غروب",
        prMonthly: "📅 ماہانہ شیڈول بٹن", prIqamah: "⏱️ اقامت کے اوقات",
        holCatNo: "تمام سرکاری تعطیلات", holCatSch: "تمام اسکول تعطیلات", holCatIsl: "تمام اسلامی عیدیں",
        holItemsSub: "انفرادی تعطیلات:", builtinDhikr: "✨ 30 پہلے سے موجود اذکار دکھائیں",
        campGlobal: "🎯 عطیات مہمات دکھائیں", hgTabsSub: "ہارسٹاڈ گائیڈ ٹیبز:",
        hgTabServ: "🏛️ خدمات", hgTabKids: "🎿 بچے اور BUA", hgTabLeisure: "🏖️ خاندانی تفریح اور پارکس", hgTabHalal: "🥩 حلال", hgTabTrans: "🚌 ٹرانسپورٹ",
        photosSub: "تصاویر:", videosSub: "ویڈیوز:", boardSub: "بورڈ ارکان:",
        sv: { membership: "رکنیت", donate: "عطیات", bylaws: "آئین", mosque: "مسجد", gallery: "گیلری", quranReader: "قرآنِ کریم", quranSchool: "قرآن اسکول", board: "بورڈ", about: "مرکز", encyclopedia: "اسلامی انسائیکلوپیڈیا", deals: "ہارسٹاڈ آفرز", harstadGuide: "ہارسٹاڈ گائیڈ", janazah: "جنازہ گائیڈ", zakat: "زکوٰۃ کیلکولیٹر", contact: "رابطہ" },
        resetConfirm: "کیا آپ تمام سیکشنز اور آئٹمز کو دوبارہ ظاہر کرنا چاہتے ہیں؟"
      },
      fa: {
        head: "👁️ کنترل کامل نمایش و پنهان‌سازی وب‌سایت (فقط admin)",
        intro: "هر بخش یا مورد را برای نمایش تیک بزنید یا برای پنهان‌کردن فوری تیک آن را بردارید.",
        btnResetAll: "🔄 نمایش همه (بازگشت به پیش‌فرض)",
        btnAll: "☑️ نمایش همه", btnNone: "☐ پنهان‌کردن همه",
        gSections: "۱. بخش‌های اصلی وب‌سایت", gServices: "۲. آیکون‌های سریع و خدمات",
        gPrayer: "۳. اوقات نماز (کارت و هر نماز)", gHolidays: "۴. رخصتی‌ها، تقویم مکتب و اعیاد",
        gNews: "۵. اخبار و فعالیت‌ها (تک‌تک)", gTickerDhikr: "۶. نوار اخبار و اذکار",
        gGreetingsPillars: "۷. مناسبت‌های اجتماعی و کارت‌های جامعه", gTools: "۸. کمپاین‌ها، راهنمای هارستاد و حلال",
        gGalleryBoard: "۹. گالری و اعضای هیئت مدیره",
        secTicker: "📢 نوار اخبار", secCurrency: "💱 نرخ اسعار", secPrayerCard: "🕌 کارت اوقات نماز",
        secCarousel: "🖼️ سلایدر اصلی", secWisdom: "✨ اذکار روزانه", secIcons: "⚡ آیکون‌های سریع",
        secPillars: "🏛️ بخش جامعه", secNews: "📰 اخبار و فعالیت‌ها", secGreetings: "💐 مناسبت‌های اجتماعی", secDealsAlert: "🏷️ اعلان تخفیف در صفحه اصلی", autoGalNews: "🖼️ ذخیره خودکار تصاویر اخبار در گالری", dealsSub: "تخفیف‌های محلی:", wkDealsGlobal: "📰 نمایش مجله‌های تخفیف هفتگی", wkStoresSub: "فروشگاه‌های هفتگی:",
        prClock: "🕒 ساعت دیجیتال", prHolBar: "🗓️ نوار رخصتی‌ها", prWeather: "⛅ آب‌وهوا و طلوع/غروب",
        prMonthly: "📅 دکمه جدول ماهانه", prIqamah: "⏱️ اوقات اقامت",
        holCatNo: "همه رخصتی‌های رسمی ناروی", holCatSch: "همه رخصتی‌های مکاتب", holCatIsl: "همه اعیاد اسلامی",
        holItemsSub: "مناسبت‌های فردی:", builtinDhikr: "✨ نمایش ۳۰ ذکر آماده",
        campGlobal: "🎯 نمایش کمپاین‌های کمک مالی", hgTabsSub: "تب‌های راهنمای هارستاد:",
        hgTabServ: "🏛️ خدمات", hgTabKids: "🎿 کودکان و BUA", hgTabLeisure: "🏖️ تفریح خانواده و پارک", hgTabHalal: "🥩 حلال", hgTabTrans: "🚌 ترانسپورت",
        photosSub: "تصاویر:", videosSub: "ویدیوها:", boardSub: "اعضای هیئت مدیره:",
        sv: { membership: "عضویت", donate: "کمک مالی", bylaws: "اساسنامه", mosque: "مسجد", gallery: "گالری", quranReader: "قرآن کریم", quranSchool: "مکتب قرآن", board: "هیئت مدیره", about: "مرکز", encyclopedia: "دانشنامه اسلامی", deals: "تخفیف‌های هارستاد", harstadGuide: "راهنمای هارستاد", janazah: "راهنمای جنازه", zakat: "ماشین‌حساب زکات", contact: "تماس" },
        resetConfirm: "آیا می‌خواهید تمام بخش‌ها و موارد را دوباره نمایان کنید؟"
      },
      ps: {
        head: "👁️ د ویب‌سایټ د ښودنې او پټولو بشپړ کنټرول (یوازې admin)",
        intro: "د ښودلو لپاره هره برخه یا توکی نښه کړئ او د پټولو لپاره یې نښه لرې کړئ.",
        btnResetAll: "🔄 ټول وښایاست (اصلي حالت)",
        btnAll: "☑️ ټول وښایاست", btnNone: "☐ ټول پټ کړئ",
        gSections: "۱. د ویب‌سایټ اصلي برخې", gServices: "۲. چټک آیکونونه او خدمات",
        gPrayer: "۳. د لمانځه وختونه", gHolidays: "۴. رخصتۍ، ښوونځی او اخترونه",
        gNews: "۵. خبرونه او فعالیتونه", gTickerDhikr: "۶. د خبرونو پټۍ او اذکار",
        gGreetingsPillars: "۷. ټولنیز مناسبتونه او د ټولنې کارډونه", gTools: "۸. کمپاینونه، د هارسټاد لارښود او حلال",
        gGalleryBoard: "۹. ګالري او اداري پلاوی",
        secTicker: "📢 د خبرونو پټۍ", secCurrency: "💱 د اسعارو بیې", secPrayerCard: "🕌 د لمانځه کارډ",
        secCarousel: "🖼️ اصلي سلایډر", secWisdom: "✨ ورځني اذکار", secIcons: "⚡ چټک آیکونونه",
        secPillars: "🏛️ د ټولنې برخه", secNews: "📰 خبرونه او فعالیتونه", secGreetings: "💐 ټولنیز مناسبتونه", secDealsAlert: "🏷️ د تخفیف خبرتیا", autoGalNews: "🖼️ د خبرونو انځورونه اتومات ګالري کې خوندي کول", dealsSub: "سیمه‌ییز تخفیفونه:", wkDealsGlobal: "📰 اوونیز تخفیفونه ښودل", wkStoresSub: "اوونیز پلورنځي:",
        prClock: "🕒 ډیجیټل ساعت", prHolBar: "🗓️ د رخصتیو پټۍ", prWeather: "⛅ هوا او لمر ختل/لوېدل",
        prMonthly: "📅 میاشتنی مهالوېش", prIqamah: "⏱️ د اقامت وختونه",
        holCatNo: "ټولې رسمي رخصتۍ", holCatSch: "د ښوونځیو رخصتۍ", holCatIsl: "ټول اسلامي اخترونه",
        holItemsSub: "جلا رخصتۍ:", builtinDhikr: "✨ ۳۰ چمتو اذکار ښودل",
        campGlobal: "🎯 د مرستو کمپاینونه ښودل", hgTabsSub: "د هارسټاد لارښود برخې:",
        hgTabServ: "🏛️ خدمات", hgTabKids: "🎿 ماشومان او BUA", hgTabLeisure: "🏖️ کورنۍ تفریح او پارکونه", hgTabHalal: "🥩 حلال", hgTabTrans: "🚌 ترانسپورت",
        photosSub: "انځورونه:", videosSub: "ویډیوګانې:", boardSub: "اداري پلاوی:",
        sv: { membership: "غړیتوب", donate: "مرستې", bylaws: "اساسنامه", mosque: "جومات", gallery: "ګالري", quranReader: "قرآن کریم", quranSchool: "د قرآن مدرسه", board: "پلاوی", about: "مرکز", encyclopedia: "اسلامي پوهنغونډ", deals: "تخفیفونه", harstadGuide: "د هارسټاد لارښود", janazah: "د جنازې لارښود", zakat: "د زکات محاسبه", contact: "اړیکه" },
        resetConfirm: "آیا غواړئ ټولې برخې او توکي بېرته ښکاره کړئ؟"
      },
      so: {
        head: "👁️ Maamulka Muuqashada Bogga oo Dhan (admin keliya)",
        intro: "Calaamadee qaybta ama shayga aad rabto inuu ka muuqdo bogga, ama ka saar calaamadda si aad u qariso isla markiiba.",
        btnResetAll: "🔄 Muuji Dhammaan",
        btnAll: "☑️ Muuji dhammaan", btnNone: "☐ Qari dhammaan",
        gSections: "1. Qaybaha Guud ee Bogga", gServices: "2. Astaamaha & Adeegyada",
        gPrayer: "3. Waqtiyada Salaadda", gHolidays: "4. Fasaxyada, Dugsiga & Ciidaha",
        gNews: "5. Wararka & Hawlaha (mid mid)", gTickerDhikr: "6. Xariijinta Wararka & Dikriga",
        gGreetingsPillars: "7. Hambalyo/Tacsi & Kaararka Bulshada", gTools: "8. Ololaha Tabaruca & Hagaha Harstad",
        gGalleryBoard: "9. Sawirrada, Muuqaallada & Guddiga",
        secTicker: "📢 Xariijinta Wararka", secCurrency: "💱 Sarifka Lacagaha", secPrayerCard: "🕌 Kaarka Salaadda",
        secCarousel: "🖼️ Bandhigga Sawirrada", secWisdom: "✨ Sanduuqa Dikriga", secIcons: "⚡ Astaamaha Degdegga",
        secPillars: "🏛️ Qaybta Bulshada", secNews: "📰 Wararka & Hawlaha", secGreetings: "💐 Hambalyo & Tacsi", secDealsAlert: "🏷️ Ogeysiiska Qiimo-dhimista", autoGalNews: "🖼️ Ku kaydi sawirrada wararka si toos ah", dealsSub: "Qiimo-dhimista Maxalliga ah:", wkDealsGlobal: "📰 Muuji wargeysyada toddobaadkan", wkStoresSub: "Dukaamada Toddobaadkan:",
        prClock: "🕒 Saacadda", prHolBar: "🗓️ Xariijinta Fasaxyada", prWeather: "⛅ Cimilada & Qorraxda",
        prMonthly: "📅 Qorshaha Bisha", prIqamah: "⏱️ Iqaamada",
        holCatNo: "Fasaxyada Norway", holCatSch: "Jadwalka Dugsiga", holCatIsl: "Ciidaha Islaamka",
        holItemsSub: "Maalmaha gaarka ah:", builtinDhikr: "✨ Muuji 30-ka xusuusin",
        campGlobal: "🎯 Muuji Ololayaasha Tabaruca", hgTabsSub: "Qaybaha Hagaha Harstad:",
        hgTabServ: "🏛️ Adeegyada", hgTabKids: "🎿 Carruurta & BUA", hgTabLeisure: "🏖️ Madadaalada Qoyska", hgTabHalal: "🥩 Xalaal", hgTabTrans: "🚌 Gaadiidka",
        photosSub: "Sawirro:", videosSub: "Muuqaallo:", boardSub: "Guddiga:",
        sv: { membership: "Xubinnimo", donate: "Tabaruc", bylaws: "Xeerar", mosque: "Masjidka", gallery: "Sawirro", quranReader: "Quraanka", quranSchool: "Dugsiga Quraanka", board: "Guddiga", about: "Xarunta", encyclopedia: "Qaamuuska Islaamka", deals: "Qiimo-dhimis", harstadGuide: "Hagaha Harstad", janazah: "Janaasada", zakat: "Zakada", contact: "Xiriir" },
        resetConfirm: "Ma rabtaa inaad dib u muujiso dhammaan qaybaha bogga?"
      },
      tr: {
        head: "👁️ Site Görünürlük ve İçerik Kontrol Merkezi (Yalnızca admin)",
        intro: "Sitede görünmesini istediğiniz bölüm veya tekil öğeleri işaretleyin; işareti kaldırdığınızda anında gizlenir.",
        btnResetAll: "🔄 Tümünü Göster (Varsayılan)",
        btnAll: "☑️ Tümünü Göster", btnNone: "☐ Tümünü Gizle",
        gSections: "1. Ana Sayfa Bölümleri (Genel)", gServices: "2. Hızlı Simgeler & Hizmetler",
        gPrayer: "3. Namaz Vakitleri Kartı & Tekil Vakitler", gHolidays: "4. Resmi Tatiller, Okul Takvimi & Bayramlar",
        gNews: "5. Haberler & Etkinlikler (Tekil Kontrol)", gTickerDhikr: "6. Haber Bandı & Zikir/Hatırlatmalar",
        gGreetingsPillars: "7. Tebrik/Taziye & Topluluk Kartları", gTools: "8. Bağış Kampanyaları, Harstad Rehberi & Helal",
        gGalleryBoard: "9. Fotoğraf/Video Galerisi & Yönetim Kurulu",
        secTicker: "📢 Haber Bandı", secCurrency: "💱 Döviz Kurları", secPrayerCard: "🕌 Namaz Vakitleri Kartı",
        secCarousel: "🖼️ Ana Slayt", secWisdom: "✨ Günlük Zikir Kutusu", secIcons: "⚡ Hızlı Erişim Simgeleri",
        secPillars: "🏛️ Topluluk Bölümü", secNews: "📰 Haberler & Etkinlikler", secGreetings: "💐 Tebrikler & Taziye", secDealsAlert: "🏷️ Ana Sayfa İndirim Uyarısı", autoGalNews: "🖼️ Haber görsellerini galeriye otomatik kaydet", dealsSub: "Yerel Fırsatlar:", wkDealsGlobal: "📰 Haftalık Mağaza Kataloglarını Göster", wkStoresSub: "Haftalık Katalog Mağazaları:",
        prClock: "🕒 Dijital Saat", prHolBar: "🗓️ Tatil Bildirim Şeridi", prWeather: "⛅ Hava Durumu & Güneş",
        prMonthly: "📅 Aylık İmsakiye Düğmesi", prIqamah: "⏱️ Kamet Süreleri",
        holCatNo: "Norveç Resmi Tatilleri", holCatSch: "Okul Takvimi", holCatIsl: "Dini Bayramlar",
        holItemsSub: "Tekil Tatil ve Özel Günler:", builtinDhikr: "✨ 30 Hazır Hatırlatmayı Göster",
        campGlobal: "🎯 Bağış Kampanyalarını Göster", hgTabsSub: "Harstad Rehberi Sekmeleri:",
        hgTabServ: "🏛️ Kamu Hizmetleri", hgTabKids: "🎿 Çocuklar & BUA", hgTabLeisure: "🏖️ Aile Parkları & Plajlar", hgTabHalal: "🥩 Helal", hgTabTrans: "🚌 Ulaşım & Kış",
        photosSub: "Fotoğraflar:", videosSub: "Videolar:", boardSub: "Yönetim Kurulu:",
        sv: { membership: "Üyelik", donate: "Bağış", bylaws: "Tüzük", mosque: "Camimiz", gallery: "Galeri", quranReader: "Kur'an-ı Kerim", quranSchool: "Kur'an Okulu", board: "Yönetim", about: "Hakkımızda", encyclopedia: "İslam Ansiklopedisi", deals: "Harstad Fırsatları", harstadGuide: "Harstad & Helal", janazah: "Cenaze Rehberi", zakat: "Zekât & Fitre", contact: "İletişim" },
        resetConfirm: "Tüm bölüm, haber, namaz vakti ve tatilleri tekrar görünür yapmak istiyor musunuz?"
      },
      ku: {
        head: "👁️ Kontrola Tevahî ya Xuyabûna Malperê (Tenê admin)",
        intro: "Her beş an hêmanê ku tu dixwazî li ser malperê xuya bibe nîşan bike, an nîşanê rake da ku yekser were veşartin.",
        btnResetAll: "🔄 Hemûyan Nîşan Bide",
        btnAll: "☑️ Hemûyan Nîşan Bide", btnNone: "☐ Hemûyan Veşêre",
        gSections: "1. Beşên Sereke yên Malperê", gServices: "2. Îkonên Bilez & Xizmet",
        gPrayer: "3. Demên Nimêjê (Kart & Her Nimêj)", gHolidays: "4. Betlane, Dibistan & Cejn",
        gNews: "5. Nûçe & Çalakî (Yek bi Yek)", gTickerDhikr: "6. Şerîta Nûçeyan & Zikir",
        gGreetingsPillars: "7. Pîrozbahî/Sersaxî & Kartên Civakê", gTools: "8. Kampanyayên Bexşê & Rêbera Harstad",
        gGalleryBoard: "9. Galerî & Desteya Rêveber",
        secTicker: "📢 Şerîta Nûçeyan", secCurrency: "💱 Nirxên Diravan", secPrayerCard: "🕌 Karta Nimêjê",
        secCarousel: "🖼️ Wêneyên Sereke", secWisdom: "✨ Qutiya Zikirê", secIcons: "⚡ Îkonên Bilez",
        secPillars: "🏛️ Beşa Civakê", secNews: "📰 Nûçe & Çalakî", secGreetings: "💐 Pîrozbahî & Sersaxî", secDealsAlert: "🏷️ Hişyariya Daxistinan li Serûpelê", autoGalNews: "🖼️ Wêneyên nûçeyan bixweber li galeriyê tomar bike", dealsSub: "Daxistinên Herêmî:", wkDealsGlobal: "📰 Katalogên Heftane Nîşan Bide", wkStoresSub: "Firoşgehên Kataloga Heftane:",
        prClock: "🕒 Saeta Dîjîtal", prHolBar: "🗓️ Şerîta Betlaneyan", prWeather: "⛅ Hewa & Roj",
        prMonthly: "📅 Plana Mehane", prIqamah: "⏱️ Îqame",
        holCatNo: "Betlaneyên Norwêcê", holCatSch: "Salnameya Dibistanê", holCatIsl: "Cejnên Îslamî",
        holItemsSub: "Rojên Taybet:", builtinDhikr: "✨ 30 Bîranînên Amade Nîşan Bide",
        campGlobal: "🎯 Kampanyayên Bexşê Nîşan Bide", hgTabsSub: "Beşên Rêbera Harstad:",
        hgTabServ: "🏛️ Xizmet", hgTabKids: "🎿 Zarok & BUA", hgTabLeisure: "🏖️ Şahiyên Malbatê & Park", hgTabHalal: "🥩 Helal", hgTabTrans: "🚌 Veguhastin",
        photosSub: "Wêne:", videosSub: "Vîdyo:", boardSub: "Desteya Rêveber:",
        sv: { membership: "Endamtî", donate: "Bexş", bylaws: "Rêzikname", mosque: "Mizgeft", gallery: "Galerî", quranReader: "Qur'an", quranSchool: "Dibistana Quranê", board: "Deste", about: "Navend", encyclopedia: "Ansîklopediya Îslamî", deals: "Daxistinên Harstad", harstadGuide: "Rêbera Harstad", janazah: "Cenaze", zakat: "Zekat & Fitr", contact: "Têkilî" },
        resetConfirm: "Tu dixwazî hemû beş û hêmanên malperê dîsa nîşan bidî?"
      }
    };
    const L = D_I18N[lang] || D_I18N.nb;

    const pill = (attrs, checked, labelHtml) => `
      <label class="vis-check-pill ${checked ? "is-on" : "is-off"}">
        <input type="checkbox" ${attrs} ${checked ? "checked" : ""} />
        <span class="adm-u-165">${labelHtml}</span>
      </label>`;

    // 1. Global Sections
    const fuelSecLbl = {
      nb: "⛽ Drivstoffpriser i Harstad (ved siden av valuta)",
      en: "⛽ Harstad Fuel Prices (next to Currency)",
      ar: "⛽ أسعار الوقود في هارستاد (بجانب أسعار الصرف)",
      ur: "⛽ ہارسٹاڈ ایندھن کی قیمتیں (کرنسی کے ساتھ)",
      fa: "⛽ قیمت تیل در هارستاد (کنار نرخ ارز)",
      ps: "⛽ په هارسټاد کې د تیلو بیې (د اسعارو ترڅنګ)",
      so: "⛽ Qiimaha Shidaalka Harstad (dhinaca sarifka)",
      tr: "⛽ Harstad Akaryakıt Fiyatları (döviz yanında)",
      ku: "⛽ Bihayên Şewatê li Harstad (li kêleka diravan)"
    }[lang] || "⛽ Drivstoffpriser i Harstad";
    const waLbl = ext9("waShare", lang);
    const ftLegLbl = ext9("ftLegal", lang);
    const secDefs = [
      ["ticker", L.secTicker], ["currency", L.secCurrency], ["fuelPrices", fuelSecLbl], ["prayerCard", L.secPrayerCard],
      ["heroCarousel", L.secCarousel], ["wisdom", L.secWisdom], ["quickIcons", L.secIcons],
      ["pillars", L.secPillars], ["news", L.secNews], ["greetings", L.secGreetings],
      ["dealsAlert", L.secDealsAlert], ["whatsappShare", waLbl], ["footerLegal", ftLegLbl],
      ["annualArchive", ext9("annArch", lang)], ["boardCommittees", ext9("bdCommDisp", lang)],
      ["installApp", ext9("installAppDisp", lang)],
      ["themeToggle", ext9("themeToggleDisp", lang)]
    ];
    const secOn = secDefs.filter(([k]) => vis[k] !== false).length;

    // 2. Quick Icons & Services
    const svcKeys = ["membership", "donate", "bylaws", "mosque", "gallery", "quranReader", "encyclopedia", "quranSchool", "board", "about", "deals", "harstadGuide", "janazah", "zakat", "contact", "privacy", "sitemap"];
    if (L.sv) {
      L.sv.privacy = L.sv.privacy || tMain("footerPrivacy");
      L.sv.sitemap = L.sv.sitemap || tMain("footerSitemap");
    }
    const svcOn = svcKeys.filter(k => vis.services[k] !== false).length;

    // 3. Prayer Elements & Individual Prayers
    const astroHdrLbl9 = { nb: "Solbane & Måne-topptekst (Harstad)", en: "Sun-Arc & Real Moon Header", ar: "ترويسة مسار الشمس والقمر الواقعي", so: "Madaxa Qorraxda & Dayaxa", tr: "Güneş Yayı & Gerçek Ay Başlığı", ku: "Sernavê Rêça Rojê & Heyvê", ur: "سورج قوس اور چاند ہیڈر", fa: "سربرگ قوس خورشید و ماه واقعی", ps: "د لمر قوس او سپوږمۍ سرلیک" };
    const astroLbl9 = { nb: "Astronomi, Måne & Nordlys (Harstad)", en: "Astronomy, Real Moon & Live Aurora", ar: "الفلك والقمر الواقعي والشفق القطبي", so: "Xiddigiska, Dayaxa & Aurora", tr: "Astronomi, Ay & Canlı Aurora", ku: "Stêrnasî, Heyv & Aurora", ur: "فلکیات، چاند اور شفقِ قطبی", fa: "نجوم، ماه واقعی و شفق قطبی", ps: "ستورپوهنه، سپوږمۍ او شفق قطبي" };
    const embLbl9 = { nb: "Kinetisk metallpendel (Tyngdekraft)", en: "Kinetic Metallic Gravity Pendulum", ar: "المجسّم المعدني المتأرجح بالجاذبية", so: "Qalabka Birta ee Cuf-isjiidadka", tr: "Kinetik Metal Yerçekimi Sarkacı", ku: "Pendula Metalî ya Kînetîk", ur: "دھاتی کائنیٹک پینڈولم مجسم", fa: "آونگ فلزی جنبشی گرانشی", ps: "فلزي جنبشي پینډولم مجسم" };
    const prElDefs = [
      ["prayerClock", L.prClock], ["prayerAstrolabeHeader", astroHdrLbl9[lang] || astroHdrLbl9.nb], ["prayerHolidayBar", L.prHolBar],
      ["prayerWeather", L.prWeather], ["prayerAdhan", ext9("prAdhan", lang)],
      ["prayerAdhanFajrDedicated", ({ nb: "🌅 Egen Fajr-Adhan-lyd (kun Fajr)", en: "🌅 Dedicated Fajr Adhan Audio (Fajr only)", ar: "🌅 صوت أذان الفجر المخصّص (للفجر فقط)", so: "🌅 Aadaan Gaar ah oo Fajr", tr: "🌅 Özel Sabah Ezanı Sesi (Sadece Sabah)", ku: "🌅 Dengê Taybet ê Ezanê Fecrê", ur: "🌅 مخصوص اذانِ فجر آواز (صرف فجر)", fa: "🌅 صدای اختصاصی اذان صبح (فقط صبح)", ps: "🌅 د سهار ځانګړی اذان (یوازې سهار)" })[lang] || "🌅 Dedicated Fajr Adhan"],
      ["prayerPostAdhanDua", ({ nb: "🤲 Dua etter Adhan (automatisk kort)", en: "🤲 Post-Adhan Dua (Auto Card)", ar: "🤲 دعاء ما بعد الأذان (بطاقة تلقائية)", so: "🤲 Ducada Aadaanka ka dib", tr: "🤲 Ezan Sonrası Duası (Otomatik Kart)", ku: "🤲 Duaya Piştî Ezanê (Karta Xweber)", ur: "🤲 اذان کے بعد کی دعا (خودکار کارڈ)", fa: "🤲 دعای پس از اذان (کارت خودکار)", ps: "🤲 تر اذان وروسته دعا (اتومات کارت)" })[lang] || "🤲 Post-Adhan Dua"],
      ["prayerMonthlyBtn", L.prMonthly], ["prayerRamadanBtn", ext9("prRamadan", lang) + ((STORE.settings && STORE.settings.ramadanTimetable && STORE.settings.ramadanTimetable.startDate) ? ` (${STORE.settings.ramadanTimetable.startDate})` : "")],
      ["astronomyTools", astroLbl9[lang] || astroLbl9.nb], ["andalusEmblem", embLbl9[lang] || embLbl9.nb],
      ["mosqueTvMode", ({ nb: "Moskéskjerm (Fullskjerm TV)", en: "Mosque TV Kiosk Mode", ar: "وضع شاشة المسجد والجمعة", so: "Shaashadda Masaajidka (TV)", tr: "Cami TV Ekran Modu", ku: "Ekrana Mizgeftê (TV)", ur: "مسجد ٹی وی اسکرین موڈ", fa: "حالت نمایشگر مسجد", ps: "د جومات سکرین حالت" })[lang] || "Moskéskjerm (Fullskjerm TV)"],
      ["autoCivicThemes", ({ nb: "Automatisk 17. mai & Nyttår-tema", en: "Auto 17. mai & New Year Themes", ar: "تفعيل تلقائي لهوية 17 مايو والسنة الجديدة", so: "Mawduuca 17. mai & Sannadka (Toos)", tr: "Otomatik 17 Mayıs & Yeni Yıl Teması", ku: "Temaya Xweser a 17. mai & Sala Nû", ur: "خودکار 17 مئی اور نیا سال تھیم", fa: "فعال‌سازی خودکار تم ۱۷ مه و سال نو", ps: "د ۱۷ مې او نوي کال اتومات بڼه" })[lang] || "Automatisk 17. mai & Nyttår-tema"]
    ];
    const prRowDefs = [
      ["fajr", tMain("fajr")], ["dhuhr", tMain("dhuhr")], ["asr", tMain("asr")],
      ["maghrib", tMain("maghrib")], ["isha", tMain("isha")], ["jumuah", tMain("jumuah")],
      ["iqamah", L.prIqamah]
    ];
    const prOn = prElDefs.filter(([k]) => vis[k] !== false).length + prRowDefs.filter(([k]) => vis.prayers[k] !== false).length;
    const prTotal = prElDefs.length + prRowDefs.length;

    // 4. Holidays (Categories + Granular Individual Holiday Catalog)
    const hiddenHolSet = new Set(Array.isArray(vis.holidays.hiddenKeys) ? vis.holidays.hiddenKeys : []);
    const holCatalog = (typeof window.NKS_GET_HOLIDAY_CATALOG === "function") ? window.NKS_GET_HOLIDAY_CATALOG(lang) : [];
    const holOnCount = holCatalog.filter(h => !hiddenHolSet.has(h.holKey)).length;

    // 5. News & Activities
    const allNews = (STORE.news || []).slice().sort((a, b) => String((b && b.date) || "").localeCompare(String((a && a.date) || "")));
    const newsOn = allNews.filter(n => n.visible !== false).length;

    // 6. Ticker & Dhikr
    const allTk = STORE.ticker || [];
    const allDh = STORE.customWisdom || [];
    const tkDhOn = allTk.filter(t => t.active !== false).length + allDh.filter(d => d.active !== false).length + (vis.showBuiltinWisdom !== false ? 1 : 0);
    const tkDhTotal = allTk.length + allDh.length + 1;

    // 7. Greetings & Pillars
    const allGr = (STORE.greetings || []).slice().sort((a, b) => String((b && b.date) || "").localeCompare(String((a && a.date) || "")));
    const allPl = (STORE.communitySection && STORE.communitySection.pillars) || [];
    const grPlOn = allGr.filter(g => g.visible !== false).length + allPl.filter(p => p.visible !== false).length;
    const grPlTotal = allGr.length + allPl.length;

    // 8. Campaigns, Weekly & Local Deals, Harstad Tabs, Halal Places
    const allCamp = (STORE.settings && STORE.settings.donationCampaigns) || [];
    const allDeals = (STORE.settings && STORE.settings.deals) || [];
    const hiddenWkSet = new Set(Array.isArray(vis.hiddenWeeklyStores) ? vis.hiddenWeeklyStores : []);
    const allWkStores = (typeof window.NKS_GET_WEEKLY_DEAL_STORES === "function") ? window.NKS_GET_WEEKLY_DEAL_STORES() : [];
    const allHalal = (STORE.settings && STORE.settings.halalPlaces) || [];
    const hgPrepLbl = ext9("hgPrep", lang);
    const hgTabDefs = [
      ["services", L.hgTabServ],
      ["newcomer", ({nb:"🧳 Ny i Harstad (30 dager)",en:"🧳 New in Harstad (30 Days)",ar:"🧳 القادم الجديد (30 يوماً)",so:"🧳 Cusub Harstad",tr:"🧳 Harstad'a Yeni Gelenler",ku:"🧳 Nû li Harstad",ur:"🧳 ہارسٹاڈ میں نئے افراد",fa:"🧳 تازه‌وارد در هارستاد",ps:"🧳 هارسټاد کې نوي کسان"})[lang] || "🧳 New in Harstad"],
      ["rights", ({nb:"⚖️ Rettigheter (Skole & Jobb)",en:"⚖️ School & Work Rights",ar:"⚖️ الحقوق (المدرسة والعمل)",so:"⚖️ Xuquuqda (Dugsi & Shaqo)",tr:"⚖️ Okul & İş Hakları",ku:"⚖️ Maf (Dibistan & Kar)",ur:"⚖️ حقوق (اسکول و ملازمت)",fa:"⚖️ حقوق (مکتب و کار)",ps:"⚖️ حقوق (ښوونځی او کار)"})[lang] || "⚖️ School & Work Rights"],
      ["kids", L.hgTabKids], ["leisure", L.hgTabLeisure], ["halal", L.hgTabHalal],
      ["arctic", ({nb:"❄️ Arktisk vinter & sol",en:"❄️ Arctic Winter & Sun",ar:"❄️ الشتاء القطبي والشمس",so:"❄️ Jiilaalka Waqooyi",tr:"❄️ Kutup Kışı & Güneş",ku:"❄️ Zivistana Bakur",ur:"❄️ قطبی سردی اور سورج",fa:"❄️ زمستان قطبی و آفتاب",ps:"❄️ قطبي ژمی او لمر"})[lang] || "❄️ Arctic Winter"],
      ["transport", L.hgTabTrans], ["preparedness", hgPrepLbl]
    ];
    const toolsOn = allCamp.filter(c => c.active !== false).length + allWkStores.filter(w => !hiddenWkSet.has(w.id)).length + allDeals.filter(d => d.visible !== false && d.active !== false).length + allHalal.filter(h => h.visible !== false).length + hgTabDefs.filter(([k]) => vis.harstadTabs[k] !== false).length;
    const toolsTotal = allCamp.length + allWkStores.length + allDeals.length + allHalal.length + hgTabDefs.length;

    // 9. Gallery, Board & Annual Transparency Archive
    const allPh = (STORE.gallery && STORE.gallery.photos) || [];
    const allVd = (STORE.gallery && STORE.gallery.videos) || [];
    const allBd = STORE.board || [];
    const allAa = (STORE.settings && STORE.settings.annualArchive) || [];
    const gbOn = allPh.filter(p => p.visible !== false).length + allVd.filter(v => v.visible !== false).length + allBd.filter(b => b.visible !== false).length + allAa.filter(a => a.visible !== false).length;
    const gbTotal = allPh.length + allVd.length + allBd.length + allAa.length;

    const grp = (key, title, countTxt, innerHtml) => `
      <details class="vis-group-card" data-vis-grp="${key}" ${_openDisplayGroups.has(key) ? "open" : ""}>
        <summary>
          <span>${escapeHtml(title)}</span>
          <span class="vis-count-pill">${escapeHtml(countTxt)}</span>
        </summary>
        ${innerHtml}
      </details>`;

    const DISP_CONFIRM_9 = {
      nb: {
        btnSave: "💾 Bekreft & lagre endringer",
        saving: "⏳ Lagrer og synkroniserer...",
        dirty: (n) => `⚠️ ${n} ulagrede endringer — klikk «Bekreft & lagre» for å lagre til skyen`,
        clean: "✅ Alle visningsinnstillinger er lagret",
        savedOk: "✅ Alle visningsendringer ble bekreftet, lagret og synkronisert!",
        savedLocal: "⚠️ Lagret lokalt i denne nettleseren (logg inn med Firebase-passord for skysynk).",
        btnRestore: "↺ Gjenopprett siste sky-kopi",
        confirmRestore: "Vil du gjenopprette siste stabile sikkerhetskopi fra skyen?"
      },
      en: {
        btnSave: "💾 Confirm & Save Changes",
        saving: "⏳ Saving & syncing...",
        dirty: (n) => `⚠️ ${n} unconfirmed change(s) — click «Confirm & Save Changes» to commit`,
        clean: "✅ All display settings are confirmed & saved",
        savedOk: "✅ All display changes confirmed, saved, and synced to the cloud!",
        savedLocal: "⚠️ Saved locally only (sign in with Firebase password to sync across devices).",
        btnRestore: "↺ Restore Last Stable Snapshot",
        confirmRestore: "Restore the last stable cloud snapshot now?"
      },
      ar: {
        btnSave: "💾 تأكيد وحفظ التعديلات",
        saving: "⏳ جارٍ التأكيد والحفظ...",
        dirty: (n) => `⚠️ لديك (${n}) تعديلات بانتظار التأكيد — اضغط «تأكيد وحفظ التعديلات» لتثبيتها`,
        clean: "✅ جميع إعدادات الإظهار والإخفاء محفوظة ومؤكّدة",
        savedOk: "✅ تم تأكيد وحفظ جميع تعديلات الإظهار والإخفاء ومزامنتها بنجاح!",
        savedLocal: "⚠️ تم التأكيد والحفظ محلياً فقط (سجّل الدخول بكلمة مرور Firebase للمزامنة السحابية).",
        btnRestore: "↺ استعادة آخر نسخة سحابية مستقرة",
        confirmRestore: "هل تريد استعادة آخر نسخة إعدادات سحابية مستقرة الآن؟"
      },
      so: {
        btnSave: "💾 Xaqiiji oo Kaydi Isbeddellada",
        saving: "⏳ Waa la kaydinayaa...",
        dirty: (n) => `⚠️ ${n} isbeddel oo aan la xaqiijin — guji «Xaqiiji oo Kaydi»`,
        clean: "✅ Dhammaan mîhengaha muuqashada waa la kaydiyay",
        savedOk: "✅ Isbeddellada muuqashada waa la xaqiijiyay waana la kaydiyay!",
        savedLocal: "⚠️ Waxaa lagu kaydiyay biraawsarkan keliya (ku gal Firebase).",
        btnRestore: "↺ Soo celi nuqulkii u dambeeyay",
        confirmRestore: "Ma rabtaa inaad soo celiso nuqulkii ugu dambeeyay ee xasilloon?"
      },
      tr: {
        btnSave: "💾 Değişiklikleri Onayla ve Kaydet",
        saving: "⏳ Kaydediliyor...",
        dirty: (n) => `⚠️ ${n} onaylanmamış değişiklik — kaydetmek için «Onayla ve Kaydet»e tıklayın`,
        clean: "✅ Tüm görünürlük ayarları onaylandı ve kaydedildi",
        savedOk: "✅ Tüm görünürlük değişiklikleri onaylandı ve buluta kaydedildi!",
        savedLocal: "⚠️ Yalnızca yerel olarak kaydedildi (bulut için Firebase şifresiyle giriş yapın).",
        btnRestore: "↺ Son Kararlı Yedeği Geri Yükle",
        confirmRestore: "Son kararlı bulut yedeği geri yüklensin mi?"
      },
      ku: {
        btnSave: "💾 Guhertinan Piştrast bike û Tomar bike",
        saving: "⏳ Tê tomarkirin...",
        dirty: (n) => `⚠️ ${n} guhertinên ne-piştrastkirî — ji bo tomarkirinê bitikîne`,
        clean: "✅ Hemû mîhengên xuyabûnê hatine tomarkirin",
        savedOk: "✅ Hemû guhertinên xuyabûnê hatin piştrastkirin û tomarkirin!",
        savedLocal: "⚠️ Tenê herêmî hat tomarkirin (ji bo ewrê bi Firebase têkeve).",
        btnRestore: "↺ Kopiya Dawî ya Aram Vegerîne",
        confirmRestore: "Tu dixwazî kopiya dawî ya aram a ewrê vegerînî?"
      },
      ur: {
        btnSave: "💾 تبدیلیوں کی تصدیق اور محفوظ کریں",
        saving: "⏳ محفوظ اور ہم آہنگ ہو رہا ہے...",
        dirty: (n) => `⚠️ (${n}) تبدیلیاں تصدیق کی منتظر ہیں — محفوظ کرنے کے لیے بٹن دبائیں`,
        clean: "✅ ڈسپلے کی تمام ترتیبات محفوظ اور تصدیق شدہ ہیں",
        savedOk: "✅ ڈسپلے کی تمام تبدیلیاں تصدیق اور محفوظ کر دی گئیں!",
        savedLocal: "⚠️ صرف مقامی طور پر محفوظ ہوئیں (کلاؤڈ کے لیے Firebase پاس ورڈ سے لاگ ان کریں)۔",
        btnRestore: "↺ آخری مستحکم بیک اپ بحال کریں",
        confirmRestore: "کیا آپ آخری مستحکم کلاؤڈ بیک اپ بحال کرنا چاہتے ہیں؟"
      },
      fa: {
        btnSave: "💾 تأیید و ذخیره تغییرات",
        saving: "⏳ در حال تأیید و ذخیره...",
        dirty: (n) => `⚠️ (${n}) تغییر در انتظار تأیید — برای ثبت نهایی روی دکمه تأیید کلیک کنید`,
        clean: "✅ همه تنظیمات نمایش ذخیره و تأیید شده‌اند",
        savedOk: "✅ همه تغییرات نمایش با موفقیت تأیید، ذخیره و همگام شدند!",
        savedLocal: "⚠️ فقط به‌صورت محلی ذخیره شد (برای همگام‌سازی ابری با رمز Firebase وارد شوید).",
        btnRestore: "↺ بازیابی آخرین نسخه پایدار ابری",
        confirmRestore: "آیا می‌خواهید آخرین نسخه پایدار ابری بازیابی شود؟"
      },
      ps: {
        btnSave: "💾 بدلونونه تایید او ثبت کړئ",
        saving: "⏳ تایید او ثبت کېږي...",
        dirty: (n) => `⚠️ (${n}) بدلونونه د تایید په تمه دي — د ثبت لپاره تڼۍ کېکاږئ`,
        clean: "✅ د ښکارېدو ټول تنظیمات ثبت او تایید شوي دي",
        savedOk: "✅ د ښکارېدو ټول بدلونونه تایید، ثبت او همغږي شول!",
        savedLocal: "⚠️ یوازې سیمه‌ییز ثبت شول (د کلاوډ لپاره د Firebase پټنوم سره ننوځئ).",
        btnRestore: "↺ وروستۍ باثباته کلاوډ نسخه بېرته راولئ",
        confirmRestore: "آیا غواړئ وروستۍ باثباته کلاوډ نسخه بېرته راولئ؟"
      }
    };
    const DC = DISP_CONFIRM_9[lang] || DISP_CONFIRM_9.nb;
    const isDirtyNow = _displayPendingChanges > 0;

    box.innerHTML = `
      <div class="adm-u-033">
        <h4 class="adm-u-166">${escapeHtml(L.head)}</h4>
        <div class="adm-u-045">
          ${isSuperAdmin() ? `<button type="button" class="btn btn-outline btn-sm" id="adm-disp-restore-snap">${escapeHtml(DC.btnRestore)}</button>` : ""}
          <button type="button" class="btn btn-gold btn-sm" id="adm-disp-reset-all">${escapeHtml(L.btnResetAll)}</button>
        </div>
      </div>

      <div class="adm-display-confirm-bar ${isDirtyNow ? "is-dirty" : "is-clean"}" id="adm-disp-confirm-bar">
        <div class="adm-display-confirm-info" id="adm-disp-dirty-badge">
          ${escapeHtml(isDirtyNow ? DC.dirty(_displayPendingChanges) : DC.clean)}
        </div>
        <button type="button" class="btn ${isDirtyNow ? "btn-primary" : "btn-outline"} btn-sm" id="adm-disp-confirm-save">${escapeHtml(DC.btnSave)}</button>
      </div>
      <div id="adm-disp-status" class="alert-box alert-${escapeHtml(_displayLastSavedType)} adm-disp-msg ${_displayLastSavedMsg ? "is-shown" : "is-hidden"}">${escapeHtml(_displayLastSavedMsg)}</div>

      <div class="alert-box alert-info adm-u-167">${escapeHtml(L.intro)}</div>

      ${grp("sections", L.gSections, `${secOn} / ${secDefs.length}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="sections" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="sections" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${secDefs.map(([k, lbl]) => pill(`data-v-sec="${k}"`, vis[k] !== false, escapeHtml(lbl))).join("")}
        </div>
      `)}

      ${grp("services", L.gServices, `${svcOn} / ${svcKeys.length}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="services" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="services" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${svcKeys.map(k => pill(`data-v-svc="${k}"`, vis.services[k] !== false, escapeHtml((L.sv && L.sv[k]) || k))).join("")}
        </div>
        ${((STORE.settings && STORE.settings.fuelStations) || []).length ? `
          <div class="adm-u-168">⛽ ${escapeHtml(ext9("fuelStSub", lang))}</div>
          <div class="vis-check-grid">
            ${((STORE.settings && STORE.settings.fuelStations) || []).map(st => {
              const hiddenFs = new Set(Array.isArray(vis.hiddenFuelStations) ? vis.hiddenFuelStations : []);
              return pill(`data-v-fuelst="${escapeHtml(st.id)}"`, !hiddenFs.has(st.id), `⛽ ${escapeHtml(st.name)}`);
            }).join("")}
          </div>` : ""}
      `)}

      ${grp("prayer", L.gPrayer, `${prOn} / ${prTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="prayer" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="prayer" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${prElDefs.map(([k, lbl]) => pill(`data-v-sec="${k}"`, vis[k] !== false, escapeHtml(lbl))).join("")}
          ${prRowDefs.map(([k, lbl]) => pill(`data-v-pr="${k}"`, vis.prayers[k] !== false, escapeHtml(lbl))).join("")}
        </div>
      `)}

      ${grp("holidays", L.gHolidays, `${holOnCount} / ${holCatalog.length}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="holidays" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="holidays" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${pill('data-v-holcat="norway"', vis.holidays.norway !== false, '<img src="images/icon-no-emblem-3d.webp?v=12.76" class="nks-ico-no-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + escapeHtml(L.holCatNo))}
          ${pill('data-v-holcat="school"', vis.holidays.school !== false, '<img src="images/icon-kids-edu.png?v=12.76" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + escapeHtml(L.holCatSch))}
          ${pill('data-v-holcat="islamic"', vis.holidays.islamic !== false, '<img src="images/ramadan-icon-3.webp?v=12.76" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + escapeHtml(L.holCatIsl))}
        </div>
        ${holCatalog.length ? `
          <div class="adm-u-168">${escapeHtml(L.holItemsSub)}</div>
          <div class="vis-check-grid">
            ${holCatalog.map(h => {
              const icon = h.kind === "norway" ? '<img src="images/icon-no-emblem-3d.webp?v=12.76" class="nks-ico-no-3d nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />' : (h.kind === "school" ? '<img src="images/icon-kids-edu.png?v=12.76" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />' : (h.kind === "eid" ? '<img src="images/icon-mosque.png?v=12.76" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />' : '<img src="images/ramadan-icon-3.webp?v=12.76" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" />'));
              return pill(`data-v-holkey="${escapeHtml(h.holKey)}"`, !hiddenHolSet.has(h.holKey), `${icon} ${escapeHtml(h.label)}`);
            }).join("")}
          </div>` : ""}
      `)}

      ${grp("news", L.gNews, `${newsOn} / ${allNews.length}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="news" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="news" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${allNews.map(n => pill(`data-v-news="${escapeHtml(n.id)}"`, n.visible !== false, `📰 ${escapeHtml(pickLang(n.title, lang))} <small class="adm-u-169">(${escapeHtml(n.date || "")})</small>`)).join("")}
        </div>
      `)}

      ${grp("tickerDhikr", L.gTickerDhikr, `${tkDhOn} / ${tkDhTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="tickerDhikr" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="tickerDhikr" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${allTk.map(t => pill(`data-v-tk="${escapeHtml(t.id)}"`, t.active !== false, `📢 ${escapeHtml(pickLang(t.text, lang))}`)).join("")}
          ${pill('data-v-sec="showBuiltinWisdom"', vis.showBuiltinWisdom !== false, escapeHtml(L.builtinDhikr))}
          ${allDh.map(d => pill(`data-v-dh="${escapeHtml(d.id)}"`, d.active !== false, `✨ ${escapeHtml(d.arabic || pickLang(d.text, lang))}`)).join("")}
        </div>
      `)}

      ${grp("greetingsPillars", L.gGreetingsPillars, `${grPlOn} / ${grPlTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="greetingsPillars" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="greetingsPillars" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${allGr.map(g => pill(`data-v-gr="${escapeHtml(g.id)}"`, g.visible !== false, `${g.type === "condolence" ? "🕊️" : "🎉"} ${escapeHtml(pickLang(g.title, lang))}`)).join("")}
          ${allPl.map((p, idx) => pill(`data-v-pl="${idx}"`, p.visible !== false, `🏛️ ${escapeHtml(pickLang(p.title, lang))}`)).join("")}
        </div>
      `)}

      ${grp("tools", L.gTools, `${toolsOn} / ${toolsTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="tools" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="tools" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${pill('data-v-sec="donationCampaigns"', vis.donationCampaigns !== false, escapeHtml(L.campGlobal))}
          ${pill('data-v-sec="donationRecurring"', vis.donationRecurring !== false, escapeHtml(({nb:"🔄 Vis fane for faste månedlige gaver",en:"🔄 Monthly Recurring Donations Tab",ar:"🔄 عرض تبويب التبرع الشهري الثابت",so:"🔄 Tabaruc billeed joogto ah",tr:"🔄 Aylık Düzenli Bağış Sekmesi",ku:"🔄 Beşa Bexşa Mehane",ur:"🔄 ماہانہ مستقل عطیات ٹیب",fa:"🔄 نمایش تب کمک ماهانه ثابت",ps:"🔄 د میاشتنیو مرستو برخه"})[lang] || "🔄 Monthly Recurring Donations Tab"))}
          ${pill('data-v-sec="encyclopediaNorthNorway"', vis.encyclopediaNorthNorway !== false, escapeHtml(({nb:"❄️ Vis seksjon «Muslim i Nord-Norge»",en:"❄️ Muslim in Northern Norway Section",ar:"❄️ عرض قسم المسلم في شمال النرويج",so:"❄️ Qaybta Muslimka Waqooyiga Norway",tr:"❄️ Kuzey Norveç'te Müslüman Bölümü",ku:"❄️ Beşa Misilman li Bakurê Norwêcê",ur:"❄️ شمالی ناروے میں مسلمان سیکشن",fa:"❄️ نمایش بخش مسلمان در شمال ناروی",ps:"❄️ په شمالي ناروې کې د مسلمان برخه"})[lang] || "❄️ Muslim in Northern Norway Section"))}
          ${pill('data-v-sec="encyclopediaFoundations"', vis.encyclopediaFoundations !== false, escapeHtml(ext9("encFndVis", lang)))}
          ${pill('data-v-sec="encyclopediaDialogue"', vis.encyclopediaDialogue !== false, escapeHtml(ext9("encDlgVis", lang)))}
          ${pill('data-v-sec="encyclopediaSciMiracles"', vis.encyclopediaSciMiracles !== false, escapeHtml(ext9("encSciVis", lang)))}
          ${pill('data-v-sec="encyclopediaLangMiracles"', vis.encyclopediaLangMiracles !== false, escapeHtml(ext9("encLangVis", lang)))}
          ${pill('data-v-sec="quranKnight"', vis.quranKnight !== false, escapeHtml(({nb:"🏆 Koranskole: Månedens helt",en:"🏆 Quran School: Knight of the Month",ar:"🏆 مدرسة القرآن: بطاقة فارس الشهر",so:"🏆 Dugsiga Quraanka: Geesiga Bisha",tr:"🏆 Kur'an Okulu: Ayın Kahramanı",ku:"🏆 Dibistana Quranê: Xwendekarê Mehê",ur:"🏆 قرآن اسکول: ماہ کا ستارہ",fa:"🏆 مکتب قرآن: کارت قهرمان ماه",ps:"🏆 قرآن مدرسه: د میاشتې اتل"})[lang] || "🏆 Quran Knight"))}
          ${pill('data-v-sec="quranKnightArchive"', vis.quranKnightArchive !== false, escapeHtml(({nb:"🏅 Koranskole: Helt-arkiv",en:"🏅 Quran School: Knights Archive",ar:"🏅 مدرسة القرآن: أرشيف فرسان الشهر",so:"🏅 Dugsiga Quraanka: Kaydka",tr:"🏅 Kur'an Okulu: Kahramanlar Arşivi",ku:"🏅 Dibistana Quranê: Arşîv",ur:"🏅 قرآن اسکول: سابقہ ستاروں کا آرکائیو",fa:"🏅 مکتب قرآن: آرشیو قهرمانان",ps:"🏅 قرآن مدرسه: د اتلانو آرشیف"})[lang] || "🏅 Quran Archive"))}
          ${pill('data-v-sec="quranSchedule"', vis.quranSchedule !== false, escapeHtml(({nb:"🕒 Koranskole: Timeplan-bånd",en:"🕒 Quran School: Schedule Banner",ar:"🕒 مدرسة القرآن: شريط المواعيد",so:"🕒 Dugsiga Quraanka: Jadwalka",tr:"🕒 Kur'an Okulu: Ders Saatleri Şeridi",ku:"🕒 Dibistana Quranê: Bername",ur:"🕒 قرآن اسکول: اوقات کی پٹی",fa:"🕒 مکتب قرآن: نوار زمان‌بندی",ps:"🕒 قرآن مدرسه: د مهالوېش پټۍ"})[lang] || "🕒 Quran Schedule"))}
          ${pill('data-v-sec="quranSyllabus"', vis.quranSyllabus !== false, escapeHtml(({nb:"📖 Koranskole: Ukens pensum",en:"📖 Quran School: Weekly Syllabus",ar:"📖 مدرسة القرآن: مقرر الأسبوع",so:"📖 Dugsiga Quraanka: Casharka Usbuuca",tr:"📖 Kur'an Okulu: Haftalık Ödev",ku:"📖 Dibistana Quranê: Dersa Hefteyê",ur:"📖 قرآن اسکول: ہفتہ وار سبق",fa:"📖 مکتب قرآن: درس هفته",ps:"📖 قرآن مدرسه: د اونۍ درس"})[lang] || "📖 Weekly Syllabus"))}
          ${pill('data-v-sec="guideEnterIslam"', vis.guideEnterIslam !== false, escapeHtml(ext9("gIslamVis", lang)))}
          ${pill('data-v-sec="guideWudu"', vis.guideWudu !== false, escapeHtml(ext9("gWuduVis", lang)))}
          ${pill('data-v-sec="guidePrayer"', vis.guidePrayer !== false, escapeHtml(ext9("gPrayerVis", lang)))}
          ${allCamp.map(c => pill(`data-v-camp="${escapeHtml(c.id)}"`, c.active !== false, `💛 ${escapeHtml(pickLang(c.title, lang))}`)).join("")}
        </div>
        <div class="adm-u-170">${escapeHtml(L.hgTabsSub)}</div>
        <div class="vis-check-grid">
          ${hgTabDefs.map(([k, lbl]) => pill(`data-v-hgtab="${k}"`, vis.harstadTabs[k] !== false, escapeHtml(lbl))).join("")}
          ${allHalal.map(h => pill(`data-v-hl="${escapeHtml(h.id)}"`, h.visible !== false, `🥩 ${escapeHtml(h.name)}`)).join("")}
        </div>
        <div class="adm-u-170">🕌 ${escapeHtml(tMain("ddMosque"))}:</div>
        <div class="vis-check-grid">
          ${pill('data-v-mqtab="current"', vis.mosqueTabs.current !== false, "🕌 " + escapeHtml(({nb:"Dagens moské & Qibla",en:"Current Mosque & Qibla",ar:"الوضع الحالي والقبلة",so:"Masjidka Hadda & Qibla",tr:"Mevcut Cami & Kıble",ku:"Mizgefta Niha & Qible",ur:"موجودہ مسجد اور قبلہ",fa:"وضعیت فعلی و قبله",ps:"اوسنی جومات او قبله"})[lang] || "Current Mosque & Qibla"))}
          ${pill('data-v-mqtab="vision"', vis.mosqueTabs.vision !== false, "🏗️ " + escapeHtml(({nb:"Fremtidsvisjon & plantegninger",en:"Renovation Vision & Plans",ar:"رؤية التطوير والمخططات",so:"Aragtida & Naqshadaha",tr:"Yenileme Vizyonu & Planlar",ku:"Dîtina Paşerojê & Plan",ur:"مرمت کا وژن اور نقشے",fa:"چشم‌انداز و نقشه‌ها",ps:"راتلونکی لید او نقشې"})[lang] || "Renovation Vision & Plans"))}
          ${pill('data-v-mqtab="plan"', vis.mosqueTabs.plan !== false, "📋 " + escapeHtml(({nb:"Gjennomføringsplan & faser",en:"Execution Plan & Phases",ar:"خطة التنفيذ والمراحل",so:"Qorshaha Fulinta & Marxaladaha",tr:"Uygulama Planı & Aşamalar",ku:"Plana Pêkanînê & Qonax",ur:"عملدرآمد کا منصوبہ اور مراحل",fa:"پلان اجرایی و مراحل",ps:"د پلي کولو پلان او مرحلې"})[lang] || "Execution Plan & Phases"))}
        </div>
        <div class="adm-u-170">${escapeHtml(L.wkStoresSub)}</div>
        <div class="vis-check-grid">
          ${pill('data-v-sec="dealsWeekly"', vis.dealsWeekly !== false, escapeHtml(L.wkDealsGlobal))}
          ${allWkStores.map(w => pill(`data-v-wkstore="${escapeHtml(w.id)}"`, !hiddenWkSet.has(w.id), `${w.icon} ${escapeHtml(w.name)}`)).join("")}
        </div>
                ${allDeals.length ? `<div class="adm-u-170">${escapeHtml(L.dealsSub)}</div><div class="vis-check-grid">${allDeals.map(d => pill(`data-v-deal="${escapeHtml(d.id)}"`, d.visible !== false && d.active !== false, `🏷️ ${escapeHtml(d.storeName || "")} — ${escapeHtml(pickLang(d.title, lang))}`)).join("")}</div>` : ""}
      `)}

      ${grp("galleryBoard", L.gGalleryBoard, `${gbOn} / ${gbTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="galleryBoard" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="galleryBoard" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid adm-u-171">
          ${pill('data-v-sec="autoGalleryNews"', vis.autoGalleryNews !== false, escapeHtml(L.autoGalNews))}
        </div>
        ${allPh.length ? `<div class="adm-u-172">${escapeHtml(L.photosSub)}</div><div class="vis-check-grid">${allPh.map(p => pill(`data-v-ph="${escapeHtml(p.id)}"`, p.visible !== false, `🖼️ ${escapeHtml(pickLang(p.caption, lang))}`)).join("")}</div>` : ""}
        ${allVd.length ? `<div class="adm-u-170">${escapeHtml(L.videosSub)}</div><div class="vis-check-grid">${allVd.map(v => pill(`data-v-vd="${escapeHtml(v.id)}"`, v.visible !== false, `🎬 ${escapeHtml(pickLang(v.title, lang))}`)).join("")}</div>` : ""}
        ${allBd.length ? (() => {
          const dispReg = allBd.filter(b => b && !isDeputyBoardMember(b));
          const dispDep = allBd.filter(b => b && isDeputyBoardMember(b));
          return `
            ${dispReg.length ? `<div class="nks-heading-ico adm-u-173"><img src="images/icon-member.png?v=12.76" class="board-badge-ico" alt="" width="16" height="16" /><span>${escapeHtml(ext9("bmRegHead", lang))} (${dispReg.length})</span></div><div class="vis-check-grid">${dispReg.map(b => pill(`data-v-bd="${escapeHtml(b.id)}"`, b.visible !== false, `${escapeHtml(pickLang(b.name, lang))}`)).join("")}</div>` : ""}
            ${dispDep.length ? `<div class="nks-heading-ico adm-u-174"><img src="images/icon-dsb-shield.png?v=12.76" class="board-badge-ico" alt="" width="16" height="16" /><span>${escapeHtml(ext9("bmDepHead", lang))} (${dispDep.length})</span></div><div class="vis-check-grid">${dispDep.map(b => pill(`data-v-bd="${escapeHtml(b.id)}"`, b.visible !== false, `${escapeHtml(pickLang(b.name, lang))}`)).join("")}</div>` : ""}
          `;
        })() : ""}
        ${allAa.length ? `<div class="adm-u-170">${escapeHtml(ext9("annArchSub", lang))}</div><div class="vis-check-grid">${allAa.map(a => pill(`data-v-aa="${escapeHtml(a.id)}"`, a.visible !== false, `📂 ${escapeHtml(a.year || "")} — ${escapeHtml(pickLang(a.title, lang))}`)).join("")}</div>` : ""}
      `)}
    `;

    // Remember which <details> groups are open across instant live refreshes
    box.querySelectorAll("details[data-vis-grp]").forEach(det => {
      det.addEventListener("toggle", () => {
        const k = det.dataset.visGrp;
        if (det.open) _openDisplayGroups.add(k);
        else _openDisplayGroups.delete(k);
      });
    });

    // Stage display changes immediately on screen & mark pending until explicit Confirm & Save click
    const commitDisplay = () => {
      _displayPendingChanges += 1;
      _displayLastSavedMsg = "";
      // Save locally & live-preview on site immediately without spamming cloud until confirmed
      saveStore(true);
      renderAdmDisplaySafe();
    };

    async function confirmAndSaveDisplayNow() {
      const saveBtn = document.getElementById("adm-disp-confirm-save");
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = DC.saving;
      }
      logAdminAction("display_confirm_save", `Confirmed ${_displayPendingChanges || 1} visibility change(s)`);
      saveStore(true);
      let res = { ok: false, reason: "local_only" };
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushNow === "function") {
        // Push full meta + news/gallery visibility states cleanly
        res = await window.NKS_FIREBASE.pushNow(["all"]);
      }
      _displayPendingChanges = 0;
      if (res && res.ok) {
        _displayLastSavedType = "success";
        _displayLastSavedMsg = DC.savedOk;
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(DC.savedOk, "success", 5000);
      } else if (res && res.reason === "local_only") {
        _displayLastSavedType = "warn";
        _displayLastSavedMsg = DC.savedLocal;
      } else {
        _displayLastSavedType = "error";
        _displayLastSavedMsg = `⚠️ ${(res && res.reason) || "Sync error"}`;
      }
      renderAdmDisplaySafe();
    }

    const confirmSaveBtn = document.getElementById("adm-disp-confirm-save");
    if (confirmSaveBtn) {
      confirmSaveBtn.addEventListener("click", () => { confirmAndSaveDisplayNow(); });
    }

    const restoreSnapBtn = document.getElementById("adm-disp-restore-snap");
    if (restoreSnapBtn) {
      restoreSnapBtn.addEventListener("click", async () => {
        if (!confirm(DC.confirmRestore)) return;
        restoreSnapBtn.disabled = true;
        try {
          if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.restoreLastSnapshot === "function") {
            const r = await window.NKS_FIREBASE.restoreLastSnapshot();
            if (r && r.ok) {
              _displayPendingChanges = 0;
              _displayLastSavedType = "success";
              _displayLastSavedMsg = "✅ " + tAdm("savedOk");
              renderAdminPanel();
            }
          }
        } finally {
          restoreSnapBtn.disabled = false;
        }
      });
    }

    // Reset all visibility back to ON
    document.getElementById("adm-disp-reset-all").addEventListener("click", async () => {
      if (!confirm(L.resetConfirm)) return;
      STORE.visibility = buildDefaultVisibility();
      (STORE.news || []).forEach(n => { n.visible = true; });
      (STORE.ticker || []).forEach(t => { t.active = true; });
      (STORE.customWisdom || []).forEach(d => { d.active = true; });
      (STORE.greetings || []).forEach(g => { g.visible = true; });
      ((STORE.communitySection && STORE.communitySection.pillars) || []).forEach(p => { p.visible = true; });
      ((STORE.settings && STORE.settings.donationCampaigns) || []).forEach(c => { c.active = true; });
      ((STORE.settings && STORE.settings.halalPlaces) || []).forEach(h => { h.visible = true; });
      ((STORE.settings && STORE.settings.deals) || []).forEach(d => { d.visible = true; d.active = true; });
      ((STORE.gallery && STORE.gallery.photos) || []).forEach(p => { p.visible = true; });
      ((STORE.gallery && STORE.gallery.videos) || []).forEach(v => { v.visible = true; });
      (STORE.board || []).forEach(b => { b.visible = true; });
      ((STORE.settings && STORE.settings.annualArchive) || []).forEach(a => { a.visible = true; });
      _displayPendingChanges = 1;
      await confirmAndSaveDisplayNow();
      renderAdminPanel();
    });

    // Bulk group show/hide buttons
    box.querySelectorAll(".vis-bulk-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const grpKey = btn.dataset.bulk;
        const on = btn.dataset.val === "1";
        if (grpKey === "sections") {
          secDefs.forEach(([k]) => { vis[k] = on; });
        } else if (grpKey === "services") {
          svcKeys.forEach(k => { vis.services[k] = on; });
          vis.hiddenFuelStations = on ? [] : ((STORE.settings && STORE.settings.fuelStations) || []).map(st => st.id);
        } else if (grpKey === "prayer") {
          prElDefs.forEach(([k]) => { vis[k] = on; });
          prRowDefs.forEach(([k]) => { vis.prayers[k] = on; });
          if (STORE.settings && STORE.settings.ramadanTimetable) {
            STORE.settings.ramadanTimetable.enabled = on;
            markAdminTabDirty("adm-settings");
          }
        } else if (grpKey === "holidays") {
          vis.holidays.norway = on;
          vis.holidays.school = on;
          vis.holidays.islamic = on;
          vis.holidays.hiddenKeys = on ? [] : holCatalog.map(h => h.holKey);
        } else if (grpKey === "news") {
          (STORE.news || []).forEach(n => { n.visible = on; });
        } else if (grpKey === "tickerDhikr") {
          (STORE.ticker || []).forEach(t => { t.active = on; });
          vis.showBuiltinWisdom = on;
          (STORE.customWisdom || []).forEach(d => { d.active = on; });
        } else if (grpKey === "greetingsPillars") {
          (STORE.greetings || []).forEach(g => { g.visible = on; });
          ((STORE.communitySection && STORE.communitySection.pillars) || []).forEach(p => { p.visible = on; });
        } else if (grpKey === "tools") {
          vis.donationCampaigns = on;
          vis.donationRecurring = on;
          vis.encyclopediaNorthNorway = on;
          vis.encyclopediaFoundations = on;
          vis.encyclopediaDialogue = on;
          vis.encyclopediaSciMiracles = on;
          vis.encyclopediaLangMiracles = on;
          vis.quranKnight = on;
          vis.quranKnightArchive = on;
          vis.quranSchedule = on;
          vis.quranSyllabus = on;
          vis.guideEnterIslam = on;
          vis.guideWudu = on;
          vis.guidePrayer = on;
          ["current", "vision", "plan"].forEach(k => { vis.mosqueTabs[k] = on; });
          ((STORE.settings && STORE.settings.donationCampaigns) || []).forEach(c => { c.active = on; });
          hgTabDefs.forEach(([k]) => { vis.harstadTabs[k] = on; });
          ((STORE.settings && STORE.settings.halalPlaces) || []).forEach(h => { h.visible = on; });
          ((STORE.settings && STORE.settings.deals) || []).forEach(d => { d.visible = on; d.active = on; });
          vis.dealsWeekly = on;
          vis.hiddenWeeklyStores = on ? [] : allWkStores.map(w => w.id);
        } else if (grpKey === "galleryBoard") {
          vis.autoGalleryNews = on;
          ((STORE.gallery && STORE.gallery.photos) || []).forEach(p => { p.visible = on; });
          ((STORE.gallery && STORE.gallery.videos) || []).forEach(v => { v.visible = on; });
          (STORE.board || []).forEach(b => { b.visible = on; });
          ((STORE.settings && STORE.settings.annualArchive) || []).forEach(a => { a.visible = on; });
        }
        commitDisplay();
      });
    });

    // Individual checkboxes
    box.querySelectorAll('input[type="checkbox"]').forEach(chk => {
      chk.addEventListener("change", () => {
        const on = chk.checked;
        if (chk.dataset.vSec) {
          vis[chk.dataset.vSec] = on;
          if (chk.dataset.vSec === "prayerRamadanBtn") {
            STORE.settings = STORE.settings || {};
            STORE.settings.ramadanTimetable = STORE.settings.ramadanTimetable || { enabled: false, startDate: "", days: 30, hijriYear: "1448", showImsak: false, imsakOffsetMin: 10, welcome: { ...(DEFAULT_RAMADAN_WELCOME || {}) } };
            STORE.settings.ramadanTimetable.enabled = on;
            markAdminTabDirty("adm-settings");
            if (on && !/^\d{4}-\d{2}-\d{2}$/.test(String(STORE.settings.ramadanTimetable.startDate || "").trim())) {
              const hintMap = { nb: "ℹ️ Velg startdato for 1. Ramadan under «Konstanter» for at ikonet skal vises.", en: "ℹ️ Please set 1 Ramadan start date in Settings to display the icon.", ar: "ℹ️ يرجى تحديد تاريخ أول يوم في رمضان داخل «الثوابت» حتى تظهر الأيقونة على الصفحة الرئيسية.", so: "ℹ️ Dooro taariikhda 1 Ramadaan gudaha Settings.", tr: "ℹ️ Simgenin görünmesi için Ayarlar'dan 1 Ramazan tarihini seçin.", ku: "ℹ️ Roja 1em a Remezanê di Mîhengan de hilbijêre.", ur: "ℹ️ آئیکن دکھانے کے لیے ترتیبات میں یکم رمضان کی تاریخ مقرر کریں۔", fa: "ℹ️ برای نمایش آیکون، تاریخ اول ماه رمضان را در تنظیمات انتخاب کنید.", ps: "ℹ️ د آیکون د ښکارېدو لپاره په تنظیماتو کې د ۱ رمضان نېټه وټاکئ." };
              if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(hintMap[lang] || hintMap.nb, "info", 5000);
            }
          }
        }
        else if (chk.dataset.vSvc) vis.services[chk.dataset.vSvc] = on;
        else if (chk.dataset.vPr) vis.prayers[chk.dataset.vPr] = on;
        else if (chk.dataset.vHolcat) vis.holidays[chk.dataset.vHolcat] = on;
        else if (chk.dataset.vHolkey) {
          const hk = chk.dataset.vHolkey;
          const set = new Set(Array.isArray(vis.holidays.hiddenKeys) ? vis.holidays.hiddenKeys : []);
          if (on) set.delete(hk);
          else set.add(hk);
          vis.holidays.hiddenKeys = Array.from(set);
        } else if (chk.dataset.vNews) {
          const it = (STORE.news || []).find(n => n.id === chk.dataset.vNews);
          if (it) it.visible = on;
        } else if (chk.dataset.vTk) {
          const it = (STORE.ticker || []).find(t => t.id === chk.dataset.vTk);
          if (it) it.active = on;
        } else if (chk.dataset.vDh) {
          const it = (STORE.customWisdom || []).find(d => d.id === chk.dataset.vDh);
          if (it) it.active = on;
        } else if (chk.dataset.vGr) {
          const it = (STORE.greetings || []).find(g => g.id === chk.dataset.vGr);
          if (it) it.visible = on;
        } else if (chk.dataset.vPl !== undefined) {
          const pl = ((STORE.communitySection && STORE.communitySection.pillars) || [])[Number(chk.dataset.vPl)];
          if (pl) pl.visible = on;
        } else if (chk.dataset.vCamp) {
          const it = ((STORE.settings && STORE.settings.donationCampaigns) || []).find(c => c.id === chk.dataset.vCamp);
          if (it) it.active = on;
        } else if (chk.dataset.vHgtab) {
          vis.harstadTabs[chk.dataset.vHgtab] = on;
        } else if (chk.dataset.vMqtab) {
          vis.mosqueTabs[chk.dataset.vMqtab] = on;
        } else if (chk.dataset.vDeal) {
          const it = ((STORE.settings && STORE.settings.deals) || []).find(d => d.id === chk.dataset.vDeal);
          if (it) { it.visible = on; it.active = on; }
        } else if (chk.dataset.vFuelst) {
          const fid = chk.dataset.vFuelst;
          const set = new Set(Array.isArray(vis.hiddenFuelStations) ? vis.hiddenFuelStations : []);
          if (on) set.delete(fid);
          else set.add(fid);
          vis.hiddenFuelStations = Array.from(set);
        } else if (chk.dataset.vWkstore) {
          const sid = chk.dataset.vWkstore;
          const set = new Set(Array.isArray(vis.hiddenWeeklyStores) ? vis.hiddenWeeklyStores : []);
          if (on) set.delete(sid);
          else set.add(sid);
          vis.hiddenWeeklyStores = Array.from(set);
        } else if (chk.dataset.vHl) {
          const it = ((STORE.settings && STORE.settings.halalPlaces) || []).find(h => h.id === chk.dataset.vHl);
          if (it) it.visible = on;
        } else if (chk.dataset.vPh) {
          const it = ((STORE.gallery && STORE.gallery.photos) || []).find(p => p.id === chk.dataset.vPh);
          if (it) it.visible = on;
        } else if (chk.dataset.vVd) {
          const it = ((STORE.gallery && STORE.gallery.videos) || []).find(v => v.id === chk.dataset.vVd);
          if (it) it.visible = on;
        } else if (chk.dataset.vBd) {
          const it = (STORE.board || []).find(b => b.id === chk.dataset.vBd);
          if (it) it.visible = on;
        } else if (chk.dataset.vAa) {
          const it = ((STORE.settings && STORE.settings.annualArchive) || []).find(a => a.id === chk.dataset.vAa);
          if (it) it.visible = on;
        }
        commitDisplay();
      });
    });
  }

  // ---- TAB: ADMIN USERS & PERMISSIONS (Super-Admin "admin" Exclusive) ----
  let editingAdminUserId = null;
  let resettingAdminUserId = null;

  function generateStrongAdminPassword() {
    const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    const lower = "abcdefghjkmnpqrstuvwxyz";
    const nums = "23456789";
    const sym = "@#!$%";
    const pick = (str) => str[Math.floor(Math.random() * str.length)];
    let chars = [pick(upper), pick(upper), pick(lower), pick(lower), pick(lower), pick(nums), pick(nums), pick(nums), pick(sym), pick(lower)];
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars.join("");
  }

  function renderAdmUsers() {
    const box = document.getElementById("adm-users");
    if (!box) return;
    if (!isSuperAdmin()) {
      box.innerHTML = "";
      return;
    }
    const lang = getLang();
    const users = getAdminUsers();
    const editU = editingAdminUserId ? users.find(u => u.id === editingAdminUserId) : null;

    const U_I18N = {
      nb: {
        head: "Administrer brukere og tilgangsrettigheter",
        superNote: "Brukeren «admin» er hovedadministrator med full tilgang til alle verktøy og kan ikke slettes eller begrenses.",
        formNew: "➕ Legg til ny bruker med valgte tillatelser",
        formEdit: "✏️ Rediger bruker og tillatelser",
        lblUser: "Brukernavn *",
        phUser: "f.eks. quran_laerer eller media",
        lblDisplay: "Navn / Rolle (valgfritt)",
        phDisplay: "f.eks. Koranskoleansvarlig",
        lblPass: "Passord *",
        lblPassEdit: "Nytt passord (la stå tomt for å beholde nåværende)",
        phPass: "Minst 4 tegn",
        lblActive: "Kontoen er aktiv (kan logge inn)",
        permHead: "Velg verktøy og faner denne brukeren har tilgang til:",
        permTabsSub: "Faner i kontrollpanelet",
        permToolsSub: "Ekstra verktøy",
        btnAll: "☑️ Velg alle",
        btnNone: "☐ Fjern alle",
        btnSaveNew: "➕ Opprett bruker",
        btnSaveEdit: "💾 Lagre endringer",
        btnCancel: "Avbryt / Ny bruker",
        listHead: "Registrerte brukere i kontrollpanelet",
        colUser: "Bruker",
        colPerms: "Tillatelser / Tilgang",
        colStatus: "Status",
        superBadge: "🛡️ Hovedadministrator — Full tilgang til alt",
        protectedTxt: "Beskyttet hovedkonto",
        errUserReq: "Brukernavn må ha minst 3 tegn og ikke inneholde mellomrom.",
        errReserved: "Brukernavnet «admin» er reservert for hovedadministrator.",
        errDup: "Dette brukernavnet er allerede i bruk.",
        errPassReq: "Passord må ha minst 8 tegn med både bokstaver og tall.",
        errPermReq: "Velg minst én fane som brukeren skal ha tilgang til."
      },
      en: {
        head: "Manage Admin Users & Tool Permissions",
        superNote: "The user «admin» is the primary Super Administrator with full access to all tools and cannot be deleted or restricted.",
        formNew: "➕ Add New User with Custom Permissions",
        formEdit: "✏️ Edit User & Permissions",
        lblUser: "Username *",
        phUser: "e.g. quran_teacher or media_team",
        lblDisplay: "Full Name / Role (optional)",
        phDisplay: "e.g. Quran School Coordinator",
        lblPass: "Password *",
        lblPassEdit: "New Password (leave blank to keep current)",
        phPass: "At least 4 characters",
        lblActive: "Account active (can sign in)",
        permHead: "Select which tools and tabs this user can access:",
        permTabsSub: "Control Panel Tabs",
        permToolsSub: "Additional Tools",
        btnAll: "☑️ Select All",
        btnNone: "☐ Clear All",
        btnSaveNew: "➕ Create User",
        btnSaveEdit: "💾 Save Changes",
        btnCancel: "Cancel / New User",
        listHead: "Registered Control Panel Users",
        colUser: "User",
        colPerms: "Granted Tools / Permissions",
        colStatus: "Status",
        superBadge: "🛡️ Primary Super Admin — Full Access to All Tools",
        protectedTxt: "Protected main account",
        errUserReq: "Username must be at least 3 characters with no spaces.",
        errReserved: "The username «admin» is reserved for the Primary Super Administrator.",
        errDup: "This username is already taken.",
        errPassReq: "Password must be at least 8 characters with letters and numbers.",
        errPermReq: "Please select at least one tab permission for this user."
      },
      ar: {
        head: "إدارة مستخدمي لوحة التحكم وتحديد الصلاحيات",
        superNote: "المستخدم «admin» هو المسؤول الرئيسي بكامل الصلاحيات على جميع أدوات الموقع ولا يمكن حذفه أو تقييد صلاحياته.",
        formNew: "➕ إضافة مستخدم جديد وتحديد صلاحياته",
        formEdit: "✏️ تعديل بيانات وصلاحيات المستخدم",
        lblUser: "اسم المستخدم *",
        phUser: "مثال: quran_admin أو media",
        lblDisplay: "الاسم الكامل / الصفة (اختياري)",
        phDisplay: "مثال: مسؤول مدرسة القرآن / اللجنة الإعلامية",
        lblPass: "كلمة المرور *",
        lblPassEdit: "كلمة مرور جديدة (اتركه فارغاً للإبقاء على الحالية)",
        phPass: "4 أحرف أو أرقام على الأقل",
        lblActive: "الحساب مفعّل (يُسمح له بتسجيل الدخول)",
        permHead: "حدّد الأدوات والأقسام التي يمكن لهذا المستخدم الوصول إليها:",
        permTabsSub: "أقسام لوحة التحكم",
        permToolsSub: "أدوات إضافية",
        btnAll: "☑️ تحديد الكل",
        btnNone: "☐ إلغاء التحديد",
        btnSaveNew: "➕ إضافة المستخدم وحفظ الصلاحيات",
        btnSaveEdit: "💾 حفظ تعديلات المستخدم",
        btnCancel: "إلغاء التعديل / مستخدم جديد",
        listHead: "قائمة مستخدمي لوحة التحكم وصلاحياتهم",
        colUser: "المستخدم",
        colPerms: "الصلاحيات والأدوات المتاحة",
        colStatus: "الحالة",
        superBadge: "🛡️ المسؤول الرئيسي — كامل الصلاحيات",
        protectedTxt: "الحساب الرئيسي المحمي",
        errUserReq: "يجب أن يتكوّن اسم المستخدم من 3 أحرف على الأقل بدون مسافات.",
        errReserved: "اسم المستخدم «admin» محجوز حصرياً للمسؤول الرئيسي.",
        errDup: "اسم المستخدم هذا مسجّل مسبقاً، يرجى اختيار اسم آخر.",
        errPassReq: "يجب أن تتكوّن كلمة المرور من 8 خانات على الأقل وتجمع بين حروف وأرقام.",
        errPermReq: "يرجى تحديد مربع صلاحية واحد على الأقل من أقسام لوحة التحكم."
      },
      ur: {
        head: "کنٹرول پینل صارفین اور اختیارات کا انتظام",
        superNote: "صارف «admin» مرکزی منتظم ہے جس کے پاس مکمل اختیارات ہیں اور اسے حذف یا محدود نہیں کیا جا سکتا۔",
        formNew: "➕ نیا صارف شامل کریں اور اختیارات متعین کریں",
        formEdit: "✏️ صارف اور اختیارات میں ترمیم کریں",
        lblUser: "صارف نام *",
        phUser: "مثال: quran_admin",
        lblDisplay: "نام / عہدہ (اختیاری)",
        phDisplay: "مثال: قرآن اسکول منتظم",
        lblPass: "پاس ورڈ *",
        lblPassEdit: "نیا پاس ورڈ (موجودہ برقرار رکھنے کے لیے خالی چھوڑ دیں)",
        phPass: "کم از کم 4 حروف",
        lblActive: "اکاؤنٹ فعال ہے",
        permHead: "وہ ٹولز اور حصے منتخب کریں جن تک یہ صارف رسائی حاصل کر سکتا ہے:",
        permTabsSub: "کنٹرول پینل کے حصے",
        permToolsSub: "اضافی ٹولز",
        btnAll: "☑️ سب منتخب کریں",
        btnNone: "☐ انتخاب ختم کریں",
        btnSaveNew: "➕ صارف شامل کریں",
        btnSaveEdit: "💾 تبدیلیاں محفوظ کریں",
        btnCancel: "منسوخ / نیا صارف",
        listHead: "رجسٹرڈ صارفین اور ان کے اختیارات",
        colUser: "صارف",
        colPerms: "دستیاب اختیارات",
        colStatus: "حیثیت",
        superBadge: "🛡️ مرکزی منتظم — مکمل اختیارات",
        protectedTxt: "محفوظ مرکزی اکاؤنٹ",
        errUserReq: "صارف نام کم از کم 3 حروف کا ہو اور خالی جگہ نہ ہو۔",
        errReserved: "صارف نام «admin» مرکزی منتظم کے لیے مخصوص ہے۔",
        errDup: "یہ صارف نام پہلے سے موجود ہے۔",
        errPassReq: "پاس ورڈ کم از کم 8 حروف اور اعداد پر مشتمل ہونا چاہیے۔",
        errPermReq: "کم از کم ایک حصہ منتخب کریں۔"
      },
      fa: {
        head: "مدیریت کاربران پنل کنترل و صلاحیت‌ها",
        superNote: "کاربر «admin» مدیر اصلی با تمام اختیارات است و قابل حذف یا محدودسازی نیست.",
        formNew: "➕ افزودن کاربر جدید و تعیین صلاحیت‌ها",
        formEdit: "✏️ ویرایش کاربر و صلاحیت‌ها",
        lblUser: "نام کاربری *",
        phUser: "مثال: quran_admin",
        lblDisplay: "نام / سمت (اختیاری)",
        phDisplay: "مثال: مسئول مکتب قرآن",
        lblPass: "رمز عبور *",
        lblPassEdit: "رمز عبور جدید (برای حفظ رمز فعلی خالی بگذارید)",
        phPass: "حداقل ۸ کاراکتر (حروف و اعداد)",
        lblActive: "حساب فعال است",
        permHead: "بخش‌ها و ابزارهای مجاز برای این کاربر را انتخاب کنید:",
        permTabsSub: "بخش‌های پنل کنترل",
        permToolsSub: "ابزارهای اضافی",
        btnAll: "☑️ انتخاب همه",
        btnNone: "☐ لغو همه",
        btnSaveNew: "➕ افزودن کاربر",
        btnSaveEdit: "💾 ذخیره تغییرات",
        btnCancel: "انصراف / کاربر جدید",
        listHead: "کاربران ثبت‌شده و صلاحیت‌های آنان",
        colUser: "کاربر",
        colPerms: "صلاحیت‌ها",
        colStatus: "وضعیت",
        superBadge: "🛡️ مدیر اصلی — صلاحیت کامل",
        protectedTxt: "حساب اصلی محافظت‌شده",
        errUserReq: "نام کاربری باید حداقل ۳ کاراکتر بدون فاصله باشد.",
        errReserved: "نام کاربری «admin» مخصوص مدیر اصلی است.",
        errDup: "این نام کاربری قبلاً ثبت شده است.",
        errPassReq: "رمز عبور باید حداقل ۸ کاراکتر و شامل حروف و اعداد باشد.",
        errPermReq: "لطفاً حداقل یک بخش را انتخاب کنید."
      },
      ps: {
        head: "د کنټرول پنل کاروونکو او صلاحیتونو مدیریت",
        superNote: "کاروونکی «admin» اصلي مدیر دی چې بشپړ صلاحیت لري او نه شي حذف کېدای.",
        formNew: "➕ نوی کاروونکی اضافه کول او صلاحیتونه ټاکل",
        formEdit: "✏️ کاروونکی او صلاحیتونه سمول",
        lblUser: "کارن نوم *",
        phUser: "بېلګه: quran_admin",
        lblDisplay: "نوم / دنده (اختیاري)",
        phDisplay: "بېلګه: د قرآن مدرسې مسوول",
        lblPass: "پټنوم *",
        lblPassEdit: "نوی پټنوم (د اوسني ساتلو لپاره خالي پرېږدئ)",
        phPass: "لږ تر لږه ۸ توري او عددونه",
        lblActive: "حساب فعال دی",
        permHead: "هغه برخې وټاکئ چې دا کاروونکی ورته لاسرسی ولري:",
        permTabsSub: "د کنټرول پنل برخې",
        permToolsSub: "اضافي وسایل",
        btnAll: "☑️ ټول وټاکئ",
        btnNone: "☐ انتخاب لرې کړئ",
        btnSaveNew: "➕ کاروونکی اضافه کړئ",
        btnSaveEdit: "💾 بدلونونه ثبت کړئ",
        btnCancel: "لغوه / نوی کاروونکی",
        listHead: "ثبت شوي کاروونکي او صلاحیتونه",
        colUser: "کاروونکی",
        colPerms: "صلاحیتونه",
        colStatus: "حالت",
        superBadge: "🛡️ اصلي مدیر — بشپړ صلاحیت",
        protectedTxt: "خوندي اصلي حساب",
        errUserReq: "کارن نوم باید لږ تر لږه ۳ توري او بې له تشې وي.",
        errReserved: "کارن نوم «admin» د اصلي مدیر لپاره ځانګړی دی.",
        errDup: "دا کارن نوم مخکې ثبت شوی دی.",
        errPassReq: "پټنوم باید لږ تر لږه ۸ توري او عددونه ولري.",
        errPermReq: "مهرباني وکړئ لږ تر لږه یوه برخه وټاکئ."
      },
      so: {
        head: "Maamulka Isticmaalayaasha & Ogolaanshaha",
        superNote: "Isticmaalaha «admin» waa Maamulaha Guud ee leh dhammaan awoodaha, lamana tirtiri karo.",
        formNew: "➕ Ku dar isticmaale cusub oo xulo ogolaanshaha",
        formEdit: "✏️ Wax ka beddel isticmaalaha & ogolaanshaha",
        lblUser: "Magaca isticmaalaha *",
        phUser: "tusaale: media_team",
        lblDisplay: "Magaca / Doorka (ikhtiyaari)",
        phDisplay: "tusaale: Maamulka Dugsiga Quraanka",
        lblPass: "Furaha sirta *",
        lblPassEdit: "Fure cusub (bannaan u daa si aad u hayso kii hore)",
        phPass: "Ugu yaraan 4 xaraf",
        lblActive: "Akoonku wuu shaqaynayaa",
        permHead: "Dooro qalabka iyo qaybaha uu isticmaalahan geli karo:",
        permTabsSub: "Qaybaha Guddi-maamulka",
        permToolsSub: "Qalab dheeraad ah",
        btnAll: "☑️ Dooro dhammaan",
        btnNone: "☐ Ka saar dhammaan",
        btnSaveNew: "➕ Samee isticmaale",
        btnSaveEdit: "💾 Kaydi isbeddelka",
        btnCancel: "Jooji / Cusub",
        listHead: "Isticmaalayaasha diiwaangashan",
        colUser: "Isticmaale",
        colPerms: "Ogolaanshaha la siiyay",
        colStatus: "Xaaladda",
        superBadge: "🛡️ Maamulaha Guud — Awood buuxda",
        protectedTxt: "Akoonka guud ee la ilaaliyo",
        errUserReq: "Magaca isticmaaluhu waa inuu ahaadaa ugu yaraan 3 xaraf bilaa bannaan.",
        errReserved: "Magaca «admin» waxaa u gaar ah Maamulaha Guud.",
        errDup: "Magacan hore ayaa loo isticmaalay.",
        errPassReq: "Furaha sirta ahi waa inuu ahaadaa ugu yaraan 8 xaraf (xarfo iyo lambaro).",
        errPermReq: "Fadlan dooro ugu yaraan hal qayb."
      },
      tr: {
        head: "Kontrol Paneli Kullanıcıları ve Yetki Yönetimi",
        superNote: "«admin» kullanıcısı tüm araçlara tam yetkili Ana Yöneticidir; silinemez ve yetkileri kısıtlanamaz.",
        formNew: "➕ Yeni Kullanıcı Ekle ve Yetkileri Belirle",
        formEdit: "✏️ Kullanıcıyı ve Yetkileri Düzenle",
        lblUser: "Kullanıcı Adı *",
        phUser: "ör. kuran_okulu veya medya",
        lblDisplay: "Ad Soyad / Görev (isteğe bağlı)",
        phDisplay: "ör. Kur'an Okulu Sorumlusu",
        lblPass: "Şifre *",
        lblPassEdit: "Yeni Şifre (mevcut şifreyi korumak için boş bırakın)",
        phPass: "En az 4 karakter",
        lblActive: "Hesap aktif (giriş yapabilir)",
        permHead: "Bu kullanıcının erişebileceği araçları ve sekmeleri seçin:",
        permTabsSub: "Kontrol Paneli Sekmeleri",
        permToolsSub: "Ek Araçlar",
        btnAll: "☑️ Tümünü Seç",
        btnNone: "☐ Seçimi Temizle",
        btnSaveNew: "➕ Kullanıcı Oluştur",
        btnSaveEdit: "💾 Değişiklikleri Kaydet",
        btnCancel: "İptal / Yeni Kullanıcı",
        listHead: "Kayıtlı Kullanıcılar ve Yetkileri",
        colUser: "Kullanıcı",
        colPerms: "Yetkili Olduğu Araçlar",
        colStatus: "Durum",
        superBadge: "🛡️ Ana Yönetici — Tüm Yetkilere Sahip",
        protectedTxt: "Korumalı ana hesap",
        errUserReq: "Kullanıcı adı boşluksuz en az 3 karakter olmalıdır.",
        errReserved: "«admin» kullanıcı adı Ana Yönetici için ayrılmıştır.",
        errDup: "Bu kullanıcı adı zaten kayıtlı.",
        errPassReq: "Şifre harf ve rakam içeren en az 8 karakter olmalıdır.",
        errPermReq: "Lütfen en az bir sekme yetkisi seçin."
      },
      ku: {
        head: "Rêveberiya Bikarhêneran û Desthilatiyan",
        superNote: "Bikarhênerê «admin» Rêveberê Sereke ye bi hemû desthilatiyan û nayê jêbirin an sînorkirin.",
        formNew: "➕ Bikarhênerê Nû Zêde bike û Desthilatiyan Hilbijêre",
        formEdit: "✏️ Bikarhêner û Desthilatiyan Biguherîne",
        lblUser: "Navê Bikarhêner *",
        phUser: "mînak: medya an quran",
        lblDisplay: "Nav / Erk (bijarte)",
        phDisplay: "mînak: Berpirsê Dibistana Quranê",
        lblPass: "Şîfre *",
        lblPassEdit: "Şîfreya nû (vala bihêle ji bo parastina ya kevin)",
        phPass: "Herî kêm 4 tîp",
        lblActive: "Hesab çalak e",
        permHead: "Amûr û beşên ku ev bikarhêner dikare bigihîje wan hilbijêre:",
        permTabsSub: "Beşên Panela Kontrolê",
        permToolsSub: "Amûrên Zêde",
        btnAll: "☑️ Hemûyan Hilbijêre",
        btnNone: "☐ Hemûyan Rake",
        btnSaveNew: "➕ Bikarhêner Biafirîne",
        btnSaveEdit: "💾 Guhertinan Tomar bike",
        btnCancel: "Betal bike / Nû",
        listHead: "Bikarhênerên Tomarkirî û Desthilatiyên Wan",
        colUser: "Bikarhêner",
        colPerms: "Desthilatî",
        colStatus: "Rewş",
        superBadge: "🛡️ Rêveberê Sereke — Hemû Desthilatî",
        protectedTxt: "Hesabê sereke yê parastî",
        errUserReq: "Navê bikarhêner divê herî kêm 3 tîp bê valahî be.",
        errReserved: "Navê «admin» ji bo Rêveberê Sereke hatiye veqetandin.",
        errDup: "Ev navê bikarhêner berê hatiye bikaranîn.",
        errPassReq: "Şîfre divê herî kêm 8 tîp û hejmar be.",
        errPermReq: "Ji kerema xwe herî kêm beşek hilbijêre."
      }
    };
    const L = U_I18N[lang] || U_I18N.nb;
    const selectedPerms = new Set(editU && Array.isArray(editU.permissions) ? editU.permissions : []);

    function renderPermBox(p) {
      const checked = selectedPerms.has(p.key) ? "checked" : "";
      return `
        <label class="adm-chk-box ${checked ? "is-checked" : ""}">
          <input type="checkbox" class="adm-usr-perm adm-u-175" value="${p.key}" ${checked} />
          <span class="adm-u-025">${renderPermIconHtml(p)} ${escapeHtml(pickLang(p.labels, lang))}</span>
        </label>`;
    }

    const tabPermsHtml = ADMIN_PERMISSION_DEFS.filter(p => p.group === "tabs").map(renderPermBox).join("");
    const toolPermsHtml = ADMIN_PERMISSION_DEFS.filter(p => p.group === "tools").map(renderPermBox).join("");

    const permLookup = {};
    ADMIN_PERMISSION_DEFS.forEach(p => { permLookup[p.key] = p; });

    const PW_UI_9 = {
      nb: {
        colPass: "🔑 Passord / Tilbakestill",
        notStored: "Ikke lagret (trykk Tilbakestill)",
        btnReset: "🔑 Tilbakestill",
        btnSendMail: "📧 Send tilbakestilling",
        btnGen: "🎲 Generer",
        btnCopy: "📋",
        copied: "✅ Passord kopiert!",
        resetHead: "🔑 Tilbakestill passord for bruker:",
        lblOldPw: "Nåværende passord (valgfritt – kreves kun hvis ikke lagret i skyhvelvet)",
        lblNewPw: "Nytt sterkt passord (minst 8 tegn, bokstaver + tall) *",
        btnApplyReset: "💾 Lagre nytt passord",
        resetOkFb: "✅ Passordet ble oppdatert i både Firebase og kontrollpanelet!",
        resetOkLocal: "✅ Passordet ble oppdatert i kontrollpanelet. Merk: For eldre Firebase-konto uten lagret gammelt passord, bruk «Send tilbakestilling» eller Firebase Console.",
        resetEmailSent: (e) => `✅ Tilbakestillingslenke sendt til ${e}!`,
        resetEmailFail: "⚠️ Kunne ikke sende e-postlenke (kontoen må ha ekte e-postadresse).",
        superProtectedPw: "Firebase-passord (Super-Admin)",
        vaultNote: "🔒 Passordhvelvet lagres kun i privat nks_private (kun tilgjengelig for hovedadmin via e-postinnlogging) og eksporteres aldri offentlig."
      },
      en: {
        colPass: "🔑 Password / Reset",
        notStored: "Not stored (click Reset)",
        btnReset: "🔑 Reset",
        btnSendMail: "📧 Send Reset Link",
        btnGen: "🎲 Generate",
        btnCopy: "📋",
        copied: "✅ Password copied!",
        resetHead: "🔑 Reset Password for User:",
        lblOldPw: "Current Password (optional — auto-filled if stored in private vault)",
        lblNewPw: "New Strong Password (min 8 chars, letters + numbers) *",
        btnApplyReset: "💾 Save New Password",
        resetOkFb: "✅ Password updated in both Firebase Auth and Control Panel!",
        resetOkLocal: "✅ Password updated in Control Panel. Note: For an older Firebase account without a vaulted old password, use «Send Reset Link» or Firebase Console.",
        resetEmailSent: (e) => `✅ Firebase password reset link sent to ${e}!`,
        resetEmailFail: "⚠️ Could not send reset email (requires a real email address).",
        superProtectedPw: "Firebase Password (Super-Admin)",
        vaultNote: "🔒 Saved passwords are stored strictly inside private Firestore (nks_private, Super-Admin email auth only) and never exported publicly or to localStorage."
      },
      ar: {
        colPass: "🔑 كلمة المرور / إعادة الضبط",
        notStored: "غير مخزّنة — اضغط إعادة ضبط",
        btnReset: "🔑 إعادة ضبط",
        btnSendMail: "📧 إرسال رابط التعيين",
        btnGen: "🎲 توليد",
        btnCopy: "📋",
        copied: "✅ تم نسخ كلمة المرور!",
        resetHead: "🔑 إعادة ضبط كلمة المرور للمستخدم:",
        lblOldPw: "كلمة المرور الحالية (اختياري — تُعبّأ تلقائياً إن كانت محفوظة في الخزنة الخاصة)",
        lblNewPw: "كلمة المرور الجديدة القوية (8 خانات على الأقل: حروف + أرقام) *",
        btnApplyReset: "💾 اعتماد وحفظ كلمة المرور الجديدة",
        resetOkFb: "✅ تم تحديث كلمة المرور في كلٍّ من Firebase Authentication ولوحة التحكم بنجاح!",
        resetOkLocal: "✅ تم تحديث كلمة المرور في لوحة التحكم. ملاحظة: للحسابات القديمة التي لم تُحفظ كلمتها السابقة في الخزنة الخاصة، استخدم «إرسال رابط التعيين» أو Firebase Console لتحديث كلمة مرور Firebase.",
        resetEmailSent: (e) => `✅ تم إرسال رابط إعادة تعيين كلمة المرور من Firebase إلى ${e}!`,
        resetEmailFail: "⚠️ تعذّر إرسال الرابط (يتطلب حساباً ببريد إلكتروني حقيقي).",
        superProtectedPw: "كلمة مرور Firebase (Super-Admin)",
        vaultNote: "🔒 خزنة كلمات المرور تُحفظ حصرياً داخل المسار الخاص nks_private (مقفول على بريد المدير العام فقط) ولا تُصدَّر نهائياً للعموم أو في site-data.js أو localStorage."
      },
      so: {
        colPass: "🔑 Furaha Sirta / Dib-u-dejin",
        notStored: "Ma kaydsana (guji Dib-u-dejin)",
        btnReset: "🔑 Dib-u-deji",
        btnSendMail: "📧 Dir Linkiga",
        btnGen: "🎲 Samee",
        btnCopy: "📋",
        copied: "✅ Furaha waa la koobiyeeyay!",
        resetHead: "🔑 Dib-u-dejinta furaha sirta:",
        lblOldPw: "Furihii hore (ikhtiyaari)",
        lblNewPw: "Fure cusub oo adag (ugu yaraan 8 xaraf + lambar) *",
        btnApplyReset: "💾 Kaydi furaha cusub",
        resetOkFb: "✅ Furaha sirta waxaa laga cusboonaysiiyay Firebase iyo guddi-maamulka!",
        resetOkLocal: "✅ Furaha waa la cusboonaysiiyay. Akoonnada hore ee Firebase isticmaal linkiga iimaylka.",
        resetEmailSent: (e) => `✅ Linkiga dib-u-dejinta waxaa loo diray ${e}!`,
        resetEmailFail: "⚠️ Lama diri karin iimaylka dib-u-dejinta.",
        superProtectedPw: "Furaha Firebase (Super-Admin)",
        vaultNote: "🔒 Furayaasha waxaa lagu kaydiyaa keliya nks_private (Maamulaha Guud keliya)."
      },
      tr: {
        colPass: "🔑 Şifre / Sıfırlama",
        notStored: "Kayıtlı değil (Sıfırla'ya tıklayın)",
        btnReset: "🔑 Sıfırla",
        btnSendMail: "📧 Sıfırlama Bağlantısı",
        btnGen: "🎲 Oluştur",
        btnCopy: "📋",
        copied: "✅ Şifre kopyalandı!",
        resetHead: "🔑 Kullanıcı Şifresini Sıfırla:",
        lblOldPw: "Mevcut Şifre (isteğe bağlı — özel kasada kayıtlıysa otomatik dolar)",
        lblNewPw: "Yeni Güçlü Şifre (en az 8 karakter, harf + rakam) *",
        btnApplyReset: "💾 Yeni Şifreyi Kaydet",
        resetOkFb: "✅ Şifre hem Firebase Auth hem de Yönetim Panelinde güncellendi!",
        resetOkLocal: "✅ Şifre panelde güncellendi. Eski Firebase hesapları için e-posta sıfırlama bağlantısını kullanın.",
        resetEmailSent: (e) => `✅ Şifre sıfırlama bağlantısı ${e} adresine gönderildi!`,
        resetEmailFail: "⚠️ Sıfırlama bağlantısı gönderilemedi (gerçek e-posta gerekir).",
        superProtectedPw: "Firebase Şifresi (Super-Admin)",
        vaultNote: "🔒 Şifre kasası yalnızca özel nks_private alanında (Ana Yönetici) saklanır, herkese açık dışa aktarılmaz."
      },
      ku: {
        colPass: "🔑 Şîfre / Nûkirin",
        notStored: "Nehatiye tomarkirin (Nûkirin bitikîne)",
        btnReset: "🔑 Nû bike",
        btnSendMail: "📧 Girêdan Bişîne",
        btnGen: "🎲 Çêke",
        btnCopy: "📋",
        copied: "✅ Şîfre hat kopîkirin!",
        resetHead: "🔑 Şîfreya Bikarhêner Nû bike:",
        lblOldPw: "Şîfreya niha (bijarte)",
        lblNewPw: "Şîfreya nû ya bihêz (herî kêm 8 tîp + hejmar) *",
        btnApplyReset: "💾 Şîfreya Nû Tomar bike",
        resetOkFb: "✅ Şîfre di Firebase Auth û Panela Kontrolê de hat nûkirin!",
        resetOkLocal: "✅ Şîfre di panelê de hat nûkirin. Ji bo hesabên kevn ên Firebase girêdana e-nameyê bikar bîne.",
        resetEmailSent: (e) => `✅ Girêdana nûkirina şîfreyê ji ${e} re hat şandin!`,
        resetEmailFail: "⚠️ E-nameya nûkirinê nehat şandin.",
        superProtectedPw: "Şîfreya Firebase (Super-Admin)",
        vaultNote: "🔒 Xezîneya şîfreyan tenê di nks_private de (Rêveberê Sereke) tê parastin."
      },
      ur: {
        colPass: "🔑 پاس ورڈ / ری سیٹ",
        notStored: "محفوظ نہیں (ری سیٹ دبائیں)",
        btnReset: "🔑 ری سیٹ",
        btnSendMail: "📧 ری سیٹ لنک بھیجیں",
        btnGen: "🎲 تیار کریں",
        btnCopy: "📋",
        copied: "✅ پاس ورڈ کاپی ہو گیا!",
        resetHead: "🔑 صارف کا پاس ورڈ ری سیٹ کریں:",
        lblOldPw: "موجودہ پاس ورڈ (اختیاری — نجی والٹ میں ہونے پر خودکار)",
        lblNewPw: "نیا مضبوط پاس ورڈ (کم از کم 8 حروف + اعداد) *",
        btnApplyReset: "💾 نیا پاس ورڈ محفوظ کریں",
        resetOkFb: "✅ پاس ورڈ Firebase اور کنٹرول پینل دونوں میں اپ ڈیٹ ہو گیا!",
        resetOkLocal: "✅ پاس ورڈ پینل میں اپ ڈیٹ ہو گیا۔ پرانے Firebase اکاؤنٹ کے لیے ری سیٹ لنک استعمال کریں۔",
        resetEmailSent: (e) => `✅ پاس ورڈ ری سیٹ لنک ${e} پر بھیج دیا گیا!`,
        resetEmailFail: "⚠️ ری سیٹ ای میل نہیں بھیجی جا سکی (حقیقی ای میل درکار ہے)۔",
        superProtectedPw: "Firebase پاس ورڈ (Super-Admin)",
        vaultNote: "🔒 پاس ورڈ والٹ صرف نجی nks_private (مرکزی منتظم) میں محفوظ رہتا ہے اور کبھی عوامی نہیں ہوتا۔"
      },
      fa: {
        colPass: "🔑 رمز عبور / بازنشانی",
        notStored: "ذخیره نشده (بازنشانی را بزنید)",
        btnReset: "🔑 بازنشانی",
        btnSendMail: "📧 ارسال لینک بازنشانی",
        btnGen: "🎲 تولید رمز",
        btnCopy: "📋",
        copied: "✅ رمز عبور کپی شد!",
        resetHead: "🔑 بازنشانی رمز عبور برای کاربر:",
        lblOldPw: "رمز فعلی (اختیاری — در صورت وجود در خزانه خصوصی خودکار پر می‌شود)",
        lblNewPw: "رمز عبور قوی جدید (حداقل ۸ کاراکتر شامل حروف و اعداد) *",
        btnApplyReset: "💾 ذخیره رمز عبور جدید",
        resetOkFb: "✅ رمز عبور در Firebase و پنل مدیریت با موفقیت به‌روزرسانی شد!",
        resetOkLocal: "✅ رمز عبور در پنل به‌روز شد. برای حساب‌های قدیمی Firebase از لینک ایمیل استفاده کنید.",
        resetEmailSent: (e) => `✅ لینک بازنشانی رمز عبور به ${e} ارسال شد!`,
        resetEmailFail: "⚠️ ارسال لینک بازنشانی ممکن نشد (نیاز به ایمیل واقعی).",
        superProtectedPw: "رمز عبور Firebase (Super-Admin)",
        vaultNote: "🔒 خزانه رمزها فقط در مسیر خصوصی nks_private (مدیر ارشد) ذخیره می‌شود و هرگز عمومی نمی‌شود."
      },
      ps: {
        colPass: "🔑 پټنوم / بیا تنظیمول",
        notStored: "ثبت نه دی (بیا تنظیمول کېکاږئ)",
        btnReset: "🔑 بیا تنظیمول",
        btnSendMail: "📧 لینک ولېږئ",
        btnGen: "🎲 جوړول",
        btnCopy: "📋",
        copied: "✅ پټنوم کاپي شو!",
        resetHead: "🔑 د کاروونکي پټنوم بیا تنظیمول:",
        lblOldPw: "اوسنی پټنوم (اختیاري — که په خصوصي خزانه کې وي اتومات ډکېږي)",
        lblNewPw: "نوی پیاوړی پټنوم (لږ تر لږه ۸ توري او عددونه) *",
        btnApplyReset: "💾 نوی پټنوم ثبت کړئ",
        resetOkFb: "✅ پټنوم په Firebase او اداري پنل دواړو کې تازه شو!",
        resetOkLocal: "✅ پټنوم په پنل کې تازه شو. د زړو Firebase حسابونو لپاره د برېښنالیک لینک وکاروئ.",
        resetEmailSent: (e) => `✅ د پټنوم بیا تنظیمولو لینک ${e} ته ولېږل شو!`,
        resetEmailFail: "⚠️ لینک ونه لېږل شو (اصلي برېښنالیک اړین دی).",
        superProtectedPw: "د Firebase پټنوم (Super-Admin)",
        vaultNote: "🔒 د پټنوم خزانه یوازې په خصوصي nks_private (اصلي مدیر) کې ساتل کېږي."
      }
    };
    const PW = PW_UI_9[lang] || PW_UI_9.nb;
    const isFbSuperLogged = !!(window.NKS_FIREBASE && window.NKS_FIREBASE.isSuperAdminAuth && window.NKS_FIREBASE.isSuperAdminAuth());
    const resetU = resettingAdminUserId ? users.find(u => u.id === resettingAdminUserId) : null;
    const isRealEmail = (em) => !!(em && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) && !/@admins\.norkultursenter\.no$/i.test(em));

    const userRows = users.map(u => {
      const badges = (u.permissions || []).map(k => {
        const def = permLookup[k];
        if (!def) return "";
        return `<span class="adm-u-176">${renderPermIconHtml(def)} ${escapeHtml(pickLang(def.labels, lang))}</span>`;
      }).join("");
      const userRealMail = isRealEmail(u.authEmail) ? u.authEmail : (isRealEmail(u.username) ? u.username : "");
      return `
        <tr class="${editingAdminUserId === u.id || resettingAdminUserId === u.id ? "adm-row-hl" : ""}">
          <td>
            <strong dir="ltr" class="adm-u-177">${escapeHtml(u.username)}</strong>
            ${u.firebaseUid ? `<span class="adm-u-178">☁️ Firebase</span>` : ""}
            ${u.displayName && u.displayName !== u.username ? `<br/><small class="adm-u-016">${escapeHtml(u.displayName)}</small>` : ""}
          </td>
          <td class="adm-u-017">
            <small class="adm-u-179">🔒 ${escapeHtml(PW.notStored)}</small>
            <div class="adm-u-180">
              <button type="button" class="btn btn-gold btn-sm adm-reset-pw-open adm-u-181" data-id="${escapeHtml(u.id)}">${escapeHtml(PW.btnReset)}</button>
              ${userRealMail ? `<button type="button" class="btn btn-outline btn-sm adm-send-pw-mail adm-u-164" data-email="${escapeHtml(userRealMail)}">${escapeHtml(PW.btnSendMail)}</button>` : ""}
            </div>
          </td>
          <td class="adm-u-182">${badges || "—"}</td>
          <td>${u.active !== false ? "✅" : "⏸️"}</td>
          <td class="adm-u-017">
            <button type="button" class="btn btn-outline btn-sm adm-edit-usr" data-id="${u.id}">${escapeHtml(tMain("btnEdit"))}</button>
            <button type="button" class="btn btn-outline btn-sm adm-tog-usr" data-id="${u.id}">${u.active !== false ? "⏸️" : "▶️"}</button>
            <button type="button" class="btn btn-danger btn-sm adm-del-usr" data-id="${u.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>`;
    }).join("");

    box.innerHTML = `
      <div class="adm-u-033">
        <h4 class="adm-u-166">👤 ${escapeHtml(L.head)}</h4>
        ${editU ? `<button type="button" class="btn btn-outline btn-sm" id="adm-usr-cancel">${escapeHtml(L.btnCancel)}</button>` : ""}
      </div>

      <div class="alert-box alert-info adm-u-183">
        🛡️ ${escapeHtml(L.superNote)}
      </div>

      <div class="adm-edit-panel ${editU ? "is-editing" : ""}">
        <h5 class="adm-u-184">${escapeHtml(editU ? L.formEdit : L.formNew)}</h5>

        <div class="form-grid-2">
          <div class="form-group">
            <label for="adm-usr-name">${escapeHtml(L.lblUser)}</label>
            <input type="text" id="adm-usr-name" class="form-control adm-u-185" dir="ltr" placeholder="${escapeHtml(L.phUser)}" value="${editU ? escapeHtml(editU.username) : ""}" autocomplete="off" />
          </div>
          <div class="form-group">
            <label for="adm-usr-display">${escapeHtml(L.lblDisplay)}</label>
            <input type="text" id="adm-usr-display" class="form-control" placeholder="${escapeHtml(L.phDisplay)}" value="${editU ? escapeHtml(editU.displayName || "") : ""}" />
          </div>
          <div class="form-group">
            <label for="adm-usr-pass">${escapeHtml(editU ? L.lblPassEdit : L.lblPass)}</label>
            <div class="adm-u-186">
              <input type="password" id="adm-usr-pass" class="form-control adm-u-185" dir="ltr" placeholder="${escapeHtml(L.phPass)}" autocomplete="new-password" />
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-pass-gen" title="${escapeHtml(PW.btnGen)}">🎲</button>
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-pass-vis" title="👁️">👁️</button>
            </div>
          </div>
          <div class="form-group adm-u-187">
            <label class="adm-u-188">
              <input type="checkbox" id="adm-usr-active" ${(!editU || editU.active !== false) ? "checked" : ""} class="adm-u-189" />
              <span>${escapeHtml(L.lblActive)}</span>
            </label>
          </div>
        </div>

        <div class="adm-u-190">
          <div class="adm-u-033">
            <strong class="adm-u-191">🔐 ${escapeHtml(L.permHead)}</strong>
            <div class="adm-u-045">
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-sel-all">${escapeHtml(L.btnAll)}</button>
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-sel-none">${escapeHtml(L.btnNone)}</button>
            </div>
          </div>

          <div class="adm-u-192">${escapeHtml(L.permTabsSub)}</div>
          <div class="form-grid-2 adm-u-193">
            ${tabPermsHtml}
          </div>

          <div class="adm-u-192">${escapeHtml(L.permToolsSub)}</div>
          <div class="form-grid-2 adm-u-193">
            ${toolPermsHtml}
          </div>
        </div>

        <div id="adm-usr-err" class="alert-box alert-error adm-u-194"></div>
        <div id="adm-usr-status" class="alert-box alert-success adm-u-194"></div>
        <button type="button" class="btn btn-primary" id="adm-usr-save">${escapeHtml(editU ? L.btnSaveEdit : L.btnSaveNew)}</button>
      </div>

      ${resetU ? `
        <div id="adm-usr-reset-card" class="adm-pw-reset-card">
          <div class="adm-u-033">
            <strong class="adm-u-195">${escapeHtml(PW.resetHead)} <span dir="ltr">${escapeHtml(resetU.username)}</span></strong>
            <button type="button" class="btn btn-outline btn-sm" id="adm-rst-cancel">${escapeHtml(L.btnCancel)}</button>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label for="adm-rst-new-pw">${escapeHtml(PW.lblNewPw)}</label>
              <div class="adm-u-186">
                <input type="text" id="adm-rst-new-pw" class="form-control adm-u-185" dir="ltr" autocomplete="new-password" placeholder="Min 8 chars (A-z + 0-9)" />
                <button type="button" class="btn btn-outline btn-sm" id="adm-rst-gen">${escapeHtml(PW.btnGen)}</button>
              </div>
            </div>
            <div class="form-group">
              <label for="adm-rst-old-pw">${escapeHtml(PW.lblOldPw)}</label>
              <div class="adm-u-186">
                <input type="password" id="adm-rst-old-pw" class="form-control adm-u-185" dir="ltr" value="" autocomplete="off" />
                <button type="button" class="btn btn-outline btn-sm" id="adm-rst-old-pw-vis" aria-pressed="false" title="👁️">👁️</button>
              </div>
            </div>
          </div>
          <div id="adm-rst-msg" class="alert-box adm-u-194"></div>
          <div class="adm-u-196">
            <button type="button" class="btn btn-primary btn-sm" id="adm-rst-apply">${escapeHtml(PW.btnApplyReset)}</button>
            ${(isRealEmail(resetU.authEmail) || isRealEmail(resetU.username)) ? `<button type="button" class="btn btn-gold btn-sm adm-send-pw-mail" data-email="${escapeHtml(isRealEmail(resetU.authEmail) ? resetU.authEmail : resetU.username)}">${escapeHtml(PW.btnSendMail)}</button>` : ""}
          </div>
        </div>
      ` : ""}

      <div id="adm-usr-pw-feedback" class="alert-box adm-u-194"></div>
      <div class="adm-u-197">${escapeHtml(PW.vaultNote)}</div>
      <h4 class="adm-u-027">${escapeHtml(L.listHead)} (${users.length + 1})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(L.colUser)}</th>
              <th>${escapeHtml(PW.colPass)}</th>
              <th>${escapeHtml(L.colPerms)}</th>
              <th>${escapeHtml(L.colStatus)}</th>
              <th>${escapeHtml(tAdm("colActions"))}</th>
            </tr>
          </thead>
          <tbody>
            <tr class="adm-u-198">
              <td>
                <strong dir="ltr">admin</strong>
                <br/><small dir="ltr" class="adm-u-016">Super-Admin</small>
              </td>
              <td class="adm-u-017">
                <code dir="ltr" class="adm-u-199">••••••••</code>
                <button type="button" class="btn btn-outline btn-sm adm-send-pw-mail adm-u-181" data-email="Super-Admin">${escapeHtml(PW.btnSendMail)}</button>
              </td>
              <td class="adm-u-200"><span class="adm-u-201">${escapeHtml(L.superBadge)}</span></td>
              <td>✅</td>
              <td><small class="adm-u-202">🔒 ${escapeHtml(L.protectedTxt)}</small></td>
            </tr>
            ${userRows}
          </tbody>
        </table>
      </div>
    `;

    // Visual highlight sync when toggling checkboxes
    box.querySelectorAll(".adm-usr-perm").forEach(chk => {
      chk.addEventListener("change", () => {
        const lbl = chk.closest("label");
        if (lbl) {
          lbl.style.borderColor = chk.checked ? "var(--andalus-royal)" : "var(--border)";
          lbl.style.background = chk.checked ? "#eff6ff" : "#fff";
        }
      });
    });

    const bindPwEyeToggle = (btnId, inpId) => {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.addEventListener("click", () => {
        const inp = document.getElementById(inpId);
        if (!inp) return;
        const showing = inp.type === "password";
        inp.type = showing ? "text" : "password";
        btn.textContent = showing ? "🙈" : "👁️";
        btn.setAttribute("aria-pressed", showing ? "true" : "false");
        inp.focus();
      });
    };
    bindPwEyeToggle("adm-usr-pass-vis", "adm-usr-pass");
    bindPwEyeToggle("adm-rst-old-pw-vis", "adm-rst-old-pw");
    const genBtn = document.getElementById("adm-usr-pass-gen");
    if (genBtn) genBtn.addEventListener("click", () => {
      const inp = document.getElementById("adm-usr-pass");
      if (inp) {
        inp.value = generateStrongAdminPassword();
        inp.type = "text";
      }
    });

    // Zero Plaintext Secrets: sub-admin passwords are never stored, read, or revealed in plaintext.

    box.querySelectorAll(".adm-reset-pw-open").forEach(btn => btn.addEventListener("click", () => {
      resettingAdminUserId = btn.dataset.id;
      renderAdmUsers();
      const card = document.getElementById("adm-usr-reset-card");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-send-pw-mail").forEach(btn => btn.addEventListener("click", async () => {
      const targetEmail = btn.dataset.email || "";
      const fbEl = document.getElementById("adm-usr-pw-feedback");
      btn.disabled = true;
      try {
        const res = window.NKS_FIREBASE && typeof window.NKS_FIREBASE.sendPasswordReset === "function"
          ? await window.NKS_FIREBASE.sendPasswordReset(targetEmail)
          : { ok: false };
        if (res && res.ok) {
          const msg = PW.resetEmailSent(res.email || targetEmail);
          if (fbEl) { fbEl.className = "alert-box alert-success"; fbEl.style.display = "block"; fbEl.textContent = msg; }
          if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(msg, "success", 5000);
          logAdminAction("user_pw_reset_email", targetEmail);
        } else {
          if (fbEl) { fbEl.className = "alert-box alert-warn"; fbEl.style.display = "block"; fbEl.textContent = PW.resetEmailFail; }
        }
      } finally {
        btn.disabled = false;
      }
    }));

    const rstCancel = document.getElementById("adm-rst-cancel");
    if (rstCancel) rstCancel.addEventListener("click", () => { resettingAdminUserId = null; renderAdmUsers(); });
    const rstGen = document.getElementById("adm-rst-gen");
    if (rstGen) rstGen.addEventListener("click", () => {
      const inp = document.getElementById("adm-rst-new-pw");
      if (inp) inp.value = generateStrongAdminPassword();
    });
    const rstApply = document.getElementById("adm-rst-apply");
    if (rstApply && resetU) {
      rstApply.addEventListener("click", async () => {
        const newPw = (document.getElementById("adm-rst-new-pw").value || "").trim();
        const oldPw = (document.getElementById("adm-rst-old-pw").value || "").trim();
        const msgEl = document.getElementById("adm-rst-msg");
        const isStrongPw = (pw) => pw.length >= 8 && /[A-Za-z]/.test(pw) && /\d/.test(pw);
        if (!isStrongPw(newPw)) {
          if (msgEl) { msgEl.className = "alert-box alert-error"; msgEl.style.display = "block"; msgEl.textContent = "❌ " + L.errPassReq; }
          return;
        }
        rstApply.disabled = true;
        try {
          let fbUpdated = false;
          let nextUid = resetU.firebaseUid || "";
          let nextAuthEmail = resetU.authEmail || "";
          if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.resetSubAdminPassword === "function" && isFbSuperLogged) {
            const rRes = await window.NKS_FIREBASE.resetSubAdminPassword({
              username: resetU.username,
              displayName: resetU.displayName,
              authEmail: resetU.authEmail,
              existingUid: resetU.firebaseUid,
              oldPassword: oldPw,
              newPassword: newPw,
              permissions: resetU.permissions,
              active: resetU.active !== false
            });
            if (rRes && rRes.ok) {
              fbUpdated = true;
              if (rRes.uid) nextUid = rRes.uid;
              if (rRes.authEmail) nextAuthEmail = rRes.authEmail;
            }
          }
          const nextList = getAdminUsers().slice();
          const idx = nextList.findIndex(x => x && x.id === resetU.id);
          if (idx >= 0) {
            nextList[idx] = {
              ...nextList[idx],
              firebaseUid: nextUid,
              authEmail: nextAuthEmail,
              passwordHash: hashUserPassword(newPw),
              updatedAt: getHarstadTodayISO()
            };
          }
          setAdminUsers(nextList);
          logAdminAction("user_pw_reset", `${resetU.username} (${fbUpdated ? "Firebase+Local" : "Local"})`);
          saveStore(true);
          if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.saveAdminRegistryPrivate === "function") {
            await window.NKS_FIREBASE.saveAdminRegistryPrivate(nextList.map(u => { const c = { ...u }; delete c.vaultPw; return c; }));
          }
          resettingAdminUserId = null;
          renderAdmUsers();
          const fbEl = document.getElementById("adm-usr-pw-feedback");
          const okText = fbUpdated ? PW.resetOkFb : PW.resetOkLocal;
          if (fbEl) { fbEl.className = fbUpdated ? "alert-box alert-success" : "alert-box alert-warn"; fbEl.style.display = "block"; fbEl.textContent = okText; }
          if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(okText, fbUpdated ? "success" : "warn", 6000);
        } finally {
          rstApply.disabled = false;
        }
      });
    }

    document.getElementById("adm-usr-sel-all").addEventListener("click", () => {
      box.querySelectorAll(".adm-usr-perm").forEach(chk => { chk.checked = true; chk.dispatchEvent(new Event("change")); });
    });
    document.getElementById("adm-usr-sel-none").addEventListener("click", () => {
      box.querySelectorAll(".adm-usr-perm").forEach(chk => { chk.checked = false; chk.dispatchEvent(new Event("change")); });
    });

    const cancelBtn = document.getElementById("adm-usr-cancel");
    if (cancelBtn) cancelBtn.addEventListener("click", () => {
      editingAdminUserId = null;
      renderAdmUsers();
    });

    document.getElementById("adm-usr-save").addEventListener("click", async () => {
      const saveUsrBtn = document.getElementById("adm-usr-save");
      const errEl = document.getElementById("adm-usr-err");
      const okEl = document.getElementById("adm-usr-status");
      if (errEl) errEl.style.display = "none";
      if (okEl) okEl.style.display = "none";

      const showErr = (msg) => {
        if (errEl) { errEl.style.display = "block"; errEl.textContent = "❌ " + msg; }
      };

      const rawUsername = (document.getElementById("adm-usr-name").value || "").trim();
      const lowerU = rawUsername.toLowerCase();
      const displayName = (document.getElementById("adm-usr-display").value || "").trim() || rawUsername;
      const password = (document.getElementById("adm-usr-pass").value || "").trim();
      const active = document.getElementById("adm-usr-active").checked;
      // Super-Admin may delegate any tab/tool including adm-display, while adm-users stays strictly Super-Admin-only
      const perms = Array.from(box.querySelectorAll(".adm-usr-perm:checked")).map(c => c.value).filter(k => k !== "adm-users");

      if (rawUsername.length < 3 || /\s/.test(rawUsername)) { showErr(L.errUserReq); return; }
      if (lowerU === "admin") { showErr(L.errReserved); return; }
      const dup = users.find(u => String(u.username || "").toLowerCase() === lowerU && u.id !== editingAdminUserId);
      if (dup) { showErr(L.errDup); return; }
      const isStrongPw = (pw) => pw.length >= 8 && /[A-Za-z]/.test(pw) && /\d/.test(pw);
      if (!editU && !isStrongPw(password)) { showErr(L.errPassReq); return; }
      if (editU && password && !isStrongPw(password)) { showErr(L.errPassReq); return; }
      if (!perms.some(k => ALL_TAB_KEYS.includes(k))) { showErr(L.errPermReq); return; }

      if (saveUsrBtn) saveUsrBtn.disabled = true;
      let fbUid = (editU && editU.firebaseUid) || "";
      let fbEmail = (editU && editU.authEmail) || "";
      let provNote = "";
      try {
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.provisionSubAdmin === "function" && window.NKS_FIREBASE.isSuperAdminAuth && window.NKS_FIREBASE.isSuperAdminAuth()) {
          if (editU && password && fbUid && typeof window.NKS_FIREBASE.resetSubAdminPassword === "function") {
            await window.NKS_FIREBASE.resetSubAdminPassword({
              username: rawUsername,
              displayName,
              authEmail: fbEmail,
              existingUid: fbUid,
              oldPassword: "",
              newPassword: password,
              permissions: perms,
              active
            });
          }
          const pRes = await window.NKS_FIREBASE.provisionSubAdmin({
            username: rawUsername,
            displayName,
            password,
            active,
            permissions: perms,
            existingUid: fbUid
          });
          if (pRes && pRes.uid) {
            fbUid = pRes.uid;
            fbEmail = pRes.authEmail || fbEmail;
          } else if (pRes && pRes.reason && pRes.reason !== "not_super_firebase") {
            provNote = ` (${pRes.reason})`;
          }
        }

        const nextList = users.slice();
        if (editU) {
          const idx = nextList.findIndex(u => u.id === editU.id);
          if (idx >= 0) {
            nextList[idx] = {
              ...nextList[idx],
              username: rawUsername,
              displayName,
              firebaseUid: fbUid,
              authEmail: fbEmail,
              passwordHash: password ? hashUserPassword(password) : nextList[idx].passwordHash,
              active,
              permissions: perms,
              updatedAt: getHarstadTodayISO()
            };
          }
          editingAdminUserId = null;
        } else {
          nextList.push({
            id: "au_" + Date.now(),
            username: rawUsername,
            displayName,
            firebaseUid: fbUid,
            authEmail: fbEmail,
            passwordHash: hashUserPassword(password),
            active,
            permissions: perms,
            createdAt: getHarstadTodayISO()
          });
        }

        setAdminUsers(nextList);
        logAdminAction("user_save", `${rawUsername} (${active ? "active" : "disabled"})`);
        saveStore(true);
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.saveAdminRegistryPrivate === "function") {
          await window.NKS_FIREBASE.saveAdminRegistryPrivate(nextList.map(u => { const c = { ...u }; delete c.vaultPw; return c; }));
        }
        renderAdmUsers();
        const st = document.getElementById("adm-usr-status");
        if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk") + (fbUid ? " (☁️ Firebase)" : provNote); }
        notifyQuickSaved();
      } finally {
        if (saveUsrBtn) saveUsrBtn.disabled = false;
      }
    });

    box.querySelectorAll(".adm-edit-usr").forEach(b => b.addEventListener("click", () => {
      editingAdminUserId = b.dataset.id;
      renderAdmUsers();
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-tog-usr").forEach(b => b.addEventListener("click", async () => {
      const nextList = getAdminUsers().slice();
      const it = nextList.find(u => u.id === b.dataset.id);
      if (it) {
        it.active = it.active === false ? true : false;
        setAdminUsers(nextList);
        logAdminAction("user_toggle", `${it.username}: ${it.active ? "active" : "revoked"}`);
        saveStore(true);
        if (it.firebaseUid && window.NKS_FIREBASE && typeof window.NKS_FIREBASE.updateSubAdminStatus === "function") {
          await window.NKS_FIREBASE.updateSubAdminStatus(it.firebaseUid, it.active, it.permissions, it.displayName);
        }
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.saveAdminRegistryPrivate === "function") {
          await window.NKS_FIREBASE.saveAdminRegistryPrivate(nextList.map(u => { const c = { ...u }; delete c.vaultPw; return c; }));
        }
        notifyQuickSaved();
        renderAdmUsers();
      }
    }));

    box.querySelectorAll(".adm-del-usr").forEach(b => b.addEventListener("click", async () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const targetU = getAdminUsers().find(u => u.id === b.dataset.id);
      if (editingAdminUserId === b.dataset.id) editingAdminUserId = null;
      const nextList = getAdminUsers().filter(u => u.id !== b.dataset.id);
      setAdminUsers(nextList);
      logAdminAction("user_delete", (targetU && targetU.username) || b.dataset.id);
      saveStore(true);
      if (targetU && targetU.firebaseUid && window.NKS_FIREBASE && typeof window.NKS_FIREBASE.deleteSubAdmin === "function") {
        await window.NKS_FIREBASE.deleteSubAdmin(targetU.firebaseUid);
      }
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.saveAdminRegistryPrivate === "function") {
        await window.NKS_FIREBASE.saveAdminRegistryPrivate(nextList.map(u => { const c = { ...u }; delete c.vaultPw; return c; }));
      }
      notifyQuickSaved();
      renderAdmUsers();
    }));

    // Admin Activity Audit Log (Super-Admin Governance)
    const auditList = Array.isArray(STORE.adminActivityLog) ? STORE.adminActivityLog : [];
    const auditTitle = ext9("auditTitle", lang);
    const clearLbl = ext9("clearLog", lang);
    const emptyLog = ext9("emptyLog", lang);
    const auditWrap = document.createElement("div");
    auditWrap.style.marginTop = "22px";
    auditWrap.innerHTML = `
      <div class="adm-u-203">
        <h4 class="adm-u-166">${escapeHtml(auditTitle)}</h4>
        ${auditList.length ? `<button type="button" class="btn btn-outline btn-sm" id="adm-clear-audit-log">${escapeHtml(clearLbl)}</button>` : ""}
      </div>
      ${auditList.length ? `
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr><th>🕒</th><th>👤</th><th>⚡</th><th>📝</th></tr></thead>
            <tbody>${auditList.map(ev => `<tr><td dir="ltr" class="adm-u-017">${escapeHtml(ev.ts)}</td><td><strong>${escapeHtml(ev.user)}</strong></td><td><code>${escapeHtml(ev.action)}</code></td><td class="adm-u-200">${escapeHtml(ev.detail)}</td></tr>`).join("")}</tbody>
          </table>
        </div>` : `<p class="adm-u-204">${escapeHtml(emptyLog)}</p>`}`;
    box.appendChild(auditWrap);
    const clrLogBtn = document.getElementById("adm-clear-audit-log");
    if (clrLogBtn) clrLogBtn.addEventListener("click", () => {
      STORE.adminActivityLog = [];
      saveStore(true);
      renderAdmUsers();
    });

    // ---- FULL JSON BACKUP & RESTORE CENTER (Super-Admin ONLY + Pre-Restore Validator + Auto Safety Snapshot) ----
    if (isSuperAdmin()) {
      const BK_9 = {
        nb: {
          head: "💾 Sikkerhetskopi & gjenoppretting (Full JSON)",
          desc: "Last ned en fullstendig sikkerhetskopi av hele nettstedets data som JSON-fil, eller gjenopprett fra en tidligere kopi med automatisk forhåndskontroll og sikkerhetsøyeblikksbilde.",
          incPriv: "Inkluder private medlems- og givertabeller (GDPR — kun lokal lagring, aldri i sky)",
          dlBtn: "📥 Last ned full JSON-kopi",
          upLbl: "📤 Gjenopprett fra JSON-fil (forhåndskontroll først):",
          validTitle: "✅ Filen er gyldig — oppsummering før gjenoppretting:",
          warnTxt: "En automatisk sikkerhetskopi av gjeldende data lagres lokalt før gjenoppretting.",
          confirmBtn: "✅ Bekreft og gjenopprett nå",
          cancelBtn: "Avbryt",
          snapBtn: "↩️ Rull tilbake til forrige sikkerhetsøyeblikksbilde",
          badFile: "❌ Ugyldig eller skadet JSON-sikkerhetskopi. Ingen data ble endret.",
          okDl: "✅ Sikkerhetskopi lastet ned!",
          okRest: "✅ Gjenoppretting fullført og synkronisert!",
          okRoll: "✅ Rullet tilbake til øyeblikksbildet før gjenoppretting!",
          kNews: "Nyheter", kGal: "Galleri (bilder/video)", kPh: "Moské-faser", kDl: "Tilbud", kCmp: "Kampanjer", kHal: "Halal", kGr: "Hilsener", kMem: "Medlemmer"
        },
        en: {
          head: "💾 Full JSON Backup & Restore Center",
          desc: "Download a complete JSON snapshot of the website data, or restore from a previous backup with Pre-Restore Validation and an automatic local rollback snapshot.",
          incPriv: "Include private members & recurring pledges (GDPR — strictly local, never cloud-synced)",
          dlBtn: "📥 Download Full JSON Backup",
          upLbl: "📤 Restore from JSON Backup (validates before applying):",
          validTitle: "✅ Backup File Validated — Pre-Restore Summary:",
          warnTxt: "An automatic safety snapshot of your current data will be saved locally before restoring.",
          confirmBtn: "✅ Confirm & Restore Now",
          cancelBtn: "Cancel",
          snapBtn: "↩️ Rollback to Pre-Restore Safety Snapshot",
          badFile: "❌ Invalid or corrupted JSON backup file. No data was modified.",
          okDl: "✅ Full JSON backup downloaded!",
          okRest: "✅ Backup restored and synced cleanly!",
          okRoll: "✅ Rolled back to pre-restore safety snapshot!",
          kNews: "News", kGal: "Gallery (photos/videos)", kPh: "Mosque Phases", kDl: "Deals", kCmp: "Campaigns", kHal: "Halal", kGr: "Greetings", kMem: "Members"
        },
        ar: {
          head: "💾 مركز النسخ الاحتياطي والاستعادة الكاملة (Full JSON)",
          desc: "نزّل نسخة احتياطية كاملة لجميع بيانات الموقع بصيغة JSON، أو استعد نسخة سابقة مع فحص أمان مسبق ولقطة أمان تلقائية للتراجع الفوري.",
          incPriv: "تضمين سجل الأعضاء والتبرعات الدورية الخاصة (GDPR — محلية فقط ولا تُرفع للسحابة)",
          dlBtn: "📥 تحميل نسخة احتياطية كاملة (JSON)",
          upLbl: "📤 استعادة من ملف JSON (مع فحص أمان مسبق قبل التنفيذ):",
          validTitle: "✅ الملف سليم ومطابق — ملخص المحتوى قبل الاستعادة:",
          warnTxt: "سيحفظ النظام تلقائياً لقطة أمان لبياناتك الحالية في المتصفح قبل تنفيذ الاستعادة.",
          confirmBtn: "✅ تأكيد وتنفيذ الاستعادة الآن",
          cancelBtn: "إلغاء",
          snapBtn: "↩️ استعادة لقطة الأمان السابقة",
          badFile: "❌ ملف النسخة الاحتياطية غير صالح أو تالف — لم يتم تعديل أي بيانات.",
          okDl: "✅ تم تحميل النسخة الاحتياطية الكاملة بنجاح!",
          okRest: "✅ تمّت الاستعادة والمزامنة بنجاح!",
          okRoll: "✅ تم الرجوع إلى لقطة الأمان السابقة بنجاح!",
          kNews: "الأخبار", kGal: "المعرض (صور/فيديو)", kPh: "مراحل المسجد", kDl: "العروض", kCmp: "الحملات", kHal: "الحلال", kGr: "التهاني", kMem: "الأعضاء"
        },
        ur: {
          head: "💾 مکمل JSON بیک اپ اور بحالی مرکز",
          desc: "پوری ویب سائٹ کا مکمل JSON بیک اپ ڈاؤن لوڈ کریں یا حفاظتی جانچ کے بعد پچھلا بیک اپ بحال کریں۔",
          incPriv: "نجی ارکان اور ماہانہ عطیات شامل کریں (GDPR — صرف مقامی)",
          dlBtn: "📥 مکمل JSON بیک اپ ڈاؤن لوڈ کریں",
          upLbl: "📤 JSON فائل سے بحال کریں (پہلے جانچ ہوگی):",
          validTitle: "✅ فائل درست ہے — بحالی سے پہلے خلاصہ:",
          warnTxt: "بحالی سے پہلے موجودہ ڈیٹا کا حفاظتی سنیپ شاٹ خودکار محفوظ کیا جائے گا۔",
          confirmBtn: "✅ تصدیق کریں اور بحال کریں",
          cancelBtn: "منسوخ",
          snapBtn: "↩️ پچھلے حفاظتی سنیپ شاٹ پر واپس جائیں",
          badFile: "❌ غیر درست JSON فائل۔ کوئی ڈیٹا تبدیل نہیں ہوا۔",
          okDl: "✅ مکمل بیک اپ ڈاؤن لوڈ ہو گیا!",
          okRest: "✅ بیک اپ کامیابی سے بحال ہو گیا!",
          okRoll: "✅ پچھلے سنیپ شاٹ پر واپسی مکمل!",
          kNews: "خبریں", kGal: "گیلری", kPh: "مسجد مراحل", kDl: "آفرز", kCmp: "مہمات", kHal: "حلال", kGr: "مبارکباد", kMem: "ارکان"
        },
        fa: {
          head: "💾 مرکز پشتیبان‌گیری و بازیابی کامل (JSON)",
          desc: "یک نسخه پشتیبان کامل JSON از داده‌های سایت دانلود کنید یا با بررسی امنیتی پیش از بازیابی، نسخه قبلی را برگردانید.",
          incPriv: "شامل کردن لیست محرمانه اعضا و تعهدات ماهانه (GDPR — فقط محلی)",
          dlBtn: "📥 دانلود نسخه پشتیبان کامل (JSON)",
          upLbl: "📤 بازیابی از فایل JSON (اعتبارسنجی پیش از اجرا):",
          validTitle: "✅ فایل معتبر است — خلاصه پیش از بازیابی:",
          warnTxt: "پیش از بازیابی، یک تصویر ایمن از داده‌های فعلی شما ذخیره خواهد شد.",
          confirmBtn: "✅ تأیید و بازیابی اکنون",
          cancelBtn: "انصراف",
          snapBtn: "↩️ بازگشت به تصویر ایمن قبلی",
          badFile: "❌ فایل JSON نامعتبر است. هیچ داده‌ای تغییر نکرد.",
          okDl: "✅ نسخه پشتیبان کامل دانلود شد!",
          okRest: "✅ بازیابی با موفقیت انجام شد!",
          okRoll: "✅ بازگشت به وضعیت قبلی انجام شد!",
          kNews: "اخبار", kGal: "گالری", kPh: "مراحل مسجد", kDl: "تخفیف‌ها", kCmp: "کمپین‌ها", kHal: "حلال", kGr: "تبریک‌ها", kMem: "اعضا"
        },
        ps: {
          head: "💾 د بشپړ JSON بیک‌اپ او بېرته راوستلو مرکز",
          desc: "د سایټ ټول معلومات د JSON په بڼه ډاونلوډ کړئ یا له مخکېني چک وروسته پخوانی بیک‌اپ بېرته راولئ.",
          incPriv: "د غړو خصوصي لېست شامل کړئ (GDPR — یوازې محلي)",
          dlBtn: "📥 بشپړ JSON بیک‌اپ ډاونلوډ کړئ",
          upLbl: "📤 له JSON فایل څخه بېرته راوستل:",
          validTitle: "✅ فایل سم دی — تر بېرته راوستلو مخکې لنډیز:",
          warnTxt: "تر بېرته راوستلو مخکې به ستاسو د اوسنیو معلوماتو خوندي کاپي ثبت شي.",
          confirmBtn: "✅ تایید او بېرته راوستل",
          cancelBtn: "لغوه",
          snapBtn: "↩️ پخوانۍ خوندي کاپي ته بېرته ګرځېدل",
          badFile: "❌ ناسمه JSON فایل — هېڅ بدلون نه دی راغلی.",
          okDl: "✅ بیک‌اپ ډاونلوډ شو!",
          okRest: "✅ معلومات په بریالیتوب بېرته راوستل شول!",
          okRoll: "✅ پخواني حالت ته بېرته وګرځېد!",
          kNews: "خبرونه", kGal: "ګالري", kPh: "د جومات مرحلې", kDl: "تخفیفونه", kCmp: "کمپاینونه", kHal: "حلال", kGr: "مبارکۍ", kMem: "غړي"
        },
        so: {
          head: "💾 Xarunta Nuqul-kaydinta & Soo-celinta (JSON)",
          desc: "Soo degso nuqul dhammaystiran oo JSON ah ama soo celi nuqul hore adigoo hubinaya ka hor.",
          incPriv: "Ku dar xogta gaarka ah ee xubnaha (GDPR — maxalli keliya)",
          dlBtn: "📥 Soo degso Nuqul JSON",
          upLbl: "📤 Ka soo celi fayl JSON:",
          validTitle: "✅ Faylku waa sax — soo koobid ka hor soo-celinta:",
          warnTxt: "Nuqul badbaado ah ayaa si toos ah loo kaydin doonaa ka hor soo-celinta.",
          confirmBtn: "✅ Xaqiiji oo Soo Celi",
          cancelBtn: "Ka noqo",
          snapBtn: "↩️ Ku noqo nuqulkii badbaadada",
          badFile: "❌ Fayl JSON aan sax ahayn. Waxba lama beddelin.",
          okDl: "✅ Nuqulkii waa la soo degsaday!",
          okRest: "✅ Soo-celintii way guulaysatay!",
          okRoll: "✅ Waa lagu noqday nuqulkii hore!",
          kNews: "Wararka", kGal: "Sawirro/Video", kPh: "Marxaladaha", kDl: "Qiimo-dhimis", kCmp: "Ololeyaal", kHal: "Xalaal", kGr: "Hambalyo", kMem: "Xubnaha"
        },
        tr: {
          head: "💾 Tam JSON Yedekleme & Geri Yükleme Merkezi",
          desc: "Tüm site verilerinin tam JSON yedeğini indirin veya ön doğrulama ve otomatik geri alma yedeği ile eski bir yedeği güvenle geri yükleyin.",
          incPriv: "Özel üye ve düzenli bağış kayıtlarını dahil et (GDPR — sadece yerel)",
          dlBtn: "📥 Tam JSON Yedeğini İndir",
          upLbl: "📤 JSON Yedeğinden Geri Yükle (önce doğrulanır):",
          validTitle: "✅ Yedek Dosyası Geçerli — Geri Yükleme Özeti:",
          warnTxt: "Geri yüklemeden önce mevcut verilerinizin otomatik yerel güvenlik yedeği alınacaktır.",
          confirmBtn: "✅ Onayla ve Geri Yükle",
          cancelBtn: "İptal",
          snapBtn: "↩️ Önceki Güvenlik Anlık Görüntüsüne Dön",
          badFile: "❌ Geçersiz veya bozuk JSON yedeği. Hiçbir veri değiştirilmedi.",
          okDl: "✅ Tam JSON yedeği indirildi!",
          okRest: "✅ Yedek başarıyla geri yüklendi!",
          okRoll: "✅ Önceki güvenlik yedeğine dönüldü!",
          kNews: "Haberler", kGal: "Galeri", kPh: "Cami Aşamaları", kDl: "Fırsatlar", kCmp: "Kampanyalar", kHal: "Helal", kGr: "Tebrikler", kMem: "Üyeler"
        },
        ku: {
          head: "💾 Navenda Hilanîna Ewle & Vegerandinê (JSON)",
          desc: "Kopiyeke tevahî ya JSON ya hemû daneyên malperê daxe an bi kontrolkirina pêşîn ji kopiyeke berê vegerîne.",
          incPriv: "Tomara taybet a endaman têxe navê (GDPR — tenê herêmî)",
          dlBtn: "📥 Kopiya Tevahî JSON Daxe",
          upLbl: "📤 Ji pelê JSON Vegerîne:",
          validTitle: "✅ Pel derbasdar e — kurteya berî vegerandinê:",
          warnTxt: "Berî vegerandinê kopiyeke ewle ya daneyên niha dê herêmî were tomarkirin.",
          confirmBtn: "✅ Piştrast bike û Vegerîne",
          cancelBtn: "Betal bike",
          snapBtn: "↩️ Vegere Kopiya Ewle ya Berê",
          badFile: "❌ Pelê JSON nederbasdar e. Tu dane nehat guhertin.",
          okDl: "✅ Kopiya ewle hat daxistin!",
          okRest: "✅ Vegerandin bi serkeftî qediya!",
          okRoll: "✅ Vegeriya rewşa berê!",
          kNews: "Nûçe", kGal: "Galerî", kPh: "Qonaxên Mizgeftê", kDl: "Daxistin", kCmp: "Kampanya", kHal: "Helal", kGr: "Pîrozbahî", kMem: "Endam"
        }
      };
      const BK = BK_9[lang] || BK_9.nb;
      const SNAP_KEY = "nks_pre_restore_snapshot_v1";
      let snapMeta = null;
      try {
        const rawSnap = localStorage.getItem(SNAP_KEY);
        if (rawSnap) {
          const parsedSnap = JSON.parse(rawSnap);
          if (parsedSnap && parsedSnap.store && parsedSnap.savedAt) snapMeta = parsedSnap;
        }
      } catch {}

      const bkWrap = document.createElement("div");
      bkWrap.id = "adm-sec-backup";
      bkWrap.className = "adm-backup-card";
      bkWrap.innerHTML = `
        <h4 class="adm-u-205">${escapeHtml(BK.head)}</h4>
        <p class="adm-u-206">${escapeHtml(BK.desc)}</p>
        <label class="adm-u-207">
          <input type="checkbox" id="adm-bk-inc-private" />
          <span>${escapeHtml(BK.incPriv)}</span>
        </label>
        <div class="adm-u-208">
          <button type="button" class="btn btn-gold btn-sm" id="adm-bk-download">${escapeHtml(BK.dlBtn)}</button>
          ${snapMeta ? `<button type="button" class="btn btn-outline btn-sm" id="adm-bk-rollback">${escapeHtml(BK.snapBtn)} <small dir="ltr">(${escapeHtml(String(snapMeta.savedAt).slice(0, 16).replace("T", " "))})</small></button>` : ""}
        </div>
        <div class="form-group adm-u-087">
          <label class="adm-u-209">${escapeHtml(BK.upLbl)}</label>
          <input type="file" id="adm-bk-file" accept=".json,application/json" class="form-control" />
        </div>
        <div id="adm-bk-preview"></div>
      `;
      box.insertBefore(bkWrap, auditWrap);

      const stripSecretsFromStore = (rawObj, includePrivate) => {
        const clone = JSON.parse(JSON.stringify(rawObj || {}));
        if (clone.settings && Array.isArray(clone.settings.adminUsers)) {
          clone.settings.adminUsers = clone.settings.adminUsers.map(u => {
            if (!u || typeof u !== "object") return u;
            const c = { ...u };
            delete c.vaultPw;
            return c;
          });
        }
        if (!includePrivate) {
          delete clone.members;
          delete clone.recurringPledges;
        }
        return clone;
      };

      document.getElementById("adm-bk-download")?.addEventListener("click", () => {
        const incPriv = !!(document.getElementById("adm-bk-inc-private") && document.getElementById("adm-bk-inc-private").checked);
        const nowIso = new Date().toISOString();
        const payload = {
          format: "nks-harstad-backup-v1",
          version: "11.14",
          exportedAt: nowIso,
          includesPrivate: incPriv,
          data: stripSecretsFromStore(STORE, incPriv)
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `nks-harstad-backup-${nowIso.slice(0, 16).replace(/[:T]/g, "-")}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        try { localStorage.setItem("nks_last_json_backup_at", nowIso); } catch {}
        logAdminAction("backup_export", incPriv ? "full+private" : "public_data");
        if (window.__NKS_ADM_CORE && typeof window.__NKS_ADM_CORE.renderAdminWorkspaceChrome === "function") window.__NKS_ADM_CORE.renderAdminWorkspaceChrome();
        toast(BK.okDl, "success");
      });

      document.getElementById("adm-bk-rollback")?.addEventListener("click", () => {
        if (!snapMeta || !snapMeta.store) return;
        const localUsers = (STORE.settings && STORE.settings.adminUsers) || [];
        Object.keys(STORE).forEach(k => delete STORE[k]);
        Object.assign(STORE, snapMeta.store);
        if (STORE.settings && !Array.isArray(STORE.settings.adminUsers)) STORE.settings.adminUsers = localUsers;
        saveStore(false, "all");
        logAdminAction("backup_rollback", snapMeta.savedAt || "snapshot");
        toast(BK.okRoll, "success");
        renderAdminPanel();
      });

      const bkFileInp = document.getElementById("adm-bk-file");
      const bkPrev = document.getElementById("adm-bk-preview");
      if (bkFileInp && bkPrev) {
        bkFileInp.addEventListener("change", () => {
          const f = bkFileInp.files && bkFileInp.files[0];
          if (!f) { bkPrev.innerHTML = ""; return; }
          const r = new FileReader();
          r.onload = () => {
            try {
              const raw = JSON.parse(String(r.result || ""));
              const candidate = (raw && raw.format === "nks-harstad-backup-v1" && raw.data && typeof raw.data === "object")
                ? raw.data
                : (raw && typeof raw === "object" && (Array.isArray(raw.news) || (raw.settings && typeof raw.settings === "object")) ? raw : null);
              if (!candidate) throw new Error("Invalid schema");
              const cNews = Array.isArray(candidate.news) ? candidate.news.length : 0;
              const cPhotos = (candidate.gallery && Array.isArray(candidate.gallery.photos)) ? candidate.gallery.photos.length : 0;
              const cVideos = (candidate.gallery && Array.isArray(candidate.gallery.videos)) ? candidate.gallery.videos.length : 0;
              const cPhases = (candidate.settings && candidate.settings.mosqueRenovation && Array.isArray(candidate.settings.mosqueRenovation.phases)) ? candidate.settings.mosqueRenovation.phases.length : 0;
              const cDeals = (candidate.settings && Array.isArray(candidate.settings.deals)) ? candidate.settings.deals.length : 0;
              const cCamps = (candidate.settings && Array.isArray(candidate.settings.donationCampaigns)) ? candidate.settings.donationCampaigns.length : 0;
              const cHalal = (candidate.settings && Array.isArray(candidate.settings.halalPlaces)) ? candidate.settings.halalPlaces.length : 0;
              const cGreet = Array.isArray(candidate.greetings) ? candidate.greetings.length : 0;
              const cMem = Array.isArray(candidate.members) ? candidate.members.length : null;
              const expDate = (raw && raw.exportedAt) ? String(raw.exportedAt).slice(0, 16).replace("T", " ") : f.name;

              bkPrev.innerHTML = `
                <div class="adm-backup-validator-box">
                  <strong>${escapeHtml(BK.validTitle)}</strong> <small dir="ltr">(${escapeHtml(expDate)})</small>
                  <div class="adm-backup-preview-grid">
                    <span>📰 ${escapeHtml(BK.kNews)}: <strong>${cNews}</strong></span>
                    <span>🖼️ ${escapeHtml(BK.kGal)}: <strong>${cPhotos} / ${cVideos}</strong></span>
                    <span>🏗️ ${escapeHtml(BK.kPh)}: <strong>${cPhases}</strong></span>
                    <span>🏷️ ${escapeHtml(BK.kDl)}: <strong>${cDeals}</strong></span>
                    <span>💛 ${escapeHtml(BK.kCmp)}: <strong>${cCamps}</strong></span>
                    <span>🥩 ${escapeHtml(BK.kHal)}: <strong>${cHalal}</strong></span>
                    <span>💐 ${escapeHtml(BK.kGr)}: <strong>${cGreet}</strong></span>
                    ${cMem !== null ? `<span>👥 ${escapeHtml(BK.kMem)}: <strong>${cMem}</strong></span>` : ""}
                  </div>
                  <div class="alert-box alert-warn adm-u-210">🛡️ ${escapeHtml(BK.warnTxt)}</div>
                  <div class="adm-u-196">
                    <button type="button" class="btn btn-primary btn-sm" id="adm-bk-apply">${escapeHtml(BK.confirmBtn)}</button>
                    <button type="button" class="btn btn-outline btn-sm" id="adm-bk-cancel">${escapeHtml(BK.cancelBtn)}</button>
                  </div>
                </div>`;

              document.getElementById("adm-bk-cancel")?.addEventListener("click", () => {
                bkPrev.innerHTML = "";
                bkFileInp.value = "";
              });
              document.getElementById("adm-bk-apply")?.addEventListener("click", () => {
                // 1. Save automatic Pre-Restore Safety Snapshot locally
                try {
                  localStorage.setItem(SNAP_KEY, JSON.stringify({
                    savedAt: new Date().toISOString(),
                    store: stripSecretsFromStore(STORE, true)
                  }));
                } catch {}
                // 2. Preserve current adminUsers & private GDPR lists unless explicitly included in backup
                const prevUsers = (STORE.settings && Array.isArray(STORE.settings.adminUsers)) ? STORE.settings.adminUsers : [];
                const prevMembers = Array.isArray(STORE.members) ? STORE.members : [];
                const prevPledges = Array.isArray(STORE.recurringPledges) ? STORE.recurringPledges : [];
                const restored = stripSecretsFromStore(candidate, true);
                if (!Array.isArray(restored.members)) restored.members = prevMembers;
                if (!Array.isArray(restored.recurringPledges)) restored.recurringPledges = prevPledges;
                restored.settings = restored.settings || {};
                restored.settings.adminUsers = prevUsers;

                Object.keys(STORE).forEach(k => delete STORE[k]);
                Object.assign(STORE, restored);
                hydrateCommunityToolsDefaults(STORE);
                saveStore(false, "all");
                logAdminAction("backup_restore", `${f.name} (news:${cNews}, phases:${cPhases})`);
                toast(BK.okRest, "success");
                renderAdminPanel();
              });
            } catch {
              bkPrev.innerHTML = `<div class="alert-box alert-danger adm-u-161">${escapeHtml(BK.badFile)}</div>`;
            }
          };
          r.readAsText(f, "utf-8");
        });
      }

      // ---- SMART STORAGE METER, 1-CLICK WEBP OPTIMIZER & FIREBASE STORAGE HOOK (Super-Admin ONLY) ----
      const STG_9 = {
        nb: {
          head: "🗜️ Lagringsmåler, WebP-optimalisering & Firebase Storage",
          desc: "Overvåk forbruk i nettleserlagring (maks 5 MB) og Firestore, komprimer tunge Base64-bilder med ett klikk, og konfigurer valgfritt Firebase Storage-bøttenavn.",
          usedLbl: "Totalt brukt lokal lagring:",
          b64Lbl: "Innebygde Base64-bilder:",
          optBtn: "🗜️ Komprimer tunge bilder til WebP nå",
          optNone: "✅ Alle innebygde bilder er allerede optimaliserte!",
          optDone: (n, kb) => `✅ Optimaliserte ${n} bilde(r) og sparte ${kb} KB!`,
          fbLbl: "Firebase Storage Bucket (valgfritt — la stå tomt for lokal WebP-modus)",
          fbSave: "💾 Lagre Storage-innstilling",
          fbModeLoc: "Lokal WebP-modus aktiv (0 kr)",
          fbModeCloud: "Firebase Storage-klargjort:",
          kGal: "Galleri", kNews: "Nyheter", kMq: "Moské-planer", kGr: "Hilsener", kDl: "Tilbud", kSet: "Innstillinger", kPrv: "Privat / Logg"
        },
        en: {
          head: "🗜️ Storage Meter, 1-Click WebP Optimizer & Firebase Storage",
          desc: "Monitor browser storage usage (5 MB quota) & section weights, batch-compress heavy Base64 images to WebP in one click, and optionally configure a Firebase Storage bucket.",
          usedLbl: "Total Local Storage Used:",
          b64Lbl: "Embedded Base64 Images:",
          optBtn: "🗜️ Optimize Heavy Images to WebP Now",
          optNone: "✅ All embedded images are already lightweight!",
          optDone: (n, kb) => `✅ Optimized ${n} image(s) and saved ${kb} KB!`,
          fbLbl: "Firebase Storage Bucket (optional — leave blank for free local WebP mode)",
          fbSave: "💾 Save Storage Setting",
          fbModeLoc: "Local WebP Mode Active (Free)",
          fbModeCloud: "Firebase Storage Hook Ready:",
          kGal: "Gallery", kNews: "News", kMq: "Mosque Plans", kGr: "Greetings", kDl: "Deals", kSet: "Settings", kPrv: "Private / Logs"
        },
        ar: {
          head: "🗜️ مقياس سعة التخزين، ضغط الصور (WebP) وربط Firebase Storage",
          desc: "راقب استهلاك ذاكرة المتصفح (حد 5 MB) وحجم كل قسم، واضغط جميع الصور الثقيلة تلقائياً إلى WebP بنقرة واحدة، مع حقل ربط جاهز لـ Firebase Storage اختيارياً.",
          usedLbl: "إجمالي التخزين المحلي المستخدم:",
          b64Lbl: "الصور المضمّنة (Base64):",
          optBtn: "🗜️ ضغط الصور الثقيلة إلى WebP الآن",
          optNone: "✅ جميع الصور المضمّنة خفيفة ومضغوطة بالفعل!",
          optDone: (n, kb) => `✅ تم ضغط ${n} صورة وتوفير ${kb} KB بنجاح!`,
          fbLbl: "مسار Firebase Storage Bucket (اختياري — اتركه فارغاً لوضع WebP المجاني)",
          fbSave: "💾 حفظ إعداد التخزين",
          fbModeLoc: "وضع WebP المحلي المجاني مفعّل",
          fbModeCloud: "ربط Firebase Storage جاهز:",
          kGal: "المعرض", kNews: "الأخبار", kMq: "مخططات المسجد", kGr: "التهاني", kDl: "العروض", kSet: "الإعدادات", kPrv: "خاص / السجلات"
        },
        ur: {
          head: "🗜️ اسٹوریج میٹر، WebP تصویر آپٹیمائزر اور Firebase Storage",
          desc: "براؤزر اسٹوریج کا استعمال دیکھیں، بھاری تصاویر کو ایک کلک میں WebP بنائیں اور اختیاری طور پر Firebase Storage بکٹ ترتیب دیں۔",
          usedLbl: "کل مقامی اسٹوریج:", b64Lbl: "شامل تصاویر (Base64):",
          optBtn: "🗜️ بھاری تصاویر کو WebP میں کمپریس کریں", optNone: "✅ تمام تصاویر پہلے سے ہلکی ہیں!",
          optDone: (n, kb) => `✅ ${n} تصاویر کمپریس ہوئیں اور ${kb} KB بچائے گئے!`,
          fbLbl: "Firebase Storage Bucket (اختیاری)", fbSave: "💾 محفوظ کریں",
          fbModeLoc: "مقامی WebP موڈ فعال", fbModeCloud: "Firebase Storage تیار:",
          kGal: "گیلری", kNews: "خبریں", kMq: "مسجد نقشے", kGr: "مبارکباد", kDl: "آفرز", kSet: "ترتیبات", kPrv: "نجی / لاگز"
        },
        fa: {
          head: "🗜️ سنجش فضای ذخیره، فشرده‌سازی WebP و اتصال Firebase Storage",
          desc: "مصرف حافظه مرورگر را ببینید، تصاویر سنگین Base64 را با یک کلیک به WebP فشرده کنید و در صورت تمایل باکت Firebase Storage را تنظیم نمایید.",
          usedLbl: "کل فضای محلی مصرف‌شده:", b64Lbl: "تصاویر درون‌خطی (Base64):",
          optBtn: "🗜️ فشرده‌سازی تصاویر سنگین به WebP", optNone: "✅ همه تصاویر از قبل بهینه هستند!",
          optDone: (n, kb) => `✅ ${n} تصویر بهینه شد و ${kb} KB صرفه‌جویی شد!`,
          fbLbl: "Firebase Storage Bucket (اختیاری)", fbSave: "💾 ذخیره تنظیمات",
          fbModeLoc: "حالت محلی WebP فعال", fbModeCloud: "آماده برای Firebase Storage:",
          kGal: "گالری", kNews: "اخبار", kMq: "نقشه‌های مسجد", kGr: "تبریک‌ها", kDl: "تخفیف‌ها", kSet: "تنظیمات", kPrv: "خصوصی / گزارش‌ها"
        },
        ps: {
          head: "🗜️ د ذخیره کولو کچه، WebP کمپریس او Firebase Storage",
          desc: "د براوزر حافظې مصرف وګورئ، درانه انځورونه په یوه کلیک WebP ته کمپریس کړئ او که وغواړئ Firebase Storage تنظیم کړئ.",
          usedLbl: "ټوله محلي ذخیره:", b64Lbl: "شامل انځورونه (Base64):",
          optBtn: "🗜️ درانه انځورونه WebP ته کمپریس کړئ", optNone: "✅ ټول انځورونه لا دمخه سپک دي!",
          optDone: (n, kb) => `✅ ${n} انځورونه کمپریس شول او ${kb} KB وسپمول شول!`,
          fbLbl: "Firebase Storage Bucket (اختیاري)", fbSave: "💾 ثبتول",
          fbModeLoc: "محلي WebP حالت فعال", fbModeCloud: "Firebase Storage چمتو:",
          kGal: "ګالري", kNews: "خبرونه", kMq: "د جومات نقشې", kGr: "مبارکۍ", kDl: "تخفیفونه", kSet: "تنظیمات", kPrv: "خصوصي / ریکارډ"
        },
        so: {
          head: "🗜️ Cabbirka Kaydka, Hagaajinta WebP & Firebase Storage",
          desc: "La soco isticmaalka kaydka (5 MB), ku yaray sawirrada culus hal gujin oo WebP ah.",
          usedLbl: "Kaydka Guud:", b64Lbl: "Sawirrada Base64:",
          optBtn: "🗜️ Hagaaji Sawirrada Culus (WebP)", optNone: "✅ Dhammaan sawirradu way fudud yihiin!",
          optDone: (n, kb) => `✅ Waxaa la hagaajiyay ${n} sawir (${kb} KB la badbaadiyay)!`,
          fbLbl: "Firebase Storage Bucket (ikhtiyaari)", fbSave: "💾 Kaydi",
          fbModeLoc: "Habka WebP Maxalli ah", fbModeCloud: "Firebase Storage diyaar:",
          kGal: "Sawirrada", kNews: "Wararka", kMq: "Masjidka", kGr: "Hambalyo", kDl: "Qiimo-dhimis", kSet: "Dejinta", kPrv: "Gaar ah"
        },
        tr: {
          head: "🗜️ Depolama Ölçer, Tek Tık WebP Sıkıştırıcı & Firebase Storage",
          desc: "Tarayıcı depolama kullanımını (5 MB) izleyin, ağır Base64 görselleri tek tıkla WebP formatına sıkıştırın ve isteğe bağlı Firebase Storage bağlayın.",
          usedLbl: "Kullanılan Yerel Depolama:", b64Lbl: "Gömülü Base64 Görseller:",
          optBtn: "🗜️ Ağır Görselleri WebP'ye Sıkıştır", optNone: "✅ Tüm gömülü görseller zaten hafif!",
          optDone: (n, kb) => `✅ ${n} görsel sıkıştırıldı ve ${kb} KB tasarruf edildi!`,
          fbLbl: "Firebase Storage Bucket (isteğe bağlı)", fbSave: "💾 Kaydet",
          fbModeLoc: "Yerel WebP Modu Aktif", fbModeCloud: "Firebase Storage Hazır:",
          kGal: "Galeri", kNews: "Haberler", kMq: "Cami Planları", kGr: "Tebrikler", kDl: "Fırsatlar", kSet: "Ayarlar", kPrv: "Özel / Kayıtlar"
        },
        ku: {
          head: "🗜️ Pîvana Hilanînê, Zexmkirina WebP & Firebase Storage",
          desc: "Bikaranîna hilanîna gerokê (5 MB) bişopîne û wêneyên giran bi yek klîkê veguherîne WebP.",
          usedLbl: "Hilanîna Herêmî ya Bikaranî:", b64Lbl: "Wêneyên Base64:",
          optBtn: "🗜️ Wêneyên Giran Zexm bike (WebP)", optNone: "✅ Hemû wêne jixwe sivik in!",
          optDone: (n, kb) => `✅ ${n} wêne hatin zexmkirin (${kb} KB hat parastin)!`,
          fbLbl: "Firebase Storage Bucket (vebijarkî)", fbSave: "💾 Tomar bike",
          fbModeLoc: "Moda WebP Herêmî Çalak", fbModeCloud: "Firebase Storage Amade:",
          kGal: "Galerî", kNews: "Nûçe", kMq: "Planên Mizgeftê", kGr: "Pîrozbahî", kDl: "Daxistin", kSet: "Mîheng", kPrv: "Taybet / Tomar"
        }
      };
      const STG = STG_9[lang] || STG_9.nb;
      const byteSize = (val) => { try { return new Blob([JSON.stringify(val || "")]).size; } catch { return JSON.stringify(val || "").length; } };
      const kbStr = (b) => b >= 1048576 ? (b / 1048576).toFixed(2) + " MB" : Math.round(b / 1024) + " KB";

      let lsTotal = 0;
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          lsTotal += (k ? k.length : 0) + String(localStorage.getItem(k) || "").length;
        }
      } catch {}
      const quotaBytes = 5 * 1024 * 1024;
      const pctUsed = Math.min(100, Math.round((lsTotal / quotaBytes) * 100));
      const meterCls = pctUsed >= 80 ? "is-danger" : (pctUsed >= 55 ? "is-warn" : "is-ok");

      const szGal  = byteSize(STORE.gallery);
      const szNews = byteSize(STORE.news);
      const szMq   = byteSize(STORE.settings && STORE.settings.mosqueRenovation);
      const szGr   = byteSize(STORE.greetings);
      const szDl   = byteSize(STORE.settings && STORE.settings.deals);
      const szPrv  = byteSize({ m: STORE.members, p: STORE.recurringPledges, a: STORE.adminActivityLog, pa: STORE.publicationsAuditLog });
      const szSet  = Math.max(0, byteSize(STORE.settings) - szMq - szDl);

      // Count inline Base64 images in STORE
      let b64Count = 0, b64Bytes = 0;
      const visitB64 = (s) => {
        if (typeof s === "string" && s.startsWith("data:image/")) {
          b64Count++;
          b64Bytes += s.length;
        }
      };
      ((STORE.gallery && STORE.gallery.photos) || []).forEach(p => p && visitB64(p.src));
      (STORE.news || []).forEach(n => {
        if (!n) return;
        visitB64(n.coverImage);
        (n.inlineImages || []).forEach(visitB64);
      });
      (STORE.greetings || []).forEach(g => g && visitB64(g.image));
      ((STORE.settings && STORE.settings.deals) || []).forEach(d => d && visitB64(d.image));
      if (STORE.settings && STORE.settings.mosqueRenovation) {
        visitB64(STORE.settings.mosqueRenovation.interiorPlanImage);
        visitB64(STORE.settings.mosqueRenovation.exteriorPlanImage);
      }
      const STG_CLOUD_9 = {
        nb: { enCloud: "☁️ Last opp nye bilder & PDF automatisk til Firebase Cloud Storage (anbefalt for maks hastighet)", testBtn: "🧪 Test Cloud Storage", migBtn: "☁️ Flytt eksisterende Base64-filer til skyen nå", testing: "⏳ Tester tilkobling til Firebase Storage...", testOk: (b) => `✅ Tilkoblet og klar! (${b})`, testFail: (r) => `⚠️ Firebase Storage ikke aktiv ennå (${r}). Aktiver Storage i Firebase Console og lim inn storage.rules.`, migRun: "⏳ Laster opp eksisterende bilder & PDF til Firebase Storage...", migNone: "✅ Ingen gjenværende Base64-bilder eller PDF å flytte!", migDone: (n, kb) => `☁️ Flyttet ${n} fil(er) til Firebase Storage og frigjorde ${kb} KB!`, migErr: "⚠️ Kunne ikke laste opp til Firebase Storage — sjekk Storage-aktivering og storage.rules." },
        en: { enCloud: "☁️ Auto-upload new images & PDFs to Firebase Cloud Storage (recommended for max site speed)", testBtn: "🧪 Test Cloud Storage", migBtn: "☁️ Migrate Existing Base64 Media to Cloud", testing: "⏳ Testing Firebase Storage connection...", testOk: (b) => `✅ Connected & writable! (${b})`, testFail: (r) => `⚠️ Firebase Storage not active yet (${r}). Enable Storage in Firebase Console & paste storage.rules.`, migRun: "⏳ Migrating existing images & PDFs to Firebase Storage...", migNone: "✅ Zero remaining inline Base64 images or PDFs to migrate!", migDone: (n, kb) => `☁️ Migrated ${n} file(s) to Firebase Storage and freed ${kb} KB!`, migErr: "⚠️ Could not upload to Firebase Storage — check Storage activation & storage.rules." },
        ar: { enCloud: "☁️ رفع الصور وملفات PDF الجديدة تلقائياً إلى Firebase Cloud Storage (لتسريع الموقع وتخفيف Firestore)", testBtn: "🧪 اختبار اتصال Firebase Storage", migBtn: "☁️ ترحيل الصور وملفات PDF الموجودة للسحابة الآن", testing: "⏳ جارٍ اختبار الاتصال بـ Firebase Storage...", testOk: (b) => `✅ متصل وجاهز للرفع السحابي! (${b})`, testFail: (r) => `⚠️ التخزين السحابي غير مفعّل بعد (${r}). فعّل Storage في Firebase Console والصق قواعد storage.rules.`, migRun: "⏳ جارٍ ترحيل الصور وملفات PDF الحالية إلى Firebase Storage...", migNone: "✅ لا توجد صور أو ملفات PDF مضمّنة (Base64) بحاجة للترحيل!", migDone: (n, kb) => `☁️ تم ترحيل ${n} ملف إلى Firebase Storage وتوفير ${kb} KB من حجم الموقع!`, migErr: "⚠️ تعذّر الرفع إلى Firebase Storage — تأكد من تفعيل Storage ولصق قواعد storage.rules." },
        ur: { enCloud: "☁️ نئی تصاویر اور PDF خودکار Firebase Cloud Storage پر اپ لوڈ کریں", testBtn: "🧪 کنکشن ٹیسٹ کریں", migBtn: "☁️ موجودہ Base64 فائلیں کلاؤڈ پر منتقل کریں", testing: "⏳ ٹیسٹ ہو رہا ہے...", testOk: (b) => `✅ منسلک اور تیار! (${b})`, testFail: (r) => `⚠️ Firebase Storage فعال نہیں (${r})۔`, migRun: "⏳ منتقلی جاری ہے...", migNone: "✅ منتقل کرنے کے لیے کوئی Base64 فائل باقی نہیں!", migDone: (n, kb) => `☁️ ${n} فائلیں کلاؤڈ پر منتقل ہوئیں (${kb} KB آزاد)!`, migErr: "⚠️ کلاؤڈ اپ لوڈ ناکام — Storage اور rules چیک کریں۔" },
        fa: { enCloud: "☁️ آپلود خودکار تصاویر و PDFهای جدید به Firebase Cloud Storage (برای حداکثر سرعت)", testBtn: "🧪 تست اتصال Storage", migBtn: "☁️ انتقال فایل‌های Base64 موجود به ابر", testing: "⏳ در حال تست اتصال...", testOk: (b) => `✅ متصل و آماده! (${b})`, testFail: (r) => `⚠️ Firebase Storage هنوز فعال نیست (${r}).`, migRun: "⏳ در حال انتقال فایل‌ها به ابر...", migNone: "✅ هیچ فایل Base64 برای انتقال باقی نمانده!", migDone: (n, kb) => `☁️ ${n} فایل به ابر منتقل شد و ${kb} KB آزاد شد!`, migErr: "⚠️ آپلود به Storage ناموفق بود — فعال‌سازی و rules را بررسی کنید." },
        ps: { enCloud: "☁️ نوي انځورونه او PDF په اتومات ډول Firebase Cloud Storage ته پورته کړئ", testBtn: "🧪 د Storage ازموینه", migBtn: "☁️ موجود Base64 فایلونه ورېځې ته ولېږدوئ", testing: "⏳ ازموینه روانه ده...", testOk: (b) => `✅ وصل او چمتو دی! (${b})`, testFail: (r) => `⚠️ Firebase Storage لا فعال نه دی (${r}).`, migRun: "⏳ لېږد روان دی...", migNone: "✅ د لېږد لپاره هېڅ Base64 فایل نشته!", migDone: (n, kb) => `☁️ ${n} فایلونه ورېځې ته ولېږدول شول (${kb} KB سپما)!`, migErr: "⚠️ پورته کول ناکام شول — Storage او rules وګورئ." },
        so: { enCloud: "☁️ Si toos ah ugu dir sawirrada & PDF-ka cusub Firebase Cloud Storage", testBtn: "🧪 Tijaabi Storage", migBtn: "☁️ U rari Base64 hadda jira Cloud", testing: "⏳ Waa la tijaabinayaa...", testOk: (b) => `✅ Wuu xiran yahay! (${b})`, testFail: (r) => `⚠️ Firebase Storage lama hawlgelin (${r}).`, migRun: "⏳ Waa la rarayo...", migNone: "✅ Ma jiraan faylal Base64 ah oo la raro!", migDone: (n, kb) => `☁️ Waxaa la raray ${n} fayl (${kb} KB la badbaadiyay)!`, migErr: "⚠️ Dirista Cloud way fashilantay — hubi Storage & rules." },
        tr: { enCloud: "☁️ Yeni görselleri & PDF'leri otomatik Firebase Cloud Storage'a yükle (maksimum hız)", testBtn: "🧪 Storage Bağlantısını Test Et", migBtn: "☁️ Mevcut Base64 Dosyalarını Buluta Taşı", testing: "⏳ Test ediliyor...", testOk: (b) => `✅ Bağlandı ve hazır! (${b})`, testFail: (r) => `⚠️ Firebase Storage henüz etkin değil (${r}).`, migRun: "⏳ Mevcut dosyalar buluta taşınıyor...", migNone: "✅ Taşınacak gömülü Base64 dosya kalmadı!", migDone: (n, kb) => `☁️ ${n} dosya buluta taşındı, ${kb} KB yer açıldı!`, migErr: "⚠️ Buluta yüklenemedi — Storage ve kuralları kontrol edin." },
        ku: { enCloud: "☁️ Wêne û PDFên nû bixweber bar bike Firebase Cloud Storage", testBtn: "🧪 Têkiliya Storage Test bike", migBtn: "☁️ Pelên Base64 yên heyî veguhezîne Ewr", testing: "⏳ Tê testkirin...", testOk: (b) => `✅ Girêdayî û amade ye! (${b})`, testFail: (r) => `⚠️ Firebase Storage hîn ne çalak e (${r}).`, migRun: "⏳ Veguhestin berdewam e...", migNone: "✅ Tu pelê Base64 nemaye!", migDone: (n, kb) => `☁️ ${n} pel hatin veguhestin (${kb} KB hat parastin)!`, migErr: "⚠️ Barkirina Ewr bi ser neket — Storage û qaîdeyan kontrol bike." }
      };
      const STC = STG_CLOUD_9[lang] || STG_CLOUD_9.nb;
      const autoBucket = (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.getResolvedStorageBucket === "function") ? window.NKS_FIREBASE.getResolvedStorageBucket() : "";
      const curBucket = String((STORE.settings && STORE.settings.firebaseStorageBucket) || autoBucket || "").trim();
      const cloudEnabled = !(STORE.settings && STORE.settings.firebaseStorageEnabled === false);

      const stgWrap = document.createElement("div");
      stgWrap.id = "adm-sec-storage";
      stgWrap.className = "adm-storage-card";
      stgWrap.innerHTML = `
        <h4 class="adm-u-205">${escapeHtml(STG.head)}</h4>
        <p class="adm-u-211">${escapeHtml(STG.desc)}</p>
        <div class="adm-stg-meter-head">
          <span><strong>${escapeHtml(STG.usedLbl)}</strong> <span dir="ltr">${escapeHtml(kbStr(lsTotal))} / 5.00 MB (${pctUsed}%)</span></span>
          <span>🖼️ ${escapeHtml(STG.b64Lbl)} <strong dir="ltr">${b64Count} (${escapeHtml(kbStr(b64Bytes))})</strong></span>
        </div>
        <div class="adm-stg-track"><div class="adm-stg-fill ${meterCls}" data-adm-w="${pctUsed}"></div></div>
        <div class="adm-stg-grid">
          <span>🖼️ ${escapeHtml(STG.kGal)}: <strong dir="ltr">${escapeHtml(kbStr(szGal))}</strong></span>
          <span>📰 ${escapeHtml(STG.kNews)}: <strong dir="ltr">${escapeHtml(kbStr(szNews))}</strong></span>
          <span>🏗️ ${escapeHtml(STG.kMq)}: <strong dir="ltr">${escapeHtml(kbStr(szMq))}</strong></span>
          <span>💐 ${escapeHtml(STG.kGr)}: <strong dir="ltr">${escapeHtml(kbStr(szGr))}</strong></span>
          <span>🏷️ ${escapeHtml(STG.kDl)}: <strong dir="ltr">${escapeHtml(kbStr(szDl))}</strong></span>
          <span>⚙️ ${escapeHtml(STG.kSet)}: <strong dir="ltr">${escapeHtml(kbStr(szSet))}</strong></span>
          <span>🔒 ${escapeHtml(STG.kPrv)}: <strong dir="ltr">${escapeHtml(kbStr(szPrv))}</strong></span>
        </div>
        <label class="adm-u-212">
          <input type="checkbox" id="adm-storage-enable-chk" ${cloudEnabled ? "checked" : ""} />
          <span>${escapeHtml(STC.enCloud)}</span>
        </label>
        <div class="adm-u-213">
          <button type="button" class="btn btn-primary btn-sm" id="adm-storage-migrate-btn">${escapeHtml(STC.migBtn)}</button>
          <button type="button" class="btn btn-gold btn-sm" id="adm-storage-optimize-btn">${escapeHtml(STG.optBtn)}</button>
          <button type="button" class="btn btn-outline btn-sm" id="adm-storage-test-btn">${escapeHtml(STC.testBtn)}</button>
          <span class="adm-perf-pill ${curBucket && cloudEnabled ? "is-ok" : ""}">${curBucket && cloudEnabled ? "☁️ " + escapeHtml(STG.fbModeCloud) + " " + escapeHtml(curBucket) : "⚡ " + escapeHtml(STG.fbModeLoc)}</span>
        </div>
        <div id="adm-storage-opt-status" class="adm-u-194"></div>
        <div class="form-group adm-u-214">
          <label class="adm-u-215">${escapeHtml(STG.fbLbl)}</label>
          <div class="adm-u-196">
            <input type="text" id="adm-storage-bucket-inp" class="form-control adm-u-216" dir="ltr" value="${escapeHtml(curBucket)}" placeholder="norkultursenter-harstad.firebasestorage.app" />
            <button type="button" class="btn btn-outline btn-sm" id="adm-storage-bucket-save">${escapeHtml(STG.fbSave)}</button>
          </div>
        </div>
      `;
      box.insertBefore(stgWrap, auditWrap);

      const recompressDataUrl = (src, maxW) => new Promise((resolve) => {
        if (typeof src !== "string" || !src.startsWith("data:image/")) return resolve(src);
        if (src.startsWith("data:image/webp") && src.length <= 75000) return resolve(src);
        const img = new Image();
        img.onload = () => {
          try {
            const sc = Math.min(1, (maxW || 960) / Math.max(1, img.width));
            const cw = Math.max(1, Math.round(img.width * sc));
            const ch = Math.max(1, Math.round(img.height * sc));
            const cv = document.createElement("canvas");
            cv.width = cw; cv.height = ch;
            cv.getContext("2d").drawImage(img, 0, 0, cw, ch);
            const out = cv.toDataURL("image/webp", 0.78);
            if (out && out.startsWith("data:image/webp") && out.length < src.length) resolve(out);
            else resolve(src);
          } catch { resolve(src); }
        };
        img.onerror = () => resolve(src);
        img.src = src;
      });

      document.getElementById("adm-storage-optimize-btn")?.addEventListener("click", async () => {
        const btn = document.getElementById("adm-storage-optimize-btn");
        const stEl = document.getElementById("adm-storage-opt-status");
        if (btn) btn.disabled = true;
        let optCnt = 0, savedBytes = 0;
        const touchedScopes = new Set();
        const tryOpt = async (obj, key, maxW, scopeName) => {
          if (!obj || typeof obj[key] !== "string" || !obj[key].startsWith("data:image/")) return;
          const before = obj[key].length;
          const afterStr = await recompressDataUrl(obj[key], maxW);
          if (afterStr.length < before) {
            obj[key] = afterStr;
            optCnt++;
            savedBytes += (before - afterStr.length);
            touchedScopes.add(scopeName);
          }
        };
        for (const ph of ((STORE.gallery && STORE.gallery.photos) || [])) await tryOpt(ph, "src", 960, "gallery");
        for (const nw of (STORE.news || [])) {
          await tryOpt(nw, "coverImage", 1200, "news");
          if (nw && Array.isArray(nw.inlineImages)) {
            for (let k = 0; k < nw.inlineImages.length; k++) await tryOpt(nw.inlineImages, k, 1100, "news");
          }
        }
        for (const gr of (STORE.greetings || [])) await tryOpt(gr, "image", 900, "greetings");
        for (const dl of ((STORE.settings && STORE.settings.deals) || [])) await tryOpt(dl, "image", 800, "settings");
        if (STORE.settings && STORE.settings.mosqueRenovation) {
          await tryOpt(STORE.settings.mosqueRenovation, "interiorPlanImage", 1400, "settings");
          await tryOpt(STORE.settings.mosqueRenovation, "exteriorPlanImage", 1400, "settings");
        }
        if (btn) btn.disabled = false;
        if (optCnt > 0) {
          const savedKb = Math.max(1, Math.round(savedBytes / 1024));
          logAdminAction("storage_webp_optimize", `${optCnt} imgs (-${savedKb} KB)`);
          saveStore(false, Array.from(touchedScopes));
          toast(STG.optDone(optCnt, savedKb), "success");
          renderAdmUsers();
        } else if (stEl) {
          stEl.className = "alert-box alert-success";
          stEl.style.display = "block";
          stEl.textContent = STG.optNone;
        }
      });

      document.getElementById("adm-storage-enable-chk")?.addEventListener("change", (ev) => {
        STORE.settings = STORE.settings || {};
        STORE.settings.firebaseStorageEnabled = !!ev.target.checked;
        saveStore(false, ["settings"]);
        renderAdmUsers();
      });

      document.getElementById("adm-storage-bucket-save")?.addEventListener("click", () => {
        const val = (document.getElementById("adm-storage-bucket-inp").value || "").trim().replace(/^gs:\/\//i, "");
        STORE.settings = STORE.settings || {};
        STORE.settings.firebaseStorageBucket = val;
        STORE.settings.firebaseStorageEnabled = !!(document.getElementById("adm-storage-enable-chk") ? document.getElementById("adm-storage-enable-chk").checked : true);
        logAdminAction("storage_bucket_save", val || "auto");
        saveStore(false, ["settings"]);
        toast("✅ " + tAdm("savedOk"), "success");
        renderAdmUsers();
      });

      document.getElementById("adm-storage-test-btn")?.addEventListener("click", async () => {
        const stEl = document.getElementById("adm-storage-opt-status");
        const val = (document.getElementById("adm-storage-bucket-inp").value || "").trim().replace(/^gs:\/\//i, "");
        if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = STC.testing; }
        if (!window.NKS_FIREBASE || typeof window.NKS_FIREBASE.testStorageConnection !== "function") {
          if (stEl) { stEl.className = "alert-box alert-warn"; stEl.textContent = STC.testFail("ext_missing"); }
          return;
        }
        const res = await window.NKS_FIREBASE.testStorageConnection(val);
        if (stEl) {
          stEl.className = res.ok ? "alert-box alert-success" : "alert-box alert-warn";
          stEl.textContent = res.ok ? STC.testOk(res.bucket) : STC.testFail(res.reason || "denied");
        }
      });

      document.getElementById("adm-storage-migrate-btn")?.addEventListener("click", async () => {
        const btn = document.getElementById("adm-storage-migrate-btn");
        const stEl = document.getElementById("adm-storage-opt-status");
        const val = (document.getElementById("adm-storage-bucket-inp").value || "").trim().replace(/^gs:\/\//i, "");
        if (!window.NKS_FIREBASE || typeof window.NKS_FIREBASE.uploadDataUrl !== "function") {
          if (stEl) { stEl.className = "alert-box alert-warn"; stEl.style.display = "block"; stEl.textContent = STC.migErr; }
          return;
        }
        if (btn) btn.disabled = true;
        if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = STC.migRun; }

        let migCnt = 0, failCnt = 0, freedBytes = 0;
        const touched = new Set();
        const tryMig = async (obj, key, folder, scopeName, nameHint) => {
          if (!obj || typeof obj[key] !== "string" || !obj[key].startsWith("data:")) return;
          const origLen = obj[key].length;
          const url = await window.NKS_FIREBASE.uploadDataUrl(obj[key], folder, val, nameHint);
          if (url && /^https:\/\//i.test(url)) {
            obj[key] = url;
            migCnt++;
            freedBytes += Math.max(0, origLen - url.length);
            touched.add(scopeName);
          } else {
            failCnt++;
          }
        };

        for (const ph of ((STORE.gallery && STORE.gallery.photos) || [])) await tryMig(ph, "src", "gallery", "gallery", "photo.webp");
        for (const nw of (STORE.news || [])) {
          await tryMig(nw, "coverImage", "news", "news", "cover.webp");
          await tryMig(nw, "pdfUrl", "news_pdf", "news", (nw && nw.pdfName) || "doc.pdf");
          if (nw && Array.isArray(nw.inlineImages)) {
            for (let k = 0; k < nw.inlineImages.length; k++) await tryMig(nw.inlineImages, k, "news", "news", "inline.webp");
          }
        }
        for (const gr of (STORE.greetings || [])) await tryMig(gr, "image", "greetings", "greetings", "greeting.webp");
        for (const dl of ((STORE.settings && STORE.settings.deals) || [])) await tryMig(dl, "image", "deals", "settings", "deal.webp");
        if (STORE.settings && STORE.settings.mosqueRenovation) {
          await tryMig(STORE.settings.mosqueRenovation, "interiorPlanImage", "mosque", "settings", "interior.webp");
          await tryMig(STORE.settings.mosqueRenovation, "exteriorPlanImage", "mosque", "settings", "exterior.webp");
          await tryMig(STORE.settings.mosqueRenovation, "planPdfUrl", "mosque_pdf", "settings", STORE.settings.mosqueRenovation.planPdfName || "plan.pdf");
        }
        for (const ad of ((STORE.settings && STORE.settings.annualArchive) || [])) {
          await tryMig(ad, "pdfUrl", "archive_pdf", "settings", (ad && ad.pdfName) || "archive.pdf");
        }
        if (STORE.quranSchool && STORE.quranSchool.knight) {
          await tryMig(STORE.quranSchool.knight, "photo", "quran", "quranSchool", "knight.webp");
        }

        if (btn) btn.disabled = false;
        if (migCnt > 0) {
          const kb = Math.max(1, Math.round(freedBytes / 1024));
          logAdminAction("storage_cloud_migrate", `${migCnt} files (-${kb} KB)`);
          saveStore(false, Array.from(touched));
          toast(STC.migDone(migCnt, kb), "success");
          renderAdmUsers();
        } else if (failCnt > 0) {
          if (stEl) { stEl.className = "alert-box alert-warn"; stEl.textContent = STC.migErr; }
        } else {
          if (stEl) { stEl.className = "alert-box alert-success"; stEl.textContent = STC.migNone; }
        }
      });
    }
  }

  // =========================================================================


  // =========================================================================
  // TAB 14 (PRIMARY ADMIN `admin` ONLY): PUBLICATIONS AUDIT ARCHIVE LOG
  // Tracks Add / Edit / Delete / Restore across all website publications
  // Strictly hidden from sub-admins & excluded from public exports
  // =========================================================================

  window.__NKS_ADM_MODS = window.__NKS_ADM_MODS || {};
  window.__NKS_ADM_MODS.display_users = {
    renderAdmDisplay,
    renderAdmUsers,
    hasUnsavedDisplayChanges: () => _displayPendingChanges > 0,
    resetDisplayPending: () => { _displayPendingChanges = 0; _displayLastSavedMsg = ""; },
    resetAdminUserEdit: () => { editingAdminUserId = null; resettingAdminUserId = null; }
  };
})();
