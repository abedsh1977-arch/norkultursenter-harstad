let currentLang = localStorage.getItem("nks_lang") || "nb";
let currentSlide = 0;
let slideInterval = null;
let currentNewsFilter = "all";

const DEFAULT_SLIDES = [
  {
    id: 0,
    image: "images/mosque-exterior.jpg",
    badge: { nb: "Apotekergården • Strandgata 19", en: "Apotekergården • Strandgata 19", ar: "مبنى المركز • Strandgata 19", ur: "مسجد کی عمارت • Strandgata 19" },
    title: {
      nb: "Nor Kultursenter Harstad – Et åpent samlingspunkt i sentrum",
      en: "Nor Kultursenter Harstad – An Open Community Center in Town",
      ar: "مركز نور الثقافي هارستاد – بيتنا الجامع في قلب المدينة",
      ur: "نور کلچرل سینٹر ہارسٹاد – شہر کے مرکز میں ہمارا کمیونٹی سینٹر"
    },
    summary: {
      nb: "Vårt historiske bygg i Strandgata 19 (1 291 m², gjeldfri eiendom) rommer bønnerom, undervisning og aktiviteter for hele familien.",
      en: "Our historic building at Strandgata 19 (1,291 m², debt-free property) hosts prayers, education, and activities for the whole family.",
      ar: "مبنانا التاريخي في Strandgata 19 (بمساحة 1,291 م²، خالٍ من القروض) يحتضن الصلوات والمدرسة والأنشطة لجميع أفراد العائلة.",
      ur: "Strandgata 19 میں ہماری تاریخی عمارت (1,291 m²، قرض سے پاک) نماز، تعلیم اور خاندانی سرگرمیوں کا مرکز ہے۔"
    },
    actionText: { nb: "Se vår moské", en: "Explore Our Mosque", ar: "تعرّف على المبنى", ur: "عمارت دیکھیں" },
    actionType: "modal",
    actionTarget: "buildingModal"
  },
  {
    id: 1,
    image: "images/mosque-hall-1.jpg",
    badge: { nb: "Velkommen til moskeen", en: "Welcome to the Mosque", ar: "أهلاً بكم في المسجد", ur: "مسجد میں خوش آمدید" },
    title: {
      nb: "Bønnerommet i Strandgata 19 står klart for fellesskapet",
      en: "Our Prayer Hall at Strandgata 19 Welcomes Everyone",
      ar: "مصلى مركز نور الثقافي في Strandgata 19 يرحّب بكم",
      ur: "Strandgata 19 میں ہمارا مصلیٰ سب کے لیے کھلا ہے"
    },
    summary: {
      nb: "Daglige fellesbønner, fredagsbønn (Jumuah) kl. 12:30 og hyggelig samvær for alle i Harstad.",
      en: "Daily congregational prayers, Friday prayer (Jumuah) at 12:30, and warm community gatherings in Harstad.",
      ar: "الصلوات الخمس جماعة يومياً، وصلاة الجمعة الساعة 12:30، ولقاءات أخوية دافئة لأبناء الجالية في هارستاد.",
      ur: "پانچوں نمازیں باجماعت، نمازِ جمعہ 12:30 بجے، اور ہارسٹاد کمیونٹی کے لیے پُرخلوص اجتماعات۔"
    },
    actionText: { nb: "Se aktiviteter", en: "View Activities", ar: "تصفح الأنشطة", ur: "سرگرمیاں دیکھیں" },
    actionType: "scroll",
    actionTarget: "#newsSection"
  },
  {
    id: 2,
    image: "images/activity-school.jpg",
    fallback: "images/mosque-hall-2.jpg",
    badge: { nb: "Undervisning & Skole", en: "Education & School", ar: "الدروس والمدرسة", ur: "تعلیم اور اسکول" },
    title: {
      nb: "Koranskole, arabisk og gratis leksehjelp for barn og unge",
      en: "Quran School, Arabic & Free Homework Help for Youth",
      ar: "مدرسة القرآن واللغة العربية والمساعدة المدرسية المجانية",
      ur: "قرآن اسکول، عربی کلاسز اور مفت ہوم ورک مدد"
    },
    summary: {
      nb: "Helgeundervisning for barn, ukentlig leksehjelp og faste undervisningsdager for kvinner i trygge rammer.",
      en: "Weekend classes for children, weekly homework support, and dedicated women's study sessions.",
      ar: "دروس أسبوعية للأطفال في عطلة نهاية الأسبوع، ومساعدة في الواجبات المدرسية، ولقاءات تعليمية مخصصة للنساء.",
      ur: "بچوں کے لیے ویک اینڈ کلاسز، ہفتہ وار ہوم ورک مدد، اور خواتین کے لیے خصوصی تعلیمی نشستیں۔"
    },
    actionText: { nb: "Bli medlem", en: "Join Member", ar: "سجّل كعضو", ur: "رکن بنیں" },
    actionType: "modal",
    actionTarget: "membershipModal"
  },
  {
    id: 3,
    image: "images/activity-family.jpg",
    fallback: "images/mosque-community.jpg",
    badge: { nb: "Fellesskap & Samhold", en: "Community & Unity", ar: "الترابط المجتمعي", ur: "اتحاد اور بھائی چارہ" },
    title: {
      nb: "Månedlig familietreff og kaffetreff i moskeen",
      en: "Monthly Family Gatherings & Community Evenings",
      ar: "ملتقى العائلات الشهري ولقاءات التعارف والأخوّة",
      ur: "ماہانہ فیملی اجتماع اور کمیونٹی ملاقاتیں"
    },
    summary: {
      nb: "Vi samler familier, nyinnflyttede, unge og eldre på tvers av nasjonaliteter til felles glede og støtte.",
      en: "Bringing together families, newcomers, youth, and elders across all backgrounds for fellowship and support.",
      ar: "نجمع العائلات والوافدين الجدد والشباب وكبار السن من مختلف الجاليات لتعزيز الألفة والتكافل في هارستاد.",
      ur: "مختلف پس منظر سے تعلق رکھنے والے خاندانوں، نئے آنے والوں، نوجوانوں اور بزرگوں کے لیے باہمی محبت کے پروگرام۔"
    },
    actionText: { nb: "Kontakt oss", en: "Contact Us", ar: "تواصل معنا", ur: "رابطہ کریں" },
    actionType: "modal",
    actionTarget: "contactModal"
  }
];

