/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY ASTRONOMY & ANDALUSIAN EMBLEM MODULE (v12.14)
   - Loaded strictly on-demand (0 KB on initial mobile boot)
   - 100% offline local astronomical math for Harstad (68.798° N, 16.541° E):
     * Lunar phase, illumination %, lunar age & crisp inline SVG moon diagram
     * Arctic daylight/night duration & seasonal status (Polar Night / Midnight Sun)
     * Qibla 146° SE quick-launch to Mosque Compass
     * Lightweight architectural Andalusian 8-pointed geometric star emblem (SVG < 3 KB)
   - Full 9-language parity (nb, en, ar, so, tr, ku, ur, fa, ps) & WCAG 2.2 compliance
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const { U, S } = B;

  const ASTRO_I18N = {
    nb: {
      title: "Harstad Astronomi & Andalusisk Stjerne",
      btnLbl: "Astronomi & Månefase (Harstad)",
      moonTitle: "Månefase i dag",
      illum: "Belysning",
      lunarAge: "Månealder",
      days: "dager",
      solarTitle: "Arktisk dagslys — Harstad (68.8° N)",
      daylight: "Dagslys",
      night: "Natt",
      qiblaTitle: "Qibla-retning fra Harstad",
      qiblaDesc: "Retning mot Kaba i Mekka fra Strandgata 19, Harstad:",
      qiblaBtn: "Åpne Qibla-kompass",
      emblemTitle: "Andalusisk geometrisk stjerne",
      emblemDesc: "Åttetagget Rub el Hizb-geometri inspirert av klassisk andalusisk arkitektur — skarp vektorgrafikk uten tunge 3D-biblioteker.",
      phases: ["Nymåne", "Voksende sigd", "Første kvarter", "Voksende måne", "Fullmåne", "Avtagende måne", "Siste kvarter", "Avtagende sigd"],
      seasons: { polarNight: "Mørketid (Polarnatt)", midnightSun: "Midnattssol", normal: "Normal solgang", longDay: "Lyse netter" }
    },
    en: {
      title: "Harstad Astronomy & Andalusian Star",
      btnLbl: "Astronomy & Moon Phase (Harstad)",
      moonTitle: "Today's Lunar Phase",
      illum: "Illumination",
      lunarAge: "Lunar Age",
      days: "days",
      solarTitle: "Arctic Daylight — Harstad (68.8° N)",
      daylight: "Daylight",
      night: "Night",
      qiblaTitle: "Qibla Bearing from Harstad",
      qiblaDesc: "Direction toward the Kaaba in Makkah from Strandgata 19, Harstad:",
      qiblaBtn: "Open Qibla Compass",
      emblemTitle: "Andalusian Geometric Star",
      emblemDesc: "Eight-pointed Rub el Hizb geometry inspired by classical Andalusian architecture — crisp vector graphics with zero heavy 3D libraries.",
      phases: ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"],
      seasons: { polarNight: "Polar Night", midnightSun: "Midnight Sun", normal: "Regular Solar Cycle", longDay: "Bright Arctic Nights" }
    },
    ar: {
      title: "الفلك وهلال هارستاد والمجسّم الأندلسي",
      btnLbl: "الفلك وطور الهلال (هارستاد)",
      moonTitle: "طور القمر اليوم",
      illum: "نسبة الإضاءة",
      lunarAge: "عمر القمر",
      days: "يوماً",
      solarTitle: "النهار القطبي — هارستاد (68.8° N)",
      daylight: "ساعات النهار",
      night: "ساعات الليل",
      qiblaTitle: "اتجاه القبلة من هارستاد",
      qiblaDesc: "اتجاه الكعبة المشرفة من مقر المركز في هارستاد:",
      qiblaBtn: "فتح بوصلة القبلة",
      emblemTitle: "المجسّم الهندسي الأندلسي",
      emblemDesc: "نجمة أندلسية ثمانية هندسية مستوحاة من العمارة الإسلامية الكلاسيكية — خفيفة ومتجاوبة بدقة عالية دون إثقال الجوال.",
      phases: ["محاق (هلال جديد)", "هلال متزايد", "تربيع أول", "أحدب متزايد", "بدر مكتمل", "أحدب متناقص", "تربيع أخير", "هلال متناقص"],
      seasons: { polarNight: "الليل القطبي", midnightSun: "شمس منتصف الليل", normal: "دورة شمسية اعتيادية", longDay: "ليالٍ قطبية مضيئة" }
    },
    so: {
      title: "Xiddigiska Harstad & Xiddigta Andalus",
      btnLbl: "Xiddigiska & Dayaxa (Harstad)",
      moonTitle: "Wejiga Dayaxa Maanta",
      illum: "Iftiinka",
      lunarAge: "Da'da Dayaxa",
      days: "maalmood",
      solarTitle: "Iftiinka Maalinta — Harstad (68.8° N)",
      daylight: "Maalin",
      night: "Habeen",
      qiblaTitle: "Jihada Qiblada ee Harstad",
      qiblaDesc: "Jihada Kacbada ee Makka laga bilaabo Strandgata 19, Harstad:",
      qiblaBtn: "Fur Qibla-ka",
      emblemTitle: "Xiddigta Joomatari ee Andalus",
      emblemDesc: "Naqshad siddeed-geesood ah oo fufud oo ka tarjumaysa fanka Islaamka ee Andalus.",
      phases: ["Dayax Cusub", "Bil Curatay", "Rubuca Koowaad", "Dayax Weynaanaya", "Dayax Buuxa", "Dayax Yaraanaya", "Rubuca Dambe", "Bil Dhammaanaysa"],
      seasons: { polarNight: "Habeenka Qutbiga", midnightSun: "Qorraxda Saqda Dhexe", normal: "Wareegga Caadiga ah", longDay: "Habeenno Iftiin leh" }
    },
    tr: {
      title: "Harstad Astronomi & Endülüs Yıldızı",
      btnLbl: "Astronomi & Ay Evresi (Harstad)",
      moonTitle: "Bugünkü Ay Evresi",
      illum: "Aydınlanma",
      lunarAge: "Ay Yaşı",
      days: "gün",
      solarTitle: "Arktik Gün Işığı — Harstad (68.8° N)",
      daylight: "Gündüz",
      night: "Gece",
      qiblaTitle: "Harstad Kıble Açısı",
      qiblaDesc: "Strandgata 19, Harstad konumundan Kâbe yönü:",
      qiblaBtn: "Kıble Pusulasını Aç",
      emblemTitle: "Endülüs Geometrik Yıldızı",
      emblemDesc: "Klasik Endülüs mimarisinden ilham alan sekiz köşeli hafif vektör yıldız.",
      phases: ["Yeni Ay", "İlk Hilal", "İlk Dördün", "Şişkin Ay", "Dolunay", "Azalan Şişkin Ay", "Son Dördün", "Son Hilal"],
      seasons: { polarNight: "Kutup Gecesi", midnightSun: "Gece Yarısı Güneşi", normal: "Normal Güneş Döngüsü", longDay: "Aydınlık Arktik Geceleri" }
    },
    ku: {
      title: "Stêrnasîya Harstad & Stêrka Endulusê",
      btnLbl: "Stêrnasî & Qonaxa Heyvê",
      moonTitle: "Qonaxa Heyvê Îro",
      illum: "Ronahî",
      lunarAge: "Temenê Heyvê",
      days: "roj",
      solarTitle: "Ronahiya Rojê — Harstad (68.8° N)",
      daylight: "Roj",
      night: "Şev",
      qiblaTitle: "Arasteya Qibleyê li Harstadê",
      qiblaDesc: "Arasteya Kebeyê ji Strandgata 19, Harstad:",
      qiblaBtn: "Qiblenamayê Veke",
      emblemTitle: "Stêrka Geometrîk a Endulusê",
      emblemDesc: "Geometriya heşt-goşeyî ya sivik ji mîmariya klasîk a Endulusê.",
      phases: ["Heyva Nû", "Hîlala Nû", "Çaryeka Yekem", "Heyva Mezinbûyî", "Heyva Tijî", "Heyva Biçûkbûyî", "Çaryeka Dawî", "Hîlala Dawî"],
      seasons: { polarNight: "Şeva Qutbî", midnightSun: "Roja Nîvê Şevê", normal: "Gerîna Asayî ya Rojê", longDay: "Şevên Ronahî" }
    },
    ur: {
      title: "ہارسٹاڈ فلکیات اور اندلسی مجسّم",
      btnLbl: "فلکیات اور چاند کا مرحلہ",
      moonTitle: "آج چاند کا مرحلہ",
      illum: "روشنی",
      lunarAge: "چاند کی عمر",
      days: "دن",
      solarTitle: "قطبی دن کی روشنی — ہارسٹاڈ (68.8° N)",
      daylight: "دن کا دورانیہ",
      night: "رات کا دورانیہ",
      qiblaTitle: "ہارسٹاڈ سے قبلہ کا رخ",
      qiblaDesc: "ہارسٹاڈ مرکز سے خانہ کعبہ کی سمت:",
      qiblaBtn: "قبلہ کمپاس کھولیں",
      emblemTitle: "اندلسی جیومیٹرک ستارہ",
      emblemDesc: "کلاسیکی اندلسی فنِ تعمیر سے متاثر ہلکا پھلکا آٹھ کونوں والا ویکٹر ستارہ۔",
      phases: ["نیا چاند (محاق)", "بڑھتا ہلال", "پہلی تربیع", "بڑھتا چاند", "پورا چاند (بدر)", "گھٹتا چاند", "آخری تربیع", "گھٹتا ہلال"],
      seasons: { polarNight: "قطبی رات", midnightSun: "نصف شب کا سورج", normal: "معمول کا شمسی دور", longDay: "روشن قطبی راتیں" }
    },
    fa: {
      title: "نجوم هارستاد و ستاره اندلسی",
      btnLbl: "نجوم و فاز ماه (هارستاد)",
      moonTitle: "فاز ماه امروز",
      illum: "درخشندگی",
      lunarAge: "سن ماه",
      days: "روز",
      solarTitle: "روشنایی روز قطبی — هارستاد (68.8° N)",
      daylight: "طول روز",
      night: "طول شب",
      qiblaTitle: "جهت قبله از هارستاد",
      qiblaDesc: "زاویه قبله به سوی کعبه از مرکز نور هارستاد:",
      qiblaBtn: "باز کردن قطب‌نمای قبله",
      emblemTitle: "ستاره هندسی اندلسی",
      emblemDesc: "هندسه هشت‌پر کلاسیک اندلسی با گرافیک برداری سبک و سازگار با حالت روز و شب.",
      phases: ["ماه نو (محاق)", "هلال افزاینده", "تربیع اول", "کوژ افزاینده", "ماه کامل (بدر)", "کوژ کاهنده", "تربیع آخر", "هلال کاهنده"],
      seasons: { polarNight: "شب قطبی", midnightSun: "خورشید نیمه‌شب", normal: "چرخه عادی خورشید", longDay: "شب‌های روشن قطبی" }
    },
    ps: {
      title: "د هارسټاډ ستورپوهنه او اندلسي ستوری",
      btnLbl: "ستورپوهنه او د سپوږمۍ پړاو",
      moonTitle: "نن د سپوږمۍ پړاو",
      illum: "روښنایي",
      lunarAge: "د سپوږمۍ عمر",
      days: "ورځې",
      solarTitle: "قطبي ورځ — هارسټاډ (68.8° N)",
      daylight: "د ورځې اوږدوالی",
      night: "د شپې اوږدوالی",
      qiblaTitle: "له هارسټاډ څخه د قبلې لوری",
      qiblaDesc: "له هارسټاډ مرکز څخه د مکې مکرمې لوری:",
      qiblaBtn: "د قبلې قطب‌نما پرانیزئ",
      emblemTitle: "اندلسي هندسي ستوری",
      emblemDesc: "د کلاسیک اندلسي معمارۍ څخه اخیستل شوی سپک اته-کونجه ویکټور ستوری.",
      phases: ["نوې سپوږمۍ", "مخ پر ودې هلال", "لومړۍ ربعه", "مخ پر بشپړېدو", "بشپړه سپوږمۍ", "مخ پر کمېدو", "وروستۍ ربعه", "کمېدونکی هلال"],
      seasons: { polarNight: "قطبي شپه", midnightSun: "د نیمې شپې لمر", normal: "عادي لمریز دوران", longDay: "روښانه قطبي شپې" }
    }
  };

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

  function computeHarstadSolar(nowDate) {
    const d = nowDate instanceof Date ? nowDate : new Date();
    const latRad = 68.798 * Math.PI / 180;
    const startOfYear = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const dayOfYear = Math.floor((d.getTime() - startOfYear.getTime()) / 86400000) + 1;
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
    return { dayStr: fmt(dayMins), nightStr: fmt(nightMins), seasonKey };
  }

  function buildMoonSvg(frac) {
    const waxing = frac <= 0.5;
    const k = Math.cos(2 * Math.PI * frac);
    const rx = Math.max(0.5, Math.abs(k) * 34);
    const sweepOuter = waxing ? 1 : 0;
    const sweepInner = (waxing ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0));
    const pathD = `M 40 6 A 34 34 0 0 ${sweepOuter} 40 74 A ${rx.toFixed(1)} 34 0 0 ${sweepInner} 40 6 Z`;
    return `<svg class="nks-moon-svg" viewBox="0 0 80 80" width="76" height="76" role="img" aria-hidden="true">
      <circle cx="40" cy="40" r="34" fill="#0b2239" stroke="#c99738" stroke-width="2" />
      <path d="${pathD}" fill="#f6dc9b" />
    </svg>`;
  }

  function buildAndalusianStarSvg() {
    return `<svg class="nks-andalus-svg" viewBox="0 0 160 160" width="136" height="136" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="nksAndGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f6dc9b" />
          <stop offset="50%" stop-color="#c99738" />
          <stop offset="100%" stop-color="#8a6110" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="80" r="74" fill="none" stroke="url(#nksAndGold)" stroke-width="1.6" stroke-dasharray="4 3" />
      <rect x="34" y="34" width="92" height="92" rx="4" fill="rgba(201,151,56,0.10)" stroke="url(#nksAndGold)" stroke-width="2.4" />
      <rect x="34" y="34" width="92" height="92" rx="4" transform="rotate(45 80 80)" fill="rgba(18,60,105,0.12)" stroke="url(#nksAndGold)" stroke-width="2.4" />
      <circle cx="80" cy="80" r="24" fill="rgba(201,151,56,0.16)" stroke="url(#nksAndGold)" stroke-width="2" />
      <circle cx="80" cy="80" r="7" fill="url(#nksAndGold)" />
    </svg>`;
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
    const solar = computeHarstadSolar(now);
    const phaseName = (ui.phases && ui.phases[moon.phaseIdx]) || "";
    const seasonLbl = (ui.seasons && ui.seasons[solar.seasonKey]) || "";
    const showEmblem = vis.andalusEmblem !== false;

    body.innerHTML = `
      <div class="nks-astro-grid">
        <section class="nks-astro-card">
          <h4>🌙 ${U.escapeHtml(ui.moonTitle)}</h4>
          <div class="nks-astro-moon-row">
            ${buildMoonSvg(moon.frac)}
            <div class="nks-astro-stats">
              <div class="nks-astro-phase-name">${U.escapeHtml(phaseName)}</div>
              <div>${U.escapeHtml(ui.illum)}: <bdi dir="ltr" class="nks-ltr-iso"><strong>${moon.illumPct}%</strong></bdi></div>
              <div>${U.escapeHtml(ui.lunarAge)}: <bdi dir="ltr" class="nks-ltr-iso"><strong>${moon.age}</strong></bdi> ${U.escapeHtml(ui.days)}</div>
            </div>
          </div>
        </section>

        <section class="nks-astro-card">
          <h4>☀️ ${U.escapeHtml(ui.solarTitle)}</h4>
          <div class="nks-astro-season-pill">${U.escapeHtml(seasonLbl)}</div>
          <div class="nks-astro-solar-row">
            <div class="nks-astro-metric">
              <span>${U.escapeHtml(ui.daylight)}</span>
              <strong dir="ltr" class="nks-ltr-iso">${U.escapeHtml(solar.dayStr)}</strong>
            </div>
            <div class="nks-astro-metric">
              <span>${U.escapeHtml(ui.night)}</span>
              <strong dir="ltr" class="nks-ltr-iso">${U.escapeHtml(solar.nightStr)}</strong>
            </div>
          </div>
        </section>

        <section class="nks-astro-card">
          <h4>🧭 ${U.escapeHtml(ui.qiblaTitle)}</h4>
          <p class="nks-astro-desc">${U.escapeHtml(ui.qiblaDesc)} <bdi dir="ltr" class="nks-ltr-iso"><strong>146° SE</strong></bdi></p>
          <button type="button" class="btn btn-gold btn-sm" id="btn-astro-open-qibla">🧭 ${U.escapeHtml(ui.qiblaBtn)}</button>
        </section>

        ${showEmblem ? `
        <section class="nks-astro-card nks-astro-emblem-card">
          <h4>✨ ${U.escapeHtml(ui.emblemTitle)}</h4>
          <div class="nks-andalus-stage">${buildAndalusianStarSvg()}</div>
          <p class="nks-astro-desc">${U.escapeHtml(ui.emblemDesc)}</p>
        </section>` : ""}
      </div>
    `;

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
