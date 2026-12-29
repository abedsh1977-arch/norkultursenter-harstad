/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY ASTRONOMY, 3D GOLD SUN, REAL MOON & LIVE AURORA (v12.22)
   - Loaded strictly on-demand (0 KB initial boot)
   - Panel 1: Interactive Harstad (68.8° N) Sun Arc with sculpted 3D Gold Sun + 24h scrubber
   - Panel 2: Photorealistic telescopic lunar phases (images/moon-phase-0..7.webp)
   - Panel 3: Live NOAA SWPC Kp Aurora tracker for Harstad with working refresh button + Qibla
   - Full 9-language parity (nb, en, ar, so, tr, ku, ur, fa, ps) & WCAG 2.2
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const { U } = B;
  const VER = "12.22";

  const ASTRO_I18N = {
    nb: {
      title: "Harstad Astronomi — Solbane, Månefaser & Nordlys (68.8° N)",
      solarTitle: "Interaktiv solbane — Harstad",
      moonTitle: "Månefase i dag & alle 8 faser",
      auroraTitle: "Nordlys (Aurora) & Qibla — Harstad",
      illum: "Belysning",
      lunarAge: "Månealder",
      days: "dager",
      daylight: "Dagslys",
      altitude: "Solhøyde",
      hourLbl: "Simuler klokkeslett (24t)",
      modeToday: "I dag",
      modePolar: "Mørketid (Des)",
      modeMidnight: "Midnattssol (Jun)",
      east: "Øst",
      noon: "Zaval",
      west: "Vest",
      sunHidden: "Solen er under horisonten (Polarnatt — mørketid)",
      sunMidnight: "Midnattssol — synlig 24 timer over horisonten",
      kpLbl: "Geomagnetisk indeks (NOAA Kp)",
      skyLbl: "Himmel i Harstad nå",
      skyDark: "Mørk arktisk himmel — ideell for nordlys",
      skyTwilight: "Skumring — moderate forhold",
      skyBright: "Lyst / Midnattssol — for lyst for nordlys nå",
      auHigh: "Høy nordlyssjanse i Harstad!",
      auMod: "God sjanse for nordlys ved klar himmel",
      auLow: "Rolig solaktivitet (svakt nordlys i nord)",
      auLoading: "Henter fersk Kp-indeks fra NOAA...",
      auOffline: "Offline-estimat (trykk oppdater når nettet er tilbake)",
      auUpdated: "Oppdatert",
      btnRefreshAurora: "Oppdater nordlysstatus nå",
      btnYrAurora: "Yr.no Nordlys Harstad ↗",
      btnNoaaRadar: "NOAA Nordlys-oval ↗",
      qiblaTitle: "Qibla-retning fra Harstad",
      qiblaDesc: "Strandgata 19, Harstad (Org.nr. 995 361 485):",
      qiblaBtn: "Åpne Qibla-kompass",
      phases: ["Nymåne", "Voksende sigd", "Første kvarter", "Voksende måne", "Fullmåne", "Avtagende måne", "Siste kvarter", "Avtagende sigd"],
      seasons: { polarNight: "Mørketid (Polarnatt)", midnightSun: "Midnattssol", normal: "Normal solgang", longDay: "Lyse netter" }
    },
    en: {
      title: "Harstad Astronomy — Sun Arc, Real Moon & Live Aurora (68.8° N)",
      solarTitle: "Interactive Sun Arc — Harstad",
      moonTitle: "Today's Moon & All 8 Phases",
      auroraTitle: "Live Aurora (Nordlys) & Qibla",
      illum: "Illumination",
      lunarAge: "Lunar Age",
      days: "days",
      daylight: "Daylight",
      altitude: "Altitude",
      hourLbl: "Simulate Time (24h)",
      modeToday: "Today",
      modePolar: "Polar Night (Dec)",
      modeMidnight: "Midnight Sun (Jun)",
      east: "East",
      noon: "Noon",
      west: "West",
      sunHidden: "Sun below horizon (Polar Night)",
      sunMidnight: "Midnight Sun — visible 24 hours",
      kpLbl: "Geomagnetic Index (NOAA Kp)",
      skyLbl: "Harstad Sky Right Now",
      skyDark: "Dark Arctic sky — ideal for aurora viewing",
      skyTwilight: "Twilight — fair visibility",
      skyBright: "Daylight / Midnight Sun — too bright for aurora",
      auHigh: "High aurora activity over Harstad!",
      auMod: "Good aurora chance under clear skies",
      auLow: "Quiet geomagnetic activity (faint northern arc)",
      auLoading: "Fetching live Kp index from NOAA...",
      auOffline: "Offline estimate (tap refresh when online)",
      auUpdated: "Updated",
      btnRefreshAurora: "Refresh Live Aurora Status",
      btnYrAurora: "Yr.no Aurora Harstad ↗",
      btnNoaaRadar: "NOAA Aurora Oval ↗",
      qiblaTitle: "Qibla Bearing from Harstad",
      qiblaDesc: "Strandgata 19, Harstad (Org.nr. 995 361 485):",
      qiblaBtn: "Open Qibla Compass",
      phases: ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"],
      seasons: { polarNight: "Polar Night", midnightSun: "Midnight Sun", normal: "Regular Solar Cycle", longDay: "Bright Arctic Nights" }
    },
    ar: {
      title: "فلك هارستاد — مسار الشمس والقمر الواقعي والشفق القطبي (68.8° N)",
      solarTitle: "مسار الشمس التفاعلي — هارستاد",
      moonTitle: "طور القمر اليوم والأطوار الثمانية الواقعية",
      auroraTitle: "الشفق القطبي المباشر والقبلة — هارستاد",
      illum: "نسبة الإضاءة",
      lunarAge: "عمر القمر",
      days: "يوماً",
      daylight: "ساعات النهار",
      altitude: "ارتفاع الشمس",
      hourLbl: "توقيت المحاكاة (24 ساعة)",
      modeToday: "اليوم",
      modePolar: "الليل القطبي (ديسمبر)",
      modeMidnight: "شمس منتصف الليل (يونيو)",
      east: "شرق",
      noon: "زوال",
      west: "غرب",
      sunHidden: "الشمس تحت خط الأفق (الليل القطبي)",
      sunMidnight: "شمس منتصف الليل — مرئية 24 ساعة",
      kpLbl: "مؤشر النشاط المغناطيسي (NOAA Kp)",
      skyLbl: "حالة السماء في هارستاد الآن",
      skyDark: "سماء قطبية مظلمة — مثالية لرؤية الشفق",
      skyTwilight: "شفق مسائي/صباحي — رؤية متوسطة",
      skyBright: "ضوء نهار / شمس منتصف الليل — لا يُرى الشفق الآن",
      auHigh: "نشاط قوي للشفق القطبي فوق هارستاد!",
      auMod: "فرصة جيدة لرؤية الشفق عند صفاء السماء",
      auLow: "نشاط هادئ حالياً (فرصة ضعيفة نحو الأفق الشمالي)",
      auLoading: "جاري جلب مؤشر Kp المباشر من NOAA...",
      auOffline: "تقدير دون اتصال (اضغط تحديث عند توفر الشبكة)",
      auUpdated: "آخر تحديث",
      btnRefreshAurora: "تحديث حالة الشفق القطبي الآن",
      btnYrAurora: "رادار الشفق Yr.no هارستاد ↗",
      btnNoaaRadar: "خريطة NOAA المباشرة ↗",
      qiblaTitle: "اتجاه القبلة من هارستاد",
      qiblaDesc: "مقر المركز — \u2066Strandgata 19\u2069 (\u2066995 361 485\u2069):",
      qiblaBtn: "فتح بوصلة القبلة",
      phases: ["محاق (هلال جديد)", "هلال متزايد", "تربيع أول", "أحدب متزايد", "بدر مكتمل", "أحدب متناقص", "تربيع أخير", "هلال متناقص"],
      seasons: { polarNight: "الليل القطبي", midnightSun: "شمس منتصف الليل", normal: "دورة شمسية اعتيادية", longDay: "ليالٍ قطبية مضيئة" }
    },
    so: {
      title: "Xiddigiska Harstad — Qorraxda, Dayaxa & Ifka Waqooyi (68.8° N)",
      solarTitle: "Socodka Qorraxda — Harstad",
      moonTitle: "Wejiga Dayaxa Maanta (8 Sawir)",
      auroraTitle: "Ifka Waqooyi (Aurora) & Qiblada",
      illum: "Iftiinka",
      lunarAge: "Da'da Dayaxa",
      days: "maalmood",
      daylight: "Maalin",
      altitude: "Joogga",
      hourLbl: "Saacadda (24h)",
      modeToday: "Maanta",
      modePolar: "Habeen Qutbi (Dis)",
      modeMidnight: "Qorraxda Saqda (Jun)",
      east: "Bari",
      noon: "Duhur",
      west: "Galbeed",
      sunHidden: "Qorraxdu waxay ka hooseysaa xariiqda",
      sunMidnight: "Qorraxda Saqda Dhexe — 24 saac",
      kpLbl: "Tusaha NOAA Kp",
      skyLbl: "Cirka Harstad hadda",
      skyDark: "Cir madow — ku habboon ifka waqooyi",
      skyTwilight: "Fiidnimo — aragti dhexdhexaad ah",
      skyBright: "Maalin iftiin leh — lama arki karo hadda",
      auHigh: "Fursad sare oo ifka waqooyi ah!",
      auMod: "Fursad wanaagsan haddii cirku saafi yahay",
      auLow: "Dhaqdhaqaaq deggan hadda",
      auLoading: "Waa la soo rarayaa NOAA Kp...",
      auOffline: "Xogta offline (riix cusboonaysii)",
      auUpdated: "La cusboonaysiiyay",
      btnRefreshAurora: "Cusboonaysii Xaaladda Aurora",
      btnYrAurora: "Yr.no Nordlys Harstad ↗",
      btnNoaaRadar: "NOAA Aurora Map ↗",
      qiblaTitle: "Jihada Qiblada ee Harstad",
      qiblaDesc: "Strandgata 19, Harstad (Org.nr. 995 361 485):",
      qiblaBtn: "Fur Qibla-ka",
      phases: ["Dayax Cusub", "Bil Curatay", "Rubuca Koowaad", "Dayax Weynaanaya", "Dayax Buuxa", "Dayax Yaraanaya", "Rubuca Dambe", "Bil Dhammaanaysa"],
      seasons: { polarNight: "Habeenka Qutbiga", midnightSun: "Qorraxda Saqda Dhexe", normal: "Wareegga Caadiga ah", longDay: "Habeenno Iftiin leh" }
    },
    tr: {
      title: "Harstad Astronomi — Güneş, Gerçek Ay & Canlı Aurora (68.8° N)",
      solarTitle: "Etkileşimli Güneş Yayı — Harstad",
      moonTitle: "Bugünkü Ay & 8 Gerçek Evre",
      auroraTitle: "Canlı Kutup Işıkları & Kıble",
      illum: "Aydınlanma",
      lunarAge: "Ay Yaşı",
      days: "gün",
      daylight: "Gündüz",
      altitude: "Yükseklik",
      hourLbl: "Saat Simülasyonu (24s)",
      modeToday: "Bugün",
      modePolar: "Kutup Gecesi (Ara)",
      modeMidnight: "Gece Yarısı (Haz)",
      east: "Doğu",
      noon: "Zeval",
      west: "Batı",
      sunHidden: "Güneş ufkun altında (Kutup Gecesi)",
      sunMidnight: "Gece Yarısı Güneşi — 24 saat",
      kpLbl: "Jeomanyetik İndeks (NOAA Kp)",
      skyLbl: "Harstad Gökyüzü Şu An",
      skyDark: "Karanlık kutup gökyüzü — aurora için ideal",
      skyTwilight: "Alacakaranlık — orta görüş",
      skyBright: "Aydınlık / Gece Yarısı Güneşi — aurora görünmez",
      auHigh: "Harstad üzerinde yüksek aurora aktivitesi!",
      auMod: "Açık havada iyi aurora şansı",
      auLow: "Sakin aktivite (kuzey ufkunda hafif)",
      auLoading: "NOAA canlı Kp verisi alınıyor...",
      auOffline: "Çevrimdışı tahmin (çevrimiçi yenileyin)",
      auUpdated: "Güncellendi",
      btnRefreshAurora: "Aurora Durumunu Şimdi Yenile",
      btnYrAurora: "Yr.no Aurora Harstad ↗",
      btnNoaaRadar: "NOAA Aurora Haritası ↗",
      qiblaTitle: "Harstad Kıble Açısı",
      qiblaDesc: "Strandgata 19, Harstad (Org.nr. 995 361 485):",
      qiblaBtn: "Kıble Pusulasını Aç",
      phases: ["Yeni Ay", "İlk Hilal", "İlk Dördün", "Şişkin Ay", "Dolunay", "Azalan Şişkin Ay", "Son Dördün", "Son Hilal"],
      seasons: { polarNight: "Kutup Gecesi", midnightSun: "Gece Yarısı Güneşi", normal: "Normal Güneş Döngüsü", longDay: "Aydınlık Arktik Geceleri" }
    },
    ku: {
      title: "Stêrnasîya Harstad — Roj, Heyva Rastî & Aurora (68.8° N)",
      solarTitle: "Rêça Rojê ya Çalak — Harstad",
      moonTitle: "Qonaxa Heyvê Îro & 8 Qonax",
      auroraTitle: "Ronahiya Bakur (Aurora) & Qible",
      illum: "Ronahî",
      lunarAge: "Temenê Heyvê",
      days: "roj",
      daylight: "Roj",
      altitude: "Bilindahî",
      hourLbl: "Demjimêr (24s)",
      modeToday: "Îro",
      modePolar: "Şeva Qutbî (Kan)",
      modeMidnight: "Roja Nîvê Şevê (Hez)",
      east: "Rojhilat",
      noon: "Nîvro",
      west: "Rojava",
      sunHidden: "Roj li binê asoyê ye (Şeva Qutbî)",
      sunMidnight: "Roja Nîvê Şevê — 24 saet",
      kpLbl: "Endeksa NOAA Kp",
      skyLbl: "Ezmanê Harstadê Niha",
      skyDark: "Ezmanê tarî — ji bo aurorayê baş e",
      skyTwilight: "Şefeq — dîtina navîn",
      skyBright: "Ronahî — niha aurora nayê dîtin",
      auHigh: "Çalakiya bilind a aurorayê li Harstadê!",
      auMod: "Derfeta baş li ezmanê zelal",
      auLow: "Çalakiya aram niha",
      auLoading: "NOAA Kp tê wergirtin...",
      auOffline: "Texmîna offline (dîsa nû bike)",
      auUpdated: "Nûkirin",
      btnRefreshAurora: "Rewşa Aurorayê Nû Bike",
      btnYrAurora: "Yr.no Nordlys Harstad ↗",
      btnNoaaRadar: "NOAA Aurora Map ↗",
      qiblaTitle: "Arasteya Qibleyê li Harstadê",
      qiblaDesc: "Strandgata 19, Harstad (Org.nr. 995 361 485):",
      qiblaBtn: "Qiblenamayê Veke",
      phases: ["Heyva Nû", "Hîlala Nû", "Çaryeka Yekem", "Heyva Mezinbûyî", "Heyva Tijî", "Heyva Biçûkbûyî", "Çaryeka Dawî", "Hîlala Dawî"],
      seasons: { polarNight: "Şeva Qutbî", midnightSun: "Roja Nîvê Şevê", normal: "Gerîna Asayî ya Rojê", longDay: "Şevên Ronahî" }
    },
    ur: {
      title: "ہارسٹاڈ فلکیات — سورج، حقیقی چاند اور شفقِ قطبی (68.8° N)",
      solarTitle: "انٹرایکٹو سورج کا قوس — ہارسٹاڈ",
      moonTitle: "آج کا چاند اور تمام 8 حقیقی مراحل",
      auroraTitle: "براہِ راست شفقِ قطبی اور قبلہ",
      illum: "روشنی",
      lunarAge: "چاند کی عمر",
      days: "دن",
      daylight: "دن کا دورانیہ",
      altitude: "بلندی",
      hourLbl: "وقت کا سلائیڈر (24 گھنٹے)",
      modeToday: "آج",
      modePolar: "قطبی رات (دسمبر)",
      modeMidnight: "نصف شب کا سورج (جون)",
      east: "مشرق",
      noon: "زوال",
      west: "مغرب",
      sunHidden: "سورج افق سے نیچے (قطبی رات)",
      sunMidnight: "نصف شب کا سورج — 24 گھنٹے",
      kpLbl: "NOAA Kp انڈیکس",
      skyLbl: "ہارسٹاڈ کا آسمان اس وقت",
      skyDark: "تاریک قطبی آسمان — شفق دیکھنے کے لیے بہترین",
      skyTwilight: "شفق کی روشنی — درمیانی کیفیت",
      skyBright: "دن کی روشنی — اس وقت شفق نظر نہیں آتا",
      auHigh: "ہارسٹاڈ میں شفقِ قطبی کا شاندار امکان!",
      auMod: "صاف آسمان میں شفق دیکھنے کا اچھا موقع",
      auLow: "فی الحال سرگرمی کم ہے",
      auLoading: "NOAA سے تازہ Kp انڈیکس حاصل کیا جا رہا ہے...",
      auOffline: "آف لائن اندازہ (انٹرنیٹ پر دوبارہ تازہ کریں)",
      auUpdated: "تازہ ترین",
      btnRefreshAurora: "شفقِ قطبی کی صورتحال تازہ کریں",
      btnYrAurora: "Yr.no شفقِ قطبی ہارسٹاڈ ↗",
      btnNoaaRadar: "NOAA ریڈار نقشہ ↗",
      qiblaTitle: "ہارسٹاڈ سے قبلہ کا رخ",
      qiblaDesc: "\u2066Strandgata 19\u2069 (\u2066995 361 485\u2069):",
      qiblaBtn: "قبلہ کمپاس کھولیں",
      phases: ["نیا چاند (محاق)", "بڑھتا ہلال", "پہلی تربیع", "بڑھتا چاند", "پورا چاند (بدر)", "گھٹتا چاند", "آخری تربیع", "گھٹتا ہلال"],
      seasons: { polarNight: "قطبی رات", midnightSun: "نصف شب کا سورج", normal: "معمول کا شمسی دور", longDay: "روشن قطبی راتیں" }
    },
    fa: {
      title: "نجوم هارستاد — خورشید، ماه واقعی و شفق قطبی (68.8° N)",
      solarTitle: "قوس تعاملی خورشید — هارستاد",
      moonTitle: "فاز ماه امروز و ۸ فاز واقعی ماه",
      auroraTitle: "شفق قطبی زنده و قبله — هارستاد",
      illum: "درخشندگی",
      lunarAge: "سن ماه",
      days: "روز",
      daylight: "طول روز",
      altitude: "ارتفاع خورشید",
      hourLbl: "شبیه‌سازی زمان (۲۴ ساعت)",
      modeToday: "امروز",
      modePolar: "شب قطبی (دسامبر)",
      modeMidnight: "خورشید نیمه‌شب (ژوئن)",
      east: "شرق",
      noon: "زوال",
      west: "غرب",
      sunHidden: "خورشید زیر افق (شب قطبی)",
      sunMidnight: "خورشید نیمه‌شب — ۲۴ ساعته",
      kpLbl: "شاخص ژئومغناطیسی (NOAA Kp)",
      skyLbl: "وضعیت آسمان هارستاد اکنون",
      skyDark: "آسمان تاریک قطبی — ایده‌آل برای شفق",
      skyTwilight: "گرگ‌ومیش — دید متوسط",
      skyBright: "روز روشن / خورشید نیمه‌شب — شفق دیده نمی‌شود",
      auHigh: "فعالیت بالای شفق قطبی بر فراز هارستاد!",
      auMod: "شانس خوب مشاهده شفق در آسمان صاف",
      auLow: "فعالیت آرام در حال حاضر",
      auLoading: "در حال دریافت شاخص زنده Kp از NOAA...",
      auOffline: "برآورد آفلاین (برای بروزرسانی کلیک کنید)",
      auUpdated: "بروزرسانی",
      btnRefreshAurora: "بروزرسانی زنده شفق قطبی",
      btnYrAurora: "رادار شفق Yr.no هارستاد ↗",
      btnNoaaRadar: "نقشه زنده NOAA ↗",
      qiblaTitle: "جهت قبله از هارستاد",
      qiblaDesc: "\u2066Strandgata 19\u2069 (\u2066995 361 485\u2069):",
      qiblaBtn: "باز کردن قطب‌نمای قبله",
      phases: ["ماه نو (محاق)", "هلال افزاینده", "تربیع اول", "کوژ افزاینده", "ماه کامل (بدر)", "کوژ کاهنده", "تربیع آخر", "هلال کاهنده"],
      seasons: { polarNight: "شب قطبی", midnightSun: "خورشید نیمه‌شب", normal: "چرخه عادی خورشید", longDay: "شب‌های روشن قطبی" }
    },
    ps: {
      title: "د هارسټاډ ستورپوهنه — لمر، حقیقي سپوږمۍ او شفق قطبي (68.8° N)",
      solarTitle: "د لمر تعاملي لاره — هارسټاډ",
      moonTitle: "د نن سپوږمۍ او ۸ حقیقي پړاوونه",
      auroraTitle: "ژوندی شفق قطبي او قبله — هارسټاډ",
      illum: "روښنایي",
      lunarAge: "د سپوږمۍ عمر",
      days: "ورځې",
      daylight: "د ورځې اوږدوالی",
      altitude: "لوړوالی",
      hourLbl: "د وخت سلایډر (۲۴ ساعته)",
      modeToday: "نن",
      modePolar: "قطبي شپه (دسمبر)",
      modeMidnight: "د نیمې شپې لمر (جون)",
      east: "ختیځ",
      noon: "زوال",
      west: "لوېدیځ",
      sunHidden: "لمر تر افق لاندې (قطبي شپه)",
      sunMidnight: "د نیمې شپې لمر — ۲۴ ساعته",
      kpLbl: "د NOAA Kp شاخص",
      skyLbl: "اوس د هارسټاډ اسمان",
      skyDark: "تیاره قطبي اسمان — د شفق لپاره غوره",
      skyTwilight: "ماښام/سهار — منځنۍ لیدنه",
      skyBright: "روښانه ورځ — اوس شفق نه لیدل کېږي",
      auHigh: "په هارسټاډ کې د شفق قطبي لوړ چانس!",
      auMod: "په صفا اسمان کې د شفق ښه چانس",
      auLow: "اوس فعالیت ارام دی",
      auLoading: "له NOAA څخه ژوندی Kp اخیستل کېږي...",
      auOffline: "آفلاین اټکل (د تازه کولو لپاره کلیک وکړئ)",
      auUpdated: "تازه شو",
      btnRefreshAurora: "د شفق قطبي حالت اوس تازه کړئ",
      btnYrAurora: "Yr.no شفق هارسټاډ ↗",
      btnNoaaRadar: "د NOAA ژوندۍ نقشه ↗",
      qiblaTitle: "له هارسټاډ څخه د قبلې لوری",
      qiblaDesc: "\u2066Strandgata 19\u2069 (\u2066995 361 485\u2069):",
      qiblaBtn: "د قبلې قطب‌نما پرانیزئ",
      phases: ["نوې سپوږمۍ", "مخ پر ودې هلال", "لومړۍ ربعه", "مخ پر بشپړېدو", "بشپړه سپوږمۍ", "مخ پر کمېدو", "وروستۍ ربعه", "کمېدونکی هلال"],
      seasons: { polarNight: "قطبي شپه", midnightSun: "د نیمې شپې لمر", normal: "عادي لمریز دوران", longDay: "روښانه قطبي شپې" }
    }
  };

  let _simMode = "today";
  let _simHour = null;
  let _auroraCache = { kp: null, timeStr: "", fetchedAt: 0, loading: false, offline: false };

  function getUi(lang) {
    return ASTRO_I18N[lang] || ASTRO_I18N.nb;
  }

  function computeLunarMetrics(nowDate) {
    const d = nowDate instanceof Date ? nowDate : new Date();
    const SYNODIC = 29.53058867;
    const EPOCH_MS = Date.UTC(2000, 0, 6, 18, 14, 0);
    const diffDays = (d.getTime() - EPOCH_MS) / 86400000;
    const age = ((diffDays % SYNODIC) + SYNODIC) % SYNODIC;
    const frac = age / SYNODIC;
    const illumPct = Math.round(((1 - Math.cos(2 * Math.PI * frac)) / 2) * 100);
    const phaseIdx = Math.floor(((frac * 8) + 0.5) % 8);
    return { age: Math.round(age * 10) / 10, frac, illumPct, phaseIdx };
  }

  function computeHarstadSolarSim(mode, hourOverride) {
    const now = new Date();
    const yr = now.getUTCFullYear();
    let baseDate = now;
    if (mode === "polar") baseDate = new Date(Date.UTC(yr, 11, 21, 12, 0, 0));
    else if (mode === "midnight") baseDate = new Date(Date.UTC(yr, 5, 21, 12, 0, 0));
    const latRad = 68.798 * Math.PI / 180;
    const startOfYear = new Date(Date.UTC(baseDate.getUTCFullYear(), 0, 1));
    const dayOfYear = Math.floor((baseDate.getTime() - startOfYear.getTime()) / 86400000) + 1;
    const decl = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (284 + dayOfYear) / 365);
    const cosH = -Math.tan(latRad) * Math.tan(decl);
    let dayMins = 720;
    let seasonKey = "normal";
    if (cosH >= 1) {
      dayMins = 0;
      seasonKey = "polarNight";
    } else if (cosH <= -1) {
      dayMins = 1440;
      seasonKey = "midnightSun";
    } else {
      const H = Math.acos(cosH);
      dayMins = Math.round((2 * H * 180 / Math.PI) * 4);
      if (dayMins >= 1140) seasonKey = "longDay";
    }
    const nightMins = Math.max(0, 1440 - dayMins);
    const fmt = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    const effHour = typeof hourOverride === "number" ? hourOverride : (now.getHours() + now.getMinutes() / 60);
    const ha = (effHour - 12) * 15 * Math.PI / 180;
    const sinAlt = Math.sin(latRad) * Math.sin(decl) + Math.cos(latRad) * Math.cos(decl) * Math.cos(ha);
    const altDeg = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * 180 / Math.PI;
    const t = Math.max(0.06, Math.min(0.94, effHour / 24));
    const sunX = 24 + t * 272;
    const normAlt = Math.max(-1, Math.min(1, altDeg / 45));
    const aboveHorizon = seasonKey === "midnightSun" ? true : (seasonKey === "polarNight" ? false : altDeg >= 0);
    const sunY = aboveHorizon ? (102 - Math.max(12, normAlt * 76)) : (108 + Math.min(20, Math.abs(normAlt) * 24));
    return { dayStr: fmt(dayMins), nightStr: fmt(nightMins), seasonKey, altDeg, effHour, sunX, sunY, aboveHorizon };
  }

  function buildInteractiveSunArcHtml(solar, ui) {
    const sunSize = solar.aboveHorizon ? 54 : 36;
    const sunOp = solar.aboveHorizon ? "1" : "0.56";
    const sunCls = solar.aboveHorizon ? "nks-sun-halo" : "nks-sun-sub-img";
    const cx = 160, hy = 122, rOuter = 136;
    let ticksSvg = "";
    for (let deg = -80; deg <= 80; deg += 10) {
      const rad = (deg - 90) * Math.PI / 180;
      const isMaj = (deg % 20 === 0);
      const r1 = rOuter - (isMaj ? 8 : 5);
      const x1 = cx + Math.cos(rad) * r1;
      const y1 = hy + Math.sin(rad) * (r1 * 0.78);
      const x2 = cx + Math.cos(rad) * rOuter;
      const y2 = hy + Math.sin(rad) * (rOuter * 0.78);
      ticksSvg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--nks-arc-tick, #fff0bf)" stroke-opacity="${isMaj ? "0.95" : "0.48"}" stroke-width="${isMaj ? 1.25 : 0.75}"/>`;
    }
    const scaleX = (x) => (cx + (x - 160) * 1.16).toFixed(1);
    const scaleY = (y) => (hy + (y - 102) * 1.18).toFixed(1);
    const noonTxt = U.escapeHtml(ui.noon || "Zaval");
    const polarTxt = U.escapeHtml(ui.polarNight || "");
    return `
      <div class="nks-sun-arc-box is-unified-observatory">
        <svg class="nks-sun-arc-svg" viewBox="0 0 320 164" width="100%" height="176" role="img" aria-hidden="true">
          <defs>
            <radialGradient id="nksModalSkyDome" cx="50%" cy="76%" r="74%">
              <stop offset="0%" stop-color="var(--nks-arc-dome-0, #1f4d78)" stop-opacity="0.96"/>
              <stop offset="55%" stop-color="var(--nks-arc-dome-1, #0d2948)" stop-opacity="0.98"/>
              <stop offset="100%" stop-color="var(--nks-arc-dome-2, #061426)" stop-opacity="1"/>
            </radialGradient>
            <linearGradient id="nksModalSunGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="var(--nks-arc-gold-0, #d4a84e)" />
              <stop offset="50%" stop-color="var(--nks-arc-gold-1, #fff3c4)" />
              <stop offset="100%" stop-color="var(--nks-arc-gold-0, #d4a84e)" />
            </linearGradient>
            <linearGradient id="nksModalFjordMtn" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="var(--nks-arc-mtn-0, #2c4c6e)" stop-opacity="0.9"/>
              <stop offset="100%" stop-color="var(--nks-arc-mtn-1, #091d33)" stop-opacity="0.98"/>
            </linearGradient>
            <clipPath id="nksModalDomeClip">
              <path d="M 14 122 A 146 110 0 0 1 306 122 L 306 156 L 14 156 Z"/>
            </clipPath>
          </defs>
          <path d="M 14 122 A 146 110 0 0 1 306 122 L 306 154 L 14 154 Z" fill="url(#nksModalSkyDome)"/>
          <g clip-path="url(#nksModalDomeClip)">
            <path d="M 14 122 L 54 104 L 88 112 L 124 96 L 154 114 L 180 106 L 214 95 L 252 108 L 284 100 L 306 122 Z" fill="url(#nksModalFjordMtn)"/>
            <rect x="14" y="122" width="292" height="34" fill="var(--nks-arc-sub-fill, #061629)" opacity="0.88"/>
          </g>
          <path d="M 24 122 A 136 106 0 0 1 296 122" fill="none" stroke="url(#nksModalSunGold)" stroke-width="8" stroke-linecap="round" opacity="0.28"/>
          <path d="M 24 122 A 136 106 0 0 1 296 122" fill="none" stroke="url(#nksModalSunGold)" stroke-width="2.2"/>
          <path d="M 34 122 A 126 98 0 0 1 286 122" fill="none" stroke="var(--nks-arc-tick, rgba(255,240,191,0.5))" stroke-width="1"/>
          ${ticksSvg}
          <path d="M 24 122 Q 160 156 296 122" fill="none" stroke="var(--nks-arc-tick, rgba(255,240,191,0.48))" stroke-width="1.5" stroke-dasharray="5 4" />
          <line x1="8" y1="122" x2="312" y2="122" stroke="var(--nks-arc-horizon, rgba(255,243,196,0.68))" stroke-width="1.5" />
          <text x="160" y="11" text-anchor="middle" fill="var(--nks-arc-text, #fff0bf)" font-size="9" font-weight="800">${noonTxt}</text>
          ${polarTxt ? `<text x="160" y="148" text-anchor="middle" fill="var(--nks-arc-text, rgba(255,240,191,0.82))" font-size="7.8" font-weight="700">${polarTxt}</text>` : ""}
          <image href="images/sun-3d-gold.webp?v=${VER}" class="${sunCls}" x="${(Number(scaleX(solar.sunX)) - sunSize / 2).toFixed(1)}" y="${(Number(scaleY(solar.sunY)) - sunSize / 2).toFixed(1)}" width="${sunSize}" height="${sunSize}" opacity="${sunOp}" preserveAspectRatio="xMidYMid meet" />
        </svg>
        <div class="nks-arc-labels">
          <span>${U.escapeHtml(ui.east)}</span>
          <span>${U.escapeHtml(ui.noon)}</span>
          <span>${U.escapeHtml(ui.west)}</span>
        </div>
      </div>`;
  }

  function renderAuroraStatusBox(ui, liveSolar) {
    const box = document.getElementById("nks-aurora-status-box");
    if (!box) return;
    const skyKey = liveSolar.altDeg <= -6 ? "dark" : (liveSolar.altDeg <= 0 ? "twilight" : "bright");
    const skyTxt = skyKey === "dark" ? ui.skyDark : (skyKey === "twilight" ? ui.skyTwilight : ui.skyBright);

    if (_auroraCache.loading) {
      box.innerHTML = `<div class="nks-au-pill is-loading">⏳ ${U.escapeHtml(ui.auLoading)}</div>`;
      return;
    }

    const kpVal = typeof _auroraCache.kp === "number" ? _auroraCache.kp : 2.3;
    const isHigh = kpVal >= 4.0 && skyKey !== "bright";
    const isMod = kpVal >= 2.3 && kpVal < 4.0 && skyKey !== "bright";
    const pillCls = isHigh ? "is-high" : (isMod ? "is-mod" : "is-low");
    const verdict = skyKey === "bright" ? ui.skyBright : (isHigh ? ui.auHigh : (isMod ? ui.auMod : ui.auLow));
    const stampTxt = _auroraCache.offline
      ? ui.auOffline
      : (_auroraCache.timeStr ? `${ui.auUpdated}: ${_auroraCache.timeStr}` : "");

    box.innerHTML = `
      <div class="nks-au-pill ${pillCls}">
        <span class="nks-au-kp" dir="ltr">Kp ${kpVal.toFixed(1)}</span>
        <span class="nks-au-verdict">${U.escapeHtml(verdict)}</span>
      </div>
      <div class="nks-au-meta">
        <div><strong>${U.escapeHtml(ui.skyLbl)}:</strong> ${U.escapeHtml(skyTxt)}</div>
        ${stampTxt ? `<div class="nks-au-stamp">${U.escapeHtml(stampTxt)}</div>` : ""}
      </div>`;
  }

  async function fetchLiveAuroraKp(force) {
    const nowMs = Date.now();
    if (!force && _auroraCache.kp !== null && (nowMs - _auroraCache.fetchedAt) < 10 * 60 * 1000) {
      return;
    }
    _auroraCache.loading = true;
    _auroraCache.offline = false;
    const ui = getUi(B.getLang());
    const liveSolar = computeHarstadSolarSim("today", null);
    renderAuroraStatusBox(ui, liveSolar);

    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 5500) : null;
    try {
      const resp = await fetch("https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json", ctrl ? { signal: ctrl.signal } : undefined);
      if (!resp.ok) throw new Error("NOAA HTTP " + resp.status);
      const rows = await resp.json();
      let latestKp = null;
      if (Array.isArray(rows) && rows.length > 1) {
        for (let i = rows.length - 1; i >= 1; i--) {
          const val = parseFloat(rows[i] && rows[i][1]);
          if (Number.isFinite(val)) {
            latestKp = val;
            break;
          }
        }
      }
      if (latestKp === null) throw new Error("No numeric Kp");
      const nowD = new Date();
      _auroraCache = {
        kp: latestKp,
        timeStr: `${String(nowD.getHours()).padStart(2, "0")}:${String(nowD.getMinutes()).padStart(2, "0")}`,
        fetchedAt: Date.now(),
        loading: false,
        offline: false
      };
    } catch {
      _auroraCache = {
        kp: _auroraCache.kp !== null ? _auroraCache.kp : 2.3,
        timeStr: "",
        fetchedAt: Date.now(),
        loading: false,
        offline: true
      };
    } finally {
      if (timer) clearTimeout(timer);
      renderAuroraStatusBox(getUi(B.getLang()), computeHarstadSolarSim("today", null));
    }
  }

  function renderAstronomyModal() {
    const body = document.getElementById("astronomy-modal-body");
    const titleEl = document.getElementById("astronomy-modal-title");
    if (!body) return;
    const lang = B.getLang();
    const ui = getUi(lang);
    if (titleEl) titleEl.textContent = ui.title;

    const now = new Date();
    const moon = computeLunarMetrics(now);
    const curHour = typeof _simHour === "number" ? _simHour : now.getHours();
    const solar = computeHarstadSolarSim(_simMode, curHour);
    const liveSolar = computeHarstadSolarSim("today", null);
    const phaseName = (ui.phases && ui.phases[moon.phaseIdx]) || "";
    const seasonLbl = (ui.seasons && ui.seasons[solar.seasonKey]) || "";
    const sunStateNote = solar.seasonKey === "polarNight"
      ? ui.sunHidden
      : (solar.seasonKey === "midnightSun" ? ui.sunMidnight : seasonLbl);

    const allPhasesHtml = (ui.phases || []).map((pName, idx) => {
      const active = idx === moon.phaseIdx ? " is-current" : "";
      return `<div class="nks-moon-mini${active}">
        <img src="images/moon-phase-${idx}.webp?v=${VER}" class="nks-moon-photo-mini" alt="${U.escapeHtml(pName)}" width="42" height="42" loading="lazy" decoding="async" />
        <span>${U.escapeHtml(pName)}</span>
      </div>`;
    }).join("");

    const hourStr = `${String(Math.floor(curHour)).padStart(2, "0")}:00`;

    body.innerHTML = `
      <div class="nks-astro-grid-3">
        <section class="nks-astro-card nks-astro-panel">
          <h4 class="nks-astro-panel-title">☀️ ${U.escapeHtml(ui.solarTitle)}</h4>
          <div class="nks-astro-mode-pills" role="group">
            <button type="button" class="btn btn-sm ${_simMode === "today" ? "btn-primary" : "btn-outline"}" data-astro-mode="today">${U.escapeHtml(ui.modeToday)}</button>
            <button type="button" class="btn btn-sm ${_simMode === "polar" ? "btn-primary" : "btn-outline"}" data-astro-mode="polar">${U.escapeHtml(ui.modePolar)}</button>
            <button type="button" class="btn btn-sm ${_simMode === "midnight" ? "btn-primary" : "btn-outline"}" data-astro-mode="midnight">${U.escapeHtml(ui.modeMidnight)}</button>
          </div>
          <div id="nks-astro-sun-arc-wrap">${buildInteractiveSunArcHtml(solar, ui)}</div>
          <div class="nks-scrubber-bar">
            <label for="nks-astro-hour-range">${U.escapeHtml(ui.hourLbl)}: <bdi dir="ltr" class="nks-ltr-iso"><strong id="nks-astro-hour-val">${hourStr}</strong></bdi></label>
            <input type="range" id="nks-astro-hour-range" min="0" max="23" step="1" value="${Math.floor(curHour)}" />
          </div>
          <div class="nks-astro-desc" id="nks-astro-sun-note">${U.escapeHtml(sunStateNote)}</div>
          <div class="nks-astro-solar-row">
            <div class="nks-astro-metric">
              <span>${U.escapeHtml(ui.daylight)}</span>
              <strong dir="ltr" class="nks-ltr-iso">${U.escapeHtml(solar.dayStr)}</strong>
            </div>
            <div class="nks-astro-metric">
              <span>${U.escapeHtml(ui.altitude)}</span>
              <strong dir="ltr" class="nks-ltr-iso" id="nks-astro-alt-val">${solar.altDeg >= 0 ? "+" : ""}${solar.altDeg.toFixed(1)}°</strong>
            </div>
          </div>
        </section>

        <section class="nks-astro-card nks-astro-panel">
          <h4 class="nks-astro-panel-title">🌙 ${U.escapeHtml(ui.moonTitle)}</h4>
          <div class="nks-astro-moon-hero">
            <img src="images/moon-phase-${moon.phaseIdx}.webp?v=${VER}" class="nks-moon-photo-lg" alt="${U.escapeHtml(phaseName)}" width="112" height="112" loading="lazy" decoding="async" />
            <div class="nks-astro-stats">
              <div class="nks-astro-phase-name">${U.escapeHtml(phaseName)}</div>
              <div>${U.escapeHtml(ui.illum)}: <bdi dir="ltr" class="nks-ltr-iso"><strong>${moon.illumPct}%</strong></bdi></div>
              <div>${U.escapeHtml(ui.lunarAge)}: <bdi dir="ltr" class="nks-ltr-iso"><strong>${moon.age}</strong></bdi> ${U.escapeHtml(ui.days)}</div>
            </div>
          </div>
          <div class="nks-moon-strip">${allPhasesHtml}</div>
        </section>

        <section class="nks-astro-card nks-astro-panel">
          <h4 class="nks-astro-panel-title">🌌 ${U.escapeHtml(ui.auroraTitle)}</h4>
          <div class="nks-au-kicker">${U.escapeHtml(ui.kpLbl)}</div>
          <div id="nks-aurora-status-box"></div>
          <div class="nks-au-actions">
            <button type="button" class="btn btn-primary btn-sm" id="btn-astro-refresh-aurora">🔄 ${U.escapeHtml(ui.btnRefreshAurora)}</button>
            <a href="https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/1-291568/Norge/Troms/Harstad/Harstad" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.btnYrAurora)}</a>
            <a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.btnNoaaRadar)}</a>
          </div>
          <div class="nks-astro-qibla-box">
            <div class="nks-astro-qibla-head">🧭 ${U.escapeHtml(ui.qiblaTitle)}</div>
            <p class="nks-astro-desc">${U.escapeHtml(ui.qiblaDesc)} <bdi dir="ltr" class="nks-ltr-iso"><strong>146° SE</strong></bdi></p>
            <button type="button" class="btn btn-gold btn-sm" id="btn-astro-open-qibla">🧭 ${U.escapeHtml(ui.qiblaBtn)}</button>
          </div>
        </section>
      </div>
    `;

    renderAuroraStatusBox(ui, liveSolar);
    fetchLiveAuroraKp(false);

    body.querySelectorAll("[data-astro-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        _simMode = btn.getAttribute("data-astro-mode") || "today";
        if (_simMode === "today") _simHour = null;
        renderAstronomyModal();
      });
    });

    const rng = document.getElementById("nks-astro-hour-range");
    if (rng) {
      rng.addEventListener("input", () => {
        _simHour = parseInt(rng.value, 10) || 0;
        const sNow = computeHarstadSolarSim(_simMode, _simHour);
        const hVal = document.getElementById("nks-astro-hour-val");
        const wrap = document.getElementById("nks-astro-sun-arc-wrap");
        const altEl = document.getElementById("nks-astro-alt-val");
        const noteEl = document.getElementById("nks-astro-sun-note");
        if (hVal) hVal.textContent = `${String(_simHour).padStart(2, "0")}:00`;
        if (wrap) wrap.innerHTML = buildInteractiveSunArcHtml(sNow, ui);
        if (altEl) altEl.textContent = `${sNow.altDeg >= 0 ? "+" : ""}${sNow.altDeg.toFixed(1)}°`;
        if (noteEl) {
          const sLbl = (ui.seasons && ui.seasons[sNow.seasonKey]) || "";
          noteEl.textContent = sNow.seasonKey === "polarNight" ? ui.sunHidden : (sNow.seasonKey === "midnightSun" ? ui.sunMidnight : sLbl);
        }
      });
    }

    const refAuBtn = document.getElementById("btn-astro-refresh-aurora");
    if (refAuBtn) {
      refAuBtn.addEventListener("click", () => fetchLiveAuroraKp(true));
    }

    const qBtn = document.getElementById("btn-astro-open-qibla");
    if (qBtn) {
      qBtn.addEventListener("click", () => {
        const mAst = document.getElementById("modal-astronomy");
        if (mAst) mAst.classList.remove("open");
        const mosqTrigger = document.querySelector('[data-modal="modal-mosque"]');
        if (mosqTrigger) mosqTrigger.click();
      });
    }
  }

  window.__NKS_MOD_ASTRONOMY = {
    renderModal: renderAstronomyModal,
    getUi
  };
})();
