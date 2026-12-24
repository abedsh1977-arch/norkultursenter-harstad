/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MODULE: MEMBERSHIP & DONATE PORTAL (v11.61)
   Loaded on-demand ONLY when user opens Membership or Donate modal (0 KB on homepage!)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, getTodayHarstadISO, maskFnrDisplay,
    formatNokNum, safeHref, safeMediaUrl, mergeUiWithCms,
    getBrandLogoUrl, wrapJpegPagesAsA4PdfBlob, canvasToJpegPageObj,
    loadImgForPdfCanvas, triggerScopedDesktopPrint, trackVisitorSubSection, openHarstadGuide, openQuranSchool,
    mdState: ms
  } = B;

    const MEM_PORTAL_I18N = {
      nb: {
        appDate: "Registreringsdato *", nat: "Nasjonalitet *", natPh: "Norsk / Syrisk...",
        confirmRegBtn: "Bekreft og send inn søknad", wDate: "Utmeldingsdato *",
        wReasonPh: "Skriv årsaken til utmelding (obligatorisk)...", confirmWBtn: "Bekreft og send inn utmelding",
        errAll: "❌ Alle felt i skjemaet er obligatoriske før lagring. Vennligst fyll ut alle påkrevde felt.",
        errPhone: "❌ Vennligst oppgi et gyldig telefonnummer (minst 8 siffer).",
        errEmail: "❌ Vennligst oppgi en gyldig e-postadresse.",
        errWAll: "❌ Alle felt inkludert årsak til utmelding er obligatoriske før lagring.",
        regSummary: (d, fnr, cnt) => `📋 Bekreft søknad om medlemskap: Navn: ${d.fn} ${d.ln} | Fødselsnr.: ${fnr} | Dato: ${d.regDate} | Familiemedlemmer: ${cnt}. Klikk «Bekreft og send inn søknad» for å lagre.`,
        wSummary: (d, fnr) => `⚠️ Bekreft utmelding: Navn: ${d.fn} ${d.ln} | Fødselsnr.: ${fnr} | Dato: ${d.wDate} | Årsak: «${d.reason}». Klikk «Bekreft og send inn utmelding» for å lagre.`
      },
      en: {
        appDate: "Application Date *", nat: "Nationality *", natPh: "Norwegian / Syrian...",
        confirmRegBtn: "Confirm & Submit Application", wDate: "Withdrawal Date *",
        wReasonPh: "Please enter your reason for withdrawal (required)...", confirmWBtn: "Confirm & Submit Withdrawal",
        errAll: "❌ All form fields are mandatory before saving. Please fill in every required field.",
        errPhone: "❌ Please enter a valid phone number (at least 8 digits).",
        errEmail: "❌ Please enter a valid email address.",
        errWAll: "❌ All fields including the reason for withdrawal are mandatory before saving.",
        regSummary: (d, fnr, cnt) => `📋 Confirm membership application: Name: ${d.fn} ${d.ln} | National ID: ${fnr} | Date: ${d.regDate} | Family members: ${cnt}. Click «Confirm & Submit Application» to save.`,
        wSummary: (d, fnr) => `⚠️ Confirm withdrawal: Name: ${d.fn} ${d.ln} | National ID: ${fnr} | Date: ${d.wDate} | Reason: «${d.reason}». Click «Confirm & Submit Withdrawal» to save.`
      },
      ar: {
        appDate: "تاريخ تقديم طلب الانتساب *", nat: "الجنسية *", natPh: "مثال: سوري / نرويجي...",
        confirmRegBtn: "تأكيد واعتماد طلب الانتساب", wDate: "تاريخ طلب الانسحاب *",
        wReasonPh: "يرجى كتابة سبب الانسحاب (حقل إجباري)...", confirmWBtn: "تأكيد واعتماد الانسحاب",
        errAll: "❌ جميع حقول النموذج إجبارية التعبئة قبل الحفظ. يرجى تعبئة كافة الحقول المطلوبة.",
        errPhone: "❌ يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).",
        errEmail: "❌ يرجى إدخال بريد إلكتروني صحيح.",
        errWAll: "❌ جميع الحقول بما فيها سبب الانسحاب إجبارية التعبئة قبل الحفظ.",
        regSummary: (d, fnr, cnt) => `📋 مراجعة وتأكيد طلب الانتساب: الاسم: ${d.fn} ${d.ln} | الرقم الوطني: ${fnr} | تاريخ التسجيل: ${d.regDate} | عدد أفراد الأسرة المضافين: ${cnt}. اضغط على زر «تأكيد واعتماد طلب الانتساب» لإتمام الحفظ.`,
        wSummary: (d, fnr) => `⚠️ تأكيد طلب الانسحاب: الاسم: ${d.fn} ${d.ln} | الرقم الوطني: ${fnr} | تاريخ الانسحاب: ${d.wDate} | السبب: «${d.reason}». اضغط على زر «تأكيد واعتماد الانسحاب» لإتمام الحفظ.`
      },
      ur: {
        appDate: "درخواست کی تاریخ *", nat: "قومیت *", natPh: "نارویجن / پاکستانی...",
        confirmRegBtn: "تصدیق کریں اور درخواست جمع کرائیں", wDate: "رکنیت ترک کرنے کی تاریخ *",
        wReasonPh: "براہِ کرم وجہ درج کریں (لازمی)...", confirmWBtn: "تصدیق کریں اور جمع کرائیں",
        errAll: "❌ محفوظ کرنے سے پہلے فارم کے تمام خانے پُر کرنا لازمی ہے۔",
        errPhone: "❌ براہِ کرم درست فون نمبر درج کریں (کم از کم 8 ہندسے)۔",
        errEmail: "❌ براہِ کرم درست ای میل پتہ درج کریں۔",
        errWAll: "❌ وجہ سمیت تمام خانے پُر کرنا لازمی ہے۔",
        regSummary: (d, fnr, cnt) => `📋 درخواست کی تصدیق: نام: ${d.fn} ${d.ln} | شناختی نمبر: ${fnr} | تاریخ: ${d.regDate} | اہلِ خانہ: ${cnt}۔`,
        wSummary: (d, fnr) => `⚠️ دستبرداری کی تصدیق: نام: ${d.fn} ${d.ln} | شناختی نمبر: ${fnr} | تاریخ: ${d.wDate} | وجہ: «${d.reason}»۔`
      },
      fa: {
        appDate: "تاریخ درخواست *", nat: "تابعیت *", natPh: "افغانستانی / نارویژی...",
        confirmRegBtn: "تأیید و ثبت نهایی درخواست", wDate: "تاریخ انصراف *",
        wReasonPh: "لطفاً دلیل انصراف را بنویسید (الزامی)...", confirmWBtn: "تأیید و ثبت انصراف",
        errAll: "❌ تمام خانه‌های فرم پیش از ذخیره الزامی هستند. لطفاً همه را تکمیل کنید.",
        errPhone: "❌ لطفاً شماره تیلفون معتبر وارد کنید (حداقل ۸ رقم).",
        errEmail: "❌ لطفاً ایمیل معتبر وارد کنید.",
        errWAll: "❌ تمام خانه‌ها از جمله علت انصراف الزامی هستند.",
        regSummary: (d, fnr, cnt) => `📋 تأیید درخواست عضویت: نام: ${d.fn} ${d.ln} | شماره ملی: ${fnr} | تاریخ: ${d.regDate} | اعضای خانواده: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ تأیید انصراف: نام: ${d.fn} ${d.ln} | شماره ملی: ${fnr} | تاریخ: ${d.wDate} | دلیل: «${d.reason}».`
      },
      ps: {
        appDate: "د غوښتنلیک نېټه *", nat: "تابعیت *", natPh: "افغان / نارویژي...",
        confirmRegBtn: "تایید او غوښتنلیک ثبتول", wDate: "د وتلو نېټه *",
        wReasonPh: "مهرباني وکړئ د وتلو لامل ولیکئ (اړین دی)...", confirmWBtn: "تایید او وتل ثبتول",
        errAll: "❌ د ثبتولو دمخه د فورم ټولې برخې ډکول اړین دي.",
        errPhone: "❌ مهرباني وکړئ سمه ټیلیفون شمېره ولیکئ (لږ تر لږه ۸ عددونه).",
        errEmail: "❌ مهرباني وکړئ سم برېښنالیک ولیکئ.",
        errWAll: "❌ د لامل په ګډون ټولې برخې ډکول اړین دي.",
        regSummary: (d, fnr, cnt) => `📋 د غړیتوب تایید: نوم: ${d.fn} ${d.ln} | ملي شمېره: ${fnr} | نېټه: ${d.regDate} | د کورنۍ غړي: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ د وتلو تایید: نوم: ${d.fn} ${d.ln} | ملي شمېره: ${fnr} | نېټه: ${d.wDate} | لامل: «${d.reason}».`
      },
      so: {
        appDate: "Taariikhda Codsiga *", nat: "Jinsiyadda *", natPh: "Norwiiji / Soomaali...",
        confirmRegBtn: "Xaqiiji oo dir codsiga", wDate: "Taariikhda Ka-bixidda *",
        wReasonPh: "Fadlan qor sababta ka-bixidda (waajib)...", confirmWBtn: "Xaqiiji oo dir ka-bixidda",
        errAll: "❌ Dhammaan goobaha foomku waa waajib ka hor kaydinta.",
        errPhone: "❌ Fadlan geli lambar telefoon oo sax ah (ugu yaraan 8 lambar).",
        errEmail: "❌ Fadlan geli cinwaan iimayl oo sax ah.",
        errWAll: "❌ Dhammaan goobaha oo ay ku jirto sababtu waa waajib.",
        regSummary: (d, fnr, cnt) => `📋 Xaqiiji codsiga: Magaca: ${d.fn} ${d.ln} | Aqoonsiga: ${fnr} | Taariikhda: ${d.regDate} | Qoyska: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ Xaqiiji ka-bixidda: Magaca: ${d.fn} ${d.ln} | Aqoonsiga: ${fnr} | Taariikhda: ${d.wDate} | Sababta: «${d.reason}».`
      },
      tr: {
        appDate: "Başvuru Tarihi *", nat: "Uyruk *", natPh: "Norveç / Türk...",
        confirmRegBtn: "Onayla ve Başvuruyu Gönder", wDate: "Ayrılma Tarihi *",
        wReasonPh: "Lütfen ayrılma nedeninizi yazın (zorunlu)...", confirmWBtn: "Onayla ve Ayrılmayı Gönder",
        errAll: "❌ Kaydetmeden önce formdaki tüm alanların doldurulması zorunludur.",
        errPhone: "❌ Lütfen geçerli bir telefon numarası girin (en az 8 rakam).",
        errEmail: "❌ Lütfen geçerli bir e-posta adresi girin.",
        errWAll: "❌ Ayrılma nedeni dahil tüm alanların doldurulması zorunludur.",
        regSummary: (d, fnr, cnt) => `📋 Başvuruyu onayla: Ad: ${d.fn} ${d.ln} | Kimlik No: ${fnr} | Tarih: ${d.regDate} | Aile bireyleri: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ Ayrılmayı onayla: Ad: ${d.fn} ${d.ln} | Kimlik No: ${fnr} | Tarih: ${d.wDate} | Neden: «${d.reason}».`
      },
      ku: {
        appDate: "Dîroka Daxwaznameyê *", nat: "Netewe *", natPh: "Norwêcî / Kurdî...",
        confirmRegBtn: "Piştrast bike û bişîne", wDate: "Dîroka Vekişînê *",
        wReasonPh: "Ji kerema xwe sedema vekişînê binivîse (pêwîst)...", confirmWBtn: "Piştrast bike û bişîne",
        errAll: "❌ Hemû qadên formê berî tomarkirinê pêwîst in.",
        errPhone: "❌ Ji kerema xwe hejmara telefonê ya rast binivîse (herî kêm 8 reqem).",
        errEmail: "❌ Ji kerema xwe navnîşana e-nameya rast binivîse.",
        errWAll: "❌ Hemû qad tevî sedema vekişînê pêwîst in.",
        regSummary: (d, fnr, cnt) => `📋 Daxwaznameyê piştrast bike: Nav: ${d.fn} ${d.ln} | Nasname: ${fnr} | Dîrok: ${d.regDate} | Endamên malbatê: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ Vekişînê piştrast bike: Nav: ${d.fn} ${d.ln} | Nasname: ${fnr} | Dîrok: ${d.wDate} | Sedem: «${d.reason}».`
      }
    };

  const MEM_PAPER_I18N = {"nb": {"welcomeTitle": "Hjertelig velkommen som medlem i Nor Kultursenter Harstad!", "welcomeBody": "Tusen takk for at du vurderer å melde deg og din familie inn hos oss. Ditt medlemskap er helt gratis og betyr enormt mye — det støtter direkte barne- og ungdomsaktiviteter, Koranskolen og moskeens daglige og sesongbaserte arbeid i Harstad.", "tabPaper": "📄 Papirskjema (last ned & skriv ut)", "tabOnline": "🔐 Elektronisk medlemskap (BankID)", "frozenTag": "Midlertidig pauset", "frozenHead": "Elektronisk innmelding (BankID) er midlertidig pauset", "goPaperBtn": "📄 Gå til papirskjema (last ned & skriv ut)", "docReg": "📝 Innmeldingsskjema (Registrering)", "docWd": "🚪 Utmeldingsskjema", "langRuleNote": "Du kan lese og gjennomgå hele skjemaet på ditt eget språk nedenfor. PDF-filen og utskriften som lastes ned er alltid på offisielt norsk (bokmål) for arkivering hos senteret og norske myndigheter.", "togglePrevNo": "🇳🇴 Vis norsk originaltekst", "togglePrevMine": "🌐 Vis på mitt språk", "modeBlank": "✍️ Tomt skjema (håndskrift)", "modePrefill": "⌨️ Fyll ut før utskrift (lokalt — 100 % GDPR)", "prefillPrivNote": "🔒 Personvern: Opplysningene du skriver her brukes KUN til å skrive ut din egen PDF-fil på din enhet og sendes aldri til internett eller lagres på server.", "btnClearFields": "🧹 Tøm feltene", "btnDownloadPdf": "⬇️ Last ned offisiell PDF (norsk A4)", "btnPrintA4": "🖨️ Skriv ut skjema (norsk A4)", "btnCustomPdf": "📥 Last ned senterets opplastede PDF", "busyPdf": "⏳ Genererer utskriftsklar norsk A4-PDF...", "donePdf": "✅ Norsk A4-PDF er klar!", "addRowBtn": "➕ Legg til familiemedlem", "submitWhereHead": "📮 Slik leverer du det signerte skjemaet:", "submitWhereBody": "Lever skjemaet i moskeen (Strandgata 19, 9405 Harstad) eller send et tydelig bilde / skannet kopi til medlem@norkultursenter.no.", "fRegTitle": "Innmeldingsskjema / Registreringsskjema", "fRegSub": "Støtt Nor Kultursenter Harstad ved å registrere deg og din familie. Det koster ingenting, og støtter direkte barnas aktiviteter og moskeen.", "fRegNb": "NB: Det er ikke tillatt å være registrert i to trossamfunn eller livssynssamfunn samtidig i Norge. Dersom du ønsker å melde deg inn hos oss, må du først ha levert utmelding fra det andre samfunnet — ellers vil begge medlemskapene bli regnet som ugyldige.", "fCaps": "Vennligst skriv tydelig med STORE BOKSTAVER.", "colNo": "#", "colFn": "Fornavn", "colLn": "Etternavn", "colFnr": "Fødselsnummer (11 siffer)", "lblAddr": "Adresse", "lblPostnr": "Postnr. (4 siffer)", "lblPoststed": "Poststed", "lblKommune": "Kommune", "lblMob": "Mobilnr. (8 siffer)", "lblEmail": "E-post (valgfritt)", "lblDate": "Dato", "chkExcl": "Jeg bekrefter at personene ovenfor ikke er registrert i et annet trossamfunn/livssynssamfunn i Norge, eller at skriftlig utmelding fra det andre samfunnet allerede er levert (ellers blir begge medlemskapene ugyldige).", "chkGdpr": "Jeg samtykker til at Nor Kultursenter Harstad lagrer og behandler opplysningene etter trossamfunnsloven og GDPR.", "age15Note": "Barn fra fylte 15 år melder seg inn selv. For barn under 15 år kreves underskrift fra begge foresatte med foreldreansvar (eller én ved eneforeldreansvar).", "sig1": "Underskrift (medlem / foresatt 1)", "sig2": "Underskrift (foresatt 2 — ved barn under 15 år)", "adminBox": "For administrasjonen — Mottatt dato / Registrert av", "fWdTitle": "Utmeldingsskjema", "fWdSub": "Bruk dette skjemaet dersom du ønsker å melde deg og/eller barn under 15 år ut av Nor Kultursenter Harstad i henhold til trossamfunnsloven.", "fWdKidsHead": "Barn under 15 år som meldes ut sammen med foresatte (valgfritt):", "lblReason": "Årsak / merknad (valgfritt)", "chkWdConf": "Jeg bekrefter herved utmelding fra Nor Kultursenter Harstad, og ber om at medlemskapet avsluttes og bekreftes skriftlig.", "newcomerHead": "🌟 Ny i Harstad eller har du barn i skolealder?", "newcomerBody": "Utforsk gjerne vår praktiske guide for nykommere i Harstad og meld barna på Koranskolen for helgeundervisning.", "btnGuide": "🧭 Harstad-guiden (Ny i Harstad)", "btnQuranSch": "🎓 Koranskolen"}, "en": {"welcomeTitle": "Warm Welcome as a Member of Nor Kultursenter Harstad!", "welcomeBody": "Thank you sincerely for considering registering yourself and your family with us. Membership is completely free and makes a real difference — it directly supports children's & youth activities, the Quran School, and the mosque's services in Harstad.", "tabPaper": "📄 Paper Form (Download & Print)", "tabOnline": "🔐 Electronic Membership (BankID)", "frozenTag": "Temporarily Paused", "frozenHead": "Electronic Membership (BankID) is Temporarily Paused", "goPaperBtn": "📄 Switch to Paper Form (Download & Print)", "docReg": "📝 Registration Form (Innmelding)", "docWd": "🚪 Withdrawal Form (Utmelding)", "langRuleNote": "You can review every field in your own language below. The downloaded PDF and printed A4 sheet are always generated in official Norwegian (Bokmål) for archiving and Norwegian authorities.", "togglePrevNo": "🇳🇴 View Official Norwegian", "togglePrevMine": "🌐 View in My Language", "modeBlank": "✍️ Blank Form (Handwriting)", "modePrefill": "⌨️ Pre-fill Before Printing (Local — 100% GDPR)", "prefillPrivNote": "🔒 Privacy: Details typed here are used ONLY to generate your A4 PDF on your own device and are never sent over the internet or stored on any server.", "btnClearFields": "🧹 Clear Fields", "btnDownloadPdf": "⬇️ Download Official PDF (Norwegian A4)", "btnPrintA4": "🖨️ Print Form (Norwegian A4)", "btnCustomPdf": "📥 Download Center's Uploaded PDF", "busyPdf": "⏳ Generating print-ready Norwegian A4 PDF...", "donePdf": "✅ Official Norwegian A4 PDF is ready!", "addRowBtn": "➕ Add Family Member", "submitWhereHead": "📮 How to submit the signed form:", "submitWhereBody": "Deliver the signed form at the mosque (Strandgata 19, 9405 Harstad) or email a clear scan to medlem@norkultursenter.no.", "fRegTitle": "Membership Registration Form", "fRegSub": "Support Nor Kultursenter Harstad by registering yourself and your family. It costs nothing and directly supports children's activities and the mosque.", "fRegNb": "NB: It is not permitted to be registered in two religious or life-stance communities in Norway at the same time. If you wish to register with us, you must first have submitted a withdrawal form to the other community — otherwise both memberships will be considered invalid.", "fCaps": "Please write clearly in BLOCK LETTERS.", "colNo": "#", "colFn": "First Name", "colLn": "Last Name", "colFnr": "National ID (11 digits)", "lblAddr": "Street Address", "lblPostnr": "Postal Code (4 digits)", "lblPoststed": "City / Poststed", "lblKommune": "Municipality", "lblMob": "Mobile No. (8 digits)", "lblEmail": "Email (optional)", "lblDate": "Date", "chkExcl": "I confirm that the persons listed above are not registered in any other faith/life-stance community in Norway, or that a withdrawal from the other community has already been submitted (otherwise both memberships are void).", "chkGdpr": "I consent to Nor Kultursenter Harstad storing and processing this information under the Faith Communities Act and GDPR.", "age15Note": "Youth aged 15+ sign for themselves. Children under 15 require signatures from both legal guardians (or one if sole custody).", "sig1": "Signature (Member / Guardian 1)", "sig2": "Signature (Guardian 2 — for children under 15)", "adminBox": "For Administration — Date Received / Registered By", "fWdTitle": "Membership Withdrawal Form", "fWdSub": "Use this form to withdraw yourself and/or children under 15 from Nor Kultursenter Harstad in accordance with Norwegian law.", "fWdKidsHead": "Children under 15 withdrawing with parents (optional):", "lblReason": "Reason / Comment (optional)", "chkWdConf": "I hereby confirm withdrawal from Nor Kultursenter Harstad and request written confirmation.", "newcomerHead": "🌟 New in Harstad or have school-age children?", "newcomerBody": "Explore our practical Newcomer Guide to Harstad and check out our weekend Quran School classes for children.", "btnGuide": "🧭 Harstad Newcomer Guide", "btnQuranSch": "🎓 Quran School"}, "ar": {"welcomeTitle": "أهلاً ومرحباً بك عضواً كريماً في مركز نور الثقافي – هارستاد!", "welcomeBody": "نشكر لك ولأسرتك الكريمة مبادرتكم بالانتساب إلى المركز؛ فاشتراككم مجاني تماماً ويمثّل دعماً مباشراً ومباركاً لأنشطة الأطفال والشباب ومدرسة القرآن الكريم، وللأنشطة والخدمات المتنوعة لمسجدنا في هارستاد.", "tabPaper": "📄 العضوية الورقية (تنزيل وطباعة النموذج)", "tabOnline": "🔐 العضوية الإلكترونية (BankID)", "frozenTag": "موقوفة مؤقتاً", "frozenHead": "قسم العضوية الإلكترونية (BankID) موقوف مؤقتاً", "goPaperBtn": "📄 الانتقال إلى العضوية الورقية (تنزيل وطباعة النموذج)", "docReg": "📝 نموذج التسجيل للعضوية (Innmelding)", "docWd": "🚪 نموذج الانسحاب (Utmelding)", "langRuleNote": "يمكنك الاطلاع على كامل بنود النموذج بلغتك العربية أدناه لسهولة الفهم، بينما يُصدَّر ملف PDF والورقة المطبوعة دائماً باللغة النرويجية الرسمية (Bokmål) لاعتمادها وأرشفتها رسمياً.", "togglePrevNo": "🇳🇴 معاينة النص النرويجي الرسمي", "togglePrevMine": "🌐 العرض بلغتي", "modeBlank": "✍️ طباعة نموذج فارغ للتعبئة اليدوية", "modePrefill": "⌨️ تعبئة البيانات قبل الطباعة (محلياً — 100% GDPR)", "prefillPrivNote": "🔒 حماية الخصوصية: البيانات التي تكتبها هنا تُستخدم فقط لطباعة ورقتك بوضوح على جهازك ولا تُرسَل للإنترنت ولا تُحفَظ على أي خادم.", "btnClearFields": "🧹 مسح الحقول", "btnDownloadPdf": "⬇️ تنزيل النموذج PDF بالنرويجية (A4)", "btnPrintA4": "🖨️ طباعة النموذج بالنرويجية (A4)", "btnCustomPdf": "📥 تنزيل ملف PDF المرفوع من الإدارة", "busyPdf": "⏳ جارٍ تجهيز ملف PDF الرسمي بالنرويجية (A4)...", "donePdf": "✅ ملف PDF الرسمي بالنرويجية جاهز!", "addRowBtn": "➕ إضافة فرد من الأسرة", "submitWhereHead": "📮 طريقة تسليم النموذج بعد التوقيع:", "submitWhereBody": "يُسلَّم النموذج الموقّع ورقياً في المسجد (Strandgata 19, 9405 Harstad) أو تُرسل نسخة ممسوحة ضوئياً بوضوح إلى البريد medlem@norkultursenter.no.", "fRegTitle": "نموذج التسجيل للعضوية (Innmeldingsskjema)", "fRegSub": "ادعم مركز نور الثقافي بهارستاد عبر تسجيلك وتسجيل أسرتك. العضوية مجانية تماماً وتدعم مباشرةً أنشطة الأطفال والمسجد.", "fRegNb": "تنبيه قانوني مهم: لا يجوز التسجيل في مجتمعَين دينيَّين أو فكريَّين في النرويج في وقت واحد. إذا كنت ترغب بالتسجيل لدينا، فيجب أن تكون قد قدّمت نموذج انسحاب من المجتمع الآخر أولاً؛ وإلا فإن كلا الاشتراكين يُعتبران لاغيَين في هذه الحالة.", "fCaps": "يرجى الكتابة بوضوح بالأحرف اللاتينية الكبيرة (STORE BOKSTAVER).", "colNo": "#", "colFn": "الاسم الأول", "colLn": "اسم العائلة", "colFnr": "الرقم الوطني النرويجي (11 خانة)", "lblAddr": "العنوان (الشارع ورقم المنزل)", "lblPostnr": "الرمز البريدي (4 أرقام)", "lblPoststed": "المدينة", "lblKommune": "البلدية", "lblMob": "رقم الجوال (8 أرقام)", "lblEmail": "البريد الإلكتروني (اختياري)", "lblDate": "التاريخ", "chkExcl": "أُقرّ بأن الأشخاص المذكورين أعلاه غير مسجّلين في أي مجتمع ديني أو فكري آخر في النرويج، أو أنهم قد قدّموا نموذج انسحاب رسمي من المجتمع الآخر أولاً (وإلا يُعتبر كلا الاشتراكين لاغيَين).", "chkGdpr": "أوافق على حفظ ومعالجة بياناتي لدى مركز نور الثقافي وفق قانون الجماعات الدينية ولائحة حماية البيانات (GDPR).", "age15Note": "من بلغ 15 عاماً فأكثر يوقّع لنفسه. أما الأطفال دون 15 عاماً فيلزم توقيع كلا الوالدين أصحاب الولاية (أو أحدهما في حال الولاية المنفردة).", "sig1": "التوقيع (العضو / ولي الأمر 1)", "sig2": "التوقيع (ولي الأمر 2 — للأطفال دون 15 عاماً)", "adminBox": "خاص بإدارة المركز — تاريخ الاستلام / المسجّل", "fWdTitle": "نموذج الانسحاب من العضوية (Utmeldingsskjema)", "fWdSub": "استخدم هذا النموذج في حال رغبتك بالانسحاب و/أو سحب عضوية أطفالك دون 15 عاماً من مركز نور الثقافي – هارستاد وفق القانون النرويجي.", "fWdKidsHead": "الأطفال دون 15 عاماً المنسحبون مع الوالدين (اختياري):", "lblReason": "السبب / ملاحظة (اختياري)", "chkWdConf": "أؤكّد بموجب هذا رغبتي بالانسحاب من عضوية مركز نور الثقافي – هارستاد، وأطلب إنهاء العضوية وتأكيد ذلك.", "newcomerHead": "🌟 هل أنت قادم جديد إلى هارستاد أو لديك أطفال؟", "newcomerBody": "ندعوك للاطلاع على «دليل القادم الجديد في هارستاد» للخدمات والمدارس، والتعرّف على برامج «مدرسة القرآن الكريم» للأطفال.", "btnGuide": "🧭 دليل القادم الجديد في هارستاد", "btnQuranSch": "🎓 مدرسة القرآن الكريم"}, "so": {"welcomeTitle": "Ku soo dhowow Xubinnimada Nor Kultursenter Harstad!", "welcomeBody": "Waad ku mahadsan tahay go'aankaaga aad adiga iyo qoyskaagu kaga mid noqonaysaan xarunta. Xubinnimadu waa bilaash, waxayna si toos ah u taageertaa hawlaha carruurta, Dugsiga Quraanka iyo adeegyada masaajidka Harstad.", "tabPaper": "📄 Foomka Warqadda (Soo deji & Daabac)", "tabOnline": "🔐 Xubinnimada Elektaroonigga (BankID)", "frozenTag": "Si ku-meel-gaar ah u joogsatay", "frozenHead": "Xubinnimada Elektaroonigga (BankID) si ku-meel-gaar ah ayaa loo joojiyay", "goPaperBtn": "📄 U gudub Foomka Warqadda (Soo deji & Daabac)", "docReg": "📝 Foomka Is-diiwaangelinta", "docWd": "🚪 Foomka Ka-bixidda", "langRuleNote": "Halkan waxaad foomka ugu akhrisan kartaa afkaaga hooyo, balse PDF-ka la soo dejinayo iyo daabacaaddu mar walba waa af-Noorwiiji rasmi ah (Bokmål).", "togglePrevNo": "🇳🇴 Eeg Noorwiijiga Rasmiga ah", "togglePrevMine": "🌐 Ku eeg afkayga", "modeBlank": "✍️ Foom madhan (gacanta ku qor)", "modePrefill": "⌨️ Buuxi ka hor daabacaadda (100% GDPR)", "prefillPrivNote": "🔒 Xogta aad halkan ku qorto waxaa loo isticmaalaa daabacaaddaada oo keliya, lama diro mana la kaydiyo.", "btnClearFields": "🧹 Nadiifi meelaha", "btnDownloadPdf": "⬇️ Soo deji PDF Rasmi ah (Noorwiiji A4)", "btnPrintA4": "🖨️ Daabac Foomka (Noorwiiji A4)", "btnCustomPdf": "📥 Soo deji PDF-ka Xarunta", "busyPdf": "⏳ Diyaarinaya PDF-ka Noorwiijiga ah (A4)...", "donePdf": "✅ PDF-ka A4 waa diyaar!", "addRowBtn": "➕ Ku dar xubin qoys", "submitWhereHead": "📮 Sida loo gudbiyo foomka saxiixan:", "submitWhereBody": "Ku wareeji masaajidka (Strandgata 19, 9405 Harstad) ama u dir nuqul iskaan ah medlem@norkultursenter.no.", "fRegTitle": "Foomka Is-diiwaangelinta Xubinnimada", "fRegSub": "Taageer Nor Kultursenter Harstad adigoo is-diiwaangelinaya adiga iyo qoyskaaga. Waa bilaash, waxayna caawisaa carruurta iyo masaajidka.", "fRegNb": "FG Muhiim ah: Lama oggola inaad isku mar ka diiwaangashanaato laba urur diimeed ama fikradeed gudaha Norway. Haddii aad rabto inaad naga mid noqoto, waa inaad marka hore foomka ka-bixidda u gudbisay ururka kale — haddii kale labada xubinnimoba waxay noqonayaan kuwo waxba kama jiraan ah.", "fCaps": "Fadlan si cad ugu qor XARFO WAAWEYN.", "colNo": "#", "colFn": "Magaca Koowaad", "colLn": "Magaca Aabbaha/Qoyska", "colFnr": "Lambarka Aqoonsiga (11 lambar)", "lblAddr": "Cinwaanka", "lblPostnr": "Koodhka Boostada (4)", "lblPoststed": "Magaalada", "lblKommune": "Degmada", "lblMob": "Telefoonka (8)", "lblEmail": "Iimayl (ikhtiyaari)", "lblDate": "Taariikhda", "chkExcl": "Waxaan xaqiijinayaa inaan dadkan kor ku xusan laga diiwaangelin urur diimeed kale, ama in foomka ka-bixidda mar hore loo gudbiyay ururka kale (haddii kale labada xubinnimoba waa burayaan).", "chkGdpr": "Waxaan ogolahay in Nor Kultursenter Harstad kaydiso xogtan iyadoo raacaysa sharciga iyo GDPR.", "age15Note": "Carruurta 15 jir iyo ka weyn iyagaa is-saxiixa; kuwa ka yar 15 jir waxaa saxiixa labada waalid.", "sig1": "Saxiixa (Xubin / Waalid 1)", "sig2": "Saxiixa (Waalid 2 — carruurta ka yar 15)", "adminBox": "Maamulka — Taariikhda la helay / Qofka diiwaangeliyay", "fWdTitle": "Foomka Ka-bixidda Xubinnimada", "fWdSub": "U isticmaal foomkan haddii aad rabto inaad adiga iyo/ama carruurta ka yar 15 jir ka baxdaan xubinnimada Nor Kultursenter Harstad.", "fWdKidsHead": "Carruurta ka yar 15 jir ee la baxaya (ikhtiyaari):", "lblReason": "Sababta / Faallo (ikhtiyaari)", "chkWdConf": "Waxaan halkaan ku xaqiijinayaa ka-bixidda xubinnimada Nor Kultursenter Harstad.", "newcomerHead": "🌟 Ma ku cusub tahay Harstad mise carruur ayaad leedahay?", "newcomerBody": "Eeg hagaha dadka ku cusub Harstad iyo barnaamijyada Dugsiga Quraanka ee carruurta.", "btnGuide": "🧭 Hagaha Harstad (Cusub)", "btnQuranSch": "🎓 Dugsiga Quraanka"}, "tr": {"welcomeTitle": "Nor Kultursenter Harstad Üyeliğine Hoş Geldiniz!", "welcomeBody": "Kendinizi ve ailenizi merkezimize kaydettirdiğiniz için gönülden teşekkür ederiz. Üyeliğiniz tamamen ücretsizdir; Harstad'daki çocuk ve gençlik faaliyetlerini, Kur'an Okulumuzu ve camimizin çalışmalarını doğrudan destekler.", "tabPaper": "📄 Basılı Form (İndir & Yazdır)", "tabOnline": "🔐 Elektronik Üyelik (BankID)", "frozenTag": "Geçici olarak durduruldu", "frozenHead": "Elektronik Üyelik (BankID) Geçici Olarak Durduruldu", "goPaperBtn": "📄 Basılı Forma Geç (İndir & Yazdır)", "docReg": "📝 Üyelik Kayıt Formu (Innmelding)", "docWd": "🚪 Üyelikten Ayrılma Formu (Utmelding)", "langRuleNote": "Aşağıda tüm alanları kendi dilinizde inceleyebilirsiniz. İndirilen PDF ve A4 çıktısı resmî arşivleme için daima Norveççe (Bokmål) olarak oluşturulur.", "togglePrevNo": "🇳🇴 Resmî Norveççe Önizleme", "togglePrevMine": "🌐 Kendi Dilimde Göster", "modeBlank": "✍️ Boş Form (El Yazısı)", "modePrefill": "⌨️ Yazdırmadan Önce Doldur (Yerel — %100 GDPR)", "prefillPrivNote": "🔒 Gizlilik: Buraya yazdığınız bilgiler yalnızca kendi cihazınızda PDF oluşturmak için kullanılır; asla sunucuya gönderilmez veya kaydedilmez.", "btnClearFields": "🧹 Alanları Temizle", "btnDownloadPdf": "⬇️ Resmî PDF İndir (Norveççe A4)", "btnPrintA4": "🖨️ Formu Yazdır (Norveççe A4)", "btnCustomPdf": "📥 Merkezin Yüklediği PDF'yi İndir", "busyPdf": "⏳ Resmî Norveççe A4 PDF hazırlanıyor...", "donePdf": "✅ Resmî Norveççe A4 PDF hazır!", "addRowBtn": "➕ Aile Üyesi Ekle", "submitWhereHead": "📮 İmzalı formun teslimi:", "submitWhereBody": "İmzalı formu camiye teslim edebilir (Strandgata 19, 9405 Harstad) veya taranmış kopyasını medlem@norkultursenter.no adresine gönderebilirsiniz.", "fRegTitle": "Üyelik Kayıt Formu (Innmeldingsskjema)", "fRegSub": "Kendinizi ve ailenizi kaydederek Nor Kultursenter Harstad'a destek olun. Tamamen ücretsizdir; çocuk faaliyetlerini ve camimizi destekler.", "fRegNb": "Önemli Yasal Uyarı: Norveç'te aynı anda iki dinî veya inanç topluluğuna kayıtlı olmak yasaktır. Merkezimize üye olmak istiyorsanız öncelikle diğer topluluktan ayrılma (utmelding) formunu vermiş olmanız gerekir; aksi takdirde her iki üyelik de geçersiz sayılır.", "fCaps": "Lütfen BÜYÜK HARFLERLE okunaklı yazınız.", "colNo": "#", "colFn": "Ad", "colLn": "Soyad", "colFnr": "Kimlik No / Personnummer (11 hane)", "lblAddr": "Adres", "lblPostnr": "Posta Kodu (4)", "lblPoststed": "Şehir", "lblKommune": "Belediye", "lblMob": "Cep Tel (8)", "lblEmail": "E-posta (isteğe bağlı)", "lblDate": "Tarih", "chkExcl": "Yukarıdaki kişilerin Norveç'te başka bir dinî/inanç topluluğuna kayıtlı olmadığını veya diğer topluluktan ayrılma başvurusunun önceden yapıldığını beyan ederim (aksi halde her iki üyelik de geçersizdir).", "chkGdpr": "Bilgilerin Trossamfunnsloven ve GDPR kapsamında Nor Kultursenter Harstad tarafından işlenmesini onaylıyorum.", "age15Note": "15 yaş ve üzeri bireyler kendileri imzalar. 15 yaş altı çocuklar için velayet sahibi her iki ebeveynin imzası gerekir.", "sig1": "İmza (Üye / Veli 1)", "sig2": "İmza (Veli 2 — 15 yaş altı çocuklar için)", "adminBox": "Yönetim İçin — Teslim Tarihi / Kaydeden", "fWdTitle": "Üyelikten Ayrılma Formu (Utmeldingsskjema)", "fWdSub": "Nor Kultursenter Harstad üyeliğinden kendiniz ve/veya 15 yaş altı çocuklarınız için ayrılmak üzere bu formu kullanabilirsiniz.", "fWdKidsHead": "Birlikte ayrılan 15 yaş altı çocuklar (isteğe bağlı):", "lblReason": "Neden / Not (isteğe bağlı)", "chkWdConf": "Nor Kultursenter Harstad üyeliğinden ayrıldığımı beyan eder, yazılı onay talep ederim.", "newcomerHead": "🌟 Harstad'da yeni misiniz veya çocuklarınız mı var?", "newcomerBody": "Harstad Yeni Gelenler Rehberimizi inceleyebilir ve çocuklarınız için Kur'an Okulu programlarımıza göz atabilirsiniz.", "btnGuide": "🧭 Harstad Rehberi (Yeni Gelenler)", "btnQuranSch": "🎓 Kur'an Okulu"}, "ku": {"welcomeTitle": "Bi xêr hatî bo Endamtiya Nor Kultursenter Harstad!", "welcomeBody": "Spas ji dil ji bo tomarkirina te û malbata te li navenda me. Endamtî bi tevahî bêpere ye û rasterast piştgiriya çalakiyên zarokan, Dibistana Quranê û xizmetên mizgeftê li Harstadê dike.", "tabPaper": "📄 Forma Kaxezî (Daxe & Çap bike)", "tabOnline": "🔐 Endamtiya Elektronîk (BankID)", "frozenTag": "Bi demkî rawestiyaye", "frozenHead": "Endamtiya Elektronîk (BankID) bi demkî hatiye rawestandin", "goPaperBtn": "📄 Biçe Forma Kaxezî (Daxe & Çap bike)", "docReg": "📝 Forma Tomarkirinê (Innmelding)", "docWd": "🚪 Forma Derketinê (Utmelding)", "langRuleNote": "Hûn dikarin hemû beşan li jêr bi zimanê xwe bixwînin, lê belê PDF-ya ku tê daxistin her dem bi Norwêcî ya fermî (Bokmål) ye.", "togglePrevNo": "🇳🇴 Pêşdîtina Norwêcî ya Fermî", "togglePrevMine": "🌐 Bi zimanê min nîşan bide", "modeBlank": "✍️ Forma Vala (bi dest)", "modePrefill": "⌨️ Berî çapkirinê dagire (100% GDPR)", "prefillPrivNote": "🔒 Nepenîtî: Agahiyên vir tenê li ser cîhaza te PDF çêdikin û qet nayên şandin ser înternetê.", "btnClearFields": "🧹 Qadan paqij bike", "btnDownloadPdf": "⬇️ PDF-ya Fermî Daxe (Norwêcî A4)", "btnPrintA4": "🖨️ Formê Çap bike (Norwêcî A4)", "btnCustomPdf": "📥 PDF-ya Navendê Daxe", "busyPdf": "⏳ PDF-ya A4 ya Norwêcî tê amadekirin...", "donePdf": "✅ PDF-ya A4 amade ye!", "addRowBtn": "➕ Endamê malbatê zêde bike", "submitWhereHead": "📮 Rêya radestkirina forma îmzekirî:", "submitWhereBody": "Li mizgeftê radest bike (Strandgata 19, 9405 Harstad) an skanek zelal bişîne medlem@norkultursenter.no.", "fRegTitle": "Forma Tomarkirina Endamtiyê", "fRegSub": "Bi tomarkirina xwe û malbata xwe piştgiriya Nor Kultursenter Harstad bike. Bêpere ye û alîkariya zarokan û mizgeftê dike.", "fRegNb": "Têbîniya Qanûnî ya Girîng: Li Norwêcê di heman demê de tomarkirina li du civakên olî an fikrî qedexe ye. Heke hûn bixwazin li cem me tomar bibin, divê we pêşî forma derketinê ji civaka din re şandibe — wekî din her du endamtî jî bêqîmet (betal) tên hesibandin.", "fCaps": "Ji kerema xwe bi TÎPÊN MEZIN zelal binivîsin.", "colNo": "#", "colFn": "Nav", "colLn": "Paşnav", "colFnr": "Jimareya Nasnameyê (11 reqem)", "lblAddr": "Navnîşan", "lblPostnr": "Koda Postê (4)", "lblPoststed": "Bajar", "lblKommune": "Şaredarî", "lblMob": "Mobîl (8)", "lblEmail": "E-peyam (bijarte)", "lblDate": "Dîrok", "chkExcl": "Ez piştrast dikim ku kesên li jor li tu civakeke olî ya din nehatine tomarkirin, an jî forma derketinê ji civaka din re berê hatiye şandin (wekî din her du endamtî jî betal dibin).", "chkGdpr": "Ez razî me ku Nor Kultursenter Harstad van agahiyan li gorî qanûn û GDPR tomar bike.", "age15Note": "Zarokên 15 salî û jortir bixwe îmze dikin. Ji bo zarokên bin 15 salî îmzeya her du dêûbavan pêwîst e.", "sig1": "Îmze (Endam / Dêûbav 1)", "sig2": "Îmze (Dêûbav 2 — bin 15 salî)", "adminBox": "Ji bo Rêveberiyê — Dîrok / Tomarker", "fWdTitle": "Forma Derketina ji Endamtiyê", "fWdSub": "Vê formê bikar bînin heke hûn dixwazin xwe û/an zarokên bin 15 salî ji Nor Kultursenter Harstad derxin.", "fWdKidsHead": "Zarokên bin 15 salî yên ku derdikevin (bijarte):", "lblReason": "Sedem / Têbînî (bijarte)", "chkWdConf": "Ez derketina ji endamtiya Nor Kultursenter Harstad piştrast dikim.", "newcomerHead": "🌟 Tu li Harstadê nû yî an zarokên te hene?", "newcomerBody": "Rêbera me ya ji bo kesên nû li Harstadê bibîne û bernameyên Dibistana Quranê ji bo zarokan nas bike.", "btnGuide": "🧭 Rêbera Harstadê (Nû)", "btnQuranSch": "🎓 Dibistana Quranê"}, "ur": {"welcomeTitle": "نور کلچرل سینٹر ہارسٹاڈ کی رکنیت میں خوش آمدید!", "welcomeBody": "آپ اور آپ کے خاندان کی جانب سے مرکز میں شمولیت کے عزم پر ہم تہہ دل سے شکر گزار ہیں۔ رکنیت بالکل مفت ہے اور اس سے ہارسٹاڈ میں بچوں و نوجوانوں کی سرگرمیوں، قرآن اسکول اور مسجد کے خدمات کی براہِ راست سرپرستی ہوتی ہے۔", "tabPaper": "📄 کاغذی فارم (ڈاؤن لوڈ اور پرنٹ)", "tabOnline": "🔐 الیکٹرانک رکنیت (BankID)", "frozenTag": "عارضی طور پر معطل", "frozenHead": "الیکٹرانک رکنیت (BankID) عارضی طور پر معطل ہے", "goPaperBtn": "📄 کاغذی فارم پر جائیں (ڈاؤن لوڈ اور پرنٹ)", "docReg": "📝 رکنیت کا اندراج فارم (Innmelding)", "docWd": "🚪 رکنیت سے دستبرداری فارم (Utmelding)", "langRuleNote": "آپ سہولت کے لیے پورا فارم نیچے اپنی زبان میں دیکھ سکتے ہیں، جبکہ ڈاؤن لوڈ ہونے والی PDF اور پرنٹ ہمیشہ سرکاری نارویجین (Bokmål) زبان میں ہوگی۔", "togglePrevNo": "🇳🇴 سرکاری نارویجین دیکھیں", "togglePrevMine": "🌐 میری زبان میں دیکھیں", "modeBlank": "✍️ خالی فارم (ہاتھ سے لکھنے کے لیے)", "modePrefill": "⌨️ پرنٹ سے پہلے پُر کریں (مقامی — 100% GDPR)", "prefillPrivNote": "🔒 رازداری: یہاں لکھی گئی معلومات صرف آپ کے آلے پر PDF بنانے کے لیے استعمال ہوتی ہیں اور کبھی انٹرنیٹ پر نہیں بھیجی جاتیں۔", "btnClearFields": "🧹 خانے صاف کریں", "btnDownloadPdf": "⬇️ سرکاری PDF ڈاؤن لوڈ کریں (نارویجین A4)", "btnPrintA4": "🖨️ فارم پرنٹ کریں (نارویجین A4)", "btnCustomPdf": "📥 سینٹر کی اپ لوڈ کردہ PDF ڈاؤن لوڈ کریں", "busyPdf": "⏳ سرکاری نارویجین A4 PDF تیار ہو رہی ہے...", "donePdf": "✅ نارویجین A4 PDF تیار ہے!", "addRowBtn": "➕ خاندان کا فرد شامل کریں", "submitWhereHead": "📮 دستخط شدہ فارم جمع کرانے کا طریقہ:", "submitWhereBody": "دستخط شدہ فارم مسجد (Strandgata 19, 9405 Harstad) میں جمع کرائیں یا صاف اسکین کاپی medlem@norkultursenter.no پر ای میل کریں۔", "fRegTitle": "رکنیت کا اندراج فارم (Innmeldingsskjema)", "fRegSub": "اپنے اور اپنے خاندان کے اندراج سے نور کلچرل سینٹر ہارسٹاڈ کی حمایت کریں۔ یہ بالکل مفت ہے اور بچوں و مسجد کی سرگرمیوں میں مددگار ہے۔", "fRegNb": "اہم قانونی وضاحت: ناروے میں ایک ہی وقت میں دو مذہبی یا فکری جماعتوں میں رجسٹرڈ ہونا جائز نہیں ہے۔ اگر آپ ہمارے ساتھ رجسٹریشن کروانا چاہتے ہیں تو ضروری ہے کہ آپ نے دوسری جماعت سے دستبرداری (انسحاب) کا فارم پہلے جمع کروا دیا ہو، ورنہ اس صورت میں دونوں رکنیتیں کالعدم (منسوخ) تصور کی جائیں گی۔", "fCaps": "براہ کرم واضح بڑے لاطینی حروف (STORE BOKSTAVER) میں لکھیں۔", "colNo": "#", "colFn": "پہلا نام", "colLn": "خاندانی نام", "colFnr": "قومی شناختی نمبر (11 ہندسے)", "lblAddr": "پتہ", "lblPostnr": "پوسٹل کوڈ (4)", "lblPoststed": "شہر", "lblKommune": "میونسپلٹی", "lblMob": "موبائل نمبر (8)", "lblEmail": "ای میل (اختیاری)", "lblDate": "تاریخ", "chkExcl": "میں تصدیق کرتا/کرتی ہوں کہ درج بالا افراد ناروے میں کسی اور مذہبی جماعت میں رجسٹرڈ نہیں ہیں، یا دوسری جماعت سے دستبرداری کا فارم پہلے جمع کروا دیا گیا ہے (ورنہ دونوں رکنیتیں کالعدم ہو جائیں گی)۔", "chkGdpr": "میں قانون اور GDPR کے مطابق نور کلچرل سینٹر ہارسٹاڈ کو اس ڈیٹا کو محفوظ کرنے کی اجازت دیتا/دیتی ہوں۔", "age15Note": "15 سال یا اس سے زیادہ عمر کے افراد خود دستخط کرتے ہیں۔ 15 سال سے کم عمر بچوں کے لیے دونوں والدین/سرپرستوں کے دستخط ضروری ہیں۔", "sig1": "دستخط (رکن / سرپرست 1)", "sig2": "دستخط (سرپرست 2 — 15 سال سے کم عمر بچوں کے لیے)", "adminBox": "انتظامیہ کے لیے — تاریخ وصولی / اندراج کنندہ", "fWdTitle": "رکنیت سے دستبرداری کا فارم (Utmeldingsskjema)", "fWdSub": "اگر آپ خود اور/یا 15 سال سے کم عمر بچوں کی رکنیت ختم کرنا چاہتے ہیں تو یہ فارم استعمال کریں۔", "fWdKidsHead": "15 سال سے کم عمر بچے جو ساتھ دستبردار ہو رہے ہیں (اختیاری):", "lblReason": "وجہ / تبصرہ (اختیاری)", "chkWdConf": "میں نور کلچرل سینٹر ہارسٹاڈ کی رکنیت سے دستبرداری کی تصدیق کرتا/کرتی ہوں۔", "newcomerHead": "🌟 کیا آپ ہارسٹاڈ میں نئے ہیں یا آپ کے بچے ہیں؟", "newcomerBody": "ہارسٹاڈ میں نئے آنے والوں کے لیے ہماری گائیڈ دیکھیں اور بچوں کے لیے قرآن اسکول کی کلاسز کے بارے میں جانیں۔", "btnGuide": "🧭 ہارسٹاڈ گائیڈ (نئے آنے والے)", "btnQuranSch": "🎓 قرآن اسکول"}, "fa": {"welcomeTitle": "به عضویت در مرکز فرهنگی نور هارستاد صمیمانه خوش آمدید!", "welcomeBody": "از شما و خانواده محترمتان برای پیوستن به مرکز سپاسگزاریم. عضویت کاملاً رایگان است و مستقیماً از برنامه‌های کودکان و نوجوانان، مکتب قرآن و فعالیت‌های مسجد ما در هارستاد حمایت می‌کند.", "tabPaper": "📄 فرم کاغذی (دانلود و چاپ)", "tabOnline": "🔐 عضویت الکترونیک (BankID)", "frozenTag": "موقتاً غیرفعال", "frozenHead": "بخش عضویت الکترونیک (BankID) موقتاً غیرفعال است", "goPaperBtn": "📄 رفتن به بخش فرم کاغذی (دانلود و چاپ)", "docReg": "📝 فرم ثبت‌نام عضویت (Innmelding)", "docWd": "🚪 فرم انصراف از عضویت (Utmelding)", "langRuleNote": "شما می‌توانید تمام بخش‌های فرم را به زبان خودتان در زیر مشاهده کنید، اما فایل PDF و نسخه چاپی همیشه به زبان رسمی نروژی (Bokmål) تولید می‌شود.", "togglePrevNo": "🇳🇴 مشاهده متن رسمی نروژی", "togglePrevMine": "🌐 نمایش به زبان من", "modeBlank": "✍️ فرم خالی (برای نوشتن با دست)", "modePrefill": "⌨️ تکمیل پیش از چاپ (محلی — ۱۰۰٪ GDPR)", "prefillPrivNote": "🔒 حریم خصوصی: اطلاعات واردشده فقط روی دستگاه خودتان برای تولید PDF استفاده می‌شود و هرگز به اینترنت ارسال یا ذخیره نمی‌شود.", "btnClearFields": "🧹 پاک کردن فیلدها", "btnDownloadPdf": "⬇️ دانلود PDF رسمی به نروژی (A4)", "btnPrintA4": "🖨️ چاپ فرم به نروژی (A4)", "btnCustomPdf": "📥 دانلود فایل PDF بارگذاری‌شده مرکز", "busyPdf": "⏳ در حال تولید فایل PDF رسمی نروژی (A4)...", "donePdf": "✅ فایل PDF رسمی نروژی آماده است!", "addRowBtn": "➕ افزودن عضو خانواده", "submitWhereHead": "📮 نحوه تحویل فرم امضاشده:", "submitWhereBody": "فرم امضاشده را در مسجد تحویل دهید (Strandgata 19, 9405 Harstad) یا نسخه اسکن‌شده واضح را به medlem@norkultursenter.no ارسال کنید.", "fRegTitle": "فرم ثبت‌نام عضویت (Innmeldingsskjema)", "fRegSub": "با ثبت‌نام خود و خانواده‌تان از مرکز فرهنگی نور هارستاد حمایت کنید. عضویت رایگان است و از فعالیت‌های کودکان و مسجد پشتیبانی می‌کند.", "fRegNb": "تذکر قانونی مهم: عضویت هم‌زمان در دو جامعه دینی یا فکری در نروژ مجاز نیست. اگر مایل به ثبت‌نام در مرکز ما هستید، باید پیش‌تر فرم انصراف از جامعه دیگر را ارائه کرده باشید؛ در غیر این صورت هر دو عضویت باطل و لغو محسوب می‌شوند.", "fCaps": "لطفاً خوانا و با حروف بزرگ لاتین (STORE BOKSTAVER) بنویسید.", "colNo": "#", "colFn": "نام", "colLn": "نام خانوادگی", "colFnr": "شماره ملی نروژی (۱۱ رقم)", "lblAddr": "نشانی", "lblPostnr": "کد پستی (۴ رقم)", "lblPoststed": "شهر", "lblKommune": "شهرداری", "lblMob": "شماره موبایل (۸ رقم)", "lblEmail": "ایمیل (اختیاری)", "lblDate": "تاریخ", "chkExcl": "تأیید می‌کنم افراد فوق در هیچ جامعه دینی دیگری در نروژ عضو نیستند یا فرم انصراف از جامعه دیگر را پیش‌تر تسلیم کرده‌اند (در غیر این صورت هر دو عضویت باطل است).", "chkGdpr": "موافقم مرکز فرهنگی نور هارستاد این اطلاعات را مطابق قانون جوامع دینی و GDPR ذخیره کند.", "age15Note": "افراد ۱۵ سال به بالا خود امضا می‌کنند. برای کودکان زیر ۱۵ سال امضای هر دو والد/سرپرست الزامی است.", "sig1": "امضا (عضو / ولی ۱)", "sig2": "امضا (ولی ۲ — برای کودکان زیر ۱۵ سال)", "adminBox": "ویژه مدیریت — تاریخ دریافت / ثبت‌کننده", "fWdTitle": "فرم انصراف از عضویت (Utmeldingsskjema)", "fWdSub": "برای انصراف خود و/یا کودکان زیر ۱۵ سال از عضویت مرکز فرهنگی نور هارستاد از این فرم استفاده کنید.", "fWdKidsHead": "کودکان زیر ۱۵ سال همراه در انصراف (اختیاری):", "lblReason": "دلیل / یادداشت (اختیاری)", "chkWdConf": "بدین‌وسیله انصراف خود را از عضویت مرکز فرهنگی نور هارستاد تأیید می‌کنم.", "newcomerHead": "🌟 تازه‌وارد در هارستاد هستید یا فرزند خردسال دارید؟", "newcomerBody": "راهنمای تازه‌واردان در هارستاد را ببینید و با برنامه‌های آموزشی مکتب قرآن کریم برای کودکان آشنا شوید.", "btnGuide": "🧭 راهنمای تازه‌واردان هارستاد", "btnQuranSch": "🎓 مکتب قرآن کریم"}, "ps": {"welcomeTitle": "د هارسټاډ نور کلتوري مرکز غړیتوب ته ښه راغلاست!", "welcomeBody": "ستاسو او ستاسو د درنې کورنۍ له ګډون څخه د زړه له کومې مننه کوو. غړیتوب په بشپړه توګه وړیا دی او په مستقیمه توګه د ماشومانو فعالیتونو، د قرآن مدرسې او د جومات د خدمتونو ملاتړ کوي.", "tabPaper": "📄 کاغذي فورمه (ډاونلوډ او چاپ)", "tabOnline": "🔐 برېښنایي غړیتوب (BankID)", "frozenTag": "لنډمهاله تړل شوی", "frozenHead": "برېښنایي غړیتوب (BankID) په لنډمهاله توګه تړل شوی دی", "goPaperBtn": "📄 کاغذي فورمې ته لاړ شئ (ډاونلوډ او چاپ)", "docReg": "📝 د غړیتوب د نوم‌لیکنې فورمه", "docWd": "🚪 د غړیتوب څخه د وتلو فورمه", "langRuleNote": "تاسو کولای شئ ټوله فورمه لاندې په خپله ژبه ولولئ، خو ډاونلوډ کېدونکی PDF او چاپ تل په رسمي نارویژي ژبه (Bokmål) وي.", "togglePrevNo": "🇳🇴 رسمي نارویژي بڼه وګورئ", "togglePrevMine": "🌐 زما په ژبه وښایاست", "modeBlank": "✍️ تشه فورمه (په لاس لیکلو لپاره)", "modePrefill": "⌨️ له چاپ مخکې ډکه کړئ (محلي — 100% GDPR)", "prefillPrivNote": "🔒 محرمیت: دلته لیکل شوي معلومات یوازې ستاسو پر وسیله PDF جوړوي او هېڅکله انټرنېټ ته نه لېږل کېږي.", "btnClearFields": "🧹 خانې پاکې کړئ", "btnDownloadPdf": "⬇️ رسمي PDF ډاونلوډ کړئ (نارویژي A4)", "btnPrintA4": "🖨️ فورمه چاپ کړئ (نارویژي A4)", "btnCustomPdf": "📥 د مرکز پورته شوی PDF ډاونلوډ کړئ", "busyPdf": "⏳ رسمي نارویژي A4 PDF چمتو کېږي...", "donePdf": "✅ رسمي نارویژي A4 PDF چمتو شو!", "addRowBtn": "➕ د کورنۍ غړی زیات کړئ", "submitWhereHead": "📮 د لاسلیک شوې فورمې د سپارلو لاره:", "submitWhereBody": "لاسلیک شوې فورمه په جومات کې وسپارئ (Strandgata 19, 9405 Harstad) یا روښانه سکن کاپي medlem@norkultursenter.no ته ولېږئ.", "fRegTitle": "د غړیتوب د نوم‌لیکنې فورمه (Innmeldingsskjema)", "fRegSub": "د خپل ځان او کورنۍ په ثبتولو سره د هارسټاډ نور کلتوري مرکز ملاتړ وکړئ. دا وړیا دی او د ماشومانو او جومات فعالیتونو ته ګټه رسوي.", "fRegNb": "مهم قانوني وضاحت: په ناروې کې په یوه وخت کې په دوو دیني یا فکري ټولنو کې نوم‌لیکنه جواز نلري. که غواړئ زموږ سره ثبت شئ، باید مخکې مو له بلې ټولنې څخه د وتلو فورمه سپارلې وي؛ که نه نو دواړه غړیتوبونه باطل (لغوه) ګڼل کېږي.", "fCaps": "مهرباني وکړئ په غټو لاتیني تورو (STORE BOKSTAVER) روښانه ولیکئ.", "colNo": "#", "colFn": "نوم", "colLn": "تخلص / کورنی نوم", "colFnr": "ملي پېژندنې شمېره (۱۱ عدده)", "lblAddr": "پته", "lblPostnr": "پوستي کوډ (۴)", "lblPoststed": "ښار", "lblKommune": "ښاروالي", "lblMob": "موبایل شمېره (۸)", "lblEmail": "برېښنالیک (اختیاري)", "lblDate": "نېټه", "chkExcl": "زه تاییدوم چې پورتني کسان په بله دیني ټولنه کې ثبت نه دي، یا یې مخکې له بلې ټولنې د وتلو فورمه سپارلې ده (که نه نو دواړه غړیتوبونه باطلېږي).", "chkGdpr": "زه موافق یم چې د هارسټاډ نور کلتوري مرکز دا معلومات د قانون او GDPR له مخې وساتي.", "age15Note": "۱۵ کلن او له دې پورته کسان خپله لاسلیک کوي. له ۱۵ کلنۍ کم ماشومانو لپاره د دواړو والدینو لاسلیک اړین دی.", "sig1": "لاسلیک (غړی / ولي ۱)", "sig2": "لاسلیک (ولي ۲ — له ۱۵ کلنۍ کم ماشومانو لپاره)", "adminBox": "د ادارې لپاره — د ترلاسه کولو نېټه / ثبتوونکی", "fWdTitle": "له غړیتوب څخه د وتلو فورمه (Utmeldingsskjema)", "fWdSub": "که غواړئ خپل ځان او/یا له ۱۵ کلنۍ کم ماشومان د مرکز له غړیتوب وباسئ، دا فورمه وکاروئ.", "fWdKidsHead": "له ۱۵ کلنۍ کم ماشومان چې یوځای وځي (اختیاري):", "lblReason": "لامل / یادونه (اختیاري)", "chkWdConf": "زه د هارسټاډ نور کلتوري مرکز له غړیتوب څخه د وتلو تایید کوم.", "newcomerHead": "🌟 آیا تاسو هارسټاډ ته نوي راغلي یاست یا ماشومان لرئ؟", "newcomerBody": "په هارسټاډ کې د نوي راغلو کسانو لارښود وګورئ او د ماشومانو لپاره د قرآن مدرسې له پروګرامونو خبر شئ.", "btnGuide": "🧭 د هارسټاډ لارښود (نوی)", "btnQuranSch": "🎓 د قرآن مدرسه"}};

  function getMemPaperUi(lang) {
    const l = lang || B.getLang();
    const base = MEM_PAPER_I18N[l] || MEM_PAPER_I18N.nb;
    return typeof mergeUiWithCms === "function" ? mergeUiWithCms("membershipPortal", base, l) : base;
  }

  const MEM_FORM_QR_DATA_URL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKUAAAClCAAAAAAYQGIGAAACKklEQVR42u2dQW7DUAhEcdUl9z8p+3bXyJGBYVMZ53mVtG7ypPEIhv/tHj+24PgyKKGEEkoon0P5/Xrp/dlxfuvZz4STR9+G4lDe3D1Xl3zqLc9Ojr/fem8h9dtQHMoN7rm6doUiEn09Up0SKA7lZvcIDdXLENH7QzgFxaH8CPcIh589g+JQfo57hAoRWRaaWyhQHMpnuEeoFVfJ37NXdfvmKA7lYspjvlqajglcLFSB4lA+rfZ435uNrJHO0tQlIRSHco171Harrjj1io76Z29vURzKDZ2bUICE2FKvBpn4ebgHyl1TA7VB87JzU4dsb3sS0kqH4lDevPaMykRqoZhEqHr2QO2BclfuEUKIsO8msgQ0n0KgOJQb3DNvxkK0QfRTCCtrHopDuaH2XHkmXQqtJ3LWTxfqndooDuWuqUH0pajutKJMMd476spWKA7lzacG1kd4711moiu89yrugXKNe9I2Sl2kqctO+nnCzakoDuWu3GMXed/OWSjNR0K8qYsXuQfKXe7xzCTp8Cxt8+oxgYk2RXEoF+YeIbtY2X2lGWe0ZY7ODcpdtac+YuKZev/B6D4HFIfy5u5JDSE0Y3XnJkwS6viF4lBucE+dSWziCnXmJlQ1FIdyjXuE9m1+f49wAx25B8qnu6eem3kfg4RHvtG5QbnVPeozdd4u/nTIJjxBtN7CjeJQbnDP/Plr9R4b62cKwvoqikN5x+PgP5BACSWUUEL5z8cvpd7AgdF9CtQAAAAASUVORK5CYII=";

  function getMemPrefillState(docKind) {
    if (docKind === "withdraw") {
      if (!ms.paperPrefillWd) {
        ms.paperPrefillWd = {
          fn: "", ln: "", fnr: "", addr: "", postnr: "", poststed: "",
          mob: "", email: "", date: getTodayHarstadISO(), reason: "",
          kids: [{ fn: "", ln: "", fnr: "" }]
        };
      }
      return ms.paperPrefillWd;
    }
    if (!ms.paperPrefillReg) {
      ms.paperPrefillReg = {
        rows: [{ fn: "", ln: "", fnr: "" }, { fn: "", ln: "", fnr: "" }],
        addr: "", postnr: "", poststed: "", kommune: "",
        mob: "", email: "", date: getTodayHarstadISO()
      };
    }
    return ms.paperPrefillReg;
  }

  // ---- REDESIGNED BALANCED SINGLE-PAGE A4 NORWEGIAN HTML PRINT BUILDER ----
  function buildOfficialNorwegianFormPrintHtml(docKind, prefill) {
    const logoSrc = typeof getBrandLogoUrl === "function" ? getBrandLogoUrl() : "images/logo-main.png?v=11.72";
    const pf = prefill || {};
    const isWd = docKind === "withdraw";
    const boxDigitsHtml = (val, count) => {
      const clean = String(val || "").replace(/\D/g, "").slice(0, count);
      let out = "";
      for (let i = 0; i < count; i++) {
        out += `<span class="nks-pf-charbox">${U.escapeHtml(clean[i] || "")}</span>`;
      }
      return `<span class="nks-pf-charwrap">${out}</span>`;
    };

    const headerHtml = `
      <div class="nks-pf-header">
        <div class="nks-pf-brand">
          <img src="${U.escapeHtml(logoSrc)}" alt="Nor Kultursenter Harstad" class="nks-pf-logo print-keep-color" width="58" height="58" loading="eager" decoding="sync" />
          <div>
            <div class="nks-pf-org">NOR KULTURSENTER HARSTAD</div>
            <div class="nks-pf-meta">Strandgata 19, 9405 Harstad &nbsp;•&nbsp; Org.nr. 995 361 485 &nbsp;•&nbsp; post@norkultursenter.no &nbsp;•&nbsp; norkultursenter.no</div>
          </div>
        </div>
        <div class="nks-pf-doc-tag">${isWd ? "UTMELDING" : "INNMELDING"}</div>
      </div>`;

    const footerHtml = `
      <div class="nks-pf-footer">
        <div class="nks-pf-admin-row">
          <strong>For administrasjonen:</strong>
          <span>Mottatt dato: _____________________</span>
          <span>Registrert av: _____________________________</span>
        </div>
        <div class="nks-pf-foot-note">
          <div style="flex:1;line-height:1.45;">
            <div><strong>Innlevering:</strong> Leveres i moskeen (Strandgata 19, 9405 Harstad) eller sendes skannet til <strong>medlem@norkultursenter.no</strong></div>
            <div>Skann QR-koden for å lese veiledning på ditt språk: <strong>norkultursenter.no/?open=membership</strong></div>
          </div>
          <img src="${MEM_FORM_QR_DATA_URL}" alt="QR" width="46" height="46" style="width:46px;height:46px;flex-shrink:0;border:0.6pt solid #cbd5e1;padding:2px;background:#fff;" />
        </div>
      </div>`;

    if (!isWd) {
      const rowsData = Array.isArray(pf.rows) ? pf.rows : [];
      const tableRows = [];
      for (let i = 0; i < 8; i++) {
        const r = rowsData[i] || {};
        tableRows.push(`
          <tr>
            <td class="nks-pf-num">${i + 1}</td>
            <td>${U.escapeHtml((r.fn || "").toUpperCase())}</td>
            <td>${U.escapeHtml((r.ln || "").toUpperCase())}</td>
            <td style="letter-spacing:1.5px;font-family:monospace;">${U.escapeHtml((r.fnr || "").replace(/\D/g, "").slice(0, 11))}</td>
          </tr>`);
      }
      return `
        <div class="nks-pf-a4" dir="ltr" lang="nb">
          ${headerHtml}
          <h1 class="nks-pf-title">INNMELDINGSSKJEMA / REGISTRERINGSSKJEMA</h1>
          <div class="nks-pf-welcome">
            Hjertelig velkommen til Nor Kultursenter Harstad! Ved å registrere deg og din familie bidrar du direkte til å støtte barne- og ungdomsaktiviteter, Koranskolen og moskeens arbeid. <strong>Medlemskapet er helt gratis.</strong><br/>
            <strong>NB:</strong> Det er ikke tillatt å være registrert i to trossamfunn eller livssynssamfunn samtidig i Norge. Dersom du ønsker å melde deg inn hos oss, må du først ha levert utmelding fra det andre samfunnet — ellers vil begge medlemskapene bli regnet som ugyldige.
          </div>
          <div class="nks-pf-inst">Vennligst skriv tydelig med <strong>STORE BOKSTAVER</strong>.</div>
          <table class="nks-pf-table">
            <thead>
              <tr>
                <th style="width:7%;text-align:center;">#</th>
                <th style="width:28%;">Fornavn</th>
                <th style="width:28%;">Etternavn</th>
                <th style="width:37%;">Fødselsnummer / Personnummer (11 siffer)</th>
              </tr>
            </thead>
            <tbody>${tableRows.join("")}</tbody>
          </table>

          <div class="nks-pf-fields">
            <div class="nks-pf-field-row">
              <div class="nks-pf-field" style="flex:1;"><span class="nks-pf-lbl">Adresse:</span><div class="nks-pf-linebox">${U.escapeHtml((pf.addr || "").toUpperCase())}</div></div>
            </div>
            <div class="nks-pf-field-row">
              <div class="nks-pf-field" style="flex:0 0 auto;"><span class="nks-pf-lbl">Postnr. (4 siffer):</span>${boxDigitsHtml(pf.postnr, 4)}</div>
              <div class="nks-pf-field" style="flex:1;"><span class="nks-pf-lbl">Poststed:</span><div class="nks-pf-linebox">${U.escapeHtml((pf.poststed || "").toUpperCase())}</div></div>
              <div class="nks-pf-field" style="flex:1;"><span class="nks-pf-lbl">Kommune:</span><div class="nks-pf-linebox">${U.escapeHtml((pf.kommune || "").toUpperCase())}</div></div>
            </div>
            <div class="nks-pf-field-row">
              <div class="nks-pf-field" style="flex:0 0 auto;"><span class="nks-pf-lbl">Mobilnr. (8 siffer):</span>${boxDigitsHtml(pf.mob, 8)}</div>
              <div class="nks-pf-field" style="flex:1;"><span class="nks-pf-lbl">E-post (valgfritt):</span><div class="nks-pf-linebox">${U.escapeHtml(pf.email || "")}</div></div>
            </div>
          </div>

          <div class="nks-pf-legal">
            <div class="nks-pf-chk-row"><span class="nks-pf-chk"></span><span>Jeg bekrefter at personene ovenfor ikke er registrert i et annet trossamfunn/livssynssamfunn i Norge, eller at skriftlig utmelding fra det andre samfunnet allerede er levert (ellers blir begge medlemskapene ugyldige).</span></div>
            <div class="nks-pf-chk-row"><span class="nks-pf-chk"></span><span>Jeg samtykker til at Nor Kultursenter Harstad lagrer og behandler opplysningene etter trossamfunnsloven og GDPR.</span></div>
            <div class="nks-pf-age-note">Barn fra fylte 15 år melder seg inn selv. For barn under 15 år kreves underskrift fra begge foresatte med foreldreansvar (eller én ved eneforeldreansvar).</div>
          </div>

          <div class="nks-pf-sigs">
            <div class="nks-pf-sig-col" style="flex:0 0 23%;">
              <div class="nks-pf-sig-val">${U.escapeHtml(pf.date || "")}</div>
              <div class="nks-pf-sig-line">Dato</div>
            </div>
            <div class="nks-pf-sig-col" style="flex:1;">
              <div class="nks-pf-sig-val"></div>
              <div class="nks-pf-sig-line">Underskrift (medlem / foresatt 1)</div>
            </div>
            <div class="nks-pf-sig-col" style="flex:1;">
              <div class="nks-pf-sig-val"></div>
              <div class="nks-pf-sig-line">Underskrift (foresatt 2 – ved barn under 15 år)</div>
            </div>
          </div>
          ${footerHtml}
        </div>`;
    }

    const kidsData = Array.isArray(pf.kids) ? pf.kids : [];
    const kidRows = [];
    for (let i = 0; i < 4; i++) {
      const k = kidsData[i] || {};
      kidRows.push(`
        <tr>
          <td class="nks-pf-num">${i + 1}</td>
          <td>${U.escapeHtml((k.fn || "").toUpperCase())}</td>
          <td>${U.escapeHtml((k.ln || "").toUpperCase())}</td>
          <td style="letter-spacing:1.5px;font-family:monospace;">${U.escapeHtml((k.fnr || "").replace(/\D/g, "").slice(0, 11))}</td>
        </tr>`);
    }
    return `
      <div class="nks-pf-a4" dir="ltr" lang="nb">
        ${headerHtml}
        <h1 class="nks-pf-title">UTMELDINGSSKJEMA</h1>
        <div class="nks-pf-welcome">
          Bruk dette skjemaet dersom du ønsker å melde deg og/eller barn under 15 år ut av Nor Kultursenter Harstad i henhold til trossamfunnsloven.
        </div>
        <div class="nks-pf-inst">Vennligst skriv tydelig med <strong>STORE BOKSTAVER</strong>.</div>

        <table class="nks-pf-table">
          <thead>
            <tr>
              <th style="width:31%;">Fornavn (medlem / foresatt)</th>
              <th style="width:31%;">Etternavn</th>
              <th style="width:38%;">Fødselsnummer (11 siffer)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="height:32px;">${U.escapeHtml((pf.fn || "").toUpperCase())}</td>
              <td style="height:32px;">${U.escapeHtml((pf.ln || "").toUpperCase())}</td>
              <td style="height:32px;letter-spacing:1.5px;font-family:monospace;">${U.escapeHtml((pf.fnr || "").replace(/\D/g, "").slice(0, 11))}</td>
            </tr>
          </tbody>
        </table>

        <div class="nks-pf-fields">
          <div class="nks-pf-field-row">
            <div class="nks-pf-field" style="flex:1;"><span class="nks-pf-lbl">Adresse:</span><div class="nks-pf-linebox">${U.escapeHtml((pf.addr || "").toUpperCase())}</div></div>
          </div>
          <div class="nks-pf-field-row">
            <div class="nks-pf-field" style="flex:0 0 auto;"><span class="nks-pf-lbl">Postnr. (4 siffer):</span>${boxDigitsHtml(pf.postnr, 4)}</div>
            <div class="nks-pf-field" style="flex:1;"><span class="nks-pf-lbl">Poststed:</span><div class="nks-pf-linebox">${U.escapeHtml((pf.poststed || "").toUpperCase())}</div></div>
          </div>
          <div class="nks-pf-field-row">
            <div class="nks-pf-field" style="flex:0 0 auto;"><span class="nks-pf-lbl">Mobilnr. (8 siffer):</span>${boxDigitsHtml(pf.mob, 8)}</div>
            <div class="nks-pf-field" style="flex:1;"><span class="nks-pf-lbl">E-post (for skriftlig bekreftelse):</span><div class="nks-pf-linebox">${U.escapeHtml(pf.email || "")}</div></div>
          </div>
        </div>

        <div class="nks-pf-inst" style="margin-top:10px;"><strong>Barn under 15 år som meldes ut sammen med foresatte (valgfritt):</strong></div>
        <table class="nks-pf-table">
          <thead>
            <tr>
              <th style="width:7%;text-align:center;">#</th>
              <th style="width:28%;">Barnets fornavn</th>
              <th style="width:28%;">Etternavn</th>
              <th style="width:37%;">Fødselsnummer (11 siffer)</th>
            </tr>
          </thead>
          <tbody>${kidRows.join("")}</tbody>
        </table>

        <div class="nks-pf-fields" style="margin-top:10px;">
          <div class="nks-pf-field-row">
            <div class="nks-pf-field" style="flex:1;"><span class="nks-pf-lbl">Årsak / merknad (valgfritt):</span><div class="nks-pf-linebox" style="min-height:48px;">${U.escapeHtml(pf.reason || "")}</div></div>
          </div>
        </div>

        <div class="nks-pf-legal">
          <div class="nks-pf-chk-row"><span class="nks-pf-chk"></span><span>Jeg bekrefter herved utmelding fra Nor Kultursenter Harstad, og ber om at medlemskapet avsluttes og bekreftes skriftlig.</span></div>
          <div class="nks-pf-age-note">Personer fra fylte 15 år melder seg ut selv. Utmelding av barn under 15 år krever underskrift fra begge foresatte med foreldreansvar (eller én ved eneforeldreansvar).</div>
        </div>

        <div class="nks-pf-sigs">
          <div class="nks-pf-sig-col" style="flex:0 0 23%;">
            <div class="nks-pf-sig-val">${U.escapeHtml(pf.date || "")}</div>
            <div class="nks-pf-sig-line">Dato</div>
          </div>
          <div class="nks-pf-sig-col" style="flex:1;">
            <div class="nks-pf-sig-val"></div>
            <div class="nks-pf-sig-line">Underskrift (medlem / foresatt 1)</div>
          </div>
          <div class="nks-pf-sig-col" style="flex:1;">
            <div class="nks-pf-sig-val"></div>
            <div class="nks-pf-sig-line">Underskrift (foresatt 2 – ved barn under 15 år)</div>
          </div>
        </div>
        ${footerHtml}
      </div>`;
  }

  // ---- BALANCED PROPORTIONAL 300 DPI SINGLE-PAGE A4 NORWEGIAN PDF GENERATOR ----
  async function buildOfficialMembershipFormPdfBlob(docKind, prefill) {
    if (typeof wrapJpegPagesAsA4PdfBlob !== "function" || typeof canvasToJpegPageObj !== "function") return null;
    const isWd = docKind === "withdraw";
    const pf = prefill || {};
    const W = 1240, H = 1754, SCALE = 2.0; // True 300 DPI A4
    const cv = document.createElement("canvas");
    cv.width = Math.round(W * SCALE);
    cv.height = Math.round(H * SCALE);
    const ctx = cv.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.direction = "ltr";
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch {} }

    const fontSans = '"Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
    const fontMono = '"Courier New", monospace';
    const M = 62, CW = W - M * 2; // 1116px content width

    // Pure white ink-saving sheet + crisp outer frame
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    const logoSrc = typeof getBrandLogoUrl === "function" ? getBrandLogoUrl() : "images/logo-main.png?v=11.72";
    const [logoIm, qrIm] = await Promise.all([
      typeof loadImgForPdfCanvas === "function" ? loadImgForPdfCanvas(logoSrc) : Promise.resolve(null),
      typeof loadImgForPdfCanvas === "function" ? loadImgForPdfCanvas(MEM_FORM_QR_DATA_URL) : Promise.resolve(null)
    ]);

    // 1. Official Center Header
    let y = 48;
    ctx.fillStyle = "#0b2239";
    ctx.fillRect(M, y, CW, 4);
    y += 14;
    if (logoIm) ctx.drawImage(logoIm, M, y, 80, 80);
    const tx = logoIm ? (M + 98) : M;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#0b2239";
    ctx.font = `800 30px ${fontSans}`;
    ctx.fillText("NOR KULTURSENTER HARSTAD", tx, y + 6);
    ctx.fillStyle = "#1e293b";
    ctx.font = `600 17px ${fontSans}`;
    ctx.fillText("Strandgata 19, 9405 Harstad  •  Org.nr. 995 361 485", tx, y + 44);
    ctx.font = `500 15.5px ${fontSans}`;
    ctx.fillStyle = "#475569";
    ctx.fillText("post@norkultursenter.no  •  medlem@norkultursenter.no  •  norkultursenter.no", tx, y + 67);

    const badgeTxt = isWd ? "UTMELDING" : "INNMELDING";
    const bw = 162, bh = 36, bx = M + CW - bw, by = y + 20;
    ctx.strokeStyle = "#0b2239";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = "#0b2239";
    ctx.font = `800 16px ${fontSans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(badgeTxt, bx + bw / 2, by + bh / 2);

    y += 98;
    ctx.fillStyle = "#c99738";
    ctx.fillRect(M, y, CW, 3);
    y += 24;

    const drawWrapped = (text, x, startY, maxW, lineH, font, color, align) => {
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.textAlign = align || "left";
      ctx.textBaseline = "top";
      const words = String(text || "").split(/\s+/);
      let line = "", cy = startY;
      for (const w of words) {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > maxW && line) {
          ctx.fillText(line, x, cy);
          line = w;
          cy += lineH;
        } else {
          line = test;
        }
      }
      if (line) { ctx.fillText(line, x, cy); cy += lineH; }
      return cy;
    };

    const drawCharBoxes = (lbl, val, count, bx0, by0, boxW, boxH) => {
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#0b2239";
      ctx.font = `700 17.5px ${fontSans}`;
      ctx.fillText(lbl, bx0, by0);
      const clean = String(val || "").replace(/\D/g, "").slice(0, count);
      const topY = by0 + 26;
      ctx.strokeStyle = "#0b2239";
      ctx.lineWidth = 1.5;
      for (let i = 0; i < count; i++) {
        const cx = bx0 + i * boxW;
        ctx.strokeRect(cx, topY, boxW, boxH);
        if (clean[i]) {
          ctx.fillStyle = "#0b2239";
          ctx.font = `700 22px ${fontMono}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(clean[i], cx + boxW / 2, topY + boxH / 2 + 1);
        }
      }
      return topY + boxH;
    };

    const drawLineBox = (lbl, val, bx0, by0, w, h) => {
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#0b2239";
      ctx.font = `700 17.5px ${fontSans}`;
      ctx.fillText(lbl, bx0, by0);
      const topY = by0 + 26;
      ctx.strokeStyle = "#0b2239";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx0, topY, w, h);
      if (val) {
        ctx.fillStyle = "#0b2239";
        ctx.font = `600 20px ${fontSans}`;
        ctx.textBaseline = "middle";
        ctx.fillText(String(val).slice(0, 68), bx0 + 14, topY + h / 2 + 1, w - 28);
      }
      return topY + h;
    };

    // 2. Document Title
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#0b2239";
    ctx.font = `800 30px ${fontSans}`;
    ctx.fillText(isWd ? "UTMELDINGSSKJEMA" : "INNMELDINGSSKJEMA / REGISTRERINGSSKJEMA", W / 2, y);
    y += 44;

    if (!isWd) {
      const boxTop = y;
      let cy = drawWrapped(
        "Hjertelig velkommen til Nor Kultursenter Harstad! Ved å registrere deg og din familie bidrar du direkte til å støtte barne- og ungdomsaktiviteter, Koranskolen og moskeens arbeid. Medlemskapet er helt gratis.",
        M + 18, boxTop + 13, CW - 36, 25, `500 17.5px ${fontSans}`, "#1e293b", "left"
      );
      cy = drawWrapped(
        "NB: Det er ikke tillatt å være registrert i to trossamfunn eller livssynssamfunn samtidig i Norge. Dersom du ønsker å melde deg inn hos oss, må du først ha levert utmelding fra det andre samfunnet — ellers vil begge medlemskapene bli regnet som ugyldige.",
        M + 18, cy + 5, CW - 36, 24, `700 17px ${fontSans}`, "#0b2239", "left"
      );
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.3;
      ctx.strokeRect(M, boxTop, CW, (cy - boxTop) + 12);
      y = cy + 28;

      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#1e293b";
      ctx.font = `italic 600 17px ${fontSans}`;
      ctx.fillText("Vennligst skriv tydelig med STORE BOKSTAVER.", M, y);
      y += 28;

      const colW = [60, 324, 324, CW - 708];
      const colT = ["#", "Fornavn", "Etternavn", "Fødselsnummer / Personnummer (11 siffer)"];
      const hdrH = 44, rowH = 56;
      ctx.strokeStyle = "#0b2239";
      ctx.lineWidth = 1.8;
      ctx.strokeRect(M, y, CW, hdrH);
      let cx = M;
      for (let c = 0; c < 4; c++) {
        if (c > 0) { ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx, y + hdrH); ctx.stroke(); }
        ctx.fillStyle = "#0b2239";
        ctx.font = `800 17.5px ${fontSans}`;
        ctx.textAlign = c === 0 ? "center" : "left";
        ctx.textBaseline = "middle";
        ctx.fillText(colT[c], c === 0 ? cx + colW[c] / 2 : cx + 12, y + hdrH / 2);
        cx += colW[c];
      }
      y += hdrH;
      const rowsData = Array.isArray(pf.rows) ? pf.rows : [];
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.3;
      for (let r = 0; r < 8; r++) {
        const rd = rowsData[r] || {};
        ctx.strokeRect(M, y, CW, rowH);
        let rx = M;
        const vals = [String(r + 1), String(rd.fn || "").toUpperCase(), String(rd.ln || "").toUpperCase(), String(rd.fnr || "").replace(/\D/g, "").slice(0, 11)];
        for (let c = 0; c < 4; c++) {
          if (c > 0) { ctx.beginPath(); ctx.moveTo(rx, y); ctx.lineTo(rx, y + rowH); ctx.stroke(); }
          ctx.fillStyle = c === 0 ? "#475569" : "#0b2239";
          ctx.font = c === 3 ? `700 21px ${fontMono}` : (c === 0 ? `700 16px ${fontSans}` : `600 19.5px ${fontSans}`);
          ctx.textAlign = c === 0 ? "center" : "left";
          ctx.textBaseline = "middle";
          ctx.fillText(vals[c], c === 0 ? rx + colW[c] / 2 : rx + 12, y + rowH / 2 + 1, colW[c] - 20);
          rx += colW[c];
        }
        y += rowH;
      }
      y += 28;

      y = drawLineBox("Adresse:", String(pf.addr || "").toUpperCase(), M, y, CW, 44) + 16;
      const postBoxW = 46;
      const postEnd = drawCharBoxes("Postnr. (4 siffer):", pf.postnr, 4, M, y, postBoxW, 44);
      const xPoststed = M + postBoxW * 4 + 28;
      const wPoststed = 435;
      drawLineBox("Poststed:", String(pf.poststed || "").toUpperCase(), xPoststed, y, wPoststed, 44);
      const xKomm = xPoststed + wPoststed + 24;
      drawLineBox("Kommune:", String(pf.kommune || "").toUpperCase(), xKomm, y, (M + CW) - xKomm, 44);
      y = postEnd + 16;

      const mobBoxW = 46;
      const mobEnd = drawCharBoxes("Mobilnr. (8 siffer):", pf.mob, 8, M, y, mobBoxW, 44);
      const xEmail = M + mobBoxW * 8 + 28;
      drawLineBox("E-post (valgfritt):", String(pf.email || ""), xEmail, y, (M + CW) - xEmail, 44);
      y = mobEnd + 20;

      const drawChk = (txt, yy) => {
        ctx.strokeStyle = "#0b2239";
        ctx.lineWidth = 1.7;
        ctx.strokeRect(M, yy + 2, 20, 20);
        return drawWrapped(txt, M + 30, yy, CW - 30, 24, `600 16.5px ${fontSans}`, "#1e293b", "left");
      };
      y = drawChk("Jeg bekrefter at personene ovenfor ikke er registrert i et annet trossamfunn/livssynssamfunn i Norge, eller at skriftlig utmelding fra det andre samfunnet allerede er levert (ellers blir begge medlemskapene ugyldige).", y) + 8;
      y = drawChk("Jeg samtykker til at Nor Kultursenter Harstad lagrer og behandler opplysningene etter trossamfunnsloven og GDPR.", y) + 12;
      y = drawWrapped("Barn fra fylte 15 år melder seg inn selv. For barn under 15 år kreves underskrift fra begge foresatte med foreldreansvar (eller én ved eneforeldreansvar).", M, y, CW, 22, `italic 500 15.5px ${fontSans}`, "#475569", "left") + 20;
    } else {
      const boxTop = y;
      const cy = drawWrapped(
        "Bruk dette skjemaet dersom du ønsker å melde deg og/eller barn under 15 år ut av Nor Kultursenter Harstad i henhold til trossamfunnsloven.",
        M + 18, boxTop + 14, CW - 36, 25, `500 18px ${fontSans}`, "#1e293b", "left"
      );
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.3;
      ctx.strokeRect(M, boxTop, CW, (cy - boxTop) + 14);
      y = cy + 30;

      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#1e293b";
      ctx.font = `italic 600 17px ${fontSans}`;
      ctx.fillText("Vennligst skriv tydelig med STORE BOKSTAVER.", M, y);
      y += 30;

      const mColW = [345, 345, CW - 690];
      const mColT = ["Fornavn (medlem / foresatt)", "Etternavn", "Fødselsnummer (11 siffer)"];
      ctx.strokeStyle = "#0b2239";
      ctx.lineWidth = 1.8;
      ctx.strokeRect(M, y, CW, 46);
      let mx = M;
      for (let c = 0; c < 3; c++) {
        if (c > 0) { ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx, y + 46); ctx.stroke(); }
        ctx.fillStyle = "#0b2239";
        ctx.font = `800 17.5px ${fontSans}`;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(mColT[c], mx + 12, y + 23);
        mx += mColW[c];
      }
      y += 46;
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.3;
      ctx.strokeRect(M, y, CW, 62);
      mx = M;
      const mVals = [String(pf.fn || "").toUpperCase(), String(pf.ln || "").toUpperCase(), String(pf.fnr || "").replace(/\D/g, "").slice(0, 11)];
      for (let c = 0; c < 3; c++) {
        if (c > 0) { ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx, y + 62); ctx.stroke(); }
        ctx.fillStyle = "#0b2239";
        ctx.font = c === 2 ? `700 22px ${fontMono}` : `600 20px ${fontSans}`;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(mVals[c], mx + 12, y + 32, mColW[c] - 24);
        mx += mColW[c];
      }
      y += 88;

      y = drawLineBox("Adresse:", String(pf.addr || "").toUpperCase(), M, y, CW, 48) + 22;
      const pEnd = drawCharBoxes("Postnr. (4 siffer):", pf.postnr, 4, M, y, 46, 48);
      drawLineBox("Poststed:", String(pf.poststed || "").toUpperCase(), M + 212, y, CW - 212, 48);
      y = pEnd + 22;
      const mEnd = drawCharBoxes("Mobilnr. (8 siffer):", pf.mob, 8, M, y, 46, 48);
      drawLineBox("E-post (for skriftlig bekreftelse):", String(pf.email || ""), M + 396, y, CW - 396, 48);
      y = mEnd + 32;

      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#0b2239";
      ctx.font = `700 17.5px ${fontSans}`;
      ctx.fillText("Barn under 15 år som meldes ut sammen med foresatte (valgfritt):", M, y);
      y += 28;
      const kColW = [60, 324, 324, CW - 708];
      const kColT = ["#", "Barnets fornavn", "Etternavn", "Fødselsnummer (11 siffer)"];
      ctx.strokeStyle = "#0b2239";
      ctx.lineWidth = 1.7;
      ctx.strokeRect(M, y, CW, 44);
      let kx = M;
      for (let c = 0; c < 4; c++) {
        if (c > 0) { ctx.beginPath(); ctx.moveTo(kx, y); ctx.lineTo(kx, y + 44); ctx.stroke(); }
        ctx.fillStyle = "#0b2239";
        ctx.font = `800 17px ${fontSans}`;
        ctx.textAlign = c === 0 ? "center" : "left";
        ctx.textBaseline = "middle";
        ctx.fillText(kColT[c], c === 0 ? kx + kColW[c] / 2 : kx + 12, y + 22);
        kx += kColW[c];
      }
      y += 44;
      const kidsData = Array.isArray(pf.kids) ? pf.kids : [];
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.3;
      for (let r = 0; r < 4; r++) {
        const kd = kidsData[r] || {};
        ctx.strokeRect(M, y, CW, 58);
        let rx = M;
        const vals = [String(r + 1), String(kd.fn || "").toUpperCase(), String(kd.ln || "").toUpperCase(), String(kd.fnr || "").replace(/\D/g, "").slice(0, 11)];
        for (let c = 0; c < 4; c++) {
          if (c > 0) { ctx.beginPath(); ctx.moveTo(rx, y); ctx.lineTo(rx, y + 58); ctx.stroke(); }
          ctx.fillStyle = c === 0 ? "#475569" : "#0b2239";
          ctx.font = c === 3 ? `700 21px ${fontMono}` : (c === 0 ? `700 16px ${fontSans}` : `600 19.5px ${fontSans}`);
          ctx.textAlign = c === 0 ? "center" : "left";
          ctx.textBaseline = "middle";
          ctx.fillText(vals[c], c === 0 ? rx + kColW[c] / 2 : rx + 12, y + 30, kColW[c] - 20);
          rx += kColW[c];
        }
        y += 58;
      }
      y += 26;

      y = drawLineBox("Årsak / merknad (valgfritt):", String(pf.reason || ""), M, y, CW, 92) + 30;

      ctx.strokeStyle = "#0b2239";
      ctx.lineWidth = 1.7;
      ctx.strokeRect(M, y + 2, 20, 20);
      y = drawWrapped("Jeg bekrefter herved utmelding fra Nor Kultursenter Harstad, og ber om at medlemskapet avsluttes og bekreftes skriftlig.", M + 30, y, CW - 30, 24, `600 17px ${fontSans}`, "#1e293b", "left") + 12;
      y = drawWrapped("Personer fra fylte 15 år melder seg ut selv. Utmelding av barn under 15 år krever underskrift fra begge foresatte med foreldreansvar (eller én ved eneforeldreansvar).", M, y, CW, 22, `italic 500 15.5px ${fontSans}`, "#475569", "left") + 20;
    }

    // 3. Dynamically Centered Signature Zone between legal text and Footer (zero awkward gap!)
    const admY = 1572;
    const sigBlockH = 74;
    const sigY = Math.round(y + Math.max(18, (admY - y - sigBlockH) * 0.52));
    const sigLineY = sigY + 38;
    ctx.strokeStyle = "#0b2239";
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(M, sigLineY); ctx.lineTo(M + 230, sigLineY); ctx.stroke();
    if (pf.date) {
      ctx.fillStyle = "#0b2239"; ctx.font = `600 19px ${fontSans}`; ctx.textAlign = "left"; ctx.textBaseline = "bottom";
      ctx.fillText(String(pf.date), M + 8, sigLineY - 5);
    }
    ctx.fillStyle = "#1e293b"; ctx.font = `700 15.5px ${fontSans}`; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Dato", M, sigLineY + 8);
    ctx.beginPath(); ctx.moveTo(M + 264, sigLineY); ctx.lineTo(M + 672, sigLineY); ctx.stroke();
    ctx.fillText("Underskrift (medlem / foresatt 1)", M + 264, sigLineY + 8);
    ctx.beginPath(); ctx.moveTo(M + 706, sigLineY); ctx.lineTo(M + CW, sigLineY); ctx.stroke();
    ctx.fillText("Underskrift (foresatt 2 – ved barn under 15 år)", M + 706, sigLineY + 8);

    // 4. Ink-Saving Footer with Administration Strip & Miniature QR Code
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(M, admY, CW, 42);
    ctx.fillStyle = "#1e293b";
    ctx.font = `700 15px ${fontSans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("For administrasjonen:     Mottatt dato: ______________________     Registrert av: ____________________________________", M + 16, admY + 21);

    ctx.fillStyle = "#c99738";
    ctx.fillRect(M, 1628, CW, 2.5);
    const qrSz = 68;
    const qrX = M + CW - qrSz;
    const qrY = 1638;
    if (qrIm) ctx.drawImage(qrIm, qrX, qrY, qrSz, qrSz);

    ctx.fillStyle = "#334155";
    ctx.font = `600 14.5px ${fontSans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Innlevering: Leveres i moskeen (Strandgata 19, 9405 Harstad) eller sendes skannet til medlem@norkultursenter.no", M, 1644);
    ctx.fillStyle = "#0b2239";
    ctx.font = `700 14.5px ${fontSans}`;
    ctx.fillText("Skann QR-koden for å lese skjemaet på ditt språk:  norkultursenter.no/?open=membership", M, 1672);

    const pageObj = await canvasToJpegPageObj(cv);
    return wrapJpegPagesAsA4PdfBlob([pageObj]);
  }

  async function downloadOrPrintNorwegianForm(docKind, mode, prefillData, customPdfUrl) {
    const ui = getMemPaperUi(B.getLang());
    const fileName = docKind === "withdraw"
      ? "NKS-Harstad-Utmeldingsskjema-NO.pdf"
      : "NKS-Harstad-Innmeldingsskjema-NO.pdf";

    // If admin uploaded a custom PDF override AND visitor is downloading blank form
    if (mode === "pdf" && !prefillData && customPdfUrl && safeHref(customPdfUrl) !== "#") {
      window.open(safeHref(customPdfUrl), "_blank", "noopener,noreferrer");
      return;
    }

    const isMob = typeof window !== "undefined" && (window.innerWidth <= 860 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || ""));
    if (mode === "print" && !isMob && typeof triggerScopedDesktopPrint === "function") {
      const pr = document.getElementById("print-root");
      if (pr) {
        pr.innerHTML = buildOfficialNorwegianFormPrintHtml(docKind, prefillData);
        await triggerScopedDesktopPrint(pr);
        return;
      }
    }

    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.busyPdf, "info", 2800);
    const pdfBlob = await buildOfficialMembershipFormPdfBlob(docKind, prefillData);
    if (!pdfBlob) {
      const pr = document.getElementById("print-root");
      if (pr && typeof triggerScopedDesktopPrint === "function") {
        pr.innerHTML = buildOfficialNorwegianFormPrintHtml(docKind, prefillData);
        await triggerScopedDesktopPrint(pr);
      }
      return;
    }

    const isIOS = typeof navigator !== "undefined" && (/iPad|iPhone|iPod/.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
    if (isMob && typeof File !== "undefined" && navigator.share && navigator.canShare) {
      try {
        const f = new File([pdfBlob], fileName, { type: "application/pdf" });
        if (navigator.canShare({ files: [f] })) {
          await navigator.share({ files: [f], title: fileName });
          return;
        }
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    const blobUrl = URL.createObjectURL(pdfBlob);
    if (isIOS || mode === "print") {
      window.open(blobUrl, "_blank");
    } else {
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    setTimeout(() => { try { URL.revokeObjectURL(blobUrl); } catch {} }, 12000);
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.donePdf, "success", 3200);
  }

  // ---- LOCALIZED ON-SCREEN FORM PREVIEW (ALL 9 LANGS + OFFICIAL NORWEGIAN TOGGLE) ----
  function buildOnScreenFormPreviewHtml(docKind, viewLang, prefill) {
    const pv = getMemPaperUi(viewLang);
    const isRtlPrev = ["ar", "ur", "fa", "ps"].includes(viewLang);
    const isWd = docKind === "withdraw";
    const pf = prefill || {};
    const logoSrc = typeof getBrandLogoUrl === "function" ? getBrandLogoUrl() : "images/logo-main.png?v=11.72";

    const digitsPrev = (val, n) => {
      const clean = String(val || "").replace(/\D/g, "").slice(0, n);
      let s = "";
      for (let i = 0; i < n; i++) s += `<span class="mem-prev-cbox">${U.escapeHtml(clean[i] || "")}</span>`;
      return `<span class="mem-prev-cwrap" dir="ltr">${s}</span>`;
    };

    const headBlock = `
      <div class="mem-prev-head">
        <div class="mem-prev-brand">
          <img src="${U.escapeHtml(logoSrc)}" alt="Nor Kultursenter Harstad" width="44" height="44" loading="lazy" decoding="async" />
          <div>
            <strong>NOR KULTURSENTER HARSTAD</strong>
            <div dir="ltr" style="font-size:0.74rem;color:#475569;">Strandgata 19, 9405 Harstad • Org.nr. 995 361 485 • post@norkultursenter.no</div>
          </div>
        </div>
        <span class="mem-prev-badge">${U.escapeHtml(isWd ? "UTMELDING" : "INNMELDING")}</span>
      </div>`;

    if (!isWd) {
      const rows = Array.isArray(pf.rows) ? pf.rows : [];
      const rowHtml = [];
      for (let i = 0; i < 8; i++) {
        const r = rows[i] || {};
        rowHtml.push(`<tr><td style="text-align:center;">${i + 1}</td><td>${U.escapeHtml((r.fn || "").toUpperCase())}</td><td>${U.escapeHtml((r.ln || "").toUpperCase())}</td><td dir="ltr" style="font-family:monospace;">${U.escapeHtml((r.fnr || "").replace(/\D/g, "").slice(0, 11))}</td></tr>`);
      }
      return `
        <div class="mem-paper-sheet" dir="${isRtlPrev ? "rtl" : "ltr"}">
          ${headBlock}
          <h4 class="mem-prev-title">${U.escapeHtml(pv.fRegTitle)}</h4>
          <p class="mem-prev-intro">${U.escapeHtml(pv.fRegSub)}<br/><strong>${U.escapeHtml(pv.fRegNb)}</strong></p>
          <div class="mem-prev-inst">${U.escapeHtml(pv.fCaps)}</div>
          <div class="table-responsive">
            <table class="mem-paper-table">
              <thead><tr><th style="width:36px;">${U.escapeHtml(pv.colNo)}</th><th>${U.escapeHtml(pv.colFn)}</th><th>${U.escapeHtml(pv.colLn)}</th><th>${U.escapeHtml(pv.colFnr)}</th></tr></thead>
              <tbody>${rowHtml.join("")}</tbody>
            </table>
          </div>
          <div class="mem-prev-fields">
            <div class="mem-prev-frow"><div class="mem-prev-f" style="flex:1;"><small>${U.escapeHtml(pv.lblAddr)}</small><div class="mem-prev-lbox">${U.escapeHtml((pf.addr || "").toUpperCase())}</div></div></div>
            <div class="mem-prev-frow">
              <div class="mem-prev-f"><small>${U.escapeHtml(pv.lblPostnr)}</small>${digitsPrev(pf.postnr, 4)}</div>
              <div class="mem-prev-f" style="flex:1;"><small>${U.escapeHtml(pv.lblPoststed)}</small><div class="mem-prev-lbox">${U.escapeHtml((pf.poststed || "").toUpperCase())}</div></div>
              <div class="mem-prev-f" style="flex:1;"><small>${U.escapeHtml(pv.lblKommune)}</small><div class="mem-prev-lbox">${U.escapeHtml((pf.kommune || "").toUpperCase())}</div></div>
            </div>
            <div class="mem-prev-frow">
              <div class="mem-prev-f"><small>${U.escapeHtml(pv.lblMob)}</small>${digitsPrev(pf.mob, 8)}</div>
              <div class="mem-prev-f" style="flex:1;"><small>${U.escapeHtml(pv.lblEmail)}</small><div class="mem-prev-lbox" dir="ltr">${U.escapeHtml(pf.email || "")}</div></div>
            </div>
          </div>
          <div class="mem-prev-legal">
            <div>☐ ${U.escapeHtml(pv.chkExcl)}</div>
            <div>☐ ${U.escapeHtml(pv.chkGdpr)}</div>
            <small>${U.escapeHtml(pv.age15Note)}</small>
          </div>
          <div class="mem-prev-sigs">
            <div><div class="mem-prev-sval" dir="ltr">${U.escapeHtml(pf.date || "")}</div><span>${U.escapeHtml(pv.lblDate)}</span></div>
            <div><div class="mem-prev-sval"></div><span>${U.escapeHtml(pv.sig1)}</span></div>
            <div><div class="mem-prev-sval"></div><span>${U.escapeHtml(pv.sig2)}</span></div>
          </div>
          <div class="mem-prev-admin">${U.escapeHtml(pv.adminBox)}</div>
        </div>`;
    }

    const kids = Array.isArray(pf.kids) ? pf.kids : [];
    const kRows = [];
    for (let i = 0; i < 4; i++) {
      const k = kids[i] || {};
      kRows.push(`<tr><td style="text-align:center;">${i + 1}</td><td>${U.escapeHtml((k.fn || "").toUpperCase())}</td><td>${U.escapeHtml((k.ln || "").toUpperCase())}</td><td dir="ltr" style="font-family:monospace;">${U.escapeHtml((k.fnr || "").replace(/\D/g, "").slice(0, 11))}</td></tr>`);
    }
    return `
      <div class="mem-paper-sheet" dir="${isRtlPrev ? "rtl" : "ltr"}">
        ${headBlock}
        <h4 class="mem-prev-title">${U.escapeHtml(pv.fWdTitle)}</h4>
        <p class="mem-prev-intro">${U.escapeHtml(pv.fWdSub)}</p>
        <div class="table-responsive">
          <table class="mem-paper-table">
            <thead><tr><th>${U.escapeHtml(pv.colFn)}</th><th>${U.escapeHtml(pv.colLn)}</th><th>${U.escapeHtml(pv.colFnr)}</th></tr></thead>
            <tbody><tr><td>${U.escapeHtml((pf.fn || "").toUpperCase())}</td><td>${U.escapeHtml((pf.ln || "").toUpperCase())}</td><td dir="ltr" style="font-family:monospace;">${U.escapeHtml((pf.fnr || "").replace(/\D/g, "").slice(0, 11))}</td></tr></tbody>
          </table>
        </div>
        <div class="mem-prev-fields">
          <div class="mem-prev-frow"><div class="mem-prev-f" style="flex:1;"><small>${U.escapeHtml(pv.lblAddr)}</small><div class="mem-prev-lbox">${U.escapeHtml((pf.addr || "").toUpperCase())}</div></div></div>
          <div class="mem-prev-frow">
            <div class="mem-prev-f"><small>${U.escapeHtml(pv.lblPostnr)}</small>${digitsPrev(pf.postnr, 4)}</div>
            <div class="mem-prev-f" style="flex:1;"><small>${U.escapeHtml(pv.lblPoststed)}</small><div class="mem-prev-lbox">${U.escapeHtml((pf.poststed || "").toUpperCase())}</div></div>
            <div class="mem-prev-f"><small>${U.escapeHtml(pv.lblMob)}</small>${digitsPrev(pf.mob, 8)}</div>
          </div>
          <div class="mem-prev-frow"><div class="mem-prev-f" style="flex:1;"><small>${U.escapeHtml(pv.lblEmail)}</small><div class="mem-prev-lbox" dir="ltr">${U.escapeHtml(pf.email || "")}</div></div></div>
        </div>
        <div class="mem-prev-inst" style="margin-top:8px;"><strong>${U.escapeHtml(pv.fWdKidsHead)}</strong></div>
        <div class="table-responsive">
          <table class="mem-paper-table">
            <thead><tr><th style="width:36px;">${U.escapeHtml(pv.colNo)}</th><th>${U.escapeHtml(pv.colFn)}</th><th>${U.escapeHtml(pv.colLn)}</th><th>${U.escapeHtml(pv.colFnr)}</th></tr></thead>
            <tbody>${kRows.join("")}</tbody>
          </table>
        </div>
        <div class="mem-prev-fields"><div class="mem-prev-frow"><div class="mem-prev-f" style="flex:1;"><small>${U.escapeHtml(pv.lblReason)}</small><div class="mem-prev-lbox">${U.escapeHtml(pf.reason || "")}</div></div></div></div>
        <div class="mem-prev-legal">
          <div>☐ ${U.escapeHtml(pv.chkWdConf)}</div>
          <small>${U.escapeHtml(pv.age15Note)}</small>
        </div>
        <div class="mem-prev-sigs">
          <div><div class="mem-prev-sval" dir="ltr">${U.escapeHtml(pf.date || "")}</div><span>${U.escapeHtml(pv.lblDate)}</span></div>
          <div><div class="mem-prev-sval"></div><span>${U.escapeHtml(pv.sig1)}</span></div>
          <div><div class="mem-prev-sval"></div><span>${U.escapeHtml(pv.sig2)}</span></div>
        </div>
        <div class="mem-prev-admin">${U.escapeHtml(pv.adminBox)}</div>
      </div>`;
  }

  function renderOnlineMembershipPortal(body, s) {

    // STEP 1: MUST SIGN IN WITH BANKID FIRST
    if (!ms.bankIdSession) {
      body.innerHTML = `
        <div class="bankid-gate">
          <div class="bankid-badge">🔐 BankID Norge (OIDC)</div>
          <h4 style="margin:6px 0 8px;color:var(--andalus-deep);">${U.escapeHtml(U.tMain("bankIdStepTitle"))}</h4>
          <p style="max-width:600px;margin:0 auto 16px;font-size:0.9rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("bankIdStepDesc"))}</p>

          ${s.bankIdLiveMode === "live" && s.bankIdIssuerUrl && s.bankIdClientId ? `
            <div style="max-width:460px;margin:0 auto 14px;">
              <button type="button" id="btn-bankid-oidc-redirect" class="btn btn-primary" style="width:100%;padding:12px 16px;font-size:1rem;">
                🔐 ${U.escapeHtml(U.tMain("btnBankIdLogin"))} (Live OIDC)
              </button>
            </div>
          ` : `
            <form id="bankid-login-form" style="max-width:460px;margin:0 auto;text-align:start;">
              <div class="form-group">
                <label for="bid-fnr">${U.escapeHtml(U.tMain("bankIdFnrLabel"))}</label>
                <input type="text" id="bid-fnr" class="form-control" inputmode="numeric" autocomplete="off" maxlength="11" placeholder="DDMMYYXXXXX" required />
              </div>
              <div class="form-group">
                <label for="bid-name">${U.escapeHtml(U.tMain("bankIdNameLabel"))}</label>
                <input type="text" id="bid-name" class="form-control" required />
              </div>
              <div id="bid-err" class="alert-box alert-error" style="display:none;"></div>
              <button type="submit" class="btn btn-primary" style="width:100%;">🔐 ${U.escapeHtml(U.tMain("btnBankIdLogin"))}</button>
            </form>
          `}

          <p style="margin:14px 0 0;font-size:0.77rem;color:var(--ink-muted);">
            ${U.escapeHtml(U.tMain("bankIdProtocolNote"))}<br/>
            <code>Issuer: ${U.escapeHtml(s.bankIdIssuerUrl || "https://auth.bankid.no")} | Client: ${U.escapeHtml(s.bankIdClientId || "nks-harstad-oidc")}</code>
          </p>
        </div>`;

      const oidcBtn = document.getElementById("btn-bankid-oidc-redirect");
      if (oidcBtn) {
        oidcBtn.addEventListener("click", () => {
          const base = (s.bankIdIssuerUrl || "").replace(/\/+$/, "");
          const authEndpoint = base.includes("/authorize") ? base : `${base}/authorize`;
          const redirectUri = s.bankIdRedirectUri || (window.location.origin + window.location.pathname);
          const state = "nks_" + Math.random().toString(36).slice(2);
          sessionStorage.setItem("nks_bankid_state", state);
          const params = new URLSearchParams({
            client_id: s.bankIdClientId,
            response_type: "code",
            scope: "openid profile nnin",
            redirect_uri: redirectUri,
            state,
            acr_values: "urn:bankid:bis"
          });
          window.location.href = `${authEndpoint}?${params.toString()}`;
        });
        return;
      }

      const bidForm = document.getElementById("bankid-login-form");
      if (bidForm) bidForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fnr = document.getElementById("bid-fnr").value.replace(/\D/g, "");
        const fullName = document.getElementById("bid-name").value.trim();
        const parsed = U.parseNorwegianFnr(fnr);
        const err = document.getElementById("bid-err");
        if (!parsed.valid) {
          err.style.display = "block";
          err.textContent = U.tMain("errFnrInvalid");
          return;
        }
        const parts = fullName.split(/\s+/);
        ms.bankIdSession = {
          fnr: parsed.clean,
          firstName: parts[0] || fullName,
          lastName: parts.slice(1).join(" ") || "",
          ageNow: parsed.ageNow
        };
        ms.familyChildrenDraft = [];
        renderMembershipModal();
      });
      return;
    }

    // STEP 2: BANKID VERIFIED -> SHOW REGISTRATION OR WITHDRAWAL FORMS
    const childrenHtml = ms.familyChildrenDraft.map((ch, idx) => `
      <div style="border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:8px;background:#f8fbff;">
        <div class="form-grid-2">
          <div class="form-group" style="margin:0;"><label>${U.escapeHtml(U.tMain("lblFirstName"))}</label><input type="text" class="form-control ch-fn" data-idx="${idx}" value="${U.escapeHtml(ch.firstName)}" required /></div>
          <div class="form-group" style="margin:0;"><label>${U.escapeHtml(U.tMain("lblFnr"))}</label><input type="text" class="form-control ch-fnr" data-idx="${idx}" maxlength="11" value="${U.escapeHtml(ch.fnr)}" placeholder="DDMMYYXXXXX" required /></div>
        </div>
        <div class="ch-age-msg" data-idx="${idx}" style="font-size:0.8rem;margin-top:6px;"></div>
        <button type="button" class="btn btn-danger btn-sm ch-remove" data-idx="${idx}" style="margin-top:6px;">${U.escapeHtml(U.tMain("btnDelete"))}</button>
      </div>
    `).join("");


    const MP = typeof mergeUiWithCms === "function" ? mergeUiWithCms("membershipPortal", MEM_PORTAL_I18N[B.getLang()] || MEM_PORTAL_I18N.nb, B.getLang()) : (MEM_PORTAL_I18N[B.getLang()] || MEM_PORTAL_I18N.nb);

    body.innerHTML = `
      <div class="alert-box alert-success" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <span>✅ BankID: <strong>${U.escapeHtml(ms.bankIdSession.firstName)} ${U.escapeHtml(ms.bankIdSession.lastName)}</strong> (<span dir="ltr">${U.escapeHtml(maskFnrDisplay(ms.bankIdSession.fnr))}</span>)</span>
        <button type="button" class="btn btn-outline btn-sm" id="btn-bid-logout">${U.escapeHtml(U.tMain("btnBankIdLogout"))}</button>
      </div>

      <h4 style="margin:0 0 10px;">${U.escapeHtml(U.tMain("memberActionChoose"))}</h4>
      <div class="admin-tabs">
        <button type="button" class="admin-tab-btn ${ms.membershipActionTab === "register" ? "active" : ""}" data-mem-tab="register">${U.escapeHtml(U.tMain("tabRegisterMember"))}</button>
        <button type="button" class="admin-tab-btn ${ms.membershipActionTab === "withdraw" ? "active" : ""}" data-mem-tab="withdraw">${U.escapeHtml(U.tMain("tabWithdrawMember"))}</button>
      </div>

      ${ms.membershipActionTab === "register" ? `
        <form id="member-reg-form" novalidate>
          <div class="form-grid-2">
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFirstName"))} *</label><input type="text" id="mr-fn" class="form-control" value="${U.escapeHtml(ms.bankIdSession.firstName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblLastName"))} *</label><input type="text" id="mr-ln" class="form-control" value="${U.escapeHtml(ms.bankIdSession.lastName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFnr"))} *</label><input type="text" id="mr-fnr" class="form-control" dir="ltr" value="${U.escapeHtml(maskFnrDisplay(ms.bankIdSession.fnr))}" readonly required /></div>
            <div class="form-group"><label>${U.escapeHtml(MP.appDate)}</label><input type="date" id="mr-date" class="form-control" value="${U.escapeHtml(getTodayHarstadISO())}" readonly required /></div>
            <div class="form-group"><label>${U.escapeHtml(MP.nat)}</label><input type="text" id="mr-nat" class="form-control" placeholder="${U.escapeHtml(MP.natPh)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblPhone"))} *</label><input type="tel" id="mr-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="+47 ..." required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblEmail"))} *</label><input type="email" id="mr-email" class="form-control" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblAddress"))} *</label><input type="text" id="mr-addr" class="form-control" required /></div>
          </div>

          <hr style="margin:14px 0;border:none;border-top:1px solid var(--border);" />
          <h4 style="margin:0 0 6px;color:var(--andalus-deep);">${U.escapeHtml(U.tMain("lblFamilySection"))}</h4>
          <div class="alert-box alert-warn" style="font-size:0.83rem;">⚠️ ${U.escapeHtml(U.tMain("lblAge18Rule"))}</div>
          <div id="children-list-wrap">${childrenHtml}</div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-add-child" style="margin-bottom:14px;">${U.escapeHtml(U.tMain("btnAddChild"))}</button>

          <div id="mr-confirm-box" class="alert-box alert-warn" style="display:none;margin-bottom:12px;"></div>
          <div id="mr-msg" style="display:none;margin-bottom:12px;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="submit" id="btn-mr-prepare" class="btn btn-primary" style="flex:1;">${U.escapeHtml(U.tMain("btnSubmitMember"))}</button>
            <button type="button" id="btn-mr-confirm-final" class="btn btn-gold" style="display:none;flex:1;">✅ ${U.escapeHtml(MP.confirmRegBtn)}</button>
          </div>
        </form>
      ` : `
        <form id="member-withdraw-form" novalidate>
          <div class="form-grid-2">
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFirstName"))} *</label><input type="text" id="mw-fn" class="form-control" value="${U.escapeHtml(ms.bankIdSession.firstName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblLastName"))} *</label><input type="text" id="mw-ln" class="form-control" value="${U.escapeHtml(ms.bankIdSession.lastName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFnr"))} *</label><input type="text" id="mw-fnr" class="form-control" dir="ltr" value="${U.escapeHtml(maskFnrDisplay(ms.bankIdSession.fnr))}" readonly required /></div>
            <div class="form-group"><label>${U.escapeHtml(MP.wDate)}</label><input type="date" id="mw-date" class="form-control" value="${U.escapeHtml(getTodayHarstadISO())}" readonly required /></div>
          </div>
          <div class="form-group">
            <label>${U.escapeHtml(U.tMain("withdrawReasonLbl"))} *</label>
            <textarea id="mw-reason" rows="3" class="form-control" placeholder="${U.escapeHtml(MP.wReasonPh)}" required></textarea>
          </div>
          <div id="mw-confirm-box" class="alert-box alert-warn" style="display:none;margin-bottom:12px;"></div>
          <div id="mw-msg" style="display:none;margin-bottom:12px;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="submit" id="btn-mw-prepare" class="btn btn-danger" style="flex:1;">${U.escapeHtml(U.tMain("btnSubmitWithdraw"))}</button>
            <button type="button" id="btn-mw-confirm-final" class="btn btn-gold" style="display:none;flex:1;">✅ ${U.escapeHtml(MP.confirmWBtn)}</button>
          </div>
        </form>
      `}
    `;

    document.getElementById("btn-bid-logout").addEventListener("click", () => {
      ms.bankIdSession = null;
      renderMembershipModal();
    });

    body.querySelectorAll("[data-mem-tab]").forEach(b => b.addEventListener("click", () => {
      ms.membershipActionTab = b.dataset.memTab;
      renderMembershipModal();
    }));

    if (ms.membershipActionTab === "register") {
      document.getElementById("btn-add-child").addEventListener("click", () => {
        ms.familyChildrenDraft.push({ firstName: "", fnr: "" });
        renderMembershipModal();
      });

      body.querySelectorAll(".ch-fn").forEach(inp => inp.addEventListener("input", () => {
        ms.familyChildrenDraft[Number(inp.dataset.idx)].firstName = inp.value;
      }));

      body.querySelectorAll(".ch-fnr").forEach(inp => inp.addEventListener("input", () => {
        const idx = Number(inp.dataset.idx);
        const val = inp.value.replace(/\D/g, "");
        ms.familyChildrenDraft[idx].fnr = val;
        const msgBox = body.querySelector(`.ch-age-msg[data-idx="${idx}"]`);
        if (!msgBox) return;
        if (val.length === 11) {
          const parsed = U.parseNorwegianFnr(val);
          if (!parsed.valid) {
            msgBox.innerHTML = `<span style="color:var(--danger);font-weight:700;">❌ ${U.escapeHtml(U.tMain("errFnrInvalid"))}</span>`;
          } else if (parsed.ageNow >= 18) {
            msgBox.innerHTML = `<span style="color:var(--danger);font-weight:800;">⛔ (${parsed.ageNow}) ${U.escapeHtml(U.tMain("errAge18"))}</span>`;
          } else {
            msgBox.innerHTML = `<span style="color:var(--success);font-weight:700;">✅ OK (${parsed.ageNow})</span>`;
          }
        } else {
          msgBox.innerHTML = "";
        }
      }));

      body.querySelectorAll(".ch-remove").forEach(btn => btn.addEventListener("click", () => {
        ms.familyChildrenDraft.splice(Number(btn.dataset.idx), 1);
        renderMembershipModal();
      }));

      const errRequiredAll = MP.errAll;

      function validateRegFields() {
        const fn = document.getElementById("mr-fn").value.trim();
        const ln = document.getElementById("mr-ln").value.trim();
        const regDate = document.getElementById("mr-date").value.trim() || getTodayHarstadISO();
        const nationality = document.getElementById("mr-nat").value.trim();
        const rawPhone = document.getElementById("mr-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone);
        const email = document.getElementById("mr-email").value.trim();
        const address = document.getElementById("mr-addr").value.trim();

        if (!fn || !ln || !regDate || !nationality || !rawPhone || !email || !address) {
          return { ok: false, msg: errRequiredAll };
        }
        if (phone.replace(/\D/g, "").length < 8) {
          return {
            ok: false,
            msg: MP.errPhone
          };
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return {
            ok: false,
            msg: MP.errEmail
          };
        }
        for (const ch of ms.familyChildrenDraft) {
          if (!ch.firstName || !ch.firstName.trim() || !ch.fnr || !ch.fnr.trim()) {
            return { ok: false, msg: errRequiredAll };
          }
          const parsed = U.parseNorwegianFnr(ch.fnr);
          if (!parsed.valid) return { ok: false, msg: U.tMain("errFnrInvalid") };
          if (parsed.ageNow >= 18) return { ok: false, msg: U.tMain("errAge18") };
        }
        return { ok: true, data: { fn, ln, regDate, nationality, phone, email, address } };
      }

      const mrConfirmBox = document.getElementById("mr-confirm-box");
      const mrConfirmBtn = document.getElementById("btn-mr-confirm-final");
      const mrMsgEl = document.getElementById("mr-msg");

      document.getElementById("member-reg-form").addEventListener("submit", (e) => {
        e.preventDefault();
        mrMsgEl.style.display = "none";
        const check = validateRegFields();
        if (!check.ok) {
          mrConfirmBox.style.display = "none";
          mrConfirmBtn.style.display = "none";
          mrMsgEl.className = "alert-box alert-error";
          mrMsgEl.style.display = "block";
          mrMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        const summaryText = MP.regSummary(d, maskFnrDisplay(ms.bankIdSession.fnr), ms.familyChildrenDraft.length);
        mrConfirmBox.style.display = "block";
        mrConfirmBox.textContent = summaryText;
        mrConfirmBtn.style.display = "inline-flex";
      });

      mrConfirmBtn.addEventListener("click", () => {
        const check = validateRegFields();
        if (!check.ok) {
          mrConfirmBox.style.display = "none";
          mrConfirmBtn.style.display = "none";
          mrMsgEl.className = "alert-box alert-error";
          mrMsgEl.style.display = "block";
          mrMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        S.addMember({
          id: "m_" + Date.now(),
          firstName: d.fn,
          lastName: d.ln,
          fnr: ms.bankIdSession.fnr,
          nationality: d.nationality,
          phone: d.phone,
          email: d.email,
          address: d.address,
          group: "all",
          status: "active",
          registeredAt: d.regDate,
          confirmedAfter15: true
        });

        ms.familyChildrenDraft.forEach((ch, i) => {
          S.addMember({
            id: "mc_" + Date.now() + "_" + i,
            firstName: ch.firstName.trim(),
            lastName: d.ln,
            fnr: ch.fnr.replace(/\D/g, ""),
            nationality: d.nationality,
            phone: d.phone,
            email: d.email,
            address: d.address,
            group: "quran_parents",
            status: "active",
            registeredAt: d.regDate,
            confirmedAfter15: false
          });
        });

        ms.familyChildrenDraft = [];
        mrConfirmBox.style.display = "none";
        mrConfirmBtn.style.display = "none";
        mrMsgEl.className = "alert-box alert-success";
        mrMsgEl.style.display = "block";
        mrMsgEl.textContent = `✅ ${U.tMain("msgMemberSaved")} (${d.regDate})`;
      });
    } else {
      const mwConfirmBox = document.getElementById("mw-confirm-box");
      const mwConfirmBtn = document.getElementById("btn-mw-confirm-final");
      const mwMsgEl = document.getElementById("mw-msg");
      const errWithdrawReq = MP.errWAll;

      function validateWithdrawFields() {
        const fn = document.getElementById("mw-fn").value.trim();
        const ln = document.getElementById("mw-ln").value.trim();
        const wDate = document.getElementById("mw-date").value.trim() || getTodayHarstadISO();
        const reason = document.getElementById("mw-reason").value.trim();
        if (!fn || !ln || !wDate || !reason) {
          return { ok: false, msg: errWithdrawReq };
        }
        return { ok: true, data: { fn, ln, wDate, reason } };
      }

      document.getElementById("member-withdraw-form").addEventListener("submit", (e) => {
        e.preventDefault();
        mwMsgEl.style.display = "none";
        const check = validateWithdrawFields();
        if (!check.ok) {
          mwConfirmBox.style.display = "none";
          mwConfirmBtn.style.display = "none";
          mwMsgEl.className = "alert-box alert-error";
          mwMsgEl.style.display = "block";
          mwMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        mwConfirmBox.style.display = "block";
        mwConfirmBox.textContent = MP.wSummary(d, maskFnrDisplay(ms.bankIdSession.fnr));
        mwConfirmBtn.style.display = "inline-flex";
      });

      mwConfirmBtn.addEventListener("click", () => {
        const check = validateWithdrawFields();
        if (!check.ok) {
          mwConfirmBox.style.display = "none";
          mwConfirmBtn.style.display = "none";
          mwMsgEl.className = "alert-box alert-error";
          mwMsgEl.style.display = "block";
          mwMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        S.withdrawMember(ms.bankIdSession.fnr, d.reason, d.wDate, d.fn, d.ln);
        mwConfirmBox.style.display = "none";
        mwConfirmBtn.style.display = "none";
        mwMsgEl.className = "alert-box alert-success";
        mwMsgEl.style.display = "block";
        mwMsgEl.textContent = `✅ ${U.tMain("msgWithdrawSaved")} (${d.wDate})`;
      });
    }
  }




  function renderMembershipModal() {
    const body = document.getElementById("membership-modal-body");
    if (!body) return;
    const s = S.get().settings || {};
    const lang = B.getLang();
    const ui = getMemPaperUi(lang);
    const isOnlineFrozen = s.membershipOnlineFrozen !== false;

    if (!ms.membershipChannel) {
      ms.membershipChannel = isOnlineFrozen ? "paper" : "online";
    }
    const activeChan = ms.membershipChannel;

    const welcomeBannerHtml = `
      <div class="mem-welcome-hero">
        <div class="mem-welcome-ico" aria-hidden="true">🤝</div>
        <div style="flex:1;min-width:0;">
          <h4>${U.escapeHtml(ui.welcomeTitle)}</h4>
          <p>${U.escapeHtml(ui.welcomeBody)}</p>
        </div>
      </div>
      <div class="alert-box alert-warn mem-dual-legal-warn" style="margin-bottom:12px;font-size:0.84rem;line-height:1.68;font-weight:700;">
        ⚖️ ${U.escapeHtml(ui.fRegNb)}
      </div>`;

    const channelTabsHtml = `
      <div class="admin-tabs mem-channel-tabs" style="margin-bottom:14px;">
        <button type="button" class="admin-tab-btn ${activeChan === "paper" ? "active" : ""}" data-mem-chan="paper">${U.escapeHtml(ui.tabPaper)}</button>
        <button type="button" class="admin-tab-btn ${activeChan === "online" ? "active" : ""}" data-mem-chan="online">
          ${U.escapeHtml(ui.tabOnline)} ${isOnlineFrozen ? `<span class="mem-frozen-pill">⏸️ ${U.escapeHtml(ui.frozenTag)}</span>` : ""}
        </button>
      </div>`;

    if (activeChan === "online") {
      if (isOnlineFrozen) {
        const defFrozen = (U.DEFAULT_MEMBERSHIP_FROZEN_NOTICE && (U.DEFAULT_MEMBERSHIP_FROZEN_NOTICE[lang] || U.DEFAULT_MEMBERSHIP_FROZEN_NOTICE.nb))
          || "Tjenesten er midlertidig deaktivert inntil de juridiske prosedyrene for tjenesten er ferdigstilt.";
        const noticeTxt = (s.membershipFrozenNotice && U.pickLang(s.membershipFrozenNotice, lang)) || defFrozen;
        body.innerHTML = `
          ${welcomeBannerHtml}
          ${channelTabsHtml}
          <div class="mem-frozen-card">
            <div class="mem-frozen-badge">⏸️ ${U.escapeHtml(ui.frozenTag)}</div>
            <h4>${U.escapeHtml(ui.frozenHead)}</h4>
            <p class="mem-frozen-msg">${U.escapeHtml(noticeTxt)}</p>
            <button type="button" class="btn btn-gold" id="btn-mem-switch-paper">${U.escapeHtml(ui.goPaperBtn)}</button>
          </div>`;
        bindMemChannelTabs(body);
        const goP = document.getElementById("btn-mem-switch-paper");
        if (goP) goP.addEventListener("click", () => {
          ms.membershipChannel = "paper";
          if (typeof trackVisitorSubSection === "function") trackVisitorSubSection("mem_paper");
          renderMembershipModal();
        });
        return;
      }
      // Electronic Membership is ACTIVE -> render existing BankID workflow cleanly below the welcome banner & channel tabs!
      body.innerHTML = `${welcomeBannerHtml}${channelTabsHtml}<div id="mem-online-host"></div>`;
      bindMemChannelTabs(body);
      const host = document.getElementById("mem-online-host");
      if (host) renderOnlineMembershipPortal(host, s);
      return;
    }

    // PAPER MEMBERSHIP CHANNEL (Download, Pre-fill Locally, & Print Official Norwegian A4 Form)
    const docKind = ms.membershipPaperDoc === "withdraw" ? "withdraw" : "register";
    const isPrefill = ms.membershipFillMode === "prefill";
    const prefillState = isPrefill ? getMemPrefillState(docKind) : null;
    const previewLang = (ms.membershipPreviewInNo || lang === "nb") ? "nb" : lang;
    const customPdfUrl = docKind === "withdraw" ? (s.membershipWithdrawPdfUrl || "") : (s.membershipPaperPdfUrl || "");

    let prefillFormHtml = "";
    if (isPrefill && docKind === "register") {
      const pf = prefillState;
      prefillFormHtml = `
        <div class="mem-prefill-box">
          <div class="alert-box alert-info" style="font-size:0.8rem;margin-bottom:10px;">${U.escapeHtml(ui.prefillPrivNote)}</div>
          <div id="mem-pf-reg-rows">
            ${pf.rows.map((r, ri) => `
              <div class="form-grid-3 mem-pf-row" data-ridx="${ri}" style="margin-bottom:6px;gap:6px;">
                <input type="text" class="form-control pf-reg-fn" data-ridx="${ri}" placeholder="${U.escapeHtml(ui.colFn)} #${ri + 1}" value="${U.escapeHtml(r.fn || "")}" />
                <input type="text" class="form-control pf-reg-ln" data-ridx="${ri}" placeholder="${U.escapeHtml(ui.colLn)}" value="${U.escapeHtml(r.ln || "")}" />
                <input type="text" class="form-control pf-reg-fnr" data-ridx="${ri}" inputmode="numeric" maxlength="11" dir="ltr" placeholder="${U.escapeHtml(ui.colFnr)}" value="${U.escapeHtml(r.fnr || "")}" />
              </div>`).join("")}
          </div>
          ${pf.rows.length < 8 ? `<button type="button" class="btn btn-outline btn-sm" id="btn-pf-add-row" style="margin-bottom:10px;">${U.escapeHtml(ui.addRowBtn)} (${pf.rows.length}/8)</button>` : ""}
          <div class="form-grid-2" style="gap:8px;">
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblAddr)}</label><input type="text" id="pf-reg-addr" class="form-control" value="${U.escapeHtml(pf.addr || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblPostnr)}</label><input type="text" id="pf-reg-postnr" class="form-control" inputmode="numeric" maxlength="4" dir="ltr" value="${U.escapeHtml(pf.postnr || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblPoststed)}</label><input type="text" id="pf-reg-poststed" class="form-control" value="${U.escapeHtml(pf.poststed || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblKommune)}</label><input type="text" id="pf-reg-kommune" class="form-control" value="${U.escapeHtml(pf.kommune || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblMob)}</label><input type="tel" id="pf-reg-mob" class="form-control" inputmode="numeric" maxlength="8" dir="ltr" value="${U.escapeHtml(pf.mob || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblEmail)}</label><input type="email" id="pf-reg-email" class="form-control" dir="ltr" value="${U.escapeHtml(pf.email || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblDate)}</label><input type="date" id="pf-reg-date" class="form-control" dir="ltr" value="${U.escapeHtml(pf.date || getTodayHarstadISO())}" /></div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-pf-clear" style="margin-top:6px;">${U.escapeHtml(ui.btnClearFields)}</button>
        </div>`;
    } else if (isPrefill && docKind === "withdraw") {
      const pf = prefillState;
      prefillFormHtml = `
        <div class="mem-prefill-box">
          <div class="alert-box alert-info" style="font-size:0.8rem;margin-bottom:10px;">${U.escapeHtml(ui.prefillPrivNote)}</div>
          <div class="form-grid-3" style="gap:8px;margin-bottom:8px;">
            <input type="text" id="pf-wd-fn" class="form-control" placeholder="${U.escapeHtml(ui.colFn)}" value="${U.escapeHtml(pf.fn || "")}" />
            <input type="text" id="pf-wd-ln" class="form-control" placeholder="${U.escapeHtml(ui.colLn)}" value="${U.escapeHtml(pf.ln || "")}" />
            <input type="text" id="pf-wd-fnr" class="form-control" inputmode="numeric" maxlength="11" dir="ltr" placeholder="${U.escapeHtml(ui.colFnr)}" value="${U.escapeHtml(pf.fnr || "")}" />
          </div>
          <div class="form-grid-2" style="gap:8px;">
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblAddr)}</label><input type="text" id="pf-wd-addr" class="form-control" value="${U.escapeHtml(pf.addr || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblPostnr)}</label><input type="text" id="pf-wd-postnr" class="form-control" inputmode="numeric" maxlength="4" dir="ltr" value="${U.escapeHtml(pf.postnr || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblPoststed)}</label><input type="text" id="pf-wd-poststed" class="form-control" value="${U.escapeHtml(pf.poststed || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblMob)}</label><input type="tel" id="pf-wd-mob" class="form-control" inputmode="numeric" maxlength="8" dir="ltr" value="${U.escapeHtml(pf.mob || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblEmail)}</label><input type="email" id="pf-wd-email" class="form-control" dir="ltr" value="${U.escapeHtml(pf.email || "")}" /></div>
            <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblDate)}</label><input type="date" id="pf-wd-date" class="form-control" dir="ltr" value="${U.escapeHtml(pf.date || getTodayHarstadISO())}" /></div>
          </div>
          <div style="font-size:0.82rem;font-weight:700;margin:8px 0 5px;">${U.escapeHtml(ui.fWdKidsHead)}</div>
          ${pf.kids.map((k, ki) => `
            <div class="form-grid-3" style="gap:6px;margin-bottom:6px;">
              <input type="text" class="form-control pf-wd-kfn" data-kidx="${ki}" placeholder="${U.escapeHtml(ui.colFn)} #${ki + 1}" value="${U.escapeHtml(k.fn || "")}" />
              <input type="text" class="form-control pf-wd-kln" data-kidx="${ki}" placeholder="${U.escapeHtml(ui.colLn)}" value="${U.escapeHtml(k.ln || "")}" />
              <input type="text" class="form-control pf-wd-kfnr" data-kidx="${ki}" inputmode="numeric" maxlength="11" dir="ltr" placeholder="${U.escapeHtml(ui.colFnr)}" value="${U.escapeHtml(k.fnr || "")}" />
            </div>`).join("")}
          ${pf.kids.length < 4 ? `<button type="button" class="btn btn-outline btn-sm" id="btn-pf-add-kid" style="margin-bottom:8px;">${U.escapeHtml(ui.addRowBtn)} (${pf.kids.length}/4)</button>` : ""}
          <div class="form-group" style="margin-bottom:6px;"><label>${U.escapeHtml(ui.lblReason)}</label><input type="text" id="pf-wd-reason" class="form-control" value="${U.escapeHtml(pf.reason || "")}" /></div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-pf-clear" style="margin-top:4px;">${U.escapeHtml(ui.btnClearFields)}</button>
        </div>`;
    }

    body.innerHTML = `
      ${welcomeBannerHtml}
      ${channelTabsHtml}

      <div class="mem-paper-toolbar">
        <div class="filter-pills" style="margin:0;">
          <button type="button" class="filter-pill ${docKind === "register" ? "active" : ""}" data-mem-pdoc="register">${U.escapeHtml(ui.docReg)}</button>
          <button type="button" class="filter-pill ${docKind === "withdraw" ? "active" : ""}" data-mem-pdoc="withdraw">${U.escapeHtml(ui.docWd)}</button>
        </div>
        <div class="filter-pills" style="margin:0;">
          <button type="button" class="filter-pill ${!isPrefill ? "active" : ""}" data-mem-fmode="blank">${U.escapeHtml(ui.modeBlank)}</button>
          <button type="button" class="filter-pill ${isPrefill ? "active" : ""}" data-mem-fmode="prefill">${U.escapeHtml(ui.modePrefill)}</button>
        </div>
      </div>

      <div class="alert-box alert-info" style="font-size:0.83rem;margin:10px 0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <span>🇳🇴 ${U.escapeHtml(ui.langRuleNote)}</span>
        ${lang !== "nb" ? `<button type="button" class="btn btn-outline btn-sm" id="btn-mem-toggle-prev-lang" style="white-space:nowrap;">${U.escapeHtml(ms.membershipPreviewInNo ? ui.togglePrevMine : ui.togglePrevNo)}</button>` : ""}
      </div>

      <div class="mem-paper-actions">
        <button type="button" class="btn btn-primary" id="btn-mem-dl-pdf">${U.escapeHtml(ui.btnDownloadPdf)}</button>
        <button type="button" class="btn btn-gold" id="btn-mem-print-a4">${U.escapeHtml(ui.btnPrintA4)}</button>
        ${customPdfUrl ? `<a href="${safeHref(customPdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.btnCustomPdf)} ↗</a>` : ""}
      </div>

      ${prefillFormHtml}

      <div id="mem-paper-preview-host">
        ${buildOnScreenFormPreviewHtml(docKind, previewLang, prefillState)}
      </div>

      <div class="alert-box alert-success" style="margin-top:12px;font-size:0.84rem;line-height:1.65;">
        <strong>${U.escapeHtml(ui.submitWhereHead)}</strong> ${U.escapeHtml(ui.submitWhereBody)}
      </div>

      <div class="mem-newcomer-strip">
        <div style="flex:1;min-width:220px;">
          <strong style="display:block;color:var(--andalus-deep);font-size:0.9rem;margin-bottom:3px;">${U.escapeHtml(ui.newcomerHead)}</strong>
          <span style="font-size:0.82rem;color:var(--ink-muted);line-height:1.55;">${U.escapeHtml(ui.newcomerBody)}</span>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-mem-go-harstad-newcomer">${U.escapeHtml(ui.btnGuide)}</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-mem-go-quran-school">${U.escapeHtml(ui.btnQuranSch)}</button>
        </div>
      </div>`;

    bindMemChannelTabs(body);

    body.querySelectorAll("[data-mem-pdoc]").forEach((b) => b.addEventListener("click", () => {
      ms.membershipPaperDoc = b.dataset.memPdoc || "register";
      if (typeof trackVisitorSubSection === "function") {
        trackVisitorSubSection(ms.membershipPaperDoc === "withdraw" ? "mem_withdraw_paper" : "mem_paper");
      }
      renderMembershipModal();
    }));

    body.querySelectorAll("[data-mem-fmode]").forEach((b) => b.addEventListener("click", () => {
      ms.membershipFillMode = b.dataset.memFmode || "blank";
      renderMembershipModal();
    }));

    const togLangBtn = document.getElementById("btn-mem-toggle-prev-lang");
    if (togLangBtn) togLangBtn.addEventListener("click", () => {
      ms.membershipPreviewInNo = !ms.membershipPreviewInNo;
      renderMembershipModal();
    });

    const refreshPreviewOnly = () => {
      const host = document.getElementById("mem-paper-preview-host");
      if (host) host.innerHTML = buildOnScreenFormPreviewHtml(docKind, previewLang, isPrefill ? getMemPrefillState(docKind) : null);
    };

    if (isPrefill && docKind === "register") {
      const pf = getMemPrefillState("register");
      body.querySelectorAll(".pf-reg-fn").forEach((inp) => inp.addEventListener("input", () => { pf.rows[Number(inp.dataset.ridx)].fn = inp.value; refreshPreviewOnly(); }));
      body.querySelectorAll(".pf-reg-ln").forEach((inp) => inp.addEventListener("input", () => { pf.rows[Number(inp.dataset.ridx)].ln = inp.value; refreshPreviewOnly(); }));
      body.querySelectorAll(".pf-reg-fnr").forEach((inp) => inp.addEventListener("input", () => { pf.rows[Number(inp.dataset.ridx)].fnr = inp.value.replace(/\D/g, "").slice(0, 11); refreshPreviewOnly(); }));
      document.getElementById("btn-pf-add-row")?.addEventListener("click", () => { if (pf.rows.length < 8) { pf.rows.push({ fn: "", ln: "", fnr: "" }); renderMembershipModal(); } });
      const bindField = (id, key, digitsOnly) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("input", () => { pf[key] = digitsOnly ? el.value.replace(/\D/g, "") : el.value; refreshPreviewOnly(); });
      };
      bindField("pf-reg-addr", "addr", false);
      bindField("pf-reg-postnr", "postnr", true);
      bindField("pf-reg-poststed", "poststed", false);
      bindField("pf-reg-kommune", "kommune", false);
      bindField("pf-reg-mob", "mob", true);
      bindField("pf-reg-email", "email", false);
      bindField("pf-reg-date", "date", false);
      document.getElementById("btn-pf-clear")?.addEventListener("click", () => { ms.paperPrefillReg = null; renderMembershipModal(); });
    } else if (isPrefill && docKind === "withdraw") {
      const pf = getMemPrefillState("withdraw");
      const bindW = (id, key, digitsOnly) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("input", () => { pf[key] = digitsOnly ? el.value.replace(/\D/g, "") : el.value; refreshPreviewOnly(); });
      };
      bindW("pf-wd-fn", "fn", false); bindW("pf-wd-ln", "ln", false); bindW("pf-wd-fnr", "fnr", true);
      bindW("pf-wd-addr", "addr", false); bindW("pf-wd-postnr", "postnr", true); bindW("pf-wd-poststed", "poststed", false);
      bindW("pf-wd-mob", "mob", true); bindW("pf-wd-email", "email", false); bindW("pf-wd-date", "date", false); bindW("pf-wd-reason", "reason", false);
      body.querySelectorAll(".pf-wd-kfn").forEach((inp) => inp.addEventListener("input", () => { pf.kids[Number(inp.dataset.kidx)].fn = inp.value; refreshPreviewOnly(); }));
      body.querySelectorAll(".pf-wd-kln").forEach((inp) => inp.addEventListener("input", () => { pf.kids[Number(inp.dataset.kidx)].ln = inp.value; refreshPreviewOnly(); }));
      body.querySelectorAll(".pf-wd-kfnr").forEach((inp) => inp.addEventListener("input", () => { pf.kids[Number(inp.dataset.kidx)].fnr = inp.value.replace(/\D/g, "").slice(0, 11); refreshPreviewOnly(); }));
      document.getElementById("btn-pf-add-kid")?.addEventListener("click", () => { if (pf.kids.length < 4) { pf.kids.push({ fn: "", ln: "", fnr: "" }); renderMembershipModal(); } });
      document.getElementById("btn-pf-clear")?.addEventListener("click", () => { ms.paperPrefillWd = null; renderMembershipModal(); });
    }

    document.getElementById("btn-mem-dl-pdf")?.addEventListener("click", async () => {
      await downloadOrPrintNorwegianForm(docKind, "pdf", isPrefill ? getMemPrefillState(docKind) : null, isPrefill ? "" : customPdfUrl);
    });
    document.getElementById("btn-mem-print-a4")?.addEventListener("click", async () => {
      await downloadOrPrintNorwegianForm(docKind, "print", isPrefill ? getMemPrefillState(docKind) : null, "");
    });
    document.getElementById("btn-mem-go-harstad-newcomer")?.addEventListener("click", () => {
      if (typeof openHarstadGuide === "function") openHarstadGuide("newcomer");
    });
    document.getElementById("btn-mem-go-quran-school")?.addEventListener("click", () => {
      if (typeof openQuranSchool === "function") openQuranSchool();
    });
  }

  function bindMemChannelTabs(scopeEl) {
    scopeEl.querySelectorAll("[data-mem-chan]").forEach((btn) => btn.addEventListener("click", () => {
      ms.membershipChannel = btn.dataset.memChan || "paper";
      if (typeof trackVisitorSubSection === "function") {
        trackVisitorSubSection(ms.membershipChannel === "online" ? "mem_online" : "mem_paper");
      }
      renderMembershipModal();
    }));
  }

  const RECURRING_UI = {
    nb: {
      tabRec: "🔄 Fast månedlig giver",
      tabOne: "💛 Engangsdonasjon & kampanjer",
      heroTitle: "Bli fast månedlig giver (Faste gaver)",
      heroDesc: "Et fast månedlig bidrag gir Nor Kultursenter Harstad forutsigbarhet til å dekke drift, oppvarming, Koranskolen og fellesskapsaktiviteter hele året.",
      chooseAmt: "Velg månedlig beløp (NOK):",
      customAmtPh: "Eget beløp (NOK)",
      choosePurpose: "Velg formål:",
      purposes: { mosque: "Moskeen & generell drift", quran: "Koranskolen & barn/ungdom", relief: "Sosial støtte & fellesskap" },
      bankHead: "🏦 Alternativ 1: Fast bankoverføring / AvtaleGiro (0 % gebyr – klar nå)",
      lblAcc: "Kontonummer", lblAmt: "Månedlig beløp", lblMsg: "Melding / Referanse", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Slik oppretter du i nettbanken din (SpareBank 1 Nord-Norge, DNB m.fl.) på 1 minutt:\n1. Åpne «Fast betaling» eller «Ny overføring» i mobilbanken.\n2. Lim inn kontonummeret, beløpet og meldingen over.\n3. Velg gjentakelse «Månedlig» og bekreft med BankID.",
      vippsHead: "📱 Alternativ 2: Vipps Faste Betalinger (månedlig trekk)",
      vippsBtnLive: "Start fast avtale med Vipps ↗",
      vippsBtnLink: "Åpne Vipps fast giver-side ↗",
      vippsNotActive: "Vipps Faste Betalinger aktiveres direkte her så snart Vipps-avtalen er koblet til. Du kan bruke Vipps-nummeret nedenfor eller fast bankoverføring i dag.",
      vippsBusy: "⏳ Kobler til Vipps...",
      vippsErr: "Kunne ikke starte Vipps-avtale akkurat nå. Prøv fast bankoverføring eller prøv igjen senere.",
      taxNote: "🧾 Skattefradrag: Gaver fra kr 500 i året gir rett til skattefradrag etter gjeldende regler når fødselsnummer oppgis.",
      pledgeToggle: "✍️ Registrer deg som fast giver hos senteret (valgfritt)",
      pledgeDesc: "La styret vite at du har satt opp fast månedlig gave (lagres lokalt/konfidensielt for oversikt).",
      pledgeName: "Fullt navn *", pledgePhone: "Telefon / E-post *", pledgeBtn: "Registrer fast giver-avtale",
      pledgeOk: "✅ Tusen takk! Din faste giver-registrering er mottatt. Måtte Allah belønne deg rikelig."
    },
    en: {
      tabRec: "🔄 Monthly Recurring Donor",
      tabOne: "💛 One-Time Donation & Campaigns",
      heroTitle: "Become a Monthly Recurring Donor (Faste gaver)",
      heroDesc: "A regular monthly contribution gives Nor Kultursenter Harstad stable funding for mosque upkeep, heating, the Quran School, and community activities year-round.",
      chooseAmt: "Choose monthly amount (NOK):",
      customAmtPh: "Custom amount (NOK)",
      choosePurpose: "Select purpose:",
      purposes: { mosque: "Mosque & General Upkeep", quran: "Quran School & Youth", relief: "Social Relief & Community" },
      bankHead: "🏦 Option 1: Monthly Bank Standing Order / AvtaleGiro (0% fees – Ready Now)",
      lblAcc: "Bank Account", lblAmt: "Monthly Amount", lblMsg: "Payment Reference", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Set up in your Norwegian bank app (SpareBank 1 Nord-Norge, DNB, etc.) in 1 minute:\n1. Open “Fast betaling” (Standing Order) in your banking app.\n2. Paste the account number, monthly amount, and message above.\n3. Select “Monthly” frequency and confirm with BankID.",
      vippsHead: "📱 Option 2: Vipps Recurring Payments (Vipps Faste Betalinger)",
      vippsBtnLive: "Start Monthly Vipps Agreement ↗",
      vippsBtnLink: "Open Vipps Monthly Donor Link ↗",
      vippsNotActive: "Direct Vipps Recurring checkout will go live once the center's Vipps Recurring API is linked. You can use the Vipps number below or a monthly bank standing order today.",
      vippsBusy: "⏳ Connecting to Vipps...",
      vippsErr: "Could not start Vipps Recurring right now. Please use Bank Standing Order or try again.",
      taxNote: "🧾 Tax Deduction: Donations of 500 NOK or more per year qualify for Norwegian tax deduction (Skattefradrag) when your national ID is registered.",
      pledgeToggle: "✍️ Register your monthly pledge with the center (optional)",
      pledgeDesc: "Let the center track expected monthly support (stored confidentially).",
      pledgeName: "Full Name *", pledgePhone: "Phone or Email *", pledgeBtn: "Save Monthly Pledge",
      pledgeOk: "✅ Thank you! Your monthly donor pledge has been recorded. May Allah reward you abundantly."
    },
    ar: {
      tabRec: "🔄 التبرع الشهري الثابت (Faste gaver)",
      tabOne: "💛 تبرع لمرة واحدة والحملات",
      heroTitle: "كن متبرعاً شهرياً ثابتاً للمركز (الصدقة الجارية المستمرة)",
      heroDesc: "أحب الأعمال إلى الله أدومها وإن قلّ؛ تبرعك الشهري الثابت يمنح مركز نور الثقافي بهارستاد استقراراً لتغطية الإيجار والتدفئة ومدرسة القرآن وأنشطة الجالية طوال العام.",
      chooseAmt: "اختر قيمة التبرع الشهري (NOK):",
      customAmtPh: "مبلغ آخر (NOK)",
      choosePurpose: "اختر جهة الصرف:",
      purposes: { mosque: "المسجد والمصاريف التشغيلية العامة", quran: "مدرسة القرآن وأنشطة الأطفال والشباب", relief: "صندوق التكافل والإفطار الأسري" },
      bankHead: "🏦 الخيار الأول: التحويل البنكي الشهري التلقائي (Fast betaling / AvtaleGiro) — يعمل فوراً بدون عمولات",
      lblAcc: "رقم الحساب البنكي", lblAmt: "المبلغ الشهري", lblMsg: "رسالة التحويل (Melding)", lblKid: "رقم KID (إن وُجد)",
      bankSteps: "طريقة التفعيل في تطبيق بنكك النرويجي (SpareBank 1 Nord-Norge أو DNB وغيرها) خلال دقيقة واحدة:\n1. افتح خيار «Fast betaling» (دفع شهري ثابت) في تطبيق البنك.\n2. انسخ والصق رقم الحساب والمبلغ الشهري ورسالة التحويل أعلاه.\n3. اختر التكرار «Månedlig» (شهرياً) وأكّد عبر BankID.",
      vippsHead: "📱 الخيار الثاني: الاشتراك الشهري عبر Vipps (Vipps Faste Betalinger)",
      vippsBtnLive: "تفعيل الاشتراك الشهري عبر Vipps ↗",
      vippsBtnLink: "فتح رابط الاشتراك الشهري في Vipps ↗",
      vippsNotActive: "تم تجهيز البنية التقنية لـ Vipps Faste Betalinger بالكامل، وسيُفعّل الزر المباشر فور ربط مفاتيح Vipps من لوحة التحكم. يمكنك حالياً استخدام التحويل البنكي الشهري (بدون أي عمولة) أو رقم Vipps أدناه.",
      vippsBusy: "⏳ جارٍ الاتصال ببوابة Vipps...",
      vippsErr: "تعذّر بدء اشتراك Vipps الآن؛ يمكنك استخدام التحويل البنكي الشهري أو المحاولة لاحقاً.",
      taxNote: "🧾 الإعفاء الضريبي (Skattefradrag): التبرعات ابتداءً من 500 كرونة سنوياً مؤهلة للخصم الضريبي وفق قواعد Skatteetaten عند تزويد المركز بالرقم الوطني.",
      pledgeToggle: "✍️ تسجيل تعهّد متبرع شهري لدى إدارة المركز (اختياري)",
      pledgeDesc: "إشعار اختياري لإدارة المركز بضبطك للتحويل الشهري لمتابعة الاستدامة المالية (يُحفظ بسرّية).",
      pledgeName: "الاسم الكامل *", pledgePhone: "رقم الهاتف أو البريد الإلكتروني *", pledgeBtn: "تسجيل تعهّد التبرع الشهري",
      pledgeOk: "✅ جزاكم الله خيراً! تم تسجيل تعهّدكم بالتبرع الشهري بنجاح."
    },
    ur: {
      tabRec: "🔄 ماہانہ مستقل عطیہ (Faste gaver)",
      tabOne: "💛 یک وقتی عطیہ اور مہمات",
      heroTitle: "ماہانہ مستقل عطیہ دہندہ بنیں",
      heroDesc: "آپ کا مستقل ماہانہ تعاون ہارسٹاڈ میں مسجد، قرآن اسکول اور کمیونٹی کی سرگرمیوں کو پورا سال مستحکم رکھتا ہے۔",
      chooseAmt: "ماہانہ رقم منتخب کریں (NOK):",
      customAmtPh: "مخصوص رقم (NOK)",
      choosePurpose: "مقصد منتخب کریں:",
      purposes: { mosque: "مسجد اور عمومی اخراجات", quran: "قرآن اسکول اور نوجوان", relief: "سماجی امداد اور افطار" },
      bankHead: "🏦 طریقہ 1: ماہانہ بینک ٹرانسفر (Fast betaling / AvtaleGiro — 0% فیس)",
      lblAcc: "بینک اکاؤنٹ", lblAmt: "ماہانہ رقم", lblMsg: "حوالہ پیغام", lblKid: "KID نمبر",
      bankSteps: "اپنی نارویجن بینک ایپ میں 1 منٹ میں سیٹ کریں:\n1. «Fast betaling» کھولیں۔\n2. اوپر دیا گیا اکاؤنٹ، رقم اور پیغام کاپی پیسٹ کریں۔\n3. «Månedlig» (ماہانہ) منتخب کر کے BankID سے تصدیق کریں۔",
      vippsHead: "📱 طریقہ 2: Vipps ماہانہ ادائیگی (Vipps Faste Betalinger)",
      vippsBtnLive: "Vipps ماہانہ معاہدہ شروع کریں ↗",
      vippsBtnLink: "Vipps ماہانہ لنک کھولیں ↗",
      vippsNotActive: "Vipps Recurring API جڑنے کے بعد یہاں سے براہِ راست فعال ہو جائے گا۔ فی الحال بینک ٹرانسفر یا نیچے Vipps نمبر استعمال کریں۔",
      vippsBusy: "⏳ Vipps سے رابطہ ہو رہا ہے...",
      vippsErr: "ابھی Vipps شروع نہیں ہو سکا۔",
      taxNote: "🧾 ٹیکس رعایت (Skattefradrag): سالانہ 500 NOK یا زائد عطیہ پر ٹیکس چھوٹ ملتی ہے۔",
      pledgeToggle: "✍️ مرکز کے پاس اپنا ماہانہ عہد درج کریں (اختیاری)",
      pledgeDesc: "انتظامیہ کی آگاہی کے لیے خفیہ اندراج۔",
      pledgeName: "مکمل نام *", pledgePhone: "فون یا ای میل *", pledgeBtn: "ماہانہ عہد محفوظ کریں",
      pledgeOk: "✅ جزاک اللہ خیر! آپ کا ماہانہ عہد محفوظ ہو گیا۔"
    },
    fa: {
      tabRec: "🔄 کمک ماهانه ثابت (Faste gaver)",
      tabOne: "💛 کمک یک‌باره و کمپاین‌ها",
      heroTitle: "حامی ماهانه ثابت مرکز شوید (صدقه جاریه مستمر)",
      heroDesc: "کمک ماهانه ثابت شما ثبات مالی مرکز فرهنگی نور هارستاد را برای مصارف مسجد، گرمایش، مکتب قرآن و فعالیت‌های اجتماعی در طول سال تضمین می‌کند.",
      chooseAmt: "مبلغ ماهانه را انتخاب کنید (NOK):",
      customAmtPh: "مبلغ دلخواه (NOK)",
      choosePurpose: "انتخاب هدف مصرف:",
      purposes: { mosque: "مسجد و مصارف عمومی مرکز", quran: "مکتب قرآن و جوانان", relief: "صندوق کمک اجتماعی و افطار" },
      bankHead: "🏦 گزینه ۱: انتقال بانکی ماهانه (Fast betaling / AvtaleGiro — بدون کارمزد)",
      lblAcc: "شماره حساب بانکی", lblAmt: "مبلغ ماهانه", lblMsg: "پیام انتقال (Melding)", lblKid: "شماره KID",
      bankSteps: "در اپلیکیشن بانک ناروی خود در ۱ دقیقه تنظیم کنید:\n1. بخش «Fast betaling» را باز کنید.\n2. شماره حساب، مبلغ و پیام بالا را کاپی و پیست کنید.\n3. تکرار «Månedlig» (ماهانه) را انتخاب و با BankID تأیید نمایید.",
      vippsHead: "📱 گزینه ۲: پرداخت ماهانه Vipps (Vipps Faste Betalinger)",
      vippsBtnLive: "شروع اشتراک ماهانه با Vipps ↗",
      vippsBtnLink: "باز کردن صفحه حمایت ماهانه Vipps ↗",
      vippsNotActive: "به‌محض اتصال درگاه Vipps Recurring این گزینه مستقیم فعال می‌شود؛ هم‌اکنون می‌توانید از انتقال بانکی ماهانه یا شماره Vipps زیر استفاده کنید.",
      vippsBusy: "⏳ در حال اتصال به Vipps...",
      vippsErr: "شروع Vipps اکنون ممکن نشد؛ از انتقال بانکی ماهانه استفاده کنید.",
      taxNote: "🧾 کسر مالیات (Skattefradrag): کمک‌های از ۵۰۰ کرون در سال مشمول تخفیف مالیاتی هستند.",
      pledgeToggle: "✍️ ثبت تعهد حامی ماهانه نزد مدیریت مرکز (اختیاری)",
      pledgeDesc: "برای اطلاع مدیریت جهت برنامه‌ریزی مالی (به‌صورت محرمانه ذخیره می‌شود).",
      pledgeName: "نام کامل *", pledgePhone: "تیلفون یا ایمیل *", pledgeBtn: "ثبت تعهد ماهانه",
      pledgeOk: "✅ جزاکم الله خیراً! تعهد حمایت ماهانه شما با موفقیت ثبت شد."
    },
    ps: {
      tabRec: "🔄 میاشتنۍ دوامداره مرسته (Faste gaver)",
      tabOne: "💛 یو ځلي مرسته او کمپاینونه",
      heroTitle: "د مرکز میاشتنی دوامداره ملاتړی شئ (صدقه جاریه)",
      heroDesc: "ستاسو میاشتنۍ مرسته د هارسټاد نور کلتوري مرکز ته د جومات، تودوخې، قرآن مدرسې او ټولنیزو پروګرامونو لپاره کلنۍ ثبات ورکوي.",
      chooseAmt: "میاشتنۍ اندازه وټاکئ (NOK):",
      customAmtPh: "بله اندازه (NOK)",
      choosePurpose: "موخه وټاکئ:",
      purposes: { mosque: "جومات او عمومي لګښتونه", quran: "د قرآن مدرسه او ځوانان", relief: "ټولنیزه مرسته او روژه مات" },
      bankHead: "🏦 لومړۍ لاره: میاشتنی بانکي انتقال (Fast betaling — بې له فیسه)",
      lblAcc: "بانکي حساب", lblAmt: "میاشتنۍ اندازه", lblMsg: "د انتقال پیغام (Melding)", lblKid: "KID شمېره",
      bankSteps: "په خپل نارویژي بانکي اپلیکیشن کې په ۱ دقیقه کې تنظیم کړئ:\n1. «Fast betaling» پرانیزئ.\n2. پورته بانکي حساب، اندازه او پیغام کاپي او پیسټ کړئ.\n3. «Månedlig» (میاشتنی) وټاکئ او په BankID یې تایید کړئ.",
      vippsHead: "📱 دویمه لاره: د Vipps میاشتنی تړون (Vipps Faste Betalinger)",
      vippsBtnLive: "د Vipps میاشتنی تړون پیل کړئ ↗",
      vippsBtnLink: "د Vipps میاشتنۍ پاڼه پرانیزئ ↗",
      vippsNotActive: "د Vipps Recurring تر نښلولو پورې تاسو کولی شئ نن له بانکي میاشتني انتقال یا لاندې Vipps شمېرې څخه کار واخلئ.",
      vippsBusy: "⏳ له Vipps سره نښلول کېږي...",
      vippsErr: "اوس مهال Vipps پیل نه شو؛ بانکي انتقال وکاروئ.",
      taxNote: "🧾 د مالیې تخفیف (Skattefradrag): په کال کې له ۵۰۰ کرون څخه پورته مرستې د مالیې معافیت لري.",
      pledgeToggle: "✍️ له مرکز سره خپله میاشتنۍ ژمنه ثبت کړئ (اختیاري)",
      pledgeDesc: "د ادارې د خبرتیا لپاره په محرم ډول ثبتېږي.",
      pledgeName: "بشپړ نوم *", pledgePhone: "ټیلیفون یا برېښنالیک *", pledgeBtn: "میاشتنۍ ژمنه ثبت کړئ",
      pledgeOk: "✅ جزاکم الله خیراً! ستاسو میاشتنۍ ژمنه په بریالیتوب سره ثبت شوه."
    },
    so: {
      tabRec: "🔄 Tabaruc Billeed Joogto ah",
      tabOne: "💛 Tabaruc Hal Mar ah & Ololayaal",
      heroTitle: "Noqo Taageere Billeed Joogto ah (Faste gaver)",
      heroDesc: "Tabaruca billeedka ah wuxuu Nor Kultursenter Harstad siiyaa xasillooni dhaqaale oo sanadka oo dhan ah.",
      chooseAmt: "Dooro qaddarka bisha (NOK):",
      customAmtPh: "Qaddar kale (NOK)",
      choosePurpose: "Dooro ujeeddada:",
      purposes: { mosque: "Masjidka & hawlaha guud", quran: "Dugsiga Quraanka & dhallinyarada", relief: "Taageerada bulshada" },
      bankHead: "🏦 Habka 1aad: Xawaaladda Bangiga Billeedka (Fast betaling — 0% kharash)",
      lblAcc: "Koontada Bangiga", lblAmt: "Qaddarka Bisha", lblMsg: "Fariinta / Tixraaca", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Ku samee abka bangigaaga 1 daqiiqo:\n1. Fur «Fast betaling».\n2. Koobiyeey oo geli koontada, qaddarka iyo fariinta.\n3. Dooro «Månedlig» oo ku xaqiiji BankID.",
      vippsHead: "📱 Habka 2aad: Vipps Faste Betalinger (Billeed)",
      vippsBtnLive: "Bilow heshiiska Vipps ↗",
      vippsBtnLink: "Fur linkiga Vipps ↗",
      vippsNotActive: "Vipps Faste Betalinger halkan ayuu ka shaqayn doonaa marka la xiro API-ga. Hadda isticmaal bangiga ama lambarka Vipps.",
      vippsBusy: "⏳ Waxaa lagu xirmayaa Vipps...",
      vippsErr: "Vipps hadda ma furmin; fadlan isticmaal bangiga.",
      taxNote: "🧾 Canshuur-dhaafka (Skattefradrag): Tabaruca ka bilowda 500 NOK sanadkii wuxuu xaq u leeyahay canshuur-dhaaf.",
      pledgeToggle: "✍️ Diiwaangeli ballanqaadkaaga billeedka (ikhtiyaari)",
      pledgeDesc: "Si guddiga xaruntu u ogaado taageeradaada.",
      pledgeName: "Magaca oo buuxa *", pledgePhone: "Telefoon / Iimayl *", pledgeBtn: "Kaydi ballanqaadka",
      pledgeOk: "✅ Mahadsanid! Ballanqaadkaaga billeedka waa la diiwaangeliyay."
    },
    tr: {
      tabRec: "🔄 Aylık Düzenli Bağış",
      tabOne: "💛 Tek Seferlik Bağış & Kampanyalar",
      heroTitle: "Aylık Düzenli Bağışçı Olun (Faste gaver)",
      heroDesc: "Düzenli aylık katkınız, Nor Kultursenter Harstad'ın cami giderleri, ısınma, Kur'an Okulu ve toplum faaliyetleri için yıl boyu istikrar sağlar.",
      chooseAmt: "Aylık tutar seçin (NOK):",
      customAmtPh: "Diğer tutar (NOK)",
      choosePurpose: "Amaç seçin:",
      purposes: { mosque: "Cami & Genel Giderler", quran: "Kur'an Okulu & Gençlik", relief: "Sosyal Yardımlaşma" },
      bankHead: "🏦 Seçenek 1: Banka Otomatik Ödeme / AvtaleGiro (%0 komisyon – Hemen Hazır)",
      lblAcc: "Hesap Numarası", lblAmt: "Aylık Tutar", lblMsg: "Açıklama (Melding)", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Norveç banka uygulamanızda 1 dakikada kurun:\n1. «Fast betaling» menüsünü açın.\n2. Yukarıdaki hesap no, tutar ve açıklamayı yapıştırın.\n3. «Månedlig» (Aylık) seçip BankID ile onaylayın.",
      vippsHead: "📱 Seçenek 2: Vipps Düzenli Ödeme (Vipps Faste Betalinger)",
      vippsBtnLive: "Vipps Aylık Aboneliği Başlat ↗",
      vippsBtnLink: "Vipps Aylık Bağış Sayfasını Aç ↗",
      vippsNotActive: "Vipps Recurring API bağlantısı tamamlandığında doğrudan buradan aktif olacaktır. Bugün komisyonsuz banka talimatı veya aşağıdaki Vipps numarasını kullanabilirsiniz.",
      vippsBusy: "⏳ Vipps'e bağlanılıyor...",
      vippsErr: "Vipps şu anda başlatılamadı; banka talimatını kullanabilirsiniz.",
      taxNote: "🧾 Vergi İndirimi (Skattefradrag): Yıllık 500 NOK ve üzeri bağışlar vergi indirimine tabidir.",
      pledgeToggle: "✍️ Aylık bağış taahhüdünüzü merkeze bildirin (isteğe bağlı)",
      pledgeDesc: "Yönetimin aylık bütçe planlaması için gizli kayıt.",
      pledgeName: "Ad Soyad *", pledgePhone: "Telefon veya E-posta *", pledgeBtn: "Aylık Taahhüdü Kaydet",
      pledgeOk: "✅ Teşekkürler! Aylık bağış taahhüdünüz kaydedildi."
    },
    ku: {
      tabRec: "🔄 Bexşa Mehane ya Sabît",
      tabOne: "💛 Bexşa Yek-Carî & Kampanya",
      heroTitle: "Bibe Bexşkarê Mehane yê Sabît (Faste gaver)",
      heroDesc: "Alîkariya te ya mehane ya sabît ji bo mizgeft, germkirin, Dibistana Quranê û çalakiyên Nor Kultursenter Harstad aramiyê peyda dike.",
      chooseAmt: "Mîqdara mehane hilbijêre (NOK):",
      customAmtPh: "Mîqdareke din (NOK)",
      choosePurpose: "Armancê hilbijêre:",
      purposes: { mosque: "Mizgeft & Xizmetên Giştî", quran: "Dibistana Quranê & Ciwan", relief: "Alîkariya Civakî" },
      bankHead: "🏦 Rêya 1em: Veguhestina Bankê ya Mehane (Fast betaling — 0% komîsyon)",
      lblAcc: "Hejmara Hesabê", lblAmt: "Mîqdara Mehane", lblMsg: "Peyam (Melding)", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Di sepana bankê ya Norwêcê de di 1 deqîqeyê de saz bike:\n1. «Fast betaling» veke.\n2. Hejmara hesabê, mîqdar û peyamê kopî bike.\n3. «Månedlig» (Mehane) hilbijêre û bi BankID piştrast bike.",
      vippsHead: "📱 Rêya 2em: Vipps Faste Betalinger (Mehane)",
      vippsBtnLive: "Peymana Vipps a Mehane Dest Pê Bike ↗",
      vippsBtnLink: "Girêdana Vipps a Mehane Veke ↗",
      vippsNotActive: "Dema Vipps Recurring API were girêdan dê li vir rasterast bixebite. Îro tu dikarî veguhestina bankê ya mehane bikar bînî.",
      vippsBusy: "⏳ Bi Vipps re tê girêdan...",
      vippsErr: "Niha Vipps venebû; tu dikarî veguhestina bankê bikar bînî.",
      taxNote: "🧾 Kêmkirina Bacê (Skattefradrag): Bexşên ji 500 NOK salane mafê kêmkirina bacê hene.",
      pledgeToggle: "✍️ Soza xwe ya mehane li cem navendê tomar bike (bijarte)",
      pledgeDesc: "Ji bo plansaziya rêveberiyê bi nepenî tê parastin.",
      pledgeName: "Navê Temam *", pledgePhone: "Telefon an E-name *", pledgeBtn: "Soza Mehane Tomar bike",
      pledgeOk: "✅ Spas! Soza te ya bexşa mehane hat tomarkirin."
    }
  };

  const ZAKAT_PREFILL_BANNER_9 = {
    nb: (amt, kind) => `⚖️ Beregnet ${kind === "fitr" ? "Zakat al-Fitr" : "Zakat al-Mal"}: ${amt} NOK — bruk Vipps eller bankkonto nedenfor og merk betalingen «Zakat».`,
    en: (amt, kind) => `⚖️ Calculated ${kind === "fitr" ? "Zakat al-Fitr" : "Zakat al-Mal"}: ${amt} NOK — pay via Vipps or bank account below and write "Zakat" as message.`,
    ar: (amt, kind) => `⚖️ مبلغ ${kind === "fitr" ? "زكاة الفطر" : "زكاة المال"} المحسوب: ${amt} NOK — يمكنك الدفع عبر Vipps أو الحساب البنكي أدناه مع كتابة «Zakat» في خانة الرسالة.`,
    ur: (amt, kind) => `⚖️ حساب شدہ ${kind === "fitr" ? "صدقہ فطر" : "زکوٰۃ المال"}: ${amt} NOK — نیچے Vipps یا بینک کے ذریعے ادا کریں اور «Zakat» لکھیں۔`,
    fa: (amt, kind) => `⚖️ مبلغ محاسبه‌شده ${kind === "fitr" ? "زکات فطر" : "زکات مال"}: ${amt} NOK — از طریق Vipps یا حساب بانکی زیر پرداخت کرده و «Zakat» بنویسید.`,
    ps: (amt, kind) => `⚖️ محاسبه شوې ${kind === "fitr" ? "د فطر زکات" : "د مال زکات"}: ${amt} NOK — د Vipps یا بانکي حساب له لارې یې ورکړئ او «Zakat» ولیکئ.`,
    so: (amt, kind) => `⚖️ Qaddarka ${kind === "fitr" ? "Zakat al-Fitr" : "Zakat al-Mal"}: ${amt} NOK — ku bixi Vipps ama bangiga hoose adigoo qoraya "Zakat".`,
    tr: (amt, kind) => `⚖️ Hesaplanan ${kind === "fitr" ? "Fitre" : "Zekat"}: ${amt} NOK — aşağıdaki Vipps veya banka hesabıyla ödeyip açıklamaya "Zakat" yazın.`,
    ku: (amt, kind) => `⚖️ Mîqdara ${kind === "fitr" ? "Zekata Fitrê" : "Zekata Mal"}: ${amt} NOK — bi Vipps an hesabê bankê bidin û "Zakat" binivîsin.`
  };

  function renderDonateModal() {
    const body = document.getElementById("donate-modal-body");
    if (!body) return;
    const s = S.get().settings || {};
    const visDon = (S.get().visibility) || {};
    const recCfg = s.recurringDonation || { enabled: true, amounts: [100, 200, 300, 500], vippsRecurringUrl: "", vippsRecurringApiUrl: "", avtaleGiroKid: "", taxDeductibleEnabled: false };
    const showRecurring = visDon.donationRecurring !== false && recCfg.enabled !== false;
    if (!showRecurring && ms.donateActiveTab === "recurring") ms.donateActiveTab = "onetime";

    const rui = typeof mergeUiWithCms === "function" ? mergeUiWithCms("donateRecurring", RECURRING_UI[B.getLang()] || RECURRING_UI.nb, B.getLang()) : (RECURRING_UI[B.getLang()] || RECURRING_UI.nb);
    const vippsCode = (s.vippsCode || "").trim();
    const isVippsUrl = /^(https?:|vipps:)/i.test(vippsCode);
    const VIPPS_EXTRA_I18N = {
      nb: { code: "Vipps-kode / lenke:", open: "Åpne i Vipps ↗", campHead: "🎯 Aktive innsamlingskampanjer", raisedLbl: "Innsamlet", goalLbl: "Mål", zakatCta: "⚖️ Beregn Zakat & Zakat al-Fitr (NOK)" },
      en: { code: "Vipps Code / Link:", open: "Open in Vipps ↗", campHead: "🎯 Active Fundraising Campaigns", raisedLbl: "Raised", goalLbl: "Goal", zakatCta: "⚖️ Calculate Zakat & Zakat al-Fitr (NOK)" },
      ar: { code: "كود / رابط Vipps:", open: "فتح في Vipps ↗", campHead: "🎯 حملات ومشاريع التبرع الحالية", raisedLbl: "تم جمع", goalLbl: "الهدف", zakatCta: "⚖️ افتح حاسبة الزكاة وزكاة الفطر (NOK)" },
      ur: { code: "Vipps کوڈ / لنک:", open: "Vipps میں کھولیں ↗", campHead: "🎯 جاری عطیات مہمات", raisedLbl: "جمع شدہ", goalLbl: "ہدف", zakatCta: "⚖️ زکوٰۃ اور فطرانہ کیلکولیٹر کھولیں" },
      fa: { code: "کد / لینک Vipps:", open: "باز کردن در Vipps ↗", campHead: "🎯 کمپاین‌های فعال کمک مالی", raisedLbl: "جمع‌آوری‌شده", goalLbl: "هدف", zakatCta: "⚖️ ماشین‌حساب زکات و فطر (NOK)" },
      ps: { code: "د Vipps کوډ / لینک:", open: "په Vipps کې پرانیزئ ↗", campHead: "🎯 د مرستو روانې هڅې", raisedLbl: "راټول شوي", goalLbl: "موخه", zakatCta: "⚖️ د زکات او سرسایې محاسبه (NOK)" },
      so: { code: "Koodhka / Linkiga Vipps:", open: "Ku fur Vipps ↗", campHead: "🎯 Ololayaasha Tabaruca ee Socda", raisedLbl: "La ururiyay", goalLbl: "Hadafka", zakatCta: "⚖️ Xisaabi Zakada & Zakaatul Fidriga" },
      tr: { code: "Vipps Kodu / Bağlantısı:", open: "Vipps'te Aç ↗", campHead: "🎯 Aktif Bağış Kampanyaları", raisedLbl: "Toplanan", goalLbl: "Hedef", zakatCta: "⚖️ Zekât & Fitre Hesaplayıcıyı Aç (NOK)" },
      ku: { code: "Koda / Girêdana Vipps:", open: "Li Vipps Veke ↗", campHead: "🎯 Kampanyayên Bexşê yên Çalak", raisedLbl: "Komkirî", goalLbl: "Armanc", zakatCta: "⚖️ Hesabkerê Zekat û Fitrê Veke (NOK)" }
    };
    const vx = VIPPS_EXTRA_I18N[B.getLang()] || VIPPS_EXTRA_I18N.nb;

    const topTabsHtml = showRecurring ? `
      <div class="admin-tabs" style="margin-bottom:14px;">
        <button type="button" class="admin-tab-btn ${ms.donateActiveTab === "recurring" ? "active" : ""}" data-donate-tab="recurring">${U.escapeHtml(rui.tabRec)}</button>
        <button type="button" class="admin-tab-btn ${ms.donateActiveTab === "onetime" ? "active" : ""}" data-donate-tab="onetime">${U.escapeHtml(rui.tabOne)}</button>
      </div>` : "";

    if (showRecurring && ms.donateActiveTab === "recurring") {
      const presetAmts = (Array.isArray(recCfg.amounts) && recCfg.amounts.length) ? recCfg.amounts : [100, 200, 300, 500];
      const bankAcc = s.bankAccount || "4750.00.00000";
      const purposeText = (rui.purposes && rui.purposes[ms.recurringPurposeKey]) || "Moské";
      const refMessage = `Fast giver – ${ms.recurringPurposeKey === "quran" ? "Koranskolen" : (ms.recurringPurposeKey === "relief" ? "Sosial stotte" : "Nor Kultursenter")}`;

      body.innerHTML = `
        ${topTabsHtml}
        <div class="rec-hero-box">
          <h4>🔄 ${U.escapeHtml(rui.heroTitle)}</h4>
          <p>${U.escapeHtml(rui.heroDesc)}</p>
        </div>

        <div class="form-grid-2" style="margin-bottom:12px;">
          <div>
            <label style="font-weight:800;font-size:0.86rem;color:var(--andalus-deep);display:block;">${U.escapeHtml(rui.chooseAmt)}</label>
            <div class="rec-amt-pills">
              ${presetAmts.map(a => `<button type="button" class="rec-amt-btn ${ms.recurringAmount === a ? "active" : ""}" data-rec-amt="${a}">${a} NOK</button>`).join("")}
            </div>
            <input type="number" id="rec-custom-amt" class="form-control" min="20" step="10" value="${ms.recurringAmount}" placeholder="${U.escapeHtml(rui.customAmtPh)}" />
          </div>
          <div>
            <label for="rec-purpose-sel" style="font-weight:800;font-size:0.86rem;color:var(--andalus-deep);display:block;margin-bottom:8px;">${U.escapeHtml(rui.choosePurpose)}</label>
            <select id="rec-purpose-sel" class="form-control">
              <option value="mosque" ${ms.recurringPurposeKey === "mosque" ? "selected" : ""}>🕌 ${U.escapeHtml(rui.purposes.mosque)}</option>
              <option value="quran" ${ms.recurringPurposeKey === "quran" ? "selected" : ""}>📖 ${U.escapeHtml(rui.purposes.quran)}</option>
              <option value="relief" ${ms.recurringPurposeKey === "relief" ? "selected" : ""}>🤝 ${U.escapeHtml(rui.purposes.relief)}</option>
            </select>
            ${recCfg.taxDeductibleEnabled ? `<div class="alert-box alert-info" style="margin-top:10px;font-size:0.8rem;">${U.escapeHtml(rui.taxNote)}</div>` : ""}
          </div>
        </div>

        <div class="form-grid-2">
          <!-- Path 1: Instant Bank Standing Order / AvtaleGiro -->
          <div class="board-card" style="border-color:#c99738;">
            <h4 style="margin:0 0 10px;color:var(--andalus-deep);font-size:0.95rem;">${U.escapeHtml(rui.bankHead)}</h4>
            <div class="rec-copy-row">
              <div><small>${U.escapeHtml(rui.lblAcc)}</small><strong dir="ltr">${U.escapeHtml(bankAcc)}</strong></div>
              <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(bankAcc)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            </div>
            <div class="rec-copy-row">
              <div><small>${U.escapeHtml(rui.lblAmt)}</small><strong id="rec-bank-amt-disp" dir="ltr">${ms.recurringAmount} NOK / mnd</strong></div>
              <button type="button" class="btn btn-outline btn-sm" id="rec-copy-amt-btn" data-copy-val="${ms.recurringAmount}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            </div>
            <div class="rec-copy-row">
              <div><small>${U.escapeHtml(rui.lblMsg)}</small><strong id="rec-bank-msg-disp" dir="ltr">${U.escapeHtml(refMessage)}</strong></div>
              <button type="button" class="btn btn-outline btn-sm" id="rec-copy-msg-btn" data-copy-val="${U.escapeHtml(refMessage)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            </div>
            ${recCfg.avtaleGiroKid ? `
              <div class="rec-copy-row">
                <div><small>${U.escapeHtml(rui.lblKid)}</small><strong dir="ltr">${U.escapeHtml(recCfg.avtaleGiroKid)}</strong></div>
                <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(recCfg.avtaleGiroKid)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
              </div>` : ""}
            <p style="margin:8px 0 0;font-size:0.8rem;color:var(--ink-muted);line-height:1.65;white-space:pre-line;">${U.escapeHtml(rui.bankSteps)}</p>
          </div>

          <!-- Path 2: Vipps Faste Betalinger (Recurring API + Direct Link Ready) -->
          <div class="board-card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <h4 style="margin:0 0 10px;color:var(--andalus-deep);font-size:0.95rem;">${U.escapeHtml(rui.vippsHead)}</h4>
              ${recCfg.vippsRecurringApiUrl ? `
                <button type="button" id="btn-start-vipps-recurring-api" class="btn" style="width:100%;background:var(--vipps,#ff5b24);color:#fff;font-weight:800;padding:11px 14px;border-radius:10px;">
                  💛 ${U.escapeHtml(rui.vippsBtnLive)} (<span id="rec-vipps-amt-lbl">${ms.recurringAmount}</span> NOK)
                </button>
                <div id="rec-vipps-api-msg" class="alert-box alert-warn" style="display:none;margin-top:8px;font-size:0.82rem;"></div>
              ` : (recCfg.vippsRecurringUrl ? `
                <a href="${safeHref(recCfg.vippsRecurringUrl)}" target="_blank" rel="noopener noreferrer" class="btn" style="width:100%;display:inline-flex;justify-content:center;background:var(--vipps,#ff5b24);color:#fff;font-weight:800;padding:11px 14px;border-radius:10px;">
                  💛 ${U.escapeHtml(rui.vippsBtnLink)}
                </a>
              ` : `
                <div class="alert-box alert-info" style="font-size:0.82rem;line-height:1.6;">${U.escapeHtml(rui.vippsNotActive)}</div>
              `)}

              <div class="rec-copy-row" style="margin-top:10px;">
                <div><small>${U.escapeHtml(U.tMain("donateVippsLbl"))}</small><strong style="color:var(--vipps);" dir="ltr">${U.escapeHtml(s.vippsNumber || "123456")}</strong></div>
                <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(s.vippsNumber || "123456")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
              </div>
              ${s.vippsQrImage ? `<div style="text-align:center;margin-top:8px;"><img src="${U.escapeHtml(U.safeMediaUrl ? U.safeMediaUrl(s.vippsQrImage) : s.vippsQrImage)}" alt="Vipps QR" style="width:128px;height:128px;object-fit:contain;margin:0 auto;border:1px solid var(--border);border-radius:10px;" /></div>` : ""}
            </div>
            <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border);font-size:0.79rem;color:var(--ink-muted);">
              <strong>${U.escapeHtml(U.tMain("footerOrgName"))}</strong> • ${U.escapeHtml(U.tMain("footerOrgNr"))}
            </div>
          </div>
        </div>

        <!-- Optional Monthly Donor Pledge Registration -->
        <details style="margin-top:14px;border:1px solid var(--border);border-radius:12px;padding:12px;background:#f8fbff;">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.88rem;">${U.escapeHtml(rui.pledgeToggle)}</summary>
          <p style="margin:8px 0 10px;font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(rui.pledgeDesc)}</p>
          <form id="rec-pledge-form">
            <div class="form-grid-2">
              <div class="form-group"><label>${U.escapeHtml(rui.pledgeName)}</label><input type="text" id="rec-pl-name" class="form-control" required /></div>
              <div class="form-group"><label>${U.escapeHtml(rui.pledgePhone)}</label><input type="text" id="rec-pl-contact" class="form-control" dir="ltr" required /></div>
            </div>
            <button type="submit" class="btn btn-primary btn-sm">${U.escapeHtml(rui.pledgeBtn)}</button>
            <div id="rec-pl-feedback" class="alert-box alert-success" style="display:none;margin-top:8px;font-size:0.84rem;"></div>
          </form>
        </details>
      `;

      const syncRecurringDisplays = () => {
        const amtDisp = document.getElementById("rec-bank-amt-disp");
        const amtCopy = document.getElementById("rec-copy-amt-btn");
        const vLbl = document.getElementById("rec-vipps-amt-lbl");
        if (amtDisp) amtDisp.textContent = `${ms.recurringAmount} NOK / mnd`;
        if (amtCopy) amtCopy.dataset.copyVal = String(ms.recurringAmount);
        if (vLbl) vLbl.textContent = String(ms.recurringAmount);
        body.querySelectorAll(".rec-amt-btn").forEach(b => {
          b.classList.toggle("active", Number(b.dataset.recAmt) === ms.recurringAmount);
        });
      };

      body.querySelectorAll(".rec-amt-btn").forEach(btn => btn.addEventListener("click", () => {
        ms.recurringAmount = Number(btn.dataset.recAmt) || 200;
        const inp = document.getElementById("rec-custom-amt");
        if (inp) inp.value = String(ms.recurringAmount);
        syncRecurringDisplays();
      }));

      const custInp = document.getElementById("rec-custom-amt");
      if (custInp) custInp.addEventListener("input", () => {
        const v = Math.round(Number(custInp.value));
        if (Number.isFinite(v) && v >= 20) {
          ms.recurringAmount = v;
          syncRecurringDisplays();
        }
      });

      const purpSel = document.getElementById("rec-purpose-sel");
      if (purpSel) purpSel.addEventListener("change", () => {
        ms.recurringPurposeKey = purpSel.value || "mosque";
        const newRef = `Fast giver – ${ms.recurringPurposeKey === "quran" ? "Koranskolen" : (ms.recurringPurposeKey === "relief" ? "Sosial stotte" : "Nor Kultursenter")}`;
        const mDisp = document.getElementById("rec-bank-msg-disp");
        const mCopy = document.getElementById("rec-copy-msg-btn");
        if (mDisp) mDisp.textContent = newRef;
        if (mCopy) mCopy.dataset.copyVal = newRef;
      });

      const apiBtn = document.getElementById("btn-start-vipps-recurring-api");
      if (apiBtn && recCfg.vippsRecurringApiUrl) {
        apiBtn.addEventListener("click", async () => {
          const msgEl = document.getElementById("rec-vipps-api-msg");
          const origHtml = apiBtn.innerHTML;
          apiBtn.disabled = true;
          apiBtn.textContent = rui.vippsBusy;
          if (msgEl) msgEl.style.display = "none";
          const vCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
          const vTimer = vCtrl ? setTimeout(() => vCtrl.abort(), 10000) : null;
          try {
            const res = await fetch(recCfg.vippsRecurringApiUrl, {
              method: "POST",
              referrerPolicy: "no-referrer",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                amountNok: ms.recurringAmount,
                purpose: purposeText,
                interval: "MONTH",
                lang: B.getLang()
              }),
              ...(vCtrl ? { signal: vCtrl.signal } : {})
            });
            const data = await res.json();
            if (res.ok && data && data.vippsConfirmationUrl) {
              let vUrl = null;
              try { vUrl = new URL(String(data.vippsConfirmationUrl).trim()); } catch {}
              const isTrustedVipps = Boolean(
                vUrl && vUrl.protocol === "https:" &&
                (vUrl.hostname === "vipps.no" || vUrl.hostname.endsWith(".vipps.no"))
              );
              if (isTrustedVipps) {
                window.location.href = vUrl.href;
                return;
              }
            }
            throw new Error((data && data.error) || "Vipps error");
          } catch {
            if (msgEl) { msgEl.style.display = "block"; msgEl.textContent = "⚠️ " + rui.vippsErr; }
          } finally {
            if (vTimer) clearTimeout(vTimer);
            apiBtn.disabled = false;
            apiBtn.innerHTML = origHtml;
          }
        });
      }

      const plForm = document.getElementById("rec-pledge-form");
      if (plForm) plForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nm = document.getElementById("rec-pl-name").value.trim();
        const ct = document.getElementById("rec-pl-contact").value.trim();
        if (!nm || !ct) return;
        if (typeof S.addRecurringPledge === "function") {
          S.addRecurringPledge({
            name: nm,
            phone: ct.includes("@") ? "" : ct,
            email: ct.includes("@") ? ct : "",
            amountNok: ms.recurringAmount,
            purpose: purposeText,
            method: "Fast giver"
          });
        }
        const fb = document.getElementById("rec-pl-feedback");
        if (fb) { fb.style.display = "block"; fb.textContent = rui.pledgeOk; }
        plForm.reset();
      });
      return;
    }

    // TAB 2: ONE-TIME DONATIONS & FUNDRAISING CAMPAIGNS
    const activeCampaigns = visDon.donationCampaigns === false ? [] : (s.donationCampaigns || []).filter(c => c && c.active !== false);

    const campaignsHtml = activeCampaigns.length ? `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${U.escapeHtml(vx.campHead)}</h4>
      <div class="don-campaigns-wrap">
        ${activeCampaigns.map(c => {
          const target = Math.max(1, Number(c.targetNok) || 1);
          const raised = Math.max(0, Number(c.raisedNok) || 0);
          const pct = Math.min(100, Math.round((raised / target) * 100));
          const cVipps = (c.vippsCode || "").trim() || (s.vippsNumber || "123456");
          const cIsUrl = /^(https?:|vipps:)/i.test(cVipps);
          return `
            <div class="don-camp-card">
              <div>
                <div class="don-camp-head">
                  <h5 class="don-camp-title">${U.escapeHtml(U.pickLang(c.title, B.getLang()))}</h5>
                  <span class="don-pct-pill">${pct}%</span>
                </div>
                <p class="don-camp-desc">${U.escapeHtml(U.pickLang(c.desc, B.getLang()))}</p>
              </div>
              <div>
                <div class="don-prog-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="don-prog-fill" style="width:${pct}%;"></div>
                </div>
                <div class="don-camp-meta" style="margin-top:6px;">
                  <span dir="ltr">${formatNokNum(raised)} / ${formatNokNum(target)} NOK</span>
                  ${cIsUrl
                    ? `<a href="${safeHref(cVipps)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="background:var(--vipps);color:#fff;padding:3px 9px;font-size:0.74rem;">${U.escapeHtml(vx.open)}</a>`
                    : `<button type="button" class="btn btn-gold btn-sm" style="padding:3px 9px;font-size:0.74rem;" data-copy-val="${U.escapeHtml(cVipps)}">📋 Vipps ${U.escapeHtml(cVipps)}</button>`}
                </div>
              </div>
            </div>`;
        }).join("")}
      </div>` : "";

    const zkPrefillHtml = (ms.zakatDonatePrefill && ms.zakatDonatePrefill.amountNok > 0) ? `
      <div class="alert-box alert-success" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <span style="font-size:0.86rem;font-weight:700;">${U.escapeHtml((ZAKAT_PREFILL_BANNER_9[B.getLang()] || ZAKAT_PREFILL_BANNER_9.nb)(formatNokNum(ms.zakatDonatePrefill.amountNok), ms.zakatDonatePrefill.kind))}</span>
        <button type="button" class="btn btn-gold btn-sm" data-copy-val="${ms.zakatDonatePrefill.amountNok}">📋 ${formatNokNum(ms.zakatDonatePrefill.amountNok)} NOK</button>
      </div>` : "";

    body.innerHTML = `
      ${topTabsHtml}
      ${zkPrefillHtml}
      <div style="text-align:center;margin-bottom:14px;">
        <img src="images/icon-vipps.png?v=11.72" alt="Vipps" width="66" height="66" loading="lazy" decoding="async" style="width:66px;height:66px;margin:0 auto 6px;" />
        <p style="margin:0 0 10px;font-size:0.9rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateNote"))}</p>
        ${(!visDon.services || visDon.services.zakat !== false) ? `<button type="button" class="btn btn-outline btn-sm" data-modal="modal-zakat">${U.escapeHtml(vx.zakatCta)}</button>` : ""}
      </div>

      ${campaignsHtml}

      <div class="form-grid-2">
        <div class="board-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <div style="font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateVippsLbl"))}</div>
              <strong style="font-size:1.35rem;color:var(--vipps);" dir="ltr">${U.escapeHtml(s.vippsNumber || "123456")}</strong>
            </div>
            <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(s.vippsNumber || "123456")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
          </div>
          ${vippsCode ? `
            <div style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div style="min-width:0;flex:1;">
                <div style="font-size:0.8rem;color:var(--ink-muted);">${U.escapeHtml(vx.code)}</div>
                <code style="font-size:0.88rem;color:var(--andalus-deep);word-break:break-all;font-weight:700;" dir="ltr">${U.escapeHtml(vippsCode)}</code>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(vippsCode)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
                ${isVippsUrl ? `<a href="${safeHref(vippsCode)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="background:var(--vipps);color:#fff;">${U.escapeHtml(vx.open)}</a>` : ""}
              </div>
            </div>` : ""}
          ${s.vippsQrImage ? `<div style="text-align:center;margin-top:12px;"><img src="${U.escapeHtml(U.safeMediaUrl ? U.safeMediaUrl(s.vippsQrImage) : s.vippsQrImage)}" alt="Vipps QR" width="165" height="165" loading="lazy" decoding="async" style="width:165px;height:165px;object-fit:contain;margin:0 auto;border:1px solid var(--border);border-radius:10px;" /></div>` : ""}
        </div>

        <div class="board-card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <div style="font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateBankLbl"))}</div>
              <strong style="font-size:1.15rem;color:var(--andalus-deep);" dir="ltr">${U.escapeHtml(s.bankAccount || "4750.00.00000")}</strong>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(s.bankAccount || "4750.00.00000")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
          </div>
          <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--border);font-size:0.82rem;color:var(--ink-muted);">
            <strong>${U.escapeHtml(U.tMain("footerOrgName"))}</strong><br/>
            ${U.escapeHtml(U.tMain("footerOrgNr"))}
          </div>
        </div>
      </div>
    `;
  }


  window.__NKS_MOD_MEM_DONATE = {
    renderMembership: renderMembershipModal,
    renderDonate: renderDonateModal,
    getDefaults: (l) => ({
      donateRecurring: RECURRING_UI[l] || RECURRING_UI.nb,
      membershipPortal: { ...(MEM_PORTAL_I18N[l] || MEM_PORTAL_I18N.nb), ...(MEM_PAPER_I18N[l] || MEM_PAPER_I18N.nb) }
    })
  };
})();
