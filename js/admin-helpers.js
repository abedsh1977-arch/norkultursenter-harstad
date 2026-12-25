/* ==========================================================================
   NOR KULTURSENTER — LAZY ADMIN DICTIONARY, WATERMARK & SPREADSHEET HELPERS (v11.86)
   Extracted from js/auth-admin.js so public visitors NEVER download admin-only assets!
   Loaded automatically by ensureAdminPanelLoaded() right before js/admin-panel.js.
   ========================================================================== */
(function () {
  const ADMIN_I18N = {"nb": {"wrongCreds": "Feil brukernavn eller passord.", "autoTransBtn": "🌐 Oversett automatisk til alle 9 språk", "translating": "Oversetter til alle 9 språk...", "transDone": "Oversatt og fylt ut for alle 9 språk! Du kan justere tekstene før lagring.", "savedOk": "Lagret og oppdatert på nettstedet!", "confirmDel": "Er du sikker på at du vil slette dette elementet?", "addNewsHead": "Legg til / Rediger nyhet eller aktivitet", "publishedNewsHead": "Publiserte nyheter & aktiviteter (klikk Rediger for å endre tekst/bilder)", "lblTitle": "Tittel", "lblExcerpt": "Kort sammendrag", "lblBody": "Fulltekst (bruk [IMG1], [IMG2] for å plassere bilder midt i teksten)", "lblCat": "Kategori", "lblDate": "Dato", "lblCoverImg": "Hovedbilde (vannmerke legges automatisk øverst til venstre)", "lblInlineImgs": "Bilder inne i teksten (slik som iHarstad)", "btnAddInline": "+ Legg til bilde i teksten", "lblPdf": "PDF-vedlegg (valgfritt – kan åpnes og lastes ned)", "btnPublish": "Publiser / Lagre nyhet", "btnNewItem": "+ Nytt innlegg", "tickerHead": "Administrer nyhetsstripe (varighet & alle 9 språk)", "lblTickerText": "Kunngjøringstekst", "lblStartDate": "Vis fra dato", "lblEndDate": "Vis til dato", "lblActive": "Aktiv", "knightHead": "Månedens Ridder (Fares al-Shahr) – Koranskolen", "lblStudentName": "Barnets navn", "lblMonth": "Måned / År", "lblPhoto": "Bilde (last opp)", "lblEncouragement": "Oppmuntrende tekst", "btnArchiveKnight": "Lagre & flytt forrige til arkiv", "quranInfoHead": "Beskrivelse & timeplan – Koranskolen", "lblSchedule": "Tidspunkt & sted", "galleryPhotoHead": "Legg til bilde i bildealbum (6 kategorier + vannmerke)", "galleryVideoHead": "Legg til video i videogalleri (YouTube / MP4)", "lblCaption": "Bildetekst / Tittel", "lblVideoUrl": "YouTube-lenke eller MP4-URL", "btnAddPhoto": "+ Last opp bilde", "btnAddVideo": "+ Legg til video", "membersHead": "Medlemsregister – Søk, import, eksport & 15-årsrapport", "btnAddMember": "+ Legg til medlem", "colName": "Navn", "colFnr": "Fødselsnr.", "colAge": "Alder nå / ved reg.", "colPhone": "Telefon", "colAddress": "Adresse", "colGroup": "Gruppe", "colStatus": "Status", "colActions": "Handlinger", "statusActive": "Aktiv", "statusWithdrawn": "Utmeldt", "needs15Confirm": "Trenger 15-års bekreftelse", "confirmed15": "Bekreftet", "markConfirmed": "Bekreft 15+", "importDone": "Importerte medlemmer:", "smsHead": "Utsending av gruppe-SMS til medlemmer & komiteer", "lblTargetGroup": "Velg mottakergruppe", "lblSmsMsg": "SMS-melding", "lblRecipients": "Gyldige telefonnumre (+47):", "btnExportSms": "Eksporter SMS-liste (CSV)", "btnSendSms": "Send via SMS-gateway", "smsGatewayNote": "Når SMS-kreditt kjøpes (f.eks. Sveve, Link Mobility eller Twilio), legg inn API-URL i Konstanter for direkte utsending.", "smsReadyMsg": "Klar for utsending til valgt gruppe! CSV/API-data generert.", "boardMgrHead": "Administrer styremedlemmer (med kvalifikasjoner & erfaring)", "lblRole": "Rolle / Verv", "lblBio": "Kvalifikasjoner og erfaring", "btnAddBoard": "+ Lagre styremedlem", "donateMgrHead": "Donasjoner – Vipps, bankkonto & QR-kode", "lblVippsNum": "Vipps-nummer", "lblBankAcc": "Bankkontonummer", "lblVippsQr": "Vipps QR-kode (bilde)", "constantsHead": "Nettstedets konstanter, kategorier, Tawkit & BankID", "lblNewCat": "Ny nyhetskategori (navn)", "btnAddCat": "+ Legg til kategori", "lblCarouselSec": "Bildegalleri-intervall (sekunder)", "lblTawkitImport": "Importer Tawkit bønnetider (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Lagre alle innstillinger"}, "en": {"wrongCreds": "Invalid username or password.", "autoTransBtn": "🌐 Auto-translate to all 9 languages", "translating": "Translating to all 9 languages...", "transDone": "Translated across all 9 languages! You may fine-tune before saving.", "savedOk": "Saved and updated live on the website!", "confirmDel": "Are you sure you want to delete this item?", "addNewsHead": "Add / Edit News or Activity", "publishedNewsHead": "Published News & Activities (click Edit to update text/images)", "lblTitle": "Title", "lblExcerpt": "Short Summary", "lblBody": "Full Article Text (use [IMG1], [IMG2] to place photos inline between paragraphs)", "lblCat": "Category", "lblDate": "Date", "lblCoverImg": "Main Image (top-left NKS watermark applied automatically)", "lblInlineImgs": "Inline Images Inside Text (editorial layout)", "btnAddInline": "+ Add Inline Image", "lblPdf": "PDF Attachment (optional – viewable & downloadable)", "btnPublish": "Publish / Save Article", "btnNewItem": "+ New Post", "tickerHead": "Manage News Ticker (Duration & All 9 Languages)", "lblTickerText": "Announcement Text", "lblStartDate": "Display From Date", "lblEndDate": "Display Until Date", "lblActive": "Active", "knightHead": "Knight of the Month – Quran School", "lblStudentName": "Child's Name", "lblMonth": "Month / Year", "lblPhoto": "Photo (upload)", "lblEncouragement": "Encouraging Message", "btnArchiveKnight": "Save & Archive Previous", "quranInfoHead": "Quran School Description & Schedule", "lblSchedule": "Time & Location", "galleryPhotoHead": "Add Photo to Album (6 Categories + Watermark)", "galleryVideoHead": "Add Video to Gallery (YouTube / MP4)", "lblCaption": "Caption / Title", "lblVideoUrl": "YouTube Link or MP4 URL", "btnAddPhoto": "+ Upload Photo", "btnAddVideo": "+ Add Video", "membersHead": "Members Registry – Search, Import, Export & Under-15 Report", "btnAddMember": "+ Add Member", "colName": "Name", "colFnr": "National ID", "colAge": "Age Now / At Reg.", "colPhone": "Phone", "colAddress": "Address", "colGroup": "Group", "colStatus": "Status", "colActions": "Actions", "statusActive": "Active", "statusWithdrawn": "Withdrawn", "needs15Confirm": "Needs Age-15 Confirmation", "confirmed15": "Confirmed", "markConfirmed": "Confirm 15+", "importDone": "Imported members:", "smsHead": "Bulk SMS Dispatch to Members & Committees", "lblTargetGroup": "Select Recipient Group", "lblSmsMsg": "SMS Message", "lblRecipients": "Valid Phone Numbers (+47):", "btnExportSms": "Export SMS Batch (CSV)", "btnSendSms": "Send via SMS Gateway", "smsGatewayNote": "Once SMS credits are purchased (e.g. Sveve, Link Mobility, Twilio), configure the API URL in Constants for direct sending.", "smsReadyMsg": "Ready for dispatch to selected group! Batch prepared.", "boardMgrHead": "Manage Board Members (with Qualifications & Experience)", "lblRole": "Role / Position", "lblBio": "Qualifications & Experience", "btnAddBoard": "+ Save Board Member", "donateMgrHead": "Donations – Vipps, Bank Account & QR Code", "lblVippsNum": "Vipps Number", "lblBankAcc": "Bank Account Number", "lblVippsQr": "Vipps QR Code (image)", "constantsHead": "Site Constants, Categories, Tawkit & BankID", "lblNewCat": "New News Category (name)", "btnAddCat": "+ Add Category", "lblCarouselSec": "Hero Carousel Interval (seconds)", "lblTawkitImport": "Import Tawkit Prayer Times (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Save All Settings"}, "ar": {"wrongCreds": "اسم المستخدم أو كلمة المرور غير صحيحة.", "autoTransBtn": "🌐 ترجمة تلقائية لجميع اللغات التسع", "translating": "جارٍ الترجمة إلى جميع اللغات التسع...", "transDone": "تمت الترجمة وتعبئة جميع اللغات التسع! يمكنك مراجعتها قبل الحفظ.", "savedOk": "تم الحفظ وتحديث الموقع بنجاح!", "confirmDel": "هل أنت متأكد من حذف هذا العنصر؟", "addNewsHead": "إضافة / تعديل خبر أو نشاط", "publishedNewsHead": "الأخبار والأنشطة المنشورة (اضغط تعديل لتغيير النص أو الصور)", "lblTitle": "عنوان الخبر أو النشاط", "lblExcerpt": "ملخص قصير", "lblBody": "نص الخبر الكامل (استخدم [IMG1] و [IMG2] لوضع صور بين فقرات النص)", "lblCat": "التصنيف", "lblDate": "التاريخ", "lblCoverImg": "الصورة الرئيسية (يُضاف الشعار المائي الصغير أعلى اليسار تلقائياً)", "lblInlineImgs": "صور إضافية بين النص (بأسلوب صحيفة iHarstad)", "btnAddInline": "+ إضافة صورة بين النص", "lblPdf": "مرفق PDF (اختياري – قابل للفتح والتنزيل)", "btnPublish": "نشر / حفظ التعديلات", "btnNewItem": "+ إضافة خبر جديد", "tickerHead": "إدارة شريط الأخبار المتحرك (تحديد فترة العرض واللغات التسع)", "lblTickerText": "نص الإعلان في الشريط", "lblStartDate": "عرض من تاريخ", "lblEndDate": "عرض حتى تاريخ", "lblActive": "مفعّل", "knightHead": "ركن «فارس الشهر» – مدرسة القرآن الكريم", "lblStudentName": "اسم الطفل", "lblMonth": "الشهر / السنة", "lblPhoto": "صورة الطفل", "lblEncouragement": "الكلمة التشجيعية للطفل", "btnArchiveKnight": "حفظ ونقل الفارس السابق للأرشيف", "quranInfoHead": "نبذة ومواعيد مدرسة القرآن الكريم", "lblSchedule": "الأوقات والمكان", "galleryPhotoHead": "إضافة صورة لألبوم الصور (6 تصنيفات + وسم مائي)", "galleryVideoHead": "إضافة فيديو لمعرض الفيديوهات (YouTube / MP4)", "lblCaption": "وصف / عنوان", "lblVideoUrl": "رابط يوتيوب أو فيديو MP4", "btnAddPhoto": "+ رفع صورة للألبوم", "btnAddVideo": "+ إضافة فيديو", "membersHead": "إدارة الأعضاء – البحث، استيراد Excel، الطباعة وتقرير ما قبل 15 سنة", "btnAddMember": "+ إضافة عضو يدوياً", "colName": "الاسم", "colFnr": "الرقم الوطني", "colAge": "العمر الآن / عند التسجيل", "colPhone": "الهاتف", "colAddress": "العنوان", "colGroup": "المجموعة", "colStatus": "الحالة", "colActions": "إجراءات", "statusActive": "فعّال", "statusWithdrawn": "منسحب", "needs15Confirm": "يحتاج طلب تأكيد (سُجّل قبل 15)", "confirmed15": "مؤكّد", "markConfirmed": "تأكيد العضوية", "importDone": "عدد الأعضاء المستوردين:", "smsHead": "إرسال رسائل نصية جماعية (SMS) للأعضاء واللجان ومجلس الإدارة", "lblTargetGroup": "اختر المجموعة المستهدفة", "lblSmsMsg": "نص الرسالة النصية", "lblRecipients": "أرقام الهواتف الصحيحة (+47):", "btnExportSms": "تصدير أرقام الدفعة (CSV)", "btnSendSms": "إرسال عبر بوابة الرسائل", "smsGatewayNote": "عند شراء رصيد رسائل من شركة اتصالات (مثل Sveve أو Link Mobility أو Twilio)، أدخل رابط البوابة في صفحة الثوابت للإرسال المباشر.", "smsReadyMsg": "تم تجهيز أرقام المجموعة بصيغة صحيحة وجاهزة للإرسال!", "boardMgrHead": "إدارة أعضاء مجلس الإدارة (البيانات، التواصل، المؤهلات والخبرات)", "lblRole": "المنصب / الصفة", "lblBio": "نبذة عن المؤهلات والخبرات", "btnAddBoard": "+ حفظ عضو المجلس", "donateMgrHead": "بيانات التبرع – Vipps، الحساب البنكي ورمز QR", "lblVippsNum": "رقم Vipps", "lblBankAcc": "رقم الحساب البنكي", "lblVippsQr": "صورة رمز Vipps (QR)", "constantsHead": "صفحة ثوابت الموقع والتصنيفات ومواقيت Tawkit و BankID", "lblNewCat": "إضافة تصنيف جديد للأخبار", "btnAddCat": "+ إضافة تصنيف", "lblCarouselSec": "مدة انتقال المعرض الرئيسي (ثانية)", "lblTawkitImport": "استيراد جدول Tawkit (CSV/JSON)", "lblBankIdIssuer": "رابط مزوّد BankID OIDC", "lblBankIdClient": "معرّف تطبيق BankID Client ID", "lblSmsApi": "رابط بوابة الرسائل SMS Gateway API", "btnSaveSettings": "حفظ كافة الثوابت والإعدادات"}, "ur": {"wrongCreds": "غلط صارف نام یا پاس ورڈ۔", "autoTransBtn": "🌐 تمام 9 زبانوں میں خودکار ترجمہ کریں", "translating": "تمام 9 زبانوں میں ترجمہ ہو رہا ہے...", "transDone": "تمام 9 زبانوں میں ترجمہ مکمل ہو گیا!", "savedOk": "تبدیلیاں محفوظ ہو گئیں!", "confirmDel": "کیا آپ واقعی یہ آئٹم حذف کرنا چاہتے ہیں؟", "addNewsHead": "خبر یا سرگرمی شامل / ترمیم کریں", "publishedNewsHead": "شائع شدہ خبریں اور سرگرمیاں", "lblTitle": "عنوان", "lblExcerpt": "مختصر خلاصہ", "lblBody": "مکمل متن (تصاویر کے لیے [IMG1]، [IMG2] استعمال کریں)", "lblCat": "زمرہ", "lblDate": "تاریخ", "lblCoverImg": "مرکزی تصویر (اوپر بائیں واٹر مارک خودکار شامل ہوگا)", "lblInlineImgs": "متن کے درمیان اضافی تصاویر", "btnAddInline": "+ متن میں تصویر شامل کریں", "lblPdf": "PDF فائل (اختیاری)", "btnPublish": "محفوظ / شائع کریں", "btnNewItem": "+ نئی پوسٹ", "tickerHead": "نیوز ٹکر (مدت اور تمام 9 زبانیں)", "lblTickerText": "اعلان کا متن", "lblStartDate": "شروع کی تاریخ", "lblEndDate": "اختتام کی تاریخ", "lblActive": "فعال", "knightHead": "مہینے کا ستارہ – قرآن اسکول", "lblStudentName": "بچے کا نام", "lblMonth": "مہینہ / سال", "lblPhoto": "تصویر", "lblEncouragement": "حوصلہ افزا پیغام", "btnArchiveKnight": "محفوظ کریں اور گزشتہ کو آرکائیو کریں", "quranInfoHead": "قرآن اسکول کی تفصیل اور اوقات", "lblSchedule": "اوقات اور مقام", "galleryPhotoHead": "فوٹو البم میں تصویر شامل کریں (6 زمرے)", "galleryVideoHead": "ویڈیو گیلری میں ویڈیو شامل کریں", "lblCaption": "تفصیل / عنوان", "lblVideoUrl": "YouTube یا MP4 لنک", "btnAddPhoto": "+ تصویر اپ لوڈ کریں", "btnAddVideo": "+ ویڈیو شامل کریں", "membersHead": "ارکان رجسٹر – تلاش، امپورٹ، پرنٹ اور 15 سال رپورٹ", "btnAddMember": "+ رکن شامل کریں", "colName": "نام", "colFnr": "شناختی نمبر", "colAge": "عمر (موجودہ / رجسٹریشن)", "colPhone": "فون", "colAddress": "پتہ", "colGroup": "گروپ", "colStatus": "حیثیت", "colActions": "عمل", "statusActive": "فعال", "statusWithdrawn": "دستبردار", "needs15Confirm": "15 سال تصدیق درکار", "confirmed15": "تصدیق شدہ", "markConfirmed": "تصدیق کریں", "importDone": "امپورٹ شدہ ارکان:", "smsHead": "ارکان اور کمیٹیوں کو گروپ ایس ایم ایس", "lblTargetGroup": "گروپ منتخب کریں", "lblSmsMsg": "ایس ایم ایس پیغام", "lblRecipients": "درست فون نمبرز (+47):", "btnExportSms": "CSV ایکسپورٹ کریں", "btnSendSms": "SMS گیٹ وے سے بھیجیں", "smsGatewayNote": "کریڈٹ خریدنے کے بعد SMS API URL ترتیبات میں شامل کریں۔", "smsReadyMsg": "گروپ ایس ایم ایس فہرست تیار ہے!", "boardMgrHead": "بورڈ ارکان (قابلیت، تجربہ اور رابطہ)", "lblRole": "عہدہ", "lblBio": "قابلیت اور تجربہ", "btnAddBoard": "+ بورڈ رکن محفوظ کریں", "donateMgrHead": "عطیات – Vipps، بینک اکاؤنٹ اور QR کوڈ", "lblVippsNum": "Vipps نمبر", "lblBankAcc": "بینک اکاؤنٹ نمبر", "lblVippsQr": "Vipps QR تصویر", "constantsHead": "سائٹ ترتیبات، زمرے، Tawkit اور BankID", "lblNewCat": "نیا زمرہ", "btnAddCat": "+ زمرہ شامل کریں", "lblCarouselSec": "سلائیڈر کا وقفہ (سیکنڈ)", "lblTawkitImport": "Tawkit فائل امپورٹ (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "تمام ترتیبات محفوظ کریں"}, "so": {"wrongCreds": "Magaca ama furaha sirta ahi ma saxna.", "autoTransBtn": "🌐 Si toos ah ugu turjun 9-ka luqadood", "translating": "Waa la turjumayaa...", "transDone": "Waxaa loo turjumay dhammaan 9-ka luqadood!", "savedOk": "Waa la kaydiyay oo bogga waa la cusboonaysiiyay!", "confirmDel": "Ma hubtaa inaad tirtirto?", "addNewsHead": "Ku dar / Wax ka beddel War ama Hawl", "publishedNewsHead": "Wararka & Hawlaha la daabacay", "lblTitle": "Cinwaanka", "lblExcerpt": "Soo koobid", "lblBody": "Qoraalka buuxa (isticmaal [IMG1], [IMG2] sawirrada dhexda)", "lblCat": "Qaybta", "lblDate": "Taariikhda", "lblCoverImg": "Sawirka koowaad (calaamadda NKS waa la saaraa)", "lblInlineImgs": "Sawirro dheeraad ah oo qoraalka dhexdiisa ah", "btnAddInline": "+ Ku dar sawir dhexda ah", "lblPdf": "Faylka PDF (ikhtiyaari)", "btnPublish": "Daabac / Kaydi", "btnNewItem": "+ War cusub", "tickerHead": "Maamul Xariijinta Wararka (Muddada & 9-ka luqadood)", "lblTickerText": "Qoraalka ogeysiiska", "lblStartDate": "Laga bilaabo", "lblEndDate": "Ilaa taariikhda", "lblActive": "Shaqaynaya", "knightHead": "Geesiga Bisha – Dugsiga Quraanka", "lblStudentName": "Magaca ilmaha", "lblMonth": "Bisha / Sannadka", "lblPhoto": "Sawirka", "lblEncouragement": "Fariinta dhiirrigelinta", "btnArchiveKnight": "Kaydi & keydi kii hore", "quranInfoHead": "Faahfaahinta & Jadwalka Dugsiga Quraanka", "lblSchedule": "Waqtiga & Goobta", "galleryPhotoHead": "Ku dar sawir (6 qaybood + calaamad)", "galleryVideoHead": "Ku dar muuqaal (YouTube / MP4)", "lblCaption": "Sharaxaad / Cinwaan", "lblVideoUrl": "Linkiga YouTube ama MP4", "btnAddPhoto": "+ Soo geli sawir", "btnAddVideo": "+ Ku dar muuqaal", "membersHead": "Diiwaanka Xubnaha – Raadin, Excel & Warbixinta 15 sano", "btnAddMember": "+ Ku dar xubin", "colName": "Magaca", "colFnr": "Aqoonsiga", "colAge": "Da'da", "colPhone": "Telefoonka", "colAddress": "Ciwaanka", "colGroup": "Kooxda", "colStatus": "Xaaladda", "colActions": "Ficillo", "statusActive": "Firfircoon", "statusWithdrawn": "Ka baxay", "needs15Confirm": "U baahan xaqiijin 15+", "confirmed15": "La xaqiijiyay", "markConfirmed": "Xaqiiji", "importDone": "Xubnaha la soo geliyay:", "smsHead": "Diridda Fariin-wadareedka SMS", "lblTargetGroup": "Dooro kooxda", "lblSmsMsg": "Fariinta SMS", "lblRecipients": "Lambarrada saxda ah (+47):", "btnExportSms": "Dhoofi liiska SMS (CSV)", "btnSendSms": "Dir SMS", "smsGatewayNote": "Ku dar API URL ee SMS marka aad iibsato dhibcaha SMS.", "smsReadyMsg": "Liiska SMS waa diyaar!", "boardMgrHead": "Guddiga Maamulka (Aqoon & Khibrad)", "lblRole": "Xilka", "lblBio": "Aqoonta & Khibradda", "btnAddBoard": "+ Kaydi xubinta guddiga", "donateMgrHead": "Tabaruca – Vipps, Bangiga & QR", "lblVippsNum": "Lambarka Vipps", "lblBankAcc": "Koontada Bangiga", "lblVippsQr": "Sawirka QR Vipps", "constantsHead": "Goobta, Qaybaha, Tawkit & BankID", "lblNewCat": "Qayb warar cusub", "btnAddCat": "+ Ku dar qayb", "lblCarouselSec": "Waqtiga beddelka sawirrada (ilbiriqsi)", "lblTawkitImport": "Soo geli Tawkit (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Kaydi dhammaan"}, "tr": {"wrongCreds": "Hatalı kullanıcı adı veya şifre.", "autoTransBtn": "🌐 Tüm 9 dile otomatik çevir", "translating": "9 dile çevriliyor...", "transDone": "Tüm 9 dile çevrildi! Kaydetmeden önce düzenleyebilirsiniz.", "savedOk": "Kaydedildi ve sitede güncellendi!", "confirmDel": "Bu öğeyi silmek istediğinizden emin misiniz?", "addNewsHead": "Haber / Etkinlik Ekle veya Düzenle", "publishedNewsHead": "Yayınlanan Haberler & Etkinlikler", "lblTitle": "Başlık", "lblExcerpt": "Kısa Özet", "lblBody": "Tam Metin (metin içi görsel için [IMG1], [IMG2] kullanın)", "lblCat": "Kategori", "lblDate": "Tarih", "lblCoverImg": "Ana Görsel (sol üst filigran otomatik eklenir)", "lblInlineImgs": "Metin İçi Görseller", "btnAddInline": "+ Metin İçi Görsel Ekle", "lblPdf": "PDF Eki (isteğe bağlı)", "btnPublish": "Yayınla / Kaydet", "btnNewItem": "+ Yeni İçerik", "tickerHead": "Haber Bandı Yönetimi (Süre & 9 Dil)", "lblTickerText": "Duyuru Metni", "lblStartDate": "Başlangıç Tarihi", "lblEndDate": "Bitiş Tarihi", "lblActive": "Aktif", "knightHead": "Ayın Örnek Öğrencisi – Kur'an Okulu", "lblStudentName": "Öğrencinin Adı", "lblMonth": "Ay / Yıl", "lblPhoto": "Fotoğraf", "lblEncouragement": "Teşvik Mesajı", "btnArchiveKnight": "Kaydet & Öncekini Arşivle", "quranInfoHead": "Kur'an Okulu Açıklama & Program", "lblSchedule": "Saat ve Yer", "galleryPhotoHead": "Albüme Fotoğraf Ekle (6 Kategori + Filigran)", "galleryVideoHead": "Video Galerisine Ekle (YouTube / MP4)", "lblCaption": "Başlık / Açıklama", "lblVideoUrl": "YouTube veya MP4 Bağlantısı", "btnAddPhoto": "+ Fotoğraf Yükle", "btnAddVideo": "+ Video Ekle", "membersHead": "Üye Kayıtları – Arama, Excel & 15 Yaş Raporu", "btnAddMember": "+ Üye Ekle", "colName": "Ad Soyad", "colFnr": "Kimlik No", "colAge": "Yaş (Şimdi / Kayıt)", "colPhone": "Telefon", "colAddress": "Adres", "colGroup": "Grup", "colStatus": "Durum", "colActions": "İşlemler", "statusActive": "Aktif", "statusWithdrawn": "Ayrılmış", "needs15Confirm": "15+ Onayı Gerekli", "confirmed15": "Onaylandı", "markConfirmed": "Onayla", "importDone": "İçe aktarılan üye sayısı:", "smsHead": "Üyeler ve Komiteler İçin Toplu SMS", "lblTargetGroup": "Hedef Grup Seçin", "lblSmsMsg": "SMS Mesajı", "lblRecipients": "Geçerli Numaralar (+47):", "btnExportSms": "SMS Listesini Dışa Aktar (CSV)", "btnSendSms": "SMS Geçidi ile Gönder", "smsGatewayNote": "SMS kredisi satın alındığında Sabitler sekmesinden API URL'sini ekleyin.", "smsReadyMsg": "SMS grubu gönderime hazır!", "boardMgrHead": "Yönetim Kurulu (Nitelikler ve Deneyim)", "lblRole": "Görev", "lblBio": "Nitelikler ve Deneyim", "btnAddBoard": "+ Kurul Üyesini Kaydet", "donateMgrHead": "Bağış – Vipps, Banka Hesabı & QR Kodu", "lblVippsNum": "Vipps Numarası", "lblBankAcc": "Banka Hesap Numarası", "lblVippsQr": "Vipps QR Kodu (görsel)", "constantsHead": "Site Sabitleri, Kategoriler, Tawkit & BankID", "lblNewCat": "Yeni Haber Kategorisi", "btnAddCat": "+ Kategori Ekle", "lblCarouselSec": "Slayt Geçiş Süresi (saniye)", "lblTawkitImport": "Tawkit Vakit İçe Aktar (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Tüm Ayarları Kaydet"}, "ku": {"wrongCreds": "Navê bikarhêner an şîfre şaş e.", "autoTransBtn": "🌐 Bi xweber wergerîne hemû 9 zimanan", "translating": "Tê wergerandin...", "transDone": "Ji bo hemû 9 zimanan hat wergerandin!", "savedOk": "Hat tomarkirin û nûkirin!", "confirmDel": "Tu piştrast î ku dixwazî jê bibî?", "addNewsHead": "Nûçe / Çalakî Zêde bike an Biguherîne", "publishedNewsHead": "Nûçe & Çalakiyên Weşandî", "lblTitle": "Sernav", "lblExcerpt": "Kurte", "lblBody": "Nivîsa temam (ji bo wêneyên nav nivîsê [IMG1], [IMG2] bikar bîne)", "lblCat": "Beş", "lblDate": "Dîrok", "lblCoverImg": "Wêneyê Sereke (nîşana NKS li jor-çepê tê zêdekirin)", "lblInlineImgs": "Wêneyên Nav Nivîsê", "btnAddInline": "+ Wêne li nav nivîsê zêde bike", "lblPdf": "Pêveka PDF (bijarte)", "btnPublish": "Weşîne / Tomar bike", "btnNewItem": "+ Nûçeya nû", "tickerHead": "Şerîta Nûçeyan (Dem & 9 Ziman)", "lblTickerText": "Nivîsa daxuyaniyê", "lblStartDate": "Ji dîroka", "lblEndDate": "Heta dîroka", "lblActive": "Çalak", "knightHead": "Xwendekarê Mehê – Dibistana Quranê", "lblStudentName": "Navê zarokî", "lblMonth": "Meh / Sal", "lblPhoto": "Wêne", "lblEncouragement": "Peyama teşwîqê", "btnArchiveKnight": "Tomar bike & yê berê arşîv bike", "quranInfoHead": "Danasîn & Bernameya Dibistana Quranê", "lblSchedule": "Dem & Cih", "galleryPhotoHead": "Wêne li Albûmê Zêde bike (6 Beş)", "galleryVideoHead": "Vîdyo Zêde bike (YouTube / MP4)", "lblCaption": "Sernav / Şîrove", "lblVideoUrl": "Girêdana YouTube an MP4", "btnAddPhoto": "+ Wêne bar bike", "btnAddVideo": "+ Vîdyo zêde bike", "membersHead": "Tomara Endaman – Lêgerîn, Excel & Rapora Berî 15 Salî", "btnAddMember": "+ Endam zêde bike", "colName": "Nav", "colFnr": "Nasname", "colAge": "Temen", "colPhone": "Telefon", "colAddress": "Navnîşan", "colGroup": "Kom", "colStatus": "Rewş", "colActions": "Kiryar", "statusActive": "Çalak", "statusWithdrawn": "Vekişiya", "needs15Confirm": "Pêdivî bi piştrastkirinê", "confirmed15": "Piştrastkirî", "markConfirmed": "Piştrast bike", "importDone": "Endamên hatin anîn:", "smsHead": "Şandina SMS a Komî ji bo Endaman", "lblTargetGroup": "Komê hilbijêre", "lblSmsMsg": "Peyama SMS", "lblRecipients": "Hejmarên derbasdar (+47):", "btnExportSms": "Lîsteya SMS derxe (CSV)", "btnSendSms": "Bi rêya SMS Gateway bişîne", "smsGatewayNote": "Dema krediya SMS were kirîn, API URL li beşa Sabît binivîse.", "smsReadyMsg": "Lîsteya SMS amade ye!", "boardMgrHead": "Desteya Rêveber (Jêhatîbûn & Ezmûn)", "lblRole": "Erk", "lblBio": "Jêhatîbûn û Ezmûn", "btnAddBoard": "+ Endamê Desteyê tomar bike", "donateMgrHead": "Bexş – Vipps, Hesabê Bankê & QR", "lblVippsNum": "Hejmara Vipps", "lblBankAcc": "Hejmara Hesabê Bankê", "lblVippsQr": "Wêneyê QR Vipps", "constantsHead": "Sabîtên Malperê, Beş, Tawkit & BankID", "lblNewCat": "Beşa nû ya nûçeyan", "btnAddCat": "+ Beş zêde bike", "lblCarouselSec": "Dema guherîna wêneyan (çirke)", "lblTawkitImport": "Tawkit bîne (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Hemû mîhengan tomar bike"}, "fa": {"wrongCreds": "نام کاربری یا رمز عبور نادرست است.", "autoTransBtn": "🌐 ترجمه خودکار به همه ۹ زبان", "translating": "در حال ترجمه به همه ۹ زبان...", "transDone": "به همه ۹ زبان ترجمه شد! پیش از ذخیره می‌توانید آن را بررسی کنید.", "savedOk": "ذخیره و در سایت به‌روزرسانی شد!", "confirmDel": "آیا مطمئن هستید که می‌خواهید این مورد را حذف کنید؟", "addNewsHead": "افزودن / ویرایش خبر یا فعالیت", "publishedNewsHead": "اخبار و فعالیت‌های منتشرشده (برای تغییر روی ویرایش کلیک کنید)", "lblTitle": "عنوان خبر یا فعالیت", "lblExcerpt": "خلاصه کوتاه", "lblBody": "متن کامل (از [IMG1] و [IMG2] برای قرار دادن عکس در میان متن استفاده کنید)", "lblCat": "دسته‌بندی", "lblDate": "تاریخ", "lblCoverImg": "تصویر اصلی (نشان آبی مرکز خودکار در بالا-چپ افزوده می‌شود)", "lblInlineImgs": "تصاویر اضافی درون متن", "btnAddInline": "+ افزودن تصویر درون متن", "lblPdf": "فایل ضمیمه PDF (اختیاری)", "btnPublish": "انتشار / ذخیره تغییرات", "btnNewItem": "+ مطلب جدید", "tickerHead": "مدیریت نوار اخبار متحرک (مدت نمایش و همه ۹ زبان)", "lblTickerText": "متن اطلاعیه در نوار", "lblStartDate": "نمایش از تاریخ", "lblEndDate": "نمایش تا تاریخ", "lblActive": "فعال", "knightHead": "بخش «قهرمان ماه» – مکتب قرآن کریم", "lblStudentName": "نام کودک", "lblMonth": "ماه / سال", "lblPhoto": "عکس کودک", "lblEncouragement": "پیام تشویقی برای کودک", "btnArchiveKnight": "ذخیره و انتقال قبلی به آرشیف", "quranInfoHead": "معرفی و اوقات مکتب قرآن کریم", "lblSchedule": "زمان و مکان", "galleryPhotoHead": "افزودن عکس به آلبوم (۶ دسته + نشان آبی)", "galleryVideoHead": "افزودن ویدیو به گالری (YouTube / MP4)", "lblCaption": "توضیح / عنوان", "lblVideoUrl": "لینک یوتیوب یا ویدیوی MP4", "btnAddPhoto": "+ آپلود عکس", "btnAddVideo": "+ افزودن ویدیو", "membersHead": "مدیریت اعضا – جستجو، ورود Excel، چاپ و گزارش زیر ۱۵ سال", "btnAddMember": "+ افزودن عضو", "colName": "نام", "colFnr": "شماره ملی", "colAge": "سن فعلی / هنگام ثبت", "colPhone": "تیلفون", "colAddress": "آدرس", "colGroup": "گروه", "colStatus": "وضعیت", "colActions": "عملیات", "statusActive": "فعال", "statusWithdrawn": "منصرف‌شده", "needs15Confirm": "نیاز به تأیید ۱۵+ سال", "confirmed15": "تأییدشده", "markConfirmed": "تأیید ۱۵+", "importDone": "تعداد اعضای واردشده:", "smsHead": "ارسال پیامک گروهی (SMS) به اعضا و کمیته‌ها", "lblTargetGroup": "انتخاب گروه گیرندگان", "lblSmsMsg": "متن پیامک", "lblRecipients": "شماره‌های معتبر (+47):", "btnExportSms": "خروجی لیست SMS (CSV)", "btnSendSms": "ارسال از طریق درگاه SMS", "smsGatewayNote": "پس از خرید اعتبار پیامک، آدرس API را در بخش ثوابت وارد کنید.", "smsReadyMsg": "لیست شماره‌های گروه آماده ارسال شد!", "boardMgrHead": "مدیریت اعضای هیئت مدیره", "lblRole": "سمت / نقش", "lblBio": "تحصیلات و تجربیات", "btnAddBoard": "+ ذخیره عضو هیئت مدیره", "donateMgrHead": "اطلاعات کمک مالی – Vipps، حساب بانکی و کد QR", "lblVippsNum": "شماره Vipps", "lblBankAcc": "شماره حساب بانکی", "lblVippsQr": "تصویر QR Vipps", "constantsHead": "ثوابت سایت، دسته‌بندی‌ها، Tawkit و BankID", "lblNewCat": "دسته‌بندی جدید اخبار", "btnAddCat": "+ افزودن دسته", "lblCarouselSec": "مدت تغییر اسلاید اصلی (ثانیه)", "lblTawkitImport": "ورود جدول Tawkit (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "ذخیره تمام تنظیمات"}, "ps": {"wrongCreds": "کارن نوم یا پټنوم ناسم دی.", "autoTransBtn": "🌐 ټولو ۹ ژبو ته اتومات ژباړه", "translating": "ټولو ۹ ژبو ته ژباړل کېږي...", "transDone": "ټولو ۹ ژبو ته وژباړل شو! له ثبت مخکې یې کتلی شئ.", "savedOk": "ثبت او پر سایټ تازه شو!", "confirmDel": "آیا ډاډه یاست چې دا توکی حذف کړئ؟", "addNewsHead": "خبر یا فعالیت ورزیاتول / سمول", "publishedNewsHead": "خپاره شوي خبرونه او فعالیتونه", "lblTitle": "د خبر یا فعالیت سرلیک", "lblExcerpt": "لنډیز", "lblBody": "بشپړ متن (په متن کې د عکس لپاره [IMG1] او [IMG2] وکاروئ)", "lblCat": "کټګوري", "lblDate": "نېټه", "lblCoverImg": "اصلي انځور (د مرکز نښان پخپله کیڼ پورته لګېږي)", "lblInlineImgs": "په متن کې دننه انځورونه", "btnAddInline": "+ په متن کې انځور ورزیات کړئ", "lblPdf": "د PDF فایل (اختیاري)", "btnPublish": "خپرول / ثبتول", "btnNewItem": "+ نوی مطلب", "tickerHead": "د خبري پټۍ اداره (موده او ټولې ۹ ژبې)", "lblTickerText": "د خبرتیا متن", "lblStartDate": "د پیل نېټه", "lblEndDate": "د پای نېټه", "lblActive": "فعال", "knightHead": "د «میاشتې اتل» برخه – د قرآن کریم مدرسه", "lblStudentName": "د ماشوم نوم", "lblMonth": "میاشت / کال", "lblPhoto": "د ماشوم عکس", "lblEncouragement": "د هڅونې پیغام", "btnArchiveKnight": "ثبت کړئ او پخوانی آرشیف ته ولېږئ", "quranInfoHead": "د قرآن مدرسې پېژندنه او وختونه", "lblSchedule": "وخت او ځای", "galleryPhotoHead": "البوم ته عکس ورزیاتول (۶ برخې)", "galleryVideoHead": "ګالري ته ویډیو ورزیاتول (YouTube / MP4)", "lblCaption": "سرلیک / تشریح", "lblVideoUrl": "د یوټیوب یا MP4 لینک", "btnAddPhoto": "+ عکس پورته کړئ", "btnAddVideo": "+ ویډیو ورزیات کړئ", "membersHead": "د غړو راجستر – لټون، Excel واردول، چاپ او د ۱۵ کلنۍ راپور", "btnAddMember": "+ غړی ورزیات کړئ", "colName": "نوم", "colFnr": "ملي شمېره", "colAge": "اوسنی عمر / د ثبت پر مهال", "colPhone": "ټیلیفون", "colAddress": "پته", "colGroup": "ډله", "colStatus": "حالت", "colActions": "کړنې", "statusActive": "فعال", "statusWithdrawn": "وتلی", "needs15Confirm": "د ۱۵+ کلنۍ تایید ته اړتیا", "confirmed15": "تایید شوی", "markConfirmed": "۱۵+ تایید کړئ", "importDone": "وارد شوي غړي:", "smsHead": "غړو او کمیټو ته ډله‌ییز SMS لېږل", "lblTargetGroup": "د ترلاسه کوونکو ډله وټاکئ", "lblSmsMsg": "د SMS پیغام", "lblRecipients": "کره شمېرې (+47):", "btnExportSms": "د SMS لیست صادرول (CSV)", "btnSendSms": "د SMS دروازې له لارې لېږل", "smsGatewayNote": "د SMS کریډیټ اخیستلو وروسته API لینک په ثوابت برخه کې ولیکئ.", "smsReadyMsg": "د ډلې شمېرې لېږلو ته چمتو شوې!", "boardMgrHead": "د اداري پلاوي غړو اداره", "lblRole": "دنده / مقام", "lblBio": "زده‌کړې او تجربه", "btnAddBoard": "+ د پلاوي غړی ثبت کړئ", "donateMgrHead": "مرستې – Vipps، بانکي حساب او QR کوډ", "lblVippsNum": "د Vipps شمېره", "lblBankAcc": "د بانکي حساب شمېره", "lblVippsQr": "د Vipps QR انځور", "constantsHead": "د سایټ ثوابت، کټګورۍ، Tawkit او BankID", "lblNewCat": "نوې خبري کټګوري", "btnAddCat": "+ کټګوري ورزیات کړئ", "lblCarouselSec": "د سلایډ بدلون وخت (ثانیې)", "lblTawkitImport": "د Tawkit جدول واردول (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "ټول تنظیمات ثبت کړئ"}};
  window.__NKS_ADMIN_I18N = ADMIN_I18N;

  function getB() { return window.__NKS_ADM_BRIDGE || {}; }
  function getStore() { return window.NKS_STORE && window.NKS_STORE.get ? window.NKS_STORE.get() : {}; }
  function getLang() { return getB().getLang ? getB().getLang() : "nb"; }
  function pickLang(v, l) { return getB().pickLang ? getB().pickLang(v, l) : String(v || ""); }
  function parseNorwegianFnr(r) { return getB().parseNorwegianFnr ? getB().parseNorwegianFnr(r) : { valid: false, clean: "" }; }
  function normalizeNorwayPhone(p) { return getB().normalizeNorwayPhone ? getB().normalizeNorwayPhone(p) : String(p || ""); }
  function uploadMediaToCloudOrKeep(d, f, h, cb) {
    return getB().uploadMediaToCloudOrKeep ? getB().uploadMediaToCloudOrKeep(d, f, h, cb) : Promise.resolve(d);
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
          const webpUrl = canvas.toDataURL("image/webp", 0.80);
          if (webpUrl && webpUrl.startsWith("data:image/webp")) {
            callback(webpUrl);
          } else {
            callback(canvas.toDataURL("image/jpeg", 0.82));
          }
        } catch {
          try { callback(canvas.toDataURL("image/jpeg", 0.82)); } catch { callback(ev.target.result); }
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function mapNewsCatToGalleryCat(catKey) {
    const k = String(catKey || "").toLowerCase();
    if (/eid|feast|bayram/.test(k)) return "eid";
    if (/ramadan|fast|iftar/.test(k)) return "ramadan";
    if (/quran|koran|school/.test(k)) return "quran";
    if (/women|kvinne|sister/.test(k)) return "women";
    if (/social|family|youth|aktiv/.test(k)) return "social";
    return "general";
  }

  function buildNewsGalleryCardDataUrl(coverSrc, titleText, dateStr, lang) {
    return new Promise((resolve) => {
      if (!coverSrc) { resolve(""); return; }
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const W = 960;
          const H = 640;
          const canvas = document.createElement("canvas");
          canvas.width = W;
          canvas.height = H;
          const ctx = canvas.getContext("2d");

          // Center-crop cover image cleanly into 960x640
          const srcRatio = img.width / img.height;
          const dstRatio = W / H;
          let sx = 0, sy = 0, sw = img.width, sh = img.height;
          if (srcRatio > dstRatio) {
            sw = img.height * dstRatio;
            sx = (img.width - sw) / 2;
          } else {
            sh = img.width / dstRatio;
            sy = (img.height - sh) / 2;
          }
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);

          // Elegant bottom royal-navy gradient scrim for crisp title & date legibility
          const grad = ctx.createLinearGradient(0, H * 0.56, 0, H);
          grad.addColorStop(0, "rgba(7, 22, 38, 0)");
          grad.addColorStop(0.45, "rgba(7, 22, 38, 0.72)");
          grad.addColorStop(1, "rgba(7, 22, 38, 0.94)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, H * 0.56, W, H * 0.44);

          // Subtle gold bottom accent bar
          ctx.fillStyle = "#c99738";
          ctx.fillRect(0, H - 7, W, 7);

          const isRtl = isRtlCode(lang) || /[\u0600-\u06FF]/.test(String(titleText || ""));
          const fontFam = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
          ctx.direction = isRtl ? "rtl" : "ltr";
          ctx.textAlign = isRtl ? "right" : "left";
          const padX = 36;
          const anchorX = isRtl ? W - padX : padX;
          const maxTextW = W - padX * 2;

          // Wrap title cleanly to max 2 lines
          ctx.font = `800 30px ${fontFam}`;
          const words = String(titleText || "").trim().split(/\s+/);
          const lines = [];
          let cur = "";
          for (const w of words) {
            const cand = cur ? `${cur} ${w}` : w;
            if (ctx.measureText(cand).width <= maxTextW) {
              cur = cand;
            } else {
              if (cur) lines.push(cur);
              cur = w;
              if (lines.length === 1) break;
            }
          }
          if (cur && lines.length < 2) lines.push(cur);
          if (lines.length === 2 && ctx.measureText(lines[1]).width > maxTextW) {
            while (lines[1].length > 4 && ctx.measureText(lines[1] + "…").width > maxTextW) {
              lines[1] = lines[1].slice(0, -1);
            }
            lines[1] += "…";
          }

          // Date line above title
          const dateY = lines.length > 1 ? H - 122 : H - 86;
          if (dateStr) {
            ctx.fillStyle = "#f6dc9b";
            ctx.font = `700 20px ${fontFam}`;
            ctx.fillText(`📅 ${dateStr}`, anchorX, dateY);
          }

          // Title lines
          ctx.fillStyle = "#ffffff";
          ctx.font = `800 30px ${fontFam}`;
          lines.forEach((ln, idx) => {
            const ty = (lines.length > 1 ? H - 78 : H - 40) + idx * 40;
            ctx.fillText(ln, anchorX, ty);
          });

          resolve(canvas.toDataURL("image/jpeg", 0.82));
        } catch {
          resolve(coverSrc);
        }
      };
      img.onerror = () => resolve(coverSrc);
      img.src = coverSrc;
    });
  }

  async function syncNewsPhotoToGallery(record, primaryLang) {
    if (!record || !record.image) return;
    getStore().visibility = mergeVisibility(getStore().visibility);
    if (getStore().visibility.autoGalleryNews === false) return;
    getStore().gallery = getStore().gallery || { photos: [], videos: [] };
    getStore().gallery.photos = Array.isArray(getStore().gallery.photos) ? getStore().gallery.photos : [];

    const displayTitle = pickLang(record.title, primaryLang || getLang());
    const captionObj = {};
    LANGS.forEach(l => {
      const t = (record.title && record.title[l]) ? String(record.title[l]).trim() : displayTitle;
      captionObj[l] = record.date ? `${t} (${record.date})` : t;
    });

    const galCat = mapNewsCatToGalleryCat(record.category);
    const existingIdx = getStore().gallery.photos.findIndex(p => p && p.sourceNewsId === record.id);
    const isNewsLive = (record.visible !== false && record.status !== "draft");
    const photoRec = {
      id: existingIdx >= 0 ? getStore().gallery.photos[existingIdx].id : ("gn_" + record.id),
      sourceNewsId: record.id,
      date: record.date || "",
      category: galCat,
      src: String(record.image).trim(),
      cleanWatermark: record.cleanWatermark !== false,
      visible: isNewsLive,
      caption: captionObj
    };

    if (existingIdx >= 0) {
      getStore().gallery.photos[existingIdx] = photoRec;
    } else {
      getStore().gallery.photos.unshift(photoRec);
    }
  }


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
        registeredAt: (iReg >= 0 && cols[iReg]) ? cols[iReg] : getHarstadTodayISO(),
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
        const xlOff = {
          nb: "Kunne ikke laste Excel-leseren offline. Lagre Excel-filen som CSV (UTF-8) og prøv igjen.",
          en: "Could not load Excel reader offline. Save as CSV (UTF-8) and retry.",
          ar: "تعذّر تحميل قارئ ملفات Excel بدون إنترنت. احفظ الملف بصيغة CSV (UTF-8) وأعد المحاولة.",
          so: "Lama soo gelin karo akhriyaha Excel internet la'aan. U kaydi CSV (UTF-8) oo isku day mar kale.",
          tr: "Excel okuyucu çevrimdışı yüklenemedi. Dosyayı CSV (UTF-8) olarak kaydedip tekrar deneyin.",
          ku: "Xwendevanê Excel bêyî înternetê nehat barkirin. Wek CSV (UTF-8) tomar bike û dîsa biceribîne.",
          ur: "آف لائن Excel ریڈر لوڈ نہیں ہو سکا۔ فائل کو CSV (UTF-8) میں محفوظ کر کے دوبارہ کوشش کریں۔",
          fa: "بارگذاری خواننده Excel بدون اینترنت ممکن نشد. فایل را به صورت CSV (UTF-8) ذخیره و دوباره تلاش کنید.",
          ps: "بې له انټرنیټه د Excel لوستونکی پورته نه شو. فایل د CSV (UTF-8) په بڼه ثبت او بیا هڅه وکړئ."
        };
        alert(xlOff[getLang()] || xlOff.nb);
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
      const xlErr = {
        nb: "Feil ved lesing av Excel-fil. Kontroller formatet (.xlsx / .csv).",
        en: "Error reading Excel file. Please verify the format (.xlsx / .csv).",
        ar: "خطأ أثناء قراءة ملف Excel. يُرجى التأكد من الصيغة (.xlsx أو .csv).",
        so: "Khalad akhrinta faylka Excel. Hubi qaabka (.xlsx / .csv).",
        tr: "Excel dosyası okunurken hata oluştu. Formatı (.xlsx / .csv) kontrol edin.",
        ku: "Di xwendina pelê Excel de çewtî çêbû. Formatê (.xlsx / .csv) kontrol bike.",
        ur: "Excel فائل پڑھنے میں خرابی۔ براہِ کرم فارمیٹ (.xlsx / .csv) چیک کریں۔",
        fa: "خطا در خواندن فایل Excel. لطفاً فرمت (.xlsx یا .csv) را بررسی کنید.",
        ps: "د Excel فایل په لوستلو کې تېروتنه. مهرباني وکړئ بڼه (.xlsx یا .csv) وګورئ."
      };
      alert(xlErr[getLang()] || xlErr.nb);
    }
  }


  window.__NKS_ADM_HELPERS = {
    ADMIN_I18N,
    applyLogoWatermark,
    buildNewsGalleryCardDataUrl,
    syncNewsPhotoToGallery,
    parseCsvText,
    importMembersSpreadsheet
  };
})();
