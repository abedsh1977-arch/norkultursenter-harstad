let currentLang = localStorage.getItem("nks_lang") || "nb";
let currentSlide = 0;
let slideInterval = null;
let currentNewsFilter = "all";

const DEFAULT_SLIDES = [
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
    image: "images/mosque-hall-2.jpg",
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
    image: "images/mosque-community.jpg",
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
    image: "images/mosque-hall-3.jpg",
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
    image: "images/mosque-hall-2.jpg",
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
    image: "images/mosque-community.jpg",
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
    image: "images/mosque-hall-1.jpg",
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
    image: "images/mosque-community.jpg",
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
  const saved = localStorage.getItem("nks_slides_v2");
  return saved ? JSON.parse(saved) : DEFAULT_SLIDES;
}

function getNews() {
  const saved = localStorage.getItem("nks_news_v2");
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
        <img src="${s.image}" alt="${s.title[currentLang] || s.title.nb}" class="slide-img">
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
      <img src="${item.image}" alt="${item.title[currentLang] || item.title.nb}" class="news-card-img">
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
  document.getElementById("detailImg").src = item.image;
  document.getElementById("detailTitle").textContent = item.title[currentLang] || item.title.nb;
  document.getElementById("detailDate").textContent = item.date;
  document.getElementById("detailBody").textContent = item.summary[currentLang] || item.summary.nb;
  openModal("newsDetailModal");
}

// Harstad Prayer Times (Tawkit.net reference)
const HARSTAD_PRAYERS = [
  { key: "fajr", time: "06:15" },
  { key: "dhuhr", time: "12:02" },
  { key: "asr", time: "13:18" },
  { key: "maghrib", time: "14:40" },
  { key: "isha", time: "17:10" },
  { key: "jumuah", time: "12:30" }
];

function renderPrayerTimes() {
  const t = TRANSLATIONS[currentLang];
  const list = document.getElementById("prayerList");
  const dateEl = document.getElementById("todayDate");
  if (!list) return;

  const now = new Date();
  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString(currentLang === "nb" ? "nb-NO" : currentLang, {
      weekday: "short", day: "numeric", month: "short", year: "numeric"
    });
  }

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  let nextIdx = HARSTAD_PRAYERS.findIndex(p => {
    if (p.key === "jumuah") return false;
    const [h, m] = p.time.split(":").map(Number);
    return h * 60 + m > nowMinutes;
  });
  if (nextIdx === -1) nextIdx = 0;

  list.innerHTML = HARSTAD_PRAYERS.map((p, i) => `
    <li class="prayer-row ${i === nextIdx ? "next-prayer" : ""}">
      <span>${t[p.key] || p.key}</span>
      <strong>${p.time}</strong>
    </li>
  `).join("");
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
    localStorage.setItem("nks_slides_v2", JSON.stringify(slides));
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
  localStorage.setItem("nks_news_v2", JSON.stringify(items));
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
