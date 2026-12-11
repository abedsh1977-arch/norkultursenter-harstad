// Official Bylaws Data (NKS vedtekter 16.11.26) in 4 Languages: nb, en, ar, ur
const BYLAWS_DATA = {
  nb: {
    bismillah: "BismiLLaahir-Rahmaanir-Rahiim (I Allahs navn Den nåderike Den barmhjertige)",
    downloadLabel: "Last ned offisielt dokument (DOCX)",
    sections: [
      {
        title: "1. NAVN, STATUS OG ADRESSE",
        items: [
          "Samfunnets navn skal være Nor Kultursenter Norge (Norway), heretter forkortet til NKS.",
          "NKS skal være en ideell, religiøs og kulturell organisasjon, og skal finansiere sin virksomhet gjennom økonomiske bidrag, gaver og andre legitime kilder.",
          "NKS sin besøksadresse er Skolegata 6 b, 9404 Harstad (ny eiendom: Strandgata 19, 9405 Harstad)."
        ]
      },
      {
        title: "2. MÅLSETTINGER OG AKTIVITETER",
        items: [
          "NKS sin målsetting skal være å tjene interessene til Islam og det muslimske samfunnet i Harstad på en slik måte at medlemmene kan praktisere islam som en fullkommen livsretning. I alle sine aktiviteter skal NKS respektere og uten unntak rette seg etter landets lover såfremt sistnevnte ikke kommer i konflikt med Islams åndelige prinsipper.",
          "Gi islamsk, verdslig og åndelig rettledning i overensstemmelse med Koranen og Sunnah, og undervise i den hellige Koranen, Sunnah til Profeten Muhammed (fred være med ham) og islamsk rettslære for både barn og voksne.",
          "Hjelpe det muslimske samfunnet med å organisere religiøse, veldedige, kommunale, kulturelle, undervisningsmessige, sosiale, vitenskapelige og tekniske aktiviteter.",
          "Mobilisere og koordinere menneskelige og materielle ressurser for kontinuerlig forbedring, samt sørge for fasiliteter for religiøse forpliktelser, sosiale aktiviteter og kulturell utveksling blant muslimer og ikke-muslimer.",
          "Fremme forståelse for islamske verdier, lede seminarer og kurs (på norsk, engelsk, arabisk og morsmål) for å hjelpe medlemmene med integrering i det norske samfunnet som lovlydige borgere med god moral.",
          "Samle inn midler gjennom lovmessige kilder som Zakaat, Sadaqah og Waqf. Zakaatfondet skal settes til side og fordeles i overensstemmelse med Koranen.",
          "NKS er et felles samfunn for alle muslimer og skal ikke kontrolleres av enkeltpersoner, familier, stammer eller politiske partier. Enhver tendens til slik kontroll er ulovlig og i strid med samfunnets verdier og må stoppes umiddelbart."
        ]
      },
      {
        title: "3. MEDLEMSSKAP OG MEDLEMSFUNKSJON",
        items: [
          "Generell kvalifikasjon for medlemskap i NKS skal være den islamske tro (Shahadah, Salat, Zakaat, Faste i Ramadan, Hajj, og troen på Allah, Hans engler, skrifter, profeter, dommedag og skjebnen).",
          "NKS er en frivillig-veldedig organisasjon; de som tilbyr sin tjeneste gratis skal prioriteres foran lønnet arbeid.",
          "Medlemmene klassifiseres i to kategorier: Bofaste regulære medlemmer (bosatt i Troms eller andre deler av Norge) og ikke-bofaste regulære medlemmer (midlertidig opphold som studenter, asylsøkere m.m.).",
          "Medlemskap oppnås gjennom skriftlig søknad til sekretariatet og godkjennes av styremedlemmer. Medlemskap kan avsluttes skriftlig til styret; ved familiemedlemskap representerer familiens overhode umyndige medlemmer.",
          "Alle regulære medlemmer som er 18 år har stemmerett og kan stille til valg i NKS i henhold til valgsystemet.",
          "Styringskomiteen kan foreslå suspensjon til Shura-komiteen ved skadelig oppførsel; Generalforsamlingen (GF) kan oppheve medlemskap med kvalifisert flertall."
        ]
      },
      {
        title: "4. BESTEMMELSER OG INTERNE REGLER",
        items: [
          "Det øverste styrende organet i NKS er Generalforsamlingen (GF), og utøvende organ er Styringskomiteen (SK/Styret).",
          "Regler og prosedyrer bygger på Koranen, Sunnah og Shari'a med vekt på ansvarlighet, sunn fornuft, brorskapsånd og gjensidig respekt overfor medlemmer samt det norske og internasjonale samfunnet.",
          "På møter skal det alltid etterstrebes enighet (Ijma'a), eller to tredjedeler flertall av avgitte stemmer.",
          "Ved ledig verv kan Styringskomiteen utnevne et regulært medlem innen 4 uker (kan omgjøres av GF). Frivillighetsprinsippet gjelder alltid ved valg av tjenestemenn.",
          "Medlemmer som ønsker å stille til lederposisjon i Styringskomiteen må ha vært medlem i NKS i tre år. Avstemning på GF skal skje skriftlig."
        ]
      },
      {
        title: "5. GENERALFORSAMLINGEN (GF)",
        items: [
          "Generalforsamlingen er organisasjonens høyeste myndighet og møtes regelmessig hvert år i Moskeen i Harstad (ekstraordinær GF kan innkalles ved behov).",
          "GF utpeker en valgkomité på 3 personer hvert 2. år (første gang i 2026) som innstiller kandidater til Styringskomiteen.",
          "Innkalling med dagsorden og eventuelle vedtektsendringer sendes ut minst 2 uker i forveien. Forslag fra medlemmer må mottas skriftlig minst 2 uker før GF.",
          "Beslutningsdyktighet: Halvparten av stemmeberettigede medlemmer + 2 fra SK, eller alternativt minst 79 stemmeberettigede medlemmer + Styreleder/Generalsekretær og halvparten av øvrige SK-medlemmer.",
          "GF vedtar normer, oppretter komiteer, velger tjenestemenn, evaluerer aktiviteter, godkjenner budsjett og kan endre vedtekter med 2/3 flertall (oppløsning krever enstemmighet).",
          "Hvert regulært medlem over 18 år har én stemme. Fullmakt (maks én per person) kan innvilges ved gyldig forfall meldt på forhånd."
        ]
      },
      {
        title: "6. STYRINGSKOMITEEN (STYRET)",
        items: [
          "Styringskomiteen er det utøvende organet som velges av GF hvert annet år etter innstilling fra valgkomiteen.",
          "Styringskomiteen består av 7 medlemmer – 4 menn og 3 kvinner – som gjenspeiler NKS sitt mangfold, samt 3 varamedlemmer der begge kjønn er representert.",
          "Titulære roller: Styreleder, Nestleder/Generalsekretær, Økonomisekretær (styremedlem) og 4 Styremedlemmer.",
          "Styret møtes minst én gang i måneden. Styremedlemmer skal være bosatt i Harstad eller i umiddelbar nærhet, og minst halvparten må være til stede for beslutningsdyktighet."
        ]
      },
      {
        title: "7. FINANSIERING OG FISKALADMINISTRASJON",
        items: [
          "NKS finansieres gjennom medlemskontingenter, tilskudd, gaver, waqf og andre lovmessige inntektskilder. Regnskapsåret følger kalenderåret (1. januar – 31. desember).",
          "Regnskapsbøker gjøres tilgjengelig for innsyn innen 2 uker dersom minst 20 medlemmer ber om det gjennom GF.",
          "Kun Styreleder og Generalsekretær har tilgang til NKS sine bankkonti (med mindre GF/Shura bestemmer annet).",
          "For prosjekter over NOK 10 000 må det søkes godkjennelse fra Styret. Maks uttak på kort tilhørende NKS er NOK 10 000,- pr. uttak."
        ]
      },
      {
        title: "8. ENDRINGER OG ERKLÆRING OM VEDTAKELSE",
        items: [
          "Vedtektene kan kun endres på Generalforsamlingen med kvalifisert flertall (2/3).",
          "Forslag til endringer må sendes skriftlig til Generalsekretæren minst 4 uker før GF, og distribueres til medlemmene senest 2 uker før GF.",
          "Forslag med minst 50 medlemmers signatur fremmes direkte til GF; forslag med færre enn 50 må godkjennes av Styret først.",
          "Erklæring: Disse vedtektene ble vedtatt i generalforsamling avholdt i 2026."
        ]
      }
    ]
  },
  en: {
    bismillah: "In the Name of Allah, the Most Gracious, the Most Merciful",
    downloadLabel: "Download Official Document (DOCX)",
    sections: [
      {
        title: "1. NAME, STATUS & ADDRESS",
        items: [
          "The name of the community is Nor Kultursenter Norge (Norway), abbreviated as NKS.",
          "NKS is a non-profit religious and cultural organization financed through contributions, gifts, and other legitimate sources.",
          "Registered visiting address: Skolegata 6 b, 9404 Harstad (new mosque property: Strandgata 19, 9405 Harstad)."
        ]
      },
      {
        title: "2. OBJECTIVES & ACTIVITIES",
        items: [
          "To serve the interests of Islam and the Muslim community in Harstad so members can practice Islam as a complete way of life, while strictly respecting Norwegian law.",
          "Provide guidance according to the Quran and Sunnah, and teach the Holy Quran, Sunnah of Prophet Muhammad (PBUH), and Islamic jurisprudence for children and adults.",
          "Organize religious, charitable, cultural, educational, social, scientific, and technical activities, and provide facilities for worship and cultural exchange.",
          "Conduct seminars and courses in Norwegian, English, Arabic, and mother tongues to support positive integration into Norwegian society as law-abiding citizens.",
          "Collect legitimate funds such as Zakaat, Sadaqah, and Waqf; Zakaat funds are ring-fenced and distributed strictly according to the Quran.",
          "NKS belongs to all Muslims and must never be controlled by any individual, family, tribe, or political party. Any such attempt is unlawful and must be stopped immediately."
        ]
      },
      {
        title: "3. MEMBERSHIP & MEMBER RIGHTS",
        items: [
          "General qualification is the Islamic faith (Shahadah, Salat, Zakaat, Fasting in Ramadan, Hajj, and the six articles of faith).",
          "NKS operates on the principle of voluntarism; unpaid volunteers are prioritized over paid roles.",
          "Members are categorized as resident regular members (living in Troms/Norway) and non-resident regular members (temporary stay such as students/asylum seekers).",
          "Membership is granted via written application approved by the board and may be terminated in writing. Parents represent minors in family memberships.",
          "All regular members aged 18+ have voting rights and may stand for election.",
          "Suspension may be proposed for harmful conduct; expulsion requires a qualified majority at the General Assembly (GF)."
        ]
      },
      {
        title: "4. PROVISIONS & INTERNAL RULES",
        items: [
          "The General Assembly (GF) is the supreme authority; the Board (Styringskomiteen) is the executive body.",
          "Procedures follow the Quran and Sunnah with emphasis on accountability, sound judgment, brotherhood, and mutual respect.",
          "Decisions seek consensus (Ijma'a) or a two-thirds majority. Voting at the General Assembly is conducted in writing.",
          "Candidates for Chairperson of the Board must have been NKS members for at least 3 years. Vacant positions may be filled by the Board within 4 weeks (subject to GF review)."
        ]
      },
      {
        title: "5. THE GENERAL ASSEMBLY (GF)",
        items: [
          "Meets annually at the Mosque in Harstad (extraordinary GF may be called when needed). Notice and agenda are sent at least 2 weeks in advance.",
          "Appoints a 3-member Election Committee every 2 years (starting in 2026) to nominate Board candidates.",
          "Quorum: Half of voting members + 2 Board members, or at least 79 voting members + Chair/Secretary General and half of the remaining Board.",
          "GF elects officers, approves budgets/plans, amends bylaws by 2/3 majority, and grants one vote per member aged 18+ (max 1 proxy per person with prior notice)."
        ]
      },
      {
        title: "6. THE BOARD (STYRINGSKOMITEEN)",
        items: [
          "Elected by the General Assembly every 2 years based on the Election Committee's nominations.",
          "Consists of 7 members — 4 men and 3 women — reflecting NKS diversity, plus 3 deputy members representing both genders.",
          "Roles: Chairperson, Deputy Chair/Secretary General, Financial Secretary, and 4 Board Members.",
          "Meets at least once a month. Board members must reside in Harstad or its immediate vicinity; at least half must attend for quorum."
        ]
      },
      {
        title: "7. FINANCING & FISCAL ADMINISTRATION",
        items: [
          "Funded by memberships, grants, donations, waqf, and legitimate income. Fiscal year: January 1 – December 31.",
          "Financial records are open for inspection within 2 weeks upon request by at least 20 members via GF.",
          "Only the Chairperson and Secretary General have access to NKS bank accounts unless otherwise decided by GF/Shura.",
          "Projects exceeding NOK 10,000 require Board approval. Maximum withdrawal per card transaction is NOK 10,000."
        ]
      },
      {
        title: "8. AMENDMENTS & ADOPTION",
        items: [
          "Bylaws may only be amended by the General Assembly with a 2/3 qualified majority.",
          "Proposals must be submitted in writing at least 4 weeks before GF and distributed to members at least 2 weeks prior.",
          "Proposals signed by at least 50 members go directly to GF; those with fewer than 50 require prior Board approval.",
          "Adopted at the General Assembly held in 2026."
        ]
      }
    ]
  },
  ar: {
    bismillah: "بسم الله الرحمن الرحيم",
    downloadLabel: "تحميل الملف الرسمي للنظام الأساسي (DOCX)",
    sections: [
      {
        title: "1. الاسم والصفة القانونية والعنوان",
        items: [
          "اسم المجتمع هو «مركز نور الثقافي – النرويج» (Nor Kultursenter Norge)، ويُختصر بـ (NKS).",
          "يُعد المركز منظمة دينية وثقافية غير ربحية، ويموّل أنشطته عبر المساهمات المالية والهبات والمصادر المشروعة الأخرى.",
          "عنوان الزيارة المسجل في الوثيقة: Skolegata 6 b, 9404 Harstad (والمبنى الجديد للمسجد: Strandgata 19, 9405 Harstad)."
        ]
      },
      {
        title: "2. الأهداف والأنشطة",
        items: [
          "خدمة مصالح الإسلام والمجتمع المسلم في هارستاد لتمكين الأعضاء من ممارسة الإسلام كمنهج حياة متكامل، مع الالتزام التام بقوانين البلاد بما لا يتعارض مع الثوابت الإسلامية.",
          "تقديم الإرشاد الديني والدنيوي وفق القرآن والسنة، وتعليم القرآن الكريم وسنة النبي محمد ﷺ والفقه الإسلامي للأطفال والكبار.",
          "تنظيم الأنشطة الدينية والخيرية والثقافية والتعليمية والاجتماعية والعلمية، وتوفير المرافق اللازمة للعبادة والتبادل الثقافي بين المسلمين وغير المسلمين.",
          "تنظيم ندوات ودورات باللغات النرويجية والإنجليزية والعربية واللغة الأم لمساعدة الأعضاء على الاندماج الإيجابي في المجتمع النرويجي كمواطنين صالحين.",
          "جمع الموارد بالطرق المشروعة مثل الزكاة والصدقات والوقف، مع فصل أموال الزكاة وتوزيعها وفق المصارف القرآنية.",
          "المركز مجتمع مشترك لجميع المسلمين، ويُحظر تماماً سيطرة أي فرد أو عائلة أو قبيلة أو حزب سياسي عليه؛ وأي محاولة لذلك تُعد مخالفة جسيمة يجب إيقافها فوراً."
        ]
      },
      {
        title: "3. العضوية وحقوق الأعضاء",
        items: [
          "الشرط العام للعضوية هو الإيمان بالإسلام وأركانه الخمسة وأركان الإيمان الستة.",
          "يقوم المركز على مبدأ العمل التطوعي الخيري، وتُعطى الأولوية لمن يقدم خدمته تطوعاً لله تعالى على العمل المأجور.",
          "ينقسم الأعضاء إلى فئتين: أعضاء دائمون مقيمون في ترومس أو النرويج، وأعضاء غير مقيمين (إقامة مؤقتة كالطلاب وطالبي اللجوء).",
          "تُكتسب العضوية بطلب خطي يوافق عليه المجلس، ويمكن إنهاؤها بإشعار خطي، ويمثل رب الأسرة الأبناء القاصرين.",
          "يحق لكل عضو دائم بلغ 18 عاماً التصويت والترشح لمناصب المركز وفق النظام الانتخابي.",
          "يمكن لمجلس الإدارة اقتراح تعليق عضوية من يضر بأهداف المركز، وللجمعية العمومية إلغاء العضوية بأغلبية مؤهلة."
        ]
      },
      {
        title: "4. الأحكام والقواعد الداخلية",
        items: [
          "الجمعية العمومية (GF) هي السلطة العليا في المركز، ومجلس الإدارة (SK) هو الجهاز التنفيذي.",
          "تُدار الاجتماعات والأنشطة وفق القرآن والسنة مع مراعاة المسؤولية والحكمة وروح الأخوّة والاحترام المتبادل تجاه الأعضاء والمجتمع النرويجي.",
          "يُسعى دائماً لتحقيق الإجماع في القرارات، وإلا فبأغلبية الثلثين. ويكون التصويت في الجمعية العمومية كتابياً.",
          "يُشترط فيمن يترشح لمنصب رئيس مجلس الإدارة أن يكون عضواً في المركز لمدة لا تقل عن 3 سنوات. وفي حال شغور مقعد، يملؤه المجلس خلال 4 أسابيع (مع حق الجمعية العمومية في المراجعة)."
        ]
      },
      {
        title: "5. الجمعية العمومية (GF)",
        items: [
          "تعقد الجمعية العمومية اجتماعاً سنوياً منتظماً في مسجد هارستاد (ويمكن عقد اجتماع استثنائي عند الحاجة)، وتُرسل الدعوة وجدول الأعمال قبل أسبوعين على الأقل.",
          "تُعيّن الجمعية العمومية لجنة انتخابات من 3 أشخاص كل سنتين (بدءاً من عام 2026) لترشيح أعضاء مجلس الإدارة.",
          "النصاب القانوني: حضور نصف الأعضاء أصحاب حق التصويت + عضوين من المجلس، أو حضور 79 عضواً على الأقل + الرئيس أو الأمين العام ونصف بقية أعضاء المجلس.",
          "تتولى الجمعية انتخاب المسؤولين، إقرار الميزانية والخطط، وتعديل النظام الأساسي بأغلبية الثلثين (بينما يتطلب حل المركز إجماع كافة الأعضاء). ولكل عضو (18+ سنة) صوت واحد، مع جواز التوكيل لمرة واحدة فقط بإشعار مسبق."
        ]
      },
      {
        title: "6. مجلس الإدارة (Styringskomiteen)",
        items: [
          "هو الجهاز التنفيذي الذي تنتخبه الجمعية العمومية كل سنتين بناءً على توصية لجنة الانتخابات.",
          "يتكون مجلس الإدارة من 7 أعضاء — 4 رجال و3 نساء — يعكسون تنوع المجتمع، إضافة إلى 3 أعضاء احتياطيين يُمثَّل فيهما الجنسان.",
          "المناصب الأساسية: رئيس المجلس، نائب الرئيس/الأمين العام، الأمين المالي، و4 أعضاء مجلس إدارة.",
          "يجتمع المجلس مرة واحدة شهرياً على الأقل، ويجب أن يكون أعضاؤه مقيمين في هارستاد أو محيطها المباشر، ويكتمل النصاب بحضور نصف الأعضاء على الأقل."
        ]
      },
      {
        title: "7. التمويل والإدارة المالية",
        items: [
          "يموّل المركز من الاشتراكات، المنح الحكومية، التبرعات، الوقف، والمصادر المشروعة. تبدأ السنة المالية في 1 يناير وتنتهي في 31 ديسمبر.",
          "تُتاح الدفاتر المالية للاطلاع خلال أسبوعين إذا طلب ذلك 20 عضواً على الأقل عبر الجمعية العمومية.",
          "يقتصر حق الوصول إلى الحسابات البنكية للمركز على رئيس المجلس والأمين العام فقط (ما لم تقرر الجمعية العمومية غير ذلك).",
          "تتطلب المشاريع التي تتجاوز 10,000 كرونة موافقة مجلس الإدارة، والحد الأقصى للسحب ببطاقة المركز هو 10,000 كرونة في العملية الواحدة."
        ]
      },
      {
        title: "8. التعديلات وإقرار الاعتماد",
        items: [
          "لا يجوز تعديل النظام الأساسي إلا في اجتماع الجمعية العمومية بأغلبية الثلثين.",
          "تُقدّم مقترحات التعديل كتابياً للأمين العام قبل 4 أسابيع على الأقل من موعد الجمعية، وتُوزّع على الأعضاء قبل أسبوعين على الأقل.",
          "المقترح الموقع من 50 عضواً فأكثر يُعرض مباشرة على الجمعية العمومية، وما دون ذلك يتطلب موافقة المجلس أولاً.",
          "إقرار الاعتماد: تم اعتماد هذا النظام الأساسي في اجتماع الجمعية العمومية المنعقد عام 2026."
        ]
      }
    ]
  },
  ur: {
    bismillah: "بسم اللہ الرحمن الرحیم",
    downloadLabel: "سرکاری آئین ڈاؤن لوڈ کریں (DOCX)",
    sections: [
      {
        title: "1. نام، حیثیت اور پتہ",
        items: [
          "تنظیم کا نام نور کلچرل سینٹر ناروے (NKS) ہے۔",
          "یہ ایک غیر منافع بخش مذہبی و ثقافتی ادارہ ہے جو عطیات، تحائف اور جائز ذرائع سے اپنے اخراجات پورا کرتا ہے۔",
          "دستاویز میں درج پتہ: Skolegata 6 b, 9404 Harstad (مسجد کی نئی عمارت: Strandgata 19, 9405 Harstad)۔"
        ]
      },
      {
        title: "2. مقاصد اور سرگرمیاں",
        items: [
          "ہارسٹاد میں اسلام اور مسلم کمیونٹی کی خدمت اور ناروے کے قوانین کا احترام کرتے ہوئے اسلامی طرزِ زندگی کی تعلیم و ترویج۔",
          "بچوں اور بڑوں کے لیے قرآن کریم، سنتِ نبوی ﷺ اور اسلامی فقہ کی تعلیم کا اہتمام۔",
          "مذہبی، فلاحی، ثقافتی، تعلیمی اور سماجی سرگرمیوں کا انعقاد اور نارویجن معاشرے میں مثبت انضمام کے لیے سیمینارز و کورسز۔",
          "زکوٰۃ، صدقات اور وقف کے ذریعے فنڈز اکٹھا کرنا؛ زکوٰۃ فنڈ کو الگ رکھ کر قرآن کے مطابق تقسیم کیا جاتا ہے۔",
          "یہ مرکز تمام مسلمانوں کا مشترکہ ہے اور کسی فرد، خاندان، قبیلے یا سیاسی جماعت کا اس پر قبضہ غیر قانونی ہے جسے فوراً روکا جائے گا۔"
        ]
      },
      {
        title: "3. رکنیت اور اراکین کے حقوق",
        items: [
          "رکنیت کی بنیادی شرط اسلامی عقیدہ اور ارکانِ اسلام پر ایمان ہے۔",
          "یہ ایک رضاکارانہ ادارہ ہے؛ بلا معاوضہ خدمت کرنے والوں کو تنخواہ دار افراد پر ترجیح دی جاتی ہے۔",
          "اراکین کی دو اقسام ہیں: مستقل مقیم اراکین اور عارضی مقیم اراکین (طلبہ، پناہ گزین وغیرہ)۔",
          "18 سال یا اس سے زائد عمر کے تمام مستقل اراکین کو ووٹ دینے اور الیکشن لڑنے کا حق حاصل ہے۔"
        ]
      },
      {
        title: "4. داخلی قواعد و ضوابط",
        items: [
          "جنرل اسمبلی (GF) سب سے اعلیٰ ادارہ ہے اور بورڈ (Styringskomiteen) انتظامی ادارہ ہے۔",
          "فیصلوں میں اتفاقِ رائے (اجماع) یا دو تہائی اکثریت کو ترجیح دی جاتی ہے، اور جنرل اسمبلی میں ووٹنگ تحریری ہوتی ہے۔",
          "بورڈ کے چیئرمین کے عہدے کے لیے کم از کم 3 سال کی رکنیت لازمی ہے۔"
        ]
      },
      {
        title: "5. جنرل اسمبلی (GF)",
        items: [
          "ہر سال ہارسٹاد کی مسجد میں باقاعدہ اجلاس ہوتا ہے، جس کا نوٹس کم از کم 2 ہفتے پہلے دیا جاتا ہے۔",
          "جنرل اسمبلی ہر 2 سال بعد (2026 سے) 3 رکنی الیکشن کمیٹی مقرر کرتی ہے جو بورڈ کے امیدوار نامزد کرتی ہے۔",
          "کورم: نصف ووٹنگ اراکین + 2 بورڈ اراکین، یا کم از کم 79 ووٹنگ اراکین + چیئرمین/جنرل سیکرٹری اور نصف باقی بورڈ اراکین۔",
          "آئین میں ترمیم کے لیے دو تہائی اکثریت درکار ہے۔ 18+ عمر کے ہر رکن کا ایک ووٹ ہے۔"
        ]
      },
      {
        title: "6. بورڈ آف ڈائریکٹرز (Styringskomiteen)",
        items: [
          "جنرل اسمبلی ہر دو سال بعد الیکشن کمیٹی کی سفارش پر بورڈ کا انتخاب کرتی ہے۔",
          "بورڈ 7 اراکین — 4 مرد اور 3 خواتین — پر مشتمل ہوگا، اور 3 متبادل اراکین (دونوں اصناف سے) ہوں گے۔",
          "عہدے: چیئرمین، نائب چیئرمین/جنرل سیکرٹری، فنانشل سیکرٹری، اور 4 بورڈ اراکین۔",
          "بورڈ کا اجلاس مہینے میں کم از کم ایک بار ہوتا ہے اور اراکین کا ہارسٹاد یا قریبی علاقے کا رہائشی ہونا ضروری ہے۔"
        ]
      },
      {
        title: "7. مالیات اور حسابات",
        items: [
          "مالی سال 1 جنوری سے 31 دسمبر تک ہوتا ہے۔ کم از کم 20 اراکین کی درخواست پر 2 ہفتوں کے اندر حسابات معائنے کے لیے پیش کیے جائیں گے۔",
          "بینک اکاؤنٹس تک رسائی صرف چیئرمین اور جنرل سیکرٹری کو ہوگی۔",
          "10,000 کرونر سے زائد کے منصوبوں کے لیے بورڈ کی منظوری ضروری ہے، اور کارڈ سے زیادہ سے زیادہ 10,000 کرونر نکالے جا سکتے ہیں۔"
        ]
      },
      {
        title: "8. ترامیم اور منظوری",
        items: [
          "آئین میں ترمیم صرف جنرل اسمبلی میں دو تہائی اکثریت سے ہو سکتی ہے۔",
          "ترمیم کی تحریری تجویز اجلاس سے 4 ہفتے قبل جمع کرانا ہوگی۔ 50 یا زیادہ اراکین کے دستخط والی تجویز براہ راست جنرل اسمبلی میں پیش ہوگی۔",
          "یہ آئین 2026 میں منعقد ہونے والی جنرل اسمبلی میں منظور کیا گیا۔"
        ]
      }
    ]
  }
};
