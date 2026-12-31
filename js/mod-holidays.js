/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY HOLIDAYS & SCHOOL CALENDAR MODAL (v12.82)
   - Loaded strictly on-demand when opening Holidays modal (0 KB boot)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    U,
    getHolidaysUi, getTodayHarstadISO, getSmartHolidayYears, getAllHolidaysForYear,
    diffIsoDays, formatHolidayDisplayName, formatHolidayShortDate, formatHolidayWeekday,
    buildPrintLayoutHtml, getSiteOriginUrl, isRtlLangCode, stripLeadingEmoji,
    waIconImgHtml, calIconImgHtml,
    getHolidaysOnIso, getNextUpcomingHoliday, getWaIcsUi
  } = B;

  function renderHolidaysModal() {
    const titleEl = document.getElementById("holidays-modal-title");
    const yearSel = document.getElementById("holidays-year-select");
    const body = document.getElementById("holidays-modal-body");
    if (!body) return;

    const ui = getHolidaysUi();
    const todayIso = getTodayHarstadISO();
    const curYear = parseInt(todayIso.slice(0, 4), 10);
    const smartYears = getSmartHolidayYears(todayIso);

    if (!B.getHolidaysYear()) B.setHolidaysYear("auto");
    const isAuto = B.getHolidaysYear() === "auto";
    const activeYears = isAuto ? smartYears : [Number(B.getHolidaysYear()) || curYear];
    const spanLabel = activeYears.length > 1
      ? `${activeYears[0]} – ${activeYears[activeYears.length - 1]}`
      : String(activeYears[0]);

    if (titleEl) titleEl.textContent = `${stripLeadingEmoji(ui.modalTitle)} (${spanLabel})`;

    if (yearSel) {
      const minY = Math.min(2024, curYear - 1);
      const maxY = Math.max(2035, curYear + 5);
      const smartSpan = smartYears.length > 1 ? `${smartYears[0]} – ${smartYears[1]}` : String(smartYears[0]);
      const opts = [
        `<option value="auto" ${isAuto ? "selected" : ""}>✨ ${smartSpan} (${U.escapeHtml(ui.autoLbl)})</option>`
      ];
      for (let y = minY; y <= maxY; y++) {
        opts.push(`<option value="${y}" ${!isAuto && y === activeYears[0] ? "selected" : ""}>${y}</option>`);
      }
      yearSel.innerHTML = opts.join("");
    }

    const allItems = [];
    activeYears.forEach(y => {
      getAllHolidaysForYear(y).forEach(item => allItems.push({ ...item, _year: y }));
    });

    const catFiltered = allItems.filter(h => {
      if (B.getHolidaysFilter() === "norway") return h.kind === "norway";
      if (B.getHolidaysFilter() === "islamic") return h.kind === "eid" || h.kind === "islamic";
      if (B.getHolidaysFilter() === "school") return h.kind === "school";
      return true;
    });

    const filtered = B.getHolidaysUpcoming()
      ? catFiltered.filter(h => h.iso >= todayIso)
      : catFiltered;

    const todayHits = getHolidaysOnIso(todayIso);
    const nextOverall = getNextUpcomingHoliday(todayIso);

    let highlightBanner = "";
    if (todayHits.length) {
      highlightBanner = `
        <div class="alert-box alert-success nks-p-012">
          🎉 ${todayHits.map(h => `${h.kind === "norway" ? '<img src="images/icon-no-emblem-3d.webp?v=12.82" class="nks-ico-no-3d nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + U.escapeHtml(ui.todayNo) : (h.kind === "eid" ? '<img src="images/icon-mosque.png?v=12.82" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + U.escapeHtml(ui.todayEid) : (h.kind === "school" ? '<img src="images/icon-kids-edu.png?v=12.82" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + U.escapeHtml(ui.todaySch) : '<img src="images/ramadan-icon-3.webp?v=12.82" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + U.escapeHtml(ui.todayIsl)))} <strong>${U.escapeHtml(formatHolidayDisplayName(h, B.getLang()))}</strong>`).join(" • ")}
        </div>`;
    } else if (nextOverall) {
      const dLeft = diffIsoDays(todayIso, nextOverall.iso);
      const dTxt = dLeft === 1 ? ui.tomorrow : ui.inDays(dLeft);
      highlightBanner = `
        <div class="alert-box alert-info nks-p-013">
          ${U.escapeHtml(ui.nextPrefix)} <strong>${U.escapeHtml(formatHolidayDisplayName(nextOverall, B.getLang()))}</strong> — ${U.escapeHtml(formatHolidayWeekday(nextOverall.iso, B.getLang()))}, ${U.escapeHtml(formatHolidayShortDate(nextOverall.iso, B.getLang()))} ${nextOverall.iso.slice(0, 4)} (<strong>${U.escapeHtml(dTxt)}</strong>)
        </div>`;
    }

    const countBase = B.getHolidaysUpcoming() ? allItems.filter(h => h.iso >= todayIso) : allItems;
    const noCount = countBase.filter(h => h.kind === "norway").length;
    const islCount = countBase.filter(h => h.kind === "eid" || h.kind === "islamic").length;
    const schCount = countBase.filter(h => h.kind === "school").length;

    const filterPillsHtml = `
      <div class="filter-pills nks-u-07" id="holidays-filter-pills">
        <button type="button" class="filter-pill ${B.getHolidaysFilter() === "all" ? "active" : ""}" data-hol-filter="all">${U.escapeHtml(ui.filterAll)} (${countBase.length})</button>
        <button type="button" class="filter-pill ${B.getHolidaysFilter() === "norway" ? "active" : ""}" data-hol-filter="norway"><img src="images/icon-no-emblem-3d.webp?v=12.82" class="nks-ico-no-3d nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.filterNo)} (${noCount})</span></button>
        <button type="button" class="filter-pill ${B.getHolidaysFilter() === "school" ? "active" : ""}" data-hol-filter="school"><img src="images/icon-kids-edu.png?v=12.82" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.filterSch)} (${schCount})</span></button>
        <button type="button" class="filter-pill ${B.getHolidaysFilter() === "islamic" ? "active" : ""}" data-hol-filter="islamic"><img src="images/ramadan-icon-3.webp?v=12.82" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.filterIsl)} (${islCount})</span></button>
        <button type="button" class="filter-pill hol-toggle-upcoming ${B.getHolidaysUpcoming() ? "active" : ""}" id="btn-hol-toggle-upcoming">${U.escapeHtml(ui.upcomingOnly)}</button>
      </div>`;

    const nextInViewIso = (filtered.find(h => h.iso > todayIso) || {}).iso || "";
    const showYearDividers = activeYears.length > 1;
    const yearCounts = {};
    filtered.forEach(h => { yearCounts[h._year] = (yearCounts[h._year] || 0) + 1; });

    let lastDividerYear = null;
    const rowsHtmlParts = [];
    filtered.forEach(h => {
      if (showYearDividers && h._year !== lastDividerYear) {
        lastDividerYear = h._year;
        rowsHtmlParts.push(`
          <tr class="hol-year-divider">
            <td colspan="5">${U.escapeHtml(ui.yearDividerLbl(h._year, yearCounts[h._year] || 0))}</td>
          </tr>`);
      }
      const diff = diffIsoDays(todayIso, h.iso);
      const isToday = diff === 0;
      const isPast = diff < 0;
      const isNext = !isToday && h.iso === nextInViewIso;
      const rowCls = isToday ? "hol-row-today" : (isNext ? "hol-row-next" : (isPast ? "hol-row-past" : ""));
      const tagHtml = h.kind === "norway"
        ? `<span class="hol-badge-no"><img src="images/icon-no-emblem-3d.webp?v=12.82" class="nks-ico-no-3d nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.tagNo)}</span></span>`
        : (h.kind === "eid"
            ? `<span class="hol-badge-eid"><img src="images/icon-mosque.png?v=12.82" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.tagEid)}</span></span>`
            : (h.kind === "school"
                ? `<span class="hol-badge-sch"><img src="images/icon-kids-edu.png?v=12.82" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.tagSch)}</span></span>`
                : `<span class="hol-badge-isl"><img src="images/ramadan-icon-3.webp?v=12.82" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.tagIsl)}</span></span>`));
      const statusTxt = isToday
        ? `<span class="nks-p-014">${U.escapeHtml(ui.todayBadge)}</span>`
        : (isPast
            ? `<span class="nks-u-12">${U.escapeHtml(ui.passed)}</span>`
            : `<strong class="nks-p-015">${U.escapeHtml(diff === 1 ? ui.tomorrow : ui.inDays(diff))}</strong>`);
      const [yy, mm, dd] = h.iso.split("-");
      rowsHtmlParts.push(`
        <tr class="${rowCls}">
          <td class="nks-p-016" dir="ltr">${dd}.${mm}.${yy}</td>
          <td class="nks-u-02">${U.escapeHtml(formatHolidayWeekday(h.iso, B.getLang()))}</td>
          <td class="nks-u-36"><strong>${U.escapeHtml(formatHolidayDisplayName(h, B.getLang()))}</strong></td>
          <td>${tagHtml}</td>
          <td class="nks-u-02">${statusTxt} <button type="button" class="btn-wa-share wa-sm nks-u-32" data-wa-hol-iso="${h.iso}" data-wa-hol-title="${U.escapeHtml(formatHolidayDisplayName(h, B.getLang()))}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button><button type="button" class="btn-ico-action ico-sm nks-p-017" data-ics-hol-iso="${h.iso}" data-ics-hol-title="${U.escapeHtml(formatHolidayDisplayName(h, B.getLang()))}" title="${U.escapeHtml(getWaIcsUi().icsBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().icsBtn)}">${calIconImgHtml()}</button></td>
        </tr>`);
    });

    const tableHtml = `
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>${U.escapeHtml(ui.colDate)}</th>
              <th>${U.escapeHtml(ui.colDay)}</th>
              <th>${U.escapeHtml(ui.colName)}</th>
              <th>${U.escapeHtml(ui.colType)}</th>
              <th>${U.escapeHtml(ui.colStatus)}</th>
            </tr>
          </thead>
          <tbody>${rowsHtmlParts.join("")}</tbody>
        </table>
      </div>`;

    body.innerHTML = `
      ${highlightBanner}
      ${filterPillsHtml}
      ${tableHtml}
      <div class="alert-box alert-warn nks-p-018">
        ${U.escapeHtml(ui.legalTip)}
        <div class="nks-p-019">${U.escapeHtml(ui.schoolNote)}</div>
        <div class="nks-p-020">${U.escapeHtml(ui.moonNote)}</div>
      </div>`;

    // Store clean print-ready HTML (with year dividers when spanning 2 years)
    const isRtl = document.documentElement.dir === "rtl";
    let lastPrintYear = null;
    const printRows = [];
    filtered.forEach(h => {
      if (showYearDividers && h._year !== lastPrintYear) {
        lastPrintYear = h._year;
        printRows.push(`<tr><td class="nks-p-021" colspan="4">${U.escapeHtml(ui.yearDividerLbl(h._year, yearCounts[h._year] || 0))}</td></tr>`);
      }
      const [yy, mm, dd] = h.iso.split("-");
      const tLbl = h.kind === "norway" ? ui.tagNo : (h.kind === "eid" ? ui.tagEid : (h.kind === "school" ? ui.tagSch : ui.tagIsl));
      printRows.push(`<tr><td dir="ltr">${dd}.${mm}.${yy}</td><td>${U.escapeHtml(formatHolidayWeekday(h.iso, B.getLang()))}</td><td><strong>${U.escapeHtml(formatHolidayDisplayName(h, B.getLang()))}</strong></td><td>${U.escapeHtml(tLbl)}</td></tr>`);
    });

    window._nksLastHolidaysList = filtered.map(h => ({ uid: `hol-${h.iso}-${(h.holKey || "").replace(/[^a-z0-9]/gi, "")}`, iso: h.iso, title: formatHolidayDisplayName(h, B.getLang()), desc: `${U.tMain("brandName")} – Harstad\nhttps://norkultursenter.no` }));
    body.dataset.printHtml = buildPrintLayoutHtml({
      title: `${stripLeadingEmoji(ui.modalTitle)} (${spanLabel})`,
      bodyHtml: `
        <table class="print-prayer-table">
          <thead><tr><th>${U.escapeHtml(ui.colDate)}</th><th>${U.escapeHtml(ui.colDay)}</th><th>${U.escapeHtml(ui.colName)}</th><th>${U.escapeHtml(ui.colType)}</th></tr></thead>
          <tbody>${printRows.join("")}</tbody>
        </table>
        <div class="nks-p-022">
          <div>${U.escapeHtml(ui.legalTip)}</div>
          <div class="nks-u-25">${U.escapeHtml(ui.schoolNote)}</div>
          <div class="nks-u-25">${U.escapeHtml(ui.moonNote)}</div>
        </div>`,
      directUrl: `${getSiteOriginUrl()}?open=holidays`,
      isRtl
    });
  }


  const HOLIDAYS_UI = {
    nb: {
      btnMini: "Offentlige helligdager",
      modalTitle: "🗓️ Helligdager, høytider & skoleruta i Norge",
      todayNo: "Helligdag i dag:",
      todayEid: "Høytid i dag:",
      todayIsl: "Islamsk merkedag:",
      todaySch: "Skoleruta i dag:",
      nextPrefix: "⏳ Neste:",
      todayBadge: "🎉 I dag!",
      tomorrow: "I morgen",
      inDays: (n) => `Om ${n} dager`,
      passed: "Passert",
      filterAll: "Alle",
      filterNo: "Offentlige helligdager (Norge)",
      filterIsl: "Islamske høytider",
      filterSch: "Skoleruta & skoleferier",
      autoLbl: "Automatisk",
      upcomingOnly: "⏳ Kun kommende",
      yearDividerLbl: (y, cnt) => `📅 År ${y} (${cnt})`,
      colDate: "Dato",
      colDay: "Dag",
      colName: "Helligdag / Høytid / Skoleruta",
      colType: "Kategori",
      colStatus: "Status",
      tagNo: "Offentlig fridag",
      tagEid: "Islamsk høytid",
      tagIsl: "Merkedag",
      tagSch: "Skoleruta",
      legalTip: "⚖️ Trossamfunnsloven § 18 (Rett til fri): Arbeidstakere og elever som ikke tilhører Den norske kirke har rett til inntil 2 fridager per år ved egne religiøse høytider (som Id al-Fitr og Id al-Adha), ved varsel minst 14 dager i forveien.",
      moonNote: "🌙 Islamske datoer er beregnet etter Umm al-Qura-kalenderen og kan variere med ±1 dag ved måneobservasjon.",
      schoolNote: "🏫 Skolestart og skoleferier følger standard norsk skolerute for Harstad / Troms (vinterferie uke 9, høstferie uke 40) og kan variere med noen dager mellom kommuner og planleggingsdager."
    },
    en: {
      btnMini: "Public Holidays",
      modalTitle: "🗓️ Norwegian Public Holidays, School Calendar & Eids",
      todayNo: "Public Holiday:",
      todayEid: "Eid Mubarak:",
      todayIsl: "Islamic Occasion:",
      todaySch: "School Calendar:",
      nextPrefix: "⏳ Next:",
      todayBadge: "🎉 Today!",
      tomorrow: "Tomorrow",
      inDays: (n) => `In ${n} days`,
      passed: "Passed",
      filterAll: "All",
      filterNo: "Public Holidays (Norway)",
      filterIsl: "Islamic Eids & Occasions",
      filterSch: "School Start & Holidays",
      autoLbl: "Auto",
      upcomingOnly: "⏳ Upcoming Only",
      yearDividerLbl: (y, cnt) => `📅 Year ${y} (${cnt})`,
      colDate: "Date",
      colDay: "Day",
      colName: "Holiday / School Date",
      colType: "Category",
      colStatus: "Status",
      tagNo: "Public Holiday",
      tagEid: "Islamic Eid",
      tagIsl: "Islamic Day",
      tagSch: "School Calendar",
      legalTip: "⚖️ Norwegian Religious Communities Act § 18: Employees and students outside the Church of Norway are entitled to up to 2 days off per year for their own religious holidays (such as Eid al-Fitr & Eid al-Adha) with at least 14 days' notice.",
      moonNote: "🌙 Islamic dates follow the Umm al-Qura calendar and may shift by ±1 day depending on moon sighting.",
      schoolNote: "🏫 School start and holiday dates follow the standard Harstad / Troms school calendar (winter break week 9, autumn break week 40) and may vary slightly by municipality or planning days."
    },
    ar: {
      btnMini: "العطلات الرسمية",
      modalTitle: "🗓️ العطلات الرسمية والأعياد والتقويم المدرسي في النرويج",
      todayNo: "عطلة رسمية اليوم:",
      todayEid: "عيدكم مبارك اليوم:",
      todayIsl: "مناسبة إسلامية اليوم:",
      todaySch: "التقويم المدرسي اليوم:",
      nextPrefix: "⏳ القادمة:",
      todayBadge: "🎉 اليوم!",
      tomorrow: "غداً",
      inDays: (n) => n === 2 ? "بعد يومين" : (n >= 3 && n <= 10 ? `بعد ${n} أيام` : `بعد ${n} يوماً`),
      passed: "مضى",
      filterAll: "الكل",
      filterNo: "العطلات الرسمية في النرويج",
      filterIsl: "الأعياد والمناسبات الإسلامية",
      filterSch: "الدراسة والعطل المدرسية",
      autoLbl: "تلقائي",
      upcomingOnly: "⏳ القادمة فقط",
      yearDividerLbl: (y, cnt) => `📅 عام ${y} (${cnt})`,
      colDate: "التاريخ",
      colDay: "اليوم",
      colName: "العطلة / المناسبة / المدرسة",
      colType: "التصنيف",
      colStatus: "الحالة",
      tagNo: "عطلة رسمية",
      tagEid: "عيد إسلامي",
      tagIsl: "مناسبة إسلامية",
      tagSch: "التقويم المدرسي",
      legalTip: "⚖️ حق الإجازة في الأعياد الدينية في النرويج (Trossamfunnsloven § 18): يحق للموظفين والطلاب المسلمين في النرويج الحصول على يومي إجازة سنوياً في أعيادهم الدينية (مثل عيد الفطر وعيد الأضحى) بشرط إشعار جهة العمل أو المدرسة قبل 14 يوماً على الأقل.",
      moonNote: "🌙 التواريخ الإسلامية محسوبة وفق تقويم أم القرى وقد تختلف بمقدار ±1 يوم حسب ثبوت رؤية الهلال.",
      schoolNote: "🏫 تواريخ بداية الدراسة وبداية العطل المدرسية محسوبة وفق التقويم المدرسي القياسي لبلدية هارستاد ومقاطعة ترومس (العطلة الشتوية الأسبوع 9، والعطلة الخريفية الأسبوع 40)، وقد تختلف بفارق أيام قليلة حسب البلدية أو أيام التخطيط المدرسي."
    },
    ur: {
      btnMini: "سرکاری تعطیلات",
      modalTitle: "🗓️ ناروے کی سرکاری تعطیلات، اسکول کیلنڈر اور عیدیں",
      todayNo: "آج سرکاری تعطیل:",
      todayEid: "عید مبارک:",
      todayIsl: "اسلامی موقع:",
      todaySch: "اسکول کیلنڈر:",
      nextPrefix: "⏳ آئندہ:",
      todayBadge: "🎉 آج!",
      tomorrow: "کل",
      inDays: (n) => `${n} دن بعد`,
      passed: "گزر چکا",
      filterAll: "سب",
      filterNo: "ناروے کی سرکاری تعطیلات",
      filterIsl: "اسلامی عیدیں اور مواقع",
      filterSch: "اسکول اور تعطیلات",
      autoLbl: "خودکار",
      upcomingOnly: "⏳ صرف آئندہ",
      yearDividerLbl: (y, cnt) => `📅 سال ${y} (${cnt})`,
      colDate: "تاریخ",
      colDay: "دن",
      colName: "تعطیل / موقع / اسکول",
      colType: "قسم",
      colStatus: "حیثیت",
      tagNo: "سرکاری تعطیل",
      tagEid: "اسلامی عید",
      tagIsl: "اسلامی دن",
      tagSch: "اسکول کیلنڈر",
      legalTip: "⚖️ ناروے کا قانون (Trossamfunnsloven § 18): ملازمین اور طلبہ کو اپنے مذہبی تہواروں (عید الفطر اور عید الاضحیٰ) پر سال میں 2 دن کی چھٹی کا قانونی حق حاصل ہے (کم از کم 14 دن پہلے اطلاع کے ساتھ)۔",
      moonNote: "🌙 اسلامی تاریخیں ام القریٰ کیلنڈر کے مطابق ہیں اور چاند نظر آنے کے مطابق ±1 دن کا فرق ہو سکتا ہے۔",
      schoolNote: "🏫 اسکول کے آغاز اور تعطیلات کی تاریخیں ہارسٹاڈ / ٹرومس کے معیاری اسکول کیلنڈر کے مطابق ہیں اور میونسپلٹی کے حساب سے معمولی فرق ہو سکتا ہے۔"
    },
    fa: {
      btnMini: "رخصتی‌های رسمی",
      modalTitle: "🗓️ رخصتی‌های رسمی ناروی، تقویم مکتب و اعیاد اسلامی",
      todayNo: "امروز رخصتی رسمی است:",
      todayEid: "عید مبارک امروز:",
      todayIsl: "مناسبت اسلامی امروز:",
      todaySch: "تقویم مکتب امروز:",
      nextPrefix: "⏳ بعدی:",
      todayBadge: "🎉 امروز!",
      tomorrow: "فردا",
      inDays: (n) => `تا ${n} روز دیگر`,
      passed: "گذشته",
      filterAll: "همه",
      filterNo: "رخصتی‌های رسمی ناروی",
      filterIsl: "اعیاد و مناسبت‌های اسلامی",
      filterSch: "شروع و رخصتی‌های مکاتب",
      autoLbl: "خودکار",
      upcomingOnly: "⏳ فقط آینده",
      yearDividerLbl: (y, cnt) => `📅 سال ${y} (${cnt})`,
      colDate: "تاریخ",
      colDay: "روز",
      colName: "رخصتی / مناسبت / مکتب",
      colType: "دسته",
      colStatus: "وضعیت",
      tagNo: "رخصتی رسمی",
      tagEid: "عید اسلامی",
      tagIsl: "مناسبت اسلامی",
      tagSch: "تقویم مکتب",
      legalTip: "⚖️ قانون ناروی (Trossamfunnsloven § 18): کارمندان و شاگردان مسلمان حق قانونی دارند سالانه تا ۲ روز برای اعیاد دینی خود (عید فطر و عید قربان) با اطلاع‌دهی حداقل ۱۴ روز قبل رخصتی بگیرند.",
      moonNote: "🌙 تاریخ‌های اسلامی مطابق تقویم ام‌القری محاسبه شده و ممکن است با رؤیت هلال ±۱ روز تفاوت داشته باشد.",
      schoolNote: "🏫 تاریخ‌های شروع و رخصتی مکاتب مطابق تقویم معیاری هارستاد / ترومس (رخصتی زمستانی هفته ۹، رخصتی خزانی هفته ۴۰) است."
    },
    ps: {
      btnMini: "رسمي رخصتۍ",
      modalTitle: "🗓️ د ناروې رسمي رخصتۍ، د ښوونځیو تقویم او اخترونه",
      todayNo: "نن رسمي رخصتي ده:",
      todayEid: "اختر مو مبارک:",
      todayIsl: "اسلامي مناسبت:",
      todaySch: "د ښوونځي تقویم:",
      nextPrefix: "⏳ راتلونکې:",
      todayBadge: "🎉 نن!",
      tomorrow: "سبا",
      inDays: (n) => `${n} ورځې وروسته`,
      passed: "تېر شوی",
      filterAll: "ټول",
      filterNo: "د ناروې رسمي رخصتۍ",
      filterIsl: "اسلامي اخترونه او ورځې",
      filterSch: "ښوونځی او رخصتۍ",
      autoLbl: "اتومات",
      upcomingOnly: "⏳ یوازې راتلونکې",
      yearDividerLbl: (y, cnt) => `📅 کال ${y} (${cnt})`,
      colDate: "نېټه",
      colDay: "ورځ",
      colName: "رخصتي / مناسبت / ښوونځی",
      colType: "کټګوري",
      colStatus: "حالت",
      tagNo: "رسمي رخصتي",
      tagEid: "اسلامي اختر",
      tagIsl: "اسلامي ورځ",
      tagSch: "د ښوونځي تقویم",
      legalTip: "⚖️ د ناروې قانون (Trossamfunnsloven § 18): مسلمان کارکوونکي او زده‌کوونکي قانوني حق لري چې په کال کې تر ۲ ورځو پورې د خپلو اخترونو (کوچنی او لوی اختر) لپاره رخصتي واخلي (لږ تر لږه ۱۴ ورځې مخکې خبر ورکول).",
      moonNote: "🌙 اسلامي نېټې د ام‌القری تقویم له مخې دي او د میاشتې لیدو پر بنسټ ±۱ ورځ توپیر کولی شي.",
      schoolNote: "🏫 د ښوونځي پیل او رخصتۍ د هارسټاد / ترومس د معیاري تقویم (د ژمي رخصتي ۹مه اونۍ، د مني رخصتي ۴۰مه اونۍ) له مخې دي."
    },
    so: {
      btnMini: "Maalmaha Fasaxa",
      modalTitle: "🗓️ Fasaxyada Norway, Dugsiyada & Ciidaha",
      todayNo: "Maalin fasax ah:",
      todayEid: "Ciid Mubarak:",
      todayIsl: "Maalin Islaami ah:",
      todaySch: "Jadwalka Dugsiga:",
      nextPrefix: "⏳ Xiga:",
      todayBadge: "🎉 Maanta!",
      tomorrow: "Berri",
      inDays: (n) => `${n} maalmood kadib`,
      passed: "Dhammaaday",
      filterAll: "Dhammaan",
      filterNo: "Fasaxyada Rasmiga ah (Norway)",
      filterIsl: "Ciidaha & Maalmaha Islaamka",
      filterSch: "Dugsiyada & Fasaxyada Dugsiga",
      autoLbl: "Toos",
      upcomingOnly: "⏳ Kuwa soo socda",
      yearDividerLbl: (y, cnt) => `📅 Sannadka ${y} (${cnt})`,
      colDate: "Taariikhda",
      colDay: "Maalinta",
      colName: "Fasaxa / Dugsiga",
      colType: "Nooca",
      colStatus: "Xaaladda",
      tagNo: "Fasax Rasmi ah",
      tagEid: "Ciid Islaami ah",
      tagIsl: "Maalin Islaami ah",
      tagSch: "Jadwalka Dugsiga",
      legalTip: "⚖️ Sharciga Norway (Trossamfunnsloven § 18): Shaqaalaha iyo ardayda Muslimiinta waxay xaq u leeyihiin ilaa 2 maalmood oo fasax ah sannadkii maalmaha Ciidda (iyadoo la ogeysiinayo ugu yaraan 14 maalmood ka hor).",
      moonNote: "🌙 Taariikhaha Islaamku waxay ku xiran yihiin aragga bisha (±1 maalin).",
      schoolNote: "🏫 Taariikhaha dugsigu waxay raacaan jadwalka Harstad / Troms waxayna ku kala duwanaan karaan dhowr maalmood degmooyinka."
    },
    tr: {
      btnMini: "Resmi Tatiller",
      modalTitle: "🗓️ Norveç Resmi Tatilleri, Okul Takvimi & Bayramlar",
      todayNo: "Bugün Resmi Tatil:",
      todayEid: "Bayramınız Mübarek:",
      todayIsl: "Dini Gün:",
      todaySch: "Okul Takvimi:",
      nextPrefix: "⏳ Sıradaki:",
      todayBadge: "🎉 Bugün!",
      tomorrow: "Yarın",
      inDays: (n) => `${n} gün sonra`,
      passed: "Geçti",
      filterAll: "Tümü",
      filterNo: "Norveç Resmi Tatilleri",
      filterIsl: "İslami Bayramlar & Günler",
      filterSch: "Okul Başlangıcı & Tatilleri",
      autoLbl: "Otomatik",
      upcomingOnly: "⏳ Sadece Yaklaşanlar",
      yearDividerLbl: (y, cnt) => `📅 ${y} Yılı (${cnt})`,
      colDate: "Tarih",
      colDay: "Gün",
      colName: "Tatil / Okul Günü",
      colType: "Kategori",
      colStatus: "Durum",
      tagNo: "Resmi Tatil",
      tagEid: "Dini Bayram",
      tagIsl: "Mübarek Gün",
      tagSch: "Okul Takvimi",
      legalTip: "⚖️ Norveç Dini Topluluklar Yasası § 18: Çalışanlar ve öğrenciler kendi dini bayramlarında (Ramazan ve Kurban Bayramı) en az 14 gün önceden bildirmek şartıyla yılda 2 güne kadar izin hakkına sahiptir.",
      moonNote: "🌙 Dini günler hilal görülmesine göre ±1 gün değişiklik gösterebilir.",
      schoolNote: "🏫 Okul başlangıç ve tatil tarihleri Harstad / Troms standart okul takvimine (kış tatili 9. hafta, sonbahar tatili 40. hafta) göredir; belediyelere göre birkaç gün değişebilir."
    },
    ku: {
      btnMini: "Betlaneyên Fermî",
      modalTitle: "🗓️ Betlaneyên Norwêcê, Salnameya Dibistanê û Cejn",
      todayNo: "Îro Betlane ye:",
      todayEid: "Cejna we Pîroz be:",
      todayIsl: "Roja Îslamî:",
      todaySch: "Salnameya Dibistanê:",
      nextPrefix: "⏳ Ya Bê:",
      todayBadge: "🎉 Îro!",
      tomorrow: "Sibê",
      inDays: (n) => `Piştî ${n} rojan`,
      passed: "Derbas bû",
      filterAll: "Hemû",
      filterNo: "Betlaneyên Fermî (Norwêc)",
      filterIsl: "Cejn û Rojên Îslamî",
      filterSch: "Dibistan û Betlaneyên Dibistanê",
      autoLbl: "Xweber",
      upcomingOnly: "⏳ Tenê Yên Bê",
      yearDividerLbl: (y, cnt) => `📅 Sala ${y} (${cnt})`,
      colDate: "Dîrok",
      colDay: "Roj",
      colName: "Betlane / Dibistan",
      colType: "Beş",
      colStatus: "Rewş",
      tagNo: "Betlaneya Fermî",
      tagEid: "Cejna Îslamî",
      tagIsl: "Roja Îslamî",
      tagSch: "Salnameya Dibistanê",
      legalTip: "⚖️ Qanûna Norwêcê (Trossamfunnsloven § 18): Karker û xwendekarên misilman mafê heta 2 rojên betlaneyê di salê de di cejnên xwe yên olî de hene (bi agahdarkirina herî kêm 14 roj berê).",
      moonNote: "🌙 Dîrokên Îslamî li gorî dîtina heyvê dikarin ±1 roj biguherin.",
      schoolNote: "🏫 Dîrokên destpêka dibistanê û betlaneyan li gorî salnameya Harstad / Troms ne û dibe ku li gorî şaredariyan çend rojan biguherin."
    }
  };

  window.__NKS_MOD_HOLIDAYS = {
    HOLIDAYS_UI,
    renderHolidaysModal
  };
})();
