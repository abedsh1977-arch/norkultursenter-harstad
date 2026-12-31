/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY STATIC DEFAULTS SEED (v12.82)
   - Loaded strictly on-demand when opening secondary modals or Admin Panel (0 KB boot!)
   ========================================================================== */
(function () {
  const DEFAULT_DONATION_CAMPAIGNS = [
    {
      id: "dc_building",
      active: true,
      targetNok: 150000,
      raisedNok: 62500,
      vippsCode: "",
      title: {
        nb: "Vedlikehold & utvikling av senterbygget",
        en: "Center Maintenance & Building Upgrades",
        ar: "صيانة وتطوير مقر المركز (Strandgata 19)",
        ur: "مرکز کی مرمت اور ترقیاتی منصوبہ",
        fa: "نگهداری و بازسازی مقر مرکز (Strandgata 19)",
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
      id: "hl_heria",
      type: "grocery",
      visible: true,
      name: "Heria butikk",
      address: "Havnegata 20, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Havnegata+20%2C+9405+Harstad",
      note: {
        nb: "Tradisjonell etiopisk og eritreisk dagligvarebutikk i Harstad sentrum med utvalgte halal-varer, krydder, korn og internasjonale matvarer. Tlf: +47 96 73 05 76.",
        en: "Traditional Ethiopian & Eritrean grocery store in central Harstad offering selected halal goods, spices, grains, and international groceries. Phone: +47 96 73 05 76.",
        ar: "متجر بقالة تقليدي (إثيوبي وإريتري) في وسط هارستاد يوفّر منتجات حلال مختارة، بهارات، حبوب ومواد غذائية دولية. الهاتف: 76 05 73 96 47+.",
        ur: "ہارسٹاڈ سینٹر میں روایتی ایتھوپین اور اریٹیرین گروسری اسٹور جہاں منتخب حلال اشیاء، مصالحے اور بین الاقوامی غذائی سامان دستیاب ہے۔ فون: +47 96 73 05 76۔",
        fa: "فروشگاه سنتی اتیوپیایی و اریتره‌ای در مرکز هارستاد با محصولات حلال منتخب، ادویه، غلات و مواد غذایی بین‌المللی. تیلفون: +47 96 73 05 76.",
        ps: "د هارسټاد په مرکز کې دودیز ایتوپیايي او اریتریايي خوراکي پلورنځی چې غوره حلال توکي، مصالحې او نړیوال خوراکي توکي لري. ټیلیفون: +47 96 73 05 76.",
        so: "Dukaan raashin dhaqameed (Itoobiyaan & Ereteriyaan) oo ku yaalla bartamaha Harstad oo laga helo alaabooyin xalaal ah, xawaash iyo raashin caalami ah. Tel: +47 96 73 05 76.",
        tr: "Harstad merkezde seçili helal ürünler, baharat, bakliyat ve uluslararası gıdalar sunan geleneksel Etiyopya ve Eritre marketi. Tel: +47 96 73 05 76.",
        ku: "Firoşgeha xwarinên kevneşopî yên Etiyopî û Erîtreyî li navenda Harstadê bi berhemên helal, biharat û xwarinên navneteweyî. Tel: +47 96 73 05 76."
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

  const DEFAULT_MOSQUE_RENOVATION = {
    visionIntro: {
      nb: "Målet med helhetsoppgraderingen av Nor Kultursenter (Strandgata 19) er å forvandle bygget til en moderne, energieffektiv, trygg og fullstendig tilrettelagt moské og kultursenter for alle generasjoner – med respekt for byggets historiske arkitektur i Harstad sentrum.",
      en: "The goal of the comprehensive renovation of Nor Kultursenter (Strandgata 19) is to transform the building into a modern, energy-efficient, safe, and fully accessible mosque and community center for all generations, while honoring its historic character in central Harstad.",
      ar: "تهدف خطة الصيانة والتطوير الشاملة لمقر مركز نور الثقافي ومسجده في هارستاد (Strandgata 19) إلى تحويل المبنى بالكامل إلى مسجد ومركز ثقافي عصري، دافئ، موفّر للطاقة، وآمن ومُهيّأ لجميع الأجيال وذوي الاحتياجات الخاصة، مع الحفاظ على الطابع التاريخي العريق للمبنى في قلب المدينة.",
      ur: "نور کلچرل سینٹر (Strandgata 19) کی جامع مرمت و تزئین کا مقصد اس عمارت کو تمام نسلوں کے لیے ایک جدید، محفوظ، گرم اور توانائی بچانے والی مسجد اور کمیونٹی سینٹر میں تبدیل کرنا ہے۔",
      fa: "هدف از بازسازی کامل مرکز فرهنگی نور (Strandgata 19) تبدیل این ساختمان تاریخی به مسجدی مدرن، گرم، ایمن، کم‌مصرف و مجهز برای همه نسل‌هاست.",
      ps: "د هارسټاد نور کلتوري مرکز (Strandgata 19) د بشپړې بیارغونې موخه دا ده چې دا تاریخي ودانۍ د ټولو نسلونو لپاره پر عصري، ګرم، خوندي او معیاري جومات او مرکز بدله شي.",
      so: "Ujeeddada dayactirka guud ee Nor Kultursenter (Strandgata 19) waa in dhismaha loo beddelo masjid casri ah, diirran, ammaan ah oo u adeega dhammaan jiilasha bulshada Harstad.",
      tr: "Nor Kultursenter'ın (Strandgata 19) kapsamlı bakım ve yenileme projesinin amacı, tarihî dokuyu koruyarak binayı tüm nesiller için modern, enerji verimli, güvenli ve engelsiz bir cami ve kültür merkezine dönüştürmektir.",
      ku: "Armanca nûjenkirin û parastina giştî ya Nor Kultursenter (Strandgata 19) ew e ku avahî bibe mizgeft û navendeke çandî ya nûjen, germ, ewle û guncav ji bo hemû nifşan."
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
      nb: "Den utvendige planen ivaretar byggets verneverdige nordnorske uttrykk samtidig som klimaskallet oppgraderes for arktisk klima: rehabilitert fasade og taktekking, etterisolering og energieffektive vinduer, varmepumper, tydelig og verdig NKS-skilting med varm inngangsbelysning, universelt utformet inngangsparti (rampe), samt ryddig parkering og sykkel-/barnevognsone.",
      en: "The exterior plan preserves the building's historic Northern Norwegian character while upgrading the building envelope for the Arctic climate: restored facade and roof, thermal insulation and energy-efficient windows, heat pumps, dignified NKS signage with warm entrance lighting, step-free accessible ramp, and organized parking plus stroller/bike bay.",
      ar: "يحافظ المخطط الخارجي على الطابع المعماري التاريخي الأصيل لمبنى المركز في هارستاد مع تطويره بالكامل لمواجهة مناخ شمال النرويج: ترميم الواجهة الخارجية والأسقف وتصريف الثلوج والأمطار، العزل الحراري وتحديث النوافذ ومضخات التدفئة الموفّرة للطاقة، تركيب لوحة تعريفية رسمية أنيقة للمركز مع إضاءة دافئة للمداخل، وتوفير منحدر ميسّر لذوي الاحتياجات الخاصة وعربات الأطفال مع تنظيم المواقف ومدخل الدراجات.",
      ur: "بیرونی منصوبے کے تحت عمارت کی تاریخی شکل برقرار رکھتے ہوئے چھت اور دیواروں کی تھرمل انسولیشن، جدید ہیٹ پمپ، خوبصورت سائن بورڈ، معذور افراد کے لیے ریمپ اور منظم پارکنگ تیار کی جائے گی۔",
      fa: "طرح بیرونی ضمن حفظ نمای تاریخی ساختمان، شامل ترمیم سقف و نما، عایق حرارتی و پمپ‌های گرمایش کم‌مصرف، تابلوی رسمی زیبا، رمپ دسترس‌پذیر برای ویلچر و پارکینگ منظم است.",
      ps: "بهرنی پلان د ودانۍ د تاریخي بڼې په ساتلو سره د بام او بهرنۍ برخې ترمیم، د تودوخې عایق او نوي هیټ پمپونه، ښکلې لوحه، د ویلچر لپاره لاره او منظم پارکینګ رانغاړي.",
      so: "Qorshaha dibadda wuxuu ilaalinayaa bilicda taariikhiga ah ee dhismaha iyadoo la cusboonaysiinayo saqafka, kulayl-xajinta (isolering), calaamadda xarunta, jidka curyaamiinta iyo baarkinka.",
      tr: "Dış mekân planı, binanın tarihî Kuzey Norveç dokusunu korurken binayı Arktik iklime hazırlar: çatı ve cephe restorasyonu, ısı yalıtımı, enerji verimli pencereler ve ısı pompaları, şık NKS tabelası, engelsiz giriş rampası ve düzenli otopark alanı.",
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

  const DEFAULT_ANNUAL_ARCHIVE = [
    {
      id: "aa_2026_report",
      year: 2026,
      category: "annual_report",
      date: "2026-12-14",
      pdfUrl: "",
      pdfName: "",
      visible: true,
      title: {
        nb: "Årsrapport 2026 – Aktiviteter, fellesskap & måloppnåelse",
        en: "Annual Report 2026 – Activities, Community & Outcomes",
        ar: "التقرير السنوي لعام 2026 — الأنشطة والبرامج وإنجازات المركز",
        ur: "سالانہ رپورٹ 2026 – سرگرمیاں اور کامیابیاں",
        fa: "گزارش سالانه ۲۰۲۶ – فعالیت‌ها و دستاوردهای مرکز",
        ps: "د ۲۰۲۶ کلنی راپور – فعالیتونه او لاسته راوړنې",
        so: "Warbixinta Sannadlaha 2026 – Hawlaha & Guulaha",
        tr: "2026 Yıllık Faaliyet Raporu – Etkinlikler ve Hedefler",
        ku: "Rapora Salane ya 2026 – Çalakî û Serkeftin"
      },
      summary: {
        nb: "Samlet årsberetning for Nor Kultursenter (Org.nr. 995 361 485): barne- og ungdomsarbeid, Koranskolen, integrering og lokal samfunnsinnsats.",
        en: "Comprehensive annual activity report for Nor Kultursenter (Org. no. 995 361 485): youth programs, Quran School, integration, and community work.",
        ar: "التقرير السنوي الشامل لمركز نور الثقافي بهارستاد (Org.nr. \u2066995 361 485\u2069): برامج الأطفال والشباب، مدرسة القرآن، الاندماج، والعمل التطوعي والمجتمعي.",
        ur: "نور کلچرل سینٹر کی سالانہ کارکردگی، قرآن اسکول، نوجوانوں اور سماجی سرگرمیوں کا خلاصہ۔",
        fa: "گزارش جامع سالانه مرکز فرهنگی نور شامل مکتب قرآن، جوانان، ادغام و فعالیت‌های اجتماعی.",
        ps: "د هارسټاد نور کلتوري مرکز کلنی راپور چې د قرآن مدرسه، ځوانان او ټولنیز فعالیتونه رانغاړي.",
        so: "Warbixinta guud ee sannadka ee Nor Kultursenter: Dugsiga Quraanka, dhallinyarada iyo is-dhexgalka.",
        tr: "Nor Kultursenter (Org.nr. 995 361 485) yıllık faaliyet özeti: Kur'an Okulu, gençlik, uyum ve topluluk çalışmaları.",
        ku: "Rapora giştî ya salane ya Nor Kultursenter: Dibistana Quranê, ciwan û çalakiyên civakî."
      }
    },
    {
      id: "aa_2026_ga",
      year: 2026,
      category: "general_assembly",
      date: "2026-12-06",
      pdfUrl: "",
      pdfName: "",
      visible: true,
      title: {
        nb: "Protokoll fra generalforsamling 2026 (inkl. vedtatte vedtekter)",
        en: "General Assembly Minutes 2026 (incl. Adopted Bylaws)",
        ar: "محضر اجتماع الجمعية العمومية لعام 2026 (واعتماد النظام الأساسي)",
        ur: "جنرل اسمبلی اجلاس 2026 کی کارروائی (اور منظور شدہ آئین)",
        fa: "صورت‌جلسه مجمع عمومی ۲۰۲۶ (شامل تصویب اساسنامه)",
        ps: "د ۲۰۲۶ عمومي غونډې راپور (د اساسنامې تصویب)",
        so: "Hadalka Golaha Guud 2026 (iyo xeerarka la ansixiyay)",
        tr: "2026 Genel Kurul Tutanağı (Kabul Edilen Tüzük Dahil)",
        ku: "Protokola Civata Giştî ya 2026 (bi Rêziknameya Pejirandî)"
      },
      summary: {
        nb: "Godkjent protokoll fra generalforsamlingen den 06.12.2026 med vedtak, styrevalg og oppdaterte vedtekter.",
        en: "Signed minutes from the General Assembly held on 06.12.2026 covering resolutions, board elections, and updated bylaws.",
        ar: "المحضر المعتمد لاجتماع الجمعية العمومية بتاريخ 06.12.2026 متضمناً القرارات وانتخاب المجلس واعتماد النظام الأساسي المحدّث.",
        ur: "06.12.2026 کے جنرل اسمبلی اجلاس کے فیصلے، بورڈ انتخابات اور تازہ آئین کی منظوری۔",
        fa: "صورت‌جلسه رسمی مجمع عمومی مورخ 06.12.2026 شامل مصوبات، انتخابات هیئت مدیره و اساسنامه.",
        ps: "د 06.12.2026 عمومي غونډې رسمي راپور، پریکړې، د پلاوي ټاکنه او اساسنامه.",
        so: "Qoraalka rasmiga ah ee Golaha Guud 06.12.2026, go'aannada iyo doorashada guddiga.",
        tr: "06.12.2026 tarihli Genel Kurul kararları, yönetim kurulu seçimi ve güncellenen tüzük tutanağı.",
        ku: "Protokola fermî ya Civata Giştî ya 06.12.2026 bi biryar û hilbijartina desteyê."
      }
    },
    {
      id: "aa_2025_fin",
      year: 2025,
      category: "financial",
      date: "2026-02-15",
      pdfUrl: "",
      pdfName: "",
      visible: true,
      title: {
        nb: "Årsregnskap & revisjonsberetning 2025",
        en: "Annual Financial Statement & Audit Report 2025",
        ar: "التقرير المالي السنوي وتقرير المراجعة لعام 2025",
        ur: "سالانہ مالیاتی گوشوارہ اور آڈٹ رپورٹ 2025",
        fa: "صورت‌های مالی سالانه و گزارش تفتیش ۲۰۲۵",
        ps: "د ۲۰۲۵ کلنی مالي راپور او د پلټنې سند",
        so: "Xisaab-xirka Sannadlaha & Hanti-dhawrka 2025",
        tr: "2025 Yıllık Mali Tablo ve Denetim Raporu",
        ku: "Hesabê Darayî yê Salane û Rapora Venêrînê 2025"
      },
      summary: {
        nb: "Fullstendig oversikt over inntekter, drift, offentlige tilskudd, gaver og revisorgodkjent regnskap for regnskapsåret 2025.",
        en: "Transparent overview of revenues, operating expenses, public grants, donations, and audited accounts for fiscal year 2025.",
        ar: "عرض شفاف للإيرادات والمصروفات التشغيلية والدعم الحكومي والتبرعات والحسابات الختامية المدقَّقة للسنة المالية 2025.",
        ur: "2025 کے مالی سال کی آمدنی، اخراجات، سرکاری گرانٹس اور عطیات کا شفاف آڈٹ شدہ ریکارڈ۔",
        fa: "نمای شفاف عواید، مصارف، کمک‌های دولتی، اعانات و حساب‌های بررسی‌شده سال مالی ۲۰۲۵.",
        ps: "د ۲۰۲۵ مالي کال د عوایدو، لګښتونو، دولتي مرستو او بسپنو روڼ او تفتیش شوی راپور.",
        so: "Faahfaahin hufan oo ku saabsan dakhliga, kharashaadka, deeqaha iyo xisaab-xirka 2025.",
        tr: "2025 mali yılı gelirler, giderler, kamu destekleri, bağışlar ve denetlenmiş hesap özeti.",
        ku: "Dîmena zelal a dahat, lêçûn, piştgiriya giştî û hesabên venêrî yên sala 2025."
      }
    }
  ];

  const DEFAULT_BOARD_COMMITTEES = [{"key": "tech", "num": 1, "iconKey": "mosque", "name": {"nb": "Teknisk- og vedlikeholdskomité", "en": "Technical & Maintenance Committee", "ar": "اللجنة الفنية والصيانة", "so": "Guddiga Farsamada iyo Dayactirka", "tr": "Teknik ve Bakım Komitesi", "ku": "Komîteya Teknîkî û Çêkirinê", "ur": "تکنیکی اور مرمت کمیٹی", "fa": "کمیته فنی و نگهداری", "ps": "تخنیکي او د ساتنې کمېټه"}, "leadTitle": {"nb": "Ansvarlig for teknisk- og vedlikeholdskomité", "en": "Lead — Technical & Maintenance Committee", "ar": "مشرف اللجنة الفنية والصيانة", "so": "Madaxa Guddiga Farsamada iyo Dayactirka", "tr": "Teknik ve Bakım Komitesi Sorumlusu", "ku": "Berpirsê Komîteya Teknîkî û Çêkirinê", "ur": "نگرانِ تکنیکی اور مرمت کمیٹی", "fa": "مسئول کمیته فنی و نگهداری", "ps": "د تخنیکي او ساتنې کمېټې مسؤل"}, "roleBadge": {"nb": "Styremedlem • Komité 1 (Teknisk & vedlikehold)", "en": "Board Member • Committee 1 (Technical)", "ar": "عضو مجلس الإدارة • اللجنة 1 (الفنية والصيانة)", "so": "Xubin Guddi • Guddiga 1 (Farsamada)", "tr": "Yönetim Kurulu Üyesi • 1. Komite (Teknik)", "ku": "Endamê Desteyê • Komîteya 1 (Teknîkî)", "ur": "رکنِ بورڈ • کمیٹی 1 (تکنیکی و مرمت)", "fa": "عضو هیئت مدیره • کمیته ۱ (فنی و نگهداری)", "ps": "د پلاوي غړی • لومړۍ کمېټه (تخنیکي)"}, "tasks": {"nb": "Følge opp takreparasjon og bygningsforsikring, utbedre det som kan gjøres i 1. etasje etter moskeens planløsning, følge opp Harstad kommune (brukstillatelse) og anbud, samt organisere faglært dugnad blant medlemmer (tømrere, elektrikere, malere m.m.) for å spare kostnader.", "en": "Oversee roof leak repairs and building insurance, complete feasible upgrades on the ground floor per the mosque plan, follow up with Harstad municipality (occupancy permit) and contractor bids, and organize skilled volunteer work (dugnad) among members (carpenters, electricians, painters, etc.) to reduce costs.", "ar": "متابعة إصلاح تسريب السقف وإبرام اتفاقية التأمين، واستكمال إصلاح ما يمكن إنجازه في الدور الأرضي وفق تخطيط المسجد، ومتابعة التراخيص (بلدية هارستاد وNorconsult) وعروض المقاولين، وتنظيم التطوع الحرفي (Dugnad) من أصحاب المهن (نجارة، كهرباء، دهان، بناء) لتقليل التكاليف.", "so": "La socoshada dayactirka saqafka iyo caymiska dhismaha, dhammaystirka waxa laga qaban karo dabaqa hoose ee masjidka, la xiriirka degmada Harstad (ruqsadda isticmaalka) iyo qandaraasyada, iyo abaabulka shaqada iskaa-wax-u-qabso (dugnad) ee xirfadlayaasha xubnaha ah.", "tr": "Çatı sızıntısı onarımı ve bina sigortasını takip etmek, cami planına göre zemin katta yapılabilecek iyileştirmeleri tamamlamak, Harstad belediyesi (kullanım izni) ve müteahhit tekliflerini izlemek, maliyetleri azaltmak için üyeler arasında mesleki gönüllü çalışma (dugnad) organize etmek.", "ku": "Şopandina çêkirina banê û bîmeya avahiyê, temamkirina karên qata yekem li gorî plana mizgeftê, şopandina destûrnameyê bi şaredariya Harstadê re û rêxistinkirina xebata dilxwazî ya pîşeyî (dugnad) di nav endaman de.", "ur": "چھت کے رساؤ کی مرمت اور عمارت کی انشورنس کی نگرانی، مسجد کے منصوبے کے مطابق گراؤنڈ فلور کی ممکنہ اصلاحات، ہارسٹاڈ میونسپلٹی سے اجازت نامے اور ٹھیکیداروں کے معاہدوں کی پیروی، اور اخراجات کم کرنے کے لیے ماہر ارکان کے ساتھ رضاکارانہ کام (Dugnad) کا اہتمام۔", "fa": "پیگیری تعمیر نشتی سقف و بیمه ساختمان، تکمیل اصلاحات ممکن در طبقه همکف مطابق نقشه مسجد، پیگیری مجوز استفاده از شهرداری هارستاد و پیشنهاد پیمانکاران، و سازماندهی کار داوطلبانه تخصصی (Dugnad) میان اعضا برای کاهش هزینه‌ها.", "ps": "د چت د څڅېدو ترمیم او د ودانۍ بیمه تعقیبول، د جومات د پلان له مخې په لومړي پوړ کې ممکنه اصلاحات بشپړول، له هارسټاد ښاروالۍ سره د جواز او قراردادونو تعقیب، او د لګښتونو کمولو لپاره د مسلکي غړو رضاکارانه کار (Dugnad) تنظیمول."}}, {"key": "projects", "num": 2, "iconKey": "zakat", "name": {"nb": "Prosjekt- og finansieringskomité", "en": "Projects & Funding Committee", "ar": "لجنة المشاريع وتنمية الموارد", "so": "Guddiga Mashaariicda iyo Maalgelinta", "tr": "Projeler ve Kaynak Geliştirme Komitesi", "ku": "Komîteya Projeyan û Fînansekirinê", "ur": "منصوبہ جات اور وسائل کی ترقی کمیٹی", "fa": "کمیته پروژه‌ها و تأمین منابع", "ps": "د پروژو او سرچینو پراختیا کمېټه"}, "leadTitle": {"nb": "Ansvarlig for prosjekt- og finansieringskomité", "en": "Lead — Projects & Funding Committee", "ar": "مشرف لجنة المشاريع وتنمية الموارد", "so": "Madaxa Guddiga Mashaariicda iyo Maalgelinta", "tr": "Projeler ve Kaynak Geliştirme Komitesi Sorumlusu", "ku": "Berpirsê Komîteya Projeyan û Fînansekirinê", "ur": "نگرانِ منصوبہ جات اور وسائل کمیٹی", "fa": "مسئول کمیته پروژه‌ها و تأمین منابع", "ps": "د پروژو او سرچینو کمېټې مسؤل"}, "roleBadge": {"nb": "Styremedlem • Komité 2 (Prosjekt & finansiering)", "en": "Board Member • Committee 2 (Projects & Funding)", "ar": "عضو مجلس الإدارة • اللجنة 2 (المشاريع والموارد)", "so": "Xubin Guddi • Guddiga 2 (Mashaariicda)", "tr": "Yönetim Kurulu Üyesi • 2. Komite (Projeler)", "ku": "Endamê Desteyê • Komîteya 2 (Projeyan)", "ur": "رکنِ بورڈ • کمیٹی 2 (منصوبہ جات و وسائل)", "fa": "عضو هیئت مدیره • کمیته ۲ (پروژه‌ها و منابع)", "ps": "د پلاوي غړی • دویمه کمېټه (پروژې او سرچینې)"}, "tasks": {"nb": "Søke tilskudd fra Kulturminnefondet, Troms fylkeskommune, Samfunnsløftet, IMDi, BUFDIR og kommunen; kontakte godkjente støtteorganisasjoner i tråd med trossamfunnsloven og følge opp regnskapskontoen for solidaritetsfondet.", "en": "Apply for public grants from Kulturminnefondet, Troms County Council, Samfunnsløftet, IMDi, BUFDIR, and Harstad municipality; liaise with legally approved support organizations and oversee the separate accounting for the Solidarity Fund.", "ar": "تقديم طلبات المنح لصندوق التراث (Kulturminnefondet)، ومقاطعة ترومس، وSamfunnsløftet، وIMDi، وBUFDIR، والبلدية، والتواصل مع المنظمات المعتمدة قانونياً، والإشراف المالي على حساب صندوق التكافل.", "so": "Codsashada deeqaha Kulturminnefondet, gobolka Troms, Samfunnsløftet, IMDi, BUFDIR iyo degmada; la xiriirka hay'adaha taageerada ee sharciga ah iyo la socoshada xisaabta sanduuqa iskaashiga.", "tr": "Kulturminnefondet, Troms İl Belediyesi, Samfunnsløftet, IMDi, BUFDIR ve belediyeden hibe başvuruları yapmak; yasal onaylı destek kuruluşlarıyla iletişim kurmak ve dayanışma fonu hesabının mali takibini yürütmek.", "ku": "Serlêdana alîkariyan ji Kulturminnefondet, parêzgeha Tromsê, Samfunnsløftet, IMDi, BUFDIR û şaredariyê; têkilî bi saziyên piştgiriyê yên qanûnî re û çavdêriya darayî ya hesabê fona hevkariyê.", "ur": "Kulturminnefondet، ٹرومس کاؤنٹی، Samfunnsløftet، IMDi، BUFDIR اور میونسپلٹی سے گرانٹس کے لیے درخواستیں دینا، قانونی طور پر منظور شدہ معاون اداروں سے رابطہ رکھنا، اور تکافل فنڈ کے الگ اکاؤنٹ کی مالی نگرانی۔", "fa": "ارسال درخواست کمک‌هزینه به صندوق میراث فرهنگی (Kulturminnefondet)، استانداری ترومس، Samfunnsløftet، IMDi، BUFDIR و شهرداری؛ ارتباط با سازمان‌های حمایتی مجاز و نظارت مالی بر حساب صندوق همبستگی.", "ps": "له Kulturminnefondet، ټرومس ولایت، Samfunnsløftet، IMDi، BUFDIR او ښاروالۍ څخه د مرستو غوښتنه کول؛ له قانوني تایید شویو ملاتړو بنسټونو سره اړیکه او د تکافل صندوق مالي حساب څارل."}}, {"key": "education", "num": 3, "iconKey": "kids-edu", "name": {"nb": "Utdannings-, oppvekst- og kvinnekomité", "en": "Education, Upbringing & Women's Committee", "ar": "اللجنة العلمية والتربوية والنسائية", "so": "Guddiga Waxbarashada, Barbaarinta iyo Haweenka", "tr": "Eğitim, Yetiştirme ve Kadın Komitesi", "ku": "Komîteya Perwerdehî, Mezinbûn û Jinan", "ur": "علمی، تربیتی اور خواتین کمیٹی", "fa": "کمیته علمی، تربیتی و بانوان", "ps": "علمي، روزنیزه او د ښځو کمېټه"}, "leadTitle": {"nb": "Ansvarlig for utdannings-, oppvekst- og kvinnekomité", "en": "Lead — Education, Upbringing & Women's Committee", "ar": "مشرف/ة اللجنة العلمية والتربوية والنسائية", "so": "Madaxa Guddiga Waxbarashada, Barbaarinta iyo Haweenka", "tr": "Eğitim, Yetiştirme ve Kadın Komitesi Sorumlusu", "ku": "Berpirsê/a Komîteya Perwerdehî û Jinan", "ur": "نگرانِ علمی، تربیتی اور خواتین کمیٹی", "fa": "مسئول کمیته علمی، تربیتی و بانوان", "ps": "د علمي، روزنیزې او ښځو کمېټې مسؤل/ه"}, "roleBadge": {"nb": "Styremedlem • Komité 3 (Utdanning & kvinner)", "en": "Board Member • Committee 3 (Education & Women)", "ar": "عضو مجلس الإدارة • اللجنة 3 (العلمية والتربوية والنسائية)", "so": "Xubin Guddi • Guddiga 3 (Waxbarashada & Haweenka)", "tr": "Yönetim Kurulu Üyesi • 3. Komite (Eğitim & Kadın)", "ku": "Endamê Desteyê • Komîteya 3 (Perwerdehî & Jin)", "ur": "رکنِ بورڈ • کمیٹی 3 (علمی، تربیتی و خواتین)", "fa": "عضو هیئت مدیره • کمیته ۳ (علمی، تربیتی و بانوان)", "ps": "د پلاوي غړی • درېیمه کمېټه (علمي او ښځو)"}, "tasks": {"nb": "Drive koranskole og arabiskundervisning i helgene, faste undervisningsdager for kvinner og jenter, Ramadan-konkurranser samt forebyggende seminarer for ungdom mot rus og kriminalitet.", "en": "Run weekend Quran and Arabic school, dedicated weekly classes for women and girls, Ramadan competitions, and preventive awareness seminars for youth against substance abuse and crime.", "ar": "تنظيم مدرسة القرآن واللغة العربية في عطلة نهاية الأسبوع، وتخصيص دروس أسبوعية للنساء والفتيات، ومسابقات رمضان، وعقد ندوات لتوعية الشباب ووقايتهم من الانحراف والمخدرات والجريمة.", "so": "Maamulidda dugsiga Quraanka iyo Carabiga ee dhammaadka usbuuca, casharro toddobaadle ah oo loogu talagalay haweenka iyo gabdhaha, tartamada Ramadaanka, iyo siminaarro wacyigelin ah oo dhalinyarada looga hortago daroogada iyo dambiyada.", "tr": "Hafta sonları Kur'an ve Arapça okulunu yürütmek, kadınlar ve kız çocukları için haftalık düzenli dersler, Ramazan yarışmaları ve gençleri madde bağımlılığı ile suçtan korumaya yönelik bilinçlendirme seminerleri düzenlemek.", "ku": "Birêvebirina dibistana Quran û Erebî di dawiya hefteyê de, dersên heftane yên ji bo jin û keçan, pêşbirkên Remezanê û semînerên hişyarkirinê ji bo ciwanan li dijî madeyên hişber û tawanan.", "ur": "ویک اینڈ پر قرآن اور عربی اسکول کا انتظام، خواتین اور بچیوں کے لیے ہفتہ وار دروس، رمضان مقابلے، اور نوجوانوں کو منشیات اور جرائم سے بچانے کے لیے آگاہی سیمینارز کا انعقاد۔", "fa": "اداره مدرسه قرآن و زبان عربی در آخر هفته‌ها، برگزاری کلاس‌های هفتگی ویژه بانوان و دختران، مسابقات رمضان و سمینارهای آگاهی‌بخش برای پیشگیری جوانان از اعتیاد و جرم.", "ps": "په اوونۍ پای کې د قرآن او عربي ښوونځي تنظیمول، د ښځو او نجونو لپاره اوونیز درسونه، د روژې سیالۍ، او د نشه‌يي توکو او جرمونو څخه د ځوانانو د وقایې لپاره روزنیز سمینارونه جوړول."}}, {"key": "social", "num": 4, "iconKey": "family", "name": {"nb": "Sosial-, samholds- og dawahkomité", "en": "Social, Cohesion & Dawah Committee", "ar": "اللجنة الاجتماعية والتكافلية والدعوية", "so": "Guddiga Bulshada, Iskaashiga iyo Dacwada", "tr": "Sosyal, Dayanışma ve Davet Komitesi", "ku": "Komîteya Civakî, Hevgirtin û Dawetê", "ur": "سماجی، تکافل اور دعوت کمیٹی", "fa": "کمیته اجتماعی، همبستگی و دعوت", "ps": "ټولنیزه، تکافلي او دعوتي کمېټه"}, "leadTitle": {"nb": "Ansvarlig for sosial-, samholds- og dawahkomité", "en": "Lead — Social, Cohesion & Dawah Committee", "ar": "مشرف اللجنة الاجتماعية والتكافلية والدعوية", "so": "Madaxa Guddiga Bulshada, Iskaashiga iyo Dacwada", "tr": "Sosyal, Dayanışma ve Davet Komitesi Sorumlusu", "ku": "Berpirsê Komîteya Civakî, Hevgirtin û Dawetê", "ur": "نگرانِ سماجی، تکافل اور دعوت کمیٹی", "fa": "مسئول کمیته اجتماعی، همبستگی و دعوت", "ps": "د ټولنیزې، تکافلي او دعوتي کمېټې مسؤل"}, "roleBadge": {"nb": "Styremedlem • Komité 4 (Sosial & dawah)", "en": "Board Member • Committee 4 (Social & Dawah)", "ar": "عضو مجلس الإدارة • اللجنة 4 (الاجتماعية والتكافلية والدعوية)", "so": "Xubin Guddi • Guddiga 4 (Bulshada & Dacwada)", "tr": "Yönetim Kurulu Üyesi • 4. Komite (Sosyal & Davet)", "ku": "Endamê Desteyê • Komîteya 4 (Civakî & Dawet)", "ur": "رکنِ بورڈ • کمیٹی 4 (سماجی، تکافل و دعوت)", "fa": "عضو هیئت مدیره • کمیته ۴ (اجتماعی و دعوت)", "ps": "د پلاوي غړی • څلورمه کمېټه (ټولنیزه او دعوتي)"}, "tasks": {"nb": "Ta imot nye muslimske familier i Harstad, besøke syke, eldre og medlemmer som sjelden deltar, oppmuntre vennlig til fellesbønner og behandle søknader til solidaritetsfondet konfidensielt.", "en": "Welcome and assist newly arrived Muslim families in Harstad, visit the sick, elderly, and less active members, warmly encourage attendance at congregational prayers, and review Solidarity Fund requests confidentially.", "ar": "الترحيب بالعائلات المسلمة الجديدة في هارستاد ومساعدتها، وزيارة المرضى وكبار السن ومن انقطع عن الحضور، وحثّ الأعضاء بلطف على حضور صلوات الجماعة، ودراسة طلبات صندوق التكافل بسرية تامة.", "so": "Soo dhaweynta iyo caawinta qoysaska Muslimiinta ah ee ku cusub Harstad, booqashada bukaanka, waayeelka iyo kuwa maqnaaday, ku dhiirrigelinta salaadda jamaacada si naxariis leh, iyo qiimeynta codsiyada sanduuqa iskaashiga si qarsoodi ah.", "tr": "Harstad'a yeni taşınan Müslüman aileleri karşılayıp destek olmak, hastaları, yaşlıları ve uzun süredir gelemeyen üyeleri ziyaret etmek, cemaatle namaza nazikçe teşvik etmek ve dayanışma fonu başvurularını gizlilikle incelemek.", "ku": "Pêşwazîkirin û alîkariya malbatên misilman ên nû li Harstadê, serdana nexweşan, kal û pîran û endamên ku kêm tên, teşwîqkirina bi nermî ji bo nimêjên bi cemaet û lêkolîna daxwazên fona hevkariyê bi nepenî.", "ur": "ہارسٹاڈ میں نئے آنے والے مسلمان خاندانوں کا خیرمقدم اور مدد، بیماروں، بزرگوں اور غیر حاضر ارکان کی عیادت و ملاقات، نرمی سے باجماعت نماز کی ترغیب، اور تکافل فنڈ کی درخواستوں کا رازداری سے جائزہ۔", "fa": "استقبال و یاری به خانواده‌های مسلمان تازه‌وارد در هارستاد، عیادت بیماران، سالمندان و اعضای کم‌حضور، تشویق محترمانه به نمازهای جماعت و بررسی محرمانه درخواست‌های صندوق همبستگی.", "ps": "په هارسټاد کې نوو راغلو مسلمانو کورنیو ته ښه راغلاست او مرسته، د ناروغانو، مشرانو او غایبو غړو پوښتنه، په نرمۍ سره د جمعې او جماعت لمونځونو ته هڅونه، او په پټه د تکافل صندوق غوښتنلیکونه ارزول."}}, {"key": "youth", "num": 5, "iconKey": "calendar", "name": {"nb": "Ungdoms-, idretts- og fritidskomité", "en": "Youth, Sports & Recreation Committee", "ar": "لجنة الأنشطة الترفيهية ونادي الشباب", "so": "Guddiga Dhalinyarada, Ciyaaraha iyo Madadaalada", "tr": "Gençlik, Spor ve Sosyal Etkinlikler Komitesi", "ku": "Komîteya Ciwanan, Werzîş û Çalakiyên Demxweşiyê", "ur": "نوجوانوں، کھیل اور تفریحی سرگرمیوں کی کمیٹی", "fa": "کمیته جوانان، ورزش و تفریحات", "ps": "د ځوانانو، سپورت او تفریحي فعالیتونو کمېټه"}, "leadTitle": {"nb": "Ansvarlig for ungdoms-, idretts- og fritidskomité", "en": "Lead — Youth, Sports & Recreation Committee", "ar": "مشرف لجنة الأنشطة الترفيهية ونادي الشباب", "so": "Madaxa Guddiga Dhalinyarada iyo Ciyaaraha", "tr": "Gençlik, Spor ve Etkinlik Komitesi Sorumlusu", "ku": "Berpirsê Komîteya Ciwanan û Werzîşê", "ur": "نگرانِ نوجوانوں اور تفریحی کلب کمیٹی", "fa": "مسئول کمیته جوانان، ورزش و تفریحات", "ps": "د ځوانانو کلب او تفریح کمېټې مسؤل"}, "roleBadge": {"nb": "Styremedlem • Komité 5 (Ungdom & fritid)", "en": "Board Member • Committee 5 (Youth & Sports)", "ar": "عضو مجلس الإدارة • اللجنة 5 (الأنشطة ونادي الشباب)", "so": "Xubin Guddi • Guddiga 5 (Dhalinyarada)", "tr": "Yönetim Kurulu Üyesi • 5. Komite (Gençlik & Spor)", "ku": "Endamê Desteyê • Komîteya 5 (Ciwan & Werzîş)", "ur": "رکنِ بورڈ • کمیٹی 5 (نوجوانوں و تفریح)", "fa": "عضو هیئت مدیره • کمیته ۵ (جوانان و ورزش)", "ps": "د پلاوي غړی • پنځمه کمېټه (ځوانان او تفریح)"}, "tasks": {"nb": "Etablere og drifte fremtidig ungdomsklubb (bordtennis, enkelt treningsutstyr og sosial sittegruppe som knytter ungdom til moskeen), arrangere turer og sportsaktiviteter, samt bestille gode lokaler til Eid i god tid.", "en": "Establish and run the future youth club (table tennis, light fitness equipment, and a social lounge connecting youth to the mosque), organize trips and sports activities, and book suitable halls for Eid prayers and celebrations well in advance.", "ar": "تجهيز وإدارة نادي الشباب المستقبلي (طاولة تنس طاولة، أجهزة رياضية بسيطة، وركن للجلوس والحوار الهادئ لربط الشباب بالمسجد والصلوات)، وتنظيم الرحلات والأنشطة الرياضية، وحجز صالات مناسبة لصلوات واحتفالات العيدين مبكراً.", "so": "Aasaasidda iyo maamulidda naadiga dhalinyarada mustaqbalka (miiska tennis-ka, qalabka jimicsiga fudud, iyo fadhi bulsho oo dhalinyarada ku xira masjidka), abaabulka dalxiisyo iyo ciyaaro, iyo qabsashada hoolal ku habboon Ciidda waqti hore.", "tr": "Gelecekteki gençlik kulübünü kurup işletmek (masa tenisi, temel spor aletleri ve gençleri camiye bağlayan sohbet köşesi), geziler ve spor etkinlikleri düzenlemek, bayram namazları ve kutlamaları için uygun salonları erkenden ayırtmak.", "ku": "Avakirin û birêvebirina klûba ciwanan a pêşerojê (tenîsa maseyê, amûrên werzîşê yên sade û quncikekî civakî ku ciwanan bi mizgeftê ve girêdide), rêxistinkirina geşt û werzîşê, û veqetandina salonên guncaw ji bo cejnan di wextê xwe de.", "ur": "مستقبل کے یوتھ کلب کا قیام اور انتظام (ٹیبل ٹینس، سادہ ورزش کے آلات اور پرسکون نشست گاہ جو نوجوانوں کو مسجد سے جوڑے)، تفریحی و ورزشی سرگرمیوں کا انعقاد، اور عیدین کی نمازوں و تقاریب کے لیے بروقت ہال بُک کرنا۔", "fa": "راه‌اندازی و اداره باشگاه آینده جوانان (پینگ‌پنگ، تجهیزات ورزشی ساده و فضای گفتگوی آرام برای پیوند جوانان با مسجد)، برگزاری اردو و فعالیت‌های ورزشی، و رزرو به‌موقع سالن‌های مناسب برای نماز و جشن‌های عید.", "ps": "د راتلونکي ځوانانو کلب جوړول او چلول (د مېز ټېنس، ساده سپورتي وسایل او د ناستې او خبرو آرامه برخه چې ځوانان له جومات سره وتړي)، د تفریحي او سپورتي فعالیتونو تنظیمول، او د اخترونو د لمونځونو او جشنونو لپاره وختي مناسب تالارونه ریزرف کول."}}];

  const DEFAULT_DEPUTY_BOARD_MEMBERS = [{"id": "b_deputy_1", "memberType": "deputy", "_boardSchemaVer": 4, "sortOrder": 1, "visible": true, "email": "post@norkultursenter.no", "phone": "", "name": {"nb": "1. varamedlem (oppdateres i kontrollpanelet)", "en": "1st Reserve Member (Edit in Admin Panel)", "ar": "عضو الاحتياط الأول (يُحدَّث الاسم من لوحة التحكم)", "so": "Xubinta 1aad ee Kaydka (Ka beddel maamulka)", "tr": "1. Yedek Üye (Kontrol Panelinden Düzenleyin)", "ku": "1em Endamê Cîgir / Yedek (Ji panelê biguherîne)", "ur": "پہلا احتیاطی / متبادل رکن (کنٹرول پینل سے نام درج کریں)", "fa": "عضو علی‌البدل اول (از پنل مدیریت ویرایش شود)", "ps": "لومړی احتیاطي غړی (له اداري پنل څخه نوم ولیکئ)"}, "roleBadge": {"nb": "1. varamedlem", "en": "1st Reserve Board Member", "ar": "عضو احتياط أول", "so": "Xubinta 1aad ee Kaydka", "tr": "1. Yedek Yönetim Kurulu Üyesi", "ku": "1em Endamê Cîgir (Yedek)", "ur": "پہلا احتیاطی رکن", "fa": "عضو علی‌البدل اول", "ps": "لومړی احتیاطي غړی"}, "bio": {"nb": "Valgt av generalforsamlingen som 1. varamedlem. Trer først inn i styret med full stemmerett ved forfall blant de 7 faste styremedlemmene, og bidrar i senterets komiteer og fellesskapsarbeid.", "en": "Elected by the General Assembly as 1st Reserve Board Member. First in line to step in with full voting rights whenever any of the 7 regular board members is absent, and actively supports center committees.", "ar": "منتخب من الجمعية العمومية بصفة عضو احتياط أول؛ يتولى الإنابة الكاملة وحق التصويت عند غياب أي من الأعضاء السبعة الأساسيين وفق النظام الأساسي، ويساهم في لجان العمل والأنشطة.", "so": "Waxaa doortay Golaha Guud isagoo ah xubinta 1aad ee kaydka; wuxuu buuxiyaa booska marka mid ka mid ah 7-da xubnood ee rasmiga ah maqnaato wuxuuna ka qaybqaataa hawlaha xarunta.", "tr": "Genel Kurul tarafından 1. yedek üye olarak seçilmiştir. 7 asıl üyeden birinin yokluğunda tam oy hakkıyla göreve katılır ve komisyon çalışmalarına destek verir.", "ku": "Ji aliyê Civata Giştî ve wekî 1em endamê yedek hatiye hilbijartin; dema yek ji 7 endamên sereke ne amade be bi mafê dengdanê beşdar dibe.", "ur": "جنرل اسمبلی کی جانب سے پہلا احتیاطی رکن منتخب؛ 7 بنیادی ارکان میں سے کسی کی عدم موجودگی میں مکمل حقِ رائے دہی کے ساتھ شریک ہوتا ہے اور کمیٹیوں میں تعاون کرتا ہے۔", "fa": "منتخب مجمع عمومی به‌عنوان عضو علی‌البدل اول؛ در غیاب هر یک از ۷ عضو اصلی با حق رأی کامل جایگزین می‌شود و در کمیته‌های مرکز همکاری می‌کند.", "ps": "د عمومي غونډې لخوا د لومړي احتیاطي غړي په توګه ټاکل شوی؛ د ۷ اصلي غړو څخه د یو په نشتون کې د رایې بشپړ حق لري او د مرکز په کمېټو کې مرسته کوي."}, "committeeKey": ""}, {"id": "b_deputy_2", "memberType": "deputy", "_boardSchemaVer": 4, "sortOrder": 2, "visible": true, "email": "post@norkultursenter.no", "phone": "", "name": {"nb": "2. varamedlem (oppdateres i kontrollpanelet)", "en": "2nd Reserve Member (Edit in Admin Panel)", "ar": "عضو الاحتياط الثاني (يُحدَّث الاسم من لوحة التحكم)", "so": "Xubinta 2aad ee Kaydka (Ka beddel maamulka)", "tr": "2. Yedek Üye (Kontrol Panelinden Düzenleyin)", "ku": "2em Endamê Cîgir / Yedek (Ji panelê biguherîne)", "ur": "دوسرا احتیاطی / متبادل رکن (کنٹرول پینل سے نام درج کریں)", "fa": "عضو علی‌البدل دوم (از پنل مدیریت ویرایش شود)", "ps": "دویم احتیاطي غړی (له اداري پنل څخه نوم ولیکئ)"}, "roleBadge": {"nb": "2. varamedlem", "en": "2nd Reserve Board Member", "ar": "عضو احتياط ثانٍ", "so": "Xubinta 2aad ee Kaydka", "tr": "2. Yedek Yönetim Kurulu Üyesi", "ku": "2em Endamê Cîgir (Yedek)", "ur": "دوسرا احتیاطی رکن", "fa": "عضو علی‌البدل دوم", "ps": "دویم احتیاطي غړی"}, "bio": {"nb": "Valgt av generalforsamlingen som 2. varamedlem. Støtter styrets kontinuitet, deltar ved innkalling og bidrar til organisering av aktiviteter og samarbeid i Harstad.", "en": "Elected by the General Assembly as 2nd Reserve Board Member. Ensures continuity of board operations, steps in when called upon, and assists in community programs in Harstad.", "ar": "منتخب من الجمعية العمومية بصفة عضو احتياط ثانٍ؛ يدعم استمرارية عمل مجلس الإدارة ويشارك عند الاستدعاء أو الغياب وفق النظام الأساسي ويساند البرامج المجتمعية في هارستاد.", "so": "Waxaa doortay Golaha Guud isagoo ah xubinta 2aad ee kaydka; wuxuu taageeraa joogtaynta shaqada guddiga iyo barnaamijyada bulshada ee Harstad.", "tr": "Genel Kurul tarafından 2. yedek üye olarak seçilmiştir. Yönetim sürekliliğini destekler, çağrıldığında toplantılara katılır ve Harstad toplum faaliyetlerine katkı sunar.", "ku": "Ji aliyê Civata Giştî ve wekî 2em endamê yedek hatiye hilbijartin; piştgiriya domdariya karê rêveberiyê û çalakiyên li Harstadê dike.", "ur": "جنرل اسمبلی کی جانب سے دوسرا احتیاطی رکن منتخب؛ بورڈ کے کام کے تسلسل میں مدد کرتا ہے اور ضرورت کے وقت اجلاسوں میں شریک ہوتا ہے۔", "fa": "منتخب مجمع عمومی به‌عنوان عضو علی‌البدل دوم؛ از تداوم کار هیئت مدیره حمایت کرده و در صورت نیاز در نشست‌ها و برنامه‌های هارستاد مشارکت می‌کند.", "ps": "د عمومي غونډې لخوا د دویم احتیاطي غړي په توګه ټاکل شوی؛ د بورډ د کارونو د دوام ملاتړ کوي او د اړتیا پر مهال په غونډو کې ګډون کوي."}, "committeeKey": ""}, {"id": "b_deputy_3", "memberType": "deputy", "_boardSchemaVer": 4, "sortOrder": 3, "visible": true, "email": "post@norkultursenter.no", "phone": "", "name": {"nb": "3. varamedlem (oppdateres i kontrollpanelet)", "en": "3rd Reserve Member (Edit in Admin Panel)", "ar": "عضو الاحتياط الثالث (يُحدَّث الاسم من لوحة التحكم)", "so": "Xubinta 3aad ee Kaydka (Ka beddel maamulka)", "tr": "3. Yedek Üye (Kontrol Panelinden Düzenleyin)", "ku": "3em Endamê Cîgir / Yedek (Ji panelê biguherîne)", "ur": "تیسرا احتیاطی / متبادل رکن (کنٹرول پینل سے نام درج کریں)", "fa": "عضو علی‌البدل سوم (از پنل مدیریت ویرایش شود)", "ps": "دریم احتیاطي غړی (له اداري پنل څخه نوم ولیکئ)"}, "roleBadge": {"nb": "3. varamedlem", "en": "3rd Reserve Board Member", "ar": "عضو احتياط ثالث", "so": "Xubinta 3aad ee Kaydka", "tr": "3. Yedek Yönetim Kurulu Üyesi", "ku": "3em Endamê Cîgir (Yedek)", "ur": "تیسرا احتیاطی رکن", "fa": "عضو علی‌البدل سوم", "ps": "دریم احتیاطي غړی"}, "bio": {"nb": "Valgt av generalforsamlingen som 3. varamedlem. Sikrer bred representasjon i styret, deltar ved forfall etter vedtektene og styrker frivillighetsarbeidet ved senteret.", "en": "Elected by the General Assembly as 3rd Reserve Board Member. Strengthens community representation, steps in when regular members are unavailable, and supports volunteer initiatives.", "ar": "منتخب من الجمعية العمومية بصفة عضو احتياط ثالث؛ يعزّز التمثيل المجتمعي في المجلس، وينوب عند الحاجة وفق النظام الأساسي، ويدعم المبادرات التطوعية في المركز.", "so": "Waxaa doortay Golaha Guud isagoo ah xubinta 3aad ee kaydka; wuxuu xoojiyaa matalaadda bulshada iyo hawlaha mutadawacnimada ee xarunta.", "tr": "Genel Kurul tarafından 3. yedek üye olarak seçilmiştir. Kurulda geniş temsili güçlendirir, gerektiğinde göreve katılır ve gönüllü çalışmalara destek verir.", "ku": "Ji aliyê Civata Giştî ve wekî 3em endamê yedek hatiye hilbijartin; nûneratiya civakî û xebatên dilxwazî yên navendê xurt dike.", "ur": "جنرل اسمبلی کی جانب سے تیسرا احتیاطی رکن منتخب؛ کمیونٹی کی نمائندگی کو مضبوط بناتا ہے اور مرکز کی رضاکارانہ سرگرمیوں میں تعاون کرتا ہے۔", "fa": "منتخب مجمع عمومی به‌عنوان عضو علی‌البدل سوم؛ نمایندگی گسترده جامعه را تقویت می‌کند و در کارهای داوطلبانه مرکز همکاری دارد.", "ps": "د عمومي غونډې لخوا د دریم احتیاطي غړي په توګه ټاکل شوی؛ د ټولنې استازیتوب پیاوړی کوي او د مرکز په رضاکارانه هڅو کې برخه اخلي."}, "committeeKey": ""}];

  window.__NKS_DEFAULTS_SEED = {
    DEFAULT_DONATION_CAMPAIGNS,
    DEFAULT_HALAL_PLACES,
    DEFAULT_MOSQUE_RENOVATION,
    DEFAULT_ANNUAL_ARCHIVE,
    DEFAULT_BOARD_COMMITTEES,
    DEFAULT_DEPUTY_BOARD_MEMBERS
  };
})();
