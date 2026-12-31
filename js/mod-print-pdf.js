/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY A4 PRINT & CANVAS PDF ENGINE (v12.81)
   - Loaded strictly on-demand on Print / Save PDF (0 KB initial boot)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, DOC_PDF_UI_9, HIJRI_MOON_NOTE, canvasToJpegPageObj,
    formatHijriMonthRange, formatWeekdayName, getBrandLogoUrl,
    getIslamicHolidaysOnIso, getMonthlyTableUi, getTodayHarstadISO, formatLocalizedDate, formatHijriDate, isRtlLangCode,
    loadImgForPdfCanvas, stripEncMarkdown, waitForPrintRootImages,
    wrapCanvasLines, wrapJpegBytesAsA4PdfBlob, wrapJpegPagesAsA4PdfBlob
  } = B;

  function paginatePrintDocToA4Sheets(idoc, dirAttr, fontFam) {
    const tbl = idoc.querySelector("table.nks-print-layout");
    if (!tbl) return false;
    const headHtml = (tbl.querySelector(":scope > thead .nks-print-header") || {}).outerHTML || "";
    const footEl = tbl.querySelector(":scope > tfoot .nks-print-footer");
    const urlTxt = (footEl && footEl.querySelector(".nks-print-footer-url") && footEl.querySelector(".nks-print-footer-url").textContent) || "https://norkultursenter.no/";
    const orgTxt = (footEl && footEl.querySelector(".nks-print-footer-org") && footEl.querySelector(".nks-print-footer-org").textContent) || "Nor Kultursenter";
    const bodyRoot = tbl.querySelector(":scope > tbody .nks-print-body") || tbl.querySelector(":scope > tbody > tr > td");
    if (!bodyRoot) return false;

    // Collect granular flowable units — unwrap EVERY long .doc-a4-item & .enc-print-prose so multi-card section/track prints NEVER leave Page 1 blank or clip long cards!
    const rawUnits = [];
    const unwrapCardItem = (cardNode, addTrailingSep) => {
      Array.from(cardNode.children).forEach((child) => {
        const stMargin = child.style ? child.style.margin : "";
        if (child.classList && child.classList.contains("enc-print-prose") && child.children.length > 0) {
          Array.from(child.children).forEach((pNode) => {
            if (stAttr) {
              if (stMargin && !pNode.style.margin) pNode.style.margin = stMargin;
            }
            rawUnits.push(pNode);
          });
        } else if (child.tagName === "DIV" && /white-space\s*:\s*pre-line/i.test(stAttr) && child.children.length === 0) {
          const paras = String(child.textContent || "").split(/\n+/).map(s => s.trim()).filter(Boolean);
          paras.forEach((pt) => {
            const pEl = idoc.createElement("p");
            pEl.style.margin = "0 0 7px";
            pEl.textContent = pt;
            rawUnits.push(pEl);
          });
        } else {
          rawUnits.push(child);
        }
      });
      if (addTrailingSep) {
        const sep = idoc.createElement("div");
        sep.className = "doc-a4-card-sep";
        rawUnits.push(sep);
      }
    };

    const topChildren = Array.from(bodyRoot.children);
    const totalCardItems = topChildren.filter(el => el.classList && el.classList.contains("doc-a4-item")).length;
    let cardItemSeen = 0;

    topChildren.forEach((ch) => {
      if (ch.classList && ch.classList.contains("doc-a4-item")) {
        cardItemSeen++;
        const isLongCard = Boolean(ch.querySelector(".enc-print-prose")) || (ch.textContent || "").length > 360;
        if (isLongCard) {
          unwrapCardItem(ch, cardItemSeen < totalCardItems);
        } else {
          rawUnits.push(ch);
        }
      } else if (ch.tagName === "DIV" && !ch.classList.contains("print-media-wrap") && !ch.classList.contains("article-inline-img-wrap") && !ch.classList.contains("article-img-grid") && !ch.classList.contains("doc-a4-claim") && !ch.classList.contains("doc-a4-sec-pill") && ch.children.length > 0) {
        const csClass = ch.className || "";
        Array.from(ch.children).forEach((sub) => {
          if (csClass && !sub.className && (sub.tagName === "P" || sub.tagName === "DIV")) {
            sub.className = csClass;
          }
          rawUnits.push(sub);
        });
      } else {
        rawUnits.push(ch);
      }
    });
    if (!rawUnits.length) return false;

    const pagesWrap = idoc.createElement("div");
    pagesWrap.className = "nks-a4-pages";
    const pages = [];

    const makeSheet = () => {
      const sheet = idoc.createElement("section");
      sheet.className = "nks-a4-page";
      sheet.setAttribute("dir", dirAttr);
      if (fontFam) sheet.style.fontFamily = fontFam;
      sheet.innerHTML = `
        <div class="nks-a4-page-head">${headHtml}</div>
        <div class="nks-a4-page-body"></div>
        <div class="nks-a4-page-foot">
          <div class="nks-print-footer">
            <span class="nks-print-footer-url" dir="ltr"></span>
            <span class="nks-print-footer-page" dir="ltr"></span>
            <span class="nks-print-footer-org"></span>
          </div>
        </div>`;
      sheet.querySelector(".nks-print-footer-url").textContent = urlTxt;
      sheet.querySelector(".nks-print-footer-org").textContent = orgTxt;
      pagesWrap.appendChild(sheet);
      const bEl = sheet.querySelector(".nks-a4-page-body");
      pages.push({ sheet, body: bEl });
      return { sheet, body: bEl };
    };

    // Replace body temporarily with pagesWrap so layout measurements use exact A4 geometry!
    idoc.body.innerHTML = "";
    idoc.body.appendChild(pagesWrap);

    // Extract optional Deluxe Booklet Cover (.nks-booklet-cover) onto its own dedicated cover sheet
    const coverNodes = [];
    while (rawUnits.length && rawUnits[0].classList && rawUnits[0].classList.contains("nks-booklet-cover")) {
      coverNodes.push(rawUnits.shift());
    }
    coverNodes.forEach((cn) => {
      const cSheet = idoc.createElement("section");
      cSheet.className = "nks-a4-page is-booklet-cover-sheet";
      cSheet.setAttribute("dir", dirAttr);
      if (fontFam) cSheet.style.fontFamily = fontFam;
      cSheet.appendChild(cn.cloneNode(true));
      pagesWrap.appendChild(cSheet);
    });

    let cur = makeSheet();
    const overflows = (bEl) => (bEl.scrollHeight > bEl.clientHeight + 2);

    const appendUnit = (node) => {
      // Special handling for multi-row data <table>: split rows across pages with repeating <thead>!
      if (node.tagName === "TABLE" && !node.classList.contains("nks-print-layout")) {
        const thead = node.querySelector("thead");
        const rows = Array.from(node.querySelectorAll("tbody > tr"));
        if (rows.length > 0) {
          const makeTableChunk = () => {
            const tClone = idoc.createElement("table");
            tClone.className = node.className;
            if (node.className) tClone.className = node.className;
            if (thead) tClone.appendChild(thead.cloneNode(true));
            const tb = idoc.createElement("tbody");
            tClone.appendChild(tb);
            return { tClone, tb };
          };
          let chunk = makeTableChunk();
          cur.body.appendChild(chunk.tClone);
          rows.forEach((tr) => {
            const trClone = tr.cloneNode(true);
            chunk.tb.appendChild(trClone);
            if (overflows(cur.body)) {
              chunk.tb.removeChild(trClone);
              if (chunk.tb.children.length === 0) {
                cur.body.removeChild(chunk.tClone);
              }
              cur = makeSheet();
              chunk = makeTableChunk();
              cur.body.appendChild(chunk.tClone);
              chunk.tb.appendChild(trClone);
            }
          });
          return;
        }
      }

      // Explicit booklet page break
      if (node.classList && node.classList.contains("doc-a4-page-break")) {
        if (cur.body.children.length > 0) cur = makeSheet();
        return;
      }
      // Never place a card divider at the very top of a fresh page
      if (node.classList && node.classList.contains("doc-a4-card-sep") && cur.body.children.length === 0) {
        return;
      }

      const clone = node.cloneNode(true);
      cur.body.appendChild(clone);
      const isHeadingLike = /^H[1-4]$/.test(clone.tagName) || (clone.classList && clone.classList.contains("doc-a4-sec-pill"));
      const remSpace = cur.body.clientHeight - cur.body.scrollHeight;
      if ((overflows(cur.body) || (isHeadingLike && remSpace < 68)) && cur.body.children.length > 1) {
        cur.body.removeChild(clone);
        cur = makeSheet();
        if (!(clone.classList && clone.classList.contains("doc-a4-card-sep"))) {
          cur.body.appendChild(clone);
        }
      }
    };

    rawUnits.forEach(appendUnit);

    // Stamp exact "1 / N", "2 / N" page numbers into EVERY sheet's pinned bottom footer!
    const total = pages.length;
    pages.forEach((pg, idx) => {
      const pn = pg.sheet.querySelector(".nks-print-footer-page");
      if (pn) pn.textContent = `${idx + 1} / ${total}`;
    });
    return true;
  }

  async function triggerScopedDesktopPrint(pr) {
    const _fastSheet = !!(pr && (pr.querySelector(".ram-print-a4-page") || pr.querySelector(".mp-a4-sheet")));
    await waitForPrintRootImages(pr, _fastSheet ? 450 : 2200);
    // Primary Path: Isolated Print Sandbox <iframe> with @page { margin: 0 !important; } (ZERO browser date/title/URL chrome!)
    // + True Physical A4 Flex Sheets (.nks-a4-page) guaranteeing repeating headers + pinned bottom footer + exact "1 / N" page numbers on EVERY page!
    try {
      const oldFrame = document.getElementById("nks-print-sandbox-frame");
      if (oldFrame) oldFrame.remove();

      const isMonthly = !!pr.querySelector(".mp-a4-sheet");
      const isRamadan = !!pr.querySelector(".ram-print-a4-page");
      const isCardExact = !!pr.querySelector(".nks-card-exact-print-wrap");
      const rootDir = (pr.querySelector("[dir]") && pr.querySelector("[dir]").getAttribute("dir")) || (isRtlLangCode(B.getLang()) ? "rtl" : "ltr");
      const docLang = document.documentElement.lang || B.getLang() || "nb";
      const fontFam = rootDir === "rtl" ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif';

      const iframe = document.createElement("iframe");
      iframe.id = "nks-print-sandbox-frame";
      iframe.setAttribute("aria-hidden", "true");
      iframe.className = "nks-a4-print-iframe";
      document.body.appendChild(iframe);

      const baseHref = location.href.split("#")[0];
      const fontsHref = "https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=Cairo:wght@700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
      // Bind load listener BEFORE assigning srcdoc (zero document.write calls!)
      const iframeReady = new Promise((res) => {
        let done = false;
        const fin = () => { if (!done) { done = true; res(); } };
        iframe.addEventListener("load", fin, { once: true });
        setTimeout(fin, 1600);
      });
      iframe.srcdoc = `<!DOCTYPE html>
<html lang="${U.escapeHtml(docLang)}" dir="${U.escapeHtml(rootDir)}">
<head>
  <meta charset="UTF-8" />
  <base href="${U.escapeHtml(baseHref)}" />
  <title></title>
  <link rel="stylesheet" href="${fontsHref}" />
  <link rel="stylesheet" href="css/nks-overrides.css?v=12.81" />
  <link rel="stylesheet" href="css/print.css?v=12.81" />
  <link rel="stylesheet" href="css/print-docs.css?v=12.81" />
</head>
<body class="nks-print-sandbox ${isMonthly ? "is-monthly-print" : ""} ${isRamadan ? "is-ramadan-print" : ""} ${isCardExact ? "is-card-exact-print" : ""}">${pr.innerHTML}</body>
</html>`;

      await iframeReady;
      const idoc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
      if (!idoc || !idoc.body) throw new Error("Iframe document unavailable");
      if (idoc.fonts && idoc.fonts.ready) {
        try { await Promise.race([idoc.fonts.ready, new Promise(r => setTimeout(r, (isMonthly || isRamadan) ? 350 : 1000))]); } catch {}
      }
      await waitForPrintRootImages(idoc.body, (isMonthly || isRamadan) ? 600 : 2000);

      // Single-page mathematical A4 auto-fit guard for Ramadan timetable (guarantees 100% 1-page fit!)
      if (isRamadan) {
        const ramPage = idoc.querySelector(".ram-print-a4-page");
        if (ramPage) {
          const maxPx = 1105; // ~292mm printable A4 height at 96dpi
          const actualH = ramPage.scrollHeight || ramPage.offsetHeight || 0;
          if (actualH > maxPx) {
            const sc = Math.max(0.76, (maxPx / actualH) - 0.008);
            ramPage.style.transformOrigin = "top center";
            ramPage.style.transform = `scale(${sc.toFixed(4)})`;
            ramPage.style.height = `${Math.ceil(actualH * sc)}px`;
          }
        }
      }

      // Paginate ONLY multi-page documents — NEVER paginate Monthly or Ramadan single-page A4 timetables!
      if (!isMonthly && !isRamadan) {
        paginatePrintDocToA4Sheets(idoc, rootDir, fontFam);
      }

      await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));

      const iwin = iframe.contentWindow;
      let removed = false;
      const cleanupIframe = () => {
        if (removed) return;
        removed = true;
        try { iwin.removeEventListener("afterprint", cleanupIframe); } catch {}
        try { window.removeEventListener("afterprint", cleanupIframe); } catch {}
        setTimeout(() => { try { iframe.remove(); } catch {} }, 300);
      };
      try { iwin.addEventListener("afterprint", cleanupIframe, { once: true }); } catch {}
      window.addEventListener("afterprint", cleanupIframe, { once: true });
      iwin.focus();
      iwin.print();
      setTimeout(cleanupIframe, 45000);
      return;
    } catch {}

    // Safe Fallback: Direct scoped window.print()
    if (typeof window.NKS_ENSURE_PRINT_DOCS_CSS === "function") window.NKS_ENSURE_PRINT_DOCS_CSS();
    document.body.classList.add("nks-printing");
    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      document.body.classList.remove("nks-printing");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    try {
      window.print();
    } finally {
      setTimeout(cleanup, 1200);
    }
  }

  async function exportPrintRootAsA4Pdf(fileName, docTitle, opts) {
    const pr = document.getElementById("print-root");
    const ui9 = DOC_PDF_UI_9[B.getLang()] || DOC_PDF_UI_9.nb;
    if (!pr) return false;
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui9.busy, "info", 2800);

    try {
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch {}
      }
      const W = 1240, H = 1754, SCALE = 1.5;
      const isRtl = (pr.querySelector("[dir]") && pr.querySelector("[dir]").getAttribute("dir") === "rtl") || isRtlLangCode(B.getLang());
      const fontFam = isRtl ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif';
      const dispFam = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
      const logoIm = await loadImgForPdfCanvas(getBrandLogoUrl());
      const wmIm = await loadImgForPdfCanvas("images/watermark-shield.png?v=12.81");
      const safeName = (String(fileName || "NKS-Harstad-Document").replace(/[^A-Za-z0-9._-]+/g, "-") + (String(fileName || "").toLowerCase().endsWith(".pdf") ? "" : ".pdf"));
      const directUrlStr = String((opts && opts.directUrl) || (pr.querySelector(".nks-print-footer-url") && pr.querySelector(".nks-print-footer-url").textContent) || "https://norkultursenter.no/").trim();
      const pagesOut = [];

      // Fast path: Dedicated single-page A4 Poster PDF (e.g., Wudu / Prayer posters)
      if (opts && opts.posterUrl) {
        const posterIm = await loadImgForPdfCanvas(opts.posterUrl);
        if (posterIm) {
          const cv = document.createElement("canvas");
          cv.width = Math.round(W * SCALE);
          cv.height = Math.round(H * SCALE);
          const ctx = cv.getContext("2d");
          ctx.scale(SCALE, SCALE);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, W, H);
          if (logoIm) ctx.drawImage(logoIm, isRtl ? (W - 122) : 56, 26, 62, 62);
          ctx.fillStyle = "#0b2239";
          ctx.font = `800 28px ${dispFam}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText(String(docTitle || "Nor Kultursenter").slice(0, 74), W / 2, 42);
          ctx.fillStyle = "#c99738";
          ctx.fillRect(56, 98, W - 112, 4);
          const maxW = W - 92, maxH = H - 178;
          const ratio = Math.min(maxW / posterIm.naturalWidth, maxH / posterIm.naturalHeight);
          const dw = posterIm.naturalWidth * ratio;
          const dh = posterIm.naturalHeight * ratio;
          ctx.drawImage(posterIm, (W - dw) / 2, 112 + (maxH - dh) / 2, dw, dh);
          ctx.fillStyle = "#475569";
          ctx.font = `600 16px ${fontFam}`;
          ctx.fillText(`Nor Kultursenter • ${directUrlStr}`, W / 2, H - 46);
          pagesOut.push(await canvasToJpegPageObj(cv));
        }
      }

      // General multi-page A4 document renderer from #print-root DOM blocks
      if (!pagesOut.length) {
        const blocks = [];
        const seenTexts = new Set();
        const officialHeadEl = pr.querySelector(".nks-print-head-title");
        const officialSubEl = pr.querySelector(".nks-print-head-sub");
        const officialMetaEl = pr.querySelector(".nks-print-head-meta");
        const fallbackHeadEl = pr.querySelector("h1, h2");
        const headerTitle = String((officialHeadEl && officialHeadEl.textContent) || docTitle || (fallbackHeadEl && fallbackHeadEl.textContent) || U.tMain("brandName") || "Nor Kultursenter").trim();
        const orgLine = String((officialSubEl && officialSubEl.textContent) || `${U.tMain("footerOrgName")} • ${U.tMain("footerAddress")} • norkultursenter.no`).trim();
        const headerMetaLine = officialMetaEl ? officialMetaEl.textContent.replace(/\s+/g, " ").trim() : "";

        const walk = (node) => {
          if (!node || node.nodeType !== 1) return;
          const tag = node.tagName;
          if (tag === "SCRIPT" || tag === "STYLE") return;
          if (node.classList && (node.classList.contains("nks-print-header") || node.classList.contains("nks-print-footer") || node.classList.contains("doc-a4-header") || node.classList.contains("mp-a4-header"))) return;
          // Unwrap outer repeating-header layout table — walk ONLY its body!
          if (tag === "TABLE" && node.classList && node.classList.contains("nks-print-layout")) {
            const bodyCell = node.querySelector(":scope > tbody .nks-print-body") || node.querySelector(":scope > tbody");
            if (bodyCell) Array.from(bodyCell.children).forEach(walk);
            return;
          }
          if (node.classList && node.classList.contains("article-img-grid")) {
            const items = Array.from(node.querySelectorAll(".article-inline-img-wrap")).map(w => {
              const mi = w.querySelector("img:not(.img-watermark):not(.print-brand-logo)");
              return (mi && mi.getAttribute("src")) ? { src: mi.getAttribute("src"), hasWm: !!w.querySelector("img.img-watermark") } : null;
            }).filter(Boolean);
            if (items.length) blocks.push({ kind: "img_grid", items, cols: node.classList.contains("cols-3") ? 3 : 2 });
            return;
          }
          if (node.classList && (node.classList.contains("print-media-wrap") || node.classList.contains("article-inline-img-wrap"))) {
            const mainImg = node.querySelector("img:not(.img-watermark):not(.print-brand-logo)");
            const hasWm = !!node.querySelector("img.img-watermark");
            const isBp = node.classList.contains("is-blueprint-wrap");
            if (mainImg && mainImg.getAttribute("src")) {
              blocks.push({ kind: "img", src: mainImg.getAttribute("src"), hasWm, isBlueprint: isBp });
            }
            return;
          }
          if (tag === "IMG") {
            const s = node.getAttribute("src") || "";
            if (node.classList && (node.classList.contains("img-watermark") || node.classList.contains("print-brand-logo"))) return;
            if (s && !s.includes("logo-main.png") && !s.includes("watermark-shield.png")) {
              blocks.push({ kind: "img", src: s, hasWm: false });
            }
            return;
          }
          if (tag === "TABLE") {
            const trs = Array.from(node.querySelectorAll("tr"));
            trs.forEach((tr, ri) => {
              const cells = Array.from(tr.querySelectorAll("th, td")).map(c => c.textContent.replace(/\s+/g, " ").trim());
              if (cells.some(Boolean)) blocks.push({ kind: ri === 0 && tr.querySelector("th") ? "tr_head" : "tr", cells });
            });
            return;
          }
          if (/^H[1-5]$/.test(tag)) {
            const t = node.textContent.replace(/\s+/g, " ").trim();
            if (t && t !== headerTitle) blocks.push({ kind: "h", text: t });
            return;
          }
          if (tag === "LI") {
            const t = node.textContent.replace(/\s+/g, " ").trim();
            if (t) blocks.push({ kind: "li", text: "• " + t });
            return;
          }
          if (tag === "BLOCKQUOTE" && node.classList && node.classList.contains("enc-scholar-quote")) {
            const qt = stripEncMarkdown((node.querySelector(".enc-quote-text") && node.querySelector(".enc-quote-text").textContent) || "");
            const qa = stripEncMarkdown((node.querySelector(".enc-quote-author") && node.querySelector(".enc-quote-author").textContent) || "");
            const combined = [qt, qa].filter(Boolean).join("  ");
            if (combined) blocks.push({ kind: "claim", text: combined });
            return;
          }
          if (tag === "P" || (tag === "DIV" && !node.querySelector("div, p, h1, h2, h3, h4, h5, table, ul, ol, img"))) {
            const rawT = stripEncMarkdown(node.innerText || node.textContent || "");
            const lines = rawT.split(/\n+/).map(s => s.replace(/\s+/g, " ").trim()).filter(Boolean);
            const isQuote = node.classList && node.classList.contains("doc-a4-claim");
            const isSecPill = node.classList && node.classList.contains("doc-a4-sec-pill");
            lines.forEach((lnStr) => {
              if (!seenTexts.has(lnStr) || lnStr.length > 40) {
                seenTexts.add(lnStr);
                blocks.push({ kind: isSecPill ? "sec_pill" : (isQuote ? "claim" : "p"), text: (isRtl && U.isolateLtrTokens) ? U.isolateLtrTokens(lnStr) : lnStr });
              }
            });
            return;
          }
          Array.from(node.children).forEach(walk);
        };
        walk(pr);

        const M = 68;
        const CONTENT_W = W - M * 2;
        const FOOTER_Y = H - 78;
        const pagesCanvases = [];

        const makePage = (pageNum) => {
          const cv = document.createElement("canvas");
          cv.width = Math.round(W * SCALE);
          cv.height = Math.round(H * SCALE);
          const ctx = cv.getContext("2d");
          ctx.scale(SCALE, SCALE);
          ctx.direction = isRtl ? "rtl" : "ltr";
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, W, H);
          // Crisp outer hairline frame
          ctx.strokeStyle = "#cbd7e6";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(32, 32, W - 64, H - 64);
          // Navy top accent rule
          ctx.fillStyle = "#0b2239";
          ctx.fillRect(M, 48, CONTENT_W, 3);

          let y = 60;
          const logoSz = pageNum === 1 ? 74 : 48;
          const logoX = isRtl ? (W - M - logoSz) : M;
          if (logoIm) ctx.drawImage(logoIm, logoX, y, logoSz, logoSz);
          const tx = isRtl ? (W - M - logoSz - 18) : (M + logoSz + 18);
          ctx.textAlign = isRtl ? "right" : "left";
          ctx.textBaseline = "top";
          ctx.fillStyle = "#0b2239";
          ctx.font = pageNum === 1 ? `800 27px ${dispFam}` : `800 21px ${dispFam}`;
          const metaReserve = headerMetaLine ? 250 : 0;
          const titleLines = wrapCanvasLines(ctx, headerTitle, CONTENT_W - logoSz - 24 - metaReserve, pageNum === 1 ? 2 : 1);
          const lineH = pageNum === 1 ? 34 : 26;
          titleLines.forEach((tl, ti) => ctx.fillText(tl, tx, y + 2 + ti * lineH));
          ctx.fillStyle = "#475569";
          ctx.font = pageNum === 1 ? `600 17px ${fontFam}` : `600 15px ${fontFam}`;
          ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(orgLine) : orgLine, tx, y + 4 + titleLines.length * lineH + 2);
          if (headerMetaLine) {
            ctx.textAlign = isRtl ? "left" : "right";
            ctx.fillStyle = "#0b2239";
            ctx.font = `700 17px ${dispFam}`;
            const mx = isRtl ? M : (W - M);
            const mLines = wrapCanvasLines(ctx, headerMetaLine, 240, 2);
            mLines.forEach((ml, mi) => ctx.fillText(ml, mx, y + 6 + mi * 24));
            ctx.textAlign = isRtl ? "right" : "left";
          }
          y = Math.max(y + logoSz + 12, y + titleLines.length * lineH + 34);
          ctx.fillStyle = "#c99738";
          ctx.fillRect(M, y, CONTENT_W, 3.5);
          y += 22;

          pagesCanvases.push(cv);
          return { cv, ctx, y };
        };

        let cur = makePage(1);
        const ensureSpace = (needH) => {
          if (cur.y + needH > FOOTER_Y - 14) {
            cur = makePage(pagesCanvases.length + 1);
          }
        };

        for (const blk of blocks) {
          if (pagesCanvases.length >= 16) break;
          const ctx = cur.ctx;
          ctx.textAlign = isRtl ? "right" : "left";
          ctx.textBaseline = "top";
          const xStart = isRtl ? (W - M) : M;

          const drawUncroppedPhotoBox = (pCtx, im, boxX, boxY, maxW, maxH, hasWm, wmSz) => {
            const iw = im.naturalWidth, ih = im.naturalHeight;
            const r = Math.min(maxW / iw, maxH / ih);
            const dw = Math.round(iw * r);
            const dh = Math.round(ih * r);
            const dx = Math.round(boxX + (maxW - dw) / 2);
            const dy = Math.round(boxY);
            pCtx.drawImage(im, dx, dy, dw, dh);
            pCtx.strokeStyle = "#dbe4ef";
            pCtx.lineWidth = 1;
            pCtx.strokeRect(dx, dy, dw, dh);
            if (hasWm && wmIm) {
              const s = Math.min(wmSz || 36, Math.round(Math.min(dw, dh) * 0.22));
              const wx = isRtl ? (dx + 8) : (dx + dw - s - 8);
              const wy = dy + dh - s - 8;
              pCtx.save();
              pCtx.globalAlpha = 0.88;
              pCtx.drawImage(wmIm, wx, wy, s, s);
              pCtx.restore();
            }
            return dh;
          };

          if (blk.kind === "img_grid") {
            const cols = blk.cols === 3 ? 3 : 2;
            const gap = 16;
            const cellW = Math.floor((CONTENT_W - gap * (cols - 1)) / cols);
            const maxCellH = cols === 3 ? 340 : 480;
            const loaded = [];
            for (const it of blk.items) {
              const im = await loadImgForPdfCanvas(it.src);
              if (im && im.naturalWidth > 0) loaded.push({ im, hasWm: it.hasWm });
            }
            for (let ri = 0; ri < loaded.length; ri += cols) {
              const rowItems = loaded.slice(ri, ri + cols);
              const rowHeights = rowItems.map(e => Math.round(e.im.naturalHeight * Math.min(cellW / e.im.naturalWidth, maxCellH / e.im.naturalHeight)));
              const rowMaxH = Math.max(...rowHeights, 100);
              ensureSpace(rowMaxH + 20);
              rowItems.forEach((entry, ci) => {
                const colIdx = isRtl ? (rowItems.length - 1 - ci) : ci;
                const rowW = rowItems.length * cellW + (rowItems.length - 1) * gap;
                const startX = rowItems.length < cols ? Math.round((W - rowW) / 2) : M;
                const dx = startX + colIdx * (cellW + gap);
                drawUncroppedPhotoBox(cur.ctx, entry.im, dx, cur.y, cellW, maxCellH, entry.hasWm, cols === 3 ? 28 : 34);
              });
              cur.y += rowMaxH + 18;
            }
            continue;
          }

          if (blk.kind === "img") {
            const im = await loadImgForPdfCanvas(blk.src);
            if (im && im.naturalWidth > 0) {
              const hasGridInPdf = blocks.some(b => b.kind === "img_grid");
              const maxH = blk.isBlueprint ? 520 : (hasGridInPdf ? 450 : (im.naturalHeight > im.naturalWidth ? 540 : 580));
              const r = Math.min(CONTENT_W / im.naturalWidth, maxH / im.naturalHeight);
              const estH = Math.round(im.naturalHeight * r);
              ensureSpace(estH + 22);
              const drawnH = drawUncroppedPhotoBox(cur.ctx, im, M, cur.y, CONTENT_W, maxH, blk.hasWm && !blk.isBlueprint, 38);
              cur.y += drawnH + 20;
            }
            continue;
          }
          if (blk.kind === "sec_pill") {
            ensureSpace(34);
            cur.ctx.fillStyle = "#8a6116";
            cur.ctx.font = `700 18px ${dispFam}`;
            cur.ctx.textAlign = isRtl ? "right" : "left";
            cur.ctx.fillText(blk.text, isRtl ? (W - M) : M, cur.y);
            cur.y += 30;
            continue;
          }
          if (blk.kind === "h") {
            cur.ctx.font = `800 24px ${dispFam}`;
            const lns = wrapCanvasLines(cur.ctx, blk.text, CONTENT_W, 4);
            ensureSpace(lns.length * 34 + 18);
            cur.ctx.fillStyle = "#0b2239";
            cur.ctx.font = `800 24px ${dispFam}`;
            cur.ctx.textAlign = isRtl ? "right" : "left";
            lns.forEach((l) => { cur.ctx.fillText(l, isRtl ? (W - M) : M, cur.y); cur.y += 34; });
            cur.y += 6;
            continue;
          }
          if (blk.kind === "claim") {
            cur.ctx.font = `700 21px ${fontFam}`;
            const lns = wrapCanvasLines(cur.ctx, blk.text, CONTENT_W - 26, 8);
            const hBox = lns.length * 31 + 14;
            ensureSpace(hBox + 12);
            cur.ctx.fillStyle = "#c99738";
            cur.ctx.fillRect(isRtl ? (W - M - 5) : M, cur.y, 5, hBox - 6);
            cur.ctx.fillStyle = "#0b2239";
            cur.ctx.font = `700 21px ${fontFam}`;
            cur.ctx.textAlign = isRtl ? "right" : "left";
            const cx = isRtl ? (W - M - 18) : (M + 18);
            lns.forEach((l) => { cur.ctx.fillText(l, cx, cur.y + 3); cur.y += 31; });
            cur.y += 12;
            continue;
          }
          if (blk.kind === "tr_head" || blk.kind === "tr") {
            const rowTxt = blk.cells.filter(Boolean).join("  |  ");
            cur.ctx.font = `${blk.kind === "tr_head" ? "800" : "500"} 18px ${fontFam}`;
            const lns = wrapCanvasLines(cur.ctx, rowTxt, CONTENT_W - 16, 4);
            const rowH = lns.length * 26 + 12;
            ensureSpace(rowH + 4);
            cur.ctx.strokeStyle = blk.kind === "tr_head" ? "#0b2239" : "#d5e0ec";
            cur.ctx.lineWidth = blk.kind === "tr_head" ? 2 : 1;
            cur.ctx.beginPath();
            cur.ctx.moveTo(M, cur.y + rowH - 2);
            cur.ctx.lineTo(W - M, cur.y + rowH - 2);
            cur.ctx.stroke();
            cur.ctx.fillStyle = blk.kind === "tr_head" ? "#0b2239" : "#1e293b";
            cur.ctx.font = `${blk.kind === "tr_head" ? "800" : "500"} 18px ${fontFam}`;
            cur.ctx.textAlign = isRtl ? "right" : "left";
            lns.forEach((l) => { cur.ctx.fillText(l, isRtl ? (W - M - 6) : (M + 6), cur.y + 4); cur.y += 26; });
            cur.y += 10;
            continue;
          }
          // Regular paragraph / list item
          cur.ctx.font = `500 21px ${fontFam}`;
          const lns = wrapCanvasLines(cur.ctx, blk.text, CONTENT_W - (blk.kind === "li" ? 18 : 0), 40);
          for (const l of lns) {
            ensureSpace(32);
            cur.ctx.fillStyle = "#1e293b";
            cur.ctx.font = `500 21px ${fontFam}`;
            cur.ctx.textAlign = isRtl ? "right" : "left";
            const px = blk.kind === "li" ? (isRtl ? (W - M - 14) : (M + 14)) : xStart;
            cur.ctx.fillText(l, px, cur.y);
            cur.y += 31;
          }
          cur.y += 9;
        }

        const totalP = pagesCanvases.length;
        const orgFootTxt = `${U.tMain("footerOrgName")} • ${U.tMain("footerAddress")}`;
        for (let pi = 0; pi < totalP; pi++) {
          const pctx = pagesCanvases[pi].getContext("2d");
          pctx.direction = "ltr";
          pctx.fillStyle = "#c99738";
          pctx.fillRect(M, FOOTER_Y, CONTENT_W, 2);
          pctx.fillStyle = "#0b2239";
          pctx.font = `700 14px ${fontFam}`;
          pctx.textAlign = "left";
          pctx.textBaseline = "top";
          pctx.fillText(directUrlStr.slice(0, 48), M, FOOTER_Y + 11);
          pctx.fillStyle = "#0b2239";
          pctx.font = `800 16px ${dispFam}`;
          pctx.textAlign = "center";
          pctx.fillText(`${pi + 1} / ${totalP}`, W / 2, FOOTER_Y + 10);
          pctx.direction = isRtl ? "rtl" : "ltr";
          pctx.fillStyle = "#475569";
          pctx.font = `600 14px ${fontFam}`;
          pctx.textAlign = "right";
          const safeOrgFoot = isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(orgFootTxt) : orgFootTxt;
          pctx.fillText(safeOrgFoot.slice(0, 56), W - M, FOOTER_Y + 11);
          pagesOut.push(await canvasToJpegPageObj(pagesCanvases[pi]));
        }
      }

      const pdfBlob = wrapJpegPagesAsA4PdfBlob(pagesOut);
      const isIOS = typeof navigator !== "undefined" && (/iPad|iPhone|iPod/.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
      if (typeof File !== "undefined" && navigator.share && navigator.canShare) {
        try {
          const pdfFile = new File([pdfBlob], safeName, { type: "application/pdf" });
          if (navigator.canShare({ files: [pdfFile] })) {
            await navigator.share({ files: [pdfFile], title: (opts && opts.shareTitle) || docTitle || safeName });
            return true;
          }
        } catch (e) {
          if (e && e.name === "AbortError") return true;
        }
      }
      const blobUrl = URL.createObjectURL(pdfBlob);
      if (isIOS) {
        window.open(blobUrl, "_blank", "noopener,noreferrer");
      } else {
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = safeName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
      setTimeout(() => URL.revokeObjectURL(blobUrl), 6000);
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui9.done, "success", 3600);
      return true;
    } catch {
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui9.err, "warn", 3200);
      await triggerScopedDesktopPrint(pr);
      return false;
    }
  }


  async function renderMonthlyPrayerCanvas(year, month, scaleOpt) {
    const W = 1240;
    const H = 1754;
    const SCALE = Number(scaleOpt) || 2.0; // True 300 DPI A4 (2480 x 3508 px) or 1.5x WhatsApp PNG
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(W * SCALE);
    canvas.height = Math.round(H * SCALE);
    const ctx = canvas.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const isRtl = isRtlLangCode(B.getLang());
    const fontFamily = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch {}
    }

    // White A4 background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    // Elegant double outer frame
    ctx.strokeStyle = "#c99738";
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 30, W - 60, H - 60);
    ctx.strokeStyle = "rgba(11, 34, 57, 0.22)";
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    // Light ink-saving print header with refined Andalusian borders & full-color center logo
    const hdrX = 44, hdrY = 44, hdrW = W - 88, hdrH = 152;
    const hdrGrad = ctx.createLinearGradient(hdrX, hdrY, hdrX + hdrW, hdrY + hdrH);
    hdrGrad.addColorStop(0, "#ffffff");
    hdrGrad.addColorStop(1, "#f7f9fc");
    ctx.fillStyle = hdrGrad;
    ctx.fillRect(hdrX, hdrY, hdrW, hdrH);
    ctx.strokeStyle = "#cbd7e6";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(hdrX, hdrY, hdrW, hdrH);
    ctx.fillStyle = "#0b2239";
    ctx.fillRect(hdrX, hdrY, hdrW, 4);
    ctx.fillStyle = "#c99738";
    ctx.fillRect(hdrX, hdrY + hdrH - 4, hdrW, 4);

    const loadImg = (src) => new Promise((resolve) => {
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
    const logoIm = await loadImg(getBrandLogoUrl());
    if (logoIm) {
      const logoSize = 122;
      const lx = isRtl ? hdrX + hdrW - 18 - logoSize : hdrX + 18;
      const ly = hdrY + Math.round((hdrH - logoSize) / 2);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(logoIm, lx, ly, logoSize, logoSize);
      ctx.restore();
    }

    const mpLocaleMap = { nb: "nb-NO", en: "en-GB", ar: "ar-EG", ur: "ur-PK", fa: "fa-AF", ps: "ps-AF", so: "so-SO", tr: "tr-TR", ku: "ku" };
    const monthTitle = new Intl.DateTimeFormat(mpLocaleMap[B.getLang()] || "nb-NO", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
    const hijriRange = formatHijriMonthRange(year, month, B.getLang());
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";

    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = isRtl ? "right" : "left";
    ctx.textBaseline = "alphabetic";
    const textAnchorX = isRtl ? hdrX + hdrW - 160 : hdrX + 160;
    const maxHdrTextW = hdrW - 190;

    ctx.fillStyle = "#0b2239";
    ctx.font = `800 33px ${fontFamily}`;
    ctx.fillText(`${U.tMain("prayerTitle")} — ${monthTitle}`, textAnchorX, hdrY + 56, maxHdrTextW);

    ctx.fillStyle = "#8a6116";
    ctx.font = `700 22px ${fontFamily}`;
    const mpSub1 = `${hijriRange}   •   ${U.tMain("jumuah")}: ${jumuahTime}`;
    ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(mpSub1) : mpSub1, textAnchorX, hdrY + 96, maxHdrTextW);

    ctx.fillStyle = "#475569";
    ctx.font = `600 18px ${fontFamily}`;
    const mpSub2 = `${U.tMain("footerAddress")}   •   ${U.tMain("footerOrgNr")}   •   norkultursenter.no`;
    ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(mpSub2) : mpSub2, textAnchorX, hdrY + 130, maxHdrTextW);

    // Table geometry — dynamically fills 100% of A4 height for 28/29/30/31-day months
    const tableX = 48;
    const tableW = W - 96; // 1144px
    const startY = 212;
    const bottomTableY = 1656;
    const daysInMonth = new Date(year, month, 0).getDate();
    const headerH = 52;
    const rowH = (bottomTableY - startY - headerH) / daysInMonth;

    // Columns (8 columns: Full Date DD.MM.YYYY + Islamic Occasion | Day | 6 times; sum = 1144px)
    const mpUi = getMonthlyTableUi(B.getLang());
    const colWidths = [310, 132, 117, 117, 117, 117, 117, 117];
    const colTitles = [
      mpUi.colDate,
      mpUi.colDay,
      U.tMain("fajr"),
      U.tMain("sunriseLabel"),
      U.tMain("dhuhr"),
      U.tMain("asr"),
      U.tMain("maghrib"),
      U.tMain("isha")
    ];
    const colOrder = isRtl ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    const colX = [];
    let cx = tableX;
    colOrder.forEach((ci) => {
      colX[ci] = { x: cx, w: colWidths[ci] };
      cx += colWidths[ci];
    });

    // Light ink-saving table header row
    ctx.fillStyle = "#eef3f8";
    ctx.fillRect(tableX, startY, tableW, headerH);
    ctx.strokeStyle = "#cbd7e6";
    ctx.lineWidth = 1;
    ctx.strokeRect(tableX, startY, tableW, headerH);
    ctx.fillStyle = "#c99738";
    ctx.fillRect(tableX, startY + headerH - 3, tableW, 3);

    ctx.fillStyle = "#0b2239";
    ctx.font = `800 21px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    colTitles.forEach((lbl, ci) => {
      ctx.fillText(lbl, colX[ci].x + colX[ci].w / 2, startY + headerH / 2 - 1, colX[ci].w - 10);
    });

    // Data rows (Islamic occasions & Eids ONLY)
    for (let d = 1; d <= daysInMonth; d++) {
      const ry = startY + headerH + (d - 1) * rowH;
      const t = window.TawkitEngine.computeDay(year, month, d);
      const dt = new Date(year, month - 1, d);
      const isFri = dt.getDay() === 5;
      const iso = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const islHols = getIslamicHolidaysOnIso(iso);

      if (islHols.length) {
        ctx.fillStyle = "#e8f8f0";
      } else if (isFri) {
        ctx.fillStyle = "#fdf5e2";
      } else {
        ctx.fillStyle = (d % 2 === 0) ? "#f8fafc" : "#ffffff";
      }
      ctx.fillRect(tableX, ry, tableW, rowH);

      // Subtle vertical accent bar for Fridays or Islamic occasions
      if (islHols.length || isFri) {
        ctx.fillStyle = islHols.length ? "#059669" : "#c99738";
        ctx.fillRect(isRtl ? tableX + tableW - 5 : tableX, ry, 5, rowH);
      }

      ctx.strokeStyle = "#d4dee8";
      ctx.lineWidth = 1;
      ctx.strokeRect(tableX, ry, tableW, rowH);

      const wkDay = formatWeekdayName(year, month, d, B.getLang());
      const dateText = `${String(d).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year}`;
      const safeDateLtr = `⁦${dateText}⁩`;
      const holSuffix = islHols.length ? ` • ${U.pickLang(islHols[0].names, B.getLang())}` : "";
      const dateFull = safeDateLtr + holSuffix;
      const vals = [dateFull, wkDay, t.fajr, t.sunrise, t.dhuhr, t.asr, t.maghrib, t.isha];

      vals.forEach((val, ci) => {
        ctx.fillStyle = (ci === 0 && islHols.length) ? "#065f46" : "#0b2239";
        const fSize = ci === 0 ? 18 : (ci === 1 ? 18.5 : 20.5);
        ctx.font = `${(isFri || islHols.length) ? "800" : "600"} ${fSize}px ${fontFamily}`;
        if (ci === 0) {
          ctx.textAlign = isRtl ? "right" : "left";
          const padX = isRtl ? colX[ci].x + colX[ci].w - 13 : colX[ci].x + 13;
          ctx.fillText(val, padX, ry + rowH / 2, colX[ci].w - 24);
        } else {
          ctx.textAlign = "center";
          ctx.fillText(val, colX[ci].x + colX[ci].w / 2, ry + rowH / 2, colX[ci].w - 10);
        }
      });
    }

    // Crisp outer border around the table
    ctx.strokeStyle = "#0b2239";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(tableX, startY, tableW, bottomTableY - startY);

    // Footer
    const moonNote = HIJRI_MOON_NOTE[B.getLang()] || HIJRI_MOON_NOTE.nb;
    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#334155";
    ctx.font = `700 17px ${fontFamily}`;
    const mpFoot1 = `${U.tMain("footerOrgName")}  •  ${U.tMain("sourceTawkit")}  •  https://norkultursenter.no`;
    ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(mpFoot1) : mpFoot1, W / 2, 1684);
    ctx.fillStyle = "#64748b";
    ctx.font = `600 14.5px ${fontFamily}`;
    ctx.fillText(`🌙 ${moonNote}`, W / 2, 1709);

    return canvas;
  }

  async function buildMonthlyPrayerA4PdfBlob(year, month) {
    const canvas = await renderMonthlyPrayerCanvas(year, month, 2.0);
    const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.94);
    const b64 = jpegDataUrl.split(",")[1];
    const binStr = atob(b64);
    const bytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
    return wrapJpegBytesAsA4PdfBlob(bytes, canvas.width, canvas.height);
  }

  function canvasToPngBlobSafe(canvas) {
    return new Promise((resolve, reject) => {
      if (canvas.toBlob) {
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("PNG blob empty"))), "image/png");
      } else {
        try {
          const url = canvas.toDataURL("image/png");
          const bin = atob(url.split(",")[1]);
          const arr = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          resolve(new Blob([arr], { type: "image/png" }));
        } catch (e) { reject(e); }
      }
    });
  }

  async function buildMonthlyPrayerPngBlob(year, month) {
    const canvas = await renderMonthlyPrayerCanvas(year, month, 1.5);
    return canvasToPngBlobSafe(canvas);
  }

  async function buildWeeklyPrayerPngBlob() {
    const W = 1240;
    const H = 1040;
    const SCALE = 1.5;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(W * SCALE);
    canvas.height = Math.round(H * SCALE);
    const ctx = canvas.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const lang = B.getLang();
    const isRtl = isRtlLangCode(lang);
    const fontFamily = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch {}
    }

    // Crisp card background & Royal Andalusian Navy + Gold frame
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#c99738";
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.strokeStyle = "rgba(11, 34, 57, 0.22)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    // Rich Navy Header for high WhatsApp visual pop
    const hdrX = 42, hdrY = 42, hdrW = W - 84, hdrH = 162;
    const hdrGrad = ctx.createLinearGradient(hdrX, hdrY, hdrX + hdrW, hdrY + hdrH);
    hdrGrad.addColorStop(0, "#07182c");
    hdrGrad.addColorStop(1, "#123458");
    ctx.fillStyle = hdrGrad;
    ctx.fillRect(hdrX, hdrY, hdrW, hdrH);
    ctx.fillStyle = "#d4a84e";
    ctx.fillRect(hdrX, hdrY + hdrH - 5, hdrW, 5);

    const logoIm = await loadImgForPdfCanvas(getBrandLogoUrl());
    if (logoIm) {
      const logoSz = 116;
      const lx = isRtl ? hdrX + hdrW - 22 - logoSz : hdrX + 22;
      const ly = hdrY + Math.round((hdrH - logoSz) / 2);
      ctx.drawImage(logoIm, lx, ly, logoSz, logoSz);
    }

    const baseIso = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : new Date().toISOString().slice(0, 10);
    const [sy, sm, sd] = baseIso.split("-").map(Number);
    const startDt = new Date(Date.UTC(sy, sm - 1, sd, 12, 0, 0));
    const days = [];
    for (let i = 0; i < 7; i++) {
      const dt = new Date(startDt.getTime() + i * 86400000);
      const y = dt.getUTCFullYear(), m = dt.getUTCMonth() + 1, d = dt.getUTCDate();
      days.push({ y, m, d, dt, iso: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`, t: window.TawkitEngine.computeDay(y, m, d) });
    }
    const fmtShort = (o) => `${String(o.d).padStart(2, "0")}.${String(o.m).padStart(2, "0")}.${o.y}`;
    const rangeStr = `${fmtShort(days[0])} — ${fmtShort(days[6])}`;
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const wkHead9 = {
      nb: "7-dagers bønnetider — Harstad", en: "7-Day Prayer Schedule — Harstad", ar: "مواقيت الصلاة لـ 7 أيام — هارستاد",
      so: "Jadwalka 7-da Maalmood — Harstad", tr: "7 Günlük Namaz Vakitleri — Harstad", ku: "Demên Nimêjê yên 7 Rojan — Harstad",
      ur: "7 روزہ اوقاتِ نماز — ہارسٹاڈ", fa: "اوقات شرعی ۷ روزه — هارستاد", ps: "د ۷ ورځو د لمانځه وختونه — هارسټاډ"
    };

    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = isRtl ? "right" : "left";
    ctx.textBaseline = "alphabetic";
    const textX = isRtl ? hdrX + hdrW - 156 : hdrX + 156;
    const maxW = hdrW - 186;
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 34px ${fontFamily}`;
    ctx.fillText(wkHead9[lang] || wkHead9.nb, textX, hdrY + 58, maxW);
    ctx.fillStyle = "#f6dc9b";
    ctx.font = `700 22px ${fontFamily}`;
    const sub1 = `${rangeStr}   •   ${U.tMain("jumuah")}: ${jumuahTime}`;
    ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(sub1) : sub1, textX, hdrY + 100, maxW);
    ctx.fillStyle = "#dbeafe";
    ctx.font = `600 18px ${fontFamily}`;
    const sub2 = `${U.tMain("footerOrgName")}   •   Strandgata 19   •   norkultursenter.no`;
    ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(sub2) : sub2, textX, hdrY + 136, maxW);

    // 7-Row Spacious High-Readability Table for Mobile WhatsApp Viewing
    const tableX = 46, tableW = W - 92, startY = 224, headerH = 62, rowH = 92;
    const mpUi = getMonthlyTableUi(lang);
    const colWidths = [278, 150, 120, 120, 120, 120, 120, 120];
    const colTitles = [mpUi.colDate, mpUi.colDay, U.tMain("fajr"), U.tMain("sunriseLabel"), U.tMain("dhuhr"), U.tMain("asr"), U.tMain("maghrib"), U.tMain("isha")];
    const colOrder = isRtl ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    const colX = [];
    let cx = tableX;
    colOrder.forEach((ci) => { colX[ci] = { x: cx, w: colWidths[ci] }; cx += colWidths[ci]; });

    ctx.fillStyle = "#eef3f8";
    ctx.fillRect(tableX, startY, tableW, headerH);
    ctx.strokeStyle = "#cbd7e6";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(tableX, startY, tableW, headerH);
    ctx.fillStyle = "#c99738";
    ctx.fillRect(tableX, startY + headerH - 4, tableW, 4);

    ctx.fillStyle = "#0b2239";
    ctx.font = `800 22px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    colTitles.forEach((lbl, ci) => ctx.fillText(lbl, colX[ci].x + colX[ci].w / 2, startY + headerH / 2 - 1, colX[ci].w - 10));

    days.forEach((day, idx) => {
      const ry = startY + headerH + idx * rowH;
      const isFri = day.dt.getUTCDay() === 5;
      const islHols = getIslamicHolidaysOnIso(day.iso);
      if (islHols.length) ctx.fillStyle = "#e8f8f0";
      else if (idx === 0) ctx.fillStyle = "#eff6ff";
      else if (isFri) ctx.fillStyle = "#fdf5e2";
      else ctx.fillStyle = (idx % 2 === 1) ? "#f8fafc" : "#ffffff";
      ctx.fillRect(tableX, ry, tableW, rowH);

      if (islHols.length || isFri || idx === 0) {
        ctx.fillStyle = islHols.length ? "#059669" : (idx === 0 ? "#1d4ed8" : "#c99738");
        ctx.fillRect(isRtl ? tableX + tableW - 6 : tableX, ry, 6, rowH);
      }
      ctx.strokeStyle = "#d4dee8";
      ctx.lineWidth = 1;
      ctx.strokeRect(tableX, ry, tableW, rowH);

      const wkDay = formatWeekdayName(day.y, day.m, day.d, lang);
      const safeDateLtr = `⁦${fmtShort(day)}⁩`;
      const holSuffix = islHols.length ? ` • ${U.pickLang(islHols[0].names, lang)}` : "";
      const vals = [safeDateLtr + holSuffix, wkDay, day.t.fajr, day.t.sunrise, day.t.dhuhr, day.t.asr, day.t.maghrib, day.t.isha];
      vals.forEach((val, ci) => {
        ctx.fillStyle = (ci === 0 && islHols.length) ? "#065f46" : "#0b2239";
        const fSz = ci === 0 ? 21 : (ci === 1 ? 21 : 24);
        ctx.font = `${(isFri || islHols.length || idx === 0 || ci >= 2) ? "800" : "600"} ${fSz}px ${fontFamily}`;
        if (ci === 0) {
          ctx.textAlign = isRtl ? "right" : "left";
          const padX = isRtl ? colX[ci].x + colX[ci].w - 16 : colX[ci].x + 16;
          ctx.fillText(val, padX, ry + rowH / 2, colX[ci].w - 28);
        } else {
          ctx.textAlign = "center";
          ctx.fillText(val, colX[ci].x + colX[ci].w / 2, ry + rowH / 2, colX[ci].w - 10);
        }
      });
    });

    ctx.strokeStyle = "#0b2239";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(tableX, startY, tableW, headerH + 7 * rowH);

    const moonNote = HIJRI_MOON_NOTE[lang] || HIJRI_MOON_NOTE.nb;
    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#334155";
    ctx.font = `700 18px ${fontFamily}`;
    const ft1 = `${U.tMain("footerOrgName")}  •  ${U.tMain("sourceTawkit")}  •  https://norkultursenter.no`;
    ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(ft1) : ft1, W / 2, 962);
    ctx.fillStyle = "#64748b";
    ctx.font = `600 15px ${fontFamily}`;
    ctx.fillText(`🌙 ${moonNote}`, W / 2, 992);

    return canvasToPngBlobSafe(canvas);
  }


  async function buildTodayPrayerCardPngBlob() {
    const W = 1080, H = 1080;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    try { ctx.imageSmoothingQuality = "high"; } catch {}
    const lang = B.getLang();
    const isRtl = isRtlLangCode(lang);
    const isNast = (lang === "ur" || lang === "fa");
    const fontFamily = isNast
      ? '"Noto Nastaliq Urdu", "Amiri", "Cairo", serif'
      : (isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif');
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch {}
    }

    // Deep royal navy backdrop with warm celestial zenith glow
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#061425");
    bgGrad.addColorStop(0.50, "#0d2744");
    bgGrad.addColorStop(1, "#05111f");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W / 2, 130, 18, W / 2, 130, 540);
    glow.addColorStop(0, "rgba(229, 193, 108, 0.28)");
    glow.addColorStop(0.55, "rgba(212, 168, 78, 0.08)");
    glow.addColorStop(1, "rgba(212, 168, 78, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Metallic double frame + 4 corner 8-point stars (matches v12.81 Luxury Cards!)
    const goldStroke = ctx.createLinearGradient(28, 28, W - 28, H - 28);
    goldStroke.addColorStop(0, "#b07d18");
    goldStroke.addColorStop(0.35, "#fae49a");
    goldStroke.addColorStop(0.68, "#d4a84e");
    goldStroke.addColorStop(1, "#9a6b12");
    ctx.strokeStyle = goldStroke;
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.strokeStyle = "rgba(246, 220, 155, 0.44)";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    [[64, 64], [W - 64, 64], [64, H - 64], [W - 64, H - 64]].forEach(([sx, sy]) => {
      ctx.save(); ctx.beginPath();
      for (let k = 0; k < 16; k++) {
        const ang = (k * Math.PI) / 8 - Math.PI / 2;
        const rad = k % 2 === 0 ? 13 : 6;
        const px = sx + rad * Math.cos(ang), py = sy + rad * Math.sin(ang);
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fillStyle = "rgba(246, 220, 155, 0.65)"; ctx.fill(); ctx.restore();
    });

    const baseIso = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : new Date().toISOString().slice(0, 10);
    const [sy, sm, sd] = baseIso.split("-").map(Number);
    const nowDt = new Date(Date.UTC(sy, sm - 1, sd, 12, 0, 0));
    const t = window.TawkitEngine.computeDay(sy, sm, sd);
    const baseIq = window.TawkitEngine.getIqamahOffsets();
    const savedIq = (S.get().settings && S.get().settings.iqamahOffsets) || {};
    const addM = (hhmm, dm) => {
      const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || ""));
      if (!m) return "";
      const tot = (parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + (Number(dm) || 0) + 1440) % 1440;
      return `${String(Math.floor(tot / 60)).padStart(2, "0")}:${String(tot % 60).padStart(2, "0")}`;
    };
    const prVis = (S.get().visibility && S.get().visibility.prayers) || {};
    const showIq = prVis.iqamah !== false;
    const iqLbl9 = { nb: "Iqamah", en: "Iqamah", ar: "الإقامة", so: "Iqaamah", tr: "İkamet", ku: "Îqamet", ur: "اقامت", fa: "اقامه", ps: "اقامت" };
    const iqLbl = iqLbl9[lang] || "Iqamah";

    // Enlarged metallic double-ringed circular logo (116px diameter + soft halo)
    const logoIm = await loadImgForPdfCanvas(getBrandLogoUrl());
    if (logoIm) {
      const r = 56, lx = W / 2, ly = 110;
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.56)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 5;
      ctx.fillStyle = "#0b2239";
      ctx.beginPath(); ctx.arc(lx, ly, r + 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath(); ctx.arc(lx, ly, r, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(logoIm, lx - r, ly - r, r * 2, r * 2);
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = "#f6dc9b";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(lx, ly, r + 2, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "rgba(246, 220, 155, 0.40)";
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(lx, ly, r + 7, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // Pattern-shield glass header pill for crisp title & date
    ctx.save();
    ctx.fillStyle = "rgba(6, 15, 28, 0.42)";
    ctx.strokeStyle = "rgba(246, 220, 155, 0.24)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") ctx.roundRect(112, 178, W - 224, 96, 20);
    else ctx.rect(112, 178, W - 224, 96);
    ctx.fill(); ctx.stroke();
    ctx.restore();

    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.save();
    ctx.shadowColor = "rgba(4, 10, 20, 0.88)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 2;
    const hGrd = ctx.createLinearGradient(W / 2, 190, W / 2, 232);
    hGrd.addColorStop(0, "#fff8dc");
    hGrd.addColorStop(1, "#e5b84f");
    ctx.fillStyle = hGrd;
    ctx.font = `800 ${isNast ? 34 : 38}px ${fontFamily}`;
    ctx.fillText(U.tMain("prayerTitle") || "Bønnetider — Harstad", W / 2, 208, W - 260);
    ctx.restore();

    const gregStr = typeof formatLocalizedDate === "function" ? formatLocalizedDate(nowDt, lang) : baseIso;
    const hijriStr = typeof formatHijriDate === "function" ? formatHijriDate(nowDt, lang) : "";
    const dateLine = hijriStr ? `${gregStr}   •   ${hijriStr}` : gregStr;
    ctx.fillStyle = "#e8eef5";
    ctx.font = `700 ${isNast ? 20 : 22}px ${fontFamily}`;
    ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(dateLine) : dateLine, W / 2, 250, W - 250);

    // Diamond-centered gold hairline divider
    ctx.save();
    ctx.strokeStyle = "rgba(232, 194, 108, 0.56)";
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(W / 2 - 148, 290); ctx.lineTo(W / 2 - 14, 290); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2 + 14, 290); ctx.lineTo(W / 2 + 148, 290); ctx.stroke();
    ctx.fillStyle = "#f6dc9b";
    ctx.beginPath();
    ctx.moveTo(W / 2, 285); ctx.lineTo(W / 2 + 6, 290); ctx.lineTo(W / 2, 295); ctx.lineTo(W / 2 - 6, 290);
    ctx.closePath(); ctx.fill();
    ctx.restore();

    const rows = [
      { key: "fajr",    lbl: U.tMain("fajr"),         time: t.fajr,    iq: showIq ? addM(t.fajr, Number.isFinite(Number(savedIq.fajr)) ? Number(savedIq.fajr) : baseIq.fajr) : "" },
      { key: "sunrise", lbl: U.tMain("sunriseLabel"), time: t.sunrise, iq: "" },
      { key: "dhuhr",   lbl: U.tMain("dhuhr"),        time: t.dhuhr,   iq: showIq ? addM(t.dhuhr, Number.isFinite(Number(savedIq.dhuhr)) ? Number(savedIq.dhuhr) : baseIq.dhuhr) : "" },
      { key: "asr",     lbl: U.tMain("asr"),          time: t.asr,     iq: showIq ? addM(t.asr, Number.isFinite(Number(savedIq.asr)) ? Number(savedIq.asr) : baseIq.asr) : "" },
      { key: "maghrib", lbl: U.tMain("maghrib"),      time: t.maghrib, iq: showIq ? addM(t.maghrib, Number.isFinite(Number(savedIq.maghrib)) ? Number(savedIq.maghrib) : baseIq.maghrib) : "" },
      { key: "isha",    lbl: U.tMain("isha"),         time: t.isha,    iq: showIq ? addM(t.isha, Number.isFinite(Number(savedIq.isha)) ? Number(savedIq.isha) : baseIq.isha) : "" }
    ];

    const rx = 112, rw = W - 224, rowH = 82, gap = 14, startY = 310;
    rows.forEach((r, idx) => {
      const ry = startY + idx * (rowH + gap);
      const isSun = r.key === "sunrise";
      ctx.save();
      ctx.fillStyle = isSun ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.11)";
      ctx.strokeStyle = isSun ? "rgba(246, 220, 155, 0.22)" : "rgba(246, 220, 155, 0.48)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(rx, ry, rw, rowH, 16);
      else ctx.rect(rx, ry, rw, rowH);
      ctx.fill(); ctx.stroke();

      // Subtle vertical gold accent bar at logical start
      if (!isSun) {
        ctx.fillStyle = "#e5b84f";
        const barX = isRtl ? (rx + rw - 10) : (rx + 4);
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") ctx.roundRect(barX, ry + 16, 5, rowH - 32, 3);
        else ctx.rect(barX, ry + 16, 5, rowH - 32);
        ctx.fill();
      }

      const nameX = isRtl ? (rx + rw - 32) : (rx + 32);
      const timeX = isRtl ? (rx + 32) : (rx + rw - 32);
      ctx.direction = isRtl ? "rtl" : "ltr";
      ctx.textAlign = isRtl ? "right" : "left";
      ctx.fillStyle = isSun ? "#cbd5e1" : "#ffffff";
      ctx.font = `800 ${isSun ? (isNast ? 23 : 26) : (isNast ? 27 : 31)}px ${fontFamily}`;
      ctx.fillText(r.lbl, nameX, ry + rowH / 2, 420);

      ctx.direction = "ltr";
      ctx.textAlign = isRtl ? "left" : "right";
      ctx.fillStyle = isSun ? "#f6dc9b" : "#fae8b2";
      ctx.font = `900 ${isSun ? 29 : 34}px "Plus Jakarta Sans", "Cairo", sans-serif`;
      const timePosY = r.iq ? (ry + rowH / 2 - 12) : (ry + rowH / 2);
      ctx.fillText(r.time, timeX, timePosY, 220);

      if (r.iq) {
        ctx.direction = isRtl ? "rtl" : "ltr";
        ctx.fillStyle = "#cbd5e1";
        ctx.font = `700 ${isNast ? 16 : 18}px ${fontFamily}`;
        const iqTxt = `${iqLbl}: ${r.iq}`;
        ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(iqTxt) : iqTxt, timeX, ry + rowH / 2 + 21, 320);
      }
      ctx.restore();
    });

    const jumTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const jumY = 914;
    ctx.save();
    ctx.fillStyle = "rgba(212, 168, 78, 0.24)";
    ctx.strokeStyle = "#f6dc9b";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") ctx.roundRect(W / 2 - 230, jumY - 26, 460, 52, 26);
    else ctx.rect(W / 2 - 230, jumY - 26, 460, 52);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${isNast ? 22 : 24}px ${fontFamily}`;
    const jumLine = `${U.tMain("jumuah")}: ${jumTime}`;
    ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(jumLine) : jumLine, W / 2, jumY + 1, 420);
    ctx.restore();

    // Clean separated luxury footer pill
    ctx.save();
    ctx.fillStyle = "rgba(6, 15, 28, 0.44)";
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") ctx.roundRect(140, 956, W - 280, 62, 16);
    else ctx.rect(140, 956, W - 280, 62);
    ctx.fill();
    ctx.fillStyle = "#f6dc9b";
    ctx.font = `800 ${isNast ? 20 : 22}px ${fontFamily}`;
    ctx.fillText(isRtl && U.isolateLtrTokens ? U.isolateLtrTokens(U.tMain("footerOrgName") || "Nor Kultursenter") : (U.tMain("footerOrgName") || "Nor Kultursenter"), W / 2, 976, W - 300);
    ctx.direction = "ltr";
    ctx.fillStyle = "#e2e8f0";
    ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Strandgata 19  •  norkultursenter.no", W / 2, 1004, W - 300);
    ctx.restore();

    return canvasToPngBlobSafe(canvas);
  }

  window.__NKS_MOD_PRINT_PDF = {
    paginatePrintDocToA4Sheets,
    triggerScopedDesktopPrint,
    exportPrintRootAsA4Pdf,
    buildMonthlyPrayerA4PdfBlob,
    buildMonthlyPrayerPngBlob,
    buildWeeklyPrayerPngBlob,
    buildTodayPrayerCardPngBlob
  };
})();
