/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY HOLIDAYS & SCHOOL CALENDAR MODAL (v12.65)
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
          🎉 ${todayHits.map(h => `${h.kind === "norway" ? '<img src="images/icon-no-emblem-3d.webp?v=12.65" class="nks-ico-no-3d nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + U.escapeHtml(ui.todayNo) : (h.kind === "eid" ? '<img src="images/icon-mosque.png?v=12.65" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + U.escapeHtml(ui.todayEid) : (h.kind === "school" ? '<img src="images/icon-kids-edu.png?v=12.65" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + U.escapeHtml(ui.todaySch) : '<img src="images/ramadan-icon-3.webp?v=12.65" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> ' + U.escapeHtml(ui.todayIsl)))} <strong>${U.escapeHtml(formatHolidayDisplayName(h, B.getLang()))}</strong>`).join(" • ")}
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
        <button type="button" class="filter-pill ${B.getHolidaysFilter() === "norway" ? "active" : ""}" data-hol-filter="norway"><img src="images/icon-no-emblem-3d.webp?v=12.65" class="nks-ico-no-3d nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.filterNo)} (${noCount})</span></button>
        <button type="button" class="filter-pill ${B.getHolidaysFilter() === "school" ? "active" : ""}" data-hol-filter="school"><img src="images/icon-kids-edu.png?v=12.65" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.filterSch)} (${schCount})</span></button>
        <button type="button" class="filter-pill ${B.getHolidaysFilter() === "islamic" ? "active" : ""}" data-hol-filter="islamic"><img src="images/ramadan-icon-3.webp?v=12.65" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.filterIsl)} (${islCount})</span></button>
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
        ? `<span class="hol-badge-no"><img src="images/icon-no-emblem-3d.webp?v=12.65" class="nks-ico-no-3d nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.tagNo)}</span></span>`
        : (h.kind === "eid"
            ? `<span class="hol-badge-eid"><img src="images/icon-mosque.png?v=12.65" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.tagEid)}</span></span>`
            : (h.kind === "school"
                ? `<span class="hol-badge-sch"><img src="images/icon-kids-edu.png?v=12.65" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.tagSch)}</span></span>`
                : `<span class="hol-badge-isl"><img src="images/ramadan-icon-3.webp?v=12.65" class="nks-ico-hol-3d" alt="" width="18" height="18" loading="lazy" decoding="async" /> <span>${U.escapeHtml(ui.tagIsl)}</span></span>`));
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


  window.__NKS_MOD_HOLIDAYS = {
    renderHolidaysModal
  };
})();
