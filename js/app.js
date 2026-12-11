// Nor Kultursenter Harstad - Interactive Frontend Engine
let currentLang = localStorage.getItem("nks_lang") || "nb";
let currentSlide = 0;
let slideInterval = null;
let bankidVerified = false;

// Default Hero Slides (Editable via Admin Dashboard)
const DEFAULT_SLIDES = [
  {
    id: 1,
    badge: { nb: "Høyeste prioritet", en: "Top Priority", ar: "الأولوية القصوى", ur: "اولین ترجیح" },
    title: {
      nb: "Sammen sikrer vi taket på Apotekergården",
      en: "Together We Protect the Roof of Apotekergården",
      ar: "معاً نحمي سقف مبنى «أبوتيكرغوردن» ونؤمّن المسجد",
      ur: "آئیے مل کر مسجد کی چھت کی مرمت اور بیمہ یقینی بنائیں"
    },
    summary: {
      nb: "Vi samler inn midler til å utbedre taklekkasjen (ca. kr 300 000) slik at bygget beskyttes og bygningsforsikring kan tegnes umiddelbart.",
      en: "We are raising funds to repair the roof leak (~300,000 NOK) to protect the historic building and secure full building insurance.",
      ar: "نعمل معاً على إصلاح تسريب السقف (نحو 300,000 كرونة) لحماية المبنى التاريخي وإبرام اتفاقية التأمين بشكل عاجل.",
      ur: "تاریخی عمارت کی حفاظت اور فوری بیمہ کے لیے چھت کی مرمت (تقریباً 300,000 کرونر) کی مہم جاری ہے۔"
    },
    ctaText: { nb: "Støtt takprosjektet", en: "Support Roof Repair", ar: "ادعم مشروع السقف", ur: "منصوبے کی مدد کریں" },
    ctaLink: "#donate",
    bg: "linear-gradient(135deg, #122B25 0%, #1F4E43 50%, #2A5C6B 100%)"
  },
  {
    id: 2,
    badge: { nb: "Utdanning & Barn", en: "Education & Kids", ar: "التعليم والأطفال", ur: "تعلیم اور بچے" },
    title: {
      nb: "Koranskole, arabisk og gratis leksehjelp",
      en: "Quran School, Arabic & Free Homework Help",
      ar: "مدرسة القرآن واللغة العربية والمساعدة المدرسية المجانية",
      ur: "قرآن اسکول، عربی کلاسز اور مفت ہوم ورک مدد"
    },
    summary: {
      nb: "Hver helg tilbyr vår utdanningskomité undervisning for barn og unge, samt ukentlig leksehjelp og kvinnekurs i trygge rammer.",
      en: "Every weekend our education committee offers classes for children and youth, alongside weekly homework support and women's sessions.",
      ar: "تقدم اللجنة العلمية والتربوية دروساً أسبوعية للأطفال والشباب، إضافة إلى المساعدة المدرسية ودروس مخصصة للنساء والفتيات.",
      ur: "ہماری تعلیمی کمیٹی ہر ویک اینڈ پر بچوں کے لیے کلاسز، ہوم ورک میں مدد اور خواتین کے خصوصی دروس منعقد کرتی ہے۔"
    },
    ctaText: { nb: "Se aktivitetskalender", en: "View Schedule", ar: "تصفح جدول الأنشطة", ur: "شیڈول دیکھیں" },
    ctaLink: "#activities",
    bg: "linear-gradient(135deg, #1A3A32 0%, #2A5C6B 60%, #8C6D2E 100%)"
  },
  {
    id: 3,
    badge: { nb: "Åpenhet & Medlemskap", en: "Transparency", ar: "الشفافية والعضوية", ur: "شفافیت اور رکنیت" },
    title: {
      nb: "Bli en del av våre 548 medlemmer med BankID",
      en: "Join Our 548 Members Easily via BankID",
      ar: "انضم إلى عائلة المركز (548 عضواً) بسهولة عبر BankID",
      ur: "BankID کے ذریعے ہمارے 548 اراکین میں شامل ہوں"
    },
    summary: {
      nb: "Medlemskap er helt gratis og bidrar direkte til utviklingen av moskeen, ungdomsklubben og lokalsamfunnet i Harstad.",
      en: "Membership is completely free and directly supports the development of the mosque, youth club, and our Harstad community.",
      ar: "العضوية مجانية بالكامل وتساهم مباشرة في تطوير المسجد ونادي الشباب وخدمة المجتمع المسلم في هارستاد.",
      ur: "رکنیت بالکل مفت ہے اور مسجد، یوتھ کلب اور ہارسٹاد کمیونٹی کی ترقی میں براہ راست مددگار ہے۔"
    },
    ctaText: { nb: "Registrer deg nå", en: "Register Now", ar: "سجّل الآن", ur: "ابھی رجسٹر کریں" },
    ctaLink: "#membership",
    bg: "linear-gradient(135deg, #0E221D 0%, #24473E 55%, #C8A253 100%)"
  }
];

