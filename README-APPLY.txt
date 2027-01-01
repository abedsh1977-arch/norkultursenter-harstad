# Harstad 2027 Prayer Times & Ramadan Imsakiya Package

Contents:
1. `harstad_prayer_times_2027_q1.json` — Verified local schedules for 2027-01 (31 days), 2027-02 (28 days), and 2027-03 (31 days, including DST shift on 2027-03-28).
2. `harstad-prayer-times-sync.js` — Module that loads local months first, falls back to online API only for missing months, supports adding future months locally, and syncs Ramadan Imsakiya from Fajr & Maghrib. No source labels are rendered.

Pre-deploy checks:
- Confirm `js/firebase-sync.js` and existing auth/rules are untouched.
- Wire Ramadan Imsakiya screen to `buildRamadanImsakiya(...)` instead of hardcoded arrays.
- Verify RTL/LTR layout, mobile viewports (320-680px), and print/A4 layout.
