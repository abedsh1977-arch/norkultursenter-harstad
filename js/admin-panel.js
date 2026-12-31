/* ==========================================================================
   NOR KULTURSENTER — MODULAR ADMIN CORE ORCHESTRATOR (v11.16)
   Lean core (~75 KB) loaded on Admin login; tab modules load lazily on-demand:
     - js/admin-mod-content.js    (News, Ticker, Dhikr, Gallery, Greetings)
     - js/admin-mod-community.js  (Quran School, Members, SMS, Community/Mosque)
     - js/admin-mod-governance.js (Settings, Display, Users, Storage, Pub Archive)
     - js/admin-cms.js            (Universal Site Text Editor)
   ========================================================================== */
(function () {
  window.__NKS_VER_ADMIN = "12.84";
  const B = window.__NKS_ADM_BRIDGE;
  if (!B) return;
  const {
    LANGS, STORE, ADMIN_PERMISSION_DEFS, ALL_TAB_KEYS, DEFAULT_GREETINGS, DEFAULT_GALLERY_PHOTOS, DEFAULT_JANAZAH_CONFIG,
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
    getStorageQuotaMetrics, migrateAllBase64ToCloud, syncNewsPhotoToGallery, tAdm, tMain, wasRegisteredBefore15, watermarkImgHtml
  } = B;


  function toast(msg, type, durationMs) {
    if (typeof window.NKS_TOAST === "function") {
      try { window.NKS_TOAST(String(msg || ""), type || "info", durationMs || 4200); } catch {}
    }
  }

  function renderPermIconHtml(def) {
    if (!def) return "";
    if (def.iconImg) {
      return `<img src="${escapeHtml(def.iconImg)}?v=12.84" class="nks-ico-inline" alt="" width="16" height="16" loading="lazy" />`;
    }
    return escapeHtml(def.icon || "");
  }

  const ADM_EXT9 = {
    langReady: {
      nb: (n) => `Språk klare (${n}/9):`, en: (n) => `Languages Ready (${n}/9):`, ar: (n) => `اكتمال اللغات (${n}/9):`,
      so: (n) => `Luqadaha diyaarka ah (${n}/9):`, tr: (n) => `Hazır Diller (${n}/9):`, ku: (n) => `Zimanên Amade (${n}/9):`,
      ur: (n) => `تیار زبانیں (${n}/9):`, fa: (n) => `زبان‌های تکمیل‌شده (${n}/9):`, ps: (n) => `چمتو ژبې (${n}/9):`
    },
    pubStatus: { nb: "Publiseringsstatus", en: "Publish Status", ar: "حالة النشر", so: "Xaaladda Daabacaadda", tr: "Yayın Durumu", ku: "Rewşa Weşandinê", ur: "اشاعت کی حیثیت", fa: "وضعیت انتشار", ps: "د خپرولو حالت" },
    pubLive: { nb: "Publisert", en: "Published (Live)", ar: "منشور على الموقع", so: "La daabacay (Toos)", tr: "Yayında", ku: "Weşandî (Zindî)", ur: "شائع شدہ (لائیو)", fa: "منتشرشده در سایت", ps: "خپور شوی (ژوندی)" },
    pubDraft: { nb: "Utkast (Skjult)", en: "Draft (Hidden)", ar: "مسودة (مخفي عن الزوار)", so: "Qabyo (Qarsoon)", tr: "Taslak (Gizli)", ku: "Reşnivîs (Veşartî)", ur: "مسودہ (پوشیدہ)", fa: "پیش‌نویس (مخفی)", ps: "مسوده (پټ)" },
    schedPub: { nb: "Planlagt publiseringsdato (valgfritt)", en: "Schedule Auto-Publish Date (Optional)", ar: "جدولة النشر التلقائي (اختياري)", so: "Taariikhda Daabacaadda Tooska ah (Ikhtiyaari)", tr: "Otomatik Yayın Tarihi (İsteğe bağlı)", ku: "Dîroka Weşandina Xweber (Bijarte)", ur: "خودکار اشاعت کی تاریخ (اختیاری)", fa: "زمان‌بندی انتشار خودکار (اختیاری)", ps: "د اتومات خپرولو نېټه (اختیاري)" },
    previewBtn: { nb: "Forhåndsvis kort", en: "Preview Card", ar: "معاينة قبل النشر", so: "Eeg Kaarka", tr: "Kartı Önizle", ku: "Pêşdîtina Kartê", ur: "کارڈ کا پیش نظارہ", fa: "پیش‌نمایش کارت", ps: "د کارت مخکتنه" },
    previewHead: { nb: "Forhåndsvisning av nyhetskort:", en: "Live Card Preview:", ar: "معاينة بطاقة الخبر كما ستظهر للزوار:", so: "Muuqaalka kaarka wararka:", tr: "Canlı Haber Kartı Önizlemesi:", ku: "Pêşdîtina Zindî ya Karta Nûçeyê:", ur: "خبروں کے کارڈ کا لائیو پیش نظارہ:", fa: "پیش‌نمایش زنده کارت خبر:", ps: "د خبر کارت ژوندۍ کتنه:" },
    waShare: { nb: "💬 WhatsApp-delingsknapper (hele nettstedet)", en: "💬 WhatsApp Share Buttons (Site-wide)", ar: "💬 أزرار مشاركة واتساب (كامل الموقع)", so: "💬 Badhamada Wadaagga WhatsApp (Bogga oo dhan)", tr: "💬 WhatsApp Paylaşım Düğmeleri (Tüm Site)", ku: "💬 Bişkokên Parvekirina WhatsApp (Hemû Malper)", ur: "💬 واٹس ایپ شیئر بٹن (پوری سائٹ)", fa: "💬 دکمه‌های اشتراک واتساپ (کل سایت)", ps: "💬 د واټساپ شریکولو تڼۍ (ټول سایټ)" },
    ftLegal: { nb: "⚖️ Bunnmeny: Juridisk & Åpenhet", en: "⚖️ Footer Legal & Transparency Column", ar: "⚖️ عمود المعلومات القانونية في التذييل", so: "⚖️ Tiirka Sharciga & Daahfurnaanta (Hoose)", tr: "⚖️ Alt Bilgi: Hukuki ve Şeffaflık Sütunu", ku: "⚖️ Stûna Yasayî û Zelaliyê (Jêrîn)", ur: "⚖️ فوٹر: قانونی اور شفافیت کالم", fa: "⚖️ ستون حقوقی و شفافیت در پاورقی", ps: "⚖️ د پاورقي حقوقي او روڼتیا برخه" },
    annArch: { nb: "📂 Årsrapporter & åpenhetsarkiv", en: "📂 Annual Transparency Archive", ar: "📂 الأرشيف السنوي والشفافية", so: "📂 Kaydka Warbixinnada Sannadlaha", tr: "📂 Yıllık Şeffaflık Arşivi", ku: "📂 Arşîva Salane û Zelalî", ur: "📂 سالانہ شفافیت آرکائیو", fa: "📂 آرشیف سالانه و شفافیت", ps: "📂 کلنی آرشیف او روڼتیا" },
    annArchSub: { nb: "📂 Dokumenter i årsarkivet (enkeltvis):", en: "📂 Annual Archive Documents (Individual):", ar: "📂 مستندات الأرشيف السنوي (إظهار/إخفاء فردي):", so: "📂 Dukumeentiyada Kaydka Sannadka (Mid mid):", tr: "📂 Yıllık Arşiv Belgeleri (Tek Tek):", ku: "📂 Belgeyên Arşîva Salane (Yek bi yek):", ur: "📂 سالانہ آرکائیو دستاویزات (انفرادی):", fa: "📂 اسناد آرشیف سالانه (نمایش/مخفی فردی):", ps: "📂 د کلني آرشیف اسناد (جلا جلا):" },
    hgPrep: { nb: "🛡️ Egenberedskap (DSB)", en: "🛡️ Self-Preparedness (DSB)", ar: "🛡️ الاستعداد الذاتي للطوارئ (DSB)", so: "🛡️ U-diyaargarowga Degdegga (DSB)", tr: "🛡️ Acil Durum Hazırlığı (DSB)", ku: "🛡️ Amadekariya Lezgîn (DSB)", ur: "🛡️ ہنگامی تیاری (DSB)", fa: "🛡️ آمادگی اضطراری (DSB)", ps: "🛡️ د بیړنیو حالاتو چمتووالی (DSB)" },
    fuelStSub: { nb: "Drivstoffstasjoner i Harstad (enkeltvis):", en: "Harstad Fuel Stations (Individual Show/Hide):", ar: "محطات الوقود في هارستاد (إظهار/إخفاء فردي):", so: "Kaalimaha Shidaalka Harstad (Mid mid):", tr: "Harstad Akaryakıt İstasyonları (Tek Tek):", ku: "Îstasyonên Şewatê li Harstad (Yek bi yek):", ur: "ہارسٹاڈ ایندھن اسٹیشنز (انفرادی):", fa: "ایستگاه‌های تیل هارستاد (فردی):", ps: "د هارسټاد د تیلو پمپونه (جلا جلا):" },
    auditTitle: { nb: "📋 Aktivitetslogg for administratorer (siste 25)", en: "📋 Admin Activity Audit Log (Last 25 Actions)", ar: "📋 سجل نشاط المشرفين (آخر 25 عملية)", so: "📋 Diiwaanka Hawlaha Maamulka (25-kii u dambeeyay)", tr: "📋 Yönetici İşlem Günlüğü (Son 25 İşlem)", ku: "📋 Tomara Çalakiyên Rêveberan (25 yên dawî)", ur: "📋 منتظم کی سرگرمیوں کا ریکارڈ (آخری 25)", fa: "📋 گزارش فعالیت مدیران (۲۵ مورد آخر)", ps: "📋 د مدیرانو د فعالیتونو ریکارډ (وروستي ۲۵)" },
    clearLog: { nb: "Tøm logg", en: "Clear Log", ar: "مسح السجل", so: "Nadiifi", tr: "Günlüğü Temizle", ku: "Tomarê Paqij bike", ur: "ریکارڈ صاف کریں", fa: "پاک کردن گزارش", ps: "ریکارډ پاکول" },
    bmTypeLbl:  { nb: "Medlemstype", en: "Member Category", ar: "نوع العضوية في المجلس", so: "Nooca Xubinnimada", tr: "Üyelik Türü", ku: "Cureyê Endamtiyê", ur: "رکنیت کی قسم", fa: "نوع عضویت در هیئت مدیره", ps: "د غړیتوب ډول" },
    bmRegOpt:   { nb: "Fast styremedlem (1–7, inkl. nestleder)", en: "Regular Board Member (1–7, incl. Vice Chair)", ar: "عضو أساسي (1–7، بمن فيهم نائب الرئيس)", so: "Xubin Rasmi ah (1–7, oo uu ku jiro Ku-xigeenka)", tr: "Asıl Üye (1–7, Bşk. Yrd. dahil)", ku: "Endamê Sereke (1–7, Cîgirê Serok jî)", ur: "بنیادی رکن (1–7، بشمول نائب صدر)", fa: "عضو اصلی (۱–۷، شامل نایب رئیس)", ps: "اصلي غړی (۱–۷، د مرستیال په ګډون)" },
    bmDepOpt:   { nb: "Varamedlem / Reserve (1–3)", en: "Reserve / Alternate Member (1–3)", ar: "عضو احتياط إضافي (1–3)", so: "Xubin Kayd ah (1–3)", tr: "Yedek Üye (1–3)", ku: "Endamê Yedek (1–3)", ur: "احتیاطی / متبادل رکن (1–3)", fa: "عضو علی‌البدل / احتیاطی (۱–۳)", ps: "اضافي احتیاطي غړی (۱–۳)" },
    bmOrderLbl: { nb: "Rekkefølge (nr.)", en: "Display Order (#)", ar: "ترتيب العرض (رقم)", so: "Nambarka Kala-horreynta", tr: "Görüntüleme Sırası", ku: "Rêza Nîşandanê", ur: "ترتیب نمبر", fa: "ترتیب نمایش (شماره)", ps: "د ښودلو ترتیب (شمېره)" },
    bmRegHead:  { nb: "Faste styremedlemmer", en: "Regular Board Members", ar: "الأعضاء الأساسيون في مجلس الإدارة", so: "Xubnaha Rasmiga ah", tr: "Asıl Yönetim Kurulu Üyeleri", ku: "Endamên Sereke", ur: "بنیادی ارکان", fa: "اعضای اصلی هیئت مدیره", ps: "اصلي غړي" },
    bmDepHead:  { nb: "Varamedlemmer (Reserve)", en: "Reserve Board Members", ar: "الأعضاء الاحتياطيون لمجلس الإدارة", so: "Xubnaha Kaydka", tr: "Yedek Yönetim Kurulu Üyeleri", ku: "Endamên Yedek", ur: "احتیاطی / متبادل ارکان", fa: "اعضای علی‌البدل (احتیاطی)", ps: "احتیاطي غړي" },
    bmRegTag:   { nb: "Fast", en: "Regular", ar: "أساسي", so: "Rasmi", tr: "Asıl", ku: "Sereke", ur: "بنیادی", fa: "اصلی", ps: "اصلي" },
    bmDepTag:   { nb: "Vara", en: "Reserve", ar: "احتياط", so: "Kayd", tr: "Yedek", ku: "Yedek", ur: "احتیاطی", fa: "علی‌البدل", ps: "احتیاطي" },
    bmSaveEdit: { nb: "💾 Lagre endring", en: "💾 Save Changes", ar: "💾 حفظ التعديل", so: "💾 Kaydi isbeddelka", tr: "💾 Değişiklikleri Kaydet", ku: "💾 Guhertinê Tomar bike", ur: "💾 ترمیم محفوظ کریں", fa: "💾 ذخیره تغییرات", ps: "💾 بدلون ثبت کړئ" },
    bmCancel:   { nb: "Avbryt", en: "Cancel", ar: "إلغاء", so: "Jooji", tr: "İptal", ku: "Betal bike", ur: "منسوخ", fa: "انصراف", ps: "لغوه" },
    bmCommLbl:  { nb: "Fagkomité (Arbeidsplan 2026–2028)", en: "Specialized Committee (2026–2028 Plan)", ar: "اللجنة التخصصية المُشرف عليها (خطة 2026–2028)", so: "Guddiga Hoosaadka (Qorshaha 2026–2028)", tr: "Sorumlu Olduğu Uzmanlık Komitesi (2026–2028)", ku: "Komîteya Pisporî ya Berpirs (Plana 2026–2028)", ur: "نگرانی کی خصوصی کمیٹی (منصوبہ 2026–2028)", fa: "کمیته تخصصی تحت سرپرستی (برنامه ۲۰۲۶–۲۰۲۸)", ps: "تخصصي کمېټه چې څارنه یې کوي (پلان ۲۰۲۶–۲۰۲۸)" },
    bmCommNone: { nb: "— Ingen fast komité (Leder / Nestleder / Vara)", en: "— No specific committee (Chair / Vice Chair / Reserve)", ar: "— بدون لجنة محددة (الرئيس / نائب الرئيس / احتياط)", so: "— Guddi gaar ah ma laha (Guddoomiye / Kayd)", tr: "— Belirli komite yok (Başkan / Yedek)", ku: "— Bê komîteya taybet (Serok / Yedek)", ur: "— کوئی مخصوص کمیٹی نہیں (صدر / نائب صدر / احتیاطی)", fa: "— بدون کمیته مشخص (رئیس / نایب رئیس / علی‌البدل)", ps: "— بې له ځانګړې کمېټې (رئیس / مرستیال / احتیاطي)" },
    bmFillComm: { nb: "Fyll inn offisiell rolle og oppgaver for valgt komité", en: "Auto-fill Official Role & Tasks for Selected Committee", ar: "تعبئة الدور والمهام الرسمية للجنة المختارة", so: "Buuxi doorka iyo hawlaha rasmiga ah ee guddiga", tr: "Seçili Komitenin Resmi Rol ve Görevlerini Doldur", ku: "Rol û erkên fermî yên komîteyê bixweber dagire", ur: "منتخب کمیٹی کا سرکاری کردار اور ذمہ داریاں بھریں", fa: "تکمیل خودکار نقش و وظایف رسمی کمیته انتخاب‌شده", ps: "د ټاکل شوې کمېټې رسمي رول او دندې ډکول" },
    prRamadan: {
      nb: "🌙 Knapp for Ramadan-bønnetabell (30 dager)",
      en: "🌙 Ramadan Prayer Timetable Button (30 Days)",
      ar: "🌙 زر إمساكية ومواقيت شهر رمضان (30 يوماً)",
      so: "🌙 Badhanka Jadwalka Ramadaan (30 Maalmood)",
      tr: "🌙 Ramazan İmsakiyesi Düğmesi (30 Gün)",
      ku: "🌙 Bişkoja Îmsakiyeya Remezanê (30 Roj)",
      ur: "🌙 رمضان اوقاتِ نماز بٹن (30 دن)",
      fa: "🌙 دکمه جدول اوقات ماه رمضان (۳۰ روز)",
      ps: "🌙 د رمضان د لمانځه جدول تڼۍ (۳۰ ورځې)"
    },
    installAppDisp: {
      nb: "📲 Knapp for «Installer app (PWA)» i toppmeny & bunntekst",
      en: "📲 «Install App (PWA)» Button in Header & Footer",
      ar: "📲 زر «تثبيت التطبيق (PWA)» في الشريط العلوي والتذييل",
      so: "📲 Badhanka «Rakib App-ka (PWA)» ee kor & hoos",
      tr: "📲 Üst Menü ve Alt Bilgide «Uygulamayı Yükle (PWA)» Düğmesi",
      ku: "📲 Bişkoka «Sepanê Saz bike (PWA)» li jor û jêr",
      ur: "📲 ہیڈر اور فوٹر میں «ایپ انسٹال کریں (PWA)» بٹن",
      fa: "📲 دکمه «نصب اپلیکیشن (PWA)» در سرصفحه و پاورقی",
      ps: "📲 په پورتنۍ او لاندینۍ برخه کې د «اپلیکیشن نصبول (PWA)» تڼۍ"
    },
    themeToggleDisp: {
      nb: "🌙 Knapp for mørk / lys modus i toppmeny",
      en: "🌙 Dark / Light Mode Toggle in Header",
      ar: "🌙 زر تبديل الوضع الليلي والنهاري في الشريط العلوي",
      so: "🌙 Badhanka habka habeenka / maalinta ee kor",
      tr: "🌙 Üst Menüde Karanlık / Aydınlık Mod Düğmesi",
      ku: "🌙 Bişkoka moda tarî / ronî li jor",
      ur: "🌙 ہیڈر میں ڈارک / لائٹ موڈ بٹن",
      fa: "🌙 دکمه حالت شب و روز در سرصفحه",
      ps: "🌙 په پورتنۍ برخه کې د شپې او ورځې حالت تڼۍ"
    },
        bdCommDisp: { nb: "📋 De 5 fagkomiteene i styrevinduet", en: "📋 5 Specialized Committees in Board Modal", ar: "📋 قسم اللجان الخمس التخصصية في نافذة مجلس الإدارة", so: "📋 5-ta Guddi Hoosaad ee daaqadda guddiga", tr: "📋 Yönetim Penceresinde 5 Uzmanlık Komitesi", ku: "📋 Beşa 5 Komîteyên Pisporî di pencereya desteyê de", ur: "📋 بورڈ ونڈو میں 5 خصوصی کمیٹیوں کا سیکشن", fa: "📋 بخش ۵ کمیته تخصصی در پنجره هیئت مدیره", ps: "📋 د مدیره پلاوي په کړکۍ کې د ۵ تخصصي کمېټو برخه" },
    encQRef:   { nb: "📖 Koranen (henvisning – valgfritt)", en: "📖 Quran Reference (optional)", ar: "📖 الدليل من القرآن الكريم (اختياري)", so: "📖 Caddeynta Qur'aanka (ikhtiyaari)", tr: "📖 Kur'an Delili (isteğe bağlı)", ku: "📖 Delîl ji Quranê (bijarte)", ur: "📖 قرآنی دلیل (اختیاری)", fa: "📖 دلیل از قرآن کریم (اختیاری)", ps: "📖 د قرآن دلیل (اختیاري)" },
    encHRef:   { nb: "📜 Autentisk Sunnah (henvisning – valgfritt)", en: "📜 Authentic Sunnah Reference (optional)", ar: "📜 الدليل من السنة الصحيحة (اختياري)", so: "📜 Sunnada Saxiixa (ikhtiyaari)", tr: "📜 Sahih Sünnet Delili (isteğe bağlı)", ku: "📜 Delîl ji Sunnetê (bijarte)", ur: "📜 صحیح سنت کی دلیل (اختیاری)", fa: "📜 دلیل از سنت صحیح (اختیاری)", ps: "📜 د صحیح سنت دلیل (اختیاري)" },
    encSRef:   { nb: "📚 Vitenskapelige kilder (valgfritt)", en: "📚 Scholarly Sources (optional)", ar: "📚 المصادر العلمية الموثّقة (اختياري)", so: "📚 Ilaha Cilmiyeed (ikhtiyaari)", tr: "📚 Güvenilir Kaynaklar (isteğe bağlı)", ku: "📚 Çavkaniyên Zanistî (bijarte)", ur: "📚 علمی مصادر (اختیاری)", fa: "📚 منابع علمی معتبر (اختیاری)", ps: "📚 علمي سرچینې (اختیاري)" },
    prAdhan:   { nb: "🔔 Automatisk Adhan-avspilling ved bønnetid", en: "🔔 Automatic Adhan Audio at Prayer Times", ar: "🔔 الأذان التلقائي عند دخول وقت كل صلاة", so: "🔔 Aadaanka Tooska ah Xilliga Salaadda", tr: "🔔 Namaz Vakitlerinde Otomatik Ezan", ku: "🔔 Ezanê Xweber di Dema Nimêjê de", ur: "🔔 ہر نماز کے وقت خودکار اذان", fa: "🔔 پخش خودکار اذان در وقت هر نماز", ps: "🔔 د هر لمانځه پر مهال اتومات اذان" },
    encLangVis: {
      nb: "✒️ Vis seksjon «Språklig mirakel, retorikk & åpenbaringsårsaker»",
      en: "✒️ Show «Linguistic Miracles, Rhetoric & Asbab al-Nuzul»",
      ar: "✒️ عرض قسم «الإعجاز اللغوي والبياني وأسباب النزول» في الموسوعة",
      so: "✒️ Muuji qaybta «Mucjisada Luqadda Quraanka»",
      tr: "✒️ Ansiklopedide «Kur'an'ın Dil Mucizesi & Belâgat» Bölümünü Göster",
      ku: "✒️ Beşa «Mucîzeya Zimanî ya Quranê» nîşan bide",
      ur: "✒️ انسائیکلوپیڈیا میں «قرآن کا لسانی و بیانی اعجاز» دکھائیں",
      fa: "✒️ نمایش بخش «اعجاز زبانی و بیانی قرآن و اسباب نزول»",
      ps: "✒️ په موسوعه کې د «د قرآن ژبني او بیاني اعجاز» برخه وښایاست"
    },
    encSciVis: {
      nb: "🔭 Vis seksjon «Koranen & vitenskapelige tegn» i leksikonet",
      en: "🔭 Show «Scientific Signs & Cosmic Verses» Section",
      ar: "🔭 عرض قسم «الإعجاز العلمي والآيات الكونية» في الموسوعة",
      so: "🔭 Muuji qaybta «Mucjisooyinka Cilmiga ee Quraanka»",
      tr: "🔭 Ansiklopedide «Kur'an'da Bilimsel ve Kevnî İşaretler» Bölümünü Göster",
      ku: "🔭 Beşa «Nîşanên Zanistî yên Quranê» nîşan bide",
      ur: "🔭 انسائیکلوپیڈیا میں «قرآن کے سائنسی اور کائناتی اعجاز» دکھائیں",
      fa: "🔭 نمایش بخش «اعجاز علمی و آیات کیهانی قرآن» در دایره‌المعارف",
      ps: "🔭 په موسوعه کې د «د قرآن علمي او کایناتي اعجاز» برخه وښایاست"
    },
    encDlgVis: {
      nb: "✨ Vis seksjon «Visshetens horisonter & kunnskapsdialog» i leksikonet",
      en: "✨ Show «Horizons of Certainty & Thoughtful Dialogue» Section",
      ar: "✨ عرض قسم «آفاق اليقين والحوار المعرفي» في الموسوعة",
      so: "✨ Muuji qaybta «Aragtida Yaqiinta & Wada-hadalka»",
      tr: "✨ Ansiklopedide «Yakin Ufukları ve Bilgi Diyaloğu» Bölümünü Göster",
      ku: "✨ Beşa «Asoyên Yaqînê & Diyaloga Zanistî» nîşan bide",
      ur: "✨ انسائیکلوپیڈیا میں «آفاقِ یقین اور علمی مکالمہ» دکھائیں",
      fa: "✨ نمایش بخش «افق‌های یقین و گفتگوی معرفتی» در دایره‌المعارف",
      ps: "✨ په موسوعه کې د «د یقین افقونه او علمي مکالمه» برخه وښایاست"
    },
    encFndVis: { nb: "🏛️ Vis seksjon «Om Islam, troslære & Tawhid»", en: "🏛️ About Islam, Creed & Tawhid Section", ar: "🏛️ عرض قسم التعريف بالإسلام والعقيدة والتوحيد", so: "🏛️ Qaybta Hordhaca Islaamka & Tawxiidka", tr: "🏛️ İslam'a Giriş & Tevhid Bölümü", ku: "🏛️ Beşa Derbarê Îslamê & Tewhîd", ur: "🏛️ تعارفِ اسلام، عقیدہ اور توحید سیکشن", fa: "🏛️ نمایش بخش آشنایی با اسلام و توحید", ps: "🏛️ د اسلام پېژندنې او توحید برخه" },
    gIslamVis: { nb: "🌙 Interaktiv guide: Hvordan bli muslim", en: "🌙 Interactive Guide: How to Enter Islam", ar: "🌙 الدليل التفاعلي: كيف تدخل في الإسلام", so: "🌙 Hagaha: Sida Loo Soo Galo Islaamka", tr: "🌙 Etkileşimli Rehber: İslam'a Nasıl Girilir", ku: "🌙 Rêbera Çalak: Çawa Dikevin Îslamê", ur: "🌙 انٹرایکٹو گائیڈ: اسلام میں داخل ہونا", fa: "🌙 راهنمای تعاملی: چگونه مسلمان شویم", ps: "🌙 تعاملي لارښود: اسلام ته داخلېدل" },
    gWuduVis:  { nb: "💧 Interaktiv guide: Lær Wudu (10 trinn)", en: "💧 Interactive Guide: Learn Wudu (10 Steps)", ar: "💧 الدليل التفاعلي: تعليم الوضوء (10 خطوات)", so: "💧 Hagaha Waysada (10 Tallaabo)", tr: "💧 Etkileşimli Abdest Rehberi (10 Adım)", ku: "💧 Rêbera Destnimêjê (10 Gav)", ur: "🌙 انٹرایکٹو وضو گائیڈ (10 مراحل)", fa: "💧 راهنمای تعاملی وضو (۱۰ مرحله)", ps: "💧 د اودس تعاملي لارښود (۱۰ پړاوونه)" },
    gPrayerVis:{ nb: "🕌 Interaktiv guide: Lær Bønn (12 trinn)", en: "🕌 Interactive Guide: Learn Prayer (12 Steps)", ar: "🕌 المحاكي التفاعلي: تعليم الصلاة (12 خطوة)", so: "🕌 Barashada Salaadda (12 Tallaabo)", tr: "🕌 Etkileşimli Namaz Rehberi (12 Adım)", ku: "🕌 Rêbera Nimêjê (12 Gav)", ur: "🕌 انٹرایکٹو نماز گائیڈ (12 مراحل)", fa: "🕌 شبیه‌ساز تعاملی نماز (۱۲ مرحله)", ps: "🕌 د لمانځه تعاملي لارښود (۱۲ پړاوونه)" },
    gvHead:    { nb: "🎬 Forklaringsvideoer for interaktive guider (Islam, Wudu, Bønn – 9 språk)", en: "🎬 Tutorial Videos for Interactive Guides (Islam, Wudu, Prayer – 9 Languages)", ar: "🎬 فيديوهات الشرح للأدلة التفاعلية (الإسلام، الوضوء، الصلاة — 9 لغات)", so: "🎬 Fiidiyowyada Hagayaasha (Islaamka, Waysada, Salaadda – 9 Luqadood)", tr: "🎬 Etkileşimli Rehber Videoları (İslam, Abdest, Namaz – 9 Dil)", ku: "🎬 Vîdyoyên Rêberên Çalak (Îslam, Destnimêj, Nimêj – 9 Ziman)", ur: "🎬 انٹرایکٹو گائیڈز کی ویڈیوز (اسلام، وضو، نماز — 9 زبانیں)", fa: "🎬 ویدیوهای آموزشی راهنماهای تعاملی (اسلام، وضو، نماز — ۹ زبان)", ps: "🎬 د تعاملي لارښودونو ویډیوګانې (اسلام، اودس، لمونځ — ۹ ژبې)" },
    gvHint:    { nb: "Lim inn en YouTube-lenke eller 11-tegns video-ID per språk. Hvis et språk står tomt, brukes standardvideoen (CC-reserve) med automatisk teksting for brukerens språk.", en: "Paste a YouTube URL or 11-character Video ID per language. If a language is left blank, the CC Fallback video plays automatically with subtitles in the visitor's language.", ar: "الصق رابط فيديو YouTube أو معرّف الفيديو (11 حرفاً) لكل لغة. إذا تُركت لغة فارغة يُعرض الفيديو الاحتياطي تلقائياً مع تفعيل الترجمة النصية (CC) بلغة الزائر.", so: "Geli linkiga YouTube luqad kasta. Haddii luqad banaan tahay waxaa shaqaynaya fiidiyowga kaydka (CC).", tr: "Her dil için YouTube bağlantısı veya 11 karakterlik video kimliği girin. Boş bırakılan dillerde CC yedek videosu otomatik altyazıyla oynatılır.", ku: "Ji bo her zimanekî lînka YouTube an nasnameya 11 tîpî binivîse. Ji bo zimanên vala vîdyoya yedek bi binnivîsa xweber (CC) tê lîstin.", ur: "ہر زبان کے لیے YouTube لنک یا 11 حروف کی ویڈیو آئی ڈی درج کریں۔ خالی رہنے پر CC متبادل ویڈیو خودکار ترجمے کے ساتھ چلے گی۔", fa: "لینک یوتیوب یا شناسه ۱۱ کاراکتری ویدیو را برای هر زبان وارد کنید. در صورت خالی بودن، ویدیوی پشتیبان با زیرنویس خودکار (CC) پخش می‌شود.", ps: "د هرې ژبې لپاره د YouTube لینک یا ۱۱ توري آی ډي ولیکئ. که کومه ژبه تشه وي، بدیله ویډیو له اتومات ژباړې (CC) سره چلېږي." },
    gvIslam:   { nb: "🌙 Hvordan bli muslim", en: "🌙 How to Enter Islam", ar: "🌙 دليل الدخول في الإسلام", so: "🌙 Sida Loo Soo Galo Islaamka", tr: "🌙 İslam'a Nasıl Girilir", ku: "🌙 Çawa Dikevin Îslamê", ur: "🌙 اسلام میں داخل ہونا", fa: "🌙 چگونه مسلمان شویم", ps: "🌙 اسلام ته داخلېدل" },
    gvWudu:    { nb: "💧 Lær Wudu", en: "💧 Learn Wudu", ar: "💧 تعليم الوضوء", so: "💧 Barashada Waysada", tr: "💧 Abdest Rehberi", ku: "💧 Rêbera Destnimêjê", ur: "💧 وضو کا طریقہ", fa: "💧 آموزش وضو", ps: "💧 د اودس لارښود" },
    gvPrayer:  { nb: "🕌 Lær Bønn (Salah)", en: "🕌 Learn Prayer (Salah)", ar: "🕌 تعليم الصلاة", so: "🕌 Barashada Salaadda", tr: "🕌 Namaz Rehberi", ku: "🕌 Rêbera Nimêjê", ur: "🕌 نماز کا طریقہ", fa: "🕌 آموزش نماز", ps: "💧 د لمانځه لارښود" },
    gvFallback:{ nb: "🌐 Standard / CC-reservevideo (brukes når et språk mangler)", en: "🌐 Default / CC Fallback Video (auto-subtitled for blank languages)", ar: "🌐 فيديو احتياطي عام بالترجمة التلقائية (للغات الفارغة)", so: "🌐 Fiidiyowga Kaydka (CC)", tr: "🌐 Varsayılan / CC Yedek Video", ku: "🌐 Vîdyoya Yedek (CC)", ur: "🌐 عمومی متبادل ویڈیو (CC)", fa: "🌐 ویدیوی پشتیبان عمومی (CC)", ps: "🌐 عمومي بدیله ویډیو (CC)" },
    gvSave:    { nb: "💾 Lagre videolenker for guider", en: "💾 Save Guide Video Links", ar: "💾 حفظ روابط فيديوهات الأدلة", so: "💾 Kaydi Linkiyada Fiidiyowga", tr: "💾 Rehber Video Linklerini Kaydet", ku: "💾 Lînkên Vîdyoyan Tomar bike", ur: "💾 گائیڈ ویڈیو لنکس محفوظ کریں", fa: "💾 ذخیره لینک‌های ویدیو", ps: "💾 د ویډیو لینکونه ثبت کړئ" },
    emptyLog: { nb: "Ingen registrerte hendelser ennå.", en: "No recorded actions yet.", ar: "لا توجد عمليات مسجلة بعد.", so: "Weli wax hawlo ah lama diiwaangelin.", tr: "Henüz kayıtlı işlem yok.", ku: "Hêj tu çalakî nehatiye tomarkirin.", ur: "ابھی تک کوئی سرگرمی درج نہیں ہوئی۔", fa: "هنوز فعالیتی ثبت نشده است.", ps: "تر اوسه کوم فعالیت نه دی ثبت شوی." }
  };
  const ext9 = (k, l) => (ADM_EXT9[k] && (ADM_EXT9[k][l] || ADM_EXT9[k].nb)) || "";

  const QUICK_CONFIRM_9 = {
    nb: "✅ Endringen er utført og lagret!",
    en: "✅ Change applied and saved!",
    ar: "✅ تم تنفيذ التعديل وحفظه بنجاح!",
    so: "✅ Isbeddelka waa la fuliyay waana la kaydiyay!",
    tr: "✅ Değişiklik uygulandı ve kaydedildi!",
    ku: "✅ Guhertin hat pêkanîn û tomarkirin!",
    ur: "✅ تبدیلی نافذ اور محفوظ ہو گئی!",
    fa: "✅ تغییر اعمال و ذخیره شد!",
    ps: "✅ بدلون پلي او ثبت شو!"
  };
  function notifyQuickSaved() {
    if (typeof window.NKS_TOAST === "function") {
      const msg = QUICK_CONFIRM_9[getLang()] || QUICK_CONFIRM_9.nb;
      if (!window.NKS_FIREBASE || !window.NKS_FIREBASE.isAuthenticated || !window.NKS_FIREBASE.isAuthenticated()) {
        window.NKS_TOAST(msg, "success", 3200);
      } else {
        window.NKS_TOAST(msg, "success", 2800);
      }
    }
  }

  function renderAdminWorkspaceChrome() {
    const lang = getLang();
    const sess = getCurrentAdminSession();

    // 1. Localize Preview button & 4 tab-group titles
    const GRP_UI = {
      nb: { prev: "Forhåndsvis", content: "📰 Innhold & Publisering", programs: "🏛️ Programmer & Moské", members: "👥 Medlemmer & Kommunikasjon", gov: "⚙️ Styring & Kontroll", kpiMem: "Aktive medlemmer", kpiU15: "Trenger 15+-bekreftelse", kpiNews: "Nyheter (Utkast)", kpiDh: "Egne påminnelser", kpiMq: "Moské-vedlikehold", kpiDeals: "Tilbud utløper snart", kpiCamp: "Aktive kampanjer", kpiFuel: "Drivstoffstasjoner", subTitle: "Velkommen", subDesc: "Du har tilgang til følgende områder:" },
      en: { prev: "Preview Site", content: "📰 Content & Publishing", programs: "🏛️ Programs & Mosque", members: "👥 Members & Communication", gov: "⚙️ Governance & Control", kpiMem: "Active Members", kpiU15: "Pending 15+ Confirm", kpiNews: "News (Drafts)", kpiDh: "Custom Dhikr", kpiMq: "Mosque Renovation", kpiDeals: "Deals Ending Soon", kpiCamp: "Active Campaigns", kpiFuel: "Fuel Stations", subTitle: "Welcome", subDesc: "Your granted workspace sections:" },
      ar: { prev: "معاينة الموقع", content: "📰 المحتوى والنشر", programs: "🏛️ البرامج والمرافق", members: "👥 الأعضاء والتواصل", gov: "⚙️ الإدارة والتحكم", kpiMem: "الأعضاء الفعّالون", kpiU15: "بانتظار تأكيد 15+ سنة", kpiNews: "الأخبار (المسودات)", kpiDh: "الأذكار الموسمية", kpiMq: "إنجاز صيانة المسجد", kpiDeals: "عروض تنتهي قريباً", kpiCamp: "حملات تبرع نشطة", kpiFuel: "محطات الوقود", subTitle: "مرحباً", subDesc: "الصلاحيات والأقسام الممنوحة لحسابك:" },
      ur: { prev: "سائٹ دیکھیں", content: "📰 مواد اور اشاعت", programs: "🏛️ پروگرامز اور مسجد", members: "👥 ارکان اور رابطہ", gov: "⚙️ انتظام اور کنٹرول", kpiMem: "فعال ارکان", kpiU15: "15+ تصدیق زیر التوا", kpiNews: "خبریں (مسودات)", kpiDh: "خصوصی اذکار", kpiMq: "مسجد مرمت پیشرفت", kpiDeals: "جلد ختم آفرز", kpiCamp: "فعال مہمات", kpiFuel: "پیٹرول اسٹیشن", subTitle: "خوش آمدید", subDesc: "آپ کو تفویض کردہ حصے:" },
      fa: { prev: "پیش‌نمایش سایت", content: "📰 محتوا و انتشار", programs: "🏛️ برنامه‌ها و مسجد", members: "👥 اعضا و ارتباطات", gov: "⚙️ مدیریت و کنترل", kpiMem: "اعضای فعال", kpiU15: "در انتظار تأیید ۱۵+ سال", kpiNews: "اخبار (پیش‌نویس‌ها)", kpiDh: "اذکار ویژه", kpiMq: "پیشرفت بازسازی مسجد", kpiDeals: "تخفیف‌های رو به پایان", kpiCamp: "کمپین‌های فعال", kpiFuel: "ایستگاه‌های سوخت", subTitle: "خوش آمدید", subDesc: "بخش‌های مجاز برای حساب شما:" },
      ps: { prev: "د سایټ کتنه", content: "📰 منځپانګه او خپرول", programs: "🏛️ پروګرامونه او جومات", members: "👥 غړي او اړیکې", gov: "⚙️ اداره او کنټرول", kpiMem: "فعال غړي", kpiU15: "د ۱۵+ تایید په تمه", kpiNews: "خبرونه (مسودې)", kpiDh: "ځانګړي اذکار", kpiMq: "د جومات بیارغونه", kpiDeals: "ژر پای ته رسېدونکي", kpiCamp: "فعال کمپاینونه", kpiFuel: "د تېلو تمځایونه", subTitle: "ښه راغلاست", subDesc: "ستاسو لپاره مجاز برخې:" },
      so: { prev: "Eeg Bogga", content: "📰 Waxa ku qoran & Daabacaadda", programs: "🏛️ Barnaamijyada & Masjidka", members: "👥 Xubnaha & Isgaarsiinta", gov: "⚙️ Maamulka & Xakamaynta", kpiMem: "Xubnaha Firfircoon", kpiU15: "Xaqiijin 15+ Sugaysa", kpiNews: "Wararka (Qabyo)", kpiDh: "Dikri Gaar ah", kpiMq: "Dayactirka Masjidka", kpiDeals: "Qiimo-dhimis Dhammaanaya", kpiCamp: "Ololayaasha Firfircoon", kpiFuel: "Xarumaha Shidaalka", subTitle: "Soo dhawoow", subDesc: "Qaybaha laguu oggol yahay:" },
      tr: { prev: "Siteyi Önizle", content: "📰 İçerik & Yayın", programs: "🏛️ Programlar & Cami", members: "👥 Üyeler & İletişim", gov: "⚙️ Yönetim & Kontrol", kpiMem: "Aktif Üyeler", kpiU15: "15+ Onay Bekleyen", kpiNews: "Haberler (Taslak)", kpiDh: "Özel Zikirler", kpiMq: "Cami Yenileme", kpiDeals: "Bitmek Üzere Fırsatlar", kpiCamp: "Aktif Kampanyalar", kpiFuel: "Akaryakıt İstasyonları", subTitle: "Hoş geldiniz", subDesc: "Yetkili olduğunuz bölümler:" },
      ku: { prev: "Malperê Bibîne", content: "📰 Naverok & Weşandin", programs: "🏛️ Bername & Mizgeft", members: "👥 Endam & Têkilî", gov: "⚙️ Rêveberî & Kontrol", kpiMem: "Endamên Çalak", kpiU15: "Piştrastkirina 15+", kpiNews: "Nûçe (Reşnivîs)", kpiDh: "Zikirên Taybet", kpiMq: "Nûjenkirina Mizgeftê", kpiDeals: "Daxistinên Zû Diqedin", kpiCamp: "Kampanyayên Çalak", kpiFuel: "Îstasyonên Sotemeniyê", subTitle: "Bi xêr hatî", subDesc: "Beşên destûrdayî ji bo te:" }
    };
    const G = GRP_UI[lang] || GRP_UI.nb;
    const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setT("lbl-admin-preview", G.prev);
    setT("adm-grp-content", G.content);
    setT("adm-grp-programs", G.programs);
    setT("adm-grp-members", G.members);
    setT("adm-grp-governance", G.gov);

    // Hide any tab group whose child tabs are all hidden (for sub-admins)
    document.querySelectorAll("#admin-tabs .admin-tab-group").forEach(grpEl => {
      const anyVis = Array.from(grpEl.querySelectorAll(".admin-tab-btn")).some(b => b.style.display !== "none");
      grpEl.style.display = anyVis ? "" : "none";
    });

    // 2. Sub-Admin Permissions Welcome Banner
    const subBanner = document.getElementById("admin-subuser-banner");
    if (subBanner) {
      if (sess && !sess.isSuperAdmin) {
        const granted = ADMIN_PERMISSION_DEFS
          .filter(d => d.group === "tabs" && hasPermission(d.key))
          .map(d => `<span class="adm-perm-chip-inline">${renderPermIconHtml(d)} ${escapeHtml(pickLang(d.labels, lang))}</span>`);
        subBanner.style.display = "block";
        subBanner.innerHTML = `<strong>${escapeHtml(G.subTitle)}, ${escapeHtml(sess.displayName || sess.username)}</strong> — ${escapeHtml(G.subDesc)} <span class="adm-u-001">${granted.join(" • ")}</span>`;
      } else {
        subBanner.style.display = "none";
      }
    }

    // 3. Quick Executive KPI Strip (clickable cards jump straight to relevant tab)
    const kpiWrap = document.getElementById("admin-kpi-strip");
    if (!kpiWrap) return;
    const cards = [];
    if (hasPermission("adm-members")) {
      const activeMem = (STORE.members || []).filter(m => m.status !== "withdrawn").length;
      const u15Pending = (STORE.members || []).filter(m => m.status !== "withdrawn" && wasRegisteredBefore15(m) && !m.confirmedAfter15).length;
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-members" data-kpi-filter="active"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiMem)}</span><span class="admin-kpi-val">${activeMem}</span></div><span class="admin-kpi-ico">👥</span></button>`);
      cards.push(`<button type="button" class="admin-kpi-card ${u15Pending > 0 ? "is-alert" : ""}" data-kpi-jump="adm-members" data-kpi-filter="under15"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiU15)}</span><span class="admin-kpi-val">${u15Pending}</span></div><span class="admin-kpi-ico">${u15Pending > 0 ? "⚠️" : "✅"}</span></button>`);
    }
    if (hasPermission("adm-news")) {
      const totalNews = (STORE.news || []).length;
      const draftsCnt = (STORE.news || []).filter(n => n && (n.status === "draft" || (n.publishAt && n.publishAt > getHarstadTodayISO()))).length;
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-news"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiNews)}</span><span class="admin-kpi-val">${totalNews}${draftsCnt ? ` <small class="adm-u-002">(${draftsCnt})</small>` : ""}</span></div><span class="admin-kpi-ico">📰</span></button>`);
    }
    if (hasPermission("adm-dhikr")) {
      const activeDh = (STORE.customWisdom || []).filter(d => d && d.active !== false).length;
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-dhikr"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiDh)}</span><span class="admin-kpi-val">${activeDh}</span></div><span class="admin-kpi-ico">✨</span></button>`);
    }
    if (hasPermission("adm-community")) {
      const mrPhases = (STORE.settings && STORE.settings.mosqueRenovation && Array.isArray(STORE.settings.mosqueRenovation.phases)) ? STORE.settings.mosqueRenovation.phases : [];
      const avgMqPct = mrPhases.length ? Math.round(mrPhases.reduce((acc, p) => acc + Math.max(0, Math.min(100, Number(p && p.progress) || 0)), 0) / mrPhases.length) : 0;
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-community" data-kpi-anchor="#adm-sec-mosque-phases"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiMq)}</span><span class="admin-kpi-val" dir="ltr">${avgMqPct}%</span></div><span class="admin-kpi-ico">🏗️</span></button>`);
    }
    if (hasPermission("adm-settings")) {
      const todayIso = getHarstadTodayISO();
      const todayMs = Date.parse(todayIso + "T00:00:00Z");
      const activeDeals = ((STORE.settings && STORE.settings.deals) || []).filter(d => d && d.active !== false && d.visible !== false && (!d.endDate || d.endDate >= todayIso));
      const urgentDeals = activeDeals.filter(d => {
        if (!d.endDate) return false;
        const diffD = Math.round((Date.parse(d.endDate + "T00:00:00Z") - todayMs) / 86400000);
        return diffD >= 0 && diffD <= 3;
      }).length;
      const activeCamps = ((STORE.settings && STORE.settings.donationCampaigns) || []).filter(c => c && c.active !== false).length;
      const fuelSt = (STORE.settings && STORE.settings.fuelStations) || [];
      const lastFuelDate = fuelSt.map(st => st && st.updatedAt ? String(st.updatedAt).slice(0, 10) : "").filter(Boolean).sort().pop() || "";
      cards.push(`<button type="button" class="admin-kpi-card ${urgentDeals > 0 ? "is-alert" : ""}" data-kpi-jump="adm-settings" data-kpi-anchor="#adm-sec-deals"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiDeals)}</span><span class="admin-kpi-val">${urgentDeals}<small class="adm-u-003">/${activeDeals.length}</small></span></div><span class="admin-kpi-ico">🏷️</span></button>`);
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-settings" data-kpi-anchor="#adm-sec-campaigns"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiCamp)}</span><span class="admin-kpi-val">${activeCamps}</span></div><span class="admin-kpi-ico">💛</span></button>`);
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-settings" data-kpi-anchor="#adm-sec-fuel"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiFuel)}</span><span class="admin-kpi-val">${fuelSt.length}${lastFuelDate ? ` <small class="adm-u-004" dir="ltr">${escapeHtml(lastFuelDate.slice(5))}</small>` : ""}</span></div><span class="admin-kpi-ico">⛽</span></button>`);
    }
    if (isPrimaryAdminOnly()) {
      const stLbl9 = {
        nb: "Besøksstatistikk", en: "Visitor Stats", ar: "إحصائيات الزيارات",
        ur: "وزٹرز اعداد و شمار", fa: "آمار بازدیدها", ps: "د لیدونکو احصایه",
        so: "Tirakoobka Booqdayaasha", tr: "Ziyaretçi İstatistikleri", ku: "Amarên Serdêran"
      };
      const stOpen9 = {
        nb: "Åpne ↗", en: "Open ↗", ar: "عرض ↗",
        ur: "کھولیں ↗", fa: "مشاهده ↗", ps: "خلاص ↗",
        so: "Fur ↗", tr: "Aç ↗", ku: "Veke ↗"
      };
      cards.push(`<button type="button" class="admin-kpi-card adm-u-005" data-kpi-jump="adm-stats"><div><span class="admin-kpi-lbl">${escapeHtml(stLbl9[lang] || stLbl9.nb)}</span><span class="admin-kpi-val adm-u-006">${escapeHtml(stOpen9[lang] || stOpen9.nb)}</span></div><span class="admin-kpi-ico">📊</span></button>`);
    }
        kpiWrap.innerHTML = cards.join("");
    kpiWrap.style.display = cards.length ? "" : "none";
    kpiWrap.querySelectorAll("[data-kpi-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetTab = btn.dataset.kpiJump;
        const targetAnchor = btn.dataset.kpiAnchor || "";
        if (btn.dataset.kpiFilter) {
          setMemberFilterMode(btn.dataset.kpiFilter);
        }
        jumpToAdminTarget(targetTab, targetAnchor, targetTab === "adm-members");
      });
    });

    // 4. Discreet Admin-Only Performance Telemetry Chip + Quick Jump Search Bar + Version Mismatch Guard
    updateAdminPerfChip(lang);
    renderAdminQuickJumpBar(lang);
    renderAdminMobileUxBar(lang);
    syncStickySaveBar();
    checkAdminVersionMismatch(lang);
    checkMonthlyBackupReminder(lang);
  }

  const BACKUP_REM_9 = {
    nb: { msg: (d) => `💾 Påminnelse: Det er ${d} dager siden siste JSON-sikkerhetskopi. Anbefalt én gang i måneden.`, never: "💾 Tips: Last ned en månedlig JSON-sikkerhetskopi for ekstra trygghet.", btn: "📥 Gå til sikkerhetskopi" },
    en: { msg: (d) => `💾 Reminder: It has been ${d} days since your last JSON backup. Monthly backup is recommended.`, never: "💾 Tip: Download a monthly JSON backup for extra peace of mind.", btn: "📥 Go to Backup" },
    ar: { msg: (d) => `💾 تذكير هادئ: مضى ${d} يوماً منذ آخر نسخة احتياطية JSON — يُنصح بالتنزيل مرة شهرياً.`, never: "💾 نصيحة: نزّل نسخة احتياطية شهرية بصيغة JSON لبيانات المركز لمزيد من الأمان.", btn: "📥 فتح النسخ الاحتياطي" },
    ur: { msg: (d) => `💾 یاد دہانی: آخری JSON بیک اپ کو ${d} دن گزر چکے ہیں۔`, never: "💾 مشورہ: ماہانہ JSON بیک اپ ڈاؤن لوڈ کریں۔", btn: "📥 بیک اپ کھولیں" },
    fa: { msg: (d) => `💾 یادآوری: ${d} روز از آخرین نسخه پشتیبان JSON گذشته است.`, never: "💾 پیشنهاد: ماهانه یک نسخه پشتیبان JSON دانلود کنید.", btn: "📥 بخش پشتیبان" },
    ps: { msg: (d) => `💾 یادونه: له وروستي JSON بیک اپ څخه ${d} ورځې تېرې شوې.`, never: "💾 مشوره: میاشتنی JSON بیک اپ ډاونلوډ کړئ.", btn: "📥 بیک اپ ته لاړ شئ" },
    so: { msg: (d) => `💾 Xasuusin: ${d} maalmood ayaa ka soo wareegtay keydkii JSON.`, never: "💾 Talo: Soo dejiso keydka JSON bishiiba mar.", btn: "📥 Fur Keydka" },
    tr: { msg: (d) => `💾 Hatırlatma: Son JSON yedeğinden bu yana ${d} gün geçti.`, never: "💾 İpucu: Aylık JSON yedeği indirmeniz önerilir.", btn: "📥 Yedeklemeye Git" },
    ku: { msg: (d) => `💾 Bîranîn: Ji yedeka dawî ya JSON ve ${d} roj derbas bûn.`, never: "💾 Pêşniyar: Mehê carekê yedeka JSON dakêşe.", btn: "📥 Biçe Yedekê" }
  };

  function checkMonthlyBackupReminder(langCode) {
    const existing = document.getElementById("adm-monthly-backup-rem");
    if (!isSuperAdmin()) { if (existing) existing.remove(); return; }
    let lastIso = "";
    try { lastIso = localStorage.getItem("nks_last_json_backup_at") || ""; } catch {}
    const daysSince = lastIso ? Math.floor((Date.now() - Date.parse(lastIso)) / 86400000) : 999;
    if (daysSince < 30) { if (existing) existing.remove(); return; }
    const anchor = document.getElementById("admin-perf-telemetry-bar") || document.getElementById("admin-kpi-strip");
    if (!anchor || !anchor.parentNode) return;
    const B9 = BACKUP_REM_9[langCode] || BACKUP_REM_9.nb;
    const box = existing || document.createElement("div");
    box.id = "adm-monthly-backup-rem";
    box.className = "alert-box alert-info";
    box.classList.add("adm-top-bar-box");
    box.innerHTML = `<span>${escapeHtml(lastIso ? B9.msg(daysSince) : B9.never)}</span><button type="button" class="btn btn-outline btn-sm" id="btn-adm-rem-go-bk">${escapeHtml(B9.btn)}</button>`;
    if (!existing) anchor.insertAdjacentElement("afterend", box);
    document.getElementById("btn-adm-rem-go-bk")?.addEventListener("click", () => {
      jumpToAdminTarget("adm-users", "#adm-sec-backup", false);
    });
  }

  let _verCheckRan = false;
  const VER_MISMATCH_9 = {
    nb: { msg: (det) => `⚠️ Versjonsavvik oppdaget (${det}) — noen filer i js/ er fra en eldre versjon eller bufrede. Trykk for å tømme hurtigbufferen.`, btn: "↻ Oppdater & tøm hurtigbuffer" },
    en: { msg: (det) => `⚠️ Version mismatch detected (${det}) — some js/ files are from an older version or cached. Click to refresh cache.`, btn: "↻ Refresh & Clear Cache" },
    ar: { msg: (det) => `⚠️ تنبيه: تم اكتشاف عدم تطابق في إصدار الملفات (${det}) — بعض ملفات مجلد js/ من نسخة قديمة أو مخبّأة في الكاش. اضغط للتحديث وتنظيف الكاش.`, btn: "↻ تحديث وتنظيف الكاش الآن" },
    ur: { msg: (det) => `⚠️ فائل ورژن میں فرق پایا گیا (${det}) — کیش صاف کر کے ریفریش کریں۔`, btn: "↻ کیش صاف کریں" },
    fa: { msg: (det) => `⚠️ عدم تطابق نسخه فایل‌ها شناسایی شد (${det}) — برای بروزرسانی و پاک‌سازی کش کلیک کنید.`, btn: "↻ بروزرسانی و پاک‌سازی کش" },
    ps: { msg: (det) => `⚠️ د فایلونو د نسخې توپیر وموندل شو (${det}) — د تازه کولو لپاره کلیک وکړئ.`, btn: "↻ تازه کول او کش پاکول" },
    so: { msg: (det) => `⚠️ Kala duwanaansho nooca faylasha (${det}) — guji si aad u cusboonaysiiso.`, btn: "↻ Cusboonaysii" },
    tr: { msg: (det) => `⚠️ Dosya sürüm uyumsuzluğu tespit edildi (${det}) — önbelleği temizleyip yenileyin.`, btn: "↻ Önbelleği Temizle & Yenile" },
    ku: { msg: (det) => `⚠️ Cudahiya guhertoya pelan hat dîtin (${det}) — ji bo nûkirinê bitikîne.`, btn: "↻ Nû bike û Keşê Paqij bike" }
  };

  function checkAdminVersionMismatch(langCode) {
    if (_verCheckRan) return;
    _verCheckRan = true;
    const l = langCode || getLang();
    const VM = VER_MISMATCH_9[l] || VER_MISMATCH_9.nb;
    const htmlScript = document.querySelector('script[src*="js/app.js?v="]');
    const mHtml = htmlScript ? String(htmlScript.getAttribute("src") || "").match(/\?v=([0-9]+\.[0-9]+)/) : null;
    const htmlVer = mHtml ? mHtml[1] : "";
    const inspectVersions = (liveVer) => {
      const expected = liveVer || htmlVer || window.__NKS_VER_ADMIN || "";
      if (!expected) return;
      const issues = [];
      if (htmlVer && htmlVer !== expected) issues.push(`index.html=${htmlVer}`);
      if (window.__NKS_VER_APP !== expected) issues.push(`js/app.js=${window.__NKS_VER_APP || "old"}`);
      if (window.__NKS_VER_AUTH !== expected) issues.push(`js/auth-admin.js=${window.__NKS_VER_AUTH || "old"}`);
      if (window.__NKS_VER_ADMIN !== expected) issues.push(`js/admin-panel.js=${window.__NKS_VER_ADMIN || "old"}`);
      if (!issues.length) return;
      const b = document.getElementById("admin-cloud-sync-banner");
      if (!b || b.dataset.conflictBanner === "1") return;
      b.style.display = "flex";
      b.style.alignItems = "center";
      b.style.justifyContent = "space-between";
      b.style.flexWrap = "wrap";
      b.style.gap = "8px";
      b.innerHTML = `
        <span class="adm-u-007">${escapeHtml(VM.msg(`${expected} ≠ ${issues.join(", ")}`))}</span>
        <button type="button" class="btn btn-gold btn-sm" id="adm-ver-mismatch-reload">${escapeHtml(VM.btn)}</button>
      `;
      document.getElementById("adm-ver-mismatch-reload")?.addEventListener("click", async () => {
        try {
          if (navigator.serviceWorker && navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage({ type: "PURGE_ALL_CACHES" });
          }
          if (window.caches && caches.keys) {
            const ks = await caches.keys();
            await Promise.all(ks.map(k => caches.delete(k)));
          }
        } catch {}
        window.location.reload();
      });
    };
    fetch("version.json?t=" + Date.now(), { cache: "no-store" })
      .then(r => r.ok ? r.json() : null)
      .then(j => inspectVersions(j && j.version ? String(j.version) : htmlVer))
      .catch(() => inspectVersions(htmlVer));
  }

  const ADM_QJ_UI = {
    nb: { ph: "🔎 Hurtigsøk i kontrollpanelet (f.eks. vedlikehold, drivstoff, zakat, tilbud, koran, vipps)...", hint: "Ctrl+K", noRes: "Ingen treff i dine tilgjengelige seksjoner." },
    en: { ph: "🔎 Quick Jump inside Admin Panel (e.g. renovation, fuel, zakat, deals, quran, vipps)...", hint: "Ctrl+K", noRes: "No matching setting in your authorized sections." },
    ar: { ph: "🔎 بحث وقفز سريع في لوحة التحكم (مثال: صيانة، مراحل، وقود، زكاة، عروض، حلال، فيبس، فارس الشهر)...", hint: "Ctrl+K", noRes: "لا توجد نتائج مطابقة ضمن الأقسام المصرح لك بها." },
    ur: { ph: "🔎 کنٹرول پینل میں فوری تلاش (مثلاً: مرمت، پیٹرول، زکوٰۃ، آفرز، حلال، قرآن)...", hint: "Ctrl+K", noRes: "آپ کے مجاز حصوں میں کوئی نتیجہ نہیں ملا۔" },
    fa: { ph: "🔎 جستجو و پرش سریع در پنل مدیریت (مثال: بازسازی، سوخت، زکات، تخفیف، حلال، قرآن)...", hint: "Ctrl+K", noRes: "موردی در بخش‌های مجاز شما یافت نشد." },
    ps: { ph: "🔎 په اداري پنل کې چټک لټون (بېلګه: بیارغونه، تېل، زکات، تخفیف، حلال، قرآن)...", hint: "Ctrl+K", noRes: "ستاسو په مجاز برخو کې کومه پایله ونه موندل شوه." },
    so: { ph: "🔎 Raadin degdeg ah gudaha maamulka (dayactir, shidaal, sako, qiimo-dhimis, quraan)...", hint: "Ctrl+K", noRes: "Waxba lama helin." },
    tr: { ph: "🔎 Panelde hızlı arama (yenileme, yakıt, zekât, fırsatlar, helal, kuran, vipps)...", hint: "Ctrl+K", noRes: "Yetkili bölümlerinizde sonuç bulunamadı." },
    ku: { ph: "🔎 Lêgerîna bilez di panelê de (nûjenkirin, sotemenî, zekat, daxistin, helal, quran)...", hint: "Ctrl+K", noRes: "Tu encam nehat dîtin." }
  };

  const ADM_QUICK_JUMP_INDEX = [
    { tab: "adm-stats", anchor: "#adm-sys-health-hub", ico: "🛡️", adminOnly: true, kw: "health quota firestore storage translation i18n snapshot backup restore صحة النظام حجم الترجمة استعادة", labels: { nb: "Systemhelse, kvote, 9-språk & gjenoppretting", en: "System Health, Quota, 9-Lang & Snapshots", ar: "صحة النظام، السعة، فاحص الترجمة والاستعادة", so: "Caafimaadka Nidaamka & 9-Luqadood", tr: "Sistem Sağlığı, Kota, 9 Dil & Yedekler", ku: "Tenduristiya Sîstemê & 9 Ziman", ur: "سسٹم صحت، کوٹہ، 9 زبانیں اور ریسٹور", fa: "سلامت سیستم، سهمیه، ۹ زبان و بازیابی", ps: "د سیستم روغتیا، کچه، ۹ ژبې او بېرته راوستل" } },
    { tab: "adm-gallery", anchor: "#adm-media-webp-hub", ico: "🗜️", kw: "media base64 webp compress images size ضغط الصور الوسائط", labels: { nb: "Mediebehandler & WebP-komprimering", en: "Media Manager & WebP Compression", ar: "مدير الوسائط وضغط الصور إلى WebP", so: "Maamulka Warbaahinta & WebP", tr: "Medya Yöneticisi & WebP Sıkıştırma", ku: "Rêveberê Medyayê & WebP", ur: "میڈیا مینیجر اور WebP کمپریشن", fa: "مدیریت رسانه و فشرده‌سازی WebP", ps: "د رسنیو مدیر او WebP کمول" } },
    { tab: "adm-community", anchor: "#adm-sec-mosque-phases", ico: "🏗️", kw: "صيانة مراحل انجاز إنجاز نسبة مسجد بناء مخطط داخلي خارجي renovation mosque phases progress vedlikehold faser fremdrift plan blueprint", labels: { nb: "Moské-vedlikehold & gjennomføringsfaser (%)", en: "Mosque Renovation & Execution Phases (%)", ar: "مراحل صيانة المسجد ونسب الإنجاز (%)", ur: "مسجد مرمت اور مراحل کی پیشرفت (%)", fa: "مراحل بازسازی مسجد و درصد پیشرفت (%)", ps: "د جومات د بیارغونې مرحلې او پرمختګ (%)", so: "Dayactirka Masjidka & Marxaladaha (%)", tr: "Cami Yenileme & Uygulama Aşamaları (%)", ku: "Nûjenkirina Mizgeftê & Qonax (%)" } },
    { tab: "adm-community", anchor: "#adm-mosque-plan-box", ico: "📐", kw: "مخطط رؤية مسجدنا تصميم pdf layout vision interior exterior tegning planløsning", labels: { nb: "Moskeens visjon, tegninger & oppsett", en: "Mosque Vision, Floorplans & Layout", ar: "رؤية المسجد والمخطط الداخلي والخارجي", ur: "مسجد کا وژن اور نقشے", fa: "چشم‌انداز و نقشه‌های داخلی و بیرونی مسجد", ps: "د جومات لید او نقشې", so: "Aragtida & Naqshadaha Masjidka", tr: "Cami Vizyonu & Mimari Planlar", ku: "Dîtin û Planên Mizgeftê" } },
    { tab: "adm-settings", anchor: "#adm-sec-fuel", ico: "⛽", kw: "وقود بنزين ديزل محطات اسعار أسعار drivstoff bensin diesel fuel prices stasjoner", labels: { nb: "Drivstoffpriser & stasjoner i Harstad", en: "Harstad Fuel Prices & Stations", ar: "أسعار الوقود ومحطات هارستاد", ur: "ہارسٹاڈ ایندھن کی قیمتیں", fa: "قیمت سوخت و جایگاه‌های هارستاد", ps: "د هارسټاد د تېلو بیې", so: "Qiimaha Shidaalka Harstad", tr: "Harstad Akaryakıt Fiyatları", ku: "Nirxên Sotemeniyê li Harstad" } },
    { tab: "adm-settings", anchor: "#adm-sec-weekly-stores", ico: "🏪", kw: "متاجر نشرات اسبوعية أسبوعية شعارات بونبريس ميجا كلاص bunnpris coop mega marked clas ohlson rema kiwi extra weekly stores", labels: { nb: "Ukens kundeaviser: Harstad-kjeder & logoer", en: "Weekly Flyers: Harstad Store Chains & Logos", ar: "إدارة متاجر هارستاد الأسبوعية وشعاراتها", ur: "ہارسٹاڈ کے ہفتہ وار اسٹورز اور لوگوز", fa: "مدیریت فروشگاه‌های هفتگی هارستاد و لوگوها", ps: "د هارسټاد اوونیز پلورنځي او لوګوګانې", so: "Dukaamada Harstad & Astaamahooda", tr: "Harstad Haftalık Mağazaları & Logoları", ku: "Firoşgehên Heftane yên Harstad & Logo" } },
    { tab: "adm-settings", anchor: "#adm-sec-deals", ico: "🏷️", kw: "عروض تخفيضات متاجر هارستاد اعلانات إعلانات tilbud rabatter deals stores flyer kampanje", labels: { nb: "Tilbud & rabatter i Harstad (lokale annonser)", en: "Harstad Deals & Local Store Ads", ar: "عروض وتخفيضات متاجر هارستاد", ur: "ہارسٹاڈ اسٹور آفرز اور رعایتیں", fa: "تخفیف‌ها و آگهی‌های فروشگاه‌های هارستاد", ps: "د هارسټاد پلورنځیو تخفیفونه", so: "Qiimo-dhimiska Dukaamada Harstad", tr: "Harstad Mağaza Fırsatları", ku: "Daxistinên Firoşgehên Harstad" } },
    { tab: "adm-settings", anchor: "#adm-sec-campaigns", ico: "💛", kw: "حملات تبرع تبرعات جمعية فيبس vipps kampanjer donasjon campaigns donate", labels: { nb: "Innsamlingskampanjer & fremdrift", en: "Donation Campaigns & Progress", ar: "حملات التبرع ونسب التقدم", ur: "عطیات کی مہمات", fa: "کمپین‌های جمع‌آوری کمک", ps: "د مرستو کمپاینونه", so: "Ololayaasha Taageerada", tr: "Bağış Kampanyaları", ku: "Kampanyayên Alîkariyê" } },
    { tab: "adm-settings", anchor: "#adm-sec-donations", ico: "💳", kw: "فيبس حساب بنكي تبرع تبرعات vipps konto bank donate", labels: { nb: "Vipps-nummer, bankkonto & donasjon", en: "Vipps Number, Bank Account & Donations", ar: "رقم Vipps والحساب البنكي للتبرع", ur: "Vipps اور بینک اکاؤنٹ", fa: "شماره Vipps و حساب بانکی", ps: "Vipps او بانکي حساب", so: "Vipps & Akoonka Bangiga", tr: "Vipps ve Banka Hesabı", ku: "Vipps û Hesabê Bankê" } },
    { tab: "adm-settings", anchor: "#adm-sec-recurring", ico: "🔁", kw: "تبرع شهري كفالة ثابتة faste gaver avtalegiro recurring monthly pledge", labels: { nb: "Faste månedlige gaver (Vipps / AvtaleGiro)", en: "Recurring Monthly Donations", ar: "التبرعات الشهرية الثابتة", ur: "ماہانہ مستقل عطیات", fa: "کمک‌های ماهانه منظم", ps: "میاشتنۍ منظمې مرستې", so: "Deeqaha Billaha ah", tr: "Düzenli Aylık Bağışlar", ku: "Alîkariyên Mehane" } },
    { tab: "adm-settings", anchor: "#adm-sec-ramadan-timetable", ico: "🌙", kw: "رمضان امساكية إمساكية صيام افطار إفطار مواقيت 30 يوم ramadan imsak iftar timetable schedule", labels: { nb: "Ramadan-bønnetabell (30 dager & startdato)", en: "Ramadan 30-Day Timetable & Start Date", ar: "إمساكية ومواقيت شهر رمضان (تحديد أول يوم واعتماد 30 يوماً)", ur: "رمضان 30 روزہ اوقاتِ نماز اور تاریخ آغاز", fa: "جدول ۳۰ روزه ماه رمضان و تاریخ شروع", ps: "د رمضان ۳۰ ورځنی مهالوېش او پیل نېټه", so: "Jadwalka 30-ka Maalmood ee Ramadaan", tr: "Ramazan 30 Günlük İmsakiye ve Başlangıç Tarihi", ku: "Îmsakiyeya 30 Rojî ya Remezanê" } },
    { tab: "adm-settings", anchor: "#adm-sec-zakat", ico: "🧮", kw: "زكاة الفطر نصاب ذهب فطرة zakat fitr nisab gold", labels: { nb: "Zakat & Zakat al-Fitr satser", en: "Zakat & Zakat al-Fitr Calculator Rates", ar: "إعدادات حاسبة الزكاة وزكاة الفطر", ur: "زکوٰۃ اور فطرانہ کی شرح", fa: "نرخ زکات و زکات فطره", ps: "د زکات او فطرانې نرخونه", so: "Xisaabiyaha Sakada & Fidriga", tr: "Zekât & Fitre Oranları", ku: "Rêjeyên Zekat û Fitrê" } },
    { tab: "adm-settings", anchor: "#adm-sec-halal", ico: "🥩", kw: "حلال مطاعم لحوم متاجر halal food meat restaurants", labels: { nb: "Halal-guide & butikker i Harstad", en: "Harstad Halal Directory", ar: "دليل المطاعم والمتاجر الحلال في هارستاد", ur: "ہارسٹاڈ حلال ڈائریکٹری", fa: "راهنمای حلال هارستاد", ps: "د هارسټاد حلال لارښود", so: "Hagaha Xalaasha Harstad", tr: "Harstad Helal Rehberi", ku: "Rêbera Helal a Harstad" } },
    { tab: "adm-settings", anchor: "#adm-sec-encyclopedia", ico: "📚", kw: "موسوعة اسلامية اعجاز حوار قاف leksikon encyclopedia qaf ai dialogue science linguistic", labels: { nb: "Islamsk leksikon & Qaf AI", en: "Islamic Encyclopedia & Qaf AI", ar: "إدارة الموسوعة الإسلامية وبحث قاف", ur: "اسلامی انسائیکلوپیڈیا اور قاف", fa: "مدیریت دایره‌المعارف اسلامی و قاف", ps: "د اسلامي موسوعې اداره", so: "Mawsuucadda Islaamka & Qaf AI", tr: "İslam Ansiklopedisi & Qaf AI", ku: "Ansîklopediya Îslamî & Qaf AI" } },
    { tab: "adm-community", anchor: "#adm-sec-mosque-prayers", ico: "🕌", kw: "جمعة اقامة إقامة مواقيت صلاة مسجد jumuah iqamah fredagsbonn prayer mosque offsets", labels: { nb: "Fredagsbønn (Jumuah) & Iqamah-tider", en: "Jumuah Time & Iqamah Offsets", ar: "وقت صلاة الجمعة ودقائق الإقامة (المسجد)", ur: "جمعہ اور اقامت کے اوقات", fa: "وقت نماز جمعه و دقایق اقامه", ps: "د جمعې وخت او د اقامت دقیقې", so: "Waqtiga Jimcaha & Iqaamada", tr: "Cuma Vakti & İkamet Dakikaları", ku: "Dema Nimêja Înê & Îqamet" } },
    { tab: "adm-users", anchor: "#adm-sec-backup", ico: "💾", kw: "نسخ احتياطي استعادة حفظ استرجاع json backup restore sikkerhetskopi gjenopprett", labels: { nb: "Sikkerhetskopi & gjenoppretting (Full JSON)", en: "Full JSON Backup & Restore Center", ar: "النسخ الاحتياطي والاستعادة الكاملة (JSON)", ur: "مکمل JSON بیک اپ اور بحالی", fa: "پشتیبان‌گیری و بازیابی کامل (JSON)", ps: "بشپړ JSON بیک‌اپ او بېرته راوستل", so: "Nuqul-kaydin & Soo-celin (JSON)", tr: "Tam JSON Yedekleme & Geri Yükleme", ku: "Hilanîna Ewle & Vegerandin (JSON)" } },
    { tab: "adm-settings", anchor: "#adm-sec-constants", ico: "🕒", kw: "ثوابت جمعة اقامة إقامة توقيت مواقيت صلاة بنك bankid tawkit jumuah iqamah prayer", labels: { nb: "Konstanter, Fredagsbønn, Iqamah & BankID", en: "Site Constants, Jumuah, Iqamah & BankID", ar: "الثوابت، وقت الجمعة، الإقامة وBankID", ur: "جمعہ، اقامت اور بنیادی ترتیبات", fa: "تنظیمات ثابت، نماز جمعه، اقامه و BankID", ps: "جمعه، اقامت او بنسټیز تنظیمات", so: "Jadwalka Jimcaha, Iqaamada & BankID", tr: "Cuma, İkamet, Sabitler & BankID", ku: "Nimêja Înê, Îqamet & BankID" } },
    { tab: "adm-settings", anchor: "#adm-sec-emails", ico: "✉️", kw: "بريد ايميل إيميل تواصل اقسام e-post email contact departments", labels: { nb: "E-postadresser for avdelinger & kontakt", en: "Department Contact Emails", ar: "عناوين البريد الإلكتروني للأقسام والتواصل", ur: "شعبہ جاتی ای میل پتے", fa: "ایمیل‌های تماس بخش‌ها", ps: "د څانګو برېښنالیکونه", so: "Iimayllada Waaxyaha", tr: "Bölüm E-posta Adresleri", ku: "E-peyama Beşan" } },
    { tab: "adm-settings", anchor: "#adm-sec-janazah", ico: "🕊️", kw: "جنائز جنازة وفاة مقبرة janazah funeral gravplass", labels: { nb: "Janazah-komité & begravelseshjelp", en: "Janazah Committee Contacts", ar: "لجنة الجنائز وخدمة الوفيات", ur: "جنازہ کمیٹی رابطہ", fa: "کمیته جنازه و تدفین", ps: "د جنازې کمېټه", so: "Guddiga Janaasada", tr: "Cenaze Komitesi", ku: "Komîteya Cenazeyê" } },
    { tab: "adm-settings", anchor: "#adm-sec-board", ico: "👔", kw: "مجلس ادارة إدارة اعضاء لجان styret board committees", labels: { nb: "Styremedlemmer & komiteer", en: "Board of Directors & Committees", ar: "إدارة مجلس الإدارة واللجان", ur: "بورڈ آف ڈائریکٹرز اور کمیٹیاں", fa: "هیئت‌مدیره و کمیته‌ها", ps: "د مدیره پلاوي او کمېټو اداره", so: "Guddiga Maamulka", tr: "Yönetim Kurulu & Komiteler", ku: "Lijneya Rêveberiyê" } },
    { tab: "adm-quran", anchor: "#adm-quran", ico: "📖", kw: "قران قرآن مدرسة فارس الشهر مقرر الاسبوع koranskole knight syllabus", labels: { nb: "Koranskole, Månedens helt & Ukens pensum", en: "Quran School, Knight of Month & Weekly Syllabus", ar: "مدرسة القرآن، فارس الشهر ومقرر الأسبوع", ur: "قرآن اسکول، ماہ کا ستارہ اور ہفتہ وار سبق", fa: "مکتب قرآن، قهرمان ماه و درس هفته", ps: "د قرآن مدرسه، د میاشتې اتل او د اونۍ درس", so: "Dugsiga Quraanka & Casharka Usbuuca", tr: "Kur'an Okulu, Ayın Kahramanı & Haftalık Ödev", ku: "Dibistana Quranê & Dersa Hefteyê" } },
    { tab: "adm-news", anchor: "#adm-news", ico: "📰", kw: "اخبار أخبار مقال نشر مسودة nyheter news articles draft", labels: { nb: "Nyheter, aktiviteter & kunngjøringer", en: "News, Activities & Announcements", ar: "إدارة الأخبار والنشاطات والمسودات", ur: "خبریں اور سرگرمیاں", fa: "اخبار، فعالیت‌ها و پیش‌نویس‌ها", ps: "خبرونه او فعالیتونه", so: "Wararka & Waxqabadyada", tr: "Haberler & Etkinlikler", ku: "Nûçe & Çalakî" } },
    { tab: "adm-ticker", anchor: "#adm-ticker", ico: "📢", kw: "شريط متحرك اعلان عاجل nyhetsstripe ticker marquee", labels: { nb: "Nyhetsstripe & hastemeldinger", en: "Scrolling News Ticker", ar: "شريط الأخبار المتحرك والإعلانات العاجلة", ur: "نیوز ٹکر پٹی", fa: "نوار اخبار متحرک", ps: "د خبرونو روانه پټۍ", so: "Xariijinta Wararka", tr: "Kayan Haber Bandı", ku: "Şerîta Nûçeyan" } },
    { tab: "adm-gallery", anchor: "#adm-gallery", ico: "🖼️", kw: "معرض صور فيديو تنظيف galleri gallery photos videos", labels: { nb: "Foto- og videogalleri (opprydding)", en: "Photo & Video Gallery", ar: "معرض الصور والفيديو والتنظيف الذكي", ur: "تصاویر اور ویڈیو گیلری", fa: "گالری تصاویر و ویدیو", ps: "د انځورونو او ویډیو ګالري", so: "Sawirrada & Fiidiyowyada", tr: "Fotoğraf & Video Galerisi", ku: "Galeriya Wêne û Vîdyoyan" } },
    { tab: "adm-members", anchor: "#adm-members", ico: "👥", kw: "اعضاء أعضاء عضوية تسجيل 15 سنة medlemmer members registry", labels: { nb: "Medlemsregister & 15+-bekreftelse", en: "Members Registry & 15+ Confirmations", ar: "سجل الأعضاء وتأكيدات +15 سنة", ur: "ارکان کا رجسٹر", fa: "فهرست اعضا و تأیید ۱۵+ سال", ps: "د غړو راجستر", so: "Diiwaanka Xubnaha", tr: "Üye Kayıt Defteri", ku: "Tomara Endaman" } },
    { tab: "adm-display", anchor: "#adm-display", ico: "👁️", kw: "عرض اظهار إظهار اخفاء إخفاء ظهور اقسام visning skjul visibility display toggle", labels: { nb: "Visning & innhold (Vis / Skjul alt)", en: "Display & Visibility Control (Show / Hide)", ar: "التحكم بالعرض والإظهار والإخفاء", ur: "ڈسپلے اور ظہور کنٹرول", fa: "کنترل نمایش و مخفی‌سازی بخش‌ها", ps: "د ښکارېدو او پټولو کنټرول", so: "Xakamaynta Muuqashada", tr: "Görünürlük & Gösterim Kontrolü", ku: "Kontrola Xuyabûn û Veşartinê" } },
    { tab: "adm-cms", anchor: "#adm-cms", ico: "✍️", kw: "نصوص تحرير تعديل شامل cms text editor innhold", labels: { nb: "Universal tekst- & innholdsredigerer (CMS)", en: "Universal Site Text Editor (CMS)", ar: "محرر النصوص والمحتوى الشامل (CMS)", ur: "جامع ویب سائٹ ٹیکسٹ ایڈیٹر", fa: "ویرایشگر جامع متن‌های سایت", ps: "د سایټ جامع متن سموونکی", so: "Tafatiraha Qoraallada Bogga", tr: "Evrensel Site Metin Düzenleyici", ku: "Serrastkerê Nivîsên Malperê" } },
    { tab: "adm-community", anchor: "#adm-annual-archive-box", ico: "📂", kw: "ارشيف أرشيف سنوي مالية شفافية جمعية عمومية årsrapport årsmøte archive financial transparency", labels: { nb: "Årsrapporter & økonomisk åpenhet", en: "Annual Financial & Assembly Archive", ar: "الأرشيف السنوي والشفافية المالية", ur: "سالانہ مالیاتی شفافیت آرکائیو", fa: "آرشیو سالانه و شفافیت مالی", ps: "کلنی مالي شفافیت آرشیف", so: "Kaydka Sanadlaha & Hufnaanta", tr: "Yıllık Rapor & Mali Şeffaflık Arşivi", ku: "Arşîva Salane û Şefafiyeta Darayî" } },
    { tab: "adm-pub-archive", anchor: "#adm-pub-archive", ico: "📜", adminOnly: true, kw: "سجل ارشفة أرشفة منشورات اضافة إضافة تعديل حذف تاريخ audit publications archive log history", labels: { nb: "Publikasjonslogg (Lagt til / Endret / Slettet)", en: "Publications Audit Archive (Add / Edit / Delete)", ar: "سجل أرشفة المنشورات (إضافة / تعديل / حذف — admin فقط)", ur: "اشاعتوں کا آڈٹ آرکائیو (شامل / ترمیم / حذف)", fa: "بایگانی ثبت تغییرات انتشارات (افزودن / ویرایش / حذف)", ps: "د خپرونو د بدلونونو آرشیف (اضافه / سمون / حذف)", so: "Diiwaanka Daabacaadda (Kudar / Beddel / Tirtir)", tr: "Yayın Değişiklik Arşivi (Ekle / Düzenle / Sil)", ku: "Arşîva Guhertinên Weşanan (Zêde / Biguherîne / Jê bibe)" } },
    { tab: "adm-stats", anchor: "#adm-stats", ico: "📊", adminOnly: true, kw: "احصائيات إحصائيات زوار زيارات مشاهدات عداد الاقسام أكثر مشاهدة stats analytics visitors views counter traffic", labels: { nb: "Besøksstatistikk & mest sette seksjoner (kun admin)", en: "Visitor Counter & Most Viewed Sections (admin only)", ar: "عداد الزيارات وأكثر الأقسام مشاهدةً (admin فقط)", ur: "وزیٹرز کاؤنٹر اور مقبول حصے (صرف admin)", fa: "شمارنده بازدید و بخش‌های پربازدید (فقط admin)", ps: "د لیدونکو شمېرنه او ډېرې کتل شوې برخې (یوازې admin)", so: "Tirada Booqdayaasha & Qaybaha Ugu Badan (admin kaliya)", tr: "Ziyaretçi Sayacı ve En Çok Görüntülenen Bölümler (sadece admin)", ku: "Hejmartina Serdêran û Beşên Herî Zêde (tenê admin)" } },
    { tab: "adm-settings", anchor: "#adm-sec-link-health", ico: "🔗", kw: "روابط فحص معطلة سليمة متاجر صور سحابة links health check broken urls test storage", labels: { nb: "Lenkesjekk (Butikker, tilbud & skybilder)", en: "Link Health Check (Stores, Deals & Cloud Media)", ar: "فحص سلامة الروابط (المتاجر، العروض والصور السحابية)", ur: "لنک ہیلتھ چیک (اسٹورز اور تصاویر)", fa: "بررسی سلامت لینک‌ها (فروشگاه‌ها و تصاویر ابری)", ps: "د لینکونو روغتیا چک (پلورنځي او انځورونه)", so: "Hubinta Xiriiriyeyaasha (Dukaamada & Sawirrada)", tr: "Bağlantı Sağlık Kontrolü (Mağazalar & Görseller)", ku: "Kontrola Lînkan (Firoşgeh û Wêne)" } },
    { tab: "adm-users", anchor: "#adm-sec-storage", ico: "🗜️", adminOnly: true, kw: "مساحة سعة تخزين ضغط صور webp storage meter optimize compress firebase bucket", labels: { nb: "Lagringsmåler & WebP bildeoptimalisering", en: "Storage Meter & 1-Click WebP Image Optimizer", ar: "مقياس سعة التخزين وضغط الصور (WebP)", ur: "اسٹوریج میٹر اور WebP تصویر آپٹیمائزر", fa: "سنجش فضای ذخیره و فشرده‌سازی WebP", ps: "د ذخیره کولو کچه او د انځورونو WebP کمپریس", so: "Cabbirka Kaydka & Hagaajinta Sawirrada", tr: "Depolama Ölçer & WebP Görsel Sıkıştırıcı", ku: "Pîvana Hilanînê & Zexmkirina WebP" } },
    { tab: "adm-users", anchor: "#adm-users", ico: "👤", kw: "مستخدمين مستخدمون صلاحيات مشرفين تدقيق brukere tilgang users rbac audit", labels: { nb: "Brukere, roller, tilgang & logg", en: "Users, Roles, Permissions & Audit Log", ar: "المستخدمون والصلاحيات وسجل التدقيق", ur: "صارفین، اختیارات اور آڈٹ لاگ", fa: "کاربران، دسترسی‌ها و گزارش فعالیت", ps: "کاروونکي، واکونه او د فعالیت راپور", so: "Isticmaalayaasha & Ogolaanshaha", tr: "Kullanıcılar, Yetkiler & Denetim Kaydı", ku: "Bikarhêner, Desthilatî & Tomar" } }
  ];

  let admSettingsGroup = "all"; // "all" | "finance" | "services" | "core"

  function jumpToAdminTarget(tabId, anchorSelector, forceReRender) {
    if (tabId === "adm-settings" && anchorSelector && admSettingsGroup !== "all") {
      admSettingsGroup = "all";
      forceReRender = true;
    }
    if (!tabId) return;
    if ((tabId === "adm-pub-archive" || tabId === "adm-stats") ? !isPrimaryAdminOnly() : (tabId === "adm-users" ? !isSuperAdmin() : !hasPermission(tabId))) return;
    const tabBtn = document.querySelector(`#admin-tabs .admin-tab-btn[data-adm-tab="${tabId}"]`);
    if (tabBtn) {
      if (hasPermission("adm-news")) captureNewsDraftFromDom();
      document.querySelectorAll("#admin-tabs .admin-tab-btn").forEach(b => b.classList.toggle("active", b === tabBtn));
      document.querySelectorAll(".admin-panel-section").forEach(sec => sec.classList.toggle("active", sec.id === tabId));
    }
    const _ms = document.getElementById("admin-mob-tab-select"); if (_ms) _ms.value = tabId;
    Promise.resolve(renderSingleAdminTab(tabId, !!forceReRender)).then(() => {
      if (!anchorSelector) return;
      setTimeout(() => {
        const targetEl = document.querySelector(anchorSelector);
        if (!targetEl) return;
        const det = targetEl.tagName === "DETAILS" ? targetEl : targetEl.closest("details");
        if (det) det.open = true;
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        targetEl.classList.remove("adm-jump-highlight");
        void targetEl.offsetWidth;
        targetEl.classList.add("adm-jump-highlight");
        setTimeout(() => targetEl.classList.remove("adm-jump-highlight"), 2300);
      }, 55);
    });
  }

  function renderAdminQuickJumpBar(langCode) {
    const tabsWrap = document.getElementById("admin-tabs");
    if (!tabsWrap || !tabsWrap.parentNode) return;
    const l = langCode || getLang();
    const Q = ADM_QJ_UI[l] || ADM_QJ_UI.nb;
    let wrap = document.getElementById("admin-quick-jump-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "admin-quick-jump-wrap";
      wrap.className = "admin-qj-wrap";
      wrap.innerHTML = `
        <div class="admin-qj-input-row">
          <input type="search" id="admin-quick-jump-input" class="form-control admin-qj-input" autocomplete="off" />
          <kbd class="admin-qj-kbd" dir="ltr">${escapeHtml(Q.hint)}</kbd>
        </div>
        <div id="admin-quick-jump-results" class="admin-qj-results adm-u-008" role="listbox"></div>
      `;
      tabsWrap.insertAdjacentElement("beforebegin", wrap);

      const inp = document.getElementById("admin-quick-jump-input");
      const resBox = document.getElementById("admin-quick-jump-results");

      const updateResults = () => {
        const curL = getLang();
        const curQ = ADM_QJ_UI[curL] || ADM_QJ_UI.nb;
        const q = (inp.value || "").trim().toLowerCase();
        if (!q) {
          resBox.style.display = "none";
          resBox.innerHTML = "";
          return;
        }
        const allowed = ADM_QUICK_JUMP_INDEX.filter(item => {
          if (item.adminOnly || item.tab === "adm-pub-archive" || item.tab === "adm-stats") return isPrimaryAdminOnly();
          return item.tab === "adm-users" ? isSuperAdmin() : hasPermission(item.tab);
        });
        const matches = allowed.filter(item => {
          const allLabels = Object.values(item.labels || {}).join(" ").toLowerCase();
          return (item.kw + " " + allLabels).toLowerCase().includes(q);
        }).slice(0, 8);
        if (!matches.length) {
          resBox.innerHTML = `<div class="admin-qj-empty">${escapeHtml(curQ.noRes)}</div>`;
          resBox.style.display = "block";
          return;
        }
        resBox.innerHTML = matches.map((m, idx) => `
          <button type="button" class="admin-qj-item ${idx === 0 ? "is-top" : ""}" data-qj-tab="${escapeHtml(m.tab)}" data-qj-anchor="${escapeHtml(m.anchor)}">
            <span class="admin-qj-ico">${m.ico}</span>
            <span class="admin-qj-lbl">${escapeHtml(pickLang(m.labels, curL))}</span>
            <span class="admin-qj-arrow" aria-hidden="true">↵</span>
          </button>`).join("");
        resBox.style.display = "block";
      };

      inp.addEventListener("input", updateResults);
      inp.addEventListener("focus", () => { if ((inp.value || "").trim()) updateResults(); });
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") {
          inp.value = "";
          resBox.style.display = "none";
          resBox.innerHTML = "";
          inp.blur();
        } else if (ev.key === "Enter") {
          const firstBtn = resBox.querySelector(".admin-qj-item");
          if (firstBtn) {
            ev.preventDefault();
            firstBtn.click();
          }
        }
      });
      resBox.addEventListener("click", (ev) => {
        const btn = ev.target.closest(".admin-qj-item");
        if (!btn) return;
        const t = btn.dataset.qjTab;
        const a = btn.dataset.qjAnchor;
        inp.value = "";
        resBox.style.display = "none";
        resBox.innerHTML = "";
        jumpToAdminTarget(t, a, false);
      });
      document.addEventListener("click", (ev) => {
        if (!wrap.contains(ev.target)) {
          resBox.style.display = "none";
        }
      });
    }
    const inpEl = document.getElementById("admin-quick-jump-input");
    if (inpEl) inpEl.placeholder = Q.ph;
  }

  const ADM_PERF_UI = {
    nb: { panel: "Panel", enc: "Leksikon", lazy: "Hurtigmodus", pending: "Ventende oppdatering på forsiden", dirty: "Ulagrede endringer", syncOk: "Synkronisert i skyen", syncSaving: "Lagrer til skyen...", syncOff: "Frakoblet — lagret lokalt", syncLoc: "Lagret lokalt" },
    en: { panel: "Admin Panel", enc: "Encyclopedia", lazy: "Lazy Mode", pending: "Homepage refresh queued", dirty: "Unsaved edits", syncOk: "Cloud Synced", syncSaving: "Saving to cloud...", syncOff: "Offline — saved locally", syncLoc: "Saved locally" },
    ar: { panel: "لوحة التحكم", enc: "الموسوعة", lazy: "التحميل الكسول", pending: "تحديث الواجهة مؤجّل حتى الإغلاق", dirty: "تعديلات غير محفوظة", syncOk: "متزامن سحابياً", syncSaving: "جارٍ الحفظ للسحابة...", syncOff: "غير متصل — محفوظ محلياً", syncLoc: "محفوظ محلياً" },
    ur: { panel: "ایڈمن پینل", enc: "انسائیکلوپیڈیا", lazy: "تیز رفتار موڈ", pending: "ہوم پیج اپڈیٹ بند کرنے پر ہوگی", dirty: "غیر محفوظ تبدیلیاں", syncOk: "کلاؤڈ سے ہم آہنگ", syncSaving: "کلاؤڈ میں محفوظ ہو رہا ہے...", syncOff: "آف لائن — مقامی محفوظ", syncLoc: "مقامی محفوظ" },
    fa: { panel: "پنل مدیریت", enc: "دایره‌المعارف", lazy: "حالت سریع", pending: "بروزرسانی صفحه اصلی هنگام بستن", dirty: "تغییرات ذخیره‌نشده", syncOk: "همگام با ابر", syncSaving: "در حال ذخیره ابری...", syncOff: "آفلاین — ذخیره محلی", syncLoc: "ذخیره محلی" },
    ps: { panel: "د ادارې پینل", enc: "موسوعه", lazy: "چټک حالت", pending: "د اصلي پاڼې تازه کول په تمه", dirty: "نا ثبت شوي بدلونونه", syncOk: "له ورېځې سره همغږی", syncSaving: "په ورېځه کې ثبتېږي...", syncOff: "آفلاین — محلي ثبت", syncLoc: "محلي ثبت" },
    so: { panel: "Maamulka", enc: "Mawsuucadda", lazy: "Habka Degdegga", pending: "Cusboonaysiinta bogga waa la sugayaa", dirty: "Isbeddello aan la kaydin", syncOk: "La waafajiyay Cloud", syncSaving: "Waa la kaydinayaa...", syncOff: "Offline — maxalli ah", syncLoc: "Maxalli ahaan u kaydsan" },
    tr: { panel: "Yönetim Paneli", enc: "Ansiklopedi", lazy: "Hızlı Mod", pending: "Ana sayfa kapatınca yenilenecek", dirty: "Kaydedilmemiş değişiklik", syncOk: "Bulutla Eşitlendi", syncSaving: "Buluta kaydediliyor...", syncOff: "Çevrimdışı — yerel kayıt", syncLoc: "Yerel olarak kaydedildi" },
    ku: { panel: "Panela Rêveberiyê", enc: "Ansîklopedî", lazy: "Moda Bilez", pending: "Nûkirina rûpela sereke li bendê ye", dirty: "Guhertinên nehatî tomarkirin", syncOk: "Bi Ewr re Hevdeng", syncSaving: "Tê tomarkirin...", syncOff: "Bê înternet — herêmî tomar bû", syncLoc: "Herêmî tomar bû" }
  };

  function updateAdminPerfChip(langCode) {
    const kpiWrap = document.getElementById("admin-kpi-strip");
    if (!kpiWrap || !kpiWrap.parentNode) return;
    let bar = document.getElementById("admin-perf-telemetry-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "admin-perf-telemetry-bar";
      bar.className = "admin-perf-bar";
      kpiWrap.insertAdjacentElement("afterend", bar);
    }
    const l = langCode || getLang();
    const P = ADM_PERF_UI[l] || ADM_PERF_UI.nb;
    const perf = window.__NKS_PERF || {};
    const admMs = typeof perf.adminOpenMs === "number" ? `${perf.adminOpenMs} ms` : "—";
    const encMs = typeof perf.encOpenMs === "number" ? `${perf.encOpenMs} ms` : "—";
    const dispPend = (window.__NKS_ADM_MODS && window.__NKS_ADM_MODS.governance && typeof window.__NKS_ADM_MODS.governance.hasUnsavedDisplayChanges === "function") ? window.__NKS_ADM_MODS.governance.hasUnsavedDisplayChanges() : false;
    const dirtyNow = (typeof isAdminFormDirty === "function" && isAdminFormDirty()) || dispPend;
    const dirtyHtml = dirtyNow
      ? `<span class="adm-perf-pill is-dirty">● ${escapeHtml(P.dirty || "Unsaved")}</span>`
      : "";
    const pendHtml = window.__NKS_PENDING_UI_REFRESH
      ? `<span class="adm-perf-pill is-warn">⏳ ${escapeHtml(P.pending)}</span>`
      : "";
    const sState = (typeof getAdminSyncState === "function") ? getAdminSyncState() : { status: "synced", lastSavedAt: 0 };
    const stTime = sState.lastSavedAt ? new Date(sState.lastSavedAt).toTimeString().slice(0, 8) : "";
    let syncCls = "is-ok", syncIco = "🟢", syncLbl = P.syncOk;
    if (sState.status === "saving") { syncCls = "is-warn"; syncIco = "🟡"; syncLbl = P.syncSaving; }
    else if (sState.status === "offline") { syncCls = "is-dirty"; syncIco = "🔴"; syncLbl = P.syncOff; }
    else if (sState.status === "local") { syncCls = ""; syncIco = "💾"; syncLbl = P.syncLoc; }
    const syncPillHtml = `<span class="adm-perf-pill ${syncCls}">${syncIco} ${escapeHtml(syncLbl)}${stTime ? ` <small dir="ltr">(${escapeHtml(stTime)})</small>` : ""}</span>`;
    bar.innerHTML = `
      ${syncPillHtml}
      <span class="adm-perf-pill">⚡ ${escapeHtml(P.panel)}: <strong dir="ltr">${escapeHtml(admMs)}</strong></span>
      <span class="adm-perf-pill">📚 ${escapeHtml(P.enc)}: <strong dir="ltr">${escapeHtml(encMs)}</strong></span>
      <span class="adm-perf-pill is-ok">🚀 ${escapeHtml(P.lazy)} <small dir="ltr">(${Object.keys(window.__NKS_ADM_MODS || {}).length + (window.__NKS_ADM_CMS ? 1 : 0)}/4)</small></span>
      ${(() => {
        try {
          const raw = localStorage.getItem("nks_last_lhc_result");
          if (!raw) return "";
          const lr = JSON.parse(raw);
          if (!lr || !lr.total) return "";
          const allOk = lr.ok === lr.total;
          const lblMap = { nb: "Lenker", en: "Links", ar: "الروابط", ur: "لنکس", fa: "لینک‌ها", ps: "لینکونه", so: "Xiriiriyeyaal", tr: "Bağlantılar", ku: "Lînk" };
          return `<span class="adm-perf-pill ${allOk ? "is-ok" : "is-warn"}">${allOk ? "🔗" : "⚠️"} ${escapeHtml(lblMap[l] || "Links")}: <strong dir="ltr">${lr.ok}/${lr.total}</strong></span>`;
        } catch { return ""; }
      })()}
      ${(() => {
        if (typeof getStorageQuotaMetrics !== "function") return "";
        const m = getStorageQuotaMetrics();
        const st9 = {
          nb: { lbl: "Lager", mig: (n) => `☁️ Flytt ${n} Base64`, migrating: "⏳ Flytter...", done: (n, kb) => `✅ ${n} filer flyttet til Cloud Storage (-${kb} KB)`, none: "✅ Ingen Base64-filer igjen.", err: "⚠️ Kunne ikke koble til Cloud Storage. Sjekk Firebase-innlogging." },
          en: { lbl: "Storage", mig: (n) => `☁️ Migrate ${n} Base64`, migrating: "⏳ Migrating...", done: (n, kb) => `✅ Migrated ${n} files to Cloud Storage (-${kb} KB)`, none: "✅ No Base64 files left.", err: "⚠️ Cloud Storage migration failed. Verify Firebase sign-in." },
          ar: { lbl: "التخزين", mig: (n) => `☁️ ترحيل ${n} Base64`, migrating: "⏳ جارٍ الترحيل...", done: (n, kb) => `✅ تم ترحيل ${n} ملفاً إلى Cloud Storage (توفير ${kb} KB)`, none: "✅ لا توجد صور Base64 متبقية.", err: "⚠️ تعذّر الترحيل إلى Cloud Storage. تحقّق من اتصال Firebase." },
          ur: { lbl: "اسٹوریج", mig: (n) => `☁️ ${n} Base64 منتقل کریں`, migrating: "⏳ منتقلی جاری ہے...", done: (n, kb) => `✅ ${n} فائلیں Cloud Storage میں منتقل ہو گئیں (-${kb} KB)`, none: "✅ کوئی Base64 فائل باقی نہیں۔", err: "⚠️ Cloud Storage منتقلی ناکام رہی۔" },
          fa: { lbl: "حافظه", mig: (n) => `☁️ انتقال ${n} Base64`, migrating: "⏳ در حال انتقال...", done: (n, kb) => `✅ ${n} فایل به Cloud Storage منتقل شد (-${kb} KB)`, none: "✅ هیچ فایل Base64 باقی نمانده است.", err: "⚠️ انتقال به Cloud Storage ناموفق بود." },
          ps: { lbl: "ذخیره", mig: (n) => `☁️ ${n} Base64 لېږدول`, migrating: "⏳ لېږد روان دی...", done: (n, kb) => `✅ ${n} فایلونه Cloud Storage ته ولېږدول شول (-${kb} KB)`, none: "✅ هیڅ Base64 فایل پاتې نه دی.", err: "⚠️ Cloud Storage ته لېږد ناکام شو." },
          so: { lbl: "Kaydka", mig: (n) => `☁️ Wareeji ${n} Base64`, migrating: "⏳ Waa la wareejinayaa...", done: (n, kb) => `✅ ${n} fayl ayaa loo wareejiyay Cloud Storage (-${kb} KB)`, none: "✅ Ma jiro fayl Base64 ah oo hadhay.", err: "⚠️ U-wareejinta Cloud Storage way fashilantay." },
          tr: { lbl: "Depolama", mig: (n) => `☁️ ${n} Base64 Aktar`, migrating: "⏳ Aktarılıyor...", done: (n, kb) => `✅ ${n} dosya Cloud Storage'a aktarıldı (-${kb} KB)`, none: "✅ Kalan Base64 dosyası yok.", err: "⚠️ Cloud Storage aktarımı başarısız oldu." },
          ku: { lbl: "Hilanîn", mig: (n) => `☁️ ${n} Base64 Veguheze`, migrating: "⏳ Tê veguhestin...", done: (n, kb) => `✅ ${n} pel bo Cloud Storage hatin veguhestin (-${kb} KB)`, none: "✅ Tu pelê Base64 nemaye.", err: "⚠️ Veguhestina Cloud Storage bi ser neket." }
        };
        const stUi = st9[l] || st9.nb;
        const stCls = m.level === "danger" ? "is-dirty" : (m.level === "warn" ? "is-warn" : "is-ok");
        const barW = Math.max(4, Math.min(100, m.pct));
        const migBtnHtml = m.base64Count > 0
          ? `<button type="button" class="adm-perf-mig-btn" id="adm-perf-migrate-b64-btn" title="Base64: ${m.base64Kb} KB">${escapeHtml(stUi.mig(m.base64Count))}</button>`
          : "";
        return `<span class="adm-perf-pill ${stCls} adm-storage-pill" title="localStorage ${m.kb} KB / 5120 KB">💾 ${escapeHtml(stUi.lbl)}: <strong dir="ltr">${m.kb} KB (${m.pct}%)</strong><span class="adm-storage-meter" aria-hidden="true"><span class="adm-storage-meter-fill is-${m.level}" data-pct="${barW}"></span></span></span>${migBtnHtml}`;
      })()}
      ${dirtyHtml}
      ${pendHtml}
    `;
    const fillEl = bar.querySelector(".adm-storage-meter-fill");
    if (fillEl) fillEl.style.width = `${fillEl.getAttribute("data-pct") || "4"}%`;
    const migBtn = document.getElementById("adm-perf-migrate-b64-btn");
    if (migBtn && typeof migrateAllBase64ToCloud === "function") {
      migBtn.addEventListener("click", async () => {
        const curL = getLang();
        const msg9 = {
          nb: { run: "⏳ Flytter...", done: (n, kb) => `✅ ${n} filer flyttet til Cloud Storage (-${kb} KB)`, none: "✅ Ingen Base64-filer igjen.", err: "⚠️ Kunne ikke koble til Cloud Storage. Sjekk Firebase-innlogging." },
          en: { run: "⏳ Migrating...", done: (n, kb) => `✅ Migrated ${n} files to Cloud Storage (-${kb} KB)`, none: "✅ No Base64 files left.", err: "⚠️ Cloud Storage migration failed. Verify Firebase sign-in." },
          ar: { run: "⏳ جارٍ الترحيل...", done: (n, kb) => `✅ تم ترحيل ${n} ملفاً إلى Cloud Storage (توفير ${kb} KB)`, none: "✅ لا توجد صور Base64 متبقية.", err: "⚠️ تعذّر الترحيل إلى Cloud Storage. تحقّق من اتصال Firebase." },
          ur: { run: "⏳ منتقلی جاری ہے...", done: (n, kb) => `✅ ${n} فائلیں Cloud Storage میں منتقل ہو گئیں (-${kb} KB)`, none: "✅ کوئی Base64 فائل باقی نہیں۔", err: "⚠️ Cloud Storage منتقلی ناکام رہی۔" },
          fa: { run: "⏳ در حال انتقال...", done: (n, kb) => `✅ ${n} فایل به Cloud Storage منتقل شد (-${kb} KB)`, none: "✅ هیچ فایل Base64 باقی نمانده است.", err: "⚠️ انتقال به Cloud Storage ناموفق بود." },
          ps: { run: "⏳ لېږد روان دی...", done: (n, kb) => `✅ ${n} فایلونه Cloud Storage ته ولېږدول شول (-${kb} KB)`, none: "✅ هیڅ Base64 فایل پاتې نه دی.", err: "⚠️ Cloud Storage ته لېږد ناکام شو." },
          so: { run: "⏳ Waa la wareejinayaa...", done: (n, kb) => `✅ ${n} fayl ayaa loo wareejiyay Cloud Storage (-${kb} KB)`, none: "✅ Ma jiro fayl Base64 ah oo hadhay.", err: "⚠️ U-wareejinta Cloud Storage way fashilantay." },
          tr: { run: "⏳ Aktarılıyor...", done: (n, kb) => `✅ ${n} dosya Cloud Storage'a aktarıldı (-${kb} KB)`, none: "✅ Kalan Base64 dosyası yok.", err: "⚠️ Cloud Storage aktarımı başarısız oldu." },
          ku: { run: "⏳ Tê veguhestin...", done: (n, kb) => `✅ ${n} pel bo Cloud Storage hatin veguhestin (-${kb} KB)`, none: "✅ Tu pelê Base64 nemaye.", err: "⚠️ Veguhestina Cloud Storage bi ser neket." }
        };
        const mu = msg9[curL] || msg9.nb;
        migBtn.disabled = true;
        migBtn.setAttribute("aria-busy", "true");
        migBtn.textContent = mu.run;
        try {
          const res = await migrateAllBase64ToCloud();
          if (res.migrated > 0) toast(mu.done(res.migrated, res.freedKb), "success", 5500);
          else if (res.failed > 0 || !res.ok) toast(mu.err, "warn", 5500);
          else toast(mu.none, "info", 4000);
        } catch {
          toast(mu.err, "warn", 5500);
        } finally {
          updateAdminPerfChip(curL);
        }
      });
    }
  }

  // ---- CONCURRENT EDIT REVISION GUARD BANNER (9 LANGUAGES) ----
  const ADM_CONFLICT_UI = {
    nb: { msg: (by, sc) => `⚠️ En annen administrator (${by}) lagret nettopp endringer i «${sc}». Vil du laste inn siste versjon?`, reload: "🔄 Last inn siste", dismiss: "Ignorer" },
    en: { msg: (by, sc) => `⚠️ Another admin (${by}) just saved changes in «${sc}». Reload the latest version?`, reload: "🔄 Reload Latest", dismiss: "Dismiss" },
    ar: { msg: (by, sc) => `⚠️ قام مشرف آخر (${by}) بحفظ تعديلات جديدة في قسم «${sc}» قبل لحظات. هل تريد تحديث العرض الآن؟`, reload: "🔄 تحديث العرض الآن", dismiss: "تجاهل" },
    ur: { msg: (by, sc) => `⚠️ ایک اور منتظم (${by}) نے ابھی «${sc}» میں تبدیلیاں محفوظ کی ہیں۔ کیا تازہ ترین ورژن لوڈ کریں؟`, reload: "🔄 تازہ ورژن لوڈ کریں", dismiss: "نظرانداز کریں" },
    fa: { msg: (by, sc) => `⚠️ مدیر دیگری (${by}) همین الان تغییراتی در بخش «${sc}» ذخیره کرد. بارگذاری نسخه جدید؟`, reload: "🔄 بارگذاری نسخه جدید", dismiss: "نادیده گرفتن" },
    ps: { msg: (by, sc) => `⚠️ بل مدیر (${by}) همدا اوس په «${sc}» کې بدلونونه ثبت کړل. آیا وروستۍ نسخه تازه کړئ؟`, reload: "🔄 تازه کول", dismiss: "پرېښودل" },
    so: { msg: (by, sc) => `⚠️ Maamule kale (${by}) ayaa hadda wax ka beddelay «${sc}». Ma rabtaa inaad cusboonaysiiso?`, reload: "🔄 Cusboonaysii", dismiss: "Iska dhaaf" },
    tr: { msg: (by, sc) => `⚠️ Başka bir yönetici (${by}) az önce «${sc}» bölümünde değişiklik kaydetti. Son sürümü yüklemek ister misiniz?`, reload: "🔄 Son Sürümü Yükle", dismiss: "Kapat" },
    ku: { msg: (by, sc) => `⚠️ Rêvebirekî din (${by}) niha di «${sc}» de guhertin tomar kir. Guhertoya nû bar bike?`, reload: "🔄 Nû bar bike", dismiss: "Paşguh bike" }
  };

  function showAdminConflictBanner(info) {
    if (!info) return;
    const b = document.getElementById("admin-cloud-sync-banner");
    if (!b) return;
    const l = getLang();
    const C = ADM_CONFLICT_UI[l] || ADM_CONFLICT_UI.nb;
    b.dataset.conflictBanner = "1";
    b.style.display = "flex";
    b.innerHTML = `
      <span class="adm-u-007">${escapeHtml(C.msg(info.by || "admin", info.scope || "settings"))}</span>
      <span class="adm-u-009">
        <button type="button" class="btn btn-gold btn-sm" id="adm-conflict-reload">${escapeHtml(C.reload)}</button>
        <button type="button" class="btn btn-outline btn-sm" id="adm-conflict-dismiss">${escapeHtml(C.dismiss)}</button>
      </span>
    `;
    const rBtn = document.getElementById("adm-conflict-reload");
    if (rBtn) rBtn.addEventListener("click", () => {
      if (typeof clearAdminConflictNotice === "function") clearAdminConflictNotice();
      clearAdminDirty();
      renderAdminPanel();
      toast("✅ " + tAdm("savedOk"), "success");
    });
    const dBtn = document.getElementById("adm-conflict-dismiss");
    if (dBtn) dBtn.addEventListener("click", () => {
      if (typeof clearAdminConflictNotice === "function") clearAdminConflictNotice();
    });
  }

  // ---- 30-SECOND SOFT-DELETE UNDO TOAST (9 LANGUAGES) ----
  const ADM_UNDO_UI = {
    nb: { deleted: "Slettet:", undo: "↩️ Angre sletting", restored: "✅ Gjenopprettet!" },
    en: { deleted: "Deleted:", undo: "↩️ Undo Delete", restored: "✅ Restored!" },
    ar: { deleted: "تم حذف:", undo: "↩️ تراجع عن الحذف", restored: "✅ تمّت استعادة العنصر بنجاح!" },
    ur: { deleted: "حذف کر دیا گیا:", undo: "↩️ واپس لائیں", restored: "✅ کامیابی سے بحال ہو گیا!" },
    fa: { deleted: "حذف شد:", undo: "↩️ بازگردانی", restored: "✅ با موفقیت بازیابی شد!" },
    ps: { deleted: "حذف شو:", undo: "↩️ بېرته راوستل", restored: "✅ په بریالیتوب بېرته راوستل شو!" },
    so: { deleted: "La tirtiray:", undo: "↩️ Soo celi", restored: "✅ Waa la soo celiyay!" },
    tr: { deleted: "Silindi:", undo: "↩️ Geri Al", restored: "✅ Başarıyla geri yüklendi!" },
    ku: { deleted: "Hat jêbirin:", undo: "↩️ Paşve vegere", restored: "✅ Bi serkeftî hat vegerandin!" }
  };

  let _admUndoTimer = null;
  let _admUndoInterval = null;
  let _admUndoPayload = null;

  function dismissAdminUndoToast(commitExpire) {
    if (_admUndoTimer) { clearTimeout(_admUndoTimer); _admUndoTimer = null; }
    if (_admUndoInterval) { clearInterval(_admUndoInterval); _admUndoInterval = null; }
    const expireFn = (commitExpire && _admUndoPayload && typeof _admUndoPayload.onExpireCommitFn === "function")
      ? _admUndoPayload.onExpireCommitFn
      : null;
    _admUndoPayload = null;
    const el = document.getElementById("nks-admin-undo-toast");
    if (el) el.remove();
    if (expireFn) {
      try { expireFn(); } catch {}
    }
  }

  function registerAdminUndo(labelStr, restoreFn, onExpireCommitFn) {
    dismissAdminUndoToast(true);
    _admUndoPayload = { label: String(labelStr || "").slice(0, 64), restoreFn, onExpireCommitFn: typeof onExpireCommitFn === "function" ? onExpireCommitFn : null };
    let secs = 30;
    const l = getLang();
    const U9 = ADM_UNDO_UI[l] || ADM_UNDO_UI.nb;

    const host = document.querySelector("#modal-admin-panel .modal-dialog") || document.body;
    const bar = document.createElement("div");
    bar.id = "nks-admin-undo-toast";
    bar.className = "adm-undo-toast";
    bar.setAttribute("role", "status");
    bar.setAttribute("aria-live", "polite");
    bar.innerHTML = `
      <span class="adm-undo-msg">🗑️ <strong>${escapeHtml(U9.deleted)}</strong> ${escapeHtml(_admUndoPayload.label)} <small id="adm-undo-sec" dir="ltr">(${secs}s)</small></span>
      <span class="adm-undo-actions">
        <button type="button" class="btn btn-gold btn-sm" id="adm-undo-btn">${escapeHtml(U9.undo)}</button>
        <button type="button" class="adm-undo-close" id="adm-undo-close" aria-label="Close">&times;</button>
      </span>
    `;
    host.appendChild(bar);

    document.getElementById("adm-undo-btn")?.addEventListener("click", () => {
      const fn = _admUndoPayload && _admUndoPayload.restoreFn;
      const lbl = _admUndoPayload && _admUndoPayload.label;
      dismissAdminUndoToast();
      if (typeof fn === "function") {
        fn();
        logAdminAction("undo_restore", lbl || "item");
        toast(U9.restored, "success");
      }
    });
    document.getElementById("adm-undo-close")?.addEventListener("click", () => dismissAdminUndoToast(true));

    _admUndoInterval = setInterval(() => {
      secs -= 1;
      const secEl = document.getElementById("adm-undo-sec");
      if (secEl && secs > 0) secEl.textContent = `(${secs}s)`;
    }, 1000);
    _admUndoTimer = setTimeout(() => dismissAdminUndoToast(true), 30000);
  }


  // State for editing items inside Admin Panel (preserved across image uploads & tab switches!)

  function renderAdminPanel() {
    const lang = getLang();
    const pushLbl = document.getElementById("lbl-cloud-push");
    if (pushLbl) {
      const pMap = {
        nb: "Synkroniser alt til Firebase",
        en: "Sync All to Firebase",
        ar: "مزامنة الكل مع Firebase الآن",
        ur: "ابھی Firebase سے ہم آہنگ کریں",
        fa: "همگام‌سازی همه با Firebase",
        ps: "ټول له Firebase سره همغږي کړئ",
        so: "La midee Firebase hadda",
        tr: "Şimdi Firebase ile Eşitle",
        ku: "Niha bi Firebase re Hevdem bike"
      };
      pushLbl.textContent = pMap[lang] || pMap.nb;
    }
    const pubLbl = document.getElementById("lbl-publish-all");
    if (pubLbl) {
      const map = {
        nb: "Sikkerhetskopi (site-data.js)",
        en: "Backup (site-data.js)",
        ar: "نسخة احتياطية (site-data.js)",
        ur: "بیک اپ (site-data.js)",
        fa: "نسخه پشتیبان (site-data.js)",
        ps: "بیک اپ (site-data.js)",
        so: "Kayd (site-data.js)",
        tr: "Yedek (site-data.js)",
        ku: "Kopiya Parastinê (site-data.js)"
      };
      pubLbl.textContent = map[lang] || map.nb;
    }
    const admGrTabBtn = document.getElementById("adm-tab-greetings-btn") || document.querySelector('[data-adm-tab="adm-greetings"]');
    if (admGrTabBtn) {
      const grTabMap = {
        nb: "💐 Hilsener & kondolanser",
        en: "💐 Greetings & Condolences",
        ar: "💐 مناسبات اجتماعية",
        ur: "💐 مبارکباد اور تعزیت",
        fa: "💐 مناسبت‌های اجتماعی",
        ps: "💐 ټولنیزې مناسبتونه",
        so: "💐 Hambalyo & Tacsi",
        tr: "💐 Tebrikler & Taziye",
        ku: "💐 Pîrozbahî & Sersaxî"
      };
      admGrTabBtn.textContent = grTabMap[lang] || grTabMap.nb;
    }
    const admCmsTabBtn = document.getElementById("adm-tab-cms-btn") || document.querySelector('[data-adm-tab="adm-cms"]');
    if (admCmsTabBtn) {
      if (window.__NKS_ADM_CMS && typeof window.__NKS_ADM_CMS.getTabLabel === "function") {
        admCmsTabBtn.textContent = window.__NKS_ADM_CMS.getTabLabel(lang);
      } else {
        const cmsTabMap = {
          nb: "✍️ Innholds- & tekstredigerer",
          en: "✍️ Site Text & Content Editor",
          ar: "✍️ محرر النصوص والمحتوى",
          ur: "✍️ ویب سائٹ ٹیکسٹ ایڈیٹر",
          fa: "✍️ ویرایشگر متن و محتوا",
          ps: "✍️ د متن او منځپانګې سموونکی",
          so: "✍️ Tafatiraha Qoraalka",
          tr: "✍️ İçerik & Metin Düzenleyici",
          ku: "✍️ Serrastkerê Nivîsan"
        };
        admCmsTabBtn.textContent = cmsTabMap[lang] || cmsTabMap.nb;
      }
    }
    const admDispTabBtn = document.getElementById("adm-tab-display-btn") || document.querySelector('[data-adm-tab="adm-display"]');
    if (admDispTabBtn) {
      const dispTabMap = {
        nb: "👁️ Visning & innhold",
        en: "👁️ Display & Visibility",
        ar: "👁️ العرض والظهور",
        ur: "👁️ ڈسپلے اور ظہور",
        fa: "👁️ نمایش و محتوا",
        ps: "👁️ ښکارېدل او منځپانګه",
        so: "👁️ Muuqashada & Waxa Muuqda",
        tr: "👁️ Görünürlük & Gösterim",
        ku: "👁️ Xuyabûn û Nîşandan"
      };
      admDispTabBtn.textContent = dispTabMap[lang] || dispTabMap.nb;
    }
    const admUsrTabBtn = document.getElementById("adm-tab-users-btn") || document.querySelector('[data-adm-tab="adm-users"]');
    if (admUsrTabBtn) {
      const usrTabMap = {
        nb: "👤 Brukere & tilgang",
        en: "👤 Users & Permissions",
        ar: "👤 المستخدمون والصلاحيات",
        ur: "👤 صارفین اور اختیارات",
        fa: "👤 کاربران و صلاحیت‌ها",
        ps: "👤 کاروونکي او واکونه",
        so: "👤 Isticmaalayaasha & Ogolaanshaha",
        tr: "👤 Kullanıcılar & Yetkiler",
        ku: "👤 Bikarhêner & Desthilatî"
      };
      admUsrTabBtn.textContent = usrTabMap[lang] || usrTabMap.nb;
    }
    const admPubBtn = document.getElementById("adm-tab-pub-archive-btn") || document.querySelector('[data-adm-tab="adm-pub-archive"]');
    if (admPubBtn) {
      const pubTabMap = {
        nb: "📜 Publikasjonslogg",
        en: "📜 Publications Archive",
        ar: "📜 أرشيف تعديلات المنشورات",
        ur: "📜 اشاعتوں کا آرکائیو",
        fa: "📜 بایگانی تغییرات انتشارات",
        ps: "📜 د خپرونو د بدلون آرشیف",
        so: "📜 Diiwaanka Daabacaadda",
        tr: "📜 Yayın Arşiv Kaydı",
        ku: "📜 Arşîva Guhertinên Weşanan"
      };
      admPubBtn.textContent = pubTabMap[lang] || pubTabMap.nb;
      const _showPub = isPrimaryAdminOnly(); admPubBtn.classList.toggle("nks-init-hidden", !_showPub); admPubBtn.style.display = _showPub ? "" : "none";
    }
    const admStatsBtn = document.getElementById("adm-tab-stats-btn") || document.querySelector('[data-adm-tab="adm-stats"]');
    if (admStatsBtn) {
      const statsTabMap = {
        nb: "📊 Besøksstatistikk",
        en: "📊 Visitor Statistics",
        ar: "📊 إحصائيات الزيارات والأقسام",
        ur: "📊 وزٹرز اور سیکشن اعداد و شمار",
        fa: "📊 آمار بازدید و بخش‌ها",
        ps: "📊 د لیدونکو او برخو احصایه",
        so: "📊 Tirakoobka Booqdayaasha",
        tr: "📊 Ziyaretçi İstatistikleri",
        ku: "📊 Amarên Serdêr û Beşan"
      };
      admStatsBtn.textContent = statsTabMap[lang] || statsTabMap.nb;
      const _showStats = isPrimaryAdminOnly(); admStatsBtn.classList.toggle("nks-init-hidden", !_showStats); admStatsBtn.style.display = _showStats ? "" : "none";
    }
    if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.refreshBadge === "function") {
      window.NKS_FIREBASE.refreshBadge();
    }
    enforceAdminPermissions();
    if (!isLoggedIn()) return;
    const _t0 = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
    // Mark all tabs as dirty so any tab opened next will render fresh data on-demand
    markAllAdminTabsDirty();
    renderAdminWorkspaceChrome();
    // Render ONLY the currently active tab immediately for instant mobile responsiveness!
    const activeTabBtn = document.querySelector("#admin-tabs .admin-tab-btn.active[data-adm-tab]");
    const activeTabId = (activeTabBtn && activeTabBtn.dataset.admTab) || "adm-news";
    renderSingleAdminTab(activeTabId, true);
    const _t1 = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
    window.__NKS_PERF = window.__NKS_PERF || {};
    window.__NKS_PERF.adminOpenMs = Math.max(1, Math.round(_t1 - _t0));
    updateAdminPerfChip(lang);
    scheduleAdminModulesPrefetch();
  }

  let _admPrefetchScheduled = false;
  function scheduleAdminModulesPrefetch() {
    if (_admPrefetchScheduled || !isLoggedIn()) return;
    _admPrefetchScheduled = true;
    const runPrefetch = () => {
      if (!isLoggedIn()) return;
      const order = ["content", "settings", "display_users", "archive_stats", "community", "cms"];
      let idx = 0;
      const loadNext = () => {
        if (!isLoggedIn() || idx >= order.length) {
          updateAdminPerfChip(getLang());
          return;
        }
        const mk = order[idx++];
        if (isAdminModLoaded(mk)) { loadNext(); return; }
        loadAdminModule(mk).then(() => {
          updateAdminPerfChip(getLang());
          setTimeout(loadNext, 220);
        });
      };
      loadNext();
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(runPrefetch, { timeout: 1400 });
    } else {
      setTimeout(runPrefetch, 650);
    }
  }

  const _ALL_ADMIN_TAB_IDS = [
    "adm-news", "adm-ticker", "adm-dhikr", "adm-greetings", "adm-gallery",
    "adm-quran", "adm-community", "adm-members", "adm-sms",
    "adm-settings", "adm-cms", "adm-display", "adm-users", "adm-pub-archive", "adm-stats"
  ];
  const _admDirtyTabs = new Set(_ALL_ADMIN_TAB_IDS);
  const _admModPromises = {};
  window.__NKS_ADM_MODS = window.__NKS_ADM_MODS || {};

  let _pendingMemberFilter = "all";
  function getMemberFilterMode() { return _pendingMemberFilter; }
  function setMemberFilterMode(m) {
    _pendingMemberFilter = m || "all";
    if (window.__NKS_ADM_MODS.community && typeof window.__NKS_ADM_MODS.community.setMemberFilter === "function") {
      window.__NKS_ADM_MODS.community.setMemberFilter(_pendingMemberFilter);
    }
  }
  function getAdmSettingsGroup() { return admSettingsGroup; }
  function setAdmSettingsGroup(g) { admSettingsGroup = g || "all"; }

  function captureNewsDraftFromDom() {
    if (window.__NKS_ADM_MODS.content && typeof window.__NKS_ADM_MODS.content.captureNewsDraftFromDom === "function") {
      window.__NKS_ADM_MODS.content.captureNewsDraftFromDom();
    }
  }
  function hasUnsavedNewsDraft() {
    return !!(window.__NKS_ADM_MODS.content && typeof window.__NKS_ADM_MODS.content.hasUnsavedNewsDraft === "function" && window.__NKS_ADM_MODS.content.hasUnsavedNewsDraft());
  }

  function markAllAdminTabsDirty() {
    _ALL_ADMIN_TAB_IDS.forEach(id => _admDirtyTabs.add(id));
  }
  function markAdminTabDirty(tabId) {
    if (tabId) _admDirtyTabs.add(tabId);
  }

  function renderAdmDisplaySafe() {
    if (!hasPermission("adm-display")) return;
    const el = document.getElementById("adm-display");
    if (window.__NKS_ADM_MODS.display_users && typeof window.__NKS_ADM_MODS.display_users.renderAdmDisplay === "function" && el && el.innerHTML.trim()) {
      window.__NKS_ADM_MODS.display_users.renderAdmDisplay();
    } else {
      _admDirtyTabs.add("adm-display");
    }
  }

  const _TAB_TO_MOD = {
    "adm-news": "content", "adm-ticker": "content", "adm-dhikr": "content", "adm-gallery": "content", "adm-greetings": "content",
    "adm-quran": "community", "adm-members": "community", "adm-sms": "community", "adm-community": "community",
    "adm-settings": "settings", "adm-display": "display_users", "adm-users": "display_users", "adm-pub-archive": "archive_stats", "adm-stats": "archive_stats",
    "adm-cms": "cms"
  };

  function isAdminModLoaded(modKey) {
    if (modKey === "cms") return !!(window.__NKS_ADM_CMS && typeof window.__NKS_ADM_CMS.renderAdmCms === "function");
    return !!window.__NKS_ADM_MODS[modKey];
  }

  function loadAdminModule(modKey) {
    if (isAdminModLoaded(modKey)) return Promise.resolve(true);
    if (_admModPromises[modKey]) return _admModPromises[modKey];
    const fileMap = {
      content: "js/admin-mod-content.js?v=12.84",
      community: "js/admin-mod-community.js?v=12.84",
      settings: "js/admin-mod-settings.js?v=12.84",
      display_users: "js/admin-mod-display-users.js?v=12.84",
      archive_stats: "js/admin-mod-archive-stats.js?v=12.84",
      cms: "js/admin-cms.js?v=12.84"
    };
    const src = fileMap[modKey];
    if (!src) return Promise.resolve(false);
    _admModPromises[modKey] = new Promise((res) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => {
        const ok = isAdminModLoaded(modKey);
        if (!ok) delete _admModPromises[modKey];
        res(ok);
      };
      s.onerror = () => { delete _admModPromises[modKey]; res(false); };
      document.head.appendChild(s);
    });
    return _admModPromises[modKey];
  }

  function buildAdminModSkeleton() {
    return `<div class="adm-mod-skel" aria-busy="true"><div class="enc-skel-head"><span class="enc-skel-spinner" aria-hidden="true"></span><strong>⏳ ...</strong></div><div class="enc-skel-card"></div><div class="enc-skel-card"></div></div>`;
  }

  function invokeLoadedAdminTab(tabId) {
    try {
      const M = window.__NKS_ADM_MODS;
    if (tabId === "adm-news" && M.content) M.content.renderAdmNews();
    else if (tabId === "adm-ticker" && M.content) M.content.renderAdmTicker();
    else if (tabId === "adm-dhikr" && M.content) M.content.renderAdmDhikr();
    else if (tabId === "adm-gallery" && M.content) M.content.renderAdmGallery();
    else if (tabId === "adm-greetings" && M.content) M.content.renderAdmGreetings();
    else if (tabId === "adm-quran" && M.community) M.community.renderAdmQuran();
    else if (tabId === "adm-members" && M.community) {
      if (typeof M.community.setMemberFilter === "function") M.community.setMemberFilter(_pendingMemberFilter);
      M.community.renderAdmMembers();
    }
    else if (tabId === "adm-sms" && M.community) M.community.renderAdmSms();
    else if (tabId === "adm-community" && M.community) M.community.renderAdmCommunity();
    else if (tabId === "adm-settings" && M.settings) M.settings.renderAdmSettings();
    else if (tabId === "adm-display" && M.display_users) M.display_users.renderAdmDisplay();
    else if (tabId === "adm-users" && isSuperAdmin() && M.display_users) M.display_users.renderAdmUsers();
    else if (tabId === "adm-pub-archive" && isPrimaryAdminOnly() && M.archive_stats) M.archive_stats.renderAdmPubArchive();
    else if (tabId === "adm-stats" && isPrimaryAdminOnly() && M.archive_stats && typeof M.archive_stats.renderAdmStats === "function") M.archive_stats.renderAdmStats();
      else if (tabId === "adm-cms" && window.__NKS_ADM_CMS && typeof window.__NKS_ADM_CMS.renderAdmCms === "function") window.__NKS_ADM_CMS.renderAdmCms();
    } catch (tabErr) {
      const errSec = document.getElementById(tabId);
      if (errSec) {
        errSec.innerHTML = `<div class="alert-box alert-error adm-u-010"><strong>⚠️ Tab render error (${escapeHtml(tabId)})</strong><div class="adm-u-011" dir="ltr">${escapeHtml(String((tabErr && tabErr.message) || tabErr || "Unknown error"))}</div></div>`;
      }
    }
  }

  function renderSingleAdminTab(tabId, forceRender) {
    if (!isLoggedIn() || !tabId) return Promise.resolve(false);
    if ((tabId === "adm-pub-archive" || tabId === "adm-stats") ? !isPrimaryAdminOnly() : (tabId === "adm-users" ? !isSuperAdmin() : !hasPermission(tabId))) {
      const blockedEl = document.getElementById(tabId);
      if (blockedEl) blockedEl.innerHTML = "";
      return Promise.resolve(false);
    }
    const secEl = document.getElementById(tabId);
    const isEmpty = !secEl || !secEl.innerHTML.trim();
    if (!forceRender && !isEmpty && !_admDirtyTabs.has(tabId)) return Promise.resolve(true);

    const modKey = _TAB_TO_MOD[tabId];
    if (!modKey) return Promise.resolve(false);
    const _ts = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();

    if (!isAdminModLoaded(modKey)) {
      if (secEl) secEl.innerHTML = buildAdminModSkeleton();
      return loadAdminModule(modKey).then((ok) => {
        if (!ok) {
          if (secEl) secEl.innerHTML = `<div class="alert-box alert-warn">⚠️ Could not load admin module (${escapeHtml(modKey)}). Please refresh.</div>`;
          return false;
        }
        invokeLoadedAdminTab(tabId);
        _admDirtyTabs.delete(tabId);
        const _te = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
        window.__NKS_PERF = window.__NKS_PERF || {};
        window.__NKS_PERF.lastTabMs = Math.max(1, Math.round(_te - _ts));
        updateAdminPerfChip(getLang());
        return true;
      });
    }

    invokeLoadedAdminTab(tabId);
    _admDirtyTabs.delete(tabId);
    const _te = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
    window.__NKS_PERF = window.__NKS_PERF || {};
    window.__NKS_PERF.lastTabMs = Math.max(1, Math.round(_te - _ts));
    updateAdminPerfChip(getLang());
    return Promise.resolve(true);
  }

  // BIND ALL AUTH & ADMIN EVENTS RELIABLY (Delegated + Direct + Keyboard)
  // =========================================================================

  (function bindUniversalAdminDirtyTracker() {
    const admModal = document.getElementById("modal-admin-panel");
    if (!admModal || admModal.dataset.dirtyBound === "1") return;
    admModal.dataset.dirtyBound = "1";
    const onFormEdit = (ev) => {
      const t = ev.target;
      if (!t || !t.closest || !t.closest(".admin-panel-section")) return;
      if (t.type === "search" || t.id === "admin-quick-jump-input" || t.classList.contains("adm-search-ignore")) return;
      if (t.closest("#adm-display")) return; // adm-display tracks its own _displayPendingChanges
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT") {
        if (ev && ev.target) window.__NKS_LAST_ADM_EDIT_EL = ev.target;
        markAdminDirty();
      }
    };
    admModal.addEventListener("input", onFormEdit);
    admModal.addEventListener("change", onFormEdit);
  })();



  // =========================================================================
  // v12.84 FLOATING STICKY SAVE BAR + Ctrl+S DISPATCHER + MOBILE ADMIN UX BAR
  // =========================================================================
  const STICKY_SAVE_UI_9 = {
    nb: { msg: "Du har ulagrede endringer i denne fanen", save: "💾 Lagre nå (Ctrl+S)", dismiss: "Avvis", mobNav: "Velg fane", more: "⋯ Flere valg" },
    en: { msg: "You have unsaved changes in this tab", save: "💾 Save Now (Ctrl+S)", dismiss: "Dismiss", mobNav: "Jump to tab", more: "⋯ More actions" },
    ar: { msg: "لديك تعديلات غير محفوظة في هذا التبويب", save: "💾 حفظ الآن (Ctrl+S)", dismiss: "تجاهل", mobNav: "الانتقال السريع لتبويب", more: "⋯ خيارات إضافية" },
    so: { msg: "Waxaad haysaa isbeddello aan la kaydin", save: "💾 Kaydi Hadda (Ctrl+S)", dismiss: "Iska dhaaf", mobNav: "Dooro qayb", more: "⋯ Ikhtiyaarro" },
    tr: { msg: "Bu sekmede kaydedilmemiş değişiklikler var", save: "💾 Şimdi Kaydet (Ctrl+S)", dismiss: "Kapat", mobNav: "Sekmeye git", more: "⋯ Diğer işlemler" },
    ku: { msg: "Di vê tabloyê de guhertinên nehatî tomarkirin hene", save: "💾 Niha Tomar bike (Ctrl+S)", dismiss: "Paşguh bike", mobNav: "Beşek hilbijêre", more: "⋯ Vebijarkên din" },
    ur: { msg: "اس ٹیب میں غیر محفوظ تبدیلیاں موجود ہیں", save: "💾 ابھی محفوظ کریں (Ctrl+S)", dismiss: "بند کریں", mobNav: "ٹیب منتخب کریں", more: "⋯ مزید اختیارات" },
    fa: { msg: "تغییرات ذخیره‌نشده‌ای در این تب دارید", save: "💾 ذخیره اکنون (Ctrl+S)", dismiss: "بستن", mobNav: "انتخاب بخش", more: "⋯ گزینه‌های بیشتر" },
    ps: { msg: "په دې برخه کې ناخوندي بدلونونه شته", save: "💾 اوس خوندي کړئ (Ctrl+S)", dismiss: "پرېږدئ", mobNav: "برخه وټاکئ", more: "⋯ نور انتخابونه" }
  };

  function triggerActiveTabSave() {
    const activeSec = document.querySelector("#modal-admin-panel .admin-panel-section.active");
    if (!activeSec) return false;
    const directMap = {
      "adm-news": "#adm-news-save",
      "adm-ticker": "#adm-tk-add",
      "adm-dhikr": "#adm-dh-save",
      "adm-greetings": "#adm-gr-save",
      "adm-display": "#adm-disp-save-all",
      "adm-cms": "#adm-cms-save-all"
    };
    const sel = directMap[activeSec.id];
    let btn = sel ? activeSec.querySelector(sel) : null;
    if (!btn && activeSec.id === "adm-settings") {
      // Context-aware Settings dispatch: if the admin edited inside the Seasonal/Auto-Themes card, click its dedicated save button!
      const lastEl = window.__NKS_LAST_ADM_EDIT_EL;
      if (lastEl && lastEl.isConnected && activeSec.contains(lastEl)) {
        if (lastEl.closest && lastEl.closest(".adm-u-065")) {
          btn = activeSec.querySelector("#set-ram-save-auto-sched") || activeSec.querySelector("#set-ram-quick-apply");
        } else if (lastEl.id && lastEl.id.startsWith("set-ram-")) {
          btn = activeSec.querySelector("#set-ram-quick-apply") || activeSec.querySelector("#set-ram-save");
        }
      }
    }
    if (!btn) {
      const candidates = Array.from(activeSec.querySelectorAll("button.btn-primary:not([disabled])"));
      btn = candidates.find(b => b.offsetParent !== null) || candidates[0] || null;
    }
    if (btn) {
      if (btn.disabled || btn.dataset.saving === "1" || btn.dataset.busy === "1") return true;
      btn.click();
      return true;
    }
    return false;
  }

  function syncStickySaveBar() {
    const dlg = document.querySelector("#modal-admin-panel .admin-workspace-dialog");
    if (!dlg) return;
    let bar = document.getElementById("admin-sticky-save-bar");
    const lang = getLang();
    const U9 = STICKY_SAVE_UI_9[lang] || STICKY_SAVE_UI_9.nb;
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "admin-sticky-save-bar";
      bar.className = "adm-sticky-save-bar";
      bar.setAttribute("role", "status");
      bar.setAttribute("aria-live", "polite");
      bar.innerHTML = `
        <span class="adm-ssb-msg" id="adm-ssb-msg"></span>
        <div class="adm-ssb-acts">
          <button type="button" class="btn btn-gold btn-sm" id="adm-ssb-save"></button>
          <button type="button" class="btn btn-outline btn-sm" id="adm-ssb-dismiss"></button>
        </div>
      `;
      dlg.appendChild(bar);
      document.getElementById("adm-ssb-save")?.addEventListener("click", () => {
        if (!triggerActiveTabSave()) clearAdminDirty();
      });
      document.getElementById("adm-ssb-dismiss")?.addEventListener("click", () => {
        clearAdminDirty();
        if (window.__NKS_ADM_MODS.display_users && typeof window.__NKS_ADM_MODS.display_users.resetDisplayPending === "function") {
          window.__NKS_ADM_MODS.display_users.resetDisplayPending();
        }
        syncStickySaveBar();
      });
    }
    const msgEl = document.getElementById("adm-ssb-msg");
    const svEl = document.getElementById("adm-ssb-save");
    const dsEl = document.getElementById("adm-ssb-dismiss");
    if (msgEl) msgEl.textContent = "● " + U9.msg;
    if (svEl) svEl.textContent = U9.save;
    if (dsEl) dsEl.textContent = U9.dismiss;

    const dispDirty = !!(window.__NKS_ADM_MODS.display_users && typeof window.__NKS_ADM_MODS.display_users.hasUnsavedDisplayChanges === "function" && window.__NKS_ADM_MODS.display_users.hasUnsavedDisplayChanges());
    const activeSecNow = document.querySelector("#modal-admin-panel .admin-panel-section.active");
    const activeSaving = Boolean(activeSecNow && activeSecNow.querySelector('button[data-saving="1"], button[data-busy="1"]'));
    if (svEl) svEl.disabled = activeSaving;
    const isDirty = isLoggedIn() && (isAdminFormDirty() || dispDirty);
    bar.classList.toggle("is-visible", isDirty);
  }

  function renderAdminMobileUxBar(langCode) {
    const tabsWrap = document.getElementById("admin-tabs");
    if (!tabsWrap || !tabsWrap.parentNode) return;
    const l = langCode || getLang();
    const U9 = STICKY_SAVE_UI_9[l] || STICKY_SAVE_UI_9.nb;

    const hdrActs = document.querySelector("#modal-admin-panel .modal-head .nks-flex-wrap-8");
    if (hdrActs && !document.getElementById("admin-hdr-more-btn")) {
      hdrActs.classList.add("adm-hdr-actions");
      const moreBtn = document.createElement("button");
      moreBtn.type = "button";
      moreBtn.id = "admin-hdr-more-btn";
      moreBtn.className = "btn btn-outline btn-sm adm-hdr-more-btn";
      moreBtn.setAttribute("aria-expanded", "false");
      moreBtn.textContent = "⋯";
      moreBtn.title = U9.more;
      moreBtn.setAttribute("aria-label", U9.more);
      const closeBtn = document.getElementById("btn-admin-close-x");
      if (closeBtn) hdrActs.insertBefore(moreBtn, closeBtn);
      else hdrActs.appendChild(moreBtn);
      moreBtn.addEventListener("click", () => {
        const open = hdrActs.classList.toggle("is-mob-expanded");
        moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    let mobBar = document.getElementById("admin-mob-tabbar");
    if (!mobBar) {
      mobBar = document.createElement("div");
      mobBar.id = "admin-mob-tabbar";
      mobBar.className = "adm-mob-tabbar";
      mobBar.innerHTML = `<label for="admin-mob-tab-select" class="sr-only" id="admin-mob-tab-lbl"></label><select id="admin-mob-tab-select" class="form-control adm-search-ignore"></select>`;
      tabsWrap.insertAdjacentElement("beforebegin", mobBar);
      const selEl = document.getElementById("admin-mob-tab-select");
      if (selEl) {
        selEl.addEventListener("change", () => {
          const tabId = selEl.value;
          const targetBtn = document.querySelector(`#admin-tabs .admin-tab-btn[data-adm-tab="${tabId}"]`);
          if (targetBtn) targetBtn.click();
        });
      }
    }
    const lblEl = document.getElementById("admin-mob-tab-lbl");
    if (lblEl) lblEl.textContent = U9.mobNav;
    const selEl = document.getElementById("admin-mob-tab-select");
    if (selEl) {
      const activeBtn = document.querySelector("#admin-tabs .admin-tab-btn.active[data-adm-tab]");
      const activeId = activeBtn ? activeBtn.dataset.admTab : "";
      const grpHtml = Array.from(document.querySelectorAll("#admin-tabs .admin-tab-group")).map(grp => {
        if (grp.style.display === "none") return "";
        const gTitle = (grp.querySelector(".admin-tab-group-title")?.textContent || "").trim();
        const opts = Array.from(grp.querySelectorAll(".admin-tab-btn[data-adm-tab]"))
          .filter(b => b.style.display !== "none")
          .map(b => `<option value="${escapeHtml(b.dataset.admTab)}" ${b.dataset.admTab === activeId ? "selected" : ""}>${escapeHtml((b.textContent || "").trim())}</option>`)
          .join("");
        return opts ? `<optgroup label="${escapeHtml(gTitle)}">${opts}</optgroup>` : "";
      }).filter(Boolean).join("");
      selEl.innerHTML = grpHtml;
      if (activeId) selEl.value = activeId;
    }
  }


  const TRANS_PROGRESS_UI_9 = {
    nb: { skipBtn: "⚡ Lagre nå uten å vente på oversettelse", skipping: "⚡ Lagrer umiddelbart..." },
    en: { skipBtn: "⚡ Save now without waiting for translation", skipping: "⚡ Saving immediately..." },
    ar: { skipBtn: "⚡ حفظ فوري بدون انتظار الترجمة", skipping: "⚡ جارٍ الحفظ الفوري..." },
    so: { skipBtn: "⚡ Kaydi hadda adigoon sugin turjumaadda", skipping: "⚡ Hadda ayaa la kaydinayaa..." },
    tr: { skipBtn: "⚡ Çeviriyi beklemeden hemen kaydet", skipping: "⚡ Hemen kaydediliyor..." },
    ku: { skipBtn: "⚡ Bêyî benda wergerê niha tomar bike", skipping: "⚡ Niha tê tomarkirin..." },
    ur: { skipBtn: "⚡ ترجمے کا انتظار کیے بغیر فوراً محفوظ کریں", skipping: "⚡ فوراً محفوظ ہو رہا ہے..." },
    fa: { skipBtn: "⚡ ذخیره فوری بدون انتظار برای ترجمه", skipping: "⚡ در حال ذخیره فوری..." },
    ps: { skipBtn: "⚡ له ژباړې پرته سمدستي ثبت کړئ", skipping: "⚡ سمدستي ثبتېږي..." }
  };

  // v12.84 Shared Deadlock-Proof Multi-Field Translator (available to ALL admin modules via __NKS_ADM_CORE!)
  async function runResilientTranslateBatch(entries, srcLang, statusEl, uiLang, opts) {
    const out = {};
    const neededEntries = (entries || []).filter(e => e && e.needed && String(e.text || "").trim());
    if (!neededEntries.length) return out;

    const allowSkip = Boolean(opts && opts.allowSkip);
    const maxTotalMs = (opts && Number(opts.maxTotalMs) > 2000) ? Number(opts.maxTotalMs) : 13000;
    const L9 = TRANS_PROGRESS_UI_9[uiLang] || TRANS_PROGRESS_UI_9.nb;
    const baseTxt = tAdm("translating");

    let resolveSkip = null;
    const skipSignal = {
      skipped: false,
      promise: new Promise((res) => { resolveSkip = res; })
    };

    const uniqTexts = [];
    const seenTxt = new Set();
    neededEntries.forEach(e => {
      const t = String(e.text || "").trim();
      if (!seenTxt.has(t)) { seenTxt.add(t); uniqTexts.push(t); }
    });

    const perTxtDone = new Map();
    const totalSteps = Math.max(1, uniqTexts.length * (LANGS.length - 1));
    let skipShown = false;
    let skipTimer = null;

    const paintStatus = () => {
      if (!statusEl) return;
      let doneSum = 0;
      perTxtDone.forEach((v) => { doneSum += v; });
      const pctDone = Math.min(doneSum, totalSteps);
      const langDone = Math.min(LANGS.length - 1, Math.floor((pctDone / totalSteps) * (LANGS.length - 1)));
      const label = skipSignal.skipped ? L9.skipping : `${baseTxt} (${langDone}/${LANGS.length - 1})`;
      statusEl.className = "alert-box alert-info";
      statusEl.style.display = "block";
      let txtSpan = statusEl.querySelector(".adm-tr-prog-txt");
      if (!txtSpan) {
        statusEl.textContent = "";
        const row = document.createElement("div");
        row.className = "adm-tr-prog-row";
        txtSpan = document.createElement("span");
        txtSpan.className = "adm-tr-prog-txt";
        row.appendChild(txtSpan);
        statusEl.appendChild(row);
      }
      txtSpan.textContent = label;
      if (allowSkip && skipShown && !skipSignal.skipped && !statusEl.querySelector(".adm-tr-skip-btn")) {
        const row = statusEl.querySelector(".adm-tr-prog-row") || statusEl;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-outline btn-sm adm-tr-skip-btn";
        btn.textContent = L9.skipBtn;
        btn.addEventListener("click", () => {
          skipSignal.skipped = true;
          btn.disabled = true;
          paintStatus();
          if (resolveSkip) resolveSkip("skipped");
        });
        row.appendChild(btn);
      }
    };

    paintStatus();
    if (allowSkip && statusEl) {
      skipTimer = setTimeout(() => {
        if (!skipSignal.skipped) { skipShown = true; paintStatus(); }
      }, 4000);
    }

    const uniqPromises = new Map();
    uniqTexts.forEach((t) => {
      perTxtDone.set(t, 0);
      uniqPromises.set(t, autoTranslateToAllLangs(t, srcLang, {
        maxTotalMs,
        skipSignal,
        onProgress: (d) => {
          perTxtDone.set(t, d);
          paintStatus();
        }
      }));
    });

    try {
      const allP = Promise.all(uniqTexts.map(async (t) => [t, await uniqPromises.get(t)]));
      const settled = await Promise.race([
        allP,
        skipSignal.promise.then(() => null),
        new Promise((r) => setTimeout(() => r(null), maxTotalMs + 1500))
      ]);
      const byTxt = new Map();
      if (Array.isArray(settled)) {
        settled.forEach(([t, map]) => byTxt.set(t, map));
      }
      neededEntries.forEach(e => {
        const t = String(e.text || "").trim();
        out[e.key] = byTxt.get(t) || null;
      });
    } finally {
      if (skipTimer) clearTimeout(skipTimer);
    }
    return out;
  }

  // Shared Core API consumed by lazy modules (admin-mod-content / community / governance)
  window.__NKS_ADM_CORE = {
    renderPermIconHtml,
    ext9,
    notifyQuickSaved,
    renderAdminWorkspaceChrome,
    jumpToAdminTarget,
    registerAdminUndo,
    updateAdminPerfChip,
    renderAdminPanel,
    renderSingleAdminTab,
    markAdminTabDirty,
    renderAdmDisplaySafe,
    getAdmSettingsGroup,
    setAdmSettingsGroup,
    getMemberFilterMode,
    setMemberFilterMode,
    runResilientTranslateBatch,
    syncStickySaveBar
  };

  window.__NKS_ADM_UI = {
    renderAdminPanel,
    renderAdminTab: renderSingleAdminTab,
    updatePerfChip: updateAdminPerfChip,
    jumpToTarget: jumpToAdminTarget,
    showConflictBanner: showAdminConflictBanner,
    renderAdminWorkspaceChrome,
    captureNewsDraftFromDom,
    hasUnsavedNewsDraft,
    syncStickySaveBar,
    triggerActiveTabSave,
    hasUnsavedDisplayChanges: () => !!(window.__NKS_ADM_MODS.display_users && typeof window.__NKS_ADM_MODS.display_users.hasUnsavedDisplayChanges === "function" && window.__NKS_ADM_MODS.display_users.hasUnsavedDisplayChanges()),
    resetDisplayPending: () => { if (window.__NKS_ADM_MODS.display_users && typeof window.__NKS_ADM_MODS.display_users.resetDisplayPending === "function") window.__NKS_ADM_MODS.display_users.resetDisplayPending(); },
    refreshUsersTab: () => { if (isSuperAdmin() && window.__NKS_ADM_MODS.display_users && document.getElementById("adm-users") && document.getElementById("adm-users").innerHTML.trim()) window.__NKS_ADM_MODS.display_users.renderAdmUsers(); },
    resetAdminUserEdit: () => { if (window.__NKS_ADM_MODS.display_users && typeof window.__NKS_ADM_MODS.display_users.resetAdminUserEdit === "function") window.__NKS_ADM_MODS.display_users.resetAdminUserEdit(); }
  };
  function applyAdmDynamicVars(rootEl) {
    const scope = (rootEl && rootEl.querySelectorAll) ? rootEl : document;
    scope.querySelectorAll("[data-adm-w]").forEach((el) => {
      const v = Number(el.getAttribute("data-adm-w"));
      if (Number.isFinite(v)) el.style.width = `${Math.max(0, Math.min(100, v))}%`;
    });
    scope.querySelectorAll("[data-adm-h]").forEach((el) => {
      const v = Number(el.getAttribute("data-adm-h"));
      if (Number.isFinite(v)) el.style.height = `${Math.max(0, Math.min(100, v))}%`;
    });
    scope.querySelectorAll("[data-adm-c1]").forEach((el) => {
      const c1 = el.getAttribute("data-adm-c1") || "";
      const c2 = el.getAttribute("data-adm-c2") || "";
      const acc = el.getAttribute("data-adm-acc") || "";
      if (c1 && c2) el.style.background = `linear-gradient(135deg,${c1} 0%,${c2} 100%)`;
      if (acc) el.style.borderColor = acc;
    });
    scope.querySelectorAll("[data-adm-dot]").forEach((el) => {
      const acc = el.getAttribute("data-adm-dot") || "";
      if (acc) el.style.background = acc;
    });
  }
  window.__NKS_APPLY_ADM_VARS = applyAdmDynamicVars;
  if (typeof MutationObserver === "function" && !window.__NKS_ADM_VARS_OBS) {
    window.__NKS_ADM_VARS_OBS = true;
    const _obs = new MutationObserver((muts) => {
      for (let i = 0; i < muts.length; i++) {
        const t = muts[i].target;
        if (t && t.nodeType === 1 && t.closest && t.closest("#modal-admin-panel")) {
          applyAdmDynamicVars(t);
        }
      }
    });
    const _bindObs = () => {
      const m = document.getElementById("modal-admin-panel");
      if (m) { applyAdmDynamicVars(m); _obs.observe(m, { childList: true, subtree: true }); }
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", _bindObs, { once: true });
    else _bindObs();
  }

})();
