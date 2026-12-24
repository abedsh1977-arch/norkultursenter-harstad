/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MODULE: LUXURY RAMADAN 30-DAY TIMETABLE (v11.75)
   3 Selectable Luxury Templates (Pearl Gold [Default] | Emerald Gold | Midnight Navy Gold)
   Center Logo Medallion + Custom Watermark (Logo / Ornament / Both / None)
   Optional Imsak Column + Taraweeh Note + 30-Day Suhoor/Iftar .ics + 300 DPI A4 PDF
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, getBrandLogoUrl, isRtlLangCode, formatWeekdayName,
    wrapJpegPagesAsA4PdfBlob, canvasToJpegPageObj, loadImgForPdfCanvas,
    triggerScopedDesktopPrint, isMobileOrTabletDevice, HIJRI_MOON_NOTE
  } = B;

  const RAM_UI_9 = {"nb": {"title": "Ramadan-bønnetabell", "btnLabel": "Ramadan-bønnetabell (30 dager)", "colRam": "Ramadan", "colDate": "Dato", "colDay": "Dag", "iftarTag": "(Iftar)", "qadrLegend": "✨ Odde netter i de siste 10 dagene (Laylat al-Qadr)", "fridayLegend": "🕌 Fredag (Jumuah)", "iftarDuaLbl": "Dua ved Iftar:", "iftarDuaTr": "Dhahaba az-zama'u wabtallatil-'uruqu wa thabatal-ajru in sha Allah.", "notSet": "Ramadan-tabellen er ikke aktivert ennå. Administrator angir første dag i Ramadan fra kontrollpanelet.", "pdfBusy": "⏳ Lager Ramadan PDF (A4)...", "pdfDone": "✅ Ramadan-bønnetabell (PDF) er klar!", "hijriSuffix": "H", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} min før Fajr (forsiktighetstid)", "icsBtn": "Kalender (.ics)", "icsDone": "✅ Ramadan-kalender (.ics) for 30 dager ble lastet ned!", "icsSuhoor": "🌙 Suhoor / Fajr (Ramadan dag {d})", "icsIftar": "🌅 Iftar / Maghrib (Ramadan dag {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Maghrib (Iftar): {maghrib} — Dua: {dua} — Nor Kultursenter Harstad", "taraweehLbl": "🕌 Taraweeh:", "karemTag": "Ramadan Kareem"}, "en": {"title": "Ramadan Prayer Timetable", "btnLabel": "Ramadan Prayer Timetable (30 Days)", "colRam": "Ramadan", "colDate": "Date", "colDay": "Day", "iftarTag": "(Iftar)", "qadrLegend": "✨ Odd nights of the last 10 days (Laylat al-Qadr)", "fridayLegend": "🕌 Friday (Jumuah)", "iftarDuaLbl": "Iftar Dua:", "iftarDuaTr": "The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.", "notSet": "The Ramadan timetable has not been activated yet. Admin can set the first day of Ramadan in the Admin Panel.", "pdfBusy": "⏳ Generating Ramadan A4 PDF...", "pdfDone": "✅ Ramadan A4 PDF is ready!", "hijriSuffix": "AH", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} min before Fajr (precautionary)", "icsBtn": "Calendar (.ics)", "icsDone": "✅ 30-day Ramadan calendar (.ics) downloaded!", "icsSuhoor": "🌙 Suhoor / Fajr (Ramadan Day {d})", "icsIftar": "🌅 Iftar / Maghrib (Ramadan Day {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Maghrib (Iftar): {maghrib} — Dua: {dua} — Nor Kultursenter Harstad", "taraweehLbl": "🕌 Taraweeh:", "karemTag": "Ramadan Kareem"}, "ar": {"title": "إمساكية ومواقيت شهر رمضان المبارك", "btnLabel": "إمساكية ومواقيت شهر رمضان (30 يوماً)", "colRam": "رمضان", "colDate": "التاريخ", "colDay": "اليوم", "iftarTag": "(الإفطار)", "qadrLegend": "✨ الليالي الوترية من العشر الأواخر (ليلة القدر)", "fridayLegend": "🕌 يوم الجمعة", "iftarDuaLbl": "دعاء الإفطار:", "iftarDuaTr": "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ", "notSet": "لم يُعتمَد جدول شهر رمضان بعد؛ يمكن للإدارة تحديد أول يوم في رمضان من لوحة التحكم.", "pdfBusy": "⏳ جارٍ تجهيز إمساكية رمضان PDF (A4)...", "pdfDone": "✅ إمساكية شهر رمضان (PDF) جاهزة!", "hijriSuffix": "هـ", "colImsak": "الإمساك", "imsakNote": "⏱️ الإمساك الاحتياطي = قبل الفجر بـ {m} دقيقة", "icsBtn": "إضافة للتقويم (.ics)", "icsDone": "✅ تم تحميل ملف تقويم رمضان (.ics) لمواعيد السحور والإفطار!", "icsSuhoor": "🌙 السحور والفجر (اليوم {d} من رمضان)", "icsIftar": "🌅 الإفطار والمغرب (اليوم {d} من رمضان)", "icsDescSuhoor": "الفجر: {fajr} • الإمساك: {imsak} — مركز نور الثقافي بهارستاد", "icsDescIftar": "المغرب (الإفطار): {maghrib} — دعاء الإفطار: {dua} — مركز نور الثقافي بهارستاد", "taraweehLbl": "🕌 صلاة التراويح:", "karemTag": "رمضان كريم"}, "so": {"title": "Jadwalka Salaadda Bisha Ramadaan", "btnLabel": "Jadwalka Ramadaan (30 Maalmood)", "colRam": "Ramadaan", "colDate": "Taariikh", "colDay": "Maalin", "iftarTag": "(Afur)", "qadrLegend": "✨ Habeennada tirada is-dhaafka ee 10-ka dambe (Laylatul-Qadri)", "fridayLegend": "🕌 Jimce", "iftarDuaLbl": "Ducada Afurka:", "iftarDuaTr": "Harraadkii wuu tegay, xididdadiina way qoyeen, ajarkina wuu sugnaaday in shaa Allaah.", "notSet": "Jadwalka Ramadaan weli lama hawlgelin. Maamulka ayaa ka dejinaya looxda maamulka.", "pdfBusy": "⏳ Diyaarinaya PDF-ka Ramadaan (A4)...", "pdfDone": "✅ Jadwalka Ramadaan (PDF) waa diyaar!", "hijriSuffix": "H", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} daqiiqo ka hor Fajr", "icsBtn": "Kalandarka (.ics)", "icsDone": "✅ Kalandarka Ramadaan (.ics) waa la soo dejiyay!", "icsSuhoor": "🌙 Suxuur / Fajr (Ramadaan Maalinta {d})", "icsIftar": "🌅 Afur / Maghrib (Ramadaan Maalinta {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Maghrib (Afur): {maghrib} — {dua} — Nor Kultursenter Harstad", "taraweehLbl": "🕌 Taraawiix:", "karemTag": "Ramadaan Kariim"}, "tr": {"title": "Ramazan İmsakiyesi ve Namaz Vakitleri", "btnLabel": "Ramazan İmsakiyesi (30 Gün)", "colRam": "Ramazan", "colDate": "Tarih", "colDay": "Gün", "iftarTag": "(İftar)", "qadrLegend": "✨ Son 10 günün tek geceleri (Kadir Gecesi)", "fridayLegend": "🕌 Cuma Günü", "iftarDuaLbl": "İftar Duası:", "iftarDuaTr": "Susuzluk gitti, damarlar ıslandı ve inşallah ecir sabit oldu.", "notSet": "Ramazan imsakiyesi henüz etkinleştirilmedi. Yönetici panelden Ramazan'ın ilk gününü seçebilir.", "pdfBusy": "⏳ Ramazan İmsakiyesi PDF (A4) hazırlanıyor...", "pdfDone": "✅ Ramazan İmsakiyesi (PDF) hazır!", "hijriSuffix": "H", "colImsak": "İmsak", "imsakNote": "⏱️ İmsak = Fecir'den {m} dk önce (ihtiyat vakti)", "icsBtn": "Takvime Ekle (.ics)", "icsDone": "✅ 30 günlük Ramazan takvimi (.ics) indirildi!", "icsSuhoor": "🌙 Sahur / İmsak (Ramazan {d}. Gün)", "icsIftar": "🌅 İftar / Akşam (Ramazan {d}. Gün)", "icsDescSuhoor": "Fecir: {fajr} • İmsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "İftar (Akşam): {maghrib} — {dua} — Nor Kultursenter Harstad", "taraweehLbl": "🕌 Teravih:", "karemTag": "Ramazan-ı Şerif"}, "ku": {"title": "Îmsakiye û Demên Nimêjê yên Remezanê", "btnLabel": "Îmsakiyeya Remezanê (30 Roj)", "colRam": "Remezan", "colDate": "Dîrok", "colDay": "Roj", "iftarTag": "(Fitar)", "qadrLegend": "✨ Şevên tak ên 10 rojên dawî (Şeva Qedrê)", "fridayLegend": "🕌 Roja Înê", "iftarDuaLbl": "Duaya Fitarê:", "iftarDuaTr": "Tîbûn çû, damar şil bûn û bi izna Xwedê xelat cih girt.", "notSet": "Tabloya Remezanê hêj nehatiye çalakkirin. Rêveber dikare roja yekem ji panelê destnîşan bike.", "pdfBusy": "⏳ PDF-ya Remezanê (A4) tê amadekirin...", "pdfDone": "✅ PDF-ya Remezanê amade ye!", "hijriSuffix": "H", "colImsak": "Îmsak", "imsakNote": "⏱️ Îmsak = {m} deqîqe berî Fecrê", "icsBtn": "Salname (.ics)", "icsDone": "✅ Salnameya Remezanê (.ics) hat daxistin!", "icsSuhoor": "🌙 Paşîv / Fecr (Roja {d} a Remezanê)", "icsIftar": "🌅 Fitar / Mexrîb (Roja {d} a Remezanê)", "icsDescSuhoor": "Fecr: {fajr} • Îmsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Fitar: {maghrib} — {dua} — Nor Kultursenter Harstad", "taraweehLbl": "🕌 Terawîh:", "karemTag": "Remezan Pîroz"}, "ur": {"title": "رمضان المبارک کیلنڈر اور اوقاتِ سحر و افطار", "btnLabel": "رمضان اوقاتِ نماز (30 دن)", "colRam": "رمضان", "colDate": "تاریخ", "colDay": "دن", "iftarTag": "(افطار)", "qadrLegend": "✨ آخری عشرے کی طاق راتیں (شبِ قدر)", "fridayLegend": "🕌 جمعۃ المبارک", "iftarDuaLbl": "دعائے افطار:", "iftarDuaTr": "پیاس بجھ گئی، رگیں تر ہو گئیں اور ان شاء اللہ اجر ثابت ہو گیا۔", "notSet": "رمضان کیلنڈر ابھی فعال نہیں کیا گیا۔ ایڈمن پینل سے یکم رمضان کی تاریخ مقرر کریں۔", "pdfBusy": "⏳ رمضان کیلنڈر PDF (A4) تیار ہو رہا ہے...", "pdfDone": "✅ رمضان کیلنڈر (PDF) تیار ہے!", "hijriSuffix": "ھ", "colImsak": "امساک", "imsakNote": "⏱️ احتیاطی امساک = فجر سے {m} منٹ پہلے", "icsBtn": "کیلنڈر (.ics)", "icsDone": "✅ 30 روزہ رمضان کیلنڈر (.ics) ڈاؤن لوڈ ہو گیا!", "icsSuhoor": "🌙 سحری و فجر (رمضان دن {d})", "icsIftar": "🌅 افطار و مغرب (رمضان دن {d})", "icsDescSuhoor": "فجر: {fajr} • امساک: {imsak} — نور کلچرل سینٹر ہارسٹاڈ", "icsDescIftar": "مغرب (افطار): {maghrib} — {dua} — نور کلچرل سینٹر ہارسٹاڈ", "taraweehLbl": "🕌 نمازِ تراویح:", "karemTag": "رمضان کریم"}, "fa": {"title": "تقویم اوقات شرعی ماه مبارک رمضان", "btnLabel": "اوقات نماز ماه رمضان (۳۰ روز)", "colRam": "رمضان", "colDate": "تاریخ", "colDay": "روز", "iftarTag": "(افطار)", "qadrLegend": "✨ شب‌های طاق دهه آخر (شب قدر)", "fridayLegend": "🕌 روز جمعه", "iftarDuaLbl": "دعای افطار:", "iftarDuaTr": "تشنگی برطرف شد، رگ‌ها سیراب گشتند و ان‌شاءالله پاداش ثابت گردید.", "notSet": "جدول ماه رمضان هنوز فعال نشده است. مدیر می‌تواند روز اول رمضان را از پنل مدیریت تعیین کند.", "pdfBusy": "⏳ در حال تولید فایل PDF رمضان (A4)...", "pdfDone": "✅ جدول ماه رمضان (PDF) آماده است!", "hijriSuffix": "ق", "colImsak": "امساک", "imsakNote": "⏱️ امساک احتیاطی = {m} دقیقه پیش از فجر", "icsBtn": "افزودن به تقویم (.ics)", "icsDone": "✅ فایل تقویم ۳۰ روزه رمضان (.ics) دانلود شد!", "icsSuhoor": "🌙 سحری و فجر (روز {d} رمضان)", "icsIftar": "🌅 افطار و مغرب (روز {d} رمضان)", "icsDescSuhoor": "فجر: {fajr} • امساک: {imsak} — مرکز فرهنگی نور هارستاد", "icsDescIftar": "مغرب (افطار): {maghrib} — {dua} — مرکز فرهنگی نور هارستاد", "taraweehLbl": "🕌 نماز تراویح:", "karemTag": "رمضان کریم"}, "ps": {"title": "د رمضان المبارک د لمانځه او روژه ماتي مهالوېش", "btnLabel": "د رمضان د لمانځه وختونه (۳۰ ورځې)", "colRam": "رمضان", "colDate": "نېټه", "colDay": "ورځ", "iftarTag": "(روژه ماتی)", "qadrLegend": "✨ د وروستۍ لسیزې طاق شپې (د قدر شپه)", "fridayLegend": "🕌 د جمعې ورځ", "iftarDuaLbl": "د روژه ماتي دعا:", "iftarDuaTr": "تنده ماته شوه، رګونه لانده شول او ان شاءالله اجر ثابت شو.", "notSet": "د رمضان مهالوېش لا نه دی فعال شوی. مدیر کولای شي د رمضان لومړۍ ورځ له پینل څخه وټاکي.", "pdfBusy": "⏳ د رمضان PDF (A4) چمتو کېږي...", "pdfDone": "✅ د رمضان مهالوېش (PDF) چمتو شو!", "hijriSuffix": "هـ", "colImsak": "امساک", "imsakNote": "⏱️ احتیاطي امساک = له سهاره {m} دقیقې مخکې", "icsBtn": "کلیزه (.ics)", "icsDone": "✅ د رمضان ۳۰ ورځنۍ کلیزه (.ics) ډاونلوډ شوه!", "icsSuhoor": "🌙 پېشلمی او سهار (د رمضان {d} ورځ)", "icsIftar": "🌅 روژه ماتی او ماښام (د رمضان {d} ورځ)", "icsDescSuhoor": "سهار: {fajr} • امساک: {imsak} — د هارسټاډ نور کلتوري مرکز", "icsDescIftar": "ماښام (روژه ماتی): {maghrib} — {dua} — د هارسټاډ نور کلتوري مرکز", "taraweehLbl": "🕌 د تراویح لمونځ:", "karemTag": "رمضان کریم"}};
  const IFTAR_DUA_AR = "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ";

  const RAM_STYLE_PALETTES = {
    pearl_gold: {
      key: "pearl_gold",
      frameOuter: "#c99738",
      frameInner: "#e2c88b",
      hdrGrad0: "#fffdf7",
      hdrGrad1: "#f9f1df",
      hdrTopBar: "#c99738",
      hdrArchFill: "#fffcf5",
      hdrArchStroke: "#c99738",
      titleColor: "#7a520b",
      subColor: "#0b2239",
      welColor: "#3b2f1c",
      lanternBody: "#fff9e6",
      lanternCap: "#8a6116",
      starColor: "#c99738",
      crescentColor: "#b88628",
      thBg: "#faf3e3",
      thText: "#5a3c08",
      thBorder: "#c99738",
      iftarThBg: "#f3e1b4",
      iftarThText: "#5a3c08",
      iftarCellBg: "#fdf8ea",
      iftarCellText: "#7a520b",
      friBg: "#f9f0d7",
      friBar: "#c99738",
      qadrBg: "#ecf8f2",
      qadrBar: "#0F513D",
      gridBorder: "#e2d4b7",
      wmStroke: "#c99738",
      darkHeader: false
    },
    emerald_gold: {
      key: "emerald_gold",
      frameOuter: "#0F513D",
      frameInner: "#c99738",
      hdrGrad0: "#0F513D",
      hdrGrad1: "#083628",
      hdrTopBar: "#c99738",
      hdrArchFill: "#0b4232",
      hdrArchStroke: "#e4be6a",
      titleColor: "#f6dc9b",
      subColor: "#e2f7ee",
      welColor: "#f8fafc",
      lanternBody: "#fff9e6",
      lanternCap: "#c99738",
      starColor: "#f6dc9b",
      crescentColor: "#f6dc9b",
      thBg: "#edf7f2",
      thText: "#0F513D",
      thBorder: "#0F513D",
      iftarThBg: "#fdf3d7",
      iftarThText: "#7a520b",
      iftarCellBg: "#fffbeb",
      iftarCellText: "#7a520b",
      friBg: "#fdf6e4",
      friBar: "#c99738",
      qadrBg: "#e8f8f0",
      qadrBar: "#0F513D",
      gridBorder: "#cfe0d7",
      wmStroke: "#0F513D",
      darkHeader: true
    },
    navy_gold: {
      key: "navy_gold",
      frameOuter: "#0b2239",
      frameInner: "#c99738",
      hdrGrad0: "#0b2239",
      hdrGrad1: "#163b63",
      hdrTopBar: "#c99738",
      hdrArchFill: "#0f2e4d",
      hdrArchStroke: "#e4be6a",
      titleColor: "#f6dc9b",
      subColor: "#dbeafe",
      welColor: "#f1f5f9",
      lanternBody: "#fff9e6",
      lanternCap: "#c99738",
      starColor: "#f6dc9b",
      crescentColor: "#f6dc9b",
      thBg: "#eef4fb",
      thText: "#0b2239",
      thBorder: "#0b2239",
      iftarThBg: "#fdf3d7",
      iftarThText: "#7a520b",
      iftarCellBg: "#fffbeb",
      iftarCellText: "#7a520b",
      friBg: "#fdf6e4",
      friBar: "#c99738",
      qadrBg: "#e8f8f0",
      qadrBar: "#0F513D",
      gridBorder: "#cbd7e6",
      wmStroke: "#1b4965",
      darkHeader: true
    }
  };

  function getRamUi(lang) {
    const l = lang || B.getLang();
    return RAM_UI_9[l] || RAM_UI_9.nb;
  }

  function subtractMinutesFromHHMM(hhmm, deltaMin) {
    const m = String(hhmm || "").match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return String(hhmm || "");
    const mins = (parseInt(m[1], 10) * 60 + parseInt(m[2], 10) - (Number(deltaMin) || 10) + 1440) % 1440;
    return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
  }

  function getRamadanConfig() {
    const rt = (S.get().settings && S.get().settings.ramadanTimetable) || {};
    const imsMin = parseInt(rt.imsakOffsetMin, 10);
    const wmOp = Number(rt.watermarkOpacity);
    return {
      enabled: !!rt.enabled,
      startDate: String(rt.startDate || "").trim(),
      days: Number(rt.days) === 29 ? 29 : 30,
      hijriYear: String(rt.hijriYear || "1448").trim(),
      showImsak: rt.showImsak === true,
      imsakOffsetMin: (Number.isFinite(imsMin) && imsMin >= 5 && imsMin <= 30) ? imsMin : 10,
      timetableStyle: RAM_STYLE_PALETTES[rt.timetableStyle] ? rt.timetableStyle : "pearl_gold",
      watermarkMode: ["logo", "ornament", "both", "none"].includes(rt.watermarkMode) ? rt.watermarkMode : "logo",
      watermarkOpacity: (Number.isFinite(wmOp) && wmOp >= 0.03 && wmOp <= 0.22) ? wmOp : 0.09,
      iconStyle: ["1", "2", "3", "4"].includes(String(rt.iconStyle || "")) ? String(rt.iconStyle) : "3",
      siteTheme: ["off", "navy_royal", "emerald_light"].includes(rt.siteTheme) ? rt.siteTheme : "off",
      taraweehNote: (rt.taraweehNote && typeof rt.taraweehNote === "object") ? rt.taraweehNote : (U.DEFAULT_RAMADAN_TARAWEEH || {}),
      welcome: (rt.welcome && typeof rt.welcome === "object") ? rt.welcome : (U.DEFAULT_RAMADAN_WELCOME || {})
    };
  }

  function computeRamadanRows(cfg, lang) {
    if (!cfg || !/^\d{4}-\d{2}-\d{2}$/.test(cfg.startDate) || !window.TawkitEngine) return [];
    const [sy, sm, sd] = cfg.startDate.split("-").map(Number);
    const totalDays = cfg.days === 29 ? 29 : 30;
    const imsOff = cfg.imsakOffsetMin || 10;
    const rows = [];
    for (let i = 0; i < totalDays; i++) {
      const dt = new Date(Date.UTC(sy, sm - 1, sd + i));
      const y = dt.getUTCFullYear();
      const m = dt.getUTCMonth() + 1;
      const d = dt.getUTCDate();
      const t = window.TawkitEngine.computeDay(y, m, d);
      const ramDay = i + 1;
      const isFri = dt.getUTCDay() === 5;
      const isQadrOdd = ramDay >= 21 && ramDay <= 29 && (ramDay % 2 === 1);
      const dateStr = `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`;
      const wkDay = typeof formatWeekdayName === "function" ? formatWeekdayName(y, m, d, lang) : "";
      rows.push({
        ramDay, y, m, d, dateStr, wkDay, isFri, isQadrOdd,
        imsak: subtractMinutesFromHHMM(t.fajr, imsOff),
        fajr: t.fajr, sunrise: t.sunrise, dhuhr: t.dhuhr, asr: t.asr, maghrib: t.maghrib, isha: t.isha
      });
    }
    return rows;
  }

  // Luxury Moroccan Fanous Lantern SVG (pair of hanging lanterns — adapts cleanly to all 3 styles)
  function buildLanternSvg(side, pal) {
    const capCol = pal.lanternCap || "#8a6116";
    return `
      <svg class="ram-lantern-svg is-${side}" viewBox="0 0 86 126" width="66" height="98" fill="none" aria-hidden="true">
        <line x1="28" y1="0" x2="28" y2="20" stroke="#c99738" stroke-width="2"/>
        <circle cx="28" cy="22" r="3.6" stroke="#c99738" stroke-width="1.8" fill="#fffbeb"/>
        <path d="M19 33 C19 26 37 26 37 33 Z" fill="#c99738"/>
        <rect x="15" y="33" width="26" height="4.8" rx="2" fill="${capCol}" stroke="#e4be6a" stroke-width="1.2"/>
        <path d="M17 38 L39 38 L43 76 L13 76 Z" fill="#fffdf4" stroke="#c99738" stroke-width="1.9"/>
        <path d="M21 44 C21 39.5 35 39.5 35 44 L37 72 L19 72 Z" fill="#fef3c7" stroke="#d49f2a" stroke-width="1.1"/>
        <path d="M28 50 C31.2 53.8 32.5 57.5 32.5 60.8 C32.5 63.5 30.5 65.5 28 65.5 C25.5 65.5 23.5 63.5 23.5 60.8 C23.5 57.5 24.8 53.8 28 50 Z" fill="#f59e0b"/>
        <path d="M28 55.2 C29.6 57.5 30.2 59.3 30.2 61 C30.2 62.3 29.2 63.3 28 63.3 C26.8 63.3 25.8 62.3 25.8 61 C25.8 59.3 26.4 57.5 28 55.2 Z" fill="#fef08a"/>
        <rect x="12" y="76" width="32" height="5" rx="2" fill="${capCol}" stroke="#e4be6a" stroke-width="1.2"/>
        <path d="M19 81 L37 81 L33 89 L23 89 Z" fill="#c99738"/>
        <line x1="28" y1="89" x2="28" y2="103" stroke="#c99738" stroke-width="1.8"/>
        <circle cx="28" cy="105.5" r="3" fill="#c99738"/>
        <line x1="64" y1="0" x2="64" y2="34" stroke="#d49f2a" stroke-width="1.5" stroke-dasharray="2 2"/>
        <path d="M58 42 C58 37 70 37 70 42 Z" fill="#c99738"/>
        <path d="M57 42 L71 42 L73 66 L55 66 Z" fill="#fffbeb" stroke="#c99738" stroke-width="1.5"/>
        <circle cx="64" cy="54" r="4" fill="#fbbf24"/>
        <rect x="55" y="66" width="18" height="3.8" rx="1.5" fill="${capCol}"/>
        <polygon points="64,74 65.5,77.5 69,78 66.2,80.4 67,84 64,82 61,84 61.8,80.4 59,78 62.5,77.5" fill="${pal.starColor}"/>
      </svg>`;
  }

  function buildOrnamentWatermarkSvg(pal) {
    const col = pal.wmStroke || "#c99738";
    return `
      <svg class="ram-wm-ornament-svg" viewBox="0 0 360 360" width="320" height="320" fill="none" aria-hidden="true">
        <g stroke="${col}" stroke-width="2">
          <circle cx="180" cy="180" r="142" stroke-dasharray="6 5"/>
          <circle cx="180" cy="180" r="118"/>
          <rect x="96" y="96" width="168" height="168" transform="rotate(0 180 180)"/>
          <rect x="96" y="96" width="168" height="168" transform="rotate(45 180 180)"/>
          <rect x="116" y="116" width="128" height="128" transform="rotate(22.5 180 180)"/>
          <rect x="116" y="116" width="128" height="128" transform="rotate(67.5 180 180)"/>
          <circle cx="180" cy="180" r="54"/>
        </g>
        <path d="M180 138 C163 140 151 154 152 172 C154 190 168 202 186 201 C197 200 206 194 211 186 C204 189 196 188 189 183 C176 175 173 158 181 146 C183 142 186 139 190 137 C187 137 183 137 180 138 Z" fill="${col}"/>
      </svg>`;
  }

  function renderRamadanPlanModal() {
    const body = document.getElementById("ramadan-plan-body");
    if (!body) return;
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const isRtl = isRtlLangCode(lang);
    const cfg = getRamadanConfig();
    const pal = RAM_STYLE_PALETTES[cfg.timetableStyle] || RAM_STYLE_PALETTES.pearl_gold;
    const rows = computeRamadanRows(cfg, lang);

    const titleEl = document.getElementById("lbl-ramadan-modal-title");
    if (titleEl) {
      titleEl.textContent = `${ui.title}${cfg.hijriYear ? ` ${cfg.hijriYear} ${ui.hijriSuffix}` : ""}`;
    }

    if (!rows.length) {
      body.innerHTML = `<div class="alert-box alert-info" style="text-align:center;padding:24px;">🌙 ${U.escapeHtml(ui.notSet)}</div>`;
      body.dataset.printHtml = "";
      return;
    }

    const firstRow = rows[0];
    const lastRow = rows[rows.length - 1];
    const dateSpan = `${firstRow.dateStr} – ${lastRow.dateStr}`;
    const welcomeTxt = U.pickLang(cfg.welcome, lang) || U.pickLang(U.DEFAULT_RAMADAN_WELCOME, lang);
    const taraweehTxt = (cfg.taraweehNote && U.pickLang(cfg.taraweehNote, lang).trim()) || "";
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const logoSrc = typeof getBrandLogoUrl === "function" ? getBrandLogoUrl() : "images/logo-main.png?v=11.75";
    const moonNote = (HIJRI_MOON_NOTE && (HIJRI_MOON_NOTE[lang] || HIJRI_MOON_NOTE.nb)) || "±1 dag";
    const isoH = (s) => (isRtl && U && typeof U.isolateLtrHtml === "function") ? U.isolateLtrHtml(s) : s;
    const styleCls = `is-style-${pal.key.replace("_gold", "")}`;

    const tableRowsHtml = rows.map((r) => {
      const rowCls = r.isQadrOdd ? "is-ram-qadr" : (r.isFri ? "is-ram-fri" : "");
      return `
        <tr class="${rowCls}">
          <td class="ram-day-cell"><strong>${r.ramDay}</strong>${r.isQadrOdd ? ' <span title="Laylat al-Qadr">✨</span>' : ""}</td>
          <td dir="ltr" style="white-space:nowrap;">${U.escapeHtml(r.dateStr)}</td>
          <td style="white-space:nowrap;">${U.escapeHtml(r.wkDay)}</td>
          ${cfg.showImsak ? `<td dir="ltr" class="ram-imsak-cell"><strong>${U.escapeHtml(r.imsak)}</strong></td>` : ""}
          <td dir="ltr">${U.escapeHtml(r.fajr)}</td>
          <td dir="ltr">${U.escapeHtml(r.sunrise)}</td>
          <td dir="ltr">${U.escapeHtml(r.dhuhr)}</td>
          <td dir="ltr">${U.escapeHtml(r.asr)}</td>
          <td dir="ltr" class="ram-iftar-cell"><strong>${U.escapeHtml(r.maghrib)}</strong></td>
          <td dir="ltr">${U.escapeHtml(r.isha)}</td>
        </tr>`;
    }).join("");

    // Translucent Watermark Layer behind the table (Logo, Islamic Ornament, Both, or None)
    const wmOp = cfg.watermarkOpacity;
    const wmHtml = cfg.watermarkMode === "none" ? "" : `
      <div class="ram-table-wm-layer" style="opacity:${wmOp};" aria-hidden="true">
        ${(cfg.watermarkMode === "ornament" || cfg.watermarkMode === "both") ? buildOrnamentWatermarkSvg(pal) : ""}
        ${(cfg.watermarkMode === "logo" || cfg.watermarkMode === "both") ? `<img src="${U.escapeHtml(logoSrc)}" alt="" class="ram-wm-logo-img" width="220" height="220" />` : ""}
      </div>`;

    const headerBannerHtml = `
      <div class="ram-hero-banner ${styleCls}" dir="${isRtl ? "rtl" : "ltr"}">
        ${buildLanternSvg("start", pal)}
        <div class="ram-hero-center">
          <div class="ram-hero-karem-tag">✦ ${U.escapeHtml(ui.karemTag)} ✦</div>
          <div class="ram-hero-brand-row">
            <span class="ram-hero-logo-medallion">
              <img src="${U.escapeHtml(logoSrc)}" alt="Nor Kultursenter Harstad" class="ram-hero-logo print-keep-color" width="54" height="54" loading="eager" decoding="sync" />
            </span>
            <div style="text-align:start;">
              <h4 class="ram-hero-title">${U.escapeHtml(ui.title)} ${cfg.hijriYear ? `<bdi dir="ltr">${U.escapeHtml(cfg.hijriYear)}</bdi> ${U.escapeHtml(ui.hijriSuffix)}` : ""}</h4>
              <div class="ram-hero-sub">${isoH(`${U.escapeHtml(U.tMain("footerOrgName"))} • ${U.escapeHtml(dateSpan)} • 🕌 ${U.escapeHtml(U.tMain("jumuah"))}: ${U.escapeHtml(jumuahTime)}`)}</div>
            </div>
          </div>
          <p class="ram-hero-welcome">${U.escapeHtml(welcomeTxt)}</p>
        </div>
        ${buildLanternSvg("end", pal)}
      </div>`;

    const tableHtml = `
      <div class="ram-table-stage ${styleCls}">
        ${wmHtml}
        <table class="data-table print-prayer-table ram-prayer-table ${styleCls}">
          <thead>
            <tr>
              <th>${U.escapeHtml(ui.colRam)}</th>
              <th>${U.escapeHtml(ui.colDate)}</th>
              <th>${U.escapeHtml(ui.colDay)}</th>
              ${cfg.showImsak ? `<th class="ram-imsak-th">${U.escapeHtml(ui.colImsak)}</th>` : ""}
              <th>${U.escapeHtml(U.tMain("fajr"))}</th>
              <th>${U.escapeHtml(U.tMain("sunriseLabel"))}</th>
              <th>${U.escapeHtml(U.tMain("dhuhr"))}</th>
              <th>${U.escapeHtml(U.tMain("asr"))}</th>
              <th class="ram-iftar-th">${U.escapeHtml(U.tMain("maghrib"))} <small>${U.escapeHtml(ui.iftarTag)}</small></th>
              <th>${U.escapeHtml(U.tMain("isha"))}</th>
            </tr>
          </thead>
          <tbody>${tableRowsHtml}</tbody>
        </table>
      </div>`;

    const footerHtml = `
      <div class="ram-sheet-footer ${styleCls}" dir="${isRtl ? "rtl" : "ltr"}">
        <div class="ram-legend-row">
          ${cfg.showImsak ? `<span>${U.escapeHtml((ui.imsakNote || "").replace("{m}", String(cfg.imsakOffsetMin)))}</span>` : ""}
          <span>${U.escapeHtml(ui.fridayLegend)}</span>
          <span>${U.escapeHtml(ui.qadrLegend)}</span>
          <span>🌙 ${U.escapeHtml(moonNote)}</span>
        </div>
        ${taraweehTxt ? `<div class="ram-taraweeh-strip"><strong>${U.escapeHtml(ui.taraweehLbl)}</strong> ${U.escapeHtml(taraweehTxt)}</div>` : ""}
        <div class="ram-dua-strip">
          <strong>${U.escapeHtml(ui.iftarDuaLbl)}</strong>
          <span dir="rtl" lang="ar" class="ram-dua-ar">${IFTAR_DUA_AR}</span>
          ${lang !== "ar" ? `<span class="ram-dua-tr"> — ${U.escapeHtml(ui.iftarDuaTr)}</span>` : ""}
        </div>
        <div class="ram-org-foot">
          <span>${isoH(`${U.escapeHtml(U.tMain("footerOrgName"))} • ${U.escapeHtml(U.tMain("footerAddress"))} • ${U.escapeHtml(U.tMain("footerOrgNr"))}`)}</span>
          <span dir="ltr">norkultursenter.no</span>
        </div>
      </div>`;

    body.innerHTML = `<div class="ram-modal-frame ${styleCls}">${headerBannerHtml}<div class="table-responsive">${tableHtml}</div>${footerHtml}</div>`;
    body.dataset.printHtml = `<div class="ram-a4-sheet mp-a4-sheet ${styleCls}" dir="${isRtl ? "rtl" : "ltr"}">${headerBannerHtml}<div class="mp-a4-table-wrap">${tableHtml}</div>${footerHtml}</div>`;
  }

  // ---- CANVAS VECTOR LUXURY RAMADAN ARTWORK HELPERS (300 DPI A4 PDF) ----
  function drawCanvasLantern(ctx, cx, topY, scale, pal) {
    ctx.save();
    ctx.translate(cx, topY);
    ctx.scale(scale, scale);
    ctx.strokeStyle = "#c99738";
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 22); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 26, 4.8, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#c99738";
    ctx.beginPath(); ctx.moveTo(-14, 41); ctx.quadraticCurveTo(0, 25, 14, 41); ctx.closePath(); ctx.fill();
    ctx.fillStyle = pal.lanternCap || "#8a6116";
    ctx.fillRect(-19, 41, 38, 6.5);
    ctx.strokeStyle = "#e4be6a"; ctx.lineWidth = 1.4;
    ctx.strokeRect(-19, 41, 38, 6.5);
    ctx.fillStyle = pal.lanternBody || "#fff9e6";
    ctx.beginPath();
    ctx.moveTo(-16, 47.5); ctx.lineTo(16, 47.5); ctx.lineTo(22, 95); ctx.lineTo(-22, 95);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#c99738"; ctx.lineWidth = 2.3; ctx.stroke();
    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.moveTo(-10, 56); ctx.quadraticCurveTo(0, 47, 10, 56); ctx.lineTo(13, 90); ctx.lineTo(-13, 90);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#d49f2a"; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.moveTo(0, 60); ctx.bezierCurveTo(7, 68, 8, 80, 0, 82.5); ctx.bezierCurveTo(-8, 80, -7, 68, 0, 60);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.moveTo(0, 67); ctx.bezierCurveTo(3.5, 72, 4, 78, 0, 79.5); ctx.bezierCurveTo(-4, 78, -3.5, 72, 0, 67);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = pal.lanternCap || "#8a6116";
    ctx.fillRect(-23, 95, 46, 6.5);
    ctx.strokeStyle = "#e4be6a"; ctx.lineWidth = 1.4;
    ctx.strokeRect(-23, 95, 46, 6.5);
    ctx.fillStyle = "#c99738";
    ctx.beginPath(); ctx.moveTo(-14, 101.5); ctx.lineTo(14, 101.5); ctx.lineTo(8, 112); ctx.lineTo(-8, 112); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 112); ctx.lineTo(0, 126); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 129, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawCanvasStar8(ctx, sx, sy, rOut, rIn, color) {
    ctx.save();
    ctx.beginPath();
    for (let k = 0; k < 16; k++) {
      const ang = (k * Math.PI) / 8 - Math.PI / 2;
      const r = k % 2 === 0 ? rOut : rIn;
      const px = sx + r * Math.cos(ang), py = sy + r * Math.sin(ang);
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawCanvasCrescent(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0.25 * Math.PI, 1.82 * Math.PI, false);
    ctx.arc(cx + r * 0.42, cy - r * 0.12, r * 0.78, 1.72 * Math.PI, 0.36 * Math.PI, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCanvasOrnamentWatermark(ctx, cx, cy, radius, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, radius * 0.82, 0, Math.PI * 2); ctx.stroke();
    for (let a = 0; a < 4; a++) {
      ctx.save();
      ctx.rotate((a * Math.PI) / 8);
      const s = radius * 1.12;
      ctx.strokeRect(-s / 2, -s / 2, s, s);
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, radius * 0.38, 0, Math.PI * 2); ctx.stroke();
    drawCanvasCrescent(ctx, -4, 0, radius * 0.24, color);
    ctx.restore();
  }

  function drawCanvasMashrabiyaArch(ctx, x, y, w, h, pal) {
    ctx.save();
    // Subtle geometric lattice in top corners of header
    ctx.strokeStyle = pal.darkHeader ? "rgba(246, 220, 155, 0.14)" : "rgba(201, 151, 56, 0.22)";
    ctx.lineWidth = 1.1;
    const step = 28;
    for (let gx = x; gx < x + w; gx += step) {
      for (let gy = y; gy < y + h; gy += step) {
        if (gx > x + 165 && gx < x + w - 165 && gy > y + 48) continue;
        ctx.beginPath();
        ctx.moveTo(gx + step / 2, gy);
        ctx.lineTo(gx + step, gy + step / 2);
        ctx.lineTo(gx + step / 2, gy + step);
        ctx.lineTo(gx, gy + step / 2);
        ctx.closePath();
        ctx.stroke();
      }
    }
    // Sculpted Islamic pointed arch framing central header text
    const ax1 = x + 130, ax2 = x + w - 130, amid = x + w / 2;
    ctx.fillStyle = pal.hdrArchFill;
    ctx.beginPath();
    ctx.moveTo(ax1, y + h);
    ctx.lineTo(ax1, y + 72);
    ctx.quadraticCurveTo(ax1 + 44, y + 44, amid, y + 10);
    ctx.quadraticCurveTo(ax2 - 44, y + 44, ax2, y + 72);
    ctx.lineTo(ax2, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = pal.hdrArchStroke;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();
  }

  async function buildRamadanA4PdfBlob() {
    if (typeof wrapJpegPagesAsA4PdfBlob !== "function" || typeof canvasToJpegPageObj !== "function") return null;
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const isRtl = isRtlLangCode(lang);
    const cfg = getRamadanConfig();
    const pal = RAM_STYLE_PALETTES[cfg.timetableStyle] || RAM_STYLE_PALETTES.pearl_gold;
    const rows = computeRamadanRows(cfg, lang);
    if (!rows.length) return null;

    const W = 1240, H = 1754, SCALE = 2.0; // True 300 DPI A4
    const cv = document.createElement("canvas");
    cv.width = Math.round(W * SCALE);
    cv.height = Math.round(H * SCALE);
    const ctx = cv.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const fontFamily = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch {} }

    const isoT = (s) => (isRtl && U && typeof U.isolateLtrTokens === "function") ? U.isolateLtrTokens(s) : s;

    // 1. Clean Ink-Saving White Sheet + Double Luxury Ornamental Frame
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = pal.frameOuter;
    ctx.lineWidth = 3.2;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.strokeStyle = pal.frameInner;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(33, 33, W - 66, H - 66);
    [[48, 48], [W - 48, 48], [48, H - 48], [W - 48, H - 48]].forEach(([sx, sy]) => drawCanvasStar8(ctx, sx, sy, 10, 4.5, "#c99738"));

    // 2. Luxury Arch Header (Pearl Gold [Default] / Emerald Gold / Midnight Navy Gold)
    const hdrX = 46, hdrY = 46, hdrW = W - 92, hdrH = 210;
    const hdrGrad = ctx.createLinearGradient(hdrX, hdrY, hdrX + hdrW, hdrY + hdrH);
    hdrGrad.addColorStop(0, pal.hdrGrad0);
    hdrGrad.addColorStop(1, pal.hdrGrad1);
    ctx.fillStyle = hdrGrad;
    ctx.fillRect(hdrX, hdrY, hdrW, hdrH);

    drawCanvasMashrabiyaArch(ctx, hdrX, hdrY, hdrW, hdrH, pal);

    ctx.strokeStyle = "#c99738";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(hdrX, hdrY, hdrW, hdrH);
    ctx.fillStyle = pal.hdrTopBar;
    ctx.fillRect(hdrX, hdrY, hdrW, 5);
    ctx.fillStyle = "#c99738";
    ctx.fillRect(hdrX, hdrY + hdrH - 3.5, hdrW, 3.5);

    // Pair of hanging glowing Moroccan lanterns on BOTH sides + crescent & stars
    drawCanvasLantern(ctx, hdrX + 46, hdrY + 5, 1.15, pal);
    drawCanvasLantern(ctx, hdrX + hdrW - 46, hdrY + 5, 1.15, pal);
    drawCanvasLantern(ctx, hdrX + 104, hdrY + 5, 0.72, pal);
    drawCanvasLantern(ctx, hdrX + hdrW - 104, hdrY + 5, 0.72, pal);
    drawCanvasStar8(ctx, hdrX + 160, hdrY + 34, 8, 3.6, pal.starColor);
    drawCanvasStar8(ctx, hdrX + hdrW - 160, hdrY + 34, 8, 3.6, pal.starColor);
    drawCanvasCrescent(ctx, W / 2 - 4, hdrY + 34, 15, pal.crescentColor);
    drawCanvasStar8(ctx, W / 2 + 12, hdrY + 32, 6.5, 3, pal.starColor);

    // Balanced Center Logo inside an ornate circular antique-gold medallion!
    const logoSrc = typeof getBrandLogoUrl === "function" ? getBrandLogoUrl() : "images/logo-main.png?v=11.75";
    const logoIm = typeof loadImgForPdfCanvas === "function" ? await loadImgForPdfCanvas(logoSrc) : null;
    if (logoIm) {
      const lSz = 82;
      const lx = isRtl ? (hdrX + hdrW - 168 - lSz) : (hdrX + 168);
      const ly = hdrY + 64;
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(lx + lSz / 2, ly + lSz / 2, lSz / 2 + 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#c99738";
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.drawImage(logoIm, lx + 2, ly + 2, lSz - 4, lSz - 4);
      ctx.restore();
    }

    const firstRow = rows[0], lastRow = rows[rows.length - 1];
    const dateSpan = `${firstRow.dateStr} – ${lastRow.dateStr}`;
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const welcomeTxt = U.pickLang(cfg.welcome, lang) || U.pickLang(U.DEFAULT_RAMADAN_WELCOME, lang);
    const taraweehTxt = (cfg.taraweehNote && U.pickLang(cfg.taraweehNote, lang).trim()) || "";

    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = pal.titleColor;
    ctx.font = `800 32px ${fontFamily}`;
    const mainTitle = `${ui.title}${cfg.hijriYear ? ` ${cfg.hijriYear} ${ui.hijriSuffix}` : ""}`;
    ctx.fillText(isoT(mainTitle), W / 2, hdrY + 58, hdrW - 440);

    ctx.fillStyle = pal.subColor;
    ctx.font = `700 19.5px ${fontFamily}`;
    const sub1 = `${U.tMain("footerOrgName")}   •   ${dateSpan}   •   ${U.tMain("jumuah")}: ${jumuahTime}`;
    ctx.fillText(isoT(sub1), W / 2, hdrY + 104, hdrW - 410);

    // Welcome Greeting (max 2 centered lines)
    ctx.fillStyle = pal.welColor;
    ctx.font = `600 17px ${fontFamily}`;
    const maxWelW = hdrW - 320;
    const words = String(welcomeTxt || "").split(/\s+/);
    let wLine1 = "", wLine2 = "";
    for (const wd of words) {
      const t1 = wLine1 ? `${wLine1} ${wd}` : wd;
      if (!wLine2 && ctx.measureText(t1).width <= maxWelW) wLine1 = t1;
      else wLine2 = wLine2 ? `${wLine2} ${wd}` : wd;
    }
    ctx.fillText(isoT(wLine1), W / 2, hdrY + 140, maxWelW);
    if (wLine2) ctx.fillText(isoT(wLine2), W / 2, hdrY + 168, maxWelW);

    // 3. 30-Day Ramadan Table (10 cols with Imsak or 9 cols without; sum = 1144px)
    const tableX = 48, tableW = W - 96;
    const startY = 272, bottomTableY = taraweehTxt ? 1582 : 1608;
    const headerH = 48;
    const rowH = (bottomTableY - startY - headerH) / rows.length;
    const hasIms = cfg.showImsak === true;
    const imsColIdx = hasIms ? 3 : -1;
    const iftarColIdx = hasIms ? 8 : 7;
    const colWidths = hasIms
      ? [86, 140, 120, 114, 114, 114, 114, 114, 114, 114]
      : [96, 152, 134, 127, 127, 127, 127, 127, 127];
    const colTitles = hasIms
      ? [ui.colRam, ui.colDate, ui.colDay, ui.colImsak, U.tMain("fajr"), U.tMain("sunriseLabel"), U.tMain("dhuhr"), U.tMain("asr"), `${U.tMain("maghrib")} ${ui.iftarTag}`, U.tMain("isha")]
      : [ui.colRam, ui.colDate, ui.colDay, U.tMain("fajr"), U.tMain("sunriseLabel"), U.tMain("dhuhr"), U.tMain("asr"), `${U.tMain("maghrib")} ${ui.iftarTag}`, U.tMain("isha")];
    const colOrder = colWidths.map((_, i) => i);
    if (isRtl) colOrder.reverse();
    const colX = [];
    let cx = tableX;
    colOrder.forEach((ci) => { colX[ci] = { x: cx, w: colWidths[ci] }; cx += colWidths[ci]; });

    // Light ink-saving table header
    ctx.fillStyle = pal.thBg;
    ctx.fillRect(tableX, startY, tableW, headerH);
    if (hasIms) {
      ctx.fillStyle = "#e0f2fe";
      ctx.fillRect(colX[imsColIdx].x, startY, colX[imsColIdx].w, headerH);
    }
    ctx.fillStyle = pal.iftarThBg;
    ctx.fillRect(colX[iftarColIdx].x, startY, colX[iftarColIdx].w, headerH);
    ctx.strokeStyle = pal.thBorder;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(tableX, startY, tableW, headerH);
    ctx.fillStyle = "#c99738";
    ctx.fillRect(tableX, startY + headerH - 3, tableW, 3);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    colTitles.forEach((lbl, ci) => {
      ctx.fillStyle = ci === iftarColIdx ? pal.iftarThText : (ci === imsColIdx ? "#0c4a6e" : pal.thText);
      const hdrSz = ci === iftarColIdx ? (hasIms ? "16.5" : "18.5") : (hasIms ? "17.5" : "19.5");
      ctx.font = `800 ${hdrSz}px ${fontFamily}`;
      ctx.fillText(lbl, colX[ci].x + colX[ci].w / 2, startY + headerH / 2 - 1, colX[ci].w - 8);
    });

    // Data row backgrounds first
    rows.forEach((r, idx) => {
      const ry = startY + headerH + idx * rowH;
      if (r.isQadrOdd) ctx.fillStyle = pal.qadrBg;
      else if (r.isFri) ctx.fillStyle = pal.friBg;
      else ctx.fillStyle = (idx % 2 === 0) ? "#ffffff" : "#fbfbfc";
      ctx.fillRect(tableX, ry, tableW, rowH);

      if (!r.isQadrOdd && !r.isFri) {
        if (hasIms) {
          ctx.fillStyle = "#f0f9ff";
          ctx.fillRect(colX[imsColIdx].x, ry, colX[imsColIdx].w, rowH);
        }
        ctx.fillStyle = pal.iftarCellBg;
        ctx.fillRect(colX[iftarColIdx].x, ry, colX[iftarColIdx].w, rowH);
      }
      if (r.isQadrOdd || r.isFri) {
        ctx.fillStyle = r.isQadrOdd ? pal.qadrBar : pal.friBar;
        ctx.fillRect(isRtl ? (tableX + tableW - 5) : tableX, ry, 5, rowH);
      }
    });

    // Translucent Center Watermark Layer drawn cleanly OVER cell fills and UNDER grid lines & text!
    if (cfg.watermarkMode !== "none") {
      const wmCy = startY + headerH + (bottomTableY - startY - headerH) / 2;
      ctx.save();
      ctx.globalAlpha = cfg.watermarkOpacity;
      if (cfg.watermarkMode === "ornament" || cfg.watermarkMode === "both") {
        drawCanvasOrnamentWatermark(ctx, W / 2, wmCy, 270, pal.wmStroke);
      }
      if ((cfg.watermarkMode === "logo" || cfg.watermarkMode === "both") && logoIm) {
        const wmSz = cfg.watermarkMode === "both" ? 310 : 390;
        ctx.drawImage(logoIm, W / 2 - wmSz / 2, wmCy - wmSz / 2, wmSz, wmSz);
      }
      ctx.restore();
    }

    // Crisp Grid Lines & Row Text on top of watermark
    rows.forEach((r, idx) => {
      const ry = startY + headerH + idx * rowH;
      ctx.strokeStyle = pal.gridBorder;
      ctx.lineWidth = 1;
      ctx.strokeRect(tableX, ry, tableW, rowH);
      const ramStr = r.isQadrOdd ? `${r.ramDay} ★` : String(r.ramDay);
      const vals = hasIms
        ? [ramStr, isoT(r.dateStr), r.wkDay, r.imsak, r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha]
        : [ramStr, isoT(r.dateStr), r.wkDay, r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha];
      vals.forEach((val, ci) => {
        ctx.fillStyle = ci === 0 ? (r.isQadrOdd ? "#0F513D" : "#0b2239") : (ci === iftarColIdx ? pal.iftarCellText : (ci === imsColIdx ? "#0c4a6e" : "#0b2239"));
        const isBold = ci === 0 || ci === iftarColIdx || ci === imsColIdx || r.isFri || r.isQadrOdd;
        const fSz = ci === 1 ? (hasIms ? 16.5 : 17.5) : (ci === 2 ? (hasIms ? 17 : 18) : (hasIms ? 18.5 : 19.5));
        ctx.font = `${isBold ? "800" : "600"} ${fSz}px ${fontFamily}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(val, colX[ci].x + colX[ci].w / 2, ry + rowH / 2, colX[ci].w - 8);
      });
    });

    // Crisp outer border around table
    ctx.strokeStyle = pal.thBorder;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(tableX, startY, tableW, bottomTableY - startY);

    // 4. Footer (Legend + Optional Taraweeh Note + Iftar Dua + Org/Address/Org.nr.)
    const moonNote = (HIJRI_MOON_NOTE && (HIJRI_MOON_NOTE[lang] || HIJRI_MOON_NOTE.nb)) || "±1 dag";
    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    let fy = bottomTableY + 22;
    ctx.fillStyle = "#0F513D";
    ctx.font = `700 15px ${fontFamily}`;
    const imsLeg = cfg.showImsak ? `${(ui.imsakNote || "").replace("{m}", String(cfg.imsakOffsetMin))}   •   ` : "";
    ctx.fillText(isoT(`${imsLeg}${ui.fridayLegend}   •   ${ui.qadrLegend}   •   🌙 ${moonNote}`), W / 2, fy, tableW);
    fy += 26;

    if (taraweehTxt) {
      ctx.fillStyle = "#0b2239";
      ctx.font = `700 15.5px ${fontFamily}`;
      ctx.fillText(isoT(`${ui.taraweehLbl} ${taraweehTxt}`), W / 2, fy, tableW);
      fy += 26;
    }

    ctx.fillStyle = "#7a520b";
    ctx.font = `700 16.5px "Cairo", "IBM Plex Sans Arabic", sans-serif`;
    const duaLine = lang === "ar" ? `${ui.iftarDuaLbl} ${IFTAR_DUA_AR}` : `${ui.iftarDuaLbl} ${IFTAR_DUA_AR} — ${ui.iftarDuaTr}`;
    ctx.fillText(duaLine, W / 2, fy, tableW);
    fy += 28;

    ctx.fillStyle = "#334155";
    ctx.font = `700 14.5px ${fontFamily}`;
    const orgFoot = `${U.tMain("footerOrgName")}  •  ${U.tMain("footerAddress")}  •  ${U.tMain("footerOrgNr")}  •  norkultursenter.no`;
    ctx.fillText(isoT(orgFoot), W / 2, Math.min(fy, 1702), tableW);

    const pageObj = await canvasToJpegPageObj(cv);
    return wrapJpegPagesAsA4PdfBlob([pageObj]);
  }

  async function downloadRamadanPdf(triggerLblId) {
    const ui = getRamUi(B.getLang());
    const cfg = getRamadanConfig();
    const lblEl = triggerLblId ? document.getElementById(triggerLblId) : null;
    const oldTxt = lblEl ? lblEl.textContent : "";
    if (lblEl) lblEl.textContent = "⏳...";
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.pdfBusy, "info", 2800);
    try {
      const pdfBlob = await buildRamadanA4PdfBlob();
      if (!pdfBlob) return;
      const fname = `NKS-Harstad-Ramadan-${cfg.hijriYear || "1448"}.pdf`;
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
      if (lblEl) lblEl.textContent = oldTxt;
    }
  }

  async function shareRamadanPdfWhatsApp() {
    const ui = getRamUi(B.getLang());
    const cfg = getRamadanConfig();
    const pdfBlob = await buildRamadanA4PdfBlob();
    if (!pdfBlob) return;
    const fname = `NKS-Harstad-Ramadan-${cfg.hijriYear || "1448"}.pdf`;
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

  function printRamadanPlan() {
    if (typeof isMobileOrTabletDevice === "function" && isMobileOrTabletDevice()) {
      downloadRamadanPdf("lbl-print-ramadan-plan");
      return;
    }
    const pr = document.getElementById("print-root");
    const body = document.getElementById("ramadan-plan-body");
    if (pr && body && typeof triggerScopedDesktopPrint === "function") {
      pr.innerHTML = body.dataset.printHtml || body.innerHTML;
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
      const suhDesc = (ui.icsDescSuhoor || "Fajr: {fajr}")
        .replace("{fajr}", r.fajr)
        .replace("{imsak}", r.imsak);
      lines.push("BEGIN:VEVENT");
      lines.push(`UID:nks-ram-${cfg.hijriYear || "1448"}-d${r.ramDay}-suhoor@norkultursenter.no`);
      lines.push(`DTSTAMP:${nowStamp}`);
      lines.push(`DTSTART;TZID=Europe/Oslo:${suhStart}`);
      lines.push(`DTEND;TZID=Europe/Oslo:${suhEnd}`);
      lines.push(`SUMMARY:${escapeRamIcsText(suhSum)}`);
      lines.push(`DESCRIPTION:${escapeRamIcsText(suhDesc)}`);
      lines.push(`LOCATION:${locStr}`);
      lines.push("BEGIN:VALARM");
      lines.push("ACTION:DISPLAY");
      lines.push("TRIGGER:-PT15M");
      lines.push(`DESCRIPTION:${escapeRamIcsText(suhSum)}`);
      lines.push("END:VALARM");
      lines.push("END:VEVENT");

      const iftStart = `${ymd}T${addMinutesToHHMM(r.maghrib, 0)}`;
      const iftEnd = `${ymd}T${addMinutesToHHMM(r.maghrib, 30)}`;
      const iftSum = (ui.icsIftar || "Iftar / Maghrib (Day {d})").replace("{d}", String(r.ramDay));
      const iftDesc = (ui.icsDescIftar || "Maghrib: {maghrib}")
        .replace("{maghrib}", r.maghrib)
        .replace("{dua}", IFTAR_DUA_AR);
      lines.push("BEGIN:VEVENT");
      lines.push(`UID:nks-ram-${cfg.hijriYear || "1448"}-d${r.ramDay}-iftar@norkultursenter.no`);
      lines.push(`DTSTAMP:${nowStamp}`);
      lines.push(`DTSTART;TZID=Europe/Oslo:${iftStart}`);
      lines.push(`DTEND;TZID=Europe/Oslo:${iftEnd}`);
      lines.push(`SUMMARY:${escapeRamIcsText(iftSum)}`);
      lines.push(`DESCRIPTION:${escapeRamIcsText(iftDesc)}`);
      lines.push(`LOCATION:${locStr}`);
      lines.push("BEGIN:VALARM");
      lines.push("ACTION:DISPLAY");
      lines.push("TRIGGER:-PT10M");
      lines.push(`DESCRIPTION:${escapeRamIcsText(iftSum)}`);
      lines.push("END:VALARM");
      lines.push("END:VEVENT");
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
    UI: RAM_UI_9
  };
})();
