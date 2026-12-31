/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY SECONDARY MODALS MODULE (v12.70)
   - Currency Converter, Quran School, Photo/Video Gallery & Lightbox, Sitemap
   - Loaded strictly on-demand (0 KB initial mobile boot!)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, QURAN_SURAHS, QURAN_PLUS_I18N, COMMUNITY_TOOLS_NAV, HOLIDAYS_UI,
    ANNUAL_ARCHIVE_FOOTER_9, getSortedNews, buildNewsCardHtml, safeImg,
    getVerbatimKnightName, getWaIcsUi, waIconImgHtml, closeModal, openQuranAtPage,
    nksIcoImg, respImgAttrs, stripLeadingEmoji, getQuranUi, getDealsUi, getFuelUi
  } = B;
  let qsShowAllArchive = false;

  const FX_CONV_UI = {
    nb: { title: "Valutakalkulator (NOK)", sub: "Beregn umiddelbart med dagens veiledende kurser fra Norges Bank.", amount: "Beløp", from: "Fra", to: "Til", swap: "⇄ Bytt retning", result: "Resultat", copy: "📋 Kopier resultat", copied: "✅ Resultatet er kopiert!", rateLbl: "Gjeldende kurs:", srcLbl: "Kilde:" },
    en: { title: "Currency Converter (NOK)", sub: "Instant conversion using today's live indicative Norges Bank rates.", amount: "Amount", from: "From", to: "To", swap: "⇄ Swap", result: "Converted Result", copy: "📋 Copy Result", copied: "✅ Result copied!", rateLbl: "Current rate:", srcLbl: "Source:" },
    ar: { title: "محوّل العملات الفوري (NOK)", sub: "تحويل فوري ومباشر باستخدام أسعار الصرف الحيّة من البنك المركزي النرويجي (Norges Bank).", amount: "المبلغ", from: "من", to: "إلى", swap: "⇄ عكس التحويل", result: "النتيجة", copy: "📋 نسخ النتيجة", copied: "✅ تم نسخ النتيجة!", rateLbl: "سعر الصرف المعتمد:", srcLbl: "المصدر:" },
    ur: { title: "فوری کرنسی کنورٹر (NOK)", sub: "ناروے کے مرکزی بینک کے تازہ نرخوں کے ساتھ فوری تبدیلی۔", amount: "رقم", from: "سے", to: "میں", swap: "⇄ تبدیل کریں", result: "نتیجہ", copy: "📋 نتیجہ کاپی کریں", copied: "✅ کاپی ہو گیا!", rateLbl: "موجودہ نرخ:", srcLbl: "ماخذ:" },
    fa: { title: "مبدل فوری ارز (NOK)", sub: "تبدیل لحظه‌ای با نرخ‌های روز بانک مرکزی نروژ (Norges Bank).", amount: "مبلغ", from: "از", to: "به", swap: "⇄ جابه‌جایی", result: "نتیجه", copy: "📋 کپی نتیجه", copied: "✅ کپی شد!", rateLbl: "نرخ فعلی:", srcLbl: "منبع:" },
    ps: { title: "فوري اسعارو بدلوونکی (NOK)", sub: "د ناروې مرکزي بانک له تازه نرخونو سره سمدستي بدلون.", amount: "مقدار", from: "له", to: "ته", swap: "⇄ بدلول", result: "پایله", copy: "📋 پایله کاپي کړئ", copied: "✅ کاپي شو!", rateLbl: "اوسنی نرخ:", srcLbl: "سرچینه:" },
    so: { title: "Sariflaha Degdegga ah (NOK)", sub: "U beddel lacagta isla markiiba adigoo adeegsanaya qiimaha Norges Bank.", amount: "Qaddarka", from: "Ka", to: "Ku", swap: "⇄ Beddel", result: "Natiijada", copy: "📋 Koobiyee", copied: "✅ Waa la koobiyeeyay!", rateLbl: "Qiimaha hadda:", srcLbl: "Isha:" },
    tr: { title: "Anlık Döviz Çevirici (NOK)", sub: "Norges Bank güncel gösterge kurları ile anında hesaplayın.", amount: "Tutar", from: "Kaynak", to: "Hedef", swap: "⇄ Yön Değiştir", result: "Sonuç", copy: "📋 Sonucu Kopyala", copied: "✅ Sonuç kopyalandı!", rateLbl: "Güncel kur:", srcLbl: "Kaynak:" },
    ku: { title: "Veguherînerê Pereyan (NOK)", sub: "Bi nirxên rojane yên Norges Bank di cih de hesab bike.", amount: "Mîqdar", from: "Ji", to: "Bo", swap: "⇄ Biguherîne", result: "Encam", copy: "📋 Encamê Kopî bike", copied: "✅ Hat kopîkirin!", rateLbl: "Nirxa niha:", srcLbl: "Çavkanî:" }
  };

  let fxConvFrom = "NOK";
  let fxConvTo = "USD";
  let fxConvAmount = "1000";

  function renderCurrencyModal() {
    const body = document.getElementById("currency-modal-body");
    const titleEl = document.getElementById("currency-modal-title");
    if (!body) return;
    const F = FX_CONV_UI[B.getLang()] || FX_CONV_UI.nb;
    if (titleEl) titleEl.textContent = F.title;

    const usdRate = Number(B.getLiveFx().usd) > 1 ? Number(B.getLiveFx().usd) : 10.85;
    const eurRate = Number(B.getLiveFx().eur) > 1 ? Number(B.getLiveFx().eur) : 11.65;
    const toNok = { NOK: 1, USD: usdRate, EUR: eurRate };

    const computeVal = (amtNum, fr, to) => {
      const n = Number(amtNum);
      if (!Number.isFinite(n) || n < 0) return 0;
      const inNok = n * (toNok[fr] || 1);
      return inNok / (toNok[to] || 1);
    };

    const presets = [100, 500, 1000, 5000];
    body.innerHTML = `
      <p class="alert-box alert-info nks-p-025">${U.escapeHtml(F.sub)}</p>
      <div class="fx-conv-rates-row">
        <span class="fx-conv-rate-chip" dir="ltr">💵 1 USD = <strong>${usdRate.toFixed(2)} NOK</strong></span>
        <span class="fx-conv-rate-chip" dir="ltr">💶 1 EUR = <strong>${eurRate.toFixed(2)} NOK</strong></span>
      </div>
      <div class="fx-conv-grid">
        <div class="form-group nks-u-03">
          <label for="fx-conv-amt">${U.escapeHtml(F.amount)}</label>
          <input type="number" id="fx-conv-amt" class="form-control" dir="ltr" min="0" step="any" value="${U.escapeHtml(fxConvAmount)}" />
        </div>
        <div class="form-group nks-u-03">
          <label for="fx-conv-from">${U.escapeHtml(F.from)}</label>
          <select id="fx-conv-from" class="form-control" dir="ltr">
            <option value="NOK" ${fxConvFrom === "NOK" ? "selected" : ""}>NOK (kr)</option>
            <option value="USD" ${fxConvFrom === "USD" ? "selected" : ""}>USD ($)</option>
            <option value="EUR" ${fxConvFrom === "EUR" ? "selected" : ""}>EUR (€)</option>
          </select>
        </div>
        <div class="form-group nks-u-03">
          <label for="fx-conv-to">${U.escapeHtml(F.to)}</label>
          <select id="fx-conv-to" class="form-control" dir="ltr">
            <option value="USD" ${fxConvTo === "USD" ? "selected" : ""}>USD ($)</option>
            <option value="EUR" ${fxConvTo === "EUR" ? "selected" : ""}>EUR (€)</option>
            <option value="NOK" ${fxConvTo === "NOK" ? "selected" : ""}>NOK (kr)</option>
          </select>
        </div>
      </div>
      <div class="fx-conv-presets">
        ${presets.map(p => `<button type="button" class="btn btn-outline btn-sm fx-preset-btn" data-fx-preset="${p}" dir="ltr">${p.toLocaleString("en-US")}</button>`).join("")}
        <button type="button" class="btn btn-outline btn-sm" id="btn-fx-swap">${U.escapeHtml(F.swap)}</button>
      </div>
      <div class="fx-conv-result-box">
        <span class="fx-conv-result-lbl">${U.escapeHtml(F.result)}</span>
        <strong class="fx-conv-result-val" id="fx-conv-out" dir="ltr">—</strong>
        <div class="fx-conv-result-meta" id="fx-conv-meta" dir="ltr"></div>
      </div>
      <div class="nks-p-026">
        <span class="nks-p-027">${U.escapeHtml(F.srcLbl)} <strong>${U.escapeHtml(B.getLiveFx().source || "Norges Bank")}</strong>${B.getLiveFx().date ? ` (<span dir="ltr">${U.escapeHtml(B.getLiveFx().date)}</span>)` : ""}</span>
        <button type="button" class="btn btn-gold btn-sm" id="btn-fx-copy">${U.escapeHtml(F.copy)}</button>
      </div>
    `;

    const amtInp = document.getElementById("fx-conv-amt");
    const frSel = document.getElementById("fx-conv-from");
    const toSel = document.getElementById("fx-conv-to");
    const outEl = document.getElementById("fx-conv-out");
    const metaEl = document.getElementById("fx-conv-meta");

    const recalc = () => {
      fxConvAmount = amtInp ? amtInp.value : "1000";
      fxConvFrom = frSel ? frSel.value : "NOK";
      fxConvTo = toSel ? toSel.value : "USD";
      const val = computeVal(fxConvAmount, fxConvFrom, fxConvTo);
      const unitRate = computeVal(1, fxConvFrom, fxConvTo);
      if (outEl) outEl.textContent = `${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${fxConvTo}`;
      if (metaEl) metaEl.textContent = `1 ${fxConvFrom} = ${unitRate.toFixed(4)} ${fxConvTo}`;
    };
    recalc();

    if (amtInp) amtInp.addEventListener("input", recalc);
    if (frSel) frSel.addEventListener("change", recalc);
    if (toSel) toSel.addEventListener("change", recalc);
    body.querySelectorAll(".fx-preset-btn").forEach(b => b.addEventListener("click", () => {
      if (amtInp) amtInp.value = b.dataset.fxPreset || "1000";
      recalc();
    }));
    document.getElementById("btn-fx-swap")?.addEventListener("click", () => {
      const tmp = fxConvFrom;
      fxConvFrom = fxConvTo;
      fxConvTo = tmp;
      if (frSel) frSel.value = fxConvFrom;
      if (toSel) toSel.value = fxConvTo;
      recalc();
    });
    document.getElementById("btn-fx-copy")?.addEventListener("click", () => {
      const txt = `${fxConvAmount || "0"} ${fxConvFrom} = ${outEl ? outEl.textContent : ""} (${B.getLiveFx().source || "Norges Bank"})`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(() => {});
      }
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(F.copied, "success", 2400);
    });
  }

  const QS_EXTRA_9 = {
    nb: { regBtn: "📝 Påmelding / Kontakt Koranskolen", showAll: (n) => `Vis hele arkivet (${n})`, showLess: "Vis færre", waSylHead: "📖 Ukens pensum – Koranskolen (Harstad)" },
    en: { regBtn: "📝 Register Student / Contact Quran School", showAll: (n) => `Show Full Archive (${n})`, showLess: "Show Less", waSylHead: "📖 Weekly Syllabus – Harstad Quran School" },
    ar: { regBtn: "📝 تسجيل طالب / تواصل مع مدرسة القرآن", showAll: (n) => `عرض كل الأرشيف (${n})`, showLess: "عرض أقل", waSylHead: "📖 المنهج الأسبوعي – مدرسة القرآن الكريم (هارستاد)" },
    ur: { regBtn: "📝 طالب علم کا اندراج / قرآن اسکول سے رابطہ", showAll: (n) => `مکمل آرکائیو دیکھیں (${n})`, showLess: "کم دکھائیں", waSylHead: "📖 ہفتہ وار نصاب – ہارسٹاڈ قرآن اسکول" },
    fa: { regBtn: "📝 ثبت‌نام شاگرد / تماس با مدرسه قرآن", showAll: (n) => `نمایش کل بایگانی (${n})`, showLess: "نمایش کمتر", waSylHead: "📖 برنامه هفتگی – مدرسه قرآن هارستاد" },
    ps: { regBtn: "📝 د زده‌کوونکي نوم‌لیکنه / له قرآن مدرسې سره اړیکه", showAll: (n) => `ټول آرشیف وښایاست (${n})`, showLess: "لږ وښایاست", waSylHead: "📖 اونیز نصاب – د هارسټاد د قرآن مدرسه" },
    so: { regBtn: "📝 Diiwaangeli Arday / La xiriir Dugsiga Quraanka", showAll: (n) => `Muuji dhammaan (${n})`, showLess: "Muuji in yar", waSylHead: "📖 Manhajka Toddobaadlaha – Dugsiga Quraanka Harstad" },
    tr: { regBtn: "📝 Öğrenci Kaydı / Kuran Okulu İletişim", showAll: (n) => `Tüm Arşivi Göster (${n})`, showLess: "Daha Az Göster", waSylHead: "📖 Haftalık Müfredat – Harstad Kuran Okulu" },
    ku: { regBtn: "📝 Tomarkirina Xwendekaran / Têkilî bi Dibistana Quranê", showAll: (n) => `Hemû Arşîvê Nîşan Bide (${n})`, showLess: "Kêmtir Nîşan Bide", waSylHead: "📖 Bernameya Heftane – Dibistana Quranê Harstad" }
  };

  function renderQuranSchoolModal() {
    const body = document.getElementById("quran-school-body");
    if (!body) return;
    const qs = S.get().quranSchool || {};
    const vis = S.get().visibility || {};
    const qp = QURAN_PLUS_I18N[B.getLang()] || QURAN_PLUS_I18N.nb;
    const showKnight = vis.quranKnight !== false;
    const showArchive = vis.quranKnightArchive !== false;
    const showSchedule = vis.quranSchedule !== false;
    const showSyllabus = vis.quranSyllabus !== false;
    const kn = qs.knight || {};
    const syl = qs.weeklySyllabus || null;
    const qNews = getSortedNews().filter(n => n.category === "quran");

    const qx = QS_EXTRA_9[B.getLang()] || QS_EXTRA_9.nb;
    const knightHtml = showKnight ? `
      <div class="knight-banner">
        <img src="${safeImg(kn.photo, "images/activity-school.jpg")}" class="knight-photo" alt="${U.escapeHtml(getVerbatimKnightName(kn.name))}" width="92" height="92" loading="lazy" decoding="async" />
        <div class="knight-info">
          <span class="knight-badge">🏆 ${U.escapeHtml(U.tMain("knightTitle"))} — ${U.escapeHtml(U.pickLang(kn.month, B.getLang()))}</span>
          <h4 dir="auto">🌟 ${U.escapeHtml(getVerbatimKnightName(kn.name))}</h4>
          <p class="nks-p-047">${U.escapeHtml(U.pickLang(kn.message, B.getLang()))}</p>
          <small class="nks-u-12">${U.escapeHtml(U.tMain("knightSubtitle"))}</small>
        </div>
      </div>` : "";

    const scheduleHtml = showSchedule ? `
      <div class="alert-box alert-info nks-p-048">
        <span>🕒 <strong>${U.escapeHtml(U.pickLang(qs.schedule, B.getLang()))}</strong></span>
        <button type="button" class="btn btn-primary btn-sm" id="btn-qs-register-contact">${U.escapeHtml(qx.regBtn)}</button>
      </div>` : `<div class="nks-u-08"><button type="button" class="btn btn-primary btn-sm" id="btn-qs-register-contact">${U.escapeHtml(qx.regBtn)}</button></div>`;

    const sylSurah = (syl && syl.surahNum) ? QURAN_SURAHS.find(s => s[0] === Number(syl.surahNum)) : null;
    const sylPage = (syl && Number(syl.page) >= 1 && Number(syl.page) <= 604) ? Number(syl.page) : (sylSurah ? sylSurah[3] : 582);
    const sylTitleTxt = syl && syl.title ? U.pickLang(syl.title, B.getLang()) : (sylSurah ? `${sylSurah[1]} — ${sylSurah[2]}` : "");
    const sylNoteTxt = syl && syl.note ? U.pickLang(syl.note, B.getLang()) : "";
    const sylWaText = [
      qx.waSylHead,
      sylTitleTxt ? `✨ ${sylTitleTxt} (p. ${sylPage})` : "",
      sylNoteTxt || "",
      `🏛️ ${U.tMain("brandName")} – Harstad`,
      `🌐 https://norkultursenter.no/`
    ].filter(Boolean).join("\n");
    const syllabusHtml = (showSyllabus && syl && syl.enabled !== false && (sylTitleTxt || sylSurah)) ? `
      <div class="qs-syllabus-card">
        <div>
          <strong class="nks-p-049">${U.escapeHtml(qp.syHead)}</strong>
          <div class="nks-p-050">${U.escapeHtml(sylTitleTxt)}</div>
          ${sylNoteTxt ? `<p class="nks-p-051">${U.escapeHtml(sylNoteTxt)}</p>` : ""}
        </div>
        <div class="nks-u-26">
          <button type="button" class="btn btn-gold btn-sm" id="btn-qs-open-syllabus" data-syl-page="${sylPage}">${U.escapeHtml(qp.syOpenBtn)}</button>
          <button type="button" class="btn-wa-share" data-wa-text="${U.escapeHtml(sylWaText)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
        </div>
      </div>` : "";

    const allArchive = Array.isArray(qs.knightArchive) ? qs.knightArchive : [];
    const visArchive = qsShowAllArchive ? allArchive : allArchive.slice(0, 6);
    const archiveHtml = (showArchive && allArchive.length) ? `
      <h4 class="nks-p-052">🏅 ${U.escapeHtml(U.tMain("knightArchive"))}</h4>
      <div class="board-grid">
        ${visArchive.map(a => `
          <div class="board-card">
            <span class="board-role-badge">${U.escapeHtml(U.pickLang(a.month, B.getLang()))}</span>
            <h4 dir="auto">⭐ ${U.escapeHtml(getVerbatimKnightName(a.name))}</h4>
            <p class="board-bio">${U.escapeHtml(U.pickLang(a.message, B.getLang()))}</p>
          </div>
        `).join("")}
      </div>
      ${allArchive.length > 6 ? `<div class="nks-p-053"><button type="button" class="btn btn-outline btn-sm" id="btn-qs-toggle-archive">${U.escapeHtml(qsShowAllArchive ? qx.showLess : qx.showAll(allArchive.length))}</button></div>` : ""}` : "";

    body.innerHTML = `
      ${knightHtml}
      ${scheduleHtml}
      ${syllabusHtml}
      <p class="nks-p-054">${U.escapeHtml(U.pickLang(qs.description, B.getLang()))}</p>

      ${archiveHtml}

      ${qNews.length ? `<h4 class="nks-p-055">📖 ${U.escapeHtml(U.tMain("catQuran"))}</h4><div class="news-grid">${qNews.map(buildNewsCardHtml).join("")}</div>` : ""}
    `;

    const openSylBtn = document.getElementById("btn-qs-open-syllabus");
    if (openSylBtn) {
      openSylBtn.addEventListener("click", () => {
        const pg = parseInt(openSylBtn.dataset.sylPage, 10) || 582;
        closeModal(document.getElementById("modal-quran-school"));
        openQuranAtPage(pg, true);
      });
    }
    document.getElementById("btn-qs-toggle-archive")?.addEventListener("click", () => {
      qsShowAllArchive = !qsShowAllArchive;
      renderQuranSchoolModal();
    });
    document.getElementById("btn-qs-register-contact")?.addEventListener("click", () => {
      B.openQuranSchoolContact();
    });
  }

  const GALLERY_UI = {
    nb: {
      emptyPhotos: "Ingen bilder i denne kategorien ennå.",
      emptyVideos: "Ingen videoer i denne kategorien ennå.",
      showAllBtn: "Vis alle kategorier",
      viewPhoto: "Åpne stort bilde",
      lightboxTitle: "Bildevisning",
      prevPhoto: "Forrige bilde",
      nextPhoto: "Neste bilde",
      closeLightbox: "Lukk bildevisning",
      noVideoUrl: "Videolenken er ikke tilgjengelig"
    },
    en: {
      emptyPhotos: "No photos in this category yet.",
      emptyVideos: "No videos in this category yet.",
      showAllBtn: "Show all categories",
      viewPhoto: "Open full photo",
      lightboxTitle: "Photo Preview",
      prevPhoto: "Previous photo",
      nextPhoto: "Next photo",
      closeLightbox: "Close photo preview",
      noVideoUrl: "Video link unavailable"
    },
    ar: {
      emptyPhotos: "لا توجد صور في هذا التصنيف حالياً.",
      emptyVideos: "لا توجد فيديوهات في هذا التصنيف حالياً.",
      showAllBtn: "عرض جميع التصنيفات",
      viewPhoto: "عرض الصورة بالحجم الكامل",
      lightboxTitle: "معاينة الصورة",
      prevPhoto: "الصورة السابقة",
      nextPhoto: "الصورة التالية",
      closeLightbox: "إغلاق معاينة الصورة",
      noVideoUrl: "رابط الفيديو غير متاح حالياً"
    },
    so: {
      emptyPhotos: "Weli ma jiraan sawirro qaybtan ku jira.",
      emptyVideos: "Weli ma jiraan muuqaallo qaybtan ku jira.",
      showAllBtn: "Muuji dhammaan qaybaha",
      viewPhoto: "Fur sawirka weyn",
      lightboxTitle: "Muuqaalka Sawirka",
      prevPhoto: "Sawirkii hore",
      nextPhoto: "Sawirka xiga",
      closeLightbox: "Xir muuqaalka sawirka",
      noVideoUrl: "Xiriirka muuqaalka lama heli karo"
    },
    tr: {
      emptyPhotos: "Bu kategoride henüz fotoğraf bulunmuyor.",
      emptyVideos: "Bu kategoride henüz video bulunmuyor.",
      showAllBtn: "Tüm kategorileri göster",
      viewPhoto: "Fotoğrafı büyük aç",
      lightboxTitle: "Fotoğraf Önizleme",
      prevPhoto: "Önceki fotoğraf",
      nextPhoto: "Sonraki fotoğraf",
      closeLightbox: "Önizlemeyi kapat",
      noVideoUrl: "Video bağlantısı kullanılamıyor"
    },
    ku: {
      emptyPhotos: "Hêj tu wêne di vê kategoriyê de nîn in.",
      emptyVideos: "Hêj tu vîdyo di vê kategoriyê de nîn in.",
      showAllBtn: "Hemû kategoriyan nîşan bide",
      viewPhoto: "Wêneyê mezin veke",
      lightboxTitle: "Pêşdîtina Wêneyê",
      prevPhoto: "Wêneyê berê",
      nextPhoto: "Wêneyê din",
      closeLightbox: "Pêşdîtina wêneyê bigire",
      noVideoUrl: "Girêdana vîdyoyê ne berdest e"
    },
    ur: {
      emptyPhotos: "اس زمرے میں ابھی کوئی تصویر موجود نہیں ہے۔",
      emptyVideos: "اس زمرے میں ابھی کوئی ویڈیو موجود نہیں ہے۔",
      showAllBtn: "تمام زمرے دکھائیں",
      viewPhoto: "تصویر بڑے سائز میں دیکھیں",
      lightboxTitle: "تصویر کا پیش نظارہ",
      prevPhoto: "پچھلی تصویر",
      nextPhoto: "اگلی تصویر",
      closeLightbox: "پیش نظارہ بند کریں",
      noVideoUrl: "ویڈیو لنک دستیاب نہیں ہے"
    },
    fa: {
      emptyPhotos: "هنوز عکسی در این دسته‌بندی وجود ندارد.",
      emptyVideos: "هنوز ویدیویی در این دسته‌بندی وجود ندارد.",
      showAllBtn: "نمایش همه دسته‌بندی‌ها",
      viewPhoto: "نمایش تصویر در اندازه بزرگ",
      lightboxTitle: "پیش‌نمایش تصویر",
      prevPhoto: "تصویر قبلی",
      nextPhoto: "تصویر بعدی",
      closeLightbox: "بستن پیش‌نمایش تصویر",
      noVideoUrl: "پیوند ویدیو در دسترس نیست"
    },
    ps: {
      emptyPhotos: "په دې کټګورۍ کې لا تر اوسه کوم انځور نشته.",
      emptyVideos: "په دې کټګورۍ کې لا تر اوسه کومه ویډیو نشته.",
      showAllBtn: "ټولې کټګورۍ وښایاست",
      viewPhoto: "انځور په لویه کچه وګورئ",
      lightboxTitle: "د انځور مخکتنه",
      prevPhoto: "مخکینی انځور",
      nextPhoto: "بل انځور",
      closeLightbox: "مخکتنه وتړئ",
      noVideoUrl: "د ویډیو لینک شتون نلري"
    }
  };

  let _activeGalleryPhotos = [];
  let _galleryLightboxIdx = -1;

  function renderGalleryLightbox() {
    const lb = document.getElementById("modal-gallery-lightbox");
    if (!lb || !lb.classList.contains("open")) return;
    if (!_activeGalleryPhotos.length) {
      closeGalleryLightbox();
      return;
    }
    const gUi = GALLERY_UI[B.getLang()] || GALLERY_UI.nb;
    if (_galleryLightboxIdx < 0) _galleryLightboxIdx = _activeGalleryPhotos.length - 1;
    if (_galleryLightboxIdx >= _activeGalleryPhotos.length) _galleryLightboxIdx = 0;

    const item = _activeGalleryPhotos[_galleryLightboxIdx];
    const headTxt = document.getElementById("gallery-lightbox-heading-text");
    const imgEl = document.getElementById("gallery-lightbox-img");
    const wmEl = document.getElementById("gallery-lightbox-wm");
    const capEl = document.getElementById("gallery-lightbox-caption");
    const cntEl = document.getElementById("gallery-lightbox-counter");
    const prevBtn = document.getElementById("gallery-lightbox-prev");
    const nextBtn = document.getElementById("gallery-lightbox-next");
    const closeBtn = document.getElementById("gallery-lightbox-close");

    const cap = U.pickLang(item.caption, B.getLang()) || "Nor Kultursenter";
    const safeSrc = U.safeMediaUrl ? U.safeMediaUrl(item.src, "images/logo-main.png?v=12.70") : item.src;

    if (headTxt) headTxt.textContent = gUi.lightboxTitle;
    if (imgEl) {
      imgEl.dataset.fbApplied = "";
      imgEl.classList.remove("is-fallback-img");
      imgEl.src = safeSrc;
      imgEl.alt = cap;
    }
    if (wmEl) wmEl.innerHTML = U.watermarkImgHtml(item.src, item.cleanWatermark);
    if (capEl) capEl.textContent = cap;
    if (cntEl) cntEl.textContent = `${_galleryLightboxIdx + 1} / ${_activeGalleryPhotos.length}`;
    const multi = _activeGalleryPhotos.length > 1;
    if (prevBtn) {
      prevBtn.style.display = multi ? "" : "none";
      prevBtn.setAttribute("aria-label", gUi.prevPhoto);
    }
    if (nextBtn) {
      nextBtn.style.display = multi ? "" : "none";
      nextBtn.setAttribute("aria-label", gUi.nextPhoto);
    }
    if (closeBtn) closeBtn.setAttribute("aria-label", gUi.closeLightbox);
  }

  function openGalleryLightbox(idx) {
    const lb = document.getElementById("modal-gallery-lightbox");
    if (!lb || !_activeGalleryPhotos.length) return;
    const n = parseInt(idx, 10);
    _galleryLightboxIdx = Number.isFinite(n) ? n : 0;
    if (lb.dataset.swipeBound !== "1") {
      lb.dataset.swipeBound = "1";
      let lbSx = 0, lbSy = 0;
      lb.addEventListener("touchstart", (ev) => {
        if (ev.touches && ev.touches.length === 1) { lbSx = ev.touches[0].clientX; lbSy = ev.touches[0].clientY; }
      }, { passive: true });
      lb.addEventListener("touchend", (ev) => {
        if (!ev.changedTouches || !ev.changedTouches.length || _activeGalleryPhotos.length <= 1) return;
        const dx = ev.changedTouches[0].clientX - lbSx;
        const dy = ev.changedTouches[0].clientY - lbSy;
        if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          const isRtl = document.documentElement.dir === "rtl";
          const step = (dx < 0) ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
          _galleryLightboxIdx += step;
          renderGalleryLightbox();
        }
      }, { passive: true });
    }
    lb.classList.add("open");
    renderGalleryLightbox();
    setTimeout(() => {
      const closeBtn = document.getElementById("gallery-lightbox-close");
      if (closeBtn && typeof closeBtn.focus === "function") {
        try { closeBtn.focus({ preventScroll: true }); } catch {}
      }
    }, 30);
  }

  function closeGalleryLightbox() {
    const lb = document.getElementById("modal-gallery-lightbox");
    if (lb) lb.classList.remove("open");
    _galleryLightboxIdx = -1;
  }

  function renderGalleryModal() {
    const filtersEl = document.getElementById("gallery-cat-filters");
    const gridEl = document.getElementById("gallery-content-grid");
    if (!filtersEl || !gridEl) return;

    const gUi = GALLERY_UI[B.getLang()] || GALLERY_UI.nb;
    const normCat = (U && typeof U.normalizeGalleryCategory === "function")
      ? U.normalizeGalleryCategory
      : (c => String(c || "general").toLowerCase());

    document.querySelectorAll("#gallery-mode-tabs .admin-tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.galMode === B.getGalleryMode());
    });

    const gal = S.get().gallery || { photos: [], videos: [] };
    const allowAutoNewsPhotos = !S.get().visibility || S.get().visibility.autoGalleryNews !== false;
    const newsById = new Map((S.get().news || []).filter(Boolean).map(n => [n.id, n]));
    const visiblePhotos = (gal.photos || []).filter(p => {
      if (!p || !p.src || p.visible === false) return false;
      if (p.sourceNewsId) {
        if (!allowAutoNewsPhotos) return false;
        const linked = newsById.get(p.sourceNewsId);
        if (!linked || linked.visible === false || linked.status === "draft") return false;
      }
      return true;
    });
    const visibleVideos = (gal.videos || []).filter(v => v && v.visible !== false);

    const activePool = B.getGalleryMode() === "photos" ? visiblePhotos : visibleVideos;
    const cats = [
      ["all", U.tMain("galAll")], ["eid", U.tMain("galEid")], ["ramadan", U.tMain("galRamadan")],
      ["quran", U.tMain("galQuran")], ["women", U.tMain("galWomen")],
      ["general", U.tMain("galGeneral")], ["social", U.tMain("galSocial")]
    ];
    filtersEl.innerHTML = cats.map(([k, lbl]) => {
      const cnt = k === "all" ? activePool.length : activePool.filter(item => normCat(item.category) === k).length;
      return `<button type="button" class="filter-pill ${B.getGalleryCat() === k ? "active" : ""}" data-gal-cat="${k}">${U.escapeHtml(lbl)} <span class="gal-cat-count" dir="ltr">(${cnt})</span></button>`;
    }).join("");

    if (B.getGalleryMode() === "photos") {
      const items = visiblePhotos.filter(p => B.getGalleryCat() === "all" || normCat(p.category) === B.getGalleryCat());
      _activeGalleryPhotos = items;
      if (!items.length) {
        gridEl.innerHTML = `
          <div class="gallery-empty-state">
            ${nksIcoImg("gallery", "gallery-empty-ico")}
            <p>${U.escapeHtml(gUi.emptyPhotos)}</p>
            ${B.getGalleryCat() !== "all" ? `<button type="button" class="btn btn-outline btn-sm" data-gal-cat="all">${U.escapeHtml(gUi.showAllBtn)}</button>` : ""}
          </div>`;
        return;
      }
      gridEl.innerHTML = items.map((p, idx) => {
        const cap = U.pickLang(p.caption, B.getLang()) || "Nor Kultursenter";
        const safeSrc = U.safeMediaUrl ? U.safeMediaUrl(p.src, "images/logo-main.png?v=12.70") : p.src;
        return `
        <div class="gallery-card">
          <button type="button" class="gallery-media-btn" data-gal-lightbox-idx="${idx}" aria-label="${U.escapeHtml(gUi.viewPhoto + ": " + cap)}">
            <div class="gallery-media-wrap">
              <img ${respImgAttrs(safeSrc, "images/logo-main.png?v=12.70", "(max-width: 640px) 90vw, 360px", { width: 400, height: 260 })} alt="${U.escapeHtml(cap)}" />
              ${U.watermarkImgHtml(p.src, p.cleanWatermark)}
            </div>
          </button>
          <div class="gallery-caption">${U.escapeHtml(cap)}</div>
        </div>`;
      }).join("");
    } else {
      const vids = visibleVideos.filter(v => B.getGalleryCat() === "all" || normCat(v.category) === B.getGalleryCat());
      if (!vids.length) {
        gridEl.innerHTML = `
          <div class="gallery-empty-state">
            ${nksIcoImg("gallery", "gallery-empty-ico")}
            <p>${U.escapeHtml(gUi.emptyVideos)}</p>
            ${B.getGalleryCat() !== "all" ? `<button type="button" class="btn btn-outline btn-sm" data-gal-cat="all">${U.escapeHtml(gUi.showAllBtn)}</button>` : ""}
          </div>`;
        return;
      }
      gridEl.innerHTML = vids.map(v => {
        const cleanVid = (U && typeof U.sanitizeVideoEmbedUrl === "function") ? U.sanitizeVideoEmbedUrl(v.url) : "";
        const isMp4 = /\.mp4(\?|$)/i.test(cleanVid);
        const media = !cleanVid
          ? `<div class="gallery-empty-video">${nksIcoImg("gallery", "gallery-empty-ico")}<span>${U.escapeHtml(gUi.noVideoUrl)}</span></div>`
          : (isMp4
              ? `<video src="${U.escapeHtml(cleanVid)}" controls preload="none"></video>`
              : `<iframe src="${U.escapeHtml(cleanVid)}" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation"></iframe>`);
        return `
          <div class="gallery-card">
            <div class="gallery-media-wrap">${media}</div>
            <div class="gallery-caption">${U.escapeHtml(U.pickLang(v.title, B.getLang()))}</div>
          </div>`;
      }).join("");
    }
  }

  function renderSitemapModal() {
    const body = document.getElementById("sitemap-modal-body");
    if (!body) return;
    const visSm = (S.get().visibility) || {};
    const svSm = visSm.services || {};
    const links = [
      ["modal-quran-reader", "__quranBook__", "images/icon-quran-book.png?v=12.70", svSm.quranReader !== false],
      ["modal-quran-school", "ddQuranSchool", "images/icon-quran-book.png?v=12.70", svSm.quranSchool !== false],
      ["modal-mosque", "ddMosque", "images/icon-mosque.png?v=12.70", svSm.mosque !== false],
      ["modal-gallery", "ddGallery", "images/icon-gallery.png?v=12.70", svSm.gallery !== false],
      ["modal-board", "ddBoard", "images/icon-member.png?v=12.70", svSm.board !== false],
      ["modal-about", "ddAbout", "images/icon-about.png?v=12.70", svSm.about !== false],
      ["__open_archive__", "__annualArchive__", "images/icon-bylaws.png?v=12.70", visSm.annualArchive !== false],
      ["modal-bylaws", "ddBylaws", "images/icon-bylaws.png?v=12.70", svSm.bylaws !== false],
      ["modal-membership", "navMember", "images/icon-member.png?v=12.70", svSm.membership !== false],
      ["modal-donate", "btnDonate", "images/icon-vipps.png?v=12.70", svSm.donate !== false],
      ["modal-news-archive", "navNews", "images/icon-about.png?v=12.70", visSm.news !== false],
      ["modal-monthly-plan", "monthlyPlanBtn", "images/icon-calendar.png?v=12.70", visSm.prayerMonthlyBtn !== false],
      ["modal-holidays", "__holidays__", "images/icon-calendar.png?v=12.70", visSm.prayerHolidayBar !== false],
      ["modal-encyclopedia", "__encyclopedia__", "images/icon-encyclopedia.png?v=12.70", svSm.encyclopedia !== false],
      ["modal-deals", "__deals__", "images/icon-deals.png?v=12.70", svSm.deals !== false],
      ["modal-fuel", "__fuel__", "images/icon-fuel.png?v=12.70", visSm.fuelPrices !== false],
      ["modal-harstad-guide", "__harstadGuide__", "images/icon-harstad-guide.png?v=12.70", svSm.harstadGuide !== false],
      ["modal-janazah", "__janazah__", "images/icon-janazah.png?v=12.70", svSm.janazah !== false],
      ["modal-zakat", "__zakat__", "images/icon-zakat.png?v=12.70", svSm.zakat !== false],
      ["modal-privacy", "footerPrivacy", "images/icon-bylaws.png?v=12.70", svSm.privacy !== false],
      ["modal-contact", "navContact", "images/icon-contact.png?v=12.70", svSm.contact !== false]
    ].filter(x => x[3]);

    const getSitemapLabel = (key) => {
      if (key === "__quranBook__") return stripLeadingEmoji(getQuranUi().iconLabel);
      if (key === "__holidays__") return stripLeadingEmoji((HOLIDAYS_UI[B.getLang()] || HOLIDAYS_UI.nb).modalTitle);
      if (key === "__encyclopedia__") return stripLeadingEmoji((window.NKS_ENCYCLOPEDIA_UI && (window.NKS_ENCYCLOPEDIA_UI[B.getLang()] || window.NKS_ENCYCLOPEDIA_UI.nb).modalTitle) || "Islamsk leksikon");
      if (key === "__deals__") return stripLeadingEmoji(getDealsUi().modalTitle);
      if (key === "__fuel__") return stripLeadingEmoji(getFuelUi().modalTitle);
      if (key === "__harstadGuide__") return (COMMUNITY_TOOLS_NAV[B.getLang()] || COMMUNITY_TOOLS_NAV.nb).guide;
      if (key === "__janazah__") return (COMMUNITY_TOOLS_NAV[B.getLang()] || COMMUNITY_TOOLS_NAV.nb).janazah;
      if (key === "__zakat__") return (COMMUNITY_TOOLS_NAV[B.getLang()] || COMMUNITY_TOOLS_NAV.nb).zakat;
      if (key === "__annualArchive__") return ANNUAL_ARCHIVE_FOOTER_9[B.getLang()] || ANNUAL_ARCHIVE_FOOTER_9.nb;
      return U.tMain(key);
    };

    body.innerHTML = `
      <div class="board-grid">
        ${links.map(([mid, key, ico]) => `
          <button type="button" class="btn btn-outline nks-p-057" ${mid === "__open_archive__" ? 'data-open-about-archive="1"' : `data-modal="${mid}"`}>
            <img src="${safeImg(ico, "images/icon-about.png?v=12.70")}" class="sm-ico" width="20" height="20" alt="" />
            <span>${U.escapeHtml(getSitemapLabel(key))}</span>
          </button>
        `).join("")}
      </div>`;
  }

  window.__NKS_MOD_EXTRAS = {
    renderCurrency: renderCurrencyModal,
    renderQuranSchool: renderQuranSchoolModal,
    renderGallery: renderGalleryModal,
    renderGalleryLightbox,
    openGalleryLightbox,
    closeGalleryLightbox,
    stepGalleryLightbox: (delta) => {
      _galleryLightboxIdx += Number(delta || 0);
      renderGalleryLightbox();
    },
    openPhotoLightbox: (items, idx) => {
      if (!Array.isArray(items) || !items.length) return;
      _activeGalleryPhotos = items;
      openGalleryLightbox(idx || 0);
    },
    renderSitemap: renderSitemapModal
  };
})();
