/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY ASTRONOMY, 3D ASTROLABE & SEASONAL STUDIO (v12.16)
   - Loaded strictly on-demand (0 KB initial boot, 100% offline math for Harstad 68.798° N)
   - Proposal 1: Lightweight lazy-loaded 3D transparent WebP Astrolabe, Gold Sun & 17. mai Badge
   - Proposal 2: Interactive 24h solar-arc time scrubber & Today / Polar Night / Midnight Sun comparator
   - Proposal 3: Instant preview & Greeting Card Studio launch for 17. mai & New Year 2027
   - Full 9-language parity (nb, en, ar, so, tr, ku, ur, fa, ps) & WCAG 2.2 compliance
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const { U, S } = B;
  const VER = "12.16";

  const ASTRO_I18N = {
    nb: {
      title: "Harstad Astronomi, 3D-Astrolab & Solbane",
      moonTitle: "Månefase i dag & 8 faser",
      illum: "Belysning",
      lunarAge: "Månealder",
      days: "dager",
      solarTitle: "Interaktiv solbane — Harstad (68.8° N)",
      daylight: "Dagslys",
      night: "Natt",
      altitude: "Solhøyde",
      hourLbl: "Klokkeslett (24t)",
      modeToday: "I dag",
      modePolar: "Mørketid (Des)",
      modeMidnight: "Midnattssol (Jun)",
      east: "Øst",
      noon: "Zaval",
      west: "Vest",
      sunHidden: "Solen er under horisonten (Polarnatt)",
      sunMidnight: "Midnattssol — synlig 24 timer",
      auroraTitle: "Nordlys, Himmel & Qibla",
      auroraDesc: "Sjekk mørketid og klar himmel i Harstad. Org.nr. 995 361 485.",
      qiblaDesc: "Retning mot Kaba i Mekka fra Strandgata 19, Harstad:",
      qiblaBtn: "Åpne Qibla-kompass",
      emblemTitle: "Historisk metall-astrolab med gullinnlegg",
      emblemDesc: "3D-metallastrolab med gullgravering lastet ved behov — stopper automatisk ved redusert bevegelse.",
      seasonalTitle: "17. mai & Nyttår 2027 (Tema & Kort)",
      btn17Mai: "Forhåndsvis 17. mai",
      btnNewYear: "Forhåndsvis Nyttår",
      btnResetTheme: "Tilbakestill",
      btnCard17Mai: "Lag 17. mai-kort",
      btnCardNewYear: "Lag Nyttårskort",
      phases: ["Nymåne", "Voksende sigd", "Første kvarter", "Voksende måne", "Fullmåne", "Avtagende måne", "Siste kvarter", "Avtagende sigd"],
      seasons: { polarNight: "Mørketid (Polarnatt)", midnightSun: "Midnattssol", normal: "Normal solgang", longDay: "Lyse netter" }
    },
    en: {
      title: "Harstad Astronomy, 3D Astrolabe & Sun Arc",
      moonTitle: "Today's Lunar Phase & 8 Phases",
      illum: "Illumination",
      lunarAge: "Lunar Age",
      days: "days",
      solarTitle: "Interactive Sun Arc — Harstad (68.8° N)",
      daylight: "Daylight",
      night: "Night",
      altitude: "Altitude",
      hourLbl: "Time of Day (24h)",
      modeToday: "Today",
      modePolar: "Polar Night (Dec)",
      modeMidnight: "Midnight Sun (Jun)",
      east: "East",
      noon: "Noon",
      west: "West",
      sunHidden: "Sun below horizon (Polar Night)",
      sunMidnight: "Midnight Sun — visible 24 hours",
      auroraTitle: "Aurora, Sky & Qibla",
      auroraDesc: "Track Arctic darkness and evening viewing conditions in Harstad. Org.nr. 995 361 485.",
      qiblaDesc: "Direction toward the Kaaba in Makkah from Strandgata 19, Harstad:",
      qiblaBtn: "Open Qibla Compass",
      emblemTitle: "Historical Metal & Gold Astrolabe",
      emblemDesc: "Lazy-loaded 3D dark bronze astrolabe with antique gold inlay — respects prefers-reduced-motion.",
      seasonalTitle: "17. mai & New Year 2027 (Themes & Cards)",
      btn17Mai: "Preview 17. mai",
      btnNewYear: "Preview New Year",
      btnResetTheme: "Reset",
      btnCard17Mai: "Create 17. mai Card",
      btnCardNewYear: "Create New Year Card",
      phases: ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"],
      seasons: { polarNight: "Polar Night", midnightSun: "Midnight Sun", normal: "Regular Solar Cycle", longDay: "Bright Arctic Nights" }
    },
    ar: {
      title: "فلك هارستاد والأسطرلاب المعدني ومسار الشمس",
      moonTitle: "طور القمر اليوم والأطوار الثمانية",
      illum: "نسبة الإضاءة",
      lunarAge: "عمر القمر",
      days: "يوماً",
      solarTitle: "مسار الشمس التفاعلي — هارستاد (68.8° N)",
      daylight: "ساعات النهار",
      night: "ساعات الليل",
      altitude: "ارتفاع الشمس",
      hourLbl: "تمرير الوقت (24 ساعة)",
      modeToday: "اليوم",
      modePolar: "الليل القطبي (ديسمبر)",
      modeMidnight: "شمس منتصف الليل (يونيو)",
      east: "شرق",
      noon: "زوال",
      west: "غرب",
      sunHidden: "الشمس تحت الأفق (الليل القطبي)",
      sunMidnight: "شمس منتصف الليل — مرئية 24 ساعة",
      auroraTitle: "الشفق القطبي وحالة السماء والقبلة",
      auroraDesc: "متابعة الظلمة القطبية وصفاء سماء هارستاد. الرقم التنظيمي: \u2066995 361 485\u2069.",
      qiblaDesc: "اتجاه الكعبة المشرفة من مقر المركز في هارستاد:",
      qiblaBtn: "فتح بوصلة القبلة",
      emblemTitle: "الأسطرلاب المعدني التاريخي المطعّم بالذهب",
      emblemDesc: "مجسّم برونزي داكن مطعّم بنقوش ذهبية يُحمَّل عند الطلب فقط ويتوقف تلقائياً عند تفعيل تقليل الحركة.",
      seasonalTitle: "اليوم الوطني 17 مايو والسنة الجديدة 2027",
      btn17Mai: "معاينة 17 مايو",
      btnNewYear: "معاينة السنة الجديدة",
      btnResetTheme: "استعادة",
      btnCard17Mai: "بطاقة 17 مايو",
      btnCardNewYear: "بطاقة السنة الجديدة",
      phases: ["محاق (هلال جديد)", "هلال متزايد", "تربيع أول", "أحدب متزايد", "بدر مكتمل", "أحدب متناقص", "تربيع أخير", "هلال متناقص"],
      seasons: { polarNight: "الليل القطبي", midnightSun: "شمس منتصف الليل", normal: "دورة شمسية اعتيادية", longDay: "ليالٍ قطبية مضيئة" }
    },
    so: {
      title: "Xiddigiska Harstad, 3D Astrolabe & Qorraxda",
      moonTitle: "Wejiga Dayaxa Maanta (8 Weji)",
      illum: "Iftiinka",
      lunarAge: "Da'da Dayaxa",
      days: "maalmood",
      solarTitle: "Socodka Qorraxda — Harstad (68.8° N)",
      daylight: "Maalin",
      night: "Habeen",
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
      auroraTitle: "Ifka Waqooyi & Qiblada",
      auroraDesc: "La soco mugdiga qutbiga ee Harstad. Org.nr. 995 361 485.",
      qiblaDesc: "Jihada Kacbada ee Makka laga bilaabo Strandgata 19, Harstad:",
      qiblaBtn: "Fur Qibla-ka",
      emblemTitle: "Astrolabe Bir & Dahab ah",
      emblemDesc: "Astrolabe 3D ah oo si degan u wareega marka la furo oo keliya.",
      seasonalTitle: "17. mai & Sannadka Cusub 2027",
      btn17Mai: "Eeg 17. mai",
      btnNewYear: "Eeg Sannadka Cusub",
      btnResetTheme: "Dib u celi",
      btnCard17Mai: "Kaarka 17. mai",
      btnCardNewYear: "Kaarka Sannadka",
      phases: ["Dayax Cusub", "Bil Curatay", "Rubuca Koowaad", "Dayax Weynaanaya", "Dayax Buuxa", "Dayax Yaraanaya", "Rubuca Dambe", "Bil Dhammaanaysa"],
      seasons: { polarNight: "Habeenka Qutbiga", midnightSun: "Qorraxda Saqda Dhexe", normal: "Wareegga Caadiga ah", longDay: "Habeenno Iftiin leh" }
    },
    tr: {
      title: "Harstad Astronomi, 3D Usturlap & Güneş Yayı",
      moonTitle: "Bugünkü Ay Evresi & 8 Evre",
      illum: "Aydınlanma",
      lunarAge: "Ay Yaşı",
      days: "gün",
      solarTitle: "Etkileşimli Güneş Yayı — Harstad (68.8° N)",
      daylight: "Gündüz",
      night: "Gece",
      altitude: "Yükseklik",
      hourLbl: "Saat (24s)",
      modeToday: "Bugün",
      modePolar: "Kutup Gecesi (Ara)",
      modeMidnight: "Gece Yarısı (Haz)",
      east: "Doğu",
      noon: "Zeval",
      west: "Batı",
      sunHidden: "Güneş ufkun altında (Kutup Gecesi)",
      sunMidnight: "Gece Yarısı Güneşi — 24 saat",
      auroraTitle: "Kutup Işıkları & Kıble",
      auroraDesc: "Harstad gökyüzü ve karanlık durumu. Org.nr. 995 361 485.",
      qiblaDesc: "Strandgata 19, Harstad konumundan Kâbe yönü:",
      qiblaBtn: "Kıble Pusulasını Aç",
      emblemTitle: "Altın İşlemeli Tarihî Metal Usturlap",
      emblemDesc: "İsteğe bağlı yüklenen 3D bronz ve altın usturlap — hareket azaltmaya duyarlıdır.",
      seasonalTitle: "17 Mayıs & Yeni Yıl 2027",
      btn17Mai: "17 Mayıs Önizle",
      btnNewYear: "Yeni Yıl Önizle",
      btnResetTheme: "Sıfırla",
      btnCard17Mai: "17 Mayıs Kartı",
      btnCardNewYear: "Yeni Yıl Kartı",
      phases: ["Yeni Ay", "İlk Hilal", "İlk Dördün", "Şişkin Ay", "Dolunay", "Azalan Şişkin Ay", "Son Dördün", "Son Hilal"],
      seasons: { polarNight: "Kutup Gecesi", midnightSun: "Gece Yarısı Güneşi", normal: "Normal Güneş Döngüsü", longDay: "Aydınlık Arktik Geceleri" }
    },
    ku: {
      title: "Stêrnasîya Harstad, Astrolab & Rêça Rojê",
      moonTitle: "Qonaxa Heyvê Îro & 8 Qonax",
      illum: "Ronahî",
      lunarAge: "Temenê Heyvê",
      days: "roj",
      solarTitle: "Rêça Rojê ya Çalak — Harstad (68.8° N)",
      daylight: "Roj",
      night: "Şev",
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
      auroraTitle: "Ronahiya Bakur & Qible",
      auroraDesc: "Rewşa ezmanê Harstadê bişopînin. Org.nr. 995 361 485.",
      qiblaDesc: "Arasteya Kebeyê ji Strandgata 19, Harstad:",
      qiblaBtn: "Qiblenamayê Veke",
      emblemTitle: "Astrolaba Metalî ya Zêrîn",
      emblemDesc: "Astrolaba 3D ya dîrokî bi zêrînkirin — li gorî kêmkirina tevgerê ye.",
      seasonalTitle: "17. mai & Sala Nû 2027",
      btn17Mai: "Pêşdîtina 17. mai",
      btnNewYear: "Pêşdîtina Sala Nû",
      btnResetTheme: "Sifir bike",
      btnCard17Mai: "Karta 17. mai",
      btnCardNewYear: "Karta Sala Nû",
      phases: ["Heyva Nû", "Hîlala Nû", "Çaryeka Yekem", "Heyva Mezinbûyî", "Heyva Tijî", "Heyva Biçûkbûyî", "Çaryeka Dawî", "Hîlala Dawî"],
      seasons: { polarNight: "Şeva Qutbî", midnightSun: "Roja Nîvê Şevê", normal: "Gerîna Asayî ya Rojê", longDay: "Şevên Ronahî" }
    },
    ur: {
      title: "ہارسٹاڈ فلکیات، 3D اسطرلاب اور سورج کا قوس",
      moonTitle: "آج چاند کا مرحلہ اور 8 مراحل",
      illum: "روشنی",
      lunarAge: "چاند کی عمر",
      days: "دن",
      solarTitle: "انٹرایکٹو سورج کا قوس — ہارسٹاڈ (68.8° N)",
      daylight: "دن کا دورانیہ",
      night: "رات کا دورانیہ",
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
      auroraTitle: "شفقِ قطبی اور قبلہ",
      auroraDesc: "ہارسٹاڈ میں آسمان کی کیفیت اور تاریکی۔ تنظیمی نمبر: \u2066995 361 485\u2069۔",
      qiblaDesc: "ہارسٹاڈ مرکز سے خانہ کعبہ کی سمت:",
      qiblaBtn: "قبلہ کمپاس کھولیں",
      emblemTitle: "سنہری نقش والا تاریخی دھاتی اسطرلاب",
      emblemDesc: "تاریخی کانسی اور سنہری نقش والا 3D اسطرلاب جو صرف ضرورت پر لوڈ ہوتا ہے۔",
      seasonalTitle: "قومی دن 17 مئی اور نیا سال 2027",
      btn17Mai: "17 مئی پیش نظارہ",
      btnNewYear: "نیا سال پیش نظارہ",
      btnResetTheme: "ری سیٹ",
      btnCard17Mai: "17 مئی کارڈ",
      btnCardNewYear: "نیا سال کارڈ",
      phases: ["نیا چاند (محاق)", "بڑھتا ہلال", "پہلی تربیع", "بڑھتا چاند", "پورا چاند (بدر)", "گھٹتا چاند", "آخری تربیع", "گھٹتا ہلال"],
      seasons: { polarNight: "قطبی رات", midnightSun: "نصف شب کا سورج", normal: "معمول کا شمسی دور", longDay: "روشن قطبی راتیں" }
    },
    fa: {
      title: "نجوم هارستاد، اسطرلاب سه‌بعدی و قوس خورشید",
      moonTitle: "فاز ماه امروز و ۸ فاز ماه",
      illum: "درخشندگی",
      lunarAge: "سن ماه",
      days: "روز",
      solarTitle: "قوس تعاملی خورشید — هارستاد (68.8° N)",
      daylight: "طول روز",
      night: "طول شب",
      altitude: "ارتفاع خورشید",
      hourLbl: "لغزنده زمان (۲۴ ساعت)",
      modeToday: "امروز",
      modePolar: "شب قطبی (دسامبر)",
      modeMidnight: "خورشید نیمه‌شب (ژوئن)",
      east: "شرق",
      noon: "زوال",
      west: "غرب",
      sunHidden: "خورشید زیر افق (شب قطبی)",
      sunMidnight: "خورشید نیمه‌شب — ۲۴ ساعته",
      auroraTitle: "شفق قطبی، آسمان و قبله",
      auroraDesc: "بررسی تاریکی قطبی و آسمان هارستاد. شماره ثبت: \u2066995 361 485\u2069.",
      qiblaDesc: "زاویه قبله به سوی کعبه از مرکز نور هارستاد:",
      qiblaBtn: "باز کردن قطب‌نمای قبله",
      emblemTitle: "اسطرلاب فلزی تاریخی طلاکوب",
      emblemDesc: "اسطرلاب برنزی تیره با نقش طلایی سه‌بعدی و بارگذاری تنبل، سازگار با کاهش حرکت.",
      seasonalTitle: "روز ملی ۱۷ مه و سال نو ۲۰۲۷",
      btn17Mai: "پیش‌نمایش ۱۷ مه",
      btnNewYear: "پیش‌نمایش سال نو",
      btnResetTheme: "بازنشانی",
      btnCard17Mai: "کارت ۱۷ مه",
      btnCardNewYear: "کارت سال نو",
      phases: ["ماه نو (محاق)", "هلال افزاینده", "تربیع اول", "کوژ افزاینده", "ماه کامل (بدر)", "کوژ کاهنده", "تربیع آخر", "هلال کاهنده"],
      seasons: { polarNight: "شب قطبی", midnightSun: "خورشید نیمه‌شب", normal: "چرخه عادی خورشید", longDay: "شب‌های روشن قطبی" }
    },
    ps: {
      title: "د هارسټاډ ستورپوهنه، 3D اسطرلاب او د لمر قوس",
      moonTitle: "نن د سپوږمۍ پړاو او ۸ پړاوونه",
      illum: "روښنایي",
      lunarAge: "د سپوږمۍ عمر",
      days: "ورځې",
      solarTitle: "د لمر تعاملي لاره — هارسټاډ (68.8° N)",
      daylight: "د ورځې اوږدوالی",
      night: "د شپې اوږدوالی",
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
      auroraTitle: "شفق قطبي، اسمان او قبله",
      auroraDesc: "په هارسټاډ کې د شپې تیاره او اسمان. د ثبت شمېره: \u2066995 361 485\u2069.",
      qiblaDesc: "له هارسټاډ مرکز څخه د مکې مکرمې لوری:",
      qiblaBtn: "د قبلې قطب‌نما پرانیزئ",
      emblemTitle: "په سرو زرو سینګار شوی تاریخي اسطرلاب",
      emblemDesc: "تاریخي برونزي اسطرلاب د سرو زرو نقشونو سره — یوازې د اړتیا پر مهال لوډ کېږي.",
      seasonalTitle: "ملي ورځ ۱۷ مه او نوی کال ۲۰۲۷",
      btn17Mai: "د ۱۷ مې لیدنه",
      btnNewYear: "د نوي کال لیدنه",
      btnResetTheme: "بیا تنظیم",
      btnCard17Mai: "د ۱۷ مې کارت",
      btnCardNewYear: "د نوي کال کارت",
      phases: ["نوې سپوږمۍ", "مخ پر ودې هلال", "لومړۍ ربعه", "مخ پر بشپړېدو", "بشپړه سپوږمۍ", "مخ پر کمېدو", "وروستۍ ربعه", "کمېدونکی هلال"],
      seasons: { polarNight: "قطبي شپه", midnightSun: "د نیمې شپې لمر", normal: "عادي لمریز دوران", longDay: "روښانه قطبي شپې" }
    }
  };

  let _simMode = "today"; // today | polar | midnight
  let _simHour = null;    // null = current hour, or 0..23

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
    const t = Math.max(0.05, Math.min(0.95, effHour / 24));
    const sunX = 24 + t * 272;
    const normAlt = Math.max(-1, Math.min(1, altDeg / 45));
    const aboveHorizon = seasonKey === "midnightSun" ? true : (seasonKey === "polarNight" ? false : altDeg >= 0);
    const sunY = aboveHorizon ? (96 - Math.max(10, normAlt * 72)) : (102 + Math.min(18, Math.abs(normAlt) * 24));
    return { dayStr: fmt(dayMins), nightStr: fmt(nightMins), seasonKey, altDeg, effHour, sunX, sunY, aboveHorizon };
  }

  function buildMoonSvg(frac, size) {
    const sz = size || 72;
    const waxing = frac <= 0.5;
    const k = Math.cos(2 * Math.PI * frac);
    const rx = Math.max(0.5, Math.abs(k) * 34);
    const sweepOuter = waxing ? 1 : 0;
    const sweepInner = (waxing ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0));
    const pathD = `M 40 6 A 34 34 0 0 ${sweepOuter} 40 74 A ${rx.toFixed(1)} 34 0 0 ${sweepInner} 40 6 Z`;
    return `<svg class="nks-moon-svg" viewBox="0 0 80 80" width="${sz}" height="${sz}" role="img" aria-hidden="true">
      <circle cx="40" cy="40" r="34" fill="#0b2239" stroke="#c99738" stroke-width="2" />
      <path d="${pathD}" fill="#f6dc9b" />
    </svg>`;
  }

  function buildInteractiveSunArcHtml(solar, ui) {
    const sunSvgNode = solar.aboveHorizon
      ? `<image href="images/sun-3d-gold.webp?v=${VER}" class="nks-sun-halo" x="${(solar.sunX - 22).toFixed(1)}" y="${(solar.sunY - 22).toFixed(1)}" width="44" height="44" preserveAspectRatio="xMidYMid meet" />`
      : `<circle cx="${solar.sunX.toFixed(1)}" cy="${solar.sunY.toFixed(1)}" r="8" fill="rgba(201,151,56,0.35)" stroke="#f6dc9b" stroke-width="1.8" stroke-dasharray="3 2" />`;
    return `
      <div class="nks-sun-arc-box">
        <svg class="nks-sun-arc-svg" viewBox="0 0 320 132" width="100%" height="132" role="img" aria-hidden="true">
          <defs>
            <linearGradient id="nksModalSunGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#8a6110" />
              <stop offset="50%" stop-color="#f6dc9b" />
              <stop offset="100%" stop-color="#8a6110" />
            </linearGradient>
          </defs>
          <path d="M 24 96 Q 160 -10 296 96" fill="none" stroke="url(#nksModalSunGold)" stroke-width="2.4" />
          <path d="M 24 96 Q 160 128 296 96" fill="none" stroke="rgba(227,185,99,0.45)" stroke-width="1.5" stroke-dasharray="5 4" />
          <line x1="12" y1="96" x2="308" y2="96" stroke="rgba(246,220,155,0.5)" stroke-width="1.4" />
          ${sunSvgNode}
        </svg>
        <div class="nks-arc-labels">
          <span>${U.escapeHtml(ui.east)}</span>
          <span>${U.escapeHtml(ui.noon)}</span>
          <span>${U.escapeHtml(ui.west)}</span>
        </div>
      </div>`;
  }

  function setPreviewTheme(themeName) {
    if (typeof window.NKS_APPLY_CIVIC_THEME === "function") {
      window.NKS_APPLY_CIVIC_THEME(themeName || "");
      return;
    }
    const html = document.documentElement;
    if (!themeName) html.removeAttribute("data-nks-holiday-preview");
    else html.setAttribute("data-nks-holiday-preview", themeName);
  }

  function renderAstronomyModal() {
    const body = document.getElementById("astronomy-modal-body");
    const titleEl = document.getElementById("astronomy-modal-title");
    if (!body) return;
    const lang = B.getLang();
    const ui = getUi(lang);
    const vis = (S.get().visibility) || {};
    if (titleEl) titleEl.textContent = ui.title;

    const now = new Date();
    const moon = computeLunarMetrics(now);
    const curHour = typeof _simHour === "number" ? _simHour : now.getHours();
    const solar = computeHarstadSolarSim(_simMode, curHour);
    const phaseName = (ui.phases && ui.phases[moon.phaseIdx]) || "";
    const seasonLbl = (ui.seasons && ui.seasons[solar.seasonKey]) || "";
    const sunStateNote = solar.seasonKey === "polarNight"
      ? ui.sunHidden
      : (solar.seasonKey === "midnightSun" ? ui.sunMidnight : seasonLbl);
    const showEmblem = vis.andalusEmblem !== false;

    const allPhasesHtml = (ui.phases || []).map((pName, idx) => {
      const f = idx / 8;
      const active = idx === moon.phaseIdx ? " is-current" : "";
      return `<div class="nks-moon-mini${active}">${buildMoonSvg(f, 34)}<span>${U.escapeHtml(pName)}</span></div>`;
    }).join("");

    const hourStr = `${String(Math.floor(curHour)).padStart(2, "0")}:00`;

    body.innerHTML = `
      <div class="nks-astro-grid">
        <section class="nks-astro-card">
          <h4>☀️ ${U.escapeHtml(ui.solarTitle)}</h4>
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

        <section class="nks-astro-card">
          <h4>🌙 ${U.escapeHtml(ui.moonTitle)}</h4>
          <div class="nks-astro-moon-row">
            ${buildMoonSvg(moon.frac, 72)}
            <div class="nks-astro-stats">
              <div class="nks-astro-phase-name">${U.escapeHtml(phaseName)}</div>
              <div>${U.escapeHtml(ui.illum)}: <bdi dir="ltr" class="nks-ltr-iso"><strong>${moon.illumPct}%</strong></bdi></div>
              <div>${U.escapeHtml(ui.lunarAge)}: <bdi dir="ltr" class="nks-ltr-iso"><strong>${moon.age}</strong></bdi> ${U.escapeHtml(ui.days)}</div>
            </div>
          </div>
          <div class="nks-moon-strip">${allPhasesHtml}</div>
        </section>

        ${showEmblem ? `
        <section class="nks-astro-card nks-astro-emblem-card">
          <h4>✨ ${U.escapeHtml(ui.emblemTitle)}</h4>
          <div class="nks-andalus-stage nks-astro-3d-stage">
            <img src="images/astrolabe-metal-gold.webp?v=${VER}" class="nks-andalus-svg nks-astrolabe-3d-img" alt="" width="148" height="148" loading="lazy" decoding="async" />
          </div>
          <p class="nks-astro-desc">${U.escapeHtml(ui.emblemDesc)}</p>
        </section>` : ""}

        <section class="nks-astro-card">
          <h4>🌌 ${U.escapeHtml(ui.auroraTitle)}</h4>
          <p class="nks-astro-desc">${U.escapeHtml(ui.auroraDesc)}</p>
          <p class="nks-astro-desc">${U.escapeHtml(ui.qiblaDesc)} <bdi dir="ltr" class="nks-ltr-iso"><strong>146° SE</strong></bdi></p>
          <button type="button" class="btn btn-gold btn-sm" id="btn-astro-open-qibla">🧭 ${U.escapeHtml(ui.qiblaBtn)}</button>
        </section>

        <section class="nks-astro-card">
          <div class="nks-seasonal-card-head">
            <img src="images/badge-17mai-gold.webp?v=${VER}" class="nks-badge-17mai-mini" alt="" width="44" height="44" loading="lazy" decoding="async" />
            <h4>${U.escapeHtml(ui.seasonalTitle)}</h4>
          </div>
          <div class="nks-theme-preview-actions">
            <button type="button" class="btn btn-outline btn-sm" data-nks-preview-theme="national-17mai">${U.escapeHtml(ui.btn17Mai)}</button>
            <button type="button" class="btn btn-outline btn-sm" data-nks-preview-theme="new-year-gold">${U.escapeHtml(ui.btnNewYear)}</button>
            <button type="button" class="btn btn-sm" data-nks-preview-theme="">${U.escapeHtml(ui.btnResetTheme)}</button>
          </div>
          <div class="nks-theme-preview-actions">
            <button type="button" class="btn btn-primary btn-sm" data-nks-open-studio="national_17mai">🇳🇴 ${U.escapeHtml(ui.btnCard17Mai)}</button>
            <button type="button" class="btn btn-gold btn-sm" data-nks-open-studio="new_year">✨ ${U.escapeHtml(ui.btnCardNewYear)}</button>
          </div>
        </section>
      </div>
    `;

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

    const qBtn = document.getElementById("btn-astro-open-qibla");
    if (qBtn) {
      qBtn.addEventListener("click", () => {
        const mAst = document.getElementById("modal-astronomy");
        if (mAst) mAst.classList.remove("open");
        const mosqTrigger = document.querySelector('[data-modal="modal-mosque"]');
        if (mosqTrigger) mosqTrigger.click();
      });
    }

    body.querySelectorAll("[data-nks-preview-theme]").forEach((btn) => {
      btn.addEventListener("click", () => setPreviewTheme(btn.getAttribute("data-nks-preview-theme") || ""));
    });

    body.querySelectorAll("[data-nks-open-studio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const occ = btn.getAttribute("data-nks-open-studio") || "national_17mai";
        const mAst = document.getElementById("modal-astronomy");
        if (mAst) mAst.classList.remove("open");
        if (typeof window.NKS_OPEN_GREETING_STUDIO === "function") {
          window.NKS_OPEN_GREETING_STUDIO(occ);
        } else if (B && typeof B.openModal === "function") {
          window.__NKS_PENDING_STUDIO_OCC = occ;
          B.openModal("modal-greeting-studio");
        }
      });
    });
  }

  window.__NKS_MOD_ASTRONOMY = {
    renderModal: renderAstronomyModal,
    getUi
  };
})();
