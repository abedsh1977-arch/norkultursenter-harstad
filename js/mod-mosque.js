/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MODULE: MOSQUE, PLANS & QIBLA (v11.60)
   Loaded on-demand ONLY when user opens the Mosque modal (0 KB on homepage!)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, buildPrintLayoutHtml, getSiteOriginUrl, isRtlLangCode,
    openWhatsAppShare, resolveMosquePageHtml, respImgAttrs,
    safeHref, safeHtml, safeMediaUrl, stripLeadingEmoji
  } = B;

  const MOSQUE_PLAN_UI = {
    nb: {
      tabCurrent: "🕌 Dagens moské & Qibla",
      tabVision: "🏗️ Fremtidsvisjon & plantegninger",
      tabPlan: "📋 Gjennomføringsplan & faser",
      calloutText: "Se hvordan vi planlegger å oppgradere hele moskeen i Strandgata 19 – med innvendig og utvendig planløsning samt faser.",
      calloutBtnVision: "🏗️ Se fremtidige planer",
      calloutBtnPlan: "📋 Se gjennomføringsplan",
      visionBannerTitle: "Fremtidsvisjon – Nor Kultursenter Harstad etter helhetsoppgradering",
      interiorTitle: "📐 Innvendig plantegning & romfordeling (etter oppgradering)",
      exteriorTitle: "🏛️ Utvendig plan, fasade & tilgjengelighet",
      schematicInteriorNote: "Illustrativ planoversikt – styret kan laste opp endelige arkitekttegninger/3D-bilder direkte fra kontrollpanelet.",
      schematicExteriorNote: "Illustrativ fasadeskisse av senterbygget i Strandgata 19 – kan erstattes med arkitekttegning eller 3D-modell fra kontrollpanelet.",
      zoomHint: "🔍 Klikk på tegningen for å åpne i full størrelse",
      svgMenHall: "Hovedbønnesal (Menn)",
      svgQibla: "Qibla ${qiblaDeg}° SØ",
      svgWomenHall: "Bønnesal (Kvinner)",
      svgWudu: "Oppvarmet Wudu & HC",
      svgSchool: "Koranskolen (Klasserom)",
      svgFamily: "Familierom & Kjøkken",
      svgOffice: "Bibliotek & Kontor",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "Tak, snøsikring & isolasjon",
      svgSign: "NOR KULTURSENTER HARSTAD",
      svgRamp: "Rampe / HC-inngang",
      svgHeat: "Varmepumpe & Energi",
      svgPark: "Parkering & Barnevogn",
      interiorZones: [
        { icon: "🕌", t: "Hovedbønnesal (Menn)", d: "Utvidet sal orientert mot Qibla (${qiblaDeg}° SØ) med akustikkplater, varm belysning, nytt teppe og moderne lydanlegg." },
        { icon: "🧕", t: "Bønnesal for kvinner", d: "Skjermet, lys og komfortabel bønnesal med egen inngang, lydoverføring og rolig barnekrok." },
        { icon: "💧", t: "Oppvarmede Wudu- & HC-rom", d: "Moderne, sklisikre og oppvarmede vaskerom for menn og kvinner, inkludert universelt utformet toalett." },
        { icon: "📖", t: "Koranskolens klasserom", d: "Lyse undervisningsrom med tavler og ergonomiske pulter for barn og ungdom i helgene." },
        { icon: "☕", t: "Familie-, ungdomsrom & kjøkken", d: "Fellesareal for sosialt samvær, foredrag, Ramadan-iftar og ungdomskvelder." },
        { icon: "📚", t: "Bibliotek & administrasjon", d: "Stille lesehjørne med flerspråklig litteratur samt ryddig kontor for styret og rådgivning." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "Bevaringsverdig fasade & tak", d: "Skånsom rehabilitering av byggets historiske fasade, taktekking og sikker snø-/vanndrenering." },
        { icon: "❄️", t: "Arktisk isolasjon & oppvarming", d: "Etterisolering, nye energieffektive vinduer og varmepumper som gir lun varme og lavere strømregning." },
        { icon: "♿", t: "Universell utforming (Rampe)", d: "Trinnfri adkomst for rullestol, eldre og barnevogner med varm, innbydende utebelysning." },
        { icon: "🪧", t: "Verdig skilting & uteområde", d: "Tydelig NKS-skilt mot Strandgata, ryddig inngangsparti samt sone for sykler og parkering." }
      ],
      planBannerTitle: "Gjennomføringsplan, styring & kvalitetssikring",
      overallLbl: "Samlet fremdrift i vedlikeholdsplanen",
      stDone: "✅ Fullført",
      stProg: "🔨 Pågår nå",
      stPlan: "🗓️ Planlagt",
      pdfHead: "📄 Vedlagte arkitekttegninger & prosjektplan (PDF)",
      pdfOpen: "Åpne PDF ↗",
      pdfDl: "⬇️ Last ned PDF",
      supportCtaTitle: "💛 Vil du bidra til oppgraderingen av moskeen?",
      supportCtaDesc: "Alle bidrag – faste månedlige gaver eller engangsbeløp – går direkte til vedlikehold og utvikling av Strandgata 19.",
      supportCtaBtn: "💛 Støtt prosjektet nå"
    },
    en: {
      tabCurrent: "🕌 Current Mosque & Qibla",
      tabVision: "🏗️ Post-Renovation Vision & Plans",
      tabPlan: "📋 Execution Plan & Phases",
      calloutText: "Explore how we plan to fully renovate Strandgata 19 — including interior & exterior floorplans and our phased execution roadmap.",
      calloutBtnVision: "🏗️ View Future Plans",
      calloutBtnPlan: "📋 View Execution Plan",
      visionBannerTitle: "Future Vision – Nor Kultursenter Harstad After Full Renovation",
      interiorTitle: "📐 Interior Floorplan & Space Allocation (Post-Renovation)",
      exteriorTitle: "🏛️ Exterior Plan, Facade & Accessibility",
      schematicInteriorNote: "Illustrative schematic layout — the board can upload final architectural blueprints or 3D renders directly from the Admin Panel.",
      schematicExteriorNote: "Illustrative exterior schematic of the center building at Strandgata 19 — replaceable with official architectural drawings from the Admin Panel.",
      zoomHint: "🔍 Click blueprint image to view full size",
      svgMenHall: "Men's Main Prayer Hall",
      svgQibla: "Qibla ${qiblaDeg}° SE",
      svgWomenHall: "Women's Prayer Hall",
      svgWudu: "Heated Wudu & Accessible WC",
      svgSchool: "Quran School Classrooms",
      svgFamily: "Family Hall & Kitchen",
      svgOffice: "Library & Office",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "Roof, Snow Drainage & Insulation",
      svgSign: "NOR KULTURSENTER HARSTAD",
      svgRamp: "Step-Free Ramp Entry",
      svgHeat: "Heat Pumps & Energy",
      svgPark: "Parking & Stroller Bay",
      interiorZones: [
        { icon: "🕌", t: "Men's Main Prayer Hall", d: "Expanded Qibla-aligned hall (${qiblaDeg}° SE) with acoustic ceiling panels, warm LED lighting, new prayer carpet, and clear audio." },
        { icon: "🧕", t: "Women's Prayer Hall", d: "Bright, private hall with dedicated entrance, clear audio link, and a calm family/mother-child corner." },
        { icon: "💧", t: "Heated Wudu & Accessible WC", d: "Modern, slip-resistant heated ablution rooms for men and women plus a wheelchair-accessible restroom." },
        { icon: "📖", t: "Quran School Classrooms", d: "Well-lit classrooms with modern boards and comfortable seating for weekend Quran and Arabic lessons." },
        { icon: "☕", t: "Family/Youth Hall & Kitchen", d: "Welcoming shared lounge for community gatherings, Ramadan iftar, lectures, and youth evenings." },
        { icon: "📚", t: "Library & Center Office", d: "Quiet multilingual reading nook and organized administrative office for board services and counseling." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "Historic Facade & Roof", d: "Careful restoration of the building's historic facade, roof weatherproofing, and Arctic snow/rain drainage." },
        { icon: "❄️", t: "Arctic Insulation & Heating", d: "Upgraded thermal insulation, energy-efficient windows, and modern heat pumps for warm winters and lower energy costs." },
        { icon: "♿", t: "Accessible Entrance (Ramp)", d: "Step-free ramp for wheelchairs, elders, and strollers complemented by warm welcoming entrance lighting." },
        { icon: "🪧", t: "Dignified Signage & Grounds", d: "Clear NKS exterior sign facing Strandgata, tidy courtyard, and organized parking/bike bay." }
      ],
      planBannerTitle: "Implementation Strategy, Governance & Quality Assurance",
      overallLbl: "Overall Renovation Plan Progress",
      stDone: "✅ Completed",
      stProg: "🔨 In Progress",
      stPlan: "🗓️ Planned",
      pdfHead: "📄 Architectural Blueprints & Renovation Plan (PDF)",
      pdfOpen: "Open PDF ↗",
      pdfDl: "⬇️ Download PDF",
      supportCtaTitle: "💛 Would you like to support the mosque renovation?",
      supportCtaDesc: "Every contribution — monthly recurring gifts or one-time donations — goes directly toward upgrading Strandgata 19.",
      supportCtaBtn: "💛 Support the Project"
    },
    ar: {
      tabCurrent: "🕌 الوضع الحالي والقبلة",
      tabVision: "🏗️ المسجد بعد الصيانة والمخططات",
      tabPlan: "📋 خطة التنفيذ والمراحل",
      calloutText: "اطّلع على الرؤية المستقبلية لمسجدنا بعد إكمال الصيانة الشاملة (المخطط الداخلي والخارجي وخطة التنفيذ المرحلية).",
      calloutBtnVision: "🏗️ استعراض المخططات",
      calloutBtnPlan: "📋 خطة التنفيذ",
      visionBannerTitle: "الرؤية المستقبلية — كيف سيبدو مسجد ومركز نور الثقافي بعد إكمال الصيانة",
      interiorTitle: "📐 المخطط الداخلي وتوزيع القاعات والمرافق",
      exteriorTitle: "🏛️ المخطط الخارجي والواجهة وسهولة الوصول",
      schematicInteriorNote: "مخطط توضيحي افتراضي — يمكن لإدارة المركز رفع المخططات الهندسية أو التصاميم ثلاثية الأبعاد مباشرة من لوحة التحكم.",
      schematicExteriorNote: "تصوّر تخطيطي خارجي لمبنى المركز في Strandgata 19 — يمكن استبداله بصورة الواجهة أو المخطط الخارجي من لوحة التحكم.",
      zoomHint: "🔍 اضغط على المخطط لفتحه بالحجم الكامل",
      svgMenHall: "قاعة الصلاة الرئيسية (للرجال)",
      svgQibla: "اتجاه القبلة ${qiblaDeg}° جنوب شرق",
      svgWomenHall: "قاعة صلاة النساء المستقلة",
      svgWudu: "مواضئ مدفّأة ودورات مياه (HC)",
      svgSchool: "فصول مدرسة القرآن الكريم",
      svgFamily: "القاعة الأسرية والمطبخ",
      svgOffice: "المكتبة ومكتب الإدارة",
      svgFacadeTitle: "مقر مركز نور الثقافي – Strandgata 19",
      svgRoof: "صيانة السقف والعزل الحراري",
      svgSign: "مركز نور الثقافي هارستاد",
      svgRamp: "منحدر ميسّر لذوي الهمم",
      svgHeat: "مضخات التدفئة والطاقة",
      svgPark: "المواقف ومدخل العربات",
      interiorZones: [
        { icon: "🕌", t: "قاعة الصلاة الرئيسية للرجال", d: "توسعة وتهيئة المصلى باتجاه القبلة (${qiblaDeg}° جنوب شرق) بعزل صوتي وإضاءة دافئة وسجاد جديد ومحراب ونظام صوت متكامل." },
        { icon: "🧕", t: "قاعة صلاة النساء المستقلة", d: "قاعة مشرقة وهادئة بمدخل مستقل وربط صوتي واضح مع ركن مريح للأمهات والأطفال." },
        { icon: "💧", t: "مرافق الوضوء المدفّأة ودورات المياه", d: "مواضئ حديثة مانعة للانزلاق ومدفّأة للرجال والنساء مع دورة مياه مهيّأة لذوي الاحتياجات الخاصة." },
        { icon: "📖", t: "فصول مدرسة القرآن الكريم", d: "قاعات دراسية مشرقة ومجهّزة بسبورات حديثة ومقاعد مريحة لتعليم القرآن والعربية في عطلة نهاية الأسبوع." },
        { icon: "☕", t: "القاعة الأسرية والمطبخ التحضيري", d: "مساحة اجتماعية رحبة لإفطار رمضان، لقاءات الأسر، المحاضرات، وبرامج الشباب." },
        { icon: "📚", t: "المكتبة ومكتب الإدارة", d: "ركن قراءة هادئ بكتب متعددة اللغات ومكتب إداري منظّم لخدمة الأعضاء واستقبال الزوار." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "ترميم الواجهة التاريخية والسقف", d: "صيانة الواجهة الأصيلة لمبنى المركز وتجديد السقف ونظام تصريف الأمطار والثلوج." },
        { icon: "❄️", t: "العزل الحراري والتدفئة الموفّرة للطاقة", d: "تقوية العزل الحراري واستبدال النوافذ وتركيب مضخات تدفئة حديثة لمواجهة شتاء شمال النرويج بكفاءة." },
        { icon: "♿", t: "مدخل ميسّر ومنحدر للجميع", d: "تسهيل الدخول لكبار السن وذوي الاحتياجات الخاصة وعربات الأطفال مع إضاءة خارجية دافئة وآمنة." },
        { icon: "🪧", t: "لوحة تعريفية رسمية وتنظيم المحيط", d: "لوحة أنيقة باسم المركز على شارع Strandgata مع تنظيم المدخل ومواقف السيارات والدراجات." }
      ],
      planBannerTitle: "الخطة الموضوعة للتنفيذ والحوكمة والشفافية",
      overallLbl: "نسبة التقدّم الإجمالية في خطة الصيانة",
      stDone: "✅ مكتملة",
      stProg: "🔨 قيد التنفيذ",
      stPlan: "🗓️ مخطط لها",
      pdfHead: "📄 ملف المخططات الهندسية وخطة الصيانة الكاملة (PDF)",
      pdfOpen: "فتح الملف ↗",
      pdfDl: "⬇️ تنزيل PDF",
      supportCtaTitle: "💛 هل ترغب بالمساهمة في إعمار وصيانة مسجدنا؟",
      supportCtaDesc: "كل مساهمة — سواءً بتبرع شهري ثابت أو لمرة واحدة — تُخصَّص مباشرة لإتمام مراحل صيانة وتطوير مقر المركز في Strandgata 19.",
      supportCtaBtn: "💛 ساهم في دعم المشروع الآن"
    },
    ur: {
      tabCurrent: "🕌 موجودہ مسجد اور قبلہ",
      tabVision: "🏗️ مرمت کے بعد وژن اور نقشے",
      tabPlan: "📋 عملدرآمد کا منصوبہ اور مراحل",
      calloutText: "Strandgata 19 میں مسجد کی مکمل مرمت کے بعد اندرونی و بیرونی نقشے اور عملدرآمد کے مراحل دیکھیں۔",
      calloutBtnVision: "🏗️ مستقبل کے نقشے دیکھیں",
      calloutBtnPlan: "📋 عملدرآمد کے مراحل",
      visionBannerTitle: "مستقبل کا وژن – جامع مرمت کے بعد نور کلچرل سینٹر ہارسٹاڈ",
      interiorTitle: "📐 اندرونی نقشہ اور ہالز کی تقسیم",
      exteriorTitle: "🏛️ بیرونی منصوبہ، عمارت کا منظر اور رسائی",
      schematicInteriorNote: "توضیحی خاکہ – انتظامیہ کنٹرول پینل سے اصل انجینئرنگ نقشے اپ لوڈ کر سکتی ہے۔",
      schematicExteriorNote: "بیرونی عمارت کا توضیحی خاکہ – کنٹرول پینل سے تبدیل کیا جا سکتا ہے۔",
      zoomHint: "🔍 مکمل سائز میں دیکھنے کے لیے نقشے پر کلک کریں",
      svgMenHall: "مرکزی نماز ہال (مرد)",
      svgQibla: "قبلہ ${qiblaDeg}° جنوب مشرق",
      svgWomenHall: "نماز ہال (خواتین)",
      svgWudu: "گرم وضو خانے اور HC",
      svgSchool: "قرآن اسکول کلاس رومز",
      svgFamily: "فیملی ہال اور کچن",
      svgOffice: "لائبریری اور دفتر",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "چھت اور تھرمل انسولیشن",
      svgSign: "نور کلچرل سینٹر ہارسٹاڈ",
      svgRamp: "ریمپ / آسان داخلہ",
      svgHeat: "ہیٹ پمپ اور توانائی",
      svgPark: "پارکنگ اور سٹرولر ایریا",
      interiorZones: [
        { icon: "🕌", t: "مردوں کا مرکزی نماز ہال", d: "قبلہ رخ کشادہ ہال، جدید ساؤنڈ سسٹم، صوتی پینلز اور نیا قالین۔" },
        { icon: "🧕", t: "خواتین کا علیحدہ نماز ہال", d: "علیحدہ داخلے، واضح آڈیو اور ماؤں و بچوں کے لیے پرسکون گوشے کے ساتھ۔" },
        { icon: "💧", t: "جدید گرم وضو خانے", d: "مردوں اور خواتین کے لیے آرام دہ، غیر پھسلنے والے وضو خانے اور معذور افراد کے لیے سہولت۔" },
        { icon: "📖", t: "قرآن اسکول کلاس رومز", d: "بچوں کے لیے روشن، محفوظ اور جدید تعلیمی کمرے۔" },
        { icon: "☕", t: "فیملی ہال اور کچن", d: "رمضان افطار، خاندانی اجتماعات اور نوجوانوں کی سرگرمیوں کے لیے۔" },
        { icon: "📚", t: "لائبریری اور انتظامی دفتر", d: "کثیر لسانی مطالعہ گوشہ اور کمیونٹی رہنمائی کا دفتر۔" }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "تاریخی عمارت اور چھت کی مرمت", d: "عمارت کے بیرونی حسن کی بحالی اور برف و بارش کے نکاس کا بہتر نظام۔" },
        { icon: "❄️", t: "انسولیشن اور جدید ہیٹنگ", d: "سرد موسم کے لیے بہتر تھرمل انسولیشن، نئی کھڑکیاں اور ہیٹ پمپس۔" },
        { icon: "♿", t: "آسان رسائی (ریمپ)", d: "بزرگوں، وہیل چیئر اور بچوں کی سٹرولر کے لیے محفوظ راستہ۔" },
        { icon: "🪧", t: "نمایاں سائن بورڈ اور پارکنگ", d: "Strandgata پر خوبصورت سائن بورڈ اور منظم بیرونی احاطہ۔" }
      ],
      planBannerTitle: "عملدرآمد کی حکمتِ عملی اور شفافیت",
      overallLbl: "منصوبے کی مجموعی پیش رفت",
      stDone: "✅ مکمل",
      stProg: "🔨 جاری",
      stPlan: "🗓️ منصوبہ بند",
      pdfHead: "📄 مکمل نقشے اور پراجیکٹ پلان (PDF)",
      pdfOpen: "PDF کھولیں ↗",
      pdfDl: "⬇️ PDF ڈاؤن لوڈ",
      supportCtaTitle: "💛 کیا آپ مسجد کی مرمت میں حصہ ڈالنا چاہتے ہیں؟",
      supportCtaDesc: "آپ کا ہر عطیہ براہِ راست Strandgata 19 کی تعمیر و ترقی میں استعمال ہوتا ہے۔",
      supportCtaBtn: "💛 ابھی تعاون کریں"
    },
    fa: {
      tabCurrent: "🕌 وضعیت فعلی و قبله",
      tabVision: "🏗️ چشم‌انداز آینده و نقشه‌ها",
      tabPlan: "📋 پلان اجرایی و مراحل",
      calloutText: "چشم‌انداز بازسازی کامل مسجد در Strandgata 19 (نقشه داخلی، بیرونی و مراحل اجرا) را ببینید.",
      calloutBtnVision: "🏗️ مشاهده نقشه‌ها",
      calloutBtnPlan: "📋 پلان اجرایی",
      visionBannerTitle: "چشم‌انداز آینده – مرکز فرهنگی نور هارستاد پس از بازسازی کامل",
      interiorTitle: "📐 نقشه داخلی و تقسیم تالارها (پس از بازسازی)",
      exteriorTitle: "🏛️ طرح بیرونی، نما و دسترسی آسان",
      schematicInteriorNote: "طرح نمایشی — هیئت مدیره می‌تواند نقشه‌های مهندسی یا تصاویر سه‌بعدی را از پنل مدیریت آپلود کند.",
      schematicExteriorNote: "نمای نمایشی ساختمان مرکز در Strandgata 19 — قابل تعویض با طرح رسمی از پنل مدیریت.",
      zoomHint: "🔍 برای مشاهده اندازه کامل روی نقشه کلیک کنید",
      svgMenHall: "تالار نماز اصلی (مردان)",
      svgQibla: "قبله ۱۴۶° جنوب‌شرق",
      svgWomenHall: "تالار نماز زنان",
      svgWudu: "وضوخانه گرم و HC",
      svgSchool: "صنف‌های مکتب قرآن",
      svgFamily: "سالن خانواده و آشپزخانه",
      svgOffice: "کتابخانه و دفتر",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "سقف، برف‌گیر و عایق",
      svgSign: "مرکز فرهنگی نور هارستاد",
      svgRamp: "رمپ / ورودی آسان",
      svgHeat: "پمپ گرمایش و انرژی",
      svgPark: "پارکینگ و کالسکه",
      interiorZones: [
        { icon: "🕌", t: "تالار نماز اصلی مردان", d: "تالار وسیع رو به قبله (۱۴۶° جنوب‌شرق) با عایق صوتی، روشنایی گرم، فرش جدید و سیستم صوتی پیشرفته." },
        { icon: "🧕", t: "تالار نماز مستقل زنان", d: "فضای روشن و آرام با ورودی جداگانه، ارتباط صوتی شفاف و گوشه مادر و کودک." },
        { icon: "💧", t: "وضوخانه‌های گرم و تشناب معلولین", d: "وضوخانه‌های مدرن و ضدلغزش برای مردان و زنان همراه با تشناب استاندارد ویلچر." },
        { icon: "📖", t: "صنف‌های مکتب قرآن", d: "صنف‌های روشن و ایمن با تخته و میز مناسب برای آموزش کودکان و نوجوانان." },
        { icon: "☕", t: "سالن خانوادگی و آشپزخانه", d: "فضای صمیمی برای افطارهای رمضان، نشست‌های خانوادگی، سخنرانی‌ها و جوانان." },
        { icon: "📚", t: "کتابخانه و دفتر اداری", d: "گوشه مطالعه چندزبانه و دفتر منظم برای خدمات اعضا و مدیریت." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "ترمیم نمای تاریخی و سقف", d: "حفظ زیبایی تاریخی ساختمان و نوسازی سقف و سیستم تخلیه برف و باران." },
        { icon: "❄️", t: "عایق‌بندی قطبی و گرمایش", d: "عایق حرارتی قوی، کلکین‌های دوجداره و پمپ‌های گرمایش کم‌مصرف." },
        { icon: "♿", t: "ورودی همگانی (رمپ)", d: "مسیر هموار بدون پله برای ویلچر، سالمندان و کالسکه کودکان همراه با نورپردازی گرم." },
        { icon: "🪧", t: "تابلوی رسمی و محوطه منظم", d: "تابلوی شکیل مرکز رو به Strandgata و نظم‌دهی پارکینگ و بایسکل." }
      ],
      planBannerTitle: "استراتژی اجرا، نظارت و شفافیت مالی",
      overallLbl: "پیشرفت کلی پروژه بازسازی",
      stDone: "✅ تکمیل شده",
      stProg: "🔨 در حال اجرا",
      stPlan: "🗓️ برنامه‌ریزی شده",
      pdfHead: "📄 نقشه‌های مهندسی و پلان پروژه (PDF)",
      pdfOpen: "باز کردن PDF ↗",
      pdfDl: "⬇️ دانلود PDF",
      supportCtaTitle: "💛 می‌خواهید در بازسازی مسجد سهیم شوید؟",
      supportCtaDesc: "تمام کمک‌های شما — ماهانه یا یک‌باره — مستقیماً برای ارتقای مقر مرکز در Strandgata 19 مصرف می‌شود.",
      supportCtaBtn: "💛 حمایت از پروژه"
    },
    ps: {
      tabCurrent: "🕌 اوسنی جومات او قبله",
      tabVision: "🏗️ راتلونکی لید او نقشې",
      tabPlan: "📋 د پلي کولو پلان او مرحلې",
      calloutText: "په Strandgata 19 کې د جومات د بشپړې بیارغونې داخلي او بهرنۍ نقشې او مرحلې وګورئ.",
      calloutBtnVision: "🏗️ نقشې وګورئ",
      calloutBtnPlan: "📋 د پلي کولو پلان",
      visionBannerTitle: "راتلونکی لید – له بشپړې بیارغونې وروسته د هارسټاد نور کلتوري مرکز",
      interiorTitle: "📐 داخلي نقشه او د خونو وېش (له بیارغونې وروسته)",
      exteriorTitle: "🏛️ بهرنی پلان، نما او اسانه لاسرسی",
      schematicInteriorNote: "توضیحي خاکه — اداره کولی شي اصلي انجنیري نقشې د کنټرول پنل له لارې پورته کړي.",
      schematicExteriorNote: "د مرکز د ودانۍ (Strandgata 19) بهرنۍ خاکه — له اداري پنل څخه بدلیدای شي.",
      zoomHint: "🔍 په بشپړه اندازه د لیدلو لپاره پر نقشه کلیک وکړئ",
      svgMenHall: "د نارینه وو اصلي سالون",
      svgQibla: "قبله ۱۴۶° سویل ختیځ",
      svgWomenHall: "د ښځینه وو سالون",
      svgWudu: "ګرم اودس ځای او HC",
      svgSchool: "د قرآن مدرسې خونې",
      svgFamily: "کورنی هال او پخلنځی",
      svgOffice: "کتابتون او دفتر",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "بام او د تودوخې عایق",
      svgSign: "د هارسټاد نور کلتوري مرکز",
      svgRamp: "د ویلچر اسانه لاره",
      svgHeat: "هیټ پمپ او انرژي",
      svgPark: "پارکینګ او کراچۍ",
      interiorZones: [
        { icon: "🕌", t: "د نارینه وو اصلي د لمانځه سالون", d: "قبلې ته مخامخ پراخ سالون، غږیز عایق، نوې غالۍ، آرامه رڼا او عصري لوډسپیکر." },
        { icon: "🧕", t: "د ښځینه وو جلا سالون", d: "روښانه او ارامه فضا له جلا دروازې او د میندو او ماشومانو گوشې سره." },
        { icon: "💧", t: "عصري ګرم اودس ځایونه او HC", d: "د نارینه وو، ښځینه وو او معلولینو لپاره پاک او ګرم اودس ځایونه." },
        { icon: "📖", t: "د قرآن مدرسې درسي خونې", d: "د ماشومانو او ځوانانو لپاره روښانه او خوندي صنفونه." },
        { icon: "☕", t: "کورنی هال او پخلنځی", d: "د رمضان روژه مات، کورنیو غونډو او ځوانانو فعالیتونو لپاره." },
        { icon: "📚", t: "کتابتون او اداري دفتر", d: "د مطالعې ارامه گوشه او د غړو د خدمتونو دفتر." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "تاریخي نما او د بام ترمیم", d: "د ودانۍ د تاریخي ښکلا ساتنه او د واورې او باران د اوبو منظم وتل." },
        { icon: "❄️", t: "د ژمي عایق او تودوخه", d: "قوي عایق، نوې کړکۍ او کم‌مصرفه هیټ پمپونه." },
        { icon: "♿", t: "اسانه ننوتل (رمپ)", d: "د مشرانو، ویلچر او ماشومانو کراچۍ لپاره هواره لاره." },
        { icon: "🪧", t: "رسمي لوحه او پارکینګ", d: "پر Strandgata ښکلې رسمي لوحه او منظم بهرنی چاپیریال." }
      ],
      planBannerTitle: "د پلي کولو تګلاره او مالي روڼتیا",
      overallLbl: "د پروژې ټولیز پرمختګ",
      stDone: "✅ بشپړ شو",
      stProg: "🔨 روان دی",
      stPlan: "🗓️ پلان شوی",
      pdfHead: "📄 انجنیري نقشې او د پروژې پلان (PDF)",
      pdfOpen: "PDF پرانیزئ ↗",
      pdfDl: "⬇️ PDF ډاونلوډ",
      supportCtaTitle: "💛 آیا غواړئ د جومات په بیارغونه کې برخه واخلئ؟",
      supportCtaDesc: "ستاسو هره مرسته مستقیم د Strandgata 19 د بیارغونې لپاره لګول کېږي.",
      supportCtaBtn: "💛 له پروژې ملاتړ وکړئ"
    },
    so: {
      tabCurrent: "🕌 Masjidka Hadda & Qibla",
      tabVision: "🏗️ Aragtida Mustaqbalka & Naqshadaha",
      tabPlan: "📋 Qorshaha Fulinta & Marxaladaha",
      calloutText: "Eeg sida aan u qorshaynayno inaan u casriyeyno masjidka Strandgata 19 – naqshadaha gudaha, dibadda iyo marxaladaha fulinta.",
      calloutBtnVision: "🏗️ Eeg Naqshadaha",
      calloutBtnPlan: "📋 Eeg Qorshaha Fulinta",
      visionBannerTitle: "Aragtida Mustaqbalka – Nor Kultursenter Harstad Kaddib Dayactirka",
      interiorTitle: "📐 Naqshadda Gudaha & Qaybinta Hoolalka",
      exteriorTitle: "🏛️ Qorshaha Dibadda, Wajiga Dhismaha & Helitaanka",
      schematicInteriorNote: "Sawir tusaale ah – guddiga ayaa ka soo gelin kara naqshadaha rasmiga ah bogga maamulka.",
      schematicExteriorNote: "Tusaalaha wajiga dibadda ee dhismaha xarunta (Strandgata 19) – waxaa lagu beddeli karaa sawirka rasmiga ah.",
      zoomHint: "🔍 Guji sawirka si aad u aragto cabbir buuxa",
      svgMenHall: "Hoolka Salaadda (Ragga)",
      svgQibla: "Qibla ${qiblaDeg}° SE",
      svgWomenHall: "Hoolka Salaadda (Dumarka)",
      svgWudu: "Weesada Diirran & HC",
      svgSchool: "Fasallada Dugsiga Quraanka",
      svgFamily: "Hoolka Qoyska & Jikada",
      svgOffice: "Maktabadda & Xafiiska",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "Saqafka & Kulayl-xajinta",
      svgSign: "NOR KULTURSENTER HARSTAD",
      svgRamp: "Jidka Curyaamiinta",
      svgHeat: "Kuleyliyaha & Tamarta",
      svgPark: "Baarkinka & Gaariga Carruurta",
      interiorZones: [
        { icon: "🕌", t: "Hoolka Salaadda Ragga", d: "Hool ballaaran oo u jeeda Qiblada, lehna roog cusub, iftiin diirran iyo cod cad." },
        { icon: "🧕", t: "Hoolka Salaadda Dumarka", d: "Hool u gaar ah dumarka oo leh albaab gaar ah iyo meel deggen oo carruurta." },
        { icon: "💧", t: "Goobaha Weesada & Musqulaha", d: "Goobo weeso oo casri ah oo diirran iyo musqul u habboon dadka baahiyaha gaarka ah leh." },
        { icon: "📖", t: "Fasallada Dugsiga Quraanka", d: "Fasallo iftiin leh oo loogu talagalay waxbarashada carruurta iyo dhallinyarada." },
        { icon: "☕", t: "Hoolka Qoyska & Jikada", d: "Meel loogu talagalay afurka Ramadaan, kulamada qoysaska iyo hawlaha dhallinyarada." },
        { icon: "📚", t: "Maktabadda & Xafiiska", d: "Gees akhris iyo xafiiska maamulka xarunta." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "Wajiga Dhismaha & Saqafka", d: "Dayactirka saqafka, biyo-mareenka barafka iyo ilaalinta bilicda taariikhiga ah." },
        { icon: "❄️", t: "Kulayl-xajinta & Kuleyliyaha", d: "Daaqado cusub iyo kuleyliyeyaal tamar-badbaadin leh oo loogu talagalay jiilaalka." },
        { icon: "♿", t: "Albaab u Fudud Qof Kasta", d: "Jidka curyaamiinta, waayeelka iyo gaariga carruurta oo leh iftiin wanaagsan." },
        { icon: "🪧", t: "Calaamadda Xarunta & Baarkinka", d: "Boodhka rasmiga ah ee NKS iyo habaynta aagga baarkinka." }
      ],
      planBannerTitle: "Qorshaha Fulinta & Daahfurnaanta",
      overallLbl: "Horumarka Guud ee Mashruuca",
      stDone: "✅ Dhammaaday",
      stProg: "🔨 Socda",
      stPlan: "🗓️ Qorshaysan",
      pdfHead: "📄 Naqshadaha & Qorshaha Mashruuca (PDF)",
      pdfOpen: "Fur PDF ↗",
      pdfDl: "⬇️ Soo degso PDF",
      supportCtaTitle: "💛 Ma rabtaa inaad taageerto dayactirka masjidka?",
      supportCtaDesc: "Tabaruc kasta wuxuu toos u caawiyaa horumarinta xarunta Strandgata 19.",
      supportCtaBtn: "💛 Taageer Mashruuca"
    },
    tr: {
      tabCurrent: "🕌 Mevcut Cami & Kıble",
      tabVision: "🏗️ Yenileme Vizyonu & Planlar",
      tabPlan: "📋 Uygulama Planı & Aşamalar",
      calloutText: "Strandgata 19'daki camimizin kapsamlı yenileme sonrası iç/dış planlarını ve aşamalı uygulama takvimini inceleyin.",
      calloutBtnVision: "🏗️ Planları İncele",
      calloutBtnPlan: "📋 Uygulama Planı",
      visionBannerTitle: "Gelecek Vizyonu – Kapsamlı Yenileme Sonrası Nor Kultursenter Harstad",
      interiorTitle: "📐 İç Mekân Planı ve Bölüm Dağılımı",
      exteriorTitle: "🏛️ Dış Mekân Planı, Cephe ve Erişilebilirlik",
      schematicInteriorNote: "Örnek yerleşim şeması — yönetim, kesin mimari çizimleri veya 3B görselleri kontrol panelinden yükleyebilir.",
      schematicExteriorNote: "Strandgata 19 merkez binası örnek cephe şeması — kontrol panelinden resmî çizimle değiştirilebilir.",
      zoomHint: "🔍 Tam boyutta görmek için çizime tıklayın",
      svgMenHall: "Ana İbadet Salonu (Erkekler)",
      svgQibla: "Kıble ${qiblaDeg}° GD",
      svgWomenHall: "Kadınlar İbadet Salonu",
      svgWudu: "Isıtmalı Abdesthane & Engelli WC",
      svgSchool: "Kur'an Okulu Sınıfları",
      svgFamily: "Aile Salonu & Mutfak",
      svgOffice: "Kütüphane & Ofis",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "Çatı, Kar Tahliyesi & Yalıtım",
      svgSign: "NOR KULTURSENTER HARSTAD",
      svgRamp: "Engelsiz Giriş Rampası",
      svgHeat: "Isı Pompası & Enerji",
      svgPark: "Otopark & Bebek Arabası",
      interiorZones: [
        { icon: "🕌", t: "Erkekler Ana İbadet Salonu", d: "Kıble yönünde genişletilmiş salon, akustik tavan, sıcak aydınlatma, yeni halı ve kaliteli ses sistemi." },
        { icon: "🧕", t: "Kadınlar İbadet Salonu", d: "Bağımsız girişli, ferah, ses bağlantılı ve anne-çocuk köşeli özel salon." },
        { icon: "💧", t: "Isıtmalı Abdesthane & Engelli WC", d: "Kadın ve erkekler için modern kaymaz zeminli ısıtmalı abdesthaneler ve engelsiz lavabo." },
        { icon: "📖", t: "Kur'an Okulu Sınıfları", d: "Hafta sonu dersleri için aydınlık, modern tahtalı ve güvenli derslikler." },
        { icon: "☕", t: "Aile/Gençlik Salonu & Mutfak", d: "Ramazan iftarları, sohbetler ve gençlik etkinlikleri için ortak yaşam alanı." },
        { icon: "📚", t: "Kütüphane & Yönetim Ofisi", d: "Çok dilli kitap köşesi ve üye hizmetleri için düzenli yönetim ofisi." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "Tarihî Cephe & Çatı Restorasyonu", d: "Binanın tarihî dokusuna saygılı cephe yenileme ve kar/yağmur tahliyesi." },
        { icon: "❄️", t: "Arktik Isı Yalıtımı & Isıtma", d: "Güçlendirilmiş yalıtım, verimli pencereler ve düşük tüketimli modern ısı pompaları." },
        { icon: "♿", t: "Engelsiz Giriş Rampası", d: "Tekerlekli sandalye, yaşlılar ve bebek arabaları için basamaksız sıcak aydınlatmalı giriş." },
        { icon: "🪧", t: "Şık Tabela & Çevre Düzeni", d: "Strandgata cephesinde belirgin NKS tabelası, düzenli giriş ve park/bisiklet alanı." }
      ],
      planBannerTitle: "Uygulama Stratejisi, Yönetim ve Mali Şeffaflık",
      overallLbl: "Genel Yenileme İlerlemesi",
      stDone: "✅ Tamamlandı",
      stProg: "🔨 Devam Ediyor",
      stPlan: "🗓️ Planlandı",
      pdfHead: "📄 Mimari Çizimler & Proje Planı (PDF)",
      pdfOpen: "PDF Aç ↗",
      pdfDl: "⬇️ PDF İndir",
      supportCtaTitle: "💛 Cami yenileme projesine destek olmak ister misiniz?",
      supportCtaDesc: "Düzenli aylık veya tek seferlik tüm bağışlar doğrudan Strandgata 19'un yenilenmesine aktarılır.",
      supportCtaBtn: "💛 Projeyi Destekle"
    },
    ku: {
      tabCurrent: "🕌 Mizgefta Niha & Qible",
      tabVision: "🏗️ Dîtina Paşerojê & Plan",
      tabPlan: "📋 Plana Pêkanînê & Qonax",
      calloutText: "Bibîne ka em çawa plan dikin mizgefta Strandgata 19 bi temamî nûjen bikin – plana hundir, derve û qonaxên pêkanînê.",
      calloutBtnVision: "🏗️ Planan Bibîne",
      calloutBtnPlan: "📋 Plana Pêkanînê",
      visionBannerTitle: "Dîtina Paşerojê – Nor Kultursenter Harstad Piştî Nûjenkirinê",
      interiorTitle: "📐 Plana Hundirîn & Dabeşkirina Salonan",
      exteriorTitle: "🏛️ Plana Derve, Rûkar û Gihîştin",
      schematicInteriorNote: "Nexşeya mînakî – rêveberî dikare planên mîmarî yên dawî ji panela kontrolê bar bike.",
      schematicExteriorNote: "Nexşeya mînakî ya derve ya avahiya navendê (Strandgata 19) – dikare bi wêneya fermî were guhertin.",
      zoomHint: "🔍 Ji bo mezinbûna temam li ser wêneyê bitikîne",
      svgMenHall: "Salona Nimêjê (Mêr)",
      svgQibla: "Qible ${qiblaDeg}° BR",
      svgWomenHall: "Salona Nimêjê (Jin)",
      svgWudu: "Destnimêja Germ & HC",
      svgSchool: "Polên Dibistana Quranê",
      svgFamily: "Salona Malbatê & Metbex",
      svgOffice: "Pirtûkxane & Ofîs",
      svgFacadeTitle: "Nor Kultursenter – Strandgata 19",
      svgRoof: "Ban & Îzolasyona Germahiyê",
      svgSign: "NOR KULTURSENTER HARSTAD",
      svgRamp: "Rêya Astengdaran",
      svgHeat: "Pompeya Germahiyê",
      svgPark: "Park & Ereboka Zarokan",
      interiorZones: [
        { icon: "🕌", t: "Salona Nimêjê ya Mêran", d: "Salona fireh ber bi Qibleyê ve bi xalîçeya nû, ronahiya germ û sîstema deng." },
        { icon: "🧕", t: "Salona Nimêjê ya Jinan", d: "Salona taybet bi deriyê serbixwe û goşeyek aram ji bo dayik û zarokan." },
        { icon: "💧", t: "Destnimêja Germ & HC", d: "Cihên destnimêjê yên nûjen û germ ji bo mêr, jin û kesên astengdar." },
        { icon: "📖", t: "Polên Dibistana Quranê", d: "Polên ronak û ewle ji bo perwerdeya zarok û ciwanan." },
        { icon: "☕", t: "Salona Malbatê & Metbex", d: "Qada civakî ji bo îftara Remezanê, civînan û çalakiyên ciwanan." },
        { icon: "📚", t: "Pirtûkxane & Ofîsa Rêveberiyê", d: "Goşeya xwendinê ya pirzimanî û ofîsa rêveberiya navendê." }
      ],
      exteriorZones: [
        { icon: "🏛️", t: "Rûkarê Dîrokî & Ban", d: "Parastina rûkarê dîrokî yê avahiyê û nûjenkirina ban û avdestan." },
        { icon: "❄️", t: "Îzolasyon & Germkirin", d: "Îzolasyona zivistanê, paceyên nû û pompeyên germahiyê yên aborî." },
        { icon: "♿", t: "Deriyê Hêsan (Rampe)", d: "Rêya bê-pêpelûk ji bo astengdar, kal û erebokên zarokan." },
        { icon: "🪧", t: "Tabela Fermî & Park", d: "Tabelaya xuya ya NKS li ser Strandgata û qada parkê ya rêkûpêk." }
      ],
      planBannerTitle: "Plana Pêkanînê, Rêveberî & Zelalî",
      overallLbl: "Pêşketina Giştî ya Nûjenkirinê",
      stDone: "✅ Temam bû",
      stProg: "🔨 Berdewam e",
      stPlan: "🗓️ Plankirî",
      pdfHead: "📄 Planên Mîmarî & Plana Projeyê (PDF)",
      pdfOpen: "PDF Veke ↗",
      pdfDl: "⬇️ PDF Daxe",
      supportCtaTitle: "💛 Tu dixwazî piştgiriya nûjenkirina mizgeftê bikî?",
      supportCtaDesc: "Hemû bexş rasterast ji bo parastin û pêşxistina Strandgata 19 têne bikaranîn.",
      supportCtaBtn: "💛 Piştgiriya Projeyê Bike"
    }
  };

  function getMosqueRenovationData() {
    const s = S.get().settings || {};
    const def = (U && U.DEFAULT_MOSQUE_RENOVATION) || {
      visionIntro: {}, interiorPlanImage: "", interiorDesc: {},
      exteriorPlanImage: "", exteriorDesc: {}, planIntro: {},
      planPdfUrl: "", planPdfName: "", phases: []
    };
    const mr = s.mosqueRenovation || def;
    return {
      ...def,
      ...mr,
      phases: (Array.isArray(mr.phases) && mr.phases.length) ? mr.phases : (def.phases || [])
    };
  }

  function buildInteriorFloorplanSvg(ui) {
    return `
      <div class="mq-blueprint-svg-wrap">
        <svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${U.escapeHtml(ui.interiorTitle)}">
          <defs>
            <pattern id="mqGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#d8e4f0" stroke-width="0.7"/>
            </pattern>
          </defs>
          <rect x="6" y="6" width="748" height="318" rx="14" fill="url(#mqGrid)" stroke="#0b2239" stroke-width="3"/>
          <!-- Men's Main Prayer Hall (Left-Top, large Qibla hall) -->
          <rect x="22" y="22" width="350" height="190" rx="10" fill="#e9f4ee" stroke="#0b2239" stroke-width="2.2"/>
          <path d="M 356 88 Q 382 117 356 146" fill="#fef3c7" stroke="#c99738" stroke-width="3"/>
          <line x1="62" y1="54" x2="330" y2="54" stroke="#86efac" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="62" y1="86" x2="330" y2="86" stroke="#86efac" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="62" y1="118" x2="330" y2="118" stroke="#86efac" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="62" y1="150" x2="330" y2="150" stroke="#86efac" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="62" y1="182" x2="330" y2="182" stroke="#86efac" stroke-width="1.2" stroke-dasharray="6,4"/>
          <text x="190" y="106" text-anchor="middle" fill="#0b2239" font-size="16" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">🕌 ${U.escapeHtml(ui.svgMenHall)}</text>
          <rect x="115" y="122" width="150" height="24" rx="12" fill="#0b2239"/>
          <text x="190" y="138" text-anchor="middle" fill="#f6dc9b" font-size="11.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">🧭 ${U.escapeHtml(ui.svgQibla)}</text>

          <!-- Women's Prayer Hall (Right-Top) -->
          <rect x="394" y="22" width="212" height="145" rx="10" fill="#fdf6e7" stroke="#c99738" stroke-width="2.2"/>
          <text x="500" y="92" text-anchor="middle" fill="#5c3f08" font-size="14.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">🧕 ${U.escapeHtml(ui.svgWomenHall)}</text>
          <line x1="420" y1="115" x2="580" y2="115" stroke="#e5c87e" stroke-width="1.4" stroke-dasharray="5,4"/>
          <line x1="420" y1="138" x2="580" y2="138" stroke="#e5c87e" stroke-width="1.4" stroke-dasharray="5,4"/>

          <!-- Heated Wudu & Accessible WC (Far Right-Top) -->
          <rect x="618" y="22" width="120" height="145" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="678" y="88" text-anchor="middle" fill="#075985" font-size="12.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">💧</text>
          <text x="678" y="110" text-anchor="middle" fill="#075985" font-size="11.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">${U.escapeHtml(ui.svgWudu)}</text>

          <!-- Quran School Classrooms (Bottom-Left) -->
          <rect x="22" y="224" width="245" height="84" rx="10" fill="#eef4fb" stroke="#1d4e89" stroke-width="2"/>
          <text x="144" y="271" text-anchor="middle" fill="#0b2239" font-size="13.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">📖 ${U.escapeHtml(ui.svgSchool)}</text>

          <!-- Family/Youth Hall & Kitchen (Bottom-Middle) -->
          <rect x="279" y="224" width="246" height="84" rx="10" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2"/>
          <text x="402" y="271" text-anchor="middle" fill="#3b0764" font-size="13.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">☕ ${U.escapeHtml(ui.svgFamily)}</text>

          <!-- Library & Office (Bottom-Right) -->
          <rect x="537" y="180" width="201" height="128" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
          <text x="637" y="248" text-anchor="middle" fill="#1e293b" font-size="13.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">📚 ${U.escapeHtml(ui.svgOffice)}</text>

          <!-- Central Circulation Corridor -->
          <rect x="394" y="180" width="131" height="32" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="4,3"/>
          <text x="459" y="200" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700" font-family="Cairo,Plus Jakarta Sans,sans-serif">↕ Strandgata 19</text>
        </svg>
      </div>
      <div class="mq-blueprint-note">${U.escapeHtml(ui.schematicInteriorNote)}</div>`;
  }

  function buildExteriorElevationSvg(ui) {
    return `
      <div class="mq-blueprint-svg-wrap" style="background:linear-gradient(180deg, #e7f1fa 0%, #f8fafc 74%, #e8e2d5 74%, #ded5c3 100%);">
        <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${U.escapeHtml(ui.exteriorTitle)}">
          <!-- Roof & Arctic Snow Protection -->
          <polygon points="105,96 380,30 655,96" fill="#0b2239" stroke="#c99738" stroke-width="2.5"/>
          <rect x="255" y="12" width="250" height="22" rx="11" fill="#0b2239" stroke="#c99738" stroke-width="1.2"/>
          <text x="380" y="27" text-anchor="middle" fill="#f6dc9b" font-size="11.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">❄️ ${U.escapeHtml(ui.svgRoof)}</text>

          <!-- Main Historic Facade Body -->
          <rect x="130" y="96" width="500" height="128" rx="4" fill="#fffdf8" stroke="#0b2239" stroke-width="2.5"/>
          <!-- Upper Windows -->
          <rect x="160" y="114" width="54" height="38" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="234" y="114" width="54" height="38" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="472" y="114" width="54" height="38" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="546" y="114" width="54" height="38" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="1.8"/>

          <!-- Official Center Signage -->
          <rect x="302" y="112" width="156" height="34" rx="7" fill="#0b2239" stroke="#c99738" stroke-width="2"/>
          <text x="380" y="133" text-anchor="middle" fill="#f6dc9b" font-size="10.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">${U.escapeHtml(ui.svgSign)}</text>

          <!-- Warm Entrance Arch & Door -->
          <path d="M 342 224 L 342 174 Q 380 148 418 174 L 418 224 Z" fill="#133457" stroke="#c99738" stroke-width="2.5"/>
          <circle cx="380" cy="162" r="5" fill="#fde68a"/>

          <!-- Lower Windows -->
          <rect x="160" y="170" width="54" height="38" rx="4" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="234" y="170" width="54" height="38" rx="4" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="472" y="170" width="54" height="38" rx="4" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="1.8"/>
          <rect x="546" y="170" width="54" height="38" rx="4" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="1.8"/>

          <!-- Accessible Step-Free Ramp -->
          <polygon points="295,224 465,224 492,240 268,240" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
          <rect x="295" y="246" width="170" height="22" rx="11" fill="#dcfce7" stroke="#15803d" stroke-width="1.2"/>
          <text x="380" y="261" text-anchor="middle" fill="#065f46" font-size="11" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">♿ ${U.escapeHtml(ui.svgRamp)}</text>

          <!-- Left Callout: Heat Pumps / Energy -->
          <rect x="18" y="162" width="96" height="44" rx="9" fill="#fef3c7" stroke="#c99738" stroke-width="1.5"/>
          <text x="66" y="182" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">⚡ ${U.escapeHtml(ui.svgHeat)}</text>
          <text x="66" y="198" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700" font-family="Cairo,Plus Jakarta Sans,sans-serif">Harstad</text>

          <!-- Right Callout: Parking & Strollers -->
          <rect x="646" y="162" width="98" height="44" rx="9" fill="#eef4fb" stroke="#1d4e89" stroke-width="1.5"/>
          <text x="695" y="188" text-anchor="middle" fill="#0b2239" font-size="10.5" font-weight="800" font-family="Cairo,Plus Jakarta Sans,sans-serif">🅿️ ${U.escapeHtml(ui.svgPark)}</text>
        </svg>
      </div>
      <div class="mq-blueprint-note">${U.escapeHtml(ui.schematicExteriorNote)}</div>`;
  }

  function shareMosqueWhatsApp() {
    const ui = MOSQUE_PLAN_UI[B.getLang()] || MOSQUE_PLAN_UI.nb;
    const mr = getMosqueRenovationData();
    const origin = getSiteOriginUrl();
    const directUrl = `${origin}?open=mosque&tab=${encodeURIComponent(B.getMosqueTab())}`;
    const visionTxt = U.pickLang(mr.visionIntro, B.getLang());
    const phases = mr.phases || [];
    const avgPct = phases.length
      ? Math.round(phases.reduce((acc, p) => acc + (Number(p.progress) || 0), 0) / phases.length)
      : 0;
    const lines = [
      `🕌 *${U.tMain("mosqueModalTitle")} — ${U.tMain("brandName")}*`,
      B.getMosqueTab() === "vision" ? `🏗️ ${ui.tabVision}` : (B.getMosqueTab() === "plan" ? `📋 ${ui.tabPlan} (${avgPct}%)` : `📍 Strandgata 19, 9405 Harstad`),
      B.getMosqueTab() === "current" ? `🧭 ${U.tMain("qiblaTitle")}: ${U.tMain("qiblaDesc")}` : visionTxt,
      `🔗 ${directUrl}`,
      `🌐 ${origin}`
    ].filter(Boolean);
    openWhatsAppShare(lines.join("\n"));
  }

  let _qiblaOrientHandler = null;
  function stopLiveQiblaCompass() {
    if (_qiblaOrientHandler) {
      try {
        window.removeEventListener("deviceorientationabsolute", _qiblaOrientHandler, true);
        window.removeEventListener("deviceorientation", _qiblaOrientHandler, true);
      } catch {}
      _qiblaOrientHandler = null;
    }
  }

  function renderMosqueModal() {
    stopLiveQiblaCompass();
    const body = document.getElementById("mosque-modal-body");
    if (!body) return;
    const isRtlLang = isRtlLangCode(B.getLang());
    const ui = MOSQUE_PLAN_UI[B.getLang()] || MOSQUE_PLAN_UI.nb;
    const mosqueHtml = resolveMosquePageHtml();
    const mr = getMosqueRenovationData();
    const mqVis = (S.get().visibility && S.get().visibility.mosqueTabs) || {};
    const visibleTabs = ["current", "vision", "plan"].filter(t => mqVis[t] !== false);
    if (visibleTabs.length && !visibleTabs.includes(B.getMosqueTab())) {
      B.setMosqueTab(visibleTabs[0]);
    }

    const tabsHtml = visibleTabs.length > 1 ? `
      <div class="mq-tabs-bar" role="tablist">
        ${mqVis.current !== false ? `<button type="button" class="mq-tab-btn ${B.getMosqueTab() === "current" ? "active" : ""}" data-mq-tab="current" role="tab">${U.escapeHtml(ui.tabCurrent)}</button>` : ""}
        ${mqVis.vision !== false ? `<button type="button" class="mq-tab-btn ${B.getMosqueTab() === "vision" ? "active" : ""}" data-mq-tab="vision" role="tab">${U.escapeHtml(ui.tabVision)}</button>` : ""}
        ${mqVis.plan !== false ? `<button type="button" class="mq-tab-btn ${B.getMosqueTab() === "plan" ? "active" : ""}" data-mq-tab="plan" role="tab">${U.escapeHtml(ui.tabPlan)}</button>` : ""}
      </div>` : "";

    const phases = mr.phases || [];
    const overallPct = phases.length
      ? Math.round(phases.reduce((acc, p) => acc + Math.max(0, Math.min(100, Number(p.progress) || 0)), 0) / phases.length)
      : 0;

    const pdfBlockHtml = mr.planPdfUrl ? `
      <div style="margin:14px 0;padding:12px 14px;border:1.5px solid #cbd7e6;border-radius:12px;background:#f4f8fc;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <strong style="color:#0b2239;display:block;font-size:0.9rem;">${U.escapeHtml(ui.pdfHead)}</strong>
          <small style="color:#475569;">${U.escapeHtml(mr.planPdfName || "NKS-Mosque-Plan.pdf")}</small>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="${safeHref(mr.planPdfUrl, true)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.pdfOpen)}</a>
          <a href="${safeHref(mr.planPdfUrl, true)}" download="${U.escapeHtml(mr.planPdfName || "NKS-Mosque-Plan.pdf")}" class="btn btn-primary btn-sm">${U.escapeHtml(ui.pdfDl)}</a>
        </div>
      </div>` : "";

    const supportCtaHtml = `
      <div class="mq-callout-strip">
        <div style="flex:1 1 260px;">
          <strong style="color:#0b2239;display:block;font-size:0.94rem;">${U.escapeHtml(ui.supportCtaTitle)}</strong>
          <span style="font-size:0.83rem;color:#5b503b;">${U.escapeHtml(ui.supportCtaDesc)}</span>
        </div>
        <button type="button" class="btn btn-gold btn-sm" data-modal="modal-donate">${U.escapeHtml(ui.supportCtaBtn)}</button>
      </div>`;

    let panelHtml = "";

    if (B.getMosqueTab() === "current") {
      panelHtml = `
        <div class="form-grid-2" style="align-items:center;margin-bottom:16px;">
          <div dir="${isRtlLang ? "rtl" : "ltr"}" style="font-size:0.95rem;line-height:1.8;text-align:${isRtlLang ? "right" : "left"};">${safeHtml(mosqueHtml)}</div>
          <div id="qibla-compass-box" class="qibla-compass-card">
            <h4 style="margin:0 0 8px;color:var(--andalus-deep);">🧭 ${U.escapeHtml(U.tMain("qiblaTitle"))}</h4>
            <div class="qibla-dial-ring" id="qibla-dial-ring">
              <div class="qibla-top-pointer" aria-hidden="true">▼</div>
              ${(() => {
                const cmpSrc = mr.qiblaCompassImage ? safeMediaUrl(mr.qiblaCompassImage) : "images/qibla-compass.webp?v=11.77";
                return `<img id="qibla-compass-dial" src="${U.escapeHtml(cmpSrc)}" alt="${U.escapeHtml(U.tMain("qiblaTitle"))}" width="142" height="142" loading="eager" decoding="async" style="width:142px;height:142px;object-fit:contain;margin:0 auto;display:block;border-radius:50%;filter:drop-shadow(0 5px 12px rgba(11,34,57,0.22));transition:transform 0.14s ease-out;" />`;
              })()}
            </div>
            <div id="qibla-heading-badge" class="qibla-heading-badge" dir="ltr" style="display:none;"></div>
            <p style="margin:6px 0 8px;font-size:0.84rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("qiblaDesc"))}</p>
            <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" id="btn-qibla-live-compass">🧭 ${U.escapeHtml(({
                nb: "Aktiver live kompass (mobil)", en: "Enable Live Compass (Mobile)", ar: "تفعيل البوصلة الحية (للهواتف)",
                ur: "لائیو کمپاس فعال کریں (موبائل)", fa: "فعال‌سازی قطب‌نمای زنده (موبایل)", ps: "ژوندۍ قطب‌نما فعاله کړئ (موبایل)",
                so: "Daar Kumbaska Tooska ah (Mobil)", tr: "Canlı Pusulayı Aç (Mobil)", ku: "Qibleya Zindî Çalak bike (Mobîl)"
              })[B.getLang()] || "Enable Live Compass")}</button>
              <button type="button" class="btn btn-outline btn-sm" id="btn-qibla-calibrate" style="display:none;">🎯 ${U.escapeHtml(({
                nb: "Kalibrer", en: "Calibrate", ar: "معايرة سريعة",
                ur: "کیلیبریٹ", fa: "کالیبره", ps: "معیاري کول",
                so: "Hagaaji", tr: "Kalibre Et", ku: "Kalîbre bike"
              })[B.getLang()] || "Calibrate")}</button>
            </div>
            <div id="qibla-live-status" style="font-size:0.77rem;font-weight:600;color:#0F513D;margin-top:6px;min-height:18px;"></div>
          </div>
        </div>
        ${(() => {
          const defaultPhotos = [
            { url: "images/mosque-exterior.jpg", caption: "" },
            { url: "images/mosque-hall-1.jpg", caption: "" },
            { url: "images/mosque-hall-2.jpg", caption: "" }
          ];
          const rawList = Array.isArray(mr.currentPhotos) ? mr.currentPhotos : defaultPhotos;
          const normList = rawList.map((entry, pi) => {
            if (typeof entry === "string") return { url: entry, caption: "" };
            if (entry && typeof entry === "object" && entry.url) return { url: entry.url, caption: entry.caption || "" };
            return null;
          }).filter(Boolean);
          if (!normList.length) return "";
          return `<div class="gallery-grid">${normList.map((ph, pi) => {
            const safeSrc = safeMediaUrl(ph.url, defaultPhotos[pi % defaultPhotos.length].url);
            const isBuiltIn = ["images/mosque-exterior.jpg", "images/mosque-hall-1.jpg", "images/mosque-hall-2.jpg"].includes(safeSrc);
            const capTxt = U.pickLang(ph.caption, B.getLang()) || "";
            const imgTag = isBuiltIn
              ? `<img ${respImgAttrs(safeSrc, safeSrc, "(max-width: 640px) 92vw, 320px", { width: 640, height: 420 })} alt="${U.escapeHtml(capTxt || "Nor Kultursenter Harstad")}" />`
              : `<img src="${U.escapeHtml(safeSrc)}" alt="${U.escapeHtml(capTxt || "Nor Kultursenter Harstad")}" width="640" height="420" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;display:block;" />`;
            return `<div class="gallery-card mq-cur-photo-card" data-mq-lb-idx="${pi}" role="button" tabindex="0" style="cursor:zoom-in;"><div class="gallery-media-wrap">${imgTag}</div>${capTxt ? `<div class="gallery-caption" style="padding:7px 10px;font-size:0.82rem;text-align:center;">${U.escapeHtml(capTxt)}</div>` : ""}</div>`;
          }).join("")}</div>`;
        })()}
        <div style="margin-top:14px;text-align:center;">
          <a href="${safeHref((mr && mr.mapsUrl) || "https://maps.google.com/?q=Strandgata+19,+9405+Harstad,+Norway")}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">📍 Strandgata 19, 9405 Harstad (Google Maps)</a>
        </div>
        ${(mqVis.vision !== false || mqVis.plan !== false) ? `
          <div class="mq-callout-strip">
            <div style="flex:1 1 250px;font-size:0.87rem;font-weight:700;color:#0b2239;">🏗️ ${U.escapeHtml(ui.calloutText)}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${mqVis.vision !== false ? `<button type="button" class="btn btn-gold btn-sm" data-mq-tab="vision">${U.escapeHtml(ui.calloutBtnVision)}</button>` : ""}
              ${mqVis.plan !== false ? `<button type="button" class="btn btn-outline btn-sm" data-mq-tab="plan">${U.escapeHtml(ui.calloutBtnPlan)}</button>` : ""}
            </div>
          </div>` : ""}`;
    } else if (B.getMosqueTab() === "vision") {
      const lay = (mr && mr.layout && typeof mr.layout === "object") ? mr.layout : {};
      const showVisBanner = lay.showVisionBanner !== false;
      const showInt = lay.showInterior !== false;
      const showIntZones = lay.showInteriorZones !== false;
      const showExt = lay.showExterior !== false;
      const showExtZones = lay.showExteriorZones !== false;
      const showSvg = lay.showSvgFallback !== false;
      const showSupport = lay.showSupportCta !== false;
      const orderExtFirst = lay.order === "exterior_first";
      const isSideBySide = lay.gridMode === "side_by_side";

      const intImg = mr.interiorPlanImage ? U.safeMediaUrl(mr.interiorPlanImage) : "";
      const extImg = mr.exteriorPlanImage ? U.safeMediaUrl(mr.exteriorPlanImage) : "";
      const intVisual = intImg
        ? `<div class="mq-blueprint-frame"><a href="${safeHref(intImg)}" target="_blank" rel="noopener noreferrer" title="${U.escapeHtml(ui.zoomHint)}"><img src="${U.escapeHtml(intImg)}" alt="${U.escapeHtml(ui.interiorTitle)}" loading="lazy" decoding="async" /></a><div class="mq-blueprint-note">${U.escapeHtml(ui.zoomHint)}</div></div>`
        : (showSvg ? `<div class="mq-blueprint-frame">${buildInteriorFloorplanSvg(ui)}</div>` : "");
      const extVisual = extImg
        ? `<div class="mq-blueprint-frame"><a href="${safeHref(extImg)}" target="_blank" rel="noopener noreferrer" title="${U.escapeHtml(ui.zoomHint)}"><img src="${U.escapeHtml(extImg)}" alt="${U.escapeHtml(ui.exteriorTitle)}" loading="lazy" decoding="async" /></a><div class="mq-blueprint-note">${U.escapeHtml(ui.zoomHint)}</div></div>`
        : (showSvg ? `<div class="mq-blueprint-frame">${buildExteriorElevationSvg(ui)}</div>` : "");

      const interiorSecHtml = showInt ? `
        <section class="mq-plan-section">
          <div class="mq-plan-head">
            <h4>${U.escapeHtml(ui.interiorTitle)}</h4>
          </div>
          ${intVisual}
          <p style="margin:0 0 10px;font-size:0.9rem;line-height:1.75;color:#1e293b;">${U.escapeHtml(U.pickLang(mr.interiorDesc, B.getLang()))}</p>
          ${showIntZones ? `<div class="mq-zones-grid">${(ui.interiorZones || []).map(z => `
              <div class="mq-zone-card">
                <h5>${z.icon} ${U.escapeHtml(z.t)}</h5>
                <p>${U.escapeHtml(z.d)}</p>
              </div>`).join("")}</div>` : ""}
        </section>` : "";

      const exteriorSecHtml = showExt ? `
        <section class="mq-plan-section is-exterior">
          <div class="mq-plan-head">
            <h4>${U.escapeHtml(ui.exteriorTitle)}</h4>
          </div>
          ${extVisual}
          <p style="margin:0 0 10px;font-size:0.9rem;line-height:1.75;color:#1e293b;">${U.escapeHtml(U.pickLang(mr.exteriorDesc, B.getLang()))}</p>
          ${showExtZones ? `<div class="mq-zones-grid">${(ui.exteriorZones || []).map(z => `
              <div class="mq-zone-card">
                <h5>${z.icon} ${U.escapeHtml(z.t)}</h5>
                <p>${U.escapeHtml(z.d)}</p>
              </div>`).join("")}</div>` : ""}
        </section>` : "";

      panelHtml = `
        ${showVisBanner ? `
        <div class="mq-vision-banner">
          <h4>✨ ${U.escapeHtml(ui.visionBannerTitle)}</h4>
          <p>${U.escapeHtml(U.pickLang(mr.visionIntro, B.getLang()))}</p>
        </div>` : ""}

        <div class="${isSideBySide ? "mq-vision-grid-2" : ""}">
          ${orderExtFirst ? (exteriorSecHtml + interiorSecHtml) : (interiorSecHtml + exteriorSecHtml)}
        </div>

        ${pdfBlockHtml}
        ${showSupport ? supportCtaHtml : ""}`;
    } else {
      const stLabel = (st) => st === "done" ? ui.stDone : (st === "in_progress" ? ui.stProg : ui.stPlan);
      const phasesHtml = phases.map((ph, idx) => {
        const st = ph.status === "done" ? "done" : (ph.status === "in_progress" ? "in_progress" : "planned");
        const pct = Math.max(0, Math.min(100, Math.round(Number(ph.progress) || 0)));
        return `
          <div class="mq-phase-card st-${st}">
            <span class="mq-phase-num">${st === "done" ? "✓" : (idx + 1)}</span>
            <div class="mq-phase-body">
              <div class="mq-phase-top">
                <h5>${U.escapeHtml(U.pickLang(ph.title, B.getLang()))}</h5>
                <div style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${ph.timeframe ? `<span class="hg-badge">${U.escapeHtml(ph.timeframe)}</span>` : ""}
                  <span class="mq-status-pill st-${st}">${U.escapeHtml(stLabel(st))}</span>
                </div>
              </div>
              <p style="margin:0;font-size:0.86rem;line-height:1.68;color:#334155;">${U.escapeHtml(U.pickLang(ph.desc, B.getLang()))}</p>
              <div class="mq-phase-meta">
                <div class="mq-phase-bar"><div class="mq-phase-bar-fill" style="width:${pct}%;"></div></div>
                <strong style="font-size:0.8rem;color:#0b2239;direction:ltr;">${pct}%</strong>
              </div>
            </div>
          </div>`;
      }).join("");

      panelHtml = `
        <div class="mq-vision-banner">
          <h4>📋 ${U.escapeHtml(ui.planBannerTitle)}</h4>
          <p>${U.escapeHtml(U.pickLang(mr.planIntro, B.getLang()))}</p>
        </div>

        <div class="mq-overall-box">
          <div class="mq-overall-head">
            <strong style="color:#0b2239;font-size:0.93rem;">📊 ${U.escapeHtml(ui.overallLbl)}</strong>
            <span class="don-pct-pill">${overallPct}%</span>
          </div>
          <div class="don-prog-track" role="progressbar" aria-valuenow="${overallPct}" aria-valuemin="0" aria-valuemax="100">
            <div class="don-prog-fill" style="width:${overallPct}%;"></div>
          </div>
        </div>

        <div class="mq-timeline">${phasesHtml}</div>
        ${pdfBlockHtml}
        ${supportCtaHtml}`;
    }

    body.innerHTML = `${tabsHtml}${panelHtml}`;

    // Build complete print-ready summary (Current + Vision + Interior/Exterior Plans + Phased Execution Plan)
    const stLblPrint = (st) => st === "done" ? ui.stDone : (st === "in_progress" ? ui.stProg : ui.stPlan);
    body.dataset.printHtml = buildPrintLayoutHtml({
      title: `${stripLeadingEmoji(U.tMain("mosqueModalTitle"))} — ${U.tMain("brandName")}`,
      bodyHtml: `
        <h3 style="margin:0 0 6px;font-size:11pt;color:#0b2239;">${U.escapeHtml(ui.visionBannerTitle)}</h3>
        <p style="margin:0 0 10px;font-size:9.5pt;line-height:1.65;">${U.escapeHtml(U.pickLang(mr.visionIntro, B.getLang()))}</p>

        <h3 style="margin:10px 0 5px;font-size:11pt;color:#0b2239;">${U.escapeHtml(ui.interiorTitle)}</h3>
        ${mr.interiorPlanImage ? `<div class="print-media-wrap is-blueprint-wrap"><img src="${U.escapeHtml(U.safeMediaUrl(mr.interiorPlanImage))}" class="print-content-img" alt="" loading="eager" decoding="sync" /></div>` : ""}
        <p style="margin:0 0 10px;font-size:9.3pt;line-height:1.65;">${U.escapeHtml(U.pickLang(mr.interiorDesc, B.getLang()))}</p>

        <h3 style="margin:10px 0 5px;font-size:11pt;color:#0b2239;">${U.escapeHtml(ui.exteriorTitle)}</h3>
        ${mr.exteriorPlanImage ? `<div class="print-media-wrap is-blueprint-wrap"><img src="${U.escapeHtml(U.safeMediaUrl(mr.exteriorPlanImage))}" class="print-content-img" alt="" loading="eager" decoding="sync" /></div>` : ""}
        <p style="margin:0 0 10px;font-size:9.3pt;line-height:1.65;">${U.escapeHtml(U.pickLang(mr.exteriorDesc, B.getLang()))}</p>

        <h3 style="margin:12px 0 6px;font-size:11pt;color:#0b2239;">${U.escapeHtml(ui.planBannerTitle)} (${overallPct}%)</h3>
        <p style="margin:0 0 8px;font-size:9.3pt;line-height:1.65;">${U.escapeHtml(U.pickLang(mr.planIntro, B.getLang()))}</p>
        ${phases.map((ph, idx) => `
          <div class="doc-a4-item" style="margin-bottom:7px;padding:6px 8px;border:1px solid #cbd7e6;border-radius:6px;font-size:9pt;">
            <strong>${idx + 1}. ${U.escapeHtml(U.pickLang(ph.title, B.getLang()))}</strong> (${U.escapeHtml(ph.timeframe || "")} • ${U.escapeHtml(stLblPrint(ph.status))} • ${Number(ph.progress || 0)}%)
            <div style="color:#333;margin-top:2px;">${U.escapeHtml(U.pickLang(ph.desc, B.getLang()))}</div>
          </div>`).join("")}`,
      directUrl: `${getSiteOriginUrl()}?open=mosque`,
      isRtl: isRtlLang
    });

    body.querySelectorAll(".mq-cur-photo-card").forEach((card) => {
      const openIt = () => {
        const defaultPhotos = [
          { url: "images/mosque-exterior.jpg", caption: "" },
          { url: "images/mosque-hall-1.jpg", caption: "" },
          { url: "images/mosque-hall-2.jpg", caption: "" }
        ];
        const rawList = Array.isArray(mr.currentPhotos) ? mr.currentPhotos : defaultPhotos;
        const lbItems = rawList.map((entry) => {
          const u = typeof entry === "string" ? entry : (entry && entry.url ? entry.url : "");
          const c = (entry && typeof entry === "object" && entry.caption) ? entry.caption : "";
          return u ? { src: safeMediaUrl(u), caption: c || U.tMain("mosqueModalTitle"), cleanWatermark: true } : null;
        }).filter(Boolean);
        const startI = parseInt(card.dataset.mqLbIdx, 10) || 0;
        if (lbItems.length && typeof B.openPhotoLightbox === "function") B.openPhotoLightbox(lbItems, startI);
      };
      card.addEventListener("click", openIt);
      card.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openIt(); } });
    });

    const qiblaDeg = Math.max(0, Math.min(359, Number(mr && mr.qiblaAngle) || 146));
    const qiblaBtn = document.getElementById("btn-qibla-live-compass");
    const calBtn = document.getElementById("btn-qibla-calibrate");
    const startLiveCompass = async (isRecalibrate) => {
      const stEl = document.getElementById("qibla-live-status");
      const dial = document.getElementById("qibla-compass-dial");
      const boxEl = document.getElementById("qibla-compass-box");
      const badgeEl = document.getElementById("qibla-heading-badge");
      const Q_MSG = {
        nb: { ok: `✅ Kompass aktivt — vend telefonen mot Qibla (${qiblaDeg}°)`, aligned: `🕋 Perfekt! Telefonen peker direkte mot Qibla (${qiblaDeg}°)`, cal: `🎯 Beveg telefonen i et 8-tall (∞) i 3 sekunder for å kalibrere kompasset`, hdg: `Retning`, unsup: `ℹ️ Enheten mangler kompassensor — bruk pilen ovenfor (${qiblaDeg}°)` },
        en: { ok: `✅ Live compass active — turn phone toward Qibla (${qiblaDeg}°)`, aligned: `🕋 Aligned! Phone is facing Qibla (${qiblaDeg}°)`, cal: `🎯 Move your phone in a figure-8 (∞) for 3 seconds to calibrate`, hdg: `Heading`, unsup: `ℹ️ Compass sensor unavailable on this device — follow the ${qiblaDeg}° arrow above` },
        ar: { ok: `✅ البوصلة الحية مفعّلة — وجّه الهاتف باتجاه القبلة (${qiblaDeg}°)`, aligned: `🕋 ممتاز! الهاتف متجه بدقة نحو القبلة المشرفة (${qiblaDeg}°)`, cal: `🎯 حرّك الهاتف على شكل رقم 8 (∞) لثلاث ثوانٍ لمعايرة الحساس`, hdg: `الاتجاه`, unsup: `ℹ️ حساس البوصلة غير متاح على هذا الجهاز — اتّبع سهم ${qiblaDeg}° أعلاه` },
        ur: { ok: `✅ لائیو کمپاس فعال ہے — فون کو قبلہ کی طرف موڑیں (${qiblaDeg}°)`, aligned: `🕋 بالکل درست! فون قبلہ کی سمت میں ہے (${qiblaDeg}°)`, cal: `🎯 کیلیبریشن کے لیے فون کو 3 سیکنڈ تک 8 (∞) کی شکل میں گھمائیں`, hdg: `سمت`, unsup: `ℹ️ اس ڈیوائس پر کمپاس سینسر دستیاب نہیں — اوپر ${qiblaDeg}° تیر دیکھیں` },
        fa: { ok: `✅ قطب‌نما فعال شد — گوشی را به سمت قبله بچرخانید (${qiblaDeg}°)`, aligned: `🕋 دقیق است! گوشی رو به قبله قرار گرفت (${qiblaDeg}°)`, cal: `🎯 برای کالیبره‌کردن، گوشی را ۳ ثانیه به شکل عدد ۸ (∞) حرکت دهید`, hdg: `زاویه`, unsup: `ℹ️ حسگر قطب‌نما در این دستگاه در دسترس نیست — جهت ${qiblaDeg}° بالا را دنبال کنید` },
        ps: { ok: `✅ قطب‌نما فعاله شوه — موبایل د قبلې لور ته وګرځوئ (${qiblaDeg}°)`, aligned: `🕋 سم دی! موبایل مستقیم د قبلې پر لور دی (${qiblaDeg}°)`, cal: `🎯 د معیاري کولو لپاره موبایل ۳ ثانیې د ۸ (∞) په بڼه وخوځوئ`, hdg: `لوری`, unsup: `ℹ️ دا وسیله قطب‌نما سنسر نلري — پورتنۍ ${qiblaDeg}° لار وکاروئ` },
        so: { ok: `✅ Kumbasku wuu shaqaynayaa — u jeedi telefoonka Qiblada (${qiblaDeg}°)`, aligned: `🕋 Waa sax! Telefoonku wuxuu toos u wajahayaa Qiblada (${qiblaDeg}°)`, cal: `🎯 Telefoonka u dhaqaaji qaabka 8 (∞) muddo 3 ilbiriqsi ah si loo hagaajiyo`, hdg: `Jiho`, unsup: `ℹ️ Qalabkani ma laha dareeme kumbas — raac ${qiblaDeg}° kore` },
        tr: { ok: `✅ Canlı pusula aktif — telefonu Kıbleye çevirin (${qiblaDeg}°)`, aligned: `🕋 Hizalandı! Telefon tam Kıble yönünde (${qiblaDeg}°)`, cal: `🎯 Kalibrasyon için telefonu 3 saniye boyunca 8 (∞) çizerek hareket ettirin`, hdg: `Yön`, unsup: `ℹ️ Bu cihazda pusula sensörü yok — yukarıdaki ${qiblaDeg}° yönünü izleyin` },
        ku: { ok: `✅ Qibleya zindî çalak e — telefonê ber bi Qibleyê bizivirîne (${qiblaDeg}°)`, aligned: `🕋 Rast e! Telefon rasterast ber bi Qibleyê ye (${qiblaDeg}°)`, cal: `🎯 Ji bo kalîbrasyonê telefonê 3 çirkeyan wekî 8 (∞) bilivîne`, hdg: `Alî`, unsup: `ℹ️ Sensora qibleyê li ser vê cîhazê tune ye — tîra ${qiblaDeg}° bişopîne` }
      };
      const qm = Q_MSG[B.getLang()] || Q_MSG.nb;
      if (typeof window.DeviceOrientationEvent === "undefined") {
        if (stEl) stEl.textContent = qm.unsup;
        return;
      }
      try {
        if (typeof window.DeviceOrientationEvent.requestPermission === "function") {
          const perm = await window.DeviceOrientationEvent.requestPermission();
          if (perm !== "granted") { if (stEl) stEl.textContent = qm.unsup; return; }
        }
      } catch {
        if (stEl) stEl.textContent = qm.unsup;
        return;
      }
      stopLiveQiblaCompass();
      if (calBtn) calBtn.style.display = "inline-flex";
      if (isRecalibrate && stEl) stEl.textContent = qm.cal;
      let gotReading = false;
      const calHintUntil = isRecalibrate ? (Date.now() + 2600) : 0;
      _qiblaOrientHandler = (ev) => {
        const heading = typeof ev.webkitCompassHeading === "number"
          ? ev.webkitCompassHeading
          : (typeof ev.alpha === "number" ? (360 - ev.alpha) % 360 : null);
        if (heading === null || !Number.isFinite(heading)) return;
        gotReading = true;
        const normH = ((heading % 360) + 360) % 360;
        const degOffset = (qiblaDeg - 146);
        if (dial) dial.style.transform = `rotate(${(degOffset - normH).toFixed(1)}deg)`;
        const delta = Math.abs((((normH - qiblaDeg) + 540) % 360) - 180);
        const isAligned = delta <= 5;
        if (boxEl) boxEl.classList.toggle("is-qibla-aligned", isAligned);
        if (badgeEl) {
          badgeEl.style.display = "inline-flex";
          badgeEl.textContent = `${qm.hdg}: ${Math.round(normH)}°  •  🕋 ${qiblaDeg}°`;
          badgeEl.classList.toggle("is-aligned", isAligned);
        }
        if (stEl && Date.now() >= calHintUntil) {
          stEl.textContent = isAligned ? qm.aligned : qm.ok;
        }
      };
      window.addEventListener("deviceorientationabsolute", _qiblaOrientHandler, true);
      window.addEventListener("deviceorientation", _qiblaOrientHandler, true);
      setTimeout(() => {
        if (!gotReading && stEl) stEl.textContent = qm.unsup;
      }, 1600);
    };
    if (qiblaBtn) qiblaBtn.addEventListener("click", () => startLiveCompass(false));
    if (calBtn) calBtn.addEventListener("click", () => startLiveCompass(true));
  }


  window.__NKS_MOD_MOSQUE = {
    render: renderMosqueModal,
    shareWhatsApp: shareMosqueWhatsApp,
    stopQibla: stopLiveQiblaCompass
  };
})();
