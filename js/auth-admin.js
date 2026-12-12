/* ==========================================================================
   NOR KULTURSENTER HARSTAD — AUTH, DATA STORE, UTILS & 7-LANGUAGE ADMIN (v10)
   - Bulletproof #admin-lock-btn + Ctrl+Shift+A (Admin / acct1977)
   - 7-Language Admin Interface + Auto-Translate across nb, en, ar, ur, so, tr, ku
   - News/Activities Create & Edit, Multiple Inline Photos, PDF, Top-Left Watermark
   - News Ticker with Start/End Duration & 7-Language Auto-Sync
   - Quran School & Knight of the Month ("فارس الشهر") Manager
   - Photo (6 Categories) & Video Gallery Manager
   - Members Registry: Search, Excel/CSV Import/Export, Print, Under-15 Report
   - Bulk SMS by Group (+47 Normalization + Gateway Ready)
   - Board of Directors (with Qualifications/Bio), Donations (Vipps/Bank/QR), Constants
   ========================================================================== */
(function () {
  const LANGS = ["nb", "en", "ar", "ur", "so", "tr", "ku"];
  const STORAGE_KEY = "nks_harstad_v10_store";
  const ADMIN_SESSION_KEY = "nks_admin_logged_in";

  const ADMIN_I18N = {"nb": {"wrongCreds": "Feil brukernavn eller passord. Bruk Admin / acct1977.", "autoTransBtn": "🌐 Oversett automatisk til alle 7 språk", "translating": "Oversetter til alle 7 språk...", "transDone": "Oversatt og fylt ut for alle 7 språk! Du kan justere tekstene før lagring.", "savedOk": "Lagret og oppdatert på nettstedet!", "confirmDel": "Er du sikker på at du vil slette dette elementet?", "addNewsHead": "Legg til / Rediger nyhet eller aktivitet", "publishedNewsHead": "Publiserte nyheter & aktiviteter (klikk Rediger for å endre tekst/bilder)", "lblTitle": "Tittel", "lblExcerpt": "Kort sammendrag", "lblBody": "Fulltekst (bruk [IMG1], [IMG2] for å plassere bilder midt i teksten)", "lblCat": "Kategori", "lblDate": "Dato", "lblCoverImg": "Hovedbilde (vannmerke legges automatisk øverst til venstre)", "lblInlineImgs": "Bilder inne i teksten (slik som iHarstad)", "btnAddInline": "+ Legg til bilde i teksten", "lblPdf": "PDF-vedlegg (valgfritt – kan åpnes og lastes ned)", "btnPublish": "Publiser / Lagre nyhet", "btnNewItem": "+ Nytt innlegg", "tickerHead": "Administrer nyhetsstripe (varighet & alle 7 språk)", "lblTickerText": "Kunngjøringstekst", "lblStartDate": "Vis fra dato", "lblEndDate": "Vis til dato", "lblActive": "Aktiv", "knightHead": "Månedens Ridder (Fares al-Shahr) – Koranskolen", "lblStudentName": "Barnets navn", "lblMonth": "Måned / År", "lblPhoto": "Bilde (last opp)", "lblEncouragement": "Oppmuntrende tekst", "btnArchiveKnight": "Lagre & flytt forrige til arkiv", "quranInfoHead": "Beskrivelse & timeplan – Koranskolen", "lblSchedule": "Tidspunkt & sted", "galleryPhotoHead": "Legg til bilde i bildealbum (6 kategorier + vannmerke)", "galleryVideoHead": "Legg til video i videogalleri (YouTube / MP4)", "lblCaption": "Bildetekst / Tittel", "lblVideoUrl": "YouTube-lenke eller MP4-URL", "btnAddPhoto": "+ Last opp bilde", "btnAddVideo": "+ Legg til video", "membersHead": "Medlemsregister – Søk, import, eksport & 15-årsrapport", "btnAddMember": "+ Legg til medlem", "colName": "Navn", "colFnr": "Fødselsnr.", "colAge": "Alder nå / ved reg.", "colPhone": "Telefon", "colAddress": "Adresse", "colGroup": "Gruppe", "colStatus": "Status", "colActions": "Handlinger", "statusActive": "Aktiv", "statusWithdrawn": "Utmeldt", "needs15Confirm": "Trenger 15-års bekreftelse", "confirmed15": "Bekreftet", "markConfirmed": "Bekreft 15+", "importDone": "Importerte medlemmer:", "smsHead": "Utsending av gruppe-SMS til medlemmer & komiteer", "lblTargetGroup": "Velg mottakergruppe", "lblSmsMsg": "SMS-melding", "lblRecipients": "Gyldige telefonnumre (+47):", "btnExportSms": "Eksporter SMS-liste (CSV)", "btnSendSms": "Send via SMS-gateway", "smsGatewayNote": "Når SMS-kreditt kjøpes (f.eks. Sveve, Link Mobility eller Twilio), legg inn API-URL i Konstanter for direkte utsending.", "smsReadyMsg": "Klar for utsending til valgt gruppe! CSV/API-data generert.", "boardMgrHead": "Administrer styremedlemmer (med kvalifikasjoner & erfaring)", "lblRole": "Rolle / Verv", "lblBio": "Kvalifikasjoner og erfaring", "btnAddBoard": "+ Lagre styremedlem", "donateMgrHead": "Donasjoner – Vipps, bankkonto & QR-kode", "lblVippsNum": "Vipps-nummer", "lblBankAcc": "Bankkontonummer", "lblVippsQr": "Vipps QR-kode (bilde)", "constantsHead": "Nettstedets konstanter, kategorier, Tawkit & BankID", "lblNewCat": "Ny nyhetskategori (navn)", "btnAddCat": "+ Legg til kategori", "lblCarouselSec": "Bildegalleri-intervall (sekunder)", "lblTawkitImport": "Importer Tawkit bønnetider (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Lagre alle innstillinger"}, "en": {"wrongCreds": "Invalid username or password. Use Admin / acct1977.", "autoTransBtn": "🌐 Auto-translate to all 7 languages", "translating": "Translating to all 7 languages...", "transDone": "Translated across all 7 languages! You may fine-tune before saving.", "savedOk": "Saved and updated live on the website!", "confirmDel": "Are you sure you want to delete this item?", "addNewsHead": "Add / Edit News or Activity", "publishedNewsHead": "Published News & Activities (click Edit to update text/images)", "lblTitle": "Title", "lblExcerpt": "Short Summary", "lblBody": "Full Article Text (use [IMG1], [IMG2] to place photos inline between paragraphs)", "lblCat": "Category", "lblDate": "Date", "lblCoverImg": "Main Image (top-left NKS watermark applied automatically)", "lblInlineImgs": "Inline Images Inside Text (editorial layout)", "btnAddInline": "+ Add Inline Image", "lblPdf": "PDF Attachment (optional – viewable & downloadable)", "btnPublish": "Publish / Save Article", "btnNewItem": "+ New Post", "tickerHead": "Manage News Ticker (Duration & All 7 Languages)", "lblTickerText": "Announcement Text", "lblStartDate": "Display From Date", "lblEndDate": "Display Until Date", "lblActive": "Active", "knightHead": "Knight of the Month – Quran School", "lblStudentName": "Child's Name", "lblMonth": "Month / Year", "lblPhoto": "Photo (upload)", "lblEncouragement": "Encouraging Message", "btnArchiveKnight": "Save & Archive Previous", "quranInfoHead": "Quran School Description & Schedule", "lblSchedule": "Time & Location", "galleryPhotoHead": "Add Photo to Album (6 Categories + Watermark)", "galleryVideoHead": "Add Video to Gallery (YouTube / MP4)", "lblCaption": "Caption / Title", "lblVideoUrl": "YouTube Link or MP4 URL", "btnAddPhoto": "+ Upload Photo", "btnAddVideo": "+ Add Video", "membersHead": "Members Registry – Search, Import, Export & Under-15 Report", "btnAddMember": "+ Add Member", "colName": "Name", "colFnr": "National ID", "colAge": "Age Now / At Reg.", "colPhone": "Phone", "colAddress": "Address", "colGroup": "Group", "colStatus": "Status", "colActions": "Actions", "statusActive": "Active", "statusWithdrawn": "Withdrawn", "needs15Confirm": "Needs Age-15 Confirmation", "confirmed15": "Confirmed", "markConfirmed": "Confirm 15+", "importDone": "Imported members:", "smsHead": "Bulk SMS Dispatch to Members & Committees", "lblTargetGroup": "Select Recipient Group", "lblSmsMsg": "SMS Message", "lblRecipients": "Valid Phone Numbers (+47):", "btnExportSms": "Export SMS Batch (CSV)", "btnSendSms": "Send via SMS Gateway", "smsGatewayNote": "Once SMS credits are purchased (e.g. Sveve, Link Mobility, Twilio), configure the API URL in Constants for direct sending.", "smsReadyMsg": "Ready for dispatch to selected group! Batch prepared.", "boardMgrHead": "Manage Board Members (with Qualifications & Experience)", "lblRole": "Role / Position", "lblBio": "Qualifications & Experience", "btnAddBoard": "+ Save Board Member", "donateMgrHead": "Donations – Vipps, Bank Account & QR Code", "lblVippsNum": "Vipps Number", "lblBankAcc": "Bank Account Number", "lblVippsQr": "Vipps QR Code (image)", "constantsHead": "Site Constants, Categories, Tawkit & BankID", "lblNewCat": "New News Category (name)", "btnAddCat": "+ Add Category", "lblCarouselSec": "Hero Carousel Interval (seconds)", "lblTawkitImport": "Import Tawkit Prayer Times (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Save All Settings"}, "ar": {"wrongCreds": "اسم المستخدم أو كلمة المرور غير صحيحة. استخدم Admin و acct1977.", "autoTransBtn": "🌐 ترجمة تلقائية لجميع اللغات السبع", "translating": "جارٍ الترجمة إلى جميع اللغات السبع...", "transDone": "تمت الترجمة وتعبئة جميع اللغات السبع! يمكنك مراجعتها قبل الحفظ.", "savedOk": "تم الحفظ وتحديث الموقع بنجاح!", "confirmDel": "هل أنت متأكد من حذف هذا العنصر؟", "addNewsHead": "إضافة / تعديل خبر أو نشاط", "publishedNewsHead": "الأخبار والأنشطة المنشورة (اضغط تعديل لتغيير النص أو الصور)", "lblTitle": "عنوان الخبر أو النشاط", "lblExcerpt": "ملخص قصير", "lblBody": "نص الخبر الكامل (استخدم [IMG1] و [IMG2] لوضع صور بين فقرات النص)", "lblCat": "التصنيف", "lblDate": "التاريخ", "lblCoverImg": "الصورة الرئيسية (يُضاف الشعار المائي الصغير أعلى اليسار تلقائياً)", "lblInlineImgs": "صور إضافية بين النص (بأسلوب صحيفة iHarstad)", "btnAddInline": "+ إضافة صورة بين النص", "lblPdf": "مرفق PDF (اختياري – قابل للفتح والتنزيل)", "btnPublish": "نشر / حفظ التعديلات", "btnNewItem": "+ إضافة خبر جديد", "tickerHead": "إدارة شريط الأخبار المتحرك (تحديد فترة العرض واللغات السبع)", "lblTickerText": "نص الإعلان في الشريط", "lblStartDate": "عرض من تاريخ", "lblEndDate": "عرض حتى تاريخ", "lblActive": "مفعّل", "knightHead": "ركن «فارس الشهر» – مدرسة القرآن الكريم", "lblStudentName": "اسم الطفل", "lblMonth": "الشهر / السنة", "lblPhoto": "صورة الطفل", "lblEncouragement": "الكلمة التشجيعية للطفل", "btnArchiveKnight": "حفظ ونقل الفارس السابق للأرشيف", "quranInfoHead": "نبذة ومواعيد مدرسة القرآن الكريم", "lblSchedule": "الأوقات والمكان", "galleryPhotoHead": "إضافة صورة لألبوم الصور (6 تصنيفات + وسم مائي)", "galleryVideoHead": "إضافة فيديو لمعرض الفيديوهات (YouTube / MP4)", "lblCaption": "وصف / عنوان", "lblVideoUrl": "رابط يوتيوب أو فيديو MP4", "btnAddPhoto": "+ رفع صورة للألبوم", "btnAddVideo": "+ إضافة فيديو", "membersHead": "إدارة الأعضاء – البحث، استيراد Excel، الطباعة وتقرير ما قبل 15 سنة", "btnAddMember": "+ إضافة عضو يدوياً", "colName": "الاسم", "colFnr": "الرقم الوطني", "colAge": "العمر الآن / عند التسجيل", "colPhone": "الهاتف", "colAddress": "العنوان", "colGroup": "المجموعة", "colStatus": "الحالة", "colActions": "إجراءات", "statusActive": "فعّال", "statusWithdrawn": "منسحب", "needs15Confirm": "يحتاج طلب تأكيد (سُجّل قبل 15)", "confirmed15": "مؤكّد", "markConfirmed": "تأكيد العضوية", "importDone": "عدد الأعضاء المستوردين:", "smsHead": "إرسال رسائل نصية جماعية (SMS) للأعضاء واللجان ومجلس الإدارة", "lblTargetGroup": "اختر المجموعة المستهدفة", "lblSmsMsg": "نص الرسالة النصية", "lblRecipients": "أرقام الهواتف الصحيحة (+47):", "btnExportSms": "تصدير أرقام الدفعة (CSV)", "btnSendSms": "إرسال عبر بوابة الرسائل", "smsGatewayNote": "عند شراء رصيد رسائل من شركة اتصالات (مثل Sveve أو Link Mobility أو Twilio)، أدخل رابط البوابة في صفحة الثوابت للإرسال المباشر.", "smsReadyMsg": "تم تجهيز أرقام المجموعة بصيغة صحيحة وجاهزة للإرسال!", "boardMgrHead": "إدارة أعضاء مجلس الإدارة (البيانات، التواصل، المؤهلات والخبرات)", "lblRole": "المنصب / الصفة", "lblBio": "نبذة عن المؤهلات والخبرات", "btnAddBoard": "+ حفظ عضو المجلس", "donateMgrHead": "بيانات التبرع – Vipps، الحساب البنكي ورمز QR", "lblVippsNum": "رقم Vipps", "lblBankAcc": "رقم الحساب البنكي", "lblVippsQr": "صورة رمز Vipps (QR)", "constantsHead": "صفحة ثوابت الموقع والتصنيفات ومواقيت Tawkit و BankID", "lblNewCat": "إضافة تصنيف جديد للأخبار", "btnAddCat": "+ إضافة تصنيف", "lblCarouselSec": "مدة انتقال المعرض الرئيسي (ثانية)", "lblTawkitImport": "استيراد جدول Tawkit (CSV/JSON)", "lblBankIdIssuer": "رابط مزوّد BankID OIDC", "lblBankIdClient": "معرّف تطبيق BankID Client ID", "lblSmsApi": "رابط بوابة الرسائل SMS Gateway API", "btnSaveSettings": "حفظ كافة الثوابت والإعدادات"}, "ur": {"wrongCreds": "غلط صارف نام یا پاس ورڈ۔ Admin / acct1977 استعمال کریں۔", "autoTransBtn": "🌐 تمام 7 زبانوں میں خودکار ترجمہ کریں", "translating": "تمام 7 زبانوں میں ترجمہ ہو رہا ہے...", "transDone": "تمام 7 زبانوں میں ترجمہ مکمل ہو گیا!", "savedOk": "تبدیلیاں محفوظ ہو گئیں!", "confirmDel": "کیا آپ واقعی یہ آئٹم حذف کرنا چاہتے ہیں؟", "addNewsHead": "خبر یا سرگرمی شامل / ترمیم کریں", "publishedNewsHead": "شائع شدہ خبریں اور سرگرمیاں", "lblTitle": "عنوان", "lblExcerpt": "مختصر خلاصہ", "lblBody": "مکمل متن (تصاویر کے لیے [IMG1]، [IMG2] استعمال کریں)", "lblCat": "زمرہ", "lblDate": "تاریخ", "lblCoverImg": "مرکزی تصویر (اوپر بائیں واٹر مارک خودکار شامل ہوگا)", "lblInlineImgs": "متن کے درمیان اضافی تصاویر", "btnAddInline": "+ متن میں تصویر شامل کریں", "lblPdf": "PDF فائل (اختیاری)", "btnPublish": "محفوظ / شائع کریں", "btnNewItem": "+ نئی پوسٹ", "tickerHead": "نیوز ٹکر (مدت اور تمام 7 زبانیں)", "lblTickerText": "اعلان کا متن", "lblStartDate": "شروع کی تاریخ", "lblEndDate": "اختتام کی تاریخ", "lblActive": "فعال", "knightHead": "مہینے کا ستارہ – قرآن اسکول", "lblStudentName": "بچے کا نام", "lblMonth": "مہینہ / سال", "lblPhoto": "تصویر", "lblEncouragement": "حوصلہ افزا پیغام", "btnArchiveKnight": "محفوظ کریں اور گزشتہ کو آرکائیو کریں", "quranInfoHead": "قرآن اسکول کی تفصیل اور اوقات", "lblSchedule": "اوقات اور مقام", "galleryPhotoHead": "فوٹو البم میں تصویر شامل کریں (6 زمرے)", "galleryVideoHead": "ویڈیو گیلری میں ویڈیو شامل کریں", "lblCaption": "تفصیل / عنوان", "lblVideoUrl": "YouTube یا MP4 لنک", "btnAddPhoto": "+ تصویر اپ لوڈ کریں", "btnAddVideo": "+ ویڈیو شامل کریں", "membersHead": "ارکان رجسٹر – تلاش، امپورٹ، پرنٹ اور 15 سال رپورٹ", "btnAddMember": "+ رکن شامل کریں", "colName": "نام", "colFnr": "شناختی نمبر", "colAge": "عمر (موجودہ / رجسٹریشن)", "colPhone": "فون", "colAddress": "پتہ", "colGroup": "گروپ", "colStatus": "حیثیت", "colActions": "عمل", "statusActive": "فعال", "statusWithdrawn": "دستبردار", "needs15Confirm": "15 سال تصدیق درکار", "confirmed15": "تصدیق شدہ", "markConfirmed": "تصدیق کریں", "importDone": "امپورٹ شدہ ارکان:", "smsHead": "ارکان اور کمیٹیوں کو گروپ ایس ایم ایس", "lblTargetGroup": "گروپ منتخب کریں", "lblSmsMsg": "ایس ایم ایس پیغام", "lblRecipients": "درست فون نمبرز (+47):", "btnExportSms": "CSV ایکسپورٹ کریں", "btnSendSms": "SMS گیٹ وے سے بھیجیں", "smsGatewayNote": "کریڈٹ خریدنے کے بعد SMS API URL ترتیبات میں شامل کریں۔", "smsReadyMsg": "گروپ ایس ایم ایس فہرست تیار ہے!", "boardMgrHead": "بورڈ ارکان (قابلیت، تجربہ اور رابطہ)", "lblRole": "عہدہ", "lblBio": "قابلیت اور تجربہ", "btnAddBoard": "+ بورڈ رکن محفوظ کریں", "donateMgrHead": "عطیات – Vipps، بینک اکاؤنٹ اور QR کوڈ", "lblVippsNum": "Vipps نمبر", "lblBankAcc": "بینک اکاؤنٹ نمبر", "lblVippsQr": "Vipps QR تصویر", "constantsHead": "سائٹ ترتیبات، زمرے، Tawkit اور BankID", "lblNewCat": "نیا زمرہ", "btnAddCat": "+ زمرہ شامل کریں", "lblCarouselSec": "سلائیڈر کا وقفہ (سیکنڈ)", "lblTawkitImport": "Tawkit فائل امپورٹ (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "تمام ترتیبات محفوظ کریں"}, "so": {"wrongCreds": "Magaca ama furaha sirta ahi ma saxna (Admin / acct1977).", "autoTransBtn": "🌐 Si toos ah ugu turjun 7-da luqadood", "translating": "Waa la turjumayaa...", "transDone": "Waxaa loo turjumay dhammaan 7-da luqadood!", "savedOk": "Waa la kaydiyay oo bogga waa la cusboonaysiiyay!", "confirmDel": "Ma hubtaa inaad tirtirto?", "addNewsHead": "Ku dar / Wax ka beddel War ama Hawl", "publishedNewsHead": "Wararka & Hawlaha la daabacay", "lblTitle": "Cinwaanka", "lblExcerpt": "Soo koobid", "lblBody": "Qoraalka buuxa (isticmaal [IMG1], [IMG2] sawirrada dhexda)", "lblCat": "Qaybta", "lblDate": "Taariikhda", "lblCoverImg": "Sawirka koowaad (calaamadda NKS waa la saaraa)", "lblInlineImgs": "Sawirro dheeraad ah oo qoraalka dhexdiisa ah", "btnAddInline": "+ Ku dar sawir dhexda ah", "lblPdf": "Faylka PDF (ikhtiyaari)", "btnPublish": "Daabac / Kaydi", "btnNewItem": "+ War cusub", "tickerHead": "Maamul Xariijinta Wararka (Muddada & 7-da luqadood)", "lblTickerText": "Qoraalka ogeysiiska", "lblStartDate": "Laga bilaabo", "lblEndDate": "Ilaa taariikhda", "lblActive": "Shaqaynaya", "knightHead": "Geesiga Bisha – Dugsiga Quraanka", "lblStudentName": "Magaca ilmaha", "lblMonth": "Bisha / Sannadka", "lblPhoto": "Sawirka", "lblEncouragement": "Fariinta dhiirrigelinta", "btnArchiveKnight": "Kaydi & keydi kii hore", "quranInfoHead": "Faahfaahinta & Jadwalka Dugsiga Quraanka", "lblSchedule": "Waqtiga & Goobta", "galleryPhotoHead": "Ku dar sawir (6 qaybood + calaamad)", "galleryVideoHead": "Ku dar muuqaal (YouTube / MP4)", "lblCaption": "Sharaxaad / Cinwaan", "lblVideoUrl": "Linkiga YouTube ama MP4", "btnAddPhoto": "+ Soo geli sawir", "btnAddVideo": "+ Ku dar muuqaal", "membersHead": "Diiwaanka Xubnaha – Raadin, Excel & Warbixinta 15 sano", "btnAddMember": "+ Ku dar xubin", "colName": "Magaca", "colFnr": "Aqoonsiga", "colAge": "Da'da", "colPhone": "Telefoonka", "colAddress": "Ciwaanka", "colGroup": "Kooxda", "colStatus": "Xaaladda", "colActions": "Ficillo", "statusActive": "Firfircoon", "statusWithdrawn": "Ka baxay", "needs15Confirm": "U baahan xaqiijin 15+", "confirmed15": "La xaqiijiyay", "markConfirmed": "Xaqiiji", "importDone": "Xubnaha la soo geliyay:", "smsHead": "Diridda Fariin-wadareedka SMS", "lblTargetGroup": "Dooro kooxda", "lblSmsMsg": "Fariinta SMS", "lblRecipients": "Lambarrada saxda ah (+47):", "btnExportSms": "Dhoofi liiska SMS (CSV)", "btnSendSms": "Dir SMS", "smsGatewayNote": "Ku dar API URL ee SMS marka aad iibsato dhibcaha SMS.", "smsReadyMsg": "Liiska SMS waa diyaar!", "boardMgrHead": "Guddiga Maamulka (Aqoon & Khibrad)", "lblRole": "Xilka", "lblBio": "Aqoonta & Khibradda", "btnAddBoard": "+ Kaydi xubinta guddiga", "donateMgrHead": "Tabaruca – Vipps, Bangiga & QR", "lblVippsNum": "Lambarka Vipps", "lblBankAcc": "Koontada Bangiga", "lblVippsQr": "Sawirka QR Vipps", "constantsHead": "Goobta, Qaybaha, Tawkit & BankID", "lblNewCat": "Qayb warar cusub", "btnAddCat": "+ Ku dar qayb", "lblCarouselSec": "Waqtiga beddelka sawirrada (ilbiriqsi)", "lblTawkitImport": "Soo geli Tawkit (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Kaydi dhammaan"}, "tr": {"wrongCreds": "Hatalı kullanıcı adı veya şifre (Admin / acct1977).", "autoTransBtn": "🌐 Tüm 7 dile otomatik çevir", "translating": "7 dile çevriliyor...", "transDone": "Tüm 7 dile çevrildi! Kaydetmeden önce düzenleyebilirsiniz.", "savedOk": "Kaydedildi ve sitede güncellendi!", "confirmDel": "Bu öğeyi silmek istediğinizden emin misiniz?", "addNewsHead": "Haber / Etkinlik Ekle veya Düzenle", "publishedNewsHead": "Yayınlanan Haberler & Etkinlikler", "lblTitle": "Başlık", "lblExcerpt": "Kısa Özet", "lblBody": "Tam Metin (metin içi görsel için [IMG1], [IMG2] kullanın)", "lblCat": "Kategori", "lblDate": "Tarih", "lblCoverImg": "Ana Görsel (sol üst filigran otomatik eklenir)", "lblInlineImgs": "Metin İçi Görseller", "btnAddInline": "+ Metin İçi Görsel Ekle", "lblPdf": "PDF Eki (isteğe bağlı)", "btnPublish": "Yayınla / Kaydet", "btnNewItem": "+ Yeni İçerik", "tickerHead": "Haber Bandı Yönetimi (Süre & 7 Dil)", "lblTickerText": "Duyuru Metni", "lblStartDate": "Başlangıç Tarihi", "lblEndDate": "Bitiş Tarihi", "lblActive": "Aktif", "knightHead": "Ayın Örnek Öğrencisi – Kur'an Okulu", "lblStudentName": "Öğrencinin Adı", "lblMonth": "Ay / Yıl", "lblPhoto": "Fotoğraf", "lblEncouragement": "Teşvik Mesajı", "btnArchiveKnight": "Kaydet & Öncekini Arşivle", "quranInfoHead": "Kur'an Okulu Açıklama & Program", "lblSchedule": "Saat ve Yer", "galleryPhotoHead": "Albüme Fotoğraf Ekle (6 Kategori + Filigran)", "galleryVideoHead": "Video Galerisine Ekle (YouTube / MP4)", "lblCaption": "Başlık / Açıklama", "lblVideoUrl": "YouTube veya MP4 Bağlantısı", "btnAddPhoto": "+ Fotoğraf Yükle", "btnAddVideo": "+ Video Ekle", "membersHead": "Üye Kayıtları – Arama, Excel & 15 Yaş Raporu", "btnAddMember": "+ Üye Ekle", "colName": "Ad Soyad", "colFnr": "Kimlik No", "colAge": "Yaş (Şimdi / Kayıt)", "colPhone": "Telefon", "colAddress": "Adres", "colGroup": "Grup", "colStatus": "Durum", "colActions": "İşlemler", "statusActive": "Aktif", "statusWithdrawn": "Ayrılmış", "needs15Confirm": "15+ Onayı Gerekli", "confirmed15": "Onaylandı", "markConfirmed": "Onayla", "importDone": "İçe aktarılan üye sayısı:", "smsHead": "Üyeler ve Komiteler İçin Toplu SMS", "lblTargetGroup": "Hedef Grup Seçin", "lblSmsMsg": "SMS Mesajı", "lblRecipients": "Geçerli Numaralar (+47):", "btnExportSms": "SMS Listesini Dışa Aktar (CSV)", "btnSendSms": "SMS Geçidi ile Gönder", "smsGatewayNote": "SMS kredisi satın alındığında Sabitler sekmesinden API URL'sini ekleyin.", "smsReadyMsg": "SMS grubu gönderime hazır!", "boardMgrHead": "Yönetim Kurulu (Nitelikler ve Deneyim)", "lblRole": "Görev", "lblBio": "Nitelikler ve Deneyim", "btnAddBoard": "+ Kurul Üyesini Kaydet", "donateMgrHead": "Bağış – Vipps, Banka Hesabı & QR Kodu", "lblVippsNum": "Vipps Numarası", "lblBankAcc": "Banka Hesap Numarası", "lblVippsQr": "Vipps QR Kodu (görsel)", "constantsHead": "Site Sabitleri, Kategoriler, Tawkit & BankID", "lblNewCat": "Yeni Haber Kategorisi", "btnAddCat": "+ Kategori Ekle", "lblCarouselSec": "Slayt Geçiş Süresi (saniye)", "lblTawkitImport": "Tawkit Vakit İçe Aktar (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Tüm Ayarları Kaydet"}, "ku": {"wrongCreds": "Navê bikarhêner an şîfre şaş e (Admin / acct1977).", "autoTransBtn": "🌐 Bi xweber wergerîne hemû 7 zimanan", "translating": "Tê wergerandin...", "transDone": "Ji bo hemû 7 zimanan hat wergerandin!", "savedOk": "Hat tomarkirin û nûkirin!", "confirmDel": "Tu piştrast î ku dixwazî jê bibî?", "addNewsHead": "Nûçe / Çalakî Zêde bike an Biguherîne", "publishedNewsHead": "Nûçe & Çalakiyên Weşandî", "lblTitle": "Sernav", "lblExcerpt": "Kurte", "lblBody": "Nivîsa temam (ji bo wêneyên nav nivîsê [IMG1], [IMG2] bikar bîne)", "lblCat": "Beş", "lblDate": "Dîrok", "lblCoverImg": "Wêneyê Sereke (nîşana NKS li jor-çepê tê zêdekirin)", "lblInlineImgs": "Wêneyên Nav Nivîsê", "btnAddInline": "+ Wêne li nav nivîsê zêde bike", "lblPdf": "Pêveka PDF (bijarte)", "btnPublish": "Weşîne / Tomar bike", "btnNewItem": "+ Nûçeya nû", "tickerHead": "Şerîta Nûçeyan (Dem & 7 Ziman)", "lblTickerText": "Nivîsa daxuyaniyê", "lblStartDate": "Ji dîroka", "lblEndDate": "Heta dîroka", "lblActive": "Çalak", "knightHead": "Xwendekarê Mehê – Dibistana Quranê", "lblStudentName": "Navê zarokî", "lblMonth": "Meh / Sal", "lblPhoto": "Wêne", "lblEncouragement": "Peyama teşwîqê", "btnArchiveKnight": "Tomar bike & yê berê arşîv bike", "quranInfoHead": "Danasîn & Bernameya Dibistana Quranê", "lblSchedule": "Dem & Cih", "galleryPhotoHead": "Wêne li Albûmê Zêde bike (6 Beş)", "galleryVideoHead": "Vîdyo Zêde bike (YouTube / MP4)", "lblCaption": "Sernav / Şîrove", "lblVideoUrl": "Girêdana YouTube an MP4", "btnAddPhoto": "+ Wêne bar bike", "btnAddVideo": "+ Vîdyo zêde bike", "membersHead": "Tomara Endaman – Lêgerîn, Excel & Rapora Berî 15 Salî", "btnAddMember": "+ Endam zêde bike", "colName": "Nav", "colFnr": "Nasname", "colAge": "Temen", "colPhone": "Telefon", "colAddress": "Navnîşan", "colGroup": "Kom", "colStatus": "Rewş", "colActions": "Kiryar", "statusActive": "Çalak", "statusWithdrawn": "Vekişiya", "needs15Confirm": "Pêdivî bi piştrastkirinê", "confirmed15": "Piştrastkirî", "markConfirmed": "Piştrast bike", "importDone": "Endamên hatin anîn:", "smsHead": "Şandina SMS a Komî ji bo Endaman", "lblTargetGroup": "Komê hilbijêre", "lblSmsMsg": "Peyama SMS", "lblRecipients": "Hejmarên derbasdar (+47):", "btnExportSms": "Lîsteya SMS derxe (CSV)", "btnSendSms": "Bi rêya SMS Gateway bişîne", "smsGatewayNote": "Dema krediya SMS were kirîn, API URL li beşa Sabît binivîse.", "smsReadyMsg": "Lîsteya SMS amade ye!", "boardMgrHead": "Desteya Rêveber (Jêhatîbûn & Ezmûn)", "lblRole": "Erk", "lblBio": "Jêhatîbûn û Ezmûn", "btnAddBoard": "+ Endamê Desteyê tomar bike", "donateMgrHead": "Bexş – Vipps, Hesabê Bankê & QR", "lblVippsNum": "Hejmara Vipps", "lblBankAcc": "Hejmara Hesabê Bankê", "lblVippsQr": "Wêneyê QR Vipps", "constantsHead": "Sabîtên Malperê, Beş, Tawkit & BankID", "lblNewCat": "Beşa nû ya nûçeyan", "btnAddCat": "+ Beş zêde bike", "lblCarouselSec": "Dema guherîna wêneyan (çirke)", "lblTawkitImport": "Tawkit bîne (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Hemû mîhengan tomar bike"}};

  function getLang() {
    return localStorage.getItem("nks_lang") || "nb";
  }

  function tMain(key) {
    const l = getLang();
    return (window.NKS_I18N && window.NKS_I18N[l] && window.NKS_I18N[l][key]) ||
           (window.NKS_I18N && window.NKS_I18N.nb && window.NKS_I18N.nb[key]) || key;
  }

  function tAdm(key) {
    const l = getLang();
    return (ADMIN_I18N[l] && ADMIN_I18N[l][key]) || (ADMIN_I18N.nb && ADMIN_I18N.nb[key]) || key;
  }

  function pickLang(val, lang) {
    const l = lang || getLang();
    if (val === null || val === undefined) return "";
    if (typeof val === "string") return val;
    if (typeof val === "object") {
      if (val[l] && String(val[l]).trim()) return val[l];
      for (const fallback of ["nb", "ar", "en", "ur", "so", "tr", "ku"]) {
        if (val[fallback] && String(val[fallback]).trim()) return val[fallback];
      }
    }
    return "";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildDefaultCommunitySection() {
    const i18n = window.NKS_I18N || {};
    function mapKey(k) {
      const o = {};
      LANGS.forEach(l => { o[l] = (i18n[l] && i18n[l][k]) || (i18n.nb && i18n.nb[k]) || ""; });
      return o;
    }
    return {
      title: mapKey("pillarsTitle"),
      subtitle: mapKey("pillarsSub"),
      pillars: [
        {
          id: "p1", visible: true, icon: "images/icon-mosque.png", goldTop: false, modalTarget: "modal-about",
          title: mapKey("pillar1Title"), desc: mapKey("pillar1Desc"), btnLabel: mapKey("pillar1Btn")
        },
        {
          id: "p2", visible: true, icon: "images/icon-about.png", goldTop: false, modalTarget: "modal-board",
          title: mapKey("pillar2Title"), desc: mapKey("pillar2Desc"), btnLabel: mapKey("pillar2Btn")
        },
        {
          id: "p3", visible: true, icon: "images/icon-quran.svg", goldTop: true, modalTarget: "modal-quran-school",
          title: mapKey("pillar3Title"), desc: mapKey("pillar3Desc"), btnLabel: mapKey("pillar3Btn")
        }
      ]
    };
  }

  function buildDefaultVisibility() {
    return { ticker: true, currency: true, wisdom: true, quickIcons: true, pillars: true, news: true };
  }

  // Merge default data + published multi-device site-data.js + local browser edits cleanly
  function buildBaseStore() {
    const def = JSON.parse(JSON.stringify(window.NKS_DEFAULT_DATA || {}));
    def.communitySection = def.communitySection || buildDefaultCommunitySection();
    def.visibility = { ...buildDefaultVisibility(), ...(def.visibility || {}) };
    const pub = window.NKS_PUBLISHED_DATA ? JSON.parse(JSON.stringify(window.NKS_PUBLISHED_DATA)) : null;
    if (!pub) {
      def.customWisdom = def.customWisdom || [];
      return def;
    }
    const base = {
      ...def,
      ...(pub.board ? { board: pub.board } : {}),
      ...(pub.ticker ? { ticker: pub.ticker } : {}),
      ...(pub.news ? { news: pub.news } : {}),
      ...(pub.quranSchool ? { quranSchool: { ...(def.quranSchool || {}), ...pub.quranSchool } } : {}),
      ...(pub.gallery ? { gallery: { ...(def.gallery || {}), ...pub.gallery } } : {}),
      ...(pub.staticPages ? { staticPages: { ...(def.staticPages || {}), ...pub.staticPages } } : {}),
      ...(pub.communitySection ? { communitySection: pub.communitySection } : {}),
      visibility: { ...def.visibility, ...(pub.visibility || {}) },
      customWisdom: pub.customWisdom || [],
      settings: { ...(def.settings || {}), ...(pub.settings || {}) },
      _publishedAt: pub.publishedAt || ""
    };
    if (Array.isArray(pub.extraNews) && pub.extraNews.length) {
      const existingIds = new Set((base.news || []).map(n => n.id));
      const toAdd = pub.extraNews.filter(n => !existingIds.has(n.id));
      base.news = [...toAdd, ...(base.news || [])];
    }
    return base;
  }

  function loadStore() {
    const base = buildBaseStore();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      // If site-data.js was updated on the server more recently than this device's cache, sync public content!
      const serverPubAt = base._publishedAt || "";
      const localPubAt = saved._publishedAt || "";
      if (serverPubAt && serverPubAt > localPubAt) {
        return {
          ...base,
          members: saved.members || base.members
        };
      }
      const merged = {
        ...base,
        ...saved,
        customWisdom: saved.customWisdom !== undefined ? saved.customWisdom : base.customWisdom,
        communitySection: saved.communitySection || base.communitySection,
        visibility: { ...(base.visibility || buildDefaultVisibility()), ...(saved.visibility || {}) },
        staticPages: { ...(base.staticPages || {}), ...(saved.staticPages || {}) },
        quranSchool: { ...(base.quranSchool || {}), ...(saved.quranSchool || {}) },
        gallery: { ...(base.gallery || {}), ...(saved.gallery || {}) },
        settings: { ...(base.settings || {}), ...(saved.settings || {}) }
      };
      // Ensure newly published extraNews items (e.g. Rajab post) appear even on existing browsers
      if (window.NKS_PUBLISHED_DATA && Array.isArray(window.NKS_PUBLISHED_DATA.extraNews)) {
        const ids = new Set((merged.news || []).map(n => n.id));
        const missing = window.NKS_PUBLISHED_DATA.extraNews.filter(n => !ids.has(n.id));
        if (missing.length) merged.news = [...missing, ...(merged.news || [])];
      }
      return merged;
    } catch {
      return base;
    }
  }

  let STORE = loadStore();

  function saveStore(skipCloudPush) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(STORE));
    } catch (e) {
      alert("Lagringsplassen i nettleseren er nesten full (store bilder/PDF). Bruk mindre bildefiler.");
    }
    if (typeof window.NKS_REFRESH_UI === "function") {
      window.NKS_REFRESH_UI();
    }
    // Auto-sync public changes to Firebase Firestore whenever admin saves!
    if (!skipCloudPush && isLoggedIn() && window.NKS_FIREBASE && typeof window.NKS_FIREBASE.schedulePush === "function") {
      window.NKS_FIREBASE.schedulePush();
    }
  }

  function applyCloudUpdate(patch) {
    if (!patch || typeof patch !== "object") return;
    // Preserve strictly private local members list (GDPR)
    const localMembers = STORE.members || [];
    STORE = {
      ...STORE,
      ...patch,
      members: localMembers,
      quranSchool: patch.quranSchool ? { ...(STORE.quranSchool || {}), ...patch.quranSchool } : STORE.quranSchool,
      gallery: patch.gallery ? { ...(STORE.gallery || {}), ...patch.gallery } : STORE.gallery,
      settings: patch.settings ? { ...(STORE.settings || {}), ...patch.settings } : STORE.settings,
      visibility: patch.visibility ? { ...(STORE.visibility || {}), ...patch.visibility } : STORE.visibility,
      staticPages: patch.staticPages ? { ...(STORE.staticPages || {}), ...patch.staticPages } : STORE.staticPages
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(STORE));
    } catch {}
    if (typeof window.NKS_REFRESH_UI === "function") {
      window.NKS_REFRESH_UI();
    }
  }

  // =========================================================================
  // NORWEGIAN FØDSELSNUMMER (11 DIGITS) AGE PARSER (18+ & UNDER-15 RULES)
  // First 6 digits = DDMMYY, next 3 = individual number (determines century)
  // =========================================================================
  function parseNorwegianFnr(rawFnr) {
    const clean = String(rawFnr || "").replace(/\D/g, "");
    if (clean.length !== 11) return { valid: false };
    let dd = parseInt(clean.slice(0, 2), 10);
    const mm = parseInt(clean.slice(2, 4), 10);
    const yy = parseInt(clean.slice(4, 6), 10);
    const indiv = parseInt(clean.slice(6, 9), 10);

    // D-number adjustment (day + 40)
    if (dd > 40) dd -= 40;
    if (dd < 1 || dd > 31 || mm < 1 || mm > 12) return { valid: false };

    let fullYear;
    if (indiv < 500) {
      fullYear = 1900 + yy;
    } else if (indiv < 750 && yy >= 54) {
      fullYear = 1800 + yy;
    } else if (indiv >= 500 && yy < 40) {
      fullYear = 2000 + yy;
    } else if (indiv >= 900 && yy >= 40) {
      fullYear = 1900 + yy;
    } else {
      fullYear = (yy <= new Date().getFullYear() % 100) ? (2000 + yy) : (1900 + yy);
    }

    const dob = new Date(fullYear, mm - 1, dd);
    if (dob.getFullYear() !== fullYear || dob.getMonth() !== mm - 1 || dob.getDate() !== dd) {
      return { valid: false };
    }

    function calcAgeAt(refDate) {
      const r = refDate ? new Date(refDate) : new Date();
      let age = r.getFullYear() - dob.getFullYear();
      const mDiff = r.getMonth() - dob.getMonth();
      if (mDiff < 0 || (mDiff === 0 && r.getDate() < dob.getDate())) age--;
      return age;
    }

    return {
      valid: true,
      clean,
      dob,
      dobISO: `${fullYear}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`,
      ageNow: calcAgeAt(new Date()),
      calcAgeAt
    };
  }

  function isAtLeast18(fnr) {
    const p = parseNorwegianFnr(fnr);
    if (!p.valid) return null;
    return p.ageNow >= 18;
  }

  function wasRegisteredBefore15(member) {
    const p = parseNorwegianFnr(member.fnr);
    if (!p.valid) return false;
    const regAge = p.calcAgeAt(member.registeredAt || new Date().toISOString().slice(0, 10));
    return regAge < 15;
  }

  function normalizeNorwayPhone(phone) {
    let digits = String(phone || "").replace(/[^\d+]/g, "");
    if (!digits) return "";
    if (digits.startsWith("0047")) digits = "+47" + digits.slice(4);
    else if (digits.startsWith("47") && digits.length === 10) digits = "+" + digits;
    else if (/^\d{8}$/.test(digits)) digits = "+47" + digits;
    else if (!digits.startsWith("+") && digits.length >= 8) digits = "+47" + digits.slice(-8);
    return digits;
  }

  // =========================================================================
  // AUTO TOP-LEFT LOGO WATERMARK ON UPLOADED IMAGES (HTML5 Canvas)
  // =========================================================================
  function applyLogoWatermark(file, callback) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const maxW = 960;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);

        const logo = new Image();
        logo.crossOrigin = "anonymous";
        logo.onload = function () {
          // Small tasteful watermark in top-left corner (~7% width, capped 34..68px)
          const wmSize = Math.max(34, Math.min(68, Math.round(w * 0.07)));
          const pad = Math.max(10, Math.round(w * 0.014));
          ctx.save();
          ctx.globalAlpha = 0.80;
          ctx.drawImage(logo, pad, pad, wmSize, wmSize);
          ctx.restore();
          try {
            callback(canvas.toDataURL("image/jpeg", 0.78));
          } catch {
            callback(ev.target.result);
          }
        };
        logo.onerror = function () {
          callback(canvas.toDataURL("image/jpeg", 0.78));
        };
        logo.src = "images/logo.png";
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  // =========================================================================
  // AUTO-TRANSLATE HELPER FOR ALL 7 LANGUAGES (Online API + Instant Fallback)
  // =========================================================================
  async function autoTranslateToAllLangs(sourceText, srcLang) {
    const res = {};
    const txt = String(sourceText || "").trim();
    LANGS.forEach(l => { res[l] = txt; });
    if (!txt) return res;

    const apiLangMap = { nb: "no", en: "en", ar: "ar", ur: "ur", so: "so", tr: "tr", ku: "ku" };
    const fromCode = apiLangMap[srcLang] || "en";

    await Promise.all(LANGS.map(async (target) => {
      if (target === srcLang) {
        res[target] = txt;
        return;
      }
      try {
        const toCode = apiLangMap[target];
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(txt.slice(0, 480))}&langpair=${fromCode}|${toCode}`;
        const r = await fetch(url);
        if (r.ok) {
          const j = await r.json();
          if (j && j.responseData && j.responseData.translatedText && !/MYMEMORY WARNING/i.test(j.responseData.translatedText)) {
            res[target] = j.responseData.translatedText;
          }
        }
      } catch {
        // Offline fallback keeps original text so it NEVER renders blank
      }
    }));
    return res;
  }

  // =========================================================================
  // EXCEL / CSV IMPORT PARSER (Zero backend required)
  // =========================================================================
  function parseCsvText(text) {
    const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter(l => l.trim());
    if (lines.length < 2) return [];
    const sep = lines[0].includes(";") ? ";" : (lines[0].includes("\t") ? "\t" : ",");
    const headers = lines[0].split(sep).map(h => h.replace(/^"|"$/g, "").trim().toLowerCase());
    const out = [];

    function findCol(aliases) {
      return headers.findIndex(h => aliases.some(a => h.includes(a)));
    }
    const iFirst = findCol(["fornavn", "first", "الاسم الأول", "fname", "name"]);
    const iLast = findCol(["etternavn", "last", "العائلة", "lname", "surname"]);
    const iFnr = findCol(["fødsel", "fnr", "national", "الرقم الوطني", "id"]);
    const iPhone = findCol(["telefon", "mobil", "phone", "الهاتف", "tlf"]);
    const iEmail = findCol(["epost", "e-post", "email", "البريد"]);
    const iAddr = findCol(["adresse", "address", "العنوان"]);
    const iGroup = findCol(["gruppe", "group", "المجموعة"]);
    const iReg = findCol(["reg", "dato", "date", "التاريخ"]);

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(sep).map(c => c.replace(/^"|"$/g, "").trim());
      if (cols.every(c => !c)) continue;
      let firstName = iFirst >= 0 ? cols[iFirst] : cols[0] || "";
      let lastName = iLast >= 0 ? cols[iLast] : cols[1] || "";
      if (iLast < 0 && firstName.includes(" ")) {
        const parts = firstName.split(" ");
        firstName = parts[0];
        lastName = parts.slice(1).join(" ");
      }
      const fnr = (iFnr >= 0 ? cols[iFnr] : cols[2] || "").replace(/\D/g, "");
      if (!firstName && !fnr) continue;
      out.push({
        id: "m_" + Date.now() + "_" + i,
        firstName,
        lastName,
        fnr,
        phone: normalizeNorwayPhone(iPhone >= 0 ? cols[iPhone] : cols[3] || ""),
        email: iEmail >= 0 ? cols[iEmail] : cols[4] || "",
        address: iAddr >= 0 ? cols[iAddr] : cols[5] || "",
        group: (iGroup >= 0 && cols[iGroup]) ? cols[iGroup] : "all",
        status: "active",
        registeredAt: (iReg >= 0 && cols[iReg]) ? cols[iReg] : new Date().toISOString().slice(0, 10),
        confirmedAfter15: false
      });
    }
    return out;
  }

  // Pure-browser XLSX reader (using DecompressionStream if available) or CSV/TSV
  async function importMembersSpreadsheet(file, onDone) {
    if (!file) return;
    const ext = file.name.split(".").pop().toLowerCase();
    if (ext === "csv" || ext === "tsv" || ext === "txt") {
      const text = await file.text();
      const rows = parseCsvText(text);
      onDone(rows);
      return;
    }
    // Lightweight SheetJS dynamic loader fallback for .xlsx / .xls files
    if (typeof window.XLSX === "undefined") {
      try {
        await new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
          s.onload = resolve;
          s.onerror = reject;
          document.head.appendChild(s);
        });
      } catch {
        alert("Kunne ikke laste Excel-leseren offline. Lagre Excel-filen som CSV (UTF-8) og prøv igjen.");
        return;
      }
    }
    try {
      const buf = await file.arrayBuffer();
      const wb = window.XLSX.read(buf, { type: "array" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const csv = window.XLSX.utils.sheet_to_csv(ws, { FS: ";" });
      onDone(parseCsvText(csv));
    } catch {
      alert("Feil ved lesing av Excel-fil. Kontroller formatet (.xlsx / .csv).");
    }
  }

  // =========================================================================
  // ADMIN AUTH & MODAL CONTROL (Bulletproof #admin-lock-btn + Ctrl+Shift+A)
  // =========================================================================
  function openModalById(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("open");
  }

  function closeModalById(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
  }

  function isLoggedIn() {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
  }

  function handleAdminEntry() {
    if (isLoggedIn()) {
      captureNewsDraftFromDom();
      renderAdminPanel();
      openModalById("modal-admin-panel");
    } else {
      const err = document.getElementById("admin-login-error");
      if (err) err.style.display = "none";
      const u = document.getElementById("admin-user");
      const p = document.getElementById("admin-pass");
      if (u) u.value = "";
      if (p) p.value = "";
      openModalById("modal-admin-login");
      if (u) setTimeout(() => u.focus(), 60);
    }
  }

  // State for editing items inside Admin Panel (preserved across image uploads & tab switches!)
  let editingNewsId = null;
  let newsDraft = null;
  let draftInlineImgs = [];
  let draftCoverImg = "";
  let draftPdfUrl = "";
  let draftPdfName = "";
  let editingBoardId = null;
  let memberFilterMode = "all"; // all | under15 | withdrawn
  let memberSearchQuery = "";

  function createEmptyNewsDraft() {
    const title = {}, excerpt = {}, body = {};
    LANGS.forEach(l => { title[l] = ""; excerpt[l] = ""; body[l] = ""; });
    const cats = (STORE.settings && STORE.settings.newsCategories) || [];
    return {
      category: (cats[0] && cats[0].key) || "general",
      date: new Date().toISOString().slice(0, 10),
      title,
      excerpt,
      body
    };
  }

  function loadNewsDraftFromItem(item) {
    const d = createEmptyNewsDraft();
    if (!item) return d;
    d.category = item.category || d.category;
    d.date = item.date || d.date;
    LANGS.forEach(l => {
      d.title[l] = (item.title && item.title[l]) || "";
      d.excerpt[l] = (item.excerpt && item.excerpt[l]) || "";
      d.body[l] = (item.body && item.body[l]) || "";
    });
    return d;
  }

  function captureNewsDraftFromDom() {
    const box = document.getElementById("adm-news");
    if (!box) return;
    const catEl = document.getElementById("adm-news-cat");
    const dateEl = document.getElementById("adm-news-date");
    if (!catEl && !dateEl) return;
    if (!newsDraft) newsDraft = createEmptyNewsDraft();
    if (catEl) newsDraft.category = catEl.value;
    if (dateEl) newsDraft.date = dateEl.value;
    LANGS.forEach(l => {
      const ti = box.querySelector(`.adm-news-title[data-lang="${l}"]`);
      const ei = box.querySelector(`.adm-news-excerpt[data-lang="${l}"]`);
      const bi = box.querySelector(`.adm-news-body[data-lang="${l}"]`);
      if (ti) newsDraft.title[l] = ti.value;
      if (ei) newsDraft.excerpt[l] = ei.value;
      if (bi) newsDraft.body[l] = bi.value;
    });
  }

  function hasUnsavedNewsDraft() {
    captureNewsDraftFromDom();
    if (!newsDraft) return false;
    const hasText = LANGS.some(l =>
      (newsDraft.title[l] && newsDraft.title[l].trim()) ||
      (newsDraft.body[l] && newsDraft.body[l].trim())
    );
    return !!(hasText || draftCoverImg || draftInlineImgs.length || draftPdfName);
  }

  // =========================================================================
  // RENDER ALL 7 ADMIN TABS (100% LOCALIZED TO ACTIVE DISPLAY LANGUAGE)
  // =========================================================================
  function renderAdminPanel() {
    const lang = getLang();
    const pushLbl = document.getElementById("lbl-cloud-push");
    if (pushLbl) {
      const pMap = {
        nb: "Synkroniser alt til Firebase",
        en: "Sync All to Firebase",
        ar: "مزامنة الكل مع Firebase الآن",
        ur: "ابھی Firebase سے ہم آہنگ کریں",
        so: "La midee Firebase hadda",
        tr: "Şimdi Firebase ile Eşitle",
        ku: "Niha bi Firebase re Hevdem bike"
      };
      pushLbl.textContent = pMap[lang] || pMap.nb;
    }
    const pubLbl = document.getElementById("lbl-publish-all");
    if (pubLbl) {
      const map = {
        nb: "Sikkerhetskopi (site-data.js)",
        en: "Backup (site-data.js)",
        ar: "نسخة احتياطية (site-data.js)",
        ur: "بیک اپ (site-data.js)",
        so: "Kayd (site-data.js)",
        tr: "Yedek (site-data.js)",
        ku: "Kopiya Parastinê (site-data.js)"
      };
      pubLbl.textContent = map[lang] || map.nb;
    }
    if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.refreshBadge === "function") {
      window.NKS_FIREBASE.refreshBadge();
    }
    renderAdmNews();
    renderAdmTicker();
    renderAdmDhikr();
    renderAdmQuran();
    renderAdmGallery();
    renderAdmMembers();
    renderAdmSms();
    renderAdmCommunity();
    renderAdmSettings();
  }

  let editingDhikrId = null;

  // ---- TAB 2B: CUSTOM & SEASONAL DHIKR / REMINDERS (30 Built-in + Custom Scheduled) ----
  function renderAdmDhikr() {
    const box = document.getElementById("adm-dhikr");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.customWisdom = STORE.customWisdom || [];
    const editItem = editingDhikrId ? STORE.customWisdom.find(d => d.id === editingDhikrId) : null;
    const builtinCount = (window.NKS_WISDOM_ITEMS || []).length;
    const curSec = (STORE.settings && Number(STORE.settings.wisdomIntervalSec)) || 30;

    const L = {
      head: isAr ? "إدارة الأذكار والتذكيرات الموسمية (مثلاً: رمضان، رجب، العشر الأواخر)" : "Administrer egne & sesongbaserte dhikr/påminnelser (f.eks. Ramadan)",
      info: isAr
        ? `يحتوي الموقع على ${builtinCount} تذكيراً جاهزاً تتبدل عشوائياً بهدوء كل ${curSec} ثانية. يمكنك إضافة أذكار مخصصة وتحديد تاريخ بداية ونهاية عرضها (مثل شهر رمضان المبارك)، ثم اضغط «نشر التعديلات للهاتف والزوار» لرفع ملف site-data.js ليظهر على جميع الهواتف.`
        : `Nettstedet har ${builtinCount} innebygde påminnelser som bytter rolig og tilfeldig hvert ${curSec}. sekund. Legg til egne sesongpåminnelser (f.eks. Ramadan) med start- og sluttdato.`,
      secLbl: isAr ? "مدة التغيير العشوائي الهادئ (ثانية)" : "Bytteintervall (sekunder – rolig overgang)",
      arLbl: isAr ? "نص الآية أو الذكر بالعربية" : "Arabisk vers / dhikr-tekst",
      seasonLbl: isAr ? "عنوان الموسم / الوسم (مثلاً: رمضان المبارك)" : "Sesong / merkelapp (f.eks. Ramadan Mubarak)",
      refLbl: isAr ? "المصدر / المرجع" : "Kilde / referanse",
      txtLbl: isAr ? "نص التذكير / الشرح" : "Påminnelsestekst / forklaring",
      startLbl: isAr ? "بداية العرض (اختياري)" : "Vis fra dato (valgfritt)",
      endLbl: isAr ? "نهاية العرض (اختياري)" : "Vis til dato (valgfritt)",
      prioLbl: isAr ? "عرض أذكار هذا الموسم فقط خلال فترته (أولوية موسمية كرمضان)" : "Vis kun sesongens påminnelser i denne perioden (f.eks. under Ramadan)",
      saveSpeed: isAr ? "حفظ المدة" : "Lagre intervall",
      saveItem: isAr ? "حفظ الذكر / التذكير" : "Lagre påminnelse",
      newItem: isAr ? "+ ذكر جديد" : "+ Ny påminnelse",
      listHead: isAr ? "الأذكار والتذكيرات المخصصة المضافة" : "Egne / planlagte påminnelser"
    };

    const langFields = LANGS.map(l => {
      const ln = (window.NKS_I18N && window.NKS_I18N[l] && window.NKS_I18N[l].langName) || l;
      const isCur = l === lang;
      return `
        <details ${isCur ? "open" : ""} style="border:1px solid var(--border);border-radius:10px;padding:9px;margin-bottom:7px;background:${isCur ? "#f7fbff" : "#fff"};">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);">${escapeHtml(ln)} (${l.toUpperCase()}) ${isCur ? "★" : ""}</summary>
          <div class="form-grid-2" style="margin-top:8px;">
            <div class="form-group"><label>${escapeHtml(L.seasonLbl)} (${l.toUpperCase()})</label><input type="text" class="form-control adm-dh-sea" data-lang="${l}" value="${editItem ? escapeHtml((editItem.season && editItem.season[l]) || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(L.refLbl)} (${l.toUpperCase()})</label><input type="text" class="form-control adm-dh-ref" data-lang="${l}" value="${editItem ? escapeHtml((editItem.ref && editItem.ref[l]) || "") : ""}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(L.txtLbl)} (${l.toUpperCase()})</label><textarea rows="2" class="form-control adm-dh-txt" data-lang="${l}">${editItem ? escapeHtml((editItem.text && editItem.text[l]) || "") : ""}</textarea></div>
        </details>`;
    }).join("");

    const rows = STORE.customWisdom.map(d => `
      <tr>
        <td style="white-space:normal;min-width:200px;"><strong>${escapeHtml(d.arabic || "")}</strong><br/><small style="color:var(--ink-muted);">${escapeHtml(pickLang(d.text, lang))}</small></td>
        <td>${escapeHtml(pickLang(d.season, lang))}${d.priorityOnly ? " ⭐" : ""}</td>
        <td>${escapeHtml(d.startDate || "∞")} → ${escapeHtml(d.endDate || "∞")}</td>
        <td>${d.active ? "✅" : "⏸️"}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm adm-edit-dh" data-id="${d.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-outline btn-sm adm-tog-dh" data-id="${d.id}">${d.active ? "⏸️" : "▶️"}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-dh" data-id="${d.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(L.head)}</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold btn-sm" id="adm-dh-autotrans">${escapeHtml(tAdm("autoTransBtn"))}</button>
          ${editItem ? `<button type="button" class="btn btn-outline btn-sm" id="adm-dh-reset">${escapeHtml(L.newItem)}</button>` : ""}
        </div>
      </div>

      <div class="alert-box alert-info" style="font-size:0.84rem;">✨ ${escapeHtml(L.info)}</div>

      <div style="display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;margin-bottom:14px;padding:10px;border:1px solid var(--border);border-radius:10px;background:#fdfaf3;">
        <div class="form-group" style="margin:0;flex:1;min-width:200px;">
          <label>${escapeHtml(L.secLbl)}</label>
          <input type="number" id="adm-dh-speed" class="form-control" min="8" max="300" value="${curSec}" />
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="adm-dh-save-speed">${escapeHtml(L.saveSpeed)}</button>
      </div>

      <div class="form-group">
        <label>${escapeHtml(L.arLbl)}</label>
        <input type="text" id="adm-dh-arabic" class="form-control" dir="rtl" value="${editItem ? escapeHtml(editItem.arabic || "") : ""}" placeholder="﴿ ... ﴾ / اللهم ..." />
      </div>

      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(L.startLbl)}</label><input type="date" id="adm-dh-start" class="form-control" value="${editItem ? escapeHtml(editItem.startDate || "") : ""}" /></div>
        <div class="form-group"><label>${escapeHtml(L.endLbl)}</label><input type="date" id="adm-dh-end" class="form-control" value="${editItem ? escapeHtml(editItem.endDate || "") : ""}" /></div>
      </div>

      <label style="display:flex;align-items:center;gap:8px;font-size:0.86rem;font-weight:700;margin-bottom:12px;cursor:pointer;">
        <input type="checkbox" id="adm-dh-prio" ${editItem && editItem.priorityOnly ? "checked" : ""} />
        <span>${escapeHtml(L.prioLbl)}</span>
      </label>

      ${langFields}

      <div id="adm-dh-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-primary" id="adm-dh-save">${escapeHtml(L.saveItem)}</button>

      <h4 style="margin:18px 0 10px;color:var(--andalus-deep);">${escapeHtml(L.listHead)} (${STORE.customWisdom.length})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(L.arLbl)}</th><th>${escapeHtml(L.seasonLbl)}</th><th>${escapeHtml(L.startLbl)} / ${escapeHtml(L.endLbl)}</th><th>${escapeHtml(tAdm("lblActive"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    document.getElementById("adm-dh-save-speed").addEventListener("click", () => {
      STORE.settings.wisdomIntervalSec = Math.max(8, Number(document.getElementById("adm-dh-speed").value) || 30);
      saveStore();
      const st = document.getElementById("adm-dh-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("savedOk"); }
    });

    const resetBtn = document.getElementById("adm-dh-reset");
    if (resetBtn) resetBtn.addEventListener("click", () => { editingDhikrId = null; renderAdmDhikr(); });

    document.getElementById("adm-dh-autotrans").addEventListener("click", async () => {
      const srcSea = box.querySelector(`.adm-dh-sea[data-lang="${lang}"]`).value.trim();
      const srcRef = box.querySelector(`.adm-dh-ref[data-lang="${lang}"]`).value.trim();
      const srcTxt = box.querySelector(`.adm-dh-txt[data-lang="${lang}"]`).value.trim();
      const st = document.getElementById("adm-dh-status");
      if (!srcTxt && !srcSea) return;
      if (st) { st.style.display = "block"; st.textContent = tAdm("translating"); }
      const [trS, trR, trT] = await Promise.all([
        autoTranslateToAllLangs(srcSea, lang),
        autoTranslateToAllLangs(srcRef, lang),
        autoTranslateToAllLangs(srcTxt, lang)
      ]);
      LANGS.forEach(l => {
        const si = box.querySelector(`.adm-dh-sea[data-lang="${l}"]`);
        const ri = box.querySelector(`.adm-dh-ref[data-lang="${l}"]`);
        const ti = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`);
        if (si && !si.value.trim()) si.value = trS[l];
        if (ri && !ri.value.trim()) ri.value = trR[l];
        if (ti && !ti.value.trim()) ti.value = trT[l];
      });
      if (st) st.textContent = tAdm("transDone");
    });

    document.getElementById("adm-dh-save").addEventListener("click", async () => {
      const arabic = document.getElementById("adm-dh-arabic").value.trim();
      const srcSea = box.querySelector(`.adm-dh-sea[data-lang="${lang}"]`).value.trim();
      const srcRef = box.querySelector(`.adm-dh-ref[data-lang="${lang}"]`).value.trim();
      const srcTxt = box.querySelector(`.adm-dh-txt[data-lang="${lang}"]`).value.trim();
      if (!arabic && !srcTxt) return;

      const anyEmpty = LANGS.some(l => !box.querySelector(`.adm-dh-txt[data-lang="${l}"]`).value.trim());
      let autoS = null, autoR = null, autoT = null;
      if (anyEmpty) {
        [autoS, autoR, autoT] = await Promise.all([
          autoTranslateToAllLangs(srcSea || "Dhikr", lang),
          autoTranslateToAllLangs(srcRef || "Nor Kultursenter", lang),
          autoTranslateToAllLangs(srcTxt || arabic, lang)
        ]);
      }

      const seasonObj = {}, refObj = {}, textObj = {};
      LANGS.forEach(l => {
        seasonObj[l] = box.querySelector(`.adm-dh-sea[data-lang="${l}"]`).value.trim() || (autoS && autoS[l]) || srcSea;
        refObj[l] = box.querySelector(`.adm-dh-ref[data-lang="${l}"]`).value.trim() || (autoR && autoR[l]) || srcRef;
        textObj[l] = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`).value.trim() || (autoT && autoT[l]) || srcTxt || arabic;
      });

      const rec = {
        id: editingDhikrId || ("cw_" + Date.now()),
        active: true,
        startDate: document.getElementById("adm-dh-start").value || "",
        endDate: document.getElementById("adm-dh-end").value || "",
        priorityOnly: document.getElementById("adm-dh-prio").checked,
        arabic: arabic || srcTxt,
        season: seasonObj,
        ref: refObj,
        text: textObj
      };

      if (editingDhikrId) {
        const idx = STORE.customWisdom.findIndex(x => x.id === editingDhikrId);
        if (idx >= 0) STORE.customWisdom[idx] = rec;
      } else {
        STORE.customWisdom.unshift(rec);
      }
      editingDhikrId = null;
      saveStore();
      renderAdmDhikr();
      const st = document.getElementById("adm-dh-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("savedOk"); }
    });

    box.querySelectorAll(".adm-edit-dh").forEach(b => b.addEventListener("click", () => { editingDhikrId = b.dataset.id; renderAdmDhikr(); }));
    box.querySelectorAll(".adm-tog-dh").forEach(b => b.addEventListener("click", () => {
      const it = STORE.customWisdom.find(x => x.id === b.dataset.id);
      if (it) { it.active = !it.active; saveStore(); renderAdmDhikr(); }
    }));
    box.querySelectorAll(".adm-del-dh").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      STORE.customWisdom = STORE.customWisdom.filter(x => x.id !== b.dataset.id);
      saveStore(); renderAdmDhikr();
    }));
  }

  // ---- TAB 1: NEWS & ACTIVITIES (Create + Edit Published + Inline Images + PDF + Watermark) ----
  function renderAdmNews() {
    const box = document.getElementById("adm-news");
    if (!box) return;
    const lang = getLang();
    const editingItem = editingNewsId ? STORE.news.find(n => n.id === editingNewsId) : null;

    // Initialize draft only if not yet created; NEVER overwrite in-progress typing!
    if (!newsDraft) {
      newsDraft = editingItem ? loadNewsDraftFromItem(editingItem) : createEmptyNewsDraft();
    }
    if (editingItem && !draftCoverImg && !newsDraft._mediaLoaded) {
      draftCoverImg = editingItem.image || "images/mosque-exterior.jpg";
      draftInlineImgs = [...(editingItem.inlineImages || [])];
      draftPdfUrl = editingItem.pdfUrl || "";
      draftPdfName = editingItem.pdfName || "";
      newsDraft._mediaLoaded = true;
    }

    const cats = STORE.settings.newsCategories || [];
    const catOpts = cats.map(c =>
      `<option value="${escapeHtml(c.key)}" ${newsDraft.category === c.key ? "selected" : ""}>${escapeHtml(pickLang(c.labels, lang))}</option>`
    ).join("");

    const langInputs = LANGS.map(l => {
      const lbl = (window.NKS_I18N && window.NKS_I18N[l] && window.NKS_I18N[l].langName) || l;
      const tVal = (newsDraft.title && newsDraft.title[l]) || "";
      const eVal = (newsDraft.excerpt && newsDraft.excerpt[l]) || "";
      const bVal = (newsDraft.body && newsDraft.body[l]) || "";
      const isCur = l === lang;
      return `
        <details ${isCur ? "open" : ""} style="border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:8px;background:${isCur ? "#f7fbff" : "#fff"};">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);">${escapeHtml(lbl)} (${l.toUpperCase()}) ${isCur ? "★" : ""}</summary>
          <div style="margin-top:10px;">
            <div class="form-group">
              <label>${escapeHtml(tAdm("lblTitle"))} (${l.toUpperCase()})</label>
              <input type="text" class="form-control adm-news-title" data-lang="${l}" value="${escapeHtml(tVal)}" />
            </div>
            <div class="form-group">
              <label>${escapeHtml(tAdm("lblExcerpt"))} (${l.toUpperCase()})</label>
              <input type="text" class="form-control adm-news-excerpt" data-lang="${l}" value="${escapeHtml(eVal)}" />
            </div>
            <div class="form-group">
              <label>${escapeHtml(tAdm("lblBody"))} (${l.toUpperCase()})</label>
              <textarea rows="4" class="form-control adm-news-body" data-lang="${l}">${escapeHtml(bVal)}</textarea>
            </div>
          </div>
        </details>`;
    }).join("");

    const newsListHtml = STORE.news.map(n => `
      <tr>
        <td><img src="${n.image || 'images/mosque-exterior.jpg'}" style="width:54px;height:36px;object-fit:cover;border-radius:6px;" /></td>
        <td style="white-space:normal;min-width:190px;"><strong>${escapeHtml(pickLang(n.title, lang))}</strong></td>
        <td>${escapeHtml(n.category)}</td>
        <td>${escapeHtml(n.date)}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm adm-edit-news" data-id="${n.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-news" data-id="${n.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(tAdm("addNewsHead"))} ${editingItem ? `(#${editingItem.id})` : ""}</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold btn-sm" id="adm-news-autotrans">${escapeHtml(tAdm("autoTransBtn"))}</button>
          <button type="button" class="btn btn-outline btn-sm" id="adm-news-reset">${escapeHtml(tAdm("btnNewItem"))}</button>
        </div>
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblCat"))}</label>
          <select id="adm-news-cat" class="form-control">${catOpts}</select>
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblDate"))}</label>
          <input type="date" id="adm-news-date" class="form-control" value="${escapeHtml(newsDraft.date || new Date().toISOString().slice(0, 10))}" />
        </div>
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblCoverImg"))}</label>
          <input type="file" id="adm-news-cover-file" accept="image/*" class="form-control" />
          <div id="adm-news-cover-preview"></div>
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblPdf"))}</label>
          <input type="file" id="adm-news-pdf-file" accept="application/pdf" class="form-control" />
          <div id="adm-news-pdf-preview"></div>
        </div>
      </div>

      <div class="form-group" style="background:#f8fafc;border:1px dashed var(--andalus-royal);border-radius:10px;padding:10px;">
        <label>${escapeHtml(tAdm("lblInlineImgs"))}</label>
        <input type="file" id="adm-news-inline-file" accept="image/*" class="form-control" />
        <div id="adm-news-inline-preview" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;"></div>
      </div>

      ${langInputs}

      <div id="adm-news-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-primary" id="adm-news-save">${escapeHtml(tAdm("btnPublish"))}</button>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("publishedNewsHead"))}</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>Img</th><th>${escapeHtml(tAdm("lblTitle"))}</th><th>${escapeHtml(tAdm("lblCat"))}</th><th>${escapeHtml(tAdm("lblDate"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${newsListHtml}</tbody>
        </table>
      </div>
    `;

    // Helper functions to update ONLY media previews without touching any typed text or date!
    function renderCoverPreview() {
      const wrap = document.getElementById("adm-news-cover-preview");
      if (!wrap) return;
      wrap.innerHTML = draftCoverImg
        ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${draftCoverImg}" style="width:130px;height:80px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-clear-cover" class="btn btn-danger btn-sm" style="padding:2px 8px;">&times;</button></div>`
        : "";
      const clr = document.getElementById("adm-clear-cover");
      if (clr) clr.addEventListener("click", () => { draftCoverImg = ""; renderCoverPreview(); });
    }

    function renderPdfPreview() {
      const wrap = document.getElementById("adm-news-pdf-preview");
      if (!wrap) return;
      wrap.innerHTML = draftPdfName
        ? `<div style="font-size:0.8rem;margin-top:4px;color:var(--success);">📄 ${escapeHtml(draftPdfName)} <button type="button" id="adm-clear-pdf" class="btn btn-danger btn-sm" style="padding:1px 6px;">&times;</button></div>`
        : "";
      const clr = document.getElementById("adm-clear-pdf");
      if (clr) clr.addEventListener("click", () => { draftPdfUrl = ""; draftPdfName = ""; renderPdfPreview(); });
    }

    function renderInlinePreview() {
      const wrap = document.getElementById("adm-news-inline-preview");
      if (!wrap) return;
      wrap.innerHTML = draftInlineImgs.map((src, idx) => `
        <div style="display:inline-flex;flex-direction:column;align-items:center;gap:4px;border:1px solid var(--border);border-radius:8px;padding:6px;background:#fff;">
          <img src="${src}" style="width:92px;height:62px;object-fit:cover;border-radius:6px;" />
          <code style="font-size:0.74rem;font-weight:800;">[IMG${idx + 1}]</code>
          <button type="button" class="btn btn-danger btn-sm adm-rem-inline" data-idx="${idx}" style="padding:2px 7px;font-size:0.72rem;">&times;</button>
        </div>
      `).join("");
      wrap.querySelectorAll(".adm-rem-inline").forEach(btn => {
        btn.addEventListener("click", () => {
          draftInlineImgs.splice(Number(btn.dataset.idx), 1);
          renderInlinePreview();
        });
      });
    }

    renderCoverPreview();
    renderPdfPreview();
    renderInlinePreview();

    // Live-bind ALL text, category, and date inputs to newsDraft so NOTHING is ever lost!
    const catEl = document.getElementById("adm-news-cat");
    const dateEl = document.getElementById("adm-news-date");
    if (catEl) catEl.addEventListener("change", () => { newsDraft.category = catEl.value; });
    if (dateEl) dateEl.addEventListener("change", () => { newsDraft.date = dateEl.value; });
    box.querySelectorAll(".adm-news-title").forEach(el => {
      el.addEventListener("input", () => { newsDraft.title[el.dataset.lang] = el.value; });
    });
    box.querySelectorAll(".adm-news-excerpt").forEach(el => {
      el.addEventListener("input", () => { newsDraft.excerpt[el.dataset.lang] = el.value; });
    });
    box.querySelectorAll(".adm-news-body").forEach(el => {
      el.addEventListener("input", () => { newsDraft.body[el.dataset.lang] = el.value; });
    });

    // Cover image upload + automatic top-left watermark (updates preview ONLY, keeps all text!)
    const covInput = document.getElementById("adm-news-cover-file");
    if (covInput) covInput.addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], (dataUrl) => {
        draftCoverImg = dataUrl;
        renderCoverPreview();
      });
    });

    // Inline image upload + auto watermark + auto-insert [IMGx] marker (keeps all typed text!)
    const inlInput = document.getElementById("adm-news-inline-file");
    if (inlInput) inlInput.addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], (dataUrl) => {
        draftInlineImgs.push(dataUrl);
        const marker = `[IMG${draftInlineImgs.length}]`;
        const curBody = box.querySelector(`.adm-news-body[data-lang="${lang}"]`);
        if (curBody && !curBody.value.includes(marker)) {
          curBody.value = (curBody.value ? curBody.value + "\n\n" : "") + marker;
          newsDraft.body[lang] = curBody.value;
        }
        renderInlinePreview();
        inlInput.value = "";
      });
    });

    // PDF attachment upload (updates preview ONLY, keeps all text!)
    const pdfInput = document.getElementById("adm-news-pdf-file");
    if (pdfInput) pdfInput.addEventListener("change", (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = (ev) => {
        draftPdfUrl = ev.target.result;
        draftPdfName = f.name;
        renderPdfPreview();
      };
      r.readAsDataURL(f);
    });

    // Auto-translate button (also saves translated values into newsDraft immediately!)
    const autoBtn = document.getElementById("adm-news-autotrans");
    if (autoBtn) autoBtn.addEventListener("click", async () => {
      captureNewsDraftFromDom();
      const st = document.getElementById("adm-news-status");
      const srcT = (newsDraft.title[lang] || "").trim();
      const srcE = (newsDraft.excerpt[lang] || "").trim();
      const srcB = (newsDraft.body[lang] || "").trim();
      if (!srcT && !srcB) return;
      if (st) { st.style.display = "block"; st.textContent = tAdm("translating"); }
      const [trT, trE, trB] = await Promise.all([
        autoTranslateToAllLangs(srcT, lang),
        autoTranslateToAllLangs(srcE, lang),
        autoTranslateToAllLangs(srcB, lang)
      ]);
      LANGS.forEach(l => {
        const ti = box.querySelector(`.adm-news-title[data-lang="${l}"]`);
        const ei = box.querySelector(`.adm-news-excerpt[data-lang="${l}"]`);
        const bi = box.querySelector(`.adm-news-body[data-lang="${l}"]`);
        if (ti && !ti.value.trim()) { ti.value = trT[l]; newsDraft.title[l] = trT[l]; }
        if (ei && !ei.value.trim()) { ei.value = trE[l]; newsDraft.excerpt[l] = trE[l]; }
        if (bi && !bi.value.trim()) { bi.value = trB[l]; newsDraft.body[l] = trB[l]; }
      });
      if (st) st.textContent = tAdm("transDone");
    });

    // Explicit Reset / New Post button
    const resetBtn = document.getElementById("adm-news-reset");
    if (resetBtn) resetBtn.addEventListener("click", () => {
      editingNewsId = null;
      newsDraft = createEmptyNewsDraft();
      draftCoverImg = "";
      draftInlineImgs = [];
      draftPdfUrl = "";
      draftPdfName = "";
      renderAdmNews();
    });

    // Save / Publish News (with auto-translation + instant toast + Firebase sync)
    const saveBtn = document.getElementById("adm-news-save");
    if (saveBtn) saveBtn.addEventListener("click", async () => {
      captureNewsDraftFromDom();
      const titleObj = {}, excerptObj = {}, bodyObj = {};
      const srcT = (newsDraft.title[lang] || "").trim();
      const srcE = (newsDraft.excerpt[lang] || "").trim();
      const srcB = (newsDraft.body[lang] || "").trim();

      const anyEmpty = LANGS.some(l => !(newsDraft.title[l] || "").trim());
      let autoT = null, autoE = null, autoB = null;
      if (anyEmpty && srcT) {
        const st = document.getElementById("adm-news-status");
        if (st) { st.style.display = "block"; st.textContent = tAdm("translating"); }
        [autoT, autoE, autoB] = await Promise.all([
          autoTranslateToAllLangs(srcT, lang),
          autoTranslateToAllLangs(srcE || srcT, lang),
          autoTranslateToAllLangs(srcB || srcE || srcT, lang)
        ]);
      }

      LANGS.forEach(l => {
        const tv = (newsDraft.title[l] || "").trim();
        const ev = (newsDraft.excerpt[l] || "").trim();
        const bv = (newsDraft.body[l] || "").trim();
        titleObj[l] = tv || (autoT && autoT[l]) || srcT;
        excerptObj[l] = ev || (autoE && autoE[l]) || srcE || titleObj[l];
        bodyObj[l] = bv || (autoB && autoB[l]) || srcB || excerptObj[l];
      });

      if (!Object.values(titleObj).some(Boolean)) return;

      const record = {
        id: editingNewsId || ("n_" + Date.now()),
        category: newsDraft.category || "general",
        date: newsDraft.date || new Date().toISOString().slice(0, 10),
        image: draftCoverImg || "images/mosque-exterior.jpg",
        inlineImages: [...draftInlineImgs],
        pdfUrl: draftPdfUrl,
        pdfName: draftPdfName,
        title: titleObj,
        excerpt: excerptObj,
        body: bodyObj
      };

      if (editingNewsId) {
        const idx = STORE.news.findIndex(n => n.id === editingNewsId);
        if (idx >= 0) STORE.news[idx] = record;
      } else {
        STORE.news.unshift(record);
      }

      editingNewsId = null;
      newsDraft = createEmptyNewsDraft();
      draftCoverImg = "";
      draftInlineImgs = [];
      draftPdfUrl = "";
      draftPdfName = "";
      saveStore();
      renderAdmNews();
      const st = document.getElementById("adm-news-status");
      if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
      if (typeof window.NKS_TOAST === "function" && (!window.NKS_FIREBASE || !window.NKS_FIREBASE.isReady())) {
        window.NKS_TOAST("✅ " + tAdm("savedOk"), "success", 4500);
      }
    });

    box.querySelectorAll(".adm-edit-news").forEach(btn => {
      btn.addEventListener("click", () => {
        editingNewsId = btn.dataset.id;
        const found = STORE.news.find(n => n.id === editingNewsId);
        newsDraft = loadNewsDraftFromItem(found);
        draftCoverImg = (found && found.image) || "images/mosque-exterior.jpg";
        draftInlineImgs = found && Array.isArray(found.inlineImages) ? [...found.inlineImages] : [];
        draftPdfUrl = (found && found.pdfUrl) || "";
        draftPdfName = (found && found.pdfName) || "";
        newsDraft._mediaLoaded = true;
        renderAdmNews();
        box.scrollTop = 0;
      });
    });

    box.querySelectorAll(".adm-del-news").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        STORE.news = STORE.news.filter(n => n.id !== btn.dataset.id);
        saveStore();
        renderAdmNews();
      });
    });
  }

  // ---- TAB 2: NEWS TICKER (Duration + Auto-Translate across ALL 7 languages) ----
  function renderAdmTicker() {
    const box = document.getElementById("adm-ticker");
    if (!box) return;
    const lang = getLang();

    const rows = (STORE.ticker || []).map(tk => `
      <tr>
        <td style="white-space:normal;min-width:220px;">${escapeHtml(pickLang(tk.text, lang))}</td>
        <td>${escapeHtml(tk.startDate || "—")} → ${escapeHtml(tk.endDate || "—")}</td>
        <td>${tk.active ? "✅" : "⏸️"}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm adm-toggle-tk" data-id="${tk.id}">${tk.active ? "⏸️" : "▶️"}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-tk" data-id="${tk.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const langFields = LANGS.map(l => `
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblTickerText"))} (${l.toUpperCase()})</label>
        <input type="text" class="form-control adm-tk-txt" data-lang="${l}" />
      </div>
    `).join("");

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(tAdm("tickerHead"))}</h4>
        <button type="button" class="btn btn-gold btn-sm" id="adm-tk-autotrans">${escapeHtml(tAdm("autoTransBtn"))}</button>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblStartDate"))}</label>
          <input type="date" id="adm-tk-start" class="form-control" value="${new Date().toISOString().slice(0, 10)}" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblEndDate"))}</label>
          <input type="date" id="adm-tk-end" class="form-control" value="2027-12-31" />
        </div>
      </div>
      <div class="form-grid-2">${langFields}</div>
      <div id="adm-tk-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-primary" id="adm-tk-add">${escapeHtml(tMain("btnSave"))}</button>

      <div class="table-responsive" style="margin-top:16px;">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(tAdm("lblTickerText"))}</th><th>${escapeHtml(tAdm("lblStartDate"))} / ${escapeHtml(tAdm("lblEndDate"))}</th><th>${escapeHtml(tAdm("lblActive"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    const autoBtn = document.getElementById("adm-tk-autotrans");
    if (autoBtn) autoBtn.addEventListener("click", async () => {
      const src = box.querySelector(`.adm-tk-txt[data-lang="${lang}"]`).value.trim();
      if (!src) return;
      const st = document.getElementById("adm-tk-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("translating"); }
      const tr = await autoTranslateToAllLangs(src, lang);
      LANGS.forEach(l => {
        const inp = box.querySelector(`.adm-tk-txt[data-lang="${l}"]`);
        if (inp && !inp.value.trim()) inp.value = tr[l];
      });
      if (st) st.textContent = tAdm("transDone");
    });

    const addBtn = document.getElementById("adm-tk-add");
    if (addBtn) addBtn.addEventListener("click", async () => {
      const src = box.querySelector(`.adm-tk-txt[data-lang="${lang}"]`).value.trim();
      const firstFilled = src || LANGS.map(l => box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim()).find(Boolean);
      if (!firstFilled) return;

      const autoMap = await autoTranslateToAllLangs(firstFilled, src ? lang : "nb");
      const textObj = {};
      LANGS.forEach(l => {
        const v = box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim();
        textObj[l] = v || autoMap[l] || firstFilled;
      });

      STORE.ticker.unshift({
        id: "tk_" + Date.now(),
        active: true,
        startDate: document.getElementById("adm-tk-start").value,
        endDate: document.getElementById("adm-tk-end").value,
        text: textObj
      });
      saveStore();
      renderAdmTicker();
    });

    box.querySelectorAll(".adm-toggle-tk").forEach(b => b.addEventListener("click", () => {
      const item = STORE.ticker.find(t => t.id === b.dataset.id);
      if (item) { item.active = !item.active; saveStore(); renderAdmTicker(); }
    }));

    box.querySelectorAll(".adm-del-tk").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      STORE.ticker = STORE.ticker.filter(t => t.id !== b.dataset.id);
      saveStore();
      renderAdmTicker();
    }));
  }

  // ---- TAB 3: QURAN SCHOOL & KNIGHT OF THE MONTH ("فارس الشهر") ----
  function renderAdmQuran() {
    const box = document.getElementById("adm-quran");
    if (!box) return;
    const lang = getLang();
    const qs = STORE.quranSchool;
    const kn = qs.knight || {};

    box.innerHTML = `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("knightHead"))}</h4>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblStudentName"))}</label>
          <input type="text" id="adm-kn-name" class="form-control" value="${escapeHtml(kn.name || "")}" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblMonth"))} (${lang.toUpperCase()})</label>
          <input type="text" id="adm-kn-month" class="form-control" value="${escapeHtml(pickLang(kn.month, lang))}" />
        </div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblPhoto"))}</label>
        <input type="file" id="adm-kn-photo" accept="image/*" class="form-control" />
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblEncouragement"))} (${lang.toUpperCase()})</label>
        <textarea rows="3" id="adm-kn-msg" class="form-control">${escapeHtml(pickLang(kn.message, lang))}</textarea>
      </div>
      <div id="adm-kn-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-gold" id="adm-kn-save">${escapeHtml(tAdm("btnArchiveKnight"))}</button>

      <hr style="margin:20px 0;border:none;border-top:1px solid var(--border);" />
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("quranInfoHead"))}</h4>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblSchedule"))} (${lang.toUpperCase()})</label>
        <input type="text" id="adm-qs-sched" class="form-control" value="${escapeHtml(pickLang(qs.schedule, lang))}" />
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblBody"))} (${lang.toUpperCase()})</label>
        <textarea rows="3" id="adm-qs-desc" class="form-control">${escapeHtml(pickLang(qs.description, lang))}</textarea>
      </div>
      <button type="button" class="btn btn-primary" id="adm-qs-save">${escapeHtml(tMain("btnSave"))}</button>
    `;

    let pendingKnightPhoto = kn.photo || "images/activity-school.jpg";
    const phInput = document.getElementById("adm-kn-photo");
    if (phInput) phInput.addEventListener("change", (e) => {
      if (e.target.files[0]) {
        const r = new FileReader();
        r.onload = (ev) => {
          const im = new Image();
          im.onload = () => {
            const maxS = 420;
            const sc = Math.min(1, maxS / Math.max(im.width, im.height));
            const c = document.createElement("canvas");
            c.width = Math.round(im.width * sc);
            c.height = Math.round(im.height * sc);
            c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
            pendingKnightPhoto = c.toDataURL("image/jpeg", 0.78);
          };
          im.src = ev.target.result;
        };
        r.readAsDataURL(e.target.files[0]);
      }
    });

    document.getElementById("adm-kn-save").addEventListener("click", async () => {
      const newName = document.getElementById("adm-kn-name").value.trim();
      const newMonth = document.getElementById("adm-kn-month").value.trim();
      const newMsg = document.getElementById("adm-kn-msg").value.trim();
      if (!newName) return;

      if (kn.name && kn.name !== newName) {
        qs.knightArchive = qs.knightArchive || [];
        qs.knightArchive.unshift({ name: kn.name, month: kn.month, message: kn.message });
      }
      const [trMonth, trMsg] = await Promise.all([
        autoTranslateToAllLangs(newMonth, lang),
        autoTranslateToAllLangs(newMsg, lang)
      ]);
      qs.knight = { name: newName, month: trMonth, message: trMsg, photo: pendingKnightPhoto };
      saveStore();
      const st = document.getElementById("adm-kn-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("savedOk"); }
    });

    document.getElementById("adm-qs-save").addEventListener("click", async () => {
      const sc = document.getElementById("adm-qs-sched").value.trim();
      const dc = document.getElementById("adm-qs-desc").value.trim();
      qs.schedule = await autoTranslateToAllLangs(sc, lang);
      qs.description = await autoTranslateToAllLangs(dc, lang);
      saveStore();
      alert(tAdm("savedOk"));
    });
  }

  // ---- TAB 4: PHOTO (6 CATEGORIES + WATERMARK) & VIDEO GALLERY ----
  function renderAdmGallery() {
    const box = document.getElementById("adm-gallery");
    if (!box) return;
    const lang = getLang();
    const galCats = [
      ["eid", tMain("galEid")], ["ramadan", tMain("galRamadan")], ["quran", tMain("galQuran")],
      ["women", tMain("galWomen")], ["general", tMain("galGeneral")], ["social", tMain("galSocial")]
    ];
    const catOpts = galCats.map(([k, lbl]) => `<option value="${k}">${escapeHtml(lbl)}</option>`).join("");

    const photoCards = (STORE.gallery.photos || []).map(p => `
      <div class="gallery-card">
        <div class="gallery-media-wrap">
          <img src="${p.src}" alt="" />
          <img src="images/logo.png" class="img-watermark" alt="" />
        </div>
        <div class="gallery-caption" style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span>${escapeHtml(pickLang(p.caption, lang))}</span>
          <button type="button" class="btn btn-danger btn-sm adm-del-photo" data-id="${p.id}">&times;</button>
        </div>
      </div>
    `).join("");

    const videoRows = (STORE.gallery.videos || []).map(v => `
      <tr>
        <td style="white-space:normal;">${escapeHtml(pickLang(v.title, lang))}</td>
        <td>${escapeHtml(v.category)}</td>
        <td style="max-width:220px;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(v.url)}</td>
        <td><button type="button" class="btn btn-danger btn-sm adm-del-video" data-id="${v.id}">${escapeHtml(tMain("btnDelete"))}</button></td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div class="form-grid-2">
        <div style="border:1px solid var(--border);border-radius:12px;padding:14px;background:#f8fbff;">
          <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("galleryPhotoHead"))}</h4>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCat"))}</label>
            <select id="adm-gal-cat" class="form-control">${catOpts}</select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCaption"))} (${lang.toUpperCase()})</label>
            <input type="text" id="adm-gal-cap" class="form-control" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblPhoto"))}</label>
            <input type="file" id="adm-gal-file" accept="image/*" class="form-control" />
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="adm-gal-add-photo">${escapeHtml(tAdm("btnAddPhoto"))}</button>
        </div>

        <div style="border:1px solid var(--border);border-radius:12px;padding:14px;background:#fdfaf3;">
          <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("galleryVideoHead"))}</h4>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCat"))}</label>
            <select id="adm-vid-cat" class="form-control">${catOpts}</select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCaption"))} (${lang.toUpperCase()})</label>
            <input type="text" id="adm-vid-title" class="form-control" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblVideoUrl"))}</label>
            <input type="url" id="adm-vid-url" class="form-control" placeholder="https://www.youtube.com/watch?v=..." />
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="adm-gal-add-video">${escapeHtml(tAdm("btnAddVideo"))}</button>
        </div>
      </div>

      <h4 style="margin:18px 0 10px;">${escapeHtml(tMain("tabPhotos"))} (${(STORE.gallery.photos || []).length})</h4>
      <div class="gallery-grid">${photoCards}</div>

      <h4 style="margin:18px 0 10px;">${escapeHtml(tMain("tabVideos"))} (${(STORE.gallery.videos || []).length})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(tAdm("lblTitle"))}</th><th>${escapeHtml(tAdm("lblCat"))}</th><th>URL</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${videoRows}</tbody>
        </table>
      </div>
    `;

    let pendingGalImg = "";
    document.getElementById("adm-gal-file").addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], (d) => { pendingGalImg = d; });
    });

    document.getElementById("adm-gal-add-photo").addEventListener("click", async () => {
      if (!pendingGalImg) return;
      const cap = document.getElementById("adm-gal-cap").value.trim() || "Nor Kultursenter Harstad";
      const trCap = await autoTranslateToAllLangs(cap, lang);
      STORE.gallery.photos.unshift({
        id: "g_" + Date.now(),
        category: document.getElementById("adm-gal-cat").value,
        src: pendingGalImg,
        caption: trCap
      });
      saveStore();
      renderAdmGallery();
    });

    document.getElementById("adm-gal-add-video").addEventListener("click", async () => {
      let url = document.getElementById("adm-vid-url").value.trim();
      const title = document.getElementById("adm-vid-title").value.trim() || "Video";
      if (!url) return;
      // Convert standard YouTube watch URL to embed URL automatically
      const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
      if (ytMatch) url = `https://www.youtube.com/embed/${ytMatch[1]}`;
      const trTitle = await autoTranslateToAllLangs(title, lang);
      STORE.gallery.videos.unshift({
        id: "v_" + Date.now(),
        category: document.getElementById("adm-vid-cat").value,
        url,
        title: trTitle
      });
      saveStore();
      renderAdmGallery();
    });

    box.querySelectorAll(".adm-del-photo").forEach(b => b.addEventListener("click", () => {
      STORE.gallery.photos = STORE.gallery.photos.filter(p => p.id !== b.dataset.id);
      saveStore(); renderAdmGallery();
    }));
    box.querySelectorAll(".adm-del-video").forEach(b => b.addEventListener("click", () => {
      STORE.gallery.videos = STORE.gallery.videos.filter(v => v.id !== b.dataset.id);
      saveStore(); renderAdmGallery();
    }));
  }

  // ---- TAB 5: MEMBERS REGISTRY (Search, Excel Import/Export, Print, Under-15 Report) ----
  function getFilteredMembers() {
    const q = memberSearchQuery.trim().toLowerCase();
    return (STORE.members || []).filter(m => {
      if (memberFilterMode === "under15" && !wasRegisteredBefore15(m)) return false;
      if (memberFilterMode === "withdrawn" && m.status !== "withdrawn") return false;
      if (!q) return true;
      const hay = `${m.firstName} ${m.lastName} ${m.fnr} ${m.phone} ${m.address} ${m.email}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderAdmMembers() {
    const box = document.getElementById("adm-members");
    if (!box) return;
    const lang = getLang();
    const list = getFilteredMembers();
    const groups = STORE.settings.smsGroups || [];
    const groupOpts = groups.map(g => `<option value="${g.key}">${escapeHtml(pickLang(g.labels, lang))}</option>`).join("");

    const rows = list.map(m => {
      const parsed = parseNorwegianFnr(m.fnr);
      const ageNow = parsed.valid ? parsed.ageNow : "—";
      const ageReg = parsed.valid ? parsed.calcAgeAt(m.registeredAt) : "—";
      const isUnder15 = wasRegisteredBefore15(m);
      const badge15 = isUnder15
        ? (m.confirmedAfter15
            ? `<span style="background:#d1fae5;color:#065f46;padding:2px 7px;border-radius:99px;font-size:0.74rem;font-weight:700;">✅ ${escapeHtml(tAdm("confirmed15"))}</span>`
            : `<span style="background:#fef3c7;color:#92400e;padding:2px 7px;border-radius:99px;font-size:0.74rem;font-weight:700;">⚠️ ${escapeHtml(tAdm("needs15Confirm"))}</span>`)
        : "";
      return `
        <tr>
          <td><strong>${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</strong><br/>${badge15}</td>
          <td>${escapeHtml(m.fnr)}</td>
          <td>${ageNow} / ${ageReg}</td>
          <td>${escapeHtml(m.phone)}</td>
          <td style="white-space:normal;min-width:140px;">${escapeHtml(m.address)}</td>
          <td>${escapeHtml(m.group || "all")}</td>
          <td>${m.status === "withdrawn" ? escapeHtml(tAdm("statusWithdrawn")) : escapeHtml(tAdm("statusActive"))}</td>
          <td>
            ${isUnder15 && !m.confirmedAfter15 ? `<button type="button" class="btn btn-gold btn-sm adm-conf15-mem" data-id="${m.id}">${escapeHtml(tAdm("markConfirmed"))}</button>` : ""}
            <button type="button" class="btn btn-danger btn-sm adm-del-mem" data-id="${m.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>`;
    }).join("");

    box.innerHTML = `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("membersHead"))} (${list.length})</h4>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;align-items:center;">
        <input type="search" id="adm-mem-search" class="form-control" style="flex:1;min-width:220px;" value="${escapeHtml(memberSearchQuery)}" placeholder="${escapeHtml(tMain("searchMembersPh"))}" />
        <button type="button" class="btn ${memberFilterMode === "all" ? "btn-primary" : "btn-outline"} btn-sm" id="adm-mem-f-all">${escapeHtml(tMain("allMembersBtn"))}</button>
        <button type="button" class="btn ${memberFilterMode === "under15" ? "btn-gold" : "btn-outline"} btn-sm" id="adm-mem-f-u15">${escapeHtml(tMain("under15ReportBtn"))}</button>
        <label class="btn btn-outline btn-sm" style="cursor:pointer;">
          📥 ${escapeHtml(tMain("btnImportExcel"))}
          <input type="file" id="adm-mem-import-file" accept=".xlsx,.xls,.csv,.tsv" style="display:none;" />
        </label>
        <button type="button" class="btn btn-outline btn-sm" id="adm-mem-export">📤 ${escapeHtml(tMain("btnExport"))}</button>
        <button type="button" class="btn btn-primary btn-sm" id="adm-mem-print">🖨️ ${escapeHtml(tMain("btnPrint"))}</button>
      </div>

      <details style="border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:12px;background:#f8fbff;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-royal);">${escapeHtml(tAdm("btnAddMember"))}</summary>
        <div class="form-grid-2" style="margin-top:10px;">
          <div class="form-group"><label>${escapeHtml(tMain("lblFirstName"))}</label><input type="text" id="nm-fn" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblLastName"))}</label><input type="text" id="nm-ln" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblFnr"))}</label><input type="text" id="nm-fnr" class="form-control" maxlength="11" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblPhone"))}</label><input type="text" id="nm-ph" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblAddress"))}</label><input type="text" id="nm-addr" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tAdm("colGroup"))}</label><select id="nm-grp" class="form-control">${groupOpts}</select></div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="adm-mem-add-save">${escapeHtml(tMain("btnSave"))}</button>
      </details>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(tAdm("colName"))}</th>
              <th>${escapeHtml(tAdm("colFnr"))}</th>
              <th>${escapeHtml(tAdm("colAge"))}</th>
              <th>${escapeHtml(tAdm("colPhone"))}</th>
              <th>${escapeHtml(tAdm("colAddress"))}</th>
              <th>${escapeHtml(tAdm("colGroup"))}</th>
              <th>${escapeHtml(tAdm("colStatus"))}</th>
              <th>${escapeHtml(tAdm("colActions"))}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    document.getElementById("adm-mem-search").addEventListener("input", (e) => {
      memberSearchQuery = e.target.value;
      renderAdmMembers();
      const el = document.getElementById("adm-mem-search");
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    document.getElementById("adm-mem-f-all").addEventListener("click", () => { memberFilterMode = "all"; renderAdmMembers(); });
    document.getElementById("adm-mem-f-u15").addEventListener("click", () => { memberFilterMode = "under15"; renderAdmMembers(); });

    document.getElementById("adm-mem-import-file").addEventListener("change", (e) => {
      if (!e.target.files[0]) return;
      importMembersSpreadsheet(e.target.files[0], (imported) => {
        if (!imported.length) return;
        STORE.members = [...imported, ...(STORE.members || [])];
        saveStore();
        renderAdmMembers();
        alert(`${tAdm("importDone")} ${imported.length}`);
      });
    });

    document.getElementById("adm-mem-export").addEventListener("click", () => {
      const header = ["Fornavn", "Etternavn", "Fødselsnummer", "Telefon", "E-post", "Adresse", "Gruppe", "Status", "Registrert", "Før15År"];
      const csvLines = [header.join(";")].concat(list.map(m => [
        m.firstName, m.lastName, m.fnr, m.phone, m.email, m.address, m.group, m.status, m.registeredAt, wasRegisteredBefore15(m) ? "JA" : "NEI"
      ].map(v => `"${String(v || "").replace(/"/g, '""')}"`).join(";")));
      const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = memberFilterMode === "under15" ? "NKS-Medlemmer-Under15-Bekreftelse.csv" : "NKS-Medlemsregister.csv";
      a.click();
    });

    document.getElementById("adm-mem-print").addEventListener("click", () => {
      const pr = document.getElementById("print-root");
      if (!pr) return;
      const reportTitle = memberFilterMode === "under15" ? tMain("under15ReportBtn") : tAdm("membersHead");
      pr.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #000;padding-bottom:8px;margin-bottom:12px;">
          <img src="images/logo.png" style="width:52px;height:52px;object-fit:cover;" />
          <div>
            <h2 style="margin:0;font-size:14pt;">Nor Kultursenter Harstad — ${escapeHtml(reportTitle)}</h2>
            <div style="font-size:9pt;">Org.nr. 995 361 485 • ${new Date().toLocaleDateString()} • Total: ${list.length}</div>
          </div>
        </div>
        <table class="print-prayer-table">
          <thead><tr><th>#</th><th>${escapeHtml(tAdm("colName"))}</th><th>${escapeHtml(tAdm("colFnr"))}</th><th>${escapeHtml(tAdm("colPhone"))}</th><th>${escapeHtml(tAdm("colAddress"))}</th><th>${escapeHtml(tAdm("colStatus"))}</th></tr></thead>
          <tbody>${list.map((m, i) => `<tr><td>${i + 1}</td><td>${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</td><td>${escapeHtml(m.fnr)}</td><td>${escapeHtml(m.phone)}</td><td>${escapeHtml(m.address)}</td><td>${escapeHtml(m.status)}</td></tr>`).join("")}</tbody>
        </table>`;
      window.print();
    });

    document.getElementById("adm-mem-add-save").addEventListener("click", () => {
      const fn = document.getElementById("nm-fn").value.trim();
      const ln = document.getElementById("nm-ln").value.trim();
      const fnr = document.getElementById("nm-fnr").value.replace(/\D/g, "");
      if (!fn || !ln) return;
      STORE.members.unshift({
        id: "m_" + Date.now(),
        firstName: fn, lastName: ln, fnr,
        phone: normalizeNorwayPhone(document.getElementById("nm-ph").value),
        email: "",
        address: document.getElementById("nm-addr").value.trim(),
        group: document.getElementById("nm-grp").value,
        status: "active",
        registeredAt: new Date().toISOString().slice(0, 10),
        confirmedAfter15: false
      });
      saveStore();
      renderAdmMembers();
    });

    box.querySelectorAll(".adm-conf15-mem").forEach(b => b.addEventListener("click", () => {
      const m = STORE.members.find(x => x.id === b.dataset.id);
      if (m) { m.confirmedAfter15 = true; saveStore(); renderAdmMembers(); }
    }));

    box.querySelectorAll(".adm-del-mem").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      STORE.members = STORE.members.filter(x => x.id !== b.dataset.id);
      saveStore(); renderAdmMembers();
    }));
  }

  // ---- TAB 6: BULK SMS BY GROUP (+47 Normalized & Gateway Ready) ----
  function renderAdmSms() {
    const box = document.getElementById("adm-sms");
    if (!box) return;
    const lang = getLang();
    const groups = [
      ...(STORE.settings.smsGroups || []),
      { key: "__under15__", labels: { nb: tMain("under15ReportBtn"), en: tMain("under15ReportBtn"), ar: tMain("under15ReportBtn"), ur: tMain("under15ReportBtn"), so: tMain("under15ReportBtn"), tr: tMain("under15ReportBtn"), ku: tMain("under15ReportBtn") } }
    ];

    box.innerHTML = `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("smsHead"))}</h4>
      <div class="alert-box alert-info">${escapeHtml(tAdm("smsGatewayNote"))}</div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblTargetGroup"))}</label>
        <select id="adm-sms-grp" class="form-control">
          ${groups.map(g => `<option value="${g.key}">${escapeHtml(pickLang(g.labels, lang))}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblRecipients"))} <strong id="adm-sms-count">0</strong></label>
        <textarea id="adm-sms-numbers" rows="2" class="form-control" readonly></textarea>
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblSmsMsg"))} (<span id="adm-sms-chars">0</span> / 160)</label>
        <textarea id="adm-sms-msg" rows="4" class="form-control"></textarea>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline" id="adm-sms-export">📤 ${escapeHtml(tAdm("btnExportSms"))}</button>
        <button type="button" class="btn btn-primary" id="adm-sms-send">📲 ${escapeHtml(tAdm("btnSendSms"))}</button>
      </div>
      <div id="adm-sms-status" class="alert-box alert-success" style="display:none;margin-top:12px;"></div>
    `;

    function getTargetPhones() {
      const grp = document.getElementById("adm-sms-grp").value;
      const active = (STORE.members || []).filter(m => m.status !== "withdrawn");
      const filtered = grp === "all" ? active
        : grp === "__under15__" ? active.filter(m => wasRegisteredBefore15(m) && !m.confirmedAfter15)
        : active.filter(m => m.group === grp);
      const unique = [...new Set(filtered.map(m => normalizeNorwayPhone(m.phone)).filter(p => /^\+\d{8,15}$/.test(p)))];
      document.getElementById("adm-sms-count").textContent = unique.length;
      document.getElementById("adm-sms-numbers").value = unique.join(", ");
      return unique;
    }

    document.getElementById("adm-sms-grp").addEventListener("change", getTargetPhones);
    document.getElementById("adm-sms-msg").addEventListener("input", (e) => {
      document.getElementById("adm-sms-chars").textContent = e.target.value.length;
    });
    getTargetPhones();

    document.getElementById("adm-sms-export").addEventListener("click", () => {
      const nums = getTargetPhones();
      const msg = document.getElementById("adm-sms-msg").value.trim();
      const lines = ["Phone;Message"].concat(nums.map(n => `"${n}";"${msg.replace(/"/g, '""')}"`));
      const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "NKS-Bulk-SMS-Batch.csv";
      a.click();
    });

    document.getElementById("adm-sms-send").addEventListener("click", async () => {
      const nums = getTargetPhones();
      const msg = document.getElementById("adm-sms-msg").value.trim();
      const st = document.getElementById("adm-sms-status");
      if (!nums.length || !msg) return;
      if (STORE.settings.smsGatewayUrl) {
        try {
          await fetch(STORE.settings.smsGatewayUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sender: STORE.settings.smsSenderName, recipients: nums, message: msg })
          });
        } catch {}
      }
      st.style.display = "block";
      st.textContent = `${tAdm("smsReadyMsg")} (${nums.length})`;
    });
  }

  // ---- TAB 6B: COMMUNITY OVERVIEW, ABOUT/MOSQUE TEXTS & SECTION VISIBILITY ----
  function renderAdmCommunity() {
    const box = document.getElementById("adm-community");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.visibility = { ...buildDefaultVisibility(), ...(STORE.visibility || {}) };
    STORE.communitySection = STORE.communitySection || buildDefaultCommunitySection();
    STORE.staticPages = STORE.staticPages || { about: {}, mosque: {} };
    const vis = STORE.visibility;
    const cs = STORE.communitySection;

    const L = {
      visHead: isAr ? "التحكم بإظهار وإخفاء أقسام الصفحة الرئيسية" : "Vis / Skjul seksjoner på forsiden",
      visTicker: isAr ? "شريط الأخبار المتحرك" : "Nyhetsstripe",
      visCurrency: isAr ? "شريط أسعار الصرف (NOK / USD / EUR)" : "Valutakurser (NOK / USD / EUR)",
      visWisdom: isAr ? "مربع الأذكار والتذكيرات العشوائية" : "Påminnelse-, vers- & dhikr-boks",
      visIcons: isAr ? "شريط الأيقونات السريعة السبع" : "Hurtigikoner (7 ikoner)",
      visPillars: isAr ? "قسم «نبذة عن المجتمع وبرامجنا الأساسية»" : "Seksjon «Vårt fellesskap og kjerneaktiviteter»",
      visNews: isAr ? "قسم «أحدث الأخبار والأنشطة»" : "Seksjon «Siste nyheter & aktiviteter»",
      saveVis: isAr ? "حفظ إعدادات الظهور" : "Lagre visningsvalg",
      commHead: isAr ? "تعديل نبذة المجتمع والبطاقات الثلاث (مع إظهار أو إخفاء كل بطاقة)" : "Rediger fellesskapsseksjon og de 3 kortene (med vis/skjul pr. kort)",
      secTitle: isAr ? "عنوان القسم الرئيسي" : "Seksjonstittel",
      secSub: isAr ? "الوصف الفرعي للقسم" : "Undertekst for seksjonen",
      cardShow: isAr ? "إظهار هذه البطاقة في الموقع" : "Vis dette kortet på forsiden",
      cardIcon: isAr ? "الأيقونة الموحّدة" : "Enhetlig ikon",
      cardTitle: isAr ? "عنوان البطاقة" : "Korttittel",
      cardDesc: isAr ? "نص النبذة" : "Beskrivelse",
      cardBtn: isAr ? "نص الزر" : "Knappetekst",
      cardTarget: isAr ? "النافذة التي يفتحها الزر" : "Målmodal for knappen",
      saveComm: isAr ? "حفظ تعديلات نبذة المجتمع (وترجمة تلقائية لباقي اللغات)" : "Lagre fellesskapskort (auto-oversett alle 7 språk)",
      pagesHead: isAr ? "تعديل محتوى نافذتي «عن المركز» و«مسجدنا»" : "Rediger innhold for «Om senteret» og «Vår moské»",
      aboutLbl: isAr ? "نص نافذة «عن المركز»" : "Tekst i «Om senteret»",
      mosqueLbl: isAr ? "نص نافذة «مسجدنا»" : "Tekst i «Vår moské»",
      savePages: isAr ? "حفظ نصوص «عن المركز» و«مسجدنا»" : "Lagre «Om senteret» & «Vår moské»"
    };

    const iconChoices = [
      ["images/icon-mosque.png", isAr ? "أيقونة المسجد" : "Moské"],
      ["images/icon-about.png", isAr ? "أيقونة المركز" : "Om senteret"],
      ["images/icon-quran.svg", isAr ? "أيقونة مدرسة القرآن" : "Koranskolen"],
      ["images/icon-member.png", isAr ? "أيقونة العضوية / الإدارة" : "Medlem / Styre"],
      ["images/icon-bylaws.png", isAr ? "أيقونة النظام الأساسي" : "Vedtekter"],
      ["images/icon-gallery.png", isAr ? "أيقونة معرض الصور" : "Galleri"],
      ["images/icon-vipps.png", isAr ? "أيقونة التبرع Vipps" : "Støtt oss"],
      ["images/icon-contact.png", isAr ? "أيقونة التواصل" : "Kontakt"]
    ];

    const modalChoices = [
      ["modal-about", tMain("ddAbout")],
      ["modal-board", tMain("ddBoard")],
      ["modal-quran-school", tMain("ddQuranSchool")],
      ["modal-mosque", tMain("ddMosque")],
      ["modal-gallery", tMain("ddGallery")],
      ["modal-bylaws", tMain("ddBylaws")],
      ["modal-membership", tMain("navMember")],
      ["modal-donate", tMain("btnDonate")],
      ["modal-contact", tMain("navContact")]
    ];

    const pillarCardsEditor = (cs.pillars || []).map((pl, idx) => `
      <div style="border:1.5px solid var(--border);border-radius:12px;padding:12px;margin-bottom:12px;background:${pl.visible !== false ? "#ffffff" : "#f8fafc"};opacity:${pl.visible !== false ? "1" : "0.75"};">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <strong style="color:var(--andalus-royal);display:inline-flex;align-items:center;gap:8px;">
            <img src="${escapeHtml(pl.icon || "images/icon-about.png")}" style="width:28px;height:28px;object-fit:contain;" />
            #${idx + 1}: ${escapeHtml(pickLang(pl.title, lang))}
          </strong>
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;font-weight:800;cursor:pointer;color:var(--andalus-deep);">
            <input type="checkbox" class="adm-pl-vis" data-idx="${idx}" ${pl.visible !== false ? "checked" : ""} />
            <span>${escapeHtml(L.cardShow)}</span>
          </label>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(L.cardIcon)}</label>
            <select class="form-control adm-pl-icon" data-idx="${idx}">
              ${iconChoices.map(([v, t]) => `<option value="${v}" ${pl.icon === v ? "selected" : ""}>${escapeHtml(t)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.cardTarget)}</label>
            <select class="form-control adm-pl-target" data-idx="${idx}">
              ${modalChoices.map(([v, t]) => `<option value="${v}" ${pl.modalTarget === v ? "selected" : ""}>${escapeHtml(t)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.cardTitle)} (${lang.toUpperCase()})</label>
            <input type="text" class="form-control adm-pl-title" data-idx="${idx}" value="${escapeHtml(pickLang(pl.title, lang))}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.cardBtn)} (${lang.toUpperCase()})</label>
            <input type="text" class="form-control adm-pl-btn" data-idx="${idx}" value="${escapeHtml(pickLang(pl.btnLabel, lang))}" />
          </div>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label>${escapeHtml(L.cardDesc)} (${lang.toUpperCase()})</label>
          <textarea rows="2" class="form-control adm-pl-desc" data-idx="${idx}">${escapeHtml(pickLang(pl.desc, lang))}</textarea>
        </div>
      </div>
    `).join("");

    // Strip basic <p> tags for clean plain editing while supporting multi-paragraph text
    function htmlToPlain(h) {
      return String(h || "")
        .replace(/<\/p>\s*<p>/gi, "\n\n")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/li>/gi, "\n")
        .replace(/<li[^>]*>/gi, "• ")
        .replace(/<[^>]+>/g, "")
        .trim();
    }

    function plainToHtml(txt) {
      const lines = String(txt || "").split(/\n+/).map(s => s.trim()).filter(Boolean);
      return lines.map(l => `<p>${escapeHtml(l)}</p>`).join("");
    }

    box.innerHTML = `
      <!-- 1. Section Visibility Toggles -->
      <div style="border:1.5px solid #cbd7e6;border-radius:12px;padding:14px;background:#f7fbff;margin-bottom:18px;">
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">👁️ ${escapeHtml(L.visHead)}</h4>
        <div class="form-grid-2" style="gap:8px;margin-bottom:12px;">
          <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.88rem;cursor:pointer;"><input type="checkbox" id="vis-ticker" ${vis.ticker !== false ? "checked" : ""} /><span>${escapeHtml(L.visTicker)}</span></label>
          <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.88rem;cursor:pointer;"><input type="checkbox" id="vis-currency" ${vis.currency !== false ? "checked" : ""} /><span>${escapeHtml(L.visCurrency)}</span></label>
          <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.88rem;cursor:pointer;"><input type="checkbox" id="vis-wisdom" ${vis.wisdom !== false ? "checked" : ""} /><span>${escapeHtml(L.visWisdom)}</span></label>
          <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.88rem;cursor:pointer;"><input type="checkbox" id="vis-icons" ${vis.quickIcons !== false ? "checked" : ""} /><span>${escapeHtml(L.visIcons)}</span></label>
          <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.88rem;cursor:pointer;"><input type="checkbox" id="vis-pillars" ${vis.pillars !== false ? "checked" : ""} /><span>${escapeHtml(L.visPillars)}</span></label>
          <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.88rem;cursor:pointer;"><input type="checkbox" id="vis-news" ${vis.news !== false ? "checked" : ""} /><span>${escapeHtml(L.visNews)}</span></label>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="adm-save-vis">${escapeHtml(L.saveVis)}</button>
      </div>

      <!-- 2. Community Overview Heading & 3 Editable Cards -->
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">🏛️ ${escapeHtml(L.commHead)}</h4>
      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(L.secTitle)} (${lang.toUpperCase()})</label><input type="text" id="adm-cs-title" class="form-control" value="${escapeHtml(pickLang(cs.title, lang))}" /></div>
        <div class="form-group"><label>${escapeHtml(L.secSub)} (${lang.toUpperCase()})</label><input type="text" id="adm-cs-sub" class="form-control" value="${escapeHtml(pickLang(cs.subtitle, lang))}" /></div>
      </div>

      ${pillarCardsEditor}

      <div id="adm-comm-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-gold" id="adm-save-comm">${escapeHtml(L.saveComm)}</button>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 3. About & Mosque Modal Texts -->
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">📝 ${escapeHtml(L.pagesHead)}</h4>
      <div class="form-group">
        <label>${escapeHtml(L.aboutLbl)} (${lang.toUpperCase()})</label>
        <textarea rows="4" id="adm-pg-about" class="form-control">${escapeHtml(htmlToPlain(pickLang(STORE.staticPages.about, lang)))}</textarea>
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.mosqueLbl)} (${lang.toUpperCase()})</label>
        <textarea rows="4" id="adm-pg-mosque" class="form-control">${escapeHtml(htmlToPlain(pickLang(STORE.staticPages.mosque, lang)))}</textarea>
      </div>
      <button type="button" class="btn btn-primary" id="adm-save-pages">${escapeHtml(L.savePages)}</button>
    `;

    document.getElementById("adm-save-vis").addEventListener("click", () => {
      STORE.visibility = {
        ticker: document.getElementById("vis-ticker").checked,
        currency: document.getElementById("vis-currency").checked,
        wisdom: document.getElementById("vis-wisdom").checked,
        quickIcons: document.getElementById("vis-icons").checked,
        pillars: document.getElementById("vis-pillars").checked,
        news: document.getElementById("vis-news").checked
      };
      saveStore();
      const st = document.getElementById("adm-comm-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("savedOk"); }
    });

    document.getElementById("adm-save-comm").addEventListener("click", async () => {
      const st = document.getElementById("adm-comm-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("translating"); }

      const newSecTitle = document.getElementById("adm-cs-title").value.trim();
      const newSecSub = document.getElementById("adm-cs-sub").value.trim();
      if (newSecTitle && newSecTitle !== pickLang(cs.title, lang)) {
        cs.title = await autoTranslateToAllLangs(newSecTitle, lang);
      }
      if (newSecSub && newSecSub !== pickLang(cs.subtitle, lang)) {
        cs.subtitle = await autoTranslateToAllLangs(newSecSub, lang);
      }

      for (let idx = 0; idx < (cs.pillars || []).length; idx++) {
        const pl = cs.pillars[idx];
        pl.visible = box.querySelector(`.adm-pl-vis[data-idx="${idx}"]`).checked;
        pl.icon = box.querySelector(`.adm-pl-icon[data-idx="${idx}"]`).value;
        pl.modalTarget = box.querySelector(`.adm-pl-target[data-idx="${idx}"]`).value;

        const nt = box.querySelector(`.adm-pl-title[data-idx="${idx}"]`).value.trim();
        const nd = box.querySelector(`.adm-pl-desc[data-idx="${idx}"]`).value.trim();
        const nb = box.querySelector(`.adm-pl-btn[data-idx="${idx}"]`).value.trim();

        if (nt && nt !== pickLang(pl.title, lang)) pl.title = await autoTranslateToAllLangs(nt, lang);
        if (nd && nd !== pickLang(pl.desc, lang)) pl.desc = await autoTranslateToAllLangs(nd, lang);
        if (nb && nb !== pickLang(pl.btnLabel, lang)) pl.btnLabel = await autoTranslateToAllLangs(nb, lang);
      }

      saveStore();
      renderAdmCommunity();
      const st2 = document.getElementById("adm-comm-status");
      if (st2) { st2.style.display = "block"; st2.textContent = tAdm("savedOk"); }
    });

    document.getElementById("adm-save-pages").addEventListener("click", async () => {
      const st = document.getElementById("adm-comm-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("translating"); }
      const abTxt = document.getElementById("adm-pg-about").value.trim();
      const moTxt = document.getElementById("adm-pg-mosque").value.trim();
      if (abTxt) {
        const trAb = await autoTranslateToAllLangs(abTxt, lang);
        const abObj = {};
        LANGS.forEach(l => { abObj[l] = plainToHtml(trAb[l]); });
        STORE.staticPages.about = abObj;
      }
      if (moTxt) {
        const trMo = await autoTranslateToAllLangs(moTxt, lang);
        const moObj = {};
        LANGS.forEach(l => { moObj[l] = plainToHtml(trMo[l]); });
        STORE.staticPages.mosque = moObj;
      }
      saveStore();
      if (st) { st.style.display = "block"; st.textContent = tAdm("savedOk"); }
    });
  }

  // ---- TAB 7: BOARD (WITH BIO), DONATIONS (VIPPS/BANK/QR) & SITE CONSTANTS ----
  function renderAdmSettings() {
    const box = document.getElementById("adm-settings");
    if (!box) return;
    const lang = getLang();
    const s = STORE.settings;
    const editB = editingBoardId ? STORE.board.find(b => b.id === editingBoardId) : null;

    const boardRows = (STORE.board || []).map(b => `
      <tr>
        <td><strong>${escapeHtml(pickLang(b.name, lang))}</strong></td>
        <td>${escapeHtml(pickLang(b.roleBadge, lang))}</td>
        <td>${escapeHtml(b.email)}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm adm-edit-board" data-id="${b.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-board" data-id="${b.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const catPills = (s.newsCategories || []).map(c => `
      <span class="filter-pill" style="display:inline-flex;align-items:center;gap:6px;">
        ${escapeHtml(pickLang(c.labels, lang))} (${c.key})
        <button type="button" class="adm-del-cat" data-key="${c.key}" style="border:none;background:none;color:var(--danger);cursor:pointer;font-weight:900;">&times;</button>
      </span>
    `).join("");

    box.innerHTML = `
      <!-- 1. Donations -->
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("donateMgrHead"))}</h4>
      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(tAdm("lblVippsNum"))}</label><input type="text" id="set-vipps" class="form-control" value="${escapeHtml(s.vippsNumber || "")}" placeholder="123456" /></div>
        <div class="form-group"><label>${lang === "ar" ? "كود / رابط Vipps (QR أو رابط الدفع المباشر)" : "Vipps-kode / betalingslenke (QR / URL)"}</label><input type="text" id="set-vipps-code" class="form-control" value="${escapeHtml(s.vippsCode || "")}" placeholder="https://qr.vipps.no/... / #123456" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblBankAcc"))}</label><input type="text" id="set-bank" class="form-control" value="${escapeHtml(s.bankAccount || "")}" /></div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblVippsQr"))}</label>
          <input type="file" id="set-vipps-qr" accept="image/*" class="form-control" />
          ${s.vippsQrImage ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${s.vippsQrImage}" style="width:76px;height:76px;object-fit:contain;border:1px solid var(--border);border-radius:8px;" /><button type="button" id="set-clear-vipps-qr" class="btn btn-danger btn-sm">&times;</button></div>` : ""}
        </div>
      </div>

      <hr style="margin:18px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 2. Site Constants, News Categories, Tawkit & BankID -->
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("constantsHead"))}</h4>
      <div class="filter-pills">${catPills}</div>
      <div style="display:flex;gap:8px;margin-bottom:14px;">
        <input type="text" id="set-new-cat" class="form-control" placeholder="${escapeHtml(tAdm("lblNewCat"))}" />
        <button type="button" class="btn btn-outline btn-sm" id="set-add-cat">${escapeHtml(tAdm("btnAddCat"))}</button>
      </div>

      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(tAdm("lblCarouselSec"))}</label><input type="number" id="set-carousel-sec" class="form-control" min="5" max="180" value="${s.carouselIntervalSec || 40}" /></div>
        <div class="form-group"><label>${lang === "ar" ? "مدة دورة شريط الأخبار بالثواني (كلما زاد الرقم أصبح أبطأ)" : "Nyhetsstripe-varighet (sekunder – høyere = saktere)"}</label><input type="number" id="set-ticker-sec" class="form-control" min="25" max="180" value="${s.tickerSpeedSec || 72}" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblTawkitImport"))}</label><input type="file" id="set-tawkit-file" accept=".csv,.json" class="form-control" /></div>
        <div class="form-group"><label>${lang === "ar" ? "وضع تسجيل الدخول BankID" : "BankID-modus"}</label>
          <select id="set-bankid-mode" class="form-control">
            <option value="demo" ${s.bankIdLiveMode !== "live" ? "selected" : ""}>${lang === "ar" ? "تجريبي / محلي (التحقق من الرقم الوطني)" : "Demo / Lokal (Fødselsnummer)"}</option>
            <option value="live" ${s.bankIdLiveMode === "live" ? "selected" : ""}>${lang === "ar" ? "حقيقي (BankID Norge OIDC Redirect)" : "Produksjon (Ekte BankID OIDC Redirect)"}</option>
          </select>
        </div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblBankIdIssuer"))}</label><input type="text" id="set-bankid-issuer" class="form-control" value="${escapeHtml(s.bankIdIssuerUrl || "")}" placeholder="https://id.signicat.com/auth/open" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblBankIdClient"))}</label><input type="text" id="set-bankid-client" class="form-control" value="${escapeHtml(s.bankIdClientId || "")}" /></div>
        <div class="form-group"><label>${lang === "ar" ? "رابط العودة BankID Redirect / Callback URL" : "BankID Redirect / Callback URL"}</label><input type="url" id="set-bankid-redirect" class="form-control" value="${escapeHtml(s.bankIdRedirectUri || "")}" placeholder="https://norkultursenter.no/api/bankid-callback" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblSmsApi"))}</label><input type="url" id="set-sms-api" class="form-control" value="${escapeHtml(s.smsGatewayUrl || "")}" /></div>
      </div>
      <button type="button" class="btn btn-primary" id="set-save-all">${escapeHtml(tAdm("btnSaveSettings"))}</button>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 3. Board of Directors Manager (with Qualifications & Experience Bio) -->
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("boardMgrHead"))}</h4>
      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(tAdm("colName"))} (${lang.toUpperCase()})</label><input type="text" id="bm-name" class="form-control" value="${editB ? escapeHtml(pickLang(editB.name, lang)) : ""}" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblRole"))} (${lang.toUpperCase()})</label><input type="text" id="bm-role" class="form-control" value="${editB ? escapeHtml(pickLang(editB.roleBadge, lang)) : ""}" /></div>
        <div class="form-group"><label>${escapeHtml(tMain("lblEmail"))}</label><input type="email" id="bm-email" class="form-control" value="${editB ? escapeHtml(editB.email) : "post@norkultursenter.no"}" /></div>
        <div class="form-group"><label>${escapeHtml(tMain("lblPhone"))}</label><input type="text" id="bm-phone" class="form-control" value="${editB ? escapeHtml(editB.phone || "") : ""}" /></div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblBio"))} (${lang.toUpperCase()})</label>
        <textarea id="bm-bio" rows="3" class="form-control">${editB ? escapeHtml(pickLang(editB.bio, lang)) : ""}</textarea>
      </div>
      <button type="button" class="btn btn-gold btn-sm" id="bm-save">${escapeHtml(tAdm("btnAddBoard"))}</button>

      <div class="table-responsive" style="margin-top:12px;">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(tAdm("colName"))}</th><th>${escapeHtml(tAdm("lblRole"))}</th><th>${escapeHtml(tMain("lblEmail"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${boardRows}</tbody>
        </table>
      </div>
    `;

    document.getElementById("set-vipps-qr").addEventListener("change", (e) => {
      if (!e.target.files[0]) return;
      const r = new FileReader();
      r.onload = (ev) => { STORE.settings.vippsQrImage = ev.target.result; saveStore(); renderAdmSettings(); };
      r.readAsDataURL(e.target.files[0]);
    });

    document.getElementById("set-tawkit-file").addEventListener("change", (e) => {
      if (e.target.files[0] && window.TawkitEngine) {
        window.TawkitEngine.importFile(e.target.files[0], (cnt) => {
          alert(`Tawkit oppdatert (${cnt} dager).`);
          if (typeof window.NKS_REFRESH_UI === "function") window.NKS_REFRESH_UI();
        });
      }
    });

    document.getElementById("set-add-cat").addEventListener("click", async () => {
      const name = document.getElementById("set-new-cat").value.trim();
      if (!name) return;
      const key = name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || ("cat_" + Date.now());
      const labels = await autoTranslateToAllLangs(name, lang);
      STORE.settings.newsCategories.push({ key, labels });
      saveStore(); renderAdmSettings();
    });

    box.querySelectorAll(".adm-del-cat").forEach(b => b.addEventListener("click", () => {
      STORE.settings.newsCategories = STORE.settings.newsCategories.filter(c => c.key !== b.dataset.key);
      saveStore(); renderAdmSettings();
    }));

    const clrQr = document.getElementById("set-clear-vipps-qr");
    if (clrQr) clrQr.addEventListener("click", () => { STORE.settings.vippsQrImage = ""; saveStore(); renderAdmSettings(); });

    document.getElementById("set-save-all").addEventListener("click", () => {
      STORE.settings.vippsNumber = document.getElementById("set-vipps").value.trim();
      STORE.settings.vippsCode = document.getElementById("set-vipps-code").value.trim();
      STORE.settings.bankAccount = document.getElementById("set-bank").value.trim();
      STORE.settings.carouselIntervalSec = Math.max(5, Number(document.getElementById("set-carousel-sec").value) || 40);
      STORE.settings.tickerSpeedSec = Math.max(25, Number(document.getElementById("set-ticker-sec").value) || 72);
      STORE.settings.bankIdLiveMode = document.getElementById("set-bankid-mode").value;
      STORE.settings.bankIdIssuerUrl = document.getElementById("set-bankid-issuer").value.trim();
      STORE.settings.bankIdClientId = document.getElementById("set-bankid-client").value.trim();
      STORE.settings.bankIdRedirectUri = document.getElementById("set-bankid-redirect").value.trim();
      STORE.settings.smsGatewayUrl = document.getElementById("set-sms-api").value.trim();
      saveStore();
      alert(tAdm("savedOk"));
    });

    document.getElementById("bm-save").addEventListener("click", async () => {
      const nm = document.getElementById("bm-name").value.trim();
      const rl = document.getElementById("bm-role").value.trim();
      const bi = document.getElementById("bm-bio").value.trim();
      if (!nm) return;
      const [trName, trRole, trBio] = await Promise.all([
        autoTranslateToAllLangs(nm, lang),
        autoTranslateToAllLangs(rl || nm, lang),
        autoTranslateToAllLangs(bi, lang)
      ]);
      const rec = {
        id: editingBoardId || ("b_" + Date.now()),
        name: trName,
        roleBadge: trRole,
        email: document.getElementById("bm-email").value.trim() || "post@norkultursenter.no",
        phone: document.getElementById("bm-phone").value.trim(),
        bio: trBio
      };
      if (editingBoardId) {
        const i = STORE.board.findIndex(b => b.id === editingBoardId);
        if (i >= 0) STORE.board[i] = rec;
      } else {
        STORE.board.push(rec);
      }
      editingBoardId = null;
      saveStore(); renderAdmSettings();
    });

    box.querySelectorAll(".adm-edit-board").forEach(b => b.addEventListener("click", () => {
      editingBoardId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-del-board").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      STORE.board = STORE.board.filter(x => x.id !== b.dataset.id);
      saveStore(); renderAdmSettings();
    }));
  }

  // =========================================================================
  // BIND ALL AUTH & ADMIN EVENTS RELIABLY (Delegated + Direct + Keyboard)
  // =========================================================================
  function bindAdminEvents() {
    // Delegated click listener ensures #admin-lock-btn ALWAYS works regardless of load order
    document.addEventListener("click", (e) => {
      const lockBtn = e.target.closest("#admin-lock-btn");
      if (lockBtn) {
        e.preventDefault();
        handleAdminEntry();
        return;
      }
      const tabBtn = e.target.closest(".admin-tab-btn[data-adm-tab]");
      if (tabBtn) {
        captureNewsDraftFromDom();
        const target = tabBtn.dataset.admTab;
        document.querySelectorAll("#admin-tabs .admin-tab-btn").forEach(b => b.classList.toggle("active", b === tabBtn));
        document.querySelectorAll(".admin-panel-section").forEach(sec => sec.classList.toggle("active", sec.id === target));
        // Only render the newly opened tab if empty (preserves all typed drafts across every tab!)
        const secEl = document.getElementById(target);
        if (secEl && !secEl.innerHTML.trim()) {
          renderAdminPanel();
        }
      }
    });

    // Keyboard shortcut Ctrl + Shift + A
    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
        e.preventDefault();
        handleAdminEntry();
      }
    });

    // Login Form (Admin / acct1977)
    const loginForm = document.getElementById("admin-login-form");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const u = (document.getElementById("admin-user").value || "").trim();
        const p = (document.getElementById("admin-pass").value || "").trim();
        const err = document.getElementById("admin-login-error");
        if (u.toLowerCase() === "admin" && (p === "acct1977" || p === "Øacct1977")) {
          sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
          closeModalById("modal-admin-login");
          renderAdminPanel();
          openModalById("modal-admin-panel");
        } else if (err) {
          err.style.display = "block";
          err.textContent = tAdm("wrongCreds");
        }
      });
    }

    const cloudPushBtn = document.getElementById("btn-admin-cloud-push");
    if (cloudPushBtn) {
      cloudPushBtn.addEventListener("click", () => {
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushAll === "function") {
          window.NKS_FIREBASE.pushAll(true);
        }
      });
    }

    const publishBtn = document.getElementById("btn-admin-export-publish");
    if (publishBtn) {
      publishBtn.addEventListener("click", () => {
        const nowIso = new Date().toISOString();
        STORE._publishedAt = nowIso;
        saveStore();
        // GDPR-safe public payload: excludes private member personal IDs (fnr/phone/address)
        const payload = {
          publishedAt: nowIso,
          news: STORE.news || [],
          ticker: STORE.ticker || [],
          customWisdom: STORE.customWisdom || [],
          quranSchool: STORE.quranSchool || {},
          gallery: STORE.gallery || {},
          board: STORE.board || [],
          settings: STORE.settings || {},
          communitySection: STORE.communitySection || buildDefaultCommunitySection(),
          visibility: STORE.visibility || buildDefaultVisibility(),
          staticPages: STORE.staticPages || {}
        };
        const fileText =
          "/* Published from Nor Kultursenter Admin Panel — Upload to js/site-data.js so all phones & visitors see updates */\n" +
          "window.NKS_PUBLISHED_DATA = " + JSON.stringify(payload, null, 2) + ";\n";
        const blob = new Blob([fileText], { type: "application/javascript;charset=utf-8;" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "site-data.js";
        a.click();
        const isAr = getLang() === "ar";
        alert(isAr
          ? "تم تنزيل ملف site-data.js بنجاح! ارفعه داخل مجلد js/ في الاستضافة أو GitHub ليظهر كل ما أضفته تلقائياً على جميع الهواتف والأجهزة."
          : "site-data.js lastet ned! Last filen opp i js/-mappen på webhotellet/GitHub slik at alle mobiler og besøkende ser oppdateringene.");
      });
    }

    const logoutBtn = document.getElementById("btn-admin-logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        closeModalById("modal-admin-panel");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAdminEvents);
  } else {
    bindAdminEvents();
  }

  // Expose global store, utils, and admin refresh API for app.js
  window.NKS_STORE = {
    get: () => STORE,
    save: saveStore,
    applyCloudUpdate,
    addMember: (member) => {
      STORE.members = STORE.members || [];
      const existingIdx = STORE.members.findIndex(m => m.fnr && m.fnr === member.fnr);
      if (existingIdx >= 0) {
        STORE.members[existingIdx] = { ...STORE.members[existingIdx], ...member, status: "active" };
      } else {
        STORE.members.unshift(member);
      }
      saveStore(true);
    },
    withdrawMember: (fnr, reason) => {
      const clean = String(fnr || "").replace(/\D/g, "");
      const m = (STORE.members || []).find(x => x.fnr === clean);
      if (m) {
        m.status = "withdrawn";
        m.withdrawnAt = new Date().toISOString().slice(0, 10);
        m.withdrawReason = reason || "";
      } else {
        STORE.members.unshift({
          id: "w_" + Date.now(), firstName: "Utmeldt", lastName: "Medlem",
          fnr: clean, phone: "", email: "", address: "", group: "all",
          status: "withdrawn", withdrawnAt: new Date().toISOString().slice(0, 10), withdrawReason: reason || ""
        });
      }
      saveStore(true);
    }
  };

  window.NKS_UTILS = {
    LANGS, getLang, tMain, tAdm, pickLang, escapeHtml,
    parseNorwegianFnr, isAtLeast18, wasRegisteredBefore15,
    normalizeNorwayPhone, applyLogoWatermark, autoTranslateToAllLangs
  };

  window.NKS_ADMIN = {
    open: handleAdminEntry,
    hasUnsavedDraft: hasUnsavedNewsDraft,
    refreshLanguage: () => {
      if (isLoggedIn()) {
        captureNewsDraftFromDom();
        renderAdminPanel();
      }
    },
    refresh: () => {
      // Never wipe active admin inputs during background sync; only update header badge!
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.refreshBadge === "function") {
        window.NKS_FIREBASE.refreshBadge();
      }
    }
  };
})();
