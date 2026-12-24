/* ==========================================================================
   NOR KULTURSENTER — LAZY MODULE: ISLAMIC ENCYCLOPEDIA, QAF AI & BOOKLET ENGINE (v11.83)
   Extracted from js/app.js so initial homepage load stays lightweight & fast on mobile!
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, getLang, encState,
    DOC_PDF_BTN_9, ENCYCLOPEDIA_NAV_FALLBACK, ENC_BOOKLET_9, ENC_CARD_TOOLS_9,
    ENC_LOAD_ERR_9, ENC_MOD_FALLBACK_9, ENC_PAGINATION_UI, IG_HUB_FALLBACK, MOBILE_UI_9,
    buildEncyclopediaSkeletonHtml, buildInteractiveGuidesHubHtml, buildPrintLayoutHtml,
    closeModal, openModal, setContactTab, copyTextResilient,
    ensureEncyclopediaForCat, ensureEncyclopediaLoaded, ensureInteractiveGuidesLoaded,
    formatEncEssayHtml, getSiteCms, getSiteOriginUrl, getWaIcsUi,
    isEncModuleReady, getRequiredEncModulesForCat,
    mergeUiWithCms, nksIcoImg, openQuranAtPage,
    printOrMobilePdf, saveEncSessionState, scheduleEncBackgroundPrefetch,
    stripEncMarkdown, stripLeadingEmoji, trackVisitorEncTopic, trackVisitorSection,
    trackVisitorSubSection, updateCommunityToolLabels, waIconImgHtml,
    wrapCanvasLines, confirmLargeMobileExport
  } = B;

  function resolveEncCatDisplayMap(lang) {
    const _fb = ENC_MOD_FALLBACK_9[lang] || ENC_MOD_FALLBACK_9.nb;
    const rawCore = (window.NKS_ENCYCLOPEDIA_UI && (window.NKS_ENCYCLOPEDIA_UI[lang] || window.NKS_ENCYCLOPEDIA_UI.nb)) || {};
    const uiMerged = mergeUiWithCms("encyclopedia", rawCore);
    const dUi = { ..._fb, ...((window.NKS_DIALOGUE_UI && (window.NKS_DIALOGUE_UI[lang] || window.NKS_DIALOGUE_UI.nb)) || {}) };
    const sUi = { catLabel: _fb.catSci, ...((window.NKS_SCI_MIRACLES_UI && (window.NKS_SCI_MIRACLES_UI[lang] || window.NKS_SCI_MIRACLES_UI.nb)) || {}) };
    const lUi = { catLabel: _fb.catLang, ...((window.NKS_LANG_MIRACLES_UI && (window.NKS_LANG_MIRACLES_UI[lang] || window.NKS_LANG_MIRACLES_UI.nb)) || {}) };
    return {
      ui: uiMerged,
      cats: {
        ...(uiMerged.cats || {}),
        dialogue_apologetics: dUi.catLabel,
        scientific_miracles: sUi.catLabel,
        linguistic_miracles: lUi.catLabel
      }
    };
  }

  function renderEncBookletItemsHtml(list, pUi, groupByCat, catLabelsMap) {
    const orderedCats = ["dialogue_apologetics", "scientific_miracles", "linguistic_miracles", "foundations", "north_norway", "islam_pillars", "iman_pillars", "worship", "family_ethics"];
    const renderOne = (item, seqNo) => {
      const lexHtml = (item.wordA && item.wordB) ? `
        <div class="lex-print-compare">
          <div class="lex-print-col"><div class="lex-print-word" dir="rtl">${U.escapeHtml(item.wordA.ar)}</div><div class="lex-print-mean">${U.escapeHtml(U.pickLang(item.wordA.meaning, getLang()))}</div><div class="lex-print-verse" dir="rtl">${U.escapeHtml(item.wordA.verse)}</div></div>
          <div class="lex-print-col"><div class="lex-print-word" dir="rtl">${U.escapeHtml(item.wordB.ar)}</div><div class="lex-print-mean">${U.escapeHtml(U.pickLang(item.wordB.meaning, getLang()))}</div><div class="lex-print-verse" dir="rtl">${U.escapeHtml(item.wordB.verse)}</div></div>
        </div>` : "";
      return `
        <div class="doc-a4-item" style="margin-bottom:13px;border-bottom:1px solid #cbd7e6;padding-bottom:9px;color:#000;">
          <h3 style="margin:0 0 6px;font-size:12pt;color:#0b2239;line-height:1.4;">${seqNo}. ${U.escapeHtml(U.pickLang(item.title, getLang()))}</h3>
          ${lexHtml}
          ${item.claim ? `<div class="doc-a4-claim" style="font-size:9.3pt;font-weight:700;margin-bottom:6px;">${U.escapeHtml(U.pickLang(item.claim, getLang()))}</div>` : ""}
          <div class="enc-print-prose" style="font-size:9.4pt;line-height:1.72;color:#111;">${formatEncEssayHtml(U.pickLang(item.body, getLang()))}</div>
          ${buildEncScholarQuoteHtml(item, true)}
          <div style="margin-top:6px;padding-top:5px;border-top:1px dashed #cbd7e6;font-size:8pt;color:#333;">
            ${item.quranRefs ? `<div><strong>${U.escapeHtml(pUi.quranLbl || "Quran:")}</strong> ${U.escapeHtml(item.quranRefs)}</div>` : ""}
            ${item.hadithRefs ? `<div><strong>${U.escapeHtml(pUi.hadithLbl || "Sunnah:")}</strong> ${U.escapeHtml(item.hadithRefs)}</div>` : ""}
            ${item.sources ? `<div><strong>${U.escapeHtml(pUi.sourceLbl || "Sources:")}</strong> ${U.escapeHtml(item.sources)}</div>` : ""}
          </div>
        </div>`;
    };
    if (!groupByCat) {
      return {
        tocItems: list.map(it => U.pickLang(it.title, getLang())),
        bodyHtml: list.map((it, idx) => renderOne(it, idx + 1)).join("")
      };
    }
    const presentCats = [...orderedCats, ...[...new Set(list.map(x => x.cat))].filter(c => c && !orderedCats.includes(c))];
    const tocItems = [];
    const htmlParts = [];
    let seq = 0;
    presentCats.forEach((ck) => {
      const grp = list.filter(x => x && x.cat === ck);
      if (!grp.length) return;
      const lbl = stripLeadingEmoji((catLabelsMap && catLabelsMap[ck]) || ck);
      tocItems.push({ isSecHeader: true, label: lbl, count: grp.length });
      htmlParts.push(`<div class="nks-booklet-sec-banner">${U.escapeHtml(lbl)} (${grp.length})</div>`);
      grp.forEach((it) => {
        seq += 1;
        tocItems.push({ label: U.pickLang(it.title, getLang()) });
        htmlParts.push(renderOne(it, seq));
      });
    });
    return { tocItems, bodyHtml: htmlParts.join("") };
  }

    const THEME_TOGGLE_9 = {
    nb: { toDark: "Bytt til mørk modus (skånsom om vinteren)", toLight: "Bytt til lys modus" },
    en: { toDark: "Switch to Dark Mode", toLight: "Switch to Light Mode" },
    ar: { toDark: "التبديل إلى الوضع الليلي الهادئ", toLight: "التبديل إلى الوضع النهاري" },
    ur: { toDark: "ڈارک موڈ آن کریں", toLight: "لائٹ موڈ آن کریں" },
    fa: { toDark: "فعال‌سازی حالت شب", toLight: "فعال‌سازی حالت روز" },
    ps: { toDark: "د شپې حالت فعال کړئ", toLight: "د ورځې حالت فعال کړئ" },
    so: { toDark: "U beddel qaabka habeenka", toLight: "U beddel qaabka maalinta" },
    tr: { toDark: "Karanlık moda geç", toLight: "Aydınlık moda geç" },
    ku: { toDark: "Biguherîne moda tarî", toLight: "Biguherîne moda ronî" }
  };

  const QURAN_BOOK_NAME_9 = {
    nb: "Koranen", en: "Quran", ar: "", ur: "قرآن", fa: "قرآن", ps: "قرآن", so: "Quraanka", tr: "Kur'an", ku: "Quran"
  };

  function formatLocalizedQuranRefHtml(qRef, lang) {
    const raw = String(qRef || "").trim();
    if (!raw) return "";
    const arSpan = `<span dir="rtl" lang="ar">${U.escapeHtml(raw)}</span>`;
    if (lang === "ar") return arSpan;
    const nums = [];
    raw.replace(/(\d{1,3}:\d{1,3}(?:[–-]\d{1,3})?)/g, (_, m) => { if (!nums.includes(m)) nums.push(m); return ""; });
    if (!nums.length) return arSpan;
    const bkLbl = QURAN_BOOK_NAME_9[lang] || "Quran";
    return `<span class="enc-qref-num" dir="ltr">${U.escapeHtml(bkLbl)} ${U.escapeHtml(nums.join(", "))}</span> <span class="enc-qref-sep">•</span> ${arSpan}`;
  }

    function resolveEncEntryDeepLink(it) {
    const cat = (it && it.cat) || "";
    const modeMap = {
      scientific_miracles: "science",
      linguistic_miracles: "lang",
      dialogue_apologetics: "dialogue",
      north_norway: "north",
      foundations: "foundations",
      islam_pillars: "islam_pillars",
      iman_pillars: "iman_pillars",
      worship: "worship",
      family_ethics: "family_ethics"
    };
    const mKey = modeMap[cat] || "all";
    const base = `${getSiteOriginUrl()}?open=encyclopedia`;
    if (it && it.id) {
      return mKey !== "all"
        ? `${base}&mode=${encodeURIComponent(mKey)}&entry=${encodeURIComponent(it.id)}`
        : `${base}&entry=${encodeURIComponent(it.id)}`;
    }
    return mKey !== "all" ? `${base}&mode=${encodeURIComponent(mKey)}` : base;
  }

  function buildEncScholarQuoteHtml(item, isPrint) {
    if (!item || !item.scholarQuote) return "";
    const qText = U.pickLang(item.scholarQuote.text, getLang());
    const qAuth = U.pickLang(item.scholarQuote.author, getLang());
    if (!qText) return "";
    const ct = ENC_CARD_TOOLS_9[getLang()] || ENC_CARD_TOOLS_9.nb;
    return `
      <blockquote class="enc-scholar-quote ${isPrint ? "is-print-quote" : ""}">
        <div class="enc-quote-lbl">${U.escapeHtml(ct.quoteLbl)}</div>
        <div class="enc-quote-text">${U.escapeHtml(qText)}</div>
        ${qAuth ? `<div class="enc-quote-author">— ${U.escapeHtml(qAuth)}</div>` : ""}
      </blockquote>`;
  }

  function getAllEncyclopediaEntries() {
    const cms = getSiteCms();
    const ovMap = cms.encyclopediaOverrides || {};
    const rawBuiltin = [
      ...(Array.isArray(window.NKS_ENCYCLOPEDIA_ENTRIES) ? window.NKS_ENCYCLOPEDIA_ENTRIES : []),
      ...(Array.isArray(window.NKS_DIALOGUE_ENTRIES) ? window.NKS_DIALOGUE_ENTRIES : []),
      ...(Array.isArray(window.NKS_SCI_MIRACLES_ENTRIES) ? window.NKS_SCI_MIRACLES_ENTRIES : []),
      ...(Array.isArray(window.NKS_LANG_MIRACLES_ENTRIES) ? window.NKS_LANG_MIRACLES_ENTRIES : [])
    ];
    const builtin = rawBuiltin
      .filter(e => e && !(ovMap[e.id] && ovMap[e.id].hidden))
      .map(e => {
        const ov = ovMap[e.id];
        if (!ov) return e;
        return {
          ...e,
          title: ov.title ? { ...(e.title || {}), ...ov.title } : e.title,
          claim: ov.claim ? { ...(e.claim || {}), ...ov.claim } : e.claim,
          body: ov.body ? { ...(e.body || {}), ...ov.body } : e.body,
          scholarQuote: ov.scholarQuote ? {
            author: ov.scholarQuote.author ? { ...((e.scholarQuote && e.scholarQuote.author) || {}), ...ov.scholarQuote.author } : (e.scholarQuote && e.scholarQuote.author),
            text: ov.scholarQuote.text ? { ...((e.scholarQuote && e.scholarQuote.text) || {}), ...ov.scholarQuote.text } : (e.scholarQuote && e.scholarQuote.text)
          } : e.scholarQuote,
          quranRefs: ov.quranRefs !== undefined ? ov.quranRefs : e.quranRefs,
          hadithRefs: ov.hadithRefs !== undefined ? ov.hadithRefs : e.hadithRefs,
          sources: ov.sources !== undefined ? ov.sources : e.sources
        };
      });
    const custom = ((S.get().settings && S.get().settings.customEncyclopedia) || []).filter(e => e && e.visible !== false);
    const vis = (S.get().visibility) || {};
    const combined = [...custom, ...builtin];
    return combined.filter(e => {
      if (e.cat === "north_norway" && vis.encyclopediaNorthNorway === false) return false;
      if (e.cat === "foundations" && vis.encyclopediaFoundations === false) return false;
      if (e.cat === "dialogue_apologetics" && vis.encyclopediaDialogue === false) return false;
      if (e.cat === "scientific_miracles" && vis.encyclopediaSciMiracles === false) return false;
      if (e.cat === "linguistic_miracles" && vis.encyclopediaLangMiracles === false) return false;
      return true;
    });
  }

  function loadEncFavorites() {
    try {
      const a = JSON.parse(localStorage.getItem("nks_enc_favorites_v1") || "[]");
      return new Set(Array.isArray(a) ? a : []);
    } catch { return new Set(); }
  }
  function saveEncFavorites(setObj) {
    try { localStorage.setItem("nks_enc_favorites_v1", JSON.stringify(Array.from(setObj).slice(0, 80))); } catch {}
  }
  function loadDlgReadSet() {
    try {
      const a = JSON.parse(localStorage.getItem("nks_dlg_read_v1") || "[]");
      return new Set(Array.isArray(a) ? a : []);
    } catch { return new Set(); }
  }
  function saveDlgReadSet(setObj) {
    try { localStorage.setItem("nks_dlg_read_v1", JSON.stringify(Array.from(setObj).slice(0, 120))); } catch {}
  }
  function resolveQuranPageFromRef(refStr) {
    if (!refStr) return 0;
    const m = String(refStr).match(/(\d{1,3})\s*:/) || String(refStr).match(/\((\d{1,3})\)/);
    if (!m) return 0;
    const sNum = parseInt(m[1], 10);
    const hit = QURAN_SURAHS.find(s => s[0] === sNum);
    return hit ? hit[3] : 0;
  }

  const ENC_CAT_ICON_MAP = {
    all: "encyclopedia",
    foundations: "faith",
    dialogue_apologetics: "miracles-dialogue",
    scientific_miracles: "miracles-science",
    linguistic_miracles: "miracles-lang",
    north_norway: "north-norway",
    islam_pillars: "kaaba",
    iman_pillars: "faith",
    worship: "wudu",
    family_ethics: "family"
  };

  async function launchQafAiSearch(questionText, includeNorthCtx) {
    const s = S.get().settings || {};
    const ui = (window.NKS_ENCYCLOPEDIA_UI && (window.NKS_ENCYCLOPEDIA_UI[getLang()] || window.NKS_ENCYCLOPEDIA_UI.nb)) || {};
    const qafUrl = (s.qafUrl || "https://qaf.ai/").trim();
    const qafApi = (s.qafApiEndpoint || "").trim();

    let finalQ = String(questionText || "").trim();
    if (finalQ && includeNorthCtx) {
      const ctxMap = {
        nb: " (Bosatt i Nord-Norge – Harstad)",
        en: " (Living in Northern Norway – Harstad)",
        ar: " (أقيم في شمال النرويج – هارستاد)",
        so: " (Waxaan ku noolahay Waqooyiga Norway – Harstad)",
        tr: " (Kuzey Norveç – Harstad'da yaşıyorum)",
        ku: " (Li Bakurê Norwêcê – Harstad dijîm)",
        ur: " (شمالی ناروے – ہارسٹاڈ میں مقیم ہوں)",
        fa: " (ساکن شمال ناروی – هارستاد هستم)",
        ps: " (په شمالي ناروې – هارسټاد کې اوسېږم)"
      };
      const ctxTag = ctxMap[getLang()] || ctxMap.en;
      if (!finalQ.includes("Harstad") && !finalQ.includes("هارستاد")) finalQ += ctxTag;
    }

    if (finalQ && navigator.clipboard) {
      try { await navigator.clipboard.writeText(finalQ); } catch {}
    }

    // If an admin-configured Qaf API endpoint exists, query it live inside the modal
    if (qafApi && U.isSafeHttpsUrl && U.isSafeHttpsUrl(qafApi) && finalQ) {
      const replyEl = document.getElementById("enc-qaf-reply-box");
      if (replyEl) {
        replyEl.style.display = "block";
        replyEl.textContent = ui.qafApiLoading || "Loading...";
      }
      const qCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const qTimer = qCtrl ? setTimeout(() => qCtrl.abort(), 9000) : null;
      try {
        const res = await fetch(qafApi, {
          method: "POST",
          referrerPolicy: "no-referrer",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: finalQ, lang: getLang() }),
          ...(qCtrl ? { signal: qCtrl.signal } : {})
        });
        const data = await res.json();
        const ans = data && (data.answer || data.response || data.text);
        if (res.ok && ans && replyEl) {
          replyEl.textContent = ans;
          return;
        }
      } catch {}
      finally {
        if (qTimer) clearTimeout(qTimer);
      }
      if (replyEl) replyEl.textContent = ui.qafApiErr || "";
    }

    if (finalQ && typeof window.NKS_TOAST === "function") {
      window.NKS_TOAST(ui.qafCopied || "✅ Copied!", "success", 5500);
    }
    const targetUrl = finalQ ? (qafUrl + (qafUrl.includes("?") ? "&" : "?") + "q=" + encodeURIComponent(finalQ)) : qafUrl;
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  }



  const ENC_SHARE_CARD_BTN_9 = {
    nb: "🖼️ Del som bildekort (WhatsApp)",
    en: "🖼️ Share as Image Card (WhatsApp)",
    ar: "🖼️ مشاركة كبطاقة صورة (واتساب)",
    so: "🖼️ La wadaag Kaadh Sawir ah",
    tr: "🖼️ Görsel Kart Olarak Paylaş",
    ku: "🖼️ Wek Karta Wêneyî Parve bike",
    ur: "🖼️ بطور تصویری کارڈ شیئر کریں",
    fa: "🖼️ اشتراک به‌صورت کارت تصویری",
    ps: "🖼️ د انځور کارت په توګه شریک کړئ"
  };

  async function shareEncyclopediaCardImage(item) {
    if (!item) return;
    try {
      const W = 1080, H = 1080;
      const cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      const ctx = cv.getContext("2d");
      const isRtl = ["ar", "ur", "fa", "ps"].includes(getLang());
      const tStr = U.pickLang(item.title, getLang());
      const cStr = item.claim ? U.pickLang(item.claim, getLang()) : "";
      const bStr = U.pickLang(item.body, getLang());

      const isSci = item.cat === "scientific_miracles";
      const isDlg = item.cat === "dialogue_apologetics";
      const isLang = item.cat === "linguistic_miracles";

      const _shFb9 = ENC_MOD_FALLBACK_9[getLang()] || ENC_MOD_FALLBACK_9.nb;
      const langUi = { catLabel: _shFb9.catLang, modeLang: _shFb9.modeLang, ...((window.NKS_LANG_MIRACLES_UI && (window.NKS_LANG_MIRACLES_UI[getLang()] || window.NKS_LANG_MIRACLES_UI.nb)) || {}) };
      const sciUi = { catLabel: _shFb9.catSci, modeSci: _shFb9.modeSci, ...((window.NKS_SCI_MIRACLES_UI && (window.NKS_SCI_MIRACLES_UI[getLang()] || window.NKS_SCI_MIRACLES_UI.nb)) || {}) };
      const dlgUi = { ..._shFb9, ...((window.NKS_DIALOGUE_UI && (window.NKS_DIALOGUE_UI[getLang()] || window.NKS_DIALOGUE_UI.nb)) || {}) };

      const sectionLabel = isSci
        ? stripLeadingEmoji(sciUi.modeSci || "Scientific Signs")
        : (isDlg ? stripLeadingEmoji(dlgUi.modeDialogue || "Horizons of Certainty") : stripLeadingEmoji(langUi.modeLang || "Linguistic Miracles"));
      const deepLinkMode = isSci ? "science" : (isDlg ? "dialogue" : "lang");

      // Tailored rich gradient per encyclopedia track
      const gr = ctx.createLinearGradient(0, 0, W, H);
      if (isSci) {
        gr.addColorStop(0, "#082032");
        gr.addColorStop(0.55, "#0e435c");
        gr.addColorStop(1, "#071a29");
      } else if (isDlg) {
        gr.addColorStop(0, "#0b2239");
        gr.addColorStop(0.55, "#19395d");
        gr.addColorStop(1, "#091a2d");
      } else {
        gr.addColorStop(0, "#0b2239");
        gr.addColorStop(0.55, "#231f4c");
        gr.addColorStop(1, "#091a2d");
      }
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, W, H);

      // Ornate double gold frame
      ctx.strokeStyle = "#c99738";
      ctx.lineWidth = 6;
      ctx.strokeRect(32, 32, W - 64, H - 64);
      ctx.strokeStyle = "rgba(246,220,155,0.35)";
      ctx.lineWidth = 2;
      ctx.strokeRect(46, 46, W - 92, H - 92);

      // Top header ribbon
      ctx.textAlign = "center";
      ctx.direction = isRtl ? "rtl" : "ltr";
      ctx.fillStyle = "#f6dc9b";
      ctx.font = "700 27px system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif";
      ctx.fillText("Nor Kultursenter  •  " + sectionLabel, W / 2, 106);

      ctx.fillStyle = "#c99738";
      ctx.fillRect(W / 2 - 140, 126, 280, 4);

      // Main Title
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 39px system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif";
      const tLines = wrapCanvasLines(ctx, tStr, W - 160, 2);
      let y = 192;
      tLines.forEach(ln => { ctx.fillText(ln, W / 2, y); y += 50; });

      if (isLang && item.wordA && item.wordB) {
        // Side-by-side lexical pair cards
        const cardW = 468, cardH = 420, topY = y + 18;
        const leftX = 64, rightX = W - 64 - cardW;
        const cols = [
          { x: isRtl ? rightX : leftX, w: item.wordA, accent: "#c99738", pillBg: "#0b2239", pillFg: "#f6dc9b" },
          { x: isRtl ? leftX : rightX, w: item.wordB, accent: "#38bdf8", pillBg: "#c99738", pillFg: "#0b2239" }
        ];
        cols.forEach(col => {
          ctx.fillStyle = "rgba(255,255,255,0.97)";
          ctx.beginPath();
          ctx.roundRect(col.x, topY, cardW, cardH, 20);
          ctx.fill();
          ctx.fillStyle = col.accent;
          ctx.fillRect(col.x, topY, cardW, 10);

          ctx.fillStyle = col.pillBg;
          ctx.beginPath();
          ctx.roundRect(col.x + 28, topY + 28, cardW - 56, 54, 12);
          ctx.fill();
          ctx.fillStyle = col.pillFg;
          ctx.textAlign = "center";
          ctx.direction = "rtl";
          ctx.font = "800 28px system-ui, -apple-system, Tahoma, sans-serif";
          ctx.fillText(col.w.ar, col.x + cardW / 2, topY + 65);

          ctx.fillStyle = "#1e293b";
          ctx.direction = isRtl ? "rtl" : "ltr";
          ctx.textAlign = isRtl ? "right" : "left";
          ctx.font = "600 23px system-ui, -apple-system, Tahoma, sans-serif";
          const mLines = wrapCanvasLines(ctx, U.pickLang(col.w.meaning, getLang()), cardW - 52, 6);
          let my = topY + 122;
          const tx = isRtl ? (col.x + cardW - 26) : (col.x + 26);
          mLines.forEach(ml => { ctx.fillText(ml, tx, my); my += 33; });

          ctx.fillStyle = "#f1f5f9";
          ctx.beginPath();
          ctx.roundRect(col.x + 18, topY + cardH - 102, cardW - 36, 84, 12);
          ctx.fill();
          ctx.fillStyle = "#0b2239";
          ctx.textAlign = "center";
          ctx.direction = "rtl";
          ctx.font = "700 21px system-ui, -apple-system, Tahoma, sans-serif";
          const vLines = wrapCanvasLines(ctx, col.w.verse, cardW - 64, 2);
          let vy = topY + cardH - 64;
          vLines.forEach(vl => { ctx.fillText(vl, col.x + cardW / 2, vy); vy += 30; });
        });
        y = topY + cardH + 46;
      } else {
        // Illuminated Insight Card with optional Scientific Fact / Dialogue Question highlight box!
        const bx = 72, bw = W - 144, by = y + 12, bh = 550;
        ctx.fillStyle = "rgba(255,255,255,0.97)";
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 22);
        ctx.fill();
        ctx.fillStyle = isSci ? "#0284c7" : "#c99738";
        ctx.fillRect(bx, by, bw, 10);

        let curY = by + 48;
        const tx = isRtl ? (bx + bw - 42) : (bx + 42);
        ctx.direction = isRtl ? "rtl" : "ltr";
        ctx.textAlign = isRtl ? "right" : "left";

        if (cStr) {
          const boxBg = isSci ? "#f0f9ff" : "#fffbeb";
          const boxAccent = isSci ? "#0284c7" : "#c99738";
          const cLbl = isSci ? (sciUi.factLbl || "🔬 Scientific Fact:") : (isDlg ? (dlgUi.claimLbl || "❓ Question:") : (langUi.insightLbl || "💡 Insight:"));
          ctx.font = "600 23px system-ui, -apple-system, Tahoma, sans-serif";
          const cLines = wrapCanvasLines(ctx, cStr, bw - 110, 3);
          const ch = 46 + cLines.length * 32 + 16;
          ctx.fillStyle = boxBg;
          ctx.beginPath();
          ctx.roundRect(bx + 28, curY - 18, bw - 56, ch, 14);
          ctx.fill();
          ctx.fillStyle = boxAccent;
          ctx.fillRect(isRtl ? (bx + bw - 34) : (bx + 28), curY - 18, 6, ch);

          ctx.fillStyle = isSci ? "#0369a1" : "#92400e";
          ctx.font = "800 22px system-ui, -apple-system, Tahoma, sans-serif";
          ctx.fillText(cLbl, tx, curY + 14);
          let cy = curY + 48;
          ctx.fillStyle = "#0f172a";
          ctx.font = "600 22px system-ui, -apple-system, Tahoma, sans-serif";
          cLines.forEach(cl => { ctx.fillText(cl, tx, cy); cy += 32; });
          curY += ch + 22;
        }

        // Main prose summary
        ctx.fillStyle = "#0f172a";
        ctx.font = "600 26px system-ui, -apple-system, Tahoma, sans-serif";
        const maxBodyLines = cStr ? 7 : 10;
        const bLines = wrapCanvasLines(ctx, bStr, bw - 84, maxBodyLines);
        bLines.forEach((bl, idx) => {
          const txt = (idx === maxBodyLines - 1 && bStr.length > 260) ? (bl + "…") : bl;
          ctx.fillText(txt, tx, curY);
          curY += 40;
        });
        y = by + bh + 40;
      }

      // Quran Ref + Footer URL
      ctx.textAlign = "center";
      ctx.direction = "rtl";
      ctx.fillStyle = "#fde68a";
      ctx.font = "700 25px system-ui, -apple-system, Tahoma, sans-serif";
      if (item.quranRefs) {
        ctx.fillText("📖 " + item.quranRefs, W / 2, Math.min(H - 120, y + 14));
      }
      ctx.direction = "ltr";
      ctx.fillStyle = "rgba(255,255,255,0.86)";
      ctx.font = "700 24px system-ui, -apple-system, sans-serif";
      ctx.fillText("norkultursenter.no  •  Harstad", W / 2, H - 70);

      const blob = await new Promise(res => cv.toBlob(res, "image/png"));
      if (!blob) return;
      const fname = `nks-quran-${(item.id || "card").replace(/[^a-z0-9_-]/gi, "")}.png`;
      const fileObj = (typeof File !== "undefined") ? new File([blob], fname, { type: "image/png" }) : null;
      if (fileObj && navigator.share && navigator.canShare && navigator.canShare({ files: [fileObj] })) {
        await navigator.share({
          files: [fileObj],
          title: tStr,
          text: `${tStr}\nhttps://norkultursenter.no/?open=encyclopedia&mode=${deepLinkMode}`
        });
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fname;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      if (typeof window.NKS_TOAST === "function") {
        window.NKS_TOAST(isRtl ? "✅ تم تحميل بطاقة الصورة — يمكنك مشاركتها مباشرة عبر واتساب!" : "✅ Image card saved — ready to share on WhatsApp!", "success", 3200);
      }
    } catch {}
  }

  function renderEncyclopediaModal() {
    const body = document.getElementById("encyclopedia-modal-body");
    if (!body) return;
    saveEncSessionState();
    if (encState.activeGuide === "islam" || encState.activeGuide === "wudu" || encState.activeGuide === "prayer") {
      trackVisitorSection("guide_" + encState.activeGuide);
      trackVisitorSubSection("guide_" + encState.activeGuide);
    } else if (encState.activeCat === "dialogue_apologetics") { trackVisitorSection("enc_dialogue"); trackVisitorSubSection("enc_dialogue"); }
    else if (encState.activeCat === "scientific_miracles") { trackVisitorSection("enc_science"); trackVisitorSubSection("enc_science"); }
    else if (encState.activeCat === "linguistic_miracles") { trackVisitorSection("enc_lang"); trackVisitorSubSection("enc_lang"); }
    else if (encState.activeCat === "north_norway") { trackVisitorSection("enc_north"); trackVisitorSubSection("enc_north"); }
    else if (encState.activeCat === "foundations") { trackVisitorSection("enc_foundations"); trackVisitorSubSection("enc_foundations"); }
    else if (encState.activeCat === "islam_pillars") trackVisitorSubSection("enc_islam_pillars");
    else if (encState.activeCat === "iman_pillars") trackVisitorSubSection("enc_iman_pillars");
    else if (encState.activeCat === "worship") trackVisitorSubSection("enc_worship");
    else if (encState.activeCat === "family_ethics") trackVisitorSubSection("enc_family_ethics");
    const _visCheck = (S.get().visibility) || {};
    if (encState.activeGuide) {
      if ((encState.activeGuide === "islam" && _visCheck.guideEnterIslam === false) ||
          (encState.activeGuide === "wudu" && _visCheck.guideWudu === false) ||
          (encState.activeGuide === "prayer" && _visCheck.guidePrayer === false)) {
        encState.activeGuide = "";
      } else {
        if (!window.NKS_INTERACTIVE_GUIDES || typeof window.NKS_INTERACTIVE_GUIDES.renderInto !== "function") {
          body.innerHTML = `<div style="text-align:center;padding:38px 16px;font-weight:700;color:var(--andalus-deep);">⏳ ${U.escapeHtml((IG_HUB_FALLBACK[getLang()] || IG_HUB_FALLBACK.nb).h)}...</div>`;
          ensureInteractiveGuidesLoaded().then((ok) => {
            const m = document.getElementById("modal-encyclopedia");
            if (ok && m && m.classList.contains("open")) renderEncyclopediaModal();
            else if (!ok) body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[getLang()] || ENC_LOAD_ERR_9.nb).ig)}</div>`;
          });
          return;
        }
        window.NKS_INTERACTIVE_GUIDES.renderInto(
          body,
          encState.activeGuide,
          getLang(),
          _visCheck,
          () => { encState.activeGuide = ""; renderEncyclopediaModal(); },
          (nextKey) => { encState.activeGuide = nextKey || ""; renderEncyclopediaModal(); if (body) body.scrollTop = 0; }
        );
        return;
      }
    }
    const _reqMods = getRequiredEncModulesForCat(encState.activeCat);
    const _missingReq = _reqMods.filter(m => !isEncModuleReady(m));
    if (_missingReq.length) {
      const fbLbl = (ENCYCLOPEDIA_NAV_FALLBACK[getLang()] || ENCYCLOPEDIA_NAV_FALLBACK.nb).iconLabel;
      body.innerHTML = buildEncyclopediaSkeletonHtml(fbLbl);
      ensureEncyclopediaForCat(encState.activeCat).then((ok) => {
        if (ok) {
          updateCommunityToolLabels();
          const m = document.getElementById("modal-encyclopedia");
          if (m && m.classList.contains("open")) renderEncyclopediaModal();
        } else {
          body.innerHTML = `<div class="alert-box alert-warn">${U.escapeHtml((ENC_LOAD_ERR_9[getLang()] || ENC_LOAD_ERR_9.nb).enc)}</div>`;
        }
      });
      return;
    }
    // Kick off gentle idle background prefetch of remaining encyclopedia tabs
    scheduleEncBackgroundPrefetch();
    const _encFb9 = ENC_MOD_FALLBACK_9[getLang()] || ENC_MOD_FALLBACK_9.nb;
    const rawEncUi = (window.NKS_ENCYCLOPEDIA_UI && (window.NKS_ENCYCLOPEDIA_UI[getLang()] || window.NKS_ENCYCLOPEDIA_UI.nb)) || {};
    const dlgUi = { ..._encFb9, ...((window.NKS_DIALOGUE_UI && (window.NKS_DIALOGUE_UI[getLang()] || window.NKS_DIALOGUE_UI.nb)) || {}) };
    const sciUi = { catLabel: _encFb9.catSci, modeSci: _encFb9.modeSci, ...((window.NKS_SCI_MIRACLES_UI && (window.NKS_SCI_MIRACLES_UI[getLang()] || window.NKS_SCI_MIRACLES_UI.nb)) || {}) };
    const langUi = { catLabel: _encFb9.catLang, modeLang: _encFb9.modeLang, ...((window.NKS_LANG_MIRACLES_UI && (window.NKS_LANG_MIRACLES_UI[getLang()] || window.NKS_LANG_MIRACLES_UI.nb)) || {}) };
    const dlgScholars = Array.isArray(window.NKS_DIALOGUE_SCHOLARS) ? window.NKS_DIALOGUE_SCHOLARS : [];
    const scholarById = {};
    dlgScholars.forEach(sc => { if (sc && sc.id) scholarById[sc.id] = sc; });

    const ui = mergeUiWithCms("encyclopedia", rawEncUi);
    const cats = {
      ...(ui.cats || {}),
      dialogue_apologetics: dlgUi.catLabel || "✨ Horizons of Certainty & Dialogue",
      scientific_miracles: sciUi.catLabel || "🔭 Scientific Signs & Cosmic Verses",
      linguistic_miracles: langUi.catLabel || "✒️ Linguistic & Rhetorical Miracles"
    };
    const vis = (S.get().visibility) || {};
    const showNorth = vis.encyclopediaNorthNorway !== false;
    const showFound = vis.encyclopediaFoundations !== false;
    const showDialogue = vis.encyclopediaDialogue !== false;
    const showSciMiracles = vis.encyclopediaSciMiracles !== false;
    const showLangMiracles = vis.encyclopediaLangMiracles !== false;
    if (!showNorth && encState.activeCat === "north_norway") encState.activeCat = "all";
    if (!showFound && encState.activeCat === "foundations") encState.activeCat = "all";
    if (!showDialogue && encState.activeCat === "dialogue_apologetics") encState.activeCat = "all";
    if (!showSciMiracles && encState.activeCat === "scientific_miracles") encState.activeCat = "all";
    if (!showLangMiracles && encState.activeCat === "linguistic_miracles") encState.activeCat = "all";

    const isDialogueMode = encState.activeCat === "dialogue_apologetics";
    const isSciMode = encState.activeCat === "scientific_miracles";
    const isLangMode = encState.activeCat === "linguistic_miracles";
    const encFavSet = loadEncFavorites();
    const dlgReadSet = loadDlgReadSet();
    const allEntries = getAllEncyclopediaEntries();
    const q = encState.searchQuery.trim().toLowerCase();
    const filtered = allEntries.filter(item => {
      if (encState.activeCat !== "all" && item.cat !== encState.activeCat) return false;
      if (encState.favOnly && !encFavSet.has(item.id)) return false;
      if (isSciMode) {
        if (encState.sciDomain !== "all" && item.domain !== encState.sciDomain) return false;
      }
      if (isLangMode) {
        if (encState.langGate !== "all" && item.gate !== encState.langGate) return false;
      }
      if (isDialogueMode) {
        if (encState.dialoguePath !== "all" && item.path !== encState.dialoguePath) return false;
        if (encState.dialogueTopic !== "all" && item.topicTag !== encState.dialogueTopic) return false;
        if (encState.dialogueScholar !== "all") {
          const sList = Array.isArray(item.scholars) ? item.scholars : (item.scholar ? [item.scholar] : []);
          if (!sList.includes(encState.dialogueScholar)) return false;
        }
      }
      if (!q) return true;
      const claimHay = item.claim ? `${U.pickLang(item.claim, getLang())} ${U.pickLang(item.claim, "ar")} ${U.pickLang(item.claim, "nb")}` : "";
      const schHay = (Array.isArray(item.scholars) ? item.scholars : []).map(id => scholarById[id] ? `${U.pickLang(scholarById[id].name, getLang())} ${U.pickLang(scholarById[id].name, "ar")}` : id).join(" ");
      const hay = `${U.pickLang(item.title, getLang())} ${claimHay} ${U.pickLang(item.body, getLang())} ${schHay} ${U.pickLang(item.title, "ar")} ${U.pickLang(item.title, "nb")}`.toLowerCase();
      return hay.includes(q);
    });

    const cmsEnc = getSiteCms();
    const enOv = cmsEnc.enumOverrides || {};
    const baseEnums = (Array.isArray(window.NKS_ENUMBERS_DATA) ? window.NKS_ENUMBERS_DATA : [])
      .filter(en => !(enOv[en.code] && enOv[en.code].hidden))
      .map(en => {
        const o = enOv[en.code];
        return o ? { ...en, code: o.code || en.code, status: o.status || en.status, info: o.info ? { ...(en.info || {}), ...o.info } : en.info } : en;
      });
    const custEnums = (Array.isArray(cmsEnc.customEnums) ? cmsEnc.customEnums : []).filter(en => en && en.visible !== false);
    const enumData = [...custEnums, ...baseEnums];
    const eq = (encState.enumQuery || encState.searchQuery).trim().toLowerCase();
    const filteredEnums = enumData.filter(en => {
      if (!eq) return true;
      return `${en.code} ${U.pickLang(en.info, getLang())} ${en.info.nb || ""} ${en.info.ar || ""}`.toLowerCase().includes(eq);
    });
    const showEnumsTable = showNorth && (encState.activeCat === "north_norway" || (q && filteredEnums.length > 0));

    const catOrder = ["all", ...(showDialogue ? ["dialogue_apologetics"] : []), ...(showSciMiracles ? ["scientific_miracles"] : []), ...(showLangMiracles ? ["linguistic_miracles"] : []), ...(showFound ? ["foundations"] : []), ...(showNorth ? ["north_norway"] : []), "islam_pillars", "iman_pillars", "worship", "family_ethics"];
    const knownLazyCounts = { dialogue_apologetics: 42, scientific_miracles: 14, linguistic_miracles: 52 };
    const catCounts = {};
    catOrder.forEach(c => {
      if (c === "all") return;
      const loadedCnt = allEntries.filter(e => e.cat === c).length;
      catCounts[c] = loadedCnt > 0 ? loadedCnt : (knownLazyCounts[c] || 0);
    });
    catCounts.all = catOrder.filter(c => c !== "all").reduce((acc, c) => acc + (catCounts[c] || 0), 0);

    const isNorthMode = encState.activeCat === "north_norway";
    const origin = getSiteOriginUrl();

    const entryById = {};
    allEntries.forEach(e => { if (e && e.id) entryById[e.id] = e; });

    let effectiveLimit = encState.visibleLimit;
    if (encState.openEntryId) {
      const openIdx = filtered.findIndex(it => it && it.id === encState.openEntryId);
      if (openIdx >= effectiveLimit) effectiveLimit = openIdx + 1;
    }
    const visibleItems = filtered.slice(0, effectiveLimit);
    const hasMoreCards = filtered.length > visibleItems.length;
    const pgUi = ENC_PAGINATION_UI[getLang()] || ENC_PAGINATION_UI.nb;

    const buildEncCardBodyHtml = (item) => {
      const tStr = U.pickLang(item.title, getLang());
      const claimStr = item.claim ? U.pickLang(item.claim, getLang()) : "";
      const bStr = U.pickLang(item.body, getLang());
      const isNorthItem = item.cat === "north_norway";
      const isDlgItem = item.cat === "dialogue_apologetics";
      const isSciItem = item.cat === "scientific_miracles";
      const isLangItem = item.cat === "linguistic_miracles";
      const isRichItem = isDlgItem || isSciItem || isLangItem;
      const itemScholars = (Array.isArray(item.scholars) ? item.scholars : (item.scholar ? [item.scholar] : []))
        .map(sid => scholarById[sid])
        .filter(Boolean);
      const nextEntry = (isDlgItem && item.nextId && entryById[item.nextId]) ? entryById[item.nextId] : null;
      const qRef = String(item.quranRefs || "").trim();
      const hRef = String(item.hadithRefs || "").trim();
      const sRef = String(item.sources || "").trim();
      const hasDoc = Boolean(qRef || hRef || sRef);
      const docHtml = hasDoc ? `
        <div class="enc-doc-box">
          <div class="enc-doc-badge">${U.escapeHtml(ui.verifiedBadge || "✓ Verified by Quran & Sunnah")}</div>
          ${qRef ? `<div class="enc-doc-row"><strong>${U.escapeHtml(ui.quranLbl || "📖 Quran:")}</strong> ${formatLocalizedQuranRefHtml(qRef, getLang())}${(() => { const pg = resolveQuranPageFromRef(qRef); return pg ? ` <button type="button" class="btn btn-outline btn-sm dlg-open-quran-ref" data-qr-ref-page="${pg}" style="padding:1px 8px;font-size:0.74rem;margin-inline-start:6px;">${U.escapeHtml(dlgUi.openQuranBtn || "📖 Mushaf")}</button>` : ""; })()}</div>` : ""}
          ${hRef ? `<div class="enc-doc-row"><strong>${U.escapeHtml(ui.hadithLbl || "📜 Sunnah:")}</strong> <span dir="rtl" lang="ar">${U.escapeHtml(hRef)}</span></div>` : ""}
          ${sRef ? `<div class="enc-doc-row enc-doc-sources"><strong>${U.escapeHtml(ui.sourceLbl || "📚 Sources:")}</strong> <span>${U.escapeHtml(sRef)}</span></div>` : ""}
        </div>` : "";
      const lexCompareHtml = (isLangItem && item.wordA && item.wordB) ? `
        <div class="lex-compare-wrap">
          <div class="lex-compare-head">${U.escapeHtml(langUi.compareHead || "⚖️ Side-by-Side Lexical Comparison:")}</div>
          <div class="lex-compare-grid">
            <div class="lex-col is-a">
              <div class="lex-word-badge" dir="rtl" lang="ar">${U.escapeHtml(item.wordA.ar)}</div>
              <p class="lex-meaning">${U.escapeHtml(U.pickLang(item.wordA.meaning, getLang()))}</p>
              <div class="lex-verse" dir="rtl" lang="ar">${U.escapeHtml(item.wordA.verse)}</div>
            </div>
            <div class="lex-col is-b">
              <div class="lex-word-badge" dir="rtl" lang="ar">${U.escapeHtml(item.wordB.ar)}</div>
              <p class="lex-meaning">${U.escapeHtml(U.pickLang(item.wordB.meaning, getLang()))}</p>
              <div class="lex-verse" dir="rtl" lang="ar">${U.escapeHtml(item.wordB.verse)}</div>
            </div>
          </div>
        </div>` : "";
      const claimHtml = lexCompareHtml + (claimStr ? `
        <div class="${isSciItem ? "sci-fact-box" : (isLangItem ? "lang-claim-box" : "dlg-claim-box")}">
          <strong>${U.escapeHtml(isSciItem ? (sciUi.factLbl || "🔬 Scientific Fact:") : (isLangItem ? (langUi.insightLbl || "💡 Linguistic Insight:") : (dlgUi.claimLbl || "❓ Question:")))}</strong>
          <p>${U.escapeHtml(claimStr)}</p>
        </div>` : "");
      const scholarsChipsHtml = itemScholars.length ? `
        <div class="dlg-scholars-row">
          <span class="dlg-scholars-lbl">${U.escapeHtml(dlgUi.scholarsTag || "🎓 Scholars:")}</span>
          ${itemScholars.map(sc => `<button type="button" class="dlg-scholar-chip" data-dlg-scholar="${U.escapeHtml(sc.id)}">${U.escapeHtml(U.pickLang(sc.name, getLang()))}</button>`).join("")}
        </div>` : "";
      const isFav = encFavSet.has(item.id);
      const favBtnHtml = `<button type="button" class="btn ${isFav ? "btn-gold" : "btn-outline"} btn-sm enc-fav-toggle" data-enc-fav="${U.escapeHtml(item.id)}">${U.escapeHtml(isFav ? (dlgUi.favSaved || "⭐") : (dlgUi.favAdd || "☆"))}</button>`;
      const cleanVidUrl = (item.videoUrl && U && typeof U.sanitizeVideoEmbedUrl === "function") ? U.sanitizeVideoEmbedUrl(item.videoUrl) : "";
      const videoSlotHtml = cleanVidUrl ? `
        <div class="dlg-video-slot" data-dlg-vid-box="${U.escapeHtml(item.id)}">
          <button type="button" class="btn btn-outline btn-sm dlg-load-video-btn" data-dlg-load-video="${U.escapeHtml(cleanVidUrl)}" data-dlg-vid-target="${U.escapeHtml(item.id)}">
            ${U.escapeHtml(dlgUi.watchVideoBtn || "▶️ Watch Video")}
          </button>
        </div>` : "";
      const pdfOneMeta = DOC_PDF_BTN_9[getLang()] || DOC_PDF_BTN_9.nb;
      const printOneBtnHtml = isRichItem ? `
        <button type="button" class="btn btn-sm btn-pdf-save" data-dlg-pdf-one="${U.escapeHtml(item.id)}" title="${U.escapeHtml(pdfOneMeta.title)}">⬇️ PDF</button>
        <button type="button" class="btn btn-outline btn-sm dlg-print-one-btn" data-dlg-print-one="${U.escapeHtml(item.id)}">
          ${U.escapeHtml(isLangItem ? (langUi.printOneBtn || "🖨️ Print A4") : (isSciItem ? (sciUi.printOneBtn || "🖨️ Print A4") : (dlgUi.printOneBtn || "🖨️ Print A4")))}
        </button><button type="button" class="btn btn-gold btn-sm lang-share-card-btn" data-lang-share-id="${U.escapeHtml(item.id)}">${U.escapeHtml(ENC_SHARE_CARD_BTN_9[getLang()] || ENC_SHARE_CARD_BTN_9.nb)}</button>` : "";
      const nextPathHtml = nextEntry ? `
        <button type="button" class="btn btn-gold btn-sm dlg-next-btn" data-dlg-jump="${U.escapeHtml(nextEntry.id)}">
          ${U.escapeHtml(dlgUi.nextStepBtn || "Next →")}
        </button>` : "";
      const bk9Card = ENC_BOOKLET_9[getLang()] || ENC_BOOKLET_9.nb;
      const ct9Card = ENC_CARD_TOOLS_9[getLang()] || ENC_CARD_TOOLS_9.nb;
      const toolShortcutHtml =
        (item.id === "enc_isl_2" ? `<button type="button" class="btn btn-gold btn-sm" data-enc-action="prayer_guide">${U.escapeHtml(bk9Card.openPrayer)}</button>` : "") +
        (item.id === "enc_isl_3" || item.id === "enc_nn_3" ? `<button type="button" class="btn btn-gold btn-sm" data-enc-action="zakat_calc">${U.escapeHtml(bk9Card.openZakat)}</button>` : "") +
        (item.id === "enc_isl_4" ? `<button type="button" class="btn btn-gold btn-sm" data-enc-action="north_cat">${U.escapeHtml(bk9Card.openNorth)}</button>` : "") +
        (item.id === "enc_wor_1" ? `<button type="button" class="btn btn-gold btn-sm" data-enc-action="wudu_guide">${U.escapeHtml(bk9Card.openWudu)}</button>` : "");

      return `
        ${claimHtml}
        ${isDlgItem && dlgUi.answerLbl ? `<div class="dlg-answer-head">${U.escapeHtml(dlgUi.answerLbl)}</div>` : ""}
        <div class="enc-item-text">${formatEncEssayHtml(bStr)}</div>
        ${buildEncScholarQuoteHtml(item, false)}
        ${videoSlotHtml}
        ${scholarsChipsHtml}
        ${docHtml}
        <div class="enc-item-foot">
          <div class="enc-foot-quick">
            <button type="button" class="btn-wa-share" data-wa-enc-id="${U.escapeHtml(item.id)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
            <button type="button" class="btn btn-outline btn-sm btn-enc-copy-link" data-enc-copy-link="${U.escapeHtml(resolveEncEntryDeepLink(item))}" title="${U.escapeHtml(ct9Card.copyTitle)}">${U.escapeHtml(ct9Card.copyBtn)}</button>
            ${favBtnHtml}
            ${isRichItem ? `<button type="button" class="btn ${dlgReadSet.has(item.id) ? "btn-primary" : "btn-outline"} btn-sm dlg-read-toggle" data-dlg-read-id="${U.escapeHtml(item.id)}">${U.escapeHtml(dlgReadSet.has(item.id) ? (dlgUi.markUnreadBtn || "✓ Read") : (dlgUi.markReadBtn || "✓ Mark Read"))}</button>` : ""}
            <button type="button" class="btn btn-outline btn-sm enc-ask-qaf-topic" data-qaf-q="${U.escapeHtml(tStr)}" data-qaf-north="${isNorthItem ? "1" : "0"}">${nksIcoImg("qaf-ai", "nks-ico-inline")} ${U.escapeHtml(stripLeadingEmoji(ui.qafBtn || "Qaf AI ↗"))}</button>
          </div>
          <div class="enc-foot-primary">
            ${printOneBtnHtml}
            ${toolShortcutHtml}
            ${nextPathHtml}
            ${(() => {
              const curIdx = filtered.findIndex(x => x && x.id === item.id);
              const prevIt = curIdx > 0 ? filtered[curIdx - 1] : null;
              const nextIt = (curIdx >= 0 && curIdx < filtered.length - 1) ? filtered[curIdx + 1] : null;
              return (prevIt ? `<button type="button" class="btn btn-outline btn-sm" data-enc-step-id="${U.escapeHtml(prevIt.id)}">${U.escapeHtml(bk9Card.prevCard || "←")}</button>` : "")
                + (nextIt ? `<button type="button" class="btn btn-outline btn-sm" data-enc-step-id="${U.escapeHtml(nextIt.id)}">${U.escapeHtml(bk9Card.nextCard || "→")}</button>` : "");
            })()}
            ${bStr.length > 900 ? `<button type="button" class="btn btn-outline btn-sm btn-enc-card-top" data-enc-card-top="enc-card-${U.escapeHtml(item.id)}" title="${U.escapeHtml(ct9Card.topTitle)}">${U.escapeHtml(ct9Card.topBtn)}</button>` : ""}
          </div>
        </div>`;
    };

    const cardsHtml = visibleItems.length ? visibleItems.map((item, idx) => {
      const tStr = U.pickLang(item.title, getLang());
      const bStr = U.pickLang(item.body, getLang());
      const catLabel = cats[item.cat] || item.cat;
      const isNorthItem = item.cat === "north_norway";
      const isDlgItem = item.cat === "dialogue_apologetics";
      const isSciItem = item.cat === "scientific_miracles";
      const isLangItem = item.cat === "linguistic_miracles";
      const isRichItem = isDlgItem || isSciItem || isLangItem;
      const hasDoc = Boolean(String(item.quranRefs || "").trim() || String(item.hadithRefs || "").trim() || String(item.sources || "").trim());
      const isOpen = (encState.openEntryId && encState.openEntryId === item.id) || (!encState.openEntryId && idx === 0 && (q || encState.activeCat !== "all"));
      return `
        <details class="enc-item ${isNorthItem ? "is-north" : ""} ${isDlgItem ? "is-dialogue" : ""}" id="enc-card-${U.escapeHtml(item.id)}" ${isOpen ? "open" : ""}>
          <summary>
            <span class="enc-sum-title">${nksIcoImg(ENC_CAT_ICON_MAP[item.cat] || "encyclopedia", "enc-item-ico")}<span>${U.escapeHtml(tStr)}</span></span>
            <span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
              ${(isSciItem && item.domain && sciUi.domains && sciUi.domains[item.domain]) ? `<span class="sci-domain-pill">${U.escapeHtml(sciUi.domains[item.domain])}</span>` : ""}
              ${(isLangItem && item.gate && langUi.gates && langUi.gates[item.gate]) ? `<span class="lang-gate-pill">${U.escapeHtml(langUi.gates[item.gate])}</span>` : ""}
              ${isRichItem ? `<span class="dlg-read-time">⏱️ ${Math.max(1, Math.round(bStr.split(/\s+/).filter(Boolean).length / 170))} ${U.escapeHtml(dlgUi.readMin || "min")}</span>` : ""}
              ${(isRichItem && dlgReadSet.has(item.id)) ? `<span class="dlg-read-pill">${U.escapeHtml(dlgUi.readBadge || "✓ Read")}</span>` : ""}
              ${hasDoc ? `<span class="enc-verified-pill">✓</span>` : ""}
              <span class="hg-badge ${isNorthItem ? "is-green" : (isDlgItem ? "is-gold" : "")}">${U.escapeHtml(catLabel)}</span>
            </span>
          </summary>
          <div class="enc-item-body" data-lazy-body="${isOpen ? "0" : "1"}">${isOpen ? buildEncCardBodyHtml(item) : ""}</div>
        </details>`;
    }).join("") : `<div class="alert-box alert-warn">${U.escapeHtml(ui.empty || "")}</div>`;

    const activeScholarObj = (encState.dialogueScholar !== "all" && scholarById[encState.dialogueScholar]) ? scholarById[encState.dialogueScholar] : null;
    const langEntriesAll = allEntries.filter(e => e.cat === "linguistic_miracles");
    const langGateKeys = ["lexical_pairs", "rhetoric_touches", "asbab_nuzul", "raqaiq_surahs"];
    const dailyLangGem = langEntriesAll.length ? langEntriesAll[Math.floor(Date.now() / 86400000) % langEntriesAll.length] : null;
    const langTopHtml = isLangMode ? `
      <div class="lang-banner">
        <h4>${U.escapeHtml(langUi.bannerTitle || "✒️ Linguistic & Rhetorical Miracles")}</h4>
        <div class="dlg-charter-verse" dir="rtl" lang="ar">${U.escapeHtml(langUi.bannerVerse || "")}</div>
        <p>${U.escapeHtml(langUi.bannerBody || "")}</p>
        ${dailyLangGem ? `<button type="button" class="btn btn-gold btn-sm" id="btn-lang-daily-gem" data-gem-id="${U.escapeHtml(dailyLangGem.id)}" style="margin-top:9px;">${U.escapeHtml(langUi.dailyTouchBtn || "✨ Today's Gem")}: ${U.escapeHtml(U.pickLang(dailyLangGem.title, getLang()))}</button>` : ""}
      </div>
      ${(() => {
        const pool = encState.langGate === "all" ? langEntriesAll : langEntriesAll.filter(e => e.gate === encState.langGate);
        const rCnt = pool.filter(e => dlgReadSet.has(e.id)).length;
        const pct = pool.length ? Math.round((rCnt / pool.length) * 100) : 0;
        return `
        <div class="dlg-progress-bar">
          <div class="dlg-progress-meta">
            <span>✒️ <strong>${U.escapeHtml(dlgUi.progLbl || "Progress:")}</strong> <span dir="ltr">${rCnt} / ${pool.length} (${pct}%)</span></span>
          </div>
          <div class="dlg-progress-track"><div class="dlg-progress-fill" style="width:${pct}%;"></div></div>
        </div>`;
      })()}
      <div class="dlg-filter-panel">
        <div class="dlg-search-row">
          <input type="search" id="lang-inline-search" class="form-control" value="${U.escapeHtml(encState.searchQuery)}" placeholder="${U.escapeHtml(langUi.searchPh || ui.searchPh || "")}" />
          <button type="button" class="btn btn-outline btn-sm btn-enc-mob-filters" data-enc-mob-filters="1" aria-expanded="false">${U.escapeHtml((MOBILE_UI_9[getLang()] || MOBILE_UI_9.nb).filters)}</button>
          <button type="button" class="btn ${encState.favOnly ? "btn-primary" : "btn-outline"} btn-sm" id="btn-enc-fav-filter" style="white-space:nowrap;">${U.escapeHtml(dlgUi.favFilter || "⭐ Reading List")} (${encFavSet.size})</button>
          <button type="button" class="btn btn-sm btn-pdf-save" id="btn-dlg-pdf-track" style="white-space:nowrap;" title="${U.escapeHtml((DOC_PDF_BTN_9[getLang()] || DOC_PDF_BTN_9.nb).title)}">⬇️ PDF</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-dlg-print-track" style="white-space:nowrap;">${U.escapeHtml(langUi.printAllBtn || "🖨️ Print A4")}</button>
        </div>
        <div class="dlg-filter-group">
          <div class="dlg-filter-lbl">${U.escapeHtml(langUi.gatesLbl || "Category:")}</div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${encState.langGate === "all" ? "active" : ""}" data-lang-gate="all">${U.escapeHtml(langUi.allGates || "All (52)")}</button>
            ${langGateKeys.map(gk => {
              const cnt = langEntriesAll.filter(e => e.gate === gk).length;
              return cnt ? `<button type="button" class="filter-pill ${encState.langGate === gk ? "active" : ""}" data-lang-gate="${gk}">${U.escapeHtml((langUi.gates && langUi.gates[gk]) || gk)}</button>` : "";
            }).join("")}
          </div>
        </div>
      </div>` : "";
    const sciEntriesAll = allEntries.filter(e => e.cat === "scientific_miracles");
    const sciDomainKeys = ["cosmos", "medicine", "earth_seas", "biology", "scientists"];
    const sciTopHtml = isSciMode ? `
      <div class="sci-banner">
        <h4>${U.escapeHtml(sciUi.bannerTitle || "🌌 Scientific Signs in the Quran")}</h4>
        <div class="dlg-charter-verse">${U.escapeHtml(sciUi.bannerVerse || "")}</div>
        <p>${U.escapeHtml(sciUi.bannerBody || "")}</p>
      </div>
      ${(() => {
        const pool = encState.sciDomain === "all" ? sciEntriesAll : sciEntriesAll.filter(e => e.domain === encState.sciDomain);
        const rCnt = pool.filter(e => dlgReadSet.has(e.id)).length;
        const pct = pool.length ? Math.round((rCnt / pool.length) * 100) : 0;
        return `
        <div class="dlg-progress-bar">
          <div class="dlg-progress-meta">
            <span>🔭 <strong>${U.escapeHtml(dlgUi.progLbl || "Progress:")}</strong> <span dir="ltr">${rCnt} / ${pool.length} (${pct}%)</span></span>
          </div>
          <div class="dlg-progress-track"><div class="dlg-progress-fill" style="width:${pct}%;"></div></div>
        </div>`;
      })()}
      <div class="dlg-filter-panel">
        <div class="dlg-search-row">
          <input type="search" id="sci-inline-search" class="form-control" value="${U.escapeHtml(encState.searchQuery)}" placeholder="${U.escapeHtml(sciUi.searchPh || ui.searchPh || "")}" />
          <button type="button" class="btn btn-outline btn-sm btn-enc-mob-filters" data-enc-mob-filters="1" aria-expanded="false">${U.escapeHtml((MOBILE_UI_9[getLang()] || MOBILE_UI_9.nb).filters)}</button>
          <button type="button" class="btn ${encState.favOnly ? "btn-primary" : "btn-outline"} btn-sm" id="btn-enc-fav-filter" style="white-space:nowrap;">${U.escapeHtml(dlgUi.favFilter || "⭐ Reading List")} (${encFavSet.size})</button>
          <button type="button" class="btn btn-sm btn-pdf-save" id="btn-dlg-pdf-track" style="white-space:nowrap;" title="${U.escapeHtml((DOC_PDF_BTN_9[getLang()] || DOC_PDF_BTN_9.nb).title)}">⬇️ PDF</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-dlg-print-track" style="white-space:nowrap;">${U.escapeHtml(sciUi.printAllBtn || "🖨️ Print A4")}</button>
        </div>
        <div class="dlg-filter-group">
          <div class="dlg-filter-lbl">${U.escapeHtml(sciUi.domainsLbl || "Scientific Field:")}</div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${encState.sciDomain === "all" ? "active" : ""}" data-sci-domain="all">${U.escapeHtml(sciUi.allDomains || "All Fields")}</button>
            ${sciDomainKeys.map(dk => {
              const cnt = sciEntriesAll.filter(e => e.domain === dk).length;
              return cnt ? `<button type="button" class="filter-pill ${encState.sciDomain === dk ? "active" : ""}" data-sci-domain="${dk}">${U.escapeHtml((sciUi.domains && sciUi.domains[dk]) || dk)} (${cnt})</button>` : "";
            }).join("")}
          </div>
        </div>
      </div>` : "";
    const dlgEntriesAll = allEntries.filter(e => e.cat === "dialogue_apologetics");
    const dialogueControlsHtml = (isDialogueMode && showDialogue) ? `
      <div class="dlg-charter-box">
        <h4>${U.escapeHtml(dlgUi.charterTitle || "")}</h4>
        <blockquote class="dlg-charter-verse">${U.escapeHtml(dlgUi.charterVerse || "")}</blockquote>
        <p>${U.escapeHtml(dlgUi.charterBody || "")}</p>
      </div>

      ${Array.isArray(dlgUi.rules) && dlgUi.rules.length ? `
        <details class="dlg-rules-card">
          <summary>${U.escapeHtml(dlgUi.rulesTitle || "")}</summary>
          <ul class="dlg-rules-list">${dlgUi.rules.map(r => `<li>${U.escapeHtml(r)}</li>`).join("")}</ul>
        </details>` : ""}

      ${(() => {
        const trackPool = encState.dialoguePath === "all" ? dlgEntriesAll : dlgEntriesAll.filter(e => e.path === encState.dialoguePath);
        const readCnt = trackPool.filter(e => dlgReadSet.has(e.id)).length;
        const pct = trackPool.length ? Math.round((readCnt / trackPool.length) * 100) : 0;
        return `
        <div class="dlg-progress-bar">
          <div class="dlg-progress-meta">
            <span>📚 <strong>${U.escapeHtml(dlgUi.progLbl || "Progress:")}</strong> <span dir="ltr">${readCnt} / ${trackPool.length} (${pct}%)</span></span>
          </div>
          <div class="dlg-progress-track"><div class="dlg-progress-fill" style="width:${pct}%;"></div></div>
        </div>`;
      })()}
      <div class="dlg-filter-panel">
        <div class="dlg-search-row">
          <input type="search" id="dlg-inline-search" class="form-control" value="${U.escapeHtml(encState.searchQuery)}" placeholder="${U.escapeHtml(dlgUi.searchPh || ui.searchPh || "")}" />
          <button type="button" class="btn btn-gold btn-sm" id="btn-dlg-daily-pick" style="white-space:nowrap;">${U.escapeHtml(dlgUi.dailyPickBtn || "✨ Today's Pick")}</button>
          <button type="button" class="btn btn-outline btn-sm btn-enc-mob-filters" data-enc-mob-filters="1" aria-expanded="false">${U.escapeHtml((MOBILE_UI_9[getLang()] || MOBILE_UI_9.nb).filters)}</button>
          <button type="button" class="btn ${encState.favOnly ? "btn-primary" : "btn-outline"} btn-sm" id="btn-enc-fav-filter" style="white-space:nowrap;">${U.escapeHtml(dlgUi.favFilter || "⭐ Reading List")} (${encFavSet.size})</button>
          <button type="button" class="btn btn-sm btn-pdf-save" id="btn-dlg-pdf-track" style="white-space:nowrap;" title="${U.escapeHtml((DOC_PDF_BTN_9[getLang()] || DOC_PDF_BTN_9.nb).title)}">⬇️ PDF</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-dlg-print-track" style="white-space:nowrap;">${U.escapeHtml(dlgUi.printTrackBtn || "🖨️ Print A4")}</button>
        </div>
        <div class="dlg-filter-group">
          <div class="dlg-filter-lbl">${U.escapeHtml(dlgUi.pathsLbl || "")}</div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${encState.dialoguePath === "all" ? "active" : ""}" data-dlg-path="all">${U.escapeHtml(dlgUi.allPaths || "All")} (${dlgEntriesAll.length})</button>
            ${["mustafa_mahmoud", "christian_dialogue", "western_misconceptions", "rational_faith"].map(pk => {
              const pCnt = dlgEntriesAll.filter(e => e.path === pk).length;
              return `<button type="button" class="filter-pill ${encState.dialoguePath === pk ? "active" : ""}" data-dlg-path="${pk}">${U.escapeHtml((dlgUi.paths && dlgUi.paths[pk]) || pk)} (${pCnt})</button>`;
            }).join("")}
          </div>
        </div>
        <div class="dlg-filter-group">
          <div class="dlg-filter-lbl">${U.escapeHtml(dlgUi.topicsLbl || "")}</div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${encState.dialogueTopic === "all" ? "active" : ""}" data-dlg-topic="all">${U.escapeHtml(dlgUi.allTopics || "All Topics")}</button>
            ${Object.keys(dlgUi.topics || {}).map(tk => {
              const tCnt = dlgEntriesAll.filter(e => e.topicTag === tk).length;
              return tCnt ? `<button type="button" class="filter-pill ${encState.dialogueTopic === tk ? "active" : ""}" data-dlg-topic="${tk}">#${U.escapeHtml(dlgUi.topics[tk])} (${tCnt})</button>` : "";
            }).join("")}
          </div>
        </div>
        <div class="dlg-filter-group">
          <div class="dlg-filter-lbl">${U.escapeHtml(dlgUi.scholarsLbl || "")}</div>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${encState.dialogueScholar === "all" ? "active" : ""}" data-dlg-scholar="all">${U.escapeHtml(dlgUi.allScholars || "All Scholars")}</button>
            ${dlgScholars.map(sc => `<button type="button" class="filter-pill ${encState.dialogueScholar === sc.id ? "active" : ""}" data-dlg-scholar="${U.escapeHtml(sc.id)}">🎓 ${U.escapeHtml(U.pickLang(sc.name, getLang()))}</button>`).join("")}
          </div>
        </div>
        ${activeScholarObj ? `
          <div class="dlg-scholar-spotlight">
            <strong>🎓 ${U.escapeHtml(U.pickLang(activeScholarObj.name, getLang()))}</strong>
            <p>${U.escapeHtml(U.pickLang(activeScholarObj.focus, getLang()))}</p>
          </div>` : ""}
      </div>` : "";

    const dialogueAskBoxHtml = (isDialogueMode && showDialogue) ? `
      <div class="dlg-ask-box">
        <div>
          <strong>${U.escapeHtml(dlgUi.askNewTitle || "")}</strong>
          <p>${U.escapeHtml(dlgUi.askNewDesc || "")}</p>
        </div>
        <button type="button" class="btn btn-gold btn-sm" id="btn-enc-ask-dialogue-q">${U.escapeHtml(dlgUi.askNewBtn || "Ask Question")}</button>
      </div>` : "";

    const enumsHtml = showEnumsTable ? `
      <div class="enc-enum-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h4 class="nks-heading-ico" style="margin:0;color:#065f46;font-size:0.96rem;">${nksIcoImg("halal", "nks-ico-inline")}<span>${U.escapeHtml(stripLeadingEmoji(ui.enumTitle || ""))}</span></h4>
          <input type="search" id="enc-enum-search" class="form-control" style="max-width:300px;padding:6px 10px;font-size:0.84rem;" value="${U.escapeHtml(encState.enumQuery)}" placeholder="${U.escapeHtml(ui.enumSearchPh || "")}" />
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>${U.escapeHtml(ui.enumColCode || "Code")}</th>
                <th>${U.escapeHtml(ui.enumColStatus || "Status")}</th>
                <th>${U.escapeHtml(ui.enumColInfo || "Info")}</th>
              </tr>
            </thead>
            <tbody>
              ${filteredEnums.map(en => {
                const stCls = en.status === "halal" ? "enum-pill-halal" : (en.status === "avoid" ? "enum-pill-avoid" : "enum-pill-check");
                const stTxt = en.status === "halal" ? ui.stHalal : (en.status === "avoid" ? ui.stAvoid : ui.stCheck);
                return `
                  <tr>
                    <td style="white-space:nowrap;"><strong>${U.escapeHtml(en.code)}</strong></td>
                    <td><span class="${stCls}">${U.escapeHtml(stTxt || en.status)}</span></td>
                    <td style="white-space:normal;min-width:210px;">${U.escapeHtml(U.pickLang(en.info, getLang()))}</td>
                  </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>` : "";

    const isMobEnc = typeof window !== "undefined" && window.innerWidth <= 680;
    const rawGuidesHtml = buildInteractiveGuidesHubHtml(vis);
    const guidesFoldHtml = rawGuidesHtml ? (isMobEnc
      ? `<details class="enc-mobile-fold"><summary>✨ ${U.escapeHtml((IG_HUB_FALLBACK[getLang()] || IG_HUB_FALLBACK.nb).h.replace(/^✨\s*/, ""))}</summary><div class="enc-mobile-fold-body">${rawGuidesHtml}</div></details>`
      : rawGuidesHtml) : "";

    body.innerHTML = `
      ${guidesFoldHtml}
      <p class="alert-box alert-info enc-subtitle-mobile-hide" style="font-size:0.86rem;margin-bottom:12px;">${U.escapeHtml(ui.subtitle || "")}</p>

      ${(showNorth || showDialogue || showSciMiracles || showLangMiracles) ? `
        <div class="enc-mode-bar">
          <button type="button" class="enc-mode-btn ${(!isNorthMode && !isDialogueMode && !isSciMode && !isLangMode) ? "active" : ""}" data-enc-cat="all">${nksIcoImg("encyclopedia", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(ui.modeAll || "Full Encyclopedia"))}</span></button>
          ${showDialogue ? `<button type="button" class="enc-mode-btn is-dialogue ${isDialogueMode ? "active" : ""}" data-enc-cat="dialogue_apologetics">${nksIcoImg("miracles-dialogue", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(dlgUi.modeDialogue || "Horizons of Certainty"))}</span></button>` : ""}
          ${showSciMiracles ? `<button type="button" class="enc-mode-btn is-science ${isSciMode ? "active" : ""}" data-enc-cat="scientific_miracles">${nksIcoImg("miracles-science", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(sciUi.modeSci || "Scientific Signs"))}</span></button>` : ""}
          ${showLangMiracles ? `<button type="button" class="enc-mode-btn is-lang ${isLangMode ? "active" : ""}" data-enc-cat="linguistic_miracles">${nksIcoImg("miracles-lang", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(langUi.modeLang || "Linguistic Miracles"))}</span></button>` : ""}
          ${showNorth ? `<button type="button" class="enc-mode-btn is-north ${isNorthMode ? "active" : ""}" data-enc-cat="north_norway">${nksIcoImg("north-norway", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(ui.modeNorth || "Muslim in Northern Norway"))}</span></button>` : ""}
        </div>` : ""}

      <div style="margin-bottom:10px;">
        <input type="search" id="enc-search-input" class="form-control" value="${U.escapeHtml(encState.searchQuery)}" placeholder="${U.escapeHtml(ui.searchPh || "")}" />
      </div>

      <div class="filter-pills" style="margin-bottom:12px;">
        ${catOrder.map(ck => `
          <button type="button" class="filter-pill filter-pill-ico ${encState.activeCat === ck ? "active" : ""}" data-enc-cat="${ck}">
            ${nksIcoImg(ENC_CAT_ICON_MAP[ck] || "encyclopedia", "enc-cat-ico")}<span>${U.escapeHtml(stripLeadingEmoji(cats[ck] || ck))}${catCounts[ck] ? ` (${catCounts[ck]})` : ""}</span>
          </button>`).join("")}
      </div>

      <!-- Qaf AI Research Integration Box (collapsible on mobile for maximum reading space) -->
      ${isMobEnc ? `<details class="enc-mobile-fold"><summary><span>${nksIcoImg("qaf-ai", "nks-ico-inline")} ${U.escapeHtml(stripLeadingEmoji(ui.qafTitle || "Qaf AI"))}</span></summary><div class="enc-mobile-fold-body">` : ""}
      <div class="enc-qaf-box">
        <h4 class="nks-heading-ico">${nksIcoImg("qaf-ai", "nks-ico-inline")}<span>${U.escapeHtml(stripLeadingEmoji(ui.qafTitle || "Qaf AI"))}</span></h4>
        <p>${U.escapeHtml(ui.qafDesc || "")}</p>
        <div class="enc-qaf-row">
          <input type="text" id="enc-qaf-input" value="${U.escapeHtml(encState.searchQuery)}" placeholder="${U.escapeHtml(ui.qafPh || "")}" />
          <button type="button" class="btn btn-gold btn-sm" id="btn-enc-ask-qaf">${nksIcoImg("qaf-ai", "nks-ico-inline")} ${U.escapeHtml(stripLeadingEmoji(ui.qafBtn || "Ask Qaf AI ↗"))}</button>
        </div>
        ${showNorth ? `
          <label style="display:inline-flex;align-items:center;gap:6px;margin-top:8px;font-size:0.8rem;color:#fde68a;cursor:pointer;font-weight:700;">
            <input type="checkbox" id="enc-qaf-north-ctx" ${isNorthMode ? "checked" : ""} />
            <span>${U.escapeHtml(ui.qafCtx || "")}</span>
          </label>` : ""}
        <div id="enc-qaf-reply-box" class="enc-qaf-reply" style="display:none;"></div>
      </div>
      ${isMobEnc ? `</div></details>` : ""}

      ${dialogueControlsHtml}
      <div class="enc-list">${cardsHtml}</div>
      ${hasMoreCards ? `
        <div class="enc-load-more-bar">
          <span class="enc-load-more-meta">${U.escapeHtml(pgUi.showing(visibleItems.length, filtered.length))}</span>
          <div class="enc-load-more-actions">
            <button type="button" class="btn btn-primary btn-sm" id="btn-enc-show-more">${U.escapeHtml(pgUi.more(Math.min(12, filtered.length - visibleItems.length)))}</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-enc-show-all">${U.escapeHtml(pgUi.all(filtered.length))}</button>
          </div>
        </div>` : ""}
      ${dialogueAskBoxHtml}
      ${enumsHtml}

      <div class="alert-box alert-warn" style="margin-top:16px;font-size:0.82rem;line-height:1.65;">
        ${U.escapeHtml(ui.disclaimer || "")}
      </div>
      <div class="enc-back-top-wrap">
        <button type="button" class="btn btn-outline btn-sm" id="btn-enc-scroll-top">↑ ${U.escapeHtml(({
          nb: "Tilbake til toppen", en: "Back to Top", ar: "العودة للأعلى",
          ur: "اوپر جائیں", fa: "بازگشت به بالا", ps: "پورته لاړ شئ",
          so: "Ku noqo kor", tr: "Yukarı Dön", ku: "Vegere Jor"
        })[getLang()] || "Back to Top")}</button>
      </div>
    `;

    // Defer heavy print HTML generation until user actually clicks Print (big mobile speed win!)
    const isRtl = document.documentElement.dir === "rtl";
    encState.lastPrintCtx = { filtered, ui, isRtl };
    delete body.dataset.printHtml;

    // Bind chunked Show More / Show All buttons
    const showMoreBtn = document.getElementById("btn-enc-show-more");
    if (showMoreBtn) {
      showMoreBtn.addEventListener("click", () => {
        encState.visibleLimit += 12;
        renderEncyclopediaModal();
      });
    }
    const showAllBtn = document.getElementById("btn-enc-show-all");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        encState.visibleLimit = filtered.length;
        renderEncyclopediaModal();
      });
    }

    // Record real Encyclopedia open duration (ms) for admin telemetry
    if (window.__NKS_PERF && typeof window.__NKS_PERF._encT0 === "number") {
      const _nowT = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
      window.__NKS_PERF.encOpenMs = Math.max(1, Math.round(_nowT - window.__NKS_PERF._encT0));
      delete window.__NKS_PERF._encT0;
      if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.updatePerfChip === "function") {
        window.__NKS_ADM_UI.updatePerfChip(getLang());
      }
    }

    const scheduleEncSearchRerender = (focusId, loadAllIfNeeded) => {
      if (window._nksEncSearchTimer) clearTimeout(window._nksEncSearchTimer);
      window._nksEncSearchTimer = setTimeout(() => {
        if (loadAllIfNeeded && encState.searchQuery.trim().length >= 2 && encState.activeCat === "all" && (!isEncModuleReady("dialogue") || !isEncModuleReady("science") || !isEncModuleReady("lang"))) {
          ensureEncyclopediaLoaded().then(() => {
            const m = document.getElementById("modal-encyclopedia");
            if (m && m.classList.contains("open")) {
              renderEncyclopediaModal();
              const f2 = document.getElementById(focusId);
              if (f2) { f2.focus(); f2.setSelectionRange(f2.value.length, f2.value.length); }
            }
          });
        }
        renderEncyclopediaModal();
        const fresh = document.getElementById(focusId);
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      }, 200);
    };

    const sInp = document.getElementById("enc-search-input");
    if (sInp) {
      sInp.addEventListener("input", () => {
        encState.searchQuery = sInp.value;
        encState.visibleLimit = 12;
        scheduleEncSearchRerender("enc-search-input", true);
      });
    }
    const eInp = document.getElementById("enc-enum-search");
    if (eInp) {
      eInp.addEventListener("input", () => {
        encState.enumQuery = eInp.value;
        scheduleEncSearchRerender("enc-enum-search", false);
      });
    }
    document.getElementById("btn-enc-scroll-top")?.addEventListener("click", () => {
      encState.scrollTop = 0;
      saveEncSessionState();
      body.scrollTo({ top: 0, behavior: "smooth" });
    });
    if (body.dataset.encScrollInit !== "1") {
      body.dataset.encScrollInit = "1";
      let _encScrTimer = null;
      body.addEventListener("scroll", () => {
        if (_encScrTimer) clearTimeout(_encScrTimer);
        _encScrTimer = setTimeout(() => {
          encState.scrollTop = Math.max(0, Math.round(body.scrollTop || 0));
          saveEncSessionState();
        }, 140);
      }, { passive: true });
    }
    if (encState.shouldRestoreScroll && encState.scrollTop > 0) {
      const _targetY = encState.scrollTop;
      encState.shouldRestoreScroll = false;
      requestAnimationFrame(() => {
        try { body.scrollTop = _targetY; } catch (_) {}
      });
    }
    const qBtn = document.getElementById("btn-enc-ask-qaf");
    if (qBtn) {
      qBtn.addEventListener("click", () => {
        const qVal = (document.getElementById("enc-qaf-input") && document.getElementById("enc-qaf-input").value) || "";
        const nCtx = !!(document.getElementById("enc-qaf-north-ctx") && document.getElementById("enc-qaf-north-ctx").checked);
        launchQafAiSearch(qVal, nCtx);
      });
    }
    const qInp = document.getElementById("enc-qaf-input");
    if (qInp) {
      qInp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          const nCtx = !!(document.getElementById("enc-qaf-north-ctx") && document.getElementById("enc-qaf-north-ctx").checked);
          launchQafAiSearch(qInp.value, nCtx);
        }
      });
    }
    body.querySelectorAll(":scope > :not(.enc-list) .enc-ask-qaf-topic").forEach(btn => {
      btn.addEventListener("click", () => {
        launchQafAiSearch(btn.dataset.qafQ || "", btn.dataset.qafNorth === "1");
      });
    });
    const langSearchInp = document.getElementById("lang-inline-search");
    if (langSearchInp) {
      langSearchInp.addEventListener("input", () => {
        encState.searchQuery = langSearchInp.value;
        scheduleEncSearchRerender("lang-inline-search", false);
      });
    }
    body.querySelectorAll("[data-lang-gate]").forEach(btn => {
      btn.addEventListener("click", () => {
        encState.langGate = btn.dataset.langGate || "all";
        encState.openEntryId = "";
        renderEncyclopediaModal();
      });
    });
    const gemBtn = document.getElementById("btn-lang-daily-gem");
    if (gemBtn) {
      gemBtn.addEventListener("click", () => {
        encState.langGate = "all";
        encState.searchQuery = "";
        encState.openEntryId = gemBtn.dataset.gemId || "";
        renderEncyclopediaModal();
        const el = document.getElementById("enc-card-" + encState.openEntryId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
    const sciSearchInp = document.getElementById("sci-inline-search");
    if (sciSearchInp) {
      sciSearchInp.addEventListener("input", () => {
        encState.searchQuery = sciSearchInp.value;
        scheduleEncSearchRerender("sci-inline-search", false);
      });
    }
    body.querySelectorAll("[data-sci-domain]").forEach(btn => {
      btn.addEventListener("click", () => {
        encState.sciDomain = btn.dataset.sciDomain || "all";
        encState.openEntryId = "";
        renderEncyclopediaModal();
      });
    });
    const dlgSearchInp = document.getElementById("dlg-inline-search");
    if (dlgSearchInp) {
      dlgSearchInp.addEventListener("input", () => {
        encState.searchQuery = dlgSearchInp.value;
        scheduleEncSearchRerender("dlg-inline-search", false);
      });
    }
    const favFilterBtn = document.getElementById("btn-enc-fav-filter");
    if (favFilterBtn) favFilterBtn.addEventListener("click", () => { encState.favOnly = !encState.favOnly; renderEncyclopediaModal(); });
    const dailyPickBtn = document.getElementById("btn-dlg-daily-pick");
    if (dailyPickBtn && dlgEntriesAll.length) {
      dailyPickBtn.addEventListener("click", () => {
        const dayIdx = Math.floor(Date.now() / 86400000) % dlgEntriesAll.length;
        const pick = dlgEntriesAll[dayIdx];
        if (!pick) return;
        encState.dialoguePath = "all";
        encState.dialogueTopic = "all";
        encState.dialogueScholar = "all";
        encState.favOnly = false;
        encState.openEntryId = pick.id;
        renderEncyclopediaModal();
        setTimeout(() => {
          const el = document.getElementById("enc-card-" + pick.id);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    }
    body.querySelectorAll(":scope > :not(.enc-list) .lang-share-card-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const it = entryById[btn.dataset.langShareId];
        if (it) shareEncyclopediaCardImage(it);
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) .dlg-open-quran-ref").forEach(btn => {
      btn.addEventListener("click", () => {
        const pg = parseInt(btn.dataset.qrRefPage, 10) || 1;
        closeModal(document.getElementById("modal-encyclopedia"));
        openQuranAtPage(pg, false);
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) .dlg-read-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const rid = btn.dataset.dlgReadId;
        if (!rid) return;
        const rset = loadDlgReadSet();
        if (rset.has(rid)) rset.delete(rid); else rset.add(rid);
        saveDlgReadSet(rset);
        encState.openEntryId = rid;
        renderEncyclopediaModal();
      });
    });
    const bindHydratedCardButtons = (scopeEl) => {
      if (!scopeEl) return;
      scopeEl.querySelectorAll("[data-wa-enc-id]").forEach(btn => {
        btn.addEventListener("click", () => {
          const it = entryById[btn.dataset.waEncId];
          if (!it) return;
          const waMsg = [
            `📚 *${U.pickLang(it.title, getLang())}*`,
            it.claim ? `❓ ${U.pickLang(it.claim, getLang())}` : "",
            stripEncMarkdown(U.pickLang(it.body, getLang())),
            it.quranRefs ? `📖 ${it.quranRefs}` : "",
            it.hadithRefs ? `📜 ${it.hadithRefs}` : "",
            it.sources ? `📚 ${it.sources}` : "",
            "",
            `🏛️ ${U.tMain("brandName")} – Harstad`,
            `🔗 ${resolveEncEntryDeepLink(it)}`
          ].filter(Boolean).join("\n");
          window.open("https://wa.me/?text=" + encodeURIComponent(waMsg), "_blank", "noopener,noreferrer");
        });
      });
      scopeEl.querySelectorAll(".enc-ask-qaf-topic").forEach(btn => {
        btn.addEventListener("click", () => launchQafAiSearch(btn.dataset.qafQ || "", btn.dataset.qafNorth === "1"));
      });
      scopeEl.querySelectorAll(".lang-share-card-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const it = entryById[btn.dataset.langShareId];
          if (it) shareEncyclopediaCardImage(it);
        });
      });
      scopeEl.querySelectorAll(".dlg-open-quran-ref").forEach(btn => {
        btn.addEventListener("click", () => {
          const pg = parseInt(btn.dataset.qrRefPage, 10) || 1;
          closeModal(document.getElementById("modal-encyclopedia"));
          openQuranAtPage(pg, false);
        });
      });
      scopeEl.querySelectorAll(".dlg-read-toggle").forEach(btn => {
        btn.addEventListener("click", () => {
          const rid = btn.dataset.dlgReadId;
          if (!rid) return;
          const rset = loadDlgReadSet();
          if (rset.has(rid)) rset.delete(rid); else rset.add(rid);
          saveDlgReadSet(rset);
          encState.openEntryId = rid;
          renderEncyclopediaModal();
        });
      });
      scopeEl.querySelectorAll(".enc-fav-toggle").forEach(btn => {
        btn.addEventListener("click", () => {
          const fid = btn.dataset.encFav;
          if (!fid) return;
          const set = loadEncFavorites();
          if (set.has(fid)) set.delete(fid); else set.add(fid);
          saveEncFavorites(set);
          renderEncyclopediaModal();
        });
      });
      scopeEl.querySelectorAll("[data-enc-action]").forEach(btn => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.encAction;
          if (act === "prayer_guide") { encState.activeGuide = "prayer"; renderEncyclopediaModal(); }
          else if (act === "wudu_guide") { encState.activeGuide = "wudu"; renderEncyclopediaModal(); }
          else if (act === "zakat_calc") { closeModal(document.getElementById("modal-encyclopedia")); openModal("modal-zakat"); }
          else if (act === "north_cat") { encState.activeCat = "north_norway"; encState.openEntryId = ""; renderEncyclopediaModal(); }
        });
      });
      scopeEl.querySelectorAll("[data-enc-copy-link]").forEach(btn => {
        btn.addEventListener("click", () => {
          const url = btn.dataset.encCopyLink || `${getSiteOriginUrl()}?open=encyclopedia`;
          const ct9 = ENC_CARD_TOOLS_9[getLang()] || ENC_CARD_TOOLS_9.nb;
          copyTextResilient(url).then(() => {
            if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ct9.copied, "success", 2800);
          });
        });
      });
      scopeEl.querySelectorAll("[data-enc-card-top]").forEach(btn => {
        btn.addEventListener("click", () => {
          const cardEl = document.getElementById(btn.dataset.encCardTop || "");
          if (cardEl) cardEl.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
      scopeEl.querySelectorAll("[data-enc-step-id]").forEach(btn => {
        btn.addEventListener("click", () => {
          const tid = btn.dataset.encStepId;
          if (!tid) return;
          encState.openEntryId = tid;
          encState.scrollTop = 0;
          encState.shouldRestoreScroll = false;
          renderEncyclopediaModal();
          requestAnimationFrame(() => {
            const targetCard = document.getElementById("enc-card-" + tid);
            if (targetCard) targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        });
      });
      scopeEl.querySelectorAll("[data-dlg-print-one]").forEach(btn => {
        btn.addEventListener("click", () => {
          const it = entryById[btn.dataset.dlgPrintOne];
          if (!it) return;
          const secLabel = stripLeadingEmoji((cats && cats[it.cat]) || ui.modalTitle || "Encyclopedia");
          const cardTitle = U.pickLang(it.title, getLang());
          const dUrl = resolveEncCardDeepLink(it);
          printOrMobilePdf(buildDialoguePrintHtml([it], secLabel, dUrl), `NKS-Card-${it.id || "item"}.pdf`, U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: cardTitle });
        });
      });
      scopeEl.querySelectorAll("[data-dlg-pdf-one]").forEach(btn => {
        btn.addEventListener("click", () => {
          const it = entryById[btn.dataset.dlgPdfOne];
          if (!it) return;
          const secLabel = stripLeadingEmoji((cats && cats[it.cat]) || ui.modalTitle || "Encyclopedia");
          const cardTitle = U.pickLang(it.title, getLang());
          const dUrl = resolveEncCardDeepLink(it);
          printOrMobilePdf(buildDialoguePrintHtml([it], secLabel, dUrl), `NKS-Card-${it.id || "item"}.pdf`, U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: cardTitle, forcePdf: true });
        });
      });
      scopeEl.querySelectorAll("[data-dlg-scholar]").forEach(btn => {
        btn.addEventListener("click", () => {
          encState.dialogueScholar = btn.dataset.dlgScholar || "all";
          encState.openEntryId = "";
          renderEncyclopediaModal();
        });
      });
      scopeEl.querySelectorAll("[data-dlg-jump]").forEach(btn => {
        btn.addEventListener("click", () => {
          const targetId = btn.dataset.dlgJump;
          if (!targetId) return;
          encState.dialoguePath = "all";
          encState.dialogueTopic = "all";
          encState.dialogueScholar = "all";
          encState.favOnly = false;
          encState.openEntryId = targetId;
          renderEncyclopediaModal();
          setTimeout(() => {
            const el = document.getElementById("enc-card-" + targetId);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 60);
        });
      });
      scopeEl.querySelectorAll("[data-dlg-load-video]").forEach(btn => {
        btn.addEventListener("click", () => {
          const vUrl = btn.dataset.dlgLoadVideo || "";
          const tid = btn.dataset.dlgVidTarget || "";
          const slot = scopeEl.querySelector(`[data-dlg-vid-box="${tid}"]`);
          if (slot && vUrl) {
            slot.innerHTML = `<div class="dlg-video-frame"><iframe src="${U.escapeHtml(vUrl)}" loading="lazy" allowfullscreen referrerpolicy="no-referrer"></iframe></div>`;
          }
        });
      });
    };

    body.querySelectorAll("details.enc-item").forEach(det => {
      const bDiv = det.querySelector(".enc-item-body");
      if (det.open && bDiv && bDiv.dataset.lazyBody === "0") {
        bindHydratedCardButtons(bDiv);
        const preEid = (det.id || "").replace(/^enc-card-/, "");
        if (preEid) trackVisitorEncTopic(preEid);
      }
      det.addEventListener("toggle", () => {
        const eid = (det.id || "").replace(/^enc-card-/, "");
        if (!det.open) {
          if (encState.openEntryId === eid) { encState.openEntryId = ""; saveEncSessionState(); }
          return;
        }
        if (eid) { encState.openEntryId = eid; saveEncSessionState(); trackVisitorEncTopic(eid); }
        const itemObj = entryById[eid];
        if (bDiv && bDiv.dataset.lazyBody === "1" && itemObj) {
          bDiv.innerHTML = buildEncCardBodyHtml(itemObj);
          bDiv.dataset.lazyBody = "0";
          bindHydratedCardButtons(bDiv);
        }
        if (itemObj && (itemObj.cat === "dialogue_apologetics" || itemObj.cat === "scientific_miracles" || itemObj.cat === "linguistic_miracles")) {
          const rset = loadDlgReadSet();
          if (!rset.has(eid)) { rset.add(eid); saveDlgReadSet(rset); }
        }
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) .enc-fav-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const fid = btn.dataset.encFav;
        if (!fid) return;
        const set = loadEncFavorites();
        if (set.has(fid)) set.delete(fid);
        else set.add(fid);
        saveEncFavorites(set);
        renderEncyclopediaModal();
      });
    });
    const resolveEncCardDeepLink = (it) => {
      const mKey = it && it.cat === "scientific_miracles" ? "science" : (it && it.cat === "linguistic_miracles" ? "lang" : "dialogue");
      return it && it.id
        ? `${getSiteOriginUrl()}?open=encyclopedia&mode=${mKey}&entry=${encodeURIComponent(it.id)}`
        : `${getSiteOriginUrl()}?open=encyclopedia&mode=${mKey}`;
    };
    const buildDialoguePrintHtml = (itemsList, sectionStr, directUrlStr) => buildPrintLayoutHtml({
      title: U.tMain("footerOrgName"),
      metaRightHtml: "",
      bodyHtml: `
        ${(itemsList.length > 1 && sectionStr) ? `<div class="doc-a4-sec-pill">${U.escapeHtml(sectionStr)}</div>` : ""}
        ${itemsList.map(it => {
          const scNames = (Array.isArray(it.scholars) ? it.scholars : []).map(sid => scholarById[sid] ? U.pickLang(scholarById[sid].name, getLang()) : "").filter(Boolean).join(" • ");
          const itemTitle = U.pickLang(it.title, getLang());
          const itemSecLbl = (itemsList.length === 1 && sectionStr) ? `<div class="doc-a4-sec-pill">${U.escapeHtml(sectionStr)}</div>` : "";
          return `
            <div class="doc-a4-item" style="margin-bottom:14px;border-bottom:1px solid #cbd7e6;padding-bottom:10px;color:#000;">
              ${itemSecLbl}
              <h3 style="margin:0 0 7px;font-size:12.5pt;color:#0b2239;line-height:1.42;">${U.escapeHtml(itemTitle)}</h3>
              ${it.claim ? `<div class="doc-a4-claim" style="font-size:9.6pt;font-weight:700;margin-bottom:8px;">${U.escapeHtml(U.pickLang(it.claim, getLang()))}</div>` : ""}
              <div class="enc-print-prose" style="font-size:9.6pt;line-height:1.74;color:#111;">${formatEncEssayHtml(U.pickLang(it.body, getLang()))}</div>
              ${buildEncScholarQuoteHtml(it, true)}
              <div style="margin-top:9px;padding-top:6px;border-top:1px dashed #cbd7e6;display:flex;flex-direction:column;gap:3px;">
                ${scNames ? `<div style="font-size:8.3pt;"><strong>${U.escapeHtml(dlgUi.scholarsTag || "Scholars:")}</strong> ${U.escapeHtml(scNames)}</div>` : ""}
                ${it.quranRefs ? `<div style="font-size:8.3pt;"><strong>${U.escapeHtml(ui.quranLbl || "Quran:")}</strong> ${U.escapeHtml(it.quranRefs)}</div>` : ""}
                ${it.hadithRefs ? `<div style="font-size:8.3pt;"><strong>${U.escapeHtml(ui.hadithLbl || "Sunnah:")}</strong> ${U.escapeHtml(it.hadithRefs)}</div>` : ""}
                ${it.sources ? `<div style="font-size:8pt;color:#333;"><strong>${U.escapeHtml(ui.sourceLbl || "Sources:")}</strong> ${U.escapeHtml(it.sources)}</div>` : ""}
              </div>
            </div>`;
        }).join("")}`,
      directUrl: directUrlStr || `${getSiteOriginUrl()}?open=encyclopedia`,
      isRtl
    });
    const printTrackBtn = document.getElementById("btn-dlg-print-track");
    if (printTrackBtn) {
      printTrackBtn.addEventListener("click", () => {
        if (!filtered.length) return;
        const secHead = stripLeadingEmoji(isLangMode ? (langUi.catLabel || ui.modalTitle || "") : (isSciMode ? (sciUi.catLabel || ui.modalTitle || "") : (dlgUi.catLabel || ui.modalTitle || "")));
        const trackMode = isLangMode ? "lang" : (isSciMode ? "science" : "dialogue");
        const dUrl = `${getSiteOriginUrl()}?open=encyclopedia&mode=${trackMode}`;
        printOrMobilePdf(buildDialoguePrintHtml(filtered, secHead, dUrl), "NKS-Harstad-Encyclopedia.pdf", U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: secHead });
      });
    }
    const pdfTrackBtn = document.getElementById("btn-dlg-pdf-track");
    if (pdfTrackBtn) {
      pdfTrackBtn.addEventListener("click", () => {
        if (!filtered.length) return;
        const secHead = stripLeadingEmoji(isLangMode ? (langUi.catLabel || ui.modalTitle || "") : (isSciMode ? (sciUi.catLabel || ui.modalTitle || "") : (dlgUi.catLabel || ui.modalTitle || "")));
        const trackMode = isLangMode ? "lang" : (isSciMode ? "science" : "dialogue");
        const dUrl = `${getSiteOriginUrl()}?open=encyclopedia&mode=${trackMode}`;
        printOrMobilePdf(buildDialoguePrintHtml(filtered, secHead, dUrl), "NKS-Harstad-Encyclopedia.pdf", U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: secHead, forcePdf: true });
      });
    }
    body.querySelectorAll("[data-enc-mob-filters]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mEl = document.getElementById("modal-encyclopedia");
        if (!mEl) return;
        const openNow = mEl.classList.toggle("is-enc-filters-open");
        btn.setAttribute("aria-expanded", openNow ? "true" : "false");
        btn.classList.toggle("btn-gold", openNow);
        btn.classList.toggle("btn-outline", !openNow);
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) [data-enc-action]").forEach(btn => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.encAction;
        if (act === "prayer_guide") { encState.activeGuide = "prayer"; renderEncyclopediaModal(); }
        else if (act === "wudu_guide") { encState.activeGuide = "wudu"; renderEncyclopediaModal(); }
        else if (act === "zakat_calc") { closeModal(document.getElementById("modal-encyclopedia")); openModal("modal-zakat"); }
        else if (act === "north_cat") { encState.activeCat = "north_norway"; encState.openEntryId = ""; renderEncyclopediaModal(); }
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) [data-enc-copy-link]").forEach(btn => {
      btn.addEventListener("click", () => {
        const url = btn.dataset.encCopyLink || `${getSiteOriginUrl()}?open=encyclopedia`;
        const ct9 = ENC_CARD_TOOLS_9[getLang()] || ENC_CARD_TOOLS_9.nb;
        copyTextResilient(url).then(() => {
          if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ct9.copied, "success", 2800);
        });
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) [data-enc-card-top]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cardEl = document.getElementById(btn.dataset.encCardTop || "");
        if (cardEl) cardEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) [data-dlg-print-one]").forEach(btn => {
      btn.addEventListener("click", () => {
        const it = entryById[btn.dataset.dlgPrintOne];
        if (!it) return;
        const secLabel = stripLeadingEmoji((cats && cats[it.cat]) || ui.modalTitle || "Encyclopedia");
        const cardTitle = U.pickLang(it.title, getLang());
        const dUrl = resolveEncCardDeepLink(it);
        printOrMobilePdf(buildDialoguePrintHtml([it], secLabel, dUrl), `NKS-Card-${it.id || "item"}.pdf`, U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: cardTitle });
      });
    });
    body.querySelectorAll(":scope > :not(.enc-list) [data-dlg-pdf-one]").forEach(btn => {
      btn.addEventListener("click", () => {
        const it = entryById[btn.dataset.dlgPdfOne];
        if (!it) return;
        const secLabel = stripLeadingEmoji((cats && cats[it.cat]) || ui.modalTitle || "Encyclopedia");
        const cardTitle = U.pickLang(it.title, getLang());
        const dUrl = resolveEncCardDeepLink(it);
        printOrMobilePdf(buildDialoguePrintHtml([it], secLabel, dUrl), `NKS-Card-${it.id || "item"}.pdf`, U.tMain("footerOrgName"), { directUrl: dUrl, shareTitle: cardTitle, forcePdf: true });
      });
    });
    body.querySelectorAll("[data-dlg-load-video]").forEach(btn => {
      btn.addEventListener("click", () => {
        const url = btn.dataset.dlgLoadVideo || "";
        const tid = btn.dataset.dlgVidTarget || "";
        const slot = body.querySelector(`[data-dlg-vid-box="${tid}"]`);
        if (!url || !slot) return;
        slot.innerHTML = `<div class="dlg-video-embed"><iframe src="${U.escapeHtml(url)}" title="Video Lecture" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
      });
    });
    body.querySelectorAll("[data-dlg-path]").forEach(btn => {
      btn.addEventListener("click", () => {
        encState.dialoguePath = btn.dataset.dlgPath || "all";
        encState.dialogueTopic = "all";
        encState.openEntryId = "";
        renderEncyclopediaModal();
      });
    });
    body.querySelectorAll("[data-dlg-topic]").forEach(btn => {
      btn.addEventListener("click", () => {
        encState.dialogueTopic = btn.dataset.dlgTopic || "all";
        encState.openEntryId = "";
        renderEncyclopediaModal();
      });
    });
    body.querySelectorAll("[data-dlg-scholar]").forEach(btn => {
      btn.addEventListener("click", () => {
        encState.activeCat = "dialogue_apologetics";
        encState.dialogueScholar = btn.dataset.dlgScholar || "all";
        encState.openEntryId = "";
        renderEncyclopediaModal();
      });
    });
    body.querySelectorAll("[data-dlg-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.dlgJump || "";
        const targetObj = entryById[targetId];
        if (!targetObj) return;
        encState.activeCat = "dialogue_apologetics";
        encState.dialoguePath = targetObj.path || "all";
        encState.dialogueScholar = "all";
        encState.openEntryId = targetId;
        renderEncyclopediaModal();
        setTimeout(() => {
          const el = document.getElementById("enc-card-" + targetId);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    });
    const askDlgBtn = document.getElementById("btn-enc-ask-dialogue-q");
    if (askDlgBtn) {
      askDlgBtn.addEventListener("click", () => {
        closeModal(document.getElementById("modal-encyclopedia"));
        setContactTab("message");
        openModal("modal-contact");
      });
    }
  }

  async function resolveEncExportListAsync(forceAllSections) {
    const lang = getLang();
    const bk9 = ENC_BOOKLET_9[lang] || ENC_BOOKLET_9.nb;
    const needAll = forceAllSections || encState.activeCat === "all";
    if (needAll && (!isEncModuleReady("core") || !isEncModuleReady("dialogue") || !isEncModuleReady("science") || !isEncModuleReady("lang"))) {
      if (typeof window.NKS_TOAST === "function" && bk9.loadingAll) {
        window.NKS_TOAST(bk9.loadingAll, "info", 2600);
      }
      await ensureEncyclopediaLoaded();
    }
    const { ui: pUi, cats: pCats } = resolveEncCatDisplayMap(lang);
    const pRtl = document.documentElement.dir === "rtl";
    if (forceAllSections) {
      return { list: getAllEncyclopediaEntries(), pUi, pCats, pRtl, isAll: true };
    }
    if (encState.activeCat === "all" && !encState.searchQuery.trim() && !encState.favOnly) {
      return { list: getAllEncyclopediaEntries(), pUi, pCats, pRtl, isAll: true };
    }
    const fallbackList = (encState.lastPrintCtx && Array.isArray(encState.lastPrintCtx.filtered)) ? encState.lastPrintCtx.filtered : getAllEncyclopediaEntries();
    return { list: fallbackList, pUi, pCats, pRtl, isAll: encState.activeCat === "all" };
  }

  async function exportEncPrintOrPdf(asPdfFile) {
    const { list: fList, pUi, pCats, pRtl, isAll } = await resolveEncExportListAsync(false);
    if (!fList.length) return;
    if (!confirmLargeMobileExport(fList.length)) return;
    const lang = getLang();
    const encDirect = `${getSiteOriginUrl()}?open=encyclopedia${!isAll ? "&mode=" + encodeURIComponent(encState.activeCat) : ""}`;
    const secHead = stripLeadingEmoji((!isAll && pCats[encState.activeCat]) || pUi.modalTitle || "Encyclopedia");
    const fullHtml = buildPrintLayoutHtml({
      title: U.tMain("footerOrgName"),
      metaRightHtml: "",
      bodyHtml: `
        <div class="doc-a4-sec-pill">${U.escapeHtml(secHead)} (${fList.length})</div>
        ${fList.map(item => `
          <div class="doc-a4-item" style="margin-bottom:11px;border-bottom:1px solid #cbd7e6;padding-bottom:8px;color:#000;">
            <h4 style="margin:0 0 5px;font-size:11pt;color:#0b2239;">${U.escapeHtml(item.icon || "")} ${U.escapeHtml(U.pickLang(item.title, lang))}</h4>
            ${item.claim ? `<div class="doc-a4-claim" style="font-size:9pt;font-weight:700;margin-bottom:5px;">${U.escapeHtml(U.pickLang(item.claim, lang))}</div>` : ""}
            <div class="enc-print-prose" style="font-size:9.3pt;line-height:1.68;color:#111;">${formatEncEssayHtml(U.pickLang(item.body, lang))}</div>
            ${buildEncScholarQuoteHtml(item, true)}
            ${item.quranRefs ? `<div style="font-size:8.2pt;color:#222;margin-top:4px;"><strong>${U.escapeHtml(pUi.quranLbl || "Quran")}:</strong> ${U.escapeHtml(U.pickLang(item.quranRefs, lang))}</div>` : ""}
            ${item.hadithRefs ? `<div style="font-size:8.2pt;color:#222;margin-top:2px;"><strong>${U.escapeHtml(pUi.hadithLbl || "Sunnah")}:</strong> ${U.escapeHtml(U.pickLang(item.hadithRefs, lang))}</div>` : ""}
            ${item.sources ? `<div style="font-size:7.8pt;color:#444;margin-top:2px;"><strong>${U.escapeHtml(pUi.sourceLbl || "Sources")}:</strong> ${U.escapeHtml(U.pickLang(item.sources, lang))}</div>` : ""}
          </div>`).join("")}
        <p style="margin-top:10px;font-size:8pt;color:#475569;">${U.escapeHtml(pUi.disclaimer || "")}</p>`,
      directUrl: encDirect,
      isRtl: pRtl
    });
    const fname = asPdfFile ? `NKS-Encyclopedia-${isAll ? "all" : encState.activeCat}.pdf` : "NKS-Encyclopedia.pdf";
    printOrMobilePdf(fullHtml, fname, U.tMain("footerOrgName"), { directUrl: encDirect, shareTitle: secHead, forcePdf: !!asPdfFile });
  }

  async function exportEncBooklet(forceAll) {
    const { list, pUi, pCats, pRtl, isAll } = await resolveEncExportListAsync(!!forceAll);
    if (!list.length) return;
    if (!confirmLargeMobileExport(list.length)) return;
    const lang = getLang();
    const bk9 = ENC_BOOKLET_9[lang] || ENC_BOOKLET_9.nb;
    const secName = (forceAll || isAll)
      ? (bk9.allVolTitle || stripLeadingEmoji(pUi.modalTitle || "Encyclopedia"))
      : stripLeadingEmoji((pCats && pCats[encState.activeCat]) || pUi.modalTitle || "Encyclopedia");
    const encDirect = `${getSiteOriginUrl()}?open=encyclopedia${(!forceAll && !isAll) ? "&mode=" + encodeURIComponent(encState.activeCat) : ""}`;
    const { tocItems, bodyHtml } = renderEncBookletItemsHtml(list, pUi, !!(forceAll || isAll), pCats);
    window.NKS_PRINT_BOOKLET({
      sectionTitle: secName,
      tocItems,
      bodyHtml,
      directUrl: encDirect,
      fileName: forceAll ? "NKS-Complete-Encyclopedia-All-Sections-A4.pdf" : `NKS-Booklet-${isAll ? "all-sections" : encState.activeCat}.pdf`,
      isRtl: pRtl
    });
  }

  function previewEntryById(eid) {
    ensureEncyclopediaLoaded().then(() => {
      const allE = getAllEncyclopediaEntries();
      const hit = allE.find(x => x && x.id === eid);
      if (hit && hit.cat) encState.activeCat = hit.cat;
      renderEncyclopediaModal();
      requestAnimationFrame(() => {
        const cardEl = document.getElementById("enc-card-" + eid);
        if (cardEl) {
          cardEl.open = true;
          cardEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  window.__NKS_MOD_ENC = {
    render: renderEncyclopediaModal,
    getAllEntries: getAllEncyclopediaEntries,
    exportPrintOrPdf: exportEncPrintOrPdf,
    exportBooklet: exportEncBooklet,
    previewEntryById: previewEntryById
  };
})();
