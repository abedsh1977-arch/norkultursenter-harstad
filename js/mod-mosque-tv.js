/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MOSQUE TV & JUMUAH KIOSK MODE (v12.63)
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
  const VER = "12.63";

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
      adhanNowLbl: "🕌 Adhan nå — {p}", iqamahInLbl: "⏳ Iqamah om", iqamahNowLbl: "🕌 Tid for Iqamah — Rett opp rekkene", phonesOffAlert: "📵 Vennligst slå av mobiltelefoner",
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
      adhanNowLbl: "🕌 Adhan Now — {p}", iqamahInLbl: "⏳ Iqamah in", iqamahNowLbl: "🕌 Time for Iqamah — Straighten the rows", phonesOffAlert: "📵 Please switch off mobile phones",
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
      adhanNowLbl: "🕌 حان الآن موعد أذان صلاة {p}", iqamahInLbl: "⏳ الإقامة بعد", iqamahNowLbl: "🕌 حان وقت الإقامة — سوّوا الصفوف", phonesOffAlert: "📵 يُرجى إغلاق الهواتف المحمولة",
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
      adhanNowLbl: "🕌 Aadaanka hadda — {p}", iqamahInLbl: "⏳ Iqaamada waxaa ka haray", iqamahNowLbl: "🕌 Waqtigii Iqaamada — Safafka toosiya", phonesOffAlert: "📵 Fadlan dami taleefannada",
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
      adhanNowLbl: "🕌 Ezan Okunuyor — {p}", iqamahInLbl: "⏳ İkamete kalan", iqamahNowLbl: "🕌 İkamet Vakti — Safları sıklaştıralım", phonesOffAlert: "📵 Lütfen telefonları kapatınız",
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
      adhanNowLbl: "🕌 Ezan Niha — {p}", iqamahInLbl: "⏳ Îqamet piştî", iqamahNowLbl: "🕌 Dema Îqametê — Rêzan rast bikin", phonesOffAlert: "📵 Ji kerema xwe telefonan bigirin",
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
      adhanNowLbl: "🕌 ابھی اذان ہو رہی ہے — {p}", iqamahInLbl: "⏳ اقامت میں باقی وقت", iqamahNowLbl: "🕌 اقامت کا وقت — صفیں سیدھی کریں", phonesOffAlert: "📵 براہِ کرم موبائل فون بند رکھیں",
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
      adhanNowLbl: "🕌 زمان اذان نماز {p}", iqamahInLbl: "⏳ اقامه تا", iqamahNowLbl: "🕌 وقت اقامه نماز — صف‌ها را منظم کنید", phonesOffAlert: "📵 لطفاً تلفن همراه را خاموش کنید",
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
      adhanNowLbl: "🕌 اوس د {p} اذان دی", iqamahInLbl: "⏳ اقامت تر", iqamahNowLbl: "🕌 د اقامت وخت شو — صفونه برابر کړئ", phonesOffAlert: "📵 مهرباني وکړئ موبایلونه بند کړئ",
      silenceNote: "مهرباني وکړئ په جومات کې خپل موبایل غلی کړئ"
    }
  };

  let _tvTimer = null;
  let _wakeLock = null;
  let _lastTvDomKey = "";
  let _lastChimeStamp = "";

  function playGentleIqamahChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const now = ctx.currentTime;
      const freqs = [528, 659.25];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + idx * 0.28);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.28);
        gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.28 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.28 + 0.95);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.28);
        osc.stop(now + idx * 0.28 + 1.0);
      });
      setTimeout(() => { try { ctx.close(); } catch {} }, 1800);
    } catch {}
  }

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

    const ap = snap.activePhase || { phase: "next", key: "", iqCountdown: "" };
    if (snap.iqamahChime && ap.phase === "stand" && ap.key) {
      const cStamp = `${snap.todayIso}::${ap.key}`;
      if (_lastChimeStamp !== cStamp) {
        _lastChimeStamp = cStamp;
        playGentleIqamahChime();
      }
    }
    const domKey = `${lang}::${snap.todayIso}::${snap.nextKey}::${ap.phase}::${ap.key}::${snap.jumuahTime}::${snap.showIqamah}::${snap.celestial.seasonKey}::${snap.tvNotice || ""}`;
    const clkEl = document.getElementById("mtv-clock-val");
    const cdEl = document.getElementById("mtv-cd-val");
    const phCdEl = document.getElementById("mtv-phase-cd");

    if (!forceFull && _lastTvDomKey === domKey && clkEl && cdEl) {
      clkEl.textContent = snap.clockStr;
      cdEl.textContent = snap.nextCountdown;
      if (phCdEl && ap.iqCountdown) phCdEl.textContent = ap.iqCountdown;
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
            <div class="mtv-arc-mini-wrap">${buildCompactMtvSunArc(snap.celestial)}</div>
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

        ${(() => {
          if (!ap || ap.phase === "next" || !ap.key) return "";
          const pName = U.tMain(ap.key);
          const isAdhanP = ap.phase === "adhan";
          const isStandP = ap.phase === "stand";
          const mainTxt = isAdhanP
            ? String(ui.adhanNowLbl || "🕌 Adhan — {p}").replace("{p}", pName)
            : (isStandP
              ? (ui.iqamahNowLbl || "🕌 Iqamah")
              : `${ui.iqamahInLbl || "⏳ Iqamah"} — ${pName}`);
          const subTxt = isAdhanP
            ? (snap.showIqamah && ap.iqCountdown ? `${ui.iqamahInLbl || "⏳ Iqamah"}: ${ap.iqCountdown}  •  ${ui.phonesOffAlert || ""}` : (ui.phonesOffAlert || ""))
            : (ui.phonesOffAlert || "");
          return `
            <div class="mtv-phase-banner is-${U.escapeHtml(ap.phase)}" role="status" aria-live="assertive">
              <div class="mtv-phase-main">
                <div class="mtv-phase-title">${U.escapeHtml(mainTxt)}</div>
                <div class="mtv-phase-sub">${U.escapeHtml(subTxt)}</div>
              </div>
              ${(!isStandP && snap.showIqamah && ap.iqCountdown) ? `<div class="mtv-phase-cd" id="mtv-phase-cd" dir="ltr">${U.escapeHtml(ap.iqCountdown)}</div>` : ""}
            </div>`;
        })()}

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

  function buildCompactMtvSunArc(cel) {
    const cx = 90, hy = 56, r = 68;
    const altDeg = Number(cel && cel.altDeg) || 0;
    const solarHrs = Number(cel && cel.solarHrs);
    const hrs = Number.isFinite(solarHrs) ? solarHrs : 12;
    const frac = Math.max(0.08, Math.min(0.92, hrs / 24));
    const theta = Math.PI * (1 - frac);
    const above = altDeg >= 0 && (!cel || cel.seasonKey !== "polarNight");
    const altScale = Math.max(0.2, Math.min(1.0, Math.abs(altDeg) / 42));
    const sx = cx + Math.cos(theta) * (r * 0.78);
    const sy = above ? (hy - Math.sin(theta) * (r * 0.56) * (0.45 + 0.55 * altScale)) : (hy + Math.sin(theta) * 14);
    const sSz = above ? 22 : 16;
    return `<svg class="mtv-sun-arc-svg" viewBox="0 0 180 74" width="144" height="58" aria-hidden="true">
      <defs>
        <radialGradient id="mtvSkyDome" cx="50%" cy="76%" r="74%">
          <stop offset="0%" class="nks-dome-stop-0" stop-opacity="0.96"/>
          <stop offset="55%" class="nks-dome-stop-1" stop-opacity="0.98"/>
          <stop offset="100%" class="nks-dome-stop-2" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="mtvGoldArc" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" class="nks-gold-stop-0"/>
          <stop offset="50%" class="nks-gold-stop-1"/>
          <stop offset="100%" class="nks-gold-stop-0"/>
        </linearGradient>
      </defs>
      <path d="M 14 56 A 76 52 0 0 1 166 56 L 166 72 L 14 72 Z" fill="url(#mtvSkyDome)"/>
      <path d="M 22 56 A 68 48 0 0 1 158 56" fill="none" stroke="url(#mtvGoldArc)" stroke-width="2"/>
      <path d="M 22 56 Q 90 72 158 56" fill="none" stroke="var(--nks-arc-tick, rgba(255,240,191,0.45))" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="8" y1="56" x2="172" y2="56" stroke="var(--nks-arc-horizon, rgba(255,243,196,0.68))" stroke-width="1.2"/>
      <image href="images/sun-3d-gold.webp?v=${VER}" class="${above ? "nks-sun-halo" : "nks-sun-sub-img"}" x="${(sx - sSz / 2).toFixed(1)}" y="${(sy - sSz / 2).toFixed(1)}" width="${sSz}" height="${sSz}" opacity="${above ? "1" : "0.56"}" preserveAspectRatio="xMidYMid meet"/>
    </svg>`;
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
