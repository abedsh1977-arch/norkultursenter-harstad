# Firebase App Check Enforcement Guide — Nor Kultursenter (`norkultursenter.no`)

This guide complements `backend-templates/firestore.rules` and `backend-templates/storage.rules` without modifying the protected `js/firebase-sync.js` connector.

## 1. Register Web App in Firebase Console
1. Open **Firebase Console -> Build -> App Check -> Apps**.
2. Select the `norkultursenter.no` Web App and choose **reCAPTCHA Enterprise** (recommended) or **reCAPTCHA v3**.
3. Restrict the site key domains strictly to:
   - `norkultursenter.no`
   - `www.norkultursenter.no`

## 2. Monitor Before Enforcing (Zero Downtime)
1. Enable **Monitoring** for **Cloud Firestore** and **Cloud Storage** under **App Check -> APIs**.
2. Wait 48 hours and verify that legitimate traffic on `nks_public`, `nks_stats`, and `nks_fuel` shows verified tokens.
3. Click **Enforce** on Cloud Firestore and Cloud Storage to block automated bot writes against public counters (`nks_stats`) and community fuel stations (`nks_fuel`).

## 3. Repository Asset Cleanup Reminder
After uploading `v12.21`, delete the 2 retired image files from your GitHub `images/` folder if they still exist from `v12.15`:
- `images/astrolabe-metal-gold.webp`
- `images/badge-17mai-gold.webp`
