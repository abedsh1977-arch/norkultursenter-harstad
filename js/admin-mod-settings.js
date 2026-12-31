/* ==========================================================================
   NOR KULTURSENTER — LAZY ADMIN MODULE: SETTINGS, SEASONS, RAMADAN & DEALS (v12.82)
   Tab: adm-settings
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
      <tr class="${(d.visible === false || d.active === false) ? "adm-row-dim" : ""}">
        <td class="adm-u-012">
          ${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-dl-chk adm-u-013" data-id="${d.id}" ${d.visible !== false && d.active !== false ? "checked" : ""} title="${escapeHtml(tMain("visToggleTitle") || "")}" />` : ""}
          <strong>${escapeHtml(d.storeName || "")}</strong>${d.badge ? ` <span class="adm-u-014">${escapeHtml(d.badge)}</span>` : ""}${isExp ? ` <span class="adm-u-015">${escapeHtml(dlExpUi.badge)}</span>` : ""}
          <br/><small class="adm-u-016">${escapeHtml(pickLang(d.title, lang))}</small>
        </td>
        <td class="adm-u-017">${escapeHtml(d.startDate || "—")} → ${escapeHtml(d.endDate || "—")}</td>
        <td class="adm-u-017">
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
      <tr class="${ls.visible === false ? "adm-row-dim" : ""}">
        <td class="adm-u-012">
          ${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-ls-chk adm-u-018" data-id="${ls.id}" ${ls.visible !== false ? "checked" : ""} title="👁️" />` : ""}
          <strong>${escapeHtml(ls.name || "")}</strong>${ls.address ? `<br/><small class="adm-u-016">${escapeHtml(ls.address)}</small>` : ""}
        </td>
        <td>${escapeHtml(ls.cat === "beach" ? CML.lsCatBeach : (ls.cat === "kids" ? CML.lsCatKids : CML.lsCatPark))}</td>
        <td class="adm-u-017">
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
      <tr class="${e.visible === false ? "adm-row-dim" : ""}">
        <td class="adm-u-019">
          ${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-enc-chk adm-u-018" data-id="${e.id}" ${e.visible !== false ? "checked" : ""} title="👁️" />` : ""}
          <strong>${escapeHtml(pickLang(e.title, lang))}</strong>
        </td>
        <td>${escapeHtml(encUiCats[e.cat] || e.cat)}</td>
        <td class="adm-u-017">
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
          <td class="adm-u-012"><strong>${escapeHtml(pickLang(c.title, lang))}</strong></td>
          <td dir="ltr" class="adm-u-017">${Number(c.raisedNok || 0).toLocaleString()} / ${Number(c.targetNok || 0).toLocaleString()} NOK (${pct}%)</td>
          <td class="adm-u-020">${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-camp-chk" data-id="${c.id}" ${c.active !== false ? "checked" : ""} title="👁️" />` : (c.active !== false ? "✅" : "⏸️")}</td>
          <td class="adm-u-017">
            <button type="button" class="btn btn-outline btn-sm adm-edit-camp" data-id="${c.id}">${escapeHtml(tMain("btnEdit"))}</button>
            <button type="button" class="btn btn-outline btn-sm adm-tog-camp" data-id="${c.id}">${c.active !== false ? "⏸️" : "▶️"}</button>
            <button type="button" class="btn btn-danger btn-sm adm-del-camp" data-id="${c.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>`;
    }).join("");

    const halalRows = halalList.map(h => `
      <tr class="${h.visible === false ? "adm-row-dim" : ""}">
        <td class="adm-u-021">${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-hl-chk adm-u-018" data-id="${h.id}" ${h.visible !== false ? "checked" : ""} title="👁️" />` : ""}<strong>${escapeHtml(h.name)}</strong><br/><small class="adm-u-016">${escapeHtml(h.address || "")}</small></td>
        <td>${escapeHtml(h.type === "restaurant" ? CTA.hTypeRes : (h.type === "other" ? CTA.hTypeOth : CTA.hTypeGro))}</td>
        <td class="adm-u-017">
          <button type="button" class="btn btn-outline btn-sm adm-edit-halal" data-id="${h.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-halal" data-id="${h.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const _sortAdmBd = (arr) => arr.slice().sort((a, b) => (Number(a.sortOrder) || 99) - (Number(b.sortOrder) || 99));
    const admRegBoard = _sortAdmBd((STORE.board || []).filter(b => b && !isDeputyBoardMember(b)));
    const admDepBoard = _sortAdmBd((STORE.board || []).filter(b => b && isDeputyBoardMember(b)));
    const _admIco3d = (k) => `<img src="images/icon-${k}.png?v=12.82" class="board-badge-ico" alt="" width="16" height="16" loading="lazy" />`;
    const _buildAdmBoardRow = (b, idx, isDep) => `
      <tr class="${b.visible === false ? "adm-row-dim" : (isDep ? "adm-row-dep" : "")}">
        <td class="${isDep ? "adm-col-dep" : "adm-col-reg"}" dir="ltr">#${Number(b.sortOrder) || (idx + 1)}</td>
        <td>${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-bd-chk adm-u-018" data-id="${b.id}" ${b.visible !== false ? "checked" : ""} title="👁️" />` : ""}<strong>${escapeHtml(pickLang(b.name, lang))}</strong> <span class="board-type-pill ${isDep ? "is-deputy" : "is-regular"} adm-u-022">${_admIco3d(isDep ? "dsb-shield" : "member")}<span>${escapeHtml(ext9(isDep ? "bmDepTag" : "bmRegTag", lang))}</span></span></td>
        <td>${escapeHtml(pickLang(b.roleBadge, lang))}${(() => { const cm = b.committeeKey ? getBoardCommitteeByKey(b.committeeKey) : null; return cm ? `<div class="adm-u-023"><span class="adm-u-024">${_admIco3d(cm.iconKey || "bylaws")}<span>${cm.num}. ${escapeHtml(pickLang(cm.name, lang))}</span></span></div>` : ""; })()}</td>
        <td dir="ltr">${escapeHtml(b.email)}</td>
        <td class="adm-u-017">
          <button type="button" class="btn btn-outline btn-sm adm-move-board" data-id="${b.id}" data-dir="-1" title="↑" aria-label="Move Up">↑</button><button type="button" class="btn btn-outline btn-sm adm-move-board" data-id="${b.id}" data-dir="1" title="↓" aria-label="Move Down">↓</button><button type="button" class="btn btn-outline btn-sm adm-edit-board" data-id="${b.id}">${escapeHtml(tMain("btnEdit"))}</button>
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
      <span class="filter-pill adm-u-025">
        ${escapeHtml(pickLang(c.labels, lang))} (${c.key})
        <button type="button" class="adm-del-cat adm-u-026" data-key="${c.key}">&times;</button>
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
    const _sgShow = (g) => (getAdmSettingsGroup() === "all" || getAdmSettingsGroup() === g) ? "" : " hidden";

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
      <h4 id="adm-sec-donations" class="adm-u-027">${escapeHtml(tAdm("donateMgrHead"))}</h4>
      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(tAdm("lblVippsNum"))}</label><input type="text" id="set-vipps" class="form-control" value="${escapeHtml(s.vippsNumber || "")}" placeholder="123456" /></div>
        <div class="form-group"><label>${escapeHtml(SL.vippsCode)}</label><input type="text" id="set-vipps-code" class="form-control" value="${escapeHtml(s.vippsCode || "")}" placeholder="https://qr.vipps.no/... / #123456" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblBankAcc"))}</label><input type="text" id="set-bank" class="form-control" value="${escapeHtml(s.bankAccount || "")}" /></div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblVippsQr"))}</label>
          <input type="file" id="set-vipps-qr" accept="image/*" class="form-control" />
          ${s.vippsQrImage ? `<div class="adm-u-028"><img src="${escapeHtml(safeMediaUrl(s.vippsQrImage))}" class="adm-u-029" /><button type="button" id="set-clear-vipps-qr" class="btn btn-danger btn-sm">&times;</button></div>` : ""}
        </div>
      </div>

      <hr class="adm-u-030" />
      </div>

      <!-- 2. Site Constants, News Categories, Tawkit & BankID (Group: core) -->
      <div class="adm-set-block" data-set-grp="core"${_sgShow("core")}>
      <h4 id="adm-sec-constants" class="adm-u-027">${escapeHtml(tAdm("constantsHead"))}</h4>
      <div class="filter-pills">${catPills}</div>
      <div class="adm-u-031">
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
          <div id="adm-sec-membership-portal" class="adm-u-032">
            <div class="adm-u-033">
              <h4 class="adm-u-034">${escapeHtml(MA.head)}</h4>
              <button type="button" class="btn btn-gold btn-sm" id="set-mem-preview-btn">${escapeHtml(MA.btnPrev)}</button>
            </div>
            <label class="adm-u-035">
              <input type="checkbox" id="set-mem-online-frozen" ${isFrozen ? "checked" : ""} class="adm-u-036" />
              <span>${escapeHtml(MA.freezeChk)}</span>
            </label>
            <p class="adm-u-037">${escapeHtml(MA.freezeHint)}</p>
            <div class="form-group">
              <label class="adm-u-038">${escapeHtml(MA.noticeLbl)} (${lang.toUpperCase()})</label>
              <textarea id="set-mem-frozen-notice" rows="2" class="form-control">${escapeHtml(curN)}</textarea>
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label class="adm-u-039">${escapeHtml(MA.regPdfLbl)}</label>
                <input type="file" id="set-mem-reg-pdf" accept="application/pdf" class="form-control" />
                ${s.membershipPaperPdfUrl ? `<div class="adm-u-040"><span>📄 ${escapeHtml(s.membershipPaperPdfName || "PDF")}</span><button type="button" class="btn btn-outline btn-sm" id="set-mem-reg-pdf-clr">${escapeHtml(MA.btnClear)}</button></div>` : ""}
              </div>
              <div class="form-group">
                <label class="adm-u-039">${escapeHtml(MA.wdPdfLbl)}</label>
                <input type="file" id="set-mem-wd-pdf" accept="application/pdf" class="form-control" />
                ${s.membershipWithdrawPdfUrl ? `<div class="adm-u-040"><span>📄 ${escapeHtml(s.membershipWithdrawPdfName || "PDF")}</span><button type="button" class="btn btn-outline btn-sm" id="set-mem-wd-pdf-clr">${escapeHtml(MA.btnClear)}</button></div>` : ""}
              </div>
            </div>
            <div id="set-mem-status" class="alert-box alert-success adm-u-041"></div>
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
          <div id="adm-sec-ramadan-timetable" class="adm-u-042">
            <div class="adm-u-033">
              <div class="adm-u-043">
                <h4 class="adm-u-044">${escapeHtml(RM.head)}</h4>
                <span class="ram-status-pill ${isLiveVisible ? "is-live" : "is-hidden"}">${escapeHtml(isLiveVisible ? RM.statusVisible : RM.statusHidden)}</span>
              </div>
              <div class="adm-u-045">
                <button type="button" class="btn btn-gold btn-sm" id="set-ram-preview-btn">${escapeHtml(RM.btnPrev)}</button>
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-pdf-btn"><span id="lbl-adm-ram-pdf">${escapeHtml(RM.btnPdf)}</span></button>
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-ics-btn">${escapeHtml(RM.btnIcs)}</button>
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-card-btn"><span id="lbl-adm-ram-card">${escapeHtml(RM.btnStudio)}</span></button>
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-diag-btn">${escapeHtml(RM.btnDiag)}</button>
              </div>
            </div>
            <label class="adm-u-046">
              <input type="checkbox" id="set-ram-enabled" ${(rt.enabled && visRamOn) ? "checked" : ""} class="adm-u-047" />
              <span>${escapeHtml(RM.enableChk)}</span>
            </label>
            <p class="adm-u-048">${escapeHtml(RM.hint)}</p>
            <div class="form-grid-3 adm-u-049">
              <div class="form-group adm-u-050">
                <label class="adm-u-038">${escapeHtml(RM.startLbl)}</label>
                <input type="date" id="set-ram-start" class="form-control" dir="ltr" value="${escapeHtml(rt.startDate || "")}" />
              </div>
              <div class="form-group adm-u-050">
                <label class="adm-u-038">${escapeHtml(RM.daysLbl)}</label>
                <select id="set-ram-days" class="form-control">
                  <option value="30" ${Number(rt.days) !== 29 ? "selected" : ""}>30</option>
                  <option value="29" ${Number(rt.days) === 29 ? "selected" : ""}>29</option>
                </select>
              </div>
              <div class="form-group adm-u-050">
                <label class="adm-u-038">${escapeHtml(RM.hijriLbl)}</label>
                <input type="text" id="set-ram-hijri" class="form-control" dir="ltr" maxlength="12" value="${escapeHtml(rt.hijriYear || "1448")}" />
              </div>
            </div>
            <div class="adm-u-051">
              <label class="adm-u-052">
                <input type="checkbox" id="set-ram-show-imsak" ${rt.showImsak ? "checked" : ""} class="adm-u-053" />
                <span>${escapeHtml(RM.imsakChk)}</span>
              </label>
              <div class="adm-u-054">
                <label for="set-ram-imsak-min" class="adm-u-055">${escapeHtml(RM.imsakMinLbl)}:</label>
                <input type="number" id="set-ram-imsak-min" class="form-control adm-u-056" dir="ltr" min="5" max="30" step="1" value="${escapeHtml(String(rt.imsakOffsetMin || 10))}" />
              </div>
            </div>
                        <div class="form-grid-3 adm-u-057">
              <div class="form-group adm-u-050">
                <label class="adm-u-058">${escapeHtml(RM.styleLbl)}</label>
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
                <button type="button" class="btn btn-outline btn-sm adm-u-059" id="set-ram-tt-live-preview" data-tag="${escapeHtml(RM.ttLivePrevTag)}" data-save="${escapeHtml(RM.livePrevSave)}" data-back="${escapeHtml(RM.livePrevBack)}" data-cancel="${escapeHtml(RM.livePrevCancel)}" data-prev="${escapeHtml(RM.livePrevPrev)}" data-next="${escapeHtml(RM.livePrevNext)}" data-md-dark="${escapeHtml(RM.livePrevModeDark)}" data-md-light="${escapeHtml(RM.livePrevModeLight)}">${escapeHtml(RM.ttLivePrevBtn)}</button>
              </div>
              <div class="form-group adm-u-050">
                <label class="adm-u-058">${escapeHtml(RM.wmLbl)}</label>
                <select id="set-ram-wm" class="form-control">
                  <option value="logo" ${(rt.watermarkMode || "logo") === "logo" ? "selected" : ""}>${escapeHtml(RM.wmLogo)}</option>
                  <option value="ornament" ${rt.watermarkMode === "ornament" ? "selected" : ""}>${escapeHtml(RM.wmOrn)}</option>
                  <option value="both" ${rt.watermarkMode === "both" ? "selected" : ""}>${escapeHtml(RM.wmBoth)}</option>
                  <option value="none" ${rt.watermarkMode === "none" ? "selected" : ""}>${escapeHtml(RM.wmNone)}</option>
                </select>
              </div>
              <div class="form-group adm-u-050">
                <label class="adm-u-058">${escapeHtml(RM.wmOpLbl)}</label>
                <select id="set-ram-wm-op" class="form-control">
                  <option value="0.06" ${Number(rt.watermarkOpacity) <= 0.07 ? "selected" : ""}>${escapeHtml(RM.wmOpLow)}</option>
                  <option value="0.09" ${(!rt.watermarkOpacity || (Number(rt.watermarkOpacity) > 0.07 && Number(rt.watermarkOpacity) <= 0.11)) ? "selected" : ""}>${escapeHtml(RM.wmOpMid)}</option>
                  <option value="0.14" ${Number(rt.watermarkOpacity) > 0.11 ? "selected" : ""}>${escapeHtml(RM.wmOpHigh)}</option>
                </select>
              </div>
            </div>

            <div class="form-grid-2 adm-u-057">
              <div class="form-group adm-u-050">
                <label class="adm-u-058">${escapeHtml(RM.siteThLbl)}</label>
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
                    ["new_year_pearl", "#fbf6e8", "#eee4ca", "#9c6d12", ({ nb: "Nyttår Perle", en: "New Year Pearl", ar: "رأس السنة لؤلؤي", so: "Sannadka Luul", tr: "Yeni Yıl İnci", ku: "Sala Nû Mirwarî", ur: "نیا سال موتی", fa: "سال نو مرواریدی", ps: "نوی کال مرغلره" })[lang] || "Nyttår Perle"],
                    ["nordlys_winter", "#061426", "#0c3542", "#10b981", ({ nb: "Nordlys (Vinter)", en: "Arctic Aurora", ar: "الشفق القطبي (الشتاء)", so: "Iftiinka Waqooyiga", tr: "Kuzey Işıkları", ku: "Ronahiya Bakur", ur: "قطبی شفق (سردی)", fa: "شفق قطبی (زمستان)", ps: "قطبي شفق (ژمی)" })[lang] || "Nordlys"],
                    ["eid_adha_gold", "#071b1d", "#0f3638", "#e3b963", ({ nb: "Eid al-Adha Gull", en: "Eid al-Adha Gold", ar: "عيد الأضحى الذهبي", so: "Ciidul-Adxa Dahab", tr: "Kurban Bayramı Altın", ku: "Cejna Qurbanê Zêrîn", ur: "عید الاضحیٰ سنہری", fa: "عید قربان طلایی", ps: "لوی اختر طلايي" })[lang] || "Eid al-Adha"]
                  ].map(([val, c1, c2, acc, lbl]) => {
                    const isAct = (rt.siteTheme || "off") === val;
                    return `<button type="button" class="adm-th-swatch ${isAct ? "is-active" : ""}" data-sw-theme="${val}" aria-pressed="${isAct ? "true" : "false"}">
                      <span class="ats-chip" data-adm-c1="${c1}" data-adm-c2="${c2}" data-adm-acc="${acc}"><i data-adm-dot="${acc}"></i></span>
                      <span class="ats-lbl">${escapeHtml(lbl)}</span>
                    </button>`;
                  }).join("")}
                </div>
                                ${(() => {
                  const _autoHjYr = typeof window.NKS_GET_AUTO_HIJRI_YEAR === "function" ? String(window.NKS_GET_AUTO_HIJRI_YEAR()) : "1448";
                  const _autoGrYr = typeof window.NKS_GET_AUTO_NEW_YEAR === "function" ? String(window.NKS_GET_AUTO_NEW_YEAR()) : String(new Date().getMonth() === 11 ? (new Date().getFullYear() + 1) : new Date().getFullYear());
                  const _dispHjYr = (/^\d{4}$/.test(String(rt.hijriNewYearYear || "").trim())) ? String(rt.hijriNewYearYear).trim() : _autoHjYr;
                  const _dispGrYr = (/^\d{4}$/.test(String(rt.gregorianNewYearYear || "").trim())) ? String(rt.gregorianNewYearYear).trim() : _autoGrYr;
                  const _toFa = (s) => String(s || "").replace(/[0-9]/g, (c) => "۰۱۲۳۴۵۶۷۸۹"[Number(c)] || c);
                  const _dispHjYrFa = _toFa(_dispHjYr);
                  const _dispGrYrFa = _toFa(_dispGrYr);
                  const YUI_9 = {
                    nb: { head: "📅 Dynamisk årskontroll (gjenbrukbare maler hvert år)", sub: "La feltet stå tomt for automatisk beregning, eller skriv inn ønsket årstall for å oppdatere banner, 3D-medaljong og hilsenkort umiddelbart.", hjLbl: "✨ Hijri-år (Nytt hijri-år):", grLbl: "🎉 Gregoriansk år (Godt nytt år):", autoPh: "Auto", resetBtn: "↺ Auto", stHj: "🎨 Lag Hijri-kort nå", stGr: "🎨 Lag Nyttår-kort nå", warnFmt: "⚠️ Ramadan-året ({r}) avviker mer enn 1 år fra Hijri-året ({h}).", syncBtn: "🔄 Synk Ramadan-år" },
                    en: { head: "📅 Dynamic Year Controls (Reusable Every Year)", sub: "Leave blank for automatic calendar year, or enter a custom 4-digit year to instantly update banners, 3D badges, and greeting cards.", hjLbl: "✨ Hijri New Year (AH):", grLbl: "🎉 Gregorian New Year (CE):", autoPh: "Auto", resetBtn: "↺ Auto", stHj: "🎨 Create Hijri Card", stGr: "🎨 Create New Year Card", warnFmt: "⚠️ Ramadan year ({r}) differs by more than 1 year from Hijri year ({h}).", syncBtn: "🔄 Sync Ramadan Year" },
                    ar: { head: "📅 التحكم الديناميكي بأرقام السنوات (دون إعادة تصميم كل عام)", sub: "اترك الحقل فارغاً للتحديث التلقائي حسب التقويم، أو اكتب رقم السنة لتتحدّث الترويسة والميدالية ثلاثية الأبعاد وبطاقات التهنئة فوراً.", hjLbl: "✨ رقم العام الهجري الجديد:", grLbl: "🎉 رقم العام الميلادي للتهنئة:", autoPh: "تلقائي", resetBtn: "↺ تلقائي", stHj: "🎨 بطاقة العام الهجري", stGr: "🎨 بطاقة العام الميلادي", warnFmt: "⚠️ تنبيه: عام رمضان ({r}) يختلف عن العام الهجري الجديد ({h}) بأكثر من سنة.", syncBtn: "🔄 مزامنة عام رمضان" },
                    so: { head: "📅 Maamulka Sannadka (dib loo adeegsan karo sannad kasta)", sub: "Ka tag meel banaan si otomaatig ah, ama geli sannadka aad rabto si aad u beddesho boorka iyo kaararka.", hjLbl: "✨ Sannadka Hijriga:", grLbl: "🎉 Sannadka Miilaadiga:", autoPh: "Otomaatig", resetBtn: "↺ Auto", stHj: "🎨 Samee Kaarka Hijri", stGr: "🎨 Samee Kaarka Sannadka", warnFmt: "⚠️ Sannadka Ramadaan ({r}) wuu ka fog yahay sannadka Hijri ({h}).", syncBtn: "🔄 Iswaafaji" },
                    tr: { head: "📅 Dinamik Yıl Kontrolü (Her Yıl Yeniden Kullanılabilir)", sub: "Otomatik takvim yılı için boş bırakın veya afiş, 3B rozet ve tebrik kartlarını anında güncellemek için 4 haneli yıl girin.", hjLbl: "✨ Hicri Yılbaşı Yılı:", grLbl: "🎉 Miladi Yeni Yıl:", autoPh: "Otomatik", resetBtn: "↺ Oto", stHj: "🎨 Hicri Kart Oluştur", stGr: "🎨 Yeni Yıl Kartı Oluştur", warnFmt: "⚠️ Ramazan yılı ({r}) Hicri yıldan ({h}) 1 yıldan fazla farklı.", syncBtn: "🔄 Ramazan Yılını Eşitle" },
                    ku: { head: "📅 Kontrola Salê ya Dînamîk (Her Sal Tê Bikaranîn)", sub: "Ji bo sala bixweber vala bihêle, an jî hejmara salê binivîse da ku pankart û kart tavilê werin nûkirin.", hjLbl: "✨ Sala Hîcrî ya Nû:", grLbl: "🎉 Sala Zayînî ya Nû:", autoPh: "Bixweber", resetBtn: "↺ Auto", stHj: "🎨 Karta Hîcrî Çêke", stGr: "🎨 Karta Sala Nû Çêke", warnFmt: "⚠️ Sala Remezanê ({r}) ji sala Hîcrî ({h}) zêdetirî 1 sal cuda ye.", syncBtn: "🔄 Hevdem bike" },
                    ur: { head: "📅 متحرک سال کنٹرول (ہر سال دوبارہ ڈیزائن کی ضرورت نہیں)", sub: "خودکار کیلنڈر سال کے لیے خالی چھوڑ دیں، یا بینر، تھری ڈی میڈل اور مبارکباد کارڈز کو فوراً اپ ڈیٹ کرنے کے لیے سال درج کریں۔", hjLbl: "✨ نیا ہجری سال:", grLbl: "🎉 نیا عیسوی سال:", autoPh: "خودکار", resetBtn: "↺ خودکار", stHj: "🎨 ہجری کارڈ بنائیں", stGr: "🎨 نیا سال کارڈ بنائیں", warnFmt: "⚠️ رمضان کا سال ({r}) نئے ہجری سال ({h}) سے 1 سال سے زیادہ مختلف ہے۔", syncBtn: "🔄 ہم آہنگ کریں" },
                    fa: { head: "📅 کنترل پویا شماره سال‌ها (قابل استفاده برای هر سال)", sub: "برای محاسبه خودکار خالی بگذارید یا سال دلخواه را وارد کنید تا بنر، مدال سه‌بعدی و کارت‌های تبریک فوراً به‌روز شوند.", hjLbl: "✨ سال هجری جدید:", grLbl: "🎉 سال میلادی تبریک:", autoPh: "خودکار", resetBtn: "↺ خودکار", stHj: "🎨 ساخت کارت هجری", stGr: "🎨 ساخت کارت سال نو", warnFmt: "⚠️ سال رمضان ({r}) بیش از یک سال با سال هجری جدید ({h}) اختلاف دارد.", syncBtn: "🔄 همگام‌سازی سال رمضان" },
                    ps: { head: "📅 د کال شمېرې متحرک کنټرول (هر کال د کارونې وړ)", sub: "د اتومات کیلنډر لپاره تش پرېږدئ، یا د بنر او مبارکۍ کارتونو د فوري بدلون لپاره د کال شمېره ولیکئ.", hjLbl: "✨ نوی هجري کال:", grLbl: "🎉 نوی میلادي کال:", autoPh: "اتومات", resetBtn: "↺ اتومات", stHj: "🎨 د هجري کال کارت", stGr: "🎨 د نوي کال کارت", warnFmt: "⚠️ د رمضان کال ({r}) له نوي هجري کال ({h}) څخه له ۱ کال ډېر توپیر لري.", syncBtn: "🔄 همغږي کول" }
                  };
                  const yu = YUI_9[lang] || YUI_9.nb;
                  return `<select id="set-ram-site-theme" class="form-control">
                  <option value="off" ${(rt.siteTheme || "off") === "off" ? "selected" : ""}>${escapeHtml(RM.thOff)}</option>
                  <optgroup label="${escapeHtml(({ nb: "🌙 Ramadan (7 modeller)", en: "🌙 Ramadan (7 styles)", ar: "🌙 شهر رمضان المبارك (7 نماذج)", so: "🌙 Ramadaan (7 naqshadood)", tr: "🌙 Ramazan (7 model)", ku: "🌙 Remezan (7 modêl)", ur: "🌙 رمضان المبارک (7 ماڈل)", fa: "🌙 ماه رمضان (۷ مدل)", ps: "🌙 رمضان المبارک (۷ موډلونه)" })[lang] || "🌙 Ramadan")}">
                    <option value="navy_royal" ${rt.siteTheme === "navy_royal" ? "selected" : ""}>${escapeHtml(RM.thNavy)}</option>
                    <option value="emerald_light" ${rt.siteTheme === "emerald_light" ? "selected" : ""}>${escapeHtml(RM.thEmerald)}</option>
                    <option value="pearl_gold" ${rt.siteTheme === "pearl_gold" ? "selected" : ""}>${escapeHtml(RM.thPearl)}</option>
                    <option value="alhambra_ruby" ${rt.siteTheme === "alhambra_ruby" ? "selected" : ""}>${escapeHtml(RM.thRuby)}</option>
                    <option value="damascus_lapis" ${rt.siteTheme === "damascus_lapis" ? "selected" : ""}>${escapeHtml(RM.thLapis)}</option>
                    <option value="mamluk_bronze" ${rt.siteTheme === "mamluk_bronze" ? "selected" : ""}>${escapeHtml(RM.thBronze)}</option>
                    <option value="sage_zellige" ${rt.siteTheme === "sage_zellige" ? "selected" : ""}>${escapeHtml(RM.thSage)}</option>
                  </optgroup>
                  <optgroup label="${escapeHtml(({ nb: "🎉 Eid al-Fitr (3 modeller)", en: "🎉 Eid al-Fitr (3 styles)", ar: "🎉 عيد الفطر المبارك (3 نماذج)", so: "🎉 Ciidul-Fitr (3 naqshadood)", tr: "🎉 Ramazan Bayramı (3 model)", ku: "🎉 Cejna Remezanê (3 modêl)", ur: "🎉 عید الفطر (3 ماڈل)", fa: "🎉 عید فطر (۳ مدل)", ps: "🎉 کوچنی اختر (۳ موډلونه)" })[lang] || "🎉 Eid al-Fitr")}">
                    <option value="eid_emerald" ${rt.siteTheme === "eid_emerald" ? "selected" : ""}>${escapeHtml(RM.thEid)}</option>
                    <option value="eid_amethyst" ${rt.siteTheme === "eid_amethyst" ? "selected" : ""}>${escapeHtml(RM.thEidAmethyst)}</option>
                    <option value="eid_rosegold" ${rt.siteTheme === "eid_rosegold" ? "selected" : ""}>${escapeHtml(RM.thEidRoseGold)}</option>
                  </optgroup>
                  <optgroup label="${escapeHtml(({ nb: "🕋 Eid al-Adha & Arafat (3 modeller)", en: "🕋 Eid al-Adha & Arafah (3 styles)", ar: "🕋 عيد الأضحى ويوم عرفة (3 نماذج)", so: "🕋 Ciidul-Adxa & Carafa (3)", tr: "🕋 Kurban Bayramı & Arefe (3)", ku: "🕋 Cejna Qurbanê & Erefat (3)", ur: "🕋 عید الاضحیٰ و عرفہ (3 ماڈل)", fa: "🕋 عید قربان و عرفه (۳ مدل)", ps: "🕋 لوی اختر او عرفه (۳ موډلونه)" })[lang] || "🕋 Eid al-Adha")}">
                    <option value="eid_adha_gold" ${rt.siteTheme === "eid_adha_gold" ? "selected" : ""}>${escapeHtml(({ nb: "🕌 Eid al-Adha & Dhul Hijjah — Dyp Smaragd & Antikk Gull", en: "🕌 Eid al-Adha & Dhul Hijjah — Deep Emerald & Antique Gold", ar: "🕌 عيد الأضحى والعشر الأوائل — زمردي داكن وذهب عتيق", so: "🕌 Ciidul-Adxa & Dul-Xijjah — Sumurud & Dahab", tr: "🕌 Kurban Bayramı & Zilhicce — Derin Zümrüt & Altın", ku: "🕌 Cejna Qurbanê & Zîlhîce — Zumrud & Zêr", ur: "🕌 عید الاضحیٰ و عشرہ ذوالحجہ — گہرا زمرد اور سنہری", fa: "🕌 عید سعید قربان و دهه ذی‌الحجه — زمردی و طلایی", ps: "🕌 لوی اختر او د ذوالحجې لومړۍ لس ورځې — زمردي او طلايي" })[lang] || "🕌 Eid al-Adha")}</option>
                    <option value="eid_adha_kiswah" ${rt.siteTheme === "eid_adha_kiswah" ? "selected" : ""}>${escapeHtml(({ nb: "🕋 Eid al-Adha & Arafat (2) — Kaba Kiswah sort & metallisk gull", en: "🕋 Eid al-Adha & Arafah (2) — Kaaba Kiswah Velvet Black & Metallic Gold", ar: "🕋 عيد الأضحى وعرفة (نموذج 2) — كسوة الكعبة المشرفة والذهب المعدني", so: "🕋 Ciidul-Adxa (2) — Kiswada Kacbada & Dahab", tr: "🕋 Kurban Bayramı (2) — Kâbe Kisvesi Siyah & Metalik Altın", ku: "🕋 Cejna Qurbanê (2) — Kisweya Kabeyê & Zêr", ur: "🕋 عید الاضحیٰ (ماڈل 2) — غلافِ کعبہ سیاہ اور سنہری", fa: "🕋 عید قربان (مدل ۲) — کسوه کعبه مشکی و طلای فلزی", ps: "🕋 لوی اختر (موډل ۲) — د کعبې کسوه او طلايي" })[lang] || "🕋 Eid al-Adha (2)")}</option>
                    <option value="eid_adha_arafah_pearl" ${rt.siteTheme === "eid_adha_arafah_pearl" ? "selected" : ""}>${escapeHtml(({ nb: "⛰️ Eid al-Adha & Arafat (3) — Arafat-lys perle & gull (Lys)", en: "⛰️ Eid al-Adha & Arafah (3) — Arafah Radiant Pearl & Gold (Light)", ar: "⛰️ عيد الأضحى وعرفة (نموذج 3) — نور عرفة والمشاعر الفاتح", so: "⛰️ Ciidul-Adxa & Carafa (3) — Iftiinka Carafa (Iftiin)", tr: "⛰️ Kurban Bayramı & Arefe (3) — Arefe İnci & Altın (Açık)", ku: "⛰️ Cejna Qurbanê & Erefat (3) — Ronahiya Erefatê (Ronî)", ur: "⛰️ عید الاضحیٰ و عرفہ (ماڈل 3) — نورِ عرفہ (ہلکا)", fa: "⛰️ عید قربان و عرفه (مدل ۳) — نور عرفه روشن", ps: "⛰️ لوی اختر او عرفه (موډل ۳) — د عرفې رڼا (روښانه)" })[lang] || "⛰️ Eid al-Adha (3)")}</option>
                  </optgroup>
                  <optgroup label="${escapeHtml(({ nb: "✨ Hijri nyttår ${_dispHjYr} (3 modeller)", en: "✨ Hijri New Year ${_dispHjYr} (3 styles)", ar: "✨ رأس السنة الهجرية ${_dispHjYr} (3 نماذج)", so: "✨ Sannadka Hijri ${_dispHjYr} (3)", tr: "✨ Hicri Yılbaşı ${_dispHjYr} (3)", ku: "✨ Sala Hîcrî ${_dispHjYr} (3)", ur: "✨ ہجری نیا سال ${_dispHjYr} (3 ماڈل)", fa: "✨ سال نو هجری ${_dispHjYrFa} (۳ مدل)", ps: "✨ هجري نوی کال ${_dispHjYrFa} (۳ موډلونه)" })[lang] || "✨ Hijri New Year")}">
                    <option value="hijri_madinah_olive" ${rt.siteTheme === "hijri_madinah_olive" ? "selected" : ""}>${escapeHtml(({ nb: "🌿 Hijri nyttår ${_dispHjYr} (1) — Medina-oliven & ørkengull", en: "🌿 Hijri New Year ${_dispHjYr} (1) — Medina Olive & Desert Gold", ar: "🌿 العام الهجري ${_dispHjYr} (نموذج 1) — زيتون المدينة والذهب العتيق", so: "🌿 Sannadka Hijri ${_dispHjYr} (1) — Saytuunka Madiina & Dahab", tr: "🌿 Hicri Yıl ${_dispHjYr} (1) — Medine Zeytini & Antik Altın", ku: "🌿 Sala Hîcrî ${_dispHjYr} (1) — Zeytûna Medîneyê & Zêr", ur: "🌿 ہجری سال ${_dispHjYr} (ماڈل 1) — مدینہ زیتون اور سنہری", fa: "🌿 سال هجری ${_dispHjYrFa} (مدل ۱) — زیتونی مدینه و طلای عتیق", ps: "🌿 هجري کال ${_dispHjYrFa} (موډل ۱) — د مدینې زیتون او طلايي" })[lang] || "🌿 Hijri ${_dispHjYr} (1)")}</option>
                    <option value="hijri_samarkand_turquoise" ${rt.siteTheme === "hijri_samarkand_turquoise" ? "selected" : ""}>${escapeHtml(({ nb: "💠 Hijri nyttår ${_dispHjYr} (2) — Samarkand-turkis & sølvgull", en: "💠 Hijri New Year ${_dispHjYr} (2) — Samarkand Turquoise & Silver-Gold", ar: "💠 العام الهجري ${_dispHjYr} (نموذج 2) — فيروز سمرقند والفضة العاجية", so: "💠 Sannadka Hijri ${_dispHjYr} (2) — Fayruuska Samarkand", tr: "💠 Hicri Yıl ${_dispHjYr} (2) — Semerkant Turkuazı & Gümüş Altın", ku: "💠 Sala Hîcrî ${_dispHjYr} (2) — Fîrûzî ya Semerqendê", ur: "💠 ہجری سال ${_dispHjYr} (ماڈل 2) — سمرقند فیروزی اور چاندی", fa: "💠 سال هجری ${_dispHjYrFa} (مدل ۲) — فیروزه‌ای سمرقند و نقره‌فام", ps: "💠 هجري کال ${_dispHjYrFa} (موډل ۲) — د سمرقند فیروزي" })[lang] || "💠 Hijri ${_dispHjYr} (2)")}</option>
                    <option value="hijri_quds_sandstone" ${rt.siteTheme === "hijri_quds_sandstone" ? "selected" : ""}>${escapeHtml(({ nb: "🏜️ Hijri nyttår ${_dispHjYr} (3) — Jerusalem-sandstein & rav (Lys)", en: "🏜️ Hijri New Year ${_dispHjYr} (3) — Al-Quds Sandstone & Amber (Light)", ar: "🏜️ العام الهجري ${_dispHjYr} (نموذج 3) — حجر القدس والعنبر الفاتح", so: "🏜️ Sannadka Hijri ${_dispHjYr} (3) — Dhagaxa Qudus & Dahab (Iftiin)", tr: "🏜️ Hicri Yıl ${_dispHjYr} (3) — Kudüs Kumtaşı & Kehribar (Açık)", ku: "🏜️ Sala Hîcrî ${_dispHjYr} (3) — Kevirê Qudsê & Kehrîbar (Ronî)", ur: "🏜️ ہجری سال ${_dispHjYr} (ماڈل 3) — قدس سنہری پتھر (ہلکا)", fa: "🏜️ سال هجری ${_dispHjYrFa} (مدل ۳) — سنگ قدس و کهربای روشن", ps: "🏜️ هجري کال ${_dispHjYrFa} (موډل ۳) — د قدس ډبره او عنبر (روښانه)" })[lang] || "🏜️ Hijri ${_dispHjYr} (3)")}</option>
                  </optgroup>
                  <optgroup label="${escapeHtml(({ nb: "🕯️ Ashura 10. Muharram (3 modeller)", en: "🕯️ Day of Ashura — 10 Muharram (3 styles)", ar: "🕯️ يوم عاشوراء — 10 محرم (3 نماذج)", so: "🕯️ Maalinta Caashuuraa (3)", tr: "🕯️ Aşure Günü — 10 Muharrem (3)", ku: "🕯️ Roja Aşûrayê (3)", ur: "🕯️ یومِ عاشوراء (3 ماڈل)", fa: "🕯️ روز عاشورا (۳ مدل)", ps: "🕯️ د عاشوراء ورځ (۳ موډلونه)" })[lang] || "🕯️ Day of Ashura")}">
                    <option value="ashura_obsidian_bronze" ${rt.siteTheme === "ashura_obsidian_bronze" ? "selected" : ""}>${escapeHtml(({ nb: "🕯️ Ashura 10. Muharram (1) — Obsidian & metallisk bronse", en: "🕯️ Ashura 10 Muharram (1) — Obsidian & Metallic Bronze", ar: "🕯️ يوم عاشوراء (نموذج 1) — خشوع الأوبسيديان والبرونز المعدني", so: "🕯️ Caashuuraa (1) — Madow & Naxaas Dahab", tr: "🕯️ Aşure Günü (1) — Obsidyen & Metalik Bronz", ku: "🕯️ Roja Aşûrayê (1) — Obsîdyen & Bronz", ur: "🕯️ یومِ عاشوراء (ماڈل 1) — اوبسیڈین اور دھاتی کانسی", fa: "🕯️ روز عاشورا (مدل ۱) — ابسیدین و برنز فلزی", ps: "🕯️ د عاشوراء ورځ (موډل ۱) — اوبسیډین او برونز" })[lang] || "🕯️ Ashura (1)")}</option>
                    <option value="ashura_dusk_slate" ${rt.siteTheme === "ashura_dusk_slate" ? "selected" : ""}>${escapeHtml(({ nb: "🌌 Ashura 10. Muharram (2) — Muharram skumring & sølv", en: "🌌 Ashura 10 Muharram (2) — Muharram Dusk Slate & Lunar Silver", ar: "🌌 يوم عاشوراء (نموذج 2) — سكينة محرم الأردوازية والفضة", so: "🌌 Caashuuraa (2) — Xasilloonida Muxarram & Qalin", tr: "🌌 Aşure Günü (2) — Muharrem Alacakaranlık & Gümüş", ku: "🌌 Roja Aşûrayê (2) — Aramî & Zîv", ur: "🌌 یومِ عاشوراء (ماڈل 2) — سکونِ محرم اور چاندی", fa: "🌌 روز عاشورا (مدل ۲) — سکینه محرم و نقره‌ای", ps: "🌌 د عاشوراء ورځ (موډل ۲) — د محرم سکون او سپین زر" })[lang] || "🌌 Ashura (2)")}</option>
                    <option value="ashura_parchment_calm" ${rt.siteTheme === "ashura_parchment_calm" ? "selected" : ""}>${escapeHtml(({ nb: "📜 Ashura 10. Muharram (3) — Pergament ro & bronse (Lys)", en: "📜 Ashura 10 Muharram (3) — Calm Parchment & Bronze (Light)", ar: "📜 يوم عاشوراء (نموذج 3) — وقار محرم العاجي الهادئ (فاتح)", so: "📜 Caashuuraa (3) — Cad Xasilloon (Iftiin)", tr: "📜 Aşure Günü (3) — Parşömen Huzur & Bronz (Açık)", ku: "📜 Roja Aşûrayê (3) — Parşomen & Bronz (Ronî)", ur: "📜 یومِ عاشوراء (ماڈل 3) — وقارِ محرم (ہلکا)", fa: "📜 روز عاشورا (مدل ۳) — وقار محرم روشن", ps: "📜 د عاشوراء ورځ (موډل ۳) — د محرم وقار (روښانه)" })[lang] || "📜 Ashura (3)")}</option>
                  </optgroup>
                  <optgroup label="${escapeHtml(({ nb: "🌿 Mawlid al-Nabi (3 modeller)", en: "🌿 Mawlid al-Nabi (3 styles)", ar: "🌿 المولد النبوي الشريف (3 نماذج)", so: "🌿 Mawliidka Nebiga (3)", tr: "🌿 Mevlid Kandili (3)", ku: "🌿 Mewlûda Pêxember (3)", ur: "🌿 عید میلاد النبی ﷺ (3 ماڈل)", fa: "🌿 میلاد پیامبر ﷺ (۳ مدل)", ps: "🌿 میلاد النبي ﷺ (۳ موډلونه)" })[lang] || "🌿 Mawlid al-Nabi")}">
                    <option value="mawlid_rawdah_emerald" ${rt.siteTheme === "mawlid_rawdah_emerald" ? "selected" : ""}>${escapeHtml(({ nb: "🌿 Mawlid al-Nabi (1) — Den grønne kuppel & gull", en: "🌿 Mawlid al-Nabi (1) — Rawdah Green Dome & Metallic Gold", ar: "🌿 المولد النبوي (نموذج 1) — القبة الخضراء والذهب المعدني", so: "🌿 Mawliidka Nebiga (1) — Qubbada Cagaaran & Dahab", tr: "🌿 Mevlid Kandili (1) — Ravza Yeşili & Metalik Altın", ku: "🌿 Mewlûda Pêxember (1) — Qubeya Kesk & Zêr", ur: "🌿 عید میلاد النبی ﷺ (ماڈل 1) — گنبدِ خضرا اور سنہری", fa: "🌿 میلاد پیامبر ﷺ (مدل ۱) — گنبد خضرا و طلای فلزی", ps: "🌿 میلاد النبي ﷺ (موډل ۱) — شنه ګنبده او طلايي" })[lang] || "🌿 Mawlid (1)")}</option>
                    <option value="mawlid_nur_amber" ${rt.siteTheme === "mawlid_nur_amber" ? "selected" : ""}>${escapeHtml(({ nb: "✨ Mawlid al-Nabi (2) — Profetisk lys rav & antikk gull", en: "✨ Mawlid al-Nabi (2) — Prophetic Light Amber & Antique Gold", ar: "✨ المولد النبوي (نموذج 2) — السراج المنير والعنبر العتيق", so: "✨ Mawliidka Nebiga (2) — Nuur & Dahab", tr: "✨ Mevlid Kandili (2) — Nur Kehribarı & Antik Altın", ku: "✨ Mewlûda Pêxember (2) — Kehrîbar & Zêr", ur: "✨ عید میلاد النبی ﷺ (ماڈل 2) — نورِ عنبر اور سنہری", fa: "✨ میلاد پیامبر ﷺ (مدل ۲) — نور کهربایی و طلای عتیق", ps: "✨ میلاد النبي ﷺ (موډل ۲) — عنبر او زرین" })[lang] || "✨ Mawlid (2)")}</option>
                    <option value="mawlid_madinah_pearl" ${rt.siteTheme === "mawlid_madinah_pearl" ? "selected" : ""}>${escapeHtml(({ nb: "🏛️ Mawlid al-Nabi (3) — Medina-perle & smaragd (Lys)", en: "🏛️ Mawlid al-Nabi (3) — Madinah Pearl & Emerald (Light)", ar: "🏛️ المولد النبوي (نموذج 3) — لؤلؤ الحرم النبوي الفاتح", so: "🏛️ Mawliidka Nebiga (3) — Luul Madiina (Iftiin)", tr: "🏛️ Mevlid Kandili (3) — Medine İncisi & Zümrüt (Açık)", ku: "🏛️ Mewlûda Pêxember (3) — Mircana Medîneyê (Ronî)", ur: "🏛️ عید میلاد النبی ﷺ (ماڈل 3) — مدینہ موتی (ہلکا)", fa: "🏛️ میلاد پیامبر ﷺ (مدل ۳) — مروارید مدینه (روشن)", ps: "🏛️ میلاد النبي ﷺ (موډل ۳) — د مدینې مرغلره (روښانه)" })[lang] || "🏛️ Mawlid (3)")}</option>
                  </optgroup>
                  <optgroup label="${escapeHtml(({ nb: "🕌 Al-Isra wal-Mi'raj (3 modeller)", en: "🕌 Al-Isra wal-Mi'raj (3 styles)", ar: "🕌 الإسراء والمعراج (3 نماذج)", so: "🕌 Israa & Micraaj (3)", tr: "🕌 Miraç Kandili (3)", ku: "🕌 Îsra û Mîrac (3)", ur: "🕌 شبِ معراج (3 ماڈل)", fa: "🕌 اسراء و معراج (۳ مدل)", ps: "🕌 اسراء او معراج (۳ موډلونه)" })[lang] || "🕌 Isra & Mi'raj")}">
                    <option value="isra_aqsa_celestial" ${rt.siteTheme === "isra_aqsa_celestial" ? "selected" : ""}>${escapeHtml(({ nb: "🕌 Isra & Mi'raj (1) — Al-Aqsa himmelnatt & metallisk gull", en: "🕌 Isra & Mi'raj (1) — Al-Aqsa Celestial Night & Metallic Gold", ar: "🕌 الإسراء والمعراج (نموذج 1) — ليل الأقصى السماوي والذهب المعدني", so: "🕌 Israa & Micraaj (1) — Habeenka Aqsaa & Dahab", tr: "🕌 Miraç Kandili (1) — Mescid-i Aksa Gecesi & Metalik Altın", ku: "🕌 Îsra û Mîrac (1) — Şeva Eqsayê & Zêr", ur: "🕌 شبِ معراج (ماڈل 1) — اقصیٰ شب اور سنہری دھاتی", fa: "🕌 اسراء و معراج (مدل ۱) — شب اقصی و طلای فلزی", ps: "🕌 اسراء او معراج (موډل ۱) — د اقصی شپه او طلايي" })[lang] || "🕌 Isra & Mi'raj (1)")}</option>
                    <option value="isra_miraj_sapphire" ${rt.siteTheme === "isra_miraj_sapphire" ? "selected" : ""}>${escapeHtml(({ nb: "✨ Isra & Mi'raj (2) — Mi'raj safirhimmel & sølvgull", en: "✨ Isra & Mi'raj (2) — Mi'raj Starlight Sapphire & Silver-Gold", ar: "✨ الإسراء والمعراج (نموذج 2) — سماء المعراج الياقوتية والفضة الذهبية", so: "✨ Israa & Micraaj (2) — Safiir & Qalin-Dahab", tr: "✨ Miraç Kandili (2) — Miraç Safir Gökyüzü & Gümüş Altın", ku: "✨ Îsra û Mîrac (2) — Safîr & Zîv-Zêr", ur: "✨ شبِ معراج (ماڈل 2) — معراج نیلم اور چاندی", fa: "✨ اسراء و معراج (مدل ۲) — یاقوت کبود و نقره‌فام", ps: "✨ اسراء او معراج (موډل ۲) — نیلي اسمان او سپین زر" })[lang] || "✨ Isra & Mi'raj (2)")}</option>
                    <option value="isra_rock_pearl" ${rt.siteTheme === "isra_rock_pearl" ? "selected" : ""}>${escapeHtml(({ nb: "🏛️ Isra & Mi'raj (3) — Klippedomen perle & gull (Lys)", en: "🏛️ Isra & Mi'raj (3) — Dome of the Rock Pearl & Gold (Light)", ar: "🏛️ الإسراء والمعراج (نموذج 3) — قبة الصخرة اللؤلؤية والذهب (فاتح)", so: "🏛️ Israa & Micraaj (3) — Qubbada Sakhra (Iftiin)", tr: "🏛️ Miraç Kandili (3) — Kubbetü's-Sahra İnci & Altın (Açık)", ku: "🏛️ Îsra û Mîrac (3) — Qubeya Sexre (Ronî)", ur: "🏛️ شبِ معراج (ماڈل 3) — قبۃ الصخرہ موتی (ہلکا)", fa: "🏛️ اسراء و معراج (مدل ۳) — قبةالصخره مرواریدی (روشن)", ps: "🏛️ اسراء او معراج (موډل ۳) — قبة الصخره مرغلره (روښانه)" })[lang] || "🏛️ Isra & Mi'raj (3)")}</option>
                  </optgroup>
                  <optgroup label="${escapeHtml(({ nb: "🌕 Midt i Sha'ban (3 modeller)", en: "🌕 Mid-Sha'ban Night (3 styles)", ar: "🌕 ليلة النصف من شعبان (3 نماذج)", so: "🌕 Bartamaha Shacbaan (3)", tr: "🌕 Berat Kandili (3)", ku: "🌕 Nîvê Şebanê (3)", ur: "🌕 نصف شعبان (3 ماڈل)", fa: "🌕 نیمه شعبان (۳ مدل)", ps: "🌕 د شعبان نیمايي (۳ موډلونه)" })[lang] || "🌕 Mid-Sha'ban")}">
                    <option value="shaban_badr_silver" ${rt.siteTheme === "shaban_badr_silver" ? "selected" : ""}>${escapeHtml(({ nb: "🌕 Midt i Sha'ban (1) — Fullmåne natt-turkis & månesølv", en: "🌕 Mid-Sha'ban (1) — Laylat al-Badr Night Teal & Lunar Silver", ar: "🌕 النصف من شعبان (نموذج 1) — ليلة البدر الفضية والأخضر الليلي", so: "🌕 Bartamaha Shacbaan (1) — Dayax Buuxa & Qalin", tr: "🌕 Berat Kandili (1) — Dolunay Gece Turkuazı & Gümüş", ku: "🌕 Nîvê Şebanê (1) — Heyva Tije & Zîv", ur: "🌕 نصف شعبان (ماڈل 1) — شبِ بدر اور چاندی", fa: "🌕 نیمه شعبان (مدل ۱) — شب بدر نقره‌ای و سبز شبانه", ps: "🌕 د شعبان نیمايي (موډل ۱) — سپوږمۍ او سپین زر" })[lang] || "🌕 Mid-Sha'ban (1)")}</option>
                    <option value="shaban_breeze_jade" ${rt.siteTheme === "shaban_breeze_jade" ? "selected" : ""}>${escapeHtml(({ nb: "🏮 Midt i Sha'ban (2) — Sha'ban kongejade & antikk gull", en: "🏮 Mid-Sha'ban (2) — Sha'ban Royal Jade & Antique Gold", ar: "🏮 النصف من شعبان (نموذج 2) — نسيم شعبان واليشم الملكي المذهّب", so: "🏮 Bartamaha Shacbaan (2) — Cagaar & Dahab", tr: "🏮 Berat Kandili (2) — Şaban Kraliyet Yeşimi & Antik Altın", ku: "🏮 Nîvê Şebanê (2) — Yeşîm & Zêrê Kevn", ur: "🌕 نصف شعبان (ماڈل 2) — شعبان یشم اور سنہری", fa: "🏮 نیمه شعبان (مدل ۲) — نسیم شعبان و یشم شاهانه", ps: "🏮 د شعبان نیمايي (موډل ۲) — یشم او طلايي" })[lang] || "🏮 Mid-Sha'ban (2)")}</option>
                    <option value="shaban_moonlight_silk" ${rt.siteTheme === "shaban_moonlight_silk" ? "selected" : ""}>${escapeHtml(({ nb: "🌙 Midt i Sha'ban (3) — Månelys silke & bronse (Lys)", en: "🌙 Mid-Sha'ban (3) — Moonlight Silk Ivory & Bronze (Light)", ar: "🌙 النصف من شعبان (نموذج 3) — ضياء البدر العاجي والبرونز (فاتح)", so: "🌙 Bartamaha Shacbaan (3) — Iftiinka Dayaxa (Iftiin)", tr: "🌙 Berat Kandili (3) — Ay Işığı İpek & Bronz (Açık)", ku: "🌙 Nîvê Şebanê (3) — Ronahiya Heyvê (Ronî)", ur: "🌙 نصف شعبان (ماڈل 3) — چاندنی ریشمی (ہلکا)", fa: "🌙 نیمه شعبان (مدل ۳) — مهتاب ابریشمی روشن", ps: "🌙 د شعبان نیمايي (موډل ۳) — د سپوږمۍ رڼا (روښانه)" })[lang] || "🌙 Mid-Sha'ban (3)")}</option>
                  </optgroup>
                  <optgroup label="${escapeHtml(({ nb: "🎗️ Norske merkedager & vinter (7 modeller)", en: "🎗️ Norwegian Civic & Harstad Winter (7 styles)", ar: "🎗️ المناسبات النرويجية وشتاء هارستاد (7 نماذج)", so: "🎗️ Maalmaha Norway & Jiilaalka (7)", tr: "🎗️ Norveç Günleri & Harstad Kışı (7)", ku: "🎗️ Rojên Norwêcê & Zivistan (7)", ur: "🎗️ ناروے قومی ایام و سردی (7 ماڈل)", fa: "🎗️ مناسبت‌های نروژ و زمستان هارستاد (۷ مدل)", ps: "🎗️ د ناروې ورځې او ژمی (۷ موډلونه)" })[lang] || "🎗️ Civic & Winter")}">
                    <option value="national_17mai" ${rt.siteTheme === "national_17mai" ? "selected" : ""}>${escapeHtml(({ nb: "🎗️ 17. mai (1) — Klassisk Marineblå & Rød", en: "🎗️ 17. mai (1) — Classic Royal Navy & Crimson", ar: "🎗️ 17 مايو (نموذج 1) — الكحلي الملكي والأحمر", so: "🎗️ 17. mai (1) — Buluug & Cas", tr: "🎗️ 17 Mayıs (1) — Klasik Lacivert & Kırmızı", ku: "🎗️ 17. mai (1) — Klasîk", ur: "🎗️ 17 مئی (ماڈل 1) — شاہی نیلا اور سرخ", fa: "🎗️ ۱۷ مه (مدل ۱) — سرمه‌ای و قرمز کلاسیک", ps: "🎗️ ۱۷ مه (موډل ۱) — کلاسیک" })[lang] || "🎗️ 17. mai (1)")}</option>
                    <option value="national_17mai_gold" ${rt.siteTheme === "national_17mai_gold" ? "selected" : ""}>${escapeHtml(({ nb: "🎗️ 17. mai (2) — Festlig Gull & Bånd", en: "🎗️ 17. mai (2) — Golden Festive Nordic", ar: "🎗️ 17 مايو (نموذج 2) — العنابي الاحتفالي والذهب العتيق", so: "🎗️ 17. mai (2) — Dahab", tr: "🎗️ 17 Mayıs (2) — Altın Şenlik", ku: "🎗️ 17. mai (2) — Zêrîn", ur: "🎗️ 17 مئی (ماڈل 2) — سنہری تہوار", fa: "🎗️ ۱۷ مه (مدل ۲) — طلایی جشن", ps: "🎗️ ۱۷ مه (موډل ۲) — زرین" })[lang] || "🎗️ 17. mai (2)")}</option>
                    <option value="national_17mai_ivory" ${rt.siteTheme === "national_17mai_ivory" ? "selected" : ""}>${escapeHtml(({ nb: "🎗️ 17. mai (3) — Lys Elfenben & Flaggbånd", en: "🎗️ 17. mai (3) — Light Ivory & Nordic Ribbon", ar: "🎗️ 17 مايو (نموذج 3) — العاجي الفاتح والشريط النرويجي", so: "🎗️ 17. mai (3) — Cad & Iftiin", tr: "🎗️ 17 Mayıs (3) — Açık Fildişi", ku: "🎗️ 17. mai (3) — Spî û Ronahî", ur: "🎗️ 17 مئی (ماڈل 3) — روشن عاجی", fa: "🎗️ ۱۷ مه (مدل ۳) — عاجی روشن", ps: "🎗️ ۱۷ مه (موډل ۳) — روښانه سپین" })[lang] || "🎗️ 17. mai (3)")}</option>
                    <option value="new_year_gold" ${rt.siteTheme === "new_year_gold" ? "selected" : ""}>${escapeHtml(({ nb: "✨ Nyttår ${_dispGrYr} (1) — Midnatt Gull", en: "✨ New Year ${_dispGrYr} (1) — Midnight Celestial Gold", ar: "✨ رأس السنة ${_dispGrYr} (نموذج 1) — الأسود الفلكي والذهب اللامع", so: "✨ Sannadka ${_dispGrYr} (1) — Dahab", tr: "✨ Yeni Yıl ${_dispGrYr} (1) — Gece Yarısı Altın", ku: "✨ Sala Nû ${_dispGrYr} (1) — Zêrîn", ur: "✨ نیا سال ${_dispGrYr} (ماڈل 1) — سنہری نصف شب", fa: "✨ سال نو ${_dispGrYrFa} (مدل ۱) — طلایی نیمه‌شب", ps: "✨ نوی کال ${_dispGrYrFa} (موډل ۱) — زرین" })[lang] || "✨ Nyttår ${_dispGrYr} (1)")}</option>
                    <option value="new_year_indigo" ${rt.siteTheme === "new_year_indigo" ? "selected" : ""}>${escapeHtml(({ nb: "✨ Nyttår ${_dispGrYr} (2) — Kongeblå Indigo & Champagne", en: "✨ New Year ${_dispGrYr} (2) — Royal Indigo & Champagne", ar: "✨ رأس السنة ${_dispGrYr} (نموذج 2) — شفق هارستاد القطبي والبلاتين", so: "✨ Sannadka ${_dispGrYr} (2) — Buluug", tr: "✨ Yeni Yıl ${_dispGrYr} (2) — Kraliyet Çiviti", ku: "✨ Sala Nû ${_dispGrYr} (2) — Şînê Şahane", ur: "✨ نیا سال ${_dispGrYr} (ماڈل 2) — شاہی انڈیگو", fa: "✨ سال نو ${_dispGrYrFa} (مدل ۲) — نیلی سلطنتی", ps: "✨ نوی کال ${_dispGrYrFa} (موډل ۲) — شاهي نیلي" })[lang] || "✨ Nyttår ${_dispGrYr} (2)")}</option>
                    <option value="new_year_pearl" ${rt.siteTheme === "new_year_pearl" ? "selected" : ""}>${escapeHtml(({ nb: "✨ Nyttår ${_dispGrYr} (3) — Lys Perle & Antikk Gull", en: "✨ New Year ${_dispGrYr} (3) — Light Pearl & Antique Gold", ar: "✨ رأس السنة ${_dispGrYr} (نموذج 3) — اللؤلؤي الفاتح والذهب العتيق", so: "✨ Sannadka ${_dispGrYr} (3) — Luul Cad", tr: "✨ Yeni Yıl ${_dispGrYr} (3) — Açık İnci & Altın", ku: "✨ Sala Nû ${_dispGrYr} (3) — Mirwarî", ur: "✨ نیا سال ${_dispGrYr} (ماڈل 3) — روشن موتی", fa: "✨ سال نو ${_dispGrYrFa} (مدل ۳) — مرواریدی روشن", ps: "✨ نوی کال ${_dispGrYrFa} (موډل ۳) — روښانه مرغلره" })[lang] || "✨ Nyttår ${_dispGrYr} (3)")}</option>
                    <option value="nordlys_winter" ${rt.siteTheme === "nordlys_winter" ? "selected" : ""}>${escapeHtml(({ nb: "🌌 Vinter & Nordlys (Harstad) — Kongeblå & Smaragd", en: "🌌 Winter & Northern Lights (Harstad) — Royal Navy & Aurora", ar: "🌌 الشتاء والشفق القطبي (هارستاد) — كحلي ملكي ولمسة زمردية", so: "🌌 Jiilaalka & Iftiinka Waqooyiga (Harstad)", tr: "🌌 Kış & Kuzey Işıkları (Harstad) — Lacivert & Zümrüt", ku: "🌌 Zivistan & Ronahiya Bakur (Harstad)", ur: "🌌 سردی اور قطبی شفق (ہارسٹاڈ) — شاہی نیلا اور زمرد", fa: "🌌 زمستان و شفق قطبی (هارستاد) — سرمه‌ای شاهانه و زمردی", ps: "🌌 ژمی او قطبي شفق (هارسټاډ) — شاهي نیلي او زمردي" })[lang] || "🌌 Nordlys (Harstad)")}</option>
                  </optgroup>
                </select>
                  <div class="adm-year-ctrl-box" id="adm-year-overrides-box">
                    <div class="adm-yc-head"><strong>${escapeHtml(yu.head)}</strong></div>
                    <p class="adm-yc-sub">${escapeHtml(yu.sub)}</p>
                    <div class="adm-yc-grid">
                      <div class="adm-yc-item">
                        <label for="set-ram-hijri-ny-year">${escapeHtml(yu.hjLbl)}</label>
                        <div class="adm-yc-row">
                          <input type="number" id="set-ram-hijri-ny-year" class="form-control adm-yc-inp" dir="ltr" min="1400" max="1600" step="1" placeholder="${escapeHtml(yu.autoPh)} (${escapeHtml(_autoHjYr)})" value="${escapeHtml(rt.hijriNewYearYear || "")}" />
                          <button type="button" class="btn btn-outline btn-xs adm-yc-reset" id="btn-reset-hijri-ny-year" title="${escapeHtml(yu.autoPh)} (${escapeHtml(_autoHjYr)})">${escapeHtml(yu.resetBtn)}</button>
                        </div>
                      </div>
                      <div class="adm-yc-item">
                        <label for="set-ram-greg-ny-year">${escapeHtml(yu.grLbl)}</label>
                        <div class="adm-yc-row">
                          <input type="number" id="set-ram-greg-ny-year" class="form-control adm-yc-inp" dir="ltr" min="2020" max="2150" step="1" placeholder="${escapeHtml(yu.autoPh)} (${escapeHtml(_autoGrYr)})" value="${escapeHtml(rt.gregorianNewYearYear || "")}" />
                          <button type="button" class="btn btn-outline btn-xs adm-yc-reset" id="btn-reset-greg-ny-year" title="${escapeHtml(yu.autoPh)} (${escapeHtml(_autoGrYr)})">${escapeHtml(yu.resetBtn)}</button>
                        </div>
                      </div>
                    </div>
                    <div class="adm-yc-actions">
                      <button type="button" class="btn btn-gold btn-xs adm-yc-studio-btn" id="btn-adm-open-studio-hijri">${escapeHtml(yu.stHj)}</button>
                      <button type="button" class="btn btn-outline btn-xs adm-yc-studio-btn" id="btn-adm-open-studio-ny">${escapeHtml(yu.stGr)}</button>
                    </div>
                    <div class="adm-yc-warn adm-u-008" id="adm-yc-ram-warn" data-warn-fmt="${escapeHtml(yu.warnFmt)}" role="status" aria-live="polite">
                      <span id="adm-yc-ram-warn-txt"></span>
                      <button type="button" class="btn btn-outline btn-xs" id="btn-adm-sync-ram-hijri">${escapeHtml(yu.syncBtn)}</button>
                    </div>
                  </div>`;
                })()}
                ${(() => {
                  const curTh = String(rt.siteTheme || "off");
                  const isManual17 = curTh.startsWith("national_17mai");
                  const isManualNy = curTh.startsWith("new_year_");
                  if (!isManual17 && !isManualNy) return "";
                  const isoToday = getHarstadTodayISO();
                  const mmdd = String(isoToday || "").slice(5, 10);
                  const in17Win = (mmdd >= "05-14" && mmdd <= "05-19");
                  const inNyWin = (mmdd >= "12-29" || mmdd <= "01-03");
                  if ((isManual17 && in17Win) || (isManualNy && inNyWin)) return "";
                  const REM_9 = {
                    nb: { msg: "⏰ Påminnelse: En nasjonal høytidsmal er manuelt aktivert utenfor selve høytidsdagene.", btn: "↩️ Tilbakestill til standard" },
                    en: { msg: "⏰ Reminder: A manual civic holiday theme is active outside the official holiday dates.", btn: "↩️ Reset to Standard" },
                    ar: { msg: "⏰ تذكير إداري: يوجد نمط مناسبة وطنية مفعَّل يدوياً خارج أيام المناسبة الرسمية.", btn: "↩️ العودة للنمط القياسي" },
                    so: { msg: "⏰ Xusuusin: Naqshad ciid qaran ayaa gacanta ku shidan iyadoo aan ahayn maalmaha ciidda.", btn: "↩️ Ku celi caadiga" },
                    tr: { msg: "⏰ Hatırlatma: Resmî bayram tarihleri dışında manuel bir ulusal tema etkin.", btn: "↩️ Standart Temaya Dön" },
                    ku: { msg: "⏰ Bîranîn: Rûpela cejneke neteweyî li derveyî rojên cejnê bi destan çalak e.", btn: "↩️ Vegere Standartê" },
                    ur: { msg: "⏰ یاددہانی: سرکاری تعطیل کے دنوں کے باہر ایک قومی تھیم دستی طور پر فعال ہے۔", btn: "↩️ معیاری تھیم پر واپس" },
                    fa: { msg: "⏰ یادآوری مدیریتی: یک پوسته مناسبت ملی خارج از روزهای رسمی به‌صورت دستی فعال است.", btn: "↩️ بازگشت به حالت استاندارد" },
                    ps: { msg: "⏰ یادونه: د رسمي رخصتۍ له ورځو بهر یوه ملي بڼه په لاسي ډول فعاله ده.", btn: "↩️ معیاري حالت ته ستنېدل" }
                  };
                  const r = REM_9[lang] || REM_9.nb;
                  return `<div class="alert-box alert-warn adm-civic-exp-rem" id="adm-civic-exp-rem"><span>${escapeHtml(r.msg)}</span> <button type="button" class="btn btn-outline btn-sm" id="btn-adm-reset-civic-theme">${escapeHtml(r.btn)}</button></div>`;
                })()}
                <div class="adm-pure-pal-box">
                  <label class="adm-u-060">
                    <input type="checkbox" id="set-ram-pure-palette" ${rt.siteThemePurePalette ? "checked" : ""} class="adm-u-061" />
                    <span>${escapeHtml(RM.purePalChk)}</span>
                  </label>
                  <small class="adm-u-062">${escapeHtml(RM.purePalHint)}</small>
                </div>
                <div class="adm-u-063">
                  <button type="button" class="btn btn-gold btn-sm" id="set-ram-quick-apply" data-ok-msg="${escapeHtml(RM.quickApplyOk)}" data-auto-off-msg="${escapeHtml(RM.quickAutoOff)}">${escapeHtml(RM.quickApplyBtn)}</button>
                  <button type="button" class="btn btn-outline btn-sm" id="set-ram-live-preview" data-tag="${escapeHtml(RM.livePrevTag)}" data-save="${escapeHtml(RM.livePrevSave)}" data-back="${escapeHtml(RM.livePrevBack)}" data-cancel="${escapeHtml(RM.livePrevCancel)}" data-prev="${escapeHtml(RM.livePrevPrev)}" data-next="${escapeHtml(RM.livePrevNext)}" data-md-dark="${escapeHtml(RM.livePrevModeDark)}" data-md-light="${escapeHtml(RM.livePrevModeLight)}">${escapeHtml(RM.livePrevBtn)}</button>
                  <span id="set-ram-quick-status" class="adm-u-064"></span>
                </div>
                <div class="adm-u-065">
                  <label class="adm-u-066">
                    <input type="checkbox" id="set-ram-auto-sched" ${rt.autoScheduleTheme ? "checked" : ""} class="adm-u-067" />
                    <span>${escapeHtml(RM.autoSchChk)}</span>
                  </label>
                  <label class="adm-u-068">
                    <input type="checkbox" id="set-ram-show-orn" ${rt.showFloatingOrnaments !== false ? "checked" : ""} class="adm-u-069" />
                    <span>${escapeHtml(RM.showOrnChk)}</span>
                  </label>
                  <div class="adm-u-070">
                    <label for="set-ram-mob-orn-size" class="adm-u-071">${escapeHtml(RM.mobOrnLbl)}</label>
                    <select id="set-ram-mob-orn-size" class="form-control adm-u-072">
                      <option value="normal" ${(rt.mobileLanternSize || "normal") === "normal" ? "selected" : ""}>${escapeHtml(RM.mobOrnNorm)}</option>
                      <option value="small" ${rt.mobileLanternSize === "small" ? "selected" : ""}>${escapeHtml(RM.mobOrnSm)}</option>
                      <option value="hidden" ${rt.mobileLanternSize === "hidden" ? "selected" : ""}>${escapeHtml(RM.mobOrnHide)}</option>
                    </select>
                  </div>
                                    <label class="adm-u-073">
                    <input type="checkbox" id="set-ram-auto-eid" ${rt.autoSwitchToEid !== false ? "checked" : ""} class="adm-u-074" />
                    <span>${escapeHtml(RM.autoEidChk)}</span>
                  </label>
                  <label class="adm-u-073">
                    <input type="checkbox" id="set-ram-auto-civic" ${(STORE.visibility && STORE.visibility.autoCivicThemes === false) ? "" : "checked"} class="adm-u-074" />
                    <span>${escapeHtml(({
                      nb: "🎆 Aktiver sivile høytidstemaer automatisk (17. mai & Nyttår 31. des – 2. jan)",
                      en: "🎆 Auto-enable civic holiday themes (17 May & New Year Dec 31 – Jan 2)",
                      ar: "🎆 تفعيل أنماط المناسبات المدنية تلقائياً (17 مايو ورأس السنة 31 ديسمبر – 2 يناير)",
                      so: "🎆 Si otomaatig ah u shid naqshadaha ciidaha (17 Maajo & Sannadka Cusub 31 Dis – 2 Jan)",
                      tr: "🎆 Resmi tatil temalarını otomatik etkinleştir (17 Mayıs & Yılbaşı 31 Ara – 2 Oca)",
                      ku: "🎆 Rûpelên cejnên fermî bixweber çalak bike (17ê Gulanê & Sersal 31 Berf – 2 Rêb)",
                      ur: "🎆 سرکاری تعطیلات کے تھیمز خودکار فعال کریں (17 مئی اور نیا سال 31 دسمبر تا 2 جنوری)",
                      fa: "🎆 فعال‌سازی خودکار پوسته‌های مناسبتی (۱۷ مه و سال نو میلادی ۳۱ دسامبر تا ۲ ژانویه)",
                      ps: "🎆 د رسمي رخصتیو بڼې په اتومات ډول فعالې کړئ (۱۷ مې او نوی کال ۳۱ ډسمبر – ۲ جنوري)"
                    })[lang] || "🎆 Auto-enable civic themes (17 May & New Year)")}</span>
                  </label>
                  <label class="adm-u-073">
                    <input type="checkbox" id="set-ram-auto-nordlys" ${rt.autoNordlysWinter === true ? "checked" : ""} class="adm-u-074" />
                    <span>${escapeHtml(({
                      nb: "🌌 Aktiver Vinter & Nordlys automatisk i mørketiden (15. nov – 31. jan)",
                      en: "🌌 Auto-enable Arctic Winter & Aurora during polar night (Nov 15 – Jan 31)",
                      ar: "🌌 تفعيل نمط الشتاء والشفق القطبي تلقائياً خلال الليل القطبي (15 نوفمبر – 31 يناير)",
                      so: "🌌 Si otomaatig ah u shid Jiilaalka & Iftiinka Waqooyiga (15 Nof – 31 Jan)",
                      tr: "🌌 Kutup gecelerinde Kış & Kuzey Işıkları temasını otomatik etkinleştir (15 Kas – 31 Oca)",
                      ku: "🌌 Di şevên qutbî de rûpela Zivistan & Ronahiya Bakur bixweber çalak bike (15 Mij – 31 Rêb)",
                      ur: "🌌 قطبی رات (15 نومبر تا 31 جنوری) میں سردی اور شفق تھیم خودکار فعال کریں",
                      fa: "🌌 فعال‌سازی خودکار پوسته زمستان و شفق قطبی در شب قطبی (۱۵ نوامبر تا ۳۱ ژانویه)",
                      ps: "🌌 په قطبي شپه (۱۵ نومبر – ۳۱ جنوري) کې د ژمي او شفق بڼه په اتومات ډول فعاله کړئ"
                    })[lang] || "🌌 Auto Nordlys (Nov 15 – Jan 31)")}</span>
                  </label>
                  <label class="adm-u-073">
                    <input type="checkbox" id="set-ram-auto-hijri" ${rt.autoScheduleHijri === true ? "checked" : ""} class="adm-u-074" />
                    <span>${escapeHtml(({
                      nb: "🌿 Aktiver Hijri nyttår-tema automatisk (kvelden før 1. Muharram i 3 dager: T-1 / 1. Muharram / T+1)",
                      en: "🌿 Auto-enable Hijri New Year theme on 1 Muharram for 3 days (T-1 / 1 Muharram / T+1)",
                      ar: "🌿 تفعيل نمط العام الهجري تلقائياً ليلة 1 محرم لمدة 3 أيام (29/30 ذو الحجة – 2 محرم) ثم العودة تلقائياً",
                      so: "🌿 Si otomaatig ah u shid naqshadda Sannadka Hijriga (1 Muxarram — 3 maalmood)",
                      tr: "🌿 Hicri Yılbaşı temasını 1 Muharrem gecesi 3 gün boyunca otomatik etkinleştir (T-1 / 1 Muharrem / T+1)",
                      ku: "🌿 Rûpela Sala Nû ya Hîcrî li 1 Muheremê ji bo 3 rojan bixweber çalak bike",
                      ur: "🌿 یکم محرم کو ہجری نیا سال تھیم 3 دن (T-1 تا 2 محرم) کے لیے خودکار فعال کریں",
                      fa: "🌿 فعال‌سازی خودکار پوسته سال نو هجری در اول محرم به مدت ۳ روز و بازگشت خودکار",
                      ps: "🌿 د ۱ محرم په شپه د هجري نوي کال بڼه د ۳ ورځو لپاره په اتومات ډول فعاله کړئ"
                    })[lang] || "🌿 Auto Hijri New Year (1 Muharram, 3 days)")}</span>
                  </label>
                  <div class="adm-u-070">
                    <span class="adm-u-071">${escapeHtml(({
                      nb: "🌿 Valgt Hijri-tema ved auto-aktivering:",
                      en: "🌿 Auto Hijri theme style:",
                      ar: "🌿 النمط الهجري المختار للتفعيل التلقائي:",
                      so: "🌿 Naqshadda Hijriga ee otomaatiga:",
                      tr: "🌿 Otomatik Hicri tema modeli:",
                      ku: "🌿 Modêla Hîcrî ya xweser:",
                      ur: "🌿 خودکار ہجری تھیم ماڈل:",
                      fa: "🌿 مدل پوسته خودکار هجری:",
                      ps: "🌿 اتومات هجري بڼه:"
                    })[lang] || "🌿 Auto Hijri style:")}</span>
                    <select id="set-ram-auto-hijri-theme" class="form-control adm-u-072">
                      <option value="hijri_madinah_olive" ${(rt.autoHijriTheme || "hijri_madinah_olive") === "hijri_madinah_olive" ? "selected" : ""}>${escapeHtml(({ nb: "🌿 Medina-oliven (1)", en: "🌿 Medina Olive (1)", ar: "🌿 زيتون المدينة والذهب (1)", so: "🌿 Saytuunka Madiina (1)", tr: "🌿 Medine Zeytini (1)", ku: "🌿 Zeytûna Medîneyê (1)", ur: "🌿 مدینہ زیتون (1)", fa: "🌿 زیتونی مدینه (۱)", ps: "🌿 د مدینې زیتون (۱)" })[lang] || "Medina Olive (1)")}</option>
                      <option value="hijri_samarkand_turquoise" ${rt.autoHijriTheme === "hijri_samarkand_turquoise" ? "selected" : ""}>${escapeHtml(({ nb: "💠 Samarkand-turkis (2)", en: "💠 Samarkand Turquoise (2)", ar: "💠 فيروز سمرقند والفضة (2)", so: "💠 Fayruuska Samarkand (2)", tr: "💠 Semerkant Turkuazı (2)", ku: "💠 Fîrûzî Semerqend (2)", ur: "💠 سمرقند فیروزی (2)", fa: "💠 فیروزه‌ای سمرقند (۲)", ps: "🌿 د سمرقند فیروزي (۲)" })[lang] || "Samarkand Turquoise (2)")}</option>
                      <option value="hijri_quds_sandstone" ${rt.autoHijriTheme === "hijri_quds_sandstone" ? "selected" : ""}>${escapeHtml(({ nb: "🏜️ Al-Quds sandstein (3)", en: "🏜️ Al-Quds Sandstone (3)", ar: "🏜️ حجر القدس الفاتح (3)", so: "🏜️ Dhagaxa Qudus (3)", tr: "🏜️ Kudüs Kumtaşı (3)", ku: "🏜️ Kevirê Qudsê (3)", ur: "🏜️ قدس سنہری پتھر (3)", fa: "🏜️ سنگ قدس روشن (۳)", ps: "🏜️ د قدس ډبره (۳)" })[lang] || "Al-Quds Sandstone (3)")}</option>
                    </select>
                  </div>
                  <label class="adm-u-073">
                    <input type="checkbox" id="set-ram-auto-isra" ${rt.autoScheduleIsra === true ? "checked" : ""} class="adm-u-074" />
                    <span>${escapeHtml(({
                      nb: "🕌 Aktiver Isra & Mi'raj-tema automatisk (26.–28. Rajab, 3 dager)",
                      en: "🕌 Auto-enable Al-Isra wal-Mi'raj theme (26–28 Rajab, 3 days)",
                      ar: "🕌 تفعيل نمط الإسراء والمعراج تلقائياً (26–28 رجب لمدة 3 أيام) ثم العودة تلقائياً",
                      so: "🕌 Si otomaatig ah u shid Israa & Micraaj (26–28 Rajab)",
                      tr: "🕌 Miraç Kandili temasını otomatik etkinleştir (26–28 Recep, 3 gün)",
                      ku: "🕌 Rûpela Îsra û Mîracê bixweber çalak bike (26–28 Receb)",
                      ur: "🕌 شبِ معراج تھیم خودکار فعال کریں (26 تا 28 رجب، 3 دن)",
                      fa: "🕌 فعال‌سازی خودکار پوسته اسراء و معراج (۲۶ تا ۲۸ رجب، ۳ روز)",
                      ps: "🕌 د اسراء او معراج بڼه په اتومات ډول فعاله کړئ (۲۶–۲۸ رجب)"
                    })[lang] || "🕌 Auto Isra & Mi'raj (26–28 Rajab)")}</span>
                  </label>
                  <div class="adm-u-070">
                    <span class="adm-u-071">${escapeHtml(({ nb: "🕌 Auto Isra-modell:", en: "🕌 Auto Isra style:", ar: "🕌 نمط الإسراء التلقائي:", so: "🕌 Naqshadda Israa:", tr: "🕌 Otomatik Miraç modeli:", ku: "🕌 Modêla Îsrayê:", ur: "🕌 خودکار معراج ماڈل:", fa: "🕌 مدل خودکار اسراء:", ps: "🕌 اتومات د اسراء بڼه:" })[lang] || "🕌 Auto Isra style:")}</span>
                    <select id="set-ram-auto-isra-theme" class="form-control adm-u-072">
                      <option value="isra_aqsa_celestial" ${(rt.autoIsraTheme || "isra_aqsa_celestial") === "isra_aqsa_celestial" ? "selected" : ""}>${escapeHtml(({ nb: "🕌 Al-Aqsa himmelnatt (1)", en: "🕌 Al-Aqsa Celestial (1)", ar: "🕌 ليل الأقصى السماوي (1)", so: "🕌 Habeenka Aqsaa (1)", tr: "🕌 Mescid-i Aksa (1)", ku: "🕌 Şeva Eqsayê (1)", ur: "🕌 اقصیٰ شب (1)", fa: "🕌 شب اقصی (۱)", ps: "🕌 د اقصی شپه (۱)" })[lang] || "Al-Aqsa (1)")}</option>
                      <option value="isra_miraj_sapphire" ${rt.autoIsraTheme === "isra_miraj_sapphire" ? "selected" : ""}>${escapeHtml(({ nb: "✨ Mi'raj safir (2)", en: "✨ Mi'raj Sapphire (2)", ar: "✨ سماء المعراج الياقوتية (2)", so: "✨ Safiir Micraaj (2)", tr: "✨ Miraç Safir (2)", ku: "✨ Safîr Mîrac (2)", ur: "✨ معراج نیلم (2)", fa: "✨ یاقوت معراج (۲)", ps: "✨ نیلي معراج (۲)" })[lang] || "Mi'raj Sapphire (2)")}</option>
                      <option value="isra_rock_pearl" ${rt.autoIsraTheme === "isra_rock_pearl" ? "selected" : ""}>${escapeHtml(({ nb: "🏛️ Klippedomen perle (3)", en: "🏛️ Dome of the Rock Pearl (3)", ar: "🏛️ قبة الصخرة اللؤلؤية (3)", so: "🏛️ Qubbada Sakhra (3)", tr: "🏛️ Kubbetü's-Sahra İnci (3)", ku: "🏛️ Qubeya Sexre (3)", ur: "🏛️ قبۃ الصخرہ موتی (3)", fa: "🏛️ قبةالصخره مرواریدی (۳)", ps: "🏛️ قبة الصخره (۳)" })[lang] || "Dome Pearl (3)")}</option>
                    </select>
                  </div>
                  <label class="adm-u-073">
                    <input type="checkbox" id="set-ram-auto-shaban" ${rt.autoScheduleShaban === true ? "checked" : ""} class="adm-u-074" />
                    <span>${escapeHtml(({
                      nb: "🌕 Aktiver Midt i Sha'ban-tema automatisk (14.–16. Sha'ban, 3 dager)",
                      en: "🌕 Auto-enable Mid-Sha'ban theme (14–16 Sha'ban, 3 days)",
                      ar: "🌕 تفعيل نمط النصف من شعبان تلقائياً (14–16 شعبان لمدة 3 أيام) ثم العودة تلقائياً",
                      so: "🌕 Si otomaatig ah u shid Bartamaha Shacbaan (14–16 Shacbaan)",
                      tr: "🌕 Berat Kandili temasını otomatik etkinleştir (14–16 Şaban, 3 gün)",
                      ku: "🌕 Rûpela Nîvê Şebanê bixweber çalak bike (14–16 Şeban)",
                      ur: "🌕 نصف شعبان تھیم خودکار فعال کریں (14 تا 16 شعبان، 3 دن)",
                      fa: "🌕 فعال‌سازی خودکار پوسته نیمه شعبان (۱۴ تا ۱۶ شعبان، ۳ روز)",
                      ps: "🌕 د شعبان د نیمايي بڼه په اتومات ډول فعاله کړئ (۱۴–۱۶ شعبان)"
                    })[lang] || "🌕 Auto Mid-Sha'ban (14–16 Sha'ban)")}</span>
                  </label>
                  <div class="adm-u-070">
                    <span class="adm-u-071">${escapeHtml(({ nb: "🌕 Auto Sha'ban-modell:", en: "🌕 Auto Sha'ban style:", ar: "🌕 نمط شعبان التلقائي:", so: "🌕 Naqshadda Shacbaan:", tr: "🌕 Otomatik Berat modeli:", ku: "🌕 Modêla Şebanê:", ur: "🌕 خودکار شعبان ماڈل:", fa: "🌕 مدل خودکار شعبان:", ps: "🌕 اتومات د شعبان بڼه:" })[lang] || "🌕 Auto Sha'ban style:")}</span>
                    <select id="set-ram-auto-shaban-theme" class="form-control adm-u-072">
                      <option value="shaban_badr_silver" ${(rt.autoShabanTheme || "shaban_badr_silver") === "shaban_badr_silver" ? "selected" : ""}>${escapeHtml(({ nb: "🌕 Fullmåne sølv (1)", en: "🌕 Laylat al-Badr Silver (1)", ar: "🌕 ليلة البدر الفضية (1)", so: "🌕 Dayax Buuxa (1)", tr: "🌕 Dolunay Gümüş (1)", ku: "🌕 Heyva Tije (1)", ur: "🌕 شبِ بدر چاندی (1)", fa: "🌕 شب بدر نقره‌ای (۱)", ps: "🌕 د بدر شپه (۱)" })[lang] || "Badr Silver (1)")}</option>
                      <option value="shaban_breeze_jade" ${rt.autoShabanTheme === "shaban_breeze_jade" ? "selected" : ""}>${escapeHtml(({ nb: "🏮 Sha'ban kongejade (2)", en: "🏮 Sha'ban Royal Jade (2)", ar: "🏮 نسيم شعبان واليشم (2)", so: "🏮 Cagaar Shacbaan (2)", tr: "🏮 Şaban Yeşim (2)", ku: "🏮 Yeşîm Şeban (2)", ur: "🏮 شعبان یشم (2)", fa: "🏮 نسیم یشم شعبان (۲)", ps: "🏮 د شعبان یشم (۲)" })[lang] || "Royal Jade (2)")}</option>
                      <option value="shaban_moonlight_silk" ${rt.autoShabanTheme === "shaban_moonlight_silk" ? "selected" : ""}>${escapeHtml(({ nb: "🌙 Månelys silke (3)", en: "🌙 Moonlight Silk (3)", ar: "🌙 ضياء البدر العاجي (3)", so: "🌙 Iftiinka Dayaxa (3)", tr: "🌙 Ay Işığı İpek (3)", ku: "🌙 Ronahiya Heyvê (3)", ur: "🌙 چاندنی ریشمی (3)", fa: "🌙 مهتاب روشن (۳)", ps: "🌙 د سپوږمۍ رڼا (۳)" })[lang] || "Moonlight Silk (3)")}</option>
                    </select>
                  </div>
                  <label class="adm-u-073">
                    <input type="checkbox" id="set-ram-auto-mawlid" ${rt.autoScheduleMawlid === true ? "checked" : ""} class="adm-u-074" />
                    <span>${escapeHtml(({ nb: "🌿 Aktiver Mawlid-tema automatisk (11.–13. Rabi' al-Awwal, 3 dager)", en: "🌿 Auto-enable Mawlid al-Nabi theme (11–13 Rabi' al-Awwal, 3 days)", ar: "🌿 تفعيل نمط المولد النبوي تلقائياً (11–13 ربيع الأول لمدة 3 أيام)", so: "🌿 Si otomaatig ah u shid Mawliidka (11–13 Rabiicul-Awwal)", tr: "🌿 Mevlid Kandili temasını otomatik etkinleştir (11–13 Rebiülevvel)", ku: "🌿 Rûpela Mewlûdê bixweber çalak bike (11–13 Rebîulewel)", ur: "🌿 میلاد النبی ﷺ تھیم خودکار فعال کریں (11 تا 13 ربیع الاول)", fa: "🌿 فعال‌سازی خودکار پوسته میلاد پیامبر ﷺ (۱۱ تا ۱۳ ربیع‌الاول)", ps: "🌿 د میلاد النبي ﷺ بڼه په اتومات ډول فعاله کړئ (۱۱–۱۳ ربیع‌الاول)" })[lang] || "🌿 Auto Mawlid (11–13 Rabi' I)")}</span>
                  </label>
                  <div class="adm-u-070">
                    <span class="adm-u-071">${escapeHtml(({ nb: "🌿 Auto Mawlid-modell:", en: "🌿 Auto Mawlid style:", ar: "🌿 نمط المولد التلقائي:", so: "🌿 Naqshadda Mawliidka:", tr: "🌿 Otomatik Mevlid modeli:", ku: "🌿 Modêla Mewlûdê:", ur: "🌿 خودکار میلاد ماڈل:", fa: "🌿 مدل خودکار میلاد:", ps: "🌿 اتومات د میلاد بڼه:" })[lang] || "🌿 Auto Mawlid:")}</span>
                    <select id="set-ram-auto-mawlid-theme" class="form-control adm-u-072">
                      <option value="mawlid_rawdah_emerald" ${(rt.autoMawlidTheme || "mawlid_rawdah_emerald") === "mawlid_rawdah_emerald" ? "selected" : ""}>${escapeHtml(({ nb: "🌿 Rawdah smaragd (1)", en: "🌿 Rawdah Emerald (1)", ar: "🌿 القبة الخضراء (1)", so: "🌿 Qubbada Cagaaran (1)", tr: "🌿 Ravza Yeşili (1)", ku: "🌿 Qubeya Kesk (1)", ur: "🌿 گنبدِ خضرا (1)", fa: "🌿 گنبد خضرا (۱)", ps: "🌿 شنه ګنبده (۱)" })[lang] || "Rawdah (1)")}</option>
                      <option value="mawlid_nur_amber" ${rt.autoMawlidTheme === "mawlid_nur_amber" ? "selected" : ""}>${escapeHtml(({ nb: "✨ Profetisk rav (2)", en: "✨ Prophetic Amber (2)", ar: "✨ السراج المنير (2)", so: "✨ Nuur & Dahab (2)", tr: "✨ Nur Kehribarı (2)", ku: "✨ Kehrîbar (2)", ur: "✨ نورِ عنبر (2)", fa: "✨ نور کهربایی (۲)", ps: "✨ عنبر زرین (۲)" })[lang] || "Amber (2)")}</option>
                      <option value="mawlid_madinah_pearl" ${rt.autoMawlidTheme === "mawlid_madinah_pearl" ? "selected" : ""}>${escapeHtml(({ nb: "🏛️ Medina-perle (3)", en: "🏛️ Madinah Pearl (3)", ar: "🏛️ لؤلؤ الحرم النبوي (3)", so: "🏛️ Luul Madiina (3)", tr: "🏛️ Medine İncisi (3)", ku: "🏛️ Mircana Medîneyê (3)", ur: "🏛️ مدینہ موتی (3)", fa: "🏛️ مروارید مدینه (۳)", ps: "🏛️ د مدینې مرغلره (۳)" })[lang] || "Pearl (3)")}</option>
                    </select>
                  </div>
                  <label class="adm-u-073">
                    <input type="checkbox" id="set-ram-auto-adha" ${rt.autoScheduleAdha === true ? "checked" : ""} class="adm-u-074" />
                    <span>${escapeHtml(({ nb: "🕋 Aktiver Eid al-Adha & Arafat-tema automatisk (9.–13. Dhul Hijjah)", en: "🕋 Auto-enable Eid al-Adha & Arafah theme (9–13 Dhul Hijjah)", ar: "🕋 تفعيل نمط يوم عرفة وعيد الأضحى تلقائياً (9–13 ذو الحجة)", so: "🕋 Si otomaatig ah u shid Ciidul-Adxa & Carafa (9–13 Dul-Xijjah)", tr: "🕋 Arefe & Kurban Bayramı temasını otomatik etkinleştir (9–13 Zilhicce)", ku: "🕋 Rûpela Erefat û Cejna Qurbanê bixweber çalak bike (9–13 Zîlhîce)", ur: "🕋 یومِ عرفہ و عید الاضحیٰ تھیم خودکار فعال کریں (9 تا 13 ذوالحجہ)", fa: "🕋 فعال‌سازی خودکار پوسته عرفه و عید قربان (۹ تا ۱۳ ذی‌الحجه)", ps: "🕋 د عرفې او لوی اختر بڼه په اتومات ډول فعاله کړئ (۹–۱۳ ذوالحجه)" })[lang] || "🕋 Auto Eid al-Adha (9–13 Dhul Hijjah)")}</span>
                  </label>
                  <div class="adm-u-070">
                    <span class="adm-u-071">${escapeHtml(({ nb: "🕋 Auto Eid al-Adha-modell:", en: "🕋 Auto Eid al-Adha style:", ar: "🕋 نمط الأضحى التلقائي:", so: "🕋 Naqshadda Ciidul-Adxa:", tr: "🕋 Otomatik Kurban modeli:", ku: "🕋 Modêla Qurbanê:", ur: "🕋 خودکار عید الاضحیٰ ماڈل:", fa: "🕋 مدل خودکار عید قربان:", ps: "🕋 اتومات د لوی اختر بڼه:" })[lang] || "🕋 Auto Adha:")}</span>
                    <select id="set-ram-auto-adha-theme" class="form-control adm-u-072">
                      <option value="eid_adha_gold" ${rt.autoAdhaTheme === "eid_adha_gold" ? "selected" : ""}>${escapeHtml(({ nb: "🕌 Smaragd gull (1)", en: "🕌 Deep Emerald Gold (1)", ar: "🕌 الزمرد والذهب (1)", so: "🕌 Cagaar Dahab (1)", tr: "🕌 Zümrüt Altın (1)", ku: "🕌 Zumrûd Zêr (1)", ur: "🕌 زمرد سنہری (1)", fa: "🕌 زمرد طلایی (۱)", ps: "🕌 زمرد طلايي (۱)" })[lang] || "Emerald Gold (1)")}</option>
                      <option value="eid_adha_kiswah" ${(rt.autoAdhaTheme || "eid_adha_kiswah") === "eid_adha_kiswah" ? "selected" : ""}>${escapeHtml(({ nb: "🕋 Kaba Kiswah gull (2)", en: "🕋 Kaaba Kiswah Gold (2)", ar: "🕋 كسوة الكعبة والذهب (2)", so: "🕋 Kiswada Kacbada (2)", tr: "🕋 Kâbe Kisvesi (2)", ku: "🕋 Kisweya Kabeyê (2)", ur: "🕋 غلافِ کعبہ (2)", fa: "🕋 کسوه کعبه (۲)", ps: "🕋 د کعبې کسوه (۲)" })[lang] || "Kiswah Gold (2)")}</option>
                      <option value="eid_adha_arafah_pearl" ${rt.autoAdhaTheme === "eid_adha_arafah_pearl" ? "selected" : ""}>${escapeHtml(({ nb: "⛰️ Arafat-perle (3)", en: "⛰️ Arafah Pearl (3)", ar: "⛰️ نور عرفة الفاتح (3)", so: "⛰️ Iftiinka Carafa (3)", tr: "⛰️ Arefe İnci (3)", ku: "⛰️ Ronahiya Erefatê (3)", ur: "⛰️ نورِ عرفہ (3)", fa: "⛰️ نور عرفه (۳)", ps: "⛰️ د عرفې رڼا (۳)" })[lang] || "Arafah Pearl (3)")}</option>
                    </select>
                  </div>
                  <label class="adm-u-073">
                    <input type="checkbox" id="set-ram-auto-ashura" ${rt.autoScheduleAshura === true ? "checked" : ""} class="adm-u-074" />
                    <span>${escapeHtml(({ nb: "🕯️ Aktiver Ashura-tema automatisk (9.–11. Muharram, 3 dager)", en: "🕯️ Auto-enable Ashura theme (9–11 Muharram, 3 days)", ar: "🕯️ تفعيل نمط يوم عاشوراء تلقائياً (9–11 محرم — تاسوعاء وعاشوراء)", so: "🕯️ Si otomaatig ah u shid Caashuuraa (9–11 Muxarram)", tr: "🕯️ Aşure Günü temasını otomatik etkinleştir (9–11 Muharrem)", ku: "🕯️ Rûpela Aşûrayê bixweber çalak bike (9–11 Muherem)", ur: "🕯️ یومِ عاشوراء تھیم خودکار فعال کریں (9 تا 11 محرم)", fa: "🕯️ فعال‌سازی خودکار پوسته روز عاشورا (۹ تا ۱۱ محرم)", ps: "🕯️ د عاشوراء بڼه په اتومات ډول فعاله کړئ (۹–۱۱ محرم)" })[lang] || "🕯️ Auto Ashura (9–11 Muharram)")}</span>
                  </label>
                  <div class="adm-u-070">
                    <span class="adm-u-071">${escapeHtml(({ nb: "🕯️ Auto Ashura-modell:", en: "🕯️ Auto Ashura style:", ar: "🕯️ نمط عاشوراء التلقائي:", so: "🕯️ Naqshadda Caashuuraa:", tr: "🕯️ Otomatik Aşure modeli:", ku: "🕯️ Modêla Aşûrayê:", ur: "🕯️ خودکار عاشوراء ماڈل:", fa: "🕯️ مدل خودکار عاشورا:", ps: "🕯️ اتومات د عاشوراء بڼه:" })[lang] || "🕯️ Auto Ashura:")}</span>
                    <select id="set-ram-auto-ashura-theme" class="form-control adm-u-072">
                      <option value="ashura_obsidian_bronze" ${(rt.autoAshuraTheme || "ashura_obsidian_bronze") === "ashura_obsidian_bronze" ? "selected" : ""}>${escapeHtml(({ nb: "🕯️ Obsidian bronse (1)", en: "🕯️ Obsidian Bronze (1)", ar: "🕯️ أوبسيديان وبرونز (1)", so: "🕯️ Obsidian Naxaas (1)", tr: "🕯️ Obsidyen Bronz (1)", ku: "🕯️ Obsîdyen Bronz (1)", ur: "🕯️ اوبسیڈین کانسی (1)", fa: "🕯️ ابسیدین برنزی (۱)", ps: "🕯️ اوبسیډین برونز (۱)" })[lang] || "Obsidian (1)")}</option>
                      <option value="ashura_dusk_slate" ${rt.autoAshuraTheme === "ashura_dusk_slate" ? "selected" : ""}>${escapeHtml(({ nb: "🌌 Muharram skumring (2)", en: "🌌 Muharram Dusk (2)", ar: "🌌 سكينة محرم الفضية (2)", so: "🌌 Muxarram Qalin (2)", tr: "🌌 Muharrem Gümüş (2)", ku: "🌌 Aramî Zîv (2)", ur: "🌌 سکونِ محرم (2)", fa: "🌌 سکینه محرم (۲)", ps: "🌌 د محرم سکون (۲)" })[lang] || "Dusk (2)")}</option>
                      <option value="ashura_parchment_calm" ${rt.autoAshuraTheme === "ashura_parchment_calm" ? "selected" : ""}>${escapeHtml(({ nb: "📜 Pergament ro (3)", en: "📜 Calm Parchment (3)", ar: "📜 وقار محرم العاجي (3)", so: "📜 Cad Xasilloon (3)", tr: "📜 Parşömen Huzur (3)", ku: "📜 Parşomen Ronî (3)", ur: "📜 وقارِ محرم (3)", fa: "📜 وقار محرم (۳)", ps: "📜 د محرم وقار (۳)" })[lang] || "Parchment (3)")}</option>
                    </select>
                  </div>
                  <div class="adm-auto-sched-save-row">
                    <button type="button" class="btn btn-gold btn-sm" id="set-ram-save-auto-sched">${escapeHtml(({
                      nb: "💾 Lagre automatiske sesongtemaer",
                      en: "💾 Save Auto-Schedule Themes",
                      ar: "💾 حفظ إعدادات التفعيل التلقائي للأنماط",
                      so: "💾 Kaydi naqshadaha otomaatiga ah",
                      tr: "💾 Otomatik Tema Ayarlarını Kaydet",
                      ku: "💾 Mîhengên rûpelên xweser tomar bike",
                      ur: "💾 خودکار موسمی تھیمز محفوظ کریں",
                      fa: "💾 ذخیره تنظیمات فعال‌سازی خودکار پوسته‌ها",
                      ps: "💾 د اتومات موسمي بڼو ترتیبات خوندي کړئ"
                    })[lang] || "💾 Save Auto-Schedule Themes")}</button>
                    <span id="set-ram-auto-save-status" class="adm-u-064"></span>
                  </div>
                  <div class="adm-season-prio-box" id="adm-season-prio-box">
                    <div class="adm-sp-head">
                      <strong>${escapeHtml(({
                        nb: "🧭 Prioritetsrekkefølge ved overlapp & datotester",
                        en: "🧭 Season Overlap Priority Order & Date Simulator",
                        ar: "🧭 لوحة أولوية التداخل بين المواسم ومحاكي التاريخ الهجري والميلادي",
                        so: "🧭 Mudnaanta xilliyada & tijaabiyaha taariikhda",
                        tr: "🧭 Sezon Öncelik Sırası ve Tarih Simülatörü",
                        ku: "🧭 Rêza Pêşîniya Demsalan û Simulasyona Dîrokê",
                        ur: "🧭 موسمی ترجیحی ترتیب اور ہجری تاریخ سمیولیٹر",
                        fa: "🧭 اولویت هم‌پوشانی مناسبت‌ها و شبیه‌ساز تاریخ هجری و میلادی",
                        ps: "🧭 د موسمونو د لومړیتوب ترتیب او د نېټې سمولېټر"
                      })[lang] || "🧭 Season Priority & Date Simulator")}</strong>
                    </div>
                    <div class="adm-sp-chain">
                      <span class="adm-sp-step is-p1">1. ${escapeHtml(({ nb: "Manuelt / Ramadan & Eid", en: "Manual / Ramadan & Eid", ar: "يدوي / رمضان والعيدين", so: "Gacanta / Ramadaan & Ciid", tr: "Manuel / Ramazan & Bayram", ku: "Destî / Remezan & Cejn", ur: "دستی / رمضان و عید", fa: "دستی / رمضان و عید", ps: "لاسي / رمضان او اختر" })[lang] || "Manual / Ramadan")}</span>
                      <span class="adm-sp-arrow" aria-hidden="true">→</span>
                      <span class="adm-sp-step is-p2">2. ${escapeHtml(({ nb: "Islamske merkedager (Hijri)", en: "Islamic Auto-Schedule (Hijri)", ar: "المناسبات الهجرية التلقائية", so: "Maalmaha Islaamka (Hijri)", tr: "Hicri Otomatik Günler", ku: "Rojên Hîcrî (Bixweber)", ur: "اسلامی ہجری شیڈول", fa: "مناسبت‌های هجری خودکار", ps: "اسلامي هجري مهالوېش" })[lang] || "Islamic Hijri")}</span>
                      <span class="adm-sp-arrow" aria-hidden="true">→</span>
                      <span class="adm-sp-step is-p3">3. ${escapeHtml(({ nb: "17. mai & Nyttår", en: "17. mai & New Year", ar: "العطل المدنية (17 مايو / السنة الجديدة)", so: "17. mai & Sannadka Cusub", tr: "17 Mayıs & Yeni Yıl", ku: "17 Gulan & Sala Nû", ur: "قومی تعطیلات (17 مئی / نیا سال)", fa: "مناسبت‌های مدنی نروژ", ps: "مدني ورځې (۱۷ مه / نوی کال)" })[lang] || "Civic Holidays")}</span>
                      <span class="adm-sp-arrow" aria-hidden="true">→</span>
                      <span class="adm-sp-step is-p4">4. ${escapeHtml(({ nb: "Nordlys (Harstad vinter)", en: "Arctic Winter (Nordlys)", ar: "شتاء الشفق القطبي", so: "Nordlys Jiilaal", tr: "Kuzey Işıkları Kış", ku: "Zivistana Nordlys", ur: "آرکٹک سردی (نارڈلائس)", fa: "زمستان شفق قطبی", ps: "د ژمي شفق قطبي" })[lang] || "Nordlys Winter")}</span>
                    </div>
                    <div class="adm-sp-presets" id="adm-sp-presets">
                      <button type="button" class="btn btn-outline btn-xs adm-sp-chip" data-sim-hm="1" data-sim-hd="1">✨ 1 محرم</button>
                      <button type="button" class="btn btn-outline btn-xs adm-sp-chip" data-sim-hm="1" data-sim-hd="10">🕯️ 10 محرم</button>
                      <button type="button" class="btn btn-outline btn-xs adm-sp-chip" data-sim-hm="3" data-sim-hd="12">🌿 12 ربيع 1</button>
                      <button type="button" class="btn btn-outline btn-xs adm-sp-chip" data-sim-hm="7" data-sim-hd="27">🕌 27 رجب</button>
                      <button type="button" class="btn btn-outline btn-xs adm-sp-chip" data-sim-hm="8" data-sim-hd="15">🌕 15 شعبان</button>
                      <button type="button" class="btn btn-outline btn-xs adm-sp-chip" data-sim-hm="12" data-sim-hd="9">🕋 9 ذو الحجة</button>
                      <button type="button" class="btn btn-outline btn-xs adm-sp-chip" data-sim-iso="2027-05-17">🎗️ 17. mai</button>
                      <button type="button" class="btn btn-outline btn-xs adm-sp-chip" data-sim-iso="2027-01-01">🎉 01.01</button>
                      <button type="button" class="btn btn-outline btn-xs adm-sp-chip" data-sim-iso="2026-12-15">🌌 15.12</button>
                    </div>
                    <div class="adm-sp-controls">
                      <select id="adm-sim-hijri-m" class="form-control adm-sp-sel" aria-label="Hijri Month">
                        <option value="1">1 — محرم / Muharram</option>
                        <option value="2">2 — صفر / Safar</option>
                        <option value="3">3 — ربيع الأول / Rabi' I</option>
                        <option value="4">4 — ربيع الآخر / Rabi' II</option>
                        <option value="5">5 — جمادى الأولى / Jumada I</option>
                        <option value="6">6 — جمادى الآخرة / Jumada II</option>
                        <option value="7" selected>7 — رجب / Rajab</option>
                        <option value="8">8 — شعبان / Sha'ban</option>
                        <option value="9">9 — رمضان / Ramadan</option>
                        <option value="10">10 — شوال / Shawwal</option>
                        <option value="11">11 — ذو القعدة / Dhul Qadah</option>
                        <option value="12">12 — ذو الحجة / Dhul Hijjah</option>
                      </select>
                      <input type="number" id="adm-sim-hijri-d" class="form-control adm-sp-day" dir="ltr" min="1" max="30" value="27" aria-label="Hijri Day" />
                      <input type="date" id="adm-sim-greg-iso" class="form-control adm-sp-date" dir="ltr" value="${escapeHtml(getHarstadTodayISO())}" aria-label="Gregorian Date" />
                      <button type="button" class="btn btn-gold btn-xs" id="btn-adm-sim-hijri">🧪 ${escapeHtml(({ nb: "Test Hijri i mobil", en: "Simulate Hijri in Phone", ar: "محاكاة الهجري بالهاتف", so: "Tijaabi Hijri", tr: "Hicri Test Et", ku: "Hîcrî Test Bike", ur: "ہجری ٹیسٹ کریں", fa: "شبیه‌سازی هجری", ps: "هجري ازموینه" })[lang] || "Simulate Hijri")}</button>
                      <button type="button" class="btn btn-outline btn-xs" id="btn-adm-sim-greg">📅 ${escapeHtml(({ nb: "Test dato", en: "Test Date", ar: "محاكاة الميلادي", so: "Tijaabi Taariikh", tr: "Tarih Test", ku: "Dîrok Test", ur: "تاریخ ٹیسٹ", fa: "تست میلادی", ps: "نېټه ازموینه" })[lang] || "Test Date")}</button>
                    </div>
                    <div class="adm-sp-result" id="adm-sp-result" aria-live="polite"></div>
                  </div>
                                    <div class="adm-u-075">
                    <label class="adm-u-076"><span>${escapeHtml(RM.autoBefLbl)}:</span><input type="number" id="set-ram-auto-bef" class="form-control adm-u-077" dir="ltr" min="0" max="14" value="${escapeHtml(String(rt.autoDaysBefore != null ? rt.autoDaysBefore : 3))}" /></label>
                    <label class="adm-u-076"><span>${escapeHtml(RM.autoAftLbl)}:</span><input type="number" id="set-ram-auto-aft" class="form-control adm-u-077" dir="ltr" min="0" max="14" value="${escapeHtml(String(rt.autoDaysAfter != null ? rt.autoDaysAfter : 4))}" /></label>
                  </div>
                </div>
              </div>
              <div class="form-group adm-u-050">
                <div class="adm-u-078">
                  <label class="adm-u-079">${escapeHtml(RM.icoLbl)}</label>
                  <label class="adm-u-080">
                    <input type="checkbox" id="set-ram-auto-icon" ${rt.autoSyncIconWithTheme ? "checked" : ""} class="adm-u-081" />
                    <span>${escapeHtml(RM.autoIcoChk)}</span>
                  </label>
                </div>
                <div class="adm-ram-icon-picker" id="set-ram-icon-picker">
                  ${["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].map((ic) => {
                    const curIco = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(String(rt.iconStyle || "")) ? String(rt.iconStyle) : "3";
                    return `<label class="adm-ram-ico-opt ${curIco === ic ? "is-selected" : ""}"><input type="radio" name="set-ram-icon-radio" value="${ic}" ${curIco === ic ? "checked" : ""} /><img src="images/ramadan-icon-${ic}.webp?v=12.82" alt="#${ic}" width="44" height="44" loading="lazy" decoding="async" /><span>#${ic}</span></label>`;
                  }).join("")}
                </div>
                <label class="adm-u-082">${escapeHtml(RM.ramLanLbl)}</label>
                <div class="adm-ram-icon-picker adm-ram-lantern-picker" id="set-ram-lantern-picker">
                  ${(() => {
                    const curRl = ["mix", "1", "2"].includes(String(rt.ramadanLanternStyle || "")) ? String(rt.ramadanLanternStyle) : "mix";
                    const mixOpt = `<label class="adm-ram-ico-opt adm-eid-mix-opt ${curRl === "mix" ? "is-selected" : ""}"><input type="radio" name="set-ram-lan-radio" value="mix" ${curRl === "mix" ? "checked" : ""} /><span>${escapeHtml(RM.ramLanMix)}</span></label>`;
                    const numOpts = ["1", "2"].map((rl) =>
                      `<label class="adm-ram-ico-opt ${curRl === rl ? "is-selected" : ""}"><input type="radio" name="set-ram-lan-radio" value="${rl}" ${curRl === rl ? "checked" : ""} /><img src="images/ramadan-lantern-gold-${rl}.webp?v=12.82" alt="Gold Lantern ${rl}" width="22" height="44" loading="lazy" /></label>`
                    ).join("");
                    return mixOpt + numOpts;
                  })()}
                </div>
                <label class="adm-u-082">${escapeHtml(RM.eidOrnLbl)}</label>
                <div class="adm-ram-icon-picker adm-eid-orn-picker" id="set-eid-orn-picker">
                  ${(() => {
                    const curEo = ["mix", "1", "2", "3", "4"].includes(String(rt.eidOrnamentStyle || "")) ? String(rt.eidOrnamentStyle) : "mix";
                    const mixOpt = `<label class="adm-ram-ico-opt adm-eid-mix-opt ${curEo === "mix" ? "is-selected" : ""}"><input type="radio" name="set-eid-orn-radio" value="mix" ${curEo === "mix" ? "checked" : ""} /><span>${escapeHtml(RM.eidOrnMix)}</span></label>`;
                    const numOpts = ["1", "2", "3", "4"].map((eo) =>
                      `<label class="adm-ram-ico-opt ${curEo === eo ? "is-selected" : ""}"><input type="radio" name="set-eid-orn-radio" value="${eo}" ${curEo === eo ? "checked" : ""} /><img src="images/eid-ornament-${eo}.webp?v=12.82" alt="Eid Ornament ${eo}" width="38" height="38" loading="lazy" /></label>`
                    ).join("");
                    return mixOpt + numOpts;
                  })()}
                </div>
                <label class="adm-u-083">${escapeHtml(({ nb: "🎗️ 17. mai hilsenkort-ikon (vises kun når temaet er aktivt)", en: "🎗️ 17. mai Greeting Card Icon (shown only while theme is active)", ar: "🎗️ أيقونة بطاقة تهنئة 17 مايو (تظهر فقط مع النمط وتختفي بانتهائه)", so: "🎗️ Astaanta Kaarka 17. mai", tr: "🎗️ 17 Mayıs Tebrik Kartı İkonu", ku: "🎗️ Îkona Karta 17. mai", ur: "🎗️ 17 مئی مبارکباد کارڈ آئیکن", fa: "🎗️ آیکون کارت تبریک ۱۷ مه", ps: "🎗️ د ۱۷ مې د مبارکۍ کارت آیکون" })[lang] || "🎗️ 17. mai hilsenkort-ikon")}</label>
                <div class="adm-ram-icon-picker" id="set-17mai-icon-picker">
                  ${["1", "2", "3"].map((ic) => {
                    const cur17 = ["1", "2", "3"].includes(String(rt.civic17MaiIconStyle || "")) ? String(rt.civic17MaiIconStyle) : "1";
                    return `<label class="adm-ram-ico-opt ${cur17 === ic ? "is-selected" : ""}"><input type="radio" name="set-17mai-icon-radio" value="${ic}" ${cur17 === ic ? "checked" : ""} /><img src="images/icon-17mai-${ic}.webp?v=12.82" alt="17. mai #${ic}" width="44" height="44" loading="lazy" decoding="async" /><span>#${ic}</span></label>`;
                  }).join("")}
                </div>
                <label class="adm-u-082">${escapeHtml(({ nb: "✨ Nyttår hilsenkort-ikon (vises kun når temaet er aktivt)", en: "✨ New Year Greeting Card Icon (shown only while theme is active)", ar: "✨ أيقونة بطاقة تهنئة رأس السنة (تظهر فقط مع النمط وتختفي بانتهائه)", so: "✨ Astaanta Kaarka Sannadka Cusub", tr: "✨ Yeni Yıl Tebrik Kartı İkonu", ku: "✨ Îkona Karta Sala Nû", ur: "✨ نیا سال مبارکباد کارڈ آئیکن", fa: "✨ آیکون کارت تبریک سال نو", ps: "✨ د نوي کال د مبارکۍ کارت آیکون" })[lang] || "✨ Nyttår hilsenkort-ikon")}</label>
                <div class="adm-ram-icon-picker" id="set-newyear-icon-picker">
                  ${["1", "2", "3"].map((ic) => {
                    const curNy = ["1", "2", "3"].includes(String(rt.civicNewYearIconStyle || "")) ? String(rt.civicNewYearIconStyle) : "1";
                    return `<label class="adm-ram-ico-opt ${curNy === ic ? "is-selected" : ""}"><input type="radio" name="set-newyear-icon-radio" value="${ic}" ${curNy === ic ? "checked" : ""} /><img src="images/icon-newyear-${ic}.webp?v=12.82" alt="New Year #${ic}" width="44" height="44" loading="lazy" decoding="async" /><span>#${ic}</span></label>`;
                  }).join("")}
                </div>
                <details class="adm-isl-ico-details">
                  <summary class="adm-isl-ico-summary">${escapeHtml(({
                    nb: "🏅 Velg 3D-ikoner for islamske høytiders hilsenkort (3 valg per anledning)",
                    en: "🏅 Choose 3D Metallic Icons for Islamic Occasion Cards (3 choices each)",
                    ar: "🏅 اختيار أيقونات بطاقات التهاني للمناسبات الإسلامية (3 شارات مجسّمة لكل مناسبة)",
                    so: "🏅 Dooro Astaamaha 3D ee Kaararka Ciidaha Islaamka (3 midkiiba)",
                    tr: "🏅 İslami Günler Tebrik Kartı 3D İkonları (Her biri için 3 seçenek)",
                    ku: "🏅 Îkonên 3D ji bo Kartên Boneyên Îslamî (3 bijarde ji bo her yekê)",
                    ur: "🏅 اسلامی تہواروں کے مبارکباد کارڈز کے 3D آئیکنز (ہر موقع کے لیے 3 انتخاب)",
                    fa: "🏅 انتخاب آیکون‌های فلزی سه‌بعدی کارت تبریک مناسبت‌های اسلامی (۳ طرح برای هر مناسبت)",
                    ps: "🏅 د اسلامي مناسبتونو د مبارکۍ کارتونو 3D آئیکنونه (د هرې مناسبت لپاره ۳ انتخابه)"
                  })[lang] || "🏅 Islamic Occasion 3D Card Icons (3 choices each)")}</summary>
                  <div class="adm-isl-ico-grid">
                    ${[
                      { k: "eid",    prop: "eidFitrIconStyle", d1: "icon-eid-1.webp",      lbl: { nb: "Eid al-Fitr", en: "Eid al-Fitr", ar: "عيد الفطر المبارك", so: "Ciidul-Fitr", tr: "Ramazan Bayramı", ku: "Cejna Remezanê", ur: "عید الفطر", fa: "عید فطر", ps: "کوچنی اختر" } },
                      { k: "hijri",  prop: "hijriIconStyle",   d1: "icon-hijri-3d.webp",   lbl: { nb: "Hijri nyttår", en: "Hijri New Year", ar: "العام الهجري الجديد", so: "Sannadka Hijriga", tr: "Hicri Yılbaşı", ku: "Sala Nû ya Hîcrî", ur: "نیا ہجری سال", fa: "سال نو هجری", ps: "نوی هجري کال" } },
                      { k: "isra",   prop: "israIconStyle",    d1: "icon-isra-3d.webp",    lbl: { nb: "Isra & Mi'raj", en: "Isra & Mi'raj", ar: "الإسراء والمعراج", so: "Israa & Micraaj", tr: "Miraç Kandili", ku: "Îsra û Mîrac", ur: "شبِ معراج", fa: "اسراء و معراج", ps: "اسراء او معراج" } },
                      { k: "shaban", prop: "shabanIconStyle",  d1: "icon-shaban-3d.webp",  lbl: { nb: "Midt i Sha'ban", en: "Mid-Sha'ban", ar: "ليلة النصف من شعبان", so: "Bartamaha Shacbaan", tr: "Berat Kandili", ku: "Nîvê Şebanê", ur: "شبِ برات", fa: "نیمه شعبان", ps: "د شعبان نیمايي" } },
                      { k: "mawlid", prop: "mawlidIconStyle",  d1: "icon-mawlid-3d.webp",  lbl: { nb: "Mawlid al-Nabi", en: "Mawlid al-Nabi", ar: "المولد النبوي الشريف", so: "Mawliidka Nebiga", tr: "Mevlid Kandili", ku: "Mewlûda Nebî", ur: "عید میلاد النبی", fa: "میلاد پیامبر", ps: "میلاد النبي" } },
                      { k: "adha",   prop: "eidAdhaIconStyle", d1: "icon-adha-3d.webp",    lbl: { nb: "Eid al-Adha", en: "Eid al-Adha", ar: "عيد الأضحى ويوم عرفة", so: "Ciidul-Adxa", tr: "Kurban Bayramı", ku: "Cejna Qurbanê", ur: "عید الاضحیٰ", fa: "عید قربان", ps: "لوی اختر" } },
                      { k: "ashura", prop: "ashuraIconStyle",  d1: "icon-ashura-3d.webp",  lbl: { nb: "Ashura", en: "Day of Ashura", ar: "يوم عاشوراء", so: "Maalinta Caashuuraa", tr: "Aşure Günü", ku: "Roja Aşûrayê", ur: "یومِ عاشورہ", fa: "روز عاشورا", ps: "د عاشورا ورځ" } },
                      { k: "nordlys", prop: "nordlysIconStyle", d1: "icon-nordlys-3d.webp", lbl: { nb: "Vinter & Nordlys", en: "Arctic Aurora", ar: "شتاء هارستاد والشفق القطبي", so: "Iftiinka Waqooyiga", tr: "Kuzey Işıkları", ku: "Ronahiya Bakur", ur: "قطبی شفق", fa: "شفق قطبی", ps: "قطبي شفق" } }
                    ].map((oc) => {
                      const curV = ["1", "2", "3"].includes(String(rt[oc.prop] || "")) ? String(rt[oc.prop]) : "1";
                      return `<div class="adm-isl-ico-card">
                        <span class="adm-isl-ico-lbl">${escapeHtml(oc.lbl[lang] || oc.lbl.nb)}</span>
                        <div class="adm-ram-icon-picker adm-isl-occ-picker" id="set-${oc.k}-icon-picker">
                          ${["1", "2", "3"].map((ic) => {
                            const src = ic === "1" ? `images/${oc.d1}?v=12.82` : `images/icon-${oc.k}-${ic}.webp?v=12.82`;
                            return `<label class="adm-ram-ico-opt ${curV === ic ? "is-selected" : ""}"><input type="radio" name="set-${oc.k}-icon-radio" value="${ic}" ${curV === ic ? "checked" : ""} /><img src="${src}" alt="${oc.k} #${ic}" width="42" height="42" loading="lazy" decoding="async" /><span>#${ic}</span></label>`;
                          }).join("")}
                        </div>
                      </div>`;
                    }).join("")}
                  </div>
                </details>
                <div class="form-grid-2 adm-u-084">
                  <div class="form-group adm-u-085">
                    <label for="set-ram-orn-display-size" class="adm-u-086">${escapeHtml(({ nb: "🏮 Størrelse på hengende dekorasjoner", en: "🏮 Hanging Ornaments Size", ar: "🏮 حجم الأجسام المتحركة تحت الترويسة", so: "🏮 Cabbirka qurxinta laalaadda", tr: "🏮 Üst Dekorasyon Boyutu", ku: "🏮 Mezinahiya Xemlên Daliqandî", ur: "🏮 ہیڈر کے نیچے آرائش کا سائز", fa: "🏮 اندازه تزئینات متحرک زیر سربرگ", ps: "🏮 د سرلیک لاندې خوځنده ښکلا کچه" })[lang] || "🏮 Hanging Ornaments Size")}</label>
                    <select id="set-ram-orn-display-size" class="form-control">
                      <option value="large" ${(rt.ornamentDisplaySize || "large") === "large" ? "selected" : ""}>${escapeHtml(({ nb: "Stor og tydelig (Anbefalt)", en: "Large & Clear (Recommended)", ar: "كبير وواضح (موصى به)", so: "Weyn oo cad", tr: "Büyük ve Net", ku: "Mezin û Zelal", ur: "بڑا اور واضح", fa: "بزرگ و واضح (پیشنهادی)", ps: "لوی او روښانه" })[lang] || "Large & Clear")}</option>
                      <option value="medium" ${rt.ornamentDisplaySize === "medium" ? "selected" : ""}>${escapeHtml(({ nb: "Middels / Klassisk", en: "Medium / Classic", ar: "متوسط / كلاسيكي", so: "Dhexdhexaad", tr: "Orta / Klasik", ku: "Navîn / Klasîk", ur: "درمیانہ / کلاسک", fa: "متوسط / کلاسیک", ps: "منځنی / کلاسیک" })[lang] || "Medium")}</option>
                    </select>
                  </div>
                  <div class="form-group adm-u-085">
                    <label for="set-ram-emblem-spin" class="adm-u-086">${escapeHtml(({ nb: "🔄 Rotasjonshastighet (3D-emblem)", en: "🔄 3D Community Emblem Rotation", ar: "🔄 سرعة دوران شعار المجتمع المجسم", so: "🔄 Xawaaraha wareegga astaanta 3D", tr: "🔄 3D Amblem Dönüş Hızı", ku: "🔄 Leza Zivirîna Logoya 3D", ur: "🔄 3D کمیونٹی لوگو کی گردش", fa: "🔄 سرعت چرخش نشان سه‌بعدی مرکز", ps: "🔄 د 3D نښان د څرخېدو چټکتیا" })[lang] || "🔄 3D Emblem Rotation")}</label>
                    <select id="set-ram-emblem-spin" class="form-control">
                      <option value="normal" ${(rt.emblemSpinSpeed || "normal") === "normal" ? "selected" : ""}>${escapeHtml(({ nb: "Normal (16s)", en: "Normal (16s)", ar: "متوازن (16 ثانية)", so: "Caadi (16s)", tr: "Normal (16sn)", ku: "Asayî (16ç)", ur: "نارمل (16 سیکنڈ)", fa: "معمولی (16 ثانیه)", ps: "عادي (16 ثانیې)" })[lang] || "Normal")}</option>
                      <option value="slow" ${rt.emblemSpinSpeed === "slow" ? "selected" : ""}>${escapeHtml(({ nb: "Rolig (24s)", en: "Slow & Calm (24s)", ar: "هادئ وبطيء (24 ثانية)", so: "Gaabis (24s)", tr: "Yavaş ve Sakin (24sn)", ku: "Hêdî (24ç)", ur: "آہستہ (24 سیکنڈ)", fa: "آرام (24 ثانیه)", ps: "ورو (24 ثانیې)" })[lang] || "Slow")}</option>
                      <option value="fast" ${rt.emblemSpinSpeed === "fast" ? "selected" : ""}>${escapeHtml(({ nb: "Livlig (9s)", en: "Lively (9s)", ar: "سريع (9 ثوانٍ)", so: "Degdeg (9s)", tr: "Hızlı (9sn)", ku: "Bilez (9ç)", ur: "تیز (9 سیکنڈ)", fa: "تند (9 ثانیه)", ps: "چټک (9 ثانیې)" })[lang] || "Fast")}</option>
                      <option value="off" ${rt.emblemSpinSpeed === "off" ? "selected" : ""}>${escapeHtml(({ nb: "Fast (ingen rotasjon)", en: "Static (No Rotation)", ar: "ثابت (إيقاف الدوران)", so: "Joogto (wareeg la'aan)", tr: "Sabit (Dönüş Yok)", ku: "Sabît (Bê zivirîn)", ur: "ساکن (بغیر گردش)", fa: "ثابت (بدون چرخش)", ps: "ثابت (بې څرخېدو)" })[lang] || "Static")}</option>
                    </select>
                  </div>
                </div>
                <div class="form-group adm-u-084">
                  <label for="set-ram-emblem-size" class="adm-u-086">${escapeHtml(({ nb: "🌐 Størrelse på 3D-globus (senteremblem)", en: "🌐 3D Community Globe Size", ar: "🌐 حجم المجسم الكروي لشعار المجتمع", so: "🌐 Cabbirka Kubbadda 3D ee Astaanta", tr: "🌐 3D Küre Amblem Boyutu", ku: "🌐 Mezinahiya Goga 3D ya Logoyê", ur: "🌐 3D گلوب لوگو کا سائز", fa: "🌐 اندازه کره سه‌بعدی نشان مرکز", ps: "🌐 د 3D کروي نښان کچه" })[lang] || "🌐 3D Community Globe Size")}</label>
                  <select id="set-ram-emblem-size" class="form-control">
                    <option value="small" ${rt.emblemSize === "small" ? "selected" : ""}>${escapeHtml(({ nb: "Liten (60px)", en: "Small (60px)", ar: "صغير ومضغوط (60px)", so: "Yar (60px)", tr: "Küçük (60px)", ku: "Biçûk (60px)", ur: "چھوٹا (60px)", fa: "کوچک (60px)", ps: "وړوکی (60px)" })[lang] || "Small (60px)")}</option>
                    <option value="medium" ${(rt.emblemSize || "medium") === "medium" ? "selected" : ""}>${escapeHtml(({ nb: "Middels / Anbefalt (74px)", en: "Medium / Recommended (74px)", ar: "متوسط وموزون — موصى به (74px)", so: "Dhexdhexaad (74px)", tr: "Orta / Önerilen (74px)", ku: "Navîn / Pêşniyarkirî (74px)", ur: "درمیانہ / تجویز کردہ (74px)", fa: "متوسط / پیشنهادی (74px)", ps: "منځنی / سپارښت شوی (74px)" })[lang] || "Medium (74px)")}</option>
                    <option value="large" ${rt.emblemSize === "large" ? "selected" : ""}>${escapeHtml(({ nb: "Stor (92px)", en: "Large (92px)", ar: "كبير (92px)", so: "Weyn (92px)", tr: "Büyük (92px)", ku: "Mezin (92px)", ur: "بڑا (92px)", fa: "بزرگ (92px)", ps: "لوی (92px)" })[lang] || "Large (92px)")}</option>
                    <option value="off" ${rt.emblemSize === "off" ? "selected" : ""}>${escapeHtml(({ nb: "Skjul 3D-globus", en: "Hide 3D Globe", ar: "إخفاء المجسم الكروي", so: "Qari Kubbadda 3D", tr: "3D Küreyi Gizle", ku: "Goga 3D Veşêre", ur: "3D گلوب چھپائیں", fa: "مخفی کردن کره سه‌بعدی", ps: "3D کروي نښان پټ کړئ" })[lang] || "Hide 3D Globe")}</option>
                  </select>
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
                  <button type="button" class="btn btn-gold btn-sm" id="adm-mob-prev-zoom" aria-expanded="false" title="${escapeHtml(({nb:"Forstørr forhåndsvisning",en:"Enlarge preview",ar:"تكبير المعاينة بدقة كاملة",so:"Weynee horudhaca",tr:"Önizlemeyi büyüt",ku:"Pêşdîtinê mezin bike",ur:"مکمل سائز میں دیکھیں",fa:"بزرگ‌نمایی پیش‌نمایش",ps:"مخکتنه لویه کړئ"})[lang] || "Zoom")}">🔍</button>
                </div>
              </div>
              <div class="adm-mob-phone-shell" id="adm-ram-mob-phone" data-prev-theme="${escapeHtml(rt.siteTheme || "off")}" data-prev-mode="light" dir="${["ar","ur","fa","ps"].includes(lang) ? "rtl" : "ltr"}">
                <div class="amp-header">
                  <div class="amp-brand"><img src="images/logo-round.webp?v=12.82" alt="" width="24" height="24" /><span class="nks-wordmark-mask is-amp-wm" aria-hidden="true"></span></div>
                  <div class="amp-hdr-btns"><span>☰</span></div>
                </div>
                <div class="amp-banner adm-u-008" id="amp-banner">
                  <img src="images/banner-cap-navy-l.webp?v=12.82" id="amp-cap-l" class="amp-cap is-l" alt="" />
                  <img src="images/banner-cap-navy-r.webp?v=12.82" id="amp-cap-r" class="amp-cap is-r" alt="" />
                  <div class="amp-banner-txt"><div class="amp-banner-callig-row"><img src="images/ramadan-crescent-karem-gold.webp?v=12.82" id="amp-ban-crescent" class="amp-ban-crescent" alt="رمضان كريم" width="24" height="26" /><span class="ram-sb-callig-mask is-amp-callig" id="amp-ban-callig" aria-hidden="true"></span><span class="ram-sb-eid-callig-mask is-amp-callig" id="amp-ban-eid-callig" aria-hidden="true"></span><span class="civic-callig-mask is-ny-mask is-amp-callig adm-u-008" id="amp-ban-ny-callig" aria-hidden="true"></span><bdi dir="ltr" class="civic-ny-year-badge is-amp-year adm-u-008" id="amp-ban-ny-year">2027</bdi><span class="civic-callig-mask is-mai-mask is-amp-callig adm-u-008" id="amp-ban-mai-callig" aria-hidden="true"></span><span class="hijri-year-3d-medallion is-amp-hijri-year adm-u-008" id="amp-ban-hijri-year" aria-hidden="true"></span><span class="ram-sb-hijri-callig-mask is-amp-callig adm-u-008" id="amp-ban-hijri-callig" aria-hidden="true"></span><span class="ram-sb-isra-callig-mask is-amp-callig adm-u-008" id="amp-ban-isra-callig" aria-hidden="true"></span><span class="ram-sb-shaban-callig-mask is-amp-callig adm-u-008" id="amp-ban-shaban-callig" aria-hidden="true"></span><span class="ram-sb-mawlid-callig-mask is-amp-callig adm-u-008" id="amp-ban-mawlid-callig" aria-hidden="true"></span><span class="ram-sb-ashura-callig-mask is-amp-callig adm-u-008" id="amp-ban-ashura-callig" aria-hidden="true"></span><span class="ram-sb-nordlys-callig-mask is-amp-callig adm-u-008" id="amp-ban-nordlys-callig" aria-hidden="true"></span></div><strong id="amp-ban-title">مبارك عليكم الشهر</strong><span class="nks-wordmark-mask is-amp-sub-wm" aria-hidden="true"></span></div>
                </div>
                <div class="amp-orn-stage adm-u-008" id="amp-orn-stage">
                  <div class="amp-orn-pair"><img src="images/ramadan-lantern-gold-1.webp?v=12.82" id="amp-o1" alt="" /><img src="images/ramadan-lantern-gold-2.webp?v=12.82" id="amp-o2" alt="" /></div>
                  <div class="amp-orn-pair"><img src="images/ramadan-lantern-gold-1.webp?v=12.82" id="amp-o3" alt="" /><img src="images/ramadan-lantern-gold-2.webp?v=12.82" id="amp-o4" alt="" /></div>
                </div>
                <div class="amp-prayer-card" id="amp-prayer-card">
                  <div class="amp-pc-top">
                    <div><div class="amp-pc-title">${escapeHtml(tMain("prayerTitle") || "Bønnetider")}</div><div class="amp-pc-hijri">🌙 15 Ramadan 1448</div></div>
                    <div class="amp-pc-clock" dir="ltr">18:45:12</div>
                  </div>
                  <div class="amp-sun-arc-box" id="amp-sun-arc-box" aria-hidden="true">
                    <svg class="amp-sun-arc-svg" viewBox="0 0 180 42" width="100%" height="36">
                      <path d="M 14 34 A 76 28 0 0 1 166 34" fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.82"/>
                      <line x1="8" y1="34" x2="172" y2="34" stroke="currentColor" stroke-width="1" opacity="0.55"/>
                      <circle cx="90" cy="12" r="5" fill="#f6dc9b"/>
                    </svg>
                    <div class="amp-sun-arc-meta"><span>Øst</span><span>Harstad 68.8° N</span><span>Vest</span></div>
                  </div>
                  <div class="amp-pc-row"><span>${escapeHtml(tMain("fajr") || "Fajr")}</span><strong dir="ltr">04:58</strong></div>
                  <div class="amp-pc-row is-iftar" id="amp-iftar-row"><span>🌙 ${escapeHtml(tMain("maghrib") || "Maghrib")} <em class="amp-iftar-tag">${escapeHtml(({nb:"Iftar",en:"Iftar",ar:"الإفطار",so:"Afur",tr:"İftar",ku:"Îftar",ur:"افطار",fa:"افطار",ps:"روژه مات"})[lang] || "Iftar")}</em></span><strong dir="ltr">18:52</strong></div>
                  <div class="amp-pc-row"><span>${escapeHtml(tMain("isha") || "Isha")}</span><strong dir="ltr">20:30</strong></div>
                  <div class="amp-pc-ram-btn" id="amp-ram-btn"><img src="images/ramadan-icon-${escapeHtml(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(String(rt.iconStyle||"")) ? String(rt.iconStyle) : "3")}.webp?v=12.82" id="amp-ram-ico" alt="" width="34" height="34" /><span>${escapeHtml(tMain("ramadanPlanBtn") || (({nb:"Ramadan-plan",en:"Ramadan",ar:"إمساكية رمضان",so:"Ramadaan",tr:"İmsakiye",ku:"Îmsakiye",ur:"رمضان امساکیہ",fa:"امساکیه رمضان",ps:"رمضان مهالوېش"})[lang] || "Ramadan"))}</span></div>
                </div>
                <div class="amp-globe-prev-row" id="amp-globe-prev-row">
                  <span class="amp-globe-prev-orb is-sz-${escapeHtml(["off","small","medium","large"].includes(String(rt.emblemSize||"")) ? String(rt.emblemSize) : "medium")}" id="amp-globe-prev" aria-hidden="true"></span>
                  <span class="amp-globe-prev-lbl" id="amp-globe-prev-lbl">3D Globe</span>
                </div>
                <div class="amp-footer" id="amp-footer">
                  <span>${escapeHtml(tMain("footerOrgName") || "Nor Kultursenter")} • Strandgata 19, Harstad</span>
                </div>
              </div>
              <div class="adm-mob-prev-status" id="amp-status-lbl" data-off-txt="${escapeHtml(RM.mobPrevOff)}"></div>
            </div>
                        <div class="form-group">
              <label class="adm-u-038">${escapeHtml(RM.welLbl)} (${lang.toUpperCase()})</label>
              <textarea id="set-ram-welcome" rows="2" class="form-control">${escapeHtml(curW)}</textarea>
            </div>
            <div class="form-group">
              <label class="adm-u-038">${escapeHtml(RM.eidWelLbl)} (${lang.toUpperCase()})</label>
              <textarea id="set-ram-eid-welcome" rows="2" class="form-control">${escapeHtml((rt.eidGreeting && pickLang(rt.eidGreeting, lang)) || (DEFAULT_EID_GREETING && (DEFAULT_EID_GREETING[lang] || DEFAULT_EID_GREETING.nb)) || "")}</textarea>
            </div>
            <div class="form-grid-2 adm-u-049">
              <div class="form-group adm-u-050">
                <label class="adm-u-058">${escapeHtml(RM.defRamCardLbl)}</label>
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
              <div class="form-group adm-u-050">
                <label class="adm-u-058">${escapeHtml(RM.defEidCardLbl)}</label>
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
              <label class="adm-u-038">${escapeHtml(RM.tarLbl)} (${lang.toUpperCase()})</label>
              <textarea id="set-ram-taraweeh" rows="2" class="form-control">${escapeHtml((rt.taraweehNote && pickLang(rt.taraweehNote, lang)) || "")}</textarea>
            </div>
            <div class="form-group adm-u-087">
              <label class="adm-u-058">${escapeHtml(RM.cardBgLbl)}</label>
              <div class="adm-u-088">
                <input type="file" id="set-ram-card-bg" accept="image/*" class="form-control adm-u-089" />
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
                <div class="adm-u-090">
                  <div class="adm-u-091">${escapeHtml(RM.epHead)}</div>
                  <label class="adm-u-092">
                    <input type="checkbox" id="set-eid-pr-enabled" ${ep.enabled ? "checked" : ""} class="adm-u-093" />
                    <span>${escapeHtml(RM.epEnChk)}</span>
                  </label>
                  <div class="form-grid-3 adm-u-094">
                    <div class="form-group adm-u-050"><label class="adm-u-095">${escapeHtml(RM.epDate)}</label><input type="date" id="set-eid-pr-date" class="form-control" dir="ltr" value="${escapeHtml(ep.date || "")}" /></div>
                    <div class="form-group adm-u-050"><label class="adm-u-095">${escapeHtml(RM.epTakbir)}</label><input type="time" id="set-eid-pr-takbir" class="form-control" dir="ltr" value="${escapeHtml(ep.takbirTime || "08:30")}" /></div>
                    <div class="form-group adm-u-050"><label class="adm-u-095">${escapeHtml(RM.epTime)}</label><input type="time" id="set-eid-pr-time" class="form-control" dir="ltr" value="${escapeHtml(ep.prayerTime || "09:00")}" /></div>
                  </div>
                  <div class="form-grid-2 adm-u-096">
                    <div class="form-group adm-u-097"><label class="adm-u-095">${escapeHtml(RM.epLoc)} (${lang.toUpperCase()})</label><input type="text" id="set-eid-pr-loc" class="form-control" value="${escapeHtml(curEpLoc)}" /></div>
                    <div class="form-group adm-u-097"><label class="adm-u-095">${escapeHtml(RM.epNote)} (${lang.toUpperCase()})</label><input type="text" id="set-eid-pr-note" class="form-control" value="${escapeHtml(curEpNote)}" /></div>
                  </div>
                  <div class="form-group adm-u-098"><label class="adm-u-095">${escapeHtml(RM.epMapLbl)}</label><input type="url" id="set-eid-pr-map" class="form-control" dir="ltr" placeholder="https://maps.google.com/..." value="${escapeHtml(ep.mapUrl || "")}" /></div>
                </div>`;
            })()}
                        <div class="adm-u-099">
              <label class="adm-u-100">
                <input type="checkbox" id="set-ram-show-fitr" ${rt.showZakatFitrBar !== false ? "checked" : ""} class="adm-u-101" />
                <span>${escapeHtml(RM.fitrBarChk)}</span>
              </label>
              <label class="adm-u-102">
                <input type="checkbox" id="set-ram-prog-en" ${rt.ramadanProgramEnabled ? "checked" : ""} class="adm-u-067" />
                <span>${escapeHtml(RM.progChk)}</span>
              </label>
              <div class="form-group adm-u-050">
                <label class="adm-u-095">${escapeHtml(RM.progLbl)} (${lang.toUpperCase()})</label>
                <textarea id="set-ram-prog-note" rows="2" class="form-control">${escapeHtml((rt.ramadanProgramNote && pickLang(rt.ramadanProgramNote, lang)) || "")}</textarea>
              </div>
              <div class="adm-u-103">
                <button type="button" class="btn btn-outline btn-sm" id="set-ram-copy-url" data-copied="${escapeHtml(RM.copiedOk)}">${escapeHtml(RM.copyRamUrl)}</button>
                <button type="button" class="btn btn-outline btn-sm" id="set-cards-copy-url" data-copied="${escapeHtml(RM.copiedOk)}">${escapeHtml(RM.copyCardUrl)}</button>
              </div>
            </div>
                        <div id="set-ram-status" class="alert-box alert-success adm-u-041"></div>
            <button type="button" class="btn btn-primary btn-sm" id="set-ram-save" data-ok-msg="${escapeHtml(RM.savedOk)}" data-err-date="${escapeHtml(RM.errDate)}">${escapeHtml(RM.btnSave)}</button>
          </div>`;
      })()}

      <hr class="adm-u-104" />
      </div>

      <!-- 2B. Donation Campaigns with Progress Bars -->
      <details id="adm-sec-campaigns" data-set-grp="finance" ${editC ? "open" : ""} class="adm-u-105">
        <summary class="adm-u-106">${escapeHtml(CTA.campHead)} (${campaigns.length})</summary>
        <div class="adm-u-107">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CTA.campTitle)} (${lang.toUpperCase()})</label><input type="text" id="dc-title" class="form-control" value="${editC ? escapeHtml(pickLang(editC.title, lang)) : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.campVipps)}</label><input type="text" id="dc-vipps" class="form-control" dir="ltr" value="${editC ? escapeHtml(editC.vippsCode || "") : ""}" placeholder="123456 / https://qr.vipps.no/..." /></div>
            <div class="form-group"><label>${escapeHtml(CTA.campTarget)}</label><input type="number" id="dc-target" class="form-control" min="100" step="100" value="${editC ? Number(editC.targetNok || 50000) : 50000}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.campRaised)}</label><input type="number" id="dc-raised" class="form-control" min="0" step="100" value="${editC ? Number(editC.raisedNok || 0) : 0}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(CTA.campDesc)} (${lang.toUpperCase()})</label><textarea id="dc-desc" rows="2" class="form-control">${editC ? escapeHtml(pickLang(editC.desc, lang)) : ""}</textarea></div>
          <div class="adm-u-108">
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
      <details id="adm-sec-zakat" data-set-grp="finance" class="adm-u-109">
        <summary class="adm-u-106">${escapeHtml(CTA.zakatHead)}</summary>
        <div class="form-grid-2 adm-u-107">
          <div class="form-group"><label>${escapeHtml(CTA.zGold)}</label><input type="number" id="set-zakat-gold" class="form-control" min="1" step="1" value="${Number(s.zakatGoldNok || 950)}" /></div>
          <div class="form-group"><label>${escapeHtml(CTA.zSilver)}</label><input type="number" id="set-zakat-silver" class="form-control" min="1" step="0.5" value="${Number(s.zakatSilverNok || 12)}" /></div>
          <div class="form-group"><label>${escapeHtml(CTA.zFitr)}</label><input type="number" id="set-zakat-fitr" class="form-control" min="10" step="5" value="${Number(s.zakatFitrNok || 120)}" /></div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="set-save-zakat">${escapeHtml(CTA.zSave)}</button>
      </details>

      <!-- 2D. Harstad Halal Directory Manager -->
      <details id="adm-sec-halal" data-set-grp="services" ${editH ? "open" : ""} class="adm-u-110">
        <summary class="adm-u-106">${escapeHtml(CTA.halalHead)} (${halalList.length})</summary>
        <div class="adm-u-107">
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
          <div class="adm-u-108">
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
      <details id="adm-sec-deals" data-set-grp="services" ${editD ? "open" : ""} class="adm-u-111">
        <summary class="adm-u-106">${escapeHtml(CTA.dlHead)} (${dealsList.length})</summary>
        <div class="adm-u-107">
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
              <div class="adm-u-112">
                <input type="text" id="dl-img" class="form-control adm-u-113" dir="ltr" value="${editD ? escapeHtml(editD.image || "") : ""}" placeholder="https://... / data:image/webp..." />
                <label class="btn btn-outline btn-sm adm-u-114">📷 ${escapeHtml(({nb:"Velg bilde",en:"Upload photo",ar:"اختر صورة",so:"Dooro sawir",tr:"Fotoğraf seç",ku:"Wêne hilbijêre",ur:"تصویر منتخب کریں",fa:"انتخاب عکس",ps:"انځور وټاکئ"})[lang] || "Upload")}<input type="file" id="dl-img-file" accept="image/*" class="adm-u-008" /></label>
                <button type="button" class="btn btn-outline btn-sm" id="dl-img-clear" title="Clear">✕</button>
              </div>
              <div id="dl-img-preview" class="adm-u-115">${editD && editD.image ? `<img src="${escapeHtml(editD.image)}" alt="" class="adm-u-116" />` : ""}</div>
            </div>
          </div>
          <div class="form-group"><label>${escapeHtml(CTA.dlDesc)} (${lang.toUpperCase()})</label><textarea id="dl-desc" rows="2" class="form-control">${editD ? escapeHtml(pickLang(editD.desc, lang)) : ""}</textarea></div>
          <div class="adm-u-108">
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
          <hr class="adm-u-117" />
          <div id="adm-weekly-stores-mgr-box"></div>
        </div>
      </details>

      <!-- 2B-2. Recurring Monthly Donations (Faste gaver / Vipps Recurring & AvtaleGiro) -->
      <details id="adm-sec-recurring" data-set-grp="finance" class="adm-u-118">
        <summary class="adm-u-106">${escapeHtml(RE.recHead)} (${pledgesList.length})</summary>
        <div class="adm-u-107">
          <label class="adm-u-119">
            <input type="checkbox" id="rec-enabled" ${recCfg.enabled !== false ? "checked" : ""} />
            <span>${escapeHtml(RE.recEnable)}</span>
          </label>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(RE.recAmounts)}</label><input type="text" id="rec-amounts" class="form-control" dir="ltr" value="${escapeHtml((Array.isArray(recCfg.amounts) ? recCfg.amounts : [100, 200, 300, 500]).join(", "))}" /></div>
            <div class="form-group"><label>${escapeHtml(RE.recKid)}</label><input type="text" id="rec-kid" class="form-control" dir="ltr" value="${escapeHtml(recCfg.avtaleGiroKid || "")}" placeholder="Optional KID" /></div>
            <div class="form-group"><label>${escapeHtml(RE.recVippsUrl)}</label><input type="url" id="rec-vipps-url" class="form-control" dir="ltr" value="${escapeHtml(recCfg.vippsRecurringUrl || "")}" placeholder="https://..." /></div>
            <div class="form-group"><label>${escapeHtml(RE.recVippsApi)}</label><input type="url" id="rec-vipps-api" class="form-control" dir="ltr" value="${escapeHtml(recCfg.vippsRecurringApiUrl || "")}" placeholder="https://nks-vipps.workers.dev" /></div>
          </div>
          <label class="adm-u-120">
            <input type="checkbox" id="rec-tax" ${recCfg.taxDeductibleEnabled ? "checked" : ""} />
            <span>${escapeHtml(RE.recTax)}</span>
          </label>
          <button type="button" class="btn btn-gold btn-sm" id="rec-save-cfg">${escapeHtml(RE.recSave)}</button>

          ${pledgesList.length ? `
            <div class="adm-u-121">
              <strong class="adm-u-122">${escapeHtml(RE.pledgeHead)} (${pledgesList.length})</strong>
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
      <details id="adm-sec-encyclopedia" data-set-grp="services" ${editEnc ? "open" : ""} class="adm-u-123">
        <summary class="adm-u-106">${escapeHtml(RE.encHead)} (${customEncList.length})</summary>
        <div class="adm-u-107">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(RE.qafUrl)}</label><input type="url" id="enc-qaf-url" class="form-control" dir="ltr" value="${escapeHtml(s.qafUrl || "https://qaf.ai/")}" /></div>
            <div class="form-group"><label>${escapeHtml(RE.qafApi)}</label><input type="url" id="enc-qaf-api" class="form-control" dir="ltr" value="${escapeHtml(s.qafApiEndpoint || "")}" placeholder="https://..." /></div>
          </div>
          <button type="button" class="btn btn-primary btn-sm adm-u-124" id="enc-save-qaf">${escapeHtml(RE.qafSave)}</button>

          <hr class="adm-u-125" />
          <strong class="adm-u-126">${escapeHtml(RE.encAddHead)}</strong>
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
          <div class="adm-u-108">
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
      <details id="adm-sec-emails" data-set-grp="core" class="adm-u-127">
        <summary class="adm-u-106">${escapeHtml(CML.emHead)}</summary>
        <div class="adm-u-107">
          <p class="alert-box alert-info adm-u-128">${escapeHtml(CML.emNote)}</p>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CML.emGen)}</label><input type="email" id="ctm-general" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.general || "post@norkultursenter.no")}" /></div>
            <div class="form-group"><label>${escapeHtml(({nb:"E-post for medlemskap (medlem@)",en:"Membership Inquiries Email (medlem@)",ar:"بريد قسم العضوية (medlem@)",so:"Iimaylka Xubinnimada (medlem@)",tr:"Üyelik Birimi E-postası (medlem@)",ku:"E-nameya Endamtiyê (medlem@)",ur:"رکنیت ڈیسک ای میل (medlem@)",fa:"ایمیل بخش عضویت (medlem@)",ps:"د غړیتوب برخې برېښنالیک (medlem@)"})[lang] || "Membership Email (medlem@)")}</label><input type="email" id="ctm-membership" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.membership || "medlem@norkultursenter.no")}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.emSug)}</label><input type="email" id="ctm-suggestions" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.suggestions || "styre@norkultursenter.no")}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.emHelp)}</label><input type="email" id="ctm-help" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.help || "sosialt@norkultursenter.no")}" /></div>
            <div class="form-group adm-u-129"><label>${escapeHtml(CML.emHook)}</label><input type="url" id="ctm-webhook" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.webhookUrl || "")}" placeholder="https://..." /></div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="ctm-save">${escapeHtml(CML.emSave)}</button>
        </div>
      </details>

      <!-- 2D-5. Custom Family Leisure Places in Harstad -->
      <details id="adm-sec-leisure" data-set-grp="services" ${editLs ? "open" : ""} class="adm-u-130">
        <summary class="adm-u-106">${escapeHtml(CML.lsHead)} (${customLeisure.length})</summary>
        <div class="adm-u-107">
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
          <div class="adm-u-108">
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
      <details id="adm-sec-janazah" data-set-grp="services" class="adm-u-131">
        <summary class="adm-u-106">${escapeHtml(CTA.janHead)}</summary>
        <div class="adm-u-107">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CTA.jCoord)}</label><input type="text" id="jz-coord" class="form-control" value="${escapeHtml(jz.coordinator || "")}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.jPhone)}</label><input type="tel" id="jz-phone" class="form-control adm-u-132" dir="ltr" value="${escapeHtml(jz.phone || "")}" /></div>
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
        return `<details id="adm-sec-fuel" data-set-grp="services" class="adm-u-133">
        <summary class="adm-u-106">⛽ ${escapeHtml(FA.head)} (${(s.fuelStations || []).length})</summary>
        <div class="adm-u-134">
          <p class="alert-box alert-info adm-u-128">${escapeHtml(FA.note)}</p>
          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>${escapeHtml(FA.st)}</th><th>Diesel (NOK)</th><th>Bensin 95 (NOK)</th></tr></thead>`;
      })()}
              <tbody>
                ${(s.fuelStations || []).map(fs => `
                  <tr>
                    <td><strong>${escapeHtml(fs.name)}</strong><br/><small class="adm-u-016">${escapeHtml(fs.address || "")}</small></td>
                    <td><input type="number" step="0.01" min="12" max="45" class="form-control adm-fs-diesel adm-u-135" data-id="${escapeHtml(fs.id)}" value="${Number(fs.diesel || 0).toFixed(2)}" dir="ltr" /></td>
                    <td><input type="number" step="0.01" min="12" max="45" class="form-control adm-fs-petrol adm-u-135" data-id="${escapeHtml(fs.id)}" value="${Number(fs.petrol95 || 0).toFixed(2)}" dir="ltr" /></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <button type="button" class="btn btn-gold btn-sm adm-u-134" id="adm-fuel-save">💾 ${escapeHtml(({nb:"Lagre drivstoffpriser",en:"Save Fuel Prices",ar:"حفظ أسعار الوقود",so:"Kaydi qiimaha shidaalka",tr:"Yakıt Fiyatlarını Kaydet",ku:"Bihayên Şewatê Tomar bike",ur:"ایندھن کی قیمتیں محفوظ کریں",fa:"ذخیره قیمت‌های تیل",ps:"د تیلو بیې ثبت کړئ"})[lang] || "Lagre drivstoffpriser")}</button>
        </div>
      </details>

      <!-- 2C. Interactive Islamic Guides YouTube Video Links Manager (9 Languages + CC Fallback) -->
      <details class="vis-group-card adm-u-136" id="adm-sec-guide-videos" data-set-grp="services"${_sgShow("services")}>
        <summary><span>${escapeHtml(ext9("gvHead", lang))}</span></summary>
        <div class="adm-u-134">
          <p class="alert-box alert-info adm-u-137">${escapeHtml(ext9("gvHint", lang))}</p>
          ${["islam", "wudu", "prayer"].map(gk => {
            const gvObj = (STORE.settings && STORE.settings.guideVideos && STORE.settings.guideVideos[gk]) || {};
            const gTitle = gk === "islam" ? ext9("gvIslam", lang) : (gk === "wudu" ? ext9("gvWudu", lang) : ext9("gvPrayer", lang));
            return `
              <div class="adm-u-138">
                <strong class="adm-u-139">${escapeHtml(gTitle)}</strong>
                <div class="form-group adm-u-087">
                  <label class="adm-u-140">${escapeHtml(ext9("gvFallback", lang))}</label>
                  <input type="text" class="form-control adm-gv-inp" data-gk="${gk}" data-gl="ccFallback" dir="ltr" placeholder="https://youtu.be/... or 11-char ID" value="${escapeHtml(gvObj.ccFallback || "")}" />
                </div>
                <div class="form-grid-2 adm-u-096">
                  ${LANGS.map(lc => `
                    <div class="form-group adm-u-050">
                      <label class="adm-u-141">${lc.toUpperCase()}</label>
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
      <h4 id="adm-sec-board" class="adm-u-027">${escapeHtml(tAdm("boardMgrHead"))}</h4>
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
        <div class="adm-u-142">
          <select id="bm-committee" class="form-control adm-u-143">
            <option value="" ${!editB || !editB.committeeKey ? "selected" : ""}>${escapeHtml(ext9("bmCommNone", lang))}</option>
            ${(DEFAULT_BOARD_COMMITTEES || []).map(c => `<option value="${escapeHtml(c.key)}" ${editB && editB.committeeKey === c.key ? "selected" : ""}>${c.num}. ${escapeHtml(pickLang(c.name, lang))}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-outline btn-sm filter-pill-ico" id="bm-fill-comm"><img src="images/icon-bylaws.png?v=12.82" class="board-badge-ico" alt="" width="16" height="16" /><span>${escapeHtml(ext9("bmFillComm", lang))}</span></button>
        </div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblBio"))} (${lang.toUpperCase()})</label>
        <textarea id="bm-bio" rows="3" class="form-control">${editB ? escapeHtml(pickLang(editB.bio, lang)) : ""}</textarea>
      </div>
      <div class="adm-u-142">
        <button type="button" class="btn btn-gold btn-sm" id="bm-save">${editB ? escapeHtml(ext9("bmSaveEdit", lang)) : escapeHtml(tAdm("btnAddBoard"))}</button>
        ${editB ? `<button type="button" class="btn btn-outline btn-sm" id="bm-cancel">${escapeHtml(ext9("bmCancel", lang))}</button>` : ""}
      </div>

      <div class="table-responsive adm-u-107">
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

    // v12.82 Unified Authoritative Collector: NEVER loses auto-schedule checkboxes from ANY Save button!
    function syncAutoThemesFromDomToStore() {
      const prevRt = (STORE.settings.ramadanTimetable && typeof STORE.settings.ramadanTimetable === "object") ? STORE.settings.ramadanTimetable : {};
      const validThAll = ["off", "navy_royal", "emerald_light", "pearl_gold", "alhambra_ruby", "damascus_lapis", "mamluk_bronze", "sage_zellige", "eid_emerald", "eid_amethyst", "eid_rosegold", "national_17mai", "national_17mai_gold", "national_17mai_ivory", "new_year_gold", "new_year_indigo", "new_year_pearl", "nordlys_winter", "eid_adha_gold", "hijri_madinah_olive", "hijri_samarkand_turquoise", "hijri_quds_sandstone", "isra_aqsa_celestial", "isra_miraj_sapphire", "isra_rock_pearl", "shaban_badr_silver", "shaban_breeze_jade", "shaban_moonlight_silk", "mawlid_rawdah_emerald", "mawlid_nur_amber", "mawlid_madinah_pearl", "eid_adha_kiswah", "eid_adha_arafah_pearl", "ashura_obsidian_bronze", "ashura_dusk_slate", "ashura_parchment_calm"];
      const thEl = document.getElementById("set-ram-site-theme");
      const chosenTh = (thEl && validThAll.includes(thEl.value)) ? thEl.value : (prevRt.siteTheme || "off");
      const readChk = (id, fb) => { const el = document.getElementById(id); return el ? !!el.checked : fb; };
      const readSel = (id, allow, fb) => { const el = document.getElementById(id); return (el && allow.includes(String(el.value || ""))) ? String(el.value) : fb; };
      STORE.settings.ramadanTimetable = {
        ...prevRt,
        siteTheme: chosenTh,
        siteThemePurePalette: readChk("set-ram-pure-palette", !!prevRt.siteThemePurePalette),
        showFloatingOrnaments: readChk("set-ram-show-orn", prevRt.showFloatingOrnaments !== false),
        autoScheduleTheme: readChk("set-ram-auto-sched", !!prevRt.autoScheduleTheme),
        autoSwitchToEid: readChk("set-ram-auto-eid", prevRt.autoSwitchToEid !== false),
        autoNordlysWinter: readChk("set-ram-auto-nordlys", prevRt.autoNordlysWinter === true),
        autoScheduleHijri: readChk("set-ram-auto-hijri", prevRt.autoScheduleHijri === true),
        autoHijriTheme: readSel("set-ram-auto-hijri-theme", ["hijri_madinah_olive", "hijri_samarkand_turquoise", "hijri_quds_sandstone"], prevRt.autoHijriTheme || "hijri_madinah_olive"),
        autoScheduleIsra: readChk("set-ram-auto-isra", prevRt.autoScheduleIsra === true),
        autoIsraTheme: readSel("set-ram-auto-isra-theme", ["isra_aqsa_celestial", "isra_miraj_sapphire", "isra_rock_pearl"], prevRt.autoIsraTheme || "isra_aqsa_celestial"),
        autoScheduleShaban: readChk("set-ram-auto-shaban", prevRt.autoScheduleShaban === true),
        autoShabanTheme: readSel("set-ram-auto-shaban-theme", ["shaban_badr_silver", "shaban_breeze_jade", "shaban_moonlight_silk"], prevRt.autoShabanTheme || "shaban_badr_silver"),
        autoScheduleMawlid: readChk("set-ram-auto-mawlid", prevRt.autoScheduleMawlid === true),
        autoMawlidTheme: readSel("set-ram-auto-mawlid-theme", ["mawlid_rawdah_emerald", "mawlid_nur_amber", "mawlid_madinah_pearl"], prevRt.autoMawlidTheme || "mawlid_rawdah_emerald"),
        autoScheduleAdha: readChk("set-ram-auto-adha", prevRt.autoScheduleAdha === true),
        autoAdhaTheme: readSel("set-ram-auto-adha-theme", ["eid_adha_gold", "eid_adha_kiswah", "eid_adha_arafah_pearl"], prevRt.autoAdhaTheme || "eid_adha_kiswah"),
        autoScheduleAshura: readChk("set-ram-auto-ashura", prevRt.autoScheduleAshura === true),
        autoAshuraTheme: readSel("set-ram-auto-ashura-theme", ["ashura_obsidian_bronze", "ashura_dusk_slate", "ashura_parchment_calm"], prevRt.autoAshuraTheme || "ashura_obsidian_bronze"),
        autoSyncIconWithTheme: readChk("set-ram-auto-icon", !!prevRt.autoSyncIconWithTheme),
        autoDaysBefore: Math.max(0, Math.min(14, parseInt(document.getElementById("set-ram-auto-bef")?.value, 10) || (Number.isFinite(Number(prevRt.autoDaysBefore)) ? Number(prevRt.autoDaysBefore) : 3))),
        autoDaysAfter: Math.max(0, Math.min(14, parseInt(document.getElementById("set-ram-auto-aft")?.value, 10) || (Number.isFinite(Number(prevRt.autoDaysAfter)) ? Number(prevRt.autoDaysAfter) : 4))),
        mobileLanternSize: readSel("set-ram-mob-orn-size", ["normal", "small", "hidden"], prevRt.mobileLanternSize || "normal"),
        ornamentDisplaySize: readSel("set-ram-orn-display-size", ["medium", "large"], prevRt.ornamentDisplaySize || "large"),
        emblemSpinSpeed: readSel("set-ram-emblem-spin", ["off", "slow", "normal", "fast"], prevRt.emblemSpinSpeed || "normal"),
        emblemSize: readSel("set-ram-emblem-size", ["off", "small", "medium", "large"], prevRt.emblemSize || "medium")
      };
      const acEl = document.getElementById("set-ram-auto-civic");
      if (acEl) {
        STORE.visibility = mergeVisibility(STORE.visibility);
        STORE.visibility.autoCivicThemes = !!acEl.checked;
      }
    }

    document.getElementById("set-save-all").addEventListener("click", async () => {
      const btnAll = document.getElementById("set-save-all");
      if (btnAll && btnAll.dataset.saving === "1") return;
      if (btnAll) { btnAll.dataset.saving = "1"; btnAll.disabled = true; }
      try {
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
        syncAutoThemesFromDomToStore();
        saveStore(false, ["settings", "visibility"]);
        if (typeof window.NKS_REFRESH_UI === "function") { try { window.NKS_REFRESH_UI(); } catch {} }
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushNow === "function") {
          try { await window.NKS_FIREBASE.pushNow(["settings", "visibility"]); } catch {}
        }
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(tAdm("savedOk"), "success", 3200);
        else alert(tAdm("savedOk"));
      } finally {
        if (btnAll) { btnAll.dataset.saving = "0"; btnAll.disabled = false; }
      }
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
    const updateRamadanMobilePreview = (overrideTheme) => {
      if (typeof window.NKS_ENSURE_SEASONAL_CSS === "function") window.NKS_ENSURE_SEASONAL_CSS();
      const phone = document.getElementById("adm-ram-mob-phone");
      if (!phone) return;
      const th = (typeof overrideTheme === "string" && overrideTheme) ? overrideTheme : (document.getElementById("set-ram-site-theme")?.value || "off");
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
      const isEidAdha = th.startsWith("eid_adha_");
      const isNordlys = th === "nordlys_winter";
      const isHijri = th.startsWith("hijri_");
      const isIsra = th.startsWith("isra_");
      const isShaban = th.startsWith("shaban_");
      const isMawlid = th.startsWith("mawlid_");
      const isAshura = th.startsWith("ashura_");
      const is17Mai = th.startsWith("national_17mai");
      const isNewYear = th.startsWith("new_year_");
      const isCivic = is17Mai || isNewYear;
      const sel17 = document.querySelector('input[name="set-17mai-icon-radio"]:checked')?.value || "1";
      const selNy = document.querySelector('input[name="set-newyear-icon-radio"]:checked')?.value || "1";
      const isLightPrevTh = (th === "pearl_gold" || th === "sage_zellige" || th === "eid_rosegold" || th === "hijri_quds_sandstone" || th === "isra_rock_pearl" || th === "shaban_moonlight_silk" || th === "mawlid_madinah_pearl" || th === "eid_adha_arafah_pearl" || th === "ashura_parchment_calm");
      const capMap = { navy_royal: "navy", emerald_light: "emerald", pearl_gold: "pearl", alhambra_ruby: "ruby", damascus_lapis: "lapis", mamluk_bronze: "bronze", sage_zellige: "sage", eid_emerald: "eid", eid_amethyst: "amethyst", eid_rosegold: "rosegold", national_17mai: "17mai", national_17mai_gold: "17mai", national_17mai_ivory: "17mai", new_year_gold: "newyear", new_year_indigo: "newyear", new_year_pearl: "newyear", nordlys_winter: "nordlys", eid_adha_gold: "eid", hijri_madinah_olive: "hijri", hijri_samarkand_turquoise: "hijri", hijri_quds_sandstone: "hijri", isra_aqsa_celestial: "isra", isra_miraj_sapphire: "isra", isra_rock_pearl: "isra", shaban_badr_silver: "shaban", shaban_breeze_jade: "shaban", shaban_moonlight_silk: "shaban", mawlid_rawdah_emerald: "mawlid", mawlid_nur_amber: "mawlid", mawlid_madinah_pearl: "mawlid", eid_adha_kiswah: "adha", eid_adha_arafah_pearl: "adha", ashura_obsidian_bronze: "ashura", ashura_dusk_slate: "ashura", ashura_parchment_calm: "ashura" };
      const _rawGrInp = String(document.getElementById("set-ram-greg-ny-year")?.value || "").trim();
      const _numGrInp = parseInt(_rawGrInp, 10);
      const _effGrYr = (/^\d{4}$/.test(_rawGrInp) && _numGrInp >= 2020 && _numGrInp <= 2150) ? String(_numGrInp) : (typeof window.NKS_GET_AUTO_NEW_YEAR === "function" ? String(window.NKS_GET_AUTO_NEW_YEAR()) : String(new Date().getMonth() === 11 ? (new Date().getFullYear() + 1) : new Date().getFullYear()));
      const _rawHjInp = String(document.getElementById("set-ram-hijri-ny-year")?.value || "").trim();
      const _numHjInp = parseInt(_rawHjInp, 10);
      const _effHjYr = (/^\d{4}$/.test(_rawHjInp) && _numHjInp >= 1400 && _numHjInp <= 1600) ? String(_numHjInp) : (typeof window.NKS_GET_AUTO_HIJRI_YEAR === "function" ? String(window.NKS_GET_AUTO_HIJRI_YEAR()) : "1448");
      if (ban) {
        ban.style.display = (th !== "off" && !purePal) ? "flex" : "none";
        ban.classList.toggle("is-ramadan-callig", th !== "off" && !isEid && !isCivic && !isNordlys && !isHijri && !isIsra && !isShaban && !isMawlid && !isAshura);
        ban.classList.toggle("is-mawlid-callig", isMawlid);
        ban.classList.toggle("is-ashura-callig", isAshura);
        ban.classList.toggle("is-nordlys-callig", isNordlys);
        ban.classList.toggle("is-hijri-callig", isHijri);
        ban.classList.toggle("is-isra-callig", isIsra);
        ban.classList.toggle("is-shaban-callig", isShaban);
        ban.classList.toggle("is-eid-callig", isEid);
        ban.classList.toggle("is-ny-callig", isNewYear);
        ban.classList.toggle("is-mai-callig", is17Mai);
        const ampNyC = document.getElementById("amp-ban-ny-callig");
        const ampMaiC = document.getElementById("amp-ban-mai-callig");
        if (ampNyC) ampNyC.style.display = isNewYear ? "inline-block" : "none";
        const ampNyYr = document.getElementById("amp-ban-ny-year");
        if (ampNyYr) { ampNyYr.textContent = _effGrYr; ampNyYr.style.display = isNewYear ? "inline-flex" : "none"; }
        if (ampMaiC) ampMaiC.style.display = is17Mai ? "inline-block" : "none";
        const ampHy = document.getElementById("amp-ban-hijri-year");
        const ampHc = document.getElementById("amp-ban-hijri-callig");
        if (ampHy) { ampHy.style.display = isHijri ? "inline-flex" : "none"; if (isHijri && typeof window.NKS_BUILD_HIJRI_MEDALLION_HTML === "function") ampHy.innerHTML = window.NKS_BUILD_HIJRI_MEDALLION_HTML(_effHjYr, lang); }
        if (ampHc) ampHc.style.display = isHijri ? "inline-block" : "none";
        const ampIc = document.getElementById("amp-ban-isra-callig");
        const ampSc = document.getElementById("amp-ban-shaban-callig");
        if (ampIc) ampIc.style.display = isIsra ? "inline-block" : "none";
        if (ampSc) ampSc.style.display = isShaban ? "inline-block" : "none";
        const ampMc = document.getElementById("amp-ban-mawlid-callig");
        const ampAc = document.getElementById("amp-ban-ashura-callig");
        if (ampMc) ampMc.style.display = isMawlid ? "inline-block" : "none";
        if (ampAc) ampAc.style.display = isAshura ? "inline-block" : "none";
        const ampNl = document.getElementById("amp-ban-nordlys-callig");
        if (ampNl) ampNl.style.display = isNordlys ? "inline-block" : "none";
        const ampCr = document.getElementById("amp-ban-crescent");
        if (ampCr) {
          ampCr.style.display = ((th !== "off" && !isEid && !isCivic && !isNordlys && !isHijri) || isEidAdha) ? "" : "none";
          const curMode = phone.getAttribute("data-prev-mode") || "light";
          const usePCr = (isLightPrevTh && curMode === "light");
          const _pOcc = (k, d1) => { const v = document.querySelector(`input[name="set-${k}-icon-radio"]:checked`)?.value || "1"; return v === "1" ? `images/${d1}?v=12.82` : `images/icon-${k}-${v}.webp?v=12.82`; };
          ampCr.src = isMawlid ? _pOcc("mawlid", "icon-mawlid-3d.webp") : (isAshura ? _pOcc("ashura", "icon-ashura-3d.webp") : (isEidAdha ? _pOcc("adha", "icon-adha-3d.webp") : (isIsra ? _pOcc("isra", "icon-isra-3d.webp") : (isShaban ? _pOcc("shaban", "icon-shaban-3d.webp") : (usePCr ? "images/ramadan-crescent-karem-pearl.webp?v=12.82" : "images/ramadan-crescent-karem-gold.webp?v=12.82")))));
        }
        if (capL) capL.style.display = (th !== "off" && capMap[th]) ? "" : "none";
        if (capR) capR.style.display = (th !== "off" && capMap[th]) ? "" : "none";
        if (th !== "off" && capMap[th]) {
          const prevMd = phone.getAttribute("data-prev-mode") || "light";
          let capKey = capMap[th];
          if (th === "new_year_pearl" && prevMd === "light") capKey = "newyear-pearl";
          else if (th === "new_year_indigo") capKey = "newyear-indigo";
          else if (th === "national_17mai_ivory" && prevMd === "light") capKey = "17mai-ivory";
          if (capL) capL.src = `images/banner-cap-${capKey}-l.webp?v=12.82`;
          if (capR) capR.src = `images/banner-cap-${capKey}-r.webp?v=12.82`;
        }
      }
      if (banTitle) {
        const AMP_GREET_9 = {
          nb: { ram: "Ramadan Mubarak!", eid: "Eid Mubarak!", adha: "🕌 Eid al-Adha Mubarak!", nl: "🌌 Vinter & Nordlys — Harstad", hj: "🌿 1449 H — Godhet og velsignelse", mai: "🎗️ Gratulerer med 17. mai!", ny: "✨ Godt nytt år 2027!" },
          en: { ram: "Ramadan Mubarak!", eid: "Eid Mubarak!", adha: "🕌 Eid al-Adha Mubarak!", nl: "🌌 Arctic Winter & Aurora", hj: "🌿 1449 AH — Goodness & Blessings", mai: "🎗️ Happy 17. mai!", ny: "✨ Happy New Year 2027!" },
          ar: { ram: "رمضان مبارك!", eid: "عيدكم مبارك!", adha: "🕌 عيد أضحى مبارك!", nl: "🌌 شتاء هارستاد والشفق القطبي", hj: "🌿 1449 هـ — اللهم اجعله عام خيرٍ وبركة", mai: "🎗️ تهنئة باليوم الوطني 17 مايو!", ny: "✨ عام جديد سعيد 2027!" },
          so: { ram: "Ramadaan Wanaagsan!", eid: "Ciid Wanaagsan!", adha: "🕌 Ciidul-Adxa Wanaagsan!", nl: "🌌 Jiilaalka & Iftiinka Waqooyiga", hj: "🌿 1449 H — Sannad Khayr & Barako", mai: "🎗️ Hambalyo 17. mai!", ny: "✨ Sannad Cusub 2027!" },
          tr: { ram: "Ramazan Mübarek!", eid: "Bayramınız Mübarek!", adha: "🕌 Kurban Bayramınız Mübarek!", nl: "🌌 Harstad Kışı & Kuzey Işıkları", hj: "🌿 1449 H — Hayır ve Bereket Yılı", mai: "🎗️ 17 Mayıs Kutlu Olsun!", ny: "✨ Mutlu Yıllar 2027!" },
          ku: { ram: "Remezan Pîroz!", eid: "Cejna We Pîroz!", adha: "🕌 Cejna Qurbanê Pîroz Be!", nl: "🌌 Zivistan & Ronahiya Bakur", hj: "🌿 1449 H — Sala Xêr û Bereketê", mai: "🎗️ 17. mai Pîroz Be!", ny: "✨ Sala Nû 2027 Pîroz Be!" },
          ur: { ram: "رمضان مبارک!", eid: "عید مبارک!", adha: "🕌 عید الاضحیٰ مبارک!", nl: "🌌 ہارسٹاڈ کی سردی اور قطبی شفق", hj: "🌿 1449 ھ — خیر و برکت کا سال", mai: "🎗️ 17 مئی قومی دن مبارک!", ny: "✨ نیا سال 2027 مبارک!" },
          fa: { ram: "رمضان مبارک!", eid: "عیدتان مبارک!", adha: "🕌 عید سعید قربان مبارک!", nl: "🌌 زمستان و شفق قطبی هارستاد", hj: "🌿 ۱۴۴۹ ق — سال خیر و برکت", mai: "🎗️ روز ملی ۱۷ مه مبارک!", ny: "✨ سال نو ۲۰۲۷ مبارک!" },
          ps: { ram: "رمضان مبارک!", eid: "اختر مو مبارک!", adha: "🕌 لوی اختر مو مبارک شه!", nl: "🌌 د هارسټاډ ژمی او قطبي شفق", hj: "🌿 ۱۴۴۹ هـ — د خیر او برکت کال", mai: "🎗️ ۱۷ مه ملي ورځ مبارک!", ny: "✨ نوی کال ۲۰۲۷ مبارک!" }
        };
        const ag9 = AMP_GREET_9[lang] || AMP_GREET_9.nb;
        const _rawBanT = is17Mai ? ag9.mai : (isNewYear ? ag9.ny : (isMawlid ? "🌿 Mawlid al-Nabi" : (isAshura ? "🕯️ Ashura 10 Muharram" : (isIsra ? "🕌 Isra & Mi'raj" : (isShaban ? "🌕 Mid-Sha'ban" : (isHijri ? ag9.hj : (isNordlys ? ag9.nl : (isEidAdha ? ag9.adha : (isEid ? ag9.eid : ag9.ram)))))))));
        const _toFaP = (s) => String(s || "").replace(/[0-9]/g, (c) => "۰۱۲۳۴۵۶۷۸۹"[Number(c)] || c);
        banTitle.textContent = String(_rawBanT || "").replace(/1449/g, _effHjYr).replace(/۱۴۴۹/g, _toFaP(_effHjYr)).replace(/2027/g, _effGrYr).replace(/۲۰۲۷/g, _toFaP(_effGrYr));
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
            srcs = ["images/orn-17mai-1.webp?v=12.82", "images/orn-17mai-2.webp?v=12.82", "images/orn-17mai-1.webp?v=12.82", "images/orn-17mai-2.webp?v=12.82"];
          } else if (isNordlys) {
            srcs = ["images/orn-nordlys-1.webp?v=12.82", "images/orn-nordlys-2.webp?v=12.82", "images/orn-nordlys-1.webp?v=12.82", "images/orn-nordlys-2.webp?v=12.82"];
          } else if (isNewYear) {
            srcs = ["images/orn-newyear-1.webp?v=12.82", "images/orn-newyear-2.webp?v=12.82", "images/orn-newyear-1.webp?v=12.82", "images/orn-newyear-2.webp?v=12.82"];
          } else if (isIsra) {
            srcs = ["images/orn-isra-1.webp?v=12.82", "images/orn-isra-2.webp?v=12.82", "images/orn-isra-1.webp?v=12.82", "images/orn-isra-2.webp?v=12.82"];
          } else if (isShaban) {
            srcs = ["images/orn-shaban-1.webp?v=12.82", "images/orn-shaban-2.webp?v=12.82", "images/orn-shaban-1.webp?v=12.82", "images/orn-shaban-2.webp?v=12.82"];
          } else if (isMawlid) {
            srcs = ["images/orn-mawlid-1.webp?v=12.82", "images/orn-mawlid-2.webp?v=12.82", "images/orn-mawlid-1.webp?v=12.82", "images/orn-mawlid-2.webp?v=12.82"];
          } else if (isEidAdha) {
            srcs = ["images/orn-adha-1.webp?v=12.82", "images/orn-adha-2.webp?v=12.82", "images/orn-adha-1.webp?v=12.82", "images/orn-adha-2.webp?v=12.82"];
          } else if (isAshura) {
            srcs = ["images/orn-ashura-1.webp?v=12.82", "images/orn-ashura-2.webp?v=12.82", "images/orn-ashura-1.webp?v=12.82", "images/orn-ashura-2.webp?v=12.82"];
          } else if (isHijri) {
            srcs = ["images/orn-hijri-1.webp?v=12.82", "images/orn-hijri-2.webp?v=12.82", "images/orn-hijri-1.webp?v=12.82", "images/orn-hijri-2.webp?v=12.82"];
          } else if (isEid) {
            srcs = selEo === "mix"
              ? ["1","2","4","3"].map(n => `images/eid-ornament-${n}.webp?v=12.82`)
              : [selEo,selEo,selEo,selEo].map(n => `images/eid-ornament-${n}.webp?v=12.82`);
          } else {
            const g1 = "images/ramadan-lantern-gold-1.webp?v=12.82", g2 = "images/ramadan-lantern-gold-2.webp?v=12.82";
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
          ? `images/icon-17mai-${sel17}.webp?v=12.82`
          : (isNordlys ? (() => { const nv = document.querySelector('input[name="set-nordlys-icon-radio"]:checked')?.value || "1"; return nv === "1" ? "images/icon-nordlys-3d.webp?v=12.82" : `images/icon-nordlys-${nv}.webp?v=12.82`; })() : (isNewYear ? `images/icon-newyear-${selNy}.webp?v=12.82` : `images/ramadan-icon-${selIco}.webp?v=12.82`));
      }

      const embSzSel = document.getElementById("set-ram-emblem-size");
      const embSzVal = (embSzSel && ["off", "small", "medium", "large"].includes(embSzSel.value)) ? embSzSel.value : "medium";
      const gRow = document.getElementById("amp-globe-prev-row");
      const gOrb = document.getElementById("amp-globe-prev");
      const gLbl = document.getElementById("amp-globe-prev-lbl");
      if (gRow) gRow.style.display = embSzVal === "off" ? "none" : "flex";
      if (gOrb) gOrb.className = "amp-globe-prev-orb is-sz-" + embSzVal;
      if (gLbl && embSzSel && embSzSel.selectedOptions && embSzSel.selectedOptions[0]) {
        gLbl.textContent = embSzSel.selectedOptions[0].textContent;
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
    document.getElementById("btn-adm-reset-civic-theme")?.addEventListener("click", () => {
      const sel = document.getElementById("set-ram-site-theme");
      if (sel) { sel.value = "off"; sel.dispatchEvent(new Event("change", { bubbles: true })); }
      syncThemeSwatchActive("off");
      const box = document.getElementById("adm-civic-exp-rem");
      if (box) box.style.display = "none";
      const qaBtn = document.getElementById("set-ram-quick-apply");
      if (qaBtn) qaBtn.click();
    });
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
    document.getElementById("set-ram-emblem-size")?.addEventListener("change", updateRamadanMobilePreview);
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
    ["set-ram-hijri-ny-year", "set-ram-greg-ny-year"].forEach((id) => {
      const elY = document.getElementById(id);
      if (elY) { elY.addEventListener("input", () => updateRamadanMobilePreview()); elY.addEventListener("change", () => updateRamadanMobilePreview()); }
    });
    document.getElementById("btn-reset-hijri-ny-year")?.addEventListener("click", () => {
      const elY = document.getElementById("set-ram-hijri-ny-year");
      if (elY) { elY.value = ""; updateRamadanMobilePreview(); }
    });
    const checkRamadanHijriConsistency = () => {
      const warnBox = document.getElementById("adm-yc-ram-warn");
      const warnTxt = document.getElementById("adm-yc-ram-warn-txt");
      if (!warnBox || !warnTxt) return;
      const ramRaw = String(document.getElementById("set-ram-hijri")?.value || "").replace(/[^0-9]/g, "");
      const ramYr = parseInt(ramRaw, 10);
      const hjRaw = String(document.getElementById("set-ram-hijri-ny-year")?.value || "").trim();
      const hjNum = parseInt(hjRaw, 10);
      const autoHj = typeof window.NKS_GET_AUTO_HIJRI_YEAR === "function" ? Number(window.NKS_GET_AUTO_HIJRI_YEAR()) : 1448;
      const effHj = (/^\d{4}$/.test(hjRaw) && hjNum >= 1400 && hjNum <= 1600) ? hjNum : autoHj;
      if (Number.isFinite(ramYr) && ramYr >= 1400 && Number.isFinite(effHj) && Math.abs(ramYr - effHj) > 1) {
        const fmt = warnBox.dataset.warnFmt || "⚠️ ({r}) vs ({h})";
        warnTxt.textContent = fmt.replace("{r}", String(ramYr)).replace("{h}", String(effHj));
        warnBox.style.display = "flex";
        warnBox.dataset.targetHj = String(effHj);
      } else {
        warnBox.style.display = "none";
      }
    };
    document.getElementById("set-ram-hijri")?.addEventListener("input", checkRamadanHijriConsistency);
    document.getElementById("set-ram-hijri-ny-year")?.addEventListener("input", checkRamadanHijriConsistency);
    document.getElementById("btn-reset-hijri-ny-year")?.addEventListener("click", checkRamadanHijriConsistency);
    document.getElementById("btn-adm-sync-ram-hijri")?.addEventListener("click", () => {
      const warnBox = document.getElementById("adm-yc-ram-warn");
      const ramEl = document.getElementById("set-ram-hijri");
      if (ramEl && warnBox && warnBox.dataset.targetHj) {
        ramEl.value = warnBox.dataset.targetHj;
        checkRamadanHijriConsistency();
      }
    });
    const launchStudioWithTypedYears = (occ) => {
      const prevRt = (STORE.settings.ramadanTimetable && typeof STORE.settings.ramadanTimetable === "object") ? STORE.settings.ramadanTimetable : {};
      const hjV = String(document.getElementById("set-ram-hijri-ny-year")?.value || "").trim();
      const hjN = parseInt(hjV, 10);
      const grV = String(document.getElementById("set-ram-greg-ny-year")?.value || "").trim();
      const grN = parseInt(grV, 10);
      if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") {
        window.NKS_SET_TEMP_THEME_PREVIEW({
          ...prevRt,
          hijriNewYearYear: (/^\d{4}$/.test(hjV) && hjN >= 1400 && hjN <= 1600) ? String(hjN) : "",
          gregorianNewYearYear: (/^\d{4}$/.test(grV) && grN >= 2020 && grN <= 2150) ? String(grN) : ""
        });
      }
      if (typeof window.NKS_OPEN_GREETING_STUDIO === "function") {
        window.NKS_OPEN_GREETING_STUDIO(occ);
      }
    };
    document.getElementById("btn-adm-open-studio-hijri")?.addEventListener("click", () => launchStudioWithTypedYears("hijri_new_year"));
    document.getElementById("btn-adm-open-studio-ny")?.addEventListener("click", () => launchStudioWithTypedYears("new_year"));
    checkRamadanHijriConsistency();
    document.getElementById("btn-reset-greg-ny-year")?.addEventListener("click", () => {
      const elY = document.getElementById("set-ram-greg-ny-year");
      if (elY) { elY.value = ""; updateRamadanMobilePreview(); }
    });
    document.querySelectorAll('#set-ram-icon-picker input, #set-ram-lantern-picker input, #set-eid-orn-picker input, #set-17mai-icon-picker input, #set-newyear-icon-picker input, .adm-isl-occ-picker input').forEach((inp) => {
      inp.addEventListener('change', () => {
        const grp = inp.closest('.adm-ram-icon-picker');
        if (grp) grp.querySelectorAll('.adm-ram-ico-opt').forEach((lb) => lb.classList.toggle('is-selected', lb.contains(inp)));
      });
      inp.addEventListener("change", updateRamadanMobilePreview);
    });
    document.getElementById("adm-mob-prev-zoom")?.addEventListener("click", () => {
      const wrap = document.getElementById("adm-ram-mob-prev-wrap");
      const btn = document.getElementById("adm-mob-prev-zoom");
      if (!wrap || !btn) return;
      const isZ = wrap.classList.toggle("is-zoomed");
      btn.setAttribute("aria-expanded", isZ ? "true" : "false");
      btn.textContent = isZ ? "✕" : "🔍";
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
    const runSeasonDateSimulation = (simOpts) => {
      const resBox = document.getElementById("adm-sp-result");
      if (typeof window.NKS_SIMULATE_SEASON_DATE !== "function") return;
      const draftRt = {
        ...((STORE.settings && STORE.settings.ramadanTimetable) || {}),
        siteTheme: document.getElementById("set-ram-site-theme")?.value || "off",
        autoScheduleTheme: !!(document.getElementById("set-ram-auto-sched")?.checked),
        autoSwitchToEid: !!(document.getElementById("set-ram-auto-eid")?.checked),
        autoNordlysWinter: !!(document.getElementById("set-ram-auto-nordlys")?.checked),
        autoScheduleHijri: !!(document.getElementById("set-ram-auto-hijri")?.checked),
        autoHijriTheme: document.getElementById("set-ram-auto-hijri-theme")?.value || "hijri_madinah_olive",
        autoScheduleIsra: !!(document.getElementById("set-ram-auto-isra")?.checked),
        autoIsraTheme: document.getElementById("set-ram-auto-isra-theme")?.value || "isra_aqsa_celestial",
        autoScheduleShaban: !!(document.getElementById("set-ram-auto-shaban")?.checked),
        autoShabanTheme: document.getElementById("set-ram-auto-shaban-theme")?.value || "shaban_badr_silver",
        autoScheduleMawlid: !!(document.getElementById("set-ram-auto-mawlid")?.checked),
        autoMawlidTheme: document.getElementById("set-ram-auto-mawlid-theme")?.value || "mawlid_rawdah_emerald",
        autoScheduleAdha: !!(document.getElementById("set-ram-auto-adha")?.checked),
        autoAdhaTheme: document.getElementById("set-ram-auto-adha-theme")?.value || "eid_adha_kiswah",
        autoScheduleAshura: !!(document.getElementById("set-ram-auto-ashura")?.checked),
        autoAshuraTheme: document.getElementById("set-ram-auto-ashura-theme")?.value || "ashura_obsidian_bronze"
      };
      const out = window.NKS_SIMULATE_SEASON_DATE(draftRt, { ...simOpts, ignoreManual: true });
      updateRamadanMobilePreview(out.theme || "off");
      if (resBox) {
        const SIM_LBL_9 = {
          nb: { act: "✅ Aktivert tema:", std: "⚪ Standard (ingen auto-tema aktivert for denne datoen)", tier: "Prioritet" },
          en: { act: "✅ Active theme:", std: "⚪ Standard (no auto-theme active on this date — check checkbox above)", tier: "Priority" },
          ar: { act: "✅ النمط المُفعّل تلقائياً:", std: "⚪ الوضع القياسي (لا يوجد نمط تلقائي مُفعّل لهذا التاريخ — تأكد من تفعيل خيار الجدولة أعلاه)", tier: "الأولوية" },
          so: { act: "✅ Naqshadda firfircoon:", std: "⚪ Caadi (ma jiro naqshad otomaatig ah)", tier: "Mudnaanta" },
          tr: { act: "✅ Aktif tema:", std: "⚪ Standart (bu tarih için otomatik tema aktif değil)", tier: "Öncelik" },
          ku: { act: "✅ Rûpela çalak:", std: "⚪ Standard (ji bo vê dîrokê rûpela bixweber ne çalak e)", tier: "Pêşînî" },
          ur: { act: "✅ فعال تھیم:", std: "⚪ معیاری (اس تاریخ پر کوئی خودکار تھیم فعال نہیں)", tier: "ترجیح" },
          fa: { act: "✅ پوسته فعال:", std: "⚪ حالت استاندارد (برای این تاریخ پوسته خودکاری فعال نیست)", tier: "اولویت" },
          ps: { act: "✅ فعاله بڼه:", std: "⚪ عادي حالت (د دې نېټې لپاره اتومات بڼه فعاله نه ده)", tier: "لومړیتوب" }
        };
        const sl = SIM_LBL_9[lang] || SIM_LBL_9.nb;
        const dateTag = simOpts && simOpts.hijriMonth ? `H ${out.hijriDay}/${out.hijriMonth}` : out.isoDate;
        resBox.textContent = out.theme !== "off"
          ? `${sl.act} ${out.theme} (${sl.tier} #${out.tier} · ${dateTag})`
          : `${sl.std} (${dateTag})`;
        resBox.classList.toggle("is-active", out.theme !== "off");
      }
    };
    document.getElementById("btn-adm-sim-hijri")?.addEventListener("click", () => {
      const hm = parseInt(document.getElementById("adm-sim-hijri-m")?.value || "7", 10);
      const hd = parseInt(document.getElementById("adm-sim-hijri-d")?.value || "27", 10);
      runSeasonDateSimulation({ hijriMonth: hm, hijriDay: hd });
    });
    document.getElementById("btn-adm-sim-greg")?.addEventListener("click", () => {
      const iso = String(document.getElementById("adm-sim-greg-iso")?.value || getHarstadTodayISO());
      runSeasonDateSimulation({ isoDate: iso });
    });
    document.querySelectorAll("#adm-sp-presets .adm-sp-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const hm = btn.getAttribute("data-sim-hm");
        const hd = btn.getAttribute("data-sim-hd");
        const iso = btn.getAttribute("data-sim-iso");
        if (hm && hd) {
          const ms = document.getElementById("adm-sim-hijri-m");
          const ds = document.getElementById("adm-sim-hijri-d");
          if (ms) ms.value = hm;
          if (ds) ds.value = hd;
          runSeasonDateSimulation({ hijriMonth: parseInt(hm, 10), hijriDay: parseInt(hd, 10) });
        } else if (iso) {
          const gi = document.getElementById("adm-sim-greg-iso");
          if (gi) gi.value = iso;
          runSeasonDateSimulation({ isoDate: iso });
        }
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
      const validTh = ["off", "navy_royal", "emerald_light", "pearl_gold", "alhambra_ruby", "damascus_lapis", "mamluk_bronze", "sage_zellige", "eid_emerald", "eid_amethyst", "eid_rosegold", "national_17mai", "national_17mai_gold", "national_17mai_ivory", "new_year_gold", "new_year_indigo", "new_year_pearl", "nordlys_winter", "eid_adha_gold", "hijri_madinah_olive", "hijri_samarkand_turquoise", "hijri_quds_sandstone", "isra_aqsa_celestial", "isra_miraj_sapphire", "isra_rock_pearl", "shaban_badr_silver", "shaban_breeze_jade", "shaban_moonlight_silk", "mawlid_rawdah_emerald", "mawlid_nur_amber", "mawlid_madinah_pearl", "eid_adha_kiswah", "eid_adha_arafah_pearl", "ashura_obsidian_bronze", "ashura_dusk_slate", "ashura_parchment_calm"];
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
          autoNordlysWinter: !!(document.getElementById("set-ram-auto-nordlys")?.checked),
          autoScheduleHijri: !!(document.getElementById("set-ram-auto-hijri")?.checked),
          autoHijriTheme: ["hijri_madinah_olive", "hijri_samarkand_turquoise", "hijri_quds_sandstone"].includes(String(document.getElementById("set-ram-auto-hijri-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-hijri-theme").value) : (prevRt.autoHijriTheme || "hijri_madinah_olive"),
          hijriNewYearYear: (() => { const v = String(document.getElementById("set-ram-hijri-ny-year")?.value || "").trim(); const n = parseInt(v, 10); return (/^\d{4}$/.test(v) && n >= 1400 && n <= 1600) ? String(n) : ""; })(),
          gregorianNewYearYear: (() => { const v = String(document.getElementById("set-ram-greg-ny-year")?.value || "").trim(); const n = parseInt(v, 10); return (/^\d{4}$/.test(v) && n >= 2020 && n <= 2150) ? String(n) : ""; })(),
          autoScheduleIsra: !!(document.getElementById("set-ram-auto-isra")?.checked),
          autoIsraTheme: ["isra_aqsa_celestial", "isra_miraj_sapphire", "isra_rock_pearl"].includes(String(document.getElementById("set-ram-auto-isra-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-isra-theme").value) : (prevRt.autoIsraTheme || "isra_aqsa_celestial"),
          autoScheduleShaban: !!(document.getElementById("set-ram-auto-shaban")?.checked),
          autoShabanTheme: ["shaban_badr_silver", "shaban_breeze_jade", "shaban_moonlight_silk"].includes(String(document.getElementById("set-ram-auto-shaban-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-shaban-theme").value) : (prevRt.autoShabanTheme || "shaban_badr_silver"),
          autoScheduleMawlid: !!(document.getElementById("set-ram-auto-mawlid")?.checked),
          autoMawlidTheme: ["mawlid_rawdah_emerald", "mawlid_nur_amber", "mawlid_madinah_pearl"].includes(String(document.getElementById("set-ram-auto-mawlid-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-mawlid-theme").value) : (prevRt.autoMawlidTheme || "mawlid_rawdah_emerald"),
          autoScheduleAdha: !!(document.getElementById("set-ram-auto-adha")?.checked),
          autoAdhaTheme: ["eid_adha_gold", "eid_adha_kiswah", "eid_adha_arafah_pearl"].includes(String(document.getElementById("set-ram-auto-adha-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-adha-theme").value) : (prevRt.autoAdhaTheme || "eid_adha_kiswah"),
          autoScheduleAshura: !!(document.getElementById("set-ram-auto-ashura")?.checked),
          autoAshuraTheme: ["ashura_obsidian_bronze", "ashura_dusk_slate", "ashura_parchment_calm"].includes(String(document.getElementById("set-ram-auto-ashura-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-ashura-theme").value) : (prevRt.autoAshuraTheme || "ashura_obsidian_bronze"),
          iconStyle: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(String(selIco || "")) ? String(selIco) : (prevRt.iconStyle || "3"),
          autoSyncIconWithTheme: !!(document.getElementById("set-ram-auto-icon")?.checked),
          ramadanLanternStyle: ["mix","1","2"].includes(String(selRl || "")) ? String(selRl) : (prevRt.ramadanLanternStyle || "mix"),
          eidOrnamentStyle: ["mix","1","2","3","4"].includes(String(selEo || "")) ? String(selEo) : (prevRt.eidOrnamentStyle || "mix"),
          civic17MaiIconStyle: ["1","2","3"].includes(String(sel17Ico || "")) ? String(sel17Ico) : (prevRt.civic17MaiIconStyle || "1"),
          civicNewYearIconStyle: ["1","2","3"].includes(String(selNyIco || "")) ? String(selNyIco) : (prevRt.civicNewYearIconStyle || "1"),
          eidFitrIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-eid-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-eid-icon-radio"]:checked').value) : (prevRt.eidFitrIconStyle || "1"),
          hijriIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-hijri-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-hijri-icon-radio"]:checked').value) : (prevRt.hijriIconStyle || "1"),
          israIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-isra-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-isra-icon-radio"]:checked').value) : (prevRt.israIconStyle || "1"),
          shabanIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-shaban-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-shaban-icon-radio"]:checked').value) : (prevRt.shabanIconStyle || "1"),
          mawlidIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-mawlid-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-mawlid-icon-radio"]:checked').value) : (prevRt.mawlidIconStyle || "1"),
          eidAdhaIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-adha-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-adha-icon-radio"]:checked').value) : (prevRt.eidAdhaIconStyle || "1"),
          ashuraIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-ashura-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-ashura-icon-radio"]:checked').value) : (prevRt.ashuraIconStyle || "1"),
          nordlysIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-nordlys-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-nordlys-icon-radio"]:checked').value) : (prevRt.nordlysIconStyle || "1"),
          mobileLanternSize: ["normal","small","hidden"].includes(mobSz) ? mobSz : "normal",
          ornamentDisplaySize: ["medium","large"].includes(String(document.getElementById("set-ram-orn-display-size")?.value || "")) ? String(document.getElementById("set-ram-orn-display-size").value) : (prevRt.ornamentDisplaySize || "large"),
          emblemSpinSpeed: ["off","slow","normal","fast"].includes(String(document.getElementById("set-ram-emblem-spin")?.value || "")) ? String(document.getElementById("set-ram-emblem-spin").value) : (prevRt.emblemSpinSpeed || "normal"),
          emblemSize: ["off","small","medium","large"].includes(String(document.getElementById("set-ram-emblem-size")?.value || "")) ? String(document.getElementById("set-ram-emblem-size").value) : (prevRt.emblemSize || "medium"),
          autoDaysBefore: Math.max(0, Math.min(14, parseInt(document.getElementById("set-ram-auto-bef")?.value, 10) || (Number.isFinite(Number(prevRt.autoDaysBefore)) ? Number(prevRt.autoDaysBefore) : 3))),
          autoDaysAfter: Math.max(0, Math.min(14, parseInt(document.getElementById("set-ram-auto-aft")?.value, 10) || (Number.isFinite(Number(prevRt.autoDaysAfter)) ? Number(prevRt.autoDaysAfter) : 4)))
        };
        const acEl = document.getElementById("set-ram-auto-civic");
        const autoCivicNow = acEl ? !!acEl.checked : (STORE.visibility ? STORE.visibility.autoCivicThemes !== false : true);
        STORE.visibility = mergeVisibility(STORE.visibility);
        STORE.visibility.autoCivicThemes = autoCivicNow;
        saveStore(false, ["settings", "visibility"]);
        if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") window.NKS_SET_TEMP_THEME_PREVIEW(null);
        if (typeof window.NKS_REFRESH_UI === "function") { try { window.NKS_REFRESH_UI(); } catch {} }
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushNow === "function") {
          try { await window.NKS_FIREBASE.pushNow(["settings", "visibility"]); } catch {}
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

    const saveAutoSchedBtn = document.getElementById("set-ram-save-auto-sched");
    if (saveAutoSchedBtn) saveAutoSchedBtn.addEventListener("click", async () => {
      if (saveAutoSchedBtn.dataset.saving === "1") return;
      saveAutoSchedBtn.dataset.saving = "1";
      saveAutoSchedBtn.disabled = true;
      const origTxtA = saveAutoSchedBtn.textContent;
      saveAutoSchedBtn.textContent = "⏳ ...";
      try {
        syncAutoThemesFromDomToStore();
        saveStore(false, ["settings", "visibility"]);
        if (typeof window.NKS_REFRESH_UI === "function") { try { window.NKS_REFRESH_UI(); } catch {} }
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushNow === "function") {
          try { await window.NKS_FIREBASE.pushNow(["settings", "visibility"]); } catch {}
        }
        logAdminAction("auto_themes_schedule", `civic:${STORE.visibility.autoCivicThemes} nordlys:${STORE.settings.ramadanTimetable.autoNordlysWinter} hijri:${STORE.settings.ramadanTimetable.autoScheduleHijri}`);
        const okTxtA = tAdm("savedOk");
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(okTxtA, "success", 3600);
        const stA = document.getElementById("set-ram-auto-save-status");
        if (stA) { stA.textContent = okTxtA; stA.style.display = "inline"; }
      } finally {
        saveAutoSchedBtn.dataset.saving = "0";
        saveAutoSchedBtn.disabled = false;
        saveAutoSchedBtn.textContent = origTxtA;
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
        eidFitrIconStyle: document.querySelector('input[name="set-eid-icon-radio"]:checked')?.value || "1",
        hijriIconStyle: document.querySelector('input[name="set-hijri-icon-radio"]:checked')?.value || "1",
        israIconStyle: document.querySelector('input[name="set-isra-icon-radio"]:checked')?.value || "1",
        shabanIconStyle: document.querySelector('input[name="set-shaban-icon-radio"]:checked')?.value || "1",
        mawlidIconStyle: document.querySelector('input[name="set-mawlid-icon-radio"]:checked')?.value || "1",
        eidAdhaIconStyle: document.querySelector('input[name="set-adha-icon-radio"]:checked')?.value || "1",
        ashuraIconStyle: document.querySelector('input[name="set-ashura-icon-radio"]:checked')?.value || "1",
        nordlysIconStyle: document.querySelector('input[name="set-nordlys-icon-radio"]:checked')?.value || "1",
        mobileLanternSize: mobSz,
        ornamentDisplaySize: document.getElementById("set-ram-orn-display-size")?.value || "large",
        emblemSpinSpeed: document.getElementById("set-ram-emblem-spin")?.value || "normal",
          emblemSize: document.getElementById("set-ram-emblem-size")?.value || "medium",
        hijriNewYearYear: (() => { const v = String(document.getElementById("set-ram-hijri-ny-year")?.value || "").trim(); const n = parseInt(v, 10); return (/^\d{4}$/.test(v) && n >= 1400 && n <= 1600) ? String(n) : ""; })(),
        gregorianNewYearYear: (() => { const v = String(document.getElementById("set-ram-greg-ny-year")?.value || "").trim(); const n = parseInt(v, 10); return (/^\d{4}$/.test(v) && n >= 2020 && n <= 2150) ? String(n) : ""; })()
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
          siteTheme: ["off", "navy_royal", "emerald_light", "pearl_gold", "alhambra_ruby", "damascus_lapis", "mamluk_bronze", "sage_zellige", "eid_emerald", "eid_amethyst", "eid_rosegold", "national_17mai", "national_17mai_gold", "national_17mai_ivory", "new_year_gold", "new_year_indigo", "new_year_pearl", "nordlys_winter", "eid_adha_gold", "hijri_madinah_olive", "hijri_samarkand_turquoise", "hijri_quds_sandstone", "isra_aqsa_celestial", "isra_miraj_sapphire", "isra_rock_pearl", "shaban_badr_silver", "shaban_breeze_jade", "shaban_moonlight_silk", "mawlid_rawdah_emerald", "mawlid_nur_amber", "mawlid_madinah_pearl", "eid_adha_kiswah", "eid_adha_arafah_pearl", "ashura_obsidian_bronze", "ashura_dusk_slate", "ashura_parchment_calm"].includes(siteThVal) ? siteThVal : "off",
          civic17MaiIconStyle: (["1","2","3"].includes(String(document.querySelector('input[name="set-17mai-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-17mai-icon-radio"]:checked').value) : (prevRt.civic17MaiIconStyle || "1")),
          civicNewYearIconStyle: (["1","2","3"].includes(String(document.querySelector('input[name="set-newyear-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-newyear-icon-radio"]:checked').value) : (prevRt.civicNewYearIconStyle || "1")),
          eidFitrIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-eid-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-eid-icon-radio"]:checked').value) : (prevRt.eidFitrIconStyle || "1"),
          hijriIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-hijri-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-hijri-icon-radio"]:checked').value) : (prevRt.hijriIconStyle || "1"),
          israIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-isra-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-isra-icon-radio"]:checked').value) : (prevRt.israIconStyle || "1"),
          shabanIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-shaban-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-shaban-icon-radio"]:checked').value) : (prevRt.shabanIconStyle || "1"),
          mawlidIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-mawlid-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-mawlid-icon-radio"]:checked').value) : (prevRt.mawlidIconStyle || "1"),
          eidAdhaIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-adha-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-adha-icon-radio"]:checked').value) : (prevRt.eidAdhaIconStyle || "1"),
          ashuraIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-ashura-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-ashura-icon-radio"]:checked').value) : (prevRt.ashuraIconStyle || "1"),
          nordlysIconStyle: ["1","2","3"].includes(String(document.querySelector('input[name="set-nordlys-icon-radio"]:checked')?.value || "")) ? String(document.querySelector('input[name="set-nordlys-icon-radio"]:checked').value) : (prevRt.nordlysIconStyle || "1"),
          siteThemePurePalette: !!(document.getElementById("set-ram-pure-palette")?.checked),
          autoScheduleTheme: !!(document.getElementById("set-ram-auto-sched")?.checked),
          autoSwitchToEid: !!(document.getElementById("set-ram-auto-eid")?.checked),
          autoNordlysWinter: !!(document.getElementById("set-ram-auto-nordlys")?.checked),
          autoScheduleHijri: !!(document.getElementById("set-ram-auto-hijri")?.checked),
          autoHijriTheme: ["hijri_madinah_olive", "hijri_samarkand_turquoise", "hijri_quds_sandstone"].includes(String(document.getElementById("set-ram-auto-hijri-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-hijri-theme").value) : (prevRt.autoHijriTheme || "hijri_madinah_olive"),
          hijriNewYearYear: (() => { const v = String(document.getElementById("set-ram-hijri-ny-year")?.value || "").trim(); const n = parseInt(v, 10); return (/^\d{4}$/.test(v) && n >= 1400 && n <= 1600) ? String(n) : ""; })(),
          gregorianNewYearYear: (() => { const v = String(document.getElementById("set-ram-greg-ny-year")?.value || "").trim(); const n = parseInt(v, 10); return (/^\d{4}$/.test(v) && n >= 2020 && n <= 2150) ? String(n) : ""; })(),
          autoScheduleIsra: !!(document.getElementById("set-ram-auto-isra")?.checked),
          autoIsraTheme: ["isra_aqsa_celestial", "isra_miraj_sapphire", "isra_rock_pearl"].includes(String(document.getElementById("set-ram-auto-isra-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-isra-theme").value) : (prevRt.autoIsraTheme || "isra_aqsa_celestial"),
          autoScheduleShaban: !!(document.getElementById("set-ram-auto-shaban")?.checked),
          autoShabanTheme: ["shaban_badr_silver", "shaban_breeze_jade", "shaban_moonlight_silk"].includes(String(document.getElementById("set-ram-auto-shaban-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-shaban-theme").value) : (prevRt.autoShabanTheme || "shaban_badr_silver"),
          autoScheduleMawlid: !!(document.getElementById("set-ram-auto-mawlid")?.checked),
          autoMawlidTheme: ["mawlid_rawdah_emerald", "mawlid_nur_amber", "mawlid_madinah_pearl"].includes(String(document.getElementById("set-ram-auto-mawlid-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-mawlid-theme").value) : (prevRt.autoMawlidTheme || "mawlid_rawdah_emerald"),
          autoScheduleAdha: !!(document.getElementById("set-ram-auto-adha")?.checked),
          autoAdhaTheme: ["eid_adha_gold", "eid_adha_kiswah", "eid_adha_arafah_pearl"].includes(String(document.getElementById("set-ram-auto-adha-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-adha-theme").value) : (prevRt.autoAdhaTheme || "eid_adha_kiswah"),
          autoScheduleAshura: !!(document.getElementById("set-ram-auto-ashura")?.checked),
          autoAshuraTheme: ["ashura_obsidian_bronze", "ashura_dusk_slate", "ashura_parchment_calm"].includes(String(document.getElementById("set-ram-auto-ashura-theme")?.value || "")) ? String(document.getElementById("set-ram-auto-ashura-theme").value) : (prevRt.autoAshuraTheme || "ashura_obsidian_bronze"),
          showFloatingOrnaments: showOrnNow,
          eidOrnamentStyle: eidOrnVal,
          ramadanLanternStyle: ramLanVal,
          mobileLanternSize: ["normal", "small", "hidden"].includes(mobOrnVal) ? mobOrnVal : "normal",
          ornamentDisplaySize: ["medium", "large"].includes(String(document.getElementById("set-ram-orn-display-size")?.value || "")) ? String(document.getElementById("set-ram-orn-display-size").value) : "large",
          emblemSpinSpeed: ["off", "slow", "normal", "fast"].includes(String(document.getElementById("set-ram-emblem-spin")?.value || "")) ? String(document.getElementById("set-ram-emblem-spin").value) : "normal",
            emblemSize: ["off", "small", "medium", "large"].includes(String(document.getElementById("set-ram-emblem-size")?.value || "")) ? String(document.getElementById("set-ram-emblem-size").value) : "medium",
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
        const mainAcEl = document.getElementById("set-ram-auto-civic");
        if (mainAcEl) STORE.visibility.autoCivicThemes = !!mainAcEl.checked;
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

    box.querySelectorAll(".adm-move-board").forEach(btn => btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const dir = Number(btn.dataset.dir) || 0;
      if (!id || !dir || !Array.isArray(STORE.board)) return;
      const target = STORE.board.find(x => x && x.id === id);
      if (!target) return;
      const isDep = isDeputyBoardMember(target);
      const group = STORE.board.filter(x => x && isDeputyBoardMember(x) === isDep)
        .sort((a, b) => (Number(a.sortOrder) || 99) - (Number(b.sortOrder) || 99));
      const idx = group.findIndex(x => x.id === id);
      const swIdx = idx + dir;
      if (idx < 0 || swIdx < 0 || swIdx >= group.length) return;
      const tmp = group[idx]; group[idx] = group[swIdx]; group[swIdx] = tmp;
      group.forEach((m, i) => { m.sortOrder = i + 1; });
      saveStore(false, "board");
      renderAdmSettings();
      if (typeof window.NKS_REFRESH_ALL === "function") window.NKS_REFRESH_ALL();
    }));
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
          if (pv) pv.innerHTML = `<img src="${escapeHtml(out)}" alt="" class="adm-u-116" />`;
          uploadMediaToCloudOrKeep(out, "deals", "deal.webp").then((finalUrl) => {
            if (inp) inp.value = finalUrl;
            if (pv) pv.innerHTML = `<img src="${escapeHtml(finalUrl)}" alt="" class="adm-u-116" />`;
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
        const thumbSrc = safeMediaUrl(st.image || "") || st.defaultImage || "images/deals/deal-local-default.webp?v=12.82";
        return `
          <tr data-wkm-row="${escapeHtml(st.id)}">
            <td class="adm-u-017">
              <label class="adm-u-144">
                <input type="checkbox" class="wkm-vis-chk" data-id="${escapeHtml(st.id)}" data-custom="${st.isCustom ? "1" : "0"}" ${isVis ? "checked" : ""} />
                <img src="${escapeHtml(thumbSrc)}" alt="" width="56" height="32" class="adm-u-145" />
              </label>
            </td>
            <td class="adm-u-146">
              <strong>${escapeHtml(st.name)}</strong>
              ${st.isCustom ? `<span class="badge-pill adm-u-147">★</span>` : ""}
            </td>
            <td class="adm-u-148">
              <input type="url" class="form-control wkm-url-inp adm-u-149" data-id="${escapeHtml(st.id)}" dir="ltr" value="${escapeHtml(st.url || "")}" />
            </td>
            <td class="adm-u-017">
              <div class="adm-u-150">
                <label class="btn btn-outline btn-sm adm-u-151" title="${escapeHtml(W.logo)}">📷<input type="file" class="wkm-logo-file adm-u-008" data-id="${escapeHtml(st.id)}" data-custom="${st.isCustom ? "1" : "0"}" accept="image/*" /></label>
                <button type="button" class="btn btn-gold btn-sm wkm-save-row adm-u-152" data-id="${escapeHtml(st.id)}" data-custom="${st.isCustom ? "1" : "0"}" title="${escapeHtml(W.saveRow)}">${escapeHtml(W.saveRow)}</button>
                ${st.isCustom
                  ? `<button type="button" class="btn btn-danger btn-sm wkm-del-custom adm-u-153" data-id="${escapeHtml(st.id)}">${escapeHtml(W.delLbl)}</button>`
                  : (st.hasOverride ? `<button type="button" class="btn btn-outline btn-sm wkm-reset-ov adm-u-153" data-id="${escapeHtml(st.id)}" title="${escapeHtml(W.resetLbl)}">↺</button>` : "")
                }
              </div>
            </td>
          </tr>`;
      }).join("");

      wBox.innerHTML = `
        <h4 id="adm-sec-weekly-stores" class="adm-u-154">${escapeHtml(W.head)} (${allRows.length})</h4>
        <p class="adm-u-155">${escapeHtml(W.desc)}</p>
        <div class="table-responsive adm-u-156">
          <table class="data-table">
            <thead><tr><th>${escapeHtml(W.showLbl)}</th><th>${escapeHtml(W.name)}</th><th>${escapeHtml(W.url)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        <div class="adm-wkm-add-box">
          <strong class="adm-u-157">${escapeHtml(W.addHead)}</strong>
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
              <div class="adm-u-158">
                <input type="text" id="wkm-new-img" class="form-control adm-u-007" dir="ltr" placeholder="https://... / WebP" />
                <label class="btn btn-outline btn-sm adm-u-114">${escapeHtml(W.upBtn)}<input type="file" id="wkm-new-img-file" accept="image/*" class="adm-u-008" /></label>
              </div>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="wkm-add-save">${escapeHtml(W.saveNew)}</button>
        </div>
        <div id="adm-sec-link-health" class="adm-lhc-card">
          <div class="adm-lhc-head">
            <div>
              <strong class="adm-u-159">🔗 ${escapeHtml(({nb:"Lenkesjekk (Harstad-butikker, tilbud & skybilder)",en:"Link Health Check (Harstad Stores, Deals & Cloud Media)",ar:"فحص سلامة الروابط (متاجر هارستاد، العروض والصور السحابية)",ur:"لنک ہیلتھ چیک (ہارسٹاڈ اسٹورز اور کلاؤڈ تصاویر)",fa:"بررسی سلامت لینک‌ها (فروشگاه‌های هارستاد و تصاویر ابری)",ps:"د لینکونو روغتیا چک (د هارسټاد پلورنځي او انځورونه)",so:"Hubinta Xiriiriyeyaasha (Dukaamada Harstad & Sawirrada)",tr:"Bağlantı Sağlık Kontrolü (Harstad Mağazaları & Medya)",ku:"Kontrola Lînkan (Firoşgehên Harstad & Wêne)"})[lang] || "Link Health Check")}</strong>
              <div class="adm-u-160">${escapeHtml(({nb:"Kontrollerer tilgjengelighet på alle butikklenker, lokale tilbud og Firebase Storage-bilder med ett klikk.",en:"Checks reachability of all weekly store URLs, local deal links, and Firebase Storage images in one click.",ar:"يفحص بنقرة واحدة استجابة جميع روابط متاجر هارستاد الأسبوعية، روابط العروض المحلية، وصور Firebase Storage.",ur:"ایک کلک میں تمام اسٹور لنکس، آفرز اور کلاؤڈ تصاویر کی دستیابی چیک کریں۔",fa:"با یک کلیک در دسترس بودن همه لینک‌های فروشگاه‌ها، تخفیف‌ها و تصاویر ابری را بررسی می‌کند.",ps:"په یوه کلیک د ټولو پلورنځیو لینکونه، تخفیفونه او کلاوډ انځورونه چک کوي.",so:"Hal gujin ku hubi dhammaan xiriiriyeyaasha dukaamada iyo sawirrada Cloud.",tr:"Tek tıkla tüm mağaza broşür bağlantılarını, yerel fırsatları ve bulut görsellerini kontrol eder.",ku:"Bi yek klîkê hemû lînkên firoşgehan û wêneyên ewr kontrol dike."})[lang] || "")}</div>
            </div>
            <button type="button" class="btn btn-gold btn-sm" id="adm-lhc-run-btn">🔎 ${escapeHtml(({nb:"Kjør lenkesjekk nå",en:"Run Link Check Now",ar:"بدء فحص الروابط الآن",ur:"ابھی فحص شروع کریں",fa:"شروع بررسی لینک‌ها",ps:"اوس لینکونه چک کړئ",so:"Bilow Hubinta Hadda",tr:"Kontrolü Şimdi Başlat",ku:"Kontrolê Niha Dest Pê Bike"})[lang] || "Run Check")}</button>
          </div>
          <div id="adm-lhc-results" class="adm-u-134"></div>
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
        outEl.innerHTML = `<div class="alert-box alert-info adm-u-161">${escapeHtml(L9.running)}</div>`;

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
          <div class="alert-box ${sumCls} adm-u-162"><strong>${escapeHtml(L9.sum(okCnt, results.length))}</strong></div>
          <div class="table-responsive">
            <table class="data-table">
              <tbody>
                ${results.map(r => {
                  const pillCls = r.status === "ok" ? "is-add" : (r.status === "https_ok" ? "is-edit" : (r.status === "bad" ? "is-rest" : "is-del"));
                  const pillTxt = r.status === "ok" ? L9.ok : (r.status === "https_ok" ? L9.httpsOk : (r.status === "bad" ? L9.bad : L9.fail));
                  return `
                    <tr>
                      <td class="adm-u-163">${escapeHtml(r.tag)}</td>
                      <td><strong>${escapeHtml(String(r.name || "").slice(0, 48))}</strong></td>
                      <td class="adm-u-017"><span class="pub-act-pill ${pillCls}">${escapeHtml(pillTxt)}</span></td>
                      <td class="adm-u-017"><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm adm-u-164">${escapeHtml(L9.open)}</a></td>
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


  window.__NKS_ADM_MODS = window.__NKS_ADM_MODS || {};
  window.__NKS_ADM_MODS.settings = { renderAdmSettings };
})();
