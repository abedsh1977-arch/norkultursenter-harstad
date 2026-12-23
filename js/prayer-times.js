/* ==========================================================================
   NOR KULTURSENTER HARSTAD (ALNOR SENTER) - TAWKIT.NET PRAYER TIMES ENGINE (v3)
   - Exact December 2026 schedule verified from Tawkit.net (Alnor Senter)
   - Calibrated 45°N Nearest-Latitude Polar Night & Midnight Sun anchor for all months
   ========================================================================== */

(function () {
  const ENGINE_VERSION = "2026.12.11.v3";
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

  // Exact December 2026 timetable from Tawkit.net (Alnor Senter)
  const TAWKIT_DEC_2026 = {
    "2026-12-01": { date: "2026-12-01", fajr: "04:58", sunrise: "06:22", dhuhr: "11:47", asr: "14:22", maghrib: "17:06", isha: "18:26" },
    "2026-12-02": { date: "2026-12-02", fajr: "04:58", sunrise: "06:18", dhuhr: "11:48", asr: "14:24", maghrib: "17:11", isha: "18:28" },
    "2026-12-03": { date: "2026-12-03", fajr: "04:57", sunrise: "06:14", dhuhr: "11:48", asr: "14:27", maghrib: "17:15", isha: "18:29" },
    "2026-12-04": { date: "2026-12-04", fajr: "04:58", sunrise: "06:15", dhuhr: "11:49", asr: "14:27", maghrib: "17:16", isha: "18:29" },
    "2026-12-05": { date: "2026-12-05", fajr: "04:58", sunrise: "06:15", dhuhr: "11:49", asr: "14:27", maghrib: "17:16", isha: "18:30" },
    "2026-12-06": { date: "2026-12-06", fajr: "04:59", sunrise: "06:16", dhuhr: "11:49", asr: "14:28", maghrib: "17:16", isha: "18:30" },
    "2026-12-07": { date: "2026-12-07", fajr: "05:00", sunrise: "06:17", dhuhr: "11:50", asr: "14:28", maghrib: "17:16", isha: "18:30" },
    "2026-12-08": { date: "2026-12-08", fajr: "05:00", sunrise: "06:17", dhuhr: "11:50", asr: "14:28", maghrib: "17:16", isha: "18:30" },
    "2026-12-09": { date: "2026-12-09", fajr: "05:01", sunrise: "06:18", dhuhr: "11:51", asr: "14:29", maghrib: "17:17", isha: "18:31" },
    "2026-12-10": { date: "2026-12-10", fajr: "05:01", sunrise: "06:18", dhuhr: "11:51", asr: "14:29", maghrib: "17:17", isha: "18:31" },
    "2026-12-11": { date: "2026-12-11", fajr: "05:02", sunrise: "06:19", dhuhr: "11:52", asr: "14:29", maghrib: "17:17", isha: "18:31" },
    "2026-12-12": { date: "2026-12-12", fajr: "05:02", sunrise: "06:20", dhuhr: "11:52", asr: "14:30", maghrib: "17:18", isha: "18:32" },
    "2026-12-13": { date: "2026-12-13", fajr: "05:03", sunrise: "06:20", dhuhr: "11:53", asr: "14:30", maghrib: "17:18", isha: "18:32" },
    "2026-12-14": { date: "2026-12-14", fajr: "05:04", sunrise: "06:21", dhuhr: "11:53", asr: "14:31", maghrib: "17:18", isha: "18:33" },
    "2026-12-15": { date: "2026-12-15", fajr: "05:04", sunrise: "06:21", dhuhr: "11:54", asr: "14:31", maghrib: "17:19", isha: "18:33" },
    "2026-12-16": { date: "2026-12-16", fajr: "05:05", sunrise: "06:22", dhuhr: "11:54", asr: "14:32", maghrib: "17:19", isha: "18:33" },
    "2026-12-17": { date: "2026-12-17", fajr: "05:05", sunrise: "06:23", dhuhr: "11:55", asr: "14:32", maghrib: "17:19", isha: "18:34" },
    "2026-12-18": { date: "2026-12-18", fajr: "05:06", sunrise: "06:23", dhuhr: "11:55", asr: "14:32", maghrib: "17:20", isha: "18:34" },
    "2026-12-19": { date: "2026-12-19", fajr: "05:06", sunrise: "06:24", dhuhr: "11:55", asr: "14:33", maghrib: "17:20", isha: "18:35" },
    "2026-12-20": { date: "2026-12-20", fajr: "05:07", sunrise: "06:24", dhuhr: "11:56", asr: "14:33", maghrib: "17:21", isha: "18:35" },
    "2026-12-21": { date: "2026-12-21", fajr: "05:07", sunrise: "06:25", dhuhr: "11:56", asr: "14:34", maghrib: "17:21", isha: "18:36" },
    "2026-12-22": { date: "2026-12-22", fajr: "05:08", sunrise: "06:25", dhuhr: "11:57", asr: "14:34", maghrib: "17:22", isha: "18:36" },
    "2026-12-23": { date: "2026-12-23", fajr: "05:08", sunrise: "06:26", dhuhr: "11:57", asr: "14:35", maghrib: "17:22", isha: "18:37" },
    "2026-12-24": { date: "2026-12-24", fajr: "05:09", sunrise: "06:26", dhuhr: "11:58", asr: "14:35", maghrib: "17:23", isha: "18:37" },
    "2026-12-25": { date: "2026-12-25", fajr: "05:09", sunrise: "06:27", dhuhr: "11:58", asr: "14:36", maghrib: "17:23", isha: "18:38" },
    "2026-12-26": { date: "2026-12-26", fajr: "05:10", sunrise: "06:27", dhuhr: "11:59", asr: "14:36", maghrib: "17:24", isha: "18:38" },
    "2026-12-27": { date: "2026-12-27", fajr: "05:10", sunrise: "06:27", dhuhr: "11:59", asr: "14:37", maghrib: "17:24", isha: "18:39" },
    "2026-12-28": { date: "2026-12-28", fajr: "05:11", sunrise: "06:28", dhuhr: "12:00", asr: "14:37", maghrib: "17:25", isha: "18:39" },
    "2026-12-29": { date: "2026-12-29", fajr: "05:11", sunrise: "06:28", dhuhr: "12:00", asr: "14:38", maghrib: "17:26", isha: "18:40" },
    "2026-12-30": { date: "2026-12-30", fajr: "05:11", sunrise: "06:29", dhuhr: "12:01", asr: "14:39", maghrib: "17:26", isha: "18:41" },
    "2026-12-31": { date: "2026-12-31", fajr: "05:12", sunrise: "06:29", dhuhr: "12:01", asr: "14:39", maghrib: "17:27", isha: "18:41" }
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

    // 1. User-imported Tawkit file override
    if (customTawkitTable) {
      const hit = customTawkitTable[dateKey] || customTawkitTable[mmdd];
      if (hit) return hit;
    }

    // 2. Exact built-in Tawkit.net December 2026 table for Alnor Senter / Harstad
    if (TAWKIT_DEC_2026[dateKey]) {
      return TAWKIT_DEC_2026[dateKey];
    }

    // 3. Astronomical + Tawkit 45°N High-Latitude Anchor for all other months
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

    function hourAngleForLatAlt(latDeg, alphaDeg) {
      const cosH =
        (Math.sin(alphaDeg * rad) - Math.sin(latDeg * rad) * Math.sin(decl)) /
        (Math.cos(latDeg * rad) * Math.cos(decl));
      if (cosH > 1) return null;
      if (cosH < -1) return 180;
      return Math.acos(cosH) * deg;
    }

    const haSun = hourAngleForLatAlt(HARSTAD.lat, -0.833);

    if (haSun === null) {
      // Polar Night (Mørketid in Harstad): Tawkit 45°N Nearest-Latitude Anchor around Harstad Solar Noon
      const anchorLat = 45.0;
      const haSun45 = hourAngleForLatAlt(anchorLat, -0.833);
      const altAsr45 = Math.atan(1 / (1 + Math.tan(Math.abs(anchorLat * rad - decl)))) * deg;
      const haAsr45 = hourAngleForLatAlt(anchorLat, altAsr45);
      const haFajr45 = hourAngleForLatAlt(anchorLat, -18.0);
      const haIsha45 = hourAngleForLatAlt(anchorLat, -17.0);

      return {
        date: dateKey,
        fajr: formatMinutes(solarNoonMin - haFajr45 * 4),
        sunrise: formatMinutes(solarNoonMin - haSun45 * 4),
        dhuhr: formatMinutes(dhuhrMin),
        asr: formatMinutes(solarNoonMin + haAsr45 * 4),
        maghrib: formatMinutes(solarNoonMin + haSun45 * 4 + 3),
        isha: formatMinutes(solarNoonMin + haIsha45 * 4)
      };
    }

    if (haSun >= 180) {
      // Midnight Sun (Midnattssol in Harstad): Tawkit 45°N Nearest-Latitude Summer Anchor
      const anchorLat = 45.0;
      const haSun45 = hourAngleForLatAlt(anchorLat, -0.833);
      const altAsr45 = Math.atan(1 / (1 + Math.tan(Math.abs(anchorLat * rad - decl)))) * deg;
      const haAsr45 = hourAngleForLatAlt(anchorLat, altAsr45);
      const haFajr45 = hourAngleForLatAlt(anchorLat, -18.0);
      const haIsha45 = hourAngleForLatAlt(anchorLat, -17.0);

      return {
        date: dateKey,
        fajr: formatMinutes(solarNoonMin - haFajr45 * 4),
        sunrise: formatMinutes(solarNoonMin - haSun45 * 4),
        dhuhr: formatMinutes(dhuhrMin),
        asr: formatMinutes(solarNoonMin + haAsr45 * 4),
        maghrib: formatMinutes(solarNoonMin + haSun45 * 4 + 3),
        isha: formatMinutes(solarNoonMin + haIsha45 * 4)
      };
    }

    // Normal solar days in Harstad
    const altAsr = Math.atan(1 / (1 + Math.tan(Math.abs(HARSTAD.lat * rad - decl)))) * deg;
    const haAsr = hourAngleForLatAlt(HARSTAD.lat, altAsr);
    const sunriseMin = solarNoonMin - haSun * 4;
    const sunsetMin = solarNoonMin + haSun * 4 + 3;
    const asrMin = haAsr ? solarNoonMin + haAsr * 4 : solarNoonMin + (haSun * 4) * 0.52;

    const haFajr = hourAngleForLatAlt(HARSTAD.lat, -18.0);
    const haIsha = hourAngleForLatAlt(HARSTAD.lat, -17.0);
    const nightDuration = 1440 - (sunsetMin - sunriseMin);

    let fajrMin, ishaMin;
    if (haFajr !== null && haFajr < 180 && nightDuration > 360) {
      fajrMin = Math.max(solarNoonMin - haFajr * 4, sunriseMin - nightDuration * (18 / 60));
    } else {
      fajrMin = sunriseMin - Math.min(135, Math.max(85, nightDuration * (18 / 60)));
    }

    if (haIsha !== null && haIsha < 180 && nightDuration > 360) {
      ishaMin = Math.min(solarNoonMin + haIsha * 4, sunsetMin + nightDuration * (17 / 60));
    } else {
      ishaMin = sunsetMin + Math.min(130, Math.max(85, nightDuration * (17 / 60)));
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
    const blob = new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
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
          const lines = content.split(/\r?\n/);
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
    }
  };
})();