function getSlides() {
  const saved = localStorage.getItem("nks_slides");
  return saved ? JSON.parse(saved) : DEFAULT_SLIDES;
}

// Language Application
function setLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "nb";
  localStorage.setItem("nks_lang", currentLang);
  const t = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = t.dir;

  const select = document.getElementById("langSelect");
  if (select) select.value = currentLang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  renderSlides();
  renderPrayerTimes();
}

// Render Hero Slider
function renderSlides() {
  const slides = getSlides();
  const container = document.getElementById("sliderSlides");
  const dotsWrap = document.getElementById("sliderDots");
  if (!container || !dotsWrap) return;

  container.innerHTML = slides.map((s, idx) => `
    <div class="slide ${idx === currentSlide ? "active" : ""}" style="background:${s.imageUrl ? `url('${s.imageUrl}') center/cover` : s.bg}">
      <div class="slide-overlay">
        <span class="slide-badge">${s.badge[currentLang] || s.badge.nb}</span>
        <h2>${s.title[currentLang] || s.title.nb}</h2>
        <p>${s.summary[currentLang] || s.summary.nb}</p>
        <a href="${s.ctaLink || "#activities"}" class="btn-gold">${(s.ctaText && (s.ctaText[currentLang] || s.ctaText.nb)) || "Les mer"}</a>
      </div>
    </div>
  `).join("");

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

// Harstad Prayer Times (Tawkit.net reference schedule for Harstad)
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

// Live Harstad Weather & Sunrise/Sunset via MET Norway API (with fallback)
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
  } catch (e) {
    if (tempEl) tempEl.textContent = "-1°C";
  }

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
  } catch (e) {
    if (srEl) srEl.textContent = "10:15";
    if (ssEl) ssEl.textContent = "13:30";
  }
}

// Activities Filter
function filterActivities(cat, btn) {
  document.querySelectorAll(".filter-pills .pill").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".activity-card").forEach(card => {
    card.style.display = (cat === "all" || card.dataset.cat === cat) ? "block" : "none";
  });
}