const DEFAULT_NEWS = [
  {
    id: 101,
    cat: "news",
    date: "2026-12-11",
    image: "images/mosque-hall-1.jpg",
    title: {
      nb: "Fredagsbønn (Jumuah) og ukentlig samling",
      en: "Friday Prayer (Jumuah) & Weekly Gathering",
      ar: "صلاة الجمعة واللقاء الأسبوعي في المسجد",
      ur: "نمازِ جمعہ اور ہفتہ وار اجتماع"
    },
    summary: {
      nb: "Khutbah starter kl. 12:30 i hovedsalen i Strandgata 19. Velkommen til alle brødre og søstre!",
      en: "Khutbah starts at 12:30 in the main hall at Strandgata 19. Warm welcome to all brothers and sisters!",
      ar: "تبدأ خطبة الجمعة الساعة 12:30 ظهراً في قاعة الصلاة بـ Strandgata 19. أهلاً بجميع الإخوة والأخوات.",
      ur: "خطبہ جمعہ 12:30 بجے Strandgata 19 کے مرکزی ہال میں شروع ہوگا۔ تمام بھائیوں اور بہنوں کو خوش آمدید!"
    }
  },
  {
    id: 102,
    cat: "school",
    date: "2026-12-12",
    image: "images/activity-school.jpg",
    fallback: "images/mosque-hall-3.jpg",
    title: {
      nb: "Koranskole & arabisk – lørdag og søndag",
      en: "Quran & Arabic School – Saturday & Sunday",
      ar: "مدرسة القرآن واللغة العربية – السبت والأحد",
      ur: "قرآن اور عربی اسکول – ہفتہ اور اتوار"
    },
    summary: {
      nb: "Undervisning kl. 11:00–14:00 for barn og unge. Nye elever kan melde seg på direkte via kontaktskjemaet.",
      en: "Classes from 11:00–14:00 for children and youth. New students are always welcome to join.",
      ar: "تُعقد الدروس من 11:00 إلى 14:00 للأطفال والناشئة. نرحب بتسجيل الطلاب الجدد في أي وقت.",
      ur: "بچوں اور نوجوانوں کے لیے 11:00 سے 14:00 تک کلاسز۔ نئے طلبہ کا ہمیشہ خیرمقدم کیا جاتا ہے۔"
    }
  },
  {
    id: 103,
    cat: "women",
    date: "2026-12-13",
    image: "images/activity-women.jpg",
    fallback: "images/mosque-hall-2.jpg",
    title: {
      nb: "Ukentlig undervisning og sosialt treff for kvinner",
      en: "Weekly Study Circle & Social Gathering for Women",
      ar: "اللقاء التعليمي والاجتماعي الأسبوعي للنساء",
      ur: "خواتین کے لیے ہفتہ وار درس اور سماجی نشست"
    },
    summary: {
      nb: "Hver søndag kl. 14:30–16:00 i tilrettelagte lokaler. Tema: Koranrefleksjon, oppvekst og nettverk.",
      en: "Every Sunday 14:30–16:00. Focus on Quran reflection, family life, and community networking.",
      ar: "كل يوم أحد من 14:30 إلى 16:00 في القاعة المخصصة؛ تدبر قرآني، تربية، وتعارف بين الأخوات.",
      ur: "ہر اتوار 14:30 سے 16:00 تک خواتین کے مخصوص ہال میں درسِ قرآن اور باہمی ملاقات۔"
    }
  },
  {
    id: 104,
    cat: "youth",
    date: "2026-12-18",
    image: "images/activity-youth.jpg",
    fallback: "images/mosque-community.jpg",
    title: {
      nb: "Ungdomskveld, dialog og gratis leksehjelp",
      en: "Youth Evening, Dialogue & Free Homework Help",
      ar: "أمسية الشباب والمساعدة المدرسية المجانية",
      ur: "نوجوانوں کی نشست اور مفت ہوم ورک مدد"
    },
    summary: {
      nb: "Onsdager kl. 16:30 (leksehjelp) og annenhver fredag etter Isha for ungdom i Harstad med samtaler og aktiviteter.",
      en: "Wednesdays at 16:30 (homework help) and every second Friday after Isha with activities and youth talks.",
      ar: "الأربعاء الساعة 16:30 للمساعدة المدرسية، والجمعة كل أسبوعين بعد العشاء لأنشطة وحوارات الشباب.",
      ur: "بدھ کو 16:30 بجے ہوم ورک مدد اور ہر دوسرے جمعہ عشاء کے بعد نوجوانوں کی سرگرمیاں۔"
    }
  },
  {
    id: 105,
    cat: "news",
    date: "2026-12-20",
    image: "images/mosque-exterior.jpg",
    title: {
      nb: "Dugnad og oppdatering om vedlikehold av taket",
      en: "Community Dugnad & Roof Maintenance Update",
      ar: "يوم العمل التطوعي (Dugnad) ومستجدات صيانة السقف",
      ur: "رضاکارانہ کام (Dugnad) اور چھت کی مرمت کی تازہ خبر"
    },
    summary: {
      nb: "Takk til alle som bidrar! Følg fremdriften i vedlikeholdet av Strandgata 19 under «Vår moské» i menyen.",
      en: "Thank you to everyone contributing! Follow maintenance progress for Strandgata 19 under 'Our Mosque' in the menu.",
      ar: "شكراً لكل المساهمين والمتطوعين؛ يمكنكم متابعة تفاصيل ومراحل الصيانة من خلال أيقونة «مسجدنا والمبنى».",
      ur: "تمام تعاون کرنے والوں کا شکریہ! مرمت کی تفصیلات مینو میں 'ہماری مسجد' کے تحت دیکھیں۔"
    }
  },
  {
    id: 106,
    cat: "news",
    date: "2026-12-26",
    image: "images/activity-family.jpg",
    fallback: "images/mosque-community.jpg",
    title: {
      nb: "Månedlig familietreff med felles middag",
      en: "Monthly Family Gathering & Shared Dinner",
      ar: "ملتقى العائلات الشهري ووجبة العشاء المشتركة",
      ur: "ماہانہ فیملی اجتماع اور مشترکہ عشائیہ"
    },
    summary: {
      nb: "Siste lørdag i måneden samles familier og nyinnflyttede i Harstad til hyggelig fellesskap og mat.",
      en: "On the last Saturday of each month, families and newcomers gather for dinner and community bonding.",
      ar: "في السبت الأخير من كل شهر تجتمع العائلات والوافدون الجدد في هارستاد في أجواء أخوية دافئة.",
      ur: "ہر مہینے کے آخری ہفتے کو خاندان اور نئے آنے والے افراد مشترکہ عشائیے اور ملاقات کے لیے جمع ہوتے ہیں۔"
    }
  }
];

