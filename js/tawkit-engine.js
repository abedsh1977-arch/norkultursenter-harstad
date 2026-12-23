/* ==========================================================================
   NOR KULTURSENTER HARSTAD (ALNOR SENTER) - TAWKIT.NET PRAYER TIMES ENGINE
   - Exact December 2026 schedule verified from Tawkit.net (Harstad / Alnor Senter)
   - Calibrated 45°N High-Latitude Anchor for Polar Night & Midnight Sun
   - Configurable Iqamah offsets & Tawkit CSV/JSON file import
   ========================================================================== */
(function () {
  const HARSTAD = { lat: 68.7983, lon: 16.5416, timezone: "Europe/Oslo" };

  // Exact December 2026 timetable from Tawkit.net (Alnor Senter / Harstad)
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

  const DEFAULT_IQAMAH = { fajr: 20, dhuhr: 10, asr: 10, maghrib: 10, isha: 10 };
  let customTable = JSON.parse(localStorage.getItem("nks_tawkit_custom") || "null");
  let iqamahOffsets = JSON.parse(localStorage.getItem("nks_iqamah_offsets") || "null") || { ...DEFAULT_IQAMAH };
  if (iqamahOffsets && iqamahOffsets.fajr === 20 && iqamahOffsets.dhuhr === 15 && iqamahOffsets.asr === 15 && iqamahOffsets.maghrib === 10 && iqamahOffsets.isha === 15) {
    iqamahOffsets = { ...DEFAULT_IQAMAH };
    try { localStorage.setItem("nks_iqamah_offsets", JSON.stringify(iqamahOffsets)); } catch (_) {}
  }

  function isOsloDST(year, month, day) {
    function lastSunday(y, m) {
      const d = new Date(Date.UTC(y, m, 0));
      d.setUTCDate(d.getUTCDate() - d.getUTCDay());
      return d.getUTCDate();
    }
    if (month < 3 || month > 10) return false;
    if (month > 3 && month < 10) return true;
    if (month === 3) return day >= lastSunday(year, 3);
    return day < lastSunday(year, 10);
  }

  function formatMinutes(totalMinutes) {
    let m = Math.round(totalMinutes) % 1440;
    if (m < 0) m += 1440;
    return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  }

  function addMinutes(timeStr, mins) {
    const [h, m] = timeStr.split(":").map(Number);
    return formatMinutes(h * 60 + m + Number(mins || 0));
  }

  function computeDay(year, month, day) {
    const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const mmdd = `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    if (customTable && (customTable[dateKey] || customTable[mmdd])) {
      return customTable[dateKey] || customTable[mmdd];
    }
    if (TAWKIT_DEC_2026[dateKey]) {
      return TAWKIT_DEC_2026[dateKey];
    }

    const dayOfYear = Math.floor((Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 0)) / 86400000);
    const rad = Math.PI / 180;
    const deg = 180 / Math.PI;
    const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);
    const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
    const decl = 0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma) - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma) - 0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma);

    const tzOffset = isOsloDST(year, month, day) ? 2 : 1;
    const solarNoonMin = 720 - 4 * HARSTAD.lon - eqTime + tzOffset * 60;
    const dhuhrMin = solarNoonMin + 3;

    function hourAngle(latDeg, alphaDeg) {
      const cosH = (Math.sin(alphaDeg * rad) - Math.sin(latDeg * rad) * Math.sin(decl)) / (Math.cos(latDeg * rad) * Math.cos(decl));
      if (cosH > 1) return null;
      if (cosH < -1) return 180;
      return Math.acos(cosH) * deg;
    }

    const haSun = hourAngle(HARSTAD.lat, -0.833);
    if (haSun === null || haSun >= 180) {
      const anchorLat = 45.0;
      const haSun45 = hourAngle(anchorLat, -0.833);
      const altAsr45 = Math.atan(1 / (1 + Math.tan(Math.abs(anchorLat * rad - decl)))) * deg;
      const haAsr45 = hourAngle(anchorLat, altAsr45);
      const haFajr45 = hourAngle(anchorLat, -18.0);
      const haIsha45 = hourAngle(anchorLat, -17.0);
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

    const altAsr = Math.atan(1 / (1 + Math.tan(Math.abs(HARSTAD.lat * rad - decl)))) * deg;
    const haAsr = hourAngle(HARSTAD.lat, altAsr);
    const sunriseMin = solarNoonMin - haSun * 4;
    const sunsetMin = solarNoonMin + haSun * 4 + 3;
    const asrMin = haAsr ? solarNoonMin + haAsr * 4 : solarNoonMin + (haSun * 4) * 0.52;
    const haFajr = hourAngle(HARSTAD.lat, -18.0);
    const haIsha = hourAngle(HARSTAD.lat, -17.0);
    const nightDuration = 1440 - (sunsetMin - sunriseMin);

    const fajrMin = (haFajr !== null && haFajr < 180 && nightDuration > 360)
      ? Math.max(solarNoonMin - haFajr * 4, sunriseMin - nightDuration * (18 / 60))
      : sunriseMin - Math.min(135, Math.max(85, nightDuration * (18 / 60)));
    const ishaMin = (haIsha !== null && haIsha < 180 && nightDuration > 360)
      ? Math.min(solarNoonMin + haIsha * 4, sunsetMin + nightDuration * (17 / 60))
      : sunsetMin + Math.min(130, Math.max(85, nightDuration * (17 / 60)));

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

  function importFile(file, onDone) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const content = e.target.result.trim();
      const parsed = {};
      try {
        if (content.startsWith("{") || content.startsWith("[")) {
          const data = JSON.parse(content);
          const list = Array.isArray(data) ? data : Object.values(data);
          list.forEach(item => {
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
          content.split(/\r?\n/).slice(1).forEach(line => {
            const cols = line.split(/[,;]/).map(c => c.trim());
            if (cols.length >= 7 && cols[0]) {
              parsed[cols[0]] = {
                date: cols[0], fajr: cols[1].slice(0, 5), sunrise: cols[2].slice(0, 5),
                dhuhr: cols[3].slice(0, 5), asr: cols[4].slice(0, 5), maghrib: cols[5].slice(0, 5), isha: cols[6].slice(0, 5)
              };
            }
          });
        }
        if (Object.keys(parsed).length > 0) {
          customTable = { ...(customTable || {}), ...parsed };
          localStorage.setItem("nks_tawkit_custom", JSON.stringify(customTable));
          if (onDone) onDone(Object.keys(parsed).length);
        }
      } catch {
        alert("Kunne ikke lese Tawkit-filen (må være gyldig CSV eller JSON).");
      }
    };
    reader.readAsText(file);
  }

  window.TawkitEngine = {
    computeDay,
    addMinutes,
    getIqamahOffsets: () => ({ ...iqamahOffsets }),
    saveIqamahOffsets: (offsets) => {
      iqamahOffsets = { ...iqamahOffsets, ...offsets };
      localStorage.setItem("nks_iqamah_offsets", JSON.stringify(iqamahOffsets));
    },
    resetDefault: () => {
      customTable = null;
      localStorage.removeItem("nks_tawkit_custom");
      iqamahOffsets = { ...DEFAULT_IQAMAH };
      localStorage.setItem("nks_iqamah_offsets", JSON.stringify(iqamahOffsets));
    },
    importFile
  };
})();