// Membership Tabs & BankID Demo
function switchMemTab(tabId, btn) {
  document.querySelectorAll("#membership .tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll("#membership .tab-panel").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById(tabId).classList.add("active");
}

function simulateBankID() {
  bankidVerified = true;
  document.getElementById("bankidStatus").innerHTML =
    `<span style="color:#86EFAC;font-weight:700;">✔ BankID verifisert / موثّق (Demo)</span>`;
  document.getElementById("joinFormWrap").style.opacity = "1";
  document.getElementById("joinFormWrap").style.pointerEvents = "auto";
  document.getElementById("leaveFormWrap").style.opacity = "1";
  document.getElementById("leaveFormWrap").style.pointerEvents = "auto";
  document.getElementById("joinDate").value = new Date().toISOString().split("T")[0];
  document.getElementById("leaveDate").value = new Date().toISOString().split("T")[0];
}

// Norwegian 11-digit Fødselsnummer Modulo-11 Validation
function validateFnr(fnr) {
  if (!/^\d{11}$/.test(fnr)) return false;
  const d = fnr.split("").map(Number);
  const w1 = [3,7,6,1,8,9,4,5,2];
  const w2 = [5,4,3,2,7,6,5,4,3,2];
  let k1 = 11 - (w1.reduce((s, w, i) => s + w * d[i], 0) % 11);
  if (k1 === 11) k1 = 0;
  if (k1 === 10 || k1 !== d[9]) return false;
  let k2 = 11 - (w2.reduce((s, w, i) => s + w * d[i], 0) % 11);
  if (k2 === 11) k2 = 0;
  return k2 !== 10 && k2 === d[10];
}

function addFamilyRow() {
  const tbody = document.getElementById("familyTableBody");
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td><input type="text" placeholder="Fornavn" required style="width:100%;padding:0.4rem;"></td>
    <td><input type="text" placeholder="Etternavn" required style="width:100%;padding:0.4rem;"></td>
    <td><input type="text" maxlength="11" placeholder="11 siffer" class="fnr-input" required style="width:100%;padding:0.4rem;"></td>
    <td><button type="button" onclick="this.closest('tr').remove()" style="border:none;background:#FEE2E2;color:#B91C1C;padding:0.3rem 0.6rem;border-radius:6px;cursor:pointer;">✕</button></td>
  `;
  tbody.appendChild(tr);
}

function handleJoinSubmit(e) {
  e.preventDefault();
  const fnrInputs = document.querySelectorAll(".fnr-input");
  for (const inp of fnrInputs) {
    if (!/^\d{11}$/.test(inp.value.trim())) {
      alert("Vennligst oppgi gyldig 11-sifret personnummer / يرجى إدخال رقم شخصي صحيح من 11 خانة.");
      inp.focus();
      return;
    }
  }
  alert("✔ Registrering signert med BankID (Demo)!\nI produksjon lagres PDF-skjemaet kryptert i medlemsregisteret.");
  e.target.reset();
}

function handleLeaveSubmit(e) {
  e.preventDefault();
  alert("✔ Utmelding registrert (Demo)!\nUtmeldingsbekreftelse (PDF) genereres automatisk og medlemmet fjernes fra SMS-listen.");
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
  alert(`🔒 Konfidensiell søknad #${caseNo} mottatt (Demo).\nKun tremanssutvalget for Nødfond har tilgang — ingen data sendes via vanlig e-post.`);
  e.target.reset();
}

// Modals (Admin, Privacy, Sitemap)
function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

// Admin Slider Add (Live Demo)
function addSlideFromAdmin(e) {
  e.preventDefault();
  const slides = getSlides();
  const title = document.getElementById("admTitle").value.trim();
  const summary = document.getElementById("admSummary").value.trim();
  const img = document.getElementById("admImg").value.trim();
  slides.unshift({
    id: Date.now(),
    badge: { nb: "Nytt", en: "New", ar: "جديد", ur: "نیا" },
    title: { nb: title, en: title, ar: title, ur: title },
    summary: { nb: summary, en: summary, ar: summary, ur: summary },
    ctaText: { nb: "Les mer", en: "Read more", ar: "اقرأ المزيد", ur: "مزید پڑھیں" },
    ctaLink: "#activities",
    imageUrl: img || "",
    bg: "linear-gradient(135deg, #122B25 0%, #2A5C6B 100%)"
  });
  localStorage.setItem("nks_slides", JSON.stringify(slides));
  currentSlide = 0;
  renderSlides();
  alert("✔ Nytt bilde/annonse lagt til i karusellen på forsiden!");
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
