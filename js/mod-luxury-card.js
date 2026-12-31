/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY LUXURY GREETING/CONDOLENCE CARD ENGINE (v12.82)
   - Loaded strictly on-demand when exporting/sharing a card (0 KB initial boot)
   ========================================================================== */
(function () {
  const U = window.NKS_UTILS || {};
  const escapeHtml = U.escapeHtml || ((s) => String(s || ""));
  const isolateLtrTokens = U.isolateLtrTokens || ((s) => String(s || ""));
  const RTL_LANGS = new Set(["ar", "ur", "fa", "ps"]);

  /* v12.82 Principal: Unified Luxury Greeting/Condolence Card Renderer + Quick Preview + Weak-Network Compression */
  const NKS_CARD_PREVIEW_UI_9 = {
    nb: { previewTitle: "Forhåndsvisning av kort", send: "📤 Send / Del kort", cancel: "Avbryt", saved: "✅ Kortet er klart!" },
    en: { previewTitle: "Card Quick Preview", send: "📤 Send / Share Card", cancel: "Cancel", saved: "✅ Card ready!" },
    ar: { previewTitle: "معاينة سريعة للبطاقة قبل الإرسال", send: "📤 إرسال / مشاركة البطاقة", cancel: "إلغاء", saved: "✅ البطاقة جاهزة!" },
    so: { previewTitle: "Hordhac degdeg ah oo kaarka ah", send: "📤 Dir / La wadaag", cancel: "Jooji", saved: "✅ Kaarka waa diyaar!" },
    tr: { previewTitle: "Kart Hızlı Önizleme", send: "📤 Kartı Gönder / Paylaş", cancel: "İptal", saved: "✅ Kart hazır!" },
    ku: { previewTitle: "Pêşdîtina Bilez a Kartê", send: "📤 Kartê Bişîne / Parve bike", cancel: "Betal bike", saved: "✅ Kart amade ye!" },
    ur: { previewTitle: "بھیجنے سے پہلے کارڈ کا فوری جائزہ", send: "📤 کارڈ بھیجیں / شیئر کریں", cancel: "منسوخ", saved: "✅ کارڈ تیار ہے!" },
    fa: { previewTitle: "پیش‌نمایش سریع کارت پیش از ارسال", send: "📤 ارسال / اشتراک کارت", cancel: "لغو", saved: "✅ کارت آماده است!" },
    ps: { previewTitle: "له لېږلو مخکې د کارت چټکه کتنه", send: "📤 کارت ولېږئ / شریک کړئ", cancel: "لغوه کول", saved: "✅ کارت چمتو دی!" }
  };

  function _nksCardLoadImg(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
  }

  function _nksCardWrapLines(ctx, text, maxW, maxLines) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);
    const out = [];
    let cur = "";
    for (const w of words) {
      const test = cur ? (cur + " " + w) : w;
      if (ctx.measureText(test).width > maxW && cur) {
        out.push(cur);
        cur = w;
        if (out.length >= maxLines) break;
      } else {
        cur = test;
      }
    }
    if (cur && out.length < maxLines) out.push(cur);
    return out;
  }

  async function _nksCompressCardBlob(canvas) {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const slowNet = Boolean(conn && (conn.saveData || /slow-2g|2g|3g/i.test(String(conn.effectiveType || ""))));
    const preferMime = slowNet ? "image/webp" : "image/png";
    const quality = slowNet ? 0.82 : 0.94;
    let blob = await new Promise((res) => canvas.toBlob(res, preferMime, quality));
    if (!blob || (preferMime === "image/webp" && blob.type !== "image/webp")) {
      blob = await new Promise((res) => canvas.toBlob(res, "image/png", 0.92));
      return { blob, ext: "png", mime: "image/png" };
    }
    return { blob, ext: preferMime === "image/webp" ? "webp" : "png", mime: preferMime };
  }

  function _nksShowCardQuickPreview(canvas, opts, onConfirm) {
    return new Promise((resolve) => {
      const old = document.getElementById("nks-card-quick-preview");
      if (old) old.remove();
      const lang = String((opts && opts.lang) || document.documentElement.lang || "nb");
      const ui = NKS_CARD_PREVIEW_UI_9[lang] || NKS_CARD_PREVIEW_UI_9.nb;
      const isRtl = RTL_LANGS.has(lang);
      const wrap = document.createElement("div");
      wrap.id = "nks-card-quick-preview";
      wrap.className = "modal-backdrop open";
      wrap.setAttribute("role", "dialog");
      wrap.setAttribute("aria-modal", "true");
      wrap.setAttribute("dir", isRtl ? "rtl" : "ltr");
      wrap.setAttribute("aria-label", ui.previewTitle);
      let prevSrc = "";
      try { prevSrc = canvas.toDataURL("image/webp", 0.84); } catch {}
      if (!prevSrc || !prevSrc.startsWith("data:image/")) {
        try { prevSrc = canvas.toDataURL("image/png"); } catch {}
      }
      wrap.innerHTML = `
        <div class="modal-dialog nks-card-preview-box">
          <div class="modal-head">
            <h3>${escapeHtml(ui.previewTitle)}</h3>
            <button type="button" class="modal-close" id="nks-cpv-close" aria-label="${escapeHtml(ui.cancel)}">&times;</button>
          </div>
          <div class="modal-body nks-card-preview-body">
            <img src="${prevSrc}" alt="${escapeHtml((opts && opts.title) || ui.previewTitle)}" class="nks-card-preview-img" width="340" height="340" />
            <div class="nks-card-preview-acts">
              <button type="button" class="btn btn-outline" id="nks-cpv-cancel">${escapeHtml(ui.cancel)}</button>
              <button type="button" class="btn btn-gold" id="nks-cpv-send">${escapeHtml(ui.send)}</button>
            </div>
          </div>
        </div>`;
      document.body.appendChild(wrap);
      const close = (ok) => { wrap.remove(); resolve(ok); };
      wrap.addEventListener("click", (e) => { if (e.target === wrap) close(false); });
      wrap.querySelector("#nks-cpv-close").addEventListener("click", () => close(false));
      wrap.querySelector("#nks-cpv-cancel").addEventListener("click", () => close(false));
      wrap.querySelector("#nks-cpv-send").addEventListener("click", async () => {
        close(true);
        if (typeof onConfirm === "function") await onConfirm(ui);
      });
    });
  }

  async function _nksRenderLuxuryCardCanvas(opts) {
    const isCond = Boolean(opts && opts.isCond);
    const isEid = Boolean(opts && opts.isEid);
    const isNews = Boolean(opts && opts.isNews);
    const lang = String((opts && opts.lang) || document.documentElement.lang || "nb");
    const isRtl = typeof (opts && opts.isRtl) === "boolean" ? opts.isRtl : RTL_LANGS.has(lang);
    const titleStr = String((opts && opts.title) || "");
    const msgStr = String((opts && opts.message) || "");
    const badge = String((opts && opts.badge) || "").replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]+/u, "").trim();
    const condLine = String((opts && opts.condLine) || "");
    const dateStr = String((opts && opts.date) || "");
    const logoUrl = String((opts && opts.logoUrl) || "images/logo-main.png?v=12.82");
    const brandName = String((opts && opts.brandName) || "Nor Kultursenter");

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch {}
    }

    const W = 1080, H = 1080;
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    try { ctx.imageSmoothingQuality = "high"; } catch {}
    ctx.direction = isRtl ? "rtl" : "ltr";

    const bg = ctx.createLinearGradient(0, 0, W, H);
    if (isCond) {
      bg.addColorStop(0, "#0f1e30"); bg.addColorStop(0.55, "#192d45"); bg.addColorStop(1, "#0b1624");
    } else if (isEid || isNews) {
      bg.addColorStop(0, "#07182b"); bg.addColorStop(0.52, "#113255"); bg.addColorStop(1, "#061322");
    } else {
      bg.addColorStop(0, "#fffdf7"); bg.addColorStop(0.52, "#fbf1d8"); bg.addColorStop(1, "#f4e1b4");
    }
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    const isDark = isCond || isEid || isNews;
    const goldGrad = ctx.createLinearGradient(40, 40, W - 40, H - 40);
    goldGrad.addColorStop(0, "#b07d18"); goldGrad.addColorStop(0.35, "#fae49a");
    goldGrad.addColorStop(0.68, "#d49f2a"); goldGrad.addColorStop(1, "#9a6b12");
    ctx.strokeStyle = isCond ? "#94a3b8" : goldGrad;
    ctx.lineWidth = 6; ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.lineWidth = 2; ctx.strokeRect(52, 52, W - 104, H - 104);

    const starCol = isCond ? "rgba(203, 213, 225, 0.35)" : "rgba(212, 159, 42, 0.55)";
    [[86, 86], [W - 86, 86], [86, H - 86], [W - 86, H - 86]].forEach(([sx, sy]) => {
      ctx.save(); ctx.beginPath();
      for (let k = 0; k < 16; k++) {
        const ang = (k * Math.PI) / 8 - Math.PI / 2;
        const rad = k % 2 === 0 ? 20 : 9;
        const px = sx + rad * Math.cos(ang), py = sy + rad * Math.sin(ang);
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fillStyle = starCol; ctx.fill(); ctx.restore();
    });

    const photoUrl = String((opts && opts.photoUrl) || "").trim();
    const [logoIm, photoIm] = await Promise.all([
      _nksCardLoadImg(logoUrl),
      photoUrl ? _nksCardLoadImg(photoUrl) : Promise.resolve(null)
    ]);
    const hasPhoto = Boolean(photoIm && photoIm.naturalWidth > 40 && photoIm.naturalHeight > 40);

    const isNast = (lang === "ur" || lang === "fa");
    const dispFam = isNast ? '"Noto Nastaliq Urdu", "Amiri", "Cairo", serif' : (isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif');
    const bodyFam = isNast ? '"Noto Nastaliq Urdu", "Amiri", "Cairo", serif' : (isRtl ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif');
    const heriFam = isNast ? '"Noto Nastaliq Urdu", "Amiri", "Cairo", serif' : '"Amiri", "IBM Plex Sans Arabic", Georgia, serif';

    const logoSz = hasPhoto ? 100 : 126;
    const logoR = logoSz / 2;
    const logoY = hasPhoto ? 58 : 70;
    const logoCy = logoY + logoR;
    if (logoIm) {
      ctx.save();
      ctx.shadowColor = isDark ? "rgba(0, 0, 0, 0.50)" : "rgba(11, 34, 57, 0.20)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
      ctx.fillStyle = isDark ? "#0d1f35" : "#fffdf7";
      ctx.beginPath(); ctx.arc(W / 2, logoCy, logoR + 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath(); ctx.arc(W / 2, logoCy, logoR, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(logoIm, W / 2 - logoR, logoY, logoSz, logoSz);
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = isCond ? "#cbd5e1" : "#d49f2a";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(W / 2, logoCy, logoR + 2, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = isCond ? "rgba(203, 213, 225, 0.36)" : "rgba(212, 159, 42, 0.36)";
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(W / 2, logoCy, logoR + 7, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = isDark ? "#f5d787" : "#623f04";
    ctx.font = `700 ${hasPhoto ? (isNast ? 22 : 25) : (isNast ? 26 : 29)}px ${dispFam}`;
    const brandY = hasPhoto ? 184 : 226;
    ctx.fillText(isRtl ? isolateLtrTokens(brandName) : brandName, W / 2, brandY, W - 180);

    let y = hasPhoto ? 214 : 264;
    if (badge) {
      ctx.font = `800 ${hasPhoto ? (isNast ? 20 : 22) : (isNast ? 23 : 26)}px ${dispFam}`;
      const ph = hasPhoto ? 44 : 52;
      const pw = Math.min(560, Math.max(220, ctx.measureText(badge).width + 68));
      const px0 = (W - pw) / 2, py0 = y;
      ctx.fillStyle = isCond ? "rgba(148, 163, 184, 0.22)" : ((isEid || isNews) ? "rgba(250, 228, 154, 0.18)" : "#0b2239");
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(px0, py0, pw, ph, ph / 2);
      else ctx.rect(px0, py0, pw, ph);
      ctx.fill();
      ctx.strokeStyle = isCond ? "#cbd5e1" : "#d9aa42"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = isCond ? "#f8fafc" : "#fae49a";
      ctx.fillText(isRtl ? isolateLtrTokens(badge) : badge, W / 2, py0 + ph / 2, pw - 28);
      y = py0 + ph + (hasPhoto ? 20 : 28);
    }

    if (hasPhoto) {
      const boxW = 660;
      const boxH = (isCond && condLine) ? 220 : 250;
      const bx = (W - boxW) / 2, by = y;
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.30)";
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 8;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(bx, by, boxW, boxH, 20);
      else ctx.rect(bx, by, boxW, boxH);
      ctx.fillStyle = isDark ? "#0d1f35" : "#ffffff";
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(bx, by, boxW, boxH, 20);
      else ctx.rect(bx, by, boxW, boxH);
      ctx.clip();
      const sRatio = photoIm.naturalWidth / photoIm.naturalHeight;
      const tRatio = boxW / boxH;
      let sx = 0, sy = 0, sw = photoIm.naturalWidth, sh = photoIm.naturalHeight;
      if (sRatio > tRatio) {
        sw = photoIm.naturalHeight * tRatio;
        sx = (photoIm.naturalWidth - sw) / 2;
      } else {
        sh = photoIm.naturalWidth / tRatio;
        sy = (photoIm.naturalHeight - sh) / 2;
      }
      ctx.drawImage(photoIm, sx, sy, sw, sh, bx, by, boxW, boxH);
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(bx, by, boxW, boxH, 20);
      else ctx.rect(bx, by, boxW, boxH);
      ctx.strokeStyle = isCond ? "#cbd5e1" : "#d49f2a";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
      y += boxH + 22;
    }

    if (isCond && condLine) {
      const cPx = hasPhoto ? (isNast ? 24 : 27) : (isNast ? 29 : 33);
      const cLH = hasPhoto ? 38 : 48;
      ctx.fillStyle = "#e2e8f0"; ctx.font = `700 ${cPx}px ${heriFam}`;
      ctx.fillText(isRtl ? isolateLtrTokens(condLine) : condLine, W / 2, y + cLH / 2, W - 180);
      y += cLH + 8;
    }

    // Dynamic Bottom-Boundary Clamp & title + message budget solver strictly bounded above footer divider (0 overlap in all 9 langs!)
    const safeTitle = isRtl ? isolateLtrTokens(titleStr) : titleStr;
    const safeMsg = isRtl ? isolateLtrTokens(msgStr) : msgStr;
    const footDivY = H - 146;
    const maxBodyBot = footDivY - 20;

    let tPx = hasPhoto ? (isNast ? 30 : 34) : (isNast ? 36 : 42);
    let tLH = Math.round(tPx * (isNast ? 1.56 : 1.32));
    ctx.font = `800 ${tPx}px ${dispFam}`;
    let titleLines = _nksCardWrapLines(ctx, safeTitle, W - 210, hasPhoto ? 2 : 3);
    if (titleLines.length >= 2 && hasPhoto && (footDivY - (y + titleLines.length * tLH + 26)) < 148) {
      tPx = isNast ? 26 : 30;
      tLH = Math.round(tPx * (isNast ? 1.52 : 1.28));
      ctx.font = `800 ${tPx}px ${dispFam}`;
      titleLines = _nksCardWrapLines(ctx, safeTitle, W - 200, 2);
    }

    ctx.fillStyle = isDark ? "#ffffff" : "#0b2239";
    ctx.font = `800 ${tPx}px ${dispFam}`;
    titleLines.forEach((l) => { ctx.fillText(l, W / 2, y + tLH / 2, W - 190); y += tLH; });

    y += 10;
    ctx.fillStyle = isCond ? "#94a3b8" : "#d49f2a";
    ctx.fillRect(W / 2 - 110, y, 220, 3);
    y += hasPhoto ? 18 : 26;

    const availBodyH = Math.max(78, maxBodyBot - y);
    let msgScale = 1.0, msgPx = 26, msgLH = 38, msgLines = [];
    const maxCapLines = hasPhoto ? (isCond && condLine ? 4 : 5) : 7;
    for (let att = 0; att < 5; att++) {
      msgPx = Math.max(18, Math.round((hasPhoto ? (isNast ? 23 : 26) : (isNast ? 27 : 31)) * msgScale));
      msgLH = Math.max(30, Math.round(msgPx * (isNast ? 1.82 : 1.54)));
      ctx.font = `500 ${msgPx}px ${isRtl ? heriFam : bodyFam}`;
      msgLines = _nksCardWrapLines(ctx, safeMsg, W - 210, maxCapLines);
      if (msgLines.length * msgLH <= availBodyH) break;
      msgScale *= Math.max(0.76, (availBodyH - 6) / (msgLines.length * msgLH));
    }
    const finalMsgLines = msgLines.slice(0, Math.max(1, Math.floor(availBodyH / msgLH)));
    const msgOffset = Math.max(0, Math.round((availBodyH - finalMsgLines.length * msgLH) / 2));
    let my = y + (hasPhoto ? Math.min(12, msgOffset) : msgOffset);
    ctx.fillStyle = isDark ? "#e2e8f0" : "#1e293b";
    ctx.font = `500 ${msgPx}px ${isRtl ? heriFam : bodyFam}`;
    finalMsgLines.forEach((l) => {
      if (my + msgLH <= maxBodyBot + 4) { ctx.fillText(l, W / 2, my + msgLH / 2, W - 190); my += msgLH; }
    });

    ctx.fillStyle = isCond ? "rgba(203, 213, 225, 0.25)" : "rgba(184, 134, 40, 0.3)";
    ctx.fillRect(110, footDivY, W - 220, 2);
    ctx.fillStyle = isDark ? "#cbd5e1" : "#4a3b22";
    ctx.font = `700 24px ${bodyFam}`;
    const rawFoot = `${dateStr ? dateStr + "  •  " : ""}norkultursenter.no`;
    ctx.fillText(isRtl ? isolateLtrTokens(rawFoot) : rawFoot, W / 2, H - 110, W - 180);
    return cv;
  }

  async function _nksShareCanvasWithPreview(canvas, opts) {
    await _nksShowCardQuickPreview(canvas, opts, async (ui) => {
      const { blob, ext, mime } = await _nksCompressCardBlob(canvas);
      if (!blob) return;
      const kindTag = (opts && opts.filePrefix) ? String(opts.filePrefix).replace(/[^A-Za-z0-9_-]+/g, "") : ((opts && opts.isCond) ? "Condolence" : "Greeting");
      const fname = `NKS-Harstad-${kindTag}-${(opts && opts.date) || "card"}.${ext}`;
      let shared = false;
      try {
        if (typeof File !== "undefined" && navigator.share && navigator.canShare) {
          const fObj = new File([blob], fname, { type: mime });
          if (navigator.canShare({ files: [fObj] })) {
            await navigator.share({
              files: [fObj],
              title: (opts && opts.title) || "Nor Kultursenter",
              text: `${(opts && opts.title) || ""}\n${(opts && opts.message) || ""}\nhttps://norkultursenter.no/`
            });
            shared = true;
          }
        }
      } catch (err) {
        if (err && err.name === "AbortError") shared = true;
      }
      if (!shared) {
        const u = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = u; a.download = fname;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(u), 5000);
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST((opts && opts.doneMsg) || ui.saved, "success", 3600);
      }
    });
  }


  const NKS_CARD_PRINT_SIZE_UI_9 = {
    nb: { head: "Velg utskriftsstørrelse for kortet", sub: "Samme genererte designkort uten A4-topptekst", singleTitle: "Standard kort (1 stk)", singleDesc: "Én sentrert kortstørrelse (135×135 mm)", duoTitle: "Postkort A6 (2 stk på 1 A4-ark)", duoDesc: "To identiske kort med klippelinje mellom", cancel: "Avbryt" },
    en: { head: "Choose Card Print Size", sub: "Exact generated greeting card — no A4 header", singleTitle: "Standard Card (1 copy)", singleDesc: "One centered card (135×135 mm)", duoTitle: "A6 Postcard (2 per A4 sheet)", duoDesc: "Two crisp copies with a light cut line", cancel: "Cancel" },
    ar: { head: "اختر مقاس طباعة بطاقة التهنئة", sub: "نفس البطاقة الفاخرة المولّدة دون ترويسة A4", singleTitle: "قياسي — بطاقة واحدة (135×135 mm)", singleDesc: "بطاقة واحدة متمركزة بحجم واضح وأنيق", duoTitle: "بطاقة بريدية A6 — بطاقتان في صفحة A4", duoDesc: "نسختان متطابقتان مع خط قصّ خفيف بينهما", cancel: "إلغاء" },
    so: { head: "Dooro cabbirka daabacaadda kaarka", sub: "Isla kaarka quruxda badan iyadoon madax A4 lahayn", singleTitle: "Caadi — 1 Kaar (135×135 mm)", singleDesc: "Hal kaar oo dhexda ku jira", duoTitle: "Kaar A6 — 2 Kaar hal bog A4 ah", duoDesc: "Laba nuqul oo xariiq jarid u dhexeyso", cancel: "Jooji" },
    tr: { head: "Kart Yazdırma Boyutunu Seçin", sub: "A4 üst bilgisi olmadan aynı özel tasarım kart", singleTitle: "Standart Kart (1 Adet — 135×135 mm)", singleDesc: "Ortalanmış tek kart boyutu", duoTitle: "A6 Kartpostal (1 A4 Sayfada 2 Kart)", duoDesc: "Ortasında kesim çizgisi olan 2 kopya", cancel: "İptal" },
    ku: { head: "Mezinahiya Çapkirina Kartê Hilbijêre", sub: "Heman karta taybet bê sernavê A4", singleTitle: "Standart — 1 Kart (135×135 mm)", singleDesc: "Yek kart li navenda rûpelê", duoTitle: "Karta A6 — 2 Kart li ser 1 rûpela A4", duoDesc: "Du nusxe bi xeta birînê di navberê de", cancel: "Betal bike" },
    ur: { head: "کارڈ پرنٹ سائز منتخب کریں", sub: "A4 ہیڈر کے بغیر وہی خوبصورت کارڈ", singleTitle: "معیاری — ایک کارڈ (135×135 mm)", singleDesc: "صفحے کے وسط میں ایک واضح کارڈ", duoTitle: "پوسٹ کارڈ A6 — ایک A4 پر 2 کارڈ", duoDesc: "درمیان میں کٹ لائن کے ساتھ دو نقول", cancel: "منسوخ" },
    fa: { head: "اندازه چاپ کارت تبریک را انتخاب کنید", sub: "همان کارت طراحی‌شده بدون سربرگ A4", singleTitle: "استاندارد — ۱ کارت (135×135 mm)", singleDesc: "یک کارت در مرکز صفحه با ابعاد دقیق", duoTitle: "کارت‌پستال A6 — ۲ کارت در یک صفحه A4", duoDesc: "دو نسخه یکسان با خط برش ظریف در میانه", cancel: "انصراف" },
    ps: { head: "د کارت د چاپ کچه وټاکئ", sub: "همغه جوړ شوی کارت بې له A4 سرلیکه", singleTitle: "معیاري — ۱ کارت (135×135 mm)", singleDesc: "په منځ کې یو منظم کارت", duoTitle: "پوسټ‌کارټ A6 — په یوه A4 کې ۲ کارتونه", duoDesc: "دوه یو شان نسخې له منځني پرې کولو کرښې سره", cancel: "لغوه" }
  };

  function _nksChooseCardPrintSize(canvas, opts) {
    return new Promise((resolve) => {
      try {
        const lang = (opts && opts.lang) || document.documentElement.lang || "nb";
        const isRtl = RTL_LANGS.has(lang);
        const ui = NKS_CARD_PRINT_SIZE_UI_9[lang] || NKS_CARD_PRINT_SIZE_UI_9.nb;
        const old = document.getElementById("nks-card-print-size-dlg");
        if (old) old.remove();

        const wrap = document.createElement("div");
        wrap.id = "nks-card-print-size-dlg";
        wrap.className = "nks-card-qp-backdrop";
        wrap.setAttribute("role", "dialog");
        wrap.setAttribute("aria-modal", "true");
        wrap.setAttribute("dir", isRtl ? "rtl" : "ltr");

        const thumbSrc = (canvas && typeof canvas.toDataURL === "function") ? canvas.toDataURL("image/jpeg", 0.72) : "";
        wrap.innerHTML = `
          <div class="nks-card-qp-dialog nks-print-size-dlg">
            <div class="nks-card-qp-head">
              <strong>🖨️ ${_escCardHtml(ui.head)}</strong>
              <button type="button" class="nks-card-qp-x" aria-label="${_escCardHtml(ui.cancel)}">&times;</button>
            </div>
            <p class="nks-ps-sub">${_escCardHtml(ui.sub)}</p>
            ${thumbSrc ? `<div class="nks-ps-thumb-row"><img src="${thumbSrc}" alt="" class="nks-ps-thumb-img" width="140" height="140" /></div>` : ""}
            <div class="nks-ps-options">
              <button type="button" class="nks-ps-opt-btn is-primary" data-ps-choice="single">
                <span class="nks-ps-opt-ico" aria-hidden="true">🖼️</span>
                <span class="nks-ps-opt-copy"><strong>${_escCardHtml(ui.singleTitle)}</strong><small>${_escCardHtml(ui.singleDesc)}</small></span>
              </button>
              <button type="button" class="nks-ps-opt-btn" data-ps-choice="a6_duo">
                <span class="nks-ps-opt-ico" aria-hidden="true">🗂️</span>
                <span class="nks-ps-opt-copy"><strong>${_escCardHtml(ui.duoTitle)}</strong><small>${_escCardHtml(ui.duoDesc)}</small></span>
              </button>
            </div>
            <div class="nks-card-qp-acts">
              <button type="button" class="btn btn-outline nks-ps-cancel">${_escCardHtml(ui.cancel)}</button>
            </div>
          </div>
        `;
        document.body.appendChild(wrap);

        const done = (val) => {
          document.removeEventListener("keydown", onKey);
          try { wrap.remove(); } catch {}
          resolve(val);
        };
        const onKey = (ev) => { if (ev.key === "Escape") done(null); };
        document.addEventListener("keydown", onKey);
        wrap.addEventListener("click", (ev) => { if (ev.target === wrap) done(null); });
        wrap.querySelector(".nks-card-qp-x")?.addEventListener("click", () => done(null));
        wrap.querySelector(".nks-ps-cancel")?.addEventListener("click", () => done(null));
        wrap.querySelectorAll("[data-ps-choice]").forEach((btn) => {
          btn.addEventListener("click", () => done(btn.getAttribute("data-ps-choice") || "single"));
        });
      } catch {
        resolve("single");
      }
    });
  }

  window.NKS_LUXURY_CARD = {
    renderCanvas: _nksRenderLuxuryCardCanvas,
    shareCanvasWithPreview: _nksShareCanvasWithPreview,
    compressBlob: _nksCompressCardBlob,
    choosePrintSize: _nksChooseCardPrintSize,
    share: async function (opts) {
      const cv = await _nksRenderLuxuryCardCanvas(opts);
      await _nksShareCanvasWithPreview(cv, opts);
    }
  };
  window.__NKS_MOD_LUXURY_CARD = true;
})();
