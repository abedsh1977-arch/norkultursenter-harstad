/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MULTI-PROVIDER AUTO-TRANSLATE ENGINE (v12.79)
   - Loaded strictly on-demand (0 KB initial mobile boot!)
   - Providers: 1) Google Translate (gtx) -> 2) MyMemory -> 3) Lingva
   ========================================================================== */
(function () {
  const H = window.__NKS_TR_HOST;
  if (!H) return;
  const { LANGS, isRtlCode, sha256Hex } = H;
  const API_LANG_MAP = { nb: "no", en: "en", ar: "ar", ur: "ur", fa: "fa", ps: "ps", so: "so", tr: "tr", ku: "ku" };

  function detectSourceLang(text, hintLang) {
    const s = String(text || "");
    const hasAr = /[\u0600-\u06FF]/.test(s);
    if (hasAr) {
      if (hintLang === "ps" || /[ټډړڼځڅښږېۍ]/.test(s)) return "ps";
      if (hintLang === "ur" || /[ٹڈڑںےھ]/.test(s)) return "ur";
      if (hintLang === "fa" || (/[پچژگ]/.test(s) && !/[ٹڈڑںےھټډړڼځڅښږېۍ]/.test(s))) return "fa";
      return "ar";
    }
    if (hintLang && !isRtlCode(hintLang)) return hintLang;
    if (/[êîûÊÎÛ]|\b(ji|bo|û|bi|li|ye|ne|em|hûn)\b/i.test(s)) return "ku";
    if (/[æøåÆØÅ]|\b(og|er|til|med|for|som|av|vi|vårt|senteret|harstad)\b/i.test(s)) return "nb";
    if (/[ğışçĞİŞÇ]/.test(s)) return "tr";
    return "en";
  }

  function splitIntoTransChunks(text, maxLen) {
    const lines = String(text || "").split(/\n/);
    const chunks = [];
    let buf = "";
    for (const line of lines) {
      if ((buf ? buf.length + 1 : 0) + line.length <= maxLen) {
        buf = buf ? (buf + "\n" + line) : line;
      } else {
        if (buf) { chunks.push(buf); buf = ""; }
        if (line.length <= maxLen) {
          buf = line;
        } else {
          const words = line.split(/\s+/);
          let wbuf = "";
          for (const w of words) {
            if ((wbuf ? wbuf.length + 1 : 0) + w.length <= maxLen) {
              wbuf = wbuf ? (wbuf + " " + w) : w;
            } else {
              if (wbuf) chunks.push(wbuf);
              wbuf = w;
            }
          }
          if (wbuf) buf = wbuf;
        }
      }
    }
    if (buf) chunks.push(buf);
    return chunks.length ? chunks : [String(text || "")];
  }

  async function fetchTransJson(url, timeoutMs) {
    const ms = timeoutMs || 7000;
    if (typeof AbortController === "undefined") {
      const r = await fetch(url, { referrerPolicy: "no-referrer" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const r = await fetch(url, { signal: ctrl.signal, referrerPolicy: "no-referrer" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } finally {
      clearTimeout(timer);
    }
  }

  const _transMemoCache = {};
  function getTransCacheKey(fromCode, toCode, txt) {
    return `${fromCode}>${toCode}::${txt.slice(0, 120)}::${txt.length}`;
  }
  function readTransCache(k) {
    if (_transMemoCache[k]) return _transMemoCache[k];
    try {
      const v = sessionStorage.getItem("nks_tr_" + sha256Hex(k).slice(0, 16));
      if (v) { _transMemoCache[k] = v; return v; }
    } catch {}
    return "";
  }
  function writeTransCache(k, val) {
    _transMemoCache[k] = val;
    try { sessionStorage.setItem("nks_tr_" + sha256Hex(k).slice(0, 16), val); } catch {}
  }

  const _transInFlight = new Map();
  const _transProviderDownUntil = { google: 0, mymemory: 0, lingva: 0, lingva2: 0 };
  const _transProviderFails = { google: 0, mymemory: 0, lingva: 0, lingva2: 0 };
  function _isTransProvOpen(p) { return Date.now() >= (_transProviderDownUntil[p] || 0); }
  function _markTransProvFail(p) {
    _transProviderFails[p] = (_transProviderFails[p] || 0) + 1;
    if (_transProviderFails[p] >= 2) {
      _transProviderDownUntil[p] = Date.now() + 60000;
      _transProviderFails[p] = 0;
    }
  }
  function _markTransProvOk(p) { _transProviderFails[p] = 0; _transProviderDownUntil[p] = 0; }

  async function translateChunkResilient(chunk, fromCode, toCode, deadlineAt) {
    const cleanChunk = String(chunk || "");
    if (!cleanChunk.trim() || fromCode === toCode) return { ok: true, text: cleanChunk };
    const cKey = getTransCacheKey(fromCode, toCode, cleanChunk.trim());
    const cached = readTransCache(cKey);
    if (cached) return { ok: true, text: cached };
    if (typeof navigator !== "undefined" && navigator.onLine === false) return { ok: false, text: cleanChunk };
    if (deadlineAt && Date.now() >= deadlineAt) return { ok: false, text: cleanChunk };
    if (_transInFlight.has(cKey)) return _transInFlight.get(cKey);

    const _rem = (cap) => {
      if (!deadlineAt) return cap;
      const left = deadlineAt - Date.now();
      return left > 350 ? Math.min(cap, left) : 0;
    };

    const p = (async () => {
      // 1. Primary: Google Translate public endpoint (CORS-friendly, fast, all 9 languages)
      const gMs = _rem(4500);
      if (gMs && _isTransProvOpen("google")) {
        try {
          const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(fromCode)}&tl=${encodeURIComponent(toCode)}&dt=t&q=${encodeURIComponent(cleanChunk)}`;
          const gj = await fetchTransJson(gUrl, gMs);
          if (Array.isArray(gj) && Array.isArray(gj[0])) {
            const joined = gj[0].map(seg => (Array.isArray(seg) && typeof seg[0] === "string") ? seg[0] : "").join("").trim();
            if (joined) { _markTransProvOk("google"); writeTransCache(cKey, joined); return { ok: true, text: joined }; }
          }
          _markTransProvFail("google");
        } catch { _markTransProvFail("google"); }
      }

      // 2. Fallback 1: MyMemory Translation API
      const mMs = _rem(3800);
      if (mMs && _isTransProvOpen("mymemory")) {
        try {
          const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanChunk.slice(0, 480))}&langpair=${encodeURIComponent(fromCode)}|${encodeURIComponent(toCode)}`;
          const mj = await fetchTransJson(mUrl, mMs);
          const mt = mj && mj.responseData && mj.responseData.translatedText;
          if (mt && typeof mt === "string" && mt.trim() && !/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID LANGUAGE/i.test(mt)) {
            _markTransProvOk("mymemory");
            writeTransCache(cKey, mt.trim());
            return { ok: true, text: mt.trim() };
          }
          _markTransProvFail("mymemory");
        } catch { _markTransProvFail("mymemory"); }
      }

      // 3. Fallback 2: Lingva Translate (primary + lunar mirror allowed in CSP)
      const l1Ms = _rem(3500);
      if (l1Ms && _isTransProvOpen("lingva")) {
        try {
          const lUrl = `https://lingva.ml/api/v1/${encodeURIComponent(fromCode)}/${encodeURIComponent(toCode)}/${encodeURIComponent(cleanChunk)}`;
          const lj = await fetchTransJson(lUrl, l1Ms);
          if (lj && typeof lj.translation === "string" && lj.translation.trim()) {
            _markTransProvOk("lingva");
            writeTransCache(cKey, lj.translation.trim());
            return { ok: true, text: lj.translation.trim() };
          }
          _markTransProvFail("lingva");
        } catch { _markTransProvFail("lingva"); }
      }

      const l2Ms = _rem(3500);
      if (l2Ms && _isTransProvOpen("lingva2")) {
        try {
          const l2Url = `https://lingva.lunar.icu/api/v1/${encodeURIComponent(fromCode)}/${encodeURIComponent(toCode)}/${encodeURIComponent(cleanChunk)}`;
          const l2j = await fetchTransJson(l2Url, l2Ms);
          if (l2j && typeof l2j.translation === "string" && l2j.translation.trim()) {
            _markTransProvOk("lingva2");
            writeTransCache(cKey, l2j.translation.trim());
            return { ok: true, text: l2j.translation.trim() };
          }
          _markTransProvFail("lingva2");
        } catch { _markTransProvFail("lingva2"); }
      }

      return { ok: false, text: cleanChunk };
    })();

    _transInFlight.set(cKey, p);
    try { return await p; } finally { _transInFlight.delete(cKey); }
  }

  async function translateOneLang(sourceText, srcLang, targetLang, deadlineAt) {
    const txt = String(sourceText || "").trim();
    if (!txt) return { ok: true, text: "" };
    const effectiveSrc = detectSourceLang(txt, srcLang);
    if (targetLang === effectiveSrc) return { ok: true, text: txt };

    const fromCode = API_LANG_MAP[effectiveSrc] || "en";
    const toCode = API_LANG_MAP[targetLang] || "en";

    // Split around [IMG1], [IMG1:wide], [IMG1:side|Caption] tokens so inline image markers are NEVER altered
    const segments = txt.split(/(\[IMG\d+(?::[a-z]+)?(?:\|[^\]]*)?\])/gi);
    let allOk = true;
    const outSegments = [];
    for (const seg of segments) {
      if (!seg) continue;
      const imgTok = seg.match(/^\[IMG(\d+)(?::([a-z]+))?(?:\|([^\]]*))?\]$/i);
      if (imgTok) {
        const numPart = imgTok[1];
        const modePart = imgTok[2] ? `:${imgTok[2].toLowerCase()}` : "";
        const rawCap = (imgTok[3] || "").trim();
        if (rawCap && (!deadlineAt || Date.now() < deadlineAt)) {
          const resCap = await translateChunkResilient(rawCap, fromCode, toCode, deadlineAt);
          if (!resCap.ok) allOk = false;
          outSegments.push(`[IMG${numPart}${modePart}|${String(resCap.text || rawCap).replace(/[\]\r\n]+/g, " ").trim()}]`);
        } else {
          outSegments.push(`[IMG${numPart}${modePart}${rawCap ? "|" + rawCap : ""}]`);
        }
        continue;
      }
      if (!seg.trim()) {
        outSegments.push(seg);
        continue;
      }
      const chunks = splitIntoTransChunks(seg, 420);
      const translatedParts = [];
      for (const ch of chunks) {
        if (deadlineAt && Date.now() >= deadlineAt) {
          allOk = false;
          translatedParts.push(ch);
          continue;
        }
        const resChunk = await translateChunkResilient(ch, fromCode, toCode, deadlineAt);
        if (!resChunk.ok) allOk = false;
        translatedParts.push(resChunk.text);
      }
      outSegments.push(translatedParts.join("\n"));
    }
    return { ok: allOk, text: outSegments.join("") };
  }


  async function translateBatchOneLang(texts, srcLang, targetLang) {
    if (!Array.isArray(texts) || !texts.length) return { ok: true, items: [] };
    const results = texts.map(t => String(t || ""));
    const nonEmptyIndices = [];
    for (let i = 0; i < results.length; i++) {
      if (results[i].trim()) nonEmptyIndices.push(i);
    }
    if (!nonEmptyIndices.length) return { ok: true, items: results };

    const firstSample = results[nonEmptyIndices[0]];
    const effectiveSrc = detectSourceLang(firstSample, srcLang);
    if (targetLang === effectiveSrc) return { ok: true, items: results };

    const fromCode = API_LANG_MAP[effectiveSrc] || "en";
    const toCode = API_LANG_MAP[targetLang] || "en";
    const SEP = "\n§§§\n";

    // Group texts into ~1050-char batches for Google Translate (10x faster than 1-by-1)
    const batches = [];
    let curBatch = [];
    let curLen = 0;
    for (const idx of nonEmptyIndices) {
      const txt = results[idx].trim();
      const cKey = getTransCacheKey(fromCode, toCode, txt);
      const cached = readTransCache(cKey);
      if (cached) {
        results[idx] = cached;
        continue;
      }
      if (curBatch.length && (curLen + txt.length + SEP.length > 1050 || curBatch.length >= 8)) {
        batches.push(curBatch);
        curBatch = [];
        curLen = 0;
      }
      curBatch.push(idx);
      curLen += txt.length + SEP.length;
    }
    if (curBatch.length) batches.push(curBatch);

    let anySuccess = batches.length === 0;
    let anyFail = false;
    let cursor = 0;
    async function worker() {
      while (cursor < batches.length) {
        const bIndices = batches[cursor++];
        if (bIndices.length === 1) {
          const i = bIndices[0];
          const r = await translateOneLang(results[i], effectiveSrc, targetLang);
          if (r && r.ok && r.text) { results[i] = r.text; anySuccess = true; }
          else anyFail = true;
          continue;
        }
        const joined = bIndices.map(i => results[i].trim().replace(/\n+/g, " ")).join(SEP);
        let batchOk = false;
        try {
          const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(fromCode)}&tl=${encodeURIComponent(toCode)}&dt=t&q=${encodeURIComponent(joined)}`;
          const gj = await fetchTransJson(gUrl, 8500);
          if (Array.isArray(gj) && Array.isArray(gj[0])) {
            const trJoined = gj[0].map(seg => (Array.isArray(seg) && typeof seg[0] === "string") ? seg[0] : "").join("");
            const parts = trJoined.split(/\s*§{2,4}\s*/).map(s => s.trim());
            if (parts.length === bIndices.length && parts.every(Boolean)) {
              bIndices.forEach((origIdx, k) => {
                const origTxt = results[origIdx].trim();
                writeTransCache(getTransCacheKey(fromCode, toCode, origTxt), parts[k]);
                results[origIdx] = parts[k];
              });
              batchOk = true;
              anySuccess = true;
            }
          }
        } catch {}

        if (!batchOk) {
          await Promise.all(bIndices.map(async (i) => {
            const r = await translateOneLang(results[i], effectiveSrc, targetLang);
            if (r && r.ok && r.text) { results[i] = r.text; anySuccess = true; }
            else anyFail = true;
          }));
        }
      }
    }
    await Promise.all([worker(), worker(), worker()]);
    return { ok: anySuccess && !anyFail, partial: anySuccess, items: results };
  }

  async function autoTranslateToAllLangs(sourceText, srcLang, opts) {
    const res = {};
    const txt = String(sourceText || "").trim();
    LANGS.forEach(l => { res[l] = txt; });
    if (!txt) return res;

    const effectiveSrc = detectSourceLang(txt, srcLang);
    const maxTotalMs = (opts && Number(opts.maxTotalMs) > 2000) ? Number(opts.maxTotalMs) : 13000;
    const deadlineAt = Date.now() + maxTotalMs;
    const onProgress = (opts && typeof opts.onProgress === "function") ? opts.onProgress : null;
    const skipSignal = (opts && opts.skipSignal && typeof opts.skipSignal === "object") ? opts.skipSignal : null;
    const isSkipped = () => Boolean(skipSignal && skipSignal.skipped);
    const targets = LANGS.filter(t => t !== effectiveSrc);
    const doneTargets = new Set();
    let completed = 0;

    if (onProgress) { try { onProgress(0, targets.length); } catch {} }

    let cursor = 0;
    async function langWorker() {
      while (cursor < targets.length) {
        if (isSkipped()) break;
        const target = targets[cursor++];
        if (Date.now() >= deadlineAt || isSkipped()) {
          H.addFailedLang(target);
          continue;
        }
        try {
          const r = await translateOneLang(txt, effectiveSrc, target, deadlineAt);
          if (!isSkipped()) {
            res[target] = (r && r.text) ? r.text : txt;
            doneTargets.add(target);
            if (!r || !r.ok) H.addFailedLang(target);
          }
        } catch {
          H.addFailedLang(target);
        } finally {
          completed++;
          if (onProgress && !isSkipped()) {
            try { onProgress(Math.min(completed, targets.length), targets.length); } catch {}
          }
        }
      }
    }

    const poolSize = Math.min(3, targets.length);
    const runPool = Promise.all(Array.from({ length: poolSize }, () => langWorker()));
    const racers = [runPool, new Promise((r) => setTimeout(r, maxTotalMs + 400))];
    if (skipSignal && skipSignal.promise && typeof skipSignal.promise.then === "function") {
      racers.push(skipSignal.promise);
    }
    await Promise.race(racers);
    targets.forEach((t) => { if (!doneTargets.has(t)) H.addFailedLang(t); });
    return res;
  }

  window.__NKS_TRANSLATE_TOOLS = {
    detectSourceLang,
    splitIntoTransChunks,
    translateChunkResilient,
    translateOneLang,
    translateBatchOneLang,
    autoTranslateToAllLangs
  };
})();
