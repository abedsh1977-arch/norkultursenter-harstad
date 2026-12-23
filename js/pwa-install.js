/* ==========================================================================
   NOR KULTURSENTER HARSTAD — SMART PWA INSTALL & OFFLINE RESILIENCE (v10.97)
   - Captures native Android/Desktop `beforeinstallprompt` for 1-tap install
   - Dedicated 9-language visual guide for iPhone/iPad (Safari Share -> Home Screen)
   - Auto-hides install button when running inside installed standalone app
   - Non-intrusive 9-language offline status pill (prayer times & core info offline)
   - Strictly CSP-safe (zero inline scripts or handlers)
   ========================================================================== */
(function () {
  const PWA_I18N = {
    nb: {
      btnTop: "Installer app",
      btnFooter: "📲 Last ned / installer appen",
      modalTitle: "📲 Installer Nor Kultursenter-appen",
      subtitle: "Få rask tilgang til bønnetider i Harstad, månedstabell, nyheter og guider direkte fra hjemskjermen – fungerer også uten nett.",
      badgeInstalled: "✅ Appen er allerede installert på denne enheten!",
      badgeReady: "⚡ Klar for direkte installasjon med ett klikk",
      btnInstallNow: "📲 Installer appen nå",
      installing: "⏳ Starter installasjon...",
      installedToast: "✅ Nor Kultursenter-appen er installert på hjemskjermen!",
      benefitsTitle: "Hvorfor installere appen?",
      benefits: [
        "🕌 Rask åpning fra hjemskjermen i fullskjerm uten nettleserlinje.",
        "📶 Bønnetider i Harstad og grunnleggende informasjon fungerer også uten internett.",
        "🔄 Oppdaterer seg automatisk uten behov for manuell nedlasting."
      ],
      iosTitle: "🍎 Slik installerer du på iPhone / iPad (Safari)",
      iosSteps: [
        "1. Trykk på Del-ikonet (⬆️) nederst eller øverst i Safari.",
        "2. Bla ned og velg «Legg til på Hjem-skjerm» (➕).",
        "3. Trykk «Legg til» øverst til høyre – appikonet vises umiddelbart."
      ],
      androidTitle: "🤖 Slik installerer du på Android / PC",
      androidSteps: [
        "1. Åpne nettlesermenyen (⋮) øverst til høyre i Chrome eller Edge.",
        "2. Velg «Installer app» eller «Legg til på startskjermen».",
        "3. Bekreft «Installer» – appen åpnes deretter som en vanlig mobilapp."
      ],
      offlineBanner: "📶 Du er frakoblet — bønnetider for Harstad og lagret innhold er fortsatt tilgjengelig.",
      backOnlineToast: "🟢 Tilkoblingen er tilbake!"
    },
    en: {
      btnTop: "Install App",
      btnFooter: "📲 Download / Install App",
      modalTitle: "📲 Install Nor Kultursenter App",
      subtitle: "Access Harstad prayer times, monthly schedules, news, and guides straight from your home screen — even offline.",
      badgeInstalled: "✅ The app is already installed on this device!",
      badgeReady: "⚡ Ready for 1-tap instant installation",
      btnInstallNow: "📲 Install App Now",
      installing: "⏳ Launching installer...",
      installedToast: "✅ Nor Kultursenter app installed on your home screen!",
      benefitsTitle: "Why install the app?",
      benefits: [
        "🕌 Launches full-screen from your home screen with no browser address bar.",
        "📶 Harstad prayer times and core center info remain accessible offline.",
        "🔄 Updates automatically in the background with zero manual downloads."
      ],
      iosTitle: "🍎 How to Install on iPhone / iPad (Safari)",
      iosSteps: [
        "1. Tap the Share button (⬆️) in Safari's toolbar.",
        "2. Scroll down and tap «Add to Home Screen» (➕).",
        "3. Tap «Add» in the top-right corner — the app icon appears right away."
      ],
      androidTitle: "🤖 How to Install on Android / Desktop",
      androidSteps: [
        "1. Open your browser menu (⋮) in Chrome or Edge.",
        "2. Tap «Install app» or «Add to Home screen».",
        "3. Confirm «Install» — the site now runs as a native standalone app."
      ],
      offlineBanner: "📶 You are offline — Harstad prayer times and cached core content remain available.",
      backOnlineToast: "🟢 You are back online!"
    },
    ar: {
      btnTop: "تثبيت التطبيق",
      btnFooter: "📲 تنزيل / تثبيت التطبيق",
      modalTitle: "📲 تثبيت تطبيق مركز نور الثقافي هارستاد",
      subtitle: "افتح مواقيت الصلاة في هارستاد، والجدول الشهري، والأخبار، ودليل هارستاد مباشرة من شاشة هاتفك — ويعمل أيضاً دون إنترنت.",
      badgeInstalled: "✅ التطبيق مثبّت بالفعل ويعمل الآن على جهازك!",
      badgeReady: "⚡ جاهز للتثبيت المباشر بضغطة واحدة",
      btnInstallNow: "📲 تثبيت التطبيق الآن",
      installing: "⏳ جارٍ فتح نافذة التثبيت...",
      installedToast: "✅ تم تثبيت تطبيق مركز نور الثقافي على شاشتك الرئيسية بنجاح!",
      benefitsTitle: "مميزات تثبيت التطبيق على جهازك:",
      benefits: [
        "🕌 يعمل بملء الشاشة كتطبيق مستقل دون شريط المتصفح وبأيقونة المركز الأندلسية.",
        "📶 مواقيت الصلاة والمعلومات الأساسية تبقى متاحة حتى عند انقطاع الإنترنت.",
        "🔄 يتحدّث تلقائياً فور نشر أي خبر أو تعديل دون الحاجة لإعادة التنزيل."
      ],
      iosTitle: "🍎 طريقة التثبيت على iPhone / iPad (متصفح Safari)",
      iosSteps: [
        "1. اضغط على زر المشاركة (⬆️) في شريط متصفح Safari.",
        "2. مرّر للأسفل واختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen ➕).",
        "3. اضغط «إضافة» (Add) أعلى الشاشة — سيظهر التطبيق فوراً بين تطبيقاتك."
      ],
      androidTitle: "🤖 طريقة التثبيت على Android أو الحاسوب",
      androidSteps: [
        "1. افتح قائمة المتصفح (⋮) أعلى الشاشة في Chrome أو Edge.",
        "2. اختر «تثبيت التطبيق» (Install app) أو «الإضافة إلى الشاشة الرئيسية».",
        "3. اضغط «تثبيت» — وسيعمل التطبيق مباشرة من شاشة الجهاز."
      ],
      offlineBanner: "📶 أنت غير متصل بالإنترنت حالياً — مواقيت الصلاة في هارستاد والمعلومات الأساسية متاحة للعرض.",
      backOnlineToast: "🟢 عاد الاتصال بالإنترنت!"
    },
    so: {
      btnTop: "Rakib App-ka",
      btnFooter: "📲 Soo degso / Rakib App-ka",
      modalTitle: "📲 Rakib App-ka Nor Kultursenter",
      subtitle: "Si degdeg ah uga fur waqtiyada salaadda Harstad, wararka iyo hagaha shaashaddaada — xitaa internet la'aan.",
      badgeInstalled: "✅ App-ka mar hore ayaa lagu rakibay qalabkan!",
      badgeReady: "⚡ Diyaar u ah rakibid hal gujis ah",
      btnInstallNow: "📲 Rakib App-ka Hadda",
      installing: "⏳ Waa la bilaabayaa...",
      installedToast: "✅ App-ka Nor Kultursenter waa la rakibay!",
      benefitsTitle: "Faa'iidooyinka rakibidda app-ka:",
      benefits: [
        "🕌 Wuxuu shaashadda uga furmaa sida app madax-bannaan oo bilaa bar biraawsar ah.",
        "📶 Waqtiyada salaadda Harstad iyo xogta muhiimka ah waxay shaqeeyaan internet la'aan.",
        "🔄 Si toos ah ayuu isu cusboonaysiiyaa markasta oo wax cusub la geliyo."
      ],
      iosTitle: "🍎 Sida loogu rakibo iPhone / iPad (Safari)",
      iosSteps: [
        "1. Taabo calaamadda Wadaagga (⬆️) ee Safari.",
        "2. Hoos u deg oo dooro «Add to Home Screen» (➕).",
        "3. Taabo «Add» — astaanta app-ku isla markiiba way soo baxaysaa."
      ],
      androidTitle: "🤖 Sida loogu rakibo Android / Kombiyuutar",
      androidSteps: [
        "1. Fur liiska biraawsarka (⋮) ee Chrome ama Edge.",
        "2. Dooro «Install app» ama «Add to Home screen».",
        "3. Xaqiiji «Install» si uu app-ku ugu daro shaashadda."
      ],
      offlineBanner: "📶 Internet ma jiro — waqtiyada salaadda Harstad iyo xogta kaydsan way furan yihiin.",
      backOnlineToast: "🟢 Internetkii wuu soo noqday!"
    },
    tr: {
      btnTop: "Uygulamayı Yükle",
      btnFooter: "📲 Uygulamayı İndir / Yükle",
      modalTitle: "📲 Nor Kultursenter Uygulamasını Yükle",
      subtitle: "Harstad namaz vakitlerine, aylık takvime, haberlere ve rehberlere ana ekranınızdan çevrimdışı bile ulaşın.",
      badgeInstalled: "✅ Uygulama bu cihaza zaten yüklendi!",
      badgeReady: "⚡ Tek dokunuşla anında yüklemeye hazır",
      btnInstallNow: "📲 Uygulamayı Şimdi Yükle",
      installing: "⏳ Yükleyici açılıyor...",
      installedToast: "✅ Nor Kultursenter uygulaması ana ekranınıza yüklendi!",
      benefitsTitle: "Uygulamayı yüklemenin avantajları:",
      benefits: [
        "🕌 Tarayıcı çubuğu olmadan tam ekran mobil uygulama gibi açılır.",
        "📶 Harstad namaz vakitleri ve temel bilgiler çevrimdışı da çalışır.",
        "🔄 Manuel indirme gerekmeden her güncellemede otomatik yenilenir."
      ],
      iosTitle: "🍎 iPhone / iPad (Safari) Kurulum Adımları",
      iosSteps: [
        "1. Safari araç çubuğundaki Paylaş (⬆️) simgesine dokunun.",
        "2. Aşağı kaydırıp «Ana Ekrana Ekle» (➕) seçeneğini seçin.",
        "3. Sağ üstten «Ekle»ye dokunun — uygulama simgesi anında eklenecektir."
      ],
      androidTitle: "🤖 Android / Bilgisayar Kurulum Adımları",
      androidSteps: [
        "1. Chrome veya Edge tarayıcı menüsünü (⋮) açın.",
        "2. «Uygulamayı yükle» veya «Ana ekrana ekle» seçeneğine dokunun.",
        "3. «Yükle»yi onaylayın — uygulama ana ekranınıza eklenecektir."
      ],
      offlineBanner: "📶 Çevrimdışısınız — Harstad namaz vakitleri ve önbelleğe alınan içerikler erişilebilir.",
      backOnlineToast: "🟢 İnternet bağlantınız geri geldi!"
    },
    ku: {
      btnTop: "Sepanê Saz bike",
      btnFooter: "📲 Sepanê Daxe / Saz bike",
      modalTitle: "📲 Sepana Nor Kultursenter Saz bike",
      subtitle: "Demên nimêjê li Harstad, nûçe û rêberan rasterast ji ekrana xwe veke — bêyî înternetê jî dixebite.",
      badgeInstalled: "✅ Sepan berê li ser vê cîhazê hatiye sazkirin!",
      badgeReady: "⚡ Ji bo sazkirina yek-klîk amade ye",
      btnInstallNow: "📲 Sepanê Niha Saz bike",
      installing: "⏳ Sazkirin dest pê dike...",
      installedToast: "✅ Sepana Nor Kultursenter li ekrana te hat sazkirin!",
      benefitsTitle: "Feydeyên sazkirina sepanê:",
      benefits: [
        "🕌 Wek sepaneke serbixwe bi ekrana tam vedibe.",
        "📶 Demên nimêjê û agahiyên bingehîn bêyî înternetê jî berdest in.",
        "🔄 Her nûkirin bixweber tê wergirtin."
      ],
      iosTitle: "🍎 Sazkirin li ser iPhone / iPad (Safari)",
      iosSteps: [
        "1. Li Safari li îkona Parvekirinê (⬆️) bitikîne.",
        "2. Ber bi jêr biçe û «Add to Home Screen» (➕) hilbijêre.",
        "3. Li «Add» bitikîne — sepan dê li ser ekrana te xuya bibe."
      ],
      androidTitle: "🤖 Sazkirin li ser Android / Komputere",
      androidSteps: [
        "1. Menuya gerokê (⋮) di Chrome an Edge de veke.",
        "2. «Install app» an «Add to Home screen» hilbijêre.",
        "3. «Install» piştrast bike."
      ],
      offlineBanner: "📶 Girêdana înternetê tune — demên nimêjê û agahiyên tomarkirî berdest in.",
      backOnlineToast: "🟢 Girêdana înternetê vegeriya!"
    },
    ur: {
      btnTop: "ایپ انسٹال کریں",
      btnFooter: "📲 ایپ ڈاؤن لوڈ / انسٹال کریں",
      modalTitle: "📲 نور کلچرل سینٹر ایپ انسٹال کریں",
      subtitle: "ہارسٹاڈ کے اوقاتِ نماز، ماہانہ شیڈول، خبریں اور گائیڈز براہِ راست ہوم اسکرین سے کھولیں — آف لائن بھی دستیاب۔",
      badgeInstalled: "✅ یہ ایپ آپ کے آلے پر پہلے سے انسٹال ہے!",
      badgeReady: "⚡ ایک کلک میں فوری انسٹالیشن کے لیے تیار",
      btnInstallNow: "📲 ابھی ایپ انسٹال کریں",
      installing: "⏳ انسٹالیشن شروع ہو رہی ہے...",
      installedToast: "✅ نور کلچرل سینٹر ایپ ہوم اسکرین پر انسٹال ہو گئی!",
      benefitsTitle: "ایپ انسٹال کرنے کے فوائد:",
      benefits: [
        "🕌 براؤزر بار کے بغیر مکمل اسکرین موبائل ایپ کی طرح کھلتی ہے۔",
        "📶 انٹرنیٹ نہ ہونے پر بھی ہارسٹاڈ کے اوقاتِ نماز اور بنیادی معلومات دستیاب رہتی ہیں۔",
        "🔄 ہر نئی خبر اور اپ ڈیٹ خودکار طور پر تازہ ہو جاتی ہے۔"
      ],
      iosTitle: "🍎 iPhone / iPad (Safari) پر انسٹال کرنے کا طریقہ",
      iosSteps: [
        "1. Safari میں نیچے یا اوپر شیئر بٹن (⬆️) پر ٹیپ کریں۔",
        "2. نیچے اسکرول کریں اور «Add to Home Screen» (➕) منتخب کریں۔",
        "3. اوپر دائیں کونے میں «Add» پر ٹیپ کریں — ایپ آئیکن فوراً ظاہر ہو جائے گا۔"
      ],
      androidTitle: "🤖 Android / کمپیوٹر پر انسٹال کرنے کا طریقہ",
      androidSteps: [
        "1. Chrome یا Edge میں اوپر دائیں مینو (⋮) کھولیں۔",
        "2. «Install app» یا «Add to Home screen» منتخب کریں۔",
        "3. «Install» کی تصدیق کریں۔"
      ],
      offlineBanner: "📶 انٹرنیٹ منقطع ہے — ہارسٹاڈ کے اوقاتِ نماز اور محفوظ معلومات اب بھی دستیاب ہیں۔",
      backOnlineToast: "🟢 انٹرنیٹ کنکشن بحال ہو گیا!"
    },
    fa: {
      btnTop: "نصب اپلیکیشن",
      btnFooter: "📲 دانلود / نصب اپلیکیشن",
      modalTitle: "📲 نصب اپلیکیشن مرکز فرهنگی نور هارستاد",
      subtitle: "دسترسی سریع به اوقات نماز هارستاد، جدول ماهانه، اخبار و راهنماها مستقیم از صفحه اصلی گوشی — حتی بدون اینترنت.",
      badgeInstalled: "✅ اپلیکیشن هم‌اکنون روی این دستگاه نصب شده است!",
      badgeReady: "⚡ آماده نصب مستقیم با یک کلیک",
      btnInstallNow: "📲 نصب اپلیکیشن اکنون",
      installing: "⏳ در حال باز کردن پنجره نصب...",
      installedToast: "✅ اپلیکیشن مرکز فرهنگی نور روی صفحه اصلی شما نصب شد!",
      benefitsTitle: "مزایای نصب اپلیکیشن:",
      benefits: [
        "🕌 اجرای تمام‌صفحه مانند یک اپلیکیشن مستقل بدون نوار مرورگر.",
        "📶 اوقات نماز هارستاد و اطلاعات پایه حتی در حالت آفلاین در دسترس است.",
        "🔄 به‌روزرسانی خودکار بدون نیاز به دانلود مجدد."
      ],
      iosTitle: "🍎 راهنمای نصب در iPhone / iPad (مرورگر Safari)",
      iosSteps: [
        "1. روی دکمه اشتراک‌گذاری (⬆️) در نوار Safari بزنید.",
        "2. به پایین بروید و گزینه «Add to Home Screen» (➕) را انتخاب کنید.",
        "3. روی «Add» در بالا بزنید — آیکون اپلیکیشن فوراً ظاهر می‌شود."
      ],
      androidTitle: "🤖 راهنمای نصب در Android یا کمپیوتر",
      androidSteps: [
        "1. منوی مرورگر (⋮) را در Chrome یا Edge باز کنید.",
        "2. گزینه «Install app» یا «Add to Home screen» را انتخاب کنید.",
        "3. «Install» را تأیید کنید."
      ],
      offlineBanner: "📶 آفلاین هستید — اوقات نماز هارستاد و اطلاعات ذخیره شده همچنان در دسترس است.",
      backOnlineToast: "🟢 اتصال اینترنت برقرار شد!"
    },
    ps: {
      btnTop: "اپلیکیشن نصب کړئ",
      btnFooter: "📲 اپلیکیشن ډاونلوډ / نصب کړئ",
      modalTitle: "📲 د هارسټاد نور کلتوري مرکز اپلیکیشن نصبول",
      subtitle: "په هارسټاد کې د لمانځه وختونو، میاشتني مهالوېش، خبرونو او لارښودونو ته مستقیم له خپل موبایل لاسرسی — حتی بې له انټرنیټه.",
      badgeInstalled: "✅ اپلیکیشن دمخه ستاسو پر وسیله نصب شوی دی!",
      badgeReady: "⚡ په یوه کلیک مستقیم نصب ته چمتو دی",
      btnInstallNow: "📲 اوس اپلیکیشن نصب کړئ",
      installing: "⏳ د نصب کړکۍ پرانیستل کېږي...",
      installedToast: "✅ د نور کلتوري مرکز اپلیکیشن ستاسو پر اصلي سکرین نصب شو!",
      benefitsTitle: "د اپلیکیشن نصبولو ګټې:",
      benefits: [
        "🕌 د براوزر له پټۍ پرته په بشپړ سکرین د خپلواک اپلیکیشن په توګه کار کوي.",
        "📶 د هارسټاد د لمانځه وختونه او بنسټیز معلومات بې له انټرنیټه هم خلاصېږي.",
        "🔄 هر نوی خبر او بدلون پخپله تازه کېږي."
      ],
      iosTitle: "🍎 په iPhone / iPad (Safari) کې د نصبولو لارښود",
      iosSteps: [
        "1. په Safari کې د شریکولو (⬆️) تڼۍ کېکاږئ.",
        "2. لاندې لاړ شئ او «Add to Home Screen» (➕) وټاکئ.",
        "3. پورته «Add» کېکاږئ — د اپلیکیشن آیکون به سمدستي ښکاره شي."
      ],
      androidTitle: "🤖 په Android یا کمپیوټر کې د نصبولو لارښود",
      androidSteps: [
        "1. په Chrome یا Edge کې د براوزر مینو (⋮) پرانیزئ.",
        "2. «Install app» یا «Add to Home screen» وټاکئ.",
        "3. «Install» تایید کړئ."
      ],
      offlineBanner: "📶 تاسو آفلاین یاست — د هارسټاد د لمانځه وختونه او خوندي شوي معلومات لا هم شتون لري.",
      backOnlineToast: "🟢 انټرنیټ بېرته وصل شو!"
    }
  };

  let deferredPrompt = null;
  let offlineBannerEl = null;

  function getLang() {
    return (window.NKS_UTILS && window.NKS_UTILS.getLang()) || localStorage.getItem("nks_lang") || "nb";
  }

  function tPwa() {
    const l = getLang();
    return PWA_I18N[l] || PWA_I18N.nb;
  }

  function esc(s) {
    if (window.NKS_UTILS && typeof window.NKS_UTILS.escapeHtml === "function") return window.NKS_UTILS.escapeHtml(s);
    return String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  function isStandaloneMode() {
    try {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
    } catch { return false; }
  }

  function isIosDevice() {
    const ua = String(navigator.userAgent || "");
    const iOsUa = /iPad|iPhone|iPod/i.test(ua);
    const iPadDesktop = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    return iOsUa || iPadDesktop;
  }

  function updateButtonsVisibilityAndLabels() {
    const L = tPwa();
    const topBtn = document.getElementById("btn-install-app-top");
    const topLbl = document.getElementById("lbl-install-app-top");
    const ftBtn = document.getElementById("btn-footer-install-app");
    const ftLbl = document.getElementById("lbl-footer-install-app");
    const mTitle = document.getElementById("modal-install-app-title");

    if (topLbl) topLbl.textContent = L.btnTop;
    if (ftLbl) ftLbl.textContent = L.btnFooter;
    if (mTitle) mTitle.textContent = L.modalTitle;

    const vis = (window.NKS_STORE && window.NKS_STORE.get && window.NKS_STORE.get().visibility) || {};
    const allowed = vis.installApp !== false;
    const standalone = isStandaloneMode();

    if (topBtn) {
      topBtn.style.display = (allowed && !standalone) ? "" : "none";
      topBtn.title = L.btnFooter;
    }
    if (ftBtn) {
      ftBtn.style.display = allowed ? "" : "none";
    }
    renderOfflineBanner();
  }

  function renderInstallModal() {
    const body = document.getElementById("install-app-modal-body");
    if (!body) return;
    const L = tPwa();
    const installed = isStandaloneMode();
    const ios = isIosDevice();
    const hasNativePrompt = !!deferredPrompt;

    const benefitsHtml = `<ul class="pwa-benefits-list">${L.benefits.map(b => `<li>${esc(b)}</li>`).join("")}</ul>`;
    const iosCard = `
      <div class="pwa-guide-card ${ios ? "is-primary" : ""}">
        <h5>${esc(L.iosTitle)}</h5>
        <ol class="pwa-steps-list">${L.iosSteps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
      </div>`;
    const androidCard = `
      <div class="pwa-guide-card ${!ios ? "is-primary" : ""}">
        <h5>${esc(L.androidTitle)}</h5>
        <ol class="pwa-steps-list">${L.androidSteps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
      </div>`;

    let actionBlock = "";
    if (installed) {
      actionBlock = `<div class="alert-box alert-success" style="font-weight:800;margin-bottom:12px;">${esc(L.badgeInstalled)}</div>`;
    } else if (hasNativePrompt) {
      actionBlock = `
        <div class="pwa-native-cta">
          <span class="pwa-ready-badge">${esc(L.badgeReady)}</span>
          <button type="button" class="btn btn-gold" id="btn-pwa-trigger-native" style="width:100%;font-size:0.96rem;padding:11px 16px;">${esc(L.btnInstallNow)}</button>
        </div>`;
    }

    body.innerHTML = `
      <div class="pwa-hero-row">
        <img src="images/icon-192.png?v=11.29" alt="Nor Kultursenter Harstad" class="pwa-hero-icon" width="72" height="72" />
        <div class="pwa-hero-copy">
          <strong>Nor Kultursenter Harstad</strong>
          <p>${esc(L.subtitle)}</p>
        </div>
      </div>
      ${actionBlock}
      <div class="pwa-benefits-box">
        <h5>${esc(L.benefitsTitle)}</h5>
        ${benefitsHtml}
      </div>
      <div class="pwa-guides-grid">
        ${ios ? (iosCard + androidCard) : (androidCard + iosCard)}
      </div>
    `;

    const nativeBtn = document.getElementById("btn-pwa-trigger-native");
    if (nativeBtn) {
      nativeBtn.addEventListener("click", () => { triggerNativeInstall(nativeBtn); });
    }
  }

  async function triggerNativeInstall(btnEl) {
    if (!deferredPrompt) {
      openInstallModal();
      return;
    }
    const L = tPwa();
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = L.installing;
    }
    try {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice && choice.outcome === "accepted") {
        deferredPrompt = null;
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(L.installedToast, "success", 5500);
        const m = document.getElementById("modal-install-app");
        if (m) m.classList.remove("open");
      }
    } catch {}
    updateButtonsVisibilityAndLabels();
    renderInstallModal();
  }

  function openInstallModal() {
    updateButtonsVisibilityAndLabels();
    renderInstallModal();
    const m = document.getElementById("modal-install-app");
    if (m) m.classList.add("open");
  }

  function renderOfflineBanner() {
    const offline = (typeof navigator !== "undefined" && navigator.onLine === false);
    if (!offline) {
      if (offlineBannerEl && offlineBannerEl.parentNode) {
        offlineBannerEl.parentNode.removeChild(offlineBannerEl);
      }
      offlineBannerEl = null;
      return;
    }
    if (!offlineBannerEl) {
      offlineBannerEl = document.createElement("div");
      offlineBannerEl.id = "nks-offline-pill";
      offlineBannerEl.className = "nks-offline-pill";
      offlineBannerEl.setAttribute("role", "status");
      offlineBannerEl.setAttribute("aria-live", "polite");
      document.body.appendChild(offlineBannerEl);
    }
    offlineBannerEl.textContent = tPwa().offlineBanner;
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    updateButtonsVisibilityAndLabels();
    const m = document.getElementById("modal-install-app");
    if (m && m.classList.contains("open")) renderInstallModal();
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    updateButtonsVisibilityAndLabels();
    if (typeof window.NKS_TOAST === "function") {
      window.NKS_TOAST(tPwa().installedToast, "success", 5500);
    }
  });

  window.addEventListener("offline", renderOfflineBanner);
  window.addEventListener("online", () => {
    renderOfflineBanner();
    if (typeof window.NKS_TOAST === "function") {
      window.NKS_TOAST(tPwa().backOnlineToast, "success", 3200);
    }
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("#btn-install-app-top, #btn-footer-install-app");
    if (!trigger) return;
    e.preventDefault();
    // If native prompt is ready on Android/Desktop, open modal with instant 1-tap button OR trigger directly
    openInstallModal();
  });

  window.NKS_PWA = {
    PWA_I18N,
    openModal: openInstallModal,
    triggerInstall: triggerNativeInstall,
    isInstalled: isStandaloneMode,
    refreshLanguage: () => {
      updateButtonsVisibilityAndLabels();
      const m = document.getElementById("modal-install-app");
      if (m && m.classList.contains("open")) renderInstallModal();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateButtonsVisibilityAndLabels);
  } else {
    updateButtonsVisibilityAndLabels();
  }
})();
