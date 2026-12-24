/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MODULE: LUXURY RAMADAN TIMETABLE & CARD (v11.76)
   Real Approved Luxury Artwork Headers (Pearl Gold | Emerald Gold | Midnight Navy Gold)
   Center Logo Medallion + Real Ornament/Logo Watermark + Locked Single-Page A4 PDF/Print
   Optional Imsak + Taraweeh Note + 30-Day .ics Calendar + Luxury Dark-Gold PNG Card
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, getBrandLogoUrl, isRtlLangCode, formatWeekdayName,
    wrapJpegPagesAsA4PdfBlob, canvasToJpegPageObj, loadImgForPdfCanvas,
    triggerScopedDesktopPrint, isMobileOrTabletDevice, HIJRI_MOON_NOTE
  } = B;

  const ART_VER = "11.76";
  const RAM_UI_9 = {"nb": {"title": "Ramadan-bønnetabell", "btnLabel": "Ramadan-bønnetabell (30 dager)", "colRam": "Ramadan", "colDate": "Dato", "colDay": "Dag", "iftarTag": "(Iftar)", "qadrLegend": "✨ Odde netter i de siste 10 dagene (Laylat al-Qadr)", "fridayLegend": "🕌 Fredag (Jumuah)", "iftarDuaLbl": "Dua ved Iftar:", "iftarDuaTr": "Dhahaba az-zama'u wabtallatil-'uruqu wa thabatal-ajru in sha Allah.", "notSet": "Ramadan-tabellen er ikke aktivert ennå. Administrator angir første dag i Ramadan fra kontrollpanelet.", "pdfBusy": "⏳ Lager Ramadan PDF (A4)...", "pdfDone": "✅ Ramadan-bønnetabell (PDF) er klar!", "hijriSuffix": "H", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} min før Fajr (forsiktighetstid)", "icsBtn": "Kalender (.ics)", "icsDone": "✅ Ramadan-kalender (.ics) for 30 dager ble lastet ned!", "icsSuhoor": "🌙 Suhoor / Fajr (Ramadan dag {d})", "icsIftar": "🌅 Iftar / Maghrib (Ramadan dag {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Maghrib (Iftar): {maghrib} — Dua: {dua} — Nor Kultursenter Harstad", "taraweehLbl": "🕌 Taraweeh:", "karemTag": "Ramadan Kareem", "cardBusy": "⏳ Lager hilsenkort (PNG)...", "cardDone": "✅ Ramadan-hilsenkort (PNG) er klart!", "cardHeadline": "Ramadan Mubarak"}, "en": {"title": "Ramadan Prayer Timetable", "btnLabel": "Ramadan Prayer Timetable (30 Days)", "colRam": "Ramadan", "colDate": "Date", "colDay": "Day", "iftarTag": "(Iftar)", "qadrLegend": "✨ Odd nights of the last 10 days (Laylat al-Qadr)", "fridayLegend": "🕌 Friday (Jumuah)", "iftarDuaLbl": "Iftar Dua:", "iftarDuaTr": "The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.", "notSet": "The Ramadan timetable has not been activated yet. Admin can set the first day of Ramadan in the Admin Panel.", "pdfBusy": "⏳ Generating Ramadan A4 PDF...", "pdfDone": "✅ Ramadan A4 PDF is ready!", "hijriSuffix": "AH", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} min before Fajr (precautionary)", "icsBtn": "Calendar (.ics)", "icsDone": "✅ 30-day Ramadan calendar (.ics) downloaded!", "icsSuhoor": "🌙 Suhoor / Fajr (Ramadan Day {d})", "icsIftar": "🌅 Iftar / Maghrib (Ramadan Day {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Maghrib (Iftar): {maghrib} — Dua: {dua} — Nor Kultursenter Harstad", "taraweehLbl": "🕌 Taraweeh:", "karemTag": "Ramadan Kareem", "cardBusy": "⏳ Creating Greeting Card (PNG)...", "cardDone": "✅ Ramadan Greeting Card (PNG) is ready!", "cardHeadline": "Ramadan Mubarak"}, "ar": {"title": "إمساكية ومواقيت شهر رمضان المبارك", "btnLabel": "إمساكية ومواقيت شهر رمضان (30 يوماً)", "colRam": "رمضان", "colDate": "التاريخ", "colDay": "اليوم", "iftarTag": "(الإفطار)", "qadrLegend": "✨ الليالي الوترية من العشر الأواخر (ليلة القدر)", "fridayLegend": "🕌 يوم الجمعة", "iftarDuaLbl": "دعاء الإفطار:", "iftarDuaTr": "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ", "notSet": "لم يُعتمَد جدول شهر رمضان بعد؛ يمكن للإدارة تحديد أول يوم في رمضان من لوحة التحكم.", "pdfBusy": "⏳ جارٍ تجهيز إمساكية رمضان PDF (A4)...", "pdfDone": "✅ إمساكية شهر رمضان (PDF) جاهزة!", "hijriSuffix": "هـ", "colImsak": "الإمساك", "imsakNote": "⏱️ الإمساك الاحتياطي = قبل الفجر بـ {m} دقيقة", "icsBtn": "إضافة للتقويم (.ics)", "icsDone": "✅ تم تحميل ملف تقويم رمضان (.ics) لمواعيد السحور والإفطار!", "icsSuhoor": "🌙 السحور والفجر (اليوم {d} من رمضان)", "icsIftar": "🌅 الإفطار والمغرب (اليوم {d} من رمضان)", "icsDescSuhoor": "الفجر: {fajr} • الإمساك: {imsak} — مركز نور الثقافي بهارستاد", "icsDescIftar": "المغرب (الإفطار): {maghrib} — دعاء الإفطار: {dua} — مركز نور الثقافي بهارستاد", "taraweehLbl": "🕌 صلاة التراويح:", "karemTag": "رمضان كريم", "cardBusy": "⏳ جارٍ تجهيز بطاقة التهنئة (PNG)...", "cardDone": "✅ بطاقة تهنئة رمضان (PNG) جاهزة!", "cardHeadline": "رمضان مبارك"}, "so": {"title": "Jadwalka Salaadda Bisha Ramadaan", "btnLabel": "Jadwalka Ramadaan (30 Maalmood)", "colRam": "Ramadaan", "colDate": "Taariikh", "colDay": "Maalin", "iftarTag": "(Afur)", "qadrLegend": "✨ Habeennada tirada is-dhaafka ee 10-ka dambe (Laylatul-Qadri)", "fridayLegend": "🕌 Jimce", "iftarDuaLbl": "Ducada Afurka:", "iftarDuaTr": "Harraadkii wuu tegay, xididdadiina way qoyeen, ajarkina wuu sugnaaday in shaa Allaah.", "notSet": "Jadwalka Ramadaan weli lama hawlgelin. Maamulka ayaa ka dejinaya looxda maamulka.", "pdfBusy": "⏳ Diyaarinaya PDF-ka Ramadaan (A4)...", "pdfDone": "✅ Jadwalka Ramadaan (PDF) waa diyaar!", "hijriSuffix": "H", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} daqiiqo ka hor Fajr", "icsBtn": "Kalandarka (.ics)", "icsDone": "✅ Kalandarka Ramadaan (.ics) waa la soo dejiyay!", "icsSuhoor": "🌙 Suxuur / Fajr (Ramadaan Maalinta {d})", "icsIftar": "🌅 Afur / Maghrib (Ramadaan Maalinta {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Maghrib (Afur): {maghrib} — {dua} — Nor Kultursenter Harstad", "taraweehLbl": "🕌 Taraawiix:", "karemTag": "Ramadaan Kariim", "cardBusy": "⏳ Diyaarinaya kaarka hambalyada...", "cardDone": "✅ Kaarka hambalyada Ramadaan waa diyaar!", "cardHeadline": "Ramadaan Mubaarak"}, "tr": {"title": "Ramazan İmsakiyesi ve Namaz Vakitleri", "btnLabel": "Ramazan İmsakiyesi (30 Gün)", "colRam": "Ramazan", "colDate": "Tarih", "colDay": "Gün", "iftarTag": "(İftar)", "qadrLegend": "✨ Son 10 günün tek geceleri (Kadir Gecesi)", "fridayLegend": "🕌 Cuma Günü", "iftarDuaLbl": "İftar Duası:", "iftarDuaTr": "Susuzluk gitti, damarlar ıslandı ve inşallah ecir sabit oldu.", "notSet": "Ramazan imsakiyesi henüz etkinleştirilmedi. Yönetici panelden Ramazan'ın ilk gününü seçebilir.", "pdfBusy": "⏳ Ramazan İmsakiyesi PDF (A4) hazırlanıyor...", "pdfDone": "✅ Ramazan İmsakiyesi (PDF) hazır!", "hijriSuffix": "H", "colImsak": "İmsak", "imsakNote": "⏱️ İmsak = Fecir'den {m} dk önce (ihtiyat vakti)", "icsBtn": "Takvime Ekle (.ics)", "icsDone": "✅ 30 günlük Ramazan takvimi (.ics) indirildi!", "icsSuhoor": "🌙 Sahur / İmsak (Ramazan {d}. Gün)", "icsIftar": "🌅 İftar / Akşam (Ramazan {d}. Gün)", "icsDescSuhoor": "Fecir: {fajr} • İmsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "İftar (Akşam): {maghrib} — {dua} — Nor Kultursenter Harstad", "taraweehLbl": "🕌 Teravih:", "karemTag": "Ramazan-ı Şerif", "cardBusy": "⏳ Tebrik kartı (PNG) hazırlanıyor...", "cardDone": "✅ Ramazan tebrik kartı (PNG) hazır!", "cardHeadline": "Ramazan Mübarek"}, "ku": {"title": "Îmsakiye û Demên Nimêjê yên Remezanê", "btnLabel": "Îmsakiyeya Remezanê (30 Roj)", "colRam": "Remezan", "colDate": "Dîrok", "colDay": "Roj", "iftarTag": "(Fitar)", "qadrLegend": "✨ Şevên tak ên 10 rojên dawî (Şeva Qedrê)", "fridayLegend": "🕌 Roja Înê", "iftarDuaLbl": "Duaya Fitarê:", "iftarDuaTr": "Tîbûn çû, damar şil bûn û bi izna Xwedê xelat cih girt.", "notSet": "Tabloya Remezanê hêj nehatiye çalakkirin. Rêveber dikare roja yekem ji panelê destnîşan bike.", "pdfBusy": "⏳ PDF-ya Remezanê (A4) tê amadekirin...", "pdfDone": "✅ PDF-ya Remezanê amade ye!", "hijriSuffix": "H", "colImsak": "Îmsak", "imsakNote": "⏱️ Îmsak = {m} deqîqe berî Fecrê", "icsBtn": "Salname (.ics)", "icsDone": "✅ Salnameya Remezanê (.ics) hat daxistin!", "icsSuhoor": "🌙 Paşîv / Fecr (Roja {d} a Remezanê)", "icsIftar": "🌅 Fitar / Mexrîb (Roja {d} a Remezanê)", "icsDescSuhoor": "Fecr: {fajr} • Îmsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Fitar: {maghrib} — {dua} — Nor Kultursenter Harstad", "taraweehLbl": "🕌 Terawîh:", "karemTag": "Remezan Pîroz", "cardBusy": "⏳ Karta pîrozbahiyê (PNG) tê çêkirin...", "cardDone": "✅ Karta pîrozbahiyê ya Remezanê amade ye!", "cardHeadline": "Remezan Pîroz Be"}, "ur": {"title": "رمضان المبارک کیلنڈر اور اوقاتِ سحر و افطار", "btnLabel": "رمضان اوقاتِ نماز (30 دن)", "colRam": "رمضان", "colDate": "تاریخ", "colDay": "دن", "iftarTag": "(افطار)", "qadrLegend": "✨ آخری عشرے کی طاق راتیں (شبِ قدر)", "fridayLegend": "🕌 جمعۃ المبارک", "iftarDuaLbl": "دعائے افطار:", "iftarDuaTr": "پیاس بجھ گئی، رگیں تر ہو گئیں اور ان شاء اللہ اجر ثابت ہو گیا۔", "notSet": "رمضان کیلنڈر ابھی فعال نہیں کیا گیا۔ ایڈمن پینل سے یکم رمضان کی تاریخ مقرر کریں۔", "pdfBusy": "⏳ رمضان کیلنڈر PDF (A4) تیار ہو رہا ہے...", "pdfDone": "✅ رمضان کیلنڈر (PDF) تیار ہے!", "hijriSuffix": "ھ", "colImsak": "امساک", "imsakNote": "⏱️ احتیاطی امساک = فجر سے {m} منٹ پہلے", "icsBtn": "کیلنڈر (.ics)", "icsDone": "✅ 30 روزہ رمضان کیلنڈر (.ics) ڈاؤن لوڈ ہو گیا!", "icsSuhoor": "🌙 سحری و فجر (رمضان دن {d})", "icsIftar": "🌅 افطار و مغرب (رمضان دن {d})", "icsDescSuhoor": "فجر: {fajr} • امساک: {imsak} — نور کلچرل سینٹر ہارسٹاڈ", "icsDescIftar": "مغرب (افطار): {maghrib} — {dua} — نور کلچرل سینٹر ہارسٹاڈ", "taraweehLbl": "🕌 نمازِ تراویح:", "karemTag": "رمضان کریم", "cardBusy": "⏳ مبارکباد کارڈ (PNG) تیار ہو رہا ہے...", "cardDone": "✅ رمضان مبارکباد کارڈ (PNG) تیار ہے!", "cardHeadline": "رمضان مبارک"}, "fa": {"title": "تقویم اوقات شرعی ماه مبارک رمضان", "btnLabel": "اوقات نماز ماه رمضان (۳۰ روز)", "colRam": "رمضان", "colDate": "تاریخ", "colDay": "روز", "iftarTag": "(افطار)", "qadrLegend": "✨ شب‌های طاق دهه آخر (شب قدر)", "fridayLegend": "🕌 روز جمعه", "iftarDuaLbl": "دعای افطار:", "iftarDuaTr": "تشنگی برطرف شد، رگ‌ها سیراب گشتند و ان‌شاءالله پاداش ثابت گردید.", "notSet": "جدول ماه رمضان هنوز فعال نشده است. مدیر می‌تواند روز اول رمضان را از پنل مدیریت تعیین کند.", "pdfBusy": "⏳ در حال تولید فایل PDF رمضان (A4)...", "pdfDone": "✅ جدول ماه رمضان (PDF) آماده است!", "hijriSuffix": "ق", "colImsak": "امساک", "imsakNote": "⏱️ امساک احتیاطی = {m} دقیقه پیش از فجر", "icsBtn": "افزودن به تقویم (.ics)", "icsDone": "✅ فایل تقویم ۳۰ روزه رمضان (.ics) دانلود شد!", "icsSuhoor": "🌙 سحری و فجر (روز {d} رمضان)", "icsIftar": "🌅 افطار و مغرب (روز {d} رمضان)", "icsDescSuhoor": "فجر: {fajr} • امساک: {imsak} — مرکز فرهنگی نور هارستاد", "icsDescIftar": "مغرب (افطار): {maghrib} — {dua} — مرکز فرهنگی نور هارستاد", "taraweehLbl": "🕌 نماز تراویح:", "karemTag": "رمضان کریم", "cardBusy": "⏳ در حال ساخت کارت تبریک (PNG)...", "cardDone": "✅ کارت تبریک رمضان (PNG) آماده است!", "cardHeadline": "رمضان مبارک"}, "ps": {"title": "د رمضان المبارک د لمانځه او روژه ماتي مهالوېش", "btnLabel": "د رمضان د لمانځه وختونه (۳۰ ورځې)", "colRam": "رمضان", "colDate": "نېټه", "colDay": "ورځ", "iftarTag": "(روژه ماتی)", "qadrLegend": "✨ د وروستۍ لسیزې طاق شپې (د قدر شپه)", "fridayLegend": "🕌 د جمعې ورځ", "iftarDuaLbl": "د روژه ماتي دعا:", "iftarDuaTr": "تنده ماته شوه، رګونه لانده شول او ان شاءالله اجر ثابت شو.", "notSet": "د رمضان مهالوېش لا نه دی فعال شوی. مدیر کولای شي د رمضان لومړۍ ورځ له پینل څخه وټاکي.", "pdfBusy": "⏳ د رمضان PDF (A4) چمتو کېږي...", "pdfDone": "✅ د رمضان مهالوېش (PDF) چمتو شو!", "hijriSuffix": "هـ", "colImsak": "امساک", "imsakNote": "⏱️ احتیاطي امساک = له سهاره {m} دقیقې مخکې", "icsBtn": "کلیزه (.ics)", "icsDone": "✅ د رمضان ۳۰ ورځنۍ کلیزه (.ics) ډاونلوډ شوه!", "icsSuhoor": "🌙 پېشلمی او سهار (د رمضان {d} ورځ)", "icsIftar": "🌅 روژه ماتی او ماښام (د رمضان {d} ورځ)", "icsDescSuhoor": "سهار: {fajr} • امساک: {imsak} — د هارسټاډ نور کلتوري مرکز", "icsDescIftar": "ماښام (روژه ماتی): {maghrib} — {dua} — د هارسټاډ نور کلتوري مرکز", "taraweehLbl": "🕌 د تراویح لمونځ:", "karemTag": "رمضان کریم", "cardBusy": "⏳ د مبارکۍ کارت (PNG) چمتو کېږي...", "cardDone": "✅ د رمضان د مبارکۍ کارت (PNG) چمتو شو!", "cardHeadline": "رمضان مبارک"}};
  const IFTAR_DUA_AR = "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ";

  const RAM_STYLE_PALETTES = {
    pearl_gold: {
      key: "pearl_gold",
      hdrImg: `images/ramadan-hdr-pearl.webp?v=${ART_VER}`,
      isLightHdr: true,
      frameOuter: "#c99738",
      frameInner: "#e2c88b",
      hdrGrad0: "#fbf5e6",
      hdrGrad1: "#efe2c2",
      scrimRgba: "rgba(255, 252, 244, 0.84)",
      hdrTitleColor: "#14273d",
      hdrSubColor: "#4a3b20",
      hdrTagColor: "#8c6114",
      hdrWelcomeColor: "#263648",
      medallionBg: "#ffffff",
      medallionStroke: "#c99738",
      thBg: "#1a2f47",
      thColor: "#ffffff",
      thMaghribBg: "#b98422",
      thMaghribColor: "#ffffff",
      thImsakBg: "#1e5166",
      rowAlt: "#fcfaf4",
      rowFri: "#f3faf6",
      rowQadr: "#fef7e3",
      maghribBg: "#fbf0d3",
      maghribColor: "#784909",
      imsakBg: "#eef7fa",
      imsakColor: "#174b60",
      taraweehBg: "#fbf6e8",
      taraweehBorder: "#d8b460",
      taraweehColor: "#2c3a4b",
      footerBorder: "#d8be80",
      footerAccent: "#8c6114"
    },
    emerald_gold: {
      key: "emerald_gold",
      hdrImg: `images/ramadan-hdr-emerald.webp?v=${ART_VER}`,
      isLightHdr: false,
      frameOuter: "#0f513d",
      frameInner: "#d4a84e",
      hdrGrad0: "#0a3629",
      hdrGrad1: "#145944",
      scrimRgba: "rgba(9, 46, 35, 0.72)",
      hdrTitleColor: "#fff8e6",
      hdrSubColor: "#d9efe6",
      hdrTagColor: "#f6dc9b",
      hdrWelcomeColor: "#edf9f3",
      medallionBg: "#ffffff",
      medallionStroke: "#e6c16c",
      thBg: "#0f513d",
      thColor: "#ffffff",
      thMaghribBg: "#b8821f",
      thMaghribColor: "#ffffff",
      thImsakBg: "#184f5c",
      rowAlt: "#f6fbf8",
      rowFri: "#eaf6ef",
      rowQadr: "#fdf6e3",
      maghribBg: "#fbf0d3",
      maghribColor: "#7c4a08",
      imsakBg: "#eaf5f8",
      imsakColor: "#134756",
      taraweehBg: "#eef8f3",
      taraweehBorder: "#8ac3a9",
      taraweehColor: "#0e4332",
      footerBorder: "#b7d8c9",
      footerAccent: "#0f513d"
    },
    navy_gold: {
      key: "navy_gold",
      hdrImg: `images/ramadan-hdr-navy.webp?v=${ART_VER}`,
      isLightHdr: false,
      frameOuter: "#0b2239",
      frameInner: "#d4a84e",
      hdrGrad0: "#081829",
      hdrGrad1: "#133252",
      scrimRgba: "rgba(10, 26, 44, 0.72)",
      hdrTitleColor: "#fff8e8",
      hdrSubColor: "#d5e5f5",
      hdrTagColor: "#f6dc9b",
      hdrWelcomeColor: "#edf4fb",
      medallionBg: "#ffffff",
      medallionStroke: "#e5bf69",
      thBg: "#0b2239",
      thColor: "#ffffff",
      thMaghribBg: "#b98422",
      thMaghribColor: "#ffffff",
      thImsakBg: "#1b4b63",
      rowAlt: "#f6f8fc",
      rowFri: "#edf5fb",
      rowQadr: "#fdf6e2",
      maghribBg: "#fbf0d3",
      maghribColor: "#784909",
      imsakBg: "#ebf5fa",
      imsakColor: "#16445e",
      taraweehBg: "#eff4fa",
      taraweehBorder: "#9db7d4",
      taraweehColor: "#0d2842",
      footerBorder: "#c4d3e3",
      footerAccent: "#0b2239"
    }
  };

  function getRamUi(lang) {
    const l = lang || B.getLang();
    return RAM_UI_9[l] || RAM_UI_9.nb;
  }

  function subtractMinutesFromHHMM(hhmm, deltaMin) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || "").trim());
    if (!m) return "--:--";
    const total = ((parseInt(m[1], 10) * 60 + parseInt(m[2], 10) - deltaMin) % 1440 + 1440) % 1440;
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  }

  function getRamadanConfig() {
    const rt = (S.get().settings && S.get().settings.ramadanTimetable) || {};
    const rawStart = typeof rt.startDate === "string" ? rt.startDate.trim() : "";
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(rawStart) ? rawStart : "";
    const days = Number(rt.days) === 29 ? 29 : 30;
    const hijriYear = String(rt.hijriYear || "").trim() || "1448";
    const imsakRaw = parseInt(rt.imsakOffsetMin, 10);
    const imsakOffsetMin = (Number.isFinite(imsakRaw) && imsakRaw >= 5 && imsakRaw <= 30) ? imsakRaw : 10;
    const timetableStyle = RAM_STYLE_PALETTES[rt.timetableStyle] ? rt.timetableStyle : "pearl_gold";
    const watermarkMode = ["logo", "ornament", "both", "none"].includes(rt.watermarkMode) ? rt.watermarkMode : "logo";
    const wmOpRaw = Number(rt.watermarkOpacity);
    const watermarkOpacity = (Number.isFinite(wmOpRaw) && wmOpRaw >= 0.03 && wmOpRaw <= 0.22) ? wmOpRaw : 0.09;
    const cardBgCustom = (typeof rt.cardBgCustom === "string" && /^data:image\//.test(rt.cardBgCustom)) ? rt.cardBgCustom : "";
    return {
      enabled: rt.enabled === true && Boolean(validDate),
      startDate: validDate,
      days,
      hijriYear,
      showImsak: rt.showImsak === true,
      imsakOffsetMin,
      timetableStyle,
      palette: RAM_STYLE_PALETTES[timetableStyle],
      watermarkMode,
      watermarkOpacity,
      cardBgCustom,
      welcome: (rt.welcome && typeof rt.welcome === "object") ? rt.welcome : (U.DEFAULT_RAMADAN_WELCOME || {}),
      taraweehNote: (rt.taraweehNote && typeof rt.taraweehNote === "object") ? rt.taraweehNote : (U.DEFAULT_RAMADAN_TARAWEEH || {})
    };
  }

  function computeRamadanRows(cfg, lang) {
    if (!cfg.startDate || !window.TawkitEngine) return [];
    const [sy, sm, sd] = cfg.startDate.split("-").map(Number);
    const baseUtc = Date.UTC(sy, sm - 1, sd);
    const rows = [];
    for (let i = 0; i < cfg.days; i++) {
      const dt = new Date(baseUtc + i * 86400000);
      const y = dt.getUTCFullYear();
      const m = dt.getUTCMonth() + 1;
      const d = dt.getUTCDate();
      const t = window.TawkitEngine.computeDay(y, m, d) || { fajr: "--:--", sunrise: "--:--", dhuhr: "--:--", asr: "--:--", maghrib: "--:--", isha: "--:--" };
      const ramDay = i + 1;
      const isFri = dt.getUTCDay() === 5;
      const isQadr = ramDay >= 21 && ramDay <= 29 && (ramDay % 2 === 1);
      const dateStr = `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`;
      const dateShort = `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}`;
      const isoDate = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const wkDay = typeof formatWeekdayName === "function" ? formatWeekdayName(y, m, d, lang) : "";
      const imsak = subtractMinutesFromHHMM(t.fajr, cfg.imsakOffsetMin);
      rows.push({
        ramDay, y, m, d, dateStr, dateShort, isoDate, wkDay, isFri, isQadr, imsak,
        fajr: t.fajr || "--:--", sunrise: t.sunrise || "--:--", dhuhr: t.dhuhr || "--:--",
        asr: t.asr || "--:--", maghrib: t.maghrib || "--:--", isha: t.isha || "--:--"
      });
    }
    return rows;
  }

  function drawCoverImage(ctx, img, dx, dy, dw, dh) {
    const iw = img.naturalWidth || img.width || dw;
    const ih = img.naturalHeight || img.height || dh;
    const scale = Math.max(dw / iw, dh / ih);
    const sw = dw / scale;
    const sh = dh / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function renderRamadanPlanModal() {
    const body = document.getElementById("ramadan-plan-body");
    if (!body) return;
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const isRtl = isRtlLangCode(lang);
    const cfg = getRamadanConfig();
    const pal = cfg.palette;

    const titleEl = document.getElementById("lbl-ramadan-modal-title");
    if (titleEl) titleEl.textContent = `${ui.title}${cfg.hijriYear ? ` ${cfg.hijriYear} ${ui.hijriSuffix}` : ""}`;

    if (!cfg.startDate) {
      body.innerHTML = `<div class="alert-box alert-info" style="text-align:center;padding:24px;">🌙 ${U.escapeHtml(ui.notSet)}</div>`;
      body.dataset.printHtml = "";
      return;
    }

    const rows = computeRamadanRows(cfg, lang);
    const welcomeTxt = U.pickLang(cfg.welcome, lang) || U.pickLang(U.DEFAULT_RAMADAN_WELCOME, lang) || "";
    const taraweehTxt = (cfg.taraweehNote && U.pickLang(cfg.taraweehNote, lang).trim()) || "";
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const orgName = U.tMain("footerOrgName") || "Nor Kultursenter Harstad";
    const orgAddr = U.tMain("footerAddress") || "Strandgata 19, 9405 Harstad";
    const orgNr = U.tMain("footerOrgNr") || "Org.nr. 995 361 485";
    const logoUrl = typeof getBrandLogoUrl === "function" ? getBrandLogoUrl() : `images/logo-main.png?v=${ART_VER}`;
    const rangeTxt = rows.length ? `${rows[0].dateStr} – ${rows[rows.length - 1].dateStr}` : "";
    const isoH = (s) => (isRtl && U && typeof U.isolateLtrHtml === "function") ? U.isolateLtrHtml(s) : s;

    const trHtml = rows.map((r) => {
      const cls = [r.isFri ? "is-ram-friday" : "", r.isQadr ? "is-ram-qadr" : ""].filter(Boolean).join(" ");
      const ramBadge = r.isQadr ? `${r.ramDay} ✨` : String(r.ramDay);
      const imsakTd = cfg.showImsak ? `<td class="ram-col-time ram-col-imsak" dir="ltr">${U.escapeHtml(r.imsak)}</td>` : "";
      return `
        <tr class="${cls}">
          <td class="ram-col-daynum"><strong>${U.escapeHtml(ramBadge)}</strong></td>
          <td class="ram-col-date" dir="ltr">${U.escapeHtml(r.dateShort)}</td>
          <td class="ram-col-wday">${U.escapeHtml(r.wkDay)}${r.isFri ? " 🕌" : ""}</td>
          ${imsakTd}
          <td class="ram-col-time" dir="ltr">${U.escapeHtml(r.fajr)}</td>
          <td class="ram-col-time" dir="ltr">${U.escapeHtml(r.sunrise)}</td>
          <td class="ram-col-time" dir="ltr">${U.escapeHtml(r.dhuhr)}</td>
          <td class="ram-col-time" dir="ltr">${U.escapeHtml(r.asr)}</td>
          <td class="ram-col-time ram-col-maghrib" dir="ltr"><strong>${U.escapeHtml(r.maghrib)}</strong></td>
          <td class="ram-col-time" dir="ltr">${U.escapeHtml(r.isha)}</td>
        </tr>`;
    }).join("");

    const moonNote = (HIJRI_MOON_NOTE && (HIJRI_MOON_NOTE[lang] || HIJRI_MOON_NOTE.nb)) || "±1 dag";
    const imsakFoot = cfg.showImsak ? `<span>${U.escapeHtml((ui.imsakNote || "").replace("{m}", String(cfg.imsakOffsetMin)))}</span>` : "";
    const taraweehHtml = taraweehTxt
      ? `<div class="ram-taraweeh-strip" style="background:${pal.taraweehBg};border-color:${pal.taraweehBorder};color:${pal.taraweehColor};"><strong>${U.escapeHtml(ui.taraweehLbl)}</strong> ${isoH(U.escapeHtml(taraweehTxt))}</div>`
      : "";

    let wmHtml = "";
    if (cfg.watermarkMode !== "none") {
      const op = cfg.watermarkOpacity;
      const parts = [];
      if (cfg.watermarkMode === "ornament" || cfg.watermarkMode === "both") {
        parts.push(`<img src="images/ramadan-wm-ornament.webp?v=${ART_VER}" alt="" class="ram-wm-orn-img" style="opacity:${(cfg.watermarkMode === "both" ? op * 0.85 : op).toFixed(3)};" />`);
      }
      if (cfg.watermarkMode === "logo" || cfg.watermarkMode === "both") {
        parts.push(`<img src="${U.escapeHtml(logoUrl)}" alt="" class="ram-wm-logo-img" style="opacity:${op.toFixed(3)};" />`);
      }
      wmHtml = `<div class="ram-table-wm-layer" aria-hidden="true">${parts.join("")}</div>`;
    }

    const sheetMarkup = `
      <div class="ram-a4-sheet ram-tpl-${pal.key}" dir="${isRtl ? "rtl" : "ltr"}" style="border-color:${pal.frameOuter};">
        <div class="ram-hero-banner has-real-art ${pal.isLightHdr ? "is-light-hdr" : "is-dark-hdr"}" style="background-image:url('${pal.hdrImg}');border-bottom-color:${pal.frameOuter};">
          <div class="ram-hero-scrim" style="background:radial-gradient(ellipse 68% 92% at 50% 50%, ${pal.scrimRgba} 0%, rgba(0,0,0,0) 100%);" aria-hidden="true"></div>
          <div class="ram-hero-center">
            <div class="ram-hero-logo-medallion" style="background:${pal.medallionBg};border-color:${pal.medallionStroke};">
              <img src="${U.escapeHtml(logoUrl)}" alt="${U.escapeHtml(orgName)}" class="ram-hero-logo print-keep-color" width="54" height="54" loading="eager" decoding="sync" />
            </div>
            <div class="ram-hero-karem-tag" style="color:${pal.hdrTagColor};">✦ ${U.escapeHtml(ui.karemTag)} ✦</div>
            <h3 class="ram-hero-title" style="color:${pal.hdrTitleColor};">${U.escapeHtml(ui.title)} — <bdi dir="ltr">${U.escapeHtml(cfg.hijriYear)}</bdi> ${U.escapeHtml(ui.hijriSuffix)}</h3>
            <div class="ram-hero-sub" style="color:${pal.hdrSubColor};">${isoH(`${U.escapeHtml(orgName)} • ${U.escapeHtml(rangeTxt)} • 🕌 ${U.escapeHtml(U.tMain("jumuah"))}: ${U.escapeHtml(jumuahTime)}`)}</div>
            ${welcomeTxt ? `<p class="ram-hero-welcome" style="color:${pal.hdrWelcomeColor};">${isoH(U.escapeHtml(welcomeTxt))}</p>` : ""}
          </div>
        </div>

        <div class="ram-table-wrap table-responsive">
          ${wmHtml}
          <table class="ram-prayer-table ${cfg.showImsak ? "has-imsak" : ""}">
            <thead>
              <tr>
                <th style="background:${pal.thBg};color:${pal.thColor};">${U.escapeHtml(ui.colRam)}</th>
                <th style="background:${pal.thBg};color:${pal.thColor};">${U.escapeHtml(ui.colDate)}</th>
                <th style="background:${pal.thBg};color:${pal.thColor};">${U.escapeHtml(ui.colDay)}</th>
                ${cfg.showImsak ? `<th class="ram-th-imsak" style="background:${pal.thImsakBg};color:#fff;">${U.escapeHtml(ui.colImsak)}</th>` : ""}
                <th style="background:${pal.thBg};color:${pal.thColor};">${U.escapeHtml(U.tMain("fajr"))}</th>
                <th style="background:${pal.thBg};color:${pal.thColor};">${U.escapeHtml(U.tMain("sunriseLabel"))}</th>
                <th style="background:${pal.thBg};color:${pal.thColor};">${U.escapeHtml(U.tMain("dhuhr"))}</th>
                <th style="background:${pal.thBg};color:${pal.thColor};">${U.escapeHtml(U.tMain("asr"))}</th>
                <th class="ram-th-maghrib" style="background:${pal.thMaghribBg};color:${pal.thMaghribColor};">${U.escapeHtml(U.tMain("maghrib"))} <small>${U.escapeHtml(ui.iftarTag)}</small></th>
                <th style="background:${pal.thBg};color:${pal.thColor};">${U.escapeHtml(U.tMain("isha"))}</th>
              </tr>
            </thead>
            <tbody>${trHtml}</tbody>
          </table>
        </div>

        ${taraweehHtml}

        <div class="ram-sheet-footer" style="border-top-color:${pal.footerBorder};">
          <div class="ram-dua-box">
            <strong style="color:${pal.footerAccent};">🤲 ${U.escapeHtml(ui.iftarDuaLbl)}</strong>
            <span class="ram-dua-ar" dir="rtl" lang="ar">${IFTAR_DUA_AR}</span>
            ${lang !== "ar" ? `<div class="ram-dua-tr">${U.escapeHtml(ui.iftarDuaTr)}</div>` : ""}
          </div>
          <div class="ram-legend-row">
            <span>${U.escapeHtml(ui.fridayLegend)}</span>
            <span>${U.escapeHtml(ui.qadrLegend)}</span>
            ${imsakFoot}
          </div>
          <div class="ram-meta-foot">
            <span>🌙 ${U.escapeHtml(moonNote)}</span>
            <span class="ram-org-foot">${isoH(`${U.escapeHtml(orgName)} • ${U.escapeHtml(orgAddr)} • ${U.escapeHtml(orgNr)} • norkultursenter.no`)}</span>
          </div>
        </div>
      </div>`;

    body.innerHTML = sheetMarkup;
    body.dataset.printHtml = `<div class="ram-print-a4-page">${sheetMarkup}</div>`;
  }

  async function buildRamadanA4PdfBlob() {
    if (typeof wrapJpegPagesAsA4PdfBlob !== "function" || typeof canvasToJpegPageObj !== "function") return null;
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const isRtl = isRtlLangCode(lang);
    const cfg = getRamadanConfig();
    const pal = cfg.palette;
    if (!cfg.startDate) return null;

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch {}
    }

    const rows = computeRamadanRows(cfg, lang);
    const welcomeTxt = U.pickLang(cfg.welcome, lang) || U.pickLang(U.DEFAULT_RAMADAN_WELCOME, lang) || "";
    const taraweehTxt = (cfg.taraweehNote && U.pickLang(cfg.taraweehNote, lang).trim()) || "";
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const orgName = U.tMain("footerOrgName") || "Nor Kultursenter Harstad";
    const orgAddr = U.tMain("footerAddress") || "Strandgata 19, 9405 Harstad";
    const orgNr = U.tMain("footerOrgNr") || "Org.nr. 995 361 485";
    const rangeTxt = rows.length ? `${rows[0].dateStr} – ${rows[rows.length - 1].dateStr}` : "";
    const isoT = (s) => (isRtl && U && typeof U.isolateLtrTokens === "function") ? U.isolateLtrTokens(s) : s;

    const [logoImg, hdrImg, wmOrnImg] = await Promise.all([
      loadImgForPdfCanvas(getBrandLogoUrl()),
      loadImgForPdfCanvas(pal.hdrImg),
      (cfg.watermarkMode === "ornament" || cfg.watermarkMode === "both")
        ? loadImgForPdfCanvas(`images/ramadan-wm-ornament.webp?v=${ART_VER}`)
        : Promise.resolve(null)
    ]);

    // Locked true 300 DPI A4 canvas (2480 x 3508 backing store scaled cleanly 2x)
    const W = 1240, H = 1754, SCALE = 2.0;
    const cv = document.createElement("canvas");
    cv.width = Math.round(W * SCALE);
    cv.height = Math.round(H * SCALE);
    const ctx = cv.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.direction = isRtl ? "rtl" : "ltr";

    // 1. Crisp white ink-saving sheet + luxury double border
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = pal.frameOuter;
    ctx.lineWidth = 3.2;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.strokeStyle = pal.frameInner;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    // 2. Real Luxury Artwork Header (locked box x=42, y=42, w=1156, h=244 — aspect-preserved!)
    const hX = 42, hY = 42, hW = W - 84, hH = 244;
    ctx.save();
    ctx.beginPath();
    ctx.rect(hX, hY, hW, hH);
    ctx.clip();
    if (hdrImg) {
      drawCoverImage(ctx, hdrImg, hX, hY, hW, hH);
    } else {
      const bgGrad = ctx.createLinearGradient(hX, hY, hX + hW, hY + hH);
      bgGrad.addColorStop(0, pal.hdrGrad0);
      bgGrad.addColorStop(1, pal.hdrGrad1);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(hX, hY, hW, hH);
    }
    const radScrim = ctx.createRadialGradient(W / 2, hY + hH * 0.52, 40, W / 2, hY + hH * 0.52, hW * 0.44);
    radScrim.addColorStop(0, pal.scrimRgba);
    radScrim.addColorStop(0.75, pal.isLightHdr ? "rgba(255,252,244,0.44)" : "rgba(8,22,36,0.34)");
    radScrim.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = radScrim;
    ctx.fillRect(hX, hY, hW, hH);
    ctx.restore();

    ctx.strokeStyle = pal.frameOuter;
    ctx.lineWidth = 2;
    ctx.strokeRect(hX, hY, hW, hH);

    const fontMain = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
    const fontSerif = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", Georgia, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Center Logo inside refined antique-gold medallion
    if (logoImg) {
      const lcx = W / 2, lcy = hY + 46, lRad = 32;
      ctx.save();
      ctx.beginPath(); ctx.arc(lcx, lcy, lRad + 3, 0, Math.PI * 2);
      ctx.fillStyle = pal.medallionBg; ctx.fill();
      ctx.lineWidth = 2.6; ctx.strokeStyle = pal.medallionStroke; ctx.stroke();
      ctx.beginPath(); ctx.arc(lcx, lcy, lRad - 1, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(logoImg, lcx - (lRad - 2), lcy - (lRad - 2), (lRad - 2) * 2, (lRad - 2) * 2);
      ctx.restore();
    }

    ctx.fillStyle = pal.hdrTagColor;
    ctx.font = `700 13.5px ${fontMain}`;
    ctx.fillText(`✦ ${ui.karemTag} ✦`, W / 2, hY + 96);

    ctx.fillStyle = pal.hdrTitleColor;
    ctx.font = `800 28px ${fontSerif}`;
    ctx.fillText(isoT(`${ui.title} — ${cfg.hijriYear} ${ui.hijriSuffix}`), W / 2, hY + 132, hW - 300);

    ctx.fillStyle = pal.hdrSubColor;
    ctx.font = `700 15.5px ${fontMain}`;
    ctx.fillText(isoT(`${orgName} • ${rangeTxt} • ${U.tMain("jumuah")}: ${jumuahTime}`), W / 2, hY + 166, hW - 300);

    if (welcomeTxt) {
      ctx.fillStyle = pal.hdrWelcomeColor;
      ctx.font = `600 14px ${fontMain}`;
      const wClean = isoT(welcomeTxt);
      const maxW = hW - 320;
      const words = wClean.split(/\s+/);
      let ln1 = "", ln2 = "";
      for (const wd of words) {
        const t1 = ln1 ? ln1 + " " + wd : wd;
        if (!ln2 && ctx.measureText(t1).width <= maxW) ln1 = t1;
        else ln2 = ln2 ? ln2 + " " + wd : wd;
      }
      if (ln2) {
        ctx.fillText(ln1, W / 2, hY + 198, maxW);
        ctx.fillText(ln2.slice(0, 96), W / 2, hY + 220, maxW);
      } else {
        ctx.fillText(ln1, W / 2, hY + 208, maxW);
      }
    }

    // 3. Locked 30-row ink-saving table geometry
    const tX = 48, tY = 300, tW = W - 96;
    const hasTaraweeh = Boolean(taraweehTxt);
    const hdrH = 44;
    const availTableH = hasTaraweeh ? 1200 : 1238;
    const rowH = Math.min(40, Math.floor(((availTableH - hdrH) / Math.max(29, rows.length)) * 10) / 10);
    const totalTableH = hdrH + rows.length * rowH;

    const colsBase = cfg.showImsak ? [
      { key: "ram",     lbl: ui.colRam,                    w: 0.088 },
      { key: "date",    lbl: ui.colDate,                   w: 0.088 },
      { key: "day",     lbl: ui.colDay,                    w: 0.116 },
      { key: "imsak",   lbl: ui.colImsak,                  w: 0.098, isImsak: true },
      { key: "fajr",    lbl: U.tMain("fajr"),              w: 0.098 },
      { key: "sunrise", lbl: U.tMain("sunriseLabel"),      w: 0.098 },
      { key: "dhuhr",   lbl: U.tMain("dhuhr"),             w: 0.098 },
      { key: "asr",     lbl: U.tMain("asr"),               w: 0.098 },
      { key: "maghrib", lbl: `${U.tMain("maghrib")} ★`,    w: 0.120, isMaghrib: true },
      { key: "isha",    lbl: U.tMain("isha"),              w: 0.098 }
    ] : [
      { key: "ram",     lbl: ui.colRam,                    w: 0.095 },
      { key: "date",    lbl: ui.colDate,                   w: 0.095 },
      { key: "day",     lbl: ui.colDay,                    w: 0.130 },
      { key: "fajr",    lbl: U.tMain("fajr"),              w: 0.108 },
      { key: "sunrise", lbl: U.tMain("sunriseLabel"),      w: 0.108 },
      { key: "dhuhr",   lbl: U.tMain("dhuhr"),             w: 0.108 },
      { key: "asr",     lbl: U.tMain("asr"),               w: 0.108 },
      { key: "maghrib", lbl: `${U.tMain("maghrib")} ★`,    w: 0.140, isMaghrib: true },
      { key: "isha",    lbl: U.tMain("isha"),              w: 0.108 }
    ];
    const cols = isRtl ? colsBase.slice().reverse() : colsBase;
    const colRects = [];
    let curX = tX;
    for (let i = 0; i < cols.length; i++) {
      const cw = i === cols.length - 1 ? (tX + tW - curX) : Math.round(tW * cols[i].w);
      colRects.push({ ...cols[i], x: curX, w: cw });
      curX += cw;
    }

    // 3A. Row fills
    rows.forEach((r, idx) => {
      const ry = tY + hdrH + idx * rowH;
      const baseFill = r.isQadr ? pal.rowQadr : (r.isFri ? pal.rowFri : (idx % 2 === 1 ? pal.rowAlt : "#ffffff"));
      ctx.fillStyle = baseFill;
      ctx.fillRect(tX, ry, tW, rowH);
      for (const c of colRects) {
        if (c.isMaghrib) {
          ctx.fillStyle = pal.maghribBg;
          ctx.fillRect(c.x, ry, c.w, rowH);
        } else if (c.isImsak) {
          ctx.fillStyle = pal.imsakBg;
          ctx.fillRect(c.x, ry, c.w, rowH);
        }
      }
    });

    // 3B. Luxury centered watermark (behind grid lines & numbers)
    if (cfg.watermarkMode !== "none") {
      const wmCx = tX + tW / 2;
      const wmCy = tY + hdrH + (rows.length * rowH) / 2;
      ctx.save();
      ctx.beginPath();
      ctx.rect(tX, tY + hdrH, tW, rows.length * rowH);
      ctx.clip();
      if ((cfg.watermarkMode === "ornament" || cfg.watermarkMode === "both") && wmOrnImg) {
        ctx.globalAlpha = cfg.watermarkMode === "both" ? cfg.watermarkOpacity * 0.9 : cfg.watermarkOpacity * 1.15;
        const oSz = 540;
        ctx.drawImage(wmOrnImg, wmCx - oSz / 2, wmCy - oSz / 2, oSz, oSz);
      }
      if ((cfg.watermarkMode === "logo" || cfg.watermarkMode === "both") && logoImg) {
        ctx.globalAlpha = cfg.watermarkOpacity;
        const lSz = cfg.watermarkMode === "both" ? 300 : 400;
        ctx.drawImage(logoImg, wmCx - lSz / 2, wmCy - lSz / 2, lSz, lSz);
      }
      ctx.restore();
    }

    // 3C. Table Header Bar
    ctx.fillStyle = pal.thBg;
    ctx.fillRect(tX, tY, tW, hdrH);
    for (const c of colRects) {
      if (c.isMaghrib) {
        ctx.fillStyle = pal.thMaghribBg;
        ctx.fillRect(c.x, tY, c.w, hdrH);
      } else if (c.isImsak) {
        ctx.fillStyle = pal.thImsakBg;
        ctx.fillRect(c.x, tY, c.w, hdrH);
      }
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${cfg.showImsak ? 14 : 15}px ${fontMain}`;
    for (const c of colRects) {
      ctx.fillStyle = c.isMaghrib ? pal.thMaghribColor : pal.thColor;
      ctx.fillText(c.lbl, c.x + c.w / 2, tY + hdrH / 2, c.w - 8);
    }

    // 3D. Table Grid & Row Text
    const timeFs = cfg.showImsak ? 15.5 : 16.5;
    rows.forEach((r, idx) => {
      const ry = tY + hdrH + idx * rowH;
      const cy = ry + rowH / 2;
      ctx.strokeStyle = "#e2d9c5";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(tX, ry + rowH);
      ctx.lineTo(tX + tW, ry + rowH);
      ctx.stroke();

      for (const c of colRects) {
        const cx = c.x + c.w / 2;
        if (c.key === "ram") {
          ctx.fillStyle = r.isQadr ? "#8b5c08" : "#11253a";
          ctx.font = `800 16px ${fontMain}`;
          ctx.fillText(r.isQadr ? `${r.ramDay} ★` : String(r.ramDay), cx, cy, c.w - 6);
        } else if (c.key === "date") {
          ctx.fillStyle = "#334155";
          ctx.font = `600 15px ${fontMain}`;
          ctx.fillText(isoT(r.dateShort), cx, cy, c.w - 6);
        } else if (c.key === "day") {
          ctx.fillStyle = r.isFri ? "#0f513d" : "#1e293b";
          ctx.font = `${r.isFri ? "800" : "600"} 15px ${fontMain}`;
          ctx.fillText(r.wkDay, cx, cy, c.w - 8);
        } else if (c.key === "maghrib") {
          ctx.fillStyle = pal.maghribColor;
          ctx.font = `800 ${timeFs + 0.5}px ${fontMain}`;
          ctx.fillText(isoT(r.maghrib), cx, cy, c.w - 6);
        } else if (c.key === "imsak") {
          ctx.fillStyle = pal.imsakColor;
          ctx.font = `700 ${timeFs}px ${fontMain}`;
          ctx.fillText(isoT(r.imsak), cx, cy, c.w - 6);
        } else {
          ctx.fillStyle = "#1e293b";
          ctx.font = `600 ${timeFs}px ${fontMain}`;
          ctx.fillText(isoT(r[c.key]), cx, cy, c.w - 6);
        }
      }
    });

    ctx.strokeStyle = pal.frameOuter;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(tX, tY, tW, totalTableH);
    ctx.strokeStyle = "#e6decb";
    ctx.lineWidth = 0.7;
    for (let i = 1; i < colRects.length; i++) {
      ctx.beginPath();
      ctx.moveTo(colRects[i].x, tY + hdrH);
      ctx.lineTo(colRects[i].x, tY + totalTableH);
      ctx.stroke();
    }

    // 4. Optional Taraweeh Strip
    let footTop = tY + totalTableH + 14;
    if (hasTaraweeh) {
      const trH = 36;
      ctx.fillStyle = pal.taraweehBg;
      ctx.fillRect(tX, footTop, tW, trH);
      ctx.strokeStyle = pal.taraweehBorder;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(tX, footTop, tW, trH);
      ctx.fillStyle = pal.taraweehColor;
      ctx.font = `700 14.5px ${fontMain}`;
      ctx.textAlign = "center";
      ctx.fillText(isoT(`${ui.taraweehLbl} ${taraweehTxt}`).slice(0, 128), W / 2, footTop + trH / 2, tW - 24);
      footTop += trH + 12;
    }

    // 5. Clean Footer
    ctx.strokeStyle = pal.footerBorder;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(tX, footTop);
    ctx.lineTo(tX + tW, footTop);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = pal.footerAccent;
    ctx.font = `700 16.5px "Cairo", "IBM Plex Sans Arabic", sans-serif`;
    ctx.fillText(`${ui.iftarDuaLbl}  ${IFTAR_DUA_AR}`, W / 2, footTop + 24, tW);

    let yCur = footTop + 48;
    if (lang !== "ar") {
      ctx.fillStyle = "#475569";
      ctx.font = `italic 13px ${fontMain}`;
      ctx.fillText(ui.iftarDuaTr, W / 2, yCur, tW);
      yCur += 20;
    }

    ctx.fillStyle = "#334155";
    ctx.font = `600 13px ${fontMain}`;
    const imsakLeg = cfg.showImsak ? `   •   ${(ui.imsakNote || "").replace("{m}", String(cfg.imsakOffsetMin))}` : "";
    ctx.fillText(isoT(`${ui.fridayLegend}   •   ${ui.qadrLegend}${imsakLeg}`), W / 2, yCur, tW);

    ctx.fillStyle = "#64748b";
    ctx.font = `600 12.5px ${fontMain}`;
    ctx.fillText(isoT(`${orgName} • ${orgAddr} • ${orgNr} • norkultursenter.no`), W / 2, H - 48, tW);

    const pageObj = await canvasToJpegPageObj(cv);
    return wrapJpegPagesAsA4PdfBlob([pageObj]);
  }

  async function downloadRamadanPdf(triggerLblId) {
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const cfg = getRamadanConfig();
    if (!cfg.startDate) return;
    const lblEl = triggerLblId ? document.getElementById(triggerLblId) : null;
    const prevTxt = lblEl ? lblEl.textContent : "";
    if (lblEl) lblEl.textContent = "⏳...";
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.pdfBusy, "info", 2800);
    try {
      const pdfBlob = await buildRamadanA4PdfBlob();
      if (!pdfBlob) return;
      const fname = `NKS-Harstad-Ramadan-${cfg.hijriYear || "1448"}-${lang}.pdf`;
      const isIOS = typeof navigator !== "undefined" && (/iPad|iPhone|iPod/.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
      if (typeof File !== "undefined" && navigator.share && navigator.canShare && isMobileOrTabletDevice()) {
        try {
          const f = new File([pdfBlob], fname, { type: "application/pdf" });
          if (navigator.canShare({ files: [f] })) {
            await navigator.share({ files: [f], title: ui.title });
            return;
          }
        } catch (e) { if (e && e.name === "AbortError") return; }
      }
      const blobUrl = URL.createObjectURL(pdfBlob);
      if (isIOS) window.open(blobUrl, "_blank");
      else {
        const a = document.createElement("a");
        a.href = blobUrl; a.download = fname;
        document.body.appendChild(a); a.click(); a.remove();
      }
      setTimeout(() => { try { URL.revokeObjectURL(blobUrl); } catch {} }, 12000);
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.pdfDone, "success", 3200);
    } finally {
      if (lblEl) lblEl.textContent = prevTxt;
    }
  }

  async function shareRamadanPdfWhatsApp() {
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const cfg = getRamadanConfig();
    if (!cfg.startDate) return;
    const pdfBlob = await buildRamadanA4PdfBlob();
    if (!pdfBlob) return;
    const fname = `NKS-Harstad-Ramadan-${cfg.hijriYear || "1448"}-${lang}.pdf`;
    try {
      if (typeof File !== "undefined" && navigator.share && navigator.canShare) {
        const f = new File([pdfBlob], fname, { type: "application/pdf" });
        if (navigator.canShare({ files: [f] })) {
          await navigator.share({ files: [f], title: ui.title, text: `${ui.title} — ${U.tMain("footerOrgName")}\nhttps://norkultursenter.no/` });
          return;
        }
      }
    } catch (e) { if (e && e.name === "AbortError") return; }
    await downloadRamadanPdf("lbl-dl-ramadan-pdf");
  }

  // Luxury vertical Ramadan Greeting Card PNG (1080x1920) using approved dark-gold artwork!
  async function shareGreetingCard(triggerLblId) {
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const isRtl = isRtlLangCode(lang);
    const cfg = getRamadanConfig();
    const lblEl = triggerLblId ? document.getElementById(triggerLblId) : null;
    const prevTxt = lblEl ? lblEl.textContent : "";
    if (lblEl) lblEl.textContent = "⏳...";
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.cardBusy, "info", 2800);
    try {
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch {}
      }
      const W = 1080, H = 1920;
      const cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      const ctx = cv.getContext("2d");
      ctx.direction = isRtl ? "rtl" : "ltr";

      const bgSrc = cfg.cardBgCustom || `images/ramadan-card-bg.webp?v=${ART_VER}`;
      const [bgImg, logoImg] = await Promise.all([
        loadImgForPdfCanvas(bgSrc),
        loadImgForPdfCanvas(getBrandLogoUrl())
      ]);

      if (bgImg) {
        drawCoverImage(ctx, bgImg, 0, 0, W, H);
      } else {
        const gr = ctx.createLinearGradient(0, 0, W, H);
        gr.addColorStop(0, "#1c222d"); gr.addColorStop(1, "#141822");
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      }

      if (logoImg) {
        ctx.save();
        ctx.beginPath(); ctx.arc(W / 2, 146, 74, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 253, 247, 0.96)"; ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = "#d4a84e"; ctx.stroke();
        ctx.clip();
        ctx.drawImage(logoImg, W / 2 - 64, 146 - 64, 128, 128);
        ctx.restore();
      }

      const isoT = (s) => (isRtl && U && typeof U.isolateLtrTokens === "function") ? U.isolateLtrTokens(s) : s;
      const fontSerif = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", Georgia, serif';
      const fontSans = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillStyle = "#e8c270";
      ctx.font = `800 62px ${fontSerif}`;
      ctx.fillText(ui.cardHeadline || ui.karemTag, W / 2, 286);

      ctx.fillStyle = "rgba(240, 222, 180, 0.92)";
      ctx.font = `600 28px ${fontSans}`;
      ctx.fillText(isoT(`${cfg.hijriYear} ${ui.hijriSuffix}  •  ${ui.karemTag}`), W / 2, 344);

      ctx.strokeStyle = "rgba(218, 175, 85, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(W / 2 - 150, 382); ctx.lineTo(W / 2 + 150, 382); ctx.stroke();

      ctx.save();
      ctx.fillStyle = "rgba(17, 21, 30, 0.78)";
      ctx.strokeStyle = "rgba(214, 171, 82, 0.45)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(74, 1392, W - 148, 352, 24);
      else ctx.rect(74, 1392, W - 148, 352);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      const welcomeTxt = U.pickLang(cfg.welcome, lang) || U.pickLang(U.DEFAULT_RAMADAN_WELCOME, lang) || ui.iftarDuaTr;
      ctx.fillStyle = "#f6edd8";
      ctx.font = `600 32px ${fontSans}`;
      const words = isoT(welcomeTxt).split(/\s+/).filter(Boolean);
      const lines = [];
      let cur = "";
      for (const wd of words) {
        const tst = cur ? cur + " " + wd : wd;
        if (ctx.measureText(tst).width > W - 230 && cur) { lines.push(cur); cur = wd; }
        else cur = tst;
      }
      if (cur) lines.push(cur);
      const showLines = lines.slice(0, 4);
      const lineH = 52;
      const sy = 1528 - ((showLines.length - 1) * lineH) / 2;
      showLines.forEach((ln, idx) => ctx.fillText(ln, W / 2, sy + idx * lineH));

      ctx.fillStyle = "#e0b864";
      ctx.font = '700 26px "Cairo", "IBM Plex Sans Arabic", sans-serif';
      ctx.fillText("تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ صَالِحَ الأَعْمَالِ", W / 2, 1696);

      const orgName = U.tMain("footerOrgName") || "Nor Kultursenter Harstad";
      ctx.fillStyle = "#ddb45e";
      ctx.font = `700 26px ${fontSans}`;
      ctx.fillText(isoT(orgName), W / 2, 1808);
      ctx.fillStyle = "rgba(229, 213, 178, 0.74)";
      ctx.font = `500 20px ${fontSans}`;
      ctx.fillText("norkultursenter.no  •  Harstad", W / 2, 1852);

      const blob = await new Promise((res) => cv.toBlob(res, "image/png", 0.96));
      if (!blob) return;
      const fname = `NKS-Ramadan-Card-${cfg.hijriYear || "1448"}-${lang}.png`;
      if (typeof File !== "undefined" && navigator.share && navigator.canShare && isMobileOrTabletDevice()) {
        try {
          const fObj = new File([blob], fname, { type: "image/png" });
          if (navigator.canShare({ files: [fObj] })) {
            await navigator.share({ title: `${ui.cardHeadline} — ${orgName}`, text: `${ui.cardHeadline}! ${welcomeTxt}`, files: [fObj] });
            return;
          }
        } catch (e) { if (e && e.name === "AbortError") return; }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = fname;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => { try { URL.revokeObjectURL(url); } catch {} }, 6000);
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.cardDone, "success", 3400);
    } finally {
      if (lblEl) lblEl.textContent = prevTxt;
    }
  }

  function printRamadanPlan() {
    if (typeof isMobileOrTabletDevice === "function" && isMobileOrTabletDevice()) {
      downloadRamadanPdf("lbl-print-ramadan-plan");
      return;
    }
    const pr = document.getElementById("print-root");
    const body = document.getElementById("ramadan-plan-body");
    if (pr && body && typeof triggerScopedDesktopPrint === "function") {
      pr.innerHTML = body.dataset.printHtml || `<div class="ram-print-a4-page">${body.innerHTML}</div>`;
      triggerScopedDesktopPrint(pr);
    }
  }

  function escapeRamIcsText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }

  function addMinutesToHHMM(hhmm, deltaMin) {
    const m = String(hhmm || "").match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return "000000";
    const mins = (parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + (Number(deltaMin) || 0) + 1440) % 1440;
    return `${String(Math.floor(mins / 60)).padStart(2, "0")}${String(mins % 60).padStart(2, "0")}00`;
  }

  function downloadRamadanIcs() {
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const cfg = getRamadanConfig();
    const rows = computeRamadanRows(cfg, lang);
    if (!rows.length) {
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.notSet, "warn", 3200);
      return;
    }
    const nowStamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Nor Kultursenter Harstad//Ramadan Calendar//NO",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      `X-WR-CALNAME:${escapeRamIcsText(ui.title)}`,
      "X-WR-TIMEZONE:Europe/Oslo"
    ];
    const locStr = escapeRamIcsText("Nor Kultursenter Harstad, Strandgata 19, 9405 Harstad");
    rows.forEach((r) => {
      const ymd = `${r.y}${String(r.m).padStart(2, "0")}${String(r.d).padStart(2, "0")}`;
      const suhBase = cfg.showImsak ? r.imsak : r.fajr;
      const suhStart = `${ymd}T${addMinutesToHHMM(suhBase, 0)}`;
      const suhEnd = `${ymd}T${addMinutesToHHMM(r.fajr, 15)}`;
      const suhSum = (ui.icsSuhoor || "Suhoor / Fajr (Day {d})").replace("{d}", String(r.ramDay));
      const suhDesc = (ui.icsDescSuhoor || "Fajr: {fajr}").replace("{fajr}", r.fajr).replace("{imsak}", r.imsak);
      lines.push(
        "BEGIN:VEVENT",
        `UID:nks-ram-${cfg.hijriYear || "1448"}-d${r.ramDay}-suhoor@norkultursenter.no`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART;TZID=Europe/Oslo:${suhStart}`,
        `DTEND;TZID=Europe/Oslo:${suhEnd}`,
        `SUMMARY:${escapeRamIcsText(suhSum)}`,
        `DESCRIPTION:${escapeRamIcsText(suhDesc)}`,
        `LOCATION:${locStr}`,
        "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-PT15M", `DESCRIPTION:${escapeRamIcsText(suhSum)}`, "END:VALARM",
        "END:VEVENT"
      );
      const iftStart = `${ymd}T${addMinutesToHHMM(r.maghrib, 0)}`;
      const iftEnd = `${ymd}T${addMinutesToHHMM(r.maghrib, 30)}`;
      const iftSum = (ui.icsIftar || "Iftar / Maghrib (Day {d})").replace("{d}", String(r.ramDay));
      const iftDesc = (ui.icsDescIftar || "Maghrib: {maghrib}").replace("{maghrib}", r.maghrib).replace("{dua}", IFTAR_DUA_AR);
      lines.push(
        "BEGIN:VEVENT",
        `UID:nks-ram-${cfg.hijriYear || "1448"}-d${r.ramDay}-iftar@norkultursenter.no`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART;TZID=Europe/Oslo:${iftStart}`,
        `DTEND;TZID=Europe/Oslo:${iftEnd}`,
        `SUMMARY:${escapeRamIcsText(iftSum)}`,
        `DESCRIPTION:${escapeRamIcsText(iftDesc)}`,
        `LOCATION:${locStr}`,
        "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-PT10M", `DESCRIPTION:${escapeRamIcsText(iftSum)}`, "END:VALARM",
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `NKS-Harstad-Ramadan-${cfg.hijriYear || "1448"}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => { try { URL.revokeObjectURL(url); } catch {} }, 4000);
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.icsDone, "success", 3600);
  }

  window.__NKS_MOD_RAMADAN = {
    render: renderRamadanPlanModal,
    downloadPdf: downloadRamadanPdf,
    shareWhatsApp: shareRamadanPdfWhatsApp,
    printPlan: printRamadanPlan,
    downloadIcs: downloadRamadanIcs,
    shareGreetingCard,
    UI: RAM_UI_9
  };
})();