function getSlides() {
  const saved = localStorage.getItem("nks_slides_v3");
  return saved ? JSON.parse(saved) : DEFAULT_SLIDES;
}

function getNews() {
  const saved = localStorage.getItem("nks_news_v3");
  return saved ? JSON.parse(saved) : DEFAULT_NEWS;
}

function setLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "nb";
  localStorage.setItem("nks_lang", currentLang);
  const t = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = t.dir;

  const sel = document.getElementById("langSelect");
  if (sel) sel.value = currentLang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  renderSlides();
  renderNews();
  renderPrayerTimes();
  renderBylaws();
  populateMonthDropdown();
  renderMonthlyPrayerTable();
  renderGallery();
}

function renderSlides() {
  const slides = getSlides();
  const container = document.getElementById("sliderSlides");
  const dotsWrap = document.getElementById("sliderDots");
  if (!container || !dotsWrap) return;

  container.innerHTML = slides.map((s, idx) => {
    const btnHtml = s.actionType === "modal"
      ? `<button class="btn-gold" onclick="openModal('${s.actionTarget}')">${s.actionText[currentLang] || s.actionText.nb}</button>`
      : `<a href="${s.actionTarget || '#newsSection'}" class="btn-gold">${s.actionText[currentLang] || s.actionText.nb}</a>`;

    return `
      <div class="slide ${idx === currentSlide ? "active" : ""}">
        <img src="${s.image}" onerror="this.onerror=null;this.src='${s.fallback || 'images/mosque-hall-1.jpg'}'" alt="${s.title[currentLang] || s.title.nb}" class="slide-img">
        <div class="slide-overlay">
          <span class="slide-badge">${s.badge[currentLang] || s.badge.nb}</span>
          <h2>${s.title[currentLang] || s.title.nb}</h2>
          <p>${s.summary[currentLang] || s.summary.nb}</p>
          ${btnHtml}
        </div>
      </div>
    `;
  }).join("");

  dotsWrap.innerHTML = slides.map((_, idx) => `
    <button class="slider-dot ${idx === currentSlide ? "active" : ""}" onclick="goToSlide(${idx})" aria-label="Slide ${idx + 1}"></button>
  `).join("");
}

function nextSlide() {
  const slides = getSlides();
  currentSlide = (currentSlide + 1) % slides.length;
  renderSlides();
}
function prevSlide() {
  const slides = getSlides();
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  renderSlides();
}
function goToSlide(idx) {
  currentSlide = idx;
  renderSlides();
}
function startSliderAuto() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 6000);
}

