/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MODULE: CONTACT & JANAZAH GUIDE (v11.60)
   Loaded on-demand ONLY when user opens Contact or Janazah modal (0 KB on homepage!)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, COMMUNITY_TOOLS_NAV, buildPrintLayoutHtml,
    getSiteOriginUrl, getTodayHarstadISO, isRtlLangCode, stripLeadingEmoji,
    mergeUiWithCms, getSiteCms
  } = B;

    const JZ_I18N = {
      nb: {
        ayah: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ — «Vi tilhører Allah, og til Ham skal vi vende tilbake.»",
        contactHead: "📞 Hurtigkontakt – Senterets Janazah-komité",
        phoneLbl: "Telefon:", emailLbl: "E-post:",
        cemHead: "🪦 Muslimsk gravfelt i Harstad",
        stepsHead: "Steg-for-steg ved dødsfall i Harstad / Norge",
        btnContact: "✉️ Send melding til senteret", btnGreetings: "🕊️ Kondolansekort",
        steps: [
          { t: "1. Medisinsk bekreftelse (Lege / 113 / 116 117)", d: "Tilkall lege eller legevakt (116 117) for å utstede dødsmelding. Informer sykehuset (UNN Harstad) eller legen umiddelbart om at familien ønsker islamsk gravferd så raskt som mulig." },
          { t: "2. Kontakt Janazah-komiteen ved Nor Kultursenter", d: "Ta kontakt med komiteen slik at imam og frivillige for rituell vask (Ghusl) og svøping (Kafan) kan mobiliseres, og tidspunkt for Janazah-bønn i moskeen kunngjøres til fellesskapet." },
          { t: "3. Begravelsesbyrå & gravferdsmelding", d: "Begravelsesbyrået bistår med transport, papirarbeid med kommunen/kirkevergen og bestilling av grav. Familien har rett til selv å utføre rituell vask og tilstedeværelse." },
          { t: "4. Begravelse på muslimsk gravfelt (Gravplassloven)", d: "Etter norsk lov har enhver bosatt i kommunen rett til fri gravplass i tråd med egen tro. Graven orienteres mot Qibla, og felles bønn (Janazah) holdes før nedsettelse." },
          { t: "5. Økonomisk støtte (NAV) & minnestund i senteret", d: "Familier med begrenset økonomi kan søke NAV om behovsprøvd gravferdsstønad. Senterets lokaler kan avtales for mottak av kondolanser (Azaa)." }
        ]
      },
      en: {
        ayah: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ — “To Allah we belong, and to Him we shall return.”",
        contactHead: "📞 Quick Contact – Center Janazah Committee",
        phoneLbl: "Phone:", emailLbl: "Email:",
        cemHead: "🪦 Muslim Burial Section in Harstad",
        stepsHead: "Step-by-Step Guide Upon a Death in Harstad / Norway",
        btnContact: "✉️ Contact the Center", btnGreetings: "🕊️ Condolence Notices",
        steps: [
          { t: "1. Medical Certification (Doctor / 113 / 116 117)", d: "Contact a doctor or urgent care (116 117) to issue the official death certificate (Dødsmelding). Inform the hospital (UNN Harstad) immediately that the family requests an Islamic burial." },
          { t: "2. Contact the Nor Kultursenter Janazah Committee", d: "Notify our committee promptly to arrange the Imam, volunteers for ritual washing (Ghusl) and shrouding (Kafan), and announce the Janazah prayer time to the Harstad community." },
          { t: "3. Funeral Agency (Begravelsesbyrå)", d: "A licensed funeral agency coordinates transport, municipal paperwork, and cemetery booking. Families have the right to perform Islamic washing and shrouding." },
          { t: "4. Burial at the Local Muslim Plot (Norwegian Funeral Act)", d: "Every resident in Norway has a legal right to a free burial plot in accordance with their faith, oriented toward Qibla, with Janazah prayer held at the mosque or graveside." },
          { t: "5. Financial Aid (NAV Gravferdsstønad) & Condolences", d: "Low-income families may apply to NAV for funeral cost assistance. The center hall can also be arranged for receiving condolences and posting a community notice." }
        ]
      },
      ar: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 التواصل السريع مع لجنة الجنائز في المركز",
        phoneLbl: "الهاتف:", emailLbl: "البريد الإلكتروني:",
        cemHead: "🪦 القسم الإسلامي في مقبرة هارستاد",
        stepsHead: "الإجراءات العملية خطوة بخطوة عند حدوث حالة وفاة في هارستاد / النرويج",
        btnContact: "✉️ التواصل مع إدارة المركز", btnGreetings: "🕊️ قسم التعازي والمناسبات",
        steps: [
          { t: "1. التبليغ الطبي وإصدار شهادة الوفاة (Lege / 113 / 116 117)", d: "في حالة الوفاة بالمنزل يُتصل بالطوارئ الطبية (116 117) أو الإسعاف (113) لحضور الطبيب وإصدار شهادة الوفاة (Dødsmelding). ويُبلّغ المستشفى (UNN Harstad) فوراً برغبة الأسرة في الدفن الإسلامي الشرعي." },
          { t: "2. التواصل الفوري مع لجنة الجنائز في مركز نور الثقافي", d: "تتولى اللجنة التنسيق مع الإمام وفريق التغسيل والتكفين (للرجال أو النساء)، وتحديد موعد صلاة الجنازة في المسجد وإبلاغ الجالية في هارستاد للمشاركة." },
          { t: "3. التواصل مع مكتب خدمات الجنائز (Begravelsesbyrå)", d: "يتولى المكتب الإجراءات الرسمية مع البلدية ونقل الجثمان وتجهيز الصندوق وحجز موعد الدفن، مع حفظ حق الأسرة واللجنة الكامل في التغسيل والتكفين وفق السنة النبوية." },
          { t: "4. الدفن في القسم الإسلامي بالمقبرة (قانون المقابر النرويجي)", d: "يكفل القانون النرويجي (Gravplassloven) لكل مقيم في البلدية حق الحصول على قبر مجاني وفق شعائر دينه، مع توجيه القبر نحو القبلة وإقامة صلاة الجنازة." },
          { t: "5. الدعم المالي من NAV واستقبال العزاء في المركز", d: "يمكن للأسر ذات الدخل المحدود التقدم بطلب دعم مصاريف الدفن من NAV (Gravferdsstønad). كما يمكن التنسيق مع إدارة المركز لفتح القاعة لاستقبال المعزّين ونشر بطاقة تعزية." }
        ]
      },
      ur: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 فوری رابطہ – مرکز جنازہ کمیٹی",
        phoneLbl: "فون:", emailLbl: "ای میل:",
        cemHead: "🪦 ہارسٹاڈ میں مسلم قبرستان سیکشن",
        stepsHead: "ناروے / ہارسٹاڈ میں وفات کی صورت میں مرحلہ وار رہنمائی",
        btnContact: "✉️ مرکز سے رابطہ کریں", btnGreetings: "🕊️ تعزیتی پیغامات",
        steps: [
          { t: "1. طبی تصدیق (ڈاکٹر / 113 / 116 117)", d: "ڈیتھ سرٹیفکیٹ (Dødsmelding) کے لیے ڈاکٹر یا 116 117 پر رابطہ کریں اور اسپتال (UNN Harstad) کو اسلامی تدفین کی خواہش سے آگاہ کریں۔" },
          { t: "2. نور کلچرل سینٹر کی جنازہ کمیٹی سے رابطہ", d: "امام، غسل و کفن کے رضاکاروں اور مسجد میں نمازِ جنازہ کے وقت کے اعلان کے لیے فوری رابطہ کریں۔" },
          { t: "3. فیونرل ایجنسی (Begravelsesbyrå)", d: "ایجنسی بلدیہ اور قبرستان کے کاغذات و ٹرانسپورٹ کا انتظام کرتی ہے جبکہ غسل و کفن اسلامی طریقے سے انجام دیا جاتا ہے۔" },
          { t: "4. مسلم قبرستان میں تدفین", d: "ناروے کے قانون کے مطابق ہر رہائشی کو اپنے مذہب کے مطابق مفت قبر کا حق حاصل ہے۔" },
          { t: "5. NAV مالی امداد اور تعزیت", d: "کم آمدنی والے خاندان NAV سے تدفین کے اخراجات کے لیے امداد کی درخواست دے سکتے ہیں۔" }
        ]
      },
      fa: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 تماس عاجل – کمیته جنازه مرکز",
        phoneLbl: "تیلفون:", emailLbl: "ایمیل:",
        cemHead: "🪦 بخش قبرستان مسلمانان در هارستاد",
        stepsHead: "راهنمای گام‌به‌گام هنگام وفات در ناروی / هارستاد",
        btnContact: "✉️ تماس با مرکز", btnGreetings: "🕊️ پیام‌های تسلیت",
        steps: [
          { t: "۱. تأیید طبی (داکتر / 113 / 116 117)", d: "برای صدور گواهی فوت (Dødsmelding) با داکتر یا 116 117 تماس بگیرید و شفاخانه (UNN Harstad) را از خواست دفن اسلامی آگاه سازید." },
          { t: "۲. تماس با کمیته جنازه مرکز فرهنگی نور", d: "برای هماهنگی با امام، داوطلبان غسل و کفن و اعلام وقت نماز جنازه در مسجد فوراً تماس بگیرید." },
          { t: "۳. دفتر خدمات جنازه (Begravelsesbyrå)", d: "دفتر جنازه امور اداری، انتقال و قبرستان را با شاروالی تنظیم می‌کند و غسل و کفن مطابق شریعت انجام می‌شود." },
          { t: "۴. دفن در بخش مسلمانان قبرستان", d: "مطابق قانون ناروی هر مقیم حق قانونی دریافت قبر رایگان مطابق دین خود (رو به قبله) را دارد." },
          { t: "۵. کمک‌هزینه NAV و تسلیت", d: "خانواده‌های کم‌درآمد می‌توانند برای کمک مصارف دفن به NAV درخواست دهند." }
        ]
      },
      ps: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 بېړنۍ اړیکه – د مرکز د جنازې کمیټه",
        phoneLbl: "ټیلیفون:", emailLbl: "برېښنالیک:",
        cemHead: "🪦 په هارسټاد کې د مسلمانانو هدیره",
        stepsHead: "په ناروې / هارسټاد کې د وفات پر مهال ګام په ګام لارښود",
        btnContact: "✉️ له مرکز سره اړیکه", btnGreetings: "🕊️ د تسلیت پیغامونه",
        steps: [
          { t: "۱. طبي تایید (ډاکټر / 113 / 116 117)", d: "د مړینې تصدیق (Dødsmelding) لپاره له ډاکټر یا 116 117 سره اړیکه ونیسئ او روغتون (UNN Harstad) د اسلامي تدفین څخه خبر کړئ." },
          { t: "۲. د نور کلتوري مرکز د جنازې کمیټې سره اړیکه", d: "د امام، غسل او کفن رضاکارانو او په جومات کې د جنازې لمانځه د وخت اعلان لپاره سمدستي اړیکه ونیسئ." },
          { t: "۳. د جنازې اداره (Begravelsesbyrå)", d: "دا اداره له ښاروالۍ سره رسمي اسناد او انتقال تنظیموي او غسل او کفن په اسلامي طریقه ترسره کېږي." },
          { t: "۴. د مسلمانانو په هدیره کې خښول", d: "د ناروې قانون له مخې هر اوسېدونکی د خپل دین مطابق د وړیا قبر قانوني حق لري." },
          { t: "۵. د NAV مالي مرسته او تسلیت", d: "کم عاید لرونکې کورنۍ کولی شي د تدفین لګښت لپاره له NAV څخه د مرستې غوښتنه وکړي." }
        ]
      },
      so: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 Xiriirka Degdegga ah – Guddiga Janaasada",
        phoneLbl: "Telefoon:", emailLbl: "Iimayl:",
        cemHead: "🪦 Qaybta Qabuuraha Muslimiinta ee Harstad",
        stepsHead: "Tallaabooyinka Aaska Islaamka ee Harstad / Norway",
        btnContact: "✉️ La xiriir Xarunta", btnGreetings: "🕊️ Tacsida",
        steps: [
          { t: "1. Xaqiijinta Dhakhtarka (113 / 116 117)", d: "La xiriir dhakhtarka si loo helo warqadda dhimashada (Dødsmelding), uguna sheeg isbitaalka (UNN Harstad) in la rabo aas Islaami ah." },
          { t: "2. La xiriir Guddiga Janaasada ee Xarunta", d: "Si degdeg ah ula xiriir guddiga si loo diyaariyo mayridda (Ghusl), karfanta (Kafan) iyo salaadda Janaasada." },
          { t: "3. Xafiiska Aaska (Begravelsesbyrå)", d: "Waxay caawiyaan gaadiidka, waraaqaha degmada iyo diyaarinta qabriga." },
          { t: "4. Aaska Qabuuraha Muslimiinta", d: "Sharciga Norway wuxuu siinayaa qof kasta oo deggen degmada xaq qabri bilaash ah oo waafaqsan diintiisa." },
          { badge: "", t: "5. Taageerada NAV & Tacsida", d: "Qoysaska dakhligoodu yar yahay waxay NAV ka codsan karaan taageerada kharashka aaska (Gravferdsstønad)." }
        ]
      },
      tr: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 Acil İletişim – Merkez Cenaze (Janazah) Komitesi",
        phoneLbl: "Telefon:", emailLbl: "E-posta:",
        cemHead: "🪦 Harstad Müslüman Mezarlığı Bölümü",
        stepsHead: "Harstad / Norveç'te Vefat Durumunda Adım Adım Rehber",
        btnContact: "✉️ Merkezle İletişime Geç", btnGreetings: "🕊️ Taziye Kartları",
        steps: [
          { t: "1. Tıbbi Bildirim (Doktor / 113 / 116 117)", d: "Ölüm belgesi (Dødsmelding) için doktoru veya 116 117'yi arayın. Hastaneye (UNN Harstad) İslami defin talebinizi hemen bildirin." },
          { t: "2. Nor Kultursenter Cenaze Komitesi ile İletişim", d: "İmam, gassal (gasl ve kefenleme) gönüllüleri ve camideki cenaze namazı duyurusu için komitemizle iletişime geçin." },
          { t: "3. Cenaze Hizmetleri Bürosu (Begravelsesbyrå)", d: "Resmî belediye işlemleri, nakil ve mezarlık koordinasyonunu sağlar; gasl ve kefenleme İslami usullere göre yapılır." },
          { t: "4. Müslüman Mezarlığına Defin (Gravplassloven)", d: "Norveç yasalarına göre belediyede ikamet eden herkes inancına uygun ücretsiz mezar yeri hakkına sahiptir." },
          { t: "5. NAV Maddi Desteği & Taziye Salonu", d: "Düşük gelirli aileler NAV cenaze yardımına (Gravferdsstønad) başvurabilir. Taziye kabulü için merkez salonu ayarlanabilir." }
        ]
      },
      ku: {
        ayah: "﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾",
        contactHead: "📞 Têkiliya Bilez – Komîteya Cenazeyê ya Navendê",
        phoneLbl: "Telefon:", emailLbl: "E-name:",
        cemHead: "🪦 Beşa Goristana Misilmanan li Harstad",
        stepsHead: "Rêbera Gav bi Gav dema Mirinê li Harstad / Norwêcê",
        btnContact: "✉️ Têkilî bi Navendê re", btnGreetings: "🕊️ Sersaxî",
        steps: [
          { t: "1. Pejirandina Bijîşkî (113 / 116 117)", d: "Bi bijîşk an 116 117 re têkilî daynin ji bo belgeya mirinê (Dødsmelding) û nexweşxaneyê ji veşartina Îslamî agahdar bikin." },
          { t: "2. Têkilî bi Komîteya Cenazeyê ya Nor Kultursenter", d: "Ji bo şûştin (Xusl), kefenkirin û ragihandina nimêja cenazeyê li mizgeftê bi komîteyê re têkilî daynin." },
          { t: "3. Ofîsa Xizmetên Cenazeyê (Begravelsesbyrå)", d: "Karên fermî yên şaredariyê, veguhestin û amadekirina gorê birêve dibe." },
          { t: "4. Veşartin li Goristana Misilmanan", d: "Li gorî qanûna Norwêcê her niştecih mafê goreke belaş li gorî ola xwe heye." },
          { t: "5. Piştgiriya NAV û Sersaxî", d: "Malbatên kêm-dahat dikarin ji NAV alîkariya lêçûna cenazeyê (Gravferdsstønad) bixwazin." }
        ]
      }
    };

    const C_TXT = {
      nb: {
        tabMsg: "✉️ Kontakt oss",
        tabHelp: "🤝 Be om hjelp",
        tabSug: "💡 Send ditt forslag",
        allReqNote: "Alle felt merket med (*) er obligatoriske. Meldinger sendes automatisk med både norsk og arabisk versjon til riktig avdeling.",
        fullName: "Fullt navn (fornavn og etternavn) *",
        fullNamePh: "Skriv inn hele navnet ditt",
        phone: "Telefonnummer *",
        phonePh: "+47 XXX XX XXX",
        email: "E-postadresse *",
        emailPh: "navn@eksempel.no",
        subject: "Emne / Tema *",
        choosePh: "-- Velg fra listen --",
        subOpts: ["Generell henvendelse", "Koranskolen & påmelding", "Medlemskap", "Skole- eller nabobesøk i moskeen", "Frivillig arbeid / Dugnad", "Annet"],
        msgLbl: "Melding *",
        msgPh: "Skriv din melding her...",
        sendMsgBtn: "Send melding til senteret",
        helpNote: "Alle forespørsler om hjelp behandles strengt konfidensielt av senterets sosialkomité og ledelse.",
        helpType: "Type hjelp du trenger *",
        helpOpts: ["Sosial eller økonomisk bistand (Zakaat / Nødhjelp)", "Religiøs eller familieveiledning", "Praktisk hjelp, språkhjelp eller ny i Harstad", "Begravelseshjelp (Janazah)", "Annen støtte"],
        helpDesc: "Beskriv behovet ditt *",
        helpPh: "Forklar kort hvordan vi kan hjelpe deg...",
        sendHelpBtn: "Send hjelpeforespørsel (konfidensielt)",
        sugNote: "Er du medlem i Nor Kultursenter Harstad? Del dine ideer og forslag for å utvikle senteret, aktivitetene, Koranskolen eller nettstedet. Alle felt er obligatoriske.",
        sugArea: "Område for forslaget *",
        sugOpts: ["Moskeen & fasiliteter", "Koranskolen & barn/ungdom", "Kulturelle & sosiale aktiviteter", "Kvinne- og familieprogrammer", "Nettsted & digitale tjenester", "Generell forbedring / Annet"],
        sugTitle: "Kort tittel på forslaget *",
        sugTitlePh: "F.eks. Helgeaktivitet for familier...",
        sugDesc: "Beskriv forslaget ditt i detalj *",
        sugDescPh: "Forklar ideen din og hvordan den kan gagne fellesskapet...",
        sendSugBtn: "Send forslag til styret",
        translatingSend: "⏳ Oversetter meldingen til norsk & arabisk og klargjør e-post...",
        openMailBtn: "Åpne i e-postprogram",
        errAllRequired: "Alle felt er obligatoriske. Vennligst fyll ut samtlige felt før innsending.",
        errFullName: "Vennligst skriv inn både fornavn og etternavn (fullt navn).",
        errPhone: "Vennligst oppgi et gyldig telefonnummer (minst 8 siffer).",
        errEmail: "Vennligst oppgi en gyldig e-postadresse.",
        sentOk: "Forespørselen er klargjort på både norsk og arabisk for utsending til riktig avdeling.",
        sentDirectOk: "Forespørselen er sendt på både norsk og arabisk til riktig avdeling."
      },
      en: {
        tabMsg: "✉️ Contact Us",
        tabHelp: "🤝 Request Help",
        tabSug: "💡 Send Your Suggestion",
        allReqNote: "All fields marked with (*) are mandatory. Messages are automatically translated into BOTH Norwegian and Arabic before routing to the department email.",
        fullName: "Full Name (First & Last Name) *",
        fullNamePh: "Enter your full name",
        phone: "Phone Number *",
        phonePh: "+47 XXX XX XXX",
        email: "Email Address *",
        emailPh: "name@example.com",
        subject: "Subject / Topic *",
        choosePh: "-- Select an option --",
        subOpts: ["General Inquiry", "Quran School & Enrollment", "Membership", "Mosque Visit / School Tour", "Volunteering", "Other"],
        msgLbl: "Message *",
        msgPh: "Write your message here...",
        sendMsgBtn: "Send Message to the Center",
        helpNote: "All requests for assistance are handled strictly confidentially by the center's Social Committee and leadership.",
        helpType: "Type of Assistance Needed *",
        helpOpts: ["Social or Financial Aid (Zakaat / Relief)", "Religious or Family Counseling", "Practical / Language Support / New in Harstad", "Funeral Assistance (Janazah)", "Other Support"],
        helpDesc: "Describe how we can help *",
        helpPh: "Briefly describe your situation and how we can assist...",
        sendHelpBtn: "Submit Confidential Help Request",
        sugNote: "For members of Nor Kultursenter Harstad: share your ideas and suggestions to improve our mosque, Quran school, community activities, or website. Every field is mandatory.",
        sugArea: "Suggestion Area *",
        sugOpts: ["Mosque & Facilities", "Quran School & Youth", "Cultural & Social Activities", "Women & Family Programs", "Website & Digital Services", "General Improvement / Other"],
        sugTitle: "Suggestion Title *",
        sugTitlePh: "e.g., Weekend family outdoor activity...",
        sugDesc: "Detailed Suggestion *",
        sugDescPh: "Describe your suggestion and how it benefits the community...",
        sendSugBtn: "Submit Member Suggestion",
        translatingSend: "⏳ Translating your message into Norwegian & Arabic...",
        openMailBtn: "Open Email App",
        errAllRequired: "All fields are mandatory. Please complete every field before submitting.",
        errFullName: "Please enter your full name (both first and last name).",
        errPhone: "Please enter a valid phone number (at least 8 digits).",
        errEmail: "Please enter a valid email address.",
        sentOk: "Your message has been prepared in BOTH Norwegian & Arabic for the relevant department.",
        sentDirectOk: "Your message has been delivered in BOTH Norwegian & Arabic to the relevant department."
      },
      ar: {
        tabMsg: "✉️ راسلنا",
        tabHelp: "🤝 طلب المساعدة",
        tabSug: "💡 أرسل مقترحك",
        allReqNote: "جميع الخانات المشار إليها بعلامة (*) إجبارية التعبئة. تُترجم جميع الرسائل تلقائياً وتُرسل بالنرويجية والعربية معاً إلى البريد المخصص لكل قسم.",
        fullName: "الاسم الكامل (الاسم الأول واسم العائلة) *",
        fullNamePh: "أدخل اسمك الكامل",
        phone: "رقم الهاتف *",
        phonePh: "+47 XXX XX XXX",
        email: "البريد الإلكتروني *",
        emailPh: "example@email.com",
        subject: "موضوع الرسالة *",
        choosePh: "-- اختر من القائمة --",
        subOpts: ["استفسار عام", "مدرسة القرآن الكريم والتسجيل", "شؤون العضوية", "تنسيق زيارة للمسجد أو المدارس", "التطوع والمشاركة في الأنشطة", "أخرى"],
        msgLbl: "نص الرسالة *",
        msgPh: "اكتب رسالتك هنا...",
        sendMsgBtn: "إرسال الرسالة إلى المركز",
        helpNote: "تُعامل جميع طلبات المساعدة بسرّية وخصوصية تامة من قِبل اللجنة الاجتماعية وإدارة المركز.",
        helpType: "نوع المساعدة المطلوبة *",
        helpOpts: ["مساعدة اجتماعية أو مالية (صندوق الزكاة / التكافل)", "استشارة دينية أو أسرية", "مساعدة عملية أو لغوية أو استقبال أسر جديدة في هارستاد", "خدمات الجنائز والدفن", "مساعدة أخرى"],
        helpDesc: "تفاصيل طلب المساعدة *",
        helpPh: "اشرح باختصار كيف يمكننا مساعدتك...",
        sendHelpBtn: "إرسال طلب المساعدة (بسرّية تامة)",
        sugNote: "ركن مخصص لأعضاء مركز نور الثقافي هارستاد لتقديم أفكارهم ومقترحاتهم التطويرية للمسجد والأنشطة ومدرسة القرآن والموقع الإلكتروني. جميع البيانات إجبارية الإدخال.",
        sugArea: "مجال المقترح *",
        sugOpts: ["المسجد والمرافق", "مدرسة القرآن والأطفال والشباب", "الأنشطة الثقافية والاجتماعية", "برامج الأسرة والأخوات", "الموقع الإلكتروني والخدمات الرقمية", "تطوير عام / أخرى"],
        sugTitle: "عنوان المقترح *",
        sugTitlePh: "مثال: تنظيم رحلة عائلية صيفية...",
        sugDesc: "تفاصيل المقترح *",
        sugDescPh: "اكتب فكرتك بالتفصيل وكيف يمكن أن تفيد المركز والجالية...",
        sendSugBtn: "إرسال المقترح إلى مجلس الإدارة",
        translatingSend: "⏳ جارٍ تجهيز وترجمة رسالتك بالنرويجية والعربية معاً...",
        openMailBtn: "فتح تطبيق البريد",
        errAllRequired: "جميع الخانات إجبارية التعبئة. يرجى تعبئة كافة الحقول المطلوبة قبل الإرسال.",
        errFullName: "يرجى كتابة الاسم كاملاً (الاسم الأول واسم العائلة على الأقل).",
        errPhone: "يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).",
        errEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
        sentOk: "تم تجهيز رسالتك باللغتين النرويجية والعربية معاً وفتح تطبيق البريد لإرسالها إلى القسم المختص.",
        sentDirectOk: "تم إرسال رسالتك باللغتين النرويجية والعربية بنجاح إلى القسم المختص."
      },
      ur: {
        tabMsg: "✉️ رابطہ کریں",
        tabHelp: "🤝 مدد کی درخواست",
        tabSug: "💡 اپنی تجویز بھیجیں",
        allReqNote: "(*) سے نشان زد تمام خانے لازمی ہیں۔ ہر پیغام خودکار طور پر نارویجن اور عربی دونوں زبانوں میں متعلقہ ای میل پر بھیجا جائے گا۔",
        fullName: "مکمل نام (پہلا اور آخری نام) *",
        fullNamePh: "اپنا مکمل نام درج کریں",
        phone: "فون نمبر *",
        phonePh: "+47 XXX XX XXX",
        email: "ای میل *",
        emailPh: "example@email.com",
        subject: "موضوع *",
        choosePh: "-- فہرست سے منتخب کریں --",
        subOpts: ["عمومی استفسار", "قرآن اسکول", "رکنیت", "مسجد کا دورہ", "رضاکارانہ خدمت", "دیگر"],
        msgLbl: "پیغام *",
        msgPh: "اپنا پیغام یہاں لکھیں...",
        sendMsgBtn: "پیغام بھیجیں",
        helpNote: "مدد کی تمام درخواستیں مکمل رازداری کے ساتھ دیکھی جاتی ہیں۔",
        helpType: "مدد کی نوعیت *",
        helpOpts: ["سماجی یا مالی امداد (زکوٰۃ)", "دینی یا خاندانی مشاورت", "عملی مدد / ہارسٹاڈ میں نئے خاندان", "تجہیز و تکفین (جنازہ)", "دیگر"],
        helpDesc: "تفصیلات *",
        helpPh: "مختصراً بتائیں کہ ہم آپ کی کیسے مدد کر سکتے ہیں...",
        sendHelpBtn: "مدد کی درخواست بھیجیں",
        sugNote: "مرکز کے ارکان اپنی مفید تجاویز یہاں بھیج سکتے ہیں۔ تمام خانے پُر کرنا لازمی ہے۔",
        sugArea: "تجویز کا شعبہ *",
        sugOpts: ["مسجد اور سہولیات", "قرآن اسکول اور نوجوان", "ثقافتی و سماجی سرگرمیاں", "خواتین اور خاندانی پروگرام", "ویب سائٹ اور ڈیجیٹل خدمات", "عمومی بہتری / دیگر"],
        sugTitle: "تجویز کا عنوان *",
        sugTitlePh: "مثلاً: خاندانی تفریحی پروگرام...",
        sugDesc: "تجویز کی تفصیل *",
        sugDescPh: "اپنی تجویز تفصیل سے لکھیں...",
        sendSugBtn: "تجویز ارسال کریں",
        translatingSend: "⏳ پیغام کا نارویجن اور عربی میں ترجمہ کیا جا رہا ہے...",
        openMailBtn: "ای میل ایپ کھولیں",
        errAllRequired: "تمام خانے لازمی ہیں۔ براہِ کرم بھیجنے سے پہلے تمام معلومات درج کریں۔",
        errFullName: "براہِ کرم اپنا مکمل نام (پہلا اور آخری نام) لکھیں۔",
        errPhone: "براہِ کرم درست فون نمبر درج کریں۔",
        errEmail: "براہِ کرم درست ای میل پتہ درج کریں۔",
        sentOk: "آپ کا پیغام نارویجن اور عربی دونوں میں متعلقہ شعبے کے لیے تیار ہو گیا ہے۔",
        sentDirectOk: "آپ کا پیغام نارویجن اور عربی میں متعلقہ شعبے کو کامیابی سے بھیج دیا گیا۔"
      },
      fa: {
        tabMsg: "✉️ تماس با ما",
        tabHelp: "🤝 درخواست کمک",
        tabSug: "💡 ارسال پیشنهاد",
        allReqNote: "تمام خانه‌های علامت‌دار (*) الزامی است. هر پیام به‌طور خودکار به هر دو زبان نارویژی و عربی ترجمه و به ایمیل بخش مربوطه ارسال می‌شود.",
        fullName: "نام و تخلص کامل *",
        fullNamePh: "نام کامل خود را بنویسید",
        phone: "شماره تیلفون *",
        phonePh: "+47 XXX XX XXX",
        email: "ایمیل *",
        emailPh: "example@email.com",
        subject: "موضوع *",
        choosePh: "-- از فهرست انتخاب کنید --",
        subOpts: ["پرسش عمومی", "مکتب قرآن و ثبت‌نام", "عضویت", "بازدید از مسجد", "کار داوطلبانه", "سایر"],
        msgLbl: "پیام *",
        msgPh: "پیام خود را اینجا بنویسید...",
        sendMsgBtn: "ارسال پیام به مرکز",
        helpNote: "تمام درخواست‌های کمک به‌صورت کاملاً محرمانه توسط کمیته اجتماعی بررسی می‌شود.",
        helpType: "نوع کمک مورد نیاز *",
        helpOpts: ["کمک اجتماعی یا مالی (زکات)", "مشاوره دینی یا خانوادگی", "کمک عملی / تازه‌وارد در هارستاد", "خدمات جنازه", "سایر"],
        helpDesc: "توضیح نیاز شما *",
        helpPh: "به‌طور خلاصه توضیح دهید چگونه می‌توانیم کمک کنیم...",
        sendHelpBtn: "ارسال درخواست کمک (محرمانه)",
        sugNote: "اعضای مرکز فرهنگی نور می‌توانند پیشنهادهای خود را برای بهبود خدمات و فعالیت‌ها ارسال کنند. تمام خانه‌ها الزامی است.",
        sugArea: "بخش پیشنهاد *",
        sugOpts: ["مسجد و امکانات", "مکتب قرآن و جوانان", "فعالیت‌های فرهنگی و اجتماعی", "برنامه‌های زنان و خانواده", "وب‌سایت و خدمات دیجیتال", "بهبود عمومی / سایر"],
        sugTitle: "عنوان کوتاه پیشنهاد *",
        sugTitlePh: "مثال: برنامه خانوادگی آخر هفته...",
        sugDesc: "توضیح کامل پیشنهاد *",
        sugDescPh: "پیشنهاد خود و فایده آن برای جامعه را بنویسید...",
        sendSugBtn: "ارسال پیشنهاد به هیئت مدیره",
        translatingSend: "⏳ در حال ترجمه پیام به نارویژی و عربی و آماده‌سازی ایمیل...",
        openMailBtn: "باز کردن برنامه ایمیل",
        errAllRequired: "تمام خانه‌ها الزامی هستند. لطفاً همه را تکمیل کنید.",
        errFullName: "لطفاً نام و تخلص کامل خود را بنویسید.",
        errPhone: "لطفاً شماره تیلفون معتبر وارد کنید (حداقل ۸ رقم).",
        errEmail: "لطفاً آدرس ایمیل معتبر وارد کنید.",
        sentOk: "درخواست شما به دو زبان نارویژی و عربی برای بخش مربوطه آماده ارسال است.",
        sentDirectOk: "درخواست شما به دو زبان نارویژی و عربی با موفقیت به بخش مربوطه ارسال شد."
      },
      ps: {
        tabMsg: "✉️ له موږ سره اړیکه",
        tabHelp: "🤝 د مرستې غوښتنه",
        tabSug: "💡 خپل وړاندیز ولېږئ",
        allReqNote: "د (*) نښې لرونکې ټولې برخې اړینې دي. هر پیغام په اتومات ډول نارویژي او عربي دواړو ژبو ته ژباړل کېږي او اړوند برېښنالیک ته لېږل کېږي.",
        fullName: "بشپړ نوم او تخلص *",
        fullNamePh: "خپل بشپړ نوم ولیکئ",
        phone: "ټیلیفون شمېره *",
        phonePh: "+47 XXX XX XXX",
        email: "برېښنالیک *",
        emailPh: "example@email.com",
        subject: "موضوع *",
        choosePh: "-- له لیست څخه وټاکئ --",
        subOpts: ["عمومي پوښتنه", "د قرآن مدرسه او نوم‌لیکنه", "غړیتوب", "د جومات لیدنه", "رضاکارانه کار", "نور"],
        msgLbl: "پیغام *",
        msgPh: "خپل پیغام دلته ولیکئ...",
        sendMsgBtn: "مرکز ته پیغام ولېږئ",
        helpNote: "د مرستې ټولې غوښتنې په بشپړه توګه پټې او محرمې ساتل کېږي.",
        helpType: "د مرستې ډول *",
        helpOpts: ["ټولنیزه یا مالي مرسته (زکات)", "دیني یا کورنۍ مشوره", "عملي مرسته / هارسټاد کې نوي راغلي", "د جنازې مرسته", "نور"],
        helpDesc: "د اړتیا تشریح *",
        helpPh: "په لنډ ډول ولیکئ چې څنګه مرسته کولی شو...",
        sendHelpBtn: "د مرستې غوښتنه ولېږئ (محرم)",
        sugNote: "د هارسټاد نور کلتوري مرکز غړي کولی شي د مرکز د پرمختګ لپاره خپل وړاندیزونه ولېږي. ټولې برخې اړینې دي.",
        sugArea: "د وړاندیز برخه *",
        sugOpts: ["جومات او اسانتیاوې", "د قرآن مدرسه او ځوانان", "کلتوري او ټولنیز فعالیتونه", "د ښځو او کورنیو پروګرامونه", "ویب‌سایټ او ډیجیټل خدمات", "عمومي پرمختګ / نور"],
        sugTitle: "د وړاندیز لنډ سرلیک *",
        sugTitlePh: "بېلګه: د کورنیو تفریحي پروګرام...",
        sugDesc: "د وړاندیز بشپړه تشریح *",
        sugDescPh: "خپل نظر او ټولنې ته یې ګټه ولیکئ...",
        sendSugBtn: "اداري پلاوي ته وړاندیز ولېږئ",
        translatingSend: "⏳ پیغام نارویژي او عربي ته ژباړل کېږي...",
        openMailBtn: "د برېښنالیک اپلیکیشن پرانیزئ",
        errAllRequired: "ټولې برخې اړینې دي. مهرباني وکړئ ټولې ډکې کړئ.",
        errFullName: "مهرباني وکړئ خپل بشپړ نوم او تخلص ولیکئ.",
        errPhone: "مهرباني وکړئ سمه ټیلیفون شمېره ولیکئ (لږ تر لږه ۸ عددونه).",
        errEmail: "مهرباني وکړئ سم برېښنالیک ولیکئ.",
        sentOk: "ستاسو غوښتنه په نارویژي او عربي دواړو کې اړوندې برخې ته چمتو شوه.",
        sentDirectOk: "ستاسو غوښتنه په بریالیتوب سره په نارویژي او عربي کې اړوندې برخې ته ولېږل شوه."
      },
      so: {
        tabMsg: "✉️ Nala Soo Xiriir",
        tabHelp: "🤝 Codso Caawimaad",
        tabSug: "💡 Dir Soo-jeedintaada",
        allReqNote: "Dhammaan goobaha leh (*) waa waajib. Fariin kasta waxaa si toos ah loogu turjumaa Norwiiji iyo Carabi labadaba.",
        fullName: "Magaca Buuxa (Magaca Hore & Dambe) *",
        fullNamePh: "Geli magacaaga oo buuxa",
        phone: "Lambarka Telefoonka *",
        phonePh: "+47 XXX XX XXX",
        email: "Iimaylka *",
        emailPh: "magac@example.com",
        subject: "Mawduuca *",
        choosePh: "-- Ka dooro liiska --",
        subOpts: ["Su'aal Guud", "Dugsiga Quraanka", "Xubinnimada", "Booqashada Masjidka", "Mutadawacnimo", "Kale"],
        msgLbl: "Fariinta *",
        msgPh: "Halkan ku qor fariintaada...",
        sendMsgBtn: "Dir Fariinta",
        helpNote: "Dhammaan codsiyada caawimaadda waxaa loo maareeyaa si qarsoodi ah oo xushmad leh.",
        helpType: "Nooca Caawimaadda *",
        helpOpts: ["Taageero Bulsho ama Maaliyadeed (Zakaat)", "La-talin Diini ama Qoys", "Caawimaad Farsamo / Luqad / Qoys Cusub", "Adeegga Janaasada", "Kale"],
        helpDesc: "Faahfaahinta Codsiga *",
        helpPh: "Si kooban u sharax sida aan kuu caawin karno...",
        sendHelpBtn: "Dir Codsiga Caawimaadda",
        sugNote: "Xubnaha xaruntu waxay halkan ku soo diri karaan talooyinkooda iyo soo-jeedintooda. Dhammaan goobaha waa waajib.",
        sugArea: "Qaybta Soo-jeedinta *",
        sugOpts: ["Masjidka & agabka", "Dugsiga Quraanka & dhallinyarada", "Hawlaha dhaqanka & bulshada", "Barnaamijyada qoyska", "Bogga internetka", "Horumarin guud / Kale"],
        sugTitle: "Cinwaanka Soo-jeedinta *",
        sugTitlePh: "Tusaale: Dalxiis qoys...",
        sugDesc: "Faahfaahinta Soo-jeedinta *",
        sugDescPh: "Sharax fikraddaada...",
        sendSugBtn: "Dir Soo-jeedinta",
        translatingSend: "⏳ Fariinta waxaa loo turjumayaa Norwiiji & Carabi...",
        openMailBtn: "Fur Iimaylka",
        errAllRequired: "Dhammaan goobaha waa waajib. Fadlan buuxi dhammaan ka hor inta aanad dirin.",
        errFullName: "Fadlan geli magacaaga oo buuxa (magaca hore iyo kan dambe).",
        errPhone: "Fadlan geli lambar telefoon oo sax ah.",
        errEmail: "Fadlan geli cinwaan iimayl oo sax ah.",
        sentOk: "Fariintaada waxaa loogu diyaariyay Norwiiji iyo Carabi labadaba qaybta ku habboon.",
        sentDirectOk: "Fariintaada waxaa si guul leh loogu diray qaybta ku habboon."
      },
      tr: {
        tabMsg: "✉️ Bize Yazın",
        tabHelp: "🤝 Yardım Talebi",
        tabSug: "💡 Önerinizi Gönderin",
        allReqNote: "(*) ile işaretli tüm alanlar zorunludur. Gönderilen her mesaj otomatik olarak hem Norveççe hem Arapça hazırlanarak ilgili bölüm e-postasına yönlendirilir.",
        fullName: "Ad Soyad (Tam İsim) *",
        fullNamePh: "Adınızı ve soyadınızı yazın",
        phone: "Telefon Numarası *",
        phonePh: "+47 XXX XX XXX",
        email: "E-posta Adresi *",
        emailPh: "ornek@eposta.com",
        subject: "Konu *",
        choosePh: "-- Listeden seçiniz --",
        subOpts: ["Genel Bilgi", "Kur'an Okulu", "Üyelik", "Cami Ziyareti", "Gönüllülük", "Diğer"],
        msgLbl: "Mesajınız *",
        msgPh: "Mesajınızı buraya yazın...",
        sendMsgBtn: "Mesajı Gönder",
        helpNote: "Tüm yardım talepleri Sosyal Komite tarafından tamamen gizlilik içinde değerlendirilir.",
        helpType: "İhtiyaç Duyulan Destek Türü *",
        helpOpts: ["Sosyal veya Maddi Destek (Zekât)", "Dini veya Aile Danışmanlığı", "Harstad'a Yeni Gelenler / Dil & Pratik Destek", "Cenaze Hizmetleri", "Diğer"],
        helpDesc: "Talep Detayları *",
        helpPh: "Size nasıl yardımcı olabileceğimizi kısaca açıklayın...",
        sendHelpBtn: "Gizli Yardım Talebi Gönder",
        sugNote: "Nor Kultursenter Harstad üyeleri için öneri ve fikir köşesi. Tüm alanların doldurulması zorunludur.",
        sugArea: "Öneri Alanı *",
        sugOpts: ["Cami & İmkânlar", "Kur'an Okulu & Gençlik", "Kültürel & Sosyal Etkinlikler", "Kadın & Aile Programları", "Web Sitesi & Dijital Hizmetler", "Genel Geliştirme / Diğer"],
        sugTitle: "Öneri Başlığı *",
        sugTitlePh: "Ör. Aile hafta sonu etkinliği...",
        sugDesc: "Önerinizin Detayları *",
        sugDescPh: "Fikrinizi ve topluluğa katkısını açıklayın...",
        sendSugBtn: "Öneriyi Yönetime Gönder",
        translatingSend: "⏳ Mesajınız Norveççe ve Arapçaya çevriliyor...",
        openMailBtn: "E-posta Uygulamasını Aç",
        errAllRequired: "Tüm alanların doldurulması zorunludur. Lütfen eksik alan bırakmayınız.",
        errFullName: "Lütfen adınızı ve soyadınızı eksiksiz yazınız.",
        errPhone: "Lütfen geçerli bir telefon numarası giriniz.",
        errEmail: "Lütfen geçerli bir e-posta adresi giriniz.",
        sentOk: "Mesajınız hem Norveççe hem Arapça olarak ilgili birim için hazırlandı.",
        sentDirectOk: "Mesajınız hem Norveççe hem Arapça olarak ilgili birime iletildi."
      },
      ku: {
        tabMsg: "✉️ Ji Me Re Binivîse",
        tabHelp: "🤝 Daxwaza Alîkariyê",
        tabSug: "💡 Pêşniyara Xwe Bişîne",
        allReqNote: "Hemû qadên bi (*) pêwîst in. Hemû peyam bi xweber bi Norwêcî û Erebî têne wergerandin û şandin.",
        fullName: "Navê Temam (Nav û Paşnav) *",
        fullNamePh: "Nav û paşnavê xwe binivîse",
        phone: "Hejmara Telefonê *",
        phonePh: "+47 XXX XX XXX",
        email: "E-name *",
        emailPh: "nav@nimune.com",
        subject: "Mijar *",
        choosePh: "-- Ji lîsteyê hilbijêre --",
        subOpts: ["Pirsa Giştî", "Dibistana Quranê", "Endamtî", "Serdana Mizgeftê", "Dilxwazî", "Din"],
        msgLbl: "Peyam *",
        msgPh: "Peyama xwe li vir binivîse...",
        sendMsgBtn: "Peyamê Bişîne",
        helpNote: "Hemû daxwazên alîkariyê bi nepenîtiya temam têne parastin.",
        helpType: "Cureyê Alîkariyê *",
        helpOpts: ["Alîkariya Civakî an Darayî (Zekat)", "Şêwirmendiya Olî an Malbatî", "Alîkariya Ziman / Malbatên Nû li Harstad", "Xizmetên Cenazeyê", "Din"],
        helpDesc: "Hûrguliyên Daxwazê *",
        helpPh: "Bi kurtî binivîse em çawa dikarin alîkariya we bikin...",
        sendHelpBtn: "Daxwaza Alîkariyê Bişîne",
        sugNote: "Beşa pêşniyaran ji bo endamên Nor Kultursenter Harstad. Hemû qad pêwîst in.",
        sugArea: "Qada Pêşniyarê *",
        sugOpts: ["Mizgeft & Derfet", "Dibistana Quranê & Ciwan", "Çalakiyên Çandî & Civakî", "Bernameyên Malbatê", "Malper & Xizmetên Dîjîtal", "Pêşxistina Giştî / Din"],
        sugTitle: "Sernavê Pêşniyarê *",
        sugTitlePh: "Mînak: Çalakiya malbatî...",
        sugDesc: "Hûrguliyên Pêşniyarê *",
        sugDescPh: "Fikra xwe bi berfirehî binivîse...",
        sendSugBtn: "Pêşniyarê Bişîne",
        translatingSend: "⏳ Peyama te bi Norwêcî û Erebî tê wergerandin...",
        openMailBtn: "E-nameyê Veke",
        errAllRequired: "Hemû qad pêwîst in. Ji kerema xwe berî şandinê hemû qadan dagire.",
        errFullName: "Ji kerema xwe nav û paşnavê xwe bi temamî binivîse.",
        errPhone: "Ji kerema xwe hejmara telefonê ya rast binivîse.",
        errEmail: "Ji kerema xwe navnîşana e-nameya rast binivîse.",
        sentOk: "Peyama te bi Norwêcî û Erebî ji bo beşa pêwendîdar amade bû.",
        sentDirectOk: "Peyama te bi Norwêcî û Erebî ji bo beşa pêwendîdar hat şandin."
      }
    };

  function renderJanazahModal() {
    const body = document.getElementById("janazah-modal-body");
    if (!body) return;

    const jz = (S.get().settings && S.get().settings.janazah) || {};


    const _jLang = B.getLang();
    const _jBase = JZ_I18N[_jLang] || JZ_I18N.nb;
    const _jMerged = typeof mergeUiWithCms === "function" ? mergeUiWithCms("janazah", _jBase, _jLang) : _jBase;
    const _jStepOv = (typeof getSiteCms === "function" && getSiteCms().janazahStepsOverrides) || {};
    const j = {
      ..._jMerged,
      steps: (_jBase.steps || []).map((st, idx) => {
        const ov = _jStepOv[String(idx)];
        if (!ov || typeof ov !== "object") return st;
        return {
          t: (ov.t && U.pickLang(ov.t, _jLang)) || st.t,
          d: (ov.d && U.pickLang(ov.d, _jLang)) || st.d
        };
      })
    };
    const coord = jz.coordinator || "Nor Kultursenter Harstad – Janazah";
    const phone = jz.phone || "";
    const email = jz.email || "post@norkultursenter.no";
    const cemNote = U.pickLang(jz.cemeteryNote, B.getLang());

    const stepsHtml = j.steps.map((st, idx) => `
      <div class="jz-step">
        <span class="jz-num">${idx + 1}</span>
        <div>
          <h5>${U.escapeHtml(st.t)}</h5>
          <p>${U.escapeHtml(st.d)}</p>
        </div>
      </div>`).join("");

    body.innerHTML = `
      <p style="text-align:center;font-weight:800;color:var(--andalus-deep);font-size:1rem;margin:0 0 12px;">${U.escapeHtml(j.ayah)}</p>
      <div class="jz-contact-box">
        <h4>${U.escapeHtml(j.contactHead)}</h4>
        <div style="font-size:0.9rem;line-height:1.7;">
          <div><strong>${U.escapeHtml(coord)}</strong></div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:4px;">
            ${phone ? `<span>${U.escapeHtml(j.phoneLbl)} <a href="tel:${U.escapeHtml(phone)}" dir="ltr" style="direction:ltr;unicode-bidi:isolate;">${U.escapeHtml(phone)}</a></span>` : ""}
            <span>${U.escapeHtml(j.emailLbl)} <a href="mailto:${U.escapeHtml(email)}" dir="ltr">${U.escapeHtml(email)}</a></span>
          </div>
        </div>
      </div>

      ${cemNote ? `
        <div class="alert-box alert-info" style="font-size:0.86rem;line-height:1.65;">
          <strong>${U.escapeHtml(j.cemHead)}:</strong> ${U.escapeHtml(cemNote)}
        </div>` : ""}

      <h4 style="margin:12px 0 10px;color:var(--andalus-deep);">${U.escapeHtml(j.stepsHead)}</h4>
      <div class="jz-steps">${stepsHtml}</div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
        <button type="button" class="btn btn-primary btn-sm" data-modal="modal-contact">${U.escapeHtml(j.btnContact)}</button>
        <button type="button" class="btn btn-outline btn-sm" data-modal="modal-greetings">${U.escapeHtml(j.btnGreetings)}</button>
      </div>
    `;

    const isRtl = document.documentElement.dir === "rtl";
    body.dataset.printHtml = buildPrintLayoutHtml({
      title: stripLeadingEmoji((COMMUNITY_TOOLS_NAV[B.getLang()] || COMMUNITY_TOOLS_NAV.nb).janazah),
      bodyHtml: `
        <p style="font-weight:800;margin:0 0 8px;">${U.escapeHtml(j.contactHead)}: ${U.escapeHtml(coord)} | <span dir="ltr">${U.escapeHtml(phone)}</span> | <span dir="ltr">${U.escapeHtml(email)}</span></p>
        ${cemNote ? `<p style="font-size:9.2pt;margin:0 0 10px;"><strong>${U.escapeHtml(j.cemHead)}:</strong> ${U.escapeHtml(cemNote)}</p>` : ""}
        ${j.steps.map(st => `<div class="doc-a4-item" style="margin-bottom:9px;font-size:9.5pt;"><strong>${U.escapeHtml(st.t)}</strong><div style="color:#333;margin-top:2px;">${U.escapeHtml(st.d)}</div></div>`).join("")}`,
      directUrl: `${getSiteOriginUrl()}?open=janazah`,
      isRtl
    });
  }


  function detectContactTextLang(text, uiLang) {
    const s = String(text || "");
    if (/[؀-ۿ]/.test(s)) {
      if (uiLang === "ps" || /[ټډړڼځڅښږېۍ]/.test(s)) return "ps";
      if (uiLang === "ur" || /[ٹڈڑںےھ]/.test(s)) return "ur";
      if (uiLang === "fa" || /[پچژگ]/.test(s)) return "fa";
      return "ar";
    }
    if (uiLang && !isRtlLangCode(uiLang)) return uiLang;
    if (/[æøåÆØÅ]|\b(og|er|til|med|for|som|hei|takk|forslag|hjelp)\b/i.test(s)) return "nb";
    if (/[ğışçĞİŞÇ]/.test(s)) return "tr";
    return "en";
  }

  async function translateFieldForContact(text, srcLang, targetLang) {
    const clean = String(text || "").trim();
    if (!clean || srcLang === targetLang) return clean;
    if (U && typeof U.translateOneLang === "function") {
      try {
        const res = await U.translateOneLang(clean, srcLang, targetLang);
        if (res && res.text && res.text.trim()) return res.text.trim();
      } catch {}
    }
    return clean;
  }

  let _contactSubmitInFlight = false;

  async function dispatchBilingualContactEmail(opts) {
    if (_contactSubmitInFlight) return;
    _contactSubmitInFlight = true;
    const {
      deptKey, deptTagNb, deptTagAr, fullName, phone, email, topic, titleLine, message,
      fbEl, submitBtn, ct
    } = opts;

    const s = S.get().settings || {};
    const cEmails = s.contactEmails || {};
    const cleanDeptEmail = (val, fb) => {
      const v = String(val || "").trim();
      if (!v || (String(v || "").trim().toLowerCase() === ("med" + "ia@norkultursenter.no"))) return fb;
      return v;
    };
    const toEmail = (
      deptKey === "help" ? cleanDeptEmail(cEmails.help, "sosialt@norkultursenter.no")
      : (deptKey === "suggestions" ? cleanDeptEmail(cEmails.suggestions, "styre@norkultursenter.no")
      : (deptKey === "membership" ? cleanDeptEmail(cEmails.membership, "medlem@norkultursenter.no")
      : cleanDeptEmail(cEmails.general, "post@norkultursenter.no")))
    );
    const webhookUrl = (cEmails.webhookUrl || "").trim();

    const origBtnHtml = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
      submitBtn.textContent = ct.translatingSend;
    }
    fbEl.className = "alert-box alert-info";
    fbEl.style.display = "block";
    fbEl.textContent = ct.translatingSend;

    try {
      const detectedLang = detectContactTextLang(`${titleLine || ""} ${message || ""}`, B.getLang());
      const topicSrcLang = B.getLang();

      // Always generate BOTH Norwegian (nb) AND Arabic (ar) versions for every incoming message
      const [topicNb, topicAr, titleNb, titleAr, msgNb, msgAr] = await Promise.all([
        translateFieldForContact(topic, topicSrcLang, "nb"),
        translateFieldForContact(topic, topicSrcLang, "ar"),
        titleLine ? translateFieldForContact(titleLine, detectedLang, "nb") : Promise.resolve(""),
        titleLine ? translateFieldForContact(titleLine, detectedLang, "ar") : Promise.resolve(""),
        translateFieldForContact(message, detectedLang, "nb"),
        translateFieldForContact(message, detectedLang, "ar")
      ]);

      const todayIso = getTodayHarstadISO();
      const refId = `NKS-${todayIso.slice(0, 4)}-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const refLblMap = {
        nb: "Referansenummer:",
        en: "Reference ID:",
        ar: "الرقم المرجعي للمتابعة:",
        so: "Lambarka Tixraaca:",
        tr: "Takip Numarası:",
        ku: "Jimareya Şopandinê:",
        ur: "ریفرنس نمبر:",
        fa: "شماره پیگیری:",
        ps: "د تعقیب شمېره:"
      };
      const refLbl = refLblMap[B.getLang()] || refLblMap.nb;
      const lines = [
        `[${deptTagNb} / ${deptTagAr}] (${refId})`,
        `Referanse / الرقم المرجعي: ${refId}`,
        `Dato / التاريخ: ${todayIso}`,
        `Navn / الاسم الكامل: ${fullName}`,
        `Telefon / رقم الهاتف: ${phone}`,
        `E-post / البريد الإلكتروني: ${email}`,
        `Opprinnelig språk / لغة الإرسال الأصلية: ${detectedLang.toUpperCase()} (UI: ${B.getLang().toUpperCase()})`,
        "",
        "========== NORSK (النسخة النرويجية) ==========",
        `Tema / Kategori: ${topicNb}`,
        ...(titleNb ? [`Tittel: ${titleNb}`] : []),
        msgNb,
        "",
        "========== العربية (النسخة العربية) ==========",
        `الموضوع / القسم: ${topicAr}`,
        ...(titleAr ? [`العنوان: ${titleAr}`] : []),
        msgAr
      ];

      // If originally written in a language other than Norwegian or Arabic (en, ur, so, tr, ku), also include verbatim original
      if (detectedLang !== "nb" && detectedLang !== "ar") {
        lines.push(
          "",
          `========== ORIGINAL (${detectedLang.toUpperCase()}) ==========`,
          `Topic: ${topic}`,
          ...(titleLine ? [`Title: ${titleLine}`] : []),
          message
        );
      }

      const bodyText = lines.join("\n");
      const mailSubject = `[${refId}] [${deptTagNb} / ${deptTagAr}] ${titleNb || topicNb} — ${fullName}`;
      const mailtoHref = `mailto:${encodeURIComponent(toEmail)}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(bodyText)}`;

      let sentViaWebhook = false;
      const idempotencyKey = `nks-ct-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      if (webhookUrl && U.isSafeHttpsUrl && U.isSafeHttpsUrl(webhookUrl)) {
        const bodyJson = JSON.stringify({
          refId,
          idempotencyKey,
          department: deptKey,
          website_hp: "",
          subject: mailSubject,
          body: bodyText,
          sender: { fullName, phone, email },
          originalLang: detectedLang,
          norwegian: { topic: topicNb, title: titleNb, message: msgNb },
          arabic: { topic: topicAr, title: titleAr, message: msgAr }
        });
        const retryDelays = [0, 800, 1600];
        for (let attempt = 0; attempt < retryDelays.length; attempt++) {
          if (retryDelays[attempt] > 0) {
            await new Promise((res) => setTimeout(res, retryDelays[attempt]));
          }
          try {
            const r = await fetch(webhookUrl, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "X-Idempotency-Key": idempotencyKey
              },
              body: bodyJson
            });
            if (r.ok) {
              sentViaWebhook = true;
              break;
            }
            // Do not retry on 4xx client errors (only retry transient 5xx / 429)
            if (r.status >= 400 && r.status < 500 && r.status !== 429) break;
          } catch {
            // Transient network error: retry safely with same X-Idempotency-Key
          }
        }
      }

      fbEl.className = "alert-box alert-success";
      fbEl.style.display = "block";
      const confirmMsg = sentViaWebhook ? ct.sentDirectOk : ct.sentOk;
      fbEl.innerHTML = `
        <div>✅ ${U.escapeHtml(confirmMsg)}</div>
        <div class="ct-ref-badge"><span>${U.escapeHtml(refLbl)}</span> <strong dir="ltr">${U.escapeHtml(refId)}</strong></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0;">
          ${sentViaWebhook ? "" : `<a href="${U.escapeHtml(mailtoHref)}" class="btn btn-primary btn-sm">✉️ ${U.escapeHtml(ct.openMailBtn)}</a>`}
          <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(bodyText)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
        </div>
        <pre style="white-space:pre-wrap;margin:6px 0 0;font-size:0.79rem;background:var(--surface-soft);color:var(--ink);padding:8px;border-radius:6px;border:1px solid var(--border);max-height:220px;overflow:auto;">${U.escapeHtml(bodyText)}</pre>
      `;

      if (typeof window.NKS_TOAST === "function") {
        window.NKS_TOAST(`✅ ${confirmMsg} (${refId})`, "success", 5500);
      }
      if (!sentViaWebhook) {
        window.location.href = mailtoHref;
      }
    } finally {
      _contactSubmitInFlight = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
        submitBtn.innerHTML = origBtnHtml;
      }
    }
  }

  function renderContactModal() {
    const body = document.getElementById("contact-modal-body");
    if (!body) return;



    const ct = typeof mergeUiWithCms === "function" ? mergeUiWithCms("contactPage", C_TXT[B.getLang()] || C_TXT.nb, B.getLang()) : (C_TXT[B.getLang()] || C_TXT.nb);
    const CT_ROUTE_9 = {
      nb: { tabMem: "🪪 Medlemskap", memNote: "Spørsmål om innmelding, utmelding, familie-registrering eller medlemsregister sendes direkte til medlemsansvarlig.", memType: "Type medlemshenvendelse *", memOpts: ["Ny innmelding / BankID-hjelp", "Oppdatere adresse / telefon", "Familie & barn under 18 år", "Utmelding / bekreftelse", "Annet om medlemskap"], sendMemBtn: "Send til medlemsansvarlig", errSpam: "⏳ Vennligst vent noen sekunder før du sender en ny melding." },
      en: { tabMem: "🪪 Membership", memNote: "Questions about joining, withdrawal, family registration, or membership records are routed directly to our Membership desk.", memType: "Membership Inquiry Type *", memOpts: ["New Membership / BankID Help", "Update Address or Phone", "Family & Children Under 18", "Withdrawal / Confirmation", "Other Membership Question"], sendMemBtn: "Send to Membership Desk", errSpam: "⏳ Please wait a few seconds before sending another message." },
      ar: { tabMem: "🪪 شؤون العضوية", memNote: "جميع استفسارات التسجيل الجديد، وتحديث البيانات، وتسجيل الأطفال، أو الانسحاب تُوجَّه مباشرةً إلى بريد العضوية الرسمي.", memType: "نوع طلب العضوية *", memOpts: ["تسجيل عضو جديد / مساعدة BankID", "تحديث العنوان أو رقم الهاتف", "تسجيل الأسرة والأطفال دون 18 سنة", "تأكيد أو إلغاء العضوية", "استفسار آخر حول العضوية"], sendMemBtn: "إرسال إلى مسؤول العضوية", errSpam: "⏳ يُرجى الانتظار بضع ثوانٍ قبل إرسال رسالة أخرى." },
      so: { tabMem: "🪪 Xubinnimada", memNote: "Su'aalaha diiwaangelinta, cusboonaysiinta xogta, ama ka bixidda xubinnimada waxaa toos loogu diraa xafiiska xubinnimada.", memType: "Nooca codsiga xubinnimada *", memOpts: ["Is-diiwaangelin cusub / BankID", "Cusboonaysii cinwaan ama telefoon", "Qoyska & carruurta ka yar 18", "Ka bixidda / Xaqiijin", "Su'aal kale oo xubinnimo"], sendMemBtn: "U dir xafiiska xubinnimada", errSpam: "⏳ Fadlan sug dhowr ilbiriqsi ka hor intaadan fariin kale dirin." },
      tr: { tabMem: "🪪 Üyelik", memNote: "Üyelik kaydı, bilgi güncelleme, aile kaydı veya üyelikten ayrılma talepleri doğrudan üyelik birimimize yönlendirilir.", memType: "Üyelik Talep Türü *", memOpts: ["Yeni Üyelik / BankID Desteği", "Adres / Telefon Güncelleme", "Aile ve 18 Yaş Altı Çocuklar", "Üyelikten Ayrılma / Onay", "Diğer Üyelik Sorusu"], sendMemBtn: "Üyelik Birimine Gönder", errSpam: "⏳ Yeni bir mesaj göndermeden önce lütfen birkaç saniye bekleyin." },
      ku: { tabMem: "🪪 Endamtî", memNote: "Pirsên tomarkirinê, nûkirina agahiyan an vekişînê rasterast ji beşa endamtiyê re têne şandin.", memType: "Cureyê daxwaza endamtiyê *", memOpts: ["Endamtiya Nû / Alîkariya BankID", "Nûkirina Navnîşan / Telefon", "Malbat û Zarokên bin 18", "Vekişîn / Piştrastkirin", "Pirseke din a endamtiyê"], sendMemBtn: "Ji Beşa Endamtiyê re Bişîne", errSpam: "⏳ Ji kerema xwe berî şandina peyameke din çend çirkeyan bisekine." },
      ur: { tabMem: "🪪 رکنیت", memNote: "نئی رکنیت، معلومات کی تبدیلی، خاندانی رجسٹریشن یا رکنیت منسوخی کے سوالات براہِ راست رکنیت ڈیسک کو بھیجے جاتے ہیں۔", memType: "رکنیت کی درخواست کی قسم *", memOpts: ["نئی رکنیت / BankID مدد", "پتہ یا فون نمبر اپ ڈیٹ", "خاندان اور 18 سال سے کم بچے", "رکنیت کی تصدیق یا دستبرداری", "رکنیت سے متعلق دیگر سوال"], sendMemBtn: "رکنیت ڈیسک کو بھیجیں", errSpam: "⏳ نیا پیغام بھیجنے سے پہلے چند سیکنڈ انتظار کریں۔" },
      fa: { tabMem: "🪪 عضویت", memNote: "پرسش‌های ثبت‌نام جدید، به‌روزرسانی مشخصات، ثبت فرزندان یا انصراف از عضویت مستقیماً به بخش عضویت ارسال می‌شود.", memType: "نوع درخواست عضویت *", memOpts: ["ثبت عضویت جدید / راهنمایی BankID", "به‌روزرسانی آدرس یا تیلفون", "خانواده و فرزندان زیر ۱۸ سال", "انصراف یا تأیید عضویت", "سایر موارد عضویت"], sendMemBtn: "ارسال به بخش عضویت", errSpam: "⏳ لطفاً پیش از ارسال پیام بعدی چند ثانیه صبر کنید." },
      ps: { tabMem: "🪪 غړیتوب", memNote: "د نوي غړیتوب، د معلوماتو تازه کولو، د کورنۍ ثبت یا له غړیتوب څخه د وتلو پوښتنې مستقیم د غړیتوب برخې ته لېږل کېږي.", memType: "د غړیتوب غوښتنې ډول *", memOpts: ["نوی غړیتوب / د BankID مرسته", "د پتې یا ټیلیفون تازه کول", "کورنۍ او له ۱۸ کلونو کم ماشومان", "د غړیتوب تایید یا وتل", "د غړیتوب بله پوښتنه"], sendMemBtn: "د غړیتوب برخې ته یې ولېږئ", errSpam: "⏳ مهرباني وکړئ د بل پیغام لېږلو دمخه څو ثانیې صبر وکړئ." }
    };
    const ctr = CT_ROUTE_9[B.getLang()] || CT_ROUTE_9.nb;
    const contactOpenedAt = Date.now();
    const hpHtml = `<div class="nks-hp-field" aria-hidden="true"><label for="ct-website-hp">Website</label><input type="text" id="ct-website-hp" name="website_hp" tabindex="-1" autocomplete="off" value="" /></div>`;

    let formHtml = "";
    if (B.getContactTab() === "message") {
      formHtml = `
        <form id="contact-send-form" novalidate>
          ${hpHtml}
          <div class="form-grid-2">
            <div class="form-group">
              <label for="ct-name">${U.escapeHtml(ct.fullName)}</label>
              <input type="text" id="ct-name" class="form-control" placeholder="${U.escapeHtml(ct.fullNamePh)}" required />
            </div>
            <div class="form-group">
              <label for="ct-phone">${U.escapeHtml(ct.phone)}</label>
              <input type="tel" id="ct-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.phonePh)}" required />
            </div>
            <div class="form-group">
              <label for="ct-email">${U.escapeHtml(ct.email)}</label>
              <input type="email" id="ct-email" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.emailPh)}" required />
            </div>
            <div class="form-group">
              <label for="ct-subject">${U.escapeHtml(ct.subject)}</label>
              <select id="ct-subject" class="form-control" required>
                <option value="" ${B.getContactPreselect() < 0 ? "selected" : ""} disabled>${U.escapeHtml(ct.choosePh)}</option>
                ${ct.subOpts.map((o, oi) => `<option value="${U.escapeHtml(o)}" ${oi === B.getContactPreselect() ? "selected" : ""}>${U.escapeHtml(o)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="ct-msg">${U.escapeHtml(ct.msgLbl)}</label>
            <textarea id="ct-msg" rows="4" class="form-control" placeholder="${U.escapeHtml(ct.msgPh)}" required></textarea>
          </div>
          <div id="ct-feedback" style="display:none;margin-bottom:10px;"></div>
          <button type="submit" id="btn-ct-submit" class="btn btn-primary" style="width:100%;">✉️ ${U.escapeHtml(ct.sendMsgBtn)}</button>
        </form>`;
    } else if (B.getContactTab() === "help") {
      formHtml = `
        <div class="alert-box alert-warn" style="font-size:0.84rem;">🔒 ${U.escapeHtml(ct.helpNote)}</div>
        <form id="help-request-form" novalidate>
          ${hpHtml}
          <div class="form-grid-2">
            <div class="form-group">
              <label for="hlp-name">${U.escapeHtml(ct.fullName)}</label>
              <input type="text" id="hlp-name" class="form-control" placeholder="${U.escapeHtml(ct.fullNamePh)}" required />
            </div>
            <div class="form-group">
              <label for="hlp-phone">${U.escapeHtml(ct.phone)}</label>
              <input type="tel" id="hlp-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.phonePh)}" required />
            </div>
            <div class="form-group">
              <label for="hlp-email">${U.escapeHtml(ct.email)}</label>
              <input type="email" id="hlp-email" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.emailPh)}" required />
            </div>
            <div class="form-group">
              <label for="hlp-type">${U.escapeHtml(ct.helpType)}</label>
              <select id="hlp-type" class="form-control" required>
                <option value="" selected disabled>${U.escapeHtml(ct.choosePh)}</option>
                ${ct.helpOpts.map(o => `<option value="${U.escapeHtml(o)}">${U.escapeHtml(o)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="hlp-msg">${U.escapeHtml(ct.helpDesc)}</label>
            <textarea id="hlp-msg" rows="4" class="form-control" placeholder="${U.escapeHtml(ct.helpPh)}" required></textarea>
          </div>
          <div id="hlp-feedback" style="display:none;margin-bottom:10px;"></div>
          <button type="submit" id="btn-hlp-submit" class="btn btn-gold" style="width:100%;">🤝 ${U.escapeHtml(ct.sendHelpBtn)}</button>
        </form>`;
    } else if (B.getContactTab() === "membership") {
      formHtml = `
        <div class="alert-box alert-info" style="font-size:0.84rem;">🪪 ${U.escapeHtml(ctr.memNote)}</div>
        <form id="membership-contact-form" novalidate>
          ${hpHtml}
          <div class="form-grid-2">
            <div class="form-group">
              <label for="memc-name">${U.escapeHtml(ct.fullName)}</label>
              <input type="text" id="memc-name" class="form-control" placeholder="${U.escapeHtml(ct.fullNamePh)}" required />
            </div>
            <div class="form-group">
              <label for="memc-phone">${U.escapeHtml(ct.phone)}</label>
              <input type="tel" id="memc-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.phonePh)}" required />
            </div>
            <div class="form-group">
              <label for="memc-email">${U.escapeHtml(ct.email)}</label>
              <input type="email" id="memc-email" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.emailPh)}" required />
            </div>
            <div class="form-group">
              <label for="memc-type">${U.escapeHtml(ctr.memType)}</label>
              <select id="memc-type" class="form-control" required>
                <option value="" selected disabled>${U.escapeHtml(ct.choosePh)}</option>
                ${ctr.memOpts.map(o => `<option value="${U.escapeHtml(o)}">${U.escapeHtml(o)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="memc-msg">${U.escapeHtml(ct.msgLbl)}</label>
            <textarea id="memc-msg" rows="4" class="form-control" placeholder="${U.escapeHtml(ct.msgPh)}" required></textarea>
          </div>
          <div id="memc-feedback" style="display:none;margin-bottom:10px;"></div>
          <button type="submit" id="btn-memc-submit" class="btn btn-primary" style="width:100%;">🪪 ${U.escapeHtml(ctr.sendMemBtn)}</button>
        </form>`;
    } else {
      formHtml = `
        <div class="alert-box alert-info" style="font-size:0.84rem;">💡 ${U.escapeHtml(ct.sugNote)}</div>
        <form id="suggestion-send-form" novalidate>
          ${hpHtml}
          <div class="form-grid-2">
            <div class="form-group">
              <label for="sug-name">${U.escapeHtml(ct.fullName)}</label>
              <input type="text" id="sug-name" class="form-control" placeholder="${U.escapeHtml(ct.fullNamePh)}" required />
            </div>
            <div class="form-group">
              <label for="sug-phone">${U.escapeHtml(ct.phone)}</label>
              <input type="tel" id="sug-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.phonePh)}" required />
            </div>
            <div class="form-group">
              <label for="sug-email">${U.escapeHtml(ct.email)}</label>
              <input type="email" id="sug-email" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="${U.escapeHtml(ct.emailPh)}" required />
            </div>
            <div class="form-group">
              <label for="sug-area">${U.escapeHtml(ct.sugArea)}</label>
              <select id="sug-area" class="form-control" required>
                <option value="" selected disabled>${U.escapeHtml(ct.choosePh)}</option>
                ${ct.sugOpts.map(o => `<option value="${U.escapeHtml(o)}">${U.escapeHtml(o)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="sug-title">${U.escapeHtml(ct.sugTitle)}</label>
            <input type="text" id="sug-title" class="form-control" placeholder="${U.escapeHtml(ct.sugTitlePh)}" required />
          </div>
          <div class="form-group">
            <label for="sug-msg">${U.escapeHtml(ct.sugDesc)}</label>
            <textarea id="sug-msg" rows="4" class="form-control" placeholder="${U.escapeHtml(ct.sugDescPh)}" required></textarea>
          </div>
          <div id="sug-feedback" style="display:none;margin-bottom:10px;"></div>
          <button type="submit" id="btn-sug-submit" class="btn btn-primary" style="width:100%;">💡 ${U.escapeHtml(ct.sendSugBtn)}</button>
        </form>`;
    }

    body.innerHTML = `
      <div class="alert-box alert-info" style="font-size:0.86rem;">
        <strong>${U.escapeHtml(U.tMain("footerOrgName"))}</strong><br/>
        ${U.isolateLtrHtml ? U.isolateLtrHtml(U.escapeHtml(U.tMain("footerAddress"))) : U.escapeHtml(U.tMain("footerAddress"))}<br/>
        ${U.isolateLtrHtml ? U.isolateLtrHtml(`${U.escapeHtml(U.tMain("footerEmail"))} • ${U.escapeHtml(U.tMain("footerOrgNr"))}`) : `${U.escapeHtml(U.tMain("footerEmail"))} • ${U.escapeHtml(U.tMain("footerOrgNr"))}`}
      </div>

      <div class="admin-tabs" id="contact-mode-tabs">
        <button type="button" class="admin-tab-btn ${B.getContactTab() === "message" ? "active" : ""}" data-ct-tab="message">${U.escapeHtml(ct.tabMsg)}</button>
        <button type="button" class="admin-tab-btn ${B.getContactTab() === "membership" ? "active" : ""}" data-ct-tab="membership">${U.escapeHtml(ctr.tabMem)}</button>
        <button type="button" class="admin-tab-btn ${B.getContactTab() === "suggestion" ? "active" : ""}" data-ct-tab="suggestion">${U.escapeHtml(ct.tabSug)}</button>
        <button type="button" class="admin-tab-btn ${B.getContactTab() === "help" ? "active" : ""}" data-ct-tab="help">${U.escapeHtml(ct.tabHelp)}</button>
      </div>

      <p style="margin:0 0 10px;font-size:0.82rem;color:var(--ink-muted);font-weight:600;">ℹ️ ${U.escapeHtml(ct.allReqNote)}</p>
      ${formHtml}
    `;

    body.querySelectorAll("[data-ct-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        B.setContactTab(btn.dataset.ctTab);
        renderContactModal();
      });
    });

    function checkContactAntiSpam(fbEl) {
      const hp = document.getElementById("ct-website-hp");
      if (hp && hp.value && hp.value.trim().length > 0) {
        return false; // Silent honeypot drop for bots
      }
      const now = Date.now();
      if ((now - contactOpenedAt) < 1200) {
        fbEl.className = "alert-box alert-warn";
        fbEl.style.display = "block";
        fbEl.textContent = ctr.errSpam;
        return false;
      }
      const lastSent = Number(sessionStorage.getItem("nks_ct_last_sent_ts") || "0");
      if (lastSent && (now - lastSent) < 15000) {
        fbEl.className = "alert-box alert-warn";
        fbEl.style.display = "block";
        fbEl.textContent = ctr.errSpam;
        return false;
      }
      try { sessionStorage.setItem("nks_ct_last_sent_ts", String(now)); } catch {}
      return true;
    }

    function validateAllFields(fullName, phone, email, topic, msg, fbEl, extraReq) {
      if (!fullName || !phone || !email || !topic || !msg || (extraReq !== undefined && !extraReq)) {
        fbEl.className = "alert-box alert-error";
        fbEl.style.display = "block";
        fbEl.textContent = "❌ " + ct.errAllRequired;
        return false;
      }
      if (fullName.split(/\s+/).filter(Boolean).length < 2) {
        fbEl.className = "alert-box alert-error";
        fbEl.style.display = "block";
        fbEl.textContent = "❌ " + ct.errFullName;
        return false;
      }
      if (phone.replace(/\D/g, "").length < 8) {
        fbEl.className = "alert-box alert-error";
        fbEl.style.display = "block";
        fbEl.textContent = "❌ " + ct.errPhone;
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        fbEl.className = "alert-box alert-error";
        fbEl.style.display = "block";
        fbEl.textContent = "❌ " + ct.errEmail;
        return false;
      }
      return true;
    }

    const ctSubjectSel = document.getElementById("ct-subject");

    B.setContactPreselect(-1);
    const msgForm = document.getElementById("contact-send-form");
    if (msgForm) {
      msgForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fb = document.getElementById("ct-feedback");
        const fullName = document.getElementById("ct-name").value.trim();
        const rawPhone = document.getElementById("ct-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone) || rawPhone;
        const email = document.getElementById("ct-email").value.trim();
        const subject = document.getElementById("ct-subject").value.trim();
        const msg = document.getElementById("ct-msg").value.trim();
        if (!validateAllFields(fullName, phone, email, subject, msg, fb)) return;
        if (!checkContactAntiSpam(fb)) return;

        const isMemTopic = (ctSubjectSel && ctSubjectSel.selectedIndex === 3) || /medlemskap|membership|العضوية|رکنیت|عضویت|غړیتوب|xubinnimo|üyelik|endamtî/i.test(subject);
        await dispatchBilingualContactEmail({
          deptKey: isMemTopic ? "membership" : "general",
          deptTagNb: isMemTopic ? "Medlemskap" : "Kontakt",
          deptTagAr: isMemTopic ? "شؤون العضوية" : "راسلنا",
          fullName, phone, email,
          topic: subject,
          titleLine: "",
          message: msg,
          fbEl: fb,
          submitBtn: document.getElementById("btn-ct-submit"),
          ct
        });
      });
    }

    const helpForm = document.getElementById("help-request-form");
    if (helpForm) {
      helpForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fb = document.getElementById("hlp-feedback");
        const fullName = document.getElementById("hlp-name").value.trim();
        const rawPhone = document.getElementById("hlp-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone) || rawPhone;
        const email = document.getElementById("hlp-email").value.trim();
        const helpType = document.getElementById("hlp-type").value.trim();
        const msg = document.getElementById("hlp-msg").value.trim();
        if (!validateAllFields(fullName, phone, email, helpType, msg, fb)) return;
        if (!checkContactAntiSpam(fb)) return;

        await dispatchBilingualContactEmail({
          deptKey: "help",
          deptTagNb: "KONFIDENSIELT – Hjelpeforespørsel",
          deptTagAr: "سري – طلب مساعدة",
          fullName, phone, email,
          topic: helpType,
          titleLine: "",
          message: msg,
          fbEl: fb,
          submitBtn: document.getElementById("btn-hlp-submit"),
          ct
        });
      });
    }

    const sugForm = document.getElementById("suggestion-send-form");
    if (sugForm) {
      sugForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fb = document.getElementById("sug-feedback");
        const fullName = document.getElementById("sug-name").value.trim();
        const rawPhone = document.getElementById("sug-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone) || rawPhone;
        const email = document.getElementById("sug-email").value.trim();
        const area = document.getElementById("sug-area").value.trim();
        const sugTitle = document.getElementById("sug-title").value.trim();
        const msg = document.getElementById("sug-msg").value.trim();
        if (!validateAllFields(fullName, phone, email, area, msg, fb, sugTitle)) return;
        if (!checkContactAntiSpam(fb)) return;

        await dispatchBilingualContactEmail({
          deptKey: "suggestions",
          deptTagNb: "Medlemsforslag",
          deptTagAr: "مقترح عضو",
          fullName, phone, email,
          topic: area,
          titleLine: sugTitle,
          message: msg,
          fbEl: fb,
          submitBtn: document.getElementById("btn-sug-submit"),
          ct
        });
      });
    }

    const memcForm = document.getElementById("membership-contact-form");
    if (memcForm) {
      memcForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fb = document.getElementById("memc-feedback");
        const fullName = document.getElementById("memc-name").value.trim();
        const rawPhone = document.getElementById("memc-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone) || rawPhone;
        const email = document.getElementById("memc-email").value.trim();
        const memType = document.getElementById("memc-type").value.trim();
        const msg = document.getElementById("memc-msg").value.trim();
        if (!validateAllFields(fullName, phone, email, memType, msg, fb)) return;
        if (!checkContactAntiSpam(fb)) return;

        await dispatchBilingualContactEmail({
          deptKey: "membership",
          deptTagNb: "Medlemskap",
          deptTagAr: "شؤون العضوية",
          fullName, phone, email,
          topic: memType,
          titleLine: "",
          message: msg,
          fbEl: fb,
          submitBtn: document.getElementById("btn-memc-submit"),
          ct
        });
      });
    }
  }


  window.__NKS_MOD_CONTACT_JANAZAH = {
    renderContact: renderContactModal,
    renderJanazah: renderJanazahModal,
    getDefaults: (l) => ({
      janazah: JZ_I18N[l] || JZ_I18N.nb,
      contact: C_TXT[l] || C_TXT.nb
    })
  };
})();
