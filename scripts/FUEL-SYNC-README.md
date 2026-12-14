# ربط ومزامنة أسعار الوقود في هارستاد (كل ساعتين مجاناً)

تمت إضافة سير عمل **GitHub Actions** يعمل تلقائياً **كل ساعتين** (`0 */2 * * *`) لتحديث مجموعة `nks_fuel` في **Firebase Firestore** للمحطات الست المعتمدة في هارستاد فقط، ولا يكتب في قاعدة البيانات إلا إذا تغيّر السعر فعلياً.

## خطوات التفعيل السريعة
1. ارفع الملفات الموجودة في هذه الحزمة إلى مستودعك مع الحفاظ على مساراتها:
   - `.github/workflows/sync-fuel-prices.yml`
   - `scripts/sync-fuel-prices.mjs`
   - `scripts/fuel-feed.json`
2. في GitHub افتح **Settings → Secrets and variables → Actions** وأضف الأسرار التالية:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_WEB_API_KEY`
   - `FUEL_ADMIN_EMAIL` (حساب مسؤول يملك صلاحية `admin` أو `superAdmin` في Firestore Rules)
   - `FUEL_ADMIN_PASSWORD`
   - `FUEL_FEED_URL` *(اختياري)*: رابط JSON خارجي يعيد مصفوفة محطات `{ id, diesel, petrol95 }`؛ وإذا تُرك فارغاً فسيقرأ السكربت ملف `scripts/fuel-feed.json`.
3. لتغيير الجدولة إلى **كل ساعة** بدلاً من كل ساعتين، عدّل السطر في `.github/workflows/sync-fuel-prices.yml` إلى:
   `cron: '0 * * * *'`
4. لاختبار التشغيل دون كتابة في قاعدة البيانات، شغّل Workflow يدوياً من تبويب **Actions** مع `dry_run: true`.
