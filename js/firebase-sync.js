/* ==========================================================================
   NOR KULTURSENTER HARSTAD — REAL-TIME FIREBASE FIRESTORE SYNC (v10.96)
   Project: norkultursenter-harstad (isolated from any other Firebase project)
   - Instant real-time updates across all phones & computers via onSnapshot
   - Atomic partial meta patching (visibility, ticker, settings, board, etc.)
   - Sharded collections (nks_public/meta, nks_news/*, nks_gallery/*)
   - Conflict Guard: never wipes unsynced local admin edits on failed sync
   - Super-Admin Last Stable Snapshot + Restore & Cloud Audit Log (nks_private)
   - Delegated Sub-Admin auto-provisioning & instant revocation (nks_admins)
   - GDPR-Safe: Private member registry & secrets NEVER synced publicly.
   ========================================================================== */
(function () {
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyCygQfP8CHEzBMBT9EfvMomL2dFu_SzpBg",
    authDomain: "norkultursenter-harstad.firebaseapp.com",
    projectId: "norkultursenter-harstad",
    storageBucket: "norkultursenter-harstad.firebasestorage.app",
    messagingSenderId: "938274048954",
    appId: "1:938274048954:web:62fb077369da73eda62b83"
  };

  const SUPER_ADMIN_EMAIL = "abedsh1977@gmail.com";
  const SUBADMIN_DOMAIN = "admins.norkultursenter.no";
  const CLIENT_ID = "cli_" + Math.random().toString(36).slice(2, 10);
  const COL_META = "nks_public";
  const DOC_META = "meta";
  const COL_NEWS = "nks_news";
  const COL_GALLERY = "nks_gallery";
  const COL_ADMINS = "nks_admins";
  const COL_PRIVATE = "nks_private";
  const DIRTY_SESSION_KEY = "nks_fb_unsynced_dirty_v1";

  let mainApp = null;
  let db = null;
  let ready = false;
  let pushing = false;
  let pushTimer = null;
  let pendingScopes = new Set();
  let lastCloudMeta = null;
  let cloudNewsMap = {};
  let cloudGalleryMap = {};
  let hasCloudMeta = false;
  let lastStatus = "connecting"; // connecting | synced | pushing | empty | local_only | error
  let lastErrorMsg = "";
  let lastSyncClock = "";
  let lastSnapshotSavedAt = 0;
  let activeSyncToast = null;

  const FB_I18N = {
    nb: {
      connecting: "⏳ Kobler til Firebase...",
      synced: "🟢 Synkronisert med Firebase",
      pushing: "🔄 Lagrer og synkroniserer...",
      empty: "☁️ Firebase klar — klikk Synkroniser alle",
      localOnly: "⚠️ Kun lokal lagring (logg inn med Firebase-passord)",
      errorPrefix: "⚠️ Firebase-feil: ",
      toastPushing: "🔄 Lagrer og synkroniserer til Firebase...",
      toastSynced: (t) => `✅ Lagret og synkronisert (${t}) — oppdatert på alle enheter.`,
      toastLocalOnly: "⚠️ Lagret kun lokalt i denne nettleseren! Logg inn med ditt Firebase-passord for å lagre til skyen.",
      toastErr: (c) => `⚠️ Skysynkronisering feilet (${c}). Endringene dine er beholdt lokalt — prøv igjen.`,
      bannerLocalTitle: "Lokal økt (ikke koblet til Firebase Auth)",
      bannerLocalDesc: "Endringer lagres kun i denne nettleseren og synkroniseres ikke til andre enheter. Logg ut og logg inn med «admin» eller e-posten din + Firebase-passordet.",
      bannerErrTitle: "Siste synkronisering til skyen feilet",
      bannerErrDesc: (c) => `Endringene dine er beskyttet lokalt og blir ikke overskrevet. Feilkode: ${c}.`,
      btnRetry: "☁️ Prøv synkronisering på nytt",
      snapRestored: "✅ Siste stabile sikkerhetskopi fra skyen ble gjenopprettet!",
      snapMissing: "ℹ️ Ingen tidligere sky-sikkerhetskopi funnet ennå.",
      oversized: (n) => `Merk: Innlegget «${n}» overstiger 950 KB (stor PDF/bilde). Reduser filstørrelsen og lagre på nytt.`
    },
    en: {
      connecting: "⏳ Connecting to Firebase...",
      synced: "🟢 Synced with Firebase",
      pushing: "🔄 Saving & syncing...",
      empty: "☁️ Firebase ready — click Sync All",
      localOnly: "⚠️ Local only (sign in with Firebase password)",
      errorPrefix: "⚠️ Firebase error: ",
      toastPushing: "🔄 Saving & syncing changes to Firebase...",
      toastSynced: (t) => `✅ Saved & synced (${t}) — live on all devices.`,
      toastLocalOnly: "⚠️ Saved locally only! Sign in with your Firebase password to sync permanently to the cloud.",
      toastErr: (c) => `⚠️ Cloud sync failed (${c}). Your local edits are protected — please retry.`,
      bannerLocalTitle: "Local-only session (not signed into Firebase Auth)",
      bannerLocalDesc: "Changes are saved only in this browser and will not reach other devices. Sign out and log in with «admin» or your email + your Firebase password.",
      bannerErrTitle: "Last cloud sync failed",
      bannerErrDesc: (c) => `Your local edits are safely preserved and will not be overwritten. Error: ${c}.`,
      btnRetry: "☁️ Retry Cloud Sync",
      snapRestored: "✅ Last stable cloud snapshot restored successfully!",
      snapMissing: "ℹ️ No previous stable cloud snapshot found yet.",
      oversized: (n) => `Note: Post «${n}» exceeds 950 KB (large PDF/image). Reduce file size and save again.`
    },
    ar: {
      connecting: "⏳ جارٍ الاتصال بـ Firebase...",
      synced: "🟢 تم الحفظ والمزامنة مع السحابة",
      pushing: "🔄 جارٍ الحفظ والمزامنة...",
      empty: "☁️ Firebase جاهز — اضغط «مزامنة الكل» للنشر الأول",
      localOnly: "⚠️ حفظ محلي فقط (سجّل بكلمة مرور Firebase)",
      errorPrefix: "⚠️ خطأ المزامنة: ",
      toastPushing: "🔄 جارٍ حفظ ومزامنة التعديلات مع السحابة (Firebase)...",
      toastSynced: (t) => `✅ تم الحفظ والمزامنة السحابية بنجاح (${t}) — التعديل ثابت الآن على جميع الأجهزة.`,
      toastLocalOnly: "⚠️ تم الحفظ محلياً فقط في هذا المتصفح! سجّل الدخول بكلمة مرور حساب Firebase لحفظ التعديلات سحابياً.",
      toastErr: (c) => `⚠️ تعذّر الحفظ السحابي (${c}). تعديلاتك محفوظة ومحمية محلياً ولن تُمسح — اضغط إعادة المحاولة.`,
      bannerLocalTitle: "جلسة محلية فقط (غير مرتبطة بمصادقة Firebase)",
      bannerLocalDesc: "التعديلات تُحفظ في هذا المتصفح فقط ولن تظهر للأجهزة الأخرى. سجّل الخروج ثم ادخل بـ «admin» أو بريدك المسجّل مع كلمة مرور Firebase.",
      bannerErrTitle: "تعذّرت آخر عملية حفظ في السحابة",
      bannerErrDesc: (c) => `تمت حماية تعديلاتك المحلية ومنع مسحها. رمز الخطأ: ${c}. تأكد من نشر قواعد firestore.rules المحدّثة.`,
      btnRetry: "☁️ إعادة محاولة الحفظ السحابي",
      snapRestored: "✅ تمت استعادة آخر نسخة سحابية مستقرة بنجاح!",
      snapMissing: "ℹ️ لا توجد نسخة احتياطية سحابية سابقة بعد.",
      oversized: (n) => `تنبيه: حجم الخبر «${n}» يتجاوز 950 كيلوبايت (صورة أو ملف PDF كبير). يُنصح بتصغير الملف ثم إعادة الحفظ.`
    },
    so: {
      connecting: "⏳ Waxaa lagu xirmayaa Firebase...",
      synced: "🟢 Waa la mideeyay Firebase",
      pushing: "🔄 Waa la kaydinayaa...",
      empty: "☁️ Firebase waa diyaar — guji Midee",
      localOnly: "⚠️ Kayd maxalli ah keliya (gal Firebase)",
      errorPrefix: "⚠️ Khalad Firebase: ",
      toastPushing: "🔄 Waxaa la kaydinayaa isbeddellada Firebase...",
      toastSynced: (t) => `✅ Waa la kaydiyay oo la mideeyay (${t}) — qalabka oo dhan.`,
      toastLocalOnly: "⚠️ Waxaa lagu kaydiyay biraawsarkan keliya! Ku gal furaha Firebase si daruurta loogu kaydiyo.",
      toastErr: (c) => `⚠️ Mideynta way fashilantay (${c}). Isbeddelladaada waa la ilaaliyay — isku day mar kale.`,
      bannerLocalTitle: "Fadhi maxalli ah keliya (Firebase ma xirna)",
      bannerLocalDesc: "Isbeddelladu waxay ku jiraan biraawsarkan keliya. Ka bax oo ku gal «admin» ama iimaylkaaga iyo furaha Firebase.",
      bannerErrTitle: "Mideyntii u dambaysay way fashilantay",
      bannerErrDesc: (c) => `Isbeddelladaada gudaha waa la ilaaliyay. Khaladka: ${c}.`,
      btnRetry: "☁️ Isku day mar kale",
      snapRestored: "✅ Nuqulkii ugu dambeeyay ee xasilloon waa la soo celiyay!",
      snapMissing: "ℹ️ Weli ma jiro nuqul hore oo kaydsan.",
      oversized: (n) => `Fiiro: Qoraalka «${n}» wuxuu ka weyn yahay 950 KB. Yaree faylka oo mar kale kaydi.`
    },
    tr: {
      connecting: "⏳ Firebase'e bağlanılıyor...",
      synced: "🟢 Firebase ile eşitlendi",
      pushing: "🔄 Kaydediliyor ve eşitleniyor...",
      empty: "☁️ Firebase hazır — Tümünü Eşitle'ye tıklayın",
      localOnly: "⚠️ Yalnızca yerel (Firebase şifresiyle giriş yapın)",
      errorPrefix: "⚠️ Firebase hatası: ",
      toastPushing: "🔄 Değişiklikler Firebase'e kaydediliyor...",
      toastSynced: (t) => `✅ Kaydedildi ve eşitlendi (${t}) — tüm cihazlarda güncel.`,
      toastLocalOnly: "⚠️ Yalnızca bu tarayıcıya kaydedildi! Buluta kaydetmek için Firebase şifrenizle giriş yapın.",
      toastErr: (c) => `⚠️ Bulut eşitlemesi başarısız (${c}). Yerel değişiklikleriniz korundu — tekrar deneyin.`,
      bannerLocalTitle: "Yalnızca yerel oturum (Firebase Auth bağlı değil)",
      bannerLocalDesc: "Değişiklikler yalnızca bu tarayıcıda saklanır. Çıkış yapıp «admin» veya e-postanız ve Firebase şifrenizle giriş yapın.",
      bannerErrTitle: "Son bulut eşitlemesi başarısız oldu",
      bannerErrDesc: (c) => `Yerel değişiklikleriniz güvenle korundu. Hata: ${c}.`,
      btnRetry: "☁️ Bulut Eşitlemeyi Tekrar Dene",
      snapRestored: "✅ Son kararlı bulut yedeği geri yüklendi!",
      snapMissing: "ℹ️ Henüz önceki bir kararlı yedek bulunmuyor.",
      oversized: (n) => `Not: «${n}» içeriği 950 KB sınırını aşıyor. Dosya boyutunu küçültüp tekrar kaydedin.`
    },
    ku: {
      connecting: "⏳ Bi Firebase ve tê girêdan...",
      synced: "🟢 Bi Firebase re hevdem e",
      pushing: "🔄 Tê tomarkirin û hevdemkirin...",
      empty: "☁️ Firebase amade ye — Hemûyan Hevdem bike",
      localOnly: "⚠️ Tenê herêmî (bi şîfreya Firebase têkeve)",
      errorPrefix: "⚠️ Çewtiya Firebase: ",
      toastPushing: "🔄 Guhertin li Firebase têne tomarkirin...",
      toastSynced: (t) => `✅ Hat tomarkirin û hevdemkirin (${t}) — li hemû cîhazan.`,
      toastLocalOnly: "⚠️ Tenê di vê gerokê de hat tomarkirin! Ji bo ewrê bi şîfreya Firebase têkeve.",
      toastErr: (c) => `⚠️ Hevdemkirin têk çû (${c}). Guhertinên te yên herêmî parastî ne — dîsa biceribîne.`,
      bannerLocalTitle: "Rûniştina herêmî tenê (Firebase ne girêdayî ye)",
      bannerLocalDesc: "Guhertin tenê di vê gerokê de dimînin. Derkeve û bi «admin» an e-nameya xwe û şîfreya Firebase têkeve.",
      bannerErrTitle: "Hevdemkirina dawî ya ewrê têk çû",
      bannerErrDesc: (c) => `Guhertinên te yên herêmî parastî ne. Çewtî: ${c}.`,
      btnRetry: "☁️ Dîsa Hevdem bike",
      snapRestored: "✅ Kopiya dawî ya aram a ewrê hat vegerandin!",
      snapMissing: "ℹ️ Hêj kopiyeke berê nehatiye dîtin.",
      oversized: (n) => `Nîşe: «${n}» ji 950 KB mezintir e. Mezinahiya pelê kêm bike û dîsa tomar bike.`
    },
    ur: {
      connecting: "⏳ Firebase سے منسلک ہو رہا ہے...",
      synced: "🟢 Firebase کے ساتھ محفوظ اور ہم آہنگ",
      pushing: "🔄 محفوظ اور ہم آہنگ ہو رہا ہے...",
      empty: "☁️ Firebase تیار ہے — سب ہم آہنگ کریں",
      localOnly: "⚠️ صرف مقامی (Firebase پاس ورڈ سے لاگ ان کریں)",
      errorPrefix: "⚠️ Firebase خرابی: ",
      toastPushing: "🔄 تبدیلیاں Firebase کلاؤڈ پر محفوظ ہو رہی ہیں...",
      toastSynced: (t) => `✅ کامیابی سے محفوظ اور ہم آہنگ ہو گیا (${t}) — تمام آلات پر اپ ڈیٹ۔`,
      toastLocalOnly: "⚠️ صرف اس براؤزر میں محفوظ ہوا! کلاؤڈ پر محفوظ کرنے کے لیے Firebase پاس ورڈ سے لاگ ان کریں۔",
      toastErr: (c) => `⚠️ کلاؤڈ ہم آہنگی ناکام (${c})۔ آپ کی مقامی تبدیلیاں محفوظ ہیں — دوبارہ کوشش کریں۔`,
      bannerLocalTitle: "صرف مقامی سیشن (Firebase Auth منسلک نہیں)",
      bannerLocalDesc: "تبدیلیاں صرف اس براؤزر میں رہیں گی۔ لاگ آؤٹ کریں اور «admin» یا اپنے ای میل اور Firebase پاس ورڈ سے لاگ ان کریں۔",
      bannerErrTitle: "آخری کلاؤڈ ہم آہنگی ناکام رہی",
      bannerErrDesc: (c) => `آپ کی مقامی تبدیلیاں محفوظ رکھی گئی ہیں۔ خرابی: ${c}۔`,
      btnRetry: "☁️ دوبارہ ہم آہنگ کریں",
      snapRestored: "✅ آخری مستحکم کلاؤڈ بیک اپ بحال کر دیا گیا!",
      snapMissing: "ℹ️ ابھی تک کوئی سابقہ کلاؤڈ بیک اپ موجود نہیں۔",
      oversized: (n) => `نوٹ: «${n}» کا سائز 950 KB سے زیادہ ہے۔ فائل چھوٹی کر کے دوبارہ محفوظ کریں۔`
    },
    fa: {
      connecting: "⏳ در حال اتصال به Firebase...",
      synced: "🟢 ذخیره و همگام با Firebase",
      pushing: "🔄 در حال ذخیره و همگام‌سازی...",
      empty: "☁️ Firebase آماده است — همه را همگام کنید",
      localOnly: "⚠️ فقط ذخیره محلی (با رمز Firebase وارد شوید)",
      errorPrefix: "⚠️ خطای Firebase: ",
      toastPushing: "🔄 در حال ذخیره و همگام‌سازی با Firebase...",
      toastSynced: (t) => `✅ با موفقیت ذخیره و همگام شد (${t}) — روی همه دستگاه‌ها به‌روز شد.`,
      toastLocalOnly: "⚠️ فقط در این مرورگر ذخیره شد! برای ذخیره ابری با رمز عبور Firebase وارد شوید.",
      toastErr: (c) => `⚠️ همگام‌سازی ابری ناموفق بود (${c}). تغییرات محلی شما محفوظ است — دوباره تلاش کنید.`,
      bannerLocalTitle: "نشست محلی (بدون اتصال به Firebase Auth)",
      bannerLocalDesc: "تغییرات فقط در این مرورگر ذخیره می‌شود. خارج شوید و با «admin» یا ایمیل خود و رمز Firebase وارد شوید.",
      bannerErrTitle: "آخرین همگام‌سازی ابری ناموفق بود",
      bannerErrDesc: (c) => `تغییرات محلی شما محافظت شده و پاک نمی‌شوند. کد خطا: ${c}.`,
      btnRetry: "☁️ تلاش مجدد همگام‌سازی",
      snapRestored: "✅ آخرین نسخه پایدار ابری با موفقیت بازیابی شد!",
      snapMissing: "ℹ️ هنوز نسخه پشتیبان قبلی در ابر ثبت نشده است.",
      oversized: (n) => `توجه: حجم مطلب «${n}» بیش از 950 کیلوبایت است. حجم فایل را کم کرده و دوباره ذخیره کنید.`
    },
    ps: {
      connecting: "⏳ له Firebase سره نښلول کېږي...",
      synced: "🟢 له Firebase سره خوندي او همغږی شو",
      pushing: "🔄 ثبت او همغږي کېږي...",
      empty: "☁️ Firebase چمتو دی — ټول همغږي کړئ",
      localOnly: "⚠️ یوازې سیمه‌ییز (د Firebase پټنوم سره ننوځئ)",
      errorPrefix: "⚠️ د Firebase تېروتنه: ",
      toastPushing: "🔄 بدلونونه Firebase ته خوندي کېږي...",
      toastSynced: (t) => `✅ په بریالیتوب سره خوندي او همغږي شو (${t}) — پر ټولو وسایلو تازه شو.`,
      toastLocalOnly: "⚠️ یوازې په دې براوزر کې خوندي شو! د کلاوډ خوندي کولو لپاره د Firebase پټنوم سره ننوځئ.",
      toastErr: (c) => `⚠️ کلاوډ همغږي ناکامه شوه (${c}). ستاسو سیمه‌ییز بدلونونه خوندي دي — بیا هڅه وکړئ.`,
      bannerLocalTitle: "یوازې سیمه‌ییزه ناسته (Firebase Auth نه دی نښتی)",
      bannerLocalDesc: "بدلونونه یوازې په دې براوزر کې پاتې کېږي. ووځئ او د «admin» یا خپل برېښنالیک او Firebase پټنوم سره ننوځئ.",
      bannerErrTitle: "وروستۍ کلاوډ همغږي ناکامه شوه",
      bannerErrDesc: (c) => `ستاسو سیمه‌ییز بدلونونه خوندي ساتل شوي دي. تېروتنه: ${c}.`,
      btnRetry: "☁️ بیا همغږي هڅه وکړئ",
      snapRestored: "✅ وروستۍ باثباته کلاوډ نسخه بېرته راوستل شوه!",
      snapMissing: "ℹ️ تر اوسه کومه پخوانۍ کلاوډ نسخه نشته.",
      oversized: (n) => `یادونه: «${n}» له 950 KB لوی دی. فایل کوچنی کړئ او بیا یې ثبت کړئ.`
    }
  };

  function getLang() {
    return (window.NKS_UTILS && window.NKS_UTILS.getLang()) || localStorage.getItem("nks_lang") || "nb";
  }

  function tFb() {
    const l = getLang();
    return FB_I18N[l] || FB_I18N.nb;
  }

  function isDirty() {
    try { return sessionStorage.getItem(DIRTY_SESSION_KEY) === "1"; } catch { return false; }
  }

  function setDirty(flag) {
    try {
      if (flag) sessionStorage.setItem(DIRTY_SESSION_KEY, "1");
      else sessionStorage.removeItem(DIRTY_SESSION_KEY);
    } catch {}
  }

  function resolveAuthEmail(identifier) {
    const raw = String(identifier || "").trim().toLowerCase();
    if (!raw) return "";
    if (raw === "admin" || raw === SUPER_ADMIN_EMAIL) return SUPER_ADMIN_EMAIL;
    if (raw.includes("@")) return raw;
    const slug = raw.replace(/[^a-z0-9._-]/g, "");
    return slug ? `${slug}@${SUBADMIN_DOMAIN}` : "";
  }

  function isFirebaseAuthenticated() {
    try {
      return !!(window.firebase && typeof window.firebase.auth === "function" && window.firebase.auth().currentUser);
    } catch { return false; }
  }

  function isCurrentFbSuperAdmin() {
    try {
      const u = window.firebase && typeof window.firebase.auth === "function" && window.firebase.auth().currentUser;
      return !!(u && String(u.email || "").toLowerCase() === SUPER_ADMIN_EMAIL);
    } catch { return false; }
  }

  function ensureToastContainer() {
    let c = document.getElementById("nks-toast-container");
    if (!c) {
      c = document.createElement("div");
      c.id = "nks-toast-container";
      c.className = "nks-toast-container";
      c.setAttribute("aria-live", "polite");
      document.body.appendChild(c);
    }
    return c;
  }

  function showToast(message, type, durationMs, replaceEl) {
    const container = ensureToastContainer();
    const el = replaceEl && replaceEl.parentNode ? replaceEl : document.createElement("div");
    el.className = "nks-toast toast-" + (type || "info");
    el.innerHTML = `<span></span><button type="button" class="nks-toast-close" aria-label="Close">&times;</button>`;
    el.querySelector("span").textContent = message;
    el.querySelector(".nks-toast-close").addEventListener("click", () => {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
    if (!el.parentNode) container.appendChild(el);
    if (el._hideTimer) clearTimeout(el._hideTimer);
    if (durationMs && durationMs > 0) {
      el._hideTimer = setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, durationMs);
    }
    return el;
  }

  window.NKS_TOAST = showToast;

  function renderAdminSyncBanner() {
    const banner = document.getElementById("admin-cloud-sync-banner");
    if (!banner) return;
    const isAdminLogged = (sessionStorage.getItem("nks_admin_logged_in") === "1");
    if (!isAdminLogged) {
      banner.style.display = "none";
      banner.innerHTML = "";
      return;
    }
    const L = tFb();
    const esc = (window.NKS_UTILS && window.NKS_UTILS.escapeHtml) || (s => String(s || ""));
    if (!isFirebaseAuthenticated()) {
      banner.style.display = "flex";
      banner.className = "admin-cloud-warn-banner is-warn";
      banner.innerHTML = `<div><strong>⚠️ ${esc(L.bannerLocalTitle)}</strong><div style="font-size:0.81rem;margin-top:2px;">${esc(L.bannerLocalDesc)}</div></div>`;
      return;
    }
    if (lastStatus === "error" || isDirty()) {
      banner.style.display = "flex";
      banner.className = "admin-cloud-warn-banner is-error";
      const descTxt = typeof L.bannerErrDesc === "function" ? L.bannerErrDesc(lastErrorMsg || "network/rules") : "";
      banner.innerHTML = `
        <div><strong>⚠️ ${esc(L.bannerErrTitle)}</strong><div style="font-size:0.81rem;margin-top:2px;">${esc(descTxt)}</div></div>
        <button type="button" class="btn btn-gold btn-sm" id="btn-retry-cloud-sync">${esc(L.btnRetry)}</button>`;
      const rb = document.getElementById("btn-retry-cloud-sync");
      if (rb) rb.addEventListener("click", () => { pushAllToCloud(true); });
      return;
    }
    banner.style.display = "none";
    banner.innerHTML = "";
  }

  function updateStatusBadge(state, detail) {
    lastStatus = state;
    if (detail !== undefined) lastErrorMsg = detail;
    const badge = document.getElementById("firebase-sync-badge");
    const pushBtn = document.getElementById("btn-admin-cloud-push");
    if (pushBtn) pushBtn.disabled = (state === "pushing");
    if (badge) {
      const L = tFb();
      const timeSuffix = lastSyncClock ? ` • ${lastSyncClock}` : "";
      const styles = {
        connecting: { bg: "#e8f1f8", fg: "#0b2239", txt: L.connecting },
        synced:     { bg: "#d1fae5", fg: "#065f46", txt: L.synced + timeSuffix },
        pushing:    { bg: "#fef3c7", fg: "#92400e", txt: L.pushing },
        empty:      { bg: "#e0f2fe", fg: "#075985", txt: L.empty },
        local_only: { bg: "#fef3c7", fg: "#92400e", txt: L.localOnly },
        error:      { bg: "#fee2e2", fg: "#991b1b", txt: L.errorPrefix + (detail || "") }
      };
      const st = styles[state] || styles.connecting;
      badge.style.background = st.bg;
      badge.style.color = st.fg;
      badge.textContent = st.txt;
    }
    renderAdminSyncBanner();
  }

  function sanitizeId(id) {
    return String(id || ("item_" + Date.now())).replace(/[\/.#$\[\]]/g, "_");
  }

  function getSafePublicSettings(rawSettings) {
    if (window.NKS_UTILS && typeof window.NKS_UTILS.sanitizePublicSettings === "function") {
      return window.NKS_UTILS.sanitizePublicSettings(rawSettings || {});
    }
    const clone = JSON.parse(JSON.stringify(rawSettings || {}));
    delete clone.adminUsers;
    delete clone.adminActivityLog;
    delete clone.smsApiKey;
    delete clone.smsApiSecret;
    delete clone.smsToken;
    delete clone.smsPassword;
    delete clone.vippsClientSecret;
    delete clone.vippsSubscriptionKey;
    delete clone.bankIdClientSecret;
    return clone;
  }

  function applyCloudStateToStore(forceApply) {
    if (!window.NKS_STORE || typeof window.NKS_STORE.applyCloudUpdate !== "function") return;
    if (!hasCloudMeta) return;
    const isAdminSession = sessionStorage.getItem("nks_admin_logged_in") === "1";
    if (!forceApply && isAdminSession && (pushing || isDirty())) {
      return;
    }

    const meta = lastCloudMeta || {};
    const patch = {
      _cloudUpdatedAt: meta.updatedAt || new Date().toISOString()
    };

    if (Array.isArray(meta.ticker)) patch.ticker = meta.ticker;
    if (Array.isArray(meta.customWisdom)) patch.customWisdom = meta.customWisdom;
    if (meta.quranSchool) patch.quranSchool = meta.quranSchool;
    if (Array.isArray(meta.board)) patch.board = meta.board;
    if (meta.settings) patch.settings = meta.settings;
    if (meta.communitySection) patch.communitySection = meta.communitySection;
    if (meta.visibility) patch.visibility = meta.visibility;
    if (meta.staticPages) patch.staticPages = meta.staticPages;
    if (Array.isArray(meta.greetings)) patch.greetings = meta.greetings;

    const newsOrder = Array.isArray(meta.newsOrder) ? meta.newsOrder : [];
    const newsList = [];
    const seenNews = new Set();
    newsOrder.forEach(id => {
      if (cloudNewsMap[id]) {
        newsList.push(cloudNewsMap[id]);
        seenNews.add(id);
      }
    });
    Object.keys(cloudNewsMap).forEach(id => {
      if (!seenNews.has(id)) newsList.push(cloudNewsMap[id]);
    });
    if (newsList.length || (newsOrder.length === 0 && meta.hasNewsCollection)) {
      patch.news = newsList;
    }

    const photoOrder = Array.isArray(meta.photoOrder) ? meta.photoOrder : [];
    const videoOrder = Array.isArray(meta.videoOrder) ? meta.videoOrder : [];
    const photos = [], videos = [];
    const seenGal = new Set();

    photoOrder.forEach(id => {
      const key = "p_" + sanitizeId(id);
      if (cloudGalleryMap[key]) { photos.push(cloudGalleryMap[key]); seenGal.add(key); }
    });
    videoOrder.forEach(id => {
      const key = "v_" + sanitizeId(id);
      if (cloudGalleryMap[key]) { videos.push(cloudGalleryMap[key]); seenGal.add(key); }
    });
    Object.keys(cloudGalleryMap).forEach(k => {
      if (seenGal.has(k)) return;
      const item = cloudGalleryMap[k];
      if (item._kind === "video") videos.push(item);
      else photos.push(item);
    });

    if (meta.hasGalleryCollection) {
      patch.gallery = {
        photos: photos.map(({ _kind, ...rest }) => rest),
        videos: videos.map(({ _kind, ...rest }) => rest)
      };
    }

    window.NKS_STORE.applyCloudUpdate(patch);
  }

  let _realtimeStarted = false;
  let _galleryLoadedOnce = false;
  let _galleryLoadPromise = null;
  const PUB_CACHE_KEY = "nks_fb_pub_cache_v1";
  const PUB_CACHE_TTL_MS = 10 * 60 * 1000;

  function readPublicSessionCache() {
    try {
      const raw = sessionStorage.getItem(PUB_CACHE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || typeof obj.ts !== "number" || (Date.now() - obj.ts) > PUB_CACHE_TTL_MS) return null;
      return obj;
    } catch { return null; }
  }

  function writePublicSessionCache() {
    try {
      if (!hasCloudMeta || !lastCloudMeta) return;
      sessionStorage.setItem(PUB_CACHE_KEY, JSON.stringify({
        ts: Date.now(),
        meta: lastCloudMeta,
        news: cloudNewsMap
      }));
    } catch {}
  }

  function loadPublicOnceSparkOptimized() {
    if (!db) return Promise.resolve();
    const cached = readPublicSessionCache();
    if (cached && cached.meta) {
      hasCloudMeta = true;
      lastCloudMeta = cached.meta;
      cloudNewsMap = cached.news || {};
      if (!pushing) {
        applyCloudStateToStore(false);
        if (!isDirty()) updateStatusBadge("synced");
      }
      return Promise.resolve();
    }
    return Promise.all([
      db.collection(COL_META).doc(DOC_META).get(),
      db.collection(COL_NEWS).get()
    ]).then(([metaDoc, newsSnap]) => {
      if (metaDoc && metaDoc.exists) {
        hasCloudMeta = true;
        lastCloudMeta = metaDoc.data();
      } else {
        hasCloudMeta = false;
      }
      const nextMap = {};
      if (newsSnap) {
        newsSnap.forEach((doc) => {
          const d = doc.data();
          if (d && d.id) nextMap[d.id] = d;
        });
      }
      cloudNewsMap = nextMap;
      if (hasCloudMeta) {
        writePublicSessionCache();
        if (!pushing) {
          applyCloudStateToStore(false);
          if (!isDirty()) updateStatusBadge("synced");
        }
      } else if (!isDirty()) {
        updateStatusBadge("empty");
      }
    }).catch((err) => {
      console.warn("Firebase public load error:", err);
      updateStatusBadge("error", err && err.code ? err.code : "Firestore");
    });
  }

  function ensureGalleryLoaded() {
    if (!db || _galleryLoadedOnce || _realtimeStarted) return Promise.resolve(false);
    if (_galleryLoadPromise) return _galleryLoadPromise;
    _galleryLoadPromise = db.collection(COL_GALLERY).get().then((snap) => {
      const nextMap = {};
      snap.forEach((doc) => {
        nextMap[doc.id] = doc.data();
      });
      cloudGalleryMap = nextMap;
      _galleryLoadedOnce = true;
      if (!pushing && hasCloudMeta) {
        applyCloudStateToStore(false);
      }
      return true;
    }).catch((err) => {
      console.warn("Firebase lazy gallery error:", err);
      _galleryLoadPromise = null;
      return false;
    });
    return _galleryLoadPromise;
  }

  function startListeners() {
    if (!db || _realtimeStarted) return;
    _realtimeStarted = true;
    _galleryLoadedOnce = true;

    db.collection(COL_META).doc(DOC_META).onSnapshot(
      (doc) => {
        if (doc.exists) {
          hasCloudMeta = true;
          lastCloudMeta = doc.data();
          writePublicSessionCache();
          if (!pushing) {
            applyCloudStateToStore(false);
            if (!isDirty()) updateStatusBadge("synced");
          }
        } else {
          hasCloudMeta = false;
          if (!isDirty()) updateStatusBadge("empty");
        }
      },
      (err) => {
        console.warn("Firebase meta listener error:", err);
        updateStatusBadge("error", err && err.code ? err.code : "Firestore");
      }
    );

    db.collection(COL_NEWS).onSnapshot(
      (snap) => {
        const nextMap = {};
        snap.forEach((doc) => {
          const d = doc.data();
          if (d && d.id) nextMap[d.id] = d;
        });
        cloudNewsMap = nextMap;
        writePublicSessionCache();
        if (!pushing && hasCloudMeta) {
          applyCloudStateToStore(false);
        }
      },
      (err) => {
        console.warn("Firebase news listener error:", err);
      }
    );

    db.collection(COL_GALLERY).onSnapshot(
      (snap) => {
        const nextMap = {};
        snap.forEach((doc) => {
          nextMap[doc.id] = doc.data();
        });
        cloudGalleryMap = nextMap;
        if (!pushing && hasCloudMeta) {
          applyCloudStateToStore(false);
        }
      },
      (err) => {
        console.warn("Firebase gallery listener error:", err);
      }
    );
  }

  async function saveLastStableSnapshotIfSuper() {
    if (!db || !lastCloudMeta || !isCurrentFbSuperAdmin()) return;
    const now = Date.now();
    if ((now - lastSnapshotSavedAt) < 180000) return;
    try {
      await db.collection(COL_PRIVATE).doc("last_stable_snapshot").set({
        savedAt: new Date().toISOString(),
        meta: JSON.parse(JSON.stringify(lastCloudMeta))
      });
      lastSnapshotSavedAt = now;
    } catch {}
  }

  async function restoreLastSnapshot() {
    const L = tFb();
    if (!db || !isCurrentFbSuperAdmin()) return { ok: false, reason: "auth" };
    try {
      const snap = await db.collection(COL_PRIVATE).doc("last_stable_snapshot").get();
      if (!snap.exists || !snap.data() || !snap.data().meta) {
        showToast(L.snapMissing, "info", 4500);
        return { ok: false, reason: "empty" };
      }
      const prevMeta = JSON.parse(JSON.stringify(snap.data().meta));
      prevMeta.updatedAt = new Date().toISOString();
      prevMeta.updatedBy = CLIENT_ID;
      pushing = true;
      updateStatusBadge("pushing");
      await db.collection(COL_META).doc(DOC_META).set(prevMeta);
      lastCloudMeta = prevMeta;
      hasCloudMeta = true;
      setDirty(false);
      pushing = false;
      applyCloudStateToStore(true);
      const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
      lastSyncClock = nowTime.slice(0, 5);
      updateStatusBadge("synced");
      showToast(L.snapRestored, "success", 5500);
      return { ok: true };
    } catch (err) {
      pushing = false;
      const code = (err && err.code) || "error";
      updateStatusBadge("error", code);
      showToast(L.toastErr(code), "error", 7000);
      return { ok: false, reason: code };
    }
  }

  async function pushMetaPatchToCloud(scopes) {
    if (!db || !ready || !window.NKS_STORE) return { ok: false, reason: "offline" };
    const L = tFb();
    if (!isFirebaseAuthenticated()) {
      setDirty(true);
      updateStatusBadge("local_only");
      activeSyncToast = showToast(L.toastLocalOnly, "warn", 6500, activeSyncToast);
      return { ok: false, reason: "local_only" };
    }
    const store = window.NKS_STORE.get();
    if (!store) return { ok: false, reason: "no_store" };

    pushing = true;
    updateStatusBadge("pushing");
    activeSyncToast = showToast(L.toastPushing, "info", 0, activeSyncToast);

    try {
      await saveLastStableSnapshotIfSuper();
      const nowIso = new Date().toISOString();
      const patchObj = {
        updatedAt: nowIso,
        updatedBy: CLIENT_ID
      };
      const arr = Array.isArray(scopes) ? scopes : [scopes || "meta"];
      const allMeta = arr.includes("meta");
      const want = (k) => allMeta || arr.includes(k);

      if (want("visibility")) patchObj.visibility = store.visibility || null;
      if (want("ticker")) patchObj.ticker = store.ticker || [];
      if (want("customWisdom")) patchObj.customWisdom = store.customWisdom || [];
      if (want("quranSchool")) patchObj.quranSchool = store.quranSchool || {};
      if (want("board")) patchObj.board = store.board || [];
      if (want("settings")) patchObj.settings = getSafePublicSettings(store.settings || {});
      if (want("communitySection")) patchObj.communitySection = store.communitySection || null;
      if (want("staticPages")) patchObj.staticPages = store.staticPages || {};
      if (want("greetings")) patchObj.greetings = store.greetings || [];

      const cleanPatch = JSON.parse(JSON.stringify(patchObj));
      await db.collection(COL_META).doc(DOC_META).set(cleanPatch, { merge: true });
      hasCloudMeta = true;
      lastCloudMeta = { ...(lastCloudMeta || {}), ...cleanPatch };
      setDirty(false);
      pushing = false;

      const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
      lastSyncClock = nowTime.slice(0, 5);
      updateStatusBadge("synced");
      activeSyncToast = showToast(L.toastSynced(nowTime), "success", 5000, activeSyncToast);
      return { ok: true, time: nowTime };
    } catch (err) {
      pushing = false;
      setDirty(true);
      console.error("Firebase atomic patch error:", err);
      const code = (err && err.code) || (err && err.message) || "error";
      updateStatusBadge("error", code);
      activeSyncToast = showToast(L.toastErr(code), "error", 9500, activeSyncToast);
      return { ok: false, reason: code };
    }
  }

  async function pushAllToCloud(showAlertOnSuccess) {
    if (!db || !ready || !window.NKS_STORE) return { ok: false, reason: "offline" };
    const L = tFb();
    if (!isFirebaseAuthenticated()) {
      setDirty(true);
      updateStatusBadge("local_only");
      activeSyncToast = showToast(L.toastLocalOnly, "warn", 7000, activeSyncToast);
      return { ok: false, reason: "local_only" };
    }
    const store = window.NKS_STORE.get();
    if (!store) return { ok: false, reason: "no_store" };

    pushing = true;
    updateStatusBadge("pushing");
    activeSyncToast = showToast(L.toastPushing, "info", 0, activeSyncToast);

    try {
      await saveLastStableSnapshotIfSuper();
      const nowIso = new Date().toISOString();
      const newsArr = Array.isArray(store.news) ? store.news : [];
      const photosArr = (store.gallery && Array.isArray(store.gallery.photos)) ? store.gallery.photos : [];
      const videosArr = (store.gallery && Array.isArray(store.gallery.videos)) ? store.gallery.videos : [];

      const desiredNewsDocIds = new Set();
      for (const item of newsArr) {
        const docId = sanitizeId(item.id);
        desiredNewsDocIds.add(docId);
        const cleanItem = JSON.parse(JSON.stringify(item));
        const byteLen = new Blob([JSON.stringify(cleanItem)]).size;
        if (byteLen > 950000) {
          const itemTitle = (window.NKS_UTILS && window.NKS_UTILS.pickLang(item.title, getLang())) || item.id;
          alert(L.oversized(itemTitle));
          continue;
        }
        await db.collection(COL_NEWS).doc(docId).set(cleanItem);
        cloudNewsMap[item.id] = cleanItem;
      }

      const existingNewsSnap = await db.collection(COL_NEWS).get();
      for (const d of existingNewsSnap.docs) {
        if (!desiredNewsDocIds.has(d.id)) {
          await db.collection(COL_NEWS).doc(d.id).delete();
        }
      }

      const desiredGalDocIds = new Set();
      for (const p of photosArr) {
        const docId = "p_" + sanitizeId(p.id);
        desiredGalDocIds.add(docId);
        const cleanP = { ...JSON.parse(JSON.stringify(p)), _kind: "photo" };
        if (new Blob([JSON.stringify(cleanP)]).size <= 950000) {
          await db.collection(COL_GALLERY).doc(docId).set(cleanP);
          cloudGalleryMap[docId] = cleanP;
        }
      }
      for (const v of videosArr) {
        const docId = "v_" + sanitizeId(v.id);
        desiredGalDocIds.add(docId);
        const cleanV = { ...JSON.parse(JSON.stringify(v)), _kind: "video" };
        await db.collection(COL_GALLERY).doc(docId).set(cleanV);
        cloudGalleryMap[docId] = cleanV;
      }

      const existingGalSnap = await db.collection(COL_GALLERY).get();
      for (const d of existingGalSnap.docs) {
        if (!desiredGalDocIds.has(d.id)) {
          await db.collection(COL_GALLERY).doc(d.id).delete();
        }
      }

      const metaPayload = JSON.parse(JSON.stringify({
        updatedAt: nowIso,
        updatedBy: CLIENT_ID,
        hasNewsCollection: true,
        hasGalleryCollection: true,
        newsOrder: newsArr.map(n => n.id),
        photoOrder: photosArr.map(p => p.id),
        videoOrder: videosArr.map(v => v.id),
        ticker: store.ticker || [],
        customWisdom: store.customWisdom || [],
        quranSchool: store.quranSchool || {},
        board: store.board || [],
        settings: getSafePublicSettings(store.settings || {}),
        communitySection: store.communitySection || null,
        visibility: store.visibility || null,
        staticPages: store.staticPages || {},
        greetings: store.greetings || []
      }));

      await db.collection(COL_META).doc(DOC_META).set(metaPayload);
      hasCloudMeta = true;
      lastCloudMeta = metaPayload;
      setDirty(false);
      pushing = false;

      const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
      lastSyncClock = nowTime.slice(0, 5);
      updateStatusBadge("synced");
      activeSyncToast = showToast(L.toastSynced(nowTime), "success", 6000, activeSyncToast);
      return { ok: true, time: nowTime };
    } catch (err) {
      pushing = false;
      setDirty(true);
      console.error("Firebase push error:", err);
      const code = (err && err.code) || (err && err.message) || "error";
      updateStatusBadge("error", code);
      activeSyncToast = showToast(L.toastErr(code), "error", 10000, activeSyncToast);
      return { ok: false, reason: code };
    }
  }

  function schedulePush(scope) {
    if (!ready) return;
    setDirty(true);
    if (!isFirebaseAuthenticated()) {
      updateStatusBadge("local_only");
      const L = tFb();
      activeSyncToast = showToast(L.toastLocalOnly, "warn", 5500, activeSyncToast);
      return;
    }
    const scopesToAdd = Array.isArray(scope) ? scope : [scope || "all"];
    scopesToAdd.forEach(s => pendingScopes.add(s));

    if (pushTimer) clearTimeout(pushTimer);
    updateStatusBadge("pushing");
    pushTimer = setTimeout(() => {
      const batch = Array.from(pendingScopes);
      pendingScopes.clear();
      if (!batch.length || batch.includes("all") || batch.includes("news") || batch.includes("gallery")) {
        pushAllToCloud(false);
      } else {
        pushMetaPatchToCloud(batch);
      }
    }, 350);
  }

  async function pushNow(scope) {
    if (pushTimer) { clearTimeout(pushTimer); pushTimer = null; }
    pendingScopes.clear();
    const arr = Array.isArray(scope) ? scope : [scope || "all"];
    if (arr.includes("all") || arr.includes("news") || arr.includes("gallery")) {
      return await pushAllToCloud(true);
    }
    return await pushMetaPatchToCloud(arr);
  }

  async function provisionSubAdmin(opts) {
    if (!db || !isCurrentFbSuperAdmin()) {
      return { ok: false, reason: "not_super_firebase" };
    }
    const username = String(opts.username || "").trim();
    const authEmail = resolveAuthEmail(username);
    const displayName = String(opts.displayName || username).trim();
    const permissions = Array.isArray(opts.permissions) ? opts.permissions.filter(k => k !== "adm-users") : [];
    const active = opts.active !== false;
    let uid = opts.existingUid || "";

    if (!uid && opts.password && window.firebase && typeof window.firebase.initializeApp === "function") {
      const secName = "nks_prov_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      let secApp = null;
      try {
        secApp = window.firebase.initializeApp(FIREBASE_CONFIG, secName);
        const secAuth = secApp.auth();
        const cred = await secAuth.createUserWithEmailAndPassword(authEmail, opts.password);
        uid = (cred && cred.user && cred.user.uid) || "";
        if (uid && displayName && cred.user.updateProfile) {
          try { await cred.user.updateProfile({ displayName }); } catch {}
        }
        try { await secAuth.signOut(); } catch {}
      } catch (e) {
        const code = (e && e.code) || "auth_error";
        if (secApp) { try { await secApp.delete(); } catch {} }
        return { ok: false, reason: code, authEmail };
      }
      if (secApp) { try { await secApp.delete(); } catch {} }
    }

    if (uid) {
      try {
        await db.collection(COL_ADMINS).doc(uid).set({
          uid,
          username,
          authEmail,
          displayName,
          permissions,
          active,
          updatedAt: new Date().toISOString()
        }, { merge: true });
      } catch (e) {
        return { ok: false, reason: (e && e.code) || "firestore_error", uid, authEmail };
      }
    }
    return { ok: !!uid, uid, authEmail };
  }

  async function updateSubAdminStatus(uid, active, permissions, displayName) {
    if (!db || !uid || !isCurrentFbSuperAdmin()) return false;
    try {
      const patch = { active: active !== false, updatedAt: new Date().toISOString() };
      if (Array.isArray(permissions)) patch.permissions = permissions.filter(k => k !== "adm-users");
      if (displayName) patch.displayName = displayName;
      await db.collection(COL_ADMINS).doc(uid).set(patch, { merge: true });
      return true;
    } catch { return false; }
  }

  async function deleteSubAdmin(uid) {
    if (!db || !uid || !isCurrentFbSuperAdmin()) return false;
    try {
      await db.collection(COL_ADMINS).doc(uid).delete();
      return true;
    } catch { return false; }
  }

  // Super-Admin password reset for delegated sub-admins via isolated secondary Firebase app
  // Never signs out the active Super-Admin session.
  async function resetSubAdminPassword(opts) {
    if (!db || !isCurrentFbSuperAdmin()) {
      return { ok: false, reason: "not_super_firebase" };
    }
    const username = String((opts && opts.username) || "").trim();
    const authEmail = String((opts && opts.authEmail) || resolveAuthEmail(username)).trim().toLowerCase();
    const oldPassword = String((opts && opts.oldPassword) || "").trim();
    const newPassword = String((opts && opts.newPassword) || "").trim();
    const existingUid = String((opts && opts.existingUid) || "").trim();
    if (!authEmail || !newPassword) return { ok: false, reason: "missing_params" };

    if (!window.firebase || typeof window.firebase.initializeApp !== "function") {
      return { ok: false, reason: "offline" };
    }

    const secName = "nks_rst_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
    let secApp = null;
    try {
      secApp = window.firebase.initializeApp(FIREBASE_CONFIG, secName);
      const secAuth = secApp.auth();
      let uid = existingUid;

      if (oldPassword) {
        try {
          const cred = await secAuth.signInWithEmailAndPassword(authEmail, oldPassword);
          if (cred && cred.user) {
            uid = cred.user.uid || uid;
            await cred.user.updatePassword(newPassword);
            try { await secAuth.signOut(); } catch {}
            try { await secApp.delete(); } catch {}
            return { ok: true, mode: "firebase_updated", uid, authEmail };
          }
        } catch (signErr) {
          const code = (signErr && signErr.code) || "";
          // If account did not yet exist in Firebase Auth, provision it directly!
          if (code === "auth/user-not-found" || code === "auth/invalid-credential") {
            try {
              const created = await secAuth.createUserWithEmailAndPassword(authEmail, newPassword);
              uid = (created && created.user && created.user.uid) || uid;
              if (uid) {
                await db.collection(COL_ADMINS).doc(uid).set({
                  uid,
                  username,
                  authEmail,
                  displayName: (opts && opts.displayName) || username,
                  permissions: Array.isArray(opts && opts.permissions) ? opts.permissions.filter(k => k !== "adm-users") : [],
                  active: (opts && opts.active) !== false,
                  updatedAt: new Date().toISOString()
                }, { merge: true });
              }
              try { await secAuth.signOut(); } catch {}
              try { await secApp.delete(); } catch {}
              return { ok: true, mode: "firebase_created", uid, authEmail };
            } catch (createErr) {
              try { await secApp.delete(); } catch {}
              return { ok: false, reason: (createErr && createErr.code) || code || "auth_error", uid, authEmail };
            }
          }
          try { await secApp.delete(); } catch {}
          return { ok: false, reason: code || "auth_error", uid, authEmail };
        }
      } else if (!existingUid) {
        try {
          const created = await secAuth.createUserWithEmailAndPassword(authEmail, newPassword);
          uid = (created && created.user && created.user.uid) || "";
          if (uid) {
            await db.collection(COL_ADMINS).doc(uid).set({
              uid,
              username,
              authEmail,
              displayName: (opts && opts.displayName) || username,
              permissions: Array.isArray(opts && opts.permissions) ? opts.permissions.filter(k => k !== "adm-users") : [],
              active: (opts && opts.active) !== false,
              updatedAt: new Date().toISOString()
            }, { merge: true });
          }
          try { await secAuth.signOut(); } catch {}
          try { await secApp.delete(); } catch {}
          return { ok: true, mode: "firebase_created", uid, authEmail };
        } catch (ce) {
          try { await secApp.delete(); } catch {}
          return { ok: false, reason: (ce && ce.code) || "needs_old_password", uid, authEmail };
        }
      }

      try { await secApp.delete(); } catch {}
      return { ok: false, reason: "needs_old_password", uid, authEmail };
    } catch (err) {
      if (secApp) { try { await secApp.delete(); } catch {} }
      return { ok: false, reason: (err && err.code) || "error", authEmail };
    }
  }

  async function saveAdminRegistryPrivate(usersList) {
    if (!db || !isCurrentFbSuperAdmin()) return false;
    try {
      await db.collection(COL_PRIVATE).doc("admin_registry").set({
        updatedAt: new Date().toISOString(),
        users: JSON.parse(JSON.stringify(Array.isArray(usersList) ? usersList : []))
      });
      return true;
    } catch { return false; }
  }

  async function loadAdminRegistryPrivate() {
    if (!db || !isCurrentFbSuperAdmin()) return null;
    try {
      const doc = await db.collection(COL_PRIVATE).doc("admin_registry").get();
      if (doc.exists && doc.data() && Array.isArray(doc.data().users)) {
        return doc.data().users;
      }
    } catch {}
    return null;
  }

  async function fetchMyAdminProfile(uid) {
    if (!db || !uid) return null;
    try {
      const doc = await db.collection(COL_ADMINS).doc(uid).get();
      return doc.exists ? doc.data() : null;
    } catch { return null; }
  }

  async function syncAuditLogPrivate(entries) {
    if (!db || !isCurrentFbSuperAdmin()) return false;
    try {
      await db.collection(COL_PRIVATE).doc("audit_log").set({
        updatedAt: new Date().toISOString(),
        entries: JSON.parse(JSON.stringify((Array.isArray(entries) ? entries : []).slice(0, 50)))
      });
      return true;
    } catch { return false; }
  }

  async function loadAuditLogPrivate() {
    if (!db || !isCurrentFbSuperAdmin()) return null;
    try {
      const doc = await db.collection(COL_PRIVATE).doc("audit_log").get();
      if (doc.exists && doc.data() && Array.isArray(doc.data().entries)) {
        return doc.data().entries;
      }
    } catch {}
    return null;
  }

  async function sendPasswordReset(identifier) {
    if (!window.firebase || typeof window.firebase.auth !== "function") {
      return { ok: false, reason: "offline" };
    }
    const raw = String(identifier || "").trim().toLowerCase();
    const targetEmail = (raw === "admin") ? SUPER_ADMIN_EMAIL : raw;
    if (!targetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail) || targetEmail.endsWith("@" + SUBADMIN_DOMAIN)) {
      return { ok: false, reason: "invalid_email" };
    }
    try {
      await window.firebase.auth().sendPasswordResetEmail(targetEmail);
      return { ok: true, email: targetEmail };
    } catch (e) {
      return { ok: false, reason: (e && e.code) || "error", email: targetEmail };
    }
  }

  function initFirebase() {
    if (typeof window.firebase === "undefined") {
      updateStatusBadge("error", "SDK offline");
      return;
    }
    try {
      mainApp = window.firebase.apps && window.firebase.apps.length
        ? window.firebase.app()
        : window.firebase.initializeApp(FIREBASE_CONFIG);
      db = window.firebase.firestore(mainApp);
      ready = true;
      updateStatusBadge("connecting");
      loadPublicOnceSparkOptimized();

      if (typeof window.firebase.auth === "function") {
        window.firebase.auth().onAuthStateChanged((user) => {
          if (user) startListeners();
          renderAdminSyncBanner();
          if (user && String(user.email || "").toLowerCase() === SUPER_ADMIN_EMAIL) {
            loadAdminRegistryPrivate().then((cloudUsers) => {
              if (cloudUsers && window.__NKS_ADM_BRIDGE && typeof window.__NKS_ADM_BRIDGE.setAdminUsers === "function") {
                const localUsers = window.__NKS_ADM_BRIDGE.getAdminUsers ? window.__NKS_ADM_BRIDGE.getAdminUsers() : [];
                if (cloudUsers.length >= localUsers.length || cloudUsers.some(cu => cu && cu.vaultPw)) {
                  const byId = new Map(localUsers.map(u => [u && u.id, u]));
                  const mergedUsers = cloudUsers.map(cu => ({ ...(byId.get(cu && cu.id) || {}), ...cu }));
                  localUsers.forEach(lu => {
                    if (lu && !mergedUsers.some(mu => mu && mu.id === lu.id)) mergedUsers.push(lu);
                  });
                  window.__NKS_ADM_BRIDGE.setAdminUsers(mergedUsers);
                  if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.refreshUsersTab === "function") {
                    window.__NKS_ADM_UI.refreshUsersTab();
                  }
                }
              }
            });
            loadAuditLogPrivate().then((cloudLog) => {
              const st = window.NKS_STORE && window.NKS_STORE.get ? window.NKS_STORE.get() : null;
              if (st && cloudLog && cloudLog.length && (!Array.isArray(st.adminActivityLog) || cloudLog.length > st.adminActivityLog.length)) {
                st.adminActivityLog = cloudLog;
              }
            });
          }
        });
      }
    } catch (e) {
      console.error("Firebase init failed:", e);
      updateStatusBadge("error", e.message || "init");
    }
  }

  window.NKS_FIREBASE = {
    SUPER_ADMIN_EMAIL,
    SUBADMIN_DOMAIN,
    resolveAuthEmail,
    isReady: () => ready,
    isAuthenticated: isFirebaseAuthenticated,
    isSuperAdminAuth: isCurrentFbSuperAdmin,
    hasUnsyncedLocalEdits: isDirty,
    schedulePush,
    pushNow,
    pushAll: (showAlert) => pushAllToCloud(!!showAlert),
    restoreLastSnapshot,
    provisionSubAdmin,
    updateSubAdminStatus,
    deleteSubAdmin,
    resetSubAdminPassword,
    saveAdminRegistryPrivate,
    loadAdminRegistryPrivate,
    fetchMyAdminProfile,
    syncAuditLogPrivate,
    loadAuditLogPrivate,
    sendPasswordReset,
    ensureGalleryLoaded,
    refreshBadge: () => updateStatusBadge(lastStatus, lastErrorMsg)
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFirebase);
  } else {
    initFirebase();
  }
})();
