/* ==========================================================================
   NOR KULTURSENTER — LAZY MODULE: HARSTAD LIFE GUIDE (v11.60)
   Loaded on-demand ONLY when user opens Harstad Guide or Admin CMS Guide tab!
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, closeModal, cmsText, getSiteCms, getSiteOriginUrl, getWaIcsUi,
    mergeUiWithCms, nksIcoImg, openModal, safeHref, stripLeadingEmoji, waIconImgHtml
  } = B;

  const HARSTAD_LEISURE_BUILTINS = [
    {
      id: "hl_ls_folkeparken", cat: "park", icon: "🌲",
      name: "Folkeparken (Harstad)",
      address: "Folkeparken, 9404 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Folkeparken+Harstad",
      note: {
        nb: "Harstads største og mest populære friområde for familier: rolige skogsstier, tjern, tilrettelagte grillplasser for piknik, bærplukking om høsten og aking/ski om vinteren. God plass og ro for muslimske familier.",
        en: "Harstad's largest family forest & recreation park: peaceful walking trails, lakes, picnic & barbecue spots (grillplasser), autumn berry picking, and winter sledding/skiing. Plenty of quiet space for Muslim families.",
        ar: "أكبر متنزه طبيعي وعائلي في هارستاد: مسارات مشي هادئة بين الغابات، بحيرات صغيرة، أماكن مخصصة للشواء والنزهات الأسرية (Grillplasser)، قطف التوت في الخريف، والتزلج في الشتاء — مثالي لخصوصية الأسرة المسلمة.",
        ur: "ہارسٹاڈ کا سب سے بڑا خاندانی پارک: پرسکون پگڈنڈیاں، جھیلیں، فیملی باربی کیو اور پکنک کے مقامات، اور سردیوں میں برف پر کھیل۔ مسلم خاندانوں کے لیے پرامن اور مناسب جگہ۔",
        fa: "بزرگ‌ترین پارک طبیعی و خانوادگی هارستاد با مسیرهای پیاده‌روی آرام، جهیل‌ها، محل کباب و پیک‌نیک و بازی برف در زمستان — بسیار مناسب برای خانواده‌های مسلمان.",
        ps: "د هارسټاد تر ټولو لوی کورنی پارک: ارامې لارې، جهیلونه، د کباب او پکنک ځایونه او په ژمي کې د واورې لوبې — د مسلمانو کورنیو لپاره ډېر مناسب.",
        so: "Beerta ugu weyn ee qoysaska Harstad: waddooyin deggen oo kayn ah, harooyin, meelo hilibka lagu dubto (piknik) iyo baraf-ka-ciyaar jiilaalka. Waxay ku habboon tahay qoysaska Muslimiinta.",
        tr: "Harstad'ın en büyük aile doğa parkı: sakin yürüyüş yolları, göletler, aile piknik ve mangal alanları (grillplasser) ve kışın kızak/kayak imkânı. Müslüman aileler için huzurlu ve geniş bir alan.",
        ku: "Parka xwezayî ya herî mezin ji bo malbatan li Harstadê: rêyên meşê yên aram, gol, cihên pîknîk û biraştinê (grillplasser) û lîstika berfê di zivistanê de. Ji bo malbatên misilman guncav e."
      }
    },
    {
      id: "hl_ls_generalhagen", cat: "park", icon: "🌳",
      name: "Generalhagen (Harstad Sentrum)",
      address: "Sentrum, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Generalhagen+Harstad",
      note: {
        nb: "Koselig og sentral bypark med grøntområder, benker og lekeplass i gangavstand fra sentrum og Nor Kultursenter – ideell for en hyggelig familieettermiddag.",
        en: "Charming central green park with open lawns, benches, and a children's playground within walking distance of downtown and Nor Kultursenter — great for a relaxed family afternoon.",
        ar: "حديقة خضراء هادئة في وسط مدينة هارستاد على بُعد خطوات من المركز الثقافي، تضم مسطحات خضراء ومقاعد للجلوس ومنطقة ألعاب للأطفال — مثالية لنزهة عائلية سريعة ومريحة.",
        ur: "ہارسٹاڈ سینٹر اور نور کلچرل سینٹر کے قریب خوبصورت سرسبز پارک، جہاں بیٹھنے کی جگہ اور بچوں کا پلے گراؤنڈ موجود ہے۔",
        fa: "پارک سرسبز و مرکزی هارستاد در چند قدمی مرکز فرهنگی نور با چمنزار، چوکی و میدان بازی کودکان.",
        ps: "د هارسټاد په مرکز کې د نور کلتوري مرکز ته نږدې شین پارک چې د ماشومانو د لوبو ځای او د ناستې څوکۍ لري.",
        so: "Beer cagaaran oo ku taalla bartamaha Harstad oo u dhow xarunta, lehna meel carruurtu ku ciyaarto iyo kuraas nasasho.",
        tr: "Şehir merkezinde ve Nor Kultursenter'e yürüme mesafesinde yeşil alanlar, oturma bankları ve çocuk oyun alanı bulunan sakin şehir parkı.",
        ku: "Parkeke kesk li navenda Harstadê nêzîkî navendê bi qadên kesk, kursî û qada lîstikê ya zarokan."
      }
    },
    {
      id: "hl_ls_trondenes", cat: "park", icon: "🌊",
      name: "Trondenes Halvøy & Kyststien",
      address: "Trondenesveien, 9404 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Trondenes+Historiske+Senter+Harstad",
      note: {
        nb: "Nydelig og barnevognvennlig kyststi langs fjorden med åpne gressletter, frisk sjøluft og Trondenes Historiske Senter (familievennlig museum).",
        en: "Scenic, stroller-friendly coastal walking trail along the fjord with open green lawns, sea views, and the family-friendly Trondenes Historical Center.",
        ar: "ممشى ساحلي خلاب مناسب لعربات الأطفال على امتداد المضيق البحري مع مساحات خضراء واسعة وإطلالات بحرية هادئة ومركز تروندينس التاريخي المناسب للأسرة.",
        ur: "سمندر کے کنارے خوبصورت اور پرسکون واکنگ ٹریک (بچوں کی سٹرولر کے لیے موزوں)، ہریالی اور خاندانی میوزیم۔",
        fa: "مسیر پیاده‌روی ساحلی زیبا و مناسب کالسکه کودکان در کنار دریا همراه با موزیم تاریخی خانوادگی تروندنس.",
        ps: "د سمندر پر غاړه ښکلې او ارامه د ګرځېدو لاره (د ماشومانو کراچۍ لپاره مناسبه) او د تروندنس تاریخي موزیم.",
        so: "Waddo qurux badan oo xeebta dhinaceeda ah oo ku habboon qoysaska iyo gaariga carruurta, lehna muuqaal baddeed deggen.",
        tr: "Bebek arabasına uygun fiyort kıyısı yürüyüş yolu, geniş yeşil alanlar ve aile dostu Trondenes Tarih Merkezi.",
        ku: "Rêya meşê ya li ber peravê (ji bo ereboka zarokan guncav) bi dîmenên deryayê û Navenda Dîrokî ya Trondenes."
      }
    },
    {
      id: "hl_ls_grotavaer_ervika", cat: "beach", icon: "🏖️",
      name: "Grøtavær & Ervika (Strender & Kyst)",
      address: "Grøtavær / Ervika, Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gr%C3%B8tav%C3%A6r+Harstad",
      note: {
        nb: "Vakre, hvite sandstrender og stille viker rett utenfor Harstad sentrum. Perfekt for sommerpiknik, sandslott for barna og rolige stunder i naturen borte fra trengsel.",
        en: "Beautiful sandy beaches and quiet coastal coves just outside Harstad center. Ideal for summer family picnics, children's sand play, and calm views away from crowds.",
        ar: "شواطئ رملية بيضاء خلابة وخلجان هادئة قريبة من هارستاد؛ مثالية للرحلات الصيفية الأسرية ولعب الأطفال على الرمل وتأمل الغروب في أجواء هادئة بعيداً عن الازدحام.",
        ur: "ہارسٹاڈ کے قریب خوبصورت ریتیلے ساحل اور پرسکون مقامات، گرمیوں میں فیملی پکنک اور بچوں کے ریت پر کھیلنے کے لیے بہترین۔",
        fa: "سواحل شنی سفید و خلیج‌های آرام در بیرون شهر هارستاد؛ عالی برای پیک‌نیک تابستانی خانواده و بازی کودکان.",
        ps: "د هارسټاد په څنډه کې ښکلي شګلن ساحلونه او ارام ځایونه؛ د اوړي کورني پکنک او د ماشومانو لوبو لپاره غوره.",
        so: "Xeebaha bacaadka cad leh ee deggen ee u dhow Harstad, ku habboon piknikga xagaaga iyo ciyaarta carruurta.",
        tr: "Harstad merkeze yakın sakin kumsallar ve koylar; yazın kalabalıktan uzak aile pikniği ve çocukların kum oyunu için ideal.",
        ku: "Peravên qûma spî û aram nêzîkî Harstadê; ji bo pîknîka havînê ya malbatî û lîstika zarokan bê qerebalix."
      }
    },
    {
      id: "hl_ls_fjord_picnic", cat: "beach", icon: "🌅",
      name: "Åsegarden, Røkenes & Sørvika",
      address: "Harstad (Fjord & strandområder)",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=S%C3%B8rvika+Harstad",
      note: {
        nb: "Rolige og familievennlige fjord- og pikniksteder rundt Harstad der familier kan grille, fiske fra land eller nyte ettermiddagen i skjermede omgivelser.",
        en: "Calm, family-friendly fjord shores and picnic areas around Harstad where families can barbecue, fish from the shore, or enjoy a peaceful afternoon.",
        ar: "شواطئ ومضائق بحرية هادئة ومحبّبة للأسر حول هارستاد (أوسيغاردن، روكينيس، وسورفيكا) مناسبة للشواء العائلي، الصيد البسيط من الشاطئ، وجلسات الشاي الهادئة.",
        ur: "ہارسٹاڈ کے گرد پرسکون ساحلی اور پکنک کے مقامات جہاں خاندان باربی کیو اور ماہی گیری سے لطف اندوز ہو سکتے ہیں۔",
        fa: "سواحل آرام اطراف هارستاد برای کباب خانوادگی، ماهی‌گیری و عصرهای آرام در طبیعت.",
        ps: "د هارسټاد شاوخوا ارام ساحلونه چیرې چې کورنۍ پکنک او کبان نیول کولی شي.",
        so: "Meelo xeebeed oo deggen oo hareeraha Harstad ah oo qoysasku ku nastan karaan ama ku duban karaan cunto.",
        tr: "Harstad çevresinde ailece mangal yapabileceğiniz, kıyıdan balık tutabileceğiniz sakin fiyort ve piknik noktaları.",
        ku: "Peravên aram ên dora Harstadê ku malbat dikarin pîknîk bikin, masî bigirin û bêhna xwe vedin."
      }
    },
    {
      id: "hl_ls_ellis_lekeland", cat: "kids", icon: "🎪",
      name: "Ellis Lekeland",
      address: "Verkstedveien 15B, 9406 Harstad",
      phone: "+47 46 52 96 10",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ellis+Lekeland+Verkstedveien+15B+9406+Harstad",
      note: {
        nb: "Populært innendørs lekeland i Harstad med hoppeslott, sklier, klatrestativer og trygge lekeområder for barn – perfekt familieaktivitet på regnværs- og vinterdager. Tlf: +47 46 52 96 10.",
        en: "Popular indoor children's play center in Harstad featuring bouncy castles, slides, climbing structures, and safe play zones — an ideal family outing on rainy or cold days. Phone: +47 46 52 96 10.",
        ar: "مدينة ألعاب داخلية (مغلقة) مميزة ومناسبة جداً للأطفال والأسرة المسلمة في هارستاد، تضم نطاطيات هوائية وزحاليق ومساحات لعب آمنة؛ خيار مثالي للأيام الباردة أو الممطرة. الهاتف: 10 96 52 46 47+.",
        ur: "ہارسٹاڈ میں بچوں کا مشہور انڈور پلے لینڈ جہاں جمپنگ کاسل، سلائیڈز اور محفوظ کھیل کا ماحول موجود ہے — سردی اور بارش کے دنوں میں خاندانوں کے لیے بہترین۔ فون: +47 46 52 96 10۔",
        fa: "شهربازی سرپوشیده محبوب کودکان در هارستاد با قلعه بادی، سرسره و فضای بازی امن برای روزهای سرد و بارانی. تیلفون: +47 46 52 96 10.",
        ps: "په هارسټاد کې د ماشومانو مشهور سرپټی لوبغالی چې د یخو او باراني ورځو لپاره د کورنیو غوره انتخاب دی. ټیلیفون: +47 46 52 96 10.",
        so: "Goob ciyaar oo gudaha ah oo loogu talagalay carruurta Harstad, lehna ciyaaro ammaan ah — aad ugu fiican qoysaska maalmaha qabowga iyo roobka. Tel: +47 46 52 96 10.",
        tr: "Harstad'da şişme oyun alanları, kaydıraklar ve güvenli çocuk oyun bölümleri sunan popüler kapalı oyun parkı — yağmurlu ve soğuk günler için aile dostu ideal bir seçenek. Tel: +47 46 52 96 10.",
        ku: "Qada lîstika zarokan a hundirîn a naskirî li Harstadê bi lîstikên ewle ji bo zarokan — di rojên sar û baranê de ji bo malbatan pir guncav e. Tel: +47 46 52 96 10."
      }
    },
    {
      id: "hl_ls_playgrounds", cat: "kids", icon: "🎠",
      name: "Lekeparker & Skolegårder i Harstad",
      address: "Sentrum, Kanebogen, Seljestad & Heggen",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=lekeplass+Harstad",
      note: {
        nb: "Gratis, trygge og åpne lekeplasser og ballbinger ved nabolag og skoler (bl.a. Kanebogen, Seljestad, Stangnes og sentrum) – perfekt for aktiv og sunn barnelek hele året.",
        en: "Free, safe outdoor playgrounds and mini-pitches in Harstad neighborhoods and schoolyards (Kanebogen, Seljestad, Stangnes & center) — great for active, healthy kids' play.",
        ar: "ملاعب وحدائق أطفال مجانية وآمنة منتشرة في أحياء ومدارس هارستاد (وسط المدينة، كانبوغن، سيليستاد، هيغن) مزودة بأراجيح وملاعب كرة قدم مصغّرة للأطفال طوال العام.",
        ur: "ہارسٹاڈ کے محلوں اور اسکولوں میں بچوں کے لیے مفت اور محفوظ پلے گراؤنڈز اور کھیل کے میدان۔",
        fa: "میدان‌های بازی رایگان و امن کودکان در محله‌ها و مکاتب هارستاد در تمام طول سال.",
        ps: "د هارسټاد په کوڅو او ښوونځیو کې د ماشومانو لپاره وړیا او خوندي لوبغالي.",
        so: "Garoomada ciyaarta carruurta ee bilaashka ah oo ammaanka ah ee ku yaalla xaafadaha iyo dugsiyada Harstad.",
        tr: "Harstad mahalle ve okul bahçelerinde (Kanebogen, Seljestad, merkez) çocuklar için ücretsiz, güvenli oyun parkları ve mini sahalar.",
        ku: "Parkên lîstikê yên belaş û ewle ji bo zarokan li tax û dibistanên Harstadê."
      }
    },
    {
      id: "hl_ls_grottebadet", cat: "kids", icon: "🏊",
      name: "Grottebadet – Familiebadet i fjellet",
      address: "Tordenskjolds gate 1, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Grottebadet+Harstad",
      url: "https://www.grottebadet.no/",
      note: {
        nb: "Populært innendørs badeland inne i fjellet med varmt vann, sklier og barnebasseng. Merk for muslimske familier: heldekkende badetøy (burkini i rent badestoff) er tillatt; rolige formiddags- eller familietimer anbefales.",
        en: "Popular indoor warm waterpark inside the mountain with slides and kids' pools. Note for Muslim families: modest swimwear (clean burkini/swim fabric) is welcome; quieter morning/family hours are recommended.",
        ar: "مدينة ألعاب مائية داخلية دافئة مشهورة داخل الجبل في هارستاد بها منزلقات ومسابح للأطفال. ملاحظة للأسرة المسلمة: يُسمح بملابس السباحة المحتشمة (البوركيني المخصص للسباحة)، ويُنصح باختيار الساعات الصباحية أو الأوقات الأقل ازدحاماً.",
        ur: "پہاڑ کے اندر گرم پانی کا مشہور انڈور واٹر پارک اور بچوں کے پول۔ مسلم خاندانوں کے لیے نوٹ: باحیا سوئمنگ لباس (برقینی) کی اجازت ہے اور کم رش والے اوقات بہتر رہتے ہیں۔",
        fa: "پارک آبی سرپوشیده گرم داخل کوه با سرسره و حوض کودکان. نکته برای خانواده‌های مسلمان: لباس شنای محجبه (بورکینی) مجاز است و ساعات خلوت‌تر توصیه می‌شود.",
        ps: "د غره دننه ګرم اوبو پارک او د ماشومانو حوضونه. د مسلمانو کورنیو لپاره یادونه: اسلامي د لامبو جامې (بورکیني) اجازه لري او ارام وختونه غوره دي.",
        so: "Goob dabaal oo diirran oo ku dhex taal buurta Harstad. Ogeysiis qoysaska Muslimiinta: dharka dabaasha ee asturan (burkini) waa la oggol yahay.",
        tr: "Dağ içine kurulu sıcak sulu kapalı su parkı ve çocuk havuzları. Müslüman aileler için not: temiz yüzme kumaşından tesettür mayo (haşema) kabul edilmektedir; sakin saatler tercih edilebilir.",
        ku: "Parka avê ya hundirîn a germ di nav çiyê de bi hewzên zarokan. Têbînî ji bo malbatên misilman: cilên avjeniyê yên nixumandî (burkini) rêpêdayî ne."
      }
    },
    {
      id: "hl_ls_indoor_family", cat: "kids", icon: "📚",
      name: "Harstad Bibliotek, Kino & Sollifjellet",
      address: "Harstad Sentrum & Sollifjellet",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Harstad+Bibliotek",
      url: "https://www.harstadbibliotek.no/",
      note: {
        nb: "På regnværs- og vinterdager tilbyr Harstad Bibliotek en gratis, alkohol-fri barneavdeling med bøker, spill og lesekroker (og Harstad Kino har familiefilmer). På klare vinterkvelder er Sollifjellet flott for å se nordlys med familien.",
        en: "On rainy or cold days, Harstad Library offers a free, welcoming, alcohol-free children's corner with games and books (and Harstad Cinema shows family films). On clear winter nights, Sollifjellet is great for viewing the Northern Lights.",
        ar: "في الأيام الممطرة أو الباردة توفّر مكتبة هارستاد ركناً مجانياً وآمناً تماماً للأطفال للقراءة والألعاب الهادئة (خالي من أي أجواء غير مناسبة)، كما تعرض سينما هارستاد أفلاماً عائلية؛ وفي الليالي الصافية يُعد Sollifjellet مكاناً رائعاً لمشاهدة الشفق القطبي (Nordlys) مع الأسرة.",
        ur: "بارش یا سردی کے دنوں میں ہارسٹاڈ لائبریری میں بچوں کے لیے مفت کتابیں اور پرسکون کھیل کا گوشہ موجود ہے، اور صاف راتوں میں Sollifjellet سے شمالی روشنیاں (Nordlys) دیکھی جا سکتی ہیں۔",
        fa: "در روزهای بارانی و زمستانی، کتابخانه هارستاد بخش رایگان و امنی برای کودکان با کتاب‌ها و بازی‌های آرام دارد و در شب‌های صاف، کوه Sollifjellet برای تماشای شفق قطبی (Nordlys) با خانواده عالی است.",
        ps: "په باراني او یخو ورځو کې د هارسټاد کتابتون د ماشومانو لپاره وړیا او خوندي برخه لري او په صافه شپه کې Sollifjellet له کورنۍ سره د شمالي رڼا (Nordlys) د لیدو لپاره غوره ځای دی.",
        so: "Maalmaha roobka iyo qabowga, Maktabadda Harstad waxay leedahay qayb carruur oo bilaash ah oo ammaan ah; habeenada caddana Sollifjellet waxaa laga daawadaa iftiinka Nordlys.",
        tr: "Yağmurlu ve soğuk günlerde Harstad Kütüphanesi'nin ücretsiz ve huzurlu çocuk bölümü aileler için idealdir; açık kış gecelerinde ise Sollifjellet'te Kuzey Işıkları (Nordlys) izlenebilir.",
        ku: "Di rojên baran û sar de Pirtûkxaneya Harstadê beşa zarokan a belaş û aram pêşkêş dike; di şevên vekirî de li Sollifjellet ronahiya bakur (Nordlys) tê dîtin."
      }
    }
  ];


  const DSB_LOCAL_PDFS = {
    nb: { path: "docs/dsb-nb.pdf", filename: "DSB-Egenberedskap-Norsk.pdf" },
    en: { path: "docs/dsb-en.pdf", filename: "DSB-Self-Preparedness-English.pdf" },
    ar: { path: "docs/dsb-ar.pdf", filename: "DSB-Egenberedskap-Arabic.pdf" },
    fa: { path: "docs/dsb-fa.pdf", filename: "DSB-Egenberedskap-Persian.pdf" },
    so: { path: "docs/dsb-so.pdf", filename: "DSB-Egenberedskap-Somali.pdf" },
    tr: { path: "docs/dsb-tr.pdf", filename: "DSB-Egenberedskap-Turkish.pdf" },
    ur: { path: "docs/dsb-ur.pdf", filename: "DSB-Egenberedskap-Urdu.pdf" },
    ps: { path: "docs/dsb-nb.pdf", filename: "DSB-Egenberedskap-Norsk.pdf" },
    ku: { path: "docs/dsb-nb.pdf", filename: "DSB-Egenberedskap-Norsk.pdf" }
  };

  const EGENBEREDSKAP_I18N = {
    nb: {
      tabLbl: "🛡️ Egenberedskap (DSB)",
      badge: "DSB • PDF",
      title: "Egenberedskap i hjemmet (DSB-veileder)",
      summary: "Direktoratet for samfunnssikkerhet og beredskap (DSB) anbefaler at alle husstander i Norge kan klare seg selv i minst én uke ved strømbrudd, uvær eller bortfall av vann og mobilnett.",
      items: [
        "💧 Drikkevann (ca. 20 liter per person) og mat som tåler lagring uten kjøling eller koking",
        "🔥 Alternativ oppvarming, varme vinterklær, soveposer/pledd, lommelykt/hodelykt og stearinlys/fyrstikker",
        "📻 DAB-radio på batteri/sveiv, oppladet powerbank og nedskrevne viktige telefonnumre på papir",
        "🩺 Førstehjelpsutstyr, faste medisiner, hygieneartikler, jodtabletter (for barn/unge) og litt kontanter"
      ],
      cta: "⬇️ Last ned DSB-brosjyren (PDF – Norsk)",
      note: "Offisiell DSB-brosjyre «Slik bidrar du til Norges beredskap» – lastes ned direkte i PDF-format."
    },
    en: {
      tabLbl: "🛡️ Self-Preparedness (DSB)",
      badge: "DSB • PDF",
      title: "Emergency Self-Preparedness at Home (DSB Guide)",
      summary: "The Norwegian Directorate for Civil Protection (DSB) recommends every household be prepared to manage independently for at least one week during power, water, or telecom outages.",
      items: [
        "💧 Drinking water (~20 liters per person) and non-perishable food requiring no cooking",
        "🔥 Alternative heating, warm winter clothing, blankets/sleeping bags, flashlights, and candles/matches",
        "📻 Battery/crank DAB radio, charged power bank, and essential phone numbers written on paper",
        "🩺 First-aid kit, essential medications, hygiene supplies, iodine tablets (under 40), and some cash"
      ],
      cta: "⬇️ Download DSB Brochure (PDF – English)",
      note: "Official DSB brochure «Slik bidrar du til Norges beredskap» — downloads directly as PDF."
    },
    ar: {
      tabLbl: "🛡️ الاستعداد الذاتي للطوارئ (DSB)",
      badge: "DSB • PDF",
      title: "الاستعداد الذاتي للطوارئ في المنزل (تعليمات DSB النرويجية)",
      summary: "توصي مديرية الحماية المدنية والطوارئ النرويجية (DSB) بأن تكون كل أسرة مستعدة للاكتفاء الذاتي لمدة أسبوع على الأقل عند انقطاع الكهرباء أو الماء أو شبكات الاتصال أو العواصف الشتوية في شمال النرويج.",
      items: [
        "💧 مياه شرب مخزّنة (نحو 20 لتراً لكل فرد) وأغذية جافة أو معلّبة لا تحتاج إلى طهي أو تبريد",
        "🔥 تدفئة بديلة، ملابس شتوية دافئة وبطانيات، مصابيح يدوية ببطاريات، وشموع وأعواد ثقاب",
        "📻 راديو DAB يعمل بالبطارية أو اليد لمتابعة تنبيهات الطوارئ، باوربانك مشحون، وأرقام الطوارئ مكتوبة ورقياً",
        "🩺 حقيبة إسعافات أولية، الأدوية الأساسية، مستلزمات النظافة، أقراص اليود (لمن هم دون 40 عاماً)، ومبلغ نقدي احتياطي"
      ],
      cta: "⬇️ تحميل دليل DSB الإرشادي مباشرة (PDF – العربية)",
      note: "الكتيّب الرسمي الصادر عن DSB يُحمَّل مباشرة بصيغة PDF باللغة العربية."
    },
    ur: {
      tabLbl: "🛡️ ہنگامی تیاری (DSB)",
      badge: "DSB • PDF",
      title: "گھر میں ہنگامی خود انحصاری (DSB گائیڈ)",
      summary: "ناروے کا ادارہ برائے شہری تحفظ (DSB) سفارش کرتا ہے کہ ہر گھرانہ بجلی، پانی یا نیٹ ورک کی بندش کی صورت میں کم از کم ایک ہفتے کے لیے ضروری سامان تیار رکھے۔",
      items: [
        "💧 پینے کا پانی (تقریباً 20 لیٹر فی فرد) اور بغیر پکائے کھانے والی محفوظ اشیاء",
        "🔥 متبادل حرارت، گرم سردیوں کے کپڑے، کمبل، ٹارچ اور موم بتیاں/ماچس",
        "📻 بیٹری والا DAB ریڈیو، چارج شدہ پاور بینک اور کاغذ پر لکھے ہوئے اہم فون نمبرز",
        "🩺 فرسٹ ایڈ کٹ، ضروری ادویات، صفائی کا سامان اور کچھ نقد رقم"
      ],
      cta: "⬇️ DSB گائیڈ براہِ راست ڈاؤن لوڈ کریں (PDF – اردو)",
      note: "DSB کا سرکاری کتابچہ براہِ راست PDF فارمیٹ میں ڈاؤن لوڈ ہوتا ہے۔"
    },
    fa: {
      tabLbl: "🛡️ آمادگی اضطراری (DSB)",
      badge: "DSB • PDF",
      title: "آمادگی خودجوش اضطراری در منزل (راهنمای DSB)",
      summary: "اداره حفاظت ملکی ناروی (DSB) توصیه می‌کند هر خانواده برای حداقل یک هفته قطعی برق، آب یا مخابرات در شرایط زمستانی آماده باشد.",
      items: [
        "💧 آب آشامیدنی (حدود ۲۰ لیتر برای هر نفر) و مواد غذایی خشک و کنسروی بدون نیاز به پخت‌وپز",
        "🔥 گرمایش جایگزین، لباس گرم زمستانی، کمپل، چراغ‌قوه و شمع/گوگرد",
        "📻 رادیو DAB باتری‌دار، پاوربانک شارژشده و شماره‌های مهم نوشته‌شده روی کاغذ",
        "🩺 جعبه کمک‌های اولیه، داروهای ضروری، لوازم بهداشتی و مقدار کمی پول نقد"
      ],
      cta: "⬇️ دانلود مستقیم راهنمای DSB (PDF – فارسی / دری)",
      note: "بروشور رسمی DSB مستقیماً در فرمت PDF دانلود می‌شود."
    },
    ps: {
      tabLbl: "🛡️ د بیړنیو حالاتو چمتووالی (DSB)",
      badge: "DSB • PDF (Norsk)",
      title: "په کور کې د بیړنیو حالاتو چمتووالی (د DSB لارښود)",
      summary: "د ناروې د ملکي خوندیتوب اداره (DSB) سپارښتنه کوي چې هره کورنۍ د برېښنا، اوبو یا مخابراتو د پرې کېدو پر مهال لږ تر لږه د یوې اونۍ لپاره چمتووالی ولري.",
      items: [
        "💧 د څښاک پاکې اوبه (شاوخوا ۲۰ لیتره د هر کس لپاره) او وچ یا قطۍ خوراکي توکي",
        "🔥 بدیله تودوخه، تودې ژمنۍ جامې، کمپلې، لاسي څراغ او شمعې/اورلګیت",
        "📻 د بیټرۍ راډیو، چارج شوی پاوربانک او پر کاغذ لیکل شوې اړینې شمېرې",
        "🩺 د لومړنیو مرستو بکس، اړین درمل، د پاکوالي توکي او لږ نغدې پیسې"
      ],
      cta: "⬇️ د DSB لارښود مستقیم ډاونلوډ کړئ (PDF – Norsk)",
      note: "د DSB رسمي لارښود په نارویژي ژبه (Norsk) مستقیماً د PDF په بڼه ډاونلوډ کېږي."
    },
    so: {
      tabLbl: "🛡️ U-diyaargarowga Degdegga (DSB)",
      badge: "DSB • PDF",
      title: "U-diyaargarowga Xaaladaha Degdegga ah (Hagaha DSB)",
      summary: "Hay'adda DSB ee Norway waxay ku talinaysaa in qoys kastaa diyaar u ahaado inuu isku filnaado ugu yaraan hal toddobaad haddii korontadu ama biyuhu go'aan.",
      items: [
        "💧 Biyo cabitaan ah (~20 litir qofkiiba) iyo cunto qalalan oo aan u baahnayn karkarinta",
        "🔥 Kuleyl dheeraad ah, dhar diirran, bustayaal, toosh iyo shumacyo",
        "📻 Raadiye DAB oo baytari leh, power bank buuxa iyo telefoonno muhiim ah oo warqad ku qoran",
        "🩺 Sanduuqa gargaarka degdegga ah, daawooyinka muhiimka ah iyo xoogaa lacag kaash ah"
      ],
      cta: "⬇️ Soo degso Buug-yaraha DSB (PDF – Soomaali)",
      note: "Buug-yaraha rasmiga ah ee DSB wuxuu si toos ah ugu soo degayaa qaabka PDF."
    },
    tr: {
      tabLbl: "🛡️ Acil Durum Hazırlığı (DSB)",
      badge: "DSB • PDF",
      title: "Evde Acil Durum Hazırlığı (DSB Rehberi)",
      summary: "Norveç Sivil Koruma Müdürlüğü (DSB), elektrik, su veya iletişim kesintilerine karşı her hanenin en az bir hafta kendi kendine yetebilecek hazırlığa sahip olmasını önerir.",
      items: [
        "💧 İçme suyu (kişi başı yaklaşık 20 litre) ve pişirme gerektirmeyen dayanıklı gıdalar",
        "🔥 Yedek ısınma, sıcak kışlık giysiler, battaniye, el feneri ve mum/kibrit",
        "📻 Pilli/kurmalı DAB radyo, dolu powerbank ve kâğıda yazılı önemli telefon numaraları",
        "🩺 İlk yardım çantası, düzenli ilaçlar, hijyen malzemeleri ve bir miktar nakit para"
      ],
      cta: "⬇️ DSB Rehberini Doğrudan İndir (PDF – Türkçe)",
      note: "Resmî DSB broşürü doğrudan PDF olarak indirilir."
    },
    ku: {
      tabLbl: "🛡️ Amadekariya Lezgîn (DSB)",
      badge: "DSB • PDF (Norsk)",
      title: "Amadekariya Rewşên Lezgîn li Malê (Rêbera DSB)",
      summary: "Rêveberiya Parastina Sivîl a Norwêcê (DSB) pêşniyar dike ku her malbat ji bo qutbûna elektrîk, av an ragihandinê herî kêm hefteyekê amade be.",
      items: [
        "💧 Ava vexwarinê (nêzî 20 lître ji bo her kesî) û xwarinên hişk ên bê kelandin",
        "🔥 Germahiya cîgir, cilên zivistanê yên germ, betanî, çira û mûm/kibrît",
        "📻 Radyoya DAB a bi pîl, powerbanka dagirtî û hejmarên girîng ên li ser kaxezê nivîsandî",
        "🩺 Çenteyê alîkariya destpêkê, dermanên pêwîst, kelûpelên paqijiyê û hinek pereyê neqd"
      ],
      cta: "⬇️ Rêbera DSB Rasterast Daxe (PDF – Norsk)",
      note: "Rêbera fermî ya DSB bi zimanê Norwêcî (Norsk) rasterast wek PDF tê daxistin."
    }
  };

  const HG_I18N = {
      nb: {
        intro: "Praktisk oversikt for familier og nykommere i Harstad – offentlige tjenester, gratis fritidsutstyr for barn, familievennlige parker & strender, halal-mat og vintertrygghet.",
        tServ: "🏛️ Offentlige tjenester", tKids: "🎿 Barn & gratis utlån (BUA)", tLeisure: "🏖️ Familie, parker & strender", tHalal: "🥩 Halal & matbutikker", tTrans: "🚌 Transport & vinter",
        openBtn: "Åpne nettside ↗", mapBtn: "📍 Google Maps ↗", quranBtn: "📖 Gå til Koranskolen",
        halalTip: "💡 Tips: Du kan foreslå nye halal-butikker eller restauranter i Harstad via Kontakt-skjemaet, så legger styret dem inn her.",
        lsIntro: "🌿 Familievennlig fritidsguide for muslimske familier i Harstad: trygge, alkoholfrie og rolige parker, lekeplasser, strender og innendørsaktiviteter. Husk gjerne reisebønneteppe – bønnetider og Qibla (146° SØ) finner du alltid på forsiden!",
        lsAll: "Alle steder", lsPark: "🌳 Parker & natur", lsBeach: "🏖️ Strender & fjord", lsKids: "🎠 Barn & inneaktivitet",
        emHead: "🚨 Viktige nødnumre i Norge", emFire: "Brann", emPol: "Politi", emAmb: "Ambulanse", emLeg: "Legevakt (24/7)",
        typeGro: "Matbutikk", typeRes: "Restaurant", typeOth: "Annet",
        services: [
          { badge: "Kommune", title: "Barnehage, skole & SFO (Harstad kommune)", desc: "Søk barnehageplass, SFO-plass, skoleruta og søskenmoderasjon digitalt via Harstad kommune.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "Helse", title: "Helsenorge – Fastlege & resepter", desc: "Bytt eller finn fastlege, bestill legetime, se prøvesvar og vaksiner med BankID. Ved akutt behov utenom åpningstid: ring Legevakt 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "Familie & arbeid", title: "NAV Harstad", desc: "Barnetrygd, kontantstøtte, foreldrepenger, jobbsøking og økonomisk veiledning.", url: "https://www.nav.no/" },
          { badge: "Skatt & ID", title: "Skatteetaten", desc: "Skattekort, skattemelding, flyttemelding (Folkeregisteret) og fødselsnummer.", url: "https://www.skatteetaten.no/" },
          { badge: "Språk", title: "Harstad Voksenopplæring (Norskkurs)", desc: "Norskopplæring, samfunnskunnskap, forberedelse til Norskprøven og introduksjonsprogram.", url: "https://www.harstad.kommune.no/" },
          { badge: "Gratis", title: "Harstad Bibliotek", desc: "Gratis utlån av bøker på flere språk, stille lesesaler for elever, PC og hjelp med lekser.", url: "https://www.harstadbibliotek.no/" }
        ],
        kids: [
          { badge: "100% Gratis", gold: false, green: true, title: "BUA Harstad – Gratis lån av sportsutstyr", desc: "Lån ski, skøyter, akebrett, sykler, telt og friluftsutstyr helt gratis i én uke for barn, ungdom og voksne.", url: "https://www.bua.no/bua-harstad" },
          { badge: "Støtte", gold: true, green: false, title: "Fritidskortet / Aktivitetskortet i Harstad", desc: "Økonomisk støtte og gratis aktiviteter for barn og unge slik at alle kan delta i idrett, musikk, svømming (Grottebadet) og kultur.", url: "https://www.harstad.kommune.no/" },
          { badge: "Senteret", gold: true, green: false, title: "Koranskolen & ungdomsaktiviteter (NKS)", desc: "Helgeskole i Koran, arabisk og verdier samt trygge fellesskapsaktiviteter i Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "Buss & båt", title: "Svipper – Kollektivtransport i Harstad & Troms", desc: "Rutetabeller, reiseplanlegger og billettkjøp for buss og hurtigbåt i Harstad og Troms.", url: "https://svipper.no/" },
          { badge: "Vær", title: "Yr.no – Værvarsel & føreforhold (Harstad)", desc: "Følg temperatur, snøfall, vind og glatt føre før skolevei og bilturer.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "Vintertips", title: "Trygg vinter i Nord-Norge", desc: "• Bruk alltid refleks i mørketiden (nov–feb).\n• Kle barn etter trelagsprinsippet (ull innerst, fleece/ull i midten, vindtett ytterst).\n• Bruk brodder på skoene når det er isete i Harstad.", url: "" }
        ]
      },
      en: {
        intro: "Practical guide for families and newcomers in Harstad – public services, free kids' sports gear, Muslim-friendly family parks & beaches, halal food directory, and winter safety.",
        tServ: "🏛️ Public Services", tKids: "🎿 Kids & Free Gear (BUA)", tLeisure: "🏖️ Family Parks & Beaches", tHalal: "🥩 Halal & Groceries", tTrans: "🚌 Transport & Winter",
        openBtn: "Open Website ↗", mapBtn: "📍 Google Maps ↗", quranBtn: "📖 Open Quran School",
        halalTip: "💡 Tip: Know another halal shop or restaurant in Harstad? Send it via the Contact form so the board can add it here.",
        lsIntro: "🌿 Muslim-family leisure guide in Harstad: peaceful, alcohol-free parks, playgrounds, beaches, and indoor activities. Tip: Pack a travel prayer mat — live Harstad prayer times and Qibla (146° SE) are right on our homepage!",
        lsAll: "All Places", lsPark: "🌳 Parks & Nature", lsBeach: "🏖️ Beaches & Fjords", lsKids: "🎠 Kids & Indoor Play",
        emHead: "🚨 Emergency Numbers in Norway", emFire: "Fire", emPol: "Police", emAmb: "Ambulance", emLeg: "Out-of-hours Doctor",
        typeGro: "Grocery", typeRes: "Restaurant", typeOth: "Other",
        services: [
          { badge: "Municipality", title: "Kindergarten, School & SFO (Harstad kommune)", desc: "Apply for kindergarten (Barnehage), after-school care (SFO), school routes, and reduced fees.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "Health", title: "Helsenorge – GP (Fastlege) & Medical Care", desc: "Choose or change your GP, book appointments, and view prescriptions with BankID. Urgent medical care: call 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "Family & Work", title: "NAV Harstad", desc: "Child benefit (Barnetrygd), parental leave, job-seeking support, and family financial guidance.", url: "https://www.nav.no/" },
          { badge: "Tax & ID", title: "Skatteetaten (Norwegian Tax Administration)", desc: "Tax deduction card, tax return, change of address (National Registry), and ID numbers.", url: "https://www.skatteetaten.no/" },
          { badge: "Language", title: "Harstad Adult Education (Voksenopplæring)", desc: "Norwegian language courses, social studies, Norskprøven exam prep, and introduction program.", url: "https://www.harstad.kommune.no/" },
          { badge: "Free", title: "Harstad Public Library", desc: "Free multilingual books, quiet study spaces for students, computers, and homework help.", url: "https://www.harstadbibliotek.no/" }
        ],
        kids: [
          { badge: "100% Free", gold: false, green: true, title: "BUA Harstad – Free Sports & Outdoor Gear", desc: "Borrow skis, skates, sleds, bicycles, tents, and outdoor equipment completely free for up to a week.", url: "https://www.bua.no/bua-harstad" },
          { badge: "Support", gold: true, green: false, title: "Fritidskortet / Aktivitetskortet Harstad", desc: "Municipal support cards helping children and youth join sports clubs, swimming (Grottebadet), and cultural activities.", url: "https://www.harstad.kommune.no/" },
          { badge: "Center", gold: true, green: false, title: "Quran School & Youth Activities (NKS)", desc: "Weekend Quran, Arabic, and values classes plus safe family activities at Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "Bus & Ferry", title: "Svipper – Public Transport in Harstad & Troms", desc: "Bus & express boat schedules, route planner, and mobile tickets across Harstad and Troms.", url: "https://svipper.no/" },
          { badge: "Weather", title: "Yr.no – Harstad Weather & Road Conditions", desc: "Check temperature, snowfall, wind, and icy conditions before school or travel.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "Winter Tips", title: "Staying Safe in Northern Norway Winter", desc: "• Always wear a light reflector (Refleks) during dark months (Nov–Feb).\n• Dress kids in 3 layers (wool base layer, fleece/wool middle, wind/waterproof outer).\n• Use shoe ice-grips (Brodder) on icy Harstad sidewalks.", url: "" }
        ]
      },
      ar: {
        intro: "مرجع عملي شامل لأسر الجالية والقادمين الجدد في هارستاد — الخدمات الحكومية الأساسية، استعارة أدوات الأطفال مجاناً، دليل الترفيه والحدائق والشواطئ للأسرة المسلمة، دليل الحلال، والمواصلات والشتاء.",
        tServ: "🏛️ الخدمات الأساسية", tKids: "🎿 الأطفال و BUA المجانية", tLeisure: "🏖️ ترفيه الأسرة والحدائق والشواطئ", tHalal: "🥩 المحلات الحلال", tTrans: "🚌 المواصلات والشتاء",
        openBtn: "فتح الموقع الرسمي ↗", mapBtn: "📍 الموقع على الخريطة ↗", quranBtn: "📖 فتح مدرسة القرآن",
        halalTip: "💡 ملاحظة: يمكن لأي عضو اقتراح محل أو مطعم حلال جديد في هارستاد عبر نافذة التواصل ليضيفه المجلس فوراً من لوحة التحكم.",
        lsIntro: "🌿 دليل ترفيه واستجمام مختار بعناية للأسرة المسلمة في هارستاد: متنزهات هادئة، ملاعب أطفال، شواطئ عائلية، وأنشطة مغلقة آمنة وخالية من الأجواء غير المناسبة. نصيحة: اصطحب سجادة صلاة جيب، ومواقيت الصلاة واتجاه القبلة (146° جنوب شرق) متوفرة دائماً على الموقع!",
        lsAll: "جميع الأماكن", lsPark: "🌳 حدائق ومتنزهات", lsBeach: "🏖️ شواطئ ومضائق", lsKids: "🎠 ألعاب أطفال ومغلقة",
        emHead: "🚨 أرقام الطوارئ الأساسية في النرويج", emFire: "الإطفاء", emPol: "الشرطة", emAmb: "الإسعاف", emLeg: "الطوارئ الطبية 24/7",
        typeGro: "بقالة / سوبرماركت", typeRes: "مطعم / مقهى", typeOth: "أخرى",
        services: [
          { badge: "البلدية", title: "الروضة والمدرسة و SFO (بلدية هارستاد)", desc: "التسجيل الإلكتروني في الروضة (Barnehage) والنشاط ما بعد المدرسة (SFO) وتقديم طلب تخفيض الرسوم للأسر.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "الصحة", title: "منصة Helsenorge — الطبيب العام والوصفات", desc: "اختيار أو تغيير الطبيب العام (Fastlege)، حجز المواعيد، والاطلاع على التحاليل عبر BankID. للحالات العاجلة خارج الدوام: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "الأسرة والعمل", title: "مكتب العمل والرفاه (NAV Harstad)", desc: "التقديم على إعانة الأطفال (Barnetrygd)، إجازة الأمومة والأبوة، ودعم البحث عن عمل والاندماج.", url: "https://www.nav.no/" },
          { badge: "الضرائب والسجل", title: "دائرة الضرائب (Skatteetaten)", desc: "إصدار البطاقة الضريبية (Skattekort)، الإقرار الضريبي، وتحديث عنوان السكن الرسمي في السجل المدني.", url: "https://www.skatteetaten.no/" },
          { badge: "اللغة", title: "تعليم الكبار في هارستاد (Voksenopplæring)", desc: "دورات اللغة النرويجية، المواد الاجتماعية، التحضير لامتحان Norskprøven، وبرنامج التعريف للقادمين الجدد.", url: "https://www.harstad.kommune.no/" },
          { badge: "مجاني", title: "مكتبة هارستاد العامة (Harstad Bibliotek)", desc: "استعارة كتب مجانية بعدة لغات، قاعات دراسة هادئة للطلاب، أجهزة حاسوب، وأنشطة عائلية مجانية.", url: "https://www.harstadbibliotek.no/" }
        ],
        kids: [
          { badge: "مجاني 100%", gold: false, green: true, title: "BUA Harstad — استعارة مجانية لأدوات الرياضة والشتاء", desc: "يمكن لكل أسرة في هارستاد استعارة زلاجات الثلج، الزلاجات الجليدية، الدراجات، الخيام، وأدوات الرحلات مجاناً لمدة أسبوع كامل.", url: "https://www.bua.no/bua-harstad" },
          { badge: "دعم للأطفال", gold: true, green: false, title: "بطاقة الأنشطة (Aktivitetskortet / Fritidskortet)", desc: "دعم مالي وبطاقات مخفّضة أو مجانية من بلدية هارستاد لتسهيل مشاركة الأطفال في الأندية الرياضية والمسبح (Grottebadet).", url: "https://www.harstad.kommune.no/" },
          { badge: "المركز", gold: true, green: false, title: "مدرسة القرآن الكريم وأنشطة الشباب (المركز)", desc: "دروس نهاية الأسبوع في القرآن واللغة العربية والقيم مع أنشطة ترفيهية وتربوية آمنة في Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "الحافلات", title: "Svipper — مواصلات هارستاد ومقاطعة ترومس", desc: "مواعيد الحافلات والعبارات السريعة وتخطيط الرحلات وشراء التذاكر مباشرة عبر التطبيق والموقع.", url: "https://svipper.no/" },
          { badge: "الطقس", title: "Yr.no — طقس وحالة الطرق في هارستاد", desc: "متابعة درجات الحرارة والثلوج والرياح يومياً قبل التوجه للمدارس أو السفر بالسيارة.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "إرشادات الشتاء", title: "نصائح السلامة في شتاء شمال النرويج", desc: "• احرص دائماً على وضع العاكس الضوئي (Refleks) على معطفك وحقائب الأطفال خلال أشهر الظلام.\n• ألبس الأطفال قاعدة الطبقات الثلاث: صوف (Ull) ملاصق للجسم، ثم طبقة دافئة، ثم طبقة خارجية مقاومة للرياح والمطر.\n• استخدم مانعات الانزلاق للأحذية (Brodder) في الأيام الجليدية.", url: "" }
        ]
      },
      ur: {
        intro: "ہارسٹاڈ کے خاندانوں اور نئے آنے والوں کے لیے عملی رہنمائی – سرکاری خدمات، مفت BUA سامان، مسلم خاندانوں کے لیے پارکس و ساحل، حلال دکانیں اور موسمِ سرما کی حفاظت۔",
        tServ: "🏛️ سرکاری خدمات", tKids: "🎿 بچے اور مفت BUA", tLeisure: "🏖️ خاندانی تفریح، پارکس اور ساحل", tHalal: "🥩 حلال دکانیں", tTrans: "🚌 ٹرانسپورٹ اور سردی",
        openBtn: "ویب سائٹ کھولیں ↗", mapBtn: "📍 گوگل میپس ↗", quranBtn: "📖 قرآن اسکول کھولیں",
        halalTip: "💡 مشورہ: اگر آپ ہارسٹاڈ میں کسی اور حلال دکان کو جانتے ہیں تو رابطہ فارم کے ذریعے اطلاع دیں۔",
        lsIntro: "🌿 ہارسٹاڈ میں مسلم خاندانوں کے لیے پرسکون اور محفوظ تفریحی مقامات: پارکس، بچوں کے پلے گراؤنڈز، ساحل اور انڈور سرگرمیاں۔",
        lsAll: "تمام مقامات", lsPark: "🌳 پارکس اور فطرت", lsBeach: "🏖️ ساحل", lsKids: "🎠 بچوں کے کھیل",
        emHead: "🚨 ناروے کے ہنگامی نمبر", emFire: "فائر بریگیڈ", emPol: "پولیس", emAmb: "ایمبولینس", emLeg: "طبی ایمرجنسی",
        typeGro: "گروسری", typeRes: "ریستوران", typeOth: "دیگر",
        services: [
          { badge: "بلدیہ", title: "Barnehage، اسکول اور SFO (ہارسٹاڈ)", desc: "کنڈرگارٹن، اسکول اور SFO میں آن لائن رجسٹریشن اور فیس میں رعایت۔", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "صحت", title: "Helsenorge – فیملی ڈاکٹر اور طبی سہولت", desc: "BankID کے ذریعے ڈاکٹر کا انتخاب اور اپائنٹمنٹ۔ فوری طبی مدد: 116 117۔", url: "https://www.helsenorge.no/" },
          { badge: "خاندان", title: "NAV Harstad", desc: "چائلڈ بینیفٹ (Barnetrygd)، ملازمت اور خاندانی امداد۔", url: "https://www.nav.no/" },
          { badge: "ٹیکس", title: "Skatteetaten", desc: "ٹیکس کارڈ، پتہ کی تبدیلی اور شناختی ریکارڈ۔", url: "https://www.skatteetaten.no/" }
        ],
        kids: [
          { badge: "مفت", gold: false, green: true, title: "BUA Harstad – مفت کھیلوں اور سردیوں کا سامان", desc: "سکی، سائیکل اور آؤٹ ڈور سامان ایک ہفتے کے لیے بالکل مفت مستعار لیں۔", url: "https://www.bua.no/bua-harstad" },
          { badge: "تعاون", gold: true, green: false, title: "Aktivitetskortet / Fritidskortet", desc: "بچوں کی کھیلوں اور ثقافتی سرگرمیوں کے لیے بلدیاتی تعاون۔", url: "https://www.harstad.kommune.no/" },
          { badge: "مرکز", gold: true, green: false, title: "قرآن اسکول اور نوجوانوں کی سرگرمیاں", desc: "ہفتہ وار قرآن، عربی اور تربیتی کلاسز Strandgata 19 میں۔", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "بس", title: "Svipper – ہارسٹاڈ بس اور فیری", desc: "بسوں کے اوقات اور ٹکٹ کے لیے سرکاری ایپ اور ویب سائٹ۔", url: "https://svipper.no/" },
          { badge: "موسم", title: "Yr.no – ہارسٹاڈ موسم", desc: "روزانہ درجہ حرارت اور برفباری کی تازہ صورتحال۔", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "سردی", title: "شمالی ناروے میں سردی کی احتیاطی تدابیر", desc: "• اندھیرے میں ہمیشہ Refleks پہنیں۔\n• بچوں کو اونی لباس (Ull) اور برف پر پھسلن سے بچاؤ (Brodder) استعمال کرائیں۔", url: "" }
        ]
      },
      fa: {
        intro: "راهنمای عملی برای خانواده‌ها و تازه‌واردان در هارستاد – خدمات دولتی، وسایل رایگان BUA، پارک‌ها و سواحل خانوادگی، فروشگاه‌های حلال و ایمنی زمستان.",
        tServ: "🏛️ خدمات دولتی", tKids: "🎿 کودکان و امانت رایگان (BUA)", tLeisure: "🏖️ تفریح خانواده، پارک و ساحل", tHalal: "🥩 حلال و فروشگاه‌ها", tTrans: "🚌 ترانسپورت و زمستان",
        openBtn: "باز کردن وب‌سایت ↗", mapBtn: "📍 گوگل مپس ↗", quranBtn: "📖 رفتن به مکتب قرآن",
        halalTip: "💡 نکته: اگر فروشگاه یا رستورانت حلال دیگری در هارستاد می‌شناسید از طریق فرم تماس اطلاع دهید.",
        lsIntro: "🌿 راهنمای تفریح خانوادگی در هارستاد برای خانواده‌های مسلمان: پارک‌ها، میدان‌های بازی، سواحل آرام و مکان‌های سرپوشیده.",
        lsAll: "همه مکان‌ها", lsPark: "🌳 پارک و طبیعت", lsBeach: "🏖️ ساحل و دریا", lsKids: "🎠 بازی کودکان و سرپوشیده",
        emHead: "🚨 شماره‌های اضطراری در ناروی", emFire: "اطفائیه", emPol: "پولیس", emAmb: "آمبولانس", emLeg: "داکتر عاجل (24/7)",
        typeGro: "فروشگاه", typeRes: "رستورانت", typeOth: "سایر",
        services: [
          { badge: "شاروالی", title: "کودکستان، مکتب و SFO (شاروالی هارستاد)", desc: "درخواست آنلاین کودکستان، مکتب، SFO و تخفیف خواهر و برادر.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "صحت", title: "Helsenorge – داکتر فامیلی و نسخه‌ها", desc: "انتخاب داکتر فامیلی و گرفتن نوبت با BankID. موارد عاجل: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "خانواده", title: "NAV Harstad", desc: "کمک‌هزینه کودک (Barnetrygd)، جستجوی کار و مشاوره مالی.", url: "https://www.nav.no/" },
          { badge: "مالیات", title: "Skatteetaten", desc: "کارت مالیاتی، اظهارنامه و تغییر آدرس رسمی.", url: "https://www.skatteetaten.no/" }
        ],
        kids: [
          { badge: "۱۰۰٪ رایگان", gold: false, green: true, title: "BUA Harstad – امانت رایگان وسایل ورزشی", desc: "اسکی، بایسکل، اسکیت و وسایل تفریحی را برای یک هفته رایگان امانت بگیرید.", url: "https://www.bua.no/bua-harstad" },
          { badge: "حمایت", gold: true, green: false, title: "Aktivitetskortet / Fritidskortet", desc: "حمایت مالی شاروالی برای شرکت کودکان در ورزش، شنا (Grottebadet) و فرهنگ.", url: "https://www.harstad.kommune.no/" },
          { badge: "مرکز", gold: true, green: false, title: "مکتب قرآن و فعالیت‌های جوانان (NKS)", desc: "صنف‌های آخر هفته قرآن و ارزش‌های اسلامی در Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "بس و کشتی", title: "Svipper – ترانسپورت عامه هارستاد و ترومس", desc: "جدول اوقات و خرید تکت بس و کشتی تندرو.", url: "https://svipper.no/" },
          { badge: "آب‌وهوا", title: "Yr.no – پیش‌بینی آب‌وهوای هارستاد", desc: "بررسی دما، برف، باد و یخبندان پیش از سفر.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "زمستان", title: "نکات ایمنی زمستان در شمال ناروی", desc: "• در فصل تاریکی همیشه شب‌رنگ (Refleks) ببندید.\n• لباس سه‌لایه پشمی (Ull) برای کودکان و یخ‌شکن کفش (Brodder) در روزهای یخبندان استفاده کنید.", url: "" }
        ]
      },
      ps: {
        intro: "په هارسټاد کې د کورنیو او نویو راغلو کسانو لپاره عملي لارښود – دولتي خدمات، د ماشومانو لپاره وړیا BUA وسایل، کورني پارکونه او ساحلونه، حلال پلورنځي او د ژمي خوندیتوب.",
        tServ: "🏛️ دولتي خدمات", tKids: "🎿 ماشومان او وړیا BUA", tLeisure: "🏖️ کورنۍ تفریح، پارکونه او ساحل", tHalal: "🥩 حلال پلورنځي", tTrans: "🚌 ترانسپورت او ژمی",
        openBtn: "ویب‌سایټ پرانیزئ ↗", mapBtn: "📍 ګوګل نقشه ↗", quranBtn: "📖 د قرآن مدرسې ته ورشئ",
        halalTip: "💡 یادونه: که په هارسټاد کې بل حلال پلورنځی یا رستورانت پېژنئ د اړیکې فورم له لارې موږ ته خبر راکړئ.",
        lsIntro: "🌿 په هارسټاد کې د مسلمانو کورنیو لپاره ارام او خوندي تفریحي ځایونه: پارکونه، د ماشومانو لوبغالي، ساحلونه او د ننه لوبې.",
        lsAll: "ټول ځایونه", lsPark: "🌳 پارکونه او طبیعت", lsBeach: "🏖️ ساحل او سمندر", lsKids: "🎠 د ماشومانو لوبې",
        emHead: "🚨 په ناروې کې بېړنۍ شمېرې", emFire: "اور وژنه", emPol: "پولیس", emAmb: "امبولانس", emLeg: "بېړنی ډاکټر (24/7)",
        typeGro: "پلورنځی", typeRes: "رستورانت", typeOth: "نور",
        services: [
          { badge: "ښاروالي", title: "وړکتون، ښوونځی او SFO (د هارسټاد ښاروالي)", desc: "د وړکتون، ښوونځي او SFO لپاره آنلاین نوم‌لیکنه.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "روغتیا", title: "Helsenorge – کورنی ډاکټر او نسخې", desc: "د BankID له لارې د ډاکټر ټاکل او وخت اخیستل. بېړنۍ مرسته: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "کورنۍ", title: "NAV Harstad", desc: "د ماشومانو مرسته (Barnetrygd)، کار موندنه او مالي لارښوونه.", url: "https://www.nav.no/" },
          { badge: "مالیه", title: "Skatteetaten", desc: "مالیاتي کارت، د پتې بدلون او رسمي ثبت.", url: "https://www.skatteetaten.no/" }
        ],
        kids: [
          { badge: "۱۰۰٪ وړیا", gold: false, green: true, title: "BUA Harstad – وړیا ورزشي وسایل", desc: "سکي، بایسکل او د ژمي وسایل د یوې اونۍ لپاره په بشپړه توګه وړیا په امانت واخلئ.", url: "https://www.bua.no/bua-harstad" },
          { badge: "ملاتړ", gold: true, green: false, title: "Aktivitetskortet / Fritidskortet", desc: "په ورزش او لامبو (Grottebadet) کې د ماشومانو د ګډون مالي ملاتړ.", url: "https://www.harstad.kommune.no/" },
          { badge: "مرکز", gold: true, green: false, title: "د قرآن مدرسه او د ځوانانو فعالیتونه (NKS)", desc: "په Strandgata 19 کې د اونۍ پای قرآن او اسلامي زده‌کړې.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "بس او کښتۍ", title: "Svipper – د هارسټاد او ترومس بسونه", desc: "د بسونو مهالوېش او ټکټ اخیستل.", url: "https://svipper.no/" },
          { badge: "هوا", title: "Yr.no – د هارسټاد هوا پېژندنه", desc: "د تودوخې، واورې او یخ حالت ورځنۍ کتنه.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "ژمی", title: "په شمالي ناروې کې د ژمي خوندیتوب", desc: "• په تیاره موسم کې تل Refleks وکاروئ.\n• ماشومانو ته وړینې جامې (Ull) او پر یخ د بوټانو یخ‌ماتوونکي (Brodder) واغوندئ.", url: "" }
        ]
      },
      so: {
        intro: "Hage wax ku ool ah oo loogu talagalay qoysaska Harstad – adeegyada dowladda, BUA, beeraha & xeebaha qoysaska Muslimiinta, xalaasha iyo gaadiidka.",
        tServ: "🏛️ Adeegyada Guud", tKids: "🎿 Carruurta & BUA", tLeisure: "🏖️ Madadaalada Qoyska, Beeraha & Xeebaha", tHalal: "🥩 Goobaha Xalaasha", tTrans: "🚌 Gaadiidka & Jiilaalka",
        openBtn: "Fur bogga ↗", mapBtn: "📍 Google Maps ↗", quranBtn: "📖 Fur Dugsiga Quraanka",
        halalTip: "💡 Talo: Noo soo sheeg dukaamada cusub ee xalaasha adigoo adeegsanaya foomka xiriirka.",
        lsIntro: "🌿 Goobo ammaan ah oo deggen oo ku habboon qoysaska Muslimiinta ee Harstad: beero, meelo carruurtu ku ciyaarto, xeebaha iyo hawlaha gudaha.",
        lsAll: "Dhammaan", lsPark: "🌳 Beero & Dabeecad", lsBeach: "🏖️ Xeebaha", lsKids: "🎠 Carruurta & Gudaha",
        emHead: "🚨 Lambarrada Degdegga ah (Norway)", emFire: "Dab-damis", emPol: "Boolis", emAmb: "Ambalaas", emLeg: "Dhakhtarka Degdegga",
        typeGro: "Dukaan", typeRes: "Maqaayad", typeOth: "Kale",
        services: [
          { badge: "Degmada", title: "Barnehage, Dugsi & SFO (Harstad kommune)", desc: "Codso xanaanada carruurta (Barnehage) iyo SFO.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "Caafimaad", title: "Helsenorge – Fastlege & Legevakt", desc: "Dooro dhakhtarka qoyska adigoo adeegsanaya BankID. Xaalad degdeg ah: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "Qoys", title: "NAV Harstad", desc: "Lacagta carruurta (Barnetrygd) iyo taageerada shaqada.", url: "https://www.nav.no/" },
          { badge: "Canshuur", title: "Skatteetaten", desc: "Kaarka canshuurta iyo beddelka cinwaanka.", url: "https://www.skatteetaten.no/" }
        ],
        kids: [
          { badge: "Bilaash", gold: false, green: true, title: "BUA Harstad – Amaah Bilaash ah", desc: "Si bilaash ah uga amaaho qalabka barafka, baaskiilada iyo ciyaaraha.", url: "https://www.bua.no/bua-harstad" },
          { badge: "Taageero", gold: true, green: false, title: "Aktivitetskortet Harstad", desc: "Taageero dhaqaale oo loogu talagalay hawlaha carruurta.", url: "https://www.harstad.kommune.no/" },
          { badge: "Xarunta", gold: true, green: false, title: "Dugsiga Quraanka (NKS)", desc: "Waxbarashada Quraanka iyo hawlaha dhallinyarada ee Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "Bas", title: "Svipper – Gaadiidka Harstad & Troms", desc: "Jadwalka basaska iyo tigidhada.", url: "https://svipper.no/" },
          { badge: "Cimilo", title: "Yr.no – Cimilada Harstad", desc: "La soco heerkulka iyo barafka maalinlaha ah.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "Jiilaal", title: "Badbaadada Jiilaalka Waqooyiga Norway", desc: "• Had iyo jeer xiro iftiimiyaha (Refleks) xilliga mugdiga.\n• Isticmaal dharka dhogorta (Ull) iyo biraha barafka (Brodder).", url: "" }
        ]
      },
      tr: {
        intro: "Harstad'daki aileler ve yeni gelenler için pratik rehber – kamu hizmetleri, ücretsiz BUA ekipmanı, Müslüman ailelere uygun park & plajlar, helal marketler ve kış güvenliği.",
        tServ: "🏛️ Kamu Hizmetleri", tKids: "🎿 Çocuklar & Ücretsiz BUA", tLeisure: "🏖️ Aile Parkları, Oyun Alanları & Plajlar", tHalal: "🥩 Helal & Marketler", tTrans: "🚌 Ulaşım & Kış",
        openBtn: "Web Sitesini Aç ↗", mapBtn: "📍 Google Maps ↗", quranBtn: "📖 Kur'an Okulunu Aç",
        halalTip: "💡 İpucu: Harstad'da bildiğiniz başka bir helal market veya restoranı İletişim formundan bildirebilirsiniz.",
        lsIntro: "🌿 Harstad'daki Müslüman aileler için huzurlu, alkolsüz ve aile dostu parklar, çocuk oyun alanları, sakin plajlar ve kapalı mekânlar rehberi.",
        lsAll: "Tüm Yerler", lsPark: "🌳 Park & Doğa", lsBeach: "🏖️ Plaj & Fiyort", lsKids: "🎠 Çocuk & Kapalı Alan",
        emHead: "🚨 Norveç Acil Numaraları", emFire: "İtfaiye", emPol: "Polis", emAmb: "Ambulans", emLeg: "Nöbetçi Doktor",
        typeGro: "Market", typeRes: "Restoran", typeOth: "Diğer",
        services: [
          { badge: "Belediye", title: "Anaokulu, Okul & SFO (Harstad kommune)", desc: "Barnehage ve SFO başvuruları ile aile ücret indirimleri.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "Sağlık", title: "Helsenorge – Aile Hekimi (Fastlege)", desc: "BankID ile doktor seçimi ve randevu. Mesai dışı acil tıbbi destek: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "Aile & İş", title: "NAV Harstad", desc: "Çocuk yardımı (Barnetrygd), ebeveyn izni ve iş danışmanlığı.", url: "https://www.nav.no/" },
          { badge: "Vergi", title: "Skatteetaten", desc: "Vergi kartı (Skattekort) ve adres değişikliği bildirimi.", url: "https://www.skatteetaten.no/" },
          { badge: "Dil", title: "Harstad Yetişkin Eğitimi (Voksenopplæring)", desc: "Norveççe dil kursları ve Norskprøven hazırlığı.", url: "https://www.harstad.kommune.no/" },
          { badge: "Ücretsiz", title: "Harstad Halk Kütüphanesi", desc: "Ücretsiz kitap ödünç alma, çalışma odaları ve ödev desteği.", url: "https://www.harstadbibliotek.no/" }
        ],
        kids: [
          { badge: "%100 Ücretsiz", gold: false, green: true, title: "BUA Harstad – Ücretsiz Spor Ekipmanı", desc: "Kayak, paten, bisiklet ve kamp malzemelerini bir haftaya kadar ücretsiz ödünç alın.", url: "https://www.bua.no/bua-harstad" },
          { badge: "Destek", gold: true, green: false, title: "Fritidskortet / Aktivitetskortet Harstad", desc: "Çocukların spor kulüpleri ve Grottebadet etkinliklerine katılımı için belediye desteği.", url: "https://www.harstad.kommune.no/" },
          { badge: "Merkez", gold: true, green: false, title: "Kur'an Okulu & Gençlik Faaliyetleri", desc: "Strandgata 19'da hafta sonu Kur'an, değerler eğitimi ve güvenli etkinlikler.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "Otobüs", title: "Svipper – Harstad & Troms Toplu Taşıma", desc: "Otobüs ve feribot saatleri, güzergâh planlama ve biletler.", url: "https://svipper.no/" },
          { badge: "Hava", title: "Yr.no – Harstad Hava Durumu", desc: "Sıcaklık, kar yağışı ve buzlanma durumunu günlük takip edin.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "Kış İpuçları", title: "Kuzey Norveç Kış Güvenliği", desc: "• Karanlık aylarda mutlaka reflektör (Refleks) takın.\n• Çocuklara iç katman olarak yün (Ull) giydirin.\n• Buzlu günlerde ayakkabı kaymazı (Brodder) kullanın.", url: "" }
        ]
      },
      ku: {
        intro: "Rêbera pratîk ji bo malbat û nûhatiyên li Harstad – xizmetên giştî, BUA, park û peravên guncav ji bo malbatên misilman, firoşgehên helal û zivistan.",
        tServ: "🏛️ Xizmetên Giştî", tKids: "🎿 Zarok & BUA Belaş", tLeisure: "🏖️ Şahiyên Malbatê, Park û Perav", tHalal: "🥩 Helal & Market", tTrans: "🚌 Veguhastin & Zivistan",
        openBtn: "Malperê Veke ↗", mapBtn: "📍 Google Maps ↗", quranBtn: "📖 Dibistana Quranê",
        halalTip: "💡 Têbînî: Hûn dikarin firoşgeheke nû ya helal bi rêya forma têkiliyê pêşniyar bikin.",
        lsIntro: "🌿 Rêbera park, qadên lîstika zarokan û peravên aram û guncav ji bo malbatên misilman li Harstadê.",
        lsAll: "Hemû Cih", lsPark: "🌳 Park & Xweza", lsBeach: "🏖️ Perav", lsKids: "🎠 Zarok & Hundir",
        emHead: "🚨 Hejmarên Bilez li Norwêcê", emFire: "Agir", emPol: "Polîs", emAmb: "Ambûlans", emLeg: "Bijîşkê Bilez",
        typeGro: "Market", typeRes: "Xwaringeh", typeOth: "Din",
        services: [
          { badge: "Şaredarî", title: "Barnehage, Dibistan & SFO (Harstad)", desc: "Tomarkirina zarokan ji bo baxçeyê zarokan û SFO.", url: "https://www.harstad.kommune.no/barnehage-og-skole.495679.no.html" },
          { badge: "Tenduristî", title: "Helsenorge – Bijîşkê Malbatê", desc: "Hilbijartina bijîşk û randevû bi BankID. Bijîşkê bilez: 116 117.", url: "https://www.helsenorge.no/" },
          { badge: "Malbat", title: "NAV Harstad", desc: "Alîkariya zarokan (Barnetrygd) û kar.", url: "https://www.nav.no/" },
          { badge: "Bac", title: "Skatteetaten", desc: "Karta bacê û guherandina navnîşanê.", url: "https://www.skatteetaten.no/" }
        ],
        kids: [
          { badge: "Belaş", gold: false, green: true, title: "BUA Harstad – Amûrên Werzişê yên Belaş", desc: "Skî, bîsîklet û kelûpelên derve heta hefteyekê belaş bistînin.", url: "https://www.bua.no/bua-harstad" },
          { badge: "Piştgirî", gold: true, green: false, title: "Aktivitetskortet Harstad", desc: "Piştgiriya şaredariyê ji bo çalakiyên zarokan.", url: "https://www.harstad.kommune.no/" },
          { badge: "Navend", gold: true, green: false, title: "Dibistana Quranê (NKS)", desc: "Dersên dawiya hefteyê li Strandgata 19.", modal: "modal-quran-school" }
        ],
        transport: [
          { badge: "Otobûs", title: "Svipper – Veguhastina Harstad & Troms", desc: "Demjimêrên otobûsan û bilêtan.", url: "https://svipper.no/" },
          { badge: "Hewa", title: "Yr.no – Hewaya Harstad", desc: "Germahî û berfê rojane bişopînin.", url: "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" },
          { badge: "Zivistan", title: "Ewlehiya Zivistana Bakurê Norwêcê", desc: "• Di tarîtiyê de her tim Refleks bi kar bînin.\n• Cilên hirî (Ull) û Brodder ji bo cemedê bi kar bînin.", url: "" }
        ]
      }
    };

  const HG_PLUS_I18N = {"nb": {"tNewcomer": "🧳 Ny i Harstad (30 dager)", "tRights": "⚖️ Rettigheter (Skole & Jobb)", "tArctic": "❄️ Arktisk vinter & sol", "emQuickHead": "📞 Hurtignumre i Harstad (trykk for å ringe)", "emKommune": "Harstad kommune", "emJanazah": "Janazah-komité (NKS)", "ncTitle": "🧳 Sjekkliste for nyinnflyttede i Harstad (første 30 dager)", "ncSub": "Huk av det du har fullført – fremdriften lagres lokalt på enheten din.", "ncSteps": [{"id": "skatt", "t": "1. Folkeregister, adresse & D-/fødselsnummer (Skatteetaten)", "d": "Meld flytting og bestill time for ID-kontroll hos Skatteetaten i Harstad for å få skattekort og registrert adresse.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. Velg fastlege & logg inn på Helsenorge", "d": "Velg fastlege for hele familien og sjekk resepter, vaksiner og timer via Helsenorge.no.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. Norsk bankkonto & BankID", "d": "Åpne konto i lokal bank (f.eks. SpareBank 1 Nord-Norge / DNB) og bestill BankID for offentlige tjenester.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. Barnehage, SFO & skole (Harstad kommune)", "d": "Søk barnehageplass eller skoleinnmelding, og informer tidlig om behov for halal-mat og morsmålsopplæring.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV, barnetrygd & introduksjonsprogram", "d": "Søk om barnetrygd og få oversikt over rettigheter, norskkurs og arbeidsveiledning via NAV.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ Muslimers rettigheter i norsk skole, barnehage og arbeidsliv", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 2 helligdager med rett til fri (Eid al-Fitr & Eid al-Adha)", "d": "Etter norsk lov (§ 18) har arbeidstakere som ikke tilhører Den norske kirke rett til fri fra arbeid inntil 2 dager hvert kalenderår ved religiøse høytider. Gi beskjed til arbeidsgiver minst 14 dager i forveien."}, {"badge": "Opplæringsloven", "t": "🏫 Fri fra skole på Eid & tilrettelegging for halal-mat", "d": "Foreldre kan søke om permisjon for barna på Eid. Barnehager og SFO i Harstad legger som hovedregel til rette for halal- eller vegetar-/fiskealternativ når foreldre gir tydelig skriftlig beskjed."}, {"badge": "Dialog & respekt", "t": "🌙 Faste i Ramadan, bønn & kroppsøving", "d": "En vennlig og tidlig dialog med kontaktlærer eller leder gjør det enkelt å finne gode ordninger under Ramadan eller korte bønnepauser."}], "rtLettersHead": "📄 Klare maler på norsk – kopier og send direkte", "rtCopyBtn": "📋 Kopier malen (Norsk)", "rtL1Title": "Mal 1: Søknad til arbeidsgiver om fri på Eid (Trossamfunnsloven § 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "Mal 2: Melding til barnehage / skole om halal-mat og Eid-fri", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ Praktisk guide til vinter og midnattssol i Harstad (68,8° N)", "arcCards": [{"badge": "16. okt – 1. mai", "t": "🚗 Vinterdekk & kjøring i Troms", "d": "I Troms er piggdekk tillatt fra 16. oktober til og med 1. mai (minst 3 mm mønsterdybde). Bruk alltid refleks i mørketiden og hold god avstand på glatt føre."}, {"badge": "Helse i mørketiden", "t": "☀️ D-vitamin, tran & trivsel i polarnatten", "d": "Fra slutten av november til midten av januar står solen under horisonten i Harstad. Velg daglig D-vitamin uten svinegelatin (flytende tran eller vegetabilske D-dråper)."}, {"badge": "Bønn & faste 68,8° N", "t": "🕌 Bønnetider og Ramadan i midnattssol", "d": "Følg alltid senterets lokalt tilpassede bønnetabell (Tawkit Harstad) og les detaljert veiledning i «Muslim i Nord-Norge» i leksikonet."}], "arcEncBtn": "❄️ Åpne «Muslim i Nord-Norge» i leksikonet"}, "en": {"tNewcomer": "🧳 New in Harstad (30 Days)", "tRights": "⚖️ School & Work Rights", "tArctic": "❄️ Arctic Winter & Sun", "emQuickHead": "📞 Quick Call Numbers in Harstad (tap to call)", "emKommune": "Harstad Municipality", "emJanazah": "Janazah Committee (NKS)", "ncTitle": "🧳 Newcomer Checklist in Harstad (First 30 Days)", "ncSub": "Check off completed steps—your progress is saved locally on your device.", "ncSteps": [{"id": "skatt", "t": "1. Tax Office, Address & National ID (Skatteetaten)", "d": "Report your address and book an ID check at Skatteetaten Harstad for your tax card and registration.", "url": "https://www.skatteetaten.no/en/"}, {"id": "fastlege", "t": "2. Choose a Family Doctor (Fastlege) & Helsenorge", "d": "Select your family GP and manage prescriptions and appointments on Helsenorge.no.", "url": "https://www.helsenorge.no/en/"}, {"id": "bankid", "t": "3. Norwegian Bank Account & BankID", "d": "Open a local bank account (SpareBank 1 Nord-Norge / DNB) and activate BankID.", "url": "https://www.bankid.no/en/"}, {"id": "skole", "t": "4. Kindergarten (Barnehage), SFO & School", "d": "Apply via Harstad Kommune and notify staff early about halal meals and mother-tongue support.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV, Child Benefit & Integration Support", "d": "Apply for child benefit (Barnetrygd) and explore Norwegian classes via NAV.", "url": "https://www.nav.no/en/"}], "rtTitle": "⚖️ Muslim Rights in Norwegian Schools, Kindergartens & Workplaces", "rtCards": [{"badge": "Religious Communities Act § 18", "t": "🎉 Right to 2 Days Off for Eid (§ 18)", "d": "Under Norwegian law (§ 18), Muslim employees are entitled to up to 2 days off per calendar year for Eid holidays (notify employer at least 14 days in advance)."}, {"badge": "Education Act", "t": "🏫 School Leave for Eid & Halal Meals", "d": "Parents may request excused leave on Eid. Kindergartens and schools in Harstad accommodate halal, fish, or vegetarian options upon clear written notice."}, {"badge": "Respectful Dialogue", "t": "🌙 Fasting in Ramadan & Quiet Prayer Breaks", "d": "Early, friendly communication with your teacher or manager makes Ramadan and brief prayer breaks easy to arrange."}], "rtLettersHead": "📄 Ready-to-Use Formal Norwegian Letter Templates (Copy & Send)", "rtCopyBtn": "📋 Copy Norwegian Template", "rtL1Title": "Template 1: Eid Leave Request to Employer (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "Template 2: Notice to Kindergarten / School (Halal Food & Eid Leave)", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ Living Through Arctic Winter & Midnight Sun in Harstad (68.8° N)", "arcCards": [{"badge": "Oct 16 – May 1", "t": "🚗 Winter Tires & Ice Driving in Troms", "d": "Studded winter tires are permitted Oct 16 – May 1 (min 3 mm tread). Wear reflectors in the Polar Night and keep safe braking distance."}, {"badge": "Polar Night Health", "t": "☀️ Vitamin D & Well-Being in Winter", "d": "Take daily halal Vitamin D (liquid fish oil or gelatin-free vegan drops) during the dark winter months."}, {"badge": "Prayers at 68.8° N", "t": "🕌 Prayer & Fasting Under the Midnight Sun", "d": "Follow Tawkit Harstad and read the detailed guidance inside 'Muslim in Northern Norway' in our Encyclopedia."}], "arcEncBtn": "❄️ Open 'Muslim in Northern Norway' in Encyclopedia"}, "ar": {"tNewcomer": "🧳 القادم الجديد (أول 30 يوماً)", "tRights": "⚖️ الحقوق (المدرسة والعمل)", "tArctic": "❄️ الشتاء القطبي والشمس", "emQuickHead": "📞 أرقام الطوارئ والخدمات السريعة في هارستاد (اضغط للاتصال)", "emKommune": "بلدية هارستاد", "emJanazah": "منسّق الجنائز (المركز)", "ncTitle": "🧳 دليل القادم الجديد إلى هارستاد (قائمة أول 30 يوماً)", "ncSub": "أشّر على كل خطوة تُنجزها — يُحفظ تقدمك تلقائياً على جهازك.", "ncSteps": [{"id": "skatt", "t": "1. تسجيل العنوان والرقم الوطني / المؤقت (Skatteetaten)", "d": "احجز موعد التحقق من الهوية في مكتب الضرائب بهارستاد لتسجيل العنوان والحصول على بطاقة الضريبة.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. اختيار طبيب العائلة (Fastlege) وفتح Helsenorge", "d": "اختر طبيب العائلة لجميع أفراد الأسرة وتابع المواعيد والوصفات الطبية عبر موقع Helsenorge.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. فتح حساب بنكي نرويجي وتفعيل BankID", "d": "افتح حساباً في أحد البنوك المحلية (مثل SpareBank 1 Nord-Norge أو DNB) لتفعيل BankID الضروري للمعاملات.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. تسجيل الروضة والمدرسة (Barnehage / SFO)", "d": "قدّم عبر موقع بلدية هارستاد وأبلغ الروضة أو المدرسة مبكراً بشأن الطعام الحلال وتعليم اللغة الأم.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. مخصصات الأطفال (Barnetrygd) وبرامج NAV", "d": "قدّم على مخصصات الأطفال وتعرّف على برامج اللغة النرويجية والتوجيه المهني عبر NAV.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ حقوق المسلم في المدرسة والروضة والعمل بالنرويج", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 حق يومَي إجازة دينية في العيدين (الفطر والأضحى)", "d": "يكفل القانون النرويجي (المادة 18 من قانون الطوائف الدينية) للموظف المسلم حق الحصول على إجازة تصل إلى يومين سنوياً للأعياد الدينية بشرط إبلاغ جهة العمل قبل 14 يوماً على الأقل."}, {"badge": "قانون التعليم النرويجي", "t": "🏫 إجازة العيد للطلاب والطعام الحلال في الروضة والمدرسة", "d": "يحق لأولياء الأمور طلب إذن غياب لأبنائهم في يومي العيدين، كما تتعاون رياض الأطفال والمدارس في هارستاد في توفير بدائل السمك أو النباتي أو الحلال عند تقديم إشعار خطي واضح."}, {"badge": "حوار هادئ ومبكر", "t": "🌙 مراعاة الصيام في رمضان والصلاة في الاستراحة", "d": "التواصل اللطيف والمبكر مع المعلم أو المدير يسهّل إيجاد ترتيبات مريحة للصيام أو لاستراحة صلاة هادئة دون أي إشكال."}], "rtLettersHead": "📄 نماذج رسائل رسمية جاهزة باللغة النرويجية (انسخها وأرسلها مباشرة)", "rtCopyBtn": "📋 نسخ النموذج بالنرويجية", "rtL1Title": "نموذج 1: طلب إجازة العيد لجهة العمل (وفق المادة 18 من القانون النرويجي)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "نموذج 2: رسالة للروضة / المدرسة حول الطعام الحلال وإجازة العيد", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ دليل الحياة في الشتاء القطبي وشمس منتصف الليل بهارستاد (68.8° شمالاً)", "arcCards": [{"badge": "16 أكتوبر – 1 مايو", "t": "🚗 إطارات الشتاء والقيادة الآمنة في شمال النرويج (Troms)", "d": "يُسمح بالإطارات المسنّنة (Piggdekk) في ترومس من 16 أكتوبر حتى 1 مايو (عمق نقشة لا يقل عن 3 ملم). احرص على ارتداء العاكس الضوئي (Refleks) في فترة الليل القطبي."}, {"badge": "الصحة في الشتاء القطبي", "t": "☀️ فيتامين D وزيت السمك (Tran) في شهور الظلام", "d": "تغيب الشمس تحت الأفق في هارستاد من أواخر نوفمبر حتى منتصف يناير؛ يُنصح بتناول فيتامين D يومياً (قطرات نباتية أو زيت سمك سائل خالٍ من جيلاتين الخنزير)."}, {"badge": "الصلاة والصيام 68.8° شمالاً", "t": "🕌 التكيف مع مواقيت الصلاة والصيام في الصيف القطبي", "d": "اعتمد دائماً جدول المركز المعايَر لهارستاد (Tawkit Harstad)، وراجع الأحكام الفقهية المفصّلة في قسم «المسلم في شمال النرويج» داخل الموسوعة الإسلامية."}], "arcEncBtn": "❄️ فتح قسم «المسلم في شمال النرويج» في الموسوعة"}, "so": {"tNewcomer": "🧳 Cusub Harstad (30 Maalmood)", "tRights": "⚖️ Xuquuqda (Dugsi & Shaqo)", "tArctic": "❄️ Jiilaalka & Qorraxda", "emQuickHead": "📞 Lambarrada Degdegga ah ee Harstad", "emKommune": "Degmada Harstad", "emJanazah": "Guddiga Janaasada (NKS)", "ncTitle": "🧳 Liiska Qofka Ku Cusub Harstad (30 Maalmood)", "ncSub": "Calaamadee wixii aad dhammayso – qalabkaaga ayuu ku kaydsamaa.", "ncSteps": [{"id": "skatt", "t": "1. Skatteetaten & Cinwaanka", "d": "Ballan ka qabso Skatteetaten si aad u hesho aqoonsiga iyo kaarka canshuurta.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. Dhakhtarka Qoyska (Fastlege) & Helsenorge", "d": "Ka dooro dhakhtarka qoyska bogga Helsenorge.no.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. Akoon Bangi & BankID", "d": "Furo akoon bangi maxalli ah oo hel BankID.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. Xanaanada & Dugsiga", "d": "Ka codso degmada Harstad una sheeg cuntada xalaasha ah.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV & Barnetrygd", "d": "Ka codso lacagta carruurta iyo hagidda shaqada NAV.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ Xuquuqda Muslimiinta ee Dugsiga iyo Shaqada Norway", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 2 Maalmood oo Fasax Ciid ah", "d": "Sharciga Norway (§ 18) wuxuu shaqaalaha Muslimiinta siinayaa xaq 2 maalmood oo fasax ciid ah sanadkii (ogeysiin 14 maalmood ka hor)."}, {"badge": "Sharciga Waxbarashada", "t": "🏫 Fasaxa Ciidda & Cuntada Xalaasha", "d": "Waalidiintu waxay codsan karaan fasax ciid iyo cunto xalaal/kalluun ah xanaanada iyo dugsiga."}], "rtLettersHead": "📄 Foomam Warqado Norwiiji ah oo Diyaar ah", "rtCopyBtn": "📋 Koobiyee (Norwiiji)", "rtL1Title": "Foomka 1: Codsiga Fasaxa Ciidda (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "Foomka 2: Ogeysiiska Cuntada Xalaasha & Ciidda", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ Nolosha Jiilaalka & Qorraxda Habeenka ee Harstad", "arcCards": [{"badge": "16 Okt – 1 May", "t": "🚗 Taayirrada Jiilaalka ee Troms", "d": "Taayirrada barafka waxaa la ogol yahay 16 Okt ilaa 1 May. Xiro iftiimiye (Refleks) xilliga mugdiga."}, {"badge": "Caafimaadka", "t": "☀️ Fitamiin D xilliga jiilaalka", "d": "Qaado Fitamiin D xalaal ah (saliidda kalluunka ama dhibco dhir ah oo aan lahayn jelatiin doofaar)."}], "arcEncBtn": "❄️ Fur «Muslimka Waqooyiga Norway»"}, "tr": {"tNewcomer": "🧳 Harstad'a Yeni Gelenler", "tRights": "⚖️ Okul & İş Hakları", "tArctic": "❄️ Kutup Kışı & Güneş", "emQuickHead": "📞 Harstad Hızlı Arama Numaraları", "emKommune": "Harstad Belediyesi", "emJanazah": "Cenaze Komitesi (NKS)", "ncTitle": "🧳 Harstad'a Yeni Taşınanlar İçin İlk 30 Gün", "ncSub": "Tamamladıklarınızı işaretleyin — cihazınızda otomatik kaydedilir.", "ncSteps": [{"id": "skatt", "t": "1. Adres Kaydı & Kimlik Kontrolü (Skatteetaten)", "d": "Vergi kartı ve nüfus kaydı için Skatteetaten Harstad'dan randevu alın.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. Aile Hekimi (Fastlege) & Helsenorge", "d": "Helsenorge.no üzerinden aile hekiminizi seçin.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. Norveç Banka Hesabı & BankID", "d": "Yerel bankada hesap açıp BankID etkinleştirin.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. Kreş (Barnehage), SFO & Okul", "d": "Harstad Belediyesi üzerinden başvurun; helal yemek hassasiyetinizi yazılı bildirin.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV & Çocuk Yardımı (Barnetrygd)", "d": "Barnetrygd başvurusu ve dil/iş rehberliği için NAV'a başvurun.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ Norveç'te Okul ve İş Hayatında Müslüman Hakları", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 Bayramlarda Yılda 2 Gün İzin Hakkı", "d": "Norveç yasasına (§ 18) göre Müslüman çalışanlar 14 gün önceden bildirerek yılda 2 gün bayram izni hakkına sahiptir."}, {"badge": "Eğitim Kanunu", "t": "🏫 Okulda Bayram İzni & Helal Yemek", "d": "Veliler bayram izni talep edebilir; kreş ve okullara yazılı bildirimle helal/balık/vejetaryen menü sağlanır."}], "rtLettersHead": "📄 Hazır Norveççe Resmi Dilekçe Şablonları", "rtCopyBtn": "📋 Norveççe Kopyala", "rtL1Title": "Şablon 1: İşverene Bayram İzni Dilekçesi (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "Şablon 2: Kreş / Okul Helal Gıda & Bayram Bildirimi", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ Harstad'da Kutup Kışı ve Geceyarısı Güneşi", "arcCards": [{"badge": "16 Eki – 1 May", "t": "🚗 Troms Kış Lastiği & Güvenli Sürüş", "d": "Troms bölgesinde çivili lastikler 16 Ekim – 1 Mayıs arası serbesttir. Karanlık dönemde reflektör takın."}, {"badge": "Kış Sağlığı", "t": "☀️ D Vitamini (Helal Seçenekler)", "d": "Kutup gecesinde domuz jelatini içermeyen sıvı balık yağı (tran) veya bitkisel D vitamini damlaları tercih edin."}], "arcEncBtn": "❄️ «Kuzey Norveç'te Müslüman» Bölümünü Aç"}, "ku": {"tNewcomer": "🧳 Nû li Harstad (30 Roj)", "tRights": "⚖️ Maf (Dibistan & Kar)", "tArctic": "❄️ Zivistana Bakur & Roj", "emQuickHead": "📞 Hejmarên Lezgîn li Harstad", "emKommune": "Şaredariya Harstad", "emJanazah": "Komîteya Cenaze (NKS)", "ncTitle": "🧳 Lîsteya 30 Rojên Yekem li Harstad", "ncSub": "Gavên ku te qedandin nîşan bike.", "ncSteps": [{"id": "skatt", "t": "1. Tomarkirina Navnîşan & Skatteetaten", "d": "Ji bo karta bacê li Skatteetaten randevû bigire.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. Bijîşkê Malbatê (Fastlege)", "d": "Li Helsenorge.no bijîşkê malbatê hilbijêre.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. Hesabê Bankê & BankID", "d": "Hesabê bankê veke û BankID çalak bike.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. Baxçeyê Zarokan & Dibistan", "d": "Li Harstad Kommune serlêdan bike û xwarina helal ragihîne.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV & Barnetrygd", "d": "Ji bo Barnetrygd û kursên ziman serî li NAV bide.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ Mafên Misilmanan li Dibistan û Kar li Norwêcê", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 Mafê 2 Rojên Betlaneya Cejnê", "d": "Li gorî qanûna Norwêcê (§ 18) karkerên Misilman dikarin salê 2 rojan ji bo Cejnan betlane bistînin."}, {"badge": "Qanûna Perwerdeyê", "t": "🏫 Betlaneya Cejnê & Xwarina Helal", "d": "Dê û bav dikarin ji bo Cejnê destûrê û xwarina helal/masî daxwaz bikin."}], "rtLettersHead": "📄 Nimûneyên Nameyên Fermî bi Norwêcî", "rtCopyBtn": "📋 Kopî bike (Norwêcî)", "rtL1Title": "Nimûne 1: Daxwaza Betlaneya Cejnê (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "Nimûne 2: Agahdarkirina Xwarina Helal & Cejnê", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ Rêbera Zivistana Bakur li Harstad", "arcCards": [{"badge": "16 Cot – 1 Gul", "t": "🚗 Tekerên Zivistanê li Troms", "d": "Tekerên zivistanê ji 16 Cotmehê heta 1 Gulanê destûrdar in."}, {"badge": "Tenduristî", "t": "☀️ Vîtamîna D di Zivistanê de", "d": "Vîtamîna D ya helal (bê jelatîna beraz) bikar bîne."}], "arcEncBtn": "❄️ Beşa «Misilman li Bakurê Norwêcê» Veke"}, "ur": {"tNewcomer": "🧳 ہارسٹاڈ میں نئے افراد (30 دن)", "tRights": "⚖️ حقوق (اسکول و ملازمت)", "tArctic": "❄️ قطبی سردی اور سورج", "emQuickHead": "📞 ہارسٹاڈ کے فوری رابطہ نمبرز", "emKommune": "ہارسٹاڈ بلدیہ", "emJanazah": "جنازہ کمیٹی (مرکز)", "ncTitle": "🧳 ہارسٹاڈ میں نئے خاندانوں کے لیے پہلے 30 دن کی چیک لسٹ", "ncSub": "مکمل مراحل پر نشان لگائیں — ریکارڈ آپ کے آلے پر محفوظ رہتا ہے۔", "ncSteps": [{"id": "skatt", "t": "1. پتہ رجسٹریشن اور شناختی نمبر (Skatteetaten)", "d": "ٹیکس کارڈ اور پتے کی رجسٹریشن کے لیے Skatteetaten میں وقت لیں۔", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. فیملی ڈاکٹر (Fastlege) اور Helsenorge", "d": "خاندان کے لیے ڈاکٹر منتخب کریں۔", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. بینک اکاؤنٹ اور BankID", "d": "مقامی بینک میں اکاؤنٹ کھول کر BankID فعال کروائیں۔", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. کنڈرگارٹن (Barnehage) اور اسکول", "d": "بلدیہ کے ذریعے درخواست دیں اور حلال خوراک کی تحریری اطلاع دیں۔", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV اور چائلڈ بینیفٹ (Barnetrygd)", "d": "بچوں کے الاؤنس اور زبان کی رہنمائی کے لیے NAV سے رابطہ کریں۔", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ ناروے کے اسکول اور ملازمت میں مسلمانوں کے حقوق", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 عیدین پر سالانہ 2 دن چھٹی کا حق", "d": "ناروے کے قانون (§ 18) کے تحت مسلم ملازمین 14 دن قبل اطلاع دے کر سال میں 2 دن عید کی چھٹی کے حقدار ہیں۔"}, {"badge": "قانونِ تعلیم", "t": "🏫 اسکول میں عید کی چھٹی اور حلال خوراک", "d": "والدین عید کی رخصت اور کنڈرگارٹن میں حلال/مچھلی/سبزی خوراک کی تحریری درخواست دے سکتے ہیں۔"}], "rtLettersHead": "📄 نارویجن زبان میں تیار رسمی درخواستیں", "rtCopyBtn": "📋 نارویجن نمونہ کاپی کریں", "rtL1Title": "نمونہ 1: آجر کے نام عید کی چھٹی کی درخواست (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "نمونہ 2: اسکول / کنڈرگارٹن کو حلال خوراک اور عید کی اطلاع", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ ہارسٹاڈ میں قطبی سردی اور آدھی رات کا سورج", "arcCards": [{"badge": "16 اکتوبر – 1 مئی", "t": "🚗 ٹرومس میں سردیوں کے ٹائر", "d": "16 اکتوبر سے 1 مئی تک سردیوں کے ٹائر استعمال کریں اور اندھیرے میں ریفلیکٹر پہنیں۔"}, {"badge": "سردیوں کی صحت", "t": "☀️ وٹامن D (حلال انتخاب)", "d": "خنزیر کے جیلاٹن سے پاک حلال وٹامن D (مائع مچھلی کا تیل یا نباتاتی قطرے) لیں۔"}], "arcEncBtn": "❄️ انسائیکلوپیڈیا میں «شمالی ناروے میں مسلمان» کھولیں"}, "fa": {"tNewcomer": "🧳 تازه‌وارد در هارستاد (۳۰ روز)", "tRights": "⚖️ حقوق (مکتب و کار)", "tArctic": "❄️ زمستان قطبی و آفتاب", "emQuickHead": "📞 شماره‌های فوری هارستاد", "emKommune": "شاروالی هارستاد", "emJanazah": "کمیته جنازه (مرکز)", "ncTitle": "🧳 فهرست کارهای ۳۰ روز نخست در هارستاد", "ncSub": "مراحل تکمیل‌شده را تیک بزنید — در دستگاهتان ذخیره می‌شود.", "ncSteps": [{"id": "skatt", "t": "1. ثبت آدرس و شماره شناسایی (Skatteetaten)", "d": "برای کارت مالیاتی و ثبت آدرس در Skatteetaten وقت بگیرید.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. داکتر خانواده (Fastlege) و Helsenorge", "d": "داکتر خانواده را در Helsenorge.no انتخاب کنید.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. حساب بانکی و BankID", "d": "حساب بانکی باز کرده و BankID را فعال کنید.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. کودکستان و مکتب", "d": "از طریق شاروالی ثبت‌نام کنید و موضوع غذای حلال را کتباً اطلاع دهید.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV و کمک‌هزینه اطفال", "d": "برای Barnetrygd و راهنمایی زبان به NAV مراجعه کنید.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ حقوق مسلمانان در مکتب و محیط کار در ناروی", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 حق ۲ روز رخصتی در عیدین", "d": "طبق ماده ۱۸ قانون ناروی، کارمندان مسلمان با اطلاع ۱۴ روز قبل سالانه حق ۲ روز رخصتی عید دارند."}, {"badge": "قانون آموزش", "t": "🏫 رخصتی عید و غذای حلال", "d": "والدین می‌توانند برای روزهای عید مرخصی و گزینه حلال/ماهی/گیاهی درخواست کنند."}], "rtLettersHead": "📄 نمونه‌نامه‌های رسمی آماده به زبان نارویژی", "rtCopyBtn": "📋 کپی نمونه نارویژی", "rtL1Title": "نمونه ۱: درخواست رخصتی عید (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "نمونه ۲: اطلاعیه غذای حلال و عید برای مکتب", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ راهنمای زمستان قطبی و آفتاب نیمه‌شب در هارستاد", "arcCards": [{"badge": "۱۶ اکتبر – ۱ می", "t": "🚗 تایر زمستانی در ترومس", "d": "از ۱۶ اکتبر تا ۱ می استفاده از تایر زمستانی مجاز است. در ماه‌های تاریک Refleks همراه داشته باشید."}, {"badge": "سلامت زمستانی", "t": "☀️ ویتامین D حلال", "d": "از ویتامین D حلال (روغن ماهی مایع یا قطره‌های گیاهی بدون ژلاتین خوک) استفاده کنید."}], "arcEncBtn": "❄️ باز کردن بخش «مسلمان در شمال ناروی»"}, "ps": {"tNewcomer": "🧳 هارسټاد کې نوي کسان (۳۰ ورځې)", "tRights": "⚖️ حقوق (ښوونځی او کار)", "tArctic": "❄️ قطبي ژمی او لمر", "emQuickHead": "📞 په هارسټاد کې بېړنۍ شمېرې", "emKommune": "د هارسټاد ښاروالي", "emJanazah": "د جنازې کمېټه (مرکز)", "ncTitle": "🧳 په هارسټاد کې د لومړیو ۳۰ ورځو لېست", "ncSub": "بشپړ شوي پړاوونه نښاني کړئ.", "ncSteps": [{"id": "skatt", "t": "1. د پتې ثبت او پېژندپاڼه (Skatteetaten)", "d": "د مالیې کارت او پتې ثبتولو لپاره په Skatteetaten کې وخت واخلئ.", "url": "https://www.skatteetaten.no/"}, {"id": "fastlege", "t": "2. د کورنۍ ډاکټر (Fastlege)", "d": "په Helsenorge.no کې د کورنۍ ډاکټر وټاکئ.", "url": "https://www.helsenorge.no/"}, {"id": "bankid", "t": "3. بانکي حساب او BankID", "d": "بانکي حساب خلاص او BankID فعال کړئ.", "url": "https://www.bankid.no/"}, {"id": "skole", "t": "4. وړکتون او ښوونځی", "d": "د ښاروالۍ له لارې غوښتنه وکړئ او د حلال خوړو خبر ورکړئ.", "url": "https://www.harstad.kommune.no/"}, {"id": "nav", "t": "5. NAV او Barnetrygd", "d": "د ماشومانو مرستې او ژبې لارښوونې لپاره NAV ته مراجعه وکړئ.", "url": "https://www.nav.no/"}], "rtTitle": "⚖️ په ناروې کې د ښوونځي او کار په برخه کې حقوق", "rtCards": [{"badge": "Trossamfunnsloven § 18", "t": "🎉 په اخترونو کې د ۲ ورځو رخصتۍ حق", "d": "د ناروې د قانون (۱۸ ماده) له مخې مسلمان کارکوونکي د ۱۴ ورځو مخکې خبرتیا سره په کال کې ۲ ورځې د اختر رخصتۍ حق لري."}, {"badge": "د پوهنې قانون", "t": "🏫 د اختر رخصتي او حلال خواړه", "d": "والدین کولی شي د اختر رخصتي او حلال یا کب/سبزیو خوړو غوښتنه وکړي."}], "rtLettersHead": "📄 په نارویژي ژبه چمتو رسمي لیکونه", "rtCopyBtn": "📋 نارویژي نمونه کاپي کړئ", "rtL1Title": "نمونه ۱: د اختر رخصتۍ غوښتنلیک (§ 18)", "rtL1Text": "Emne: Søknad om fri ved religiøs høytid (Eid) – Trossamfunnsloven § 18\n\nHei [Navn på leder],\n\nJeg viser til lov om tros- og livssynssamfunn § 18 om rett til fri ved religiøse høytider, og ønsker med dette å varsle om at jeg søker fri på [Eid al-Fitr / Eid al-Adha], som forventes å falle på [dato].\n\nJeg melder fra minst 14 dager i forveien slik loven krever, og avtaler gjerne hvordan dagen best kan arbeides inn eller avspaseres.\n\nVennlig hilsen,\n[Ditt fulle navn]", "rtL2Title": "نمونه ۲: ښوونځي ته د حلال خوړو او اختر خبرتیا", "rtL2Text": "Emne: Informasjon om kosthold (halal) og religiøs høytid for [Barnets navn]\n\nHei [Navn på kontaktlærer / pedagogisk leder],\n\nVi ønsker vennligst å informere om at vårt barn [Barnets navn] spiser halal-kost og ikke spiser svinekjøtt, gelatin fra svin eller kjøtt som ikke er halal. Fisk, vegetar og meieriprodukter går helt fint.\n\nVi ønsker også å søke om permisjon i forbindelse med vår religiøse høytid [Eid al-Fitr / Eid al-Adha] den [dato], i tråd med opplæringsloven.\n\nTusen takk for godt samarbeid!\n\nVennlig hilsen,\n[Foreldres navn og telefonnummer]", "arcTitle": "❄️ په هارسټاد کې د قطبي ژمي او نیمې شپې لمر", "arcCards": [{"badge": "۱۶ اکتوبر – ۱ می", "t": "🚗 په ټرومس کې د ژمي ټایرونه", "d": "له ۱۶ اکتوبر تر ۱ می د ژمي ټایرونه اجازه لري او په تیاره میاشتو کې Refleks وکاروئ."}, {"badge": "د ژمي روغتیا", "t": "☀️ حلال ویټامین D", "d": "د خوګ له جلاتین پرته حلال ویټامین D (د کب مایع تیل یا نباتي څاڅکي) وکاروئ."}], "arcEncBtn": "❄️ په موسوعه کې «په شمالي ناروې کې مسلمان» خلاص کړئ"}};


  const DSB_QUICK_CARDS_9 = {
    nb: {
      head: "⚡ Hurtigkort: 7 dagers egenberedskap (offline)",
      tabMaps: "🗺️ Kart & Steder",
      mapsHead: "Smart fellesskapskart — Harstad",
      mapsIntro: "Direkte ruter til senteret, rådhuset, sykehuset, kollektivknutepunkt og handel i Harstad — uten tunge kartskript.",
      btnGmaps: "Google Maps ↗",
      btnAmaps: "Apple Maps ↗",
      sms1412: "Nød-SMS / Tekst",
      cards: [
        { ico: "💧", t: "Drikkevann", d: "20 liter rent vann per person (ca. 3 L per døgn i 7 dager)." },
        { ico: "🔥", t: "Varme & Lys", d: "Varme klær, sovepose, ved/gassovn, lommelykt og batterier." },
        { ico: "🥫", t: "Mat (7 dager)", d: "Tørrvarer og hermetikk som tåler romtemperatur uten strøm." },
        { ico: "🩹", t: "Medisin & Apotek", d: "Førstehjelpsutstyr, faste medisiner for 7 dager og jodtabletter." },
        { ico: "💳", t: "Betaling & Kontanter", d: "Litt kontanter i små sedler og flere betalingskort." },
        { ico: "📻", t: "Informasjon (DAB)", d: "Batteridrevet DAB-radio (NRK P1) og fulladet nødlader." }
      ],
      places: [
        { name: "Nor Kultursenter Harstad", addr: "Strandgata 19, 9405 Harstad", tag: "Moské & Senter", q: "Strandgata+19,+9405+Harstad,+Norway" },
        { name: "Harstad Kommune (Rådhuset)", addr: "Rikard Kaarbøs gate 2, 9405 Harstad", tag: "Kommune", q: "Harstad+R%C3%A5dhus,+Harstad,+Norway" },
        { name: "UNN Harstad Sykehus", addr: "St. Olavs gate 70, 9406 Harstad", tag: "Sykehus & Akutt", q: "UNN+Harstad,+St.+Olavs+gate+70,+Harstad" },
        { name: "Harstad Byterminal & Hurtigbåt", addr: "Sjøgata 1, 9405 Harstad", tag: "Buss & Ferge", q: "Harstad+hurtigb%C3%A5tkai,+Harstad,+Norway" },
        { name: "Harstad Bibliotek & Kulturhus", addr: "Havnegata 1, 9405 Harstad", tag: "Familie & Kultur", q: "Harstad+Kulturhus,+Havnegata+1,+Harstad" },
        { name: "Bysenteret & Amfi Kanebogen", addr: "Kanebogen / Sentrum, Harstad", tag: "Dagligvare & Tilbud", q: "AMFI+Kanebogen,+Harstad,+Norway" }
      ]
    },
    en: {
      head: "⚡ Quick Cards: 7-Day Emergency Readiness (Offline)",
      tabMaps: "🗺️ Map & Places",
      mapsHead: "Smart Harstad Community Map Links",
      mapsIntro: "One-tap directions to the Center, City Hall, Hospital, Bus/Boat Terminal, and shopping hubs — zero heavy map SDKs.",
      btnGmaps: "Google Maps ↗",
      btnAmaps: "Apple Maps ↗",
      sms1412: "Emergency SMS",
      cards: [
        { ico: "💧", t: "Drinking Water", d: "20 liters clean water per person (approx. 3 L/day for 7 days)." },
        { ico: "🔥", t: "Heat & Light", d: "Warm layers, sleeping bags, safe backup heat, flashlights & batteries." },
        { ico: "🥫", t: "7-Day Food", d: "Shelf-stable dry goods and canned food needing no electricity." },
        { ico: "🩹", t: "Pharmacy & First Aid", d: "First-aid kit, 7-day essential medicines, and iodine tablets." },
        { ico: "💳", t: "Cash & Payment", d: "Small-denomination NOK cash plus backup payment cards." },
        { ico: "📻", t: "Radio & Power", d: "Battery DAB radio (NRK P1) and charged power banks." }
      ],
      places: [
        { name: "Nor Kultursenter Harstad", addr: "Strandgata 19, 9405 Harstad", tag: "Center & Mosque", q: "Strandgata+19,+9405+Harstad,+Norway" },
        { name: "Harstad Municipality (City Hall)", addr: "Rikard Kaarbøs gate 2, 9405 Harstad", tag: "Municipality", q: "Harstad+R%C3%A5dhus,+Harstad,+Norway" },
        { name: "UNN Harstad Hospital", addr: "St. Olavs gate 70, 9406 Harstad", tag: "Hospital", q: "UNN+Harstad,+St.+Olavs+gate+70,+Harstad" },
        { name: "Harstad Bus & Express Boat Terminal", addr: "Sjøgata 1, 9405 Harstad", tag: "Transit", q: "Harstad+hurtigb%C3%A5tkai,+Harstad,+Norway" },
        { name: "Harstad Library & Culture House", addr: "Havnegata 1, 9405 Harstad", tag: "Library & Kids", q: "Harstad+Kulturhus,+Havnegata+1,+Harstad" },
        { name: "Bysenteret & Amfi Kanebogen", addr: "Kanebogen / Sentrum, Harstad", tag: "Groceries & Deals", q: "AMFI+Kanebogen,+Harstad,+Norway" }
      ]
    },
    ar: {
      head: "⚡ بطاقات الطوارئ السريعة DSB: خطة 7 أيام (بدون إنترنت)",
      tabMaps: "🗺️ خريطة هارستاد",
      mapsHead: "خريطة هارستاد المجتمعية الذكية",
      mapsIntro: "توجيه مباشر بنقرة واحدة إلى مقر المركز، البلدية، المستشفى، محطة الحافلات، ومتاجر العروض — بخفّة فائقة ودون تحميل خرائط ثقيلة.",
      btnGmaps: "خرائط Google ↗",
      btnAmaps: "خرائط Apple ↗",
      sms1412: "رسائل الطوارئ",
      cards: [
        { ico: "💧", t: "مياه الشرب", d: "20 لتراً من الماء النظيف لكل شخص (نحو 3 لترات يومياً لمدة 7 أيام)." },
        { ico: "🔥", t: "التدفئة والإضاءة", d: "ملابس شتوية دافئة، أكياس نوم، وسيلة تدفئة آمنة، مصباح وبطاريات." },
        { ico: "🥫", t: "الغذاء لـ 7 أيام", d: "معلّبات ومواد جافة تُحفظ بدرجة حرارة الغرفة دون كهرباء." },
        { ico: "🩹", t: "الصيدلية والإسعاف", d: "حقيبة إسعافات أولية، الأدوية الدائمة لأسبوع، وأقراص اليود." },
        { ico: "💳", t: "الدفع والنقد", d: "مبلغ نقدي بفئات صغيرة وبطاقة دفع احتياطية عند انقطاع الشبكة." },
        { ico: "📻", t: "الراديو والطاقة", d: "راديو DAB بالبطارية (NRK P1) وبنك طاقة مشحون." }
      ],
      places: [
        { name: "مركز نور الثقافي هارستاد", addr: "Strandgata 19, 9405 Harstad", tag: "المركز والمسجد", q: "Strandgata+19,+9405+Harstad,+Norway" },
        { name: "بلدية هارستاد (Rådhuset)", addr: "Rikard Kaarbøs gate 2, 9405 Harstad", tag: "البلدية", q: "Harstad+R%C3%A5dhus,+Harstad,+Norway" },
        { name: "مستشفى هارستاد (UNN Harstad)", addr: "St. Olavs gate 70, 9406 Harstad", tag: "المستشفى والطوارئ", q: "UNN+Harstad,+St.+Olavs+gate+70,+Harstad" },
        { name: "محطة الحافلات والقوارب السريعة", addr: "Sjøgata 1, 9405 Harstad", tag: "المواصلات", q: "Harstad+hurtigb%C3%A5tkai,+Harstad,+Norway" },
        { name: "مكتبة ودار الثقافة بهارستاد", addr: "Havnegata 1, 9405 Harstad", tag: "العائلة والثقافة", q: "Harstad+Kulturhus,+Havnegata+1,+Harstad" },
        { name: "مركز المدينة وAmfi Kanebogen", addr: "Kanebogen / Sentrum, Harstad", tag: "متاجر وعروض", q: "AMFI+Kanebogen,+Harstad,+Norway" }
      ]
    },
    so: {
      head: "⚡ Kaararka Degdegga ah ee DSB: 7 Maalmood (Offline)",
      tabMaps: "🗺️ Khariidadda",
      mapsHead: "Khariidadda Bulshada ee Harstad",
      mapsIntro: "Jiheyn toos ah oo loo aado Xarunta, Degmada, Isbitaalka, Basaska iyo dukaamada Harstad.",
      btnGmaps: "Google Maps ↗",
      btnAmaps: "Apple Maps ↗",
      sms1412: "SMS Degdeg",
      cards: [
        { ico: "💧", t: "Biyaha Cabitaanka", d: "20 litir oo biyo nadiif ah qofkiiba (7 maalmood)." },
        { ico: "🔥", t: "Diirimaad & Iftiin", d: "Dhar diiran, toosh, batariyo iyo kuleyliye ammaan ah." },
        { ico: "🥫", t: "Cunto 7 Maalmood", d: "Cunto qallalan iyo qasacadeysan oo aan koronto u baahnayn." },
        { ico: "🩹", t: "Daawo & Gargaar", d: "Gargaarka degdegga ah iyo daawooyinkaaga 7 maalmood." },
        { ico: "💳", t: "Lacag & Kaarar", d: "Lacag caddaan yar iyo kaarar bangi oo kayd ah." },
        { ico: "📻", t: "Raadiye & Koronto", d: "Raadiye DAB batari ku shaqeeya (NRK P1) iyo powerbank." }
      ],
      places: [
        { name: "Nor Kultursenter Harstad", addr: "Strandgata 19, 9405 Harstad", tag: "Xarunta & Masaajidka", q: "Strandgata+19,+9405+Harstad,+Norway" },
        { name: "Harstad Kommune (Rådhuset)", addr: "Rikard Kaarbøs gate 2, 9405 Harstad", tag: "Degmada", q: "Harstad+R%C3%A5dhus,+Harstad,+Norway" },
        { name: "UNN Harstad Isbitaalka", addr: "St. Olavs gate 70, 9406 Harstad", tag: "Isbitaal", q: "UNN+Harstad,+St.+Olavs+gate+70,+Harstad" },
        { name: "Terminalka Basaska & Doonta", addr: "Sjøgata 1, 9405 Harstad", tag: "Gaadiidka", q: "Harstad+hurtigb%C3%A5tkai,+Harstad,+Norway" },
        { name: "Maktabadda & Kulturhus", addr: "Havnegata 1, 9405 Harstad", tag: "Qoyska", q: "Harstad+Kulturhus,+Havnegata+1,+Harstad" },
        { name: "Bysenteret & Amfi Kanebogen", addr: "Kanebogen / Sentrum, Harstad", tag: "Dukaamada", q: "AMFI+Kanebogen,+Harstad,+Norway" }
      ]
    },
    tr: {
      head: "⚡ Hızlı Acil Durum Kartları DSB: 7 Günlük Plan (Çevrimdışı)",
      tabMaps: "🗺️ Harstad Harita",
      mapsHead: "Akıllı Harstad Topluluk Haritası",
      mapsIntro: "Merkez, Belediye, Hastane, Otobüs Terminali ve marketlere tek dokunuşla güvenli yol tarifi.",
      btnGmaps: "Google Maps ↗",
      btnAmaps: "Apple Maps ↗",
      sms1412: "Acil SMS",
      cards: [
        { ico: "💧", t: "İçme Suyu", d: "Kişi başı 20 litre temiz su (7 gün için günde ~3 L)." },
        { ico: "🔥", t: "Isınma & Işık", d: "Sıcak giysiler, uyku tulumu, el feneri ve yedek piller." },
        { ico: "🥫", t: "7 Günlük Gıda", d: "Elektriksiz saklanabilen kuru gıda ve konserveler." },
        { ico: "🩹", t: "Eczane & İlk Yardım", d: "İlk yardım çantası, 7 günlük düzenli ilaçlar ve iyot tableti." },
        { ico: "💳", t: "Nakit & Ödeme", d: "Küçük banknotlar halinde nakit ve yedek banka kartları." },
        { ico: "📻", t: "Radyo & Güç", d: "Pilli DAB radyo (NRK P1) ve dolu powerbank." }
      ],
      places: [
        { name: "Nor Kultursenter Harstad", addr: "Strandgata 19, 9405 Harstad", tag: "Merkez & Cami", q: "Strandgata+19,+9405+Harstad,+Norway" },
        { name: "Harstad Belediyesi (Rådhuset)", addr: "Rikard Kaarbøs gate 2, 9405 Harstad", tag: "Belediye", q: "Harstad+R%C3%A5dhus,+Harstad,+Norway" },
        { name: "UNN Harstad Hastanesi", addr: "St. Olavs gate 70, 9406 Harstad", tag: "Hastane", q: "UNN+Harstad,+St.+Olavs+gate+70,+Harstad" },
        { name: "Harstad Otobüs & Feribot Terminali", addr: "Sjøgata 1, 9405 Harstad", tag: "Ulaşım", q: "Harstad+hurtigb%C3%A5tkai,+Harstad,+Norway" },
        { name: "Harstad Kütüphane & Kültür Evi", addr: "Havnegata 1, 9405 Harstad", tag: "Aile & Kültür", q: "Harstad+Kulturhus,+Havnegata+1,+Harstad" },
        { name: "Bysenteret & Amfi Kanebogen", addr: "Kanebogen / Sentrum, Harstad", tag: "Market & Fırsatlar", q: "AMFI+Kanebogen,+Harstad,+Norway" }
      ]
    },
    ku: {
      head: "⚡ Kartên Lezgîn ên DSB: Plana 7 Rojan (Bê Înternet)",
      tabMaps: "🗺️ Nexşeya Harstad",
      mapsHead: "Nexşeya Civaka Harstadê",
      mapsIntro: "Rêberiya yek-klîk ji bo Navend, Şaredarî, Nexweşxane û termînalên Harstadê.",
      btnGmaps: "Google Maps ↗",
      btnAmaps: "Apple Maps ↗",
      sms1412: "SMS Lezgîn",
      cards: [
        { ico: "💧", t: "Ava Vexwarinê", d: "20 lître ava paqij ji bo her kesî (7 rojan)." },
        { ico: "🔥", t: "Germî & Ronahî", d: "Cilên germ, çira, batarya û germkirina ewle." },
        { ico: "🥫", t: "Xwarina 7 Rojan", d: "Xwarinên hişk û konserve yên bê kehrebe." },
        { ico: "🩹", t: "Derman & Alîkarî", d: "Kîta alîkariya pêşîn û dermanên pêwîst ên 7 rojan." },
        { ico: "💳", t: "Pere & Kart", d: "Pereyê kaş ê hûr û kartên bankê yên yedek." },
        { ico: "📻", t: "Radyo & Hêz", d: "Radyoya DAB bi batarya (NRK P1) û powerbank." }
      ],
      places: [
        { name: "Nor Kultursenter Harstad", addr: "Strandgata 19, 9405 Harstad", tag: "Navend & Mizgeft", q: "Strandgata+19,+9405+Harstad,+Norway" },
        { name: "Şaredariya Harstadê", addr: "Rikard Kaarbøs gate 2, 9405 Harstad", tag: "Şaredarî", q: "Harstad+R%C3%A5dhus,+Harstad,+Norway" },
        { name: "Nexweşxaneya UNN Harstad", addr: "St. Olavs gate 70, 9406 Harstad", tag: "Nexweşxane", q: "UNN+Harstad,+St.+Olavs+gate+70,+Harstad" },
        { name: "Termînala Otobus û Keştiyan", addr: "Sjøgata 1, 9405 Harstad", tag: "Veguhestin", q: "Harstad+hurtigb%C3%A5tkai,+Harstad,+Norway" },
        { name: "Pirtûkxane & Mala Çandê", addr: "Havnegata 1, 9405 Harstad", tag: "Malbat", q: "Harstad+Kulturhus,+Havnegata+1,+Harstad" },
        { name: "Bysenteret & Amfi Kanebogen", addr: "Kanebogen / Sentrum, Harstad", tag: "Bazar & Erzanî", q: "AMFI+Kanebogen,+Harstad,+Norway" }
      ]
    },
    ur: {
      head: "⚡ فوری ہنگامی کارڈز DSB: 7 دن کا منصوبہ (آف لائن)",
      tabMaps: "🗺️ ہارسٹاڈ نقشہ",
      mapsHead: "سمارٹ ہارسٹاڈ کمیونٹی نقشہ لنکس",
      mapsIntro: "مرکز، میونسپلٹی، ہسپتال، بس ٹرمینل اور مارکیٹوں کے لیے ایک کلک پر محفوظ راستہ۔",
      btnGmaps: "Google Maps ↗",
      btnAmaps: "Apple Maps ↗",
      sms1412: "ہنگامی SMS",
      cards: [
        { ico: "💧", t: "پینے کا پانی", d: "فی فرد 20 لیٹر صاف پانی (7 دن کے لیے تقریباً 3 لیٹر روزانہ)۔" },
        { ico: "🔥", t: "حرارت اور روشنی", d: "گرم کپڑے، سلیپنگ بیگ، ٹارچ اور اضافی بیٹریاں۔" },
        { ico: "🥫", t: "7 دن کی خوراک", d: "خشک اور ڈبہ بند خوراک جو بجلی کے بغیر محفوظ رہے۔" },
        { ico: "🩹", t: "ادویات اور ابتدائی طبی امداد", d: "فرسٹ ایڈ کٹ، 7 دن کی ضروری دوائیں اور آیوڈین گولیاں۔" },
        { ico: "💳", t: "نقدی اور ادائیگی", d: "چھوٹے نوٹوں میں نقد رقم اور متبادل بینک کارڈ۔" },
        { ico: "📻", t: "ریڈیو اور پاور", d: "بیٹری والا DAB ریڈیو (NRK P1) اور چارج شدہ پاور بینک۔" }
      ],
      places: [
        { name: "نور کلچرل سینٹر ہارسٹاڈ", addr: "Strandgata 19, 9405 Harstad", tag: "مرکز اور مسجد", q: "Strandgata+19,+9405+Harstad,+Norway" },
        { name: "ہارسٹاڈ میونسپلٹی (Rådhuset)", addr: "Rikard Kaarbøs gate 2, 9405 Harstad", tag: "میونسپلٹی", q: "Harstad+R%C3%A5dhus,+Harstad,+Norway" },
        { name: "UNN ہارسٹاڈ ہسپتال", addr: "St. Olavs gate 70, 9406 Harstad", tag: "ہسپتال", q: "UNN+Harstad,+St.+Olavs+gate+70,+Harstad" },
        { name: "ہارسٹاڈ بس اور بوٹ ٹرمینل", addr: "Sjøgata 1, 9405 Harstad", tag: "ٹرانسپورٹ", q: "Harstad+hurtigb%C3%A5tkai,+Harstad,+Norway" },
        { name: "ہارسٹاڈ لائبریری اور کلچر ہاؤس", addr: "Havnegata 1, 9405 Harstad", tag: "خاندان اور ثقافت", q: "Harstad+Kulturhus,+Havnegata+1,+Harstad" },
        { name: "Bysenteret & Amfi Kanebogen", addr: "Kanebogen / Sentrum, Harstad", tag: "گروسری اور آفرز", q: "AMFI+Kanebogen,+Harstad,+Norway" }
      ]
    },
    fa: {
      head: "⚡ کارت‌های اضطراری سریع DSB: برنامه ۷ روزه (آفلاین)",
      tabMaps: "🗺️ نقشه هارستاد",
      mapsHead: "نقشه هوشمند مکان‌های کلیدی هارستاد",
      mapsIntro: "مسیریابی مستقیم با یک کلیک به مرکز، شهرداری، بیمارستان، پایانه اتوبوس و فروشگاه‌ها.",
      btnGmaps: "Google Maps ↗",
      btnAmaps: "Apple Maps ↗",
      sms1412: "پیامک اضطراری",
      cards: [
        { ico: "💧", t: "آب آشامیدنی", d: "۲۰ لیتر آب سالم برای هر نفر (حدود ۳ لیتر در روز برای ۷ روز)." },
        { ico: "🔥", t: "گرمایش و نور", d: "لباس گرم، کیسه خواب، چراغ قوه و باتری یدک." },
        { ico: "🥫", t: "غذای ۷ روزه", d: "غذاهای خشک و کنسروی قابل نگهداری بدون برق." },
        { ico: "🩹", t: "دارو و کمک‌های اولیه", d: "جعبه کمک‌های اولیه، داروهای ضروری ۷ روز و قرص ید." },
        { ico: "💳", t: "پول نقد و کارت", d: "مقداری پول نقد با اسکناس کوچک و کارت بانکی یدک." },
        { ico: "📻", t: "رادیو و پاوربانک", d: "رادیوی باتری‌خور DAB (NRK P1) و پاوربانک شارژشده." }
      ],
      places: [
        { name: "مرکز فرهنگی نور هارستاد", addr: "Strandgata 19, 9405 Harstad", tag: "مرکز و مسجد", q: "Strandgata+19,+9405+Harstad,+Norway" },
        { name: "شهرداری هارستاد (Rådhuset)", addr: "Rikard Kaarbøs gate 2, 9405 Harstad", tag: "شهرداری", q: "Harstad+R%C3%A5dhus,+Harstad,+Norway" },
        { name: "بیمارستان UNN هارستاد", addr: "St. Olavs gate 70, 9406 Harstad", tag: "بیمارستان", q: "UNN+Harstad,+St.+Olavs+gate+70,+Harstad" },
        { name: "پایانه اتوبوس و کشتی سریع هارستاد", addr: "Sjøgata 1, 9405 Harstad", tag: "حمل‌ونقل", q: "Harstad+hurtigb%C3%A5tkai,+Harstad,+Norway" },
        { name: "کتابخانه و خانه فرهنگ هارستاد", addr: "Havnegata 1, 9405 Harstad", tag: "خانواده و فرهنگ", q: "Harstad+Kulturhus,+Havnegata+1,+Harstad" },
        { name: "Bysenteret & Amfi Kanebogen", addr: "Kanebogen / Sentrum, Harstad", tag: "فروشگاه‌ها", q: "AMFI+Kanebogen,+Harstad,+Norway" }
      ]
    },
    ps: {
      head: "⚡ د DSB چټک بېړني کارتونه: د ۷ ورځو پلان (آفلاین)",
      tabMaps: "🗺️ د هارسټاډ نقشه",
      mapsHead: "د هارسټاډ د مهمو ځایونو نقشه",
      mapsIntro: "مرکز، ښاروالۍ، روغتون، بس ترمینل او پلورنځیو ته په یو کلیک خوندي لارښوونه.",
      btnGmaps: "Google Maps ↗",
      btnAmaps: "Apple Maps ↗",
      sms1412: "بېړنی SMS",
      cards: [
        { ico: "💧", t: "د څښاک اوبه", d: "د هر کس لپاره ۲۰ لیتره پاکې اوبه (د ۷ ورځو لپاره)." },
        { ico: "🔥", t: "تودوخه او رڼا", d: "تودې جامې، څراغ، بیټرۍ او خوندي تودوخه." },
        { ico: "🥫", t: "د ۷ ورځو خواړه", d: "وچ او قطۍ خواړه چې برېښنا ته اړتیا نه لري." },
        { ico: "🩹", t: "درمل او مرسته", d: "د لومړنۍ مرستې کڅوړه او د ۷ ورځو اړین درمل." },
        { ico: "💳", t: "نغدې پیسې او کارت", d: "لږې نغدې پیسې او اضافي بانکي کارتونه." },
        { ico: "📻", t: "راډیو او برېښنا", d: "په بیټرۍ چلېدونکې DAB راډیو (NRK P1) او پاوربانک." }
      ],
      places: [
        { name: "د هارسټاډ نور کلتوري مرکز", addr: "Strandgata 19, 9405 Harstad", tag: "مرکز او جومات", q: "Strandgata+19,+9405+Harstad,+Norway" },
        { name: "د هارسټاډ ښاروالي (Rådhuset)", addr: "Rikard Kaarbøs gate 2, 9405 Harstad", tag: "ښاروالي", q: "Harstad+R%C3%A5dhus,+Harstad,+Norway" },
        { name: "د UNN هارسټاډ روغتون", addr: "St. Olavs gate 70, 9406 Harstad", tag: "روغتون", q: "UNN+Harstad,+St.+Olavs+gate+70,+Harstad" },
        { name: "د بس او کښتۍ ترمینل", addr: "Sjøgata 1, 9405 Harstad", tag: "ترانسپورت", q: "Harstad+hurtigb%C3%A5tkai,+Harstad,+Norway" },
        { name: "کتابتون او کلتوري کور", addr: "Havnegata 1, 9405 Harstad", tag: "کورنۍ", q: "Harstad+Kulturhus,+Havnegata+1,+Harstad" },
        { name: "Bysenteret & Amfi Kanebogen", addr: "Kanebogen / Sentrum, Harstad", tag: "پلورنځي", q: "AMFI+Kanebogen,+Harstad,+Norway" }
      ]
    }
  };

  function renderHarstadGuideModal() {
    const body = document.getElementById("harstad-guide-body");
    if (!body) return;

    const cmsHg = getSiteCms();
    const ho = cmsHg.harstadOverrides || {};
    const gBase = HG_I18N[B.getLang()] || HG_I18N.nb;
    const g = mergeUiWithCms("harstadGuide", gBase);
    const ebBase = EGENBEREDSKAP_I18N[B.getLang()] || EGENBEREDSKAP_I18N.nb;
    const eb = {
      ...ebBase,
      tabLbl: cmsText("harstadGuide", "prepTabLbl", ebBase.tabLbl),
      title: cmsText("harstadGuide", "prepTitle", ebBase.title),
      summary: cmsText("harstadGuide", "prepSummary", ebBase.summary),
      note: cmsText("harstadGuide", "prepNote", ebBase.note)
    };
    const applyHgSectionOverrides = (arr, ovKey, cuKey) => {
      const ovMap = (ho && ho[ovKey]) || {};
      const built = (Array.isArray(arr) ? arr : [])
        .map((it, i) => ({ it, o: ovMap[String(i)] }))
        .filter(x => !(x.o && x.o.hidden))
        .map(({ it, o }) => o ? {
          ...it,
          badge: o.badge ? U.pickLang(o.badge, B.getLang()) : it.badge,
          title: o.title ? U.pickLang(o.title, B.getLang()) : it.title,
          desc: o.desc ? U.pickLang(o.desc, B.getLang()) : it.desc,
          url: o.url !== undefined ? o.url : it.url
        } : it);
      const cust = ((ho && Array.isArray(ho[cuKey])) ? ho[cuKey] : [])
        .filter(it => it && it.visible !== false)
        .map(it => ({
          badge: U.pickLang(it.badge, B.getLang()),
          title: U.pickLang(it.title, B.getLang()),
          desc: U.pickLang(it.desc, B.getLang()),
          url: it.url || ""
        }));
      return [...cust, ...built];
    };
    g.services = applyHgSectionOverrides(gBase.services, "servicesOverrides", "customServices");
    g.kids = applyHgSectionOverrides(gBase.kids, "kidsOverrides", "customKids");
    g.transport = applyHgSectionOverrides(gBase.transport, "transportOverrides", "customTransport");
    const hgVis = (S.get().visibility && S.get().visibility.harstadTabs) || {};
    const hgPlus = HG_PLUS_I18N[B.getLang()] || HG_PLUS_I18N.nb;
    const hgVisibleTabs = ["services", "newcomer", "rights", "kids", "leisure", "halal", "arctic", "transport", "preparedness"].filter(t => hgVis[t] !== false);
    if (hgVisibleTabs.length && !hgVisibleTabs.includes(B.getHarstadTab())) B.setHarstadTab(hgVisibleTabs[0]);
    const halalPlaces = ((S.get().settings && S.get().settings.halalPlaces) || []).filter(h => h && h.visible !== false);

    let tabContentHtml = "";
    if (B.getHarstadTab() === "services") {
      tabContentHtml = `
        <div class="hg-grid">
          ${g.services.map(item => `
            <div class="hg-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(item.title)}</h4>
                  <span class="hg-badge">${U.escapeHtml(item.badge)}</span>
                </div>
                <p class="nks-u-05">${U.escapeHtml(item.desc)}</p>
              </div>
              <a href="${safeHref(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm nks-u-11">${U.escapeHtml(g.openBtn)}</a>
            </div>
          `).join("")}
        </div>`;
    } else if (B.getHarstadTab() === "kids") {
      tabContentHtml = `
        <div class="hg-grid">
          ${g.kids.map(item => `
            <div class="hg-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(item.title)}</h4>
                  <span class="hg-badge ${item.green ? "is-green" : (item.gold ? "is-gold" : "")}">${U.escapeHtml(item.badge)}</span>
                </div>
                <p class="nks-u-05">${U.escapeHtml(item.desc)}</p>
              </div>
              ${item.modal
                ? `<button type="button" class="btn btn-gold btn-sm nks-u-11" data-modal="${item.modal}">${U.escapeHtml(g.quranBtn)}</button>`
                : `<a href="${safeHref(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm nks-u-11">${U.escapeHtml(g.openBtn)}</a>`}
            </div>
          `).join("")}
        </div>`;
    } else if (B.getHarstadTab() === "leisure") {
      const customLs = ((S.get().settings && S.get().settings.customLeisurePlaces) || []).filter(x => x && x.visible !== false);
      const lsOv = (ho && ho.leisureOverrides) || {};
      const mergedBuiltLs = HARSTAD_LEISURE_BUILTINS
        .filter(it => !(lsOv[it.id] && lsOv[it.id].hidden))
        .map(it => {
          const o = lsOv[it.id];
          return o ? { ...it, name: o.name || it.name, address: o.address !== undefined ? o.address : it.address, phone: o.phone !== undefined ? o.phone : it.phone, url: o.url !== undefined ? o.url : it.url, note: o.note ? { ...(it.note || {}), ...o.note } : it.note } : it;
        });
      const allLeisure = [...customLs, ...mergedBuiltLs];
      const filteredLs = allLeisure.filter(item => B.getHarstadFilter() === "all" || item.cat === B.getHarstadFilter());
      const catBadge = (c) => c === "beach" ? g.lsBeach : (c === "kids" ? g.lsKids : g.lsPark);
      const origin = getSiteOriginUrl();

      tabContentHtml = `
        <div class="alert-box alert-success nks-u-22">${U.escapeHtml(g.lsIntro)}</div>
        <div class="filter-pills nks-u-08">
          <button type="button" class="filter-pill ${B.getHarstadFilter() === "all" ? "active" : ""}" data-ls-filter="all">${U.escapeHtml(g.lsAll)} (${allLeisure.length})</button>
          <button type="button" class="filter-pill ${B.getHarstadFilter() === "park" ? "active" : ""}" data-ls-filter="park">${U.escapeHtml(g.lsPark)}</button>
          <button type="button" class="filter-pill ${B.getHarstadFilter() === "beach" ? "active" : ""}" data-ls-filter="beach">${U.escapeHtml(g.lsBeach)}</button>
          <button type="button" class="filter-pill ${B.getHarstadFilter() === "kids" ? "active" : ""}" data-ls-filter="kids">${U.escapeHtml(g.lsKids)}</button>
        </div>
        <div class="hg-grid">
          ${filteredLs.map(item => {
            const noteTxt = U.pickLang(item.note, B.getLang());
            const mapHref = item.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((item.name || "") + " Harstad")}`;
            const waMsg = [
              `${item.icon || "🏖️"} *${item.name}*`,
              item.address ? `📍 ${item.address}` : "",
              item.phone ? `📞 ${item.phone}` : "",
              noteTxt,
              `🗺️ ${mapHref}`,
              `🏛️ ${U.tMain("brandName")} – ${origin}`
            ].filter(Boolean).join("\n");
            return `
              <div class="hg-card">
                <div>
                  <div class="hg-card-head">
                    <h4>${U.escapeHtml(item.icon || "🌿")} ${U.escapeHtml(item.name)}</h4>
                    <span class="hg-badge ${item.cat === "beach" ? "is-gold" : "is-green"}">${U.escapeHtml(catBadge(item.cat))}</span>
                  </div>
                  ${item.address ? `<div style="font-size:0.78rem;font-weight:700;color:var(--andalus-royal);margin-top:4px;">📍 ${U.escapeHtml(item.address)}</div>` : ""}
                  ${item.phone ? `<div style="font-size:0.78rem;font-weight:700;color:var(--andalus-deep);margin-top:2px;">📞 <a href="tel:${U.escapeHtml(item.phone.replace(/\s+/g, ""))}" dir="ltr" style="direction:ltr;unicode-bidi:isolate;color:inherit;text-decoration:underline;">${U.escapeHtml(item.phone)}</a></div>` : ""}
                  <p class="nks-u-05">${U.escapeHtml(noteTxt)}</p>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                  <a href="${safeHref(mapHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(g.mapBtn)}</a>
                  ${item.url ? `<a href="${safeHref(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${U.escapeHtml(g.openBtn)}</a>` : ""}
                  <button type="button" class="btn-wa-share" data-wa-text="${U.escapeHtml(waMsg)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
                </div>
              </div>`;
          }).join("")}
        </div>`;
    } else if (B.getHarstadTab() === "halal") {
      tabContentHtml = `
        <div class="hg-grid">
          ${halalPlaces.map(h => {
            const tLbl = h.type === "restaurant" ? g.typeRes : (h.type === "other" ? g.typeOth : g.typeGro);
            const mapHref = h.mapsUrl || `https://www.google.com/maps/search/${encodeURIComponent((h.name || "") + " " + (h.address || "Harstad"))}`;
            return `
              <div class="hg-card">
                <div>
                  <div class="hg-card-head">
                    <h4>${U.escapeHtml(h.name)}</h4>
                    <span class="hg-badge is-green">${U.escapeHtml(tLbl)}</span>
                  </div>
                  ${h.address ? `<div style="font-size:0.79rem;font-weight:700;color:var(--andalus-royal);margin-top:4px;">📍 ${U.escapeHtml(h.address)}</div>` : ""}
                  <p class="nks-u-05">${U.escapeHtml(U.pickLang(h.note, B.getLang()))}</p>
                </div>
                <a href="${safeHref(mapHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm nks-u-11">${U.escapeHtml(g.mapBtn)}</a>
              </div>`;
          }).join("")}
        </div>
        <div class="alert-box alert-info" style="margin-top:12px;font-size:0.84rem;">${U.escapeHtml(g.halalTip)}</div>`;
    } else if (B.getHarstadTab() === "newcomer") {
      let ncSaved = {};
      try { ncSaved = JSON.parse(localStorage.getItem("nks_hg_newcomer_v1") || "{}"); } catch {}
      const doneCnt = (hgPlus.ncSteps || []).filter(st => ncSaved[st.id]).length;
      tabContentHtml = `
        <div class="alert-box alert-info nks-u-56">
          <strong>${U.escapeHtml(hgPlus.ncTitle)}</strong> (${doneCnt}/${(hgPlus.ncSteps || []).length})<br/>
          <span>${U.escapeHtml(hgPlus.ncSub)}</span>
        </div>
        <div class="hg-newcomer-list">
          ${(hgPlus.ncSteps || []).map(st => `
            <div class="hg-card hg-nc-card ${ncSaved[st.id] ? "is-done" : ""}">
              <label class="hg-nc-check">
                <input type="checkbox" class="hg-nc-chk" data-nc-id="${U.escapeHtml(st.id)}" ${ncSaved[st.id] ? "checked" : ""} />
                <div>
                  <h4 style="margin:0 0 4px;">${U.escapeHtml(st.t)}</h4>
                  <p style="margin:0;font-size:0.86rem;">${U.escapeHtml(st.d)}</p>
                </div>
              </label>
              ${st.url ? `<a href="${safeHref(st.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm nks-u-11">${U.escapeHtml(g.openBtn)}</a>` : ""}
            </div>`).join("")}
        </div>`;
    } else if (B.getHarstadTab() === "rights") {
      tabContentHtml = `
        <h4 class="nks-u-20">${U.escapeHtml(hgPlus.rtTitle)}</h4>
        <div class="hg-grid" style="margin-bottom:16px;">
          ${(hgPlus.rtCards || []).map(c => `
            <div class="hg-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(c.t)}</h4>
                  <span class="hg-badge is-gold">${U.escapeHtml(c.badge)}</span>
                </div>
                <p class="nks-u-05">${U.escapeHtml(c.d)}</p>
              </div>
            </div>`).join("")}
        </div>
        <h4 class="nks-u-20">${U.escapeHtml(hgPlus.rtLettersHead)}</h4>
        <div class="hg-letters-grid">
          <div class="hg-letter-card">
            <div class="hg-letter-head">
              <strong>${U.escapeHtml(hgPlus.rtL1Title)}</strong>
              <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(hgPlus.rtL1Text)}">${U.escapeHtml(hgPlus.rtCopyBtn)}</button>
            </div>
            <pre class="hg-letter-pre" dir="ltr">${U.escapeHtml(hgPlus.rtL1Text)}</pre>
          </div>
          <div class="hg-letter-card">
            <div class="hg-letter-head">
              <strong>${U.escapeHtml(hgPlus.rtL2Title)}</strong>
              <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(hgPlus.rtL2Text)}">${U.escapeHtml(hgPlus.rtCopyBtn)}</button>
            </div>
            <pre class="hg-letter-pre" dir="ltr">${U.escapeHtml(hgPlus.rtL2Text)}</pre>
          </div>
        </div>`;
    } else if (B.getHarstadTab() === "arctic") {
      tabContentHtml = `
        <h4 class="nks-u-20">${U.escapeHtml(hgPlus.arcTitle)}</h4>
        <div class="hg-grid nks-u-19">
          ${(hgPlus.arcCards || []).map(c => `
            <div class="hg-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(c.t)}</h4>
                  <span class="hg-badge is-green">${U.escapeHtml(c.badge)}</span>
                </div>
                <p class="nks-u-05">${U.escapeHtml(c.d)}</p>
              </div>
            </div>`).join("")}
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-hg-open-north-enc">${U.escapeHtml(hgPlus.arcEncBtn)}</button>`;
    } else if (B.getHarstadTab() === "preparedness") {
      const origin = getSiteOriginUrl();
      const dsbPdf = DSB_LOCAL_PDFS[B.getLang()] || DSB_LOCAL_PDFS.nb;
      const dsbDirectFullUrl = `${origin}${dsbPdf.path}`;
      const waPrepText = [
        `🛡️ *${eb.title}*`,
        eb.summary,
        "",
        ...eb.items,
        "",
        `📥 ${eb.cta}: ${dsbDirectFullUrl}`,
        `🏛️ ${U.tMain("brandName")} – ${origin}`
      ].join("\n");
      tabContentHtml = `
        <div class="hg-card hg-emergency-card" style="border:1.5px solid #c99738;background:linear-gradient(145deg,#fffdf8 0%,#f7f1e3 100%);">
          <div>
            <div class="hg-card-head">
              <h4 class="nks-heading-ico" style="font-size:1.05rem;">${nksIcoImg("dsb-shield", "nks-ico-inline")}<span>${U.escapeHtml(stripLeadingEmoji(eb.title))}</span></h4>
              <span class="hg-badge is-gold">${U.escapeHtml(eb.badge)}</span>
            </div>
            <p style="margin-top:8px;font-size:0.9rem;color:var(--ink);">${U.escapeHtml(eb.summary)}</p>
            <ul class="hg-checklist">
              ${eb.items.map(it => `<li>${U.escapeHtml(it)}</li>`).join("")}
            </ul>
            <p style="font-size:0.8rem;color:var(--ink-muted);margin-top:4px;">ℹ️ ${U.escapeHtml(eb.note)}</p>
          </div>
          <div class="hg-actions" style="margin-top:10px;padding-top:10px;border-top:1px dashed #dec07c;">
            <a href="${safeHref(dsbPdf.path)}" download="${U.escapeHtml(dsbPdf.filename)}" class="btn btn-primary btn-sm" aria-label="${U.escapeHtml(eb.cta)}">
              <img src="images/icon-bylaws.png?v=12.24" class="btn-ico-inline" alt="" width="18" height="18" loading="lazy" decoding="async" />
              <span>${U.escapeHtml(eb.cta)}</span>
            </a>
            <button type="button" class="btn-wa-share" data-wa-text="${U.escapeHtml(waPrepText)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
          </div>
        </div>
        <h4 class="hg-dsb-quick-head">${U.escapeHtml((DSB_QUICK_CARDS_9[B.getLang()] || DSB_QUICK_CARDS_9.nb).head)}</h4>
        <div class="hg-dsb-quick-grid">
          ${(DSB_QUICK_CARDS_9[B.getLang()] || DSB_QUICK_CARDS_9.nb).cards.map((c) => `
            <div class="hg-dsb-mini-card">
              <div class="hg-dsb-mini-top"><span aria-hidden="true">${c.ico}</span><strong>${U.escapeHtml(c.t)}</strong></div>
              <p>${U.escapeHtml(c.d)}</p>
            </div>`).join("")}
        </div>
        <h4 class="nks-u-62">${U.escapeHtml(g.emHead)}</h4>
        <div class="hg-emergency-strip">
          <a href="tel:110" class="hg-em-box"><span class="hg-em-num" dir="ltr">110</span><span class="hg-em-lbl">🚒 ${U.escapeHtml(g.emFire)}</span></a>
          <a href="tel:112" class="hg-em-box"><span class="hg-em-num" dir="ltr">112</span><span class="hg-em-lbl">🚓 ${U.escapeHtml(g.emPol)}</span></a>
          <a href="tel:113" class="hg-em-box"><span class="hg-em-num" dir="ltr">113</span><span class="hg-em-lbl">🚑 ${U.escapeHtml(g.emAmb)}</span></a>
          <a href="tel:116117" class="hg-em-box"><span class="hg-em-num" dir="ltr">116 117</span><span class="hg-em-lbl">🏥 ${U.escapeHtml(g.emLeg)}</span></a>
          <a href="tel:1412" class="hg-em-box"><span class="hg-em-num" dir="ltr">1412</span><span class="hg-em-lbl">💬 ${U.escapeHtml((DSB_QUICK_CARDS_9[B.getLang()] || DSB_QUICK_CARDS_9.nb).sms1412)}</span></a>
        </div>`;
    } else if (B.getHarstadTab() === "maps") {
      const mData = DSB_QUICK_CARDS_9[B.getLang()] || DSB_QUICK_CARDS_9.nb;
      tabContentHtml = `
        <div class="alert-box alert-info hg-maps-intro"><strong>🗺️ ${U.escapeHtml(mData.mapsHead)}</strong><p>${U.escapeHtml(mData.mapsIntro)}</p></div>
        <div class="hg-grid">
          ${mData.places.map((pl) => `
            <div class="hg-card hg-map-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(pl.name)}</h4>
                  <span class="hg-badge is-gold">${U.escapeHtml(pl.tag)}</span>
                </div>
                <p class="hg-map-addr"><bdi dir="ltr" class="nks-ltr-iso">${U.escapeHtml(pl.addr)}</bdi></p>
              </div>
              <div class="hg-map-actions">
                <a href="https://www.google.com/maps/search/?api=1&amp;query=${pl.q}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn btn-primary btn-sm">${U.escapeHtml(mData.btnGmaps)}</a>
                <a href="https://maps.apple.com/?q=${pl.q}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn btn-outline btn-sm">${U.escapeHtml(mData.btnAmaps)}</a>
              </div>
            </div>`).join("")}
        </div>`;
    } else {
      tabContentHtml = `
        <div class="hg-grid">
          ${g.transport.map(item => `
            <div class="hg-card">
              <div>
                <div class="hg-card-head">
                  <h4>${U.escapeHtml(item.title)}</h4>
                  <span class="hg-badge">${U.escapeHtml(item.badge)}</span>
                </div>
                <p style="margin-top:6px;white-space:pre-line;">${U.escapeHtml(item.desc)}</p>
              </div>
              ${item.url ? `<a href="${safeHref(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm nks-u-11">${U.escapeHtml(g.openBtn)}</a>` : ""}
            </div>
          `).join("")}
        </div>
        <h4 class="nks-u-62">${U.escapeHtml(g.emHead)}</h4>
        <div class="hg-emergency-strip">
          <div class="hg-em-box"><span class="hg-em-num">110</span><span class="hg-em-lbl">🚒 ${U.escapeHtml(g.emFire)}</span></div>
          <div class="hg-em-box"><span class="hg-em-num">112</span><span class="hg-em-lbl">🚓 ${U.escapeHtml(g.emPol)}</span></div>
          <div class="hg-em-box"><span class="hg-em-num">113</span><span class="hg-em-lbl">🚑 ${U.escapeHtml(g.emAmb)}</span></div>
          <div class="hg-em-box"><span class="hg-em-num">116 117</span><span class="hg-em-lbl">🏥 ${U.escapeHtml(g.emLeg)}</span></div>
        </div>`;
    }



    body.innerHTML = `
      <p class="alert-box alert-info nks-u-63">${U.escapeHtml(g.intro)}</p>
      <div class="admin-tabs">
        ${hgVis.services !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${B.getHarstadTab() === "services" ? "active" : ""}" data-hg-tab="services">${nksIcoImg("about", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(g.tServ))}</span></button>` : ""}
        ${hgVis.newcomer !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${B.getHarstadTab() === "newcomer" ? "active" : ""}" data-hg-tab="newcomer">${nksIcoImg("harstad-guide", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(hgPlus.tNewcomer))}</span></button>` : ""}
        ${hgVis.rights !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${B.getHarstadTab() === "rights" ? "active" : ""}" data-hg-tab="rights">${nksIcoImg("bylaws", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(hgPlus.tRights))}</span></button>` : ""}
        ${hgVis.kids !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${B.getHarstadTab() === "kids" ? "active" : ""}" data-hg-tab="kids">${nksIcoImg("kids-edu", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(g.tKids))}</span></button>` : ""}
        ${hgVis.leisure !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${B.getHarstadTab() === "leisure" ? "active" : ""}" data-hg-tab="leisure">${nksIcoImg("family", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(g.tLeisure))}</span></button>` : ""}
        ${hgVis.halal !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${B.getHarstadTab() === "halal" ? "active" : ""}" data-hg-tab="halal">${nksIcoImg("halal", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(g.tHalal))}</span></button>` : ""}
        ${hgVis.arctic !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${B.getHarstadTab() === "arctic" ? "active" : ""}" data-hg-tab="arctic">${nksIcoImg("north-norway", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(hgPlus.tArctic))}</span></button>` : ""}
        ${hgVis.transport !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${B.getHarstadTab() === "transport" ? "active" : ""}" data-hg-tab="transport">${nksIcoImg("fuel", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(g.tTrans))}</span></button>` : ""}
        ${hgVis.preparedness !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${B.getHarstadTab() === "preparedness" ? "active" : ""}" data-hg-tab="preparedness">${nksIcoImg("dsb-shield", "hg-tab-ico")}<span>${U.escapeHtml(stripLeadingEmoji(eb.tabLbl))}</span></button>` : ""}
        ${hgVis.maps !== false ? `<button type="button" class="admin-tab-btn admin-tab-ico ${B.getHarstadTab() === "maps" ? "active" : ""}" data-hg-tab="maps"><span aria-hidden="true">🗺️</span><span>${U.escapeHtml(stripLeadingEmoji((DSB_QUICK_CARDS_9[B.getLang()] || DSB_QUICK_CARDS_9.nb).tabMaps))}</span></button>` : ""}
      </div>
      ${tabContentHtml}
      <div class="hg-quick-dial-bar">
        <div class="hg-quick-dial-head">${U.escapeHtml(hgPlus.emQuickHead)}</div>
        <div class="hg-quick-dial-grid">
          <a href="tel:110" class="hg-dial-pill is-em"><span dir="ltr">110</span><small>${U.escapeHtml(g.emFire)}</small></a>
          <a href="tel:112" class="hg-dial-pill is-em"><span dir="ltr">112</span><small>${U.escapeHtml(g.emPol)}</small></a>
          <a href="tel:113" class="hg-dial-pill is-em"><span dir="ltr">113</span><small>${U.escapeHtml(g.emAmb)}</small></a>
          <a href="tel:116117" class="hg-dial-pill is-med"><span dir="ltr">116 117</span><small>${U.escapeHtml(g.emLeg)}</small></a>
          <a href="tel:1412" class="hg-dial-pill is-med"><span dir="ltr">1412</span><small>${U.escapeHtml((DSB_QUICK_CARDS_9[B.getLang()] || DSB_QUICK_CARDS_9.nb).sms1412)}</small></a>
          <a href="tel:+4777026000" class="hg-dial-pill"><span dir="ltr">77 02 60 00</span><small>${U.escapeHtml(hgPlus.emKommune)}</small></a>
        </div>
      </div>
    `;

    body.querySelectorAll(".hg-nc-chk").forEach(chk => {
      chk.addEventListener("change", () => {
        let cur = {};
        try { cur = JSON.parse(localStorage.getItem("nks_hg_newcomer_v1") || "{}"); } catch {}
        cur[chk.dataset.ncId] = chk.checked;
        try { localStorage.setItem("nks_hg_newcomer_v1", JSON.stringify(cur)); } catch {}
        renderHarstadGuideModal();
      });
    });
    const openNorthBtn = document.getElementById("btn-hg-open-north-enc");
    if (openNorthBtn) {
      openNorthBtn.addEventListener("click", () => {
        closeModal(document.getElementById("modal-harstad-guide"));
        B.openEncNorthNorway();
      });
    }
  }


  window.__NKS_MOD_HARSTAD = {
    render: renderHarstadGuideModal,
    getCatalog: (l) => ({
      harstadGuide: HG_I18N[l] || HG_I18N.nb,
      egenberedskap: EGENBEREDSKAP_I18N[l] || EGENBEREDSKAP_I18N.nb,
      leisureBuiltins: HARSTAD_LEISURE_BUILTINS
    })
  };
})();