// Render News & Activities Cards
function renderNews() {
  const t = TRANSLATIONS[currentLang];
  const grid = document.getElementById("newsGrid");
  if (!grid) return;
  const items = getNews().filter(item => currentNewsFilter === "all" || item.cat === currentNewsFilter);

  grid.innerHTML = items.map(item => `
    <article class="news-card">
      <img src="${item.image}" onerror="this.onerror=null;this.src='${item.fallback || 'images/mosque-hall-1.jpg'}'" alt="${item.title[currentLang] || item.title.nb}" class="news-card-img">
      <div class="news-card-body">
        <div class="news-meta">
          <span>${item.cat.toUpperCase()}</span>
          <span>${item.date}</span>
        </div>
        <h3>${item.title[currentLang] || item.title.nb}</h3>
        <p>${item.summary[currentLang] || item.summary.nb}</p>
        <button class="btn-outline" onclick="openNewsDetail(${item.id})">${t.readMore}</button>
      </div>
    </article>
  `).join("");
}

function filterNews(cat, btn) {
  currentNewsFilter = cat;
  document.querySelectorAll(".filter-pills .pill").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  renderNews();
}

function openNewsDetail(id) {
  const item = getNews().find(n => n.id === id);
  if (!item) return;
  const dImg = document.getElementById("detailImg"); dImg.onerror = function(){ this.onerror=null; this.src = item.fallback || "images/mosque-hall-1.jpg"; }; dImg.src = item.image;
  document.getElementById("detailTitle").textContent = item.title[currentLang] || item.title.nb;
  document.getElementById("detailDate").textContent = item.date;
  document.getElementById("detailBody").textContent = item.summary[currentLang] || item.summary.nb;
  openModal("newsDetailModal");
}

// Live Harstad Prayer Times powered by TawkitEngine (Exact Dec 2026 + 45°N Calibration)
function getTodayHarstadPrayers() {
  const now = new Date();
  const osloParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Oslo", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(now);
  const y = Number(osloParts.find(p => p.type === "year").value);
  const m = Number(osloParts.find(p => p.type === "month").value);
  const d = Number(osloParts.find(p => p.type === "day").value);
  const dayData = window.TawkitEngine.computeDay(y, m, d);
  return {
    dayData,
    list: [
      { key: "fajr", time: dayData.fajr },
      { key: "dhuhr", time: dayData.dhuhr },
      { key: "asr", time: dayData.asr },
      { key: "maghrib", time: dayData.maghrib },
      { key: "isha", time: dayData.isha },
      { key: "jumuah", time: "12:30" }
    ]
  };
}

function getHarstadNow() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Oslo",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).formatToParts(now);
  const h = Number(parts.find(p => p.type === "hour").value);
  const m = Number(parts.find(p => p.type === "minute").value);
  const s = Number(parts.find(p => p.type === "second").value);
  return { now, h, m, s, totalSec: h * 3600 + m * 60 + s };
}

function formatCountdown(diffSec) {
  const hrs = Math.floor(diffSec / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function renderPrayerTimes() {
  const t = TRANSLATIONS[currentLang];
  const list = document.getElementById("prayerList");
  const dateEl = document.getElementById("todayDate");
  if (!list) return;

  const { now, totalSec } = getHarstadNow();
  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString(currentLang === "nb" ? "nb-NO" : currentLang, {
      timeZone: "Europe/Oslo",
      weekday: "short", day: "numeric", month: "short", year: "numeric"
    });
  }

  let nextIdx = -1;
  let diffSec = 0;
  const { list: HARSTAD_PRAYERS } = getTodayHarstadPrayers();
  for (let i = 0; i < HARSTAD_PRAYERS.length; i++) {
    const p = HARSTAD_PRAYERS[i];
    if (p.key === "jumuah") continue;
    const [ph, pm] = p.time.split(":").map(Number);
    const pSec = ph * 3600 + pm * 60;
    if (pSec > totalSec) {
      nextIdx = i;
      diffSec = pSec - totalSec;
      break;
    }
  }
  if (nextIdx === -1) {
    nextIdx = 0; // Next prayer is Fajr tomorrow
    const [fh, fm] = HARSTAD_PRAYERS[0].time.split(":").map(Number);
    diffSec = (24 * 3600 - totalSec) + (fh * 3600 + fm * 60);
  }

  const pointerChar = t.dir === "rtl" ? "◀" : "▶";
  const badgeLabel = t.nextBadge || "Neste";
  const countdownStr = formatCountdown(diffSec);

  list.innerHTML = HARSTAD_PRAYERS.map((p, i) => {
    const isNext = i === nextIdx;
    return `
      <li class="prayer-row ${isNext ? "next-prayer" : ""}">
        <span class="prayer-name-wrap">
          ${isNext ? `<span class="prayer-pointer" aria-hidden="true">${pointerChar}</span>` : ""}
          <span>${t[p.key] || p.key}</span>
          ${isNext ? `<span class="next-badge">${badgeLabel}</span>` : ""}
        </span>
        <span>
          ${isNext ? `<span class="next-countdown">-${countdownStr}</span>` : ""}
          <strong>${p.time}</strong>
        </span>
      </li>
    `;
  }).join("");
}

// Live Harstad Weather & Sunrise/Sunset (MET Norway API)
async function fetchHarstadWeatherAndSun() {
  const tempEl = document.getElementById("harstadTemp");
  const srEl = document.getElementById("harstadSunrise");
  const ssEl = document.getElementById("harstadSunset");

  try {
    const res = await fetch("https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=68.7983&lon=16.5416");
    if (res.ok) {
      const data = await res.json();
      const temp = data.properties.timeseries[0].data.instant.details.air_temperature;
      if (tempEl) tempEl.textContent = `${Math.round(temp)}°C`;
    }
  } catch { if (tempEl) tempEl.textContent = "-1°C"; }

  try {
    const today = new Date().toISOString().split("T")[0];
    const sRes = await fetch(`https://api.met.no/weatherapi/sunrise/3.0/sun?lat=68.7983&lon=16.5416&date=${today}&offset=+01:00`);
    if (sRes.ok) {
      const sData = await sRes.json();
      const rise = sData.properties.sunrise?.time;
      const set = sData.properties.sunset?.time;
      if (srEl) srEl.textContent = rise ? rise.slice(11, 16) : "—";
      if (ssEl) ssEl.textContent = set ? set.slice(11, 16) : "—";
    }
  } catch {
    if (srEl) srEl.textContent = "10:15";
    if (ssEl) ssEl.textContent = "13:30";
  }
}

// Modal Management (Sub-pages)
function openModal(id) {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
  const el = document.getElementById(id);
  if (el) {
    el.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  const nav = document.getElementById("mainNav");
  if (nav) nav.classList.remove("open");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("open");
  document.body.style.overflow = "";
}

// Close modal on backdrop click or Escape
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
    document.body.style.overflow = "";
  }
});

