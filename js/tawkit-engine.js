/* ==========================================================================
   NOR KULTURSENTER HARSTAD - PRAYER TIMES ENGINE (LOCAL-FIRST + FALLBACK)
   - Local schedules for verified months (2027-01, 2027-02, 2027-03)
   - Supports monthly JSON import & localStorage persistence
   - Falls back to online calculation only when a month is missing locally
   ========================================================================== */
(function () {
  "use strict";

  const HARSTAD = { lat: 68.7983, lon: 16.5416, timezone: "Europe/Oslo" };
  const STORAGE_KEY = "harstad_prayer_times_local_v1";
  const CUSTOM_KEY = "nks_tawkit_custom";
  const OFFSETS_KEY = "nks_iqamah_offsets";
  const LOCAL_MONTHS_2027 = {"2027-01": [{"day": 1, "fajr": "05:12", "sunrise": "11:57", "dhuhr": "12:02", "asr": "14:40", "maghrib": "17:27", "isha": "18:42"}, {"day": 2, "fajr": "05:12", "sunrise": "11:57", "dhuhr": "12:02", "asr": "14:40", "maghrib": "17:28", "isha": "18:42"}, {"day": 3, "fajr": "05:13", "sunrise": "11:58", "dhuhr": "12:03", "asr": "14:41", "maghrib": "17:29", "isha": "18:43"}, {"day": 4, "fajr": "05:13", "sunrise": "11:58", "dhuhr": "12:03", "asr": "14:41", "maghrib": "17:29", "isha": "18:43"}, {"day": 5, "fajr": "05:13", "sunrise": "11:59", "dhuhr": "12:04", "asr": "14:42", "maghrib": "17:30", "isha": "18:44"}, {"day": 6, "fajr": "05:14", "sunrise": "11:59", "dhuhr": "12:04", "asr": "14:42", "maghrib": "17:31", "isha": "18:45"}, {"day": 7, "fajr": "05:14", "sunrise": "12:00", "dhuhr": "12:05", "asr": "14:43", "maghrib": "17:31", "isha": "18:45"}, {"day": 8, "fajr": "05:14", "sunrise": "12:00", "dhuhr": "12:05", "asr": "14:43", "maghrib": "17:32", "isha": "18:46"}, {"day": 9, "fajr": "05:15", "sunrise": "12:00", "dhuhr": "12:05", "asr": "14:42", "maghrib": "17:28", "isha": "18:45"}, {"day": 10, "fajr": "05:17", "sunrise": "12:01", "dhuhr": "12:06", "asr": "14:40", "maghrib": "17:23", "isha": "18:44"}, {"day": 11, "fajr": "05:18", "sunrise": "11:37", "dhuhr": "12:06", "asr": "14:38", "maghrib": "17:19", "isha": "18:43"}, {"day": 12, "fajr": "05:19", "sunrise": "11:24", "dhuhr": "12:07", "asr": "14:36", "maghrib": "17:15", "isha": "18:42"}, {"day": 13, "fajr": "05:20", "sunrise": "11:13", "dhuhr": "12:07", "asr": "14:34", "maghrib": "17:11", "isha": "18:41"}, {"day": 14, "fajr": "05:21", "sunrise": "11:05", "dhuhr": "12:07", "asr": "14:32", "maghrib": "17:07", "isha": "18:40"}, {"day": 15, "fajr": "05:22", "sunrise": "10:57", "dhuhr": "12:08", "asr": "14:30", "maghrib": "17:02", "isha": "18:39"}, {"day": 16, "fajr": "05:24", "sunrise": "10:50", "dhuhr": "12:08", "asr": "14:28", "maghrib": "16:58", "isha": "18:38"}, {"day": 17, "fajr": "05:25", "sunrise": "10:43", "dhuhr": "12:08", "asr": "14:26", "maghrib": "16:54", "isha": "18:37"}, {"day": 18, "fajr": "05:26", "sunrise": "10:37", "dhuhr": "12:09", "asr": "14:24", "maghrib": "16:50", "isha": "18:36"}, {"day": 19, "fajr": "05:27", "sunrise": "10:31", "dhuhr": "12:09", "asr": "14:22", "maghrib": "16:45", "isha": "18:35"}, {"day": 20, "fajr": "05:28", "sunrise": "10:25", "dhuhr": "12:09", "asr": "14:20", "maghrib": "16:41", "isha": "18:34"}, {"day": 21, "fajr": "05:29", "sunrise": "10:19", "dhuhr": "12:10", "asr": "14:18", "maghrib": "16:37", "isha": "18:33"}, {"day": 22, "fajr": "05:30", "sunrise": "10:14", "dhuhr": "12:10", "asr": "14:16", "maghrib": "16:33", "isha": "18:32"}, {"day": 23, "fajr": "05:32", "sunrise": "10:09", "dhuhr": "12:10", "asr": "14:14", "maghrib": "16:28", "isha": "18:31"}, {"day": 24, "fajr": "05:33", "sunrise": "10:03", "dhuhr": "12:10", "asr": "14:12", "maghrib": "16:24", "isha": "18:30"}, {"day": 25, "fajr": "05:34", "sunrise": "09:58", "dhuhr": "12:11", "asr": "14:10", "maghrib": "16:20", "isha": "18:29"}, {"day": 26, "fajr": "05:35", "sunrise": "09:53", "dhuhr": "12:11", "asr": "14:08", "maghrib": "16:16", "isha": "18:28"}, {"day": 27, "fajr": "05:36", "sunrise": "09:48", "dhuhr": "12:11", "asr": "14:06", "maghrib": "16:11", "isha": "18:27"}, {"day": 28, "fajr": "05:37", "sunrise": "09:43", "dhuhr": "12:11", "asr": "14:04", "maghrib": "16:07", "isha": "18:26"}, {"day": 29, "fajr": "05:39", "sunrise": "09:38", "dhuhr": "12:11", "asr": "14:02", "maghrib": "16:03", "isha": "18:25"}, {"day": 30, "fajr": "05:40", "sunrise": "09:33", "dhuhr": "12:12", "asr": "14:00", "maghrib": "15:59", "isha": "18:24"}, {"day": 31, "fajr": "05:41", "sunrise": "09:28", "dhuhr": "12:12", "asr": "13:58", "maghrib": "15:54", "isha": "18:23"}], "2027-02": [{"day": 1, "fajr": "05:42", "sunrise": "09:23", "dhuhr": "12:12", "asr": "13:56", "maghrib": "15:50", "isha": "18:22"}, {"day": 2, "fajr": "05:43", "sunrise": "09:19", "dhuhr": "12:12", "asr": "13:54", "maghrib": "15:46", "isha": "18:22"}, {"day": 3, "fajr": "05:44", "sunrise": "09:14", "dhuhr": "12:12", "asr": "13:52", "maghrib": "15:42", "isha": "18:21"}, {"day": 4, "fajr": "05:45", "sunrise": "09:09", "dhuhr": "12:12", "asr": "13:50", "maghrib": "15:38", "isha": "18:20"}, {"day": 5, "fajr": "05:47", "sunrise": "09:05", "dhuhr": "12:12", "asr": "13:48", "maghrib": "15:33", "isha": "18:19"}, {"day": 6, "fajr": "05:48", "sunrise": "09:00", "dhuhr": "12:12", "asr": "13:46", "maghrib": "15:29", "isha": "18:18"}, {"day": 7, "fajr": "05:49", "sunrise": "08:55", "dhuhr": "12:13", "asr": "13:44", "maghrib": "15:25", "isha": "18:17"}, {"day": 8, "fajr": "05:46", "sunrise": "08:51", "dhuhr": "12:13", "asr": "13:46", "maghrib": "15:30", "isha": "18:20"}, {"day": 9, "fajr": "05:43", "sunrise": "08:46", "dhuhr": "12:13", "asr": "13:48", "maghrib": "15:34", "isha": "18:23"}, {"day": 10, "fajr": "05:39", "sunrise": "08:42", "dhuhr": "12:13", "asr": "13:51", "maghrib": "15:39", "isha": "18:27"}, {"day": 11, "fajr": "05:36", "sunrise": "08:37", "dhuhr": "12:13", "asr": "13:53", "maghrib": "15:43", "isha": "18:30"}, {"day": 12, "fajr": "05:32", "sunrise": "08:32", "dhuhr": "12:13", "asr": "13:55", "maghrib": "15:48", "isha": "18:34"}, {"day": 13, "fajr": "05:29", "sunrise": "08:28", "dhuhr": "12:13", "asr": "13:57", "maghrib": "15:52", "isha": "18:37"}, {"day": 14, "fajr": "05:25", "sunrise": "08:23", "dhuhr": "12:13", "asr": "14:00", "maghrib": "15:57", "isha": "18:41"}, {"day": 15, "fajr": "05:22", "sunrise": "08:19", "dhuhr": "12:13", "asr": "14:02", "maghrib": "16:01", "isha": "18:44"}, {"day": 16, "fajr": "05:18", "sunrise": "08:14", "dhuhr": "12:13", "asr": "14:04", "maghrib": "16:06", "isha": "18:48"}, {"day": 17, "fajr": "05:15", "sunrise": "08:10", "dhuhr": "12:12", "asr": "14:06", "maghrib": "16:10", "isha": "18:51"}, {"day": 18, "fajr": "05:11", "sunrise": "08:05", "dhuhr": "12:12", "asr": "14:08", "maghrib": "16:14", "isha": "18:55"}, {"day": 19, "fajr": "05:07", "sunrise": "08:01", "dhuhr": "12:12", "asr": "14:10", "maghrib": "16:19", "isha": "18:58"}, {"day": 20, "fajr": "05:03", "sunrise": "07:57", "dhuhr": "12:12", "asr": "14:12", "maghrib": "16:23", "isha": "19:02"}, {"day": 21, "fajr": "04:59", "sunrise": "07:52", "dhuhr": "12:12", "asr": "14:15", "maghrib": "16:27", "isha": "19:06"}, {"day": 22, "fajr": "04:55", "sunrise": "07:48", "dhuhr": "12:12", "asr": "14:17", "maghrib": "16:31", "isha": "19:10"}, {"day": 23, "fajr": "04:51", "sunrise": "07:43", "dhuhr": "12:12", "asr": "14:19", "maghrib": "16:35", "isha": "19:13"}, {"day": 24, "fajr": "04:47", "sunrise": "07:39", "dhuhr": "12:12", "asr": "14:21", "maghrib": "16:40", "isha": "19:17"}, {"day": 25, "fajr": "04:43", "sunrise": "07:34", "dhuhr": "12:11", "asr": "14:23", "maghrib": "16:44", "isha": "19:21"}, {"day": 26, "fajr": "04:39", "sunrise": "07:30", "dhuhr": "12:11", "asr": "14:25", "maghrib": "16:48", "isha": "19:25"}, {"day": 27, "fajr": "04:35", "sunrise": "07:26", "dhuhr": "12:11", "asr": "14:26", "maghrib": "16:52", "isha": "19:29"}, {"day": 28, "fajr": "04:30", "sunrise": "07:21", "dhuhr": "12:11", "asr": "14:28", "maghrib": "16:56", "isha": "19:33"}], "2027-03": [{"day": 1, "fajr": "04:26", "sunrise": "07:17", "dhuhr": "12:11", "asr": "14:30", "maghrib": "17:00", "isha": "19:37"}, {"day": 2, "fajr": "04:21", "sunrise": "07:12", "dhuhr": "12:11", "asr": "14:32", "maghrib": "17:04", "isha": "19:41"}, {"day": 3, "fajr": "04:17", "sunrise": "07:08", "dhuhr": "12:10", "asr": "14:34", "maghrib": "17:08", "isha": "19:45"}, {"day": 4, "fajr": "04:12", "sunrise": "07:04", "dhuhr": "12:10", "asr": "14:36", "maghrib": "17:12", "isha": "19:49"}, {"day": 5, "fajr": "04:07", "sunrise": "06:59", "dhuhr": "12:10", "asr": "14:38", "maghrib": "17:16", "isha": "19:53"}, {"day": 6, "fajr": "04:03", "sunrise": "06:55", "dhuhr": "12:10", "asr": "14:40", "maghrib": "17:20", "isha": "19:57"}, {"day": 7, "fajr": "03:58", "sunrise": "06:50", "dhuhr": "12:09", "asr": "14:42", "maghrib": "17:24", "isha": "20:02"}, {"day": 8, "fajr": "03:53", "sunrise": "06:46", "dhuhr": "12:09", "asr": "14:43", "maghrib": "17:27", "isha": "20:06"}, {"day": 9, "fajr": "03:48", "sunrise": "06:42", "dhuhr": "12:09", "asr": "14:45", "maghrib": "17:31", "isha": "20:10"}, {"day": 10, "fajr": "03:43", "sunrise": "06:37", "dhuhr": "12:09", "asr": "14:47", "maghrib": "17:35", "isha": "20:15"}, {"day": 11, "fajr": "03:38", "sunrise": "06:33", "dhuhr": "12:08", "asr": "14:49", "maghrib": "17:39", "isha": "20:20"}, {"day": 12, "fajr": "03:32", "sunrise": "06:28", "dhuhr": "12:08", "asr": "14:51", "maghrib": "17:43", "isha": "20:24"}, {"day": 13, "fajr": "03:27", "sunrise": "06:24", "dhuhr": "12:08", "asr": "14:52", "maghrib": "17:47", "isha": "20:29"}, {"day": 14, "fajr": "03:22", "sunrise": "06:20", "dhuhr": "12:08", "asr": "14:54", "maghrib": "17:51", "isha": "20:34"}, {"day": 15, "fajr": "03:16", "sunrise": "06:15", "dhuhr": "12:07", "asr": "14:56", "maghrib": "17:55", "isha": "20:39"}, {"day": 16, "fajr": "03:10", "sunrise": "06:11", "dhuhr": "12:07", "asr": "14:58", "maghrib": "17:58", "isha": "20:44"}, {"day": 17, "fajr": "03:04", "sunrise": "06:06", "dhuhr": "12:07", "asr": "14:59", "maghrib": "18:02", "isha": "20:49"}, {"day": 18, "fajr": "03:02", "sunrise": "06:02", "dhuhr": "12:07", "asr": "15:01", "maghrib": "18:06", "isha": "20:54"}, {"day": 19, "fajr": "03:01", "sunrise": "05:58", "dhuhr": "12:06", "asr": "15:03", "maghrib": "18:10", "isha": "20:59"}, {"day": 20, "fajr": "03:01", "sunrise": "05:53", "dhuhr": "12:06", "asr": "15:05", "maghrib": "18:14", "isha": "21:01"}, {"day": 21, "fajr": "03:01", "sunrise": "05:49", "dhuhr": "12:11", "asr": "15:07", "maghrib": "18:17", "isha": "21:01"}, {"day": 22, "fajr": "03:00", "sunrise": "05:44", "dhuhr": "12:10", "asr": "15:08", "maghrib": "18:21", "isha": "21:00"}, {"day": 23, "fajr": "03:00", "sunrise": "05:40", "dhuhr": "12:10", "asr": "15:10", "maghrib": "18:25", "isha": "21:00"}, {"day": 24, "fajr": "03:00", "sunrise": "05:36", "dhuhr": "12:10", "asr": "15:12", "maghrib": "18:29", "isha": "21:00"}, {"day": 25, "fajr": "02:59", "sunrise": "05:31", "dhuhr": "12:09", "asr": "15:14", "maghrib": "18:33", "isha": "20:59"}, {"day": 26, "fajr": "02:59", "sunrise": "05:27", "dhuhr": "12:09", "asr": "15:15", "maghrib": "18:36", "isha": "20:59"}, {"day": 27, "fajr": "02:59", "sunrise": "05:22", "dhuhr": "12:09", "asr": "15:17", "maghrib": "18:40", "isha": "20:59"}, {"day": 28, "fajr": "03:59", "sunrise": "06:18", "dhuhr": "13:09", "asr": "16:19", "maghrib": "19:44", "isha": "21:59"}, {"day": 29, "fajr": "03:58", "sunrise": "06:14", "dhuhr": "13:08", "asr": "16:21", "maghrib": "19:48", "isha": "21:58"}, {"day": 30, "fajr": "03:58", "sunrise": "06:09", "dhuhr": "13:08", "asr": "16:22", "maghrib": "19:52", "isha": "21:58"}, {"day": 31, "fajr": "03:58", "sunrise": "06:05", "dhuhr": "13:08", "asr": "16:24", "maghrib": "19:56", "isha": "21:58"}]};

  const DEFAULT_IQAMAH = {
    fajr: 20,
    dhuhr: 15,
    asr: 15,
    maghrib: 10,
    isha: 15
  };

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function isValidHHMM(val) {
    return typeof val === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(val.trim());
  }

  function normalizeRows(ym, rows) {
    if (!Array.isArray(rows)) return [];
    return rows
      .map((r) => {
        const day = Number(r && r.day);
        if (!Number.isInteger(day) || day < 1 || day > 31) return null;
        const fajr = r.fajr || r.Fajr;
        const sunrise = r.sunrise || r.Soloppgang || r.Sunrise;
        const dhuhr = r.dhuhr || r.Duhr || r.Dhuhr;
        const asr = r.asr || r.Asr;
        const maghrib = r.maghrib || r.Maghrib;
        const isha = r.isha || r.Isha;
        if (![fajr, sunrise, dhuhr, asr, maghrib, isha].every(isValidHHMM)) return null;
        return {
          day,
          date: `${ym}-${pad2(day)}`,
          fajr: fajr.trim(),
          sunrise: sunrise.trim(),
          dhuhr: dhuhr.trim(),
          asr: asr.trim(),
          maghrib: maghrib.trim(),
          isha: isha.trim()
        };
      })
      .filter(Boolean);
  }

  function loadStore() {
    const store = Object.assign({}, LOCAL_MONTHS_2027);
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            Object.keys(parsed).forEach((ym) => {
              if (/^\d{4}-\d{2}$/.test(ym)) {
                const norm = normalizeRows(ym, parsed[ym]);
                if (norm.length > 0) store[ym] = norm;
              }
            });
          }
        }
      }
    } catch (_) {}
    return store;
  }

  function saveStore(store) {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      }
    } catch (_) {}
  }

  function loadCustomMap() {
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(CUSTOM_KEY);
        if (raw) return JSON.parse(raw) || {};
      }
    } catch (_) {}
    return {};
  }

  function loadOffsets() {
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(OFFSETS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            return Object.assign({}, DEFAULT_IQAMAH, parsed);
          }
        }
      }
    } catch (_) {}
    return Object.assign({}, DEFAULT_IQAMAH);
  }

  function addMinutes(hhmm, deltaMinutes) {
    if (!isValidHHMM(hhmm)) return hhmm || "--:--";
    const [h, m] = hhmm.split(":").map(Number);
    const total = (h * 60 + m + Number(deltaMinutes || 0) + 1440 * 4) % 1440;
    return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;
  }

  function getMonthMap(year, month) {
    const ym = `${year}-${pad2(month)}`;
    const store = loadStore();
    const rows = normalizeRows(ym, store[ym] || []);
    const map = {};
    rows.forEach((r) => {
      map[r.date] = r;
    });
    return map;
  }

  function getPrayerTimesForDate(dateObjOrIso) {
    let iso = "";
    if (typeof dateObjOrIso === "string") {
      iso = dateObjOrIso.slice(0, 10);
    } else {
      const d = dateObjOrIso instanceof Date ? dateObjOrIso : new Date();
      iso = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }
    const parts = iso.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    const [year, month] = parts;

    const custom = loadCustomMap();
    if (custom && custom[iso]) return custom[iso];

    const monthMap = getMonthMap(year, month);
    if (monthMap[iso]) return monthMap[iso];
    return null;
  }

  async function fetchOnlineMonth(year, month) {
    const url =
      `https://api.aladhan.com/v1/calendar/${year}/${month}` +
      `?latitude=${HARSTAD.lat}&longitude=${HARSTAD.lon}&method=3&timezonestring=${encodeURIComponent(HARSTAD.timezone)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Fallback fetch failed: ${res.status}`);
    const json = await res.json();
    const list = Array.isArray(json && json.data) ? json.data : [];
    const ym = `${year}-${pad2(month)}`;
    const clean = (v) => String(v || "").slice(0, 5);
    return list.map((entry, idx) => {
      const t = (entry && entry.timings) || {};
      const day = idx + 1;
      return {
        day,
        date: `${ym}-${pad2(day)}`,
        fajr: clean(t.Fajr),
        sunrise: clean(t.Sunrise),
        dhuhr: clean(t.Dhuhr),
        asr: clean(t.Asr),
        maghrib: clean(t.Maghrib),
        isha: clean(t.Isha)
      };
    });
  }

  async function getMonthSchedule(year, month) {
    const ym = `${year}-${pad2(month)}`;
    const store = loadStore();
    const localRows = normalizeRows(ym, store[ym] || []);
    if (localRows.length > 0) {
      return { ym, mode: "local", days: localRows };
    }
    const onlineRows = await fetchOnlineMonth(year, month);
    return { ym, mode: "online_fallback", days: onlineRows };
  }

  function importMonthlyJson(jsonTextOrObj) {
    const parsed = typeof jsonTextOrObj === "string" ? JSON.parse(jsonTextOrObj) : jsonTextOrObj;
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Invalid prayer JSON structure");
    }
    const store = loadStore();
    const importedMonths = [];
    Object.keys(parsed).forEach((ym) => {
      if (!/^\d{4}-\d{2}$/.test(ym)) return;
      const norm = normalizeRows(ym, parsed[ym]);
      if (norm.length > 0) {
        store[ym] = norm;
        importedMonths.push({ ym, days: norm.length });
      }
    });
    if (importedMonths.length === 0) {
      throw new Error("No valid YYYY-MM prayer rows found in JSON");
    }
    saveStore(store);
    try {
      if (typeof document !== "undefined") {
        document.dispatchEvent(new CustomEvent("harstad:prayers-imported", { detail: importedMonths }));
      }
    } catch (_) {}
    return importedMonths;
  }

  function getIqamahTimes(dateObjOrIso) {
    const base = getPrayerTimesForDate(dateObjOrIso);
    if (!base) return null;
    const off = loadOffsets();
    return {
      date: base.date,
      fajr: addMinutes(base.fajr, off.fajr),
      dhuhr: addMinutes(base.dhuhr, off.dhuhr),
      asr: addMinutes(base.asr, off.asr),
      maghrib: addMinutes(base.maghrib, off.maghrib),
      isha: addMinutes(base.isha, off.isha)
    };
  }

  const api = {
    getPrayerTimesForDate,
    getMonthSchedule,
    importMonthlyJson,
    getLocalMonths: () => Object.keys(loadStore()).sort(),
    getIqamahOffsets: loadOffsets,
    saveIqamahOffsets: (next) => {
      const merged = Object.assign({}, loadOffsets(), next || {});
      try { localStorage.setItem(OFFSETS_KEY, JSON.stringify(merged)); } catch (_) {}
      return merged;
    },
    getIqamahTimes,
    addMinutes
  };

  window.NKS_TAWKIT = api;
  window.HarstadPrayerSync = api;
})();
