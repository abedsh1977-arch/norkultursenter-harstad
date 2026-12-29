/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY LUXURY GREETING/CONDOLENCE CARD ENGINE (v12.25)
   - Loaded strictly on-demand when exporting/sharing a card (0 KB initial boot)
   ========================================================================== */
(function () {
  const U = window.NKS_UTILS || {};
  const escapeHtml = U.escapeHtml || ((s) => String(s || ""));
  const isolateLtrTokens = U.isolateLtrTokens || ((s) => String(s || ""));
  const RTL_LANGS = new Set(["ar", "ur", "fa", "ps"]);

  /* v12.25 Principal: Unified Luxury Greeting/Condolence Card Renderer + Quick Preview + Weak-Network Compression */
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
    const lang = String((opts && opts.lang) || document.documentElement.lang || "nb");
    const isRtl = typeof (opts && opts.isRtl) === "boolean" ? opts.isRtl : RTL_LANGS.has(lang);
    const titleStr = String((opts && opts.title) || "");
    const msgStr = String((opts && opts.message) || "");
    const badge = String((opts && opts.badge) || "").replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]+/u, "").trim();
    const condLine = String((opts && opts.condLine) || "");
    const dateStr = String((opts && opts.date) || "");
    const logoUrl = String((opts && opts.logoUrl) || "images/logo-main.png?v=12.25");
    const brandName = String((opts && opts.brandName) || "Nor Kultursenter");

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch {}
    }

    const W = 1080, H = 1080;
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");
    ctx.direction = isRtl ? "rtl" : "ltr";

    const bg = ctx.createLinearGradient(0, 0, W, H);
    if (isCond) {
      bg.addColorStop(0, "#0f1e30"); bg.addColorStop(0.55, "#192d45"); bg.addColorStop(1, "#0b1624");
    } else if (isEid) {
      bg.addColorStop(0, "#091d33"); bg.addColorStop(0.5, "#12345a"); bg.addColorStop(1, "#081729");
    } else {
      bg.addColorStop(0, "#fffdf7"); bg.addColorStop(0.52, "#fbf1d8"); bg.addColorStop(1, "#f4e1b4");
    }
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    const isDark = isCond || isEid;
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

    const logoIm = await _nksCardLoadImg(logoUrl);
    if (logoIm) ctx.drawImage(logoIm, W / 2 - 58, 84, 116, 116);

    const dispFam = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
    const bodyFam = isRtl ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif';
    const heriFam = '"Amiri", "IBM Plex Sans Arabic", Georgia, serif';

    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillStyle = isDark ? "#f5d787" : "#7a520b";
    ctx.font = `700 28px ${dispFam}`;
    ctx.fillText(brandName, W / 2, 216);

    if (badge) {
      ctx.font = `800 26px ${dispFam}`;
      const pw = Math.min(540, Math.max(220, ctx.measureText(badge).width + 64));
      const px0 = (W - pw) / 2, py0 = 268;
      ctx.fillStyle = isCond ? "rgba(148, 163, 184, 0.22)" : (isEid ? "rgba(250, 228, 154, 0.18)" : "#0b2239");
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(px0, py0, pw, 54, 27);
      else ctx.rect(px0, py0, pw, 54);
      ctx.fill();
      ctx.strokeStyle = isCond ? "#cbd5e1" : "#d9aa42"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = isCond ? "#f8fafc" : "#fae49a";
      ctx.fillText(badge, W / 2, py0 + 12);
    }

    let y = 352;
    if (isCond && condLine) {
      ctx.fillStyle = "#e2e8f0"; ctx.font = `700 34px ${heriFam}`;
      ctx.fillText(condLine, W / 2, y); y += 60;
    }

    ctx.fillStyle = isDark ? "#ffffff" : "#0b2239";
    ctx.font = `800 44px ${dispFam}`;
    _nksCardWrapLines(ctx, titleStr, W - 180, 3).forEach((l) => { ctx.fillText(l, W / 2, y); y += 56; });

    y += 12;
    ctx.fillStyle = isCond ? "#94a3b8" : "#d49f2a";
    ctx.fillRect(W / 2 - 140, y, 280, 4);
    y += 32;

    ctx.fillStyle = isDark ? "#e2e8f0" : "#2d3a4b";
    ctx.font = `500 31px ${isRtl ? heriFam : bodyFam}`;
    _nksCardWrapLines(ctx, msgStr, W - 180, 8).forEach((l) => { ctx.fillText(l, W / 2, y); y += 47; });

    ctx.fillStyle = isCond ? "rgba(203, 213, 225, 0.25)" : "rgba(184, 134, 40, 0.3)";
    ctx.fillRect(110, H - 150, W - 220, 2);
    ctx.fillStyle = isDark ? "#cbd5e1" : "#6b5a3c";
    ctx.font = `700 24px ${bodyFam}`;
    const rawFoot = `${dateStr ? dateStr + "  •  " : ""}norkultursenter.no`;
    ctx.fillText(isRtl ? isolateLtrTokens(rawFoot) : rawFoot, W / 2, H - 126);
    return cv;
  }

  async function _nksShareCanvasWithPreview(canvas, opts) {
    await _nksShowCardQuickPreview(canvas, opts, async (ui) => {
      const { blob, ext, mime } = await _nksCompressCardBlob(canvas);
      if (!blob) return;
      const fname = `NKS-Harstad-${(opts && opts.isCond) ? "Condolence" : "Greeting"}-${(opts && opts.date) || "card"}.${ext}`;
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

  window.NKS_LUXURY_CARD = {
    renderCanvas: _nksRenderLuxuryCardCanvas,
    shareCanvasWithPreview: _nksShareCanvasWithPreview,
    compressBlob: _nksCompressCardBlob,
    share: async function (opts) {
      const cv = await _nksRenderLuxuryCardCanvas(opts);
      await _nksShareCanvasWithPreview(cv, opts);
    }
  };
  window.__NKS_MOD_LUXURY_CARD = true;
})();