// Generic Tab Switcher inside Modals
function switchTab(containerId, panelId, btn) {
  const wrap = document.getElementById(containerId);
  wrap.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  wrap.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById(panelId).classList.add("active");
}

// BankID Demo & Membership Forms
function simulateBankID() {
  document.getElementById("bankidStatus").innerHTML = `<span style="color:#86EFAC;font-weight:700;">✔ BankID verifisert / تم التحقق (Demo)</span>`;
  document.getElementById("joinFormWrap").style.opacity = "1";
  document.getElementById("joinFormWrap").style.pointerEvents = "auto";
  document.getElementById("leaveFormWrap").style.opacity = "1";
  document.getElementById("leaveFormWrap").style.pointerEvents = "auto";
  document.getElementById("joinDate").value = new Date().toISOString().split("T")[0];
  document.getElementById("leaveDate").value = new Date().toISOString().split("T")[0];
}

function addFamilyRow() {
  const tbody = document.getElementById("familyTableBody");
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td><input type="text" placeholder="Fornavn" required style="width:100%;padding:0.4rem;"></td>
    <td><input type="text" placeholder="Etternavn" required style="width:100%;padding:0.4rem;"></td>
    <td><input type="text" maxlength="11" placeholder="11 siffer" class="fnr-input" required style="width:100%;padding:0.4rem;"></td>
    <td><button type="button" onclick="this.closest('tr').remove()" style="border:none;background:#FEE2E2;color:#B91C1C;padding:0.3rem 0.55rem;border-radius:6px;cursor:pointer;">✕</button></td>
  `;
  tbody.appendChild(tr);
}

function handleJoinSubmit(e) {
  e.preventDefault();
  for (const inp of document.querySelectorAll(".fnr-input")) {
    if (!/^\d{11}$/.test(inp.value.trim())) {
      alert("Vennligst oppgi gyldig 11-sifret personnummer / يرجى إدخال رقم شخصي صحيح من 11 خانة.");
      inp.focus();
      return;
    }
  }
  alert("✔ Registrering signert med BankID (Demo)!\nPDF-skjemaet lagres kryptert i medlemsregisteret.");
  e.target.reset();
}

function handleLeaveSubmit(e) {
  e.preventDefault();
  alert("✔ Utmelding registrert (Demo)!\nUtmeldingsbekreftelse (PDF) sendes automatisk og nummeret fjernes fra SMS-listen.");
  e.target.reset();
}

function handleGeneralContact(e) {
  e.preventDefault();
  alert("✔ Meldingen er klar for sending til post@norkultursenter.no!");
  e.target.reset();
}

function handleAidSubmit(e) {
  e.preventDefault();
  const caseNo = Math.floor(1000 + Math.random() * 9000);
  alert(`🔒 Konfidensiell søknad #${caseNo} mottatt (Demo).\nKun tremannsutvalget har tilgang — ingen data sendes via vanlig e-post.`);
  e.target.reset();
}

