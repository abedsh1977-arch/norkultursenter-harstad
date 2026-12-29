/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MOSQUE TV & JUMUAH KIOSK MODE (v12.20)
   - Loaded strictly on-demand (0 KB initial boot, 100% offline-capable)
   - Fullscreen API with graceful Safari/iOS full-viewport fallback + Wake Lock
   - Giant digital clock, Gregorian & Hijri dates, all 5 Harstad prayers + Iqamah
   - Live countdown to next prayer, Jumuah reminder & compact metal astrolabe strip
   - Full 9-language parity (nb, en, ar, so, tr, ku, ur, fa, ps) & WCAG 2.2
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const { U } = B;
  const VER = "12.20";

  const TV_I18N = {
    nb: {
      title: "Moskéskjerm & Fredagsmodus — Harstad",
      nextLbl: "Neste bønn",
      iqamahLbl: "Iqamah",
      jumuahLbl: "Fredagsbønn (Jumuah)",
      fullscreenOn: "Fullskjerm",
      fullscreenOff: "Avslutt fullskjerm",
      closeBtn: "Lukk",
      orgLine: "Nor Kultursenter Harstad · Strandgata 19 · Org.nr. 995 361 485",
      silenceNote: "Vennligst sett mobilen på lydløs i bønnesalen"
    },
    en: {
      title: "Mosque TV & Jumuah Kiosk — Harstad",
      nextLbl: "Next Prayer",
      iqamahLbl: "Iqamah",
      jumuahLbl: "Jumuah Prayer",
      fullscreenOn: "Fullscreen",
      fullscreenOff: "Exit Fullscreen",
      closeBtn: "Close",
      orgLine: "Nor Kultursenter Harstad · Strandgata 19 · Org.nr. 995 361 485",
      silenceNote: "Please keep mobile phones silent inside the prayer hall"
    },
    ar: {
      title: "شاشة المسجد وصلاة الجمعة — هارستاد",
      nextLbl: "الصلاة القادمة",
      iqamahLbl: "الإقامة",
      jumuahLbl: "صلاة الجمعة",
      fullscreenOn: "ملء الشاشة",
      fullscreenOff: "إنهاء ملء الشاشة",
      closeBtn: "إغلاق",
      orgLine: "مركز نور الثقافي هارستاد · \u2066Strandgata 19\u2069 · الرقم التنظيمي: \u2066995 361 485\u2069",
      silenceNote: "يُرجى وضع الهاتف على الوضع الصامت داخل المصلى"
    },
    so: {
      title: "Shaashadda Masaajidka & Jimcaha — Harstad",
      nextLbl: "Salaadda Xigta",
      iqamahLbl: "Iqaamah",
      jumuahLbl: "Salaadda Jimcaha",
      fullscreenOn: "Shaashad Buuxda",
      fullscreenOff: "Ka bax Shaashadda",
      closeBtn: "Xir",
      orgLine: "Nor Kultursenter Harstad · Strandgata 19 · Org.nr. 995 361 485",
      silenceNote: "Fadlan taleefankaaga ka dhig aamusnaan gudaha masaajidka"
    },
    tr: {
      title: "Cami Ekranı & Cuma Modu — Harstad",
      nextLbl: "Sonraki Namaz",
      iqamahLbl: "İkamet",
      jumuahLbl: "Cuma Namazı",
      fullscreenOn: "Tam Ekran",
      fullscreenOff: "Tam Ekrandan Çık",
      closeBtn: "Kapat",
      orgLine: "Nor Kultursenter Harstad · Strandgata 19 · Org.nr. 995 361 485",
      silenceNote: "Lütfen mescid içinde cep telefonlarınızı sessize alınız"
    },
    ku: {
      title: "Ekrana Mizgeftê & Modê Înê — Harstad",
      nextLbl: "Nimêja Bê",
      iqamahLbl: "Îqamet",
      jumuahLbl: "Nimêja Înê",
      fullscreenOn: "Ekrana Tam",
      fullscreenOff: "Derkeve",
      closeBtn: "Bigire",
      orgLine: "Nor Kultursenter Harstad · Strandgata 19 · Org.nr. 995 361 485",
      silenceNote: "Ji kerema xwe telefona xwe li mizgeftê bêdeng bikin"
    },
    ur: {
      title: "مسجد اسکرین اور جمعہ موڈ — ہارسٹاڈ",
      nextLbl: "اگلی نماز",
      iqamahLbl: "اقامت",
      jumuahLbl: "نمازِ جمعہ",
      fullscreenOn: "فل اسکرین",
      fullscreenOff: "فل اسکرین بند کریں",
      closeBtn: "بند کریں",
      orgLine: "نور کلچرل سینٹر ہارسٹاڈ · \u2066Strandgata 19\u2069 · تنظیمی نمبر: \u2066995 361 485\u2069",
      silenceNote: "براہِ کرم مسجد میں موبائل فون خاموش رکھیں"
    },
    fa: {
      title: "نمایشگر مسجد و حالت جمعه — هارستاد",
      nextLbl: "نماز بعدی",
      iqamahLbl: "اقامه",
      jumuahLbl: "نماز جمعه",
      fullscreenOn: "تمام‌صفحه",
      fullscreenOff: "خروج از تمام‌صفحه",
      closeBtn: "بستن",
      orgLine: "مرکز فرهنگی نور هارستاد · \u2066Strandgata 19\u2069 · شماره ثبت: \u2066995 361 485\u2069",
      silenceNote: "لطفاً تلفن همراه خود را در نمازخانه بی‌صدا قرار دهید"
    },
    ps: {
      title: "د جومات سکرین او د جمعې حالت — هارسټاډ",
      nextLbl: "راتلونکی لمونځ",
      iqamahLbl: "اقامت",
      jumuahLbl: "د جمعې لمونځ",
      fullscreenOn: "بشپړ سکرین",
      fullscreenOff: "بهر وتل",
      closeBtn: "تړل",
      orgLine: "د هارسټاډ نور کلتوري مرکز · \u2066Strandgata 19\u2069 · د ثبت شمېره: \u2066995 361 485\u2069",
      silenceNote: "مهرباني وکړئ په جومات کې خپل موبایل غلی کړئ"
    }
  };

  let _tvTimer = null;
  let _wakeLock = null;
  let _lastTvDomKey = "";

  function getTvUi(lang) {
    return TV_I18N[lang] || TV_I18N.nb;
  }

  function addMinutesHHMM(hhmm, delta) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || "").trim());
    if (!m) return hhmm || "--:--";
    const total = (parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + (Number(delta) || 0) + 1440) % 1440;
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  }

  function isFullscreenActive() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  async function requestWakeLockSafe() {
    try {
      if (navigator.wakeLock && typeof navigator.wakeLock.request === "function" && !_wakeLock) {
        _wakeLock = await navigator.wakeLock.request("screen");
        _wakeLock.addEventListener("release", () => { _wakeLock = null; });
      }
    } catch {}
  }

  function releaseWakeLockSafe() {
    try {
      if (_wakeLock) { _wakeLock.release(); _wakeLock = null; }
    } catch { _wakeLock = null; }
  }

  function toggleFullscreen(el) {
    const btnLbl = document.getElementById("mtv-fs-lbl");
    const ui = getTvUi(B.getLang());
    try {
      if (isFullscreenActive()) {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        if (btnLbl) btnLbl.textContent = ui.fullscreenOn;
      } else if (el) {
        if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
        else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        if (btnLbl) btnLbl.textContent = ui.fullscreenOff;
      }
    } catch {}
  }

  function stopMosqueTv() {
    if (_tvTimer) {
      clearInterval(_tvTimer);
      _tvTimer = null;
    }
    _lastTvDomKey = "";
    releaseWakeLockSafe();
    try {
      if (isFullscreenActive()) {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
    } catch {}
  }

  function renderMosqueTvTick(forceFull) {
    const modal = document.getElementById("modal-mosque-tv");
    const body = document.getElementById("mosque-tv-body");
    if (!modal || !body || !modal.classList.contains("open")) {
      stopMosqueTv();
      return;
    }
    const snap = typeof B.getMosqueTvSnapshot === "function" ? B.getMosqueTvSnapshot() : null;
    if (!snap) return;

    const lang = B.getLang();
    const ui = getTvUi(lang);
    const titleEl = document.getElementById("mosque-tv-modal-title");
    if (titleEl) titleEl.textContent = ui.title;

    const domKey = `${lang}::${snap.todayIso}::${snap.nextKey}::${snap.jumuahTime}::${snap.showIqamah}::${snap.celestial.seasonKey}::${snap.tvNotice || ""}`;
    const clkEl = document.getElementById("mtv-clock-val");
    const cdEl = document.getElementById("mtv-cd-val");

    if (!forceFull && _lastTvDomKey === domKey && clkEl && cdEl) {
      clkEl.textContent = snap.clockStr;
      cdEl.textContent = snap.nextCountdown;
      return;
    }
    _lastTvDomKey = domKey;

    const cardsHtml = snap.prayers.map((pr) => {
      const isNext = pr.key === snap.nextKey;
      const iqStr = snap.showIqamah ? addMinutesHHMM(pr.time, pr.iq) : "";
      return `
        <div class="mtv-prayer-tile${isNext ? " is-next" : ""}">
          <div class="mtv-p-name">${U.escapeHtml(U.tMain(pr.key))}</div>
          <div class="mtv-p-time" dir="ltr">${U.escapeHtml(pr.time)}</div>
          ${iqStr ? `<div class="mtv-p-iq">${U.escapeHtml(ui.iqamahLbl)}: <bdi dir="ltr" class="nks-ltr-iso">${U.escapeHtml(iqStr)}</bdi></div>` : ""}
        </div>`;
    }).join("");

    const fsLabel = isFullscreenActive() ? ui.fullscreenOff : ui.fullscreenOn;

    body.innerHTML = `
      <div class="mtv-stage" id="mtv-kiosk-stage">
        <div class="mtv-top-bar">
          <div class="mtv-brand-block">
            <img src="images/logo-round.webp?v=${VER}" class="mtv-brand-logo" alt="" width="56" height="56" loading="lazy" decoding="async" />
            <div>
              <div class="mtv-dates-greg">${U.escapeHtml(snap.gregStr)}</div>
              <div class="mtv-dates-hijri" dir="auto">🌙 ${U.escapeHtml(snap.hijriStr)}</div>
            </div>
          </div>
          <div class="mtv-clock-block">
            <div class="mtv-clock-val" id="mtv-clock-val" dir="ltr">${U.escapeHtml(snap.clockStr)}</div>
            <div class="mtv-clock-meta" dir="ltr">Harstad · 68.8° N · ${snap.celestial.altDeg >= 0 ? "+" : ""}${snap.celestial.altDeg.toFixed(1)}°</div>
          </div>
          <div class="mtv-top-actions">
            <button type="button" class="btn btn-gold btn-sm" id="btn-mtv-fullscreen">🖥️ <span id="mtv-fs-lbl">${U.escapeHtml(fsLabel)}</span></button>
          </div>
        </div>

        <div class="mtv-next-banner" role="status" aria-live="polite">
          <div class="mtv-next-left">
            <span class="mtv-next-kicker">${U.escapeHtml(ui.nextLbl)}</span>
            <strong class="mtv-next-name">${U.escapeHtml(U.tMain(snap.nextKey))}</strong>
          </div>
          <div class="mtv-next-cd" id="mtv-cd-val" dir="ltr">${U.escapeHtml(snap.nextCountdown)}</div>
          <div class="mtv-jumuah-chip">🕌 ${U.escapeHtml(ui.jumuahLbl)}: <bdi dir="ltr" class="nks-ltr-iso"><strong>${U.escapeHtml(snap.jumuahTime)}</strong></bdi></div>
        </div>

        <div class="mtv-prayers-grid">
          ${cardsHtml}
        </div>

        ${snap.tvNotice ? `<div class="mtv-notice-strip" role="status" aria-live="polite" dir="auto"><span aria-hidden="true">📢</span> <span>${U.escapeHtml(snap.tvNotice)}</span></div>` : ""}
        <div class="mtv-footer-strip">
          <span>🔇 ${U.escapeHtml(ui.silenceNote)}</span>
          <span>${U.escapeHtml(ui.orgLine)}</span>
        </div>
      </div>
    `;

    const fsBtn = document.getElementById("btn-mtv-fullscreen");
    if (fsBtn) {
      fsBtn.addEventListener("click", () => toggleFullscreen(document.getElementById("mtv-kiosk-stage")));
    }
  }

  function renderMosqueTvModal() {
    renderMosqueTvTick(true);
    requestWakeLockSafe();
    if (!_tvTimer) {
      _tvTimer = setInterval(() => renderMosqueTvTick(false), 1000);
    }
  }

  window.__NKS_MOD_MOSQUE_TV = {
    renderModal: renderMosqueTvModal,
    stop: stopMosqueTv
  };
})();
