/* ==========================================================================
   NOR KULTURSENTER — LAZY ADMIN MODULE: GOVERNANCE & ARCHIVE (v11.16)
   Tabs: adm-settings, adm-display, adm-users (+Storage Meter/WebP), adm-pub-archive (admin ONLY)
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

  let editingBoardId = null;

  let editingCampaignId = null;
  let editingHalalId = null;
  let editingDealId = null;
  let editingEncId = null;
  let editingLeisureId = null;
  function renderAdmSettings() {
    if (typeof window.NKS_ENSURE_SEASONAL_CSS === "function") window.NKS_ENSURE_SEASONAL_CSS();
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
    const todayIsoDeals = new Date().toISOString().slice(0, 10);
    const DL_EXP_9 = {
      nb: { badge: "⚠️ Utløpt", btn: "🧹 Arkiver utløpte tilbud", none: "✅ Ingen utløpte aktive tilbud funnet.", done: "✅ Arkiverte {n} utløpte tilbud og synkroniserte med skyen." },
      en: { badge: "⚠️ Expired", btn: "🧹 Archive expired deals", none: "✅ No active expired deals found.", done: "✅ Archived {n} expired deal(s) and synced to cloud." },
      ar: { badge: "⚠️ منتهي", btn: "🧹 فحص وأرشفة العروض المنتهية", none: "✅ جميع العروض المفعّلة سارية حالياً.", done: "✅ تمت أرشفة {n} عرضاً منتهي الصلاحية ومزامنتها سحابياً." },
      so: { badge: "⚠️ Dhacay", btn: "🧹 Kaydi dalabyada dhacay", none: "✅ Ma jiraan dalabyo firfircoon oo dhacay.", done: "✅ Waxaa la kaydiyay {n} dalab oo dhacay." },
      tr: { badge: "⚠️ Süresi doldu", btn: "🧹 Süresi dolanları arşivle", none: "✅ Süresi dolmuş aktif fırsat yok.", done: "✅ {n} süresi dolmuş fırsat arşivlendi." },
      ku: { badge: "⚠️ Qediya", btn: "🧹 Pêşniyarên qediyayî arşîv bike", none: "✅ Tu pêşniyara çalak a qediyayî tune.", done: "✅ {n} pêşniyarên qediyayî hatin arşîvkirin." },
      ur: { badge: "⚠️ میعاد ختم", btn: "🧹 زائد المیعاد آفرز آرکائیو کریں", none: "✅ کوئی زائد المیعاد فعال آفر نہیں ملی۔", done: "✅ {n} زائد المیعاد آفرز آرکائیو کر دی گئیں۔" },
      fa: { badge: "⚠️ منقضی", btn: "🧹 بایگانی پیشنهادهای منقضی", none: "✅ هیچ پیشنهاد فعال منقضی یافت نشد.", done: "✅ {n} پیشنهاد منقضی بایگانی و همگام‌سازی شد." },
      ps: { badge: "⚠️ پای ته رسېدلی", btn: "🧹 پای ته رسېدلې آفرونه آرشیف کړئ", none: "✅ هېڅ فعال پای ته رسېدلی آفر ونه موندل شو.", done: "✅ {n} پای ته رسېدلې آفرونه آرشیف شول." }
    };
    const dlExpUi = DL_EXP_9[lang] || DL_EXP_9.nb;
    const expiredDealsCount = dealsList.filter(d => d && d.active !== false && typeof d.endDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d.endDate) && d.endDate < todayIsoDeals).length;
    const dealRows = dealsList.map(d => {
      const isExp = Boolean(d && d.active !== false && typeof d.endDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d.endDate) && d.endDate < todayIsoDeals);
      return `
      <tr style="${(d.visible === false || d.active === false) ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;min-width:170px;">
          ${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-dl-chk" data-id="${d.id}" ${d.visible !== false && d.active !== false ? "checked" : ""} title="${escapeHtml(tMain("visToggleTitle") || "")}" style="width:15px;height:15px;accent-color:#0f513d;vertical-align:middle;margin-inline-end:6px;cursor:pointer;" />` : ""}
          <strong>${escapeHtml(d.storeName || "")}</strong>${d.badge ? ` <span style="background:#0b2239;color:#f6dc9b;border-radius:99px;padding:1px 7px;font-size:0.72rem;font-weight:700;">${escapeHtml(d.badge)}</span>` : ""}${isExp ? ` <span style="background:#fef2f2;color:#991b1b;border:1px solid #fecaca;border-radius:99px;padding:1px 7px;font-size:0.7rem;font-weight:800;">${escapeHtml(dlExpUi.badge)}</span>` : ""}
          <br/><small style="color:var(--ink-muted);">${escapeHtml(pickLang(d.title, lang))}</small>
        </td>
        <td style="white-space:nowrap;">${escapeHtml(d.startDate || "—")} → ${escapeHtml(d.endDate || "—")}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-dl" data-id="${d.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-outline btn-sm adm-tog-dl" data-id="${d.id}">${d.active !== false ? "⏸️" : "▶️"}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-dl" data-id="${d.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `;
    }).join("");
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
    const _admIco3d = (k) => `<img src="images/icon-${k}.png?v=12.22" class="board-badge-ico" alt="" width="16" height="16" loading="lazy" />`;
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
    const _sgShow = (g) => (getAdmSettingsGroup() === "all" || getAdmSettingsGroup() === g) ? "" : ' style="display:none;"';

    box.innerHTML = `
      <div class="adm-set-nav-bar" role="navigation" aria-label="Settings Sections">
        <div class="adm-set-nav-pills">
          <button type="button" class="filter-pill ${getAdmSettingsGroup() === "all" ? "active" : ""}" data-set-filter="all">${escapeHtml(SN.all)}</button>
          <button type="button" class="filter-pill ${getAdmSettingsGroup() === "finance" ? "active" : ""}" data-set-filter="finance">${escapeHtml(SN.fin)}</button>
          <button type="button" class="filter-pill ${getAdmSettingsGroup() === "services" ? "active" : ""}" data-set-filter="services">${escapeHtml(SN.svc)}</button>
          <button type="button" class="filter-pill ${getAdmSettingsGroup() === "core" ? "active" : ""}" data-set-filter="core">${escapeHtml(SN.core)}</button>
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

      ${(() => {
        const MA9 = {"nb": {"head": "🪪 Medlemsportal (Papirskjema & BankID-pause)", "freezeChk": "⏸️ Frys / deaktiver elektronisk medlemskap (BankID) midlertidig", "freezeHint": "Når dette er aktivt, vises kun papirskjemaet som standard, og meldingen nedenfor vises under «Elektronisk medlemskap».", "noticeLbl": "Melding som vises når elektronisk medlemskap er fryst (oversettes automatisk til 9 språk):", "regPdfLbl": "Valgfri egendefinert PDF for innmelding (la stå tom for innebygd norsk A4-skjema):", "wdPdfLbl": "Valgfri egendefinert PDF for utmelding (la stå tom for innebygd norsk A4-skjema):", "btnSave": "💾 Lagre medlemsinnstillinger", "btnPrev": "👁️ Forhåndsvisning", "btnClear": "↺ Bruk innebygd PDF", "savedOk": "✅ Medlemsinnstillinger ble lagret og oversatt til alle 9 språk!"}, "en": {"head": "🪪 Membership Portal (Paper Forms & BankID Freeze)", "freezeChk": "⏸️ Temporarily freeze / disable Electronic Membership (BankID)", "freezeHint": "When enabled, Paper Membership opens by default and the message below is displayed under Electronic Membership.", "noticeLbl": "Freeze notice displayed to visitors (auto-translated to all 9 languages on save):", "regPdfLbl": "Optional custom Registration PDF (leave empty to use built-in Norwegian A4 form):", "wdPdfLbl": "Optional custom Withdrawal PDF (leave empty to use built-in Norwegian A4 form):", "btnSave": "💾 Save Membership Settings", "btnPrev": "👁️ Live Preview", "btnClear": "↺ Use Built-in PDF", "savedOk": "✅ Membership settings saved and translated to all 9 languages!"}, "ar": {"head": "🪪 إعدادات بوابة «كن عضواً» (تجميد العضوية الإلكترونية والنماذج الورقية)", "freezeChk": "⏸️ تجميد قسم العضوية الإلكترونية (BankID) مؤقتاً", "freezeHint": "عند التفعيل يُفتَح قسم العضوية الورقية افتراضياً، ويظهر النص أدناه داخل قسم العضوية الإلكترونية مع زر للانتقال للنموذج الورقي.", "noticeLbl": "نص رسالة التجميد الظاهرة للزوار (يُترجم تلقائياً لجميع اللغات الـ 9 عند الحفظ):", "regPdfLbl": "ملف PDF مخصّص لنموذج التسجيل (اختياري — اتركه فارغاً لاستخدام النموذج النرويجي المحسّن المدمج):", "wdPdfLbl": "ملف PDF مخصّص لنموذج الانسحاب (اختياري — اتركه فارغاً لاستخدام النموذج النرويجي المدمج):", "btnSave": "💾 حفظ إعدادات العضوية", "btnPrev": "👁️ معاينة فورية", "btnClear": "↺ العودة للنموذج المدمج", "savedOk": "✅ تم حفظ إعدادات بوابة العضوية وترجمة الرسالة لجميع اللغات الـ 9!"}, "so": {"head": "🪪 Goobta Xubinnimada (Foomka Warqadda & Hakinta BankID)", "freezeChk": "⏸️ Si ku-meel-gaar ah u haki xubinnimada elektaroonigga (BankID)", "freezeHint": "Marka la shido, foomka warqadda ayaa furma fariinta hoosena way muuqataa.", "noticeLbl": "Fariinta hakinta (si toos ah ayaa loogu turjumayaa 9 luqadood):", "regPdfLbl": "PDF gaar ah oo is-diiwaangelin (ikhtiyaari):", "wdPdfLbl": "PDF gaar ah oo ka-bixid (ikhtiyaari):", "btnSave": "💾 Kaydi dejinta xubinnimada", "btnPrev": "👁️ Eegid toos ah", "btnClear": "↺ Isticmaal PDF-ka ku dhex jira", "savedOk": "✅ Dejinta xubinnimada waa la kaydiyay!"}, "tr": {"head": "🪪 Üyelik Portalı (Basılı Formlar & BankID Dondurma)", "freezeChk": "⏸️ Elektronik Üyelik (BankID) bölümünü geçici olarak dondur", "freezeHint": "Etkinleştirildiğinde basılı form sekmesi varsayılan açılır ve aşağıdaki mesaj gösterilir.", "noticeLbl": "Dondurma mesajı (kaydedildiğinde 9 dile otomatik çevrilir):", "regPdfLbl": "İsteğe bağlı özel Kayıt PDF'si (yerleşik Norveççe A4 form için boş bırakın):", "wdPdfLbl": "İsteğe bağlı özel Ayrılma PDF'si (yerleşik Norveççe A4 form için boş bırakın):", "btnSave": "💾 Üyelik Ayarlarını Kaydet", "btnPrev": "👁️ Anlık Önizleme", "btnClear": "↺ Yerleşik PDF'yi Kullan", "savedOk": "✅ Üyelik ayarları kaydedildi ve 9 dile çevrildi!"}, "ku": {"head": "🪪 Portala Endamtiyê (Forma Kaxezî & Rawestandina BankID)", "freezeChk": "⏸️ Beşa Endamtiya Elektronîk (BankID) bi demkî rawestîne", "freezeHint": "Dema çalak be, forma kaxezî bixweber vedibe û peyama jêrîn tê nîşandan.", "noticeLbl": "Peyama rawestandinê (bixweber bo 9 zimanan tê wergerandin):", "regPdfLbl": "PDF-ya taybet a tomarkirinê (bijarte):", "wdPdfLbl": "PDF-ya taybet a derketinê (bijarte):", "btnSave": "💾 Mîhengên Endamtiyê Tomar bike", "btnPrev": "👁️ Pêşdîtina Zindî", "btnClear": "↺ PDF-ya Destpêkê Bikar bîne", "savedOk": "✅ Mîhengên endamtiyê hatin tomarkirin!"}, "ur": {"head": "🪪 رکنیت پورٹل کی ترتیبات (کاغذی فارم اور BankID تعطل)", "freezeChk": "⏸️ الیکٹرانک رکنیت (BankID) کا حصہ عارضی طور پر معطل کریں", "freezeHint": "فعال ہونے پر کاغذی فارم بطور ڈیفالٹ کھلے گا اور نیچے دیا گیا پیغام دکھایا جائے گا۔", "noticeLbl": "معطلی کا پیغام (محفوظ کرنے پر تمام 9 زبانوں میں خودکار ترجمہ ہوگا):", "regPdfLbl": "کسٹم رجسٹریشن PDF (اختیاری — بنیادی نارویجین A4 فارم کے لیے خالی چھوڑیں):", "wdPdfLbl": "کسٹم دستبرداری PDF (اختیاری — بنیادی نارویجین A4 فارم کے لیے خالی چھوڑیں):", "btnSave": "💾 رکنیت کی ترتیبات محفوظ کریں", "btnPrev": "👁️ فوری پیش نظارہ", "btnClear": "↺ بنیادی PDF استعمال کریں", "savedOk": "✅ رکنیت کی ترتیبات محفوظ اور 9 زبانوں میں ترجمہ ہو گئیں!"}, "fa": {"head": "🪪 تنظیمات پورتال عضویت (فرم کاغذی و تعلیق BankID)", "freezeChk": "⏸️ غیرفعال‌سازی موقت بخش عضویت الکترونیک (BankID)", "freezeHint": "در حالت فعال، بخش فرم کاغذی به صورت پیش‌فرض باز می‌شود و پیام زیر نمایش داده می‌شود.", "noticeLbl": "متن پیام تعلیق برای بازدیدکنندگان (هنگام ذخیره به ۹ زبان ترجمه می‌شود):", "regPdfLbl": "فایل PDF سفارشی ثبت‌نام (اختیاری — برای فرم نروژی داخلی خالی بگذارید):", "wdPdfLbl": "فایل PDF سفارشی انصراف (اختیاری — برای فرم نروژی داخلی خالی بگذارید):", "btnSave": "💾 ذخیره تنظیمات عضویت", "btnPrev": "👁️ پیش‌نمایش فوری", "btnClear": "↺ استفاده از PDF داخلی", "savedOk": "✅ تنظیمات عضویت ذخیره و به هر ۹ زبان ترجمه شد!"}, "ps": {"head": "🪪 د غړیتوب پورتال تنظیمات (کاغذي فورمه او د BankID تړل)", "freezeChk": "⏸️ د برېښنایي غړیتوب (BankID) برخه لنډمهاله وتړئ", "freezeHint": "کله چې فعال وي، کاغذي فورمه په اوتومات ډول خلاصېږي او لاندې پیغام ښکاري.", "noticeLbl": "د تړل کېدو پیغام (د خوندي کولو پر مهال ۹ ژبو ته ژباړل کېږي):", "regPdfLbl": "د نوم‌لیکنې ځانګړی PDF (اختیاري — د اصلي نارویژي فورمې لپاره تش پرېږدئ):", "wdPdfLbl": "د وتلو ځانګړی PDF (اختیاري — د اصلي نارویژي فورمې لپاره تش پرېږدئ):", "btnSave": "💾 د غړیتوب تنظیمات خوندي کړئ", "btnPrev": "👁️ سمدستي کتنه", "btnClear": "↺ اصلي PDF کارول", "savedOk": "✅ د غړیتوب تنظیمات خوندي او ۹ ژبو ته وژباړل شول!"}};
        const MA = MA9[lang] || MA9.nb;
        const isFrozen = s.membershipOnlineFrozen !== false;
        const defN = (DEFAULT_MEMBERSHIP_FROZEN_NOTICE && (DEFAULT_MEMBERSHIP_FROZEN_NOTICE[lang] || DEFAULT_MEMBERSHIP_FROZEN_NOTICE.nb)) || "";
        const curN = (s.membershipFrozenNotice && pickLang(s.membershipFrozenNotice, lang)) || defN;
        return `
          <div id="adm-sec-membership-portal" style="margin-top:16px;padding:14px;border:1.5px solid #c99738;border-radius:12px;background:var(--surface-soft);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <h4 style="margin:0;color:var(--andalus-deep);font-size:0.96rem;">${escapeHtml(MA.head)}</h4>
              <button type="button" class="btn btn-gold btn-sm" id="set-mem-preview-btn">${escapeHtml(MA.btnPrev)}</button>
            </div>
            <label style="display:flex;align-items:center;gap:9px;font-weight:800;font-size:0.88rem;color:var(--nks-navy-head);cursor:pointer;margin-bottom:6px;">
              <input type="checkbox" id="set-mem-online-frozen" ${isFrozen ? "checked" : ""} style="width:18px;height:18px;accent-color:#0b2239;" />
              <span>${escapeHtml(MA.freezeChk)}</span>
            </label>
            <p style="margin:0 0 10px;font-size:0.79rem;color:var(--ink-muted);">${escapeHtml(MA.freezeHint)}</p>
            <div class="form-group">
              <label style="font-weight:700;">${escapeHtml(MA.noticeLbl)} (${lang.toUpperCase()})</label>
              <textarea id="set-mem-frozen-notice" rows="2" class="form-control">${escapeHtml(curN)}</textarea>
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label style="font-size:0.82rem;font-weight:700;">${escapeHtml(MA.regPdfLbl)}</label>
                <input type="file" id="set-mem-reg-pdf" accept="application/pdf" class="form-control" />
                ${s.membershipPaperPdfUrl ? `<div style="display:flex;align-items:center;gap:8px;margin-top:4px;font-size:0.79rem;"><span>📄 ${escapeHtml(s.membershipPaperPdfName || "PDF")}</span><button type="button" class="btn btn-outline btn-sm" id="set-mem-reg-pdf-clr">${escapeHtml(MA.btnClear)}</button></div>` : ""}
              </div>
              <div class="form-group">
                <label style="font-size:0.82rem;font-weight:700;">${escapeHtml(MA.wdPdfLbl)}</label>
                <input type="file" id="set-mem-wd-pdf" accept="application/pdf" class="form-control" />
                ${s.membershipWithdrawPdfUrl ? `<div style="display:flex;align-items:center;gap:8px;margin-top:4px;font-size:0.79rem;"><span>📄 ${escapeHtml(s.membershipWithdrawPdfName || "PDF")}</span><button type="button" class="btn btn-outline btn-sm" id="set-mem-wd-pdf-clr">${escapeHtml(MA.btnClear)}</button></div>` : ""}
              </div>
            </div>
            <div id="set-mem-status" class="alert-box alert-success" style="display:none;margin-bottom:8px;"></div>
            <button type="button" class="btn btn-primary btn-sm" id="set-mem-portal-save" data-ok-msg="${escapeHtml(MA.savedOk)}">${escapeHtml(MA.btnSave)}</button>
          </div>`;
      })()}

      ${(() => {
        const RM9 = {"nb": {"head": "🌙 Ramadan-bønnetabell (30 dager — godkjenn første dag)", "enableChk": "✅ Aktiver og vis Ramadan-ikonet på forsiden (under månedsplanen)", "hint": "Velg første dag i Ramadan nedenfor. Nettstedet genererer automatisk 30 dager med bønnetider via Tawkit-motoren med egen Ramadan-design, lykter og A4-PDF.", "startLbl": "Første dag i Ramadan (1. Ramadan) *", "daysLbl": "Antall dager", "hijriLbl": "Hijri-år (f.eks. 1448)", "welLbl": "Ramadan-hilsen / velkomsttekst (oversettes automatisk til 9 språk):", "btnSave": "💾 Godkjenn & generer Ramadan-tabell", "btnPrev": "👁️ Forhåndsvis", "btnPdf": "⬇️ Last ned Ramadan PDF (A4)", "errDate": "⚠️ Vennligst velg startdato for 1. Ramadan først.", "savedOk": "✅ Ramadan-bønnetabellen er godkjent og oppdatert på alle 9 språk!", "statusVisible": "🟢 Ikonet er SYNLIG på forsiden", "statusHidden": "⚪ Ikonet er SKJULT for besøkende", "imsakChk": "⏱️ Vis ekstra «Imsak»-kolonne (forsiktighetstid før Fajr)", "imsakMinLbl": "Minutter før Fajr (Imsak)", "btnIcs": "📅 Last ned kalender (.ics)", "needDateHint": "ℹ️ Velg startdato for 1. Ramadan under «Konstanter» for at ikonet skal vises på forsiden.", "styleLbl": "🎨 Designmal for Ramadan-tabell (A4 & skjerm)", "stPearl": "1. Perlehvit & antikk gull (anbefalt / blekkbesparende)", "stEmerald": "2. Kongelig smaragdgrønn & gull", "stNavy": "3. Kongelig midnattsblå & gull", "wmLbl": "💧 Vannmerke bak tabellen", "wmLogo": "Senterets logo (standard)", "wmOrn": "Islamsk geometrisk ornament", "wmBoth": "Logo + islamsk ornament", "wmNone": "Uten vannmerke", "wmOpLbl": "Gjennomsiktighet", "wmOpLow": "Svak (6%)", "wmOpMid": "Balansert (9%)", "wmOpHigh": "Tydelig (14%)", "icoLbl": "✨ Velg 3D-ikon for Ramadan-knappen (standard: nr. 3)", "siteThLbl": "🌙 Sesongtema for hele nettstedet (bevarer senterets logo)", "thOff": "Av (standard nettstedstema)", "thNavy": "Mal B: Kongelig midnattsblå & gull (anbefalt)", "thEmerald": "Mal A: Lys smaragd & sjampanjegull", "tarLbl": "🕌 Merknad for Taraweeh-bønn (oversettes automatisk til 9 språk — valgfritt):", "thPearl": "Mal C: Perlehvit & antikk gull", "autoSchChk": "🗓️ Planlegg Ramadan-tema automatisk rundt start-/sluttdato", "autoBefLbl": "Dager før 1. Ramadan", "autoAftLbl": "Dager etter Ramadan (Eid)", "btnCard": "🎨 Last ned hilsenkort (PNG)", "cardBgLbl": "🖼️ Valgfri egendefinert bakgrunn for hilsenkort (la stå tom for luksusmal):", "cardBgReset": "↺ Standard luksusmal", "thEid": "Mal D: 🎉 Eid al-Fitr / Adha (smaragdturkis & stjerner — uten lykter)", "autoEidChk": "🎉 Bytt automatisk til Eid-tema etter Ramadan (i valgt antall dager)", "defRamCardLbl": "🎨 Standard Ramadan-hilsenkort", "defEidCardLbl": "🎉 Standard Eid-hilsenkort (uten lykter)", "eidWelLbl": "🎉 Eid-hilsen / velkomsttekst (oversettes automatisk til 9 språk):", "btnStudio": "🎨 Åpne hilsenkort-studio", "rcChar": "1. Kullsort & gullmandala", "rcDome": "2. Perlehvit kuppel & halvmåne", "rcArch": "3. Perlehvit bue & lykter", "rcEm": "4. Kongelig smaragd", "rcNav": "5. Midnattsblå", "ecEm": "1. Smaragdturkis & stjerner", "ecNav": "2. Midnattsblå & stjerner", "ecPrl": "3. Perlehvit & gull", "showOrnChk": "🏮 Vis fritthengende 3D-lykter (Ramadan) / stjernemåner (Eid) på sidene av nettstedet", "epHead": "🕌 Kunngjøring av Eid-bønn (dato, tid & sted)", "epEnChk": "✅ Vis kunngjøringslinje for Eid-bønn øverst på forsiden", "epDate": "Dato for Eid-bønn", "epTakbir": "Takbirat kl.", "epTime": "Eid-bønn kl.", "epLoc": "Sted / adresse (oversettes automatisk til 9 språk):", "epNote": "Valgfri merknad (f.eks. ta med bønneteppe / servering — 9 språk):", "fitrBarChk": "💛 Vis Zakat al-Fitr-påminnelse nederst i Ramadan-tabellen (henter satsen automatisk)", "progChk": "🌙 Vis programbånd for felles Iftar / Qiyam al-Layl i Ramadan-tabellen", "progLbl": "Programtekst for felles Iftar / de siste 10 nettene (oversettes automatisk til 9 språk):", "epMapLbl": "Google Maps-lenke (valgfritt — bruker adressen automatisk hvis tom):", "copyRamUrl": "🔗 Kopier direkte lenke til Ramadan-tabell", "copyCardUrl": "🔗 Kopier direkte lenke til hilsenkort-studio", "copiedOk": "✅ Lenken ble kopiert!", "btnDiag": "🧪 Test utskrift/PDF", "eidOrnLbl": "✨ Eid-pynt på sidene (velg alle 4 eller én):", "eidOrnMix": "✨ Alle 4 (kombinert)", "ramLanLbl": "🏮 3D-gulllykter for Ramadan (velg begge eller én):", "ramLanMix": "✨ Begge (kombinert)", "mobOrnLbl": "📱 Størrelse på lykter/pynt på mobil:", "mobOrnNorm": "Normal (tydelig)", "mobOrnSm": "Liten (kompakt)", "mobOrnHide": "Skjul kun på mobil", "mobPrevHead": "📱 Direkte forhåndsvisning på mobil (390px)", "mobPrevHint": "Oppdateres umiddelbart når du endrer tema, lykter eller ikon — før du lagrer.", "mobPrevLight": "☀️ Lys", "mobPrevDark": "🌙 Mørk", "mobPrevOff": "Standarddesign (uten sesongtema)", "stRuby": "🔴 Rubin Alhambra & gull (mørk)", "stLapis": "🔵 Damaskus-lapis & perlemor (mørk)", "stBronze": "🟤 Mamluk-bronse & mashrabiya (varm)", "stSage": "🌿 Salvie-zellige & elfenben (lys)", "thRuby": "🔴 Ramadan: Rubin Alhambra & gull", "thLapis": "🔵 Ramadan: Damaskus-lapis & sølvgull", "thBronze": "🟤 Ramadan: Mamluk-bronse & gull", "thSage": "🌿 Ramadan: Salvie-zellige & elfenben (lys)", "thEidAmethyst": "🟣 Eid: Kongelig ametyst & sjampanjegull", "thEidRoseGold": "🌸 Eid: Perle & roségull (lys)", "rcRuby": "🔴 Rubin Alhambra", "rcTeal": "🦚 Osmansk turkis", "rcIvory": "🤍 Elfenben & smaragd", "rcIndigo": "🌌 Qadr-natt indigo", "rcSage": "🌿 Salvie & zellige", "ecRuby": "🔴 Eid rubin-stjerne", "ecTurq": "🦚 Eid perle & turkis", "ecSapphire": "🔵 Eid safir-lykter", "quickApplyBtn": "⚡ Hurtigbruk tema & bønnetabell nå", "quickApplyOk": "✅ Tema og stil for bønnetabellen ble lagret og aktivert umiddelbart!", "ttPrevLbl": "Forhåndsvisning av bønnetabell-stil:", "livePrevBtn": "👁️ Forhåndsvis på nettstedet (før lagring)", "livePrevTag": "👁️ Direkte forhåndsvisning (ikke lagret ennå):", "livePrevSave": "✅ Lagre og bruk nå", "livePrevBack": "↩️ Tilbake til panelet", "livePrevCancel": "✖️ Avbryt & gjenopprett", "livePrevPrev": "◀ Forrige", "livePrevNext": "Neste ▶", "livePrevModeDark": "🌙 Mørk", "livePrevModeLight": "☀️ Lys", "swOff": "Standard", "swNavy": "Kongeblå", "swEmerald": "Smaragd", "swPearl": "Perlegull", "swRuby": "Rubin", "swLapis": "Lapis", "swBronze": "Bronse", "swSage": "Salvie", "swEidEm": "Eid Smaragd", "swEidAm": "Eid Ametyst", "swEidRg": "Eid Roségull", "cardBgSavedSz": "Lagret tilpasset bakgrunn", "cardBgDelBtn": "🗑️ Slett tilpasset bilde", "autoIcoChk": "🔄 Synkroniser ikon automatisk med valgt tema", "ttLivePrevBtn": "👁️ Forhåndsvis hele bønnetabellen (før lagring)", "ttLivePrevTag": "👁️ Direkte forhåndsvisning av bønnetabell (ikke lagret):", "purePalChk": "🎨 Kun fargepalett (skjul sesongbanner & pynt — for helårsbruk)", "purePalHint": "Bruker valgt fargepalett på hele nettstedet uten Ramadan-/Eid-banner eller lykter.", "swipeHint": "👆 Sveip til høyre/venstre for å bytte stil", "quickAutoOff": "✅ Temaet ble lagret og aktivert umiddelbart (automatisk tidsplan ble slått av slik at det vises nå)."}, "en": {"head": "🌙 Ramadan Prayer Timetable (30 Days — Approve Start Date)", "enableChk": "✅ Approve & show the Ramadan icon on the homepage (below Monthly Plan)", "hint": "Select the first day of Ramadan below. The site automatically generates 30 days of prayer times using the Tawkit engine with festive lanterns, greeting, and A4 PDF.", "startLbl": "First Day of Ramadan (1 Ramadan) *", "daysLbl": "Number of Days", "hijriLbl": "Hijri Year (e.g. 1448)", "welLbl": "Ramadan Welcome Greeting (auto-translated to all 9 languages):", "btnSave": "💾 Approve & Generate Ramadan Timetable", "btnPrev": "👁️ Live Preview", "btnPdf": "⬇️ Download Ramadan PDF (A4)", "errDate": "⚠️ Please select the start date for 1 Ramadan first.", "savedOk": "✅ Ramadan 30-day timetable approved and updated across all 9 languages!", "statusVisible": "🟢 Icon is VISIBLE on homepage", "statusHidden": "⚪ Icon is HIDDEN from visitors", "imsakChk": "⏱️ Show optional «Imsak» column (precautionary time before Fajr)", "imsakMinLbl": "Minutes before Fajr (Imsak)", "btnIcs": "📅 Download Calendar (.ics)", "needDateHint": "ℹ️ Please set the First Day of Ramadan in Settings so the icon can appear on the homepage.", "styleLbl": "🎨 Ramadan Timetable Design Template (A4 & Screen)", "stPearl": "1. Pearl Ivory & Antique Gold (Recommended / Ink-saving)", "stEmerald": "2. Royal Emerald Green & Gold", "stNavy": "3. Royal Midnight-Navy & Gold", "wmLbl": "💧 Watermark Behind Timetable", "wmLogo": "Center Logo (Default)", "wmOrn": "Islamic Geometric Ornament", "wmBoth": "Logo + Islamic Ornament", "wmNone": "No Watermark", "wmOpLbl": "Opacity", "wmOpLow": "Subtle (6%)", "wmOpMid": "Balanced (9%)", "wmOpHigh": "Clear (14%)", "icoLbl": "✨ Choose 3D Icon for Ramadan Button (Default: #3)", "siteThLbl": "🌙 Website Seasonal Ramadan Theme (Preserves Center Logo)", "thOff": "Off (Standard Website Theme)", "thNavy": "Template B: Royal Midnight-Navy & Gold (Recommended)", "thEmerald": "Template A: Luminous Emerald & Champagne Gold", "tarLbl": "🕌 Taraweeh Prayer Note (auto-translated to 9 languages — optional):", "thPearl": "Template C: Pearl Ivory & Antique Gold", "autoSchChk": "🗓️ Auto-schedule Ramadan website theme around start/end dates", "autoBefLbl": "Days before 1 Ramadan", "autoAftLbl": "Days after Ramadan (Eid)", "btnCard": "🎨 Download Greeting Card (PNG)", "cardBgLbl": "🖼️ Optional custom Greeting Card background (leave empty for luxury template):", "cardBgReset": "↺ Default Luxury Card", "thEid": "Template D: 🎉 Eid al-Fitr / Adha (Emerald Teal & Stars — No Lanterns)", "autoEidChk": "🎉 Automatically switch to Eid theme after Ramadan ends", "defRamCardLbl": "🎨 Default Ramadan Greeting Card", "defEidCardLbl": "🎉 Default Eid Greeting Card (No Lanterns)", "eidWelLbl": "🎉 Eid Greeting Text (auto-translated to all 9 languages):", "btnStudio": "🎨 Open Greeting Card Studio", "rcChar": "1. Charcoal & Gold Mandala", "rcDome": "2. Pearl Minimal Dome", "rcArch": "3. Pearl Arch & Lanterns", "rcEm": "4. Royal Emerald", "rcNav": "5. Midnight Navy", "ecEm": "1. Emerald Teal & Stars", "ecNav": "2. Midnight Sapphire & Stars", "ecPrl": "3. Pearl Ivory & Gold", "showOrnChk": "🏮 Show independent hanging 3D lanterns (Ramadan) / star-crescents (Eid) on page sides", "epHead": "🕌 Eid Prayer Announcement (Date, Time & Location)", "epEnChk": "✅ Show Eid Prayer announcement bar at the top of the homepage", "epDate": "Eid Prayer Date", "epTakbir": "Takbirat Time", "epTime": "Eid Prayer Time", "epLoc": "Location / Venue (auto-translated to 9 languages):", "epNote": "Optional note (e.g. bring prayer mat / refreshments — 9 langs):", "fitrBarChk": "💛 Show Zakat al-Fitr reminder strip below Ramadan Timetable (auto-pulls current rate)", "progChk": "🌙 Show Community Iftar / Qiyam al-Layl program banner inside Ramadan Timetable", "progLbl": "Community Iftar / Last 10 Nights program text (auto-translated to 9 languages):", "epMapLbl": "Google Maps Link (optional — defaults to location address if empty):", "copyRamUrl": "🔗 Copy Direct Ramadan Link", "copyCardUrl": "🔗 Copy Direct Greeting Studio Link", "copiedOk": "✅ Direct link copied!", "btnDiag": "🧪 Test Print/PDF", "eidOrnLbl": "✨ Eid Page Ornaments (all 4 or single):", "eidOrnMix": "✨ All 4 (Combined)", "ramLanLbl": "🏮 3D Metallic Gold Ramadan Lanterns (both or single):", "ramLanMix": "✨ Both (Combined)", "mobOrnLbl": "📱 Lantern / Ornament Size on Mobile:", "mobOrnNorm": "Normal (Clear)", "mobOrnSm": "Small (Compact)", "mobOrnHide": "Hide on Mobile Only", "mobPrevHead": "📱 Live Mobile Preview (390px)", "mobPrevHint": "Updates instantly as you change theme, lanterns, or icon — before saving.", "mobPrevLight": "☀️ Light", "mobPrevDark": "🌙 Dark", "mobPrevOff": "Standard Theme (No Seasonal Overlay)", "stRuby": "🔴 Alhambra Ruby & Gold (Dark)", "stLapis": "🔵 Damascus Lapis & Pearl (Dark)", "stBronze": "🟤 Mamluk Bronze Mashrabiya (Warm)", "stSage": "🌿 Sage Zellige & Ivory (Light)", "thRuby": "🔴 Ramadan: Alhambra Ruby & Gold", "thLapis": "🔵 Ramadan: Damascus Lapis & Gold", "thBronze": "🟤 Ramadan: Mamluk Bronze & Gold", "thSage": "🌿 Ramadan: Sage Zellige & Ivory (Light)", "thEidAmethyst": "🟣 Eid: Imperial Amethyst & Gold", "thEidRoseGold": "🌸 Eid: Pearl & Rose Gold (Light)", "rcRuby": "🔴 Alhambra Ruby", "rcTeal": "🦚 Ottoman Teal", "rcIvory": "🤍 Ivory & Emerald", "rcIndigo": "🌌 Qadr Indigo", "rcSage": "🌿 Sage Zellige", "ecRuby": "🔴 Eid Ruby Star", "ecTurq": "🦚 Eid Pearl Teal", "ecSapphire": "🔵 Eid Sapphire", "quickApplyBtn": "⚡ Quick Apply Theme & Timetable Now", "quickApplyOk": "✅ Theme and timetable style applied immediately!", "ttPrevLbl": "Live timetable style preview:", "livePrevBtn": "👁️ Live Preview on Site (Before Saving)", "livePrevTag": "👁️ Live Preview Mode (Not Saved Yet):", "livePrevSave": "✅ Save & Apply Now", "livePrevBack": "↩️ Back to Panel", "livePrevCancel": "✖️ Cancel & Revert", "livePrevPrev": "◀ Prev", "livePrevNext": "Next ▶", "livePrevModeDark": "🌙 Dark", "livePrevModeLight": "☀️ Light", "swOff": "Default", "swNavy": "Royal Navy", "swEmerald": "Emerald", "swPearl": "Pearl Gold", "swRuby": "Ruby", "swLapis": "Lapis", "swBronze": "Bronze", "swSage": "Sage", "swEidEm": "Eid Emerald", "swEidAm": "Eid Amethyst", "swEidRg": "Eid Rosegold", "cardBgSavedSz": "Saved custom background", "cardBgDelBtn": "🗑️ Delete Custom Image", "autoIcoChk": "🔄 Auto-match icon with selected theme", "ttLivePrevBtn": "👁️ Live Preview Full Timetable (Before Saving)", "ttLivePrevTag": "👁️ Live Timetable Preview (Not Saved Yet):", "purePalChk": "🎨 Color Palette Only (hide seasonal banner & ornaments — year-round)", "purePalHint": "Applies the chosen color theme across the site while hiding Ramadan/Eid banner & lanterns.", "swipeHint": "👆 Swipe left/right to cycle styles", "quickAutoOff": "✅ Theme saved & activated immediately (auto-schedule was turned off so it appears right now)."}, "ar": {"head": "🌙 إمساكية ومواقيت شهر رمضان (تحديد أول يوم وتوليد 30 يوماً)", "enableChk": "✅ اعتماد وتفعيل جدول رمضان وإظهار أيقونته أسفل زر الجدول الشهري", "hint": "حدّد تاريخ أول يوم في شهر رمضان (1 رمضان)، وسيولّد النظام تلقائياً مواقيت 30 يوماً بنفس محرّك Tawkit الحالي بألوان رمضانية وفوانيس ورسومات وتصدير A4 PDF.", "startLbl": "تاريخ أول يوم في شهر رمضان (1 رمضان) *", "daysLbl": "عدد الأيام", "hijriLbl": "السنة الهجرية (مثال: 1448)", "welLbl": "رسالة الترحيب بشهر رمضان (تُترجم تلقائياً لجميع اللغات الـ 9 عند الاعتماد):", "btnSave": "💾 اعتماد وتوليد جدول رمضان", "btnPrev": "👁️ معاينة فورية", "btnPdf": "⬇️ تنزيل إمساكية رمضان PDF (A4)", "errDate": "⚠️ يرجى تحديد تاريخ أول يوم في شهر رمضان أولاً.", "savedOk": "✅ تم اعتماد وتوليد إمساكية رمضان (30 يوماً) وتحديث اللغات التسع بنجاح!", "statusVisible": "🟢 الأيقونة ظاهرة حالياً على الصفحة الرئيسية", "statusHidden": "⚪ الأيقونة مخفية حالياً عن الزوار", "imsakChk": "⏱️ إظهار عمود «وقت الإمساك الاحتياطي» قبل الفجر في الجدول وملف PDF", "imsakMinLbl": "عدد الدقائق قبل الفجر (الإمساك)", "btnIcs": "📅 تنزيل تقويم (.ics)", "needDateHint": "ℹ️ يرجى تحديد تاريخ أول يوم في رمضان داخل «الثوابت» حتى تظهر الأيقونة على الصفحة الرئيسية.", "styleLbl": "🎨 نموذج تصميم إمساكية رمضان (الشاشة وPDF)", "stPearl": "1. اللؤلؤي العاجي والذهبي العتيق (المعتمد / موفّر للحبر)", "stEmerald": "2. الزمردي الملكي والذهبي", "stNavy": "3. الأزرق الليلي الملكي والذهبي", "wmLbl": "💧 الشعار / العلامة المائية خلف الجدول", "wmLogo": "شعار المركز المائي (افتراضي)", "wmOrn": "زخرفة إسلامية وهلال", "wmBoth": "شعار المركز + زخرفة إسلامية", "wmNone": "بدون علامة مائية", "wmOpLbl": "درجة الشفافية", "wmOpLow": "خفيفة (6%)", "wmOpMid": "متوازنة (9%)", "wmOpHigh": "واضحة (14%)", "icoLbl": "✨ اختر أيقونة زر إمساكية رمضان المجسّمة (المعتمدة: رقم 3)", "siteThLbl": "🌙 قالب مظهر رمضان للموقع بالكامل (مع الحفاظ على شعار المركز)", "thOff": "إيقاف (المظهر الاعتيادي للموقع)", "thNavy": "القالب الثاني (ب): الكحلي الليلي الملكي والذهبي (المعتمد)", "thEmerald": "القالب الأول (أ): الزمردي اللؤلؤي المضيء", "tarLbl": "🕌 ملاحظة وقت صلاة التراويح (تُترجم تلقائياً للغات التسع — اختياري):", "thPearl": "القالب الثالث (ج): اللؤلؤي العاجي والذهبي العتيق", "autoSchChk": "🗓️ جدولة قالب مظهر رمضان تلقائياً قبل بداية رمضان وبعد العيد", "autoBefLbl": "أيام قبل 1 رمضان", "autoAftLbl": "أيام بعد نهاية رمضان (العيد)", "btnCard": "🎨 بطاقة تهنئة (PNG)", "cardBgLbl": "🖼️ خلفية مخصّصة لبطاقة التهنئة (اختياري — اتركه فارغاً للنموذج الكحلي والذهبي المعتمد):", "cardBgReset": "↺ العودة للنموذج الفاخر", "thEid": "القالب الرابع (د): 🎉 عيد الفطر والأضحى (زمردي فيروزي ونجوم — بدون فوانيس)", "autoEidChk": "🎉 التحوّل تلقائياً إلى قالب عيد الفطر فور انتهاء شهر رمضان", "defRamCardLbl": "🎨 نموذج بطاقة تهنئة رمضان الافتراضي", "defEidCardLbl": "🎉 نموذج بطاقة تهنئة العيد الافتراضي (بدون فوانيس)", "eidWelLbl": "🎉 رسالة تهنئة عيد الفطر/الأضحى (تُترجم تلقائياً للغات التسع عند الحفظ):", "btnStudio": "🎨 فتح استوديو البطاقات", "rcChar": "1. الكحلي الداكن والماندالا", "rcDome": "2. اللؤلؤي المينيمال والهلال", "rcArch": "3. اللؤلؤي العاجي والفوانيس", "rcEm": "4. الزمردي الملكي", "rcNav": "5. الأزرق الليلي", "ecEm": "1. الزمردي الفيروزي والنجوم", "ecNav": "2. الكحلي الملكي والنجوم", "ecPrl": "3. اللؤلؤي العاجي والذهبي", "showOrnChk": "🏮 إظهار الفوانيس الذهبية المنفصلة (رمضان) / أهلة النجمة الثمانية (العيد) على جانبي الموقع", "epHead": "🕌 موعد ومكان صلاة عيد الفطر / الأضحى (شريط تنبيه أعلى الموقع)", "epEnChk": "✅ إظهار شريط تنبيه موعد ومكان صلاة العيد أسفل الترويسة", "epDate": "تاريخ صلاة العيد", "epTakbir": "وقت التكبيرات", "epTime": "وقت صلاة العيد", "epLoc": "مكان إقامة الصلاة (يُترجم تلقائياً للغات التسع):", "epNote": "ملاحظة إضافية اختيارية (مثل: إحضار سجادة / ضيافة للأطفال — 9 لغات):", "fitrBarChk": "💛 إظهار شريط التذكير بزكاة الفطر أسفل إمساكية رمضان (يسحب القيمة تلقائياً من إعدادات الزكاة)", "progChk": "🌙 إظهار شريط برنامج «الإفطار الجماعي / قيام الليل والعشر الأواخر» داخل الإمساكية", "progLbl": "نص برنامج الإفطار الجماعي / قيام الليل (يُترجم تلقائياً لجميع اللغات الـ 9 عند الحفظ):", "epMapLbl": "رابط الموقع على خرائط Google (اختياري — يستخدم العنوان تلقائياً إن تُرك فارغاً):", "copyRamUrl": "🔗 نسخ الرابط المباشر للإمساكية", "copyCardUrl": "🔗 نسخ الرابط المباشر لاستوديو البطاقات", "copiedOk": "✅ تم نسخ الرابط المباشر بنجاح!", "btnDiag": "🧪 اختبار جاهزية الطباعة والـ PDF", "eidOrnLbl": "✨ زينة عيد الفطر المنفصلة على الموقع (اختر الأربعة معاً أو شكلاً واحداً):", "eidOrnMix": "✨ الأربعة معاً", "ramLanLbl": "🏮 فوانيس رمضان الذهبية المجسّمة (اختر الاثنين معاً أو شكلاً واحداً):", "ramLanMix": "✨ الاثنان معاً", "mobOrnLbl": "📱 حجم الفوانيس والزينة على الهاتف:", "mobOrnNorm": "عادي (واضح ومتوازن)", "mobOrnSm": "صغير (مضغوط)", "mobOrnHide": "مخفي على الهاتف فقط", "mobPrevHead": "📱 معاينة حيّة لشكل الهاتف (390px)", "mobPrevHint": "تتحدّث فوراً عند تغيير القالب أو الفوانيس أو الأيقونة — قبل الضغط على حفظ.", "mobPrevLight": "☀️ نهاري", "mobPrevDark": "🌙 ليلي", "mobPrevOff": "التصميم الاعتيادي (بدون قالب موسمي)", "stRuby": "🔴 ياقوت الحمراء الأندلسي والذهب (داكن)", "stLapis": "🔵 اللازورد الدمشقي والصدف (داكن)", "stBronze": "🟤 المشربية المملوكية والبرونز (دافئ)", "stSage": "🌿 المرمر العاجي والزليج المريمي (فاتح)", "thRuby": "🔴 رمضان: ياقوت الحمراء الأندلسي والذهب", "thLapis": "🔵 رمضان: اللازورد الدمشقي والصدف والذهب", "thBronze": "🟤 رمضان: المشربية المملوكية والبرونز الذهبي", "thSage": "🌿 رمضان: المرمر والزليج المريمي (فاتح)", "thEidAmethyst": "🟣 العيد: الجمشت الملكي والذهب الشمباني", "thEidRoseGold": "🌸 العيد: اللؤلؤ والذهب الوردي (فاتح)", "rcRuby": "🔴 ياقوت الحمراء الأندلسي", "rcTeal": "🦚 الفيروزي العثماني إزنيق", "rcIvory": "🤍 العاجي النباتي والزمرد", "rcIndigo": "🌌 سماء ليالي القدر النيلية", "rcSage": "🌿 الرخام الكريمي والزليج", "ecRuby": "🔴 العيد المخملي العنّابي", "ecTurq": "🦚 العيد اللؤلؤي والفيروزي", "ecSapphire": "🔵 العيد الياقوتي النيلي", "quickApplyBtn": "⚡ تطبيق سريع للنمط والإمساكية الآن", "quickApplyOk": "✅ تم حفظ وتطبيق النمط وقالب الإمساكية فوراً!", "ttPrevLbl": "معاينة حيّة لقالب الإمساكية:", "livePrevBtn": "👁️ معاينة حيّة على الموقع (قبل الحفظ)", "livePrevTag": "👁️ معاينة حيّة للنمط (غير محفوظ بعد):", "livePrevSave": "✅ اعتماد وحفظ الآن", "livePrevBack": "↩️ العودة للوحة التحكم", "livePrevCancel": "✖️ إلغاء واسترجاع", "livePrevPrev": "◀ السابق", "livePrevNext": "التالي ▶", "livePrevModeDark": "🌙 ليلي", "livePrevModeLight": "☀️ نهاري", "swOff": "العادي", "swNavy": "كحلي", "swEmerald": "زمردي", "swPearl": "لؤلؤي", "swRuby": "ياقوت", "swLapis": "لازورد", "swBronze": "برونز", "swSage": "زليج مريمي", "swEidEm": "عيد زمرد", "swEidAm": "عيد جمشت", "swEidRg": "عيد وردي", "cardBgSavedSz": "الخلفية المخصّصة المحفوظة", "cardBgDelBtn": "🗑️ حذف الصورة المخصّصة", "autoIcoChk": "🔄 تبديل الأيقونة تلقائياً مع النمط المختار", "ttLivePrevBtn": "👁️ معاينة حيّة للإمساكية كاملة (قبل الحفظ)", "ttLivePrevTag": "👁️ معاينة حيّة للإمساكية كاملة (غير محفوظ بعد):", "purePalChk": "🎨 قالب الألوان فقط (بدون بنر أو رسومات موسمية — لتغيير ألوان الموقع طوال العام)", "purePalHint": "يطبّق ألوان النمط المختار على كامل الموقع مع الحفاظ على الهوية وإخفاء البنر والفوانيس الموسمية.", "swipeHint": "👆 اسحب يميناً أو يساراً لتبديل النمط", "quickAutoOff": "✅ تم حفظ النمط وتفعيله فوراً على الموقع والسحابة (تم إيقاف الجدولة التلقائية ليظهر الآن مباشرةً)."}, "so": {"head": "🌙 Jadwalka Salaadda Ramadaan (30 Maalmood — Xaqiiji Maalinta 1aad)", "enableChk": "✅ Ansixi oo muuji astaanta Ramadaan (ka hooseysa jadwalka bisha)", "hint": "Dooro maalinta koowaad ee Ramadaan si nidaamku u soo saaro 30 maalmood oo waqtiyo salaad ah iyo PDF qurux badan.", "startLbl": "Maalinta 1aad ee Ramadaan *", "daysLbl": "Tirada maalmaha", "hijriLbl": "Sanadka Hijriga (tusaale 1448)", "welLbl": "Fariinta soo dhoweynta Ramadaan (9 luqadood):", "btnSave": "💾 Ansixi & Samee Jadwalka Ramadaan", "btnPrev": "👁️ Eegid toos ah", "btnPdf": "⬇️ Soo deji PDF Ramadaan (A4)", "errDate": "⚠️ Fadlan dooro taariikhda maalinta 1aad ee Ramadaan.", "savedOk": "✅ Jadwalka Ramadaan waa la ansixiyay!", "statusVisible": "🟢 Astaantu way MUUQATAA bogga hore", "statusHidden": "⚪ Astaantu way QARSOON TAHAY", "imsakChk": "⏱️ Muuji tiirka «Imsak» (ka hor Fajr)", "imsakMinLbl": "Daqiiqadaha ka hor Fajr", "btnIcs": "📅 Soo deji Kalandar (.ics)", "needDateHint": "ℹ️ Fadlan dooro maalinta 1aad ee Ramadaan si astaantu u muuqato.", "styleLbl": "🎨 Naqshadda Jadwalka Ramadaan (A4 & Shaashadda)", "stPearl": "1. Cad-luul & Dahab qadiimi ah (La taliyay)", "stEmerald": "2. Cagaar Boqortooyo & Dahab", "stNavy": "3. Buluug Madow Boqortooyo & Dahab", "wmLbl": "💧 Calaamadda Biyaha (Watermark)", "wmLogo": "Astaanta Xarunta (Default)", "wmOrn": "Qurxinta Islaamka", "wmBoth": "Astaanta + Qurxinta", "wmNone": "Midna", "wmOpLbl": "Muuqashada", "wmOpLow": "Khafiif (6%)", "wmOpMid": "Dhexdhexaad (9%)", "wmOpHigh": "Cad (14%)", "icoLbl": "✨ Dooro Astaanta 3D ee Badhanka Ramadaan (Default: #3)", "siteThLbl": "🌙 Qaabka Ramadaan ee Bogga oo Dhan (Astaanta Xarunta waa la ilaalinayaa)", "thOff": "Dansan (Qaabka caadiga ah)", "thNavy": "Qaabka B: Buluug Madow & Dahab (La taliyay)", "thEmerald": "Qaabka A: Cagaar Iftiin & Dahab", "tarLbl": "🕌 Ogeysiiska Salaadda Taraawiixda (9 luqadood — ikhtiyaari):", "thPearl": "Qaabka C: Cad-luul & Dahab", "autoSchChk": "🗓️ Si toos ah u shid oo u dami qaabka Ramadaan", "autoBefLbl": "Maalmaha ka hor 1 Ramadaan", "autoAftLbl": "Maalmaha kadib Ramadaan (Ciid)", "btnCard": "🎨 Kaarka Hambalyada (PNG)", "cardBgLbl": "🖼️ Sawirka dambe ee kaarka hambalyada (ikhtiyaari):", "cardBgReset": "↺ Ku celi qaabka rasmiga ah", "thEid": "Qaabka D: 🎉 Ciidul-Fitr / Adxa (Cagaar & Xiddigo — faynuus la'aan)", "autoEidChk": "🎉 Si toos ah ugu wareeg qaabka Ciidda marka Ramadaan dhammaado", "defRamCardLbl": "🎨 Kaarka Ramadaan ee rasmiga ah", "defEidCardLbl": "🎉 Kaarka Ciidda ee rasmiga ah", "eidWelLbl": "🎉 Fariinta hambalyada Ciidda (9 luqadood):", "btnStudio": "🎨 Fur Studyaha Kaararka", "rcChar": "1. Madow & Dahab", "rcDome": "2. Cad-luul & Qubbad", "rcArch": "3. Cad-luul & Faynuusyo", "rcEm": "4. Cagaar Boqortooyo", "rcNav": "5. Buluug Madow", "ecEm": "1. Cagaar Ciid & Xiddigo", "ecNav": "2. Buluug Ciid & Xiddigo", "ecPrl": "3. Cad-luul Ciid", "showOrnChk": "🏮 Muuji faynuusyada 3D (Ramadaan) / xiddigaha Ciidda dhinacyada bogga", "epHead": "🕌 Ogeysiiska Salaadda Ciidda (Taariikhda, Waqtiga & Goobta)", "epEnChk": "✅ Muuji ogeysiiska Salaadda Ciidda bogga hore", "epDate": "Taariikhda Ciidda", "epTakbir": "Waqtiga Takbiirta", "epTime": "Waqtiga Salaadda", "epLoc": "Goobta Salaadda (9 luqadood):", "epNote": "Faallo ikhtiyaari ah (9 luqadood):", "fitrBarChk": "💛 Muuji xusuusinta Zakada Fitriga ee hoosta jadwalka Ramadaan", "progChk": "🌙 Muuji barnaamijka Afurka wadajirka ah / Qiyaamul-laylka", "progLbl": "Qoraalka barnaamijka Afurka / Qiyaamka (9 luqadood):", "epMapLbl": "Xiriiriyaha Google Maps (ikhtiyaari):", "copyRamUrl": "🔗 Koobiyee linkiga Ramadaan", "copyCardUrl": "🔗 Koobiyee linkiga Kaararka", "copiedOk": "✅ Linkiga waa la koobiyeeyay!", "btnDiag": "🧪 Tijaabi PDF/Daabacad", "eidOrnLbl": "✨ Qurxinta Ciidda (4ta oo wada jira ama 1):", "eidOrnMix": "✨ 4ta oo wada jira", "ramLanLbl": "🏮 Faynuusyada Dahabka 3D ee Ramadaan:", "ramLanMix": "✨ Labadaba", "mobOrnLbl": "📱 Cabbirka faynuusyada taleefanka:", "mobOrnNorm": "Caadi (muuqda)", "mobOrnSm": "Yar", "mobOrnHide": "Qari taleefanka oo keliya", "mobPrevHead": "📱 Muuqaalka Tooska ah ee Taleefanka (390px)", "mobPrevHint": "Wuxuu isla markiiba isbeddelaa marka aad beddesho qaabka ama faynuusyada.", "mobPrevLight": "☀️ Iftiin", "mobPrevDark": "🌙 Madow", "mobPrevOff": "Qaabka Caadiga ah", "stRuby": "🔴 Yaakuut Alhambra (Madow)", "stLapis": "🔵 Dimishiq Laabis (Madow)", "stBronze": "🟤 Mamluuk Naxaas (Diiran)", "stSage": "🌿 Zellige & Caddaan (Iftiin)", "thRuby": "🔴 Ramadaan: Yaakuut Alhambra", "thLapis": "🔵 Ramadaan: Dimishiq Laabis", "thBronze": "🟤 Ramadaan: Mamluuk Naxaas", "thSage": "🌿 Ramadaan: Zellige & Caddaan (Iftiin)", "thEidAmethyst": "🟣 Ciid: Ametist Boqortooyo", "thEidRoseGold": "🌸 Ciid: Luul & Dahab Rose (Iftiin)", "rcRuby": "🔴 Yaakuut Alhambra", "rcTeal": "🦚 Fayruus Cusmaani", "rcIvory": "🤍 Caddaan & Sumurud", "rcIndigo": "🌌 Habeen Indigo", "rcSage": "🌿 Marmar & Zellige", "ecRuby": "🔴 Ciid Yaakuut", "ecTurq": "🦚 Ciid Luul & Fayruus", "ecSapphire": "🔵 Ciid Safiir", "quickApplyBtn": "⚡ Degdeg u dabaq muuqaalka & jadwalka", "quickApplyOk": "✅ Muuqaalka iyo qaabka jadwalka waa la kaydiyay!", "ttPrevLbl": "Muuqaalka qaabka jadwalka:", "livePrevBtn": "👁️ Toos u eeg bogga (ka hor kaydinta)", "livePrevTag": "👁️ Eegid toos ah (lama kaydin):", "livePrevSave": "✅ Kaydi & Dabaq", "livePrevBack": "↩️ Ku noqo guddiga", "livePrevCancel": "✖️ Jooji & Soo celi", "livePrevPrev": "◀ Hore", "livePrevNext": "Xiga ▶", "livePrevModeDark": "🌙 Madow", "livePrevModeLight": "☀️ Iftiin", "swOff": "Caadi", "swNavy": "Buluug", "swEmerald": "Sumurud", "swPearl": "Luul", "swRuby": "Yaakuut", "swLapis": "Laabis", "swBronze": "Naxaas", "swSage": "Zellige", "swEidEm": "Ciid Sumurud", "swEidAm": "Ciid Ametist", "swEidRg": "Ciid Rose", "cardBgSavedSz": "Sawirka gaarka ah ee kaydsan", "cardBgDelBtn": "🗑️ Tirtir sawirka gaarka ah", "autoIcoChk": "🔄 Astaanta si toos ah ula waafaji muuqaalka", "ttLivePrevBtn": "👁️ Toos u eeg jadwalka oo dhan (ka hor kaydinta)", "ttLivePrevTag": "👁️ Eegid toos ah oo jadwal (lama kaydin):", "purePalChk": "🎨 Midabka oo keliya (qari boorka & qurxinta xilliga — sanadka oo dhan)", "purePalHint": "Waxay bogga u beddeshaa midabka la doortay iyadoon muujin boorka Ramadaan/Ciid.", "swipeHint": "👆 Dhinac u jiid si aad u beddesho", "quickAutoOff": "✅ Muuqaalka waa la kaydiyay oo isla markiiba waa la daaray (jadwalkii tooska ahaa waa la demiyay)."}, "tr": {"head": "🌙 Ramazan İmsakiyesi (30 Gün — İlk Günü Onayla)", "enableChk": "✅ Ramazan tablosunu onayla ve ana sayfada simgesini göster (Aylık Plan altında)", "hint": "Ramazan'ın ilk gününü seçin; sistem Tawkit motoruyla 30 günlük imsakiyeyi Ramazan teması, fener çizimleri ve A4 PDF ile otomatik oluşturur.", "startLbl": "Ramazan'ın İlk Günü (1 Ramazan) *", "daysLbl": "Gün Sayısı", "hijriLbl": "Hicrî Yıl (örn. 1448)", "welLbl": "Ramazan Hoş Geldin Mesajı (9 dile otomatik çevrilir):", "btnSave": "💾 Onayla ve Ramazan İmsakiyesini Oluştur", "btnPrev": "👁️ Anlık Önizleme", "btnPdf": "⬇️ Ramazan PDF İndir (A4)", "errDate": "⚠️ Lütfen önce 1 Ramazan başlangıç tarihini seçin.", "savedOk": "✅ 30 günlük Ramazan imsakiyesi onaylandı ve 9 dile güncellendi!", "statusVisible": "🟢 Simge ana sayfada GÖRÜNÜR", "statusHidden": "⚪ Simge ziyaretçilerden GİZLİ", "imsakChk": "⏱️ İsteğe bağlı «İmsak» sütununu göster (Fecir'den önce)", "imsakMinLbl": "Fecir'den kaç dk önce (İmsak)", "btnIcs": "📅 Takvim İndir (.ics)", "needDateHint": "ℹ️ Simgenin görünmesi için Ayarlar'dan 1 Ramazan tarihini seçin.", "styleLbl": "🎨 Ramazan İmsakiyesi Tasarım Şablonu (A4 & Ekran)", "stPearl": "1. İnci Fildişi & Antik Altın (Önerilen / Mürekkep Tasarruflu)", "stEmerald": "2. Zümrüt Yeşili & Altın", "stNavy": "3. Gece Laciverti & Altın", "wmLbl": "💧 Tablo Arkası Filigran (Watermark)", "wmLogo": "Merkez Logosu (Varsayılan)", "wmOrn": "İslami Geometrik Motif", "wmBoth": "Logo + İslami Motif", "wmNone": "Filigran Yok", "wmOpLbl": "Opaklık", "wmOpLow": "Hafif (%6)", "wmOpMid": "Dengeli (%9)", "wmOpHigh": "Belirgin (%14)", "icoLbl": "✨ Ramazan Düğmesi 3B Simgesini Seçin (Varsayılan: #3)", "siteThLbl": "🌙 Site Geneli Ramazan Teması (Merkez Logosu Korunur)", "thOff": "Kapalı (Standart Site Teması)", "thNavy": "Şablon B: Gece Laciverti & Altın (Önerilen)", "thEmerald": "Şablon A: Aydınlık Zümrüt & Şampanya Altın", "tarLbl": "🕌 Teravih Namazı Notu (9 dile otomatik çevrilir — isteğe bağlı):", "thPearl": "Şablon C: İnci Fildişi & Antik Altın", "autoSchChk": "🗓️ Ramazan temasını başlangıç/bitiş tarihine göre otomatik zamanla", "autoBefLbl": "1 Ramazan'dan önceki gün", "autoAftLbl": "Ramazan sonrası gün (Bayram)", "btnCard": "🎨 Tebrik Kartı İndir (PNG)", "cardBgLbl": "🖼️ Özel Tebrik Kartı arka planı (isteğe bağlı — varsayılan lüks şablon için boş bırakın):", "cardBgReset": "↺ Varsayılan Lüks Kart", "thEid": "Şablon D: 🎉 Ramazan / Kurban Bayramı (Zümrüt Turkuaz & Yıldızlar — Fenersiz)", "autoEidChk": "🎉 Ramazan bitiminde otomatik olarak Bayram temasına geç", "defRamCardLbl": "🎨 Varsayılan Ramazan Tebrik Kartı", "defEidCardLbl": "🎉 Varsayılan Bayram Tebrik Kartı (Fenersiz)", "eidWelLbl": "🎉 Bayram Tebrik Mesajı (9 dile otomatik çevrilir):", "btnStudio": "🎨 Tebrik Kartı Stüdyosu", "rcChar": "1. Antrasit & Mandala", "rcDome": "2. İnci Kubbe & Hilal", "rcArch": "3. İnci Kemer & Fener", "rcEm": "4. Zümrüt Yeşili", "rcNav": "5. Gece Laciverti", "ecEm": "1. Turkuaz & Yıldızlar", "ecNav": "2. Safir Lacivert", "ecPrl": "3. İnci Fildişi & Altın", "showOrnChk": "🏮 Sayfa kenarlarında bağımsız 3B fenerleri (Ramazan) / yıldız-hilalleri (Bayram) göster", "epHead": "🕌 Bayram Namazı Duyurusu (Tarih, Saat & Yer)", "epEnChk": "✅ Ana sayfanın üstünde Bayram Namazı duyuru çubuğunu göster", "epDate": "Bayram Namazı Tarihi", "epTakbir": "Tekbir Saati", "epTime": "Namaz Saati", "epLoc": "Namaz Yeri (9 dile otomatik çevrilir):", "epNote": "İsteğe bağlı not (örn. seccade / ikram — 9 dil):", "fitrBarChk": "💛 Ramazan İmsakiyesi altında Fitre hatırlatma çubuğunu göster", "progChk": "🌙 Ramazan İmsakiyesi içinde İftar / Kadir Gecesi program şeridini göster", "progLbl": "İftar / Son 10 Gece programı metni (9 dile otomatik çevrilir):", "epMapLbl": "Google Haritalar Bağlantısı (isteğe bağlı):", "copyRamUrl": "🔗 İmsakiye Doğrudan Bağlantısını Kopyala", "copyCardUrl": "🔗 Tebrik Kartı Stüdyosu Bağlantısını Kopyala", "copiedOk": "✅ Bağlantı kopyalandı!", "btnDiag": "🧪 Yazdırma/PDF Testi", "eidOrnLbl": "✨ Bayram Sayfa Süsleri (4'ü birlikte veya tekli):", "eidOrnMix": "✨ 4'ü Birlikte", "ramLanLbl": "🏮 3B Altın Ramazan Fenerleri (ikisi veya tekli):", "ramLanMix": "✨ İkisi Birlikte", "mobOrnLbl": "📱 Mobilde Fener / Süs Boyutu:", "mobOrnNorm": "Normal (Belirgin)", "mobOrnSm": "Küçük (Kompakt)", "mobOrnHide": "Sadece Mobilde Gizle", "mobPrevHead": "📱 Canlı Mobil Önizleme (390px)", "mobPrevHint": "Tema, fener veya simge değiştirildiğinde kaydetmeden önce anında güncellenir.", "mobPrevLight": "☀️ Açık", "mobPrevDark": "🌙 Koyu", "mobPrevOff": "Standart Tema", "stRuby": "🔴 Elhamra Yakut & Altın (Koyu)", "stLapis": "🔵 Şam Lapis & Sedef (Koyu)", "stBronze": "🟤 Memlük Bronz & Altın (Sıcak)", "stSage": "🌿 Adaçayı Zellige & Fildişi (Açık)", "thRuby": "🔴 Ramazan: Elhamra Yakut & Altın", "thLapis": "🔵 Ramazan: Şam Lapis & Altın", "thBronze": "🟤 Ramazan: Memlük Bronz & Altın", "thSage": "🌿 Ramazan: Adaçayı Zellige (Açık)", "thEidAmethyst": "🟣 Bayram: Kraliyet Ametist & Altın", "thEidRoseGold": "🌸 Bayram: İnci & Rose Altın (Açık)", "rcRuby": "🔴 Elhamra Yakut", "rcTeal": "🦚 Osmanlı Turkuaz", "rcIvory": "🤍 Fildişi & Zümrüt", "rcIndigo": "🌌 Kadir Çivit", "rcSage": "🌿 Mermer & Zellige", "ecRuby": "🔴 Bayram Yakut", "ecTurq": "🦚 Bayram İnci Turkuaz", "ecSapphire": "🔵 Bayram Safir", "quickApplyBtn": "⚡ Tema ve İmsakiye Stilini Hemen Uygula", "quickApplyOk": "✅ Tema ve imsakiye stili anında uygulandı!", "ttPrevLbl": "Canlı imsakiye stili önizlemesi:", "livePrevBtn": "👁️ Sitede Canlı Önizle (Kaydetmeden)", "livePrevTag": "👁️ Canlı Önizleme (Henüz Kaydedilmedi):", "livePrevSave": "✅ Kaydet ve Uygula", "livePrevBack": "↩️ Panele Dön", "livePrevCancel": "✖️ İptal ve Geri Al", "livePrevPrev": "◀ Önceki", "livePrevNext": "Sonraki ▶", "livePrevModeDark": "🌙 Koyu", "livePrevModeLight": "☀️ Açık", "swOff": "Varsayılan", "swNavy": "Lacivert", "swEmerald": "Zümrüt", "swPearl": "İnci Altın", "swRuby": "Yakut", "swLapis": "Lapis", "swBronze": "Bronz", "swSage": "Adaçayı", "swEidEm": "Bayram Zümrüt", "swEidAm": "Bayram Ametist", "swEidRg": "Bayram Rose", "cardBgSavedSz": "Kayıtlı özel arka plan", "cardBgDelBtn": "🗑️ Özel Görseli Sil", "autoIcoChk": "🔄 Simgeyi seçilen temayla otomatik eşleştir", "ttLivePrevBtn": "👁️ Tam İmsakiyeyi Canlı Önizle (Kaydetmeden)", "ttLivePrevTag": "👁️ Canlı İmsakiye Önizlemesi (Henüz Kaydedilmedi):", "purePalChk": "🎨 Yalnızca Renk Paleti (mevsimlik afiş ve süsleri gizle — yıl boyu)", "purePalHint": "Seçilen renk temasını Ramazan/Bayram afişi ve fenerleri olmadan tüm sitede uygular.", "swipeHint": "👆 Stil değiştirmek için sağa/sola kaydırın", "quickAutoOff": "✅ Tema kaydedildi ve hemen etkinleştirildi (otomatik zamanlama kapatıldı)."}, "ku": {"head": "🌙 Îmsakiyeya Remezanê (30 Roj — Roja Yekem Pejirîne)", "enableChk": "✅ Îmsakiyeya Remezanê çalak bike û nîşana wê li ser rûpelê nîşan bide", "hint": "Roja yekem a Remezanê hilbijêre; pergal bixweber 30 rojan bi sêwirana Remezanê, fanûsan û PDF-ya A4 çêdike.", "startLbl": "Roja Yekem a Remezanê (1 Remezan) *", "daysLbl": "Hejmara Rojan", "hijriLbl": "Sala Hicrî (mînak 1448)", "welLbl": "Peyama Pîrozbahiya Remezanê (bo 9 zimanan tê wergerandin):", "btnSave": "💾 Pejirîne & Îmsakiyeyê Çêke", "btnPrev": "👁️ Pêşdîtina Zindî", "btnPdf": "⬇️ PDF-ya Remezanê Daxe (A4)", "errDate": "⚠️ Ji kerema xwe berê dîroka roja 1em a Remezanê hilbijêre.", "savedOk": "✅ Îmsakiyeya Remezanê hat pejirandin û nûkirin!", "statusVisible": "🟢 Nîşan li ser rûpela sereke XUYAYE", "statusHidden": "⚪ Nîşan ji mêvanan VEŞARTÎ YE", "imsakChk": "⏱️ Stûna «Îmsak» nîşan bide (berî Fecrê)", "imsakMinLbl": "Deqîqe berî Fecrê", "btnIcs": "📅 Salname Daxe (.ics)", "needDateHint": "ℹ️ Ji bo nîşan xuya bibe roja 1em a Remezanê di Mîhengan de hilbijêre.", "styleLbl": "🎨 Şablona Sêwirana Îmsakiyeya Remezanê (A4 & Ekran)", "stPearl": "1. Spî-Mircan & Zêrê Kevn (Pêşniyarkirî)", "stEmerald": "2. Keskê Zumrûd & Zêr", "stNavy": "3. Şînê Şevê & Zêr", "wmLbl": "💧 Nîşana Avî (Watermark)", "wmLogo": "Logoya Navendê (Standard)", "wmOrn": "Xemla Îslamî", "wmBoth": "Logo + Xemla Îslamî", "wmNone": "Bê Nîşana Avî", "wmOpLbl": "Zelalî", "wmOpLow": "Sivik (%6)", "wmOpMid": "Hevseng (%9)", "wmOpHigh": "Diyar (%14)", "icoLbl": "✨ Îkona 3D ya Bişkoja Remezanê Hilbijêre (Standard: #3)", "siteThLbl": "🌙 Temaya Remezanê ya Malperê (Logoya Navendê Tê Parastin)", "thOff": "Girtî (Temaya Asayî)", "thNavy": "Şablon B: Şînê Şevê & Zêr (Pêşniyarkirî)", "thEmerald": "Şablon A: Keskê Ronî & Zêr", "tarLbl": "🕌 Têbîniya Nimêja Terawîhê (bo 9 zimanan tê wergerandin — bijarte):", "thPearl": "Şablon C: Spî-Mircan & Zêr", "autoSchChk": "🗓️ Temaya Remezanê bixweber li gorî dîrokan plan bike", "autoBefLbl": "Roj berî 1 Remezanê", "autoAftLbl": "Roj piştî Remezanê (Cejn)", "btnCard": "🎨 Karta Pîrozbahiyê (PNG)", "cardBgLbl": "🖼️ Paşxaneya taybet a karta pîrozbahiyê (bijarte):", "cardBgReset": "↺ Şablona Destpêkê", "thEid": "Şablon D: 🎉 Cejna Remezan / Qurbanê (Keskê Fîrûze & Stêrk — Bê Fanûs)", "autoEidChk": "🎉 Piştî Remezanê bixweber derbasî temaya Cejnê bibe", "defRamCardLbl": "🎨 Karta Pîrozbahiyê ya Remezanê", "defEidCardLbl": "🎨 Karta Pîrozbahiyê ya Cejnê", "eidWelLbl": "🎉 Peyama Pîrozbahiya Cejnê (bo 9 zimanan tê wergerandin):", "btnStudio": "🎨 Studyoya Kartan Veke", "rcChar": "1. Reş & Mandala", "rcDome": "2. Spî-Mircan & Qube", "rcArch": "3. Spî-Mircan & Fanûs", "rcEm": "4. Keskê Zumrûd", "rcNav": "5. Şînê Şevê", "ecEm": "1. Keskê Cejnê & Stêrk", "ecNav": "2. Şînê Cejnê & Stêrk", "ecPrl": "3. Spî-Mircan & Zêr", "showOrnChk": "🏮 Fanûsên 3D (Remezan) / stêrk-hîlalên Cejnê li kêlekên rûpelê nîşan bide", "epHead": "🕌 Agahdariya Nimêja Cejnê (Dîrok, Dem & Cih)", "epEnChk": "✅ Şerîta agahdariya Nimêja Cejnê li jora rûpelê nîşan bide", "epDate": "Dîroka Nimêja Cejnê", "epTakbir": "Dema Tekbîrê", "epTime": "Dema Nimêjê", "epLoc": "Cihê Nimêjê (bo 9 zimanan tê wergerandin):", "epNote": "Têbîniya bijarte (9 ziman):", "fitrBarChk": "💛 Şerîta bîranîna Zekata Fitrê li bin tabloya Remezanê nîşan bide", "progChk": "🌙 Bernameya Fitara hevbeş / Qiyamul-leylê di tabloya Remezanê de nîşan bide", "progLbl": "Nivîsa bernameya Fitarê / 10 şevên dawî (bo 9 zimanan tê wergerandin):", "epMapLbl": "Girêdana Google Maps (bijarte):", "copyRamUrl": "🔗 Girêdana Îmsakiyeyê Kopî bike", "copyCardUrl": "🔗 Girêdana Studyoya Kartan Kopî bike", "copiedOk": "✅ Girêdan hat kopîkirin!", "btnDiag": "🧪 Testa Çap/PDF", "eidOrnLbl": "✨ Xemlên Cejnê li ser rûpelê (her 4 an yek):", "eidOrnMix": "✨ Her 4 bi hev re", "ramLanLbl": "🏮 Fanûsên Zêr ên 3D yên Remezanê:", "ramLanMix": "✨ Herdu bi hev re", "mobOrnLbl": "📱 Mezinahiya fanûsan li ser mobîlê:", "mobOrnNorm": "Asayî (diyar)", "mobOrnSm": "Biçûk", "mobOrnHide": "Tenê li ser mobîlê veşêre", "mobPrevHead": "📱 Pêşdîtina Zindî ya Mobîlê (390px)", "mobPrevHint": "Dema ku tu tema, fanûs an îkonê biguherînî berî tomarkirinê yekser nû dibe.", "mobPrevLight": "☀️ Ronahî", "mobPrevDark": "🌙 Tarî", "mobPrevOff": "Temaya Asayî", "stRuby": "🔴 Yaqûtê Elhemra (Tarî)", "stLapis": "🔵 Şamê Lapis & Zêr (Tarî)", "stBronze": "🟤 Memlûk Bronz (Germ)", "stSage": "🌿 Mermer û Zellige (Ronî)", "thRuby": "🔴 Remezan: Yaqûtê Elhemra", "thLapis": "🔵 Remezan: Şamê Lapis û Zêr", "thBronze": "🟤 Remezan: Memlûk Bronz û Zêr", "thSage": "🌿 Remezan: Mermer û Zellige (Ronî)", "thEidAmethyst": "🟣 Cejn: Ametîst û Zêr", "thEidRoseGold": "🌸 Cejn: Dûr û Zêrê Gulan (Ronî)", "rcRuby": "🔴 Yaqûtê Elhemra", "rcTeal": "🦚 Fîrûzî Osmanî", "rcIvory": "🤍 Fîl & Zumrud", "rcIndigo": "🌌 Şeva Nîlî", "rcSage": "🌿 Mermer & Zellige", "ecRuby": "🔴 Cejna Yaqût", "ecTurq": "🦚 Cejna Dûr û Fîrûzî", "ecSapphire": "🔵 Cejna Safîr", "quickApplyBtn": "⚡ Tema û Şêwaza Îmsakiyeyê Bi Lez Bikar Bîne", "quickApplyOk": "✅ Tema û şêwaza îmsakiyeyê tavilê hatin tomarkirin!", "ttPrevLbl": "Pêşdîtina şêwaza îmsakiyeyê:", "livePrevBtn": "👁️ Pêşdîtina Zindî li Malperê (Berî Tomarkirinê)", "livePrevTag": "👁️ Pêşdîtina Zindî (Hîn Nehatiye Tomarkirin):", "livePrevSave": "✅ Tomar bike û Bikar bîne", "livePrevBack": "↩️ Vegere Panelê", "livePrevCancel": "✖️ Betal bike & Vegerîne", "livePrevPrev": "◀ Berê", "livePrevNext": "Pêş ▶", "livePrevModeDark": "🌙 Tarî", "livePrevModeLight": "☀️ Ronî", "swOff": "Asayî", "swNavy": "Şîn", "swEmerald": "Zumrud", "swPearl": "Dûr", "swRuby": "Yaqût", "swLapis": "Lapis", "swBronze": "Bronz", "swSage": "Zellige", "swEidEm": "Cejn Zumrud", "swEidAm": "Cejn Ametîst", "swEidRg": "Cejn Gulan", "cardBgSavedSz": "Paşxaneya taybet a tomarkirî", "cardBgDelBtn": "🗑️ Wêneyê Taybet Jê Bibe", "autoIcoChk": "🔄 Îkonê bixweber bi temayê re hevber bike", "ttLivePrevBtn": "👁️ Pêşdîtina Tevahî ya Îmsakiyeyê (Berî Tomarkirinê)", "ttLivePrevTag": "👁️ Pêşdîtina Îmsakiyeyê (Nehatiye Tomarkirin):", "purePalChk": "🎨 Tenê Paleta Rengan (bê afîş û xemla demsalî — ji bo tevahiya salê)", "purePalHint": "Rengên temayê li ser malperê bi kar tîne bêyî afîş û fanosên demsalî.", "swipeHint": "👆 Ji bo guherandinê ber bi çep/rastê bikişîne", "quickAutoOff": "✅ Tema hate tomarkirin û yekser çalak bû (bernameya bixweber hate rawestandin)."}, "ur": {"head": "🌙 رمضان 30 روزہ اوقاتِ نماز (یکم رمضان کی منظوری)", "enableChk": "✅ رمضان کیلنڈر فعال کریں اور ہوم پیج پر ماہانہ جدول کے نیچے آئیکن دکھائیں", "hint": "یکم رمضان کی تاریخ منتخب کریں؛ سسٹم Tawkit انجن سے 30 دنوں کے اوقات رمضان کے رنگوں، فانوس اور A4 PDF کے ساتھ خودکار بنا دے گا۔", "startLbl": "یکم رمضان کی تاریخ *", "daysLbl": "دنوں کی تعداد", "hijriLbl": "ہجری سال (مثلاً 1448)", "welLbl": "رمضان مبارکباد / خوش آمدید پیغام (9 زبانوں میں خودکار ترجمہ):", "btnSave": "💾 منظور کریں اور رمضان جدول بنائیں", "btnPrev": "👁️ فوری پیش نظارہ", "btnPdf": "⬇️ رمضان PDF ڈاؤن لوڈ (A4)", "errDate": "⚠️ براہ کرم پہلے یکم رمضان کی تاریخ منتخب کریں۔", "savedOk": "✅ 30 روزہ رمضان کیلنڈر منظور اور تمام 9 زبانوں میں محفوظ ہو گیا!", "statusVisible": "🟢 آئیکن ہوم پیج پر ظاہر ہے", "statusHidden": "⚪ آئیکن فی الحال پوشیدہ ہے", "imsakChk": "⏱️ فجر سے پہلے احتیاطی «امساک» کالم دکھائیں", "imsakMinLbl": "فجر سے کتنے منٹ پہلے", "btnIcs": "📅 کیلنڈر ڈاؤن لوڈ (.ics)", "needDateHint": "ℹ️ آئیکن دکھانے کے لیے ترتیبات میں یکم رمضان کی تاریخ مقرر کریں۔", "styleLbl": "🎨 رمضان کیلنڈر ڈیزائن ٹیمپلیٹ (اسکرین اور A4 PDF)", "stPearl": "1. موتی سفید اور قدیم سنہری (منتخب / کم سیاہی)", "stEmerald": "2. شاہی زمرد سبز اور سنہری", "stNavy": "3. شاہی نیلا اور سنہری", "wmLbl": "💧 جدول کے پیچھے واٹر مارک", "wmLogo": "سینٹر کا لوگو (ڈیفالٹ)", "wmOrn": "اسلامی نقش و نگار", "wmBoth": "لوگو + اسلامی نقش", "wmNone": "بغیر واٹر مارک", "wmOpLbl": "شفافیت", "wmOpLow": "ہلکا (6%)", "wmOpMid": "متوازن (9%)", "wmOpHigh": "واضح (14%)", "icoLbl": "✨ رمضان بٹن کے لیے 3D آئیکن منتخب کریں (منتخب: #3)", "siteThLbl": "🌙 ویب سائٹ کا رمضان تھیم (سینٹر کا لوگو محفوظ رہے گا)", "thOff": "بند (معمول کا تھیم)", "thNavy": "ٹیمپلیٹ ب: شاہی گہرا نیلا اور سنہری (منتخب)", "thEmerald": "ٹیمپلیٹ الف: روشن زمرد اور سنہری", "tarLbl": "🕌 نمازِ تراویح کا نوٹ (9 زبانوں میں خودکار ترجمہ — اختیاری):", "thPearl": "ٹیمپلیٹ ج: موتی سفید اور قدیم سنہری", "autoSchChk": "🗓️ رمضان تھیم کو تاریخ آغاز و اختتام کے مطابق خودکار شیڈول کریں", "autoBefLbl": "یکم رمضان سے پہلے دن", "autoAftLbl": "رمضان کے بعد دن (عید)", "btnCard": "🎨 مبارکباد کارڈ (PNG)", "cardBgLbl": "🖼️ مبارکباد کارڈ کا کسٹم بیک گراؤنڈ (اختیاری — شاہی ٹیمپلیٹ کے لیے خالی چھوڑیں):", "cardBgReset": "↺ بنیادی شاہی کارڈ", "thEid": "ٹیمپلیٹ د: 🎉 عید الفطر / عید الاضحیٰ (زمرد فیروزی اور ستارے — بغیر فانوس)", "autoEidChk": "🎉 رمضان کے اختتام پر خودکار طور پر عید تھیم فعال کریں", "defRamCardLbl": "🎨 بنیادی رمضان مبارکباد کارڈ", "defEidCardLbl": "🎨 بنیادی عید مبارکباد کارڈ (بغیر فانوس)", "eidWelLbl": "🎉 عید مبارکباد پیغام (9 زبانوں میں خودکار ترجمہ):", "btnStudio": "🎨 کارڈ اسٹوڈیو کھولیں", "rcChar": "1. سرمئی اور منڈالا", "rcDome": "2. موتی سفید گنبد", "rcArch": "3. موتی سفید اور فانوس", "rcEm": "4. شاہی زمرد", "rcNav": "5. شاہی نیلا", "ecEm": "1. فیروزی زمرد اور ستارے", "ecNav": "2. شاہی نیلا اور ستارے", "ecPrl": "3. موتی سفید اور سنہری", "showOrnChk": "🏮 صفحے کے اطراف میں علیحدہ 3D فانوس (رمضان) / چاند ستارے (عید) دکھائیں", "epHead": "🕌 نمازِ عید کا اعلان (تاریخ، وقت اور مقام)", "epEnChk": "✅ ہوم پیج کے اوپر نمازِ عید کی اطلاع کا پینل دکھائیں", "epDate": "نمازِ عید کی تاریخ", "epTakbir": "تکبیرات کا وقت", "epTime": "نمازِ عید کا وقت", "epLoc": "مقام / جگہ (9 زبانوں میں خودکار ترجمہ):", "epNote": "اختیاری نوٹ (مثلاً جائے نماز ساتھ لائیں — 9 زبانیں):", "fitrBarChk": "💛 رمضان جدول کے نیچے صدقہ فطر کی یاد دہانی کا پینل دکھائیں", "progChk": "🌙 رمضان جدول میں اجتماعی افطار / قیام اللیل کا پروگرام دکھائیں", "progLbl": "اجتماعی افطار / آخری عشرے کا پروگرام (9 زبانوں میں خودکار ترجمہ):", "epMapLbl": "گوگل میپس لنک (اختیاری — خالی چھوڑنے پر پتہ استعمال ہوگا):", "copyRamUrl": "🔗 رمضان جدول کا براہِ راست لنک کاپی کریں", "copyCardUrl": "🔗 کارڈ اسٹوڈیو کا براہِ راست لنک کاپی کریں", "copiedOk": "✅ لنک کاپی ہو گیا!", "btnDiag": "🧪 پرنٹ اور PDF ٹیسٹ", "eidOrnLbl": "✨ عید کی سجاوٹ (چاروں ایک ساتھ یا کوئی ایک):", "eidOrnMix": "✨ چاروں ایک ساتھ", "ramLanLbl": "🏮 رمضان کے 3D سنہری فانوس (دونوں یا کوئی ایک):", "ramLanMix": "✨ دونوں ایک ساتھ", "mobOrnLbl": "📱 موبائل پر فانوس/سجاوٹ کا سائز:", "mobOrnNorm": "نارمل (واضح)", "mobOrnSm": "چھوٹا (کمپیکٹ)", "mobOrnHide": "صرف موبائل پر چھپائیں", "mobPrevHead": "📱 لائیو موبائل پیش نظارہ (390px)", "mobPrevHint": "محفوظ کرنے سے پہلے تھیم، فانوس یا آئیکن بدلتے ہی فوری اپڈیٹ ہوتا ہے۔", "mobPrevLight": "☀️ دن", "mobPrevDark": "🌙 رات", "mobPrevOff": "عمومی ڈیزائن", "stRuby": "🔴 الحمرا یاقوت و سنہری (گہرا)", "stLapis": "🔵 دمشقی لاجورد و صدف (گہرا)", "stBronze": "🟤 مملوک برونز و سنہری (گرم)", "stSage": "🌿 مرمر و زلیج (ہلکا)", "thRuby": "🔴 رمضان: الحمرا یاقوت و سنہری", "thLapis": "🔵 رمضان: دمشقی لاجورد و سنہری", "thBronze": "🟤 رمضان: مملوک برونز و سنہری", "thSage": "🌿 رمضان: مرمر و زلیج (ہلکا)", "thEidAmethyst": "🟣 عید: شاہی جامنی و سنہری", "thEidRoseGold": "🌸 عید: موتی و روز گولڈ (ہلکا)", "rcRuby": "🔴 الحمرا یاقوت", "rcTeal": "🦚 عثمانی فیروزی", "rcIvory": "🤍 عاج و زمرد", "rcIndigo": "🌌 شبِ قدر نیلا", "rcSage": "🌿 مرمر و زلیج", "ecRuby": "🔴 عید یاقوت", "ecTurq": "🦚 عید موتی فیروزی", "ecSapphire": "🔵 عید نیلم", "quickApplyBtn": "⚡ تھیم اور کیلنڈر اسٹائل فوری لاگو کریں", "quickApplyOk": "✅ تھیم اور کیلنڈر اسٹائل فوری محفوظ اور لاگو ہو گیا!", "ttPrevLbl": "کیلنڈر اسٹائل کا لائیو پیش نظارہ:", "livePrevBtn": "👁️ محفوظ کرنے سے پہلے ویب سائٹ پر لائیو دیکھیں", "livePrevTag": "👁️ لائیو پیش نظارہ (ابھی محفوظ نہیں):", "livePrevSave": "✅ محفوظ اور لاگو کریں", "livePrevBack": "↩️ پینل پر واپس", "livePrevCancel": "✖️ منسوخ اور بحال کریں", "livePrevPrev": "◀ پچھلا", "livePrevNext": "اگلا ▶", "livePrevModeDark": "🌙 ڈارک", "livePrevModeLight": "☀️ لائٹ", "swOff": "عام", "swNavy": "نیوی", "swEmerald": "زمرد", "swPearl": "موتی", "swRuby": "یاقوت", "swLapis": "لاجورد", "swBronze": "برونز", "swSage": "زلیج", "swEidEm": "عید زمرد", "swEidAm": "عید جامنی", "swEidRg": "عید گلابی", "cardBgSavedSz": "محفوظ شدہ ذاتی پس منظر", "cardBgDelBtn": "🗑️ ذاتی تصویر حذف کریں", "autoIcoChk": "🔄 منتخب تھیم کے ساتھ آئیکن خودکار تبدیل کریں", "ttLivePrevBtn": "👁️ مکمل امساکیہ کا لائیو پیش نظارہ (محفوظ کرنے سے پہلے)", "ttLivePrevTag": "👁️ مکمل امساکیہ لائیو پیش نظارہ (محفوظ نہیں):", "purePalChk": "🎨 صرف رنگین تھیم (بینر اور موسمی سجاوٹ کے بغیر — سارا سال)", "purePalHint": "رمضان/عید بینر اور فانوس کے بغیر منتخب رنگوں کا قالب پوری ویب سائٹ پر لاگو کرتا ہے۔", "swipeHint": "👆 اسٹائل بدلنے کے لیے دائیں بائیں سوائپ کریں", "quickAutoOff": "✅ تھیم محفوظ اور فوری طور پر فعال ہو گیا (خودکار شیڈول بند کر دیا گیا تاکہ ابھی نظر آئے)۔"}, "fa": {"head": "🌙 جدول اوقات شرعی ماه رمضان (۳۰ روز — تأیید روز اول)", "enableChk": "✅ تأیید و فعال‌سازی جدول رمضان و نمایش آیکون آن زیر جدول ماهانه", "hint": "تاریخ اول ماه رمضان را انتخاب کنید؛ سیستم به‌طور خودکار اوقات ۳۰ روز را با موتور Tawkit، رنگ‌های رمضانی، فانوس‌ها و خروجی A4 PDF تولید می‌کند.", "startLbl": "تاریخ روز اول ماه رمضان (۱ رمضان) *", "daysLbl": "تعداد روزها", "hijriLbl": "سال هجری قمری (مثلاً 1448)", "welLbl": "پیام خوش‌آمدگویی و تبریک رمضان (ترجمه خودکار به ۹ زبان):", "btnSave": "💾 تأیید و تولید جدول رمضان", "btnPrev": "👁️ پیش‌نمایش فوری", "btnPdf": "⬇️ دانلود PDF رمضان (A4)", "errDate": "⚠️ لطفاً ابتدا تاریخ اول ماه رمضان را انتخاب کنید.", "savedOk": "✅ جدول ۳۰ روزه رمضان تأیید و در هر ۹ زبان ذخیره شد!", "statusVisible": "🟢 آیکون در صفحه اصلی نمایان است", "statusHidden": "⚪ آیکون در حال حاضر مخفی است", "imsakChk": "⏱️ نمایش ستون اختیاری «امساک» پیش از فجر در جدول و PDF", "imsakMinLbl": "دقیقه پیش از فجر (امساک)", "btnIcs": "📅 دانلود تقویم (.ics)", "needDateHint": "ℹ️ برای نمایش آیکون، تاریخ اول ماه رمضان را در تنظیمات انتخاب کنید.", "styleLbl": "🎨 قالب طراحی تقویم رمضان (صفحه و A4 PDF)", "stPearl": "۱. مرواریدی عاجی و طلایی عتیقه (پیشنهادی / کم‌مصرف)", "stEmerald": "۲. زمردی شاهانه و طلایی", "stNavy": "۳. سرمه‌ای شب و طلایی", "wmLbl": "💧 واترمارک پشت جدول", "wmLogo": "لوگوی مرکز (پیش‌فرض)", "wmOrn": "نقش هندسی اسلامی", "wmBoth": "لوگو + نقش اسلامی", "wmNone": "بدون واترمارک", "wmOpLbl": "شفافیت", "wmOpLow": "ملایم (۶٪)", "wmOpMid": "متعادل (۹٪)", "wmOpHigh": "واضح (۱۴٪)", "icoLbl": "✨ انتخاب آیکون سه‌بعدی دکمه رمضان (پیش‌فرض: شماره ۳)", "siteThLbl": "🌙 قالب فصلی رمضان برای کل سایت (با حفظ لوگوی مرکز)", "thOff": "خاموش (قالب عادی سایت)", "thNavy": "قالب دوم (ب): سرمه‌ای شاهانه و طلایی (پیشنهادی)", "thEmerald": "قالب اول (الف): زمردی روشن و طلایی", "tarLbl": "🕌 یادداشت زمان نماز تراویح (ترجمه خودکار به ۹ زبان — اختیاری):", "thPearl": "قالب سوم (ج): مرواریدی عاجی و طلایی", "autoSchChk": "🗓️ زمان‌بندی خودکار قالب رمضان بر اساس تاریخ شروع و پایان", "autoBefLbl": "روز پیش از ۱ رمضان", "autoAftLbl": "روز پس از پایان رمضان (عید)", "btnCard": "🎨 دانلود کارت تبریک (PNG)", "cardBgLbl": "🖼️ پس‌زمینه سفارشی کارت تبریک (اختیاری — برای طرح لوکس پیش‌فرض خالی بگذارید):", "cardBgReset": "↺ بازگشت به طرح پیش‌فرض", "thEid": "قالب چهارم (د): 🎉 عید فطر و قربان (زمردی فیروزه‌ای و ستاره‌ها — بدون فانوس)", "autoEidChk": "🎉 تغییر خودکار به قالب عید بلافاصله پس از پایان رمضان", "defRamCardLbl": "🎨 طرح پیش‌فرض کارت تبریک رمضان", "defEidCardLbl": "🎨 طرح پیش‌فرض کارت تبریک عید (بدون فانوس)", "eidWelLbl": "🎉 پیام تبریک عید (ترجمه خودکار به ۹ زبان):", "btnStudio": "🎨 باز کردن استودیو کارت‌ها", "rcChar": "۱. سرمه‌ای و ماندالا", "rcDome": "۲. مرواریدی مینیمال", "rcArch": "۳. مرواریدی و فانوس", "rcEm": "۴. زمردی شاهانه", "rcNav": "۵. سرمه‌ای شب", "ecEm": "۱. فیروزه‌ای و ستاره‌ها", "ecNav": "۲. سرمه‌ای و ستاره‌ها", "ecPrl": "۳. مرواریدی و طلایی", "showOrnChk": "🏮 نمایش فانوس‌های سه‌بعدی مستقل (رمضان) / هلال و ستاره (عید) در طرفین صفحه", "epHead": "🕌 اطلاعیه نماز عید فطر و قربان (تاریخ، ساعت و مکان)", "epEnChk": "✅ نمایش نوار اطلاع‌رسانی زمان و مکان نماز عید در بالای صفحه", "epDate": "تاریخ نماز عید", "epTakbir": "ساعت تکبیرات", "epTime": "ساعت نماز عید", "epLoc": "مکان برگزاری (ترجمه خودکار به ۹ زبان):", "epNote": "یادداشت اختیاری (مثلاً همراه داشتن سجاده — ۹ زبان):", "fitrBarChk": "💛 نمایش نوار یادآوری زکات فطره در پایین جدول رمضان (دریافت خودکار مبلغ)", "progChk": "🌙 نمایش برنامه افطاری جمعی / شب‌زنده‌داری در جدول رمضان", "progLbl": "متن برنامه افطاری / دهه آخر (ترجمه خودکار به ۹ زبان):", "epMapLbl": "لینک نقشه گوگل (اختیاری — در صورت خالی بودن از نشانی استفاده می‌شود):", "copyRamUrl": "🔗 کپی لینک مستقیم جدول رمضان", "copyCardUrl": "🔗 کپی لینک مستقیم استودیو کارت", "copiedOk": "✅ لینک مستقیم کپی شد!", "btnDiag": "🧪 تست چاپ و PDF", "eidOrnLbl": "✨ تزیینات عید در صفحه (هر ۴ طرح یا یکی):", "eidOrnMix": "✨ هر ۴ طرح با هم", "ramLanLbl": "🏮 فانوس‌های طلایی سه‌بعدی رمضان (هر دو یا یکی):", "ramLanMix": "✨ هر دو با هم", "mobOrnLbl": "📱 اندازه فانوس‌ها در موبایل:", "mobOrnNorm": "عادی (واضح)", "mobOrnSm": "کوچک (فشرده)", "mobOrnHide": "فقط در موبایل مخفی شود", "mobPrevHead": "📱 پیش‌نمایش زنده موبایل (390px)", "mobPrevHint": "پیش از ذخیره، با تغییر قالب، فانوس‌ها یا آیکون بلافاصله به‌روزرسانی می‌شود.", "mobPrevLight": "☀️ روز", "mobPrevDark": "🌙 شب", "mobPrevOff": "قالب عادی سایت", "stRuby": "🔴 یاقوت الحمرا و طلا (تیره)", "stLapis": "🔵 لاجورد دمشقی و صدف (تیره)", "stBronze": "🟤 برنز مملوکی و طلا (گرم)", "stSage": "🌿 مرمر عاجی و زلیج (روشن)", "thRuby": "🔴 رمضان: یاقوت الحمرا و طلا", "thLapis": "🔵 رمضان: لاجورد دمشقی و طلا", "thBronze": "🟤 رمضان: برنز مملوکی و طلا", "thSage": "🌿 رمضان: مرمر و زلیج (روشن)", "thEidAmethyst": "🟣 عید: ارغوانی شاهانه و طلا", "thEidRoseGold": "🌸 عید: مروارید و رزگلد (روشن)", "rcRuby": "🔴 یاقوت الحمرا", "rcTeal": "🦚 فیروزه‌ای عثمانی", "rcIvory": "🤍 عاجی و زمرد", "rcIndigo": "🌌 نیلی شب قدر", "rcSage": "🌿 مرمر و زلیج", "ecRuby": "🔴 عید یاقوتی", "ecTurq": "🦚 عید مروارید فیروزه‌ای", "ecSapphire": "🔵 عید لاجوردی", "quickApplyBtn": "⚡ اعمال سریع قالب و سبک جدول", "quickApplyOk": "✅ قالب و سبک جدول فوراً ذخیره و اعمال شد!", "ttPrevLbl": "پیش‌نمایش زنده سبک جدول:", "livePrevBtn": "👁️ پیش‌نمایش زنده روی سایت (پیش از ذخیره)", "livePrevTag": "👁️ حالت پیش‌نمایش زنده (ذخیره نشده):", "livePrevSave": "✅ ذخیره و اعمال فوری", "livePrevBack": "↩️ بازگشت به پنل", "livePrevCancel": "✖️ لغو و بازگردانی", "livePrevPrev": "◀ قبلی", "livePrevNext": "بعدی ▶", "livePrevModeDark": "🌙 شب", "livePrevModeLight": "☀️ روز", "swOff": "عادی", "swNavy": "سرمه‌ای", "swEmerald": "زمردی", "swPearl": "مروارید", "swRuby": "یاقوتی", "swLapis": "لاجورد", "swBronze": "برنزی", "swSage": "زلیج", "swEidEm": "عید زمرد", "swEidAm": "عید ارغوانی", "swEidRg": "عید رزگلد", "cardBgSavedSz": "پس‌زمینه سفارشی ذخیره‌شده", "cardBgDelBtn": "🗑️ حذف تصویر سفارشی", "autoIcoChk": "🔄 هماهنگ‌سازی خودکار آیکون با قالب انتخابی", "ttLivePrevBtn": "👁️ پیش‌نمایش زنده کل جدول (پیش از ذخیره)", "ttLivePrevTag": "👁️ پیش‌نمایش زنده جدول رمضان (ذخیره نشده):", "purePalChk": "🎨 فقط پالت رنگ (بدون بنر و تزئینات فصلی — برای تغییر رنگ در طول سال)", "purePalHint": "رنگ‌های قالب انتخابی را بدون بنر و فانوس رمضان/عید بر کل سایت اعمال می‌کند.", "swipeHint": "👆 برای تغییر قالب به چپ یا راست بکشید", "quickAutoOff": "✅ قالب ذخیره و فوراً فعال شد (زمان‌بندی خودکار خاموش شد تا همین الان نمایش داده شود)."}, "ps": {"head": "🌙 د رمضان ۳۰ ورځنی د لمانځه مهالوېش (د لومړۍ ورځې تایید)", "enableChk": "✅ د رمضان جدول فعال کړئ او آیکون یې د میاشتني جدول لاندې وښایاست", "hint": "د رمضان لومړۍ ورځ وټاکئ؛ سیسټم به په اوتومات ډول د Tawkit له مخې ۳۰ ورځني وختونه له رمضاني رنګونو، فانوسونو او A4 PDF سره چمتو کړي.", "startLbl": "د رمضان لومړۍ ورځ (۱ رمضان) *", "daysLbl": "د ورځو شمېر", "hijriLbl": "هجري کال (لکه 1448)", "welLbl": "د رمضان د مبارکۍ او ښه راغلاست پیغام (۹ ژبو ته ژباړل کېږي):", "btnSave": "💾 تایید او د رمضان جدول جوړول", "btnPrev": "👁️ سمدستي کتنه", "btnPdf": "⬇️ د رمضان PDF ډاونلوډ (A4)", "errDate": "⚠️ مهرباني وکړئ لومړی د ۱ رمضان نېټه وټاکئ.", "savedOk": "✅ د رمضان ۳۰ ورځنی مهالوېش تایید او په ۹ ژبو ثبت شو!", "statusVisible": "🟢 آیکون په اصلي پاڼه کې ښکاري", "statusHidden": "⚪ آیکون اوس پټ دی", "imsakChk": "⏱️ له سهاره مخکې د احتیاطي «امساک» ستون وښایاست", "imsakMinLbl": "له سهاره څو دقیقې مخکې", "btnIcs": "📅 کلیزه ډاونلوډ (.ics)", "needDateHint": "ℹ️ د آیکون د ښکارېدو لپاره په تنظیماتو کې د ۱ رمضان نېټه وټاکئ.", "styleLbl": "🎨 د رمضان مهالوېش ډیزاین بڼه (سکرین او A4 PDF)", "stPearl": "۱. مرغلري سپین او لرغونی طلايي (غوره / کم رنګ)", "stEmerald": "۲. شاهي زمردي شین او طلايي", "stNavy": "۳. شاهي تیاره آبي او طلايي", "wmLbl": "💧 د جدول شاته واټرمارک", "wmLogo": "د مرکز لوګو (اصلي)", "wmOrn": "اسلامي هندسي نقش", "wmBoth": "لوګو + اسلامي نقش", "wmNone": "بې واټرمارکه", "wmOpLbl": "روڼتیا", "wmOpLow": "سپک (۶٪)", "wmOpMid": "متوازن (۹٪)", "wmOpHigh": "روښانه (۱۴٪)", "icoLbl": "✨ د رمضان تڼۍ لپاره 3D آیکون وټاکئ (اصلي: #3)", "siteThLbl": "🌙 د ټول سایټ لپاره د رمضان بڼه (د مرکز لوګو خوندي پاتې کېږي)", "thOff": "بند (عادي بڼه)", "thNavy": "دویمه بڼه (ب): شاهي تیاره آبي او طلايي (غوره)", "thEmerald": "لومړۍ بڼه (الف): روښانه زمردي او طلايي", "tarLbl": "🕌 د تراویح لمانځه یادونه (۹ ژبو ته ژباړل کېږي — اختیاري):", "thPearl": "دریمه بڼه (ج): مرغلري سپین او طلايي", "autoSchChk": "🗓️ د رمضان بڼه د پیل او پای نېټو له مخې په اوتومات ډول تنظیم کړئ", "autoBefLbl": "له ۱ رمضان مخکې ورځې", "autoAftLbl": "له رمضان وروسته ورځې (اختر)", "btnCard": "🎨 د مبارکۍ کارت (PNG)", "cardBgLbl": "🖼️ د مبارکۍ کارت ځانګړی شاليد (اختیاري — د اصلي بڼې لپاره تش پرېږدئ):", "cardBgReset": "↺ اصلي بڼې ته ستنېدل", "thEid": "څلورمه بڼه (د): 🎉 کوچنی او لوی اختر (فیروزه‌يي زمرد او ستوري — بې فانوسه)", "autoEidChk": "🎉 د رمضان له پای ته رسېدو وروسته په اوتومات ډول د اختر بڼه فعالول", "defRamCardLbl": "🎨 د رمضان د مبارکۍ اصلي کارت", "defEidCardLbl": "🎨 د اختر د مبارکۍ اصلي کارت (بې فانوسه)", "eidWelLbl": "🎉 د اختر د مبارکۍ پیغام (۹ ژبو ته ژباړل کېږي):", "btnStudio": "🎨 د کارتونو سټوډیو پرانیستل", "rcChar": "۱. تور آبي او منډالا", "rcDome": "۲. مرغلري ګنبده", "rcArch": "۳. مرغلري او فانوس", "rcEm": "۴. شاهي زمردي", "rcNav": "۵. شاهي آبي", "ecEm": "۱. فیروزه‌يي او ستوري", "ecNav": "۲. آبي او ستوري", "ecPrl": "۳. مرغلري او طلايي", "showOrnChk": "🏮 د پاڼې په دواړو خواوو کې جلا 3D فانوسونه (رمضان) / د اختر ستوري وښایاست", "epHead": "🕌 د اختر د لمانځه خبرتیا (نېټه، وخت او ځای)", "epEnChk": "✅ د اصلي پاڼې په سر کې د اختر د لمانځه پټه وښایاست", "epDate": "د اختر لمانځه نېټه", "epTakbir": "د تکبیرونو وخت", "epTime": "د لمانځه وخت", "epLoc": "د لمانځه ځای (۹ ژبو ته ژباړل کېږي):", "epNote": "اختیاري یادونه (۹ ژبې):", "fitrBarChk": "💛 د رمضان مهالوېش لاندې د سرسایې یادونه وښایاست", "progChk": "🌙 په جدول کې د ګډ روژه ماتي / قیام اللیل پروګرام وښایاست", "progLbl": "د روژه ماتي / وروستۍ لسیزې پروګرام متن (۹ ژبو ته ژباړل کېږي):", "epMapLbl": "د ګوګل نقشې لینک (اختیاري):", "copyRamUrl": "🔗 د رمضان جدول مستقیم لینک کاپي کړئ", "copyCardUrl": "🔗 د کارتونو سټوډیو مستقیم لینک کاپي کړئ", "copiedOk": "✅ مستقیم لینک کاپي شو!", "btnDiag": "🧪 د چاپ او PDF ازموینه", "eidOrnLbl": "✨ د اختر زینتونه پر پاڼه (ټول ۴ یا یو):", "eidOrnMix": "✨ ټول ۴ یوځای", "ramLanLbl": "🏮 د رمضان 3D طلايي فانوسونه (دواړه یا یو):", "ramLanMix": "✨ دواړه یوځای", "mobOrnLbl": "📱 پر موبایل د فانوسونو کچه:", "mobOrnNorm": "عادي (څرګند)", "mobOrnSm": "وړه", "mobOrnHide": "یوازې پر موبایل پټول", "mobPrevHead": "📱 د موبایل ژوندۍ مخکتنه (390px)", "mobPrevHint": "د ثبتولو مخکې د بڼې، فانوسونو یا آیکون په بدلولو سره سمدستي تازه کېږي.", "mobPrevLight": "☀️ رڼا", "mobPrevDark": "🌙 تیاره", "mobPrevOff": "عادي بڼه", "stRuby": "🔴 د الحمرا یاقوت او سره زر (تیاره)", "stLapis": "🔵 دمشقي لاجورد او صدف (تیاره)", "stBronze": "🟤 مملوکي برونز او سره زر (تود)", "stSage": "🌿 مرمر او زلیج (روښانه)", "thRuby": "🔴 رمضان: د الحمرا یاقوت او سره زر", "thLapis": "🔵 رمضان: دمشقي لاجورد او سره زر", "thBronze": "🟤 رمضان: مملوکي برونز او سره زر", "thSage": "🌿 رمضان: مرمر او زلیج (روښانه)", "thEidAmethyst": "🟣 اختر: شاهي ارغواني او سره زر", "thEidRoseGold": "🌸 اختر: مرغلره او ګلابي زر (روښانه)", "rcRuby": "🔴 د الحمرا یاقوت", "rcTeal": "🦚 عثماني فیروزي", "rcIvory": "🤍 عاج او زمرد", "rcIndigo": "🌌 د قدر شپه نیلي", "rcSage": "🌿 مرمر او زلیج", "ecRuby": "🔴 د اختر یاقوت", "ecTurq": "🦚 اختر مرغلره فیروزي", "ecSapphire": "🔵 د اختر نیلم", "quickApplyBtn": "⚡ بڼه او مهالوېش سمدلاسه پلي کړئ", "quickApplyOk": "✅ بڼه او د مهالوېش سبک سمدلاسه خوندي او پلي شو!", "ttPrevLbl": "د مهالوېش سبک ژوندۍ مخکتنه:", "livePrevBtn": "👁️ له خوندي کولو مخکې پر سایټ ژوندۍ مخکتنه", "livePrevTag": "👁️ ژوندۍ مخکتنه (لا خوندي شوې نه ده):", "livePrevSave": "✅ خوندي او پلي کول", "livePrevBack": "↩️ پینل ته ستنېدل", "livePrevCancel": "✖️ لغوه او بېرته راوستل", "livePrevPrev": "◀ مخکینی", "livePrevNext": "راتلونکی ▶", "livePrevModeDark": "🌙 تیاره", "livePrevModeLight": "☀️ روښانه", "swOff": "عادي", "swNavy": "نيلي", "swEmerald": "زمرد", "swPearl": "مرغلره", "swRuby": "یاقوت", "swLapis": "لاجورد", "swBronze": "برونز", "swSage": "زلیج", "swEidEm": "اختر زمرد", "swEidAm": "اختر ارغواني", "swEidRg": "اختر ګلابي", "cardBgSavedSz": "خوندي شوی ځانګړی شالید", "cardBgDelBtn": "🗑️ ځانګړی انځور حذف کړئ", "autoIcoChk": "🔄 له ټاکل شوې بڼې سره آیکون په اتومات ډول بدل کړئ", "ttLivePrevBtn": "👁️ د بشپړ مهالوېش ژوندۍ مخکتنه (له خوندي کولو مخکې)", "ttLivePrevTag": "👁️ د بشپړ مهالوېش ژوندۍ مخکتنه (لا خوندي شوی نه دی):", "purePalChk": "🎨 یوازې د رنګونو بڼه (بې له بنر او موسمي انځورونو — د ټول کال لپاره)", "purePalHint": "د رمضان/اختر له بنر او فانوسونو پرته ټاکل شوي رنګونه پر ټول سایټ پلي کوي.", "swipeHint": "👆 د بڼې بدلولو لپاره ښي یا چپ ته کش کړئ", "quickAutoOff": "✅ بڼه خوندي او سمدستي فعاله شوه (اتومات مهالوېش بند شو ترڅو همدا اوس ښکاره شي)."}};
        const RM = RM9[lang] || RM9.nb;
        const rt = (s.ramadanTimetable && typeof s.ramadanTimetable === "object") ? s.ramadanTimetable : { enabled: false, startDate: "", days: 30, hijriYear: "1448", showImsak: false, imsakOffsetMin: 10, welcome: {} };
        const defW = (DEFAULT_RAMADAN_WELCOME && (DEFAULT_RAMADAN_WELCOME[lang] || DEFAULT_RAMADAN_WELCOME.nb)) || "";
        const curW = (rt.welcome && pickLang(rt.welcome, lang)) || defW;
        const visRamOn = !STORE.visibility || STORE.visibility.prayerRamadanBtn !== false;
        const isLiveVisible = !!(rt.enabled && visRamOn && /^\d{4}-\d{2}-\d{2}$/.test(String(rt.startDate || "").trim()));
        return `
          <div id="adm-sec-ramadan-timetable" style="margin-top:16px;padding:14px;border:1.5px solid #0F513D;border-radius:12px;background:linear-gradient(135deg,#f2faf6 0%,#fffdf5 100%);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <h4 style="margin:0;color:#0F513D;font-size:0.98rem;">${escapeHtml(RM.head)}</h4>
                <span class="ram-status-pill ${isLiveVisible ? "is-live" : "is-hidden"}">${escapeHtml(isLiveVisible ? RM.statusVisible : RM.statusHidden)}</span>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-gold btn-sm" id="set-ram-preview-btn">${escapeHtml(RM.btnPrev)}</button>
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-pdf-btn"><span id="lbl-adm-ram-pdf">${escapeHtml(RM.btnPdf)}</span></button>
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-ics-btn">${escapeHtml(RM.btnIcs)}</button>
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-card-btn"><span id="lbl-adm-ram-card">${escapeHtml(RM.btnStudio)}</span></button>
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-diag-btn">${escapeHtml(RM.btnDiag)}</button>
              </div>
            </div>
            <label style="display:flex;align-items:center;gap:9px;font-weight:800;font-size:0.88rem;color:#0F513D;cursor:pointer;margin-bottom:6px;">
              <input type="checkbox" id="set-ram-enabled" ${(rt.enabled && visRamOn) ? "checked" : ""} style="width:18px;height:18px;accent-color:#0F513D;" />
              <span>${escapeHtml(RM.enableChk)}</span>
            </label>
            <p style="margin:0 0 10px;font-size:0.8rem;color:#334155;">${escapeHtml(RM.hint)}</p>
            <div class="form-grid-3" style="gap:10px;margin-bottom:8px;">
              <div class="form-group" style="margin-bottom:4px;">
                <label style="font-weight:700;">${escapeHtml(RM.startLbl)}</label>
                <input type="date" id="set-ram-start" class="form-control" dir="ltr" value="${escapeHtml(rt.startDate || "")}" />
              </div>
              <div class="form-group" style="margin-bottom:4px;">
                <label style="font-weight:700;">${escapeHtml(RM.daysLbl)}</label>
                <select id="set-ram-days" class="form-control">
                  <option value="30" ${Number(rt.days) !== 29 ? "selected" : ""}>30</option>
                  <option value="29" ${Number(rt.days) === 29 ? "selected" : ""}>29</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:4px;">
                <label style="font-weight:700;">${escapeHtml(RM.hijriLbl)}</label>
                <input type="text" id="set-ram-hijri" class="form-control" dir="ltr" maxlength="12" value="${escapeHtml(rt.hijriYear || "1448")}" />
              </div>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:9px 11px;margin:8px 0 10px;border-radius:9px;background:#ffffff;border:1px solid #cbd7e6;">
              <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.84rem;color:var(--nks-navy-head);cursor:pointer;margin:0;">
                <input type="checkbox" id="set-ram-show-imsak" ${rt.showImsak ? "checked" : ""} style="width:17px;height:17px;accent-color:#0F513D;" />
                <span>${escapeHtml(RM.imsakChk)}</span>
              </label>
              <div style="display:flex;align-items:center;gap:6px;">
                <label for="set-ram-imsak-min" style="font-size:0.8rem;font-weight:700;margin:0;color:#475569;">${escapeHtml(RM.imsakMinLbl)}:</label>
                <input type="number" id="set-ram-imsak-min" class="form-control" dir="ltr" min="5" max="30" step="1" value="${escapeHtml(String(rt.imsakOffsetMin || 10))}" style="width:74px;padding:4px 8px;" />
              </div>
            </div>
                        <div class="form-grid-3" style="gap:10px;margin:8px 0;">
              <div class="form-group" style="margin-bottom:4px;">
                <label style="font-weight:700;font-size:0.82rem;">${escapeHtml(RM.styleLbl)}</label>
                <select id="set-ram-style" class="form-control">
                  <option value="pearl_gold" ${(rt.timetableStyle || "pearl_gold") === "pearl_gold" ? "selected" : ""}>${escapeHtml(RM.stPearl)}</option>
                  <option value="emerald_gold" ${rt.timetableStyle === "emerald_gold" ? "selected" : ""}>${escapeHtml(RM.stEmerald)}</option>
                  <option value="navy_gold" ${rt.timetableStyle === "navy_gold" ? "selected" : ""}>${escapeHtml(RM.stNavy)}</option>
                  <option value="alhambra_ruby" ${rt.timetableStyle === "alhambra_ruby" ? "selected" : ""}>${escapeHtml(RM.stRuby)}</option>
                  <option value="damascus_lapis" ${rt.timetableStyle === "damascus_lapis" ? "selected" : ""}>${escapeHtml(RM.stLapis)}</option>
                  <option value="mamluk_bronze" ${rt.timetableStyle === "mamluk_bronze" ? "selected" : ""}>${escapeHtml(RM.stBronze)}</option>
                  <option value="sage_zellige" ${rt.timetableStyle === "sage_zellige" ? "selected" : ""}>${escapeHtml(RM.stSage)}</option>
                </select>
                <div class="adm-tt-mini-prev" id="adm-tt-mini-prev" aria-label="${escapeHtml(RM.ttPrevLbl)}">
                  <div class="atmp-hdr" id="atmp-hdr"><span id="atmp-title">${escapeHtml(RM.ttPrevLbl)}</span></div>
                  <div class="atmp-row"><span id="atmp-th-a">${escapeHtml(tMain("fajr") || "Fajr")}</span><span id="atmp-th-mag">${escapeHtml(tMain("maghrib") || "Maghrib")}</span><span id="atmp-th-b">${escapeHtml(tMain("isha") || "Isha")}</span></div>
                </div>
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-tt-live-preview" style="margin-top:7px;width:100%;justify-content:center;" data-tag="${escapeHtml(RM.ttLivePrevTag)}" data-save="${escapeHtml(RM.livePrevSave)}" data-back="${escapeHtml(RM.livePrevBack)}" data-cancel="${escapeHtml(RM.livePrevCancel)}" data-prev="${escapeHtml(RM.livePrevPrev)}" data-next="${escapeHtml(RM.livePrevNext)}" data-md-dark="${escapeHtml(RM.livePrevModeDark)}" data-md-light="${escapeHtml(RM.livePrevModeLight)}">${escapeHtml(RM.ttLivePrevBtn)}</button>
              </div>
              <div class="form-group" style="margin-bottom:4px;">
                <label style="font-weight:700;font-size:0.82rem;">${escapeHtml(RM.wmLbl)}</label>
                <select id="set-ram-wm" class="form-control">
                  <option value="logo" ${(rt.watermarkMode || "logo") === "logo" ? "selected" : ""}>${escapeHtml(RM.wmLogo)}</option>
                  <option value="ornament" ${rt.watermarkMode === "ornament" ? "selected" : ""}>${escapeHtml(RM.wmOrn)}</option>
                  <option value="both" ${rt.watermarkMode === "both" ? "selected" : ""}>${escapeHtml(RM.wmBoth)}</option>
                  <option value="none" ${rt.watermarkMode === "none" ? "selected" : ""}>${escapeHtml(RM.wmNone)}</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:4px;">
                <label style="font-weight:700;font-size:0.82rem;">${escapeHtml(RM.wmOpLbl)}</label>
                <select id="set-ram-wm-op" class="form-control">
                  <option value="0.06" ${Number(rt.watermarkOpacity) <= 0.07 ? "selected" : ""}>${escapeHtml(RM.wmOpLow)}</option>
                  <option value="0.09" ${(!rt.watermarkOpacity || (Number(rt.watermarkOpacity) > 0.07 && Number(rt.watermarkOpacity) <= 0.11)) ? "selected" : ""}>${escapeHtml(RM.wmOpMid)}</option>
                  <option value="0.14" ${Number(rt.watermarkOpacity) > 0.11 ? "selected" : ""}>${escapeHtml(RM.wmOpHigh)}</option>
                </select>
              </div>
            </div>

            <div class="form-grid-2" style="gap:10px;margin:8px 0;">
              <div class="form-group" style="margin-bottom:4px;">
                <label style="font-weight:700;font-size:0.82rem;">${escapeHtml(RM.siteThLbl)}</label>
                <div class="adm-theme-swatch-grid" id="adm-theme-swatch-grid" role="group" aria-label="${escapeHtml(RM.siteThLbl)}">
                  ${[
                    ["off",          "#0b2239", "#155e75", "#d4a84e", RM.swOff],
                    ["navy_royal",   "#061322", "#123354", "#f6dc9b", RM.swNavy],
                    ["emerald_light","#07291f", "#14664d", "#d4a84e", RM.swEmerald],
                    ["pearl_gold",   "#fdfaf0", "#efe2c0", "#a67414", RM.swPearl],
                    ["alhambra_ruby","#2a0612", "#510716", "#e5c16c", RM.swRuby],
                    ["damascus_lapis","#0d2342","#1a4478", "#dbeafe", RM.swLapis],
                    ["mamluk_bronze","#2e190b", "#754624", "#f2c864", RM.swBronze],
                    ["sage_zellige", "#f5f7ee", "#dfe8d6", "#234a36", RM.swSage],
                    ["eid_emerald",  "#05322b", "#0f6e5c", "#fde68a", RM.swEidEm],
                    ["eid_amethyst", "#240928", "#4b1438", "#fde68a", RM.swEidAm],
                    ["eid_rosegold", "#fdf8f4", "#f2dcd2", "#6b1f38", RM.swEidRg],
                    ["national_17mai", "#00205b", "#ba0c2f", "#f6dc9b", ({ nb: "17. mai Klassisk", en: "17. mai Classic", ar: "17 مايو كلاسيكي", so: "17. mai Caadi", tr: "17 Mayıs Klasik", ku: "17. mai Klasîk", ur: "17 مئی کلاسک", fa: "۱۷ مه کلاسیک", ps: "۱۷ مه کلاسیک" })[lang] || "17. mai Klassisk"],
                    ["national_17mai_gold", "#5c091c", "#7a4d11", "#f2cc72", ({ nb: "17. mai Gull", en: "17. mai Gold", ar: "17 مايو ذهبي", so: "17. mai Dahab", tr: "17 Mayıs Altın", ku: "17. mai Zêrîn", ur: "17 مئی سنہری", fa: "۱۷ مه طلایی", ps: "۱۷ مه زرین" })[lang] || "17. mai Gull"],
                    ["national_17mai_ivory", "#faf6ec", "#ebe2cd", "#ba0c2f", ({ nb: "17. mai Lys", en: "17. mai Ivory", ar: "17 مايو عاجي فاتح", so: "17. mai Cad", tr: "17 Mayıs Fildişi", ku: "17. mai Spî", ur: "17 مئی عاجی", fa: "۱۷ مه عاجی", ps: "۱۷ مه سپین" })[lang] || "17. mai Lys"],
                    ["new_year_gold", "#0a0c12", "#2b200c", "#f6dc9b", ({ nb: "Nyttår Gull", en: "New Year Gold", ar: "رأس السنة ذهبي", so: "Sannadka Dahab", tr: "Yeni Yıl Altın", ku: "Sala Nû Zêrîn", ur: "نیا سال سنہری", fa: "سال نو طلایی", ps: "نوی کال زرین" })[lang] || "Nyttår Gull"],
                    ["new_year_indigo", "#06242b", "#0b4a46", "#ffe8a3", ({ nb: "Nyttår Indigo", en: "New Year Indigo", ar: "رأس السنة ملكي", so: "Sannadka Buluug", tr: "Yeni Yıl Çivit", ku: "Sala Nû Şîn", ur: "نیا سال شاہی", fa: "سال نو نیلی", ps: "نوی کال نیلي" })[lang] || "Nyttår Indigo"],
                    ["new_year_pearl", "#fbf6e8", "#eee4ca", "#9c6d12", ({ nb: "Nyttår Perle", en: "New Year Pearl", ar: "رأس السنة لؤلؤي", so: "Sannadka Luul", tr: "Yeni Yıl İnci", ku: "Sala Nû Mirwarî", ur: "نیا سال موتی", fa: "سال نو مرواریدی", ps: "نوی کال مرغلره" })[lang] || "Nyttår Perle"]
                  ].map(([val, c1, c2, acc, lbl]) => {
                    const isAct = (rt.siteTheme || "off") === val;
                    return `<button type="button" class="adm-th-swatch ${isAct ? "is-active" : ""}" data-sw-theme="${val}" aria-pressed="${isAct ? "true" : "false"}">
                      <span class="ats-chip" style="background:linear-gradient(135deg,${c1} 0%,${c2} 100%);border-color:${acc};"><i style="background:${acc};"></i></span>
                      <span class="ats-lbl">${escapeHtml(lbl)}</span>
                    </button>`;
                  }).join("")}
                </div>
                <select id="set-ram-site-theme" class="form-control">
                  <option value="off" ${(rt.siteTheme || "off") === "off" ? "selected" : ""}>${escapeHtml(RM.thOff)}</option>
                  <option value="navy_royal" ${rt.siteTheme === "navy_royal" ? "selected" : ""}>${escapeHtml(RM.thNavy)}</option>
                  <option value="emerald_light" ${rt.siteTheme === "emerald_light" ? "selected" : ""}>${escapeHtml(RM.thEmerald)}</option>
                  <option value="pearl_gold" ${rt.siteTheme === "pearl_gold" ? "selected" : ""}>${escapeHtml(RM.thPearl)}</option>
                  <option value="alhambra_ruby" ${rt.siteTheme === "alhambra_ruby" ? "selected" : ""}>${escapeHtml(RM.thRuby)}</option>
                  <option value="damascus_lapis" ${rt.siteTheme === "damascus_lapis" ? "selected" : ""}>${escapeHtml(RM.thLapis)}</option>
                  <option value="mamluk_bronze" ${rt.siteTheme === "mamluk_bronze" ? "selected" : ""}>${escapeHtml(RM.thBronze)}</option>
                  <option value="sage_zellige" ${rt.siteTheme === "sage_zellige" ? "selected" : ""}>${escapeHtml(RM.thSage)}</option>
                  <option value="eid_emerald" ${rt.siteTheme === "eid_emerald" ? "selected" : ""}>${escapeHtml(RM.thEid)}</option>
                  <option value="eid_amethyst" ${rt.siteTheme === "eid_amethyst" ? "selected" : ""}>${escapeHtml(RM.thEidAmethyst)}</option>
                  <option value="eid_rosegold" ${rt.siteTheme === "eid_rosegold" ? "selected" : ""}>${escapeHtml(RM.thEidRoseGold)}</option>
                  <option value="national_17mai" ${rt.siteTheme === "national_17mai" ? "selected" : ""}>${escapeHtml(({ nb: "🇳🇴 17. mai (1) — Klassisk Marineblå & Rød", en: "🇳🇴 17. mai (1) — Classic Royal Navy & Crimson", ar: "🇳🇴 17 مايو (نموذج 1) — الكحلي الملكي والأحمر", so: "🇳🇴 17. mai (1) — Buluug & Cas", tr: "🇳🇴 17 Mayıs (1) — Klasik Lacivert & Kırmızı", ku: "🇳🇴 17. mai (1) — Klasîk", ur: "🇳🇴 17 مئی (ماڈل 1) — شاہی نیلا اور سرخ", fa: "🇳🇴 ۱۷ مه (مدل ۱) — سرمه‌ای و قرمز کلاسیک", ps: "🇳🇴 ۱۷ مه (موډل ۱) — کلاسیک" })[lang] || "🇳🇴 17. mai (1)")}</option>
                  <option value="national_17mai_gold" ${rt.siteTheme === "national_17mai_gold" ? "selected" : ""}>${escapeHtml(({ nb: "🇳🇴 17. mai (2) — Festlig Gull & Bånd", en: "🇳🇴 17. mai (2) — Golden Festive Nordic", ar: "🇳🇴 17 مايو (نموذج 2) — العنابي الاحتفالي والذهب العتيق", so: "🇳🇴 17. mai (2) — Dahab", tr: "🇳🇴 17 Mayıs (2) — Altın Şenlik", ku: "🇳🇴 17. mai (2) — Zêrîn", ur: "🇳🇴 17 مئی (ماڈل 2) — سنہری تہوار", fa: "🇳🇴 ۱۷ مه (مدل ۲) — طلایی جشن", ps: "🇳🇴 ۱۷ مه (موډل ۲) — زرین" })[lang] || "🇳🇴 17. mai (2)")}</option>
                  <option value="national_17mai_ivory" ${rt.siteTheme === "national_17mai_ivory" ? "selected" : ""}>${escapeHtml(({ nb: "🇳🇴 17. mai (3) — Lys Elfenben & Flaggbånd", en: "🇳🇴 17. mai (3) — Light Ivory & Nordic Ribbon", ar: "🇳🇴 17 مايو (نموذج 3) — العاجي الفاتح والشريط النرويجي", so: "🇳🇴 17. mai (3) — Cad & Iftiin", tr: "🇳🇴 17 Mayıs (3) — Açık Fildişi", ku: "🇳🇴 17. mai (3) — Spî û Ronahî", ur: "🇳🇴 17 مئی (ماڈل 3) — روشن عاجی", fa: "🇳🇴 ۱۷ مه (مدل ۳) — عاجی روشن", ps: "🇳🇴 ۱۷ مه (موډل ۳) — روښانه سپین" })[lang] || "🇳🇴 17. mai (3)")}</option>
                  <option value="new_year_gold" ${rt.siteTheme === "new_year_gold" ? "selected" : ""}>${escapeHtml(({ nb: "✨ Nyttår 2027 (1) — Midnatt Gull", en: "✨ New Year 2027 (1) — Midnight Celestial Gold", ar: "✨ رأس السنة 2027 (نموذج 1) — الأسود الفلكي والذهب اللامع", so: "✨ Sannadka 2027 (1) — Dahab", tr: "✨ Yeni Yıl 2027 (1) — Gece Yarısı Altın", ku: "✨ Sala Nû 2027 (1) — Zêrîn", ur: "✨ نیا سال 2027 (ماڈل 1) — سنہری نصف شب", fa: "✨ سال نو ۲۰۲۷ (مدل ۱) — طلایی نیمه‌شب", ps: "✨ نوی کال ۲۰۲۷ (موډل ۱) — زرین" })[lang] || "✨ Nyttår 2027 (1)")}</option>
                  <option value="new_year_indigo" ${rt.siteTheme === "new_year_indigo" ? "selected" : ""}>${escapeHtml(({ nb: "✨ Nyttår 2027 (2) — Kongeblå Indigo & Champagne", en: "✨ New Year 2027 (2) — Royal Indigo & Champagne", ar: "✨ رأس السنة 2027 (نموذج 2) — شفق هارستاد القطبي والبلاتين", so: "✨ Sannadka 2027 (2) — Buluug", tr: "✨ Yeni Yıl 2027 (2) — Kraliyet Çiviti", ku: "✨ Sala Nû 2027 (2) — Şînê Şahane", ur: "✨ نیا سال 2027 (ماڈل 2) — شاہی انڈیگو", fa: "✨ سال نو ۲۰۲۷ (مدل ۲) — نیلی سلطنتی", ps: "✨ نوی کال ۲۰۲۷ (موډل ۲) — شاهي نیلي" })[lang] || "✨ Nyttår 2027 (2)")}</option>
                  <option value="new_year_pearl" ${rt.siteTheme === "new_year_pearl" ? "selected" : ""}>${escapeHtml(({ nb: "✨ Nyttår 2027 (3) — Lys Perle & Antikk Gull", en: "✨ New Year 2027 (3) — Light Pearl & Antique Gold", ar: "✨ رأس السنة 2027 (نموذج 3) — اللؤلؤي الفاتح والذهب العتيق", so: "✨ Sannadka 2027 (3) — Luul Cad", tr: "✨ Yeni Yıl 2027 (3) — Açık İnci & Altın", ku: "✨ Sala Nû 2027 (3) — Mirwarî", ur: "✨ نیا سال 2027 (ماڈل 3) — روشن موتی", fa: "✨ سال نو ۲۰۲۷ (مدل ۳) — مرواریدی روشن", ps: "✨ نوی کال ۲۰۲۷ (موډل ۳) — روښانه مرغلره" })[lang] || "✨ Nyttår 2027 (3)")}</option>
                </select>
                <div class="adm-pure-pal-box">
                  <label style="display:flex;align-items:flex-start;gap:7px;font-weight:800;font-size:0.79rem;color:var(--nks-navy-head);cursor:pointer;margin:0;">
                    <input type="checkbox" id="set-ram-pure-palette" ${rt.siteThemePurePalette ? "checked" : ""} style="width:16px;height:16px;margin-top:2px;accent-color:#c99738;flex-shrink:0;" />
                    <span>${escapeHtml(RM.purePalChk)}</span>
                  </label>
                  <small style="display:block;margin-top:3px;font-size:0.72rem;color:var(--ink-muted);">${escapeHtml(RM.purePalHint)}</small>
                </div>
                <div style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-gold btn-sm" id="set-ram-quick-apply" data-ok-msg="${escapeHtml(RM.quickApplyOk)}" data-auto-off-msg="${escapeHtml(RM.quickAutoOff)}">${escapeHtml(RM.quickApplyBtn)}</button>
                  <button type="button" class="btn btn-outline btn-sm" id="set-ram-live-preview" data-tag="${escapeHtml(RM.livePrevTag)}" data-save="${escapeHtml(RM.livePrevSave)}" data-back="${escapeHtml(RM.livePrevBack)}" data-cancel="${escapeHtml(RM.livePrevCancel)}" data-prev="${escapeHtml(RM.livePrevPrev)}" data-next="${escapeHtml(RM.livePrevNext)}" data-md-dark="${escapeHtml(RM.livePrevModeDark)}" data-md-light="${escapeHtml(RM.livePrevModeLight)}">${escapeHtml(RM.livePrevBtn)}</button>
                  <span id="set-ram-quick-status" style="font-size:0.78rem;font-weight:700;color:var(--nks-success-ink,#065f46);display:none;"></span>
                </div>
                <div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:#ffffff;border:1px solid #cbd7e6;">
                  <label style="display:flex;align-items:center;gap:7px;font-weight:700;font-size:0.79rem;color:var(--nks-navy-head);cursor:pointer;margin-bottom:6px;">
                    <input type="checkbox" id="set-ram-auto-sched" ${rt.autoScheduleTheme ? "checked" : ""} style="width:16px;height:16px;accent-color:#0F513D;" />
                    <span>${escapeHtml(RM.autoSchChk)}</span>
                  </label>
                  <label style="display:flex;align-items:center;gap:7px;font-weight:700;font-size:0.77rem;color:#7a520b;cursor:pointer;margin-bottom:6px;">
                    <input type="checkbox" id="set-ram-show-orn" ${rt.showFloatingOrnaments !== false ? "checked" : ""} style="width:15px;height:15px;accent-color:#c99738;" />
                    <span>${escapeHtml(RM.showOrnChk)}</span>
                  </label>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:4px 0 8px;">
                    <label for="set-ram-mob-orn-size" style="font-size:0.76rem;font-weight:700;color:#334155;margin:0;">${escapeHtml(RM.mobOrnLbl)}</label>
                    <select id="set-ram-mob-orn-size" class="form-control" style="width:auto;min-width:150px;padding:3px 8px;font-size:0.77rem;height:auto;">
                      <option value="normal" ${(rt.mobileLanternSize || "normal") === "normal" ? "selected" : ""}>${escapeHtml(RM.mobOrnNorm)}</option>
                      <option value="small" ${rt.mobileLanternSize === "small" ? "selected" : ""}>${escapeHtml(RM.mobOrnSm)}</option>
                      <option value="hidden" ${rt.mobileLanternSize === "hidden" ? "selected" : ""}>${escapeHtml(RM.mobOrnHide)}</option>
                    </select>
                  </div>
                                    <label style="display:flex;align-items:center;gap:7px;font-weight:700;font-size:0.77rem;color:#0F513D;cursor:pointer;margin-bottom:6px;">
                    <input type="checkbox" id="set-ram-auto-eid" ${rt.autoSwitchToEid !== false ? "checked" : ""} style="width:15px;height:15px;accent-color:#0F513D;" />
                    <span>${escapeHtml(RM.autoEidChk)}</span>
                  </label>
                                    <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;font-size:0.76rem;color:#475569;">
                    <label style="display:flex;align-items:center;gap:5px;margin:0;"><span>${escapeHtml(RM.autoBefLbl)}:</span><input type="number" id="set-ram-auto-bef" class="form-control" dir="ltr" min="0" max="14" value="${escapeHtml(String(rt.autoDaysBefore != null ? rt.autoDaysBefore : 3))}" style="width:58px;padding:2px 6px;" /></label>
                    <label style="display:flex;align-items:center;gap:5px;margin:0;"><span>${escapeHtml(RM.autoAftLbl)}:</span><input type="number" id="set-ram-auto-aft" class="form-control" dir="ltr" min="0" max="14" value="${escapeHtml(String(rt.autoDaysAfter != null ? rt.autoDaysAfter : 4))}" style="width:58px;padding:2px 6px;" /></label>
                  </div>
                </div>
              </div>
              <div class="form-group" style="margin-bottom:4px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <label style="font-weight:700;font-size:0.82rem;margin:0;">${escapeHtml(RM.icoLbl)}</label>
                  <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.75rem;font-weight:700;color:var(--nks-navy-head);cursor:pointer;margin:0;">
                    <input type="checkbox" id="set-ram-auto-icon" ${rt.autoSyncIconWithTheme ? "checked" : ""} style="width:14px;height:14px;accent-color:#c99738;" />
                    <span>${escapeHtml(RM.autoIcoChk)}</span>
                  </label>
                </div>
                <div class="adm-ram-icon-picker" id="set-ram-icon-picker">
                  ${["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].map((ic) => {
                    const curIco = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(String(rt.iconStyle || "")) ? String(rt.iconStyle) : "3";
                    return `<label class="adm-ram-ico-opt ${curIco === ic ? "is-selected" : ""}"><input type="radio" name="set-ram-icon-radio" value="${ic}" ${curIco === ic ? "checked" : ""} /><img src="images/ramadan-icon-${ic}.webp?v=12.22" alt="#${ic}" width="44" height="44" loading="lazy" decoding="async" /><span>#${ic}</span></label>`;
                  }).join("")}
                </div>
                <label style="font-weight:700;font-size:0.8rem;margin-top:8px;display:block;">${escapeHtml(RM.ramLanLbl)}</label>
                <div class="adm-ram-icon-picker adm-ram-lantern-picker" id="set-ram-lantern-picker">
                  ${(() => {
                    const curRl = ["mix", "1", "2"].includes(String(rt.ramadanLanternStyle || "")) ? String(rt.ramadanLanternStyle) : "mix";
                    const mixOpt = `<label class="adm-ram-ico-opt adm-eid-mix-opt ${curRl === "mix" ? "is-selected" : ""}"><input type="radio" name="set-ram-lan-radio" value="mix" ${curRl === "mix" ? "checked" : ""} /><span>${escapeHtml(RM.ramLanMix)}</span></label>`;
                    const numOpts = ["1", "2"].map((rl) =>
                      `<label class="adm-ram-ico-opt ${curRl === rl ? "is-selected" : ""}"><input type="radio" name="set-ram-lan-radio" value="${rl}" ${curRl === rl ? "checked" : ""} /><img src="images/ramadan-lantern-gold-${rl}.webp?v=12.22" alt="Gold Lantern ${rl}" width="22" height="44" loading="lazy" /></label>`
                    ).join("");
                    return mixOpt + numOpts;
                  })()}
                </div>
                <label style="font-weight:700;font-size:0.8rem;margin-top:8px;display:block;">${escapeHtml(RM.eidOrnLbl)}</label>
                <div class="adm-ram-icon-picker adm-eid-orn-picker" id="set-eid-orn-picker">
                  ${(() => {
                    const curEo = ["mix", "1", "2", "3", "4"].includes(String(rt.eidOrnamentStyle || "")) ? String(rt.eidOrnamentStyle) : "mix";
                    const mixOpt = `<label class="adm-ram-ico-opt adm-eid-mix-opt ${curEo === "mix" ? "is-selected" : ""}"><input type="radio" name="set-eid-orn-radio" value="mix" ${curEo === "mix" ? "checked" : ""} /><span>${escapeHtml(RM.eidOrnMix)}</span></label>`;
                    const numOpts = ["1", "2", "3", "4"].map((eo) =>
                      `<label class="adm-ram-ico-opt ${curEo === eo ? "is-selected" : ""}"><input type="radio" name="set-eid-orn-radio" value="${eo}" ${curEo === eo ? "checked" : ""} /><img src="images/eid-ornament-${eo}.webp?v=12.22" alt="Eid Ornament ${eo}" width="38" height="38" loading="lazy" /></label>`
                    ).join("");
                    return mixOpt + numOpts;
                  })()}
                </div>
                <label style="font-weight:700;font-size:0.8rem;margin-top:10px;display:block;">${escapeHtml(({ nb: "🇳🇴 17. mai hilsenkort-ikon (vises kun når temaet er aktivt)", en: "🇳🇴 17. mai Greeting Card Icon (shown only while theme is active)", ar: "🇳🇴 أيقونة بطاقة تهنئة 17 مايو (تظهر فقط مع النمط وتختفي بانتهائه)", so: "🇳🇴 Astaanta Kaarka 17. mai", tr: "🇳🇴 17 Mayıs Tebrik Kartı İkonu", ku: "🇳🇴 Îkona Karta 17. mai", ur: "🇳🇴 17 مئی مبارکباد کارڈ آئیکن", fa: "🇳🇴 آیکون کارت تبریک ۱۷ مه", ps: "🇳🇴 د ۱۷ مې د مبارکۍ کارت آیکون" })[lang] || "🇳🇴 17. mai hilsenkort-ikon")}</label>
                <div class="adm-ram-icon-picker" id="set-17mai-icon-picker">
                  ${["1", "2", "3"].map((ic) => {
                    const cur17 = ["1", "2", "3"].includes(String(rt.civic17MaiIconStyle || "")) ? String(rt.civic17MaiIconStyle) : "1";
                    return `<label class="adm-ram-ico-opt ${cur17 === ic ? "is-selected" : ""}"><input type="radio" name="set-17mai-icon-radio" value="${ic}" ${cur17 === ic ? "checked" : ""} /><img src="images/icon-17mai-${ic}.webp?v=12.22" alt="17. mai #${ic}" width="44" height="44" loading="lazy" decoding="async" /><span>#${ic}</span></label>`;
                  }).join("")}
                </div>
                <label style="font-weight:700;font-size:0.8rem;margin-top:8px;display:block;">${escapeHtml(({ nb: "✨ Nyttår hilsenkort-ikon (vises kun når temaet er aktivt)", en: "✨ New Year Greeting Card Icon (shown only while theme is active)", ar: "✨ أيقونة بطاقة تهنئة رأس السنة (تظهر فقط مع النمط وتختفي بانتهائه)", so: "✨ Astaanta Kaarka Sannadka Cusub", tr: "✨ Yeni Yıl Tebrik Kartı İkonu", ku: "✨ Îkona Karta Sala Nû", ur: "✨ نیا سال مبارکباد کارڈ آئیکن", fa: "✨ آیکون کارت تبریک سال نو", ps: "✨ د نوي کال د مبارکۍ کارت آیکون" })[lang] || "✨ Nyttår hilsenkort-ikon")}</label>
                <div class="adm-ram-icon-picker" id="set-newyear-icon-picker">
                  ${["1", "2", "3"].map((ic) => {
                    const curNy = ["1", "2", "3"].includes(String(rt.civicNewYearIconStyle || "")) ? String(rt.civicNewYearIconStyle) : "1";
                    return `<label class="adm-ram-ico-opt ${curNy === ic ? "is-selected" : ""}"><input type="radio" name="set-newyear-icon-radio" value="${ic}" ${curNy === ic ? "checked" : ""} /><img src="images/icon-newyear-${ic}.webp?v=12.22" alt="New Year #${ic}" width="44" height="44" loading="lazy" decoding="async" /><span>#${ic}</span></label>`;
                  }).join("")}
                </div>
                <div class="form-grid-2" style="gap:10px;margin-top:10px;">
                  <div class="form-group" style="margin:0;">
                    <label for="set-ram-orn-display-size" style="font-weight:700;font-size:0.8rem;display:block;">${escapeHtml(({ nb: "🏮 Størrelse på hengende dekorasjoner", en: "🏮 Hanging Ornaments Size", ar: "🏮 حجم الأجسام المتحركة تحت الترويسة", so: "🏮 Cabbirka qurxinta laalaadda", tr: "🏮 Üst Dekorasyon Boyutu", ku: "🏮 Mezinahiya Xemlên Daliqandî", ur: "🏮 ہیڈر کے نیچے آرائش کا سائز", fa: "🏮 اندازه تزئینات متحرک زیر سربرگ", ps: "🏮 د سرلیک لاندې خوځنده ښکلا کچه" })[lang] || "🏮 Hanging Ornaments Size")}</label>
                    <select id="set-ram-orn-display-size" class="form-control">
                      <option value="large" ${(rt.ornamentDisplaySize || "large") === "large" ? "selected" : ""}>${escapeHtml(({ nb: "Stor og tydelig (Anbefalt)", en: "Large & Clear (Recommended)", ar: "كبير وواضح (موصى به)", so: "Weyn oo cad", tr: "Büyük ve Net", ku: "Mezin û Zelal", ur: "بڑا اور واضح", fa: "بزرگ و واضح (پیشنهادی)", ps: "لوی او روښانه" })[lang] || "Large & Clear")}</option>
                      <option value="medium" ${rt.ornamentDisplaySize === "medium" ? "selected" : ""}>${escapeHtml(({ nb: "Middels / Klassisk", en: "Medium / Classic", ar: "متوسط / كلاسيكي", so: "Dhexdhexaad", tr: "Orta / Klasik", ku: "Navîn / Klasîk", ur: "درمیانہ / کلاسک", fa: "متوسط / کلاسیک", ps: "منځنی / کلاسیک" })[lang] || "Medium")}</option>
                    </select>
                  </div>
                  <div class="form-group" style="margin:0;">
                    <label for="set-ram-emblem-spin" style="font-weight:700;font-size:0.8rem;display:block;">${escapeHtml(({ nb: "🔄 Rotasjonshastighet (3D-emblem)", en: "🔄 3D Community Emblem Rotation", ar: "🔄 سرعة دوران شعار المجتمع المجسم", so: "🔄 Xawaaraha wareegga astaanta 3D", tr: "🔄 3D Amblem Dönüş Hızı", ku: "🔄 Leza Zivirîna Logoya 3D", ur: "🔄 3D کمیونٹی لوگو کی گردش", fa: "🔄 سرعت چرخش نشان سه‌بعدی مرکز", ps: "🔄 د 3D نښان د څرخېدو چټکتیا" })[lang] || "🔄 3D Emblem Rotation")}</label>
                    <select id="set-ram-emblem-spin" class="form-control">
                      <option value="normal" ${(rt.emblemSpinSpeed || "normal") === "normal" ? "selected" : ""}>${escapeHtml(({ nb: "Normal (9s)", en: "Normal (9s)", ar: "متوازن (9 ثوانٍ)", so: "Caadi (9s)", tr: "Normal (9sn)", ku: "Asayî (9ç)", ur: "نارمل (9 سیکنڈ)", fa: "معمولی (9 ثانیه)", ps: "عادي (9 ثانیې)" })[lang] || "Normal")}</option>
                      <option value="slow" ${rt.emblemSpinSpeed === "slow" ? "selected" : ""}>${escapeHtml(({ nb: "Rolig (14s)", en: "Slow & Calm (14s)", ar: "هادئ وبطيء (14 ثانية)", so: "Gaabis (14s)", tr: "Yavaş ve Sakin (14sn)", ku: "Hêdî (14ç)", ur: "آہستہ (14 سیکنڈ)", fa: "آرام (14 ثانیه)", ps: "ورو (14 ثانیې)" })[lang] || "Slow")}</option>
                      <option value="fast" ${rt.emblemSpinSpeed === "fast" ? "selected" : ""}>${escapeHtml(({ nb: "Livlig (5s)", en: "Lively (5s)", ar: "سريع (5 ثوانٍ)", so: "Degdeg (5s)", tr: "Hızlı (5sn)", ku: "Bilez (5ç)", ur: "تیز (5 سیکنڈ)", fa: "تند (5 ثانیه)", ps: "چټک (5 ثانیې)" })[lang] || "Fast")}</option>
                      <option value="off" ${rt.emblemSpinSpeed === "off" ? "selected" : ""}>${escapeHtml(({ nb: "Fast (ingen rotasjon)", en: "Static (No Rotation)", ar: "ثابت (إيقاف الدوران)", so: "Joogto (wareeg la'aan)", tr: "Sabit (Dönüş Yok)", ku: "Sabît (Bê zivirîn)", ur: "ساکن (بغیر گردش)", fa: "ثابت (بدون چرخش)", ps: "ثابت (بې څرخېدو)" })[lang] || "Static")}</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div class="adm-mob-prev-wrap" id="adm-ram-mob-prev-wrap">
              <div class="adm-mob-prev-head">
                <div>
                  <strong>${escapeHtml(RM.mobPrevHead)}</strong>
                  <div class="adm-mob-prev-hint">${escapeHtml(RM.mobPrevHint)}</div>
                </div>
                <div class="adm-mob-prev-mode-btns">
                  <button type="button" class="btn btn-primary btn-sm" id="adm-mob-prev-light" data-mp-mode="light">${escapeHtml(RM.mobPrevLight)}</button>
                  <button type="button" class="btn btn-outline btn-sm" id="adm-mob-prev-dark" data-mp-mode="dark">${escapeHtml(RM.mobPrevDark)}</button>
                </div>
              </div>
              <div class="adm-mob-phone-shell" id="adm-ram-mob-phone" data-prev-theme="${escapeHtml(rt.siteTheme || "off")}" data-prev-mode="light" dir="${["ar","ur","fa","ps"].includes(lang) ? "rtl" : "ltr"}">
                <div class="amp-header">
                  <div class="amp-brand"><img src="images/logo-round.webp?v=12.22" alt="" width="24" height="24" /><span class="nks-wordmark-mask is-amp-wm" aria-hidden="true"></span></div>
                  <div class="amp-hdr-btns"><span>☰</span></div>
                </div>
                <div class="amp-banner" id="amp-banner" style="display:none;">
                  <img src="images/banner-cap-navy-l.webp?v=12.22" id="amp-cap-l" class="amp-cap is-l" alt="" />
                  <img src="images/banner-cap-navy-r.webp?v=12.22" id="amp-cap-r" class="amp-cap is-r" alt="" />
                  <div class="amp-banner-txt"><div class="amp-banner-callig-row"><img src="images/ramadan-crescent-karem-gold.webp?v=12.22" id="amp-ban-crescent" class="amp-ban-crescent" alt="رمضان كريم" width="24" height="26" /><span class="ram-sb-callig-mask is-amp-callig" id="amp-ban-callig" aria-hidden="true"></span><span class="ram-sb-eid-callig-mask is-amp-callig" id="amp-ban-eid-callig" aria-hidden="true"></span><span class="civic-callig-mask is-ny-mask is-amp-callig" id="amp-ban-ny-callig" style="display:none;" aria-hidden="true"></span><span class="civic-callig-mask is-mai-mask is-amp-callig" id="amp-ban-mai-callig" style="display:none;" aria-hidden="true"></span></div><strong id="amp-ban-title">مبارك عليكم الشهر</strong><span class="nks-wordmark-mask is-amp-sub-wm" aria-hidden="true"></span></div>
                </div>
                <div class="amp-orn-stage" id="amp-orn-stage" style="display:none;">
                  <div class="amp-orn-pair"><img src="images/ramadan-lantern-gold-1.webp?v=12.22" id="amp-o1" alt="" /><img src="images/ramadan-lantern-gold-2.webp?v=12.22" id="amp-o2" alt="" /></div>
                  <div class="amp-orn-pair"><img src="images/ramadan-lantern-gold-1.webp?v=12.22" id="amp-o3" alt="" /><img src="images/ramadan-lantern-gold-2.webp?v=12.22" id="amp-o4" alt="" /></div>
                </div>
                <div class="amp-prayer-card" id="amp-prayer-card">
                  <div class="amp-pc-top">
                    <div><div class="amp-pc-title">${escapeHtml(tMain("prayerTitle") || "Bønnetider")}</div><div class="amp-pc-hijri">🌙 15 Ramadan 1448</div></div>
                    <div class="amp-pc-clock" dir="ltr">18:45:12</div>
                  </div>
                  <div class="amp-pc-row"><span>${escapeHtml(tMain("fajr") || "Fajr")}</span><strong dir="ltr">04:58</strong></div>
                  <div class="amp-pc-row is-iftar" id="amp-iftar-row"><span>🌙 ${escapeHtml(tMain("maghrib") || "Maghrib")} <em class="amp-iftar-tag">${escapeHtml(({nb:"Iftar",en:"Iftar",ar:"الإفطار",so:"Afur",tr:"İftar",ku:"Îftar",ur:"افطار",fa:"افطار",ps:"روژه مات"})[lang] || "Iftar")}</em></span><strong dir="ltr">18:52</strong></div>
                  <div class="amp-pc-row"><span>${escapeHtml(tMain("isha") || "Isha")}</span><strong dir="ltr">20:30</strong></div>
                  <div class="amp-pc-ram-btn" id="amp-ram-btn"><img src="images/ramadan-icon-${escapeHtml(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(String(rt.iconStyle||"")) ? String(rt.iconStyle) : "3")}.webp?v=12.22" id="amp-ram-ico" alt="" width="34" height="34" /><span>${escapeHtml(tMain("ramadanPlanBtn") || (({nb:"Ramadan-plan",en:"Ramadan",ar:"إمساكية رمضان",so:"Ramadaan",tr:"İmsakiye",ku:"Îmsakiye",ur:"رمضان امساکیہ",fa:"امساکیه رمضان",ps:"رمضان مهالوېش"})[lang] || "Ramadan"))}</span></div>
                </div>
                <div class="amp-footer" id="amp-footer">
                  <span>${escapeHtml(tMain("footerOrgName") || "Nor Kultursenter")} • Strandgata 19, Harstad</span>
                </div>
              </div>
              <div class="adm-mob-prev-status" id="amp-status-lbl" data-off-txt="${escapeHtml(RM.mobPrevOff)}"></div>
            </div>
                        <div class="form-group">
              <label style="font-weight:700;">${escapeHtml(RM.welLbl)} (${lang.toUpperCase()})</label>
              <textarea id="set-ram-welcome" rows="2" class="form-control">${escapeHtml(curW)}</textarea>
            </div>
            <div class="form-group">
              <label style="font-weight:700;">${escapeHtml(RM.eidWelLbl)} (${lang.toUpperCase()})</label>
              <textarea id="set-ram-eid-welcome" rows="2" class="form-control">${escapeHtml((rt.eidGreeting && pickLang(rt.eidGreeting, lang)) || (DEFAULT_EID_GREETING && (DEFAULT_EID_GREETING[lang] || DEFAULT_EID_GREETING.nb)) || "")}</textarea>
            </div>
            <div class="form-grid-2" style="gap:10px;margin-bottom:8px;">
              <div class="form-group" style="margin-bottom:4px;">
                <label style="font-weight:700;font-size:0.82rem;">${escapeHtml(RM.defRamCardLbl)}</label>
                <select id="set-ram-def-card" class="form-control">
                  <option value="ram_charcoal" ${(rt.defaultRamCard || "ram_charcoal") === "ram_charcoal" ? "selected" : ""}>${escapeHtml(RM.rcChar)}</option>
                  <option value="ram_pearl_dome" ${rt.defaultRamCard === "ram_pearl_dome" ? "selected" : ""}>${escapeHtml(RM.rcDome)}</option>
                  <option value="ram_pearl_arch" ${rt.defaultRamCard === "ram_pearl_arch" ? "selected" : ""}>${escapeHtml(RM.rcArch)}</option>
                  <option value="ram_emerald" ${rt.defaultRamCard === "ram_emerald" ? "selected" : ""}>${escapeHtml(RM.rcEm)}</option>
                  <option value="ram_navy" ${rt.defaultRamCard === "ram_navy" ? "selected" : ""}>${escapeHtml(RM.rcNav)}</option>
                  <option value="ram_ruby" ${rt.defaultRamCard === "ram_ruby" ? "selected" : ""}>${escapeHtml(RM.rcRuby)}</option>
                  <option value="ram_teal" ${rt.defaultRamCard === "ram_teal" ? "selected" : ""}>${escapeHtml(RM.rcTeal)}</option>
                  <option value="ram_ivory" ${rt.defaultRamCard === "ram_ivory" ? "selected" : ""}>${escapeHtml(RM.rcIvory)}</option>
                  <option value="ram_indigo" ${rt.defaultRamCard === "ram_indigo" ? "selected" : ""}>${escapeHtml(RM.rcIndigo)}</option>
                  <option value="ram_sage" ${rt.defaultRamCard === "ram_sage" ? "selected" : ""}>${escapeHtml(RM.rcSage)}</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:4px;">
                <label style="font-weight:700;font-size:0.82rem;">${escapeHtml(RM.defEidCardLbl)}</label>
                <select id="set-eid-def-card" class="form-control">
                  <option value="eid_emerald" ${(rt.defaultEidCard || "eid_emerald") === "eid_emerald" ? "selected" : ""}>${escapeHtml(RM.ecEm)}</option>
                  <option value="eid_navy" ${rt.defaultEidCard === "eid_navy" ? "selected" : ""}>${escapeHtml(RM.ecNav)}</option>
                  <option value="eid_pearl" ${rt.defaultEidCard === "eid_pearl" ? "selected" : ""}>${escapeHtml(RM.ecPrl)}</option>
                  <option value="eid_ruby" ${rt.defaultEidCard === "eid_ruby" ? "selected" : ""}>${escapeHtml(RM.ecRuby)}</option>
                  <option value="eid_turq" ${rt.defaultEidCard === "eid_turq" ? "selected" : ""}>${escapeHtml(RM.ecTurq)}</option>
                  <option value="eid_sapphire" ${rt.defaultEidCard === "eid_sapphire" ? "selected" : ""}>${escapeHtml(RM.ecSapphire)}</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label style="font-weight:700;">${escapeHtml(RM.tarLbl)} (${lang.toUpperCase()})</label>
              <textarea id="set-ram-taraweeh" rows="2" class="form-control">${escapeHtml((rt.taraweehNote && pickLang(rt.taraweehNote, lang)) || "")}</textarea>
            </div>
            <div class="form-group" style="margin-bottom:8px;">
              <label style="font-weight:700;font-size:0.82rem;">${escapeHtml(RM.cardBgLbl)}</label>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <input type="file" id="set-ram-card-bg" accept="image/*" class="form-control" style="flex:1;min-width:190px;" />
              </div>
              ${rt.cardBgCustom ? (() => {
                const kbSz = Math.max(1, Math.round((String(rt.cardBgCustom).length * 0.75) / 1024));
                return `<div class="adm-cbg-prev-row">
                  <img src="${escapeHtml(rt.cardBgCustom)}" alt="" class="adm-cbg-thumb" width="44" height="78" />
                  <div class="adm-cbg-meta">
                    <strong>${escapeHtml(RM.cardBgSavedSz)}</strong>
                    <span class="adm-cbg-kb" dir="ltr">${kbSz} KB (WebP)</span>
                  </div>
                  <button type="button" class="btn btn-outline btn-sm adm-cbg-del-btn" id="set-ram-card-bg-reset">${escapeHtml(RM.cardBgDelBtn)}</button>
                </div>`;
              })() : ""}
            </div>
            ${(() => {
              const ep = (rt.eidPrayer && typeof rt.eidPrayer === "object") ? rt.eidPrayer : { enabled: false, date: "", takbirTime: "08:30", prayerTime: "09:00", location: {}, note: {} };
              const defEpLoc = (DEFAULT_EID_PRAYER_LOC && (DEFAULT_EID_PRAYER_LOC[lang] || DEFAULT_EID_PRAYER_LOC.nb)) || "Strandgata 19, Harstad";
              const curEpLoc = (ep.location && pickLang(ep.location, lang)) || defEpLoc;
              const curEpNote = (ep.note && pickLang(ep.note, lang)) || "";
              return `
                <div style="margin:10px 0 12px;padding:11px 12px;border-radius:10px;background:#eefaf6;border:1.5px solid #8ac3a9;">
                  <div style="font-weight:800;font-size:0.88rem;color:#0a4d3f;margin-bottom:6px;">${escapeHtml(RM.epHead)}</div>
                  <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.83rem;color:var(--nks-navy-head);cursor:pointer;margin-bottom:8px;">
                    <input type="checkbox" id="set-eid-pr-enabled" ${ep.enabled ? "checked" : ""} style="width:17px;height:17px;accent-color:#0a5447;" />
                    <span>${escapeHtml(RM.epEnChk)}</span>
                  </label>
                  <div class="form-grid-3" style="gap:8px;margin-bottom:6px;">
                    <div class="form-group" style="margin-bottom:4px;"><label style="font-size:0.78rem;font-weight:700;">${escapeHtml(RM.epDate)}</label><input type="date" id="set-eid-pr-date" class="form-control" dir="ltr" value="${escapeHtml(ep.date || "")}" /></div>
                    <div class="form-group" style="margin-bottom:4px;"><label style="font-size:0.78rem;font-weight:700;">${escapeHtml(RM.epTakbir)}</label><input type="time" id="set-eid-pr-takbir" class="form-control" dir="ltr" value="${escapeHtml(ep.takbirTime || "08:30")}" /></div>
                    <div class="form-group" style="margin-bottom:4px;"><label style="font-size:0.78rem;font-weight:700;">${escapeHtml(RM.epTime)}</label><input type="time" id="set-eid-pr-time" class="form-control" dir="ltr" value="${escapeHtml(ep.prayerTime || "09:00")}" /></div>
                  </div>
                  <div class="form-grid-2" style="gap:8px;">
                    <div class="form-group" style="margin-bottom:2px;"><label style="font-size:0.78rem;font-weight:700;">${escapeHtml(RM.epLoc)} (${lang.toUpperCase()})</label><input type="text" id="set-eid-pr-loc" class="form-control" value="${escapeHtml(curEpLoc)}" /></div>
                    <div class="form-group" style="margin-bottom:2px;"><label style="font-size:0.78rem;font-weight:700;">${escapeHtml(RM.epNote)} (${lang.toUpperCase()})</label><input type="text" id="set-eid-pr-note" class="form-control" value="${escapeHtml(curEpNote)}" /></div>
                  </div>
                  <div class="form-group" style="margin-top:6px;margin-bottom:2px;"><label style="font-size:0.78rem;font-weight:700;">${escapeHtml(RM.epMapLbl)}</label><input type="url" id="set-eid-pr-map" class="form-control" dir="ltr" placeholder="https://maps.google.com/..." value="${escapeHtml(ep.mapUrl || "")}" /></div>
                </div>`;
            })()}
                        <div style="margin:8px 0 10px;padding:10px 12px;border-radius:10px;background:#ffffff;border:1px solid #cbd7e6;">
              <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.82rem;color:#7a520b;cursor:pointer;margin-bottom:7px;">
                <input type="checkbox" id="set-ram-show-fitr" ${rt.showZakatFitrBar !== false ? "checked" : ""} style="width:16px;height:16px;accent-color:#c99738;" />
                <span>${escapeHtml(RM.fitrBarChk)}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.82rem;color:var(--nks-navy-head);cursor:pointer;margin-bottom:6px;">
                <input type="checkbox" id="set-ram-prog-en" ${rt.ramadanProgramEnabled ? "checked" : ""} style="width:16px;height:16px;accent-color:#0F513D;" />
                <span>${escapeHtml(RM.progChk)}</span>
              </label>
              <div class="form-group" style="margin-bottom:4px;">
                <label style="font-size:0.78rem;font-weight:700;">${escapeHtml(RM.progLbl)} (${lang.toUpperCase()})</label>
                <textarea id="set-ram-prog-note" rows="2" class="form-control">${escapeHtml((rt.ramadanProgramNote && pickLang(rt.ramadanProgramNote, lang)) || "")}</textarea>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-copy-url" data-copied="${escapeHtml(RM.copiedOk)}">${escapeHtml(RM.copyRamUrl)}</button>
                <button type="button" class="btn btn-outline btn-sm" id="set-cards-copy-url" data-copied="${escapeHtml(RM.copiedOk)}">${escapeHtml(RM.copyCardUrl)}</button>
              </div>
            </div>
                        <div id="set-ram-status" class="alert-box alert-success" style="display:none;margin-bottom:8px;"></div>
            <button type="button" class="btn btn-primary btn-sm" id="set-ram-save" data-ok-msg="${escapeHtml(RM.savedOk)}" data-err-date="${escapeHtml(RM.errDate)}">${escapeHtml(RM.btnSave)}</button>
          </div>`;
      })()}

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
            <button type="button" class="btn btn-outline btn-sm" id="dl-archive-expired">${escapeHtml(dlExpUi.btn)}${expiredDealsCount > 0 ? ` (${expiredDealsCount})` : ""}</button>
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
                ${[
                  ["deedat", { nb: "Sjeik Ahmed Deedat", en: "Sheikh Ahmed Deedat", ar: "الشيخ أحمد ديدات", so: "Sheikh Ahmed Deedat", tr: "Şeyh Ahmed Deedat", ku: "Şêx Ehmed Deedat", ur: "شیخ احمد دیدات", fa: "شیخ احمد دیدات", ps: "شیخ احمد دیدات" }],
                  ["estes", { nb: "Sjeik Yusuf Estes", en: "Sheikh Yusuf Estes", ar: "الشيخ يوسف إستس", so: "Sheikh Yusuf Estes", tr: "Şeyh Yusuf Estes", ku: "Şêx Yûsif Estes", ur: "شیخ یوسف ایسٹس", fa: "شیخ یوسف استس", ps: "شیخ یوسف ایسټس" }],
                  ["naik", { nb: "Dr. Zakir Naik", en: "Dr. Zakir Naik", ar: "د. ذاكر نايك", so: "Dr. Zakir Naik", tr: "Dr. Zakir Naik", ku: "Dr. Zakir Naik", ur: "ڈاکٹر ذاکر نائیک", fa: "دکتر ذاکر نایک", ps: "ډاکټر ذاکر نایک" }],
                  ["idris", { nb: "Prof. Jaafar Sheikh Idris", en: "Prof. Jaafar Sheikh Idris", ar: "أ.د. جعفر شيخ إدريس", so: "Prof. Jaafar Sheikh Idris", tr: "Prof. Cafer Şeyh İdris", ku: "Prof. Cefer Şêx Îdrîs", ur: "پروفیسر جعفر شیخ ادریس", fa: "استاد جعفر شیخ ادریس", ps: "پروفیسور جعفر شیخ ادریس" }],
                  ["ameri", { nb: "Dr. Sami Ameri", en: "Dr. Sami Ameri", ar: "د. سامي عامري", so: "Dr. Sami Ameri", tr: "Dr. Sami Ameri", ku: "Dr. Samî Amerî", ur: "ڈاکٹر سامی عامری", fa: "دکتر سامی عامری", ps: "ډاکټر سامی عامري" }],
                  ["qunaibi", { nb: "Dr. Iyad Qunaibi", en: "Dr. Iyad Qunaibi", ar: "د. إياد قنيبي", so: "Dr. Iyad Qunaibi", tr: "Dr. İyad Kuneybi", ku: "Dr. Îyad Quneybî", ur: "ڈاکٹر ایاد قنیبی", fa: "دکتر ایاد قنیبی", ps: "ډاکټر ایاد قنیبي" }],
                  ["mahmoud", { nb: "Dr. Mustafa Mahmoud", en: "Dr. Mustafa Mahmoud", ar: "د. مصطفى محمود", so: "Dr. Mustafa Mahmoud", tr: "Dr. Mustafa Mahmud", ku: "Dr. Mistefa Mehmûd", ur: "ڈاکٹر مصطفیٰ محمود", fa: "دکتر مصطفی محمود", ps: "ډاکټر مصطفی محمود" }]
                ].map(([sid, m9]) => `<option value="${sid}" ${editEnc && Array.isArray(editEnc.scholars) && editEnc.scholars.includes(sid) ? "selected" : ""}>${escapeHtml(m9[lang] || m9.nb)}</option>`).join("")}
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(({nb:"🏷️ Undertema (valgfritt)",en:"🏷️ Sub-Topic (optional)",ar:"🏷️ الوسم الموضوعي (اختياري)",so:"🏷️ Mawduuca Hoose (ikhtiyaari)",tr:"🏷️ Alt Konu (isteğe bağlı)",ku:"🏷️ Mijara Binî (bijarte)",ur:"🏷️ ذیلی موضوع (اختیاری)",fa:"🏷️ زیرموضوع (اختیاری)",ps:"🏷️ فرعي موضوع (اختیاري)"})[lang] || "Sub-Topic")}</label>
              <select id="enc-topic" class="form-control">
                ${[
                  ["tawhid", { nb: "Tawhid & Treenighet", en: "Tawhid & Trinity", ar: "التوحيد والتثليث", so: "Tawxiid & Saddex-midnimo", tr: "Tevhid ve Teslis", ku: "Tewhîd û Teslîs", ur: "توحید اور تثلیث", fa: "توحید و تثلیث", ps: "توحید او تثلیث" }],
                  ["jesus_bible", { nb: "Jesus & Bibelen", en: "Jesus & Bible", ar: "عيسى والإنجيل", so: "Ciise & Baybalka", tr: "Hz. İsa ve İncil", ku: "Îsa û Încîl", ur: "عیسیٰؑ اور انجیل", fa: "عیسی و انجیل", ps: "عیسیٰؑ او انجیل" }],
                  ["crucifixion", { nb: "Korsfestelse & Tilgivelse", en: "Crucifixion & Forgiveness", ar: "الصلب والتوبة", so: "Daldalaadda & Toobadda", tr: "Çarmıh ve Tövbe", ku: "Çarmîx û Tobe", ur: "صلیب اور توبہ", fa: "صلیب و توبه", ps: "صلیب او توبه" }],
                  ["quran_prophecies", { nb: "Koranen & Profetier", en: "Quran & Prophecies", ar: "حفظ القرآن والبشارات", so: "Quraanka & Bishaarooyinka", tr: "Kur'an ve Müjdeler", ku: "Quran û Mizgînî", ur: "حفاظتِ قرآن اور بشارتیں", fa: "حفظ قرآن و بشارت‌ها", ps: "د قرآن ساتنه او زېري" }],
                  ["women_family", { nb: "Kvinner & Familie", en: "Women & Family", ar: "المرأة والأسرة", so: "Haweenka & Qoyska", tr: "Kadın ve Aile", ku: "Jin û Malbat", ur: "عورت اور خاندان", fa: "زن و خانواده", ps: "ښځه او کورنۍ" }],
                  ["jihad_peace", { nb: "Jihad & Sameksistens", en: "Jihad & Coexistence", ar: "الجهاد والتعايش", so: "Jihaad & Nabad", tr: "Cihat ve Birlikte Yaşam", ku: "Cîhad û Jiyana Hevbeş", ur: "جہاد اور بقائے باہمی", fa: "جهاد و همزیستی", ps: "جهاد او ګډ ژوند" }],
                  ["shariah_freedom", { nb: "Sharia & Trosfrihet", en: "Shariah & Freedom", ar: "الشريعة والحرية", so: "Shareecada & Xorriyadda", tr: "Şeriat ve Özgürlük", ku: "Şerîet û Azadî", ur: "شریعت اور آزادی", fa: "شریعت و آزادی", ps: "شریعت او آزادي" }],
                  ["god_prophethood", { nb: "Gud & Profetskap", en: "God & Prophethood", ar: "وجود الله والنبوة", so: "Jiritaanka Alle & Nabinnimada", tr: "Allah'ın Varlığı ve Nübüvvet", ku: "Hebûna Xwedê û Pêxemberî", ur: "وجودِ باری اور نبوت", fa: "وجود خدا و نبوت", ps: "د الله شتون او نبوت" }],
                  ["science_evil", { nb: "Vitenskap & Lidelse", en: "Science & Suffering", ar: "العلم والابتلاء", so: "Cilmiga & Imtixaanka", tr: "Bilim ve İmtihan", ku: "Zanist û Ezmûn", ur: "سائنس اور آزمائش", fa: "علم و آزمایش", ps: "ساینس او ازموینه" }],
                  ["destiny_freewill", { nb: "Skjebne & Fri vilje", en: "Destiny & Free Will", ar: "القدر وحرية الإرادة", so: "Qadarka & Xorriyadda", tr: "Kader ve Özgür İrade", ku: "Qeder û Îradeya Azad", ur: "تقدیر اور آزاد ارادہ", fa: "قدر و اراده آزاد", ps: "تقدیر او آزاده اراده" }],
                  ["worship_wisdom", { nb: "Tilbedelse & Hajj", en: "Worship & Hajj", ar: "حكمة العبادة والحج", so: "Cibaadada & Xajka", tr: "İbadet ve Hac Hikmeti", ku: "Hikmeta Îbadet û Hecê", ur: "حکمتِ عبادت اور حج", fa: "حکمت عبادت و حج", ps: "د عبادت او حج حکمت" }],
                  ["afterlife_soul", { nb: "Sjel & Evighet", en: "Soul & Hereafter", ar: "الروح والآخرة", so: "Ruuxda & Aakhiro", tr: "Ruh ve Ahiret", ku: "Ruh û Axret", ur: "روح اور آخرت", fa: "روح و آخرت", ps: "روح او آخرت" }],
                  ["quran_society", { nb: "Koranen, Kunst & Samfunn", en: "Quran, Art & Society", ar: "القرآن والفن والمجتمع", so: "Quraanka, Farshaxanka & Bulshada", tr: "Kur'an, Sanat ve Toplum", ku: "Quran, Huner û Civak", ur: "قرآن، فن اور معاشرہ", fa: "قرآن، هنر و جامعه", ps: "قرآن، هنر او ټولنه" }]
                ].map(([tid, m9]) => `<option value="${tid}" ${editEnc && editEnc.topicTag === tid ? "selected" : ""}>${escapeHtml(m9[lang] || m9.nb)}</option>`).join("")}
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
          <button type="button" class="btn btn-outline btn-sm filter-pill-ico" id="bm-fill-comm"><img src="images/icon-bylaws.png?v=12.22" class="board-badge-ico" alt="" width="16" height="16" /><span>${escapeHtml(ext9("bmFillComm", lang))}</span></button>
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
        el.style.display = (getAdmSettingsGroup() === "all" || getAdmSettingsGroup() === g) ? "" : "none";
      });
      box.querySelectorAll("[data-set-filter]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.setFilter === getAdmSettingsGroup());
      });
    };
    applySettingsGroupVisibility();
    box.querySelectorAll("[data-set-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        setAdmSettingsGroup(btn.dataset.setFilter || "all");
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

    document.getElementById("set-mem-preview-btn")?.addEventListener("click", () => {
      if (typeof window.NKS_PREVIEW_MODAL === "function") window.NKS_PREVIEW_MODAL("modal-membership");
    });

    const bindMemPdfUpload = (inpId, urlKey, nameKey) => {
      const inp = document.getElementById(inpId);
      if (!inp) return;
      inp.addEventListener("change", (ev) => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = async (e2) => {
          const stEl = document.getElementById("set-mem-status");
          if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = `⏳ ${f.name}...`; }
          const upUrl = await uploadMediaToCloudOrKeep(e2.target.result, "membership_pdf", f.name);
          STORE.settings[urlKey] = upUrl;
          STORE.settings[nameKey] = f.name;
          saveStore(false, ["settings"]);
          renderAdmSettings();
        };
        r.readAsDataURL(f);
      });
    };
    bindMemPdfUpload("set-mem-reg-pdf", "membershipPaperPdfUrl", "membershipPaperPdfName");
    bindMemPdfUpload("set-mem-wd-pdf", "membershipWithdrawPdfUrl", "membershipWithdrawPdfName");
    document.getElementById("set-mem-reg-pdf-clr")?.addEventListener("click", () => {
      STORE.settings.membershipPaperPdfUrl = "";
      STORE.settings.membershipPaperPdfName = "";
      saveStore(false, ["settings"]);
      renderAdmSettings();
    });
    document.getElementById("set-mem-wd-pdf-clr")?.addEventListener("click", () => {
      STORE.settings.membershipWithdrawPdfUrl = "";
      STORE.settings.membershipWithdrawPdfName = "";
      saveStore(false, ["settings"]);
      renderAdmSettings();
    });

    const saveMemBtn = document.getElementById("set-mem-portal-save");
    if (saveMemBtn) saveMemBtn.addEventListener("click", async () => {
      const origTxt = saveMemBtn.textContent;
      saveMemBtn.disabled = true;
      saveMemBtn.textContent = "⏳ ...";
      try {
        const chk = document.getElementById("set-mem-online-frozen");
        const txtEl = document.getElementById("set-mem-frozen-notice");
        const frozenNow = !!(chk && chk.checked);
        const noticeVal = (txtEl && txtEl.value ? txtEl.value : "").trim();
        STORE.settings.membershipOnlineFrozen = frozenNow;
        if (noticeVal) {
          const prevVal = (STORE.settings.membershipFrozenNotice && pickLang(STORE.settings.membershipFrozenNotice, lang).trim()) || "";
          if (noticeVal !== prevVal || !STORE.settings.membershipFrozenNotice || Object.keys(STORE.settings.membershipFrozenNotice).length < 9) {
            const trMap = await autoTranslateToAllLangs(noticeVal, lang);
            STORE.settings.membershipFrozenNotice = { ...(STORE.settings.membershipFrozenNotice || {}), ...trMap, [lang]: noticeVal };
          }
        }
        saveStore(false, ["settings"]);
        logAdminAction("membership_settings", frozenNow ? "online_frozen" : "online_active");
        const stEl = document.getElementById("set-mem-status");
        const okMsg = saveMemBtn.dataset.okMsg || tAdm("savedOk");
        if (stEl) { stEl.className = "alert-box alert-success"; stEl.style.display = "block"; stEl.textContent = okMsg; }
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(okMsg, "success", 3200);
      } finally {
        saveMemBtn.disabled = false;
        saveMemBtn.textContent = origTxt;
      }
    });

    document.getElementById("set-ram-preview-btn")?.addEventListener("click", () => {
      if (typeof window.NKS_PREVIEW_MODAL === "function") window.NKS_PREVIEW_MODAL("modal-ramadan-plan");
    });
    document.getElementById("set-ram-ics-btn")?.addEventListener("click", () => {
      if (typeof window.NKS_DOWNLOAD_RAMADAN_ICS === "function") window.NKS_DOWNLOAD_RAMADAN_ICS();
    });
    const copyDirectSeasonUrl = (pathSuffix, btnEl) => {
      const originBase = (location.origin && location.origin !== "null") ? location.origin : "https://norkultursenter.no";
      const fullUrl = `${originBase}/${pathSuffix}`;
      const okT = (btnEl && btnEl.dataset.copied) || "✅";
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(fullUrl).then(() => {
          if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(`${okT} ${fullUrl}`, "success", 3200);
        }).catch(() => prompt(okT, fullUrl));
      } else {
        prompt(okT, fullUrl);
      }
    };
    document.getElementById("set-ram-copy-url")?.addEventListener("click", (ev) => copyDirectSeasonUrl("?open=ramadan", ev.currentTarget));
    document.getElementById("set-cards-copy-url")?.addEventListener("click", (ev) => copyDirectSeasonUrl("?open=cards", ev.currentTarget));
        document.getElementById("set-ram-card-btn")?.addEventListener("click", () => {
      if (typeof window.NKS_OPEN_GREETING_STUDIO === "function") window.NKS_OPEN_GREETING_STUDIO();
    });
    document.getElementById("set-ram-card-bg")?.addEventListener("change", (ev) => {
      const f = ev.target.files && ev.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = (e2) => {
        const im = new Image();
        im.onload = () => {
          const cv = document.createElement("canvas");
          const maxW = 720, scale = Math.min(1, maxW / (im.naturalWidth || maxW));
          cv.width = Math.round((im.naturalWidth || 720) * scale);
          cv.height = Math.round((im.naturalHeight || 1280) * scale);
          cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
          STORE.settings.ramadanTimetable = STORE.settings.ramadanTimetable || {};
          STORE.settings.ramadanTimetable.cardBgCustom = cv.toDataURL("image/webp", 0.82);
          saveStore(false, ["settings"]);
          renderAdmSettings();
        };
        im.src = String(e2.target.result || "");
      };
      r.readAsDataURL(f);
    });
    document.getElementById("set-ram-card-bg-reset")?.addEventListener("click", () => {
      if (STORE.settings.ramadanTimetable) STORE.settings.ramadanTimetable.cardBgCustom = "";
      saveStore(false, ["settings"]);
      renderAdmSettings();
    });
        document.getElementById("set-ram-pdf-btn")?.addEventListener("click", () => {
      if (typeof window.NKS_DOWNLOAD_RAMADAN_PDF === "function") window.NKS_DOWNLOAD_RAMADAN_PDF("lbl-adm-ram-pdf");
    });
    document.querySelectorAll('#set-ram-icon-picker input[type="radio"]').forEach((rad) => {
      rad.addEventListener("change", () => {
        document.querySelectorAll("#set-ram-icon-picker .adm-ram-ico-opt").forEach((lbl) => {
          lbl.classList.toggle("is-selected", lbl.contains(rad));
        });
      });
    });
    document.querySelectorAll('#set-ram-lantern-picker input[type="radio"]').forEach((rad) => {
      rad.addEventListener("change", () => {
        document.querySelectorAll("#set-ram-lantern-picker .adm-ram-ico-opt").forEach((lbl) => {
          lbl.classList.toggle("is-selected", lbl.contains(rad));
        });
      });
    });
    document.querySelectorAll('#set-eid-orn-picker input[type="radio"]').forEach((rad) => {
      rad.addEventListener("change", () => {
        document.querySelectorAll("#set-eid-orn-picker .adm-ram-ico-opt").forEach((lbl) => {
          lbl.classList.toggle("is-selected", lbl.contains(rad));
        });
      });
    });
    document.getElementById("set-ram-diag-btn")?.addEventListener("click", async (ev) => {
      const btn = ev.currentTarget;
      const oldT = btn.textContent;
      btn.disabled = true; btn.textContent = "⏳...";
      const stEl = document.getElementById("set-ram-status");
      try {
        const res = (typeof window.NKS_RUN_RAMADAN_DIAG === "function") ? await window.NKS_RUN_RAMADAN_DIAG() : null;
        if (stEl && res) {
          stEl.className = res.allOk ? "alert-box alert-success" : "alert-box alert-warn";
          stEl.style.display = "block";
          stEl.textContent = res.summary;
        }
      } finally {
        btn.disabled = false; btn.textContent = oldT;
      }
    });
    const updateRamadanMobilePreview = () => {
      const phone = document.getElementById("adm-ram-mob-phone");
      if (!phone) return;
      const th = document.getElementById("set-ram-site-theme")?.value || "off";
      const purePal = !!(document.getElementById("set-ram-pure-palette")?.checked);
      const showOrn = !purePal && !!(document.getElementById("set-ram-show-orn")?.checked);
      const mobSz = document.getElementById("set-ram-mob-orn-size")?.value || "normal";
      const selIco = document.querySelector('input[name="set-ram-icon-radio"]:checked')?.value || "3";
      const selRl = document.querySelector('input[name="set-ram-lan-radio"]:checked')?.value || "mix";
      const selEo = document.querySelector('input[name="set-eid-orn-radio"]:checked')?.value || "mix";
      const ramEn = !!(document.getElementById("set-ram-enabled")?.checked);
      phone.setAttribute("data-prev-theme", th);

      const ban = document.getElementById("amp-banner");
      const capL = document.getElementById("amp-cap-l");
      const capR = document.getElementById("amp-cap-r");
      const banTitle = document.getElementById("amp-ban-title");
      const isEid = th.startsWith("eid_");
      const is17Mai = th.startsWith("national_17mai");
      const isNewYear = th.startsWith("new_year_");
      const isCivic = is17Mai || isNewYear;
      const sel17 = document.querySelector('input[name="set-17mai-icon-radio"]:checked')?.value || "1";
      const selNy = document.querySelector('input[name="set-newyear-icon-radio"]:checked')?.value || "1";
      const isLightPrevTh = (th === "pearl_gold" || th === "sage_zellige" || th === "eid_rosegold");
      const capMap = { navy_royal: "navy", emerald_light: "emerald", pearl_gold: "pearl", alhambra_ruby: "ruby", damascus_lapis: "lapis", mamluk_bronze: "bronze", sage_zellige: "sage", eid_emerald: "eid", eid_amethyst: "amethyst", eid_rosegold: "rosegold", national_17mai: "17mai", national_17mai_gold: "17mai", national_17mai_ivory: "17mai", new_year_gold: "newyear", new_year_indigo: "newyear", new_year_pearl: "newyear" };
      if (ban) {
        ban.style.display = (th !== "off" && !purePal) ? "flex" : "none";
        ban.classList.toggle("is-ramadan-callig", th !== "off" && !isEid && !isCivic);
        ban.classList.toggle("is-eid-callig", isEid);
        ban.classList.toggle("is-ny-callig", isNewYear);
        ban.classList.toggle("is-mai-callig", is17Mai);
        const ampNyC = document.getElementById("amp-ban-ny-callig");
        const ampMaiC = document.getElementById("amp-ban-mai-callig");
        if (ampNyC) ampNyC.style.display = isNewYear ? "inline-block" : "none";
        if (ampMaiC) ampMaiC.style.display = is17Mai ? "inline-block" : "none";
        const ampCr = document.getElementById("amp-ban-crescent");
        if (ampCr) {
          ampCr.style.display = (th !== "off" && !isEid && !isCivic) ? "" : "none";
          const curMode = phone.getAttribute("data-prev-mode") || "light";
          const usePCr = (isLightPrevTh && curMode === "light");
          ampCr.src = usePCr ? "images/ramadan-crescent-karem-pearl.webp?v=12.22" : "images/ramadan-crescent-karem-gold.webp?v=12.22";
        }
        if (capL) capL.style.display = (th !== "off" && capMap[th]) ? "" : "none";
        if (capR) capR.style.display = (th !== "off" && capMap[th]) ? "" : "none";
        if (th !== "off" && capMap[th]) {
          if (capL) capL.src = `images/banner-cap-${capMap[th]}-l.webp?v=12.22`;
          if (capR) capR.src = `images/banner-cap-${capMap[th]}-r.webp?v=12.22`;
        }
      }
      if (banTitle) {
        const AMP_GREET_9 = {
          nb: { ram: "Ramadan Mubarak!", eid: "Eid Mubarak!", mai: "🇳🇴 Gratulerer med 17. mai!", ny: "✨ Godt nytt år 2027!" },
          en: { ram: "Ramadan Mubarak!", eid: "Eid Mubarak!", mai: "🇳🇴 Happy 17. mai!", ny: "✨ Happy New Year 2027!" },
          ar: { ram: "رمضان مبارك!", eid: "عيدكم مبارك!", mai: "🇳🇴 تهنئة باليوم الوطني 17 مايو!", ny: "✨ عام جديد سعيد 2027!" },
          so: { ram: "Ramadaan Wanaagsan!", eid: "Ciid Wanaagsan!", mai: "🇳🇴 Hambalyo 17. mai!", ny: "✨ Sannad Cusub 2027!" },
          tr: { ram: "Ramazan Mübarek!", eid: "Bayramınız Mübarek!", mai: "🇳🇴 17 Mayıs Kutlu Olsun!", ny: "✨ Mutlu Yıllar 2027!" },
          ku: { ram: "Remezan Pîroz!", eid: "Cejna We Pîroz!", mai: "🇳🇴 17. mai Pîroz Be!", ny: "✨ Sala Nû 2027 Pîroz Be!" },
          ur: { ram: "رمضان مبارک!", eid: "عید مبارک!", mai: "🇳🇴 17 مئی قومی دن مبارک!", ny: "✨ نیا سال 2027 مبارک!" },
          fa: { ram: "رمضان مبارک!", eid: "عیدتان مبارک!", mai: "🇳🇴 روز ملی ۱۷ مه مبارک!", ny: "✨ سال نو ۲۰۲۷ مبارک!" },
          ps: { ram: "رمضان مبارک!", eid: "اختر مو مبارک!", mai: "🇳🇴 ۱۷ مه ملي ورځ مبارک!", ny: "✨ نوی کال ۲۰۲۷ مبارک!" }
        };
        const ag9 = AMP_GREET_9[lang] || AMP_GREET_9.nb;
        banTitle.textContent = is17Mai ? ag9.mai : (isNewYear ? ag9.ny : (isEid ? ag9.eid : ag9.ram));
      }

      const stage = document.getElementById("amp-orn-stage");
      if (stage) {
        const visOrn = th !== "off" && showOrn && mobSz !== "hidden";
        stage.style.display = visOrn ? "flex" : "none";
        stage.classList.toggle("is-small", mobSz === "small");
        stage.classList.toggle("is-eid", isEid || isCivic);
        if (visOrn) {
          let srcs;
          if (is17Mai) {
            srcs = ["images/orn-17mai-1.webp?v=12.22", "images/orn-17mai-2.webp?v=12.22", "images/orn-17mai-1.webp?v=12.22", "images/orn-17mai-2.webp?v=12.22"];
          } else if (isNewYear) {
            srcs = ["images/orn-newyear-1.webp?v=12.22", "images/orn-newyear-2.webp?v=12.22", "images/orn-newyear-1.webp?v=12.22", "images/orn-newyear-2.webp?v=12.22"];
          } else if (isEid) {
            srcs = selEo === "mix"
              ? ["1","2","4","3"].map(n => `images/eid-ornament-${n}.webp?v=12.22`)
              : [selEo,selEo,selEo,selEo].map(n => `images/eid-ornament-${n}.webp?v=12.22`);
          } else {
            const g1 = "images/ramadan-lantern-gold-1.webp?v=12.22", g2 = "images/ramadan-lantern-gold-2.webp?v=12.22";
            srcs = selRl === "1" ? [g1,g1,g1,g1] : (selRl === "2" ? [g2,g2,g2,g2] : [g1,g2,g1,g2]);
          }
          ["amp-o1","amp-o2","amp-o3","amp-o4"].forEach((id, i) => {
            const im = document.getElementById(id);
            if (im) im.src = srcs[i];
          });
        }
      }

      const iftarRow = document.getElementById("amp-iftar-row");
      if (iftarRow) iftarRow.classList.toggle("is-iftar", !isEid && !isCivic && (ramEn || th !== "off"));
      const ramBtn = document.getElementById("amp-ram-btn");
      if (ramBtn) ramBtn.style.display = (ramEn || isCivic) ? "flex" : "none";
      const ramIco = document.getElementById("amp-ram-ico");
      if (ramIco) {
        ramIco.src = is17Mai
          ? `images/icon-17mai-${sel17}.webp?v=12.22`
          : (isNewYear ? `images/icon-newyear-${selNy}.webp?v=12.22` : `images/ramadan-icon-${selIco}.webp?v=12.22`);
      }

      const stLbl = document.getElementById("amp-status-lbl");
      if (stLbl) {
        const selOpt = document.getElementById("set-ram-site-theme")?.selectedOptions?.[0]?.textContent || stLbl.dataset.offTxt;
        stLbl.textContent = selOpt;
      }
    };
    const syncThemeSwatchActive = (thVal) => {
      document.querySelectorAll("#adm-theme-swatch-grid .adm-th-swatch").forEach((b) => {
        const on = b.getAttribute("data-sw-theme") === thVal;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    };
    document.querySelectorAll("#adm-theme-swatch-grid .adm-th-swatch").forEach((swBtn) => {
      swBtn.addEventListener("click", () => {
        const v = swBtn.getAttribute("data-sw-theme") || "off";
        const sel = document.getElementById("set-ram-site-theme");
        if (sel) { sel.value = v; sel.dispatchEvent(new Event("change", { bubbles: true })); }
        syncThemeSwatchActive(v);
      });
    });
    const ADM_THEME_ICON_MAP = {"navy_royal":"3","emerald_light":"1","pearl_gold":"2","eid_emerald":"4","alhambra_ruby":"5","damascus_lapis":"6","mamluk_bronze":"7","sage_zellige":"8","eid_amethyst":"9","eid_rosegold":"10"};
    const applyAutoIconForTheme = (thVal) => {
      const chk = document.getElementById("set-ram-auto-icon");
      if (!chk || !chk.checked) return;
      const mapped = ADM_THEME_ICON_MAP[thVal];
      if (!mapped) return;
      const rad = document.querySelector(`#set-ram-icon-picker input[value="${mapped}"]`);
      if (rad) {
        rad.checked = true;
        document.querySelectorAll("#set-ram-icon-picker .adm-ram-ico-opt").forEach((lb) => {
          lb.classList.toggle("is-selected", lb.contains(rad));
        });
      }
    };
    document.getElementById("set-ram-auto-icon")?.addEventListener("change", () => {
      const curTh = document.getElementById("set-ram-site-theme")?.value || "off";
      applyAutoIconForTheme(curTh);
      updateRamadanMobilePreview();
    });
    document.querySelectorAll('#set-ram-icon-picker input[type="radio"]').forEach((rEl) => {
      rEl.addEventListener("click", () => {
        const chk = document.getElementById("set-ram-auto-icon");
        if (chk && chk.checked) chk.checked = false;
      });
    });
    document.getElementById("set-ram-site-theme")?.addEventListener("change", (ev) => {
      const v = ev.target.value || "off";
      syncThemeSwatchActive(v);
      applyAutoIconForTheme(v);
    });
    document.getElementById("set-ram-pure-palette")?.addEventListener("change", (ev) => {
      if (ev.target && ev.target.checked) {
        const asChk = document.getElementById("set-ram-auto-sched");
        if (asChk) asChk.checked = false;
      }
    });
    ["set-ram-site-theme", "set-ram-pure-palette", "set-ram-show-orn", "set-ram-mob-orn-size", "set-ram-enabled"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", updateRamadanMobilePreview);
    });
    document.querySelectorAll('#set-ram-icon-picker input, #set-ram-lantern-picker input, #set-eid-orn-picker input, #set-17mai-icon-picker input, #set-newyear-icon-picker input').forEach((inp) => {
      inp.addEventListener('change', () => {
        const grp = inp.closest('.adm-ram-icon-picker');
        if (grp) grp.querySelectorAll('.adm-ram-ico-opt').forEach((lb) => lb.classList.toggle('is-selected', lb.contains(inp)));
      });
      inp.addEventListener("change", updateRamadanMobilePreview);
    });
    ["adm-mob-prev-light", "adm-mob-prev-dark"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", (ev) => {
        const md = ev.currentTarget.dataset.mpMode || "light";
        const phone = document.getElementById("adm-ram-mob-phone");
        if (phone) phone.setAttribute("data-prev-mode", md);
        const bl = document.getElementById("adm-mob-prev-light");
        const bd = document.getElementById("adm-mob-prev-dark");
        if (bl) { bl.classList.toggle("btn-primary", md === "light"); bl.classList.toggle("btn-outline", md !== "light"); }
        if (bd) { bd.classList.toggle("btn-primary", md === "dark"); bd.classList.toggle("btn-outline", md !== "dark"); }
        updateRamadanMobilePreview();
      });
    });
    const TT_PREV_PALS = {
      pearl_gold:     { hdr: "linear-gradient(135deg,#fbf5e6,#efe2c2)", ink: "#14273d", th: "#1a2f47", mag: "#b98422", brd: "#c99738" },
      emerald_gold:   { hdr: "linear-gradient(135deg,#0a3629,#145944)", ink: "#fff8e6", th: "#0f513d", mag: "#b8821f", brd: "#d4a84e" },
      navy_gold:      { hdr: "linear-gradient(135deg,#081829,#133252)", ink: "#fff8e8", th: "#0b2239", mag: "#b98422", brd: "#d4a84e" },
      alhambra_ruby:  { hdr: "linear-gradient(135deg,#2a0612,#4d0b1e)", ink: "#fff8e8", th: "#5b0d20", mag: "#b8821f", brd: "#d4a84e" },
      damascus_lapis: { hdr: "linear-gradient(135deg,#0c2242,#184176)", ink: "#ffffff", th: "#153967", mag: "#b98422", brd: "#cbd5e1" },
      mamluk_bronze:  { hdr: "linear-gradient(135deg,#2e190b,#643b1e)", ink: "#fff8e8", th: "#563218", mag: "#b8821f", brd: "#e4b450" },
      sage_zellige:   { hdr: "linear-gradient(135deg,#f8f6ec,#eaf0e4)", ink: "#163826", th: "#234a36", mag: "#b8821f", brd: "#7c9a7e" }
    };
    const updateTimetableMiniPreview = () => {
      const box = document.getElementById("adm-tt-mini-prev");
      const hdr = document.getElementById("atmp-hdr");
      const thA = document.getElementById("atmp-th-a");
      const thM = document.getElementById("atmp-th-mag");
      const thB = document.getElementById("atmp-th-b");
      if (!box || !hdr) return;
      const stKey = document.getElementById("set-ram-style")?.value || "pearl_gold";
      const p = TT_PREV_PALS[stKey] || TT_PREV_PALS.pearl_gold;
      box.style.borderColor = p.brd;
      hdr.style.background = p.hdr;
      hdr.style.color = p.ink;
      if (thA) { thA.style.background = p.th; thA.style.color = "#fff"; }
      if (thB) { thB.style.background = p.th; thB.style.color = "#fff"; }
      if (thM) { thM.style.background = p.mag; thM.style.color = "#fff"; }
    };
    document.getElementById("set-ram-style")?.addEventListener("change", updateTimetableMiniPreview);
    updateTimetableMiniPreview();


    const bindPreviewSwipe = (barEl, onDelta) => {
      if (!barEl) return;
      let sx = 0, sy = 0;
      const onStart = (ev) => {
        if (!ev.touches || ev.touches.length !== 1) return;
        sx = ev.touches[0].clientX; sy = ev.touches[0].clientY;
      };
      const onEnd = (ev) => {
        if (!sx || !ev.changedTouches || !ev.changedTouches.length) return;
        const dx = ev.changedTouches[0].clientX - sx;
        const dy = ev.changedTouches[0].clientY - sy;
        sx = 0; sy = 0;
        if (Math.abs(dx) >= 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          onDelta(dx < 0 ? 1 : -1);
        }
      };
      barEl.addEventListener("touchstart", onStart, { passive: true });
      barEl.addEventListener("touchend", onEnd, { passive: true });
    };
    const ttLiveBtn = document.getElementById("set-ram-tt-live-preview");
    if (ttLiveBtn) ttLiveBtn.addEventListener("click", () => {
      const stSel = document.getElementById("set-ram-style");
      const stVal = stSel?.value || "pearl_gold";
      const stName = stSel?.selectedOptions?.[0]?.textContent || stVal;
      const startVal = (document.getElementById("set-ram-start")?.value || "").trim();
      const daysVal = Number(document.getElementById("set-ram-days")?.value) === 29 ? 29 : 30;
      const hijriVal = (document.getElementById("set-ram-hijri")?.value || "1448").trim();
      const showIms = !!(document.getElementById("set-ram-show-imsak")?.checked);
      const imsMin = parseInt(document.getElementById("set-ram-imsak-min")?.value, 10) || 10;
      const wmVal = document.getElementById("set-ram-wm")?.value || "logo";
      const wmOpVal = Number(document.getElementById("set-ram-wm-op")?.value) || 0.09;
      const showFitr = !!(document.getElementById("set-ram-show-fitr")?.checked);
      const progEn = !!(document.getElementById("set-ram-prog-en")?.checked);
      const welInp = (document.getElementById("set-ram-welcome")?.value || "").trim();
      const tarInp = (document.getElementById("set-ram-taraweeh")?.value || "").trim();
      const progInp = (document.getElementById("set-ram-prog-note")?.value || "").trim();
      const prevRt = (STORE.settings.ramadanTimetable && typeof STORE.settings.ramadanTimetable === "object") ? STORE.settings.ramadanTimetable : {};
      const previewTtRt = {
        ...prevRt,
        enabled: true,
        startDate: /^\d{4}-\d{2}-\d{2}$/.test(startVal) ? startVal : (prevRt.startDate || "2027-02-08"),
        days: daysVal,
        hijriYear: hijriVal || "1448",
        showImsak: showIms,
        imsakOffsetMin: imsMin,
        timetableStyle: stVal,
        watermarkMode: wmVal,
        watermarkOpacity: wmOpVal,
        showZakatFitrBar: showFitr,
        ramadanProgramEnabled: progEn,
        welcome: welInp ? { ...(prevRt.welcome || {}), [lang]: welInp } : prevRt.welcome,
        taraweehNote: tarInp ? { ...(prevRt.taraweehNote || {}), [lang]: tarInp } : prevRt.taraweehNote,
        ramadanProgramNote: progInp ? { ...(prevRt.ramadanProgramNote || {}), [lang]: progInp } : prevRt.ramadanProgramNote
      };
      if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") {
        window.NKS_SET_TEMP_THEME_PREVIEW(previewTtRt);
      }
      const admModalEl = document.getElementById("modal-admin-panel");
      if (admModalEl) admModalEl.classList.add("is-live-preview-hidden");
      if (typeof window.NKS_OPEN_RAMADAN_PLAN_PREVIEW === "function") {
        window.NKS_OPEN_RAMADAN_PLAN_PREVIEW();
      }
      const existingBar = document.getElementById("nks-live-theme-preview-bar");
      if (existingBar) existingBar.remove();
      const origDt = document.documentElement.getAttribute("data-theme") || "light";
      const getMdTxt = () => (document.documentElement.getAttribute("data-theme") === "dark")
        ? (ttLiveBtn.dataset.mdLight || "☀️ Light")
        : (ttLiveBtn.dataset.mdDark || "🌙 Dark");
      const bar = document.createElement("div");
      bar.id = "nks-live-theme-preview-bar";
      bar.className = "nks-live-preview-bar is-timetable-preview";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", ttLiveBtn.dataset.tag || "Timetable Live Preview");
      bar.innerHTML = `
        <div class="nlpb-info">
          <span class="nlpb-tag">${escapeHtml(ttLiveBtn.dataset.tag || "Timetable Preview:")}</span>
          <strong class="nlpb-name" id="nks-lpb-name">${escapeHtml(stName)}</strong>
        </div>
        <div class="nlpb-actions">
          <button type="button" class="btn btn-outline btn-sm" id="nks-lpb-prev">${escapeHtml(ttLiveBtn.dataset.prev || "◀")}</button>
          <button type="button" class="btn btn-outline btn-sm" id="nks-lpb-next">${escapeHtml(ttLiveBtn.dataset.next || "▶")}</button>
          <button type="button" class="btn btn-outline btn-sm" id="nks-lpb-mode">${escapeHtml(getMdTxt())}</button>
          <button type="button" class="btn btn-gold btn-sm" id="nks-lpb-save">${escapeHtml(ttLiveBtn.dataset.save || "Save")}</button>
          <button type="button" class="btn btn-outline btn-sm" id="nks-lpb-back">${escapeHtml(ttLiveBtn.dataset.back || "Back")}</button>
          <button type="button" class="btn btn-outline btn-sm nlpb-cancel-btn" id="nks-lpb-cancel">${escapeHtml(ttLiveBtn.dataset.cancel || "Cancel")}</button>
        </div>`;
      document.body.appendChild(bar);
      document.body.classList.add("has-live-tt-preview");

      const cleanupTtPreview = (revert) => {
        if (typeof window.NKS_CLOSE_RAMADAN_PLAN_PREVIEW === "function") window.NKS_CLOSE_RAMADAN_PLAN_PREVIEW();
        if (revert) {
          document.documentElement.setAttribute("data-theme", origDt);
          if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") window.NKS_SET_TEMP_THEME_PREVIEW(null);
        }
        bar.remove();
        document.body.classList.remove("has-live-tt-preview");
        if (admModalEl) admModalEl.classList.remove("is-live-preview-hidden");
      };
      const cycleTtStyle = (delta) => {
        if (!stSel || !stSel.options || stSel.options.length < 2) return;
        const len = stSel.options.length;
        const nxt = (Math.max(0, stSel.selectedIndex) + delta + len) % len;
        stSel.selectedIndex = nxt;
        const nv = stSel.value;
        const nl = stSel.options[nxt]?.textContent || nv;
        previewTtRt.timetableStyle = nv;
        if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") window.NKS_SET_TEMP_THEME_PREVIEW(previewTtRt);
        const nmEl = document.getElementById("nks-lpb-name");
        if (nmEl) nmEl.textContent = nl;
        updateTimetableMiniPreview();
      };
      bindPreviewSwipe(bar, cycleTtStyle);
      document.getElementById("nks-lpb-prev")?.addEventListener("click", () => cycleTtStyle(-1));
      document.getElementById("nks-lpb-next")?.addEventListener("click", () => cycleTtStyle(1));
      document.getElementById("nks-lpb-mode")?.addEventListener("click", () => {
        const nxtDt = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", nxtDt);
        if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") window.NKS_SET_TEMP_THEME_PREVIEW(previewTtRt);
        const mB = document.getElementById("nks-lpb-mode");
        if (mB) mB.textContent = getMdTxt();
      });
      document.getElementById("nks-lpb-save")?.addEventListener("click", () => {
        const qaB = document.getElementById("set-ram-quick-apply");
        cleanupTtPreview(false);
        if (qaB) qaB.click();
      });
      document.getElementById("nks-lpb-back")?.addEventListener("click", () => cleanupTtPreview(false));
      document.getElementById("nks-lpb-cancel")?.addEventListener("click", () => cleanupTtPreview(true));
    });

    const quickApplyBtn = document.getElementById("set-ram-quick-apply");
    if (quickApplyBtn) quickApplyBtn.addEventListener("click", async () => {
      const prevRt = (STORE.settings.ramadanTimetable && typeof STORE.settings.ramadanTimetable === "object") ? STORE.settings.ramadanTimetable : {};
      const validTh = ["off", "navy_royal", "emerald_light", "pearl_gold", "alhambra_ruby", "damascus_lapis", "mamluk_bronze", "sage_zellige", "eid_emerald", "eid_amethyst", "eid_rosegold", "national_17mai", "national_17mai_gold", "national_17mai_ivory", "new_year_gold", "new_year_indigo", "new_year_pearl"];
      const validSt = ["pearl_gold", "emerald_gold", "navy_gold", "alhambra_ruby", "damascus_lapis", "mamluk_bronze", "sage_zellige"];
      const validRc = ["ram_charcoal", "ram_pearl_dome", "ram_pearl_arch", "ram_emerald", "ram_navy", "ram_ruby", "ram_teal", "ram_ivory", "ram_indigo", "ram_sage"];
      const validEc = ["eid_emerald", "eid_navy", "eid_pearl", "eid_ruby", "eid_turq", "eid_sapphire"];
      const thVal = document.getElementById("set-ram-site-theme")?.value || "off";
      const stVal = document.getElementById("set-ram-style")?.value || "pearl_gold";
      const rcVal = document.getElementById("set-ram-def-card")?.value || "ram_ruby";
      const ecVal = document.getElementById("set-eid-def-card")?.value || "eid_emerald";
      const selIco = document.querySelector('input[name="set-ram-icon-radio"]:checked')?.value;
      const selRl  = document.querySelector('input[name="set-ram-lan-radio"]:checked')?.value;
      const selEo  = document.querySelector('input[name="set-eid-orn-radio"]:checked')?.value;
      const sel17Ico = document.querySelector('input[name="set-17mai-icon-radio"]:checked')?.value;
      const selNyIco = document.querySelector('input[name="set-newyear-icon-radio"]:checked')?.value;
      const mobSz  = document.getElementById("set-ram-mob-orn-size")?.value || "normal";
      const chosenTh = validTh.includes(thVal) ? thVal : "off";
      const purePalNow = !!(document.getElementById("set-ram-pure-palette")?.checked);
      const asEl = document.getElementById("set-ram-auto-sched");
      let autoSchedNow = !!(asEl?.checked);
      let disabledAutoForImmediate = false;
      if (chosenTh !== "off" && autoSchedNow) {
        autoSchedNow = false;
        disabledAutoForImmediate = true;
        if (asEl) asEl.checked = false;
      }
      const origBtnTxt = quickApplyBtn.textContent;
      quickApplyBtn.disabled = true;
      quickApplyBtn.textContent = "⏳ ...";
      try {
        STORE.settings.ramadanTimetable = {
          ...prevRt,
          siteTheme: chosenTh,
          siteThemePurePalette: purePalNow,
          timetableStyle: validSt.includes(stVal) ? stVal : "pearl_gold",
          watermarkMode: ["logo", "ornament", "both", "none"].includes(document.getElementById("set-ram-wm")?.value) ? document.getElementById("set-ram-wm").value : (prevRt.watermarkMode || "logo"),
          watermarkOpacity: Number(document.getElementById("set-ram-wm-op")?.value) || prevRt.watermarkOpacity || 0.09,
          showImsak: !!(document.getElementById("set-ram-show-imsak")?.checked),
          imsakOffsetMin: Math.max(5, Math.min(30, parseInt(document.getElementById("set-ram-imsak-min")?.value, 10) || 10)),
          showZakatFitrBar: !!(document.getElementById("set-ram-show-fitr")?.checked),
          defaultRamCard: validRc.includes(rcVal) ? rcVal : "ram_ruby",
          defaultEidCard: validEc.includes(ecVal) ? ecVal : "eid_emerald",
          showFloatingOrnaments: !!(document.getElementById("set-ram-show-orn")?.checked),
          autoScheduleTheme: autoSchedNow,
          autoSwitchToEid: !!(document.getElementById("set-ram-auto-eid")?.checked),
          iconStyle: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(String(selIco || "")) ? String(selIco) : (prevRt.iconStyle || "3"),
          autoSyncIconWithTheme: !!(document.getElementById("set-ram-auto-icon")?.checked),
          ramadanLanternStyle: ["mix","1","2"].includes(String(selRl || "")) ? String(selRl) : (prevRt.ramadanLanternStyle || "mix"),
          eidOrnamentStyle: ["mix","1","2","3","4"].includes(String(selEo || "")) ? String(selEo) : (prevRt.eidOrnamentStyle || "mix"),
          civic17MaiIconStyle: ["1","2","3"].includes(String(sel17Ico || "")) ? String(sel17Ico) : (prevRt.civic17MaiIconStyle || "1"),
          civicNewYearIconStyle: ["1","2","3"].includes(String(selNyIco || "")) ? String(selNyIco) : (prevRt.civicNewYearIconStyle || "1"),
          mobileLanternSize: ["normal","small","hidden"].includes(mobSz) ? mobSz : "normal",
          ornamentDisplaySize: ["medium","large"].includes(String(document.getElementById("set-ram-orn-display-size")?.value || "")) ? String(document.getElementById("set-ram-orn-display-size").value) : (prevRt.ornamentDisplaySize || "large"),
          emblemSpinSpeed: ["off","slow","normal","fast"].includes(String(document.getElementById("set-ram-emblem-spin")?.value || "")) ? String(document.getElementById("set-ram-emblem-spin").value) : (prevRt.emblemSpinSpeed || "normal")
        };
        saveStore(false, ["settings"]);
        if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") window.NKS_SET_TEMP_THEME_PREVIEW(null);
        if (typeof window.NKS_REFRESH_UI === "function") { try { window.NKS_REFRESH_UI(); } catch {} }
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushNow === "function") {
          try { await window.NKS_FIREBASE.pushNow(["settings"]); } catch {}
        }
        logAdminAction("ramadan_theme_quick", `${STORE.settings.ramadanTimetable.siteTheme} / ${STORE.settings.ramadanTimetable.timetableStyle} (pure:${purePalNow})`);
        const okMsg = (disabledAutoForImmediate && quickApplyBtn.dataset.autoOffMsg) || quickApplyBtn.dataset.okMsg || tAdm("savedOk");
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(okMsg, "success", 4200);
        const qSt = document.getElementById("set-ram-quick-status");
        if (qSt) { qSt.textContent = okMsg; qSt.style.display = "inline"; }
        const oldBar = document.getElementById("nks-live-theme-preview-bar");
        if (oldBar) oldBar.remove();
        const admM = document.getElementById("modal-admin-panel");
        if (admM) admM.classList.remove("is-live-preview-hidden");
        updateRamadanMobilePreview();
        updateTimetableMiniPreview();
      } finally {
        quickApplyBtn.disabled = false;
        quickApplyBtn.textContent = origBtnTxt;
      }
    });

    const livePrevBtn = document.getElementById("set-ram-live-preview");
    if (livePrevBtn) livePrevBtn.addEventListener("click", () => {
      const thSel = document.getElementById("set-ram-site-theme");
      const thVal = thSel?.value || "off";
      const thName = thSel?.selectedOptions?.[0]?.textContent || thVal;
      const stVal = document.getElementById("set-ram-style")?.value || "pearl_gold";
      const rcVal = document.getElementById("set-ram-def-card")?.value || "ram_ruby";
      const ecVal = document.getElementById("set-eid-def-card")?.value || "eid_emerald";
      const wmVal = document.getElementById("set-ram-wm")?.value || "logo";
      const wmOpVal = Number(document.getElementById("set-ram-wm-op")?.value) || 0.09;
      const selIco = document.querySelector('input[name="set-ram-icon-radio"]:checked')?.value || "3";
      const selRl  = document.querySelector('input[name="set-ram-lan-radio"]:checked')?.value || "mix";
      const selEo  = document.querySelector('input[name="set-eid-orn-radio"]:checked')?.value || "mix";
      const mobSz  = document.getElementById("set-ram-mob-orn-size")?.value || "normal";
      const previewRt = {
        siteTheme: thVal,
        siteThemePurePalette: !!(document.getElementById("set-ram-pure-palette")?.checked),
        timetableStyle: stVal,
        defaultRamCard: rcVal,
        defaultEidCard: ecVal,
        watermarkMode: wmVal,
        watermarkOpacity: wmOpVal,
        showFloatingOrnaments: !!(document.getElementById("set-ram-show-orn")?.checked),
        iconStyle: selIco,
        autoSyncIconWithTheme: !!(document.getElementById("set-ram-auto-icon")?.checked),
        ramadanLanternStyle: selRl,
        eidOrnamentStyle: selEo,
        civic17MaiIconStyle: document.querySelector('input[name="set-17mai-icon-radio"]:checked')?.value || "1",
        civicNewYearIconStyle: document.querySelector('input[name="set-newyear-icon-radio"]:checked')?.value || "1",
        mobileLanternSize: mobSz,
        ornamentDisplaySize: document.getElementById("set-ram-orn-display-size")?.value || "large",
        emblemSpinSpeed: document.getElementById("set-ram-emblem-spin")?.value || "normal"
      };
      if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") {
        window.NKS_SET_TEMP_THEME_PREVIEW(previewRt);
      }
      const admModalEl = document.getElementById("modal-admin-panel");
      if (admModalEl) admModalEl.classList.add("is-live-preview-hidden");
      const existingBar = document.getElementById("nks-live-theme-preview-bar");
      if (existingBar) existingBar.remove();
      const bar = document.createElement("div");
      bar.id = "nks-live-theme-preview-bar";
      bar.className = "nks-live-preview-bar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", livePrevBtn.dataset.tag || "Live Preview");
      const origDataTheme = document.documentElement.getAttribute("data-theme") || "light";
      const getModeBtnTxt = () => (document.documentElement.getAttribute("data-theme") === "dark")
        ? (livePrevBtn.dataset.mdLight || "☀️ Light")
        : (livePrevBtn.dataset.mdDark || "🌙 Dark");
      bar.innerHTML = `
        <div class="nlpb-info">
          <span class="nlpb-tag">${escapeHtml(livePrevBtn.dataset.tag || "Live Preview:")}</span>
          <strong class="nlpb-name" id="nks-lpb-name">${escapeHtml(thName)}</strong>
        </div>
        <div class="nlpb-actions">
          <button type="button" class="btn btn-outline btn-sm" id="nks-lpb-prev">${escapeHtml(livePrevBtn.dataset.prev || "◀")}</button>
          <button type="button" class="btn btn-outline btn-sm" id="nks-lpb-next">${escapeHtml(livePrevBtn.dataset.next || "▶")}</button>
          <button type="button" class="btn btn-outline btn-sm" id="nks-lpb-mode">${escapeHtml(getModeBtnTxt())}</button>
          <button type="button" class="btn btn-gold btn-sm" id="nks-lpb-save">${escapeHtml(livePrevBtn.dataset.save || "Save")}</button>
          <button type="button" class="btn btn-outline btn-sm" id="nks-lpb-back">${escapeHtml(livePrevBtn.dataset.back || "Back")}</button>
          <button type="button" class="btn btn-outline btn-sm nlpb-cancel-btn" id="nks-lpb-cancel">${escapeHtml(livePrevBtn.dataset.cancel || "Cancel")}</button>
        </div>`;
      document.body.appendChild(bar);
      window.scrollTo({ top: 0, behavior: "smooth" });

      document.getElementById("nks-lpb-mode")?.addEventListener("click", () => {
        const curDt = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const nxtDt = curDt === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", nxtDt);
        if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") {
          window.NKS_SET_TEMP_THEME_PREVIEW(previewRt);
        }
        const mBtn = document.getElementById("nks-lpb-mode");
        if (mBtn) mBtn.textContent = getModeBtnTxt();
      });

      const restorePanel = (revertTheme) => {
        if (revertTheme) {
          document.documentElement.setAttribute("data-theme", origDataTheme);
          if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") {
            window.NKS_SET_TEMP_THEME_PREVIEW(null);
          }
        }
        bar.remove();
        if (admModalEl) admModalEl.classList.remove("is-live-preview-hidden");
      };
      const cyclePreviewTheme = (delta) => {
        if (!thSel || !thSel.options || thSel.options.length < 2) return;
        const len = thSel.options.length;
        const curIdx = Math.max(0, thSel.selectedIndex);
        let nextIdx = (curIdx + delta + len) % len;
        if (thSel.options[nextIdx].value === "off" && len > 2) {
          nextIdx = (nextIdx + delta + len) % len;
        }
        thSel.selectedIndex = nextIdx;
        const nVal = thSel.value;
        const nLbl = thSel.options[nextIdx]?.textContent || nVal;
        previewRt.siteTheme = nVal;
        if (previewRt.autoSyncIconWithTheme && ADM_THEME_ICON_MAP[nVal]) { previewRt.iconStyle = ADM_THEME_ICON_MAP[nVal]; applyAutoIconForTheme(nVal); }
        if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") {
          window.NKS_SET_TEMP_THEME_PREVIEW(previewRt);
        }
        const nmEl = document.getElementById("nks-lpb-name");
        if (nmEl) nmEl.textContent = nLbl;
        syncThemeSwatchActive(nVal);
        updateRamadanMobilePreview();
      };
      bindPreviewSwipe(bar, cyclePreviewTheme);
      document.getElementById("nks-lpb-prev")?.addEventListener("click", () => cyclePreviewTheme(-1));
      document.getElementById("nks-lpb-next")?.addEventListener("click", () => cyclePreviewTheme(1));
      document.getElementById("nks-lpb-save")?.addEventListener("click", () => {
        const qaB = document.getElementById("set-ram-quick-apply");
        if (qaB) qaB.click();
        else restorePanel(false);
      });
      document.getElementById("nks-lpb-back")?.addEventListener("click", () => restorePanel(false));
      document.getElementById("nks-lpb-cancel")?.addEventListener("click", () => restorePanel(true));
    });
    updateRamadanMobilePreview();
        const saveRamBtn = document.getElementById("set-ram-save");
    if (saveRamBtn) saveRamBtn.addEventListener("click", async () => {
      const startVal = (document.getElementById("set-ram-start")?.value || "").trim();
      const enNow = !!(document.getElementById("set-ram-enabled")?.checked);
      const stEl = document.getElementById("set-ram-status");
      if (enNow && !/^\d{4}-\d{2}-\d{2}$/.test(startVal)) {
        if (stEl) { stEl.className = "alert-box alert-warn"; stEl.style.display = "block"; stEl.textContent = saveRamBtn.dataset.errDate || "⚠️"; }
        return;
      }
      const origTxt = saveRamBtn.textContent;
      saveRamBtn.disabled = true;
      saveRamBtn.textContent = "⏳ ...";
      try {
        const daysVal = Number(document.getElementById("set-ram-days")?.value) === 29 ? 29 : 30;
        const hijriVal = (document.getElementById("set-ram-hijri")?.value || "1448").trim().slice(0, 12);
        const welVal = (document.getElementById("set-ram-welcome")?.value || "").trim();
        const prevRt = (STORE.settings.ramadanTimetable && typeof STORE.settings.ramadanTimetable === "object") ? STORE.settings.ramadanTimetable : {};
        let welMap = (prevRt.welcome && typeof prevRt.welcome === "object") ? { ...prevRt.welcome } : { ...(DEFAULT_RAMADAN_WELCOME || {}) };
        if (welVal) {
          const prevTxt = pickLang(welMap, lang).trim();
          if (welVal !== prevTxt || Object.keys(welMap).length < 9) {
            const trMap = await autoTranslateToAllLangs(welVal, lang);
            welMap = { ...welMap, ...trMap, [lang]: welVal };
          }
        }
        const showImsNow = !!(document.getElementById("set-ram-show-imsak")?.checked);
        const rawImsMin = parseInt(document.getElementById("set-ram-imsak-min")?.value, 10);
        const imsMinNow = (Number.isFinite(rawImsMin) && rawImsMin >= 5 && rawImsMin <= 30) ? rawImsMin : 10;
        const styleVal = (document.getElementById("set-ram-style")?.value || "pearl_gold");
        const wmVal = (document.getElementById("set-ram-wm")?.value || "logo");
        const wmOpVal = Number(document.getElementById("set-ram-wm-op")?.value) || 0.09;
        const siteThVal = (document.getElementById("set-ram-site-theme")?.value || "off");
        const selIcoRadio = document.querySelector('input[name="set-ram-icon-radio"]:checked');
        const icoVal = (selIcoRadio && ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(selIcoRadio.value)) ? selIcoRadio.value : "3";
        const selEoRadio = document.querySelector('input[name="set-eid-orn-radio"]:checked');
        const eidOrnVal = (selEoRadio && ["mix", "1", "2", "3", "4"].includes(selEoRadio.value)) ? selEoRadio.value : "mix";
        const selRlRadio = document.querySelector('input[name="set-ram-lan-radio"]:checked');
        const ramLanVal = (selRlRadio && ["mix", "1", "2"].includes(selRlRadio.value)) ? selRlRadio.value : "mix";
        const mobOrnVal = document.getElementById("set-ram-mob-orn-size")?.value || "normal";
        const tarVal = (document.getElementById("set-ram-taraweeh")?.value || "").trim();
        let tarMap = (prevRt.taraweehNote && typeof prevRt.taraweehNote === "object") ? { ...prevRt.taraweehNote } : {};
        if (tarVal) {
          const prevTarTxt = pickLang(tarMap, lang).trim();
          if (tarVal !== prevTarTxt || Object.keys(tarMap).length < 9) {
            const trTar = await autoTranslateToAllLangs(tarVal, lang);
            tarMap = { ...tarMap, ...trTar, [lang]: tarVal };
          }
        } else {
          LANGS.forEach((lc) => { tarMap[lc] = ""; });
        }
        const eidWelVal = (document.getElementById("set-ram-eid-welcome")?.value || "").trim();
        let eidWelMap = (prevRt.eidGreeting && typeof prevRt.eidGreeting === "object") ? { ...prevRt.eidGreeting } : { ...(DEFAULT_EID_GREETING || {}) };
        if (eidWelVal) {
          const prevEidTxt = pickLang(eidWelMap, lang).trim();
          if (eidWelVal !== prevEidTxt || Object.keys(eidWelMap).length < 9) {
            const trEid = await autoTranslateToAllLangs(eidWelVal, lang);
            eidWelMap = { ...eidWelMap, ...trEid, [lang]: eidWelVal };
          }
        }
        const defRamCardVal = document.getElementById("set-ram-def-card")?.value || "ram_charcoal";
        const defEidCardVal = document.getElementById("set-eid-def-card")?.value || "eid_emerald";
        const showOrnNow = !!(document.getElementById("set-ram-show-orn")?.checked);
        const epEnNow = !!(document.getElementById("set-eid-pr-enabled")?.checked);
        const epDateVal = (document.getElementById("set-eid-pr-date")?.value || "").trim();
        const epTakbirVal = (document.getElementById("set-eid-pr-takbir")?.value || "08:30").trim();
        const epTimeVal = (document.getElementById("set-eid-pr-time")?.value || "09:00").trim();
        const epLocVal = (document.getElementById("set-eid-pr-loc")?.value || "").trim();
        const epNoteVal = (document.getElementById("set-eid-pr-note")?.value || "").trim();
        const epMapVal = (document.getElementById("set-eid-pr-map")?.value || "").trim();
        const showFitrNow = !!(document.getElementById("set-ram-show-fitr")?.checked);
        const progEnNow = !!(document.getElementById("set-ram-prog-en")?.checked);
        const progVal = (document.getElementById("set-ram-prog-note")?.value || "").trim();
        let progMap = (prevRt.ramadanProgramNote && typeof prevRt.ramadanProgramNote === "object") ? { ...prevRt.ramadanProgramNote } : {};
        if (progVal) {
          const prevProgTxt = pickLang(progMap, lang).trim();
          if (progVal !== prevProgTxt || Object.keys(progMap).length < 9) {
            const trProg = await autoTranslateToAllLangs(progVal, lang);
            progMap = { ...progMap, ...trProg, [lang]: progVal };
          }
        } else {
          LANGS.forEach((lc) => { progMap[lc] = ""; });
        }
        const prevEp = (prevRt.eidPrayer && typeof prevRt.eidPrayer === "object") ? prevRt.eidPrayer : {};
        let epLocMap = (prevEp.location && typeof prevEp.location === "object") ? { ...prevEp.location } : { ...(DEFAULT_EID_PRAYER_LOC || {}) };
        if (epLocVal) {
          const prevLocTxt = pickLang(epLocMap, lang).trim();
          if (epLocVal !== prevLocTxt || Object.keys(epLocMap).length < 9) {
            const trLoc = await autoTranslateToAllLangs(epLocVal, lang);
            epLocMap = { ...epLocMap, ...trLoc, [lang]: epLocVal };
          }
        }
        let epNoteMap = (prevEp.note && typeof prevEp.note === "object") ? { ...prevEp.note } : {};
        if (epNoteVal) {
          const prevNoteTxt = pickLang(epNoteMap, lang).trim();
          if (epNoteVal !== prevNoteTxt || Object.keys(epNoteMap).length < 9) {
            const trNote = await autoTranslateToAllLangs(epNoteVal, lang);
            epNoteMap = { ...epNoteMap, ...trNote, [lang]: epNoteVal };
          }
        } else {
          LANGS.forEach((lc) => { epNoteMap[lc] = ""; });
        }
        STORE.settings.ramadanTimetable = {
          enabled: enNow,
          startDate: startVal,
          days: daysVal,
          hijriYear: hijriVal || "1448",
          showImsak: showImsNow,
          imsakOffsetMin: imsMinNow,
          timetableStyle: ["pearl_gold", "emerald_gold", "navy_gold", "alhambra_ruby", "damascus_lapis", "mamluk_bronze", "sage_zellige"].includes(styleVal) ? styleVal : "pearl_gold",
          watermarkMode: ["logo", "ornament", "both", "none"].includes(wmVal) ? wmVal : "logo",
          watermarkOpacity: (wmOpVal >= 0.03 && wmOpVal <= 0.22) ? wmOpVal : 0.09,
          iconStyle: icoVal,
          autoSyncIconWithTheme: !!(document.getElementById("set-ram-auto-icon")?.checked),
          siteTheme: ["off", "navy_royal", "emerald_light", "pearl_gold", "alhambra_ruby", "damascus_lapis", "mamluk_bronze", "sage_zellige", "eid_emerald", "eid_amethyst", "eid_rosegold", "national_17mai", "national_17mai_gold", "national_17mai_ivory", "new_year_gold", "new_year_indigo", "new_year_pearl"].includes(siteThVal) ? siteThVal : "off",
          civic17MaiIconStyle: (["1","2","3"].includes(String(document.querySelector('input[name="set-17mai-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-17mai-icon-radio"]:checked').value) : (prevRt.civic17MaiIconStyle || "1")),
          civicNewYearIconStyle: (["1","2","3"].includes(String(document.querySelector('input[name="set-newyear-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-newyear-icon-radio"]:checked').value) : (prevRt.civicNewYearIconStyle || "1")),
          siteThemePurePalette: !!(document.getElementById("set-ram-pure-palette")?.checked),
          autoScheduleTheme: !!(document.getElementById("set-ram-auto-sched")?.checked),
          autoSwitchToEid: !!(document.getElementById("set-ram-auto-eid")?.checked),
          showFloatingOrnaments: showOrnNow,
          eidOrnamentStyle: eidOrnVal,
          ramadanLanternStyle: ramLanVal,
          mobileLanternSize: ["normal", "small", "hidden"].includes(mobOrnVal) ? mobOrnVal : "normal",
          ornamentDisplaySize: ["medium", "large"].includes(String(document.getElementById("set-ram-orn-display-size")?.value || "")) ? String(document.getElementById("set-ram-orn-display-size").value) : "large",
          emblemSpinSpeed: ["off", "slow", "normal", "fast"].includes(String(document.getElementById("set-ram-emblem-spin")?.value || "")) ? String(document.getElementById("set-ram-emblem-spin").value) : "normal",
          showZakatFitrBar: showFitrNow,
          ramadanProgramEnabled: progEnNow,
          ramadanProgramNote: progMap,
          eidPrayer: {
            enabled: epEnNow,
            date: epDateVal,
            takbirTime: epTakbirVal,
            prayerTime: epTimeVal,
            location: epLocMap,
            mapUrl: epMapVal,
            note: epNoteMap
          },
          autoDaysBefore: Math.max(0, Math.min(14, parseInt(document.getElementById("set-ram-auto-bef")?.value, 10) || 0)),
          autoDaysAfter: Math.max(0, Math.min(14, parseInt(document.getElementById("set-ram-auto-aft")?.value, 10) || 0)),
          defaultRamCard: ["ram_charcoal", "ram_pearl_dome", "ram_pearl_arch", "ram_emerald", "ram_navy", "ram_ruby", "ram_teal", "ram_ivory", "ram_indigo", "ram_sage"].includes(defRamCardVal) ? defRamCardVal : "ram_ruby",
          defaultEidCard: ["eid_emerald", "eid_navy", "eid_pearl", "eid_ruby", "eid_turq", "eid_sapphire"].includes(defEidCardVal) ? defEidCardVal : "eid_emerald",
          cardBgCustom: (prevRt && typeof prevRt.cardBgCustom === "string") ? prevRt.cardBgCustom : "",
          taraweehNote: tarMap,
          eidGreeting: eidWelMap,
          welcome: welMap
        };
        STORE.visibility = mergeVisibility(STORE.visibility);
        STORE.visibility.prayerRamadanBtn = enNow;
        saveStore(false, ["settings", "visibility"]);
        if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") window.NKS_SET_TEMP_THEME_PREVIEW(null);
        const _lpbOld = document.getElementById("nks-live-theme-preview-bar");
        if (_lpbOld) _lpbOld.remove();
        if (typeof window.NKS_REFRESH_UI === "function") { try { window.NKS_REFRESH_UI(); } catch {} }
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushNow === "function") {
          try { await window.NKS_FIREBASE.pushNow(["settings", "visibility"]); } catch {}
        }
        markAdminTabDirty("adm-display");
        logAdminAction("ramadan_timetable", `${enNow ? "visible" : "hidden"} ${startVal} (${daysVal}d, imsak:${showImsNow ? imsMinNow : "off"})`);
        const okMsg = saveRamBtn.dataset.okMsg || tAdm("savedOk");
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(okMsg, "success", 3400);
        renderAdmSettings();
        const stFresh = document.getElementById("set-ram-status");
        if (stFresh) { stFresh.className = "alert-box alert-success"; stFresh.style.display = "block"; stFresh.textContent = okMsg; }
      } finally {
        saveRamBtn.disabled = false;
        saveRamBtn.textContent = origTxt;
      }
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
      renderAdmDisplaySafe();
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
      renderAdmDisplaySafe();
      if (removed) {
        registerAdminUndo(removed.name || removed.id, () => {
          STORE.board = STORE.board || [];
          STORE.board.splice(Math.min(origIdx, STORE.board.length), 0, removed);
          saveStore(false, ["board", "settings"]); renderAdmSettings();
          renderAdmDisplaySafe();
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
      if (c) { c.active = chk.checked; saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe(); }
    }));
    box.querySelectorAll(".adm-vis-hl-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const h = (STORE.settings.halalPlaces || []).find(x => x.id === chk.dataset.id);
      if (h) { h.visible = chk.checked; saveStore(false, ["settings"]); renderAdmDisplaySafe(); }
    }));
    box.querySelectorAll(".adm-vis-bd-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const b = (STORE.board || []).find(x => x.id === chk.dataset.id);
      if (b) { b.visible = chk.checked; saveStore(false, ["board"]); renderAdmDisplaySafe(); }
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
    const dlArchExp = document.getElementById("dl-archive-expired");
    if (dlArchExp) dlArchExp.addEventListener("click", async () => {
      const todayIso = new Date().toISOString().slice(0, 10);
      const list = STORE.settings.deals || [];
      let cnt = 0;
      list.forEach((d) => {
        if (d && d.active !== false && typeof d.endDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d.endDate) && d.endDate < todayIso) {
          d.active = false;
          d.visible = false;
          cnt++;
        }
      });
      if (!cnt) {
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(dlExpUi.none, "info", 2800);
        return;
      }
      STORE.settings.deals = list;
      saveStore(false, ["settings"]);
      if (typeof window.NKS_REFRESH_UI === "function") { try { window.NKS_REFRESH_UI(); } catch {} }
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushNow === "function") {
        try { await window.NKS_FIREBASE.pushNow(["settings"]); } catch {}
      }
      logAdminAction("deals_archive_expired", `${cnt} expired deal(s) archived`);
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(dlExpUi.done.replace("{n}", String(cnt)), "success", 3400);
      renderAdmSettings();
    });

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
          uploadMediaToCloudOrKeep(out, "deals", "deal.webp").then((finalUrl) => {
            if (inp) inp.value = finalUrl;
            if (pv) pv.innerHTML = `<img src="${escapeHtml(finalUrl)}" alt="" style="max-height:76px;border-radius:8px;border:1px solid #cbd5e1;" />`;
            const isC = /^https:\/\//i.test(String(finalUrl || ""));
            toast(isC ? "☁️ Firebase Storage OK!" : ("✓ WebP (" + Math.round(out.length / 1024) + " KB)"), "success");
          });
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
          badge, address, mapsUrl, startDate, endDate, url, image,
          title: trTitle,
          desc: trDesc
        });
      }
      STORE.settings.deals = list;
      logPublicationEvent(list[0] && list[0].id === ("dl_" + nowStamp) ? "add" : "edit", "deals", titleTxt || storeName || "deal", list[0] ? list[0].id : "", storeName || "");
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-dl").forEach(b => b.addEventListener("click", () => {
      editingDealId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-dl-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.settings.deals || []).find(d => d.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; it.active = chk.checked; saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe(); }
    }));
    box.querySelectorAll(".adm-tog-dl").forEach(b => b.addEventListener("click", () => {
      const it = (STORE.settings.deals || []).find(d => d.id === b.dataset.id);
      if (it) { it.active = it.active === false ? true : false; saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe(); }
    }));
    box.querySelectorAll(".adm-del-dl").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.settings.deals || []).findIndex(d => d && d.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.settings.deals[origIdx] : null;
      if (editingDealId === b.dataset.id) editingDealId = null;
      STORE.settings.deals = (STORE.settings.deals || []).filter(d => d.id !== b.dataset.id);
      if (removed) logPublicationEvent("delete", "deals", pickLang(removed.title, lang) || removed.storeName || removed.id, removed.id, removed.storeName || "");
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe(); renderAdminWorkspaceChrome();
      if (removed) {
        registerAdminUndo(pickLang(removed.title, lang) || removed.storeName || removed.id, () => {
          STORE.settings.deals = STORE.settings.deals || [];
          STORE.settings.deals.splice(Math.min(origIdx, STORE.settings.deals.length), 0, removed);
          logPublicationEvent("restore", "deals", pickLang(removed.title, lang) || removed.storeName || removed.id, removed.id, "undo");
          saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe(); renderAdminWorkspaceChrome();
        }, () => {
          if (removed && removed.image) cleanupOrphanCloudUrls([removed.image]);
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
            uploadMediaToCloudOrKeep(out, "deals", "logo.webp").then((finalUrl) => cb(finalUrl || out));
          };
          im.src = String(rd.result || "");
        };
        rd.readAsDataURL(file);
      };

      const rowsHtml = allRows.map(st => {
        const isVis = st.isCustom ? (st.visible !== false && !hiddenSet.has(st.id)) : (!hiddenSet.has(st.id) && !(cms.weeklyStoreOverrides[st.id] && cms.weeklyStoreOverrides[st.id].hidden));
        const thumbSrc = safeMediaUrl(st.image || "") || st.defaultImage || "images/deals/deal-local-default.webp?v=12.22";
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
        <div id="adm-sec-link-health" class="adm-lhc-card">
          <div class="adm-lhc-head">
            <div>
              <strong style="color:var(--andalus-deep);font-size:0.88rem;">🔗 ${escapeHtml(({nb:"Lenkesjekk (Harstad-butikker, tilbud & skybilder)",en:"Link Health Check (Harstad Stores, Deals & Cloud Media)",ar:"فحص سلامة الروابط (متاجر هارستاد، العروض والصور السحابية)",ur:"لنک ہیلتھ چیک (ہارسٹاڈ اسٹورز اور کلاؤڈ تصاویر)",fa:"بررسی سلامت لینک‌ها (فروشگاه‌های هارستاد و تصاویر ابری)",ps:"د لینکونو روغتیا چک (د هارسټاد پلورنځي او انځورونه)",so:"Hubinta Xiriiriyeyaasha (Dukaamada Harstad & Sawirrada)",tr:"Bağlantı Sağlık Kontrolü (Harstad Mağazaları & Medya)",ku:"Kontrola Lînkan (Firoşgehên Harstad & Wêne)"})[lang] || "Link Health Check")}</strong>
              <div style="font-size:0.78rem;color:#475569;margin-top:2px;">${escapeHtml(({nb:"Kontrollerer tilgjengelighet på alle butikklenker, lokale tilbud og Firebase Storage-bilder med ett klikk.",en:"Checks reachability of all weekly store URLs, local deal links, and Firebase Storage images in one click.",ar:"يفحص بنقرة واحدة استجابة جميع روابط متاجر هارستاد الأسبوعية، روابط العروض المحلية، وصور Firebase Storage.",ur:"ایک کلک میں تمام اسٹور لنکس، آفرز اور کلاؤڈ تصاویر کی دستیابی چیک کریں۔",fa:"با یک کلیک در دسترس بودن همه لینک‌های فروشگاه‌ها، تخفیف‌ها و تصاویر ابری را بررسی می‌کند.",ps:"په یوه کلیک د ټولو پلورنځیو لینکونه، تخفیفونه او کلاوډ انځورونه چک کوي.",so:"Hal gujin ku hubi dhammaan xiriiriyeyaasha dukaamada iyo sawirrada Cloud.",tr:"Tek tıkla tüm mağaza broşür bağlantılarını, yerel fırsatları ve bulut görsellerini kontrol eder.",ku:"Bi yek klîkê hemû lînkên firoşgehan û wêneyên ewr kontrol dike."})[lang] || "")}</div>
            </div>
            <button type="button" class="btn btn-gold btn-sm" id="adm-lhc-run-btn">🔎 ${escapeHtml(({nb:"Kjør lenkesjekk nå",en:"Run Link Check Now",ar:"بدء فحص الروابط الآن",ur:"ابھی فحص شروع کریں",fa:"شروع بررسی لینک‌ها",ps:"اوس لینکونه چک کړئ",so:"Bilow Hubinta Hadda",tr:"Kontrolü Şimdi Başlat",ku:"Kontrolê Niha Dest Pê Bike"})[lang] || "Run Check")}</button>
          </div>
          <div id="adm-lhc-results" style="margin-top:10px;"></div>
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
        renderAdmDisplaySafe();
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
        if (removed) logPublicationEvent("delete", "deals", removed.name || sid, sid, "weekly-store");
        saveStore(false, ["settings"]);
        renderWeeklyStoresManager();
        if (removed) {
          registerAdminUndo(removed.name || sid, () => {
            cms.customWeeklyStores.splice(Math.min(origIdx, cms.customWeeklyStores.length), 0, removed);
            logPublicationEvent("restore", "deals", removed.name || sid, sid, "weekly-store-undo");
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
        logPublicationEvent("add", "deals", name, id, "weekly-store");
        saveStore(false, ["settings"]);
        toast(W.added, "success");
        renderWeeklyStoresManager();
        renderAdmDisplaySafe();
      });

      document.getElementById("adm-lhc-run-btn")?.addEventListener("click", async () => {
        const btn = document.getElementById("adm-lhc-run-btn");
        const outEl = document.getElementById("adm-lhc-results");
        if (!outEl) return;
        const LHC_9 = {
          nb: { running: "⏳ Sjekker HTTPS-lenker og skybilder...", ok: "✅ Verifisert OK", httpsOk: "🔒 Gyldig HTTPS", fail: "❌ Ødelagt / feilet", bad: "⚠️ Ugyldig URL", sum: (ok, tot) => `Resultat: ${ok} av ${tot} lenker/bilder er friske`, tStore: "Butikk", tDeal: "Lokalt tilbud", tCloud: "Skybilde", open: "Åpne ↗" },
          en: { running: "⏳ Checking HTTPS links & cloud images...", ok: "✅ Verified OK", httpsOk: "🔒 Valid HTTPS", fail: "❌ Broken / Failed", bad: "⚠️ Invalid URL", sum: (ok, tot) => `Result: ${ok} of ${tot} links/images healthy`, tStore: "Store", tDeal: "Local Deal", tCloud: "Cloud Image", open: "Open ↗" },
          ar: { running: "⏳ جارٍ فحص الروابط والصور السحابية...", ok: "✅ سليم ومُتحقّق", httpsOk: "🔒 رابط HTTPS صالح", fail: "❌ معطّل / مكسور", bad: "⚠️ رابط غير صالح", sum: (ok, tot) => `النتيجة: ${ok} من أصل ${tot} رابطاً وصورة بحالة سليمة`, tStore: "متجر أسبوعي", tDeal: "عرض محلي", tCloud: "صورة سحابية", open: "فتح ↗" },
          ur: { running: "⏳ لنکس اور تصاویر چیک ہو رہی ہیں...", ok: "✅ تصدیق شدہ درست", httpsOk: "🔒 درست HTTPS", fail: "❌ خراب / ناکام", bad: "⚠️ غلط لنک", sum: (ok, tot) => `نتیجہ: ${tot} میں سے ${ok} لنکس درست ہیں`, tStore: "اسٹور", tDeal: "مقامی آفر", tCloud: "کلاؤڈ تصویر", open: "کھولیں ↗" },
          fa: { running: "⏳ در حال بررسی لینک‌ها و تصاویر...", ok: "✅ تأییدشده و سالم", httpsOk: "🔒 HTTPS معتبر", fail: "❌ خراب / ناموفق", bad: "⚠️ لینک نامعتبر", sum: (ok, tot) => `نتیجه: ${ok} از ${tot} لینک و تصویر سالم است`, tStore: "فروشگاه", tDeal: "تخفیف محلی", tCloud: "تصویر ابری", open: "باز کردن ↗" },
          ps: { running: "⏳ لینکونه او انځورونه چک کېږي...", ok: "✅ تایید شوی سم", httpsOk: "🔒 سم HTTPS", fail: "❌ خراب", bad: "⚠️ ناسم لینک", sum: (ok, tot) => `پایله: له ${tot} څخه ${ok} لینکونه سم دي`, tStore: "پلورنځی", tDeal: "محلي تخفیف", tCloud: "کلاوډ انځور", open: "خلاص ↗" },
          so: { running: "⏳ Waa la hubinayaa...", ok: "✅ Waa la xaqiijiyay", httpsOk: "🔒 HTTPS sax ah", fail: "❌ Fashilmay", bad: "⚠️ URL khaldan", sum: (ok, tot) => `Natiijo: ${ok} ka mid ah ${tot} way shaqaynayaan`, tStore: "Dukaan", tDeal: "Qiimo-dhimis", tCloud: "Sawir Cloud", open: "Fur ↗" },
          tr: { running: "⏳ HTTPS bağlantıları ve görseller kontrol ediliyor...", ok: "✅ Doğrulandı", httpsOk: "🔒 Geçerli HTTPS", fail: "❌ Bozuk / Hatalı", bad: "⚠️ Geçersiz URL", sum: (ok, tot) => `Sonuç: ${tot} bağlantı/görselden ${ok} tanesi sağlam`, tStore: "Mağaza", tDeal: "Yerel Fırsat", tCloud: "Bulut Görsel", open: "Aç ↗" },
          ku: { running: "⏳ Lînk û wêne tên kontrolkirin...", ok: "✅ Piştrastkirî", httpsOk: "🔒 HTTPS derbasdar", fail: "❌ Têk çû", bad: "⚠️ URL nederbasdar", sum: (ok, tot) => `Encam: Ji ${tot} lînkan ${ok} baş in`, tStore: "Firoşgeh", tDeal: "Daxistin", tCloud: "Wêneyê Ewr", open: "Veke ↗" }
        };
        const L9 = LHC_9[lang] || LHC_9.nb;
        if (btn) btn.disabled = true;
        outEl.innerHTML = `<div class="alert-box alert-info" style="font-size:0.82rem;">${escapeHtml(L9.running)}</div>`;

        // Collect all URLs to check: weekly stores + local deals + Firebase Storage images
        const targets = [];
        allRows.forEach(st => {
          if (st && st.url) targets.push({ kind: "url", tag: L9.tStore, name: st.name, url: st.url });
        });
        ((STORE.settings && STORE.settings.deals) || []).forEach(d => {
          if (d && d.url) targets.push({ kind: "url", tag: L9.tDeal, name: d.storeName || pickLang(d.title, lang) || d.id, url: d.url });
        });
        const cloudImgs = new Set();
        const addCloud = (u, nm) => {
          if (typeof u === "string" && /^https:\/\/firebasestorage\.googleapis\.com\//i.test(u) && !cloudImgs.has(u)) {
            cloudImgs.add(u);
            targets.push({ kind: "img", tag: L9.tCloud, name: nm, url: u });
          }
        };
        ((STORE.gallery && STORE.gallery.photos) || []).forEach(p => p && addCloud(p.src, pickLang(p.caption, lang) || p.id));
        (STORE.news || []).forEach(n => n && addCloud(n.coverImage, pickLang(n.title, lang) || n.id));
        ((STORE.settings && STORE.settings.deals) || []).forEach(d => d && addCloud(d.image, d.storeName || d.id));
        if (STORE.settings && STORE.settings.mosqueRenovation) {
          addCloud(STORE.settings.mosqueRenovation.interiorPlanImage, "Mosque Interior");
          addCloud(STORE.settings.mosqueRenovation.exteriorPlanImage, "Mosque Exterior");
        }

        // CSP-compliant probe: uses strict URL/HTTPS parsing + img-src https: favicon ping (never violates connect-src!)
        const probeUrlCspSafe = (urlStr) => new Promise((resolve) => {
          let parsed = null;
          try { parsed = new URL(String(urlStr || "").trim()); } catch {}
          if (!parsed || parsed.protocol !== "https:" || !parsed.hostname || !parsed.hostname.includes(".")) {
            return resolve("bad");
          }
          if (typeof navigator !== "undefined" && navigator.onLine === false) return resolve("fail");
          let done = false;
          const timer = setTimeout(() => { if (!done) { done = true; resolve("https_ok"); } }, 4500);
          const ping = new Image();
          ping.referrerPolicy = "no-referrer";
          ping.onload = () => { if (!done) { done = true; clearTimeout(timer); resolve("ok"); } };
          ping.onerror = () => { if (!done) { done = true; clearTimeout(timer); resolve("https_ok"); } };
          ping.src = `${parsed.origin}/favicon.ico`;
        });

        const probeImg = (urlStr) => new Promise((resolve) => {
          let done = false;
          const timer = setTimeout(() => { if (!done) { done = true; resolve("fail"); } }, 6500);
          const im = new Image();
          im.onload = () => { if (!done) { done = true; clearTimeout(timer); resolve("ok"); } };
          im.onerror = () => { if (!done) { done = true; clearTimeout(timer); resolve("fail"); } };
          im.src = urlStr;
        });

        const results = await Promise.all(targets.map(async (t) => {
          const st = t.kind === "img" ? await probeImg(t.url) : await probeUrlCspSafe(t.url);
          return { ...t, status: st };
        }));

        const okCnt = results.filter(r => r.status === "ok" || r.status === "https_ok").length;
        try {
          localStorage.setItem("nks_last_lhc_result", JSON.stringify({ ok: okCnt, total: results.length, checkedAt: new Date().toISOString() }));
          if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.updatePerfChip === "function") window.__NKS_ADM_UI.updatePerfChip(lang);
        } catch {}
        const sumCls = okCnt === results.length ? "alert-success" : "alert-warn";
        outEl.innerHTML = `
          <div class="alert-box ${sumCls}" style="font-size:0.82rem;margin-bottom:8px;"><strong>${escapeHtml(L9.sum(okCnt, results.length))}</strong></div>
          <div class="table-responsive">
            <table class="data-table">
              <tbody>
                ${results.map(r => {
                  const pillCls = r.status === "ok" ? "is-add" : (r.status === "https_ok" ? "is-edit" : (r.status === "bad" ? "is-rest" : "is-del"));
                  const pillTxt = r.status === "ok" ? L9.ok : (r.status === "https_ok" ? L9.httpsOk : (r.status === "bad" ? L9.bad : L9.fail));
                  return `
                    <tr>
                      <td style="white-space:nowrap;font-size:0.76rem;color:#475569;">${escapeHtml(r.tag)}</td>
                      <td><strong>${escapeHtml(String(r.name || "").slice(0, 48))}</strong></td>
                      <td style="white-space:nowrap;"><span class="pub-act-pill ${pillCls}">${escapeHtml(pillTxt)}</span></td>
                      <td style="white-space:nowrap;"><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="padding:2px 7px;font-size:0.74rem;">${escapeHtml(L9.open)}</a></td>
                    </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        `;
        if (btn) btn.disabled = false;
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
        logPublicationEvent("edit", "encyclopedia", tVal || editingEncId, editingEncId, cat);
        editingEncId = null;
      } else {
        const newEncId = "cenc_" + Date.now();
        logPublicationEvent("add", "encyclopedia", tVal || newEncId, newEncId, cat);
        list.unshift({
          id: newEncId,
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
      saveStore(false, ["settings"]); notifyQuickSaved(); renderAdmSettings(); renderAdmDisplaySafe();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-enc").forEach(b => b.addEventListener("click", () => {
      editingEncId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-enc-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.settings.customEncyclopedia || []).find(x => x.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe(); }
    }));
    box.querySelectorAll(".adm-del-enc").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingEncId === b.dataset.id) editingEncId = null;
      const _delEncObj = (STORE.settings.customEncyclopedia || []).find(x => x && x.id === b.dataset.id);
      STORE.settings.customEncyclopedia = (STORE.settings.customEncyclopedia || []).filter(x => x.id !== b.dataset.id);
      if (_delEncObj) logPublicationEvent("delete", "encyclopedia", pickLang(_delEncObj.title, lang) || _delEncObj.id, _delEncObj.id, _delEncObj.cat || "");
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe();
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
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-ls").forEach(b => b.addEventListener("click", () => {
      editingLeisureId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-ls-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.settings.customLeisurePlaces || []).find(x => x.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe(); }
    }));
    box.querySelectorAll(".adm-del-ls").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingLeisureId === b.dataset.id) editingLeisureId = null;
      STORE.settings.customLeisurePlaces = (STORE.settings.customLeisurePlaces || []).filter(x => x.id !== b.dataset.id);
      saveStore(false, ["settings"]); renderAdmSettings(); renderAdmDisplaySafe();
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
      ["prayerWeather", L.prWeather], ["prayerAdhan", ext9("prAdhan", lang)], ["prayerMonthlyBtn", L.prMonthly], ["prayerRamadanBtn", ext9("prRamadan", lang) + ((STORE.settings && STORE.settings.ramadanTimetable && STORE.settings.ramadanTimetable.startDate) ? ` (${STORE.settings.ramadanTimetable.startDate})` : "")],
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
            ${dispReg.length ? `<div class="nks-heading-ico" style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--andalus-deep);"><img src="images/icon-member.png?v=12.22" class="board-badge-ico" alt="" width="16" height="16" /><span>${escapeHtml(ext9("bmRegHead", lang))} (${dispReg.length})</span></div><div class="vis-check-grid">${dispReg.map(b => pill(`data-v-bd="${escapeHtml(b.id)}"`, b.visible !== false, `${escapeHtml(pickLang(b.name, lang))}`)).join("")}</div>` : ""}
            ${dispDep.length ? `<div class="nks-heading-ico" style="margin-top:10px;font-size:0.8rem;font-weight:800;color:#0f4c5c;"><img src="images/icon-dsb-shield.png?v=12.22" class="board-badge-ico" alt="" width="16" height="16" /><span>${escapeHtml(ext9("bmDepHead", lang))} (${dispDep.length})</span></div><div class="vis-check-grid">${dispDep.map(b => pill(`data-v-bd="${escapeHtml(b.id)}"`, b.visible !== false, `${escapeHtml(pickLang(b.name, lang))}`)).join("")}</div>` : ""}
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
      const userRealMail = isRealEmail(u.authEmail) ? u.authEmail : (isRealEmail(u.username) ? u.username : "");
      return `
        <tr style="${editingAdminUserId === u.id || resettingAdminUserId === u.id ? "background:#fef9c3;" : ""}">
          <td>
            <strong dir="ltr" style="display:inline-block;">${escapeHtml(u.username)}</strong>
            ${u.firebaseUid ? `<span style="display:inline-block;margin-inline-start:5px;padding:1px 6px;border-radius:99px;background:#dcfce7;color:#065f46;font-size:0.68rem;font-weight:800;">☁️ Firebase</span>` : ""}
            ${u.displayName && u.displayName !== u.username ? `<br/><small style="color:var(--ink-muted);">${escapeHtml(u.displayName)}</small>` : ""}
          </td>
          <td style="white-space:nowrap;">
            <small style="color:var(--ink-muted);display:block;margin-bottom:4px;">🔒 ${escapeHtml(PW.notStored)}</small>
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
              <div style="display:flex;gap:6px;">
                <input type="password" id="adm-rst-old-pw" class="form-control" dir="ltr" style="direction:ltr;text-align:left;" value="" autocomplete="off" />
                <button type="button" class="btn btn-outline btn-sm" id="adm-rst-old-pw-vis" aria-pressed="false" title="👁️">👁️</button>
              </div>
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
        <h4 style="margin:0 0 6px;color:var(--andalus-deep);">${escapeHtml(STG.head)}</h4>
        <p style="font-size:0.82rem;color:#475569;margin:0 0 10px;line-height:1.5;">${escapeHtml(STG.desc)}</p>
        <div class="adm-stg-meter-head">
          <span><strong>${escapeHtml(STG.usedLbl)}</strong> <span dir="ltr">${escapeHtml(kbStr(lsTotal))} / 5.00 MB (${pctUsed}%)</span></span>
          <span>🖼️ ${escapeHtml(STG.b64Lbl)} <strong dir="ltr">${b64Count} (${escapeHtml(kbStr(b64Bytes))})</strong></span>
        </div>
        <div class="adm-stg-track"><div class="adm-stg-fill ${meterCls}" style="width:${pctUsed}%;"></div></div>
        <div class="adm-stg-grid">
          <span>🖼️ ${escapeHtml(STG.kGal)}: <strong dir="ltr">${escapeHtml(kbStr(szGal))}</strong></span>
          <span>📰 ${escapeHtml(STG.kNews)}: <strong dir="ltr">${escapeHtml(kbStr(szNews))}</strong></span>
          <span>🏗️ ${escapeHtml(STG.kMq)}: <strong dir="ltr">${escapeHtml(kbStr(szMq))}</strong></span>
          <span>💐 ${escapeHtml(STG.kGr)}: <strong dir="ltr">${escapeHtml(kbStr(szGr))}</strong></span>
          <span>🏷️ ${escapeHtml(STG.kDl)}: <strong dir="ltr">${escapeHtml(kbStr(szDl))}</strong></span>
          <span>⚙️ ${escapeHtml(STG.kSet)}: <strong dir="ltr">${escapeHtml(kbStr(szSet))}</strong></span>
          <span>🔒 ${escapeHtml(STG.kPrv)}: <strong dir="ltr">${escapeHtml(kbStr(szPrv))}</strong></span>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:0.83rem;font-weight:800;margin:10px 0 8px;cursor:pointer;color:#0b2239;">
          <input type="checkbox" id="adm-storage-enable-chk" ${cloudEnabled ? "checked" : ""} />
          <span>${escapeHtml(STC.enCloud)}</span>
        </label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0 12px;">
          <button type="button" class="btn btn-primary btn-sm" id="adm-storage-migrate-btn">${escapeHtml(STC.migBtn)}</button>
          <button type="button" class="btn btn-gold btn-sm" id="adm-storage-optimize-btn">${escapeHtml(STG.optBtn)}</button>
          <button type="button" class="btn btn-outline btn-sm" id="adm-storage-test-btn">${escapeHtml(STC.testBtn)}</button>
          <span class="adm-perf-pill ${curBucket && cloudEnabled ? "is-ok" : ""}">${curBucket && cloudEnabled ? "☁️ " + escapeHtml(STG.fbModeCloud) + " " + escapeHtml(curBucket) : "⚡ " + escapeHtml(STG.fbModeLoc)}</span>
        </div>
        <div id="adm-storage-opt-status" style="display:none;margin-bottom:10px;"></div>
        <div class="form-group" style="margin-bottom:0;">
          <label style="font-size:0.8rem;font-weight:700;">${escapeHtml(STG.fbLbl)}</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <input type="text" id="adm-storage-bucket-inp" class="form-control" dir="ltr" style="flex:1;min-width:220px;" value="${escapeHtml(curBucket)}" placeholder="norkultursenter-harstad.firebasestorage.app" />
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
  let pubArchActionFilter = "all";
  let pubArchSectionFilter = "all";
  let pubArchUserFilter = "all";
  let pubArchSearch = "";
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
        <td dir="ltr" style="white-space:nowrap;font-size:0.78rem;">${escapeHtml(ev.ts || "")}</td>
        <td style="white-space:nowrap;"><strong>${escapeHtml(ev.user || ev.username || "admin")}</strong></td>
        <td style="white-space:nowrap;">${actBadge(ev.action)}</td>
        <td style="white-space:nowrap;font-size:0.8rem;">${escapeHtml((P.sec && P.sec[ev.section]) || ev.section || "")}</td>
        <td style="white-space:normal;min-width:190px;font-weight:700;color:var(--andalus-deep);">${escapeHtml(ev.title || "—")}</td>
        <td style="white-space:normal;font-size:0.78rem;color:#475569;">${escapeHtml(ev.detail || "")}</td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div class="pub-arch-header">
        <div>
          <h4 style="margin:0 0 4px;color:var(--andalus-deep);">${escapeHtml(P.head)} <span dir="ltr">(${allLogs.length})</span></h4>
          <span class="pub-arch-lock-badge">${escapeHtml(P.badge)}</span>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center;">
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
      <p style="font-size:0.83rem;color:#475569;margin:8px 0 12px;line-height:1.55;">${escapeHtml(P.desc)}</p>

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
      </div>

      ${filtered.length ? `
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr><th>${escapeHtml(P.colTs)}</th><th>${escapeHtml(P.colUsr)}</th><th>${escapeHtml(P.colAct)}</th><th>${escapeHtml(P.colSec)}</th><th>${escapeHtml(P.colTit)}</th><th>${escapeHtml(P.colDet)}</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>` : `<div class="alert-box alert-info" style="font-size:0.84rem;">${escapeHtml(P.empty)}</div>`}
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
      const blob = new Blob(["\uFEFF" + csvRows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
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
                <td style="white-space:nowrap;" dir="ltr">${escapeHtml(ev.ts || "")}</td>
                <td>${escapeHtml(ev.user || ev.username || "admin")}</td>
                <td>${escapeHtml(ev.action || "")}</td>
                <td>${escapeHtml((P.sec && P.sec[ev.section]) || ev.section || "")}</td>
                <td style="font-weight:700;">${escapeHtml(ev.title || "")}</td>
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
        box.innerHTML = `<div class="alert-box alert-warn">${escapeHtml(ST.signInWarn)}</div>`;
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
      box.innerHTML = `
        <div class="alert-box alert-warn" style="line-height:1.7;">
          <strong>${escapeHtml(isDenied ? ST.rulesWarnHead : ST.signInWarn)}</strong>
          ${isDenied ? `<p style="margin:6px 0 0;font-size:0.86rem;">${escapeHtml(ST.rulesWarnBody)}</p>` : ""}
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="adm-stats-retry" style="margin-top:8px;">${escapeHtml(ST.btnRefresh)}</button>`;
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
        <div class="cms-card" style="margin-top:12px;">
          <h5 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(ST.dailyHead)} (<span dir="ltr">${escapeHtml(ym)}</span>)</h5>
          <div class="adm-stats-daily-chart" dir="ltr">
            ${dayVals.map(it => {
              const hPct = it.v > 0 ? Math.max(8, Math.round((it.v / maxD) * 100)) : 2;
              return `<div class="adm-stats-day-col" title="${ym}-${String(it.d).padStart(2, "0")}: ${it.v}"><span class="adm-stats-day-val">${it.v > 0 ? it.v : ""}</span><div class="adm-stats-day-bar ${it.v > 0 ? "has-val" : ""}" style="height:${hPct}%;"></div><span class="adm-stats-day-lbl">${it.d}</span></div>`;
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
          <h5 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(ST.secHead)} (${secRows.length})</h5>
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
                        <td style="white-space:normal;min-width:210px;">
                          <div style="font-weight:700;margin-bottom:4px;">${escapeHtml(r.label)}</div>
                          <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill" style="width:${barW}%;"></div></div>
                        </td>
                        <td dir="ltr" style="font-weight:800;">${r.count.toLocaleString()}</td>
                        <td dir="ltr">${share}%</td>
                      </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>` : `<div class="alert-box alert-info" style="margin:0;">${escapeHtml(ST.empty)}</div>`}
        </div>`;
    } else if (_statsActiveSubTab === "details") {
      activePanelHtml = `
        <div class="form-grid-2">
          ${subGroups.map((grp) => {
            const grpSum = grp.rows.reduce((a, r) => a + r.count, 0);
            const grpMax = grp.rows.length ? grp.rows[0].count : 1;
            return `
              <div class="cms-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:10px;">
                  <h5 style="margin:0;color:var(--andalus-deep);font-size:0.93rem;">${escapeHtml(grp.title)}</h5>
                  <span class="adm-stats-cat-chip" dir="ltr">${grpSum.toLocaleString()}</span>
                </div>
                ${grp.rows.length ? grp.rows.map((r) => {
                  const pct = grpSum > 0 ? Math.round((r.count / grpSum) * 100) : 0;
                  const barW = Math.max(5, Math.round((r.count / grpMax) * 100));
                  return `
                    <div style="margin-bottom:8px;">
                      <div style="display:flex;justify-content:space-between;gap:6px;font-size:0.82rem;font-weight:700;margin-bottom:3px;">
                        <span>${escapeHtml(r.label)}</span>
                        <span dir="ltr" style="white-space:nowrap;">${r.count.toLocaleString()} (${pct}%)</span>
                      </div>
                      <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill is-teal" style="width:${barW}%;"></div></div>
                    </div>`;
                }).join("") : `<div style="font-size:0.82rem;color:var(--ink-muted);">${escapeHtml(ST.subEmpty)}</div>`}
              </div>`;
          }).join("")}
        </div>`;
    } else if (_statsActiveSubTab === "topics") {
      activePanelHtml = `
        <div class="cms-card">
          <h5 style="margin:0 0 4px;color:var(--andalus-deep);">${escapeHtml(ST.topEncHead)}</h5>
          <p style="margin:0 0 10px;font-size:0.8rem;color:var(--ink-muted);">${escapeHtml(ST.topEncHint)}</p>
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
                        <td style="white-space:normal;min-width:220px;">
                          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                            <div style="font-weight:700;">${escapeHtml(r.title)} ${r.catLabel ? `<span class="adm-stats-cat-chip">${escapeHtml(r.catLabel)}</span>` : ""}</div>
                            <button type="button" class="btn btn-outline btn-sm adm-stats-open-enc" data-enc-id="${escapeHtml(r.id)}" style="padding:2px 8px;font-size:0.74rem;white-space:nowrap;">${escapeHtml(ST.openCardBtn)}</button>
                          </div>
                          <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill is-teal" style="width:${barW}%;"></div></div>
                        </td>
                        <td dir="ltr" style="font-weight:800;">${r.count.toLocaleString()}</td>
                        <td dir="ltr">${share}%</td>
                      </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>` : `<div class="alert-box alert-info" style="margin:0;">${escapeHtml(ST.topEncEmpty)}</div>`}
        </div>`;
    } else {
      activePanelHtml = `
        <div class="form-grid-2">
          <div class="cms-card">
            <h5 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(ST.langHead)}</h5>
            ${langRows.length ? langRows.map((r) => {
              const pct = totalLangViews > 0 ? Math.round((r.count / totalLangViews) * 100) : 0;
              return `
                <div style="margin-bottom:8px;">
                  <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;margin-bottom:3px;">
                    <span>${escapeHtml(r.label)}</span>
                    <span dir="ltr">${r.count.toLocaleString()} (${pct}%)</span>
                  </div>
                  <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill is-teal" style="width:${Math.max(4, pct)}%;"></div></div>
                </div>`;
            }).join("") : `<div style="font-size:0.84rem;color:var(--ink-muted);">${escapeHtml(ST.empty)}</div>`}
          </div>
          <div class="cms-card">
            <h5 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(ST.devHead)}</h5>
            ${devTot > 0 ? `
              <div style="margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:700;margin-bottom:4px;">
                  <span>${escapeHtml(ST.devMob)}</span>
                  <span dir="ltr">${mobCnt.toLocaleString()} (${mobPct}%)</span>
                </div>
                <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill" style="width:${Math.max(4, mobPct)}%;"></div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:700;margin-bottom:4px;">
                  <span>${escapeHtml(ST.devDesk)}</span>
                  <span dir="ltr">${deskCnt.toLocaleString()} (${deskPct}%)</span>
                </div>
                <div class="adm-stats-bar-track"><div class="adm-stats-bar-fill is-teal" style="width:${Math.max(4, deskPct)}%;"></div></div>
              </div>` : `<div style="font-size:0.84rem;color:var(--ink-muted);">${escapeHtml(ST.empty)}</div>`}
          </div>
        </div>
        <div class="cms-card" style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
            <h5 style="margin:0;color:var(--andalus-deep);">${escapeHtml(ST.wkHead)}</h5>
            ${wkPeakRow ? `<span class="adm-stats-growth-pill is-up">⭐ ${escapeHtml(ST.wkPeak)}: ${escapeHtml(wkPeakRow.label)} (${wkPeakRow.count})</span>` : ""}
          </div>
          ${wkTotal > 0 ? `
            <div class="adm-stats-wk-grid">
              ${wkRows.map(r => {
                const hPct = wkMax > 0 && r.count > 0 ? Math.max(12, Math.round((r.count / wkMax) * 100)) : 4;
                const isPeak = wkPeakRow && r.idx === wkPeakRow.idx;
                return `<div class="adm-stats-wk-col ${isPeak ? "is-peak" : ""}"><span class="adm-stats-day-val" dir="ltr">${r.count}</span><div class="adm-stats-wk-bar-wrap"><div class="adm-stats-wk-bar ${isPeak ? "is-peak" : ""}" style="height:${hPct}%;"></div></div><span class="adm-stats-wk-lbl">${escapeHtml(r.label)}</span></div>`;
              }).join("")}
            </div>` : `<div class="alert-box alert-info" style="margin:0;">${escapeHtml(ST.empty)}</div>`}
        </div>
        ${dailyChartHtml}`;
    }

    const updatedStr = activeDoc.updatedAt ? String(activeDoc.updatedAt).replace("T", " ").slice(0, 16) + " UTC" : "—";

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(ST.head)}</h4>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <select id="adm-stats-period" class="form-control" style="width:auto;min-width:170px;padding:5px 10px;font-size:0.84rem;">
            <option value="summary" ${_statsSelectedPeriod === "summary" ? "selected" : ""}>${escapeHtml(ST.periodAll)}</option>
            ${months.map(m => `<option value="${escapeHtml(m.id)}" ${_statsSelectedPeriod === m.id ? "selected" : ""}>${escapeHtml(ST.periodMonth)}: ${escapeHtml(m.month)} (${Number(m.data.visits) || 0})</option>`).join("")}
          </select>
          <button type="button" class="btn btn-outline btn-sm" id="adm-stats-refresh">${escapeHtml(ST.btnRefresh)}</button>
          <button type="button" class="btn btn-gold btn-sm" id="adm-stats-print">${escapeHtml(ST.btnPrint)}</button>
          <button type="button" class="btn btn-outline btn-sm" id="adm-stats-csv">${escapeHtml(ST.btnCsv)}</button>
          <button type="button" class="btn btn-danger btn-sm" id="adm-stats-reset">${escapeHtml(ST.btnReset)}</button>
        </div>
      </div>

      <div class="alert-box alert-info" style="font-size:0.82rem;margin-bottom:10px;">
        🔒 ${escapeHtml(ST.sub)}
        <span style="margin-inline-start:8px;opacity:0.82;">(${escapeHtml(ST.updatedLbl)}: <bdi dir="ltr">${escapeHtml(updatedStr)}</bdi>)</span>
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

      <div class="filter-pills adm-stats-subtabs" style="margin:12px 0;">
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
          <h3 style="margin:12px 0 5px;font-size:10.5pt;color:#0b2239;">${escapeHtml(g.title)}</h3>
          <table class="print-prayer-table">
            <thead><tr><th>${escapeHtml(ST.colRank)}</th><th>${escapeHtml(ST.colSec)}</th><th>${escapeHtml(ST.colViews)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
            <tbody>
              ${g.rows.map((r, idx) => `<tr><td>${idx + 1}</td><td>${escapeHtml(r.label)}</td><td dir="ltr">${r.count}</td><td dir="ltr">${gTot > 0 ? Math.round((r.count / gTot) * 100) : 0}%</td></tr>`).join("")}
            </tbody>
          </table>`;
      }).join("");
      const bodyHtml = `
        <div style="display:flex;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
          <div style="flex:1;min-width:120px;border:1px solid #cbd7e6;border-radius:6px;padding:8px;text-align:center;">
            <div style="font-size:8.5pt;color:#475569;">${escapeHtml(ST.kpiToday)}</div>
            <div style="font-size:14pt;font-weight:800;color:#0b2239;" dir="ltr">${todayVisits}</div>
          </div>
          <div style="flex:1;min-width:120px;border:1px solid #cbd7e6;border-radius:6px;padding:8px;text-align:center;">
            <div style="font-size:8.5pt;color:#475569;">${escapeHtml(_statsSelectedPeriod === "summary" ? ST.kpiMonth : `${ST.periodMonth} (${compareYm})`)}</div>
            <div style="font-size:14pt;font-weight:800;color:#0b2239;" dir="ltr">${compareMoVisits}</div>
            ${growthPlainText ? `<div style="font-size:7.6pt;color:#0F513D;font-weight:700;margin-top:2px;">${escapeHtml(growthPlainText)}</div>` : ""}
          </div>
          <div style="flex:1;min-width:120px;border:1px solid #cbd7e6;border-radius:6px;padding:8px;text-align:center;">
            <div style="font-size:8.5pt;color:#475569;">${escapeHtml(ST.kpiTotal)}</div>
            <div style="font-size:14pt;font-weight:800;color:#0b2239;" dir="ltr">${totalVisits}</div>
          </div>
          <div style="flex:1;min-width:120px;border:1px solid #cbd7e6;border-radius:6px;padding:8px;text-align:center;">
            <div style="font-size:8.5pt;color:#475569;">${escapeHtml(ST.kpiMobile)}</div>
            <div style="font-size:14pt;font-weight:800;color:#0b2239;" dir="ltr">${devTot > 0 ? mobPct + "%" : "—"}</div>
          </div>
        </div>
        <h3 style="margin:8px 0 6px;font-size:11pt;color:#0b2239;">${escapeHtml(ST.secHead)}</h3>
        <table class="print-prayer-table">
          <thead><tr><th>${escapeHtml(ST.colRank)}</th><th>${escapeHtml(ST.colSec)}</th><th>${escapeHtml(ST.colViews)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
          <tbody>
            ${secRows.map((r, idx) => `<tr><td>${idx + 1}</td><td>${escapeHtml(r.label)}</td><td dir="ltr">${r.count}</td><td dir="ltr">${totalSecViews > 0 ? Math.round((r.count / totalSecViews) * 100) : 0}%</td></tr>`).join("")}
          </tbody>
        </table>
        ${subTablesHtml}
        ${topEncRows.length ? `
          <h3 style="margin:12px 0 6px;font-size:11pt;color:#0b2239;">${escapeHtml(ST.topEncHead)}</h3>
          <table class="print-prayer-table">
            <thead><tr><th>${escapeHtml(ST.colRank)}</th><th>${escapeHtml(ST.colTopic)}</th><th>${escapeHtml(ST.colReads)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
            <tbody>
              ${topEncRows.map((r, idx) => `<tr><td>${idx + 1}</td><td>${escapeHtml(r.title)}</td><td dir="ltr">${r.count}</td><td dir="ltr">${totalTopEncReads > 0 ? Math.round((r.count / totalTopEncReads) * 100) : 0}%</td></tr>`).join("")}
            </tbody>
          </table>` : ""}
        <h3 style="margin:12px 0 6px;font-size:11pt;color:#0b2239;">${escapeHtml(ST.langHead)}</h3>
        <table class="print-prayer-table">
          <thead><tr><th>${escapeHtml(ST.langHead)}</th><th>${escapeHtml(ST.colViews)}</th><th>${escapeHtml(ST.colShare)}</th></tr></thead>
          <tbody>
            ${langRows.map(r => `<tr><td>${escapeHtml(r.label)}</td><td dir="ltr">${r.count}</td><td dir="ltr">${totalLangViews > 0 ? Math.round((r.count / totalLangViews) * 100) : 0}%</td></tr>`).join("")}
          </tbody>
        </table>
        ${wkTotal > 0 ? `
          <h3 style="margin:12px 0 6px;font-size:11pt;color:#0b2239;">${escapeHtml(ST.wkHead)}</h3>
          <table class="print-prayer-table">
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

  window.__NKS_ADM_MODS.governance = {
    renderAdmSettings,
    renderAdmDisplay,
    renderAdmUsers,
    renderAdmPubArchive,
    renderAdmStats,
    hasUnsavedDisplayChanges: () => _displayPendingChanges > 0,
    resetDisplayPending: () => { _displayPendingChanges = 0; _displayLastSavedMsg = ""; },
    resetAdminUserEdit: () => { editingAdminUserId = null; resettingAdminUserId = null; }
  };
})();