// Admin Portal: Add Slide (Supports local image file upload OR default mosque image)
function addSlideFromAdmin(e) {
  e.preventDefault();
  const title = document.getElementById("admTitle").value.trim();
  const summary = document.getElementById("admSummary").value.trim();
  const fileInput = document.getElementById("admFile");

  const saveSlide = (imgSrc) => {
    const slides = getSlides();
    slides.unshift({
      id: Date.now(),
      image: imgSrc,
      badge: { nb: "Nytt", en: "New", ar: "جديد", ur: "نیا" },
      title: { nb: title, en: title, ar: title, ur: title },
      summary: { nb: summary, en: summary, ar: summary, ur: summary },
      actionText: { nb: "Se aktiviteter", en: "View Activities", ar: "تصفح الأنشطة", ur: "سرگرمیاں دیکھیں" },
      actionType: "scroll",
      actionTarget: "#newsSection"
    });
    localStorage.setItem("nks_slides_v3", JSON.stringify(slides));
    currentSlide = 0;
    renderSlides();
    alert("✔ Nytt bilde/annonse publisert i forsiden!");
    e.target.reset();
  };

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = ev => saveSlide(ev.target.result);
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    saveSlide("images/mosque-hall-1.jpg");
  }
}

// Admin Portal: Add News/Activity Card
function addNewsFromAdmin(e) {
  e.preventDefault();
  const title = document.getElementById("admNewsTitle").value.trim();
  const summary = document.getElementById("admNewsSummary").value.trim();
  const cat = document.getElementById("admNewsCat").value;
  const items = getNews();
  items.unshift({
    id: Date.now(),
    cat,
    date: new Date().toISOString().split("T")[0],
    image: "images/mosque-hall-2.jpg",
    title: { nb: title, en: title, ar: title, ur: title },
    summary: { nb: summary, en: summary, ar: summary, ur: summary }
  });
  localStorage.setItem("nks_news_v3", JSON.stringify(items));
  renderNews();
  alert("✔ Nyhet/aktivitet publisert på forsiden!");
  e.target.reset();
}

function updateSmsCounter() {
  const txt = document.getElementById("admSmsText").value;
  document.getElementById("smsCountInfo").textContent = `${txt.length} tegn (UTF-8 / العربية / اردو støttet)`;
}

function exportMembersCSV() {
  const csv = "Fornavn,Etternavn,Mobilnr,Kommune,Sprak,Status\nOla,Nordmann,90000001,Harstad,nb,Aktiv\nAhmad,Ali,90000002,Harstad,ar,Aktiv\nBilal,Khan,90000003,Harstad,ur,Aktiv\n";
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Nor_Kultursenter_Medlemmer_Demo.csv";
  a.click();
}

document.addEventListener("DOMContentLoaded", () => {
  setLanguage(currentLang);
  startSliderAuto();
  fetchHarstadWeatherAndSun();
  setInterval(renderPrayerTimes, 1000);
  if (window.NkhAuth) window.NkhAuth.init();

  const slider = document.querySelector(".hero-slider");
  if (slider) {
    slider.addEventListener("mouseenter", () => clearInterval(slideInterval));
    slider.addEventListener("mouseleave", startSliderAuto);
  }
});


// Render Official Bylaws (NKS vedtekter 16.11.26) in active language
function renderBylaws() {
  const wrap = document.getElementById("bylawsDynamicContent");
  if (!wrap || typeof BYLAWS_DATA === "undefined") return;
  const data = BYLAWS_DATA[currentLang] || BYLAWS_DATA.nb;
  wrap.innerHTML = `
    <div class="bylaw-bismillah">${data.bismillah}</div>
    <div style="margin-bottom:1rem;display:flex;justify-content:flex-end;">
      <a href="docs/NKS_vedtekter_16.11.26.docx" download class="btn-outline">📄 ${data.downloadLabel}</a>
    </div>
    <div class="bylaw-accordion">
      ${data.sections.map((sec, idx) => `
        <details class="bylaw-item" ${idx === 0 ? "open" : ""}>
          <summary>${sec.title}</summary>
          <ul>
            ${sec.items.map(it => `<li>${it}</li>`).join("")}
          </ul>
        </details>
      `).join("")}
    </div>
  `;
}


// ================= MONTHLY PRAYER TIMES (HARSTAD) - VIEW, PRINT/PDF & CSV =================
const HARSTAD_MONTHLY_ANCHORS = [
  // [fajr, sunrise, dhuhr, asr, maghrib, isha] in minutes from midnight (15th of each month, Harstad / Tawkit reference)
  [370, 615, 728, 795, 865, 1020], // Jan
  [310, 505, 732, 835, 960, 1085], // Feb
  [245, 385, 725, 895, 1075, 1190], // Mar
  [215, 305, 775, 1015, 1255, 1345], // Apr (DST)
  [165, 195, 770, 1065, 1365, 1410], // May (Midnight sun approach)
  [140, 165, 775, 1085, 1390, 1425], // Jun (Midnight sun - Aqraab/Tawkit estimation)
  [155, 185, 780, 1075, 1375, 1415], // Jul
  [205, 290, 778, 1025, 1270, 1350], // Aug
  [275, 405, 768, 955, 1145, 1245], // Sep
  [335, 515, 755, 880, 1015, 1130], // Oct
  [355, 585, 718, 790, 875, 1025], // Nov (Standard time)
  [375, 620, 722, 798, 880, 1030]  // Dec
];

