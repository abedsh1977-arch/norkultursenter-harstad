/* ==========================================================================
   NOR KULTURSENTER HARSTAD — AUTH, DATA STORE, UTILS & 7-LANGUAGE ADMIN (v10)
   - Bulletproof #admin-lock-btn + Ctrl+Shift+A (Role-Based Access Control)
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
  const LANGS = ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"];
  const RTL_LANGS = new Set(["ar", "ur", "fa", "ps"]);
  function isRtlCode(l) { return RTL_LANGS.has(l); }
  (function augmentAfghanCoreI18n() {
    window.NKS_I18N = window.NKS_I18N || {};
    window.NKS_I18N.fa = { ...(window.NKS_I18N.ar || {}), ...{"dir": "rtl", "langName": "دری", "brandName": "مرکز فرهنگی نور", "brandSub": "Strandgata 19 • هارستاد", "navHome": "صفحه اصلی", "navNews": "اخبار و فعالیت‌ها", "navPages": "صفحات و خدمات", "navMember": "عضویت (BankID)", "navContact": "تماس و کمک", "btnDonate": "حمایت از ما", "ddQuranSchool": "مکتب قرآن کریم", "ddMosque": "مسجد ما و قبله", "ddGallery": "گالری عکس و ویدیو", "ddBoard": "هیئت مدیره", "ddAbout": "درباره مرکز", "ddBylaws": "اساسنامه", "fxLabel": "ارز (NOK)", "prayerTitle": "اوقات نماز – هارستاد", "clockTz": "هارستاد", "tempLabel": "درجه حرارت", "sunriseLabel": "طلوع آفتاب", "sunsetLabel": "غروب آفتاب", "weatherLink": "آب‌وهوا (Yr.no)", "fajr": "فجر", "dhuhr": "ظهر", "asr": "عصر", "maghrib": "مغرب", "isha": "عشاء", "jumuah": "نماز جمعه", "nextLabel": "نماز بعدی", "monthlyPlanBtn": "جدول ماهانه (چاپ در یک صفحه)", "sourceTawkit": "منبع: Tawkit.net (هارستاد)", "tawkitLive": "توقیت زنده ↗", "wisdomTitle": "تذکر روز، آیه و اذکار", "wisdomNext": "تذکر بعدی ↻", "qiMember": "عضویت", "qiVipps": "حمایت (Vipps)", "qiBylaws": "اساسنامه", "qiMosque": "مسجد ما", "qiGallery": "گالری", "qiContact": "تماس و کمک", "pillarsTitle": "جامعه ما و برنامه‌های اساسی", "pillarsSub": "معرفی مرکز فرهنگی نور هارستاد، مدیریت شفاف و برنامه‌های تعلیمی و اجتماعی ما.", "pillar1Title": "درباره مرکز و مسجد ما", "pillar1Desc": "مکان امن عبادت، گفتگو و همبستگی اجتماعی در قلب هارستاد (Strandgata 19).", "pillar1Btn": "بیشتر بدانید", "pillar2Title": "هیئت مدیره و شفافیت", "pillar2Desc": "آشنایی با اعضای هیئت مدیره، وظایف، تجربیات و راه‌های ارتباط مستقیم.", "pillar2Btn": "مشاهده هیئت مدیره", "pillar3Title": "مکتب قرآن کریم", "pillar3Desc": "آموزش قرآن، زبان و ارزش‌های نیکو برای کودکان و نوجوانان همراه با بخش «قهرمان ماه».", "pillar3Btn": "ورود به مکتب قرآن", "newsTitle": "آخرین اخبار و فعالیت‌ها", "newsSub": "تازه‌ترین اطلاعیه‌ها، فعالیت‌ها و برنامه‌های مرکز در هارستاد.", "btnAllNews": "مشاهده تمام اخبار و آرشیف", "catAll": "همه", "catQuran": "مکتب قرآن", "readMore": "ادامه مطلب", "printArticle": "چاپ مطلب", "downloadPdf": "مشاهده / دانلود PDF", "footerOrgName": "مرکز فرهنگی نور هارستاد", "footerAddress": "Strandgata 19, 9405 Harstad («Apotekergården»)", "footerOrgNr": "شماره ثبت: 995 361 485", "footerEmail": "ایمیل: post@norkultursenter.no", "footerLegalHead": "امور حقوقی و شفافیت", "footerPrivacy": "سیاست حفظ حریم خصوصی (GDPR)", "footerSitemap": "نقشه سایت (Sitemap)", "footerBylaws": "اساسنامه رسمی", "footerBoard": "هیئت مدیره و تماس", "footerPrayerHead": "اوقات نماز و دسترسی", "footerJumuahInfo": "نماز جمعه: ساعت 12:30 • Strandgata 19، هارستاد", "footerCopy": "© 2026 مرکز فرهنگی نور هارستاد. تمامی حقوق محفوظ است.", "footerAdminHint": "پنل مدیریت", "quranModalTitle": "مکتب قرآن کریم", "knightTitle": "قهرمان ماه", "knightSubtitle": "تقدیر از تلاش، ادب و پیشرفت شاگردان عزیز مکتب قرآن.", "knightArchive": "آرشیف قهرمانان ماه‌های گذشته", "mosqueModalTitle": "مسجد ما", "qiblaTitle": "جهت قبله در هارستاد", "qiblaDesc": "جهت قبله در هارستاد ۱۴۶ درجه (جنوب‌شرق) از شمال جغرافیایی است.", "galleryModalTitle": "گالری عکس و ویدیو", "tabPhotos": "آلبوم عکس", "tabVideos": "گالری ویدیو", "galAll": "همه", "galEid": "عیدها", "galRamadan": "رمضان", "galQuran": "مکتب قرآن", "galWomen": "بخش خواهران", "galGeneral": "عمومی", "galSocial": "اجتماعی", "boardModalTitle": "هیئت مدیره", "boardIntro": "هیئت مدیره منتخب توسط مجمع عمومی مرکز فرهنگی نور هارستاد.", "boardContactLbl": "تماس:", "boardBioLbl": "تجربه و تحصیلات:", "bylawsModalTitle": "اساسنامه رسمی مرکز", "bylawsCatAll": "تمام فصول", "bylawsCatIdentity": "هویت و نام", "bylawsCatPurpose": "اهداف", "bylawsCatMembership": "عضویت", "bylawsCatRules": "مقررات", "bylawsCatAssembly": "مجمع عمومی", "bylawsCatBoard": "هیئت مدیره", "bylawsCatFinance": "امور مالی", "bylawsCatAmendments": "تعدیل و انحلال", "memberModalTitle": "عضویت (BankID)", "bankIdStepTitle": "ورود امن با BankID ناروی", "bankIdStepDesc": "برای ثبت عضویت جدید یا انصراف از عضویت، ابتدا هویت خود را با BankID تأیید نمایید.", "bankIdFnrLabel": "شماره ملی ناروی (۱۱ رقم Fødselsnummer)", "bankIdNameLabel": "نام و تخلص کامل", "btnBankIdLogin": "ورود با BankID", "btnBankIdLogout": "خروج از BankID", "bankIdProtocolNote": "احراز هویت امن مطابق معیار BankID Norge OIDC.", "memberActionChoose": "نوع درخواست خود را انتخاب کنید:", "tabRegisterMember": "ثبت عضویت جدید", "tabWithdrawMember": "درخواست انصراف از عضویت", "lblFirstName": "نام", "lblLastName": "تخلص / نام خانوادگی", "lblFnr": "شماره ملی (Fødselsnummer)", "lblPhone": "شماره تیلفون", "lblEmail": "ایمیل", "lblAddress": "آدرس مسکونی", "lblFamilySection": "افزودن فرزندان زیر ۱۸ سال (اعضای خانواده)", "lblAge18Rule": "مطابق قانون ناروی، افراد ۱۸ سال و بالاتر باید شخصاً با BankID خود ثبت‌نام کنند.", "btnAddChild": "+ افزودن فرزند زیر ۱۸ سال", "btnSubmitMember": "ثبت درخواست عضویت", "withdrawReasonLbl": "علت انصراف از عضویت", "btnSubmitWithdraw": "ثبت درخواست انصراف", "errFnrInvalid": "شماره ملی نامعتبر است (باید ۱۱ رقم معتبر باشد).", "errAge18": "این فرد ۱۸ سال یا بیشتر است و باید جداگانه با BankID خود ثبت‌نام کند.", "msgMemberSaved": "درخواست عضویت با موفقیت ثبت شد!", "msgWithdrawSaved": "درخواست انصراف با موفقیت ثبت شد.", "donateModalTitle": "حمایت از مرکز", "donateNote": "هر کمک شما از فعالیت‌های مسجد، مکتب قرآن و برنامه‌های اجتماعی هارستاد پشتیبانی می‌کند.", "donateVippsLbl": "شماره Vipps", "donateBankLbl": "شماره حساب بانکی", "btnCopy": "کاپی", "privacyModalTitle": "سیاست حفظ حریم خصوصی (GDPR)", "sitemapModalTitle": "نقشه سایت", "contactModalTitle": "تماس، کمک و پیشنهادها", "adminLoginTitle": "ورود به پنل مدیریت", "adminPanelTitle": "پنل مدیریت مرکز", "lblUsername": "نام کاربری", "lblPassword": "رمز عبور", "btnLogin": "ورود", "btnLogout": "خروج", "btnSave": "ذخیره", "btnEdit": "ویرایش", "btnDelete": "حذف", "btnPrint": "چاپ", "btnExport": "خروجی CSV", "btnImportExcel": "ورود از Excel", "searchMembersPh": "جستجو با نام، شماره ملی، تیلفون یا آدرس...", "allMembersBtn": "همه اعضا", "under15ReportBtn": "گزارش ثبت‌شده‌های زیر ۱۵ سال", "admTabNews": "اخبار", "admTabTicker": "نوار اخبار", "admTabDhikr": "اذکار", "admTabQuran": "مکتب قرآن", "admTabGallery": "گالری", "admTabMembers": "اعضا", "admTabSms": "پیامک گروهی", "admTabCommunity": "جامعه و بخش‌ها", "admTabSettings": "ثوابت", "wxClear": "آفتابی / صاف", "wxPartly": "نیمه‌ابری", "wxCloudy": "ابری", "wxFog": "مه‌آلود", "wxRain": "بارانی", "wxSleet": "برف و باران", "wxSnow": "برفی", "wxThunder": "رعدوبرق"} };
    window.NKS_I18N.ps = { ...(window.NKS_I18N.ar || {}), ...{"dir": "rtl", "langName": "پښتو", "brandName": "د نور کلتوري مرکز", "brandSub": "Strandgata 19 • هارسټاد", "navHome": "اصلي پاڼه", "navNews": "خبرونه او فعالیتونه", "navPages": "پاڼې او خدمات", "navMember": "غړیتوب (BankID)", "navContact": "اړیکه او مرسته", "btnDonate": "زموږ ملاتړ", "ddQuranSchool": "د قرآن کریم مدرسه", "ddMosque": "زموږ جومات او قبله", "ddGallery": "د عکسونو او ویډیو ګالري", "ddBoard": "اداري پلاوی", "ddAbout": "د مرکز په اړه", "ddBylaws": "اساسنامه", "fxLabel": "اسعار (NOK)", "prayerTitle": "د لمانځه وختونه – هارسټاد", "clockTz": "هارسټاد", "tempLabel": "تودوخه", "sunriseLabel": "لمر ختل", "sunsetLabel": "لمر لوېدل", "weatherLink": "هوا (Yr.no)", "fajr": "سحر", "dhuhr": "ماسپښین", "asr": "مازدیګر", "maghrib": "ماښام", "isha": "ماخستن", "jumuah": "د جمعې لمونځ", "nextLabel": "راتلونکی لمونځ", "monthlyPlanBtn": "میاشتنی مهالوېش (په یوه پاڼه کې چاپ)", "sourceTawkit": "سرچینه: Tawkit.net (هارسټاد)", "tawkitLive": "ژوندی توقیت ↗", "wisdomTitle": "ورځنی یادښت، آیت او اذکار", "wisdomNext": "بل یادښت ↻", "qiMember": "غړیتوب", "qiVipps": "ملاتړ (Vipps)", "qiBylaws": "اساسنامه", "qiMosque": "زموږ جومات", "qiGallery": "ګالري", "qiContact": "اړیکه او مرسته", "pillarsTitle": "زموږ ټولنه او بنسټیز فعالیتونه", "pillarsSub": "د هارسټاد د نور کلتوري مرکز، روڼ مدیریت او تعلیمي پروګرامونو پېژندنه.", "pillar1Title": "د مرکز او جومات په اړه", "pillar1Desc": "د هارسټاد په زړه (Strandgata 19) کې د عبادت، خبرو اترو او ټولنیز یووالي خوندي ځای.", "pillar1Btn": "نور ولولئ", "pillar2Title": "اداري پلاوی او روڼتیا", "pillar2Desc": "د اداري پلاوي له غړو، تجربو، دندو او مستقیمو اړیکو سره بلد شئ.", "pillar2Btn": "اداري پلاوی وګورئ", "pillar3Title": "د قرآن کریم مدرسه", "pillar3Desc": "د ماشومانو او ځوانانو لپاره د قرآن او اخلاقو زده‌کړه د «میاشتې اتل» برخې سره.", "pillar3Btn": "د قرآن مدرسې ته ورشئ", "newsTitle": "وروستي خبرونه او فعالیتونه", "newsSub": "په هارسټاد کې د مرکز تازه خبرتیاوې، غونډې او فعالیتونه.", "btnAllNews": "ټول خبرونه او آرشیف وګورئ", "catAll": "ټول", "catQuran": "د قرآن مدرسه", "readMore": "نور ولولئ", "printArticle": "مطلب چاپ کړئ", "downloadPdf": "PDF پرانیزئ / ډاونلوډ", "footerOrgName": "د هارسټاد نور کلتوري مرکز", "footerAddress": "Strandgata 19, 9405 Harstad («Apotekergården»)", "footerOrgNr": "د ثبت شمېره: 995 361 485", "footerEmail": "برېښنالیک: post@norkultursenter.no", "footerLegalHead": "قانوني چارې او روڼتیا", "footerPrivacy": "د محرمیت تګلاره (GDPR)", "footerSitemap": "د سایټ نقشه (Sitemap)", "footerBylaws": "رسمي اساسنامه", "footerBoard": "اداري پلاوی او اړیکه", "footerPrayerHead": "د لمانځه وختونه او لاسرسی", "footerJumuahInfo": "د جمعې لمونځ: 12:30 • Strandgata 19، هارسټاد", "footerCopy": "© 2026 د هارسټاد نور کلتوري مرکز. ټول حقونه خوندي دي.", "footerAdminHint": "اداري پنل", "quranModalTitle": "د قرآن کریم مدرسه", "knightTitle": "د میاشتې اتل", "knightSubtitle": "د قرآن مدرسې د ممتازو زده‌کوونکو د هڅې او ادب ستاینه.", "knightArchive": "د تېرو میاشتو د اتلانو آرشیف", "mosqueModalTitle": "زموږ جومات", "qiblaTitle": "په هارسټاد کې د قبلې لوری", "qiblaDesc": "په هارسټاد کې د قبلې لوری له جغرافیایي شمال څخه ۱۴۶ درجې (سویل ختیځ) دی.", "galleryModalTitle": "د عکسونو او ویډیو ګالري", "tabPhotos": "د عکسونو البوم", "tabVideos": "د ویډیو ګالري", "galAll": "ټول", "galEid": "اخترونه", "galRamadan": "رمضان", "galQuran": "د قرآن مدرسه", "galWomen": "د خویندو برخه", "galGeneral": "عمومي", "galSocial": "ټولنیز", "boardModalTitle": "اداري پلاوی", "boardIntro": "د هارسټاد نور کلتوري مرکز د عمومي غونډې لخوا ټاکل شوی اداري پلاوی.", "boardContactLbl": "اړیکه:", "boardBioLbl": "زده‌کړې او تجربه:", "bylawsModalTitle": "د مرکز رسمي اساسنامه", "bylawsCatAll": "ټول فصلونه", "bylawsCatIdentity": "نوم او هویت", "bylawsCatPurpose": "موخې", "bylawsCatMembership": "غړیتوب", "bylawsCatRules": "اصول", "bylawsCatAssembly": "عمومي غونډه", "bylawsCatBoard": "اداري پلاوی", "bylawsCatFinance": "مالي چارې", "bylawsCatAmendments": "تعدیل او انحلال", "memberModalTitle": "غړیتوب (BankID)", "bankIdStepTitle": "د ناروې BankID سره خوندي ننوتل", "bankIdStepDesc": "د نوي غړیتوب ثبتولو یا له غړیتوب څخه د وتلو لپاره لومړی خپل هویت د BankID له لارې تایید کړئ.", "bankIdFnrLabel": "د ناروې ملي شمېره (۱۱ عدده Fødselsnummer)", "bankIdNameLabel": "بشپړ نوم او تخلص", "btnBankIdLogin": "د BankID سره ننوځئ", "btnBankIdLogout": "له BankID ووځئ", "bankIdProtocolNote": "د BankID Norge OIDC معیار سره سم خوندي تصدیق.", "memberActionChoose": "خپله غوښتنه وټاکئ:", "tabRegisterMember": "نوی غړیتوب ثبتول", "tabWithdrawMember": "له غړیتوب څخه وتل", "lblFirstName": "نوم", "lblLastName": "تخلص / کورنی نوم", "lblFnr": "ملي شمېره (Fødselsnummer)", "lblPhone": "ټیلیفون شمېره", "lblEmail": "برېښنالیک", "lblAddress": "استوګنځی پته", "lblFamilySection": "د ۱۸ کلونو کم ماشومان ورزیات کړئ (د کورنۍ غړي)", "lblAge18Rule": "د ناروې قانون له مخې، ۱۸ کلن او تر هغه مشران باید په خپل BankID جلا نوم‌لیکنه وکړي.", "btnAddChild": "+ له ۱۸ کلونو کم ماشوم ورزیات کړئ", "btnSubmitMember": "د غړیتوب غوښتنه ثبت کړئ", "withdrawReasonLbl": "له غړیتوب څخه د وتلو لامل", "btnSubmitWithdraw": "د وتلو غوښتنه ثبت کړئ", "errFnrInvalid": "ملي شمېره سمه نه ده (باید ۱۱ کره عددونه وي).", "errAge18": "دا کس ۱۸ کلن یا مشر دی او باید په خپل BankID جلا نوم‌لیکنه وکړي.", "msgMemberSaved": "د غړیتوب غوښتنه په بریالیتوب سره ثبت شوه!", "msgWithdrawSaved": "د وتلو غوښتنه ثبت شوه.", "donateModalTitle": "د مرکز ملاتړ", "donateNote": "ستاسو هره مرسته په هارسټاد کې د جومات، قرآن مدرسې او ټولنیزو فعالیتونو ملاتړ کوي.", "donateVippsLbl": "د Vipps شمېره", "donateBankLbl": "بانکي حساب شمېره", "btnCopy": "کاپي", "privacyModalTitle": "د محرمیت تګلاره (GDPR)", "sitemapModalTitle": "د سایټ نقشه", "contactModalTitle": "اړیکه، مرسته او وړاندیزونه", "adminLoginTitle": "اداري پنل ته ننوتل", "adminPanelTitle": "د کنټرول پنل", "lblUsername": "کارن نوم", "lblPassword": "پټنوم", "btnLogin": "ننوځئ", "btnLogout": "ووځئ", "btnSave": "ثبت کړئ", "btnEdit": "سمون", "btnDelete": "حذف", "btnPrint": "چاپ", "btnExport": "CSV صادرول", "btnImportExcel": "له Excel واردول", "searchMembersPh": "د نوم، ملي شمېرې، ټیلیفون یا پتې له مخې لټون...", "allMembersBtn": "ټول غړي", "under15ReportBtn": "له ۱۵ کلنۍ مخکې ثبت شوو راپور", "admTabNews": "خبرونه", "admTabTicker": "خبري پټۍ", "admTabDhikr": "اذکار", "admTabQuran": "د قرآن مدرسه", "admTabGallery": "ګالري", "admTabMembers": "غړي", "admTabSms": "ډله‌ییز SMS", "admTabCommunity": "ټولنه او برخې", "admTabSettings": "ثوابت", "wxClear": "لمریز / صاف", "wxPartly": "نیمه ورېځ", "wxCloudy": "ورېځ", "wxFog": "لړه / غبار", "wxRain": "باراني", "wxSleet": "واوره او باران", "wxSnow": "واورین", "wxThunder": "تندر او برېښنا"} };
    window.NKS_PRIVACY_HTML = window.NKS_PRIVACY_HTML || {};
    window.NKS_PRIVACY_HTML.fa = "<div dir=\"rtl\" style=\"line-height:1.85;font-size:0.93rem;\">\n<p><strong>مرکز فرهنگی نور هارستاد</strong> (شماره ثبت: 995 361 485) به حفظ حریم خصوصی اعضا و بازدیدکنندگان مطابق قانون حمایت از داده‌های شخصی ناروی و مقررات <strong>GDPR</strong> متعهد است.</p>\n<ul style=\"padding-inline-start:20px;\">\n  <li><strong>داده‌های عضویت:</strong> نام، شماره ملی (Fødselsnummer)، آدرس و شماره تماس صرفاً برای ثبت رسمی عضویت جامعه دینی نزد مقامات ناروی (Statsforvalteren) و ارتباط با اعضا استفاده می‌شود و هرگز با اشخاص ثالث غیرمجاز شریک نمی‌گردد.</li>\n  <li><strong>حقوق شما:</strong> هر عضو در هر زمان حق دسترسی، اصلاح یا حذف اطلاعات و انصراف از عضویت را دارد.</li>\n  <li><strong>تماس در امور حریم خصوصی:</strong> <code>post@norkultursenter.no</code></li>\n</ul></div>";
    window.NKS_PRIVACY_HTML.ps = "<div dir=\"rtl\" style=\"line-height:1.85;font-size:0.93rem;\">\n<p><strong>د هارسټاد نور کلتوري مرکز</strong> (د ثبت شمېره: 995 361 485) د ناروې د شخصي معلوماتو د ساتنې قانون او <strong>GDPR</strong> سره سم د غړو او لیدونکو د محرمیت ساتنې ته ژمن دی.</p>\n<ul style=\"padding-inline-start:20px;\">\n  <li><strong>د غړیتوب معلومات:</strong> نوم، ملي شمېره (Fødselsnummer)، پته او ټیلیفون یوازې د مذهبي ټولنې د رسمي ثبت (Statsforvalteren) او له غړو سره د اړیکې لپاره کارول کېږي او هیڅکله له غیرمجاز درېیم لوري سره نه شریکېږي.</li>\n  <li><strong>ستاسو حقوق:</strong> هر غړی په هر وخت کې خپلو معلوماتو ته د لاسرسي، سمون، حذف او له غړیتوب څخه د وتلو حق لري.</li>\n  <li><strong>د محرمیت اړیکه:</strong> <code>post@norkultursenter.no</code></li>\n</ul></div>";
  })();

  (function augmentExtraWisdom30() {
    const extra = [{"arabic": "« وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ »", "season": {"nb": "Tillit til Allah", "en": "Trust in Allah", "ar": "التوكل واليقين", "so": "Tala-saarashada Alle", "tr": "Tevekkül ve Güven", "ku": "Piştgiriya bi Xwedê", "ur": "توکل اور یقین", "fa": "توکل و یقین", "ps": "پر الله توکل"}, "text": {"nb": "Gjør din beste innsats i arbeid, studier og familie, og overlat resultatet med ro i hjertet til Allah.", "en": "Give your sincere effort in work, studies, and family, then entrust the outcome to Allah with a calm heart.", "ar": "ابذل أسبابك بإخلاص في عملك ودراستك وأسرتك، ثم فوّض النتائج إلى الله بقلب مطمئن لا يقلق.", "so": "Dadaal si daacad ah shaqadaada iyo waxbarashadaada, natiijadana u tala-saaro Alle adigoo qalbigu deggen yahay.", "tr": "İşinde, eğitiminde ve ailende elinden geleni yap; sonucu huzurlu bir kalple Allah'a emanet et.", "ku": "Di kar, xwendin û malbata xwe de hewla xwe ya herî baş bide û encamê bi dilrehetî bispêre Xwedê.", "ur": "اپنے کام، تعلیم اور خاندان میں خلوص سے محنت کریں اور نتیجہ مطمئن دل کے ساتھ اللہ کے سپرد کر دیں۔", "fa": "در کار، تحصیل و خانواده با اخلاص تلاش کن و نتیجه را با دل آرام به خداوند بسپار.", "ps": "په کار، زده‌کړه او کورنۍ کې په اخلاص هڅه وکړه او پایله په آرام زړه الله ته وسپاره."}, "ref": {"nb": "Surah At-Talaq – vers 3", "en": "Surah At-Talaq – Verse 3", "ar": "سورة الطلاق – الآية 3", "so": "Suuradda At-Talaaq – Aayadda 3", "tr": "Talâk Suresi – 3. Ayet", "ku": "Sûreya Telaq – Ayeta 3", "ur": "سورۃ الطلاق – آیت 3", "fa": "سوره طلاق – آیه ۳", "ps": "سورت الطلاق – ۳ آیت"}}, {"arabic": "« أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ »", "season": {"nb": "Indre ro", "en": "Peace of Heart", "ar": "طمأنينة القلب", "so": "Xasilloonida Qalbiga", "tr": "Kalbin Huzuru", "ku": "Aramiya Dilî", "ur": "دل کا اطمینان", "fa": "آرامش دل", "ps": "د زړه ډاډمنتیا"}, "text": {"nb": "I en travel hverdag eller lange vinterdager i nord finner hjertet ekte hvile gjennom bønn, rolig dhikr og kontakt med Allah.", "en": "Amid busy routines or long northern winters, the heart finds true serenity in prayer, quiet dhikr, and remembering Allah.", "ar": "وسط ضغوط الحياة وأيام الشتاء الطويلة، يجد القلب سكينته الحقيقية في الصلاة والذكر الهادئ والصلة بالله.", "so": "Xilliyada mashquulka ama jiilaalka dheer ee waqooyiga, qalbigu wuxuu xasillooni dhab ah ka helaa xuska Alle.", "tr": "Yoğun hayatın ve uzun kuzey kışlarının ortasında kalp gerçek huzuru namazda ve sakin zikirde bulur.", "ku": "Di nav mijûliya rojane û zivistanên dirêj ên bakur de, dil aramiya rastîn di zikrê Xwedê de dibîne.", "ur": "مصروف زندگی اور شمال کی طویل سردیوں میں دل کو حقیقی سکون نماز اور ذکرِ الٰہی سے ملتا ہے۔", "fa": "در میان مشغله‌های روزمره و زمستان‌های طولانی شمال، دل آرامش حقیقی خود را در یاد خدا می‌یابد.", "ps": "د ورځنیو بوختیاوو او د شمال د اوږدو ژمیو په منځ کې زړه ریښتینی سکون د الله په یاد کې مومي."}, "ref": {"nb": "Surah Ar-Ra'd – vers 28", "en": "Surah Ar-Ra'd – Verse 28", "ar": "سورة الرعد – الآية 28", "so": "Suuradda Ar-Racd – Aayadda 28", "tr": "Ra'd Suresi – 28. Ayet", "ku": "Sûreya Re'd – Ayeta 28", "ur": "سورۃ الرعد – آیت 28", "fa": "سوره رعد – آیه ۲۸", "ps": "سورت الرعد – ۲۸ آیت"}}, {"arabic": "« فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا »", "season": {"nb": "Håp i motgang", "en": "Hope in Hardship", "ar": "الفرج والتفاؤل", "so": "Rajo Xilliga Adag", "tr": "Zorlukta Umut", "ku": "Hêvî di Tengasiyê de", "ur": "مشکل کے ساتھ آسانی", "fa": "امید در سختی", "ps": "په سختۍ کې امید"}, "text": {"nb": "Ingen vanskelighet varer evig; sammen med enhver prøvelse følger lettelse, vekst og nye muligheter fra Allah.", "en": "No hardship lasts forever; alongside every trial comes ease, growth, and new doors opened by Allah.", "ar": "لا يدوم ضيق ولا تستمر شدة؛ فمع كل عسر يسران وفرج قريب وحكمة يفتح الله بها أبواب الخير.", "so": "Dhib kastaa ma waarayo; culays kasta waxaa la socda fudayd iyo albaabbo khayr ah oo Alle furo.", "tr": "Hiçbir zorluk kalıcı değildir; her sıkıntının yanında Allah'ın açtığı kolaylık ve yeni kapılar vardır.", "ku": "Tu tengasiyek herdemî nîne; bi her zehmetiyê re hêsanî û deriyên nû yên xêrê hene.", "ur": "کوئی مشکل ہمیشہ نہیں رہتی؛ ہر تنگی کے ساتھ اللہ کی طرف سے آسانی اور نئے دروازے کھلتے ہیں۔", "fa": "هیچ سختی همیشگی نیست؛ همراه هر دشواری، آسانی و گشایش الهی در راه است.", "ps": "هیڅ سختي تلپاتې نه ده؛ له هرې ستونزې سره د الله له لوري آسانتیا او نوي فرصتونه مل دي."}, "ref": {"nb": "Surah Ash-Sharh – vers 5–6", "en": "Surah Ash-Sharh – Verses 5–6", "ar": "سورة الشرح – الآيتان 5–6", "so": "Suuradda Ash-Sharx – Aayadaha 5–6", "tr": "İnşirah Suresi – 5–6. Ayetler", "ku": "Sûreya Şerh – Ayetên 5–6", "ur": "سورۃ الشرح – آیات 5–6", "fa": "سوره شرح – آیات ۵–۶", "ps": "سورت الشرح – ۵–۶ آیتونه"}}, {"arabic": "« لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ »", "season": {"nb": "Takknemlighet", "en": "Gratitude", "ar": "شكر النعم", "so": "Mahadnaqa", "tr": "Şükür ve Bereket", "ku": "Spasdarî", "ur": "شکر گزاری", "fa": "شکرگزاری", "ps": "د نعمتونو شکر"}, "text": {"nb": "Start dagen med å takke for helse, trygghet, familie og daglig brød – takknemlighet bevarer og øker velsignelsen.", "en": "Begin each day grateful for health, safety, family, and sustenance—gratitude preserves and multiplies blessings.", "ar": "ابدأ يومك بحمد الله على نعمة الصحة والأمن والأسرة والرزق؛ فالشكر قيدٌ للنعم الموجودة ومفتاحٌ للزيادة والبركة.", "so": "Ku bilow maalintaada mahadnaqa caafimaadka, nabadda iyo qoyska – mahadnaqu wuxuu kordhiyaa barakada.", "tr": "Güne sağlık, huzur, aile ve rızık için şükrederek başla; şükür nimeti korur ve bereketi artırır.", "ku": "Roja xwe bi spasdariya tenduristî, ewlehî û malbatê dest pê bike; spasdarî bereketê zêde dike.", "ur": "دن کا آغاز صحت، امن اور خاندان کی نعمتوں پر شکر سے کریں؛ شکر نعمتوں میں برکت اور اضافہ لاتا ہے۔", "fa": "روزت را با شکر نعمت سلامتی، امنیت و خانواده آغاز کن؛ شکرگزاری برکت را پایدار و افزون می‌سازد.", "ps": "ورځ د روغتیا، امن او کورنۍ پر نعمتونو په شکر پیل کړه؛ شکر نعمتونه ساتي او برکت زیاتوي."}, "ref": {"nb": "Surah Ibrahim – vers 7", "en": "Surah Ibrahim – Verse 7", "ar": "سورة إبراهيم – الآية 7", "so": "Suuradda Ibraahiim – Aayadda 7", "tr": "İbrahim Suresi – 7. Ayet", "ku": "Sûreya Îbrahîm – Ayeta 7", "ur": "سورۃ ابراہیم – آیت 7", "fa": "سوره ابراهیم – آیه ۷", "ps": "سورت ابراهیم – ۷ آیت"}}, {"arabic": "« وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا »", "season": {"nb": "Ære foreldre", "en": "Honoring Parents", "ar": "برّ الوالدين", "so": "Baarrinimada Waalidka", "tr": "Anne-Babaya İyilik", "ku": "Rêzgirtina Dê û Bavan", "ur": "والدین سے حسنِ سلوک", "fa": "نیکی به پدر و مادر", "ps": "له مور او پلار سره نېکي"}, "text": {"nb": "Ring foreldrene dine, lytt med kjærlighet og be for dem – godhet mot mor og far er en av de største dørene til velsignelse.", "en": "Call your parents, listen with warmth, and pray for them—kindness to parents is one of the greatest doors to blessing.", "ar": "اتصل بوالديك، وأحسن الإصغاء إليهما، وأكثر من الدعاء لهما في حياتهما وبعد مماتهما؛ فبرّهما أعظم أبواب التوفيق والرضا.", "so": "La hadal waalidkaa, u naxariiso una ducee – baarrinimada waalidku waa albaabka ugu weyn ee barakada.", "tr": "Anne ve babanı ara, gönüllerini al ve onlar için dua et; anne-babaya iyilik en büyük bereket kapısıdır.", "ku": "Bi dê û bavê xwe re têkilî dayne, bi dilovanî guhdar bike û ji bo wan dua bike.", "ur": "اپنے والدین سے محبت سے بات کریں، ان کی خدمت کریں اور دعا کریں؛ والدین کا احترام کامیابی اور برکت کی کنجی ہے۔", "fa": "با پدر و مادرت به مهربانی سخن بگو، جویای حالشان باش و برایشان دعا کن؛ نیکی به والدین بزرگ‌ترین درِ برکت است.", "ps": "له مور او پلار سره په مهربانۍ خبرې وکړه، پوښتنه یې کوه او دعا ورته کوه؛ د والدینو خدمت د برکت لویه دروازه ده."}, "ref": {"nb": "Surah Al-Isra – vers 23", "en": "Surah Al-Isra – Verse 23", "ar": "سورة الإسراء – الآية 23", "so": "Suuradda Al-Israa – Aayadda 23", "tr": "İsrâ Suresi – 23. Ayet", "ku": "Sûreya Îsra – Ayeta 23", "ur": "سورۃ الاسراء – آیت 23", "fa": "سوره اسراء – آیه ۲۳", "ps": "سورت الاسراء – ۲۳ آیت"}}, {"arabic": "« وَقُولُوا لِلنَّاسِ حُسْنًا »", "season": {"nb": "Gode ord", "en": "Kind Speech", "ar": "الكلمة الطيبة", "so": "Hadalka Wanaagsan", "tr": "Güzel Söz", "ku": "Gotina Baş", "ur": "اچھی بات کہنا", "fa": "سخن نیکو", "ps": "ښه خبره"}, "text": {"nb": "Et vennlig ord til familie, kolleger og naboer bygger tillit, heler hjerter og gir belønning som en veldedighet.", "en": "A gentle word to family, colleagues, and neighbors builds trust, heals hearts, and counts as charity.", "ar": "الكلمة الطيبة لأهلك وزملائك وجيرانك تبني الثقة وتُصلح القلوب وتُكتب لك صدقةً جارية الأثر.", "so": "Erayga wanaagsan ee qoyska, saaxiibbada iyo derisku wuxuu dhisaa kalsooni wuxuuna u dhigmaa sadaqo.", "tr": "Aileye, iş arkadaşlarına ve komşulara söylenen güzel bir söz güven inşa eder ve sadaka sevabı kazandırır.", "ku": "Gotineke xweş ji bo malbat, heval û cîranan baweriyê ava dike û wek sedeqeyê tê nivîsandin.", "ur": "اہلِ خانہ، ساتھیوں اور پڑوسیوں سے میٹھے بول بولنا اعتماد بڑھاتا ہے اور صدقہ کا ثواب رکھتا ہے۔", "fa": "سخن نیکو با خانواده، همکاران و همسایگان اعتماد می‌سازد، دل‌ها را آرام می‌کند و پاداش صدقه دارد.", "ps": "له کورنۍ، همکارانو او ګاونډیانو سره نرمه او ښه خبره باور جوړوي او د صدقې ثواب لري."}, "ref": {"nb": "Surah Al-Baqarah – vers 83", "en": "Surah Al-Baqarah – Verse 83", "ar": "سورة البقرة – الآية 83", "so": "Suuradda Al-Baqarah – Aayadda 83", "tr": "Bakara Suresi – 83. Ayet", "ku": "Sûreya Beqere – Ayeta 83", "ur": "سورۃ البقرہ – آیت 83", "fa": "سوره بقره – آیه ۸۳", "ps": "سورت البقره – ۸۳ آیت"}}, {"arabic": "« مَا مِنْ شَيْءٍ أَثْقَلُ فِي الْمِيزَانِ مِنْ حُسْنِ الْخُلُقِ »", "season": {"nb": "God karakter", "en": "Good Character", "ar": "حسن الخلق", "so": "Dhaqanka Wanaagsan", "tr": "Güzel Ahlak", "ku": "Exlaqê Baş", "ur": "حسنِ اخلاق", "fa": "خوش‌اخلاقی", "ps": "غوره اخلاق"}, "text": {"nb": "Vår vakreste presentasjon av islam i hverdagen er ærlighet, høflighet, punktlighet og respekt i møte med alle mennesker.", "en": "Our finest representation of Islam in daily life is honesty, courtesy, punctuality, and respect toward everyone.", "ar": "أجمل صورة نُقدّم بها ديننا في المجتمع هي الصدق والأمانة واللطف والالتزام بالمواعيد وحسن المعاملة مع الجميع.", "so": "Muuqaalka ugu quruxda badan ee Islaamka waa daacadnimo, ixtiraam iyo la-dhaqanka wanaagsan ee dadka oo dhan.", "tr": "Günlük hayatta İslam'ın en güzel temsili dürüstlük, nezaket, dakiklik ve herkese saygı göstermektir.", "ku": "Xweşiktirîn nîşandana Îslamê di jiyana rojane de rastgoî, rêzgirtin û exlaqê baş e.", "ur": "روزمرہ زندگی میں اسلام کی سب سے خوبصورت نمائندگی سچائی، شائستگی، وقت کی پابندی اور سب کے احترام میں ہے۔", "fa": "زیباترین معرفی اسلام در زندگی روزمره، صداقت، ادب، وقت‌شناسی و خوش‌رفتاری با همه انسان‌هاست.", "ps": "په ورځني ژوند کې د اسلام تر ټولو ښکلې بڼه ریښتینولي، ادب، وخت‌پالنه او له ټولو سره ښه چلند دی."}, "ref": {"nb": "Sunan Abi Dawud & At-Tirmidhi", "en": "Sunan Abi Dawud & At-Tirmidhi", "ar": "رواه أبو داود والترمذي", "so": "Sunan Abii Daa'uud & At-Tirmidi", "tr": "Ebû Dâvûd & Tirmizî", "ku": "Ebû Dawûd û Tirmizî", "ur": "سنن ابی داؤد و ترمذی", "fa": "سنن ابوداوود و ترمذی", "ps": "سنن ابي داود او ترمذي"}}, {"arabic": "« تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ »", "season": {"nb": "Smil & varme", "en": "A Warm Smile", "ar": "البشاشة والابتسامة", "so": "Dhoolla-caddaynta", "tr": "Tebessüm Sadakadır", "ku": "Kenîn Sedeqe ye", "ur": "مسکراہٹ صدقہ ہے", "fa": "لبخند صدقه است", "ps": "موسکا صدقه ده"}, "text": {"nb": "Et oppriktig smil koster ingenting, men sprer varme i hjemmet, i moskeen og på arbeidsplassen.", "en": "A sincere smile costs nothing, yet spreads warmth at home, in the mosque, and at work.", "ar": "الابتسامة الصادقة لا تكلّف شيئاً، لكنها تنشر المودة والدفء في بيتك وفي المسجد وفي مكان عملك.", "so": "Dhoolla-caddaynta daacadda ahi waxba kuma kacdo, laakiin waxay faafisaa diirimaad iyo jacayl.", "tr": "Samimi bir tebessüm hiçbir şeye mal olmaz ama evde, camide ve iş yerinde sıcaklık yayar.", "ku": "Kenîneke ji dil tu lêçûnekê naxwaze, lê germahî û hezkirinê belav dike.", "ur": "سچی مسکراہٹ پر کوئی خرچ نہیں آتا، مگر یہ گھر، مسجد اور کام کی جگہ پر محبت اور گرمجوشی پھیلاتی ہے۔", "fa": "لبخند صمیمانه هیچ هزینه‌ای ندارد، اما در خانه، مسجد و محل کار مهربانی و گرما می‌بخشد.", "ps": "ریښتینې موسکا هیڅ لګښت نه لري، خو په کور، جومات او کار ځای کې مینه او صمیمیت خپروي."}, "ref": {"nb": "Sunan At-Tirmidhi", "en": "Sunan At-Tirmidhi", "ar": "رواه الترمذي", "so": "Sunan At-Tirmidi", "tr": "Tirmizî", "ku": "Tirmizî", "ur": "سنن الترمذی", "fa": "سنن ترمذی", "ps": "سنن ترمذي"}}, {"arabic": "« وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ »", "season": {"nb": "Tilgivelse & ro", "en": "Self-Control & Forgiveness", "ar": "كظم الغيظ والعفو", "so": "Dulqaadka & Cafiska", "tr": "Öfkeyi Yutmak ve Affetmek", "ku": "Sebir û Efûkirin", "ur": "غصہ پینا اور معاف کرنا", "fa": "فروبردن خشم و بخشش", "ps": "د غوسې زغمل او بښنه"}, "text": {"nb": "Ekte styrke er å bevare roen når man blir sint og velge tilgivelse fremfor bitterhet.", "en": "True strength lies in staying calm when provoked and choosing forgiveness over resentment.", "ar": "القوة الحقيقية ليست في سرعة الغضب، بل في ضبط النفس عند الانفعال واختيار العفو وسلامة الصدر.", "so": "Awoodda dhabta ahi waa inaad is-dejiso marka aad xanaaqdo oo aad doorato cafis.", "tr": "Gerçek güç öfkelendiğinde sakin kalabilmek ve kırgınlık yerine affetmeyi seçebilmektir.", "ku": "Hêza rastîn ew e ku dema hêrs dibî aram bimînî û efûkirinê hilbijêrî.", "ur": "اصل طاقت غصے کے وقت خود پر قابو پانا اور کینے کے بجائے معاف کرنے کا راستہ اختیار کرنا ہے۔", "fa": "قدرت واقعی در حفظ آرامش هنگام خشم و انتخاب بخشش به جای کینه است.", "ps": "ریښتینی ځواک د غوسې پر مهال ځان کنټرولول او د کینې پر ځای بښنه غوره کول دي."}, "ref": {"nb": "Surah Ali 'Imran – vers 134", "en": "Surah Ali 'Imran – Verse 134", "ar": "سورة آل عمران – الآية 134", "so": "Suuradda Aala Cimraan – Aayadda 134", "tr": "Âl-i İmrân Suresi – 134. Ayet", "ku": "Sûreya Alî Îmran – Ayeta 134", "ur": "سورۃ آلِ عمران – آیت 134", "fa": "سوره آل عمران – آیه ۱۳۴", "ps": "سورت آل عمران – ۱۳۴ آیت"}}, {"arabic": "« وَقُل رَّبِّ زِدْنِي عِلْمًا »", "season": {"nb": "Kunnskap & læring", "en": "Seeking Knowledge", "ar": "طلب العلم", "so": "Barashada Cilmiga", "tr": "İlim ve Öğrenme", "ku": "Zanîn û Fêrbûn", "ur": "علم کی طلب", "fa": "طلب علم", "ps": "د علم زده‌کړه"}, "text": {"nb": "Oppmuntre barna til leseglede og nysgjerrighet, og lær selv noe nyttig hver uke – kunnskap løfter individ og samfunn.", "en": "Encourage children to love learning, and learn something beneficial yourself each week—knowledge uplifts individuals and society.", "ar": "شجّع أبناءك على حب القراءة والتعلّم، واحرص أنت أيضاً على تعلّم مهارة أو علم نافع كل أسبوع؛ فالعلم يرفع الفرد والمجتمع.", "so": "Ku dhiirrigeli carruurta jacaylka waxbarashada, adiguna baro wax faa'iido leh usbuuc kasta.", "tr": "Çocuklara okuma ve öğrenme sevgisi aşıla; sen de her hafta faydalı bir bilgi öğren. İlim toplumu yüceltir.", "ku": "Zarokan ji bo hezkirina xwendinê teşwîq bike û her hefte tiştekî bikêr fêr bibe.", "ur": "بچوں میں مطالعے اور علم کا شوق پیدا کریں اور خود بھی ہر ہفتے کچھ نیا سیکھیں؛ علم فرد اور معاشرے کو بلند کرتا ہے۔", "fa": "فرزندان را به مطالعه و یادگیری تشویق کن و خود نیز هر هفته چیز مفیدی بیاموز؛ علم انسان و جامعه را اعتلا می‌بخشد.", "ps": "ماشومان مطالعې او زده‌کړې ته وهڅوه او خپله هم هره اونۍ یو ګټور شی زده کړه؛ علم فرد او ټولنه لوړوي."}, "ref": {"nb": "Surah Taha – vers 114", "en": "Surah Taha – Verse 114", "ar": "سورة طه – الآية 114", "so": "Suuradda Daaha – Aayadda 114", "tr": "Tâhâ Suresi – 114. Ayet", "ku": "Sûreya Taha – Ayeta 114", "ur": "سورۃ طٰہٰ – آیت 114", "fa": "سوره طه – آیه ۱۱۴", "ps": "سورت طه – ۱۱۴ آیت"}}, {"arabic": "« إِنَّ اللَّهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ »", "season": {"nb": "Kvalitet & yrkesstolthet", "en": "Excellence in Work", "ar": "إتقان العمل", "so": "Hufnaanta Shaqada", "tr": "İşi Güzel Yapmak", "ku": "Başkirina Karî", "ur": "کام میں مہارت اور خلوص", "fa": "اتقان و کیفیت در کار", "ps": "په کار کې مهارت"}, "text": {"nb": "Utfør både jobb, skolearbeid og frivillig innsats med nøyaktighet og integritet – kvalitet i arbeidet er en form for tilbedelse.", "en": "Carry out work, studies, and volunteering with precision and integrity—striving for excellence is an act of worship.", "ar": "أدِّ عملك الوظيفي ودراستك وعملك التطوعي بدقة وإخلاص وأمانة؛ فإتقان العمل عبادة ورسالة حضارية.", "so": "Shaqadaada, waxbarashadaada iyo mutadawacnimadaada u qabo si hufan oo daacad ah.", "tr": "İşini, derslerini ve gönüllü çalışmalarını titizlik ve dürüstlükle yap; işi en güzel şekilde yapmak ibadettir.", "ku": "Karê xwe, xwendin û xebata dilxwaz bi dilsozî û kalîte pêk bîne; başkirina karî îbadet e.", "ur": "اپنی ملازمت، پڑھائی اور رضاکارانہ خدمت پوری دیانت اور مہارت سے انجام دیں؛ کام میں عمدگی عبادت ہے۔", "fa": "کار، تحصیل و فعالیت داوطلبانه‌ات را با دقت، امانت‌داری و کیفیت بالا انجام ده؛ اتقان در کار عبادت است.", "ps": "خپله دنده، زده‌کړه او رضاکارانه کار په پوره دقت او امانتدارۍ ترسره کړه؛ په کار کې ښه والی عبادت دی."}, "ref": {"nb": "Hadith – Al-Bayhaqi / At-Tabarani", "en": "Hadith – Al-Bayhaqi / At-Tabarani", "ar": "رواه البيهقي والطبراني", "so": "Xadiis – Al-Bayhaqi / At-Tabaraani", "tr": "Beyhakî / Taberânî", "ku": "Beyheqî / Teberanî", "ur": "رواہ البیہقی والطبرانی", "fa": "روایت بیهقی و طبرانی", "ps": "بیهقي او طبراني"}}, {"arabic": "« يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ »", "season": {"nb": "Ærlighet & tillit", "en": "Honesty & Integrity", "ar": "الصدق والأمانة", "so": "Runta & Daacadnimada", "tr": "Doğruluk ve Dürüstlük", "ku": "Rastgoî û Bawerî", "ur": "سچائی اور دیانتداری", "fa": "صداقت و راستی", "ps": "ریښتینولي او امانت"}, "text": {"nb": "Hold løfter, snakk sant i smått og stort, og omgi deg med ærlige og rettskafne venner.", "en": "Keep your promises, speak truthfully in small and great matters, and keep company with honest people.", "ar": "الزم الصدق في حديثك ووعودك ومعاملاتك المالية واليومية، واختر لنفسك ولأبنائك صحبة الصادقين.", "so": "Ilaali ballamaha, runta ku hadal arrimaha yar iyo kuwa waaweyn, lana saaxiib dadka daacadda ah.", "tr": "Sözünü tut, küçük büyük her meselede doğru ol ve dürüst insanlarla dostluk kur.", "ku": "Sozên xwe biparêze, di her karî de rastgo be û hevaltiya mirovên rast bike.", "ur": "وعدہ پورا کریں، چھوٹے بڑے ہر معاملے میں سچ بولیں اور سچے لوگوں کی صحبت اختیار کریں۔", "fa": "به عهدت وفا کن، در امور کوچک و بزرگ راستگو باش و با انسان‌های صادق همنشین شو.", "ps": "په ژمنه وفا وکړه، په کوچنیو او لویو چارو کې رښتیا وایه او له رښتینو خلکو سره ملګرتیا کوه."}, "ref": {"nb": "Surah At-Tawbah – vers 119", "en": "Surah At-Tawbah – Verse 119", "ar": "سورة التوبة – الآية 119", "so": "Suuradda At-Tawbah – Aayadda 119", "tr": "Tevbe Suresi – 119. Ayet", "ku": "Sûreya Tewbe – Ayeta 119", "ur": "سورۃ التوبہ – آیت 119", "fa": "سوره توبه – آیه ۱۱۹", "ps": "سورت التوبه – ۱۱۹ آیت"}}, {"arabic": "« مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ وَيُنْسَأَ لَهُ فِي أَثَرِهِ فَلْيَصِلْ رَحِمَهُ »", "season": {"nb": "Familiebånd", "en": "Ties of Kinship", "ar": "صلة الرحم", "so": "Xiriirinta Qaraabada", "tr": "Sıla-i Rahim", "ku": "Têkiliyên Xizman", "ur": "صلہ رحمی", "fa": "صله رحم", "ps": "خپلوي پالل"}, "text": {"nb": "Selv om familien bor langt unna, gir en kort telefonsamtale eller hilsen til slektninger stor velsignelse i liv og hjem.", "en": "Even when family lives far away, a brief call or message to relatives brings immense blessing to your life and home.", "ar": "حتى مع بُعد المسافات والغربة، فإن مكالمة قصيرة أو رسالة دافئة لأهلك وأرحامك سببٌ لبسط الرزق والبركة في العمر.", "so": "Xitaa haddii qaraabadu fog tahay, wicitaan gaaban ama salaan diirran waxay keentaa barako weyn.", "tr": "Ailen uzakta olsa bile akrabalarına yapacağın kısa bir telefon veya mesaj ömrüne ve rızkına bereket katar.", "ku": "Her çiqas xizmên te dûr bin jî, peywendiyeke kurt an silavek bereketa mezin tîne.", "ur": "رشتہ دار دور بھی ہوں تو ایک مختصر فون کال یا پیغام زندگی اور رزق میں بڑی برکت کا سبب بنتا ہے۔", "fa": "حتی اگر بستگانت دور هستند، یک تماس کوتاه یا پیام محبت‌آمیز سبب برکت فراوان در عمر و روزی می‌شود.", "ps": "که څه هم خپلوان لرې وي، یوه لنډه ټیلیفوني اړیکه یا سلام په عمر او روزۍ کې لوی برکت راولي."}, "ref": {"nb": "Sahih al-Bukhari & Muslim", "en": "Sahih al-Bukhari & Muslim", "ar": "متفق عليه (البخاري ومسلم)", "so": "Saxiixul Bukhaari & Muslim", "tr": "Buhârî & Müslim", "ku": "Buxarî û Muslim", "ur": "صحیح بخاری و مسلم", "fa": "صحیح بخاری و مسلم", "ps": "صحیح بخاري او مسلم"}}, {"arabic": "« مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُحْسِنْ إِلَى جَارِهِ »", "season": {"nb": "Godt naboskap", "en": "Good Neighborliness", "ar": "الإحسان إلى الجار", "so": "Deris-wanaagga", "tr": "Komşu Hakkı", "ku": "Cîrantiya Baş", "ur": "پڑوسیوں سے حسنِ سلوک", "fa": "نیکی به همسایه", "ps": "له ګاونډي سره ښه چلند"}, "text": {"nb": "Vær en hjelpsom, rolig og imøtekommende nabo i Harstad – et godt naboskap er en sentral del av islamsk tro.", "en": "Be a considerate, helpful, and welcoming neighbor in Harstad—good neighborliness is at the heart of Islamic faith.", "ar": "كن جاراً متعاوناً هادئاً وبشوشاً مع جيرانك في هارستاد؛ فإكرام الجار وكفّ الأذى عنه من صميم الإيمان.", "so": "Noqo deris naxariis leh oo caawiya deriskiisa Harstad – deris-wanaaggu waa qeyb muhiim ah oo iimaanka ka mid ah.", "tr": "Harstad'da yardımsever, saygılı ve güler yüzlü bir komşu ol; güzel komşuluk imanın gereğidir.", "ku": "Li Harstadê cîranekî alîkar û rêzdar be; cîrantiya baş beşeke bingehîn a baweriyê ye.", "ur": "ہارسٹاڈ میں اپنے پڑوسیوں کے ساتھ ملنسار، مددگار اور بااخلاق رہیں؛ اچھا پڑوس ایمان کا اہم حصہ ہے۔", "fa": "در هارستاد همسایه‌ای مهربان، آرام و یاری‌رسان باش؛ خوش‌رفتاری با همسایه نشانه ایمان است.", "ps": "په هارسټاد کې مهربان، آرام او مرستندوی ګاونډی اوسه؛ له ګاونډي سره ښه چلند د ایمان نښه ده."}, "ref": {"nb": "Sahih al-Bukhari & Muslim", "en": "Sahih al-Bukhari & Muslim", "ar": "متفق عليه (البخاري ومسلم)", "so": "Saxiixul Bukhaari & Muslim", "tr": "Buhârî & Müslim", "ku": "Buxarî û Muslim", "ur": "صحیح بخاری و مسلم", "fa": "صحیح بخاری و مسلم", "ps": "صحیح بخاري او مسلم"}}, {"arabic": "« فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا »", "season": {"nb": "Tilgivelse (Istighfar)", "en": "Seeking Forgiveness", "ar": "فضل الاستغفار", "so": "Dambi-dhaaf Dalbasho", "tr": "İstiğfarın Fazileti", "ku": "Îstîxfar û Bexşîn", "ur": "استغفار کی فضیلت", "fa": "فضیلت استغفار", "ps": "د استغفار فضیلت"}, "text": {"nb": "Gjør «Astaghfirullah» til en daglig vane mens du går eller kjører – istighfar letter bekymringer og åpner dører til velsignelse.", "en": "Make “Astaghfirullah” a daily habit while walking or commuting—seeking forgiveness eases worries and opens doors of mercy.", "ar": "اجعل «أستغفر الله العظيم وأتوب إليه» رفيقاً لك في مشيك وطريقك؛ فالاستغفار يفتح أبواب الرزق ويشرح الصدر ويزيل الهمّ.", "so": "Ka dhig «Astaghfirullah» caado maalinle ah markaad socoto – istiqfaartu waxay fududaysaa welwelka.", "tr": "Yürürken veya yoldayken 'Estağfirullah' demeyi alışkanlık haline getir; istiğfar sıkıntıları hafifletir ve rahmet kapılarını açar.", "ku": "'Estexfirullah' bike adeteke rojane; îstîxfar xeman sivik dike û deriyên bereketê vedike.", "ur": "چلتے پھرتے «استغفراللہ» کو روزانہ کا معمول بنائیں؛ استغفار پریشانیاں دور کرتا اور برکت کے دروازے کھولتا ہے۔", "fa": "«استغفرالله» را در مسیر روزانه عادت خود ساز؛ استغفار غم‌ها را می‌زداید و درهای رحمت و روزی را می‌گشاید.", "ps": "په ورځني تګ راتګ کې «استغفرالله» خپل عادت وګرځوه؛ استغفار غمونه لرې کوي او د رحمت دروازې پرانیزي."}, "ref": {"nb": "Surah Nuh – vers 10", "en": "Surah Nuh – Verse 10", "ar": "سورة نوح – الآية 10", "so": "Suuradda Nuux – Aayadda 10", "tr": "Nûh Suresi – 10. Ayet", "ku": "Sûreya Nûh – Ayeta 10", "ur": "سورۃ نوح – آیت 10", "fa": "سوره نوح – آیه ۱۰", "ps": "سورت نوح – ۱۰ آیت"}}, {"arabic": "« اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ »", "season": {"nb": "Morgen- & kveldsdhikr", "en": "Morning & Evening Dhikr", "ar": "سيد الاستغفار", "so": "Sayyidul Istiqfaar", "tr": "Seyyidü'l-İstiğfar", "ku": "Seyîdul Îstîxfar", "ur": "سید الاستغفار", "fa": "سیدالاستغفار", "ps": "سیدالاستغفار"}, "text": {"nb": "Si Sayyid al-Istighfar med overbevisning morgen og kveld – den fremste bønnen om tilgivelse som Profeten ﷺ lærte oss.", "en": "Recite Sayyid al-Istighfar with conviction each morning and evening—the finest supplication for forgiveness taught by the Prophet ﷺ.", "ar": "حافظ على قراءة سيد الاستغفار بيقين كل صباح ومساء؛ فهو أعظم صيغ الاستغفار التي علّمنا إياها النبي ﷺ.", "so": "Akhri Sayyidul Istiqfaar subax iyo galab adigoo qalbiga ka aaminsan – waa ducada dambi-dhaafka ugu fadliga badan.", "tr": "Seyyidü'l-İstiğfar'ı sabah ve akşam gönülden oku; Peygamberimizin ﷺ öğrettiği en faziletli tövbe duasıdır.", "ku": "Seyîdul Îstîxfar sibeh û êvaran bi bawerî bixwîne; ew baştirîn duaya bexşînê ye.", "ur": "صبح و شام یقین کے ساتھ سید الاستغفار پڑھنے کا اہتمام کریں؛ یہ نبی ﷺ کی سکھائی ہوئی سب سے افضل استغفار ہے۔", "fa": "سیدالاستغفار را هر صبح و شام با حضور قلب بخوان؛ برترین دعای آمرزش که پیامبر ﷺ آموخته است.", "ps": "سهار او ماښام په کلک یقین سیدالاستغفار وایه؛ دا د بښنې تر ټولو غوره دعا ده چې نبي ﷺ ښودلې ده."}, "ref": {"nb": "Sahih al-Bukhari", "en": "Sahih al-Bukhari", "ar": "رواه البخاري", "so": "Saxiixul Bukhaari", "tr": "Sahîh-i Buhârî", "ku": "Sehîha Buxarî", "ur": "صحیح البخاری", "fa": "صحیح بخاری", "ps": "صحیح بخاري"}}, {"arabic": "« إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا »", "season": {"nb": "Fredag & Salawat", "en": "Friday & Salawat", "ar": "الصلاة على النبي ﷺ", "so": "Jimcaha & Salliga Nebiga", "tr": "Cuma ve Salavat", "ku": "În û Selewat", "ur": "درود شریف اور جمعہ", "fa": "صلوات و روز جمعه", "ps": "درود شریف او جمعه"}, "text": {"nb": "Send mye velsignelse (Salawat) over Profeten Muhammed ﷺ, særlig på fredager – for hver gang sender Allah ti velsignelser tilbake.", "en": "Send abundant blessings (Salawat) upon Prophet Muhammad ﷺ, especially on Fridays—for each one, Allah sends ten blessings in return.", "ar": "أكثر من الصلاة والسلام على نبينا محمد ﷺ كل يوم وخصوصاً ليلة الجمعة ويومها؛ فمن صلى عليه واحدة صلى الله عليه بها عشراً.", "so": "Badi salliga Nebi Muxammed ﷺ gaar ahaan maalinta Jimcaha – hal mar oo aad ku salliso Alle toban jeer ayuu kuu naxariistaa.", "tr": "Özellikle Cuma günleri Peygamber Efendimize ﷺ bolca salavat getir; bir salavata Allah on rahmetle karşılık verir.", "ku": "Bi taybetî roja Înê gelek selewatan li ser Pêxember ﷺ bîne; ji bo her selewatekê Xwedê deh rehmetan dişîne.", "ur": "خصوصاً جمعہ کے دن نبی کریم ﷺ پر کثرت سے درود بھیجیں؛ ایک درود کے بدلے اللہ دس رحمتیں نازل فرماتا ہے۔", "fa": "به‌ویژه در روز جمعه بر پیامبر اکرم ﷺ فراوان صلوات بفرست؛ برای هر صلوات، خداوند ده رحمت بر تو می‌فرستد.", "ps": "په ځانګړي ډول د جمعې په ورځ پر نبي کریم ﷺ ډېر درود وایه؛ د یوه درود په بدل کې الله لس رحمتونه نازلوي."}, "ref": {"nb": "Surah Al-Ahzab – vers 56", "en": "Surah Al-Ahzab – Verse 56", "ar": "سورة الأحزاب – الآية 56", "so": "Suuradda Al-Axzaab – Aayadda 56", "tr": "Ahzâb Suresi – 56. Ayet", "ku": "Sûreya Ehzab – Ayeta 56", "ur": "سورۃ الاحزاب – آیت 56", "fa": "سوره احزاب – آیه ۵۶", "ps": "سورت الاحزاب – ۵۶ آیت"}}, {"arabic": "« أَفْضَلُ الصَّلَاةِ بَعْدَ الْفَرِيضَةِ صَلَاةُ اللَّيْلِ »", "season": {"nb": "Nattbønn & Witr", "en": "Night Prayer & Witr", "ar": "قيام الليل والوتر", "so": "Salaadda Habeenkii & Witriga", "tr": "Gece Namazı ve Vitir", "ku": "Nimêja Şevê û Witr", "ur": "تہجد اور وتر", "fa": "نماز شب و وتر", "ps": "د شپې لمونځ او وتر"}, "text": {"nb": "Avslutt ikke natten uten å be Witr, om så bare én eller tre rak'ah – en stille stund med Allah før søvn fyller hjertet med lys.", "en": "Do not end your night without praying Witr, even one or three rak'ahs—a quiet moment with Allah before sleep fills the heart with light.", "ar": "لا تترك صلاة الوتر قبل نومك ولو بركعة أو ثلاث ركعات؛ فخلوة هادئة مع الله في جوف الليل تملأ القلب نوراً وسكينة.", "so": "Ha seexan adigoon tukan salaadda Witriga xitaa hal rakcad – waa xilli deggan oo qalbiga nuur geliya.", "tr": "Geceyi en azından vitir namazını kılmadan bitirme; uykudan önce Allah ile baş başa kalmak kalbe nur verir.", "ku": "Şevê bê nimêja witrê neqedîne, tew ku yek rekat be jî; kêliyeke aram bi Xwedê re dil ronî dike.", "ur": "سونے سے پہلے نمازِ وتر کا اہتمام ضرور کریں خواہ ایک یا تین رکعت ہی ہوں؛ رات کی تنہائی کی عبادت دل کو نور بخشتی ہے۔", "fa": "شب را بدون نماز وتر به پایان نرسان هرچند یک یا سه رکعت باشد؛ خلوت آرام با خدا دل را سرشار از نور می‌کند.", "ps": "له خوب مخکې د وتر لمونځ مه پرېږده که څه هم یو یا درې رکعته وي؛ د شپې ارامه عبادت زړه ته رڼا ورکوي."}, "ref": {"nb": "Sahih Muslim", "en": "Sahih Muslim", "ar": "رواه مسلم", "so": "Saxiix Muslim", "tr": "Sahîh-i Müslim", "ku": "Sehîha Muslim", "ur": "صحیح مسلم", "fa": "صحیح مسلم", "ps": "صحیح مسلم"}}, {"arabic": "« مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ »", "season": {"nb": "Gavmildhet & Sadaqah", "en": "Charity & Generosity", "ar": "الصدقة والإنفاق", "so": "Sadaqada & Deeqsinimada", "tr": "Sadaka ve İnfak", "ku": "Sedeqe û Bêxşîn", "ur": "صدقہ اور انفاق", "fa": "صدقه و انفاق", "ps": "صدقه او خیرات"}, "text": {"nb": "Veldedighet minker aldri formuen; selv et lite månedlig bidrag til moskeen eller trengende vokser til stor belønning.", "en": "Charity never decreases wealth; even a modest regular gift to the mosque or those in need multiplies into lasting reward.", "ar": "ما نقص مال من صدقة؛ حتى المساهمة اليسيرة المنتظمة في عمارة المسجد أو تفريج كربة محتاج يُضاعفها الله أضعافاً كثيرة.", "so": "Sadaqadu ma yareyso maalka; xitaa tabaruc yar oo joogto ah wuxuu dhalaa ajar weyn.", "tr": "Sadaka malı eksiltmez; camiye veya ihtiyaç sahiplerine yapılan küçük ama düzenli bir katkı bile kat kat berekete dönüşür.", "ku": "Sedeqe malê kêm nake; tew alîkariyeke piçûk a birêkûpêk jî xêreke mezin tîne.", "ur": "صدقہ مال کو کم نہیں کرتا؛ مسجد یا مستحقین کے لیے تھوڑا سا باقاعدہ تعاون بھی بہت بڑے اجر کا باعث بنتا ہے۔", "fa": "صدقه هرگز از مال نمی‌کاهد؛ حتی کمک اندک ولی منظم به مسجد یا نیازمندان با پاداش چندبرابر بازمی‌گردد.", "ps": "صدقه مال نه کموي؛ حتی جومات یا اړمنو ته کوچنۍ دوامداره مرسته هم په لوی اجر بدلېږي."}, "ref": {"nb": "Surah Al-Baqarah – vers 261", "en": "Surah Al-Baqarah – Verse 261", "ar": "سورة البقرة – الآية 261", "so": "Suuradda Al-Baqarah – Aayadda 261", "tr": "Bakara Suresi – 261. Ayet", "ku": "Sûreya Beqere – Ayeta 261", "ur": "سورۃ البقرہ – آیت 261", "fa": "سوره بقره – آیه ۲۶۱", "ps": "سورت البقره – ۲۶۱ آیت"}}, {"arabic": "« وَلَا يَغْتَب بَّعْضُكُم بَعْضًا »", "season": {"nb": "Vokt tungen", "en": "Guarding the Tongue", "ar": "حفظ اللسان", "so": "Ilaalinta Carrabka", "tr": "Dili Korumak ve Gıybetten Kaçınmak", "ku": "Parastina Zimanî", "ur": "زبان کی حفاظت", "fa": "پاسداری از زبان", "ps": "د ژبې ساتنه"}, "text": {"nb": "Unngå baksnakking i sosiale sammenkomster og på nettet – forsvar din bror eller søster i deres fravær og bevar fellesskapets varme.", "en": "Avoid backbiting in gatherings and online—defend others in their absence and protect the unity of our community.", "ar": "صُن لسانك عن الغيبة في المجالس ومجموعات التواصل، ودافع عن عرض أخيك في غيابه لتدوم المحبة والألفة في الجالية.", "so": "Ka fogow xanta shirarka iyo baraha bulshada – difaac walaalkaa marka uusan joogin si midnimadu u waarto.", "tr": "Sohbetlerde ve sosyal medyada gıybetten uzak dur; gıyabında kardeşinin onurunu koru ki birlik güçlensin.", "ku": "Li civînan û înternetê ji xîbetê dûr bisekine; li neamadebûna birayê xwe parastina wî bike.", "ur": "مجالس اور سوشل میڈیا پر غیبت سے بچیں؛ کسی کی غیر موجودگی میں اس کا دفاع کریں تاکہ کمیونٹی میں اتحاد قائم رہے۔", "fa": "در مجالس و شبکه‌های اجتماعی از غیبت بپرهیز و در غیاب دیگران آبروی آنان را حفظ کن تا همبستگی جامعه پایدار بماند.", "ps": "په مجلسونو او ټولنیزو شبکو کې له غیبت څخه ډډه وکړه او د نورو غیاب کې یې عزت وساته."}, "ref": {"nb": "Surah Al-Hujurat – vers 12", "en": "Surah Al-Hujurat – Verse 12", "ar": "سورة الحجرات – الآية 12", "so": "Suuradda Al-Xujuraat – Aayadda 12", "tr": "Hucurât Suresi – 12. Ayet", "ku": "Sûreya Hucurat – Ayeta 12", "ur": "سورۃ الحجرات – آیت 12", "fa": "سوره حجرات – آیه ۱۲", "ps": "سورت الحجرات – ۱۲ آیت"}}, {"arabic": "« إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ »", "season": {"nb": "Mildhet i familien", "en": "Gentleness at Home", "ar": "الرفق واللين", "so": "Naxariista Qoyska", "tr": "Ailede Merhamet ve Yumuşaklık", "ku": "Nermî di Malbatê de", "ur": "نرمی اور شفقت", "fa": "نرمی و مهربانی", "ps": "نرمي او مهرباني"}, "text": {"nb": "Møt ektefelle og barn med tålmodighet og vennlighet – mildhet gjør hjemmet til et trygt og kjærlig sted å vokse opp i.", "en": "Treat your spouse and children with patience and gentleness—kindness turns the home into a safe haven of love.", "ar": "عامل زوجك وأبناءك بالرفق واللين وسعة الصدر؛ فما دخل الرفق بيتاً إلا زيّنه بالسكينة والمودة.", "so": "Ula dhaqan xaaskaaga iyo carruurtaada dulqaad iyo naxariis – naxariistu waxay guriga ka dhigtaa meel ammaan ah.", "tr": "Eşine ve çocuklarına sabır ve yumuşaklıkla yaklaş; merhamet girdiği her evi huzur ve sevgiyle güzelleştirir.", "ku": "Bi hevjîn û zarokên xwe re bi sebir û nermî tevbigere; nermî malê dike cihê aramî û hezkirinê.", "ur": "اپنے شریکِ حیات اور بچوں سے نرمی اور صبر کا برتاؤ کریں؛ نرمی گھر کو محبت اور سکون کا گہوارہ بنا دیتی ہے۔", "fa": "با همسر و فرزندان با صبر و مهربانی رفتار کن؛ نرمی خانه را به پناهگاهی امن و پرمهر تبدیل می‌کند.", "ps": "له خپلې کورنۍ او ماشومانو سره په صبر او نرمۍ چلند وکړه؛ نرمي کور د سکون او مینې ځای ګرځوي."}, "ref": {"nb": "Sahih Muslim", "en": "Sahih Muslim", "ar": "رواه مسلم", "so": "Saxiix Muslim", "tr": "Sahîh-i Müslim", "ku": "Sehîha Muslim", "ur": "صحیح مسلم", "fa": "صحیح مسلم", "ps": "صحیح مسلم"}}, {"arabic": "« رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا »", "season": {"nb": "Bønn for familien", "en": "Prayer for Family", "ar": "الدعاء للأهل والذرية", "so": "Ducada Qoyska", "tr": "Aile ve Evlatlar İçin Dua", "ku": "Duaya ji bo Malbatê", "ur": "اہلِ خانہ اور اولاد کے لیے دعا", "fa": "دعا برای خانواده و فرزندان", "ps": "د کورنۍ او اولاد لپاره دعا"}, "text": {"nb": "Be jevnlig denne koranske bønnen for ektefelle og barn, og vær et godt forbilde i bønn, tale og oppførsel.", "en": "Make this Quranic supplication regularly for your spouse and children, and lead them by loving example.", "ar": "أكثر من هذا الدعاء القرآني لأهلك وأبنائك في سجودك وخلوتك، وكن قدوةً صالحةً لهم في الصلاة والخلق والمعاملة.", "so": "Ku celceli ducadan Quraanka ah ee qoyska iyo carruurta, uguna noqo tusaale wanaagsan.", "tr": "Eşin ve evlatların için bu Kur'an duasını sıkça oku; namazda, sözde ve davranışta onlara güzel örnek ol.", "ku": "Vê duaya Qur'anî ji bo malbat û zarokên xwe pir bixwîne û ji wan re bibe mînakeke baş.", "ur": "اپنے اہلِ خانہ اور اولاد کے لیے یہ قرآنی دعا کثرت سے مانگیں اور اخلاق و عبادت میں ان کے لیے بہترین نمونہ بنیں۔", "fa": "این دعای قرآنی را همواره برای همسر و فرزندان بخوان و در نماز و اخلاق الگوی نیکویی برای آنان باش.", "ps": "دا قرآني دعا تل د خپلې کورنۍ او اولاد لپاره کوه او په لمانځه او اخلاقو کې ورته غوره بېلګه شه."}, "ref": {"nb": "Surah Al-Furqan – vers 74", "en": "Surah Al-Furqan – Verse 74", "ar": "سورة الفرقان – الآية 74", "so": "Suuradda Al-Furqaan – Aayadda 74", "tr": "Furkân Suresi – 74. Ayet", "ku": "Sûreya Furqan – Ayeta 74", "ur": "سورۃ الفرقان – آیت 74", "fa": "سوره فرقان – آیه ۷۴", "ps": "سورت الفرقان – ۷۴ آیت"}}, {"arabic": "« أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ »", "season": {"nb": "Gode vaner", "en": "Consistent Good Habits", "ar": "المداومة على الخير", "so": "Joogtaynta Camalka Wanaagsan", "tr": "İyilikte Süreklilik", "ku": "Berdewamiya Qenciyê", "ur": "نیکی میں استقامت", "fa": "تداوم در کار نیک", "ps": "په نېکۍ کې دوام"}, "text": {"nb": "To sider fra Koranen hver dag, eller en fast god gjerning hver uke, bygger et sterkt åndelig fundament over tid.", "en": "Two pages of the Quran daily, or one steady good deed each week, builds a lasting spiritual foundation.", "ar": "قراءة صفحتين من القرآن يومياً أو المحافظة على وردٍ ثابت وصدقةٍ منتظمة خيرٌ وأبقى من حماسٍ مؤقت ثم انقطاع.", "so": "Laba bog oo Quraan ah maalin kasta ama camal wanaagsan oo joogto ah ayaa dhisa iimaan adag.", "tr": "Her gün iki sayfa Kur'an okumak veya düzenli bir iyiliği sürdürmek, zamanla sağlam bir manevi temel oluşturur.", "ku": "Xwendina du rûpelên Qur'anê her roj an qenciyeke birêkûpêk bingeheke ruhanî ya xurt ava dike.", "ur": "روزانہ قرآنِ کریم کے دو صفحات یا ہفتہ وار ایک مستقل نیکی عارضی جوش سے کہیں بہتر اور پائیدار ہے۔", "fa": "خواندن دو صفحه قرآن در روز یا پایبندی به یک کار نیک منظم، بنیانی استوار و ماندگار برای روح می‌سازد.", "ps": "هره ورځ د قرآن دوه پاڼې لوستل یا په یوه منظمه نېکۍ دوام کول له لنډمهالې هڅې ډېر غوره دی."}, "ref": {"nb": "Sahih al-Bukhari & Muslim", "en": "Sahih al-Bukhari & Muslim", "ar": "متفق عليه (البخاري ومسلم)", "so": "Saxiixul Bukhaari & Muslim", "tr": "Buhârî & Müslim", "ku": "Buxarî û Muslim", "ur": "صحیح بخاری و مسلم", "fa": "صحیح بخاری و مسلم", "ps": "صحیح بخاري او مسلم"}}, {"arabic": "« أَنَا عِنْدَ ظَنِّ عَبْدِي بِي »", "season": {"nb": "Optimisme & håp", "en": "Good Expectation of Allah", "ar": "حسن الظن بالله", "so": "Rajo-wanaagga Alle", "tr": "Allah'a Hüsn-i Zan", "ku": "Hêviya Baş ji Xwedê", "ur": "اللہ سے حسنِ ظن", "fa": "حسن ظن به خداوند", "ps": "پر الله ښه ګومان"}, "text": {"nb": "Ha gode forventninger til Allah og møt fremtiden med håp – optimisme gir mot og kraft til å handle konstruktivt.", "en": "Hold high hopes in Allah's mercy and face the future with optimism—faith-driven hope gives strength to act.", "ar": "أحسن الظن بربك وتفاءل بالخير دائماً؛ فالتفاؤل الصادق يمنحك طاقةً إيجابيةً ويفتح لك آفاق السعي والنجاح.", "so": "Ku qab Alle rajo wanaagsan – rajo-wanaaggu wuxuu ku siiyaa geesinimo iyo awood aad ku horumarto.", "tr": "Allah'ın rahmetine daima hüsn-i zan besle; umut ve iyimserlik insana azim ve güç verir.", "ku": "Herdem hêviya xêrê ji Xwedê bike; geşbînî hêz û wêrekiyê dide mirov.", "ur": "ہمیشہ اللہ کی رحمت سے اچھی امید رکھیں؛ مثبت سوچ اور حسنِ ظن انسان کو آگے بڑھنے کی ہمت دیتا ہے۔", "fa": "همواره به رحمت خداوند خوش‌بین باش؛ امید و حسن ظن به انسان نیرو و انگیزه تلاش می‌دهد.", "ps": "تل د الله له رحمته ښه هیله ولره؛ نېک ګومان او هیله انسان ته د پرمختګ ځواک ورکوي."}, "ref": {"nb": "Hadith Qudsi – Bukhari & Muslim", "en": "Hadith Qudsi – Bukhari & Muslim", "ar": "حديث قدسي (البخاري ومسلم)", "so": "Xadiis Qudsi – Bukhaari & Muslim", "tr": "Kudsî Hadis – Buhârî & Müslim", "ku": "Hedîsa Qudsî – Buxarî û Muslim", "ur": "حدیث قدسی – بخاری و مسلم", "fa": "حدیث قدسی – بخاری و مسلم", "ps": "حدیث قدسي – بخاري او مسلم"}}, {"arabic": "« بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ »", "season": {"nb": "Beskyttelsesdhikr", "en": "Dhikr of Protection", "ar": "أذكار الصباح والمساء", "so": "Dikriga Ilaalinta", "tr": "Sabah-Akşam Korunma Zikri", "ku": "Zikrê Parastinê", "ur": "صبح و شام کی حفاظت کی دعا", "fa": "ذکر حفاظت صبح و شام", "ps": "د سهار او ماښام د ساتنې ذکر"}, "text": {"nb": "Les denne bønnen tre ganger om morgenen og tre ganger om kvelden, og lær den til barna dine før de går til skolen.", "en": "Recite this supplication three times in the morning and evening, and teach it to your children before heading to school.", "ar": "ردّد هذا الذكر ثلاث مرات صباحاً وثلاثاً مساءً، وعلّمه لأبنائك قبل خروجهم للمدرسة؛ فهو حصنٌ وحفظٌ بإذن الله.", "so": "Akhri ducadan saddex jeer subaxdii iyo galabtii, barna carruurtaada ka hor inta aysan dugsiga aadin.", "tr": "Bu zikri sabah ve akşam üçer kez oku, çocuklarına okula gitmeden önce öğret; Allah'ın izniyle koruyucu bir kalkandır.", "ku": "Vî zikrî sibeh û êvaran sê caran bixwîne û berî ku zarok biçin dibistanê fêrî wan bike.", "ur": "اس دعا کو صبح و شام تین تین مرتبہ پڑھیں اور بچوں کو اسکول جاتے وقت یاد کروائیں؛ یہ اللہ کے اذن سے حفاظت کا حصار ہے۔", "fa": "این ذکر را صبح و شام سه بار بخوان و پیش از رفتن فرزندان به مکتب به آنان بیاموز؛ مایه حفظ و آرامش است.", "ps": "دا ذکر سهار او ماښام درې درې ځله وایه او ماشومانو ته یې له ښوونځي مخکې ورزده کړه؛ د الله په اذن د ساتنې کلا ده."}, "ref": {"nb": "Sunan Abi Dawud & At-Tirmidhi", "en": "Sunan Abi Dawud & At-Tirmidhi", "ar": "رواه أبو داود والترمذي", "so": "Sunan Abii Daa'uud & At-Tirmidi", "tr": "Ebû Dâvûd & Tirmizî", "ku": "Ebû Dawûd û Tirmizî", "ur": "سنن ابی داؤد و ترمذی", "fa": "سنن ابوداوود و ترمذی", "ps": "سنن ابي داود او ترمذي"}}, {"arabic": "« اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ »", "season": {"nb": "Mot bekymring & slapphet", "en": "Relief from Anxiety", "ar": "دعاء تفريج الهمّ", "so": "Ducada Ka-hortagga Welwelka", "tr": "Üzüntü ve Tembellikten Sığınma", "ku": "Duaya li dijî Xem û Tembeliyê", "ur": "غم اور سستی سے پناہ", "fa": "دعا برای رفع غم و سستی", "ps": "له غم او سستۍ پناه"}, "text": {"nb": "En kraftfull profetisk bønn for mental styrke, indre ro og ny energi mot stress, bekymring og utsettelse.", "en": "A powerful prophetic prayer for mental resilience, peace of mind, and renewed energy against worry and procrastination.", "ar": "دعاء نبوي جامع يُعين على تجاوز القلق والتوتر والكسل، ويمنح النفس همّةً ونشاطاً وراحة بال.", "so": "Duco nebi oo awood leh oo kaa caawisa ka gudbidda welwelka, murugada iyo caajiska.", "tr": "Kaygı, stres ve tembelliğe karşı zihinsel güç ve taze enerji veren kapsamlı bir peygamber duasıdır.", "ku": "Duayeke pêxemberî ya bi hêz e li dijî xemgînî, stres û tembeliyê.", "ur": "پریشانی، ذہنی دباؤ اور سستی سے نجات اور نئی ہمت و توانائی کے لیے ایک جامع نبوی دعا۔", "fa": "دعای جامع نبوی برای رهایی از اضطراب، اندوه و سستی و یافتن آرامش و انگیزه تازه.", "ps": "د اندېښنې، خپګان او سستۍ څخه د خلاصون او نوې انرژۍ لپاره جامع نبوي دعا."}, "ref": {"nb": "Sahih al-Bukhari", "en": "Sahih al-Bukhari", "ar": "رواه البخاري", "so": "Saxiixul Bukhaari", "tr": "Sahîh-i Buhârî", "ku": "Sehîha Buxarî", "ur": "صحیح البخاری", "fa": "صحیح بخاری", "ps": "صحیح بخاري"}}, {"arabic": "« اللَّهُمَّ بَارِكْ لِأُمَّتِي فِي بُكُورِهَا »", "season": {"nb": "Morgenens velsignelse", "en": "Blessing of Early Morning", "ar": "بركة البكور", "so": "Barakada Aroorta Hore", "tr": "Erken Kalkmanın Bereketi", "ku": "Bereketa Sibeha Zû", "ur": "صبح سویرے کی برکت", "fa": "برکت سحرخیزی", "ps": "د سهار وختي برکت"}, "text": {"nb": "Tidlig start etter Fajr gir klarere tanker, mer ro i familien og større utbytte i både studier og arbeid.", "en": "Starting early after Fajr brings mental clarity, peaceful family mornings, and greater productivity in study and work.", "ar": "البدء المبكر بعد صلاة الفجر يجمع لك صفاء الذهن وبركة الوقت وإنجازاً مضاعفاً في الدراسة والعمل.", "so": "Bilaabidda subaxda hore kaddib salaadda Subax waxay keentaa maskax furan iyo barako waqtiga ah.", "tr": "Sabah namazından sonra güne erken başlamak zihin açıklığı, aile huzuru ve iş/eğitimde bereket getirir.", "ku": "Destpêkirina zû piştî nimêja sibê hişê zelal û bereketa demê tîne.", "ur": "فجر کے بعد دن کا جلد آغاز ذہنی یکسوئی، گھر میں سکون اور تعلیم و کاروبار میں غیر معمولی برکت لاتا ہے۔", "fa": "آغاز زودهنگام روز پس از نماز فجر، ذهن را شفاف و زمان را در کار و تحصیل پربرکت می‌سازد.", "ps": "د سهار له لمانځه وروسته وختي کار پیلول ذهن صفا کوي او په زده‌کړه او کار کې برکت راولي."}, "ref": {"nb": "Sunan Abi Dawud & At-Tirmidhi", "en": "Sunan Abi Dawud & At-Tirmidhi", "ar": "رواه أبو داود والترمذي", "so": "Sunan Abii Daa'uud & At-Tirmidi", "tr": "Ebû Dâvûd & Tirmizî", "ku": "Ebû Dawûd û Tirmizî", "ur": "سنن ابی داؤد و ترمذی", "fa": "سنن ابوداوود و ترمذی", "ps": "سنن ابي داود او ترمذي"}}, {"arabic": "« مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ »", "season": {"nb": "Fellesskap & omsorg", "en": "Community Care", "ar": "التراحم والتكافل", "so": "Is-garab-istaagga Bulshada", "tr": "Dayanışma ve Merhamet", "ku": "Hevgirtin û Dilovanî", "ur": "باہمی ہمدردی اور تعاون", "fa": "همدلی و همبستگی", "ps": "ټولنیزه خواخوږي"}, "text": {"nb": "Spør etter en venn du ikke har sett i moskeen på en stund, besøk de syke og støtt nye familier i Harstad.", "en": "Check on a friend you haven't seen at the mosque lately, visit the sick, and welcome newly arrived families in Harstad.", "ar": "تفقّد من غاب عن المسجد، وزُر المريض، وساعد الأسر الجديدة في هارستاد؛ فبالتراحم والتكافل نكون كالجسد الواحد.", "so": "Weydii saaxiibka aadan muddo ku arag masjidka, booqo bukaanka, soo dhoweeyna qoysaska cusub ee Harstad.", "tr": "Camide bir süredir göremediğin kardeşini ara, hastaları ziyaret et ve Harstad'a yeni taşınan ailelere destek ol.", "ku": "Li hevalê ku demek e li mizgeftê nedîtiye bipirse, serdana nexweşan bike û alîkariya malbatên nû bike.", "ur": "مسجد میں غیر حاضر ساتھی کی خیریت دریافت کریں، بیماروں کی عیادت کریں اور ہارسٹاڈ میں آنے والے نئے خاندانوں کی مدد کریں۔", "fa": "جویای حال دوستی باش که مدتی در مسجد ندیده‌ای، از بیماران عیادت کن و خانواده‌های تازه‌وارد هارستاد را یاری رسان.", "ps": "د هغه ملګري پوښتنه وکړه چې له ډېرې مودې په جومات کې نه دی لیدل شوی، د ناروغانو پوښتنه کوه او له نویو کورنیو سره مرسته وکړه."}, "ref": {"nb": "Sahih al-Bukhari & Muslim", "en": "Sahih al-Bukhari & Muslim", "ar": "متفق عليه (البخاري ومسلم)", "so": "Saxiixul Bukhaari & Muslim", "tr": "Buhârî & Müslim", "ku": "Buxarî û Muslim", "ur": "صحیح بخاری و مسلم", "fa": "صحیح بخاری و مسلم", "ps": "صحیح بخاري او مسلم"}}, {"arabic": "« أَفْشُوا السَّلَامَ بَيْنَكُمْ »", "season": {"nb": "Fred & samhold", "en": "Spreading Peace", "ar": "إفشاء السلام", "so": "Faafinta Salaanta", "tr": "Selamı Yaymak", "ku": "Belavkirina Silavê", "ur": "سلام کو عام کرنا", "fa": "گسترش سلام و دوستی", "ps": "د سلام خپرول"}, "text": {"nb": "Hils varmt på både kjente og ukjente når du kommer inn i moskeen eller møter folk på gaten – fredshilsenen åpner hjerter.", "en": "Greet warmly both those you know and those you don't when entering the mosque—spreading peace opens hearts.", "ar": "ألقِ السلام بحرارة على من تعرف ومن لا تعرف عند دخول المسجد وفي طريقك؛ فإفشاء السلام يزرع المحبة ويُذهب الجفاء.", "so": "Si diirran u salaan qofkaad taqaan iyo kan aadan aqoonba markaad masjidka gasho – salaantu waxay furtaa quluubta.", "tr": "Camiye girdiğinde tanıdığına da tanımadığına da içtenlikle selam ver; selamı yaymak kalpler arasında sevgi doğurur.", "ku": "Dema dikevî mizgeftê bi dilgermî silavê li kesên nas û nenas bike; belavkirina silavê dilan nêzîk dike.", "ur": "مسجد میں داخل ہوتے وقت جاننے اور نہ جاننے والے سب کو خندہ پیشانی سے سلام کریں؛ سلام محبت پیدا کرتا ہے۔", "fa": "هنگام ورود به مسجد به آشنا و ناآشنا با گرمی سلام کن؛ گسترش سلام دل‌ها را به هم نزدیک می‌سازد.", "ps": "جومات ته د ننوتلو پر مهال اشنا او نااشنا ټولو ته په توده توګه سلام واچوه؛ سلام زړونه سره نږدې کوي."}, "ref": {"nb": "Sahih Muslim", "en": "Sahih Muslim", "ar": "رواه مسلم", "so": "Saxiix Muslim", "tr": "Sahîh-i Müslim", "ku": "Sehîha Muslim", "ur": "صحیح مسلم", "fa": "صحیح مسلم", "ps": "صحیح مسلم"}}, {"arabic": "« يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ »", "season": {"nb": "Tid & ettertanke", "en": "Valuing Time", "ar": "اغتنام الوقت ومحاسبة النفس", "so": "Qiimeynta Waqtiga", "tr": "Zamanı Değerlendirmek", "ku": "Nirxandina Demê", "ur": "وقت کی قدر اور محاسبہ", "fa": "قدر زمان و خودارزیابی", "ps": "د وخت قدر او محاسبه"}, "text": {"nb": "Ta noen stille minutter hver kveld til å reflektere over dagen din: hva gjorde jeg godt i dag, og hvordan kan jeg bli litt bedre i morgen?", "en": "Take a quiet few minutes each evening to reflect: what good did I send forward today, and how can I grow tomorrow?", "ar": "خصّص دقائق هادئة كل مساء لمحاسبة نفسك بصدق: ما الخير الذي قدّمته اليوم؟ وكيف أكون غداً أقرب إلى الله وأنفع للناس؟", "so": "Qaado daqiiqado deggan fiidkii si aad naftaada u xisaabiso: khayr kee baan maanta sameeyay?", "tr": "Her akşam birkaç sakin dakika ayırıp kendini muhasebe et: Bugün yarına hangi iyiliği hazırladım?", "ku": "Her êvar çend deqeyên aram ji bo lêpirsîna xwe veqetîne: min îro çi xêr ji bo sibê şand?", "ur": "ہر شام چند پرسکون لمحے اپنے محاسبے کے لیے نکالیں کہ آج میں نے آخرت اور انسانیت کے لیے کیا خیر آگے بھیجا؟", "fa": "هر شب چند دقیقه آرام به خودارزیابی اختصاص بده: امروز چه کار نیکی برای فردا پیش فرستادم؟", "ps": "هره شپه څو آرامې دقیقې له خپل ځان سره محاسبه وکړه: نن مې د سبا لپاره کومه نېکي وړاندې کړه؟"}, "ref": {"nb": "Surah Al-Hashr – vers 18", "en": "Surah Al-Hashr – Verse 18", "ar": "سورة الحشر – الآية 18", "so": "Suuradda Al-Xashr – Aayadda 18", "tr": "Haşr Suresi – 18. Ayet", "ku": "Sûreya Heşr – Ayeta 18", "ur": "سورۃ الحشر – آیت 18", "fa": "سوره حشر – آیه ۱۸", "ps": "سورت الحشر – ۱۸ آیت"}}];
    window.NKS_WISDOM_ITEMS = Array.isArray(window.NKS_WISDOM_ITEMS) ? window.NKS_WISDOM_ITEMS : [];
    const norm = (s) => String(s || '').replace(/[\u064B-\u065F\u0670\s«»"'()۝]+/g, '');
    const existing = new Set(window.NKS_WISDOM_ITEMS.map(x => norm(x && x.arabic)));
    extra.forEach(item => {
      const k = norm(item.arabic);
      if (k && !existing.has(k)) {
        window.NKS_WISDOM_ITEMS.push(item);
        existing.add(k);
      }
    });
  })();
  const STORAGE_KEY = "nks_harstad_v10_store";
  const ADMIN_SESSION_KEY = "nks_admin_logged_in";
  const ADMIN_USER_SESSION_KEY = "nks_admin_session_user";
  const ADMIN_LAST_ACTIVE_KEY = "nks_admin_last_active_ts";
  const ADMIN_LOCK_KEY = "nks_admin_login_lock_v1";
  const ADMIN_IDLE_TIMEOUT_MS = 30 * 60 * 1000;
  const ADMIN_MAX_FAILED_ATTEMPTS = 5;
  const ADMIN_LOCKOUT_MS = 5 * 60 * 1000;

  const ADMIN_I18N = {"nb": {"wrongCreds": "Feil brukernavn eller passord.", "autoTransBtn": "🌐 Oversett automatisk til alle 9 språk", "translating": "Oversetter til alle 9 språk...", "transDone": "Oversatt og fylt ut for alle 9 språk! Du kan justere tekstene før lagring.", "savedOk": "Lagret og oppdatert på nettstedet!", "confirmDel": "Er du sikker på at du vil slette dette elementet?", "addNewsHead": "Legg til / Rediger nyhet eller aktivitet", "publishedNewsHead": "Publiserte nyheter & aktiviteter (klikk Rediger for å endre tekst/bilder)", "lblTitle": "Tittel", "lblExcerpt": "Kort sammendrag", "lblBody": "Fulltekst (bruk [IMG1], [IMG2] for å plassere bilder midt i teksten)", "lblCat": "Kategori", "lblDate": "Dato", "lblCoverImg": "Hovedbilde (vannmerke legges automatisk øverst til venstre)", "lblInlineImgs": "Bilder inne i teksten (slik som iHarstad)", "btnAddInline": "+ Legg til bilde i teksten", "lblPdf": "PDF-vedlegg (valgfritt – kan åpnes og lastes ned)", "btnPublish": "Publiser / Lagre nyhet", "btnNewItem": "+ Nytt innlegg", "tickerHead": "Administrer nyhetsstripe (varighet & alle 9 språk)", "lblTickerText": "Kunngjøringstekst", "lblStartDate": "Vis fra dato", "lblEndDate": "Vis til dato", "lblActive": "Aktiv", "knightHead": "Månedens Ridder (Fares al-Shahr) – Koranskolen", "lblStudentName": "Barnets navn", "lblMonth": "Måned / År", "lblPhoto": "Bilde (last opp)", "lblEncouragement": "Oppmuntrende tekst", "btnArchiveKnight": "Lagre & flytt forrige til arkiv", "quranInfoHead": "Beskrivelse & timeplan – Koranskolen", "lblSchedule": "Tidspunkt & sted", "galleryPhotoHead": "Legg til bilde i bildealbum (6 kategorier + vannmerke)", "galleryVideoHead": "Legg til video i videogalleri (YouTube / MP4)", "lblCaption": "Bildetekst / Tittel", "lblVideoUrl": "YouTube-lenke eller MP4-URL", "btnAddPhoto": "+ Last opp bilde", "btnAddVideo": "+ Legg til video", "membersHead": "Medlemsregister – Søk, import, eksport & 15-årsrapport", "btnAddMember": "+ Legg til medlem", "colName": "Navn", "colFnr": "Fødselsnr.", "colAge": "Alder nå / ved reg.", "colPhone": "Telefon", "colAddress": "Adresse", "colGroup": "Gruppe", "colStatus": "Status", "colActions": "Handlinger", "statusActive": "Aktiv", "statusWithdrawn": "Utmeldt", "needs15Confirm": "Trenger 15-års bekreftelse", "confirmed15": "Bekreftet", "markConfirmed": "Bekreft 15+", "importDone": "Importerte medlemmer:", "smsHead": "Utsending av gruppe-SMS til medlemmer & komiteer", "lblTargetGroup": "Velg mottakergruppe", "lblSmsMsg": "SMS-melding", "lblRecipients": "Gyldige telefonnumre (+47):", "btnExportSms": "Eksporter SMS-liste (CSV)", "btnSendSms": "Send via SMS-gateway", "smsGatewayNote": "Når SMS-kreditt kjøpes (f.eks. Sveve, Link Mobility eller Twilio), legg inn API-URL i Konstanter for direkte utsending.", "smsReadyMsg": "Klar for utsending til valgt gruppe! CSV/API-data generert.", "boardMgrHead": "Administrer styremedlemmer (med kvalifikasjoner & erfaring)", "lblRole": "Rolle / Verv", "lblBio": "Kvalifikasjoner og erfaring", "btnAddBoard": "+ Lagre styremedlem", "donateMgrHead": "Donasjoner – Vipps, bankkonto & QR-kode", "lblVippsNum": "Vipps-nummer", "lblBankAcc": "Bankkontonummer", "lblVippsQr": "Vipps QR-kode (bilde)", "constantsHead": "Nettstedets konstanter, kategorier, Tawkit & BankID", "lblNewCat": "Ny nyhetskategori (navn)", "btnAddCat": "+ Legg til kategori", "lblCarouselSec": "Bildegalleri-intervall (sekunder)", "lblTawkitImport": "Importer Tawkit bønnetider (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Lagre alle innstillinger"}, "en": {"wrongCreds": "Invalid username or password.", "autoTransBtn": "🌐 Auto-translate to all 9 languages", "translating": "Translating to all 9 languages...", "transDone": "Translated across all 9 languages! You may fine-tune before saving.", "savedOk": "Saved and updated live on the website!", "confirmDel": "Are you sure you want to delete this item?", "addNewsHead": "Add / Edit News or Activity", "publishedNewsHead": "Published News & Activities (click Edit to update text/images)", "lblTitle": "Title", "lblExcerpt": "Short Summary", "lblBody": "Full Article Text (use [IMG1], [IMG2] to place photos inline between paragraphs)", "lblCat": "Category", "lblDate": "Date", "lblCoverImg": "Main Image (top-left NKS watermark applied automatically)", "lblInlineImgs": "Inline Images Inside Text (editorial layout)", "btnAddInline": "+ Add Inline Image", "lblPdf": "PDF Attachment (optional – viewable & downloadable)", "btnPublish": "Publish / Save Article", "btnNewItem": "+ New Post", "tickerHead": "Manage News Ticker (Duration & All 9 Languages)", "lblTickerText": "Announcement Text", "lblStartDate": "Display From Date", "lblEndDate": "Display Until Date", "lblActive": "Active", "knightHead": "Knight of the Month – Quran School", "lblStudentName": "Child's Name", "lblMonth": "Month / Year", "lblPhoto": "Photo (upload)", "lblEncouragement": "Encouraging Message", "btnArchiveKnight": "Save & Archive Previous", "quranInfoHead": "Quran School Description & Schedule", "lblSchedule": "Time & Location", "galleryPhotoHead": "Add Photo to Album (6 Categories + Watermark)", "galleryVideoHead": "Add Video to Gallery (YouTube / MP4)", "lblCaption": "Caption / Title", "lblVideoUrl": "YouTube Link or MP4 URL", "btnAddPhoto": "+ Upload Photo", "btnAddVideo": "+ Add Video", "membersHead": "Members Registry – Search, Import, Export & Under-15 Report", "btnAddMember": "+ Add Member", "colName": "Name", "colFnr": "National ID", "colAge": "Age Now / At Reg.", "colPhone": "Phone", "colAddress": "Address", "colGroup": "Group", "colStatus": "Status", "colActions": "Actions", "statusActive": "Active", "statusWithdrawn": "Withdrawn", "needs15Confirm": "Needs Age-15 Confirmation", "confirmed15": "Confirmed", "markConfirmed": "Confirm 15+", "importDone": "Imported members:", "smsHead": "Bulk SMS Dispatch to Members & Committees", "lblTargetGroup": "Select Recipient Group", "lblSmsMsg": "SMS Message", "lblRecipients": "Valid Phone Numbers (+47):", "btnExportSms": "Export SMS Batch (CSV)", "btnSendSms": "Send via SMS Gateway", "smsGatewayNote": "Once SMS credits are purchased (e.g. Sveve, Link Mobility, Twilio), configure the API URL in Constants for direct sending.", "smsReadyMsg": "Ready for dispatch to selected group! Batch prepared.", "boardMgrHead": "Manage Board Members (with Qualifications & Experience)", "lblRole": "Role / Position", "lblBio": "Qualifications & Experience", "btnAddBoard": "+ Save Board Member", "donateMgrHead": "Donations – Vipps, Bank Account & QR Code", "lblVippsNum": "Vipps Number", "lblBankAcc": "Bank Account Number", "lblVippsQr": "Vipps QR Code (image)", "constantsHead": "Site Constants, Categories, Tawkit & BankID", "lblNewCat": "New News Category (name)", "btnAddCat": "+ Add Category", "lblCarouselSec": "Hero Carousel Interval (seconds)", "lblTawkitImport": "Import Tawkit Prayer Times (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Save All Settings"}, "ar": {"wrongCreds": "اسم المستخدم أو كلمة المرور غير صحيحة.", "autoTransBtn": "🌐 ترجمة تلقائية لجميع اللغات التسع", "translating": "جارٍ الترجمة إلى جميع اللغات التسع...", "transDone": "تمت الترجمة وتعبئة جميع اللغات التسع! يمكنك مراجعتها قبل الحفظ.", "savedOk": "تم الحفظ وتحديث الموقع بنجاح!", "confirmDel": "هل أنت متأكد من حذف هذا العنصر؟", "addNewsHead": "إضافة / تعديل خبر أو نشاط", "publishedNewsHead": "الأخبار والأنشطة المنشورة (اضغط تعديل لتغيير النص أو الصور)", "lblTitle": "عنوان الخبر أو النشاط", "lblExcerpt": "ملخص قصير", "lblBody": "نص الخبر الكامل (استخدم [IMG1] و [IMG2] لوضع صور بين فقرات النص)", "lblCat": "التصنيف", "lblDate": "التاريخ", "lblCoverImg": "الصورة الرئيسية (يُضاف الشعار المائي الصغير أعلى اليسار تلقائياً)", "lblInlineImgs": "صور إضافية بين النص (بأسلوب صحيفة iHarstad)", "btnAddInline": "+ إضافة صورة بين النص", "lblPdf": "مرفق PDF (اختياري – قابل للفتح والتنزيل)", "btnPublish": "نشر / حفظ التعديلات", "btnNewItem": "+ إضافة خبر جديد", "tickerHead": "إدارة شريط الأخبار المتحرك (تحديد فترة العرض واللغات التسع)", "lblTickerText": "نص الإعلان في الشريط", "lblStartDate": "عرض من تاريخ", "lblEndDate": "عرض حتى تاريخ", "lblActive": "مفعّل", "knightHead": "ركن «فارس الشهر» – مدرسة القرآن الكريم", "lblStudentName": "اسم الطفل", "lblMonth": "الشهر / السنة", "lblPhoto": "صورة الطفل", "lblEncouragement": "الكلمة التشجيعية للطفل", "btnArchiveKnight": "حفظ ونقل الفارس السابق للأرشيف", "quranInfoHead": "نبذة ومواعيد مدرسة القرآن الكريم", "lblSchedule": "الأوقات والمكان", "galleryPhotoHead": "إضافة صورة لألبوم الصور (6 تصنيفات + وسم مائي)", "galleryVideoHead": "إضافة فيديو لمعرض الفيديوهات (YouTube / MP4)", "lblCaption": "وصف / عنوان", "lblVideoUrl": "رابط يوتيوب أو فيديو MP4", "btnAddPhoto": "+ رفع صورة للألبوم", "btnAddVideo": "+ إضافة فيديو", "membersHead": "إدارة الأعضاء – البحث، استيراد Excel، الطباعة وتقرير ما قبل 15 سنة", "btnAddMember": "+ إضافة عضو يدوياً", "colName": "الاسم", "colFnr": "الرقم الوطني", "colAge": "العمر الآن / عند التسجيل", "colPhone": "الهاتف", "colAddress": "العنوان", "colGroup": "المجموعة", "colStatus": "الحالة", "colActions": "إجراءات", "statusActive": "فعّال", "statusWithdrawn": "منسحب", "needs15Confirm": "يحتاج طلب تأكيد (سُجّل قبل 15)", "confirmed15": "مؤكّد", "markConfirmed": "تأكيد العضوية", "importDone": "عدد الأعضاء المستوردين:", "smsHead": "إرسال رسائل نصية جماعية (SMS) للأعضاء واللجان ومجلس الإدارة", "lblTargetGroup": "اختر المجموعة المستهدفة", "lblSmsMsg": "نص الرسالة النصية", "lblRecipients": "أرقام الهواتف الصحيحة (+47):", "btnExportSms": "تصدير أرقام الدفعة (CSV)", "btnSendSms": "إرسال عبر بوابة الرسائل", "smsGatewayNote": "عند شراء رصيد رسائل من شركة اتصالات (مثل Sveve أو Link Mobility أو Twilio)، أدخل رابط البوابة في صفحة الثوابت للإرسال المباشر.", "smsReadyMsg": "تم تجهيز أرقام المجموعة بصيغة صحيحة وجاهزة للإرسال!", "boardMgrHead": "إدارة أعضاء مجلس الإدارة (البيانات، التواصل، المؤهلات والخبرات)", "lblRole": "المنصب / الصفة", "lblBio": "نبذة عن المؤهلات والخبرات", "btnAddBoard": "+ حفظ عضو المجلس", "donateMgrHead": "بيانات التبرع – Vipps، الحساب البنكي ورمز QR", "lblVippsNum": "رقم Vipps", "lblBankAcc": "رقم الحساب البنكي", "lblVippsQr": "صورة رمز Vipps (QR)", "constantsHead": "صفحة ثوابت الموقع والتصنيفات ومواقيت Tawkit و BankID", "lblNewCat": "إضافة تصنيف جديد للأخبار", "btnAddCat": "+ إضافة تصنيف", "lblCarouselSec": "مدة انتقال المعرض الرئيسي (ثانية)", "lblTawkitImport": "استيراد جدول Tawkit (CSV/JSON)", "lblBankIdIssuer": "رابط مزوّد BankID OIDC", "lblBankIdClient": "معرّف تطبيق BankID Client ID", "lblSmsApi": "رابط بوابة الرسائل SMS Gateway API", "btnSaveSettings": "حفظ كافة الثوابت والإعدادات"}, "ur": {"wrongCreds": "غلط صارف نام یا پاس ورڈ۔", "autoTransBtn": "🌐 تمام 9 زبانوں میں خودکار ترجمہ کریں", "translating": "تمام 9 زبانوں میں ترجمہ ہو رہا ہے...", "transDone": "تمام 9 زبانوں میں ترجمہ مکمل ہو گیا!", "savedOk": "تبدیلیاں محفوظ ہو گئیں!", "confirmDel": "کیا آپ واقعی یہ آئٹم حذف کرنا چاہتے ہیں؟", "addNewsHead": "خبر یا سرگرمی شامل / ترمیم کریں", "publishedNewsHead": "شائع شدہ خبریں اور سرگرمیاں", "lblTitle": "عنوان", "lblExcerpt": "مختصر خلاصہ", "lblBody": "مکمل متن (تصاویر کے لیے [IMG1]، [IMG2] استعمال کریں)", "lblCat": "زمرہ", "lblDate": "تاریخ", "lblCoverImg": "مرکزی تصویر (اوپر بائیں واٹر مارک خودکار شامل ہوگا)", "lblInlineImgs": "متن کے درمیان اضافی تصاویر", "btnAddInline": "+ متن میں تصویر شامل کریں", "lblPdf": "PDF فائل (اختیاری)", "btnPublish": "محفوظ / شائع کریں", "btnNewItem": "+ نئی پوسٹ", "tickerHead": "نیوز ٹکر (مدت اور تمام 9 زبانیں)", "lblTickerText": "اعلان کا متن", "lblStartDate": "شروع کی تاریخ", "lblEndDate": "اختتام کی تاریخ", "lblActive": "فعال", "knightHead": "مہینے کا ستارہ – قرآن اسکول", "lblStudentName": "بچے کا نام", "lblMonth": "مہینہ / سال", "lblPhoto": "تصویر", "lblEncouragement": "حوصلہ افزا پیغام", "btnArchiveKnight": "محفوظ کریں اور گزشتہ کو آرکائیو کریں", "quranInfoHead": "قرآن اسکول کی تفصیل اور اوقات", "lblSchedule": "اوقات اور مقام", "galleryPhotoHead": "فوٹو البم میں تصویر شامل کریں (6 زمرے)", "galleryVideoHead": "ویڈیو گیلری میں ویڈیو شامل کریں", "lblCaption": "تفصیل / عنوان", "lblVideoUrl": "YouTube یا MP4 لنک", "btnAddPhoto": "+ تصویر اپ لوڈ کریں", "btnAddVideo": "+ ویڈیو شامل کریں", "membersHead": "ارکان رجسٹر – تلاش، امپورٹ، پرنٹ اور 15 سال رپورٹ", "btnAddMember": "+ رکن شامل کریں", "colName": "نام", "colFnr": "شناختی نمبر", "colAge": "عمر (موجودہ / رجسٹریشن)", "colPhone": "فون", "colAddress": "پتہ", "colGroup": "گروپ", "colStatus": "حیثیت", "colActions": "عمل", "statusActive": "فعال", "statusWithdrawn": "دستبردار", "needs15Confirm": "15 سال تصدیق درکار", "confirmed15": "تصدیق شدہ", "markConfirmed": "تصدیق کریں", "importDone": "امپورٹ شدہ ارکان:", "smsHead": "ارکان اور کمیٹیوں کو گروپ ایس ایم ایس", "lblTargetGroup": "گروپ منتخب کریں", "lblSmsMsg": "ایس ایم ایس پیغام", "lblRecipients": "درست فون نمبرز (+47):", "btnExportSms": "CSV ایکسپورٹ کریں", "btnSendSms": "SMS گیٹ وے سے بھیجیں", "smsGatewayNote": "کریڈٹ خریدنے کے بعد SMS API URL ترتیبات میں شامل کریں۔", "smsReadyMsg": "گروپ ایس ایم ایس فہرست تیار ہے!", "boardMgrHead": "بورڈ ارکان (قابلیت، تجربہ اور رابطہ)", "lblRole": "عہدہ", "lblBio": "قابلیت اور تجربہ", "btnAddBoard": "+ بورڈ رکن محفوظ کریں", "donateMgrHead": "عطیات – Vipps، بینک اکاؤنٹ اور QR کوڈ", "lblVippsNum": "Vipps نمبر", "lblBankAcc": "بینک اکاؤنٹ نمبر", "lblVippsQr": "Vipps QR تصویر", "constantsHead": "سائٹ ترتیبات، زمرے، Tawkit اور BankID", "lblNewCat": "نیا زمرہ", "btnAddCat": "+ زمرہ شامل کریں", "lblCarouselSec": "سلائیڈر کا وقفہ (سیکنڈ)", "lblTawkitImport": "Tawkit فائل امپورٹ (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "تمام ترتیبات محفوظ کریں"}, "so": {"wrongCreds": "Magaca ama furaha sirta ahi ma saxna.", "autoTransBtn": "🌐 Si toos ah ugu turjun 9-ka luqadood", "translating": "Waa la turjumayaa...", "transDone": "Waxaa loo turjumay dhammaan 9-ka luqadood!", "savedOk": "Waa la kaydiyay oo bogga waa la cusboonaysiiyay!", "confirmDel": "Ma hubtaa inaad tirtirto?", "addNewsHead": "Ku dar / Wax ka beddel War ama Hawl", "publishedNewsHead": "Wararka & Hawlaha la daabacay", "lblTitle": "Cinwaanka", "lblExcerpt": "Soo koobid", "lblBody": "Qoraalka buuxa (isticmaal [IMG1], [IMG2] sawirrada dhexda)", "lblCat": "Qaybta", "lblDate": "Taariikhda", "lblCoverImg": "Sawirka koowaad (calaamadda NKS waa la saaraa)", "lblInlineImgs": "Sawirro dheeraad ah oo qoraalka dhexdiisa ah", "btnAddInline": "+ Ku dar sawir dhexda ah", "lblPdf": "Faylka PDF (ikhtiyaari)", "btnPublish": "Daabac / Kaydi", "btnNewItem": "+ War cusub", "tickerHead": "Maamul Xariijinta Wararka (Muddada & 9-ka luqadood)", "lblTickerText": "Qoraalka ogeysiiska", "lblStartDate": "Laga bilaabo", "lblEndDate": "Ilaa taariikhda", "lblActive": "Shaqaynaya", "knightHead": "Geesiga Bisha – Dugsiga Quraanka", "lblStudentName": "Magaca ilmaha", "lblMonth": "Bisha / Sannadka", "lblPhoto": "Sawirka", "lblEncouragement": "Fariinta dhiirrigelinta", "btnArchiveKnight": "Kaydi & keydi kii hore", "quranInfoHead": "Faahfaahinta & Jadwalka Dugsiga Quraanka", "lblSchedule": "Waqtiga & Goobta", "galleryPhotoHead": "Ku dar sawir (6 qaybood + calaamad)", "galleryVideoHead": "Ku dar muuqaal (YouTube / MP4)", "lblCaption": "Sharaxaad / Cinwaan", "lblVideoUrl": "Linkiga YouTube ama MP4", "btnAddPhoto": "+ Soo geli sawir", "btnAddVideo": "+ Ku dar muuqaal", "membersHead": "Diiwaanka Xubnaha – Raadin, Excel & Warbixinta 15 sano", "btnAddMember": "+ Ku dar xubin", "colName": "Magaca", "colFnr": "Aqoonsiga", "colAge": "Da'da", "colPhone": "Telefoonka", "colAddress": "Ciwaanka", "colGroup": "Kooxda", "colStatus": "Xaaladda", "colActions": "Ficillo", "statusActive": "Firfircoon", "statusWithdrawn": "Ka baxay", "needs15Confirm": "U baahan xaqiijin 15+", "confirmed15": "La xaqiijiyay", "markConfirmed": "Xaqiiji", "importDone": "Xubnaha la soo geliyay:", "smsHead": "Diridda Fariin-wadareedka SMS", "lblTargetGroup": "Dooro kooxda", "lblSmsMsg": "Fariinta SMS", "lblRecipients": "Lambarrada saxda ah (+47):", "btnExportSms": "Dhoofi liiska SMS (CSV)", "btnSendSms": "Dir SMS", "smsGatewayNote": "Ku dar API URL ee SMS marka aad iibsato dhibcaha SMS.", "smsReadyMsg": "Liiska SMS waa diyaar!", "boardMgrHead": "Guddiga Maamulka (Aqoon & Khibrad)", "lblRole": "Xilka", "lblBio": "Aqoonta & Khibradda", "btnAddBoard": "+ Kaydi xubinta guddiga", "donateMgrHead": "Tabaruca – Vipps, Bangiga & QR", "lblVippsNum": "Lambarka Vipps", "lblBankAcc": "Koontada Bangiga", "lblVippsQr": "Sawirka QR Vipps", "constantsHead": "Goobta, Qaybaha, Tawkit & BankID", "lblNewCat": "Qayb warar cusub", "btnAddCat": "+ Ku dar qayb", "lblCarouselSec": "Waqtiga beddelka sawirrada (ilbiriqsi)", "lblTawkitImport": "Soo geli Tawkit (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Kaydi dhammaan"}, "tr": {"wrongCreds": "Hatalı kullanıcı adı veya şifre.", "autoTransBtn": "🌐 Tüm 9 dile otomatik çevir", "translating": "9 dile çevriliyor...", "transDone": "Tüm 9 dile çevrildi! Kaydetmeden önce düzenleyebilirsiniz.", "savedOk": "Kaydedildi ve sitede güncellendi!", "confirmDel": "Bu öğeyi silmek istediğinizden emin misiniz?", "addNewsHead": "Haber / Etkinlik Ekle veya Düzenle", "publishedNewsHead": "Yayınlanan Haberler & Etkinlikler", "lblTitle": "Başlık", "lblExcerpt": "Kısa Özet", "lblBody": "Tam Metin (metin içi görsel için [IMG1], [IMG2] kullanın)", "lblCat": "Kategori", "lblDate": "Tarih", "lblCoverImg": "Ana Görsel (sol üst filigran otomatik eklenir)", "lblInlineImgs": "Metin İçi Görseller", "btnAddInline": "+ Metin İçi Görsel Ekle", "lblPdf": "PDF Eki (isteğe bağlı)", "btnPublish": "Yayınla / Kaydet", "btnNewItem": "+ Yeni İçerik", "tickerHead": "Haber Bandı Yönetimi (Süre & 9 Dil)", "lblTickerText": "Duyuru Metni", "lblStartDate": "Başlangıç Tarihi", "lblEndDate": "Bitiş Tarihi", "lblActive": "Aktif", "knightHead": "Ayın Örnek Öğrencisi – Kur'an Okulu", "lblStudentName": "Öğrencinin Adı", "lblMonth": "Ay / Yıl", "lblPhoto": "Fotoğraf", "lblEncouragement": "Teşvik Mesajı", "btnArchiveKnight": "Kaydet & Öncekini Arşivle", "quranInfoHead": "Kur'an Okulu Açıklama & Program", "lblSchedule": "Saat ve Yer", "galleryPhotoHead": "Albüme Fotoğraf Ekle (6 Kategori + Filigran)", "galleryVideoHead": "Video Galerisine Ekle (YouTube / MP4)", "lblCaption": "Başlık / Açıklama", "lblVideoUrl": "YouTube veya MP4 Bağlantısı", "btnAddPhoto": "+ Fotoğraf Yükle", "btnAddVideo": "+ Video Ekle", "membersHead": "Üye Kayıtları – Arama, Excel & 15 Yaş Raporu", "btnAddMember": "+ Üye Ekle", "colName": "Ad Soyad", "colFnr": "Kimlik No", "colAge": "Yaş (Şimdi / Kayıt)", "colPhone": "Telefon", "colAddress": "Adres", "colGroup": "Grup", "colStatus": "Durum", "colActions": "İşlemler", "statusActive": "Aktif", "statusWithdrawn": "Ayrılmış", "needs15Confirm": "15+ Onayı Gerekli", "confirmed15": "Onaylandı", "markConfirmed": "Onayla", "importDone": "İçe aktarılan üye sayısı:", "smsHead": "Üyeler ve Komiteler İçin Toplu SMS", "lblTargetGroup": "Hedef Grup Seçin", "lblSmsMsg": "SMS Mesajı", "lblRecipients": "Geçerli Numaralar (+47):", "btnExportSms": "SMS Listesini Dışa Aktar (CSV)", "btnSendSms": "SMS Geçidi ile Gönder", "smsGatewayNote": "SMS kredisi satın alındığında Sabitler sekmesinden API URL'sini ekleyin.", "smsReadyMsg": "SMS grubu gönderime hazır!", "boardMgrHead": "Yönetim Kurulu (Nitelikler ve Deneyim)", "lblRole": "Görev", "lblBio": "Nitelikler ve Deneyim", "btnAddBoard": "+ Kurul Üyesini Kaydet", "donateMgrHead": "Bağış – Vipps, Banka Hesabı & QR Kodu", "lblVippsNum": "Vipps Numarası", "lblBankAcc": "Banka Hesap Numarası", "lblVippsQr": "Vipps QR Kodu (görsel)", "constantsHead": "Site Sabitleri, Kategoriler, Tawkit & BankID", "lblNewCat": "Yeni Haber Kategorisi", "btnAddCat": "+ Kategori Ekle", "lblCarouselSec": "Slayt Geçiş Süresi (saniye)", "lblTawkitImport": "Tawkit Vakit İçe Aktar (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Tüm Ayarları Kaydet"}, "ku": {"wrongCreds": "Navê bikarhêner an şîfre şaş e.", "autoTransBtn": "🌐 Bi xweber wergerîne hemû 9 zimanan", "translating": "Tê wergerandin...", "transDone": "Ji bo hemû 9 zimanan hat wergerandin!", "savedOk": "Hat tomarkirin û nûkirin!", "confirmDel": "Tu piştrast î ku dixwazî jê bibî?", "addNewsHead": "Nûçe / Çalakî Zêde bike an Biguherîne", "publishedNewsHead": "Nûçe & Çalakiyên Weşandî", "lblTitle": "Sernav", "lblExcerpt": "Kurte", "lblBody": "Nivîsa temam (ji bo wêneyên nav nivîsê [IMG1], [IMG2] bikar bîne)", "lblCat": "Beş", "lblDate": "Dîrok", "lblCoverImg": "Wêneyê Sereke (nîşana NKS li jor-çepê tê zêdekirin)", "lblInlineImgs": "Wêneyên Nav Nivîsê", "btnAddInline": "+ Wêne li nav nivîsê zêde bike", "lblPdf": "Pêveka PDF (bijarte)", "btnPublish": "Weşîne / Tomar bike", "btnNewItem": "+ Nûçeya nû", "tickerHead": "Şerîta Nûçeyan (Dem & 9 Ziman)", "lblTickerText": "Nivîsa daxuyaniyê", "lblStartDate": "Ji dîroka", "lblEndDate": "Heta dîroka", "lblActive": "Çalak", "knightHead": "Xwendekarê Mehê – Dibistana Quranê", "lblStudentName": "Navê zarokî", "lblMonth": "Meh / Sal", "lblPhoto": "Wêne", "lblEncouragement": "Peyama teşwîqê", "btnArchiveKnight": "Tomar bike & yê berê arşîv bike", "quranInfoHead": "Danasîn & Bernameya Dibistana Quranê", "lblSchedule": "Dem & Cih", "galleryPhotoHead": "Wêne li Albûmê Zêde bike (6 Beş)", "galleryVideoHead": "Vîdyo Zêde bike (YouTube / MP4)", "lblCaption": "Sernav / Şîrove", "lblVideoUrl": "Girêdana YouTube an MP4", "btnAddPhoto": "+ Wêne bar bike", "btnAddVideo": "+ Vîdyo zêde bike", "membersHead": "Tomara Endaman – Lêgerîn, Excel & Rapora Berî 15 Salî", "btnAddMember": "+ Endam zêde bike", "colName": "Nav", "colFnr": "Nasname", "colAge": "Temen", "colPhone": "Telefon", "colAddress": "Navnîşan", "colGroup": "Kom", "colStatus": "Rewş", "colActions": "Kiryar", "statusActive": "Çalak", "statusWithdrawn": "Vekişiya", "needs15Confirm": "Pêdivî bi piştrastkirinê", "confirmed15": "Piştrastkirî", "markConfirmed": "Piştrast bike", "importDone": "Endamên hatin anîn:", "smsHead": "Şandina SMS a Komî ji bo Endaman", "lblTargetGroup": "Komê hilbijêre", "lblSmsMsg": "Peyama SMS", "lblRecipients": "Hejmarên derbasdar (+47):", "btnExportSms": "Lîsteya SMS derxe (CSV)", "btnSendSms": "Bi rêya SMS Gateway bişîne", "smsGatewayNote": "Dema krediya SMS were kirîn, API URL li beşa Sabît binivîse.", "smsReadyMsg": "Lîsteya SMS amade ye!", "boardMgrHead": "Desteya Rêveber (Jêhatîbûn & Ezmûn)", "lblRole": "Erk", "lblBio": "Jêhatîbûn û Ezmûn", "btnAddBoard": "+ Endamê Desteyê tomar bike", "donateMgrHead": "Bexş – Vipps, Hesabê Bankê & QR", "lblVippsNum": "Hejmara Vipps", "lblBankAcc": "Hejmara Hesabê Bankê", "lblVippsQr": "Wêneyê QR Vipps", "constantsHead": "Sabîtên Malperê, Beş, Tawkit & BankID", "lblNewCat": "Beşa nû ya nûçeyan", "btnAddCat": "+ Beş zêde bike", "lblCarouselSec": "Dema guherîna wêneyan (çirke)", "lblTawkitImport": "Tawkit bîne (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Hemû mîhengan tomar bike"}, "fa": {"wrongCreds": "نام کاربری یا رمز عبور نادرست است.", "autoTransBtn": "🌐 ترجمه خودکار به همه ۹ زبان", "translating": "در حال ترجمه به همه ۹ زبان...", "transDone": "به همه ۹ زبان ترجمه شد! پیش از ذخیره می‌توانید آن را بررسی کنید.", "savedOk": "ذخیره و در سایت به‌روزرسانی شد!", "confirmDel": "آیا مطمئن هستید که می‌خواهید این مورد را حذف کنید؟", "addNewsHead": "افزودن / ویرایش خبر یا فعالیت", "publishedNewsHead": "اخبار و فعالیت‌های منتشرشده (برای تغییر روی ویرایش کلیک کنید)", "lblTitle": "عنوان خبر یا فعالیت", "lblExcerpt": "خلاصه کوتاه", "lblBody": "متن کامل (از [IMG1] و [IMG2] برای قرار دادن عکس در میان متن استفاده کنید)", "lblCat": "دسته‌بندی", "lblDate": "تاریخ", "lblCoverImg": "تصویر اصلی (نشان آبی مرکز خودکار در بالا-چپ افزوده می‌شود)", "lblInlineImgs": "تصاویر اضافی درون متن", "btnAddInline": "+ افزودن تصویر درون متن", "lblPdf": "فایل ضمیمه PDF (اختیاری)", "btnPublish": "انتشار / ذخیره تغییرات", "btnNewItem": "+ مطلب جدید", "tickerHead": "مدیریت نوار اخبار متحرک (مدت نمایش و همه ۹ زبان)", "lblTickerText": "متن اطلاعیه در نوار", "lblStartDate": "نمایش از تاریخ", "lblEndDate": "نمایش تا تاریخ", "lblActive": "فعال", "knightHead": "بخش «قهرمان ماه» – مکتب قرآن کریم", "lblStudentName": "نام کودک", "lblMonth": "ماه / سال", "lblPhoto": "عکس کودک", "lblEncouragement": "پیام تشویقی برای کودک", "btnArchiveKnight": "ذخیره و انتقال قبلی به آرشیف", "quranInfoHead": "معرفی و اوقات مکتب قرآن کریم", "lblSchedule": "زمان و مکان", "galleryPhotoHead": "افزودن عکس به آلبوم (۶ دسته + نشان آبی)", "galleryVideoHead": "افزودن ویدیو به گالری (YouTube / MP4)", "lblCaption": "توضیح / عنوان", "lblVideoUrl": "لینک یوتیوب یا ویدیوی MP4", "btnAddPhoto": "+ آپلود عکس", "btnAddVideo": "+ افزودن ویدیو", "membersHead": "مدیریت اعضا – جستجو، ورود Excel، چاپ و گزارش زیر ۱۵ سال", "btnAddMember": "+ افزودن عضو", "colName": "نام", "colFnr": "شماره ملی", "colAge": "سن فعلی / هنگام ثبت", "colPhone": "تیلفون", "colAddress": "آدرس", "colGroup": "گروه", "colStatus": "وضعیت", "colActions": "عملیات", "statusActive": "فعال", "statusWithdrawn": "منصرف‌شده", "needs15Confirm": "نیاز به تأیید ۱۵+ سال", "confirmed15": "تأییدشده", "markConfirmed": "تأیید ۱۵+", "importDone": "تعداد اعضای واردشده:", "smsHead": "ارسال پیامک گروهی (SMS) به اعضا و کمیته‌ها", "lblTargetGroup": "انتخاب گروه گیرندگان", "lblSmsMsg": "متن پیامک", "lblRecipients": "شماره‌های معتبر (+47):", "btnExportSms": "خروجی لیست SMS (CSV)", "btnSendSms": "ارسال از طریق درگاه SMS", "smsGatewayNote": "پس از خرید اعتبار پیامک، آدرس API را در بخش ثوابت وارد کنید.", "smsReadyMsg": "لیست شماره‌های گروه آماده ارسال شد!", "boardMgrHead": "مدیریت اعضای هیئت مدیره", "lblRole": "سمت / نقش", "lblBio": "تحصیلات و تجربیات", "btnAddBoard": "+ ذخیره عضو هیئت مدیره", "donateMgrHead": "اطلاعات کمک مالی – Vipps، حساب بانکی و کد QR", "lblVippsNum": "شماره Vipps", "lblBankAcc": "شماره حساب بانکی", "lblVippsQr": "تصویر QR Vipps", "constantsHead": "ثوابت سایت، دسته‌بندی‌ها، Tawkit و BankID", "lblNewCat": "دسته‌بندی جدید اخبار", "btnAddCat": "+ افزودن دسته", "lblCarouselSec": "مدت تغییر اسلاید اصلی (ثانیه)", "lblTawkitImport": "ورود جدول Tawkit (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "ذخیره تمام تنظیمات"}, "ps": {"wrongCreds": "کارن نوم یا پټنوم ناسم دی.", "autoTransBtn": "🌐 ټولو ۹ ژبو ته اتومات ژباړه", "translating": "ټولو ۹ ژبو ته ژباړل کېږي...", "transDone": "ټولو ۹ ژبو ته وژباړل شو! له ثبت مخکې یې کتلی شئ.", "savedOk": "ثبت او پر سایټ تازه شو!", "confirmDel": "آیا ډاډه یاست چې دا توکی حذف کړئ؟", "addNewsHead": "خبر یا فعالیت ورزیاتول / سمول", "publishedNewsHead": "خپاره شوي خبرونه او فعالیتونه", "lblTitle": "د خبر یا فعالیت سرلیک", "lblExcerpt": "لنډیز", "lblBody": "بشپړ متن (په متن کې د عکس لپاره [IMG1] او [IMG2] وکاروئ)", "lblCat": "کټګوري", "lblDate": "نېټه", "lblCoverImg": "اصلي انځور (د مرکز نښان پخپله کیڼ پورته لګېږي)", "lblInlineImgs": "په متن کې دننه انځورونه", "btnAddInline": "+ په متن کې انځور ورزیات کړئ", "lblPdf": "د PDF فایل (اختیاري)", "btnPublish": "خپرول / ثبتول", "btnNewItem": "+ نوی مطلب", "tickerHead": "د خبري پټۍ اداره (موده او ټولې ۹ ژبې)", "lblTickerText": "د خبرتیا متن", "lblStartDate": "د پیل نېټه", "lblEndDate": "د پای نېټه", "lblActive": "فعال", "knightHead": "د «میاشتې اتل» برخه – د قرآن کریم مدرسه", "lblStudentName": "د ماشوم نوم", "lblMonth": "میاشت / کال", "lblPhoto": "د ماشوم عکس", "lblEncouragement": "د هڅونې پیغام", "btnArchiveKnight": "ثبت کړئ او پخوانی آرشیف ته ولېږئ", "quranInfoHead": "د قرآن مدرسې پېژندنه او وختونه", "lblSchedule": "وخت او ځای", "galleryPhotoHead": "البوم ته عکس ورزیاتول (۶ برخې)", "galleryVideoHead": "ګالري ته ویډیو ورزیاتول (YouTube / MP4)", "lblCaption": "سرلیک / تشریح", "lblVideoUrl": "د یوټیوب یا MP4 لینک", "btnAddPhoto": "+ عکس پورته کړئ", "btnAddVideo": "+ ویډیو ورزیات کړئ", "membersHead": "د غړو راجستر – لټون، Excel واردول، چاپ او د ۱۵ کلنۍ راپور", "btnAddMember": "+ غړی ورزیات کړئ", "colName": "نوم", "colFnr": "ملي شمېره", "colAge": "اوسنی عمر / د ثبت پر مهال", "colPhone": "ټیلیفون", "colAddress": "پته", "colGroup": "ډله", "colStatus": "حالت", "colActions": "کړنې", "statusActive": "فعال", "statusWithdrawn": "وتلی", "needs15Confirm": "د ۱۵+ کلنۍ تایید ته اړتیا", "confirmed15": "تایید شوی", "markConfirmed": "۱۵+ تایید کړئ", "importDone": "وارد شوي غړي:", "smsHead": "غړو او کمیټو ته ډله‌ییز SMS لېږل", "lblTargetGroup": "د ترلاسه کوونکو ډله وټاکئ", "lblSmsMsg": "د SMS پیغام", "lblRecipients": "کره شمېرې (+47):", "btnExportSms": "د SMS لیست صادرول (CSV)", "btnSendSms": "د SMS دروازې له لارې لېږل", "smsGatewayNote": "د SMS کریډیټ اخیستلو وروسته API لینک په ثوابت برخه کې ولیکئ.", "smsReadyMsg": "د ډلې شمېرې لېږلو ته چمتو شوې!", "boardMgrHead": "د اداري پلاوي غړو اداره", "lblRole": "دنده / مقام", "lblBio": "زده‌کړې او تجربه", "btnAddBoard": "+ د پلاوي غړی ثبت کړئ", "donateMgrHead": "مرستې – Vipps، بانکي حساب او QR کوډ", "lblVippsNum": "د Vipps شمېره", "lblBankAcc": "د بانکي حساب شمېره", "lblVippsQr": "د Vipps QR انځور", "constantsHead": "د سایټ ثوابت، کټګورۍ، Tawkit او BankID", "lblNewCat": "نوې خبري کټګوري", "btnAddCat": "+ کټګوري ورزیات کړئ", "lblCarouselSec": "د سلایډ بدلون وخت (ثانیې)", "lblTawkitImport": "د Tawkit جدول واردول (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "ټول تنظیمات ثبت کړئ"}};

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
      for (const fallback of ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"]) {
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

  function getHarstadTodayISO() {
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Oslo",
        year: "numeric", month: "2-digit", day: "2-digit"
      });
      const parts = {};
      fmt.formatToParts(new Date()).forEach(p => { parts[p.type] = p.value; });
      if (parts.year && parts.month && parts.day) {
        return `${parts.year}-${parts.month}-${parts.day}`;
      }
    } catch {}
    return new Date().toISOString().slice(0, 10);
  }

  function safeMediaUrl(url, fallback) {
    const fb = fallback || "";
    const s = String(url || "").trim();
    if (!s) return fb;
    if (/^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,/i.test(s)) return s;
    if (/^https?:\/\//i.test(s)) return s;
    if (/^[a-zA-Z0-9._\-\/]+(\?[a-zA-Z0-9._\-=&%]+)?$/.test(s) && !s.includes("..")) return s;
    return fb;
  }

  function sanitizeUrl(url, allowDataPdf) {
    const s = String(url || "").trim();
    if (!s) return "";
    if (/^(?:javascript|vbscript|file):/i.test(s)) return "";
    if (/^(?:https?:\/\/|mailto:|tel:|vipps:)/i.test(s)) return s;
    if (allowDataPdf && /^data:application\/pdf;base64,[A-Za-z0-9+\/=\s]+$/i.test(s)) return s;
    if (/^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+\/=\s]+$/i.test(s)) return s;
    if (/^[a-zA-Z0-9._\-\/]+(\?[a-zA-Z0-9._\-=&%#]+)?$/.test(s) && !s.includes("..")) return s;
    return "";
  }

  function sanitizeVideoEmbedUrl(url) {
    const s = String(url || "").trim();
    if (!s) return "";
    if (/^https:\/\/(?:www\.)?(?:youtube\.com\/embed\/|youtube-nocookie\.com\/embed\/|player\.vimeo\.com\/video\/)[A-Za-z0-9_\-/?=&.%]+$/i.test(s)) return s;
    if (/^https?:\/\/[A-Za-z0-9._\-\/]+\.mp4(?:\?[A-Za-z0-9._\-=&%]+)?$/i.test(s)) return s;
    if (/^[a-zA-Z0-9._\-\/]+\.mp4(?:\?[a-zA-Z0-9._\-=&%]+)?$/i.test(s) && !s.includes("..")) return s;
    return "";
  }

  function sanitizeHtml(htmlStr) {
    const raw = String(htmlStr || "");
    if (!raw) return "";
    if (typeof DOMParser === "undefined") {
      return escapeHtml(raw);
    }
    try {
      const doc = new DOMParser().parseFromString(raw, "text/html");
      const ALLOWED_TAGS = new Set([
        "DIV", "P", "BR", "STRONG", "B", "EM", "I", "U", "SMALL", "SPAN",
        "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "BLOCKQUOTE",
        "HR", "A", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD"
      ]);
      const ALLOWED_ATTRS = new Set(["dir", "class", "style", "href", "target", "rel", "colspan", "rowspan"]);
      const walk = (node) => {
        const children = Array.from(node.childNodes);
        for (const child of children) {
          if (child.nodeType === 1) {
            const tag = child.tagName.toUpperCase();
            if (!ALLOWED_TAGS.has(tag)) {
              if (tag === "SCRIPT" || tag === "STYLE" || tag === "IFRAME" || tag === "OBJECT" || tag === "EMBED" || tag === "FORM") {
                child.remove();
              } else {
                const txt = doc.createTextNode(child.textContent || "");
                child.replaceWith(txt);
              }
              continue;
            }
            for (const attr of Array.from(child.attributes)) {
              const an = attr.name.toLowerCase();
              const av = attr.value || "";
              if (!ALLOWED_ATTRS.has(an) || an.startsWith("on")) {
                child.removeAttribute(attr.name);
                continue;
              }
              if (an === "href") {
                const cleanHref = sanitizeUrl(av, false);
                if (!cleanHref) child.removeAttribute("href");
                else child.setAttribute("href", cleanHref);
              } else if (an === "style") {
                if (/expression\s*\(|javascript:|vbscript:|url\s*\(/i.test(av)) {
                  child.removeAttribute("style");
                }
              }
            }
            if (tag === "A" && child.getAttribute("href")) {
              child.setAttribute("rel", "noopener noreferrer");
            }
            walk(child);
          } else if (child.nodeType === 8) {
            child.remove();
          }
        }
      };
      walk(doc.body);
      return doc.body.innerHTML;
    } catch {
      return escapeHtml(raw);
    }
  }

  function sanitizePublicSettings(settingsObj) {
    const clone = JSON.parse(JSON.stringify(settingsObj || {}));
    // Strictly remove admin credentials, API secrets, and private webhooks before public export
    delete clone.adminUsers;
    delete clone.smsApiKey;
    delete clone.smsApiSecret;
    delete clone.smsToken;
    delete clone.smsPassword;
    delete clone.vippsClientSecret;
    delete clone.vippsSubscriptionKey;
    delete clone.bankIdClientSecret;
    if (clone.contactEmails && typeof clone.contactEmails === "object") {
      clone.contactEmails = { ...clone.contactEmails, webhookUrl: "" };
    }
    return clone;
  }

  function sanitizeCsvCell(val) {
    let s = String(val === null || val === undefined ? "" : val);
    // Prevent Excel/Calc CSV Formula Injection (=, @, tab, CR, or +/- formula not looking like a Norwegian phone)
    if (/^[=@\t\r]/.test(s) || (/^[+-]/.test(s) && !/^\+\d[\d\s\-]{6,}$/.test(s.trim()))) {
      s = "'" + s;
    }
    return `"${s.replace(/"/g, '""')}"`;
  }

  function isSafeHttpsUrl(url) {
    const s = String(url || "").trim();
    return /^https:\/\/[^\s"'<>]+$/i.test(s);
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
    return {
      ticker: true,
      currency: true,
      fuelPrices: true,
      prayerCard: true,
      prayerClock: true,
      prayerHolidayBar: true,
      prayerWeather: true,
      prayerMonthlyBtn: true,
      heroCarousel: true,
      wisdom: true,
      quickIcons: true,
      pillars: true,
      news: true,
      greetings: true,
      showBuiltinWisdom: true,
      donationCampaigns: true,
      donationRecurring: true,
      encyclopediaNorthNorway: true,
      dealsAlert: true,
      dealsWeekly: true,
      whatsappShare: true,
      footerLegal: true,
      hiddenWeeklyStores: [],
      hiddenFuelStations: [],
      autoGalleryNews: true,
      prayers: {
        fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true, jumuah: true, iqamah: true
      },
      holidays: {
        norway: true, school: true, islamic: true, hiddenKeys: []
      },
      services: {
        membership: true, donate: true, bylaws: true, mosque: true, gallery: true,
        quranReader: true, quranSchool: true, board: true, about: true,
        encyclopedia: true, deals: true, harstadGuide: true, janazah: true, zakat: true, contact: true, privacy: true, sitemap: true
      },
      harstadTabs: {
        services: true, kids: true, leisure: true, halal: true, transport: true, preparedness: true
      },
      mosqueTabs: {
        current: true, vision: true, plan: true
      }
    };
  }

  function mergeVisibility(baseVis, overrideVis) {
    const def = buildDefaultVisibility();
    const b = baseVis && typeof baseVis === "object" ? baseVis : {};
    const o = overrideVis && typeof overrideVis === "object" ? overrideVis : {};
    return {
      ...def,
      ...b,
      ...o,
      prayers: { ...def.prayers, ...(b.prayers || {}), ...(o.prayers || {}) },
      holidays: {
        ...def.holidays,
        ...(b.holidays || {}),
        ...(o.holidays || {}),
        hiddenKeys: Array.isArray(o.holidays && o.holidays.hiddenKeys)
          ? [...o.holidays.hiddenKeys]
          : (Array.isArray(b.holidays && b.holidays.hiddenKeys) ? [...b.holidays.hiddenKeys] : [])
      },
      hiddenWeeklyStores: Array.isArray(o.hiddenWeeklyStores)
        ? [...o.hiddenWeeklyStores]
        : (Array.isArray(b.hiddenWeeklyStores) ? [...b.hiddenWeeklyStores] : []),
      hiddenFuelStations: Array.isArray(o.hiddenFuelStations)
        ? [...o.hiddenFuelStations]
        : (Array.isArray(b.hiddenFuelStations) ? [...b.hiddenFuelStations] : []),
      services: { ...def.services, ...(b.services || {}), ...(o.services || {}) },
      harstadTabs: { ...def.harstadTabs, ...(b.harstadTabs || {}), ...(o.harstadTabs || {}) },
      mosqueTabs: { ...def.mosqueTabs, ...(b.mosqueTabs || {}), ...(o.mosqueTabs || {}) }
    };
  }

  // Merge default data + published multi-device site-data.js + local browser edits cleanly
  function buildBaseStore() {
    const def = JSON.parse(JSON.stringify(window.NKS_DEFAULT_DATA || {}));
    def.communitySection = def.communitySection || buildDefaultCommunitySection();
    def.visibility = mergeVisibility(def.visibility);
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
      visibility: mergeVisibility(def.visibility, pub.visibility),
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
        visibility: mergeVisibility(base.visibility, saved.visibility),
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
      image: "images/greeting-eid.jpg",
      title: {
        ar: "تهانينا بحلول العيد المبارك لأسر الجالية في هارستاد",
        nb: "Gratulerer med høytiden til familiene i Harstad",
        en: "Warmest Eid & Holiday Greetings to Families in Harstad",
        ur: "ہارسٹاڈ کے خاندانوں کو عید مبارک",
        fa: "عید مبارک برای خانواده‌های گرامی در هارستاد",
        ps: "د هارسټاد درنو کورنیو ته د اختر مبارکي",
        so: "Ciid Mubarak qoysaska reer Harstad",
        tr: "Harstad ailelerine mübarek bayram dileklerimizle",
        ku: "Cejna we pîroz be ji bo malbatên li Harstad"
      },
      message: {
        ar: "يتقدم مجلس إدارة مركز نور الثقافي بأصدق التهاني والتبريكات لجميع الأسر والأبناء، سائلين الله أن يعيده بالخير واليمن والبركات.",
        nb: "Styret ved Nor Kultursenter sender de varmeste hilsener og ønsker om fred, glede og velsignelse.",
        en: "The board of Nor Kultursenter extends warm wishes for peace, joy, and blessings to all families.",
        ur: "نور کلچرل سینٹر کی انتظامیہ تمام خاندانوں کو دل کی گہرائیوں سے مبارکباد پیش کرتی ہے۔",
        fa: "هیئت مدیره مرکز فرهنگی نور بهترین تبریکات و آرزوهای صلح، خوشی و برکت را به همه خانواده‌ها تقدیم می‌دارد.",
        ps: "د نور کلتوري مرکز اداره ټولو کورنیو ته د زړه له کومې د اختر مبارکي او د سولې او برکت دعاوې وړاندې کوي.",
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
      image: "images/greeting-marriage.jpg",
      title: {
        ar: "مبارك الزواج السعيد لأسرة المركز الكريمة",
        nb: "Gratulerer med bryllupet til familien i fellesskapet",
        en: "Congratulations on the Blessed Marriage",
        ur: "نکاح و شادی کی دلی مبارکباد",
        fa: "تبریک ازدواج خجسته خانواده گرامی مرکز",
        ps: "د درنې کورنۍ د مبارک واده مبارکي",
        so: "Hambalyo aroos barakaysan",
        tr: "Mutlu evlilik için en içten tebriklerimizle",
        ku: "Pîrozbahiyeke ji dil ji bo zewaca pîroz"
      },
      message: {
        ar: "بارك الله لكما وبارك عليكما وجمع بينكما في خير، وألف مبروك للأسرة الكريمة.",
        nb: "Vi ønsker ekteparet et liv fylt med kjærlighet, harmoni og velsignelse.",
        en: "May Allah bless the couple and unite them in goodness and happiness.",
        ur: "اللہ تعالیٰ نوبیاہتا جوڑے کو برکت، محبت اور سکون عطا فرمائے۔",
        fa: "خداوند به زوج جوان برکت، محبت، خوشبختی و آرامش عطا فرماید.",
        ps: "الله تعالی دې نوي جوړې ته برکت، مینه، خوښي او سکون ورکړي.",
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
      image: "images/greeting-condolence.jpg",
      title: {
        ar: "تعازينا ومواساتنا القلبية في فقيد الجالية",
        nb: "Våre varmeste kondolanser ved bortgang i fellesskapet",
        en: "Heartfelt Condolences to the Bereaved Family",
        ur: "مرحوم کے اہلِ خانہ سے دلی تعزیت",
        fa: "تسلیت و همدردی صمیمانه به خانواده مرحوم",
        ps: "د مرحوم درنې کورنۍ ته د زړه له کومې تسلیت",
        so: "Tacsi tiiraanyo leh oo ku socota qoyska",
        tr: "Merhumun ailesine başsağlığı ve sabır dileriz",
        ku: "Sersaxiya ji dil ji bo malbata koçkirî"
      },
      message: {
        ar: "إنا لله وإنا إليه راجعون؛ نسأل الله للفقيد الرحمة والمغفرة ولذويه جميل الصبر والسلوان.",
        nb: "Vi lyser fred over minnet og ber om styrke og tålmodighet for familien.",
        en: "To Allah we belong and to Him we return; may the departed rest in mercy and peace.",
        ur: "انا للہ وانا الیہ راجعون؛ اللہ مرحوم کی مغفرت فرمائے اور اہلِ خانہ کو صبر دے۔",
        fa: "إنا لله وإنا إليه راجعون؛ از خداوند برای مرحوم رحمت و مغفرت و برای بازماندگان صبر جمیل مسألت داریم.",
        ps: "إنا لله وإنا إليه راجعون؛ الله دې مرحوم ته جنت الفردوس او کورنۍ ته یې جمیل صبر ورکړي.",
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
      fa: { title: "عید مبارک برای خانواده‌های گرامی در هارستاد", message: "هیئت مدیره مرکز فرهنگی نور بهترین تبریکات و آرزوهای صلح، خوشی و برکت را به همه خانواده‌ها تقدیم می‌دارد." },
      ps: { title: "د هارسټاد درنو کورنیو ته د اختر مبارکي", message: "د نور کلتوري مرکز اداره ټولو کورنیو ته د زړه له کومې د اختر مبارکي او د سولې او برکت دعاوې وړاندې کوي." },
      so: { title: "Ciid Mubarak qoysaska reer Harstad", message: "Guddiga Nor Kultursenter wuxuu hambalyo iyo duco u dirayaa dhammaan qoysaska." },
      tr: { title: "Harstad ailelerine mübarek bayram dileklerimizle", message: "Nor Kultursenter yönetimi tüm ailelere sağlık, huzur ve bereket diler." },
      ku: { title: "Cejna we pîroz be ji bo malbatên li Harstad", message: "Desteya rêveber a Nor Kultursenter pîrozbahiyeke germ pêşkêşî hemû malbatan dike." },
      ar: { title: "تهانينا بحلول العيد المبارك لأسر الجالية في هارستاد", message: "يتقدم مجلس إدارة مركز نور الثقافي بأصدق التهاني والتبريكات لجميع الأسر والأبناء، سائلين الله أن يعيده بالخير واليمن والبركات." }
    },
    gr_2: {
      nb: { title: "Gratulerer med bryllupet til familien i fellesskapet", message: "Vi ønsker ekteparet et liv fylt med kjærlighet, harmoni og velsignelse." },
      en: { title: "Congratulations on the Blessed Marriage", message: "May Allah bless the couple and unite them in goodness and happiness." },
      ur: { title: "نکاح و شادی کی دلی مبارکباد", message: "اللہ تعالیٰ نوبیاہتا جوڑے کو برکت، محبت اور سکون عطا فرمائے۔" },
      fa: { title: "تبریک ازدواج خجسته خانواده گرامی مرکز", message: "خداوند به زوج جوان برکت، محبت، خوشبختی و آرامش عطا فرماید." },
      ps: { title: "د درنې کورنۍ د مبارک واده مبارکي", message: "الله تعالی دې نوي جوړې ته برکت، مینه، خوښي او سکون ورکړي." },
      so: { title: "Hambalyo aroos barakaysan", message: "Alle ha barakeeyo lamaanaha cusub, khayr iyo farxadna ha mideeyo." },
      tr: { title: "Mutlu evlilik için en içten tebriklerimizle", message: "Allah çiftimize saadet, muhabbet ve bereket versin." },
      ku: { title: "Pîrozbahiyeke ji dil ji bo zewaca pîroz", message: "Xwedê bereketa xwe bide ser zewaca wan." },
      ar: { title: "مبارك الزواج السعيد لأسرة المركز الكريمة", message: "بارك الله لكما وبارك عليكما وجمع بينكما في خير، وألف مبروك للأسرة الكريمة." }
    },
    gr_1: {
      nb: { title: "Våre varmeste kondolanser ved bortgang i fellesskapet", message: "Vi lyser fred over minnet og ber om styrke og tålmodighet for familien." },
      en: { title: "Heartfelt Condolences to the Bereaved Family", message: "To Allah we belong and to Him we return; may the departed rest in mercy and peace." },
      ur: { title: "مرحوم کے اہلِ خانہ سے دلی تعزیت", message: "انا للہ وانا الیہ راجعون؛ اللہ مرحوم کی مغفرت فرمائے اور اہلِ خانہ کو صبر دے۔" },
      fa: { title: "تسلیت و همدردی صمیمانه به خانواده مرحوم", message: "إنا لله وإنا إليه راجعون؛ از خداوند برای مرحوم رحمت و مغفرت و برای بازماندگان صبر جمیل مسألت داریم." },
      ps: { title: "د مرحوم درنې کورنۍ ته د زړه له کومې تسلیت", message: "إنا لله وإنا إليه راجعون؛ الله دې مرحوم ته جنت الفردوس او کورنۍ ته یې جمیل صبر ورکړي." },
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
        const hasArScriptT = !isRtlCode(l) && /[\u0600-\u06FF]/.test(curT);
        const hasArScriptM = !isRtlCode(l) && /[\u0600-\u06FF]/.test(curM);
        if (!curT || hasArScriptT || (l !== "ar" && curT === arT)) title[l] = seed[l].title;
        if (!curM || hasArScriptM || (l !== "ar" && curM === arM)) message[l] = seed[l].message;
      });
      let cleanImg = item.image;
      if (item.id === "gr_3" && typeof cleanImg === "string" && cleanImg.length === 56103 && cleanImg.endsWith("FFABijFFFABijFFFAH//2Q==")) cleanImg = "images/greeting-eid.jpg";
      if (item.id === "gr_2" && typeof cleanImg === "string" && cleanImg.length === 56691 && cleanImg.endsWith("UUUAFFFFABRRRQAUUUUAf//Z")) cleanImg = "images/greeting-marriage.jpg";
      if (item.id === "gr_1" && typeof cleanImg === "string" && cleanImg.length === 52427 && cleanImg.endsWith("iigAxRiiigAxRiiigD//2Q==")) cleanImg = "images/greeting-condolence.jpg";
      return { ...item, image: cleanImg, title, message };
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
    fa: `<p>مرکز فرهنگی نور هارستاد (شماره ثبت: 995 361 485) یک جامعه دینی و فرهنگی غیرانتفاعی است که در ساختمان تاریخی «Apotekergården» به آدرس Strandgata 19, 9405 Harstad موقعیت دارد.</p>
<p>این مرکز دارای تالارهای نماز جداگانه برای مردان و زنان، صنف‌های درسی برای مکتب قرآن کریم، و فضاهای اجتماعی برای خانواده‌ها، جوانان و گفتگو با جامعه محلی هارستاد است. تمامی فعالیت‌ها بر پایه شفافیت، کار داوطلبانه، مدیریت دموکراتیک و احترام به ارزش‌های اسلامی و قوانین ناروی استوار است.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">رسالت اجتماعی ما</h4>
<p><strong>مرکز فرهنگی نور هارستاد می‌خواهد فراتر از یک مکان عبادی باشد — پل ادغام، شمولیت و همبستگی اجتماعی.</strong></p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.9;">
  <li>تقویت ادغام و مشارکت فعال در جامعه ناروی.</li>
  <li>پیشگیری از انزوا، تنهایی و تبعیض.</li>
  <li>ایجاد فضاهای امن دیدار برای کودکان، جوانان، زنان و خانواده‌ها.</li>
  <li>ارتقای سلامت روان، آموزش و رشد فردی.</li>
  <li>ایجاد پل دوستی و احترام متقابل میان فرهنگ‌ها و ادیان مختلف.</li>
</ul>`,
    ps: `<p>د هارسټاد نور کلتوري مرکز (د ثبت شمېره: 995 361 485) یوه غیرانتفاعي دیني او کلتوري ټولنه ده چې په تاریخي ودانۍ «Apotekergården»، Strandgata 19, 9405 Harstad کې موقعیت لري.</p>
<p>په دې مرکز کې د نارینه وو او ښځینه وو لپاره جلا د لمانځه سالونونه، د قرآن مدرسې درسي خونې او د کورنیو او ځوانانو لپاره ټولنیزې فضاوې شته. ټول فعالیتونه پر روڼتیا، رضاکارانه کار، دموکراتیک مدیریت او اسلامي ارزښتونو او د ناروې قوانینو ته پر درناوي ولاړ دي.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">زموږ ټولنیز ماموریت</h4>
<p><strong>د هارسټاد نور کلتوري مرکز غواړي یوازې له عبادتځای څخه پورته د ادغام، ګډون او یووالي مرکز وي.</strong></p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.9;">
  <li>د ناروې په ټولنه کې د ادغام او فعال ګډون پیاوړتیا.</li>
  <li>د یوازیتوب، انزوا او تبعیض مخنیوی.</li>
  <li>د ماشومانو، ځوانانو، ښځو او کورنیو لپاره د خوندي ناستو ځایونو برابرول.</li>
  <li>د زده‌کړې، رواني روغتیا او متقابل درناوي وده.</li>
</ul>`,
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
    fa: `<p>مسجد ما در قلب شهر هارستاد در آدرس Strandgata 19 («Apotekergården») واقع است. مسجد برای نمازهای پنج‌گانه روزانه، نماز جمعه (ساعت 12:30)، تراویح در ماه رمضان و نمازهای عیدین باز است.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.9;">
  <li>تالارهای نماز و وضوخانه‌های جداگانه برای مردان و زنان.</li>
  <li>پارکینگ موتر در نزدیکی مسجد در امتداد سرک Strandgata و مرکز شهر.</li>
  <li>از بازدید صنف‌های مکتب، همسایگان و انجمن‌ها با هماهنگی قبلی صمیمانه استقبال می‌کنیم.</li>
</ul>`,
    ps: `<p>زموږ جومات د هارسټاد په مرکز Strandgata 19 («Apotekergården») کې موقعیت لري. جومات د پنځه وخته لمونځونو، د جمعې لمانځه (12:30)، د رمضان تراویح او د اخترونو لمونځونو لپاره پرانیستی دی.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.9;">
  <li>د نارینه وو او ښځینه وو لپاره جلا د لمانځه سالونونه او اودس ځایونه.</li>
  <li>د Strandgata په اوږدو او د ښار په مرکز کې نږدې پارکینګ شتون لري.</li>
  <li>د ښوونځیو، ګاونډیانو او ټولنو لیدنو ته له مخکینۍ همغږۍ وروسته تود هرکلی وایو.</li>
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

    // 1. Hydrate "About Center" across all 9 languages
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
          (isRtlCode(l) && !/[\u0600-\u06FF]/.test(cur))
        );
        if (isUntranslatedNb) {
          merged[l] = ABOUT_CENTER_I18N[l];
        } else if (l === "nb" && !cur) {
          merged.nb = ABOUT_CENTER_I18N.nb;
        }
      });
      obj.staticPages.about = merged;
    }

    // 2. Hydrate "Our Mosque" across all 9 languages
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
          (isRtlCode(l) && !/[\u0600-\u06FF]/.test(cur))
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


  const DEFAULT_DONATION_CAMPAIGNS = [
    {
      id: "dc_building",
      active: true,
      targetNok: 150000,
      raisedNok: 62500,
      vippsCode: "",
      title: {
        nb: "Vedlikehold & utvikling av Apotekergården",
        en: "Center Maintenance & Apotekergården Upgrades",
        ar: "صيانة وتطوير مقر المركز (أبوتيكرغوردن)",
        ur: "مرکز کی مرمت اور ترقیاتی منصوبہ",
        fa: "نگهداری و بازسازی مقر مرکز (Apotekergården)",
        ps: "د مرکز د ودانۍ ترمیم او پراختیا پروژه",
        so: "Dayactirka & horumarinta xarunta",
        tr: "Merkez Bakım ve Geliştirme Projesi",
        ku: "Parastin û pêşxistina avahiya navendê"
      },
      desc: {
        nb: "Støtt oppvarming, vedlikehold og bedre fasiliteter for bønnesaler og undervisningsrom i Strandgata 19.",
        en: "Support heating, upkeep, and improved facilities for prayer halls and classrooms at Strandgata 19.",
        ar: "ساهم في دعم التدفئة والصيانة وتطوير قاعات الصلاة وفصول الدراسة في مقر المركز بـ Strandgata 19.",
        ur: "نماز ہال اور تدریسی کمروں کی بہتری اور دیکھ بھال میں تعاون کریں۔",
        fa: "از گرمایش، نگهداری و بهبود تالارهای نماز و صنف‌های درسی در Strandgata 19 حمایت کنید.",
        ps: "په Strandgata 19 کې د لمانځه سالونونو، تودوخې او درسي خونو په ښه کولو کې مرسته وکړئ.",
        so: "Taageer dayactirka hoolalka salaadda iyo fasallada waxbarashada ee Strandgata 19.",
        tr: "Strandgata 19'daki ibadet salonları ve sınıfların bakım ve geliştirilmesine destek olun.",
        ku: "Piştgiriya germkirin, parastin û başkirina salonên nimêj û polên xwendinê bikin."
      }
    },
    {
      id: "dc_iftar",
      active: true,
      targetNok: 50000,
      raisedNok: 24000,
      vippsCode: "",
      title: {
        nb: "Fellesskapsiftar & sosial støtte til familier",
        en: "Community Iftar & Family Relief Fund",
        ar: "مشروع إفطار الصائم والتكافل الأسري",
        ur: "اجتماعی افطار اور خاندانی امدادی فنڈ",
        fa: "افطار جمعی و صندوق حمایت از خانواده‌ها",
        ps: "د ټولنې روژه مات او د کورنیو مرستې صندوق",
        so: "Afurka bulshada & taageerada qoysaska",
        tr: "Topluluk İftarı ve Aile Yardımlaşma Fonu",
        ku: "Îftara civakê û fona alîkariya malbatan"
      },
      desc: {
        nb: "Bidra til felles måltider i Ramadan, høytidsgaver til barn og konfidensiell hjelp til trengende i Harstad.",
        en: "Contribute to shared Ramadan meals, Eid gifts for children, and confidential support for families in Harstad.",
        ar: "ساهم في موائد الإفطار الجماعي وهدايا العيد للأطفال ودعم الأسر المحتاجة في هارستاد بسرّية تامة.",
        ur: "رمضان افطار، بچوں کے عید تحائف اور مستحق خاندانوں کی خفیہ مدد میں حصہ ڈالیں۔",
        fa: "در افطارهای رمضان، تحفه‌های عید کودکان و کمک محرمانه به خانواده‌های نیازمند هارستاد سهیم شوید.",
        ps: "د رمضان په روژه مات، د ماشومانو د اختر ډالیو او له اړمنو کورنیو سره په پټه مرسته کې برخه واخلئ.",
        so: "Ka qayb qaado afurka Ramadaan, hadiyadaha carruurta iyo caawinta qoysaska.",
        tr: "Ramazan iftarlarına, çocukların bayram hediyelerine ve ihtiyaç sahibi ailelere katkıda bulunun.",
        ku: "Beşdarî xwarinên Remezanê, diyariyên zarokan û alîkariya malbatên hewcedar bibin."
      }
    },
    {
      id: "dc_children",
      active: true,
      targetNok: 35000,
      raisedNok: 18500,
      vippsCode: "",
      title: {
        nb: "Koranskolen & barne- og ungdomsaktiviteter",
        en: "Quran School & Youth Activities",
        ar: "دعم مدرسة القرآن الكريم وأنشطة الأطفال والشباب",
        ur: "قرآن اسکول اور بچوں و نوجوانوں کی سرگرمیاں",
        fa: "مکتب قرآن کریم و فعالیت‌های کودکان و جوانان",
        ps: "د قرآن مدرسه او د ماشومانو او ځوانانو فعالیتونه",
        so: "Dugsiga Quraanka & hawlaha dhallinyarada",
        tr: "Kur'an Okulu ve Çocuk-Gençlik Etkinlikleri",
        ku: "Dibistana Quranê û çalakiyên zarok û ciwanan"
      },
      desc: {
        nb: "Undervisningsmateriell, utflukter og trygge fritidstilbud for barn og unge i Harstad.",
        en: "Learning materials, excursions, and safe weekend programs for children and youth in Harstad.",
        ar: "توفير الوسائل التعليمية والرحلات والأنشطة التربوية والرياضية الآمنة لأبنائنا في هارستاد.",
        ur: "ہارسٹاڈ کے بچوں کے لیے تعلیمی مواد، تفریحی پروگرام اور محفوظ سرگرمیاں۔",
        fa: "تأمین مواد آموزشی، گردش‌ها و برنامه‌های امن برای کودکان و جوانان در هارستاد.",
        ps: "په هارسټاد کې د ماشومانو او ځوانانو لپاره تعلیمي توکي، تفریحي سفرونه او خوندي پروګرامونه.",
        so: "Qalabka waxbarashada, dalxiiska iyo hawlaha ammaanka ah ee carruurta Harstad.",
        tr: "Harstad'daki çocuklar ve gençler için eğitim materyalleri, geziler ve güvenli etkinlikler.",
        ku: "Kelûpelên perwerdeyê, geşt û çalakiyên ewle ji bo zarok û ciwanên li Harstad."
      }
    }
  ];

  const DEFAULT_HALAL_PLACES = [
    {
      id: "hl_kamils",
      type: "grocery",
      name: "Kamils AS – Internasjonal matbutikk",
      address: "Rikard Kaarbøs gate 14-16, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kamils+AS+Rikard+Kaarb%C3%B8s+gate+14-16%2C+9405+Harstad",
      note: {
        nb: "Internasjonal matbutikk i Harstad sentrum med utvalgte halal-produkter, krydder, ris og dagligvarer. Tlf: +47 92 94 55 50.",
        en: "International grocery store in central Harstad offering selected halal products, spices, rice, and groceries. Phone: +47 92 94 55 50.",
        ar: "متجر بقالة دولي في وسط هارستاد يوفّر منتجات حلال، بهارات، أرز ومواد غذائية متنوعة. الهاتف: 50 55 94 92 47+.",
        ur: "ہارسٹاڈ سینٹر میں انٹرنیشنل گروسری اسٹور جہاں حلال مصنوعات، مصالحے اور چاول دستیاب ہیں۔ فون: +47 92 94 55 50۔",
        fa: "فروشگاه مواد غذایی بین‌المللی در مرکز هارستاد با محصولات حلال، ادویه، برنج و مواد غذایی متنوع. تیلفون: +47 92 94 55 50.",
        ps: "د هارسټاد په مرکز کې نړیوال خوراکي پلورنځی چې حلال توکي، مصالحې او وریجې پکې موندل کېږي. ټیلیفون: +47 92 94 55 50.",
        so: "Dukaan raashin caalami ah oo ku yaalla bartamaha Harstad oo laga helo badeecooyin xalaal ah iyo xawaash. Tel: +47 92 94 55 50.",
        tr: "Harstad merkezde helal ürünler, baharat, pirinç ve uluslararası gıda çeşitleri sunan market. Tel: +47 92 94 55 50.",
        ku: "Firoşgeha xwarinên navneteweyî li navenda Harstadê bi berhemên helal, biharat û birinc. Tel: +47 92 94 55 50."
      }
    },
    {
      id: "hl_1",
      type: "grocery",
      name: "Internasjonal & Asiatisk Matbutikk – Harstad Sentrum",
      address: "Harstad Sentrum, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/asiatisk+matbutikk+Harstad",
      note: {
        nb: "Krydder, ris, tørkede belgfrukter og utvalgte halal-produkter (spør i butikken eller sjekk merking).",
        en: "Spices, rice, legumes, and selected halal products (check packaging / ask staff).",
        ar: "بهارات وأرز وبقوليات ومنتجات حلال مختارة في وسط هارستاد (يُنصح بالتحقق من علامة الحلال أو السؤال داخل المحل).",
        ur: "مصالحہ جات، چاول اور منتخب حلال مصنوعات (لیبل چیک کریں یا عملے سے پوچھیں)۔",
        fa: "ادویه، برنج، حبوبات و محصولات حلال منتخب در مرکز هارستاد (برچسب را بررسی یا از کارمندان بپرسید).",
        ps: "مصالحې، وریجې او غوره حلال توکي د هارسټاد په مرکز کې (لیبل وګورئ یا له کارکوونکو وپوښتئ).",
        so: "Xawaash, bariis iyo alaabooyin xalaal ah oo la xushay (hubi calaamadda).",
        tr: "Baharat, pirinç, bakliyat ve seçili helal ürünler (etiketleri kontrol edin).",
        ku: "Biharat, birinc û berhemên helal ên bijartî li navenda Harstad."
      }
    },
    {
      id: "hl_2",
      type: "grocery",
      name: "Dagligvarekjeder i Harstad (REMA 1000 / Kiwi / Coop / Joker)",
      address: "Harstad (flere utsalgssteder)",
      mapsUrl: "https://www.google.com/maps/search/dagligvare+Harstad",
      note: {
        nb: "Fersk fisk, sjømat, vegetarprodukter, meierivarer og utvalgt frossen halal-kylling (f.eks. Alfathi / Halal-merket hos utvalgte butikker).",
        en: "Fresh fish, seafood, dairy, vegetarian goods, and selected frozen halal chicken in larger branches.",
        ar: "الأسماك الطازجة ومنتجات الألبان والخضار، كما تتوفر أحياناً أصناف دجاج حلال مجمد (تحقّق من شعار Halal المعتمد على العبوة).",
        ur: "تازہ مچھلی، دودھ کی مصنوعات اور بڑے اسٹورز میں منتخب فروزن حلال چکن دستیاب ہوتا ہے۔",
        fa: "ماهی تازه، لبنیات، سبزیجات و گاهی مرغ حلال منجمد در شعبات بزرگ (نشان Halal را بررسی کنید).",
        ps: "تازه کبان، لبنیات، سبزیجات او په ځینو لویو پلورنځیو کې کنګل شوی حلال چرګ.",
        so: "Kalluun cusub, caano iyo mararka qaar digaag barafaysan oo xalaal ah.",
        tr: "Taze balık, süt ürünleri ve büyük şubelerde seçili dondurulmuş helal tavuk çeşitleri.",
        ku: "Masîyên teze, berhemên şîr û li hin firoşgehên mezin mirîşka helal a qerisî."
      }
    }
  ];

  const DEFAULT_JANAZAH_CONFIG = {
    coordinator: "Nor Kultursenter Harstad – Janazah-komité",
    phone: "+47 900 00 000",
    email: "post@norkultursenter.no",
    cemeteryNote: {
      nb: "Harstad kommune har eget tilrettelagt muslimsk gravfelt ved lokal gravplass (retning Qibla). Alle innbyggere har lovfestet rett til gravplass etter egen tro (Gravplassloven).",
      en: "Harstad municipality provides a designated Muslim burial section aligned toward Qibla. All residents have a statutory right to a burial plot according to their faith (Norwegian Funeral Act).",
      ar: "توفر بلدية هارستاد قسماً مخصصاً لدفن المسلمين باتجاه القبلة في المقبرة المحلية، ويكفل القانون النرويجي (Gravplassloven) لكل مقيم حق الدفن المجاني وفق شعائر دينه.",
      ur: "ہارسٹاڈ میونسپلٹی میں مقامی قبرستان میں قبلہ رخ مسلم سیکشن موجود ہے اور ناروے کا قانون ہر رہائشی کو اپنے مذہب کے مطابق تدفین کا حق دیتا ہے۔",
      fa: "شاروالی هارستاد بخش ویژه مسلمانان (رو به قبله) را در قبرستان محلی فراهم کرده است و قانون ناروی به هر مقیم حق دفن مطابق دین خود را می‌دهد.",
      ps: "د هارسټاد ښاروالي په سیمه‌ییزه هدیره کې د مسلمانانو لپاره قبلې ته مخامخ ځانګړې برخه لري او د ناروې قانون هر اوسېدونکي ته د خپل دین مطابق د خښولو حق ورکوي.",
      so: "Degmada Harstad waxay leedahay qayb qabuuraha Muslimiinta ah oo u jeedda Qiblada, sharciga Norway-na wuxuu damaanad qaadayaa xaqa aaska.",
      tr: "Harstad belediyesi yerel mezarlıkta Kıble yönünde Müslüman defin bölümü sunmaktadır. Norveç yasaları her sakine inancına uygun defin hakkı tanır.",
      ku: "Şaredariya Harstadê li goristana herêmî beşekî taybet ji bo gorên misilmanan ber bi Qibleyê ve peyda dike."
    }
  };


  const DEFAULT_MOSQUE_RENOVATION = {
    visionIntro: {
      nb: "Målet med helhetsoppgraderingen av Nor Kultursenter Harstad (Strandgata 19 – «Apotekergården») er å forvandle bygget til en moderne, energieffektiv, trygg og fullstendig tilrettelagt moské og kultursenter for alle generasjoner – med respekt for byggets historiske arkitektur i Harstad sentrum.",
      en: "The goal of the comprehensive renovation of Nor Kultursenter Harstad (Strandgata 19 – «Apotekergården») is to transform the building into a modern, energy-efficient, safe, and fully accessible mosque and community center for all generations, while honoring its historic character in central Harstad.",
      ar: "تهدف خطة الصيانة والتطوير الشاملة لمقر مركز نور الثقافي ومسجده في هارستاد (Strandgata 19 – مبنى «أبوتيكرغوردن») إلى تحويل المبنى بالكامل إلى مسجد ومركز ثقافي عصري، دافئ، موفّر للطاقة، وآمن ومُهيّأ لجميع الأجيال وذوي الاحتياجات الخاصة، مع الحفاظ على الطابع التاريخي العريق للمبنى في قلب المدينة.",
      ur: "نور کلچرل سینٹر ہارسٹاڈ (Strandgata 19) کی جامع مرمت و تزئین کا مقصد اس عمارت کو تمام نسلوں کے لیے ایک جدید، محفوظ، گرم اور توانائی بچانے والی مسجد اور کمیونٹی سینٹر میں تبدیل کرنا ہے۔",
      fa: "هدف از بازسازی کامل مرکز فرهنگی نور هارستاد (Strandgata 19) تبدیل این ساختمان تاریخی به مسجدی مدرن، گرم، ایمن، کم‌مصرف و مجهز برای همه نسل‌هاست.",
      ps: "د هارسټاد نور کلتوري مرکز (Strandgata 19) د بشپړې بیارغونې موخه دا ده چې دا تاریخي ودانۍ د ټولو نسلونو لپاره پر عصري، ګرم، خوندي او معیاري جومات او مرکز بدله شي.",
      so: "Ujeeddada dayactirka guud ee Nor Kultursenter Harstad (Strandgata 19) waa in dhismaha loo beddelo masjid casri ah, diirran, ammaan ah oo u adeega dhammaan jiilasha bulshada Harstad.",
      tr: "Nor Kultursenter Harstad'ın (Strandgata 19 – «Apotekergården») kapsamlı bakım ve yenileme projesinin amacı, tarihî dokuyu koruyarak binayı tüm nesiller için modern, enerji verimli, güvenli ve engelsiz bir cami ve kültür merkezine dönüştürmektir.",
      ku: "Armanca nûjenkirin û parastina giştî ya Nor Kultursenter Harstad (Strandgata 19) ew e ku avahî bibe mizgeft û navendeke çandî ya nûjen, germ, ewle û guncav ji bo hemû nifşan."
    },
    interiorPlanImage: "",
    interiorDesc: {
      nb: "Det innvendige planoppsettet omorganiserer etasjene for best mulig flyt, akustikk og komfort: utvidet og Qibla-orientert hovedbønnesal for menn, skjermet og lys bønnesal for kvinner med egen tilgang, oppvarmede wudu- og toalettrom (inkl. HC-toalett), dedikerte klasserom for Koranskolen, samt familierom, kjøkken og administrasjonskontor.",
      en: "The future interior floorplan reorganizes the floors for optimal flow, acoustics, and comfort: an expanded Qibla-oriented men's prayer hall, a bright private women's prayer hall with dedicated access, heated modern wudu & accessible restrooms, dedicated Quran School classrooms, plus a family lounge, kitchenette, and center office.",
      ar: "يعيد المخطط الداخلي تنظيم طوابق المبنى لتحقيق أعلى مستوى من الراحة والانسيابية والعزل الصوتي: قاعة صلاة رئيسية واسعة للرجال موجّهة نحو القبلة (146° جنوب شرق) بمحراب ومنبر عصري، وقاعة صلاة مستقلة ومشرقة للنساء بمدخل خاص، ومرافق وضوء حديثة ومدفّأة ودورات مياه مهيأة لذوي الاحتياجات الخاصة، وفصول دراسية مجهّزة لمدرسة القرآن الكريم، إضافة إلى قاعة اجتماعية للأسر ومطبخ تحضيري ومكتبة ومكتب للإدارة.",
      ur: "اندرونی نقشے کے تحت مردوں اور خواتین کے لیے علیحدہ اور کشادہ نماز ہال (قبلہ رخ)، جدید گرم وضو خانے، قرآن اسکول کے کلاس رومز، فیملی ہال، کچن اور دفتری کمرہ جدید معیار کے مطابق ترتیب دیے جائیں گے۔",
      fa: "نقشه داخلی آینده تالار نماز وسیع مردان (رو به قبله)، تالار مستقل و روشن زنان، وضوخانه‌های گرم و مدرن (با تشناب معلولین)، صنف‌های مکتب قرآن، سالن خانوادگی، آشپزخانه و دفتر اداری را شامل می‌شود.",
      ps: "د راتلونکې داخلي نقشې له مخې د نارینه وو پراخ د لمانځه سالون (قبلې ته مخامخ)، د ښځینه وو جلا او روښانه سالون، عصري ګرم اودس ځایونه، د قرآن مدرسې خونې، کورنی هال، پخلنځی او دفتر شامل دي.",
      so: "Naqshadda gudaha waxay dib u habaynaysaa hoolalka salaadda ee ragga iyo dumarka, goobaha weesada ee diirran, fasallada Dugsiga Quraanka, hoolka qoysaska iyo xafiiska maamulka.",
      tr: "İç mekân planı katları en iyi akış, akustik ve konfor için yeniden düzenler: Kıble yönünde (146° GD) genişletilmiş erkekler ibadet salonu, bağımsız girişli ferah kadınlar salonu, ısıtmalı modern abdesthaneler ve engelli lavabosu, Kur'an Okulu sınıfları, aile/gençlik salonu, mutfak ve yönetim ofisi.",
      ku: "Plana hundirîn qatan ji nû ve saz dike: salona nimêjê ya fireh ji bo mêran ber bi Qibleyê ve, salona taybet a jinan, cihên destnimêjê yên germ û nûjen, polên Dibistana Quranê, salona malbatan û ofîsa rêveberiyê."
    },
    exteriorPlanImage: "",
    exteriorDesc: {
      nb: "Den utvendige planen ivaretar Apotekergårdens verneverdige nordnorske uttrykk samtidig som klimaskallet oppgraderes for arktisk klima: rehabilitert fasade og taktekking, etterisolering og energieffektive vinduer, varmepumper, tydelig og verdig NKS-skilting med varm inngangsbelysning, universelt utformet inngangsparti (rampe), samt ryddig parkering og sykkel-/barnevognsone.",
      en: "The exterior plan preserves Apotekergården's historic Northern Norwegian character while upgrading the building envelope for the Arctic climate: restored facade and roof, thermal insulation and energy-efficient windows, heat pumps, dignified NKS signage with warm entrance lighting, step-free accessible ramp, and organized parking plus stroller/bike bay.",
      ar: "يحافظ المخطط الخارجي على الطابع المعماري التاريخي الأصيل لمبنى «أبوتيكرغوردن» في هارستاد مع تطويره بالكامل لمواجهة مناخ شمال النرويج: ترميم الواجهة الخارجية والأسقف وتصريف الثلوج والأمطار، العزل الحراري وتحديث النوافذ ومضخات التدفئة الموفّرة للطاقة، تركيب لوحة تعريفية رسمية أنيقة للمركز مع إضاءة دافئة للمداخل، وتوفير منحدر ميسّر لذوي الاحتياجات الخاصة وعربات الأطفال مع تنظيم المواقف ومدخل الدراجات.",
      ur: "بیرونی منصوبے کے تحت عمارت کی تاریخی شکل برقرار رکھتے ہوئے چھت اور دیواروں کی تھرمل انسولیشن، جدید ہیٹ پمپ، خوبصورت سائن بورڈ، معذور افراد کے لیے ریمپ اور منظم پارکنگ تیار کی جائے گی۔",
      fa: "طرح بیرونی ضمن حفظ نمای تاریخی ساختمان، شامل ترمیم سقف و نما، عایق حرارتی و پمپ‌های گرمایش کم‌مصرف، تابلوی رسمی زیبا، رمپ دسترس‌پذیر برای ویلچر و پارکینگ منظم است.",
      ps: "بهرنی پلان د ودانۍ د تاریخي بڼې په ساتلو سره د بام او بهرنۍ برخې ترمیم، د تودوخې عایق او نوي هیټ پمپونه، ښکلې لوحه، د ویلچر لپاره لاره او منظم پارکینګ رانغاړي.",
      so: "Qorshaha dibadda wuxuu ilaalinayaa bilicda taariikhiga ah ee dhismaha iyadoo la cusboonaysiinayo saqafka, kulayl-xajinta (isolering), calaamadda xarunta, jidka curyaamiinta iyo baarkinka.",
      tr: "Dış mekân planı, Apotekergården'in tarihî Kuzey Norveç dokusunu korurken binayı Arktik iklime hazırlar: çatı ve cephe restorasyonu, ısı yalıtımı, enerji verimli pencereler ve ısı pompaları, şık NKS tabelası, engelsiz giriş rampası ve düzenli otopark alanı.",
      ku: "Plana derve rûyê dîrokî yê avahiyê diparêze û li hemberî hewaya sar a Bakurê Norwêcê nûjen dike: ban û rûkarê derve, îzolasyona germahiyê, tabela fermî ya NKS, rêya astengdaran û parka rêkûpêk."
    },
    planIntro: {
      nb: "Prosjektet gjennomføres trinnvis for å sikre at moskeen kan holdes åpen for daglige bønner og fredagsbønn (Jumuah) så langt det er mulig. Arbeidet utføres i samarbeid med godkjente norske fagfolk (elektriker, rørlegger, tømrer og brannrådgiver) kombinert med organisert dugnadsinnsats fra medlemmene, med full økonomisk åpenhet overfor generalforsamlingen og i samsvar med krav fra Harstad kommune.",
      en: "The renovation is executed in structured phases so the mosque can remain open for daily and Friday prayers wherever possible. Certified Norwegian contractors (electrical, plumbing, carpentry, and fire safety) work alongside organized community volunteer effort (dugnad), with full financial transparency reported to the General Assembly and in full compliance with Harstad municipality regulations.",
      ar: "تُنفَّذ خطة الصيانة والتطوير على مراحل مدروسة ومتتابعة لضمان استمرار إقامة الصلوات الخمس وصلاة الجمعة دون انقطاع قدر الإمكان. يجمع التنفيذ بين الاستعانة بشركات ومقاولين نرويجيين معتمدين للأعمال الفنية التخصصية (الكهرباء، السباكة، العزل، والسلامة من الحرائق) وبين العمل التطوعي المنظّم لأبناء الجالية (Dugnad) للأعمال المساندة، مع التزام كامل بالشفافية المالية أمام الجمعية العمومية والامتثال التام لاشتراطات بلدية هارستاد.",
      ur: "یہ منصوبہ مرحلہ وار نافذ کیا جا رہا ہے تاکہ روزانہ کی نمازیں اور جمعہ جاری رہ سکیں۔ تکنیکی کام مستند نارویجن ماہرین (الیکٹریشن، پلمبر، فائر سیفٹی) کے ذریعے اور معاون کام کمیونٹی کے رضاکاروں (Dugnad) کے ساتھ مکمل شفافیت سے انجام دیے جائیں گے۔",
      fa: "این پروژه به صورت مرحله‌وار اجرا می‌شود تا نمازهای روزانه و جمعه بدون وقفه ادامه یابد؛ کارهای فنی توسط متخصصان معتبر ناروی و کارهای کمکی با همکاری داوطلبانه جامعه (Dugnad) و شفافیت کامل مالی انجام می‌گیرد.",
      ps: "دا پروژه په مرحلو کې عملي کېږي تر څو ورځني او د جمعې لمونځونه بې له ځنډه دوام وکړي؛ تخنیکي کارونه د ناروې د باوري متخصصینو او مرستندوی کارونه د ټولنې د رضاکارانو (Dugnad) لخوا په بشپړه روڼتیا ترسره کېږي.",
      so: "Mashruuca waxaa loo fulinayaa marxalado is-xiga si salaadaha maalinlaha ah iyo Jimcuhu u sii socdaan. Shaqooyinka farsamada waxaa qabanaya khubaro shati leh oo Norwiiji ah iyadoo ay garab socoto iskaa-wax-u-qabso (dugnad) iyo daahfurnaan maaliyadeed.",
      tr: "Proje, günlük namazların ve Cuma namazının mümkün olduğunca kesintisiz sürmesi için aşamalı olarak yürütülmektedir. Teknik işler yetkili Norveçli uzman firmalar (elektrik, tesisat, yangın güvenliği) tarafından, destekleyici işler ise organize gönüllü çalışması (dugnad) ile tam mali şeffaflık ve Harstad belediyesi yönetmeliklerine uygun biçimde gerçekleştirilir.",
      ku: "Proje qonax bi qonax tê pêkanîn da ku nimêjên rojane û Înê bê navber bidomin. Karên teknîkî bi pisporên destûrdar ên Norwêcî û karên alîkar bi xebata dilxwaz (dugnad) û zelaliya darayî ya temam têne kirin."
    },
    planPdfUrl: "",
    planPdfName: "",
    phases: [
      {
        id: "mp_1",
        timeframe: "Fase 1",
        status: "in_progress",
        progress: 75,
        title: {
          nb: "Teknisk kartlegging, tegninger, godkjenninger & budsjett",
          en: "Engineering Assessment, Blueprints, Permits & Budgeting",
          ar: "التقييم الهندسي، إعداد المخططات، تصاريح البلدية والميزانية",
          ur: "انجینئرنگ جائزہ، نقشے، بلدیاتی منظوری اور بجٹ",
          fa: "ارزیابی مهندسی، نقشه‌ها، مجوزهای شاروالی و بودجه",
          ps: "انجنیري ارزونه، نقشې، د ښاروالۍ اجازه او بودیجه",
          so: "Qiimeynta farsamada, naqshadaha, oggolaanshaha & miisaaniyadda",
          tr: "Teknik Değerlendirme, Mimari Çizimler, İzinler & Bütçeleme",
          ku: "Nirxandina teknîkî, nexşe, destûrên şaredariyê û budce"
        },
        desc: {
          nb: "Tilstandsvurdering av hele bygget, utarbeidelse av innvendige/utvendige plantegninger, brannsikkerhetsplan, dialog med Harstad kommune og kostnadsoverslag.",
          en: "Full building condition survey, architectural interior/exterior drawings, fire-safety documentation, Harstad municipality approvals, and itemized cost estimates.",
          ar: "فحص فني شامل لحالة المبنى، إعداد المخططات المعمارية الداخلية والخارجية، خطة السلامة من الحرائق، استكمال الموافقات اللازمة مع بلدية هارستاد، ووضع الميزانية التفصيلية للمراحل.",
          ur: "عمارت کا مکمل تکنیکی معائنہ، اندرونی و بیرونی نقشے، فائر سیفٹی پلان اور ہارسٹاڈ میونسپلٹی سے منظوری۔",
          fa: "بررسی فنی کامل ساختمان، تهیه نقشه‌های داخلی و بیرونی، طرح ایمنی حریق، هماهنگی با شاروالی هارستاد و برآورد هزینه.",
          ps: "د ودانۍ بشپړه تخنیکي کتنه، داخلي او بهرنۍ نقشې، د اور وژنې پلان او د هارسټاد ښاروالۍ تایید.",
          so: "Baaritaanka xaaladda dhismaha, diyaarinta naqshadaha gudaha iyo dibadda, qorshaha badbaadada dabka iyo qiyaasta kharashka.",
          tr: "Binanın kapsamlı durum tespiti, iç/dış mimari planların hazırlanması, yangın güvenliği projesi, Harstad belediyesi izinleri ve maliyet planlaması.",
          ku: "Lêkolîna rewşa avahiyê, amadekirina planên hundir û derve, plana ewlehiya agir û destûrên şaredariya Harstadê."
        }
      },
      {
        id: "mp_2",
        timeframe: "Fase 2",
        status: "planned",
        progress: 20,
        title: {
          nb: "Utvendig vedlikehold, fasade, tak, isolasjon & oppvarming",
          en: "Exterior Maintenance, Roof, Facade, Insulation & Heating",
          ar: "الصيانة الخارجية، السقف، الواجهة، العزل الحراري والتدفئة",
          ur: "بیرونی مرمت، چھت، دیواروں کی انسولیشن اور ہیٹنگ سسٹم",
          fa: "بازسازی بیرونی، سقف، نما، عایق حرارتی و گرمایش",
          ps: "بهرنی ترمیم، بام، د تودوخې عایق او د تودولو سیستم",
          so: "Dayactirka dibadda, saqafka, kulayl-xajinta & kuleyliyaha",
          tr: "Dış Cephe, Çatı, Isı Yalıtımı & Enerji Verimli Isıtma",
          ku: "Parastina derve, ban, îzolasyona germahiyê û germkirin"
        },
        desc: {
          nb: "Oppgradering av tak og drenering, rehabilitering av fasaden i Strandgata 19, etterisolering, utskifting av utette vinduer/dører og installasjon av energieffektive varmepumper.",
          en: "Roof & snow-drainage maintenance, Strandgata 19 facade restoration, thermal insulation, replacement of drafty windows/doors, and installation of energy-efficient heat pumps.",
          ar: "صيانة السقف ومجاري تصريف الأمطار والثلوج، ترميم وتجديد واجهة المبنى في Strandgata 19، تعزيز العزل الحراري وتحديث النوافذ والأبواب، وتركيب مضخات تدفئة حديثة لتقليل استهلاك الكهرباء في الشتاء.",
          ur: "چھت اور نکاسیِ آب کی مرمت، بیرونی دیواروں کی تزئین، نئی کھڑکیاں اور توانائی بچانے والے ہیٹ پمپس کی تنصیب۔",
          fa: "ترمیم سقف و آبروها، بازسازی نمای Strandgata 19، تعویض کلکین‌ها و نصب پمپ‌های گرمایش کم‌مصرف.",
          ps: "د بام او اوبو وتلو ترمیم، د بهرنۍ برخې رغونه، نوې کړکۍ او د کم‌مصرفه هیټ پمپونو لګول.",
          so: "Dayactirka saqafka iyo biyo-mareenka, dib-u-habaynta wajiga dhismaha, beddelidda daaqadaha iyo rakibidda kuleyliyeyaal tamar-badbaadin leh.",
          tr: "Çatı ve kar/yağmur tahliyesinin yenilenmesi, cephe restorasyonu, ısı yalıtımı, kapı-pencere yenileme ve enerji tasarruflu ısı pompalarının kurulumu.",
          ku: "Nûjenkirina ban û avdestan, restorekirina rûkarê derve, îzolasyona germahiyê û sazkirina pompeyên germahiyê."
        }
      },
      {
        id: "mp_3",
        timeframe: "Fase 3",
        status: "planned",
        progress: 10,
        title: {
          nb: "Modernisering av bønnesaler (menn & kvinner) og wudu-rom",
          en: "Men's & Women's Prayer Halls and Modern Wudu Facilities",
          ar: "تجديد قاعتي الصلاة (للرجال والنساء) ومرافق الوضوء الحديثة",
          ur: "مردوں اور خواتین کے نماز ہال اور جدید وضو خانوں کی تعمیرِ نو",
          fa: "نوسازی تالارهای نماز (مردان و زنان) و وضوخانه‌های مدرن",
          ps: "د نارینه وو او ښځینه وو د لمانځه سالونونو او عصري اودس ځایونو بیارغونه",
          so: "Casriyeynta hoolalka salaadda (ragga & dumarka) iyo goobaha weesada",
          tr: "Erkekler & Kadınlar İbadet Salonları ve Modern Abdesthaneler",
          ku: "Nûjenkirina salonên nimêjê (mêr û jin) û cihên destnimêjê"
        },
        desc: {
          nb: "Nye overflater, lyddempende akustikkplater, varm belysning, nytt bønneteppe med Qibla-linjer, oppgradert mihrab/lydanlegg og fullstendig fornyede, oppvarmede wudu- og toalettrom.",
          en: "New interior finishes, acoustic ceiling panels, warm LED lighting, Qibla-aligned prayer carpets, upgraded mihrab & sound system, and fully renovated heated wudu & accessible restrooms.",
          ar: "تجديد الأرضيات والجدران والأسقف بعوازل صوتية وإضاءة هادئة، فرش سجاد صلاة جديد متناسق مع اتجاه القبلة، تطوير المحراب ونظام الصوت، وإعادة بناء وتأهيل مواضئ ودورات مياه حديثة ومدفّأة للرجال والنساء وذوي الاحتياجات الخاصة.",
          ur: "نیا ساؤنڈ سسٹم، صوتی پینلز، جدید لائٹنگ، قبلہ رخ نیا قالین، محراب کی تزئین اور جدید گرم وضو خانے۔",
          fa: "عایق صوتی، روشنایی آرامش‌بخش، فرش جدید رو به قبله، محراب و سیستم صوتی جدید همراه با وضوخانه‌های گرم و استاندارد.",
          ps: "نوی غږیز سیستم، آرامه رڼا، قبلې ته مخامخ نوې غالۍ، محراب او عصري ګرم اودس ځایونه.",
          so: "Dib-u-habayn buuxda oo lagu sameeyo hoolalka salaadda, roogag cusub, nidaamka codka, iftiinka iyo goobo weeso oo casri ah oo diirran.",
          tr: "Akustik tavan panelleri, sıcak aydınlatma, Kıble çizgili yeni cami halısı, mihrap ve ses sistemi yenilemesi ile tamamen modern ısıtmalı abdesthane ve lavabolar.",
          ku: "Nûjenkirina dîwar û banan, xalîçeya nû ya nimêjê li gorî Qibleyê, sîstema deng û mihrabê, û cihên destnimêjê yên nûjen û germ."
        }
      },
      {
        id: "mp_4",
        timeframe: "Fase 4",
        status: "planned",
        progress: 0,
        title: {
          nb: "Koranskolen, ungdoms-/familierom, kjøkken & bibliotek",
          en: "Quran School Classrooms, Family/Youth Hall, Kitchen & Library",
          ar: "تأهيل فصول مدرسة القرآن والقاعة الأسرية والمطبخ والمكتبة",
          ur: "قرآن اسکول کلاس رومز، فیملی ہال، کچن اور لائبریری",
          fa: "صنف‌های مکتب قرآن، سالن خانوادگی، آشپزخانه و کتابخانه",
          ps: "د قرآن مدرسې خونې، کورنی هال، پخلنځی او کتابتون",
          so: "Fasallada Dugsiga Quraanka, hoolka qoysaska, jikada & maktabadda",
          tr: "Kur'an Okulu Sınıfları, Aile/Gençlik Salonu, Mutfak & Kütüphane",
          ku: "Polên Dibistana Quranê, salona malbatan, metbex û pirtûkxane"
        },
        desc: {
          nb: "Innredning av lyse, trygge undervisningsrom med moderne tavler for barna, sosialt samlingsrom for familier og ungdom, oppgradert kjøkken for iftar og arrangementer, samt bibliotek og kontor.",
          en: "Equipping bright, safe classrooms with modern teaching boards for children, a welcoming family & youth lounge, an upgraded kitchen for Ramadan iftar and community events, plus a library and office.",
          ar: "تجهيز فصول دراسية مشرقة وآمنة لطلاب مدرسة القرآن الكريم بسبورات ومقاعد مريحة، وتهيئة قاعة اجتماعية للشباب والأسر، وتحديث المطبخ لخدمة موائد الإفطار والفعاليات، مع ركن مكتبة ومكتب إداري منظّم.",
          ur: "بچوں کے لیے روشن اور محفوظ کلاس رومز، نوجوانوں و خاندانوں کا ہال، افطار کے لیے جدید کچن اور لائبریری کا قیام۔",
          fa: "تجهیز صنف‌های روشن و ایمن برای کودکان، سالن جوانان و خانواده‌ها، آشپزخانه مجهز برای افطار و کتابخانه.",
          ps: "د ماشومانو لپاره روښانه درسي خونې، د ځوانانو او کورنیو هال، د روژه مات لپاره عصري پخلنځی او کتابتون.",
          so: "Qalabaynta fasallada carruurta, qolka kulanka qoysaska iyo dhallinyarada, jiko casri ah oo loogu talagalay afurka iyo munaasabadaha, iyo maktabad.",
          tr: "Çocuklar için aydınlık ve güvenli Kur'an Okulu sınıfları, gençlik ve aile buluşma salonu, iftar ve etkinlikler için yenilenmiş mutfak, kütüphane ve yönetim ofisi.",
          ku: "Amadekirina polên ronak û ewle ji bo zarokan, salona civakî ji bo malbat û ciwanan, metbexa nûjen ji bo îftaran, pirtûkxane û ofîs."
        }
      },
      {
        id: "mp_5",
        timeframe: "Fase 5",
        status: "planned",
        progress: 0,
        title: {
          nb: "Brann- & sikkerhetskontroll, skilting, møblering & åpning",
          en: "Fire & Safety Inspection, Signage, Furnishings & Opening",
          ar: "فحص السلامة من الحرائق، اللوحات، التأثيث والافتتاح الرسمي",
          ur: "فائر سیفٹی معائنہ، سائن بورڈز، فرنیشنگ اور باضابطہ افتتاح",
          fa: "بازرسی ایمنی و حریق، تابلوها، مبلمان و افتتاح رسمی",
          ps: "د اور وژنې او خوندیتوب کتنه، لوحې، فرنیچر او رسمي پرانیستنه",
          so: "Kormeerka badbaadada, calaamadaha, qalabaynta & furitaanka rasmiga ah",
          tr: "Yangın & Güvenlik Denetimi, Tabelalar, Tefrişat & Resmî Açılış",
          ku: "Kontrola ewlehiyê, tabela, raxistin û vekirina fermî"
        },
        desc: {
          nb: "Sluttkontroll av elektro, ventilasjon og brannvarsling, montering av utvendig skilt og tilgjengelig inngangsparti, sluttrapport til medlemmene og åpen dag for naboer og Harstad-samfunnet.",
          en: "Final sign-off on electrical, ventilation, and fire-alarm systems, installation of exterior signage and accessible entry, final transparent report to members, and an Open Day for Harstad neighbors.",
          ar: "الفحص النهائي للكهرباء والتهوية وأنظمة إنذار ومكافحة الحريق، تركيب اللوحات الخارجية وتجهيز المدخل الميسّر، تقديم التقرير المالي الختامي للأعضاء، وتنظيم يوم مفتوح لجيران المركز والمجتمع المحلي في هارستاد.",
          ur: "بجلی، وینٹیلیشن اور فائر الارم کی حتمی جانچ، بیرونی سائن بورڈ، ارکان کو حتمی رپورٹ اور ہارسٹاڈ کمیونٹی کے لیے اوپن ڈے۔",
          fa: "تأیید نهایی برق، تهویه و اعلام حریق، نصب تابلوی بیرونی، گزارش شفاف به اعضا و روز باز برای همسایگان هارستاد.",
          ps: "د برېښنا، هوا او اور وژنې وروستۍ کتنه، بهرنۍ لوحه، غړو ته روڼ راپور او د هارسټاد خلکو لپاره پرانیستې ورځ.",
          so: "Hubinta kama dambaysta ah ee korontada, hawo-qaadashada iyo digniinta dabka, warbixinta xubnaha iyo maalin furan oo loogu talagalay deriska Harstad.",
          tr: "Elektrik, havalandırma ve yangın alarmı son kontrolleri, dış tabela montajı, üyelere şeffaf sonuç raporu ve Harstad halkı için Açık Gün etkinliği.",
          ku: "Kontrola dawî ya elektrîk, hewa û alarma agir, rapora zelal ji bo endaman û Roja Vekirî ji bo cîranên Harstadê."
        }
      }
    ]
  };

  const DEFAULT_FUEL_STATIONS = [
    {
      id: "fs_unox_seljestad",
      brand: "Uno-X",
      name: "Uno-X Seljestad",
      address: "Seljestadveien, 9406 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Uno-X+Seljestad+Harstad",
      diesel: 28.18,
      petrol95: 25.49,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    },
    {
      id: "fs_circlek_harstad",
      brand: "Circle K",
      name: "Circle K Harstad",
      address: "Harstad Sentrum, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Circle+K+Harstad",
      diesel: 28.38,
      petrol95: 25.79,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    },
    {
      id: "fs_yx_harstad",
      brand: "YX",
      name: "YX Harstad",
      address: "Harstad, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=YX+Harstad",
      diesel: 28.38,
      petrol95: 25.69,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    },
    {
      id: "fs_st1_bergseng",
      brand: "ST1",
      name: "ST1 Bergseng",
      address: "Bergseng, 9408 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ST1+Bergseng+Harstad",
      diesel: 28.38,
      petrol95: 25.59,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    },
    {
      id: "fs_st1_asby",
      brand: "ST1",
      name: "ST1 Åsby",
      address: "Åsby, 9406 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ST1+%C3%85sby+Harstad",
      diesel: 28.13,
      petrol95: 25.39,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    },
    {
      id: "fs_circlek_kanebogen",
      brand: "Circle K",
      name: "Circle K Kanebogen",
      address: "Kanebogen, 9411 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Circle+K+Kanebogen+Harstad",
      diesel: 28.49,
      petrol95: 25.89,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    }
  ];

  function hydrateCommunityToolsDefaults(obj) {
    if (!obj || typeof obj !== "object") return obj;
    obj.settings = obj.settings || {};
    if (!Array.isArray(obj.settings.donationCampaigns) || !obj.settings.donationCampaigns.length) {
      obj.settings.donationCampaigns = JSON.parse(JSON.stringify(DEFAULT_DONATION_CAMPAIGNS));
    }
    if (!Array.isArray(obj.settings.halalPlaces) || !obj.settings.halalPlaces.length) {
      obj.settings.halalPlaces = JSON.parse(JSON.stringify(DEFAULT_HALAL_PLACES));
    } else if (!obj.settings.halalPlaces.some(h => h && (h.id === "hl_kamils" || /kamils/i.test(h.name || "")))) {
      obj.settings.halalPlaces.unshift(JSON.parse(JSON.stringify(DEFAULT_HALAL_PLACES[0])));
    }
    if (!obj.settings.janazah || typeof obj.settings.janazah !== "object") {
      obj.settings.janazah = JSON.parse(JSON.stringify(DEFAULT_JANAZAH_CONFIG));
    }
    if (!Number(obj.settings.zakatGoldNok)) obj.settings.zakatGoldNok = 950;
    if (!Number(obj.settings.zakatSilverNok)) obj.settings.zakatSilverNok = 12;
    if (!Number(obj.settings.zakatFitrNok)) obj.settings.zakatFitrNok = 120;
    if (!Array.isArray(obj.settings.deals)) obj.settings.deals = [];
    if (!obj.settings.qafUrl) obj.settings.qafUrl = "https://qaf.ai/";
    if (obj.settings.qafApiEndpoint === undefined) obj.settings.qafApiEndpoint = "";
    if (!Array.isArray(obj.settings.customEncyclopedia)) obj.settings.customEncyclopedia = [];
    if (!obj.settings.recurringDonation || typeof obj.settings.recurringDonation !== "object") {
      obj.settings.recurringDonation = {
        enabled: true,
        amounts: [100, 200, 300, 500],
        vippsRecurringUrl: "",
        vippsRecurringApiUrl: "",
        avtaleGiroKid: "",
        taxDeductibleEnabled: false
      };
    }
    if (!Array.isArray(obj.recurringPledges)) obj.recurringPledges = [];
    if (!obj.settings.contactEmails || typeof obj.settings.contactEmails !== "object") {
      obj.settings.contactEmails = {
        general: "post@norkultursenter.no",
        help: "post@norkultursenter.no",
        suggestions: "post@norkultursenter.no",
        webhookUrl: ""
      };
    }
    if (!Array.isArray(obj.settings.customLeisurePlaces)) obj.settings.customLeisurePlaces = [];
    if (!obj.settings.mosqueRenovation || typeof obj.settings.mosqueRenovation !== "object") {
      obj.settings.mosqueRenovation = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION));
    } else {
      const mr = obj.settings.mosqueRenovation;
      if (!mr.visionIntro) mr.visionIntro = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION.visionIntro));
      if (!mr.interiorDesc) mr.interiorDesc = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION.interiorDesc));
      if (!mr.exteriorDesc) mr.exteriorDesc = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION.exteriorDesc));
      if (!mr.planIntro) mr.planIntro = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION.planIntro));
      if (!Array.isArray(mr.phases) || !mr.phases.length) mr.phases = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION.phases));
    }
    if (!Array.isArray(obj.settings.fuelStations) || !obj.settings.fuelStations.length) {
      obj.settings.fuelStations = JSON.parse(JSON.stringify(DEFAULT_FUEL_STATIONS));
    }
    return obj;
  }


  const DEFAULT_NEWS_CAT_I18N = {
    general: { nb: "Generelt", en: "General", ar: "عام", ur: "عمومی", fa: "عمومی", ps: "عمومي", so: "Guud", tr: "Genel", ku: "Giştî" },
    quran: { nb: "Koranskolen", en: "Quran School", ar: "مدرسة القرآن", ur: "قرآن اسکول", fa: "مکتب قرآن", ps: "د قرآن مدرسه", so: "Dugsiga Quraanka", tr: "Kur'an Okulu", ku: "Dibistana Quranê" },
    ramadan: { nb: "Ramadan", en: "Ramadan", ar: "رمضان", ur: "رمضان", fa: "رمضان", ps: "رمضان", so: "Ramadaan", tr: "Ramazan", ku: "Remezan" },
    eid: { nb: "Høytid & Id", en: "Eid & Holidays", ar: "الأعياد", ur: "عید اور تہوار", fa: "اعیاد", ps: "اخترونه", so: "Ciidaha", tr: "Bayramlar", ku: "Cejn" },
    women: { nb: "Kvinner & Familie", en: "Women & Family", ar: "النساء والأسرة", ur: "خواتین اور خاندان", fa: "زنان و خانواده", ps: "ښځې او کورنۍ", so: "Dumarka & Qoyska", tr: "Kadın & Aile", ku: "Jin & Malbat" },
    youth: { nb: "Barn & Ungdom", en: "Children & Youth", ar: "الأطفال والشباب", ur: "بچے اور نوجوان", fa: "کودکان و جوانان", ps: "ماشومان او ځوانان", so: "Carruurta & Dhallinyarada", tr: "Çocuk & Gençlik", ku: "Zarok & Ciwan" },
    social: { nb: "Sosialt & Fellesskap", en: "Social & Community", ar: "اجتماعي", ur: "سماجی", fa: "اجتماعی", ps: "ټولنیز", so: "Bulsho", tr: "Sosyal", ku: "Civakî" },
    events: { nb: "Arrangementer", en: "Events", ar: "الفعاليات", ur: "تقریبات", fa: "برنامه‌ها", ps: "پروګرامونه", so: "Munaasabadaha", tr: "Etkinlikler", ku: "Çalakî" }
  };

  function fillMissingLangMap(targetObj, defaultObj) {
    if (!targetObj || typeof targetObj !== "object" || !defaultObj || typeof defaultObj !== "object") return;
    LANGS.forEach(l => {
      const cur = String(targetObj[l] || "").trim();
      const defVal = String(defaultObj[l] || "").trim();
      const nbVal = String(targetObj.nb || "").trim();
      const isUntranslatedFallback = (l !== "nb" && defVal && (!cur || (isRtlCode(l) && !/[\u0600-\u06FF]/.test(cur)) || (cur === nbVal && defVal !== nbVal)));
      if (isUntranslatedFallback) {
        targetObj[l] = defVal;
      } else if (!cur && defVal) {
        targetObj[l] = defVal;
      }
    });
  }

  function hydrateAllMultilingualStore(obj) {
    if (!obj || typeof obj !== "object") return obj;
    // 1. Community Section & 3 Pillars (fixes legacy localStorage/Firestore/site-data stores missing fa/ps)
    const defComm = buildDefaultCommunitySection();
    if (!obj.communitySection || typeof obj.communitySection !== "object") {
      obj.communitySection = defComm;
    } else {
      obj.communitySection.title = obj.communitySection.title || {};
      obj.communitySection.subtitle = obj.communitySection.subtitle || {};
      fillMissingLangMap(obj.communitySection.title, defComm.title);
      fillMissingLangMap(obj.communitySection.subtitle, defComm.subtitle);
      if (Array.isArray(obj.communitySection.pillars)) {
        obj.communitySection.pillars.forEach((pl, idx) => {
          const defPl = defComm.pillars.find(d => d.id === pl.id) || defComm.pillars[idx];
          if (pl && defPl) {
            pl.title = pl.title || {};
            pl.desc = pl.desc || {};
            pl.btnLabel = pl.btnLabel || {};
            fillMissingLangMap(pl.title, defPl.title);
            fillMissingLangMap(pl.desc, defPl.desc);
            fillMissingLangMap(pl.btnLabel, defPl.btnLabel);
          }
        });
      }
    }

    // 2. Settings: News Categories, Donation Campaigns, Halal Places, Janazah, Mosque Renovation
    obj.settings = obj.settings || {};
    if (Array.isArray(obj.settings.newsCategories)) {
      obj.settings.newsCategories.forEach(cat => {
        if (!cat || !cat.key) return;
        cat.labels = cat.labels || {};
        const defCat = DEFAULT_NEWS_CAT_I18N[String(cat.key).toLowerCase()];
        if (defCat) fillMissingLangMap(cat.labels, defCat);
      });
    }
    if (Array.isArray(obj.settings.donationCampaigns)) {
      obj.settings.donationCampaigns.forEach(c => {
        const defC = DEFAULT_DONATION_CAMPAIGNS.find(d => d.id === c.id);
        if (c && defC) {
          c.title = c.title || {};
          c.desc = c.desc || {};
          fillMissingLangMap(c.title, defC.title);
          fillMissingLangMap(c.desc, defC.desc);
        }
      });
    }
    if (Array.isArray(obj.settings.halalPlaces)) {
      obj.settings.halalPlaces.forEach(h => {
        const defH = DEFAULT_HALAL_PLACES.find(d => d.id === h.id || (h.name && d.name && h.name.toLowerCase() === d.name.toLowerCase()));
        if (h && defH) {
          h.desc = h.desc || {};
          fillMissingLangMap(h.desc, defH.desc);
        }
      });
    }
    if (obj.settings.janazah && typeof obj.settings.janazah === "object") {
      obj.settings.janazah.contactName = obj.settings.janazah.contactName || {};
      obj.settings.janazah.cemeteryNote = obj.settings.janazah.cemeteryNote || {};
      fillMissingLangMap(obj.settings.janazah.contactName, DEFAULT_JANAZAH_CONFIG.contactName);
      fillMissingLangMap(obj.settings.janazah.cemeteryNote, DEFAULT_JANAZAH_CONFIG.cemeteryNote);
    }
    if (obj.settings.mosqueRenovation && typeof obj.settings.mosqueRenovation === "object") {
      const mr = obj.settings.mosqueRenovation;
      ["visionIntro", "interiorDesc", "exteriorDesc", "planIntro"].forEach(k => {
        mr[k] = mr[k] || {};
        fillMissingLangMap(mr[k], DEFAULT_MOSQUE_RENOVATION[k]);
      });
      if (Array.isArray(mr.phases)) {
        mr.phases.forEach((ph, idx) => {
          const defPh = (DEFAULT_MOSQUE_RENOVATION.phases || []).find(d => d.id === ph.id) || (DEFAULT_MOSQUE_RENOVATION.phases || [])[idx];
          if (ph && defPh) {
            ph.title = ph.title || {};
            ph.desc = ph.desc || {};
            fillMissingLangMap(ph.title, defPh.title);
            fillMissingLangMap(ph.desc, defPh.desc);
          }
        });
      }
    }
    return obj;
  }

  let STORE = hydrateAllMultilingualStore(hydrateCommunityToolsDefaults(hydrateStaticPagesLangs(migrateLegacyIcons(loadStore()))));
  STORE.greetings = hydrateGreetingsLangs(STORE.greetings || DEFAULT_GREETINGS);


  function logAdminAction(actionKey, detail) {
    try {
      const sess = getCurrentAdminSession();
      const actor = (sess && (sess.displayName || sess.username)) || "admin";
      STORE.adminActivityLog = Array.isArray(STORE.adminActivityLog) ? STORE.adminActivityLog : [];
      STORE.adminActivityLog.unshift({
        ts: new Date().toISOString().replace("T", " ").slice(0, 16),
        user: actor,
        action: String(actionKey || "save"),
        detail: String(detail || "").slice(0, 120)
      });
      if (STORE.adminActivityLog.length > 25) STORE.adminActivityLog.length = 25;
    } catch {}
  }

  function renderAdminWorkspaceChrome() {
    const lang = getLang();
    const sess = getCurrentAdminSession();

    // 1. Localize Preview button & 4 tab-group titles
    const GRP_UI = {
      nb: { prev: "Forhåndsvis", content: "📰 Innhold & Publisering", programs: "🏛️ Programmer & Moské", members: "👥 Medlemmer & Kommunikasjon", gov: "⚙️ Styring & Kontroll", kpiMem: "Aktive medlemmer", kpiU15: "Trenger 15+-bekreftelse", kpiNews: "Nyheter (Utkast)", kpiDh: "Egne påminnelser", subTitle: "Velkommen", subDesc: "Du har tilgang til følgende områder:" },
      en: { prev: "Preview Site", content: "📰 Content & Publishing", programs: "🏛️ Programs & Mosque", members: "👥 Members & Communication", gov: "⚙️ Governance & Control", kpiMem: "Active Members", kpiU15: "Pending 15+ Confirm", kpiNews: "News (Drafts)", kpiDh: "Custom Dhikr", subTitle: "Welcome", subDesc: "Your granted workspace sections:" },
      ar: { prev: "معاينة الموقع", content: "📰 المحتوى والنشر", programs: "🏛️ البرامج والمرافق", members: "👥 الأعضاء والتواصل", gov: "⚙️ الإدارة والتحكم", kpiMem: "الأعضاء الفعّالون", kpiU15: "بانتظار تأكيد 15+ سنة", kpiNews: "الأخبار (المسودات)", kpiDh: "الأذكار الموسمية", subTitle: "مرحباً", subDesc: "الصلاحيات والأقسام الممنوحة لحسابك:" },
      ur: { prev: "سائٹ دیکھیں", content: "📰 مواد اور اشاعت", programs: "🏛️ پروگرامز اور مسجد", members: "👥 ارکان اور رابطہ", gov: "⚙️ انتظام اور کنٹرول", kpiMem: "فعال ارکان", kpiU15: "15+ تصدیق زیر التوا", kpiNews: "خبریں (مسودات)", kpiDh: "خصوصی اذکار", subTitle: "خوش آمدید", subDesc: "آپ کو تفویض کردہ حصے:" },
      fa: { prev: "پیش‌نمایش سایت", content: "📰 محتوا و انتشار", programs: "🏛️ برنامه‌ها و مسجد", members: "👥 اعضا و ارتباطات", gov: "⚙️ مدیریت و کنترل", kpiMem: "اعضای فعال", kpiU15: "در انتظار تأیید ۱۵+ سال", kpiNews: "اخبار (پیش‌نویس‌ها)", kpiDh: "اذکار ویژه", subTitle: "خوش آمدید", subDesc: "بخش‌های مجاز برای حساب شما:" },
      ps: { prev: "د سایټ کتنه", content: "📰 منځپانګه او خپرول", programs: "🏛️ پروګرامونه او جومات", members: "👥 غړي او اړیکې", gov: "⚙️ اداره او کنټرول", kpiMem: "فعال غړي", kpiU15: "د ۱۵+ تایید په تمه", kpiNews: "خبرونه (مسودې)", kpiDh: "ځانګړي اذکار", subTitle: "ښه راغلاست", subDesc: "ستاسو لپاره مجاز برخې:" },
      so: { prev: "Eeg Bogga", content: "📰 Waxa ku qoran & Daabacaadda", programs: "🏛️ Barnaamijyada & Masjidka", members: "👥 Xubnaha & Isgaarsiinta", gov: "⚙️ Maamulka & Xakamaynta", kpiMem: "Xubnaha Firfircoon", kpiU15: "Xaqiijin 15+ Sugaysa", kpiNews: "Wararka (Qabyo)", kpiDh: "Dikri Gaar ah", subTitle: "Soo dhawoow", subDesc: "Qaybaha laguu oggol yahay:" },
      tr: { prev: "Siteyi Önizle", content: "📰 İçerik & Yayın", programs: "🏛️ Programlar & Cami", members: "👥 Üyeler & İletişim", gov: "⚙️ Yönetim & Kontrol", kpiMem: "Aktif Üyeler", kpiU15: "15+ Onay Bekleyen", kpiNews: "Haberler (Taslak)", kpiDh: "Özel Zikirler", subTitle: "Hoş geldiniz", subDesc: "Yetkili olduğunuz bölümler:" },
      ku: { prev: "Malperê Bibîne", content: "📰 Naverok & Weşandin", programs: "🏛️ Bername & Mizgeft", members: "👥 Endam & Têkilî", gov: "⚙️ Rêveberî & Kontrol", kpiMem: "Endamên Çalak", kpiU15: "Piştrastkirina 15+", kpiNews: "Nûçe (Reşnivîs)", kpiDh: "Zikirên Taybet", subTitle: "Bi xêr hatî", subDesc: "Beşên destûrdayî ji bo te:" }
    };
    const G = GRP_UI[lang] || GRP_UI.nb;
    const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setT("lbl-admin-preview", G.prev);
    setT("adm-grp-content", G.content);
    setT("adm-grp-programs", G.programs);
    setT("adm-grp-members", G.members);
    setT("adm-grp-governance", G.gov);

    // Hide any tab group whose child tabs are all hidden (for sub-admins)
    document.querySelectorAll("#admin-tabs .admin-tab-group").forEach(grpEl => {
      const anyVis = Array.from(grpEl.querySelectorAll(".admin-tab-btn")).some(b => b.style.display !== "none");
      grpEl.style.display = anyVis ? "" : "none";
    });

    // 2. Sub-Admin Permissions Welcome Banner
    const subBanner = document.getElementById("admin-subuser-banner");
    if (subBanner) {
      if (sess && !sess.isSuperAdmin) {
        const granted = ADMIN_PERMISSION_DEFS
          .filter(d => d.group === "tabs" && hasPermission(d.key))
          .map(d => `${d.icon} ${pickLang(d.labels, lang)}`);
        subBanner.style.display = "block";
        subBanner.innerHTML = `<strong>👋 ${escapeHtml(G.subTitle)}, ${escapeHtml(sess.displayName || sess.username)}</strong> — ${escapeHtml(G.subDesc)} <span style="font-weight:700;color:#1d4e89;">${escapeHtml(granted.join(" • "))}</span>`;
      } else {
        subBanner.style.display = "none";
      }
    }

    // 3. Quick Executive KPI Strip (clickable cards jump straight to relevant tab)
    const kpiWrap = document.getElementById("admin-kpi-strip");
    if (!kpiWrap) return;
    const cards = [];
    if (hasPermission("adm-members")) {
      const activeMem = (STORE.members || []).filter(m => m.status !== "withdrawn").length;
      const u15Pending = (STORE.members || []).filter(m => m.status !== "withdrawn" && wasRegisteredBefore15(m) && !m.confirmedAfter15).length;
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-members" data-kpi-filter="active"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiMem)}</span><span class="admin-kpi-val">${activeMem}</span></div><span class="admin-kpi-ico">👥</span></button>`);
      cards.push(`<button type="button" class="admin-kpi-card ${u15Pending > 0 ? "is-alert" : ""}" data-kpi-jump="adm-members" data-kpi-filter="under15"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiU15)}</span><span class="admin-kpi-val">${u15Pending}</span></div><span class="admin-kpi-ico">${u15Pending > 0 ? "⚠️" : "✅"}</span></button>`);
    }
    if (hasPermission("adm-news")) {
      const totalNews = (STORE.news || []).length;
      const draftsCnt = (STORE.news || []).filter(n => n && (n.status === "draft" || (n.publishAt && n.publishAt > getHarstadTodayISO()))).length;
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-news"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiNews)}</span><span class="admin-kpi-val">${totalNews}${draftsCnt ? ` <small style="font-size:0.78rem;color:#b45309;">(${draftsCnt})</small>` : ""}</span></div><span class="admin-kpi-ico">📰</span></button>`);
    }
    if (hasPermission("adm-dhikr")) {
      const activeDh = (STORE.customWisdom || []).filter(d => d && d.active !== false).length;
      cards.push(`<button type="button" class="admin-kpi-card" data-kpi-jump="adm-dhikr"><div><span class="admin-kpi-lbl">${escapeHtml(G.kpiDh)}</span><span class="admin-kpi-val">${activeDh}</span></div><span class="admin-kpi-ico">✨</span></button>`);
    }
    kpiWrap.innerHTML = cards.join("");
    kpiWrap.style.display = cards.length ? "" : "none";
    kpiWrap.querySelectorAll("[data-kpi-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetTab = btn.dataset.kpiJump;
        if (btn.dataset.kpiFilter) {
          memberFilterMode = btn.dataset.kpiFilter;
        }
        const tabBtn = document.querySelector(`#admin-tabs .admin-tab-btn[data-adm-tab="${targetTab}"]`);
        if (tabBtn) tabBtn.click();
        if (targetTab === "adm-members") renderAdmMembers();
      });
    });
  }

  function saveStore(skipCloudPush) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(STORE));
    } catch (e) {
      const stFullMap = {
        nb: "Lagringsplassen i nettleseren er nesten full (store bilder/PDF). Bruk mindre bildefiler.",
        en: "Browser storage is nearly full (large images/PDF). Please use smaller files.",
        ar: "مساحة التخزين في المتصفح ممتلئة تقريباً (ملفات صور/PDF كبيرة). يُرجى استخدام ملفات أصغر.",
        so: "Kaydka biraawsarka wuu buuxsamayaa (sawirro/PDF waaweyn). Isticmaal faylal yar.",
        tr: "Tarayıcı depolama alanı dolmak üzere (büyük görsel/PDF). Daha küçük dosyalar kullanın.",
        ku: "Cihê hilanîna gerokê hema tije ye (wêne/PDF mezin). Pelên piçûktir bikar bîne.",
        ur: "براؤزر کی اسٹوریج تقریباً بھر چکی ہے (بڑی تصاویر/PDF)۔ چھوٹی فائلیں استعمال کریں۔",
        fa: "فضای ذخیره‌سازی مرورگر تقریباً پر شده است (تصاویر/PDF بزرگ). لطفاً از فایل‌های کوچک‌تر استفاده کنید.",
        ps: "د براوزر د ذخیره کولو ځای نږدې ډک دی (لوی انځورونه/PDF). مهرباني وکړئ کوچني فایلونه وکاروئ."
      };
      alert(stFullMap[getLang()] || stFullMap.nb);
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
    const localPledges = STORE.recurringPledges || [];
    STORE = {
      ...STORE,
      ...patch,
      members: localMembers,
      recurringPledges: localPledges,
      quranSchool: patch.quranSchool ? { ...(STORE.quranSchool || {}), ...patch.quranSchool } : STORE.quranSchool,
      gallery: patch.gallery ? { ...(STORE.gallery || {}), ...patch.gallery } : STORE.gallery,
      greetings: hydrateGreetingsLangs(Array.isArray(patch.greetings) ? patch.greetings : (STORE.greetings || DEFAULT_GREETINGS)),
      settings: patch.settings ? { ...(STORE.settings || {}), ...patch.settings } : STORE.settings,
      visibility: patch.visibility ? mergeVisibility(STORE.visibility, patch.visibility) : mergeVisibility(STORE.visibility),
      staticPages: patch.staticPages ? { ...(STORE.staticPages || {}), ...patch.staticPages } : STORE.staticPages
    };
    migrateLegacyIcons(STORE);
    hydrateStaticPagesLangs(STORE);
    hydrateCommunityToolsDefaults(STORE);
    hydrateAllMultilingualStore(STORE);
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
    const regAge = p.calcAgeAt(member.registeredAt || getHarstadTodayISO());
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
  function needsOverlayWatermark(src) {
    return Boolean(String(src || "").trim());
  }

  function watermarkImgHtml(src) {
    return needsOverlayWatermark(src)
      ? `<img src="images/watermark-shield.png?v=10.76" class="img-watermark" alt="" />`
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
    STORE.visibility = mergeVisibility(STORE.visibility);
    if (STORE.visibility.autoGalleryNews === false) return;
    STORE.gallery = STORE.gallery || { photos: [], videos: [] };
    STORE.gallery.photos = Array.isArray(STORE.gallery.photos) ? STORE.gallery.photos : [];

    const displayTitle = pickLang(record.title, primaryLang || getLang());
    const captionedSrc = await buildNewsGalleryCardDataUrl(
      record.image,
      displayTitle,
      record.date || "",
      primaryLang || getLang()
    );

    const captionObj = {};
    LANGS.forEach(l => {
      const t = (record.title && record.title[l]) ? String(record.title[l]).trim() : displayTitle;
      captionObj[l] = record.date ? `${t} (${record.date})` : t;
    });

    const galCat = mapNewsCatToGalleryCat(record.category);
    const existingIdx = STORE.gallery.photos.findIndex(p => p && p.sourceNewsId === record.id);
    const photoRec = {
      id: existingIdx >= 0 ? STORE.gallery.photos[existingIdx].id : ("gn_" + record.id),
      sourceNewsId: record.id,
      date: record.date || "",
      category: galCat,
      src: captionedSrc || record.image,
      cleanWatermark: true,
      visible: existingIdx >= 0 ? (STORE.gallery.photos[existingIdx].visible !== false) : (record.visible !== false),
      caption: captionObj
    };

    if (existingIdx >= 0) {
      STORE.gallery.photos[existingIdx] = photoRec;
    } else {
      STORE.gallery.photos.unshift(photoRec);
    }
  }


  // =========================================================================
  // RESILIENT MULTI-PROVIDER AUTO-TRANSLATE ENGINE FOR ALL 9 LANGUAGES
  // Providers: 1) Google Translate (gtx) -> 2) MyMemory -> 3) Lingva
  // Protects [IMG1]/[IMG2] tokens & reports any offline/partial fallback clearly
  // =========================================================================
  const API_LANG_MAP = { nb: "no", en: "en", ar: "ar", ur: "ur", fa: "fa", ps: "ps", so: "so", tr: "tr", ku: "ku" };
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
      fa: `⚠️ یادآوری: ذخیره شد، اما ترجمه خودکار برای (${codes}) در دسترس نبود؛ متن اصلی موقتاً نگه داشته شد.`,
      ps: `⚠️ یادونه: ثبت شو، خو د (${codes}) لپاره اتومات ژباړه ممکنه نه وه؛ اصلي متن په لنډمهاله توګه وساتل شو.`,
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
      if (hintLang === "ps" || /[ټډړڼځڅښږېۍ]/.test(s)) return "ps";
      if (hintLang === "ur" || /[ٹڈڑںےھ]/.test(s)) return "ur";
      if (hintLang === "fa" || (/[پچژگ]/.test(s) && !/[ٹڈڑںےھټډړڼځڅښږېۍ]/.test(s))) return "fa";
      return "ar";
    }
    if (hintLang && !isRtlCode(hintLang)) return hintLang;
    if (/[êîûÊÎÛ]|\b(ji|bo|û|bi|li|ye|ne|em|hûn)\b/i.test(s)) return "ku";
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

  const _transMemoCache = {};
  function getTransCacheKey(fromCode, toCode, txt) {
    return `${fromCode}>${toCode}::${txt.slice(0, 120)}::${txt.length}`;
  }
  function readTransCache(k) {
    if (_transMemoCache[k]) return _transMemoCache[k];
    try {
      const v = sessionStorage.getItem("nks_tr_" + sha256Hex(k).slice(0, 16));
      if (v) { _transMemoCache[k] = v; return v; }
    } catch {}
    return "";
  }
  function writeTransCache(k, val) {
    _transMemoCache[k] = val;
    try { sessionStorage.setItem("nks_tr_" + sha256Hex(k).slice(0, 16), val); } catch {}
  }

  async function translateChunkResilient(chunk, fromCode, toCode) {
    const cleanChunk = String(chunk || "");
    if (!cleanChunk.trim() || fromCode === toCode) return { ok: true, text: cleanChunk };
    const cKey = getTransCacheKey(fromCode, toCode, cleanChunk.trim());
    const cached = readTransCache(cKey);
    if (cached) return { ok: true, text: cached };

    // 1. Primary: Google Translate public endpoint (CORS-friendly, fast, all 9 languages)
    try {
      const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(fromCode)}&tl=${encodeURIComponent(toCode)}&dt=t&q=${encodeURIComponent(cleanChunk)}`;
      const gj = await fetchTransJson(gUrl, 7000);
      if (Array.isArray(gj) && Array.isArray(gj[0])) {
        const joined = gj[0].map(seg => (Array.isArray(seg) && typeof seg[0] === "string") ? seg[0] : "").join("").trim();
        if (joined) { writeTransCache(cKey, joined); return { ok: true, text: joined }; }
      }
    } catch {}

    // 2. Fallback 1: MyMemory Translation API
    try {
      const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanChunk.slice(0, 480))}&langpair=${encodeURIComponent(fromCode)}|${encodeURIComponent(toCode)}`;
      const mj = await fetchTransJson(mUrl, 6500);
      const mt = mj && mj.responseData && mj.responseData.translatedText;
      if (mt && typeof mt === "string" && mt.trim() && !/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID LANGUAGE/i.test(mt)) {
        { writeTransCache(cKey, mt.trim()); return { ok: true, text: mt.trim() }; }
      }
    } catch {}

    // 3. Fallback 2: Lingva Translate public API
    try {
      const lUrl = `https://lingva.ml/api/v1/${encodeURIComponent(fromCode)}/${encodeURIComponent(toCode)}/${encodeURIComponent(cleanChunk)}`;
      const lj = await fetchTransJson(lUrl, 6500);
      if (lj && typeof lj.translation === "string" && lj.translation.trim()) {
        { writeTransCache(cKey, lj.translation.trim()); return { ok: true, text: lj.translation.trim() }; }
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


  async function translateBatchOneLang(texts, srcLang, targetLang) {
    if (!Array.isArray(texts) || !texts.length) return { ok: true, items: [] };
    const results = texts.map(t => String(t || ""));
    const nonEmptyIndices = [];
    for (let i = 0; i < results.length; i++) {
      if (results[i].trim()) nonEmptyIndices.push(i);
    }
    if (!nonEmptyIndices.length) return { ok: true, items: results };

    const firstSample = results[nonEmptyIndices[0]];
    const effectiveSrc = detectSourceLang(firstSample, srcLang);
    if (targetLang === effectiveSrc) return { ok: true, items: results };

    const fromCode = API_LANG_MAP[effectiveSrc] || "en";
    const toCode = API_LANG_MAP[targetLang] || "en";
    const SEP = "\n§§§\n";

    // Group texts into ~1050-char batches for Google Translate (10x faster than 1-by-1)
    const batches = [];
    let curBatch = [];
    let curLen = 0;
    for (const idx of nonEmptyIndices) {
      const txt = results[idx].trim();
      const cKey = getTransCacheKey(fromCode, toCode, txt);
      const cached = readTransCache(cKey);
      if (cached) {
        results[idx] = cached;
        continue;
      }
      if (curBatch.length && (curLen + txt.length + SEP.length > 1050 || curBatch.length >= 8)) {
        batches.push(curBatch);
        curBatch = [];
        curLen = 0;
      }
      curBatch.push(idx);
      curLen += txt.length + SEP.length;
    }
    if (curBatch.length) batches.push(curBatch);

    let anySuccess = batches.length === 0;
    let anyFail = false;
    let cursor = 0;
    async function worker() {
      while (cursor < batches.length) {
        const bIndices = batches[cursor++];
        if (bIndices.length === 1) {
          const i = bIndices[0];
          const r = await translateOneLang(results[i], effectiveSrc, targetLang);
          if (r && r.ok && r.text) { results[i] = r.text; anySuccess = true; }
          else anyFail = true;
          continue;
        }
        const joined = bIndices.map(i => results[i].trim().replace(/\n+/g, " ")).join(SEP);
        let batchOk = false;
        try {
          const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(fromCode)}&tl=${encodeURIComponent(toCode)}&dt=t&q=${encodeURIComponent(joined)}`;
          const gj = await fetchTransJson(gUrl, 8500);
          if (Array.isArray(gj) && Array.isArray(gj[0])) {
            const trJoined = gj[0].map(seg => (Array.isArray(seg) && typeof seg[0] === "string") ? seg[0] : "").join("");
            const parts = trJoined.split(/\s*§{2,4}\s*/).map(s => s.trim());
            if (parts.length === bIndices.length && parts.every(Boolean)) {
              bIndices.forEach((origIdx, k) => {
                const origTxt = results[origIdx].trim();
                writeTransCache(getTransCacheKey(fromCode, toCode, origTxt), parts[k]);
                results[origIdx] = parts[k];
              });
              batchOk = true;
              anySuccess = true;
            }
          }
        } catch {}

        if (!batchOk) {
          await Promise.all(bIndices.map(async (i) => {
            const r = await translateOneLang(results[i], effectiveSrc, targetLang);
            if (r && r.ok && r.text) { results[i] = r.text; anySuccess = true; }
            else anyFail = true;
          }));
        }
      }
    }
    await Promise.all([worker(), worker(), worker()]);
    return { ok: anySuccess && !anyFail, partial: anySuccess, items: results };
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
      labels: { nb: "Nyheter & Aktiviteter", en: "News & Activities", ar: "الأخبار والأنشطة", ur: "خبریں اور سرگرمیاں", fa: "اخبار و فعالیت‌ها", ps: "خبرونه او فعالیتونه", so: "Wararka & Hawlaha", tr: "Haberler & Etkinlikler", ku: "Nûçe & Çalakî" }
    },
    {
      key: "adm-ticker", group: "tabs", icon: "📢",
      labels: { nb: "Nyhetsstripe", en: "News Ticker", ar: "شريط الأخبار المتحرك", ur: "نیوز ٹکر", fa: "نوار اخبار", ps: "د خبرونو پټۍ", so: "Xariijinta Wararka", tr: "Haber Bandı", ku: "Şerîta Nûçeyan" }
    },
    {
      key: "adm-dhikr", group: "tabs", icon: "✨",
      labels: { nb: "Dhikr & Påminnelser", en: "Dhikr & Reminders", ar: "الأذكار والتذكيرات", ur: "اذکار اور یاددہانی", fa: "اذکار و یادآوری‌ها", ps: "اذکار او یادونې", so: "Dikri & Xusuusin", tr: "Zikir & Hatırlatmalar", ku: "Zikir & Bîranîn" }
    },
    {
      key: "adm-quran", group: "tabs", icon: "📖",
      labels: { nb: "Koranskolen & Månedens Ridder", en: "Quran School & Knight of the Month", ar: "مدرسة القرآن الكريم وفارس الشهر", ur: "قرآن اسکول اور مہینے کا ستارہ", fa: "مکتب قرآن و شاگرد ممتاز ماه", ps: "د قرآن مدرسه او د میاشتې غوره زده‌کوونکی", so: "Dugsiga Quraanka", tr: "Kur'an Okulu & Ayın Öğrencisi", ku: "Dibistana Quranê" }
    },
    {
      key: "adm-gallery", group: "tabs", icon: "🖼️",
      labels: { nb: "Bilde- & Videogalleri", en: "Photo & Video Gallery", ar: "معرض الصور والفيديو", ur: "تصاویر اور ویڈیو گیلری", fa: "گالری تصاویر و ویدیو", ps: "د انځورونو او ویډیو ګالري", so: "Sawirrada & Muuqaallada", tr: "Fotoğraf & Video Galerisi", ku: "Galeriya Wêne & Vîdyo" }
    },
    {
      key: "adm-greetings", group: "tabs", icon: "💐",
      labels: { nb: "Hilsener & kondolanser", en: "Greetings & Condolences", ar: "مناسبات اجتماعية (التهاني والتعازي)", ur: "مبارکباد اور تعزیت", fa: "مناسبت‌های اجتماعی (تبریک و تسلیت)", ps: "ټولنیز مناسبتونه (مبارکي او تسلیت)", so: "Hambalyo & Tacsi", tr: "Tebrikler & Taziye", ku: "Pîrozbahî & Sersaxî" }
    },
    {
      key: "adm-members", group: "tabs", icon: "👥",
      labels: { nb: "Medlemsregister", en: "Members Registry", ar: "سجل الأعضاء", ur: "ارکان رجسٹر", fa: "ثبت اعضای مرکز", ps: "د غړو راجستر", so: "Diiwaanka Xubnaha", tr: "Üye Kayıtları", ku: "Tomara Endaman" }
    },
    {
      key: "adm-sms", group: "tabs", icon: "📲",
      labels: { nb: "Masse-SMS", en: "Bulk SMS", ar: "رسائل SMS الجماعية", ur: "گروپ ایس ایم ایس", fa: "پیامک گروهی (SMS)", ps: "ډله‌ییز SMS", so: "Fariin-wadareedka SMS", tr: "Toplu SMS", ku: "SMS a Komî" }
    },
    {
      key: "adm-community", group: "tabs", icon: "🏛️",
      labels: { nb: "Fellesskap & Seksjoner", en: "Community & Sections", ar: "نبذة المجتمع وإظهار/إخفاء الأقسام", ur: "کمیونٹی اور سیکشنز", fa: "جامعه و بخش‌ها", ps: "ټولنه او برخې", so: "Bulshada & Qaybaha", tr: "Topluluk & Bölümler", ku: "Civak & Beş" }
    },
    {
      key: "adm-settings", group: "tabs", icon: "⚙️",
      labels: { nb: "Konstanter, Styre & Donasjoner", en: "Constants, Board & Donations", ar: "الثوابت ومجلس الإدارة وبيانات التبرع", ur: "ترتیبات، بورڈ اور عطیات", fa: "ثوابت، هیئت مدیره و کمک‌ها", ps: "ترتیبات، پلاوی او مرستې", so: "Goobta, Guddiga & Tabaruca", tr: "Sabitler, Yönetim & Bağış", ku: "Sabît, Deste & Bexş" }
    },
    {
      key: "tool-firebase", group: "tools", icon: "☁️",
      labels: { nb: "Manuell Firebase-synkronisering", en: "Manual Firebase Cloud Sync", ar: "مزامنة Firebase السحابية اليدوية", ur: "دستی Firebase ہم آہنگی", fa: "همگام‌سازی دستی Firebase", ps: "د Firebase لاسي همغږي", so: "Mideynta Firebase", tr: "Manuel Firebase Eşitleme", ku: "Hevdemkirina Firebase" }
    },
    {
      key: "tool-export", group: "tools", icon: "💾",
      labels: { nb: "Eksporter sikkerhetskopi (site-data.js)", en: "Export Backup (site-data.js)", ar: "تصدير النسخة الاحتياطية (site-data.js)", ur: "بیک اپ ایکسپورٹ (site-data.js)", fa: "خروجی پشتیبان (site-data.js)", ps: "د بیک اپ صادرول (site-data.js)", so: "Dhoofi kaydka (site-data.js)", tr: "Yedek Dışa Aktar (site-data.js)", ku: "Kopiya Parastinê (site-data.js)" }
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

  function touchAdminSessionActivity() {
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "1") {
      try { sessionStorage.setItem(ADMIN_LAST_ACTIVE_KEY, String(Date.now())); } catch {}
    }
  }

  function clearAdminSessionStorage() {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      sessionStorage.removeItem(ADMIN_USER_SESSION_KEY);
      sessionStorage.removeItem(ADMIN_LAST_ACTIVE_KEY);
    } catch {}
  }

  function getLoginLockState() {
    try {
      const raw = localStorage.getItem(ADMIN_LOCK_KEY);
      if (!raw) return { fails: 0, lockedUntil: 0 };
      const st = JSON.parse(raw);
      return { fails: Number(st.fails) || 0, lockedUntil: Number(st.lockedUntil) || 0 };
    } catch { return { fails: 0, lockedUntil: 0 }; }
  }

  function recordFailedLoginAttempt() {
    const st = getLoginLockState();
    const now = Date.now();
    const fails = (st.lockedUntil && now > st.lockedUntil) ? 1 : (st.fails + 1);
    const lockedUntil = fails >= ADMIN_MAX_FAILED_ATTEMPTS ? (now + ADMIN_LOCKOUT_MS) : 0;
    try { localStorage.setItem(ADMIN_LOCK_KEY, JSON.stringify({ fails, lockedUntil })); } catch {}
    return { fails, lockedUntil };
  }

  function resetFailedLoginAttempts() {
    try { localStorage.removeItem(ADMIN_LOCK_KEY); } catch {}
  }

  function getCurrentAdminSession() {
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) !== "1") return null;
    const lastTs = Number(sessionStorage.getItem(ADMIN_LAST_ACTIVE_KEY) || "0");
    if (lastTs > 0 && (Date.now() - lastTs) > ADMIN_IDLE_TIMEOUT_MS) {
      clearAdminSessionStorage();
      return null;
    }
    try {
      const raw = sessionStorage.getItem(ADMIN_USER_SESSION_KEY);
      if (!raw) {
        // Legacy active session defaults to Super-Admin "admin"
        return { username: "admin", displayName: "admin", isSuperAdmin: true, permissions: [...ALL_DELEGATABLE_KEYS, "adm-display", "adm-users"] };
      }
      const sess = JSON.parse(raw);
      if (!sess || !sess.username) return null;
      if (sess.isSuperAdmin || String(sess.username).toLowerCase() === "admin") {
        return { username: "admin", displayName: "admin", isSuperAdmin: true, permissions: [...ALL_DELEGATABLE_KEYS, "adm-display", "adm-users"] };
      }
      // Re-verify sub-user dynamically against STORE so revoked/edited permissions apply immediately
      const liveUser = getAdminUsers().find(u => u && String(u.username || "").toLowerCase() === String(sess.username).toLowerCase());
      if (!liveUser || liveUser.active === false) {
        clearAdminSessionStorage();
        return null;
      }
      return {
        username: liveUser.username,
        displayName: liveUser.displayName || liveUser.username,
        isSuperAdmin: false,
        permissions: Array.isArray(liveUser.permissions) ? liveUser.permissions.filter(k => k !== "adm-users" && k !== "adm-display") : []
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
    if (permKey === "adm-users" || permKey === "adm-display") return false;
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
      ur: "مرکزی منتظم", fa: "مدیر ارشد", ps: "اصلي مدیر", so: "Maamulaha Guud", tr: "Ana Yönetici", ku: "Rêveberê Sereke"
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
      date: getHarstadTodayISO(),
      status: "published",
      publishAt: "",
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
    d.status = item.status === "draft" ? "draft" : "published";
    d.publishAt = item.publishAt || "";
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
    const stEl = document.getElementById("adm-news-status-sel");
    const pubAtEl = document.getElementById("adm-news-publish-at");
    if (stEl) newsDraft.status = stEl.value;
    if (pubAtEl) newsDraft.publishAt = pubAtEl.value;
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
        fa: "همگام‌سازی همه با Firebase",
        ps: "ټول له Firebase سره همغږي کړئ",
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
        fa: "نسخه پشتیبان (site-data.js)",
        ps: "بیک اپ (site-data.js)",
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
        fa: "💐 مناسبت‌های اجتماعی",
        ps: "💐 ټولنیزې مناسبتونه",
        so: "💐 Hambalyo & Tacsi",
        tr: "💐 Tebrikler & Taziye",
        ku: "💐 Pîrozbahî & Sersaxî"
      };
      admGrTabBtn.textContent = grTabMap[lang] || grTabMap.nb;
    }
    const admDispTabBtn = document.getElementById("adm-tab-display-btn") || document.querySelector('[data-adm-tab="adm-display"]');
    if (admDispTabBtn) {
      const dispTabMap = {
        nb: "👁️ Visning & innhold",
        en: "👁️ Display & Visibility",
        ar: "👁️ العرض والظهور",
        ur: "👁️ ڈسپلے اور ظہور",
        fa: "👁️ نمایش و محتوا",
        ps: "👁️ ښکارېدل او منځپانګه",
        so: "👁️ Muuqashada & Waxa Muuqda",
        tr: "👁️ Görünürlük & Gösterim",
        ku: "👁️ Xuyabûn û Nîşandan"
      };
      admDispTabBtn.textContent = dispTabMap[lang] || dispTabMap.nb;
    }
    const admUsrTabBtn = document.getElementById("adm-tab-users-btn") || document.querySelector('[data-adm-tab="adm-users"]');
    if (admUsrTabBtn) {
      const usrTabMap = {
        nb: "👤 Brukere & tilgang",
        en: "👤 Users & Permissions",
        ar: "👤 المستخدمون والصلاحيات",
        ur: "👤 صارفین اور اختیارات",
        fa: "👤 کاربران و صلاحیت‌ها",
        ps: "👤 کاروونکي او واکونه",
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
    renderAdminWorkspaceChrome();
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
    if (isSuperAdmin()) { renderAdmDisplay(); renderAdmUsers(); }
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

    const DH_I18N = {
      nb: {
        head: "Administrer egne & sesongbaserte dhikr/påminnelser (f.eks. Ramadan)",
        info: `Nettstedet har ${builtinCount} innebygde påminnelser som bytter rolig hvert ${curSec}. sekund. Legg til egne sesongpåminnelser (f.eks. Ramadan) med start- og sluttdato.`,
        secLbl: "Bytteintervall (sekunder – rolig overgang)",
        arLbl: "Arabisk vers / dhikr-tekst",
        seasonLbl: "Sesong / merkelapp (f.eks. Ramadan Mubarak)",
        refLbl: "Kilde / referanse",
        txtLbl: "Påminnelsestekst / forklaring",
        startLbl: "Vis fra dato (valgfritt)",
        endLbl: "Vis til dato (valgfritt)",
        prioLbl: "Vis kun sesongens påminnelser i denne perioden (f.eks. under Ramadan)",
        saveSpeed: "Lagre intervall",
        saveItem: "Lagre påminnelse",
        newItem: "+ Ny påminnelse",
        listHead: "Egne / planlagte påminnelser"
      },
      en: {
        head: "Manage Custom & Seasonal Dhikr / Reminders (e.g. Ramadan)",
        info: `The site includes ${builtinCount} built-in reminders rotating calmly every ${curSec} seconds. Add custom seasonal reminders with start/end dates.`,
        secLbl: "Rotation Interval (seconds – calm fade)",
        arLbl: "Arabic Ayah / Dhikr Text",
        seasonLbl: "Season / Tag (e.g. Ramadan Mubarak)",
        refLbl: "Source / Reference",
        txtLbl: "Reminder Text / Meaning",
        startLbl: "Display From Date (optional)",
        endLbl: "Display Until Date (optional)",
        prioLbl: "Show ONLY this season's reminders during its period (seasonal priority)",
        saveSpeed: "Save Interval",
        saveItem: "Save Dhikr / Reminder",
        newItem: "+ New Reminder",
        listHead: "Custom / Scheduled Reminders"
      },
      ar: {
        head: "إدارة الأذكار والتذكيرات الموسمية (مثلاً: رمضان، رجب، العشر الأواخر)",
        info: `يحتوي الموقع على ${builtinCount} تذكيراً جاهزاً تتبدل عشوائياً بهدوء كل ${curSec} ثانية. يمكنك إضافة أذكار مخصصة وتحديد تاريخ بداية ونهاية عرضها (مثل شهر رمضان المبارك).`,
        secLbl: "مدة التغيير العشوائي الهادئ (ثانية)",
        arLbl: "نص الآية أو الذكر بالعربية",
        seasonLbl: "عنوان الموسم / الوسم (مثلاً: رمضان المبارك)",
        refLbl: "المصدر / المرجع",
        txtLbl: "نص التذكير / الشرح",
        startLbl: "بداية العرض (اختياري)",
        endLbl: "نهاية العرض (اختياري)",
        prioLbl: "عرض أذكار هذا الموسم فقط خلال فترته (أولوية موسمية كرمضان)",
        saveSpeed: "حفظ المدة",
        saveItem: "حفظ الذكر / التذكير",
        newItem: "+ ذكر جديد",
        listHead: "الأذكار والتذكيرات المخصصة المضافة"
      },
      ur: {
        head: "موسمی اذکار اور یاددہانی کا انتظام (مثلاً رمضان)",
        info: `ویب سائٹ میں ${builtinCount} پہلے سے موجود اذکار ہیں جو ہر ${curSec} سیکنڈ بعد تبدیل ہوتے ہیں۔ آپ تاریخوں کے ساتھ نئے اذکار شامل کر سکتے ہیں۔`,
        secLbl: "تبدیلی کا وقفہ (سیکنڈ)",
        arLbl: "عربی آیت / ذکر",
        seasonLbl: "موسم / عنوان (مثلاً رمضان مبارک)",
        refLbl: "حوالہ / ماخذ",
        txtLbl: "یاددہانی کا متن / مفہوم",
        startLbl: "شروع کی تاریخ (اختیاری)",
        endLbl: "اختتام کی تاریخ (اختیاری)",
        prioLbl: "اس مدت کے دوران صرف اس موسم کے اذکار دکھائیں",
        saveSpeed: "وقفہ محفوظ کریں",
        saveItem: "ذکر محفوظ کریں",
        newItem: "+ نیا ذکر",
        listHead: "شامل کردہ خصوصی اذکار"
      },
      fa: {
        head: "مدیریت اذکار و یادآوری‌های فصلی (مثلاً رمضان)",
        info: `وب‌سایت دارای ${builtinCount} ذکر آماده است که هر ${curSec} ثانیه تغییر می‌کنند. می‌توانید اذکار ویژه با تاریخ شروع و پایان اضافه کنید.`,
        secLbl: "فاصله تغییر (ثانیه)",
        arLbl: "آیه یا ذکر عربی",
        seasonLbl: "موسم / عنوان (مثلاً رمضان مبارک)",
        refLbl: "مرجع / منبع",
        txtLbl: "متن یادآوری / ترجمه",
        startLbl: "تاریخ شروع (اختیاری)",
        endLbl: "تاریخ پایان (اختیاری)",
        prioLbl: "در این بازه فقط اذکار این موسم نمایش داده شود",
        saveSpeed: "ذخیره فاصله زمانی",
        saveItem: "ذخیره ذکر",
        newItem: "+ ذکر جدید",
        listHead: "اذکار ویژه ثبت‌شده"
      },
      ps: {
        head: "د موسمي اذکارو او یادونو مدیریت (لکه رمضان)",
        info: `په ویب‌سایټ کې ${builtinCount} چمتو اذکار شته چې هر ${curSec} ثانیې وروسته بدلېږي. تاسو کولی شئ د نېټې سره نوي اذکار زیات کړئ.`,
        secLbl: "د بدلون وخت (ثانیې)",
        arLbl: "عربي آیت / ذکر",
        seasonLbl: "موسم / سرلیک (لکه رمضان مبارک)",
        refLbl: "سرچینه / مرجع",
        txtLbl: "د یادونې متن / ژباړه",
        startLbl: "د پیل نېټه (اختیاري)",
        endLbl: "د پای نېټه (اختیاري)",
        prioLbl: "په دې موده کې یوازې د دې موسم اذکار وښایاست",
        saveSpeed: "وخت ثبت کړئ",
        saveItem: "ذکر ثبت کړئ",
        newItem: "+ نوی ذکر",
        listHead: "اضافه شوي ځانګړي اذکار"
      },
      so: {
        head: "Maamul Dikriga & Xusuusinta Xilliyada (tusaale Ramadaan)",
        info: `Boggu wuxuu leeyahay ${builtinCount} xusuusin oo isbeddelaya ${curSec} ilbiriqsi kasta. Ku dar xusuusin gaar ah oo leh taariikh bilow iyo dhammaad.`,
        secLbl: "Waqtiga isbeddelka (ilbiriqsi)",
        arLbl: "Aayadda / Dikriga Carabiga",
        seasonLbl: "Xilliga / Calaamadda (tusaale Ramadaan)",
        refLbl: "Isha / Tixraaca",
        txtLbl: "Qoraalka xusuusinta",
        startLbl: "Laga bilaabo (ikhtiyaari)",
        endLbl: "Ilaa taariikhda (ikhtiyaari)",
        prioLbl: "Muuji oo keliya xusuusinta xilligan inta uu socdo",
        saveSpeed: "Kaydi waqtiga",
        saveItem: "Kaydi xusuusinta",
        newItem: "+ Xusuusin cusub",
        listHead: "Xusuusinta gaarka ah ee lagu daray"
      },
      tr: {
        head: "Özel & Mevsimlik Zikir / Hatırlatmaları Yönet (ör. Ramazan)",
        info: `Sitede her ${curSec} saniyede bir sakinçe değişen ${builtinCount} hazır hatırlatma bulunur. Başlangıç/bitiş tarihli özel hatırlatmalar ekleyebilirsiniz.`,
        secLbl: "Değişim Aralığı (saniye)",
        arLbl: "Arapça Ayet / Zikir Metni",
        seasonLbl: "Dönem / Etiket (ör. Ramazan Mübarek)",
        refLbl: "Kaynak / Referans",
        txtLbl: "Hatırlatma Metni / Anlamı",
        startLbl: "Başlangıç Tarihi (isteğe bağlı)",
        endLbl: "Bitiş Tarihi (isteğe bağlı)",
        prioLbl: "Bu dönemde yalnızca döneme özel hatırlatmaları göster",
        saveSpeed: "Aralığı Kaydet",
        saveItem: "Zikri Kaydet",
        newItem: "+ Yeni Hatırlatma",
        listHead: "Eklenen Özel Hatırlatmalar"
      },
      ku: {
        head: "Birêvebirina Zikir û Bîranînên Demsalî (mînak Remezan)",
        info: `Malper ${builtinCount} bîranînên amade hene ku her ${curSec} çirkeyan diguherin. Hûn dikarin zikirên taybet bi dîroka destpêk û dawiyê zêde bikin.`,
        secLbl: "Navbera guherînê (çirke)",
        arLbl: "Nivîsa Erebî ya Ayet / Zikirê",
        seasonLbl: "Demsal / Nîşan (mînak Remezan Pîroz)",
        refLbl: "Çavkanî / Referans",
        txtLbl: "Nivîsa bîranînê / wate",
        startLbl: "Ji dîroka (bijarte)",
        endLbl: "Heta dîroka (bijarte)",
        prioLbl: "Di vê demê de tenê bîranînên vê demsalê nîşan bide",
        saveSpeed: "Navberê tomar bike",
        saveItem: "Bîranînê tomar bike",
        newItem: "+ Bîranîna nû",
        listHead: "Bîranînên taybet ên zêdekirî"
      }
    };
    const L = DH_I18N[lang] || DH_I18N.nb;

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
        <td style="text-align:center;">${isSuperAdmin() ? `<input type="checkbox" class="adm-vis-chk adm-vis-dh-chk" data-id="${d.id}" ${d.active ? "checked" : ""} title="👁️" />` : (d.active ? "✅" : "⏸️")}</td>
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

      <div class="lang-readiness-bar" id="adm-dh-lang-bar"></div>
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

    function updateDhLangReadiness() {
      const bar = document.getElementById("adm-dh-lang-bar");
      if (!bar) return;
      const doneCnt = LANGS.filter(l => {
        const el = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`);
        return el && el.value.trim().length > 0;
      }).length;
      const lbl = lang === "ar" ? `اكتمال اللغات (${doneCnt}/9):` : (lang === "en" ? `Languages Ready (${doneCnt}/9):` : `Språk klare (${doneCnt}/9):`);
      bar.innerHTML = `<span>🌐 ${escapeHtml(lbl)}</span>` + LANGS.map(l => {
        const el = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`);
        const ok = el && el.value.trim().length > 0;
        return `<button type="button" class="lang-ready-pill ${ok ? "is-done" : ""}" data-dh-focus="${l}">${ok ? "✓" : "•"} ${l.toUpperCase()}</button>`;
      }).join("");
      bar.querySelectorAll("[data-dh-focus]").forEach(btn => btn.addEventListener("click", () => {
        const inp = box.querySelector(`.adm-dh-txt[data-lang="${btn.dataset.dhFocus}"]`);
        if (inp) { const det = inp.closest("details"); if (det) det.open = true; inp.focus(); }
      }));
    }
    updateDhLangReadiness();
    box.querySelectorAll(".adm-dh-txt").forEach(el => el.addEventListener("input", updateDhLangReadiness));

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
    box.querySelectorAll(".adm-vis-dh-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const it = STORE.customWisdom.find(x => x.id === chk.dataset.id);
      if (it) { it.active = chk.checked; saveStore(); renderAdmDhikr(); renderAdmDisplay(); }
    }));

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
    const superCanVis = isSuperAdmin();
    const newsListHtml = sortedAdmNews.map(n => `
      <tr style="${n.visible === false ? "opacity:0.55;background:#f8fafc;" : ""}">
        ${superCanVis ? `<td style="text-align:center;"><input type="checkbox" class="adm-vis-chk adm-vis-news-chk" data-id="${n.id}" ${n.visible !== false ? "checked" : ""} title="👁️" /></td>` : ""}
        <td><img src="${escapeHtml(safeMediaUrl(n.image, "images/mosque-exterior.jpg"))}" style="width:54px;height:36px;object-fit:cover;border-radius:6px;" /></td>
        <td style="white-space:normal;min-width:190px;"><strong>${escapeHtml(pickLang(n.title, lang))}</strong>${n.status === "draft" ? ` <span class="news-status-draft">📝 Draft</span>` : (n.publishAt && n.publishAt > getHarstadTodayISO() ? ` <span class="news-status-sched">⏰ ${escapeHtml(n.publishAt)}</span>` : "")}</td>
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
          <input type="date" id="adm-news-date" class="form-control" value="${escapeHtml(newsDraft.date || getHarstadTodayISO())}" />
        </div>
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label>${lang === "ar" ? "حالة النشر" : (lang === "en" ? "Publish Status" : "Publiseringsstatus")}</label>
          <select id="adm-news-status-sel" class="form-control">
            <option value="published" ${newsDraft.status !== "draft" ? "selected" : ""}>✅ ${lang === "ar" ? "منشور على الموقع" : (lang === "en" ? "Published (Live)" : "Publisert")}</option>
            <option value="draft" ${newsDraft.status === "draft" ? "selected" : ""}>📝 ${lang === "ar" ? "مسودة (مخفي عن الزوار)" : (lang === "en" ? "Draft (Hidden)" : "Utkast (Skjult)")}</option>
          </select>
        </div>
        <div class="form-group">
          <label>${lang === "ar" ? "جدولة النشر التلقائي (اختياري)" : (lang === "en" ? "Schedule Auto-Publish Date (Optional)" : "Planlagt publiseringsdato (valgfritt)")}</label>
          <input type="date" id="adm-news-publish-at" class="form-control" value="${escapeHtml(newsDraft.publishAt || "")}" />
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

      <div class="lang-readiness-bar" id="adm-news-lang-bar"></div>
      ${langInputs}

      <div id="adm-news-preview-wrap" class="adm-preview-box" style="display:none;"></div>
      <div id="adm-news-status" class="alert-box alert-success" style="display:none;"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="btn btn-primary" id="adm-news-save">${escapeHtml(tAdm("btnPublish"))}</button>
        <button type="button" class="btn btn-outline" id="adm-news-live-preview">👁️ ${lang === "ar" ? "معاينة قبل النشر" : (lang === "en" ? "Preview Card" : "Forhåndsvis kort")}</button>
      </div>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("publishedNewsHead"))}</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr>${superCanVis ? "<th>👁️</th>" : ""}<th>Img</th><th>${escapeHtml(tAdm("lblTitle"))}</th><th>${escapeHtml(tAdm("lblCat"))}</th><th>${escapeHtml(tAdm("lblDate"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${newsListHtml}</tbody>
        </table>
      </div>
    `;

    // Helper functions to update ONLY media previews without touching any typed text or date!
    function renderCoverPreview() {
      const wrap = document.getElementById("adm-news-cover-preview");
      if (!wrap) return;
      wrap.innerHTML = draftCoverImg
        ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${escapeHtml(safeMediaUrl(draftCoverImg, "images/mosque-exterior.jpg"))}" style="width:130px;height:80px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-clear-cover" class="btn btn-danger btn-sm" style="padding:2px 8px;">&times;</button></div>`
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
          <img src="${escapeHtml(safeMediaUrl(src, "images/mosque-exterior.jpg"))}" style="width:92px;height:62px;object-fit:cover;border-radius:6px;" />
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
    function updateNewsLangReadiness() {
      const bar = document.getElementById("adm-news-lang-bar");
      if (!bar) return;
      const doneCnt = LANGS.filter(l => (newsDraft.title[l] || "").trim().length > 0).length;
      const lbl = lang === "ar" ? `اكتمال اللغات (${doneCnt}/9):` : (lang === "en" ? `Languages Ready (${doneCnt}/9):` : `Språk klare (${doneCnt}/9):`);
      bar.innerHTML = `<span>🌐 ${escapeHtml(lbl)}</span>` + LANGS.map(l => {
        const ok = (newsDraft.title[l] || "").trim().length > 0;
        return `<button type="button" class="lang-ready-pill ${ok ? "is-done" : ""}" data-focus-lang="${l}">${ok ? "✓" : "•"} ${l.toUpperCase()}</button>`;
      }).join("");
      bar.querySelectorAll("[data-focus-lang]").forEach(btn => {
        btn.addEventListener("click", () => {
          const inp = box.querySelector(`.adm-news-title[data-lang="${btn.dataset.focusLang}"]`);
          if (inp) {
            const det = inp.closest("details");
            if (det) det.open = true;
            inp.focus();
          }
        });
      });
    }
    updateNewsLangReadiness();

    const prevBtn = document.getElementById("adm-news-live-preview");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        captureNewsDraftFromDom();
        const wrap = document.getElementById("adm-news-preview-wrap");
        if (!wrap) return;
        if (wrap.style.display === "block") { wrap.style.display = "none"; return; }
        const pTitle = (newsDraft.title[lang] || "").trim() || "—";
        const pExc = (newsDraft.excerpt[lang] || "").trim() || (newsDraft.body[lang] || "").trim().slice(0, 140);
        const pImg = safeMediaUrl(draftCoverImg || "images/mosque-exterior.jpg");
        wrap.style.display = "block";
        wrap.innerHTML = `
          <div style="font-size:0.78rem;font-weight:800;color:#8a6116;margin-bottom:8px;">👁️ ${lang === "ar" ? "معاينة بطاقة الخبر كما ستظهر للزوار:" : "Live Card Preview:"}</div>
          <article class="news-card" style="max-width:360px;">
            <div class="news-thumb-wrap">
              <img src="${escapeHtml(pImg)}" class="news-thumb" alt="" />
              ${watermarkImgHtml(pImg, draftCoverClean)}
              <span class="news-cat-tag">${escapeHtml(newsDraft.category || "general")}</span>
            </div>
            <div class="news-body">
              <div class="news-meta"><span class="date-with-ico"><img src="images/icon-calendar.png?v=10.76" class="date-ico-inline" alt="" /><span>${escapeHtml(newsDraft.date || getHarstadTodayISO())}</span></span></div>
              <h3 class="news-card-title">${escapeHtml(pTitle)}</h3>
              <p class="news-card-excerpt">${escapeHtml(pExc)}</p>
            </div>
          </article>`;
      });
    }

    const catEl = document.getElementById("adm-news-cat");
    const dateEl = document.getElementById("adm-news-date");
    const stSelEl = document.getElementById("adm-news-status-sel");
    const pubAtEl = document.getElementById("adm-news-publish-at");
    if (catEl) catEl.addEventListener("change", () => { newsDraft.category = catEl.value; });
    if (dateEl) dateEl.addEventListener("change", () => { newsDraft.date = dateEl.value; });
    if (stSelEl) stSelEl.addEventListener("change", () => { newsDraft.status = stSelEl.value; });
    if (pubAtEl) pubAtEl.addEventListener("change", () => { newsDraft.publishAt = pubAtEl.value; });
    box.querySelectorAll(".adm-news-title").forEach(el => {
      el.addEventListener("input", () => { newsDraft.title[el.dataset.lang] = el.value; updateNewsLangReadiness(); });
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
      const existingNewsRef = editingNewsId ? STORE.news.find(n => n.id === editingNewsId) : null;
      const record = {
        id: editingNewsId || ("n_" + Date.now()),
        visible: existingNewsRef ? (existingNewsRef.visible !== false) : true,
        status: newsDraft.status === "draft" ? "draft" : "published",
        publishAt: newsDraft.publishAt || "",
        category: newsDraft.category || "general",
        date: newsDraft.date || getHarstadTodayISO(),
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
      await syncNewsPhotoToGallery(record, srcLang);

      editingNewsId = null;
      newsDraft = createEmptyNewsDraft();
      draftCoverImg = "";
      draftCoverClean = false;
      draftInlineImgs = [];
      draftInlineCleanFlags = [];
      draftPdfUrl = "";
      draftPdfName = "";
      logAdminAction("news_save", pickLang(record.title, "nb") || record.id);
      saveStore();
      renderAdminWorkspaceChrome();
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

    box.querySelectorAll(".adm-vis-news-chk").forEach(chk => {
      chk.addEventListener("change", () => {
        if (!isSuperAdmin()) return;
        const item = (STORE.news || []).find(n => n.id === chk.dataset.id);
        if (item) {
          item.visible = chk.checked;
          saveStore();
          const tr = chk.closest("tr");
          if (tr) { tr.style.opacity = chk.checked ? "" : "0.55"; tr.style.background = chk.checked ? "" : "#f8fafc"; }
          renderAdmDisplay();
        }
      });
    });

    box.querySelectorAll(".adm-del-news").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        STORE.news = STORE.news.filter(n => n.id !== btn.dataset.id);
        if (STORE.gallery && Array.isArray(STORE.gallery.photos)) {
          STORE.gallery.photos = STORE.gallery.photos.filter(p => !p || p.sourceNewsId !== btn.dataset.id);
        }
        saveStore();
        renderAdmNews();
      });
    });
  }

  // ---- TAB 2: NEWS TICKER (Edit + Duration + Auto-Translate across ALL 9 languages) ----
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
      fa: {
        checkbox: "🚨 خبر مهم (متن سرخ برجسته و چشمک‌زن)",
        badge: "🚨 خبر مهم",
        toggleTitle: "تغییر وضعیت مهم / عادی"
      },
      ps: {
        checkbox: "🚨 مهم خبر (سور ځلیدونکی متن)",
        badge: "🚨 مهم خبر",
        toggleTitle: "د مهم / عادي حالت بدلول"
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
        <td style="text-align:center;">${isSuperAdmin() ? `<input type="checkbox" class="adm-vis-chk adm-vis-tk-chk" data-id="${tk.id}" ${tk.active ? "checked" : ""} title="👁️" />` : (tk.active ? "✅" : "⏸️")}</td>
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

    const TK_BTN_I18N = {
      nb: { saveEdit: "💾 Lagre endring i stripe", cancel: "Avbryt / Ny" },
      en: { saveEdit: "💾 Save Ticker Changes", cancel: "Cancel / New" },
      ar: { saveEdit: "💾 حفظ تعديل الخبر في الشريط", cancel: "إلغاء التعديل / خبر جديد" },
      ur: { saveEdit: "💾 ٹکر تبدیلی محفوظ کریں", cancel: "منسوخ / نیا" },
      fa: { saveEdit: "💾 ذخیره ویرایش نوار اخبار", cancel: "انصراف / جدید" },
      ps: { saveEdit: "💾 د خبرونو پټۍ بدلون ثبتول", cancel: "لغوه / نوی" },
      so: { saveEdit: "💾 Kaydi isbeddelka", cancel: "Jooji / Cusub" },
      tr: { saveEdit: "💾 Bant Değişikliğini Kaydet", cancel: "İptal / Yeni" },
      ku: { saveEdit: "💾 Guhertinê tomar bike", cancel: "Betal / Nû" }
    };
    const tkBtn = TK_BTN_I18N[lang] || TK_BTN_I18N.nb;
    const saveLbl = editTk ? tkBtn.saveEdit : tMain("btnSave");
    const cancelLbl = tkBtn.cancel;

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
          <input type="date" id="adm-tk-start" class="form-control" value="${escapeHtml((editTk && editTk.startDate) || getHarstadTodayISO())}" />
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

    box.querySelectorAll(".adm-vis-tk-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const item = STORE.ticker.find(t => t.id === chk.dataset.id);
      if (item) { item.active = chk.checked; saveStore(); renderAdmTicker(); renderAdmDisplay(); }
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

    const QS_ADM_I18N = {
      nb: { nameNote: "Barnets navn (beholdes nøyaktig slik det skrives, uten oversettelse)", archHead: "🏅 Arkiv – Tidligere månedens riddere", editArchHead: "✏️ Rediger arkivert ridder", cancel: "Avbryt", saveArch: "💾 Lagre endring", emptyArch: "Ingen arkiverte riddere ennå." },
      en: { nameNote: "Child's Name (kept verbatim as typed, without translation)", archHead: "🏅 Archive – Previous Knights of the Month", editArchHead: "✏️ Edit Archived Knight", cancel: "Cancel", saveArch: "💾 Save Changes", emptyArch: "No archived knights yet." },
      ar: { nameNote: "اسم الطفل (يُحفظ كما يُكتب بالعربية أو اللاتينية دون ترجمة)", archHead: "🏅 أرشيف فرسان الشهر السابقين", editArchHead: "✏️ تعديل بيانات فارس في الأرشيف", cancel: "إلغاء", saveArch: "💾 حفظ تعديل الأرشيف", emptyArch: "لا يوجد عناصر في أرشيف فرسان الشهر حالياً." },
      ur: { nameNote: "بچے کا نام (بغیر ترجمے کے ہو بہو محفوظ ہوگا)", archHead: "🏅 گزشتہ مہینوں کے ستاروں کا آرکائیو", editArchHead: "✏️ آرکائیو ریکارڈ میں ترمیم", cancel: "منسوخ", saveArch: "💾 تبدیلی محفوظ کریں", emptyArch: "ابھی کوئی آرکائیو ریکارڈ نہیں ہے۔" },
      fa: { nameNote: "نام کودک (دقیقاً بدون ترجمه ذخیره می‌شود)", archHead: "🏅 آرشیف شاگردان ممتاز ماه‌های گذشته", editArchHead: "✏️ ویرایش رکورد آرشیف", cancel: "انصراف", saveArch: "💾 ذخیره تغییرات", emptyArch: "هنوز رکوردی در آرشیف ثبت نشده است." },
      ps: { nameNote: "د ماشوم نوم (بې له ژباړې دقیقاً ثبتېږي)", archHead: "🏅 د تېرو میاشتو د غوره زده‌کوونکو آرشیف", editArchHead: "✏️ د آرشیف ریکارډ سمول", cancel: "لغوه", saveArch: "💾 بدلونونه ثبتول", emptyArch: "تر اوسه په آرشیف کې کوم ریکارډ نشته." },
      so: { nameNote: "Magaca ilmaha (sida loo qoray ayaa loo hayaa, tarjumaad la'aan)", archHead: "🏅 Kaydka – Geesiyaashii bilihii hore", editArchHead: "✏️ Wax ka beddel kaydka", cancel: "Jooji", saveArch: "💾 Kaydi isbeddelka", emptyArch: "Weli wax kayd ah kuma jiraan." },
      tr: { nameNote: "Öğrencinin Adı (çevrilmeden yazıldığı gibi korunur)", archHead: "🏅 Arşiv – Önceki Ayın Örnek Öğrencileri", editArchHead: "✏️ Arşiv Kaydını Düzenle", cancel: "İptal", saveArch: "💾 Değişikliği Kaydet", emptyArch: "Henüz arşiv kaydı yok." },
      ku: { nameNote: "Navê zarokî (bê wergerandin wek hatiye nivîsandin tê parastin)", archHead: "🏅 Arşîv – Xwendekarên Mehên Berê", editArchHead: "✏️ Tomara Arşîvê Biguherîne", cancel: "Betal", saveArch: "💾 Guhertinê tomar bike", emptyArch: "Hêj tomareke arşîvê tune ye." }
    };
    const QSL = QS_ADM_I18N[lang] || QS_ADM_I18N.nb;
    const nameNote = QSL.nameNote;
    const archHead = `${QSL.archHead} (${qs.knightArchive.length})`;
    const editArchHead = QSL.editArchHead;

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
          <button type="button" class="btn btn-outline btn-sm" id="adm-kn-arch-cancel">${escapeHtml(QSL.cancel)}</button>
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
        <button type="button" class="btn btn-primary btn-sm" id="adm-kn-arch-save">${escapeHtml(QSL.saveArch)}</button>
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
      ` : `<p style="font-size:0.86rem;color:var(--ink-muted);">${escapeHtml(QSL.emptyArch)}</p>`}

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
      resetTranslateReport();
      const [trMonth, trMsg] = await Promise.all([
        autoTranslateToAllLangs(newMonth, lang),
        autoTranslateToAllLangs(newMsg, lang)
      ]);
      const knWarn = formatTranslateWarning(lang);
      // Keep child's name verbatim as typed (no translation)
      qs.knight = { name: newName, month: trMonth, message: trMsg, photo: pendingKnightPhoto };
      saveStore();
      renderAdmQuran();
      const st = document.getElementById("adm-kn-status");
      if (st) {
        st.className = knWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = knWarn || ("✅ " + tAdm("savedOk"));
      }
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
      resetTranslateReport();
      qs.schedule = await autoTranslateToAllLangs(sc, lang);
      qs.description = await autoTranslateToAllLangs(dc, lang);
      const qsWarn = formatTranslateWarning(lang);
      saveStore();
      alert(qsWarn || tAdm("savedOk"));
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
          <img src="${escapeHtml(safeMediaUrl(p.src, "images/mosque-exterior.jpg"))}" alt="" />
          ${watermarkImgHtml(p.src, p.cleanWatermark)}
        </div>
        <div class="gallery-caption" style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span style="display:inline-flex;align-items:center;gap:6px;">
            ${isSuperAdmin() ? `<input type="checkbox" class="adm-vis-chk adm-vis-ph-chk" data-id="${p.id}" ${p.visible !== false ? "checked" : ""} title="👁️" />` : ""}
            <span>${escapeHtml(pickLang(p.caption, lang))}</span>
          </span>
          <button type="button" class="btn btn-danger btn-sm adm-del-photo" data-id="${p.id}">&times;</button>
        </div>
      </div>
    `).join("");

    const videoRows = (STORE.gallery.videos || []).map(v => `
      <tr style="${v.visible === false ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;">${isSuperAdmin() ? `<input type="checkbox" class="adm-vis-chk adm-vis-vid-chk" data-id="${v.id}" ${v.visible !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}${escapeHtml(pickLang(v.title, lang))}</td>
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
      resetTranslateReport();
      const trCap = await autoTranslateToAllLangs(cap, lang);
      const galWarn = formatTranslateWarning(lang);
      STORE.gallery.photos.unshift({
        id: "g_" + Date.now(),
        category: document.getElementById("adm-gal-cat").value,
        src: pendingGalImg,
        cleanWatermark: true,
        caption: trCap
      });
      saveStore();
      renderAdmGallery();
      if (galWarn) alert(galWarn);
    });

    document.getElementById("adm-gal-add-video").addEventListener("click", async () => {
      let url = document.getElementById("adm-vid-url").value.trim();
      const title = document.getElementById("adm-vid-title").value.trim() || "Video";
      if (!url) return;
      // Convert standard YouTube watch URL to embed URL automatically
      const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
      if (ytMatch) url = `https://www.youtube.com/embed/${ytMatch[1]}`;
      resetTranslateReport();
      const trTitle = await autoTranslateToAllLangs(title, lang);
      const vidWarn = formatTranslateWarning(lang);
      STORE.gallery.videos.unshift({
        id: "v_" + Date.now(),
        category: document.getElementById("adm-vid-cat").value,
        url,
        title: trTitle
      });
      saveStore();
      renderAdmGallery();
      if (vidWarn) alert(vidWarn);
    });

    box.querySelectorAll(".adm-vis-ph-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const it = (STORE.gallery.photos || []).find(p => p.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; saveStore(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-vis-vid-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const it = (STORE.gallery.videos || []).find(v => v.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; saveStore(); renderAdmDisplay(); }
    }));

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
      if (memberFilterMode === "active" && m.status === "withdrawn") return false;
      if (memberFilterMode === "under15" && !(wasRegisteredBefore15(m) && !m.confirmedAfter15 && m.status !== "withdrawn")) return false;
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
      fa: "تابعیت",
      ps: "تابعیت",
      so: "Jinsiyadda",
      tr: "Uyruk",
      ku: "Netewe"
    };
    const natLbl = natLabelMap[lang] || "Nasjonalitet";

    const MEM_I18N = {
      nb: {
        editHead: "✏️ Rediger medlemsopplysninger",
        fnrWarn: "Advarsel: Fødselsnummer er en sensitiv identifikator. Endringer lagres ikke automatisk før du bekrefter og klikker «Lagre endringer».",
        confirmFnrChange: "⚠️ Bekreftelse: Du er i ferd med å endre fødselsnummeret til dette medlemmet!\n\nEr du sikker på at det nye fødselsnummeret er riktig?",
        invalidFnrMsg: "❌ Ugyldig fødselsnummer (må være 11 sifre med gyldig dato DDMMYYXXXXX).",
        nameReqErr: "Fornavn og etternavn må fylles ut.",
        applyEditBtn: "💾 Lagre endringer (Bekreft)",
        cancelEditBtn: "Avbryt",
        lblRegDate: "Registrert dato",
        lblConfirm15: "Bekreftet etter 15 år",
        natPh: "Norsk / Syrisk...",
        clearLocalBtn: "🔒 Tøm lokal medlemsliste (GDPR)",
        clearLocalConfirm: "Vil du tømme medlemslisten fra denne nettleseren nå? (Eksporter til CSV først hvis du trenger en kopi.)"
      },
      en: {
        editHead: "✏️ Edit Member Details",
        fnrWarn: "Warning: National ID (Fødselsnummer) is a sensitive identifier. Changes are only saved after confirmation and clicking «Save Changes».",
        confirmFnrChange: "⚠️ Confirmation: You are about to modify this member's National ID!\n\nAre you sure the new National ID is correct?",
        invalidFnrMsg: "❌ Invalid National ID (must be 11 digits with a valid DDMMYYXXXXX date).",
        nameReqErr: "First and last name are required.",
        applyEditBtn: "💾 Save Changes (Confirm)",
        cancelEditBtn: "Cancel",
        lblRegDate: "Registration Date",
        lblConfirm15: "Confirmed after age 15",
        natPh: "Norwegian / Syrian...",
        clearLocalBtn: "🔒 Wipe Local Registry (GDPR)",
        clearLocalConfirm: "Clear all members from this browser's local storage? (Export CSV first if you need a backup.)"
      },
      ar: {
        editHead: "✏️ تعديل بيانات العضو",
        fnrWarn: "تنبيه: الرقم الوطني (Fødselsnummer) معرّف رسمي حساس. لن يُحفظ أي تغيير إلا بعد تأكيد التنبيه وضغط زر «التعديل لاعتماد التعديلات».",
        confirmFnrChange: "⚠️ تنبيه تأكيد: أنت على وشك تعديل الرقم الوطني (Fødselsnummer) لهذا العضو!\n\nهل أنت متأكد من أن الرقم الوطني الجديد صحيح وتريد اعتماده؟",
        invalidFnrMsg: "❌ الرقم الوطني المدخل غير صحيح (يجب أن يتكون من 11 رقماً بصيغة DDMMYYXXXXX صحيحة).",
        nameReqErr: "يرجى إدخال الاسم الأول واسم العائلة.",
        applyEditBtn: "💾 التعديل لاعتماد التعديلات",
        cancelEditBtn: "إلغاء التعديل",
        lblRegDate: "تاريخ التسجيل",
        lblConfirm15: "تأكيد العضوية بعد سن 15",
        natPh: "مثال: سوري / نرويجي...",
        clearLocalBtn: "🔒 مسح السجل من هذا المتصفح (GDPR)",
        clearLocalConfirm: "هل تريد مسح سجل الأعضاء المحفوظ محلياً في هذا المتصفح (مفيد للأجهزة المشتركة)؟ يُرجى التصدير إلى CSV أولاً."
      },
      ur: {
        editHead: "✏️ رکن کی تفصیلات میں ترمیم",
        fnrWarn: "تنبیہ: شناختی نمبر حساس معلومات ہے۔ تبدیلیاں صرف تصدیق کے بعد محفوظ ہوں گی۔",
        confirmFnrChange: "⚠️ تصدیق: آپ اس رکن کا شناختی نمبر تبدیل کرنے والے ہیں! کیا آپ کو یقین ہے؟",
        invalidFnrMsg: "❌ غلط شناختی نمبر (11 ہندسوں کا درست نمبر درج کریں)۔",
        nameReqErr: "پہلا اور آخری نام درج کرنا لازمی ہے۔",
        applyEditBtn: "💾 تبدیلیاں محفوظ کریں",
        cancelEditBtn: "منسوخ کریں",
        lblRegDate: "رجسٹریشن کی تاریخ",
        lblConfirm15: "15 سال کے بعد تصدیق شدہ",
        natPh: "نارویجن / پاکستانی...",
        clearLocalBtn: "🔒 مقامی فہرست صاف کریں (GDPR)",
        clearLocalConfirm: "کیا آپ اس براؤزر سے ارکان کا مقامی ریکارڈ حذف کرنا چاہتے ہیں؟"
      },
      fa: {
        editHead: "✏️ ویرایش اطلاعات عضو",
        fnrWarn: "هشدار: شماره ملی اطلاعات حساس (GDPR) است. تغییرات تنها پس از تأیید ذخیره می‌شود.",
        confirmFnrChange: "⚠️ تأیید: شما در حال تغییر شماره ملی این عضو هستید! آیا مطمئن هستید؟",
        invalidFnrMsg: "❌ شماره ملی نامعتبر است (۱۱ رقم معتبر وارد کنید).",
        nameReqErr: "وارد کردن نام و تخلص الزامی است.",
        applyEditBtn: "💾 ذخیره تغییرات",
        cancelEditBtn: "انصراف",
        lblRegDate: "تاریخ ثبت‌نام",
        lblConfirm15: "تأیید پس از سن ۱۵ سالگی",
        natPh: "افغانستانی / نارویژی...",
        clearLocalBtn: "🔒 پاک کردن فهرست محلی (GDPR)",
        clearLocalConfirm: "آیا می‌خواهید فهرست محلی اعضا را از این مرورگر پاک کنید؟"
      },
      ps: {
        editHead: "✏️ د غړي معلومات سمول",
        fnrWarn: "خبرتیا: ملي شمېره حساس معلومات (GDPR) دي. بدلونونه یوازې له تایید وروسته ثبتېږي.",
        confirmFnrChange: "⚠️ تایید: تاسو د دې غړي ملي شمېره بدلوئ! آیا ډاډه یاست؟",
        invalidFnrMsg: "❌ ناسم ملي شمېره (۱۱ معتبر عددونه ولیکئ).",
        nameReqErr: "نوم او تخلص لیکل اړین دي.",
        applyEditBtn: "💾 بدلونونه ثبت کړئ",
        cancelEditBtn: "لغوه",
        lblRegDate: "د ثبت نېټه",
        lblConfirm15: "له ۱۵ کلنۍ وروسته تایید شوی",
        natPh: "افغان / نارویژي...",
        clearLocalBtn: "🔒 سیمه‌ییز لیست پاکول (GDPR)",
        clearLocalConfirm: "آیا غواړئ د دې براوزر څخه د غړو سیمه‌ییز ریکارډ پاک کړئ؟"
      },
      so: {
        editHead: "✏️ Wax ka beddel xogta xubinta",
        fnrWarn: "Digniin: Lambarka aqoonsigu waa xog xasaasi ah. Isbeddelka waxaa la kaydiyaa kaliya kaddib xaqiijin.",
        confirmFnrChange: "⚠️ Xaqiijin: Waxaad beddelaysaa lambarka aqoonsiga xubintan! Ma hubtaa?",
        invalidFnrMsg: "❌ Lambar aqoonsi oo aan sax ahayn (waa inuu yahay 11 lambar).",
        nameReqErr: "Magaca hore iyo kan dambe waa waajib.",
        applyEditBtn: "💾 Kaydi isbeddelka",
        cancelEditBtn: "Jooji",
        lblRegDate: "Taariikhda diiwaangelinta",
        lblConfirm15: "La xaqiijiyay 15 sano kaddib",
        natPh: "Norwiiji / Soomaali...",
        clearLocalBtn: "🔒 Nadiifi diiwaanka (GDPR)",
        clearLocalConfirm: "Ma hubtaa inaad ka tirtirto diiwaanka xubnaha biraawsarkan?"
      },
      tr: {
        editHead: "✏️ Üye Bilgilerini Düzenle",
        fnrWarn: "Uyarı: Kimlik numarası hassas bir bilgidir. Değişiklikler yalnızca onaydan sonra kaydedilir.",
        confirmFnrChange: "⚠️ Onay: Bu üyenin kimlik numarasını değiştirmek üzeresiniz! Emin misiniz?",
        invalidFnrMsg: "❌ Geçersiz kimlik numarası (11 haneli geçerli bir numara girin).",
        nameReqErr: "Ad ve soyad alanları zorunludur.",
        applyEditBtn: "💾 Değişiklikleri Kaydet",
        cancelEditBtn: "İptal",
        lblRegDate: "Kayıt Tarihi",
        lblConfirm15: "15 yaş sonrası onaylandı",
        natPh: "Norveç / Türk...",
        clearLocalBtn: "🔒 Yerel Kaydı Temizle (GDPR)",
        clearLocalConfirm: "Bu tarayıcıdaki yerel üye kaydı temizlensin mi? (Önce CSV dışa aktarın.)"
      },
      ku: {
        editHead: "✏️ Agahiyên Endamê Biguherîne",
        fnrWarn: "Hişyarî: Hejmara nasnameyê agahiyeke hesas e. Guhertin tenê piştî piştrastkirinê têne tomarkirin.",
        confirmFnrChange: "⚠️ Piştrastkirin: Hûn li ber guhertina hejmara nasnameyê ne! Hûn piştrast in?",
        invalidFnrMsg: "❌ Hejmara nasnameyê ne rast e (divê 11 reqem be).",
        nameReqErr: "Nav û paşnav pêwîst in.",
        applyEditBtn: "💾 Guhertinan tomar bike",
        cancelEditBtn: "Betal",
        lblRegDate: "Dîroka tomarkirinê",
        lblConfirm15: "Piştî 15 saliyê hatiye piştrastkirin",
        natPh: "Norwêcî / Kurdî...",
        clearLocalBtn: "🔒 Tomara herêmî paqij bike (GDPR)",
        clearLocalConfirm: "Hûn dixwazin tomara endaman ji vê gerokê paqij bikin?"
      }
    };
    const L = { ...(MEM_I18N[lang] || MEM_I18N.nb), lblNat: natLbl };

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
            <input type="date" id="em-reg" class="form-control" value="${escapeHtml(editM.registeredAt || getHarstadTodayISO())}" />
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
          <td dir="ltr" style="white-space:nowrap;"><span class="fnr-mask-val" data-fnr-full="${escapeHtml(m.fnr)}" data-fnr-masked="1">${escapeHtml(String(m.fnr || "").length >= 6 ? String(m.fnr).slice(0, 6) + " •••••" : "••••••")}</span> <button type="button" class="btn btn-outline btn-sm btn-toggle-fnr" style="padding:1px 6px;font-size:0.72rem;" title="GDPR: Vis / Skjul">👁️</button></td>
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
        <button type="button" class="btn ${memberFilterMode === "all" ? "btn-primary" : "btn-outline"} btn-sm" id="adm-mem-f-all">${escapeHtml(tMain("allMembersBtn"))} (${(STORE.members || []).length})</button>
        <button type="button" class="btn ${memberFilterMode === "active" ? "btn-primary" : "btn-outline"} btn-sm" id="adm-mem-f-act">✅ ${escapeHtml(tAdm("statusActive"))} (${(STORE.members || []).filter(m => m.status !== "withdrawn").length})</button>
        <button type="button" class="btn ${memberFilterMode === "withdrawn" ? "btn-danger" : "btn-outline"} btn-sm" id="adm-mem-f-wd">${escapeHtml(tAdm("statusWithdrawn"))} (${(STORE.members || []).filter(m => m.status === "withdrawn").length})</button>
        <button type="button" class="btn ${memberFilterMode === "under15" ? "btn-gold" : "btn-outline"} btn-sm" id="adm-mem-f-u15">⚠️ ${escapeHtml(tMain("under15ReportBtn"))} (${(STORE.members || []).filter(m => m.status !== "withdrawn" && wasRegisteredBefore15(m) && !m.confirmedAfter15).length})</button>
        <label class="btn btn-outline btn-sm" style="cursor:pointer;">
          📥 ${escapeHtml(tMain("btnImportExcel"))}
          <input type="file" id="adm-mem-import-file" accept=".xlsx,.xls,.csv,.tsv" style="display:none;" />
        </label>
        <button type="button" class="btn btn-outline btn-sm" id="adm-mem-export">📤 ${escapeHtml(tMain("btnExport"))}</button>
        <button type="button" class="btn btn-primary btn-sm" id="adm-mem-print"><img src="images/icon-print.png?v=10.76" class="btn-ico-inline" alt="" /> ${escapeHtml(tMain("btnPrint"))}</button>
        <button type="button" class="btn btn-danger btn-sm" id="adm-mem-clear-local">${escapeHtml(L.clearLocalBtn)}</button>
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
            errBox.textContent = L.nameReqErr;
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
    document.getElementById("adm-mem-f-act").addEventListener("click", () => { memberFilterMode = "active"; renderAdmMembers(); });
    document.getElementById("adm-mem-f-wd").addEventListener("click", () => { memberFilterMode = "withdrawn"; renderAdmMembers(); });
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
      ].map(sanitizeCsvCell).join(";")));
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
          <img src="images/logo-main.png?v=10.76" style="width:52px;height:52px;object-fit:cover;" />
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
        registeredAt: getHarstadTodayISO(),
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

    const clrLocalMemBtn = document.getElementById("adm-mem-clear-local");
    if (clrLocalMemBtn) clrLocalMemBtn.addEventListener("click", () => {
      if (!confirm(L.clearLocalConfirm)) return;
      STORE.members = [];
      editingMemberId = null;
      saveStore(true);
      renderAdmMembers();
    });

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
      { key: "__under15__", labels: { nb: tMain("under15ReportBtn"), en: tMain("under15ReportBtn"), ar: tMain("under15ReportBtn"), so: tMain("under15ReportBtn"), tr: tMain("under15ReportBtn"), ku: tMain("under15ReportBtn"), ur: tMain("under15ReportBtn"), fa: tMain("under15ReportBtn"), ps: tMain("under15ReportBtn") } }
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
      <div class="adm-sms-tpl-bar" id="adm-sms-tpls"></div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblSmsMsg"))} (<span id="adm-sms-chars">0</span> / <span id="adm-sms-seg-max">160</span> • <strong id="adm-sms-segs">1 SMS</strong>)</label>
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
    const smsTemplates = {
      nb: [
        ["🕌 Fredagsbønn", "Salam! Påminnelse om fredagsbønn (Jumuah) kl. 12:30 ved Nor Kultursenter Harstad, Strandgata 19. Velkommen!"],
        ["🏛️ Generalforsamling", "Innkalling til generalforsamling ved Nor Kultursenter Harstad (Strandgata 19). Se tid og agenda på norkultursenter.no."],
        ["🌙 Eid Mubarak", "Eid Mubarak! Nor Kultursenter Harstad ønsker deg og familien en velsignet og gledelig høytid."],
        ["📖 Koranskolen", "Hei foresatte! Påminnelse om Koranskolen i helgen ved Nor Kultursenter Harstad. Vel møtt!"]
      ],
      ar: [
        ["🕌 صلاة الجمعة", "السلام عليكم، تذكير بموعد صلاة الجمعة الساعة 12:30 في مركز نور الثقافي هارستاد (Strandgata 19)."],
        ["🏛️ الجمعية العمومية", "دعوة كريمة لحضور اجتماع الجمعية العمومية لمركز نور الثقافي هارستاد. التفاصيل عبر norkultursenter.no"],
        ["🌙 عيد مبارك", "تقبل الله منا ومنكم صالح الأعمال، وكل عام وأنتم بخير — مركز نور الثقافي هارستاد."],
        ["📖 مدرسة القرآن", "السلام عليكم أولياء الأمور الكرام، تذكير بموعد مدرسة القرآن الكريم نهاية هذا الأسبوع في المركز."]
      ],
      en: [
        ["🕌 Friday Prayer", "Salam! Reminder: Friday Prayer (Jumuah) at 12:30 at Nor Kultursenter Harstad, Strandgata 19."],
        ["🏛️ General Assembly", "Invitation to the General Assembly at Nor Kultursenter Harstad. Details at norkultursenter.no."],
        ["🌙 Eid Mubarak", "Eid Mubarak! Nor Kultursenter Harstad wishes you and your family peace and blessings."],
        ["📖 Quran School", "Dear parents, friendly reminder of Quran School this weekend at Nor Kultursenter Harstad."]
      ]
    };
    const activeTpls = smsTemplates[lang] || smsTemplates.nb;
    const tplWrap = document.getElementById("adm-sms-tpls");
    const msgArea = document.getElementById("adm-sms-msg");
    function updateSmsCounter() {
      const txt = msgArea.value || "";
      const isUnicode = /[^\x00-\x7FæøåÆØÅ]/.test(txt);
      const singleMax = isUnicode ? 70 : 160;
      const multiMax = isUnicode ? 67 : 153;
      const segs = txt.length <= singleMax ? 1 : Math.ceil(txt.length / multiMax);
      document.getElementById("adm-sms-chars").textContent = txt.length;
      document.getElementById("adm-sms-seg-max").textContent = String(singleMax);
      document.getElementById("adm-sms-segs").textContent = `${segs} SMS${isUnicode ? " (Unicode)" : ""}`;
    }
    if (tplWrap) {
      tplWrap.innerHTML = activeTpls.map(([lbl, body], i) => `<button type="button" class="adm-sms-tpl-btn" data-tpl-i="${i}">${escapeHtml(lbl)}</button>`).join("");
      tplWrap.querySelectorAll("[data-tpl-i]").forEach(b => b.addEventListener("click", () => {
        msgArea.value = activeTpls[Number(b.dataset.tplI)][1];
        updateSmsCounter();
        msgArea.focus();
      }));
    }
    msgArea.addEventListener("input", updateSmsCounter);
    getTargetPhones();

    document.getElementById("adm-sms-export").addEventListener("click", () => {
      const nums = getTargetPhones();
      const msg = document.getElementById("adm-sms-msg").value.trim();
      const lines = ["Phone;Message"].concat(nums.map(n => `${sanitizeCsvCell(n)};${sanitizeCsvCell(msg)}`));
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
      if (isSafeHttpsUrl(STORE.settings.smsGatewayUrl)) {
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

  // ---- TAB 6B: COMMUNITY OVERVIEW, ABOUT/MOSQUE TEXTS, MOSQUE RENOVATION PLAN & SECTION VISIBILITY ----
  let editingMosquePhaseId = null;
  function renderAdmCommunity() {
    const box = document.getElementById("adm-community");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.visibility = mergeVisibility(STORE.visibility);
    STORE.communitySection = STORE.communitySection || buildDefaultCommunitySection();
    STORE.staticPages = STORE.staticPages || { about: {}, mosque: {} };
    const vis = STORE.visibility;
    const cs = STORE.communitySection;

    const COMM_I18N = {
      nb: {
        visHead: "Vis / Skjul seksjoner på forsiden", visTicker: "Nyhetsstripe", visCurrency: "Valutakurser (NOK / USD / EUR)",
        visWisdom: "Påminnelse-, vers- & dhikr-boks", visIcons: "Hurtigikoner (7 ikoner)",
        visPillars: "Seksjon «Vårt fellesskap og kjerneaktiviteter»", visNews: "Seksjon «Siste nyheter & aktiviteter»",
        saveVis: "Lagre visningsvalg", commHead: "Rediger fellesskapsseksjon og de 3 kortene (med vis/skjul pr. kort)",
        secTitle: "Seksjonstittel", secSub: "Undertekst for seksjonen", cardShow: "Vis dette kortet på forsiden",
        cardIcon: "Enhetlig ikon", cardTitle: "Korttittel", cardDesc: "Beskrivelse", cardBtn: "Knappetekst",
        cardTarget: "Målmodal for knappen", saveComm: "Lagre fellesskapskort (auto-oversett alle 9 språk)",
        pagesHead: "Rediger innhold for «Om senteret» og «Vår moské»", aboutLbl: "Tekst i «Om senteret»",
        mosqueLbl: "Tekst i «Vår moské»", savePages: "Lagre «Om senteret» & «Vår moské»",
        icMosque: "Moské", icAbout: "Om senteret", icQuran: "Koranen / Koranskolen", icMember: "Medlem / Styre",
        icBylaws: "Vedtekter", icGallery: "Galleri", icVipps: "Støtt oss", icContact: "Kontakt", quranReaderLbl: "Den hellige Koranen"
      },
      en: {
        visHead: "Show / Hide Homepage Sections", visTicker: "News Ticker", visCurrency: "Exchange Rates (NOK / USD / EUR)",
        visWisdom: "Daily Reminder, Ayah & Dhikr Box", visIcons: "Quick Access Icons (7 icons)",
        visPillars: "Section «Our Community & Core Activities»", visNews: "Section «Latest News & Activities»",
        saveVis: "Save Visibility Settings", commHead: "Edit Community Overview & 3 Cards (show/hide per card)",
        secTitle: "Section Heading", secSub: "Section Subtitle", cardShow: "Show this card on Homepage",
        cardIcon: "Unified Icon", cardTitle: "Card Title", cardDesc: "Description", cardBtn: "Button Label",
        cardTarget: "Target Modal", saveComm: "Save Community Cards (auto-translate all 9 languages)",
        pagesHead: "Edit «About the Center» & «Our Mosque» Texts", aboutLbl: "«About the Center» Text",
        mosqueLbl: "«Our Mosque» Text", savePages: "Save «About» & «Our Mosque»",
        icMosque: "Mosque", icAbout: "About Center", icQuran: "Quran / Quran School", icMember: "Member / Board",
        icBylaws: "Bylaws", icGallery: "Gallery", icVipps: "Donate", icContact: "Contact", quranReaderLbl: "The Holy Quran (Book Reader)"
      },
      ar: {
        visHead: "التحكم بإظهار وإخفاء أقسام الصفحة الرئيسية", visTicker: "شريط الأخبار المتحرك", visCurrency: "شريط أسعار الصرف (NOK / USD / EUR)",
        visWisdom: "مربع الأذكار والتذكيرات العشوائية", visIcons: "شريط الأيقونات السريعة (12 أيقونة)",
        visPillars: "قسم «نبذة عن المجتمع وبرامجنا الأساسية»", visNews: "قسم «أحدث الأخبار والأنشطة»",
        saveVis: "حفظ إعدادات الظهور", commHead: "تعديل نبذة المجتمع والبطاقات الثلاث (مع إظهار أو إخفاء كل بطاقة)",
        secTitle: "عنوان القسم الرئيسي", secSub: "الوصف الفرعي للقسم", cardShow: "إظهار هذه البطاقة في الموقع",
        cardIcon: "الأيقونة الموحّدة", cardTitle: "عنوان البطاقة", cardDesc: "نص النبذة", cardBtn: "نص الزر",
        cardTarget: "النافذة التي يفتحها الزر", saveComm: "حفظ تعديلات نبذة المجتمع (وترجمة تلقائية لباقي اللغات)",
        pagesHead: "تعديل محتوى نافذتي «عن المركز» و«مسجدنا»", aboutLbl: "نص نافذة «عن المركز»",
        mosqueLbl: "نص نافذة «مسجدنا»", savePages: "حفظ نصوص «عن المركز» و«مسجدنا»",
        icMosque: "أيقونة المسجد", icAbout: "أيقونة المركز", icQuran: "أيقونة القرآن الكريم / مدرسة القرآن", icMember: "أيقونة العضوية / الإدارة",
        icBylaws: "أيقونة النظام الأساسي", icGallery: "أيقونة معرض الصور", icVipps: "أيقونة التبرع Vipps", icContact: "أيقونة التواصل", quranReaderLbl: "القرآن الكريم (تصفح كالكتاب)"
      },
      ur: {
        visHead: "ہوم پیج کے سیکشن دکھائیں / چھپائیں", visTicker: "نیوز ٹکر", visCurrency: "کرنسی ریٹس (NOK / USD / EUR)",
        visWisdom: "روزانہ یاددہانی اور اذکار باکس", visIcons: "فوری رسائی آئیکونز",
        visPillars: "کمیونٹی اور اہم پروگرام سیکشن", visNews: "تازہ ترین خبریں اور سرگرمیاں",
        saveVis: "ترتیبات محفوظ کریں", commHead: "کمیونٹی سیکشن اور تین کارڈز میں ترمیم",
        secTitle: "سیکشن عنوان", secSub: "ذیلی تفصیل", cardShow: "یہ کارڈ ہوم پیج پر دکھائیں",
        cardIcon: "آئیکون", cardTitle: "کارڈ عنوان", cardDesc: "تفصیل", cardBtn: "بٹن کا متن",
        cardTarget: "ہدف ونڈو", saveComm: "کمیونٹی کارڈز محفوظ کریں (9 زبانیں)",
        pagesHead: "«مرکز کے بارے میں» اور «ہماری مسجد» کے متن میں ترمیم", aboutLbl: "«مرکز کے بارے میں»",
        mosqueLbl: "«ہماری مسجد»", savePages: "متن محفوظ کریں",
        icMosque: "مسجد", icAbout: "مرکز", icQuran: "قرآن / قرآن اسکول", icMember: "رکنیت / بورڈ",
        icBylaws: "آئین", icGallery: "گیلری", icVipps: "عطیات", icContact: "رابطہ", quranReaderLbl: "قرآنِ کریم"
      },
      fa: {
        visHead: "نمایش / مخفی کردن بخش‌های صفحه اصلی", visTicker: "نوار اخبار", visCurrency: "نرخ اسعار (NOK / USD / EUR)",
        visWisdom: "باکس اذکار و یادآوری روزانه", visIcons: "آیکون‌های دسترسی سریع",
        visPillars: "بخش جامعه و برنامه‌های اساسی", visNews: "آخرین اخبار و فعالیت‌ها",
        saveVis: "ذخیره تنظیمات نمایش", commHead: "ویرایش بخش جامعه و سه کارت اساسی",
        secTitle: "عنوان بخش", secSub: "توضیح کوتاه", cardShow: "نمایش این کارت در صفحه اصلی",
        cardIcon: "آیکون", cardTitle: "عنوان کارت", cardDesc: "توضیح", cardBtn: "متن دکمه",
        cardTarget: "پنجره هدف", saveComm: "ذخیره کارت‌های جامعه (۹ زبان)",
        pagesHead: "ویرایش متن «درباره مرکز» و «مسجد ما»", aboutLbl: "«درباره مرکز»",
        mosqueLbl: "«مسجد ما»", savePages: "ذخیره متن صفحات",
        icMosque: "مسجد", icAbout: "مرکز", icQuran: "قرآن / مکتب قرآن", icMember: "عضویت / هیئت مدیره",
        icBylaws: "اساسنامه", icGallery: "گالری", icVipps: "کمک مالی", icContact: "تماس", quranReaderLbl: "قرآن کریم"
      },
      ps: {
        visHead: "د اصلي پاڼې برخې ښودل / پټول", visTicker: "د خبرونو پټۍ", visCurrency: "د اسعارو بیې (NOK / USD / EUR)",
        visWisdom: "د ورځنیو اذکارو بکس", visIcons: "د چټک لاسرسي آیکونونه",
        visPillars: "د ټولنې او بنسټیزو فعالیتونو برخه", visNews: "وروستي خبرونه او فعالیتونه",
        saveVis: "د ښودنې ترتیبات ثبتول", commHead: "د ټولنې برخه او درې کارډونه سمول",
        secTitle: "د برخې سرلیک", secSub: "لنډه تشریح", cardShow: "دا کارډ په اصلي پاڼه کې وښایاست",
        cardIcon: "آیکون", cardTitle: "د کارډ سرلیک", cardDesc: "تشریح", cardBtn: "د تڼۍ متن",
        cardTarget: "موخه کړکۍ", saveComm: "د ټولنې کارډونه ثبتول (۹ ژبې)",
        pagesHead: "د «مرکز په اړه» او «زموږ جومات» متنونه سمول", aboutLbl: "«د مرکز په اړه»",
        mosqueLbl: "«زموږ جومات»", savePages: "متنونه ثبت کړئ",
        icMosque: "جومات", icAbout: "مرکز", icQuran: "قرآن / قرآن مدرسه", icMember: "غړیتوب / پلاوی",
        icBylaws: "اساسنامه", icGallery: "ګالري", icVipps: "مرستې", icContact: "اړیکه", quranReaderLbl: "قرآن کریم"
      },
      so: {
        visHead: "Muuji / Qari Qaybaha Bogga Hore", visTicker: "Xariijinta Wararka", visCurrency: "Sarifka Lacagaha (NOK / USD / EUR)",
        visWisdom: "Sanduuqa Dikriga & Xusuusinta", visIcons: "Astaamaha Degdegga ah",
        visPillars: "Qaybta Bulshada & Hawlaha", visNews: "Qaybta Wararka & Hawlaha",
        saveVis: "Kaydi muuqashada", commHead: "Wax ka beddel qaybta bulshada & 3 kaar",
        secTitle: "Cinwaanka qaybta", secSub: "Qoraalka hoose", cardShow: "Ka muuji kaarkan bogga hore",
        cardIcon: "Astaanta", cardTitle: "Cinwaanka kaarka", cardDesc: "Sharaxaadda", cardBtn: "Qoraalka badhanka",
        cardTarget: "Daqadda bartilmaameedka", saveComm: "Kaydi kaararka (9 luqadood)",
        pagesHead: "Wax ka beddel «Nagu saabsan» & «Masjidkeenna»", aboutLbl: "Qoraalka «Nagu saabsan»",
        mosqueLbl: "Qoraalka «Masjidkeenna»", savePages: "Kaydi qoraallada",
        icMosque: "Masjid", icAbout: "Xarunta", icQuran: "Quraanka / Dugsiga", icMember: "Xubin / Guddi",
        icBylaws: "Xeerarka", icGallery: "Sawirro", icVipps: "Tabaruc", icContact: "Xiriir", quranReaderLbl: "Quraanka Kariimka"
      },
      tr: {
        visHead: "Ana Sayfa Bölümlerini Göster / Gizle", visTicker: "Haber Bandı", visCurrency: "Döviz Kurları (NOK / USD / EUR)",
        visWisdom: "Günlük Hatırlatma & Zikir Kutusu", visIcons: "Hızlı Erişim Simgeleri",
        visPillars: "«Topluluğumuz & Temel Faaliyetler» Bölümü", visNews: "«Son Haberler & Etkinlikler» Bölümü",
        saveVis: "Görünürlüğü Kaydet", commHead: "Topluluk Bölümünü ve 3 Kartı Düzenle",
        secTitle: "Bölüm Başlığı", secSub: "Bölüm Alt Başlığı", cardShow: "Bu kartı ana sayfada göster",
        cardIcon: "Simge", cardTitle: "Kart Başlığı", cardDesc: "Açıklama", cardBtn: "Düğme Metni",
        cardTarget: "Hedef Pencere", saveComm: "Topluluk Kartlarını Kaydet (9 dil)",
        pagesHead: "«Hakkımızda» ve «Camimiz» Metinlerini Düzenle", aboutLbl: "«Hakkımızda» Metni",
        mosqueLbl: "«Camimiz» Metni", savePages: "Metinleri Kaydet",
        icMosque: "Cami", icAbout: "Merkez", icQuran: "Kur'an / Kur'an Okulu", icMember: "Üyelik / Yönetim",
        icBylaws: "Tüzük", icGallery: "Galeri", icVipps: "Bağış", icContact: "İletişim", quranReaderLbl: "Kur'an-ı Kerim"
      },
      ku: {
        visHead: "Beşên Serûpelê Nîşan Bide / Veşêre", visTicker: "Şerîta Nûçeyan", visCurrency: "Nirxên Diravan (NOK / USD / EUR)",
        visWisdom: "Qutiya Zikir û Bîranînan", visIcons: "Îkonên Bilez",
        visPillars: "Beşa Civak û Çalakiyên Sereke", visNews: "Beşa Nûçe û Çalakiyan",
        saveVis: "Mîhengan tomar bike", commHead: "Beşa Civakê û 3 Kartan Biguherîne",
        secTitle: "Sernavê Beşê", secSub: "Binnivîs", cardShow: "Vê kartê li serûpelê nîşan bide",
        cardIcon: "Îkon", cardTitle: "Sernavê Kartê", cardDesc: "Danasîn", cardBtn: "Nivîsa Bişkokê",
        cardTarget: "Pencereya Armanc", saveComm: "Kartan tomar bike (9 ziman)",
        pagesHead: "Nivîsên «Derbarê Navendê» û «Mizgefta Me» Biguherîne", aboutLbl: "«Derbarê Navendê»",
        mosqueLbl: "«Mizgefta Me»", savePages: "Nivîsan tomar bike",
        icMosque: "Mizgeft", icAbout: "Navend", icQuran: "Qur'an / Dibistan", icMember: "Endam / Deste",
        icBylaws: "Rêzikname", icGallery: "Galerî", icVipps: "Bexş", icContact: "Têkilî", quranReaderLbl: "Qur'ana Pîroz"
      }
    };
    const L = COMM_I18N[lang] || COMM_I18N.nb;

    const iconChoices = [
      ["images/icon-mosque.png", L.icMosque],
      ["images/icon-about.png", L.icAbout],
      ["images/icon-quran-book.png", L.icQuran],
      ["images/icon-member.png", L.icMember],
      ["images/icon-bylaws.png", L.icBylaws],
      ["images/icon-gallery.png", L.icGallery],
      ["images/icon-vipps.png", L.icVipps],
      ["images/icon-encyclopedia.png", "Islamic Encyclopedia"],
      ["images/icon-deals.png", "Harstad Deals"],
      ["images/icon-harstad-guide.png", "Harstad & Halal"],
      ["images/icon-janazah.png", "Janazah"],
      ["images/icon-zakat.png", "Zakat & Fitr"],
      ["images/icon-contact.png", L.icContact]
    ];

    const modalChoices = [
      ["modal-about", tMain("ddAbout")],
      ["modal-board", tMain("ddBoard")],
      ["modal-quran-reader", L.quranReaderLbl],
      ["modal-quran-school", tMain("ddQuranSchool")],
      ["modal-mosque", tMain("ddMosque")],
      ["modal-gallery", tMain("ddGallery")],
      ["modal-bylaws", tMain("ddBylaws")],
      ["modal-membership", tMain("navMember")],
      ["modal-donate", tMain("btnDonate")],
      ["modal-encyclopedia", "Islamic Encyclopedia & Northern Norway"],
      ["modal-deals", "Harstad Deals & Discounts"],
      ["modal-harstad-guide", "Harstad Guide / Halal"],
      ["modal-janazah", "Janazah / Gravferd"],
      ["modal-zakat", "Zakat & Fitr Calculator"],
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
      <!-- 1. Section Visibility Toggles (Super-Admin "admin" ONLY) -->
      ${isSuperAdmin() ? `<div style="border:1.5px solid #cbd7e6;border-radius:12px;padding:14px;background:#f7fbff;margin-bottom:18px;">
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
      </div>` : ""}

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

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 4. Mosque Renovation Vision, Interior/Exterior Floorplans & Phased Execution Plan -->
      <div id="adm-mosque-plan-box"></div>
    `;

    const saveVisBtn = document.getElementById("adm-save-vis");
    if (saveVisBtn) saveVisBtn.addEventListener("click", () => {
      if (!isSuperAdmin()) return;
      STORE.visibility = mergeVisibility(STORE.visibility, {
        ticker: document.getElementById("vis-ticker").checked,
        currency: document.getElementById("vis-currency").checked,
        wisdom: document.getElementById("vis-wisdom").checked,
        quickIcons: document.getElementById("vis-icons").checked,
        pillars: document.getElementById("vis-pillars").checked,
        news: document.getElementById("vis-news").checked
      });
      saveStore();
      renderAdmDisplay();
      const st = document.getElementById("adm-comm-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("savedOk"); }
    });

    document.getElementById("adm-save-comm").addEventListener("click", async () => {
      resetTranslateReport();
      const st = document.getElementById("adm-comm-status");
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }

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

      const cWarn = formatTranslateWarning(lang);
      saveStore();
      renderAdmCommunity();
      const st2 = document.getElementById("adm-comm-status");
      if (st2) {
        st2.className = cWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st2.style.display = "block";
        st2.textContent = cWarn || ("✅ " + tAdm("savedOk"));
      }
    });

    const origAbPlain = htmlToPlain(pickLang(STORE.staticPages.about, lang));
    const origMoPlain = htmlToPlain(pickLang(STORE.staticPages.mosque, lang));
    document.getElementById("adm-save-pages").addEventListener("click", async () => {
      resetTranslateReport();
      const st = document.getElementById("adm-comm-status");
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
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
      const pWarn = formatTranslateWarning(lang);
      saveStore();
      if (st) {
        st.className = pWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = pWarn || ("✅ " + tAdm("savedOk"));
      }
    });

    // Render Mosque Renovation Vision, Blueprints & Phases Editor
    (function renderMosqueRenovationEditor() {
      const wrap = document.getElementById("adm-mosque-plan-box");
      if (!wrap) return;
      hydrateCommunityToolsDefaults(STORE);
      const mr = STORE.settings.mosqueRenovation;
      const phases = Array.isArray(mr.phases) ? mr.phases : [];
      const editPh = editingMosquePhaseId ? phases.find(p => p.id === editingMosquePhaseId) : null;

      const MQ_ADM = {
        nb: {
          head: "🏗️ Prosjekt: Vedlikehold & fremtidig utforming av moskeen (Plan & tegninger)",
          intro: "Rediger fremtidsvisjon, last opp innvendig og utvendig plantegning (bilde eller 3D-skisse), last opp PDF-tegninger og oppdater fremdriften i hver fase (auto-oversettes til alle 9 språk).",
          visLbl: "Overordnet visjon etter ferdigstilt vedlikehold",
          intImgLbl: "Innvendig plantegning / 3D-bilde (valgfritt – erstatter standard skisse)",
          intDescLbl: "Forklaring av innvendig planløsning",
          extImgLbl: "Utvendig plan / fasadetegning (valgfritt – erstatter standard skisse)",
          extDescLbl: "Forklaring av utvendig oppgradering & fasade",
          planIntroLbl: "Forklaring av gjennomføringsplan, dugnad & styring",
          pdfLbl: "Fullstendige tegninger / prosjektplan (PDF – valgfritt)",
          saveTexts: "💾 Lagre visjon, planer & tekst (9 språk)",
          phHead: "📋 Faser i gjennomføringsplanen",
          phTitle: "Fasetittel", phTime: "Fase / Tidsrom (f.eks. Fase 1 / Q2 2026)",
          phStatus: "Status", stDone: "✅ Fullført", stProg: "🔨 Pågår", stPlan: "🗓️ Planlagt",
          phPct: "Fremdrift (%)", phDesc: "Detaljert beskrivelse av fasen",
          phSave: "Lagre fase (9 språk)", phNew: "+ Ny fase"
        },
        en: {
          head: "🏗️ Mosque Renovation Project (Vision, Interior/Exterior Plans & Roadmap)",
          intro: "Edit the post-renovation vision, upload interior & exterior floorplans/renders, attach an architectural PDF, and manage implementation phases (auto-translated to all 9 languages).",
          visLbl: "Post-Renovation Vision Overview",
          intImgLbl: "Interior Floorplan / 3D Render (optional – replaces default schematic)",
          intDescLbl: "Interior Floorplan Explanation",
          extImgLbl: "Exterior Plan / Facade Image (optional – replaces default schematic)",
          extDescLbl: "Exterior Upgrade & Facade Explanation",
          planIntroLbl: "Implementation Strategy, Contractors & Governance Explanation",
          pdfLbl: "Full Architectural Blueprints / Plan PDF (optional)",
          saveTexts: "💾 Save Vision & Plan Texts (9 langs)",
          phHead: "📋 Implementation Plan Phases",
          phTitle: "Phase Title", phTime: "Phase / Timeframe (e.g. Phase 1 / Q2 2026)",
          phStatus: "Status", stDone: "✅ Completed", stProg: "🔨 In Progress", stPlan: "🗓️ Planned",
          phPct: "Progress (%)", phDesc: "Phase Details",
          phSave: "Save Phase (9 langs)", phNew: "+ New Phase"
        },
        ar: {
          head: "🏗️ مشروع صيانة وتطوير المسجد بالكامل (الرؤية، المخطط الداخلي والخارجي، وخطة التنفيذ)",
          intro: "يمكنك هنا تعديل الرؤية المستقبلية للمسجد، ورفع صور المخطط الداخلي والمخطط الخارجي (أو التصاميم ثلاثية الأبعاد)، وإرفاق ملف PDF للمخططات الهندسية، وإدارة مراحل خطة التنفيذ ونسبة الإنجاز لكل مرحلة (تُترجم تلقائياً لجميع اللغات التسع).",
          visLbl: "نص الرؤية المستقبلية للمسجد بعد إكمال الصيانة",
          intImgLbl: "صورة المخطط الداخلي أو التصميم (اختياري — يحلّ محل الرسم التوضيحي الافتراضي)",
          intDescLbl: "شرح المخطط الداخلي وتوزيع القاعات",
          extImgLbl: "صورة المخطط الخارجي أو الواجهة (اختياري — يحلّ محل الرسم التوضيحي الافتراضي)",
          extDescLbl: "شرح المخطط الخارجي وتجديد الواجهة",
          planIntroLbl: "شرح الخطة الموضوعة لتنفيذ الصيانة والحوكمة والشفافية",
          pdfLbl: "ملف PDF للمخططات الهندسية أو خطة الصيانة (اختياري)",
          saveTexts: "💾 حفظ الرؤية ونصوص المخططات والخطة (9 لغات)",
          phHead: "📋 مراحل خطة التنفيذ ونسب الإنجاز",
          phTitle: "عنوان المرحلة", phTime: "رقم المرحلة / الإطار الزمني (مثال: المرحلة 1 أو 2026)",
          phStatus: "الحالة", stDone: "✅ مكتملة", stProg: "🔨 قيد التنفيذ", stPlan: "🗓️ مخطط لها",
          phPct: "نسبة الإنجاز (%)", phDesc: "شرح تفاصيل وأعمال المرحلة",
          phSave: "حفظ المرحلة (9 لغات)", phNew: "+ مرحلة جديدة"
        },
        ur: {
          head: "🏗️ مسجد کی جامع مرمت اور مستقبل کا منصوبہ (نقشے اور عملدرآمد)",
          intro: "مستقبل کا وژن، اندرونی اور بیرونی نقشے (تصویر یا PDF) اور مراحل یہاں سے اپ ڈیٹ کریں (9 زبانوں میں خودکار ترجمہ)۔",
          visLbl: "مرمت کے بعد مسجد کا وژن",
          intImgLbl: "اندرونی نقشہ / تصویر (اختیاری)", intDescLbl: "اندرونی نقشے کی وضاحت",
          extImgLbl: "بیرونی نقشہ / عمارت کا منظر (اختیاری)", extDescLbl: "بیرونی منصوبے کی وضاحت",
          planIntroLbl: "عملدرآمد کی حکمتِ عملی اور شفافیت", pdfLbl: "مکمل نقشہ جات PDF (اختیاری)",
          saveTexts: "💾 وژن اور منصوبہ محفوظ کریں (9 زبانیں)",
          phHead: "📋 عملدرآمد کے مراحل", phTitle: "مرحلے کا عنوان", phTime: "مدت / مرحلہ",
          phStatus: "حیثیت", stDone: "✅ مکمل", stProg: "🔨 جاری", stPlan: "🗓️ منصوبہ بند",
          phPct: "پیش رفت (%)", phDesc: "مرحلے کی تفصیل", phSave: "مرحلہ محفوظ کریں", phNew: "+ نیا مرحلہ"
        },
        fa: {
          head: "🏗️ پلان جامع بازسازی و آینده مسجد (نقشه‌ها و مراحل اجرا)",
          intro: "چشم‌انداز آینده، نقشه‌های داخلی و بیرونی (تصویر یا PDF) و مراحل اجرا را اینجا مدیریت کنید (ترجمه خودکار به ۹ زبان).",
          visLbl: "چشم‌انداز مسجد پس از بازسازی",
          intImgLbl: "نقشه / تصویر داخلی (اختیاری)", intDescLbl: "توضیح نقشه داخلی",
          extImgLbl: "نقشه / نمای بیرونی (اختیاری)", extDescLbl: "توضیح پلان بیرونی",
          planIntroLbl: "استراتژی اجرا و شفافیت", pdfLbl: "فایل کامل نقشه‌ها PDF (اختیاری)",
          saveTexts: "💾 ذخیره چشم‌انداز و پلان (۹ زبان)",
          phHead: "📋 مراحل اجرایی", phTitle: "عنوان مرحله", phTime: "زمان / دوره",
          phStatus: "وضعیت", stDone: "✅ تکمیل‌شده", stProg: "🔨 در حال اجرا", stPlan: "🗓️ برنامه‌ریزی‌شده",
          phPct: "درصد پیشرفت (%)", phDesc: "توضیح مرحله", phSave: "ذخیره مرحله", phNew: "+ مرحله جدید"
        },
        ps: {
          head: "🏗️ د جومات د بیارغونې او راتلونکي بشپړ پلان (نقشې او مرحلې)",
          intro: "راتلونکی لید، داخلي او بهرنۍ نقشې (انځور یا PDF) او د پلي کولو مرحلې دلته تازه کړئ (۹ ژبو ته اتومات ژباړه).",
          visLbl: "له بیارغونې وروسته د جومات لید",
          intImgLbl: "داخلي نقشه / انځور (اختیاري)", intDescLbl: "د داخلي نقشې تشریح",
          extImgLbl: "بهرنۍ نقشه / نما (اختیاري)", extDescLbl: "د بهرني پلان تشریح",
          planIntroLbl: "د پلي کولو تګلاره او روڼتیا", pdfLbl: "بشپړ نقشې PDF (اختیاري)",
          saveTexts: "💾 لید او پلان ثبتول (۹ ژبې)",
          phHead: "📋 د پلي کولو مرحلې", phTitle: "د مرحلې سرلیک", phTime: "وخت / پړاو",
          phStatus: "حالت", stDone: "✅ بشپړ شو", stProg: "🔨 روان دی", stPlan: "🗓️ پلان شوی",
          phPct: "پرمختګ (%)", phDesc: "د مرحلې تشریح", phSave: "مرحله ثبت کړئ", phNew: "+ نوې مرحله"
        },
        so: {
          head: "🏗️ Mashruuca Dayactirka & Naqshadda Masjidka (Gudaha, Dibadda & Qorshaha)",
          intro: "Wax ka beddel aragtida mustaqbalka, soo geli naqshadaha gudaha iyo dibadda, oo maamul marxaladaha fulinta (9 luqadood).",
          visLbl: "Aragtida guud ee dayactirka kaddib",
          intImgLbl: "Sawirka naqshadda gudaha (ikhtiyaari)", intDescLbl: "Faahfaahinta naqshadda gudaha",
          extImgLbl: "Sawirka naqshadda dibadda (ikhtiyaari)", extDescLbl: "Faahfaahinta qorshaha dibadda",
          planIntroLbl: "Sharaxaadda qorshaha fulinta", pdfLbl: "Faylka PDF ee naqshadaha (ikhtiyaari)",
          saveTexts: "💾 Kaydi qorshaha (9 luqadood)",
          phHead: "📋 Marxaladaha fulinta", phTitle: "Cinwaanka marxaladda", phTime: "Waqtiga / Marxaladda",
          phStatus: "Xaaladda", stDone: "✅ Dhammaaday", stProg: "🔨 Socda", stPlan: "🗓️ Qorshaysan",
          phPct: "Horumarka (%)", phDesc: "Faahfaahinta marxaladda", phSave: "Kaydi marxaladda", phNew: "+ Marxalad cusub"
        },
        tr: {
          head: "🏗️ Cami Bakım & Yenileme Projesi (İç/Dış Planlar ve Uygulama Takvimi)",
          intro: "Yenileme sonrası vizyonu, iç/dış mimari plan görsellerini, PDF projeleri ve uygulama aşamalarını buradan yönetin (9 dile otomatik çeviri).",
          visLbl: "Yenileme Sonrası Vizyon Özeti",
          intImgLbl: "İç Mekân Planı / 3B Görsel (isteğe bağlı)", intDescLbl: "İç Mekân Planı Açıklaması",
          extImgLbl: "Dış Cephe / Plan Görseli (isteğe bağlı)", extDescLbl: "Dış Mekân Planı Açıklaması",
          planIntroLbl: "Uygulama Stratejisi ve Şeffaflık Açıklaması", pdfLbl: "Mimari Proje / Plan PDF (isteğe bağlı)",
          saveTexts: "💾 Vizyon ve Plan Metinlerini Kaydet (9 dil)",
          phHead: "📋 Uygulama Aşamaları", phTitle: "Aşama Başlığı", phTime: "Aşama / Zaman Aralığı",
          phStatus: "Durum", stDone: "✅ Tamamlandı", stProg: "🔨 Devam Ediyor", stPlan: "🗓️ Planlandı",
          phPct: "İlerleme (%)", phDesc: "Aşama Açıklaması", phSave: "Aşamayı Kaydet (9 dil)", phNew: "+ Yeni Aşama"
        },
        ku: {
          head: "🏗️ Projeya Nûjenkirina Mizgeftê (Plana Hundir/Derve û Qonaxên Pêkanînê)",
          intro: "Dîtina paşerojê, wêneyên planên hundir û derve, PDF û qonaxên pêkanînê li vir biguherîne (9 ziman).",
          visLbl: "Dîtina giştî piştî nûjenkirinê",
          intImgLbl: "Wêneyê plana hundir (bijarte)", intDescLbl: "Şîroveya plana hundir",
          extImgLbl: "Wêneyê plana derve (bijarte)", extDescLbl: "Şîroveya plana derve",
          planIntroLbl: "Şîroveya plana pêkanînê", pdfLbl: "Pelê PDF ê planan (bijarte)",
          saveTexts: "💾 Plan û nivîsan tomar bike (9 ziman)",
          phHead: "📋 Qonaxên pêkanînê", phTitle: "Sernavê qonaxê", phTime: "Qonax / Dem",
          phStatus: "Rewş", stDone: "✅ Temam bû", stProg: "🔨 Berdewam e", stPlan: "🗓️ Plankirî",
          phPct: "Pêşketin (%)", phDesc: "Hûrguliyên qonaxê", phSave: "Qonaxê tomar bike", phNew: "+ Qonaxa nû"
        }
      };
      const M = MQ_ADM[lang] || MQ_ADM.nb;
      const stBadge = (st) => st === "done" ? M.stDone : (st === "in_progress" ? M.stProg : M.stPlan);

      const phaseRows = phases.map((ph, idx) => `
        <tr>
          <td><strong>#${idx + 1}</strong> ${escapeHtml(ph.timeframe || "")}</td>
          <td style="white-space:normal;min-width:170px;"><strong>${escapeHtml(pickLang(ph.title, lang))}</strong></td>
          <td style="white-space:nowrap;">${escapeHtml(stBadge(ph.status))} (${Number(ph.progress || 0)}%)</td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm adm-edit-mqph" data-id="${ph.id}">${escapeHtml(tMain("btnEdit"))}</button>
            <button type="button" class="btn btn-danger btn-sm adm-del-mqph" data-id="${ph.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>
      `).join("");

      wrap.innerHTML = `
        <details ${editPh ? "open" : ""} style="border:1.5px solid #c99738;border-radius:14px;padding:14px;background:#fffdf6;">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.96rem;">${escapeHtml(M.head)}</summary>
          <p class="alert-box alert-info" style="font-size:0.83rem;margin:10px 0 12px;">${escapeHtml(M.intro)}</p>

          <div class="form-group">
            <label>${escapeHtml(M.visLbl)} (${lang.toUpperCase()})</label>
            <textarea rows="3" id="adm-mq-vis" class="form-control">${escapeHtml(pickLang(mr.visionIntro, lang))}</textarea>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>${escapeHtml(M.intImgLbl)}</label>
              <input type="file" id="adm-mq-int-file" accept="image/*" class="form-control" />
              ${mr.interiorPlanImage ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${escapeHtml(safeMediaUrl(mr.interiorPlanImage))}" style="width:130px;height:78px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-mq-int-clear" class="btn btn-danger btn-sm">&times;</button></div>` : ""}
            </div>
            <div class="form-group">
              <label>${escapeHtml(M.extImgLbl)}</label>
              <input type="file" id="adm-mq-ext-file" accept="image/*" class="form-control" />
              ${mr.exteriorPlanImage ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${escapeHtml(safeMediaUrl(mr.exteriorPlanImage))}" style="width:130px;height:78px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-mq-ext-clear" class="btn btn-danger btn-sm">&times;</button></div>` : ""}
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>${escapeHtml(M.intDescLbl)} (${lang.toUpperCase()})</label>
              <textarea rows="3" id="adm-mq-int-desc" class="form-control">${escapeHtml(pickLang(mr.interiorDesc, lang))}</textarea>
            </div>
            <div class="form-group">
              <label>${escapeHtml(M.extDescLbl)} (${lang.toUpperCase()})</label>
              <textarea rows="3" id="adm-mq-ext-desc" class="form-control">${escapeHtml(pickLang(mr.exteriorDesc, lang))}</textarea>
            </div>
          </div>

          <div class="form-group">
            <label>${escapeHtml(M.planIntroLbl)} (${lang.toUpperCase()})</label>
            <textarea rows="3" id="adm-mq-plan-intro" class="form-control">${escapeHtml(pickLang(mr.planIntro, lang))}</textarea>
          </div>

          <div class="form-group">
            <label>${escapeHtml(M.pdfLbl)}</label>
            <input type="file" id="adm-mq-pdf-file" accept="application/pdf" class="form-control" />
            ${mr.planPdfName ? `<div style="font-size:0.82rem;margin-top:5px;color:var(--success);font-weight:700;">📄 ${escapeHtml(mr.planPdfName)} <button type="button" id="adm-mq-pdf-clear" class="btn btn-danger btn-sm" style="padding:1px 6px;">&times;</button></div>` : ""}
          </div>

          <div id="adm-mq-status" class="alert-box alert-success" style="display:none;margin-bottom:10px;"></div>
          <button type="button" class="btn btn-gold" id="adm-mq-save-texts">${escapeHtml(M.saveTexts)}</button>

          <hr style="margin:18px 0;border:none;border-top:1px dashed #d4be8a;" />
          <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(M.phHead)} (${phases.length})</h4>

          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(M.phTitle)} (${lang.toUpperCase()})</label><input type="text" id="mqph-title" class="form-control" value="${editPh ? escapeHtml(pickLang(editPh.title, lang)) : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(M.phTime)}</label><input type="text" id="mqph-time" class="form-control" value="${editPh ? escapeHtml(editPh.timeframe || "") : ""}" placeholder="Fase ${phases.length + 1} / 2026" /></div>
            <div class="form-group"><label>${escapeHtml(M.phStatus)}</label>
              <select id="mqph-status" class="form-control">
                <option value="planned" ${!editPh || editPh.status === "planned" ? "selected" : ""}>${escapeHtml(M.stPlan)}</option>
                <option value="in_progress" ${editPh && editPh.status === "in_progress" ? "selected" : ""}>${escapeHtml(M.stProg)}</option>
                <option value="done" ${editPh && editPh.status === "done" ? "selected" : ""}>${escapeHtml(M.stDone)}</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(M.phPct)}</label><input type="number" id="mqph-pct" class="form-control" min="0" max="100" step="5" value="${editPh ? Number(editPh.progress || 0) : 0}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(M.phDesc)} (${lang.toUpperCase()})</label><textarea rows="2" id="mqph-desc" class="form-control">${editPh ? escapeHtml(pickLang(editPh.desc, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-primary btn-sm" id="mqph-save">${escapeHtml(M.phSave)}</button>
            ${editPh ? `<button type="button" class="btn btn-outline btn-sm" id="mqph-cancel">${escapeHtml(M.phNew)}</button>` : ""}
          </div>

          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>#</th><th>${escapeHtml(M.phTitle)}</th><th>${escapeHtml(M.phStatus)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
              <tbody>${phaseRows}</tbody>
            </table>
          </div>
        </details>
      `;

      // Media uploads (high clarity up to 1400px without watermark distortion on architectural plans)
      function readBlueprintImage(file, onDone) {
        if (!file) return;
        const r = new FileReader();
        r.onload = (ev) => {
          const im = new Image();
          im.onload = () => {
            const maxW = 1280;
            const sc = im.width > maxW ? (maxW / im.width) : 1;
            const c = document.createElement("canvas");
            c.width = Math.round(im.width * sc);
            c.height = Math.round(im.height * sc);
            c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
            try { onDone(c.toDataURL("image/jpeg", 0.85)); } catch { onDone(ev.target.result); }
          };
          im.src = ev.target.result;
        };
        r.readAsDataURL(file);
      }

      document.getElementById("adm-mq-int-file").addEventListener("change", (e) => {
        if (e.target.files[0]) readBlueprintImage(e.target.files[0], (d) => {
          mr.interiorPlanImage = d; saveStore(); renderMosqueRenovationEditor();
        });
      });
      document.getElementById("adm-mq-ext-file").addEventListener("change", (e) => {
        if (e.target.files[0]) readBlueprintImage(e.target.files[0], (d) => {
          mr.exteriorPlanImage = d; saveStore(); renderMosqueRenovationEditor();
        });
      });
      const clrInt = document.getElementById("adm-mq-int-clear");
      if (clrInt) clrInt.addEventListener("click", () => { mr.interiorPlanImage = ""; saveStore(); renderMosqueRenovationEditor(); });
      const clrExt = document.getElementById("adm-mq-ext-clear");
      if (clrExt) clrExt.addEventListener("click", () => { mr.exteriorPlanImage = ""; saveStore(); renderMosqueRenovationEditor(); });

      document.getElementById("adm-mq-pdf-file").addEventListener("change", (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = (ev) => {
          mr.planPdfUrl = ev.target.result;
          mr.planPdfName = f.name;
          saveStore();
          renderMosqueRenovationEditor();
        };
        r.readAsDataURL(f);
      });
      const clrPdf = document.getElementById("adm-mq-pdf-clear");
      if (clrPdf) clrPdf.addEventListener("click", () => { mr.planPdfUrl = ""; mr.planPdfName = ""; saveStore(); renderMosqueRenovationEditor(); });

      const origVis = pickLang(mr.visionIntro, lang);
      const origInt = pickLang(mr.interiorDesc, lang);
      const origExt = pickLang(mr.exteriorDesc, lang);
      const origPln = pickLang(mr.planIntro, lang);

      document.getElementById("adm-mq-save-texts").addEventListener("click", async () => {
        const stEl = document.getElementById("adm-mq-status");
        resetTranslateReport();
        if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = tAdm("translating"); }

        const nv = document.getElementById("adm-mq-vis").value.trim();
        const ni = document.getElementById("adm-mq-int-desc").value.trim();
        const ne = document.getElementById("adm-mq-ext-desc").value.trim();
        const np = document.getElementById("adm-mq-plan-intro").value.trim();

        const [trV, trI, trE, trP] = await Promise.all([
          (nv && nv !== origVis) ? autoTranslateToAllLangs(nv, lang) : null,
          (ni && ni !== origInt) ? autoTranslateToAllLangs(ni, lang) : null,
          (ne && ne !== origExt) ? autoTranslateToAllLangs(ne, lang) : null,
          (np && np !== origPln) ? autoTranslateToAllLangs(np, lang) : null
        ]);
        if (trV) mr.visionIntro = { ...(mr.visionIntro || {}), ...trV, [lang]: nv };
        if (trI) mr.interiorDesc = { ...(mr.interiorDesc || {}), ...trI, [lang]: ni };
        if (trE) mr.exteriorDesc = { ...(mr.exteriorDesc || {}), ...trE, [lang]: ne };
        if (trP) mr.planIntro = { ...(mr.planIntro || {}), ...trP, [lang]: np };

        const w = formatTranslateWarning(lang);
        saveStore();
        if (stEl) {
          stEl.className = w ? "alert-box alert-warn" : "alert-box alert-success";
          stEl.style.display = "block";
          stEl.textContent = w || ("✅ " + tAdm("savedOk"));
        }
      });

      const phCancel = document.getElementById("mqph-cancel");
      if (phCancel) phCancel.addEventListener("click", () => { editingMosquePhaseId = null; renderMosqueRenovationEditor(); });

      document.getElementById("mqph-save").addEventListener("click", async () => {
        const tVal = document.getElementById("mqph-title").value.trim();
        const dVal = document.getElementById("mqph-desc").value.trim();
        const timeframe = document.getElementById("mqph-time").value.trim();
        const status = document.getElementById("mqph-status").value || "planned";
        let progress = Math.max(0, Math.min(100, Math.round(Number(document.getElementById("mqph-pct").value) || 0)));
        if (status === "done" && progress < 100) progress = 100;
        if (!tVal) return;

        resetTranslateReport();
        const stEl = document.getElementById("adm-mq-status");
        if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = tAdm("translating"); }

        const [trT, trD] = await Promise.all([
          autoTranslateToAllLangs(tVal, lang),
          autoTranslateToAllLangs(dVal || tVal, lang)
        ]);
        const w = formatTranslateWarning(lang);
        const list = Array.isArray(mr.phases) ? mr.phases : [];
        if (editingMosquePhaseId) {
          const idx = list.findIndex(x => x.id === editingMosquePhaseId);
          if (idx >= 0) {
            list[idx] = {
              ...list[idx],
              timeframe, status, progress,
              title: { ...(list[idx].title || {}), ...trT, [lang]: tVal },
              desc: { ...(list[idx].desc || {}), ...trD, [lang]: dVal || tVal }
            };
          }
          editingMosquePhaseId = null;
        } else {
          list.push({
            id: "mp_" + Date.now(),
            timeframe: timeframe || `Fase ${list.length + 1}`,
            status, progress,
            title: trT,
            desc: trD
          });
        }
        mr.phases = list;
        saveStore();
        renderMosqueRenovationEditor();
        const stEl2 = document.getElementById("adm-mq-status");
        if (stEl2) {
          stEl2.className = w ? "alert-box alert-warn" : "alert-box alert-success";
          stEl2.style.display = "block";
          stEl2.textContent = w || ("✅ " + tAdm("savedOk"));
        }
      });

      wrap.querySelectorAll(".adm-edit-mqph").forEach(b => b.addEventListener("click", () => {
        editingMosquePhaseId = b.dataset.id; renderMosqueRenovationEditor();
      }));
      wrap.querySelectorAll(".adm-del-mqph").forEach(b => b.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        if (editingMosquePhaseId === b.dataset.id) editingMosquePhaseId = null;
        mr.phases = (mr.phases || []).filter(x => x.id !== b.dataset.id);
        saveStore(); renderMosqueRenovationEditor();
      }));
    })();
  }

  // ---- TAB 7: BOARD (WITH BIO), DONATIONS (CAMPAIGNS/VIPPS/QR), ZAKAT, HALAL, JANAZAH & CONSTANTS ----
  let editingCampaignId = null;
  let editingHalalId = null;
  let editingDealId = null;
  let editingEncId = null;
  let editingLeisureId = null;
  function renderAdmSettings() {
    const box = document.getElementById("adm-settings");
    if (!box) return;
    const lang = getLang();
    const s = STORE.settings;
    const editB = editingBoardId ? STORE.board.find(b => b.id === editingBoardId) : null;
    const SET_I18N = {
      nb: { vippsCode: "Vipps-kode / betalingslenke (QR / URL)", tickerSec: "Nyhetsstripe-varighet (sekunder – høyere = saktere)", hijriOff: "Hijri-justering (dager: -2 til +2)", bidMode: "BankID-modus", bidDemo: "Demo / Lokal (Fødselsnummer)", bidLive: "Produksjon (Ekte BankID OIDC Redirect)", bidRedir: "BankID Redirect / Callback URL" },
      en: { vippsCode: "Vipps Code / Payment Link (QR / URL)", tickerSec: "News Ticker Duration (seconds – higher = slower)", hijriOff: "Hijri Date Offset (days: -2 to +2)", bidMode: "BankID Login Mode", bidDemo: "Demo / Local (National ID verification)", bidLive: "Production (Live BankID OIDC Redirect)", bidRedir: "BankID Redirect / Callback URL" },
      ar: { vippsCode: "كود / رابط Vipps (QR أو رابط الدفع المباشر)", tickerSec: "مدة دورة شريط الأخبار بالثواني (كلما زاد الرقم أصبح أبطأ)", hijriOff: "إزاحة التاريخ الهجري (أيام: -2 إلى +2)", bidMode: "وضع تسجيل الدخول BankID", bidDemo: "تجريبي / محلي (التحقق من الرقم الوطني)", bidLive: "حقيقي (BankID Norge OIDC Redirect)", bidRedir: "رابط العودة BankID Redirect / Callback URL" },
      ur: { vippsCode: "Vipps کوڈ / ادائیگی لنک", tickerSec: "نیوز ٹکر کی مدت (سیکنڈ)", hijriOff: "ہجری تاریخ کی ترتیب (-2 سے +2 دن)", bidMode: "BankID لاگ ان موڈ", bidDemo: "ڈیمو / مقامی", bidLive: "لائیو BankID OIDC", bidRedir: "BankID Redirect URL" },
      fa: { vippsCode: "کد / لینک Vipps", tickerSec: "مدت نوار اخبار (ثانیه)", hijriOff: "تنظیم تاریخ هجری (-۲ تا +۲ روز)", bidMode: "حالت ورود BankID", bidDemo: "آزمایشی / محلی", bidLive: "زنده BankID OIDC", bidRedir: "آدرس بازگشت BankID Redirect URL" },
      ps: { vippsCode: "د Vipps کوډ / لینک", tickerSec: "د خبرونو پټۍ وخت (ثانیې)", hijriOff: "د هجري نېټې سمون (-۲ تر +۲ ورځې)", bidMode: "د BankID ننوتلو حالت", bidDemo: "آزمایښتي / سیمه‌ییز", bidLive: "ژوندی BankID OIDC", bidRedir: "د BankID Redirect URL" },
      so: { vippsCode: "Koodhka / Linkiga Vipps", tickerSec: "Muddada xariijinta wararka (ilbiriqsi)", hijriOff: "Hagaajinta taariikhda Hijriga (-2 ilaa +2)", bidMode: "Habka BankID", bidDemo: "Tijaabo / Gudaha", bidLive: "Toos (Live BankID OIDC)", bidRedir: "BankID Redirect URL" },
      tr: { vippsCode: "Vipps Kodu / Ödeme Bağlantısı", tickerSec: "Haber Bandı Süresi (saniye – yüksek = yavaş)", hijriOff: "Hicri Tarih Ayarı (-2 ile +2 gün)", bidMode: "BankID Modu", bidDemo: "Demo / Yerel", bidLive: "Canlı (BankID OIDC)", bidRedir: "BankID Redirect URL" },
      ku: { vippsCode: "Koda / Girêdana Vipps", tickerSec: "Dema şerîta nûçeyan (çirke)", hijriOff: "Rastkirina dîroka Hicrî (-2 heta +2 roj)", bidMode: "Moda BankID", bidDemo: "Demo / Herêmî", bidLive: "Zindî (BankID OIDC)", bidRedir: "BankID Redirect URL" }
    };
    const SL = SET_I18N[lang] || SET_I18N.nb;
    const CT_ADM = {
      nb: {
        campHead: "💛 Donasjonskampanjer med fremdriftslinje (vises i Støtt oss)",
        campTitle: "Kampanjetittel", campDesc: "Kort beskrivelse", campTarget: "Målbeløp (NOK)", campRaised: "Innsamlet så langt (NOK)", campVipps: "Eget Vipps-nr./lenke (valgfritt)", campSave: "Lagre kampanje", campNew: "+ Ny kampanje",
        zakatHead: "⚖️ Zakat- & Zakat al-Fitr-satser (NOK)", zGold: "Gullpris pr. gram (NOK – for Nisab 85g)", zSilver: "Sølvpris pr. gram (NOK – for Nisab 595g)", zFitr: "Zakat al-Fitr pr. person (NOK)", zSave: "Lagre Zakat-satser",
        halalHead: "🥩 Halal- & matbutikkguide i Harstad", hName: "Butikk / Restaurantnavn", hType: "Type", hTypeGro: "Dagligvare / Matbutikk", hTypeRes: "Restaurant / Kafé", hTypeOth: "Annet", hAddr: "Adresse", hMap: "Google Maps-lenke (valgfritt)", hNote: "Beskrivelse / Åpningstid", hSave: "Lagre sted", hNew: "+ Nytt sted",
        janHead: "🕊️ Gravferd & Janazah-komité (kontaktinfo)", jCoord: "Komité / Kontaktperson", jPhone: "Nødtelefon (+47)", jEmail: "E-post", jCem: "Info om muslimsk gravfelt i Harstad", jSave: "Lagre Janazah-info", dlHead: "🏷️ Tilbud & rabatter i Harstad-butikker (varsel på forsiden)", dlStore: "Butikknavn", dlBadge: "Rabattmerke (f.eks. -20%)", dlAddr: "Adresse (valgfritt)", dlMap: "Google Maps-lenke (valgfritt)", dlStart: "Vis fra dato", dlEnd: "Vis til dato", dlTitle: "Tilbudstittel", dlUrl: "Tilbudslenke (valgfritt)", dlDesc: "Beskrivelse av tilbudet", dlSave: "Lagre & publiser tilbud (9 språk)", dlNew: "+ Nytt tilbud"
      },
      en: {
        campHead: "💛 Donation Campaigns with Progress Bars (shown in Donate modal)",
        campTitle: "Campaign Title", campDesc: "Short Description", campTarget: "Target Goal (NOK)", campRaised: "Amount Raised (NOK)", campVipps: "Dedicated Vipps #/link (optional)", campSave: "Save Campaign", campNew: "+ New Campaign",
        zakatHead: "⚖️ Zakat & Zakat al-Fitr Rates (NOK)", zGold: "Gold Price per gram (NOK – 85g Nisab)", zSilver: "Silver Price per gram (NOK – 595g Nisab)", zFitr: "Zakat al-Fitr per person (NOK)", zSave: "Save Zakat Rates",
        halalHead: "🥩 Harstad Halal Shops & Food Directory", hName: "Shop / Restaurant Name", hType: "Type", hTypeGro: "Grocery / Market", hTypeRes: "Restaurant / Café", hTypeOth: "Other", hAddr: "Address", hMap: "Google Maps URL (optional)", hNote: "Description / Opening Hours", hSave: "Save Place", hNew: "+ New Place",
        janHead: "🕊️ Janazah & Burial Committee Contacts", jCoord: "Committee / Coordinator Name", jPhone: "Emergency Phone (+47)", jEmail: "Email", jCem: "Local Muslim Cemetery Info (Harstad)", jSave: "Save Janazah Info", dlHead: "🏷️ Harstad Store Deals & Discounts (Homepage Alert)", dlStore: "Store Name", dlBadge: "Discount Badge (e.g. -20%)", dlAddr: "Address (optional)", dlMap: "Google Maps URL (optional)", dlStart: "Display From", dlEnd: "Display Until", dlTitle: "Deal Title", dlUrl: "Deal URL (optional)", dlDesc: "Deal Description", dlSave: "Save & Publish Deal (9 langs)", dlNew: "+ New Deal"
      },
      ar: {
        campHead: "💛 حملات التبرع بشريط التقدّم الحي (تظهر في نافذة التبرع)",
        campTitle: "عنوان الحملة", campDesc: "وصف مختصر للحملة", campTarget: "المبلغ المستهدف (NOK)", campRaised: "المبلغ المجموع حتى الآن (NOK)", campVipps: "رقم أو رابط Vipps خاص بالحملة (اختياري)", campSave: "حفظ الحملة", campNew: "+ حملة جديدة",
        zakatHead: "⚖️ إعدادات حاسبة الزكاة وزكاة الفطر (بالكرونة NOK)", zGold: "سعر غرام الذهب 24 (NOK – لحساب نصاب 85غ)", zSilver: "سعر غرام الفضة (NOK – لنصاب 595غ)", zFitr: "قيمة زكاة الفطر للفرد (NOK)", zSave: "حفظ أسعار الزكاة والفطر",
        halalHead: "🥩 إدارة دليل المحلات والمطاعم الحلال في هارستاد", hName: "اسم المحل أو المطعم", hType: "النوع", hTypeGro: "بقالة / سوبرماركت", hTypeRes: "مطعم / مقهى", hTypeOth: "أخرى", hAddr: "العنوان", hMap: "رابط خرائط غوغل (اختياري)", hNote: "ملاحظات / المنتجات / أوقات العمل", hSave: "حفظ المكان", hNew: "+ مكان جديد",
        janHead: "🕊️ بيانات لجنة الجنائز والدفن في هارستاد", jCoord: "اسم اللجنة أو المنسّق", jPhone: "رقم التواصل السريع (+47)", jEmail: "البريد الإلكتروني", jCem: "معلومات القسم الإسلامي في المقبرة", jSave: "حفظ بيانات لجنة الجنائز", dlHead: "🏷️ إدارة عروض وتخفيضات متاجر هارستاد (تنبيه الصفحة الرئيسية)", dlStore: "اسم المتجر", dlBadge: "شارة الخصم (مثال: -20% أو عرض خاص)", dlAddr: "عنوان المتجر (اختياري)", dlMap: "رابط خرائط غوغل (اختياري)", dlStart: "بداية العرض", dlEnd: "نهاية العرض", dlTitle: "عنوان العرض", dlUrl: "رابط العرض (اختياري)", dlDesc: "تفاصيل العرض", dlSave: "حفظ ونشر العرض (9 لغات)", dlNew: "+ عرض جديد"
      },
      ur: {
        campHead: "💛 عطیات مہمات (پروگریس بار کے ساتھ)",
        campTitle: "مہم کا عنوان", campDesc: "مختصر تفصیل", campTarget: "ہدف (NOK)", campRaised: "جمع شدہ رقم (NOK)", campVipps: "مخصوص Vipps نمبر/لنک (اختیاری)", campSave: "مہم محفوظ کریں", campNew: "+ نئی مہم",
        zakatHead: "⚖️ زکوٰۃ اور فطرانہ کی شرحیں (NOK)", zGold: "سونے کی قیمت فی گرام (NOK)", zSilver: "چاندی کی قیمت فی گرام (NOK)", zFitr: "فطرانہ فی فرد (NOK)", zSave: "شرحیں محفوظ کریں",
        halalHead: "🥩 ہارسٹاڈ حلال دکانیں اور ریستوران", hName: "دکان / ریستوران کا نام", hType: "قسم", hTypeGro: "گروسری اسٹور", hTypeRes: "ریستوران", hTypeOth: "دیگر", hAddr: "پتہ", hMap: "گوگل میپس لنک (اختیاری)", hNote: "تفصیل / اوقات", hSave: "محفوظ کریں", hNew: "+ نیا مقام",
        janHead: "🕊️ جنازہ کمیٹی کے رابطہ نمبر", jCoord: "کمیٹی / رابطہ کار", jPhone: "ہنگامی فون (+47)", jEmail: "ای میل", jCem: "مقامی مسلم قبرستان کی معلومات", jSave: "جنازہ معلومات محفوظ کریں", dlHead: "🏷️ ہارسٹاڈ دکانوں کی آفرز اور رعایت (ہوم پیج الرٹ)", dlStore: "دکان کا نام", dlBadge: "رعایت بیج (مثلاً -20%)", dlAddr: "پتہ (اختیاری)", dlMap: "گوگل میپس لنک (اختیاری)", dlStart: "شروع کی تاریخ", dlEnd: "اختتام کی تاریخ", dlTitle: "آفر کا عنوان", dlUrl: "آفر لنک (اختیاری)", dlDesc: "آفر کی تفصیل", dlSave: "آفر محفوظ کریں (9 زبانیں)", dlNew: "+ نئی آفر"
      },
      fa: {
        campHead: "💛 کمپاین‌های جمع‌آوری کمک (با نوار پیشرفت)",
        campTitle: "عنوان کمپاین", campDesc: "توضیح کوتاه", campTarget: "هدف (NOK)", campRaised: "جمع‌آوری‌شده (NOK)", campVipps: "شماره/لینک Vipps اختصاصی (اختیاری)", campSave: "ذخیره کمپاین", campNew: "+ کمپاین جدید",
        zakatHead: "⚖️ نرخ‌های زکات و زکات فطر (NOK)", zGold: "قیمت طلا فی گرام (NOK)", zSilver: "قیمت نقره فی گرام (NOK)", zFitr: "زکات فطر فی نفر (NOK)", zSave: "ذخیره نرخ‌ها",
        halalHead: "🥩 فروشگاه‌ها و رستورانت‌های حلال هارستاد", hName: "نام فروشگاه / رستورانت", hType: "نوع", hTypeGro: "فروشگاه مواد غذایی", hTypeRes: "رستورانت", hTypeOth: "سایر", hAddr: "آدرس", hMap: "لینک گوگل مپس (اختیاری)", hNote: "توضیح / ساعات کاری", hSave: "ذخیره", hNew: "+ مکان جدید",
        janHead: "🕊️ تماس‌های کمیته جنازه", jCoord: "کمیته / هماهنگ‌کننده", jPhone: "تیلفون عاجل (+47)", jEmail: "ایمیل", jCem: "معلومات قبرستان مسلمانان", jSave: "ذخیره معلومات جنازه", dlHead: "🏷️ تخفیف‌های فروشگاه‌های هارستاد (هشدار صفحه اصلی)", dlStore: "نام فروشگاه", dlBadge: "نشان تخفیف (مثلاً -20%)", dlAddr: "آدرس (اختیاری)", dlMap: "لینک گوگل مپس (اختیاری)", dlStart: "تاریخ شروع", dlEnd: "تاریخ پایان", dlTitle: "عنوان تخفیف", dlUrl: "لینک تخفیف (اختیاری)", dlDesc: "توضیح تخفیف", dlSave: "ذخیره تخفیف (۹ زبان)", dlNew: "+ تخفیف جدید"
      },
      ps: {
        campHead: "💛 د مرستو کمپاینونه (د پرمختګ پټې سره)",
        campTitle: "د کمپاین سرلیک", campDesc: "لنډه تشریح", campTarget: "موخه (NOK)", campRaised: "راټول شوي (NOK)", campVipps: "ځانګړې Vipps شمېره/لینک (اختیاري)", campSave: "کمپاین ثبتول", campNew: "+ نوی کمپاین",
        zakatHead: "⚖️ د زکات او سرسایې نرخونه (NOK)", zGold: "د یو ګرام سرو زرو بیه (NOK)", zSilver: "د یو ګرام سپینو زرو بیه (NOK)", zFitr: "سرسایه فی کس (NOK)", zSave: "نرخونه ثبتول",
        halalHead: "🥩 د هارسټاد حلال پلورنځي او رستورانتونه", hName: "د پلورنځي / رستورانت نوم", hType: "ډول", hTypeGro: "خوراکي پلورنځی", hTypeRes: "رستورانت", hTypeOth: "نور", hAddr: "پته", hMap: "د ګوګل نقشې لینک (اختیاري)", hNote: "تشریح / ساعتونه", hSave: "ثبتول", hNew: "+ نوی ځای",
        janHead: "🕊️ د جنازې کمیټې اړیکې", jCoord: "کمیټه / همغږی کوونکی", jPhone: "بېړنی ټیلیفون (+47)", jEmail: "برېښنالیک", jCem: "د مسلمانانو هدیرې معلومات", jSave: "د جنازې معلومات ثبتول", dlHead: "🏷️ د هارسټاد پلورنځیو تخفیفونه", dlStore: "د پلورنځي نوم", dlBadge: "د تخفیف نښه (لکه -20%)", dlAddr: "پته (اختیاري)", dlMap: "د ګوګل نقشې لینک (اختیاري)", dlStart: "د پیل نېټه", dlEnd: "د پای نېټه", dlTitle: "د تخفیف سرلیک", dlUrl: "د تخفیف لینک (اختیاري)", dlDesc: "د تخفیف تشریح", dlSave: "تخفیف ثبتول (۹ ژبې)", dlNew: "+ نوی تخفیف"
      },
      so: {
        campHead: "💛 Ololaha Tabaruca (oo leh cabbirka horumarka)",
        campTitle: "Cinwaanka ololaha", campDesc: "Sharaxaad kooban", campTarget: "Hadafka (NOK)", campRaised: "Inta la ururiyay (NOK)", campVipps: "Vipps gaar ah (ikhtiyaari)", campSave: "Kaydi ololaha", campNew: "+ Olole cusub",
        zakatHead: "⚖️ Qiimaha Zakada & Zakaatul Fidriga (NOK)", zGold: "Qiimaha dahabka / garaam (NOK)", zSilver: "Qiimaha qalinka / garaam (NOK)", zFitr: "Zakaatul Fidriga qofkiiba (NOK)", zSave: "Kaydi qiimaha",
        halalHead: "🥩 Dukaamada & Maqaayadaha Xalaasha (Harstad)", hName: "Magaca dukaanka / maqaayadda", hType: "Nooca", hTypeGro: "Dukaan raashin", hTypeRes: "Maqaayad", hTypeOth: "Kale", hAddr: "Ciwaanka", hMap: "Linkiga Google Maps", hNote: "Faahfaahin / Saacadaha", hSave: "Kaydi", hNew: "+ Goob cusub",
        janHead: "🕊️ Guddiga Janaasada & Aaska (Harstad)", jCoord: "Guddiga / Xiriiriyaha", jPhone: "Telefoonka degdegga ah (+47)", jEmail: "Iimaylka", jCem: "Macluumaadka qabuuraha Muslimiinta", jSave: "Kaydi xogta Janaasada", dlHead: "🏷️ Qiimo-dhimista Dukaamada Harstad (Ogeysiiska Bogga Hore)", dlStore: "Magaca dukaanka", dlBadge: "Calaamadda (-20%)", dlAddr: "Ciwaanka (ikhtiyaari)", dlMap: "Google Maps (ikhtiyaari)", dlStart: "Laga bilaabo", dlEnd: "Ilaa taariikhda", dlTitle: "Cinwaanka qiimo-dhimista", dlUrl: "Linkiga (ikhtiyaari)", dlDesc: "Faahfaahinta", dlSave: "Kaydi qiimo-dhimista (9 luqadood)", dlNew: "+ Cusub"
      },
      tr: {
        campHead: "💛 İlerleme Çubuklu Bağış Kampanyaları",
        campTitle: "Kampanya Başlığı", campDesc: "Kısa Açıklama", campTarget: "Hedef Tutar (NOK)", campRaised: "Toplanan Tutar (NOK)", campVipps: "Özel Vipps No/Bağlantı (isteğe bağlı)", campSave: "Kampanyayı Kaydet", campNew: "+ Yeni Kampanya",
        zakatHead: "⚖️ Zekât ve Fitre Birim Fiyatları (NOK)", zGold: "Gram Altın Fiyatı (NOK – 85g Nisap)", zSilver: "Gram Gümüş Fiyatı (NOK – 595g Nisap)", zFitr: "Kişi Başı Fitre (NOK)", zSave: "Zekât Oranlarını Kaydet",
        halalHead: "🥩 Harstad Helal Market & Restoran Rehberi", hName: "İşletme Adı", hType: "Tür", hTypeGro: "Market", hTypeRes: "Restoran / Kafe", hTypeOth: "Diğer", hAddr: "Adres", hMap: "Google Maps Bağlantısı", hNote: "Açıklama / Saatler", hSave: "Yeri Kaydet", hNew: "+ Yeni Yer",
        janHead: "🕊️ Cenaze (Janazah) Komitesi İletişim", jCoord: "Komite / Sorumlu Adı", jPhone: "Acil Telefon (+47)", jEmail: "E-posta", jCem: "Harstad Müslüman Mezarlığı Bilgisi", jSave: "Cenaze Bilgilerini Kaydet", dlHead: "🏷️ Harstad Mağaza İndirimleri & Fırsatlar (Ana Sayfa Uyarısı)", dlStore: "Mağaza Adı", dlBadge: "İndirim Etiketi (ör. -20%)", dlAddr: "Adres (isteğe bağlı)", dlMap: "Google Maps (isteğe bağlı)", dlStart: "Başlangıç", dlEnd: "Bitiş", dlTitle: "Kampanya Başlığı", dlUrl: "Kampanya Linki (isteğe bağlı)", dlDesc: "Açıklama", dlSave: "Kaydet & Yayınla (9 dil)", dlNew: "+ Yeni Fırsat"
      },
      ku: {
        campHead: "💛 Kampanyayên Bexşê (bi xeta pêşketinê)",
        campTitle: "Sernavê Kampanyayê", campDesc: "Kurteşîrove", campTarget: "Armanc (NOK)", campRaised: "Komkirî (NOK)", campVipps: "Vipps a taybet (bijarte)", campSave: "Kampanyayê tomar bike", campNew: "+ Kampanyaya nû",
        zakatHead: "⚖️ Nirxên Zekat û Fitrê (NOK)", zGold: "Bihayê zêrê / gram (NOK)", zSilver: "Bihayê zîvê / gram (NOK)", zFitr: "Fitrê ji bo her kesî (NOK)", zSave: "Nirxan tomar bike",
        halalHead: "🥩 Rêbera Firoşgehên Helal li Harstad", hName: "Navê firoşgeh / xwaringehê", hType: "Cure", hTypeGro: "Market", hTypeRes: "Xwaringeh", hTypeOth: "Din", hAddr: "Navnîşan", hMap: "Girêdana Google Maps", hNote: "Şîrove / Demjimêr", hSave: "Cihê tomar bike", hNew: "+ Cihê nû",
        janHead: "🕊️ Komîteya Cenaze û Veşartinê (Harstad)", jCoord: "Navê komîteyê / berpirsî", jPhone: "Telefona bilez (+47)", jEmail: "E-name", jCem: "Agahiya goristana misilmanan", jSave: "Agahiyan tomar bike", dlHead: "🏷️ Daxistinên Firoşgehên Harstad (Hişyariya Serûpelê)", dlStore: "Navê firoşgehê", dlBadge: "Nîşan (-20%)", dlAddr: "Navnîşan (bijarte)", dlMap: "Google Maps (bijarte)", dlStart: "Destpêk", dlEnd: "Dawî", dlTitle: "Sernavê daxistinê", dlUrl: "Girêdan (bijarte)", dlDesc: "Şîrove", dlSave: "Tomar bike (9 ziman)", dlNew: "+ Pêşniyara nû"
      }
    };
    const CTA = CT_ADM[lang] || CT_ADM.nb;
    hydrateCommunityToolsDefaults(STORE);
    const campaigns = s.donationCampaigns || [];
    const editC = editingCampaignId ? campaigns.find(c => c.id === editingCampaignId) : null;
    const halalList = s.halalPlaces || [];
    const editH = editingHalalId ? halalList.find(h => h.id === editingHalalId) : null;
    const dealsList = s.deals || [];
    const editD = editingDealId ? dealsList.find(d => d.id === editingDealId) : null;
    const dealRows = dealsList.map(d => `
      <tr style="${(d.visible === false || d.active === false) ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;min-width:170px;">
          ${isSuperAdmin() ? `<input type="checkbox" class="adm-vis-chk adm-vis-dl-chk" data-id="${d.id}" ${d.visible !== false && d.active !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}
          <strong>${escapeHtml(d.storeName || "")}</strong>${d.badge ? ` <span style="background:#0b2239;color:#f6dc9b;border-radius:99px;padding:1px 7px;font-size:0.72rem;font-weight:800;">${escapeHtml(d.badge)}</span>` : ""}
          <br/><small style="color:var(--ink-muted);">${escapeHtml(pickLang(d.title, lang))}</small>
        </td>
        <td style="white-space:nowrap;">${escapeHtml(d.startDate || "—")} → ${escapeHtml(d.endDate || "—")}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-dl" data-id="${d.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-outline btn-sm adm-tog-dl" data-id="${d.id}">${d.active !== false ? "⏸️" : "▶️"}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-dl" data-id="${d.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");
    const jz = s.janazah || DEFAULT_JANAZAH_CONFIG;
    const ctEmails = s.contactEmails || { general: "post@norkultursenter.no", help: "post@norkultursenter.no", suggestions: "post@norkultursenter.no", webhookUrl: "" };
    const customLeisure = s.customLeisurePlaces || [];
    const editLs = editingLeisureId ? customLeisure.find(x => x.id === editingLeisureId) : null;
    const CT_MAIL_LS_ADM = {
      nb: {
        emHead: "📧 E-postmottakere for «Kontakt, Hjelp & Forslag» (auto-oversettes til norsk & arabisk)",
        emNote: "Alle meldinger fra nettstedet (uansett hvilke av de 9 språkene som brukes) sendes automatisk med både norsk og arabisk versjon til e-postadressen for hver avdeling.",
        emGen: "E-post for generelle henvendelser (Kontakt oss)",
        emHelp: "E-post for hjelpeforespørsler (Be om hjelp)",
        emSug: "E-post for medlemsforslag (Send ditt forslag)",
        emHook: "Valgfri server / Webhook API URL (for direkte innsending uten e-postklient)",
        emSave: "Lagre avdelings-e-poster",
        lsHead: "🏖️ Egne familie- & fritidssteder i Harstad (parker, lekeplasser, strender)",
        lsName: "Stedsnavn",
        lsCat: "Kategori",
        lsCatPark: "🌳 Park & natur",
        lsCatBeach: "🏖️ Strand & fjord",
        lsCatKids: "🎠 Lekeplass & inneaktivitet",
        lsAddr: "Område / Adresse",
        lsMap: "Google Maps-lenke (valgfritt)",
        lsNote: "Beskrivelse for muslimske familier (auto-oversettes til alle 9 språk)",
        lsSave: "Lagre fritidssted (9 språk)",
        lsNew: "+ Nytt sted"
      },
      en: {
        emHead: "📧 Department Emails for «Contact, Help & Suggestions» (Auto-translated to Norwegian & Arabic)",
        emNote: "Every message submitted in any of the 9 languages is automatically formatted in BOTH Norwegian and Arabic and routed to its department email below.",
        emGen: "General Contact Email (Contact Us)",
        emHelp: "Confidential Help Requests Email (Request Help)",
        emSug: "Member Suggestions Email (Send Your Suggestion)",
        emHook: "Optional Direct Email Webhook / API URL (for direct server dispatch)",
        emSave: "Save Department Emails",
        lsHead: "🏖️ Custom Family Leisure Places in Harstad (Parks, Playgrounds, Beaches)",
        lsName: "Place Name",
        lsCat: "Category",
        lsCatPark: "🌳 Parks & Nature",
        lsCatBeach: "🏖️ Beaches & Fjords",
        lsCatKids: "🎠 Kids & Indoor Play",
        lsAddr: "Area / Address",
        lsMap: "Google Maps URL (optional)",
        lsNote: "Family-friendly description (auto-translated to all 9 languages)",
        lsSave: "Save Leisure Place (9 langs)",
        lsNew: "+ New Place"
      },
      ar: {
        emHead: "📧 عناوين البريد الإلكتروني لأقسام «راسلنا، طلب المساعدة، وأرسل مقترحك»",
        emNote: "كل رسالة ترد من الموقع بأي لغة من اللغات التسع تُترجم تلقائياً وتُرسل بالنرويجية والعربية معاً إلى البريد المخصص لكل قسم أدناه (يمكنك تحديثها فور حجز الدومين وإنشاء الإيميلات الرسمية).",
        emGen: "بريد قسم الاستفسارات العامة (راسلنا)",
        emHelp: "بريد قسم طلب المساعدة السري (طلب المساعدة)",
        emSug: "بريد قسم مقترحات الأعضاء (أرسل مقترحك)",
        emHook: "رابط خادم إرسال مباشر Webhook / API (اختياري للإرسال الصامت المباشر مستقبلاً)",
        emSave: "حفظ عناوين البريد للأقسام",
        lsHead: "🏖️ إدارة أماكن الترفيه والحدائق والشواطئ الأسرية في هارستاد",
        lsName: "اسم المكان",
        lsCat: "التصنيف",
        lsCatPark: "🌳 حدائق ومتنزهات وطبيعة",
        lsCatBeach: "🏖️ شواطئ ومضائق بحرية",
        lsCatKids: "🎠 ألعاب أطفال وأماكن مغلقة",
        lsAddr: "المنطقة / العنوان",
        lsMap: "رابط خرائط غوغل (اختياري)",
        lsNote: "وصف المكان وملاءمته للأسرة المسلمة (يُترجم تلقائياً لجميع اللغات التسع)",
        lsSave: "حفظ المكان الترفيهي (9 لغات)",
        lsNew: "+ مكان جديد"
      },
      ur: {
        emHead: "📧 رابطہ، مدد اور تجاویز کے لیے شعبہ وار ای میلز (نارویجن + عربی ترجمہ)",
        emNote: "ویب سائٹ سے کسی بھی زبان میں بھیجا گیا پیغام خودکار طور پر نارویجن اور عربی دونوں میں متعلقہ ای میل پر بھیجا جائے گا۔",
        emGen: "عمومی رابطہ ای میل",
        emHelp: "مدد کی درخواست ای میل",
        emSug: "ارکان کی تجاویز ای میل",
        emHook: "اختیاری Webhook / API URL",
        emSave: "ای میلز محفوظ کریں",
        lsHead: "🏖️ ہارسٹاڈ کے خاندانی تفریحی مقامات (پارکس، ساحل، کھیل)",
        lsName: "مقام کا نام",
        lsCat: "زمرہ",
        lsCatPark: "🌳 پارکس اور فطرت",
        lsCatBeach: "🏖️ ساحل",
        lsCatKids: "🎠 بچوں کے کھیل",
        lsAddr: "پتہ / علاقہ",
        lsMap: "گوگل میپس لنک (اختیاری)",
        lsNote: "خاندانی تفصیل (9 زبانوں میں خودکار ترجمہ)",
        lsSave: "مقام محفوظ کریں (9 زبانیں)",
        lsNew: "+ نیا مقام"
      },
      fa: {
        emHead: "📧 ایمیل‌های بخش‌های تماس، کمک و پیشنهادها (ترجمه نارویژی + عربی)",
        emNote: "هر پیام ارسالی به هر زبان به‌طور خودکار به هر دو زبان نارویژی و عربی ترجمه و به ایمیل بخش مربوطه ارسال می‌شود.",
        emGen: "ایمیل تماس عمومی",
        emHelp: "ایمیل درخواست کمک",
        emSug: "ایمیل پیشنهادهای اعضا",
        emHook: "لینک اختیاری Webhook / API",
        emSave: "ذخیره ایمیل‌ها",
        lsHead: "🏖️ مکان‌های تفریح خانوادگی هارستاد (پارک، ساحل، بازی)",
        lsName: "نام مکان",
        lsCat: "دسته",
        lsCatPark: "🌳 پارک و طبیعت",
        lsCatBeach: "🏖️ ساحل",
        lsCatKids: "🎠 بازی کودکان",
        lsAddr: "آدرس / منطقه",
        lsMap: "لینک گوگل مپس (اختیاری)",
        lsNote: "توضیح خانوادگی (ترجمه خودکار به ۹ زبان)",
        lsSave: "ذخیره مکان (۹ زبان)",
        lsNew: "+ مکان جدید"
      },
      ps: {
        emHead: "📧 د اړیکې، مرستې او وړاندیزونو برېښنالیکونه (نارویژي + عربي)",
        emNote: "هر پیغام چې په هره ژبه واستول شي په اتومات ډول نارویژي او عربي ته ژباړل کېږي.",
        emGen: "د عمومي اړیکې برېښنالیک",
        emHelp: "د مرستې غوښتنې برېښنالیک",
        emSug: "د وړاندیزونو برېښنالیک",
        emHook: "اختیاري Webhook / API لینک",
        emSave: "برېښنالیکونه ثبتول",
        lsHead: "🏖️ د هارسټاد کورني تفریحي ځایونه (پارکونه، ساحل، لوبې)",
        lsName: "د ځای نوم",
        lsCat: "کټګوري",
        lsCatPark: "🌳 پارک او طبیعت",
        lsCatBeach: "🏖️ ساحل",
        lsCatKids: "🎠 د ماشومانو لوبې",
        lsAddr: "پته / سیمه",
        lsMap: "ګوګل نقشه (اختیاري)",
        lsNote: "کورنۍ تشریح (۹ ژبو ته اتومات ژباړه)",
        lsSave: "ځای ثبتول (۹ ژبې)",
        lsNew: "+ نوی ځای"
      },
      so: {
        emHead: "📧 Iimayllada Qaybaha «Xiriirka, Caawimaadda & Soo-jeedinta» (Norsk + Carabi)",
        emNote: "Fariin kasta oo laga soo diro bogga si toos ah ayaa loogu turjumaa Norwiiji iyo Carabi labadaba waxaana loo diraa iimaylka qaybteeda.",
        emGen: "Iimaylka Xiriirka Guud",
        emHelp: "Iimaylka Codsiyada Caawimaadda",
        emSug: "Iimaylka Soo-jeedinta Xubnaha",
        emHook: "Webhook / API URL (ikhtiyaari)",
        emSave: "Kaydi Iimayllada",
        lsHead: "🏖️ Goobaha Madadaalada Qoyska ee Harstad",
        lsName: "Magaca Goobta",
        lsCat: "Nooca",
        lsCatPark: "🌳 Beero & Dabeecad",
        lsCatBeach: "🏖️ Xeebaha",
        lsCatKids: "🎠 Ciyaaraha Carruurta",
        lsAddr: "Ciwaanka",
        lsMap: "Google Maps (ikhtiyaari)",
        lsNote: "Faahfaahinta qoyska (9 luqadood)",
        lsSave: "Kaydi Goobta (9 luqadood)",
        lsNew: "+ Goob cusub"
      },
      tr: {
        emHead: "📧 «İletişim, Yardım & Öneri» Bölüm E-postaları (Norveççe + Arapça Otomatik Çeviri)",
        emNote: "Siteden 9 dilden herhangi biriyle gönderilen her mesaj otomatik olarak hem Norveççe hem Arapça hazırlanıp ilgili bölüm e-postasına yönlendirilir.",
        emGen: "Genel İletişim E-postası",
        emHelp: "Gizli Yardım Talepleri E-postası",
        emSug: "Üye Önerileri E-postası",
        emHook: "İsteğe Bağlı Webhook / API URL",
        emSave: "Bölüm E-postalarını Kaydet",
        lsHead: "🏖️ Harstad Aile & Dinlenme Yerleri (Parklar, Oyun Alanları, Plajlar)",
        lsName: "Yer Adı",
        lsCat: "Kategori",
        lsCatPark: "🌳 Park & Doğa",
        lsCatBeach: "🏖️ Plaj & Fiyort",
        lsCatKids: "🎠 Çocuk & Kapalı Oyun",
        lsAddr: "Adres / Bölge",
        lsMap: "Google Maps Bağlantısı (isteğe bağlı)",
        lsNote: "Aile dostu açıklama (9 dile otomatik çeviri)",
        lsSave: "Yeri Kaydet (9 dil)",
        lsNew: "+ Yeni Yer"
      },
      ku: {
        emHead: "📧 E-nameyên Beşên «Têkilî, Alîkarî & Pêşniyar» (Norwêcî + Erebî)",
        emNote: "Her peyama ku bi her yek ji 9 zimanan tê şandin bi xweber hem bi Norwêcî hem bi Erebî ji e-nameya beşa xwe re tê şandin.",
        emGen: "E-nameya Têkiliya Giştî",
        emHelp: "E-nameya Daxwazên Alîkariyê",
        emSug: "E-nameya Pêşniyarên Endaman",
        emHook: "Webhook / API URL (bijarte)",
        emSave: "E-nameyan Tomar bike",
        lsHead: "🏖️ Cihên Şahî û Bêhnvedanê yên Malbatê li Harstad",
        lsName: "Navê Cihî",
        lsCat: "Beş",
        lsCatPark: "🌳 Park & Xweza",
        lsCatBeach: "🏖️ Perav",
        lsCatKids: "🎠 Lîstika Zarokan",
        lsAddr: "Navnîşan",
        lsMap: "Google Maps (bijarte)",
        lsNote: "Şîrove ji bo malbatan (9 ziman)",
        lsSave: "Cihî Tomar bike (9 ziman)",
        lsNew: "+ Cihê nû"
      }
    };
    const CML = CT_MAIL_LS_ADM[lang] || CT_MAIL_LS_ADM.nb;
    const lsRows = customLeisure.map(ls => `
      <tr style="${ls.visible === false ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;min-width:170px;">
          ${isSuperAdmin() ? `<input type="checkbox" class="adm-vis-chk adm-vis-ls-chk" data-id="${ls.id}" ${ls.visible !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}
          <strong>${escapeHtml(ls.name || "")}</strong>${ls.address ? `<br/><small style="color:var(--ink-muted);">${escapeHtml(ls.address)}</small>` : ""}
        </td>
        <td>${escapeHtml(ls.cat === "beach" ? CML.lsCatBeach : (ls.cat === "kids" ? CML.lsCatKids : CML.lsCatPark))}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-ls" data-id="${ls.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-ls" data-id="${ls.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");
    const recCfg = s.recurringDonation || { enabled: true, amounts: [100, 200, 300, 500], vippsRecurringUrl: "", vippsRecurringApiUrl: "", avtaleGiroKid: "", taxDeductibleEnabled: false };
    const pledgesList = STORE.recurringPledges || [];
    const customEncList = s.customEncyclopedia || [];
    const editEnc = editingEncId ? customEncList.find(x => x.id === editingEncId) : null;
    const REC_ENC_ADM = {
      nb: {
        recHead: "🔄 Fast månedlig giver (Faste gaver – Bank & Vipps Recurring)",
        recEnable: "Aktiver fanen «Fast månedlig giver» i Støtt oss",
        recAmounts: "Foreslåtte beløp pr. måned (NOK, adskilt med komma)",
        recVippsUrl: "Direkte lenke til Vipps Faste Betalinger / giverportal (valgfritt)",
        recVippsApi: "Vipps Recurring API Endpoint (Cloudflare Worker / Firebase Function)",
        recKid: "AvtaleGiro / KID-nummer (valgfritt)",
        recTax: "Vis merknad om skattefradrag (kun hvis godkjent av Skatteetaten)",
        recSave: "Lagre innstillinger for faste gaver",
        pledgeHead: "Registrerte faste givere (lokalt på enheten – GDPR)",
        pledgeExport: "📤 Eksporter CSV",
        encHead: "📚 Islamsk leksikon & Qaf AI-integrasjon",
        qafUrl: "Qaf AI nettadresse / app-lenke",
        qafApi: "Qaf AI API Endpoint (valgfritt – for direkte svar i vinduet senere)",
        qafSave: "Lagre Qaf AI-innstillinger",
        encAddHead: "Legg til / rediger eget spørsmål i leksikonet (auto-oversettes til alle 9 språk)",
        encCat: "Kategori",
        encTitle: "Spørsmål / Tittel",
        encBody: "Svar / Forklaring",
        encSave: "Lagre i leksikonet (9 språk)",
        encNew: "+ Nytt spørsmål"
      },
      en: {
        recHead: "🔄 Monthly Recurring Donations (Faste gaver – Bank & Vipps Recurring)",
        recEnable: "Enable «Monthly Recurring Donor» tab inside Donate modal",
        recAmounts: "Suggested monthly amounts (NOK, comma-separated)",
        recVippsUrl: "Direct Vipps Recurring / Donor Portal URL (optional)",
        recVippsApi: "Vipps Recurring API Endpoint (Cloudflare Worker / Firebase Function)",
        recKid: "AvtaleGiro / KID Reference (optional)",
        recTax: "Show tax deduction notice (enable only if Skatteetaten approved)",
        recSave: "Save Recurring Donation Settings",
        pledgeHead: "Recorded Monthly Donor Pledges (Local GDPR-private)",
        pledgeExport: "📤 Export CSV",
        encHead: "📚 Islamic Encyclopedia & Qaf AI Integration",
        qafUrl: "Qaf AI Website / App URL",
        qafApi: "Qaf AI API Endpoint (optional – for future in-modal live replies)",
        qafSave: "Save Qaf AI Settings",
        encAddHead: "Add / Edit Custom Encyclopedia Entry (auto-translated to all 9 languages)",
        encCat: "Category",
        encTitle: "Question / Topic Title",
        encBody: "Answer / Explanation",
        encSave: "Save to Encyclopedia (9 langs)",
        encNew: "+ New Entry"
      },
      ar: {
        recHead: "🔄 إعدادات التبرع الشهري الثابت (Faste gaver – التحويل البنكي وVipps Recurring)",
        recEnable: "تفعيل تبويب «التبرع الشهري الثابت» داخل نافذة التبرع",
        recAmounts: "المبالغ الشهرية المقترحة (NOK مفصولة بفاصلة)",
        recVippsUrl: "رابط الاشتراك الشهري المباشر في Vipps (اختياري)",
        recVippsApi: "رابط واجهة Vipps Recurring API الخلفية (Cloudflare Worker / Firebase)",
        recKid: "رقم KID / AvtaleGiro (اختياري)",
        recTax: "إظهار ملاحظة الإعفاء الضريبي Skattefradrag (يُفعّل فقط بعد اعتماد Skatteetaten)",
        recSave: "حفظ إعدادات التبرع الشهري",
        pledgeHead: "سجل تعهدات المتبرعين الشهريين (محلي على الجهاز لحماية الخصوصية GDPR)",
        pledgeExport: "📤 تصدير CSV",
        encHead: "📚 إدارة الموسوعة الإسلامية والربط مع تطبيق Qaf AI",
        qafUrl: "رابط تطبيق / موقع Qaf AI",
        qafApi: "رابط واجهة Qaf AI API (اختياري — للتكامل المباشر داخل النافذة مستقبلاً)",
        qafSave: "حفظ إعدادات Qaf AI",
        encAddHead: "إضافة / تعديل موضوع أو سؤال في الموسوعة (يُترجم تلقائياً لجميع اللغات التسع)",
        encCat: "القسم",
        encTitle: "عنوان الموضوع أو السؤال",
        encBody: "الإجابة والشرح",
        encSave: "حفظ ونشر في الموسوعة (9 لغات)",
        encNew: "+ موضوع جديد"
      },
      ur: {
        recHead: "🔄 ماہانہ مستقل عطیات (Faste gaver – بینک اور Vipps Recurring)",
        recEnable: "عطیات ونڈو میں ماہانہ مستقل عطیات ٹیب فعال کریں",
        recAmounts: "تجویز کردہ ماہانہ رقوم (NOK)",
        recVippsUrl: "Vipps Recurring براہِ راست لنک (اختیاری)",
        recVippsApi: "Vipps Recurring API Endpoint (اختیاری)",
        recKid: "AvtaleGiro / KID نمبر (اختیاری)",
        recTax: "ٹیکس چھوٹ (Skattefradrag) نوٹ دکھائیں",
        recSave: "ماہانہ عطیات کی ترتیبات محفوظ کریں",
        pledgeHead: "ماہانہ عطیہ دہندگان کے وعدے (مقامی GDPR)",
        pledgeExport: "📤 CSV ایکسپورٹ",
        encHead: "📚 اسلامی انسائیکلوپیڈیا اور Qaf AI",
        qafUrl: "Qaf AI ویب/ایپ لنک",
        qafApi: "Qaf AI API Endpoint (اختیاری)",
        qafSave: "Qaf AI ترتیبات محفوظ کریں",
        encAddHead: "انسائیکلوپیڈیا میں نیا سوال شامل / ترمیم کریں (9 زبانیں)",
        encCat: "زمرہ",
        encTitle: "عنوان / سوال",
        encBody: "جواب / وضاحت",
        encSave: "محفوظ کریں (9 زبانیں)",
        encNew: "+ نیا سوال"
      },
      fa: {
        recHead: "🔄 کمک‌های ماهانه ثابت (Faste gaver – بانک و Vipps Recurring)",
        recEnable: "فعال‌سازی تب کمک ماهانه ثابت در پنجره کمک‌ها",
        recAmounts: "مبالغ پیشنهادی ماهانه (NOK)",
        recVippsUrl: "لینک مستقیم Vipps Recurring (اختیاری)",
        recVippsApi: "آدرس Vipps Recurring API (اختیاری)",
        recKid: "شماره AvtaleGiro / KID (اختیاری)",
        recTax: "نمایش نکته تخفیف مالیاتی (Skattefradrag)",
        recSave: "ذخیره تنظیمات کمک ماهانه",
        pledgeHead: "تعهدهای حامیان ماهانه (ذخیره محلی GDPR)",
        pledgeExport: "📤 خروجی CSV",
        encHead: "📚 دانشنامه اسلامی و Qaf AI",
        qafUrl: "لینک وب/اپ Qaf AI",
        qafApi: "آدرس Qaf AI API (اختیاری)",
        qafSave: "ذخیره تنظیمات Qaf AI",
        encAddHead: "افزودن / ویرایش پرسش در دانشنامه (۹ زبان)",
        encCat: "دسته",
        encTitle: "عنوان / پرسش",
        encBody: "پاسخ / توضیح",
        encSave: "ذخیره (۹ زبان)",
        encNew: "+ پرسش جدید"
      },
      ps: {
        recHead: "🔄 میاشتنۍ دوامداره مرستې (Faste gaver – بانک او Vipps)",
        recEnable: "د مرستو په کړکۍ کې میاشتنۍ برخه فعاله کړئ",
        recAmounts: "وړاندیز شوې میاشتنۍ اندازې (NOK)",
        recVippsUrl: "د Vipps Recurring مستقیم لینک (اختیاري)",
        recVippsApi: "د Vipps Recurring API پته (اختیاري)",
        recKid: "AvtaleGiro / KID شمېره (اختیاري)",
        recTax: "د مالیې تخفیف (Skattefradrag) یادونه وښایاست",
        recSave: "د میاشتنۍ مرستې ترتیبات ثبتول",
        pledgeHead: "د میاشتنیو ملاتړو ژمنې (محرم GDPR)",
        pledgeExport: "📤 CSV صادرول",
        encHead: "📚 اسلامي پوهنغونډ او Qaf AI",
        qafUrl: "د Qaf AI ویب/اپ لینک",
        qafApi: "د Qaf AI API پته (اختیاري)",
        qafSave: "د Qaf AI ترتیبات ثبتول",
        encAddHead: "په پوهنغونډ کې نوې پوښتنه زیاتول / سمول (۹ ژبې)",
        encCat: "کټګوري",
        encTitle: "سرلیک / پوښتنه",
        encBody: "ځواب / تشریح",
        encSave: "ثبتول (۹ ژبې)",
        encNew: "+ نوې پوښتنه"
      },
      so: {
        recHead: "🔄 Tabaruca Billeedka Joogtada ah (Faste gaver – Bank & Vipps)",
        recEnable: "Shid qaybta tabaruca billeedka",
        recAmounts: "Qaddarrada bisha (NOK)",
        recVippsUrl: "Linkiga Vipps Faste Betalinger (ikhtiyaari)",
        recVippsApi: "Vipps Recurring API Endpoint (ikhtiyaari)",
        recKid: "AvtaleGiro / KID (ikhtiyaari)",
        recTax: "Muuji ogeysiiska Skattefradrag",
        recSave: "Kaydi mîhengaha",
        pledgeHead: "Diiwaanka ballanqaadyada billeedka (GDPR)",
        pledgeExport: "📤 Dhoofi CSV",
        encHead: "📚 Qaamuuska Islaamka & Qaf AI",
        qafUrl: "Linkiga Qaf AI",
        qafApi: "Qaf AI API Endpoint (ikhtiyaari)",
        qafSave: "Kaydi Qaf AI",
        encAddHead: "Ku dar / wax ka beddel mawduuc (9 luqadood)",
        encCat: "Qaybta",
        encTitle: "Su'aal / Cinwaan",
        encBody: "Jawaab / Faahfaahin",
        encSave: "Kaydi (9 luqadood)",
        encNew: "+ Cusub"
      },
      tr: {
        recHead: "🔄 Aylık Düzenli Bağış (Faste gaver – Banka & Vipps Recurring)",
        recEnable: "Bağış penceresinde «Aylık Düzenli Bağış» sekmesini etkinleştir",
        recAmounts: "Önerilen aylık tutarlar (NOK, virgülle)",
        recVippsUrl: "Doğrudan Vipps Düzenli Ödeme Bağlantısı (isteğe bağlı)",
        recVippsApi: "Vipps Recurring API Endpoint (Cloudflare Worker)",
        recKid: "AvtaleGiro / KID Numarası (isteğe bağlı)",
        recTax: "Vergi indirimi (Skattefradrag) notunu göster",
        recSave: "Düzenli Bağış Ayarlarını Kaydet",
        pledgeHead: "Kayıtlı Aylık Bağış Taahhütleri (Yerel GDPR)",
        pledgeExport: "📤 CSV Dışa Aktar",
        encHead: "📚 İslam Ansiklopedisi & Qaf AI Entegrasyonu",
        qafUrl: "Qaf AI Web / Uygulama Bağlantısı",
        qafApi: "Qaf AI API Endpoint (isteğe bağlı)",
        qafSave: "Qaf AI Ayarlarını Kaydet",
        encAddHead: "Ansiklopediye Özel Konu Ekle / Düzenle (9 dilde otomatik çeviri)",
        encCat: "Kategori",
        encTitle: "Soru / Konu Başlığı",
        encBody: "Cevap / Açıklama",
        encSave: "Ansiklopediye Kaydet (9 dil)",
        encNew: "+ Yeni Konu"
      },
      ku: {
        recHead: "🔄 Bexşa Mehane ya Sabît (Faste gaver – Bank & Vipps Recurring)",
        recEnable: "Beşa bexşa mehane çalak bike",
        recAmounts: "Mîqdarên mehane (NOK)",
        recVippsUrl: "Girêdana Vipps Recurring (bijarte)",
        recVippsApi: "Vipps Recurring API Endpoint (bijarte)",
        recKid: "AvtaleGiro / KID (bijarte)",
        recTax: "Têbîniya kêmkirina bacê (Skattefradrag) nîşan bide",
        recSave: "Mîhengan tomar bike",
        pledgeHead: "Sozên Bexşkarên Mehane (Herêmî GDPR)",
        pledgeExport: "📤 CSV Derxe",
        encHead: "📚 Ansîklopediya Îslamî & Qaf AI",
        qafUrl: "Girêdana Qaf AI",
        qafApi: "Qaf AI API Endpoint (bijarte)",
        qafSave: "Mîhengên Qaf AI tomar bike",
        encAddHead: "Mijareke taybet li ansîklopediyê zêde bike (9 ziman)",
        encCat: "Beş",
        encTitle: "Pirs / Sernav",
        encBody: "Bersiv / Şîrove",
        encSave: "Tomar bike (9 ziman)",
        encNew: "+ Mijara nû"
      }
    };
    const RE = REC_ENC_ADM[lang] || REC_ENC_ADM.nb;
    const encUiCats = (window.NKS_ENCYCLOPEDIA_UI && window.NKS_ENCYCLOPEDIA_UI[lang] && window.NKS_ENCYCLOPEDIA_UI[lang].cats) || { north_norway: "Nord-Norge", islam_pillars: "Islam", iman_pillars: "Iman", worship: "Worship", family_ethics: "Family" };
    const encRows = customEncList.map(e => `
      <tr style="${e.visible === false ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;min-width:190px;">
          ${isSuperAdmin() ? `<input type="checkbox" class="adm-vis-chk adm-vis-enc-chk" data-id="${e.id}" ${e.visible !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}
          <strong>${escapeHtml(pickLang(e.title, lang))}</strong>
        </td>
        <td>${escapeHtml(encUiCats[e.cat] || e.cat)}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-enc" data-id="${e.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-enc" data-id="${e.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");
    const pledgeRows = pledgesList.map(pl => `
      <tr>
        <td><strong>${escapeHtml(pl.name || "—")}</strong></td>
        <td dir="ltr">${escapeHtml(String(pl.amountNok || 0))} NOK/mnd</td>
        <td>${escapeHtml(pl.purpose || "")}</td>
        <td dir="ltr">${escapeHtml(pl.phone || pl.email || "—")}</td>
        <td>${escapeHtml(pl.date || "")}</td>
        <td><button type="button" class="btn btn-danger btn-sm adm-del-pledge" data-id="${pl.id}">&times;</button></td>
      </tr>
    `).join("");

    const campRows = campaigns.map(c => {
      const pct = c.targetNok > 0 ? Math.min(100, Math.round(((Number(c.raisedNok) || 0) / Number(c.targetNok)) * 100)) : 0;
      return `
        <tr>
          <td style="white-space:normal;min-width:170px;"><strong>${escapeHtml(pickLang(c.title, lang))}</strong></td>
          <td dir="ltr" style="white-space:nowrap;">${Number(c.raisedNok || 0).toLocaleString()} / ${Number(c.targetNok || 0).toLocaleString()} NOK (${pct}%)</td>
          <td style="text-align:center;">${isSuperAdmin() ? `<input type="checkbox" class="adm-vis-chk adm-vis-camp-chk" data-id="${c.id}" ${c.active !== false ? "checked" : ""} title="👁️" />` : (c.active !== false ? "✅" : "⏸️")}</td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm adm-edit-camp" data-id="${c.id}">${escapeHtml(tMain("btnEdit"))}</button>
            <button type="button" class="btn btn-outline btn-sm adm-tog-camp" data-id="${c.id}">${c.active !== false ? "⏸️" : "▶️"}</button>
            <button type="button" class="btn btn-danger btn-sm adm-del-camp" data-id="${c.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>`;
    }).join("");

    const halalRows = halalList.map(h => `
      <tr style="${h.visible === false ? "opacity:0.55;" : ""}">
        <td style="white-space:normal;min-width:160px;">${isSuperAdmin() ? `<input type="checkbox" class="adm-vis-chk adm-vis-hl-chk" data-id="${h.id}" ${h.visible !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}<strong>${escapeHtml(h.name)}</strong><br/><small style="color:var(--ink-muted);">${escapeHtml(h.address || "")}</small></td>
        <td>${escapeHtml(h.type === "restaurant" ? CTA.hTypeRes : (h.type === "other" ? CTA.hTypeOth : CTA.hTypeGro))}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-halal" data-id="${h.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-halal" data-id="${h.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const boardRows = (STORE.board || []).map(b => `
      <tr style="${b.visible === false ? "opacity:0.55;" : ""}">
        <td>${isSuperAdmin() ? `<input type="checkbox" class="adm-vis-chk adm-vis-bd-chk" data-id="${b.id}" ${b.visible !== false ? "checked" : ""} style="vertical-align:middle;margin-inline-end:6px;" title="👁️" />` : ""}<strong>${escapeHtml(pickLang(b.name, lang))}</strong></td>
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
        <div class="form-group"><label>${escapeHtml(SL.vippsCode)}</label><input type="text" id="set-vipps-code" class="form-control" value="${escapeHtml(s.vippsCode || "")}" placeholder="https://qr.vipps.no/... / #123456" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblBankAcc"))}</label><input type="text" id="set-bank" class="form-control" value="${escapeHtml(s.bankAccount || "")}" /></div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblVippsQr"))}</label>
          <input type="file" id="set-vipps-qr" accept="image/*" class="form-control" />
          ${s.vippsQrImage ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${escapeHtml(safeMediaUrl(s.vippsQrImage))}" style="width:76px;height:76px;object-fit:contain;border:1px solid var(--border);border-radius:8px;" /><button type="button" id="set-clear-vipps-qr" class="btn btn-danger btn-sm">&times;</button></div>` : ""}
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
        <div class="form-group"><label>${escapeHtml(SL.tickerSec)}</label><input type="number" id="set-ticker-sec" class="form-control" min="25" max="180" value="${s.tickerSpeedSec || 72}" /></div>
        <div class="form-group"><label>${escapeHtml(SL.hijriOff)}</label><select id="set-hijri-offset" class="form-control">${[-2,-1,0,1,2].map(d => `<option value="${d}" ${Number(s.hijriOffsetDays || 0) === d ? "selected" : ""}>${d > 0 ? "+" + d : d}</option>`).join("")}</select></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblTawkitImport"))}</label><input type="file" id="set-tawkit-file" accept=".csv,.json" class="form-control" /></div>
        <div class="form-group"><label>${escapeHtml(SL.bidMode)}</label>
          <select id="set-bankid-mode" class="form-control">
            <option value="demo" ${s.bankIdLiveMode !== "live" ? "selected" : ""}>${escapeHtml(SL.bidDemo)}</option>
            <option value="live" ${s.bankIdLiveMode === "live" ? "selected" : ""}>${escapeHtml(SL.bidLive)}</option>
          </select>
        </div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblBankIdIssuer"))}</label><input type="text" id="set-bankid-issuer" class="form-control" value="${escapeHtml(s.bankIdIssuerUrl || "")}" placeholder="https://id.signicat.com/auth/open" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblBankIdClient"))}</label><input type="text" id="set-bankid-client" class="form-control" value="${escapeHtml(s.bankIdClientId || "")}" /></div>
        <div class="form-group"><label>${escapeHtml(SL.bidRedir)}</label><input type="url" id="set-bankid-redirect" class="form-control" value="${escapeHtml(s.bankIdRedirectUri || "")}" placeholder="https://norkultursenter.no/api/bankid-callback" /></div>
        <div class="form-group"><label>${escapeHtml(tAdm("lblSmsApi"))}</label><input type="url" id="set-sms-api" class="form-control" value="${escapeHtml(s.smsGatewayUrl || "")}" /></div>
      </div>
      <button type="button" class="btn btn-primary" id="set-save-all">${escapeHtml(tAdm("btnSaveSettings"))}</button>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 2B. Donation Campaigns with Progress Bars -->
      <details ${editC ? "open" : ""} style="border:1.5px solid #e3cf9d;border-radius:12px;padding:12px;margin-bottom:14px;background:#fdfaf3;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CTA.campHead)} (${campaigns.length})</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CTA.campTitle)} (${lang.toUpperCase()})</label><input type="text" id="dc-title" class="form-control" value="${editC ? escapeHtml(pickLang(editC.title, lang)) : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.campVipps)}</label><input type="text" id="dc-vipps" class="form-control" dir="ltr" value="${editC ? escapeHtml(editC.vippsCode || "") : ""}" placeholder="123456 / https://qr.vipps.no/..." /></div>
            <div class="form-group"><label>${escapeHtml(CTA.campTarget)}</label><input type="number" id="dc-target" class="form-control" min="100" step="100" value="${editC ? Number(editC.targetNok || 50000) : 50000}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.campRaised)}</label><input type="number" id="dc-raised" class="form-control" min="0" step="100" value="${editC ? Number(editC.raisedNok || 0) : 0}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(CTA.campDesc)} (${lang.toUpperCase()})</label><textarea id="dc-desc" rows="2" class="form-control">${editC ? escapeHtml(pickLang(editC.desc, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-gold btn-sm" id="dc-save">${escapeHtml(CTA.campSave)}</button>
            ${editC ? `<button type="button" class="btn btn-outline btn-sm" id="dc-cancel">${escapeHtml(CTA.campNew)}</button>` : ""}
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>${escapeHtml(CTA.campTitle)}</th><th>NOK</th><th>${escapeHtml(tAdm("lblActive"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
              <tbody>${campRows}</tbody>
            </table>
          </div>
        </div>
      </details>

      <!-- 2C. Zakat & Zakat al-Fitr Calculator Rates -->
      <details style="border:1.5px solid #cbd7e6;border-radius:12px;padding:12px;margin-bottom:14px;background:#f8fbff;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CTA.zakatHead)}</summary>
        <div class="form-grid-2" style="margin-top:12px;">
          <div class="form-group"><label>${escapeHtml(CTA.zGold)}</label><input type="number" id="set-zakat-gold" class="form-control" min="1" step="1" value="${Number(s.zakatGoldNok || 950)}" /></div>
          <div class="form-group"><label>${escapeHtml(CTA.zSilver)}</label><input type="number" id="set-zakat-silver" class="form-control" min="1" step="0.5" value="${Number(s.zakatSilverNok || 12)}" /></div>
          <div class="form-group"><label>${escapeHtml(CTA.zFitr)}</label><input type="number" id="set-zakat-fitr" class="form-control" min="10" step="5" value="${Number(s.zakatFitrNok || 120)}" /></div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="set-save-zakat">${escapeHtml(CTA.zSave)}</button>
      </details>

      <!-- 2D. Harstad Halal Directory Manager -->
      <details ${editH ? "open" : ""} style="border:1.5px solid #a7f3d0;border-radius:12px;padding:12px;margin-bottom:14px;background:#f0fdf4;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CTA.halalHead)} (${halalList.length})</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CTA.hName)}</label><input type="text" id="hl-name" class="form-control" value="${editH ? escapeHtml(editH.name || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.hType)}</label>
              <select id="hl-type" class="form-control">
                <option value="grocery" ${!editH || editH.type === "grocery" ? "selected" : ""}>${escapeHtml(CTA.hTypeGro)}</option>
                <option value="restaurant" ${editH && editH.type === "restaurant" ? "selected" : ""}>${escapeHtml(CTA.hTypeRes)}</option>
                <option value="other" ${editH && editH.type === "other" ? "selected" : ""}>${escapeHtml(CTA.hTypeOth)}</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(CTA.hAddr)}</label><input type="text" id="hl-addr" class="form-control" value="${editH ? escapeHtml(editH.address || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.hMap)}</label><input type="url" id="hl-map" class="form-control" dir="ltr" value="${editH ? escapeHtml(editH.mapsUrl || "") : ""}" placeholder="https://maps.google.com/..." /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(CTA.hNote)} (${lang.toUpperCase()})</label><textarea id="hl-note" rows="2" class="form-control">${editH ? escapeHtml(pickLang(editH.note, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-primary btn-sm" id="hl-save">${escapeHtml(CTA.hSave)}</button>
            ${editH ? `<button type="button" class="btn btn-outline btn-sm" id="hl-cancel">${escapeHtml(CTA.hNew)}</button>` : ""}
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>${escapeHtml(CTA.hName)}</th><th>${escapeHtml(CTA.hType)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
              <tbody>${halalRows}</tbody>
            </table>
          </div>
        </div>
      </details>

      <!-- 2D-2. Harstad Store Deals & Discounts Manager (7-Lang Auto-Translate + Super-Admin Visibility) -->
      <details ${editD ? "open" : ""} style="border:1.5px solid #f59e0b;border-radius:12px;padding:12px;margin-bottom:14px;background:#fffbeb;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CTA.dlHead)} (${dealsList.length})</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CTA.dlStore)}</label><input type="text" id="dl-store" class="form-control" value="${editD ? escapeHtml(editD.storeName || "") : ""}" placeholder="Kamils AS / REMA 1000..." /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlBadge)}</label><input type="text" id="dl-badge" class="form-control" value="${editD ? escapeHtml(editD.badge || "") : ""}" placeholder="-20%" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlAddr)}</label><input type="text" id="dl-addr" class="form-control" value="${editD ? escapeHtml(editD.address || "") : ""}" placeholder="Rikard Kaarbøs gate 14-16, Harstad" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlMap)}</label><input type="url" id="dl-map" class="form-control" dir="ltr" value="${editD ? escapeHtml(editD.mapsUrl || "") : ""}" placeholder="https://maps.google.com/..." /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlStart)}</label><input type="date" id="dl-start" class="form-control" value="${editD ? escapeHtml(editD.startDate || getHarstadTodayISO()) : getHarstadTodayISO()}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlEnd)}</label><input type="date" id="dl-end" class="form-control" value="${editD ? escapeHtml(editD.endDate || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlTitle)} (${lang.toUpperCase()})</label><input type="text" id="dl-title" class="form-control" value="${editD ? escapeHtml(pickLang(editD.title, lang)) : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.dlUrl)}</label><input type="url" id="dl-url" class="form-control" dir="ltr" value="${editD ? escapeHtml(editD.url || "") : ""}" placeholder="https://..." /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(CTA.dlDesc)} (${lang.toUpperCase()})</label><textarea id="dl-desc" rows="2" class="form-control">${editD ? escapeHtml(pickLang(editD.desc, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-gold btn-sm" id="dl-save">${escapeHtml(CTA.dlSave)}</button>
            ${editD ? `<button type="button" class="btn btn-outline btn-sm" id="dl-cancel">${escapeHtml(CTA.dlNew)}</button>` : ""}
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>${escapeHtml(CTA.dlStore)} / ${escapeHtml(CTA.dlTitle)}</th><th>${escapeHtml(CTA.dlStart)} / ${escapeHtml(CTA.dlEnd)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
              <tbody>${dealRows}</tbody>
            </table>
          </div>
        </div>
      </details>

      <!-- 2B-2. Recurring Monthly Donations (Faste gaver / Vipps Recurring & AvtaleGiro) -->
      <details style="border:1.5px solid #c99738;border-radius:12px;padding:12px;margin-bottom:14px;background:#fffdf5;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(RE.recHead)} (${pledgesList.length})</summary>
        <div style="margin-top:12px;">
          <label style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.86rem;margin-bottom:10px;cursor:pointer;">
            <input type="checkbox" id="rec-enabled" ${recCfg.enabled !== false ? "checked" : ""} />
            <span>${escapeHtml(RE.recEnable)}</span>
          </label>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(RE.recAmounts)}</label><input type="text" id="rec-amounts" class="form-control" dir="ltr" value="${escapeHtml((Array.isArray(recCfg.amounts) ? recCfg.amounts : [100, 200, 300, 500]).join(", "))}" /></div>
            <div class="form-group"><label>${escapeHtml(RE.recKid)}</label><input type="text" id="rec-kid" class="form-control" dir="ltr" value="${escapeHtml(recCfg.avtaleGiroKid || "")}" placeholder="Optional KID" /></div>
            <div class="form-group"><label>${escapeHtml(RE.recVippsUrl)}</label><input type="url" id="rec-vipps-url" class="form-control" dir="ltr" value="${escapeHtml(recCfg.vippsRecurringUrl || "")}" placeholder="https://..." /></div>
            <div class="form-group"><label>${escapeHtml(RE.recVippsApi)}</label><input type="url" id="rec-vipps-api" class="form-control" dir="ltr" value="${escapeHtml(recCfg.vippsRecurringApiUrl || "")}" placeholder="https://nks-vipps.workers.dev" /></div>
          </div>
          <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.84rem;margin-bottom:12px;cursor:pointer;">
            <input type="checkbox" id="rec-tax" ${recCfg.taxDeductibleEnabled ? "checked" : ""} />
            <span>${escapeHtml(RE.recTax)}</span>
          </label>
          <button type="button" class="btn btn-gold btn-sm" id="rec-save-cfg">${escapeHtml(RE.recSave)}</button>

          ${pledgesList.length ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin:14px 0 8px;flex-wrap:wrap;gap:6px;">
              <strong style="font-size:0.86rem;color:var(--andalus-deep);">${escapeHtml(RE.pledgeHead)} (${pledgesList.length})</strong>
              <button type="button" class="btn btn-outline btn-sm" id="rec-export-pledges">${escapeHtml(RE.pledgeExport)}</button>
            </div>
            <div class="table-responsive">
              <table class="data-table">
                <thead><tr><th>${escapeHtml(tAdm("colName"))}</th><th>NOK/mnd</th><th>#</th><th>${escapeHtml(tAdm("colPhone"))}</th><th>${escapeHtml(tAdm("lblDate"))}</th><th></th></tr></thead>
                <tbody>${pledgeRows}</tbody>
              </table>
            </div>` : ""}
        </div>
      </details>

      <!-- 2D-3. Islamic Encyclopedia & Qaf AI Manager -->
      <details ${editEnc ? "open" : ""} style="border:1.5px solid #1d4e89;border-radius:12px;padding:12px;margin-bottom:14px;background:#f5f9ff;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(RE.encHead)} (${customEncList.length})</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(RE.qafUrl)}</label><input type="url" id="enc-qaf-url" class="form-control" dir="ltr" value="${escapeHtml(s.qafUrl || "https://qaf.ai/")}" /></div>
            <div class="form-group"><label>${escapeHtml(RE.qafApi)}</label><input type="url" id="enc-qaf-api" class="form-control" dir="ltr" value="${escapeHtml(s.qafApiEndpoint || "")}" placeholder="https://..." /></div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="enc-save-qaf" style="margin-bottom:14px;">${escapeHtml(RE.qafSave)}</button>

          <hr style="margin:10px 0 12px;border:none;border-top:1px dashed #cbd7e6;" />
          <strong style="display:block;margin-bottom:8px;color:var(--andalus-deep);font-size:0.88rem;">${escapeHtml(RE.encAddHead)}</strong>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(RE.encCat)}</label>
              <select id="enc-cat" class="form-control">
                <option value="north_norway" ${!editEnc || editEnc.cat === "north_norway" ? "selected" : ""}>${escapeHtml(encUiCats.north_norway || "Northern Norway")}</option>
                <option value="islam_pillars" ${editEnc && editEnc.cat === "islam_pillars" ? "selected" : ""}>${escapeHtml(encUiCats.islam_pillars || "5 Pillars of Islam")}</option>
                <option value="iman_pillars" ${editEnc && editEnc.cat === "iman_pillars" ? "selected" : ""}>${escapeHtml(encUiCats.iman_pillars || "6 Articles of Faith")}</option>
                <option value="worship" ${editEnc && editEnc.cat === "worship" ? "selected" : ""}>${escapeHtml(encUiCats.worship || "Purity & Worship")}</option>
                <option value="family_ethics" ${editEnc && editEnc.cat === "family_ethics" ? "selected" : ""}>${escapeHtml(encUiCats.family_ethics || "Family & Ethics")}</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(RE.encTitle)} (${lang.toUpperCase()})</label><input type="text" id="enc-title" class="form-control" value="${editEnc ? escapeHtml(pickLang(editEnc.title, lang)) : ""}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(RE.encBody)} (${lang.toUpperCase()})</label><textarea id="enc-body" rows="3" class="form-control">${editEnc ? escapeHtml(pickLang(editEnc.body, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-gold btn-sm" id="enc-save-item">${escapeHtml(RE.encSave)}</button>
            ${editEnc ? `<button type="button" class="btn btn-outline btn-sm" id="enc-cancel-item">${escapeHtml(RE.encNew)}</button>` : ""}
          </div>
          ${customEncList.length ? `
            <div class="table-responsive">
              <table class="data-table">
                <thead><tr><th>${escapeHtml(RE.encTitle)}</th><th>${escapeHtml(RE.encCat)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
                <tbody>${encRows}</tbody>
              </table>
            </div>` : ""}
        </div>
      </details>

      <!-- 2D-4. Department Contact Emails (General, Help, Suggestions + Bilingual Auto-Translation) -->
      <details style="border:1.5px solid #0284c7;border-radius:12px;padding:12px;margin-bottom:14px;background:#f0f9ff;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CML.emHead)}</summary>
        <div style="margin-top:12px;">
          <p class="alert-box alert-info" style="font-size:0.82rem;margin-bottom:10px;">${escapeHtml(CML.emNote)}</p>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CML.emGen)}</label><input type="email" id="ctm-general" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.general || "post@norkultursenter.no")}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.emHelp)}</label><input type="email" id="ctm-help" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.help || "post@norkultursenter.no")}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.emSug)}</label><input type="email" id="ctm-suggestions" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.suggestions || "post@norkultursenter.no")}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.emHook)}</label><input type="url" id="ctm-webhook" class="form-control" dir="ltr" value="${escapeHtml(ctEmails.webhookUrl || "")}" placeholder="https://..." /></div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="ctm-save">${escapeHtml(CML.emSave)}</button>
        </div>
      </details>

      <!-- 2D-5. Custom Family Leisure Places in Harstad -->
      <details ${editLs ? "open" : ""} style="border:1.5px solid #10b981;border-radius:12px;padding:12px;margin-bottom:14px;background:#ecfdf5;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CML.lsHead)} (${customLeisure.length})</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CML.lsName)}</label><input type="text" id="ls-name" class="form-control" value="${editLs ? escapeHtml(editLs.name || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.lsCat)}</label>
              <select id="ls-cat" class="form-control">
                <option value="park" ${!editLs || editLs.cat === "park" ? "selected" : ""}>${escapeHtml(CML.lsCatPark)}</option>
                <option value="beach" ${editLs && editLs.cat === "beach" ? "selected" : ""}>${escapeHtml(CML.lsCatBeach)}</option>
                <option value="kids" ${editLs && editLs.cat === "kids" ? "selected" : ""}>${escapeHtml(CML.lsCatKids)}</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(CML.lsAddr)}</label><input type="text" id="ls-addr" class="form-control" value="${editLs ? escapeHtml(editLs.address || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(CML.lsMap)}</label><input type="url" id="ls-map" class="form-control" dir="ltr" value="${editLs ? escapeHtml(editLs.mapsUrl || "") : ""}" placeholder="https://maps.google.com/..." /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(CML.lsNote)} (${lang.toUpperCase()})</label><textarea id="ls-note" rows="2" class="form-control">${editLs ? escapeHtml(pickLang(editLs.note, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-gold btn-sm" id="ls-save">${escapeHtml(CML.lsSave)}</button>
            ${editLs ? `<button type="button" class="btn btn-outline btn-sm" id="ls-cancel">${escapeHtml(CML.lsNew)}</button>` : ""}
          </div>
          ${customLeisure.length ? `
            <div class="table-responsive">
              <table class="data-table">
                <thead><tr><th>${escapeHtml(CML.lsName)}</th><th>${escapeHtml(CML.lsCat)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
                <tbody>${lsRows}</tbody>
              </table>
            </div>` : ""}
        </div>
      </details>

      <!-- 2E. Janazah Committee Contacts -->
      <details style="border:1.5px solid #cbd5e1;border-radius:12px;padding:12px;margin-bottom:16px;background:#f8fafc;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">${escapeHtml(CTA.janHead)}</summary>
        <div style="margin-top:12px;">
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(CTA.jCoord)}</label><input type="text" id="jz-coord" class="form-control" value="${escapeHtml(jz.coordinator || "")}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.jPhone)}</label><input type="tel" id="jz-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" value="${escapeHtml(jz.phone || "")}" /></div>
            <div class="form-group"><label>${escapeHtml(CTA.jEmail)}</label><input type="email" id="jz-email" class="form-control" dir="ltr" value="${escapeHtml(jz.email || "")}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(CTA.jCem)} (${lang.toUpperCase()})</label><textarea id="jz-cem" rows="2" class="form-control">${escapeHtml(pickLang(jz.cemeteryNote, lang))}</textarea></div>
          <button type="button" class="btn btn-primary btn-sm" id="jz-save">${escapeHtml(CTA.jSave)}</button>
        </div>
      </details>

      <!-- 2F. Harstad Fuel Prices Stations Manager (Free Community/Admin Sync via Firebase) -->
      ${(() => {
        const FUEL_ADM_I18N = {
          nb: { head: "Drivstoffpriser & stasjoner i Harstad (Gratis Firebase-synk)", note: "Oppdater diesel- og bensinpriser her eller direkte fra drivstoffvinduet på forsiden (gratis synk via Firebase).", st: "Stasjon" },
          en: { head: "Harstad Fuel Prices & Stations (Free Firebase Sync)", note: "Update Harstad Diesel & Petrol 95 prices here or directly from the Fuel modal (free live sync via Firebase).", st: "Station" },
          ar: { head: "إدارة محطات وأسعار الوقود في هارستاد (مجاني عبر Firebase)", note: "يمكن تحديث أسعار الديزل والبنزين 95 من هنا أو مباشرة من نافذة الوقود في الموقع (مزامنة مجانية فورية عبر Firebase).", st: "المحطة" },
          so: { head: "Qiimaha Shidaalka & Kaalimaha Harstad (Firebase bilaash)", note: "Halkan ka cusboonaysii qiimaha Diesel & Bensin 95 ama toos uga beddel bogga hore.", st: "Kaalinta" },
          tr: { head: "Harstad Akaryakıt İstasyonları & Fiyatları (Ücretsiz Firebase)", note: "Dizel ve Benzin 95 fiyatlarını buradan veya ana sayfadaki yakıt penceresinden güncelleyin.", st: "İstasyon" },
          ku: { head: "Îstasyon û Bihayên Şewatê li Harstad (Firebase belaş)", note: "Bihayên Dîzel û Benzîn 95 li vir an rasterast ji pencereya şewatê nû bike.", st: "Îstasyon" },
          ur: { head: "ہارسٹاڈ ایندھن اسٹیشنز اور قیمتیں (مفت Firebase ہم آہنگی)", note: "ڈیزل اور پیٹرول 95 کی قیمتیں یہاں سے یا ہوم پیج کی ایندھن ونڈو سے اپ ڈیٹ کریں۔", st: "اسٹیشن" },
          fa: { head: "مدیریت ایستگاه‌ها و قیمت تیل در هارستاد (همگام‌سازی رایگان Firebase)", note: "قیمت‌های دیزل و پطرول 95 را اینجا یا مستقیماً از پنجره تیل صفحه اصلی به‌روزرسانی کنید.", st: "ایستگاه" },
          ps: { head: "د هارسټاد د تیلو پمپونه او بیې (وړیا Firebase همغږي)", note: "د ډیزل او پټرول 95 بیې دلته یا مستقیم د اصلي پاڼې له کړکۍ تازه کړئ.", st: "پمپ / سټیشن" }
        };
        const FA = FUEL_ADM_I18N[lang] || FUEL_ADM_I18N.nb;
        return `<details style="border:1.5px solid #c99738;border-radius:12px;padding:12px;margin-bottom:16px;background:#fffdf6;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.95rem;">⛽ ${escapeHtml(FA.head)} (${(s.fuelStations || []).length})</summary>
        <div style="margin-top:10px;">
          <p class="alert-box alert-info" style="font-size:0.82rem;margin-bottom:10px;">${escapeHtml(FA.note)}</p>
          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>${escapeHtml(FA.st)}</th><th>Diesel (NOK)</th><th>Bensin 95 (NOK)</th></tr></thead>`;
      })()}
              <tbody>
                ${(s.fuelStations || []).map(fs => `
                  <tr>
                    <td><strong>${escapeHtml(fs.name)}</strong><br/><small style="color:var(--ink-muted);">${escapeHtml(fs.address || "")}</small></td>
                    <td><input type="number" step="0.01" min="12" max="45" class="form-control adm-fs-diesel" data-id="${escapeHtml(fs.id)}" value="${Number(fs.diesel || 0).toFixed(2)}" style="min-width:92px;" dir="ltr" /></td>
                    <td><input type="number" step="0.01" min="12" max="45" class="form-control adm-fs-petrol" data-id="${escapeHtml(fs.id)}" value="${Number(fs.petrol95 || 0).toFixed(2)}" style="min-width:92px;" dir="ltr" /></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="adm-fuel-save" style="margin-top:10px;">💾 ${escapeHtml(({nb:"Lagre drivstoffpriser",en:"Save Fuel Prices",ar:"حفظ أسعار الوقود",so:"Kaydi qiimaha shidaalka",tr:"Yakıt Fiyatlarını Kaydet",ku:"Bihayên Şewatê Tomar bike",ur:"ایندھن کی قیمتیں محفوظ کریں",fa:"ذخیره قیمت‌های تیل",ps:"د تیلو بیې ثبت کړئ"})[lang] || "Lagre drivstoffpriser")}</button>
        </div>
      </details>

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
          const twOk = {
          nb: `Tawkit oppdatert (${cnt} dager).`, en: `Tawkit updated (${cnt} days).`,
          ar: `تم تحديث جدول مواقيت الصلاة (${cnt} يوماً).`, so: `Tawkit waa la cusboonaysiiyay (${cnt} maalmood).`,
          tr: `Tawkit güncellendi (${cnt} gün).`, ku: `Tawkit hat nûkirin (${cnt} roj).`,
          ur: `توقیت جدول اپ ڈیٹ ہو گیا (${cnt} دن)۔`, fa: `جدول اوقات نماز به‌روزرسانی شد (${cnt} روز).`,
          ps: `د لمانځه مهالوېش تازه شو (${cnt} ورځې).`
        };
        alert(twOk[getLang()] || twOk.nb);
          if (typeof window.NKS_REFRESH_UI === "function") window.NKS_REFRESH_UI();
        });
      }
    });

    document.getElementById("set-add-cat").addEventListener("click", async () => {
      const name = document.getElementById("set-new-cat").value.trim();
      if (!name) return;
      const key = name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || ("cat_" + Date.now());
      resetTranslateReport();
      const labels = await autoTranslateToAllLangs(name, lang);
      const catWarn = formatTranslateWarning(lang);
      STORE.settings.newsCategories.push({ key, labels });
      saveStore(); renderAdmSettings();
      if (catWarn) alert(catWarn);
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
      resetTranslateReport();
      const [trName, trRole, trBio] = await Promise.all([
        autoTranslateToAllLangs(nm, lang),
        autoTranslateToAllLangs(rl || nm, lang),
        autoTranslateToAllLangs(bi, lang)
      ]);
      const bmWarn = formatTranslateWarning(lang);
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
      if (bmWarn) alert(bmWarn);
    });

    box.querySelectorAll(".adm-edit-board").forEach(b => b.addEventListener("click", () => {
      editingBoardId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-del-board").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      STORE.board = STORE.board.filter(x => x.id !== b.dataset.id);
      saveStore(); renderAdmSettings();
    }));

    // --- Donation Campaigns Listeners ---
    const dcCancel = document.getElementById("dc-cancel");
    if (dcCancel) dcCancel.addEventListener("click", () => { editingCampaignId = null; renderAdmSettings(); });

    const dcSave = document.getElementById("dc-save");
    if (dcSave) dcSave.addEventListener("click", async () => {
      const tVal = document.getElementById("dc-title").value.trim();
      const dVal = document.getElementById("dc-desc").value.trim();
      const targetNok = Math.max(100, Number(document.getElementById("dc-target").value) || 50000);
      const raisedNok = Math.max(0, Number(document.getElementById("dc-raised").value) || 0);
      const vippsCode = document.getElementById("dc-vipps").value.trim();
      if (!tVal) return;
      resetTranslateReport();
      const [trTitle, trDesc] = await Promise.all([
        autoTranslateToAllLangs(tVal, lang),
        autoTranslateToAllLangs(dVal || tVal, lang)
      ]);
      const warn = formatTranslateWarning(lang);
      const list = STORE.settings.donationCampaigns || [];
      if (editingCampaignId) {
        const idx = list.findIndex(c => c.id === editingCampaignId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            targetNok, raisedNok, vippsCode,
            title: { ...(list[idx].title || {}), ...trTitle, [lang]: tVal },
            desc: { ...(list[idx].desc || {}), ...trDesc, [lang]: dVal || tVal }
          };
        }
        editingCampaignId = null;
      } else {
        list.unshift({
          id: "dc_" + Date.now(),
          active: true,
          targetNok, raisedNok, vippsCode,
          title: trTitle,
          desc: trDesc
        });
      }
      STORE.settings.donationCampaigns = list;
      saveStore(); renderAdmSettings();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-camp").forEach(b => b.addEventListener("click", () => {
      editingCampaignId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-camp-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const c = (STORE.settings.donationCampaigns || []).find(x => x.id === chk.dataset.id);
      if (c) { c.active = chk.checked; saveStore(); renderAdmSettings(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-vis-hl-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const h = (STORE.settings.halalPlaces || []).find(x => x.id === chk.dataset.id);
      if (h) { h.visible = chk.checked; saveStore(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-vis-bd-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const b = (STORE.board || []).find(x => x.id === chk.dataset.id);
      if (b) { b.visible = chk.checked; saveStore(); renderAdmDisplay(); }
    }));

    box.querySelectorAll(".adm-tog-camp").forEach(b => b.addEventListener("click", () => {
      const c = (STORE.settings.donationCampaigns || []).find(x => x.id === b.dataset.id);
      if (c) { c.active = c.active === false ? true : false; saveStore(); renderAdmSettings(); }
    }));
    box.querySelectorAll(".adm-del-camp").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingCampaignId === b.dataset.id) editingCampaignId = null;
      STORE.settings.donationCampaigns = (STORE.settings.donationCampaigns || []).filter(x => x.id !== b.dataset.id);
      saveStore(); renderAdmSettings();
    }));

    // --- Zakat Rates Listener ---
    const zSave = document.getElementById("set-save-zakat");
    if (zSave) zSave.addEventListener("click", () => {
      STORE.settings.zakatGoldNok = Math.max(1, Number(document.getElementById("set-zakat-gold").value) || 950);
      STORE.settings.zakatSilverNok = Math.max(1, Number(document.getElementById("set-zakat-silver").value) || 12);
      STORE.settings.zakatFitrNok = Math.max(10, Number(document.getElementById("set-zakat-fitr").value) || 120);
      saveStore();
      alert(tAdm("savedOk"));
    });

    // --- Halal Directory Listeners ---
    const hlCancel = document.getElementById("hl-cancel");
    if (hlCancel) hlCancel.addEventListener("click", () => { editingHalalId = null; renderAdmSettings(); });

    const hlSave = document.getElementById("hl-save");
    if (hlSave) hlSave.addEventListener("click", async () => {
      const name = document.getElementById("hl-name").value.trim();
      const type = document.getElementById("hl-type").value;
      const address = document.getElementById("hl-addr").value.trim();
      const mapsUrl = document.getElementById("hl-map").value.trim();
      const noteTxt = document.getElementById("hl-note").value.trim();
      if (!name) return;
      resetTranslateReport();
      const trNote = await autoTranslateToAllLangs(noteTxt || name, lang);
      const warn = formatTranslateWarning(lang);
      const list = STORE.settings.halalPlaces || [];
      if (editingHalalId) {
        const idx = list.findIndex(x => x.id === editingHalalId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            name, type, address, mapsUrl,
            note: { ...(list[idx].note || {}), ...trNote, [lang]: noteTxt || name }
          };
        }
        editingHalalId = null;
      } else {
        list.unshift({
          id: "hl_" + Date.now(),
          name, type, address, mapsUrl,
          note: trNote
        });
      }
      STORE.settings.halalPlaces = list;
      saveStore(); renderAdmSettings();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-halal").forEach(b => b.addEventListener("click", () => {
      editingHalalId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-del-halal").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingHalalId === b.dataset.id) editingHalalId = null;
      STORE.settings.halalPlaces = (STORE.settings.halalPlaces || []).filter(x => x.id !== b.dataset.id);
      saveStore(); renderAdmSettings();
    }));

    // --- Harstad Store Deals & Discounts Listeners ---
    const dlCancel = document.getElementById("dl-cancel");
    if (dlCancel) dlCancel.addEventListener("click", () => { editingDealId = null; renderAdmSettings(); });

    const dlSave = document.getElementById("dl-save");
    if (dlSave) dlSave.addEventListener("click", async () => {
      const storeName = document.getElementById("dl-store").value.trim();
      const badge = document.getElementById("dl-badge").value.trim();
      const address = document.getElementById("dl-addr").value.trim();
      const mapsUrl = document.getElementById("dl-map").value.trim();
      const startDate = document.getElementById("dl-start").value || getHarstadTodayISO();
      const endDate = document.getElementById("dl-end").value || "";
      const titleTxt = document.getElementById("dl-title").value.trim();
      const url = document.getElementById("dl-url").value.trim();
      const descTxt = document.getElementById("dl-desc").value.trim();
      if (!storeName && !titleTxt) return;

      resetTranslateReport();
      const [trTitle, trDesc] = await Promise.all([
        autoTranslateToAllLangs(titleTxt || storeName, lang),
        autoTranslateToAllLangs(descTxt || titleTxt || storeName, lang)
      ]);
      const warn = formatTranslateWarning(lang);
      const list = STORE.settings.deals || [];
      const nowStamp = String(Date.now());
      if (editingDealId) {
        const idx = list.findIndex(x => x.id === editingDealId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            storeName: storeName || list[idx].storeName || "Harstad",
            badge, address, mapsUrl, startDate, endDate, url,
            updatedAt: nowStamp,
            title: { ...(list[idx].title || {}), ...trTitle, [lang]: titleTxt || storeName },
            desc: { ...(list[idx].desc || {}), ...trDesc, [lang]: descTxt || titleTxt || storeName }
          };
        }
        editingDealId = null;
      } else {
        list.unshift({
          id: "dl_" + nowStamp,
          active: true,
          visible: true,
          updatedAt: nowStamp,
          storeName: storeName || "Harstad",
          badge, address, mapsUrl, startDate, endDate, url,
          title: trTitle,
          desc: trDesc
        });
      }
      STORE.settings.deals = list;
      saveStore(); renderAdmSettings(); renderAdmDisplay();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-dl").forEach(b => b.addEventListener("click", () => {
      editingDealId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-dl-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const it = (STORE.settings.deals || []).find(d => d.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; it.active = chk.checked; saveStore(); renderAdmSettings(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-tog-dl").forEach(b => b.addEventListener("click", () => {
      const it = (STORE.settings.deals || []).find(d => d.id === b.dataset.id);
      if (it) { it.active = it.active === false ? true : false; saveStore(); renderAdmSettings(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-del-dl").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingDealId === b.dataset.id) editingDealId = null;
      STORE.settings.deals = (STORE.settings.deals || []).filter(d => d.id !== b.dataset.id);
      saveStore(); renderAdmSettings(); renderAdmDisplay();
    }));

    // --- Recurring Monthly Donations Listeners ---
    const recSaveBtn = document.getElementById("rec-save-cfg");
    if (recSaveBtn) recSaveBtn.addEventListener("click", () => {
      const rawAmts = (document.getElementById("rec-amounts").value || "").split(/[,;\s]+/).map(x => Math.round(Number(x))).filter(n => Number.isFinite(n) && n >= 20);
      STORE.settings.recurringDonation = {
        enabled: document.getElementById("rec-enabled").checked,
        amounts: rawAmts.length ? rawAmts.slice(0, 6) : [100, 200, 300, 500],
        vippsRecurringUrl: document.getElementById("rec-vipps-url").value.trim(),
        vippsRecurringApiUrl: document.getElementById("rec-vipps-api").value.trim(),
        avtaleGiroKid: document.getElementById("rec-kid").value.trim(),
        taxDeductibleEnabled: document.getElementById("rec-tax").checked
      };
      saveStore();
      alert(tAdm("savedOk"));
    });

    const expPledgeBtn = document.getElementById("rec-export-pledges");
    if (expPledgeBtn) expPledgeBtn.addEventListener("click", () => {
      const lines = ["Name;AmountNOK;Purpose;Method;Phone;Email;Date"].concat((STORE.recurringPledges || []).map(pl =>
        [pl.name, pl.amountNok, pl.purpose, pl.method || "", pl.phone || "", pl.email || "", pl.date || ""].map(sanitizeCsvCell).join(";")
      ));
      const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "NKS-Monthly-Donors-Pledges.csv";
      a.click();
    });

    box.querySelectorAll(".adm-del-pledge").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      STORE.recurringPledges = (STORE.recurringPledges || []).filter(p => p.id !== b.dataset.id);
      saveStore(true); renderAdmSettings();
    }));

    // --- Islamic Encyclopedia & Qaf AI Listeners ---
    const qafSaveBtn = document.getElementById("enc-save-qaf");
    if (qafSaveBtn) qafSaveBtn.addEventListener("click", () => {
      STORE.settings.qafUrl = document.getElementById("enc-qaf-url").value.trim() || "https://qaf.ai/";
      STORE.settings.qafApiEndpoint = document.getElementById("enc-qaf-api").value.trim();
      saveStore();
      alert(tAdm("savedOk"));
    });

    const encCancelBtn = document.getElementById("enc-cancel-item");
    if (encCancelBtn) encCancelBtn.addEventListener("click", () => { editingEncId = null; renderAdmSettings(); });

    const encSaveBtn = document.getElementById("enc-save-item");
    if (encSaveBtn) encSaveBtn.addEventListener("click", async () => {
      const cat = document.getElementById("enc-cat").value || "north_norway";
      const tVal = document.getElementById("enc-title").value.trim();
      const bVal = document.getElementById("enc-body").value.trim();
      if (!tVal || !bVal) return;
      resetTranslateReport();
      const [trT, trB] = await Promise.all([
        autoTranslateToAllLangs(tVal, lang),
        autoTranslateToAllLangs(bVal, lang)
      ]);
      const warn = formatTranslateWarning(lang);
      const list = STORE.settings.customEncyclopedia || [];
      if (editingEncId) {
        const idx = list.findIndex(x => x.id === editingEncId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            cat,
            title: { ...(list[idx].title || {}), ...trT, [lang]: tVal },
            body: { ...(list[idx].body || {}), ...trB, [lang]: bVal }
          };
        }
        editingEncId = null;
      } else {
        list.unshift({
          id: "cenc_" + Date.now(),
          cat,
          icon: cat === "north_norway" ? "❄️" : "📘",
          visible: true,
          title: trT,
          body: trB
        });
      }
      STORE.settings.customEncyclopedia = list;
      saveStore(); renderAdmSettings(); renderAdmDisplay();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-enc").forEach(b => b.addEventListener("click", () => {
      editingEncId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-enc-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const it = (STORE.settings.customEncyclopedia || []).find(x => x.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; saveStore(); renderAdmSettings(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-del-enc").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingEncId === b.dataset.id) editingEncId = null;
      STORE.settings.customEncyclopedia = (STORE.settings.customEncyclopedia || []).filter(x => x.id !== b.dataset.id);
      saveStore(); renderAdmSettings(); renderAdmDisplay();
    }));

    // --- Department Contact Emails Listener ---
    const ctmSave = document.getElementById("ctm-save");
    if (ctmSave) ctmSave.addEventListener("click", () => {
      STORE.settings.contactEmails = {
        general: document.getElementById("ctm-general").value.trim() || "post@norkultursenter.no",
        help: document.getElementById("ctm-help").value.trim() || "post@norkultursenter.no",
        suggestions: document.getElementById("ctm-suggestions").value.trim() || "post@norkultursenter.no",
        webhookUrl: document.getElementById("ctm-webhook").value.trim()
      };
      saveStore();
      alert(tAdm("savedOk"));
    });

    // --- Custom Harstad Family Leisure Places Listeners ---
    const lsCancel = document.getElementById("ls-cancel");
    if (lsCancel) lsCancel.addEventListener("click", () => { editingLeisureId = null; renderAdmSettings(); });

    const lsSave = document.getElementById("ls-save");
    if (lsSave) lsSave.addEventListener("click", async () => {
      const name = document.getElementById("ls-name").value.trim();
      const cat = document.getElementById("ls-cat").value || "park";
      const address = document.getElementById("ls-addr").value.trim();
      const mapsUrl = document.getElementById("ls-map").value.trim();
      const noteTxt = document.getElementById("ls-note").value.trim();
      if (!name) return;
      resetTranslateReport();
      const trNote = await autoTranslateToAllLangs(noteTxt || name, lang);
      const warn = formatTranslateWarning(lang);
      const list = STORE.settings.customLeisurePlaces || [];
      if (editingLeisureId) {
        const idx = list.findIndex(x => x.id === editingLeisureId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            name, cat, address, mapsUrl,
            note: { ...(list[idx].note || {}), ...trNote, [lang]: noteTxt || name }
          };
        }
        editingLeisureId = null;
      } else {
        list.unshift({
          id: "ls_" + Date.now(),
          visible: true,
          name, cat, address, mapsUrl,
          note: trNote
        });
      }
      STORE.settings.customLeisurePlaces = list;
      saveStore(); renderAdmSettings(); renderAdmDisplay();
      if (warn) alert(warn);
    });

    box.querySelectorAll(".adm-edit-ls").forEach(b => b.addEventListener("click", () => {
      editingLeisureId = b.dataset.id; renderAdmSettings();
    }));
    box.querySelectorAll(".adm-vis-ls-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const it = (STORE.settings.customLeisurePlaces || []).find(x => x.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; saveStore(); renderAdmSettings(); renderAdmDisplay(); }
    }));
    box.querySelectorAll(".adm-del-ls").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingLeisureId === b.dataset.id) editingLeisureId = null;
      STORE.settings.customLeisurePlaces = (STORE.settings.customLeisurePlaces || []).filter(x => x.id !== b.dataset.id);
      saveStore(); renderAdmSettings(); renderAdmDisplay();
    }));

    // --- Janazah Committee Contacts Listener ---
    const jzSave = document.getElementById("jz-save");
    if (jzSave) jzSave.addEventListener("click", async () => {
      const coordinator = document.getElementById("jz-coord").value.trim();
      const phone = normalizeNorwayPhone(document.getElementById("jz-phone").value.trim()) || document.getElementById("jz-phone").value.trim();
      const email = document.getElementById("jz-email").value.trim();
      const cemTxt = document.getElementById("jz-cem").value.trim();
      resetTranslateReport();
      const trCem = cemTxt ? await autoTranslateToAllLangs(cemTxt, lang) : (jz.cemeteryNote || DEFAULT_JANAZAH_CONFIG.cemeteryNote);
      const warn = formatTranslateWarning(lang);
      STORE.settings.janazah = {
        coordinator: coordinator || DEFAULT_JANAZAH_CONFIG.coordinator,
        phone,
        email: email || "post@norkultursenter.no",
        cemeteryNote: cemTxt ? { ...(jz.cemeteryNote || {}), ...trCem, [lang]: cemTxt } : trCem
      };
      saveStore();
      alert(warn || tAdm("savedOk"));
    });

    // --- Harstad Fuel Stations Save Listener ---
    const fuelSaveBtn = document.getElementById("adm-fuel-save");
    if (fuelSaveBtn) fuelSaveBtn.addEventListener("click", () => {
      const nowIso = new Date().toISOString();
      const stations = STORE.settings.fuelStations || [];
      stations.forEach(fs => {
        const dInp = box.querySelector(`.adm-fs-diesel[data-id="${fs.id}"]`);
        const pInp = box.querySelector(`.adm-fs-petrol[data-id="${fs.id}"]`);
        const dVal = dInp ? Number(dInp.value) : NaN;
        const pVal = pInp ? Number(pInp.value) : NaN;
        let changed = false;
        if (Number.isFinite(dVal) && dVal >= 12 && dVal <= 45 && Math.abs(dVal - Number(fs.diesel || 0)) > 0.001) {
          fs.diesel = Math.round(dVal * 100) / 100;
          changed = true;
        }
        if (Number.isFinite(pVal) && pVal >= 12 && pVal <= 45 && Math.abs(pVal - Number(fs.petrol95 || 0)) > 0.001) {
          fs.petrol95 = Math.round(pVal * 100) / 100;
          changed = true;
        }
        if (changed) {
          fs.updatedAt = nowIso;
          fs.updatedBy = "Admin";
        }
      });
      STORE.settings.fuelStations = stations;
      saveStore();
      alert(tAdm("savedOk"));
    });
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
      fa: {
        head: "افزودن / ویرایش تبریک یا تسلیت",
        secTitleLbl: "عنوان بخش در صفحه اصلی (قابل ویرایش)",
        defaultSecTitle: "💐 مناسبت‌های اجتماعی",
        saveSecBtn: "ذخیره عنوان",
        typeLbl: "نوع مناسبت",
        typeGr: "🎉 تبریک / مناسبت خوش",
        typeCo: "🕊️ تسلیت و همدردی",
        dateLbl: "تاریخ",
        imgLbl: "تصویر (با آپلود تصویر جدید واترمارک خودکار اضافه می‌شود)",
        titleLbl: "عنوان کوتاه",
        msgLbl: "پیام",
        saveEdit: "💾 ذخیره تغییرات",
        saveNew: "+ انتشار تبریک / تسلیت",
        cancelBtn: "انصراف / جدید",
        listHead: "مناسبت‌های منتشرشده (جدیدترین بالا)",
        colImg: "تصویر"
      },
      ps: {
        head: "مبارکي یا تسلیت زیاتول / سمول",
        secTitleLbl: "په اصلي پاڼه کې د برخې سرلیک",
        defaultSecTitle: "💐 ټولنیز مناسبتونه",
        saveSecBtn: "سرلیک ثبتول",
        typeLbl: "ډول",
        typeGr: "🎉 مبارکي / خوښي",
        typeCo: "🕊️ تسلیت او خواخوږي",
        dateLbl: "نېټه",
        imgLbl: "انځور (د نوي انځور سره واټرمارک اتومات زیاتېږي)",
        titleLbl: "لنډ سرلیک",
        msgLbl: "پیغام",
        saveEdit: "💾 بدلونونه ثبتول",
        saveNew: "+ مبارکي / تسلیت خپرول",
        cancelBtn: "لغوه / نوی",
        listHead: "خپاره شوي مناسبتونه (تازه لومړی)",
        colImg: "انځور"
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

    const superGrVis = isSuperAdmin();
    const rows = STORE.greetings.slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).map(g => `
      <tr style="${g.visible === false ? "opacity:0.55;background:#f8fafc;" : ""}">
        ${superGrVis ? `<td style="text-align:center;"><input type="checkbox" class="adm-vis-chk adm-vis-gr-chk" data-id="${g.id}" ${g.visible !== false ? "checked" : ""} title="👁️" /></td>` : ""}
        <td><img src="${escapeHtml(safeMediaUrl(g.image, "images/greeting-eid.jpg"))}" style="width:68px;height:44px;object-fit:cover;border-radius:6px;" /></td>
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
    const curDate = editG ? (editG.date || getHarstadTodayISO()) : getHarstadTodayISO();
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
          <thead><tr>${superGrVis ? "<th>👁️</th>" : ""}<th>${escapeHtml(L.colImg)}</th><th>${escapeHtml(L.typeLbl)}</th><th>${escapeHtml(L.titleLbl)}</th><th>${escapeHtml(L.dateLbl)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    function renderGrPreview() {
      const wrap = document.getElementById("adm-gr-preview");
      if (!wrap) return;
      wrap.innerHTML = draftGreetingImg
        ? `<div style="display:flex;align-items:center;gap:8px;"><img src="${escapeHtml(safeMediaUrl(draftGreetingImg, "images/greeting-eid.jpg"))}" style="width:150px;height:94px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-gr-clear-img" class="btn btn-danger btn-sm">&times;</button></div>`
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
      const gDate = document.getElementById("adm-gr-date").value || getHarstadTodayISO();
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

    box.querySelectorAll(".adm-vis-gr-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!isSuperAdmin()) return;
      const it = (STORE.greetings || []).find(g => g.id === chk.dataset.id);
      if (it) {
        it.visible = chk.checked;
        saveStore();
        const tr = chk.closest("tr");
        if (tr) { tr.style.opacity = chk.checked ? "" : "0.55"; tr.style.background = chk.checked ? "" : "#f8fafc"; }
        renderAdmDisplay();
      }
    }));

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

  // ---- TAB: SUPER-ADMIN GLOBAL & GRANULAR DISPLAY CONTROL CENTER ("admin" ONLY) ----
  let _openDisplayGroups = new Set(["sections", "services"]);

  function renderAdmDisplay() {
    const box = document.getElementById("adm-display");
    if (!box) return;
    if (!isSuperAdmin()) {
      box.innerHTML = "";
      return;
    }

    const lang = getLang();
    STORE.visibility = mergeVisibility(STORE.visibility);
    const vis = STORE.visibility;

    const D_I18N = {
      nb: {
        head: "👁️ Full kontroll over visning & innhold på nettstedet (kun admin)",
        intro: "Kryss av for det som skal vises på nettstedet, og fjern avkryssingen for å skjule det umiddelbart. Gjelder både hele seksjoner og hvert enkelt element (nyheter, nyhetsstripe, bønnetider, helligdager, ikoner, galleri m.m.).",
        btnResetAll: "🔄 Vis alt (tilbakestill standard)",
        btnAll: "☑️ Vis alle",
        btnNone: "☐ Skjul alle",
        gSections: "1. Hovedseksjoner på nettstedet (samlet)",
        gServices: "2. Hurtigikoner & tjenester (forside, meny & bunntekst)",
        gPrayer: "3. Bønnetider – kort, elementer & hver enkelt bønn",
        gHolidays: "4. Helligdager, skoleruta & islamske høytider (samlet & detaljert)",
        gNews: "5. Nyheter & aktiviteter (hvert enkelt innlegg)",
        gTickerDhikr: "6. Nyhetsstripe & dhikr/påminnelser (detaljert)",
        gGreetingsPillars: "7. Hilsener/kondolanser & fellesskapskort (detaljert)",
        gTools: "8. Donasjonskampanjer, Harstad-guide & halal-steder",
        gGalleryBoard: "9. Bilde-/videogalleri & styremedlemmer",
        secTicker: "📢 Nyhetsstripe", secCurrency: "💱 Valutakurser (NOK/USD/EUR)",
        secPrayerCard: "🕌 Bønnetidskort (hele kortet)", secCarousel: "🖼️ Hovedkarusell (bilder)",
        secWisdom: "✨ Påminnelse- & dhikr-boks", secIcons: "⚡ Hurtigikoner (hele raden)",
        secPillars: "🏛️ Fellesskap & kjerneaktiviteter", secNews: "📰 Siste nyheter & aktiviteter (hele seksjonen)",
        secGreetings: "💐 Hilsener & kondolanser (hele seksjonen)", secDealsAlert: "🏷️ Tilbudsvarsel på forsiden (forsvinner etter visning)", autoGalNews: "🖼️ Lagre nyhetsbilder automatisk i galleriet (med tittel & dato)", dealsSub: "Lokale tilbud i Harstad:", wkDealsGlobal: "📰 Vis ukens kundeaviser (automatisk mandagsvarsel)", wkStoresSub: "Butikker i «Ukens kundeaviser»:",
        prClock: "🕒 Digital klokke (Harstad)", prHolBar: "🗓️ Helligdagsstripe i bønnekortet",
        prWeather: "⛅ Vær, soloppgang & solnedgang", prMonthly: "📅 Knapp for Månedsplan (utskrift)",
        prIqamah: "⏱️ Iqamah-tider (+min)",
        holCatNo: "🇳🇴 Alle offentlige helligdager (Norge)", holCatSch: "🏫 Hele skoleruta & skoleferier", holCatIsl: "🌙 Alle islamske høytider & merkedager",
        holItemsSub: "Enkeltdager (fjern hake for å skjule en spesifikk dag):",
        builtinDhikr: "✨ Vis de 30 innebygde påminnelsene",
        campGlobal: "🎯 Vis donasjonskampanjer i «Støtt oss»",
        hgTabsSub: "Faner i Harstad-guiden:",
        hgTabServ: "🏛️ Offentlige tjenester", hgTabKids: "🎿 Barn & BUA", hgTabLeisure: "🏖️ Familie, parker & strender", hgTabHalal: "🥩 Halal & matbutikker", hgTabTrans: "🚌 Transport & vinter",
        photosSub: "Bildealbum:", videosSub: "Videogalleri:", boardSub: "Styremedlemmer:",
        sv: { membership: "Medlemskap (BankID)", donate: "Støtt oss (Vipps)", bylaws: "Vedtekter", mosque: "Vår moské", gallery: "Galleri", quranReader: "Den hellige Koranen", quranSchool: "Koranskolen", board: "Styret", about: "Om senteret", encyclopedia: "Islamsk leksikon", deals: "Tilbud i Harstad", harstadGuide: "Guide til Harstad & Halal", janazah: "Gravferd & Janazah", zakat: "Zakat- & Fitr-kalkulator", contact: "Kontakt & Hjelp" },
        resetConfirm: "Vil du vise alle seksjoner, elementer, bønnetider og helligdager igjen?"
      },
      en: {
        head: "👁️ Full Website Display & Visibility Control (Super Admin Only)",
        intro: "Check any section or individual item to display it on the website, or uncheck to hide it immediately. Works globally and granularly across News, Ticker, Prayer Times, Holidays, Quick Icons, Gallery, and more.",
        btnResetAll: "🔄 Show Everything (Reset Defaults)",
        btnAll: "☑️ Show All",
        btnNone: "☐ Hide All",
        gSections: "1. Main Website Sections (Global)",
        gServices: "2. Quick Icons & Services (Homepage, Menu & Footer)",
        gPrayer: "3. Prayer Times Card – Elements & Individual Prayers",
        gHolidays: "4. Public Holidays, School Calendar & Eids (Global & Granular)",
        gNews: "5. News & Activities (Individual Posts)",
        gTickerDhikr: "6. News Ticker & Dhikr / Reminders (Granular)",
        gGreetingsPillars: "7. Social Occasions & Community Cards (Granular)",
        gTools: "8. Donation Campaigns, Harstad Guide Tabs & Halal Places",
        gGalleryBoard: "9. Photo/Video Gallery & Board Members",
        secTicker: "📢 News Ticker", secCurrency: "💱 Currency Exchange Strip",
        secPrayerCard: "🕌 Prayer Times Card (Entire Card)", secCarousel: "🖼️ Main Hero Carousel",
        secWisdom: "✨ Daily Reminder & Dhikr Box", secIcons: "⚡ Quick Icons Bar (Entire Row)",
        secPillars: "🏛️ Community Overview Section", secNews: "📰 Latest News & Activities (Entire Section)",
        secGreetings: "💐 Greetings & Condolences (Entire Section)", secDealsAlert: "🏷️ Homepage Deals Alert Strip (hides after viewed)", autoGalNews: "🖼️ Auto-save news images to Gallery (with title & date)", dealsSub: "Local Harstad Deals:", wkDealsGlobal: "📰 Show Weekly Store Flyers (auto Monday alert)", wkStoresSub: "Weekly Flyer Stores:",
        prClock: "🕒 Live Digital Clock", prHolBar: "🗓️ Holiday Indicator inside Prayer Card",
        prWeather: "⛅ Weather, Sunrise & Sunset", prMonthly: "📅 Monthly Plan Print Button",
        prIqamah: "⏱️ Iqamah Offset Times (+min)",
        holCatNo: "🇳🇴 All Norwegian Public Holidays", holCatSch: "🏫 All School Calendar Dates", holCatIsl: "🌙 All Islamic Eids & Occasions",
        holItemsSub: "Individual Dates (uncheck to hide a specific date):",
        builtinDhikr: "✨ Show 30 Built-in Reminders",
        campGlobal: "🎯 Show Fundraising Campaigns in Donate Modal",
        hgTabsSub: "Harstad Guide Tabs:",
        hgTabServ: "🏛️ Public Services", hgTabKids: "🎿 Kids & BUA", hgTabLeisure: "🏖️ Family Parks & Beaches", hgTabHalal: "🥩 Halal & Groceries", hgTabTrans: "🚌 Transport & Winter",
        photosSub: "Photo Album:", videosSub: "Video Gallery:", boardSub: "Board Members:",
        sv: { membership: "Membership (BankID)", donate: "Donate (Vipps)", bylaws: "Bylaws", mosque: "Our Mosque", gallery: "Gallery", quranReader: "The Holy Quran", quranSchool: "Quran School", board: "Board", about: "About Center", encyclopedia: "Islamic Encyclopedia", deals: "Harstad Deals", harstadGuide: "Harstad & Halal Guide", janazah: "Janazah & Burial", zakat: "Zakat & Fitr Calculator", contact: "Contact & Help" },
        resetConfirm: "Restore visibility for all sections, posts, prayers, and holidays?"
      },
      ar: {
        head: "👁️ التحكم الشامل بما يظهر على الموقع إجمالاً وتفصيلاً (حصرياً لـ admin)",
        intro: "حدّد المربع بجانب أي قسم أو عنصر ليظهر فوراً في الموقع، أو أزل التحديد لإخفائه دون حذفه. يشمل التحكم الكامل بالأقسام العامة وكل خبر ونشاط، وشريط الأخبار، ومواقيت الصلاة، والعطلات الرسمية والمدرسية والأعياد، والأيقونات السريعة، والمعرض، ومجلس الإدارة.",
        btnResetAll: "🔄 إظهار الكل (إعادة الضبط الافتراضي)",
        btnAll: "☑️ إظهار الكل",
        btnNone: "☐ إخفاء الكل",
        gSections: "1. الأقسام الرئيسية للموقع (بشكل إجمالي)",
        gServices: "2. الأيقونات السريعة والخدمات (الرئيسية والقائمة المنسدلة والتذييل)",
        gPrayer: "3. مواقيت الصلاة (البطاقة وعناصرها وكل صلاة بالتفصيل)",
        gHolidays: "4. جدول العطلات والإجازات (إجمالي بالتصنيف وتفصيلي لكل عطلة)",
        gNews: "5. الأخبار والأنشطة بالتفصيل (تحديد كل خبر أو نشاط)",
        gTickerDhikr: "6. شريط الأخبار المتحرك والأذكار بالتفصيل",
        gGreetingsPillars: "7. المناسبات الاجتماعية (التهاني والتعازي) وبطاقات المجتمع",
        gTools: "8. حملات التبرع وتبويبات دليل هارستاد والمحلات الحلال",
        gGalleryBoard: "9. معرض الصور والفيديو وأعضاء مجلس الإدارة",
        secTicker: "📢 شريط الأخبار المتحرك", secCurrency: "💱 شريط أسعار الصرف (NOK/USD/EUR)",
        secPrayerCard: "🕌 بطاقة مواقيت الصلاة بالكامل", secCarousel: "🖼️ المعرض الرئيسي المتحرك للصور",
        secWisdom: "✨ مربع الأذكار والتذكيرات العشوائية", secIcons: "⚡ شريط الأيقونات السريعة بالكامل",
        secPillars: "🏛️ قسم «نبذة عن المجتمع وبرامجنا»", secNews: "📰 قسم «الأخبار والأنشطة» بالكامل",
        secGreetings: "💐 قسم «مناسبات اجتماعية» بالكامل", secDealsAlert: "🏷️ تنبيه العروض بالصفحة الرئيسية (يختفي بعد الاطلاع)", autoGalNews: "🖼️ حفظ صور الأخبار والأنشطة تلقائياً في المعرض (مع العنوان والتاريخ)", dealsSub: "العروض المحلية المضافة يدوياً:", wkDealsGlobal: "📰 عرض نشرات هذا الأسبوع لمتاجر هارستاد (تنبيه تلقائي كل إثنين)", wkStoresSub: "متاجر نشرات الأسبوع:",
        prClock: "🕒 الساعة الرقمية الحية", prHolBar: "🗓️ شريط العطلات داخل بطاقة الصلاة",
        prWeather: "⛅ الطقس والشروق والغروب", prMonthly: "📅 زر «الخطة الشهرية للطباعة»",
        prIqamah: "⏱️ أوقات الإقامة (+دقيقة)",
        holCatNo: "🇳🇴 جميع العطلات الرسمية في النرويج", holCatSch: "🏫 جميع تواريخ الدراسة والعطل المدرسية", holCatIsl: "🌙 جميع الأعياد والمناسبات الإسلامية",
        holItemsSub: "التحكم التفصيلي بكل عطلة ومناسبة (أزل التحديد لإخفائها):",
        builtinDhikr: "✨ عرض الأذكار والتذكيرات الـ 30 الجاهزة",
        campGlobal: "🎯 عرض حملات التبرع بشريط التقدّم في نافذة التبرع",
        hgTabsSub: "تبويبات دليل هارستاد:",
        hgTabServ: "🏛️ الخدمات الأساسية", hgTabKids: "🎿 الأطفال و BUA", hgTabLeisure: "🏖️ ترفيه الأسرة والحدائق والشواطئ", hgTabHalal: "🥩 المحلات الحلال", hgTabTrans: "🚌 المواصلات والشتاء",
        photosSub: "ألبوم الصور:", videosSub: "معرض الفيديو:", boardSub: "أعضاء مجلس الإدارة:",
        sv: { membership: "العضوية (BankID)", donate: "ادعمنا (Vipps)", bylaws: "النظام الأساسي", mosque: "مسجدنا والقبلة", gallery: "المعرض", quranReader: "القرآن الكريم", quranSchool: "مدرسة القرآن", board: "مجلس الإدارة", about: "عن المركز", encyclopedia: "الموسوعة الإسلامية", deals: "عروض وتخفيضات هارستاد", harstadGuide: "دليل هارستاد والحلال", janazah: "دليل الجنائز والدفن", zakat: "حاسبة الزكاة والفطر", contact: "اتصل بنا وطلب المساعدة" },
        resetConfirm: "هل تريد إعادة إظهار جميع الأقسام والعناصر ومواقيت الصلاة والعطل على الموقع؟"
      },
      ur: {
        head: "👁️ ویب سائٹ کے ڈسپلے اور ظہور کا مکمل کنٹرول (صرف admin)",
        intro: "ویب سائٹ پر دکھانے کے لیے کسی بھی سیکشن یا آئٹم پر نشان لگائیں، یا فوراً چھپانے کے لیے نشان ہٹائیں۔",
        btnResetAll: "🔄 سب دکھائیں (ڈیفالٹ بحال کریں)",
        btnAll: "☑️ سب دکھائیں", btnNone: "☐ سب چھپائیں",
        gSections: "1. ویب سائٹ کے مرکزی سیکشنز", gServices: "2. فوری آئیکونز اور خدمات",
        gPrayer: "3. نماز کے اوقات (کارڈ اور ہر نماز)", gHolidays: "4. تعطیلات، اسکول کیلنڈر اور عیدیں",
        gNews: "5. خبریں اور سرگرمیاں (انفرادی)", gTickerDhikr: "6. نیوز ٹکر اور اذکار",
        gGreetingsPillars: "7. مبارکباد/تعزیت اور کمیونٹی کارڈز", gTools: "8. عطیات مہمات، ہارسٹاڈ گائیڈ اور حلال",
        gGalleryBoard: "9. گیلری اور بورڈ ارکان",
        secTicker: "📢 نیوز ٹکر", secCurrency: "💱 کرنسی ریٹس", secPrayerCard: "🕌 نماز کارڈ",
        secCarousel: "🖼️ مین سلائیڈر", secWisdom: "✨ روزانہ اذکار", secIcons: "⚡ فوری آئیکونز",
        secPillars: "🏛️ کمیونٹی سیکشن", secNews: "📰 خبریں اور سرگرمیاں", secGreetings: "💐 مبارکباد اور تعزیت", secDealsAlert: "🏷️ ہوم پیج پر آفرز الرٹ", autoGalNews: "🖼️ خبروں کی تصاویر خودکار گیلری میں محفوظ کریں", dealsSub: "مقامی آفرز:", wkDealsGlobal: "📰 ہفتہ وار دکانوں کے اشتہارات دکھائیں", wkStoresSub: "ہفتہ وار دکانیں:",
        prClock: "🕒 ڈیجیٹل گھڑی", prHolBar: "🗓️ تعطیلات بار", prWeather: "⛅ موسم اور طلوع/غروب",
        prMonthly: "📅 ماہانہ شیڈول بٹن", prIqamah: "⏱️ اقامت کے اوقات",
        holCatNo: "🇳🇴 تمام سرکاری تعطیلات", holCatSch: "🏫 تمام اسکول تعطیلات", holCatIsl: "🌙 تمام اسلامی عیدیں",
        holItemsSub: "انفرادی تعطیلات:", builtinDhikr: "✨ 30 پہلے سے موجود اذکار دکھائیں",
        campGlobal: "🎯 عطیات مہمات دکھائیں", hgTabsSub: "ہارسٹاڈ گائیڈ ٹیبز:",
        hgTabServ: "🏛️ خدمات", hgTabKids: "🎿 بچے اور BUA", hgTabLeisure: "🏖️ خاندانی تفریح اور پارکس", hgTabHalal: "🥩 حلال", hgTabTrans: "🚌 ٹرانسپورٹ",
        photosSub: "تصاویر:", videosSub: "ویڈیوز:", boardSub: "بورڈ ارکان:",
        sv: { membership: "رکنیت", donate: "عطیات", bylaws: "آئین", mosque: "مسجد", gallery: "گیلری", quranReader: "قرآنِ کریم", quranSchool: "قرآن اسکول", board: "بورڈ", about: "مرکز", encyclopedia: "اسلامی انسائیکلوپیڈیا", deals: "ہارسٹاڈ آفرز", harstadGuide: "ہارسٹاڈ گائیڈ", janazah: "جنازہ گائیڈ", zakat: "زکوٰۃ کیلکولیٹر", contact: "رابطہ" },
        resetConfirm: "کیا آپ تمام سیکشنز اور آئٹمز کو دوبارہ ظاہر کرنا چاہتے ہیں؟"
      },
      fa: {
        head: "👁️ کنترل کامل نمایش و پنهان‌سازی وب‌سایت (فقط admin)",
        intro: "هر بخش یا مورد را برای نمایش تیک بزنید یا برای پنهان‌کردن فوری تیک آن را بردارید.",
        btnResetAll: "🔄 نمایش همه (بازگشت به پیش‌فرض)",
        btnAll: "☑️ نمایش همه", btnNone: "☐ پنهان‌کردن همه",
        gSections: "۱. بخش‌های اصلی وب‌سایت", gServices: "۲. آیکون‌های سریع و خدمات",
        gPrayer: "۳. اوقات نماز (کارت و هر نماز)", gHolidays: "۴. رخصتی‌ها، تقویم مکتب و اعیاد",
        gNews: "۵. اخبار و فعالیت‌ها (تک‌تک)", gTickerDhikr: "۶. نوار اخبار و اذکار",
        gGreetingsPillars: "۷. مناسبت‌های اجتماعی و کارت‌های جامعه", gTools: "۸. کمپاین‌ها، راهنمای هارستاد و حلال",
        gGalleryBoard: "۹. گالری و اعضای هیئت مدیره",
        secTicker: "📢 نوار اخبار", secCurrency: "💱 نرخ اسعار", secPrayerCard: "🕌 کارت اوقات نماز",
        secCarousel: "🖼️ سلایدر اصلی", secWisdom: "✨ اذکار روزانه", secIcons: "⚡ آیکون‌های سریع",
        secPillars: "🏛️ بخش جامعه", secNews: "📰 اخبار و فعالیت‌ها", secGreetings: "💐 مناسبت‌های اجتماعی", secDealsAlert: "🏷️ اعلان تخفیف در صفحه اصلی", autoGalNews: "🖼️ ذخیره خودکار تصاویر اخبار در گالری", dealsSub: "تخفیف‌های محلی:", wkDealsGlobal: "📰 نمایش مجله‌های تخفیف هفتگی", wkStoresSub: "فروشگاه‌های هفتگی:",
        prClock: "🕒 ساعت دیجیتال", prHolBar: "🗓️ نوار رخصتی‌ها", prWeather: "⛅ آب‌وهوا و طلوع/غروب",
        prMonthly: "📅 دکمه جدول ماهانه", prIqamah: "⏱️ اوقات اقامت",
        holCatNo: "🇳🇴 همه رخصتی‌های رسمی ناروی", holCatSch: "🏫 همه رخصتی‌های مکاتب", holCatIsl: "🌙 همه اعیاد اسلامی",
        holItemsSub: "مناسبت‌های فردی:", builtinDhikr: "✨ نمایش ۳۰ ذکر آماده",
        campGlobal: "🎯 نمایش کمپاین‌های کمک مالی", hgTabsSub: "تب‌های راهنمای هارستاد:",
        hgTabServ: "🏛️ خدمات", hgTabKids: "🎿 کودکان و BUA", hgTabLeisure: "🏖️ تفریح خانواده و پارک", hgTabHalal: "🥩 حلال", hgTabTrans: "🚌 ترانسپورت",
        photosSub: "تصاویر:", videosSub: "ویدیوها:", boardSub: "اعضای هیئت مدیره:",
        sv: { membership: "عضویت", donate: "کمک مالی", bylaws: "اساسنامه", mosque: "مسجد", gallery: "گالری", quranReader: "قرآن کریم", quranSchool: "مکتب قرآن", board: "هیئت مدیره", about: "مرکز", encyclopedia: "دانشنامه اسلامی", deals: "تخفیف‌های هارستاد", harstadGuide: "راهنمای هارستاد", janazah: "راهنمای جنازه", zakat: "ماشین‌حساب زکات", contact: "تماس" },
        resetConfirm: "آیا می‌خواهید تمام بخش‌ها و موارد را دوباره نمایان کنید؟"
      },
      ps: {
        head: "👁️ د ویب‌سایټ د ښودنې او پټولو بشپړ کنټرول (یوازې admin)",
        intro: "د ښودلو لپاره هره برخه یا توکی نښه کړئ او د پټولو لپاره یې نښه لرې کړئ.",
        btnResetAll: "🔄 ټول وښایاست (اصلي حالت)",
        btnAll: "☑️ ټول وښایاست", btnNone: "☐ ټول پټ کړئ",
        gSections: "۱. د ویب‌سایټ اصلي برخې", gServices: "۲. چټک آیکونونه او خدمات",
        gPrayer: "۳. د لمانځه وختونه", gHolidays: "۴. رخصتۍ، ښوونځی او اخترونه",
        gNews: "۵. خبرونه او فعالیتونه", gTickerDhikr: "۶. د خبرونو پټۍ او اذکار",
        gGreetingsPillars: "۷. ټولنیز مناسبتونه او د ټولنې کارډونه", gTools: "۸. کمپاینونه، د هارسټاد لارښود او حلال",
        gGalleryBoard: "۹. ګالري او اداري پلاوی",
        secTicker: "📢 د خبرونو پټۍ", secCurrency: "💱 د اسعارو بیې", secPrayerCard: "🕌 د لمانځه کارډ",
        secCarousel: "🖼️ اصلي سلایډر", secWisdom: "✨ ورځني اذکار", secIcons: "⚡ چټک آیکونونه",
        secPillars: "🏛️ د ټولنې برخه", secNews: "📰 خبرونه او فعالیتونه", secGreetings: "💐 ټولنیز مناسبتونه", secDealsAlert: "🏷️ د تخفیف خبرتیا", autoGalNews: "🖼️ د خبرونو انځورونه اتومات ګالري کې خوندي کول", dealsSub: "سیمه‌ییز تخفیفونه:", wkDealsGlobal: "📰 اوونیز تخفیفونه ښودل", wkStoresSub: "اوونیز پلورنځي:",
        prClock: "🕒 ډیجیټل ساعت", prHolBar: "🗓️ د رخصتیو پټۍ", prWeather: "⛅ هوا او لمر ختل/لوېدل",
        prMonthly: "📅 میاشتنی مهالوېش", prIqamah: "⏱️ د اقامت وختونه",
        holCatNo: "🇳🇴 ټولې رسمي رخصتۍ", holCatSch: "🏫 د ښوونځیو رخصتۍ", holCatIsl: "🌙 ټول اسلامي اخترونه",
        holItemsSub: "جلا رخصتۍ:", builtinDhikr: "✨ ۳۰ چمتو اذکار ښودل",
        campGlobal: "🎯 د مرستو کمپاینونه ښودل", hgTabsSub: "د هارسټاد لارښود برخې:",
        hgTabServ: "🏛️ خدمات", hgTabKids: "🎿 ماشومان او BUA", hgTabLeisure: "🏖️ کورنۍ تفریح او پارکونه", hgTabHalal: "🥩 حلال", hgTabTrans: "🚌 ترانسپورت",
        photosSub: "انځورونه:", videosSub: "ویډیوګانې:", boardSub: "اداري پلاوی:",
        sv: { membership: "غړیتوب", donate: "مرستې", bylaws: "اساسنامه", mosque: "جومات", gallery: "ګالري", quranReader: "قرآن کریم", quranSchool: "د قرآن مدرسه", board: "پلاوی", about: "مرکز", encyclopedia: "اسلامي پوهنغونډ", deals: "تخفیفونه", harstadGuide: "د هارسټاد لارښود", janazah: "د جنازې لارښود", zakat: "د زکات محاسبه", contact: "اړیکه" },
        resetConfirm: "آیا غواړئ ټولې برخې او توکي بېرته ښکاره کړئ؟"
      },
      so: {
        head: "👁️ Maamulka Muuqashada Bogga oo Dhan (admin keliya)",
        intro: "Calaamadee qaybta ama shayga aad rabto inuu ka muuqdo bogga, ama ka saar calaamadda si aad u qariso isla markiiba.",
        btnResetAll: "🔄 Muuji Dhammaan",
        btnAll: "☑️ Muuji dhammaan", btnNone: "☐ Qari dhammaan",
        gSections: "1. Qaybaha Guud ee Bogga", gServices: "2. Astaamaha & Adeegyada",
        gPrayer: "3. Waqtiyada Salaadda", gHolidays: "4. Fasaxyada, Dugsiga & Ciidaha",
        gNews: "5. Wararka & Hawlaha (mid mid)", gTickerDhikr: "6. Xariijinta Wararka & Dikriga",
        gGreetingsPillars: "7. Hambalyo/Tacsi & Kaararka Bulshada", gTools: "8. Ololaha Tabaruca & Hagaha Harstad",
        gGalleryBoard: "9. Sawirrada, Muuqaallada & Guddiga",
        secTicker: "📢 Xariijinta Wararka", secCurrency: "💱 Sarifka Lacagaha", secPrayerCard: "🕌 Kaarka Salaadda",
        secCarousel: "🖼️ Bandhigga Sawirrada", secWisdom: "✨ Sanduuqa Dikriga", secIcons: "⚡ Astaamaha Degdegga",
        secPillars: "🏛️ Qaybta Bulshada", secNews: "📰 Wararka & Hawlaha", secGreetings: "💐 Hambalyo & Tacsi", secDealsAlert: "🏷️ Ogeysiiska Qiimo-dhimista", autoGalNews: "🖼️ Ku kaydi sawirrada wararka si toos ah", dealsSub: "Qiimo-dhimista Maxalliga ah:", wkDealsGlobal: "📰 Muuji wargeysyada toddobaadkan", wkStoresSub: "Dukaamada Toddobaadkan:",
        prClock: "🕒 Saacadda", prHolBar: "🗓️ Xariijinta Fasaxyada", prWeather: "⛅ Cimilada & Qorraxda",
        prMonthly: "📅 Qorshaha Bisha", prIqamah: "⏱️ Iqaamada",
        holCatNo: "🇳🇴 Fasaxyada Norway", holCatSch: "🏫 Jadwalka Dugsiga", holCatIsl: "🌙 Ciidaha Islaamka",
        holItemsSub: "Maalmaha gaarka ah:", builtinDhikr: "✨ Muuji 30-ka xusuusin",
        campGlobal: "🎯 Muuji Ololayaasha Tabaruca", hgTabsSub: "Qaybaha Hagaha Harstad:",
        hgTabServ: "🏛️ Adeegyada", hgTabKids: "🎿 Carruurta & BUA", hgTabLeisure: "🏖️ Madadaalada Qoyska", hgTabHalal: "🥩 Xalaal", hgTabTrans: "🚌 Gaadiidka",
        photosSub: "Sawirro:", videosSub: "Muuqaallo:", boardSub: "Guddiga:",
        sv: { membership: "Xubinnimo", donate: "Tabaruc", bylaws: "Xeerar", mosque: "Masjidka", gallery: "Sawirro", quranReader: "Quraanka", quranSchool: "Dugsiga Quraanka", board: "Guddiga", about: "Xarunta", encyclopedia: "Qaamuuska Islaamka", deals: "Qiimo-dhimis", harstadGuide: "Hagaha Harstad", janazah: "Janaasada", zakat: "Zakada", contact: "Xiriir" },
        resetConfirm: "Ma rabtaa inaad dib u muujiso dhammaan qaybaha bogga?"
      },
      tr: {
        head: "👁️ Site Görünürlük ve İçerik Kontrol Merkezi (Yalnızca admin)",
        intro: "Sitede görünmesini istediğiniz bölüm veya tekil öğeleri işaretleyin; işareti kaldırdığınızda anında gizlenir.",
        btnResetAll: "🔄 Tümünü Göster (Varsayılan)",
        btnAll: "☑️ Tümünü Göster", btnNone: "☐ Tümünü Gizle",
        gSections: "1. Ana Sayfa Bölümleri (Genel)", gServices: "2. Hızlı Simgeler & Hizmetler",
        gPrayer: "3. Namaz Vakitleri Kartı & Tekil Vakitler", gHolidays: "4. Resmi Tatiller, Okul Takvimi & Bayramlar",
        gNews: "5. Haberler & Etkinlikler (Tekil Kontrol)", gTickerDhikr: "6. Haber Bandı & Zikir/Hatırlatmalar",
        gGreetingsPillars: "7. Tebrik/Taziye & Topluluk Kartları", gTools: "8. Bağış Kampanyaları, Harstad Rehberi & Helal",
        gGalleryBoard: "9. Fotoğraf/Video Galerisi & Yönetim Kurulu",
        secTicker: "📢 Haber Bandı", secCurrency: "💱 Döviz Kurları", secPrayerCard: "🕌 Namaz Vakitleri Kartı",
        secCarousel: "🖼️ Ana Slayt", secWisdom: "✨ Günlük Zikir Kutusu", secIcons: "⚡ Hızlı Erişim Simgeleri",
        secPillars: "🏛️ Topluluk Bölümü", secNews: "📰 Haberler & Etkinlikler", secGreetings: "💐 Tebrikler & Taziye", secDealsAlert: "🏷️ Ana Sayfa İndirim Uyarısı", autoGalNews: "🖼️ Haber görsellerini galeriye otomatik kaydet", dealsSub: "Yerel Fırsatlar:", wkDealsGlobal: "📰 Haftalık Mağaza Kataloglarını Göster", wkStoresSub: "Haftalık Katalog Mağazaları:",
        prClock: "🕒 Dijital Saat", prHolBar: "🗓️ Tatil Bildirim Şeridi", prWeather: "⛅ Hava Durumu & Güneş",
        prMonthly: "📅 Aylık İmsakiye Düğmesi", prIqamah: "⏱️ Kamet Süreleri",
        holCatNo: "🇳🇴 Norveç Resmi Tatilleri", holCatSch: "🏫 Okul Takvimi", holCatIsl: "🌙 Dini Bayramlar",
        holItemsSub: "Tekil Tatil ve Özel Günler:", builtinDhikr: "✨ 30 Hazır Hatırlatmayı Göster",
        campGlobal: "🎯 Bağış Kampanyalarını Göster", hgTabsSub: "Harstad Rehberi Sekmeleri:",
        hgTabServ: "🏛️ Kamu Hizmetleri", hgTabKids: "🎿 Çocuklar & BUA", hgTabLeisure: "🏖️ Aile Parkları & Plajlar", hgTabHalal: "🥩 Helal", hgTabTrans: "🚌 Ulaşım & Kış",
        photosSub: "Fotoğraflar:", videosSub: "Videolar:", boardSub: "Yönetim Kurulu:",
        sv: { membership: "Üyelik", donate: "Bağış", bylaws: "Tüzük", mosque: "Camimiz", gallery: "Galeri", quranReader: "Kur'an-ı Kerim", quranSchool: "Kur'an Okulu", board: "Yönetim", about: "Hakkımızda", encyclopedia: "İslam Ansiklopedisi", deals: "Harstad Fırsatları", harstadGuide: "Harstad & Helal", janazah: "Cenaze Rehberi", zakat: "Zekât & Fitre", contact: "İletişim" },
        resetConfirm: "Tüm bölüm, haber, namaz vakti ve tatilleri tekrar görünür yapmak istiyor musunuz?"
      },
      ku: {
        head: "👁️ Kontrola Tevahî ya Xuyabûna Malperê (Tenê admin)",
        intro: "Her beş an hêmanê ku tu dixwazî li ser malperê xuya bibe nîşan bike, an nîşanê rake da ku yekser were veşartin.",
        btnResetAll: "🔄 Hemûyan Nîşan Bide",
        btnAll: "☑️ Hemûyan Nîşan Bide", btnNone: "☐ Hemûyan Veşêre",
        gSections: "1. Beşên Sereke yên Malperê", gServices: "2. Îkonên Bilez & Xizmet",
        gPrayer: "3. Demên Nimêjê (Kart & Her Nimêj)", gHolidays: "4. Betlane, Dibistan & Cejn",
        gNews: "5. Nûçe & Çalakî (Yek bi Yek)", gTickerDhikr: "6. Şerîta Nûçeyan & Zikir",
        gGreetingsPillars: "7. Pîrozbahî/Sersaxî & Kartên Civakê", gTools: "8. Kampanyayên Bexşê & Rêbera Harstad",
        gGalleryBoard: "9. Galerî & Desteya Rêveber",
        secTicker: "📢 Şerîta Nûçeyan", secCurrency: "💱 Nirxên Diravan", secPrayerCard: "🕌 Karta Nimêjê",
        secCarousel: "🖼️ Wêneyên Sereke", secWisdom: "✨ Qutiya Zikirê", secIcons: "⚡ Îkonên Bilez",
        secPillars: "🏛️ Beşa Civakê", secNews: "📰 Nûçe & Çalakî", secGreetings: "💐 Pîrozbahî & Sersaxî", secDealsAlert: "🏷️ Hişyariya Daxistinan li Serûpelê", autoGalNews: "🖼️ Wêneyên nûçeyan bixweber li galeriyê tomar bike", dealsSub: "Daxistinên Herêmî:", wkDealsGlobal: "📰 Katalogên Heftane Nîşan Bide", wkStoresSub: "Firoşgehên Kataloga Heftane:",
        prClock: "🕒 Saeta Dîjîtal", prHolBar: "🗓️ Şerîta Betlaneyan", prWeather: "⛅ Hewa & Roj",
        prMonthly: "📅 Plana Mehane", prIqamah: "⏱️ Îqame",
        holCatNo: "🇳🇴 Betlaneyên Norwêcê", holCatSch: "🏫 Salnameya Dibistanê", holCatIsl: "🌙 Cejnên Îslamî",
        holItemsSub: "Rojên Taybet:", builtinDhikr: "✨ 30 Bîranînên Amade Nîşan Bide",
        campGlobal: "🎯 Kampanyayên Bexşê Nîşan Bide", hgTabsSub: "Beşên Rêbera Harstad:",
        hgTabServ: "🏛️ Xizmet", hgTabKids: "🎿 Zarok & BUA", hgTabLeisure: "🏖️ Şahiyên Malbatê & Park", hgTabHalal: "🥩 Helal", hgTabTrans: "🚌 Veguhastin",
        photosSub: "Wêne:", videosSub: "Vîdyo:", boardSub: "Desteya Rêveber:",
        sv: { membership: "Endamtî", donate: "Bexş", bylaws: "Rêzikname", mosque: "Mizgeft", gallery: "Galerî", quranReader: "Qur'an", quranSchool: "Dibistana Quranê", board: "Deste", about: "Navend", encyclopedia: "Ansîklopediya Îslamî", deals: "Daxistinên Harstad", harstadGuide: "Rêbera Harstad", janazah: "Cenaze", zakat: "Zekat & Fitr", contact: "Têkilî" },
        resetConfirm: "Tu dixwazî hemû beş û hêmanên malperê dîsa nîşan bidî?"
      }
    };
    const L = D_I18N[lang] || D_I18N.nb;

    const pill = (attrs, checked, labelHtml) => `
      <label class="vis-check-pill ${checked ? "is-on" : "is-off"}">
        <input type="checkbox" ${attrs} ${checked ? "checked" : ""} />
        <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;">${labelHtml}</span>
      </label>`;

    // 1. Global Sections
    const fuelSecLbl = {
      nb: "⛽ Drivstoffpriser i Harstad (ved siden av valuta)",
      en: "⛽ Harstad Fuel Prices (next to Currency)",
      ar: "⛽ أسعار الوقود في هارستاد (بجانب أسعار الصرف)",
      ur: "⛽ ہارسٹاڈ ایندھن کی قیمتیں (کرنسی کے ساتھ)",
      fa: "⛽ قیمت تیل در هارستاد (کنار نرخ ارز)",
      ps: "⛽ په هارسټاد کې د تیلو بیې (د اسعارو ترڅنګ)",
      so: "⛽ Qiimaha Shidaalka Harstad (dhinaca sarifka)",
      tr: "⛽ Harstad Akaryakıt Fiyatları (döviz yanında)",
      ku: "⛽ Bihayên Şewatê li Harstad (li kêleka diravan)"
    }[lang] || "⛽ Drivstoffpriser i Harstad";
    const waLbl = lang === "ar" ? "💬 أزرار مشاركة واتساب (كامل الموقع)" : (lang === "en" ? "💬 WhatsApp Share Buttons (Site-wide)" : "💬 WhatsApp-delingsknapper (hele siden)");
    const ftLegLbl = lang === "ar" ? "⚖️ عمود المعلومات القانونية في التذييل" : (lang === "en" ? "⚖️ Footer Legal & Transparency Column" : "⚖️ Bunnmeny: Juridisk & Åpenhet");
    const secDefs = [
      ["ticker", L.secTicker], ["currency", L.secCurrency], ["fuelPrices", fuelSecLbl], ["prayerCard", L.secPrayerCard],
      ["heroCarousel", L.secCarousel], ["wisdom", L.secWisdom], ["quickIcons", L.secIcons],
      ["pillars", L.secPillars], ["news", L.secNews], ["greetings", L.secGreetings],
      ["dealsAlert", L.secDealsAlert], ["whatsappShare", waLbl], ["footerLegal", ftLegLbl]
    ];
    const secOn = secDefs.filter(([k]) => vis[k] !== false).length;

    // 2. Quick Icons & Services
    const svcKeys = ["membership", "donate", "bylaws", "mosque", "gallery", "quranReader", "encyclopedia", "quranSchool", "board", "about", "deals", "harstadGuide", "janazah", "zakat", "contact", "privacy", "sitemap"];
    if (L.sv) {
      L.sv.privacy = L.sv.privacy || tMain("footerPrivacy");
      L.sv.sitemap = L.sv.sitemap || tMain("footerSitemap");
    }
    const svcOn = svcKeys.filter(k => vis.services[k] !== false).length;

    // 3. Prayer Elements & Individual Prayers
    const prElDefs = [
      ["prayerClock", L.prClock], ["prayerHolidayBar", L.prHolBar],
      ["prayerWeather", L.prWeather], ["prayerMonthlyBtn", L.prMonthly]
    ];
    const prRowDefs = [
      ["fajr", tMain("fajr")], ["dhuhr", tMain("dhuhr")], ["asr", tMain("asr")],
      ["maghrib", tMain("maghrib")], ["isha", tMain("isha")], ["jumuah", tMain("jumuah")],
      ["iqamah", L.prIqamah]
    ];
    const prOn = prElDefs.filter(([k]) => vis[k] !== false).length + prRowDefs.filter(([k]) => vis.prayers[k] !== false).length;
    const prTotal = prElDefs.length + prRowDefs.length;

    // 4. Holidays (Categories + Granular Individual Holiday Catalog)
    const hiddenHolSet = new Set(Array.isArray(vis.holidays.hiddenKeys) ? vis.holidays.hiddenKeys : []);
    const holCatalog = (typeof window.NKS_GET_HOLIDAY_CATALOG === "function") ? window.NKS_GET_HOLIDAY_CATALOG(lang) : [];
    const holOnCount = holCatalog.filter(h => !hiddenHolSet.has(h.holKey)).length;

    // 5. News & Activities
    const allNews = (STORE.news || []).slice().sort((a, b) => String((b && b.date) || "").localeCompare(String((a && a.date) || "")));
    const newsOn = allNews.filter(n => n.visible !== false).length;

    // 6. Ticker & Dhikr
    const allTk = STORE.ticker || [];
    const allDh = STORE.customWisdom || [];
    const tkDhOn = allTk.filter(t => t.active !== false).length + allDh.filter(d => d.active !== false).length + (vis.showBuiltinWisdom !== false ? 1 : 0);
    const tkDhTotal = allTk.length + allDh.length + 1;

    // 7. Greetings & Pillars
    const allGr = (STORE.greetings || []).slice().sort((a, b) => String((b && b.date) || "").localeCompare(String((a && a.date) || "")));
    const allPl = (STORE.communitySection && STORE.communitySection.pillars) || [];
    const grPlOn = allGr.filter(g => g.visible !== false).length + allPl.filter(p => p.visible !== false).length;
    const grPlTotal = allGr.length + allPl.length;

    // 8. Campaigns, Weekly & Local Deals, Harstad Tabs, Halal Places
    const allCamp = (STORE.settings && STORE.settings.donationCampaigns) || [];
    const allDeals = (STORE.settings && STORE.settings.deals) || [];
    const hiddenWkSet = new Set(Array.isArray(vis.hiddenWeeklyStores) ? vis.hiddenWeeklyStores : []);
    const allWkStores = (typeof window.NKS_GET_WEEKLY_DEAL_STORES === "function") ? window.NKS_GET_WEEKLY_DEAL_STORES() : [];
    const allHalal = (STORE.settings && STORE.settings.halalPlaces) || [];
    const hgPrepLbl = lang === "ar" ? "🛡️ الاستعداد الذاتي للطوارئ (DSB)" : (lang === "en" ? "🛡️ Self-Preparedness (DSB)" : "🛡️ Egenberedskap (DSB)");
    const hgTabDefs = [["services", L.hgTabServ], ["kids", L.hgTabKids], ["leisure", L.hgTabLeisure], ["halal", L.hgTabHalal], ["transport", L.hgTabTrans], ["preparedness", hgPrepLbl]];
    const toolsOn = allCamp.filter(c => c.active !== false).length + allWkStores.filter(w => !hiddenWkSet.has(w.id)).length + allDeals.filter(d => d.visible !== false && d.active !== false).length + allHalal.filter(h => h.visible !== false).length + hgTabDefs.filter(([k]) => vis.harstadTabs[k] !== false).length;
    const toolsTotal = allCamp.length + allWkStores.length + allDeals.length + allHalal.length + hgTabDefs.length;

    // 9. Gallery & Board
    const allPh = (STORE.gallery && STORE.gallery.photos) || [];
    const allVd = (STORE.gallery && STORE.gallery.videos) || [];
    const allBd = STORE.board || [];
    const gbOn = allPh.filter(p => p.visible !== false).length + allVd.filter(v => v.visible !== false).length + allBd.filter(b => b.visible !== false).length;
    const gbTotal = allPh.length + allVd.length + allBd.length;

    const grp = (key, title, countTxt, innerHtml) => `
      <details class="vis-group-card" data-vis-grp="${key}" ${_openDisplayGroups.has(key) ? "open" : ""}>
        <summary>
          <span>${escapeHtml(title)}</span>
          <span class="vis-count-pill">${escapeHtml(countTxt)}</span>
        </summary>
        ${innerHtml}
      </details>`;

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(L.head)}</h4>
        <button type="button" class="btn btn-gold btn-sm" id="adm-disp-reset-all">${escapeHtml(L.btnResetAll)}</button>
      </div>
      <div class="alert-box alert-info" style="font-size:0.84rem;margin-bottom:12px;">${escapeHtml(L.intro)}</div>

      ${grp("sections", L.gSections, `${secOn} / ${secDefs.length}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="sections" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="sections" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${secDefs.map(([k, lbl]) => pill(`data-v-sec="${k}"`, vis[k] !== false, escapeHtml(lbl))).join("")}
        </div>
      `)}

      ${grp("services", L.gServices, `${svcOn} / ${svcKeys.length}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="services" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="services" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${svcKeys.map(k => pill(`data-v-svc="${k}"`, vis.services[k] !== false, escapeHtml((L.sv && L.sv[k]) || k))).join("")}
        </div>
        ${((STORE.settings && STORE.settings.fuelStations) || []).length ? `
          <div style="margin-top:12px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">⛽ ${lang === "ar" ? "محطات الوقود في هارستاد (إظهار/إخفاء فردي):" : (lang === "en" ? "Harstad Fuel Stations (Individual Show/Hide):" : "Drivstoffstasjoner i Harstad (enkeltvis):")}</div>
          <div class="vis-check-grid">
            ${((STORE.settings && STORE.settings.fuelStations) || []).map(st => {
              const hiddenFs = new Set(Array.isArray(vis.hiddenFuelStations) ? vis.hiddenFuelStations : []);
              return pill(`data-v-fuelst="${escapeHtml(st.id)}"`, !hiddenFs.has(st.id), `⛽ ${escapeHtml(st.name)}`);
            }).join("")}
          </div>` : ""}
      `)}

      ${grp("prayer", L.gPrayer, `${prOn} / ${prTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="prayer" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="prayer" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${prElDefs.map(([k, lbl]) => pill(`data-v-sec="${k}"`, vis[k] !== false, escapeHtml(lbl))).join("")}
          ${prRowDefs.map(([k, lbl]) => pill(`data-v-pr="${k}"`, vis.prayers[k] !== false, escapeHtml(lbl))).join("")}
        </div>
      `)}

      ${grp("holidays", L.gHolidays, `${holOnCount} / ${holCatalog.length}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="holidays" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="holidays" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${pill('data-v-holcat="norway"', vis.holidays.norway !== false, escapeHtml(L.holCatNo))}
          ${pill('data-v-holcat="school"', vis.holidays.school !== false, escapeHtml(L.holCatSch))}
          ${pill('data-v-holcat="islamic"', vis.holidays.islamic !== false, escapeHtml(L.holCatIsl))}
        </div>
        ${holCatalog.length ? `
          <div style="margin-top:12px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.holItemsSub)}</div>
          <div class="vis-check-grid">
            ${holCatalog.map(h => {
              const icon = h.kind === "norway" ? "🇳🇴" : (h.kind === "school" ? "🏫" : (h.kind === "eid" ? "🕌" : "🌙"));
              return pill(`data-v-holkey="${escapeHtml(h.holKey)}"`, !hiddenHolSet.has(h.holKey), `${icon} ${escapeHtml(h.label)}`);
            }).join("")}
          </div>` : ""}
      `)}

      ${grp("news", L.gNews, `${newsOn} / ${allNews.length}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="news" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="news" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${allNews.map(n => pill(`data-v-news="${escapeHtml(n.id)}"`, n.visible !== false, `📰 ${escapeHtml(pickLang(n.title, lang))} <small style="opacity:0.7;">(${escapeHtml(n.date || "")})</small>`)).join("")}
        </div>
      `)}

      ${grp("tickerDhikr", L.gTickerDhikr, `${tkDhOn} / ${tkDhTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="tickerDhikr" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="tickerDhikr" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${allTk.map(t => pill(`data-v-tk="${escapeHtml(t.id)}"`, t.active !== false, `📢 ${escapeHtml(pickLang(t.text, lang))}`)).join("")}
          ${pill('data-v-sec="showBuiltinWisdom"', vis.showBuiltinWisdom !== false, escapeHtml(L.builtinDhikr))}
          ${allDh.map(d => pill(`data-v-dh="${escapeHtml(d.id)}"`, d.active !== false, `✨ ${escapeHtml(d.arabic || pickLang(d.text, lang))}`)).join("")}
        </div>
      `)}

      ${grp("greetingsPillars", L.gGreetingsPillars, `${grPlOn} / ${grPlTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="greetingsPillars" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="greetingsPillars" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${allGr.map(g => pill(`data-v-gr="${escapeHtml(g.id)}"`, g.visible !== false, `${g.type === "condolence" ? "🕊️" : "🎉"} ${escapeHtml(pickLang(g.title, lang))}`)).join("")}
          ${allPl.map((p, idx) => pill(`data-v-pl="${idx}"`, p.visible !== false, `🏛️ ${escapeHtml(pickLang(p.title, lang))}`)).join("")}
        </div>
      `)}

      ${grp("tools", L.gTools, `${toolsOn} / ${toolsTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="tools" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="tools" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid">
          ${pill('data-v-sec="donationCampaigns"', vis.donationCampaigns !== false, escapeHtml(L.campGlobal))}
          ${pill('data-v-sec="donationRecurring"', vis.donationRecurring !== false, escapeHtml(({nb:"🔄 Vis fane for faste månedlige gaver",en:"🔄 Monthly Recurring Donations Tab",ar:"🔄 عرض تبويب التبرع الشهري الثابت",so:"🔄 Tabaruc billeed joogto ah",tr:"🔄 Aylık Düzenli Bağış Sekmesi",ku:"🔄 Beşa Bexşa Mehane",ur:"🔄 ماہانہ مستقل عطیات ٹیب",fa:"🔄 نمایش تب کمک ماهانه ثابت",ps:"🔄 د میاشتنیو مرستو برخه"})[lang] || "🔄 Monthly Recurring Donations Tab"))}
          ${pill('data-v-sec="encyclopediaNorthNorway"', vis.encyclopediaNorthNorway !== false, escapeHtml(({nb:"❄️ Vis seksjon «Muslim i Nord-Norge»",en:"❄️ Muslim in Northern Norway Section",ar:"❄️ عرض قسم المسلم في شمال النرويج",so:"❄️ Qaybta Muslimka Waqooyiga Norway",tr:"❄️ Kuzey Norveç'te Müslüman Bölümü",ku:"❄️ Beşa Misilman li Bakurê Norwêcê",ur:"❄️ شمالی ناروے میں مسلمان سیکشن",fa:"❄️ نمایش بخش مسلمان در شمال ناروی",ps:"❄️ په شمالي ناروې کې د مسلمان برخه"})[lang] || "❄️ Muslim in Northern Norway Section"))}
          ${allCamp.map(c => pill(`data-v-camp="${escapeHtml(c.id)}"`, c.active !== false, `💛 ${escapeHtml(pickLang(c.title, lang))}`)).join("")}
        </div>
        <div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.hgTabsSub)}</div>
        <div class="vis-check-grid">
          ${hgTabDefs.map(([k, lbl]) => pill(`data-v-hgtab="${k}"`, vis.harstadTabs[k] !== false, escapeHtml(lbl))).join("")}
          ${allHalal.map(h => pill(`data-v-hl="${escapeHtml(h.id)}"`, h.visible !== false, `🥩 ${escapeHtml(h.name)}`)).join("")}
        </div>
        <div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">🕌 ${escapeHtml(tMain("ddMosque"))}:</div>
        <div class="vis-check-grid">
          ${pill('data-v-mqtab="current"', vis.mosqueTabs.current !== false, "🕌 " + escapeHtml(({nb:"Dagens moské & Qibla",en:"Current Mosque & Qibla",ar:"الوضع الحالي والقبلة",so:"Masjidka Hadda & Qibla",tr:"Mevcut Cami & Kıble",ku:"Mizgefta Niha & Qible",ur:"موجودہ مسجد اور قبلہ",fa:"وضعیت فعلی و قبله",ps:"اوسنی جومات او قبله"})[lang] || "Current Mosque & Qibla"))}
          ${pill('data-v-mqtab="vision"', vis.mosqueTabs.vision !== false, "🏗️ " + escapeHtml(({nb:"Fremtidsvisjon & plantegninger",en:"Renovation Vision & Plans",ar:"رؤية التطوير والمخططات",so:"Aragtida & Naqshadaha",tr:"Yenileme Vizyonu & Planlar",ku:"Dîtina Paşerojê & Plan",ur:"مرمت کا وژن اور نقشے",fa:"چشم‌انداز و نقشه‌ها",ps:"راتلونکی لید او نقشې"})[lang] || "Renovation Vision & Plans"))}
          ${pill('data-v-mqtab="plan"', vis.mosqueTabs.plan !== false, "📋 " + escapeHtml(({nb:"Gjennomføringsplan & faser",en:"Execution Plan & Phases",ar:"خطة التنفيذ والمراحل",so:"Qorshaha Fulinta & Marxaladaha",tr:"Uygulama Planı & Aşamalar",ku:"Plana Pêkanînê & Qonax",ur:"عملدرآمد کا منصوبہ اور مراحل",fa:"پلان اجرایی و مراحل",ps:"د پلي کولو پلان او مرحلې"})[lang] || "Execution Plan & Phases"))}
        </div>
        <div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.wkStoresSub)}</div>
        <div class="vis-check-grid">
          ${pill('data-v-sec="dealsWeekly"', vis.dealsWeekly !== false, escapeHtml(L.wkDealsGlobal))}
          ${allWkStores.map(w => pill(`data-v-wkstore="${escapeHtml(w.id)}"`, !hiddenWkSet.has(w.id), `${w.icon} ${escapeHtml(w.name)}`)).join("")}
        </div>
                ${allDeals.length ? `<div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.dealsSub)}</div><div class="vis-check-grid">${allDeals.map(d => pill(`data-v-deal="${escapeHtml(d.id)}"`, d.visible !== false && d.active !== false, `🏷️ ${escapeHtml(d.storeName || "")} — ${escapeHtml(pickLang(d.title, lang))}`)).join("")}</div>` : ""}
      `)}

      ${grp("galleryBoard", L.gGalleryBoard, `${gbOn} / ${gbTotal}`, `
        <div class="vis-group-actions">
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="galleryBoard" data-val="1">${escapeHtml(L.btnAll)}</button>
          <button type="button" class="btn btn-outline btn-sm vis-bulk-btn" data-bulk="galleryBoard" data-val="0">${escapeHtml(L.btnNone)}</button>
        </div>
        <div class="vis-check-grid" style="margin-bottom:6px;">
          ${pill('data-v-sec="autoGalleryNews"', vis.autoGalleryNews !== false, escapeHtml(L.autoGalNews))}
        </div>
        ${allPh.length ? `<div style="margin-top:8px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.photosSub)}</div><div class="vis-check-grid">${allPh.map(p => pill(`data-v-ph="${escapeHtml(p.id)}"`, p.visible !== false, `🖼️ ${escapeHtml(pickLang(p.caption, lang))}`)).join("")}</div>` : ""}
        ${allVd.length ? `<div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.videosSub)}</div><div class="vis-check-grid">${allVd.map(v => pill(`data-v-vd="${escapeHtml(v.id)}"`, v.visible !== false, `🎬 ${escapeHtml(pickLang(v.title, lang))}`)).join("")}</div>` : ""}
        ${allBd.length ? `<div style="margin-top:10px;font-size:0.8rem;font-weight:800;color:var(--ink-muted);">${escapeHtml(L.boardSub)}</div><div class="vis-check-grid">${allBd.map(b => pill(`data-v-bd="${escapeHtml(b.id)}"`, b.visible !== false, `👤 ${escapeHtml(pickLang(b.name, lang))}`)).join("")}</div>` : ""}
      `)}
    `;

    // Remember which <details> groups are open across instant live refreshes
    box.querySelectorAll("details[data-vis-grp]").forEach(det => {
      det.addEventListener("toggle", () => {
        const k = det.dataset.visGrp;
        if (det.open) _openDisplayGroups.add(k);
        else _openDisplayGroups.delete(k);
      });
    });

    const commitDisplay = () => {
      saveStore();
      renderAdmDisplay();
    };

    // Reset all visibility back to ON
    document.getElementById("adm-disp-reset-all").addEventListener("click", () => {
      if (!confirm(L.resetConfirm)) return;
      STORE.visibility = buildDefaultVisibility();
      (STORE.news || []).forEach(n => { n.visible = true; });
      (STORE.ticker || []).forEach(t => { t.active = true; });
      (STORE.customWisdom || []).forEach(d => { d.active = true; });
      (STORE.greetings || []).forEach(g => { g.visible = true; });
      ((STORE.communitySection && STORE.communitySection.pillars) || []).forEach(p => { p.visible = true; });
      ((STORE.settings && STORE.settings.donationCampaigns) || []).forEach(c => { c.active = true; });
      ((STORE.settings && STORE.settings.halalPlaces) || []).forEach(h => { h.visible = true; });
      ((STORE.settings && STORE.settings.deals) || []).forEach(d => { d.visible = true; d.active = true; });
      ((STORE.gallery && STORE.gallery.photos) || []).forEach(p => { p.visible = true; });
      ((STORE.gallery && STORE.gallery.videos) || []).forEach(v => { v.visible = true; });
      (STORE.board || []).forEach(b => { b.visible = true; });
      saveStore();
      renderAdminPanel();
    });

    // Bulk group show/hide buttons
    box.querySelectorAll(".vis-bulk-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const grpKey = btn.dataset.bulk;
        const on = btn.dataset.val === "1";
        if (grpKey === "sections") {
          secDefs.forEach(([k]) => { vis[k] = on; });
        } else if (grpKey === "services") {
          svcKeys.forEach(k => { vis.services[k] = on; });
        } else if (grpKey === "prayer") {
          prElDefs.forEach(([k]) => { vis[k] = on; });
          prRowDefs.forEach(([k]) => { vis.prayers[k] = on; });
        } else if (grpKey === "holidays") {
          vis.holidays.norway = on;
          vis.holidays.school = on;
          vis.holidays.islamic = on;
          vis.holidays.hiddenKeys = on ? [] : holCatalog.map(h => h.holKey);
        } else if (grpKey === "news") {
          (STORE.news || []).forEach(n => { n.visible = on; });
        } else if (grpKey === "tickerDhikr") {
          (STORE.ticker || []).forEach(t => { t.active = on; });
          vis.showBuiltinWisdom = on;
          (STORE.customWisdom || []).forEach(d => { d.active = on; });
        } else if (grpKey === "greetingsPillars") {
          (STORE.greetings || []).forEach(g => { g.visible = on; });
          ((STORE.communitySection && STORE.communitySection.pillars) || []).forEach(p => { p.visible = on; });
        } else if (grpKey === "tools") {
          vis.donationCampaigns = on;
          ((STORE.settings && STORE.settings.donationCampaigns) || []).forEach(c => { c.active = on; });
          hgTabDefs.forEach(([k]) => { vis.harstadTabs[k] = on; });
          ((STORE.settings && STORE.settings.halalPlaces) || []).forEach(h => { h.visible = on; });
          ((STORE.settings && STORE.settings.deals) || []).forEach(d => { d.visible = on; d.active = on; });
          vis.dealsWeekly = on;
          vis.hiddenWeeklyStores = on ? [] : allWkStores.map(w => w.id);
        } else if (grpKey === "galleryBoard") {
          ((STORE.gallery && STORE.gallery.photos) || []).forEach(p => { p.visible = on; });
          ((STORE.gallery && STORE.gallery.videos) || []).forEach(v => { v.visible = on; });
          (STORE.board || []).forEach(b => { b.visible = on; });
        }
        commitDisplay();
      });
    });

    // Individual checkboxes
    box.querySelectorAll('input[type="checkbox"]').forEach(chk => {
      chk.addEventListener("change", () => {
        const on = chk.checked;
        if (chk.dataset.vSec) vis[chk.dataset.vSec] = on;
        else if (chk.dataset.vSvc) vis.services[chk.dataset.vSvc] = on;
        else if (chk.dataset.vPr) vis.prayers[chk.dataset.vPr] = on;
        else if (chk.dataset.vHolcat) vis.holidays[chk.dataset.vHolcat] = on;
        else if (chk.dataset.vHolkey) {
          const hk = chk.dataset.vHolkey;
          const set = new Set(Array.isArray(vis.holidays.hiddenKeys) ? vis.holidays.hiddenKeys : []);
          if (on) set.delete(hk);
          else set.add(hk);
          vis.holidays.hiddenKeys = Array.from(set);
        } else if (chk.dataset.vNews) {
          const it = (STORE.news || []).find(n => n.id === chk.dataset.vNews);
          if (it) it.visible = on;
        } else if (chk.dataset.vTk) {
          const it = (STORE.ticker || []).find(t => t.id === chk.dataset.vTk);
          if (it) it.active = on;
        } else if (chk.dataset.vDh) {
          const it = (STORE.customWisdom || []).find(d => d.id === chk.dataset.vDh);
          if (it) it.active = on;
        } else if (chk.dataset.vGr) {
          const it = (STORE.greetings || []).find(g => g.id === chk.dataset.vGr);
          if (it) it.visible = on;
        } else if (chk.dataset.vPl !== undefined) {
          const pl = ((STORE.communitySection && STORE.communitySection.pillars) || [])[Number(chk.dataset.vPl)];
          if (pl) pl.visible = on;
        } else if (chk.dataset.vCamp) {
          const it = ((STORE.settings && STORE.settings.donationCampaigns) || []).find(c => c.id === chk.dataset.vCamp);
          if (it) it.active = on;
        } else if (chk.dataset.vHgtab) {
          vis.harstadTabs[chk.dataset.vHgtab] = on;
        } else if (chk.dataset.vMqtab) {
          vis.mosqueTabs[chk.dataset.vMqtab] = on;
        } else if (chk.dataset.vDeal) {
          const it = ((STORE.settings && STORE.settings.deals) || []).find(d => d.id === chk.dataset.vDeal);
          if (it) { it.visible = on; it.active = on; }
        } else if (chk.dataset.vFuelst) {
          const fid = chk.dataset.vFuelst;
          const set = new Set(Array.isArray(vis.hiddenFuelStations) ? vis.hiddenFuelStations : []);
          if (on) set.delete(fid);
          else set.add(fid);
          vis.hiddenFuelStations = Array.from(set);
        } else if (chk.dataset.vWkstore) {
          const sid = chk.dataset.vWkstore;
          const set = new Set(Array.isArray(vis.hiddenWeeklyStores) ? vis.hiddenWeeklyStores : []);
          if (on) set.delete(sid);
          else set.add(sid);
          vis.hiddenWeeklyStores = Array.from(set);
        } else if (chk.dataset.vHl) {
          const it = ((STORE.settings && STORE.settings.halalPlaces) || []).find(h => h.id === chk.dataset.vHl);
          if (it) it.visible = on;
        } else if (chk.dataset.vPh) {
          const it = ((STORE.gallery && STORE.gallery.photos) || []).find(p => p.id === chk.dataset.vPh);
          if (it) it.visible = on;
        } else if (chk.dataset.vVd) {
          const it = ((STORE.gallery && STORE.gallery.videos) || []).find(v => v.id === chk.dataset.vVd);
          if (it) it.visible = on;
        } else if (chk.dataset.vBd) {
          const it = (STORE.board || []).find(b => b.id === chk.dataset.vBd);
          if (it) it.visible = on;
        }
        commitDisplay();
      });
    });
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
        errPassReq: "Passord må ha minst 8 tegn med både bokstaver og tall.",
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
        errPassReq: "Password must be at least 8 characters with letters and numbers.",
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
        errPassReq: "يجب أن تتكوّن كلمة المرور من 8 خانات على الأقل وتجمع بين حروف وأرقام.",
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
        errPassReq: "پاس ورڈ کم از کم 8 حروف اور اعداد پر مشتمل ہونا چاہیے۔",
        errPermReq: "کم از کم ایک حصہ منتخب کریں۔"
      },
      fa: {
        head: "مدیریت کاربران پنل کنترل و صلاحیت‌ها",
        superNote: "کاربر «admin» مدیر اصلی با تمام اختیارات است و قابل حذف یا محدودسازی نیست.",
        formNew: "➕ افزودن کاربر جدید و تعیین صلاحیت‌ها",
        formEdit: "✏️ ویرایش کاربر و صلاحیت‌ها",
        lblUser: "نام کاربری *",
        phUser: "مثال: quran_admin",
        lblDisplay: "نام / سمت (اختیاری)",
        phDisplay: "مثال: مسئول مکتب قرآن",
        lblPass: "رمز عبور *",
        lblPassEdit: "رمز عبور جدید (برای حفظ رمز فعلی خالی بگذارید)",
        phPass: "حداقل ۸ کاراکتر (حروف و اعداد)",
        lblActive: "حساب فعال است",
        permHead: "بخش‌ها و ابزارهای مجاز برای این کاربر را انتخاب کنید:",
        permTabsSub: "بخش‌های پنل کنترل",
        permToolsSub: "ابزارهای اضافی",
        btnAll: "☑️ انتخاب همه",
        btnNone: "☐ لغو همه",
        btnSaveNew: "➕ افزودن کاربر",
        btnSaveEdit: "💾 ذخیره تغییرات",
        btnCancel: "انصراف / کاربر جدید",
        listHead: "کاربران ثبت‌شده و صلاحیت‌های آنان",
        colUser: "کاربر",
        colPerms: "صلاحیت‌ها",
        colStatus: "وضعیت",
        superBadge: "🛡️ مدیر اصلی — صلاحیت کامل",
        protectedTxt: "حساب اصلی محافظت‌شده",
        errUserReq: "نام کاربری باید حداقل ۳ کاراکتر بدون فاصله باشد.",
        errReserved: "نام کاربری «admin» مخصوص مدیر اصلی است.",
        errDup: "این نام کاربری قبلاً ثبت شده است.",
        errPassReq: "رمز عبور باید حداقل ۸ کاراکتر و شامل حروف و اعداد باشد.",
        errPermReq: "لطفاً حداقل یک بخش را انتخاب کنید."
      },
      ps: {
        head: "د کنټرول پنل کاروونکو او صلاحیتونو مدیریت",
        superNote: "کاروونکی «admin» اصلي مدیر دی چې بشپړ صلاحیت لري او نه شي حذف کېدای.",
        formNew: "➕ نوی کاروونکی اضافه کول او صلاحیتونه ټاکل",
        formEdit: "✏️ کاروونکی او صلاحیتونه سمول",
        lblUser: "کارن نوم *",
        phUser: "بېلګه: quran_admin",
        lblDisplay: "نوم / دنده (اختیاري)",
        phDisplay: "بېلګه: د قرآن مدرسې مسوول",
        lblPass: "پټنوم *",
        lblPassEdit: "نوی پټنوم (د اوسني ساتلو لپاره خالي پرېږدئ)",
        phPass: "لږ تر لږه ۸ توري او عددونه",
        lblActive: "حساب فعال دی",
        permHead: "هغه برخې وټاکئ چې دا کاروونکی ورته لاسرسی ولري:",
        permTabsSub: "د کنټرول پنل برخې",
        permToolsSub: "اضافي وسایل",
        btnAll: "☑️ ټول وټاکئ",
        btnNone: "☐ انتخاب لرې کړئ",
        btnSaveNew: "➕ کاروونکی اضافه کړئ",
        btnSaveEdit: "💾 بدلونونه ثبت کړئ",
        btnCancel: "لغوه / نوی کاروونکی",
        listHead: "ثبت شوي کاروونکي او صلاحیتونه",
        colUser: "کاروونکی",
        colPerms: "صلاحیتونه",
        colStatus: "حالت",
        superBadge: "🛡️ اصلي مدیر — بشپړ صلاحیت",
        protectedTxt: "خوندي اصلي حساب",
        errUserReq: "کارن نوم باید لږ تر لږه ۳ توري او بې له تشې وي.",
        errReserved: "کارن نوم «admin» د اصلي مدیر لپاره ځانګړی دی.",
        errDup: "دا کارن نوم مخکې ثبت شوی دی.",
        errPassReq: "پټنوم باید لږ تر لږه ۸ توري او عددونه ولري.",
        errPermReq: "مهرباني وکړئ لږ تر لږه یوه برخه وټاکئ."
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
        errPassReq: "Furaha sirta ahi waa inuu ahaadaa ugu yaraan 8 xaraf (xarfo iyo lambaro).",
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
        errPassReq: "Şifre harf ve rakam içeren en az 8 karakter olmalıdır.",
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
        errPassReq: "Şîfre divê herî kêm 8 tîp û hejmar be.",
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
      const perms = Array.from(box.querySelectorAll(".adm-usr-perm:checked")).map(c => c.value).filter(k => k !== "adm-users" && k !== "adm-display");

      if (rawUsername.length < 3 || /\s/.test(rawUsername)) { showErr(L.errUserReq); return; }
      if (lowerU === "admin") { showErr(L.errReserved); return; }
      const dup = users.find(u => String(u.username || "").toLowerCase() === lowerU && u.id !== editingAdminUserId);
      if (dup) { showErr(L.errDup); return; }
      const isStrongPw = (pw) => pw.length >= 8 && /[A-Za-z]/.test(pw) && /\d/.test(pw);
      if (!editU && !isStrongPw(password)) { showErr(L.errPassReq); return; }
      if (editU && password && !isStrongPw(password)) { showErr(L.errPassReq); return; }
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
            updatedAt: getHarstadTodayISO()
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
          createdAt: getHarstadTodayISO()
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
      logAdminAction("user_delete", b.dataset.id);
      saveStore();
      renderAdmUsers();
    }));

    // Admin Activity Audit Log (Super-Admin Governance)
    const auditList = Array.isArray(STORE.adminActivityLog) ? STORE.adminActivityLog : [];
    const auditTitle = lang === "ar" ? "📋 سجل نشاط المشرفين (آخر 25 عملية)" : (lang === "en" ? "📋 Admin Activity Audit Log (Last 25 Actions)" : "📋 Aktivitetslogg for administratorer (siste 25)");
    const clearLbl = lang === "ar" ? "مسح السجل" : (lang === "en" ? "Clear Log" : "Tøm logg");
    const emptyLog = lang === "ar" ? "لا توجد عمليات مسجلة بعد." : (lang === "en" ? "No recorded actions yet." : "Ingen registrerte hendelser ennå.");
    const auditWrap = document.createElement("div");
    auditWrap.style.marginTop = "22px";
    auditWrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(auditTitle)}</h4>
        ${auditList.length ? `<button type="button" class="btn btn-outline btn-sm" id="adm-clear-audit-log">${escapeHtml(clearLbl)}</button>` : ""}
      </div>
      ${auditList.length ? `
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr><th>🕒</th><th>👤</th><th>⚡</th><th>📝</th></tr></thead>
            <tbody>${auditList.map(ev => `<tr><td dir="ltr" style="white-space:nowrap;">${escapeHtml(ev.ts)}</td><td><strong>${escapeHtml(ev.user)}</strong></td><td><code>${escapeHtml(ev.action)}</code></td><td style="white-space:normal;">${escapeHtml(ev.detail)}</td></tr>`).join("")}</tbody>
          </table>
        </div>` : `<p style="font-size:0.84rem;color:var(--ink-muted);">${escapeHtml(emptyLog)}</p>`}`;
    box.appendChild(auditWrap);
    const clrLogBtn = document.getElementById("adm-clear-audit-log");
    if (clrLogBtn) clrLogBtn.addEventListener("click", () => {
      STORE.adminActivityLog = [];
      saveStore(true);
      renderAdmUsers();
    });
  }

  // =========================================================================
  // BIND ALL AUTH & ADMIN EVENTS RELIABLY (Delegated + Direct + Keyboard)
  // =========================================================================
  function bindAdminEvents() {
    // Delegated click listener ensures #admin-lock-btn ALWAYS works regardless of load order
    document.addEventListener("click", (e) => {
      touchAdminSessionActivity();
      const fnrToggle = e.target.closest(".btn-toggle-fnr");
      if (fnrToggle) {
        const span = fnrToggle.parentElement && fnrToggle.parentElement.querySelector(".fnr-mask-val");
        if (span) {
          const full = span.getAttribute("data-fnr-full") || "";
          const masked = span.getAttribute("data-fnr-masked") === "1";
          if (masked) {
            span.textContent = full;
            span.setAttribute("data-fnr-masked", "0");
            fnrToggle.textContent = "🙈";
          } else {
            span.textContent = full.length >= 6 ? full.slice(0, 6) + " •••••" : "••••••";
            span.setAttribute("data-fnr-masked", "1");
            fnrToggle.textContent = "👁️";
          }
        }
        return;
      }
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

        const lockSt = getLoginLockState();
        if (lockSt.lockedUntil && Date.now() < lockSt.lockedUntil) {
          const secsLeft = Math.ceil((lockSt.lockedUntil - Date.now()) / 1000);
          const minsLeft = Math.floor(secsLeft / 60);
          const remSec = secsLeft % 60;
          const timeStr = `${minsLeft}:${String(remSec).padStart(2, "0")}`;
          const lockMsg = {
            nb: `🔒 For mange mislykkede forsøk. Prøv igjen om ${timeStr}.`,
            en: `🔒 Too many failed login attempts. Try again in ${timeStr}.`,
            ar: `🔒 محاولات دخول فاشلة متكررة. تم قفل الدخول مؤقتاً، حاول بعد ${timeStr}.`,
            ur: `🔒 بہت سی ناکام کوششیں۔ ${timeStr} بعد دوبارہ کوشش کریں۔`,
            fa: `🔒 تلاش‌های ناموفق زیاد. ورود موقتاً قفل شد؛ پس از ${timeStr} دوباره تلاش کنید.`,
            ps: `🔒 ډېرې ناکامې هڅې. ننوتل لنډمهاله بند شول؛ له ${timeStr} وروسته بیا هڅه وکړئ.`,
            so: `🔒 Isku dayo badan oo khaldan. Isku day mar kale ${timeStr} kadib.`,
            tr: `🔒 Çok fazla başarısız deneme. ${timeStr} sonra tekrar deneyin.`,
            ku: `🔒 Gelek hewildanên têkçûyî. Piştî ${timeStr} dîsa biceribîne.`
          };
          if (err) { err.style.display = "block"; err.textContent = lockMsg[getLang()] || lockMsg.nb; }
          return;
        }

        // 1. Primary Super-Admin "admin" — always has full permissions
        const pHash = hashUserPassword(p);
        if (lowerU === "admin" && (pHash === "f39b0f586a4c137bbed97003a64089735c6ecd0c71a14e907a55bd07094227d1" || pHash === "82448ec041c93d165cd4f01933d3ff9af96863bcf9370537f2d80df55c0e7cfc")) {
          resetFailedLoginAttempts();
          sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
          touchAdminSessionActivity();
          sessionStorage.setItem(ADMIN_USER_SESSION_KEY, JSON.stringify({
            username: "admin",
            displayName: "admin",
            isSuperAdmin: true,
            permissions: [...ALL_DELEGATABLE_KEYS, "adm-display", "adm-users"]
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
                fa: "این حساب به‌طور موقت توسط مدیر اصلی غیرفعال شده است.",
                ps: "دا حساب د اصلي مدیر لخوا په لنډمهاله توګه غیرفعال شوی دی.",
                so: "Akoonkan waxaa si ku-meel-gaar ah u joojiyay maamulaha guud.",
                tr: "Bu hesap ana yönetici tarafından geçici olarak devre dışı bırakıldı.",
                ku: "Ev hesab bi demkî ji aliyê rêveberê sereke ve hatiye sekinandin."
              };
              err.style.display = "block";
              err.textContent = disMap[getLang()] || disMap.nb;
            }
            return;
          }
          const userPerms = Array.isArray(foundUser.permissions) ? foundUser.permissions.filter(k => k !== "adm-users" && k !== "adm-display") : [];
          resetFailedLoginAttempts();
          sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
          touchAdminSessionActivity();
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

        const fInfo = recordFailedLoginAttempt();
        const remTries = Math.max(0, ADMIN_MAX_FAILED_ATTEMPTS - fInfo.fails);
        if (err) {
          err.style.display = "block";
          err.textContent = tAdm("wrongCreds") + (remTries > 0 ? ` (${remTries})` : " 🔒");
        }
      });
    }

    const previewSiteBtn = document.getElementById("btn-admin-preview-site");
    if (previewSiteBtn) {
      previewSiteBtn.addEventListener("click", () => {
        if (hasPermission("adm-news")) captureNewsDraftFromDom();
        closeModalById("modal-admin-panel");
      });
    }

    const closeXBtn = document.getElementById("btn-admin-close-x");
    if (closeXBtn) {
      closeXBtn.addEventListener("click", (ev) => {
        if (hasPermission("adm-news") && hasUnsavedNewsDraft()) {
          const msg = getLang() === "ar"
            ? "لديك مسودة خبر غير محفوظة في المحرر. هل تريد إغلاق لوحة التحكم (ستبقى المسودة محفوظة مؤقتاً أثناء الجلسة)؟"
            : (getLang() === "en" ? "You have an unsaved news draft. Close the admin panel anyway?" : "Du har et ulagret nyhetsutkast. Vil du lukke kontrollpanelet?");
          if (!confirm(msg)) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
          }
        }
      }, true);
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
          settings: sanitizePublicSettings(STORE.settings || {}),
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
        const pubMsg = {
          nb: "site-data.js (GDPR-sikret uten hemmelige nøkler) lastet ned! Last filen opp i js/-mappen på webhotellet.",
          en: "GDPR-safe site-data.js downloaded! Upload it to your js/ folder so all visitors receive the updates.",
          ar: "تم تنزيل ملف site-data.js الآمن (خالي من البيانات الحساسة وكلمات المرور) بنجاح! ارفعه داخل مجلد js/ في الاستضافة.",
          ur: "محفوظ site-data.js ڈاؤن لوڈ ہو گیا! اسے اپنے js/ فولڈر میں اپ لوڈ کریں۔",
          fa: "فایل امن site-data.js (بدون داده‌های حساس) با موفقیت دانلود شد! آن را در پوشه js/ هاست آپلود کنید.",
          ps: "خوندي site-data.js فایل ډاونلوډ شو! هغه په خپل js/ فولډر کې پورته کړئ.",
          so: "Faylka ammaan ee site-data.js waa la soo dejiyay! Ku geli galka js/ ee martigelinta.",
          tr: "Güvenli site-data.js indirildi! Güncellemelerin görünmesi için js/ klasörüne yükleyin.",
          ku: "Pelê ewle yê site-data.js hat daxistin! Li peldanka js/ bar bike."
        };
        alert(pubMsg[getLang()] || pubMsg.nb);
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
  const _fuelCooldownMap = {};
  function updateFuelPrice(stationId, fuelType, rawPrice) {
    const val = Math.round(Number(String(rawPrice || "").replace(",", ".")) * 100) / 100;
    if (!Number.isFinite(val) || val < 12 || val > 45) {
      return { ok: false, reason: "range" };
    }
    const key = `${stationId}:${fuelType}`;
    const now = Date.now();
    if (!isLoggedIn() && _fuelCooldownMap[key] && (now - _fuelCooldownMap[key]) < 30000) {
      return { ok: false, reason: "cooldown" };
    }
    hydrateCommunityToolsDefaults(STORE);
    const st = (STORE.settings.fuelStations || []).find(s => s.id === stationId);
    if (!st) return { ok: false, reason: "not_found" };
    if (fuelType === "petrol95") st.petrol95 = val;
    else st.diesel = val;
    st.updatedAt = new Date().toISOString();
    st.updatedBy = isLoggedIn() ? "Admin" : "Harstad";
    _fuelCooldownMap[key] = now;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STORE)); } catch {}
    if (typeof window.NKS_REFRESH_UI === "function") window.NKS_REFRESH_UI();
    if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.schedulePush === "function") {
      try { window.NKS_FIREBASE.schedulePush(); } catch {}
    }
    return { ok: true, station: st };
  }

  window.NKS_STORE = {
    get: () => STORE,
    save: saveStore,
    applyCloudUpdate,
    updateFuelPrice,
    getPublicPayload: () => ({
      publishedAt: STORE._publishedAt || new Date().toISOString(),
      news: STORE.news || [],
      ticker: STORE.ticker || [],
      customWisdom: STORE.customWisdom || [],
      quranSchool: STORE.quranSchool || {},
      gallery: STORE.gallery || {},
      greetings: STORE.greetings || DEFAULT_GREETINGS,
      board: STORE.board || [],
      settings: sanitizePublicSettings(STORE.settings || {}),
      communitySection: STORE.communitySection || buildDefaultCommunitySection(),
      visibility: STORE.visibility || buildDefaultVisibility(),
      staticPages: STORE.staticPages || {}
    }),
    addRecurringPledge: (pledge) => {
      STORE.recurringPledges = STORE.recurringPledges || [];
      STORE.recurringPledges.unshift({
        id: "pl_" + Date.now(),
        date: getHarstadTodayISO(),
        ...pledge
      });
      saveStore(true);
    },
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
      const wDate = withdrawnDate || getHarstadTodayISO();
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
    LANGS, isRtlCode, getLang, tMain, tAdm, pickLang, escapeHtml, getHarstadTodayISO, safeMediaUrl, sanitizeUrl, sanitizeHtml, sanitizeVideoEmbedUrl, sanitizePublicSettings, sanitizeCsvCell, isSafeHttpsUrl,
    parseNorwegianFnr, isAtLeast18, wasRegisteredBefore15,
    normalizeNorwayPhone, applyLogoWatermark, needsOverlayWatermark, watermarkImgHtml, autoTranslateToAllLangs, translateOneLang, translateBatchOneLang, getLastTranslateReport, resetTranslateReport, formatTranslateWarning,
    ABOUT_CENTER_I18N, looksLikeNorwegianAbout,
    MOSQUE_PAGE_I18N, looksLikeNorwegianMosque,
    DEFAULT_MOSQUE_RENOVATION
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
