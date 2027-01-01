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

  
  const LOCAL_PRAYER_TIMES_2027 = {"2027-01": [{"day": 1, "fajr": "05:12", "sunrise": "11:57", "dhuhr": "12:02", "asr": "14:40", "maghrib": "17:27", "isha": "18:42"}, {"day": 2, "fajr": "05:12", "sunrise": "11:57", "dhuhr": "12:02", "asr": "14:40", "maghrib": "17:28", "isha": "18:42"}, {"day": 3, "fajr": "05:13", "sunrise": "11:58", "dhuhr": "12:03", "asr": "14:41", "maghrib": "17:29", "isha": "18:43"}, {"day": 4, "fajr": "05:13", "sunrise": "11:58", "dhuhr": "12:03", "asr": "14:41", "maghrib": "17:29", "isha": "18:43"}, {"day": 5, "fajr": "05:13", "sunrise": "11:59", "dhuhr": "12:04", "asr": "14:42", "maghrib": "17:30", "isha": "18:44"}, {"day": 6, "fajr": "05:14", "sunrise": "11:59", "dhuhr": "12:04", "asr": "14:42", "maghrib": "17:31", "isha": "18:45"}, {"day": 7, "fajr": "05:14", "sunrise": "12:00", "dhuhr": "12:05", "asr": "14:43", "maghrib": "17:31", "isha": "18:45"}, {"day": 8, "fajr": "05:14", "sunrise": "12:00", "dhuhr": "12:05", "asr": "14:43", "maghrib": "17:32", "isha": "18:46"}, {"day": 9, "fajr": "05:15", "sunrise": "12:00", "dhuhr": "12:05", "asr": "14:42", "maghrib": "17:28", "isha": "18:45"}, {"day": 10, "fajr": "05:17", "sunrise": "12:01", "dhuhr": "12:06", "asr": "14:40", "maghrib": "17:23", "isha": "18:44"}, {"day": 11, "fajr": "05:18", "sunrise": "11:37", "dhuhr": "12:06", "asr": "14:38", "maghrib": "17:19", "isha": "18:43"}, {"day": 12, "fajr": "05:19", "sunrise": "11:24", "dhuhr": "12:07", "asr": "14:36", "maghrib": "17:15", "isha": "18:42"}, {"day": 13, "fajr": "05:20", "sunrise": "11:13", "dhuhr": "12:07", "asr": "14:34", "maghrib": "17:11", "isha": "18:41"}, {"day": 14, "fajr": "05:21", "sunrise": "11:05", "dhuhr": "12:07", "asr": "14:32", "maghrib": "17:07", "isha": "18:40"}, {"day": 15, "fajr": "05:22", "sunrise": "10:57", "dhuhr": "12:08", "asr": "14:30", "maghrib": "17:02", "isha": "18:39"}, {"day": 16, "fajr": "05:24", "sunrise": "10:50", "dhuhr": "12:08", "asr": "14:28", "maghrib": "16:58", "isha": "18:38"}, {"day": 17, "fajr": "05:25", "sunrise": "10:43", "dhuhr": "12:08", "asr": "14:26", "maghrib": "16:54", "isha": "18:37"}, {"day": 18, "fajr": "05:26", "sunrise": "10:37", "dhuhr": "12:09", "asr": "14:24", "maghrib": "16:50", "isha": "18:36"}, {"day": 19, "fajr": "05:27", "sunrise": "10:31", "dhuhr": "12:09", "asr": "14:22", "maghrib": "16:45", "isha": "18:35"}, {"day": 20, "fajr": "05:28", "sunrise": "10:25", "dhuhr": "12:09", "asr": "14:20", "maghrib": "16:41", "isha": "18:34"}, {"day": 21, "fajr": "05:29", "sunrise": "10:19", "dhuhr": "12:10", "asr": "14:18", "maghrib": "16:37", "isha": "18:33"}, {"day": 22, "fajr": "05:30", "sunrise": "10:14", "dhuhr": "12:10", "asr": "14:16", "maghrib": "16:33", "isha": "18:32"}, {"day": 23, "fajr": "05:32", "sunrise": "10:09", "dhuhr": "12:10", "asr": "14:14", "maghrib": "16:28", "isha": "18:31"}, {"day": 24, "fajr": "05:33", "sunrise": "10:03", "dhuhr": "12:10", "asr": "14:12", "maghrib": "16:24", "isha": "18:30"}, {"day": 25, "fajr": "05:34", "sunrise": "09:58", "dhuhr": "12:11", "asr": "14:10", "maghrib": "16:20", "isha": "18:29"}, {"day": 26, "fajr": "05:35", "sunrise": "09:53", "dhuhr": "12:11", "asr": "14:08", "maghrib": "16:16", "isha": "18:28"}, {"day": 27, "fajr": "05:36", "sunrise": "09:48", "dhuhr": "12:11", "asr": "14:06", "maghrib": "16:11", "isha": "18:27"}, {"day": 28, "fajr": "05:37", "sunrise": "09:43", "dhuhr": "12:11", "asr": "14:04", "maghrib": "16:07", "isha": "18:26"}, {"day": 29, "fajr": "05:39", "sunrise": "09:38", "dhuhr": "12:11", "asr": "14:02", "maghrib": "16:03", "isha": "18:25"}, {"day": 30, "fajr": "05:40", "sunrise": "09:33", "dhuhr": "12:12", "asr": "14:00", "maghrib": "15:59", "isha": "18:24"}, {"day": 31, "fajr": "05:41", "sunrise": "09:28", "dhuhr": "12:12", "asr": "13:58", "maghrib": "15:54", "isha": "18:23"}], "2027-02": [{"day": 1, "fajr": "05:42", "sunrise": "09:23", "dhuhr": "12:12", "asr": "13:56", "maghrib": "15:50", "isha": "18:22"}, {"day": 2, "fajr": "05:43", "sunrise": "09:19", "dhuhr": "12:12", "asr": "13:54", "maghrib": "15:46", "isha": "18:22"}, {"day": 3, "fajr": "05:44", "sunrise": "09:14", "dhuhr": "12:12", "asr": "13:52", "maghrib": "15:42", "isha": "18:21"}, {"day": 4, "fajr": "05:45", "sunrise": "09:09", "dhuhr": "12:12", "asr": "13:50", "maghrib": "15:38", "isha": "18:20"}, {"day": 5, "fajr": "05:47", "sunrise": "09:05", "dhuhr": "12:12", "asr": "13:48", "maghrib": "15:33", "isha": "18:19"}, {"day": 6, "fajr": "05:48", "sunrise": "09:00", "dhuhr": "12:12", "asr": "13:46", "maghrib": "15:29", "isha": "18:18"}, {"day": 7, "fajr": "05:49", "sunrise": "08:55", "dhuhr": "12:13", "asr": "13:44", "maghrib": "15:25", "isha": "18:17"}, {"day": 8, "fajr": "05:46", "sunrise": "08:51", "dhuhr": "12:13", "asr": "13:46", "maghrib": "15:30", "isha": "18:20"}, {"day": 9, "fajr": "05:43", "sunrise": "08:46", "dhuhr": "12:13", "asr": "13:48", "maghrib": "15:34", "isha": "18:23"}, {"day": 10, "fajr": "05:39", "sunrise": "08:42", "dhuhr": "12:13", "asr": "13:51", "maghrib": "15:39", "isha": "18:27"}, {"day": 11, "fajr": "05:36", "sunrise": "08:37", "dhuhr": "12:13", "asr": "13:53", "maghrib": "15:43", "isha": "18:30"}, {"day": 12, "fajr": "05:32", "sunrise": "08:32", "dhuhr": "12:13", "asr": "13:55", "maghrib": "15:48", "isha": "18:34"}, {"day": 13, "fajr": "05:29", "sunrise": "08:28", "dhuhr": "12:13", "asr": "13:57", "maghrib": "15:52", "isha": "18:37"}, {"day": 14, "fajr": "05:25", "sunrise": "08:23", "dhuhr": "12:13", "asr": "14:00", "maghrib": "15:57", "isha": "18:41"}, {"day": 15, "fajr": "05:22", "sunrise": "08:19", "dhuhr": "12:13", "asr": "14:02", "maghrib": "16:01", "isha": "18:44"}, {"day": 16, "fajr": "05:18", "sunrise": "08:14", "dhuhr": "12:13", "asr": "14:04", "maghrib": "16:06", "isha": "18:48"}, {"day": 17, "fajr": "05:15", "sunrise": "08:10", "dhuhr": "12:12", "asr": "14:06", "maghrib": "16:10", "isha": "18:51"}, {"day": 18, "fajr": "05:11", "sunrise": "08:05", "dhuhr": "12:12", "asr": "14:08", "maghrib": "16:14", "isha": "18:55"}, {"day": 19, "fajr": "05:07", "sunrise": "08:01", "dhuhr": "12:12", "asr": "14:10", "maghrib": "16:19", "isha": "18:58"}, {"day": 20, "fajr": "05:03", "sunrise": "07:57", "dhuhr": "12:12", "asr": "14:12", "maghrib": "16:23", "isha": "19:02"}, {"day": 21, "fajr": "04:59", "sunrise": "07:52", "dhuhr": "12:12", "asr": "14:15", "maghrib": "16:27", "isha": "19:06"}, {"day": 22, "fajr": "04:55", "sunrise": "07:48", "dhuhr": "12:12", "asr": "14:17", "maghrib": "16:31", "isha": "19:10"}, {"day": 23, "fajr": "04:51", "sunrise": "07:43", "dhuhr": "12:12", "asr": "14:19", "maghrib": "16:35", "isha": "19:13"}, {"day": 24, "fajr": "04:47", "sunrise": "07:39", "dhuhr": "12:12", "asr": "14:21", "maghrib": "16:40", "isha": "19:17"}, {"day": 25, "fajr": "04:43", "sunrise": "07:34", "dhuhr": "12:11", "asr": "14:23", "maghrib": "16:44", "isha": "19:21"}, {"day": 26, "fajr": "04:39", "sunrise": "07:30", "dhuhr": "12:11", "asr": "14:25", "maghrib": "16:48", "isha": "19:25"}, {"day": 27, "fajr": "04:35", "sunrise": "07:26", "dhuhr": "12:11", "asr": "14:26", "maghrib": "16:52", "isha": "19:29"}, {"day": 28, "fajr": "04:30", "sunrise": "07:21", "dhuhr": "12:11", "asr": "14:28", "maghrib": "16:56", "isha": "19:33"}], "2027-03": [{"day": 1, "fajr": "04:26", "sunrise": "07:17", "dhuhr": "12:11", "asr": "14:30", "maghrib": "17:00", "isha": "19:37"}, {"day": 2, "fajr": "04:21", "sunrise": "07:12", "dhuhr": "12:11", "asr": "14:32", "maghrib": "17:04", "isha": "19:41"}, {"day": 3, "fajr": "04:17", "sunrise": "07:08", "dhuhr": "12:10", "asr": "14:34", "maghrib": "17:08", "isha": "19:45"}, {"day": 4, "fajr": "04:12", "sunrise": "07:04", "dhuhr": "12:10", "asr": "14:36", "maghrib": "17:12", "isha": "19:49"}, {"day": 5, "fajr": "04:07", "sunrise": "06:59", "dhuhr": "12:10", "asr": "14:38", "maghrib": "17:16", "isha": "19:53"}, {"day": 6, "fajr": "04:03", "sunrise": "06:55", "dhuhr": "12:10", "asr": "14:40", "maghrib": "17:20", "isha": "19:57"}, {"day": 7, "fajr": "03:58", "sunrise": "06:50", "dhuhr": "12:09", "asr": "14:42", "maghrib": "17:24", "isha": "20:02"}, {"day": 8, "fajr": "03:53", "sunrise": "06:46", "dhuhr": "12:09", "asr": "14:43", "maghrib": "17:27", "isha": "20:06"}, {"day": 9, "fajr": "03:48", "sunrise": "06:42", "dhuhr": "12:09", "asr": "14:45", "maghrib": "17:31", "isha": "20:10"}, {"day": 10, "fajr": "03:43", "sunrise": "06:37", "dhuhr": "12:09", "asr": "14:47", "maghrib": "17:35", "isha": "20:15"}, {"day": 11, "fajr": "03:38", "sunrise": "06:33", "dhuhr": "12:08", "asr": "14:49", "maghrib": "17:39", "isha": "20:20"}, {"day": 12, "fajr": "03:32", "sunrise": "06:28", "dhuhr": "12:08", "asr": "14:51", "maghrib": "17:43", "isha": "20:24"}, {"day": 13, "fajr": "03:27", "sunrise": "06:24", "dhuhr": "12:08", "asr": "14:52", "maghrib": "17:47", "isha": "20:29"}, {"day": 14, "fajr": "03:22", "sunrise": "06:20", "dhuhr": "12:08", "asr": "14:54", "maghrib": "17:51", "isha": "20:34"}, {"day": 15, "fajr": "03:16", "sunrise": "06:15", "dhuhr": "12:07", "asr": "14:56", "maghrib": "17:55", "isha": "20:39"}, {"day": 16, "fajr": "03:10", "sunrise": "06:11", "dhuhr": "12:07", "asr": "14:58", "maghrib": "17:58", "isha": "20:44"}, {"day": 17, "fajr": "03:04", "sunrise": "06:06", "dhuhr": "12:07", "asr": "14:59", "maghrib": "18:02", "isha": "20:49"}, {"day": 18, "fajr": "03:02", "sunrise": "06:02", "dhuhr": "12:07", "asr": "15:01", "maghrib": "18:06", "isha": "20:54"}, {"day": 19, "fajr": "03:01", "sunrise": "05:58", "dhuhr": "12:06", "asr": "15:03", "maghrib": "18:10", "isha": "20:59"}, {"day": 20, "fajr": "03:01", "sunrise": "05:53", "dhuhr": "12:06", "asr": "15:05", "maghrib": "18:14", "isha": "21:01"}, {"day": 21, "fajr": "03:01", "sunrise": "05:49", "dhuhr": "12:11", "asr": "15:07", "maghrib": "18:17", "isha": "21:01"}, {"day": 22, "fajr": "03:00", "sunrise": "05:44", "dhuhr": "12:10", "asr": "15:08", "maghrib": "18:21", "isha": "21:00"}, {"day": 23, "fajr": "03:00", "sunrise": "05:40", "dhuhr": "12:10", "asr": "15:10", "maghrib": "18:25", "isha": "21:00"}, {"day": 24, "fajr": "03:00", "sunrise": "05:36", "dhuhr": "12:10", "asr": "15:12", "maghrib": "18:29", "isha": "21:00"}, {"day": 25, "fajr": "02:59", "sunrise": "05:31", "dhuhr": "12:09", "asr": "15:14", "maghrib": "18:33", "isha": "20:59"}, {"day": 26, "fajr": "02:59", "sunrise": "05:27", "dhuhr": "12:09", "asr": "15:15", "maghrib": "18:36", "isha": "20:59"}, {"day": 27, "fajr": "02:59", "sunrise": "05:22", "dhuhr": "12:09", "asr": "15:17", "maghrib": "18:40", "isha": "20:59"}, {"day": 28, "fajr": "03:59", "sunrise": "06:18", "dhuhr": "13:09", "asr": "16:19", "maghrib": "19:44", "isha": "21:59"}, {"day": 29, "fajr": "03:58", "sunrise": "06:14", "dhuhr": "13:08", "asr": "16:21", "maghrib": "19:48", "isha": "21:58"}, {"day": 30, "fajr": "03:58", "sunrise": "06:09", "dhuhr": "13:08", "asr": "16:22", "maghrib": "19:52", "isha": "21:58"}, {"day": 31, "fajr": "03:58", "sunrise": "06:05", "dhuhr": "13:08", "asr": "16:24", "maghrib": "19:56", "isha": "21:58"}]};
  const LOCAL_PRAYER_STORAGE_KEY = "harstad_prayer_times_local_v1";
  function getLocalPrayerEntry(dateObj) {
    if (!(dateObj instanceof Date) || Number.isNaN(dateObj.getTime())) return null;
    const y = dateObj.getFullYear();
    const m = dateObj.getMonth() + 1;
    const d = dateObj.getDate();
    const ym = String(y) + "-" + String(m).padStart(2, "0");
    const iso = ym + "-" + String(d).padStart(2, "0");
    let rows = LOCAL_PRAYER_TIMES_2027[ym];
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(LOCAL_PRAYER_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed[ym]) && parsed[ym].length > 0) rows = parsed[ym];
        }
      }
    } catch (_) {}
    if (!Array.isArray(rows)) return null;
    const found = rows.find((r) => Number(r && r.day) === d);
    if (!found) return null;
    return {
      date: iso,
      fajr: found.fajr,
      sunrise: found.sunrise,
      dhuhr: found.dhuhr,
      asr: found.asr,
      maghrib: found.maghrib,
      isha: found.isha
    };
  }

  function computeDay(year, month, day) {
    const _local = getLocalPrayerEntry(year);
    if (_local) return _local;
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

  if (window.TawkitEngine && typeof window.TawkitEngine.importMonthlyJson !== "function") {
    window.TawkitEngine.importMonthlyJson = function (jsonTextOrObj) {
      const parsed = typeof jsonTextOrObj === "string" ? JSON.parse(jsonTextOrObj) : jsonTextOrObj;
      if (!parsed || typeof parsed !== "object") throw new Error("Invalid JSON");
      let current = {};
      try { current = JSON.parse(localStorage.getItem(LOCAL_PRAYER_STORAGE_KEY) || "{}") || {}; } catch (_) {}
      const merged = Object.assign({}, current, parsed);
      localStorage.setItem(LOCAL_PRAYER_STORAGE_KEY, JSON.stringify(merged));
      return Object.keys(parsed);
    };
  }

})();