function minsToHHMM(totalMins) {
  const m = ((Math.round(totalMins) % 1440) + 1440) % 1440;
  const hh = Math.floor(m / 60);
  const mm = m % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

function getMonthlyPrayerRows(year, monthIdx) {
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const locale = currentLang === "nb" ? "nb-NO" : currentLang;
  const rows = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(year, monthIdx, d);
    const dayName = dt.toLocaleDateString(locale, { weekday: "short" });
    const tData = window.TawkitEngine.computeDay(year, monthIdx + 1, d);
    rows.push({
      dayNum: d,
      dayName,
      dateStr: tData.date,
      isFriday: dt.getDay() === 5,
      fajr: tData.fajr,
      sunrise: tData.sunrise,
      dhuhr: tData.dhuhr,
      asr: tData.asr,
      maghrib: tData.maghrib,
      isha: tData.isha
    });
  }
  return rows;
}

function handleTawkitImport(input) {
  if (!input.files || !input.files[0]) return;
  window.TawkitEngine.importFile(input.files[0], (count) => {
    renderPrayerTimes();
    renderMonthlyPrayerTable();
    alert(`✔ Tawkit-fil importert (${count} dager oppdatert)!`);
  });
}

function saveIqamahFromAdmin(e) {
  e.preventDefault();
  const updated = {};
  ["fajr", "dhuhr", "asr", "maghrib", "isha"].forEach(k => {
    const inp = document.getElementById(`iqamah-input-${k}`);
    if (inp) updated[k] = Number(inp.value) || 0;
  });
  window.TawkitEngine.saveIqamahOffsets(updated);
  renderPrayerTimes();
  alert("✔ Iqamah-tider lagret!");
}

function populateMonthDropdown() {
  const sel = document.getElementById("monthSelect");
  if (!sel) return;
  const currentVal = sel.value !== "" ? Number(sel.value) : new Date().getMonth();
  const locale = currentLang === "nb" ? "nb-NO" : currentLang;
  sel.innerHTML = Array.from({ length: 12 }, (_, m) => {
    const name = new Date(2026, m, 1).toLocaleDateString(locale, { month: "long" });
    return `<option value="${m}" ${m === currentVal ? "selected" : ""}>${name}</option>`;
  }).join("");
}

function openMonthlyPrayerModal() {
  populateMonthDropdown();
  renderMonthlyPrayerTable();
  openModal("monthlyPrayerModal");
}

function renderMonthlyPrayerTable() {
  const body = document.getElementById("monthlyPrayerBody");
  const monthSel = document.getElementById("monthSelect");
  const yearSel = document.getElementById("yearSelect");
  if (!body || !monthSel || !yearSel) return;

  const year = Number(yearSel.value);
  const monthIdx = Number(monthSel.value);
  const rows = getMonthlyPrayerRows(year, monthIdx);
  const todayStr = new Date().toISOString().split("T")[0];

  body.innerHTML = rows.map(r => `
    <tr class="${r.dateStr === todayStr ? "is-today" : ""} ${r.isFriday ? "is-friday" : ""}">
      <td>${r.dayName}${r.isFriday ? " ★" : ""}</td>
      <td>${r.dateStr}</td>
      <td>${r.fajr}</td>
      <td>${r.sunrise}</td>
      <td>${r.dhuhr}</td>
      <td>${r.asr}</td>
      <td>${r.maghrib}</td>
      <td>${r.isha}</td>
    </tr>
  `).join("");
}

