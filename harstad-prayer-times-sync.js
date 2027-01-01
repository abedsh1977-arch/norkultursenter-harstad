/**
 * Harstad 2027 Prayer Times & Ramadan Imsakiya Sync Module (Source-free)
 * - Uses local data for months with verified schedules (2027-01, 2027-02, 2027-03).
 * - Supports adding future months locally via localStorage / mergeLocalPrayerTimes.
 * - Falls back to online calculation API only when a month is missing locally.
 * - Derives Ramadan Imsakiya directly from Fajr & Maghrib.
 */
import LOCAL_PRAYER_TIMES_2027 from "./harstad_prayer_times_2027_q1.json" with { type: "json" };

const STORAGE_KEY = "harstad_prayer_times_local_v1";

function pad2(n) {
  return String(n).padStart(2, "0");
}

function addMinutes(hhmm, deltaMinutes = 0) {
  const [h, m] = hhmm.split(":").map(Number);
  const total = (h * 60 + m + deltaMinutes + 1440) % 1440;
  return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;
}

function normalizeRow(ym, row) {
  const dayNum = Number(row.day);
  return {
    date: `${ym}-${pad2(dayNum)}`,
    day: dayNum,
    fajr: row.fajr,
    sunrise: row.sunrise,
    dhuhr: row.dhuhr,
    asr: row.asr,
    maghrib: row.maghrib,
    isha: row.isha,
  };
}

export function loadLocalPrayerStore() {
  const store = { ...LOCAL_PRAYER_TIMES_2027 };
  try {
    if (typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        for (const [ym, rows] of Object.entries(parsed)) {
          if (Array.isArray(rows) && rows.length > 0) {
            store[ym] = rows;
          }
        }
      }
    }
  } catch (_) {}
  return store;
}

export function saveLocalMonthPrayerTimes(ym, rows) {
  const store = loadLocalPrayerStore();
  store[ym] = rows;
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    }
  } catch (_) {}
  return store;
}

export async function fetchOnlinePrayerTimes(year, month, options = {}) {
  const {
    latitude = 68.798,
    longitude = 16.5416,
    method = 3,
    timezone = "Europe/Oslo",
  } = options;

  const url =
    `https://api.aladhan.com/v1/calendar/${year}/${month}` +
    `?latitude=${latitude}&longitude=${longitude}&method=${method}&timezonestring=${encodeURIComponent(timezone)}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Online prayer times request failed: ${res.status}`);
  }
  const json = await res.json();
  const list = Array.isArray(json?.data) ? json.data : [];
  const clean = (v) => String(v || "").slice(0, 5);

  return list.map((entry, idx) => ({
    day: idx + 1,
    fajr: clean(entry.timings?.Fajr),
    sunrise: clean(entry.timings?.Sunrise),
    dhuhr: clean(entry.timings?.Dhuhr),
    asr: clean(entry.timings?.Asr),
    maghrib: clean(entry.timings?.Maghrib),
    isha: clean(entry.timings?.Isha),
  }));
}

export async function getMonthPrayerTimes(year, month, options = {}) {
  const ym = `${year}-${pad2(month)}`;
  const store = loadLocalPrayerStore();
  const localRows = store[ym];

  if (Array.isArray(localRows) && localRows.length > 0) {
    return {
      year,
      month,
      ym,
      mode: "local",
      days: localRows.map((r) => normalizeRow(ym, r)),
    };
  }

  const onlineRows = await fetchOnlinePrayerTimes(year, month, options);
  return {
    year,
    month,
    ym,
    mode: "online_fallback",
    days: onlineRows.map((r) => normalizeRow(ym, r)),
  };
}

export async function getDayPrayerTimes(dateStr, options = {}) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const monthData = await getMonthPrayerTimes(y, m, options);
  return monthData.days.find((item) => item.day === d) || null;
}

export async function buildRamadanImsakiya(startDateStr, daysCount = 30, options = {}) {
  const { imsakOffsetMinutes = 0, iftarOffsetMinutes = 0 } = options;
  const start = new Date(`${startDateStr}T00:00:00Z`);
  const rows = [];

  for (let i = 0; i < daysCount; i++) {
    const iso = new Date(start.getTime() + i * 86400000).toISOString().slice(0, 10);
    const p = await getDayPrayerTimes(iso, options);
    if (p) {
      rows.push({
        ramadanDay: i + 1,
        date: iso,
        imsak: addMinutes(p.fajr, imsakOffsetMinutes),
        fajr: p.fajr,
        sunrise: p.sunrise,
        dhuhr: p.dhuhr,
        asr: p.asr,
        maghrib: addMinutes(p.maghrib, iftarOffsetMinutes),
        isha: p.isha,
        mode: "synced",
      });
    }
  }
  return rows;
}
