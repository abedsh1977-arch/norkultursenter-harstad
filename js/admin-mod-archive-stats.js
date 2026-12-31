/* ==========================================================================
   NOR KULTURSENTER — LAZY ADMIN MODULE: ARCHIVE, STATS, SYSTEM HEALTH & SNAPSHOTS (v12.71)
   Tabs: adm-pub-archive, adm-stats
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
    syncNewsPhotoToGallery, tAdm, tMain, wasRegisteredBefore15, watermarkImgHtml,
    translateOneLang, getStorageQuotaMetrics, captureAdminSnapshot, getAdminSnapshots, restoreAdminSnapshot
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


  // =========================================================================
  // v12.71 EXECUTIVE SYSTEM HEALTH, FIRESTORE QUOTA, 9-LANG AUDITOR & AUTO-SNAPSHOTS
  // (Super-Admin ONLY — 0 KB public boot impact!)
  // =========================================================================
  const HEALTH_UI_9 = {
    nb: {
      hubHead: "🛡️ Systemhelse, Firestore-kvote, 9-språks revisjon & gjenoppretting",
      quotaLbl: "Databasestørrelse (Firestore 1 MB grense)",
      topHeavy: "Største seksjoner i STORE:",
      diagSw: "Service Worker", diagFb: "Firebase Sync", diagAc: "App Check", diagLs: "LocalStorage",
      i18nHead: "🌐 9-språks oversettelsesrevisjon",
      i18nOk: "✅ Alle publiserte elementer har komplett 9-språks dekning!",
      i18nMissing: "elementer mangler språk eller har uoversatt tekst:",
      i18nFixBtn: "🌐 Oversett alle mangler automatisk (9/9)",
      i18nFixing: "⏳ Oversetter",
      i18nDone: "✅ Oversettelsen ble fullført og lagret!",
      snapHead: "⏱️ Automatiske gjenopprettingspunkter (siste 5)",
      snapEmpty: "Ingen lokale gjenopprettingspunkter ennå — opprettes automatisk ved lagring.",
      snapNowBtn: "📸 Opprett punkt nå",
      snapRestBtn: "↩️ Gjenopprett",
      snapConfirm: "Vil du gjenopprette dette punktet? Et sikkerhetspunkt av dagens tilstand opprettes først.",
      snapDone: "✅ Tidligere tilstand ble gjenopprettet!",
      boardRptBtn: "🖨️ Styrets A4-rapport (blekksparende)",
      rColMetric: "Nøkkeltall", rColVal: "Verdi", rDate: "Rapportdato", rMem: "Aktive medlemmer", rNews: "Publiserte nyheter", rGr: "Hilsener & kondolanser", rGal: "Galleribilder", rBd: "Styre & komiteer", rGaps: "Manglende 9-språks felt"
    },
    en: {
      hubHead: "🛡️ System Health, Firestore Quota, 9-Lang Audit & Snapshots",
      quotaLbl: "Database Payload (Firestore 1 MB Limit)",
      topHeavy: "Largest sections in STORE:",
      diagSw: "Service Worker", diagFb: "Firebase Sync", diagAc: "App Check", diagLs: "LocalStorage",
      i18nHead: "🌐 9-Language Translation Coverage Audit",
      i18nOk: "✅ All published items have complete 9-language coverage!",
      i18nMissing: "items have missing languages or untranslated duplicates:",
      i18nFixBtn: "🌐 Auto-Translate All Missing (9/9)",
      i18nFixing: "⏳ Translating",
      i18nDone: "✅ Missing translations completed and saved!",
      snapHead: "⏱️ Automatic Restore Snapshots (Last 5)",
      snapEmpty: "No local snapshots yet — captured automatically before major saves.",
      snapNowBtn: "📸 Create Snapshot Now",
      snapRestBtn: "↩️ Restore",
      snapConfirm: "Restore this snapshot? A safety snapshot of the current state will be saved first.",
      snapDone: "✅ Snapshot restored successfully!",
      boardRptBtn: "🖨️ Board A4 Report (Ink-Saving)",
      rColMetric: "Metric", rColVal: "Value", rDate: "Report Date", rMem: "Active Members", rNews: "Published News", rGr: "Greetings & Condolences", rGal: "Gallery Photos", rBd: "Board & Committees", rGaps: "Missing 9-Lang Fields"
    },
    ar: {
      hubHead: "🛡️ صحة النظام، سعة Firestore، فاحص اللغات الـ 9 ونقاط الاستعادة",
      quotaLbl: "حجم بيانات الموقع (حد وثيقة Firestore هو 1024 KB)",
      topHeavy: "أكبر الأقسام استهلاكاً للمساحة:",
      diagSw: "عامل الخدمة SW", diagFb: "مزامنة Firebase", diagAc: "App Check", diagLs: "التخزين المحلي",
      i18nHead: "🌐 فاحص اكتمال الترجمة للغات التسع (9/9)",
      i18nOk: "✅ جميع المنشورات والعناصر مكتملة الترجمة في اللغات التسع!",
      i18nMissing: "عنصراً بها لغات ناقصة أو نص مكرّر غير مترجم:",
      i18nFixBtn: "🌐 ترجمة جميع النواقص تلقائياً (9/9)",
      i18nFixing: "⏳ جارٍ ترجمة",
      i18nDone: "✅ اكتملت ترجمة النواقص وحُفظت بنجاح!",
      snapHead: "⏱️ نقاط الاستعادة التلقائية (آخر 5 حالات)",
      snapEmpty: "لا توجد نقاط استعادة محلية بعد — تُحفظ تلقائياً قبل التعديلات الرئيسية.",
      snapNowBtn: "📸 إنشاء نقطة استعادة الآن",
      snapRestBtn: "↩️ استعادة",
      snapConfirm: "هل تريد استعادة هذه النسخة؟ سيتم حفظ نسخة أمان من الحالة الحالية أولاً.",
      snapDone: "✅ تمت استعادة النقطة بنجاح!",
      boardRptBtn: "🖨️ تقرير مجلس الإدارة A4 (موفّر للحبر)",
      rColMetric: "المؤشر", rColVal: "القيمة", rDate: "تاريخ التقرير", rMem: "الأعضاء النشطون", rNews: "الأخبار المنشورة", rGr: "التهاني والتعازي", rGal: "صور المعرض", rBd: "أعضاء المجلس واللجان", rGaps: "نواقص الترجمة الـ 9"
    },
    so: {
      hubHead: "🛡️ Caafimaadka Nidaamka, Xaddiga Firestore & 9-Luqadood",
      quotaLbl: "Cabbirka Xogta (Xaddiga Firestore 1 MB)",
      topHeavy: "Qaybaha ugu waaweyn STORE:",
      diagSw: "Service Worker", diagFb: "Firebase Sync", diagAc: "App Check", diagLs: "LocalStorage",
      i18nHead: "🌐 Hubinta Turjumaadda 9-ka Luqadood",
      i18nOk: "✅ Dhammaan xogta waxay leedahay 9 luqadood oo dhammaystiran!",
      i18nMissing: "shay ayaa ka maqan luqado ama qoraal aan la turjumin:",
      i18nFixBtn: "🌐 Si otomaatig ah u turjun dhammaan",
      i18nFixing: "⏳ Turjumaya",
      i18nDone: "✅ Turjumaadda waa la dhammeeyay oo la kaydiyay!",
      snapHead: "⏱️ Nuqullada Soo Celinta (5-tii u dambaysay)",
      snapEmpty: "Weli nuqullo ma jiraan — si otomaatig ah ayaa loo kaydiyaa.",
      snapNowBtn: "📸 Samee Nuqul Hadda",
      snapRestBtn: "↩️ Soo celi",
      snapConfirm: "Ma rabtaa inaad soo celiso nuqulkan? Nuqul badbaado ah ayaa marka hore la kaydinayaa.",
      snapDone: "✅ Nuqulka si guul ah ayaa loo soo celiyay!",
      boardRptBtn: "🖨️ Warbixinta A4 ee Guddiga",
      rColMetric: "Tusaale", rColVal: "Qiime", rDate: "Taariikhda", rMem: "Xubnaha Firfircoon", rNews: "Wararka", rGr: "Hambalyada", rGal: "Sawirrada", rBd: "Guddiga", rGaps: "Luqadaha Maqan"
    },
    tr: {
      hubHead: "🛡️ Sistem Sağlığı, Firestore Kotası, 9 Dil Denetimi & Yedekler",
      quotaLbl: "Veritabanı Boyutu (Firestore 1 MB Sınırı)",
      topHeavy: "STORE içindeki en büyük bölümler:",
      diagSw: "Service Worker", diagFb: "Firebase Sync", diagAc: "App Check", diagLs: "LocalStorage",
      i18nHead: "🌐 9 Dil Çeviri Kapsamı Denetimi",
      i18nOk: "✅ Tüm yayınlanan öğeler 9 dilde eksiksiz!",
      i18nMissing: "öğede eksik dil veya çevrilmemiş metin var:",
      i18nFixBtn: "🌐 Eksikleri Otomatik Çevir (9/9)",
      i18nFixing: "⏳ Çevriliyor",
      i18nDone: "✅ Eksik çeviriler tamamlandı ve kaydedildi!",
      snapHead: "⏱️ Otomatik Geri Yükleme Noktaları (Son 5)",
      snapEmpty: "Henüz yerel anlık görüntü yok — kayıtlardan önce otomatik alınır.",
      snapNowBtn: "📸 Şimdi Yedek Al",
      snapRestBtn: "↩️ Geri Yükle",
      snapConfirm: "Bu yedeği geri yüklemek istiyor musunuz? Önce mevcut durumun güvenlik yedeği alınır.",
      snapDone: "✅ Yedek başarıyla geri yüklendi!",
      boardRptBtn: "🖨️ Yönetim Kurulu A4 Raporu",
      rColMetric: "Ölçüt", rColVal: "Değer", rDate: "Rapor Tarihi", rMem: "Aktif Üyeler", rNews: "Yayınlanan Haberler", rGr: "Tebrik & Taziyeler", rGal: "Galeri Fotoğrafları", rBd: "Yönetim Kurulu", rGaps: "Eksik 9 Dil Alanı"
    },
    ku: {
      hubHead: "🛡️ Tenduristiya Sîstemê, Qota Firestore & Kontrolkirina 9 Zimanan",
      quotaLbl: "Mezinahiya Daneyê (Sînorê Firestore 1 MB)",
      topHeavy: "Beşên herî mezin li STORE:",
      diagSw: "Service Worker", diagFb: "Firebase Sync", diagAc: "App Check", diagLs: "LocalStorage",
      i18nHead: "🌐 Kontrolkirina Wergera 9 Zimanan",
      i18nOk: "✅ Hemû weşan bi 9 zimanan temam in!",
      i18nMissing: "tişt zimanên kêm an nivîsa nehatî wergerandin hene:",
      i18nFixBtn: "🌐 Hemû kêmaniyan bixweber wergerîne",
      i18nFixing: "⏳ Tê wergerandin",
      i18nDone: "✅ Werger temam bû û hate tomarkirin!",
      snapHead: "⏱️ Xalên Vegerandinê yên Xweser (5 yên dawî)",
      snapEmpty: "Hêj tu xalên vegerandinê nînin — berî tomarkirinê bixweber têne girtin.",
      snapNowBtn: "📸 Niha Xalek Çêke",
      snapRestBtn: "↩️ Vegerîne",
      snapConfirm: "Tu dixwazî vê xalê vegerînî? Berê dê kopiyeke ewlehiyê were girtin.",
      snapDone: "✅ Xal bi serkeftî hate vegerandin!",
      boardRptBtn: "🖨️ Rapora A4 ya Desteyê",
      rColMetric: "Pîvan", rColVal: "Nirx", rDate: "Dîroka Raporê", rMem: "Endamên Çalak", rNews: "Nûçeyên Weşandî", rGr: "Pîrozbahî", rGal: "Wêneyên Galeriyê", rBd: "Desteya Rêveber", rGaps: "Zimanên Kêm"
    },
    ur: {
      hubHead: "🛡️ سسٹم صحت، Firestore کوٹہ، 9 زبانوں کا آڈٹ اور ریسٹور پوائنٹس",
      quotaLbl: "ڈیٹا بیس سائز (Firestore کی 1024 KB حد)",
      topHeavy: "سب سے زیادہ جگہ لینے والے حصے:",
      diagSw: "Service Worker", diagFb: "Firebase Sync", diagAc: "App Check", diagLs: "LocalStorage",
      i18nHead: "🌐 9 زبانوں کے ترجمے کی جانچ (9/9)",
      i18nOk: "✅ تمام شائع شدہ اشیاء میں 9 زبانوں کا ترجمہ مکمل ہے!",
      i18nMissing: "اشیاء میں زبانیں کم ہیں یا غیر مترجم متن ہے:",
      i18nFixBtn: "🌐 تمام کمی خودکار ترجمہ کریں (9/9)",
      i18nFixing: "⏳ ترجمہ جاری ہے",
      i18nDone: "✅ تمام ترجمے مکمل اور محفوظ ہو گئے!",
      snapHead: "⏱️ خودکار ریسٹور پوائنٹس (آخری 5)",
      snapEmpty: "ابھی کوئی لوکل اسنیپ شاٹ نہیں — بڑی تبدیلی سے پہلے خودکار محفوظ ہوتا ہے۔",
      snapNowBtn: "📸 ابھی اسنیپ شاٹ بنائیں",
      snapRestBtn: "↩️ بحال کریں",
      snapConfirm: "کیا آپ اس اسنیپ شاٹ کو بحال کرنا چاہتے ہیں؟ پہلے موجودہ حالت محفوظ کی جائے گی۔",
      snapDone: "✅ اسنیپ شاٹ کامیابی سے بحال ہو گیا!",
      boardRptBtn: "🖨️ بورڈ A4 رپورٹ (سیاہی بچت)",
      rColMetric: "اشاریہ", rColVal: "قدر", rDate: "رپورٹ کی تاریخ", rMem: "فعال اراکین", rNews: "شائع شدہ خبریں", rGr: "مبارکباد و تعزیت", rGal: "گیلری تصاویر", rBd: "بورڈ اراکین", rGaps: "9 زبانوں کی کمی"
    },
    fa: {
      hubHead: "🛡️ سلامت سیستم، سهمیه Firestore، ممیزی ۹ زبان و نقاط بازیابی",
      quotaLbl: "حجم پایگاه داده (سقف 1024 KB در Firestore)",
      topHeavy: "بزرگ‌ترین بخش‌ها در STORE:",
      diagSw: "Service Worker", diagFb: "Firebase Sync", diagAc: "App Check", diagLs: "LocalStorage",
      i18nHead: "🌐 بررسی پوشش ترجمه ۹ زبانه (9/9)",
      i18nOk: "✅ همه محتوای منتشرشده دارای ترجمه کامل ۹ زبانه است!",
      i18nMissing: "مورد دارای زبان ناقص یا متن ترجمه‌نشده است:",
      i18nFixBtn: "🌐 ترجمه خودکار همه موارد ناقص (9/9)",
      i18nFixing: "⏳ در حال ترجمه",
      i18nDone: "✅ ترجمه موارد ناقص کامل و ذخیره شد!",
      snapHead: "⏱️ نقاط بازیابی خودکار (۵ مورد اخیر)",
      snapEmpty: "هنوز نقطه بازیابی محلی ثبت نشده است — پیش از ذخیره‌سازی ایجاد می‌شود.",
      snapNowBtn: "📸 ایجاد نقطه بازیابی",
      snapRestBtn: "↩️ بازیابی",
      snapConfirm: "این نقطه بازیابی شود؟ پیش از آن نسخه امنیتی از وضعیت فعلی ذخیره می‌شود.",
      snapDone: "✅ بازیابی با موفقیت انجام شد!",
      boardRptBtn: "🖨️ گزارش A4 هیئت‌مدیره (کم‌مصرف)",
      rColMetric: "شاخص", rColVal: "مقدار", rDate: "تاریخ گزارش", rMem: "اعضای فعال", rNews: "اخبار منتشرشده", rGr: "تبریک و تسلیت", rGal: "تصاویر گالری", rBd: "هیئت‌مدیره", rGaps: "موارد ناقص ۹ زبان"
    },
    ps: {
      hubHead: "🛡️ د سیستم روغتیا، Firestore کچه، د ۹ ژبو پلټنه او بېرته راوستل",
      quotaLbl: "د ډیټابیس کچه (د Firestore 1024 KB حد)",
      topHeavy: "تر ټولو لویې برخې په STORE کې:",
      diagSw: "Service Worker", diagFb: "Firebase Sync", diagAc: "App Check", diagLs: "LocalStorage",
      i18nHead: "🌐 د ۹ ژبو د ژباړې بشپړتیا پلټنه (9/9)",
      i18nOk: "✅ ټول خپاره شوي توکي په ۹ واړو ژبو بشپړ دي!",
      i18nMissing: "توکي نیمګړې ژبې یا ناژباړل شوی متن لري:",
      i18nFixBtn: "🌐 ټول نیمګړي په اتومات ډول وژباړئ (9/9)",
      i18nFixing: "⏳ ژباړه روانه ده",
      i18nDone: "✅ ژباړه بشپړه او خوندي شوه!",
      snapHead: "⏱️ اتومات د بېرته راوستلو نقطې (وروستۍ ۵)",
      snapEmpty: "لا تر اوسه محلي نقطه نشته — له خوندي کولو مخکې اتومات ثبتېږي.",
      snapNowBtn: "📸 اوس نقطه جوړه کړئ",
      snapRestBtn: "↩️ بېرته راوستل",
      snapConfirm: "ایا غواړئ دا نقطه بېرته راولئ؟ لومړی به د اوسني حالت خوندي نسخه ثبت شي.",
      snapDone: "✅ نقطه په بریالیتوب سره بېرته راوړل شوه!",
      boardRptBtn: "🖨️ د اداري بورډ A4 راپور",
      rColMetric: "شاخص", rColVal: "ارزښت", rDate: "د راپور نېټه", rMem: "فعال غړي", rNews: "خپاره شوي خبرونه", rGr: "مبارکۍ او تسلیت", rGal: "د ګالرۍ انځورونه", rBd: "اداري بورډ", rGaps: "د ۹ ژبو نیمګړتیاوې"
    }
  };

  function auditStore9LangGaps() {
    const gaps = [];
    const isArTxt = (s) => /[\u0600-\u06FF]/.test(String(s || ""));
    const checkField = (section, itemId, label, obj, fieldName) => {
      if (!obj || typeof obj !== "object") return;
      const missing = [];
      const nbVal = String(obj.nb || "").trim();
      const arVal = String(obj.ar || "").trim();
      const enVal = String(obj.en || "").trim();
      const hasAny = LANGS.some(l => String(obj[l] || "").trim().length > 0);
      if (!hasAny) return;
      LANGS.forEach((l) => {
        const v = String(obj[l] || "").trim();
        const isRtlL = ["ar", "ur", "fa", "ps"].includes(l);
        if (!v) { missing.push(l); return; }
        if (!isRtlL && isArTxt(v)) { missing.push(l); return; }
        if (l !== "ar" && arVal && v === arVal && arVal.length >= 6) { missing.push(l); return; }
        if (l !== "nb" && nbVal && v === nbVal && nbVal.length >= 8) { missing.push(l); return; }
        if (isRtlL && !isArTxt(v) && /[A-Za-zÆØÅæøå]{4,}/.test(v) && (nbVal || enVal)) { missing.push(l); }
      });
      if (missing.length) {
        const srcLang = (arVal && isArTxt(arVal)) ? "ar" : (nbVal ? "nb" : (enVal ? "en" : LANGS.find(l => String(obj[l] || "").trim())));
        const srcText = String(obj[srcLang] || "").trim();
        if (srcText) gaps.push({ section, itemId, label: String(label || itemId).slice(0, 48), obj, fieldName, missing, srcLang, srcText });
      }
    };
    (STORE.news || []).forEach(n => {
      if (!n) return;
      const lbl = pickLang(n.title, getLang()) || n.id;
      checkField("news", n.id, lbl, n.title, "title");
      checkField("news", n.id, lbl, n.excerpt, "excerpt");
    });
    (STORE.greetings || []).forEach(g => {
      if (!g) return;
      const lbl = pickLang(g.title, getLang()) || g.id;
      checkField("greetings", g.id, lbl, g.title, "title");
      checkField("greetings", g.id, lbl, g.message, "message");
    });
    (STORE.ticker || []).forEach(t => {
      if (!t) return;
      checkField("ticker", t.id, pickLang(t.text, getLang()) || t.id, t.text, "text");
    });
    (STORE.board || []).forEach(b => {
      if (!b) return;
      checkField("board", b.id, pickLang(b.name, getLang()) || b.id, b.roleBadge, "roleBadge");
    });
    (STORE.customWisdom || []).forEach(w => {
      if (!w) return;
      checkField("dhikr", w.id, pickLang(w.text, getLang()) || w.id, w.text, "text");
    });
    return gaps;
  }

  function buildSystemHealthHubHtml(lang) {
    if (!isSuperAdmin()) return "";
    const H = HEALTH_UI_9[lang] || HEALTH_UI_9.nb;
    const enc = (typeof TextEncoder === "function") ? new TextEncoder() : null;
    const utf8Bytes = (s) => enc ? enc.encode(s).length : (s.length * 2);
    const sections = ["news", "gallery", "greetings", "settings", "quranSchool", "members", "board", "customWisdom", "ticker", "publicationsAuditLog"];
    const breakdown = [];
    let totalBytes = 0;
    sections.forEach((k) => {
      try {
        const b = utf8Bytes(JSON.stringify(STORE[k] || {}));
        totalBytes += b;
        breakdown.push({ key: k, kb: Math.round(b / 102.4) / 10 });
      } catch {}
    });
    breakdown.sort((a, b) => b.kb - a.kb);
    const totalKb = Math.round(totalBytes / 102.4) / 10;
    const quotaPct = Math.min(100, Math.round((totalKb / 1024) * 100));
    const quotaCls = quotaPct >= 80 ? "is-crit" : (quotaPct >= 60 ? "is-warn" : "is-ok");

    const sqm = typeof getStorageQuotaMetrics === "function" ? getStorageQuotaMetrics() : { kb: 0 };
    const swActive = Boolean(navigator.serviceWorker && navigator.serviceWorker.controller);
    const fbSynced = Boolean(window.NKS_FIREBASE && window.NKS_FIREBASE.isReady && window.NKS_FIREBASE.isReady());
    const acActive = Boolean(window.NKS_FIREBASE && window.NKS_FIREBASE.appCheckActive);
    const gaps = auditStore9LangGaps();
    const snaps = typeof getAdminSnapshots === "function" ? getAdminSnapshots() : [];
    const curCounts = {
      news: (STORE.news || []).length,
      greetings: (STORE.greetings || []).length,
      gallery: ((STORE.gallery && STORE.gallery.photos) || []).length,
      board: (STORE.board || []).length
    };
    const fmtDelta = (snapVal, curVal) => {
      const d = (Number(snapVal) || 0) - (Number(curVal) || 0);
      return d === 0 ? "0" : (d > 0 ? `+${d}` : String(d));
    };

    return `
      <section class="adm-health-hub" id="adm-sys-health-hub">
        <div class="adm-health-head">
          <h4>${escapeHtml(H.hubHead)}</h4>
          <button type="button" class="btn btn-outline btn-sm" id="adm-board-exec-print">${escapeHtml(H.boardRptBtn)}</button>
        </div>

        <div class="adm-health-diag-row">
          <span class="adm-diag-chip is-ok" dir="ltr">v12.71</span>
          <span class="adm-diag-chip ${swActive ? "is-ok" : "is-warn"}">${escapeHtml(H.diagSw)}: ${swActive ? "ON" : "—"}</span>
          <span class="adm-diag-chip ${fbSynced ? "is-ok" : "is-warn"}">${escapeHtml(H.diagFb)}: ${fbSynced ? "ON" : "LOCAL"}</span>
          <span class="adm-diag-chip ${acActive ? "is-ok" : "is-neutral"}">${escapeHtml(H.diagAc)}: ${acActive ? "ON" : "CFG"}</span>
          <span class="adm-diag-chip is-neutral" dir="ltr">${escapeHtml(H.diagLs)}: ${Number(sqm.kb || totalKb)} KB</span>
        </div>

        <div class="adm-health-grid">
          <div class="adm-health-card">
            <div class="adm-hc-top">
              <strong>📦 ${escapeHtml(H.quotaLbl)}</strong>
              <span class="adm-quota-val ${quotaCls}" dir="ltr">${totalKb} / 1024 KB (${quotaPct}%)</span>
            </div>
            <div class="adm-quota-track"><div class="adm-quota-fill ${quotaCls}" data-adm-w="${quotaPct}"></div></div>
            <div class="adm-hc-sub">${escapeHtml(H.topHeavy)}</div>
            <div class="adm-heavy-chips">
              ${breakdown.slice(0, 5).map(b => `<span class="adm-heavy-chip" dir="ltr">${escapeHtml(b.key)}: <strong>${b.kb} KB</strong></span>`).join("")}
            </div>
          </div>

          <div class="adm-health-card">
            <div class="adm-hc-top">
              <strong>${escapeHtml(H.i18nHead)}</strong>
              <span class="adm-quota-val ${gaps.length ? "is-warn" : "is-ok"}" dir="ltr">${gaps.length === 0 ? "9/9 OK" : `${gaps.length} !`}</span>
            </div>
            ${gaps.length === 0
              ? `<p class="adm-hc-ok">${escapeHtml(H.i18nOk)}</p>`
              : `<p class="adm-hc-warn"><strong dir="ltr">${gaps.length}</strong> ${escapeHtml(H.i18nMissing)}</p>
                 <div class="adm-i18n-gap-list">
                   ${gaps.slice(0, 8).map(g => `<div class="adm-i18n-gap-row"><span><strong>${escapeHtml(g.section)}</strong> · ${escapeHtml(g.label)}</span><code dir="ltr">${escapeHtml(g.missing.join(","))}</code></div>`).join("")}
                 </div>
                 <div class="adm-hc-actions">
                   <button type="button" class="btn btn-gold btn-sm" id="adm-i18n-autofix-btn">${escapeHtml(H.i18nFixBtn)}</button>
                   <span id="adm-i18n-autofix-status" class="adm-hc-status"></span>
                 </div>`}
          </div>
        </div>

        <div class="adm-health-card adm-snap-card">
          <div class="adm-hc-top">
            <strong>${escapeHtml(H.snapHead)}</strong>
            <button type="button" class="btn btn-outline btn-sm" id="adm-snap-now-btn">${escapeHtml(H.snapNowBtn)}</button>
          </div>
          ${snaps.length === 0
            ? `<p class="adm-hc-sub">${escapeHtml(H.snapEmpty)}</p>`
            : `<div class="adm-snap-list">
                ${snaps.map(sp => {
                  const sc = sp.counts || {};
                  const diffTxt = `News ${fmtDelta(sc.news, curCounts.news)} · Gr ${fmtDelta(sc.greetings, curCounts.greetings)} · Gal ${fmtDelta(sc.gallery, curCounts.gallery)} · Bd ${fmtDelta(sc.board, curCounts.board)}`;
                  return `
                  <div class="adm-snap-row">
                    <div class="adm-snap-meta">
                      <strong dir="ltr">${escapeHtml(sp.tsLabel || "")}</strong>
                      <span>${escapeHtml(sp.by || "admin")} — ${escapeHtml(sp.reason || "Auto")}</span>
                      <code dir="ltr">${escapeHtml(diffTxt)}</code>
                    </div>
                    <button type="button" class="btn btn-outline btn-sm adm-snap-restore-btn" data-snap-id="${escapeHtml(sp.id)}">${escapeHtml(H.snapRestBtn)}</button>
                  </div>`;
                }).join("")}
              </div>`}
        </div>
      </section>
    `;
  }

  function bindSystemHealthHubEvents(lang) {
    if (!isSuperAdmin()) return;
    const H = HEALTH_UI_9[lang] || HEALTH_UI_9.nb;
    const fixBtn = document.getElementById("adm-i18n-autofix-btn");
    if (fixBtn) {
      fixBtn.addEventListener("click", async () => {
        const gaps = auditStore9LangGaps();
        if (!gaps.length) return;
        fixBtn.disabled = true;
        const stEl = document.getElementById("adm-i18n-autofix-status");
        if (typeof captureAdminSnapshot === "function") captureAdminSnapshot("Before 9-Lang Auto-Fix", true);
        let done = 0;
        for (const g of gaps) {
          done += 1;
          if (stEl) stEl.textContent = `${H.i18nFixing} ${done}/${gaps.length}...`;
          for (const tgt of g.missing) {
            if (tgt === g.srcLang) continue;
            try {
              const res = typeof translateOneLang === "function" ? await translateOneLang(g.srcText, g.srcLang, tgt) : null;
              if (res && res.ok && res.text && res.text.trim()) {
                g.obj[tgt] = res.text.trim();
              }
            } catch {}
          }
        }
        saveStore();
        toast(H.i18nDone, "success", 4200);
        if (typeof window.NKS_REFRESH_ALL === "function") window.NKS_REFRESH_ALL();
        renderAdmStats(false);
      });
    }
    const snapNowBtn = document.getElementById("adm-snap-now-btn");
    if (snapNowBtn) {
      snapNowBtn.addEventListener("click", () => {
        if (typeof captureAdminSnapshot === "function") captureAdminSnapshot("Manual Snapshot", true);
        renderAdmStats(false);
      });
    }
    document.querySelectorAll(".adm-snap-restore-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-snap-id");
        if (!sid || !window.confirm(H.snapConfirm)) return;
        if (typeof restoreAdminSnapshot === "function" && restoreAdminSnapshot(sid)) {
          toast(H.snapDone, "success", 4000);
          renderAdminPanel();
          if (typeof window.NKS_REFRESH_ALL === "function") window.NKS_REFRESH_ALL();
        }
      });
    });
    const execBtn = document.getElementById("adm-board-exec-print");
    if (execBtn) {
      execBtn.addEventListener("click", () => {
        const today = getHarstadTodayISO();
        const isRtl = ["ar", "ur", "fa", "ps"].includes(lang);
        const activeMem = (STORE.members || []).filter(m => m && m.status !== "withdrawn").length;
        const pubNews = (STORE.news || []).filter(n => n && n.visible !== false && n.status !== "draft").length;
        const pubGr = (STORE.greetings || []).filter(g => g && g.visible !== false).length;
        const galPh = ((STORE.gallery && STORE.gallery.photos) || []).length;
        const bdCnt = (STORE.board || []).filter(b => b && b.visible !== false).length;
        const gapsCnt = auditStore9LangGaps().length;
        const bodyHtml = `
          <table class="print-prayer-table nks-ink-save-table">
            <thead><tr><th>${escapeHtml(H.rColMetric)}</th><th>${escapeHtml(H.rColVal)}</th></tr></thead>
            <tbody>
              <tr><td>${escapeHtml(H.rDate)}</td><td dir="ltr">${escapeHtml(today)}</td></tr>
              <tr><td>${escapeHtml(H.rMem)}</td><td dir="ltr">${activeMem}</td></tr>
              <tr><td>${escapeHtml(H.rNews)}</td><td dir="ltr">${pubNews}</td></tr>
              <tr><td>${escapeHtml(H.rGr)}</td><td dir="ltr">${pubGr}</td></tr>
              <tr><td>${escapeHtml(H.rGal)}</td><td dir="ltr">${galPh}</td></tr>
              <tr><td>${escapeHtml(H.rBd)}</td><td dir="ltr">${bdCnt}</td></tr>
              <tr><td>${escapeHtml(H.rGaps)}</td><td dir="ltr">${gapsCnt}</td></tr>
            </tbody>
          </table>`;
        const html = typeof window.NKS_BUILD_PRINT_LAYOUT === "function"
          ? window.NKS_BUILD_PRINT_LAYOUT({ title: H.boardRptBtn.replace(/^🖨️\s*/, ""), subtitle: `Nor Kultursenter Harstad • ${today}`, bodyHtml, directUrl: "https://norkultursenter.no/", isRtl })
          : bodyHtml;
        if (typeof window.NKS_PRINT_OR_PDF === "function") window.NKS_PRINT_OR_PDF(html, `NKS-Board-Executive-Report-${today}.pdf`);
      });
    }
  }
  let pubArchActionFilter = "all";
  let pubArchSectionFilter = "all";
  let pubArchUserFilter = "all";
  let pubArchSearch = "";
  let pubArchDateFrom = "";
  let pubArchDateTo = "";
  let _pubArchCloudSynced = false;
  let _pubArchCloudStatus = "local"; // "local" | "syncing" | "synced" | "rules_needed"

  function renderAdmPubArchive() {
    const box = document.getElementById("adm-pub-archive");
    if (!box) return;
    if (!isPrimaryAdminOnly()) {
      box.innerHTML = "";
      return;
    }
    const lang = getLang();
    const PA_9 = {
      nb: {
        head: "📜 Arkivlogg for publikasjoner (Lagt til / Endret / Slettet)",
        badge: "🔒 Kun synlig for hovedadministrator (admin)",
        desc: "Komplett historikk over alle opprettelser, redigeringer, slettinger og gjenopprettinger av nyheter, nyhetsstripe, dhikr, hilsener, galleri, tilbud, leksikon og moskéfaser.",
        kAdd: "Lagt til", kEdit: "Endret", kDel: "Slettet", kRest: "Gjenopprettet",
        fAllAct: "Alle handlinger", fAllSec: "Alle seksjoner", fAllUsr: "Alle brukere",
        searchPh: "🔎 Søk etter tittel, bruker, dato eller detalj...",
        csvBtn: "📥 Eksporter Excel (CSV)", printBtn: "🖨️ Skriv ut A4", clearBtn: "🗑️ Tøm logg",
        clearConfirm: "Vil du slette hele publikasjonsloggen permanent?",
        empty: "Ingen registrerte hendelser matcher filteret ennå — nye tillegg, redigeringer og slettinger lagres automatisk her.",
        colTs: "Dato & tid", colUsr: "Bruker", colAct: "Handling", colSec: "Seksjon", colTit: "Publikasjon / Tittel", colDet: "Detalj",
        sec: { news: "📰 Nyheter", ticker: "📢 Nyhetsstripe", dhikr: "✨ Dhikr", greetings: "💐 Hilsener", gallery: "🖼️ Galleri", deals: "🏷️ Tilbud", encyclopedia: "📚 Leksikon", mosque: "🏗️ Moské" }
      },
      en: {
        head: "📜 Publications Audit Archive (Add / Edit / Delete / Restore)",
        badge: "🔒 Visible ONLY to Primary Super-Admin (admin)",
        desc: "Complete private history recording every addition, edit, deletion, and undo-restore across News, Ticker, Dhikr, Greetings, Gallery, Harstad Deals, Encyclopedia, and Mosque Plans.",
        kAdd: "Added", kEdit: "Edited", kDel: "Deleted", kRest: "Restored",
        fAllAct: "All Actions", fAllSec: "All Sections", fAllUsr: "All Users",
        searchPh: "🔎 Search by title, user, date, or detail...",
        csvBtn: "📥 Export Excel (CSV)", printBtn: "🖨️ Print A4 Report", clearBtn: "🗑️ Clear Archive",
        clearConfirm: "Permanently clear the entire publications audit archive?",
        empty: "No publication events match your filter yet — every new addition, edit, or deletion is archived here automatically.",
        colTs: "Date & Time", colUsr: "User", colAct: "Action", colSec: "Section", colTit: "Publication / Title", colDet: "Details",
        sec: { news: "📰 News", ticker: "📢 Ticker", dhikr: "✨ Dhikr", greetings: "💐 Greetings", gallery: "🖼️ Gallery", deals: "🏷️ Deals", encyclopedia: "📚 Encyclopedia", mosque: "🏗️ Mosque" }
      },
      ar: {
        head: "📜 سجل أرشفة الإضافة والتعديل والحذف للمنشورات",
        badge: "🔒 قسم سري خاص لا يظهر إلا للمستخدم الرئيسي (admin) فقط",
        desc: "سجل أرشفة شامل ومستقل يوثّق تلقائياً كل عملية إضافة أو تعديل أو حذف أو استعادة في الأخبار، الشريط المتحرك، الأذكار، التهاني، المعرض، عروض هارستاد، الموسوعة، ومراحل المسجد.",
        kAdd: "عمليات الإضافة", kEdit: "عمليات التعديل", kDel: "عمليات الحذف", kRest: "عمليات الاستعادة",
        fAllAct: "كل العمليات", fAllSec: "كل الأقسام", fAllUsr: "كل المستخدمين",
        searchPh: "🔎 ابحث بالعنوان أو اسم المستخدم أو التاريخ أو التفاصيل...",
        csvBtn: "📥 تصدير Excel (CSV)", printBtn: "🖨️ طباعة تقرير A4", clearBtn: "🗑️ مسح السجل",
        clearConfirm: "هل تريد مسح كامل سجل أرشفة المنشورات نهائياً؟",
        empty: "لا توجد سجلات مطابقة حالياً — سيتم توثيق كل إضافة أو تعديل أو حذف لأي منشور هنا تلقائياً بالوقت والمستخدم.",
        colTs: "التاريخ والوقت", colUsr: "المستخدم", colAct: "العملية", colSec: "القسم", colTit: "المنشور / العنوان", colDet: "التفاصيل",
        sec: { news: "📰 الأخبار", ticker: "📢 الشريط المتحرك", dhikr: "✨ الأذكار", greetings: "💐 التهاني", gallery: "🖼️ المعرض", deals: "🏷️ العروض", encyclopedia: "📚 الموسوعة", mosque: "🏗️ المسجد" }
      },
      ur: {
        head: "📜 اشاعتوں کا آڈٹ آرکائیو (شامل / ترمیم / حذف)",
        badge: "🔒 صرف مرکزی منتظم (admin) کے لیے مخصوص",
        desc: "خبروں، نیوز ٹکر، اذکار، مبارکباد، گیلری، آفرز، انسائیکلوپیڈیا اور مسجد کے مراحل میں ہر اضافے، ترمیم اور حذف کا مکمل ریکارڈ۔",
        kAdd: "اضافہ", kEdit: "ترمیم", kDel: "حذف", kRest: "بحالی",
        fAllAct: "تمام اعمال", fAllSec: "تمام شعبے", fAllUsr: "تمام صارفین",
        searchPh: "🔎 عنوان، صارف یا تاریخ تلاش کریں...",
        csvBtn: "📥 Excel (CSV) برآمد", printBtn: "🖨️ A4 پرنٹ", clearBtn: "🗑️ ریکارڈ صاف کریں",
        clearConfirm: "کیا آپ واقعی مکمل اشاعت آرکائیو صاف کرنا چاہتے ہیں؟",
        empty: "فی الحال کوئی ریکارڈ موجود نہیں — ہر نیا اضافہ، ترمیم اور حذف خودکار یہاں محفوظ ہوگا۔",
        colTs: "تاریخ و وقت", colUsr: "صارف", colAct: "عمل", colSec: "شعبہ", colTit: "عنوان", colDet: "تفصیل",
        sec: { news: "📰 خبریں", ticker: "📢 ٹکر", dhikr: "✨ اذکار", greetings: "💐 مبارکباد", gallery: "🖼️ گیلری", deals: "🏷️ آفرز", encyclopedia: "📚 انسائیکلوپیڈیا", mosque: "🏗️ مسجد" }
      },
      fa: {
        head: "📜 بایگانی ثبت افزودن، ویرایش و حذف انتشارات",
        badge: "🔒 فقط برای مدیر اصلی (admin) قابل مشاهده است",
        desc: "تاریخچه کامل و محرمانه تمام افزودن‌ها، ویرایش‌ها، حذف‌ها و بازیابی‌ها در اخبار، نوار اخبار، اذکار، تبریک‌ها، گالری، تخفیف‌ها، دایره‌المعارف و مسجد.",
        kAdd: "افزودن", kEdit: "ویرایش", kDel: "حذف", kRest: "بازیابی",
        fAllAct: "همه عملیات", fAllSec: "همه بخش‌ها", fAllUsr: "همه کاربران",
        searchPh: "🔎 جستجو بر اساس عنوان، کاربر یا تاریخ...",
        csvBtn: "📥 خروجی Excel (CSV)", printBtn: "🖨️ چاپ گزارش A4", clearBtn: "🗑️ پاک کردن بایگانی",
        clearConfirm: "آیا کل بایگانی تغییرات انتشارات برای همیشه پاک شود؟",
        empty: "هنوز رکوردی مطابق فیلتر وجود ندارد — هر افزودن، ویرایش یا حذف جدید خودکار ثبت می‌شود.",
        colTs: "تاریخ و زمان", colUsr: "کاربر", colAct: "عملیات", colSec: "بخش", colTit: "عنوان انتشار", colDet: "جزئیات",
        sec: { news: "📰 اخبار", ticker: "📢 نوار اخبار", dhikr: "✨ اذکار", greetings: "💐 تبریک‌ها", gallery: "🖼️ گالری", deals: "🏷️ تخفیف‌ها", encyclopedia: "📚 دایره‌المعارف", mosque: "🏗️ مسجد" }
      },
      ps: {
        head: "📜 د خپرونو د اضافه کولو، سمولو او حذف کولو آرشیف",
        badge: "🔒 یوازې د اصلي مدیر (admin) لپاره ښکاري",
        desc: "په خبرونو، پټۍ، اذکارو، مبارکیو، ګالري، تخفیفونو، موسوعه او جومات کې د هر بدلون بشپړ تاریخچه.",
        kAdd: "اضافه", kEdit: "سمون", kDel: "حذف", kRest: "بېرته راوستل",
        fAllAct: "ټولې کړنې", fAllSec: "ټولې برخې", fAllUsr: "ټول کاروونکي",
        searchPh: "🔎 د سرلیک، کاروونکي یا نېټې لټون...",
        csvBtn: "📥 Excel (CSV) صادرول", printBtn: "🖨️ A4 چاپ", clearBtn: "🗑️ آرشیف پاکول",
        clearConfirm: "آیا غواړئ ټول آرشیف د تل لپاره پاک کړئ؟",
        empty: "تراوسه هېڅ ریکارډ نشته — هر نوی بدلون به دلته په اتومات ډول ثبت شي.",
        colTs: "نېټه او وخت", colUsr: "کاروونکی", colAct: "کړنه", colSec: "برخه", colTit: "سرلیک", colDet: "جزییات",
        sec: { news: "📰 خبرونه", ticker: "📢 پټۍ", dhikr: "✨ اذکار", greetings: "💐 مبارکۍ", gallery: "🖼️ ګالري", deals: "🏷️ تخفیفونه", encyclopedia: "📚 موسوعه", mosque: "🏗️ جومات" }
      },
      so: {
        head: "📜 Diiwaanka Kaydka Daabacaadda (Kudar / Beddel / Tirtir)",
        badge: "🔒 Waxaa u muuqda Maamulaha Guud (admin) keliya",
        desc: "Taariikhda oo dhammaystiran ee wax kasta oo lagu daray, la beddelay ama la tirtiray wararka, sawirrada, qiimo-dhimiska iyo masjidka.",
        kAdd: "La daray", kEdit: "La beddelay", kDel: "La tirtiray", kRest: "La soo celiyay",
        fAllAct: "Dhammaan", fAllSec: "Dhammaan qaybaha", fAllUsr: "Dhammaan",
        searchPh: "🔎 Raadi cinwaan, isticmaale ama taariikh...",
        csvBtn: "📥 Dhoofi Excel (CSV)", printBtn: "🖨️ Daabac A4", clearBtn: "🗑️ Nadiifi",
        clearConfirm: "Ma hubtaa inaad tirtirto diiwaanka oo dhan?",
        empty: "Weli waxba lama diiwaangelin — isbeddel kasta oo cusub si toos ah ayaa halkan loogu kaydinayaa.",
        colTs: "Taariikh & Waqti", colUsr: "Isticmaale", colAct: "Ficil", colSec: "Qaybta", colTit: "Cinwaan", colDet: "Faahfaahin",
        sec: { news: "📰 Wararka", ticker: "📢 Xariijinta", dhikr: "✨ Dikri", greetings: "💐 Hambalyo", gallery: "🖼️ Sawirro", deals: "🏷️ Qiimo-dhimis", encyclopedia: "📚 Mawsuucad", mosque: "🏗️ Masjidka" }
      },
      tr: {
        head: "📜 Yayın Değişiklik Arşivi (Ekleme / Düzenleme / Silme)",
        badge: "🔒 Yalnızca Ana Yönetici (admin) Görebilir",
        desc: "Haberler, haber bandı, zikirler, tebrikler, galeri, fırsatlar, ansiklopedi ve cami aşamalarındaki tüm ekleme, düzenleme, silme ve geri yükleme işlemlerinin eksiksiz kaydı.",
        kAdd: "Eklendi", kEdit: "Düzenlendi", kDel: "Silindi", kRest: "Geri Yüklendi",
        fAllAct: "Tüm İşlemler", fAllSec: "Tüm Bölümler", fAllUsr: "Tüm Kullanıcılar",
        searchPh: "🔎 Başlık, kullanıcı, tarih veya detay ara...",
        csvBtn: "📥 Excel (CSV) Dışa Aktar", printBtn: "🖨️ A4 Yazdır", clearBtn: "🗑️ Arşivi Temizle",
        clearConfirm: "Tüm yayın arşiv kaydı kalıcı olarak silinsin mi?",
        empty: "Henüz filtreye uyan kayıt yok — her yeni ekleme, düzenleme ve silme burada otomatik arşivlenir.",
        colTs: "Tarih & Saat", colUsr: "Kullanıcı", colAct: "İşlem", colSec: "Bölüm", colTit: "Yayın / Başlık", colDet: "Detay",
        sec: { news: "📰 Haberler", ticker: "📢 Haber Bandı", dhikr: "✨ Zikir", greetings: "💐 Tebrikler", gallery: "🖼️ Galeri", deals: "🏷️ Fırsatlar", encyclopedia: "📚 Ansiklopedi", mosque: "🏗️ Cami" }
      },
      ku: {
        head: "📜 Arşîva Guhertinên Weşanan (Zêde / Biguherîne / Jê bibe)",
        badge: "🔒 Tenê ji bo Rêveberê Sereke (admin) xuya ye",
        desc: "Tomara tevahî ya hemû zêdekirin, guhertin, jêbirin û vegerandinan di nûçe, galerî, daxistin û mizgeftê de.",
        kAdd: "Zêde bû", kEdit: "Hat guhertin", kDel: "Hat jêbirin", kRest: "Hat vegerandin",
        fAllAct: "Hemû kar", fAllSec: "Hemû beş", fAllUsr: "Hemû bikarhêner",
        searchPh: "🔎 Li sernav, bikarhêner an dîrokê bigere...",
        csvBtn: "📥 Excel (CSV) Daxe", printBtn: "🖨️ Çap A4", clearBtn: "🗑️ Arşîvê Paqij bike",
        clearConfirm: "Hemû arşîva weşanan bi temamî were jêbirin?",
        empty: "Hîn tu tomar tune — her guhertina nû dê li vir bixweber were tomarkirin.",
        colTs: "Dîrok & Dem", colUsr: "Bikarhêner", colAct: "Kar", colSec: "Beş", colTit: "Weşan / Sernav", colDet: "Hûrgilî",
        sec: { news: "📰 Nûçe", ticker: "📢 Şerîta Nûçeyan", dhikr: "✨ Zikir", greetings: "💐 Pîrozbahî", gallery: "🖼️ Galerî", deals: "🏷️ Daxistin", encyclopedia: "📚 Ansîklopedî", mosque: "🏗️ Mizgeft" }
      }
    };
    const P = PA_9[lang] || PA_9.nb;
    const allLogs = Array.isArray(STORE.publicationsAuditLog) ? STORE.publicationsAuditLog : [];
    const cntAdd  = allLogs.filter(x => x && x.action === "add").length;
    const cntEdit = allLogs.filter(x => x && x.action === "edit").length;
    const cntDel  = allLogs.filter(x => x && x.action === "delete").length;
    const cntRest = allLogs.filter(x => x && x.action === "restore").length;
    const uniqueUsers = Array.from(new Set(allLogs.map(x => x && (x.user || x.username)).filter(Boolean)));
    const secKeys = ["news", "ticker", "dhikr", "greetings", "gallery", "deals", "encyclopedia", "mosque"];

    const q = pubArchSearch.trim().toLowerCase();
    const filtered = allLogs.filter(ev => {
      if (!ev) return false;
      if (pubArchActionFilter !== "all" && ev.action !== pubArchActionFilter) return false;
      if (pubArchSectionFilter !== "all" && ev.section !== pubArchSectionFilter) return false;
      if (pubArchUserFilter !== "all" && (ev.user || ev.username) !== pubArchUserFilter) return false;
      const evDate = String(ev.ts || "").slice(0, 10);
      if (pubArchDateFrom && evDate && evDate < pubArchDateFrom) return false;
      if (pubArchDateTo && evDate && evDate > pubArchDateTo) return false;
      if (q) {
        const hay = `${ev.ts} ${ev.user} ${ev.username} ${ev.title} ${ev.detail} ${ev.section} ${ev.action}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const actBadge = (act) => {
      if (act === "add")     return `<span class="pub-act-pill is-add">➕ ${escapeHtml(P.kAdd)}</span>`;
      if (act === "delete")  return `<span class="pub-act-pill is-del">🗑️ ${escapeHtml(P.kDel)}</span>`;
      if (act === "restore") return `<span class="pub-act-pill is-rest">↩️ ${escapeHtml(P.kRest)}</span>`;
      return `<span class="pub-act-pill is-edit">✏️ ${escapeHtml(P.kEdit)}</span>`;
    };

    const rowsHtml = filtered.map(ev => `
      <tr>
        <td dir="ltr" class="adm-u-217">${escapeHtml(ev.ts || "")}</td>
        <td class="adm-u-017"><strong>${escapeHtml(ev.user || ev.username || "admin")}</strong></td>
        <td class="adm-u-017">${actBadge(ev.action)}</td>
        <td class="adm-u-218">${escapeHtml((P.sec && P.sec[ev.section]) || ev.section || "")}</td>
        <td class="adm-u-219">${escapeHtml(ev.title || "—")}</td>
        <td class="adm-u-220">${escapeHtml(ev.detail || "")}</td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div class="pub-arch-header">
        <div>
          <h4 class="adm-u-221">${escapeHtml(P.head)} <span dir="ltr">(${allLogs.length})</span></h4>
          <span class="pub-arch-lock-badge">${escapeHtml(P.badge)}</span>
        </div>
        <div class="adm-u-222">
          <span class="adm-perf-pill ${_pubArchCloudStatus === "synced" ? "is-ok" : (_pubArchCloudStatus === "syncing" ? "is-warn" : "")}">${escapeHtml(
            _pubArchCloudStatus === "synced"
              ? (({nb:"☁️ Skysynkronisert",en:"☁️ Cloud Synced",ar:"☁️ متزامن سحابياً",ur:"☁️ کلاؤڈ ہم آہنگ",fa:"☁️ همگام با ابر",ps:"☁️ له ورېځې سره همغږی",so:"☁️ Cloud Synced",tr:"☁️ Bulutla Eşitlendi",ku:"☁️ Bi Ewr re Hevdeng"})[lang] || "☁️ Cloud Synced")
              : (_pubArchCloudStatus === "syncing"
                  ? "⏳ ..."
                  : (({nb:"💾 Lokal",en:"💾 Local",ar:"💾 محلي",ur:"💾 مقامی",fa:"💾 محلی",ps:"💾 محلي",so:"💾 Maxalli",tr:"💾 Yerel",ku:"💾 Herêmî"})[lang] || "💾 Local"))
          )}</span>
          <button type="button" class="btn btn-primary btn-sm" id="pub-arch-sync-cloud">☁️ ${escapeHtml(({nb:"Hent fra skyen",en:"Sync from Cloud",ar:"تحديث من السحابة",ur:"کلاؤڈ سے لائیں",fa:"دریافت از ابر",ps:"له ورېځې تازه کړئ",so:"Ka keen Cloud",tr:"Buluttan Eşitle",ku:"Ji Ewr Bîne"})[lang] || "Sync Cloud")}</button>
          <button type="button" class="btn btn-outline btn-sm" id="pub-arch-test-event">🧪 ${escapeHtml(({nb:"Test logghendelse",en:"Test Log Event",ar:"اختبار تسجيل حدث تجريبي",ur:"تجرباتی اندراج ٹیسٹ",fa:"تست ثبت رویداد آزمایشی",ps:"د ازمایښتي ریکارډ چک",so:"Tijaabi Diiwaangelinta",tr:"Test Kaydı Oluştur",ku:"Tomara Ceribandinê"})[lang] || "Test Event")}</button>
          <button type="button" class="btn btn-outline btn-sm" id="pub-arch-clear-tests" ${allLogs.some(x => x && (String(x.itemId || "").startsWith("test_") || x.detail === "Diagnostic Test")) ? "" : "disabled"}>🧹 ${escapeHtml(({nb:"Slett kun testposter",en:"Delete Test Logs Only",ar:"حذف سجل الاختبارات فقط",ur:"صرف ٹیسٹ اندراجات حذف کریں",fa:"حذف فقط رکوردهای آزمایشی",ps:"یوازې ازمایښتي ریکارډونه حذف کړئ",so:"Tirtir Tijaabooyinka Keliya",tr:"Yalnızca Test Kayıtlarını Sil",ku:"Tenê Tomarên Ceribandinê Jê bibe"})[lang] || "Delete Tests Only")}</button>
          <button type="button" class="btn btn-gold btn-sm" id="pub-arch-export-csv" ${filtered.length ? "" : "disabled"}>${escapeHtml(P.csvBtn)}</button>
          <button type="button" class="btn btn-outline btn-sm" id="pub-arch-print" ${filtered.length ? "" : "disabled"}>${escapeHtml(P.printBtn)}</button>
          <button type="button" class="btn btn-danger btn-sm" id="pub-arch-clear" ${allLogs.length ? "" : "disabled"}>${escapeHtml(P.clearBtn)}</button>
        </div>
      </div>
      <p class="adm-u-223">${escapeHtml(P.desc)}</p>

      <div class="pub-arch-kpis">
        <div class="pub-kpi is-add"><span>➕ ${escapeHtml(P.kAdd)}</span><strong>${cntAdd}</strong></div>
        <div class="pub-kpi is-edit"><span>✏️ ${escapeHtml(P.kEdit)}</span><strong>${cntEdit}</strong></div>
        <div class="pub-kpi is-del"><span>🗑️ ${escapeHtml(P.kDel)}</span><strong>${cntDel}</strong></div>
        <div class="pub-kpi is-rest"><span>↩️ ${escapeHtml(P.kRest)}</span><strong>${cntRest}</strong></div>
      </div>

      <div class="pub-arch-filters">
        <input type="search" id="pub-arch-search" class="form-control adm-search-ignore" value="${escapeHtml(pubArchSearch)}" placeholder="${escapeHtml(P.searchPh)}" />
        <select id="pub-arch-act" class="form-control adm-search-ignore">
          <option value="all" ${pubArchActionFilter === "all" ? "selected" : ""}>${escapeHtml(P.fAllAct)}</option>
          <option value="add" ${pubArchActionFilter === "add" ? "selected" : ""}>➕ ${escapeHtml(P.kAdd)}</option>
          <option value="edit" ${pubArchActionFilter === "edit" ? "selected" : ""}>✏️ ${escapeHtml(P.kEdit)}</option>
          <option value="delete" ${pubArchActionFilter === "delete" ? "selected" : ""}>🗑️ ${escapeHtml(P.kDel)}</option>
          <option value="restore" ${pubArchActionFilter === "restore" ? "selected" : ""}>↩️ ${escapeHtml(P.kRest)}</option>
        </select>
        <select id="pub-arch-sec" class="form-control adm-search-ignore">
          <option value="all" ${pubArchSectionFilter === "all" ? "selected" : ""}>${escapeHtml(P.fAllSec)}</option>
          ${secKeys.map(sk => `<option value="${sk}" ${pubArchSectionFilter === sk ? "selected" : ""}>${escapeHtml((P.sec && P.sec[sk]) || sk)}</option>`).join("")}
        </select>
        <select id="pub-arch-usr" class="form-control adm-search-ignore">
          <option value="all" ${pubArchUserFilter === "all" ? "selected" : ""}>${escapeHtml(P.fAllUsr)}</option>
          ${uniqueUsers.map(u => `<option value="${escapeHtml(u)}" ${pubArchUserFilter === u ? "selected" : ""}>👤 ${escapeHtml(u)}</option>`).join("")}
        </select>
        <input type="date" id="pub-arch-from" class="form-control adm-search-ignore" value="${escapeHtml(pubArchDateFrom)}" aria-label="From date" title="From" dir="ltr" />
        <input type="date" id="pub-arch-to" class="form-control adm-search-ignore" value="${escapeHtml(pubArchDateTo)}" aria-label="To date" title="To" dir="ltr" />
        <button type="button" class="btn btn-outline btn-sm" id="pub-arch-reset" title="Reset" aria-label="Reset">↺</button>
      </div>

      ${filtered.length ? `
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr><th>${escapeHtml(P.colTs)}</th><th>${escapeHtml(P.colUsr)}</th><th>${escapeHtml(P.colAct)}</th><th>${escapeHtml(P.colSec)}</th><th>${escapeHtml(P.colTit)}</th><th>${escapeHtml(P.colDet)}</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>` : `<div class="alert-box alert-info adm-u-224">${escapeHtml(P.empty)}</div>`}
    `;

    const sInp = document.getElementById("pub-arch-search");
    if (sInp) sInp.addEventListener("input", () => {
      pubArchSearch = sInp.value;
      if (window._nksPubSearchTimer) clearTimeout(window._nksPubSearchTimer);
      window._nksPubSearchTimer = setTimeout(() => {
        renderAdmPubArchive();
        const f = document.getElementById("pub-arch-search");
        if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
      }, 180);
    });
    document.getElementById("pub-arch-act")?.addEventListener("change", (e) => { pubArchActionFilter = e.target.value; renderAdmPubArchive(); });
    document.getElementById("pub-arch-sec")?.addEventListener("change", (e) => { pubArchSectionFilter = e.target.value; renderAdmPubArchive(); });
    document.getElementById("pub-arch-usr")?.addEventListener("change", (e) => { pubArchUserFilter = e.target.value; renderAdmPubArchive(); });
    document.getElementById("pub-arch-from")?.addEventListener("change", (e) => { pubArchDateFrom = e.target.value || ""; renderAdmPubArchive(); });
    document.getElementById("pub-arch-to")?.addEventListener("change", (e) => { pubArchDateTo = e.target.value || ""; renderAdmPubArchive(); });
    document.getElementById("pub-arch-reset")?.addEventListener("click", () => { pubArchActionFilter = "all"; pubArchSectionFilter = "all"; pubArchUserFilter = "all"; pubArchSearch = ""; pubArchDateFrom = ""; pubArchDateTo = ""; renderAdmPubArchive(); });

    document.getElementById("pub-arch-export-csv")?.addEventListener("click", () => {
      const headers = [P.colTs, P.colUsr, P.colAct, P.colSec, P.colTit, P.colDet];
      const csvRows = [
        headers.map(h => `"${sanitizeCsvCell(h).replace(/"/g, '""')}"`).join(";"),
        ...filtered.map(ev => [
          ev.ts || "",
          ev.user || ev.username || "admin",
          ev.action || "",
          (P.sec && P.sec[ev.section]) || ev.section || "",
          ev.title || "",
          ev.detail || ""
        ].map(v => `"${sanitizeCsvCell(String(v)).replace(/"/g, '""')}"`).join(";"))
      ];
      const toWesternCsv = (s) => String(s || "").replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660)).replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0));
      const blob = new Blob(["\uFEFF" + toWesternCsv(csvRows.join("\r\n"))], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `nks-publications-archive-${getHarstadTodayISO()}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    });

    document.getElementById("pub-arch-print")?.addEventListener("click", () => {
      const pr = document.getElementById("print-root");
      if (!pr) return;
      const isRtl = isRtlCode(lang);
      const pubTable = `
        <table>
          <thead>
            <tr>
              <th>${escapeHtml(P.colTs)}</th>
              <th>${escapeHtml(P.colUsr)}</th>
              <th>${escapeHtml(P.colAct)}</th>
              <th>${escapeHtml(P.colSec)}</th>
              <th>${escapeHtml(P.colTit)}</th>
              <th>${escapeHtml(P.colDet)}</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(ev => `
              <tr>
                <td class="adm-u-017" dir="ltr">${escapeHtml(ev.ts || "")}</td>
                <td>${escapeHtml(ev.user || ev.username || "admin")}</td>
                <td>${escapeHtml(ev.action || "")}</td>
                <td>${escapeHtml((P.sec && P.sec[ev.section]) || ev.section || "")}</td>
                <td class="adm-u-038">${escapeHtml(ev.title || "")}</td>
                <td>${escapeHtml(ev.detail || "")}</td>
              </tr>`).join("")}
          </tbody>
        </table>`;
      const pubHtml = (typeof window.NKS_BUILD_PRINT_LAYOUT === "function")
        ? window.NKS_BUILD_PRINT_LAYOUT({
            title: P.head,
            subtitle: `Nor Kultursenter • ${getHarstadTodayISO()} (${filtered.length})`,
            bodyHtml: pubTable,
            directUrl: "https://norkultursenter.no/",
            isRtl
          })
        : pubTable;
      if (typeof window.NKS_PRINT_OR_PDF === "function") {
        window.NKS_PRINT_OR_PDF(pubHtml, "NKS-Publication-Archive.pdf", P.head || "Publication Archive", { directUrl: "https://norkultursenter.no/" });
      } else {
        pr.innerHTML = pubHtml;
        window.print();
      }
    });

    const pullCloudAudit = async (manualTrigger) => {
      if (!window.NKS_FIREBASE || typeof window.NKS_FIREBASE.fetchPubAuditCloud !== "function") return;
      _pubArchCloudStatus = "syncing";
      if (manualTrigger) renderAdmPubArchive();
      const res = await window.NKS_FIREBASE.fetchPubAuditCloud(500);
      if (res && res.ok) {
        _pubArchCloudStatus = "synced";
        _pubArchCloudSynced = true;
        mergeCloudPubAuditItems(res.items || []);
        renderAdmPubArchive();
      } else {
        _pubArchCloudStatus = "local";
        if (manualTrigger) {
          toast("⚠️ Firestore rule needed for nks_pub_audit (backend-templates/firestore-pub-audit-snippet.rules)", "warn");
          renderAdmPubArchive();
        }
      }
    };

    document.getElementById("pub-arch-sync-cloud")?.addEventListener("click", () => pullCloudAudit(true));

    document.getElementById("pub-arch-test-event")?.addEventListener("click", async () => {
      const testId = "test_" + Date.now().toString(36);
      const testTitleMap = {
        nb: "[TEST] Verifisering av lokal & sky-logg",
        en: "[TEST] Local & Cloud Audit Verification",
        ar: "[تجريبي] اختبار سلامة الأرشفة المحلية والسحابية",
        ur: "[ٹیسٹ] مقامی اور کلاؤڈ آرکائیو جانچ",
        fa: "[آزمایشی] بررسی سلامت بایگانی محلی و ابری",
        ps: "[ازمایښتي] د محلي او سحابي آرشیف چک",
        so: "[TIJAABO] Xaqiijinta Diiwaanka",
        tr: "[TEST] Yerel & Bulut Arşiv Doğrulaması",
        ku: "[CERIBANDIN] Piştrastkirina Arşîvê"
      };
      const pushed = await logPublicationEvent("add", "news", testTitleMap[lang] || testTitleMap.nb, testId, "Diagnostic Test");
      if (pushed) {
        _pubArchCloudStatus = "synced";
        toast(lang === "ar" ? "✅ تم التسجيل بنجاح محلياً وفي سحابة Firestore (nks_pub_audit)!" : "✅ Logged locally AND synced to Firestore (nks_pub_audit)!", "success");
      } else {
        toast(lang === "ar" ? "💾 تم التسجيل محلياً — تأكد من نشر قاعدة nks_pub_audit في Firestore للمزامنة السحابية." : "💾 Logged locally — publish nks_pub_audit rule in Firestore for cloud sync.", "warn");
      }
      renderAdmPubArchive();
    });

    if (!_pubArchCloudSynced && window.NKS_FIREBASE && typeof window.NKS_FIREBASE.fetchPubAuditCloud === "function") {
      _pubArchCloudSynced = true;
      pullCloudAudit(false);
    }

    document.getElementById("pub-arch-clear-tests")?.addEventListener("click", async () => {
      const isTestEv = (ev) => Boolean(ev && (String(ev.itemId || "").startsWith("test_") || ev.detail === "Diagnostic Test"));
      const curList = Array.isArray(STORE.publicationsAuditLog) ? STORE.publicationsAuditLog : [];
      const testIds = curList.filter(isTestEv).map(ev => ev.id).filter(Boolean);
      if (!testIds.length) return;
      STORE.publicationsAuditLog = curList.filter(ev => !isTestEv(ev));
      saveStore(true);
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.deletePubAuditByIdsCloud === "function") {
        await window.NKS_FIREBASE.deletePubAuditByIdsCloud(testIds);
      }
      const okMap = {
        nb: `🧹 Slettet ${testIds.length} testpost(er) — ekte publikasjonslogg er urørt!`,
        en: `🧹 Removed ${testIds.length} test entry(ies) — real publication history preserved!`,
        ar: `🧹 تم حذف ${testIds.length} سجل تجريبي مع الإبقاء على سجل المنشورات الحقيقي كاملاً!`,
        ur: `🧹 ${testIds.length} ٹیسٹ اندراجات حذف کر دیے گئے — اصل ریکارڈ محفوظ ہے!`,
        fa: `🧹 ${testIds.length} رکورد آزمایشی حذف شد — سوابق واقعی حفظ شدند!`,
        ps: `🧹 ${testIds.length} ازمایښتي ریکارډونه حذف شول — اصلي آرشیف خوندي دی!`,
        so: `🧹 Waxaa la tirtiray ${testIds.length} tijaabo — taariikhda dhabta ahi way badbaadday!`,
        tr: `🧹 ${testIds.length} test kaydı temizlendi — gerçek yayın geçmişi korundu!`,
        ku: `🧹 ${testIds.length} tomara ceribandinê hatin jêbirin — tomara rastîn parastî ye!`
      };
      toast(okMap[lang] || okMap.nb, "success");
      renderAdmPubArchive();
    });

    document.getElementById("pub-arch-clear")?.addEventListener("click", async () => {
      if (!confirm(P.clearConfirm)) return;
      STORE.publicationsAuditLog = [];
      saveStore(true);
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.clearPubAuditCloud === "function") {
        await window.NKS_FIREBASE.clearPubAuditCloud();
      }
      renderAdmPubArchive();
    });
  }


  window.__NKS_ADM_MODS = window.__NKS_ADM_MODS || {};

  // =========================================================================
  // 14E. SUPER-ADMIN-ONLY DETAILED VISITOR & SECTION ANALYTICS (adm-stats — v11.69)
  // =========================================================================
  let _statsCloudCache = null;
  let _statsSelectedPeriod = "summary"; // "summary" | "m_YYYY-MM"
  let _statsActiveSubTab = "sections";  // "sections" | "details" | "topics" | "audience"
  let _statsEncLoadedOnce = false;
  const STATS_UI_9 = {"nb": {"head": "📊 Besøksstatistikk & mest sette seksjoner", "sub": "100 % personvernvennlig (GDPR — ingen informasjonskapsler, ingen IP-lagring, og ekskluderer admin-økter automatisk). Kun synlig for hovedadmin.", "periodAll": "🌐 Totalt (hele perioden)", "periodMonth": "📅 Måned", "btnRefresh": "↻ Oppdater", "btnPrint": "🖨️ Skriv ut A4", "btnCsv": "⬇️ Eksporter CSV", "btnReset": "🗑️ Nullstill statistikk", "resetConfirm": "Er du sikker på at du vil nullstille all lagret besøksstatistikk i skyen? Dette kan ikke angres.", "resetOk": "✅ Besøksstatistikk ble nullstilt.", "kpiToday": "Besøk i dag", "kpiMonth": "Besøk denne måneden", "kpiTotal": "Totalt antall besøk", "kpiMobile": "Andel mobil", "secHead": "🏆 Mest sette seksjoner & sider", "colRank": "#", "colSec": "Seksjon / Side", "colViews": "Visninger", "colShare": "Andel", "langHead": "🌍 Språkfordeling (9 språk)", "devHead": "📱 Enheter (Mobil vs. Datamaskin)", "devMob": "📱 Mobil / Nettbrett", "devDesk": "💻 Datamaskin", "dailyHead": "📈 Daglige besøk i valgt måned", "empty": "Ingen besøksdata registrert ennå for denne perioden. Data samles inn automatisk så snart nye besøkende åpner nettstedet.", "loading": "⏳ Henter statistikk fra skyen...", "rulesWarnHead": "⚠️ Regler for «nks_stats» er ikke publisert i Firebase ennå", "rulesWarnBody": "For å aktivere besøkstelleren sikkert, åpne Firebase Console → Firestore Database → Rules, lim inn den oppdaterte filen backend-templates/firestore.rules og klikk Publish.", "signInWarn": "⚠️ Logg inn med Firebase Super-Admin (e-post) for å lese skystatistikk.", "updatedLbl": "Sist oppdatert", "vsPrevMo": "mot forrige måned", "firstMonth": "Første registrerte måned", "topEncHead": "📚 Topp 10 mest leste emner i leksikonet", "topEncHint": "Hjelper styret og imamen å velge temaer til fredagspreken og foredrag ut fra hva menigheten faktisk leser mest.", "colTopic": "Emne i leksikonet", "colReads": "Lesinger", "topEncEmpty": "Ingen leste leksikonemner registrert ennå for denne perioden.", "openCardBtn": "📖 Åpne", "wkHead": "📅 Besøk etter ukedag (toppdag)", "wkPeak": "Mest aktiv dag", "wkDays": ["Søn", "Man", "Tir", "Ons", "Tor", "Fre", "Lør"], "tabSections": "🏆 Alle seksjoner", "tabDetails": "🧭 Inni seksjonene (Harstad, Vedtekter, Tjenester)", "tabTopics": "📚 Topp 10 leksikon", "tabAudience": "📅 Språk, enheter & toppdager", "execLead": "📌 Hurtigsammendrag:", "execTopSec": "Mest brukt", "execTopHg": "Harstad-guiden", "execTopTopic": "Mest lest emne", "grpHarstad": "🧭 Inni Harstad-guiden (9 faner)", "grpBylaws": "⚖️ Inni Vedtekter (kapitler & filtre)", "grpEnc": "📚 Inni Leksikon & Interaktive guider", "grpServices": "🕌 Inni Moské, Zakat, Tilbud, Donasjon & Kontakt", "subEmpty": "Ingen detaljklikk registrert i denne gruppen ennå."}, "en": {"head": "📊 Visitor Counter & Most Viewed Sections", "sub": "100% GDPR-compliant (zero tracking cookies, zero IP storage, automatically excludes admin sessions). Strictly visible to primary admin only.", "periodAll": "🌐 All-Time Total", "periodMonth": "📅 Month", "btnRefresh": "↻ Refresh", "btnPrint": "🖨️ Print A4", "btnCsv": "⬇️ Export CSV", "btnReset": "🗑️ Reset Stats", "resetConfirm": "Are you sure you want to reset all cloud visitor statistics? This cannot be undone.", "resetOk": "✅ Visitor statistics cleared.", "kpiToday": "Visits Today", "kpiMonth": "This Month", "kpiTotal": "All-Time Visits", "kpiMobile": "Mobile Share", "secHead": "🏆 Most Viewed Sections & Pages", "colRank": "#", "colSec": "Section / Page", "colViews": "Views", "colShare": "Share", "langHead": "🌍 Language Breakdown (9 Languages)", "devHead": "📱 Devices (Mobile vs. Desktop)", "devMob": "📱 Mobile / Tablet", "devDesk": "💻 Desktop", "dailyHead": "📈 Daily Visits in Selected Month", "empty": "No visitor data recorded yet for this period. Anonymous counts are collected automatically as visitors browse the site.", "loading": "⏳ Loading cloud visitor statistics...", "rulesWarnHead": "⚠️ Firestore rule for «nks_stats» is not published yet", "rulesWarnBody": "To activate visitor tracking securely, open Firebase Console → Firestore Database → Rules, paste the updated backend-templates/firestore.rules file, and click Publish.", "signInWarn": "⚠️ Please sign in with Firebase Super-Admin to view cloud statistics.", "updatedLbl": "Last updated", "vsPrevMo": "vs. last month", "firstMonth": "First tracked month", "topEncHead": "📚 Top 10 Most Read Encyclopedia Topics", "topEncHint": "Helps the board and imam pick lecture & Jumuah Khutbah topics based on what the community reads most.", "colTopic": "Encyclopedia Topic", "colReads": "Reads", "topEncEmpty": "No encyclopedia topic reads recorded yet for this period.", "openCardBtn": "📖 Open", "wkHead": "📅 Visits by Day of Week (Peak Day)", "wkPeak": "Busiest day", "wkDays": ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], "tabSections": "🏆 All Site Sections", "tabDetails": "🧭 Inside Sections (Harstad, Bylaws, Services)", "tabTopics": "📚 Top 10 Encyclopedia", "tabAudience": "📅 Languages, Devices & Peak Days", "execLead": "📌 Executive Highlight:", "execTopSec": "Top section", "execTopHg": "Top Harstad Guide", "execTopTopic": "Top topic", "grpHarstad": "🧭 Inside Harstad Life Guide (9 Tabs)", "grpBylaws": "⚖️ Inside Official Bylaws (Chapters & Filters)", "grpEnc": "📚 Inside Encyclopedia & Interactive Guides", "grpServices": "🕌 Inside Mosque, Zakat, Deals, Donate & Contact", "subEmpty": "No detailed sub-section clicks recorded in this group yet."}, "ar": {"head": "📊 عداد الزيارات وأكثر الأقسام مشاهدةً", "sub": "متوافق 100% مع الخصوصية (GDPR — بلا كوكيز تتبّع وبلا حفظ لعناوين IP، ويستبعد تصفّحك كـ admin تلقائياً). يظهر حصراً للمدير الرئيسي (admin) فقط.", "periodAll": "🌐 الإجمالي التراكمي (كل الفترات)", "periodMonth": "📅 شهر", "btnRefresh": "↻ تحديث", "btnPrint": "🖨️ طباعة تقرير A4", "btnCsv": "⬇️ تصدير CSV", "btnReset": "🗑️ تصفير العداد", "resetConfirm": "هل أنت متأكد من تصفير جميع إحصائيات الزيارات المحفوظة في السحابة؟ لا يمكن التراجع عن هذه العملية.", "resetOk": "✅ تم تصفير إحصائيات الزيارات بنجاح.", "kpiToday": "زيارات اليوم", "kpiMonth": "زيارات هذا الشهر", "kpiTotal": "إجمالي الزيارات", "kpiMobile": "نسبة الهواتف", "secHead": "🏆 أكثر الأقسام والنوافذ مشاهدةً", "colRank": "#", "colSec": "القسم / الصفحة", "colViews": "المشاهدات", "colShare": "النسبة", "langHead": "🌍 توزيع اللغات التسع", "devHead": "📱 نوع الجهاز (هاتف مقابل حاسوب)", "devMob": "📱 هاتف / لوحي", "devDesk": "💻 حاسوب", "dailyHead": "📈 الزيارات اليومية خلال الشهر المختار", "empty": "لا توجد بيانات زيارات مسجّلة لهذه الفترة بعد؛ تُجمَع الأرقام تلقائياً بمجرد تصفّح الزوار للموقع.", "loading": "⏳ جارٍ تحميل الإحصائيات من السحابة...", "rulesWarnHead": "⚠️ لم تُنشَر قواعد «nks_stats» في Firebase بعد", "rulesWarnBody": "لتفعيل عداد الزيارات بأمان، افتح Firebase Console ← Firestore Database ← Rules، والصق محتوى الملف المحدَّث backend-templates/firestore.rules ثم اضغط Publish.", "signInWarn": "⚠️ يرجى تسجيل الدخول بحساب Firebase Super-Admin لعرض الإحصائيات السحابية.", "updatedLbl": "آخر تحديث", "vsPrevMo": "مقارنة بالشهر الماضي", "firstMonth": "أول شهر مسجَّل", "topEncHead": "📚 أكثر 10 مواضيع قراءةً في الموسوعة الإسلامية", "topEncHint": "يساعد مجلس الإدارة والإمام على معرفة أكثر القضايا والأحكام التي يهتم بها زوار هارستاد لتخصيص خطب جمعة ومحاضرات لها.", "colTopic": "موضوع الموسوعة", "colReads": "مرات القراءة", "topEncEmpty": "لم تُسجَّل قراءات لبطاقات الموسوعة في هذه الفترة بعد.", "openCardBtn": "📖 فتح البطاقة", "wkHead": "📅 أوقات الذروة الأسبوعية (أيام الأسبوع الأكثر زيارةً)", "wkPeak": "يوم الذروة", "wkDays": ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], "tabSections": "🏆 أقسام الموقع (الكل)", "tabDetails": "🧭 تفاصيل الأقسام (هارستاد، النظام الأساسي، الخدمات)", "tabTopics": "📚 أعلى 10 مواضيع بالموسوعة", "tabAudience": "📅 اللغات، الأجهزة وأوقات الذروة", "execLead": "📌 الخلاصة السريعة:", "execTopSec": "الأكثر زيارةً", "execTopHg": "دليل هارستاد", "execTopTopic": "أكثر موضوع", "grpHarstad": "🧭 داخل دليل الحياة في هارستاد (9 أقسام)", "grpBylaws": "⚖️ داخل النظام الأساسي (الفصول والتصنيفات)", "grpEnc": "📚 داخل الموسوعة الإسلامية والأدلة التفاعلية", "grpServices": "🕌 داخل المسجد، الزكاة، العروض، التبرع، عن المركز والتواصل", "subEmpty": "لم تُسجَّل زيارات فرعية داخل هذه المجموعة بعد."}, "so": {"head": "📊 Tirada Booqdayaasha & Qaybaha Ugu Badan", "sub": "100% waafaqsan GDPR (cookies ma leh, IP lama kaydiyo, booqashada admin waa laga reebay). Waxaa arka oo keliya admin.", "periodAll": "🌐 Wadarta Guud", "periodMonth": "📅 Bisha", "btnRefresh": "↻ Cusboonaysii", "btnPrint": "🖨️ Daabac A4", "btnCsv": "⬇️ Dhoofi CSV", "btnReset": "🗑️ Eber ka dhig", "resetConfirm": "Ma hubtaa inaad tirtirto dhammaan tirakoobka booqdayaasha?", "resetOk": "✅ Tirakoobka waa la tirtiray.", "kpiToday": "Maanta", "kpiMonth": "Bishan", "kpiTotal": "Wadarta Guud", "kpiMobile": "Mobilka", "secHead": "🏆 Qaybaha Ugu Badan ee la Daawaday", "colRank": "#", "colSec": "Qaybta", "colViews": "Daawashada", "colShare": "Saamiga", "langHead": "🌍 Luqadaha (9 Luqadood)", "devHead": "📱 Qalabka (Mobil vs. Kombiyuutar)", "devMob": "📱 Mobil", "devDesk": "💻 Kombiyuutar", "dailyHead": "📈 Booqashada Maalinlaha ah", "empty": "Weli xog booqasho lama diiwaangelin.", "loading": "⏳ Soo dejinaya tirakoobka...", "rulesWarnHead": "⚠️ Xeerka «nks_stats» weli lagama daabicin Firebase", "rulesWarnBody": "Furo Firebase Console → Firestore Database → Rules oo ku dheji backend-templates/firestore.rules kadibna riix Publish.", "signInWarn": "⚠️ Fadlan ku gal Firebase Super-Admin si aad u aragto tirakoobka.", "updatedLbl": "Cusboonaysiintii u dambeysay", "vsPrevMo": "marka la barbardhigo bishii hore", "firstMonth": "Bishii u horreysay", "topEncHead": "📚 10-ka Mawduuc ee Ugu Akhriska Badan Qaamuuska", "topEncHint": "Waxay ka caawisaa guddiga iyo imaamka doorashada mawduucyada khudbadda Jimcaha.", "colTopic": "Mawduuca Qaamuuska", "colReads": "Akhris", "topEncEmpty": "Weli lama diiwaangelin akhriska mawduucyada qaamuuska.", "openCardBtn": "📖 Fur", "wkHead": "📅 Booqashada Maalmaha Toddobaadka", "wkPeak": "Maalinta ugu mashquulka badan", "wkDays": ["Axad", "Isn", "Tal", "Arb", "Kha", "Jim", "Sab"], "tabSections": "🏆 Dhammaan Qaybaha", "tabDetails": "🧭 Gudaha Qaybaha (Harstad, Xeerka, Adeegyada)", "tabTopics": "📚 10-ka Qaamuuska", "tabAudience": "📅 Luqadaha, Qalabka & Maalmaha", "execLead": "📌 Soo koobid:", "execTopSec": "Ugu badan", "execTopHg": "Hagaha Harstad", "execTopTopic": "Mawduuca 1aad", "grpHarstad": "🧭 Gudaha Hagaha Harstad (9 qaybood)", "grpBylaws": "⚖️ Gudaha Xeer-hoosaadka", "grpEnc": "📚 Gudaha Qaamuuska & Hagayaasha", "grpServices": "🕌 Gudaha Masaajidka, Zakaada, Qiimo-dhimista & Xiriirka", "subEmpty": "Weli wax faahfaahin ah lagama diiwaangelin kooxdan."}, "tr": {"head": "📊 Ziyaretçi Sayacı ve En Çok Görüntülenen Bölümler", "sub": "%100 GDPR uyumlu (çerez ve IP kaydı yok, admin oturumları hariç tutulur). Yalnızca ana yöneticiye (admin) görünür.", "periodAll": "🌐 Tüm Zamanlar", "periodMonth": "📅 Ay", "btnRefresh": "↻ Yenile", "btnPrint": "🖨️ A4 Yazdır", "btnCsv": "⬇️ CSV Dışa Aktar", "btnReset": "🗑️ İstatistikleri Sıfırla", "resetConfirm": "Buluttaki tüm ziyaretçi istatistiklerini sıfırlamak istediğinize emin misiniz?", "resetOk": "✅ Ziyaretçi istatistikleri sıfırlandı.", "kpiToday": "Bugünkü Ziyaret", "kpiMonth": "Bu Ay", "kpiTotal": "Toplam Ziyaret", "kpiMobile": "Mobil Oranı", "secHead": "🏆 En Çok Görüntülenen Bölümler", "colRank": "#", "colSec": "Bölüm / Sayfa", "colViews": "Görüntüleme", "colShare": "Oran", "langHead": "🌍 Dil Dağılımı (9 Dil)", "devHead": "📱 Cihazlar (Mobil / Bilgisayar)", "devMob": "📱 Mobil / Tablet", "devDesk": "💻 Bilgisayar", "dailyHead": "📈 Seçili Aydaki Günlük Ziyaretler", "empty": "Bu dönem için henüz ziyaret verisi kaydedilmedi.", "loading": "⏳ İstatistikler yükleniyor...", "rulesWarnHead": "⚠️ «nks_stats» kuralı henüz Firebase'de yayınlanmadı", "rulesWarnBody": "Firebase Console → Firestore Database → Rules bölümüne güncel backend-templates/firestore.rules dosyasını yapıştırıp Publish'e tıklayın.", "signInWarn": "⚠️ Bulut istatistiklerini görmek için Firebase Super-Admin ile giriş yapın.", "updatedLbl": "Son güncelleme", "vsPrevMo": "geçen aya göre", "firstMonth": "İlk kayıtlı ay", "topEncHead": "📚 Ansiklopedide En Çok Okunan İlk 10 Konu", "topEncHint": "Yönetimin ve imamın cuma hutbesi ve sohbet konularını cemaatin en çok ilgi gösterdiği başlıklara göre seçmesine yardımcı olur.", "colTopic": "Ansiklopedi Konusu", "colReads": "Okuma", "topEncEmpty": "Bu dönem için henüz ansiklopedi konu okuması kaydedilmedi.", "openCardBtn": "📖 Aç", "wkHead": "📅 Haftanın Günlerine Göre Ziyaretler", "wkPeak": "En yoğun gün", "wkDays": ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"], "tabSections": "🏆 Tüm Site Bölümleri", "tabDetails": "🧭 Bölüm İçi Detaylar (Harstad, Tüzük, Hizmetler)", "tabTopics": "📚 İlk 10 Ansiklopedi", "tabAudience": "📅 Diller, Cihazlar & Zirve Günler", "execLead": "📌 Hızlı Özet:", "execTopSec": "En çok ziyaret", "execTopHg": "Harstad Rehberi", "execTopTopic": "En çok okunan", "grpHarstad": "🧭 Harstad Yaşam Rehberi İçi (9 Sekme)", "grpBylaws": "⚖️ Resmi Tüzük İçi (Bölümler & Filtreler)", "grpEnc": "📚 Ansiklopedi ve Etkileşimli Rehberler İçi", "grpServices": "🕌 Cami, Zekat, Fırsatlar, Bağış & İletişim İçi", "subEmpty": "Bu grupta henüz alt bölüm tıklaması kaydedilmedi."}, "ku": {"head": "📊 Hejmartina Serdêran û Beşên Herî Zêde", "sub": "%100 li gorî GDPR (bê cookie û bê IP, serdana admin nayê hejmartin). Tenê ji bo admin xuya ye.", "periodAll": "🌐 Tevahî (Hemû dem)", "periodMonth": "📅 Meh", "btnRefresh": "↻ Nû bike", "btnPrint": "🖨️ Çap bike A4", "btnCsv": "⬇️ CSV Derxe", "btnReset": "🗑️ Sifir bike", "resetConfirm": "Tu piştrast î ku dixwazî hemû amarên serdêran jê bibî?", "resetOk": "✅ Amarên serdêran hatin sifirkirin.", "kpiToday": "Serdanên Îro", "kpiMonth": "Vê Mehê", "kpiTotal": "Tevahiya Serdanan", "kpiMobile": "Rêjeya Mobîlê", "secHead": "🏆 Beşên Herî Zêde Hatine Dîtin", "colRank": "#", "colSec": "Beş / Rûpel", "colViews": "Dîtin", "colShare": "Rêje", "langHead": "🌍 Belavbûna Zimanan (9 Ziman)", "devHead": "📱 Amûr (Mobîl / Kompîtur)", "devMob": "📱 Mobîl / Tablet", "devDesk": "💻 Kompîtur", "dailyHead": "📈 Serdanên Rojane yên Mehê", "empty": "Hêj daneyên serdanan nehatine tomarkirin.", "loading": "⏳ Amar tên barkirin...", "rulesWarnHead": "⚠️ Rêzika «nks_stats» hêj li Firebase nehatiye weşandin", "rulesWarnBody": "Firebase Console → Firestore Database → Rules veke, backend-templates/firestore.rules lê bike û Publish bitikîne.", "signInWarn": "⚠️ Ji bo dîtina amaran bi Firebase Super-Admin têkeve.", "updatedLbl": "Nûkirina dawî", "vsPrevMo": "li gorî meha borî", "firstMonth": "Meha yekem a tomarkirî", "topEncHead": "📚 10 Mijarên Herî Zêde Xwendî di Ansîklopediyê de", "topEncHint": "Alîkariya rêveberî û îmam dike ku mijarên xutbeya înê û semîneran li gorî meraqa civakê hilbijêrin.", "colTopic": "Mijara Ansîklopediyê", "colReads": "Xwendin", "topEncEmpty": "Hêj xwendina mijarên ansîklopediyê ji bo vê demê nehatiye tomarkirin.", "openCardBtn": "📖 Veke", "wkHead": "📅 Serdan li gorî Rojên Hefteyê", "wkPeak": "Roja herî çalak", "wkDays": ["Yek", "Duş", "Sêş", "Çar", "Pên", "În", "Şem"], "tabSections": "🏆 Hemû Beşên Malperê", "tabDetails": "🧭 Hûrguliyên Beşan (Harstad, Rêzikname, Xizmet)", "tabTopics": "📚 10 Mijarên Ansîklopediyê", "tabAudience": "📅 Ziman, Amûr & Rojên Zirweyê", "execLead": "📌 Kurteya Bilez:", "execTopSec": "Beşa herî zêde", "execTopHg": "Rêbera Harstadê", "execTopTopic": "Mijara herî zêde", "grpHarstad": "🧭 Di nav Rêbera Harstadê de (9 Beş)", "grpBylaws": "⚖️ Di nav Rêziknameya Fermî de", "grpEnc": "📚 Di nav Ansîklopedî û Rêberên Înteraktîf de", "grpServices": "🕌 Di nav Mizgeft, Zekat, Erzanî, Bexş & Têkiliyê de", "subEmpty": "Di vê komê de hêj tu serdana binbeşan nehatiye tomarkirin."}, "ur": {"head": "📊 وزٹرز کاؤنٹر اور سب سے زیادہ دیکھے جانے والے حصے", "sub": "100% GDPR کے مطابق (کوئی ٹریکنگ کوکیز یا IP محفوظ نہیں، ایڈمن وزٹس خودکار طور پر خارج)۔ صرف مرکزی admin کے لیے۔", "periodAll": "🌐 مجموعی (تمام مدت)", "periodMonth": "📅 مہینہ", "btnRefresh": "↻ ریفریش", "btnPrint": "🖨️ A4 پرنٹ", "btnCsv": "⬇️ CSV ایکسپورٹ", "btnReset": "🗑️ اعداد و شمار ری سیٹ", "resetConfirm": "کیا آپ واقعی تمام کلاؤڈ وزٹر اعداد و شمار صاف کرنا چاہتے ہیں؟", "resetOk": "✅ اعداد و شمار صاف کر دیے گئے۔", "kpiToday": "آج کے وزٹس", "kpiMonth": "اس ماہ کے وزٹس", "kpiTotal": "مجموعی وزٹس", "kpiMobile": "موبائل تناسب", "secHead": "🏆 سب سے زیادہ دیکھے جانے والے حصے", "colRank": "#", "colSec": "سیکشن / صفحہ", "colViews": "مشاہدات", "colShare": "تناسب", "langHead": "🌍 9 زبانوں کی تقسیم", "devHead": "📱 ڈیوائس (موبائل بمقابلہ کمپیوٹر)", "devMob": "📱 موبائل / ٹیبلیٹ", "devDesk": "💻 کمپیوٹر", "dailyHead": "📈 منتخب ماہ کے یومیہ وزٹس", "empty": "اس مدت کے لیے ابھی کوئی ڈیٹا ریکارڈ نہیں ہوا۔", "loading": "⏳ کلاؤڈ سے اعداد و شمار لوڈ ہو رہے ہیں...", "rulesWarnHead": "⚠️ Firebase میں «nks_stats» کے اصول ابھی شائع نہیں ہوئے", "rulesWarnBody": "Firebase Console ← Firestore Database ← Rules کھولیں، نیا backend-templates/firestore.rules پیسٹ کریں اور Publish پر کلک کریں۔", "signInWarn": "⚠️ اعداد و شمار دیکھنے کے لیے Firebase Super-Admin سے لاگ ان کریں۔", "updatedLbl": "آخری اپ ڈیٹ", "vsPrevMo": "گزشتہ ماہ کے مقابلے میں", "firstMonth": "پہلا ریکارڈ شدہ مہینہ", "topEncHead": "📚 انسائیکلوپیڈیا کے سب سے زیادہ پڑھے جانے والے 10 موضوعات", "topEncHint": "انتظامیہ اور امام کو جمعہ کے خطبات اور لیکچرز کے لیے کمیونٹی کی دلچسپی کے موضوعات منتخب کرنے میں مدد دیتا ہے۔", "colTopic": "انسائیکلوپیڈیا موضوع", "colReads": "مطالعہ", "topEncEmpty": "اس مدت میں ابھی تک کسی موضوع کا مطالعہ ریکارڈ نہیں ہوا۔", "openCardBtn": "📖 کھولیں", "wkHead": "📅 ہفتے کے دنوں کے لحاظ سے وزٹس", "wkPeak": "سب سے مصروف دن", "wkDays": ["اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ", "ہفتہ"], "tabSections": "🏆 سائٹ کے تمام حصے", "tabDetails": "🧭 حصوں کی تفصیلات (ہارسٹاڈ، آئین، خدمات)", "tabTopics": "📚 ٹاپ 10 انسائیکلوپیڈیا", "tabAudience": "📅 زبانیں، ڈیوائسز اور مصروف دن", "execLead": "📌 فوری خلاصہ:", "execTopSec": "سب سے مقبول حصہ", "execTopHg": "ہارسٹاڈ گائیڈ", "execTopTopic": "مقبول ترین موضوع", "grpHarstad": "🧭 ہارسٹاڈ لائف گائیڈ کے اندر (9 ٹیبز)", "grpBylaws": "⚖️ باضابطہ آئین کے اندر (ابواب)", "grpEnc": "📚 انسائیکلوپیڈیا اور انٹرایکٹو گائیڈز کے اندر", "grpServices": "🕌 مسجد، زکوٰۃ، آفرز، عطیات اور رابطہ کے اندر", "subEmpty": "اس گروپ میں ابھی کوئی ذیلی کلک ریکارڈ نہیں ہوا۔"}, "fa": {"head": "📊 شمارنده بازدید و پربازدیدترین بخش‌ها", "sub": "۱۰۰٪ منطبق با GDPR (بدون کوکی ردیابی و بدون ذخیره IP، با حذف خودکار بازدیدهای ادمین). فقط برای مدیر اصلی (admin) قابل مشاهده است.", "periodAll": "🌐 مجموع کل (همه دوره‌ها)", "periodMonth": "📅 ماه", "btnRefresh": "↻ بروزرسانی", "btnPrint": "🖨️ چاپ گزارش A4", "btnCsv": "⬇️ خروجی CSV", "btnReset": "🗑️ صفر کردن آمار", "resetConfirm": "آیا مطمئن هستید که می‌خواهید تمام آمار بازدیدهای ابری را پاک کنید؟", "resetOk": "✅ آمار بازدیدها با موفقیت صفر شد.", "kpiToday": "بازدید امروز", "kpiMonth": "بازدید این ماه", "kpiTotal": "کل بازدیدها", "kpiMobile": "سهم موبایل", "secHead": "🏆 پربازدیدترین بخش‌ها و صفحات", "colRank": "#", "colSec": "بخش / صفحه", "colViews": "بازدید", "colShare": "درصد", "langHead": "🌍 توزیع ۹ زبان", "devHead": "📱 نوع دستگاه (موبایل / کامپیوتر)", "devMob": "📱 موبایل / تبلت", "devDesk": "💻 کامپیوتر", "dailyHead": "📈 بازدیدهای روزانه ماه انتخاب‌شده", "empty": "هنوز داده‌ای برای این دوره ثبت نشده است.", "loading": "⏳ در حال دریافت آمار از فضای ابری...", "rulesWarnHead": "⚠️ قوانین «nks_stats» هنوز در Firebase منتشر نشده است", "rulesWarnBody": "در Firebase Console ← Firestore Database ← Rules فایل به‌روزشده backend-templates/firestore.rules را جایگذاری و Publish کنید.", "signInWarn": "⚠️ برای مشاهده آمار ابری با حساب Firebase Super-Admin وارد شوید.", "updatedLbl": "آخرین بروزرسانی", "vsPrevMo": "نسبت به ماه گذشته", "firstMonth": "نخستین ماه ثبت‌شده", "topEncHead": "📚 ۱۰ موضوع پربازدید دانشنامه اسلامی", "topEncHint": "به هیئت‌مدیره و امام کمک می‌کند موضوعات خطبه جمعه و سخنرانی‌ها را بر اساس نیاز واقعی جامعه انتخاب کنند.", "colTopic": "موضوع دانشنامه", "colReads": "تعداد مطالعه", "topEncEmpty": "هنوز مطالعه‌ای برای موضوعات دانشنامه در این دوره ثبت نشده است.", "openCardBtn": "📖 باز کردن", "wkHead": "📅 ساعات اوج هفتگی (پربازدیدترین روزهای هفته)", "wkPeak": "پربازدیدترین روز", "wkDays": ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه", "جمعه", "شنبه"], "tabSections": "🏆 همه بخش‌های سایت", "tabDetails": "🧭 جزئیات داخل بخش‌ها (هارستاد، اساسنامه، خدمات)", "tabTopics": "📚 ۱۰ موضوع برتر دانشنامه", "tabAudience": "📅 زبان‌ها، دستگاه‌ها و روزهای اوج", "execLead": "📌 خلاصه سریع:", "execTopSec": "پربازدیدترین بخش", "execTopHg": "راهنمای هارستاد", "execTopTopic": "پربازدیدترین موضوع", "grpHarstad": "🧭 داخل راهنمای زندگی در هارستاد (۹ بخش)", "grpBylaws": "⚖️ داخل اساسنامه رسمی (فصل‌ها)", "grpEnc": "📚 داخل دانشنامه اسلامی و راهنماهای تعاملی", "grpServices": "🕌 داخل مسجد، زکات، تخفیف‌ها، کمک و تماس", "subEmpty": "هنوز بازدیدی برای زیربخش‌های این گروه ثبت نشده است."}, "ps": {"head": "📊 د لیدونکو شمېرنه او تر ټولو ډېرې کتل شوې برخې", "sub": "۱۰۰٪ د GDPR مطابق (پرته له کوکیز او IP، د admin لیدنې نه شمېرل کېږي). یوازې د اصلي admin لپاره ښکاري.", "periodAll": "🌐 ټول مجموعي", "periodMonth": "📅 میاشت", "btnRefresh": "↻ تازه کول", "btnPrint": "🖨️ د A4 چاپ", "btnCsv": "⬇️ د CSV صادرول", "btnReset": "🗑️ شمېرنه صفر کول", "resetConfirm": "آیا ډاډه یاست چې د لیدونکو ټوله احصایه پاکه کړئ؟", "resetOk": "✅ د لیدونکو احصایه صفر شوه.", "kpiToday": "د نن لیدنې", "kpiMonth": "د دې میاشتې لیدنې", "kpiTotal": "ټولې لیدنې", "kpiMobile": "د موبایل ونډه", "secHead": "🏆 تر ټولو ډېرې کتل شوې برخې", "colRank": "#", "colSec": "برخه / پاڼه", "colViews": "لیدنې", "colShare": "سلنه", "langHead": "🌍 د ۹ ژبو وېش", "devHead": "📱 وسیله (موبایل / کمپیوټر)", "devMob": "📱 موبایل / ټابلیټ", "devDesk": "💻 کمپیوټر", "dailyHead": "📈 د ټاکل شوې میاشتې ورځنۍ لیدنې", "empty": "تر اوسه د دې مودې لپاره کومه احصایه نشته.", "loading": "⏳ احصایه بارېږي...", "rulesWarnHead": "⚠️ په Firebase کې د «nks_stats» قواعد لا نه دي خپاره شوي", "rulesWarnBody": "Firebase Console ← Firestore Database ← Rules خلاص کړئ، نوی backend-templates/firestore.rules ولګوئ او Publish کلیک کړئ.", "signInWarn": "⚠️ د احصایې لیدلو لپاره د Firebase Super-Admin سره ننوځئ.", "updatedLbl": "وروستی تازه کېدل", "vsPrevMo": "د تېرې میاشتې په پرتله", "firstMonth": "لومړۍ ثبت شوې میاشت", "topEncHead": "📚 د پوهنغونډ ۱۰ تر ټولو ډېر لوستل شوي موضوعات", "topEncHint": "ادارې او امام سره مرسته کوي چې د جمعې خطبې او درسونو موضوعات د ټولنې د اړتیا له مخې وټاکي.", "colTopic": "د پوهنغونډ موضوع", "colReads": "لوستل", "topEncEmpty": "په دې موده کې لا تر اوسه د پوهنغونډ موضوعات نه دي ثبت شوي.", "openCardBtn": "📖 خلاص کړئ", "wkHead": "📅 د اونۍ د ورځو له مخې لیدنې", "wkPeak": "تر ټولو بوخته ورځ", "wkDays": ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"], "tabSections": "🏆 د سایټ ټولې برخې", "tabDetails": "🧭 د برخو جزئیات (هارسټاډ، اساسنامه، خدمات)", "tabTopics": "📚 د پوهنغونډ ۱۰ غوره موضوعات", "tabAudience": "📅 ژبې، وسایل او بوختې ورځې", "execLead": "📌 چټک لنډیز:", "execTopSec": "تر ټولو ډېره کتل شوې", "execTopHg": "د هارسټاډ لارښود", "execTopTopic": "غوره موضوع", "grpHarstad": "🧭 د هارسټاډ لارښود دننه (۹ برخې)", "grpBylaws": "⚖️ د رسمي اساسنامې دننه (فصلونه)", "grpEnc": "📚 د اسلامي پوهنغونډ او تعاملي لارښودونو دننه", "grpServices": "🕌 د جومات، زکات، تخفیفونو، مرستې او اړیکې دننه", "subEmpty": "په دې ګروپ کې لا فرعي لیدنې نه دي ثبت شوي."}};
  const STATS_SEC_9 = {"encyclopedia": {"nb": "📚 Islamsk leksikon", "en": "📚 Islamic Encyclopedia", "ar": "📚 الموسوعة الإسلامية", "so": "📚 Qaamuuska Islaamka", "tr": "📚 İslam Ansiklopedisi", "ku": "📚 Ansîklopediya Îslamî", "ur": "📚 اسلامی انسائیکلوپیڈیا", "fa": "📚 دانشنامه اسلامی", "ps": "📚 اسلامي پوهنغونډ"}, "enc_dialogue": {"nb": "✨ Leksikon: Visshet & dialog", "en": "✨ Enc: Horizons of Certainty", "ar": "✨ الموسوعة: آفاق اليقين والحوار", "so": "✨ Qaamuus: Yaqiinta", "tr": "✨ Ans: Yakin & Diyalog", "ku": "✨ Ans: Asoyên Yaqînê", "ur": "✨ موسوعہ: آفاقِ یقین", "fa": "✨ دانشنامه: افق‌های یقین", "ps": "✨ پوهنغونډ: د یقین افقونه"}, "enc_science": {"nb": "🔭 Leksikon: Vitenskapelige tegn", "en": "🔭 Enc: Scientific Signs", "ar": "🔭 الموسوعة: الإعجاز العلمي", "so": "🔭 Qaamuus: Cilmiga", "tr": "🔭 Ans: Bilimsel İşaretler", "ku": "🔭 Ans: Nîşanên Zanistî", "ur": "🔭 موسوعہ: سائنسی اعجاز", "fa": "🔭 دانشنامه: اعجاز علمی", "ps": "🔭 پوهنغونډ: علمي اعجاز"}, "enc_lang": {"nb": "✒️ Leksikon: Språklig mirakel", "en": "✒️ Enc: Linguistic Miracles", "ar": "✒️ الموسوعة: الإعجاز اللغوي", "so": "✒️ Qaamuus: Luqadda", "tr": "✒️ Ans: Dil Mucizesi", "ku": "✒️ Ans: Mucîzeya Zimanî", "ur": "✒️ موسوعہ: لسانی اعجاز", "fa": "✒️ دانشنامه: اعجاز زبانی", "ps": "✒️ پوهنغونډ: ژبنی اعجاز"}, "enc_north": {"nb": "🌌 Leksikon: Nord-Norge & Halal", "en": "🌌 Enc: North Norway & Halal", "ar": "🌌 الموسوعة: شمال النرويج والحلال", "so": "🌌 Qaamuus: Waqooyiga Norway", "tr": "🌌 Ans: Kuzey Norveç", "ku": "🌌 Ans: Bakurê Norwêcê", "ur": "🌌 موسوعہ: شمالی ناروے", "fa": "🌌 دانشنامه: شمال نروژ", "ps": "🌌 پوهنغونډ: شمالي ناروې"}, "enc_foundations": {"nb": "🏛️ Leksikon: Grunnleggende tro", "en": "🏛️ Enc: Foundations of Faith", "ar": "🏛️ الموسوعة: العقيدة والتوحيد", "so": "🏛️ Qaamuus: Aasaaska Diinta", "tr": "🏛️ Ans: İman Esasları", "ku": "🏛️ Ans: Bingehên Îmanê", "ur": "🏛️ موسوعہ: عقیدہ و توحید", "fa": "🏛️ دانشنامه: عقیده و توحید", "ps": "🏛️ پوهنغونډ: عقیده او توحید"}, "guide_islam": {"nb": "✨ Guide: Bli kjent med Islam", "en": "✨ Guide: Discover Islam", "ar": "✨ دليل: تعرّف على الإسلام", "so": "✨ Hage: Baro Islaamka", "tr": "✨ Rehber: İslam'ı Tanı", "ku": "✨ Rêber: Îslamê Nas Bike", "ur": "✨ گائیڈ: تعارفِ اسلام", "fa": "✨ راهنما: آشنایی با اسلام", "ps": "✨ لارښود: اسلام وپېژنئ"}, "guide_wudu": {"nb": "💧 Guide: Wudu steg-for-steg", "en": "💧 Guide: Step-by-Step Wudu", "ar": "💧 دليل: الوضوء المصوّر", "so": "💧 Hage: Weesada", "tr": "💧 Rehber: Abdest", "ku": "💧 Rêber: Destnimêj", "ur": "💧 گائیڈ: وضو", "fa": "💧 راهنما: وضو", "ps": "💧 لارښود: اودس"}, "guide_prayer": {"nb": "🕌 Guide: Bønn steg-for-steg", "en": "🕌 Guide: Step-by-Step Prayer", "ar": "🕌 دليل: الصلاة المصوّرة", "so": "🕌 Hage: Salaadda", "tr": "🕌 Rehber: Namaz", "ku": "🕌 Rêber: Nimêj", "ur": "🕌 گائیڈ: نماز", "fa": "🕌 راهنما: نماز", "ps": "🕌 لارښود: لمونځ"}, "quran_reader": {"nb": "📖 Koranen (Bokvisning)", "en": "📖 Holy Quran Reader", "ar": "📖 القارئ القرآني (المصحف)", "so": "📖 Quraanka Kariimka", "tr": "📖 Kur'an Okuyucu", "ku": "📖 Xwendina Quranê", "ur": "📖 قرآن ریڈر", "fa": "📖 قرآن‌خوان", "ps": "📖 قرآن لوستونکی"}, "mosque": {"nb": "🕌 Vår moské & Qibla", "en": "🕌 Mosque & Qibla Compass", "ar": "🕌 مسجدنا وبوصلة القبلة", "so": "🕌 Masaajidka & Qiblada", "tr": "🕌 Camimiz ve Kıble", "ku": "🕌 Mizgeft û Qible", "ur": "🕌 مسجد اور قبلہ", "fa": "🕌 مسجد ما و قبله‌نما", "ps": "🕌 زموږ جومات او قبله"}, "news": {"nb": "📰 Nyheter & Aktiviteter", "en": "📰 News & Articles", "ar": "📰 الأخبار والأنشطة", "so": "📰 Wararka & Hawlaha", "tr": "📰 Haberler & Etkinlikler", "ku": "📰 Nûçe û Çalakî", "ur": "📰 خبریں اور سرگرمیاں", "fa": "📰 اخبار و فعالیت‌ها", "ps": "📰 خبرونه او فعالیتونه"}, "monthly_plan": {"nb": "📅 Månedlig bønnetabell", "en": "📅 Monthly Prayer Timetable", "ar": "📅 جدول المواقيت الشهري", "so": "📅 Jadwalka Salaadda Bisha", "tr": "📅 Aylık Namaz Takvimi", "ku": "📅 Tabloya Nimêjê ya Mehane", "ur": "📅 ماہانہ اوقاتِ نماز", "fa": "📅 جدول ماهانه اوقات نماز", "ps": "📅 د لمانځه میاشتنی جدول"}, "holidays": {"nb": "🗓️ Helligdager & Skolerute", "en": "🗓️ Holidays & School Calendar", "ar": "🗓️ العطلات والأعياد والمدرسة", "so": "🗓️ Ciidaha & Fasaxyada", "tr": "🗓️ Tatiller & Okul Takvimi", "ku": "🗓️ Cejn û Betlane", "ur": "🗓️ تعطیلات اور اسکول کیلنڈر", "fa": "🗓️ تعطیلات و تقویم مکتب", "ps": "🗓️ رخصتۍ او تعلیمي کال"}, "harstad_guide": {"nb": "🧭 Harstad-guiden & Beredskap", "en": "🧭 Harstad Life Guide", "ar": "🧭 دليل الحياة في هارستاد", "so": "🧭 Hagaha Harstad", "tr": "🧭 Harstad Yaşam Rehberi", "ku": "🧭 Rêbera Harstadê", "ur": "🧭 ہارسٹاڈ لائف گائیڈ", "fa": "🧭 راهنمای زندگی در هارستاد", "ps": "🧭 د هارسټاډ ژوند لارښود"}, "deals": {"nb": "🏷️ Ukens tilbud & Kundeaviser", "en": "🏷️ Weekly Deals & Offers", "ar": "🏷️ العروض الأسبوعية والمتاجر", "so": "🏷️ Qiimo-dhimista Toddobaadka", "tr": "🏷️ Haftalık Fırsatlar", "ku": "🏷️ Erzanî û Pêşniyar", "ur": "🏷️ ہفتہ وار آفرز", "fa": "🏷️ تخفیف‌های هفتگی", "ps": "🏷️ اوونیز تخفیفونه"}, "fuel": {"nb": "⛽ Drivstoffpriser i Harstad", "en": "⛽ Harstad Fuel Prices", "ar": "⛽ أسعار الوقود في هارستاد", "so": "⛽ Qiimaha Shidaalka", "tr": "⛽ Yakıt Fiyatları", "ku": "⛽ Bihayê Sotemeniyê", "ur": "⛽ ایندھن کی قیمتیں", "fa": "⛽ قیمت سوخت در هارستاد", "ps": "⛽ د سون توکو بیې"}, "currency": {"nb": "💱 Valutakalkulator (NOK)", "en": "💱 NOK Currency Converter", "ar": "💱 محوّل العملات (الكرونة)", "so": "💱 Sarifka Lacagta", "tr": "💱 Döviz Çevirici", "ku": "💱 Veguherînera Diravan", "ur": "💱 کرنسی کنورٹر", "fa": "💱 تبدیل ارز", "ps": "💱 د اسعارو تبادله"}, "zakat": {"nb": "🧮 Zakat-kalkulator", "en": "🧮 Zakat & Fitr Calculator", "ar": "🧮 حاسبة الزكاة وزكاة الفطر", "so": "🧮 Xisaabiyaha Zakaada", "tr": "🧮 Zekat Hesaplayıcı", "ku": "🧮 Hesabkerê Zekatê", "ur": "🧮 زکوٰۃ کیلکولیٹر", "fa": "🧮 محاسبه‌گر زکات", "ps": "🧮 د زکات حسابوونکی"}, "janazah": {"nb": "🕊️ Gravferd & Janazah", "en": "🕊️ Janazah & Burial Guide", "ar": "🕊️ دليل الجنازة والدفن", "so": "🕊️ Hagaha Janaasada", "tr": "🕊️ Cenaze Rehberi", "ku": "🕊️ Rêbera Cenazeyê", "ur": "🕊️ جنازہ گائیڈ", "fa": "🕊️ راهنمای جنازه", "ps": "🕊️ د جنازې لارښود"}, "donate": {"nb": "💛 Støtt oss (Vipps / Donasjon)", "en": "💛 Donate & Support", "ar": "💛 التبرع ودعم المركز", "so": "💛 Taageer Xarunta", "tr": "💛 Bağış & Destek", "ku": "💛 Bexş û Piştgirî", "ur": "💛 عطیات و تعاون", "fa": "💛 حمایت و کمک مالی", "ps": "💛 مرسته او ملاتړ"}, "membership": {"nb": "🔐 Medlemskap (BankID)", "en": "🔐 Membership Portal", "ar": "🔐 بوابة العضوية (BankID)", "so": "🔐 Xubinnimada", "tr": "🔐 Üyelik Portalı", "ku": "🔐 Endamtî", "ur": "🔐 رکنیت پورٹل", "fa": "🔐 پورتال عضویت", "ps": "🔐 د غړیتوب پورتال"}, "bylaws": {"nb": "⚖️ Vedtekter", "en": "⚖️ Official Bylaws", "ar": "⚖️ النظام الأساسي", "so": "⚖️ Xeer-hoosaadka", "tr": "⚖️ Resmi Tüzük", "ku": "⚖️ Rêziknameya Fermî", "ur": "⚖️ باضابطہ آئین", "fa": "⚖️ اساسنامه رسمی", "ps": "⚖️ رسمي اساسنامه"}, "gallery": {"nb": "🖼️ Bilde- & Videogalleri", "en": "🖼️ Photo & Video Gallery", "ar": "🖼️ معرض الصور والفيديو", "so": "🖼️ Sawirrada & Fiidiyowyada", "tr": "🖼️ Fotoğraf & Video Galerisi", "ku": "🖼️ Galeriya Wêneyan", "ur": "🖼️ فوٹو اور ویڈیو گیلری", "fa": "🖼️ گالری تصاویر و ویدیو", "ps": "🖼️ د انځورونو او ویډیو ګالري"}, "greetings": {"nb": "💐 Hilsener & Kondolanser", "en": "💐 Greetings & Condolences", "ar": "💐 التهاني والتعازي", "so": "💐 Hambalyo & Tacsi", "tr": "💐 Tebrik & Taziye", "ku": "💐 Pîrozbahî û Sersaxî", "ur": "💐 مبارکباد اور تعزیت", "fa": "💐 تبریک و تسلیت", "ps": "💐 مبارکۍ او تسلیت"}, "quran_school": {"nb": "🎓 Koranskolen", "en": "🎓 Quran School", "ar": "🎓 مدرسة القرآن الكريم", "so": "🎓 Dugsiga Quraanka", "tr": "🎓 Kur'an Okulu", "ku": "🎓 Dibistana Quranê", "ur": "🎓 قرآن اسکول", "fa": "🎓 مکتب قرآن کریم", "ps": "🎓 د قرآن کریم مدرسه"}, "board": {"nb": "👥 Styret & Komiteer", "en": "👥 Board & Committees", "ar": "👥 مجلس الإدارة واللجان", "so": "👥 Guddiga & Guddiyada", "tr": "👥 Yönetim Kurulu", "ku": "👥 Desteya Rêveber", "ur": "👥 مجلسِ منتظمہ", "fa": "👥 هیئت‌مدیره و کمیته‌ها", "ps": "👥 مدیره پلاوی او کمېټې"}, "about": {"nb": "🏛️ Om senteret & Årsarkiv", "en": "🏛️ About & Annual Archive", "ar": "🏛️ عن المركز والأرشيف السنوي", "so": "🏛️ Ku saabsan Xarunta", "tr": "🏛️ Hakkımızda & Yıllık Arşiv", "ku": "🏛️ Derbarê Navendê", "ur": "🏛️ تعارف اور سالانہ آرکائیو", "fa": "🏛️ درباره مرکز و بایگانی", "ps": "🏛️ د مرکز په اړه او آرشیف"}, "contact": {"nb": "✉️ Kontakt oss", "en": "✉️ Contact Us", "ar": "✉️ تواصل معنا", "so": "✉️ Nala soo xiriir", "tr": "✉️ İletişim", "ku": "✉️ Têkilî", "ur": "✉️ رابطہ کریں", "fa": "✉️ تماس با ما", "ps": "✉️ اړیکه"}, "privacy": {"nb": "🔒 Personvern (GDPR)", "en": "🔒 Privacy Policy", "ar": "🔒 سياسة الخصوصية", "so": "🔒 Asturnaanta", "tr": "🔒 Gizlilik Politikası", "ku": "🔒 Nepenîtî", "ur": "🔒 پرائیویسی پالیسی", "fa": "🔒 حریم خصوصی", "ps": "🔒 محرمیت"}, "sitemap": {"nb": "🗺️ Nettstedskart", "en": "🗺️ Sitemap", "ar": "🗺️ خريطة الموقع", "so": "🗺️ Khariidadda Bogga", "tr": "🗺️ Site Haritası", "ku": "🗺️ Nexşeya Malperê", "ur": "🗺️ سائٹ میپ", "fa": "🗺️ نقشه سایت", "ps": "🗺️ د سایټ نقشه"}, "home": {"nb": "🏠 Forside & Bønnetider i Harstad", "en": "🏠 Homepage & Harstad Prayer Times", "ar": "🏠 الصفحة الرئيسية ومواقيت الصلاة", "so": "🏠 Bogga Hore & Waqtiyada Salaadda", "tr": "🏠 Ana Sayfa ve Harstad Namaz Vakitleri", "ku": "🏠 Rûpela Sereke û Demên Nimêjê", "ur": "🏠 ہوم پیج اور ہارسٹاڈ اوقاتِ نماز", "fa": "🏠 صفحه اصلی و اوقات نماز هارستاد", "ps": "🏠 اصلي پاڼه او د هارسټاډ د لمانځه وختونه"}, "ramadan_plan": {"nb": "🌙 Ramadan-bønnetabell (30 dager)", "en": "🌙 Ramadan Prayer Timetable (30 Days)", "ar": "🌙 إمساكية ومواقيت شهر رمضان", "so": "🌙 Jadwalka Bisha Ramadaan", "tr": "🌙 Ramazan İmsakiyesi", "ku": "🌙 Îmsakiyeya Remezanê", "ur": "🌙 رمضان اوقاتِ نماز کیلنڈر", "fa": "🌙 تقویم اوقات ماه رمضان", "ps": "🌙 د رمضان د لمانځه مهالوېش"}, "greeting_studio": {"nb": "🎨 Hilsenkort-studio (Ramadan & Eid)", "en": "🎨 Greeting Card Studio (Ramadan & Eid)", "ar": "🎨 استوديو بطاقات التهنئة (رمضان والعيد)", "so": "🎨 Studyaha Kaararka Hambalyada", "tr": "🎨 Tebrik Kartı Stüdyosu (Ramazan & Bayram)", "ku": "🎨 Studyoya Kartên Pîrozbahiyê", "ur": "🎨 مبارکباد کارڈ اسٹوڈیو", "fa": "🎨 استودیو کارت تبریک (رمضان و عید)", "ps": "🎨 د مبارکۍ کارت سټوډیو"}};
  const STATS_SUB_9 = {"hg_services": {"nb": "🏛️ Offentlige tjenester (NAV/Kommune/Helse)", "en": "🏛️ Public Services (NAV/Health/School)", "ar": "🏛️ الخدمات الرسمية (البلدية، NAV، الصحة)", "so": "🏛️ Adeegyada Dawladda (NAV/Caafimaadka)", "tr": "🏛️ Kamu Hizmetleri (NAV/Sağlık)", "ku": "🏛️ Xizmetên Giştî (NAV/Tenduristî)", "ur": "🏛️ سرکاری خدمات (NAV/صحت)", "fa": "🏛️ خدمات دولتی (شهرداری، NAV، صحت)", "ps": "🏛️ دولتي خدمات (NAV/روغتیا)"}, "hg_kids": {"nb": "🧒 Barn, familie & BUA", "en": "🧒 Kids, Family & BUA", "ar": "🧒 الأسرة والأطفال ومكتبة الإعارة BUA", "so": "🧒 Carruurta, Qoyska & BUA", "tr": "🧒 Çocuk, Aile & BUA", "ku": "🧒 Zarok, Malbat & BUA", "ur": "🧒 بچے، خاندان اور BUA", "fa": "🧒 خانواده، کودکان و BUA", "ps": "🧒 کورنۍ، ماشومان او BUA"}, "hg_leisure": {"nb": "🌲 Parker, strender & fritid", "en": "🌲 Parks, Beaches & Leisure", "ar": "🌲 الحدائق والشواطئ والترفيه", "so": "🌲 Beeraha & Xeebaha", "tr": "🌲 Parklar, Plajlar & Gezi", "ku": "🌲 Park, Perav & Bêhnvedan", "ur": "🌲 پارکس، ساحل اور تفریح", "fa": "🌲 پارک‌ها، سواحل و تفریح", "ps": "🌲 پارکونه، ساحلونه او تفریح"}, "hg_halal": {"nb": "🥩 Halal-mat & butikker", "en": "🥩 Halal Food & Shops", "ar": "🥩 دليل الطعام والمحلات الحلال", "so": "🥩 Cunnada Xalaasha & Dukaamada", "tr": "🥩 Helal Gıda & Marketler", "ku": "🥩 Xwarina Helal & Firoşgeh", "ur": "🥩 حلال خوراک اور دکانیں", "fa": "🥩 غذای حلال و فروشگاه‌ها", "ps": "🥩 حلال خواړه او هټۍ"}, "hg_transport": {"nb": "🚌 Buss, ferge & transport", "en": "🚌 Bus, Ferry & Transport", "ar": "🚌 المواصلات والحافلات والعبّارات", "so": "🚌 Gaadiidka & Basaska", "tr": "🚌 Otobüs, Feribot & Ulaşım", "ku": "🚌 Otobus û Veguhestin", "ur": "🚌 بس، فیری اور ٹرانسپورٹ", "fa": "🚌 حمل‌ونقل، اتوبوس و کشتی", "ps": "🚌 ترانسپورت، بس او بېړۍ"}, "hg_preparedness": {"nb": "🛡️ Egenberedskap (DSB)", "en": "🛡️ Emergency Preparedness (DSB)", "ar": "🛡️ الاستعداد الذاتي للطوارئ (DSB)", "so": "🛡️ U-diyaargarowga Gurmadka (DSB)", "tr": "🛡️ Acil Durum Hazırlığı (DSB)", "ku": "🛡️ Amadekariya Rewşa Awarte (DSB)", "ur": "🛡️ ہنگامی تیاری (DSB)", "fa": "🛡️ آمادگی اضطراری (DSB)", "ps": "🛡️ بېړنی چمتووالی (DSB)"}, "hg_newcomer": {"nb": "🧳 Ny i Harstad (30 dager)", "en": "🧳 New in Harstad (30 Days)", "ar": "🧳 القادم الجديد لهارستاد (أول 30 يوماً)", "so": "🧳 Ku cusub Harstad (30 maalmood)", "tr": "🧳 Harstad'da Yeni (30 Gün)", "ku": "🧳 Nû li Harstadê (30 Roj)", "ur": "🧳 ہارسٹاڈ میں نئے (30 دن)", "fa": "🧳 تازه‌وارد در هارستاد (۳۰ روز)", "ps": "🧳 په هارسټاډ کې نوی (۳۰ ورځې)"}, "hg_rights": {"nb": "⚖️ Rettigheter (Skole/Arbeid)", "en": "⚖️ Rights (School & Work)", "ar": "⚖️ الحقوق في المدرسة والعمل", "so": "⚖️ Xuquuqda (Dugsi & Shaqo)", "tr": "⚖️ Haklar (Okul & İş)", "ku": "⚖️ Maf (Dibistan & Kar)", "ur": "⚖️ حقوق (اسکول اور کام)", "fa": "⚖️ حقوق (مکتب و کار)", "ps": "⚖️ حقونه (ښوونځی او کار)"}, "hg_arctic": {"nb": "❄️ Livet i Arktis & vinter", "en": "❄️ Arctic Life & Winter Guide", "ar": "❄️ الحياة في القطب الشمالي والشتاء", "so": "❄️ Nolosha Qaboobaha Waqooyiga", "tr": "❄️ Arktik Yaşam & Kış", "ku": "❄️ Jiyana Zivistanê li Bakur", "ur": "❄️ آرکٹک زندگی اور سردیاں", "fa": "❄️ زندگی در قطب شمال و زمستان", "ps": "❄️ په شمالي قطب کې ژوند او ژمی"}, "byl_all": {"nb": "⚖️ Hele vedtektene (alle kapitler)", "en": "⚖️ Full Bylaws (All Chapters)", "ar": "⚖️ كامل النظام الأساسي (الكل)", "so": "⚖️ Xeerka oo dhan", "tr": "⚖️ Tüm Tüzük", "ku": "⚖️ Hemû Rêzikname", "ur": "⚖️ مکمل آئین", "fa": "⚖️ کل اساسنامه", "ps": "⚖️ بشپړه اساسنامه"}, "byl_identity": {"nb": "I. Navn, juridisk status & adresse", "en": "I. Name, Legal Status & Address", "ar": "I. الاسم والصفة القانونية والعنوان", "so": "I. Magaca & Xaaladda", "tr": "I. Ad ve Hukuki Statü", "ku": "I. Nav û Statuya Qanûnî", "ur": "I. نام اور قانونی حیثیت", "fa": "I. نام و شخصیت حقوقی", "ps": "I. نوم او قانوني حیثیت"}, "byl_purpose": {"nb": "II. Formål & aktiviteter", "en": "II. Purpose & Activities", "ar": "II. الأهداف والأنشطة", "so": "II. Ujeeddooyinka", "tr": "II. Amaç ve Faaliyetler", "ku": "II. Armanc û Çalakî", "ur": "II. مقاصد اور سرگرمیاں", "fa": "II. اهداف و فعالیت‌ها", "ps": "II. موخې او فعالیتونه"}, "byl_membership": {"nb": "III. Medlemskap & kontingent", "en": "III. Membership & Dues", "ar": "III. العضوية والاشتراك", "so": "III. Xubinnimada", "tr": "III. Üyelik", "ku": "III. Endamtî", "ur": "III. رکنیت", "fa": "III. عضویت", "ps": "III. غړیتوب"}, "byl_rules": {"nb": "IV. Interne bestemmelser", "en": "IV. Internal Rules", "ar": "IV. الأحكام واللوائح الداخلية", "so": "IV. Xeerarka Gudaha", "tr": "IV. İç Yönetmelik", "ku": "IV. Rêzikên Navxweyî", "ur": "IV. داخلی قواعد", "fa": "IV. مقررات داخلی", "ps": "IV. داخلي احکام"}, "byl_assembly": {"nb": "V. Generalforsamling (GF)", "en": "V. General Assembly", "ar": "V. الجمعية العمومية (GF)", "so": "V. Golaha Guud", "tr": "V. Genel Kurul", "ku": "V. Civata Giştî", "ur": "V. جنرل اسمبلی", "fa": "V. مجمع عمومی", "ps": "V. عمومي مجمع"}, "byl_board": {"nb": "VI. Styret (SK)", "en": "VI. Board of Directors", "ar": "VI. مجلس الإدارة", "so": "VI. Guddiga Maamulka", "tr": "VI. Yönetim Kurulu", "ku": "VI. Desteya Rêveber", "ur": "VI. بورڈ آف ڈائریکٹرز", "fa": "VI. هیئت‌مدیره", "ps": "VI. مدیره پلاوی"}, "byl_finance": {"nb": "VII. Økonomi & regnskap", "en": "VII. Finance & Accounting", "ar": "VII. التمويل والإدارة المالية", "so": "VII. Maaliyadda", "tr": "VII. Mali Yönetim", "ku": "VII. Darayî", "ur": "VII. مالیات", "fa": "VII. امور مالی", "ps": "VII. مالي اداره"}, "byl_amendments": {"nb": "VIII–IX. Endringer & vedtak", "en": "VIII–IX. Amendments & Adoption", "ar": "VIII–IX. التعديلات والاعتماد", "so": "VIII–IX. Wax-ka-beddelka", "tr": "VIII–IX. Değişiklikler", "ku": "VIII–IX. Guhertin", "ur": "VIII–IX. ترامیم", "fa": "VIII–IX. اصلاحات", "ps": "VIII–IX. تعدیلات"}, "enc_dialogue": {"nb": "✨ Visshet & kunnskapsdialog", "en": "✨ Horizons of Certainty", "ar": "✨ آفاق اليقين والحوار المعرفي", "so": "✨ Yaqiinta & Wada-hadalka", "tr": "✨ Yakin Ufukları & Diyalog", "ku": "✨ Asoyên Yaqînê", "ur": "✨ آفاقِ یقین و مکالمہ", "fa": "✨ افق‌های یقین و گفتگو", "ps": "✨ د یقین افقونه"}, "enc_science": {"nb": "🔭 Vitenskapelige tegn", "en": "🔭 Scientific Signs", "ar": "🔭 الإعجاز العلمي والكوني", "so": "🔭 Mucjisooyinka Cilmiga", "tr": "🔭 Bilimsel İşaretler", "ku": "🔭 Nîşanên Zanistî", "ur": "🔭 سائنسی اعجاز", "fa": "🔭 اعجاز علمی و کیهانی", "ps": "🔭 علمي اعجاز"}, "enc_lang": {"nb": "✒️ Språklig mirakel & retorikk", "en": "✒️ Linguistic Miracles", "ar": "✒️ الإعجاز اللغوي والبياني", "so": "✒️ Mucjisada Luqadda", "tr": "✒️ Dil Mucizesi", "ku": "✒️ Mucîzeya Zimanî", "ur": "✒️ لسانی و بیانی اعجاز", "fa": "✒️ اعجاز زبانی و بیانی", "ps": "✒️ ژبنی اعجاز"}, "enc_north": {"nb": "🌌 Nord-Norge & Halal/E-nr", "en": "🌌 North Norway & Halal/E-No", "ar": "🌌 أحكام شمال النرويج والحلال", "so": "🌌 Waqooyiga Norway & Xalaal", "tr": "🌌 Kuzey Norveç & Helal", "ku": "🌌 Bakurê Norwêcê & Helal", "ur": "🌌 شمالی ناروے اور حلال", "fa": "🌌 احکام شمال نروژ و حلال", "ps": "🌌 شمالي ناروې او حلال"}, "enc_foundations": {"nb": "🏛️ Grunnleggende tro", "en": "🏛️ Foundations of Faith", "ar": "🏛️ العقيدة والتوحيد", "so": "🏛️ Aasaaska Diinta", "tr": "🏛️ İman Esasları", "ku": "🏛️ Bingehên Îmanê", "ur": "🏛️ عقیدہ و توحید", "fa": "🏛️ عقیده و توحید", "ps": "🏛️ عقیده او توحید"}, "enc_islam_pillars": {"nb": "🕌 Islams fem søyler", "en": "🕌 Five Pillars of Islam", "ar": "🕌 أركان الإسلام الخمسة", "so": "🕌 Shanta Tiir ee Islaamka", "tr": "🕌 İslam'ın Beş Şartı", "ku": "🕌 Pênc Şertên Îslamê", "ur": "🕌 ارکانِ اسلام", "fa": "🕌 ارکان پنج‌گانه اسلام", "ps": "🕌 د اسلام پنځه بناوې"}, "enc_iman_pillars": {"nb": "🌟 Troens seks søyler", "en": "🌟 Six Pillars of Iman", "ar": "🌟 أركان الإيمان الستة", "so": "🌟 Lixda Tiir ee Iimaanka", "tr": "🌟 İmanın Altı Şartı", "ku": "🌟 Şeş Şertên Îmanê", "ur": "🌟 ارکانِ ایمان", "fa": "🕌 ارکان شش‌گانه ایمان", "ps": "🌟 د ایمان شپږ رکنونه"}, "enc_worship": {"nb": "🤲 Tilbedelse & praksis", "en": "🤲 Worship & Practice", "ar": "🤲 العبادات وفقه الطهارة", "so": "🤲 Cibaadada", "tr": "🤲 İbadetler", "ku": "🤲 Îbadet", "ur": "🤲 عبادات", "fa": "🤲 عبادات", "ps": "🤲 عبادتونه"}, "enc_family_ethics": {"nb": "🌿 Familie, etikk & samfunn", "en": "🌿 Family, Ethics & Society", "ar": "🌿 الأسرة والأخلاق والمجتمع", "so": "🌿 Qoyska & Anshaxa", "tr": "🌿 Aile ve Ahlak", "ku": "🌿 Malbat û Exlaq", "ur": "🌿 خاندان اور اخلاق", "fa": "🌿 خانواده و اخلاق", "ps": "🌿 کورنۍ او اخلاق"}, "guide_islam": {"nb": "✨ Interaktiv guide: Islam", "en": "✨ Interactive Guide: Islam", "ar": "✨ دليل تفاعلي: تعرّف على الإسلام", "so": "✨ Hage: Baro Islaamka", "tr": "✨ Etkileşimli: İslam", "ku": "✨ Rêber: Îslam", "ur": "✨ گائیڈ: تعارفِ اسلام", "fa": "✨ راهنما: آشنایی با اسلام", "ps": "✨ لارښود: اسلام"}, "guide_wudu": {"nb": "💧 Interaktiv guide: Wudu", "en": "💧 Interactive Guide: Wudu", "ar": "💧 دليل تفاعلي: الوضوء المصوّر", "so": "💧 Hage: Weesada", "tr": "💧 Etkileşimli: Abdest", "ku": "💧 Rêber: Destnimêj", "ur": "💧 گائیڈ: وضو", "fa": "✨ راهنما: وضو", "ps": "💧 لارښود: اودس"}, "guide_prayer": {"nb": "🕌 Interaktiv guide: Bønn", "en": "🕌 Interactive Guide: Prayer", "ar": "🕌 دليل تفاعلي: الصلاة المصوّرة", "so": "🕌 Hage: Salaadda", "tr": "🕌 Etkileşimli: Namaz", "ku": "🕌 Rêber: Nimêj", "ur": "🕌 گائیڈ: نماز", "fa": "🕌 راهنما: نماز", "ps": "🕌 لارښود: لمونځ"}, "mq_current": {"nb": "🕌 Moské: Dagens moské & Qibla", "en": "🕌 Mosque: Current & Qibla", "ar": "🕌 المسجد: الوضع الحالي والقبلة", "so": "🕌 Masaajid: Hadda & Qiblada", "tr": "🕌 Cami: Mevcut & Kıble", "ku": "🕌 Mizgeft: Niha & Qible", "ur": "🕌 مسجد: موجودہ اور قبلہ", "fa": "🕌 مسجد: وضعیت فعلی و قبله", "ps": "🕌 جومات: اوسنی او قبله"}, "mq_vision": {"nb": "🏗️ Moské: Fremtidsvisjon & tegninger", "en": "🏗️ Mosque: Vision & Blueprints", "ar": "🏗️ المسجد: الرؤية والمخططات", "so": "🏗️ Masaajid: Aragtida & Naqshadda", "tr": "🏗️ Cami: Vizyon & Planlar", "ku": "🏗️ Mizgeft: Vîzyon & Nexşe", "ur": "🏗️ مسجد: مستقبل کے نقشے", "fa": "🏗️ مسجد: چشم‌انداز و نقشه‌ها", "ps": "🏗️ جومات: راتلونکی نقشه"}, "mq_plan": {"nb": "📋 Moské: Gjennomføringsplan", "en": "📋 Mosque: Execution Plan", "ar": "📋 المسجد: خطة التنفيذ والمراحل", "so": "📋 Masaajid: Qorshaha Fulinta", "tr": "📋 Cami: Uygulama Planı", "ku": "📋 Mizgeft: Plana Pêkanînê", "ur": "📋 مسجد: تکمیلی منصوبہ", "fa": "📋 مسجد: برنامه اجرایی", "ps": "📋 جومات: عملي پلان"}, "zk_mal": {"nb": "🧮 Zakat: Zakat al-Mal (formue)", "en": "🧮 Zakat: Zakat al-Mal (Wealth)", "ar": "🧮 الزكاة: زكاة المال والنصاب", "so": "🧮 Zakaa: Zakaatul-Maal", "tr": "🧮 Zekat: Mal Zekatı", "ku": "🧮 Zekat: Zekata Mal", "ur": "🧮 زکوٰۃ: زکوٰۃ المال", "fa": "🧮 زکات: زکات مال", "ps": "🧮 زکات: د مال زکات"}, "zk_fitr": {"nb": "🌙 Zakat: Zakat al-Fitr", "en": "🌙 Zakat: Zakat al-Fitr", "ar": "🌙 الزكاة: زكاة الفطر", "so": "🌙 Zakaa: Zakaatul-Fidr", "tr": "🌙 Zekat: Fitre", "ku": "🌙 Zekat: Fitre", "ur": "🌙 زکوٰۃ: صدقہ فطر", "fa": "🌙 زکات: زکات فطره", "ps": "🌙 زکات: سرسایه / فطره"}, "dl_weekly": {"nb": "🛒 Tilbud: Ukens kundeaviser", "en": "🛒 Deals: Weekly Store Flyers", "ar": "🛒 العروض: نشرات المتاجر الأسبوعية", "so": "🛒 Qiimo-dhimis: Toddobaadlaha", "tr": "🛒 Fırsat: Haftalık Kataloglar", "ku": "🛒 Erzanî: Heftane", "ur": "🛒 آفرز: ہفتہ وار اسٹورز", "fa": "🛒 تخفیف: کاتالوگ هفتگی", "ps": "🛒 تخفیف: اوونیزې پاڼې"}, "dl_local": {"nb": "🏷️ Tilbud: Lokale spesialtilbud", "en": "🏷️ Deals: Local Community Offers", "ar": "🏷️ العروض: العروض المحلية المضافة", "so": "🏷️ Qiimo-dhimis: Maxalli", "tr": "🏷️ Fırsat: Yerel Teklifler", "ku": "🏷️ Erzanî: Herêmî", "ur": "🛒 آفرز: مقامی آفرز", "fa": "🏷️ تخفیف: پیشنهادهای محلی", "ps": "🏷️ تخفیف: محلي وړاندیزونه"}, "dn_recurring": {"nb": "🔄 Donasjon: Fast månedlig giver", "en": "🔄 Donate: Monthly Giving", "ar": "🔄 التبرع: المتبرع الشهري الدائم", "so": "🔄 Deeq: Bille joogto ah", "tr": "🔄 Bağış: Aylık Düzenli", "ku": "🔄 Bexş: Mehane", "ur": "🔄 عطیات: ماہانہ عطیہ", "fa": "🔄 حمایت: کمک ماهانه", "ps": "🔄 مرسته: میاشتنۍ مرسته"}, "dn_onetime": {"nb": "💛 Donasjon: Engangsdonasjon / Vipps", "en": "💛 Donate: One-Time / Vipps", "ar": "💛 التبرع: تبرع لمرة واحدة / Vipps", "so": "💛 Deeq: Hal mar / Vipps", "tr": "💛 Bağış: Tek Seferlik / Vipps", "ku": "💛 Bexş: Yek car / Vipps", "ur": "💛 عطیات: یکمشت / Vipps", "fa": "💛 حمایت: یک‌باره / Vipps", "ps": "💛 مرسته: یو ځل / Vipps"}, "ab_about": {"nb": "🏛️ Om senteret: Visjon & historie", "en": "🏛️ About: Center Overview", "ar": "🏛️ عن المركز: النبذة والرسالة", "so": "🏛️ Xarunta: Faahfaahin", "tr": "🏛️ Hakkımızda: Genel Bakış", "ku": "🏛️ Derbarê Navendê: Nasîn", "ur": "🏛️ تعارف: مرکز کا تعارف", "fa": "🏛️ درباره مرکز: معرفی", "ps": "🏛️ مرکز: پېژندنه"}, "ab_archive": {"nb": "📂 Om senteret: Årsrapporter & arkiv", "en": "📂 About: Annual Reports Archive", "ar": "📂 عن المركز: الأرشيف السنوي والتقارير", "so": "📂 Xarunta: Warbixinnada Sanadka", "tr": "📂 Hakkımızda: Yıllık Arşiv", "ku": "📂 Derbarê Navendê: Arşîva Salane", "ur": "📂 تعارف: سالانہ رپورٹس", "fa": "📂 درباره مرکز: بایگانی سالانه", "ps": "📂 مرکز: کلنی آرشیف"}, "ct_message": {"nb": "✉️ Kontakt: Generell melding", "en": "✉️ Contact: General Message", "ar": "✉️ التواصل: رسالة عامة للإدارة", "so": "✉️ Xiriir: Farriin Guud", "tr": "✉️ İletişim: Genel Mesaj", "ku": "✉️ Têkilî: Peyama Giştî", "ur": "✉️ رابطہ: عمومی پیغام", "fa": "✉️ تماس: پیام عمومی", "ps": "✉️ اړیکه: عمومي پیغام"}, "ct_membership": {"nb": "🪪 Kontakt: Medlemskap-henvendelse", "en": "🪪 Contact: Membership Inquiry", "ar": "🪪 التواصل: استفسار العضوية", "so": "🪪 Xiriir: Xubinnimo", "tr": "🪪 İletişim: Üyelik", "ku": "🪪 Têkilî: Endamtî", "ur": "🪪 رابطہ: رکنیت", "fa": "🪪 تماس: عضویت", "ps": "🪪 اړیکه: غړیتوب"}, "ct_suggestion": {"nb": "💡 Kontakt: Forslag & idéer", "en": "💡 Contact: Suggestions", "ar": "💡 التواصل: المقترحات والأفكار", "so": "💡 Xiriir: Talooyin", "tr": "💡 İletişim: Öneriler", "ku": "💡 Têkilî: Pêşniyar", "ur": "💡 رابطہ: تجاویز", "fa": "💡 تماس: پیشنهادها", "ps": "💡 اړیکه: وړاندیزونه"}, "ct_help": {"nb": "🤝 Kontakt: Konfidensiell støtte", "en": "🤝 Contact: Confidential Help", "ar": "🤝 التواصل: طلب مساعدة سري", "so": "🤝 Xiriir: Caawimaad Qarsoodi ah", "tr": "🤝 İletişim: Gizli Yardım", "ku": "🤝 Têkilî: Alîkariya Veşartî", "ur": "🤝 رابطہ: خفیہ مدد", "fa": "🤝 تماس: درخواست کمک محرمانه", "ps": "🤝 اړیکه: پټه مرسته"}, "mem_paper": {"nb": "📄 Medlemskap: Papirskjema", "en": "📄 Membership: Paper Form", "ar": "📄 العضوية: النموذج الورقي", "so": "📄 Xubinnimo: Warqadda", "tr": "📄 Üyelik: Basılı Form", "ku": "📄 Endamtî: Forma Kaxezî", "ur": "📄 رکنیت: کاغذی فارم", "fa": "📄 عضویت: فرم کاغذی", "ps": "📄 غړیتوب: کاغذي فورمه"}, "mem_withdraw_paper": {"nb": "🚪 Medlemskap: Utmelding (papir)", "en": "🚪 Membership: Withdrawal Form", "ar": "🚪 العضوية: نموذج الانسحاب الورقي", "so": "🚪 Xubinnimo: Ka-bixid", "tr": "🚪 Üyelik: Ayrılma Formu", "ku": "🚪 Endamtî: Derketin", "ur": "🚪 رکنیت: دستبرداری فارم", "fa": "🚪 عضویت: فرم انصراف", "ps": "📄 غړیتوب: د وتلو فورمه"}, "mem_online": {"nb": "🔐 Medlemskap: Elektronisk (BankID)", "en": "🔐 Membership: Electronic (BankID)", "ar": "🔐 العضوية: الإلكترونية (BankID)", "so": "🔐 Xubinnimo: BankID", "tr": "🔐 Üyelik: Elektronik (BankID)", "ku": "🔐 Endamtî: BankID", "ur": "🔐 رکنیت: الیکٹرانک (BankID)", "fa": "🔐 عضویت: الکترونیک (BankID)", "ps": "🔐 غړیتوب: برېښنایي (BankID)"}};
  const STATS_LANG_NAMES = {
    nb: "🇳🇴 Norsk", en: "🇬🇧 English", ar: "🇸🇦 العربية", so: "🇸🇴 Soomaali",
    tr: "🇹🇷 Türkçe", ku: "☀️ Kurdî", ur: "🇵🇰 اردو", fa: "🇦🇫 دری", ps: "🇦🇫 پښتو"
  };

  function renderAdmStats(forceReload) {
    const box = document.getElementById("adm-stats");
    if (!box) return;
    if (!isPrimaryAdminOnly()) {
      box.innerHTML = "";
      return;
    }
    const lang = getLang();
    const ST = STATS_UI_9[lang] || STATS_UI_9.nb;
    const isRtl = ["ar", "ur", "fa", "ps"].includes(lang);

    if (forceReload || !_statsCloudCache) {
      box.innerHTML = `<div class="alert-box alert-info">${escapeHtml(ST.loading)}</div>`;
      if (!window.NKS_FIREBASE || typeof window.NKS_FIREBASE.fetchVisitorStatsCloud !== "function") {
        box.innerHTML = buildSystemHealthHubHtml(lang) + `<div class="alert-box alert-warn">${escapeHtml(ST.signInWarn)}</div>`;
        bindSystemHealthHubEvents(lang);
        return;
      }
      window.NKS_FIREBASE.fetchVisitorStatsCloud().then((res) => {
        _statsCloudCache = res;
        renderAdmStats(false);
      });
      return;
    }

    const res = _statsCloudCache;
    if (!res || !res.ok) {
      const isDenied = /permission|denied/i.test(String((res && res.reason) || ""));
      box.innerHTML = buildSystemHealthHubHtml(lang) + `
        <div class="alert-box alert-warn adm-u-225">
          <strong>${escapeHtml(isDenied ? ST.rulesWarnHead : ST.signInWarn)}</strong>
          ${isDenied ? `<p class="adm-u-226">${escapeHtml(ST.rulesWarnBody)}</p>` : ""}
        </div>
        <button type="button" class="btn btn-primary btn-sm adm-u-227" id="adm-stats-retry">${escapeHtml(ST.btnRefresh)}</button>`;
      bindSystemHealthHubEvents(lang);
      document.getElementById("adm-stats-retry")?.addEventListener("click", () => renderAdmStats(true));
      return;
    }

    const todayIso = typeof getHarstadTodayISO === "function" ? getHarstadTodayISO() : new Date().toISOString().slice(0, 10);
    const curMonthId = "m_" + todayIso.slice(0, 7);
    const curDayKey = "d_" + todayIso.slice(8, 10);
    const months = Array.isArray(res.months) ? res.months : [];
    const summaryData = (res.summary && typeof res.summary === "object") ? res.summary : {};
    const curMonthObj = months.find(m => m.id === curMonthId);
    const curMonthData = curMonthObj ? curMonthObj.data : {};

    if (_statsSelectedPeriod !== "summary" && !months.some(m => m.id === _statsSelectedPeriod)) {
      _statsSelectedPeriod = "summary";
    }
    const activeDoc = _statsSelectedPeriod === "summary"
      ? summaryData
      : ((months.find(m => m.id === _statsSelectedPeriod) || {}).data || {});

    const todayVisits = Number(curMonthData[curDayKey]) || 0;
    const totalVisits = Number(summaryData.visits) || 0;
    const mobCnt = Number(activeDoc.dev_mobile) || 0;
    const deskCnt = Number(activeDoc.dev_desktop) || 0;
    const devTot = mobCnt + deskCnt;
    const mobPct = devTot > 0 ? Math.round((mobCnt / devTot) * 100) : 0;
    const deskPct = devTot > 0 ? (100 - mobPct) : 0;

    // Month-over-Month Growth Comparison
    const getPrevYm = (ym) => {
      const [yy, mm] = String(ym || "").split("-").map(Number);
      if (!yy || !mm) return "";
      const prevY = mm === 1 ? (yy - 1) : yy;
      const prevM = mm === 1 ? 12 : (mm - 1);
      return `${prevY}-${String(prevM).padStart(2, "0")}`;
    };
    const compareYm = _statsSelectedPeriod === "summary" ? todayIso.slice(0, 7) : _statsSelectedPeriod.slice(2);
    const prevYm = getPrevYm(compareYm);
    const compareMoObj = months.find(m => m.id === ("m_" + compareYm));
    const prevMoObj = months.find(m => m.id === ("m_" + prevYm));
    const compareMoVisits = compareMoObj ? (Number(compareMoObj.data.visits) || 0) : 0;
    const prevMoVisits = prevMoObj ? (Number(prevMoObj.data.visits) || 0) : 0;
    let growthBadgeHtml = "";
    let growthPlainText = "";
    if (prevMoVisits > 0) {
      const gPct = Math.round(((compareMoVisits - prevMoVisits) / prevMoVisits) * 100);
      const cls = gPct > 0 ? "is-up" : (gPct < 0 ? "is-down" : "is-flat");
      const arrow = gPct > 0 ? "▲ +" : (gPct < 0 ? "▼ " : "• ");
      growthPlainText = `${arrow}${gPct}% (${ST.vsPrevMo} ${prevYm}: ${prevMoVisits})`;
      growthBadgeHtml = `<div class="adm-stats-growth-pill ${cls}" title="${escapeHtml(ST.vsPrevMo)} ${escapeHtml(prevYm)}: ${prevMoVisits}"><span dir="ltr">${arrow}${gPct}%</span> <span>${escapeHtml(ST.vsPrevMo)}</span></div>`;
    } else if (compareMoVisits > 0) {
      growthPlainText = ST.firstMonth;
      growthBadgeHtml = `<div class="adm-stats-growth-pill is-flat">✨ ${escapeHtml(ST.firstMonth)}</div>`;
    }

    // 1. All Site Sections (sorted descending)
    const secRows = [];
    Object.keys(activeDoc).forEach((k) => {
      if (!k.startsWith("sec_")) return;
      const cnt = Number(activeDoc[k]) || 0;
      if (cnt <= 0) return;
      const sk = k.slice(4);
      const lblObj = STATS_SEC_9[sk];
      const lbl = lblObj ? (lblObj[lang] || lblObj.nb) : sk;
      secRows.push({ key: sk, label: lbl, count: cnt });
    });
    // Backward-compatible fallback: if visits > 0 from v11.66/v11.67 before sec_home existed, show Homepage count cleanly
    if (!secRows.some(r => r.key === "home") && (Number(activeDoc.visits) || 0) > 0) {
      secRows.push({ key: "home", label: STATS_SEC_9.home[lang] || STATS_SEC_9.home.nb, count: Number(activeDoc.visits) || 0 });
    }
    secRows.sort((a, b) => b.count - a.count);
    const totalSecViews = secRows.reduce((acc, r) => acc + r.count, 0);
    const maxSecCount = secRows.length ? secRows[0].count : 1;

    // 2. Detailed Sub-Sections (Harstad Guide, Bylaws, Encyclopedia/Guides, Services)
    const activeSubDoc = _statsSelectedPeriod === "summary"
      ? (res.subSections || {})
      : ((res.subMonths && res.subMonths[_statsSelectedPeriod.slice(2)]) || {});
    const extractSubGroup = (prefixes) => {
      const list = [];
      Object.keys(activeSubDoc).forEach((k) => {
        if (!k.startsWith("s_")) return;
        const sk = k.slice(2);
        if (!prefixes.some(p => sk.startsWith(p))) return;
        const cnt = Number(activeSubDoc[k]) || 0;
        if (cnt <= 0) return;
        const lObj = STATS_SUB_9[sk];
        list.push({ key: sk, label: lObj ? (lObj[lang] || lObj.nb) : sk, count: cnt });
      });
      list.sort((a, b) => b.count - a.count);
      return list;
    };
    const subGroups = [
      { id: "harstad",  title: ST.grpHarstad,  rows: extractSubGroup(["hg_"]) },
      { id: "bylaws",   title: ST.grpBylaws,   rows: extractSubGroup(["byl_"]) },
      { id: "enc",      title: ST.grpEnc,      rows: extractSubGroup(["enc_", "guide_"]) },
      { id: "services", title: ST.grpServices, rows: extractSubGroup(["mq_", "zk_", "dl_", "dn_", "ab_", "ct_", "mem_"]) }
    ];
    const totalSubClicks = subGroups.reduce((acc, g) => acc + g.rows.reduce((a, r) => a + r.count, 0), 0);

    // 3. Top 10 Most Read Encyclopedia Topics
    const activeEncDoc = _statsSelectedPeriod === "summary"
      ? (res.encTopics || {})
      : ((res.encMonths && res.encMonths[_statsSelectedPeriod.slice(2)]) || {});
    const rawEncPairs = [];
    Object.keys(activeEncDoc).forEach((k) => {
      if (!k.startsWith("t_")) return;
      const cnt = Number(activeEncDoc[k]) || 0;
      if (cnt > 0) rawEncPairs.push({ id: k.slice(2), count: cnt });
    });
    rawEncPairs.sort((a, b) => b.count - a.count);
    const topEncPairs = rawEncPairs.slice(0, 10);
    if (topEncPairs.length > 0 && !_statsEncLoadedOnce && typeof window.NKS_ENSURE_ENCYCLOPEDIA === "function") {
      const allModsLoaded = !!(window.NKS_ENCYCLOPEDIA_ENTRIES && window.NKS_DIALOGUE_ENTRIES && window.NKS_SCI_MIRACLES_ENTRIES && window.NKS_LANG_MIRACLES_ENTRIES);
      if (!allModsLoaded) {
        _statsEncLoadedOnce = true;
        window.NKS_ENSURE_ENCYCLOPEDIA().then(() => renderAdmStats(false));
      }
    }
    const encLookup = {};
    const registerEncArr = (arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((it) => { if (it && it.id) encLookup[it.id] = it; });
    };
    registerEncArr(window.NKS_ENCYCLOPEDIA_ENTRIES);
    registerEncArr(window.NKS_DIALOGUE_ENTRIES);
    registerEncArr(window.NKS_SCI_MIRACLES_ENTRIES);
    registerEncArr(window.NKS_LANG_MIRACLES_ENTRIES);
    registerEncArr(STORE && STORE.settings && STORE.settings.customEncyclopedia);
    const encCmsOv = (STORE && STORE.settings && STORE.settings.siteCms && STORE.settings.siteCms.encyclopediaOverrides) || {};
    const encCatToStatsKey = {
      dialogue_apologetics: "enc_dialogue",
      scientific_miracles: "enc_science",
      linguistic_miracles: "enc_lang",
      north_norway: "enc_north",
      foundations: "enc_foundations"
    };
    const topEncRows = topEncPairs.map((p) => {
      const item = encLookup[p.id];
      const ov = encCmsOv[p.id];
      const titleTxt = (ov && ov.title && pickLang(ov.title, lang)) || (item && pickLang(item.title, lang)) || p.id;
      const catSk = item && encCatToStatsKey[item.cat];
      const catLbl = catSk && STATS_SEC_9[catSk] ? (STATS_SEC_9[catSk][lang] || STATS_SEC_9[catSk].nb) : "";
      return { id: p.id, title: titleTxt, catLabel: catLbl, count: p.count };
    });
    const totalTopEncReads = topEncRows.reduce((acc, r) => acc + r.count, 0);
    const maxEncReadCount = topEncRows.length ? topEncRows[0].count : 1;

    // 4. Languages & Weekly Peak Days & Daily Chart
    const langRows = [];
    ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"].forEach((lc) => {
      const cnt = Number(activeDoc["lang_" + lc]) || 0;
      if (cnt > 0) langRows.push({ lc, label: STATS_LANG_NAMES[lc] || lc.toUpperCase(), count: cnt });
    });
    langRows.sort((a, b) => b.count - a.count);
    const totalLangViews = langRows.reduce((acc, r) => acc + r.count, 0);

    const wkOrder = isRtl ? [6, 0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6, 0];
    const wkLabels = Array.isArray(ST.wkDays) && ST.wkDays.length === 7 ? ST.wkDays : ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const wkRows = wkOrder.map((di) => ({ idx: di, label: wkLabels[di], count: Number(activeDoc["w_" + di]) || 0 }));
    const wkTotal = wkRows.reduce((a, r) => a + r.count, 0);
    const wkMax = wkRows.reduce((m, r) => Math.max(m, r.count), 0);
    const wkPeakRow = wkMax > 0 ? wkRows.find(r => r.count === wkMax) : null;

    let dailyChartHtml = "";
    if (_statsSelectedPeriod !== "summary") {
      const ym = _statsSelectedPeriod.slice(2);
      const [yy, mm] = ym.split("-").map(Number);
      const daysInMo = (yy && mm) ? new Date(yy, mm, 0).getDate() : 31;
      const dayVals = [];
      let maxD = 1;
      for (let d = 1; d <= daysInMo; d++) {
        const dk = "d_" + String(d).padStart(2, "0");
        const v = Number(activeDoc[dk]) || 0;
        if (v > maxD) maxD = v;
        dayVals.push({ d, v });
      }
      dailyChartHtml = `
        <div class="cms-card adm-u-107">
          <h5 class="adm-u-027">${escapeHtml(ST.dailyHead)} (<span dir="ltr">${escapeHtml(ym)}</span>)</h5>
          <div class="adm-stats-daily-chart" dir="ltr">
            ${dayVals.map(it => {
              const hPct = it.v > 0 ? Math.max(8, Math.round((it.v / maxD) * 100)) : 2;
              return `<div class="adm-stats-day-col" title="${ym}-${String(it.d).padStart(2, "0")}: ${it.v}"><span class="adm-stats-day-val">${it.v > 0 ? it.v : ""}</span><div class="adm-stats-day-bar ${it.v > 0 ? "has-val" : ""}" data-adm-h="${hPct}"></div><span class="adm-stats-day-lbl">${it.d}</span></div>`;
            }).join("")}
          </div>
        </div>`;
    }

    // 1-Line Smart Executive Highlight Strip
    const nonHomeTop = secRows.find(r => r.key !== "home") || secRows[0] || null;
    const topHgRow = subGroups[0].rows[0] || null;
    const topEncFirst = topEncRows[0] || null;
    const execBits = [];
    if (nonHomeTop) execBits.push(`<strong>${escapeHtml(ST.execTopSec)}:</strong> ${escapeHtml(nonHomeTop.label)} (${nonHomeTop.count})`);
    if (topHgRow) execBits.push(`<strong>${escapeHtml(ST.execTopHg)}:</strong> ${escapeHtml(topHgRow.label)} (${topHgRow.count})`);
    if (topEncFirst) execBits.push(`<strong>${escapeHtml(ST.execTopTopic)}:</strong> ${escapeHtml(topEncFirst.title)} (${topEncFirst.count})`);
    if (wkPeakRow) execBits.push(`<strong>${escapeHtml(ST.wkPeak)}:</strong> ${escapeHtml(wkPeakRow.label)} (${wkPeakRow.count})`);
    const execStripHtml = execBits.length
      ? `<div class="adm-stats-exec-strip"><span>${escapeHtml(ST.execLead)}</span> ${execBits.join(" &nbsp;•&nbsp; ")}</div>`
      : "";

    // Build ONLY the active sub-tab panel (clean, fast, zero clutter!)
    let activePanelHtml = "";
    if (_statsActiveSubTab === "sections") {
      activePanelHtml = `
        <div class="cms-card">
          <h5 class="adm-u-027">${escapeHtml(ST.secHead)} (${secRows.length})</h5>
          ${secRows.length ? `
            <div class="table-responsive">
              <table class="data-table">
                <thead><tr><th>${escapeHtml(ST.colRank)}</th><th>${escapeHtml(ST.colSec)}</th><th>${escapeHtml(ST.colViews)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
                <tbody>
                  ${secRows.map((r, idx) => {
                    const share = totalSecViews > 0 ? Math.round((r.count / totalSecViews) * 100) : 0;
                    const barW = Math.max(4, Math.round((r.count / maxSecCount) * 100));
                    return `
                      <tr>
                        <td><strong>${idx + 1}</strong></td>
                        <td class="adm-u-182">
                          <div class="adm-u-228">${escapeHtml(r.label)}</div>
                          <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill" data-adm-w="${barW}"></div></div>
                        </td>
                        <td dir="ltr" class="adm-u-229">${r.count.toLocaleString()}</td>
                        <td dir="ltr">${share}%</td>
                      </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>` : `<div class="alert-box alert-info adm-u-085">${escapeHtml(ST.empty)}</div>`}
        </div>`;
    } else if (_statsActiveSubTab === "details") {
      activePanelHtml = `
        <div class="form-grid-2">
          ${subGroups.map((grp) => {
            const grpSum = grp.rows.reduce((a, r) => a + r.count, 0);
            const grpMax = grp.rows.length ? grp.rows[0].count : 1;
            return `
              <div class="cms-card">
                <div class="adm-u-230">
                  <h5 class="adm-u-231">${escapeHtml(grp.title)}</h5>
                  <span class="adm-stats-cat-chip" dir="ltr">${grpSum.toLocaleString()}</span>
                </div>
                ${grp.rows.length ? grp.rows.map((r) => {
                  const pct = grpSum > 0 ? Math.round((r.count / grpSum) * 100) : 0;
                  const barW = Math.max(5, Math.round((r.count / grpMax) * 100));
                  return `
                    <div class="adm-u-087">
                      <div class="adm-u-232">
                        <span>${escapeHtml(r.label)}</span>
                        <span dir="ltr" class="adm-u-017">${r.count.toLocaleString()} (${pct}%)</span>
                      </div>
                      <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill is-teal" data-adm-w="${barW}"></div></div>
                    </div>`;
                }).join("") : `<div class="adm-u-233">${escapeHtml(ST.subEmpty)}</div>`}
              </div>`;
          }).join("")}
        </div>`;
    } else if (_statsActiveSubTab === "topics") {
      activePanelHtml = `
        <div class="cms-card">
          <h5 class="adm-u-221">${escapeHtml(ST.topEncHead)}</h5>
          <p class="adm-u-234">${escapeHtml(ST.topEncHint)}</p>
          ${topEncRows.length ? `
            <div class="table-responsive">
              <table class="data-table">
                <thead><tr><th>${escapeHtml(ST.colRank)}</th><th>${escapeHtml(ST.colTopic)}</th><th>${escapeHtml(ST.colReads)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
                <tbody>
                  ${topEncRows.map((r, idx) => {
                    const share = totalTopEncReads > 0 ? Math.round((r.count / totalTopEncReads) * 100) : 0;
                    const barW = Math.max(4, Math.round((r.count / maxEncReadCount) * 100));
                    return `
                      <tr>
                        <td><strong>${idx + 1}</strong></td>
                        <td class="adm-u-235">
                          <div class="adm-u-236">
                            <div class="adm-u-038">${escapeHtml(r.title)} ${r.catLabel ? `<span class="adm-stats-cat-chip">${escapeHtml(r.catLabel)}</span>` : ""}</div>
                            <button type="button" class="btn btn-outline btn-sm adm-stats-open-enc adm-u-237" data-enc-id="${escapeHtml(r.id)}">${escapeHtml(ST.openCardBtn)}</button>
                          </div>
                          <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill is-teal" data-adm-w="${barW}"></div></div>
                        </td>
                        <td dir="ltr" class="adm-u-229">${r.count.toLocaleString()}</td>
                        <td dir="ltr">${share}%</td>
                      </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>` : `<div class="alert-box alert-info adm-u-085">${escapeHtml(ST.topEncEmpty)}</div>`}
        </div>`;
    } else {
      activePanelHtml = `
        <div class="form-grid-2">
          <div class="cms-card">
            <h5 class="adm-u-027">${escapeHtml(ST.langHead)}</h5>
            ${langRows.length ? langRows.map((r) => {
              const pct = totalLangViews > 0 ? Math.round((r.count / totalLangViews) * 100) : 0;
              return `
                <div class="adm-u-087">
                  <div class="adm-u-238">
                    <span>${escapeHtml(r.label)}</span>
                    <span dir="ltr">${r.count.toLocaleString()} (${pct}%)</span>
                  </div>
                  <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill is-teal" data-adm-w="${Math.max(4, pct)}"></div></div>
                </div>`;
            }).join("") : `<div class="adm-u-204">${escapeHtml(ST.empty)}</div>`}
          </div>
          <div class="cms-card">
            <h5 class="adm-u-027">${escapeHtml(ST.devHead)}</h5>
            ${devTot > 0 ? `
              <div class="adm-u-239">
                <div class="adm-u-240">
                  <span>${escapeHtml(ST.devMob)}</span>
                  <span dir="ltr">${mobCnt.toLocaleString()} (${mobPct}%)</span>
                </div>
                <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill" data-adm-w="${Math.max(4, mobPct)}"></div></div>
              </div>
              <div>
                <div class="adm-u-240">
                  <span>${escapeHtml(ST.devDesk)}</span>
                  <span dir="ltr">${deskCnt.toLocaleString()} (${deskPct}%)</span>
                </div>
                <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill is-teal" data-adm-w="${Math.max(4, deskPct)}"></div></div>
              </div>` : `<div class="adm-u-204">${escapeHtml(ST.empty)}</div>`}
          </div>
        </div>
        <div class="cms-card adm-u-107">
          <div class="adm-u-241">
            <h5 class="adm-u-166">${escapeHtml(ST.wkHead)}</h5>
            ${wkPeakRow ? `<span class="adm-stats-growth-pill is-up">⭐ ${escapeHtml(ST.wkPeak)}: ${escapeHtml(wkPeakRow.label)} (${wkPeakRow.count})</span>` : ""}
          </div>
          ${wkTotal > 0 ? `
            <div class="adm-stats-wk-grid">
              ${wkRows.map(r => {
                const hPct = wkMax > 0 && r.count > 0 ? Math.max(12, Math.round((r.count / wkMax) * 100)) : 4;
                const isPeak = wkPeakRow && r.idx === wkPeakRow.idx;
                return `<div class="adm-stats-wk-col ${isPeak ? "is-peak" : ""}"><span class="adm-stats-day-val" dir="ltr">${r.count}</span><div class="adm-stats-wk-bar-wrap"><div class="adm-stats-wk-bar ${isPeak ? "is-peak" : ""}" data-adm-h="${hPct}"></div></div><span class="adm-stats-wk-lbl">${escapeHtml(r.label)}</span></div>`;
              }).join("")}
            </div>` : `<div class="alert-box alert-info adm-u-085">${escapeHtml(ST.empty)}</div>`}
        </div>
        ${dailyChartHtml}`;
    }

    const updatedStr = activeDoc.updatedAt ? String(activeDoc.updatedAt).replace("T", " ").slice(0, 16) + " UTC" : "—";

    box.innerHTML = buildSystemHealthHubHtml(lang) + `
      <div class="adm-u-203">
        <h4 class="adm-u-166">${escapeHtml(ST.head)}</h4>
        <div class="adm-u-242">
          <select id="adm-stats-period" class="form-control adm-u-243">
            <option value="summary" ${_statsSelectedPeriod === "summary" ? "selected" : ""}>${escapeHtml(ST.periodAll)}</option>
            ${months.map(m => `<option value="${escapeHtml(m.id)}" ${_statsSelectedPeriod === m.id ? "selected" : ""}>${escapeHtml(ST.periodMonth)}: ${escapeHtml(m.month)} (${Number(m.data.visits) || 0})</option>`).join("")}
          </select>
          <button type="button" class="btn btn-outline btn-sm" id="adm-stats-refresh">${escapeHtml(ST.btnRefresh)}</button>
          <button type="button" class="btn btn-gold btn-sm" id="adm-stats-print">${escapeHtml(ST.btnPrint)}</button>
          <button type="button" class="btn btn-outline btn-sm" id="adm-stats-csv">${escapeHtml(ST.btnCsv)}</button>
          <button type="button" class="btn btn-danger btn-sm" id="adm-stats-reset">${escapeHtml(ST.btnReset)}</button>
        </div>
      </div>

      <div class="alert-box alert-info adm-u-128">
        🔒 ${escapeHtml(ST.sub)}
        <span class="adm-u-244">(${escapeHtml(ST.updatedLbl)}: <bdi dir="ltr">${escapeHtml(updatedStr)}</bdi>)</span>
      </div>

      <div class="adm-stats-kpis">
        <div class="adm-stats-kpi">
          <div class="adm-stats-kpi-lbl">${escapeHtml(ST.kpiToday)}</div>
          <div class="adm-stats-kpi-val" dir="ltr">${todayVisits.toLocaleString()}</div>
        </div>
        <div class="adm-stats-kpi">
          <div class="adm-stats-kpi-lbl">${escapeHtml(_statsSelectedPeriod === "summary" ? ST.kpiMonth : `${ST.periodMonth} (${compareYm})`)}</div>
          <div class="adm-stats-kpi-val" dir="ltr">${compareMoVisits.toLocaleString()}</div>
          ${growthBadgeHtml}
        </div>
        <div class="adm-stats-kpi is-gold">
          <div class="adm-stats-kpi-lbl">${escapeHtml(ST.kpiTotal)}</div>
          <div class="adm-stats-kpi-val" dir="ltr">${totalVisits.toLocaleString()}</div>
        </div>
        <div class="adm-stats-kpi">
          <div class="adm-stats-kpi-lbl">${escapeHtml(ST.kpiMobile)}</div>
          <div class="adm-stats-kpi-val" dir="ltr">${devTot > 0 ? mobPct + "%" : "—"}</div>
        </div>
      </div>

      ${execStripHtml}

      <div class="filter-pills adm-stats-subtabs adm-u-245">
        <button type="button" class="filter-pill ${_statsActiveSubTab === "sections" ? "active" : ""}" data-stats-sub="sections">${escapeHtml(ST.tabSections)} (${secRows.length})</button>
        <button type="button" class="filter-pill ${_statsActiveSubTab === "details" ? "active" : ""}" data-stats-sub="details">${escapeHtml(ST.tabDetails)} (${totalSubClicks})</button>
        <button type="button" class="filter-pill ${_statsActiveSubTab === "topics" ? "active" : ""}" data-stats-sub="topics">${escapeHtml(ST.tabTopics)} (${topEncRows.length})</button>
        <button type="button" class="filter-pill ${_statsActiveSubTab === "audience" ? "active" : ""}" data-stats-sub="audience">${escapeHtml(ST.tabAudience)}</button>
      </div>

      ${activePanelHtml}`;

    box.querySelectorAll("[data-stats-sub]").forEach((btn) => btn.addEventListener("click", () => {
      _statsActiveSubTab = btn.dataset.statsSub || "sections";
      renderAdmStats(false);
    }));
    box.querySelectorAll(".adm-stats-open-enc").forEach((btn) => btn.addEventListener("click", () => {
      const eid = btn.dataset.encId || "";
      if (eid && typeof window.NKS_PREVIEW_MODAL === "function") {
        window.NKS_PREVIEW_MODAL("modal-encyclopedia", { entryId: eid });
      }
    }));
    bindSystemHealthHubEvents(lang);
    document.getElementById("adm-stats-period")?.addEventListener("change", (ev) => {
      _statsSelectedPeriod = ev.target.value || "summary";
      renderAdmStats(false);
    });
    document.getElementById("adm-stats-refresh")?.addEventListener("click", () => renderAdmStats(true));
    document.getElementById("adm-stats-reset")?.addEventListener("click", async () => {
      if (!confirm(ST.resetConfirm)) return;
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.resetVisitorStatsCloud === "function") {
        const ok = await window.NKS_FIREBASE.resetVisitorStatsCloud();
        if (ok) {
          _statsCloudCache = null;
          if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ST.resetOk, "success", 3200);
          renderAdmStats(true);
        }
      }
    });
    document.getElementById("adm-stats-csv")?.addEventListener("click", () => {
      const periodLbl = _statsSelectedPeriod === "summary" ? "all-time" : _statsSelectedPeriod.slice(2);
      const subCsvRows = [];
      subGroups.forEach((g) => {
        const gTot = g.rows.reduce((a, r) => a + r.count, 0);
        g.rows.forEach((r) => subCsvRows.push([periodLbl, g.title, r.label, String(r.count), (gTot > 0 ? Math.round((r.count / gTot) * 100) : 0) + "%"]));
      });
      const rowsCsv = [
        ["Period", "Category", "Item", "Count", "Share%"],
        [periodLbl, "Summary", "Total Visits", String(Number(activeDoc.visits) || 0), "100%"],
        [periodLbl, "Device", "Mobile", String(mobCnt), mobPct + "%"],
        [periodLbl, "Device", "Desktop", String(deskCnt), deskPct + "%"],
        ...(growthPlainText ? [[periodLbl, "Growth", `MoM (${compareYm} vs ${prevYm})`, String(compareMoVisits), growthPlainText]] : []),
        ...secRows.map(r => [periodLbl, "Site Section", r.label, String(r.count), (totalSecViews > 0 ? Math.round((r.count / totalSecViews) * 100) : 0) + "%"]),
        ...subCsvRows,
        ...topEncRows.map(r => [periodLbl, "Top Encyclopedia Topic", r.title, String(r.count), (totalTopEncReads > 0 ? Math.round((r.count / totalTopEncReads) * 100) : 0) + "%"]),
        ...langRows.map(r => [periodLbl, "Language", r.lc, String(r.count), (totalLangViews > 0 ? Math.round((r.count / totalLangViews) * 100) : 0) + "%"]),
        ...wkRows.filter(r => r.count > 0).map(r => [periodLbl, "Weekday", r.label, String(r.count), (wkTotal > 0 ? Math.round((r.count / wkTotal) * 100) : 0) + "%"])
      ];
      const csvText = "\uFEFF" + rowsCsv.map(row => row.map(c => `"${String(sanitizeCsvCell(c)).replace(/"/g, '""')}"`).join(",")).join("\r\n");
      const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `NKS-Harstad-Detailed-Stats-${periodLbl}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => { try { URL.revokeObjectURL(url); } catch {} }, 2500);
    });
    document.getElementById("adm-stats-print")?.addEventListener("click", () => {
      const periodTitle = _statsSelectedPeriod === "summary" ? ST.periodAll : `${ST.periodMonth}: ${_statsSelectedPeriod.slice(2)}`;
      const stripIco = (s) => String(s || "").replace(/^[^\w\u0600-\u06FF]+/u, "").trim();
      const subTablesHtml = subGroups.filter(g => g.rows.length).map((g) => {
        const gTot = g.rows.reduce((a, r) => a + r.count, 0);
        return `
          <h3 class="adm-u-246">${escapeHtml(g.title)}</h3>
          <table class="print-prayer-table nks-ink-save-table">
            <thead><tr><th>${escapeHtml(ST.colRank)}</th><th>${escapeHtml(ST.colSec)}</th><th>${escapeHtml(ST.colViews)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
            <tbody>
              ${g.rows.map((r, idx) => `<tr><td>${idx + 1}</td><td>${escapeHtml(r.label)}</td><td dir="ltr">${r.count}</td><td dir="ltr">${gTot > 0 ? Math.round((r.count / gTot) * 100) : 0}%</td></tr>`).join("")}
            </tbody>
          </table>`;
      }).join("");
      const bodyHtml = `
        <div class="adm-u-247">
          <div class="adm-u-248">
            <div class="adm-u-249">${escapeHtml(ST.kpiToday)}</div>
            <div class="adm-u-250" dir="ltr">${todayVisits}</div>
          </div>
          <div class="adm-u-248">
            <div class="adm-u-249">${escapeHtml(_statsSelectedPeriod === "summary" ? ST.kpiMonth : `${ST.periodMonth} (${compareYm})`)}</div>
            <div class="adm-u-250" dir="ltr">${compareMoVisits}</div>
            ${growthPlainText ? `<div class="adm-u-251">${escapeHtml(growthPlainText)}</div>` : ""}
          </div>
          <div class="adm-u-248">
            <div class="adm-u-249">${escapeHtml(ST.kpiTotal)}</div>
            <div class="adm-u-250" dir="ltr">${totalVisits}</div>
          </div>
          <div class="adm-u-248">
            <div class="adm-u-249">${escapeHtml(ST.kpiMobile)}</div>
            <div class="adm-u-250" dir="ltr">${devTot > 0 ? mobPct + "%" : "—"}</div>
          </div>
        </div>
        <h3 class="adm-u-252">${escapeHtml(ST.secHead)}</h3>
        <table class="print-prayer-table nks-ink-save-table">
          <thead><tr><th>${escapeHtml(ST.colRank)}</th><th>${escapeHtml(ST.colSec)}</th><th>${escapeHtml(ST.colViews)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
          <tbody>
            ${secRows.map((r, idx) => `<tr><td>${idx + 1}</td><td>${escapeHtml(r.label)}</td><td dir="ltr">${r.count}</td><td dir="ltr">${totalSecViews > 0 ? Math.round((r.count / totalSecViews) * 100) : 0}%</td></tr>`).join("")}
          </tbody>
        </table>
        ${subTablesHtml}
        ${topEncRows.length ? `
          <h3 class="adm-u-253">${escapeHtml(ST.topEncHead)}</h3>
          <table class="print-prayer-table nks-ink-save-table">
            <thead><tr><th>${escapeHtml(ST.colRank)}</th><th>${escapeHtml(ST.colTopic)}</th><th>${escapeHtml(ST.colReads)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
            <tbody>
              ${topEncRows.map((r, idx) => `<tr><td>${idx + 1}</td><td>${escapeHtml(r.title)}</td><td dir="ltr">${r.count}</td><td dir="ltr">${totalTopEncReads > 0 ? Math.round((r.count / totalTopEncReads) * 100) : 0}%</td></tr>`).join("")}
            </tbody>
          </table>` : ""}
        <h3 class="adm-u-253">${escapeHtml(ST.langHead)}</h3>
        <table class="print-prayer-table nks-ink-save-table">
          <thead><tr><th>${escapeHtml(ST.langHead)}</th><th>${escapeHtml(ST.colViews)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
          <tbody>
            ${langRows.map(r => `<tr><td>${escapeHtml(r.label)}</td><td dir="ltr">${r.count}</td><td dir="ltr">${totalLangViews > 0 ? Math.round((r.count / totalLangViews) * 100) : 0}%</td></tr>`).join("")}
          </tbody>
        </table>
        ${wkTotal > 0 ? `
          <h3 class="adm-u-253">${escapeHtml(ST.wkHead)}</h3>
          <table class="print-prayer-table nks-ink-save-table">
            <thead><tr><th>${escapeHtml(ST.wkHead)}</th><th>${escapeHtml(ST.colViews)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
            <tbody>
              ${wkRows.map(r => `<tr><td>${escapeHtml(r.label)}</td><td dir="ltr">${r.count}</td><td dir="ltr">${wkTotal > 0 ? Math.round((r.count / wkTotal) * 100) : 0}%</td></tr>`).join("")}
            </tbody>
          </table>` : ""}`;
      const html = typeof window.NKS_BUILD_PRINT_LAYOUT === "function"
        ? window.NKS_BUILD_PRINT_LAYOUT({
            title: `${stripIco(ST.head)} — ${stripIco(periodTitle)}`,
            bodyHtml,
            directUrl: "https://norkultursenter.no/",
            isRtl
          })
        : bodyHtml;
      if (typeof window.NKS_PRINT_OR_PDF === "function") {
        window.NKS_PRINT_OR_PDF(html, `NKS-Harstad-Detailed-Stats-${_statsSelectedPeriod === "summary" ? "all" : _statsSelectedPeriod.slice(2)}.pdf`, stripIco(ST.head));
      }
    });
  }


  window.__NKS_ADM_MODS = window.__NKS_ADM_MODS || {};
  window.__NKS_ADM_MODS.archive_stats = { renderAdmPubArchive, renderAdmStats };
})();
