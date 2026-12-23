/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY-LOADED ADMIN PANEL UI (v10.77)
   Loaded on-demand ONLY when an administrator opens the Control Panel.
   Saves ~365 KB of JavaScript for all regular public visitors.
   ========================================================================== */
(function () {
  const B = window.__NKS_ADM_BRIDGE;
  if (!B) return;
  const {
    LANGS, STORE, ADMIN_PERMISSION_DEFS, ALL_TAB_KEYS, DEFAULT_GREETINGS, DEFAULT_GALLERY_PHOTOS, DEFAULT_JANAZAH_CONFIG, normalizeGalleryCategory, restoreDefaultGalleryPhotos, cleanupGallerySmart, markAdminDirty, clearAdminDirty, isAdminFormDirty, getAdminSyncState, getAdminConflictNotice, clearAdminConflictNotice,
    applyLogoWatermark, autoTranslateToAllLangs, buildDefaultCommunitySection, buildDefaultVisibility,
    clearAdminDomPanels, closeModalById, enforceAdminPermissions, escapeHtml, formatTranslateWarning,
    getAdminUsers, getCurrentAdminSession, getHarstadTodayISO, getLang, hashUserPassword, hasPermission,
    hydrateCommunityToolsDefaults, importMembersSpreadsheet, DEFAULT_BOARD_COMMITTEES, getBoardCommitteeByKey, isDeputyBoardMember, isGenericBoardPlaceholderName, isLoggedIn, isRtlCode, isSafeHttpsUrl,
    isSuperAdmin, logAdminAction, mergeVisibility, normalizeNorwayPhone, openModalById, parseNorwegianFnr,
    pickLang, resetTranslateReport, safeMediaUrl, sanitizeCsvCell, saveStore, setAdminUsers,
    syncNewsPhotoToGallery, tAdm, tMain, wasRegisteredBefore15, watermarkImgHtml
  } = B;

  function renderPermIconHtml(def) {
    if (!def) return "";
    if (def.iconImg) {
      return `<img src="${escapeHtml(def.iconImg)}?v=11.15" class="nks-ico-inline" alt="" width="16" height="16" loading="lazy" />`;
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
        subBanner.innerHTML = `<strong>${escapeHtml(G.subTitle)}, ${escapeHtml(sess.displayName || sess.username)}</strong> — ${escapeHtml(G.subDesc)} <span style="font-weight:700;color:#1d4e89;">${granted.join(" • ")}</span>`;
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
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-news"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiNews)}</span><span class="admin-kpi-val">${totalNews}${draftsCnt ? ` <small style="font-size:0.78rem;color:#b45309;">(${draftsCnt})</small>` : ""}</span></div><span class="admin-kpi-ico">📰</span></button>`);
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
      cards.push(`<button type="button" class="admin-kpi-card ${urgentDeals > 0 ? "is-alert" : ""}" data-kpi-jump="adm-settings" data-kpi-anchor="#adm-sec-deals"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiDeals)}</span><span class="admin-kpi-val">${urgentDeals}<small style="font-size:0.74rem;color:#64748b;">/${activeDeals.length}</small></span></div><span class="admin-kpi-ico">🏷️</span></button>`);
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-settings" data-kpi-anchor="#adm-sec-campaigns"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiCamp)}</span><span class="admin-kpi-val">${activeCamps}</span></div><span class="admin-kpi-ico">💛</span></button>`);
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-settings" data-kpi-anchor="#adm-sec-fuel"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiFuel)}</span><span class="admin-kpi-val">${fuelSt.length}${lastFuelDate ? ` <small style="font-size:0.68rem;color:#475569;" dir="ltr">${escapeHtml(lastFuelDate.slice(5))}</small>` : ""}</span></div><span class="admin-kpi-ico">⛽</span></button>`);
    }
    kpiWrap.innerHTML = cards.join("");
    kpiWrap.style.display = cards.length ? "" : "none";
    kpiWrap.querySelectorAll("[data-kpi-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetTab = btn.dataset.kpiJump;
        const targetAnchor = btn.dataset.kpiAnchor || "";
        if (btn.dataset.kpiFilter) {
          memberFilterMode = btn.dataset.kpiFilter;
        }
        jumpToAdminTarget(targetTab, targetAnchor, targetTab === "adm-members");
      });
    });

    // 4. Discreet Admin-Only Performance Telemetry Chip + Quick Jump Search Bar
    updateAdminPerfChip(lang);
    renderAdminQuickJumpBar(lang);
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
    { tab: "adm-community", anchor: "#adm-sec-mosque-phases", ico: "🏗️", kw: "صيانة مراحل انجاز إنجاز نسبة مسجد بناء مخطط داخلي خارجي renovation mosque phases progress vedlikehold faser fremdrift plan blueprint", labels: { nb: "Moské-vedlikehold & gjennomføringsfaser (%)", en: "Mosque Renovation & Execution Phases (%)", ar: "مراحل صيانة المسجد ونسب الإنجاز (%)", ur: "مسجد مرمت اور مراحل کی پیشرفت (%)", fa: "مراحل بازسازی مسجد و درصد پیشرفت (%)", ps: "د جومات د بیارغونې مرحلې او پرمختګ (%)", so: "Dayactirka Masjidka & Marxaladaha (%)", tr: "Cami Yenileme & Uygulama Aşamaları (%)", ku: "Nûjenkirina Mizgeftê & Qonax (%)" } },
    { tab: "adm-community", anchor: "#adm-mosque-plan-box", ico: "📐", kw: "مخطط رؤية مسجدنا تصميم pdf layout vision interior exterior tegning planløsning", labels: { nb: "Moskeens visjon, tegninger & oppsett", en: "Mosque Vision, Floorplans & Layout", ar: "رؤية المسجد والمخطط الداخلي والخارجي", ur: "مسجد کا وژن اور نقشے", fa: "چشم‌انداز و نقشه‌های داخلی و بیرونی مسجد", ps: "د جومات لید او نقشې", so: "Aragtida & Naqshadaha Masjidka", tr: "Cami Vizyonu & Mimari Planlar", ku: "Dîtin û Planên Mizgeftê" } },
    { tab: "adm-settings", anchor: "#adm-sec-fuel", ico: "⛽", kw: "وقود بنزين ديزل محطات اسعار أسعار drivstoff bensin diesel fuel prices stasjoner", labels: { nb: "Drivstoffpriser & stasjoner i Harstad", en: "Harstad Fuel Prices & Stations", ar: "أسعار الوقود ومحطات هارستاد", ur: "ہارسٹاڈ ایندھن کی قیمتیں", fa: "قیمت سوخت و جایگاه‌های هارستاد", ps: "د هارسټاد د تېلو بیې", so: "Qiimaha Shidaalka Harstad", tr: "Harstad Akaryakıt Fiyatları", ku: "Nirxên Sotemeniyê li Harstad" } },
    { tab: "adm-settings", anchor: "#adm-sec-weekly-stores", ico: "🏪", kw: "متاجر نشرات اسبوعية أسبوعية شعارات بونبريس ميجا كلاص bunnpris coop mega marked clas ohlson rema kiwi extra weekly stores", labels: { nb: "Ukens kundeaviser: Harstad-kjeder & logoer", en: "Weekly Flyers: Harstad Store Chains & Logos", ar: "إدارة متاجر هارستاد الأسبوعية وشعاراتها", ur: "ہارسٹاڈ کے ہفتہ وار اسٹورز اور لوگوز", fa: "مدیریت فروشگاه‌های هفتگی هارستاد و لوگوها", ps: "د هارسټاد اوونیز پلورنځي او لوګوګانې", so: "Dukaamada Harstad & Astaamahooda", tr: "Harstad Haftalık Mağazaları & Logoları", ku: "Firoşgehên Heftane yên Harstad & Logo" } },
    { tab: "adm-settings", anchor: "#adm-sec-deals", ico: "🏷️", kw: "عروض تخفيضات متاجر هارستاد اعلانات إعلانات tilbud rabatter deals stores flyer kampanje", labels: { nb: "Tilbud & rabatter i Harstad (lokale annonser)", en: "Harstad Deals & Local Store Ads", ar: "عروض وتخفيضات متاجر هارستاد", ur: "ہارسٹاڈ اسٹور آفرز اور رعایتیں", fa: "تخفیف‌ها و آگهی‌های فروشگاه‌های هارستاد", ps: "د هارسټاد پلورنځیو تخفیفونه", so: "Qiimo-dhimiska Dukaamada Harstad", tr: "Harstad Mağaza Fırsatları", ku: "Daxistinên Firoşgehên Harstad" } },
    { tab: "adm-settings", anchor: "#adm-sec-campaigns", ico: "💛", kw: "حملات تبرع تبرعات جمعية فيبس vipps kampanjer donasjon campaigns donate", labels: { nb: "Innsamlingskampanjer & fremdrift", en: "Donation Campaigns & Progress", ar: "حملات التبرع ونسب التقدم", ur: "عطیات کی مہمات", fa: "کمپین‌های جمع‌آوری کمک", ps: "د مرستو کمپاینونه", so: "Ololayaasha Taageerada", tr: "Bağış Kampanyaları", ku: "Kampanyayên Alîkariyê" } },
    { tab: "adm-settings", anchor: "#adm-sec-donations", ico: "💳", kw: "فيبس حساب بنكي تبرع تبرعات vipps konto bank donate", labels: { nb: "Vipps-nummer, bankkonto & donasjon", en: "Vipps Number, Bank Account & Donations", ar: "رقم Vipps والحساب البنكي للتبرع", ur: "Vipps اور بینک اکاؤنٹ", fa: "شماره Vipps و حساب بانکی", ps: "Vipps او بانکي حساب", so: "Vipps & Akoonka Bangiga", tr: "Vipps ve Banka Hesabı", ku: "Vipps û Hesabê Bankê" } },
    { tab: "adm-settings", anchor: "#adm-sec-recurring", ico: "🔁", kw: "تبرع شهري كفالة ثابتة faste gaver avtalegiro recurring monthly pledge", labels: { nb: "Faste månedlige gaver (Vipps / AvtaleGiro)", en: "Recurring Monthly Donations", ar: "التبرعات الشهرية الثابتة", ur: "ماہانہ مستقل عطیات", fa: "کمک‌های ماهانه منظم", ps: "میاشتنۍ منظمې مرستې", so: "Deeqaha Billaha ah", tr: "Düzenli Aylık Bağışlar", ku: "Alîkariyên Mehane" } },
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
    { tab: "adm-users", anchor: "#adm-users", ico: "👤", kw: "مستخدمين مستخدمون صلاحيات مشرفين تدقيق brukere tilgang users rbac audit", labels: { nb: "Brukere, roller, tilgang & logg", en: "Users, Roles, Permissions & Audit Log", ar: "المستخدمون والصلاحيات وسجل التدقيق", ur: "صارفین، اختیارات اور آڈٹ لاگ", fa: "کاربران، دسترسی‌ها و گزارش فعالیت", ps: "کاروونکي، واکونه او د فعالیت راپور", so: "Isticmaalayaasha & Ogolaanshaha", tr: "Kullanıcılar, Yetkiler & Denetim Kaydı", ku: "Bikarhêner, Desthilatî & Tomar" } }
  ];

  let admSettingsGroup = "all"; // "all" | "finance" | "services" | "core"

  function jumpToAdminTarget(tabId, anchorSelector, forceReRender) {
    if (tabId === "adm-settings" && anchorSelector && admSettingsGroup !== "all") {
      admSettingsGroup = "all";
      forceReRender = true;
    }
    if (!tabId) return;
    if (tabId === "adm-users" ? !isSuperAdmin() : !hasPermission(tabId)) return;
    const tabBtn = document.querySelector(`#admin-tabs .admin-tab-btn[data-adm-tab="${tabId}"]`);
    if (tabBtn) {
      if (hasPermission("adm-news")) captureNewsDraftFromDom();
      document.querySelectorAll("#admin-tabs .admin-tab-btn").forEach(b => b.classList.toggle("active", b === tabBtn));
      document.querySelectorAll(".admin-panel-section").forEach(sec => sec.classList.toggle("active", sec.id === tabId));
    }
    renderSingleAdminTab(tabId, !!forceReRender);
    if (anchorSelector) {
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
      }, 45);
    }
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
        <div id="admin-quick-jump-results" class="admin-qj-results" style="display:none;" role="listbox"></div>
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
        const allowed = ADM_QUICK_JUMP_INDEX.filter(item =>
          item.tab === "adm-users" ? isSuperAdmin() : hasPermission(item.tab)
        );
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
    const dirtyNow = (typeof isAdminFormDirty === "function" && isAdminFormDirty()) || _displayPendingChanges > 0;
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
      <span class="adm-perf-pill is-ok">🚀 ${escapeHtml(P.lazy)}</span>
      ${dirtyHtml}
      ${pendHtml}
    `;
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
      <span style="flex:1;">${escapeHtml(C.msg(info.by || "admin", info.scope || "settings"))}</span>
      <span style="display:inline-flex;gap:6px;flex-wrap:wrap;">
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

  function dismissAdminUndoToast() {
    if (_admUndoTimer) { clearTimeout(_admUndoTimer); _admUndoTimer = null; }
    if (_admUndoInterval) { clearInterval(_admUndoInterval); _admUndoInterval = null; }
    _admUndoPayload = null;
    const el = document.getElementById("nks-admin-undo-toast");
    if (el) el.remove();
  }

  function registerAdminUndo(labelStr, restoreFn) {
    dismissAdminUndoToast();
    _admUndoPayload = { label: String(labelStr || "").slice(0, 64), restoreFn };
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
    document.getElementById("adm-undo-close")?.addEventListener("click", dismissAdminUndoToast);

    _admUndoInterval = setInterval(() => {
      secs -= 1;
      const secEl = document.getElementById("adm-undo-sec");
      if (secEl && secs > 0) secEl.textContent = `(${secs}s)`;
    }, 1000);
    _admUndoTimer = setTimeout(dismissAdminUndoToast, 30000);
  }


  // State for editing items inside Admin Panel (preserved across image uploads & tab switches!)
  let editingNewsId = null;
  let newsDraft = null;
  let draftInlineImgs = [];
  let draftInlineCleanFlags = [];
  let draftCoverImg = "";
  let draftCoverClean = false;
  let draftPdfUrl = "";
  let draftPdfName = "";
  let editingBoardId = null;
  let memberFilterMode = "all"; // all | under15 | withdrawn
  let memberSearchQuery = "";

  function createEmptyNewsDraft() {
    const title = {}, excerpt = {}, body = {};
    const origT = {}, origE = {}, origB = {};
    LANGS.forEach(l => {
      title[l] = ""; excerpt[l] = ""; body[l] = "";
      origT[l] = ""; origE[l] = ""; origB[l] = "";
    });
    const cats = (STORE.settings && STORE.settings.newsCategories) || [];
    return {
      category: (cats[0] && cats[0].key) || "general",
      date: getHarstadTodayISO(),
      status: "published",
      publishAt: "",
      title,
      excerpt,
      body,
      _orig: { title: origT, excerpt: origE, body: origB }
    };
  }

  function loadNewsDraftFromItem(item) {
    const d = createEmptyNewsDraft();
    if (!item) return d;
    d.category = item.category || d.category;
    d.date = item.date || d.date;
    d.status = item.status === "draft" ? "draft" : "published";
    d.publishAt = item.publishAt || "";
    LANGS.forEach(l => {
      const tv = (item.title && item.title[l]) || "";
      const ev = (item.excerpt && item.excerpt[l]) || "";
      const bv = (item.body && item.body[l]) || "";
      d.title[l] = tv;
      d.excerpt[l] = ev;
      d.body[l] = bv;
      d._orig.title[l] = tv;
      d._orig.excerpt[l] = ev;
      d._orig.body[l] = bv;
    });
    return d;
  }

  function captureNewsDraftFromDom() {
    const box = document.getElementById("adm-news");
    if (!box) return;
    const catEl = document.getElementById("adm-news-cat");
    const dateEl = document.getElementById("adm-news-date");
    if (!catEl && !dateEl) return;
    if (!newsDraft) newsDraft = createEmptyNewsDraft();
    if (catEl) newsDraft.category = catEl.value;
    if (dateEl) newsDraft.date = dateEl.value;
    const stEl = document.getElementById("adm-news-status-sel");
    const pubAtEl = document.getElementById("adm-news-publish-at");
    if (stEl) newsDraft.status = stEl.value;
    if (pubAtEl) newsDraft.publishAt = pubAtEl.value;
    LANGS.forEach(l => {
      const ti = box.querySelector(`.adm-news-title[data-lang="${l}"]`);
      const ei = box.querySelector(`.adm-news-excerpt[data-lang="${l}"]`);
      const bi = box.querySelector(`.adm-news-body[data-lang="${l}"]`);
      if (ti) newsDraft.title[l] = ti.value;
      if (ei) newsDraft.excerpt[l] = ei.value;
      if (bi) newsDraft.body[l] = bi.value;
    });
  }

  function hasUnsavedNewsDraft() {
    captureNewsDraftFromDom();
    if (!newsDraft) return false;
    const hasText = LANGS.some(l =>
      (newsDraft.title[l] && newsDraft.title[l].trim()) ||
      (newsDraft.body[l] && newsDraft.body[l].trim())
    );
    return !!(hasText || draftCoverImg || draftInlineImgs.length || draftPdfName);
  }

  // =========================================================================
  // RENDER ALL 7 ADMIN TABS (100% LOCALIZED TO ACTIVE DISPLAY LANGUAGE)
  // =========================================================================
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
    if (admCmsTabBtn && window.__NKS_ADM_CMS && typeof window.__NKS_ADM_CMS.getTabLabel === "function") {
      admCmsTabBtn.textContent = window.__NKS_ADM_CMS.getTabLabel(lang);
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
  }

  const _ALL_ADMIN_TAB_IDS = [
    "adm-news", "adm-ticker", "adm-dhikr", "adm-greetings", "adm-gallery",
    "adm-quran", "adm-community", "adm-members", "adm-sms",
    "adm-settings", "adm-cms", "adm-display", "adm-users"
  ];
  const _admDirtyTabs = new Set(_ALL_ADMIN_TAB_IDS);

  function markAllAdminTabsDirty() {
    _ALL_ADMIN_TAB_IDS.forEach(id => _admDirtyTabs.add(id));
  }

  function renderSingleAdminTab(tabId, forceRender) {
    if (!isLoggedIn() || !tabId) return;
    if (tabId === "adm-users" ? !isSuperAdmin() : !hasPermission(tabId)) return;
    const secEl = document.getElementById(tabId);
    const isEmpty = !secEl || !secEl.innerHTML.trim();
    if (!forceRender && !isEmpty && !_admDirtyTabs.has(tabId)) return;
    const _ts = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
    if (tabId === "adm-news") renderAdmNews();
    else if (tabId === "adm-ticker") renderAdmTicker();
    else if (tabId === "adm-dhikr") renderAdmDhikr();
    else if (tabId === "adm-quran") renderAdmQuran();
    else if (tabId === "adm-gallery") renderAdmGallery();
    else if (tabId === "adm-members") renderAdmMembers();
    else if (tabId === "adm-sms") renderAdmSms();
    else if (tabId === "adm-community") renderAdmCommunity();
    else if (tabId === "adm-settings") renderAdmSettings();
    else if (tabId === "adm-greetings") renderAdmGreetings();
    else if (tabId === "adm-cms") {
      if (window.__NKS_ADM_CMS && typeof window.__NKS_ADM_CMS.renderAdmCms === "function") window.__NKS_ADM_CMS.renderAdmCms();
    }
    else if (tabId === "adm-display") renderAdmDisplay();
    else if (tabId === "adm-users" && isSuperAdmin()) renderAdmUsers();
    _admDirtyTabs.delete(tabId);
    const _te = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
    window.__NKS_PERF = window.__NKS_PERF || {};
    window.__NKS_PERF.lastTabMs = Math.max(1, Math.round(_te - _ts));
    updateAdminPerfChip(getLang());
  }

  let editingDhikrId = null;

  // ---- TAB 2B: CUSTOM & SEASONAL DHIKR / REMINDERS (30 Built-in + Custom Scheduled) ----
  function renderAdmDhikr() {
    const box = document.getElementById("adm-dhikr");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.customWisdom = STORE.customWisdom || [];
    const editItem = editingDhikrId ? STORE.customWisdom.find(d => d.id === editingDhikrId) : null;
    const builtinCount = (window.NKS_WISDOM_ITEMS || []).length;
    const curSec = (STORE.settings && Number(STORE.settings.wisdomIntervalSec)) || 30;

    const DH_I18N = {
      nb: {
        head: "Administrer egne & sesongbaserte dhikr/påminnelser (f.eks. Ramadan)",
        info: `Nettstedet har ${builtinCount} innebygde påminnelser som bytter rolig hvert ${curSec}. sekund. Legg til egne sesongpåminnelser (f.eks. Ramadan) med start- og sluttdato.`,
        secLbl: "Bytteintervall (sekunder – rolig overgang)",
        arLbl: "Arabisk vers / dhikr-tekst",
        seasonLbl: "Sesong / merkelapp (f.eks. Ramadan Mubarak)",
        refLbl: "Kilde / referanse",
        txtLbl: "Påminnelsestekst / forklaring",
        startLbl: "Vis fra dato (valgfritt)",
        endLbl: "Vis til dato (valgfritt)",
        prioLbl: "Vis kun sesongens påminnelser i denne perioden (f.eks. under Ramadan)",
        saveSpeed: "Lagre intervall",
        saveItem: "Lagre påminnelse",
        newItem: "+ Ny påminnelse",
        listHead: "Egne / planlagte påminnelser"
      },
      en: {
        head: "Manage Custom & Seasonal Dhikr / Reminders (e.g. Ramadan)",
        info: `The site includes ${builtinCount} built-in reminders rotating calmly every ${curSec} seconds. Add custom seasonal reminders with start/end dates.`,
        secLbl: "Rotation Interval (seconds – calm fade)",
        arLbl: "Arabic Ayah / Dhikr Text",
        seasonLbl: "Season / Tag (e.g. Ramadan Mubarak)",
        refLbl: "Source / Reference",
        txtLbl: "Reminder Text / Meaning",
        startLbl: "Display From Date (optional)",
        endLbl: "Display Until Date (optional)",
        prioLbl: "Show ONLY this season's reminders during its period (seasonal priority)",
        saveSpeed: "Save Interval",
        saveItem: "Save Dhikr / Reminder",
        newItem: "+ New Reminder",
        listHead: "Custom / Scheduled Reminders"
      },
      ar: {
        head: "إدارة الأذكار والتذكيرات الموسمية (مثلاً: رمضان، رجب، العشر الأواخر)",
        info: `يحتوي الموقع على ${builtinCount} تذكيراً جاهزاً تتبدل عشوائياً بهدوء كل ${curSec} ثانية. يمكنك إضافة أذكار مخصصة وتحديد تاريخ بداية ونهاية عرضها (مثل شهر رمضان المبارك).`,
        secLbl: "مدة التغيير العشوائي الهادئ (ثانية)",
        arLbl: "نص الآية أو الذكر بالعربية",
        seasonLbl: "عنوان الموسم / الوسم (مثلاً: رمضان المبارك)",
        refLbl: "المصدر / المرجع",
        txtLbl: "نص التذكير / الشرح",
        startLbl: "بداية العرض (اختياري)",
        endLbl: "نهاية العرض (اختياري)",
        prioLbl: "عرض أذكار هذا الموسم فقط خلال فترته (أولوية موسمية كرمضان)",
        saveSpeed: "حفظ المدة",
        saveItem: "حفظ الذكر / التذكير",
        newItem: "+ ذكر جديد",
        listHead: "الأذكار والتذكيرات المخصصة المضافة"
      },
      ur: {
        head: "موسمی اذکار اور یاددہانی کا انتظام (مثلاً رمضان)",
        info: `ویب سائٹ میں ${builtinCount} پہلے سے موجود اذکار ہیں جو ہر ${curSec} سیکنڈ بعد تبدیل ہوتے ہیں۔ آپ تاریخوں کے ساتھ نئے اذکار شامل کر سکتے ہیں۔`,
        secLbl: "تبدیلی کا وقفہ (سیکنڈ)",
        arLbl: "عربی آیت / ذکر",
        seasonLbl: "موسم / عنوان (مثلاً رمضان مبارک)",
        refLbl: "حوالہ / ماخذ",
        txtLbl: "یاددہانی کا متن / مفہوم",
        startLbl: "شروع کی تاریخ (اختیاری)",
        endLbl: "اختتام کی تاریخ (اختیاری)",
        prioLbl: "اس مدت کے دوران صرف اس موسم کے اذکار دکھائیں",
        saveSpeed: "وقفہ محفوظ کریں",
        saveItem: "ذکر محفوظ کریں",
        newItem: "+ نیا ذکر",
        listHead: "شامل کردہ خصوصی اذکار"
      },
      fa: {
        head: "مدیریت اذکار و یادآوری‌های فصلی (مثلاً رمضان)",
        info: `وب‌سایت دارای ${builtinCount} ذکر آماده است که هر ${curSec} ثانیه تغییر می‌کنند. می‌توانید اذکار ویژه با تاریخ شروع و پایان اضافه کنید.`,
        secLbl: "فاصله تغییر (ثانیه)",
        arLbl: "آیه یا ذکر عربی",
        seasonLbl: "موسم / عنوان (مثلاً رمضان مبارک)",
        refLbl: "مرجع / منبع",
        txtLbl: "متن یادآوری / ترجمه",
        startLbl: "تاریخ شروع (اختیاری)",
        endLbl: "تاریخ پایان (اختیاری)",
        prioLbl: "در این بازه فقط اذکار این موسم نمایش داده شود",
        saveSpeed: "ذخیره فاصله زمانی",
        saveItem: "ذخیره ذکر",
        newItem: "+ ذکر جدید",
        listHead: "اذکار ویژه ثبت‌شده"
      },
      ps: {
        head: "د موسمي اذکارو او یادونو مدیریت (لکه رمضان)",
        info: `په ویب‌سایټ کې ${builtinCount} چمتو اذکار شته چې هر ${curSec} ثانیې وروسته بدلېږي. تاسو کولی شئ د نېټې سره نوي اذکار زیات کړئ.`,
        secLbl: "د بدلون وخت (ثانیې)",
        arLbl: "عربي آیت / ذکر",
        seasonLbl: "موسم / سرلیک (لکه رمضان مبارک)",
        refLbl: "سرچینه / مرجع",
        txtLbl: "د یادونې متن / ژباړه",
        startLbl: "د پیل نېټه (اختیاري)",
        endLbl: "د پای نېټه (اختیاري)",
        prioLbl: "په دې موده کې یوازې د دې موسم اذکار وښایاست",
        saveSpeed: "وخت ثبت کړئ",
        saveItem: "ذکر ثبت کړئ",
        newItem: "+ نوی ذکر",
        listHead: "اضافه شوي ځانګړي اذکار"
      },
      so: {
        head: "Maamul Dikriga & Xusuusinta Xilliyada (tusaale Ramadaan)",
        info: `Boggu wuxuu leeyahay ${builtinCount} xusuusin oo isbeddelaya ${curSec} ilbiriqsi kasta. Ku dar xusuusin gaar ah oo leh taariikh bilow iyo dhammaad.`,
        secLbl: "Waqtiga isbeddelka (ilbiriqsi)",
        arLbl: "Aayadda / Dikriga Carabiga",
        seasonLbl: "Xilliga / Calaamadda (tusaale Ramadaan)",
        refLbl: "Isha / Tixraaca",
        txtLbl: "Qoraalka xusuusinta",
        startLbl: "Laga bilaabo (ikhtiyaari)",
        endLbl: "Ilaa taariikhda (ikhtiyaari)",
        prioLbl: "Muuji oo keliya xusuusinta xilligan inta uu socdo",
        saveSpeed: "Kaydi waqtiga",
        saveItem: "Kaydi xusuusinta",
        newItem: "+ Xusuusin cusub",
        listHead: "Xusuusinta gaarka ah ee lagu daray"
      },
      tr: {
        head: "Özel & Mevsimlik Zikir / Hatırlatmaları Yönet (ör. Ramazan)",
        info: `Sitede her ${curSec} saniyede bir sakinçe değişen ${builtinCount} hazır hatırlatma bulunur. Başlangıç/bitiş tarihli özel hatırlatmalar ekleyebilirsiniz.`,
        secLbl: "Değişim Aralığı (saniye)",
        arLbl: "Arapça Ayet / Zikir Metni",
        seasonLbl: "Dönem / Etiket (ör. Ramazan Mübarek)",
        refLbl: "Kaynak / Referans",
        txtLbl: "Hatırlatma Metni / Anlamı",
        startLbl: "Başlangıç Tarihi (isteğe bağlı)",
        endLbl: "Bitiş Tarihi (isteğe bağlı)",
        prioLbl: "Bu dönemde yalnızca döneme özel hatırlatmaları göster",
        saveSpeed: "Aralığı Kaydet",
        saveItem: "Zikri Kaydet",
        newItem: "+ Yeni Hatırlatma",
        listHead: "Eklenen Özel Hatırlatmalar"
      },
      ku: {
        head: "Birêvebirina Zikir û Bîranînên Demsalî (mînak Remezan)",
        info: `Malper ${builtinCount} bîranînên amade hene ku her ${curSec} çirkeyan diguherin. Hûn dikarin zikirên taybet bi dîroka destpêk û dawiyê zêde bikin.`,
        secLbl: "Navbera guherînê (çirke)",
        arLbl: "Nivîsa Erebî ya Ayet / Zikirê",
        seasonLbl: "Demsal / Nîşan (mînak Remezan Pîroz)",
        refLbl: "Çavkanî / Referans",
        txtLbl: "Nivîsa bîranînê / wate",
        startLbl: "Ji dîroka (bijarte)",
        endLbl: "Heta dîroka (bijarte)",
        prioLbl: "Di vê demê de tenê bîranînên vê demsalê nîşan bide",
        saveSpeed: "Navberê tomar bike",
        saveItem: "Bîranînê tomar bike",
        newItem: "+ Bîranîna nû",
        listHead: "Bîranînên taybet ên zêdekirî"
      }
    };
    const L = DH_I18N[lang] || DH_I18N.nb;

    const langFields = LANGS.map(l => {
      const ln = (window.NKS_I18N && window.NKS_I18N[l] && window.NKS_I18N[l].langName) || l;
      const isCur = l === lang;
      return `
        <details ${isCur ? "open" : ""} style="border:1px solid var(--border);border-radius:10px;padding:9px;margin-bottom:7px;background:${isCur ? "#f7fbff" : "#fff"};">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);">${escapeHtml(ln)} (${l.toUpperCase()}) ${isCur ? "★" : ""}</summary>
          <div class="form-grid-2" style="margin-top:8px;">
            <div class="form-group"><label>${escapeHtml(L.seasonLbl)} (${l.toUpperCase()})</label><input type="text" class="form-control adm-dh-sea" data-lang="${l}" value="${editItem ? escapeHtml((editItem.season && editItem.season[l]) || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(L.refLbl)} (${l.toUpperCase()})</label><input type="text" class="form-control adm-dh-ref" data-lang="${l}" value="${editItem ? escapeHtml((editItem.ref && editItem.ref[l]) || "") : ""}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(L.txtLbl)} (${l.toUpperCase()})</label><textarea rows="2" class="form-control adm-dh-txt" data-lang="${l}">${editItem ? escapeHtml((editItem.text && editItem.text[l]) || "") : ""}</textarea></div>
        </details>`;
    }).join("");

    const rows = STORE.customWisdom.map(d => `
      <tr>
        <td style="white-space:normal;min-width:200px;"><strong>${escapeHtml(d.arabic || "")}</strong><br/><small style="color:var(--ink-muted);">${escapeHtml(pickLang(d.text, lang))}</small></td>
        <td>${escapeHtml(pickLang(d.season, lang))}${d.priorityOnly ? " ⭐" : ""}</td>
        <td>${escapeHtml(d.startDate || "∞")} → ${escapeHtml(d.endDate || "∞")}</td>
        <td style="text-align:center;">${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-dh-chk" data-id="${d.id}" ${d.active ? "checked" : ""} title="👁️" />` : (d.active ? "✅" : "⏸️")}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm adm-edit-dh" data-id="${d.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-outline btn-sm adm-tog-dh" data-id="${d.id}">${d.active ? "⏸️" : "▶️"}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-dh" data-id="${d.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(L.head)}</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold btn-sm" id="adm-dh-autotrans">${escapeHtml(tAdm("autoTransBtn"))}</button>
          ${editItem ? `<button type="button" class="btn btn-outline btn-sm" id="adm-dh-reset">${escapeHtml(L.newItem)}</button>` : ""}
        </div>
      </div>

      <div class="alert-box alert-info" style="font-size:0.84rem;">✨ ${escapeHtml(L.info)}</div>

      <div style="display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;margin-bottom:14px;padding:10px;border:1px solid var(--border);border-radius:10px;background:#fdfaf3;">
        <div class="form-group" style="margin:0;flex:1;min-width:200px;">
          <label>${escapeHtml(L.secLbl)}</label>
          <input type="number" id="adm-dh-speed" class="form-control" min="8" max="300" value="${curSec}" />
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="adm-dh-save-speed">${escapeHtml(L.saveSpeed)}</button>
      </div>

      <div class="form-group">
        <label>${escapeHtml(L.arLbl)}</label>
        <input type="text" id="adm-dh-arabic" class="form-control" dir="rtl" value="${editItem ? escapeHtml(editItem.arabic || "") : ""}" placeholder="﴿ ... ﴾ / اللهم ..." />
      </div>

      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(L.startLbl)}</label><input type="date" id="adm-dh-start" class="form-control" value="${editItem ? escapeHtml(editItem.startDate || "") : ""}" /></div>
        <div class="form-group"><label>${escapeHtml(L.endLbl)}</label><input type="date" id="adm-dh-end" class="form-control" value="${editItem ? escapeHtml(editItem.endDate || "") : ""}" /></div>
      </div>

      <label style="display:flex;align-items:center;gap:8px;font-size:0.86rem;font-weight:700;margin-bottom:12px;cursor:pointer;">
        <input type="checkbox" id="adm-dh-prio" ${editItem && editItem.priorityOnly ? "checked" : ""} />
        <span>${escapeHtml(L.prioLbl)}</span>
      </label>

      <div class="lang-readiness-bar" id="adm-dh-lang-bar"></div>
      ${langFields}

      <div id="adm-dh-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-primary" id="adm-dh-save">${escapeHtml(L.saveItem)}</button>

      <h4 style="margin:18px 0 10px;color:var(--andalus-deep);">${escapeHtml(L.listHead)} (${STORE.customWisdom.length})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(L.arLbl)}</th><th>${escapeHtml(L.seasonLbl)}</th><th>${escapeHtml(L.startLbl)} / ${escapeHtml(L.endLbl)}</th><th>${escapeHtml(tAdm("lblActive"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    function updateDhLangReadiness() {
      const bar = document.getElementById("adm-dh-lang-bar");
      if (!bar) return;
      const doneCnt = LANGS.filter(l => {
        const el = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`);
        return el && el.value.trim().length > 0;
      }).length;
      const lbl = (ADM_EXT9.langReady[lang] || ADM_EXT9.langReady.nb)(doneCnt);
      bar.innerHTML = `<span>🌐 ${escapeHtml(lbl)}</span>` + LANGS.map(l => {
        const el = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`);
        const ok = el && el.value.trim().length > 0;
        return `<button type="button" class="lang-ready-pill ${ok ? "is-done" : ""}" data-dh-focus="${l}">${ok ? "✓" : "•"} ${l.toUpperCase()}</button>`;
      }).join("");
      bar.querySelectorAll("[data-dh-focus]").forEach(btn => btn.addEventListener("click", () => {
        const inp = box.querySelector(`.adm-dh-txt[data-lang="${btn.dataset.dhFocus}"]`);
        if (inp) { const det = inp.closest("details"); if (det) det.open = true; inp.focus(); }
      }));
    }
    updateDhLangReadiness();
    box.querySelectorAll(".adm-dh-txt").forEach(el => el.addEventListener("input", updateDhLangReadiness));

    document.getElementById("adm-dh-save-speed").addEventListener("click", () => {
      STORE.settings.wisdomIntervalSec = Math.max(8, Number(document.getElementById("adm-dh-speed").value) || 30);
      saveStore(false, ["settings"]);
      const st = document.getElementById("adm-dh-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("savedOk"); }
    });

    const resetBtn = document.getElementById("adm-dh-reset");
    if (resetBtn) resetBtn.addEventListener("click", () => { editingDhikrId = null; renderAdmDhikr(); });

    const origDhSea = {}, origDhRef = {}, origDhTxt = {};
    LANGS.forEach(l => {
      origDhSea[l] = editItem ? String((editItem.season && editItem.season[l]) || "").trim() : "";
      origDhRef[l] = editItem ? String((editItem.ref && editItem.ref[l]) || "").trim() : "";
      origDhTxt[l] = editItem ? String((editItem.text && editItem.text[l]) || "").trim() : "";
    });

    document.getElementById("adm-dh-autotrans").addEventListener("click", async () => {
      const srcSea = box.querySelector(`.adm-dh-sea[data-lang="${lang}"]`).value.trim();
      const srcRef = box.querySelector(`.adm-dh-ref[data-lang="${lang}"]`).value.trim();
      const srcTxt = box.querySelector(`.adm-dh-txt[data-lang="${lang}"]`).value.trim();
      const st = document.getElementById("adm-dh-status");
      if (!srcTxt && !srcSea) return;
      resetTranslateReport();
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
      const [trS, trR, trT] = await Promise.all([
        autoTranslateToAllLangs(srcSea, lang),
        autoTranslateToAllLangs(srcRef, lang),
        autoTranslateToAllLangs(srcTxt, lang)
      ]);
      LANGS.forEach(l => {
        if (l === lang) return;
        const si = box.querySelector(`.adm-dh-sea[data-lang="${l}"]`);
        const ri = box.querySelector(`.adm-dh-ref[data-lang="${l}"]`);
        const ti = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`);
        if (si && srcSea) si.value = trS[l];
        if (ri && srcRef) ri.value = trR[l];
        if (ti && srcTxt) ti.value = trT[l];
      });
      const warn = formatTranslateWarning(lang);
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.textContent = warn || tAdm("transDone");
      }
    });

    document.getElementById("adm-dh-save").addEventListener("click", async () => {
      const arabic = document.getElementById("adm-dh-arabic").value.trim();
      const srcSea = box.querySelector(`.adm-dh-sea[data-lang="${lang}"]`).value.trim();
      const srcRef = box.querySelector(`.adm-dh-ref[data-lang="${lang}"]`).value.trim();
      const srcTxt = box.querySelector(`.adm-dh-txt[data-lang="${lang}"]`).value.trim();
      if (!arabic && !srcTxt) return;

      const stPre = document.getElementById("adm-dh-status");
      resetTranslateReport();

      const seaChanged = !!editItem && srcSea !== origDhSea[lang];
      const refChanged = !!editItem && srcRef !== origDhRef[lang];
      const txtChanged = !!editItem && srcTxt !== origDhTxt[lang];
      const anySeaEmpty = LANGS.some(l => l !== lang && !box.querySelector(`.adm-dh-sea[data-lang="${l}"]`).value.trim());
      const anyRefEmpty = LANGS.some(l => l !== lang && !box.querySelector(`.adm-dh-ref[data-lang="${l}"]`).value.trim());
      const anyTxtEmpty = LANGS.some(l => l !== lang && !box.querySelector(`.adm-dh-txt[data-lang="${l}"]`).value.trim());

      const needS = (seaChanged || anySeaEmpty) && !!(srcSea || "Dhikr");
      const needR = (refChanged || anyRefEmpty) && !!(srcRef || "Nor Kultursenter");
      const needT = (txtChanged || anyTxtEmpty) && !!(srcTxt || arabic);

      if ((needS || needR || needT) && stPre) {
        stPre.className = "alert-box alert-info";
        stPre.style.display = "block";
        stPre.textContent = tAdm("translating");
      }

      const [autoS, autoR, autoT] = await Promise.all([
        needS ? autoTranslateToAllLangs(srcSea || "Dhikr", lang) : null,
        needR ? autoTranslateToAllLangs(srcRef || "Nor Kultursenter", lang) : null,
        needT ? autoTranslateToAllLangs(srcTxt || arabic, lang) : null
      ]);

      const seasonObj = {}, refObj = {}, textObj = {};
      LANGS.forEach(l => {
        const sv = box.querySelector(`.adm-dh-sea[data-lang="${l}"]`).value.trim();
        const rv = box.querySelector(`.adm-dh-ref[data-lang="${l}"]`).value.trim();
        const tv = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`).value.trim();
        if (l === lang) {
          seasonObj[l] = sv || (autoS && autoS[l]) || srcSea;
          refObj[l] = rv || (autoR && autoR[l]) || srcRef;
          textObj[l] = tv || (autoT && autoT[l]) || srcTxt || arabic;
        } else {
          const manS = !!editItem && sv && sv !== origDhSea[l];
          const manR = !!editItem && rv && rv !== origDhRef[l];
          const manT = !!editItem && tv && tv !== origDhTxt[l];
          seasonObj[l] = manS ? sv : ((seaChanged || !sv) && autoS ? autoS[l] : (sv || srcSea));
          refObj[l] = manR ? rv : ((refChanged || !rv) && autoR ? autoR[l] : (rv || srcRef));
          textObj[l] = manT ? tv : ((txtChanged || !tv) && autoT ? autoT[l] : (tv || srcTxt || arabic));
        }
      });

      const warn = formatTranslateWarning(lang);
      const rec = {
        id: editingDhikrId || ("cw_" + Date.now()),
        active: true,
        startDate: document.getElementById("adm-dh-start").value || "",
        endDate: document.getElementById("adm-dh-end").value || "",
        priorityOnly: document.getElementById("adm-dh-prio").checked,
        arabic: arabic || srcTxt,
        season: seasonObj,
        ref: refObj,
        text: textObj
      };

      if (editingDhikrId) {
        const idx = STORE.customWisdom.findIndex(x => x.id === editingDhikrId);
        if (idx >= 0) STORE.customWisdom[idx] = rec;
      } else {
        STORE.customWisdom.unshift(rec);
      }
      editingDhikrId = null;
      saveStore(false, ["customWisdom"]);
      renderAdmDhikr();
      const st = document.getElementById("adm-dh-status");
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = warn || ("✅ " + tAdm("savedOk"));
      }
    });

    box.querySelectorAll(".adm-edit-dh").forEach(b => b.addEventListener("click", () => { editingDhikrId = b.dataset.id; renderAdmDhikr(); }));
    box.querySelectorAll(".adm-vis-dh-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = STORE.customWisdom.find(x => x.id === chk.dataset.id);
      if (it) { it.active = chk.checked; logAdminAction("dhikr_vis", it.id); saveStore(false, ["customWisdom"]); notifyQuickSaved(); renderAdmDhikr(); renderAdmDisplay(); }
    }));

    box.querySelectorAll(".adm-tog-dh").forEach(b => b.addEventListener("click", () => {
      const it = STORE.customWisdom.find(x => x.id === b.dataset.id);
      if (it) { it.active = !it.active; logAdminAction("dhikr_toggle", it.id); saveStore(false, ["customWisdom"]); notifyQuickSaved(); renderAdmDhikr(); }
    }));
    box.querySelectorAll(".adm-del-dh").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.customWisdom || []).findIndex(x => x && x.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.customWisdom[origIdx] : null;
      STORE.customWisdom = (STORE.customWisdom || []).filter(x => x.id !== b.dataset.id);
      saveStore(false, ["customWisdom"]); renderAdmDhikr();
      if (removed) {
        registerAdminUndo(pickLang(removed.text, lang) || removed.id, () => {
          STORE.customWisdom = STORE.customWisdom || [];
          STORE.customWisdom.splice(Math.min(origIdx, STORE.customWisdom.length), 0, removed);
          saveStore(false, ["customWisdom"]); renderAdmDhikr();
        });
      }
    }));
  }

  // ---- TAB 1: NEWS & ACTIVITIES (Create + Edit Published + Inline Images + PDF + Watermark) ----
  function renderAdmNews() {
    const box = document.getElementById("adm-news");
    if (!box) return;
    const lang = getLang();
    const editingItem = editingNewsId ? STORE.news.find(n => n.id === editingNewsId) : null;

    // Initialize draft only if not yet created; NEVER overwrite in-progress typing!
    if (!newsDraft) {
      newsDraft = editingItem ? loadNewsDraftFromItem(editingItem) : createEmptyNewsDraft();
    }
    if (editingItem && !draftCoverImg && !newsDraft._mediaLoaded) {
      draftCoverImg = editingItem.image || "images/mosque-exterior.jpg";
      draftCoverClean = !!editingItem.cleanWatermark;
      draftInlineImgs = [...(editingItem.inlineImages || [])];
      draftInlineCleanFlags = Array.isArray(editingItem.inlineCleanFlags)
        ? [...editingItem.inlineCleanFlags]
        : draftInlineImgs.map(() => false);
      draftPdfUrl = editingItem.pdfUrl || "";
      draftPdfName = editingItem.pdfName || "";
      newsDraft._mediaLoaded = true;
    }

    const cats = STORE.settings.newsCategories || [];
    const catOpts = cats.map(c =>
      `<option value="${escapeHtml(c.key)}" ${newsDraft.category === c.key ? "selected" : ""}>${escapeHtml(pickLang(c.labels, lang))}</option>`
    ).join("");

    const langInputs = LANGS.map(l => {
      const lbl = (window.NKS_I18N && window.NKS_I18N[l] && window.NKS_I18N[l].langName) || l;
      const tVal = (newsDraft.title && newsDraft.title[l]) || "";
      const eVal = (newsDraft.excerpt && newsDraft.excerpt[l]) || "";
      const bVal = (newsDraft.body && newsDraft.body[l]) || "";
      const isCur = l === lang;
      return `
        <details ${isCur ? "open" : ""} style="border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:8px;background:${isCur ? "#f7fbff" : "#fff"};">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);">${escapeHtml(lbl)} (${l.toUpperCase()}) ${isCur ? "★" : ""}</summary>
          <div style="margin-top:10px;">
            <div class="form-group">
              <label>${escapeHtml(tAdm("lblTitle"))} (${l.toUpperCase()})</label>
              <input type="text" class="form-control adm-news-title" data-lang="${l}" value="${escapeHtml(tVal)}" />
            </div>
            <div class="form-group">
              <label>${escapeHtml(tAdm("lblExcerpt"))} (${l.toUpperCase()})</label>
              <input type="text" class="form-control adm-news-excerpt" data-lang="${l}" value="${escapeHtml(eVal)}" />
            </div>
            <div class="form-group">
              <label>${escapeHtml(tAdm("lblBody"))} (${l.toUpperCase()})</label>
              <textarea rows="4" class="form-control adm-news-body" data-lang="${l}">${escapeHtml(bVal)}</textarea>
            </div>
          </div>
        </details>`;
    }).join("");

    const sortedAdmNews = (STORE.news || []).slice().sort((a, b) => String((b && b.date) || "").localeCompare(String((a && a.date) || "")));
    const superCanVis = hasPermission("adm-display");
    const newsListHtml = sortedAdmNews.map(n => `
      <tr style="${n.visible === false ? "opacity:0.55;background:#f8fafc;" : ""}">
        ${superCanVis ? `<td style="text-align:center;"><input type="checkbox" class="adm-vis-chk adm-vis-news-chk" data-id="${n.id}" ${n.visible !== false ? "checked" : ""} title="👁️" /></td>` : ""}
        <td><img src="${escapeHtml(safeMediaUrl(n.image, "images/mosque-exterior.jpg"))}" style="width:54px;height:36px;object-fit:cover;border-radius:6px;" /></td>
        <td style="white-space:normal;min-width:190px;"><strong>${escapeHtml(pickLang(n.title, lang))}</strong>${n.status === "draft" ? ` <span class="news-status-draft">📝 Draft</span>` : (n.publishAt && n.publishAt > getHarstadTodayISO() ? ` <span class="news-status-sched">⏰ ${escapeHtml(n.publishAt)}</span>` : "")}</td>
        <td>${escapeHtml(n.category)}</td>
        <td>${escapeHtml(n.date)}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm adm-edit-news" data-id="${n.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-news" data-id="${n.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(tAdm("addNewsHead"))} ${editingItem ? `(#${editingItem.id})` : ""}</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold btn-sm" id="adm-news-autotrans">${escapeHtml(tAdm("autoTransBtn"))}</button>
          <button type="button" class="btn btn-outline btn-sm" id="adm-news-reset">${escapeHtml(tAdm("btnNewItem"))}</button>
        </div>
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblCat"))}</label>
          <select id="adm-news-cat" class="form-control">${catOpts}</select>
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblDate"))}</label>
          <input type="date" id="adm-news-date" class="form-control" value="${escapeHtml(newsDraft.date || getHarstadTodayISO())}" />
        </div>
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(ext9("pubStatus", lang))}</label>
          <select id="adm-news-status-sel" class="form-control">
            <option value="published" ${newsDraft.status !== "draft" ? "selected" : ""}>✅ ${escapeHtml(ext9("pubLive", lang))}</option>
            <option value="draft" ${newsDraft.status === "draft" ? "selected" : ""}>📝 ${escapeHtml(ext9("pubDraft", lang))}</option>
          </select>
        </div>
        <div class="form-group">
          <label>${escapeHtml(ext9("schedPub", lang))}</label>
          <input type="date" id="adm-news-publish-at" class="form-control" value="${escapeHtml(newsDraft.publishAt || "")}" />
        </div>
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblCoverImg"))}</label>
          <input type="file" id="adm-news-cover-file" accept="image/*" class="form-control" />
          <div id="adm-news-cover-preview"></div>
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblPdf"))}</label>
          <input type="file" id="adm-news-pdf-file" accept="application/pdf" class="form-control" />
          <div id="adm-news-pdf-preview"></div>
        </div>
      </div>

      <div class="form-group" style="background:#f8fafc;border:1px dashed var(--andalus-royal);border-radius:10px;padding:10px;">
        <label>${escapeHtml(tAdm("lblInlineImgs"))}</label>
        <input type="file" id="adm-news-inline-file" accept="image/*" class="form-control" />
        <div id="adm-news-inline-preview" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;"></div>
      </div>

      <div class="lang-readiness-bar" id="adm-news-lang-bar"></div>
      ${langInputs}

      <div id="adm-news-preview-wrap" class="adm-preview-box" style="display:none;"></div>
      <div id="adm-news-status" class="alert-box alert-success" style="display:none;"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="btn btn-primary" id="adm-news-save">${escapeHtml(tAdm("btnPublish"))}</button>
        <button type="button" class="btn btn-outline" id="adm-news-live-preview">👁️ ${escapeHtml(ext9("previewBtn", lang))}</button>
      </div>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("publishedNewsHead"))}</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr>${superCanVis ? "<th>👁️</th>" : ""}<th>Img</th><th>${escapeHtml(tAdm("lblTitle"))}</th><th>${escapeHtml(tAdm("lblCat"))}</th><th>${escapeHtml(tAdm("lblDate"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${newsListHtml}</tbody>
        </table>
      </div>
    `;

    // Helper functions to update ONLY media previews without touching any typed text or date!
    function renderCoverPreview() {
      const wrap = document.getElementById("adm-news-cover-preview");
      if (!wrap) return;
      wrap.innerHTML = draftCoverImg
        ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${escapeHtml(safeMediaUrl(draftCoverImg, "images/mosque-exterior.jpg"))}" style="width:130px;height:80px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-clear-cover" class="btn btn-danger btn-sm" style="padding:2px 8px;">&times;</button></div>`
        : "";
      const clr = document.getElementById("adm-clear-cover");
      if (clr) clr.addEventListener("click", () => { draftCoverImg = ""; renderCoverPreview(); });
    }

    function renderPdfPreview() {
      const wrap = document.getElementById("adm-news-pdf-preview");
      if (!wrap) return;
      wrap.innerHTML = draftPdfName
        ? `<div style="font-size:0.8rem;margin-top:4px;color:var(--success);">📄 ${escapeHtml(draftPdfName)} <button type="button" id="adm-clear-pdf" class="btn btn-danger btn-sm" style="padding:1px 6px;">&times;</button></div>`
        : "";
      const clr = document.getElementById("adm-clear-pdf");
      if (clr) clr.addEventListener("click", () => { draftPdfUrl = ""; draftPdfName = ""; renderPdfPreview(); });
    }

    function renderInlinePreview() {
      const wrap = document.getElementById("adm-news-inline-preview");
      if (!wrap) return;
      wrap.innerHTML = draftInlineImgs.map((src, idx) => `
        <div style="display:inline-flex;flex-direction:column;align-items:center;gap:4px;border:1px solid var(--border);border-radius:8px;padding:6px;background:#fff;">
          <img src="${escapeHtml(safeMediaUrl(src, "images/mosque-exterior.jpg"))}" style="width:92px;height:62px;object-fit:cover;border-radius:6px;" />
          <code style="font-size:0.74rem;font-weight:800;">[IMG${idx + 1}]</code>
          <button type="button" class="btn btn-danger btn-sm adm-rem-inline" data-idx="${idx}" style="padding:2px 7px;font-size:0.72rem;">&times;</button>
        </div>
      `).join("");
      wrap.querySelectorAll(".adm-rem-inline").forEach(btn => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.idx);
          draftInlineImgs.splice(i, 1);
          draftInlineCleanFlags.splice(i, 1);
          renderInlinePreview();
        });
      });
    }

    renderCoverPreview();
    renderPdfPreview();
    renderInlinePreview();

    // Live-bind ALL text, category, and date inputs to newsDraft so NOTHING is ever lost!
    function updateNewsLangReadiness() {
      const bar = document.getElementById("adm-news-lang-bar");
      if (!bar) return;
      const doneCnt = LANGS.filter(l => (newsDraft.title[l] || "").trim().length > 0).length;
      const lbl = (ADM_EXT9.langReady[lang] || ADM_EXT9.langReady.nb)(doneCnt);
      bar.innerHTML = `<span>🌐 ${escapeHtml(lbl)}</span>` + LANGS.map(l => {
        const ok = (newsDraft.title[l] || "").trim().length > 0;
        return `<button type="button" class="lang-ready-pill ${ok ? "is-done" : ""}" data-focus-lang="${l}">${ok ? "✓" : "•"} ${l.toUpperCase()}</button>`;
      }).join("");
      bar.querySelectorAll("[data-focus-lang]").forEach(btn => {
        btn.addEventListener("click", () => {
          const inp = box.querySelector(`.adm-news-title[data-lang="${btn.dataset.focusLang}"]`);
          if (inp) {
            const det = inp.closest("details");
            if (det) det.open = true;
            inp.focus();
          }
        });
      });
    }
    updateNewsLangReadiness();

    const prevBtn = document.getElementById("adm-news-live-preview");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        captureNewsDraftFromDom();
        const wrap = document.getElementById("adm-news-preview-wrap");
        if (!wrap) return;
        if (wrap.style.display === "block") { wrap.style.display = "none"; return; }
        const pTitle = (newsDraft.title[lang] || "").trim() || "—";
        const pExc = (newsDraft.excerpt[lang] || "").trim() || (newsDraft.body[lang] || "").trim().slice(0, 140);
        const pImg = safeMediaUrl(draftCoverImg || "images/mosque-exterior.jpg");
        wrap.style.display = "block";
        wrap.innerHTML = `
          <div style="font-size:0.78rem;font-weight:800;color:#8a6116;margin-bottom:8px;">👁️ ${escapeHtml(ext9("previewHead", lang))}</div>
          <article class="news-card" style="max-width:360px;">
            <div class="news-thumb-wrap">
              <img src="${escapeHtml(pImg)}" class="news-thumb" alt="" />
              ${watermarkImgHtml(pImg, draftCoverClean)}
              <span class="news-cat-tag">${escapeHtml(newsDraft.category || "general")}</span>
            </div>
            <div class="news-body">
              <div class="news-meta"><span class="date-with-ico"><img src="images/icon-calendar.png?v=11.15" class="date-ico-inline" alt="" /><span>${escapeHtml(newsDraft.date || getHarstadTodayISO())}</span></span></div>
              <h3 class="news-card-title">${escapeHtml(pTitle)}</h3>
              <p class="news-card-excerpt">${escapeHtml(pExc)}</p>
            </div>
          </article>`;
      });
    }

    const catEl = document.getElementById("adm-news-cat");
    const dateEl = document.getElementById("adm-news-date");
    const stSelEl = document.getElementById("adm-news-status-sel");
    const pubAtEl = document.getElementById("adm-news-publish-at");
    if (catEl) catEl.addEventListener("change", () => { newsDraft.category = catEl.value; });
    if (dateEl) dateEl.addEventListener("change", () => { newsDraft.date = dateEl.value; });
    if (stSelEl) stSelEl.addEventListener("change", () => { newsDraft.status = stSelEl.value; });
    if (pubAtEl) pubAtEl.addEventListener("change", () => { newsDraft.publishAt = pubAtEl.value; });
    box.querySelectorAll(".adm-news-title").forEach(el => {
      el.addEventListener("input", () => { newsDraft.title[el.dataset.lang] = el.value; updateNewsLangReadiness(); });
    });
    box.querySelectorAll(".adm-news-excerpt").forEach(el => {
      el.addEventListener("input", () => { newsDraft.excerpt[el.dataset.lang] = el.value; });
    });
    box.querySelectorAll(".adm-news-body").forEach(el => {
      el.addEventListener("input", () => { newsDraft.body[el.dataset.lang] = el.value; });
    });

    // Cover image upload + automatic top-left watermark (updates preview ONLY, keeps all text!)
    const covInput = document.getElementById("adm-news-cover-file");
    if (covInput) covInput.addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], (dataUrl) => {
        draftCoverImg = dataUrl;
        draftCoverClean = true;
        renderCoverPreview();
      });
    });

    // Inline image upload + auto watermark + auto-insert [IMGx] marker (keeps all typed text!)
    const inlInput = document.getElementById("adm-news-inline-file");
    if (inlInput) inlInput.addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], (dataUrl) => {
        draftInlineImgs.push(dataUrl);
        draftInlineCleanFlags.push(true);
        const marker = `[IMG${draftInlineImgs.length}]`;
        const curBody = box.querySelector(`.adm-news-body[data-lang="${lang}"]`);
        if (curBody && !curBody.value.includes(marker)) {
          curBody.value = (curBody.value ? curBody.value + "\n\n" : "") + marker;
          newsDraft.body[lang] = curBody.value;
        }
        renderInlinePreview();
        inlInput.value = "";
      });
    });

    // PDF attachment upload (updates preview ONLY, keeps all text!)
    const pdfInput = document.getElementById("adm-news-pdf-file");
    if (pdfInput) pdfInput.addEventListener("change", (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = (ev) => {
        draftPdfUrl = ev.target.result;
        draftPdfName = f.name;
        renderPdfPreview();
      };
      r.readAsDataURL(f);
    });

    // Auto-translate button (refreshes ALL other 6 languages from active display language!)
    const autoBtn = document.getElementById("adm-news-autotrans");
    if (autoBtn) autoBtn.addEventListener("click", async () => {
      captureNewsDraftFromDom();
      const st = document.getElementById("adm-news-status");
      const srcT = (newsDraft.title[lang] || "").trim();
      const srcE = (newsDraft.excerpt[lang] || "").trim();
      const srcB = (newsDraft.body[lang] || "").trim();
      if (!srcT && !srcB) return;
      resetTranslateReport();
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
      const [trT, trE, trB] = await Promise.all([
        srcT ? autoTranslateToAllLangs(srcT, lang) : null,
        srcE ? autoTranslateToAllLangs(srcE, lang) : null,
        srcB ? autoTranslateToAllLangs(srcB, lang) : null
      ]);
      LANGS.forEach(l => {
        if (l === lang) return;
        const ti = box.querySelector(`.adm-news-title[data-lang="${l}"]`);
        const ei = box.querySelector(`.adm-news-excerpt[data-lang="${l}"]`);
        const bi = box.querySelector(`.adm-news-body[data-lang="${l}"]`);
        if (ti && trT) { ti.value = trT[l]; newsDraft.title[l] = trT[l]; }
        if (ei && trE) { ei.value = trE[l]; newsDraft.excerpt[l] = trE[l]; }
        if (bi && trB) { bi.value = trB[l]; newsDraft.body[l] = trB[l]; }
      });
      const warn = formatTranslateWarning(lang);
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.textContent = warn || tAdm("transDone");
      }
    });

    // Explicit Reset / New Post button
    const resetBtn = document.getElementById("adm-news-reset");
    if (resetBtn) resetBtn.addEventListener("click", () => {
      editingNewsId = null;
      newsDraft = createEmptyNewsDraft();
      draftCoverImg = "";
      draftCoverClean = false;
      draftInlineImgs = [];
      draftInlineCleanFlags = [];
      draftPdfUrl = "";
      draftPdfName = "";
      renderAdmNews();
    });

    // Save / Publish News (auto-translates new posts AND auto re-translates edited posts!)
    const saveBtn = document.getElementById("adm-news-save");
    if (saveBtn) saveBtn.addEventListener("click", async () => {
      captureNewsDraftFromDom();
      const orig = newsDraft._orig || { title: {}, excerpt: {}, body: {} };
      const titleObj = {}, excerptObj = {}, bodyObj = {};

      // Active display language is the primary source; fallback to first non-empty language
      const srcLang = ((newsDraft.title[lang] || "").trim() || (newsDraft.body[lang] || "").trim())
        ? lang
        : (LANGS.find(l => (newsDraft.title[l] || "").trim() || (newsDraft.body[l] || "").trim()) || lang);

      const srcT = (newsDraft.title[srcLang] || "").trim();
      const srcE = (newsDraft.excerpt[srcLang] || "").trim();
      const srcB = (newsDraft.body[srcLang] || "").trim();
      if (!srcT && !srcB) return;

      const tChanged = !!editingNewsId && srcT !== String((orig.title && orig.title[srcLang]) || "").trim();
      const eChanged = !!editingNewsId && srcE !== String((orig.excerpt && orig.excerpt[srcLang]) || "").trim();
      const bChanged = !!editingNewsId && srcB !== String((orig.body && orig.body[srcLang]) || "").trim();

      const anyTEmpty = LANGS.some(l => l !== srcLang && !(newsDraft.title[l] || "").trim());
      const anyEEmpty = LANGS.some(l => l !== srcLang && !(newsDraft.excerpt[l] || "").trim());
      const anyBEmpty = LANGS.some(l => l !== srcLang && !(newsDraft.body[l] || "").trim());

      const needT = (tChanged || anyTEmpty) && !!srcT;
      const needE = (eChanged || anyEEmpty || tChanged) && !!(srcE || srcT);
      const needB = (bChanged || anyBEmpty) && !!(srcB || srcE || srcT);

      resetTranslateReport();
      if (needT || needE || needB) {
        const st = document.getElementById("adm-news-status");
        if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
      }

      const [autoT, autoE, autoB] = await Promise.all([
        needT ? autoTranslateToAllLangs(srcT, srcLang) : null,
        needE ? autoTranslateToAllLangs(srcE || srcT, srcLang) : null,
        needB ? autoTranslateToAllLangs(srcB || srcE || srcT, srcLang) : null
      ]);

      LANGS.forEach(l => {
        const tv = (newsDraft.title[l] || "").trim();
        const ev = (newsDraft.excerpt[l] || "").trim();
        const bv = (newsDraft.body[l] || "").trim();
        if (l === srcLang) {
          titleObj[l] = tv || srcT;
          excerptObj[l] = ev || srcE || titleObj[l];
          bodyObj[l] = bv || srcB || excerptObj[l];
        } else {
          const origT = String((orig.title && orig.title[l]) || "").trim();
          const origE = String((orig.excerpt && orig.excerpt[l]) || "").trim();
          const origB = String((orig.body && orig.body[l]) || "").trim();
          const manT = !!editingNewsId && tv && tv !== origT;
          const manE = !!editingNewsId && ev && ev !== origE;
          const manB = !!editingNewsId && bv && bv !== origB;

          titleObj[l] = manT ? tv : ((tChanged || !tv) && autoT ? autoT[l] : (tv || srcT));
          excerptObj[l] = manE ? ev : ((eChanged || tChanged || !ev) && autoE ? autoE[l] : (ev || titleObj[l]));
          bodyObj[l] = manB ? bv : ((bChanged || !bv) && autoB ? autoB[l] : (bv || excerptObj[l]));
        }
      });

      if (!Object.values(titleObj).some(Boolean)) return;

      const warn = formatTranslateWarning(lang);
      const existingNewsRef = editingNewsId ? STORE.news.find(n => n.id === editingNewsId) : null;
      const record = {
        id: editingNewsId || ("n_" + Date.now()),
        visible: existingNewsRef ? (existingNewsRef.visible !== false) : true,
        status: newsDraft.status === "draft" ? "draft" : "published",
        publishAt: newsDraft.publishAt || "",
        category: newsDraft.category || "general",
        date: newsDraft.date || getHarstadTodayISO(),
        image: draftCoverImg || "images/mosque-exterior.jpg",
        cleanWatermark: draftCoverImg ? draftCoverClean : true,
        inlineImages: [...draftInlineImgs],
        inlineCleanFlags: [...draftInlineCleanFlags],
        pdfUrl: draftPdfUrl,
        pdfName: draftPdfName,
        title: titleObj,
        excerpt: excerptObj,
        body: bodyObj
      };

      if (editingNewsId) {
        const idx = STORE.news.findIndex(n => n.id === editingNewsId);
        if (idx >= 0) STORE.news[idx] = record;
      } else {
        STORE.news.unshift(record);
      }
      STORE.news.sort((a, b) => String((b && b.date) || "").localeCompare(String((a && a.date) || "")));
      await syncNewsPhotoToGallery(record, srcLang);

      editingNewsId = null;
      newsDraft = createEmptyNewsDraft();
      draftCoverImg = "";
      draftCoverClean = false;
      draftInlineImgs = [];
      draftInlineCleanFlags = [];
      draftPdfUrl = "";
      draftPdfName = "";
      logAdminAction("news_save", pickLang(record.title, "nb") || record.id);
      saveStore(false, ["news", "gallery"]);
      renderAdminWorkspaceChrome();
      renderAdmNews();
      const st = document.getElementById("adm-news-status");
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = warn || ("✅ " + tAdm("savedOk"));
      }
      if (typeof window.NKS_TOAST === "function" && (warn || !window.NKS_FIREBASE || !window.NKS_FIREBASE.isReady())) {
        window.NKS_TOAST(warn || ("✅ " + tAdm("savedOk")), warn ? "warn" : "success", warn ? 7000 : 4500);
      }
    });

    box.querySelectorAll(".adm-edit-news").forEach(btn => {
      btn.addEventListener("click", () => {
        editingNewsId = btn.dataset.id;
        const found = STORE.news.find(n => n.id === editingNewsId);
        newsDraft = loadNewsDraftFromItem(found);
        draftCoverImg = (found && found.image) || "images/mosque-exterior.jpg";
        draftCoverClean = !!(found && found.cleanWatermark);
        draftInlineImgs = found && Array.isArray(found.inlineImages) ? [...found.inlineImages] : [];
        draftInlineCleanFlags = found && Array.isArray(found.inlineCleanFlags)
          ? [...found.inlineCleanFlags]
          : draftInlineImgs.map(() => false);
        draftPdfUrl = (found && found.pdfUrl) || "";
        draftPdfName = (found && found.pdfName) || "";
        newsDraft._mediaLoaded = true;
        renderAdmNews();
        box.scrollTop = 0;
      });
    });

    box.querySelectorAll(".adm-vis-news-chk").forEach(chk => {
      chk.addEventListener("change", () => {
        if (!hasPermission("adm-display")) return;
        const item = (STORE.news || []).find(n => n.id === chk.dataset.id);
        if (item) {
          item.visible = chk.checked;
          logAdminAction("news_vis", item.id);
          saveStore(false, ["news"]);
          notifyQuickSaved();
          const tr = chk.closest("tr");
          if (tr) { tr.style.opacity = chk.checked ? "" : "0.55"; tr.style.background = chk.checked ? "" : "#f8fafc"; }
          renderAdmDisplay();
        }
      });
    });

    box.querySelectorAll(".adm-del-news").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        const origIdx = (STORE.news || []).findIndex(n => n && n.id === btn.dataset.id);
        const removedNews = origIdx >= 0 ? STORE.news[origIdx] : null;
        const removedPhotos = (STORE.gallery && Array.isArray(STORE.gallery.photos))
          ? STORE.gallery.photos.filter(p => p && p.sourceNewsId === btn.dataset.id)
          : [];
        STORE.news = (STORE.news || []).filter(n => n.id !== btn.dataset.id);
        if (STORE.gallery && Array.isArray(STORE.gallery.photos)) {
          STORE.gallery.photos = STORE.gallery.photos.filter(p => !p || p.sourceNewsId !== btn.dataset.id);
        }
        saveStore(false, ["news", "gallery"]);
        renderAdmNews();
        if (removedNews) {
          registerAdminUndo(pickLang(removedNews.title, lang) || removedNews.id, () => {
            STORE.news = STORE.news || [];
            STORE.news.splice(Math.min(origIdx, STORE.news.length), 0, removedNews);
            if (removedPhotos.length) {
              STORE.gallery = STORE.gallery || { photos: [], videos: [] };
              STORE.gallery.photos = [...removedPhotos, ...(STORE.gallery.photos || [])];
            }
            saveStore(false, ["news", "gallery"]);
            renderAdmNews();
          });
        }
      });
    });
  }

  // ---- TAB 2: NEWS TICKER (Edit + Duration + Auto-Translate across ALL 9 languages) ----
  let editingTickerId = null;

  function renderAdmTicker() {
    const box = document.getElementById("adm-ticker");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.ticker = STORE.ticker || [];
    const editTk = editingTickerId ? STORE.ticker.find(t => t.id === editingTickerId) : null;

    const TK_IMP_I18N = {
      nb: {
        checkbox: "🚨 Viktig kunngjøring (rød vanlig tekst med blinkende effekt)",
        badge: "🚨 Viktig",
        toggleTitle: "Bytt mellom viktig (blinkende rød) og vanlig"
      },
      en: {
        checkbox: "🚨 Important News (regular red text with blinking attention effect)",
        badge: "🚨 Important",
        toggleTitle: "Toggle Important (blinking red) / Normal"
      },
      ar: {
        checkbox: "🚨 خبر هام (خط عادي باللون الأحمر ويظهر بشكل متقطع كالغماز للفت الانتباه)",
        badge: "🚨 خبر هام",
        toggleTitle: "تبديل خبر هام (أحمر متقطع) / عادي"
      },
      ur: {
        checkbox: "🚨 اہم خبر (عام سرخ اور جھلملاتا متن)",
        badge: "🚨 اہم خبر",
        toggleTitle: "اہم (سرخ جھلملاتا) / عام تبدیل کریں"
      },
      fa: {
        checkbox: "🚨 خبر مهم (متن سرخ برجسته و چشمک‌زن)",
        badge: "🚨 خبر مهم",
        toggleTitle: "تغییر وضعیت مهم / عادی"
      },
      ps: {
        checkbox: "🚨 مهم خبر (سور ځلیدونکی متن)",
        badge: "🚨 مهم خبر",
        toggleTitle: "د مهم / عادي حالت بدلول"
      },
      so: {
        checkbox: "🚨 War muhiim ah (guduud caadi ah oo libiqsanaya)",
        badge: "🚨 Muhiim",
        toggleTitle: "U beddel muhiim / caadi"
      },
      tr: {
        checkbox: "🚨 Önemli Duyuru (normal kırmızı, yanıp sönen dikkat çekici metin)",
        badge: "🚨 Önemli",
        toggleTitle: "Önemli (yanıp sönen kırmızı) / Normal değiştir"
      },
      ku: {
        checkbox: "🚨 Nûçeya Girîng (sor a asayî û bi çirûskê)",
        badge: "🚨 Girîng",
        toggleTitle: "Girîng / Asayî biguherîne"
      }
    };
    const tkImp = TK_IMP_I18N[lang] || TK_IMP_I18N.nb;

    const rows = STORE.ticker.map(tk => `
      <tr style="${tk.important ? "background:#fff5f5;" : ""}">
        <td style="white-space:normal;min-width:220px;">
          ${tk.important ? `<span style="display:inline-block;background:#dc2626;color:#fff;font-size:0.72rem;font-weight:800;padding:2px 7px;border-radius:99px;margin-inline-end:6px;">${escapeHtml(tkImp.badge)}</span>` : ""}
          <span style="${tk.important ? "color:#c81e1e;font-weight:400;" : ""}">${escapeHtml(pickLang(tk.text, lang))}</span>
        </td>
        <td>${escapeHtml(tk.startDate || "—")} → ${escapeHtml(tk.endDate || "—")}</td>
        <td style="text-align:center;">${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-tk-chk" data-id="${tk.id}" ${tk.active ? "checked" : ""} title="👁️" />` : (tk.active ? "✅" : "⏸️")}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn ${tk.important ? "btn-danger" : "btn-outline"} btn-sm adm-imp-tk" data-id="${tk.id}" title="${escapeHtml(tkImp.toggleTitle)}">🚨</button>
          <button type="button" class="btn btn-outline btn-sm adm-edit-tk" data-id="${tk.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-outline btn-sm adm-toggle-tk" data-id="${tk.id}">${tk.active ? "⏸️" : "▶️"}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-tk" data-id="${tk.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const langFields = LANGS.map(l => {
      const val = editTk ? ((editTk.text && editTk.text[l]) || "") : "";
      return `
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblTickerText"))} (${l.toUpperCase()})</label>
          <input type="text" class="form-control adm-tk-txt" data-lang="${l}" value="${escapeHtml(val)}" />
        </div>`;
    }).join("");

    const TK_BTN_I18N = {
      nb: { saveEdit: "💾 Lagre endring i stripe", cancel: "Avbryt / Ny" },
      en: { saveEdit: "💾 Save Ticker Changes", cancel: "Cancel / New" },
      ar: { saveEdit: "💾 حفظ تعديل الخبر في الشريط", cancel: "إلغاء التعديل / خبر جديد" },
      ur: { saveEdit: "💾 ٹکر تبدیلی محفوظ کریں", cancel: "منسوخ / نیا" },
      fa: { saveEdit: "💾 ذخیره ویرایش نوار اخبار", cancel: "انصراف / جدید" },
      ps: { saveEdit: "💾 د خبرونو پټۍ بدلون ثبتول", cancel: "لغوه / نوی" },
      so: { saveEdit: "💾 Kaydi isbeddelka", cancel: "Jooji / Cusub" },
      tr: { saveEdit: "💾 Bant Değişikliğini Kaydet", cancel: "İptal / Yeni" },
      ku: { saveEdit: "💾 Guhertinê tomar bike", cancel: "Betal / Nû" }
    };
    const tkBtn = TK_BTN_I18N[lang] || TK_BTN_I18N.nb;
    const saveLbl = editTk ? tkBtn.saveEdit : tMain("btnSave");
    const cancelLbl = tkBtn.cancel;

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(tAdm("tickerHead"))}${editTk ? ` — ✏️ ${escapeHtml(pickLang(editTk.text, lang))}` : ""}</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold btn-sm" id="adm-tk-autotrans">${escapeHtml(tAdm("autoTransBtn"))}</button>
          ${editTk ? `<button type="button" class="btn btn-outline btn-sm" id="adm-tk-cancel">${escapeHtml(cancelLbl)}</button>` : ""}
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblStartDate"))}</label>
          <input type="date" id="adm-tk-start" class="form-control" value="${escapeHtml((editTk && editTk.startDate) || getHarstadTodayISO())}" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblEndDate"))}</label>
          <input type="date" id="adm-tk-end" class="form-control" value="${escapeHtml((editTk && editTk.endDate) || "2027-12-31")}" />
        </div>
      </div>
      <label style="display:flex;align-items:center;gap:9px;font-size:0.88rem;font-weight:800;color:#b91c1c;background:#fef2f2;border:1.5px solid #fecaca;border-radius:10px;padding:9px 12px;margin-bottom:12px;cursor:pointer;">
        <input type="checkbox" id="adm-tk-important" ${editTk && editTk.important ? "checked" : ""} style="width:17px;height:17px;accent-color:#dc2626;" />
        <span>${escapeHtml(tkImp.checkbox)}</span>
      </label>
      <div class="form-grid-2">${langFields}</div>
      <div id="adm-tk-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-primary" id="adm-tk-add">${escapeHtml(saveLbl)}</button>

      <div class="table-responsive" style="margin-top:16px;">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(tAdm("lblTickerText"))}</th><th>${escapeHtml(tAdm("lblStartDate"))} / ${escapeHtml(tAdm("lblEndDate"))}</th><th>${escapeHtml(tAdm("lblActive"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    const cancelBtn = document.getElementById("adm-tk-cancel");
    if (cancelBtn) cancelBtn.addEventListener("click", () => {
      editingTickerId = null;
      renderAdmTicker();
    });

    const origTkText = {};
    LANGS.forEach(l => {
      origTkText[l] = editTk ? String((editTk.text && editTk.text[l]) || "").trim() : "";
    });

    const autoBtn = document.getElementById("adm-tk-autotrans");
    if (autoBtn) autoBtn.addEventListener("click", async () => {
      const src = box.querySelector(`.adm-tk-txt[data-lang="${lang}"]`).value.trim();
      if (!src) return;
      const st = document.getElementById("adm-tk-status");
      resetTranslateReport();
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
      const tr = await autoTranslateToAllLangs(src, lang);
      LANGS.forEach(l => {
        if (l === lang) return;
        const inp = box.querySelector(`.adm-tk-txt[data-lang="${l}"]`);
        if (inp) inp.value = tr[l];
      });
      const warn = formatTranslateWarning(lang);
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.textContent = warn || tAdm("transDone");
      }
    });

    const addBtn = document.getElementById("adm-tk-add");
    if (addBtn) addBtn.addEventListener("click", async () => {
      const curVal = box.querySelector(`.adm-tk-txt[data-lang="${lang}"]`).value.trim();
      const srcLang = curVal ? lang : (LANGS.find(l => box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim()) || lang);
      const srcVal = box.querySelector(`.adm-tk-txt[data-lang="${srcLang}"]`).value.trim();
      if (!srcVal) return;

      const srcChanged = !!editTk && srcVal !== origTkText[srcLang];
      const anyEmpty = LANGS.some(l => l !== srcLang && !box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim());

      resetTranslateReport();
      const stPre = document.getElementById("adm-tk-status");
      if ((srcChanged || anyEmpty) && stPre) {
        stPre.className = "alert-box alert-info";
        stPre.style.display = "block";
        stPre.textContent = tAdm("translating");
      }

      const autoMap = (srcChanged || anyEmpty) ? await autoTranslateToAllLangs(srcVal, srcLang) : null;
      const textObj = {};
      LANGS.forEach(l => {
        const v = box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim();
        if (l === srcLang) {
          textObj[l] = srcVal;
        } else {
          const manEdited = !!editTk && v && v !== origTkText[l];
          textObj[l] = manEdited ? v : ((srcChanged || !v) && autoMap ? autoMap[l] : (v || srcVal));
        }
      });

      const warn = formatTranslateWarning(lang);
      const startDate = document.getElementById("adm-tk-start").value;
      const endDate = document.getElementById("adm-tk-end").value;
      const important = !!(document.getElementById("adm-tk-important") && document.getElementById("adm-tk-important").checked);

      if (editingTickerId) {
        const idx = STORE.ticker.findIndex(t => t.id === editingTickerId);
        if (idx >= 0) {
          STORE.ticker[idx] = { ...STORE.ticker[idx], startDate, endDate, important, text: textObj };
        }
        editingTickerId = null;
      } else {
        STORE.ticker.unshift({
          id: "tk_" + Date.now(),
          active: true,
          important,
          startDate,
          endDate,
          text: textObj
        });
      }
      saveStore(false, ["ticker"]);
      renderAdmTicker();
      const st = document.getElementById("adm-tk-status");
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = warn || ("✅ " + tAdm("savedOk"));
      }
    });

    box.querySelectorAll(".adm-imp-tk").forEach(b => b.addEventListener("click", () => {
      const item = STORE.ticker.find(t => t.id === b.dataset.id);
      if (item) { item.important = !item.important; logAdminAction("ticker_important", item.id); saveStore(false, ["ticker"]); notifyQuickSaved(); renderAdmTicker(); }
    }));

    box.querySelectorAll(".adm-edit-tk").forEach(b => b.addEventListener("click", () => {
      editingTickerId = b.dataset.id;
      renderAdmTicker();
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-vis-tk-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const item = STORE.ticker.find(t => t.id === chk.dataset.id);
      if (item) { item.active = chk.checked; logAdminAction("ticker_vis", item.id); saveStore(false, ["ticker"]); notifyQuickSaved(); renderAdmTicker(); renderAdmDisplay(); }
    }));

    box.querySelectorAll(".adm-toggle-tk").forEach(b => b.addEventListener("click", () => {
      const item = STORE.ticker.find(t => t.id === b.dataset.id);
      if (item) { item.active = !item.active; logAdminAction("ticker_toggle", item.id); saveStore(false, ["ticker"]); notifyQuickSaved(); renderAdmTicker(); }
    }));

    box.querySelectorAll(".adm-del-tk").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.ticker || []).findIndex(t => t && t.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.ticker[origIdx] : null;
      if (editingTickerId === b.dataset.id) editingTickerId = null;
      STORE.ticker = (STORE.ticker || []).filter(t => t.id !== b.dataset.id);
      logAdminAction("ticker_delete", b.dataset.id);
      saveStore(false, ["ticker"]);
      notifyQuickSaved();
      renderAdmTicker();
      if (removed) {
        registerAdminUndo(pickLang(removed.text, lang) || removed.id, () => {
          STORE.ticker = STORE.ticker || [];
          STORE.ticker.splice(Math.min(origIdx, STORE.ticker.length), 0, removed);
          saveStore(false, ["ticker"]); renderAdmTicker();
        });
      }
    }));
  }

  // ---- TAB 3: QURAN SCHOOL & KNIGHT OF THE MONTH ("فارس الشهر") + ARCHIVE EDIT/DELETE ----
  let editingKnightArchiveIdx = null;

  function renderAdmQuran() {
    const box = document.getElementById("adm-quran");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    const qs = STORE.quranSchool;
    qs.knightArchive = Array.isArray(qs.knightArchive) ? qs.knightArchive : [];
    const kn = qs.knight || {};

    const QS_ADM_I18N = {
      nb: { nameNote: "Barnets navn (beholdes nøyaktig slik det skrives, uten oversettelse)", archHead: "🏅 Arkiv – Tidligere månedens riddere", editArchHead: "✏️ Rediger arkivert ridder", cancel: "Avbryt", saveArch: "💾 Lagre endring", emptyArch: "Ingen arkiverte riddere ennå." },
      en: { nameNote: "Child's Name (kept verbatim as typed, without translation)", archHead: "🏅 Archive – Previous Knights of the Month", editArchHead: "✏️ Edit Archived Knight", cancel: "Cancel", saveArch: "💾 Save Changes", emptyArch: "No archived knights yet." },
      ar: { nameNote: "اسم الطفل (يُحفظ كما يُكتب بالعربية أو اللاتينية دون ترجمة)", archHead: "🏅 أرشيف فرسان الشهر السابقين", editArchHead: "✏️ تعديل بيانات فارس في الأرشيف", cancel: "إلغاء", saveArch: "💾 حفظ تعديل الأرشيف", emptyArch: "لا يوجد عناصر في أرشيف فرسان الشهر حالياً." },
      ur: { nameNote: "بچے کا نام (بغیر ترجمے کے ہو بہو محفوظ ہوگا)", archHead: "🏅 گزشتہ مہینوں کے ستاروں کا آرکائیو", editArchHead: "✏️ آرکائیو ریکارڈ میں ترمیم", cancel: "منسوخ", saveArch: "💾 تبدیلی محفوظ کریں", emptyArch: "ابھی کوئی آرکائیو ریکارڈ نہیں ہے۔" },
      fa: { nameNote: "نام کودک (دقیقاً بدون ترجمه ذخیره می‌شود)", archHead: "🏅 آرشیف شاگردان ممتاز ماه‌های گذشته", editArchHead: "✏️ ویرایش رکورد آرشیف", cancel: "انصراف", saveArch: "💾 ذخیره تغییرات", emptyArch: "هنوز رکوردی در آرشیف ثبت نشده است." },
      ps: { nameNote: "د ماشوم نوم (بې له ژباړې دقیقاً ثبتېږي)", archHead: "🏅 د تېرو میاشتو د غوره زده‌کوونکو آرشیف", editArchHead: "✏️ د آرشیف ریکارډ سمول", cancel: "لغوه", saveArch: "💾 بدلونونه ثبتول", emptyArch: "تر اوسه په آرشیف کې کوم ریکارډ نشته." },
      so: { nameNote: "Magaca ilmaha (sida loo qoray ayaa loo hayaa, tarjumaad la'aan)", archHead: "🏅 Kaydka – Geesiyaashii bilihii hore", editArchHead: "✏️ Wax ka beddel kaydka", cancel: "Jooji", saveArch: "💾 Kaydi isbeddelka", emptyArch: "Weli wax kayd ah kuma jiraan." },
      tr: { nameNote: "Öğrencinin Adı (çevrilmeden yazıldığı gibi korunur)", archHead: "🏅 Arşiv – Önceki Ayın Örnek Öğrencileri", editArchHead: "✏️ Arşiv Kaydını Düzenle", cancel: "İptal", saveArch: "💾 Değişikliği Kaydet", emptyArch: "Henüz arşiv kaydı yok." },
      ku: { nameNote: "Navê zarokî (bê wergerandin wek hatiye nivîsandin tê parastin)", archHead: "🏅 Arşîv – Xwendekarên Mehên Berê", editArchHead: "✏️ Tomara Arşîvê Biguherîne", cancel: "Betal", saveArch: "💾 Guhertinê tomar bike", emptyArch: "Hêj tomareke arşîvê tune ye." }
    };
    const QSL = QS_ADM_I18N[lang] || QS_ADM_I18N.nb;
    const nameNote = QSL.nameNote;
    const archHead = `${QSL.archHead} (${qs.knightArchive.length})`;
    const editArchHead = QSL.editArchHead;

    const editingArchItem = (editingKnightArchiveIdx !== null && qs.knightArchive[editingKnightArchiveIdx])
      ? qs.knightArchive[editingKnightArchiveIdx]
      : null;

    const archiveRows = qs.knightArchive.map((a, idx) => `
      <tr>
        <td><strong dir="auto">${escapeHtml(typeof a.name === "object" ? (a.name.ar || pickLang(a.name, lang)) : (a.name || ""))}</strong></td>
        <td>${escapeHtml(pickLang(a.month, lang))}</td>
        <td style="white-space:normal;min-width:200px;">${escapeHtml(pickLang(a.message, lang))}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-kn-arch" data-idx="${idx}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-kn-arch" data-idx="${idx}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const archEditFormHtml = editingArchItem ? `
      <div style="border:1.5px solid var(--gold);border-radius:12px;padding:12px;margin:12px 0;background:#fdfaf3;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="color:var(--andalus-deep);">${escapeHtml(editArchHead)}</strong>
          <button type="button" class="btn btn-outline btn-sm" id="adm-kn-arch-cancel">${escapeHtml(QSL.cancel)}</button>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(nameNote)}</label>
            <input type="text" id="adm-kn-arch-name" class="form-control" dir="auto" value="${escapeHtml(typeof editingArchItem.name === "object" ? (editingArchItem.name.ar || pickLang(editingArchItem.name, lang)) : (editingArchItem.name || ""))}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblMonth"))} (${lang.toUpperCase()})</label>
            <input type="text" id="adm-kn-arch-month" class="form-control" value="${escapeHtml(pickLang(editingArchItem.month, lang))}" />
          </div>
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblEncouragement"))} (${lang.toUpperCase()})</label>
          <textarea rows="2" id="adm-kn-arch-msg" class="form-control">${escapeHtml(pickLang(editingArchItem.message, lang))}</textarea>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="adm-kn-arch-save">${escapeHtml(QSL.saveArch)}</button>
      </div>
    ` : "";

    const visQs = STORE.visibility = mergeVisibility(STORE.visibility);
    const syl = (qs && qs.weeklySyllabus) || { enabled: true, surahNum: 78, page: 582, title: {}, note: {} };
    const QS_VIS_9 = {
      nb: { head: "👁️ Visning i Koranskole-vinduet", kn: "🏆 Månedens helt", ar: "🏅 Helt-arkiv", sc: "🕒 Timeplan-bånd", sy: "📖 Ukens pensum", syHead: "📖 Ukens pensum i Koranskolen (åpner Koranen med lyd)", sySurah: "Surah-nr (1–114)", syPage: "Side i Mushaf (1–604)", syTitle: "Tittel på ukens lekse", syNote: "Kort melding til foreldre/elever", sySave: "💾 Lagre ukens pensum (9 språk)" },
      en: { head: "👁️ Quran School Display Controls", kn: "🏆 Knight of the Month", ar: "🏅 Knights Archive", sc: "🕒 Schedule Banner", sy: "📖 Weekly Syllabus", syHead: "📖 Weekly Quran School Assignment (Opens Mushaf with Audio)", sySurah: "Surah # (1–114)", syPage: "Mushaf Page (1–604)", syTitle: "Assignment Title", syNote: "Short note for students/parents", sySave: "💾 Save Weekly Syllabus (9 langs)" },
      ar: { head: "👁️ التحكم في ظهور عناصر مدرسة القرآن", kn: "🏆 بطاقة «فارس الشهر»", ar: "🏅 أرشيف الفرسان", sc: "🕒 شريط المواعيد", sy: "📖 مقرر الأسبوع", syHead: "📖 مقرر الأسبوع لطلاب مدرسة القرآن (يفتح المصحف مباشرةً بالصوت)", sySurah: "رقم السورة (1–114)", syPage: "رقم الصفحة في المصحف (1–604)", syTitle: "عنوان المقرر / الواجب الأسبوعي", syNote: "ملاحظة قصيرة للطلاب وأولياء الأمور", sySave: "💾 حفظ مقرر الأسبوع (9 لغات)" },
      so: { head: "👁️ Muuqashada Dugsiga Quraanka", kn: "🏆 Geesiga Bisha", ar: "🏅 Kaydka Geesiyaasha", sc: "🕒 Jadwalka Waqtiga", sy: "📖 Casharka Usbuuca", syHead: "📖 Casharka Usbuuca (Wuxuu furaa Quraanka cod leh)", sySurah: "Lambarka Suuradda (1–114)", syPage: "Bogga (1–604)", syTitle: "Cinwaanka Casharka", syNote: "Fariin gaaban", sySave: "💾 Kaydi Casharka (9 luqadood)" },
      tr: { head: "👁️ Kur'an Okulu Görünüm Kontrolü", kn: "🏆 Ayın Kahramanı", ar: "🏅 Kahramanlar Arşivi", sc: "🕒 Ders Saatleri", sy: "📖 Haftalık Ödev", syHead: "📖 Haftalık Kur'an Okulu Ödevi (Mushafı sesli açar)", sySurah: "Sure No (1–114)", syPage: "Sayfa No (1–604)", syTitle: "Ödev Başlığı", syNote: "Öğrenci/veli notu", sySave: "💾 Haftalık Ödevi Kaydet (9 dil)" },
      ku: { head: "👁️ Kontrola Xuyabûna Dibistana Quranê", kn: "🏆 Xwendekarê Mehê", ar: "🏅 Arşîv", sc: "🕒 Bername", sy: "📖 Dersa Hefteyê", syHead: "📖 Dersa Hefteyê ya Dibistana Quranê", sySurah: "Hej. Sûreyê (1–114)", syPage: "Rûpel (1–604)", syTitle: "Sernavê Dersê", syNote: "Têbînî", sySave: "💾 Dersa Hefteyê Tomar bike" },
      ur: { head: "👁️ قرآن اسکول ڈسپلے کنٹرول", kn: "🏆 ماہ کا ستارہ", ar: "🏅 سابقہ آرکائیو", sc: "🕒 اوقات کی پٹی", sy: "📖 ہفتہ وار سبق", syHead: "📖 قرآن اسکول کا ہفتہ وار سبق (مصحف تلاوت کے ساتھ کھولتا ہے)", sySurah: "سورت نمبر (1–114)", syPage: "مصحف صفحہ (1–604)", syTitle: "سبق کا عنوان", syNote: "طلبہ/والدین کے لیے مختصر نوٹ", sySave: "💾 ہفتہ وار سبق محفوظ کریں" },
      fa: { head: "👁️ کنترل نمایش مکتب قرآن", kn: "🏆 قهرمان ماه", ar: "🏅 آرشیو قهرمانان", sc: "🕒 نوار زمان‌بندی", sy: "📖 درس هفته", syHead: "📖 درس هفته مکتب قرآن (مصحف را با تلاوت باز می‌کند)", sySurah: "شماره سوره (۱–۱۱۴)", syPage: "صفحه مصحف (۱–۶۰۴)", syTitle: "عنوان درس هفته", syNote: "یادداشت کوتاه", sySave: "💾 ذخیره درس هفته (۹ زبان)" },
      ps: { head: "👁️ د قرآن مدرسې د ښکارېدو کنټرول", kn: "🏆 د میاشتې اتل", ar: "🏅 د اتلانو آرشیف", sc: "🕒 د مهالوېش پټۍ", sy: "📖 د اونۍ درس", syHead: "📖 د قرآن مدرسې د اونۍ درس (مصحف له تلاوت سره خلاصوي)", sySurah: "د سورت شمېره (۱–۱۱۴)", syPage: "د مصحف مخ (۱–۶۰۴)", syTitle: "د درس سرلیک", syNote: "لنډ یادښت", sySave: "💾 د اونۍ درس ثبت کړئ" }
    };
    const QV = QS_VIS_9[lang] || QS_VIS_9.nb;
    const qsVisBarHtml = hasPermission("adm-display") ? `
      <div class="adm-inline-vis-bar">
        <strong>${escapeHtml(QV.head)}:</strong>
        <label><input type="checkbox" id="adm-qs-vis-knight" ${visQs.quranKnight !== false ? "checked" : ""} /> <span>${escapeHtml(QV.kn)}</span></label>
        <label><input type="checkbox" id="adm-qs-vis-arch" ${visQs.quranKnightArchive !== false ? "checked" : ""} /> <span>${escapeHtml(QV.ar)}</span></label>
        <label><input type="checkbox" id="adm-qs-vis-sched" ${visQs.quranSchedule !== false ? "checked" : ""} /> <span>${escapeHtml(QV.sc)}</span></label>
        <label><input type="checkbox" id="adm-qs-vis-syl" ${visQs.quranSyllabus !== false ? "checked" : ""} /> <span>${escapeHtml(QV.sy)}</span></label>
      </div>` : "";

    box.innerHTML = `
      ${qsVisBarHtml}
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("knightHead"))}</h4>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(nameNote)}</label>
          <input type="text" id="adm-kn-name" class="form-control" dir="auto" value="${escapeHtml(typeof kn.name === "object" ? (kn.name.ar || pickLang(kn.name, lang)) : (kn.name || ""))}" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblMonth"))} (${lang.toUpperCase()})</label>
          <input type="text" id="adm-kn-month" class="form-control" value="${escapeHtml(pickLang(kn.month, lang))}" />
        </div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblPhoto"))}</label>
        <input type="file" id="adm-kn-photo" accept="image/*" class="form-control" />
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblEncouragement"))} (${lang.toUpperCase()})</label>
        <textarea rows="3" id="adm-kn-msg" class="form-control">${escapeHtml(pickLang(kn.message, lang))}</textarea>
      </div>
      <div id="adm-kn-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-gold" id="adm-kn-save">${escapeHtml(tAdm("btnArchiveKnight"))}</button>

      <hr style="margin:20px 0;border:none;border-top:1px solid var(--border);" />
      <h4 style="margin:0 0 8px;color:var(--andalus-deep);">${escapeHtml(archHead)}</h4>
      ${archEditFormHtml}
      ${qs.knightArchive.length ? `
        <div class="table-responsive" style="margin-bottom:16px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>${escapeHtml(tAdm("lblStudentName"))}</th>
                <th>${escapeHtml(tAdm("lblMonth"))}</th>
                <th>${escapeHtml(tAdm("lblEncouragement"))}</th>
                <th>${escapeHtml(tAdm("colActions"))}</th>
              </tr>
            </thead>
            <tbody>${archiveRows}</tbody>
          </table>
        </div>
      ` : `<p style="font-size:0.86rem;color:var(--ink-muted);">${escapeHtml(QSL.emptyArch)}</p>`}

      <hr style="margin:20px 0;border:none;border-top:1px solid var(--border);" />
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("quranInfoHead"))}</h4>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblSchedule"))} (${lang.toUpperCase()})</label>
        <input type="text" id="adm-qs-sched" class="form-control" value="${escapeHtml(pickLang(qs.schedule, lang))}" />
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblBody"))} (${lang.toUpperCase()})</label>
        <textarea rows="3" id="adm-qs-desc" class="form-control">${escapeHtml(pickLang(qs.description, lang))}</textarea>
      </div>
      <button type="button" class="btn btn-primary" id="adm-qs-save">${escapeHtml(tMain("btnSave"))}</button>

      <hr style="margin:20px 0;border:none;border-top:1px solid var(--border);" />
      <div style="border:1.5px solid #c99738;border-radius:12px;padding:12px;background:#fffdf5;">
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(QV.syHead)}</h4>
        <div class="form-grid-2">
          <div class="form-group"><label>${escapeHtml(QV.syTitle)} (${lang.toUpperCase()})</label><input type="text" id="adm-qs-syl-title" class="form-control" value="${escapeHtml(pickLang(syl.title, lang))}" placeholder="سورة النبأ (آيات 1–20)" /></div>
          <div class="form-group"><label>${escapeHtml(QV.syNote)} (${lang.toUpperCase()})</label><input type="text" id="adm-qs-syl-note" class="form-control" value="${escapeHtml(pickLang(syl.note, lang))}" /></div>
          <div class="form-group"><label>${escapeHtml(QV.sySurah)}</label><input type="number" id="adm-qs-syl-surah" class="form-control" min="1" max="114" value="${Number(syl.surahNum || 78)}" dir="ltr" /></div>
          <div class="form-group"><label>${escapeHtml(QV.syPage)}</label><input type="number" id="adm-qs-syl-page" class="form-control" min="1" max="604" value="${Number(syl.page || 582)}" dir="ltr" /></div>
        </div>
        <button type="button" class="btn btn-gold btn-sm" id="adm-qs-syl-save">${escapeHtml(QV.sySave)}</button>
      </div>
    `;

    const bindQsVis = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", () => {
        STORE.visibility = mergeVisibility(STORE.visibility);
        STORE.visibility[key] = el.checked;
        logAdminAction("quran_vis", `${key}=${el.checked}`);
        saveStore(false, ["visibility"]);
        notifyQuickSaved();
        if (hasPermission("adm-display")) renderAdmDisplay();
      });
    };
    bindQsVis("adm-qs-vis-knight", "quranKnight");
    bindQsVis("adm-qs-vis-arch", "quranKnightArchive");
    bindQsVis("adm-qs-vis-sched", "quranSchedule");
    bindQsVis("adm-qs-vis-syl", "quranSyllabus");

    const sylSaveBtn = document.getElementById("adm-qs-syl-save");
    if (sylSaveBtn) sylSaveBtn.addEventListener("click", async () => {
      const sTitle = (document.getElementById("adm-qs-syl-title").value || "").trim();
      const sNote = (document.getElementById("adm-qs-syl-note").value || "").trim();
      const sNum = Math.max(1, Math.min(114, parseInt(document.getElementById("adm-qs-syl-surah").value, 10) || 78));
      const sPage = Math.max(1, Math.min(604, parseInt(document.getElementById("adm-qs-syl-page").value, 10) || 582));
      resetTranslateReport();
      const [trT, trN] = await Promise.all([
        sTitle ? autoTranslateToAllLangs(sTitle, lang) : Promise.resolve({}),
        sNote ? autoTranslateToAllLangs(sNote, lang) : Promise.resolve({})
      ]);
      qs.weeklySyllabus = { enabled: true, surahNum: sNum, page: sPage, title: trT, note: trN };
      logAdminAction("quran_syllabus_save", `Surah ${sNum} p.${sPage}`);
      saveStore(false, ["quranSchool"]);
      notifyQuickSaved();
      renderAdmQuran();
    });

    let pendingKnightPhoto = kn.photo || "images/activity-school.jpg";
    const phInput = document.getElementById("adm-kn-photo");
    if (phInput) phInput.addEventListener("change", (e) => {
      if (e.target.files[0]) {
        const r = new FileReader();
        r.onload = (ev) => {
          const im = new Image();
          im.onload = () => {
            const maxS = 420;
            const sc = Math.min(1, maxS / Math.max(im.width, im.height));
            const c = document.createElement("canvas");
            c.width = Math.round(im.width * sc);
            c.height = Math.round(im.height * sc);
            c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
            const wp = c.toDataURL("image/webp", 0.80); pendingKnightPhoto = (wp && wp.startsWith("data:image/webp")) ? wp : c.toDataURL("image/jpeg", 0.78);
          };
          im.src = ev.target.result;
        };
        r.readAsDataURL(e.target.files[0]);
      }
    });

    document.getElementById("adm-kn-save").addEventListener("click", async () => {
      const newName = document.getElementById("adm-kn-name").value.trim();
      const newMonth = document.getElementById("adm-kn-month").value.trim();
      const newMsg = document.getElementById("adm-kn-msg").value.trim();
      if (!newName) return;

      const prevNameStr = typeof kn.name === "object" ? (kn.name.ar || pickLang(kn.name, lang)) : (kn.name || "");
      if (prevNameStr && prevNameStr !== newName) {
        qs.knightArchive = qs.knightArchive || [];
        qs.knightArchive.unshift({ name: prevNameStr, month: kn.month, message: kn.message });
      }
      resetTranslateReport();
      const [trMonth, trMsg] = await Promise.all([
        autoTranslateToAllLangs(newMonth, lang),
        autoTranslateToAllLangs(newMsg, lang)
      ]);
      const knWarn = formatTranslateWarning(lang);
      // Keep child's name verbatim as typed (no translation)
      qs.knight = { name: newName, month: trMonth, message: trMsg, photo: pendingKnightPhoto };
      saveStore(false, ["quranSchool"]);
      renderAdmQuran();
      const st = document.getElementById("adm-kn-status");
      if (st) {
        st.className = knWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = knWarn || ("✅ " + tAdm("savedOk"));
      }
    });

    box.querySelectorAll(".adm-edit-kn-arch").forEach(btn => {
      btn.addEventListener("click", () => {
        editingKnightArchiveIdx = Number(btn.dataset.idx);
        renderAdmQuran();
      });
    });

    box.querySelectorAll(".adm-del-kn-arch").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        const idx = Number(btn.dataset.idx);
        qs.knightArchive.splice(idx, 1);
        if (editingKnightArchiveIdx === idx) editingKnightArchiveIdx = null;
        saveStore(false, ["quranSchool"]);
        renderAdmQuran();
      });
    });

    const cancelArchBtn = document.getElementById("adm-kn-arch-cancel");
    if (cancelArchBtn) {
      cancelArchBtn.addEventListener("click", () => {
        editingKnightArchiveIdx = null;
        renderAdmQuran();
      });
    }

    const saveArchBtn = document.getElementById("adm-kn-arch-save");
    if (saveArchBtn && editingKnightArchiveIdx !== null) {
      saveArchBtn.addEventListener("click", async () => {
        const aName = document.getElementById("adm-kn-arch-name").value.trim();
        const aMonth = document.getElementById("adm-kn-arch-month").value.trim();
        const aMsg = document.getElementById("adm-kn-arch-msg").value.trim();
        if (!aName) return;
        const prev = qs.knightArchive[editingKnightArchiveIdx] || {};
        const [trM, trMsg] = await Promise.all([
          autoTranslateToAllLangs(aMonth, lang),
          autoTranslateToAllLangs(aMsg, lang)
        ]);
        qs.knightArchive[editingKnightArchiveIdx] = {
          ...prev,
          name: aName,
          month: { ...(typeof prev.month === "object" ? prev.month : {}), ...trM, [lang]: aMonth },
          message: { ...(typeof prev.message === "object" ? prev.message : {}), ...trMsg, [lang]: aMsg }
        };
        editingKnightArchiveIdx = null;
        saveStore(false, ["quranSchool"]);
        renderAdmQuran();
        const st = document.getElementById("adm-kn-status");
        if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
      });
    }

    document.getElementById("adm-qs-save").addEventListener("click", async () => {
      const sc = document.getElementById("adm-qs-sched").value.trim();
      const dc = document.getElementById("adm-qs-desc").value.trim();
      resetTranslateReport();
      qs.schedule = await autoTranslateToAllLangs(sc, lang);
      qs.description = await autoTranslateToAllLangs(dc, lang);
      const qsWarn = formatTranslateWarning(lang);
      saveStore(false, ["quranSchool"]);
      alert(qsWarn || tAdm("savedOk"));
    });
  }

  // ---- TAB 4: PHOTO (6 CATEGORIES + WATERMARK) & VIDEO GALLERY ----
  const ADM_GAL_UI = {
    nb: {
      toggleVis: "Vis eller skjul i offentlig galleri",
      restoreBtn: "Gjenopprett standardbilder og synk nyhetsbilder",
      restoredOk: "Bildealbumet er oppdatert og synkronisert ({n} bilder).",
      delLabel: "Slett bilde"
    },
    en: {
      toggleVis: "Show or hide in public gallery",
      restoreBtn: "Restore default photos & sync news photos",
      restoredOk: "Photo album restored and synced ({n} photos).",
      delLabel: "Delete photo"
    },
    ar: {
      toggleVis: "إظهار أو إخفاء في الألبوم العام",
      restoreBtn: "استعادة الصور الافتراضية ومزامنة صور الأخبار",
      restoredOk: "تم تحديث ومزامنة ألبوم الصور بنجاح ({n} صورة).",
      delLabel: "حذف الصورة"
    },
    so: {
      toggleVis: "Muuji ama qari gudaha sawirrada dadweynaha",
      restoreBtn: "Soo celi sawirrada caadiga ah & isku xir wararka",
      restoredOk: "Albuumka sawirrada waa la cusboonaysiiyay ({n} sawir).",
      delLabel: "Tirtir sawirka"
    },
    tr: {
      toggleVis: "Genel galeride göster veya gizle",
      restoreBtn: "Varsayılan fotoğrafları geri yükle ve haberleri eşitle",
      restoredOk: "Fotoğraf albümü güncellendi ve eşitlendi ({n} fotoğraf).",
      delLabel: "Fotoğrafı sil"
    },
    ku: {
      toggleVis: "Di galeriya giştî de nîşan bide an veşêre",
      restoreBtn: "Wêneyên bingehîn vegerîne û wêneyên nûçeyan hevrêz bike",
      restoredOk: "Albûma wêneyan hate nûkirin û hevrêzkirin ({n} wêne).",
      delLabel: "Wêneyê jê bibe"
    },
    ur: {
      toggleVis: "عوامی گیلری میں دکھائیں یا چھپائیں",
      restoreBtn: "بنیادی تصاویر بحال کریں اور خبروں کی تصاویر ہم آہنگ کریں",
      restoredOk: "فوٹو البم کامیابی سے اپ ڈیٹ اور ہم آہنگ ہو گیا ({n} تصاویر)۔",
      delLabel: "تصویر حذف کریں"
    },
    fa: {
      toggleVis: "نمایش یا پنهان‌کردن در گالری عمومی",
      restoreBtn: "بازیابی تصاویر پیش‌فرض و همگام‌سازی تصاویر اخبار",
      restoredOk: "آلبوم تصاویر با موفقیت به‌روزرسانی و همگام‌سازی شد ({n} تصویر).",
      delLabel: "حذف تصویر"
    },
    ps: {
      toggleVis: "په عامه ګالري کې ښکاره یا پټ کړئ",
      restoreBtn: "بنسټیز انځورونه بېرته راوړئ او د خبرونو انځورونه همغږي کړئ",
      restoredOk: "د انځورونو البوم تازه او همغږی شو ({n} انځورونه).",
      delLabel: "انځور ړنګ کړئ"
    }
  };

  let editingGalleryPhotoId = null;

  function renderAdmGallery() {
    const box = document.getElementById("adm-gallery");
    if (!box) return;
    const lang = getLang();
    const gL = ADM_GAL_UI[lang] || ADM_GAL_UI.nb;
    STORE.gallery = STORE.gallery || { photos: [], videos: [] };
    STORE.gallery.photos = Array.isArray(STORE.gallery.photos) ? STORE.gallery.photos : [];
    STORE.gallery.videos = Array.isArray(STORE.gallery.videos) ? STORE.gallery.videos : [];

    const galCats = [
      ["eid", tMain("galEid")], ["ramadan", tMain("galRamadan")], ["quran", tMain("galQuran")],
      ["women", tMain("galWomen")], ["general", tMain("galGeneral")], ["social", tMain("galSocial")]
    ];
    const catOpts = galCats.map(([k, lbl]) => `<option value="${k}">${escapeHtml(lbl)}</option>`).join("");

    const GAL_PLUS_9 = {
      nb: { cleanBtn: "🧹 Rydd duplikater & gamle plassholdere", cleanDone: (f, t) => `✅ Galleriet ble ryddet (${f} rettelser, ${t} bilder igjen) og synkronisert!`, autoNews: "📰 Inkluder synlige nyhetsbilder automatisk", linkedHidden: "Skjult nyhet", linkedNews: "Fra nyhet", editHead: "✏️ Rediger bilde i galleriet", btnSaveEd: "💾 Lagre bildeendring", btnCancel: "Avbryt" },
      en: { cleanBtn: "🧹 Clean Duplicates & Old Placeholders", cleanDone: (f, t) => `✅ Gallery cleaned (${f} fixes, ${t} photos kept) & synced!`, autoNews: "📰 Auto-include visible news photos", linkedHidden: "Hidden news", linkedNews: "From news", editHead: "✏️ Edit Gallery Photo", btnSaveEd: "💾 Save Photo Changes", btnCancel: "Cancel" },
      ar: { cleanBtn: "🧹 تنظيف المكرر والصور القديمة ومزامنة الأخبار", cleanDone: (f, t) => `✅ تم تنظيف المعرض بنجاح (${f} إصلاحات، وبقي ${t} صورة منظّمة) ومزامنته سحابياً!`, autoNews: "📰 تضمين صور الأخبار الظاهرة تلقائياً في المعرض", linkedHidden: "خبر مخفي", linkedNews: "من الأخبار", editHead: "✏️ تعديل الصورة والتعليق والتصنيف", btnSaveEd: "💾 حفظ تعديل الصورة", btnCancel: "إلغاء" },
      so: { cleanBtn: "🧹 Nadiifi Nuqullada & Sawirradii Hore", cleanDone: (f, t) => `✅ Waa la nadiifiyay (${f} hagaajin, ${t} sawir)!`, autoNews: "📰 Ku dar sawirrada wararka muuqda", linkedHidden: "War qarsoon", linkedNews: "Ka timid war", editHead: "✏️ Wax ka beddel sawirka", btnSaveEd: "💾 Kaydi sawirka", btnCancel: "Jooji" },
      tr: { cleanBtn: "🧹 Yinelenenleri & Eski Görselleri Temizle", cleanDone: (f, t) => `✅ Galeri temizlendi (${f} düzeltme, ${t} fotoğraf) ve eşitlendi!`, autoNews: "📰 Görünür haber fotoğraflarını otomatik dahil et", linkedHidden: "Gizli haber", linkedNews: "Haberden", editHead: "✏️ Galeri Fotoğrafını Düzenle", btnSaveEd: "💾 Fotoğrafı Kaydet", btnCancel: "İptal" },
      ku: { cleanBtn: "🧹 Dubarekirin û Wêneyên Kevn Paqij bike", cleanDone: (f, t) => `✅ Galerî hat paqijkirin (${f} sererastkirin, ${t} wêne)!`, autoNews: "📰 Wêneyên nûçeyên xuya bixweber tevlî bike", linkedHidden: "Nûçeya veşartî", linkedNews: "Ji nûçeyê", editHead: "✏️ Wêneyê Galeriyê Biguherîne", btnSaveEd: "💾 Guhertinê Tomar bike", btnCancel: "Betal" },
      ur: { cleanBtn: "🧹 ڈپلیکیٹ اور پرانی تصاویر صاف کریں", cleanDone: (f, t) => `✅ گیلری صاف کر دی گئی (${f} اصلاحات، ${t} تصاویر) اور کلاؤڈ پر محفوظ!`, autoNews: "📰 ظاہر خبروں کی تصاویر خودکار شامل کریں", linkedHidden: "مخفی خبر", linkedNews: "خبر سے", editHead: "✏️ تصویر اور کیپشن میں ترمیم کریں", btnSaveEd: "💾 تبدیلی محفوظ کریں", btnCancel: "منسوخ" },
      fa: { cleanBtn: "🧹 پاک‌سازی موارد تکراری و تصاویر قدیمی", cleanDone: (f, t) => `✅ گالری پاک‌سازی شد (${f} اصلاح، ${t} تصویر) و همگام گردید!`, autoNews: "📰 افزودن خودکار تصاویر اخبار فعال", linkedHidden: "خبر مخفی", linkedNews: "از اخبار", editHead: "✏️ ویرایش تصویر گالری", btnSaveEd: "💾 ذخیره تغییر تصویر", btnCancel: "انصراف" },
      ps: { cleanBtn: "🧹 تکراري او زاړه انځورونه پاک کړئ", cleanDone: (f, t) => `✅ ګالري پاکه شوه (${f} سمونې، ${t} انځورونه)!`, autoNews: "📰 د فعالو خبرونو انځورونه اتومات شامل کړئ", linkedHidden: "پټ خبر", linkedNews: "له خبر څخه", editHead: "✏️ د ګالري انځور سمول", btnSaveEd: "💾 بدلون ثبت کړئ", btnCancel: "لغوه" }
    };
    const GP = GAL_PLUS_9[lang] || GAL_PLUS_9.nb;
    const galVis = STORE.visibility = mergeVisibility(STORE.visibility);
    const newsMapGal = new Map((STORE.news || []).filter(Boolean).map(n => [n.id, n]));
    const editP = editingGalleryPhotoId ? (STORE.gallery.photos || []).find(p => p && p.id === editingGalleryPhotoId) : null;
    const photosArr = STORE.gallery.photos || [];

    const photoCards = photosArr.map((p, pIdx) => {
      const cap = pickLang(p.caption, lang) || "Nor Kultursenter Harstad";
      const linkedN = p.sourceNewsId ? newsMapGal.get(p.sourceNewsId) : null;
      const isHiddenByNews = Boolean(p.sourceNewsId && (!linkedN || linkedN.visible === false || linkedN.status === "draft"));
      const srcBadge = p.sourceNewsId
        ? `<span style="font-size:0.7rem;padding:1px 6px;border-radius:99px;font-weight:800;background:${isHiddenByNews ? "#fee2e2" : "#e0f2fe"};color:${isHiddenByNews ? "#991b1b" : "#075985"};">${escapeHtml(isHiddenByNews ? GP.linkedHidden : GP.linkedNews)}</span>`
        : "";
      return `
      <div class="gallery-card" style="${(p.visible === false || isHiddenByNews) ? "opacity:0.58;" : ""}${editingGalleryPhotoId === p.id ? "outline:2px solid var(--gold);" : ""}">
        <div class="gallery-media-wrap">
          <img src="${escapeHtml(safeMediaUrl(p.src, "images/logo-main.png?v=11.15"))}" loading="lazy" width="400" height="260" alt="${escapeHtml(cap)}" />
          ${watermarkImgHtml(p.src, p.cleanWatermark)}
        </div>
        <div class="gallery-caption" style="display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">
              ${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-ph-chk" data-id="${escapeHtml(p.id)}" ${p.visible !== false ? "checked" : ""} title="${escapeHtml(gL.toggleVis)}" aria-label="${escapeHtml(gL.toggleVis)}" />` : ""}
              <span>${escapeHtml(cap)}</span>
              ${srcBadge}
            </span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;">
            <div style="display:inline-flex;gap:4px;">
              <button type="button" class="btn btn-outline btn-sm adm-mv-ph" data-idx="${pIdx}" data-dir="-1" ${pIdx === 0 ? "disabled" : ""} style="padding:1px 6px;">▲</button>
              <button type="button" class="btn btn-outline btn-sm adm-mv-ph" data-idx="${pIdx}" data-dir="1" ${pIdx === photosArr.length - 1 ? "disabled" : ""} style="padding:1px 6px;">▼</button>
              <button type="button" class="btn btn-outline btn-sm adm-edit-ph" data-id="${escapeHtml(p.id)}" style="padding:1px 7px;">✏️</button>
            </div>
            <button type="button" class="btn btn-danger btn-sm adm-del-photo" data-id="${escapeHtml(p.id)}" aria-label="${escapeHtml(gL.delLabel)}" style="padding:1px 8px;">&times;</button>
          </div>
        </div>
      </div>`;
    }).join("");

    const videoRows = (STORE.gallery.videos || []).map(v => `
      <tr style="${v.visible === false ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;">${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-vid-chk" data-id="${escapeHtml(v.id)}" ${v.visible !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="${escapeHtml(gL.toggleVis)}" aria-label="${escapeHtml(gL.toggleVis)}" />` : ""}${escapeHtml(pickLang(v.title, lang))}</td>
        <td>${escapeHtml(v.category)}</td>
        <td style="max-width:220px;overflow:hidden;text-overflow:ellipsis;" dir="ltr">${escapeHtml(v.url)}</td>
        <td><button type="button" class="btn btn-danger btn-sm adm-del-video" data-id="${escapeHtml(v.id)}">${escapeHtml(tMain("btnDelete"))}</button></td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div class="form-grid-2">
        <div style="border:1px solid var(--border);border-radius:12px;padding:14px;background:#f8fbff;">
          <h4 style="margin:0 0 10px;color:var(--andalus-deep);display:flex;align-items:center;gap:8px;"><img src="images/icon-gallery.png?v=11.15" class="nks-ico-inline" alt="" width="20" height="20" loading="lazy" /><span>${escapeHtml(tAdm("galleryPhotoHead"))}</span></h4>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCat"))}</label>
            <select id="adm-gal-cat" class="form-control">${catOpts}</select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCaption"))} (${lang.toUpperCase()})</label>
            <input type="text" id="adm-gal-cap" class="form-control" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblPhoto"))}</label>
            <input type="file" id="adm-gal-file" accept="image/*" class="form-control" />
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="adm-gal-add-photo">${escapeHtml(tAdm("btnAddPhoto"))}</button>
        </div>

        <div style="border:1px solid var(--border);border-radius:12px;padding:14px;background:#fdfaf3;">
          <h4 style="margin:0 0 10px;color:var(--andalus-deep);display:flex;align-items:center;gap:8px;"><img src="images/icon-gallery.png?v=11.15" class="nks-ico-inline" alt="" width="20" height="20" loading="lazy" /><span>${escapeHtml(tAdm("galleryVideoHead"))}</span></h4>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCat"))}</label>
            <select id="adm-vid-cat" class="form-control">${catOpts}</select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCaption"))} (${lang.toUpperCase()})</label>
            <input type="text" id="adm-vid-title" class="form-control" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblVideoUrl"))}</label>
            <input type="url" id="adm-vid-url" class="form-control" placeholder="https://www.youtube.com/watch?v=..." dir="ltr" />
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="adm-gal-add-video">${escapeHtml(tAdm("btnAddVideo"))}</button>
        </div>
      </div>

      ${editP ? `
        <div style="border:2px solid var(--gold);border-radius:12px;padding:12px;margin:14px 0;background:#fffdf5;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <strong style="color:var(--andalus-deep);">${escapeHtml(GP.editHead)}</strong>
            <button type="button" class="btn btn-outline btn-sm" id="adm-gal-ed-cancel">${escapeHtml(GP.btnCancel)}</button>
          </div>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(tAdm("lblCat"))}</label>
              <select id="adm-gal-ed-cat" class="form-control">${galCats.map(([k, lbl]) => `<option value="${k}" ${editP.category === k ? "selected" : ""}>${escapeHtml(lbl)}</option>`).join("")}</select>
            </div>
            <div class="form-group"><label>${escapeHtml(tAdm("lblCaption"))} (${lang.toUpperCase()})</label>
              <input type="text" id="adm-gal-ed-cap" class="form-control" value="${escapeHtml(pickLang(editP.caption, lang))}" />
            </div>
          </div>
          <div class="form-group"><label>${escapeHtml(tAdm("lblPhoto"))}</label>
            <input type="file" id="adm-gal-ed-file" accept="image/*" class="form-control" />
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="adm-gal-ed-save">${escapeHtml(GP.btnSaveEd)}</button>
        </div>` : ""}

      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin:18px 0 10px;">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <h4 style="margin:0;">${escapeHtml(tMain("tabPhotos"))} (${(STORE.gallery.photos || []).length})</h4>
          ${hasPermission("adm-display") ? `<label style="display:inline-flex;align-items:center;gap:6px;font-size:0.82rem;font-weight:700;cursor:pointer;"><input type="checkbox" id="adm-gal-auto-news-chk" ${galVis.autoGalleryNews !== false ? "checked" : ""} /> <span>${escapeHtml(GP.autoNews)}</span></label>` : ""}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold btn-sm" id="adm-gal-cleanup-btn">${escapeHtml(GP.cleanBtn)}</button>
          <button type="button" class="btn btn-outline btn-sm" id="adm-gal-restore-btn" style="display:inline-flex;align-items:center;gap:6px;">
            <img src="images/icon-gallery.png?v=11.15" class="nks-ico-inline" alt="" width="16" height="16" loading="lazy" />
            <span>${escapeHtml(gL.restoreBtn)}</span>
          </button>
        </div>
      </div>
      <div id="adm-gal-status" style="font-size:0.84rem;color:var(--andalus-royal);font-weight:700;margin-bottom:8px;"></div>
      <div class="gallery-grid">${photoCards}</div>

      <h4 style="margin:18px 0 10px;">${escapeHtml(tMain("tabVideos"))} (${(STORE.gallery.videos || []).length})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(tAdm("lblTitle"))}</th><th>${escapeHtml(tAdm("lblCat"))}</th><th>URL</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${videoRows}</tbody>
        </table>
      </div>
    `;

    let pendingGalImg = "";
    document.getElementById("adm-gal-file").addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], (d) => { pendingGalImg = d; });
    });

    document.getElementById("adm-gal-add-photo").addEventListener("click", async () => {
      if (!pendingGalImg) return;
      const cap = document.getElementById("adm-gal-cap").value.trim() || "Nor Kultursenter Harstad";
      resetTranslateReport();
      const trCap = await autoTranslateToAllLangs(cap, lang);
      const galWarn = formatTranslateWarning(lang);
      delete STORE.gallery._userClearedPhotos;
      STORE.gallery.photos.unshift({
        id: "g_" + Date.now(),
        category: normalizeGalleryCategory(document.getElementById("adm-gal-cat").value),
        src: pendingGalImg,
        cleanWatermark: true,
        visible: true,
        caption: trCap
      });
      saveStore(false, ["gallery"]);
      renderAdmGallery();
      if (hasPermission("adm-display")) renderAdmDisplay();
      if (galWarn) alert(galWarn);
    });

    const restoreBtn = document.getElementById("adm-gal-restore-btn");
    if (restoreBtn) {
      restoreBtn.addEventListener("click", () => {
        const total = restoreDefaultGalleryPhotos();
        renderAdmGallery();
        if (hasPermission("adm-display")) renderAdmDisplay();
        const stEl = document.getElementById("adm-gal-status");
        if (stEl) stEl.textContent = gL.restoredOk.replace("{n}", String(total));
      });
    }

    document.getElementById("adm-gal-add-video").addEventListener("click", async () => {
      let url = document.getElementById("adm-vid-url").value.trim();
      const title = document.getElementById("adm-vid-title").value.trim() || "Video";
      if (!url) return;
      // Convert standard YouTube watch URL to embed URL automatically
      const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
      if (ytMatch) url = `https://www.youtube.com/embed/${ytMatch[1]}`;
      resetTranslateReport();
      const trTitle = await autoTranslateToAllLangs(title, lang);
      const vidWarn = formatTranslateWarning(lang);
      delete STORE.gallery._userClearedVideos;
      STORE.gallery.videos.unshift({
        id: "v_" + Date.now(),
        category: normalizeGalleryCategory(document.getElementById("adm-vid-cat").value),
        url,
        visible: true,
        title: trTitle
      });
      saveStore(false, ["gallery"]);
      renderAdmGallery();
      if (hasPermission("adm-display")) renderAdmDisplay();
      if (vidWarn) alert(vidWarn);
    });

    box.querySelectorAll(".adm-vis-ph-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.gallery.photos || []).find(p => p.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; logAdminAction("gallery_vis", it.id); saveStore(false, ["gallery"]); notifyQuickSaved(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-vis-vid-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.gallery.videos || []).find(v => v.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; logAdminAction("gallery_vis", it.id); saveStore(false, ["gallery"]); notifyQuickSaved(); renderAdmDisplay(); }
    }));

    const autoNewsChk = document.getElementById("adm-gal-auto-news-chk");
    if (autoNewsChk) autoNewsChk.addEventListener("change", () => {
      STORE.visibility = mergeVisibility(STORE.visibility);
      STORE.visibility.autoGalleryNews = autoNewsChk.checked;
      logAdminAction("gallery_auto_news", String(autoNewsChk.checked));
      saveStore(false, ["visibility"]);
      notifyQuickSaved();
      if (hasPermission("adm-display")) renderAdmDisplay();
    });
    const cleanGalBtn = document.getElementById("adm-gal-cleanup-btn");
    if (cleanGalBtn) cleanGalBtn.addEventListener("click", () => {
      const r = typeof cleanupGallerySmart === "function" ? cleanupGallerySmart() : { fixed: 0, total: (STORE.gallery.photos || []).length };
      renderAdmGallery();
      if (hasPermission("adm-display")) renderAdmDisplay();
      const stEl = document.getElementById("adm-gal-status");
      const msg = GP.cleanDone(r.fixed, r.total);
      if (stEl) stEl.textContent = msg;
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(msg, "success", 5000);
    });
    let pendingEditGalImg = "";
    const edFileInp = document.getElementById("adm-gal-ed-file");
    if (edFileInp) edFileInp.addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], (d) => { pendingEditGalImg = d; });
    });
    const edCancel = document.getElementById("adm-gal-ed-cancel");
    if (edCancel) edCancel.addEventListener("click", () => { editingGalleryPhotoId = null; renderAdmGallery(); });
    const edSave = document.getElementById("adm-gal-ed-save");
    if (edSave && editP) edSave.addEventListener("click", async () => {
      const newCap = (document.getElementById("adm-gal-ed-cap").value || "").trim();
      const newCat = normalizeGalleryCategory(document.getElementById("adm-gal-ed-cat").value);
      let trCap = editP.caption || {};
      if (newCap && newCap !== pickLang(editP.caption, lang)) {
        resetTranslateReport();
        trCap = { ...trCap, ...(await autoTranslateToAllLangs(newCap, lang)), [lang]: newCap };
      }
      const idx = (STORE.gallery.photos || []).findIndex(p => p && p.id === editP.id);
      if (idx >= 0) {
        STORE.gallery.photos[idx] = { ...STORE.gallery.photos[idx], category: newCat, caption: trCap, src: pendingEditGalImg || STORE.gallery.photos[idx].src };
      }
      editingGalleryPhotoId = null;
      logAdminAction("gallery_edit", editP.id);
      saveStore(false, ["gallery"]);
      notifyQuickSaved();
      renderAdmGallery();
      if (hasPermission("adm-display")) renderAdmDisplay();
    });
    box.querySelectorAll(".adm-edit-ph").forEach(b => b.addEventListener("click", () => { editingGalleryPhotoId = b.dataset.id; renderAdmGallery(); }));
    box.querySelectorAll(".adm-mv-ph").forEach(b => b.addEventListener("click", () => {
      const idx = Number(b.dataset.idx);
      const dir = Number(b.dataset.dir);
      const arr = STORE.gallery.photos || [];
      const to = idx + dir;
      if (to < 0 || to >= arr.length) return;
      const tmp = arr[idx]; arr[idx] = arr[to]; arr[to] = tmp;
      logAdminAction("gallery_reorder", `${idx}->${to}`);
      saveStore(false, ["gallery"]);
      notifyQuickSaved();
      renderAdmGallery();
    }));
    box.querySelectorAll(".adm-del-photo").forEach(b => b.addEventListener("click", () => {
      const origIdx = (STORE.gallery.photos || []).findIndex(p => p && p.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.gallery.photos[origIdx] : null;
      if (editingGalleryPhotoId === b.dataset.id) editingGalleryPhotoId = null;
      STORE.gallery.photos = (STORE.gallery.photos || []).filter(p => p.id !== b.dataset.id);
      if (!STORE.gallery.photos.length) STORE.gallery._userClearedPhotos = true;
      logAdminAction("gallery_delete", b.dataset.id);
      saveStore(false, ["gallery"]);
      notifyQuickSaved();
      renderAdmGallery();
      if (hasPermission("adm-display")) renderAdmDisplay();
      if (removed) {
        registerAdminUndo(pickLang(removed.caption, lang) || removed.id, () => {
          STORE.gallery.photos = STORE.gallery.photos || [];
          delete STORE.gallery._userClearedPhotos;
          STORE.gallery.photos.splice(Math.min(origIdx, STORE.gallery.photos.length), 0, removed);
          saveStore(false, ["gallery"]); renderAdmGallery();
          if (hasPermission("adm-display")) renderAdmDisplay();
        });
      }
    }));
    box.querySelectorAll(".adm-del-video").forEach(b => b.addEventListener("click", () => {
      const origIdx = (STORE.gallery.videos || []).findIndex(v => v && v.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.gallery.videos[origIdx] : null;
      STORE.gallery.videos = (STORE.gallery.videos || []).filter(v => v.id !== b.dataset.id);
      if (!STORE.gallery.videos.length) STORE.gallery._userClearedVideos = true;
      saveStore(false, ["gallery"]); renderAdmGallery();
      if (hasPermission("adm-display")) renderAdmDisplay();
      if (removed) {
        registerAdminUndo(pickLang(removed.title, lang) || removed.id, () => {
          STORE.gallery.videos = STORE.gallery.videos || [];
          delete STORE.gallery._userClearedVideos;
          STORE.gallery.videos.splice(Math.min(origIdx, STORE.gallery.videos.length), 0, removed);
          saveStore(false, ["gallery"]); renderAdmGallery();
          if (hasPermission("adm-display")) renderAdmDisplay();
        });
      }
    }));
  }

  // ---- TAB 5: MEMBERS REGISTRY (Search, Full Edit with FNR Confirmation, Excel Import/Export, Print, Under-15 Report) ----
  let editingMemberId = null;

  function getFilteredMembers() {
    const q = memberSearchQuery.trim().toLowerCase();
    return (STORE.members || []).filter(m => {
      if (memberFilterMode === "active" && m.status === "withdrawn") return false;
      if (memberFilterMode === "under15" && !(wasRegisteredBefore15(m) && !m.confirmedAfter15 && m.status !== "withdrawn")) return false;
      if (memberFilterMode === "withdrawn" && m.status !== "withdrawn") return false;
      if (!q) return true;
      const hay = `${m.firstName} ${m.lastName} ${m.fnr} ${m.nationality || ""} ${m.phone} ${m.address} ${m.email}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderAdmMembers() {
    const box = document.getElementById("adm-members");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    const list = getFilteredMembers();
    const groups = STORE.settings.smsGroups || [];
    const groupOpts = groups.map(g => `<option value="${g.key}">${escapeHtml(pickLang(g.labels, lang))}</option>`).join("");

    const editM = editingMemberId ? (STORE.members || []).find(m => m.id === editingMemberId) : null;

    const natLabelMap = {
      nb: "Nasjonalitet",
      en: "Nationality",
      ar: "الجنسية",
      ur: "قومیت",
      fa: "تابعیت",
      ps: "تابعیت",
      so: "Jinsiyadda",
      tr: "Uyruk",
      ku: "Netewe"
    };
    const natLbl = natLabelMap[lang] || "Nasjonalitet";

    const MEM_I18N = {
      nb: {
        editHead: "✏️ Rediger medlemsopplysninger",
        fnrWarn: "Advarsel: Fødselsnummer er en sensitiv identifikator. Endringer lagres ikke automatisk før du bekrefter og klikker «Lagre endringer».",
        confirmFnrChange: "⚠️ Bekreftelse: Du er i ferd med å endre fødselsnummeret til dette medlemmet!\n\nEr du sikker på at det nye fødselsnummeret er riktig?",
        invalidFnrMsg: "❌ Ugyldig fødselsnummer (må være 11 sifre med gyldig dato DDMMYYXXXXX).",
        nameReqErr: "Fornavn og etternavn må fylles ut.",
        applyEditBtn: "💾 Lagre endringer (Bekreft)",
        cancelEditBtn: "Avbryt",
        lblRegDate: "Registrert dato",
        lblConfirm15: "Bekreftet etter 15 år",
        natPh: "Norsk / Syrisk...",
        clearLocalBtn: "🔒 Tøm lokal medlemsliste (GDPR)",
        clearLocalConfirm: "Vil du tømme medlemslisten fra denne nettleseren nå? (Eksporter til CSV først hvis du trenger en kopi.)"
      },
      en: {
        editHead: "✏️ Edit Member Details",
        fnrWarn: "Warning: National ID (Fødselsnummer) is a sensitive identifier. Changes are only saved after confirmation and clicking «Save Changes».",
        confirmFnrChange: "⚠️ Confirmation: You are about to modify this member's National ID!\n\nAre you sure the new National ID is correct?",
        invalidFnrMsg: "❌ Invalid National ID (must be 11 digits with a valid DDMMYYXXXXX date).",
        nameReqErr: "First and last name are required.",
        applyEditBtn: "💾 Save Changes (Confirm)",
        cancelEditBtn: "Cancel",
        lblRegDate: "Registration Date",
        lblConfirm15: "Confirmed after age 15",
        natPh: "Norwegian / Syrian...",
        clearLocalBtn: "🔒 Wipe Local Registry (GDPR)",
        clearLocalConfirm: "Clear all members from this browser's local storage? (Export CSV first if you need a backup.)"
      },
      ar: {
        editHead: "✏️ تعديل بيانات العضو",
        fnrWarn: "تنبيه: الرقم الوطني (Fødselsnummer) معرّف رسمي حساس. لن يُحفظ أي تغيير إلا بعد تأكيد التنبيه وضغط زر «التعديل لاعتماد التعديلات».",
        confirmFnrChange: "⚠️ تنبيه تأكيد: أنت على وشك تعديل الرقم الوطني (Fødselsnummer) لهذا العضو!\n\nهل أنت متأكد من أن الرقم الوطني الجديد صحيح وتريد اعتماده؟",
        invalidFnrMsg: "❌ الرقم الوطني المدخل غير صحيح (يجب أن يتكون من 11 رقماً بصيغة DDMMYYXXXXX صحيحة).",
        nameReqErr: "يرجى إدخال الاسم الأول واسم العائلة.",
        applyEditBtn: "💾 التعديل لاعتماد التعديلات",
        cancelEditBtn: "إلغاء التعديل",
        lblRegDate: "تاريخ التسجيل",
        lblConfirm15: "تأكيد العضوية بعد سن 15",
        natPh: "مثال: سوري / نرويجي...",
        clearLocalBtn: "🔒 مسح السجل من هذا المتصفح (GDPR)",
        clearLocalConfirm: "هل تريد مسح سجل الأعضاء المحفوظ محلياً في هذا المتصفح (مفيد للأجهزة المشتركة)؟ يُرجى التصدير إلى CSV أولاً."
      },
      ur: {
        editHead: "✏️ رکن کی تفصیلات میں ترمیم",
        fnrWarn: "تنبیہ: شناختی نمبر حساس معلومات ہے۔ تبدیلیاں صرف تصدیق کے بعد محفوظ ہوں گی۔",
        confirmFnrChange: "⚠️ تصدیق: آپ اس رکن کا شناختی نمبر تبدیل کرنے والے ہیں! کیا آپ کو یقین ہے؟",
        invalidFnrMsg: "❌ غلط شناختی نمبر (11 ہندسوں کا درست نمبر درج کریں)۔",
        nameReqErr: "پہلا اور آخری نام درج کرنا لازمی ہے۔",
        applyEditBtn: "💾 تبدیلیاں محفوظ کریں",
        cancelEditBtn: "منسوخ کریں",
        lblRegDate: "رجسٹریشن کی تاریخ",
        lblConfirm15: "15 سال کے بعد تصدیق شدہ",
        natPh: "نارویجن / پاکستانی...",
        clearLocalBtn: "🔒 مقامی فہرست صاف کریں (GDPR)",
        clearLocalConfirm: "کیا آپ اس براؤزر سے ارکان کا مقامی ریکارڈ حذف کرنا چاہتے ہیں؟"
      },
      fa: {
        editHead: "✏️ ویرایش اطلاعات عضو",
        fnrWarn: "هشدار: شماره ملی اطلاعات حساس (GDPR) است. تغییرات تنها پس از تأیید ذخیره می‌شود.",
        confirmFnrChange: "⚠️ تأیید: شما در حال تغییر شماره ملی این عضو هستید! آیا مطمئن هستید؟",
        invalidFnrMsg: "❌ شماره ملی نامعتبر است (۱۱ رقم معتبر وارد کنید).",
        nameReqErr: "وارد کردن نام و تخلص الزامی است.",
        applyEditBtn: "💾 ذخیره تغییرات",
        cancelEditBtn: "انصراف",
        lblRegDate: "تاریخ ثبت‌نام",
        lblConfirm15: "تأیید پس از سن ۱۵ سالگی",
        natPh: "افغانستانی / نارویژی...",
        clearLocalBtn: "🔒 پاک کردن فهرست محلی (GDPR)",
        clearLocalConfirm: "آیا می‌خواهید فهرست محلی اعضا را از این مرورگر پاک کنید؟"
      },
      ps: {
        editHead: "✏️ د غړي معلومات سمول",
        fnrWarn: "خبرتیا: ملي شمېره حساس معلومات (GDPR) دي. بدلونونه یوازې له تایید وروسته ثبتېږي.",
        confirmFnrChange: "⚠️ تایید: تاسو د دې غړي ملي شمېره بدلوئ! آیا ډاډه یاست؟",
        invalidFnrMsg: "❌ ناسم ملي شمېره (۱۱ معتبر عددونه ولیکئ).",
        nameReqErr: "نوم او تخلص لیکل اړین دي.",
        applyEditBtn: "💾 بدلونونه ثبت کړئ",
        cancelEditBtn: "لغوه",
        lblRegDate: "د ثبت نېټه",
        lblConfirm15: "له ۱۵ کلنۍ وروسته تایید شوی",
        natPh: "افغان / نارویژي...",
        clearLocalBtn: "🔒 سیمه‌ییز لیست پاکول (GDPR)",
        clearLocalConfirm: "آیا غواړئ د دې براوزر څخه د غړو سیمه‌ییز ریکارډ پاک کړئ؟"
      },
      so: {
        editHead: "✏️ Wax ka beddel xogta xubinta",
        fnrWarn: "Digniin: Lambarka aqoonsigu waa xog xasaasi ah. Isbeddelka waxaa la kaydiyaa kaliya kaddib xaqiijin.",
        confirmFnrChange: "⚠️ Xaqiijin: Waxaad beddelaysaa lambarka aqoonsiga xubintan! Ma hubtaa?",
        invalidFnrMsg: "❌ Lambar aqoonsi oo aan sax ahayn (waa inuu yahay 11 lambar).",
        nameReqErr: "Magaca hore iyo kan dambe waa waajib.",
        applyEditBtn: "💾 Kaydi isbeddelka",
        cancelEditBtn: "Jooji",
        lblRegDate: "Taariikhda diiwaangelinta",
        lblConfirm15: "La xaqiijiyay 15 sano kaddib",
        natPh: "Norwiiji / Soomaali...",
        clearLocalBtn: "🔒 Nadiifi diiwaanka (GDPR)",
        clearLocalConfirm: "Ma hubtaa inaad ka tirtirto diiwaanka xubnaha biraawsarkan?"
      },
      tr: {
        editHead: "✏️ Üye Bilgilerini Düzenle",
        fnrWarn: "Uyarı: Kimlik numarası hassas bir bilgidir. Değişiklikler yalnızca onaydan sonra kaydedilir.",
        confirmFnrChange: "⚠️ Onay: Bu üyenin kimlik numarasını değiştirmek üzeresiniz! Emin misiniz?",
        invalidFnrMsg: "❌ Geçersiz kimlik numarası (11 haneli geçerli bir numara girin).",
        nameReqErr: "Ad ve soyad alanları zorunludur.",
        applyEditBtn: "💾 Değişiklikleri Kaydet",
        cancelEditBtn: "İptal",
        lblRegDate: "Kayıt Tarihi",
        lblConfirm15: "15 yaş sonrası onaylandı",
        natPh: "Norveç / Türk...",
        clearLocalBtn: "🔒 Yerel Kaydı Temizle (GDPR)",
        clearLocalConfirm: "Bu tarayıcıdaki yerel üye kaydı temizlensin mi? (Önce CSV dışa aktarın.)"
      },
      ku: {
        editHead: "✏️ Agahiyên Endamê Biguherîne",
        fnrWarn: "Hişyarî: Hejmara nasnameyê agahiyeke hesas e. Guhertin tenê piştî piştrastkirinê têne tomarkirin.",
        confirmFnrChange: "⚠️ Piştrastkirin: Hûn li ber guhertina hejmara nasnameyê ne! Hûn piştrast in?",
        invalidFnrMsg: "❌ Hejmara nasnameyê ne rast e (divê 11 reqem be).",
        nameReqErr: "Nav û paşnav pêwîst in.",
        applyEditBtn: "💾 Guhertinan tomar bike",
        cancelEditBtn: "Betal",
        lblRegDate: "Dîroka tomarkirinê",
        lblConfirm15: "Piştî 15 saliyê hatiye piştrastkirin",
        natPh: "Norwêcî / Kurdî...",
        clearLocalBtn: "🔒 Tomara herêmî paqij bike (GDPR)",
        clearLocalConfirm: "Hûn dixwazin tomara endaman ji vê gerokê paqij bikin?"
      }
    };
    const L = { ...(MEM_I18N[lang] || MEM_I18N.nb), lblNat: natLbl };

    const editFormHtml = editM ? `
      <div id="adm-mem-edit-card" style="border:2px solid var(--gold);border-radius:12px;padding:14px;margin-bottom:14px;background:#fdfaf3;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <strong style="color:var(--andalus-deep);font-size:1rem;">${escapeHtml(L.editHead)}: ${escapeHtml(editM.firstName)} ${escapeHtml(editM.lastName)}</strong>
          <button type="button" class="btn btn-outline btn-sm" id="adm-mem-edit-cancel">${escapeHtml(L.cancelEditBtn)}</button>
        </div>
        <div class="alert-box alert-warn" style="font-size:0.82rem;margin-bottom:10px;">⚠️ ${escapeHtml(L.fnrWarn)}</div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(tMain("lblFirstName"))}</label>
            <input type="text" id="em-fn" class="form-control" value="${escapeHtml(editM.firstName || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblLastName"))}</label>
            <input type="text" id="em-ln" class="form-control" value="${escapeHtml(editM.lastName || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblFnr"))} <span style="color:#b45309;font-weight:700;">(⚠️)</span></label>
            <input type="text" id="em-fnr" class="form-control" maxlength="11" value="${escapeHtml(editM.fnr || "")}" data-orig-fnr="${escapeHtml(editM.fnr || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.lblNat)}</label>
            <input type="text" id="em-nat" class="form-control" value="${escapeHtml(editM.nationality || "")}" placeholder="${escapeHtml(L.natPh)}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblPhone"))}</label>
            <input type="tel" id="em-ph" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" value="${escapeHtml(editM.phone || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblEmail"))}</label>
            <input type="email" id="em-email" class="form-control" value="${escapeHtml(editM.email || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblAddress"))}</label>
            <input type="text" id="em-addr" class="form-control" value="${escapeHtml(editM.address || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("colGroup"))}</label>
            <select id="em-grp" class="form-control">
              ${groups.map(g => `<option value="${g.key}" ${(editM.group || "all") === g.key ? "selected" : ""}>${escapeHtml(pickLang(g.labels, lang))}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("colStatus"))}</label>
            <select id="em-status" class="form-control">
              <option value="active" ${editM.status !== "withdrawn" ? "selected" : ""}>${escapeHtml(tAdm("statusActive"))}</option>
              <option value="withdrawn" ${editM.status === "withdrawn" ? "selected" : ""}>${escapeHtml(tAdm("statusWithdrawn"))}</option>
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.lblRegDate)}</label>
            <input type="date" id="em-reg" class="form-control" value="${escapeHtml(editM.registeredAt || getHarstadTodayISO())}" />
          </div>
          <div class="form-group" style="display:flex;align-items:center;padding-top:10px;grid-column:1/-1;">
            <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-weight:700;">
              <input type="checkbox" id="em-conf15" ${editM.confirmedAfter15 ? "checked" : ""} />
              <span>${escapeHtml(L.lblConfirm15)}</span>
            </label>
          </div>
        </div>
        <div id="adm-mem-edit-err" class="alert-box alert-error" style="display:none;"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <button type="button" class="btn btn-primary" id="adm-mem-edit-save">${escapeHtml(L.applyEditBtn)}</button>
          <button type="button" class="btn btn-outline" id="adm-mem-edit-cancel-2">${escapeHtml(L.cancelEditBtn)}</button>
        </div>
      </div>
    ` : "";

    const rows = list.map(m => {
      const parsed = parseNorwegianFnr(m.fnr);
      const ageNow = parsed.valid ? parsed.ageNow : "—";
      const ageReg = parsed.valid ? parsed.calcAgeAt(m.registeredAt) : "—";
      const isUnder15 = wasRegisteredBefore15(m);
      const badge15 = isUnder15
        ? (m.confirmedAfter15
            ? `<span style="background:#d1fae5;color:#065f46;padding:2px 7px;border-radius:99px;font-size:0.74rem;font-weight:700;">✅ ${escapeHtml(tAdm("confirmed15"))}</span>`
            : `<span style="background:#fef3c7;color:#92400e;padding:2px 7px;border-radius:99px;font-size:0.74rem;font-weight:700;">⚠️ ${escapeHtml(tAdm("needs15Confirm"))}</span>`)
        : "";
      return `
        <tr style="${editingMemberId === m.id ? "background:#fef9c3;" : ""}">
          <td><strong>${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</strong><br/>${badge15}</td>
          <td dir="ltr" style="white-space:nowrap;"><span class="fnr-mask-val" data-fnr-full="${escapeHtml(m.fnr)}" data-fnr-masked="1">${escapeHtml(String(m.fnr || "").length >= 6 ? String(m.fnr).slice(0, 6) + " •••••" : "••••••")}</span> <button type="button" class="btn btn-outline btn-sm btn-toggle-fnr" style="padding:1px 6px;font-size:0.72rem;" title="GDPR: Vis / Skjul">👁️</button></td>
          <td>${escapeHtml(m.nationality || "—")}</td>
          <td>${ageNow} / ${ageReg}</td>
          <td dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;white-space:nowrap;">${escapeHtml(m.phone)}</td>
          <td style="white-space:normal;min-width:140px;">${escapeHtml(m.address)}</td>
          <td>${escapeHtml(m.group || "all")}</td>
          <td style="white-space:normal;min-width:130px;">${m.status === "withdrawn"
            ? `<span style="color:var(--danger);font-weight:700;">${escapeHtml(tAdm("statusWithdrawn"))}</span>${m.withdrawnAt ? `<br/><small>📅 ${escapeHtml(m.withdrawnAt)}</small>` : ""}${m.withdrawReason ? `<br/><small style="color:var(--ink-muted);">📝 ${escapeHtml(m.withdrawReason)}</small>` : ""}`
            : `<span style="color:var(--success);font-weight:700;">${escapeHtml(tAdm("statusActive"))}</span>${m.registeredAt ? `<br/><small>📅 ${escapeHtml(m.registeredAt)}</small>` : ""}`
          }</td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm adm-edit-mem" data-id="${m.id}">${escapeHtml(tMain("btnEdit"))}</button>
            ${isUnder15 && !m.confirmedAfter15 ? `<button type="button" class="btn btn-gold btn-sm adm-conf15-mem" data-id="${m.id}">${escapeHtml(tAdm("markConfirmed"))}</button>` : ""}
            <button type="button" class="btn btn-danger btn-sm adm-del-mem" data-id="${m.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>`;
    }).join("");

    box.innerHTML = `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("membersHead"))} (${list.length})</h4>

      <div id="adm-mem-status" class="alert-box alert-success" style="display:none;margin-bottom:10px;"></div>
      ${editFormHtml}

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;align-items:center;">
        <input type="search" id="adm-mem-search" class="form-control" style="flex:1;min-width:220px;" value="${escapeHtml(memberSearchQuery)}" placeholder="${escapeHtml(tMain("searchMembersPh"))}" />
        <button type="button" class="btn ${memberFilterMode === "all" ? "btn-primary" : "btn-outline"} btn-sm" id="adm-mem-f-all">${escapeHtml(tMain("allMembersBtn"))} (${(STORE.members || []).length})</button>
        <button type="button" class="btn ${memberFilterMode === "active" ? "btn-primary" : "btn-outline"} btn-sm" id="adm-mem-f-act">✅ ${escapeHtml(tAdm("statusActive"))} (${(STORE.members || []).filter(m => m.status !== "withdrawn").length})</button>
        <button type="button" class="btn ${memberFilterMode === "withdrawn" ? "btn-danger" : "btn-outline"} btn-sm" id="adm-mem-f-wd">${escapeHtml(tAdm("statusWithdrawn"))} (${(STORE.members || []).filter(m => m.status === "withdrawn").length})</button>
        <button type="button" class="btn ${memberFilterMode === "under15" ? "btn-gold" : "btn-outline"} btn-sm" id="adm-mem-f-u15">⚠️ ${escapeHtml(tMain("under15ReportBtn"))} (${(STORE.members || []).filter(m => m.status !== "withdrawn" && wasRegisteredBefore15(m) && !m.confirmedAfter15).length})</button>
        <label class="btn btn-outline btn-sm" style="cursor:pointer;">
          📥 ${escapeHtml(tMain("btnImportExcel"))}
          <input type="file" id="adm-mem-import-file" accept=".xlsx,.xls,.csv,.tsv" style="display:none;" />
        </label>
        <button type="button" class="btn btn-outline btn-sm" id="adm-mem-export">📤 ${escapeHtml(tMain("btnExport"))}</button>
        <button type="button" class="btn btn-primary btn-sm" id="adm-mem-print"><img src="images/icon-print.png?v=11.15" class="btn-ico-inline" alt="" /> ${escapeHtml(tMain("btnPrint"))}</button>
        <button type="button" class="btn btn-danger btn-sm" id="adm-mem-clear-local">${escapeHtml(L.clearLocalBtn)}</button>
      </div>

      <details style="border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:12px;background:#f8fbff;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-royal);">${escapeHtml(tAdm("btnAddMember"))}</summary>
        <div class="form-grid-2" style="margin-top:10px;">
          <div class="form-group"><label>${escapeHtml(tMain("lblFirstName"))}</label><input type="text" id="nm-fn" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblLastName"))}</label><input type="text" id="nm-ln" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblFnr"))}</label><input type="text" id="nm-fnr" class="form-control" maxlength="11" /></div>
          <div class="form-group"><label>${escapeHtml(L.lblNat)}</label><input type="text" id="nm-nat" class="form-control" placeholder="${escapeHtml(L.natPh)}" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblPhone"))}</label><input type="tel" id="nm-ph" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="+47 ..." /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblEmail"))}</label><input type="email" id="nm-email" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblAddress"))}</label><input type="text" id="nm-addr" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tAdm("colGroup"))}</label><select id="nm-grp" class="form-control">${groupOpts}</select></div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="adm-mem-add-save">${escapeHtml(tMain("btnSave"))}</button>
      </details>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(tAdm("colName"))}</th>
              <th>${escapeHtml(tAdm("colFnr"))}</th>
              <th>${escapeHtml(L.lblNat)}</th>
              <th>${escapeHtml(tAdm("colAge"))}</th>
              <th>${escapeHtml(tAdm("colPhone"))}</th>
              <th>${escapeHtml(tAdm("colAddress"))}</th>
              <th>${escapeHtml(tAdm("colGroup"))}</th>
              <th>${escapeHtml(tAdm("colStatus"))}</th>
              <th>${escapeHtml(tAdm("colActions"))}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    // Inputs inside #adm-mem-edit-card do NOT mutate STORE automatically.
    // Changes are saved ONLY upon clicking #adm-mem-edit-save ("التعديل لاعتماد التعديلات").
    const cancelEdit = () => {
      editingMemberId = null;
      renderAdmMembers();
    };
    const c1 = document.getElementById("adm-mem-edit-cancel");
    const c2 = document.getElementById("adm-mem-edit-cancel-2");
    if (c1) c1.addEventListener("click", cancelEdit);
    if (c2) c2.addEventListener("click", cancelEdit);

    const saveEditBtn = document.getElementById("adm-mem-edit-save");
    if (saveEditBtn && editM) {
      saveEditBtn.addEventListener("click", () => {
        const errBox = document.getElementById("adm-mem-edit-err");
        const fn = document.getElementById("em-fn").value.trim();
        const ln = document.getElementById("em-ln").value.trim();
        const newFnr = document.getElementById("em-fnr").value.replace(/\D/g, "");
        const origFnr = String(editM.fnr || "").replace(/\D/g, "");

        if (!fn || !ln) {
          if (errBox) {
            errBox.style.display = "block";
            errBox.textContent = L.nameReqErr;
          }
          return;
        }

        if (newFnr) {
          const parsedFnr = parseNorwegianFnr(newFnr);
          if (!parsedFnr.valid) {
            if (errBox) {
              errBox.style.display = "block";
              errBox.textContent = L.invalidFnrMsg;
            }
            return;
          }
        }

        // Require explicit confirmation alert when National ID (Fødselsnummer) is modified
        if (newFnr !== origFnr) {
          if (!confirm(L.confirmFnrChange)) {
            return;
          }
        }

        const idx = (STORE.members || []).findIndex(x => x.id === editM.id);
        if (idx >= 0) {
          STORE.members[idx] = {
            ...STORE.members[idx],
            firstName: fn,
            lastName: ln,
            fnr: newFnr,
            nationality: document.getElementById("em-nat").value.trim(),
            phone: normalizeNorwayPhone(document.getElementById("em-ph").value),
            email: document.getElementById("em-email").value.trim(),
            address: document.getElementById("em-addr").value.trim(),
            group: document.getElementById("em-grp").value,
            status: document.getElementById("em-status").value,
            registeredAt: document.getElementById("em-reg").value || STORE.members[idx].registeredAt,
            confirmedAfter15: document.getElementById("em-conf15").checked
          };
        }

        editingMemberId = null;
        saveStore(true);
        renderAdmMembers();
        const st = document.getElementById("adm-mem-status");
        if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
      });
    }

    document.getElementById("adm-mem-search").addEventListener("input", (e) => {
      memberSearchQuery = e.target.value;
      renderAdmMembers();
      const el = document.getElementById("adm-mem-search");
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    document.getElementById("adm-mem-f-all").addEventListener("click", () => { memberFilterMode = "all"; renderAdmMembers(); });
    document.getElementById("adm-mem-f-act").addEventListener("click", () => { memberFilterMode = "active"; renderAdmMembers(); });
    document.getElementById("adm-mem-f-wd").addEventListener("click", () => { memberFilterMode = "withdrawn"; renderAdmMembers(); });
    document.getElementById("adm-mem-f-u15").addEventListener("click", () => { memberFilterMode = "under15"; renderAdmMembers(); });

    document.getElementById("adm-mem-import-file").addEventListener("change", (e) => {
      if (!e.target.files[0]) return;
      importMembersSpreadsheet(e.target.files[0], (imported) => {
        if (!imported.length) return;
        STORE.members = [...imported, ...(STORE.members || [])];
        saveStore(true);
        renderAdmMembers();
        alert(`${tAdm("importDone")} ${imported.length}`);
      });
    });

    document.getElementById("adm-mem-export").addEventListener("click", () => {
      const header = ["Fornavn", "Etternavn", "Fødselsnummer", "Nasjonalitet", "Telefon", "E-post", "Adresse", "Gruppe", "Status", "Registrert", "Før15År"];
      const csvLines = [header.join(";")].concat(list.map(m => [
        m.firstName, m.lastName, m.fnr, m.nationality || "", m.phone, m.email, m.address, m.group, m.status, m.registeredAt, wasRegisteredBefore15(m) ? "JA" : "NEI"
      ].map(sanitizeCsvCell).join(";")));
      const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = memberFilterMode === "under15" ? "NKS-Medlemmer-Under15-Bekreftelse.csv" : "NKS-Medlemsregister.csv";
      a.click();
    });

    document.getElementById("adm-mem-print").addEventListener("click", () => {
      const pr = document.getElementById("print-root");
      if (!pr) return;
      const reportTitle = memberFilterMode === "under15" ? tMain("under15ReportBtn") : tAdm("membersHead");
      pr.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #000;padding-bottom:8px;margin-bottom:12px;">
          <img src="images/logo-main.png?v=11.15" style="width:52px;height:52px;object-fit:cover;" />
          <div>
            <h2 style="margin:0;font-size:14pt;">Nor Kultursenter Harstad — ${escapeHtml(reportTitle)}</h2>
            <div style="font-size:9pt;">Org.nr. 995 361 485 • ${new Date().toLocaleDateString()} • Total: ${list.length}</div>
          </div>
        </div>
        <table class="print-prayer-table">
          <thead><tr><th>#</th><th>${escapeHtml(tAdm("colName"))}</th><th>${escapeHtml(tAdm("colFnr"))}</th><th>${escapeHtml(L.lblNat)}</th><th>${escapeHtml(tAdm("colPhone"))}</th><th>${escapeHtml(tAdm("colAddress"))}</th><th>${escapeHtml(tAdm("colStatus"))}</th></tr></thead>
          <tbody>${list.map((m, i) => `<tr><td>${i + 1}</td><td>${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</td><td>${escapeHtml(m.fnr)}</td><td>${escapeHtml(m.nationality || "—")}</td><td dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;white-space:nowrap;">${escapeHtml(m.phone)}</td><td>${escapeHtml(m.address)}</td><td>${escapeHtml(m.status)}</td></tr>`).join("")}</tbody>
        </table>`;
      window.print();
    });

    document.getElementById("adm-mem-add-save").addEventListener("click", () => {
      const fn = document.getElementById("nm-fn").value.trim();
      const ln = document.getElementById("nm-ln").value.trim();
      const fnr = document.getElementById("nm-fnr").value.replace(/\D/g, "");
      if (!fn || !ln) return;
      STORE.members.unshift({
        id: "m_" + Date.now(),
        firstName: fn,
        lastName: ln,
        fnr,
        nationality: document.getElementById("nm-nat").value.trim(),
        phone: normalizeNorwayPhone(document.getElementById("nm-ph").value),
        email: document.getElementById("nm-email").value.trim(),
        address: document.getElementById("nm-addr").value.trim(),
        group: document.getElementById("nm-grp").value,
        status: "active",
        registeredAt: getHarstadTodayISO(),
        confirmedAfter15: false
      });
      saveStore(true);
      renderAdmMembers();
    });

    box.querySelectorAll(".adm-edit-mem").forEach(b => b.addEventListener("click", () => {
      editingMemberId = b.dataset.id;
      renderAdmMembers();
      const card = document.getElementById("adm-mem-edit-card");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-conf15-mem").forEach(b => b.addEventListener("click", () => {
      const m = STORE.members.find(x => x.id === b.dataset.id);
      if (m) { m.confirmedAfter15 = true; saveStore(true); renderAdmMembers(); }
    }));

    const clrLocalMemBtn = document.getElementById("adm-mem-clear-local");
    if (clrLocalMemBtn) clrLocalMemBtn.addEventListener("click", () => {
      if (!confirm(L.clearLocalConfirm)) return;
      STORE.members = [];
      editingMemberId = null;
      saveStore(true);
      renderAdmMembers();
    });

    box.querySelectorAll(".adm-del-mem").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingMemberId === b.dataset.id) editingMemberId = null;
      STORE.members = STORE.members.filter(x => x.id !== b.dataset.id);
      saveStore(true); renderAdmMembers();
    }));
  }

  // ---- TAB 6: BULK SMS BY GROUP (+47 Normalized & Gateway Ready) ----
  function renderAdmSms() {
    const box = document.getElementById("adm-sms");
    if (!box) return;
    const lang = getLang();
    const groups = [
      ...(STORE.settings.smsGroups || []),
      { key: "__under15__", labels: { nb: tMain("under15ReportBtn"), en: tMain("under15ReportBtn"), ar: tMain("under15ReportBtn"), so: tMain("under15ReportBtn"), tr: tMain("under15ReportBtn"), ku: tMain("under15ReportBtn"), ur: tMain("under15ReportBtn"), fa: tMain("under15ReportBtn"), ps: tMain("under15ReportBtn") } }
    ];

    box.innerHTML = `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("smsHead"))}</h4>
      <div class="alert-box alert-info">${escapeHtml(tAdm("smsGatewayNote"))}</div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblTargetGroup"))}</label>
        <select id="adm-sms-grp" class="form-control">
          ${groups.map(g => `<option value="${g.key}">${escapeHtml(pickLang(g.labels, lang))}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblRecipients"))} <strong id="adm-sms-count">0</strong></label>
        <textarea id="adm-sms-numbers" rows="3" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;font-family:monospace;" readonly></textarea>
      </div>
      <div class="adm-sms-tpl-bar" id="adm-sms-tpls"></div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblSmsMsg"))} (<span id="adm-sms-chars">0</span> / <span id="adm-sms-seg-max">160</span> • <strong id="adm-sms-segs">1 SMS</strong>)</label>
        <textarea id="adm-sms-msg" rows="4" class="form-control"></textarea>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline" id="adm-sms-export">📤 ${escapeHtml(tAdm("btnExportSms"))}</button>
        <button type="button" class="btn btn-primary" id="adm-sms-send">📲 ${escapeHtml(tAdm("btnSendSms"))}</button>
      </div>
      <div id="adm-sms-status" class="alert-box alert-success" style="display:none;margin-top:12px;"></div>
    `;

    function getTargetPhones() {
      const grp = document.getElementById("adm-sms-grp").value;
      const active = (STORE.members || []).filter(m => m.status !== "withdrawn");
      const filtered = grp === "all" ? active
        : grp === "__under15__" ? active.filter(m => wasRegisteredBefore15(m) && !m.confirmedAfter15)
        : active.filter(m => m.group === grp);
      const unique = [...new Set(filtered.map(m => normalizeNorwayPhone(m.phone)).filter(p => /^\+\d{8,15}$/.test(p)))];
      document.getElementById("adm-sms-count").textContent = unique.length;
      document.getElementById("adm-sms-numbers").value = unique.join(", ");
      return unique;
    }

    document.getElementById("adm-sms-grp").addEventListener("change", getTargetPhones);
    const smsTemplates = {
      nb: [
        ["🕌 Fredagsbønn", "Salam! Påminnelse om fredagsbønn (Jumuah) kl. 12:30 ved Nor Kultursenter Harstad, Strandgata 19. Velkommen!"],
        ["🏛️ Generalforsamling", "Innkalling til generalforsamling ved Nor Kultursenter Harstad (Strandgata 19). Se tid og agenda på norkultursenter.no."],
        ["🌙 Eid Mubarak", "Eid Mubarak! Nor Kultursenter Harstad ønsker deg og familien en velsignet og gledelig høytid."],
        ["📖 Koranskolen", "Hei foresatte! Påminnelse om Koranskolen i helgen ved Nor Kultursenter Harstad. Vel møtt!"]
      ],
      en: [
        ["🕌 Friday Prayer", "Salam! Reminder: Friday Prayer (Jumuah) at 12:30 at Nor Kultursenter Harstad, Strandgata 19. Welcome!"],
        ["🏛️ General Assembly", "Invitation to the General Assembly at Nor Kultursenter Harstad (Strandgata 19). Details on norkultursenter.no."],
        ["🌙 Eid Mubarak", "Eid Mubarak! Nor Kultursenter Harstad wishes you and your family a blessed and joyful Eid."],
        ["📖 Quran School", "Dear parents, reminder about weekend Quran School classes at Nor Kultursenter Harstad."]
      ],
      ar: [
        ["🕌 صلاة الجمعة", "السلام عليكم، تذكير بموعد صلاة الجمعة الساعة 12:30 في مركز نور الثقافي هارستاد (Strandgata 19)."],
        ["🏛️ الجمعية العمومية", "دعوة كريمة لحضور اجتماع الجمعية العمومية لمركز نور الثقافي هارستاد في Strandgata 19. التفاصيل على norkultursenter.no."],
        ["🌙 تهنئة بالعيد", "عيدكم مبارك وكل عام وأنتم بخير! يتمنى لكم مركز نور الثقافي هارستاد عيداً سعيداً."],
        ["📖 مدرسة القرآن", "أولياء الأمور الكرام، تذكير بموعد دروس مدرسة القرآن الكريم في عطلة نهاية الأسبوع في مقر المركز."]
      ],
      so: [
        ["🕌 Salaadda Jimcaha", "Salaamu calaykum! Xusuusin: Salaadda Jimcaha 12:30 ee Nor Kultursenter Harstad, Strandgata 19."],
        ["🏛️ Golaha Guud", "Casuumaad shirka Golaha Guud ee Nor Kultursenter Harstad (Strandgata 19). Faahfaahinta: norkultursenter.no."],
        ["🌙 Ciid Mubarak", "Ciid Mubarak! Nor Kultursenter Harstad waxay idiin rajaynaysaa ciid barakaysan."],
        ["📖 Dugsiga Quraanka", "Waalidiinta sharafta leh, xusuusin casharrada Dugsiga Quraanka ee dhammaadka toddobaadka."]
      ],
      tr: [
        ["🕌 Cuma Namazı", "Selam! Hatırlatma: Cuma Namazı saat 12:30'da Nor Kultursenter Harstad'da (Strandgata 19)."],
        ["🏛️ Genel Kurul", "Nor Kultursenter Harstad (Strandgata 19) Genel Kurul toplantısına davetlisiniz. Detaylar: norkultursenter.no."],
        ["🌙 Bayram Tebriği", "Bayramınız mübarek olsun! Nor Kultursenter Harstad ailenize hayırlı bayramlar diler."],
        ["📖 Kur'an Okulu", "Değerli veliler, hafta sonu Kur'an Okulu derslerini hatırlatırız."]
      ],
      ku: [
        ["🕌 Nimêja Înê", "Silav! Bîranîn: Nimêja Înê saet 12:30 li Nor Kultursenter Harstad (Strandgata 19)."],
        ["🏛️ Civata Giştî", "Vexwendin ji bo Civata Giştî ya Nor Kultursenter Harstad (Strandgata 19). Hûrgulî: norkultursenter.no."],
        ["🌙 Cejna we Pîroz", "Cejna we pîroz be! Nor Kultursenter Harstad cejneke xweş ji we û malbata we re dixwaze."],
        ["📖 Dibistana Quranê", "Dê û bavên hêja, bîranîna dersên dawiya hefteyê yên Dibistana Quranê."]
      ],
      ur: [
        ["🕌 نمازِ جمعہ", "السلام علیکم! یاددہانی: نمازِ جمعہ 12:30 بجے نور کلچرل سینٹر ہارسٹاڈ (Strandgata 19) میں ادا کی جائے گی۔"],
        ["🏛️ جنرل اسمبلی", "نور کلچرل سینٹر ہارسٹاڈ کے جنرل اسمبلی اجلاس میں شرکت کی دعوت۔ تفصیلات: norkultursenter.no۔"],
        ["🌙 عید مبارک", "عید مبارک! نور کلچرل سینٹر ہارسٹاڈ کی جانب سے آپ اور اہلِ خانہ کو دلی مبارکباد۔"],
        ["📖 قرآن اسکول", "معزز والدین، ہفتہ وار قرآن اسکول کلاسز کی یاددہانی۔"]
      ],
      fa: [
        ["🕌 نماز جمعه", "سلام علیکم! یادآوری: نماز جمعه ساعت 12:30 در مرکز فرهنگی نور هارستاد (Strandgata 19) برگزار می‌شود."],
        ["🏛️ مجمع عمومی", "دعوت به نشست مجمع عمومی مرکز فرهنگی نور هارستاد (Strandgata 19). جزئیات: norkultursenter.no."],
        ["🌙 عید مبارک", "عید مبارک! مرکز فرهنگی نور هارستاد عیدی پرخیر و برکت برای شما و خانواده آرزو می‌کند."],
        ["📖 مکتب قرآن", "والدین گرامی، یادآوری صنف‌های آخر هفته مکتب قرآن کریم در مرکز."]
      ],
      ps: [
        ["🕌 د جمعې لمونځ", "سلام علیکم! یادونه: د جمعې لمونځ 12:30 بجې په نور کلتوري مرکز هارسټاد (Strandgata 19) کې دی."],
        ["🏛️ عمومي غونډه", "د هارسټاد نور کلتوري مرکز عمومي غونډې ته بلنه (Strandgata 19). تفصیل: norkultursenter.no."],
        ["🌙 اختر مبارک", "اختر مو مبارک شه! د هارسټاد نور کلتوري مرکز تاسو او کورنۍ ته د نیکمرغه اختر مبارکي وايي."],
        ["📖 د قرآن مدرسه", "درنو والدینو، د اونۍ پای د قرآن مدرسې درسونو یادونه."]
      ]
    };
    const activeTpls = smsTemplates[lang] || smsTemplates.nb;
    const tplWrap = document.getElementById("adm-sms-tpls");
    const msgArea = document.getElementById("adm-sms-msg");
    function updateSmsCounter() {
      const txt = msgArea.value || "";
      const isUnicode = /[^\x00-\x7FæøåÆØÅ]/.test(txt);
      const singleMax = isUnicode ? 70 : 160;
      const multiMax = isUnicode ? 67 : 153;
      const segs = txt.length <= singleMax ? 1 : Math.ceil(txt.length / multiMax);
      document.getElementById("adm-sms-chars").textContent = txt.length;
      document.getElementById("adm-sms-seg-max").textContent = String(singleMax);
      document.getElementById("adm-sms-segs").textContent = `${segs} SMS${isUnicode ? " (Unicode)" : ""}`;
    }
    if (tplWrap) {
      tplWrap.innerHTML = activeTpls.map(([lbl, body], i) => `<button type="button" class="adm-sms-tpl-btn" data-tpl-i="${i}">${escapeHtml(lbl)}</button>`).join("");
      tplWrap.querySelectorAll("[data-tpl-i]").forEach(b => b.addEventListener("click", () => {
        msgArea.value = activeTpls[Number(b.dataset.tplI)][1];
        updateSmsCounter();
        msgArea.focus();
      }));
    }
    msgArea.addEventListener("input", updateSmsCounter);
    getTargetPhones();

    document.getElementById("adm-sms-export").addEventListener("click", () => {
      const nums = getTargetPhones();
      const msg = document.getElementById("adm-sms-msg").value.trim();
      const lines = ["Phone;Message"].concat(nums.map(n => `${sanitizeCsvCell(n)};${sanitizeCsvCell(msg)}`));
      const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "NKS-Bulk-SMS-Batch.csv";
      a.click();
    });

    document.getElementById("adm-sms-send").addEventListener("click", async () => {
      const nums = getTargetPhones();
      const msg = document.getElementById("adm-sms-msg").value.trim();
      const st = document.getElementById("adm-sms-status");
      if (!nums.length || !msg) return;
      if (isSafeHttpsUrl(STORE.settings.smsGatewayUrl)) {
        try {
          await fetch(STORE.settings.smsGatewayUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sender: STORE.settings.smsSenderName, recipients: nums, message: msg })
          });
        } catch {}
      }
      st.style.display = "block";
      st.textContent = `${tAdm("smsReadyMsg")} (${nums.length})`;
    });
  }

  // ---- TAB 6B: COMMUNITY OVERVIEW, ABOUT/MOSQUE TEXTS, MOSQUE RENOVATION PLAN & SECTION VISIBILITY ----
  let editingMosquePhaseId = null;
  function renderAdmCommunity() {
    const box = document.getElementById("adm-community");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.visibility = mergeVisibility(STORE.visibility);
    STORE.communitySection = STORE.communitySection || buildDefaultCommunitySection();
    STORE.staticPages = STORE.staticPages || { about: {}, mosque: {} };
    const vis = STORE.visibility;
    const cs = STORE.communitySection;

    const COMM_I18N = {
      nb: {
        visHead: "Vis / Skjul seksjoner på forsiden", visTicker: "Nyhetsstripe", visCurrency: "Valutakurser (NOK / USD / EUR)",
        visWisdom: "Påminnelse-, vers- & dhikr-boks", visIcons: "Hurtigikoner på forsiden",
        visPillars: "Seksjon «Vårt fellesskap og kjerneaktiviteter»", visNews: "Seksjon «Siste nyheter & aktiviteter»",
        saveVis: "Lagre visningsvalg", commHead: "Rediger fellesskapsseksjon og de 3 kortene (med vis/skjul pr. kort)",
        secTitle: "Seksjonstittel", secSub: "Undertekst for seksjonen", cardShow: "Vis dette kortet på forsiden",
        cardIcon: "Enhetlig ikon", cardTitle: "Korttittel", cardDesc: "Beskrivelse", cardBtn: "Knappetekst",
        cardTarget: "Målmodal for knappen", saveComm: "Lagre fellesskapskort (auto-oversett alle 9 språk)",
        pagesHead: "Rediger innhold for «Om senteret» og «Vår moské»", aboutLbl: "Tekst i «Om senteret»",
        mosqueLbl: "Tekst i «Vår moské»", savePages: "Lagre «Om senteret» & «Vår moské»",
        icMosque: "Moské", icAbout: "Om senteret", icQuran: "Koranen / Koranskolen", icMember: "Medlem / Styre",
        icBylaws: "Vedtekter", icGallery: "Galleri", icVipps: "Støtt oss", icContact: "Kontakt", quranReaderLbl: "Den hellige Koranen"
      },
      en: {
        visHead: "Show / Hide Homepage Sections", visTicker: "News Ticker", visCurrency: "Exchange Rates (NOK / USD / EUR)",
        visWisdom: "Daily Reminder, Ayah & Dhikr Box", visIcons: "Homepage Quick Access Icons",
        visPillars: "Section «Our Community & Core Activities»", visNews: "Section «Latest News & Activities»",
        saveVis: "Save Visibility Settings", commHead: "Edit Community Overview & 3 Cards (show/hide per card)",
        secTitle: "Section Heading", secSub: "Section Subtitle", cardShow: "Show this card on Homepage",
        cardIcon: "Unified Icon", cardTitle: "Card Title", cardDesc: "Description", cardBtn: "Button Label",
        cardTarget: "Target Modal", saveComm: "Save Community Cards (auto-translate all 9 languages)",
        pagesHead: "Edit «About the Center» & «Our Mosque» Texts", aboutLbl: "«About the Center» Text",
        mosqueLbl: "«Our Mosque» Text", savePages: "Save «About» & «Our Mosque»",
        icMosque: "Mosque", icAbout: "About Center", icQuran: "Quran / Quran School", icMember: "Member / Board",
        icBylaws: "Bylaws", icGallery: "Gallery", icVipps: "Donate", icContact: "Contact", quranReaderLbl: "The Holy Quran (Book Reader)"
      },
      ar: {
        visHead: "التحكم بإظهار وإخفاء أقسام الصفحة الرئيسية", visTicker: "شريط الأخبار المتحرك", visCurrency: "شريط أسعار الصرف (NOK / USD / EUR)",
        visWisdom: "مربع الأذكار والتذكيرات العشوائية", visIcons: "شريط الأيقونات السريعة (12 أيقونة)",
        visPillars: "قسم «نبذة عن المجتمع وبرامجنا الأساسية»", visNews: "قسم «أحدث الأخبار والأنشطة»",
        saveVis: "حفظ إعدادات الظهور", commHead: "تعديل نبذة المجتمع والبطاقات الثلاث (مع إظهار أو إخفاء كل بطاقة)",
        secTitle: "عنوان القسم الرئيسي", secSub: "الوصف الفرعي للقسم", cardShow: "إظهار هذه البطاقة في الموقع",
        cardIcon: "الأيقونة الموحّدة", cardTitle: "عنوان البطاقة", cardDesc: "نص النبذة", cardBtn: "نص الزر",
        cardTarget: "النافذة التي يفتحها الزر", saveComm: "حفظ تعديلات نبذة المجتمع (وترجمة تلقائية لباقي اللغات)",
        pagesHead: "تعديل محتوى نافذتي «عن المركز» و«مسجدنا»", aboutLbl: "نص نافذة «عن المركز»",
        mosqueLbl: "نص نافذة «مسجدنا»", savePages: "حفظ نصوص «عن المركز» و«مسجدنا»",
        icMosque: "أيقونة المسجد", icAbout: "أيقونة المركز", icQuran: "أيقونة القرآن الكريم / مدرسة القرآن", icMember: "أيقونة العضوية / الإدارة",
        icBylaws: "أيقونة النظام الأساسي", icGallery: "أيقونة معرض الصور", icVipps: "أيقونة التبرع Vipps", icContact: "أيقونة التواصل", quranReaderLbl: "القرآن الكريم (تصفح كالكتاب)"
      },
      ur: {
        visHead: "ہوم پیج کے سیکشن دکھائیں / چھپائیں", visTicker: "نیوز ٹکر", visCurrency: "کرنسی ریٹس (NOK / USD / EUR)",
        visWisdom: "روزانہ یاددہانی اور اذکار باکس", visIcons: "فوری رسائی آئیکونز",
        visPillars: "کمیونٹی اور اہم پروگرام سیکشن", visNews: "تازہ ترین خبریں اور سرگرمیاں",
        saveVis: "ترتیبات محفوظ کریں", commHead: "کمیونٹی سیکشن اور تین کارڈز میں ترمیم",
        secTitle: "سیکشن عنوان", secSub: "ذیلی تفصیل", cardShow: "یہ کارڈ ہوم پیج پر دکھائیں",
        cardIcon: "آئیکون", cardTitle: "کارڈ عنوان", cardDesc: "تفصیل", cardBtn: "بٹن کا متن",
        cardTarget: "ہدف ونڈو", saveComm: "کمیونٹی کارڈز محفوظ کریں (9 زبانیں)",
        pagesHead: "«مرکز کے بارے میں» اور «ہماری مسجد» کے متن میں ترمیم", aboutLbl: "«مرکز کے بارے میں»",
        mosqueLbl: "«ہماری مسجد»", savePages: "متن محفوظ کریں",
        icMosque: "مسجد", icAbout: "مرکز", icQuran: "قرآن / قرآن اسکول", icMember: "رکنیت / بورڈ",
        icBylaws: "آئین", icGallery: "گیلری", icVipps: "عطیات", icContact: "رابطہ", quranReaderLbl: "قرآنِ کریم"
      },
      fa: {
        visHead: "نمایش / مخفی کردن بخش‌های صفحه اصلی", visTicker: "نوار اخبار", visCurrency: "نرخ اسعار (NOK / USD / EUR)",
        visWisdom: "باکس اذکار و یادآوری روزانه", visIcons: "آیکون‌های دسترسی سریع",
        visPillars: "بخش جامعه و برنامه‌های اساسی", visNews: "آخرین اخبار و فعالیت‌ها",
        saveVis: "ذخیره تنظیمات نمایش", commHead: "ویرایش بخش جامعه و سه کارت اساسی",
        secTitle: "عنوان بخش", secSub: "توضیح کوتاه", cardShow: "نمایش این کارت در صفحه اصلی",
        cardIcon: "آیکون", cardTitle: "عنوان کارت", cardDesc: "توضیح", cardBtn: "متن دکمه",
        cardTarget: "پنجره هدف", saveComm: "ذخیره کارت‌های جامعه (۹ زبان)",
        pagesHead: "ویرایش متن «درباره مرکز» و «مسجد ما»", aboutLbl: "«درباره مرکز»",
        mosqueLbl: "«مسجد ما»", savePages: "ذخیره متن صفحات",
        icMosque: "مسجد", icAbout: "مرکز", icQuran: "قرآن / مکتب قرآن", icMember: "عضویت / هیئت مدیره",
        icBylaws: "اساسنامه", icGallery: "گالری", icVipps: "کمک مالی", icContact: "تماس", quranReaderLbl: "قرآن کریم"
      },
      ps: {
        visHead: "د اصلي پاڼې برخې ښودل / پټول", visTicker: "د خبرونو پټۍ", visCurrency: "د اسعارو بیې (NOK / USD / EUR)",
        visWisdom: "د ورځنیو اذکارو بکس", visIcons: "د چټک لاسرسي آیکونونه",
        visPillars: "د ټولنې او بنسټیزو فعالیتونو برخه", visNews: "وروستي خبرونه او فعالیتونه",
        saveVis: "د ښودنې ترتیبات ثبتول", commHead: "د ټولنې برخه او درې کارډونه سمول",
        secTitle: "د برخې سرلیک", secSub: "لنډه تشریح", cardShow: "دا کارډ په اصلي پاڼه کې وښایاست",
        cardIcon: "آیکون", cardTitle: "د کارډ سرلیک", cardDesc: "تشریح", cardBtn: "د تڼۍ متن",
        cardTarget: "موخه کړکۍ", saveComm: "د ټولنې کارډونه ثبتول (۹ ژبې)",
        pagesHead: "د «مرکز په اړه» او «زموږ جومات» متنونه سمول", aboutLbl: "«د مرکز په اړه»",
        mosqueLbl: "«زموږ جومات»", savePages: "متنونه ثبت کړئ",
        icMosque: "جومات", icAbout: "مرکز", icQuran: "قرآن / قرآن مدرسه", icMember: "غړیتوب / پلاوی",
        icBylaws: "اساسنامه", icGallery: "ګالري", icVipps: "مرستې", icContact: "اړیکه", quranReaderLbl: "قرآن کریم"
      },
      so: {
        visHead: "Muuji / Qari Qaybaha Bogga Hore", visTicker: "Xariijinta Wararka", visCurrency: "Sarifka Lacagaha (NOK / USD / EUR)",
        visWisdom: "Sanduuqa Dikriga & Xusuusinta", visIcons: "Astaamaha Degdegga ah",
        visPillars: "Qaybta Bulshada & Hawlaha", visNews: "Qaybta Wararka & Hawlaha",
        saveVis: "Kaydi muuqashada", commHead: "Wax ka beddel qaybta bulshada & 3 kaar",
        secTitle: "Cinwaanka qaybta", secSub: "Qoraalka hoose", cardShow: "Ka muuji kaarkan bogga hore",
        cardIcon: "Astaanta", cardTitle: "Cinwaanka kaarka", cardDesc: "Sharaxaadda", cardBtn: "Qoraalka badhanka",
        cardTarget: "Daqadda bartilmaameedka", saveComm: "Kaydi kaararka (9 luqadood)",
        pagesHead: "Wax ka beddel «Nagu saabsan» & «Masjidkeenna»", aboutLbl: "Qoraalka «Nagu saabsan»",
        mosqueLbl: "Qoraalka «Masjidkeenna»", savePages: "Kaydi qoraallada",
        icMosque: "Masjid", icAbout: "Xarunta", icQuran: "Quraanka / Dugsiga", icMember: "Xubin / Guddi",
        icBylaws: "Xeerarka", icGallery: "Sawirro", icVipps: "Tabaruc", icContact: "Xiriir", quranReaderLbl: "Quraanka Kariimka"
      },
      tr: {
        visHead: "Ana Sayfa Bölümlerini Göster / Gizle", visTicker: "Haber Bandı", visCurrency: "Döviz Kurları (NOK / USD / EUR)",
        visWisdom: "Günlük Hatırlatma & Zikir Kutusu", visIcons: "Hızlı Erişim Simgeleri",
        visPillars: "«Topluluğumuz & Temel Faaliyetler» Bölümü", visNews: "«Son Haberler & Etkinlikler» Bölümü",
        saveVis: "Görünürlüğü Kaydet", commHead: "Topluluk Bölümünü ve 3 Kartı Düzenle",
        secTitle: "Bölüm Başlığı", secSub: "Bölüm Alt Başlığı", cardShow: "Bu kartı ana sayfada göster",
        cardIcon: "Simge", cardTitle: "Kart Başlığı", cardDesc: "Açıklama", cardBtn: "Düğme Metni",
        cardTarget: "Hedef Pencere", saveComm: "Topluluk Kartlarını Kaydet (9 dil)",
        pagesHead: "«Hakkımızda» ve «Camimiz» Metinlerini Düzenle", aboutLbl: "«Hakkımızda» Metni",
        mosqueLbl: "«Camimiz» Metni", savePages: "Metinleri Kaydet",
        icMosque: "Cami", icAbout: "Merkez", icQuran: "Kur'an / Kur'an Okulu", icMember: "Üyelik / Yönetim",
        icBylaws: "Tüzük", icGallery: "Galeri", icVipps: "Bağış", icContact: "İletişim", quranReaderLbl: "Kur'an-ı Kerim"
      },
      ku: {
        visHead: "Beşên Serûpelê Nîşan Bide / Veşêre", visTicker: "Şerîta Nûçeyan", visCurrency: "Nirxên Diravan (NOK / USD / EUR)",
        visWisdom: "Qutiya Zikir û Bîranînan", visIcons: "Îkonên Bilez",
        visPillars: "Beşa Civak û Çalakiyên Sereke", visNews: "Beşa Nûçe û Çalakiyan",
        saveVis: "Mîhengan tomar bike", commHead: "Beşa Civakê û 3 Kartan Biguherîne",
        secTitle: "Sernavê Beşê", secSub: "Binnivîs", cardShow: "Vê kartê li serûpelê nîşan bide",
        cardIcon: "Îkon", cardTitle: "Sernavê Kartê", cardDesc: "Danasîn", cardBtn: "Nivîsa Bişkokê",
        cardTarget: "Pencereya Armanc", saveComm: "Kartan tomar bike (9 ziman)",
        pagesHead: "Nivîsên «Derbarê Navendê» û «Mizgefta Me» Biguherîne", aboutLbl: "«Derbarê Navendê»",
        mosqueLbl: "«Mizgefta Me»", savePages: "Nivîsan tomar bike",
        icMosque: "Mizgeft", icAbout: "Navend", icQuran: "Qur'an / Dibistan", icMember: "Endam / Deste",
        icBylaws: "Rêzikname", icGallery: "Galerî", icVipps: "Bexş", icContact: "Têkilî", quranReaderLbl: "Qur'ana Pîroz"
      }
    };
    const L = COMM_I18N[lang] || COMM_I18N.nb;

    const iconChoices = [
      ["images/icon-mosque.png", L.icMosque],
      ["images/icon-about.png", L.icAbout],
      ["images/icon-quran-book.png", L.icQuran],
      ["images/icon-member.png", L.icMember],
      ["images/icon-bylaws.png", L.icBylaws],
      ["images/icon-gallery.png", L.icGallery],
      ["images/icon-vipps.png", L.icVipps],
      ["images/icon-encyclopedia.png", "Islamic Encyclopedia"],
      ["images/icon-deals.png", "Harstad Deals"],
      ["images/icon-harstad-guide.png", "Harstad & Halal"],
      ["images/icon-janazah.png", "Janazah"],
      ["images/icon-zakat.png", "Zakat & Fitr"],
      ["images/icon-contact.png", L.icContact]
    ];

    const modalChoices = [
      ["modal-about", tMain("ddAbout")],
      ["modal-board", tMain("ddBoard")],
      ["modal-quran-reader", L.quranReaderLbl],
      ["modal-quran-school", tMain("ddQuranSchool")],
      ["modal-mosque", tMain("ddMosque")],
      ["modal-gallery", tMain("ddGallery")],
      ["modal-bylaws", tMain("ddBylaws")],
      ["modal-membership", tMain("navMember")],
      ["modal-donate", tMain("btnDonate")],
      ["modal-encyclopedia", "Islamic Encyclopedia & Northern Norway"],
      ["modal-deals", "Harstad Deals & Discounts"],
      ["modal-harstad-guide", "Harstad Guide / Halal"],
      ["modal-janazah", "Janazah / Gravferd"],
      ["modal-zakat", "Zakat & Fitr Calculator"],
      ["modal-contact", tMain("navContact")]
    ];

    const pillarCardsEditor = (cs.pillars || []).map((pl, idx) => `
      <div style="border:1.5px solid var(--border);border-radius:12px;padding:12px;margin-bottom:12px;background:${pl.visible !== false ? "#ffffff" : "#f8fafc"};opacity:${pl.visible !== false ? "1" : "0.75"};">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <strong style="color:var(--andalus-royal);display:inline-flex;align-items:center;gap:8px;">
            <img src="${escapeHtml(pl.icon || "images/icon-about.png")}" style="width:28px;height:28px;object-fit:contain;" />
            #${idx + 1}: ${escapeHtml(pickLang(pl.title, lang))}
          </strong>
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;font-weight:800;cursor:pointer;color:var(--andalus-deep);">
            <input type="checkbox" class="adm-pl-vis" data-idx="${idx}" ${pl.visible !== false ? "checked" : ""} />
            <span>${escapeHtml(L.cardShow)}</span>
          </label>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(L.cardIcon)}</label>
            <select class="form-control adm-pl-icon" data-idx="${idx}">
              ${iconChoices.map(([v, t]) => `<option value="${v}" ${pl.icon === v ? "selected" : ""}>${escapeHtml(t)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.cardTarget)}</label>
            <select class="form-control adm-pl-target" data-idx="${idx}">
              ${modalChoices.map(([v, t]) => `<option value="${v}" ${pl.modalTarget === v ? "selected" : ""}>${escapeHtml(t)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.cardTitle)} (${lang.toUpperCase()})</label>
            <input type="text" class="form-control adm-pl-title" data-idx="${idx}" value="${escapeHtml(pickLang(pl.title, lang))}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.cardBtn)} (${lang.toUpperCase()})</label>
            <input type="text" class="form-control adm-pl-btn" data-idx="${idx}" value="${escapeHtml(pickLang(pl.btnLabel, lang))}" />
          </div>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label>${escapeHtml(L.cardDesc)} (${lang.toUpperCase()})</label>
          <textarea rows="2" class="form-control adm-pl-desc" data-idx="${idx}">${escapeHtml(pickLang(pl.desc, lang))}</textarea>
        </div>
      </div>
    `).join("");

    // Strip basic <p> tags for clean plain editing while supporting multi-paragraph text
    function htmlToPlain(h) {
      return String(h || "")
        .replace(/<\/p>\s*<p>/gi, "\n\n")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/li>/gi, "\n")
        .replace(/<li[^>]*>/gi, "• ")
        .replace(/<[^>]+>/g, "")
        .trim();
    }

    function plainToHtml(txt) {
      const lines = String(txt || "").split(/\n+/).map(s => s.trim()).filter(Boolean);
      return lines.map(l => `<p>${escapeHtml(l)}</p>`).join("");
    }

    box.innerHTML = `
      <!-- 1. Unified Visibility Redirect (eliminates duplicate toggles; single source of truth in adm-display) -->
      ${hasPermission("adm-display") ? `<div class="adm-vis-redirect-bar">
        <span>👁️ <strong>${escapeHtml(L.visHead)}</strong></span>
        <button type="button" class="btn btn-outline btn-sm" id="adm-comm-open-display">${escapeHtml(({nb:"Åpne «Visning & innhold» →",en:"Open «Display & Visibility» →",ar:"فتح تبويب «العرض والظهور» الموحّد ←",ur:"«ڈسپلے اور ظہور» ٹیب کھولیں ←",fa:"گشودن تب «نمایش و محتوا» ←",ps:"د «ښکارېدل او منځپانګه» برخه خلاص کړئ ←",so:"Fur «Muuqashada & Waxa ku qoran» →",tr:"«Görünürlük & Gösterim» Sekmesini Aç →",ku:"Beşa «Xuyabûn û Nîşandan» Veke →"})[lang] || "Open Display Control →")}</button>
      </div>` : ""}

      <!-- 2. Community Overview Heading & 3 Editable Cards -->
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">🏛️ ${escapeHtml(L.commHead)}</h4>
      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(L.secTitle)} (${lang.toUpperCase()})</label><input type="text" id="adm-cs-title" class="form-control" value="${escapeHtml(pickLang(cs.title, lang))}" /></div>
        <div class="form-group"><label>${escapeHtml(L.secSub)} (${lang.toUpperCase()})</label><input type="text" id="adm-cs-sub" class="form-control" value="${escapeHtml(pickLang(cs.subtitle, lang))}" /></div>
      </div>

      ${pillarCardsEditor}

      <div id="adm-comm-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-gold" id="adm-save-comm">${escapeHtml(L.saveComm)}</button>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 3. About & Mosque Modal Texts -->
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">📝 ${escapeHtml(L.pagesHead)}</h4>
      <div class="form-group">
        <label>${escapeHtml(L.aboutLbl)} (${lang.toUpperCase()})</label>
        <textarea rows="4" id="adm-pg-about" class="form-control">${escapeHtml(htmlToPlain(pickLang(STORE.staticPages.about, lang)))}</textarea>
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.mosqueLbl)} (${lang.toUpperCase()})</label>
        <textarea rows="4" id="adm-pg-mosque" class="form-control">${escapeHtml(htmlToPlain(pickLang(STORE.staticPages.mosque, lang)))}</textarea>
      </div>
      <button type="button" class="btn btn-primary" id="adm-save-pages">${escapeHtml(L.savePages)}</button>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 4. Unified Mosque Management Hub (Jumuah/Iqamah + Vision/Blueprints + Execution Phases + Archive) -->
      <div id="adm-mosque-hub-bar" class="adm-mq-hub-strip">
        <strong class="adm-mq-hub-title">🕌 ${escapeHtml(({nb:"Samlet moskéstyring",en:"Unified Mosque Hub",ar:"إدارة المسجد الموحّدة",ur:"مسجد کا جامع انتظام",fa:"مدیریت یکپارچه مسجد",ps:"د جومات یوموټی اداره",so:"Maamulka Mideysan ee Masjidka",tr:"Birleşik Cami Yönetimi",ku:"Rêveberiya Yekgirtî ya Mizgeftê"})[lang] || "Mosque Hub")}:</strong>
        <button type="button" class="btn btn-outline btn-sm adm-mq-hub-jump" data-mq-jump="#adm-sec-mosque-prayers">🕌 ${escapeHtml(({nb:"Fredagsbønn & Iqamah",en:"Jumuah & Iqamah",ar:"الجمعة والإقامة",ur:"جمعہ و اقامت",fa:"جمعه و اقامه",ps:"جمعه او اقامت",so:"Jimce & Iqaamad",tr:"Cuma & İkamet",ku:"Înî & Îqamet"})[lang] || "Jumuah")}</button>
        <button type="button" class="btn btn-outline btn-sm adm-mq-hub-jump" data-mq-jump="#adm-mosque-plan-box">📐 ${escapeHtml(({nb:"Visjon & tegninger",en:"Vision & Plans",ar:"الرؤية والمخططات",ur:"وژن اور نقشے",fa:"چشم‌انداز و نقشه‌ها",ps:"لید او نقشې",so:"Aragtida & Naqshadaha",tr:"Vizyon & Planlar",ku:"Dîtin & Plan"})[lang] || "Plans")}</button>
        <button type="button" class="btn btn-outline btn-sm adm-mq-hub-jump" data-mq-jump="#adm-sec-mosque-phases">📋 ${escapeHtml(({nb:"Faser & fremdrift (%)",en:"Phases & Progress (%)",ar:"مراحل الصيانة (%)",ur:"مراحل اور پیشرفت (%)",fa:"مراحل بازسازی (%)",ps:"مرحلې او پرمختګ (%)",so:"Marxaladaha (%)",tr:"Aşamalar (%)",ku:"Qonax (%)"})[lang] || "Phases")}</button>
        <button type="button" class="btn btn-outline btn-sm adm-mq-hub-jump" data-mq-jump="#adm-annual-archive-box">📂 ${escapeHtml(({nb:"Årsarkiv",en:"Annual Archive",ar:"الأرشيف السنوي",ur:"سالانہ آرکائیو",fa:"آرشیو سالانه",ps:"کلنی آرشیف",so:"Kaydka Sanadlaha",tr:"Yıllık Arşiv",ku:"Arşîva Salane"})[lang] || "Archive")}</button>
      </div>
      <div id="adm-mosque-prayers-box"></div>
      <div id="adm-mosque-plan-box"></div>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 5. Annual Financial Transparency & General Assembly Archive Manager -->
      <div id="adm-annual-archive-box"></div>
    `;

    const openDispBtn = document.getElementById("adm-comm-open-display");
    if (openDispBtn) openDispBtn.addEventListener("click", () => {
      jumpToAdminTarget("adm-display", "", false);
    });

    document.getElementById("adm-save-comm").addEventListener("click", async () => {
      resetTranslateReport();
      const st = document.getElementById("adm-comm-status");
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }

      const newSecTitle = document.getElementById("adm-cs-title").value.trim();
      const newSecSub = document.getElementById("adm-cs-sub").value.trim();
      if (newSecTitle && newSecTitle !== pickLang(cs.title, lang)) {
        cs.title = await autoTranslateToAllLangs(newSecTitle, lang);
      }
      if (newSecSub && newSecSub !== pickLang(cs.subtitle, lang)) {
        cs.subtitle = await autoTranslateToAllLangs(newSecSub, lang);
      }

      for (let idx = 0; idx < (cs.pillars || []).length; idx++) {
        const pl = cs.pillars[idx];
        pl.visible = box.querySelector(`.adm-pl-vis[data-idx="${idx}"]`).checked;
        pl.icon = box.querySelector(`.adm-pl-icon[data-idx="${idx}"]`).value;
        pl.modalTarget = box.querySelector(`.adm-pl-target[data-idx="${idx}"]`).value;

        const nt = box.querySelector(`.adm-pl-title[data-idx="${idx}"]`).value.trim();
        const nd = box.querySelector(`.adm-pl-desc[data-idx="${idx}"]`).value.trim();
        const nb = box.querySelector(`.adm-pl-btn[data-idx="${idx}"]`).value.trim();

        if (nt && nt !== pickLang(pl.title, lang)) pl.title = await autoTranslateToAllLangs(nt, lang);
        if (nd && nd !== pickLang(pl.desc, lang)) pl.desc = await autoTranslateToAllLangs(nd, lang);
        if (nb && nb !== pickLang(pl.btnLabel, lang)) pl.btnLabel = await autoTranslateToAllLangs(nb, lang);
      }

      const cWarn = formatTranslateWarning(lang);
      saveStore(false, ["settings"]);
      renderAdmCommunity();
      const st2 = document.getElementById("adm-comm-status");
      if (st2) {
        st2.className = cWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st2.style.display = "block";
        st2.textContent = cWarn || ("✅ " + tAdm("savedOk"));
      }
    });

    const origAbPlain = htmlToPlain(pickLang(STORE.staticPages.about, lang));
    const origMoPlain = htmlToPlain(pickLang(STORE.staticPages.mosque, lang));
    document.getElementById("adm-save-pages").addEventListener("click", async () => {
      resetTranslateReport();
      const st = document.getElementById("adm-comm-status");
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
      const abTxt = document.getElementById("adm-pg-about").value.trim();
      const moTxt = document.getElementById("adm-pg-mosque").value.trim();
      if (abTxt && abTxt !== origAbPlain) {
        const trAb = await autoTranslateToAllLangs(abTxt, lang);
        const abObj = {};
        LANGS.forEach(l => { abObj[l] = plainToHtml(trAb[l]); });
        STORE.staticPages.about = abObj;
      }
      if (moTxt && moTxt !== origMoPlain) {
        const trMo = await autoTranslateToAllLangs(moTxt, lang);
        const moObj = {};
        LANGS.forEach(l => { moObj[l] = plainToHtml(trMo[l]); });
        STORE.staticPages.mosque = moObj;
      }
      const pWarn = formatTranslateWarning(lang);
      saveStore(false, ["staticPages"]);
      if (st) {
        st.className = pWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = pWarn || ("✅ " + tAdm("savedOk"));
      }
    });

    // Unified Mosque Hub quick jump buttons
    box.querySelectorAll(".adm-mq-hub-jump").forEach(btn => {
      btn.addEventListener("click", () => {
        const sel = btn.dataset.mqJump;
        const targetEl = sel ? document.querySelector(sel) : null;
        if (!targetEl) return;
        const det = targetEl.tagName === "DETAILS" ? targetEl : targetEl.closest("details");
        if (det) det.open = true;
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        targetEl.classList.remove("adm-jump-highlight");
        void targetEl.offsetWidth;
        targetEl.classList.add("adm-jump-highlight");
        setTimeout(() => targetEl.classList.remove("adm-jump-highlight"), 2200);
      });
    });

    // Render Unified Mosque Prayer Operations Card (Jumuah Time + Iqamah Offsets)
    (function renderMosquePrayersEditor() {
      const pWrap = document.getElementById("adm-mosque-prayers-box");
      if (!pWrap) return;
      const MQP_9 = {
        nb: { head: "🕌 Fredagsbønn (Jumuah) & Iqamah-tider (minutter etter Adhan)", jum: "Fredagsbønn (Jumuah kl.)", fajr: "Fajr (+min)", dhuhr: "Dhuhr (+min)", asr: "Asr (+min)", maghrib: "Maghrib (+min)", isha: "Isha (+min)", save: "💾 Lagre bønn- og Iqamah-tider", note: "Endringer her oppdaterer bønnekortet på forsiden automatisk for alle 9 språk." },
        en: { head: "🕌 Friday Prayer (Jumuah) & Iqamah Offsets (minutes after Adhan)", jum: "Jumuah Time (HH:MM)", fajr: "Fajr (+min)", dhuhr: "Dhuhr (+min)", asr: "Asr (+min)", maghrib: "Maghrib (+min)", isha: "Isha (+min)", save: "💾 Save Jumuah & Iqamah Times", note: "Changes update the live homepage prayer card automatically across all 9 languages." },
        ar: { head: "🕌 أوقات صلاة الجمعة ودقائق الإقامة بعد الأذان", jum: "توقيت صلاة الجمعة (مثال 12:30)", fajr: "إقامة الفجر (+دقيقة)", dhuhr: "إقامة الظهر (+دقيقة)", asr: "إقامة العصر (+دقيقة)", maghrib: "إقامة المغرب (+دقيقة)", isha: "إقامة العشاء (+دقيقة)", save: "💾 حفظ توقيت الجمعة والإقامة", note: "يُحدّث التعديل بطاقة مواقيت الصلاة في الصفحة الرئيسية تلقائياً لجميع اللغات التسع." },
        ur: { head: "🕌 نمازِ جمعہ اور اقامت کے اوقات (اذان کے بعد منٹ)", jum: "نمازِ جمعہ کا وقت", fajr: "فجر (+منٹ)", dhuhr: "ظہر (+منٹ)", asr: "عصر (+منٹ)", maghrib: "مغرب (+منٹ)", isha: "عشاء (+منٹ)", save: "💾 جمعہ اور اقامت محفوظ کریں", note: "تبدیلیاں ہوم پیج کے نماز کارڈ پر خودکار طور پر نافذ ہو جائیں گی۔" },
        fa: { head: "🕌 زمان نماز جمعه و فاصله اقامه پس از اذان (دقیقه)", jum: "ساعت نماز جمعه", fajr: "فجر (+دقیقه)", dhuhr: "ظهر (+دقیقه)", asr: "عصر (+دقیقه)", maghrib: "مغرب (+دقیقه)", isha: "عشا (+دقیقه)", save: "💾 ذخیره زمان جمعه و اقامه", note: "تغییرات به‌صورت خودکار در کارت اوقات شرعی صفحه اصلی اعمال می‌شود." },
        ps: { head: "🕌 د جمعې لمانځه وخت او د اقامت دقیقې (له اذان وروسته)", jum: "د جمعې وخت", fajr: "سهار (+دقیقې)", dhuhr: "ماسپښین (+دقیقې)", asr: "مازیګر (+دقیقې)", maghrib: "ماښام (+دقیقې)", isha: "ماخوستن (+دقیقې)", save: "💾 د جمعې او اقامت وخت ثبت کړئ", note: "بدلونونه په اتومات ډول د اصلي پاڼې د لمانځه کارت تازه کوي." },
        so: { head: "🕌 Waqtiga Salaadda Jimcaha & Daqiiqadaha Iqaamada", jum: "Waqtiga Jimcaha", fajr: "Fajr (+daq)", dhuhr: "Dhuhr (+daq)", asr: "Asr (+daq)", maghrib: "Maghrib (+daq)", isha: "Isha (+daq)", save: "💾 Kaydi Jimcaha & Iqaamada", note: "Isbeddeladu si toos ah ayay uga muuqdaan bogga hore." },
        tr: { head: "🕌 Cuma Namazı Vakti & İkamet Dakikaları (Ezandan Sonra)", jum: "Cuma Vakti (SS:DD)", fajr: "Sabah (+dk)", dhuhr: "Öğle (+dk)", asr: "İkindi (+dk)", maghrib: "Akşam (+dk)", isha: "Yatsı (+dk)", save: "💾 Cuma & İkamet Vakitlerini Kaydet", note: "Değişiklikler ana sayfadaki namaz kartını otomatik günceller." },
        ku: { head: "🕌 Dema Nimêja Înê & Deqîqeyên Îqametê (Piştî Ezanê)", jum: "Dema Înê", fajr: "Fecr (+deq)", dhuhr: "Nîvro (+deq)", asr: "Esr (+deq)", maghrib: "Mexrîb (+deq)", isha: "Îşa (+deq)", save: "💾 Demên Înê û Îqametê Tomar bike", note: "Guhertin yekser li ser karta nimêjê ya rûpela sereke xuya dibin." }
      };
      const MP = MQP_9[lang] || MQP_9.nb;
      const st = STORE.settings || {};
      const baseIq = (window.TawkitEngine && typeof window.TawkitEngine.getIqamahOffsets === "function")
        ? window.TawkitEngine.getIqamahOffsets()
        : { fajr: 20, dhuhr: 15, asr: 15, maghrib: 5, isha: 15 };
      const curIq = { ...baseIq, ...(st.iqamahOffsets || {}) };
      const curJum = st.jumuahTime || "12:30";

      pWrap.innerHTML = `
        <details id="adm-sec-mosque-prayers" style="border:1.5px solid #cbd7e6;border-radius:14px;padding:13px 14px;background:#f8fbff;margin-bottom:14px;">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.94rem;">${escapeHtml(MP.head)} <span class="badge-pill" style="margin-inline-start:6px;background:#fef3c7;color:#92400e;" dir="ltr">${escapeHtml(curJum)}</span></summary>
          <p style="font-size:0.81rem;color:#475569;margin:8px 0 10px;">${escapeHtml(MP.note)}</p>
          <div class="adm-iq-grid">
            <div class="form-group"><label>${escapeHtml(MP.jum)}</label><input type="text" id="adm-mq-jumuah" class="form-control" dir="ltr" value="${escapeHtml(curJum)}" placeholder="12:30" /></div>
            <div class="form-group"><label>${escapeHtml(MP.fajr)}</label><input type="number" id="adm-iq-fajr" class="form-control" dir="ltr" min="0" max="60" value="${Number(curIq.fajr) || 0}" /></div>
            <div class="form-group"><label>${escapeHtml(MP.dhuhr)}</label><input type="number" id="adm-iq-dhuhr" class="form-control" dir="ltr" min="0" max="60" value="${Number(curIq.dhuhr) || 0}" /></div>
            <div class="form-group"><label>${escapeHtml(MP.asr)}</label><input type="number" id="adm-iq-asr" class="form-control" dir="ltr" min="0" max="60" value="${Number(curIq.asr) || 0}" /></div>
            <div class="form-group"><label>${escapeHtml(MP.maghrib)}</label><input type="number" id="adm-iq-maghrib" class="form-control" dir="ltr" min="0" max="60" value="${Number(curIq.maghrib) || 0}" /></div>
            <div class="form-group"><label>${escapeHtml(MP.isha)}</label><input type="number" id="adm-iq-isha" class="form-control" dir="ltr" min="0" max="60" value="${Number(curIq.isha) || 0}" /></div>
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="adm-mq-save-prayers">${escapeHtml(MP.save)}</button>
        </details>
      `;
      const savePrBtn = document.getElementById("adm-mq-save-prayers");
      if (savePrBtn) savePrBtn.addEventListener("click", () => {
        const rawJ = (document.getElementById("adm-mq-jumuah").value || "").trim();
        const validJ = /^\d{1,2}:\d{2}$/.test(rawJ) ? rawJ : "12:30";
        const clampIq = (id, def) => {
          const v = Math.round(Number(document.getElementById(id).value));
          return Number.isFinite(v) ? Math.max(0, Math.min(60, v)) : def;
        };
        STORE.settings = STORE.settings || {};
        STORE.settings.jumuahTime = validJ;
        STORE.settings.iqamahOffsets = {
          fajr: clampIq("adm-iq-fajr", 20),
          dhuhr: clampIq("adm-iq-dhuhr", 15),
          asr: clampIq("adm-iq-asr", 15),
          maghrib: clampIq("adm-iq-maghrib", 5),
          isha: clampIq("adm-iq-isha", 15)
        };
        logAdminAction("mosque_prayers_save", `Jumuah ${validJ}`);
        saveStore(false, ["settings"]);
        notifyQuickSaved();
        renderMosquePrayersEditor();
      });
    })();

    // Render Mosque Renovation Vision, Blueprints & Phases Editor
    (function renderMosqueRenovationEditor() {
      const wrap = document.getElementById("adm-mosque-plan-box");
      if (!wrap) return;
      hydrateCommunityToolsDefaults(STORE);
      const mr = STORE.settings.mosqueRenovation;
      const phases = Array.isArray(mr.phases) ? mr.phases : [];
      const editPh = editingMosquePhaseId ? phases.find(p => p.id === editingMosquePhaseId) : null;

      const MQ_ADM = {
        nb: {
          head: "🏗️ Prosjekt: Vedlikehold & fremtidig utforming av moskeen (Plan & tegninger)",
          intro: "Rediger fremtidsvisjon, last opp innvendig og utvendig plantegning (bilde eller 3D-skisse), last opp PDF-tegninger og oppdater fremdriften i hver fase (auto-oversettes til alle 9 språk).",
          visLbl: "Overordnet visjon etter ferdigstilt vedlikehold",
          intImgLbl: "Innvendig plantegning / 3D-bilde (valgfritt – erstatter standard skisse)",
          intDescLbl: "Forklaring av innvendig planløsning",
          extImgLbl: "Utvendig plan / fasadetegning (valgfritt – erstatter standard skisse)",
          extDescLbl: "Forklaring av utvendig oppgradering & fasade",
          planIntroLbl: "Forklaring av gjennomføringsplan, dugnad & styring",
          pdfLbl: "Fullstendige tegninger / prosjektplan (PDF – valgfritt)",
          saveTexts: "💾 Lagre visjon, planer & tekst (9 språk)",
          phHead: "📋 Faser i gjennomføringsplanen",
          phTitle: "Fasetittel", phTime: "Fase / Tidsrom (f.eks. Fase 1 / Q2 2026)",
          phStatus: "Status", stDone: "✅ Fullført", stProg: "🔨 Pågår", stPlan: "🗓️ Planlagt",
          phPct: "Fremdrift (%)", phDesc: "Detaljert beskrivelse av fasen",
          phSave: "Lagre fase (9 språk)", phNew: "+ Ny fase"
        },
        en: {
          head: "🏗️ Mosque Renovation Project (Vision, Interior/Exterior Plans & Roadmap)",
          intro: "Edit the post-renovation vision, upload interior & exterior floorplans/renders, attach an architectural PDF, and manage implementation phases (auto-translated to all 9 languages).",
          visLbl: "Post-Renovation Vision Overview",
          intImgLbl: "Interior Floorplan / 3D Render (optional – replaces default schematic)",
          intDescLbl: "Interior Floorplan Explanation",
          extImgLbl: "Exterior Plan / Facade Image (optional – replaces default schematic)",
          extDescLbl: "Exterior Upgrade & Facade Explanation",
          planIntroLbl: "Implementation Strategy, Contractors & Governance Explanation",
          pdfLbl: "Full Architectural Blueprints / Plan PDF (optional)",
          saveTexts: "💾 Save Vision & Plan Texts (9 langs)",
          phHead: "📋 Implementation Plan Phases",
          phTitle: "Phase Title", phTime: "Phase / Timeframe (e.g. Phase 1 / Q2 2026)",
          phStatus: "Status", stDone: "✅ Completed", stProg: "🔨 In Progress", stPlan: "🗓️ Planned",
          phPct: "Progress (%)", phDesc: "Phase Details",
          phSave: "Save Phase (9 langs)", phNew: "+ New Phase"
        },
        ar: {
          head: "🏗️ مشروع صيانة وتطوير المسجد بالكامل (الرؤية، المخطط الداخلي والخارجي، وخطة التنفيذ)",
          intro: "يمكنك هنا تعديل الرؤية المستقبلية للمسجد، ورفع صور المخطط الداخلي والمخطط الخارجي (أو التصاميم ثلاثية الأبعاد)، وإرفاق ملف PDF للمخططات الهندسية، وإدارة مراحل خطة التنفيذ ونسبة الإنجاز لكل مرحلة (تُترجم تلقائياً لجميع اللغات التسع).",
          visLbl: "نص الرؤية المستقبلية للمسجد بعد إكمال الصيانة",
          intImgLbl: "صورة المخطط الداخلي أو التصميم (اختياري — يحلّ محل الرسم التوضيحي الافتراضي)",
          intDescLbl: "شرح المخطط الداخلي وتوزيع القاعات",
          extImgLbl: "صورة المخطط الخارجي أو الواجهة (اختياري — يحلّ محل الرسم التوضيحي الافتراضي)",
          extDescLbl: "شرح المخطط الخارجي وتجديد الواجهة",
          planIntroLbl: "شرح الخطة الموضوعة لتنفيذ الصيانة والحوكمة والشفافية",
          pdfLbl: "ملف PDF للمخططات الهندسية أو خطة الصيانة (اختياري)",
          saveTexts: "💾 حفظ الرؤية ونصوص المخططات والخطة (9 لغات)",
          phHead: "📋 مراحل خطة التنفيذ ونسب الإنجاز",
          phTitle: "عنوان المرحلة", phTime: "رقم المرحلة / الإطار الزمني (مثال: المرحلة 1 أو 2026)",
          phStatus: "الحالة", stDone: "✅ مكتملة", stProg: "🔨 قيد التنفيذ", stPlan: "🗓️ مخطط لها",
          phPct: "نسبة الإنجاز (%)", phDesc: "شرح تفاصيل وأعمال المرحلة",
          phSave: "حفظ المرحلة (9 لغات)", phNew: "+ مرحلة جديدة"
        },
        ur: {
          head: "🏗️ مسجد کی جامع مرمت اور مستقبل کا منصوبہ (نقشے اور عملدرآمد)",
          intro: "مستقبل کا وژن، اندرونی اور بیرونی نقشے (تصویر یا PDF) اور مراحل یہاں سے اپ ڈیٹ کریں (9 زبانوں میں خودکار ترجمہ)۔",
          visLbl: "مرمت کے بعد مسجد کا وژن",
          intImgLbl: "اندرونی نقشہ / تصویر (اختیاری)", intDescLbl: "اندرونی نقشے کی وضاحت",
          extImgLbl: "بیرونی نقشہ / عمارت کا منظر (اختیاری)", extDescLbl: "بیرونی منصوبے کی وضاحت",
          planIntroLbl: "عملدرآمد کی حکمتِ عملی اور شفافیت", pdfLbl: "مکمل نقشہ جات PDF (اختیاری)",
          saveTexts: "💾 وژن اور منصوبہ محفوظ کریں (9 زبانیں)",
          phHead: "📋 عملدرآمد کے مراحل", phTitle: "مرحلے کا عنوان", phTime: "مدت / مرحلہ",
          phStatus: "حیثیت", stDone: "✅ مکمل", stProg: "🔨 جاری", stPlan: "🗓️ منصوبہ بند",
          phPct: "پیش رفت (%)", phDesc: "مرحلے کی تفصیل", phSave: "مرحلہ محفوظ کریں", phNew: "+ نیا مرحلہ"
        },
        fa: {
          head: "🏗️ پلان جامع بازسازی و آینده مسجد (نقشه‌ها و مراحل اجرا)",
          intro: "چشم‌انداز آینده، نقشه‌های داخلی و بیرونی (تصویر یا PDF) و مراحل اجرا را اینجا مدیریت کنید (ترجمه خودکار به ۹ زبان).",
          visLbl: "چشم‌انداز مسجد پس از بازسازی",
          intImgLbl: "نقشه / تصویر داخلی (اختیاری)", intDescLbl: "توضیح نقشه داخلی",
          extImgLbl: "نقشه / نمای بیرونی (اختیاری)", extDescLbl: "توضیح پلان بیرونی",
          planIntroLbl: "استراتژی اجرا و شفافیت", pdfLbl: "فایل کامل نقشه‌ها PDF (اختیاری)",
          saveTexts: "💾 ذخیره چشم‌انداز و پلان (۹ زبان)",
          phHead: "📋 مراحل اجرایی", phTitle: "عنوان مرحله", phTime: "زمان / دوره",
          phStatus: "وضعیت", stDone: "✅ تکمیل‌شده", stProg: "🔨 در حال اجرا", stPlan: "🗓️ برنامه‌ریزی‌شده",
          phPct: "درصد پیشرفت (%)", phDesc: "توضیح مرحله", phSave: "ذخیره مرحله", phNew: "+ مرحله جدید"
        },
        ps: {
          head: "🏗️ د جومات د بیارغونې او راتلونکي بشپړ پلان (نقشې او مرحلې)",
          intro: "راتلونکی لید، داخلي او بهرنۍ نقشې (انځور یا PDF) او د پلي کولو مرحلې دلته تازه کړئ (۹ ژبو ته اتومات ژباړه).",
          visLbl: "له بیارغونې وروسته د جومات لید",
          intImgLbl: "داخلي نقشه / انځور (اختیاري)", intDescLbl: "د داخلي نقشې تشریح",
          extImgLbl: "بهرنۍ نقشه / نما (اختیاري)", extDescLbl: "د بهرني پلان تشریح",
          planIntroLbl: "د پلي کولو تګلاره او روڼتیا", pdfLbl: "بشپړ نقشې PDF (اختیاري)",
          saveTexts: "💾 لید او پلان ثبتول (۹ ژبې)",
          phHead: "📋 د پلي کولو مرحلې", phTitle: "د مرحلې سرلیک", phTime: "وخت / پړاو",
          phStatus: "حالت", stDone: "✅ بشپړ شو", stProg: "🔨 روان دی", stPlan: "🗓️ پلان شوی",
          phPct: "پرمختګ (%)", phDesc: "د مرحلې تشریح", phSave: "مرحله ثبت کړئ", phNew: "+ نوې مرحله"
        },
        so: {
          head: "🏗️ Mashruuca Dayactirka & Naqshadda Masjidka (Gudaha, Dibadda & Qorshaha)",
          intro: "Wax ka beddel aragtida mustaqbalka, soo geli naqshadaha gudaha iyo dibadda, oo maamul marxaladaha fulinta (9 luqadood).",
          visLbl: "Aragtida guud ee dayactirka kaddib",
          intImgLbl: "Sawirka naqshadda gudaha (ikhtiyaari)", intDescLbl: "Faahfaahinta naqshadda gudaha",
          extImgLbl: "Sawirka naqshadda dibadda (ikhtiyaari)", extDescLbl: "Faahfaahinta qorshaha dibadda",
          planIntroLbl: "Sharaxaadda qorshaha fulinta", pdfLbl: "Faylka PDF ee naqshadaha (ikhtiyaari)",
          saveTexts: "💾 Kaydi qorshaha (9 luqadood)",
          phHead: "📋 Marxaladaha fulinta", phTitle: "Cinwaanka marxaladda", phTime: "Waqtiga / Marxaladda",
          phStatus: "Xaaladda", stDone: "✅ Dhammaaday", stProg: "🔨 Socda", stPlan: "🗓️ Qorshaysan",
          phPct: "Horumarka (%)", phDesc: "Faahfaahinta marxaladda", phSave: "Kaydi marxaladda", phNew: "+ Marxalad cusub"
        },
        tr: {
          head: "🏗️ Cami Bakım & Yenileme Projesi (İç/Dış Planlar ve Uygulama Takvimi)",
          intro: "Yenileme sonrası vizyonu, iç/dış mimari plan görsellerini, PDF projeleri ve uygulama aşamalarını buradan yönetin (9 dile otomatik çeviri).",
          visLbl: "Yenileme Sonrası Vizyon Özeti",
          intImgLbl: "İç Mekân Planı / 3B Görsel (isteğe bağlı)", intDescLbl: "İç Mekân Planı Açıklaması",
          extImgLbl: "Dış Cephe / Plan Görseli (isteğe bağlı)", extDescLbl: "Dış Mekân Planı Açıklaması",
          planIntroLbl: "Uygulama Stratejisi ve Şeffaflık Açıklaması", pdfLbl: "Mimari Proje / Plan PDF (isteğe bağlı)",
          saveTexts: "💾 Vizyon ve Plan Metinlerini Kaydet (9 dil)",
          phHead: "📋 Uygulama Aşamaları", phTitle: "Aşama Başlığı", phTime: "Aşama / Zaman Aralığı",
          phStatus: "Durum", stDone: "✅ Tamamlandı", stProg: "🔨 Devam Ediyor", stPlan: "🗓️ Planlandı",
          phPct: "İlerleme (%)", phDesc: "Aşama Açıklaması", phSave: "Aşamayı Kaydet (9 dil)", phNew: "+ Yeni Aşama"
        },
        ku: {
          head: "🏗️ Projeya Nûjenkirina Mizgeftê (Plana Hundir/Derve û Qonaxên Pêkanînê)",
          intro: "Dîtina paşerojê, wêneyên planên hundir û derve, PDF û qonaxên pêkanînê li vir biguherîne (9 ziman).",
          visLbl: "Dîtina giştî piştî nûjenkirinê",
          intImgLbl: "Wêneyê plana hundir (bijarte)", intDescLbl: "Şîroveya plana hundir",
          extImgLbl: "Wêneyê plana derve (bijarte)", extDescLbl: "Şîroveya plana derve",
          planIntroLbl: "Şîroveya plana pêkanînê", pdfLbl: "Pelê PDF ê planan (bijarte)",
          saveTexts: "💾 Plan û nivîsan tomar bike (9 ziman)",
          phHead: "📋 Qonaxên pêkanînê", phTitle: "Sernavê qonaxê", phTime: "Qonax / Dem",
          phStatus: "Rewş", stDone: "✅ Temam bû", stProg: "🔨 Berdewam e", stPlan: "🗓️ Plankirî",
          phPct: "Pêşketin (%)", phDesc: "Hûrguliyên qonaxê", phSave: "Qonaxê tomar bike", phNew: "+ Qonaxa nû"
        }
      };
      const M = MQ_ADM[lang] || MQ_ADM.nb;
      const stBadge = (st) => st === "done" ? M.stDone : (st === "in_progress" ? M.stProg : M.stPlan);

      const phaseRows = phases.map((ph, idx) => `
        <tr>
          <td style="white-space:nowrap;">
            <strong>#${idx + 1}</strong> ${escapeHtml(ph.timeframe || "")}
            <div style="display:inline-flex;gap:3px;margin-inline-start:4px;">
              <button type="button" class="btn btn-outline btn-sm adm-mv-mqph" data-idx="${idx}" data-dir="-1" ${idx === 0 ? "disabled" : ""} style="padding:1px 5px;">▲</button>
              <button type="button" class="btn btn-outline btn-sm adm-mv-mqph" data-idx="${idx}" data-dir="1" ${idx === phases.length - 1 ? "disabled" : ""} style="padding:1px 5px;">▼</button>
            </div>
          </td>
          <td style="white-space:normal;min-width:160px;"><strong>${escapeHtml(pickLang(ph.title, lang))}</strong></td>
          <td style="white-space:nowrap;">
            <div style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;">
              <select class="form-control adm-mqph-qst" data-id="${ph.id}" style="width:auto;padding:3px 6px;font-size:0.78rem;">
                <option value="planned" ${ph.status === "planned" ? "selected" : ""}>${escapeHtml(M.stPlan)}</option>
                <option value="in_progress" ${ph.status === "in_progress" ? "selected" : ""}>${escapeHtml(M.stProg)}</option>
                <option value="done" ${ph.status === "done" ? "selected" : ""}>${escapeHtml(M.stDone)}</option>
              </select>
              <input type="number" class="form-control adm-mqph-qpct" data-id="${ph.id}" min="0" max="100" step="5" value="${Number(ph.progress || 0)}" style="width:68px;padding:3px 6px;font-size:0.8rem;" dir="ltr" />%
              <button type="button" class="btn btn-gold btn-sm adm-mqph-qsave" data-id="${ph.id}" title="💾" style="padding:3px 8px;">💾</button>
            </div>
          </td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm adm-edit-mqph" data-id="${ph.id}">${escapeHtml(tMain("btnEdit"))}</button>
            <button type="button" class="btn btn-danger btn-sm adm-del-mqph" data-id="${ph.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>
      `).join("");

      const mqLay = mr.layout || {};
      const MQ_LAY_9 = {
        nb: { head: "🎛️ Oppsett, rekkefølge & synlighet for «Moskeen etter vedlikehold»", visBan: "Vis visjonsboks", shInt: "Vis innvendig seksjon", shIntZ: "Vis innvendige kort", shExt: "Vis utvendig seksjon", shExtZ: "Vis utvendige kort", shSvg: "Vis standard skisse (SVG) hvis bilde mangler", shCta: "Vis støtteknapp (Doner)", ordLbl: "Rekkefølge", ordInt: "Innvendig først", ordExt: "Utvendig først", gridLbl: "Visningsformat", grStk: "Full bredde (over hverandre)", grTwo: "Side ved side (2 kolonner)", saveLay: "💾 Lagre oppsett" },
        en: { head: "🎛️ Layout, Order & Visibility for «Post-Renovation & Blueprints»", visBan: "Show Vision Banner", shInt: "Show Interior Plan", shIntZ: "Show Interior Facility Cards", shExt: "Show Exterior Plan", shExtZ: "Show Exterior Cards", shSvg: "Show Default SVG Schematic if No Photo", shCta: "Show Support / Donate CTA", ordLbl: "Section Order", ordInt: "Interior First", ordExt: "Exterior First", gridLbl: "Layout Style", grStk: "Stacked (Full Width)", grTwo: "Side by Side (2 Columns)", saveLay: "💾 Save Layout" },
        ar: { head: "🎛️ التحكم في هيكلة وترتيب وعرض قسم «المسجد بعد الصيانة والمخططات»", visBan: "إظهار صندوق الرؤية", shInt: "إظهار المخطط الداخلي", shIntZ: "إظهار بطاقات المرافق الداخلية", shExt: "إظهار المخطط الخارجي", shExtZ: "إظهار بطاقات الواجهة الخارجية", shSvg: "إظهار الرسم التخطيطي (SVG) عند عدم رفع صورة", shCta: "إظهار شريط الدعم والتبرع", ordLbl: "ترتيب العرض", ordInt: "المخطط الداخلي أولاً", ordExt: "المخطط الخارجي أولاً", gridLbl: "نمط التخطيط", grStk: "عرض كامل (عمودي)", grTwo: "عمودان متجاوران", saveLay: "💾 حفظ إعدادات التخطيط" },
        so: { head: "🎛️ Habaynta & Muuqashada Qorshaha Masjidka", visBan: "Muuji Aragtida", shInt: "Muuji Qorshaha Gudaha", shIntZ: "Muuji Kaararka Gudaha", shExt: "Muuji Qorshaha Dibadda", shExtZ: "Muuji Kaararka Dibadda", shSvg: "Muuji Sawirka SVG", shCta: "Muuji Badhanka Taageerada", ordLbl: "Kala-horreynta", ordInt: "Gudaha marka hore", ordExt: "Dibadda marka hore", gridLbl: "Qaabka", grStk: "Isku xiga", grTwo: "Is barbar yaal (2)", saveLay: "💾 Kaydi Habaynta" },
        tr: { head: "🎛️ «Yenileme & Planlar» Yerleşim, Sıralama ve Görünürlük Ayarları", visBan: "Vizyon Kutusunu Göster", shInt: "İç Planı Göster", shIntZ: "İç Alan Kartlarını Göster", shExt: "Dış Planı Göster", shExtZ: "Dış Alan Kartlarını Göster", shSvg: "Fotoğraf Yoksa Varsayılan SVG Şemayı Göster", shCta: "Destek/Bağış Çağrısını Göster", ordLbl: "Bölüm Sırası", ordInt: "Önce İç Plan", ordExt: "Önce Dış Plan", gridLbl: "Görünüm Düzeni", grStk: "Tam Genişlik (Alt Alta)", grTwo: "Yan Yana (2 Sütun)", saveLay: "💾 Yerleşimi Kaydet" },
        ku: { head: "🎛️ Sazkirina Rêz û Xuyabûna «Mizgeft piştî Nûjenkirinê»", visBan: "Qutiya Dîtinê Nîşan bide", shInt: "Plana Hundir Nîşan bide", shIntZ: "Kartên Hundir", shExt: "Plana Derve Nîşan bide", shExtZ: "Kartên Derve", shSvg: "Nexşeya SVG Nîşan bide", shCta: "Bişkoka Piştgiriyê", ordLbl: "Rêzkirin", ordInt: "Hundir pêşî", ordExt: "Derve pêşî", gridLbl: "Şêwaz", grStk: "Yek li ser yekî", grTwo: "Li kêleka hev (2)", saveLay: "💾 Sazkirinê Tomar bike" },
        ur: { head: "🎛️ «مرمت کے بعد مسجد اور نقشے» کی ترتیب اور ڈسپلے کنٹرول", visBan: "وژن باکس دکھائیں", shInt: "اندرونی نقشہ دکھائیں", shIntZ: "اندرونی سہولیات کارڈز", shExt: "بیرونی نقشہ دکھائیں", shExtZ: "بیرونی کارڈز", shSvg: "تصویر نہ ہونے پر SVG خاکہ دکھائیں", shCta: "عطیہ بٹن دکھائیں", ordLbl: "ترتیب", ordInt: "پہلے اندرونی نقشہ", ordExt: "پہلے بیرونی نقشہ", gridLbl: "لے آؤٹ", grStk: "مکمل چوڑائی", grTwo: "دو کالم ساتھ ساتھ", saveLay: "💾 ترتیب محفوظ کریں" },
        fa: { head: "🎛️ تنظیمات چیدمان، ترتیب و نمایش «مسجد پس از بازسازی و نقشه‌ها»", visBan: "نمایش کادر چشم‌انداز", shInt: "نمایش نقشه داخلی", shIntZ: "نمایش کارت‌های داخلی", shExt: "نمایش نقشه بیرونی", shExtZ: "نمایش کارت‌های بیرونی", shSvg: "نمایش طرح پیش‌فرض SVG بدون عکس", shCta: "نمایش نوار حمایت مالی", ordLbl: "ترتیب نمایش", ordInt: "ابتدا نقشه داخلی", ordExt: "ابتدا نقشه بیرونی", gridLbl: "چیدمان", grStk: "تمام‌عرض (عمودی)", grTwo: "دو ستون کنار هم", saveLay: "💾 ذخیره چیدمان" },
        ps: { head: "🎛️ د «جومات تر بیارغونې وروسته او نقشې» د ترتیب او ښکارېدو کنټرول", visBan: "د لید بکس وښایاست", shInt: "داخلي نقشه وښایاست", shIntZ: "د داخلي برخو کارتونه", shExt: "بهرنۍ نقشه وښایاست", shExtZ: "د بهرنۍ برخې کارتونه", shSvg: "له انځور پرته SVG خاکه وښایاست", shCta: "د مرستې تڼۍ وښایاست", ordLbl: "ترتیب", ordInt: "لومړی داخلي", ordExt: "لومړی بهرنۍ", gridLbl: "بڼه", grStk: "بشپړ عرض", grTwo: "دوه کالمونه ترڅنګ", saveLay: "💾 ترتیب ثبت کړئ" }
      };
      const ML = MQ_LAY_9[lang] || MQ_LAY_9.nb;

      wrap.innerHTML = `
        <details open style="border:1.5px solid #c99738;border-radius:14px;padding:14px;background:#fffdf6;">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.96rem;">${escapeHtml(M.head)}</summary>
          <p class="alert-box alert-info" style="font-size:0.83rem;margin:10px 0 12px;">${escapeHtml(M.intro)}</p>

          <div style="border:1px solid #d4be8a;border-radius:11px;padding:11px;background:#ffffff;margin-bottom:14px;">
            <strong style="display:block;font-size:0.86rem;color:var(--andalus-deep);margin-bottom:8px;">${escapeHtml(ML.head)}</strong>
            <div class="vis-check-grid" style="margin-bottom:10px;">
              <label class="vis-pill"><input type="checkbox" id="mql-visban" ${mqLay.showVisionBanner !== false ? "checked" : ""} /><span>${escapeHtml(ML.visBan)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-int" ${mqLay.showInterior !== false ? "checked" : ""} /><span>${escapeHtml(ML.shInt)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-intz" ${mqLay.showInteriorZones !== false ? "checked" : ""} /><span>${escapeHtml(ML.shIntZ)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-ext" ${mqLay.showExterior !== false ? "checked" : ""} /><span>${escapeHtml(ML.shExt)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-extz" ${mqLay.showExteriorZones !== false ? "checked" : ""} /><span>${escapeHtml(ML.shExtZ)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-svg" ${mqLay.showSvgFallback !== false ? "checked" : ""} /><span>${escapeHtml(ML.shSvg)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-cta" ${mqLay.showSupportCta !== false ? "checked" : ""} /><span>${escapeHtml(ML.shCta)}</span></label>
            </div>
            <div class="form-grid-2">
              <div class="form-group" style="margin-bottom:6px;"><label>${escapeHtml(ML.ordLbl)}</label>
                <select id="mql-order" class="form-control">
                  <option value="interior_first" ${mqLay.order !== "exterior_first" ? "selected" : ""}>${escapeHtml(ML.ordInt)}</option>
                  <option value="exterior_first" ${mqLay.order === "exterior_first" ? "selected" : ""}>${escapeHtml(ML.ordExt)}</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:6px;"><label>${escapeHtml(ML.gridLbl)}</label>
                <select id="mql-grid" class="form-control">
                  <option value="stacked" ${mqLay.gridMode !== "side_by_side" ? "selected" : ""}>${escapeHtml(ML.grStk)}</option>
                  <option value="side_by_side" ${mqLay.gridMode === "side_by_side" ? "selected" : ""}>${escapeHtml(ML.grTwo)}</option>
                </select>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="adm-mq-save-layout">${escapeHtml(ML.saveLay)}</button>
          </div>

          <div class="form-group">
            <label>${escapeHtml(M.visLbl)} (${lang.toUpperCase()})</label>
            <textarea rows="3" id="adm-mq-vis" class="form-control">${escapeHtml(pickLang(mr.visionIntro, lang))}</textarea>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>${escapeHtml(M.intImgLbl)}</label>
              <input type="file" id="adm-mq-int-file" accept="image/*" class="form-control" />
              ${mr.interiorPlanImage ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${escapeHtml(safeMediaUrl(mr.interiorPlanImage))}" style="width:130px;height:78px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-mq-int-clear" class="btn btn-danger btn-sm">&times;</button></div>` : ""}
            </div>
            <div class="form-group">
              <label>${escapeHtml(M.extImgLbl)}</label>
              <input type="file" id="adm-mq-ext-file" accept="image/*" class="form-control" />
              ${mr.exteriorPlanImage ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${escapeHtml(safeMediaUrl(mr.exteriorPlanImage))}" style="width:130px;height:78px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-mq-ext-clear" class="btn btn-danger btn-sm">&times;</button></div>` : ""}
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>${escapeHtml(M.intDescLbl)} (${lang.toUpperCase()})</label>
              <textarea rows="3" id="adm-mq-int-desc" class="form-control">${escapeHtml(pickLang(mr.interiorDesc, lang))}</textarea>
            </div>
            <div class="form-group">
              <label>${escapeHtml(M.extDescLbl)} (${lang.toUpperCase()})</label>
              <textarea rows="3" id="adm-mq-ext-desc" class="form-control">${escapeHtml(pickLang(mr.exteriorDesc, lang))}</textarea>
            </div>
          </div>

          <div class="form-group">
            <label>${escapeHtml(M.planIntroLbl)} (${lang.toUpperCase()})</label>
            <textarea rows="3" id="adm-mq-plan-intro" class="form-control">${escapeHtml(pickLang(mr.planIntro, lang))}</textarea>
          </div>

          <div class="form-group">
            <label>${escapeHtml(M.pdfLbl)}</label>
            <input type="file" id="adm-mq-pdf-file" accept="application/pdf" class="form-control" />
            ${mr.planPdfName ? `<div style="font-size:0.82rem;margin-top:5px;color:var(--success);font-weight:700;">📄 ${escapeHtml(mr.planPdfName)} <button type="button" id="adm-mq-pdf-clear" class="btn btn-danger btn-sm" style="padding:1px 6px;">&times;</button></div>` : ""}
          </div>

          <div id="adm-mq-status" class="alert-box alert-success" style="display:none;margin-bottom:10px;"></div>
          <button type="button" class="btn btn-gold" id="adm-mq-save-texts">${escapeHtml(M.saveTexts)}</button>

          <hr style="margin:18px 0;border:none;border-top:1px dashed #d4be8a;" />
          <h4 id="adm-sec-mosque-phases" style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(M.phHead)} (${phases.length})</h4>

          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(M.phTitle)} (${lang.toUpperCase()})</label><input type="text" id="mqph-title" class="form-control" value="${editPh ? escapeHtml(pickLang(editPh.title, lang)) : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(M.phTime)}</label><input type="text" id="mqph-time" class="form-control" value="${editPh ? escapeHtml(editPh.timeframe || "") : ""}" placeholder="Fase ${phases.length + 1} / 2026" /></div>
            <div class="form-group"><label>${escapeHtml(M.phStatus)}</label>
              <select id="mqph-status" class="form-control">
                <option value="planned" ${!editPh || editPh.status === "planned" ? "selected" : ""}>${escapeHtml(M.stPlan)}</option>
                <option value="in_progress" ${editPh && editPh.status === "in_progress" ? "selected" : ""}>${escapeHtml(M.stProg)}</option>
                <option value="done" ${editPh && editPh.status === "done" ? "selected" : ""}>${escapeHtml(M.stDone)}</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(M.phPct)}</label><input type="number" id="mqph-pct" class="form-control" min="0" max="100" step="5" value="${editPh ? Number(editPh.progress || 0) : 0}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(M.phDesc)} (${lang.toUpperCase()})</label><textarea rows="2" id="mqph-desc" class="form-control">${editPh ? escapeHtml(pickLang(editPh.desc, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-primary btn-sm" id="mqph-save">${escapeHtml(M.phSave)}</button>
            ${editPh ? `<button type="button" class="btn btn-outline btn-sm" id="mqph-cancel">${escapeHtml(M.phNew)}</button>` : ""}
          </div>

          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>#</th><th>${escapeHtml(M.phTitle)}</th><th>${escapeHtml(M.phStatus)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
              <tbody>${phaseRows}</tbody>
            </table>
          </div>
        </details>
      `;

      // Media uploads (high clarity up to 1400px without watermark distortion on architectural plans)
      function readBlueprintImage(file, onDone) {
        if (!file) return;
        const r = new FileReader();
        r.onload = (ev) => {
          const im = new Image();
          im.onload = () => {
            const maxW = 1280;
            const sc = im.width > maxW ? (maxW / im.width) : 1;
            const c = document.createElement("canvas");
            c.width = Math.round(im.width * sc);
            c.height = Math.round(im.height * sc);
            c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
            try { const wp = c.toDataURL("image/webp", 0.84); onDone((wp && wp.startsWith("data:image/webp")) ? wp : c.toDataURL("image/jpeg", 0.85)); } catch { onDone(ev.target.result); }
          };
          im.src = ev.target.result;
        };
        r.readAsDataURL(file);
      }

      document.getElementById("adm-mq-int-file").addEventListener("change", (e) => {
        if (e.target.files[0]) readBlueprintImage(e.target.files[0], (d) => {
          mr.interiorPlanImage = d; saveStore(false, ["settings"]); renderMosqueRenovationEditor();
        });
      });
      document.getElementById("adm-mq-ext-file").addEventListener("change", (e) => {
        if (e.target.files[0]) readBlueprintImage(e.target.files[0], (d) => {
          mr.exteriorPlanImage = d; saveStore(false, ["settings"]); renderMosqueRenovationEditor();
        });
      });
      const clrInt = document.getElementById("adm-mq-int-clear");
      if (clrInt) clrInt.addEventListener("click", () => { mr.interiorPlanImage = ""; saveStore(false, ["settings"]); renderMosqueRenovationEditor(); });
      const clrExt = document.getElementById("adm-mq-ext-clear");
      if (clrExt) clrExt.addEventListener("click", () => { mr.exteriorPlanImage = ""; saveStore(false, ["settings"]); renderMosqueRenovationEditor(); });

      document.getElementById("adm-mq-pdf-file").addEventListener("change", (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = (ev) => {
          mr.planPdfUrl = ev.target.result;
          mr.planPdfName = f.name;
          saveStore(false, ["settings"]);
          renderMosqueRenovationEditor();
        };
        r.readAsDataURL(f);
      });
      const clrPdf = document.getElementById("adm-mq-pdf-clear");
      if (clrPdf) clrPdf.addEventListener("click", () => { mr.planPdfUrl = ""; mr.planPdfName = ""; saveStore(false, ["settings"]); renderMosqueRenovationEditor(); });

      const origVis = pickLang(mr.visionIntro, lang);
      const origInt = pickLang(mr.interiorDesc, lang);
      const origExt = pickLang(mr.exteriorDesc, lang);
      const origPln = pickLang(mr.planIntro, lang);

      document.getElementById("adm-mq-save-texts").addEventListener("click", async () => {
        const stEl = document.getElementById("adm-mq-status");
        resetTranslateReport();
        if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = tAdm("translating"); }

        const nv = document.getElementById("adm-mq-vis").value.trim();
        const ni = document.getElementById("adm-mq-int-desc").value.trim();
        const ne = document.getElementById("adm-mq-ext-desc").value.trim();
        const np = document.getElementById("adm-mq-plan-intro").value.trim();

        const [trV, trI, trE, trP] = await Promise.all([
          (nv && nv !== origVis) ? autoTranslateToAllLangs(nv, lang) : null,
          (ni && ni !== origInt) ? autoTranslateToAllLangs(ni, lang) : null,
          (ne && ne !== origExt) ? autoTranslateToAllLangs(ne, lang) : null,
          (np && np !== origPln) ? autoTranslateToAllLangs(np, lang) : null
        ]);
        if (trV) mr.visionIntro = { ...(mr.visionIntro || {}), ...trV, [lang]: nv };
        if (trI) mr.interiorDesc = { ...(mr.interiorDesc || {}), ...trI, [lang]: ni };
        if (trE) mr.exteriorDesc = { ...(mr.exteriorDesc || {}), ...trE, [lang]: ne };
        if (trP) mr.planIntro = { ...(mr.planIntro || {}), ...trP, [lang]: np };

        const w = formatTranslateWarning(lang);
        saveStore(false, ["settings"]);
        if (stEl) {
          stEl.className = w ? "alert-box alert-warn" : "alert-box alert-success";
          stEl.style.display = "block";
          stEl.textContent = w || ("✅ " + tAdm("savedOk"));
        }
      });

      const phCancel = document.getElementById("mqph-cancel");
      if (phCancel) phCancel.addEventListener("click", () => { editingMosquePhaseId = null; renderMosqueRenovationEditor(); });

      document.getElementById("mqph-save").addEventListener("click", async () => {
        const tVal = document.getElementById("mqph-title").value.trim();
        const dVal = document.getElementById("mqph-desc").value.trim();
        const timeframe = document.getElementById("mqph-time").value.trim();
        const status = document.getElementById("mqph-status").value || "planned";
        let progress = Math.max(0, Math.min(100, Math.round(Number(document.getElementById("mqph-pct").value) || 0)));
        if (status === "done" && progress < 100) progress = 100;
        if (!tVal) return;

        resetTranslateReport();
        const stEl = document.getElementById("adm-mq-status");
        if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = tAdm("translating"); }

        const [trT, trD] = await Promise.all([
          autoTranslateToAllLangs(tVal, lang),
          autoTranslateToAllLangs(dVal || tVal, lang)
        ]);
        const w = formatTranslateWarning(lang);
        const list = Array.isArray(mr.phases) ? mr.phases : [];
        if (editingMosquePhaseId) {
          const idx = list.findIndex(x => x.id === editingMosquePhaseId);
          if (idx >= 0) {
            list[idx] = {
              ...list[idx],
              timeframe, status, progress,
              title: { ...(list[idx].title || {}), ...trT, [lang]: tVal },
              desc: { ...(list[idx].desc || {}), ...trD, [lang]: dVal || tVal }
            };
          }
          editingMosquePhaseId = null;
        } else {
          list.push({
            id: "mp_" + Date.now(),
            timeframe: timeframe || `Fase ${list.length + 1}`,
            status, progress,
            title: trT,
            desc: trD
          });
        }
        mr.phases = list;
        saveStore(false, ["settings"]);
        renderMosqueRenovationEditor();
        const stEl2 = document.getElementById("adm-mq-status");
        if (stEl2) {
          stEl2.className = w ? "alert-box alert-warn" : "alert-box alert-success";
          stEl2.style.display = "block";
          stEl2.textContent = w || ("✅ " + tAdm("savedOk"));
        }
      });

      const saveLayBtn = document.getElementById("adm-mq-save-layout");
      if (saveLayBtn) saveLayBtn.addEventListener("click", () => {
        mr.layout = {
          showVisionBanner: !!document.getElementById("mql-visban").checked,
          showInterior: !!document.getElementById("mql-int").checked,
          showInteriorZones: !!document.getElementById("mql-intz").checked,
          showExterior: !!document.getElementById("mql-ext").checked,
          showExteriorZones: !!document.getElementById("mql-extz").checked,
          showSvgFallback: !!document.getElementById("mql-svg").checked,
          showSupportCta: !!document.getElementById("mql-cta").checked,
          order: document.getElementById("mql-order").value === "exterior_first" ? "exterior_first" : "interior_first",
          gridMode: document.getElementById("mql-grid").value === "side_by_side" ? "side_by_side" : "stacked"
        };
        logAdminAction("mosque_layout_save", `${mr.layout.order}/${mr.layout.gridMode}`);
        saveStore(false, ["settings"]);
        notifyQuickSaved();
      });
      wrap.querySelectorAll(".adm-mqph-qsave").forEach(b => b.addEventListener("click", () => {
        const pid = b.dataset.id;
        const stSel = wrap.querySelector(`.adm-mqph-qst[data-id="${pid}"]`);
        const pctInp = wrap.querySelector(`.adm-mqph-qpct[data-id="${pid}"]`);
        const target = (mr.phases || []).find(x => x && x.id === pid);
        if (!target) return;
        const nextSt = (stSel && stSel.value) || target.status || "planned";
        let nextPct = Math.max(0, Math.min(100, Math.round(Number(pctInp ? pctInp.value : target.progress) || 0)));
        if (nextSt === "done" && nextPct < 100) nextPct = 100;
        target.status = nextSt;
        target.progress = nextPct;
        logAdminAction("mosque_phase_quick", `${pid}: ${nextSt} ${nextPct}%`);
        saveStore(false, ["settings"]);
        notifyQuickSaved();
        renderMosqueRenovationEditor();
      }));
      wrap.querySelectorAll(".adm-mv-mqph").forEach(b => b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const dir = Number(b.dataset.dir);
        const arr = mr.phases || [];
        const to = idx + dir;
        if (to < 0 || to >= arr.length) return;
        const tmp = arr[idx]; arr[idx] = arr[to]; arr[to] = tmp;
        logAdminAction("mosque_phase_reorder", `${idx}->${to}`);
        saveStore(false, ["settings"]);
        notifyQuickSaved();
        renderMosqueRenovationEditor();
      }));
      wrap.querySelectorAll(".adm-edit-mqph").forEach(b => b.addEventListener("click", () => {
        editingMosquePhaseId = b.dataset.id; renderMosqueRenovationEditor();
      }));
      wrap.querySelectorAll(".adm-del-mqph").forEach(b => b.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        const origIdx = (mr.phases || []).findIndex(x => x && x.id === b.dataset.id);
        const removed = origIdx >= 0 ? mr.phases[origIdx] : null;
        if (editingMosquePhaseId === b.dataset.id) editingMosquePhaseId = null;
        mr.phases = (mr.phases || []).filter(x => x.id !== b.dataset.id);
        saveStore(false, ["settings"]); renderMosqueRenovationEditor(); renderAdminWorkspaceChrome();
        if (removed) {
          registerAdminUndo(pickLang(removed.title, lang) || removed.id, () => {
            mr.phases = mr.phases || [];
            mr.phases.splice(Math.min(origIdx, mr.phases.length), 0, removed);
            saveStore(false, ["settings"]); renderMosqueRenovationEditor(); renderAdminWorkspaceChrome();
          });
        }
      }));
    })();

    // Render Annual Financial Transparency & General Assembly Archive Manager
    let editingArchiveDocId = null;
    let draftArchivePdfUrl = "";
    let draftArchivePdfName = "";

    (function renderAnnualArchiveEditor() {
      const wrap = document.getElementById("adm-annual-archive-box");
      if (!wrap) return;
      hydrateCommunityToolsDefaults(STORE);
      STORE.settings.annualArchive = Array.isArray(STORE.settings.annualArchive) ? STORE.settings.annualArchive : [];
      const docs = STORE.settings.annualArchive;
      const ed = editingArchiveDocId ? docs.find(d => d.id === editingArchiveDocId) : null;

      const AA_ADM = {
        nb: {
          head: "📂 Årlig arkiv for økonomisk åpenhet & generalforsamling (PDF)",
          hint: "Last opp årsrapporter (Årsrapport), protokoller fra generalforsamlingen og reviderte årsregnskaper. Tips: For store PDF-filer (>1,5 MB) legg filen i docs/ på GitHub (f.eks. docs/arsrapport-2026.pdf) og skriv banen nedenfor.",
          yearLbl: "År", catLbl: "Kategori", dateLbl: "Dokumentdato", titleLbl: "Dokumenttittel", sumLbl: "Kort beskrivelse",
          pdfPathLbl: "PDF-sti / URL (f.eks. docs/arsrapport-2026.pdf)", pdfUpLbl: "Eller last opp PDF direkte (≤ 1,5 MB)",
          saveBtn: "💾 Lagre arkivdokument (9 språk)", newBtn: "+ Nytt dokument",
          cRep: "📊 Årsrapport", cGa: "🏛️ Generalforsamling", cFin: "💼 Årsregnskap & revisjon", cGr: "📄 Tilskudd & styring",
          bigWarn: "⚠️ PDF-filen er over 1,5 MB. Legg den heller i docs/-mappen på GitHub og skriv banen for best hastighet.",
          colDoc: "Dokument", colPdf: "PDF"
        },
        en: {
          head: "📂 Annual Financial Transparency & General Assembly Archive (PDF)",
          hint: "Upload Annual Reports (Årsrapport), General Assembly minutes, and audited financial statements. Tip: For PDFs larger than 1.5 MB, upload to docs/ on GitHub and enter its path below (e.g. docs/arsrapport-2026.pdf).",
          yearLbl: "Year", catLbl: "Category", dateLbl: "Document Date", titleLbl: "Document Title", sumLbl: "Short Summary",
          pdfPathLbl: "PDF Path / URL (e.g. docs/arsrapport-2026.pdf)", pdfUpLbl: "Or upload PDF directly (≤ 1.5 MB)",
          saveBtn: "💾 Save Archive Document (9 langs)", newBtn: "+ New Document",
          cRep: "📊 Annual Report", cGa: "🏛️ General Assembly", cFin: "💼 Financial Statement", cGr: "📄 Grants & Governance",
          bigWarn: "⚠️ PDF exceeds 1.5 MB. Please upload it to docs/ on GitHub and enter its path for optimal performance.",
          colDoc: "Document", colPdf: "PDF"
        },
        ar: {
          head: "📂 إدارة الأرشيف السنوي للشفافية المالية والجمعية العمومية (PDF)",
          hint: "ارفع التقارير السنوية (Årsrapport) ومحاضر الجمعية العمومية والتقارير المالية المدقَّقة لتعزيز الشفافية أمام الأعضاء وبلدية هارستاد وجهات المنح. نصيحة: للملفات الأكبر من 1.5 ميغابايت، ارفعها داخل مجلد docs/ على GitHub واكتب مسارها (مثل docs/arsrapport-2026.pdf).",
          yearLbl: "السنة", catLbl: "التصنيف", dateLbl: "تاريخ المستند", titleLbl: "عنوان المستند", sumLbl: "نبذة مختصرة",
          pdfPathLbl: "مسار أو رابط ملف PDF (مثال: docs/arsrapport-2026.pdf)", pdfUpLbl: "أو رفع ملف PDF مباشرة (حتى 1.5 MB)",
          saveBtn: "💾 حفظ المستند بالأرشيف (9 لغات)", newBtn: "+ مستند جديد",
          cRep: "📊 التقرير السنوي (Årsrapport)", cGa: "🏛️ محضر الجمعية العمومية", cFin: "💼 التقرير المالي والمراجعة", cGr: "📄 مستندات المنح والحوكمة",
          bigWarn: "⚠️ حجم ملف PDF أكبر من 1.5 MB. يُفضّل رفعه إلى مجلد docs/ على GitHub وكتابة مساره للحفاظ على سرعة الموقع.",
          colDoc: "المستند", colPdf: "ملف PDF"
        },
        so: {
          head: "📂 Maamulka Kaydka Sannadlaha & Golaha Guud (PDF)",
          hint: "Soo geli warbixinnada sannadlaha ah, qoraallada Golaha Guud iyo xisaab-xirka. Faylasha ka weyn 1.5 MB ku rid galka docs/ ee GitHub.",
          yearLbl: "Sannad", catLbl: "Qaybta", dateLbl: "Taariikhda", titleLbl: "Cinwaanka", sumLbl: "Sharaxaad kooban",
          pdfPathLbl: "Jidka PDF (tusaale docs/arsrapport-2026.pdf)", pdfUpLbl: "Ama soo geli PDF toos (≤ 1.5 MB)",
          saveBtn: "💾 Kaydi dukumeentiga (9 luqadood)", newBtn: "+ Dukumeenti cusub",
          cRep: "📊 Warbixinta Sannadka", cGa: "🏛️ Golaha Guud", cFin: "💼 Xisaab-xirka Maaliyadda", cGr: "📄 Deeqaha & Maamulka",
          bigWarn: "⚠️ Faylka PDF wuxuu ka weyn yahay 1.5 MB. Ku rid galka docs/ ee GitHub.",
          colDoc: "Dukumeenti", colPdf: "PDF"
        },
        tr: {
          head: "📂 Yıllık Mali Şeffaflık & Genel Kurul Arşivi Yönetimi (PDF)",
          hint: "Yıllık raporları (Årsrapport), Genel Kurul tutanaklarını ve mali tabloları ekleyin. 1.5 MB'tan büyük PDF'leri GitHub docs/ klasörüne yükleyip yolunu yazın.",
          yearLbl: "Yıl", catLbl: "Kategori", dateLbl: "Belge Tarihi", titleLbl: "Belge Başlığı", sumLbl: "Kısa Özet",
          pdfPathLbl: "PDF Yolu / URL (ör. docs/arsrapport-2026.pdf)", pdfUpLbl: "Veya doğrudan PDF yükle (≤ 1.5 MB)",
          saveBtn: "💾 Arşiv Belgesini Kaydet (9 dil)", newBtn: "+ Yeni Belge",
          cRep: "📊 Yıllık Rapor", cGa: "🏛️ Genel Kurul", cFin: "💼 Mali Tablo & Denetim", cGr: "📄 Hibe & Yönetim",
          bigWarn: "⚠️ PDF 1.5 MB'tan büyük. En iyi hız için GitHub docs/ klasörüne yükleyip yolunu girin.",
          colDoc: "Belge", colPdf: "PDF"
        },
        ku: {
          head: "📂 Rêveberiya Arşîva Salane û Civata Giştî (PDF)",
          hint: "Raporên salane, protokolên Civata Giştî û hesabên darayî bar bike. Ji bo PDF-yên ji 1.5 MB mezintir, wan di peldanka docs/ a GitHub de bar bike.",
          yearLbl: "Sal", catLbl: "Beş", dateLbl: "Dîroka Belgeyê", titleLbl: "Sernavê Belgeyê", sumLbl: "Kurte",
          pdfPathLbl: "Rêya PDF / URL (mînak docs/arsrapport-2026.pdf)", pdfUpLbl: "An rasterast PDF bar bike (≤ 1.5 MB)",
          saveBtn: "💾 Belgeya Arşîvê Tomar bike (9 ziman)", newBtn: "+ Belgeya Nû",
          cRep: "📊 Rapora Salane", cGa: "🏛️ Civata Giştî", cFin: "💼 Rapora Darayî", cGr: "📄 Piştgirî & Rêveberî",
          bigWarn: "⚠️ PDF ji 1.5 MB mezintir e. Ji bo leza herî baş wê li peldanka docs/ a GitHub bar bike.",
          colDoc: "Belge", colPdf: "PDF"
        },
        ur: {
          head: "📂 سالانہ مالی شفافیت اور جنرل اسمبلی آرکائیو (PDF)",
          hint: "سالانہ رپورٹس، جنرل اسمبلی کی کارروائیاں اور مالیاتی گوشوارے شامل کریں۔ 1.5 MB سے بڑی فائلز GitHub کے docs/ فولڈر میں رکھ کر پاتھ درج کریں۔",
          yearLbl: "سال", catLbl: "زمرہ", dateLbl: "دستاویز کی تاریخ", titleLbl: "دستاویز کا عنوان", sumLbl: "مختصر خلاصہ",
          pdfPathLbl: "PDF پاتھ / لنک (مثلاً docs/arsrapport-2026.pdf)", pdfUpLbl: "یا براہِ راست PDF اپ لوڈ کریں (≤ 1.5 MB)",
          saveBtn: "💾 آرکائیو دستاویز محفوظ کریں (9 زبانیں)", newBtn: "+ نئی دستاویز",
          cRep: "📊 سالانہ رپورٹ", cGa: "🏛️ جنرل اسمبلی", cFin: "💼 مالیاتی رپورٹ", cGr: "📄 گرانٹس اور گورننس",
          bigWarn: "⚠️ PDF فائل 1.5 MB سے بڑی ہے۔ بہتر رفتار کے لیے اسے GitHub کے docs/ فولڈر میں اپ لوڈ کریں۔",
          colDoc: "دستاویز", colPdf: "PDF"
        },
        fa: {
          head: "📂 مدیریت آرشیف سالانه شفافیت مالی و مجمع عمومی (PDF)",
          hint: "گزارش‌های سالانه، صورت‌جلسات مجمع عمومی و گزارش‌های مالی را اضافه کنید. برای فایل‌های بزرگ‌تر از 1.5 MB، فایل را در پوشه docs/ در GitHub قرار دهید.",
          yearLbl: "سال", catLbl: "دسته", dateLbl: "تاریخ سند", titleLbl: "عنوان سند", sumLbl: "خلاصه کوتاه",
          pdfPathLbl: "مسیر یا لینک PDF (مثلاً docs/arsrapport-2026.pdf)", pdfUpLbl: "یا آپلود مستقیم PDF (≤ 1.5 MB)",
          saveBtn: "💾 ذخیره سند آرشیف (۹ زبان)", newBtn: "+ سند جدید",
          cRep: "📊 گزارش سالانه", cGa: "🏛️ مجمع عمومی", cFin: "💼 گزارش مالی و تفتیش", cGr: "📄 کمک‌هزینه و حاکمیت",
          bigWarn: "⚠️ حجم PDF بیش از 1.5 MB است. لطفاً آن را در پوشه docs/ در GitHub قرار داده و مسیرش را وارد کنید.",
          colDoc: "سند", colPdf: "PDF"
        },
        ps: {
          head: "📂 د کلني مالي روڼتیا او عمومي غونډې آرشیف اداره (PDF)",
          hint: "کلني راپورونه، د عمومي غونډې راپورونه او مالي اسناد زیات کړئ. له 1.5 MB لوی فایلونه په GitHub کې د docs/ پوشې ته پورته کړئ.",
          yearLbl: "کال", catLbl: "کټګوري", dateLbl: "د سند نېټه", titleLbl: "د سند سرلیک", sumLbl: "لنډیز",
          pdfPathLbl: "د PDF لاره / لینک (لکه docs/arsrapport-2026.pdf)", pdfUpLbl: "یا مستقیم PDF پورته کړئ (≤ 1.5 MB)",
          saveBtn: "💾 د آرشیف سند ثبتول (۹ ژبې)", newBtn: "+ نوی سند",
          cRep: "📊 کلنی راپور", cGa: "🏛️ عمومي غونډه", cFin: "💼 مالي راپور", cGr: "📄 مرستې او مدیریت",
          bigWarn: "⚠️ د PDF فایل له 1.5 MB لوی دی. مهرباني وکړئ د GitHub په docs/ پوشه کې یې کېږدئ.",
          colDoc: "سند", colPdf: "PDF"
        }
      };
      const L = AA_ADM[lang] || AA_ADM.nb;
      const catMap = { annual_report: L.cRep, general_assembly: L.cGa, financial: L.cFin, grant_doc: L.cGr };
      const curPdfUrl = draftArchivePdfUrl || (ed ? (ed.pdfUrl || "") : "");
      const curPdfName = draftArchivePdfName || (ed ? (ed.pdfName || "") : "");
      const isBase64Pdf = /^data:application\/pdf;base64,/i.test(curPdfUrl);

      const rowsHtml = docs
        .slice()
        .sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0) || String(b.date || "").localeCompare(String(a.date || "")))
        .map(d => `
          <tr style="${d.visible === false ? "opacity:0.55;background:#f8fafc;" : ""}">
            ${hasPermission("adm-display") ? `<td style="text-align:center;"><input type="checkbox" class="adm-vis-chk adm-vis-aa-chk" data-id="${escapeHtml(d.id)}" ${d.visible !== false ? "checked" : ""} title="👁️" /></td>` : ""}
            <td style="font-weight:800;">${escapeHtml(d.year || "")}</td>
            <td>${escapeHtml(catMap[d.category] || d.category || "")}</td>
            <td style="white-space:normal;min-width:180px;"><strong>${escapeHtml(pickLang(d.title, lang))}</strong><br/><small style="color:var(--ink-muted);">${escapeHtml(d.date || "")}</small></td>
            <td style="text-align:center;">${d.pdfUrl ? "✅ PDF" : "⏳"}</td>
            <td style="white-space:nowrap;">
              <button type="button" class="btn btn-outline btn-sm adm-edit-aa" data-id="${escapeHtml(d.id)}">${escapeHtml(tMain("btnEdit"))}</button>
              <button type="button" class="btn btn-danger btn-sm adm-del-aa" data-id="${escapeHtml(d.id)}">${escapeHtml(tMain("btnDelete"))}</button>
            </td>
          </tr>`).join("");

      wrap.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(L.head)}</h4>
          ${ed ? `<button type="button" class="btn btn-outline btn-sm" id="adm-aa-reset">${escapeHtml(L.newBtn)}</button>` : ""}
        </div>
        <div class="alert-box alert-info" style="font-size:0.83rem;margin-bottom:12px;">ℹ️ ${escapeHtml(L.hint)}</div>

        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(L.yearLbl)}</label>
            <input type="number" id="adm-aa-year" class="form-control" min="2010" max="2040" value="${escapeHtml(ed ? (ed.year || 2026) : new Date().getFullYear())}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.catLbl)}</label>
            <select id="adm-aa-cat" class="form-control">
              <option value="annual_report" ${(!ed || ed.category === "annual_report") ? "selected" : ""}>${escapeHtml(L.cRep)}</option>
              <option value="general_assembly" ${(ed && ed.category === "general_assembly") ? "selected" : ""}>${escapeHtml(L.cGa)}</option>
              <option value="financial" ${(ed && ed.category === "financial") ? "selected" : ""}>${escapeHtml(L.cFin)}</option>
              <option value="grant_doc" ${(ed && ed.category === "grant_doc") ? "selected" : ""}>${escapeHtml(L.cGr)}</option>
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.dateLbl)}</label>
            <input type="date" id="adm-aa-date" class="form-control" value="${escapeHtml(ed ? (ed.date || getHarstadTodayISO()) : getHarstadTodayISO())}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.pdfPathLbl)}</label>
            <input type="text" id="adm-aa-url" class="form-control" dir="ltr" placeholder="docs/arsrapport-2026.pdf" value="${escapeHtml(isBase64Pdf ? "" : curPdfUrl)}" />
          </div>
        </div>

        <div class="form-group">
          <label>${escapeHtml(L.pdfUpLbl)}</label>
          <input type="file" id="adm-aa-file" accept="application/pdf" class="form-control" />
          <div id="adm-aa-file-info" style="font-size:0.8rem;margin-top:4px;color:var(--success);">${curPdfName ? `📄 ${escapeHtml(curPdfName)}` : ""}</div>
        </div>

        <div class="form-group">
          <label>${escapeHtml(L.titleLbl)} (${lang.toUpperCase()})</label>
          <input type="text" id="adm-aa-title" class="form-control" value="${escapeHtml(ed ? pickLang(ed.title, lang) : "")}" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(L.sumLbl)} (${lang.toUpperCase()})</label>
          <textarea rows="2" id="adm-aa-sum" class="form-control">${escapeHtml(ed ? pickLang(ed.summary, lang) : "")}</textarea>
        </div>

        <div id="adm-aa-status" class="alert-box alert-success" style="display:none;margin-bottom:10px;"></div>
        <button type="button" class="btn btn-primary" id="adm-aa-save">${escapeHtml(L.saveBtn)}</button>

        <div class="table-responsive" style="margin-top:14px;">
          <table class="data-table">
            <thead><tr>${hasPermission("adm-display") ? "<th>👁️</th>" : ""}<th>${escapeHtml(L.yearLbl)}</th><th>${escapeHtml(L.catLbl)}</th><th>${escapeHtml(L.colDoc)}</th><th>${escapeHtml(L.colPdf)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;

      const resetBtn = document.getElementById("adm-aa-reset");
      if (resetBtn) resetBtn.addEventListener("click", () => {
        editingArchiveDocId = null; draftArchivePdfUrl = ""; draftArchivePdfName = "";
        renderAnnualArchiveEditor();
      });

      const fileInp = document.getElementById("adm-aa-file");
      if (fileInp) fileInp.addEventListener("change", (ev) => {
        const f = ev.target.files[0];
        if (!f) return;
        const infoEl = document.getElementById("adm-aa-file-info");
        if (f.size > 1572864) {
          if (infoEl) { infoEl.style.color = "#b45309"; infoEl.textContent = L.bigWarn; }
          fileInp.value = "";
          return;
        }
        const r = new FileReader();
        r.onload = (e2) => {
          draftArchivePdfUrl = e2.target.result;
          draftArchivePdfName = f.name;
          if (infoEl) { infoEl.style.color = "var(--success)"; infoEl.textContent = `📄 ${f.name} (${Math.round(f.size / 1024)} KB)`; }
        };
        r.readAsDataURL(f);
      });

      document.getElementById("adm-aa-save").addEventListener("click", async () => {
        const year = Math.max(2000, Math.min(2050, parseInt(document.getElementById("adm-aa-year").value, 10) || new Date().getFullYear()));
        const category = document.getElementById("adm-aa-cat").value || "annual_report";
        const date = document.getElementById("adm-aa-date").value || getHarstadTodayISO();
        const urlInput = (document.getElementById("adm-aa-url").value || "").trim();
        const titleTxt = (document.getElementById("adm-aa-title").value || "").trim();
        const sumTxt = (document.getElementById("adm-aa-sum").value || "").trim();
        if (!titleTxt) return;

        const stEl = document.getElementById("adm-aa-status");
        resetTranslateReport();
        if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = tAdm("translating"); }

        const [trT, trS] = await Promise.all([
          autoTranslateToAllLangs(titleTxt, lang),
          sumTxt ? autoTranslateToAllLangs(sumTxt, lang) : Promise.resolve({})
        ]);
        const warn = formatTranslateWarning(lang);

        let finalPdfUrl = "";
        let finalPdfName = "";
        if (urlInput) {
          finalPdfUrl = urlInput;
          finalPdfName = urlInput.split("/").pop().split("?")[0] || `NKS-${year}.pdf`;
        } else if (draftArchivePdfUrl) {
          finalPdfUrl = draftArchivePdfUrl;
          finalPdfName = draftArchivePdfName || `NKS-${year}.pdf`;
        } else if (ed) {
          finalPdfUrl = ed.pdfUrl || "";
          finalPdfName = ed.pdfName || "";
        }

        const rec = {
          id: editingArchiveDocId || ("aa_" + Date.now()),
          year,
          category,
          date,
          pdfUrl: finalPdfUrl,
          pdfName: finalPdfName,
          visible: ed ? (ed.visible !== false) : true,
          title: { ...(ed && ed.title ? ed.title : {}), ...trT, [lang]: titleTxt },
          summary: { ...(ed && ed.summary ? ed.summary : {}), ...trS, [lang]: sumTxt }
        };

        if (editingArchiveDocId) {
          const i = docs.findIndex(x => x.id === editingArchiveDocId);
          if (i >= 0) docs[i] = rec;
        } else {
          docs.unshift(rec);
        }
        STORE.settings.annualArchive = docs;
        logAdminAction("archive_save", `${year} - ${titleTxt}`);
        editingArchiveDocId = null; draftArchivePdfUrl = ""; draftArchivePdfName = "";
        saveStore(false, ["settings"]);
        renderAnnualArchiveEditor();
        const st2 = document.getElementById("adm-aa-status");
        if (st2) {
          st2.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
          st2.style.display = "block";
          st2.textContent = warn || ("✅ " + tAdm("savedOk"));
        }
      });

      wrap.querySelectorAll(".adm-vis-aa-chk").forEach(chk => chk.addEventListener("change", () => {
        if (!hasPermission("adm-display")) return;
        const item = docs.find(x => x.id === chk.dataset.id);
        if (item) { item.visible = chk.checked; saveStore(false, ["settings"]); renderAnnualArchiveEditor(); }
      }));
      wrap.querySelectorAll(".adm-edit-aa").forEach(b => b.addEventListener("click", () => {
        editingArchiveDocId = b.dataset.id; draftArchivePdfUrl = ""; draftArchivePdfName = "";
        renderAnnualArchiveEditor();
      }));
      wrap.querySelectorAll(".adm-del-aa").forEach(b => b.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        const origIdx = docs.findIndex(x => x && x.id === b.dataset.id);
        const removed = origIdx >= 0 ? docs[origIdx] : null;
        if (editingArchiveDocId === b.dataset.id) { editingArchiveDocId = null; draftArchivePdfUrl = ""; draftArchivePdfName = ""; }
        STORE.settings.annualArchive = docs.filter(x => x.id !== b.dataset.id);
        saveStore(false, ["settings"]);
        renderAnnualArchiveEditor();
        if (removed) {
          registerAdminUndo(pickLang(removed.title, lang) || removed.id, () => {
            STORE.settings.annualArchive = STORE.settings.annualArchive || [];
            STORE.settings.annualArchive.splice(Math.min(origIdx, STORE.settings.annualArchive.length), 0, removed);
            saveStore(false, ["settings"]); renderAnnualArchiveEditor();
          });
        }
      }));
    })();
  }

  // ---- TAB 7: BOARD (WITH BIO), DONATIONS (CAMPAIGNS/VIPPS/QR), ZAKAT, HALAL, JANAZAH & CONSTANTS ----
  let editingCampaignId = null;
  let editingHalalId = null;
  let editingDealId = null;
  let editingEncId = null;
  let editingLeisureId = null;
  function renderAdmSettings() {
    const box = document.getElementById("adm-settings");
    if (!box) return;
    const lang = getLang();
    const s = STORE.settings;
    const editB = editingBoardId ? STORE.board.find(b => b.id === editingBoardId) : null;
    const SET_I18N = {
      nb: { vippsCode: "Vipps-kode / betalingslenke (QR / URL)", tickerSec: "Nyhetsstripe-varighet (sekunder – høyere = saktere)", hijriOff: "Hijri-justering (dager: -2 til +2)", bidMode: "BankID-modus", bidDemo: "Demo / Lokal (Fødselsnummer)", bidLive: "Produksjon (Ekte BankID OIDC Redirect)", bidRedir: "BankID Redirect / Callback URL" },
      en: { vippsCode: "Vipps Code / Payment Link (QR / URL)", tickerSec: "News Ticker Duration (seconds – higher = slower)", hijriOff: "Hijri Date Offset (days: -2 to +2)", bidMode: "BankID Login Mode", bidDemo: "Demo / Local (National ID verification)", bidLive: "Production (Live BankID OIDC Redirect)", bidRedir: "BankID Redirect / Callback URL" },
      ar: { vippsCode: "كود / رابط Vipps (QR أو رابط الدفع المباشر)", tickerSec: "مدة دورة شريط الأخبار بالثواني (كلما زاد الرقم أصبح أبطأ)", hijriOff: "إزاحة التاريخ الهجري (أيام: -2 إلى +2)", bidMode: "وضع تسجيل الدخول BankID", bidDemo: "تجريبي / محلي (التحقق من الرقم الوطني)", bidLive: "حقيقي (BankID Norge OIDC Redirect)", bidRedir: "رابط العودة BankID Redirect / Callback URL" },
      ur: { vippsCode: "Vipps کوڈ / ادائیگی لنک", tickerSec: "نیوز ٹکر کی مدت (سیکنڈ)", hijriOff: "ہجری تاریخ کی ترتیب (-2 سے +2 دن)", bidMode: "BankID لاگ ان موڈ", bidDemo: "ڈیمو / مقامی", bidLive: "لائیو BankID OIDC", bidRedir: "BankID Redirect URL" },
      fa: { vippsCode: "کد / لینک Vipps", tickerSec: "مدت نوار اخبار (ثانیه)", hijriOff: "تنظیم تاریخ هجری (-۲ تا +۲ روز)", bidMode: "حالت ورود BankID", bidDemo: "آزمایشی / محلی", bidLive: "زنده BankID OIDC", bidRedir: "آدرس بازگشت BankID Redirect URL" },
      ps: { vippsCode: "د Vipps کوډ / لینک", tickerSec: "د خبرونو پټۍ وخت (ثانیې)", hijriOff: "د هجري نېټې سمون (-۲ تر +۲ ورځې)", bidMode: "د BankID ننوتلو حالت", bidDemo: "آزمایښتي / سیمه‌ییز", bidLive: "ژوندی BankID OIDC", bidRedir: "د BankID Redirect URL" },
      so: { vippsCode: "Koodhka / Linkiga Vipps", tickerSec: "Muddada xariijinta wararka (ilbiriqsi)", hijriOff: "Hagaajinta taariikhda Hijriga (-2 ilaa +2)", bidMode: "Habka BankID", bidDemo: "Tijaabo / Gudaha", bidLive: "Toos (Live BankID OIDC)", bidRedir: "BankID Redirect URL" },
      tr: { vippsCode: "Vipps Kodu / Ödeme Bağlantısı", tickerSec: "Haber Bandı Süresi (saniye – yüksek = yavaş)", hijriOff: "Hicri Tarih Ayarı (-2 ile +2 gün)", bidMode: "BankID Modu", bidDemo: "Demo / Yerel", bidLive: "Canlı (BankID OIDC)", bidRedir: "BankID Redirect URL" },
      ku: { vippsCode: "Koda / Girêdana Vipps", tickerSec: "Dema şerîta nûçeyan (çirke)", hijriOff: "Rastkirina dîroka Hicrî (-2 heta +2 roj)", bidMode: "Moda BankID", bidDemo: "Demo / Herêmî", bidLive: "Zindî (BankID OIDC)", bidRedir: "BankID Redirect URL" }
    };
    const SL = SET_I18N[lang] || SET_I18N.nb;
    const CT_ADM = {
      nb: {
        campHead: "💛 Donasjonskampanjer med fremdriftslinje (vises i Støtt oss)",
        campTitle: "Kampanjetittel", campDesc: "Kort beskrivelse", campTarget: "Målbeløp (NOK)", campRaised: "Innsamlet så langt (NOK)", campVipps: "Eget Vipps-nr./lenke (valgfritt)", campSave: "Lagre kampanje", campNew: "+ Ny kampanje",
        zakatHead: "⚖️ Zakat- & Zakat al-Fitr-satser (NOK)", zGold: "Gullpris pr. gram (NOK – for Nisab 85g)", zSilver: "Sølvpris pr. gram (NOK – for Nisab 595g)", zFitr: "Zakat al-Fitr pr. person (NOK)", zSave: "Lagre Zakat-satser",
        halalHead: "🥩 Halal- & matbutikkguide i Harstad", hName: "Butikk / Restaurantnavn", hType: "Type", hTypeGro: "Dagligvare / Matbutikk", hTypeRes: "Restaurant / Kafé", hTypeOth: "Annet", hAddr: "Adresse", hMap: "Google Maps-lenke (valgfritt)", hNote: "Beskrivelse / Åpningstid", hSave: "Lagre sted", hNew: "+ Nytt sted",
        janHead: "🕊️ Gravferd & Janazah-komité (kontaktinfo)", jCoord: "Komité / Kontaktperson", jPhone: "Nødtelefon (+47)", jEmail: "E-post", jCem: "Info om muslimsk gravfelt i Harstad", jSave: "Lagre Janazah-info", dlHead: "🏷️ Tilbud & rabatter i Harstad-butikker (varsel på forsiden)", dlStore: "Butikknavn", dlBadge: "Rabattmerke (f.eks. -20%)", dlAddr: "Adresse (valgfritt)", dlMap: "Google Maps-lenke (valgfritt)", dlStart: "Vis fra dato", dlEnd: "Vis til dato", dlTitle: "Tilbudstittel", dlUrl: "Tilbudslenke (valgfritt)", dlDesc: "Beskrivelse av tilbudet", dlSave: "Lagre & publiser tilbud (9 språk)", dlNew: "+ Nytt tilbud"
      },
      en: {
        campHead: "💛 Donation Campaigns with Progress Bars (shown in Donate modal)",
        campTitle: "Campaign Title", campDesc: "Short Description", campTarget: "Target Goal (NOK)", campRaised: "Amount Raised (NOK)", campVipps: "Dedicated Vipps #/link (optional)", campSave: "Save Campaign", campNew: "+ New Campaign",
        zakatHead: "⚖️ Zakat & Zakat al-Fitr Rates (NOK)", zGold: "Gold Price per gram (NOK – 85g Nisab)", zSilver: "Silver Price per gram (NOK – 595g Nisab)", zFitr: "Zakat al-Fitr per person (NOK)", zSave: "Save Zakat Rates",
        halalHead: "🥩 Harstad Halal Shops & Food Directory", hName: "Shop / Restaurant Name", hType: "Type", hTypeGro: "Grocery / Market", hTypeRes: "Restaurant / Café", hTypeOth: "Other", hAddr: "Address", hMap: "Google Maps URL (optional)", hNote: "Description / Opening Hours", hSave: "Save Place", hNew: "+ New Place",
        janHead: "🕊️ Janazah & Burial Committee Contacts", jCoord: "Committee / Coordinator Name", jPhone: "Emergency Phone (+47)", jEmail: "Email", jCem: "Local Muslim Cemetery Info (Harstad)", jSave: "Save Janazah Info", dlHead: "🏷️ Harstad Store Deals & Discounts (Homepage Alert)", dlStore: "Store Name", dlBadge: "Discount Badge (e.g. -20%)", dlAddr: "Address (optional)", dlMap: "Google Maps URL (optional)", dlStart: "Display From", dlEnd: "Display Until", dlTitle: "Deal Title", dlUrl: "Deal URL (optional)", dlDesc: "Deal Description", dlSave: "Save & Publish Deal (9 langs)", dlNew: "+ New Deal"
      },
      ar: {
        campHead: "💛 حملات التبرع بشريط التقدّم الحي (تظهر في نافذة التبرع)",
        campTitle: "عنوان الحملة", campDesc: "وصف مختصر للحملة", campTarget: "المبلغ المستهدف (NOK)", campRaised: "المبلغ المجموع حتى الآن (NOK)", campVipps: "رقم أو رابط Vipps خاص بالحملة (اختياري)", campSave: "حفظ الحملة", campNew: "+ حملة جديدة",
        zakatHead: "⚖️ إعدادات حاسبة الزكاة وزكاة الفطر (بالكرونة NOK)", zGold: "سعر غرام الذهب 24 (NOK – لحساب نصاب 85غ)", zSilver: "سعر غرام الفضة (NOK – لنصاب 595غ)", zFitr: "قيمة زكاة الفطر للفرد (NOK)", zSave: "حفظ أسعار الزكاة والفطر",
        halalHead: "🥩 إدارة دليل المحلات والمطاعم الحلال في هارستاد", hName: "اسم المحل أو المطعم", hType: "النوع", hTypeGro: "بقالة / سوبرماركت", hTypeRes: "مطعم / مقهى", hTypeOth: "أخرى", hAddr: "العنوان", hMap: "رابط خرائط غوغل (اختياري)", hNote: "ملاحظات / المنتجات / أوقات العمل", hSave: "حفظ المكان", hNew: "+ مكان جديد",
        janHead: "🕊️ بيانات لجنة الجنائز والدفن في هارستاد", jCoord: "اسم اللجنة أو المنسّق", jPhone: "رقم التواصل السريع (+47)", jEmail: "البريد الإلكتروني", jCem: "معلومات القسم الإسلامي في المقبرة", jSave: "حفظ بيانات لجنة الجنائز", dlHead: "🏷️ إدارة عروض وتخفيضات متاجر هارستاد (تنبيه الصفحة الرئيسية)", dlStore: "اسم المتجر", dlBadge: "شارة الخصم (مثال: -20% أو عرض خاص)", dlAddr: "عنوان المتجر (اختياري)", dlMap: "رابط خرائط غوغل (اختياري)", dlStart: "بداية العرض", dlEnd: "نهاية العرض", dlTitle: "عنوان العرض", dlUrl: "رابط العرض (اختياري)", dlDesc: "تفاصيل العرض", dlSave: "حفظ ونشر العرض (9 لغات)", dlNew: "+ عرض جديد"
      },
      ur: {
        campHead: "💛 عطیات مہمات (پروگریس بار کے ساتھ)",
        campTitle: "مہم کا عنوان", campDesc: "مختصر تفصیل", campTarget: "ہدف (NOK)", campRaised: "جمع شدہ رقم (NOK)", campVipps: "مخصوص Vipps نمبر/لنک (اختیاری)", campSave: "مہم محفوظ کریں", campNew: "+ نئی مہم",
        zakatHead: "⚖️ زکوٰۃ اور فطرانہ کی شرحیں (NOK)", zGold: "سونے کی قیمت فی گرام (NOK)", zSilver: "چاندی کی قیمت فی گرام (NOK)", zFitr: "فطرانہ فی فرد (NOK)", zSave: "شرحیں محفوظ کریں",
        halalHead: "🥩 ہارسٹاڈ حلال دکانیں اور ریستوران", hName: "دکان / ریستوران کا نام", hType: "قسم", hTypeGro: "گروسری اسٹور", hTypeRes: "ریستوران", hTypeOth: "دیگر", hAddr: "پتہ", hMap: "گوگل میپس لنک (اختیاری)", hNote: "تفصیل / اوقات", hSave: "محفوظ کریں", hNew: "+ نیا مقام",
        janHead: "🕊️ جنازہ کمیٹی کے رابطہ نمبر", jCoord: "کمیٹی / رابطہ کار", jPhone: "ہنگامی فون (+47)", jEmail: "ای میل", jCem: "مقامی مسلم قبرستان کی معلومات", jSave: "جنازہ معلومات محفوظ کریں", dlHead: "🏷️ ہارسٹاڈ دکانوں کی آفرز اور رعایت (ہوم پیج الرٹ)", dlStore: "دکان کا نام", dlBadge: "رعایت بیج (مثلاً -20%)", dlAddr: "پتہ (اختیاری)", dlMap: "گوگل میپس لنک (اختیاری)", dlStart: "شروع کی تاریخ", dlEnd: "اختتام کی تاریخ", dlTitle: "آفر کا عنوان", dlUrl: "آفر لنک (اختیاری)", dlDesc: "آفر کی تفصیل", dlSave: "آفر محفوظ کریں (9 زبانیں)", dlNew: "+ نئی آفر"
      },
      fa: {
        campHead: "💛 کمپاین‌های جمع‌آوری کمک (با نوار پیشرفت)",
        campTitle: "عنوان کمپاین", campDesc: "توضیح کوتاه", campTarget: "هدف (NOK)", campRaised: "جمع‌آوری‌شده (NOK)", campVipps: "شماره/لینک Vipps اختصاصی (اختیاری)", campSave: "ذخیره کمپاین", campNew: "+ کمپاین جدید",
        zakatHead: "⚖️ نرخ‌های زکات و زکات فطر (NOK)", zGold: "قیمت طلا فی گرام (NOK)", zSilver: "قیمت نقره فی گرام (NOK)", zFitr: "زکات فطر فی نفر (NOK)", zSave: "ذخیره نرخ‌ها",
        halalHead: "🥩 فروشگاه‌ها و رستورانت‌های حلال هارستاد", hName: "نام فروشگاه / رستورانت", hType: "نوع", hTypeGro: "فروشگاه مواد غذایی", hTypeRes: "رستورانت", hTypeOth: "سایر", hAddr: "آدرس", hMap: "لینک گوگل مپس (اختیاری)", hNote: "توضیح / ساعات کاری", hSave: "ذخیره", hNew: "+ مکان جدید",
        janHead: "🕊️ تماس‌های کمیته جنازه", jCoord: "کمیته / هماهنگ‌کننده", jPhone: "تیلفون عاجل (+47)", jEmail: "ایمیل", jCem: "معلومات قبرستان مسلمانان", jSave: "ذخیره معلومات جنازه", dlHead: "🏷️ تخفیف‌های فروشگاه‌های هارستاد (هشدار صفحه اصلی)", dlStore: "نام فروشگاه", dlBadge: "نشان تخفیف (مثلاً -20%)", dlAddr: "آدرس (اختیاری)", dlMap: "لینک گوگل مپس (اختیاری)", dlStart: "تاریخ شروع", dlEnd: "تاریخ پایان", dlTitle: "عنوان تخفیف", dlUrl: "لینک تخفیف (اختیاری)", dlDesc: "توضیح تخفیف", dlSave: "ذخیره تخفیف (۹ زبان)", dlNew: "+ تخفیف جدید"
      },
      ps: {
        campHead: "💛 د مرستو کمپاینونه (د پرمختګ پټې سره)",
        campTitle: "د کمپاین سرلیک", campDesc: "لنډه تشریح", campTarget: "موخه (NOK)", campRaised: "راټول شوي (NOK)", campVipps: "ځانګړې Vipps شمېره/لینک (اختیاري)", campSave: "کمپاین ثبتول", campNew: "+ نوی کمپاین",
        zakatHead: "⚖️ د زکات او سرسایې نرخونه (NOK)", zGold: "د یو ګرام سرو زرو بیه (NOK)", zSilver: "د یو ګرام سپینو زرو بیه (NOK)", zFitr: "سرسایه فی کس (NOK)", zSave: "نرخونه ثبتول",
        halalHead: "🥩 د هارسټاد حلال پلورنځي او رستورانتونه", hName: "د پلورنځي / رستورانت نوم", hType: "ډول", hTypeGro: "خوراکي پلورنځی", hTypeRes: "رستورانت", hTypeOth: "نور", hAddr: "پته", hMap: "د ګوګل نقشې لینک (اختیاري)", hNote: "تشریح / ساعتونه", hSave: "ثبتول", hNew: "+ نوی ځای",
        janHead: "🕊️ د جنازې کمیټې اړیکې", jCoord: "کمیټه / همغږی کوونکی", jPhone: "بېړنی ټیلیفون (+47)", jEmail: "برېښنالیک", jCem: "د مسلمانانو هدیرې معلومات", jSave: "د جنازې معلومات ثبتول", dlHead: "🏷️ د هارسټاد پلورنځیو تخفیفونه", dlStore: "د پلورنځي نوم", dlBadge: "د تخفیف نښه (لکه -20%)", dlAddr: "پته (اختیاري)", dlMap: "د ګوګل نقشې لینک (اختیاري)", dlStart: "د پیل نېټه", dlEnd: "د پای نېټه", dlTitle: "د تخفیف سرلیک", dlUrl: "د تخفیف لینک (اختیاري)", dlDesc: "د تخفیف تشریح", dlSave: "تخفیف ثبتول (۹ ژبې)", dlNew: "+ نوی تخفیف"
      },
      so: {
        campHead: "💛 Ololaha Tabaruca (oo leh cabbirka horumarka)",
        campTitle: "Cinwaanka ololaha", campDesc: "Sharaxaad kooban", campTarget: "Hadafka (NOK)", campRaised: "Inta la ururiyay (NOK)", campVipps: "Vipps gaar ah (ikhtiyaari)", campSave: "Kaydi ololaha", campNew: "+ Olole cusub",
        zakatHead: "⚖️ Qiimaha Zakada & Zakaatul Fidriga (NOK)", zGold: "Qiimaha dahabka / garaam (NOK)", zSilver: "Qiimaha qalinka / garaam (NOK)", zFitr: "Zakaatul Fidriga qofkiiba (NOK)", zSave: "Kaydi qiimaha",
        halalHead: "🥩 Dukaamada & Maqaayadaha Xalaasha (Harstad)", hName: "Magaca dukaanka / maqaayadda", hType: "Nooca", hTypeGro: "Dukaan raashin", hTypeRes: "Maqaayad", hTypeOth: "Kale", hAddr: "Ciwaanka", hMap: "Linkiga Google Maps", hNote: "Faahfaahin / Saacadaha", hSave: "Kaydi", hNew: "+ Goob cusub",
        janHead: "🕊️ Guddiga Janaasada & Aaska (Harstad)", jCoord: "Guddiga / Xiriiriyaha", jPhone: "Telefoonka degdegga ah (+47)", jEmail: "Iimaylka", jCem: "Macluumaadka qabuuraha Muslimiinta", jSave: "Kaydi xogta Janaasada", dlHead: "🏷️ Qiimo-dhimista Dukaamada Harstad (Ogeysiiska Bogga Hore)", dlStore: "Magaca dukaanka", dlBadge: "Calaamadda (-20%)", dlAddr: "Ciwaanka (ikhtiyaari)", dlMap: "Google Maps (ikhtiyaari)", dlStart: "Laga bilaabo", dlEnd: "Ilaa taariikhda", dlTitle: "Cinwaanka qiimo-dhimista", dlUrl: "Linkiga (ikhtiyaari)", dlDesc: "Faahfaahinta", dlSave: "Kaydi qiimo-dhimista (9 luqadood)", dlNew: "+ Cusub"
      },
      tr: {
        campHead: "💛 İlerleme Çubuklu Bağış Kampanyaları",
        campTitle: "Kampanya Başlığı", campDesc: "Kısa Açıklama", campTarget: "Hedef Tutar (NOK)", campRaised: "Toplanan Tutar (NOK)", campVipps: "Özel Vipps No/Bağlantı (isteğe bağlı)", campSave: "Kampanyayı Kaydet", campNew: "+ Yeni Kampanya",
        zakatHead: "⚖️ Zekât ve Fitre Birim Fiyatları (NOK)", zGold: "Gram Altın Fiyatı (NOK – 85g Nisap)", zSilver: "Gram Gümüş Fiyatı (NOK – 595g Nisap)", zFitr: "Kişi Başı Fitre (NOK)", zSave: "Zekât Oranlarını Kaydet",
        halalHead: "🥩 Harstad Helal Market & Restoran Rehberi", hName: "İşletme Adı", hType: "Tür", hTypeGro: "Market", hTypeRes: "Restoran / Kafe", hTypeOth: "Diğer", hAddr: "Adres", hMap: "Google Maps Bağlantısı", hNote: "Açıklama / Saatler", hSave: "Yeri Kaydet", hNew: "+ Yeni Yer",
        janHead: "🕊️ Cenaze (Janazah) Komitesi İletişim", jCoord: "Komite / Sorumlu Adı", jPhone: "Acil Telefon (+47)", jEmail: "E-posta", jCem: "Harstad Müslüman Mezarlığı Bilgisi", jSave: "Cenaze Bilgilerini Kaydet", dlHead: "🏷️ Harstad Mağaza İndirimleri & Fırsatlar (Ana Sayfa Uyarısı)", dlStore: "Mağaza Adı", dlBadge: "İndirim Etiketi (ör. -20%)", dlAddr: "Adres (isteğe bağlı)", dlMap: "Google Maps (isteğe bağlı)", dlStart: "Başlangıç", dlEnd: "Bitiş", dlTitle: "Kampanya Başlığı", dlUrl: "Kampanya Linki (isteğe bağlı)", dlDesc: "Açıklama", dlSave: "Kaydet & Yayınla (9 dil)", dlNew: "+ Yeni Fırsat"
      },
      ku: {
        campHead: "💛 Kampanyayên Bexşê (bi xeta pêşketinê)",
        campTitle: "Sernavê Kampanyayê", campDesc: "Kurteşîrove", campTarget: "Armanc (NOK)", campRaised: "Komkirî (NOK)", campVipps: "Vipps a taybet (bijarte)", campSave: "Kampanyayê tomar bike", campNew: "+ Kampanyaya nû",
        zakatHead: "⚖️ Nirxên Zekat û Fitrê (NOK)", zGold: "Bihayê zêrê / gram (NOK)", zSilver: "Bihayê zîvê / gram (NOK)", zFitr: "Fitrê ji bo her kesî (NOK)", zSave: "Nirxan tomar bike",
        halalHead: "🥩 Rêbera Firoşgehên Helal li Harstad", hName: "Navê firoşgeh / xwaringehê", hType: "Cure", hTypeGro: "Market", hTypeRes: "Xwaringeh", hTypeOth: "Din", hAddr: "Navnîşan", hMap: "Girêdana Google Maps", hNote: "Şîrove / Demjimêr", hSave: "Cihê tomar bike", hNew: "+ Cihê nû",
        janHead: "🕊️ Komîteya Cenaze û Veşartinê (Harstad)", jCoord: "Navê komîteyê / berpirsî", jPhone: "Telefona bilez (+47)", jEmail: "E-name", jCem: "Agahiya goristana misilmanan", jSave: "Agahiyan tomar bike", dlHead: "🏷️ Daxistinên Firoşgehên Harstad (Hişyariya Serûpelê)", dlStore: "Navê firoşgehê", dlBadge: "Nîşan (-20%)", dlAddr: "Navnîşan (bijarte)", dlMap: "Google Maps (bijarte)", dlStart: "Destpêk", dlEnd: "Dawî", dlTitle: "Sernavê daxistinê", dlUrl: "Girêdan (bijarte)", dlDesc: "Şîrove", dlSave: "Tomar bike (9 ziman)", dlNew: "+ Pêşniyara nû"
      }
    };
    const CTA = CT_ADM[lang] || CT_ADM.nb;
    hydrateCommunityToolsDefaults(STORE);
    const campaigns = s.donationCampaigns || [];
    const editC = editingCampaignId ? campaigns.find(c => c.id === editingCampaignId) : null;
    const halalList = s.halalPlaces || [];
    const editH = editingHalalId ? halalList.find(h => h.id === editingHalalId) : null;
    const dealsList = s.deals || [];
    const editD = editingDealId ? dealsList.find(d => d.id === editingDealId) : null;
    const dealRows = dealsList.map(d => `
      <tr style="${(d.visible === false || d.active === false) ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;min-width:170px;">
          ${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-dl-chk" data-id="${d.id}" ${d.visible !== false && d.active !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}
          <strong>${escapeHtml(d.storeName || "")}</strong>${d.badge ? ` <span style="background:#0b2239;color:#f6dc9b;border-radius:99px;padding:1px 7px;font-size:0.72rem;font-weight:800;">${escapeHtml(d.badge)}</span>` : ""}
          <br/><small style="color:var(--ink-muted);">${escapeHtml(pickLang(d.title, lang))}</small>
        </td>
        <td style="white-space:nowrap;">${escapeHtml(d.startDate || "—")} → ${escapeHtml(d.endDate || "—")}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-dl" data-id="${d.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-outline btn-sm adm-tog-dl" data-id="${d.id}">${d.active !== false ? "⏸️" : "▶️"}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-dl" data-id="${d.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");
    const jz = s.janazah || DEFAULT_JANAZAH_CONFIG;
    const ctEmails = s.contactEmails || { general: "post@norkultursenter.no", membership: "medlem@norkultursenter.no", suggestions: "styre@norkultursenter.no", help: "sosialt@norkultursenter.no", noreply: "noreply@norkultursenter.no", webhookUrl: "" };
    const customLeisure = s.customLeisurePlaces || [];
    const editLs = editingLeisureId ? customLeisure.find(x => x.id === editingLeisureId) : null;
    const CT_MAIL_LS_ADM = {
      nb: {
        emHead: "📧 E-postmottakere for «Kontakt, Hjelp & Forslag» (auto-oversettes til norsk & arabisk)",
        emNote: "Alle meldinger fra nettstedet (uansett hvilke av de 9 språkene som brukes) sendes automatisk med både norsk og arabisk versjon til e-postadressen for hver avdeling.",
        emGen: "E-post for generelle henvendelser (Kontakt oss)",
        emHelp: "E-post for hjelpeforespørsler (Be om hjelp)",
        emSug: "E-post for medlemsforslag (Send ditt forslag)",
        emHook: "Valgfri server / Webhook API URL (for direkte innsending uten e-postklient)",
        emSave: "Lagre avdelings-e-poster",
        lsHead: "🏖️ Egne familie- & fritidssteder i Harstad (parker, lekeplasser, strender)",
        lsName: "Stedsnavn",
        lsCat: "Kategori",
        lsCatPark: "🌳 Park & natur",
        lsCatBeach: "🏖️ Strand & fjord",
        lsCatKids: "🎠 Lekeplass & inneaktivitet",
        lsAddr: "Område / Adresse",
        lsMap: "Google Maps-lenke (valgfritt)",
        lsNote: "Beskrivelse for muslimske familier (auto-oversettes til alle 9 språk)",
        lsSave: "Lagre fritidssted (9 språk)",
        lsNew: "+ Nytt sted"
      },
      en: {
        emHead: "📧 Department Emails for «Contact, Help & Suggestions» (Auto-translated to Norwegian & Arabic)",
        emNote: "Every message submitted in any of the 9 languages is automatically formatted in BOTH Norwegian and Arabic and routed to its department email below.",
        emGen: "General Contact Email (Contact Us)",
        emHelp: "Confidential Help Requests Email (Request Help)",
        emSug: "Member Suggestions Email (Send Your Suggestion)",
        emHook: "Optional Direct Email Webhook / API URL (for direct server dispatch)",
        emSave: "Save Department Emails",
        lsHead: "🏖️ Custom Family Leisure Places in Harstad (Parks, Playgrounds, Beaches)",
        lsName: "Place Name",
        lsCat: "Category",
        lsCatPark: "🌳 Parks & Nature",
        lsCatBeach: "🏖️ Beaches & Fjords",
        lsCatKids: "🎠 Kids & Indoor Play",
        lsAddr: "Area / Address",
        lsMap: "Google Maps URL (optional)",
        lsNote: "Family-friendly description (auto-translated to all 9 languages)",
        lsSave: "Save Leisure Place (9 langs)",
        lsNew: "+ New Place"
      },
      ar: {
        emHead: "📧 عناوين البريد الإلكتروني لأقسام «راسلنا، طلب المساعدة، وأرسل مقترحك»",
        emNote: "كل رسالة ترد من الموقع بأي لغة من اللغات التسع تُترجم تلقائياً وتُرسل بالنرويجية والعربية معاً إلى البريد المخصص لكل قسم أدناه (يمكنك تحديثها فور حجز الدومين وإنشاء الإيميلات الرسمية).",
        emGen: "بريد قسم الاستفسارات العامة (راسلنا)",
        emHelp: "بريد قسم طلب المساعدة السري (طلب المساعدة)",
        emSug: "بريد قسم مقترحات الأعضاء (أرسل مقترحك)",
        emHook: "رابط خادم إرسال مباشر Webhook / API (اختياري للإرسال الصامت المباشر مستقبلاً)",
        emSave: "حفظ عناوين البريد للأقسام",
        lsHead: "🏖️ إدارة أماكن الترفيه والحدائق والشواطئ الأسرية في هارستاد",
        lsName: "اسم المكان",
        lsCat: "التصنيف",
        lsCatPark: "🌳 حدائق ومتنزهات وطبيعة",
        lsCatBeach: "🏖️ شواطئ ومضائق بحرية",
        lsCatKids: "🎠 ألعاب أطفال وأماكن مغلقة",
        lsAddr: "المنطقة / العنوان",
        lsMap: "رابط خرائط غوغل (اختياري)",
        lsNote: "وصف المكان وملاءمته للأسرة المسلمة (يُترجم تلقائياً لجميع اللغات التسع)",
        lsSave: "حفظ المكان الترفيهي (9 لغات)",
        lsNew: "+ مكان جديد"
      },
      ur: {
        emHead: "📧 رابطہ، مدد اور تجاویز کے لیے شعبہ وار ای میلز (نارویجن + عربی ترجمہ)",
        emNote: "ویب سائٹ سے کسی بھی زبان میں بھیجا گیا پیغام خودکار طور پر نارویجن اور عربی دونوں میں متعلقہ ای میل پر بھیجا جائے گا۔",
        emGen: "عمومی رابطہ ای میل",
        emHelp: "مدد کی درخواست ای میل",
        emSug: "ارکان کی تجاویز ای میل",
        emHook: "اختیاری Webhook / API URL",
        emSave: "ای میلز محفوظ کریں",
        lsHead: "🏖️ ہارسٹاڈ کے خاندانی تفریحی مقامات (پارکس، ساحل، کھیل)",
        lsName: "مقام کا نام",
        lsCat: "زمرہ",
        lsCatPark: "🌳 پارکس اور فطرت",
        lsCatBeach: "🏖️ ساحل",
        lsCatKids: "🎠 بچوں کے کھیل",
        lsAddr: "پتہ / علاقہ",
        lsMap: "گوگل میپس لنک (اختیاری)",
        lsNote: "خاندانی تفصیل (9 زبانوں میں خودکار ترجمہ)",
        lsSave: "مقام محفوظ کریں (9 زبانیں)",
        lsNew: "+ نیا مقام"
      },
      fa: {
        emHead: "📧 ایمیل‌های بخش‌های تماس، کمک و پیشنهادها (ترجمه نارویژی + عربی)",
        emNote: "هر پیام ارسالی به هر زبان به‌طور خودکار به هر دو زبان نارویژی و عربی ترجمه و به ایمیل بخش مربوطه ارسال می‌شود.",
        emGen: "ایمیل تماس عمومی",
        emHelp: "ایمیل درخواست کمک",
        emSug: "ایمیل پیشنهادهای اعضا",
        emHook: "لینک اختیاری Webhook / API",
        emSave: "ذخیره ایمیل‌ها",
        lsHead: "🏖️ مکان‌های تفریح خانوادگی هارستاد (پارک، ساحل، بازی)",
        lsName: "نام مکان",
        lsCat: "دسته",
        lsCatPark: "🌳 پارک و طبیعت",
        lsCatBeach: "🏖️ ساحل",
        lsCatKids: "🎠 بازی کودکان",
        lsAddr: "آدرس / منطقه",
        lsMap: "لینک گوگل مپس (اختیاری)",
        lsNote: "توضیح خانوادگی (ترجمه خودکار به ۹ زبان)",
        lsSave: "ذخیره مکان (۹ زبان)",
        lsNew: "+ مکان جدید"
      },
      ps: {
        emHead: "📧 د اړیکې، مرستې او وړاندیزونو برېښنالیکونه (نارویژي + عربي)",
        emNote: "هر پیغام چې په هره ژبه واستول شي په اتومات ډول نارویژي او عربي ته ژباړل کېږي.",
        emGen: "د عمومي اړیکې برېښنالیک",
        emHelp: "د مرستې غوښتنې برېښنالیک",
        emSug: "د وړاندیزونو برېښنالیک",
        emHook: "اختیاري Webhook / API لینک",
        emSave: "برېښنالیکونه ثبتول",
        lsHead: "🏖️ د هارسټاد کورني تفریحي ځایونه (پارکونه، ساحل، لوبې)",
        lsName: "د ځای نوم",
        lsCat: "کټګوري",
        lsCatPark: "🌳 پارک او طبیعت",
        lsCatBeach: "🏖️ ساحل",
        lsCatKids: "🎠 د ماشومانو لوبې",
        lsAddr: "پته / سیمه",
        lsMap: "ګوګل نقشه (اختیاري)",
        lsNote: "کورنۍ تشریح (۹ ژبو ته اتومات ژباړه)",
        lsSave: "ځای ثبتول (۹ ژبې)",
        lsNew: "+ نوی ځای"
      },
      so: {
        emHead: "📧 Iimayllada Qaybaha «Xiriirka, Caawimaadda & Soo-jeedinta» (Norsk + Carabi)",
        emNote: "Fariin kasta oo laga soo diro bogga si toos ah ayaa loogu turjumaa Norwiiji iyo Carabi labadaba waxaana loo diraa iimaylka qaybteeda.",
        emGen: "Iimaylka Xiriirka Guud",
        emHelp: "Iimaylka Codsiyada Caawimaadda",
        emSug: "Iimaylka Soo-jeedinta Xubnaha",
        emHook: "Webhook / API URL (ikhtiyaari)",
        emSave: "Kaydi Iimayllada",
        lsHead: "🏖️ Goobaha Madadaalada Qoyska ee Harstad",
        lsName: "Magaca Goobta",
        lsCat: "Nooca",
        lsCatPark: "🌳 Beero & Dabeecad",
        lsCatBeach: "🏖️ Xeebaha",
        lsCatKids: "🎠 Ciyaaraha Carruurta",
        lsAddr: "Ciwaanka",
        lsMap: "Google Maps (ikhtiyaari)",
        lsNote: "Faahfaahinta qoyska (9 luqadood)",
        lsSave: "Kaydi Goobta (9 luqadood)",
        lsNew: "+ Goob cusub"
      },
      tr: {
        emHead: "📧 «İletişim, Yardım & Öneri» Bölüm E-postaları (Norveççe + Arapça Otomatik Çeviri)",
        emNote: "Siteden 9 dilden herhangi biriyle gönderilen her mesaj otomatik olarak hem Norveççe hem Arapça hazırlanıp ilgili bölüm e-postasına yönlendirilir.",
        emGen: "Genel İletişim E-postası",
        emHelp: "Gizli Yardım Talepleri E-postası",
        emSug: "Üye Önerileri E-postası",
        emHook: "İsteğe Bağlı Webhook / API URL",
        emSave: "Bölüm E-postalarını Kaydet",
        lsHead: "🏖️ Harstad Aile & Dinlenme Yerleri (Parklar, Oyun Alanları, Plajlar)",
        lsName: "Yer Adı",
        lsCat: "Kategori",
        lsCatPark: "🌳 Park & Doğa",
        lsCatBeach: "🏖️ Plaj & Fiyort",
        lsCatKids: "🎠 Çocuk & Kapalı Oyun",
        lsAddr: "Adres / Bölge",
        lsMap: "Google Maps Bağlantısı (isteğe bağlı)",
        lsNote: "Aile dostu açıklama (9 dile otomatik çeviri)",
        lsSave: "Yeri Kaydet (9 dil)",
        lsNew: "+ Yeni Yer"
      },
      ku: {
        emHead: "📧 E-nameyên Beşên «Têkilî, Alîkarî & Pêşniyar» (Norwêcî + Erebî)",
        emNote: "Her peyama ku bi her yek ji 9 zimanan tê şandin bi xweber hem bi Norwêcî hem bi Erebî ji e-nameya beşa xwe re tê şandin.",
        emGen: "E-nameya Têkiliya Giştî",
        emHelp: "E-nameya Daxwazên Alîkariyê",
        emSug: "E-nameya Pêşniyarên Endaman",
        emHook: "Webhook / API URL (bijarte)",
        emSave: "E-nameyan Tomar bike",
        lsHead: "🏖️ Cihên Şahî û Bêhnvedanê yên Malbatê li Harstad",
        lsName: "Navê Cihî",
        lsCat: "Beş",
        lsCatPark: "🌳 Park & Xweza",
        lsCatBeach: "🏖️ Perav",
        lsCatKids: "🎠 Lîstika Zarokan",
        lsAddr: "Navnîşan",
        lsMap: "Google Maps (bijarte)",
        lsNote: "Şîrove ji bo malbatan (9 ziman)",
        lsSave: "Cihî Tomar bike (9 ziman)",
        lsNew: "+ Cihê nû"
      }
    };
    const CML = CT_MAIL_LS_ADM[lang] || CT_MAIL_LS_ADM.nb;
    const lsRows = customLeisure.map(ls => `
      <tr style="${ls.visible === false ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;min-width:170px;">
          ${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-ls-chk" data-id="${ls.id}" ${ls.visible !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}
          <strong>${escapeHtml(ls.name || "")}</strong>${ls.address ? `<br/><small style="color:var(--ink-muted);">${escapeHtml(ls.address)}</small>` : ""}
        </td>
        <td>${escapeHtml(ls.cat === "beach" ? CML.lsCatBeach : (ls.cat === "kids" ? CML.lsCatKids : CML.lsCatPark))}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-ls" data-id="${ls.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-ls" data-id="${ls.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");
    const recCfg = s.recurringDonation || { enabled: true, amounts: [100, 200, 300, 500], vippsRecurringUrl: "", vippsRecurringApiUrl: "", avtaleGiroKid: "", taxDeductibleEnabled: false };
    const pledgesList = STORE.recurringPledges || [];
    const customEncList = s.customEncyclopedia || [];
    const editEnc = editingEncId ? customEncList.find(x => x.id === editingEncId) : null;
    const REC_ENC_ADM = {
      nb: {
        recHead: "🔄 Fast månedlig giver (Faste gaver – Bank & Vipps Recurring)",
        recEnable: "Aktiver fanen «Fast månedlig giver» i Støtt oss",
        recAmounts: "Foreslåtte beløp pr. måned (NOK, adskilt med komma)",
        recVippsUrl: "Direkte lenke til Vipps Faste Betalinger / giverportal (valgfritt)",
        recVippsApi: "Vipps Recurring API Endpoint (Cloudflare Worker / Firebase Function)",
        recKid: "AvtaleGiro / KID-nummer (valgfritt)",
        recTax: "Vis merknad om skattefradrag (kun hvis godkjent av Skatteetaten)",
        recSave: "Lagre innstillinger for faste gaver",
        pledgeHead: "Registrerte faste givere (lokalt på enheten – GDPR)",
        pledgeExport: "📤 Eksporter CSV",
        encHead: "📚 Islamsk leksikon & Qaf AI-integrasjon",
        qafUrl: "Qaf AI nettadresse / app-lenke",
        qafApi: "Qaf AI API Endpoint (valgfritt – for direkte svar i vinduet senere)",
        qafSave: "Lagre Qaf AI-innstillinger",
        encAddHead: "Legg til / rediger eget spørsmål i leksikonet (auto-oversettes til alle 9 språk)",
        encCat: "Kategori",
        encTitle: "Spørsmål / Tittel",
        encBody: "Svar / Forklaring",
        encSave: "Lagre i leksikonet (9 språk)",
        encNew: "+ Nytt spørsmål"
      },
      en: {
        recHead: "🔄 Monthly Recurring Donations (Faste gaver – Bank & Vipps Recurring)",
        recEnable: "Enable «Monthly Recurring Donor» tab inside Donate modal",
        recAmounts: "Suggested monthly amounts (NOK, comma-separated)",
        recVippsUrl: "Direct Vipps Recurring / Donor Portal URL (optional)",
        recVippsApi: "Vipps Recurring API Endpoint (Cloudflare Worker / Firebase Function)",
        recKid: "AvtaleGiro / KID Reference (optional)",
        recTax: "Show tax deduction notice (enable only if Skatteetaten approved)",
        recSave: "Save Recurring Donation Settings",
        pledgeHead: "Recorded Monthly Donor Pledges (Local GDPR-private)",
        pledgeExport: "📤 Export CSV",
        encHead: "📚 Islamic Encyclopedia & Qaf AI Integration",
        qafUrl: "Qaf AI Website / App URL",
        qafApi: "Qaf AI API Endpoint (optional – for future in-modal live replies)",
        qafSave: "Save Qaf AI Settings",
        encAddHead: "Add / Edit Custom Encyclopedia Entry (auto-translated to all 9 languages)",
        encCat: "Category",
        encTitle: "Question / Topic Title",
        encBody: "Answer / Explanation",
        encSave: "Save to Encyclopedia (9 langs)",
        encNew: "+ New Entry"
      },
      ar: {
        recHead: "🔄 إعدادات التبرع الشهري الثابت (Faste gaver – التحويل البنكي وVipps Recurring)",
        recEnable: "تفعيل تبويب «التبرع الشهري الثابت» داخل نافذة التبرع",
        recAmounts: "المبالغ الشهرية المقترحة (NOK مفصولة بفاصلة)",
        recVippsUrl: "رابط الاشتراك الشهري المباشر في Vipps (اختياري)",
        recVippsApi: "رابط واجهة Vipps Recurring API الخلفية (Cloudflare Worker / Firebase)",
        recKid: "رقم KID / AvtaleGiro (اختياري)",
        recTax: "إظهار ملاحظة الإعفاء الضريبي Skattefradrag (يُفعّل فقط بعد اعتماد Skatteetaten)",
        recSave: "حفظ إعدادات التبرع الشهري",
        pledgeHead: "سجل تعهدات المتبرعين الشهريين (محلي على الجهاز لحماية الخصوصية GDPR)",
        pledgeExport: "📤 تصدير CSV",
        encHead: "📚 إدارة الموسوعة الإسلامية والربط مع تطبيق Qaf AI",
        qafUrl: "رابط تطبيق / موقع Qaf AI",
        qafApi: "رابط واجهة Qaf AI API (اختياري — للتكامل المباشر داخل النافذة مستقبلاً)",
        qafSave: "حفظ إعدادات Qaf AI",
        encAddHead: "إضافة / تعديل موضوع أو سؤال في الموسوعة (يُترجم تلقائياً لجميع اللغات التسع)",
        encCat: "القسم",
        encTitle: "عنوان الموضوع أو السؤال",
        encBody: "الإجابة والشرح",
        encSave: "حفظ ونشر في الموسوعة (9 لغات)",
        encNew: "+ موضوع جديد"
      },
      ur: {
        recHead: "🔄 ماہانہ مستقل عطیات (Faste gaver – بینک اور Vipps Recurring)",
        recEnable: "عطیات ونڈو میں ماہانہ مستقل عطیات ٹیب فعال کریں",
        recAmounts: "تجویز کردہ ماہانہ رقوم (NOK)",
        recVippsUrl: "Vipps Recurring براہِ راست لنک (اختیاری)",
        recVippsApi: "Vipps Recurring API Endpoint (اختیاری)",
        recKid: "AvtaleGiro / KID نمبر (اختیاری)",
        recTax: "ٹیکس چھوٹ (Skattefradrag) نوٹ دکھائیں",
        recSave: "ماہانہ عطیات کی ترتیبات محفوظ کریں",
        pledgeHead: "ماہانہ عطیہ دہندگان کے وعدے (مقامی GDPR)",
        pledgeExport: "📤 CSV ایکسپورٹ",
        encHead: "📚 اسلامی انسائیکلوپیڈیا اور Qaf AI",
        qafUrl: "Qaf AI ویب/ایپ لنک",
        qafApi: "Qaf AI API Endpoint (اختیاری)",
        qafSave: "Qaf AI ترتیبات محفوظ کریں",
        encAddHead: "انسائیکلوپیڈیا میں نیا سوال شامل / ترمیم کریں (9 زبانیں)",
        encCat: "زمرہ",
        encTitle: "عنوان / سوال",
        encBody: "جواب / وضاحت",
        encSave: "محفوظ کریں (9 زبانیں)",
        encNew: "+ نیا سوال"
      },
      fa: {
        recHead: "🔄 کمک‌های ماهانه ثابت (Faste gaver – بانک و Vipps Recurring)",
        recEnable: "فعال‌سازی تب کمک ماهانه ثابت در پنجره کمک‌ها",
        recAmounts: "مبالغ پیشنهادی ماهانه (NOK)",
        recVippsUrl: "لینک مستقیم Vipps Recurring (اختیاری)",
        recVippsApi: "آدرس Vipps Recurring API (اختیاری)",
        recKid: "شماره AvtaleGiro / KID (اختیاری)",
        recTax: "نمایش نکته تخفیف مالیاتی (Skattefradrag)",
        recSave: "ذخیره تنظیمات کمک ماهانه",
        pledgeHead: "تعهدهای حامیان ماهانه (ذخیره محلی GDPR)",
        pledgeExport: "📤 خروجی CSV",
        encHead: "📚 دانشنامه اسلامی و Qaf AI",
        qafUrl: "لینک وب/اپ Qaf AI",
        qafApi: "آدرس Qaf AI API (اختیاری)",
        qafSave: "ذخیره تنظیمات Qaf AI",
        encAddHead: "افزودن / ویرایش پرسش در دانشنامه (۹ زبان)",
        encCat: "دسته",
        encTitle: "عنوان / پرسش",
        encBody: "پاسخ / توضیح",
        encSave: "ذخیره (۹ زبان)",
        encNew: "+ پرسش جدید"
      },
      ps: {
        recHead: "🔄 میاشتنۍ دوامداره مرستې (Faste gaver – بانک او Vipps)",
        recEnable: "د مرستو په کړکۍ کې میاشتنۍ برخه فعاله کړئ",
        recAmounts: "وړاندیز شوې میاشتنۍ اندازې (NOK)",
        recVippsUrl: "د Vipps Recurring مستقیم لینک (اختیاري)",
        recVippsApi: "د Vipps Recurring API پته (اختیاري)",
        recKid: "AvtaleGiro / KID شمېره (اختیاري)",
        recTax: "د مالیې تخفیف (Skattefradrag) یادونه وښایاست",
        recSave: "د میاشتنۍ مرستې ترتیبات ثبتول",
        pledgeHead: "د میاشتنیو ملاتړو ژمنې (محرم GDPR)",
        pledgeExport: "📤 CSV صادرول",
        encHead: "📚 اسلامي پوهنغونډ او Qaf AI",
        qafUrl: "د Qaf AI ویب/اپ لینک",
        qafApi: "د Qaf AI API پته (اختیاري)",
        qafSave: "د Qaf AI ترتیبات ثبتول",
        encAddHead: "په پوهنغونډ کې نوې پوښتنه زیاتول / سمول (۹ ژبې)",
        encCat: "کټګوري",
        encTitle: "سرلیک / پوښتنه",
        encBody: "ځواب / تشریح",
        encSave: "ثبتول (۹ ژبې)",
        encNew: "+ نوې پوښتنه"
      },
      so: {
        recHead: "🔄 Tabaruca Billeedka Joogtada ah (Faste gaver – Bank & Vipps)",
        recEnable: "Shid qaybta tabaruca billeedka",
        recAmounts: "Qaddarrada bisha (NOK)",
        recVippsUrl: "Linkiga Vipps Faste Betalinger (ikhtiyaari)",
        recVippsApi: "Vipps Recurring API Endpoint (ikhtiyaari)",
        recKid: "AvtaleGiro / KID (ikhtiyaari)",
        recTax: "Muuji ogeysiiska Skattefradrag",
        recSave: "Kaydi mîhengaha",
        pledgeHead: "Diiwaanka ballanqaadyada billeedka (GDPR)",
        pledgeExport: "📤 Dhoofi CSV",
        encHead: "📚 Qaamuuska Islaamka & Qaf AI",
        qafUrl: "Linkiga Qaf AI",
        qafApi: "Qaf AI API Endpoint (ikhtiyaari)",
        qafSave: "Kaydi Qaf AI",
        encAddHead: "Ku dar / wax ka beddel mawduuc (9 luqadood)",
        encCat: "Qaybta",
        encTitle: "Su'aal / Cinwaan",
        encBody: "Jawaab / Faahfaahin",
        encSave: "Kaydi (9 luqadood)",
        encNew: "+ Cusub"
      },
      tr: {
        recHead: "🔄 Aylık Düzenli Bağış (Faste gaver – Banka & Vipps Recurring)",
        recEnable: "Bağış penceresinde «Aylık Düzenli Bağış» sekmesini etkinleştir",
        recAmounts: "Önerilen aylık tutarlar (NOK, virgülle)",
        recVippsUrl: "Doğrudan Vipps Düzenli Ödeme Bağlantısı (isteğe bağlı)",
        recVippsApi: "Vipps Recurring API Endpoint (Cloudflare Worker)",
        recKid: "AvtaleGiro / KID Numarası (isteğe bağlı)",
        recTax: "Vergi indirimi (Skattefradrag) notunu göster",
        recSave: "Düzenli Bağış Ayarlarını Kaydet",
        pledgeHead: "Kayıtlı Aylık Bağış Taahhütleri (Yerel GDPR)",
        pledgeExport: "📤 CSV Dışa Aktar",
        encHead: "📚 İslam Ansiklopedisi & Qaf AI Entegrasyonu",
        qafUrl: "Qaf AI Web / Uygulama Bağlantısı",
        qafApi: "Qaf AI API Endpoint (isteğe bağlı)",
        qafSave: "Qaf AI Ayarlarını Kaydet",
        encAddHead: "Ansiklopediye Özel Konu Ekle / Düzenle (9 dilde otomatik çeviri)",
        encCat: "Kategori",
        encTitle: "Soru / Konu Başlığı",
        encBody: "Cevap / Açıklama",
        encSave: "Ansiklopediye Kaydet (9 dil)",
        encNew: "+ Yeni Konu"
      },
      ku: {
        recHead: "🔄 Bexşa Mehane ya Sabît (Faste gaver – Bank & Vipps Recurring)",
        recEnable: "Beşa bexşa mehane çalak bike",
        recAmounts: "Mîqdarên mehane (NOK)",
        recVippsUrl: "Girêdana Vipps Recurring (bijarte)",
        recVippsApi: "Vipps Recurring API Endpoint (bijarte)",
        recKid: "AvtaleGiro / KID (bijarte)",
        recTax: "Têbîniya kêmkirina bacê (Skattefradrag) nîşan bide",
        recSave: "Mîhengan tomar bike",
        pledgeHead: "Sozên Bexşkarên Mehane (Herêmî GDPR)",
        pledgeExport: "📤 CSV Derxe",
        encHead: "📚 Ansîklopediya Îslamî & Qaf AI",
        qafUrl: "Girêdana Qaf AI",
        qafApi: "Qaf AI API Endpoint (bijarte)",
        qafSave: "Mîhengên Qaf AI tomar bike",
        encAddHead: "Mijareke taybet li ansîklopediyê zêde bike (9 ziman)",
        encCat: "Beş",
        encTitle: "Pirs / Sernav",
        encBody: "Bersiv / Şîrove",
        encSave: "Tomar bike (9 ziman)",
        encNew: "+ Mijara nû"
      }
    };
    const RE = REC_ENC_ADM[lang] || REC_ENC_ADM.nb;
    const encUiCats = (window.NKS_ENCYCLOPEDIA_UI && window.NKS_ENCYCLOPEDIA_UI[lang] && window.NKS_ENCYCLOPEDIA_UI[lang].cats) || { foundations: "Foundations & Tawhid", north_norway: "Nord-Norge", islam_pillars: "Islam", iman_pillars: "Iman", worship: "Worship", family_ethics: "Family" };
    const encRows = customEncList.map(e => `
      <tr style="${e.visible === false ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;min-width:190px;">
          ${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-enc-chk" data-id="${e.id}" ${e.visible !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}
          <strong>${escapeHtml(pickLang(e.title, lang))}</strong>
        </td>
        <td>${escapeHtml(encUiCats[e.cat] || e.cat)}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-enc" data-id="${e.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-enc" data-id="${e.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");
    const pledgeRows = pledgesList.map(pl => `
      <tr>
        <td><strong>${escapeHtml(pl.name || "—")}</strong></td>
        <td dir="ltr">${escapeHtml(String(pl.amountNok || 0))} NOK/mnd</td>
        <td>${escapeHtml(pl.purpose || "")}</td>
        <td dir="ltr">${escapeHtml(pl.phone || pl.email || "—")}</td>
        <td>${escapeHtml(pl.date || "")}</td>
        <td><button type="button" class="btn btn-danger btn-sm adm-del-pledge" data-id="${pl.id}">&times;</button></td>
      </tr>
    `).join("");

    const campRows = campaigns.map(c => {
      const pct = c.targetNok > 0 ? Math.min(100, Math.round(((Number(c.raisedNok) || 0) / Number(c.targetNok)) * 100)) : 0;
      return `
        <tr>
          <td style="white-space:normal;min-width:170px;"><strong>${escapeHtml(pickLang(c.title, lang))}</strong></td>
          <td dir="ltr" style="white-space:nowrap;">${Number(c.raisedNok || 0).toLocaleString()} / ${Number(c.targetNok || 0).toLocaleString()} NOK (${pct}%)</td>
          <td style="text-align:center;">${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-camp-chk" data-id="${c.id}" ${c.active !== false ? "checked" : ""} title="👁️" />` : (c.active !== false ? "✅" : "⏸️")}</td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm adm-edit-camp" data-id="${c.id}">${escapeHtml(tMain("btnEdit"))}</button>
            <button type="button" class="btn btn-outline btn-sm adm-tog-camp" data-id="${c.id}">${c.active !== false ? "⏸️" : "▶️"}</button>
            <button type="button" class="btn btn-danger btn-sm adm-del-camp" data-id="${c.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>`;
    }).join("");

    const halalRows = halalList.map(h => `
      <tr style="${h.visible === false ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;min-width:160px;">${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-hl-chk" data-id="${h.id}" ${h.visible !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}<strong>${escapeHtml(h.name)}</strong><br/><small style="color:var(--ink-muted);">${escapeHtml(h.address || "")}</small></td>
        <td>${escapeHtml(h.type === "restaurant" ? CTA.hTypeRes : (h.type === "other" ? CTA.hTypeOth : CTA.hTypeGro))}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-halal" data-id="${h.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-halal" data-id="${h.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const _sortAdmBd = (arr) => arr.slice().sort((a, b) => (Number(a.sortOrder) || 99) - (Number(b.sortOrder) || 99));
    const admRegBoard = _sortAdmBd((STORE.board || []).filter(b => b && !isDeputyBoardMember(b)));
    const admDepBoard = _sortAdmBd((STORE.board || []).filter(b => b && isDeputyBoardMember(b)));
    const _admIco3d = (k) => `<img src="images/icon-${k}.png?v=11.15" class="board-badge-ico" alt="" width="16" height="16" loading="lazy" />`;
    const _buildAdmBoardRow = (b, idx, isDep) => `
      <tr style="${b.visible === false ? "opacity:0.55;" : (isDep ? "background:#f8fafc;" : "")}">
        <td style="text-align:center;font-weight:800;color:${isDep ? "#0f4c5c" : "#0b2239"};" dir="ltr">#${Number(b.sortOrder) || (idx + 1)}</td>
        <td>${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-bd-chk" data-id="${b.id}" ${b.visible !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}<strong>${escapeHtml(pickLang(b.name, lang))}</strong> <span class="board-type-pill ${isDep ? "is-deputy" : "is-regular"}" style="font-size:0.7rem;padding:1px 7px;margin-inline-start:4px;">${_admIco3d(isDep ? "dsb-shield" : "member")}<span>${escapeHtml(ext9(isDep ? "bmDepTag" : "bmRegTag", lang))}</span></span></td>
        <td>${escapeHtml(pickLang(b.roleBadge, lang))}${(() => { const cm = b.committeeKey ? getBoardCommitteeByKey(b.committeeKey) : null; return cm ? `<div style="margin-top:3px;"><span style="display:inline-flex;align-items:center;gap:4px;font-size:0.72rem;font-weight:700;padding:2px 8px;border-radius:99px;background:#fef8e7;color:#78350f;border:1px solid #e5c166;">${_admIco3d(cm.iconKey || "bylaws")}<span>${cm.num}. ${escapeHtml(pickLang(cm.name, lang))}</span></span></div>` : ""; })()}</td>
        <td dir="ltr">${escapeHtml(b.email)}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-board" data-id="${b.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-board" data-id="${b.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>`;
    const boardRows = `
      <tr class="adm-board-grp-row is-regular"><td colspan="5"><strong class="nks-heading-ico">${_admIco3d("member")}<span>${escapeHtml(ext9("bmRegHead", lang))} (${admRegBoard.length})</span></strong></td></tr>
      ${admRegBoard.map((b, i) => _buildAdmBoardRow(b, i, false)).join("")}
      <tr class="adm-board-grp-row is-deputy"><td colspan="5"><strong class="nks-heading-ico">${_admIco3d("dsb-shield")}<span>${escapeHtml(ext9("bmDepHead", lang))} (${admDepBoard.length})</span></strong></td></tr>
      ${admDepBoard.map((b, i) => _buildAdmBoardRow(b, i, true)).join("")}
    `;

    const catPills = (s.newsCategories || []).map(c => `
      <span class="filter-pill" style="display:inline-flex;align-items:center;gap:6px;">
        ${escapeHtml(pickLang(c.labels, lang))} (${c.key})
        <button type="button" class="adm-del-cat" data-key="${c.key}" style="border:none;background:none;color:var(--danger);cursor:pointer;font-weight:900;">&times;</button>
      </span>
    `).join("");

    const SET_NAV_9 = {
      nb: { all: "📋 Alle (13)", fin: "💰 Økonomi, donasjoner & zakat", svc: "🏪 Harstad-tjenester, tilbud & drivstoff", core: "⚙️ Konstanter, e-post & styre", expAll: "📂 Åpne alle", colAll: "📁 Lukk alle" },
      en: { all: "📋 All (13)", fin: "💰 Finance, Donations & Zakat", svc: "🏪 Harstad Services, Deals & Fuel", core: "⚙️ Core Constants, Emails & Board", expAll: "📂 Expand All", colAll: "📁 Collapse All" },
      ar: { all: "📋 الكل (13)", fin: "💰 المالية والتبرعات والزكاة", svc: "🏪 خدمات هارستاد والوقود والعروض", core: "⚙️ الثوابت التقنية والبريد والمجلس", expAll: "📂 فتح الكل", colAll: "📁 طيّ الكل" },
      ur: { all: "📋 سب (13)", fin: "💰 مالیات، عطیات اور زکوٰۃ", svc: "🏪 ہارسٹاڈ سروسز، آفرز اور ایندھن", core: "⚙️ بنیادی ترتیبات، ای میل اور بورڈ", expAll: "📂 سب کھولیں", colAll: "📁 سب بند کریں" },
      fa: { all: "📋 همه (۱۳)", fin: "💰 مالی، کمک‌ها و زکات", svc: "🏪 خدمات هارستاد، تخفیف‌ها و سوخت", core: "⚙️ تنظیمات پایه، ایمیل و هیئت‌مدیره", expAll: "📂 باز کردن همه", colAll: "📁 بستن همه" },
      ps: { all: "📋 ټول (۱۳)", fin: "💰 مالي، مرستې او زکات", svc: "🏪 د هارسټاد خدمتونه، تخفیفونه او تېل", core: "⚙️ اساسي تنظیمات، برېښنالیک او پلاوی", expAll: "📂 ټول خلاص کړئ", colAll: "📁 ټول وتړئ" },
      so: { all: "📋 Dhammaan (13)", fin: "💰 Maaliyadda, Deeqaha & Sakada", svc: "🏪 Adeegyada Harstad, Shidaalka & Qiimo-dhimiska", core: "⚙️ Dejinta Guud, Iimayl & Guddi", expAll: "📂 Fur Dhammaan", colAll: "📁 Xir Dhammaan" },
      tr: { all: "📋 Tümü (13)", fin: "💰 Mali, Bağış & Zekât", svc: "🏪 Harstad Hizmetleri, Fırsatlar & Yakıt", core: "⚙️ Sabitler, E-posta & Yönetim Kurulu", expAll: "📂 Tümünü Aç", colAll: "📁 Tümünü Kapat" },
      ku: { all: "📋 Hemû (13)", fin: "💰 Darayî, Alîkarî & Zekat", svc: "🏪 Xizmetên Harstad, Daxistin & Sotemenî", core: "⚙️ Mîhengên Bingehîn, E-peyam & Lijne", expAll: "📂 Hemûyan Veke", colAll: "📁 Hemûyan Bigire" }
    };
    const SN = SET_NAV_9[lang] || SET_NAV_9.nb;
    const _sgShow = (g) => (admSettingsGroup === "all" || admSettingsGroup === g) ? "" : ' style="display:none;"';

    box.innerHTML = `
      <div class="adm-set-nav-bar" role="navigation" aria-label="Settings Sections">
        <div class="adm-set-nav-pills">
          <button type="button" class="filter-pill ${admSettingsGroup === "all" ? "active" : ""}" data-set-filter="all">${escapeHtml(SN.all)}</button>
          <button type="button" class="filter-pill ${admSettingsGroup === "finance" ? "active" : ""}" data-set-filter="finance">${escapeHtml(SN.fin)}</button>
          <button type="button" class="filter-pill ${admSettingsGroup === "services" ? "active" : ""}" data-set-filter="services">${escapeHtml(SN.svc)}</button>
          <button type="button" class="filter-pill ${admSettingsGroup === "core" ? "active" : ""}" data-set-filter="core">${escapeHtml(SN.core)}</button>
        </div>
        <div class="adm-set-nav-tools">
          <button type="button" class="btn btn-outline btn-sm" id="adm-set-expand-all">${escapeHtml(SN.expAll)}</button>
          <button type="button" class="btn btn-outline btn-sm" id="adm-set-collapse-all">${escapeHtml(SN.colAll)}</button>
        </div>
      </div>

      <!-- 1. Donations (Group: finance) -->
      <div class="adm-set-block" data-set-grp="finance"${_sgShow("finance")}>
      <h4 id="adm-sec-donations" style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("donateMgrHead"))}</h4>
      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(tAdm("lblVippsNum"))}</label><input type="text" id="set-vipps" class="form-control" value="${escapeHtml(s.vippsNumber || "")}" placeholder="123456" /></div>
        <div class="form-group"><label>${escapeHtml(SL.vippsCode)}</label><input type="text" id="set-vipps-code" class="form-control" value="${escapeHtml(s.vippsCode || "")}" placeholder="https://qr.vipps.no/... / #123456" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblBankAcc"))}</label><input type="text" id="set-bank" class="form-control" value="${escapeHtml(s.bankAccount || "")}" /></div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblVippsQr"))}</label>
          <input type="file" id="set-vipps-qr" accept="image/*" class="form-control" />
          ${s.vippsQrImage ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${escapeHtml(safeMediaUrl(s.vippsQrImage))}" style="width:76px;height:76px;object-fit:contain;border:1px solid var(--border);border-radius:8px;" /><button type="button" id="set-clear-vipps-qr" class="btn btn-danger btn-sm">&times;</button></div>` : ""}
        </div>
      </div>

      <hr style="margin:18px 0;border:none;border-top:1px solid var(--border);" />
      </div>

      <!-- 2. Site Constants, News Categories, Tawkit & BankID (Group: core) -->
      <div class="adm-set-block" data-set-grp="core"${_sgShow("core")}>
      <h4 id="adm-sec-constants" style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("constantsHead"))}</h4>
      <div class="filter-pills">${catPills}</div>
      <div style="display:flex;gap:8px;margin-bottom:14px;">
        <input type="text" id="set-new-cat" class="form-control" placeholder="${escapeHtml(tAdm("lblNewCat"))}" />
        <button type="button" class="btn btn-outline btn-sm" id="set-add-cat">${escapeHtml(tAdm("btnAddCat"))}</button>
      </div>

      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(tAdm("lblCarouselSec"))}</label><input type="number" id="set-carousel-sec" class="form-control" min="5" max="180" value="${s.carouselIntervalSec || 40}" /></div>
        <div class="form-group"><label>${escapeHtml(SL.tickerSec)}</label><input type="number" id="set-ticker-sec" class="form-control" min="25" max="180" value="${s.tickerSpeedSec || 72}" /></div>
        <div class="form-group"><label>${escapeHtml(SL.hijriOff)}</label><select id="set-hijri-offset" class="form-control">${[-2,-1,0,1,2].map(d => `<option value="${d}" ${Number(s.hijriOffsetDays || 0) === d ? "selected" : ""}>${d > 0 ? "+" + d : d}</option>`).join("")}</select></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblTawkitImport"))}</label><input type="file" id="set-tawkit-file" accept=".csv,.json" class="form-control" /></div>
        <div class="form-group"><label>${escapeHtml(SL.bidMode)}</label>
          <select id="set-bankid-mode" class="form-control">
            <option value="demo" ${s.bankIdLiveMode !== "live" ? "selected" : ""}>${escapeHtml(SL.bidDemo)}</option>
            <option value="live" ${s.bankIdLiveMode === "live" ? "selected" : ""}>${escapeHtml(SL.bidLive)}</option>
          </select>
        </div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblBankIdIssuer"))}</label><input type="text" id="set-bankid-issuer" class="form-control" value="${escapeHtml(s.bankIdIssuerUrl || "")}" placeholder="https://id.signicat.com/auth/open" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblBankIdClient"))}</label><input type="text" id="set-bankid-client" class="form-control" value="${escapeHtml(s.bankIdClientId || "")}" /></div>
        <div class="form-group"><label>${escapeHtml(SL.bidRedir)}</label><input type="url" id="set-bankid-redirect" class="form-control" value="${escapeHtml(s.bankIdRedirectUri || "")}" placeholder="https://norkultursenter.no/api/bankid-callback" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblSmsApi"))}</label><input type="url" id="set-sms-api" class="form-control" value="${escapeHtml(s.smsGatewayUrl || "")}" /></div>
      </div>
      <button type="button" class="btn btn-primary" id="set-save-all">${escapeHtml(tAdm("btnSaveSettings"))}</button>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />
      </div>

      <!-- 2B. Donation Campaigns with Progress Bars -->
      <details id="adm-sec-campaigns" data-set-grp="finance" ${editC ? "open" : ""} style="border:1.5px solid #e3cf9d;border-radius:12px;padding:12px;margin-bottom:14px;background:#fdfaf3;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CTA.campHead)} (${campaigns.length})</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CTA.campTitle)} (${lang.toUpperCase()})</label><input type="text" id="dc-title" class="form-control" value="${editC ? escapeHtml(pickLang(editC.title, lang)) : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.campVipps)}</label><input type="text" id="dc-vipps" class="form-control" dir="ltr" value="${editC ? escapeHtml(editC.vippsCode || "") : ""}" placeholder="123456 / https://qr.vipps.no/..." /></div>
            <div class="form-group"><label>${escapeHtml(CTA.campTarget)}</label><input type="number" id="dc-target" class="form-control" min="100" step="100" value="${editC ? Number(editC.targetNok || 50000) : 50000}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.campRaised)}</label><input type="number" id="dc-raised" class="form-control" min="0" step="100" value="${editC ? Number(editC.raisedNok || 0) : 0}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(CTA.campDesc)} (${lang.toUpperCase()})</label><textarea id="dc-desc" rows="2" class="form-control">${editC ? escapeHtml(pickLang(editC.desc, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-gold btn-sm" id="dc-save">${escapeHtml(CTA.campSave)}</button>
            ${editC ? `<button type="button" class="btn btn-outline btn-sm" id="dc-cancel">${escapeHtml(CTA.campNew)}</button>` : ""}
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>${escapeHtml(CTA.campTitle)}</th><th>NOK</th><th>${escapeHtml(tAdm("lblActive"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
              <tbody>${campRows}</tbody>
            </table>
          </div>
        </div>
      </details>

      <!-- 2C. Zakat & Zakat al-Fitr Calculator Rates -->
      <details id="adm-sec-zakat" data-set-grp="finance" style="border:1.5px solid #cbd7e6;border-radius:12px;padding:12px;margin-bottom:14px;background:#f8fbff;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CTA.zakatHead)}</summary>
        <div class="form-grid-2" style="margin-top:12px;">
          <div class="form-group"><label>${escapeHtml(CTA.zGold)}</label><input type="number" id="set-zakat-gold" class="form-control" min="1" step="1" value="${Number(s.zakatGoldNok || 950)}" /></div>
          <div class="form-group"><label>${escapeHtml(CTA.zSilver)}</label><input type="number" id="set-zakat-silver" class="form-control" min="1" step="0.5" value="${Number(s.zakatSilverNok || 12)}" /></div>
          <div class="form-group"><label>${escapeHtml(CTA.zFitr)}</label><input type="number" id="set-zakat-fitr" class="form-control" min="10" step="5" value="${Number(s.zakatFitrNok || 120)}" /></div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="set-save-zakat">${escapeHtml(CTA.zSave)}</button>
      </details>

      <!-- 2D. Harstad Halal Directory Manager -->
      <details id="adm-sec-halal" data-set-grp="services" ${editH ? "open" : ""} style="border:1.5px solid #a7f3d0;border-radius:12px;padding:12px;margin-bottom:14px;background:#f0fdf4;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CTA.halalHead)} (${halalList.length})</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CTA.hName)}</label><input type="text" id="hl-name" class="form-control" value="${editH ? escapeHtml(editH.name || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.hType)}</label>
              <select id="hl-type" class="form-control">
                <option value="grocery" ${!editH || editH.type === "grocery" ? "selected" : ""}>${escapeHtml(CTA.hTypeGro)}</option>
                <option value="restaurant" ${editH && editH.type === "restaurant" ? "selected" : ""}>${escapeHtml(CTA.hTypeRes)}</option>
                <option value="other" ${editH && editH.type === "other" ? "selected" : ""}>${escapeHtml(CTA.hTypeOth)}</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(CTA.hAddr)}</label><input type="text" id="hl-addr" class="form-control" value="${editH ? escapeHtml(editH.address || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.hMap)}</label><input type="url" id="hl-map" class="form-control" dir="ltr" value="${editH ? escapeHtml(editH.mapsUrl || "") : ""}" placeholder="https://maps.google.com/..." /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(CTA.hNote)} (${lang.toUpperCase()})</label><textarea id="hl-note" rows="2" class="form-control">${editH ? escapeHtml(pickLang(editH.note, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-primary btn-sm" id="hl-save">${escapeHtml(CTA.hSave)}</button>
            ${editH ? `<button type="button" class="btn btn-outline btn-sm" id="hl-cancel">${escapeHtml(CTA.hNew)}</button>` : ""}
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>${escapeHtml(CTA.hName)}</th><th>${escapeHtml(CTA.hType)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
              <tbody>${halalRows}</tbody>
            </table>
          </div>
        </div>
      </details>

      <!-- 2D-2. Harstad Store Deals & Discounts Manager (7-Lang Auto-Translate + Super-Admin Visibility) -->
      <details id="adm-sec-deals" data-set-grp="services" ${editD ? "open" : ""} style="border:1.5px solid #f59e0b;border-radius:12px;padding:12px;margin-bottom:14px;background:#fffbeb;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CTA.dlHead)} (${dealsList.length})</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CTA.dlStore)}</label><input type="text" id="dl-store" class="form-control" value="${editD ? escapeHtml(editD.storeName || "") : ""}" placeholder="Kamils AS / REMA 1000..." /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlBadge)}</label><input type="text" id="dl-badge" class="form-control" value="${editD ? escapeHtml(editD.badge || "") : ""}" placeholder="-20%" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlAddr)}</label><input type="text" id="dl-addr" class="form-control" value="${editD ? escapeHtml(editD.address || "") : ""}" placeholder="Rikard Kaarbøs gate 14-16, Harstad" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlMap)}</label><input type="url" id="dl-map" class="form-control" dir="ltr" value="${editD ? escapeHtml(editD.mapsUrl || "") : ""}" placeholder="https://maps.google.com/..." /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlStart)}</label><input type="date" id="dl-start" class="form-control" value="${editD ? escapeHtml(editD.startDate || getHarstadTodayISO()) : getHarstadTodayISO()}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlEnd)}</label><input type="date" id="dl-end" class="form-control" value="${editD ? escapeHtml(editD.endDate || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlTitle)} (${lang.toUpperCase()})</label><input type="text" id="dl-title" class="form-control" value="${editD ? escapeHtml(pickLang(editD.title, lang)) : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlUrl)}</label><input type="url" id="dl-url" class="form-control" dir="ltr" value="${editD ? escapeHtml(editD.url || "") : ""}" placeholder="https://..." /></div>
            <div class="form-group">
              <label>${escapeHtml(({nb:"🖼️ Annonsebilde (last opp fra mobil eller lim inn URL)",en:"🖼️ Ad Banner Image (upload from phone or paste URL)",ar:"🖼️ صورة الإعلان (ارفع من الجوّال أو الصق رابطاً)",so:"🖼️ Sawirka Xayeysiiska (ka soo geli mobilka ama URL)",tr:"🖼️ İlan Görseli (telefondan yükle veya URL yapıştır)",ku:"🖼️ Wêneyê Reklamê (ji mobîlê bar bike an URL)",ur:"🖼️ اشتہار کی تصویر (موبائل سے اپ لوڈ یا لنک)",fa:"🖼️ تصویر آگهی (آپلود از موبایل یا لینک)",ps:"🖼️ د اعلان انځور (له موبایله پورته کړئ یا لینک)"})[lang] || "🖼️ Ad Banner Image")}</label>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                <input type="text" id="dl-img" class="form-control" dir="ltr" style="flex:1;min-width:160px;" value="${editD ? escapeHtml(editD.image || "") : ""}" placeholder="https://... / data:image/webp..." />
                <label class="btn btn-outline btn-sm" style="cursor:pointer;margin:0;white-space:nowrap;">📷 ${escapeHtml(({nb:"Velg bilde",en:"Upload photo",ar:"اختر صورة",so:"Dooro sawir",tr:"Fotoğraf seç",ku:"Wêne hilbijêre",ur:"تصویر منتخب کریں",fa:"انتخاب عکس",ps:"انځور وټاکئ"})[lang] || "Upload")}<input type="file" id="dl-img-file" accept="image/*" style="display:none;" /></label>
                <button type="button" class="btn btn-outline btn-sm" id="dl-img-clear" title="Clear">✕</button>
              </div>
              <div id="dl-img-preview" style="margin-top:6px;">${editD && editD.image ? `<img src="${escapeHtml(editD.image)}" alt="" style="max-height:76px;border-radius:8px;border:1px solid #cbd5e1;" />` : ""}</div>
            </div>
          </div>
          <div class="form-group"><label>${escapeHtml(CTA.dlDesc)} (${lang.toUpperCase()})</label><textarea id="dl-desc" rows="2" class="form-control">${editD ? escapeHtml(pickLang(editD.desc, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-gold btn-sm" id="dl-save">${escapeHtml(CTA.dlSave)}</button>
            ${editD ? `<button type="button" class="btn btn-outline btn-sm" id="dl-cancel">${escapeHtml(CTA.dlNew)}</button>` : ""}
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>${escapeHtml(CTA.dlStore)} / ${escapeHtml(CTA.dlTitle)}</th><th>${escapeHtml(CTA.dlStart)} / ${escapeHtml(CTA.dlEnd)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
              <tbody>${dealRows}</tbody>
            </table>
          </div>
          <hr style="margin:18px 0;border:none;border-top:1px dashed #d4be8a;" />
          <div id="adm-weekly-stores-mgr-box"></div>
        </div>
      </details>

      <!-- 2B-2. Recurring Monthly Donations (Faste gaver / Vipps Recurring & AvtaleGiro) -->
      <details id="adm-sec-recurring" data-set-grp="finance" style="border:1.5px solid #c99738;border-radius:12px;padding:12px;margin-bottom:14px;background:#fffdf5;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(RE.recHead)} (${pledgesList.length})</summary>
        <div style="margin-top:12px;">
          <label style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.86rem;margin-bottom:10px;cursor:pointer;">
            <input type="checkbox" id="rec-enabled" ${recCfg.enabled !== false ? "checked" : ""} />
            <span>${escapeHtml(RE.recEnable)}</span>
          </label>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(RE.recAmounts)}</label><input type="text" id="rec-amounts" class="form-control" dir="ltr" value="${escapeHtml((Array.isArray(recCfg.amounts) ? recCfg.amounts : [100, 200, 300, 500]).join(", "))}" /></div>
            <div class="form-group"><label>${escapeHtml(RE.recKid)}</label><input type="text" id="rec-kid" class="form-control" dir="ltr" value="${escapeHtml(recCfg.avtaleGiroKid || "")}" placeholder="Optional KID" /></div>
            <div class="form-group"><label>${escapeHtml(RE.recVippsUrl)}</label><input type="url" id="rec-vipps-url" class="form-control" dir="ltr" value="${escapeHtml(recCfg.vippsRecurringUrl || "")}" placeholder="https://..." /></div>
            <div class="form-group"><label>${escapeHtml(RE.recVippsApi)}</label><input type="url" id="rec-vipps-api" class="form-control" dir="ltr" value="${escapeHtml(recCfg.vippsRecurringApiUrl || "")}" placeholder="https://nks-vipps.workers.dev" /></div>
          </div>
          <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.84rem;margin-bottom:12px;cursor:pointer;">
            <input type="checkbox" id="rec-tax" ${recCfg.taxDeductibleEnabled ? "checked" : ""} />
            <span>${escapeHtml(RE.recTax)}</span>
          </label>
          <button type="button" class="btn btn-gold btn-sm" id="rec-save-cfg">${escapeHtml(RE.recSave)}</button>

          ${pledgesList.length ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin:14px 0 8px;flex-wrap:wrap;gap:6px;">
              <strong style="font-size:0.86rem;color:var(--andalus-deep);">${escapeHtml(RE.pledgeHead)} (${pledgesList.length})</strong>
              <button type="button" class="btn btn-outline btn-sm" id="rec-export-pledges">${escapeHtml(RE.pledgeExport)}</button>
            </div>
            <div class="table-responsive">
              <table class="data-table">
                <thead><tr><th>${escapeHtml(tAdm("colName"))}</th><th>NOK/mnd</th><th>#</th><th>${escapeHtml(tAdm("colPhone"))}</th><th>${escapeHtml(tAdm("lblDate"))}</th><th></th></tr></thead>
                <tbody>${pledgeRows}</tbody>
              </table>
            </div>` : ""}
        </div>
      </details>

      <!-- 2D-3. Islamic Encyclopedia & Qaf AI Manager -->
      <details id="adm-sec-encyclopedia" data-set-grp="services" ${editEnc ? "open" : ""} style="border:1.5px solid #1d4e89;border-radius:12px;padding:12px;margin-bottom:14px;background:#f5f9ff;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(RE.encHead)} (${customEncList.length})</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(RE.qafUrl)}</label><input type="url" id="enc-qaf-url" class="form-control" dir="ltr" value="${escapeHtml(s.qafUrl || "https://qaf.ai/")}" /></div>
            <div class="form-group"><label>${escapeHtml(RE.qafApi)}</label><input type="url" id="enc-qaf-api" class="form-control" dir="ltr" value="${escapeHtml(s.qafApiEndpoint || "")}" placeholder="https://..." /></div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="enc-save-qaf" style="margin-bottom:14px;">${escapeHtml(RE.qafSave)}</button>

          <hr style="margin:10px 0 12px;border:none;border-top:1px dashed #cbd7e6;" />
          <strong style="display:block;margin-bottom:8px;color:var(--andalus-deep);font-size:0.88rem;">${escapeHtml(RE.encAddHead)}</strong>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(RE.encCat)}</label>
              <select id="enc-cat" class="form-control">
                <option value="dialogue_apologetics" ${editEnc && editEnc.cat === "dialogue_apologetics" ? "selected" : ""}>${escapeHtml(({nb:"✨ Visshetens horisonter & kunnskapsdialog",en:"✨ Horizons of Certainty & Dialogue",ar:"✨ آفاق اليقين والحوار المعرفي",so:"✨ Aragtida Yaqiinta & Wada-hadalka",tr:"✨ Yakin Ufukları ve Bilgi Diyaloğu",ku:"✨ Asoyên Yaqînê & Diyaloga Zanistî",ur:"✨ آفاقِ یقین اور علمی مکالمہ",fa:"✨ افق‌های یقین و گفتگوی معرفتی",ps:"✨ د یقین افقونه او علمي مکالمه"})[lang] || "💬 Interfaith Dialogue & Answers")}</option>
                <option value="scientific_miracles" ${editEnc && editEnc.cat === "scientific_miracles" ? "selected" : ""}>${escapeHtml(({nb:"🔭 Koranen & vitenskapelige tegn",en:"🔭 Scientific Signs & Cosmic Verses",ar:"🔭 الإعجاز العلمي والآيات الكونية",so:"🔭 Mucjisooyinka Cilmiga",tr:"🔭 Kur'an'da Bilimsel İşaretler",ku:"🔭 Nîşanên Zanistî",ur:"🔭 قرآن کے سائنسی اعجاز",fa:"🔭 اعجاز علمی و کیهانی قرآن",ps:"🔭 د قرآن علمي اعجاز"})[lang] || "Scientific Signs")}</option>
                <option value="linguistic_miracles" ${editEnc && editEnc.cat === "linguistic_miracles" ? "selected" : ""}>${escapeHtml(({nb:"✒️ Språklig mirakel & retorikk",en:"✒️ Linguistic & Rhetorical Miracles",ar:"✒️ الإعجاز اللغوي والبياني وأسباب النزول",so:"✒️ Mucjisada Luqadda",tr:"✒️ Dil Mucizesi & Belâgat",ku:"✒️ Mucîzeya Zimanî",ur:"✒️ لسانی و بیانی اعجاز",fa:"✒️ اعجاز زبانی و بیانی",ps:"✒️ ژبنی او بیاني اعجاز"})[lang] || "Linguistic Miracles")}</option>
                <option value="foundations" ${editEnc && editEnc.cat === "foundations" ? "selected" : ""}>${escapeHtml(encUiCats.foundations || "About Islam & Tawhid")}</option>
                <option value="north_norway" ${!editEnc || editEnc.cat === "north_norway" ? "selected" : ""}>${escapeHtml(encUiCats.north_norway || "Northern Norway")}</option>
                <option value="islam_pillars" ${editEnc && editEnc.cat === "islam_pillars" ? "selected" : ""}>${escapeHtml(encUiCats.islam_pillars || "5 Pillars of Islam")}</option>
                <option value="iman_pillars" ${editEnc && editEnc.cat === "iman_pillars" ? "selected" : ""}>${escapeHtml(encUiCats.iman_pillars || "6 Articles of Faith")}</option>
                <option value="worship" ${editEnc && editEnc.cat === "worship" ? "selected" : ""}>${escapeHtml(encUiCats.worship || "Purity & Worship")}</option>
                <option value="family_ethics" ${editEnc && editEnc.cat === "family_ethics" ? "selected" : ""}>${escapeHtml(encUiCats.family_ethics || "Family & Ethics")}</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(RE.encTitle)} (${lang.toUpperCase()})</label><input type="text" id="enc-title" class="form-control" value="${editEnc ? escapeHtml(pickLang(editEnc.title, lang)) : ""}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(RE.encBody)} (${lang.toUpperCase()})</label><textarea id="enc-body" rows="3" class="form-control">${editEnc ? escapeHtml(pickLang(editEnc.body, lang)) : ""}</textarea></div>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(ext9("encQRef", lang))}</label><input type="text" id="enc-quran" class="form-control" dir="rtl" value="${editEnc ? escapeHtml(editEnc.quranRefs || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(ext9("encHRef", lang))}</label><input type="text" id="enc-hadith" class="form-control" dir="rtl" value="${editEnc ? escapeHtml(editEnc.hadithRefs || "") : ""}" /></div>
          </div>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(ext9("encSRef", lang))}</label><input type="text" id="enc-sources" class="form-control" value="${editEnc ? escapeHtml(editEnc.sources || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(({nb:"🎓 Lærd / Metode (valgfritt for dialog)",en:"🎓 Referenced Scholar (optional for dialogue)",ar:"🎓 العالِم المرجعي (اختياري لقسم الحوار)",so:"🎓 Caalimka (ikhtiyaari)",tr:"🎓 İlgili Âlim (diyalog için isteğe bağlı)",ku:"🎓 Zana (bijarte)",ur:"🎓 متعلقہ عالم (اختیاری)",fa:"🎓 عالم مرجع (اختیاری)",ps:"🎓 اړوند عالم (اختیاری)"})[lang] || "Scholar (optional)")}</label>
              <select id="enc-scholar" class="form-control">
                <option value="">—</option>
                <option value="deedat" ${editEnc && Array.isArray(editEnc.scholars) && editEnc.scholars.includes("deedat") ? "selected" : ""}>Ahmed Deedat / أحمد ديدات</option>
                <option value="estes" ${editEnc && Array.isArray(editEnc.scholars) && editEnc.scholars.includes("estes") ? "selected" : ""}>Yusuf Estes / يوسف إستس</option>
                <option value="naik" ${editEnc && Array.isArray(editEnc.scholars) && editEnc.scholars.includes("naik") ? "selected" : ""}>Dr. Zakir Naik / د. ذاكر نايك</option>
                <option value="idris" ${editEnc && Array.isArray(editEnc.scholars) && editEnc.scholars.includes("idris") ? "selected" : ""}>Prof. Jaafar Sheikh Idris / أ.د. جعفر شيخ إدريس</option>
                <option value="ameri" ${editEnc && Array.isArray(editEnc.scholars) && editEnc.scholars.includes("ameri") ? "selected" : ""}>Dr. Sami Ameri / د. سامي عامري</option>
                <option value="qunaibi" ${editEnc && Array.isArray(editEnc.scholars) && editEnc.scholars.includes("qunaibi") ? "selected" : ""}>Dr. Iyad Qunaibi / د. إياد قنيبي</option>
                <option value="mahmoud" ${editEnc && Array.isArray(editEnc.scholars) && editEnc.scholars.includes("mahmoud") ? "selected" : ""}>Dr. Mustafa Mahmoud / د. مصطفى محمود</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(({nb:"🏷️ Undertema (valgfritt)",en:"🏷️ Sub-Topic (optional)",ar:"🏷️ الوسم الموضوعي (اختياري)",so:"🏷️ Mawduuca Hoose (ikhtiyaari)",tr:"🏷️ Alt Konu (isteğe bağlı)",ku:"🏷️ Mijara Binî (bijarte)",ur:"🏷️ ذیلی موضوع (اختیاری)",fa:"🏷️ زیرموضوع (اختیاری)",ps:"🏷️ فرعي موضوع (اختیاري)"})[lang] || "Sub-Topic")}</label>
              <select id="enc-topic" class="form-control">
                <option value="tawhid" ${editEnc && editEnc.topicTag === "tawhid" ? "selected" : ""}>Tawhid &amp; Trinity / التوحيد والتثليث</option>
                <option value="jesus_bible" ${editEnc && editEnc.topicTag === "jesus_bible" ? "selected" : ""}>Jesus &amp; Bible / عيسى والإنجيل</option>
                <option value="crucifixion" ${editEnc && editEnc.topicTag === "crucifixion" ? "selected" : ""}>Crucifixion &amp; Forgiveness / الصلب والتوبة</option>
                <option value="quran_prophecies" ${editEnc && editEnc.topicTag === "quran_prophecies" ? "selected" : ""}>Quran &amp; Prophecies / حفظ القرآن والبشارات</option>
                <option value="women_family" ${editEnc && editEnc.topicTag === "women_family" ? "selected" : ""}>Women &amp; Family / المرأة والأسرة</option>
                <option value="jihad_peace" ${editEnc && editEnc.topicTag === "jihad_peace" ? "selected" : ""}>Jihad &amp; Coexistence / الجهاد والتعايش</option>
                <option value="shariah_freedom" ${editEnc && editEnc.topicTag === "shariah_freedom" ? "selected" : ""}>Shariah &amp; Freedom / الشريعة والحرية</option>
                <option value="god_prophethood" ${editEnc && editEnc.topicTag === "god_prophethood" ? "selected" : ""}>God &amp; Prophethood / وجود الله والنبوة</option>
                <option value="science_evil" ${editEnc && editEnc.topicTag === "science_evil" ? "selected" : ""}>Science &amp; Suffering / العلم والابتلاء</option>
                <option value="destiny_freewill" ${editEnc && editEnc.topicTag === "destiny_freewill" ? "selected" : ""}>Destiny &amp; Free Will / القدر وحرية الإرادة</option>
                <option value="worship_wisdom" ${editEnc && editEnc.topicTag === "worship_wisdom" ? "selected" : ""}>Worship &amp; Hajj / حكمة العبادة والحج</option>
                <option value="afterlife_soul" ${editEnc && editEnc.topicTag === "afterlife_soul" ? "selected" : ""}>Soul &amp; Hereafter / الروح والآخرة</option>
                <option value="quran_society" ${editEnc && editEnc.topicTag === "quran_society" ? "selected" : ""}>Quran, Art &amp; Society / القرآن والفن والمجتمع</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(({nb:"▶️ Video-foredrag URL (YouTube – valgfritt)",en:"▶️ Video Lecture URL (YouTube – optional)",ar:"▶️ رابط محاضرة مرئية موثّقة (YouTube – اختياري)",so:"▶️ Linkiga Fiidiyowga (YouTube – ikhtiyaari)",tr:"▶️ Video Ders URL (YouTube – isteğe bağlı)",ku:"▶️ Girêdana Vîdyoyê (YouTube – bijarte)",ur:"▶️ ویڈیو لیکچر لنک (YouTube – اختیاری)",fa:"▶️ لینک ویدیوی سخنرانی (YouTube – اختیاری)",ps:"▶️ د ویډیو لکچر لینک (YouTube – اختیاري)"})[lang] || "Video URL (optional)")}</label>
              <input type="url" id="enc-video" class="form-control" dir="ltr" value="${editEnc ? escapeHtml(editEnc.videoUrl || "") : ""}" placeholder="https://www.youtube.com/watch?v=..." />
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-gold btn-sm" id="enc-save-item">${escapeHtml(RE.encSave)}</button>
            ${editEnc ? `<button type="button" class="btn btn-outline btn-sm" id="enc-cancel-item">${escapeHtml(RE.encNew)}</button>` : ""}
          </div>
          ${customEncList.length ? `
            <div class="table-responsive">
              <table class="data-table">
                <thead><tr><th>${escapeHtml(RE.encTitle)}</th><th>${escapeHtml(RE.encCat)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
                <tbody>${encRows}</tbody>
              </table>
            </div>` : ""}
        </div>
      </details>

      <!-- 2D-4. Department Contact Emails (General, Help, Suggestions + Bilingual Auto-Translation) -->
      <details id="adm-sec-emails" data-set-grp="core" style="border:1.5px solid #0284c7;border-radius:12px;padding:12px;margin-bottom:14px;background:#f0f9ff;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CML.emHead)}</summary>
        <div style="margin-top:12px;">
          <p class="alert-box alert-info" style="font-size:0.82rem;margin-bottom:10px;">${escapeHtml(CML.emNote)}</p>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CML.emGen)}</label><input type="email" id="ctm-general" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.general || "post@norkultursenter.no")}" /></div>
            <div class="form-group"><label>${escapeHtml(({nb:"E-post for medlemskap (medlem@)",en:"Membership Inquiries Email (medlem@)",ar:"بريد قسم العضوية (medlem@)",so:"Iimaylka Xubinnimada (medlem@)",tr:"Üyelik Birimi E-postası (medlem@)",ku:"E-nameya Endamtiyê (medlem@)",ur:"رکنیت ڈیسک ای میل (medlem@)",fa:"ایمیل بخش عضویت (medlem@)",ps:"د غړیتوب برخې برېښنالیک (medlem@)"})[lang] || "Membership Email (medlem@)")}</label><input type="email" id="ctm-membership" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.membership || "medlem@norkultursenter.no")}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.emSug)}</label><input type="email" id="ctm-suggestions" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.suggestions || "styre@norkultursenter.no")}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.emHelp)}</label><input type="email" id="ctm-help" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.help || "sosialt@norkultursenter.no")}" /></div>
            <div class="form-group" style="grid-column:1/-1;"><label>${escapeHtml(CML.emHook)}</label><input type="url" id="ctm-webhook" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.webhookUrl || "")}" placeholder="https://..." /></div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="ctm-save">${escapeHtml(CML.emSave)}</button>
        </div>
      </details>

      <!-- 2D-5. Custom Family Leisure Places in Harstad -->
      <details id="adm-sec-leisure" data-set-grp="services" ${editLs ? "open" : ""} style="border:1.5px solid #10b981;border-radius:12px;padding:12px;margin-bottom:14px;background:#ecfdf5;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CML.lsHead)} (${customLeisure.length})</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CML.lsName)}</label><input type="text" id="ls-name" class="form-control" value="${editLs ? escapeHtml(editLs.name || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.lsCat)}</label>
              <select id="ls-cat" class="form-control">
                <option value="park" ${!editLs || editLs.cat === "park" ? "selected" : ""}>${escapeHtml(CML.lsCatPark)}</option>
                <option value="beach" ${editLs && editLs.cat === "beach" ? "selected" : ""}>${escapeHtml(CML.lsCatBeach)}</option>
                <option value="kids" ${editLs && editLs.cat === "kids" ? "selected" : ""}>${escapeHtml(CML.lsCatKids)}</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(CML.lsAddr)}</label><input type="text" id="ls-addr" class="form-control" value="${editLs ? escapeHtml(editLs.address || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.lsMap)}</label><input type="url" id="ls-map" class="form-control" dir="ltr" value="${editLs ? escapeHtml(editLs.mapsUrl || "") : ""}" placeholder="https://maps.google.com/..." /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(CML.lsNote)} (${lang.toUpperCase()})</label><textarea id="ls-note" rows="2" class="form-control">${editLs ? escapeHtml(pickLang(editLs.note, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-gold btn-sm" id="ls-save">${escapeHtml(CML.lsSave)}</button>
            ${editLs ? `<button type="button" class="btn btn-outline btn-sm" id="ls-cancel">${escapeHtml(CML.lsNew)}</button>` : ""}
          </div>
          ${customLeisure.length ? `
            <div class="table-responsive">
              <table class="data-table">
                <thead><tr><th>${escapeHtml(CML.lsName)}</th><th>${escapeHtml(CML.lsCat)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
                <tbody>${lsRows}</tbody>
              </table>
            </div>` : ""}
        </div>
      </details>

      <!-- 2E. Janazah Committee Contacts -->
      <details id="adm-sec-janazah" data-set-grp="services" style="border:1.5px solid #cbd5e1;border-radius:12px;padding:12px;margin-bottom:16px;background:#f8fafc;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CTA.janHead)}</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CTA.jCoord)}</label><input type="text" id="jz-coord" class="form-control" value="${escapeHtml(jz.coordinator || "")}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.jPhone)}</label><input type="tel" id="jz-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" value="${escapeHtml(jz.phone || "")}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.jEmail)}</label><input type="email" id="jz-email" class="form-control" dir="ltr" value="${escapeHtml(jz.email || "")}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(CTA.jCem)} (${lang.toUpperCase()})</label><textarea id="jz-cem" rows="2" class="form-control">${escapeHtml(pickLang(jz.cemeteryNote, lang))}</textarea></div>
          <button type="button" class="btn btn-primary btn-sm" id="jz-save">${escapeHtml(CTA.jSave)}</button>
        </div>
      </details>

      <!-- 2F. Harstad Fuel Prices Stations Manager (Free Community/Admin Sync via Firebase) -->
      ${(() => {
        const FUEL_ADM_I18N = {
          nb: { head: "Drivstoffpriser & stasjoner i Harstad (Gratis Firebase-synk)", note: "Oppdater diesel- og bensinpriser her eller direkte fra drivstoffvinduet på forsiden (gratis synk via Firebase).", st: "Stasjon" },
          en: { head: "Harstad Fuel Prices & Stations (Free Firebase Sync)", note: "Update Harstad Diesel & Petrol 95 prices here or directly from the Fuel modal (free live sync via Firebase).", st: "Station" },
          ar: { head: "إدارة محطات وأسعار الوقود في هارستاد (مجاني عبر Firebase)", note: "يمكن تحديث أسعار الديزل والبنزين 95 من هنا أو مباشرة من نافذة الوقود في الموقع (مزامنة مجانية فورية عبر Firebase).", st: "المحطة" },
          so: { head: "Qiimaha Shidaalka & Kaalimaha Harstad (Firebase bilaash)", note: "Halkan ka cusboonaysii qiimaha Diesel & Bensin 95 ama toos uga beddel bogga hore.", st: "Kaalinta" },
          tr: { head: "Harstad Akaryakıt İstasyonları & Fiyatları (Ücretsiz Firebase)", note: "Dizel ve Benzin 95 fiyatlarını buradan veya ana sayfadaki yakıt penceresinden güncelleyin.", st: "İstasyon" },
          ku: { head: "Îstasyon û Bihayên Şewatê li Harstad (Firebase belaş)", note: "Bihayên Dîzel û Benzîn 95 li vir an rasterast ji pencereya şewatê nû bike.", st: "Îstasyon" },
          ur: { head: "ہارسٹاڈ ایندھن اسٹیشنز اور قیمتیں (مفت Firebase ہم آہنگی)", note: "ڈیزل اور پیٹرول 95 کی قیمتیں یہاں سے یا ہوم پیج کی ایندھن ونڈو سے اپ ڈیٹ کریں۔", st: "اسٹیشن" },
          fa: { head: "مدیریت ایستگاه‌ها و قیمت تیل در هارستاد (همگام‌سازی رایگان Firebase)", note: "قیمت‌های دیزل و پطرول 95 را اینجا یا مستقیماً از پنجره تیل صفحه اصلی به‌روزرسانی کنید.", st: "ایستگاه" },
          ps: { head: "د هارسټاد د تیلو پمپونه او بیې (وړیا Firebase همغږي)", note: "د ډیزل او پټرول 95 بیې دلته یا مستقیم د اصلي پاڼې له کړکۍ تازه کړئ.", st: "پمپ / سټیشن" }
        };
        const FA = FUEL_ADM_I18N[lang] || FUEL_ADM_I18N.nb;
        return `<details id="adm-sec-fuel" data-set-grp="services" style="border:1.5px solid #c99738;border-radius:12px;padding:12px;margin-bottom:16px;background:#fffdf6;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">⛽ ${escapeHtml(FA.head)} (${(s.fuelStations || []).length})</summary>
        <div style="margin-top:10px;">
          <p class="alert-box alert-info" style="font-size:0.82rem;margin-bottom:10px;">${escapeHtml(FA.note)}</p>
          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>${escapeHtml(FA.st)}</th><th>Diesel (NOK)</th><th>Bensin 95 (NOK)</th></tr></thead>`;
      })()}
              <tbody>
                ${(s.fuelStations || []).map(fs => `
                  <tr>
                    <td><strong>${escapeHtml(fs.name)}</strong><br/><small style="color:var(--ink-muted);">${escapeHtml(fs.address || "")}</small></td>
                    <td><input type="number" step="0.01" min="12" max="45" class="form-control adm-fs-diesel" data-id="${escapeHtml(fs.id)}" value="${Number(fs.diesel || 0).toFixed(2)}" style="min-width:92px;" dir="ltr" /></td>
                    <td><input type="number" step="0.01" min="12" max="45" class="form-control adm-fs-petrol" data-id="${escapeHtml(fs.id)}" value="${Number(fs.petrol95 || 0).toFixed(2)}" style="min-width:92px;" dir="ltr" /></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="adm-fuel-save" style="margin-top:10px;">💾 ${escapeHtml(({nb:"Lagre drivstoffpriser",en:"Save Fuel Prices",ar:"حفظ أسعار الوقود",so:"Kaydi qiimaha shidaalka",tr:"Yakıt Fiyatlarını Kaydet",ku:"Bihayên Şewatê Tomar bike",ur:"ایندھن کی قیمتیں محفوظ کریں",fa:"ذخیره قیمت‌های تیل",ps:"د تیلو بیې ثبت کړئ"})[lang] || "Lagre drivstoffpriser")}</button>
        </div>
      </details>

      <!-- 2C. Interactive Islamic Guides YouTube Video Links Manager (9 Languages + CC Fallback) -->
      <details class="vis-group-card" style="margin-bottom:18px;" id="adm-sec-guide-videos" data-set-grp="services"${_sgShow("services")}>
        <summary><span>${escapeHtml(ext9("gvHead", lang))}</span></summary>
        <div style="margin-top:10px;">
          <p class="alert-box alert-info" style="font-size:0.82rem;margin-bottom:12px;">${escapeHtml(ext9("gvHint", lang))}</p>
          ${["islam", "wudu", "prayer"].map(gk => {
            const gvObj = (STORE.settings && STORE.settings.guideVideos && STORE.settings.guideVideos[gk]) || {};
            const gTitle = gk === "islam" ? ext9("gvIslam", lang) : (gk === "wudu" ? ext9("gvWudu", lang) : ext9("gvPrayer", lang));
            return `
              <div style="border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-bottom:10px;background:#fafcff;">
                <strong style="display:block;color:var(--andalus-deep);margin-bottom:8px;">${escapeHtml(gTitle)}</strong>
                <div class="form-group" style="margin-bottom:8px;">
                  <label style="font-size:0.8rem;">${escapeHtml(ext9("gvFallback", lang))}</label>
                  <input type="text" class="form-control adm-gv-inp" data-gk="${gk}" data-gl="ccFallback" dir="ltr" placeholder="https://youtu.be/... or 11-char ID" value="${escapeHtml(gvObj.ccFallback || "")}" />
                </div>
                <div class="form-grid-2" style="gap:8px;">
                  ${LANGS.map(lc => `
                    <div class="form-group" style="margin-bottom:4px;">
                      <label style="font-size:0.78rem;">${lc.toUpperCase()}</label>
                      <input type="text" class="form-control adm-gv-inp" data-gk="${gk}" data-gl="${lc}" dir="ltr" placeholder="YouTube URL / ID (${lc})" value="${escapeHtml(gvObj[lc] || "")}" />
                    </div>`).join("")}
                </div>
              </div>`;
          }).join("")}
          <button type="button" class="btn btn-gold btn-sm" id="adm-gv-save">${escapeHtml(ext9("gvSave", lang))}</button>
        </div>
      </details>

      <!-- 3. Board of Directors Manager (Group: core) -->
      <div class="adm-set-block" data-set-grp="core"${_sgShow("core")}>
      <h4 id="adm-sec-board" style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("boardMgrHead"))}</h4>
      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(ext9("bmTypeLbl", lang))}</label>
          <select id="bm-type" class="form-control">
            <option value="regular" ${!editB || !isDeputyBoardMember(editB) ? "selected" : ""}>${escapeHtml(ext9("bmRegOpt", lang))}</option>
            <option value="deputy" ${editB && isDeputyBoardMember(editB) ? "selected" : ""}>${escapeHtml(ext9("bmDepOpt", lang))}</option>
          </select>
        </div>
        <div class="form-group"><label>${escapeHtml(ext9("bmOrderLbl", lang))}</label><input type="number" id="bm-order" class="form-control" min="1" max="30" value="${editB ? escapeHtml(String(editB.sortOrder || 1)) : escapeHtml(String(admRegBoard.length + 1))}" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("colName"))} (${lang.toUpperCase()})</label><input type="text" id="bm-name" class="form-control" value="${editB ? escapeHtml(pickLang(editB.name, lang)) : ""}" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblRole"))} (${lang.toUpperCase()})</label><input type="text" id="bm-role" class="form-control" value="${editB ? escapeHtml(pickLang(editB.roleBadge, lang)) : ""}" /></div>
        <div class="form-group"><label>${escapeHtml(tMain("lblEmail"))}</label><input type="email" id="bm-email" class="form-control" dir="ltr" value="${editB ? escapeHtml(editB.email) : "styre@norkultursenter.no"}" /></div>
        <div class="form-group"><label>${escapeHtml(tMain("lblPhone"))}</label><input type="text" id="bm-phone" class="form-control" dir="ltr" value="${editB ? escapeHtml(editB.phone || "") : ""}" /></div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(ext9("bmCommLbl", lang))}</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <select id="bm-committee" class="form-control" style="flex:1 1 260px;">
            <option value="" ${!editB || !editB.committeeKey ? "selected" : ""}>${escapeHtml(ext9("bmCommNone", lang))}</option>
            ${(DEFAULT_BOARD_COMMITTEES || []).map(c => `<option value="${escapeHtml(c.key)}" ${editB && editB.committeeKey === c.key ? "selected" : ""}>${c.num}. ${escapeHtml(pickLang(c.name, lang))}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-outline btn-sm filter-pill-ico" id="bm-fill-comm"><img src="images/icon-bylaws.png?v=11.15" class="board-badge-ico" alt="" width="16" height="16" /><span>${escapeHtml(ext9("bmFillComm", lang))}</span></button>
        </div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblBio"))} (${lang.toUpperCase()})</label>
        <textarea id="bm-bio" rows="3" class="form-control">${editB ? escapeHtml(pickLang(editB.bio, lang)) : ""}</textarea>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="btn btn-gold btn-sm" id="bm-save">${editB ? escapeHtml(ext9("bmSaveEdit", lang)) : escapeHtml(tAdm("btnAddBoard"))}</button>
        ${editB ? `<button type="button" class="btn btn-outline btn-sm" id="bm-cancel">${escapeHtml(ext9("bmCancel", lang))}</button>` : ""}
      </div>

      <div class="table-responsive" style="margin-top:12px;">
        <table class="data-table">
          <thead><tr><th>#</th><th>${escapeHtml(tAdm("colName"))}</th><th>${escapeHtml(tAdm("lblRole"))}</th><th>${escapeHtml(tMain("lblEmail"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${boardRows}</tbody>
        </table>
      </div>
      </div>
    `;

    const applySettingsGroupVisibility = () => {
      box.querySelectorAll("[data-set-grp]").forEach(el => {
        const g = el.dataset.setGrp;
        el.style.display = (admSettingsGroup === "all" || admSettingsGroup === g) ? "" : "none";
      });
      box.querySelectorAll("[data-set-filter]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.setFilter === admSettingsGroup);
      });
    };
    applySettingsGroupVisibility();
    box.querySelectorAll("[data-set-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        admSettingsGroup = btn.dataset.setFilter || "all";
        applySettingsGroupVisibility();
      });
    });
    const expAllBtn = document.getElementById("adm-set-expand-all");
    if (expAllBtn) expAllBtn.addEventListener("click", () => {
      box.querySelectorAll("details").forEach(d => { if (d.style.display !== "none") d.open = true; });
    });
    const colAllBtn = document.getElementById("adm-set-collapse-all");
    if (colAllBtn) colAllBtn.addEventListener("click", () => {
      box.querySelectorAll("details").forEach(d => { d.open = false; });
    });

    document.getElementById("set-vipps-qr").addEventListener("change", (e) => {
      if (!e.target.files[0]) return;
      const r = new FileReader();
      r.onload = (ev) => { STORE.settings.vippsQrImage = ev.target.result; saveStore(false, ["settings"]); renderAdmSettings(); };
      r.readAsDataURL(e.target.files[0]);
    });

    document.getElementById("set-tawkit-file").addEventListener("change", (e) => {
      if (e.target.files[0] && window.TawkitEngine) {
        window.TawkitEngine.importFile(e.target.files[0], (cnt) => {
          const twOk = {
          nb: `Tawkit oppdatert (${cnt} dager).`, en: `Tawkit updated (${cnt} days).`,
          ar: `تم تحديث جدول مواقيت الصلاة (${cnt} يوماً).`, so: `Tawkit waa la cusboonaysiiyay (${cnt} maalmood).`,
          tr: `Tawkit güncellendi (${cnt} gün).`, ku: `Tawkit hat nûkirin (${cnt} roj).`,
          ur: `توقیت جدول اپ ڈیٹ ہو گیا (${cnt} دن)۔`, fa: `جدول اوقات نماز به‌روزرسانی شد (${cnt} روز).`,
          ps: `د لمانځه مهالوېش تازه شو (${cnt} ورځې).`
        };
        alert(twOk[getLang()] || twOk.nb);
          if (typeof window.NKS_REFRESH_UI === "function") window.NKS_REFRESH_UI();
        });
      }
    });

    document.getElementById("set-add-cat").addEventListener("click", async () => {
      const name = document.getElementById("set-new-cat").value.trim();
      if (!name) return;
      const key = name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || ("cat_" + Date.now());
      resetTranslateReport();
      const labels = await autoTranslateToAllLangs(name, lang);
      const catWarn = formatTranslateWarning(lang);
      STORE.settings.newsCategories.push({ key, labels });
      saveStore(false, ["settings"]); renderAdmSettings();
      if (catWarn) alert(catWarn);
    });

    box.querySelectorAll(".adm-del-cat").forEach(b => b.addEventListener("click", () => {
      STORE.settings.newsCategories = STORE.settings.newsCategories.filter(c => c.key !== b.dataset.key);
      saveStore(false, ["settings"]); renderAdmSettings();
    }));

    const clrQr = document.getElementById("set-clear-vipps-qr");
    if (clrQr) clrQr.addEventListener("click", () => { STORE.settings.vippsQrImage = ""; saveStore(false, ["settings"]); renderAdmSettings(); });

    document.getElementById("set-save-all").addEventListener("click", () => {
      STORE.settings.vippsNumber = document.getElementById("set-vipps").value.trim();
      STORE.settings.vippsCode = document.getElementById("set-vipps-code").value.trim();
      STORE.settings.bankAccount = document.getElementById("set-bank").value.trim();
      STORE.settings.carouselIntervalSec = Math.max(5, Number(document.getElementById("set-carousel-sec").value) || 40);
      STORE.settings.tickerSpeedSec = Math.max(25, Number(document.getElementById("set-ticker-sec").value) || 72);
      STORE.settings.hijriOffsetDays = Number(document.getElementById("set-hijri-offset").value) || 0;
      STORE.settings.bankIdLiveMode = document.getElementById("set-bankid-mode").value;
      STORE.settings.bankIdIssuerUrl = document.getElementById("set-bankid-issuer").value.trim();
      STORE.settings.bankIdClientId = document.getElementById("set-bankid-client").value.trim();
      STORE.settings.bankIdRedirectUri = document.getElementById("set-bankid-redirect").value.trim();
      STORE.settings.smsGatewayUrl = document.getElementById("set-sms-api").value.trim();
      saveStore(false, ["settings"]);
      alert(tAdm("savedOk"));
    });

    document.getElementById("bm-save").addEventListener("click", async () => {
      const nm = document.getElementById("bm-name").value.trim();
      const rl = document.getElementById("bm-role").value.trim();
      const bi = document.getElementById("bm-bio").value.trim();
      if (!nm) return;
      resetTranslateReport();
      const [trName, trRole, trBio] = await Promise.all([
        autoTranslateToAllLangs(nm, lang),
        autoTranslateToAllLangs(rl || nm, lang),
        autoTranslateToAllLangs(bi, lang)
      ]);
      const bmWarn = formatTranslateWarning(lang);
      const mType = (document.getElementById("bm-type") && document.getElementById("bm-type").value === "deputy") ? "deputy" : "regular";
      const commKey = (mType === "regular" && document.getElementById("bm-committee")) ? String(document.getElementById("bm-committee").value || "").trim() : "";
      const commDef = commKey ? getBoardCommitteeByKey(commKey) : null;
      const ordRaw = Number(document.getElementById("bm-order") ? document.getElementById("bm-order").value : 0);
      const existingRec = editingBoardId ? (STORE.board || []).find(b => b.id === editingBoardId) : null;
      // Use exact verified 9-language official committee translations when text matches the selected committee preset
      const finalName = (commDef && nm === pickLang(commDef.leadTitle, lang)) ? JSON.parse(JSON.stringify(commDef.leadTitle)) : trName;
      let finalRole = (commDef && rl === pickLang(commDef.roleBadge, lang)) ? JSON.parse(JSON.stringify(commDef.roleBadge)) : trRole;
      if (!commKey && finalRole && typeof finalRole === "object") {
        LANGS.forEach(lc => {
          if (typeof finalRole[lc] === "string") {
            finalRole[lc] = finalRole[lc].replace(/\s*[•\-–—]\s*(?:Komit[eé]|Committee|اللجنة|Guddiga|Komite|Komîteya|کمیٹی|کمیته|کمېټه)\s*\d*.*$/i, "").trim();
          }
        });
      }
      const finalBio = (commDef && bi === pickLang(commDef.tasks, lang)) ? JSON.parse(JSON.stringify(commDef.tasks)) : trBio;
      const rawBmEmail = document.getElementById("bm-email").value.trim();
      const safeBmEmail = (!rawBmEmail || (String(rawBmEmail || "").trim().toLowerCase() === ("med" + "ia@norkultursenter.no"))) ? "styre@norkultursenter.no" : rawBmEmail;
      const rec = {
        id: editingBoardId || ("b_" + Date.now()),
        memberType: mType,
        committeeKey: commKey,
        _boardSchemaVer: 4,
        sortOrder: (Number.isFinite(ordRaw) && ordRaw > 0) ? Math.round(ordRaw) : ((STORE.board || []).filter(x => (mType === "deputy" ? isDeputyBoardMember(x) : !isDeputyBoardMember(x))).length + 1),
        visible: existingRec ? (existingRec.visible !== false) : true,
        name: finalName,
        roleBadge: finalRole,
        email: safeBmEmail,
        phone: document.getElementById("bm-phone").value.trim(),
        bio: finalBio
      };
      STORE.settings = STORE.settings || {};
      STORE.settings._deputyBoardManaged = true;
      STORE.settings._deputyBoardManagedV2 = true;
      if (editingBoardId) {
        const i = STORE.board.findIndex(b => b.id === editingBoardId);
        if (i >= 0) STORE.board[i] = rec;
      } else {
        STORE.board.push(rec);
      }
      editingBoardId = null;
      logAdminAction("board_save", nm);
      saveStore(false, ["board"]); notifyQuickSaved(); renderAdmSettings();
      if (hasPermission("adm-display")) renderAdmDisplay();
      if (bmWarn) alert(bmWarn);
    });

    const bmTypeSel = document.getElementById("bm-type");
    const bmOrderInp = document.getElementById("bm-order");
    if (bmTypeSel && bmOrderInp && !editingBoardId) {
      bmTypeSel.addEventListener("change", () => {
        const isDepSel = bmTypeSel.value === "deputy";
        bmOrderInp.value = String((isDepSel ? admDepBoard.length : admRegBoard.length) + 1);
      });
    }
    const bmFillCommBtn = document.getElementById("bm-fill-comm");
    if (bmFillCommBtn) bmFillCommBtn.addEventListener("click", () => {
      const sel = document.getElementById("bm-committee");
      const cm = sel ? getBoardCommitteeByKey(sel.value) : null;
      if (!cm) return;
      const nmInp = document.getElementById("bm-name");
      const rlInp = document.getElementById("bm-role");
      const biInp = document.getElementById("bm-bio");
      const tpSel = document.getElementById("bm-type");
      if (tpSel) tpSel.value = "regular";
      if (nmInp && (!nmInp.value.trim() || isGenericBoardPlaceholderName({ name: nmInp.value }))) {
        nmInp.value = pickLang(cm.leadTitle, lang);
      }
      if (rlInp) rlInp.value = pickLang(cm.roleBadge, lang);
      if (biInp) biInp.value = pickLang(cm.tasks, lang);
    });
    const bmCancelBtn = document.getElementById("bm-cancel");
    if (bmCancelBtn) bmCancelBtn.addEventListener("click", () => {
      editingBoardId = null; renderAdmSettings();
    });

    box.querySelectorAll(".adm-edit-board").forEach(b => b.addEventListener("click", () => {
      editingBoardId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-del-board").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.board || []).findIndex(x => x && x.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.board[origIdx] : null;
      STORE.settings = STORE.settings || {};
      STORE.settings._deputyBoardManaged = true;
      STORE.settings._deputyBoardManagedV2 = true;
      STORE.board = (STORE.board || []).filter(x => x.id !== b.dataset.id);
      if (editingBoardId === b.dataset.id) editingBoardId = null;
      saveStore(false, ["board", "settings"]); renderAdmSettings();
      if (hasPermission("adm-display")) renderAdmDisplay();
      if (removed) {
        registerAdminUndo(removed.name || removed.id, () => {
          STORE.board = STORE.board || [];
          STORE.board.splice(Math.min(origIdx, STORE.board.length), 0, removed);
          saveStore(false, ["board", "settings"]); renderAdmSettings();
          if (hasPermission("adm-display")) renderAdmDisplay();
        });
      }
    }));

    // --- Donation Campaigns Listeners ---
    const dcCancel = document.getElementById("dc-cancel");
    if (dcCancel) dcCancel.addEventListener("click", () => { editingCampaignId = null; renderAdmSettings(); });

    const dcSave = document.getElementById("dc-save");
    if (dcSave) dcSave.addEventListener("click", async () => {
      const tVal = document.getElementById("dc-title").value.trim();
      const dVal = document.getElementById("dc-desc").value.trim();
      const targetNok = Math.max(100, Number(document.getElementById("dc-target").value) || 50000);
      const raisedNok = Math.max(0, Number(document.getElementById("dc-raised").value) || 0);
      const vippsCode = document.getElementById("dc-vipps").value.trim();
      if (!tVal) return;
      resetTranslateReport();
      const [trTitle, trDesc] = await Promise.all([
        autoTranslateToAllLangs(tVal, lang),
        autoTranslateToAllLangs(dVal || tVal, lang)
      ]);
      const warn = formatTranslateWarning(lang);
      const list = STORE.settings.donationCampaigns || [];
      if (editingCampaignId) {
        const idx = list.findIndex(c => c.id === editingCampaignId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            targetNok, raisedNok, vippsCode,
            title: { ...(list[idx].title || {}), ...trTitle, [lang]: tVal },
            desc: { ...(list[idx].desc || {}), ...trDesc, [lang]: dVal || tVal }
          };
        }
        editingCampaignId = null;
      } else {
        list.unshift({
          id: "dc_" + Date.now(),
          active: true,
          targetNok, raisedNok, vippsCode,
          title: trTitle,
          desc: trDesc
        });
      }
      STORE.settings.donationCampaigns = list;
      saveStore(false, ["settings"]); renderAdmSettings();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-camp").forEach(b => b.addEventListener("click", () => {
      editingCampaignId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-camp-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const c = (STORE.settings.donationCampaigns || []).find(x => x.id === chk.dataset.id);
      if (c) { c.active = chk.checked; saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-vis-hl-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const h = (STORE.settings.halalPlaces || []).find(x => x.id === chk.dataset.id);
      if (h) { h.visible = chk.checked; saveStore(false, ["settings"]); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-vis-bd-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const b = (STORE.board || []).find(x => x.id === chk.dataset.id);
      if (b) { b.visible = chk.checked; saveStore(false, ["board"]); renderAdmDisplay(); }
    }));

    box.querySelectorAll(".adm-tog-camp").forEach(b => b.addEventListener("click", () => {
      const c = (STORE.settings.donationCampaigns || []).find(x => x.id === b.dataset.id);
      if (c) { c.active = c.active === false ? true : false; saveStore(false, ["settings"]); renderAdmSettings(); }
    }));
    box.querySelectorAll(".adm-del-camp").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.settings.donationCampaigns || []).findIndex(x => x && x.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.settings.donationCampaigns[origIdx] : null;
      if (editingCampaignId === b.dataset.id) editingCampaignId = null;
      STORE.settings.donationCampaigns = (STORE.settings.donationCampaigns || []).filter(x => x.id !== b.dataset.id);
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdminWorkspaceChrome();
      if (removed) {
        registerAdminUndo(pickLang(removed.title, lang) || removed.id, () => {
          STORE.settings.donationCampaigns = STORE.settings.donationCampaigns || [];
          STORE.settings.donationCampaigns.splice(Math.min(origIdx, STORE.settings.donationCampaigns.length), 0, removed);
          saveStore(false, ["settings"]); renderAdmSettings(); renderAdminWorkspaceChrome();
        });
      }
    }));

    // --- Zakat Rates Listener ---
    const zSave = document.getElementById("set-save-zakat");
    if (zSave) zSave.addEventListener("click", () => {
      STORE.settings.zakatGoldNok = Math.max(1, Number(document.getElementById("set-zakat-gold").value) || 950);
      STORE.settings.zakatSilverNok = Math.max(1, Number(document.getElementById("set-zakat-silver").value) || 12);
      STORE.settings.zakatFitrNok = Math.max(10, Number(document.getElementById("set-zakat-fitr").value) || 120);
      saveStore(false, ["settings"]);
      alert(tAdm("savedOk"));
    });

    // --- Halal Directory Listeners ---
    const hlCancel = document.getElementById("hl-cancel");
    if (hlCancel) hlCancel.addEventListener("click", () => { editingHalalId = null; renderAdmSettings(); });

    const hlSave = document.getElementById("hl-save");
    if (hlSave) hlSave.addEventListener("click", async () => {
      const name = document.getElementById("hl-name").value.trim();
      const type = document.getElementById("hl-type").value;
      const address = document.getElementById("hl-addr").value.trim();
      const mapsUrl = document.getElementById("hl-map").value.trim();
      const noteTxt = document.getElementById("hl-note").value.trim();
      if (!name) return;
      resetTranslateReport();
      const trNote = await autoTranslateToAllLangs(noteTxt || name, lang);
      const warn = formatTranslateWarning(lang);
      const list = STORE.settings.halalPlaces || [];
      if (editingHalalId) {
        const idx = list.findIndex(x => x.id === editingHalalId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            name, type, address, mapsUrl,
            note: { ...(list[idx].note || {}), ...trNote, [lang]: noteTxt || name }
          };
        }
        editingHalalId = null;
      } else {
        list.unshift({
          id: "hl_" + Date.now(),
          name, type, address, mapsUrl,
          note: trNote
        });
      }
      STORE.settings.halalPlaces = list;
      saveStore(false, ["settings"]); renderAdmSettings();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-halal").forEach(b => b.addEventListener("click", () => {
      editingHalalId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-del-halal").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.settings.halalPlaces || []).findIndex(x => x && x.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.settings.halalPlaces[origIdx] : null;
      if (editingHalalId === b.dataset.id) editingHalalId = null;
      STORE.settings.halalPlaces = (STORE.settings.halalPlaces || []).filter(x => x.id !== b.dataset.id);
      saveStore(false, ["settings"]); renderAdmSettings();
      if (removed) {
        registerAdminUndo(removed.name || removed.id, () => {
          STORE.settings.halalPlaces = STORE.settings.halalPlaces || [];
          STORE.settings.halalPlaces.splice(Math.min(origIdx, STORE.settings.halalPlaces.length), 0, removed);
          saveStore(false, ["settings"]); renderAdmSettings();
        });
      }
    }));

    // --- Harstad Store Deals & Discounts Listeners ---
    const dlCancel = document.getElementById("dl-cancel");
    if (dlCancel) dlCancel.addEventListener("click", () => { editingDealId = null; renderAdmSettings(); });

    const dlImgClearBtn = document.getElementById("dl-img-clear");
    if (dlImgClearBtn) dlImgClearBtn.addEventListener("click", () => {
      const inp = document.getElementById("dl-img");
      const pv = document.getElementById("dl-img-preview");
      if (inp) inp.value = "";
      if (pv) pv.innerHTML = "";
    });
    const dlImgFileInp = document.getElementById("dl-img-file");
    if (dlImgFileInp) dlImgFileInp.addEventListener("change", (ev) => {
      const f = ev.target && ev.target.files && ev.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        const imgObj = new Image();
        imgObj.onload = () => {
          const maxW = 800;
          const sc = Math.min(1, maxW / Math.max(1, imgObj.width));
          const cw = Math.max(1, Math.round(imgObj.width * sc));
          const ch = Math.max(1, Math.round(imgObj.height * sc));
          const cv = document.createElement("canvas");
          cv.width = cw; cv.height = ch;
          cv.getContext("2d").drawImage(imgObj, 0, 0, cw, ch);
          let out = cv.toDataURL("image/webp", 0.78);
          if (!out || !out.startsWith("data:image/webp")) out = cv.toDataURL("image/jpeg", 0.8);
          const inp = document.getElementById("dl-img");
          const pv = document.getElementById("dl-img-preview");
          if (inp) inp.value = out;
          if (pv) pv.innerHTML = `<img src="${escapeHtml(out)}" alt="" style="max-height:76px;border-radius:8px;border:1px solid #cbd5e1;" />`;
          toast("✓ WebP (" + Math.round(out.length / 1024) + " KB)", "success");
        };
        imgObj.src = String(reader.result || "");
      };
      reader.readAsDataURL(f);
    });
    const dlSave = document.getElementById("dl-save");
    if (dlSave) dlSave.addEventListener("click", async () => {
      const storeName = document.getElementById("dl-store").value.trim();
      const badge = document.getElementById("dl-badge").value.trim();
      const address = document.getElementById("dl-addr").value.trim();
      const mapsUrl = document.getElementById("dl-map").value.trim();
      const startDate = document.getElementById("dl-start").value || getHarstadTodayISO();
      const endDate = document.getElementById("dl-end").value || "";
      const titleTxt = document.getElementById("dl-title").value.trim();
      const url = document.getElementById("dl-url").value.trim();
      const image = (document.getElementById("dl-img") ? document.getElementById("dl-img").value.trim() : "");
      const descTxt = document.getElementById("dl-desc").value.trim();
      if (!storeName && !titleTxt) return;

      resetTranslateReport();
      const [trTitle, trDesc] = await Promise.all([
        autoTranslateToAllLangs(titleTxt || storeName, lang),
        autoTranslateToAllLangs(descTxt || titleTxt || storeName, lang)
      ]);
      const warn = formatTranslateWarning(lang);
      const list = STORE.settings.deals || [];
      const nowStamp = String(Date.now());
      if (editingDealId) {
        const idx = list.findIndex(x => x.id === editingDealId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            storeName: storeName || list[idx].storeName || "Harstad",
            badge, address, mapsUrl, startDate, endDate, url, image,
            updatedAt: nowStamp,
            title: { ...(list[idx].title || {}), ...trTitle, [lang]: titleTxt || storeName },
            desc: { ...(list[idx].desc || {}), ...trDesc, [lang]: descTxt || titleTxt || storeName }
          };
        }
        editingDealId = null;
      } else {
        list.unshift({
          id: "dl_" + nowStamp,
          active: true,
          visible: true,
          updatedAt: nowStamp,
          storeName: storeName || "Harstad",
          badge, address, mapsUrl, startDate, endDate, url,
          title: trTitle,
          desc: trDesc
        });
      }
      STORE.settings.deals = list;
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-dl").forEach(b => b.addEventListener("click", () => {
      editingDealId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-dl-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.settings.deals || []).find(d => d.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; it.active = chk.checked; saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-tog-dl").forEach(b => b.addEventListener("click", () => {
      const it = (STORE.settings.deals || []).find(d => d.id === b.dataset.id);
      if (it) { it.active = it.active === false ? true : false; saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-del-dl").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.settings.deals || []).findIndex(d => d && d.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.settings.deals[origIdx] : null;
      if (editingDealId === b.dataset.id) editingDealId = null;
      STORE.settings.deals = (STORE.settings.deals || []).filter(d => d.id !== b.dataset.id);
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay(); renderAdminWorkspaceChrome();
      if (removed) {
        registerAdminUndo(pickLang(removed.title, lang) || removed.storeName || removed.id, () => {
          STORE.settings.deals = STORE.settings.deals || [];
          STORE.settings.deals.splice(Math.min(origIdx, STORE.settings.deals.length), 0, removed);
          saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay(); renderAdminWorkspaceChrome();
        });
      }
    }));

    // --- Weekly Harstad Store Flyers Manager (Built-in 13 Harstad chains + Custom Stores + Mobile WebP Logo Upload) ---
    (function renderWeeklyStoresManager() {
      const wBox = document.getElementById("adm-weekly-stores-mgr-box");
      if (!wBox) return;
      const WKM_9 = {
        nb: { head: "🏪 Administrer ukens kundeaviser i Harstad (butikkjeder & logoer)", desc: "Vis/skjul, oppdater lenker eller last opp logo for hver kjede i Harstad, eller legg til en ny lokal kjede.", addHead: "+ Legg til ny Harstad-butikk i ukens kundeaviser", name: "Butikknavn", cat: "Kategori", cGro: "Dagligvare", cHome: "Hjem & fritid", cTech: "Elektronikk", cAll: "Samleplattform", url: "Kundeavis-URL", logo: "Logo / bilde (valgfritt)", upBtn: "📷 Last opp", saveNew: "💾 Legg til butikk", saveRow: "💾", showLbl: "Vis", delLbl: "Slett", resetLbl: "↺ Tilbakestill", saved: "✅ Butikk oppdatert!", added: "✅ Ny Harstad-butikk lagt til!" },
        en: { head: "🏪 Manage Weekly Harstad Store Flyers (Chains & Logos)", desc: "Show/hide, edit flyer URLs, upload custom WebP logos, or add new Harstad store chains.", addHead: "+ Add New Harstad Store Chain", name: "Store Name", cat: "Category", cGro: "Groceries", cHome: "Home & Family", cTech: "Electronics", cAll: "Aggregator", url: "Flyer URL", logo: "Logo / Image (optional)", upBtn: "📷 Upload", saveNew: "💾 Add Store", saveRow: "💾", showLbl: "Show", delLbl: "Delete", resetLbl: "↺ Reset", saved: "✅ Store updated!", added: "✅ New Harstad store added!" },
        ar: { head: "🏪 إدارة متاجر النشرات الأسبوعية في هارستاد (السلاسل والشعارات)", desc: "أظهر أو أخفِ أي متجر في هارستاد، أو عدّل رابط نشرته الأسبوعية وشعاره، أو أضف متجراً جديداً من هارستاد دون تعديل كود.", addHead: "+ إضافة متجر جديد في هارستاد للنشرات الأسبوعية", name: "اسم المتجر", cat: "الفئة", cGro: "مواد غذائية", cHome: "المنزل والأسرة", cTech: "إلكترونيات", cAll: "منصة مقارنة", url: "رابط النشرة الأسبوعية", logo: "شعار المتجر (اختياري)", upBtn: "📷 ارفع شعاراً", saveNew: "💾 إضافة المتجر", saveRow: "💾", showLbl: "إظهار", delLbl: "حذف", resetLbl: "↺ استعادة", saved: "✅ تم تحديث المتجر بنجاح!", added: "✅ تمّت إضافة المتجر بنجاح!" },
        ur: { head: "🏪 ہارسٹاڈ کے ہفتہ وار اسٹورز اور لوگوز کا انتظام", desc: "کسی بھی اسٹور کو دکھائیں/چھپائیں، لنک یا لوگو تبدیل کریں یا نیا ہارسٹاڈ اسٹور شامل کریں۔", addHead: "+ نیا ہارسٹاڈ اسٹور شامل کریں", name: "اسٹور کا نام", cat: "زمرہ", cGro: "گروسری", cHome: "گھر اور خاندان", cTech: "الیکٹرانکس", cAll: "جامع پلیٹ فارم", url: "آفر لنک", logo: "لوگو (اختیاری)", upBtn: "📷 اپ لوڈ", saveNew: "💾 شامل کریں", saveRow: "💾", showLbl: "دکھائیں", delLbl: "حذف", resetLbl: "↺ بحال", saved: "✅ اسٹور اپ ڈیٹ ہو گیا!", added: "✅ نیا اسٹور شامل ہو گیا!" },
        fa: { head: "🏪 مدیریت فروشگاه‌های تخفیف هفتگی هارستاد (برندها و لوگوها)", desc: "هر فروشگاه هارستاد را نمایش/مخفی کنید، لینک یا لوگوی آن را تغییر دهید یا فروشگاه جدید بیفزایید.", addHead: "+ افزودن فروشگاه جدید هارستاد", name: "نام فروشگاه", cat: "دسته‌بندی", cGro: "مواد غذایی", cHome: "خانه و خانواده", cTech: "الکترونیک", cAll: "پلتفرم مقایسه", url: "لینک مجله تخفیف", logo: "لوگو (اختیاری)", upBtn: "📷 آپلود", saveNew: "💾 افزودن فروشگاه", saveRow: "💾", showLbl: "نمایش", delLbl: "حذف", resetLbl: "↺ بازنشانی", saved: "✅ فروشگاه بروزرسانی شد!", added: "✅ فروشگاه جدید اضافه شد!" },
        ps: { head: "🏪 د هارسټاد اوونیزو پلورنځیو او لوګوګانو اداره", desc: "هر پلورنځی وښایئ یا پټ کړئ، لینک او لوګو یې بدله کړئ یا نوی پلورنځی ورزیات کړئ.", addHead: "+ د هارسټاد نوی پلورنځی اضافه کړئ", name: "د پلورنځي نوم", cat: "برخه", cGro: "خوراکي", cHome: "کور او کورنۍ", cTech: "برېښنایي", cAll: "جامع پلیټفارم", url: "د تخفیف لینک", logo: "لوګو (اختیاري)", upBtn: "📷 پورته کول", saveNew: "💾 اضافه کړئ", saveRow: "💾", showLbl: "ښکاره", delLbl: "حذف", resetLbl: "↺ اصلي", saved: "✅ پلورنځی تازه شو!", added: "✅ نوی پلورنځی اضافه شو!" },
        so: { head: "🏪 Maamulka Dukaamada Qiimo-dhimiska Harstad (Astaamaha & Xiriiriyeyaasha)", desc: "Muuji ama qari dukaan kasta, beddel xiriiriyaha ama ku dar dukaan cusub oo Harstad ah.", addHead: "+ Ku dar Dukaaan Cusub oo Harstad ah", name: "Magaca Dukaanka", cat: "Qaybta", cGro: "Raashin", cHome: "Guri & Qoys", cTech: "Elektiroonig", cAll: "Isku-darka", url: "Xiriiriyaha Qiimo-dhimiska", logo: "Astaanta (ikhtiyaari)", upBtn: "📷 Soo geli", saveNew: "💾 Ku dar", saveRow: "💾", showLbl: "Muuji", delLbl: "Tirtir", resetLbl: "↺ Dib u celi", saved: "✅ Waa la cusboonaysiiyay!", added: "✅ Dukaaan cusub ayaa lagu daray!" },
        tr: { head: "🏪 Harstad Haftalık Mağaza Broşürleri & Logo Yönetimi", desc: "Harstad mağazalarını gösterin/gizleyin, broşür bağlantılarını veya logolarını güncelleyin ya da yeni mağaza ekleyin.", addHead: "+ Yeni Harstad Mağazası Ekle", name: "Mağaza Adı", cat: "Kategori", cGro: "Market", cHome: "Ev & Aile", cTech: "Elektronik", cAll: "Karşılaştırma", url: "Broşür URL", logo: "Logo (isteğe bağlı)", upBtn: "📷 Yükle", saveNew: "💾 Mağaza Ekle", saveRow: "💾", showLbl: "Göster", delLbl: "Sil", resetLbl: "↺ Sıfırla", saved: "✅ Mağaza güncellendi!", added: "✅ Yeni mağaza eklendi!" },
        ku: { head: "🏪 Rêveberiya Firoşgehên Kataloga Heftane li Harstad", desc: "Firoşgehan nîşan bide/veşêre, lînk û logoyan biguherîne an firoşgeheke nû ya Harstad zêde bike.", addHead: "+ Firoşgeha Nû ya Harstad Zêde bike", name: "Navê Firoşgehê", cat: "Kategorî", cGro: "Xwarin", cHome: "Mal & Malbat", cTech: "Elektronîk", cAll: "Berawirdkirin", url: "Lînka Katalogê", logo: "Logo (vebijarkî)", upBtn: "📷 Bar bike", saveNew: "💾 Zêde bike", saveRow: "💾", showLbl: "Nîşan bide", delLbl: "Jê bibe", resetLbl: "↺ Vegere", saved: "✅ Firoşgeh hat nûkirin!", added: "✅ Firoşgeha nû hat zêdekirin!" }
      };
      const W = WKM_9[lang] || WKM_9.nb;
      STORE.settings = STORE.settings || {};
      STORE.settings.siteCms = STORE.settings.siteCms || {};
      const cms = STORE.settings.siteCms;
      cms.weeklyStoreOverrides = cms.weeklyStoreOverrides || {};
      cms.customWeeklyStores = Array.isArray(cms.customWeeklyStores) ? cms.customWeeklyStores : [];
      const vis = STORE.visibility || {};
      const hiddenSet = new Set(Array.isArray(vis.hiddenWeeklyStores) ? vis.hiddenWeeklyStores : []);

      const builtins = (typeof window.NKS_GET_WEEKLY_DEAL_STORES === "function") ? window.NKS_GET_WEEKLY_DEAL_STORES() : [];
      const allRows = [
        ...cms.customWeeklyStores.map(c => ({ ...c, isCustom: true })),
        ...builtins.map(b => {
          const ov = cms.weeklyStoreOverrides[b.id] || {};
          return {
            id: b.id,
            name: ov.name || b.name,
            cat: ov.cat || b.cat || "gro",
            url: ov.url || b.url || "",
            image: ov.image || "",
            defaultImage: b.defaultImage || "",
            hasOverride: Object.keys(ov).length > 0,
            isCustom: false
          };
        })
      ];

      const compressLogoFile = (file, cb) => {
        const rd = new FileReader();
        rd.onload = () => {
          const im = new Image();
          im.onload = () => {
            const maxW = 480;
            const sc = Math.min(1, maxW / Math.max(1, im.width));
            const cw = Math.max(1, Math.round(im.width * sc));
            const ch = Math.max(1, Math.round(im.height * sc));
            const cv = document.createElement("canvas");
            cv.width = cw; cv.height = ch;
            cv.getContext("2d").drawImage(im, 0, 0, cw, ch);
            let out = cv.toDataURL("image/webp", 0.82);
            if (!out || !out.startsWith("data:image/webp")) out = cv.toDataURL("image/jpeg", 0.84);
            cb(out);
          };
          im.src = String(rd.result || "");
        };
        rd.readAsDataURL(file);
      };

      const rowsHtml = allRows.map(st => {
        const isVis = st.isCustom ? (st.visible !== false && !hiddenSet.has(st.id)) : (!hiddenSet.has(st.id) && !(cms.weeklyStoreOverrides[st.id] && cms.weeklyStoreOverrides[st.id].hidden));
        const thumbSrc = safeMediaUrl(st.image || "") || st.defaultImage || "images/deals/deal-local-default.webp?v=11.15";
        return `
          <tr data-wkm-row="${escapeHtml(st.id)}">
            <td style="white-space:nowrap;">
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
                <input type="checkbox" class="wkm-vis-chk" data-id="${escapeHtml(st.id)}" data-custom="${st.isCustom ? "1" : "0"}" ${isVis ? "checked" : ""} />
                <img src="${escapeHtml(thumbSrc)}" alt="" width="56" height="32" style="width:56px;height:32px;object-fit:cover;border-radius:6px;border:1px solid #cbd5e1;background:#fff;" />
              </label>
            </td>
            <td style="min-width:130px;">
              <strong>${escapeHtml(st.name)}</strong>
              ${st.isCustom ? `<span class="badge-pill" style="font-size:0.68rem;margin-inline-start:4px;">★</span>` : ""}
            </td>
            <td style="min-width:210px;">
              <input type="url" class="form-control wkm-url-inp" data-id="${escapeHtml(st.id)}" dir="ltr" value="${escapeHtml(st.url || "")}" style="padding:4px 7px;font-size:0.78rem;" />
            </td>
            <td style="white-space:nowrap;">
              <div style="display:inline-flex;gap:4px;align-items:center;">
                <label class="btn btn-outline btn-sm" style="cursor:pointer;margin:0;padding:3px 7px;" title="${escapeHtml(W.logo)}">📷<input type="file" class="wkm-logo-file" data-id="${escapeHtml(st.id)}" data-custom="${st.isCustom ? "1" : "0"}" accept="image/*" style="display:none;" /></label>
                <button type="button" class="btn btn-gold btn-sm wkm-save-row" data-id="${escapeHtml(st.id)}" data-custom="${st.isCustom ? "1" : "0"}" style="padding:3px 8px;" title="${escapeHtml(W.saveRow)}">${escapeHtml(W.saveRow)}</button>
                ${st.isCustom
                  ? `<button type="button" class="btn btn-danger btn-sm wkm-del-custom" data-id="${escapeHtml(st.id)}" style="padding:3px 7px;">${escapeHtml(W.delLbl)}</button>`
                  : (st.hasOverride ? `<button type="button" class="btn btn-outline btn-sm wkm-reset-ov" data-id="${escapeHtml(st.id)}" style="padding:3px 7px;" title="${escapeHtml(W.resetLbl)}">↺</button>` : "")
                }
              </div>
            </td>
          </tr>`;
      }).join("");

      wBox.innerHTML = `
        <h4 id="adm-sec-weekly-stores" style="margin:0 0 6px;color:var(--andalus-deep);font-size:0.93rem;">${escapeHtml(W.head)} (${allRows.length})</h4>
        <p style="font-size:0.81rem;color:#475569;margin:0 0 10px;">${escapeHtml(W.desc)}</p>
        <div class="table-responsive" style="margin-bottom:12px;">
          <table class="data-table">
            <thead><tr><th>${escapeHtml(W.showLbl)}</th><th>${escapeHtml(W.name)}</th><th>${escapeHtml(W.url)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        <div class="adm-wkm-add-box">
          <strong style="display:block;font-size:0.84rem;color:var(--andalus-deep);margin-bottom:8px;">${escapeHtml(W.addHead)}</strong>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(W.name)}</label><input type="text" id="wkm-new-name" class="form-control" placeholder="Power Harstad / Obs Bygg..." /></div>
            <div class="form-group"><label>${escapeHtml(W.cat)}</label>
              <select id="wkm-new-cat" class="form-control">
                <option value="gro">${escapeHtml(W.cGro)}</option>
                <option value="home">${escapeHtml(W.cHome)}</option>
                <option value="tech">${escapeHtml(W.cTech)}</option>
                <option value="all">${escapeHtml(W.cAll)}</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(W.url)}</label><input type="url" id="wkm-new-url" class="form-control" dir="ltr" placeholder="https://..." /></div>
            <div class="form-group">
              <label>${escapeHtml(W.logo)}</label>
              <div style="display:flex;gap:6px;align-items:center;">
                <input type="text" id="wkm-new-img" class="form-control" dir="ltr" style="flex:1;" placeholder="https://... / WebP" />
                <label class="btn btn-outline btn-sm" style="cursor:pointer;margin:0;white-space:nowrap;">${escapeHtml(W.upBtn)}<input type="file" id="wkm-new-img-file" accept="image/*" style="display:none;" /></label>
              </div>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="wkm-add-save">${escapeHtml(W.saveNew)}</button>
        </div>
      `;

      wBox.querySelectorAll(".wkm-vis-chk").forEach(chk => chk.addEventListener("change", () => {
        const sid = chk.dataset.id;
        const isCust = chk.dataset.custom === "1";
        STORE.visibility = STORE.visibility || {};
        const hSet = new Set(Array.isArray(STORE.visibility.hiddenWeeklyStores) ? STORE.visibility.hiddenWeeklyStores : []);
        if (chk.checked) {
          hSet.delete(sid);
          if (cms.weeklyStoreOverrides[sid]) delete cms.weeklyStoreOverrides[sid].hidden;
        } else {
          hSet.add(sid);
        }
        STORE.visibility.hiddenWeeklyStores = Array.from(hSet);
        if (isCust) {
          const cObj = cms.customWeeklyStores.find(x => x && x.id === sid);
          if (cObj) cObj.visible = chk.checked;
        }
        logAdminAction("weekly_store_vis", `${sid}: ${chk.checked ? "show" : "hide"}`);
        saveStore(false, ["settings", "visibility"]);
        if (hasPermission("adm-display")) renderAdmDisplay();
        notifyQuickSaved();
      }));

      wBox.querySelectorAll(".wkm-save-row").forEach(btn => btn.addEventListener("click", () => {
        const sid = btn.dataset.id;
        const isCust = btn.dataset.custom === "1";
        const uInp = wBox.querySelector(`.wkm-url-inp[data-id="${sid}"]`);
        const newUrl = (uInp && uInp.value || "").trim();
        if (isCust) {
          const cObj = cms.customWeeklyStores.find(x => x && x.id === sid);
          if (cObj && newUrl) cObj.url = newUrl;
        } else {
          cms.weeklyStoreOverrides[sid] = { ...(cms.weeklyStoreOverrides[sid] || {}), ...(newUrl ? { url: newUrl } : {}) };
        }
        logAdminAction("weekly_store_url", sid);
        saveStore(false, ["settings"]);
        toast(W.saved, "success");
        renderWeeklyStoresManager();
      }));

      wBox.querySelectorAll(".wkm-logo-file").forEach(inp => inp.addEventListener("change", () => {
        const f = inp.files && inp.files[0];
        if (!f) return;
        const sid = inp.dataset.id;
        const isCust = inp.dataset.custom === "1";
        compressLogoFile(f, (dataUrl) => {
          if (isCust) {
            const cObj = cms.customWeeklyStores.find(x => x && x.id === sid);
            if (cObj) cObj.image = dataUrl;
          } else {
            cms.weeklyStoreOverrides[sid] = { ...(cms.weeklyStoreOverrides[sid] || {}), image: dataUrl };
          }
          logAdminAction("weekly_store_logo", sid);
          saveStore(false, ["settings"]);
          toast(W.saved, "success");
          renderWeeklyStoresManager();
        });
      }));

      wBox.querySelectorAll(".wkm-reset-ov").forEach(btn => btn.addEventListener("click", () => {
        const sid = btn.dataset.id;
        delete cms.weeklyStoreOverrides[sid];
        saveStore(false, ["settings"]);
        toast(W.saved, "success");
        renderWeeklyStoresManager();
      }));

      wBox.querySelectorAll(".wkm-del-custom").forEach(btn => btn.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        const sid = btn.dataset.id;
        const origIdx = cms.customWeeklyStores.findIndex(x => x && x.id === sid);
        const removed = origIdx >= 0 ? cms.customWeeklyStores[origIdx] : null;
        cms.customWeeklyStores = cms.customWeeklyStores.filter(x => x && x.id !== sid);
        saveStore(false, ["settings"]);
        renderWeeklyStoresManager();
        if (removed) {
          registerAdminUndo(removed.name || sid, () => {
            cms.customWeeklyStores.splice(Math.min(origIdx, cms.customWeeklyStores.length), 0, removed);
            saveStore(false, ["settings"]);
            renderWeeklyStoresManager();
          });
        }
      }));

      document.getElementById("wkm-new-img-file")?.addEventListener("change", (ev) => {
        const f = ev.target && ev.target.files && ev.target.files[0];
        if (!f) return;
        compressLogoFile(f, (dataUrl) => {
          const inp = document.getElementById("wkm-new-img");
          if (inp) inp.value = dataUrl;
          toast("✓ WebP (" + Math.round(dataUrl.length / 1024) + " KB)", "success");
        });
      });

      document.getElementById("wkm-add-save")?.addEventListener("click", () => {
        const name = (document.getElementById("wkm-new-name").value || "").trim();
        const cat = document.getElementById("wkm-new-cat").value || "gro";
        const url = (document.getElementById("wkm-new-url").value || "").trim();
        const img = (document.getElementById("wkm-new-img").value || "").trim();
        if (!name || !url) return;
        const id = "wk_cust_" + Date.now().toString(36);
        const descObj = {};
        ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"].forEach(l => {
          descObj[l] = `${name} — Harstad`;
        });
        cms.customWeeklyStores.unshift({ id, name, cat, url, image: img, icon: "🏪", visible: true, desc: descObj });
        logAdminAction("weekly_store_add", name);
        saveStore(false, ["settings"]);
        toast(W.added, "success");
        renderWeeklyStoresManager();
        if (hasPermission("adm-display")) renderAdmDisplay();
      });
    })();

    // --- Recurring Monthly Donations Listeners ---
    const recSaveBtn = document.getElementById("rec-save-cfg");
    if (recSaveBtn) recSaveBtn.addEventListener("click", () => {
      const rawAmts = (document.getElementById("rec-amounts").value || "").split(/[,;\s]+/).map(x => Math.round(Number(x))).filter(n => Number.isFinite(n) && n >= 20);
      STORE.settings.recurringDonation = {
        enabled: document.getElementById("rec-enabled").checked,
        amounts: rawAmts.length ? rawAmts.slice(0, 6) : [100, 200, 300, 500],
        vippsRecurringUrl: document.getElementById("rec-vipps-url").value.trim(),
        vippsRecurringApiUrl: document.getElementById("rec-vipps-api").value.trim(),
        avtaleGiroKid: document.getElementById("rec-kid").value.trim(),
        taxDeductibleEnabled: document.getElementById("rec-tax").checked
      };
      saveStore(false, ["settings"]);
      alert(tAdm("savedOk"));
    });

    const expPledgeBtn = document.getElementById("rec-export-pledges");
    if (expPledgeBtn) expPledgeBtn.addEventListener("click", () => {
      const lines = ["Name;AmountNOK;Purpose;Method;Phone;Email;Date"].concat((STORE.recurringPledges || []).map(pl =>
        [pl.name, pl.amountNok, pl.purpose, pl.method || "", pl.phone || "", pl.email || "", pl.date || ""].map(sanitizeCsvCell).join(";")
      ));
      const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "NKS-Monthly-Donors-Pledges.csv";
      a.click();
    });

    box.querySelectorAll(".adm-del-pledge").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      STORE.recurringPledges = (STORE.recurringPledges || []).filter(p => p.id !== b.dataset.id);
      saveStore(true); renderAdmSettings();
    }));

    // --- Islamic Encyclopedia & Qaf AI Listeners ---
    const qafSaveBtn = document.getElementById("enc-save-qaf");
    if (qafSaveBtn) qafSaveBtn.addEventListener("click", () => {
      STORE.settings.qafUrl = document.getElementById("enc-qaf-url").value.trim() || "https://qaf.ai/";
      STORE.settings.qafApiEndpoint = document.getElementById("enc-qaf-api").value.trim();
      saveStore(false, ["settings"]);
      alert(tAdm("savedOk"));
    });

    const encCancelBtn = document.getElementById("enc-cancel-item");
    if (encCancelBtn) encCancelBtn.addEventListener("click", () => { editingEncId = null; renderAdmSettings(); });

    const encSaveBtn = document.getElementById("enc-save-item");
    if (encSaveBtn) encSaveBtn.addEventListener("click", async () => {
      const cat = document.getElementById("enc-cat").value || "north_norway";
      const tVal = document.getElementById("enc-title").value.trim();
      const bVal = document.getElementById("enc-body").value.trim();
      if (!tVal || !bVal) return;
      resetTranslateReport();
      const [trT, trB] = await Promise.all([
        autoTranslateToAllLangs(tVal, lang),
        autoTranslateToAllLangs(bVal, lang)
      ]);
      const warn = formatTranslateWarning(lang);
      const list = STORE.settings.customEncyclopedia || [];
      if (editingEncId) {
        const idx = list.findIndex(x => x.id === editingEncId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            cat,
            quranRefs: (document.getElementById("enc-quran") ? document.getElementById("enc-quran").value.trim() : (list[idx].quranRefs || "")),
            hadithRefs: (document.getElementById("enc-hadith") ? document.getElementById("enc-hadith").value.trim() : (list[idx].hadithRefs || "")),
            sources: (document.getElementById("enc-sources") ? document.getElementById("enc-sources").value.trim() : (list[idx].sources || "")),
            scholars: (document.getElementById("enc-scholar") && document.getElementById("enc-scholar").value) ? [document.getElementById("enc-scholar").value] : (list[idx].scholars || []),
            path: cat === "dialogue_apologetics" ? (list[idx].path || "christian_dialogue") : "",
            topicTag: document.getElementById("enc-topic") ? document.getElementById("enc-topic").value : (list[idx].topicTag || "tawhid"),
            videoUrl: document.getElementById("enc-video") ? document.getElementById("enc-video").value.trim() : (list[idx].videoUrl || ""),
            title: { ...(list[idx].title || {}), ...trT, [lang]: tVal },
            body: { ...(list[idx].body || {}), ...trB, [lang]: bVal }
          };
        }
        editingEncId = null;
      } else {
        list.unshift({
          id: "cenc_" + Date.now(),
          cat,
          icon: cat === "north_norway" ? "❄️" : (cat === "dialogue_apologetics" ? "💬" : "📘"),
          visible: true,
          path: cat === "dialogue_apologetics" ? "christian_dialogue" : "",
          topicTag: document.getElementById("enc-topic") ? document.getElementById("enc-topic").value : "tawhid",
          videoUrl: document.getElementById("enc-video") ? document.getElementById("enc-video").value.trim() : "",
          scholars: (document.getElementById("enc-scholar") && document.getElementById("enc-scholar").value) ? [document.getElementById("enc-scholar").value] : [],
          quranRefs: (document.getElementById("enc-quran") ? document.getElementById("enc-quran").value.trim() : ""),
          hadithRefs: (document.getElementById("enc-hadith") ? document.getElementById("enc-hadith").value.trim() : ""),
          sources: (document.getElementById("enc-sources") ? document.getElementById("enc-sources").value.trim() : ""),
          title: trT,
          body: trB
        });
      }
      STORE.settings.customEncyclopedia = list;
      logAdminAction("enc_save", tVal);
      saveStore(false, ["settings"]); notifyQuickSaved(); renderAdmSettings(); renderAdmDisplay();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-enc").forEach(b => b.addEventListener("click", () => {
      editingEncId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-enc-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.settings.customEncyclopedia || []).find(x => x.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-del-enc").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingEncId === b.dataset.id) editingEncId = null;
      STORE.settings.customEncyclopedia = (STORE.settings.customEncyclopedia || []).filter(x => x.id !== b.dataset.id);
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay();
    }));

    // --- Department Contact Emails Listener ---
    const ctmSave = document.getElementById("ctm-save");
    if (ctmSave) ctmSave.addEventListener("click", () => {
      const guardPublicMail = (v, fb) => {
        const sVal = String(v || "").trim();
        if (!sVal || (String(sVal || "").trim().toLowerCase() === ("med" + "ia@norkultursenter.no"))) return fb;
        return sVal;
      };
      STORE.settings.contactEmails = {
        general: guardPublicMail(document.getElementById("ctm-general").value, "post@norkultursenter.no"),
        membership: guardPublicMail(document.getElementById("ctm-membership") ? document.getElementById("ctm-membership").value : "", "medlem@norkultursenter.no"),
        suggestions: guardPublicMail(document.getElementById("ctm-suggestions").value, "styre@norkultursenter.no"),
        help: guardPublicMail(document.getElementById("ctm-help").value, "sosialt@norkultursenter.no"),
        noreply: "noreply@norkultursenter.no",
        webhookUrl: document.getElementById("ctm-webhook").value.trim()
      };
      logAdminAction("contact_emails_save", "Updated 4 official routing mailboxes");
      saveStore(false, ["settings"]);
      notifyQuickSaved();
      renderAdmSettings();
    });

    // --- Custom Harstad Family Leisure Places Listeners ---
    const lsCancel = document.getElementById("ls-cancel");
    if (lsCancel) lsCancel.addEventListener("click", () => { editingLeisureId = null; renderAdmSettings(); });

    const lsSave = document.getElementById("ls-save");
    if (lsSave) lsSave.addEventListener("click", async () => {
      const name = document.getElementById("ls-name").value.trim();
      const cat = document.getElementById("ls-cat").value || "park";
      const address = document.getElementById("ls-addr").value.trim();
      const mapsUrl = document.getElementById("ls-map").value.trim();
      const noteTxt = document.getElementById("ls-note").value.trim();
      if (!name) return;
      resetTranslateReport();
      const trNote = await autoTranslateToAllLangs(noteTxt || name, lang);
      const warn = formatTranslateWarning(lang);
      const list = STORE.settings.customLeisurePlaces || [];
      if (editingLeisureId) {
        const idx = list.findIndex(x => x.id === editingLeisureId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            name, cat, address, mapsUrl,
            note: { ...(list[idx].note || {}), ...trNote, [lang]: noteTxt || name }
          };
        }
        editingLeisureId = null;
      } else {
        list.unshift({
          id: "ls_" + Date.now(),
          visible: true,
          name, cat, address, mapsUrl,
          note: trNote
        });
      }
      STORE.settings.customLeisurePlaces = list;
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-ls").forEach(b => b.addEventListener("click", () => {
      editingLeisureId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-ls-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.settings.customLeisurePlaces || []).find(x => x.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-del-ls").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingLeisureId === b.dataset.id) editingLeisureId = null;
      STORE.settings.customLeisurePlaces = (STORE.settings.customLeisurePlaces || []).filter(x => x.id !== b.dataset.id);
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplay();
    }));

    // --- Janazah Committee Contacts Listener ---
    const jzSave = document.getElementById("jz-save");
    if (jzSave) jzSave.addEventListener("click", async () => {
      const coordinator = document.getElementById("jz-coord").value.trim();
      const phone = normalizeNorwayPhone(document.getElementById("jz-phone").value.trim()) || document.getElementById("jz-phone").value.trim();
      const email = document.getElementById("jz-email").value.trim();
      const cemTxt = document.getElementById("jz-cem").value.trim();
      resetTranslateReport();
      const trCem = cemTxt ? await autoTranslateToAllLangs(cemTxt, lang) : (jz.cemeteryNote || DEFAULT_JANAZAH_CONFIG.cemeteryNote);
      const warn = formatTranslateWarning(lang);
      STORE.settings.janazah = {
        coordinator: coordinator || DEFAULT_JANAZAH_CONFIG.coordinator,
        phone,
        email: email || "post@norkultursenter.no",
        cemeteryNote: cemTxt ? { ...(jz.cemeteryNote || {}), ...trCem, [lang]: cemTxt } : trCem
      };
      saveStore(false, ["settings"]);
      alert(warn || tAdm("savedOk"));
    });

    // --- Harstad Fuel Stations Save Listener ---
    const fuelSaveBtn = document.getElementById("adm-fuel-save");
    if (fuelSaveBtn) fuelSaveBtn.addEventListener("click", () => {
      const nowIso = new Date().toISOString();
      const stations = STORE.settings.fuelStations || [];
      stations.forEach(fs => {
        const dInp = box.querySelector(`.adm-fs-diesel[data-id="${fs.id}"]`);
        const pInp = box.querySelector(`.adm-fs-petrol[data-id="${fs.id}"]`);
        const dVal = dInp ? Number(dInp.value) : NaN;
        const pVal = pInp ? Number(pInp.value) : NaN;
        let changed = false;
        if (Number.isFinite(dVal) && dVal >= 12 && dVal <= 45 && Math.abs(dVal - Number(fs.diesel || 0)) > 0.001) {
          fs.diesel = Math.round(dVal * 100) / 100;
          changed = true;
        }
        if (Number.isFinite(pVal) && pVal >= 12 && pVal <= 45 && Math.abs(pVal - Number(fs.petrol95 || 0)) > 0.001) {
          fs.petrol95 = Math.round(pVal * 100) / 100;
          changed = true;
        }
        if (changed) {
          fs.updatedAt = nowIso;
          fs.updatedBy = "Admin";
        }
      });
      STORE.settings.fuelStations = stations;
      if (window.NKS_STORE && typeof window.NKS_STORE.pushAllFuelToFirestore === "function") {
        window.NKS_STORE.pushAllFuelToFirestore();
      }
      saveStore(false, ["settings"]);
      alert(tAdm("savedOk"));
    });

    // --- Interactive Guides Video Links Save Listener ---
    const gvSaveBtn = document.getElementById("adm-gv-save");
    if (gvSaveBtn) gvSaveBtn.addEventListener("click", () => {
      const nextGv = { islam: {}, wudu: {}, prayer: {} };
      box.querySelectorAll(".adm-gv-inp").forEach(inp => {
        const gk = inp.dataset.gk;
        const gl = inp.dataset.gl;
        if (nextGv[gk] && gl) {
          nextGv[gk][gl] = (inp.value || "").trim().slice(0, 200);
        }
      });
      STORE.settings.guideVideos = nextGv;
      logAdminAction("guide_videos_save", "Updated interactive guide video links");
      saveStore(false, ["settings"]);
      alert(tAdm("savedOk"));
    });
  }


  // ---- TAB: GREETINGS & CONDOLENCES (Create + Edit + Replace Image + Delete) ----
  let editingGreetingId = null;
  let draftGreetingImg = "";
  let draftGreetingImgTouched = false;

  function renderAdmGreetings() {
    const box = document.getElementById("adm-greetings");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.greetings = Array.isArray(STORE.greetings) && STORE.greetings.length ? STORE.greetings : [...DEFAULT_GREETINGS];
    const editG = editingGreetingId ? STORE.greetings.find(g => g.id === editingGreetingId) : null;

    if (editG && !draftGreetingImgTouched && !draftGreetingImg) {
      draftGreetingImg = editG.image || "";
    }

    const GR_ADM_I18N = {
      nb: {
        head: "Legg til / rediger hilsen eller kondolanse (uavhengig av nyheter)",
        secTitleLbl: "Seksjonstittel på forsiden (redigerbar)",
        defaultSecTitle: "💐 Hilsener & kondolanser",
        saveSecBtn: "Lagre tittel",
        typeLbl: "Type",
        typeGr: "🎉 Hilsen / Gratulasjon",
        typeCo: "🕊️ Kondolanse",
        dateLbl: "Dato",
        imgLbl: "Bildekort (ny opplasting bytter bilde med vannmerke automatisk)",
        titleLbl: "Kort tittel",
        msgLbl: "Melding",
        saveEdit: "💾 Lagre endring",
        saveNew: "+ Publiser hilsen / kondolanse",
        cancelBtn: "Avbryt / Ny",
        listHead: "Publiserte hilsener & kondolanser (nyeste først)",
        colImg: "Bilde"
      },
      en: {
        head: "Add / Edit Greeting or Condolence (separate from news)",
        secTitleLbl: "Section Title on Homepage (editable)",
        defaultSecTitle: "💐 Greetings & Condolences",
        saveSecBtn: "Save Title",
        typeLbl: "Type",
        typeGr: "🎉 Greeting / Celebration",
        typeCo: "🕊️ Condolence",
        dateLbl: "Date",
        imgLbl: "Card Image (uploading replaces the image with watermark automatically)",
        titleLbl: "Short Title",
        msgLbl: "Message",
        saveEdit: "💾 Save Changes",
        saveNew: "+ Publish Greeting / Condolence",
        cancelBtn: "Cancel / New",
        listHead: "Published Greetings & Condolences (newest first)",
        colImg: "Image"
      },
      ar: {
        head: "إضافة / تعديل تهنئة أو تعزية (صورة تعبيرية مستقلة عن الأخبار)",
        secTitleLbl: "عنوان القسم الرئيسي (قابل للتعديل من لوحة التحكم)",
        defaultSecTitle: "💐 مناسبات اجتماعية",
        saveSecBtn: "حفظ العنوان",
        typeLbl: "النوع",
        typeGr: "🎉 تهنئة / مناسبة سعيدة",
        typeCo: "🕊️ تعزية ومواساة",
        dateLbl: "التاريخ",
        imgLbl: "الصورة التعبيرية (رفع صورة جديدة يغيّر الصورة مع الشعار المائي تلقائياً)",
        titleLbl: "العنوان المختصر",
        msgLbl: "نص التهنئة أو المواساة",
        saveEdit: "💾 حفظ تعديل التهنئة / التعزية",
        saveNew: "+ نشر التهنئة / التعزية",
        cancelBtn: "إلغاء التعديل / جديد",
        listHead: "المناسبات الاجتماعية المنشورة (الأحدث يظهر أولاً)",
        colImg: "الصورة"
      },
      ur: {
        head: "مبارکباد یا تعزیت شامل / ترمیم کریں",
        secTitleLbl: "ہوم پیج پر سیکشن کا عنوان (قابلِ ترمیم)",
        defaultSecTitle: "💐 مبارکباد اور تعزیت",
        saveSecBtn: "عنوان محفوظ کریں",
        typeLbl: "قسم",
        typeGr: "🎉 مبارکباد / خوشی کا موقع",
        typeCo: "🕊️ تعزیت",
        dateLbl: "تاریخ",
        imgLbl: "تصویر (نئی تصویر اپ لوڈ کرنے پر واٹر مارک خودکار شامل ہوگا)",
        titleLbl: "مختصر عنوان",
        msgLbl: "پیغام",
        saveEdit: "💾 تبدیلی محفوظ کریں",
        saveNew: "+ مبارکباد / تعزیت شائع کریں",
        cancelBtn: "منسوخ / نیا",
        listHead: "شائع شدہ مبارکباد اور تعزیت (تازہ ترین پہلے)",
        colImg: "تصویر"
      },
      fa: {
        head: "افزودن / ویرایش تبریک یا تسلیت",
        secTitleLbl: "عنوان بخش در صفحه اصلی (قابل ویرایش)",
        defaultSecTitle: "💐 مناسبت‌های اجتماعی",
        saveSecBtn: "ذخیره عنوان",
        typeLbl: "نوع مناسبت",
        typeGr: "🎉 تبریک / مناسبت خوش",
        typeCo: "🕊️ تسلیت و همدردی",
        dateLbl: "تاریخ",
        imgLbl: "تصویر (با آپلود تصویر جدید واترمارک خودکار اضافه می‌شود)",
        titleLbl: "عنوان کوتاه",
        msgLbl: "پیام",
        saveEdit: "💾 ذخیره تغییرات",
        saveNew: "+ انتشار تبریک / تسلیت",
        cancelBtn: "انصراف / جدید",
        listHead: "مناسبت‌های منتشرشده (جدیدترین بالا)",
        colImg: "تصویر"
      },
      ps: {
        head: "مبارکي یا تسلیت زیاتول / سمول",
        secTitleLbl: "په اصلي پاڼه کې د برخې سرلیک",
        defaultSecTitle: "💐 ټولنیز مناسبتونه",
        saveSecBtn: "سرلیک ثبتول",
        typeLbl: "ډول",
        typeGr: "🎉 مبارکي / خوښي",
        typeCo: "🕊️ تسلیت او خواخوږي",
        dateLbl: "نېټه",
        imgLbl: "انځور (د نوي انځور سره واټرمارک اتومات زیاتېږي)",
        titleLbl: "لنډ سرلیک",
        msgLbl: "پیغام",
        saveEdit: "💾 بدلونونه ثبتول",
        saveNew: "+ مبارکي / تسلیت خپرول",
        cancelBtn: "لغوه / نوی",
        listHead: "خپاره شوي مناسبتونه (تازه لومړی)",
        colImg: "انځور"
      },
      so: {
        head: "Ku dar / wax ka beddel hambalyo ama tacsi",
        secTitleLbl: "Cinwaanka qaybta bogga hore (la beddeli karo)",
        defaultSecTitle: "💐 Hambalyo & Tacsi",
        saveSecBtn: "Kaydi cinwaanka",
        typeLbl: "Nooca",
        typeGr: "🎉 Hambalyo / Farxad",
        typeCo: "🕊️ Tacsi",
        dateLbl: "Taariikhda",
        imgLbl: "Sawirka kaarka (calaamadda NKS si toos ah ayaa loogu daraa)",
        titleLbl: "Cinwaan kooban",
        msgLbl: "Fariinta",
        saveEdit: "💾 Kaydi isbeddelka",
        saveNew: "+ Daabac hambalyo / tacsi",
        cancelBtn: "Jooji / Cusub",
        listHead: "Hambalyada & tacsida la daabacay (kuwa ugu dambeeya)",
        colImg: "Sawir"
      },
      tr: {
        head: "Tebrik veya Taziye Ekle / Düzenle (haberlerden bağımsız)",
        secTitleLbl: "Ana Sayfa Bölüm Başlığı (düzenlenebilir)",
        defaultSecTitle: "💐 Tebrikler & Taziye",
        saveSecBtn: "Başlığı Kaydet",
        typeLbl: "Tür",
        typeGr: "🎉 Tebrik / Mutlu Gün",
        typeCo: "🕊️ Taziye",
        dateLbl: "Tarih",
        imgLbl: "Görsel Kartı (yeni yükleme otomatik filigran ekler)",
        titleLbl: "Kısa Başlık",
        msgLbl: "Mesaj",
        saveEdit: "💾 Değişikliği Kaydet",
        saveNew: "+ Tebrik / Taziye Yayınla",
        cancelBtn: "İptal / Yeni",
        listHead: "Yayınlanan Tebrik & Taziyeler (en yeni üstte)",
        colImg: "Görsel"
      },
      ku: {
        head: "Pîrozbahî an Sersaxî Zêde bike / Biguherîne",
        secTitleLbl: "Sernavê beşê li serûpelê (dikare were guhertin)",
        defaultSecTitle: "💐 Pîrozbahî & Sersaxî",
        saveSecBtn: "Sernavî Tomar bike",
        typeLbl: "Cure",
        typeGr: "🎉 Pîrozbahî",
        typeCo: "🕊️ Sersaxî",
        dateLbl: "Dîrok",
        imgLbl: "Wêneyê kartê (nîşana NKS bi xweber tê zêdekirin)",
        titleLbl: "Sernavê kurt",
        msgLbl: "Peyam",
        saveEdit: "💾 Guhertinê Tomar bike",
        saveNew: "+ Pîrozbahî / Sersaxî Biweşîne",
        cancelBtn: "Betal bike / Nû",
        listHead: "Pîrozbahî & Sersaxiyên Weşandî (yên herî nû pêşî)",
        colImg: "Wêne"
      }
    };
    const G = GR_ADM_I18N[lang] || GR_ADM_I18N.nb;
    const L = {
      ...G,
      saveBtn: editG ? G.saveEdit : G.saveNew
    };

    const superGrVis = hasPermission("adm-display");
    const rows = STORE.greetings.slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).map(g => `
      <tr style="${g.visible === false ? "opacity:0.55;background:#f8fafc;" : ""}">
        ${superGrVis ? `<td style="text-align:center;"><input type="checkbox" class="adm-vis-chk adm-vis-gr-chk" data-id="${g.id}" ${g.visible !== false ? "checked" : ""} title="👁️" /></td>` : ""}
        <td><img src="${escapeHtml(safeMediaUrl(g.image, "images/greeting-eid.jpg"))}" style="width:68px;height:44px;object-fit:cover;border-radius:6px;" /></td>
        <td>${g.type === "condolence" ? "🕊️" : "🎉"}</td>
        <td style="white-space:normal;min-width:190px;"><strong>${escapeHtml(pickLang(g.title, lang))}</strong><br/><small style="color:var(--ink-muted);">${escapeHtml(pickLang(g.message, lang))}</small></td>
        <td>${escapeHtml(g.date || "")}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-gr" data-id="${g.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-gr" data-id="${g.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const curType = editG ? (editG.type || "greeting") : "greeting";
    const curDate = editG ? (editG.date || getHarstadTodayISO()) : getHarstadTodayISO();
    const curTitle = editG ? ((editG.title && editG.title[lang]) || pickLang(editG.title, lang)) : "";
    const curMsg = editG ? ((editG.message && editG.message[lang]) || pickLang(editG.message, lang)) : "";

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(L.head)}${editG ? ` — ✏️ ${escapeHtml(pickLang(editG.title, lang))}` : ""}</h4>
      <div class="form-group" style="margin-top:8px;width:100%;max-width:460px;">
        <label>${escapeHtml(L.secTitleLbl)}</label>
        <div style="display:flex;gap:8px;">
          <input type="text" id="adm-gr-section-title" class="form-control" value="${escapeHtml((STORE.settings && STORE.settings.greetingsTitle && STORE.settings.greetingsTitle[lang]) || L.defaultSecTitle)}" />
          <button type="button" class="btn btn-gold btn-sm" id="adm-gr-save-sec-title">${escapeHtml(L.saveSecBtn)}</button>
        </div>
      </div>
        ${editG ? `<button type="button" class="btn btn-outline btn-sm" id="adm-gr-cancel">${escapeHtml(L.cancelBtn)}</button>` : ""}
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(L.typeLbl)}</label>
          <select id="adm-gr-type" class="form-control">
            <option value="greeting" ${curType === "greeting" ? "selected" : ""}>${escapeHtml(L.typeGr)}</option>
            <option value="condolence" ${curType === "condolence" ? "selected" : ""}>${escapeHtml(L.typeCo)}</option>
          </select>
        </div>
        <div class="form-group">
          <label>${escapeHtml(L.dateLbl)}</label>
          <input type="date" id="adm-gr-date" class="form-control" value="${escapeHtml(curDate)}" />
        </div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.imgLbl)}</label>
        <input type="file" id="adm-gr-file" accept="image/*" class="form-control" />
        <div id="adm-gr-preview" style="margin-top:6px;"></div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.titleLbl)} (${lang.toUpperCase()})</label>
        <input type="text" id="adm-gr-title" class="form-control" value="${escapeHtml(curTitle)}" />
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.msgLbl)} (${lang.toUpperCase()})</label>
        <textarea rows="2" id="adm-gr-msg" class="form-control">${escapeHtml(curMsg)}</textarea>
      </div>
      <div id="adm-gr-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-primary" id="adm-gr-save">${escapeHtml(L.saveBtn)}</button>

      <h4 style="margin:18px 0 10px;color:var(--andalus-deep);">${escapeHtml(L.listHead)} (${STORE.greetings.length})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr>${superGrVis ? "<th>👁️</th>" : ""}<th>${escapeHtml(L.colImg)}</th><th>${escapeHtml(L.typeLbl)}</th><th>${escapeHtml(L.titleLbl)}</th><th>${escapeHtml(L.dateLbl)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    function renderGrPreview() {
      const wrap = document.getElementById("adm-gr-preview");
      if (!wrap) return;
      wrap.innerHTML = draftGreetingImg
        ? `<div style="display:flex;align-items:center;gap:8px;"><img src="${escapeHtml(safeMediaUrl(draftGreetingImg, "images/greeting-eid.jpg"))}" style="width:150px;height:94px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-gr-clear-img" class="btn btn-danger btn-sm">&times;</button></div>`
        : "";
      const clr = document.getElementById("adm-gr-clear-img");
      if (clr) clr.addEventListener("click", () => {
        draftGreetingImg = "";
        draftGreetingImgTouched = true;
        renderGrPreview();
      });
    }
    renderGrPreview();

    const saveSecBtn = document.getElementById("adm-gr-save-sec-title");
    if (saveSecBtn) saveSecBtn.addEventListener("click", async () => {
      const val = (document.getElementById("adm-gr-section-title").value || "").trim();
      if (!val) return;
      STORE.settings = STORE.settings || {};
      const tr = await autoTranslateToAllLangs(val, lang);
      STORE.settings.greetingsTitle = { ...(STORE.settings.greetingsTitle || {}), ...tr, [lang]: val };
      saveStore(false, ["settings"]);
      const st = document.getElementById("adm-gr-status");
      if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
    });

        const cancelBtn = document.getElementById("adm-gr-cancel");
    if (cancelBtn) cancelBtn.addEventListener("click", () => {
      editingGreetingId = null;
      draftGreetingImg = "";
      draftGreetingImgTouched = false;
      renderAdmGreetings();
    });

    document.getElementById("adm-gr-file").addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], (d) => {
        draftGreetingImg = d;
        draftGreetingImgTouched = true;
        renderGrPreview();
      });
    });

    document.getElementById("adm-gr-save").addEventListener("click", async () => {
      const titleTxt = document.getElementById("adm-gr-title").value.trim();
      const msgTxt = document.getElementById("adm-gr-msg").value.trim();
      if (!titleTxt && !msgTxt) return;
      const gType = document.getElementById("adm-gr-type").value;
      const gDate = document.getElementById("adm-gr-date").value || getHarstadTodayISO();
      const existing = editingGreetingId ? STORE.greetings.find(g => g.id === editingGreetingId) : null;

      resetTranslateReport();
      const stPre = document.getElementById("adm-gr-status");
      if (stPre) { stPre.className = "alert-box alert-info"; stPre.style.display = "block"; stPre.textContent = tAdm("translating"); }
      const [trTitle, trMsg] = await Promise.all([
        autoTranslateToAllLangs(titleTxt || msgTxt, lang),
        autoTranslateToAllLangs(msgTxt || titleTxt, lang)
      ]);
      const grWarn = formatTranslateWarning(lang);

      const titleObj = existing && existing.title ? { ...existing.title, ...trTitle, [lang]: titleTxt || trTitle[lang] } : trTitle;
      const msgObj = existing && existing.message ? { ...existing.message, ...trMsg, [lang]: msgTxt || trMsg[lang] } : trMsg;
      const fallbackImg = gType === "condolence" ? DEFAULT_GREETINGS[2].image : DEFAULT_GREETINGS[0].image;
      const chosenImg = draftGreetingImg || (draftGreetingImgTouched ? fallbackImg : ((existing && existing.image) || fallbackImg));
      const isCleanImg = draftGreetingImgTouched ? true : (existing ? !!existing.cleanWatermark : true);

      if (existing) {
        const idx = STORE.greetings.findIndex(g => g.id === existing.id);
        if (idx >= 0) {
          STORE.greetings[idx] = { ...existing, type: gType, date: gDate, image: chosenImg, cleanWatermark: isCleanImg, title: titleObj, message: msgObj };
        }
      } else {
        STORE.greetings.unshift({
          id: "gr_" + Date.now(),
          type: gType,
          date: gDate,
          image: chosenImg,
          cleanWatermark: isCleanImg,
          title: titleObj,
          message: msgObj
        });
      }

      editingGreetingId = null;
      draftGreetingImg = "";
      draftGreetingImgTouched = false;
      saveStore(false, ["greetings"]);
      renderAdmGreetings();
      const st = document.getElementById("adm-gr-status");
      if (st) {
        st.className = grWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = grWarn || ("✅ " + tAdm("savedOk"));
      }
    });

    box.querySelectorAll(".adm-vis-gr-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.greetings || []).find(g => g.id === chk.dataset.id);
      if (it) {
        it.visible = chk.checked;
        logAdminAction("greeting_vis", it.id);
        saveStore(false, ["greetings"]);
        notifyQuickSaved();
        const tr = chk.closest("tr");
        if (tr) { tr.style.opacity = chk.checked ? "" : "0.55"; tr.style.background = chk.checked ? "" : "#f8fafc"; }
        renderAdmDisplay();
      }
    }));

    box.querySelectorAll(".adm-edit-gr").forEach(b => b.addEventListener("click", () => {
      editingGreetingId = b.dataset.id;
      draftGreetingImg = "";
      draftGreetingImgTouched = false;
      renderAdmGreetings();
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-del-gr").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.greetings || []).findIndex(g => g && g.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.greetings[origIdx] : null;
      if (editingGreetingId === b.dataset.id) {
        editingGreetingId = null;
        draftGreetingImg = "";
        draftGreetingImgTouched = false;
      }
      STORE.greetings = (STORE.greetings || []).filter(g => g.id !== b.dataset.id);
      saveStore(false, ["greetings"]);
      renderAdmGreetings();
      if (removed) {
        registerAdminUndo(pickLang(removed.title, lang) || removed.id, () => {
          STORE.greetings = STORE.greetings || [];
          STORE.greetings.splice(Math.min(origIdx, STORE.greetings.length), 0, removed);
          saveStore(false, ["greetings"]); renderAdmGreetings();
        });
      }
    }));
  }

  // ---- TAB: GLOBAL & GRANULAR DISPLAY CONTROL CENTER (with explicit Confirm & Save + Snapshot Restore) ----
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
        holCatNo: "🇳🇴 Alle offentlige helligdager (Norge)", holCatSch: "🏫 Hele skoleruta & skoleferier", holCatIsl: "🌙 Alle islamske høytider & merkedager",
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
        holCatNo: "🇳🇴 All Norwegian Public Holidays", holCatSch: "🏫 All School Calendar Dates", holCatIsl: "🌙 All Islamic Eids & Occasions",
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
        holCatNo: "🇳🇴 جميع العطلات الرسمية في النرويج", holCatSch: "🏫 جميع تواريخ الدراسة والعطل المدرسية", holCatIsl: "🌙 جميع الأعياد والمناسبات الإسلامية",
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
        holCatNo: "🇳🇴 تمام سرکاری تعطیلات", holCatSch: "🏫 تمام اسکول تعطیلات", holCatIsl: "🌙 تمام اسلامی عیدیں",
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
        holCatNo: "🇳🇴 همه رخصتی‌های رسمی ناروی", holCatSch: "🏫 همه رخصتی‌های مکاتب", holCatIsl: "🌙 همه اعیاد اسلامی",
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
        holCatNo: "🇳🇴 ټولې رسمي رخصتۍ", holCatSch: "🏫 د ښوونځیو رخصتۍ", holCatIsl: "🌙 ټول اسلامي اخترونه",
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
        holCatNo: "🇳🇴 Fasaxyada Norway", holCatSch: "🏫 Jadwalka Dugsiga", holCatIsl: "🌙 Ciidaha Islaamka",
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
        holCatNo: "🇳🇴 Norveç Resmi Tatilleri", holCatSch: "🏫 Okul Takvimi", holCatIsl: "🌙 Dini Bayramlar",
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
        holCatNo: "🇳🇴 Betlaneyên Norwêcê", holCatSch: "🏫 Salnameya Dibistanê", holCatIsl: "🌙 Cejnên Îslamî",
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
        <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;">${labelHtml}</span>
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
      ["installApp", ext9("installAppDisp", lang)]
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
    const prElDefs = [
      ["prayerClock", L.prClock], ["prayerHolidayBar", L.prHolBar],
      ["prayerWeather", L.prWeather], ["prayerAdhan", ext9("prAdhan", lang)], ["prayerMonthlyBtn", L.prMonthly]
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
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(L.head)}</h4>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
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
      <div id="adm-disp-status" class="alert-box alert-${escapeHtml(_displayLastSavedType)}" style="display:${_displayLastSavedMsg ? "block" : "none"};margin-bottom:10px;font-weight:700;">${escapeHtml(_displayLastSavedMsg)}</div>

      <div class="alert-box alert-info" style="font-size:0.84rem;margin-bottom:12px;">${escapeHtml(L.intro)}</div>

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
          <div style="margin-top:12px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">⛽ ${escapeHtml(ext9("fuelStSub", lang))}</div>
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
          ${pill('data-v-holcat="norway"', vis.holidays.norway !== false, escapeHtml(L.holCatNo))}
          ${pill('data-v-holcat="school"', vis.holidays.school !== false, escapeHtml(L.holCatSch))}
          ${pill('data-v-holcat="islamic"', vis.holidays.islamic !== false, escapeHtml(L.holCatIsl))}
        </div>
        ${holCatalog.length ? `
          <div style="margin-top:12px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.holItemsSub)}</div>
          <div class="vis-check-grid">
            ${holCatalog.map(h => {
              const icon = h.kind === "norway" ? "🇳🇴" : (h.kind === "school" ? "🏫" : (h.kind === "eid" ? "🕌" : "🌙"));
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
          ${allNews.map(n => pill(`data-v-news="${escapeHtml(n.id)}"`, n.visible !== false, `📰 ${escapeHtml(pickLang(n.title, lang))} <small style="opacity:0.7;">(${escapeHtml(n.date || "")})</small>`)).join("")}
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
        <div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.hgTabsSub)}</div>
        <div class="vis-check-grid">
          ${hgTabDefs.map(([k, lbl]) => pill(`data-v-hgtab="${k}"`, vis.harstadTabs[k] !== false, escapeHtml(lbl))).join("")}
          ${allHalal.map(h => pill(`data-v-hl="${escapeHtml(h.id)}"`, h.visible !== false, `🥩 ${escapeHtml(h.name)}`)).join("")}
        </div>
        <div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">🕌 ${escapeHtml(tMain("ddMosque"))}:</div>
        <div class="vis-check-grid">
          ${pill('data-v-mqtab="current"', vis.mosqueTabs.current !== false, "🕌 " + escapeHtml(({nb:"Dagens moské & Qibla",en:"Current Mosque & Qibla",ar:"الوضع الحالي والقبلة",so:"Masjidka Hadda & Qibla",tr:"Mevcut Cami & Kıble",ku:"Mizgefta Niha & Qible",ur:"موجودہ مسجد اور قبلہ",fa:"وضعیت فعلی و قبله",ps:"اوسنی جومات او قبله"})[lang] || "Current Mosque & Qibla"))}
          ${pill('data-v-mqtab="vision"', vis.mosqueTabs.vision !== false, "🏗️ " + escapeHtml(({nb:"Fremtidsvisjon & plantegninger",en:"Renovation Vision & Plans",ar:"رؤية التطوير والمخططات",so:"Aragtida & Naqshadaha",tr:"Yenileme Vizyonu & Planlar",ku:"Dîtina Paşerojê & Plan",ur:"مرمت کا وژن اور نقشے",fa:"چشم‌انداز و نقشه‌ها",ps:"راتلونکی لید او نقشې"})[lang] || "Renovation Vision & Plans"))}
          ${pill('data-v-mqtab="plan"', vis.mosqueTabs.plan !== false, "📋 " + escapeHtml(({nb:"Gjennomføringsplan & faser",en:"Execution Plan & Phases",ar:"خطة التنفيذ والمراحل",so:"Qorshaha Fulinta & Marxaladaha",tr:"Uygulama Planı & Aşamalar",ku:"Plana Pêkanînê & Qonax",ur:"عملدرآمد کا منصوبہ اور مراحل",fa:"پلان اجرایی و مراحل",ps:"د پلي کولو پلان او مرحلې"})[lang] || "Execution Plan & Phases"))}
        </div>
        <div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.wkStoresSub)}</div>
        <div class="vis-check-grid">
          ${pill('data-v-sec="dealsWeekly"', vis.dealsWeekly !== false, escapeHtml(L.wkDealsGlobal))}
          ${allWkStores.map(w => pill(`data-v-wkstore="${escapeHtml(w.id)}"`, !hiddenWkSet.has(w.id), `${w.icon} ${escapeHtml(w.name)}`)).join("")}
        </div>
                ${allDeals.length ? `<div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.dealsSub)}</div><div class="vis-check-grid">${allDeals.map(d => pill(`data-v-deal="${escapeHtml(d.id)}"`, d.visible !== false && d.active !== false, `🏷️ ${escapeHtml(d.storeName || "")} — ${escapeHtml(pickLang(d.title, lang))}`)).join("")}</div>` : ""}
      `)}

      ${grp("galleryBoard", L.gGalleryBoard, `${gbOn} / ${gbTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="galleryBoard" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="galleryBoard" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid" style="margin-bottom:6px;">
          ${pill('data-v-sec="autoGalleryNews"', vis.autoGalleryNews !== false, escapeHtml(L.autoGalNews))}
        </div>
        ${allPh.length ? `<div style="margin-top:8px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.photosSub)}</div><div class="vis-check-grid">${allPh.map(p => pill(`data-v-ph="${escapeHtml(p.id)}"`, p.visible !== false, `🖼️ ${escapeHtml(pickLang(p.caption, lang))}`)).join("")}</div>` : ""}
        ${allVd.length ? `<div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.videosSub)}</div><div class="vis-check-grid">${allVd.map(v => pill(`data-v-vd="${escapeHtml(v.id)}"`, v.visible !== false, `🎬 ${escapeHtml(pickLang(v.title, lang))}`)).join("")}</div>` : ""}
        ${allBd.length ? (() => {
          const dispReg = allBd.filter(b => b && !isDeputyBoardMember(b));
          const dispDep = allBd.filter(b => b && isDeputyBoardMember(b));
          return `
            ${dispReg.length ? `<div class="nks-heading-ico" style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--andalus-deep);"><img src="images/icon-member.png?v=11.15" class="board-badge-ico" alt="" width="16" height="16" /><span>${escapeHtml(ext9("bmRegHead", lang))} (${dispReg.length})</span></div><div class="vis-check-grid">${dispReg.map(b => pill(`data-v-bd="${escapeHtml(b.id)}"`, b.visible !== false, `${escapeHtml(pickLang(b.name, lang))}`)).join("")}</div>` : ""}
            ${dispDep.length ? `<div class="nks-heading-ico" style="margin-top:10px;font-size:0.8rem;font-weight:800;color:#0f4c5c;"><img src="images/icon-dsb-shield.png?v=11.15" class="board-badge-ico" alt="" width="16" height="16" /><span>${escapeHtml(ext9("bmDepHead", lang))} (${dispDep.length})</span></div><div class="vis-check-grid">${dispDep.map(b => pill(`data-v-bd="${escapeHtml(b.id)}"`, b.visible !== false, `${escapeHtml(pickLang(b.name, lang))}`)).join("")}</div>` : ""}
          `;
        })() : ""}
        ${allAa.length ? `<div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(ext9("annArchSub", lang))}</div><div class="vis-check-grid">${allAa.map(a => pill(`data-v-aa="${escapeHtml(a.id)}"`, a.visible !== false, `📂 ${escapeHtml(a.year || "")} — ${escapeHtml(pickLang(a.title, lang))}`)).join("")}</div>` : ""}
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
      renderAdmDisplay();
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
      renderAdmDisplay();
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
        if (chk.dataset.vSec) vis[chk.dataset.vSec] = on;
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
        <label style="display:flex;align-items:center;gap:8px;padding:9px 11px;border:1.5px solid ${checked ? "var(--andalus-royal)" : "var(--border)"};border-radius:10px;background:${checked ? "#eff6ff" : "#fff"};cursor:pointer;font-size:0.86rem;font-weight:700;color:var(--andalus-deep);transition:all 0.15s;">
          <input type="checkbox" class="adm-usr-perm" value="${p.key}" ${checked} style="width:17px;height:17px;accent-color:var(--andalus-royal);flex-shrink:0;" />
          <span style="display:inline-flex;align-items:center;gap:6px;">${renderPermIconHtml(p)} ${escapeHtml(pickLang(p.labels, lang))}</span>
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
        superProtectedPw: "Firebase-passord (abedsh1977@gmail.com)",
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
        superProtectedPw: "Firebase Password (abedsh1977@gmail.com)",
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
        superProtectedPw: "كلمة مرور Firebase (abedsh1977@gmail.com)",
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
        superProtectedPw: "Furaha Firebase (abedsh1977@gmail.com)",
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
        superProtectedPw: "Firebase Şifresi (abedsh1977@gmail.com)",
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
        superProtectedPw: "Şîfreya Firebase (abedsh1977@gmail.com)",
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
        superProtectedPw: "Firebase پاس ورڈ (abedsh1977@gmail.com)",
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
        superProtectedPw: "رمز عبور Firebase (abedsh1977@gmail.com)",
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
        superProtectedPw: "د Firebase پټنوم (abedsh1977@gmail.com)",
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
        return `<span style="display:inline-block;background:#eef4fb;color:#0b2239;border:1px solid #cbd7e6;border-radius:99px;padding:2px 8px;font-size:0.74rem;font-weight:700;margin:2px;">${renderPermIconHtml(def)} ${escapeHtml(pickLang(def.labels, lang))}</span>`;
      }).join("");
      const hasVaultPw = Boolean(isFbSuperLogged && u.vaultPw);
      const userRealMail = isRealEmail(u.authEmail) ? u.authEmail : (isRealEmail(u.username) ? u.username : "");
      return `
        <tr style="${editingAdminUserId === u.id || resettingAdminUserId === u.id ? "background:#fef9c3;" : ""}">
          <td>
            <strong dir="ltr" style="display:inline-block;">${escapeHtml(u.username)}</strong>
            ${u.firebaseUid ? `<span style="display:inline-block;margin-inline-start:5px;padding:1px 6px;border-radius:99px;background:#dcfce7;color:#065f46;font-size:0.68rem;font-weight:800;">☁️ Firebase</span>` : ""}
            ${u.displayName && u.displayName !== u.username ? `<br/><small style="color:var(--ink-muted);">${escapeHtml(u.displayName)}</small>` : ""}
          </td>
          <td style="white-space:nowrap;">
            ${hasVaultPw ? `
              <div class="adm-pw-cell">
                <code class="adm-pw-val" data-pw-id="${escapeHtml(u.id)}" data-pw-shown="0" dir="ltr">••••••••</code>
                <button type="button" class="btn btn-outline btn-sm adm-pw-toggle" data-id="${escapeHtml(u.id)}" title="👁️" style="padding:2px 6px;">👁️</button>
                <button type="button" class="btn btn-outline btn-sm adm-pw-copy" data-id="${escapeHtml(u.id)}" title="${escapeHtml(PW.btnCopy)}" style="padding:2px 6px;">${escapeHtml(PW.btnCopy)}</button>
              </div>
            ` : `<small style="color:var(--ink-muted);display:block;margin-bottom:4px;">${escapeHtml(PW.notStored)}</small>`}
            <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
              <button type="button" class="btn btn-gold btn-sm adm-reset-pw-open" data-id="${escapeHtml(u.id)}" style="padding:2px 8px;font-size:0.74rem;">${escapeHtml(PW.btnReset)}</button>
              ${userRealMail ? `<button type="button" class="btn btn-outline btn-sm adm-send-pw-mail" data-email="${escapeHtml(userRealMail)}" style="padding:2px 7px;font-size:0.74rem;">${escapeHtml(PW.btnSendMail)}</button>` : ""}
            </div>
          </td>
          <td style="white-space:normal;min-width:210px;">${badges || "—"}</td>
          <td>${u.active !== false ? "✅" : "⏸️"}</td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm adm-edit-usr" data-id="${u.id}">${escapeHtml(tMain("btnEdit"))}</button>
            <button type="button" class="btn btn-outline btn-sm adm-tog-usr" data-id="${u.id}">${u.active !== false ? "⏸️" : "▶️"}</button>
            <button type="button" class="btn btn-danger btn-sm adm-del-usr" data-id="${u.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>`;
    }).join("");

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">👤 ${escapeHtml(L.head)}</h4>
        ${editU ? `<button type="button" class="btn btn-outline btn-sm" id="adm-usr-cancel">${escapeHtml(L.btnCancel)}</button>` : ""}
      </div>

      <div class="alert-box alert-info" style="font-size:0.85rem;margin-bottom:14px;">
        🛡️ ${escapeHtml(L.superNote)}
      </div>

      <div style="border:1.5px solid ${editU ? "var(--gold)" : "#cbd7e6"};border-radius:12px;padding:14px;background:${editU ? "#fdfaf3" : "#f8fbff"};margin-bottom:18px;">
        <h5 style="margin:0 0 12px;color:var(--andalus-deep);font-size:0.96rem;">${escapeHtml(editU ? L.formEdit : L.formNew)}</h5>

        <div class="form-grid-2">
          <div class="form-group">
            <label for="adm-usr-name">${escapeHtml(L.lblUser)}</label>
            <input type="text" id="adm-usr-name" class="form-control" dir="ltr" style="direction:ltr;text-align:left;" placeholder="${escapeHtml(L.phUser)}" value="${editU ? escapeHtml(editU.username) : ""}" autocomplete="off" />
          </div>
          <div class="form-group">
            <label for="adm-usr-display">${escapeHtml(L.lblDisplay)}</label>
            <input type="text" id="adm-usr-display" class="form-control" placeholder="${escapeHtml(L.phDisplay)}" value="${editU ? escapeHtml(editU.displayName || "") : ""}" />
          </div>
          <div class="form-group">
            <label for="adm-usr-pass">${escapeHtml(editU ? L.lblPassEdit : L.lblPass)}</label>
            <div style="display:flex;gap:6px;">
              <input type="password" id="adm-usr-pass" class="form-control" dir="ltr" style="direction:ltr;text-align:left;" placeholder="${escapeHtml(L.phPass)}" autocomplete="new-password" />
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-pass-gen" title="${escapeHtml(PW.btnGen)}">🎲</button>
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-pass-vis" title="👁️">👁️</button>
            </div>
          </div>
          <div class="form-group" style="display:flex;align-items:center;padding-top:18px;">
            <label style="display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:0.88rem;cursor:pointer;color:var(--andalus-deep);">
              <input type="checkbox" id="adm-usr-active" ${(!editU || editU.active !== false) ? "checked" : ""} style="width:17px;height:17px;" />
              <span>${escapeHtml(L.lblActive)}</span>
            </label>
          </div>
        </div>

        <div style="margin-top:8px;padding-top:12px;border-top:1px dashed var(--border);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <strong style="font-size:0.9rem;color:var(--andalus-deep);">🔐 ${escapeHtml(L.permHead)}</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-sel-all">${escapeHtml(L.btnAll)}</button>
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-sel-none">${escapeHtml(L.btnNone)}</button>
            </div>
          </div>

          <div style="font-size:0.8rem;font-weight:800;color:var(--ink-muted);margin-bottom:6px;">${escapeHtml(L.permTabsSub)}</div>
          <div class="form-grid-2" style="gap:8px;margin-bottom:12px;">
            ${tabPermsHtml}
          </div>

          <div style="font-size:0.8rem;font-weight:800;color:var(--ink-muted);margin-bottom:6px;">${escapeHtml(L.permToolsSub)}</div>
          <div class="form-grid-2" style="gap:8px;margin-bottom:12px;">
            ${toolPermsHtml}
          </div>
        </div>

        <div id="adm-usr-err" class="alert-box alert-error" style="display:none;margin-bottom:10px;"></div>
        <div id="adm-usr-status" class="alert-box alert-success" style="display:none;margin-bottom:10px;"></div>
        <button type="button" class="btn btn-primary" id="adm-usr-save">${escapeHtml(editU ? L.btnSaveEdit : L.btnSaveNew)}</button>
      </div>

      ${resetU ? `
        <div id="adm-usr-reset-card" class="adm-pw-reset-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <strong style="color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(PW.resetHead)} <span dir="ltr">${escapeHtml(resetU.username)}</span></strong>
            <button type="button" class="btn btn-outline btn-sm" id="adm-rst-cancel">${escapeHtml(L.btnCancel)}</button>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label for="adm-rst-new-pw">${escapeHtml(PW.lblNewPw)}</label>
              <div style="display:flex;gap:6px;">
                <input type="text" id="adm-rst-new-pw" class="form-control" dir="ltr" style="direction:ltr;text-align:left;" autocomplete="new-password" placeholder="Min 8 chars (A-z + 0-9)" />
                <button type="button" class="btn btn-outline btn-sm" id="adm-rst-gen">${escapeHtml(PW.btnGen)}</button>
              </div>
            </div>
            <div class="form-group">
              <label for="adm-rst-old-pw">${escapeHtml(PW.lblOldPw)}</label>
              <input type="password" id="adm-rst-old-pw" class="form-control" dir="ltr" style="direction:ltr;text-align:left;" value="${isFbSuperLogged && resetU.vaultPw ? escapeHtml(resetU.vaultPw) : ""}" autocomplete="off" />
            </div>
          </div>
          <div id="adm-rst-msg" class="alert-box" style="display:none;margin-bottom:10px;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="adm-rst-apply">${escapeHtml(PW.btnApplyReset)}</button>
            ${(isRealEmail(resetU.authEmail) || isRealEmail(resetU.username)) ? `<button type="button" class="btn btn-gold btn-sm adm-send-pw-mail" data-email="${escapeHtml(isRealEmail(resetU.authEmail) ? resetU.authEmail : resetU.username)}">${escapeHtml(PW.btnSendMail)}</button>` : ""}
          </div>
        </div>
      ` : ""}

      <div id="adm-usr-pw-feedback" class="alert-box" style="display:none;margin-bottom:10px;"></div>
      <div style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${escapeHtml(PW.vaultNote)}</div>
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(L.listHead)} (${users.length + 1})</h4>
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
            <tr style="background:#fdf8ec;">
              <td>
                <strong dir="ltr">admin</strong>
                <br/><small dir="ltr" style="color:var(--ink-muted);">abedsh1977@gmail.com</small>
              </td>
              <td style="white-space:nowrap;">
                <code dir="ltr" style="font-weight:800;margin-inline-end:6px;">••••••••</code>
                <button type="button" class="btn btn-outline btn-sm adm-send-pw-mail" data-email="abedsh1977@gmail.com" style="padding:2px 8px;font-size:0.74rem;">${escapeHtml(PW.btnSendMail)}</button>
              </td>
              <td style="white-space:normal;"><span style="display:inline-block;background:#fef3c7;color:#92400e;border:1px solid #f59e0b;border-radius:99px;padding:3px 10px;font-size:0.78rem;font-weight:800;">${escapeHtml(L.superBadge)}</span></td>
              <td>✅</td>
              <td><small style="color:var(--ink-muted);font-weight:700;">🔒 ${escapeHtml(L.protectedTxt)}</small></td>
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

    const visBtn = document.getElementById("adm-usr-pass-vis");
    if (visBtn) visBtn.addEventListener("click", () => {
      const inp = document.getElementById("adm-usr-pass");
      if (inp) inp.type = inp.type === "password" ? "text" : "password";
    });
    const genBtn = document.getElementById("adm-usr-pass-gen");
    if (genBtn) genBtn.addEventListener("click", () => {
      const inp = document.getElementById("adm-usr-pass");
      if (inp) {
        inp.value = generateStrongAdminPassword();
        inp.type = "text";
      }
    });

    // Per-row masked password toggle & copy (Super-Admin private vault only)
    box.querySelectorAll(".adm-pw-toggle").forEach(btn => btn.addEventListener("click", () => {
      const uid = btn.dataset.id;
      const uObj = getAdminUsers().find(x => x && x.id === uid);
      const codeEl = box.querySelector(`.adm-pw-val[data-pw-id="${uid}"]`);
      if (!uObj || !uObj.vaultPw || !codeEl) return;
      const shown = codeEl.dataset.pwShown === "1";
      codeEl.textContent = shown ? "••••••••" : uObj.vaultPw;
      codeEl.dataset.pwShown = shown ? "0" : "1";
      btn.textContent = shown ? "👁️" : "🙈";
    }));

    box.querySelectorAll(".adm-pw-copy").forEach(btn => btn.addEventListener("click", () => {
      const uObj = getAdminUsers().find(x => x && x.id === btn.dataset.id);
      if (!uObj || !uObj.vaultPw) return;
      try { navigator.clipboard.writeText(uObj.vaultPw); } catch {}
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(PW.copied, "success", 2800);
    }));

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
              vaultPw: newPw,
              updatedAt: getHarstadTodayISO()
            };
          }
          setAdminUsers(nextList);
          logAdminAction("user_pw_reset", `${resetU.username} (${fbUpdated ? "Firebase+Local" : "Local"})`);
          saveStore(true);
          if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.saveAdminRegistryPrivate === "function") {
            await window.NKS_FIREBASE.saveAdminRegistryPrivate(nextList);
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
              oldPassword: editU.vaultPw || "",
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
              vaultPw: password ? password : (nextList[idx].vaultPw || ""),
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
            vaultPw: password,
            active,
            permissions: perms,
            createdAt: getHarstadTodayISO()
          });
        }

        setAdminUsers(nextList);
        logAdminAction("user_save", `${rawUsername} (${active ? "active" : "disabled"})`);
        saveStore(true);
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.saveAdminRegistryPrivate === "function") {
          await window.NKS_FIREBASE.saveAdminRegistryPrivate(nextList);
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
          await window.NKS_FIREBASE.saveAdminRegistryPrivate(nextList);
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
        await window.NKS_FIREBASE.saveAdminRegistryPrivate(nextList);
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
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(auditTitle)}</h4>
        ${auditList.length ? `<button type="button" class="btn btn-outline btn-sm" id="adm-clear-audit-log">${escapeHtml(clearLbl)}</button>` : ""}
      </div>
      ${auditList.length ? `
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr><th>🕒</th><th>👤</th><th>⚡</th><th>📝</th></tr></thead>
            <tbody>${auditList.map(ev => `<tr><td dir="ltr" style="white-space:nowrap;">${escapeHtml(ev.ts)}</td><td><strong>${escapeHtml(ev.user)}</strong></td><td><code>${escapeHtml(ev.action)}</code></td><td style="white-space:normal;">${escapeHtml(ev.detail)}</td></tr>`).join("")}</tbody>
          </table>
        </div>` : `<p style="font-size:0.84rem;color:var(--ink-muted);">${escapeHtml(emptyLog)}</p>`}`;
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
        <h4 style="margin:0 0 6px;color:var(--andalus-deep);">${escapeHtml(BK.head)}</h4>
        <p style="font-size:0.83rem;color:#475569;margin:0 0 12px;line-height:1.55;">${escapeHtml(BK.desc)}</p>
        <label style="display:flex;align-items:center;gap:8px;font-size:0.83rem;font-weight:700;margin-bottom:10px;cursor:pointer;">
          <input type="checkbox" id="adm-bk-inc-private" />
          <span>${escapeHtml(BK.incPriv)}</span>
        </label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
          <button type="button" class="btn btn-gold btn-sm" id="adm-bk-download">${escapeHtml(BK.dlBtn)}</button>
          ${snapMeta ? `<button type="button" class="btn btn-outline btn-sm" id="adm-bk-rollback">${escapeHtml(BK.snapBtn)} <small dir="ltr">(${escapeHtml(String(snapMeta.savedAt).slice(0, 16).replace("T", " "))})</small></button>` : ""}
        </div>
        <div class="form-group" style="margin-bottom:8px;">
          <label style="font-size:0.83rem;font-weight:800;">${escapeHtml(BK.upLbl)}</label>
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
        logAdminAction("backup_export", incPriv ? "full+private" : "public_data");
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
                  <div class="alert-box alert-warn" style="margin:8px 0;font-size:0.8rem;">🛡️ ${escapeHtml(BK.warnTxt)}</div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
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
              bkPrev.innerHTML = `<div class="alert-box alert-danger" style="font-size:0.82rem;">${escapeHtml(BK.badFile)}</div>`;
            }
          };
          r.readAsText(f, "utf-8");
        });
      }
    }
  }

  // =========================================================================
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
        markAdminDirty();
      }
    };
    admModal.addEventListener("input", onFormEdit);
    admModal.addEventListener("change", onFormEdit);
  })();

  window.__NKS_ADM_UI = {
    renderAdminPanel,
    renderAdminTab: renderSingleAdminTab,
    updatePerfChip: updateAdminPerfChip,
    jumpToTarget: jumpToAdminTarget,
    showConflictBanner: showAdminConflictBanner,
    renderAdminWorkspaceChrome,
    captureNewsDraftFromDom,
    hasUnsavedNewsDraft,
    hasUnsavedDisplayChanges: () => _displayPendingChanges > 0,
    resetDisplayPending: () => { _displayPendingChanges = 0; _displayLastSavedMsg = ""; },
    refreshUsersTab: () => { if (isSuperAdmin() && document.getElementById("adm-users")) renderAdmUsers(); },
    resetAdminUserEdit: () => { editingAdminUserId = null; resettingAdminUserId = null; }
  };
})();
