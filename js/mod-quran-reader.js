/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MODULE: HOLY QURAN BOOK READER (v11.60)
   Loaded on-demand ONLY when user opens the Quran Reader modal (0 KB on homepage!)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    U, QURAN_SURAHS, QURAN_PLUS_I18N, MOBILE_UI_9,
    isRtlLangCode, safeHref, stopAdhanAudio, stripLeadingEmoji, isWideQuranSpread,
    quranState: qs
  } = B;

  const QURAN_LANG_EDITIONS = {
    nb: { edition: "no.berg", label: "Norsk (Einar Berg)", qcom: (p) => `https://quran.com/page/${p}?translations=41` },
    en: { edition: "en.sahih", label: "English (Saheeh International)", qcom: (p) => `https://quran.com/en/page/${p}` },
    ar: { edition: "ar.muyassar", label: "العربية (التفسير الميسر)", qcom: (p) => `https://quran.com/ar/page/${p}` },
    so: { edition: "so.abduh", label: "Soomaali (M. M. Cabduh)", qcom: (p) => `https://quran.com/page/${p}?translations=46` },
    tr: { edition: "tr.diyanet", label: "Türkçe (Diyanet İşleri)", qcom: (p) => `https://quran.com/tr/page/${p}` },
    ku: { edition: "ku.asan", label: "Kurdî (Burhan M. Amin)", qcom: (p) => `https://quran.com/page/${p}?translations=81` },
    ur: { edition: "ur.jalandhry", label: "اردو (جالندھری)", qcom: (p) => `https://quran.com/ur/page/${p}` },
    fa: { edition: "fa.makarem", label: "دری / فارسی (مکارم شیرازی)", qcom: (p) => `https://quran.com/fa/page/${p}` },
    ps: { edition: "ps.abdulwali", label: "پښتو (عبدالولي)", qcom: (p) => `https://quran.com/ps/page/${p}` }
  };

  const QURAN_READER_UI = {
    nb: {
      iconLabel: "Den hellige Koranen",
      modalTitle: "📖 Den hellige Koranen – Bokvisning",
      modeBook: "📖 Bokvisning (Mushaf)",
      modeTrans: "🌐 Med oversettelse",
      surahLbl: "Surah",
      pageLbl: "Side",
      juzLbl: "Juz",
      prevPage: "← Forrige side",
      nextPage: "Neste side →",
      audioLbl: "🔊 Lytt til resitasjon (Alafasy)",
      loading: "Laster koransiden...",
      errLoad: "Kunne ikke laste koransiden akkurat nå. Prøv igjen eller åpne direkte på Quran.com.",
      retry: "Prøv igjen",
      openQcom: "Åpne på Quran.com ↗",
      swipeHint: "Tips: Bla med knappene, piltastene (←/→) eller sveip på mobil."
    },
    ar: {
      iconLabel: "القرآن الكريم",
      modalTitle: "📖 المصحف الشريف – تصفح كالكتاب",
      modeBook: "📖 وضع المصحف (صفحتان)",
      modeTrans: "🌐 وضع الترجمة / التفسير",
      surahLbl: "السورة",
      pageLbl: "الصفحة",
      juzLbl: "الجزء",
      prevPage: "→ الصفحة السابقة",
      nextPage: "الصفحة التالية ←",
      audioLbl: "🔊 الاستماع للتلاوة (مشاري العفاسي)",
      loading: "جارٍ تحميل صفحات المصحف الشريف...",
      errLoad: "تعذّر تحميل الصفحة حالياً، يرجى المحاولة مرة أخرى أو الفتح المباشر في موقع Quran.com.",
      retry: "إعادة المحاولة",
      openQcom: "فتح في Quran.com ↗",
      swipeHint: "يمكنك تقليب الصفحات بالأزرار أو أسهم لوحة المفاتيح أو السحب على شاشة الهاتف."
    },
    en: {
      iconLabel: "The Holy Quran",
      modalTitle: "📖 The Holy Quran – Book Reader",
      modeBook: "📖 Book Spread (Mushaf)",
      modeTrans: "🌐 With Translation",
      surahLbl: "Surah",
      pageLbl: "Page",
      juzLbl: "Juz",
      prevPage: "← Previous Page",
      nextPage: "Next Page →",
      audioLbl: "🔊 Listen to Recitation (Alafasy)",
      loading: "Loading Quran page...",
      errLoad: "Could not load this page right now. Please retry or open directly on Quran.com.",
      retry: "Retry",
      openQcom: "Open on Quran.com ↗",
      swipeHint: "Flip pages using buttons, arrow keys (←/→), or swipe on mobile."
    },
    ur: {
      iconLabel: "قرآنِ کریم",
      modalTitle: "📖 قرآنِ کریم – کتابی مطالعہ",
      modeBook: "📖 مصحف (کتابی انداز)",
      modeTrans: "🌐 ترجمہ کے ساتھ",
      surahLbl: "سورۃ",
      pageLbl: "صفحہ",
      juzLbl: "پارہ",
      prevPage: "→ پچھلا صفحہ",
      nextPage: "اگلا صفحہ ←",
      audioLbl: "🔊 تلاوت سنیں (العفاسی)",
      loading: "قرآن کا صفحہ لوڈ ہو رہا ہے...",
      errLoad: "صفحہ لوڈ نہیں ہو سکا، دوبارہ کوشش کریں یا Quran.com پر کھولیں۔",
      retry: "دوبارہ کوشش کریں",
      openQcom: "Quran.com پر کھولیں ↗",
      swipeHint: "صفحات پلٹنے کے لیے بٹن یا موبائل پر سوائپ استعمال کریں۔"
    },
    fa: {
      iconLabel: "قرآن کریم",
      modalTitle: "📖 قرآن کریم – مطالعه کتابی",
      modeBook: "📖 حالت مصحف (دو صفحه)",
      modeTrans: "🌐 همراه با ترجمه",
      surahLbl: "سوره",
      pageLbl: "صفحه",
      juzLbl: "جزء",
      prevPage: "→ صفحه قبلی",
      nextPage: "صفحه بعدی ←",
      audioLbl: "🔊 شنیدن تلاوت (مشاری العفاسی)",
      loading: "در حال بارگذاری صفحه قرآن کریم...",
      errLoad: "بارگذاری صفحه ممکن نشد. دوباره تلاش کنید یا مستقیماً در Quran.com باز کنید.",
      retry: "تلاش دوباره",
      openQcom: "باز کردن در Quran.com ↗",
      swipeHint: "برای ورق زدن از دکمه‌ها، کلیدهای جهت‌نما یا کشیدن روی صفحه موبایل استفاده کنید."
    },
    ps: {
      iconLabel: "قرآن کریم",
      modalTitle: "📖 قرآن کریم – د کتاب په بڼه مطالعه",
      modeBook: "📖 مصحف (دوه پاڼې)",
      modeTrans: "🌐 له ژباړې سره",
      surahLbl: "سورت",
      pageLbl: "پاڼه",
      juzLbl: "سیپاره",
      prevPage: "→ مخکنۍ پاڼه",
      nextPage: "راتلونکې پاڼه ←",
      audioLbl: "🔊 تلاوت واورئ (العفاسي)",
      loading: "د قرآن پاڼه بارېږي...",
      errLoad: "پاڼه بار نه شوه. بیا هڅه وکړئ یا یې په Quran.com کې پرانیزئ.",
      retry: "بیا هڅه",
      openQcom: "په Quran.com کې پرانیزئ ↗",
      swipeHint: "د پاڼو اړولو لپاره تڼۍ یا پر موبایل سوایپ وکاروئ."
    },
    so: {
      iconLabel: "Quraanka Kariimka",
      modalTitle: "📖 Quraanka Kariimka – Habka Buugga",
      modeBook: "📖 Habka Kitaabka",
      modeTrans: "🌐 Turjumaadda",
      surahLbl: "Suuradda",
      pageLbl: "Bogga",
      juzLbl: "Juz",
      prevPage: "← Bogga hore",
      nextPage: "Bogga xiga →",
      audioLbl: "🔊 Dhageyso Akhriska (Alafasy)",
      loading: "Bogga Quraanka waa la soo dejinayaa...",
      errLoad: "Bogga lama soo dejin karin hadda. Isku day mar kale ama ku fur Quran.com.",
      retry: "Isku day mar kale",
      openQcom: "Ku fur Quran.com ↗",
      swipeHint: "U rog bogagga adigoo adeegsanaya badhamada ama fallaaraha."
    },
    tr: {
      iconLabel: "Kur'an-ı Kerim",
      modalTitle: "📖 Kur'an-ı Kerim – Kitap Görünümü",
      modeBook: "📖 Mushaf (Kitap Modu)",
      modeTrans: "🌐 Meal ile Oku",
      surahLbl: "Sure",
      pageLbl: "Sayfa",
      juzLbl: "Cüz",
      prevPage: "← Önceki Sayfa",
      nextPage: "Sonraki Sayfa →",
      audioLbl: "🔊 Tilavet Dinle (Alafasy)",
      loading: "Sayfa yükleniyor...",
      errLoad: "Sayfa şu anda yüklenemedi. Tekrar deneyin veya Quran.com üzerinden açın.",
      retry: "Tekrar Dene",
      openQcom: "Quran.com'da Aç ↗",
      swipeHint: "Sayfaları düğmelerle, ok tuşlarıyla veya mobilde kaydırarak çevirebilirsiniz."
    },
    ku: {
      iconLabel: "Qur'ana Pîroz",
      modalTitle: "📖 Qur'ana Pîroz – Xwendina Pirtûkê",
      modeBook: "📖 Şêwaza Pirtûkê",
      modeTrans: "🌐 Bi Wergerê re",
      surahLbl: "Sûre",
      pageLbl: "Rûpel",
      juzLbl: "Cuz",
      prevPage: "← Rûpela Berê",
      nextPage: "Rûpela Pêş →",
      audioLbl: "🔊 Guhdariya Xwendinê (Alafasy)",
      loading: "Rûpela Qur'anê tê barkirin...",
      errLoad: "Niha rûpel nehat barkirin. Dîsa biceribîne an li ser Quran.com veke.",
      retry: "Dîsa Biceribîne",
      openQcom: "Li Quran.com Veke ↗",
      swipeHint: "Bi bişkokan an tîrên klavyeyê rûpelan bizivirîne."
    }
  };

  let quranFontRem = Math.max(1.05, Math.min(2.35, Number(localStorage.getItem("nks_qr_font")) || 1.45));
  let quranLastFlipDir = "";
  const quranPageCache = {};
  let quranRenderToken = 0;

  function getQuranUi() {
    return QURAN_READER_UI[B.getLang()] || QURAN_READER_UI.nb;
  }

  function updateQuranReaderLabels() {
    const ui = getQuranUi();
    const qiLbl = document.getElementById("qi-quran-book-label");
    if (qiLbl) qiLbl.textContent = ui.iconLabel;
    const ddLbl = document.getElementById("dd-quran-book-label");
    if (ddLbl) ddLbl.textContent = ui.iconLabel;
    const mTitle = document.getElementById("quran-reader-modal-title");
    if (mTitle) mTitle.textContent = stripLeadingEmoji(ui.modalTitle);
    const extBtn = document.getElementById("btn-open-quran-external");
    if (extBtn) {
      const tLang = qs.transLang || B.getLang();
      const cfg = QURAN_LANG_EDITIONS[tLang] || QURAN_LANG_EDITIONS.en;
      extBtn.href = cfg.qcom(qs.page);
      extBtn.textContent = ui.openQcom;
    }
  }

  function toArabicIndicDigits(n) {
    return String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
  }

  function getSurahForPage(pageNum) {
    let found = QURAN_SURAHS[0];
    for (const s of QURAN_SURAHS) {
      if (s[3] <= pageNum) found = s;
      else break;
    }
    return found;
  }

  function readQuranSessionCache(key) {
    try {
      const raw = sessionStorage.getItem("nks_qr_pgcache_v1");
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return (obj && obj[key]) ? obj[key] : null;
    } catch { return null; }
  }

  function writeQuranSessionCache(key, data) {
    try {
      const raw = sessionStorage.getItem("nks_qr_pgcache_v1");
      const obj = raw ? (JSON.parse(raw) || {}) : {};
      obj[key] = data;
      const keys = Object.keys(obj);
      while (keys.length > 15) {
        const oldest = keys.shift();
        delete obj[oldest];
      }
      sessionStorage.setItem("nks_qr_pgcache_v1", JSON.stringify(obj));
    } catch {}
  }

  async function fetchQuranPageEdition(pageNum, edition) {
    const key = `${pageNum}::${edition}`;
    if (quranPageCache[key]) return quranPageCache[key];
    const cached = readQuranSessionCache(key);
    if (cached) {
      quranPageCache[key] = cached;
      return cached;
    }
    const url = `https://api.alquran.cloud/v1/page/${pageNum}/${edition}`;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 8000) : null;
    try {
      const res = await fetch(url, { referrerPolicy: "no-referrer", ...(ctrl ? { signal: ctrl.signal } : {}) });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const json = await res.json();
      if (!json || json.code !== 200 || !json.data || !Array.isArray(json.data.ayahs)) {
        throw new Error("Invalid payload");
      }
      quranPageCache[key] = json.data;
      writeQuranSessionCache(key, json.data);
      return json.data;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function stripLeadingBismillah(text, surahNum, ayahInSurah) {
    if (ayahInSurah !== 1 || surahNum === 1 || surahNum === 9) return text;
    // Strip standard Uthmani Bismillah prefix when API prepends it to ayah 1
    const cleaned = String(text || "").replace(/^بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/u, "").trim();
    return cleaned || text;
  }

  function buildMushafSinglePageHtml(pageData, pageNum, ui) {
    const ayahs = pageData.ayahs || [];
    const juz = ayahs[0] ? ayahs[0].juz : "";
    const surahNames = [...new Set(ayahs.map(a => a.surah && a.surah.name).filter(Boolean))].join(" • ");
    let bodyHtml = "";
    let flowOpen = false;

    ayahs.forEach((a) => {
      const sNum = a.surah ? a.surah.number : 1;
      const isStart = a.numberInSurah === 1;
      if (isStart) {
        if (flowOpen) { bodyHtml += "</div>"; flowOpen = false; }
        bodyHtml += `<div class="qr-surah-banner">${U.escapeHtml((a.surah && a.surah.name) || "")}</div>`;
        if (sNum !== 1 && sNum !== 9) {
          bodyHtml += `<div class="qr-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
        }
      }
      if (!flowOpen) {
        bodyHtml += `<div class="qr-arabic-flow" style="font-size:${quranFontRem}rem;">`;
        flowOpen = true;
      }
      const txt = stripLeadingBismillah(a.text, sNum, a.numberInSurah);
      bodyHtml += `${U.escapeHtml(txt)} <span class="qr-ayah-num">﴿${toArabicIndicDigits(a.numberInSurah)}﴾</span> `;
    });
    if (flowOpen) bodyHtml += "</div>";

    return `
      <div class="qr-mushaf-page">
        <div class="qr-page-frame">
          <div class="qr-page-meta">
            <span>${U.escapeHtml(surahNames)}</span>
            <span>${U.escapeHtml(ui.juzLbl)} ${U.escapeHtml(B.getLang() === "ar" ? toArabicIndicDigits(juz) : juz)}</span>
          </div>
          ${bodyHtml}
        </div>
        <div class="qr-page-foot">— ${U.escapeHtml(ui.pageLbl)} ${B.getLang() === "ar" ? toArabicIndicDigits(pageNum) : pageNum} —</div>
      </div>`;
  }

  function buildTranslationPageHtml(arData, trData, pageNum, ui, tLang) {
    const ayahs = arData.ayahs || [];
    const trAyahs = (trData && trData.ayahs) || [];
    const juz = ayahs[0] ? ayahs[0].juz : "";
    const surahNames = [...new Set(ayahs.map(a => a.surah && (B.getLang() === "ar" ? a.surah.name : `${a.surah.englishName} (${a.surah.name})` )).filter(Boolean))].join(" • ");
    const trDir = isRtlLangCode(tLang) ? "rtl" : "ltr";

    let itemsHtml = "";
    ayahs.forEach((a, idx) => {
      const sNum = a.surah ? a.surah.number : 1;
      if (a.numberInSurah === 1) {
        const sHead = tLang === "ar"
          ? ((a.surah && a.surah.name) || "")
          : `${(a.surah && a.surah.englishName) || ""} — ${(a.surah && a.surah.name) || ""}`;
        itemsHtml += `<div class="qr-surah-banner">${U.escapeHtml(sHead)}</div>`;
        if (sNum !== 1 && sNum !== 9) {
          itemsHtml += `<div class="qr-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
        }
      }
      const arTxt = stripLeadingBismillah(a.text, sNum, a.numberInSurah);
      const trItem = trAyahs[idx];
      const trTxt = trItem ? trItem.text : "";
      itemsHtml += `
        <div class="qr-trans-row">
          <div class="qr-trans-ar" style="font-size:${quranFontRem}rem;">
            ${U.escapeHtml(arTxt)} <span class="qr-ayah-num">﴿${toArabicIndicDigits(a.numberInSurah)}﴾</span>
          </div>
          ${trTxt ? `<div class="qr-trans-txt" dir="${trDir}"><strong>[${sNum}:${a.numberInSurah}]</strong> ${U.escapeHtml(trTxt)}</div>` : ""}
        </div>`;
    });

    return `
      <div class="qr-mushaf-page" dir="ltr">
        <div class="qr-page-frame">
          <div class="qr-page-meta" dir="${trDir}">
            <span>${U.escapeHtml(surahNames)}</span>
            <span>${U.escapeHtml(ui.juzLbl)} ${U.escapeHtml(juz)} • ${U.escapeHtml(ui.pageLbl)} ${pageNum} / 604</span>
          </div>
          <div class="qr-trans-list">${itemsHtml}</div>
        </div>
        <div class="qr-page-foot">— ${U.escapeHtml(ui.pageLbl)} ${pageNum} / 604 —</div>
      </div>`;
  }

  let quranZenMode = (function () { try { return localStorage.getItem("nks_qr_zen") === "1"; } catch { return false; } })();
  let quranFontManual = false;

  function fitQuranStageToViewport() {
    const stage = document.getElementById("qr-book-stage");
    if (!stage) return;
    stage.scrollTop = 0;
    const effectiveMode = qs.viewMode || (B.getLang() === "ar" ? "book" : "trans");
    // In Book (Mushaf) mode, auto-scale font & line-height so the FULL Mushaf page fits inside the available viewport height without scrolling!
    if (effectiveMode !== "book" || quranFontManual) return;
    const availH = stage.clientHeight;
    if (!availH || availH < 180) return;
    const flows = Array.from(stage.querySelectorAll(".qr-arabic-flow"));
    const pages = Array.from(stage.querySelectorAll(".qr-mushaf-page"));
    if (!flows.length || !pages.length) return;
    const isMob = window.innerWidth <= 680;
    let sz = isMob ? 1.42 : Math.min(1.62, quranFontRem || 1.5);
    let lh = isMob ? 2.05 : 2.22;
    const minSz = isMob ? 0.88 : 1.02;
    const applySz = () => {
      flows.forEach(el => {
        el.style.fontSize = sz.toFixed(2) + "rem";
        el.style.lineHeight = lh.toFixed(2);
      });
    };
    applySz();
    const targetH = availH - 12;
    for (let step = 0; step < 26; step++) {
      const maxPageH = Math.max(...pages.map(p => p.scrollHeight));
      if (maxPageH <= targetH || sz <= minSz) break;
      sz = Math.max(minSz, sz - 0.05);
      lh = Math.max(1.72, lh - 0.04);
      applySz();
    }
  }
  const QR_ZEN_9 = {
    nb: { on: "⛶ Fokus", off: "⤢ Verktøy", pageShort: (p) => `Side ${p} / 604` },
    en: { on: "⛶ Focus", off: "⤢ Tools", pageShort: (p) => `Page ${p} / 604` },
    ar: { on: "⛶ تركيز", off: "⤢ الأدوات", pageShort: (p) => `صفحة ${p} / 604` },
    ur: { on: "⛶ فوکس", off: "⤢ ٹولز", pageShort: (p) => `صفحہ ${p} / 604` },
    fa: { on: "⛶ تمرکز", off: "⤢ ابزارها", pageShort: (p) => `صفحه ${p} / 604` },
    ps: { on: "⛶ تمرکز", off: "⤢ وسایل", pageShort: (p) => `پاڼه ${p} / 604` },
    so: { on: "⛶ Diirad", off: "⤢ Qalab", pageShort: (p) => `Bogga ${p} / 604` },
    tr: { on: "⛶ Odak", off: "⤢ Araçlar", pageShort: (p) => `Sayfa ${p} / 604` },
    ku: { on: "⛶ Fokus", off: "⤢ Amûr", pageShort: (p) => `Rûpel ${p} / 604` }
  };


  function stepQuranPage(delta) {
    const effectiveMode = qs.viewMode || (B.getLang() === "ar" ? "book" : "trans");
    const isSpread = effectiveMode === "book" && isWideQuranSpread();
    const step = isSpread ? (delta > 0 ? 2 : -2) : (delta > 0 ? 1 : -1);
    let target = qs.page + step;
    if (isSpread && target > 1 && target % 2 === 0) target = delta > 0 ? target + 1 : target - 1;
    qs.page = Math.max(1, Math.min(604, target));
    quranLastFlipDir = delta > 0 ? "next" : "prev";
    localStorage.setItem("nks_quran_last_page", String(qs.page));
    renderQuranReaderModal();
  }

  let _amiriFontLoaded = false;
  function ensureAmiriQuranFont() {
    if (_amiriFontLoaded) return;
    _amiriFontLoaded = true;
    const lnk = document.createElement("link");
    lnk.rel = "stylesheet";
    lnk.href = "https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&display=swap";
    document.head.appendChild(lnk);
  }

  const QURAN_JUZ_PAGES = [1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
  const QURAN_RECITERS = [
    { id: "ar.alafasy", name: "مشاري العفاسي — Mishary Alafasy" },
    { id: "ar.husary", name: "محمود خليل الحصري — Al-Husary" },
    { id: "ar.minshawi", name: "محمد صديق المنشاوي — Al-Minshawi" },
    { id: "ar.abdurrahmaansudais", name: "عبد الرحمن السديس — Al-Sudais" }
  ];


  let quranReciter = localStorage.getItem("nks_qr_reciter") || "ar.alafasy";
  let quranAudioLoop = false;
  let quranAudioSpeed = Number(localStorage.getItem("nks_qr_speed") || "1") || 1;
  let quranTheme = localStorage.getItem("nks_qr_theme") || "cream"; // cream | sepia | night
  let quranSurahQuery = "";

  function loadQuranBookmarks() {
    try {
      const arr = JSON.parse(localStorage.getItem("nks_qr_bookmarks_v1") || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }
  function saveQuranBookmarks(arr) {
    try { localStorage.setItem("nks_qr_bookmarks_v1", JSON.stringify(arr.slice(0, 12))); } catch {}
  }


  async function renderQuranReaderModal() {
    ensureAmiriQuranFont();
    updateQuranReaderLabels();
    const body = document.getElementById("quran-reader-body");
    if (!body) return;

    const ui = getQuranUi();
    const qp = QURAN_PLUS_I18N[B.getLang()] || QURAN_PLUS_I18N.nb;
    const effectiveMode = qs.viewMode || (B.getLang() === "ar" ? "book" : "trans");
    const activeTLang = qs.transLang || B.getLang();
    const tCfg = QURAN_LANG_EDITIONS[activeTLang] || QURAN_LANG_EDITIONS.en;
    const curSurah = getSurahForPage(qs.page);
    const isSpread = effectiveMode === "book" && isWideQuranSpread();
    let curJuz = 1;
    for (let ji = 0; ji < QURAN_JUZ_PAGES.length; ji++) {
      if (qs.page >= QURAN_JUZ_PAGES[ji]) curJuz = ji + 1;
    }

    const extBtn = document.getElementById("btn-open-quran-external");
    if (extBtn) {
      extBtn.href = tCfg.qcom(qs.page);
      extBtn.textContent = ui.openQcom;
    }

    const qSq = quranSurahQuery.trim().toLowerCase();
    const matchingSurahs = qSq
      ? QURAN_SURAHS.filter(s => `${s[0]} ${s[1]} ${s[2]}`.toLowerCase().includes(qSq))
      : QURAN_SURAHS;

    const surahOptions = (matchingSurahs.length ? matchingSurahs : QURAN_SURAHS).map(s =>
      `<option value="${s[3]}" ${s[0] === curSurah[0] ? "selected" : ""}>${s[0]}. ${U.escapeHtml(isRtlLangCode(B.getLang()) ? s[1] : `${s[2]} – ${s[1]}`)}</option>`
    ).join("");

    const juzOptions = QURAN_JUZ_PAGES.map((pg, idx) =>
      `<option value="${pg}" ${idx + 1 === curJuz ? "selected" : ""}>${U.escapeHtml(qp.juzLbl)} ${idx + 1}</option>`
    ).join("");

    const reciterOptions = QURAN_RECITERS.map(rc =>
      `<option value="${rc.id}" ${rc.id === quranReciter ? "selected" : ""}>${U.escapeHtml(rc.name)}</option>`
    ).join("");

    const langOptions = Object.keys(QURAN_LANG_EDITIONS).map(k =>
      `<option value="${k}" ${k === activeTLang ? "selected" : ""}>${U.escapeHtml(QURAN_LANG_EDITIONS[k].label)}</option>`
    ).join("");

    const bookmarks = loadQuranBookmarks();
    const khPct = Math.max(1, Math.min(100, Math.round((qs.page / 604) * 100)));
    const khRemPages = Math.max(0, 604 - qs.page);
    const khDaily = Math.max(1, Math.ceil(khRemPages / 30));
    const audioSrc = `https://cdn.islamic.network/quran/audio-surah/128/${encodeURIComponent(quranReciter)}/${curSurah[0]}.mp3`;
    const shellSig = `${effectiveMode}::${isSpread ? 2 : 1}::${B.getLang()}::${activeTLang}::${qs.showAudio ? 1 : 0}::${quranReciter}::${bookmarks.length}`;
    const existingStage = document.getElementById("qr-book-stage");
    const canUpdateInPlace = Boolean(existingStage && body.dataset.qrShellSig === shellSig);

    if (canUpdateInPlace) {
      // Preserve reader viewport & scroll position seamlessly without destroying toolbar or <audio>!
      const prevH = existingStage.offsetHeight || 420;
      existingStage.style.minHeight = Math.max(420, prevH) + "px";
      existingStage.classList.add("is-page-loading");
      const pgInp = document.getElementById("qr-page-input");
      if (pgInp) pgInp.value = String(qs.page);
      const sSel = document.getElementById("qr-surah-select");
      if (sSel) sSel.value = String(curSurah[3]);
      const jSel = document.getElementById("qr-juz-select");
      if (jSel) jSel.value = String(QURAN_JUZ_PAGES[curJuz - 1] || 1);
      const prevB = document.getElementById("qr-btn-prev");
      const nextB = document.getElementById("qr-btn-next");
      const topPrevB = document.getElementById("qr-top-prev");
      const topNextB = document.getElementById("qr-top-next");
      const topPill = document.getElementById("qr-top-page-pill");
      const z9i = QR_ZEN_9[B.getLang()] || QR_ZEN_9.nb;
      if (prevB) prevB.disabled = qs.page <= 1;
      if (nextB) nextB.disabled = qs.page >= 604;
      if (topPrevB) topPrevB.disabled = qs.page <= 1;
      if (topNextB) topNextB.disabled = qs.page >= 604;
      if (topPill) topPill.textContent = z9i.pageShort(qs.page);
      const khPctEl = document.getElementById("qr-kh-pct");
      const khRemEl = document.getElementById("qr-kh-rem");
      const khFillEl = document.getElementById("qr-kh-fill");
      if (khPctEl) khPctEl.textContent = `${khPct}% (${qs.page}/604)`;
      if (khRemEl) khRemEl.textContent = String(khRemPages) + " " + qp.khRem.replace("{d}", String(khDaily));
      if (khFillEl) khFillEl.style.width = `${khPct}%`;
      const audEl = document.getElementById("qr-surah-audio");
      const audLbl = document.getElementById("qr-audio-surah-lbl");
      if (audLbl) audLbl.textContent = `${ui.audioLbl} — ${curSurah[1]}`;
      if (audEl && audEl.dataset.surahNum !== String(curSurah[0])) {
        const wasPlaying = !audEl.paused;
        audEl.dataset.surahNum = String(curSurah[0]);
        audEl.src = audioSrc;
        try { audEl.playbackRate = quranAudioSpeed; } catch {}
        if (wasPlaying) { try { audEl.play().catch(() => {}); } catch {} }
      }
    } else {
      body.dataset.qrShellSig = shellSig;
      body.innerHTML = `
      <div class="qr-toolbar">
        <div class="qr-toolbar-group">
          <button type="button" class="btn ${effectiveMode === "book" ? "btn-primary" : "btn-outline"} btn-sm" id="qr-mode-book">${U.escapeHtml(ui.modeBook)}</button>
          <button type="button" class="btn ${effectiveMode === "trans" ? "btn-primary" : "btn-outline"} btn-sm" id="qr-mode-trans">${U.escapeHtml(ui.modeTrans)}</button>
        </div>
        <div class="qr-toolbar-group">
          <input type="search" id="qr-surah-search" class="form-control" value="${U.escapeHtml(quranSurahQuery)}" placeholder="${U.escapeHtml(qp.searchPh)}" style="width:160px;padding:4px 8px;font-size:0.78rem;" />
          <select id="qr-surah-select" aria-label="${U.escapeHtml(ui.surahLbl)}">${surahOptions}</select>
          <select id="qr-juz-select" aria-label="${U.escapeHtml(qp.juzLbl)}">${juzOptions}</select>
          <label style="font-size:0.82rem;font-weight:700;display:inline-flex;align-items:center;gap:4px;">
            ${U.escapeHtml(ui.pageLbl)}:
            <input type="number" id="qr-page-input" min="1" max="604" value="${qs.page}" style="width:62px;" />
            <span style="opacity:0.7;">/ 604</span>
          </label>
        </div>
        ${effectiveMode === "trans" ? `<select id="qr-trans-lang-select">${langOptions}</select>` : ""}
        <div class="qr-spacer"></div>
        <div class="qr-toolbar-group">
          <button type="button" class="btn ${quranTheme === "cream" ? "btn-primary" : "btn-outline"} btn-sm qr-theme-btn" data-qr-theme="cream" title="${U.escapeHtml(qp.themeCream)}">📜</button>
          <button type="button" class="btn ${quranTheme === "sepia" ? "btn-primary" : "btn-outline"} btn-sm qr-theme-btn" data-qr-theme="sepia" title="${U.escapeHtml(qp.themeSepia)}">🌅</button>
          <button type="button" class="btn ${quranTheme === "night" ? "btn-primary" : "btn-outline"} btn-sm qr-theme-btn" data-qr-theme="night" title="${U.escapeHtml(qp.themeNight)}">🌙</button>
          <button type="button" class="btn btn-outline btn-sm" id="qr-font-dec" title="A-">A-</button>
          <button type="button" class="btn btn-outline btn-sm" id="qr-font-inc" title="A+">A+</button>
          <button type="button" class="btn btn-outline btn-sm" id="qr-add-bookmark" title="${U.escapeHtml(qp.bmSave)}">🔖</button>
          <button type="button" class="btn ${qs.showAudio ? "btn-gold" : "btn-outline"} btn-sm" id="qr-toggle-audio">🔊</button>
        </div>
      </div>

      <div class="qr-quick-bar">
        <span class="qr-quick-lbl">${U.escapeHtml(qp.quickLbl)}</span>
        <button type="button" class="qr-quick-chip" data-qr-jump="293">${U.escapeHtml(qp.qKahf)}</button>
        <button type="button" class="qr-quick-chip" data-qr-jump="562">${U.escapeHtml(qp.qMulk)}</button>
        <button type="button" class="qr-quick-chip" data-qr-jump="440">${U.escapeHtml(qp.qYasin)}</button>
        <button type="button" class="qr-quick-chip" data-qr-jump="42">${U.escapeHtml(qp.qKursi)}</button>
        <button type="button" class="qr-quick-chip" data-qr-jump="582">${U.escapeHtml(qp.qAmma)}</button>
      </div>

      <div class="qr-khatmah-bar">
        <div class="qr-khatmah-meta">
          <strong>📖 ${U.escapeHtml(qp.khTitle)}: <span id="qr-kh-pct" dir="ltr">${khPct}% (${qs.page}/604)</span></strong>
          <span id="qr-kh-rem">${U.escapeHtml(String(khRemPages) + " " + qp.khRem.replace("{d}", String(khDaily)))}</span>
        </div>
        <div class="qr-khatmah-track"><div class="qr-khatmah-fill" id="qr-kh-fill" style="width:${khPct}%;"></div></div>
        ${bookmarks.length ? `
          <div class="qr-bm-row">
            <span class="qr-quick-lbl">🔖 ${U.escapeHtml(qp.bmTitle)}:</span>
            ${bookmarks.map((bm, bi) => `
              <span class="qr-bm-pill">
                <button type="button" class="qr-bm-go" data-qr-jump="${bm.page}">${U.escapeHtml(bm.label)} (${bm.page})</button>
                <button type="button" class="qr-bm-del" data-bm-idx="${bi}" aria-label="Remove">&times;</button>
              </span>`).join("")}
          </div>` : ""}
      </div>

      ${qs.showAudio ? `
        <div class="qr-audio-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;width:100%;justify-content:space-between;">
            <span id="qr-audio-surah-lbl" style="font-size:0.84rem;font-weight:700;color:var(--andalus-deep);">${U.escapeHtml(ui.audioLbl)} — ${U.escapeHtml(curSurah[1])}</span>
            <div style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <select id="qr-reciter-select" aria-label="${U.escapeHtml(qp.reciterLbl)}" style="font-size:0.78rem;padding:3px 7px;border-radius:7px;border:1px solid #cbd7e6;">${reciterOptions}</select>
              <button type="button" class="btn ${quranAudioLoop ? "btn-gold" : "btn-outline"} btn-sm" id="qr-audio-loop" style="padding:3px 8px;font-size:0.76rem;">${U.escapeHtml(quranAudioLoop ? qp.repeatOn : qp.repeatOff)}</button>
              <select id="qr-audio-speed" aria-label="${U.escapeHtml(qp.speedLbl)}" style="font-size:0.78rem;padding:3px 6px;border-radius:7px;border:1px solid #cbd7e6;">
                <option value="0.75" ${quranAudioSpeed === 0.75 ? "selected" : ""}>0.75x</option>
                <option value="1" ${quranAudioSpeed === 1 ? "selected" : ""}>1.0x</option>
                <option value="1.25" ${quranAudioSpeed === 1.25 ? "selected" : ""}>1.25x</option>
              </select>
            </div>
          </div>
          <audio id="qr-surah-audio" data-surah-num="${curSurah[0]}" controls preload="none" ${quranAudioLoop ? "loop" : ""} src="${safeHref(audioSrc)}" style="width:100%;"></audio>
        </div>` : ""}

      <div class="qr-top-nav-bar" id="qr-top-nav-bar">
        <button type="button" class="btn btn-primary btn-sm qr-top-nav-btn" id="qr-top-prev" ${qs.page <= 1 ? "disabled" : ""}>${U.escapeHtml(ui.prevPage)}</button>
        <span class="qr-top-page-pill" id="qr-top-page-pill" dir="ltr">${U.escapeHtml((QR_ZEN_9[B.getLang()] || QR_ZEN_9.nb).pageShort(qs.page))}</span>
        <button type="button" class="btn btn-primary btn-sm qr-top-nav-btn" id="qr-top-next" ${qs.page >= 604 ? "disabled" : ""}>${U.escapeHtml(ui.nextPage)}</button>
        <button type="button" class="btn btn-outline btn-sm btn-qr-mob-tools" id="qr-btn-mob-tools" aria-expanded="false">${U.escapeHtml((MOBILE_UI_9[B.getLang()] || MOBILE_UI_9.nb).qrTools)}</button>
        <button type="button" class="btn ${quranZenMode ? "btn-gold" : "btn-outline"} btn-sm qr-zen-btn" id="qr-btn-zen" aria-pressed="${quranZenMode ? "true" : "false"}">${U.escapeHtml(quranZenMode ? (QR_ZEN_9[B.getLang()] || QR_ZEN_9.nb).off : (QR_ZEN_9[B.getLang()] || QR_ZEN_9.nb).on)}</button>
      </div>

      <div class="qr-book-stage qr-theme-${U.escapeHtml(quranTheme)}" id="qr-book-stage">
        <div style="text-align:center;padding:48px 16px;font-weight:700;color:var(--andalus-deep);">
          📖 ${U.escapeHtml(ui.loading)}
        </div>
      </div>

      <div class="qr-nav-bar">
        <button type="button" class="btn btn-primary btn-sm" id="qr-btn-prev" ${qs.page <= 1 ? "disabled" : ""}>${U.escapeHtml(ui.prevPage)}</button>
        <span style="font-size:0.8rem;color:var(--ink-muted);text-align:center;">${U.escapeHtml(ui.swipeHint)}</span>
        <button type="button" class="btn btn-primary btn-sm" id="qr-btn-next" ${qs.page >= 604 ? "disabled" : ""}>${U.escapeHtml(ui.nextPage)}</button>
      </div>
    `;

    // Bind toolbar, reciter, speed, repeat, theme, bookmarks & navigation controls
    const qrAudioEl = document.getElementById("qr-surah-audio");
    if (qrAudioEl) {
      try { qrAudioEl.playbackRate = quranAudioSpeed; } catch {}
      qrAudioEl.addEventListener("play", () => {
        stopAdhanAudio();
        if (window.NKS_INTERACTIVE_GUIDES && typeof window.NKS_INTERACTIVE_GUIDES.stopAudio === "function") {
          try { window.NKS_INTERACTIVE_GUIDES.stopAudio(); } catch {}
        }
      });
    }
    const recSel = document.getElementById("qr-reciter-select");
    if (recSel) recSel.addEventListener("change", (e) => {
      quranReciter = e.target.value || "ar.alafasy";
      try { localStorage.setItem("nks_qr_reciter", quranReciter); } catch {}
      renderQuranReaderModal();
    });
    const loopBtn = document.getElementById("qr-audio-loop");
    if (loopBtn) loopBtn.addEventListener("click", () => {
      quranAudioLoop = !quranAudioLoop;
      const aud = document.getElementById("qr-surah-audio");
      if (aud) aud.loop = quranAudioLoop;
      loopBtn.textContent = quranAudioLoop ? qp.repeatOn : qp.repeatOff;
      loopBtn.classList.toggle("btn-gold", quranAudioLoop);
      loopBtn.classList.toggle("btn-outline", !quranAudioLoop);
    });
    const spdSel = document.getElementById("qr-audio-speed");
    if (spdSel) spdSel.addEventListener("change", (e) => {
      quranAudioSpeed = Number(e.target.value) || 1;
      try { localStorage.setItem("nks_qr_speed", String(quranAudioSpeed)); } catch {}
      const aud = document.getElementById("qr-surah-audio");
      if (aud) { try { aud.playbackRate = quranAudioSpeed; } catch {} }
    });
    const sSearch = document.getElementById("qr-surah-search");
    if (sSearch) sSearch.addEventListener("input", () => {
      quranSurahQuery = sSearch.value;
      const qLow = quranSurahQuery.trim().toLowerCase();
      const matches = qLow ? QURAN_SURAHS.filter(s => `${s[0]} ${s[1]} ${s[2]}`.toLowerCase().includes(qLow)) : QURAN_SURAHS;
      const sSel = document.getElementById("qr-surah-select");
      if (sSel) {
        const list = matches.length ? matches : QURAN_SURAHS;
        sSel.innerHTML = list.map(s =>
          `<option value="${s[3]}" ${s[0] === curSurah[0] ? "selected" : ""}>${s[0]}. ${U.escapeHtml(isRtlLangCode(B.getLang()) ? s[1] : `${s[2]} – ${s[1]}`)}</option>`
        ).join("");
      }
    });
    body.querySelectorAll(".qr-theme-btn").forEach(btn => btn.addEventListener("click", () => {
      quranTheme = btn.dataset.qrTheme || "cream";
      try { localStorage.setItem("nks_qr_theme", quranTheme); } catch {}
      const stg = document.getElementById("qr-book-stage");
      if (stg) {
        stg.classList.remove("qr-theme-cream", "qr-theme-sepia", "qr-theme-night");
        stg.classList.add("qr-theme-" + quranTheme);
      }
      body.querySelectorAll(".qr-theme-btn").forEach(b => {
        const isAct = (b.dataset.qrTheme || "cream") === quranTheme;
        b.classList.toggle("active", isAct);
      });
    }));
    body.querySelectorAll("[data-qr-jump]").forEach(btn => btn.addEventListener("click", () => {
      qs.page = Math.max(1, Math.min(604, parseInt(btn.dataset.qrJump, 10) || 1));
      localStorage.setItem("nks_quran_last_page", String(qs.page));
      renderQuranReaderModal();
    }));
    const addBmBtn = document.getElementById("qr-add-bookmark");
    if (addBmBtn) addBmBtn.addEventListener("click", () => {
      const list = loadQuranBookmarks().filter(x => x.page !== qs.page);
      list.unshift({ page: qs.page, label: isRtlLangCode(B.getLang()) ? curSurah[1] : curSurah[2] });
      saveQuranBookmarks(list);
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(qp.bmSavedToast, "success", 2800);
      renderQuranReaderModal();
    });
    body.querySelectorAll(".qr-bm-del").forEach(btn => btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.bmIdx);
      const list = loadQuranBookmarks();
      if (idx >= 0 && idx < list.length) {
        list.splice(idx, 1);
        saveQuranBookmarks(list);
        renderQuranReaderModal();
      }
    }));

    document.getElementById("qr-mode-book").addEventListener("click", () => { qs.viewMode = "book"; renderQuranReaderModal(); });
    document.getElementById("qr-mode-trans").addEventListener("click", () => { qs.viewMode = "trans"; renderQuranReaderModal(); });
    document.getElementById("qr-surah-select").addEventListener("change", (e) => {
      qs.page = Math.max(1, Math.min(604, parseInt(e.target.value, 10) || 1));
      quranLastFlipDir = "next";
      localStorage.setItem("nks_quran_last_page", String(qs.page));
      renderQuranReaderModal();
    });
    const jSel = document.getElementById("qr-juz-select");
    if (jSel) jSel.addEventListener("change", (e) => {
      qs.page = Math.max(1, Math.min(604, parseInt(e.target.value, 10) || 1));
      quranLastFlipDir = "next";
      localStorage.setItem("nks_quran_last_page", String(qs.page));
      renderQuranReaderModal();
    });
    document.getElementById("qr-page-input").addEventListener("change", (e) => {
      qs.page = Math.max(1, Math.min(604, parseInt(e.target.value, 10) || 1));
      quranLastFlipDir = "next";
      localStorage.setItem("nks_quran_last_page", String(qs.page));
      renderQuranReaderModal();
    });
    const tSel = document.getElementById("qr-trans-lang-select");
    if (tSel) tSel.addEventListener("change", (e) => { qs.transLang = e.target.value; renderQuranReaderModal(); });
    const applyQuranFontLive = (delta) => {
      quranFontManual = true;
      quranFontRem = Math.max(0.92, Math.min(2.35, +(quranFontRem + delta).toFixed(2)));
      try { localStorage.setItem("nks_qr_font", String(quranFontRem)); } catch {}
      body.querySelectorAll(".qr-arabic-flow, .qr-trans-ar, .qr-ayah-ar").forEach(el => {
        el.style.fontSize = quranFontRem + "rem";
        el.style.lineHeight = "";
      });
    };
    document.getElementById("qr-font-dec").addEventListener("click", () => applyQuranFontLive(-0.12));
    document.getElementById("qr-font-inc").addEventListener("click", () => applyQuranFontLive(0.12));
    document.getElementById("qr-toggle-audio").addEventListener("click", () => { qs.showAudio = !qs.showAudio; renderQuranReaderModal(); });
    document.getElementById("qr-btn-prev").addEventListener("click", () => stepQuranPage(-1));
    document.getElementById("qr-btn-next").addEventListener("click", () => stepQuranPage(1));
    document.getElementById("qr-top-prev")?.addEventListener("click", () => stepQuranPage(-1));
    document.getElementById("qr-top-next")?.addEventListener("click", () => stepQuranPage(1));
    const qrModalWrap = document.getElementById("modal-quran-reader");
    if (qrModalWrap) qrModalWrap.classList.toggle("is-qr-zen", !!quranZenMode);
    const qrMobToolsBtn = document.getElementById("qr-btn-mob-tools");
    if (qrMobToolsBtn) qrMobToolsBtn.addEventListener("click", () => {
      const mEl = document.getElementById("modal-quran-reader");
      if (!mEl) return;
      const openNow = mEl.classList.toggle("is-qr-tools-open");
      qrMobToolsBtn.setAttribute("aria-expanded", openNow ? "true" : "false");
      qrMobToolsBtn.classList.toggle("btn-gold", openNow);
      qrMobToolsBtn.classList.toggle("btn-outline", !openNow);
      requestAnimationFrame(() => fitQuranStageToViewport());
    });
        const zenBtn = document.getElementById("qr-btn-zen");
    if (zenBtn) zenBtn.addEventListener("click", () => {
      quranZenMode = !quranZenMode;
      try { localStorage.setItem("nks_qr_zen", quranZenMode ? "1" : "0"); } catch {}
      const mEl = document.getElementById("modal-quran-reader");
      if (mEl) mEl.classList.toggle("is-qr-zen", quranZenMode);
      const z9 = QR_ZEN_9[B.getLang()] || QR_ZEN_9.nb;
      zenBtn.textContent = quranZenMode ? z9.off : z9.on;
      zenBtn.setAttribute("aria-pressed", quranZenMode ? "true" : "false");
      zenBtn.classList.toggle("btn-gold", quranZenMode);
      zenBtn.classList.toggle("btn-outline", !quranZenMode);
      requestAnimationFrame(() => fitQuranStageToViewport());
    });

    // Touch swipe page flipping on mobile
    const stageBind = document.getElementById("qr-book-stage");
    let touchStartX = null;
    let touchStartY = null;
    if (stageBind) {
      stageBind.addEventListener("touchstart", (ev) => {
        if (ev.touches && ev.touches.length === 1) {
          touchStartX = ev.touches[0].clientX;
          touchStartY = ev.touches[0].clientY;
        }
      }, { passive: true });
      stageBind.addEventListener("touchend", (ev) => {
        if (touchStartX === null || !ev.changedTouches || !ev.changedTouches.length) return;
        const dx = ev.changedTouches[0].clientX - touchStartX;
        const dy = Math.abs(ev.changedTouches[0].clientY - (touchStartY || 0));
        touchStartX = null;
        touchStartY = null;
        if (Math.abs(dx) > 60 && dy < 48) {
          // In RTL Arabic book: swipe right => next page, swipe left => prev page
          const isRtlBook = effectiveMode === "book" || isRtlLangCode(B.getLang());
          if (isRtlBook) stepQuranPage(dx > 0 ? 1 : -1);
          else stepQuranPage(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    } // end if (!canUpdateInPlace)

    // Fetch & render Mushaf pages (scroll-locked & smooth!)
    const stage = document.getElementById("qr-book-stage");
    if (!stage) return;
    const myToken = ++quranRenderToken;
    const flipCls = quranLastFlipDir === "next" ? "qr-flip-next" : (quranLastFlipDir === "prev" ? "qr-flip-prev" : "");
    quranLastFlipDir = "";

    try {
      if (effectiveMode === "book") {
        if (isSpread && qs.page < 604) {
          // Align spread: page 1 (Al-Fatihah) + page 2 (Al-Baqarah) OR odd right + even left
          const rightP = qs.page;
          const leftP = Math.min(604, qs.page + 1);
          const [pRight, pLeft] = await Promise.all([
            fetchQuranPageEdition(rightP, "quran-uthmani"),
            fetchQuranPageEdition(leftP, "quran-uthmani")
          ]);
          if (myToken !== quranRenderToken) return;
          stage.innerHTML = `<div class="qr-book-spread ${flipCls}">${buildMushafSinglePageHtml(pRight, rightP, ui)}${buildMushafSinglePageHtml(pLeft, leftP, ui)}</div>`;
        } else {
          const pData = await fetchQuranPageEdition(qs.page, "quran-uthmani");
          if (myToken !== quranRenderToken) return;
          stage.innerHTML = `<div class="qr-book-spread single-page ${flipCls}">${buildMushafSinglePageHtml(pData, qs.page, ui)}</div>`;
        }
      } else {
        const [arData, trData] = await Promise.all([
          fetchQuranPageEdition(qs.page, "quran-uthmani"),
          fetchQuranPageEdition(qs.page, tCfg.edition).catch(() => fetchQuranPageEdition(qs.page, "en.sahih").catch(() => null))
        ]);
        if (myToken !== quranRenderToken) return;
        stage.innerHTML = `<div class="qr-book-spread single-page ${flipCls}">${buildTranslationPageHtml(arData, trData, qs.page, ui, activeTLang)}</div>`;
      }
    } catch (err) {
      if (myToken !== quranRenderToken) return;
      stage.innerHTML = `
        <div class="alert-box alert-warn" style="text-align:center;padding:22px;">
          <p style="margin:0 0 12px;font-weight:700;">⚠️ ${U.escapeHtml(ui.errLoad)}</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="qr-retry-btn">↻ ${U.escapeHtml(ui.retry)}</button>
            <a href="${U.escapeHtml(tCfg.qcom(qs.page))}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">${U.escapeHtml(ui.openQcom)}</a>
          </div>
        </div>`;
      const rb = document.getElementById("qr-retry-btn");
      if (rb) rb.addEventListener("click", () => renderQuranReaderModal());
    } finally {
      if (myToken === quranRenderToken && stage) {
        stage.classList.remove("is-page-loading");
        stage.style.minHeight = "";
        stage.scrollTop = 0;
        requestAnimationFrame(() => fitQuranStageToViewport());
      }
    }
  }


  window.__NKS_MOD_QURAN = {
    render: renderQuranReaderModal,
    stepPage: stepQuranPage,
    fitStage: fitQuranStageToViewport,
    updateLabels: updateQuranReaderLabels,
    getUi: getQuranUi
  };
})();
