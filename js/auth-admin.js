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
  const ADMIN_USER_SESSION_KEY = "nks_admin_session_user";

  const ADMIN_I18N = {"nb": {"wrongCreds": "Feil brukernavn eller passord.", "autoTransBtn": "🌐 Oversett automatisk til alle 7 språk", "translating": "Oversetter til alle 7 språk...", "transDone": "Oversatt og fylt ut for alle 7 språk! Du kan justere tekstene før lagring.", "savedOk": "Lagret og oppdatert på nettstedet!", "confirmDel": "Er du sikker på at du vil slette dette elementet?", "addNewsHead": "Legg til / Rediger nyhet eller aktivitet", "publishedNewsHead": "Publiserte nyheter & aktiviteter (klikk Rediger for å endre tekst/bilder)", "lblTitle": "Tittel", "lblExcerpt": "Kort sammendrag", "lblBody": "Fulltekst (bruk [IMG1], [IMG2] for å plassere bilder midt i teksten)", "lblCat": "Kategori", "lblDate": "Dato", "lblCoverImg": "Hovedbilde (vannmerke legges automatisk øverst til venstre)", "lblInlineImgs": "Bilder inne i teksten (slik som iHarstad)", "btnAddInline": "+ Legg til bilde i teksten", "lblPdf": "PDF-vedlegg (valgfritt – kan åpnes og lastes ned)", "btnPublish": "Publiser / Lagre nyhet", "btnNewItem": "+ Nytt innlegg", "tickerHead": "Administrer nyhetsstripe (varighet & alle 7 språk)", "lblTickerText": "Kunngjøringstekst", "lblStartDate": "Vis fra dato", "lblEndDate": "Vis til dato", "lblActive": "Aktiv", "knightHead": "Månedens Ridder (Fares al-Shahr) – Koranskolen", "lblStudentName": "Barnets navn", "lblMonth": "Måned / År", "lblPhoto": "Bilde (last opp)", "lblEncouragement": "Oppmuntrende tekst", "btnArchiveKnight": "Lagre & flytt forrige til arkiv", "quranInfoHead": "Beskrivelse & timeplan – Koranskolen", "lblSchedule": "Tidspunkt & sted", "galleryPhotoHead": "Legg til bilde i bildealbum (6 kategorier + vannmerke)", "galleryVideoHead": "Legg til video i videogalleri (YouTube / MP4)", "lblCaption": "Bildetekst / Tittel", "lblVideoUrl": "YouTube-lenke eller MP4-URL", "btnAddPhoto": "+ Last opp bilde", "btnAddVideo": "+ Legg til video", "membersHead": "Medlemsregister – Søk, import, eksport & 15-årsrapport", "btnAddMember": "+ Legg til medlem", "colName": "Navn", "colFnr": "Fødselsnr.", "colAge": "Alder nå / ved reg.", "colPhone": "Telefon", "colAddress": "Adresse", "colGroup": "Gruppe", "colStatus": "Status", "colActions": "Handlinger", "statusActive": "Aktiv", "statusWithdrawn": "Utmeldt", "needs15Confirm": "Trenger 15-års bekreftelse", "confirmed15": "Bekreftet", "markConfirmed": "Bekreft 15+", "importDone": "Importerte medlemmer:", "smsHead": "Utsending av gruppe-SMS til medlemmer & komiteer", "lblTargetGroup": "Velg mottakergruppe", "lblSmsMsg": "SMS-melding", "lblRecipients": "Gyldige telefonnumre (+47):", "btnExportSms": "Eksporter SMS-liste (CSV)", "btnSendSms": "Send via SMS-gateway", "smsGatewayNote": "Når SMS-kreditt kjøpes (f.eks. Sveve, Link Mobility eller Twilio), legg inn API-URL i Konstanter for direkte utsending.", "smsReadyMsg": "Klar for utsending til valgt gruppe! CSV/API-data generert.", "boardMgrHead": "Administrer styremedlemmer (med kvalifikasjoner & erfaring)", "lblRole": "Rolle / Verv", "lblBio": "Kvalifikasjoner og erfaring", "btnAddBoard": "+ Lagre styremedlem", "donateMgrHead": "Donasjoner – Vipps, bankkonto & QR-kode", "lblVippsNum": "Vipps-nummer", "lblBankAcc": "Bankkontonummer", "lblVippsQr": "Vipps QR-kode (bilde)", "constantsHead": "Nettstedets konstanter, kategorier, Tawkit & BankID", "lblNewCat": "Ny nyhetskategori (navn)", "btnAddCat": "+ Legg til kategori", "lblCarouselSec": "Bildegalleri-intervall (sekunder)", "lblTawkitImport": "Importer Tawkit bønnetider (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Lagre alle innstillinger"}, "en": {"wrongCreds": "Invalid username or password.", "autoTransBtn": "🌐 Auto-translate to all 7 languages", "translating": "Translating to all 7 languages...", "transDone": "Translated across all 7 languages! You may fine-tune before saving.", "savedOk": "Saved and updated live on the website!", "confirmDel": "Are you sure you want to delete this item?", "addNewsHead": "Add / Edit News or Activity", "publishedNewsHead": "Published News & Activities (click Edit to update text/images)", "lblTitle": "Title", "lblExcerpt": "Short Summary", "lblBody": "Full Article Text (use [IMG1], [IMG2] to place photos inline between paragraphs)", "lblCat": "Category", "lblDate": "Date", "lblCoverImg": "Main Image (top-left NKS watermark applied automatically)", "lblInlineImgs": "Inline Images Inside Text (editorial layout)", "btnAddInline": "+ Add Inline Image", "lblPdf": "PDF Attachment (optional – viewable & downloadable)", "btnPublish": "Publish / Save Article", "btnNewItem": "+ New Post", "tickerHead": "Manage News Ticker (Duration & All 7 Languages)", "lblTickerText": "Announcement Text", "lblStartDate": "Display From Date", "lblEndDate": "Display Until Date", "lblActive": "Active", "knightHead": "Knight of the Month – Quran School", "lblStudentName": "Child's Name", "lblMonth": "Month / Year", "lblPhoto": "Photo (upload)", "lblEncouragement": "Encouraging Message", "btnArchiveKnight": "Save & Archive Previous", "quranInfoHead": "Quran School Description & Schedule", "lblSchedule": "Time & Location", "galleryPhotoHead": "Add Photo to Album (6 Categories + Watermark)", "galleryVideoHead": "Add Video to Gallery (YouTube / MP4)", "lblCaption": "Caption / Title", "lblVideoUrl": "YouTube Link or MP4 URL", "btnAddPhoto": "+ Upload Photo", "btnAddVideo": "+ Add Video", "membersHead": "Members Registry – Search, Import, Export & Under-15 Report", "btnAddMember": "+ Add Member", "colName": "Name", "colFnr": "National ID", "colAge": "Age Now / At Reg.", "colPhone": "Phone", "colAddress": "Address", "colGroup": "Group", "colStatus": "Status", "colActions": "Actions", "statusActive": "Active", "statusWithdrawn": "Withdrawn", "needs15Confirm": "Needs Age-15 Confirmation", "confirmed15": "Confirmed", "markConfirmed": "Confirm 15+", "importDone": "Imported members:", "smsHead": "Bulk SMS Dispatch to Members & Committees", "lblTargetGroup": "Select Recipient Group", "lblSmsMsg": "SMS Message", "lblRecipients": "Valid Phone Numbers (+47):", "btnExportSms": "Export SMS Batch (CSV)", "btnSendSms": "Send via SMS Gateway", "smsGatewayNote": "Once SMS credits are purchased (e.g. Sveve, Link Mobility, Twilio), configure the API URL in Constants for direct sending.", "smsReadyMsg": "Ready for dispatch to selected group! Batch prepared.", "boardMgrHead": "Manage Board Members (with Qualifications & Experience)", "lblRole": "Role / Position", "lblBio": "Qualifications & Experience", "btnAddBoard": "+ Save Board Member", "donateMgrHead": "Donations – Vipps, Bank Account & QR Code", "lblVippsNum": "Vipps Number", "lblBankAcc": "Bank Account Number", "lblVippsQr": "Vipps QR Code (image)", "constantsHead": "Site Constants, Categories, Tawkit & BankID", "lblNewCat": "New News Category (name)", "btnAddCat": "+ Add Category", "lblCarouselSec": "Hero Carousel Interval (seconds)", "lblTawkitImport": "Import Tawkit Prayer Times (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Save All Settings"}, "ar": {"wrongCreds": "اسم المستخدم أو كلمة المرور غير صحيحة.", "autoTransBtn": "🌐 ترجمة تلقائية لجميع اللغات السبع", "translating": "جارٍ الترجمة إلى جميع اللغات السبع...", "transDone": "تمت الترجمة وتعبئة جميع اللغات السبع! يمكنك مراجعتها قبل الحفظ.", "savedOk": "تم الحفظ وتحديث الموقع بنجاح!", "confirmDel": "هل أنت متأكد من حذف هذا العنصر؟", "addNewsHead": "إضافة / تعديل خبر أو نشاط", "publishedNewsHead": "الأخبار والأنشطة المنشورة (اضغط تعديل لتغيير النص أو الصور)", "lblTitle": "عنوان الخبر أو النشاط", "lblExcerpt": "ملخص قصير", "lblBody": "نص الخبر الكامل (استخدم [IMG1] و [IMG2] لوضع صور بين فقرات النص)", "lblCat": "التصنيف", "lblDate": "التاريخ", "lblCoverImg": "الصورة الرئيسية (يُضاف الشعار المائي الصغير أعلى اليسار تلقائياً)", "lblInlineImgs": "صور إضافية بين النص (بأسلوب صحيفة iHarstad)", "btnAddInline": "+ إضافة صورة بين النص", "lblPdf": "مرفق PDF (اختياري – قابل للفتح والتنزيل)", "btnPublish": "نشر / حفظ التعديلات", "btnNewItem": "+ إضافة خبر جديد", "tickerHead": "إدارة شريط الأخبار المتحرك (تحديد فترة العرض واللغات السبع)", "lblTickerText": "نص الإعلان في الشريط", "lblStartDate": "عرض من تاريخ", "lblEndDate": "عرض حتى تاريخ", "lblActive": "مفعّل", "knightHead": "ركن «فارس الشهر» – مدرسة القرآن الكريم", "lblStudentName": "اسم الطفل", "lblMonth": "الشهر / السنة", "lblPhoto": "صورة الطفل", "lblEncouragement": "الكلمة التشجيعية للطفل", "btnArchiveKnight": "حفظ ونقل الفارس السابق للأرشيف", "quranInfoHead": "نبذة ومواعيد مدرسة القرآن الكريم", "lblSchedule": "الأوقات والمكان", "galleryPhotoHead": "إضافة صورة لألبوم الصور (6 تصنيفات + وسم مائي)", "galleryVideoHead": "إضافة فيديو لمعرض الفيديوهات (YouTube / MP4)", "lblCaption": "وصف / عنوان", "lblVideoUrl": "رابط يوتيوب أو فيديو MP4", "btnAddPhoto": "+ رفع صورة للألبوم", "btnAddVideo": "+ إضافة فيديو", "membersHead": "إدارة الأعضاء – البحث، استيراد Excel، الطباعة وتقرير ما قبل 15 سنة", "btnAddMember": "+ إضافة عضو يدوياً", "colName": "الاسم", "colFnr": "الرقم الوطني", "colAge": "العمر الآن / عند التسجيل", "colPhone": "الهاتف", "colAddress": "العنوان", "colGroup": "المجموعة", "colStatus": "الحالة", "colActions": "إجراءات", "statusActive": "فعّال", "statusWithdrawn": "منسحب", "needs15Confirm": "يحتاج طلب تأكيد (سُجّل قبل 15)", "confirmed15": "مؤكّد", "markConfirmed": "تأكيد العضوية", "importDone": "عدد الأعضاء المستوردين:", "smsHead": "إرسال رسائل نصية جماعية (SMS) للأعضاء واللجان ومجلس الإدارة", "lblTargetGroup": "اختر المجموعة المستهدفة", "lblSmsMsg": "نص الرسالة النصية", "lblRecipients": "أرقام الهواتف الصحيحة (+47):", "btnExportSms": "تصدير أرقام الدفعة (CSV)", "btnSendSms": "إرسال عبر بوابة الرسائل", "smsGatewayNote": "عند شراء رصيد رسائل من شركة اتصالات (مثل Sveve أو Link Mobility أو Twilio)، أدخل رابط البوابة في صفحة الثوابت للإرسال المباشر.", "smsReadyMsg": "تم تجهيز أرقام المجموعة بصيغة صحيحة وجاهزة للإرسال!", "boardMgrHead": "إدارة أعضاء مجلس الإدارة (البيانات، التواصل، المؤهلات والخبرات)", "lblRole": "المنصب / الصفة", "lblBio": "نبذة عن المؤهلات والخبرات", "btnAddBoard": "+ حفظ عضو المجلس", "donateMgrHead": "بيانات التبرع – Vipps، الحساب البنكي ورمز QR", "lblVippsNum": "رقم Vipps", "lblBankAcc": "رقم الحساب البنكي", "lblVippsQr": "صورة رمز Vipps (QR)", "constantsHead": "صفحة ثوابت الموقع والتصنيفات ومواقيت Tawkit و BankID", "lblNewCat": "إضافة تصنيف جديد للأخبار", "btnAddCat": "+ إضافة تصنيف", "lblCarouselSec": "مدة انتقال المعرض الرئيسي (ثانية)", "lblTawkitImport": "استيراد جدول Tawkit (CSV/JSON)", "lblBankIdIssuer": "رابط مزوّد BankID OIDC", "lblBankIdClient": "معرّف تطبيق BankID Client ID", "lblSmsApi": "رابط بوابة الرسائل SMS Gateway API", "btnSaveSettings": "حفظ كافة الثوابت والإعدادات"}, "ur": {"wrongCreds": "غلط صارف نام یا پاس ورڈ۔", "autoTransBtn": "🌐 تمام 7 زبانوں میں خودکار ترجمہ کریں", "translating": "تمام 7 زبانوں میں ترجمہ ہو رہا ہے...", "transDone": "تمام 7 زبانوں میں ترجمہ مکمل ہو گیا!", "savedOk": "تبدیلیاں محفوظ ہو گئیں!", "confirmDel": "کیا آپ واقعی یہ آئٹم حذف کرنا چاہتے ہیں؟", "addNewsHead": "خبر یا سرگرمی شامل / ترمیم کریں", "publishedNewsHead": "شائع شدہ خبریں اور سرگرمیاں", "lblTitle": "عنوان", "lblExcerpt": "مختصر خلاصہ", "lblBody": "مکمل متن (تصاویر کے لیے [IMG1]، [IMG2] استعمال کریں)", "lblCat": "زمرہ", "lblDate": "تاریخ", "lblCoverImg": "مرکزی تصویر (اوپر بائیں واٹر مارک خودکار شامل ہوگا)", "lblInlineImgs": "متن کے درمیان اضافی تصاویر", "btnAddInline": "+ متن میں تصویر شامل کریں", "lblPdf": "PDF فائل (اختیاری)", "btnPublish": "محفوظ / شائع کریں", "btnNewItem": "+ نئی پوسٹ", "tickerHead": "نیوز ٹکر (مدت اور تمام 7 زبانیں)", "lblTickerText": "اعلان کا متن", "lblStartDate": "شروع کی تاریخ", "lblEndDate": "اختتام کی تاریخ", "lblActive": "فعال", "knightHead": "مہینے کا ستارہ – قرآن اسکول", "lblStudentName": "بچے کا نام", "lblMonth": "مہینہ / سال", "lblPhoto": "تصویر", "lblEncouragement": "حوصلہ افزا پیغام", "btnArchiveKnight": "محفوظ کریں اور گزشتہ کو آرکائیو کریں", "quranInfoHead": "قرآن اسکول کی تفصیل اور اوقات", "lblSchedule": "اوقات اور مقام", "galleryPhotoHead": "فوٹو البم میں تصویر شامل کریں (6 زمرے)", "galleryVideoHead": "ویڈیو گیلری میں ویڈیو شامل کریں", "lblCaption": "تفصیل / عنوان", "lblVideoUrl": "YouTube یا MP4 لنک", "btnAddPhoto": "+ تصویر اپ لوڈ کریں", "btnAddVideo": "+ ویڈیو شامل کریں", "membersHead": "ارکان رجسٹر – تلاش، امپورٹ، پرنٹ اور 15 سال رپورٹ", "btnAddMember": "+ رکن شامل کریں", "colName": "نام", "colFnr": "شناختی نمبر", "colAge": "عمر (موجودہ / رجسٹریشن)", "colPhone": "فون", "colAddress": "پتہ", "colGroup": "گروپ", "colStatus": "حیثیت", "colActions": "عمل", "statusActive": "فعال", "statusWithdrawn": "دستبردار", "needs15Confirm": "15 سال تصدیق درکار", "confirmed15": "تصدیق شدہ", "markConfirmed": "تصدیق کریں", "importDone": "امپورٹ شدہ ارکان:", "smsHead": "ارکان اور کمیٹیوں کو گروپ ایس ایم ایس", "lblTargetGroup": "گروپ منتخب کریں", "lblSmsMsg": "ایس ایم ایس پیغام", "lblRecipients": "درست فون نمبرز (+47):", "btnExportSms": "CSV ایکسپورٹ کریں", "btnSendSms": "SMS گیٹ وے سے بھیجیں", "smsGatewayNote": "کریڈٹ خریدنے کے بعد SMS API URL ترتیبات میں شامل کریں۔", "smsReadyMsg": "گروپ ایس ایم ایس فہرست تیار ہے!", "boardMgrHead": "بورڈ ارکان (قابلیت، تجربہ اور رابطہ)", "lblRole": "عہدہ", "lblBio": "قابلیت اور تجربہ", "btnAddBoard": "+ بورڈ رکن محفوظ کریں", "donateMgrHead": "عطیات – Vipps، بینک اکاؤنٹ اور QR کوڈ", "lblVippsNum": "Vipps نمبر", "lblBankAcc": "بینک اکاؤنٹ نمبر", "lblVippsQr": "Vipps QR تصویر", "constantsHead": "سائٹ ترتیبات، زمرے، Tawkit اور BankID", "lblNewCat": "نیا زمرہ", "btnAddCat": "+ زمرہ شامل کریں", "lblCarouselSec": "سلائیڈر کا وقفہ (سیکنڈ)", "lblTawkitImport": "Tawkit فائل امپورٹ (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "تمام ترتیبات محفوظ کریں"}, "so": {"wrongCreds": "Magaca ama furaha sirta ahi ma saxna.", "autoTransBtn": "🌐 Si toos ah ugu turjun 7-da luqadood", "translating": "Waa la turjumayaa...", "transDone": "Waxaa loo turjumay dhammaan 7-da luqadood!", "savedOk": "Waa la kaydiyay oo bogga waa la cusboonaysiiyay!", "confirmDel": "Ma hubtaa inaad tirtirto?", "addNewsHead": "Ku dar / Wax ka beddel War ama Hawl", "publishedNewsHead": "Wararka & Hawlaha la daabacay", "lblTitle": "Cinwaanka", "lblExcerpt": "Soo koobid", "lblBody": "Qoraalka buuxa (isticmaal [IMG1], [IMG2] sawirrada dhexda)", "lblCat": "Qaybta", "lblDate": "Taariikhda", "lblCoverImg": "Sawirka koowaad (calaamadda NKS waa la saaraa)", "lblInlineImgs": "Sawirro dheeraad ah oo qoraalka dhexdiisa ah", "btnAddInline": "+ Ku dar sawir dhexda ah", "lblPdf": "Faylka PDF (ikhtiyaari)", "btnPublish": "Daabac / Kaydi", "btnNewItem": "+ War cusub", "tickerHead": "Maamul Xariijinta Wararka (Muddada & 7-da luqadood)", "lblTickerText": "Qoraalka ogeysiiska", "lblStartDate": "Laga bilaabo", "lblEndDate": "Ilaa taariikhda", "lblActive": "Shaqaynaya", "knightHead": "Geesiga Bisha – Dugsiga Quraanka", "lblStudentName": "Magaca ilmaha", "lblMonth": "Bisha / Sannadka", "lblPhoto": "Sawirka", "lblEncouragement": "Fariinta dhiirrigelinta", "btnArchiveKnight": "Kaydi & keydi kii hore", "quranInfoHead": "Faahfaahinta & Jadwalka Dugsiga Quraanka", "lblSchedule": "Waqtiga & Goobta", "galleryPhotoHead": "Ku dar sawir (6 qaybood + calaamad)", "galleryVideoHead": "Ku dar muuqaal (YouTube / MP4)", "lblCaption": "Sharaxaad / Cinwaan", "lblVideoUrl": "Linkiga YouTube ama MP4", "btnAddPhoto": "+ Soo geli sawir", "btnAddVideo": "+ Ku dar muuqaal", "membersHead": "Diiwaanka Xubnaha – Raadin, Excel & Warbixinta 15 sano", "btnAddMember": "+ Ku dar xubin", "colName": "Magaca", "colFnr": "Aqoonsiga", "colAge": "Da'da", "colPhone": "Telefoonka", "colAddress": "Ciwaanka", "colGroup": "Kooxda", "colStatus": "Xaaladda", "colActions": "Ficillo", "statusActive": "Firfircoon", "statusWithdrawn": "Ka baxay", "needs15Confirm": "U baahan xaqiijin 15+", "confirmed15": "La xaqiijiyay", "markConfirmed": "Xaqiiji", "importDone": "Xubnaha la soo geliyay:", "smsHead": "Diridda Fariin-wadareedka SMS", "lblTargetGroup": "Dooro kooxda", "lblSmsMsg": "Fariinta SMS", "lblRecipients": "Lambarrada saxda ah (+47):", "btnExportSms": "Dhoofi liiska SMS (CSV)", "btnSendSms": "Dir SMS", "smsGatewayNote": "Ku dar API URL ee SMS marka aad iibsato dhibcaha SMS.", "smsReadyMsg": "Liiska SMS waa diyaar!", "boardMgrHead": "Guddiga Maamulka (Aqoon & Khibrad)", "lblRole": "Xilka", "lblBio": "Aqoonta & Khibradda", "btnAddBoard": "+ Kaydi xubinta guddiga", "donateMgrHead": "Tabaruca – Vipps, Bangiga & QR", "lblVippsNum": "Lambarka Vipps", "lblBankAcc": "Koontada Bangiga", "lblVippsQr": "Sawirka QR Vipps", "constantsHead": "Goobta, Qaybaha, Tawkit & BankID", "lblNewCat": "Qayb warar cusub", "btnAddCat": "+ Ku dar qayb", "lblCarouselSec": "Waqtiga beddelka sawirrada (ilbiriqsi)", "lblTawkitImport": "Soo geli Tawkit (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Kaydi dhammaan"}, "tr": {"wrongCreds": "Hatalı kullanıcı adı veya şifre.", "autoTransBtn": "🌐 Tüm 7 dile otomatik çevir", "translating": "7 dile çevriliyor...", "transDone": "Tüm 7 dile çevrildi! Kaydetmeden önce düzenleyebilirsiniz.", "savedOk": "Kaydedildi ve sitede güncellendi!", "confirmDel": "Bu öğeyi silmek istediğinizden emin misiniz?", "addNewsHead": "Haber / Etkinlik Ekle veya Düzenle", "publishedNewsHead": "Yayınlanan Haberler & Etkinlikler", "lblTitle": "Başlık", "lblExcerpt": "Kısa Özet", "lblBody": "Tam Metin (metin içi görsel için [IMG1], [IMG2] kullanın)", "lblCat": "Kategori", "lblDate": "Tarih", "lblCoverImg": "Ana Görsel (sol üst filigran otomatik eklenir)", "lblInlineImgs": "Metin İçi Görseller", "btnAddInline": "+ Metin İçi Görsel Ekle", "lblPdf": "PDF Eki (isteğe bağlı)", "btnPublish": "Yayınla / Kaydet", "btnNewItem": "+ Yeni İçerik", "tickerHead": "Haber Bandı Yönetimi (Süre & 7 Dil)", "lblTickerText": "Duyuru Metni", "lblStartDate": "Başlangıç Tarihi", "lblEndDate": "Bitiş Tarihi", "lblActive": "Aktif", "knightHead": "Ayın Örnek Öğrencisi – Kur'an Okulu", "lblStudentName": "Öğrencinin Adı", "lblMonth": "Ay / Yıl", "lblPhoto": "Fotoğraf", "lblEncouragement": "Teşvik Mesajı", "btnArchiveKnight": "Kaydet & Öncekini Arşivle", "quranInfoHead": "Kur'an Okulu Açıklama & Program", "lblSchedule": "Saat ve Yer", "galleryPhotoHead": "Albüme Fotoğraf Ekle (6 Kategori + Filigran)", "galleryVideoHead": "Video Galerisine Ekle (YouTube / MP4)", "lblCaption": "Başlık / Açıklama", "lblVideoUrl": "YouTube veya MP4 Bağlantısı", "btnAddPhoto": "+ Fotoğraf Yükle", "btnAddVideo": "+ Video Ekle", "membersHead": "Üye Kayıtları – Arama, Excel & 15 Yaş Raporu", "btnAddMember": "+ Üye Ekle", "colName": "Ad Soyad", "colFnr": "Kimlik No", "colAge": "Yaş (Şimdi / Kayıt)", "colPhone": "Telefon", "colAddress": "Adres", "colGroup": "Grup", "colStatus": "Durum", "colActions": "İşlemler", "statusActive": "Aktif", "statusWithdrawn": "Ayrılmış", "needs15Confirm": "15+ Onayı Gerekli", "confirmed15": "Onaylandı", "markConfirmed": "Onayla", "importDone": "İçe aktarılan üye sayısı:", "smsHead": "Üyeler ve Komiteler İçin Toplu SMS", "lblTargetGroup": "Hedef Grup Seçin", "lblSmsMsg": "SMS Mesajı", "lblRecipients": "Geçerli Numaralar (+47):", "btnExportSms": "SMS Listesini Dışa Aktar (CSV)", "btnSendSms": "SMS Geçidi ile Gönder", "smsGatewayNote": "SMS kredisi satın alındığında Sabitler sekmesinden API URL'sini ekleyin.", "smsReadyMsg": "SMS grubu gönderime hazır!", "boardMgrHead": "Yönetim Kurulu (Nitelikler ve Deneyim)", "lblRole": "Görev", "lblBio": "Nitelikler ve Deneyim", "btnAddBoard": "+ Kurul Üyesini Kaydet", "donateMgrHead": "Bağış – Vipps, Banka Hesabı & QR Kodu", "lblVippsNum": "Vipps Numarası", "lblBankAcc": "Banka Hesap Numarası", "lblVippsQr": "Vipps QR Kodu (görsel)", "constantsHead": "Site Sabitleri, Kategoriler, Tawkit & BankID", "lblNewCat": "Yeni Haber Kategorisi", "btnAddCat": "+ Kategori Ekle", "lblCarouselSec": "Slayt Geçiş Süresi (saniye)", "lblTawkitImport": "Tawkit Vakit İçe Aktar (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Tüm Ayarları Kaydet"}, "ku": {"wrongCreds": "Navê bikarhêner an şîfre şaş e.", "autoTransBtn": "🌐 Bi xweber wergerîne hemû 7 zimanan", "translating": "Tê wergerandin...", "transDone": "Ji bo hemû 7 zimanan hat wergerandin!", "savedOk": "Hat tomarkirin û nûkirin!", "confirmDel": "Tu piştrast î ku dixwazî jê bibî?", "addNewsHead": "Nûçe / Çalakî Zêde bike an Biguherîne", "publishedNewsHead": "Nûçe & Çalakiyên Weşandî", "lblTitle": "Sernav", "lblExcerpt": "Kurte", "lblBody": "Nivîsa temam (ji bo wêneyên nav nivîsê [IMG1], [IMG2] bikar bîne)", "lblCat": "Beş", "lblDate": "Dîrok", "lblCoverImg": "Wêneyê Sereke (nîşana NKS li jor-çepê tê zêdekirin)", "lblInlineImgs": "Wêneyên Nav Nivîsê", "btnAddInline": "+ Wêne li nav nivîsê zêde bike", "lblPdf": "Pêveka PDF (bijarte)", "btnPublish": "Weşîne / Tomar bike", "btnNewItem": "+ Nûçeya nû", "tickerHead": "Şerîta Nûçeyan (Dem & 7 Ziman)", "lblTickerText": "Nivîsa daxuyaniyê", "lblStartDate": "Ji dîroka", "lblEndDate": "Heta dîroka", "lblActive": "Çalak", "knightHead": "Xwendekarê Mehê – Dibistana Quranê", "lblStudentName": "Navê zarokî", "lblMonth": "Meh / Sal", "lblPhoto": "Wêne", "lblEncouragement": "Peyama teşwîqê", "btnArchiveKnight": "Tomar bike & yê berê arşîv bike", "quranInfoHead": "Danasîn & Bernameya Dibistana Quranê", "lblSchedule": "Dem & Cih", "galleryPhotoHead": "Wêne li Albûmê Zêde bike (6 Beş)", "galleryVideoHead": "Vîdyo Zêde bike (YouTube / MP4)", "lblCaption": "Sernav / Şîrove", "lblVideoUrl": "Girêdana YouTube an MP4", "btnAddPhoto": "+ Wêne bar bike", "btnAddVideo": "+ Vîdyo zêde bike", "membersHead": "Tomara Endaman – Lêgerîn, Excel & Rapora Berî 15 Salî", "btnAddMember": "+ Endam zêde bike", "colName": "Nav", "colFnr": "Nasname", "colAge": "Temen", "colPhone": "Telefon", "colAddress": "Navnîşan", "colGroup": "Kom", "colStatus": "Rewş", "colActions": "Kiryar", "statusActive": "Çalak", "statusWithdrawn": "Vekişiya", "needs15Confirm": "Pêdivî bi piştrastkirinê", "confirmed15": "Piştrastkirî", "markConfirmed": "Piştrast bike", "importDone": "Endamên hatin anîn:", "smsHead": "Şandina SMS a Komî ji bo Endaman", "lblTargetGroup": "Komê hilbijêre", "lblSmsMsg": "Peyama SMS", "lblRecipients": "Hejmarên derbasdar (+47):", "btnExportSms": "Lîsteya SMS derxe (CSV)", "btnSendSms": "Bi rêya SMS Gateway bişîne", "smsGatewayNote": "Dema krediya SMS were kirîn, API URL li beşa Sabît binivîse.", "smsReadyMsg": "Lîsteya SMS amade ye!", "boardMgrHead": "Desteya Rêveber (Jêhatîbûn & Ezmûn)", "lblRole": "Erk", "lblBio": "Jêhatîbûn û Ezmûn", "btnAddBoard": "+ Endamê Desteyê tomar bike", "donateMgrHead": "Bexş – Vipps, Hesabê Bankê & QR", "lblVippsNum": "Hejmara Vipps", "lblBankAcc": "Hejmara Hesabê Bankê", "lblVippsQr": "Wêneyê QR Vipps", "constantsHead": "Sabîtên Malperê, Beş, Tawkit & BankID", "lblNewCat": "Beşa nû ya nûçeyan", "btnAddCat": "+ Beş zêde bike", "lblCarouselSec": "Dema guherîna wêneyan (çirke)", "lblTawkitImport": "Tawkit bîne (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Hemû mîhengan tomar bike"}};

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
          id: "p3", visible: true, icon: "images/icon-quran-book.png", goldTop: true, modalTarget: "modal-quran-school",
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

  const DEFAULT_GREETINGS = [
    {
      id: "gr_3",
      cleanWatermark: true,
      type: "greeting",
      date: "2026-12-12",
      image: "data:image/jpeg;base64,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HAO9+MjvyPzrKlio4nMITpp2UXurGlTDSw+BnCbV21s7nGYoxRRX0R4IuKMUuKMUxCYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQAmKMUuKMUAJijFLijFACYoxS4oxQA7FGKKKBBijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFABijFFFAH//2Q==",
      title: {
        ar: "تهانينا بحلول العيد المبارك لأسر الجالية في هارستاد",
        nb: "Gratulerer med høytiden til familiene i Harstad",
        en: "Warmest Eid & Holiday Greetings to Families in Harstad",
        ur: "ہارسٹاڈ کے خاندانوں کو عید مبارک",
        so: "Ciid Mubarak qoysaska reer Harstad",
        tr: "Harstad ailelerine mübarek bayram dileklerimizle",
        ku: "Cejna we pîroz be ji bo malbatên li Harstad"
      },
      message: {
        ar: "يتقدم مجلس إدارة مركز نور الثقافي بأصدق التهاني والتبريكات لجميع الأسر والأبناء، سائلين الله أن يعيده بالخير واليمن والبركات.",
        nb: "Styret ved Nor Kultursenter sender de varmeste hilsener og ønsker om fred, glede og velsignelse.",
        en: "The board of Nor Kultursenter extends warm wishes for peace, joy, and blessings to all families.",
        ur: "نور کلچرل سینٹر کی انتظامیہ تمام خاندانوں کو دل کی گہرائیوں سے مبارکباد پیش کرتی ہے۔",
        so: "Guddiga Nor Kultursenter wuxuu hambalyo iyo duco u dirayaa dhammaan qoysaska.",
        tr: "Nor Kultursenter yönetimi tüm ailelere sağlık, huzur ve bereket diler.",
        ku: "Desteya rêveber a Nor Kultursenter pîrozbahiyeke germ pêşkêşî hemû malbatan dike."
      }
    },
    {
      id: "gr_2",
      cleanWatermark: true,
      type: "greeting",
      date: "2026-12-09",
      image: "data:image/jpeg;base64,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9DT/AOT8H/xNH9p0O0vuYf2Tie8Pvj/kedfb7f8A6BNl/wB9zf8Axyj7fb/9Amy/77m/+OV6L/wgfw//AOhp/wDJ+D/4mj/hA/h//wBDT/5Pwf8AxNH9p0O0vuYf2Tie8Pvj/kedfb7f/oE2X/fc3/xyj7fb/wDQJsv++5v/AI5Xov8Awgfw/wD+hp/8n4P/AImj/hA/h/8A9DT/AOT8H/xNH9p0O0vuYf2Tie8Pvj/kedfb7f8A6BNl/wB9zf8Axyj7fb/9Amy/77m/+OV6L/wgfw//AOhp/wDJ+D/4mj/hA/h//wBDT/5Pwf8AxNH9p0O0vuYf2Tie8Pvj/kedfb7f/oE2X/fc3/xyj7fb/wDQJsv++5v/AI5Xov8Awgfw/wD+hp/8n4P/AImj/hA/h/8A9DT/AOT8H/xNH9p0O0vuYf2Tie8Pvj/kedfb7f8A6BNl/wB9zf8Axyj7fb/9Amy/77m/+OV6L/wgfw//AOhp/wDJ+D/4mj/hA/h//wBDT/5Pwf8AxNH9p0O0vuYf2Tie8Pvj/kedfb7f/oE2X/fc3/xylXVI4g5h02zidkePerSkgMpU4y5HQntXon/CB/D/AP6Gn/yfg/8AiaP+ED+H/wD0NP8A5Pwf/E0v7Sodpfcw/srFLZw++JwPhQf8VRo//X9B/wCjFrqfjP8A8jRa/wDXin/oyStzT/CHgPTb+2vYfE6NJbSpMge/gKkqQRnA6cVznxZ1Cz1LxHbTWV3b3UYs1UvDIHUHe5xkd+R+dZ08RHEY2EoJ2Se6saVcLLDZfOFRq7ktnc4jFGKWivbPnh1FLijFBIlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFACUUuKMUAJRS4oxQAlFLijFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAf//Z",
      title: {
        ar: "مبارك الزواج السعيد لأسرة المركز الكريمة",
        nb: "Gratulerer med bryllupet til familien i fellesskapet",
        en: "Congratulations on the Blessed Marriage",
        ur: "نکاح و شادی کی دلی مبارکباد",
        so: "Hambalyo aroos barakaysan",
        tr: "Mutlu evlilik için en içten tebriklerimizle",
        ku: "Pîrozbahiyeke ji dil ji bo zewaca pîroz"
      },
      message: {
        ar: "بارك الله لكما وبارك عليكما وجمع بينكما في خير، وألف مبروك للأسرة الكريمة.",
        nb: "Vi ønsker ekteparet et liv fylt med kjærlighet, harmoni og velsignelse.",
        en: "May Allah bless the couple and unite them in goodness and happiness.",
        ur: "اللہ تعالیٰ نوبیاہتا جوڑے کو برکت، محبت اور سکون عطا فرمائے۔",
        so: "Alle ha barakeeyo lamaanaha cusub, khayr iyo farxadna ha mideeyo.",
        tr: "Allah çiftimize saadet, muhabbet ve bereket versin.",
        ku: "Xwedê bereketa xwe bide ser zewaca wan."
      }
    },
    {
      id: "gr_1",
      cleanWatermark: true,
      type: "condolence",
      date: "2026-12-05",
      image: "data:image/jpeg;base64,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7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F7S/+/lz/APHazaKOVBc0v7Ysv+he0v8A7+XP/wAdo/tiy/6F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KAExRilooATFGKWigBMUYpaKAExRilooATFGKWigBMUYpaKAExVrTNLvNZv4NP0+3e5up22RxoOSf6ADJJPAAJPFQwQS3M0cEETyzSsESNFLM7E4AAHUk9q+gvCGhaR8IfCL63r6pFqcy4nZWEjkkkrBH05wBkDgkEk7VBGNet7Naat7F04cz8g0Lwh4a+EOhjX9bdJ9TjUq1wMkl2H+qhU45wCN3BI3ElVyB5j8QfilqnjOae0gd7TRSy7LXA3SbScNIRySTztztGB1I3HI8a+NdR8b6sb29PlwR5W2tVbKQIe3uxwMt39gABz9Z0sO0+eprL8ip1Psx2ExRilorqMhMUYpaKAExRilooATFGKWigDpvBPxB1nwRcj7HL51i8gknspPuS8YODjKNjuPRcggYr2Wex8IfG3R5Ly33w39uphWVhtuLUk5XeoOHU4JGSRgtgq2cfOlafhvxJqPhTVotU0uby54+GU8pKh6o47qcfyIwQDXNWw/M+eGkjWFS2ktUJ4k8Naj4U1aXS9Uh8uePlWHKSoejoe6nH8wcEEVmYr6MnOg/G3wbIYESLU7dSUR3xJZzkcAsBzGxHXGCB0DL8vz7qemXmjX8+n6hbvbXUDbJI36g/1BGCCOCCCOKqhWc7xlo0KpDl1WxVxRilorczExRilooATFGKWigBMUYpaKAExRilooATFGKWigBMUYpaKAExRilooATFGKWigBMUYpaKAExRilooATFGKWigBMUYpaKAExRilooATFGKWigBMUYpaKAExRilooATFGKWigBMVp+HR/xMJf+vK8/wDSeSs2tPw7/wAhCX/ryvP/AEnkpS2Y1uTeCR/xWegf9hG2/wDRq12n7QY/4rOy/wCwdH/6NlrjPBP/ACOegf8AYRtv/Rq12n7Qf/I52X/YOj/9Gy1zy/jx9GaL+GzzDFGKWiukyDFGKWimB2fwbH/FyNI/7b/+iJKPjIP+Lkav/wBsP/REdL8HP+SkaR/23/8ARElHxj/5KRq//bD/ANER1y/8xH/bv6mv/Lv5nO6uP+Jfon/Xk3/pRNWZitTV/wDkH6J/15N/6UTVmV0R2M2JijFLRVCExRilooATFGKWigBMUYpaKAExRilooATFGKWigBMUYpaKAExRilooATFGKWigBMUYpaKAExRilooATFGKWigBMUYpaKAExRilooAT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0zULW/h8Vo0ttMkyB9QtypZWBGcL04rmPjFqNlqfia1msLy3u4lskQvBIrqG8yQ4yD15H50o1FUrpxXRjceWm0zhMUYooruOcXFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKADFGKKKAFxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigAxRiiigD//2Q==",
      title: {
        ar: "تعازينا ومواساتنا القلبية في فقيد الجالية",
        nb: "Våre varmeste kondolanser ved bortgang i fellesskapet",
        en: "Heartfelt Condolences to the Bereaved Family",
        ur: "مرحوم کے اہلِ خانہ سے دلی تعزیت",
        so: "Tacsi tiiraanyo leh oo ku socota qoyska",
        tr: "Merhumun ailesine başsağlığı ve sabır dileriz",
        ku: "Sersaxiya ji dil ji bo malbata koçkirî"
      },
      message: {
        ar: "إنا لله وإنا إليه راجعون؛ نسأل الله للفقيد الرحمة والمغفرة ولذويه جميل الصبر والسلوان.",
        nb: "Vi lyser fred over minnet og ber om styrke og tålmodighet for familien.",
        en: "To Allah we belong and to Him we return; may the departed rest in mercy and peace.",
        ur: "انا للہ وانا الیہ راجعون؛ اللہ مرحوم کی مغفرت فرمائے اور اہلِ خانہ کو صبر دے۔",
        so: "Innaa lillaahi wa innaa ilayhi raajicuun; Eebbe ha u naxariisto marxuumka.",
        tr: "İnna lillah ve inna ileyhi raciun; merhuma rahmet, ailesine sabır dileriz.",
        ku: "Înna lîllah û înna îleyhî racîûn; Xwedê rehma xwe lê bike."
      }
    }
  ];


  const GREETING_I18N_SEED = {
    gr_3: {
      nb: { title: "Gratulerer med høytiden til familiene i Harstad", message: "Styret ved Nor Kultursenter sender de varmeste hilsener og ønsker om fred, glede og velsignelse." },
      en: { title: "Warmest Eid & Holiday Greetings to Families in Harstad", message: "The board of Nor Kultursenter extends warm wishes for peace, joy, and blessings to all families." },
      ur: { title: "ہارسٹاڈ کے خاندانوں کو عید مبارک", message: "نور کلچرل سینٹر کی انتظامیہ تمام خاندانوں کو دل کی گہرائیوں سے مبارکباد پیش کرتی ہے۔" },
      so: { title: "Ciid Mubarak qoysaska reer Harstad", message: "Guddiga Nor Kultursenter wuxuu hambalyo iyo duco u dirayaa dhammaan qoysaska." },
      tr: { title: "Harstad ailelerine mübarek bayram dileklerimizle", message: "Nor Kultursenter yönetimi tüm ailelere sağlık, huzur ve bereket diler." },
      ku: { title: "Cejna we pîroz be ji bo malbatên li Harstad", message: "Desteya rêveber a Nor Kultursenter pîrozbahiyeke germ pêşkêşî hemû malbatan dike." },
      ar: { title: "تهانينا بحلول العيد المبارك لأسر الجالية في هارستاد", message: "يتقدم مجلس إدارة مركز نور الثقافي بأصدق التهاني والتبريكات لجميع الأسر والأبناء، سائلين الله أن يعيده بالخير واليمن والبركات." }
    },
    gr_2: {
      nb: { title: "Gratulerer med bryllupet til familien i fellesskapet", message: "Vi ønsker ekteparet et liv fylt med kjærlighet, harmoni og velsignelse." },
      en: { title: "Congratulations on the Blessed Marriage", message: "May Allah bless the couple and unite them in goodness and happiness." },
      ur: { title: "نکاح و شادی کی دلی مبارکباد", message: "اللہ تعالیٰ نوبیاہتا جوڑے کو برکت، محبت اور سکون عطا فرمائے۔" },
      so: { title: "Hambalyo aroos barakaysan", message: "Alle ha barakeeyo lamaanaha cusub, khayr iyo farxadna ha mideeyo." },
      tr: { title: "Mutlu evlilik için en içten tebriklerimizle", message: "Allah çiftimize saadet, muhabbet ve bereket versin." },
      ku: { title: "Pîrozbahiyeke ji dil ji bo zewaca pîroz", message: "Xwedê bereketa xwe bide ser zewaca wan." },
      ar: { title: "مبارك الزواج السعيد لأسرة المركز الكريمة", message: "بارك الله لكما وبارك عليكما وجمع بينكما في خير، وألف مبروك للأسرة الكريمة." }
    },
    gr_1: {
      nb: { title: "Våre varmeste kondolanser ved bortgang i fellesskapet", message: "Vi lyser fred over minnet og ber om styrke og tålmodighet for familien." },
      en: { title: "Heartfelt Condolences to the Bereaved Family", message: "To Allah we belong and to Him we return; may the departed rest in mercy and peace." },
      ur: { title: "مرحوم کے اہلِ خانہ سے دلی تعزیت", message: "انا للہ وانا الیہ راجعون؛ اللہ مرحوم کی مغفرت فرمائے اور اہلِ خانہ کو صبر دے۔" },
      so: { title: "Tacsi tiiraanyo leh oo ku socota qoyska", message: "Innaa lillaahi wa innaa ilayhi raajicuun; Eebbe ha u naxariisto marxuumka." },
      tr: { title: "Merhumun ailesine başsağlığı ve sabır dileriz", message: "İnna lillah ve inna ileyhi raciun; merhuma rahmet, ailesine sabır dileriz." },
      ku: { title: "Sersaxiya ji dil ji bo malbata koçkirî", message: "Înna lîllah û înna îleyhî racîûn; Xwedê rehma xwe lê bike." },
      ar: { title: "تعازينا ومواساتنا القلبية في فقيد الجالية", message: "إنا لله وإنا إليه راجعون؛ نسأل الله للفقيد الرحمة والمغفرة ولذويه جميل الصبر والسلوان." }
    }
  };

  function hydrateGreetingsLangs(list) {
    if (!Array.isArray(list)) return [];
    return list.map(item => {
      if (!item) return item;
      const arT = (item.title && item.title.ar) || "";
      const arM = (item.message && item.message.ar) || "";
      const combined = arT + " " + arM;
      const seed = (item.id && GREETING_I18N_SEED[item.id])
        || (combined.includes("العيد المبارك") ? GREETING_I18N_SEED.gr_3 : null)
        || (combined.includes("الزواج السعيد") ? GREETING_I18N_SEED.gr_2 : null)
        || ((combined.includes("فقيد الجالية") || combined.includes("إنا لله وإنا إليه راجعون")) ? GREETING_I18N_SEED.gr_1 : null);
      if (!seed) return item;
      const title = { ...(item.title || {}) };
      const message = { ...(item.message || {}) };
      LANGS.forEach(l => {
        const curT = String(title[l] || "").trim();
        const curM = String(message[l] || "").trim();
        const hasArScriptT = l !== "ar" && l !== "ur" && /[\u0600-\u06FF]/.test(curT);
        const hasArScriptM = l !== "ar" && l !== "ur" && /[\u0600-\u06FF]/.test(curM);
        if (!curT || hasArScriptT || (l !== "ar" && curT === arT)) title[l] = seed[l].title;
        if (!curM || hasArScriptM || (l !== "ar" && curM === arM)) message[l] = seed[l].message;
      });
      return { ...item, title, message };
    });
  }


  const ABOUT_CENTER_I18N = {
    nb: `<p>Nor Kultursenter Harstad (Org.nr. 995 361 485) er et ideelt, religiøst og kulturelt trossamfunn med besøksadresse i historiske «Apotekergården», Strandgata 19, 9405 Harstad.</p>
<p>Senteret har egne bønnesaler for kvinner og menn, undervisningsrom for Koranskolen, og sosiale fellesrom for familier, ungdom og dialog med lokalsamfunnet i Harstad. All virksomhet bygger på åpenhet, frivillighet, demokratisk styring og respekt for både islamske verdier og norsk lovgivning.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">Vårt samfunnsoppdrag</h4>
<p><strong>NOR Kultursenter Harstad ønsker å være mer enn et religiøst samlingssted – integrering, inkludering og fellesskap.</strong></p>
<p>Vi ønsker å være en aktiv samfunnsaktør som bidrar til integrering, inkludering, mangfold og et trygt fellesskap i lokalsamfunnet. Gjennom frivillig arbeid, undervisning, kulturelle, sosiale og sportslige aktiviteter ønsker vi å:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.8;">
  <li>Fremme integrering og deltakelse i det norske samfunnet.</li>
  <li>Forebygge utenforskap, ensomhet og diskriminering.</li>
  <li>Skape trygge møteplasser for barn, ungdom, kvinner og familier.</li>
  <li>Fremme psykisk helse, trivsel og livskvalitet.</li>
  <li>Styrke utdanning, kunnskap og personlig utvikling.</li>
  <li>Bygge broer mellom ulike kulturer, religioner og samfunnsgrupper.</li>
  <li>Fremme dialog, samarbeid og gjensidig respekt.</li>
  <li>Bidra til et inkluderende, mangfoldig og bærekraftig lokalsamfunn.</li>
</ul>
<p>Gjennom samarbeid med offentlige myndigheter, næringslivet, frivillige organisasjoner og andre lokale aktører ønsker NOR Kultursenter å bidra til en positiv samfunnsutvikling og skape muligheter for alle, uavhengig av bakgrunn, kultur og religion.</p>`,
    ar: `<p>مركز نور الثقافي في هارستاد (رقم التسجيل: 995 361 485) هو جمعية دينية وثقافية غير ربحية، يقع مقرّها في المبنى التاريخي «Apotekergården» في العنوان: Strandgata 19, 9405 Harstad.</p>
<p>يضمّ المركز قاعات صلاة مستقلة للرجال والنساء، وقاعات دراسية لمدرسة القرآن الكريم، ومساحات اجتماعية مشتركة للأسر والشباب والحوار مع المجتمع المحلي في هارستاد. وتقوم جميع أنشطة المركز على الشفافية والعمل التطوعي والإدارة الديمقراطية، واحترام القيم الإسلامية والقوانين النرويجية معاً.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">رسالتنا المجتمعية</h4>
<p><strong>يسعى مركز نور الثقافي في هارستاد إلى أن يكون أكثر من مجرد مكانٍ للقاء الديني — بل منصةً للاندماج والشمول والتعايش المجتمعي.</strong></p>
<p>نطمح إلى أن نكون فاعلاً مجتمعياً نشطاً يُسهم في الاندماج والشمول والتنوّع وبناء مجتمع محلي آمن ومتماسك. ومن خلال العمل التطوعي، والتعليم، والأنشطة الثقافية والاجتماعية والرياضية، نسعى إلى:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.9;">
  <li>تعزيز الاندماج والمشاركة الفاعلة في المجتمع النرويجي.</li>
  <li>الوقاية من التهميش والعزلة والتمييز.</li>
  <li>توفير مساحات لقاء آمنة للأطفال والشباب والنساء والأسر.</li>
  <li>تعزيز الصحة النفسية والرفاهية وجودة الحياة.</li>
  <li>دعم التعليم والمعرفة والتطوير الشخصي.</li>
  <li>بناء جسور التواصل بين الثقافات والأديان وفئات المجتمع المختلفة.</li>
  <li>تعزيز الحوار والتعاون والاحترام المتبادل.</li>
  <li>المساهمة في بناء مجتمع محلي شامل ومتنوع ومستدام.</li>
</ul>
<p>ومن خلال التعاون مع السلطات الرسمية، وقطاع الأعمال، والمنظمات التطوعية، وسائر الجهات المحلية الفاعلة، يطمح مركز نور الثقافي إلى الإسهام في تنمية مجتمعية إيجابية وفتح آفاق وفرص للجميع، بغضّ النظر عن الخلفية أو الثقافة أو الدين.</p>`,
    en: `<p>Nor Kultursenter Harstad (Org. no. 995 361 485) is a non-profit religious and cultural community located in the historic «Apotekergården» building at Strandgata 19, 9405 Harstad.</p>
<p>The center features separate prayer halls for women and men, classrooms for the Quran School, and welcoming social spaces for families, youth, and dialogue with the local community in Harstad. All activities are built on transparency, volunteerism, democratic governance, and respect for both Islamic values and Norwegian law.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">Our Community Mission</h4>
<p><strong>NOR Kultursenter Harstad aims to be more than a religious gathering place – a hub for integration, inclusion, and community.</strong></p>
<p>We strive to be an active contributor in society that promotes integration, inclusion, diversity, and a safe local community. Through voluntary work, education, and cultural, social, and sports activities, we aim to:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.8;">
  <li>Promote integration and active participation in Norwegian society.</li>
  <li>Prevent social exclusion, loneliness, and discrimination.</li>
  <li>Create safe meeting places for children, youth, women, and families.</li>
  <li>Promote mental health, well-being, and quality of life.</li>
  <li>Strengthen education, knowledge, and personal development.</li>
  <li>Build bridges between different cultures, religions, and community groups.</li>
  <li>Foster dialogue, cooperation, and mutual respect.</li>
  <li>Contribute to an inclusive, diverse, and sustainable local community.</li>
</ul>
<p>Through collaboration with public authorities, local businesses, voluntary organizations, and other local partners, NOR Kultursenter seeks to contribute to positive societal development and create opportunities for everyone, regardless of background, culture, or religion.</p>`,
    ur: `<p>نور کلچرل سینٹر ہارسٹاڈ (Org.nr. 995 361 485) ایک غیر منافع بخش دینی و ثقافتی کمیونٹی مرکز ہے جو تاریخی عمارت «Apotekergården»، Strandgata 19, 9405 Harstad میں واقع ہے۔</p>
<p>اس مرکز میں خواتین اور مردوں کے لیے علیحدہ نماز ہال، قرآن اسکول کے لیے تدریسی کمرے، اور خاندانوں، نوجوانوں اور ہارسٹاڈ کی مقامی کمیونٹی کے ساتھ مکالمے کے لیے سماجی مشترکہ کمرے موجود ہیں۔ تمام سرگرمیاں شفافیت، رضاکارانہ خدمت، جمہوری انتظام اور اسلامی اقدار و نارویجن قوانین کے احترام پر مبنی ہیں۔</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">ہمارا سماجی مشن</h4>
<p><strong>نور کلچرل سینٹر ہارسٹاڈ محض ایک دینی اجتماع گاہ سے بڑھ کر انضمام، شمولیت اور باہمی ربط کا مرکز بننا چاہتا ہے۔</strong></p>
<p>ہم معاشرے کے ایک فعال رکن کے طور پر انضمام، شمولیت، تنوع اور ایک محفوظ مقامی کمیونٹی کے فروغ میں کردار ادا کرنا چاہتے ہیں۔ رضاکارانہ کام، تعلیم اور ثقافتی، سماجی و کھیلوں کی سرگرمیوں کے ذریعے ہمارے مقاصد ہیں:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.9;">
  <li>نارویجن معاشرے میں انضمام اور فعال شرکت کو فروغ دینا۔</li>
  <li>تنہائی، احساسِ محرومی اور امتیاز کی روک تھام کرنا۔</li>
  <li>بچوں، نوجوانوں، خواتین اور خاندانوں کے لیے محفوظ ملاقات گاہیں قائم کرنا۔</li>
  <li>ذہنی صحت، خوشحالی اور معیارِ زندگی کو بہتر بنانا۔</li>
  <li>تعلیم، علم اور ذاتی ترقی کو مضبوط بنانا۔</li>
  <li>مختلف ثقافتوں، مذاہب اور سماجی گروہوں کے درمیان پل تعمیر کرنا۔</li>
  <li>مکالمہ، تعاون اور باہمی احترام کو فروغ دینا۔</li>
  <li>ایک جامع، متنوع اور پائیدار مقامی معاشرے کی تعمیر میں حصہ ڈالنا۔</li>
</ul>
<p>سرکاری اداروں، کاروباری طبقے، رضاکارانہ تنظیموں اور دیگر مقامی شراکت داروں کے تعاون سے نور کلچرل سینٹر پس منظر، ثقافت یا مذہب سے بالاتر ہو کر مثبت سماجی ترقی اور سب کے لیے یکساں مواقع پیدا کرنے کا خواہاں ہے۔</p>`,
    so: `<p>Nor Kultursenter Harstad (Org.nr. 995 361 485) waa urur diimeed iyo dhaqameed aan faa'iido doon ahayn oo xaruntiisu tahay dhismaha taariikhiga ah ee «Apotekergården», Strandgata 19, 9405 Harstad.</p>
<p>Xaruntu waxay leedahay hoolal salaadeed oo u gaar ah dumarka iyo ragga, fasallo waxbarasho oo loogu talagalay Dugsiga Quraanka, iyo goobo bulsho oo ay ku kulmaan qoysaska, dhallinyarada iyo wada-hadalka bulshada deegaanka Harstad. Dhammaan hawlaha waxaa lagu dhisaa daahfurnaan, mutadawacnimo, maamul dimoqraadi ah iyo ixtiraamka qiyamka Islaamka iyo sharciga Norway.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">Hadafkeenna Bulsho</h4>
<p><strong>NOR Kultursenter Harstad waxay doonaysaa inay noqoto wax ka badan goob kulan diimeed – is-dhexgal, ka-qaybgal iyo wada-jir.</strong></p>
<p>Waxaan doonaynaa inaan noqonno jilaa bulsho oo firfircoon oo ka qayb qaata is-dhexgalka, ka-qaybgalka, kala-duwanaanshaha iyo bulsho ammaan ah. Anagoo adeegsanayna shaqo mutadawacnimo, waxbarasho, dhaqan, arrimo bulsho iyo ciyaaro, waxaan hiigsanaynaa:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.8;">
  <li>Horumarinta is-dhexgalka iyo ka-qaybgalka bulshada Norway.</li>
  <li>Ka hortagga faquuqa, kalinimada iyo takoorka.</li>
  <li>Abuurista goobo kulan oo ammaan ah oo loogu talagalay carruurta, dhallinyarada, dumarka iyo qoysaska.</li>
  <li>Kor u qaadidda caafimaadka maskaxda, fayo-qabka iyo tayada nolosha.</li>
  <li>Xoojinta waxbarashada, aqoonta iyo horumarka shakhsiga.</li>
  <li>Dhisidda buundooyin u dhexeeya dhaqamada, diimaha iyo kooxaha bulshada ee kala duwan.</li>
  <li>Horumarinta wada-hadalka, iskaashiga iyo is-ixtiraamka.</li>
  <li>Ka qayb qaadashada bulsho loo dhan yahay, kala duwan oo waarta.</li>
</ul>
<p>Anagoo la kaashanayna hay'adaha dowladda, ganacsiga, ururrada mutadawaciinta iyo jilayaasha kale ee deegaanka, NOR Kultursenter waxay doonaysaa inay gacan ka geysato horumar bulsho oo togan isla markaana u abuurto fursado qof kasta, iyadoon loo eegin asalkiisa, dhaqankiisa ama diintiisa.</p>`,
    tr: `<p>Nor Kultursenter Harstad (Org.nr. 995 361 485), tarihi «Apotekergården» binasında (Strandgata 19, 9405 Harstad) faaliyet gösteren kâr amacı gütmeyen dinî ve kültürel bir topluluktur.</p>
<p>Merkezde kadınlar ve erkekler için ayrı ibadet salonları, Kur'an Okulu için derslikler ile aileler, gençler ve Harstad yerel toplumuyla diyalog için sosyal ortak alanlar bulunmaktadır. Tüm faaliyetler şeffaflık, gönüllülük, demokratik yönetim ve hem İslami değerlere hem de Norveç yasalarına saygı ilkelerine dayanmaktadır.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">Toplumsal Misyonumuz</h4>
<p><strong>NOR Kultursenter Harstad, yalnızca dinî bir buluşma yeri olmanın ötesinde; uyum, kapsayıcılık ve birliktelik merkezi olmayı hedeflemektedir.</strong></p>
<p>Yerel toplumda uyum, kapsayıcılık, çeşitlilik ve güvenli bir birlikteliğe katkı sunan aktif bir toplumsal paydaş olmayı arzuluyoruz. Gönüllü çalışmalar, eğitim, kültürel, sosyal ve sportif faaliyetler aracılığıyla şunları amaçlıyoruz:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.8;">
  <li>Norveç toplumuna uyumu ve aktif katılımı teşvik etmek.</li>
  <li>Dışlanmayı, yalnızlığı ve ayrımcılığı önlemek.</li>
  <li>Çocuklar, gençler, kadınlar ve aileler için güvenli buluşma alanları oluşturmak.</li>
  <li>Ruh sağlığını, esenliği ve yaşam kalitesini desteklemek.</li>
  <li>Eğitimi, bilgiyi ve kişisel gelişimi güçlendirmek.</li>
  <li>Farklı kültürler, dinler ve toplumsal gruplar arasında köprüler kurmak.</li>
  <li>Diyalog, iş birliği ve karşılıklı saygıyı teşvik etmek.</li>
  <li>Kapsayıcı, çeşitliliğe açık ve sürdürülebilir bir yerel topluma katkıda bulunmak.</li>
</ul>
<p>Kamu kurumları, iş dünyası, gönüllü kuruluşlar ve diğer yerel paydaşlarla iş birliği içinde NOR Kultursenter, kökeni, kültürü ve dini ne olursa olsun herkes için olumlu bir toplumsal gelişime katkı sunmayı ve fırsatlar oluşturmayı hedeflemektedir.</p>`,
    ku: `<p>Nor Kultursenter Harstad (Org.nr. 995 361 485) civakeke olî û çandî ya ne-qezenc e ku navnîşana wê li avahiya dîrokî ya «Apotekergården», Strandgata 19, 9405 Harstad e.</p>
<p>Navend xwedî salonên nimêjê yên cuda ji bo jin û mêran, polên xwendinê ji bo Dibistana Quranê, û cihên civakî yên hevpar ji bo malbat, ciwan û diyaloga bi civaka herêmî ya Harstadê re ye. Hemû çalakî li ser zelalî, dilxwazî, rêveberiya demokratîk û rêzgirtina hem li nirxên Îslamî û hem jî li qanûnên Norwêcê hatine avakirin.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">Erka Me ya Civakî</h4>
<p><strong>NOR Kultursenter Harstad dixwaze ji cihê civîna olî wêdetir bibe – navendeke tevlîbûn, hevgirtin û hevbeşiyê.</strong></p>
<p>Em dixwazin bibin aktorekî civakî yê çalak ku beşdarî tevlîbûn, pirrengî û civakeke ewle li herêmê dibe. Bi rêya xebata dilxwazî, perwerde, çalakiyên çandî, civakî û werzişî em armanc dikin ku:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.8;">
  <li>Tevlîbûn û beşdarbûna di civaka Norwêcî de pêş bixin.</li>
  <li>Pêşî li dûrxistin, tenêtî û cudakariyê bigirin.</li>
  <li>Cihên hevdîtinê yên ewle ji bo zarok, ciwan, jin û malbatan ava bikin.</li>
  <li>Tenduristiya derûnî, rehetî û kalîteya jiyanê xurt bikin.</li>
  <li>Perwerde, zanîn û pêşkeftina kesane bihêz bikin.</li>
  <li>Piran di navbera çand, ol û komên civakî yên cuda de ava bikin.</li>
  <li>Diyalog, hevkarî û rêzgirtina dualî pêş bixin.</li>
  <li>Beşdarî civakeke herêmî ya tevlîker, pirreng û domdar bibin.</li>
</ul>
<p>Bi hevkariya saziyên giştî, sektora kar, rêxistinên dilxwaz û aktorên din ên herêmî, NOR Kultursenter dixwaze beşdarî pêşveçûneke civakî ya erênî bibe û ji bo her kesî, bêyî cudahiya paşxane, çand an ol, derfetan biafirîne.</p>`
  };

  function looksLikeNorwegianAbout(htmlStr) {
    const s = String(htmlStr || "");
    return /samfunnsoppdrag|er et ideelt|besøksadresse i historiske|bønnesaler for kvinner og menn|integrering,\s*inkludering/i.test(s);
  }

  const MOSQUE_PAGE_I18N = {
    nb: `<p>Vår moské ligger sentralt i Harstad i Strandgata 19 («Apotekergården»). Moskeen er åpen for de fem daglige bønnene, fredagsbønn (Jumuah kl. 12:30), tarawih i Ramadan og høytidsbønner.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.85;">
  <li>Separate bønnesaler og vaskerom (wudu) for menn og kvinner.</li>
  <li>Parkering tilgjengelig i umiddelbar nærhet langs Strandgata og sentrum.</li>
  <li>Besøk fra skoleklasser, naboer og foreninger er hjertelig velkommen etter avtale.</li>
</ul>`,
    ar: `<p>يقع مسجدنا في قلب مدينة هارستاد في العنوان: Strandgata 19 («أبوتيكرغوردن»). المسجد مفتوح للصلوات الخمس اليومية، وصلاة الجمعة (الساعة 12:30)، وصلاة التراويح في شهر رمضان، وصلوات العيدين.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.9;">
  <li>قاعات صلاة ومرافق وضوء مستقلة للرجال والنساء.</li>
  <li>مواقف سيارات متاحة على بُعد خطوات على امتداد شارع Strandgata وفي وسط المدينة.</li>
  <li>نرحّب ترحيباً حاراً بزيارات الصفوف المدرسية والجيران والجمعيات بالتنسيق المسبق.</li>
</ul>`,
    en: `<p>Our mosque is centrally located in Harstad at Strandgata 19 («Apotekergården»). The mosque is open for the five daily prayers, Friday prayer (Jumuah at 12:30), Tarawih prayers during Ramadan, and Eid prayers.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.85;">
  <li>Separate prayer halls and ablution (wudu) facilities for men and women.</li>
  <li>Parking available in the immediate vicinity along Strandgata and in the city center.</li>
  <li>Visits from school classes, neighbors, and organizations are warmly welcomed by appointment.</li>
</ul>`,
    ur: `<p>ہماری مسجد ہارسٹاڈ کے وسط میں Strandgata 19 («Apotekergården») پر واقع ہے۔ مسجد پنج وقتہ نماز، نمازِ جمعہ (12:30 بجے)، رمضان المبارک میں نمازِ تراویح اور عیدین کی نمازوں کے لیے کھلی رہتی ہے۔</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.9;">
  <li>مردوں اور خواتین کے لیے علیحدہ نماز ہال اور وضو خانے موجود ہیں۔</li>
  <li>Strandgata اور شہر کے مرکز کے قریب ہی پارکنگ کی سہولت دستیاب ہے۔</li>
  <li>اسکول کے طلبہ، پڑوسیوں اور تنظیموں کے دوروں کا پیشگی وقت طے کر کے خیرمقدم کیا جاتا ہے۔</li>
</ul>`,
    so: `<p>Masjidkeennu wuxuu ku yaallaa bartamaha magaalada Harstad, Strandgata 19 («Apotekergården»). Masjidku wuxuu u furan yahay shanta salaadood ee maalinlaha ah, salaadda Jimcaha (12:30), taraawiixda bisha Ramadaan iyo salaadaha Ciidda.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.85;">
  <li>Hoolal salaadeed iyo meelo weeso (wudu) oo u kala gaar ah ragga iyo dumarka.</li>
  <li>Baarkin baabuur ayaa laga helaa meel u dhow dhinaca Strandgata iyo bartamaha magaalada.</li>
  <li>Booqashada ardayda dugsiyada, deriska iyo ururrada si diirran ayaa loo soo dhoweynayaa kaddib ballan-qaad.</li>
</ul>`,
    tr: `<p>Camimiz Harstad'ın merkezinde, Strandgata 19 («Apotekergården») adresinde yer almaktadır. Camimiz beş vakit namaz, Cuma namazı (12:30), Ramazan ayında teravih ve bayram namazları için açıktır.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.85;">
  <li>Erkekler ve kadınlar için ayrı ibadet salonları ve abdesthaneler bulunmaktadır.</li>
  <li>Strandgata boyunca ve şehir merkezinde hemen yakın çevrede otopark imkânı mevcuttur.</li>
  <li>Okul sınıflarının, komşuların ve derneklerin randevu ile gerçekleştireceği ziyaretler memnuniyetle karşılanır.</li>
</ul>`,
    ku: `<p>Mizgefta me li navenda Harstadê li Strandgata 19 («Apotekergården») cih digire. Mizgeft ji bo pênc nimêjên rojane, nimêja Înê (saet 12:30), terawîhê di meha Remezanê de û nimêjên cejnan vekirî ye.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.85;">
  <li>Salonên nimêjê û cihên destnimêjê yên cuda ji bo mêr û jinan hene.</li>
  <li>Parka otomobîlan li nêzîkî Strandgata û navenda bajêr berdest e.</li>
  <li>Serdanên polên dibistanan, cîranan û komeleyan bi hevrêziya pêşwext bi dilgermî têne pêşwazîkirin.</li>
</ul>`
  };

  function looksLikeNorwegianMosque(htmlStr) {
    const s = String(htmlStr || "");
    return /vår moské ligger sentralt|de fem daglige bønnene|separate bønnesaler og vaskerom|parkering tilgjengelig i umiddelbar nærhet|besøk fra skoleklasser/i.test(s);
  }

  function hydrateStaticPagesLangs(obj) {
    if (!obj || typeof obj !== "object") return obj;
    obj.staticPages = obj.staticPages || {};

    // 1. Hydrate "About Center" across all 7 languages
    const ab = obj.staticPages.about;
    const isAboutMissionText = !ab || typeof ab !== "object" ||
      Object.values(ab).some(v => looksLikeNorwegianAbout(v));

    if (isAboutMissionText) {
      const merged = (ab && typeof ab === "object") ? { ...ab } : {};
      const nbVal = String(merged.nb || "").trim();
      LANGS.forEach(l => {
        const cur = String(merged[l] || "").trim();
        const isUntranslatedNb = (l !== "nb") && (
          !cur ||
          cur === nbVal ||
          looksLikeNorwegianAbout(cur) ||
          ((l === "ar" || l === "ur") && !/[\u0600-\u06FF]/.test(cur))
        );
        if (isUntranslatedNb) {
          merged[l] = ABOUT_CENTER_I18N[l];
        } else if (l === "nb" && !cur) {
          merged.nb = ABOUT_CENTER_I18N.nb;
        }
      });
      obj.staticPages.about = merged;
    }

    // 2. Hydrate "Our Mosque" across all 7 languages
    const mo = obj.staticPages.mosque;
    const isMosqueDefaultText = !mo || typeof mo !== "object" ||
      Object.values(mo).some(v => looksLikeNorwegianMosque(v));

    if (isMosqueDefaultText) {
      const mergedM = (mo && typeof mo === "object") ? { ...mo } : {};
      const nbMoVal = String(mergedM.nb || "").trim();
      LANGS.forEach(l => {
        const cur = String(mergedM[l] || "").trim();
        const isUntranslatedNb = (l !== "nb") && (
          !cur ||
          cur === nbMoVal ||
          looksLikeNorwegianMosque(cur) ||
          ((l === "ar" || l === "ur") && !/[\u0600-\u06FF]/.test(cur))
        );
        if (isUntranslatedNb) {
          mergedM[l] = MOSQUE_PAGE_I18N[l];
        } else if (l === "nb" && !cur) {
          mergedM.nb = MOSQUE_PAGE_I18N.nb;
        }
      });
      obj.staticPages.mosque = mergedM;
    }

    return obj;
  }

  function migrateLegacyIcons(obj) {
    if (obj && obj.communitySection && Array.isArray(obj.communitySection.pillars)) {
      obj.communitySection.pillars.forEach(p => {
        if (p && p.icon === "images/icon-quran.svg") p.icon = "images/icon-quran-book.png";
      });
    }
    return obj;
  }

  let STORE = hydrateStaticPagesLangs(migrateLegacyIcons(loadStore()));
  STORE.greetings = hydrateGreetingsLangs(STORE.greetings || DEFAULT_GREETINGS);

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
      greetings: hydrateGreetingsLangs(Array.isArray(patch.greetings) ? patch.greetings : (STORE.greetings || DEFAULT_GREETINGS)),
      settings: patch.settings ? { ...(STORE.settings || {}), ...patch.settings } : STORE.settings,
      visibility: patch.visibility ? { ...(STORE.visibility || {}), ...patch.visibility } : STORE.visibility,
      staticPages: patch.staticPages ? { ...(STORE.staticPages || {}), ...patch.staticPages } : STORE.staticPages
    };
    migrateLegacyIcons(STORE);
    hydrateStaticPagesLangs(STORE);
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
    let digits = String(phone || "").replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, "").replace(/[^\d+]/g, "");
    if (!digits) return "";
    if (digits.startsWith("0047")) digits = "+47" + digits.slice(4);
    else if (digits.startsWith("47") && digits.length === 10) digits = "+" + digits;
    else if (/^\d{8}$/.test(digits)) digits = "+47" + digits;
    else if (!digits.startsWith("+") && digits.length >= 8) digits = "+47" + digits.slice(-8);
    return digits;
  }

  // =========================================================================
  // CLEAN IMAGE OPTIMIZER + SINGLE NON-DUPLICATING WATERMARK HELPERS
  // =========================================================================
  function needsOverlayWatermark(src, cleanFlag) {
    const s = String(src || "").trim();
    if (!s) return false;
    // Newly uploaded clean images & unbaked seed gradients get the single crisp CSS overlay
    if (cleanFlag === true) return true;
    // Legacy uploaded data URLs already had the logo baked into their top-left pixels — never add a second overlay!
    if (/^data:image\//i.test(s)) return false;
    // Static image paths (images/...) have no baked watermark — render single CSS overlay
    return true;
  }

  function watermarkImgHtml(src, cleanFlag) {
    return needsOverlayWatermark(src, cleanFlag)
      ? `<img src="images/logo.png" class="img-watermark" alt="" />`
      : "";
  }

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
        try {
          callback(canvas.toDataURL("image/jpeg", 0.82));
        } catch {
          callback(ev.target.result);
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  // =========================================================================
  // RESILIENT MULTI-PROVIDER AUTO-TRANSLATE ENGINE FOR ALL 7 LANGUAGES
  // Providers: 1) Google Translate (gtx) -> 2) MyMemory -> 3) Lingva
  // Protects [IMG1]/[IMG2] tokens & reports any offline/partial fallback clearly
  // =========================================================================
  const API_LANG_MAP = { nb: "no", en: "en", ar: "ar", ur: "ur", so: "so", tr: "tr", ku: "ku" };
  let _transFailedLangs = new Set();

  function resetTranslateReport() {
    _transFailedLangs = new Set();
  }

  function getLastTranslateReport() {
    const failedLangs = Array.from(_transFailedLangs);
    return { hadFallback: failedLangs.length > 0, failedLangs };
  }

  function formatTranslateWarning(lang) {
    const rep = getLastTranslateReport();
    if (!rep.hadFallback) return "";
    const codes = rep.failedLangs.map(l => l.toUpperCase()).join(", ");
    const map = {
      nb: `⚠️ Merk: Lagret, men automatisk oversettelse feilet for (${codes}) pga. nettverk/grense – originalteksten ble brukt midlertidig. Prøv «Oversett automatisk» på nytt senere.`,
      en: `⚠️ Note: Saved, but auto-translation could not reach online service for (${codes}); original text was kept temporarily. You can retry Auto-translate later.`,
      ar: `⚠️ تنبيه: تم الحفظ بنجاح، لكن تعذّر الاتصال بخدمة الترجمة التلقائية للغات (${codes}) فتم استخدام النص الأصلي مؤقتاً. يمكنك إعادة الضغط على «ترجمة تلقائية» لاحقاً.`,
      ur: `⚠️ نوٹ: محفوظ ہو گیا، لیکن (${codes}) کے لیے خودکار ترجمہ سروس دستیاب نہ تھی اس لیے اصل متن عارضی طور پر رکھا گیا۔`,
      so: `⚠️ Ogeysiis: Waa la kaydiyay, laakiin turjumaadda tooska ah way shaqeyn weyday (${codes}), qoraalka asalka ah ayaa si ku-meel-gaar ah loo hayay.`,
      tr: `⚠️ Not: Kaydedildi, ancak (${codes}) için otomatik çeviri servisine ulaşılamadı; orijinal metin geçici olarak korundu.`,
      ku: `⚠️ Agahdarî: Hat tomarkirin, lê wergerandina bixweber ji bo (${codes}) bi ser neket; nivîsa resen bi demkî hat parastin.`
    };
    return map[lang] || map.nb;
  }

  function detectSourceLang(text, hintLang) {
    const s = String(text || "");
    const hasAr = /[\u0600-\u06FF]/.test(s);
    if (hasAr) {
      if (hintLang === "ur" || /[ٹڈڑںےھپچژگ]/.test(s)) return "ur";
      return "ar";
    }
    if (hintLang && hintLang !== "ar" && hintLang !== "ur") return hintLang;
    if (/[æøåÆØÅ]|\b(og|er|til|med|for|som|av|vi|vårt|senteret|harstad)\b/i.test(s)) return "nb";
    if (/[ğışçĞİŞÇ]/.test(s)) return "tr";
    return "en";
  }

  function splitIntoTransChunks(text, maxLen) {
    const lines = String(text || "").split(/\n/);
    const chunks = [];
    let buf = "";
    for (const line of lines) {
      if ((buf ? buf.length + 1 : 0) + line.length <= maxLen) {
        buf = buf ? (buf + "\n" + line) : line;
      } else {
        if (buf) { chunks.push(buf); buf = ""; }
        if (line.length <= maxLen) {
          buf = line;
        } else {
          const words = line.split(/\s+/);
          let wbuf = "";
          for (const w of words) {
            if ((wbuf ? wbuf.length + 1 : 0) + w.length <= maxLen) {
              wbuf = wbuf ? (wbuf + " " + w) : w;
            } else {
              if (wbuf) chunks.push(wbuf);
              wbuf = w;
            }
          }
          if (wbuf) buf = wbuf;
        }
      }
    }
    if (buf) chunks.push(buf);
    return chunks.length ? chunks : [String(text || "")];
  }

  async function fetchTransJson(url, timeoutMs) {
    const ms = timeoutMs || 7000;
    if (typeof AbortController === "undefined") {
      const r = await fetch(url);
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const r = await fetch(url, { signal: ctrl.signal });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function translateChunkResilient(chunk, fromCode, toCode) {
    const cleanChunk = String(chunk || "");
    if (!cleanChunk.trim() || fromCode === toCode) return { ok: true, text: cleanChunk };

    // 1. Primary: Google Translate public endpoint (CORS-friendly, fast, all 7 languages)
    try {
      const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(fromCode)}&tl=${encodeURIComponent(toCode)}&dt=t&q=${encodeURIComponent(cleanChunk)}`;
      const gj = await fetchTransJson(gUrl, 7000);
      if (Array.isArray(gj) && Array.isArray(gj[0])) {
        const joined = gj[0].map(seg => (Array.isArray(seg) && typeof seg[0] === "string") ? seg[0] : "").join("").trim();
        if (joined) return { ok: true, text: joined };
      }
    } catch {}

    // 2. Fallback 1: MyMemory Translation API
    try {
      const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanChunk.slice(0, 480))}&langpair=${encodeURIComponent(fromCode)}|${encodeURIComponent(toCode)}`;
      const mj = await fetchTransJson(mUrl, 6500);
      const mt = mj && mj.responseData && mj.responseData.translatedText;
      if (mt && typeof mt === "string" && mt.trim() && !/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID LANGUAGE/i.test(mt)) {
        return { ok: true, text: mt.trim() };
      }
    } catch {}

    // 3. Fallback 2: Lingva Translate public API
    try {
      const lUrl = `https://lingva.ml/api/v1/${encodeURIComponent(fromCode)}/${encodeURIComponent(toCode)}/${encodeURIComponent(cleanChunk)}`;
      const lj = await fetchTransJson(lUrl, 6500);
      if (lj && typeof lj.translation === "string" && lj.translation.trim()) {
        return { ok: true, text: lj.translation.trim() };
      }
    } catch {}

    return { ok: false, text: cleanChunk };
  }

  async function translateOneLang(sourceText, srcLang, targetLang) {
    const txt = String(sourceText || "").trim();
    if (!txt) return { ok: true, text: "" };
    const effectiveSrc = detectSourceLang(txt, srcLang);
    if (targetLang === effectiveSrc) return { ok: true, text: txt };

    const fromCode = API_LANG_MAP[effectiveSrc] || "en";
    const toCode = API_LANG_MAP[targetLang] || "en";

    // Split around [IMG1], [IMG2], ... tokens so inline image markers are NEVER altered
    const segments = txt.split(/(\[IMG\d+\])/gi);
    let allOk = true;
    const outSegments = [];
    for (const seg of segments) {
      if (!seg) continue;
      if (/^\[IMG\d+\]$/i.test(seg)) {
        outSegments.push(seg.toUpperCase());
        continue;
      }
      if (!seg.trim()) {
        outSegments.push(seg);
        continue;
      }
      const chunks = splitIntoTransChunks(seg, 420);
      const translatedParts = [];
      for (const ch of chunks) {
        const resChunk = await translateChunkResilient(ch, fromCode, toCode);
        if (!resChunk.ok) allOk = false;
        translatedParts.push(resChunk.text);
      }
      outSegments.push(translatedParts.join("\n"));
    }
    return { ok: allOk, text: outSegments.join("") };
  }

  async function autoTranslateToAllLangs(sourceText, srcLang) {
    const res = {};
    const txt = String(sourceText || "").trim();
    LANGS.forEach(l => { res[l] = txt; });
    if (!txt) return res;

    const effectiveSrc = detectSourceLang(txt, srcLang);

    await Promise.all(LANGS.map(async (target) => {
      if (target === effectiveSrc) {
        res[target] = txt;
        return;
      }
      try {
        const r = await translateOneLang(txt, effectiveSrc, target);
        res[target] = r.text || txt;
        if (!r.ok) _transFailedLangs.add(target);
      } catch {
        _transFailedLangs.add(target);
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
    const iFnr = findCol(["fødsel", "fnr", "national id", "الرقم الوطني", "id"]);
    const iNat = findCol(["nasjonalitet", "nationality", "الجنسية", "statsborgerskap"]);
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
        nationality: iNat >= 0 ? cols[iNat] : "",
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

  // Synchronous pure-JS SHA-256 for safe client-side password hashing (works on HTTPS, HTTP & file://)
  function sha256Hex(input) {
    const str = unescape(encodeURIComponent(String(input || "")));
    const words = [];
    for (let i = 0; i < str.length; i++) {
      words[i >> 2] |= (str.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
    }
    const bitLen = str.length * 8;
    words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
    words[((bitLen + 64 >> 9) << 4) + 15] = bitLen;

    const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    const W = new Array(64);
    const rotr = (n, x) => (x >>> n) | (x << (32 - n));

    for (let i = 0; i < words.length; i += 16) {
      for (let t = 0; t < 16; t++) W[t] = words[i + t] | 0;
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3);
        const s1 = rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10);
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + K[t] + W[t]) | 0;
        const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(x => ((x >>> 0).toString(16)).padStart(8, "0")).join("");
  }

  function hashUserPassword(pw) {
    return sha256Hex("NKS_HARSTAD_RBAC_V1::" + String(pw || ""));
  }

  // All delegatable admin tools (tabs + top-bar utilities).
  // Note: "adm-users" (User & Permission Management) is strictly exclusive to Super-Admin "admin".
  const ADMIN_PERMISSION_DEFS = [
    {
      key: "adm-news", group: "tabs", icon: "📰",
      labels: { nb: "Nyheter & Aktiviteter", en: "News & Activities", ar: "الأخبار والأنشطة", ur: "خبریں اور سرگرمیاں", so: "Wararka & Hawlaha", tr: "Haberler & Etkinlikler", ku: "Nûçe & Çalakî" }
    },
    {
      key: "adm-ticker", group: "tabs", icon: "📢",
      labels: { nb: "Nyhetsstripe", en: "News Ticker", ar: "شريط الأخبار المتحرك", ur: "نیوز ٹکر", so: "Xariijinta Wararka", tr: "Haber Bandı", ku: "Şerîta Nûçeyan" }
    },
    {
      key: "adm-dhikr", group: "tabs", icon: "✨",
      labels: { nb: "Dhikr & Påminnelser", en: "Dhikr & Reminders", ar: "الأذكار والتذكيرات", ur: "اذکار اور یاددہانی", so: "Dikri & Xusuusin", tr: "Zikir & Hatırlatmalar", ku: "Zikir & Bîranîn" }
    },
    {
      key: "adm-quran", group: "tabs", icon: "📖",
      labels: { nb: "Koranskolen & Månedens Ridder", en: "Quran School & Knight of the Month", ar: "مدرسة القرآن الكريم وفارس الشهر", ur: "قرآن اسکول اور مہینے کا ستارہ", so: "Dugsiga Quraanka", tr: "Kur'an Okulu & Ayın Öğrencisi", ku: "Dibistana Quranê" }
    },
    {
      key: "adm-gallery", group: "tabs", icon: "🖼️",
      labels: { nb: "Bilde- & Videogalleri", en: "Photo & Video Gallery", ar: "معرض الصور والفيديو", ur: "تصاویر اور ویڈیو گیلری", so: "Sawirrada & Muuqaallada", tr: "Fotoğraf & Video Galerisi", ku: "Galeriya Wêne & Vîdyo" }
    },
    {
      key: "adm-greetings", group: "tabs", icon: "💐",
      labels: { nb: "Hilsener & kondolanser", en: "Greetings & Condolences", ar: "مناسبات اجتماعية (التهاني والتعازي)", ur: "مبارکباد اور تعزیت", so: "Hambalyo & Tacsi", tr: "Tebrikler & Taziye", ku: "Pîrozbahî & Sersaxî" }
    },
    {
      key: "adm-members", group: "tabs", icon: "👥",
      labels: { nb: "Medlemsregister", en: "Members Registry", ar: "سجل الأعضاء", ur: "ارکان رجسٹر", so: "Diiwaanka Xubnaha", tr: "Üye Kayıtları", ku: "Tomara Endaman" }
    },
    {
      key: "adm-sms", group: "tabs", icon: "📲",
      labels: { nb: "Masse-SMS", en: "Bulk SMS", ar: "رسائل SMS الجماعية", ur: "گروپ ایس ایم ایس", so: "Fariin-wadareedka SMS", tr: "Toplu SMS", ku: "SMS a Komî" }
    },
    {
      key: "adm-community", group: "tabs", icon: "🏛️",
      labels: { nb: "Fellesskap & Seksjoner", en: "Community & Sections", ar: "نبذة المجتمع وإظهار/إخفاء الأقسام", ur: "کمیونٹی اور سیکشنز", so: "Bulshada & Qaybaha", tr: "Topluluk & Bölümler", ku: "Civak & Beş" }
    },
    {
      key: "adm-settings", group: "tabs", icon: "⚙️",
      labels: { nb: "Konstanter, Styre & Donasjoner", en: "Constants, Board & Donations", ar: "الثوابت ومجلس الإدارة وبيانات التبرع", ur: "ترتیبات، بورڈ اور عطیات", so: "Goobta, Guddiga & Tabaruca", tr: "Sabitler, Yönetim & Bağış", ku: "Sabît, Deste & Bexş" }
    },
    {
      key: "tool-firebase", group: "tools", icon: "☁️",
      labels: { nb: "Manuell Firebase-synkronisering", en: "Manual Firebase Cloud Sync", ar: "مزامنة Firebase السحابية اليدوية", ur: "دستی Firebase ہم آہنگی", so: "Mideynta Firebase", tr: "Manuel Firebase Eşitleme", ku: "Hevdemkirina Firebase" }
    },
    {
      key: "tool-export", group: "tools", icon: "💾",
      labels: { nb: "Eksporter sikkerhetskopi (site-data.js)", en: "Export Backup (site-data.js)", ar: "تصدير النسخة الاحتياطية (site-data.js)", ur: "بیک اپ ایکسپورٹ (site-data.js)", so: "Dhoofi kaydka (site-data.js)", tr: "Yedek Dışa Aktar (site-data.js)", ku: "Kopiya Parastinê (site-data.js)" }
    }
  ];

  const ALL_DELEGATABLE_KEYS = ADMIN_PERMISSION_DEFS.map(p => p.key);
  const ALL_TAB_KEYS = ADMIN_PERMISSION_DEFS.filter(p => p.group === "tabs").map(p => p.key);

  function getAdminUsers() {
    STORE.settings = STORE.settings || {};
    if (!Array.isArray(STORE.settings.adminUsers)) STORE.settings.adminUsers = [];
    return STORE.settings.adminUsers;
  }

  function setAdminUsers(list) {
    STORE.settings = STORE.settings || {};
    STORE.settings.adminUsers = Array.isArray(list) ? list : [];
  }

  function getCurrentAdminSession() {
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) !== "1") return null;
    try {
      const raw = sessionStorage.getItem(ADMIN_USER_SESSION_KEY);
      if (!raw) {
        // Legacy active session defaults to Super-Admin "admin"
        return { username: "admin", displayName: "admin", isSuperAdmin: true, permissions: [...ALL_DELEGATABLE_KEYS, "adm-users"] };
      }
      const sess = JSON.parse(raw);
      if (!sess || !sess.username) return null;
      if (sess.isSuperAdmin || String(sess.username).toLowerCase() === "admin") {
        return { username: "admin", displayName: "admin", isSuperAdmin: true, permissions: [...ALL_DELEGATABLE_KEYS, "adm-users"] };
      }
      // Re-verify sub-user dynamically against STORE so revoked/edited permissions apply immediately
      const liveUser = getAdminUsers().find(u => u && String(u.username || "").toLowerCase() === String(sess.username).toLowerCase());
      if (!liveUser || liveUser.active === false) {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        sessionStorage.removeItem(ADMIN_USER_SESSION_KEY);
        return null;
      }
      return {
        username: liveUser.username,
        displayName: liveUser.displayName || liveUser.username,
        isSuperAdmin: false,
        permissions: Array.isArray(liveUser.permissions) ? liveUser.permissions.filter(k => k !== "adm-users") : []
      };
    } catch {
      return null;
    }
  }

  function isLoggedIn() {
    return !!getCurrentAdminSession();
  }

  function isSuperAdmin() {
    const s = getCurrentAdminSession();
    return !!(s && s.isSuperAdmin);
  }

  function hasPermission(permKey) {
    const s = getCurrentAdminSession();
    if (!s) return false;
    if (s.isSuperAdmin) return true;
    if (permKey === "adm-users") return false;
    return Array.isArray(s.permissions) && s.permissions.includes(permKey);
  }

  function clearAdminDomPanels() {
    document.querySelectorAll(".admin-panel-section").forEach(sec => {
      sec.innerHTML = "";
      sec.classList.remove("active");
    });
    document.querySelectorAll("#admin-tabs .admin-tab-btn").forEach(b => b.classList.remove("active"));
  }

  function enforceAdminPermissions() {
    const sess = getCurrentAdminSession();
    if (!sess) {
      closeModalById("modal-admin-panel");
      return;
    }
    const lang = getLang();
    const superLblMap = {
      nb: "Hovedadmin", en: "Super Admin", ar: "المسؤول الرئيسي",
      ur: "مرکزی منتظم", so: "Maamulaha Guud", tr: "Ana Yönetici", ku: "Rêveberê Sereke"
    };
    const badge = document.getElementById("admin-current-user-badge");
    if (badge) {
      badge.style.display = "inline-flex";
      if (sess.isSuperAdmin) {
        badge.style.background = "#fef3c7";
        badge.style.color = "#92400e";
        badge.textContent = `🛡️ admin (${superLblMap[lang] || superLblMap.nb})`;
      } else {
        badge.style.background = "#e0f2fe";
        badge.style.color = "#075985";
        badge.textContent = `👤 ${sess.displayName || sess.username}`;
      }
    }

    // Header tool buttons visibility
    const pushBtn = document.getElementById("btn-admin-cloud-push");
    if (pushBtn) pushBtn.style.display = hasPermission("tool-firebase") ? "" : "none";
    const pubBtn = document.getElementById("btn-admin-export-publish");
    if (pubBtn) pubBtn.style.display = hasPermission("tool-export") ? "" : "none";

    // Filter tabs & sections strictly by granted permissions
    const tabBtns = Array.from(document.querySelectorAll("#admin-tabs .admin-tab-btn[data-adm-tab]"));
    const allowedBtns = [];
    tabBtns.forEach(btn => {
      const tabId = btn.dataset.admTab;
      const ok = hasPermission(tabId);
      btn.style.display = ok ? "" : "none";
      const sec = document.getElementById(tabId);
      if (!ok) {
        btn.classList.remove("active");
        if (sec) {
          sec.classList.remove("active");
          sec.innerHTML = "";
        }
      } else {
        allowedBtns.push(btn);
      }
    });

    // Ensure an allowed tab is active
    const curActive = allowedBtns.find(b => b.classList.contains("active"));
    const activeBtn = curActive || allowedBtns[0];
    if (activeBtn) {
      const activeId = activeBtn.dataset.admTab;
      allowedBtns.forEach(b => b.classList.toggle("active", b === activeBtn));
      document.querySelectorAll(".admin-panel-section").forEach(sec => {
        sec.classList.toggle("active", sec.id === activeId);
      });
    }
  }

  function handleAdminEntry() {
    if (isLoggedIn()) {
      if (hasPermission("adm-news")) captureNewsDraftFromDom();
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
  let draftInlineCleanFlags = [];
  let draftCoverImg = "";
  let draftCoverClean = false;
  let draftPdfUrl = "";
  let draftPdfName = "";
  let editingBoardId = null;
  let memberFilterMode = "all"; // all | under15 | withdrawn
  let memberSearchQuery = "";

  function createEmptyNewsDraft() {
    const title = {}, excerpt = {}, body = {};
    const origT = {}, origE = {}, origB = {};
    LANGS.forEach(l => {
      title[l] = ""; excerpt[l] = ""; body[l] = "";
      origT[l] = ""; origE[l] = ""; origB[l] = "";
    });
    const cats = (STORE.settings && STORE.settings.newsCategories) || [];
    return {
      category: (cats[0] && cats[0].key) || "general",
      date: new Date().toISOString().slice(0, 10),
      title,
      excerpt,
      body,
      _orig: { title: origT, excerpt: origE, body: origB }
    };
  }

  function loadNewsDraftFromItem(item) {
    const d = createEmptyNewsDraft();
    if (!item) return d;
    d.category = item.category || d.category;
    d.date = item.date || d.date;
    LANGS.forEach(l => {
      const tv = (item.title && item.title[l]) || "";
      const ev = (item.excerpt && item.excerpt[l]) || "";
      const bv = (item.body && item.body[l]) || "";
      d.title[l] = tv;
      d.excerpt[l] = ev;
      d.body[l] = bv;
      d._orig.title[l] = tv;
      d._orig.excerpt[l] = ev;
      d._orig.body[l] = bv;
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
    const admGrTabBtn = document.getElementById("adm-tab-greetings-btn") || document.querySelector('[data-adm-tab="adm-greetings"]');
    if (admGrTabBtn) {
      const grTabMap = {
        nb: "💐 Hilsener & kondolanser",
        en: "💐 Greetings & Condolences",
        ar: "💐 مناسبات اجتماعية",
        ur: "💐 مبارکباد اور تعزیت",
        so: "💐 Hambalyo & Tacsi",
        tr: "💐 Tebrikler & Taziye",
        ku: "💐 Pîrozbahî & Sersaxî"
      };
      admGrTabBtn.textContent = grTabMap[lang] || grTabMap.nb;
    }
    const admUsrTabBtn = document.getElementById("adm-tab-users-btn") || document.querySelector('[data-adm-tab="adm-users"]');
    if (admUsrTabBtn) {
      const usrTabMap = {
        nb: "👤 Brukere & tilgang",
        en: "👤 Users & Permissions",
        ar: "👤 المستخدمون والصلاحيات",
        ur: "👤 صارفین اور اختیارات",
        so: "👤 Isticmaalayaasha & Ogolaanshaha",
        tr: "👤 Kullanıcılar & Yetkiler",
        ku: "👤 Bikarhêner & Desthilatî"
      };
      admUsrTabBtn.textContent = usrTabMap[lang] || usrTabMap.nb;
    }
    if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.refreshBadge === "function") {
      window.NKS_FIREBASE.refreshBadge();
    }
    enforceAdminPermissions();
    if (!isLoggedIn()) return;
    if (hasPermission("adm-news")) renderAdmNews();
    if (hasPermission("adm-ticker")) renderAdmTicker();
    if (hasPermission("adm-dhikr")) renderAdmDhikr();
    if (hasPermission("adm-quran")) renderAdmQuran();
    if (hasPermission("adm-gallery")) renderAdmGallery();
    if (hasPermission("adm-members")) renderAdmMembers();
    if (hasPermission("adm-sms")) renderAdmSms();
    if (hasPermission("adm-community")) renderAdmCommunity();
    if (hasPermission("adm-settings")) renderAdmSettings();
    if (hasPermission("adm-greetings")) renderAdmGreetings();
    if (isSuperAdmin()) renderAdmUsers();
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

    const origDhSea = {}, origDhRef = {}, origDhTxt = {};
    LANGS.forEach(l => {
      origDhSea[l] = editItem ? String((editItem.season && editItem.season[l]) || "").trim() : "";
      origDhRef[l] = editItem ? String((editItem.ref && editItem.ref[l]) || "").trim() : "";
      origDhTxt[l] = editItem ? String((editItem.text && editItem.text[l]) || "").trim() : "";
    });

    document.getElementById("adm-dh-autotrans").addEventListener("click", async () => {
      const srcSea = box.querySelector(`.adm-dh-sea[data-lang="${lang}"]`).value.trim();
      const srcRef = box.querySelector(`.adm-dh-ref[data-lang="${lang}"]`).value.trim();
      const srcTxt = box.querySelector(`.adm-dh-txt[data-lang="${lang}"]`).value.trim();
      const st = document.getElementById("adm-dh-status");
      if (!srcTxt && !srcSea) return;
      resetTranslateReport();
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
      const [trS, trR, trT] = await Promise.all([
        autoTranslateToAllLangs(srcSea, lang),
        autoTranslateToAllLangs(srcRef, lang),
        autoTranslateToAllLangs(srcTxt, lang)
      ]);
      LANGS.forEach(l => {
        if (l === lang) return;
        const si = box.querySelector(`.adm-dh-sea[data-lang="${l}"]`);
        const ri = box.querySelector(`.adm-dh-ref[data-lang="${l}"]`);
        const ti = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`);
        if (si && srcSea) si.value = trS[l];
        if (ri && srcRef) ri.value = trR[l];
        if (ti && srcTxt) ti.value = trT[l];
      });
      const warn = formatTranslateWarning(lang);
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.textContent = warn || tAdm("transDone");
      }
    });

    document.getElementById("adm-dh-save").addEventListener("click", async () => {
      const arabic = document.getElementById("adm-dh-arabic").value.trim();
      const srcSea = box.querySelector(`.adm-dh-sea[data-lang="${lang}"]`).value.trim();
      const srcRef = box.querySelector(`.adm-dh-ref[data-lang="${lang}"]`).value.trim();
      const srcTxt = box.querySelector(`.adm-dh-txt[data-lang="${lang}"]`).value.trim();
      if (!arabic && !srcTxt) return;

      const stPre = document.getElementById("adm-dh-status");
      resetTranslateReport();

      const seaChanged = !!editItem && srcSea !== origDhSea[lang];
      const refChanged = !!editItem && srcRef !== origDhRef[lang];
      const txtChanged = !!editItem && srcTxt !== origDhTxt[lang];
      const anySeaEmpty = LANGS.some(l => l !== lang && !box.querySelector(`.adm-dh-sea[data-lang="${l}"]`).value.trim());
      const anyRefEmpty = LANGS.some(l => l !== lang && !box.querySelector(`.adm-dh-ref[data-lang="${l}"]`).value.trim());
      const anyTxtEmpty = LANGS.some(l => l !== lang && !box.querySelector(`.adm-dh-txt[data-lang="${l}"]`).value.trim());

      const needS = (seaChanged || anySeaEmpty) && !!(srcSea || "Dhikr");
      const needR = (refChanged || anyRefEmpty) && !!(srcRef || "Nor Kultursenter");
      const needT = (txtChanged || anyTxtEmpty) && !!(srcTxt || arabic);

      if ((needS || needR || needT) && stPre) {
        stPre.className = "alert-box alert-info";
        stPre.style.display = "block";
        stPre.textContent = tAdm("translating");
      }

      const [autoS, autoR, autoT] = await Promise.all([
        needS ? autoTranslateToAllLangs(srcSea || "Dhikr", lang) : null,
        needR ? autoTranslateToAllLangs(srcRef || "Nor Kultursenter", lang) : null,
        needT ? autoTranslateToAllLangs(srcTxt || arabic, lang) : null
      ]);

      const seasonObj = {}, refObj = {}, textObj = {};
      LANGS.forEach(l => {
        const sv = box.querySelector(`.adm-dh-sea[data-lang="${l}"]`).value.trim();
        const rv = box.querySelector(`.adm-dh-ref[data-lang="${l}"]`).value.trim();
        const tv = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`).value.trim();
        if (l === lang) {
          seasonObj[l] = sv || (autoS && autoS[l]) || srcSea;
          refObj[l] = rv || (autoR && autoR[l]) || srcRef;
          textObj[l] = tv || (autoT && autoT[l]) || srcTxt || arabic;
        } else {
          const manS = !!editItem && sv && sv !== origDhSea[l];
          const manR = !!editItem && rv && rv !== origDhRef[l];
          const manT = !!editItem && tv && tv !== origDhTxt[l];
          seasonObj[l] = manS ? sv : ((seaChanged || !sv) && autoS ? autoS[l] : (sv || srcSea));
          refObj[l] = manR ? rv : ((refChanged || !rv) && autoR ? autoR[l] : (rv || srcRef));
          textObj[l] = manT ? tv : ((txtChanged || !tv) && autoT ? autoT[l] : (tv || srcTxt || arabic));
        }
      });

      const warn = formatTranslateWarning(lang);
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
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = warn || ("✅ " + tAdm("savedOk"));
      }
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
      draftCoverClean = !!editingItem.cleanWatermark;
      draftInlineImgs = [...(editingItem.inlineImages || [])];
      draftInlineCleanFlags = Array.isArray(editingItem.inlineCleanFlags)
        ? [...editingItem.inlineCleanFlags]
        : draftInlineImgs.map(() => false);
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

    const sortedAdmNews = (STORE.news || []).slice().sort((a, b) => String((b && b.date) || "").localeCompare(String((a && a.date) || "")));
    const newsListHtml = sortedAdmNews.map(n => `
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
          const i = Number(btn.dataset.idx);
          draftInlineImgs.splice(i, 1);
          draftInlineCleanFlags.splice(i, 1);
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
        draftCoverClean = true;
        renderCoverPreview();
      });
    });

    // Inline image upload + auto watermark + auto-insert [IMGx] marker (keeps all typed text!)
    const inlInput = document.getElementById("adm-news-inline-file");
    if (inlInput) inlInput.addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], (dataUrl) => {
        draftInlineImgs.push(dataUrl);
        draftInlineCleanFlags.push(true);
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

    // Auto-translate button (refreshes ALL other 6 languages from active display language!)
    const autoBtn = document.getElementById("adm-news-autotrans");
    if (autoBtn) autoBtn.addEventListener("click", async () => {
      captureNewsDraftFromDom();
      const st = document.getElementById("adm-news-status");
      const srcT = (newsDraft.title[lang] || "").trim();
      const srcE = (newsDraft.excerpt[lang] || "").trim();
      const srcB = (newsDraft.body[lang] || "").trim();
      if (!srcT && !srcB) return;
      resetTranslateReport();
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
      const [trT, trE, trB] = await Promise.all([
        srcT ? autoTranslateToAllLangs(srcT, lang) : null,
        srcE ? autoTranslateToAllLangs(srcE, lang) : null,
        srcB ? autoTranslateToAllLangs(srcB, lang) : null
      ]);
      LANGS.forEach(l => {
        if (l === lang) return;
        const ti = box.querySelector(`.adm-news-title[data-lang="${l}"]`);
        const ei = box.querySelector(`.adm-news-excerpt[data-lang="${l}"]`);
        const bi = box.querySelector(`.adm-news-body[data-lang="${l}"]`);
        if (ti && trT) { ti.value = trT[l]; newsDraft.title[l] = trT[l]; }
        if (ei && trE) { ei.value = trE[l]; newsDraft.excerpt[l] = trE[l]; }
        if (bi && trB) { bi.value = trB[l]; newsDraft.body[l] = trB[l]; }
      });
      const warn = formatTranslateWarning(lang);
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.textContent = warn || tAdm("transDone");
      }
    });

    // Explicit Reset / New Post button
    const resetBtn = document.getElementById("adm-news-reset");
    if (resetBtn) resetBtn.addEventListener("click", () => {
      editingNewsId = null;
      newsDraft = createEmptyNewsDraft();
      draftCoverImg = "";
      draftCoverClean = false;
      draftInlineImgs = [];
      draftInlineCleanFlags = [];
      draftPdfUrl = "";
      draftPdfName = "";
      renderAdmNews();
    });

    // Save / Publish News (auto-translates new posts AND auto re-translates edited posts!)
    const saveBtn = document.getElementById("adm-news-save");
    if (saveBtn) saveBtn.addEventListener("click", async () => {
      captureNewsDraftFromDom();
      const orig = newsDraft._orig || { title: {}, excerpt: {}, body: {} };
      const titleObj = {}, excerptObj = {}, bodyObj = {};

      // Active display language is the primary source; fallback to first non-empty language
      const srcLang = ((newsDraft.title[lang] || "").trim() || (newsDraft.body[lang] || "").trim())
        ? lang
        : (LANGS.find(l => (newsDraft.title[l] || "").trim() || (newsDraft.body[l] || "").trim()) || lang);

      const srcT = (newsDraft.title[srcLang] || "").trim();
      const srcE = (newsDraft.excerpt[srcLang] || "").trim();
      const srcB = (newsDraft.body[srcLang] || "").trim();
      if (!srcT && !srcB) return;

      const tChanged = !!editingNewsId && srcT !== String((orig.title && orig.title[srcLang]) || "").trim();
      const eChanged = !!editingNewsId && srcE !== String((orig.excerpt && orig.excerpt[srcLang]) || "").trim();
      const bChanged = !!editingNewsId && srcB !== String((orig.body && orig.body[srcLang]) || "").trim();

      const anyTEmpty = LANGS.some(l => l !== srcLang && !(newsDraft.title[l] || "").trim());
      const anyEEmpty = LANGS.some(l => l !== srcLang && !(newsDraft.excerpt[l] || "").trim());
      const anyBEmpty = LANGS.some(l => l !== srcLang && !(newsDraft.body[l] || "").trim());

      const needT = (tChanged || anyTEmpty) && !!srcT;
      const needE = (eChanged || anyEEmpty || tChanged) && !!(srcE || srcT);
      const needB = (bChanged || anyBEmpty) && !!(srcB || srcE || srcT);

      resetTranslateReport();
      if (needT || needE || needB) {
        const st = document.getElementById("adm-news-status");
        if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
      }

      const [autoT, autoE, autoB] = await Promise.all([
        needT ? autoTranslateToAllLangs(srcT, srcLang) : null,
        needE ? autoTranslateToAllLangs(srcE || srcT, srcLang) : null,
        needB ? autoTranslateToAllLangs(srcB || srcE || srcT, srcLang) : null
      ]);

      LANGS.forEach(l => {
        const tv = (newsDraft.title[l] || "").trim();
        const ev = (newsDraft.excerpt[l] || "").trim();
        const bv = (newsDraft.body[l] || "").trim();
        if (l === srcLang) {
          titleObj[l] = tv || srcT;
          excerptObj[l] = ev || srcE || titleObj[l];
          bodyObj[l] = bv || srcB || excerptObj[l];
        } else {
          const origT = String((orig.title && orig.title[l]) || "").trim();
          const origE = String((orig.excerpt && orig.excerpt[l]) || "").trim();
          const origB = String((orig.body && orig.body[l]) || "").trim();
          const manT = !!editingNewsId && tv && tv !== origT;
          const manE = !!editingNewsId && ev && ev !== origE;
          const manB = !!editingNewsId && bv && bv !== origB;

          titleObj[l] = manT ? tv : ((tChanged || !tv) && autoT ? autoT[l] : (tv || srcT));
          excerptObj[l] = manE ? ev : ((eChanged || tChanged || !ev) && autoE ? autoE[l] : (ev || titleObj[l]));
          bodyObj[l] = manB ? bv : ((bChanged || !bv) && autoB ? autoB[l] : (bv || excerptObj[l]));
        }
      });

      if (!Object.values(titleObj).some(Boolean)) return;

      const warn = formatTranslateWarning(lang);
      const record = {
        id: editingNewsId || ("n_" + Date.now()),
        category: newsDraft.category || "general",
        date: newsDraft.date || new Date().toISOString().slice(0, 10),
        image: draftCoverImg || "images/mosque-exterior.jpg",
        cleanWatermark: draftCoverImg ? draftCoverClean : true,
        inlineImages: [...draftInlineImgs],
        inlineCleanFlags: [...draftInlineCleanFlags],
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
      STORE.news.sort((a, b) => String((b && b.date) || "").localeCompare(String((a && a.date) || "")));

      editingNewsId = null;
      newsDraft = createEmptyNewsDraft();
      draftCoverImg = "";
      draftCoverClean = false;
      draftInlineImgs = [];
      draftInlineCleanFlags = [];
      draftPdfUrl = "";
      draftPdfName = "";
      saveStore();
      renderAdmNews();
      const st = document.getElementById("adm-news-status");
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = warn || ("✅ " + tAdm("savedOk"));
      }
      if (typeof window.NKS_TOAST === "function" && (warn || !window.NKS_FIREBASE || !window.NKS_FIREBASE.isReady())) {
        window.NKS_TOAST(warn || ("✅ " + tAdm("savedOk")), warn ? "warn" : "success", warn ? 7000 : 4500);
      }
    });

    box.querySelectorAll(".adm-edit-news").forEach(btn => {
      btn.addEventListener("click", () => {
        editingNewsId = btn.dataset.id;
        const found = STORE.news.find(n => n.id === editingNewsId);
        newsDraft = loadNewsDraftFromItem(found);
        draftCoverImg = (found && found.image) || "images/mosque-exterior.jpg";
        draftCoverClean = !!(found && found.cleanWatermark);
        draftInlineImgs = found && Array.isArray(found.inlineImages) ? [...found.inlineImages] : [];
        draftInlineCleanFlags = found && Array.isArray(found.inlineCleanFlags)
          ? [...found.inlineCleanFlags]
          : draftInlineImgs.map(() => false);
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

  // ---- TAB 2: NEWS TICKER (Edit + Duration + Auto-Translate across ALL 7 languages) ----
  let editingTickerId = null;

  function renderAdmTicker() {
    const box = document.getElementById("adm-ticker");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.ticker = STORE.ticker || [];
    const editTk = editingTickerId ? STORE.ticker.find(t => t.id === editingTickerId) : null;

    const TK_IMP_I18N = {
      nb: {
        checkbox: "🚨 Viktig kunngjøring (rød vanlig tekst med blinkende effekt)",
        badge: "🚨 Viktig",
        toggleTitle: "Bytt mellom viktig (blinkende rød) og vanlig"
      },
      en: {
        checkbox: "🚨 Important News (regular red text with blinking attention effect)",
        badge: "🚨 Important",
        toggleTitle: "Toggle Important (blinking red) / Normal"
      },
      ar: {
        checkbox: "🚨 خبر هام (خط عادي باللون الأحمر ويظهر بشكل متقطع كالغماز للفت الانتباه)",
        badge: "🚨 خبر هام",
        toggleTitle: "تبديل خبر هام (أحمر متقطع) / عادي"
      },
      ur: {
        checkbox: "🚨 اہم خبر (عام سرخ اور جھلملاتا متن)",
        badge: "🚨 اہم خبر",
        toggleTitle: "اہم (سرخ جھلملاتا) / عام تبدیل کریں"
      },
      so: {
        checkbox: "🚨 War muhiim ah (guduud caadi ah oo libiqsanaya)",
        badge: "🚨 Muhiim",
        toggleTitle: "U beddel muhiim / caadi"
      },
      tr: {
        checkbox: "🚨 Önemli Duyuru (normal kırmızı, yanıp sönen dikkat çekici metin)",
        badge: "🚨 Önemli",
        toggleTitle: "Önemli (yanıp sönen kırmızı) / Normal değiştir"
      },
      ku: {
        checkbox: "🚨 Nûçeya Girîng (sor a asayî û bi çirûskê)",
        badge: "🚨 Girîng",
        toggleTitle: "Girîng / Asayî biguherîne"
      }
    };
    const tkImp = TK_IMP_I18N[lang] || TK_IMP_I18N.nb;

    const rows = STORE.ticker.map(tk => `
      <tr style="${tk.important ? "background:#fff5f5;" : ""}">
        <td style="white-space:normal;min-width:220px;">
          ${tk.important ? `<span style="display:inline-block;background:#dc2626;color:#fff;font-size:0.72rem;font-weight:800;padding:2px 7px;border-radius:99px;margin-inline-end:6px;">${escapeHtml(tkImp.badge)}</span>` : ""}
          <span style="${tk.important ? "color:#c81e1e;font-weight:400;" : ""}">${escapeHtml(pickLang(tk.text, lang))}</span>
        </td>
        <td>${escapeHtml(tk.startDate || "—")} → ${escapeHtml(tk.endDate || "—")}</td>
        <td>${tk.active ? "✅" : "⏸️"}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn ${tk.important ? "btn-danger" : "btn-outline"} btn-sm adm-imp-tk" data-id="${tk.id}" title="${escapeHtml(tkImp.toggleTitle)}">🚨</button>
          <button type="button" class="btn btn-outline btn-sm adm-edit-tk" data-id="${tk.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-outline btn-sm adm-toggle-tk" data-id="${tk.id}">${tk.active ? "⏸️" : "▶️"}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-tk" data-id="${tk.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const langFields = LANGS.map(l => {
      const val = editTk ? ((editTk.text && editTk.text[l]) || "") : "";
      return `
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblTickerText"))} (${l.toUpperCase()})</label>
          <input type="text" class="form-control adm-tk-txt" data-lang="${l}" value="${escapeHtml(val)}" />
        </div>`;
    }).join("");

    const saveLbl = editTk
      ? (isAr ? "💾 حفظ تعديل الخبر في الشريط" : "💾 Lagre endring i stripe")
      : tMain("btnSave");
    const cancelLbl = isAr ? "إلغاء التعديل / خبر جديد" : "Avbryt / Ny";

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(tAdm("tickerHead"))}${editTk ? ` — ✏️ ${escapeHtml(pickLang(editTk.text, lang))}` : ""}</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold btn-sm" id="adm-tk-autotrans">${escapeHtml(tAdm("autoTransBtn"))}</button>
          ${editTk ? `<button type="button" class="btn btn-outline btn-sm" id="adm-tk-cancel">${escapeHtml(cancelLbl)}</button>` : ""}
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblStartDate"))}</label>
          <input type="date" id="adm-tk-start" class="form-control" value="${escapeHtml((editTk && editTk.startDate) || new Date().toISOString().slice(0, 10))}" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblEndDate"))}</label>
          <input type="date" id="adm-tk-end" class="form-control" value="${escapeHtml((editTk && editTk.endDate) || "2027-12-31")}" />
        </div>
      </div>
      <label style="display:flex;align-items:center;gap:9px;font-size:0.88rem;font-weight:800;color:#b91c1c;background:#fef2f2;border:1.5px solid #fecaca;border-radius:10px;padding:9px 12px;margin-bottom:12px;cursor:pointer;">
        <input type="checkbox" id="adm-tk-important" ${editTk && editTk.important ? "checked" : ""} style="width:17px;height:17px;accent-color:#dc2626;" />
        <span>${escapeHtml(tkImp.checkbox)}</span>
      </label>
      <div class="form-grid-2">${langFields}</div>
      <div id="adm-tk-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-primary" id="adm-tk-add">${escapeHtml(saveLbl)}</button>

      <div class="table-responsive" style="margin-top:16px;">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(tAdm("lblTickerText"))}</th><th>${escapeHtml(tAdm("lblStartDate"))} / ${escapeHtml(tAdm("lblEndDate"))}</th><th>${escapeHtml(tAdm("lblActive"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    const cancelBtn = document.getElementById("adm-tk-cancel");
    if (cancelBtn) cancelBtn.addEventListener("click", () => {
      editingTickerId = null;
      renderAdmTicker();
    });

    const origTkText = {};
    LANGS.forEach(l => {
      origTkText[l] = editTk ? String((editTk.text && editTk.text[l]) || "").trim() : "";
    });

    const autoBtn = document.getElementById("adm-tk-autotrans");
    if (autoBtn) autoBtn.addEventListener("click", async () => {
      const src = box.querySelector(`.adm-tk-txt[data-lang="${lang}"]`).value.trim();
      if (!src) return;
      const st = document.getElementById("adm-tk-status");
      resetTranslateReport();
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
      const tr = await autoTranslateToAllLangs(src, lang);
      LANGS.forEach(l => {
        if (l === lang) return;
        const inp = box.querySelector(`.adm-tk-txt[data-lang="${l}"]`);
        if (inp) inp.value = tr[l];
      });
      const warn = formatTranslateWarning(lang);
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.textContent = warn || tAdm("transDone");
      }
    });

    const addBtn = document.getElementById("adm-tk-add");
    if (addBtn) addBtn.addEventListener("click", async () => {
      const curVal = box.querySelector(`.adm-tk-txt[data-lang="${lang}"]`).value.trim();
      const srcLang = curVal ? lang : (LANGS.find(l => box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim()) || lang);
      const srcVal = box.querySelector(`.adm-tk-txt[data-lang="${srcLang}"]`).value.trim();
      if (!srcVal) return;

      const srcChanged = !!editTk && srcVal !== origTkText[srcLang];
      const anyEmpty = LANGS.some(l => l !== srcLang && !box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim());

      resetTranslateReport();
      const stPre = document.getElementById("adm-tk-status");
      if ((srcChanged || anyEmpty) && stPre) {
        stPre.className = "alert-box alert-info";
        stPre.style.display = "block";
        stPre.textContent = tAdm("translating");
      }

      const autoMap = (srcChanged || anyEmpty) ? await autoTranslateToAllLangs(srcVal, srcLang) : null;
      const textObj = {};
      LANGS.forEach(l => {
        const v = box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim();
        if (l === srcLang) {
          textObj[l] = srcVal;
        } else {
          const manEdited = !!editTk && v && v !== origTkText[l];
          textObj[l] = manEdited ? v : ((srcChanged || !v) && autoMap ? autoMap[l] : (v || srcVal));
        }
      });

      const warn = formatTranslateWarning(lang);
      const startDate = document.getElementById("adm-tk-start").value;
      const endDate = document.getElementById("adm-tk-end").value;
      const important = !!(document.getElementById("adm-tk-important") && document.getElementById("adm-tk-important").checked);

      if (editingTickerId) {
        const idx = STORE.ticker.findIndex(t => t.id === editingTickerId);
        if (idx >= 0) {
          STORE.ticker[idx] = { ...STORE.ticker[idx], startDate, endDate, important, text: textObj };
        }
        editingTickerId = null;
      } else {
        STORE.ticker.unshift({
          id: "tk_" + Date.now(),
          active: true,
          important,
          startDate,
          endDate,
          text: textObj
        });
      }
      saveStore();
      renderAdmTicker();
      const st = document.getElementById("adm-tk-status");
      if (st) {
        st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = warn || ("✅ " + tAdm("savedOk"));
      }
    });

    box.querySelectorAll(".adm-imp-tk").forEach(b => b.addEventListener("click", () => {
      const item = STORE.ticker.find(t => t.id === b.dataset.id);
      if (item) { item.important = !item.important; saveStore(); renderAdmTicker(); }
    }));

    box.querySelectorAll(".adm-edit-tk").forEach(b => b.addEventListener("click", () => {
      editingTickerId = b.dataset.id;
      renderAdmTicker();
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-toggle-tk").forEach(b => b.addEventListener("click", () => {
      const item = STORE.ticker.find(t => t.id === b.dataset.id);
      if (item) { item.active = !item.active; saveStore(); renderAdmTicker(); }
    }));

    box.querySelectorAll(".adm-del-tk").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingTickerId === b.dataset.id) editingTickerId = null;
      STORE.ticker = STORE.ticker.filter(t => t.id !== b.dataset.id);
      saveStore();
      renderAdmTicker();
    }));
  }

  // ---- TAB 3: QURAN SCHOOL & KNIGHT OF THE MONTH ("فارس الشهر") + ARCHIVE EDIT/DELETE ----
  let editingKnightArchiveIdx = null;

  function renderAdmQuran() {
    const box = document.getElementById("adm-quran");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    const qs = STORE.quranSchool;
    qs.knightArchive = Array.isArray(qs.knightArchive) ? qs.knightArchive : [];
    const kn = qs.knight || {};

    const nameNote = isAr
      ? "اسم الطفل (يُحفظ كما يُكتب بالعربية أو اللاتينية دون ترجمة)"
      : "Barnets navn (beholdes nøyaktig slik det skrives, uten oversettelse)";
    const archHead = isAr
      ? `🏅 أرشيف فرسان الشهر السابقين (${qs.knightArchive.length})`
      : `🏅 Arkiv – Tidligere månedens riddere (${qs.knightArchive.length})`;
    const editArchHead = isAr
      ? "✏️ تعديل بيانات فارس في الأرشيف"
      : "✏️ Rediger arkivert ridder";

    const editingArchItem = (editingKnightArchiveIdx !== null && qs.knightArchive[editingKnightArchiveIdx])
      ? qs.knightArchive[editingKnightArchiveIdx]
      : null;

    const archiveRows = qs.knightArchive.map((a, idx) => `
      <tr>
        <td><strong dir="auto">${escapeHtml(typeof a.name === "object" ? (a.name.ar || pickLang(a.name, lang)) : (a.name || ""))}</strong></td>
        <td>${escapeHtml(pickLang(a.month, lang))}</td>
        <td style="white-space:normal;min-width:200px;">${escapeHtml(pickLang(a.message, lang))}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-kn-arch" data-idx="${idx}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-kn-arch" data-idx="${idx}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const archEditFormHtml = editingArchItem ? `
      <div style="border:1.5px solid var(--gold);border-radius:12px;padding:12px;margin:12px 0;background:#fdfaf3;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="color:var(--andalus-deep);">${escapeHtml(editArchHead)}</strong>
          <button type="button" class="btn btn-outline btn-sm" id="adm-kn-arch-cancel">${isAr ? "إلغاء" : "Avbryt"}</button>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(nameNote)}</label>
            <input type="text" id="adm-kn-arch-name" class="form-control" dir="auto" value="${escapeHtml(typeof editingArchItem.name === "object" ? (editingArchItem.name.ar || pickLang(editingArchItem.name, lang)) : (editingArchItem.name || ""))}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblMonth"))} (${lang.toUpperCase()})</label>
            <input type="text" id="adm-kn-arch-month" class="form-control" value="${escapeHtml(pickLang(editingArchItem.month, lang))}" />
          </div>
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblEncouragement"))} (${lang.toUpperCase()})</label>
          <textarea rows="2" id="adm-kn-arch-msg" class="form-control">${escapeHtml(pickLang(editingArchItem.message, lang))}</textarea>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="adm-kn-arch-save">${isAr ? "💾 حفظ تعديل الأرشيف" : "💾 Lagre endring"}</button>
      </div>
    ` : "";

    box.innerHTML = `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("knightHead"))}</h4>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(nameNote)}</label>
          <input type="text" id="adm-kn-name" class="form-control" dir="auto" value="${escapeHtml(typeof kn.name === "object" ? (kn.name.ar || pickLang(kn.name, lang)) : (kn.name || ""))}" />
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
      <h4 style="margin:0 0 8px;color:var(--andalus-deep);">${escapeHtml(archHead)}</h4>
      ${archEditFormHtml}
      ${qs.knightArchive.length ? `
        <div class="table-responsive" style="margin-bottom:16px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>${escapeHtml(tAdm("lblStudentName"))}</th>
                <th>${escapeHtml(tAdm("lblMonth"))}</th>
                <th>${escapeHtml(tAdm("lblEncouragement"))}</th>
                <th>${escapeHtml(tAdm("colActions"))}</th>
              </tr>
            </thead>
            <tbody>${archiveRows}</tbody>
          </table>
        </div>
      ` : `<p style="font-size:0.86rem;color:var(--ink-muted);">${isAr ? "لا يوجد عناصر في أرشيف فرسان الشهر حالياً." : "Ingen arkiverte riddere ennå."}</p>`}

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

      const prevNameStr = typeof kn.name === "object" ? (kn.name.ar || pickLang(kn.name, lang)) : (kn.name || "");
      if (prevNameStr && prevNameStr !== newName) {
        qs.knightArchive = qs.knightArchive || [];
        qs.knightArchive.unshift({ name: prevNameStr, month: kn.month, message: kn.message });
      }
      const [trMonth, trMsg] = await Promise.all([
        autoTranslateToAllLangs(newMonth, lang),
        autoTranslateToAllLangs(newMsg, lang)
      ]);
      // Keep child's name verbatim as typed (no translation)
      qs.knight = { name: newName, month: trMonth, message: trMsg, photo: pendingKnightPhoto };
      saveStore();
      renderAdmQuran();
      const st = document.getElementById("adm-kn-status");
      if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
    });

    box.querySelectorAll(".adm-edit-kn-arch").forEach(btn => {
      btn.addEventListener("click", () => {
        editingKnightArchiveIdx = Number(btn.dataset.idx);
        renderAdmQuran();
      });
    });

    box.querySelectorAll(".adm-del-kn-arch").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        const idx = Number(btn.dataset.idx);
        qs.knightArchive.splice(idx, 1);
        if (editingKnightArchiveIdx === idx) editingKnightArchiveIdx = null;
        saveStore();
        renderAdmQuran();
      });
    });

    const cancelArchBtn = document.getElementById("adm-kn-arch-cancel");
    if (cancelArchBtn) {
      cancelArchBtn.addEventListener("click", () => {
        editingKnightArchiveIdx = null;
        renderAdmQuran();
      });
    }

    const saveArchBtn = document.getElementById("adm-kn-arch-save");
    if (saveArchBtn && editingKnightArchiveIdx !== null) {
      saveArchBtn.addEventListener("click", async () => {
        const aName = document.getElementById("adm-kn-arch-name").value.trim();
        const aMonth = document.getElementById("adm-kn-arch-month").value.trim();
        const aMsg = document.getElementById("adm-kn-arch-msg").value.trim();
        if (!aName) return;
        const prev = qs.knightArchive[editingKnightArchiveIdx] || {};
        const [trM, trMsg] = await Promise.all([
          autoTranslateToAllLangs(aMonth, lang),
          autoTranslateToAllLangs(aMsg, lang)
        ]);
        qs.knightArchive[editingKnightArchiveIdx] = {
          ...prev,
          name: aName,
          month: { ...(typeof prev.month === "object" ? prev.month : {}), ...trM, [lang]: aMonth },
          message: { ...(typeof prev.message === "object" ? prev.message : {}), ...trMsg, [lang]: aMsg }
        };
        editingKnightArchiveIdx = null;
        saveStore();
        renderAdmQuran();
        const st = document.getElementById("adm-kn-status");
        if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
      });
    }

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
          ${watermarkImgHtml(p.src, p.cleanWatermark)}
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
        cleanWatermark: true,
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

  // ---- TAB 5: MEMBERS REGISTRY (Search, Full Edit with FNR Confirmation, Excel Import/Export, Print, Under-15 Report) ----
  let editingMemberId = null;

  function getFilteredMembers() {
    const q = memberSearchQuery.trim().toLowerCase();
    return (STORE.members || []).filter(m => {
      if (memberFilterMode === "under15" && !wasRegisteredBefore15(m)) return false;
      if (memberFilterMode === "withdrawn" && m.status !== "withdrawn") return false;
      if (!q) return true;
      const hay = `${m.firstName} ${m.lastName} ${m.fnr} ${m.nationality || ""} ${m.phone} ${m.address} ${m.email}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderAdmMembers() {
    const box = document.getElementById("adm-members");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    const list = getFilteredMembers();
    const groups = STORE.settings.smsGroups || [];
    const groupOpts = groups.map(g => `<option value="${g.key}">${escapeHtml(pickLang(g.labels, lang))}</option>`).join("");

    const editM = editingMemberId ? (STORE.members || []).find(m => m.id === editingMemberId) : null;

    const natLabelMap = {
      nb: "Nasjonalitet",
      en: "Nationality",
      ar: "الجنسية",
      ur: "قومیت",
      so: "Jinsiyadda",
      tr: "Uyruk",
      ku: "Netewe"
    };
    const natLbl = natLabelMap[lang] || "Nasjonalitet";

    const L = {
      editHead: isAr ? "✏️ تعديل بيانات العضو" : "✏️ Rediger medlemsopplysninger",
      fnrWarn: isAr
        ? "تنبيه: الرقم الوطني (Fødselsnummer) معرّف رسمي حساس. لن يُحفظ أي تغيير إلا بعد تأكيد التنبيه وضغط زر «التعديل لاعتماد التعديلات»."
        : "Advarsel: Fødselsnummer er en sensitiv identifikator. Endringer lagres ikke automatisk før du bekrefter og klikker «Lagre endringer».",
      confirmFnrChange: isAr
        ? "⚠️ تنبيه تأكيد: أنت على وشك تعديل الرقم الوطني (Fødselsnummer) لهذا العضو!\n\nهل أنت متأكد من أن الرقم الوطني الجديد صحيح وتريد اعتماده؟"
        : "⚠️ Bekreftelse: Du er i ferd med å endre fødselsnummeret til dette medlemmet!\n\nEr du sikker på at det nye fødselsnummeret er riktig?",
      invalidFnrMsg: isAr
        ? "❌ الرقم الوطني المدخل غير صحيح (يجب أن يتكون من 11 رقماً بصيغة DDMMYYXXXXX صحيحة)."
        : "❌ Ugyldig fødselsnummer (må være 11 sifre med gyldig dato DDMMYYXXXXX).",
      applyEditBtn: isAr ? "💾 التعديل لاعتماد التعديلات" : "💾 Lagre endringer (Bekreft)",
      cancelEditBtn: isAr ? "إلغاء التعديل" : "Avbryt",
      lblRegDate: isAr ? "تاريخ التسجيل" : "Registrert dato",
      lblConfirm15: isAr ? "تأكيد العضوية بعد سن 15" : "Bekreftet etter 15 år",
      lblNat: natLbl,
      natPh: isAr ? "مثال: سوري / نرويجي..." : "Norsk / Syrisk..."
    };

    const editFormHtml = editM ? `
      <div id="adm-mem-edit-card" style="border:2px solid var(--gold);border-radius:12px;padding:14px;margin-bottom:14px;background:#fdfaf3;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <strong style="color:var(--andalus-deep);font-size:1rem;">${escapeHtml(L.editHead)}: ${escapeHtml(editM.firstName)} ${escapeHtml(editM.lastName)}</strong>
          <button type="button" class="btn btn-outline btn-sm" id="adm-mem-edit-cancel">${escapeHtml(L.cancelEditBtn)}</button>
        </div>
        <div class="alert-box alert-warn" style="font-size:0.82rem;margin-bottom:10px;">⚠️ ${escapeHtml(L.fnrWarn)}</div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(tMain("lblFirstName"))}</label>
            <input type="text" id="em-fn" class="form-control" value="${escapeHtml(editM.firstName || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblLastName"))}</label>
            <input type="text" id="em-ln" class="form-control" value="${escapeHtml(editM.lastName || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblFnr"))} <span style="color:#b45309;font-weight:700;">(⚠️)</span></label>
            <input type="text" id="em-fnr" class="form-control" maxlength="11" value="${escapeHtml(editM.fnr || "")}" data-orig-fnr="${escapeHtml(editM.fnr || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.lblNat)}</label>
            <input type="text" id="em-nat" class="form-control" value="${escapeHtml(editM.nationality || "")}" placeholder="${escapeHtml(L.natPh)}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblPhone"))}</label>
            <input type="tel" id="em-ph" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" value="${escapeHtml(editM.phone || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblEmail"))}</label>
            <input type="email" id="em-email" class="form-control" value="${escapeHtml(editM.email || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblAddress"))}</label>
            <input type="text" id="em-addr" class="form-control" value="${escapeHtml(editM.address || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("colGroup"))}</label>
            <select id="em-grp" class="form-control">
              ${groups.map(g => `<option value="${g.key}" ${(editM.group || "all") === g.key ? "selected" : ""}>${escapeHtml(pickLang(g.labels, lang))}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("colStatus"))}</label>
            <select id="em-status" class="form-control">
              <option value="active" ${editM.status !== "withdrawn" ? "selected" : ""}>${escapeHtml(tAdm("statusActive"))}</option>
              <option value="withdrawn" ${editM.status === "withdrawn" ? "selected" : ""}>${escapeHtml(tAdm("statusWithdrawn"))}</option>
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.lblRegDate)}</label>
            <input type="date" id="em-reg" class="form-control" value="${escapeHtml(editM.registeredAt || new Date().toISOString().slice(0, 10))}" />
          </div>
          <div class="form-group" style="display:flex;align-items:center;padding-top:10px;grid-column:1/-1;">
            <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-weight:700;">
              <input type="checkbox" id="em-conf15" ${editM.confirmedAfter15 ? "checked" : ""} />
              <span>${escapeHtml(L.lblConfirm15)}</span>
            </label>
          </div>
        </div>
        <div id="adm-mem-edit-err" class="alert-box alert-error" style="display:none;"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <button type="button" class="btn btn-primary" id="adm-mem-edit-save">${escapeHtml(L.applyEditBtn)}</button>
          <button type="button" class="btn btn-outline" id="adm-mem-edit-cancel-2">${escapeHtml(L.cancelEditBtn)}</button>
        </div>
      </div>
    ` : "";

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
        <tr style="${editingMemberId === m.id ? "background:#fef9c3;" : ""}">
          <td><strong>${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</strong><br/>${badge15}</td>
          <td>${escapeHtml(m.fnr)}</td>
          <td>${escapeHtml(m.nationality || "—")}</td>
          <td>${ageNow} / ${ageReg}</td>
          <td dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;white-space:nowrap;">${escapeHtml(m.phone)}</td>
          <td style="white-space:normal;min-width:140px;">${escapeHtml(m.address)}</td>
          <td>${escapeHtml(m.group || "all")}</td>
          <td style="white-space:normal;min-width:130px;">${m.status === "withdrawn"
            ? `<span style="color:var(--danger);font-weight:700;">${escapeHtml(tAdm("statusWithdrawn"))}</span>${m.withdrawnAt ? `<br/><small>📅 ${escapeHtml(m.withdrawnAt)}</small>` : ""}${m.withdrawReason ? `<br/><small style="color:var(--ink-muted);">📝 ${escapeHtml(m.withdrawReason)}</small>` : ""}`
            : `<span style="color:var(--success);font-weight:700;">${escapeHtml(tAdm("statusActive"))}</span>${m.registeredAt ? `<br/><small>📅 ${escapeHtml(m.registeredAt)}</small>` : ""}`
          }</td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm adm-edit-mem" data-id="${m.id}">${escapeHtml(tMain("btnEdit"))}</button>
            ${isUnder15 && !m.confirmedAfter15 ? `<button type="button" class="btn btn-gold btn-sm adm-conf15-mem" data-id="${m.id}">${escapeHtml(tAdm("markConfirmed"))}</button>` : ""}
            <button type="button" class="btn btn-danger btn-sm adm-del-mem" data-id="${m.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>`;
    }).join("");

    box.innerHTML = `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("membersHead"))} (${list.length})</h4>

      <div id="adm-mem-status" class="alert-box alert-success" style="display:none;margin-bottom:10px;"></div>
      ${editFormHtml}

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
          <div class="form-group"><label>${escapeHtml(L.lblNat)}</label><input type="text" id="nm-nat" class="form-control" placeholder="${escapeHtml(L.natPh)}" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblPhone"))}</label><input type="tel" id="nm-ph" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="+47 ..." /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblEmail"))}</label><input type="email" id="nm-email" class="form-control" /></div>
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
              <th>${escapeHtml(L.lblNat)}</th>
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

    // Inputs inside #adm-mem-edit-card do NOT mutate STORE automatically.
    // Changes are saved ONLY upon clicking #adm-mem-edit-save ("التعديل لاعتماد التعديلات").
    const cancelEdit = () => {
      editingMemberId = null;
      renderAdmMembers();
    };
    const c1 = document.getElementById("adm-mem-edit-cancel");
    const c2 = document.getElementById("adm-mem-edit-cancel-2");
    if (c1) c1.addEventListener("click", cancelEdit);
    if (c2) c2.addEventListener("click", cancelEdit);

    const saveEditBtn = document.getElementById("adm-mem-edit-save");
    if (saveEditBtn && editM) {
      saveEditBtn.addEventListener("click", () => {
        const errBox = document.getElementById("adm-mem-edit-err");
        const fn = document.getElementById("em-fn").value.trim();
        const ln = document.getElementById("em-ln").value.trim();
        const newFnr = document.getElementById("em-fnr").value.replace(/\D/g, "");
        const origFnr = String(editM.fnr || "").replace(/\D/g, "");

        if (!fn || !ln) {
          if (errBox) {
            errBox.style.display = "block";
            errBox.textContent = isAr ? "يرجى إدخال الاسم الأول واسم العائلة." : "Fornavn og etternavn må fylles ut.";
          }
          return;
        }

        if (newFnr) {
          const parsedFnr = parseNorwegianFnr(newFnr);
          if (!parsedFnr.valid) {
            if (errBox) {
              errBox.style.display = "block";
              errBox.textContent = L.invalidFnrMsg;
            }
            return;
          }
        }

        // Require explicit confirmation alert when National ID (Fødselsnummer) is modified
        if (newFnr !== origFnr) {
          if (!confirm(L.confirmFnrChange)) {
            return;
          }
        }

        const idx = (STORE.members || []).findIndex(x => x.id === editM.id);
        if (idx >= 0) {
          STORE.members[idx] = {
            ...STORE.members[idx],
            firstName: fn,
            lastName: ln,
            fnr: newFnr,
            nationality: document.getElementById("em-nat").value.trim(),
            phone: normalizeNorwayPhone(document.getElementById("em-ph").value),
            email: document.getElementById("em-email").value.trim(),
            address: document.getElementById("em-addr").value.trim(),
            group: document.getElementById("em-grp").value,
            status: document.getElementById("em-status").value,
            registeredAt: document.getElementById("em-reg").value || STORE.members[idx].registeredAt,
            confirmedAfter15: document.getElementById("em-conf15").checked
          };
        }

        editingMemberId = null;
        saveStore(true);
        renderAdmMembers();
        const st = document.getElementById("adm-mem-status");
        if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
      });
    }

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
        saveStore(true);
        renderAdmMembers();
        alert(`${tAdm("importDone")} ${imported.length}`);
      });
    });

    document.getElementById("adm-mem-export").addEventListener("click", () => {
      const header = ["Fornavn", "Etternavn", "Fødselsnummer", "Nasjonalitet", "Telefon", "E-post", "Adresse", "Gruppe", "Status", "Registrert", "Før15År"];
      const csvLines = [header.join(";")].concat(list.map(m => [
        m.firstName, m.lastName, m.fnr, m.nationality || "", m.phone, m.email, m.address, m.group, m.status, m.registeredAt, wasRegisteredBefore15(m) ? "JA" : "NEI"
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
          <thead><tr><th>#</th><th>${escapeHtml(tAdm("colName"))}</th><th>${escapeHtml(tAdm("colFnr"))}</th><th>${escapeHtml(L.lblNat)}</th><th>${escapeHtml(tAdm("colPhone"))}</th><th>${escapeHtml(tAdm("colAddress"))}</th><th>${escapeHtml(tAdm("colStatus"))}</th></tr></thead>
          <tbody>${list.map((m, i) => `<tr><td>${i + 1}</td><td>${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</td><td>${escapeHtml(m.fnr)}</td><td>${escapeHtml(m.nationality || "—")}</td><td dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;white-space:nowrap;">${escapeHtml(m.phone)}</td><td>${escapeHtml(m.address)}</td><td>${escapeHtml(m.status)}</td></tr>`).join("")}</tbody>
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
        firstName: fn,
        lastName: ln,
        fnr,
        nationality: document.getElementById("nm-nat").value.trim(),
        phone: normalizeNorwayPhone(document.getElementById("nm-ph").value),
        email: document.getElementById("nm-email").value.trim(),
        address: document.getElementById("nm-addr").value.trim(),
        group: document.getElementById("nm-grp").value,
        status: "active",
        registeredAt: new Date().toISOString().slice(0, 10),
        confirmedAfter15: false
      });
      saveStore(true);
      renderAdmMembers();
    });

    box.querySelectorAll(".adm-edit-mem").forEach(b => b.addEventListener("click", () => {
      editingMemberId = b.dataset.id;
      renderAdmMembers();
      const card = document.getElementById("adm-mem-edit-card");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-conf15-mem").forEach(b => b.addEventListener("click", () => {
      const m = STORE.members.find(x => x.id === b.dataset.id);
      if (m) { m.confirmedAfter15 = true; saveStore(true); renderAdmMembers(); }
    }));

    box.querySelectorAll(".adm-del-mem").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingMemberId === b.dataset.id) editingMemberId = null;
      STORE.members = STORE.members.filter(x => x.id !== b.dataset.id);
      saveStore(true); renderAdmMembers();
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
        <textarea id="adm-sms-numbers" rows="3" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;font-family:monospace;" readonly></textarea>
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
      ["images/icon-quran-book.png", isAr ? "أيقونة القرآن الكريم / مدرسة القرآن" : "Koranen / Koranskolen"],
      ["images/icon-member.png", isAr ? "أيقونة العضوية / الإدارة" : "Medlem / Styre"],
      ["images/icon-bylaws.png", isAr ? "أيقونة النظام الأساسي" : "Vedtekter"],
      ["images/icon-gallery.png", isAr ? "أيقونة معرض الصور" : "Galleri"],
      ["images/icon-vipps.png", isAr ? "أيقونة التبرع Vipps" : "Støtt oss"],
      ["images/icon-contact.png", isAr ? "أيقونة التواصل" : "Kontakt"]
    ];

    const modalChoices = [
      ["modal-about", tMain("ddAbout")],
      ["modal-board", tMain("ddBoard")],
      ["modal-quran-reader", isAr ? "القرآن الكريم (تصفح كالكتاب)" : "Den hellige Koranen"],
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

    const origAbPlain = htmlToPlain(pickLang(STORE.staticPages.about, lang));
    const origMoPlain = htmlToPlain(pickLang(STORE.staticPages.mosque, lang));
    document.getElementById("adm-save-pages").addEventListener("click", async () => {
      const st = document.getElementById("adm-comm-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("translating"); }
      const abTxt = document.getElementById("adm-pg-about").value.trim();
      const moTxt = document.getElementById("adm-pg-mosque").value.trim();
      if (abTxt && abTxt !== origAbPlain) {
        const trAb = await autoTranslateToAllLangs(abTxt, lang);
        const abObj = {};
        LANGS.forEach(l => { abObj[l] = plainToHtml(trAb[l]); });
        STORE.staticPages.about = abObj;
      }
      if (moTxt && moTxt !== origMoPlain) {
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
        <div class="form-group"><label>${lang === "ar" ? "إزاحة التاريخ الهجري (أيام: -2 إلى +2)" : "Hijri-justering (dager: -2 til +2)"}</label><select id="set-hijri-offset" class="form-control">${[-2,-1,0,1,2].map(d => `<option value="${d}" ${Number(s.hijriOffsetDays || 0) === d ? "selected" : ""}>${d > 0 ? "+" + d : d}</option>`).join("")}</select></div>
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
      STORE.settings.hijriOffsetDays = Number(document.getElementById("set-hijri-offset").value) || 0;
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


  // ---- TAB: GREETINGS & CONDOLENCES (Create + Edit + Replace Image + Delete) ----
  let editingGreetingId = null;
  let draftGreetingImg = "";
  let draftGreetingImgTouched = false;

  function renderAdmGreetings() {
    const box = document.getElementById("adm-greetings");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.greetings = Array.isArray(STORE.greetings) && STORE.greetings.length ? STORE.greetings : [...DEFAULT_GREETINGS];
    const editG = editingGreetingId ? STORE.greetings.find(g => g.id === editingGreetingId) : null;

    if (editG && !draftGreetingImgTouched && !draftGreetingImg) {
      draftGreetingImg = editG.image || "";
    }

    const GR_ADM_I18N = {
      nb: {
        head: "Legg til / rediger hilsen eller kondolanse (uavhengig av nyheter)",
        secTitleLbl: "Seksjonstittel på forsiden (redigerbar)",
        defaultSecTitle: "💐 Hilsener & kondolanser",
        saveSecBtn: "Lagre tittel",
        typeLbl: "Type",
        typeGr: "🎉 Hilsen / Gratulasjon",
        typeCo: "🕊️ Kondolanse",
        dateLbl: "Dato",
        imgLbl: "Bildekort (ny opplasting bytter bilde med vannmerke automatisk)",
        titleLbl: "Kort tittel",
        msgLbl: "Melding",
        saveEdit: "💾 Lagre endring",
        saveNew: "+ Publiser hilsen / kondolanse",
        cancelBtn: "Avbryt / Ny",
        listHead: "Publiserte hilsener & kondolanser (nyeste først)",
        colImg: "Bilde"
      },
      en: {
        head: "Add / Edit Greeting or Condolence (separate from news)",
        secTitleLbl: "Section Title on Homepage (editable)",
        defaultSecTitle: "💐 Greetings & Condolences",
        saveSecBtn: "Save Title",
        typeLbl: "Type",
        typeGr: "🎉 Greeting / Celebration",
        typeCo: "🕊️ Condolence",
        dateLbl: "Date",
        imgLbl: "Card Image (uploading replaces the image with watermark automatically)",
        titleLbl: "Short Title",
        msgLbl: "Message",
        saveEdit: "💾 Save Changes",
        saveNew: "+ Publish Greeting / Condolence",
        cancelBtn: "Cancel / New",
        listHead: "Published Greetings & Condolences (newest first)",
        colImg: "Image"
      },
      ar: {
        head: "إضافة / تعديل تهنئة أو تعزية (صورة تعبيرية مستقلة عن الأخبار)",
        secTitleLbl: "عنوان القسم الرئيسي (قابل للتعديل من لوحة التحكم)",
        defaultSecTitle: "💐 مناسبات اجتماعية",
        saveSecBtn: "حفظ العنوان",
        typeLbl: "النوع",
        typeGr: "🎉 تهنئة / مناسبة سعيدة",
        typeCo: "🕊️ تعزية ومواساة",
        dateLbl: "التاريخ",
        imgLbl: "الصورة التعبيرية (رفع صورة جديدة يغيّر الصورة مع الشعار المائي تلقائياً)",
        titleLbl: "العنوان المختصر",
        msgLbl: "نص التهنئة أو المواساة",
        saveEdit: "💾 حفظ تعديل التهنئة / التعزية",
        saveNew: "+ نشر التهنئة / التعزية",
        cancelBtn: "إلغاء التعديل / جديد",
        listHead: "المناسبات الاجتماعية المنشورة (الأحدث يظهر أولاً)",
        colImg: "الصورة"
      },
      ur: {
        head: "مبارکباد یا تعزیت شامل / ترمیم کریں",
        secTitleLbl: "ہوم پیج پر سیکشن کا عنوان (قابلِ ترمیم)",
        defaultSecTitle: "💐 مبارکباد اور تعزیت",
        saveSecBtn: "عنوان محفوظ کریں",
        typeLbl: "قسم",
        typeGr: "🎉 مبارکباد / خوشی کا موقع",
        typeCo: "🕊️ تعزیت",
        dateLbl: "تاریخ",
        imgLbl: "تصویر (نئی تصویر اپ لوڈ کرنے پر واٹر مارک خودکار شامل ہوگا)",
        titleLbl: "مختصر عنوان",
        msgLbl: "پیغام",
        saveEdit: "💾 تبدیلی محفوظ کریں",
        saveNew: "+ مبارکباد / تعزیت شائع کریں",
        cancelBtn: "منسوخ / نیا",
        listHead: "شائع شدہ مبارکباد اور تعزیت (تازہ ترین پہلے)",
        colImg: "تصویر"
      },
      so: {
        head: "Ku dar / wax ka beddel hambalyo ama tacsi",
        secTitleLbl: "Cinwaanka qaybta bogga hore (la beddeli karo)",
        defaultSecTitle: "💐 Hambalyo & Tacsi",
        saveSecBtn: "Kaydi cinwaanka",
        typeLbl: "Nooca",
        typeGr: "🎉 Hambalyo / Farxad",
        typeCo: "🕊️ Tacsi",
        dateLbl: "Taariikhda",
        imgLbl: "Sawirka kaarka (calaamadda NKS si toos ah ayaa loogu daraa)",
        titleLbl: "Cinwaan kooban",
        msgLbl: "Fariinta",
        saveEdit: "💾 Kaydi isbeddelka",
        saveNew: "+ Daabac hambalyo / tacsi",
        cancelBtn: "Jooji / Cusub",
        listHead: "Hambalyada & tacsida la daabacay (kuwa ugu dambeeya)",
        colImg: "Sawir"
      },
      tr: {
        head: "Tebrik veya Taziye Ekle / Düzenle (haberlerden bağımsız)",
        secTitleLbl: "Ana Sayfa Bölüm Başlığı (düzenlenebilir)",
        defaultSecTitle: "💐 Tebrikler & Taziye",
        saveSecBtn: "Başlığı Kaydet",
        typeLbl: "Tür",
        typeGr: "🎉 Tebrik / Mutlu Gün",
        typeCo: "🕊️ Taziye",
        dateLbl: "Tarih",
        imgLbl: "Görsel Kartı (yeni yükleme otomatik filigran ekler)",
        titleLbl: "Kısa Başlık",
        msgLbl: "Mesaj",
        saveEdit: "💾 Değişikliği Kaydet",
        saveNew: "+ Tebrik / Taziye Yayınla",
        cancelBtn: "İptal / Yeni",
        listHead: "Yayınlanan Tebrik & Taziyeler (en yeni üstte)",
        colImg: "Görsel"
      },
      ku: {
        head: "Pîrozbahî an Sersaxî Zêde bike / Biguherîne",
        secTitleLbl: "Sernavê beşê li serûpelê (dikare were guhertin)",
        defaultSecTitle: "💐 Pîrozbahî & Sersaxî",
        saveSecBtn: "Sernavî Tomar bike",
        typeLbl: "Cure",
        typeGr: "🎉 Pîrozbahî",
        typeCo: "🕊️ Sersaxî",
        dateLbl: "Dîrok",
        imgLbl: "Wêneyê kartê (nîşana NKS bi xweber tê zêdekirin)",
        titleLbl: "Sernavê kurt",
        msgLbl: "Peyam",
        saveEdit: "💾 Guhertinê Tomar bike",
        saveNew: "+ Pîrozbahî / Sersaxî Biweşîne",
        cancelBtn: "Betal bike / Nû",
        listHead: "Pîrozbahî & Sersaxiyên Weşandî (yên herî nû pêşî)",
        colImg: "Wêne"
      }
    };
    const G = GR_ADM_I18N[lang] || GR_ADM_I18N.nb;
    const L = {
      ...G,
      saveBtn: editG ? G.saveEdit : G.saveNew
    };

    const rows = STORE.greetings.slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).map(g => `
      <tr>
        <td><img src="${g.image || ""}" style="width:68px;height:44px;object-fit:cover;border-radius:6px;" /></td>
        <td>${g.type === "condolence" ? "🕊️" : "🎉"}</td>
        <td style="white-space:normal;min-width:190px;"><strong>${escapeHtml(pickLang(g.title, lang))}</strong><br/><small style="color:var(--ink-muted);">${escapeHtml(pickLang(g.message, lang))}</small></td>
        <td>${escapeHtml(g.date || "")}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-gr" data-id="${g.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-gr" data-id="${g.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const curType = editG ? (editG.type || "greeting") : "greeting";
    const curDate = editG ? (editG.date || new Date().toISOString().slice(0, 10)) : new Date().toISOString().slice(0, 10);
    const curTitle = editG ? ((editG.title && editG.title[lang]) || pickLang(editG.title, lang)) : "";
    const curMsg = editG ? ((editG.message && editG.message[lang]) || pickLang(editG.message, lang)) : "";

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(L.head)}${editG ? ` — ✏️ ${escapeHtml(pickLang(editG.title, lang))}` : ""}</h4>
      <div class="form-group" style="margin-top:8px;width:100%;max-width:460px;">
        <label>${escapeHtml(L.secTitleLbl)}</label>
        <div style="display:flex;gap:8px;">
          <input type="text" id="adm-gr-section-title" class="form-control" value="${escapeHtml((STORE.settings && STORE.settings.greetingsTitle && STORE.settings.greetingsTitle[lang]) || L.defaultSecTitle)}" />
          <button type="button" class="btn btn-gold btn-sm" id="adm-gr-save-sec-title">${escapeHtml(L.saveSecBtn)}</button>
        </div>
      </div>
        ${editG ? `<button type="button" class="btn btn-outline btn-sm" id="adm-gr-cancel">${escapeHtml(L.cancelBtn)}</button>` : ""}
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(L.typeLbl)}</label>
          <select id="adm-gr-type" class="form-control">
            <option value="greeting" ${curType === "greeting" ? "selected" : ""}>${escapeHtml(L.typeGr)}</option>
            <option value="condolence" ${curType === "condolence" ? "selected" : ""}>${escapeHtml(L.typeCo)}</option>
          </select>
        </div>
        <div class="form-group">
          <label>${escapeHtml(L.dateLbl)}</label>
          <input type="date" id="adm-gr-date" class="form-control" value="${escapeHtml(curDate)}" />
        </div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.imgLbl)}</label>
        <input type="file" id="adm-gr-file" accept="image/*" class="form-control" />
        <div id="adm-gr-preview" style="margin-top:6px;"></div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.titleLbl)} (${lang.toUpperCase()})</label>
        <input type="text" id="adm-gr-title" class="form-control" value="${escapeHtml(curTitle)}" />
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.msgLbl)} (${lang.toUpperCase()})</label>
        <textarea rows="2" id="adm-gr-msg" class="form-control">${escapeHtml(curMsg)}</textarea>
      </div>
      <div id="adm-gr-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-primary" id="adm-gr-save">${escapeHtml(L.saveBtn)}</button>

      <h4 style="margin:18px 0 10px;color:var(--andalus-deep);">${escapeHtml(L.listHead)} (${STORE.greetings.length})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(L.colImg)}</th><th>${escapeHtml(L.typeLbl)}</th><th>${escapeHtml(L.titleLbl)}</th><th>${escapeHtml(L.dateLbl)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    function renderGrPreview() {
      const wrap = document.getElementById("adm-gr-preview");
      if (!wrap) return;
      wrap.innerHTML = draftGreetingImg
        ? `<div style="display:flex;align-items:center;gap:8px;"><img src="${draftGreetingImg}" style="width:150px;height:94px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-gr-clear-img" class="btn btn-danger btn-sm">&times;</button></div>`
        : "";
      const clr = document.getElementById("adm-gr-clear-img");
      if (clr) clr.addEventListener("click", () => {
        draftGreetingImg = "";
        draftGreetingImgTouched = true;
        renderGrPreview();
      });
    }
    renderGrPreview();

    const saveSecBtn = document.getElementById("adm-gr-save-sec-title");
    if (saveSecBtn) saveSecBtn.addEventListener("click", async () => {
      const val = (document.getElementById("adm-gr-section-title").value || "").trim();
      if (!val) return;
      STORE.settings = STORE.settings || {};
      const tr = await autoTranslateToAllLangs(val, lang);
      STORE.settings.greetingsTitle = { ...(STORE.settings.greetingsTitle || {}), ...tr, [lang]: val };
      saveStore();
      const st = document.getElementById("adm-gr-status");
      if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
    });

        const cancelBtn = document.getElementById("adm-gr-cancel");
    if (cancelBtn) cancelBtn.addEventListener("click", () => {
      editingGreetingId = null;
      draftGreetingImg = "";
      draftGreetingImgTouched = false;
      renderAdmGreetings();
    });

    document.getElementById("adm-gr-file").addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], (d) => {
        draftGreetingImg = d;
        draftGreetingImgTouched = true;
        renderGrPreview();
      });
    });

    document.getElementById("adm-gr-save").addEventListener("click", async () => {
      const titleTxt = document.getElementById("adm-gr-title").value.trim();
      const msgTxt = document.getElementById("adm-gr-msg").value.trim();
      if (!titleTxt && !msgTxt) return;
      const gType = document.getElementById("adm-gr-type").value;
      const gDate = document.getElementById("adm-gr-date").value || new Date().toISOString().slice(0, 10);
      const existing = editingGreetingId ? STORE.greetings.find(g => g.id === editingGreetingId) : null;

      resetTranslateReport();
      const stPre = document.getElementById("adm-gr-status");
      if (stPre) { stPre.className = "alert-box alert-info"; stPre.style.display = "block"; stPre.textContent = tAdm("translating"); }
      const [trTitle, trMsg] = await Promise.all([
        autoTranslateToAllLangs(titleTxt || msgTxt, lang),
        autoTranslateToAllLangs(msgTxt || titleTxt, lang)
      ]);
      const grWarn = formatTranslateWarning(lang);

      const titleObj = existing && existing.title ? { ...existing.title, ...trTitle, [lang]: titleTxt || trTitle[lang] } : trTitle;
      const msgObj = existing && existing.message ? { ...existing.message, ...trMsg, [lang]: msgTxt || trMsg[lang] } : trMsg;
      const fallbackImg = gType === "condolence" ? DEFAULT_GREETINGS[2].image : DEFAULT_GREETINGS[0].image;
      const chosenImg = draftGreetingImg || (draftGreetingImgTouched ? fallbackImg : ((existing && existing.image) || fallbackImg));
      const isCleanImg = draftGreetingImgTouched ? true : (existing ? !!existing.cleanWatermark : true);

      if (existing) {
        const idx = STORE.greetings.findIndex(g => g.id === existing.id);
        if (idx >= 0) {
          STORE.greetings[idx] = { ...existing, type: gType, date: gDate, image: chosenImg, cleanWatermark: isCleanImg, title: titleObj, message: msgObj };
        }
      } else {
        STORE.greetings.unshift({
          id: "gr_" + Date.now(),
          type: gType,
          date: gDate,
          image: chosenImg,
          cleanWatermark: isCleanImg,
          title: titleObj,
          message: msgObj
        });
      }

      editingGreetingId = null;
      draftGreetingImg = "";
      draftGreetingImgTouched = false;
      saveStore();
      renderAdmGreetings();
      const st = document.getElementById("adm-gr-status");
      if (st) {
        st.className = grWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = grWarn || ("✅ " + tAdm("savedOk"));
      }
    });

    box.querySelectorAll(".adm-edit-gr").forEach(b => b.addEventListener("click", () => {
      editingGreetingId = b.dataset.id;
      draftGreetingImg = "";
      draftGreetingImgTouched = false;
      renderAdmGreetings();
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-del-gr").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingGreetingId === b.dataset.id) {
        editingGreetingId = null;
        draftGreetingImg = "";
        draftGreetingImgTouched = false;
      }
      STORE.greetings = (STORE.greetings || []).filter(g => g.id !== b.dataset.id);
      saveStore();
      renderAdmGreetings();
    }));
  }

  // ---- TAB: ADMIN USERS & PERMISSIONS (Super-Admin "admin" Exclusive) ----
  let editingAdminUserId = null;

  function renderAdmUsers() {
    const box = document.getElementById("adm-users");
    if (!box) return;
    if (!isSuperAdmin()) {
      box.innerHTML = "";
      return;
    }
    const lang = getLang();
    const users = getAdminUsers();
    const editU = editingAdminUserId ? users.find(u => u.id === editingAdminUserId) : null;

    const U_I18N = {
      nb: {
        head: "Administrer brukere og tilgangsrettigheter",
        superNote: "Brukeren «admin» er hovedadministrator med full tilgang til alle verktøy og kan ikke slettes eller begrenses.",
        formNew: "➕ Legg til ny bruker med valgte tillatelser",
        formEdit: "✏️ Rediger bruker og tillatelser",
        lblUser: "Brukernavn *",
        phUser: "f.eks. quran_laerer eller media",
        lblDisplay: "Navn / Rolle (valgfritt)",
        phDisplay: "f.eks. Koranskoleansvarlig",
        lblPass: "Passord *",
        lblPassEdit: "Nytt passord (la stå tomt for å beholde nåværende)",
        phPass: "Minst 4 tegn",
        lblActive: "Kontoen er aktiv (kan logge inn)",
        permHead: "Velg verktøy og faner denne brukeren har tilgang til:",
        permTabsSub: "Faner i kontrollpanelet",
        permToolsSub: "Ekstra verktøy",
        btnAll: "☑️ Velg alle",
        btnNone: "☐ Fjern alle",
        btnSaveNew: "➕ Opprett bruker",
        btnSaveEdit: "💾 Lagre endringer",
        btnCancel: "Avbryt / Ny bruker",
        listHead: "Registrerte brukere i kontrollpanelet",
        colUser: "Bruker",
        colPerms: "Tillatelser / Tilgang",
        colStatus: "Status",
        superBadge: "🛡️ Hovedadministrator — Full tilgang til alt",
        protectedTxt: "Beskyttet hovedkonto",
        errUserReq: "Brukernavn må ha minst 3 tegn og ikke inneholde mellomrom.",
        errReserved: "Brukernavnet «admin» er reservert for hovedadministrator.",
        errDup: "Dette brukernavnet er allerede i bruk.",
        errPassReq: "Passord må ha minst 4 tegn.",
        errPermReq: "Velg minst én fane som brukeren skal ha tilgang til."
      },
      en: {
        head: "Manage Admin Users & Tool Permissions",
        superNote: "The user «admin» is the primary Super Administrator with full access to all tools and cannot be deleted or restricted.",
        formNew: "➕ Add New User with Custom Permissions",
        formEdit: "✏️ Edit User & Permissions",
        lblUser: "Username *",
        phUser: "e.g. quran_teacher or media_team",
        lblDisplay: "Full Name / Role (optional)",
        phDisplay: "e.g. Quran School Coordinator",
        lblPass: "Password *",
        lblPassEdit: "New Password (leave blank to keep current)",
        phPass: "At least 4 characters",
        lblActive: "Account active (can sign in)",
        permHead: "Select which tools and tabs this user can access:",
        permTabsSub: "Control Panel Tabs",
        permToolsSub: "Additional Tools",
        btnAll: "☑️ Select All",
        btnNone: "☐ Clear All",
        btnSaveNew: "➕ Create User",
        btnSaveEdit: "💾 Save Changes",
        btnCancel: "Cancel / New User",
        listHead: "Registered Control Panel Users",
        colUser: "User",
        colPerms: "Granted Tools / Permissions",
        colStatus: "Status",
        superBadge: "🛡️ Primary Super Admin — Full Access to All Tools",
        protectedTxt: "Protected main account",
        errUserReq: "Username must be at least 3 characters with no spaces.",
        errReserved: "The username «admin» is reserved for the Primary Super Administrator.",
        errDup: "This username is already taken.",
        errPassReq: "Password must be at least 4 characters.",
        errPermReq: "Please select at least one tab permission for this user."
      },
      ar: {
        head: "إدارة مستخدمي لوحة التحكم وتحديد الصلاحيات",
        superNote: "المستخدم «admin» هو المسؤول الرئيسي بكامل الصلاحيات على جميع أدوات الموقع ولا يمكن حذفه أو تقييد صلاحياته.",
        formNew: "➕ إضافة مستخدم جديد وتحديد صلاحياته",
        formEdit: "✏️ تعديل بيانات وصلاحيات المستخدم",
        lblUser: "اسم المستخدم *",
        phUser: "مثال: quran_admin أو media",
        lblDisplay: "الاسم الكامل / الصفة (اختياري)",
        phDisplay: "مثال: مسؤول مدرسة القرآن / اللجنة الإعلامية",
        lblPass: "كلمة المرور *",
        lblPassEdit: "كلمة مرور جديدة (اتركه فارغاً للإبقاء على الحالية)",
        phPass: "4 أحرف أو أرقام على الأقل",
        lblActive: "الحساب مفعّل (يُسمح له بتسجيل الدخول)",
        permHead: "حدّد الأدوات والأقسام التي يمكن لهذا المستخدم الوصول إليها:",
        permTabsSub: "أقسام لوحة التحكم",
        permToolsSub: "أدوات إضافية",
        btnAll: "☑️ تحديد الكل",
        btnNone: "☐ إلغاء التحديد",
        btnSaveNew: "➕ إضافة المستخدم وحفظ الصلاحيات",
        btnSaveEdit: "💾 حفظ تعديلات المستخدم",
        btnCancel: "إلغاء التعديل / مستخدم جديد",
        listHead: "قائمة مستخدمي لوحة التحكم وصلاحياتهم",
        colUser: "المستخدم",
        colPerms: "الصلاحيات والأدوات المتاحة",
        colStatus: "الحالة",
        superBadge: "🛡️ المسؤول الرئيسي — كامل الصلاحيات",
        protectedTxt: "الحساب الرئيسي المحمي",
        errUserReq: "يجب أن يتكوّن اسم المستخدم من 3 أحرف على الأقل بدون مسافات.",
        errReserved: "اسم المستخدم «admin» محجوز حصرياً للمسؤول الرئيسي.",
        errDup: "اسم المستخدم هذا مسجّل مسبقاً، يرجى اختيار اسم آخر.",
        errPassReq: "يجب أن تتكوّن كلمة المرور من 4 أحرف/أرقام على الأقل.",
        errPermReq: "يرجى تحديد مربع صلاحية واحد على الأقل من أقسام لوحة التحكم."
      },
      ur: {
        head: "کنٹرول پینل صارفین اور اختیارات کا انتظام",
        superNote: "صارف «admin» مرکزی منتظم ہے جس کے پاس مکمل اختیارات ہیں اور اسے حذف یا محدود نہیں کیا جا سکتا۔",
        formNew: "➕ نیا صارف شامل کریں اور اختیارات متعین کریں",
        formEdit: "✏️ صارف اور اختیارات میں ترمیم کریں",
        lblUser: "صارف نام *",
        phUser: "مثال: quran_admin",
        lblDisplay: "نام / عہدہ (اختیاری)",
        phDisplay: "مثال: قرآن اسکول منتظم",
        lblPass: "پاس ورڈ *",
        lblPassEdit: "نیا پاس ورڈ (موجودہ برقرار رکھنے کے لیے خالی چھوڑ دیں)",
        phPass: "کم از کم 4 حروف",
        lblActive: "اکاؤنٹ فعال ہے",
        permHead: "وہ ٹولز اور حصے منتخب کریں جن تک یہ صارف رسائی حاصل کر سکتا ہے:",
        permTabsSub: "کنٹرول پینل کے حصے",
        permToolsSub: "اضافی ٹولز",
        btnAll: "☑️ سب منتخب کریں",
        btnNone: "☐ انتخاب ختم کریں",
        btnSaveNew: "➕ صارف شامل کریں",
        btnSaveEdit: "💾 تبدیلیاں محفوظ کریں",
        btnCancel: "منسوخ / نیا صارف",
        listHead: "رجسٹرڈ صارفین اور ان کے اختیارات",
        colUser: "صارف",
        colPerms: "دستیاب اختیارات",
        colStatus: "حیثیت",
        superBadge: "🛡️ مرکزی منتظم — مکمل اختیارات",
        protectedTxt: "محفوظ مرکزی اکاؤنٹ",
        errUserReq: "صارف نام کم از کم 3 حروف کا ہو اور خالی جگہ نہ ہو۔",
        errReserved: "صارف نام «admin» مرکزی منتظم کے لیے مخصوص ہے۔",
        errDup: "یہ صارف نام پہلے سے موجود ہے۔",
        errPassReq: "پاس ورڈ کم از کم 4 حروف کا ہونا چاہیے۔",
        errPermReq: "کم از کم ایک حصہ منتخب کریں۔"
      },
      so: {
        head: "Maamulka Isticmaalayaasha & Ogolaanshaha",
        superNote: "Isticmaalaha «admin» waa Maamulaha Guud ee leh dhammaan awoodaha, lamana tirtiri karo.",
        formNew: "➕ Ku dar isticmaale cusub oo xulo ogolaanshaha",
        formEdit: "✏️ Wax ka beddel isticmaalaha & ogolaanshaha",
        lblUser: "Magaca isticmaalaha *",
        phUser: "tusaale: media_team",
        lblDisplay: "Magaca / Doorka (ikhtiyaari)",
        phDisplay: "tusaale: Maamulka Dugsiga Quraanka",
        lblPass: "Furaha sirta *",
        lblPassEdit: "Fure cusub (bannaan u daa si aad u hayso kii hore)",
        phPass: "Ugu yaraan 4 xaraf",
        lblActive: "Akoonku wuu shaqaynayaa",
        permHead: "Dooro qalabka iyo qaybaha uu isticmaalahan geli karo:",
        permTabsSub: "Qaybaha Guddi-maamulka",
        permToolsSub: "Qalab dheeraad ah",
        btnAll: "☑️ Dooro dhammaan",
        btnNone: "☐ Ka saar dhammaan",
        btnSaveNew: "➕ Samee isticmaale",
        btnSaveEdit: "💾 Kaydi isbeddelka",
        btnCancel: "Jooji / Cusub",
        listHead: "Isticmaalayaasha diiwaangashan",
        colUser: "Isticmaale",
        colPerms: "Ogolaanshaha la siiyay",
        colStatus: "Xaaladda",
        superBadge: "🛡️ Maamulaha Guud — Awood buuxda",
        protectedTxt: "Akoonka guud ee la ilaaliyo",
        errUserReq: "Magaca isticmaaluhu waa inuu ahaadaa ugu yaraan 3 xaraf bilaa bannaan.",
        errReserved: "Magaca «admin» waxaa u gaar ah Maamulaha Guud.",
        errDup: "Magacan hore ayaa loo isticmaalay.",
        errPassReq: "Furaha sirta ahi waa inuu ahaadaa ugu yaraan 4 xaraf.",
        errPermReq: "Fadlan dooro ugu yaraan hal qayb."
      },
      tr: {
        head: "Kontrol Paneli Kullanıcıları ve Yetki Yönetimi",
        superNote: "«admin» kullanıcısı tüm araçlara tam yetkili Ana Yöneticidir; silinemez ve yetkileri kısıtlanamaz.",
        formNew: "➕ Yeni Kullanıcı Ekle ve Yetkileri Belirle",
        formEdit: "✏️ Kullanıcıyı ve Yetkileri Düzenle",
        lblUser: "Kullanıcı Adı *",
        phUser: "ör. kuran_okulu veya medya",
        lblDisplay: "Ad Soyad / Görev (isteğe bağlı)",
        phDisplay: "ör. Kur'an Okulu Sorumlusu",
        lblPass: "Şifre *",
        lblPassEdit: "Yeni Şifre (mevcut şifreyi korumak için boş bırakın)",
        phPass: "En az 4 karakter",
        lblActive: "Hesap aktif (giriş yapabilir)",
        permHead: "Bu kullanıcının erişebileceği araçları ve sekmeleri seçin:",
        permTabsSub: "Kontrol Paneli Sekmeleri",
        permToolsSub: "Ek Araçlar",
        btnAll: "☑️ Tümünü Seç",
        btnNone: "☐ Seçimi Temizle",
        btnSaveNew: "➕ Kullanıcı Oluştur",
        btnSaveEdit: "💾 Değişiklikleri Kaydet",
        btnCancel: "İptal / Yeni Kullanıcı",
        listHead: "Kayıtlı Kullanıcılar ve Yetkileri",
        colUser: "Kullanıcı",
        colPerms: "Yetkili Olduğu Araçlar",
        colStatus: "Durum",
        superBadge: "🛡️ Ana Yönetici — Tüm Yetkilere Sahip",
        protectedTxt: "Korumalı ana hesap",
        errUserReq: "Kullanıcı adı boşluksuz en az 3 karakter olmalıdır.",
        errReserved: "«admin» kullanıcı adı Ana Yönetici için ayrılmıştır.",
        errDup: "Bu kullanıcı adı zaten kayıtlı.",
        errPassReq: "Şifre en az 4 karakter olmalıdır.",
        errPermReq: "Lütfen en az bir sekme yetkisi seçin."
      },
      ku: {
        head: "Rêveberiya Bikarhêneran û Desthilatiyan",
        superNote: "Bikarhênerê «admin» Rêveberê Sereke ye bi hemû desthilatiyan û nayê jêbirin an sînorkirin.",
        formNew: "➕ Bikarhênerê Nû Zêde bike û Desthilatiyan Hilbijêre",
        formEdit: "✏️ Bikarhêner û Desthilatiyan Biguherîne",
        lblUser: "Navê Bikarhêner *",
        phUser: "mînak: medya an quran",
        lblDisplay: "Nav / Erk (bijarte)",
        phDisplay: "mînak: Berpirsê Dibistana Quranê",
        lblPass: "Şîfre *",
        lblPassEdit: "Şîfreya nû (vala bihêle ji bo parastina ya kevin)",
        phPass: "Herî kêm 4 tîp",
        lblActive: "Hesab çalak e",
        permHead: "Amûr û beşên ku ev bikarhêner dikare bigihîje wan hilbijêre:",
        permTabsSub: "Beşên Panela Kontrolê",
        permToolsSub: "Amûrên Zêde",
        btnAll: "☑️ Hemûyan Hilbijêre",
        btnNone: "☐ Hemûyan Rake",
        btnSaveNew: "➕ Bikarhêner Biafirîne",
        btnSaveEdit: "💾 Guhertinan Tomar bike",
        btnCancel: "Betal bike / Nû",
        listHead: "Bikarhênerên Tomarkirî û Desthilatiyên Wan",
        colUser: "Bikarhêner",
        colPerms: "Desthilatî",
        colStatus: "Rewş",
        superBadge: "🛡️ Rêveberê Sereke — Hemû Desthilatî",
        protectedTxt: "Hesabê sereke yê parastî",
        errUserReq: "Navê bikarhêner divê herî kêm 3 tîp bê valahî be.",
        errReserved: "Navê «admin» ji bo Rêveberê Sereke hatiye veqetandin.",
        errDup: "Ev navê bikarhêner berê hatiye bikaranîn.",
        errPassReq: "Şîfre divê herî kêm 4 tîp be.",
        errPermReq: "Ji kerema xwe herî kêm beşek hilbijêre."
      }
    };
    const L = U_I18N[lang] || U_I18N.nb;
    const selectedPerms = new Set(editU && Array.isArray(editU.permissions) ? editU.permissions : []);

    function renderPermBox(p) {
      const checked = selectedPerms.has(p.key) ? "checked" : "";
      return `
        <label style="display:flex;align-items:center;gap:8px;padding:9px 11px;border:1.5px solid ${checked ? "var(--andalus-royal)" : "var(--border)"};border-radius:10px;background:${checked ? "#eff6ff" : "#fff"};cursor:pointer;font-size:0.86rem;font-weight:700;color:var(--andalus-deep);transition:all 0.15s;">
          <input type="checkbox" class="adm-usr-perm" value="${p.key}" ${checked} style="width:17px;height:17px;accent-color:var(--andalus-royal);flex-shrink:0;" />
          <span>${p.icon} ${escapeHtml(pickLang(p.labels, lang))}</span>
        </label>`;
    }

    const tabPermsHtml = ADMIN_PERMISSION_DEFS.filter(p => p.group === "tabs").map(renderPermBox).join("");
    const toolPermsHtml = ADMIN_PERMISSION_DEFS.filter(p => p.group === "tools").map(renderPermBox).join("");

    const permLookup = {};
    ADMIN_PERMISSION_DEFS.forEach(p => { permLookup[p.key] = p; });

    const userRows = users.map(u => {
      const badges = (u.permissions || []).map(k => {
        const def = permLookup[k];
        if (!def) return "";
        return `<span style="display:inline-block;background:#eef4fb;color:#0b2239;border:1px solid #cbd7e6;border-radius:99px;padding:2px 8px;font-size:0.74rem;font-weight:700;margin:2px;">${def.icon} ${escapeHtml(pickLang(def.labels, lang))}</span>`;
      }).join("");
      return `
        <tr style="${editingAdminUserId === u.id ? "background:#fef9c3;" : ""}">
          <td>
            <strong dir="ltr" style="display:inline-block;">${escapeHtml(u.username)}</strong>
            ${u.displayName && u.displayName !== u.username ? `<br/><small style="color:var(--ink-muted);">${escapeHtml(u.displayName)}</small>` : ""}
          </td>
          <td style="white-space:normal;min-width:240px;">${badges || "—"}</td>
          <td>${u.active !== false ? "✅" : "⏸️"}</td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm adm-edit-usr" data-id="${u.id}">${escapeHtml(tMain("btnEdit"))}</button>
            <button type="button" class="btn btn-outline btn-sm adm-tog-usr" data-id="${u.id}">${u.active !== false ? "⏸️" : "▶️"}</button>
            <button type="button" class="btn btn-danger btn-sm adm-del-usr" data-id="${u.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>`;
    }).join("");

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">👤 ${escapeHtml(L.head)}</h4>
        ${editU ? `<button type="button" class="btn btn-outline btn-sm" id="adm-usr-cancel">${escapeHtml(L.btnCancel)}</button>` : ""}
      </div>

      <div class="alert-box alert-info" style="font-size:0.85rem;margin-bottom:14px;">
        🛡️ ${escapeHtml(L.superNote)}
      </div>

      <div style="border:1.5px solid ${editU ? "var(--gold)" : "#cbd7e6"};border-radius:12px;padding:14px;background:${editU ? "#fdfaf3" : "#f8fbff"};margin-bottom:18px;">
        <h5 style="margin:0 0 12px;color:var(--andalus-deep);font-size:0.96rem;">${escapeHtml(editU ? L.formEdit : L.formNew)}</h5>

        <div class="form-grid-2">
          <div class="form-group">
            <label for="adm-usr-name">${escapeHtml(L.lblUser)}</label>
            <input type="text" id="adm-usr-name" class="form-control" dir="ltr" style="direction:ltr;text-align:left;" placeholder="${escapeHtml(L.phUser)}" value="${editU ? escapeHtml(editU.username) : ""}" autocomplete="off" />
          </div>
          <div class="form-group">
            <label for="adm-usr-display">${escapeHtml(L.lblDisplay)}</label>
            <input type="text" id="adm-usr-display" class="form-control" placeholder="${escapeHtml(L.phDisplay)}" value="${editU ? escapeHtml(editU.displayName || "") : ""}" />
          </div>
          <div class="form-group">
            <label for="adm-usr-pass">${escapeHtml(editU ? L.lblPassEdit : L.lblPass)}</label>
            <div style="display:flex;gap:6px;">
              <input type="password" id="adm-usr-pass" class="form-control" dir="ltr" style="direction:ltr;text-align:left;" placeholder="${escapeHtml(L.phPass)}" autocomplete="new-password" />
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-pass-vis" title="👁️">👁️</button>
            </div>
          </div>
          <div class="form-group" style="display:flex;align-items:center;padding-top:18px;">
            <label style="display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:0.88rem;cursor:pointer;color:var(--andalus-deep);">
              <input type="checkbox" id="adm-usr-active" ${(!editU || editU.active !== false) ? "checked" : ""} style="width:17px;height:17px;" />
              <span>${escapeHtml(L.lblActive)}</span>
            </label>
          </div>
        </div>

        <div style="margin-top:8px;padding-top:12px;border-top:1px dashed var(--border);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <strong style="font-size:0.9rem;color:var(--andalus-deep);">🔐 ${escapeHtml(L.permHead)}</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-sel-all">${escapeHtml(L.btnAll)}</button>
              <button type="button" class="btn btn-outline btn-sm" id="adm-usr-sel-none">${escapeHtml(L.btnNone)}</button>
            </div>
          </div>

          <div style="font-size:0.8rem;font-weight:800;color:var(--ink-muted);margin-bottom:6px;">${escapeHtml(L.permTabsSub)}</div>
          <div class="form-grid-2" style="gap:8px;margin-bottom:12px;">
            ${tabPermsHtml}
          </div>

          <div style="font-size:0.8rem;font-weight:800;color:var(--ink-muted);margin-bottom:6px;">${escapeHtml(L.permToolsSub)}</div>
          <div class="form-grid-2" style="gap:8px;margin-bottom:12px;">
            ${toolPermsHtml}
          </div>
        </div>

        <div id="adm-usr-err" class="alert-box alert-error" style="display:none;margin-bottom:10px;"></div>
        <div id="adm-usr-status" class="alert-box alert-success" style="display:none;margin-bottom:10px;"></div>
        <button type="button" class="btn btn-primary" id="adm-usr-save">${escapeHtml(editU ? L.btnSaveEdit : L.btnSaveNew)}</button>
      </div>

      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(L.listHead)} (${users.length + 1})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(L.colUser)}</th>
              <th>${escapeHtml(L.colPerms)}</th>
              <th>${escapeHtml(L.colStatus)}</th>
              <th>${escapeHtml(tAdm("colActions"))}</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background:#fdf8ec;">
              <td><strong dir="ltr">admin</strong></td>
              <td style="white-space:normal;"><span style="display:inline-block;background:#fef3c7;color:#92400e;border:1px solid #f59e0b;border-radius:99px;padding:3px 10px;font-size:0.78rem;font-weight:800;">${escapeHtml(L.superBadge)}</span></td>
              <td>✅</td>
              <td><small style="color:var(--ink-muted);font-weight:700;">🔒 ${escapeHtml(L.protectedTxt)}</small></td>
            </tr>
            ${userRows}
          </tbody>
        </table>
      </div>
    `;

    // Visual highlight sync when toggling checkboxes
    box.querySelectorAll(".adm-usr-perm").forEach(chk => {
      chk.addEventListener("change", () => {
        const lbl = chk.closest("label");
        if (lbl) {
          lbl.style.borderColor = chk.checked ? "var(--andalus-royal)" : "var(--border)";
          lbl.style.background = chk.checked ? "#eff6ff" : "#fff";
        }
      });
    });

    const visBtn = document.getElementById("adm-usr-pass-vis");
    if (visBtn) visBtn.addEventListener("click", () => {
      const inp = document.getElementById("adm-usr-pass");
      if (inp) inp.type = inp.type === "password" ? "text" : "password";
    });

    document.getElementById("adm-usr-sel-all").addEventListener("click", () => {
      box.querySelectorAll(".adm-usr-perm").forEach(chk => { chk.checked = true; chk.dispatchEvent(new Event("change")); });
    });
    document.getElementById("adm-usr-sel-none").addEventListener("click", () => {
      box.querySelectorAll(".adm-usr-perm").forEach(chk => { chk.checked = false; chk.dispatchEvent(new Event("change")); });
    });

    const cancelBtn = document.getElementById("adm-usr-cancel");
    if (cancelBtn) cancelBtn.addEventListener("click", () => {
      editingAdminUserId = null;
      renderAdmUsers();
    });

    document.getElementById("adm-usr-save").addEventListener("click", () => {
      const errEl = document.getElementById("adm-usr-err");
      const okEl = document.getElementById("adm-usr-status");
      if (errEl) errEl.style.display = "none";
      if (okEl) okEl.style.display = "none";

      const showErr = (msg) => {
        if (errEl) { errEl.style.display = "block"; errEl.textContent = "❌ " + msg; }
      };

      const rawUsername = (document.getElementById("adm-usr-name").value || "").trim();
      const lowerU = rawUsername.toLowerCase();
      const displayName = (document.getElementById("adm-usr-display").value || "").trim() || rawUsername;
      const password = (document.getElementById("adm-usr-pass").value || "").trim();
      const active = document.getElementById("adm-usr-active").checked;
      const perms = Array.from(box.querySelectorAll(".adm-usr-perm:checked")).map(c => c.value).filter(k => k !== "adm-users");

      if (rawUsername.length < 3 || /\s/.test(rawUsername)) { showErr(L.errUserReq); return; }
      if (lowerU === "admin") { showErr(L.errReserved); return; }
      const dup = users.find(u => String(u.username || "").toLowerCase() === lowerU && u.id !== editingAdminUserId);
      if (dup) { showErr(L.errDup); return; }
      if (!editU && password.length < 4) { showErr(L.errPassReq); return; }
      if (editU && password && password.length < 4) { showErr(L.errPassReq); return; }
      if (!perms.some(k => ALL_TAB_KEYS.includes(k))) { showErr(L.errPermReq); return; }

      const nextList = users.slice();
      if (editU) {
        const idx = nextList.findIndex(u => u.id === editU.id);
        if (idx >= 0) {
          nextList[idx] = {
            ...nextList[idx],
            username: rawUsername,
            displayName,
            passwordHash: password ? hashUserPassword(password) : nextList[idx].passwordHash,
            active,
            permissions: perms,
            updatedAt: new Date().toISOString().slice(0, 10)
          };
        }
        editingAdminUserId = null;
      } else {
        nextList.push({
          id: "au_" + Date.now(),
          username: rawUsername,
          displayName,
          passwordHash: hashUserPassword(password),
          active,
          permissions: perms,
          createdAt: new Date().toISOString().slice(0, 10)
        });
      }

      setAdminUsers(nextList);
      saveStore();
      renderAdmUsers();
      const st = document.getElementById("adm-usr-status");
      if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
    });

    box.querySelectorAll(".adm-edit-usr").forEach(b => b.addEventListener("click", () => {
      editingAdminUserId = b.dataset.id;
      renderAdmUsers();
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-tog-usr").forEach(b => b.addEventListener("click", () => {
      const nextList = getAdminUsers().slice();
      const it = nextList.find(u => u.id === b.dataset.id);
      if (it) {
        it.active = it.active === false ? true : false;
        setAdminUsers(nextList);
        saveStore();
        renderAdmUsers();
      }
    }));

    box.querySelectorAll(".adm-del-usr").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingAdminUserId === b.dataset.id) editingAdminUserId = null;
      setAdminUsers(getAdminUsers().filter(u => u.id !== b.dataset.id));
      saveStore();
      renderAdmUsers();
    }));
  }

  // =========================================================================
  // BIND ALL AUTH & ADMIN EVENTS RELIABLY (Delegated + Direct + Keyboard)
  // =========================================================================
  function bindAdminEvents() {
    // Delegated click listener ensures #admin-lock-btn ALWAYS works regardless of load order
    document.addEventListener("click", (e) => {
      const lockBtn = e.target.closest("#admin-open-btn, #admin-lock-btn");
      if (lockBtn) {
        e.preventDefault();
        handleAdminEntry();
        return;
      }
      const tabBtn = e.target.closest(".admin-tab-btn[data-adm-tab]");
      if (tabBtn) {
        const target = tabBtn.dataset.admTab;
        if (!hasPermission(target)) return;
        if (hasPermission("adm-news")) captureNewsDraftFromDom();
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

    // Login Form (Primary Super-Admin "admin" + Delegated Sub-Users with Granular Permissions)
    const loginForm = document.getElementById("admin-login-form");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const u = (document.getElementById("admin-user").value || "").trim();
        const p = (document.getElementById("admin-pass").value || "").trim();
        const err = document.getElementById("admin-login-error");
        const lowerU = u.toLowerCase();

        // 1. Primary Super-Admin "admin" — always has full permissions
        if (lowerU === "admin" && (p === "acct1977" || p === "Øacct1977")) {
          sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
          sessionStorage.setItem(ADMIN_USER_SESSION_KEY, JSON.stringify({
            username: "admin",
            displayName: "admin",
            isSuperAdmin: true,
            permissions: [...ALL_DELEGATABLE_KEYS, "adm-users"]
          }));
          clearAdminDomPanels();
          closeModalById("modal-admin-login");
          renderAdminPanel();
          openModalById("modal-admin-panel");
          return;
        }

        // 2. Delegated Sub-Users managed by "admin"
        const foundUser = getAdminUsers().find(usr => usr && String(usr.username || "").toLowerCase() === lowerU);
        if (foundUser && foundUser.passwordHash && foundUser.passwordHash === hashUserPassword(p)) {
          if (foundUser.active === false) {
            if (err) {
              const disMap = {
                nb: "Denne kontoen er midlertidig deaktivert av hovedadministrator.",
                en: "This account is temporarily disabled by the primary administrator.",
                ar: "هذا الحساب موقوف مؤقتاً من قِبل المسؤول الرئيسي.",
                ur: "یہ اکاؤنٹ مرکزی منتظم کی جانب سے عارضی طور پر معطل ہے۔",
                so: "Akoonkan waxaa si ku-meel-gaar ah u joojiyay maamulaha guud.",
                tr: "Bu hesap ana yönetici tarafından geçici olarak devre dışı bırakıldı.",
                ku: "Ev hesab bi demkî ji aliyê rêveberê sereke ve hatiye sekinandin."
              };
              err.style.display = "block";
              err.textContent = disMap[getLang()] || disMap.nb;
            }
            return;
          }
          const userPerms = Array.isArray(foundUser.permissions) ? foundUser.permissions.filter(k => k !== "adm-users") : [];
          sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
          sessionStorage.setItem(ADMIN_USER_SESSION_KEY, JSON.stringify({
            username: foundUser.username,
            displayName: foundUser.displayName || foundUser.username,
            isSuperAdmin: false,
            permissions: userPerms
          }));
          clearAdminDomPanels();
          closeModalById("modal-admin-login");
          renderAdminPanel();
          openModalById("modal-admin-panel");
          return;
        }

        if (err) {
          err.style.display = "block";
          err.textContent = tAdm("wrongCreds");
        }
      });
    }

    const cloudPushBtn = document.getElementById("btn-admin-cloud-push");
    if (cloudPushBtn) {
      cloudPushBtn.addEventListener("click", () => {
        if (!hasPermission("tool-firebase")) return;
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushAll === "function") {
          window.NKS_FIREBASE.pushAll(true);
        }
      });
    }

    const publishBtn = document.getElementById("btn-admin-export-publish");
    if (publishBtn) {
      publishBtn.addEventListener("click", () => {
        if (!hasPermission("tool-export")) return;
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
          greetings: STORE.greetings || DEFAULT_GREETINGS,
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
        sessionStorage.removeItem(ADMIN_USER_SESSION_KEY);
        editingAdminUserId = null;
        clearAdminDomPanels();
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
    withdrawMember: (fnr, reason, withdrawnDate, firstName, lastName) => {
      const clean = String(fnr || "").replace(/\D/g, "");
      const wDate = withdrawnDate || new Date().toISOString().slice(0, 10);
      const m = (STORE.members || []).find(x => x.fnr === clean);
      if (m) {
        if (firstName) m.firstName = firstName;
        if (lastName) m.lastName = lastName;
        m.status = "withdrawn";
        m.withdrawnAt = wDate;
        m.withdrawReason = reason || "";
      } else {
        STORE.members.unshift({
          id: "w_" + Date.now(),
          firstName: firstName || "Utmeldt",
          lastName: lastName || "Medlem",
          fnr: clean,
          phone: "",
          email: "",
          address: "",
          group: "all",
          status: "withdrawn",
          registeredAt: wDate,
          withdrawnAt: wDate,
          withdrawReason: reason || ""
        });
      }
      saveStore(true);
    }
  };

  window.NKS_UTILS = {
    LANGS, getLang, tMain, tAdm, pickLang, escapeHtml,
    parseNorwegianFnr, isAtLeast18, wasRegisteredBefore15,
    normalizeNorwayPhone, applyLogoWatermark, needsOverlayWatermark, watermarkImgHtml, autoTranslateToAllLangs, translateOneLang, getLastTranslateReport, resetTranslateReport, formatTranslateWarning,
    ABOUT_CENTER_I18N, looksLikeNorwegianAbout,
    MOSQUE_PAGE_I18N, looksLikeNorwegianMosque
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
    hasPermission,
    isSuperAdmin,
    refresh: () => {
      // Never wipe active admin inputs during background sync; update header badge & re-check permissions!
      if (isLoggedIn()) {
        enforceAdminPermissions();
      } else {
        const admModal = document.getElementById("modal-admin-panel");
        if (admModal && admModal.classList.contains("open")) {
          clearAdminDomPanels();
          closeModalById("modal-admin-panel");
        }
      }
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.refreshBadge === "function") {
        window.NKS_FIREBASE.refreshBadge();
      }
    }
  };
})();
