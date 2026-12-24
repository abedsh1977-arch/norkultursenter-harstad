/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MODULE: RAMADAN 30-DAY PRAYER TIMETABLE (v11.73)
   Loaded on-demand ONLY when user opens the Ramadan Timetable modal (0 KB on homepage!)
   Includes festive SVG Lanterns/Crescents + Single-Page 300 DPI Festive A4 PDF Generator
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, getBrandLogoUrl, isRtlLangCode, formatWeekdayName,
    wrapJpegPagesAsA4PdfBlob, canvasToJpegPageObj, loadImgForPdfCanvas,
    triggerScopedDesktopPrint, isMobileOrTabletDevice, HIJRI_MOON_NOTE
  } = B;

  const RAM_UI_9 = {"nb": {"title": "Ramadan-bønnetabell", "btnLabel": "Ramadan-bønnetabell (30 dager)", "colRam": "Ramadan", "colDate": "Dato", "colDay": "Dag", "iftarTag": "(Iftar)", "qadrLegend": "✨ Odde netter i de siste 10 dagene (Laylat al-Qadr)", "fridayLegend": "🕌 Fredag (Jumuah)", "iftarDuaLbl": "Dua ved Iftar:", "iftarDuaTr": "Dhahaba az-zama'u wabtallatil-'uruqu wa thabatal-ajru in sha Allah.", "notSet": "Ramadan-tabellen er ikke aktivert ennå. Administrator angir første dag i Ramadan fra kontrollpanelet.", "pdfBusy": "⏳ Lager Ramadan PDF (A4)...", "pdfDone": "✅ Ramadan-bønnetabell (PDF) er klar!", "hijriSuffix": "H", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} min før Fajr (forsiktighetstid)", "icsBtn": "Kalender (.ics)", "icsDone": "✅ Ramadan-kalender (.ics) for 30 dager ble lastet ned!", "icsSuhoor": "🌙 Suhoor / Fajr (Ramadan dag {d})", "icsIftar": "🌅 Iftar / Maghrib (Ramadan dag {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Maghrib (Iftar): {maghrib} — Dua: {dua} — Nor Kultursenter Harstad"}, "en": {"title": "Ramadan Prayer Timetable", "btnLabel": "Ramadan Prayer Timetable (30 Days)", "colRam": "Ramadan", "colDate": "Date", "colDay": "Day", "iftarTag": "(Iftar)", "qadrLegend": "✨ Odd nights of the last 10 days (Laylat al-Qadr)", "fridayLegend": "🕌 Friday (Jumuah)", "iftarDuaLbl": "Iftar Dua:", "iftarDuaTr": "The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.", "notSet": "The Ramadan timetable has not been activated yet. Admin can set the first day of Ramadan in the Admin Panel.", "pdfBusy": "⏳ Generating Ramadan A4 PDF...", "pdfDone": "✅ Ramadan A4 PDF is ready!", "hijriSuffix": "AH", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} min before Fajr (precautionary)", "icsBtn": "Calendar (.ics)", "icsDone": "✅ 30-day Ramadan calendar (.ics) downloaded!", "icsSuhoor": "🌙 Suhoor / Fajr (Ramadan Day {d})", "icsIftar": "🌅 Iftar / Maghrib (Ramadan Day {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Maghrib (Iftar): {maghrib} — Dua: {dua} — Nor Kultursenter Harstad"}, "ar": {"title": "إمساكية ومواقيت شهر رمضان المبارك", "btnLabel": "إمساكية ومواقيت شهر رمضان (30 يوماً)", "colRam": "رمضان", "colDate": "التاريخ", "colDay": "اليوم", "iftarTag": "(الإفطار)", "qadrLegend": "✨ الليالي الوترية من العشر الأواخر (ليلة القدر)", "fridayLegend": "🕌 يوم الجمعة", "iftarDuaLbl": "دعاء الإفطار:", "iftarDuaTr": "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ", "notSet": "لم يُعتمَد جدول شهر رمضان بعد؛ يمكن للإدارة تحديد أول يوم في رمضان من لوحة التحكم.", "pdfBusy": "⏳ جارٍ تجهيز إمساكية رمضان PDF (A4)...", "pdfDone": "✅ إمساكية شهر رمضان (PDF) جاهزة!", "hijriSuffix": "هـ", "colImsak": "الإمساك", "imsakNote": "⏱️ الإمساك الاحتياطي = قبل الفجر بـ {m} دقيقة", "icsBtn": "إضافة للتقويم (.ics)", "icsDone": "✅ تم تحميل ملف تقويم رمضان (.ics) لمواعيد السحور والإفطار!", "icsSuhoor": "🌙 السحور والفجر (اليوم {d} من رمضان)", "icsIftar": "🌅 الإفطار والمغرب (اليوم {d} من رمضان)", "icsDescSuhoor": "الفجر: {fajr} • الإمساك: {imsak} — مركز نور الثقافي بهارستاد", "icsDescIftar": "المغرب (الإفطار): {maghrib} — دعاء الإفطار: {dua} — مركز نور الثقافي بهارستاد"}, "so": {"title": "Jadwalka Salaadda Bisha Ramadaan", "btnLabel": "Jadwalka Ramadaan (30 Maalmood)", "colRam": "Ramadaan", "colDate": "Taariikh", "colDay": "Maalin", "iftarTag": "(Afur)", "qadrLegend": "✨ Habeennada tirada is-dhaafka ee 10-ka dambe (Laylatul-Qadri)", "fridayLegend": "🕌 Jimce", "iftarDuaLbl": "Ducada Afurka:", "iftarDuaTr": "Harraadkii wuu tegay, xididdadiina way qoyeen, ajarkina wuu sugnaaday in shaa Allaah.", "notSet": "Jadwalka Ramadaan weli lama hawlgelin. Maamulka ayaa ka dejinaya looxda maamulka.", "pdfBusy": "⏳ Diyaarinaya PDF-ka Ramadaan (A4)...", "pdfDone": "✅ Jadwalka Ramadaan (PDF) waa diyaar!", "hijriSuffix": "H", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} daqiiqo ka hor Fajr", "icsBtn": "Kalandarka (.ics)", "icsDone": "✅ Kalandarka Ramadaan (.ics) waa la soo dejiyay!", "icsSuhoor": "🌙 Suxuur / Fajr (Ramadaan Maalinta {d})", "icsIftar": "🌅 Afur / Maghrib (Ramadaan Maalinta {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Maghrib (Afur): {maghrib} — {dua} — Nor Kultursenter Harstad"}, "tr": {"title": "Ramazan İmsakiyesi ve Namaz Vakitleri", "btnLabel": "Ramazan İmsakiyesi (30 Gün)", "colRam": "Ramazan", "colDate": "Tarih", "colDay": "Gün", "iftarTag": "(İftar)", "qadrLegend": "✨ Son 10 günün tek geceleri (Kadir Gecesi)", "fridayLegend": "🕌 Cuma Günü", "iftarDuaLbl": "İftar Duası:", "iftarDuaTr": "Susuzluk gitti, damarlar ıslandı ve inşallah ecir sabit oldu.", "notSet": "Ramazan imsakiyesi henüz etkinleştirilmedi. Yönetici panelden Ramazan'ın ilk gününü seçebilir.", "pdfBusy": "⏳ Ramazan İmsakiyesi PDF (A4) hazırlanıyor...", "pdfDone": "✅ Ramazan İmsakiyesi (PDF) hazır!", "hijriSuffix": "H", "colImsak": "İmsak", "imsakNote": "⏱️ İmsak = Fecir'den {m} dk önce (ihtiyat vakti)", "icsBtn": "Takvime Ekle (.ics)", "icsDone": "✅ 30 günlük Ramazan takvimi (.ics) indirildi!", "icsSuhoor": "🌙 Sahur / İmsak (Ramazan {d}. Gün)", "icsIftar": "🌅 İftar / Akşam (Ramazan {d}. Gün)", "icsDescSuhoor": "Fecir: {fajr} • İmsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "İftar (Akşam): {maghrib} — {dua} — Nor Kultursenter Harstad"}, "ku": {"title": "Îmsakiye û Demên Nimêjê yên Remezanê", "btnLabel": "Îmsakiyeya Remezanê (30 Roj)", "colRam": "Remezan", "colDate": "Dîrok", "colDay": "Roj", "iftarTag": "(Fitar)", "qadrLegend": "✨ Şevên tak ên 10 rojên dawî (Şeva Qedrê)", "fridayLegend": "🕌 Roja Înê", "iftarDuaLbl": "Duaya Fitarê:", "iftarDuaTr": "Tîbûn çû, damar şil bûn û bi izna Xwedê xelat cih girt.", "notSet": "Tabloya Remezanê hêj nehatiye çalakkirin. Rêveber dikare roja yekem ji panelê destnîşan bike.", "pdfBusy": "⏳ PDF-ya Remezanê (A4) tê amadekirin...", "pdfDone": "✅ PDF-ya Remezanê amade ye!", "hijriSuffix": "H", "colImsak": "Îmsak", "imsakNote": "⏱️ Îmsak = {m} deqîqe berî Fecrê", "icsBtn": "Salname (.ics)", "icsDone": "✅ Salnameya Remezanê (.ics) hat daxistin!", "icsSuhoor": "🌙 Paşîv / Fecr (Roja {d} a Remezanê)", "icsIftar": "🌅 Fitar / Mexrîb (Roja {d} a Remezanê)", "icsDescSuhoor": "Fecr: {fajr} • Îmsak: {imsak} — Nor Kultursenter Harstad", "icsDescIftar": "Fitar: {maghrib} — {dua} — Nor Kultursenter Harstad"}, "ur": {"title": "رمضان المبارک کیلنڈر اور اوقاتِ سحر و افطار", "btnLabel": "رمضان اوقاتِ نماز (30 دن)", "colRam": "رمضان", "colDate": "تاریخ", "colDay": "دن", "iftarTag": "(افطار)", "qadrLegend": "✨ آخری عشرے کی طاق راتیں (شبِ قدر)", "fridayLegend": "🕌 جمعۃ المبارک", "iftarDuaLbl": "دعائے افطار:", "iftarDuaTr": "پیاس بجھ گئی، رگیں تر ہو گئیں اور ان شاء اللہ اجر ثابت ہو گیا۔", "notSet": "رمضان کیلنڈر ابھی فعال نہیں کیا گیا۔ ایڈمن پینل سے یکم رمضان کی تاریخ مقرر کریں۔", "pdfBusy": "⏳ رمضان کیلنڈر PDF (A4) تیار ہو رہا ہے...", "pdfDone": "✅ رمضان کیلنڈر (PDF) تیار ہے!", "hijriSuffix": "ھ", "colImsak": "امساک", "imsakNote": "⏱️ احتیاطی امساک = فجر سے {m} منٹ پہلے", "icsBtn": "کیلنڈر (.ics)", "icsDone": "✅ 30 روزہ رمضان کیلنڈر (.ics) ڈاؤن لوڈ ہو گیا!", "icsSuhoor": "🌙 سحری و فجر (رمضان دن {d})", "icsIftar": "🌅 افطار و مغرب (رمضان دن {d})", "icsDescSuhoor": "فجر: {fajr} • امساک: {imsak} — نور کلچرل سینٹر ہارسٹاڈ", "icsDescIftar": "مغرب (افطار): {maghrib} — {dua} — نور کلچرل سینٹر ہارسٹاڈ"}, "fa": {"title": "تقویم اوقات شرعی ماه مبارک رمضان", "btnLabel": "اوقات نماز ماه رمضان (۳۰ روز)", "colRam": "رمضان", "colDate": "تاریخ", "colDay": "روز", "iftarTag": "(افطار)", "qadrLegend": "✨ شب‌های طاق دهه آخر (شب قدر)", "fridayLegend": "🕌 روز جمعه", "iftarDuaLbl": "دعای افطار:", "iftarDuaTr": "تشنگی برطرف شد، رگ‌ها سیراب گشتند و ان‌شاءالله پاداش ثابت گردید.", "notSet": "جدول ماه رمضان هنوز فعال نشده است. مدیر می‌تواند روز اول رمضان را از پنل مدیریت تعیین کند.", "pdfBusy": "⏳ در حال تولید فایل PDF رمضان (A4)...", "pdfDone": "✅ جدول ماه رمضان (PDF) آماده است!", "hijriSuffix": "ق", "colImsak": "امساک", "imsakNote": "⏱️ امساک احتیاطی = {m} دقیقه پیش از فجر", "icsBtn": "افزودن به تقویم (.ics)", "icsDone": "✅ فایل تقویم ۳۰ روزه رمضان (.ics) دانلود شد!", "icsSuhoor": "🌙 سحری و فجر (روز {d} رمضان)", "icsIftar": "🌅 افطار و مغرب (روز {d} رمضان)", "icsDescSuhoor": "فجر: {fajr} • امساک: {imsak} — مرکز فرهنگی نور هارستاد", "icsDescIftar": "مغرب (افطار): {maghrib} — {dua} — مرکز فرهنگی نور هارستاد"}, "ps": {"title": "د رمضان المبارک د لمانځه او روژه ماتي مهالوېش", "btnLabel": "د رمضان د لمانځه وختونه (۳۰ ورځې)", "colRam": "رمضان", "colDate": "نېټه", "colDay": "ورځ", "iftarTag": "(روژه ماتی)", "qadrLegend": "✨ د وروستۍ لسیزې طاق شپې (د قدر شپه)", "fridayLegend": "🕌 د جمعې ورځ", "iftarDuaLbl": "د روژه ماتي دعا:", "iftarDuaTr": "تنده ماته شوه، رګونه لانده شول او ان شاءالله اجر ثابت شو.", "notSet": "د رمضان مهالوېش لا نه دی فعال شوی. مدیر کولای شي د رمضان لومړۍ ورځ له پینل څخه وټاکي.", "pdfBusy": "⏳ د رمضان PDF (A4) چمتو کېږي...", "pdfDone": "✅ د رمضان مهالوېش (PDF) چمتو شو!", "hijriSuffix": "هـ", "colImsak": "امساک", "imsakNote": "⏱️ احتیاطي امساک = له سهاره {m} دقیقې مخکې", "icsBtn": "کلیزه (.ics)", "icsDone": "✅ د رمضان ۳۰ ورځنۍ کلیزه (.ics) ډاونلوډ شوه!", "icsSuhoor": "🌙 پېشلمی او سهار (د رمضان {d} ورځ)", "icsIftar": "🌅 روژه ماتی او ماښام (د رمضان {d} ورځ)", "icsDescSuhoor": "سهار: {fajr} • امساک: {imsak} — د هارسټاډ نور کلتوري مرکز", "icsDescIftar": "ماښام (روژه ماتی): {maghrib} — {dua} — د هارسټاډ نور کلتوري مرکز"}};
  const IFTAR_DUA_AR = "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ";

  function getRamUi(lang) {
    const l = lang || B.getLang();
    return RAM_UI_9[l] || RAM_UI_9.nb;
  }

  function subtractMinutesFromHHMM(hhmm, deltaMin) {
    const m = String(hhmm || "").match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return String(hhmm || "");
    const mins = (parseInt(m[1], 10) * 60 + parseInt(m[2], 10) - (Number(deltaMin) || 10) + 1440) % 1440;
    const hh = Math.floor(mins / 60);
    const mm = mins % 60;
    return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
  }

  function getRamadanConfig() {
    const rt = (S.get().settings && S.get().settings.ramadanTimetable) || {};
    const imsMin = parseInt(rt.imsakOffsetMin, 10);
    return {
      enabled: !!rt.enabled,
      startDate: String(rt.startDate || "").trim(),
      days: Number(rt.days) === 29 ? 29 : 30,
      hijriYear: String(rt.hijriYear || "1448").trim(),
      showImsak: rt.showImsak === true,
      imsakOffsetMin: (Number.isFinite(imsMin) && imsMin >= 5 && imsMin <= 30) ? imsMin : 10,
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

  // Festive inline SVG hanging Fanous lantern + star (CSP-safe pure markup)
  function buildLanternSvg(side) {
    return `
      <svg class="ram-lantern-svg is-${side}" viewBox="0 0 64 116" width="52" height="94" fill="none" aria-hidden="true">
        <line x1="32" y1="0" x2="32" y2="20" stroke="#c99738" stroke-width="2.2"/>
        <circle cx="32" cy="22" r="4" stroke="#c99738" stroke-width="2" fill="#fffbeb"/>
        <path d="M22 33 C22 26 42 26 42 33 Z" fill="#c99738"/>
        <rect x="17" y="33" width="30" height="5" rx="2" fill="#0F513D" stroke="#c99738" stroke-width="1.4"/>
        <path d="M19 38 L45 38 L49 78 L15 78 Z" fill="#fffdf4" stroke="#c99738" stroke-width="2"/>
        <path d="M24 44 C24 39 40 39 40 44 L42 74 L22 74 Z" fill="#fef3c7" stroke="#d49f2a" stroke-width="1.2"/>
        <path d="M32 50 C35.5 54 37 58 37 61.5 C37 64.5 34.8 66.8 32 66.8 C29.2 66.8 27 64.5 27 61.5 C27 58 28.5 54 32 50 Z" fill="#f59e0b"/>
        <path d="M32 55.5 C33.8 58 34.5 60 34.5 61.8 C34.5 63.3 33.4 64.5 32 64.5 C30.6 64.5 29.5 63.3 29.5 61.8 C29.5 60 30.2 58 32 55.5 Z" fill="#fef08a"/>
        <rect x="14" y="78" width="36" height="5.5" rx="2.2" fill="#0F513D" stroke="#c99738" stroke-width="1.4"/>
        <path d="M22 83.5 L42 83.5 L37 92 L27 92 Z" fill="#c99738"/>
        <line x1="32" y1="92" x2="32" y2="106" stroke="#c99738" stroke-width="2"/>
        <circle cx="32" cy="108" r="3.5" fill="#c99738"/>
      </svg>`;
  }

  function buildCrescentStarsSvg() {
    return `
      <svg class="ram-crest-svg" viewBox="0 0 120 34" width="110" height="30" fill="none" aria-hidden="true">
        <line x1="4" y1="17" x2="36" y2="17" stroke="#c99738" stroke-width="1.3" stroke-dasharray="3 3"/>
        <path d="M58 6 C51.5 6.8 47 12.2 47.6 18.6 C48.2 24.7 53.5 29.2 59.8 28.8 C63.6 28.5 66.8 26.6 68.7 23.8 C66.2 24.7 63.3 24.4 60.8 22.8 C56.4 20 55.2 14.1 58.1 9.7 C58.9 8.4 59.9 7.3 61.1 6.5 C60.1 6.1 59.1 5.9 58 6 Z" fill="#c99738"/>
        <polygon points="72,11 73.6,14.8 77.6,15.2 74.5,17.8 75.5,21.8 72,19.6 68.5,21.8 69.5,17.8 66.4,15.2 70.4,14.8" fill="#d49f2a"/>
        <line x1="84" y1="17" x2="116" y2="17" stroke="#c99738" stroke-width="1.3" stroke-dasharray="3 3"/>
      </svg>`;
  }

  function renderRamadanPlanModal() {
    const body = document.getElementById("ramadan-plan-body");
    if (!body) return;
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const isRtl = isRtlLangCode(lang);
    const cfg = getRamadanConfig();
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
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const logoSrc = typeof getBrandLogoUrl === "function" ? getBrandLogoUrl() : "images/logo-main.png?v=11.74";
    const moonNote = (HIJRI_MOON_NOTE && (HIJRI_MOON_NOTE[lang] || HIJRI_MOON_NOTE.nb)) || "±1 dag";
    const isoH = (s) => (isRtl && U && typeof U.isolateLtrHtml === "function") ? U.isolateLtrHtml(s) : s;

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

    const headerBannerHtml = `
      <div class="ram-hero-banner" dir="${isRtl ? "rtl" : "ltr"}">
        ${buildLanternSvg("start")}
        <div class="ram-hero-center">
          <div class="ram-hero-brand-row">
            <img src="${U.escapeHtml(logoSrc)}" alt="Nor Kultursenter Harstad" class="ram-hero-logo print-keep-color" width="54" height="54" loading="eager" decoding="sync" />
            <div>
              <h4 class="ram-hero-title">${U.escapeHtml(ui.title)} ${cfg.hijriYear ? `<bdi dir="ltr">${U.escapeHtml(cfg.hijriYear)}</bdi> ${U.escapeHtml(ui.hijriSuffix)}` : ""}</h4>
              <div class="ram-hero-sub">${isoH(`${U.escapeHtml(U.tMain("footerOrgName"))} • ${U.escapeHtml(dateSpan)} • 🕌 ${U.escapeHtml(U.tMain("jumuah"))}: ${U.escapeHtml(jumuahTime)}`)}</div>
            </div>
          </div>
          ${buildCrescentStarsSvg()}
          <p class="ram-hero-welcome">${U.escapeHtml(welcomeTxt)}</p>
        </div>
        ${buildLanternSvg("end")}
      </div>`;

    const tableHtml = `
      <table class="data-table print-prayer-table ram-prayer-table">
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
      </table>`;

    const footerHtml = `
      <div class="ram-sheet-footer" dir="${isRtl ? "rtl" : "ltr"}">
        <div class="ram-legend-row">
          ${cfg.showImsak ? `<span>${U.escapeHtml((ui.imsakNote || "").replace("{m}", String(cfg.imsakOffsetMin)))}</span>` : ""}
          <span>${U.escapeHtml(ui.fridayLegend)}</span>
          <span>${U.escapeHtml(ui.qadrLegend)}</span>
          <span>🌙 ${U.escapeHtml(moonNote)}</span>
        </div>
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

    body.innerHTML = `${headerBannerHtml}<div class="table-responsive">${tableHtml}</div>${footerHtml}`;
    body.dataset.printHtml = `<div class="ram-a4-sheet mp-a4-sheet" dir="${isRtl ? "rtl" : "ltr"}">${headerBannerHtml}<div class="mp-a4-table-wrap">${tableHtml}</div>${footerHtml}</div>`;
  }

  // ---- CANVAS VECTOR RAMADAN ARTWORK HELPERS (300 DPI A4 PDF) ----
  function drawCanvasLantern(ctx, cx, topY, scale) {
    ctx.save();
    ctx.translate(cx, topY);
    ctx.scale(scale, scale);
    // Hanging chain
    ctx.strokeStyle = "#c99738";
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 22); ctx.stroke();
    // Ring
    ctx.beginPath(); ctx.arc(0, 26, 5, 0, Math.PI * 2); ctx.stroke();
    // Top dome
    ctx.fillStyle = "#c99738";
    ctx.beginPath(); ctx.moveTo(-14, 42); ctx.quadraticCurveTo(0, 26, 14, 42); ctx.closePath(); ctx.fill();
    // Crown rim
    ctx.fillStyle = "#0F513D";
    ctx.fillRect(-19, 42, 38, 7);
    ctx.strokeStyle = "#c99738"; ctx.lineWidth = 1.6;
    ctx.strokeRect(-19, 42, 38, 7);
    // Glass body (ink-saving warm cream glow)
    ctx.fillStyle = "#fffbeb";
    ctx.beginPath();
    ctx.moveTo(-16, 49); ctx.lineTo(16, 49); ctx.lineTo(22, 96); ctx.lineTo(-22, 96);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#c99738"; ctx.lineWidth = 2.4; ctx.stroke();
    // Inner arch
    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.moveTo(-10, 58); ctx.quadraticCurveTo(0, 48, 10, 58); ctx.lineTo(13, 91); ctx.lineTo(-13, 91);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#d49f2a"; ctx.lineWidth = 1.4; ctx.stroke();
    // Flame
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.moveTo(0, 62); ctx.bezierCurveTo(7, 70, 8, 82, 0, 84); ctx.bezierCurveTo(-8, 82, -7, 70, 0, 62);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.moveTo(0, 69); ctx.bezierCurveTo(3.5, 74, 4, 80, 0, 81.5); ctx.bezierCurveTo(-4, 80, -3.5, 74, 0, 69);
    ctx.closePath(); ctx.fill();
    // Base rim & tassel
    ctx.fillStyle = "#0F513D";
    ctx.fillRect(-23, 96, 46, 7);
    ctx.strokeStyle = "#c99738"; ctx.lineWidth = 1.6;
    ctx.strokeRect(-23, 96, 46, 7);
    ctx.fillStyle = "#c99738";
    ctx.beginPath(); ctx.moveTo(-14, 103); ctx.lineTo(14, 103); ctx.lineTo(8, 114); ctx.lineTo(-8, 114); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 114); ctx.lineTo(0, 128); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 131, 4.2, 0, Math.PI * 2); ctx.fill();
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

  async function buildRamadanA4PdfBlob() {
    if (typeof wrapJpegPagesAsA4PdfBlob !== "function" || typeof canvasToJpegPageObj !== "function") return null;
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const isRtl = isRtlLangCode(lang);
    const cfg = getRamadanConfig();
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

    // 1. Clean Ink-Saving White Sheet + Double Emerald & Antique Gold Ornamental Frame
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#0F513D";
    ctx.lineWidth = 3.2;
    ctx.strokeRect(26, 26, W - 52, H - 52);
    ctx.strokeStyle = "#c99738";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(34, 34, W - 68, H - 68);
    // 4 Corner 8-point Andalusian Stars
    [[50, 50], [W - 50, 50], [50, H - 50], [W - 50, H - 50]].forEach(([sx, sy]) => drawCanvasStar8(ctx, sx, sy, 10, 4.5, "#c99738"));

    // 2. Festive Ink-Saving Ramadan Header with Hanging Fanous Lanterns, Crescent & Stars
    const hdrX = 46, hdrY = 46, hdrW = W - 92, hdrH = 196;
    const hdrGrad = ctx.createLinearGradient(hdrX, hdrY, hdrX + hdrW, hdrY + hdrH);
    hdrGrad.addColorStop(0, "#f2faf6");
    hdrGrad.addColorStop(0.5, "#ffffff");
    hdrGrad.addColorStop(1, "#fffbeb");
    ctx.fillStyle = hdrGrad;
    ctx.fillRect(hdrX, hdrY, hdrW, hdrH);
    ctx.strokeStyle = "#c99738";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(hdrX, hdrY, hdrW, hdrH);
    ctx.fillStyle = "#0F513D";
    ctx.fillRect(hdrX, hdrY, hdrW, 5);
    ctx.fillStyle = "#c99738";
    ctx.fillRect(hdrX, hdrY + hdrH - 4, hdrW, 4);

    // Draw hanging lanterns on BOTH sides + small companion stars & crescents!
    drawCanvasLantern(ctx, hdrX + 46, hdrY + 5, 1.12);
    drawCanvasLantern(ctx, hdrX + hdrW - 46, hdrY + 5, 1.12);
    drawCanvasStar8(ctx, hdrX + 104, hdrY + 34, 8, 3.6, "#d49f2a");
    drawCanvasStar8(ctx, hdrX + hdrW - 104, hdrY + 34, 8, 3.6, "#d49f2a");
    drawCanvasCrescent(ctx, hdrX + 104, hdrY + 72, 11, "#0F513D");
    drawCanvasCrescent(ctx, hdrX + hdrW - 104, hdrY + 72, 11, "#0F513D");

    // Center Logo inside Header (positioned neatly next to title)
    const logoSrc = typeof getBrandLogoUrl === "function" ? getBrandLogoUrl() : "images/logo-main.png?v=11.74";
    const logoIm = typeof loadImgForPdfCanvas === "function" ? await loadImgForPdfCanvas(logoSrc) : null;
    if (logoIm) {
      const lSz = 82;
      const lx = isRtl ? (hdrX + hdrW - 144 - lSz) : (hdrX + 144);
      ctx.drawImage(logoIm, lx, hdrY + 20, lSz, lSz);
    }

    const firstRow = rows[0], lastRow = rows[rows.length - 1];
    const dateSpan = `${firstRow.dateStr} – ${lastRow.dateStr}`;
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const welcomeTxt = U.pickLang(cfg.welcome, lang) || U.pickLang(U.DEFAULT_RAMADAN_WELCOME, lang);

    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#0F513D";
    ctx.font = `800 32px ${fontFamily}`;
    const mainTitle = `${ui.title}${cfg.hijriYear ? ` ${cfg.hijriYear} ${ui.hijriSuffix}` : ""}`;
    ctx.fillText(isoT(mainTitle), W / 2, hdrY + 20, hdrW - 360);

    ctx.fillStyle = "#8a6116";
    ctx.font = `700 20px ${fontFamily}`;
    const sub1 = `${dateSpan}   •   ${U.tMain("jumuah")}: ${jumuahTime}   •   ${U.tMain("footerOrgName")}`;
    ctx.fillText(isoT(sub1), W / 2, hdrY + 66, hdrW - 340);

    // Welcome Greeting Box (2 wrapped lines max)
    ctx.fillStyle = "#0b2239";
    ctx.font = `600 17.5px ${fontFamily}`;
    const maxWelW = hdrW - 240;
    const words = String(welcomeTxt || "").split(/\s+/);
    let wLine1 = "", wLine2 = "";
    for (const wd of words) {
      const t1 = wLine1 ? `${wLine1} ${wd}` : wd;
      if (!wLine2 && ctx.measureText(t1).width <= maxWelW) wLine1 = t1;
      else wLine2 = wLine2 ? `${wLine2} ${wd}` : wd;
    }
    ctx.fillText(isoT(wLine1), W / 2, hdrY + 114, maxWelW);
    if (wLine2) ctx.fillText(isoT(wLine2), W / 2, hdrY + 144, maxWelW);

    // 3. 30-Day Ramadan Table (10 cols with Imsak or 9 cols without; sum = 1144px)
    const tableX = 48, tableW = W - 96; // 1144px
    const startY = 258, bottomTableY = 1608;
    const headerH = 50;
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

    // Light ink-saving emerald-tinted table header
    ctx.fillStyle = "#edf7f2";
    ctx.fillRect(tableX, startY, tableW, headerH);
    if (hasIms) {
      ctx.fillStyle = "#e0f2fe";
      ctx.fillRect(colX[imsColIdx].x, startY, colX[imsColIdx].w, headerH);
    }
    ctx.fillStyle = "#fdf3d7";
    ctx.fillRect(colX[iftarColIdx].x, startY, colX[iftarColIdx].w, headerH);
    ctx.strokeStyle = "#0F513D";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(tableX, startY, tableW, headerH);
    ctx.fillStyle = "#c99738";
    ctx.fillRect(tableX, startY + headerH - 3, tableW, 3);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    colTitles.forEach((lbl, ci) => {
      ctx.fillStyle = ci === iftarColIdx ? "#7a520b" : (ci === imsColIdx ? "#0c4a6e" : "#0b2239");
      const hdrSz = ci === iftarColIdx ? (hasIms ? "16.5" : "18.5") : (hasIms ? "17.5" : "19.5");
      ctx.font = `800 ${hdrSz}px ${fontFamily}`;
      ctx.fillText(lbl, colX[ci].x + colX[ci].w / 2, startY + headerH / 2 - 1, colX[ci].w - 8);
    });

    // Data Rows (30 days)
    rows.forEach((r, idx) => {
      const ry = startY + headerH + idx * rowH;
      if (r.isQadrOdd) ctx.fillStyle = "#e8f8f0";
      else if (r.isFri) ctx.fillStyle = "#fdf6e4";
      else ctx.fillStyle = (idx % 2 === 0) ? "#ffffff" : "#f8fafc";
      ctx.fillRect(tableX, ry, tableW, rowH);

      if (!r.isQadrOdd && !r.isFri) {
        if (hasIms) {
          ctx.fillStyle = "#f0f9ff";
          ctx.fillRect(colX[imsColIdx].x, ry, colX[imsColIdx].w, rowH);
        }
        ctx.fillStyle = "#fffbeb";
        ctx.fillRect(colX[iftarColIdx].x, ry, colX[iftarColIdx].w, rowH);
      }
      if (r.isQadrOdd || r.isFri) {
        ctx.fillStyle = r.isQadrOdd ? "#0F513D" : "#c99738";
        ctx.fillRect(isRtl ? (tableX + tableW - 5) : tableX, ry, 5, rowH);
      }

      ctx.strokeStyle = "#d4dee8";
      ctx.lineWidth = 1;
      ctx.strokeRect(tableX, ry, tableW, rowH);

      const ramStr = r.isQadrOdd ? `${r.ramDay} ★` : String(r.ramDay);
      const vals = hasIms
        ? [ramStr, isoT(r.dateStr), r.wkDay, r.imsak, r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha]
        : [ramStr, isoT(r.dateStr), r.wkDay, r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha];
      vals.forEach((val, ci) => {
        ctx.fillStyle = ci === 0 ? (r.isQadrOdd ? "#0F513D" : "#0b2239") : (ci === iftarColIdx ? "#7a520b" : (ci === imsColIdx ? "#0c4a6e" : "#0b2239"));
        const isBold = ci === 0 || ci === iftarColIdx || ci === imsColIdx || r.isFri || r.isQadrOdd;
        const fSz = ci === 1 ? (hasIms ? 16.5 : 17.5) : (ci === 2 ? (hasIms ? 17 : 18) : (hasIms ? 18.5 : 19.5));
        ctx.font = `${isBold ? "800" : "600"} ${fSz}px ${fontFamily}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(val, colX[ci].x + colX[ci].w / 2, ry + rowH / 2, colX[ci].w - 8);
      });
    });

    // Crisp outer border around table
    ctx.strokeStyle = "#0F513D";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(tableX, startY, tableW, bottomTableY - startY);

    // 4. Footer (Legend + Iftar Dua + Org/Address/Org.nr. with RTL BiDi protection)
    const moonNote = (HIJRI_MOON_NOTE && (HIJRI_MOON_NOTE[lang] || HIJRI_MOON_NOTE.nb)) || "±1 dag";
    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#0F513D";
    ctx.font = `700 15.5px ${fontFamily}`;
    const imsLeg = cfg.showImsak ? `${(ui.imsakNote || "").replace("{m}", String(cfg.imsakOffsetMin))}   •   ` : "";
    ctx.fillText(isoT(`${imsLeg}${ui.fridayLegend}   •   ${ui.qadrLegend}   •   🌙 ${moonNote}`), W / 2, 1632, tableW);

    ctx.fillStyle = "#7a520b";
    ctx.font = `700 17px "Cairo", "IBM Plex Sans Arabic", sans-serif`;
    const duaLine = lang === "ar" ? `${ui.iftarDuaLbl} ${IFTAR_DUA_AR}` : `${ui.iftarDuaLbl} ${IFTAR_DUA_AR} — ${ui.iftarDuaTr}`;
    ctx.fillText(duaLine, W / 2, 1662, tableW);

    ctx.fillStyle = "#334155";
    ctx.font = `700 15px ${fontFamily}`;
    const orgFoot = `${U.tMain("footerOrgName")}  •  ${U.tMain("footerAddress")}  •  ${U.tMain("footerOrgNr")}  •  norkultursenter.no`;
    ctx.fillText(isoT(orgFoot), W / 2, 1694, tableW);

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
      // 1. Suhoor / Fajr (or Imsak if enabled)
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

      // 2. Iftar / Maghrib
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