function printMonthlyPrayers() {
  const t = TRANSLATIONS[currentLang];
  const year = Number(document.getElementById("yearSelect").value);
  const monthIdx = Number(document.getElementById("monthSelect").value);
  const monthLabel = document.getElementById("monthSelect").selectedOptions[0].textContent;
  const rows = getMonthlyPrayerRows(year, monthIdx);

  const printWin = window.open("", "_blank");
  if (!printWin) {
    window.print();
    return;
  }

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="${currentLang}" dir="${t.dir}">
    <head>
      <meta charset="UTF-8">
      <title>${t.monthlyTitle} - ${monthLabel} ${year}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; color: #0B2239; }
        .p-head { display: flex; align-items: center; justify-content: space-between; border-bottom: 3px solid #C89B3C; padding-bottom: 12px; margin-bottom: 16px; }
        .p-head img { width: 58px; height: 58px; border-radius: 8px; }
        h1 { margin: 0; font-size: 20px; color: #0B2239; }
        p { margin: 4px 0 0; font-size: 13px; color: #555; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        th, td { border: 1px solid #CBD5E1; padding: 5px 7px; text-align: center; }
        th { background: #0B2239; color: #FFFFFF; }
        tr.fri { background: #FEF9EC; font-weight: bold; }
        .p-foot { margin-top: 12px; font-size: 11px; color: #555; display: flex; justify-content: space-between; }
        @media print { body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="p-head">
        <div>
          <h1>${t.brandTitle} — ${t.monthlyTitle}</h1>
          <p>${monthLabel} ${year} • Strandgata 19, 9405 Harstad • Org.nr. 995 361 485</p>
        </div>
        <img src="${new URL("images/logo.png", window.location.href).href}" alt="Logo">
      </div>
      <table>
        <thead>
          <tr>
            <th>${t.colDay}</th><th>${t.colDate}</th><th>${t.fajr}</th><th>${t.sunriseLabel}</th>
            <th>${t.dhuhr}</th><th>${t.asr}</th><th>${t.maghrib}</th><th>${t.isha}</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr class="${r.isFriday ? "fri" : ""}">
              <td>${r.dayName}</td><td>${r.dateStr}</td><td>${r.fajr}</td><td>${r.sunrise}</td>
              <td>${r.dhuhr}</td><td>${r.asr}</td><td>${r.maghrib}</td><td>${r.isha}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="p-foot">
        <span>${t.jumuah}: 12:30</span>
        <span>${t.tawkitSource} • post@norkultursenter.no</span>
      </div>
      <script>window.onload = function(){ window.print(); };</script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function downloadMonthlyPrayersCSV() {
  const t = TRANSLATIONS[currentLang];
  const year = Number(document.getElementById("yearSelect").value);
  const monthIdx = Number(document.getElementById("monthSelect").value);
  const rows = getMonthlyPrayerRows(year, monthIdx);

  const header = [t.colDay, t.colDate, t.fajr, t.sunriseLabel, t.dhuhr, t.asr, t.maghrib, t.isha].join(",");
  const lines = rows.map(r => [r.dayName, r.dateStr, r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha].join(","));
  const csvContent = "\uFEFF" + [header, ...lines].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `Nor_Kultursenter_Harstad_PrayerTimes_${year}_${String(monthIdx + 1).padStart(2, "0")}.csv`;
  a.click();
}


// ================= REAL PHOTO GALLERY & LIGHTBOX =================
const DEFAULT_GALLERY = [
  { src: "images/mosque-exterior.jpg", caption: { nb: "Apotekergården – Strandgata 19 (Utvendig)", en: "Apotekergården – Strandgata 19 (Exterior)", ar: "واجهة مبنى المركز – Strandgata 19", ur: "مسجد کی عمارت کا بیرونی منظر" } },
  { src: "images/mosque-hall-1.jpg", caption: { nb: "Bønnerommet – Hovedsal", en: "Main Prayer Hall", ar: "قاعة الصلاة الرئيسية", ur: "مرکزی مصلیٰ ہال" } },
  { src: "images/mosque-hall-2.jpg", caption: { nb: "Bønnerommet – Innvendig", en: "Prayer Hall Interior", ar: "المصلى من الداخل", ur: "مصلیٰ کا اندرونی منظر" } },
  { src: "images/mosque-hall-3.jpg", caption: { nb: "Bønnerommet & Koranstativ", en: "Prayer Hall & Quran Stand", ar: "المصلى وحامل المصحف", ur: "مصلیٰ اور رحل" } },
  { src: "images/mosque-community.jpg", caption: { nb: "Fellesskap i moskeen", en: "Community Gathering at the Mosque", ar: "لقاء أخوي في المسجد", ur: "مسجد میں اجتماع" } },
  { src: "images/activity-school.jpg", caption: { nb: "Koranskole & arabisk", en: "Quran & Arabic School", ar: "مدرسة القرآن واللغة العربية", ur: "قرآن اور عربی اسکول" } },
  { src: "images/activity-women.jpg", caption: { nb: "Kvinnegruppe & undervisning", en: "Women's Study Circle", ar: "اللقاء التعليمي والاجتماعي للنساء", ur: "خواتین کی علمی نشست" } },
  { src: "images/activity-youth.jpg", caption: { nb: "Ungdom & leksehjelp", en: "Youth & Homework Help", ar: "الشباب والمساعدة المدرسية", ur: "نوجوان اور ہوم ورک مدد" } },
  { src: "images/activity-family.jpg", caption: { nb: "Månedlig familietreff", en: "Monthly Family Dinner", ar: "ملتقى العائلات الشهري", ur: "ماہانہ فیملی عشائیہ" } }
];

function getGallery() {
  const saved = localStorage.getItem("nks_gallery_v8");
  return saved ? JSON.parse(saved) : DEFAULT_GALLERY;
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  const items = getGallery();
  grid.innerHTML = items.map((item, idx) => {
    const cap = typeof item.caption === "string" ? item.caption : (item.caption[currentLang] || item.caption.nb);
    return `
      <figure class="gallery-card" onclick="openLightbox(${idx})">
        <img src="${item.src}" alt="${cap}">
        <figcaption>${cap}</figcaption>
      </figure>
    `;
  }).join("");
}

function openLightbox(idx) {
  const items = getGallery();
  const item = items[idx];
  if (!item) return;
  const cap = typeof item.caption === "string" ? item.caption : (item.caption[currentLang] || item.caption.nb);
  document.getElementById("lightboxImg").src = item.src;
  document.getElementById("lightboxCaption").textContent = cap;
  openModal("lightboxModal");
}

function addPhotoFromAdmin(e) {
  e.preventDefault();
  const cap = document.getElementById("admPhotoCaption").value.trim();
  const fileInp = document.getElementById("admPhotoFile");
  if (!fileInp.files || !fileInp.files[0]) {
    alert("Vennligst velg et bilde fra enheten / يرجى اختيار صورة من جهازك.");
    return;
  }
  const reader = new FileReader();
  reader.onload = ev => {
    const items = getGallery();
    items.unshift({ src: ev.target.result, caption: { nb: cap, en: cap, ar: cap, ur: cap } });
    localStorage.setItem("nks_gallery_v8", JSON.stringify(items));
    renderGallery();
    alert("✔ Bildet er lagt til i bildegalleriet!");
    e.target.reset();
  };
  reader.readAsDataURL(fileInp.files[0]);
}
