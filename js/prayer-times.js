/* ==========================================================================
   NOR KULTURSENTER HARSTAD - HIGH-LATITUDE PRAYER TIMES ENGINE (68.80° N) v2
   Calibrated to Tawkit.net & Islamic Council Norway (MWL High-Latitude Rules)
   Automatically clears stale cached schedules from older versions
   ========================================================================== */

(function () {
  const ENGINE_VERSION = "2026.12.11.v2";
  if (localStorage.getItem("nkh_prayer_engine_ver") !== ENGINE_VERSION) {
    localStorage.removeItem("nkh_tawkit_custom");
    localStorage.setItem("nkh_prayer_engine_ver", ENGINE_VERSION);
  }

  const HARSTAD = {
    name: "Harstad",
    lat: 68.7983,
    lon: 16.5416,
    timezone: "Europe/Oslo"
  };

  const DEFAULT_IQAMAH_OFFSETS = {
    fajr: 20,
    dhuhr: 15,
    asr: 15,
    maghrib: 10,
    isha: 15
  };

  let customTawkitTable = JSON.parse(localStorage.getItem("nkh_tawkit_custom") || "null");
  let iqamahOffsets = JSON.parse(localStorage.getItem("nkh_iqamah_offsets") || "null") || { ...DEFAULT_IQAMAH_OFFSETS };
  let currentMonthTimetable = [];
  let countdownInterval = null;

  function isOsloDST(year, month, day) {
    function lastSunday(y, m) {
      const d = new Date(Date.UTC(y, m, 0));
      d.setUTCDate(d.getUTCDate() - d.getUTCDay());
      return d.getUTCDate();
    }
    const marchLastSun = lastSunday(year, 3);
    const octLastSun = lastSunday(year, 10);
    if (month < 3 || month > 10) return false;
    if (month > 3 && month < 10) return true;
    if (month === 3) return day >= marchLastSun;
    return day < octLastSun;
  }

  function formatMinutes(totalMinutes) {
    let m = Math.round(totalMinutes) % 1440;
    if (m < 0) m += 1440;
    const hh = String(Math.floor(m / 60)).padStart(2, "0");
    const mm = String(m % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function addMinutesToTimeStr(timeStr, addMins) {
    const [h, m] = timeStr.split(":").map(Number);
    return formatMinutes(h * 60 + m + addMins);
  }

  function computeHarstadDay(year, month, day) {
    const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const mmdd = `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    if (customTawkitTable) {
      const hit = customTawkitTable[dateKey] || customTawkitTable[mmdd];
      if (hit) return hit;
    }

    const startOfYear = Date.UTC(year, 0, 0);
    const currentUtc = Date.UTC(year, month - 1, day);
    const dayOfYear = Math.floor((currentUtc - startOfYear) / 86400000);

    const rad = Math.PI / 180;
    const deg = 180 / Math.PI;

    const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);
    const eqTime =
      229.18 *
      (0.000075 +
        0.001868 * Math.cos(gamma) -
        0.032077 * Math.sin(gamma) -
        0.014615 * Math.cos(2 * gamma) -
        0.040849 * Math.sin(2 * gamma));

    const decl =
      0.006918 -
      0.399912 * Math.cos(gamma) +
      0.070257 * Math.sin(gamma) -
      0.006758 * Math.cos(2 * gamma) +
      0.000907 * Math.sin(2 * gamma) -
      0.002697 * Math.cos(3 * gamma) +
      0.00148 * Math.sin(3 * gamma);

    const tzOffset = isOsloDST(year, month, day) ? 2 : 1;
    const solarNoonMin = 720 - 4 * HARSTAD.lon - eqTime + tzOffset * 60;
    const dhuhrMin = solarNoonMin + 3;

    function hourAngleForAlt(alphaDeg) {
      const cosH =
        (Math.sin(alphaDeg * rad) - Math.sin(HARSTAD.lat * rad) * Math.sin(decl)) /
        (Math.cos(HARSTAD.lat * rad) * Math.cos(decl));
      if (cosH > 1) return null;
      if (cosH < -1) return 180;
      return Math.acos(cosH) * deg;
    }

    const altAsr = Math.atan(1 / (1 + Math.tan(Math.abs(HARSTAD.lat * rad - decl)))) * deg;
    const haAsr = hourAngleForAlt(altAsr);
    const haSun = hourAngleForAlt(-0.833);

    let sunriseMin, sunsetMin, asrMin;

    if (haSun !== null && haSun < 180) {
      sunriseMin = solarNoonMin - haSun * 4;
      sunsetMin = solarNoonMin + haSun * 4 + 3;
      asrMin = haAsr ? solarNoonMin + haAsr * 4 : solarNoonMin + (haSun * 4) * 0.52;
    } else if (haSun === null) {
      // Polar Night (Mørketid in Harstad)
      const winterDeepness = Math.cos(((dayOfYear - 355 + 365) % 365) * ((2 * Math.PI) / 365));
      const halfDaySpan = Math.max(72, 105 - winterDeepness * 28);
      sunriseMin = solarNoonMin - halfDaySpan;
      sunsetMin = solarNoonMin + halfDaySpan + 3;
      asrMin = solarNoonMin + halfDaySpan * 0.52;
    } else {
      // Midnight Sun (Midnattssol in Harstad)
      const summerPeak = Math.cos((dayOfYear - 172) * ((2 * Math.PI) / 365));
      const halfDaySpan = Math.min(545, 515 + summerPeak * 28);
      sunriseMin = solarNoonMin - halfDaySpan;
      sunsetMin = solarNoonMin + halfDaySpan;
      asrMin = haAsr ? solarNoonMin + haAsr * 4 : solarNoonMin + halfDaySpan * 0.56;
    }

    const haFajr = hourAngleForAlt(-18.0);
    const haIsha = hourAngleForAlt(-17.0);
    const nightDuration = 1440 - (sunsetMin - sunriseMin);

    let fajrMin, ishaMin;
    if (haFajr !== null && haFajr < 180 && nightDuration > 360) {
      const rawFajr = solarNoonMin - haFajr * 4;
      const maxFajrGap = nightDuration * (18 / 60);
      fajrMin = Math.max(rawFajr, sunriseMin - maxFajrGap);
    } else {
      const fajrGap = Math.min(135, Math.max(85, nightDuration * (18 / 60)));
      fajrMin = sunriseMin - fajrGap;
    }

    if (haIsha !== null && haIsha < 180 && nightDuration > 360) {
      const rawIsha = solarNoonMin + haIsha * 4;
      const maxIshaGap = nightDuration * (17 / 60);
      ishaMin = Math.min(rawIsha, sunsetMin + maxIshaGap);
    } else {
      const ishaGap = Math.min(130, Math.max(85, nightDuration * (17 / 60)));
      ishaMin = sunsetMin + ishaGap;
    }

    return {
      date: dateKey,
      fajr: formatMinutes(fajrMin),
      sunrise: formatMinutes(sunriseMin),
      dhuhr: formatMinutes(dhuhrMin),
      asr: formatMinutes(asrMin),
      maghrib: formatMinutes(sunsetMin),
      isha: formatMinutes(ishaMin)
    };
  }

  function getOsloNow() {
    const osloStr = new Date().toLocaleString("en-US", { timeZone: HARSTAD.timezone });
    return new Date(osloStr);
  }

  function renderTodayPrayers() {
    const now = getOsloNow();
    const today = computeHarstadDay(now.getFullYear(), now.getMonth() + 1, now.getDate());

    const dateDisplay = document.getElementById("today-date-display");
    if (dateDisplay) {
      const lang = localStorage.getItem("nkh_lang") || "no";
      const localeMap = { no: "nb-NO", ar: "ar-SA", en: "en-GB", ur: "ur-PK" };
      const greg = new Date().toLocaleDateString(localeMap[lang] || "nb-NO", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      let hijri = "";
      try {
        hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(new Date());
      } catch (e) {
        hijri = "";
      }
      dateDisplay.textContent = hijri ? `${greg}  |  ${hijri}` : greg;
    }

    const keys = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];
    keys.forEach((k) => {
      const timeEl = document.getElementById(`time-${k}`);
      if (timeEl) timeEl.textContent = today[k];

      const iqEl = document.getElementById(`iqamah-${k}`);
      if (iqEl && iqamahOffsets[k] !== undefined) {
        const lang = localStorage.getItem("nkh_lang") || "no";
        const prefix = (window.SITE_TRANSLATIONS[lang] || window.SITE_TRANSLATIONS.no).iqamahPrefix;
        iqEl.textContent = `${prefix} ${addMinutesToTimeStr(today[k], Number(iqamahOffsets[k]))}`;
      }
    });

    startCountdown(today);
  }

  function startCountdown(todayPrayers) {
    if (countdownInterval) clearInterval(countdownInterval);

    const prayerOrder = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

    function tick() {
      const now = getOsloNow();
      const nowSecs = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

      let nextKey = "fajr";
      let diffSecs = 0;

      for (const k of prayerOrder) {
        const [h, m] = todayPrayers[k].split(":").map(Number);
        const pSecs = h * 3600 + m * 60;
        if (pSecs > nowSecs) {
          nextKey = k;
          diffSecs = pSecs - nowSecs;
          break;
        }
      }

      if (diffSecs <= 0) {
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tmrwPrayers = computeHarstadDay(
          tomorrow.getFullYear(),
          tomorrow.getMonth() + 1,
          tomorrow.getDate()
        );
        const [fh, fm] = tmrwPrayers.fajr.split(":").map(Number);
        diffSecs = (86400 - nowSecs) + fh * 3600 + fm * 60;
        nextKey = "fajr";
      }

      const hh = String(Math.floor(diffSecs / 3600)).padStart(2, "0");
      const mm = String(Math.floor((diffSecs % 3600) / 60)).padStart(2, "0");
      const ss = String(diffSecs % 60).padStart(2, "0");

      const timerEl = document.getElementById("countdown-timer");
      if (timerEl) timerEl.textContent = `${hh}:${mm}:${ss}`;

      const nameEl = document.getElementById("countdown-prayer-name");
      if (nameEl) {
        const lang = localStorage.getItem("nkh_lang") || "no";
        const dict = window.SITE_TRANSLATIONS[lang] || window.SITE_TRANSLATIONS.no;
        nameEl.textContent = dict[nextKey] || nextKey.toUpperCase();
      }

      document.querySelectorAll(".prayer-slot").forEach((slot) => {
        slot.classList.toggle("active", slot.dataset.prayer === nextKey);
      });
    }

    tick();
    countdownInterval = setInterval(tick, 1000);
  }

  function renderMonthlyTable(year, month) {
    const tbody = document.getElementById("monthly-prayer-tbody");
    if (!tbody) return;

    const daysInMonth = new Date(year, month, 0).getDate();
    const now = getOsloNow();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const lang = localStorage.getItem("nkh_lang") || "no";
    const localeMap = { no: "nb-NO", ar: "ar-SA", en: "en-GB", ur: "ur-PK" };

    currentMonthTimetable = [];
    tbody.innerHTML = "";

    for (let d = 1; d <= daysInMonth; d++) {
      const row = computeHarstadDay(year, month, d);
      currentMonthTimetable.push(row);

      const dateObj = new Date(year, month - 1, d);
      const dayName = dateObj.toLocaleDateString(localeMap[lang] || "nb-NO", { weekday: "short" });
      const isToday = row.date === todayStr;
      const isFriday = dateObj.getDay() === 5;

      const tr = document.createElement("tr");
      if (isToday) tr.classList.add("today-row");
      else if (isFriday) tr.classList.add("friday-row");

      tr.innerHTML = `
        <td>${String(d).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year}</td>
        <td>${dayName}</td>
        <td><strong>${row.fajr}</strong></td>
        <td>${row.sunrise}</td>
        <td><strong>${row.dhuhr}</strong></td>
        <td><strong>${row.asr}</strong></td>
        <td><strong>${row.maghrib}</strong></td>
        <td><strong>${row.isha}</strong></td>
      `;
      tbody.appendChild(tr);
    }
  }

  function exportMonthlyCsv() {
    if (!currentMonthTimetable.length) return;
    const headers = ["Date", "Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
    const lines = [headers.join(",")];
    currentMonthTimetable.forEach((r) => {
      lines.push([r.date, r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha].join(","));
    });
    const blob = new Blob(["﻿" + lines.join("
")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bonnetider-harstad-${currentMonthTimetable[0].date.slice(0, 7)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleTawkitFileImport(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const content = e.target.result.trim();
      const parsed = {};
      try {
        if (content.startsWith("{") || content.startsWith("[")) {
          const data = JSON.parse(content);
          const list = Array.isArray(data) ? data : Object.values(data);
          list.forEach((item) => {
            const dKey = item.date || item.Date || item.day;
            if (dKey) {
              parsed[dKey] = {
                date: dKey,
                fajr: (item.fajr || item.Fajr || "").slice(0, 5),
                sunrise: (item.sunrise || item.Sunrise || item.shuruq || "").slice(0, 5),
                dhuhr: (item.dhuhr || item.Dhuhr || "").slice(0, 5),
                asr: (item.asr || item.Asr || "").slice(0, 5),
                maghrib: (item.maghrib || item.Maghrib || "").slice(0, 5),
                isha: (item.isha || item.Isha || "").slice(0, 5)
              };
            }
          });
        } else {
          const lines = content.split(/?
/);
          lines.slice(1).forEach((line) => {
            const cols = line.split(/[,;]/).map((c) => c.trim());
            if (cols.length >= 7 && cols[0]) {
              parsed[cols[0]] = {
                date: cols[0],
                fajr: cols[1].slice(0, 5),
                sunrise: cols[2].slice(0, 5),
                dhuhr: cols[3].slice(0, 5),
                asr: cols[4].slice(0, 5),
                maghrib: cols[5].slice(0, 5),
                isha: cols[6].slice(0, 5)
              };
            }
          });
        }
        if (Object.keys(parsed).length > 0) {
          customTawkitTable = { ...(customTawkitTable || {}), ...parsed };
          localStorage.setItem("nkh_tawkit_custom", JSON.stringify(customTawkitTable));
          renderTodayPrayers();
          const sel = document.getElementById("month-selector");
          if (sel) {
            const [y, m] = sel.value.split("-").map(Number);
            renderMonthlyTable(y, m);
          }
          alert(`Tawkit data imported (${Object.keys(parsed).length} days).`);
        }
      } catch (err) {
        alert("Could not parse Tawkit file. Please ensure valid CSV or JSON format.");
      }
    };
    reader.readAsText(file);
  }

  window.PrayerEngine = {
    init: function () {
      renderTodayPrayers();
      const now = getOsloNow();
      const monthSel = document.getElementById("month-selector");
      if (monthSel) {
        const defaultVal = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
        if ([...monthSel.options].some((o) => o.value === defaultVal)) {
          monthSel.value = defaultVal;
        }
        const [y, m] = monthSel.value.split("-").map(Number);
        renderMonthlyTable(y, m);

        monthSel.addEventListener("change", () => {
          const [sy, sm] = monthSel.value.split("-").map(Number);
          renderMonthlyTable(sy, sm);
        });
      }

      const csvBtn = document.getElementById("btn-export-csv");
      if (csvBtn) csvBtn.addEventListener("click", exportMonthlyCsv);

      const printBtn = document.getElementById("btn-print-pdf");
      if (printBtn) printBtn.addEventListener("click", () => window.print());

      const importBtn = document.getElementById("btn-import-tawkit");
      const importInput = document.getElementById("tawkit-file-input");
      if (importBtn && importInput) {
        importBtn.addEventListener("click", () => importInput.click());
        importInput.addEventListener("change", (e) => handleTawkitFileImport(e.target.files[0]));
      }
    },
    refreshLanguage: function () {
      renderTodayPrayers();
      const monthSel = document.getElementById("month-selector");
      if (monthSel) {
        const [y, m] = monthSel.value.split("-").map(Number);
        renderMonthlyTable(y, m);
      }
    },
    getIqamahOffsets: function () {
      return { ...iqamahOffsets };
    },
    saveIqamahOffsets: function (newOffsets) {
      iqamahOffsets = { ...iqamahOffsets, ...newOffsets };
      localStorage.setItem("nkh_iqamah_offsets", JSON.stringify(iqamahOffsets));
      renderTodayPrayers();
    },
    resetToDefaultHarstad: function () {
      customTawkitTable = null;
      localStorage.removeItem("nkh_tawkit_custom");
      iqamahOffsets = { ...DEFAULT_IQAMAH_OFFSETS };
      localStorage.setItem("nkh_iqamah_offsets", JSON.stringify(iqamahOffsets));
      renderTodayPrayers();
      const monthSel = document.getElementById("month-selector");
      if (monthSel) {
        const [y, m] = monthSel.value.split("-").map(Number);
        renderMonthlyTable(y, m);
      }
    },
    triggerImport: function () {
      const importInput = document.getElementById("tawkit-file-input");
      if (importInput) importInput.click();
    }
  };
})();
