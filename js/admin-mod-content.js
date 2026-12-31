/* ==========================================================================
   NOR KULTURSENTER — LAZY ADMIN MODULE: CONTENT & PUBLISHING (v11.16)
   Tabs: adm-news, adm-ticker, adm-dhikr, adm-gallery, adm-greetings
   ========================================================================== */
(function () {
  const B = window.__NKS_ADM_BRIDGE;
  if (!B) return;
  const {
    LANGS, STORE, ADMIN_PERMISSION_DEFS, ALL_TAB_KEYS, DEFAULT_GREETINGS, DEFAULT_GALLERY_PHOTOS, DEFAULT_JANAZAH_CONFIG,
    normalizeGalleryCategory, restoreDefaultGalleryPhotos, cleanupGallerySmart,
    markAdminDirty, clearAdminDirty, isAdminFormDirty, getAdminSyncState, getAdminConflictNotice, clearAdminConflictNotice,
    logPublicationEvent, isPrimaryAdminOnly, uploadMediaToCloudOrKeep, mergeCloudPubAuditItems, isCloudStorageUploadActive, cleanupOrphanCloudUrls,
    applyLogoWatermark, autoTranslateToAllLangs, buildDefaultCommunitySection, buildDefaultVisibility,
    clearAdminDomPanels, closeModalById, enforceAdminPermissions, escapeHtml, formatTranslateWarning, getLastTranslateReport, translateOneLang,
    getAdminUsers, getCurrentAdminSession, getHarstadTodayISO, getLang, hashUserPassword, hasPermission,
    hydrateCommunityToolsDefaults, importMembersSpreadsheet, DEFAULT_BOARD_COMMITTEES, getBoardCommitteeByKey,
    isDeputyBoardMember, isGenericBoardPlaceholderName, isLoggedIn, isRtlCode, isSafeHttpsUrl,
    isSuperAdmin, logAdminAction, mergeVisibility, normalizeNorwayPhone, openModalById, parseNorwegianFnr,
    pickLang, resetTranslateReport, safeMediaUrl, sanitizeCsvCell, saveStore, setAdminUsers,
    syncNewsPhotoToGallery, tAdm, tMain, wasRegisteredBefore15, watermarkImgHtml, captureAdminSnapshot
  } = B;
  const C = window.__NKS_ADM_CORE;
  if (!C) return;
  const {
    renderPermIconHtml, ext9, notifyQuickSaved, renderAdminWorkspaceChrome,
    jumpToAdminTarget, registerAdminUndo, updateAdminPerfChip, renderAdminPanel,
    renderSingleAdminTab, markAdminTabDirty, renderAdmDisplaySafe,
    getAdmSettingsGroup, setAdmSettingsGroup, getMemberFilterMode, setMemberFilterMode, runResilientTranslateBatch, syncStickySaveBar
  } = C;

  const RETRY_FAILED_UI_9 = {
    nb: { btn: "🔄 Oversett kun feilede språk", busy: "⏳ Oversetter feilede språk...", ok: "✅ Alle feilede språk ble oversatt og lagret!" },
    en: { btn: "🔄 Retry failed languages only", busy: "⏳ Retrying failed languages...", ok: "✅ All failed languages translated and saved!" },
    ar: { btn: "🔄 إعادة ترجمة اللغات المتعثّرة فقط", busy: "⏳ جارٍ إعادة ترجمة اللغات المتعثّرة...", ok: "✅ تم إكمال ترجمة اللغات المتعثّرة وحفظها!" },
    so: { btn: "🔄 Ku celi luqadaha fashilmay oo keliya", busy: "⏳ Dib u turjumaya...", ok: "✅ Dhammaan luqadaha waa la turjumay oo la kaydiyay!" },
    tr: { btn: "🔄 Yalnızca başarısız dilleri yeniden çevir", busy: "⏳ Yeniden çevriliyor...", ok: "✅ Eksik diller çevrildi ve kaydedildi!" },
    ku: { btn: "🔄 Tenê zimanên biserneketî dîsa wergerîne", busy: "⏳ Dîsa tê wergerandin...", ok: "✅ Hemû ziman hatin wergerandin û tomarkirin!" },
    ur: { btn: "🔄 صرف ناکام زبانوں کا دوبارہ ترجمہ کریں", busy: "⏳ دوبارہ ترجمہ ہو رہا ہے...", ok: "✅ تمام باقی زبانوں کا ترجمہ محفوظ ہو گیا!" },
    fa: { btn: "🔄 ترجمه مجدد فقط زبان‌های ناموفق", busy: "⏳ در حال ترجمه مجدد...", ok: "✅ همه زبان‌های باقی‌مانده ترجمه و ذخیره شدند!" },
    ps: { btn: "🔄 یوازې پاتې ژبې بیا وژباړئ", busy: "⏳ بیا ژباړل کېږي...", ok: "✅ ټولې پاتې ژبې وژباړل شوې او ثبت شوې!" }
  };

  const TRANS_EMPTY_ONLY_9 = {
    nb: "Kun tomme felt", en: "Empty fields only", ar: "الفارغ فقط",
    ur: "صرف خالی خانے", fa: "فقط فیلدهای خالی", ps: "یوازې تشې برخې",
    so: "Meelaha bannaan keliya", tr: "Sadece boş alanlar", ku: "Tenê qadên vala"
  };

  let editingNewsId = null;
  let newsDraft = null;
  let draftInlineImgs = [];
  let draftInlineCleanFlags = [];
  let draftCoverImg = "";
  let draftCoverClean = false;
  let draftPdfUrl = "";
  let draftPdfName = "";

  function createEmptyNewsDraft() {
    const title = {}, excerpt = {}, body = {};
    const origT = {}, origE = {}, origB = {};
    LANGS.forEach(l => {
      title[l] = ""; excerpt[l] = ""; body[l] = "";
      origT[l] = ""; origE[l] = ""; origB[l] = "";
    });
    const cats = (STORE.settings && STORE.settings.newsCategories) || [];
    return {
      category: (cats[0] && cats[0].key) || "general",
      date: getHarstadTodayISO(),
      status: "published",
      publishAt: "",
      hideHeroTitle: false,
      layoutMode: "auto",
      title,
      excerpt,
      body,
      _orig: { title: origT, excerpt: origE, body: origB }
    };
  }

  function loadNewsDraftFromItem(item) {
    const d = createEmptyNewsDraft();
    if (!item) return d;
    d.category = item.category || d.category;
    d.date = item.date || d.date;
    d.status = item.status === "draft" ? "draft" : "published";
    d.publishAt = item.publishAt || "";
    d.hideHeroTitle = Boolean(item.hideHeroTitle);
    d.layoutMode = ["auto", "report", "event", "album"].includes(String(item.layoutMode || "")) ? String(item.layoutMode) : "auto";
    LANGS.forEach(l => {
      const tv = (item.title && item.title[l]) || "";
      const ev = (item.excerpt && item.excerpt[l]) || "";
      const bv = (item.body && item.body[l]) || "";
      d.title[l] = tv;
      d.excerpt[l] = ev;
      d.body[l] = bv;
      d._orig.title[l] = tv;
      d._orig.excerpt[l] = ev;
      d._orig.body[l] = bv;
    });
    return d;
  }

  function captureNewsDraftFromDom() {
    const box = document.getElementById("adm-news");
    if (!box) return;
    const catEl = document.getElementById("adm-news-cat");
    const dateEl = document.getElementById("adm-news-date");
    if (!catEl && !dateEl) return;
    if (!newsDraft) newsDraft = createEmptyNewsDraft();
    if (catEl) newsDraft.category = catEl.value;
    if (dateEl) newsDraft.date = dateEl.value;
    const stEl = document.getElementById("adm-news-status-sel");
    const pubAtEl = document.getElementById("adm-news-publish-at");
    if (stEl) newsDraft.status = stEl.value;
    if (pubAtEl) newsDraft.publishAt = pubAtEl.value;
    const hhtEl = document.getElementById("adm-news-hide-hero-title");
    if (hhtEl) newsDraft.hideHeroTitle = !!hhtEl.checked;
    const layEl = document.getElementById("adm-news-layout-sel");
    if (layEl) newsDraft.layoutMode = layEl.value || "auto";
    LANGS.forEach(l => {
      const ti = box.querySelector(`.adm-news-title[data-lang="${l}"]`);
      const ei = box.querySelector(`.adm-news-excerpt[data-lang="${l}"]`);
      const bi = box.querySelector(`.adm-news-body[data-lang="${l}"]`);
      if (ti) newsDraft.title[l] = ti.value;
      if (ei) newsDraft.excerpt[l] = ei.value;
      if (bi) newsDraft.body[l] = bi.value;
    });
  }

  function hasUnsavedNewsDraft() {
    captureNewsDraftFromDom();
    if (!newsDraft) return false;
    const hasText = LANGS.some(l =>
      (newsDraft.title[l] && newsDraft.title[l].trim()) ||
      (newsDraft.body[l] && newsDraft.body[l].trim())
    );
    return !!(hasText || draftCoverImg || draftInlineImgs.length || draftPdfName);
  }

  // =========================================================================
  // RENDER ALL 7 ADMIN TABS (100% LOCALIZED TO ACTIVE DISPLAY LANGUAGE)
  // =========================================================================

  let editingDhikrId = null;

  // ---- TAB 2B: CUSTOM & SEASONAL DHIKR / REMINDERS (30 Built-in + Custom Scheduled) ----

  // =========================================================================
  // v12.82 BULK ACTIONS (WITH UNDO) & SMART BASE64 -> WEBP MEDIA MANAGER (9 LANGS)
  // =========================================================================
  const BULK_MEDIA_UI_9 = {
    nb: { selAll: "Velg alle", selected: "valgt", show: "👁️ Vis valgte", hide: "🙈 Skjul valgte", del: "🗑️ Slett valgte", delConfirm: "Slette valgte elementer? Du kan angre umiddelbart.", undone: "↩️ Massehandling angret!", done: "✅ Oppdatert", mmHead: "🗜️ Mediebehandler — Base64 til WebP-komprimering", mmNone: "✅ Ingen tunge innebygde Base64-bilder funnet i databasen!", mmFound: "innebygde bilder funnet", mmCompAll: "⚡ Komprimer alle tunge (>60 KB) til WebP", mmCompOne: "🗜️ WebP", mmBusy: "⏳ Komprimerer...", mmSaved: "✅ Sparte", mmColSrc: "Kilde", mmColSz: "Størrelse" },
    en: { selAll: "Select all", selected: "selected", show: "👁️ Show Selected", hide: "🙈 Hide Selected", del: "🗑️ Delete Selected", delConfirm: "Delete selected items? You can undo immediately.", undone: "↩️ Bulk action undone!", done: "✅ Updated", mmHead: "🗜️ Media Manager — Smart Base64 to WebP Compression", mmNone: "✅ No heavy embedded Base64 images found in STORE!", mmFound: "embedded images found", mmCompAll: "⚡ Compress All Heavy (>60 KB) to WebP", mmCompOne: "🗜️ WebP", mmBusy: "⏳ Compressing...", mmSaved: "✅ Saved", mmColSrc: "Location", mmColSz: "Size" },
    ar: { selAll: "تحديد الكل", selected: "محدّد", show: "👁️ إظهار المحدّد", hide: "🙈 إخفاء المحدّد", del: "🗑️ حذف المحدّد", delConfirm: "هل تريد حذف العناصر المحدّدة؟ يمكنك التراجع فوراً.", undone: "↩️ تم التراجع عن الإجراء الجماعي!", done: "✅ تم التحديث", mmHead: "🗜️ مدير الوسائط — ضغط صور Base64 الذكي إلى WebP", mmNone: "✅ لا توجد صور Base64 ثقيلة مضمّنة في قاعدة البيانات!", mmFound: "صورة مضمّنة تم رصدها", mmCompAll: "⚡ ضغط كل الصور الثقيلة (>60 KB) إلى WebP", mmCompOne: "🗜️ WebP", mmBusy: "⏳ جارٍ الضغط...", mmSaved: "✅ تم توفير", mmColSrc: "الموضع", mmColSz: "الحجم" },
    so: { selAll: "Dooro dhammaan", selected: "la doortay", show: "👁️ Muuji", hide: "🙈 Qari", del: "🗑️ Tirtir", delConfirm: "Tirtir waxyaabaha la doortay? Waad ka noqon kartaa isla markiiba.", undone: "↩️ Waa laga noqday!", done: "✅ La cusboonaysiiyay", mmHead: "🗜️ Maamulka Warbaahinta — Base64 ilaa WebP", mmNone: "✅ Ma jiraan sawirro Base64 culus oo ku jira xogta!", mmFound: "sawirro la helay", mmCompAll: "⚡ Dhammaan (>60 KB) u beddel WebP", mmCompOne: "🗜️ WebP", mmBusy: "⏳ Yaraynaya...", mmSaved: "✅ La badbaadiyay", mmColSrc: "Goobta", mmColSz: "Cabbirka" },
    tr: { selAll: "Tümünü seç", selected: "seçili", show: "👁️ Seçilileri Göster", hide: "🙈 Seçilileri Gizle", del: "🗑️ Seçilileri Sil", delConfirm: "Seçili öğeler silinsin mi? Hemen geri alabilirsiniz.", undone: "↩️ Toplu işlem geri alındı!", done: "✅ Güncellendi", mmHead: "🗜️ Medya Yöneticisi — Base64'ten WebP'ye Sıkıştırma", mmNone: "✅ Veritabanında ağır gömülü Base64 görsel bulunamadı!", mmFound: "gömülü görsel bulundu", mmCompAll: "⚡ Tüm Ağır Görselleri (>60 KB) WebP Yap", mmCompOne: "🗜️ WebP", mmBusy: "⏳ Sıkıştırılıyor...", mmSaved: "✅ Tasarruf", mmColSrc: "Konum", mmColSz: "Boyut" },
    ku: { selAll: "Hemûyan hilbijêre", selected: "hilbijartî", show: "👁️ Nîşan bide", hide: "🙈 Veşêre", del: "🗑️ Jê bibe", delConfirm: "Tiştên hilbijartî jê bibî? Tu dikarî yekser vegerînî.", undone: "↩️ Kiryar hate betal kirin!", done: "✅ Hate nûkirin", mmHead: "🗜️ Rêveberê Medyayê — Base64 bo WebP", mmNone: "✅ Tu wêneyên Base64 yên giran nehatin dîtin!", mmFound: "wêne hatin dîtin", mmCompAll: "⚡ Hemû yên giran (>60 KB) bike WebP", mmCompOne: "🗜️ WebP", mmBusy: "⏳ Tê kêmkirin...", mmSaved: "✅ Hate parastin", mmColSrc: "Cih", mmColSz: "Mezinahî" },
    ur: { selAll: "سب منتخب کریں", selected: "منتخب", show: "👁️ منتخب دکھائیں", hide: "🙈 منتخب چھپائیں", del: "🗑️ منتخب حذف کریں", delConfirm: "منتخب اشیاء حذف کریں؟ آپ فوراً واپس لا سکتے ہیں۔", undone: "↩️ اجتماعی عمل واپس ہو گیا!", done: "✅ اپ ڈیٹ ہو گیا", mmHead: "🗜️ میڈیا مینیجر — Base64 سے WebP سمارٹ کمپریشن", mmNone: "✅ ڈیٹا بیس میں کوئی بھاری Base64 تصویر نہیں ملی!", mmFound: "ایمبیڈڈ تصاویر ملیں", mmCompAll: "⚡ تمام بھاری تصاویر (>60 KB) WebP بنائیں", mmCompOne: "🗜️ WebP", mmBusy: "⏳ کمپریس ہو رہا ہے...", mmSaved: "✅ بچت", mmColSrc: "مقام", mmColSz: "سائز" },
    fa: { selAll: "انتخاب همه", selected: "انتخاب‌شده", show: "👁️ نمایش انتخاب‌شده‌ها", hide: "🙈 مخفی‌کردن", del: "🗑️ حذف انتخاب‌شده‌ها", delConfirm: "موارد انتخاب‌شده حذف شوند؟ امکان بازگردانی فوری وجود دارد.", undone: "↩️ عملیات گروهی بازگردانی شد!", done: "✅ به‌روزرسانی شد", mmHead: "🗜️ مدیریت رسانه — فشرده‌سازی هوشمند Base64 به WebP", mmNone: "✅ هیچ تصویر Base64 سنگینی در پایگاه داده یافت نشد!", mmFound: "تصویر داخلی شناسایی شد", mmCompAll: "⚡ فشرده‌سازی همه تصاویر سنگین (>60 KB) به WebP", mmCompOne: "🗜️ WebP", mmBusy: "⏳ در حال فشرده‌سازی...", mmSaved: "✅ صرفه‌جویی", mmColSrc: "محل", mmColSz: "حجم" },
    ps: { selAll: "ټول ټاکل", selected: "ټاکل شوي", show: "👁️ ټاکلي ښودل", hide: "🙈 پټول", del: "🗑️ ړنګول", delConfirm: "ټاکل شوي توکي ړنګ کړئ؟ تاسو سملاسي بېرته راوستلی شئ.", undone: "↩️ ډله‌ییز عمل بېرته راوستل شو!", done: "✅ تازه شو", mmHead: "🗜️ د رسنیو مدیر — Base64 نه WebP ته کمول", mmNone: "✅ په ډیټابیس کې درانه Base64 انځورونه ونه موندل شول!", mmFound: "انځورونه وموندل شول", mmCompAll: "⚡ ټول درانه (>60 KB) WebP ته واړوئ", mmCompOne: "🗜️ WebP", mmBusy: "⏳ کمول روان دي...", mmSaved: "✅ سپما", mmColSrc: "ځای", mmColSz: "کچه" }
  };

  function collectEmbeddedBase64Media() {
    const list = [];
    const pushItem = (loc, title, getter, setter) => {
      const val = getter();
      if (typeof val === "string" && val.startsWith("data:image/")) {
        const kb = Math.round((val.length * 0.75) / 102.4) / 10;
        list.push({ id: "mm_" + list.length, loc, title: String(title || loc).slice(0, 44), kb, heavy: kb > 60, getter, setter });
      }
    };
    ((STORE.gallery && STORE.gallery.photos) || []).forEach((p, idx) => {
      if (p) pushItem("gallery", pickLang(p.caption, getLang()) || `Photo #${idx + 1}`, () => p.src, (v) => { p.src = v; });
    });
    (STORE.news || []).forEach((n) => {
      if (!n) return;
      const t = pickLang(n.title, getLang()) || n.id;
      pushItem("news", t, () => n.image, (v) => { n.image = v; if (n.coverImage && n.coverImage.startsWith("data:image/")) n.coverImage = v; });
      if (Array.isArray(n.inlineImages)) {
        n.inlineImages.forEach((_, j) => pushItem("news-inline", `${t} [${j + 1}]`, () => n.inlineImages[j], (v) => { n.inlineImages[j] = v; }));
      }
    });
    (STORE.greetings || []).forEach((g) => {
      if (g) pushItem("greetings", pickLang(g.title, getLang()) || g.id, () => g.image, (v) => { g.image = v; });
    });
    (STORE.board || []).forEach((b) => {
      if (b) pushItem("board", pickLang(b.name, getLang()) || b.id, () => b.photo, (v) => { b.photo = v; });
    });
    list.sort((a, b) => b.kb - a.kb);
    return list;
  }

  function compressDataUrlToWebp(dataUrl, maxDim, quality) {
    return new Promise((resolve) => {
      try {
        const im = new Image();
        im.onload = () => {
          try {
            let w = im.naturalWidth || im.width || 800;
            let h = im.naturalHeight || im.height || 600;
            const lim = maxDim || 1200;
            if (w > lim || h > lim) {
              const r = Math.min(lim / w, lim / h);
              w = Math.max(1, Math.round(w * r));
              h = Math.max(1, Math.round(h * r));
            }
            const cv = document.createElement("canvas");
            cv.width = w; cv.height = h;
            const ctx = cv.getContext("2d");
            ctx.drawImage(im, 0, 0, w, h);
            let out = cv.toDataURL("image/webp", quality || 0.80);
            if (!out || !out.startsWith("data:image/webp")) out = cv.toDataURL("image/jpeg", 0.82);
            resolve((out && out.length < dataUrl.length) ? out : dataUrl);
          } catch { resolve(dataUrl); }
        };
        im.onerror = () => resolve(dataUrl);
        im.src = dataUrl;
      } catch { resolve(dataUrl); }
    });
  }

  function buildMediaManagerHtml(lang) {
    const M = BULK_MEDIA_UI_9[lang] || BULK_MEDIA_UI_9.nb;
    const items = collectEmbeddedBase64Media();
    const totalKb = Math.round(items.reduce((acc, x) => acc + x.kb, 0) * 10) / 10;
    const heavyCnt = items.filter(x => x.heavy).length;
    return `
      <div class="adm-media-mgr" id="adm-media-webp-hub">
        <div class="adm-mm-head">
          <div>
            <strong>${escapeHtml(M.mmHead)}</strong>
            <span class="adm-mm-meta" dir="ltr">${items.length} ${escapeHtml(M.mmFound)} (${totalKb} KB)</span>
          </div>
          ${heavyCnt > 0 ? `<button type="button" class="btn btn-gold btn-sm" id="adm-mm-compress-all">${escapeHtml(M.mmCompAll)} (${heavyCnt})</button>` : ""}
        </div>
        ${items.length === 0
          ? `<div class="adm-mm-empty">${escapeHtml(M.mmNone)}</div>`
          : `<div class="adm-mm-list">
              ${items.slice(0, 12).map((it, idx) => `
                <div class="adm-mm-row ${it.heavy ? "is-heavy" : ""}">
                  <span class="adm-mm-loc">${escapeHtml(it.loc)}</span>
                  <span class="adm-mm-title">${escapeHtml(it.title)}</span>
                  <strong class="adm-mm-kb" dir="ltr">${it.kb} KB</strong>
                  <button type="button" class="btn btn-outline btn-sm adm-mm-comp-one" data-mm-idx="${idx}">${escapeHtml(M.mmCompOne)}</button>
                </div>`).join("")}
            </div>`}
      </div>`;
  }

  function bindMediaManagerEvents(lang, rerenderFn) {
    const M = BULK_MEDIA_UI_9[lang] || BULK_MEDIA_UI_9.nb;
    const items = collectEmbeddedBase64Media();
    const runCompress = async (targets, btnEl) => {
      if (!targets.length) return;
      if (btnEl) { btnEl.disabled = true; btnEl.textContent = M.mmBusy; }
      if (typeof captureAdminSnapshot === "function") captureAdminSnapshot("Before WebP Compress", true);
      let savedBytes = 0;
      for (const it of targets) {
        const before = it.getter();
        if (!before || !before.startsWith("data:image/")) continue;
        const after = await compressDataUrlToWebp(before, 1200, 0.80);
        if (after && after.length < before.length) {
          savedBytes += (before.length - after.length) * 0.75;
          it.setter(after);
        }
      }
      saveStore(false, "media");
      const savedKb = Math.round(savedBytes / 102.4) / 10;
      toast(`${M.mmSaved} ${savedKb} KB`, "success", 4200);
      if (typeof rerenderFn === "function") rerenderFn();
    };
    document.getElementById("adm-mm-compress-all")?.addEventListener("click", (e) => {
      runCompress(items.filter(x => x.heavy), e.currentTarget);
    });
    document.querySelectorAll(".adm-mm-comp-one").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-mm-idx"));
        if (Number.isFinite(idx) && items[idx]) runCompress([items[idx]], btn);
      });
    });
  }

  function bindBulkBar(box, scopeKey, itemSelClass, getList, setList, rerenderFn, lang) {
    const M = BULK_MEDIA_UI_9[lang] || BULK_MEDIA_UI_9.nb;
    const bar = box.querySelector(`[data-bulk-bar="${scopeKey}"]`);
    if (!bar) return;
    const allChk = bar.querySelector(".adm-bulk-all");
    const cntEl = bar.querySelector(".adm-bulk-cnt");
    const getChks = () => Array.from(box.querySelectorAll("." + itemSelClass));
    const getIds = () => getChks().filter(c => c.checked).map(c => c.dataset.bulkId).filter(Boolean);
    const syncBar = () => {
      const chks = getChks();
      const selIds = getIds();
      if (cntEl) cntEl.textContent = `${selIds.length} ${M.selected}`;
      bar.classList.toggle("has-selection", selIds.length > 0);
      bar.querySelectorAll(".adm-bulk-act").forEach(b => { b.disabled = selIds.length === 0; });
      if (allChk) allChk.checked = chks.length > 0 && selIds.length === chks.length;
    };
    if (allChk) {
      allChk.addEventListener("change", () => {
        getChks().forEach(c => { c.checked = allChk.checked; });
        syncBar();
      });
    }
    getChks().forEach(c => c.addEventListener("change", syncBar));
    const applyVis = (visVal) => {
      const ids = new Set(getIds());
      if (!ids.size) return;
      const prevSnap = JSON.parse(JSON.stringify(getList()));
      getList().forEach(it => { if (it && ids.has(it.id)) it.visible = visVal; });
      saveStore(false, [scopeKey]);
      if (typeof registerAdminUndo === "function") {
        registerAdminUndo(`${M.done} (${ids.size})`, () => { setList(prevSnap); saveStore(false, [scopeKey]); rerenderFn(); if (typeof window.NKS_REFRESH_ALL === "function") window.NKS_REFRESH_ALL(); toast(M.undone, "info"); });
      }
      rerenderFn();
      if (typeof window.NKS_REFRESH_ALL === "function") window.NKS_REFRESH_ALL();
    };
    bar.querySelector('[data-bulk-op="show"]')?.addEventListener("click", () => applyVis(true));
    bar.querySelector('[data-bulk-op="hide"]')?.addEventListener("click", () => applyVis(false));
    bar.querySelector('[data-bulk-op="del"]')?.addEventListener("click", () => {
      const ids = new Set(getIds());
      if (!ids.size || !window.confirm(M.delConfirm)) return;
      const prevSnap = JSON.parse(JSON.stringify(getList()));
      setList(getList().filter(it => !it || !ids.has(it.id)));
      saveStore(false, [scopeKey]);
      if (typeof registerAdminUndo === "function") {
        registerAdminUndo(`${M.del} (${ids.size})`, () => { setList(prevSnap); saveStore(false, [scopeKey]); rerenderFn(); if (typeof window.NKS_REFRESH_ALL === "function") window.NKS_REFRESH_ALL(); toast(M.undone, "info"); });
      }
      rerenderFn();
      if (typeof window.NKS_REFRESH_ALL === "function") window.NKS_REFRESH_ALL();
    });
    syncBar();
  }

  function buildBulkBarHtml(scopeKey, lang) {
    const M = BULK_MEDIA_UI_9[lang] || BULK_MEDIA_UI_9.nb;
    return `
      <div class="adm-bulk-bar" data-bulk-bar="${escapeHtml(scopeKey)}">
        <label class="adm-bulk-all-lbl"><input type="checkbox" class="adm-bulk-all adm-search-ignore" /> <span>${escapeHtml(M.selAll)}</span></label>
        <span class="adm-bulk-cnt" dir="ltr">0 ${escapeHtml(M.selected)}</span>
        <div class="adm-bulk-btns">
          ${hasPermission("adm-display") ? `<button type="button" class="btn btn-outline btn-sm adm-bulk-act" data-bulk-op="show" disabled>${escapeHtml(M.show)}</button>` : ""}
          ${hasPermission("adm-display") ? `<button type="button" class="btn btn-outline btn-sm adm-bulk-act" data-bulk-op="hide" disabled>${escapeHtml(M.hide)}</button>` : ""}
          <button type="button" class="btn btn-danger btn-sm adm-bulk-act" data-bulk-op="del" disabled>${escapeHtml(M.del)}</button>
        </div>
      </div>`;
  }

  function renderAdmDhikr() {
    if ((!Array.isArray(window.NKS_SEASONAL_REMINDERS) || !window.NKS_SEASONAL_REMINDERS.length) && typeof window.NKS_ENSURE_SEASONAL_REMINDERS === "function") {
      window.NKS_ENSURE_SEASONAL_REMINDERS().then((ok) => { if (ok) renderAdmDhikr(); });
    }
    const box = document.getElementById("adm-dhikr");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.customWisdom = STORE.customWisdom || [];
    const editItem = editingDhikrId ? STORE.customWisdom.find(d => d.id === editingDhikrId) : null;
    const builtinCount = (window.NKS_WISDOM_ITEMS || []).length;
    const curSec = (STORE.settings && Number(STORE.settings.wisdomIntervalSec)) || 30;



  const DH_I18N = {
      nb: {
        head: "Administrer egne & sesongbaserte dhikr/påminnelser (f.eks. Ramadan)",
        info: `Nettstedet har ${builtinCount} innebygde påminnelser som bytter rolig hvert ${curSec}. sekund. Legg til egne sesongpåminnelser (f.eks. Ramadan) med start- og sluttdato.`,
        secLbl: "Bytteintervall (sekunder – rolig overgang)",
        arLbl: "Arabisk vers / dhikr-tekst",
        seasonLbl: "Sesong / merkelapp (f.eks. Ramadan Mubarak)",
        refLbl: "Kilde / referanse",
        txtLbl: "Påminnelsestekst / forklaring",
        startLbl: "Vis fra dato (valgfritt)",
        endLbl: "Vis til dato (valgfritt)",
        prioLbl: "Vis kun sesongens påminnelser i denne perioden (f.eks. under Ramadan)",
        saveSpeed: "Lagre intervall",
        saveItem: "Lagre påminnelse",
        newItem: "+ Ny påminnelse",
        listHead: "Egne / planlagte påminnelser"
      },
      en: {
        head: "Manage Custom & Seasonal Dhikr / Reminders (e.g. Ramadan)",
        info: `The site includes ${builtinCount} built-in reminders rotating calmly every ${curSec} seconds. Add custom seasonal reminders with start/end dates.`,
        secLbl: "Rotation Interval (seconds – calm fade)",
        arLbl: "Arabic Ayah / Dhikr Text",
        seasonLbl: "Season / Tag (e.g. Ramadan Mubarak)",
        refLbl: "Source / Reference",
        txtLbl: "Reminder Text / Meaning",
        startLbl: "Display From Date (optional)",
        endLbl: "Display Until Date (optional)",
        prioLbl: "Show ONLY this season's reminders during its period (seasonal priority)",
        saveSpeed: "Save Interval",
        saveItem: "Save Dhikr / Reminder",
        newItem: "+ New Reminder",
        listHead: "Custom / Scheduled Reminders"
      },
      ar: {
        head: "إدارة الأذكار والتذكيرات الموسمية (مثلاً: رمضان، رجب، العشر الأواخر)",
        info: `يحتوي الموقع على ${builtinCount} تذكيراً جاهزاً تتبدل عشوائياً بهدوء كل ${curSec} ثانية. يمكنك إضافة أذكار مخصصة وتحديد تاريخ بداية ونهاية عرضها (مثل شهر رمضان المبارك).`,
        secLbl: "مدة التغيير العشوائي الهادئ (ثانية)",
        arLbl: "نص الآية أو الذكر بالعربية",
        seasonLbl: "عنوان الموسم / الوسم (مثلاً: رمضان المبارك)",
        refLbl: "المصدر / المرجع",
        txtLbl: "نص التذكير / الشرح",
        startLbl: "بداية العرض (اختياري)",
        endLbl: "نهاية العرض (اختياري)",
        prioLbl: "عرض أذكار هذا الموسم فقط خلال فترته (أولوية موسمية كرمضان)",
        saveSpeed: "حفظ المدة",
        saveItem: "حفظ الذكر / التذكير",
        newItem: "+ ذكر جديد",
        listHead: "الأذكار والتذكيرات المخصصة المضافة"
      },
      ur: {
        head: "موسمی اذکار اور یاددہانی کا انتظام (مثلاً رمضان)",
        info: `ویب سائٹ میں ${builtinCount} پہلے سے موجود اذکار ہیں جو ہر ${curSec} سیکنڈ بعد تبدیل ہوتے ہیں۔ آپ تاریخوں کے ساتھ نئے اذکار شامل کر سکتے ہیں۔`,
        secLbl: "تبدیلی کا وقفہ (سیکنڈ)",
        arLbl: "عربی آیت / ذکر",
        seasonLbl: "موسم / عنوان (مثلاً رمضان مبارک)",
        refLbl: "حوالہ / ماخذ",
        txtLbl: "یاددہانی کا متن / مفہوم",
        startLbl: "شروع کی تاریخ (اختیاری)",
        endLbl: "اختتام کی تاریخ (اختیاری)",
        prioLbl: "اس مدت کے دوران صرف اس موسم کے اذکار دکھائیں",
        saveSpeed: "وقفہ محفوظ کریں",
        saveItem: "ذکر محفوظ کریں",
        newItem: "+ نیا ذکر",
        listHead: "شامل کردہ خصوصی اذکار"
      },
      fa: {
        head: "مدیریت اذکار و یادآوری‌های فصلی (مثلاً رمضان)",
        info: `وب‌سایت دارای ${builtinCount} ذکر آماده است که هر ${curSec} ثانیه تغییر می‌کنند. می‌توانید اذکار ویژه با تاریخ شروع و پایان اضافه کنید.`,
        secLbl: "فاصله تغییر (ثانیه)",
        arLbl: "آیه یا ذکر عربی",
        seasonLbl: "موسم / عنوان (مثلاً رمضان مبارک)",
        refLbl: "مرجع / منبع",
        txtLbl: "متن یادآوری / ترجمه",
        startLbl: "تاریخ شروع (اختیاری)",
        endLbl: "تاریخ پایان (اختیاری)",
        prioLbl: "در این بازه فقط اذکار این موسم نمایش داده شود",
        saveSpeed: "ذخیره فاصله زمانی",
        saveItem: "ذخیره ذکر",
        newItem: "+ ذکر جدید",
        listHead: "اذکار ویژه ثبت‌شده"
      },
      ps: {
        head: "د موسمي اذکارو او یادونو مدیریت (لکه رمضان)",
        info: `په ویب‌سایټ کې ${builtinCount} چمتو اذکار شته چې هر ${curSec} ثانیې وروسته بدلېږي. تاسو کولی شئ د نېټې سره نوي اذکار زیات کړئ.`,
        secLbl: "د بدلون وخت (ثانیې)",
        arLbl: "عربي آیت / ذکر",
        seasonLbl: "موسم / سرلیک (لکه رمضان مبارک)",
        refLbl: "سرچینه / مرجع",
        txtLbl: "د یادونې متن / ژباړه",
        startLbl: "د پیل نېټه (اختیاري)",
        endLbl: "د پای نېټه (اختیاري)",
        prioLbl: "په دې موده کې یوازې د دې موسم اذکار وښایاست",
        saveSpeed: "وخت ثبت کړئ",
        saveItem: "ذکر ثبت کړئ",
        newItem: "+ نوی ذکر",
        listHead: "اضافه شوي ځانګړي اذکار"
      },
      so: {
        head: "Maamul Dikriga & Xusuusinta Xilliyada (tusaale Ramadaan)",
        info: `Boggu wuxuu leeyahay ${builtinCount} xusuusin oo isbeddelaya ${curSec} ilbiriqsi kasta. Ku dar xusuusin gaar ah oo leh taariikh bilow iyo dhammaad.`,
        secLbl: "Waqtiga isbeddelka (ilbiriqsi)",
        arLbl: "Aayadda / Dikriga Carabiga",
        seasonLbl: "Xilliga / Calaamadda (tusaale Ramadaan)",
        refLbl: "Isha / Tixraaca",
        txtLbl: "Qoraalka xusuusinta",
        startLbl: "Laga bilaabo (ikhtiyaari)",
        endLbl: "Ilaa taariikhda (ikhtiyaari)",
        prioLbl: "Muuji oo keliya xusuusinta xilligan inta uu socdo",
        saveSpeed: "Kaydi waqtiga",
        saveItem: "Kaydi xusuusinta",
        newItem: "+ Xusuusin cusub",
        listHead: "Xusuusinta gaarka ah ee lagu daray"
      },
      tr: {
        head: "Özel & Mevsimlik Zikir / Hatırlatmaları Yönet (ör. Ramazan)",
        info: `Sitede her ${curSec} saniyede bir sakinçe değişen ${builtinCount} hazır hatırlatma bulunur. Başlangıç/bitiş tarihli özel hatırlatmalar ekleyebilirsiniz.`,
        secLbl: "Değişim Aralığı (saniye)",
        arLbl: "Arapça Ayet / Zikir Metni",
        seasonLbl: "Dönem / Etiket (ör. Ramazan Mübarek)",
        refLbl: "Kaynak / Referans",
        txtLbl: "Hatırlatma Metni / Anlamı",
        startLbl: "Başlangıç Tarihi (isteğe bağlı)",
        endLbl: "Bitiş Tarihi (isteğe bağlı)",
        prioLbl: "Bu dönemde yalnızca döneme özel hatırlatmaları göster",
        saveSpeed: "Aralığı Kaydet",
        saveItem: "Zikri Kaydet",
        newItem: "+ Yeni Hatırlatma",
        listHead: "Eklenen Özel Hatırlatmalar"
      },
      ku: {
        head: "Birêvebirina Zikir û Bîranînên Demsalî (mînak Remezan)",
        info: `Malper ${builtinCount} bîranînên amade hene ku her ${curSec} çirkeyan diguherin. Hûn dikarin zikirên taybet bi dîroka destpêk û dawiyê zêde bikin.`,
        secLbl: "Navbera guherînê (çirke)",
        arLbl: "Nivîsa Erebî ya Ayet / Zikirê",
        seasonLbl: "Demsal / Nîşan (mînak Remezan Pîroz)",
        refLbl: "Çavkanî / Referans",
        txtLbl: "Nivîsa bîranînê / wate",
        startLbl: "Ji dîroka (bijarte)",
        endLbl: "Heta dîroka (bijarte)",
        prioLbl: "Di vê demê de tenê bîranînên vê demsalê nîşan bide",
        saveSpeed: "Navberê tomar bike",
        saveItem: "Bîranînê tomar bike",
        newItem: "+ Bîranîna nû",
        listHead: "Bîranînên taybet ên zêdekirî"
      }
    };
    const L = DH_I18N[lang] || DH_I18N.nb;

    const langFields = LANGS.map(l => {
      const ln = (window.NKS_I18N && window.NKS_I18N[l] && window.NKS_I18N[l].langName) || l;
      const isCur = l === lang;
      return `
        <details ${isCur ? "open" : ""} class="adm-det-sm ${isCur ? "is-cur" : ""}">
          <summary class="adm-u-358">${escapeHtml(ln)} (${l.toUpperCase()}) ${isCur ? "★" : ""}</summary>
          <div class="form-grid-2 adm-u-227">
            <div class="form-group"><label>${escapeHtml(L.seasonLbl)} (${l.toUpperCase()})</label><input type="text" class="form-control adm-dh-sea" data-lang="${l}" value="${editItem ? escapeHtml((editItem.season && editItem.season[l]) || "") : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(L.refLbl)} (${l.toUpperCase()})</label><input type="text" class="form-control adm-dh-ref" data-lang="${l}" value="${editItem ? escapeHtml((editItem.ref && editItem.ref[l]) || "") : ""}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(L.txtLbl)} (${l.toUpperCase()})</label><textarea rows="2" class="form-control adm-dh-txt" data-lang="${l}">${editItem ? escapeHtml((editItem.text && editItem.text[l]) || "") : ""}</textarea></div>
        </details>`;
    }).join("");

    const rows = STORE.customWisdom.map(d => `
      <tr>
        <td class="adm-u-254"><strong>${escapeHtml(d.arabic || "")}</strong><br/><small class="adm-u-016">${escapeHtml(pickLang(d.text, lang))}</small></td>
        <td>${escapeHtml(pickLang(d.season, lang))}${d.priorityOnly ? " ⭐" : ""}</td>
        <td>${escapeHtml(d.startDate || "∞")} → ${escapeHtml(d.endDate || "∞")}</td>
        <td class="adm-u-020">${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-dh-chk" data-id="${d.id}" ${d.active ? "checked" : ""} title="👁️" />` : (d.active ? "✅" : "⏸️")}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm adm-edit-dh" data-id="${d.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-outline btn-sm adm-tog-dh" data-id="${d.id}">${d.active ? "⏸️" : "▶️"}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-dh" data-id="${d.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div class="adm-u-033">
        <h4 class="adm-u-166">${escapeHtml(L.head)}</h4>
        <div class="adm-u-196">
          <label class="adm-empty-only-lbl"><input type="checkbox" id="adm-dh-empty-only" checked /> <span>${escapeHtml(TRANS_EMPTY_ONLY_9[lang] || TRANS_EMPTY_ONLY_9.nb)}</span></label><button type="button" class="btn btn-gold btn-sm" id="adm-dh-autotrans">${escapeHtml(tAdm("autoTransBtn"))}</button>
          ${editItem ? `<button type="button" class="btn btn-outline btn-sm" id="adm-dh-reset">${escapeHtml(L.newItem)}</button>` : ""}
        </div>
      </div>

      <div class="alert-box alert-info adm-u-224">✨ ${escapeHtml(L.info)}</div>

      <div class="adm-u-359">
        <div class="form-group adm-u-360">
          <label>${escapeHtml(L.secLbl)}</label>
          <input type="number" id="adm-dh-speed" class="form-control" min="8" max="300" value="${curSec}" />
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="adm-dh-save-speed">${escapeHtml(L.saveSpeed)}</button>
      </div>

      <div class="form-group">
        <label>${escapeHtml(L.arLbl)}</label>
        <input type="text" id="adm-dh-arabic" class="form-control" dir="rtl" value="${editItem ? escapeHtml(editItem.arabic || "") : ""}" placeholder="﴿ ... ﴾ / اللهم ..." />
      </div>

      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(L.startLbl)}</label><input type="date" id="adm-dh-start" class="form-control" value="${editItem ? escapeHtml(editItem.startDate || "") : ""}" /></div>
        <div class="form-group"><label>${escapeHtml(L.endLbl)}</label><input type="date" id="adm-dh-end" class="form-control" value="${editItem ? escapeHtml(editItem.endDate || "") : ""}" /></div>
      </div>

      <label class="adm-u-361">
        <input type="checkbox" id="adm-dh-prio" ${editItem && editItem.priorityOnly ? "checked" : ""} />
        <span>${escapeHtml(L.prioLbl)}</span>
      </label>

      <div class="lang-readiness-bar" id="adm-dh-lang-bar"></div>
      ${langFields}

      <div id="adm-dh-status" class="alert-box alert-success adm-u-008"></div>
      <button type="button" class="btn btn-primary" id="adm-dh-save">${escapeHtml(L.saveItem)}</button>

      <h4 class="adm-u-362">${escapeHtml(L.listHead)} (${STORE.customWisdom.length})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(L.arLbl)}</th><th>${escapeHtml(L.seasonLbl)}</th><th>${escapeHtml(L.startLbl)} / ${escapeHtml(L.endLbl)}</th><th>${escapeHtml(tAdm("lblActive"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>

      ${(() => {
        const SR_UI_9 = {
          nb: { head: "🌙 Sesong- & hijri-påminnelser (59 innebygde)", sub: "Godkjenn automatisk publisering etter hijri-dato, eller aktiver/pause en hvilken som helst pakke manuelt når som helst.", hijriNow: "Hijri-dato i dag", modeAuto: "✅ Automatisk (hijri-dato godkjent)", modeForce: "⚡ Publiser manuelt nå (alltid)", modeOff: "⏸️ Deaktivert / pause", prioLbl: "⭐ Eksklusiv sesongprioritet", viewItems: "Vis / velg enkeltpåminnelser", saveBtn: "💾 Lagre sesongpåminnelser", savedOk: "✅ Innstillinger for sesongpåminnelser lagret og aktivert!", stLive: "Aktiv nå", stAutoWait: "Venter på hijri-dato", stOff: "Pauset", searchPh: "🔍 Søk i de 59 påminnelsene...", selAll: "✅ Velg alle", deselAll: "☐ Fjern alle" },
          en: { head: "🌙 Seasonal & Hijri Reminders Library (59 Built-in)", sub: "Approve automatic publishing by Hijri date, or manually force-publish / pause any occasion pack at any time.", hijriNow: "Today's Hijri Date", modeAuto: "✅ Auto by Hijri Date (Approved)", modeForce: "⚡ Force-Publish Now (Anytime)", modeOff: "⏸️ Paused / Disabled", prioLbl: "⭐ Exclusive seasonal priority", viewItems: "Inspect / toggle individual reminders", saveBtn: "💾 Save Seasonal Reminders Settings", savedOk: "✅ Seasonal reminders settings saved & applied!", stLive: "Live Now", stAutoWait: "Scheduled (Hijri)", stOff: "Paused", searchPh: "🔍 Search all 59 reminders...", selAll: "✅ Select All", deselAll: "☐ Deselect All" },
          ar: { head: "🌙 مكتبة التذكيرات الموسمية المرتبطة بالتاريخ الهجري (59 تذكيراً جاهزاً)", sub: "اعتمد النشر التلقائي حسب التاريخ الهجري لكل مناسبة، أو فعّل/أوقف أي حزمة يدوياً في أي وقت (30 رمضان + 6 عيد الفطر + 6 عيد الأضحى + 17 مناسبة خاصة).", hijriNow: "التاريخ الهجري اليوم", modeAuto: "✅ نشر تلقائي بالتاريخ الهجري (معتمد)", modeForce: "⚡ نشر يدوي الآن (في أي وقت)", modeOff: "⏸️ إيقاف / غير معتمد", prioLbl: "⭐ أولوية موسمية حصرية", viewItems: "عرض وتحديد التذكيرات الفردية", saveBtn: "💾 حفظ إعدادات التذكيرات الموسمية", savedOk: "✅ تم حفظ وتطبيق إعدادات التذكيرات الموسمية بنجاح!", stLive: "منشور الآن", stAutoWait: "بانتظار التاريخ الهجري", stOff: "متوقف", searchPh: "🔍 ابحث في التذكيرات الـ 59 (آية، حديث، مناسبة)...", selAll: "✅ تحديد الكل", deselAll: "☐ إلغاء الكل" },
          so: { head: "🌙 Xusuusinta Xilliyada & Hijriga (59 diyaar ah)", sub: "Oggolow daabacaadda tooska ah ee taariikhda Hijriga, ama gacanta ku daabac waqti kasta.", hijriNow: "Taariikhda Hijriga maanta", modeAuto: "✅ Toos ah (Hijri la oggolaaday)", modeForce: "⚡ Daabac hadda (waqti kasta)", modeOff: "⏸️ La joojiyay", prioLbl: "⭐ Mudnaan xilliyeed", viewItems: "Eeg / dooro xusuusin gaar ah", saveBtn: "💾 Kaydi xusuusinta xilliyada", savedOk: "✅ Xusuusinta xilliyada waa la kaydiyay!", stLive: "Toos u shaqeynaya", stAutoWait: "Sugaya Hijri", stOff: "Joojisay", searchPh: "🔍 Ka raadi 59-ka xusuusin...", selAll: "✅ Dooro dhammaan", deselAll: "☐ Ka saar dhammaan" },
          tr: { head: "🌙 Mevsimlik & Hicri Hatırlatmalar Kütüphanesi (59 Hazır)", sub: "Hicri tarihe göre otomatik yayını onaylayın veya herhangi bir paketi istediğiniz zaman manuel yayınlayın.", hijriNow: "Bugünkü Hicri Tarih", modeAuto: "✅ Hicri Tarihe Göre Otomatik (Onaylı)", modeForce: "⚡ Şimdi Manuel Yayınla", modeOff: "⏸️ Duraklatıldı", prioLbl: "⭐ Dönem önceliği", viewItems: "Tek tek hatırlatmaları gör / seç", saveBtn: "💾 Mevsimlik Hatırlatmaları Kaydet", savedOk: "✅ Mevsimlik hatırlatma ayarları kaydedildi!", stLive: "Yayında", stAutoWait: "Hicri tarih bekleniyor", stOff: "Duraklatıldı", searchPh: "🔍 59 hatırlatma içinde ara...", selAll: "✅ Tümünü Seç", deselAll: "☐ Tümünü Kaldır" },
          ku: { head: "🌙 Pirtûkxaneya Bîranînên Demsalî û Hicrî (59 Amade)", sub: "Weşana bixweber li gorî dîroka Hicrî pesend bike an her pakêtê di her demê de bi destan çalak bike.", hijriNow: "Dîroka Hicrî ya îro", modeAuto: "✅ Bixweber bi Dîroka Hicrî (Pesendkirî)", modeForce: "⚡ Niha Bi Destan Biweşîne", modeOff: "⏸️ Rawestandî", prioLbl: "⭐ Pêşengiya demsalî", viewItems: "Bîranînên yekane bibîne / hilbijêre", saveBtn: "💾 Mîhengên Demsalî Tomar bike", savedOk: "✅ Mîhengên bîranînên demsalî hatin tomarkirin!", stLive: "Çalak e", stAutoWait: "Li benda Hicrî", stOff: "Rawestandî", searchPh: "🔍 Di 59 bîranînan de bigere...", selAll: "✅ Hemûyan Hilbijêre", deselAll: "☐ Hemûyan Rake" },
          ur: { head: "🌙 موسمی اور ہجری یاددہانی لائبریری (59 تیار اذکار)", sub: "ہجری تاریخ کے مطابق خودکار اشاعت کی منظوری دیں یا کسی بھی وقت دستی طور پر فعال/بند کریں۔", hijriNow: "آج کی ہجری تاریخ", modeAuto: "✅ ہجری تاریخ پر خودکار (منظور شدہ)", modeForce: "⚡ ابھی دستی شائع کریں", modeOff: "⏸️ موقوف / بند", prioLbl: "⭐ خصوصی موسمی ترجیح", viewItems: "انفرادی یاددہانیاں دیکھیں / منتخب کریں", saveBtn: "💾 موسمی یاددہانیاں محفوظ کریں", savedOk: "✅ موسمی یاددہانی کی ترتیبات محفوظ ہو گئیں!", stLive: "فعال", stAutoWait: "ہجری تاریخ کا انتظار", stOff: "بند", searchPh: "🔍 تمام 59 یاددہانیوں میں تلاش کریں...", selAll: "✅ سب منتخب کریں", deselAll: "☐ سب ہٹائیں" },
          fa: { head: "🌙 کتابخانه یادآوری‌های فصلی و هجری (۵۹ یادآوری آماده)", sub: "انتشار خودکار بر اساس تاریخ هجری را تأیید کنید یا هر بسته را هر زمان به‌صورت دستی منتشر یا متوقف نمایید.", hijriNow: "تاریخ هجری امروز", modeAuto: "✅ انتشار خودکار با تاریخ هجری (تأییدشده)", modeForce: "⚡ انتشار دستی همین الان", modeOff: "⏸️ متوقف / غیرفعال", prioLbl: "⭐ اولویت انحصاری فصلی", viewItems: "مشاهده و انتخاب یادآوری‌های تکی", saveBtn: "💾 ذخیره تنظیمات یادآوری‌های فصلی", savedOk: "✅ تنظیمات یادآوری‌های فصلی ذخیره و اعمال شد!", stLive: "فعال", stAutoWait: "در انتظار تاریخ هجری", stOff: "متوقف", searchPh: "🔍 جستجو در ۵۹ یادآوری...", selAll: "✅ انتخاب همه", deselAll: "☐ لغو انتخاب همه" },
          ps: { head: "🌙 د موسمي او هجري یادونو کتابتون (۵۹ چمتو یادونې)", sub: "د هجري نېټې له مخې اتومات خپرونه تایید کړئ یا هره کڅوړه هر وخت په لاسي ډول فعاله/بنده کړئ.", hijriNow: "د نن هجري نېټه", modeAuto: "✅ په هجري نېټه اتومات (تایید شوی)", modeForce: "⚡ همدا اوس په لاسي خپره کړئ", modeOff: "⏸️ درول شوې", prioLbl: "⭐ ځانګړی موسمي لومړیتوب", viewItems: "جلا یادونې وګورئ / وټاکئ", saveBtn: "💾 موسمي یادونې خوندي کړئ", savedOk: "✅ د موسمي یادونو تنظیمات خوندي شول!", stLive: "فعاله ده", stAutoWait: "د هجري نېټې په تمه", stOff: "بنده", searchPh: "🔍 په ۵۹ یادونو کې ولټوئ...", selAll: "✅ ټول وټاکئ", deselAll: "☐ ټول لرې کړئ" }
        };
        const SU = SR_UI_9[lang] || SR_UI_9.nb;
        const packs = Array.isArray(window.NKS_SEASONAL_PACKS) ? window.NKS_SEASONAL_PACKS : [];
        const allSr = Array.isArray(window.NKS_SEASONAL_REMINDERS) ? window.NKS_SEASONAL_REMINDERS : [];
        const srCfg = (STORE.settings && STORE.settings.seasonalReminders) || { modes: {}, priorities: {}, disabledIds: [] };
        const srModes = srCfg.modes || {};
        const srPrios = srCfg.priorities || {};
        const disSet = new Set(Array.isArray(srCfg.disabledIds) ? srCfg.disabledIds : []);
        const hParts = (typeof window.NKS_GET_HARSTAD_HIJRI_PARTS === "function") ? window.NKS_GET_HARSTAD_HIJRI_PARTS() : { day: 1, month: 1, year: 1448, weekday: 0, isoDate: "" };
        const rtCfg = (STORE.settings && STORE.settings.ramadanTimetable) || {};

        const packCards = packs.map((pk) => {
          const mode = srModes[pk.key] || (pk.defaultAuto ? "auto" : "disabled");
          const prio = typeof srPrios[pk.key] === "boolean" ? srPrios[pk.key] : !!pk.defaultPriority;
          const autoHit = (typeof window.NKS_IS_SEASONAL_PACK_AUTO_MATCHED === "function") && window.NKS_IS_SEASONAL_PACK_AUTO_MATCHED(pk, hParts, rtCfg);
          const isLive = (mode === "force_on") || (mode === "auto" && autoHit);
          const stCls = isLive ? "is-live" : (mode === "disabled" ? "is-off" : "is-wait");
          const stTxt = isLive ? SU.stLive : (mode === "disabled" ? SU.stOff : SU.stAutoWait);
          const pkItems = allSr.filter((x) => x.pack === pk.key);
          const enCnt = pkItems.filter((x) => !disSet.has(x.id)).length;
          const itemsHtml = pkItems.map((it, idx) => `
            <label class="adm-sr-item-row">
              <input type="checkbox" class="adm-sr-item-chk" data-sr-id="${escapeHtml(it.id)}" ${!disSet.has(it.id) ? "checked" : ""} />
              <span class="adm-sr-item-body">
                <strong>${idx + 1}. ${escapeHtml(it.arabic)}</strong>
                <small>${escapeHtml(pickLang(it.text, lang))} — <em>${escapeHtml(pickLang(it.ref, lang))}</em></small>
              </span>
            </label>`).join("");
          return `
            <div class="adm-sr-pack-card" data-sr-pack="${escapeHtml(pk.key)}">
              <div class="adm-sr-pack-head">
                <div>
                  <strong class="adm-sr-pack-title">${pk.icon} ${escapeHtml(pickLang(pk.title, lang))}</strong>
                  <div class="adm-sr-pack-win">📅 ${escapeHtml(pickLang(pk.window, lang))} • (${enCnt}/${pkItems.length})</div>
                </div>
                <span class="adm-sr-status-pill ${stCls}">${escapeHtml(stTxt)}</span>
              </div>
              <div class="adm-sr-pack-controls">
                <select class="form-control adm-sr-mode-sel" data-sr-pack="${escapeHtml(pk.key)}">
                  <option value="auto" ${mode === "auto" ? "selected" : ""}>${escapeHtml(SU.modeAuto)}</option>
                  <option value="force_on" ${mode === "force_on" ? "selected" : ""}>${escapeHtml(SU.modeForce)}</option>
                  <option value="disabled" ${mode === "disabled" ? "selected" : ""}>${escapeHtml(SU.modeOff)}</option>
                </select>
                <label class="adm-sr-prio-lbl">
                  <input type="checkbox" class="adm-sr-prio-chk" data-sr-pack="${escapeHtml(pk.key)}" ${prio ? "checked" : ""} />
                  <span>${escapeHtml(SU.prioLbl)}</span>
                </label>
              </div>
              <details class="adm-sr-details">
                <summary>${escapeHtml(SU.viewItems)} (${enCnt}/${pkItems.length})</summary>
                <div class="adm-sr-bulk-row">
                  <button type="button" class="btn btn-outline btn-sm adm-sr-sel-all" data-sr-pack="${escapeHtml(pk.key)}">${escapeHtml(SU.selAll)}</button>
                  <button type="button" class="btn btn-outline btn-sm adm-sr-desel-all" data-sr-pack="${escapeHtml(pk.key)}">${escapeHtml(SU.deselAll)}</button>
                </div>
                <div class="adm-sr-items-list">${itemsHtml}</div>
              </details>
            </div>`;
        }).join("");

        return `
          <hr class="adm-u-363" />
          <div class="adm-sr-section" id="adm-sr-section">
            <div class="adm-u-203">
              <h4 class="adm-u-166">${escapeHtml(SU.head)}</h4>
              <span class="adm-sr-hijri-badge">🌙 ${escapeHtml(SU.hijriNow)}: <bdi dir="ltr">${hParts.day}/${hParts.month}/${hParts.year}</bdi> ${escapeHtml(["ar","ur","fa","ps"].includes(lang) ? "هـ" : (lang === "tr" ? "H" : "AH"))}</span>
            </div>
            <p class="adm-u-364">${escapeHtml(SU.sub)}</p>
            <div class="adm-u-239">
              <input type="search" id="adm-sr-search-inp" class="form-control" placeholder="${escapeHtml(SU.searchPh)}" dir="auto" />
            </div>
            <div class="adm-sr-packs-grid">${packCards}</div>
            <div class="adm-u-365">
              <button type="button" class="btn btn-gold" id="adm-sr-save-btn" data-ok="${escapeHtml(SU.savedOk)}">${escapeHtml(SU.saveBtn)}</button>
              <span id="adm-sr-save-status" class="adm-u-366"></span>
            </div>
          </div>`;
      })()}
    `;

    function updateDhLangReadiness() {
      const bar = document.getElementById("adm-dh-lang-bar");
      if (!bar) return;
      const doneCnt = LANGS.filter(l => {
        const el = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`);
        return el && el.value.trim().length > 0;
      }).length;
      const _lrFn = ext9("langReady", lang); const lbl = typeof _lrFn === "function" ? _lrFn(doneCnt) : `(${doneCnt}/9)`;
      bar.innerHTML = `<span>🌐 ${escapeHtml(lbl)}</span>` + LANGS.map(l => {
        const el = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`);
        const ok = el && el.value.trim().length > 0;
        return `<button type="button" class="lang-ready-pill ${ok ? "is-done" : ""}" data-dh-focus="${l}">${ok ? "✓" : "•"} ${l.toUpperCase()}</button>`;
      }).join("");
      bar.querySelectorAll("[data-dh-focus]").forEach(btn => btn.addEventListener("click", () => {
        const inp = box.querySelector(`.adm-dh-txt[data-lang="${btn.dataset.dhFocus}"]`);
        if (inp) { const det = inp.closest("details"); if (det) det.open = true; inp.focus(); }
      }));
    }
    updateDhLangReadiness();
    box.querySelectorAll(".adm-dh-txt").forEach(el => el.addEventListener("input", updateDhLangReadiness));

    document.getElementById("adm-dh-save-speed").addEventListener("click", () => {
      STORE.settings.wisdomIntervalSec = Math.max(8, Number(document.getElementById("adm-dh-speed").value) || 30);
      saveStore(false, ["settings"]);
      const st = document.getElementById("adm-dh-status");
      if (st) { st.style.display = "block"; st.textContent = tAdm("savedOk"); }
    });

    box.querySelectorAll(".adm-sr-sel-all, .adm-sr-desel-all").forEach((b) => {
      b.addEventListener("click", () => {
        const card = b.closest(".adm-sr-pack-card");
        if (!card) return;
        const val = b.classList.contains("adm-sr-sel-all");
        card.querySelectorAll(".adm-sr-item-chk").forEach((chk) => { chk.checked = val; });
      });
    });
    document.getElementById("adm-sr-search-inp")?.addEventListener("input", (ev) => {
      const q = String(ev.target.value || "").trim().toLowerCase();
      box.querySelectorAll(".adm-sr-pack-card").forEach((card) => {
        const rows = card.querySelectorAll(".adm-sr-item-row");
        let matched = 0;
        rows.forEach((row) => {
          const hit = !q || row.textContent.toLowerCase().includes(q);
          row.style.display = hit ? "" : "none";
          if (hit) matched++;
        });
        const det = card.querySelector(".adm-sr-details");
        if (q) {
          card.style.display = matched > 0 ? "" : "none";
          if (det && matched > 0) det.open = true;
        } else {
          card.style.display = "";
          if (det) det.open = false;
        }
      });
    });
    document.getElementById("adm-sr-save-btn")?.addEventListener("click", () => {
      const modes = {};
      const priorities = {};
      const disabledIds = [];
      box.querySelectorAll(".adm-sr-mode-sel").forEach((sel) => {
        const pk = sel.getAttribute("data-sr-pack");
        if (pk) modes[pk] = ["auto", "force_on", "disabled"].includes(sel.value) ? sel.value : "auto";
      });
      box.querySelectorAll(".adm-sr-prio-chk").forEach((chk) => {
        const pk = chk.getAttribute("data-sr-pack");
        if (pk) priorities[pk] = !!chk.checked;
      });
      box.querySelectorAll(".adm-sr-item-chk").forEach((chk) => {
        const sid = chk.getAttribute("data-sr-id");
        if (sid && !chk.checked) disabledIds.push(sid);
      });
      STORE.settings.seasonalReminders = { modes, priorities, disabledIds };
      saveStore(false, ["settings"]);
      if (typeof window.NKS_REFRESH_UI === "function") { try { window.NKS_REFRESH_UI(); } catch {} }
      logAdminAction("seasonal_reminders", `updated (${Object.keys(modes).length} packs, ${disabledIds.length} excluded)`);
      const btn = document.getElementById("adm-sr-save-btn");
      const okMsg = (btn && btn.dataset.ok) || tAdm("savedOk");
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(okMsg, "success", 3200);
      renderAdmDhikr();
      const st2 = document.getElementById("adm-sr-save-status");
      if (st2) { st2.textContent = okMsg; st2.style.display = "inline"; }
    });

    const resetBtn = document.getElementById("adm-dh-reset");
    if (resetBtn) resetBtn.addEventListener("click", () => { editingDhikrId = null; renderAdmDhikr(); });

    const origDhSea = {}, origDhRef = {}, origDhTxt = {};
    LANGS.forEach(l => {
      origDhSea[l] = editItem ? String((editItem.season && editItem.season[l]) || "").trim() : "";
      origDhRef[l] = editItem ? String((editItem.ref && editItem.ref[l]) || "").trim() : "";
      origDhTxt[l] = editItem ? String((editItem.text && editItem.text[l]) || "").trim() : "";
    });

    const dhAutoBtn = document.getElementById("adm-dh-autotrans");
    if (dhAutoBtn) dhAutoBtn.addEventListener("click", async () => {
      if (dhAutoBtn.dataset.busy === "1") return;
      const srcSea = box.querySelector(`.adm-dh-sea[data-lang="${lang}"]`).value.trim();
      const srcRef = box.querySelector(`.adm-dh-ref[data-lang="${lang}"]`).value.trim();
      const srcTxt = box.querySelector(`.adm-dh-txt[data-lang="${lang}"]`).value.trim();
      const st = document.getElementById("adm-dh-status");
      if (!srcTxt && !srcSea) return;
      dhAutoBtn.dataset.busy = "1";
      dhAutoBtn.disabled = true;
      try {
        resetTranslateReport();
        const trMap = await runResilientTranslateBatch([
          { key: "s", text: srcSea, needed: !!srcSea },
          { key: "r", text: srcRef, needed: !!srcRef },
          { key: "t", text: srcTxt, needed: !!srcTxt }
        ], lang, st, lang, { allowSkip: false, maxTotalMs: 13000 });
        const onlyEmptyDh = !!(document.getElementById("adm-dh-empty-only") && document.getElementById("adm-dh-empty-only").checked);
        LANGS.forEach(l => {
          if (l === lang) return;
          const si = box.querySelector(`.adm-dh-sea[data-lang="${l}"]`);
          const ri = box.querySelector(`.adm-dh-ref[data-lang="${l}"]`);
          const ti = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`);
          if (si && trMap.s && (!onlyEmptyDh || !si.value.trim())) si.value = trMap.s[l];
          if (ri && trMap.r && (!onlyEmptyDh || !ri.value.trim())) ri.value = trMap.r[l];
          if (ti && trMap.t && (!onlyEmptyDh || !ti.value.trim())) ti.value = trMap.t[l];
        });
        const warn = formatTranslateWarning(lang);
        if (st) {
          st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
          st.style.display = "block";
          st.textContent = warn || tAdm("transDone");
        }
      } catch (err) {
        if (st) {
          st.className = "alert-box alert-warn";
          st.style.display = "block";
          st.textContent = formatTranslateWarning(lang) || ("⚠️ " + String((err && err.message) || "Translation error"));
        }
      } finally {
        dhAutoBtn.disabled = false;
        delete dhAutoBtn.dataset.busy;
      }
    });

    const dhSaveBtn = document.getElementById("adm-dh-save");
    if (dhSaveBtn) dhSaveBtn.addEventListener("click", async () => {
      if (dhSaveBtn.dataset.saving === "1") return;
      const arabic = document.getElementById("adm-dh-arabic").value.trim();
      const srcSea = box.querySelector(`.adm-dh-sea[data-lang="${lang}"]`).value.trim();
      const srcRef = box.querySelector(`.adm-dh-ref[data-lang="${lang}"]`).value.trim();
      const srcTxt = box.querySelector(`.adm-dh-txt[data-lang="${lang}"]`).value.trim();
      if (!arabic && !srcTxt) return;

      const origLbl = dhSaveBtn.textContent;
      dhSaveBtn.dataset.saving = "1";
      dhSaveBtn.disabled = true;
      try {
        const stPre = document.getElementById("adm-dh-status");
        resetTranslateReport();

        const seaChanged = !!editItem && srcSea !== origDhSea[lang];
        const refChanged = !!editItem && srcRef !== origDhRef[lang];
        const txtChanged = !!editItem && srcTxt !== origDhTxt[lang];
        const anySeaEmpty = LANGS.some(l => l !== lang && !box.querySelector(`.adm-dh-sea[data-lang="${l}"]`).value.trim());
        const anyRefEmpty = LANGS.some(l => l !== lang && !box.querySelector(`.adm-dh-ref[data-lang="${l}"]`).value.trim());
        const anyTxtEmpty = LANGS.some(l => l !== lang && !box.querySelector(`.adm-dh-txt[data-lang="${l}"]`).value.trim());

        const needS = (seaChanged || anySeaEmpty) && !!(srcSea || "Dhikr");
        const needR = (refChanged || anyRefEmpty) && !!(srcRef || "Nor Kultursenter");
        const needT = (txtChanged || anyTxtEmpty) && !!(srcTxt || arabic);

        if (needS || needR || needT) dhSaveBtn.textContent = "⏳ " + tAdm("translating");
        const trMap = await runResilientTranslateBatch([
          { key: "s", text: srcSea || "Dhikr", needed: needS },
          { key: "r", text: srcRef || "Nor Kultursenter", needed: needR },
          { key: "t", text: srcTxt || arabic, needed: needT }
        ], lang, stPre, lang, { allowSkip: true, maxTotalMs: 13000 });
        const autoS = trMap.s || null, autoR = trMap.r || null, autoT = trMap.t || null;

        const seasonObj = {}, refObj = {}, textObj = {};
        LANGS.forEach(l => {
          const sv = box.querySelector(`.adm-dh-sea[data-lang="${l}"]`).value.trim();
          const rv = box.querySelector(`.adm-dh-ref[data-lang="${l}"]`).value.trim();
          const tv = box.querySelector(`.adm-dh-txt[data-lang="${l}"]`).value.trim();
          if (l === lang) {
            seasonObj[l] = sv || (autoS && autoS[l]) || srcSea;
            refObj[l] = rv || (autoR && autoR[l]) || srcRef;
            textObj[l] = tv || (autoT && autoT[l]) || srcTxt || arabic;
          } else {
            const manS = !!editItem && sv && sv !== origDhSea[l];
            const manR = !!editItem && rv && rv !== origDhRef[l];
            const manT = !!editItem && tv && tv !== origDhTxt[l];
            seasonObj[l] = manS ? sv : ((seaChanged || !sv) && autoS ? autoS[l] : (sv || srcSea));
            refObj[l] = manR ? rv : ((refChanged || !rv) && autoR ? autoR[l] : (rv || srcRef));
            textObj[l] = manT ? tv : ((txtChanged || !tv) && autoT ? autoT[l] : (tv || srcTxt || arabic));
          }
        });

        const warn = formatTranslateWarning(lang);
        const rec = {
          id: editingDhikrId || ("cw_" + Date.now()),
          active: true,
          startDate: document.getElementById("adm-dh-start").value || "",
          endDate: document.getElementById("adm-dh-end").value || "",
          priorityOnly: document.getElementById("adm-dh-prio").checked,
          arabic: arabic || srcTxt,
          season: seasonObj,
          ref: refObj,
          text: textObj
        };

        const _isEditDh = Boolean(editingDhikrId);
        if (editingDhikrId) {
          const idx = STORE.customWisdom.findIndex(x => x.id === editingDhikrId);
          if (idx >= 0) STORE.customWisdom[idx] = rec;
        } else {
          STORE.customWisdom.unshift(rec);
        }
        try { logPublicationEvent(_isEditDh ? "edit" : "add", "dhikr", pickLang(rec.text, lang) || rec.id, rec.id, rec.season || ""); } catch {}
        editingDhikrId = null;
        saveStore(false, ["customWisdom"]);
        renderAdmDhikr();
        const st = document.getElementById("adm-dh-status");
        if (st) {
          st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
          st.style.display = "block";
          st.textContent = warn || ("✅ " + tAdm("savedOk"));
        }
      } catch (err) {
        const stErr = document.getElementById("adm-dh-status");
        if (stErr) { stErr.className = "alert-box alert-warn"; stErr.style.display = "block"; stErr.textContent = "⚠️ " + String((err && err.message) || "Save failed"); }
      } finally {
        dhSaveBtn.disabled = false;
        dhSaveBtn.textContent = origLbl;
        delete dhSaveBtn.dataset.saving;
      }
    });

    box.querySelectorAll(".adm-edit-dh").forEach(b => b.addEventListener("click", () => { editingDhikrId = b.dataset.id; renderAdmDhikr(); }));
    box.querySelectorAll(".adm-vis-dh-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = STORE.customWisdom.find(x => x.id === chk.dataset.id);
      if (it) { it.active = chk.checked; logAdminAction("dhikr_vis", it.id); saveStore(false, ["customWisdom"]); notifyQuickSaved(); renderAdmDhikr(); renderAdmDisplaySafe(); }
    }));

    box.querySelectorAll(".adm-tog-dh").forEach(b => b.addEventListener("click", () => {
      const it = STORE.customWisdom.find(x => x.id === b.dataset.id);
      if (it) { it.active = !it.active; logAdminAction("dhikr_toggle", it.id); saveStore(false, ["customWisdom"]); notifyQuickSaved(); renderAdmDhikr(); }
    }));
    box.querySelectorAll(".adm-del-dh").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.customWisdom || []).findIndex(x => x && x.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.customWisdom[origIdx] : null;
      STORE.customWisdom = (STORE.customWisdom || []).filter(x => x.id !== b.dataset.id);
      if (removed) logPublicationEvent("delete", "dhikr", pickLang(removed.text, lang) || removed.id, removed.id, "");
      saveStore(false, ["customWisdom"]); renderAdmDhikr();
      if (removed) {
        registerAdminUndo(pickLang(removed.text, lang) || removed.id, () => {
          STORE.customWisdom = STORE.customWisdom || [];
          STORE.customWisdom.splice(Math.min(origIdx, STORE.customWisdom.length), 0, removed);
          logPublicationEvent("restore", "dhikr", pickLang(removed.text, lang) || removed.id, removed.id, "undo");
          saveStore(false, ["customWisdom"]); renderAdmDhikr();
        });
      }
    }));
  }

  // ---- TAB 1: NEWS & ACTIVITIES (Create + Edit Published + Inline Images + PDF + Watermark) ----
  function renderAdmNews() {
    const box = document.getElementById("adm-news");
    if (!box) return;
    const lang = getLang();
    const editingItem = editingNewsId ? STORE.news.find(n => n.id === editingNewsId) : null;

    // Initialize draft only if not yet created; NEVER overwrite in-progress typing!
    if (!newsDraft) {
      newsDraft = editingItem ? loadNewsDraftFromItem(editingItem) : createEmptyNewsDraft();
    }
    if (editingItem && !draftCoverImg && !newsDraft._mediaLoaded) {
      draftCoverImg = editingItem.image || "images/mosque-exterior.jpg";
      draftCoverClean = !!editingItem.cleanWatermark;
      draftInlineImgs = [...(editingItem.inlineImages || [])];
      draftInlineCleanFlags = Array.isArray(editingItem.inlineCleanFlags)
        ? [...editingItem.inlineCleanFlags]
        : draftInlineImgs.map(() => false);
      draftPdfUrl = editingItem.pdfUrl || "";
      draftPdfName = editingItem.pdfName || "";
      newsDraft._mediaLoaded = true;
    }

    const cats = STORE.settings.newsCategories || [];
    const catOpts = cats.map(c =>
      `<option value="${escapeHtml(c.key)}" ${newsDraft.category === c.key ? "selected" : ""}>${escapeHtml(pickLang(c.labels, lang))}</option>`
    ).join("");

    const langInputs = LANGS.map(l => {
      const lbl = (window.NKS_I18N && window.NKS_I18N[l] && window.NKS_I18N[l].langName) || l;
      const tVal = (newsDraft.title && newsDraft.title[l]) || "";
      const eVal = (newsDraft.excerpt && newsDraft.excerpt[l]) || "";
      const bVal = (newsDraft.body && newsDraft.body[l]) || "";
      const isCur = l === lang;
      return `
        <details ${isCur ? "open" : ""} class="adm-det-md ${isCur ? "is-cur" : ""}">
          <summary class="adm-u-358">${escapeHtml(lbl)} (${l.toUpperCase()}) ${isCur ? "★" : ""}</summary>
          <div class="adm-u-134">
            <div class="form-group">
              <label>${escapeHtml(tAdm("lblTitle"))} (${l.toUpperCase()})</label>
              <input type="text" class="form-control adm-news-title" data-lang="${l}" value="${escapeHtml(tVal)}" />
            </div>
            <div class="form-group">
              <label>${escapeHtml(tAdm("lblExcerpt"))} (${l.toUpperCase()})</label>
              <input type="text" class="form-control adm-news-excerpt" data-lang="${l}" value="${escapeHtml(eVal)}" />
            </div>
            <div class="form-group">
              <label>${escapeHtml(tAdm("lblBody"))} (${l.toUpperCase()})</label>
              <textarea rows="4" class="form-control adm-news-body" data-lang="${l}">${escapeHtml(bVal)}</textarea>
            </div>
          </div>
        </details>`;
    }).join("");

    const sortedAdmNews = (STORE.news || []).slice().sort((a, b) => String((b && b.date) || "").localeCompare(String((a && a.date) || "")));
    const superCanVis = hasPermission("adm-display");
    const newsListHtml = sortedAdmNews.map(n => `
      <tr class="${n.visible === false ? "adm-row-dim-alt" : ""}">
        <td class="adm-u-020"><input type="checkbox" class="adm-bulk-news-chk adm-search-ignore" data-bulk-id="${escapeHtml(n.id)}" aria-label="Select" /></td>
        ${superCanVis ? `<td class="adm-u-020"><input type="checkbox" class="adm-vis-chk adm-vis-news-chk" data-id="${n.id}" ${n.visible !== false ? "checked" : ""} title="👁️" /></td>` : ""}
        <td><img src="${escapeHtml(safeMediaUrl(n.image, "images/mosque-exterior.jpg"))}" class="adm-u-367" /></td>
        <td class="adm-u-019"><strong>${escapeHtml(pickLang(n.title, lang))}</strong>${n.status === "draft" ? ` <span class="news-status-draft">${escapeHtml(({ nb: "📝 Utkast", en: "📝 Draft", ar: "📝 مسودة", so: "📝 Qabyo", tr: "📝 Taslak", ku: "📝 Reşnivîs", ur: "📝 مسودہ", fa: "📝 پیش‌نویس", ps: "📝 مسوده" })[lang] || "📝 Utkast")}</span>` : (n.publishAt && n.publishAt > getHarstadTodayISO() ? ` <span class="news-status-sched">⏰ ${escapeHtml(n.publishAt)}</span>` : "")}</td>
        <td>${escapeHtml(n.category)}</td>
        <td>${escapeHtml(n.date)}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm adm-edit-news" data-id="${n.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-news" data-id="${n.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div class="adm-u-033">
        <h4 class="adm-u-166">${escapeHtml(tAdm("addNewsHead"))} ${editingItem ? `(#${editingItem.id})` : ""}</h4>
        <div class="adm-u-196">
          <label class="adm-empty-only-lbl"><input type="checkbox" id="adm-news-empty-only" checked /> <span>${escapeHtml(TRANS_EMPTY_ONLY_9[lang] || TRANS_EMPTY_ONLY_9.nb)}</span></label><button type="button" class="btn btn-gold btn-sm" id="adm-news-autotrans">${escapeHtml(tAdm("autoTransBtn"))}</button>
          <button type="button" class="btn btn-outline btn-sm" id="adm-news-reset">${escapeHtml(tAdm("btnNewItem"))}</button>
        </div>
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblCat"))}</label>
          <select id="adm-news-cat" class="form-control">${catOpts}</select>
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblDate"))}</label>
          <input type="date" id="adm-news-date" class="form-control" value="${escapeHtml(newsDraft.date || getHarstadTodayISO())}" />
        </div>
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(ext9("pubStatus", lang))}</label>
          <select id="adm-news-status-sel" class="form-control">
            <option value="published" ${newsDraft.status !== "draft" ? "selected" : ""}>✅ ${escapeHtml(ext9("pubLive", lang))}</option>
            <option value="draft" ${newsDraft.status === "draft" ? "selected" : ""}>📝 ${escapeHtml(ext9("pubDraft", lang))}</option>
          </select>
        </div>
        <div class="form-group">
          <label>${escapeHtml(ext9("schedPub", lang))}</label>
          <input type="date" id="adm-news-publish-at" class="form-control" value="${escapeHtml(newsDraft.publishAt || "")}" />
        </div>
      </div>

      ${(() => {
        const LAY9 = {
          nb: { lbl: "📰 Visningsmal for nyheten (bilder & tekst)", auto: "✨ Smart automatisk (anbefalt)", report: "📰 Redaksjonell rapport", event: "📌 Arrangement / plakat (delt topp)", album: "🖼️ Fotoalbum / aktivitet" },
          en: { lbl: "📰 Article display template (photos & text)", auto: "✨ Smart Auto (recommended)", report: "📰 Editorial Report", event: "📌 Event / Poster (Split Hero)", album: "🖼️ Photo Album / Activity" },
          ar: { lbl: "📰 قالب عرض الخبر وتنسيق الصور مع النص", auto: "✨ تلقائي ذكي (موصى به)", report: "📰 تقرير صحفي تحريري", event: "📌 إعلان / فعالية (رأس منقسم للبوستر)", album: "🖼️ ألبوم نشاط مصوّر" },
          so: { lbl: "📰 Qaabka bandhigga warka (sawirrada & qoraalka)", auto: "✨ Otomaatig caqli leh (la taliyay)", report: "📰 Warbixin tifaftiran", event: "📌 Munaasabad / Boor (Qayb sare)", album: "🖼️ Album sawirro" },
          tr: { lbl: "📰 Haber görünüm şablonu (fotoğraf & metin)", auto: "✨ Akıllı Otomatik (önerilen)", report: "📰 Editöryal Rapor", event: "📌 Etkinlik / Afiş (Bölünmüş Üst)", album: "🖼️ Fotoğraf Albümü" },
          ku: { lbl: "📰 Şablona nîşandana nûçeyê (wêne & nivîs)", auto: "✨ Otomatîka zîrek (pêşniyarkirî)", report: "📰 Rapora edîtorî", event: "📌 Çalakî / Afîş (Serî dabeşkirî)", album: "🖼️ Albûma wêneyan" },
          ur: { lbl: "📰 خبر کی نمایش کا سانچہ (تصاویر اور متن)", auto: "✨ سمارٹ خودکار (تجویز کردہ)", report: "📰 اداریاتی رپورٹ", event: "📌 تقریب / پوسٹر (منقسم ہیڈر)", album: "🖼️ تصویری البم" },
          fa: { lbl: "📰 قالب نمایش خبر (تصاویر و متن)", auto: "✨ هوشمند خودکار (پیشنهادی)", report: "📰 گزارش تحریریه", event: "📌 رویداد / پوستر (سربرگ دوقسمتی)", album: "🖼️ آلبوم تصاویر" },
          ps: { lbl: "📰 د خبر د ښودنې بڼه (انځورونه او متن)", auto: "✨ هوښیار اتومات (وړاندیز شوی)", report: "📰 اداریاتي راپور", event: "📌 غونډه / پوسټر (وېشل شوې سرلیکه)", album: "🖼️ د انځورونو البوم" }
        };
        const L = LAY9[lang] || LAY9.nb;
        const curLay = newsDraft.layoutMode || "auto";
        return `
          <div class="form-group adm-news-layout-wrap">
            <label for="adm-news-layout-sel">${escapeHtml(L.lbl)}</label>
            <select id="adm-news-layout-sel" class="form-control">
              <option value="auto" ${curLay === "auto" ? "selected" : ""}>${escapeHtml(L.auto)}</option>
              <option value="report" ${curLay === "report" ? "selected" : ""}>${escapeHtml(L.report)}</option>
              <option value="event" ${curLay === "event" ? "selected" : ""}>${escapeHtml(L.event)}</option>
              <option value="album" ${curLay === "album" ? "selected" : ""}>${escapeHtml(L.album)}</option>
            </select>
          </div>`;
      })()}

      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblCoverImg"))}</label>
          <input type="file" id="adm-news-cover-file" accept="image/*" class="form-control" />
          <label class="adm-u-368">
            <input type="checkbox" id="adm-news-hide-hero-title" ${newsDraft.hideHeroTitle ? "checked" : ""} />
            <span>${escapeHtml(({
              nb: "🎨 Ferdigdesignet banner (skjul duplisert tittel over bildet i bildekarusellen)",
              en: "🎨 Pre-designed banner (hide duplicate title overlay in hero slider)",
              ar: "🎨 صورة بنر مصمّمة مسبقاً (إخفاء تكرار العنوان فوق الصورة في السلايدر)",
              ur: "🎨 پہلے سے ڈیزائن کردہ بینر (سلائیڈر میں دہرا عنوان چھپائیں)",
              fa: "🎨 بنر از پیش طراحی‌شده (مخفی کردن عنوان تکراری روی تصویر اسلایدر)",
              ps: "🎨 مخکې ډیزاین شوی بنر (په سلایډر کې تکرار سرلیک پټ کړئ)",
              so: "🎨 Sawir qoraal leh (qari cinwaanka ku celceliska ah)",
              tr: "🎨 Hazır yazılı afiş (slayt üzerinde yinelenen başlığı gizle)",
              ku: "🎨 Afîşa amade (sernavê dubare li ser wêneyê veşêre)"
            })[lang] || "Pre-designed banner (hide duplicate title)")}</span>
          </label>
          <div id="adm-news-cover-preview"></div>
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblPdf"))}</label>
          <input type="file" id="adm-news-pdf-file" accept="application/pdf" class="form-control" />
          <div id="adm-news-pdf-preview"></div>
        </div>
      </div>

      <div class="form-group adm-u-369">
        <label>${escapeHtml(tAdm("lblInlineImgs"))}</label>
        <input type="file" id="adm-news-inline-file" accept="image/*" class="form-control" />
        <div id="adm-news-inline-preview" class="adm-u-103"></div>
      </div>

      <div class="lang-readiness-bar" id="adm-news-lang-bar"></div>
      ${langInputs}

      <div id="adm-news-preview-wrap" class="adm-preview-box adm-u-008"></div>
      <div id="adm-news-status" class="alert-box alert-success adm-u-008"></div>
      <div class="adm-u-142">
        <button type="button" class="btn btn-primary" id="adm-news-save">${escapeHtml(tAdm("btnPublish"))}</button>
        <button type="button" class="btn btn-outline" id="adm-news-live-preview">👁️ ${escapeHtml(ext9("previewBtn", lang))}</button>
      </div>

      <hr class="adm-u-104" />
      <h4 class="adm-u-027">${escapeHtml(tAdm("publishedNewsHead"))}</h4>
      ${buildBulkBarHtml("news", lang)}
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>☑</th>${superCanVis ? "<th>👁️</th>" : ""}<th>Img</th><th>${escapeHtml(tAdm("lblTitle"))}</th><th>${escapeHtml(tAdm("lblCat"))}</th><th>${escapeHtml(tAdm("lblDate"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${newsListHtml}</tbody>
        </table>
      </div>
    `;

    // Helper functions to update ONLY media previews without touching any typed text or date!
    let draftCoverMeta = "";
    function renderCoverPreview() {
      const wrap = document.getElementById("adm-news-cover-preview");
      if (!wrap) return;
      const metaHtml = draftCoverMeta ? `<div class="adm-cover-ratio-badge" id="adm-cover-ratio-badge">${escapeHtml(draftCoverMeta)}</div>` : "";
      wrap.innerHTML = draftCoverImg
        ? `<div class="adm-u-028"><img src="${escapeHtml(safeMediaUrl(draftCoverImg, "images/mosque-exterior.jpg"))}" class="adm-u-370" id="adm-cover-prev-img" /><button type="button" id="adm-clear-cover" class="btn btn-danger btn-sm adm-u-371">&times;</button></div>${metaHtml}`
        : "";
      const clr = document.getElementById("adm-clear-cover");
      if (clr) clr.addEventListener("click", () => { draftCoverImg = ""; draftCoverMeta = ""; renderCoverPreview(); });
    }

    function renderPdfPreview() {
      const wrap = document.getElementById("adm-news-pdf-preview");
      if (!wrap) return;
      wrap.innerHTML = draftPdfName
        ? `<div class="adm-u-322">📄 ${escapeHtml(draftPdfName)} <button type="button" id="adm-clear-pdf" class="btn btn-danger btn-sm adm-u-319">&times;</button></div>`
        : "";
      const clr = document.getElementById("adm-clear-pdf");
      if (clr) clr.addEventListener("click", () => { draftPdfUrl = ""; draftPdfName = ""; renderPdfPreview(); });
    }

    function renderInlinePreview() {
      const wrap = document.getElementById("adm-news-inline-preview");
      if (!wrap) return;
      const PM9 = {
        nb: { auto: "Auto", wide: "Bred", side: "Side", center: "Midt", small: "Liten", capPh: "Bildetekst (valgfritt)..." },
        en: { auto: "Auto", wide: "Wide", side: "Side", center: "Center", small: "Small", capPh: "Photo caption (optional)..." },
        ar: { auto: "تلقائي", wide: "عريض", side: "جانبي", center: "وسطي", small: "مصغّر", capPh: "تعليق تحت الصورة (اختياري)..." },
        so: { auto: "Auto", wide: "Ballaaran", side: "Dhinac", center: "Dhexda", small: "Yar", capPh: "Sharaxaad sawir (ikhtiyaari)..." },
        tr: { auto: "Oto", wide: "Geniş", side: "Yan", center: "Orta", small: "Küçük", capPh: "Fotoğraf açıklaması (isteğe bağlı)..." },
        ku: { auto: "Oto", wide: "Fireh", side: "Kêlek", center: "Navîn", small: "Biçûk", capPh: "Şîroveya wêneyê (bijarte)..." },
        ur: { auto: "خودکار", wide: "چوڑا", side: "پہلو", center: "وسط", small: "چھوٹا", capPh: "تصویر کا عنوان (اختیاری)..." },
        fa: { auto: "خودکار", wide: "عریض", side: "کنار متن", center: "وسط", small: "کوچک", capPh: "توضیح تصویر (اختیاری)..." },
        ps: { auto: "اتومات", wide: "پراخ", side: "څنګ", center: "منځ", small: "کوچنی", capPh: "د انځور یادونه (اختیاري)..." }
      };
      const pm = PM9[lang] || PM9.nb;
      const getActiveBodyEl = () => box.querySelector(`.adm-news-body[data-lang="${lang}"]`);
      const parseMarkerInBody = (num) => {
        const bEl = getActiveBodyEl();
        const val = (bEl && bEl.value) || (newsDraft.body && newsDraft.body[lang]) || "";
        const reM = new RegExp(`\\[IMG${num}(?::(auto|wide|side|center|small))?(?:\\|([^\\]]*))?\\]`, "i");
        const m = val.match(reM);
        return { mode: (m && m[1] ? m[1].toLowerCase() : "auto"), cap: (m && m[2] ? m[2].trim() : "") };
      };
      const setMarkerInBody = (num, mode, cap) => {
        const bEl = getActiveBodyEl();
        if (!bEl) return;
        const cleanCap = String(cap || "").replace(/[\]\r\n]+/g, " ").trim();
        const modeSeg = (mode && mode !== "auto") ? `:${mode}` : "";
        const capSeg = cleanCap ? `|${cleanCap}` : "";
        const newTok = `[IMG${num}${modeSeg}${capSeg}]`;
        const reM = new RegExp(`\\[IMG${num}(?::[a-z]+)?(?:\\|[^\\]]*)?\\]`, "i");
        if (reM.test(bEl.value)) {
          bEl.value = bEl.value.replace(reM, newTok);
        } else {
          bEl.value = (bEl.value ? bEl.value + "\n\n" : "") + newTok;
        }
        newsDraft.body[lang] = bEl.value;
        // Also propagate mode (preserving existing per-language captions) across already-populated languages
        LANGS.forEach((lg) => {
          if (lg === lang || !newsDraft.body[lg]) return;
          const reO = new RegExp(`\\[IMG${num}(?::[a-z]+)?(?:\\|([^\\]]*))?\\]`, "i");
          if (reO.test(newsDraft.body[lg])) {
            newsDraft.body[lg] = newsDraft.body[lg].replace(reO, (_, exCap) => {
              const keepC = exCap ? `|${String(exCap).trim()}` : "";
              return `[IMG${num}${modeSeg}${keepC}]`;
            });
            const oEl = box.querySelector(`.adm-news-body[data-lang="${lg}"]`);
            if (oEl) oEl.value = newsDraft.body[lg];
          }
        });
      };

      wrap.innerHTML = draftInlineImgs.map((src, idx) => {
        const num = idx + 1;
        const cur = parseMarkerInBody(num);
        const curTok = `[IMG${num}${cur.mode !== "auto" ? ":" + cur.mode : ""}]`;
        const modes = [["auto", pm.auto], ["wide", pm.wide], ["side", pm.side], ["center", pm.center], ["small", pm.small]];
        return `
        <div class="adm-u-372 adm-inline-card">
          <div class="adm-inline-top">
            <img src="${escapeHtml(safeMediaUrl(src, "images/mosque-exterior.jpg"))}" class="adm-u-373" alt="" />
            <code class="adm-u-374">${escapeHtml(curTok)}</code>
            <button type="button" class="btn btn-danger btn-sm adm-rem-inline adm-u-375" data-idx="${idx}">&times;</button>
          </div>
          <div class="adm-inline-modes" role="group">
            ${modes.map(([mk, ml]) => `<button type="button" class="adm-inline-mode-btn${cur.mode === mk ? " is-active" : ""}" data-inl-num="${num}" data-inl-mode="${mk}">${escapeHtml(ml)}</button>`).join("")}
          </div>
          <input type="text" class="form-control adm-inline-cap-inp" data-inl-cap-num="${num}" value="${escapeHtml(cur.cap)}" placeholder="${escapeHtml(pm.capPh)}" maxlength="120" />
        </div>`;
      }).join("");
      wrap.querySelectorAll(".adm-rem-inline").forEach(btn => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.idx);
          draftInlineImgs.splice(i, 1);
          draftInlineCleanFlags.splice(i, 1);
          renderInlinePreview();
        });
      });
      wrap.querySelectorAll(".adm-inline-mode-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const num = Number(btn.dataset.inlNum);
          const mode = btn.dataset.inlMode || "auto";
          const capInp = wrap.querySelector(`.adm-inline-cap-inp[data-inl-cap-num="${num}"]`);
          setMarkerInBody(num, mode, capInp ? capInp.value : "");
          renderInlinePreview();
        });
      });
      wrap.querySelectorAll(".adm-inline-cap-inp").forEach(inp => {
        inp.addEventListener("change", () => {
          const num = Number(inp.dataset.inlCapNum);
          const cur = parseMarkerInBody(num);
          setMarkerInBody(num, cur.mode, inp.value);
        });
      });
    }

    renderCoverPreview();
    renderPdfPreview();
    renderInlinePreview();

    // Live-bind ALL text, category, and date inputs to newsDraft so NOTHING is ever lost!
    function updateNewsLangReadiness() {
      const bar = document.getElementById("adm-news-lang-bar");
      if (!bar) return;
      const doneCnt = LANGS.filter(l => (newsDraft.title[l] || "").trim().length > 0).length;
      const _lrFn = ext9("langReady", lang); const lbl = typeof _lrFn === "function" ? _lrFn(doneCnt) : `(${doneCnt}/9)`;
      bar.innerHTML = `<span>🌐 ${escapeHtml(lbl)}</span>` + LANGS.map(l => {
        const ok = (newsDraft.title[l] || "").trim().length > 0;
        return `<button type="button" class="lang-ready-pill ${ok ? "is-done" : ""}" data-focus-lang="${l}">${ok ? "✓" : "•"} ${l.toUpperCase()}</button>`;
      }).join("");
      bar.querySelectorAll("[data-focus-lang]").forEach(btn => {
        btn.addEventListener("click", () => {
          const inp = box.querySelector(`.adm-news-title[data-lang="${btn.dataset.focusLang}"]`);
          if (inp) {
            const det = inp.closest("details");
            if (det) det.open = true;
            inp.focus();
          }
        });
      });
    }
    updateNewsLangReadiness();

    const prevBtn = document.getElementById("adm-news-live-preview");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        captureNewsDraftFromDom();
        const ED_PV9 = {
          nb: "📰 Åpne full redaksjonell leservisning",
          en: "📰 Open Full Editorial Reader Preview",
          ar: "📰 معاينة المقال الكامل (القارئ التحريري v12.82)",
          so: "📰 Fur muuqaalka akhriska buuxa",
          tr: "📰 Tam Editöryal Okuyucu Önizlemesini Aç",
          ku: "📰 Pêşdîtina xwendevanê edîtorî veke",
          ur: "📰 مکمل اداریاتی ریڈر پیش منظر کھولیں",
          fa: "📰 بازکردن پیش‌نمایش کامل خوانشگر تحریریه",
          ps: "📰 د بشپړ اداریاتي لوستونکي مخکتنه پرانیزئ"
        };
        const buildDraftRec = () => {
          const tObj = {}, eObj = {}, bObj = {};
          const fallbackT = (newsDraft.title[lang] || "").trim() || "—";
          const fallbackE = (newsDraft.excerpt[lang] || "").trim() || (newsDraft.body[lang] || "").trim().slice(0, 160);
          const fallbackB = (newsDraft.body[lang] || "").trim() || fallbackE;
          LANGS.forEach(l => {
            tObj[l] = (newsDraft.title[l] || "").trim() || fallbackT;
            eObj[l] = (newsDraft.excerpt[l] || "").trim() || fallbackE;
            bObj[l] = (newsDraft.body[l] || "").trim() || fallbackB;
          });
          return {
            id: "draft_preview_" + Date.now(),
            category: newsDraft.category || "general",
            date: newsDraft.date || getHarstadTodayISO(),
            image: draftCoverImg || "images/mosque-exterior.jpg",
            cleanWatermark: draftCoverImg ? draftCoverClean : true,
            layoutMode: newsDraft.layoutMode || "auto",
            inlineImages: [...draftInlineImgs],
            inlineCleanFlags: [...draftInlineCleanFlags],
            pdfUrl: draftPdfUrl,
            pdfName: draftPdfName,
            title: tObj,
            excerpt: eObj,
            body: bObj
          };
        };
        const wrap = document.getElementById("adm-news-preview-wrap");
        if (wrap) {
          const pTitle = (newsDraft.title[lang] || "").trim() || "—";
          const pExc = (newsDraft.excerpt[lang] || "").trim() || (newsDraft.body[lang] || "").trim().slice(0, 140);
          const pImg = safeMediaUrl(draftCoverImg || "images/mosque-exterior.jpg");
          wrap.style.display = "block";
          wrap.innerHTML = `
            <div class="adm-u-376 adm-pv-head-row">
              <span>👁️ ${escapeHtml(ext9("previewHead", lang))}</span>
              <button type="button" class="btn btn-gold btn-sm" id="adm-news-open-ed-preview">${escapeHtml(ED_PV9[lang] || ED_PV9.nb)}</button>
            </div>
            <article class="news-card adm-u-377">
              <div class="news-thumb-wrap">
                <img src="${escapeHtml(pImg)}" class="news-thumb" alt="" />
                ${watermarkImgHtml(pImg, draftCoverClean)}
                <span class="news-cat-tag">${escapeHtml(newsDraft.category || "general")}</span>
              </div>
              <div class="news-body">
                <div class="news-meta"><span class="date-with-ico"><img src="images/icon-calendar.png?v=12.82" class="date-ico-inline" alt="" /><span>${escapeHtml(newsDraft.date || getHarstadTodayISO())}</span></span></div>
                <h3 class="news-card-title">${escapeHtml(pTitle)}</h3>
                <p class="news-card-excerpt">${escapeHtml(pExc)}</p>
              </div>
            </article>`;
          document.getElementById("adm-news-open-ed-preview")?.addEventListener("click", () => {
            if (typeof window.NKS_PREVIEW_ARTICLE_DRAFT === "function") {
              window.NKS_PREVIEW_ARTICLE_DRAFT(buildDraftRec());
            }
          });
        }
        // Immediately launch the full v12.82 Editorial Reader Preview above Admin Panel!
        if (typeof window.NKS_PREVIEW_ARTICLE_DRAFT === "function") {
          window.NKS_PREVIEW_ARTICLE_DRAFT(buildDraftRec());
        }
      });
    }

    const catEl = document.getElementById("adm-news-cat");
    const dateEl = document.getElementById("adm-news-date");
    const stSelEl = document.getElementById("adm-news-status-sel");
    const pubAtEl = document.getElementById("adm-news-publish-at");
    if (catEl) catEl.addEventListener("change", () => { newsDraft.category = catEl.value; });
    if (dateEl) dateEl.addEventListener("change", () => { newsDraft.date = dateEl.value; });
    if (stSelEl) stSelEl.addEventListener("change", () => { newsDraft.status = stSelEl.value; });
    if (pubAtEl) pubAtEl.addEventListener("change", () => { newsDraft.publishAt = pubAtEl.value; });
    const laySelEl = document.getElementById("adm-news-layout-sel");
    if (laySelEl) laySelEl.addEventListener("change", () => { newsDraft.layoutMode = laySelEl.value || "auto"; });
    box.querySelectorAll(".adm-news-title").forEach(el => {
      el.addEventListener("input", () => { newsDraft.title[el.dataset.lang] = el.value; updateNewsLangReadiness(); });
    });
    box.querySelectorAll(".adm-news-excerpt").forEach(el => {
      el.addEventListener("input", () => { newsDraft.excerpt[el.dataset.lang] = el.value; });
    });
    box.querySelectorAll(".adm-news-body").forEach(el => {
      el.addEventListener("input", () => { newsDraft.body[el.dataset.lang] = el.value; });
    });

    // Cover image upload + automatic watermark + Auto Aspect-Safe WebP Resize & 9-Lang Ratio Guidance (v12.82)
    const covInput = document.getElementById("adm-news-cover-file");
    if (covInput) covInput.addEventListener("change", (e) => {
      const f0 = e.target.files && e.target.files[0];
      if (!f0) return;
      const CR9 = {
        nb: { wide: "16:9 bredformat — ideelt for forsidekort", sq: "Kvadratisk — tilpasses pent automatisk", port: "Stående plakat — åpnes automatisk i delt toppvisning" },
        en: { wide: "16:9 landscape — ideal for homepage lead card", sq: "Square — adapts cleanly automatically", port: "Portrait poster — auto Split-Hero layout in reader" },
        ar: { wide: "نسبة عريضة 16:9 — مثالية للبطاقة الرئيسية والغلاف", sq: "مربّعة — تتكيف تلقائياً بتوازن أنيق", port: "عمودية / بوستر — ستظهر تلقائياً برأس منقسم كامل دون قصّ" },
        so: { wide: "16:9 ballaaran — ku habboon bogga hore", sq: "Afar-gees — si fiican ayey u habboonaanaysaa", port: "Boor taagan — qaab qaybsan oo otomaatig ah" },
        tr: { wide: "16:9 yatay — ana sayfa kartı için ideal", sq: "Kare — otomatik dengeli uyum", port: "Dikey afiş — okuyucuda otomatik bölünmüş başlık" },
        ku: { wide: "16:9 fireh — îdeal ji bo karta sereke", sq: "Çargoşe — bi awayekî xweser digunce", port: "Afîşa stûnî — pêşandana serî ya dabeşkirî" },
        ur: { wide: "16:9 چوڑا — ہوم پیج کارڈ کے لیے بہترین", sq: "مربع — خودکار متوازن نمایش", port: "عمودی پوسٹر — ریڈر میں خودکار منقسم ہیڈر" },
        fa: { wide: "عریض ۱۶:۹ — ایده‌آل برای کارت اصلی", sq: "مربعی — تطبیق هوشمند خودکار", port: "پوستر عمودی — نمایش خودکار سربرگ دوقسمتی" },
        ps: { wide: "۱۶:۹ پراخ — د اصلي کارت لپاره غوره", sq: "مربع — اتومات متوازن ترتیب", port: "عمودي پوسټر — په لوستونکي کې وېشل شوې سرلیکه" }
      };
      const optimizeNewsCover = (dataUrl) => new Promise((resolve) => {
        const im = new Image();
        im.onload = () => {
          const nw = im.naturalWidth || 1200;
          const nh = im.naturalHeight || 675;
          const maxEdge = 1360;
          let tw = nw, th = nh;
          if (Math.max(nw, nh) > maxEdge) {
            const sc = maxEdge / Math.max(nw, nh);
            tw = Math.round(nw * sc);
            th = Math.round(nh * sc);
          }
          let outUrl = dataUrl;
          try {
            const cv = document.createElement("canvas");
            cv.width = tw; cv.height = th;
            const c2 = cv.getContext("2d");
            c2.imageSmoothingEnabled = true;
            c2.imageSmoothingQuality = "high";
            c2.drawImage(im, 0, 0, tw, th);
            const webp = cv.toDataURL("image/webp", 0.84);
            if (webp && webp.startsWith("data:image/webp") && webp.length < dataUrl.length) outUrl = webp;
          } catch {}
          const kb = Math.max(1, Math.round((outUrl.length * 0.75) / 1024));
          const ar = tw / Math.max(1, th);
          const cg = CR9[lang] || CR9.nb;
          const tip = ar >= 1.32 ? `✅ ${tw}×${th} (~${kb} KB) • ${cg.wide}` : (ar < 0.88 ? `📌 ${tw}×${th} (~${kb} KB) • ${cg.port}` : `✨ ${tw}×${th} (~${kb} KB) • ${cg.sq}`);
          resolve({ url: outUrl, tip });
        };
        im.onerror = () => resolve({ url: dataUrl, tip: "" });
        im.src = dataUrl;
      });
      applyLogoWatermark(f0, async (dataUrl) => {
        const opt = await optimizeNewsCover(dataUrl);
        draftCoverMeta = opt.tip;
        draftCoverImg = await uploadMediaToCloudOrKeep(opt.url, "news", "cover.webp");
        draftCoverClean = true;
        renderCoverPreview();
      });
    });

    // Inline image upload + auto watermark + auto-insert [IMGx] marker (keeps all typed text!)
    const inlInput = document.getElementById("adm-news-inline-file");
    if (inlInput) inlInput.addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], async (dataUrl) => {
        const storedUrl = await uploadMediaToCloudOrKeep(dataUrl, "news", "inline.webp");
        draftInlineImgs.push(storedUrl);
        draftInlineCleanFlags.push(true);
        const marker = `[IMG${draftInlineImgs.length}]`;
        const curBody = box.querySelector(`.adm-news-body[data-lang="${lang}"]`);
        if (curBody && !curBody.value.includes(marker)) {
          curBody.value = (curBody.value ? curBody.value + "\n\n" : "") + marker;
          newsDraft.body[lang] = curBody.value;
        }
        renderInlinePreview();
        inlInput.value = "";
      });
    });

    // PDF attachment upload (updates preview ONLY, keeps all text!)
    const pdfInput = document.getElementById("adm-news-pdf-file");
    if (pdfInput) pdfInput.addEventListener("change", (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = async (ev) => {
        const pvBox = document.getElementById("adm-news-pdf-preview");
        draftPdfName = f.name;
        draftPdfUrl = await uploadMediaToCloudOrKeep(ev.target.result, "news_pdf", f.name, (pct) => {
          if (pvBox) pvBox.innerHTML = `<div class="adm-up-prog-wrap"><span>☁️ ${escapeHtml(f.name)}</span><strong dir="ltr">${pct}%</strong><div class="adm-up-prog-bar"><div data-adm-w="${pct}"></div></div></div>`;
        });
        renderPdfPreview();
      };
      r.readAsDataURL(f);
    });

    // Auto-translate button (refreshes ALL other 6 languages from active display language!)
    const autoBtn = document.getElementById("adm-news-autotrans");
    if (autoBtn) autoBtn.addEventListener("click", async () => {
      if (autoBtn.dataset.busy === "1") return;
      captureNewsDraftFromDom();
      const st = document.getElementById("adm-news-status");
      const srcT = (newsDraft.title[lang] || "").trim();
      const srcE = (newsDraft.excerpt[lang] || "").trim();
      const srcB = (newsDraft.body[lang] || "").trim();
      if (!srcT && !srcB) return;
      autoBtn.dataset.busy = "1";
      autoBtn.disabled = true;
      try {
        resetTranslateReport();
        if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
        const trMap = await runResilientTranslateBatch([
          { key: "t", text: srcT, needed: !!srcT },
          { key: "e", text: srcE, needed: !!srcE },
          { key: "b", text: srcB, needed: !!srcB }
        ], lang, st, lang, { allowSkip: false, maxTotalMs: 13000 });
        const trT = trMap.t || null, trE = trMap.e || null, trB = trMap.b || null;
        const onlyEmptyNw = !!(document.getElementById("adm-news-empty-only") && document.getElementById("adm-news-empty-only").checked);
        LANGS.forEach(l => {
          if (l === lang) return;
          const ti = box.querySelector(`.adm-news-title[data-lang="${l}"]`);
          const ei = box.querySelector(`.adm-news-excerpt[data-lang="${l}"]`);
          const bi = box.querySelector(`.adm-news-body[data-lang="${l}"]`);
          if (ti && trT && (!onlyEmptyNw || !ti.value.trim())) { ti.value = trT[l]; newsDraft.title[l] = trT[l]; }
          if (ei && trE && (!onlyEmptyNw || !ei.value.trim())) { ei.value = trE[l]; newsDraft.excerpt[l] = trE[l]; }
          if (bi && trB && (!onlyEmptyNw || !bi.value.trim())) { bi.value = trB[l]; newsDraft.body[l] = trB[l]; }
        });
        const warn = formatTranslateWarning(lang);
        if (st) {
          st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
          st.style.display = "block";
          st.textContent = warn || tAdm("transDone");
        }
      } catch (err) {
        if (st) {
          st.className = "alert-box alert-warn";
          st.style.display = "block";
          st.textContent = formatTranslateWarning(lang) || ("⚠️ " + String((err && err.message) || "Translation error"));
        }
      } finally {
        autoBtn.disabled = false;
        delete autoBtn.dataset.busy;
      }
    });

    // Explicit Reset / New Post button
    const resetBtn = document.getElementById("adm-news-reset");
    if (resetBtn) resetBtn.addEventListener("click", () => {
      editingNewsId = null;
      newsDraft = createEmptyNewsDraft();
      draftCoverImg = "";
      draftCoverClean = false;
      draftInlineImgs = [];
      draftInlineCleanFlags = [];
      draftPdfUrl = "";
      draftPdfName = "";
      renderAdmNews();
    });

    // Save / Publish News (auto-translates new posts AND auto re-translates edited posts — deadlock-proof!)
    const saveBtn = document.getElementById("adm-news-save");
    if (saveBtn) saveBtn.addEventListener("click", async () => {
      if (saveBtn.dataset.saving === "1") return;
      captureNewsDraftFromDom();
      const orig = newsDraft._orig || { title: {}, excerpt: {}, body: {} };
      const titleObj = {}, excerptObj = {}, bodyObj = {};

      // Active display language is the primary source; fallback to first non-empty language
      const srcLang = ((newsDraft.title[lang] || "").trim() || (newsDraft.body[lang] || "").trim())
        ? lang
        : (LANGS.find(l => (newsDraft.title[l] || "").trim() || (newsDraft.body[l] || "").trim()) || lang);

      const srcT = (newsDraft.title[srcLang] || "").trim();
      const srcE = (newsDraft.excerpt[srcLang] || "").trim();
      const srcB = (newsDraft.body[srcLang] || "").trim();
      if (!srcT && !srcB) return;

      const origSaveLabel = saveBtn.textContent;
      saveBtn.dataset.saving = "1";
      saveBtn.disabled = true;
      if (typeof syncStickySaveBar === "function") syncStickySaveBar();
      try {
        const tChanged = !!editingNewsId && srcT !== String((orig.title && orig.title[srcLang]) || "").trim();
        const eChanged = !!editingNewsId && srcE !== String((orig.excerpt && orig.excerpt[srcLang]) || "").trim();
        const bChanged = !!editingNewsId && srcB !== String((orig.body && orig.body[srcLang]) || "").trim();

        const anyTEmpty = LANGS.some(l => l !== srcLang && !(newsDraft.title[l] || "").trim());
        const anyEEmpty = LANGS.some(l => l !== srcLang && !(newsDraft.excerpt[l] || "").trim());
        const anyBEmpty = LANGS.some(l => l !== srcLang && !(newsDraft.body[l] || "").trim());

        const effT = srcT;
        const effE = srcE || srcT;
        const effB = srcB || srcE || srcT;
        const needT = (tChanged || anyTEmpty) && !!effT;
        const needE = (eChanged || anyEEmpty || tChanged) && !!effE;
        const needB = (bChanged || anyBEmpty) && !!effB;

        resetTranslateReport();
        if (needT || needE || needB) {
          saveBtn.textContent = "⏳ " + tAdm("translating");
          const stPre = document.getElementById("adm-news-status");
          if (stPre) { stPre.className = "alert-box alert-info"; stPre.style.display = "block"; stPre.textContent = tAdm("translating"); }
        }

        // Deduplicate identical texts (uniqTrans) + live (X/8) progress + 4s instant-skip button + 13s hard deadline!
        let autoT = null, autoE = null, autoB = null;
        try {
          const stProg = document.getElementById("adm-news-status");
          const trMap = await runResilientTranslateBatch([
            { key: "t", text: effT, needed: needT },
            { key: "e", text: effE, needed: needE },
            { key: "b", text: effB, needed: needB }
          ], srcLang, stProg, lang, { allowSkip: true, maxTotalMs: 13000 });
          autoT = trMap.t || null;
          autoE = trMap.e || null;
          autoB = trMap.b || null;
        } catch {}

        LANGS.forEach(l => {
          const tv = (newsDraft.title[l] || "").trim();
          const ev = (newsDraft.excerpt[l] || "").trim();
          const bv = (newsDraft.body[l] || "").trim();
          if (l === srcLang) {
            titleObj[l] = tv || srcT;
            excerptObj[l] = ev || srcE || titleObj[l];
            bodyObj[l] = bv || srcB || excerptObj[l];
          } else {
            const origT = String((orig.title && orig.title[l]) || "").trim();
            const origE = String((orig.excerpt && orig.excerpt[l]) || "").trim();
            const origB = String((orig.body && orig.body[l]) || "").trim();
            const manT = !!editingNewsId && tv && tv !== origT;
            const manE = !!editingNewsId && ev && ev !== origE;
            const manB = !!editingNewsId && bv && bv !== origB;

            titleObj[l] = manT ? tv : ((tChanged || !tv) && autoT ? autoT[l] : (tv || srcT));
            excerptObj[l] = manE ? ev : ((eChanged || tChanged || !ev) && autoE ? autoE[l] : (ev || titleObj[l]));
            bodyObj[l] = manB ? bv : ((bChanged || !bv) && autoB ? autoB[l] : (bv || excerptObj[l]));
          }
        });

        if (!Object.values(titleObj).some(Boolean)) return;

        const warn = formatTranslateWarning(lang);
        const existingNewsRef = editingNewsId ? STORE.news.find(n => n.id === editingNewsId) : null;
        const record = {
          id: editingNewsId || ("n_" + Date.now()),
          visible: existingNewsRef ? (existingNewsRef.visible !== false) : true,
          status: newsDraft.status === "draft" ? "draft" : "published",
          publishAt: newsDraft.publishAt || "",
          category: newsDraft.category || "general",
          date: newsDraft.date || getHarstadTodayISO(),
          image: draftCoverImg || "images/mosque-exterior.jpg",
          cleanWatermark: draftCoverImg ? draftCoverClean : true,
          hideHeroTitle: Boolean(newsDraft.hideHeroTitle),
          layoutMode: ["auto", "report", "event", "album"].includes(String(newsDraft.layoutMode || "")) ? String(newsDraft.layoutMode) : "auto",
          inlineImages: [...draftInlineImgs],
          inlineCleanFlags: [...draftInlineCleanFlags],
          pdfUrl: draftPdfUrl,
          pdfName: draftPdfName,
          title: titleObj,
          excerpt: excerptObj,
          body: bodyObj
        };

        const _isEditNews = Boolean(editingNewsId);
        if (editingNewsId) {
          const idx = STORE.news.findIndex(n => n.id === editingNewsId);
          if (idx >= 0) STORE.news[idx] = record;
        } else {
          STORE.news.unshift(record);
        }
        try {
          logPublicationEvent(_isEditNews ? "edit" : "add", "news", pickLang(record.title, getLang()) || pickLang(record.title, "nb") || record.id, record.id, record.category || "");
        } catch {}
        STORE.news.sort((a, b) => String((b && b.date) || "").localeCompare(String((a && a.date) || "")));
        try {
          await Promise.race([
            Promise.resolve(syncNewsPhotoToGallery(record, srcLang)),
            new Promise((r) => setTimeout(r, 3500))
          ]);
        } catch {}

        editingNewsId = null;
        newsDraft = createEmptyNewsDraft();
        draftCoverImg = "";
        draftCoverClean = false;
        draftInlineImgs = [];
        draftInlineCleanFlags = [];
        draftPdfUrl = "";
        draftPdfName = "";
        try { logAdminAction("news_save", pickLang(record.title, "nb") || record.id); } catch {}
        saveStore(false, ["news", "gallery"]);
        try { renderAdminWorkspaceChrome(); } catch {}
        renderAdmNews();
        const repNews = (typeof getLastTranslateReport === "function") ? getLastTranslateReport() : { hadFallback: false, failedLangs: [] };
        const failedNewsLangs = Array.isArray(repNews.failedLangs) ? repNews.failedLangs.filter(l => l && l !== srcLang) : [];
        const st = document.getElementById("adm-news-status");
        if (st) {
          st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
          st.style.display = "block";
          st.textContent = "";
          const row = document.createElement("div");
          row.className = "adm-tr-prog-row";
          const txtEl = document.createElement("span");
          txtEl.textContent = warn || ("✅ " + tAdm("savedOk"));
          row.appendChild(txtEl);
          if (warn && failedNewsLangs.length && typeof translateOneLang === "function") {
            const R9 = RETRY_FAILED_UI_9[lang] || RETRY_FAILED_UI_9.nb;
            const retryBtn = document.createElement("button");
            retryBtn.type = "button";
            retryBtn.className = "btn btn-outline btn-sm adm-tr-skip-btn";
            retryBtn.textContent = `${R9.btn} (${failedNewsLangs.map(x => x.toUpperCase()).join(", ")})`;
            const savedRecId = record.id;
            const savedSrcLang = srcLang;
            retryBtn.addEventListener("click", async () => {
              if (retryBtn.dataset.busy === "1") return;
              retryBtn.dataset.busy = "1";
              retryBtn.disabled = true;
              retryBtn.textContent = R9.busy;
              try {
                const targetRec = (STORE.news || []).find(n => n && n.id === savedRecId);
                if (!targetRec) return;
                const deadlineAt = Date.now() + 13000;
                const sT = String((targetRec.title && targetRec.title[savedSrcLang]) || "").trim();
                const sE = String((targetRec.excerpt && targetRec.excerpt[savedSrcLang]) || sT).trim();
                const sB = String((targetRec.body && targetRec.body[savedSrcLang]) || sE || sT).trim();
                const stillFailed = [];
                for (const fl of failedNewsLangs) {
                  if (Date.now() >= deadlineAt) { stillFailed.push(fl); continue; }
                  let okAll = true;
                  try {
                    const rT = sT ? await translateOneLang(sT, savedSrcLang, fl, deadlineAt) : { ok: true, text: "" };
                    const rE = (sE && sE !== sT) ? await translateOneLang(sE, savedSrcLang, fl, deadlineAt) : rT;
                    const rB = (sB && sB !== sE && sB !== sT) ? await translateOneLang(sB, savedSrcLang, fl, deadlineAt) : (sB === sE ? rE : rT);
                    if (rT && rT.ok && rT.text) targetRec.title[fl] = rT.text; else okAll = false;
                    if (rE && rE.ok && rE.text) targetRec.excerpt[fl] = rE.text; else okAll = false;
                    if (rB && rB.ok && rB.text) targetRec.body[fl] = rB.text; else okAll = false;
                  } catch { okAll = false; }
                  if (!okAll) stillFailed.push(fl);
                }
                saveStore(false, ["news"]);
                if (!stillFailed.length) {
                  st.className = "alert-box alert-success";
                  st.textContent = R9.ok;
                } else {
                  txtEl.textContent = `${R9.btn} (${stillFailed.map(x => x.toUpperCase()).join(", ")})`;
                  retryBtn.disabled = false;
                  retryBtn.textContent = `${R9.btn} (${stillFailed.map(x => x.toUpperCase()).join(", ")})`;
                }
              } finally {
                delete retryBtn.dataset.busy;
              }
            });
            row.appendChild(retryBtn);
          }
          st.appendChild(row);
        }
        if (typeof window.NKS_TOAST === "function" && (warn || !window.NKS_FIREBASE || !window.NKS_FIREBASE.isReady())) {
          window.NKS_TOAST(warn || ("✅ " + tAdm("savedOk")), warn ? "warn" : "success", warn ? 7000 : 4500);
        }
      } catch (err) {
        const stErr = document.getElementById("adm-news-status");
        const errMsg = "⚠️ " + String((err && err.message) || "Save failed");
        if (stErr) {
          stErr.className = "alert-box alert-warn";
          stErr.style.display = "block";
          stErr.textContent = errMsg;
        }
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(errMsg, "warn", 6500);
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = origSaveLabel;
        delete saveBtn.dataset.saving;
        if (typeof syncStickySaveBar === "function") syncStickySaveBar();
      }
    });

    box.querySelectorAll(".adm-edit-news").forEach(btn => {
      btn.addEventListener("click", () => {
        editingNewsId = btn.dataset.id;
        const found = STORE.news.find(n => n.id === editingNewsId);
        newsDraft = loadNewsDraftFromItem(found);
        draftCoverImg = (found && found.image) || "images/mosque-exterior.jpg";
        draftCoverClean = !!(found && found.cleanWatermark);
        draftInlineImgs = found && Array.isArray(found.inlineImages) ? [...found.inlineImages] : [];
        draftInlineCleanFlags = found && Array.isArray(found.inlineCleanFlags)
          ? [...found.inlineCleanFlags]
          : draftInlineImgs.map(() => false);
        draftPdfUrl = (found && found.pdfUrl) || "";
        draftPdfName = (found && found.pdfName) || "";
        newsDraft._mediaLoaded = true;
        renderAdmNews();
        box.scrollTop = 0;
      });
    });

    box.querySelectorAll(".adm-vis-news-chk").forEach(chk => {
      chk.addEventListener("change", () => {
        if (!hasPermission("adm-display")) return;
        const item = (STORE.news || []).find(n => n.id === chk.dataset.id);
        if (item) {
          item.visible = chk.checked;
          logAdminAction("news_vis", item.id);
          saveStore(false, ["news"]);
          notifyQuickSaved();
          const tr = chk.closest("tr");
          if (tr) { tr.style.opacity = chk.checked ? "" : "0.55"; tr.style.background = chk.checked ? "" : "#f8fafc"; }
          renderAdmDisplaySafe();
        }
      });
    });

    bindBulkBar(box, "news", "adm-bulk-news-chk", () => STORE.news || [], (arr) => { STORE.news = arr; }, renderAdmNews, lang);
    box.querySelectorAll(".adm-del-news").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        const origIdx = (STORE.news || []).findIndex(n => n && n.id === btn.dataset.id);
        const removedNews = origIdx >= 0 ? STORE.news[origIdx] : null;
        const removedPhotos = (STORE.gallery && Array.isArray(STORE.gallery.photos))
          ? STORE.gallery.photos.filter(p => p && p.sourceNewsId === btn.dataset.id)
          : [];
        STORE.news = (STORE.news || []).filter(n => n.id !== btn.dataset.id);
        if (removedNews) logPublicationEvent("delete", "news", pickLang(removedNews.title, lang) || removedNews.id, removedNews.id, removedNews.category || "");
        if (STORE.gallery && Array.isArray(STORE.gallery.photos)) {
          STORE.gallery.photos = STORE.gallery.photos.filter(p => !p || p.sourceNewsId !== btn.dataset.id);
        }
        saveStore(false, ["news", "gallery"]);
        renderAdmNews();
        if (removedNews) {
          registerAdminUndo(pickLang(removedNews.title, lang) || removedNews.id, () => {
            STORE.news = STORE.news || [];
            STORE.news.splice(Math.min(origIdx, STORE.news.length), 0, removedNews);
            logPublicationEvent("restore", "news", pickLang(removedNews.title, lang) || removedNews.id, removedNews.id, "undo");
            if (removedPhotos.length) {
              STORE.gallery = STORE.gallery || { photos: [], videos: [] };
              STORE.gallery.photos = [...removedPhotos, ...(STORE.gallery.photos || [])];
            }
            saveStore(false, ["news", "gallery"]);
            renderAdmNews();
          }, () => {
            const orphanUrls = [
              removedNews.coverImage,
              removedNews.pdfUrl,
              ...(Array.isArray(removedNews.inlineImages) ? removedNews.inlineImages : []),
              ...removedPhotos.map(p => p && p.src)
            ].filter(Boolean);
            cleanupOrphanCloudUrls(orphanUrls);
          });
        }
      });
    });
  }

  // ---- TAB 2: NEWS TICKER (Edit + Duration + Auto-Translate across ALL 9 languages) ----
  let editingTickerId = null;

  function renderAdmTicker() {
    const box = document.getElementById("adm-ticker");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.ticker = STORE.ticker || [];
    const editTk = editingTickerId ? STORE.ticker.find(t => t.id === editingTickerId) : null;

    const TK_IMP_I18N = {
      nb: {
        checkbox: "🚨 Viktig kunngjøring (rød vanlig tekst med blinkende effekt)",
        badge: "🚨 Viktig",
        toggleTitle: "Bytt mellom viktig (blinkende rød) og vanlig"
      },
      en: {
        checkbox: "🚨 Important News (regular red text with blinking attention effect)",
        badge: "🚨 Important",
        toggleTitle: "Toggle Important (blinking red) / Normal"
      },
      ar: {
        checkbox: "🚨 خبر هام (خط عادي باللون الأحمر ويظهر بشكل متقطع كالغماز للفت الانتباه)",
        badge: "🚨 خبر هام",
        toggleTitle: "تبديل خبر هام (أحمر متقطع) / عادي"
      },
      ur: {
        checkbox: "🚨 اہم خبر (عام سرخ اور جھلملاتا متن)",
        badge: "🚨 اہم خبر",
        toggleTitle: "اہم (سرخ جھلملاتا) / عام تبدیل کریں"
      },
      fa: {
        checkbox: "🚨 خبر مهم (متن سرخ برجسته و چشمک‌زن)",
        badge: "🚨 خبر مهم",
        toggleTitle: "تغییر وضعیت مهم / عادی"
      },
      ps: {
        checkbox: "🚨 مهم خبر (سور ځلیدونکی متن)",
        badge: "🚨 مهم خبر",
        toggleTitle: "د مهم / عادي حالت بدلول"
      },
      so: {
        checkbox: "🚨 War muhiim ah (guduud caadi ah oo libiqsanaya)",
        badge: "🚨 Muhiim",
        toggleTitle: "U beddel muhiim / caadi"
      },
      tr: {
        checkbox: "🚨 Önemli Duyuru (normal kırmızı, yanıp sönen dikkat çekici metin)",
        badge: "🚨 Önemli",
        toggleTitle: "Önemli (yanıp sönen kırmızı) / Normal değiştir"
      },
      ku: {
        checkbox: "🚨 Nûçeya Girîng (sor a asayî û bi çirûskê)",
        badge: "🚨 Girîng",
        toggleTitle: "Girîng / Asayî biguherîne"
      }
    };
    const tkImp = TK_IMP_I18N[lang] || TK_IMP_I18N.nb;

    const rows = STORE.ticker.map(tk => `
      <tr class="${tk.important ? "adm-row-imp" : ""}">
        <td class="adm-u-235">
          ${tk.important ? `<span class="adm-u-378">${escapeHtml(tkImp.badge)}</span>` : ""}
          <span class="${tk.important ? "adm-imp-txt" : ""}">${escapeHtml(pickLang(tk.text, lang))}</span>
        </td>
        <td>${escapeHtml(tk.startDate || "—")} → ${escapeHtml(tk.endDate || "—")}</td>
        <td class="adm-u-020">${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-tk-chk" data-id="${tk.id}" ${tk.active ? "checked" : ""} title="👁️" />` : (tk.active ? "✅" : "⏸️")}</td>
        <td class="adm-u-017">
          <button type="button" class="btn ${tk.important ? "btn-danger" : "btn-outline"} btn-sm adm-imp-tk" data-id="${tk.id}" title="${escapeHtml(tkImp.toggleTitle)}">🚨</button>
          <button type="button" class="btn btn-outline btn-sm adm-mv-tk" data-id="${tk.id}" data-dir="-1" title="↑" aria-label="Up">↑</button><button type="button" class="btn btn-outline btn-sm adm-mv-tk" data-id="${tk.id}" data-dir="1" title="↓" aria-label="Down">↓</button><button type="button" class="btn btn-outline btn-sm adm-edit-tk" data-id="${tk.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-outline btn-sm adm-toggle-tk" data-id="${tk.id}">${tk.active ? "⏸️" : "▶️"}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-tk" data-id="${tk.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const langFields = LANGS.map(l => {
      const val = editTk ? ((editTk.text && editTk.text[l]) || "") : "";
      return `
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblTickerText"))} (${l.toUpperCase()})</label>
          <input type="text" class="form-control adm-tk-txt" data-lang="${l}" value="${escapeHtml(val)}" />
        </div>`;
    }).join("");

    const TK_BTN_I18N = {
      nb: { saveEdit: "💾 Lagre endring i stripe", cancel: "Avbryt / Ny" },
      en: { saveEdit: "💾 Save Ticker Changes", cancel: "Cancel / New" },
      ar: { saveEdit: "💾 حفظ تعديل الخبر في الشريط", cancel: "إلغاء التعديل / خبر جديد" },
      ur: { saveEdit: "💾 ٹکر تبدیلی محفوظ کریں", cancel: "منسوخ / نیا" },
      fa: { saveEdit: "💾 ذخیره ویرایش نوار اخبار", cancel: "انصراف / جدید" },
      ps: { saveEdit: "💾 د خبرونو پټۍ بدلون ثبتول", cancel: "لغوه / نوی" },
      so: { saveEdit: "💾 Kaydi isbeddelka", cancel: "Jooji / Cusub" },
      tr: { saveEdit: "💾 Bant Değişikliğini Kaydet", cancel: "İptal / Yeni" },
      ku: { saveEdit: "💾 Guhertinê tomar bike", cancel: "Betal / Nû" }
    };
    const tkBtn = TK_BTN_I18N[lang] || TK_BTN_I18N.nb;
    const saveLbl = editTk ? tkBtn.saveEdit : tMain("btnSave");
    const cancelLbl = tkBtn.cancel;

    box.innerHTML = `
      <div class="adm-u-033">
        <h4 class="adm-u-166">${escapeHtml(tAdm("tickerHead"))}${editTk ? ` — ✏️ ${escapeHtml(pickLang(editTk.text, lang))}` : ""}</h4>
        <div class="adm-u-196">
          <label class="adm-empty-only-lbl"><input type="checkbox" id="adm-tk-empty-only" checked /> <span>${escapeHtml(TRANS_EMPTY_ONLY_9[lang] || TRANS_EMPTY_ONLY_9.nb)}</span></label><button type="button" class="btn btn-gold btn-sm" id="adm-tk-autotrans">${escapeHtml(tAdm("autoTransBtn"))}</button>
          ${editTk ? `<button type="button" class="btn btn-outline btn-sm" id="adm-tk-cancel">${escapeHtml(cancelLbl)}</button>` : ""}
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblStartDate"))}</label>
          <input type="date" id="adm-tk-start" class="form-control" value="${escapeHtml((editTk && editTk.startDate) || getHarstadTodayISO())}" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblEndDate"))}</label>
          <input type="date" id="adm-tk-end" class="form-control" value="${escapeHtml((editTk && editTk.endDate) || "2027-12-31")}" />
        </div>
      </div>
      <label class="adm-u-379">
        <input type="checkbox" id="adm-tk-important" ${editTk && editTk.important ? "checked" : ""} class="adm-u-380" />
        <span>${escapeHtml(tkImp.checkbox)}</span>
      </label>
      <div class="form-grid-2">${langFields}</div>
      <div id="adm-tk-status" class="alert-box alert-success adm-u-008"></div>
      <button type="button" class="btn btn-primary" id="adm-tk-add">${escapeHtml(saveLbl)}</button>

      <div class="table-responsive adm-u-381">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(tAdm("lblTickerText"))}</th><th>${escapeHtml(tAdm("lblStartDate"))} / ${escapeHtml(tAdm("lblEndDate"))}</th><th>${escapeHtml(tAdm("lblActive"))}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    const cancelBtn = document.getElementById("adm-tk-cancel");
    if (cancelBtn) cancelBtn.addEventListener("click", () => {
      editingTickerId = null;
      renderAdmTicker();
    });

    const origTkText = {};
    LANGS.forEach(l => {
      origTkText[l] = editTk ? String((editTk.text && editTk.text[l]) || "").trim() : "";
    });

    const autoBtn = document.getElementById("adm-tk-autotrans");
    if (autoBtn) autoBtn.addEventListener("click", async () => {
      if (autoBtn.dataset.busy === "1") return;
      const src = box.querySelector(`.adm-tk-txt[data-lang="${lang}"]`).value.trim();
      if (!src) return;
      const st = document.getElementById("adm-tk-status");
      autoBtn.dataset.busy = "1";
      autoBtn.disabled = true;
      try {
        resetTranslateReport();
        const trMap = await runResilientTranslateBatch([{ key: "tx", text: src, needed: true }], lang, st, lang, { allowSkip: false, maxTotalMs: 13000 });
        const tr = trMap.tx;
        const onlyEmptyTk = !!(document.getElementById("adm-tk-empty-only") && document.getElementById("adm-tk-empty-only").checked);
        LANGS.forEach(l => {
          if (l === lang) return;
          const inp = box.querySelector(`.adm-tk-txt[data-lang="${l}"]`);
          if (inp && tr && (!onlyEmptyTk || !inp.value.trim())) inp.value = tr[l];
        });
        const warn = formatTranslateWarning(lang);
        if (st) {
          st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
          st.style.display = "block";
          st.textContent = warn || tAdm("transDone");
        }
      } catch (err) {
        if (st) { st.className = "alert-box alert-warn"; st.style.display = "block"; st.textContent = "⚠️ " + String((err && err.message) || "Translation error"); }
      } finally {
        autoBtn.disabled = false;
        delete autoBtn.dataset.busy;
      }
    });

    const addBtn = document.getElementById("adm-tk-add");
    if (addBtn) addBtn.addEventListener("click", async () => {
      if (addBtn.dataset.saving === "1") return;
      const curVal = box.querySelector(`.adm-tk-txt[data-lang="${lang}"]`).value.trim();
      const srcLang = curVal ? lang : (LANGS.find(l => box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim()) || lang);
      const srcVal = box.querySelector(`.adm-tk-txt[data-lang="${srcLang}"]`).value.trim();
      if (!srcVal) return;

      const origLbl = addBtn.textContent;
      addBtn.dataset.saving = "1";
      addBtn.disabled = true;
      try {
        const srcChanged = !!editTk && srcVal !== origTkText[srcLang];
        const anyEmpty = LANGS.some(l => l !== srcLang && !box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim());

        resetTranslateReport();
        const stPre = document.getElementById("adm-tk-status");
        const needTk = (srcChanged || anyEmpty);
        if (needTk) addBtn.textContent = "⏳ " + tAdm("translating");
        const trMap = await runResilientTranslateBatch([{ key: "tx", text: srcVal, needed: needTk }], srcLang, stPre, lang, { allowSkip: true, maxTotalMs: 13000 });
        const autoMap = trMap.tx || null;

        const textObj = {};
        LANGS.forEach(l => {
          const v = box.querySelector(`.adm-tk-txt[data-lang="${l}"]`).value.trim();
          if (l === srcLang) {
            textObj[l] = srcVal;
          } else {
            const manEdited = !!editTk && v && v !== origTkText[l];
            textObj[l] = manEdited ? v : ((srcChanged || !v) && autoMap ? autoMap[l] : (v || srcVal));
          }
        });

        const warn = formatTranslateWarning(lang);
        const startDate = document.getElementById("adm-tk-start").value;
        const endDate = document.getElementById("adm-tk-end").value;
        const important = !!(document.getElementById("adm-tk-important") && document.getElementById("adm-tk-important").checked);

        if (editingTickerId) {
          const idx = STORE.ticker.findIndex(t => t.id === editingTickerId);
          if (idx >= 0) {
            STORE.ticker[idx] = { ...STORE.ticker[idx], startDate, endDate, important, text: textObj };
            try { logPublicationEvent("edit", "ticker", pickLang(textObj, lang) || editingTickerId, editingTickerId, important ? "important" : ""); } catch {}
          }
          editingTickerId = null;
        } else {
          const newTkId = "tk_" + Date.now();
          STORE.ticker.unshift({
            id: newTkId,
            active: true,
            important,
            startDate,
            endDate,
            text: textObj
          });
          try { logPublicationEvent("add", "ticker", pickLang(textObj, lang) || newTkId, newTkId, important ? "important" : ""); } catch {}
        }
        saveStore(false, ["ticker"]);
        renderAdmTicker();
        const st = document.getElementById("adm-tk-status");
        if (st) {
          st.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
          st.style.display = "block";
          st.textContent = warn || ("✅ " + tAdm("savedOk"));
        }
      } catch (err) {
        const stErr = document.getElementById("adm-tk-status");
        if (stErr) { stErr.className = "alert-box alert-warn"; stErr.style.display = "block"; stErr.textContent = "⚠️ " + String((err && err.message) || "Save failed"); }
      } finally {
        addBtn.disabled = false;
        addBtn.textContent = origLbl;
        delete addBtn.dataset.saving;
      }
    });

    box.querySelectorAll(".adm-imp-tk").forEach(b => b.addEventListener("click", () => {
      const item = STORE.ticker.find(t => t.id === b.dataset.id);
      if (item) { item.important = !item.important; logAdminAction("ticker_important", item.id); saveStore(false, ["ticker"]); notifyQuickSaved(); renderAdmTicker(); }
    }));

    box.querySelectorAll(".adm-edit-tk").forEach(b => b.addEventListener("click", () => {
      editingTickerId = b.dataset.id;
      renderAdmTicker();
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-vis-tk-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const item = STORE.ticker.find(t => t.id === chk.dataset.id);
      if (item) { item.active = chk.checked; logAdminAction("ticker_vis", item.id); saveStore(false, ["ticker"]); notifyQuickSaved(); renderAdmTicker(); renderAdmDisplaySafe(); }
    }));

    box.querySelectorAll(".adm-toggle-tk").forEach(b => b.addEventListener("click", () => {
      const item = STORE.ticker.find(t => t.id === b.dataset.id);
      if (item) { item.active = !item.active; logAdminAction("ticker_toggle", item.id); saveStore(false, ["ticker"]); notifyQuickSaved(); renderAdmTicker(); }
    }));

    box.querySelectorAll(".adm-mv-tk").forEach(btn => btn.addEventListener("click", () => {
      const idx = (STORE.ticker || []).findIndex(t => t && t.id === btn.dataset.id);
      const sw = idx + (Number(btn.dataset.dir) || 0);
      if (idx < 0 || sw < 0 || sw >= STORE.ticker.length) return;
      const tmp = STORE.ticker[idx]; STORE.ticker[idx] = STORE.ticker[sw]; STORE.ticker[sw] = tmp;
      saveStore(false, ["ticker"]);
      renderAdmTicker();
      if (typeof window.NKS_REFRESH_ALL === "function") window.NKS_REFRESH_ALL();
    }));
    box.querySelectorAll(".adm-del-tk").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.ticker || []).findIndex(t => t && t.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.ticker[origIdx] : null;
      if (editingTickerId === b.dataset.id) editingTickerId = null;
      STORE.ticker = (STORE.ticker || []).filter(t => t.id !== b.dataset.id);
      if (removed) logPublicationEvent("delete", "ticker", pickLang(removed.text, lang) || removed.id, removed.id, "");
      logAdminAction("ticker_delete", b.dataset.id);
      saveStore(false, ["ticker"]);
      notifyQuickSaved();
      renderAdmTicker();
      if (removed) {
        registerAdminUndo(pickLang(removed.text, lang) || removed.id, () => {
          STORE.ticker = STORE.ticker || [];
          STORE.ticker.splice(Math.min(origIdx, STORE.ticker.length), 0, removed);
          logPublicationEvent("restore", "ticker", pickLang(removed.text, lang) || removed.id, removed.id, "undo");
          saveStore(false, ["ticker"]); renderAdmTicker();
        });
      }
    }));
  }

  // ---- TAB 3: QURAN SCHOOL & KNIGHT OF THE MONTH ("فارس الشهر") + ARCHIVE EDIT/DELETE ----

  const ADM_GAL_UI = {
    nb: {
      toggleVis: "Vis eller skjul i offentlig galleri",
      restoreBtn: "Gjenopprett standardbilder og synk nyhetsbilder",
      restoredOk: "Bildealbumet er oppdatert og synkronisert ({n} bilder).",
      delLabel: "Slett bilde"
    },
    en: {
      toggleVis: "Show or hide in public gallery",
      restoreBtn: "Restore default photos & sync news photos",
      restoredOk: "Photo album restored and synced ({n} photos).",
      delLabel: "Delete photo"
    },
    ar: {
      toggleVis: "إظهار أو إخفاء في الألبوم العام",
      restoreBtn: "استعادة الصور الافتراضية ومزامنة صور الأخبار",
      restoredOk: "تم تحديث ومزامنة ألبوم الصور بنجاح ({n} صورة).",
      delLabel: "حذف الصورة"
    },
    so: {
      toggleVis: "Muuji ama qari gudaha sawirrada dadweynaha",
      restoreBtn: "Soo celi sawirrada caadiga ah & isku xir wararka",
      restoredOk: "Albuumka sawirrada waa la cusboonaysiiyay ({n} sawir).",
      delLabel: "Tirtir sawirka"
    },
    tr: {
      toggleVis: "Genel galeride göster veya gizle",
      restoreBtn: "Varsayılan fotoğrafları geri yükle ve haberleri eşitle",
      restoredOk: "Fotoğraf albümü güncellendi ve eşitlendi ({n} fotoğraf).",
      delLabel: "Fotoğrafı sil"
    },
    ku: {
      toggleVis: "Di galeriya giştî de nîşan bide an veşêre",
      restoreBtn: "Wêneyên bingehîn vegerîne û wêneyên nûçeyan hevrêz bike",
      restoredOk: "Albûma wêneyan hate nûkirin û hevrêzkirin ({n} wêne).",
      delLabel: "Wêneyê jê bibe"
    },
    ur: {
      toggleVis: "عوامی گیلری میں دکھائیں یا چھپائیں",
      restoreBtn: "بنیادی تصاویر بحال کریں اور خبروں کی تصاویر ہم آہنگ کریں",
      restoredOk: "فوٹو البم کامیابی سے اپ ڈیٹ اور ہم آہنگ ہو گیا ({n} تصاویر)۔",
      delLabel: "تصویر حذف کریں"
    },
    fa: {
      toggleVis: "نمایش یا پنهان‌کردن در گالری عمومی",
      restoreBtn: "بازیابی تصاویر پیش‌فرض و همگام‌سازی تصاویر اخبار",
      restoredOk: "آلبوم تصاویر با موفقیت به‌روزرسانی و همگام‌سازی شد ({n} تصویر).",
      delLabel: "حذف تصویر"
    },
    ps: {
      toggleVis: "په عامه ګالري کې ښکاره یا پټ کړئ",
      restoreBtn: "بنسټیز انځورونه بېرته راوړئ او د خبرونو انځورونه همغږي کړئ",
      restoredOk: "د انځورونو البوم تازه او همغږی شو ({n} انځورونه).",
      delLabel: "انځور ړنګ کړئ"
    }
  };

  let editingGalleryPhotoId = null;

  function renderAdmGallery() {
    const box = document.getElementById("adm-gallery");
    if (!box) return;
    const lang = getLang();
    const gL = ADM_GAL_UI[lang] || ADM_GAL_UI.nb;
    STORE.gallery = STORE.gallery || { photos: [], videos: [] };
    STORE.gallery.photos = Array.isArray(STORE.gallery.photos) ? STORE.gallery.photos : [];
    STORE.gallery.videos = Array.isArray(STORE.gallery.videos) ? STORE.gallery.videos : [];

    const galCats = [
      ["eid", tMain("galEid")], ["ramadan", tMain("galRamadan")], ["quran", tMain("galQuran")],
      ["women", tMain("galWomen")], ["general", tMain("galGeneral")], ["social", tMain("galSocial")]
    ];
    const catOpts = galCats.map(([k, lbl]) => `<option value="${k}">${escapeHtml(lbl)}</option>`).join("");

    const GAL_PLUS_9 = {
      nb: { cleanBtn: "🧹 Rydd duplikater & gamle plassholdere", cleanDone: (f, t) => `✅ Galleriet ble ryddet (${f} rettelser, ${t} bilder igjen) og synkronisert!`, autoNews: "📰 Inkluder synlige nyhetsbilder automatisk", linkedHidden: "Skjult nyhet", linkedNews: "Fra nyhet", editHead: "✏️ Rediger bilde i galleriet", btnSaveEd: "💾 Lagre bildeendring", btnCancel: "Avbryt" },
      en: { cleanBtn: "🧹 Clean Duplicates & Old Placeholders", cleanDone: (f, t) => `✅ Gallery cleaned (${f} fixes, ${t} photos kept) & synced!`, autoNews: "📰 Auto-include visible news photos", linkedHidden: "Hidden news", linkedNews: "From news", editHead: "✏️ Edit Gallery Photo", btnSaveEd: "💾 Save Photo Changes", btnCancel: "Cancel" },
      ar: { cleanBtn: "🧹 تنظيف المكرر والصور القديمة ومزامنة الأخبار", cleanDone: (f, t) => `✅ تم تنظيف المعرض بنجاح (${f} إصلاحات، وبقي ${t} صورة منظّمة) ومزامنته سحابياً!`, autoNews: "📰 تضمين صور الأخبار الظاهرة تلقائياً في المعرض", linkedHidden: "خبر مخفي", linkedNews: "من الأخبار", editHead: "✏️ تعديل الصورة والتعليق والتصنيف", btnSaveEd: "💾 حفظ تعديل الصورة", btnCancel: "إلغاء" },
      so: { cleanBtn: "🧹 Nadiifi Nuqullada & Sawirradii Hore", cleanDone: (f, t) => `✅ Waa la nadiifiyay (${f} hagaajin, ${t} sawir)!`, autoNews: "📰 Ku dar sawirrada wararka muuqda", linkedHidden: "War qarsoon", linkedNews: "Ka timid war", editHead: "✏️ Wax ka beddel sawirka", btnSaveEd: "💾 Kaydi sawirka", btnCancel: "Jooji" },
      tr: { cleanBtn: "🧹 Yinelenenleri & Eski Görselleri Temizle", cleanDone: (f, t) => `✅ Galeri temizlendi (${f} düzeltme, ${t} fotoğraf) ve eşitlendi!`, autoNews: "📰 Görünür haber fotoğraflarını otomatik dahil et", linkedHidden: "Gizli haber", linkedNews: "Haberden", editHead: "✏️ Galeri Fotoğrafını Düzenle", btnSaveEd: "💾 Fotoğrafı Kaydet", btnCancel: "İptal" },
      ku: { cleanBtn: "🧹 Dubarekirin û Wêneyên Kevn Paqij bike", cleanDone: (f, t) => `✅ Galerî hat paqijkirin (${f} sererastkirin, ${t} wêne)!`, autoNews: "📰 Wêneyên nûçeyên xuya bixweber tevlî bike", linkedHidden: "Nûçeya veşartî", linkedNews: "Ji nûçeyê", editHead: "✏️ Wêneyê Galeriyê Biguherîne", btnSaveEd: "💾 Guhertinê Tomar bike", btnCancel: "Betal" },
      ur: { cleanBtn: "🧹 ڈپلیکیٹ اور پرانی تصاویر صاف کریں", cleanDone: (f, t) => `✅ گیلری صاف کر دی گئی (${f} اصلاحات، ${t} تصاویر) اور کلاؤڈ پر محفوظ!`, autoNews: "📰 ظاہر خبروں کی تصاویر خودکار شامل کریں", linkedHidden: "مخفی خبر", linkedNews: "خبر سے", editHead: "✏️ تصویر اور کیپشن میں ترمیم کریں", btnSaveEd: "💾 تبدیلی محفوظ کریں", btnCancel: "منسوخ" },
      fa: { cleanBtn: "🧹 پاک‌سازی موارد تکراری و تصاویر قدیمی", cleanDone: (f, t) => `✅ گالری پاک‌سازی شد (${f} اصلاح، ${t} تصویر) و همگام گردید!`, autoNews: "📰 افزودن خودکار تصاویر اخبار فعال", linkedHidden: "خبر مخفی", linkedNews: "از اخبار", editHead: "✏️ ویرایش تصویر گالری", btnSaveEd: "💾 ذخیره تغییر تصویر", btnCancel: "انصراف" },
      ps: { cleanBtn: "🧹 تکراري او زاړه انځورونه پاک کړئ", cleanDone: (f, t) => `✅ ګالري پاکه شوه (${f} سمونې، ${t} انځورونه)!`, autoNews: "📰 د فعالو خبرونو انځورونه اتومات شامل کړئ", linkedHidden: "پټ خبر", linkedNews: "له خبر څخه", editHead: "✏️ د ګالري انځور سمول", btnSaveEd: "💾 بدلون ثبت کړئ", btnCancel: "لغوه" }
    };
    const GP = GAL_PLUS_9[lang] || GAL_PLUS_9.nb;
    const galVis = STORE.visibility = mergeVisibility(STORE.visibility);
    const newsMapGal = new Map((STORE.news || []).filter(Boolean).map(n => [n.id, n]));
    const editP = editingGalleryPhotoId ? (STORE.gallery.photos || []).find(p => p && p.id === editingGalleryPhotoId) : null;
    const photosArr = STORE.gallery.photos || [];

    const photoCards = photosArr.map((p, pIdx) => {
      const cap = pickLang(p.caption, lang) || "Nor Kultursenter";
      const linkedN = p.sourceNewsId ? newsMapGal.get(p.sourceNewsId) : null;
      const isHiddenByNews = Boolean(p.sourceNewsId && (!linkedN || linkedN.visible === false || linkedN.status === "draft"));
      const srcBadge = p.sourceNewsId
        ? `<span class="adm-gal-tag ${isHiddenByNews ? "is-hidden" : ""}">${escapeHtml(isHiddenByNews ? GP.linkedHidden : GP.linkedNews)}</span>`
        : "";
      return `
      <div class="gallery-card ${(p.visible === false || isHiddenByNews) ? "adm-gal-dim" : ""} ${editingGalleryPhotoId === p.id ? "adm-gal-editing" : ""}">
        <div class="gallery-media-wrap">
          <img src="${escapeHtml(safeMediaUrl(p.src, "images/logo-main.png?v=12.82"))}" loading="lazy" width="400" height="260" alt="${escapeHtml(cap)}" />
          ${watermarkImgHtml(p.src, p.cleanWatermark)}
        </div>
        <div class="gallery-caption adm-u-382">
          <div class="adm-u-383">
            <span class="adm-u-384">
              <input type="checkbox" class="adm-bulk-gal-chk adm-search-ignore" data-bulk-id="${escapeHtml(p.id)}" aria-label="Select" /> ${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-ph-chk" data-id="${escapeHtml(p.id)}" ${p.visible !== false ? "checked" : ""} title="${escapeHtml(gL.toggleVis)}" aria-label="${escapeHtml(gL.toggleVis)}" />` : ""}
              <span>${escapeHtml(cap)}</span>
              ${srcBadge}
            </span>
          </div>
          <div class="adm-u-385">
            <div class="adm-u-386">
              <button type="button" class="btn btn-outline btn-sm adm-mv-ph adm-u-319" data-idx="${pIdx}" data-dir="-1" ${pIdx === 0 ? "disabled" : ""}>▲</button>
              <button type="button" class="btn btn-outline btn-sm adm-mv-ph adm-u-319" data-idx="${pIdx}" data-dir="1" ${pIdx === photosArr.length - 1 ? "disabled" : ""}>▼</button>
              <button type="button" class="btn btn-outline btn-sm adm-edit-ph adm-u-387" data-id="${escapeHtml(p.id)}">✏️</button>
            </div>
            <button type="button" class="btn btn-danger btn-sm adm-del-photo adm-u-388" data-id="${escapeHtml(p.id)}" aria-label="${escapeHtml(gL.delLabel)}">&times;</button>
          </div>
        </div>
      </div>`;
    }).join("");

    const videoRows = (STORE.gallery.videos || []).map(v => `
      <tr class="${v.visible === false ? "adm-row-dim" : ""}">
        <td class="adm-u-200">${hasPermission("adm-display") ? `<input type="checkbox" class="adm-vis-chk adm-vis-vid-chk adm-u-018" data-id="${escapeHtml(v.id)}" ${v.visible !== false ? "checked" : ""} title="${escapeHtml(gL.toggleVis)}" aria-label="${escapeHtml(gL.toggleVis)}" />` : ""}${escapeHtml(pickLang(v.title, lang))}</td>
        <td>${escapeHtml(v.category)}</td>
        <td class="adm-u-389" dir="ltr">${escapeHtml(v.url)}</td>
        <td><button type="button" class="btn btn-danger btn-sm adm-del-video" data-id="${escapeHtml(v.id)}">${escapeHtml(tMain("btnDelete"))}</button></td>
      </tr>
    `).join("");

    box.innerHTML = `
      <div class="form-grid-2">
        <div class="adm-u-390">
          <h4 class="adm-u-391"><img src="images/icon-gallery.png?v=12.82" class="nks-ico-inline" alt="" width="20" height="20" loading="lazy" /><span>${escapeHtml(tAdm("galleryPhotoHead"))}</span></h4>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCat"))}</label>
            <select id="adm-gal-cat" class="form-control">${catOpts}</select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCaption"))} (${lang.toUpperCase()})</label>
            <input type="text" id="adm-gal-cap" class="form-control" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblPhoto"))}</label>
            <input type="file" id="adm-gal-file" accept="image/*" class="form-control" />
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="adm-gal-add-photo">${escapeHtml(tAdm("btnAddPhoto"))}</button>
        </div>

        <div class="adm-u-392">
          <h4 class="adm-u-391"><img src="images/icon-gallery.png?v=12.82" class="nks-ico-inline" alt="" width="20" height="20" loading="lazy" /><span>${escapeHtml(tAdm("galleryVideoHead"))}</span></h4>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCat"))}</label>
            <select id="adm-vid-cat" class="form-control">${catOpts}</select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblCaption"))} (${lang.toUpperCase()})</label>
            <input type="text" id="adm-vid-title" class="form-control" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblVideoUrl"))}</label>
            <input type="url" id="adm-vid-url" class="form-control" placeholder="https://www.youtube.com/watch?v=..." dir="ltr" />
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="adm-gal-add-video">${escapeHtml(tAdm("btnAddVideo"))}</button>
        </div>
      </div>

      ${editP ? `
        <div class="adm-u-393">
          <div class="adm-u-256">
            <strong class="adm-u-257">${escapeHtml(GP.editHead)}</strong>
            <button type="button" class="btn btn-outline btn-sm" id="adm-gal-ed-cancel">${escapeHtml(GP.btnCancel)}</button>
          </div>
          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(tAdm("lblCat"))}</label>
              <select id="adm-gal-ed-cat" class="form-control">${galCats.map(([k, lbl]) => `<option value="${k}" ${editP.category === k ? "selected" : ""}>${escapeHtml(lbl)}</option>`).join("")}</select>
            </div>
            <div class="form-group"><label>${escapeHtml(tAdm("lblCaption"))} (${lang.toUpperCase()})</label>
              <input type="text" id="adm-gal-ed-cap" class="form-control" value="${escapeHtml(pickLang(editP.caption, lang))}" />
            </div>
          </div>
          <div class="form-group"><label>${escapeHtml(tAdm("lblPhoto"))}</label>
            <input type="file" id="adm-gal-ed-file" accept="image/*" class="form-control" />
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="adm-gal-ed-save">${escapeHtml(GP.btnSaveEd)}</button>
        </div>` : ""}

      <div class="adm-u-394">
        <div class="adm-u-395">
          <h4 class="adm-u-085">${escapeHtml(tMain("tabPhotos"))} (${(STORE.gallery.photos || []).length})</h4>
          ${hasPermission("adm-display") ? `<label class="adm-u-396"><input type="checkbox" id="adm-gal-auto-news-chk" ${galVis.autoGalleryNews !== false ? "checked" : ""} /> <span>${escapeHtml(GP.autoNews)}</span></label>` : ""}
        </div>
        <div class="adm-u-045">
          <button type="button" class="btn btn-gold btn-sm" id="adm-gal-cleanup-btn">${escapeHtml(GP.cleanBtn)}</button>
          <button type="button" class="btn btn-outline btn-sm adm-u-025" id="adm-gal-restore-btn">
            <img src="images/icon-gallery.png?v=12.82" class="nks-ico-inline" alt="" width="16" height="16" loading="lazy" />
            <span>${escapeHtml(gL.restoreBtn)}</span>
          </button>
        </div>
      </div>
      <div id="adm-gal-status" class="adm-u-397"></div>
      ${buildBulkBarHtml("gallery", lang)}
      <div class="gallery-grid">${photoCards}</div>
      ${buildMediaManagerHtml(lang)}

      <h4 class="adm-u-398">${escapeHtml(tMain("tabVideos"))} (${(STORE.gallery.videos || []).length})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>${escapeHtml(tAdm("lblTitle"))}</th><th>${escapeHtml(tAdm("lblCat"))}</th><th>URL</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${videoRows}</tbody>
        </table>
      </div>
    `;

    let pendingGalImg = "";
    document.getElementById("adm-gal-file").addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], async (d) => { pendingGalImg = await uploadMediaToCloudOrKeep(d, "gallery", "photo.webp"); });
    });

    document.getElementById("adm-gal-add-photo").addEventListener("click", async () => {
      if (!pendingGalImg) return;
      const cap = document.getElementById("adm-gal-cap").value.trim() || "Nor Kultursenter";
      resetTranslateReport();
      const trCap = await autoTranslateToAllLangs(cap, lang);
      const galWarn = formatTranslateWarning(lang);
      delete STORE.gallery._userClearedPhotos;
      const newPhId = "g_" + Date.now();
      STORE.gallery.photos.unshift({
        id: newPhId,
        category: normalizeGalleryCategory(document.getElementById("adm-gal-cat").value),
        src: pendingGalImg,
        cleanWatermark: true,
        visible: true,
        caption: trCap
      });
      logPublicationEvent("add", "gallery", cap || newPhId, newPhId, "photo");
      saveStore(false, ["gallery"]);
      renderAdmGallery();
      renderAdmDisplaySafe();
      if (galWarn) alert(galWarn);
    });

    const restoreBtn = document.getElementById("adm-gal-restore-btn");
    if (restoreBtn) {
      restoreBtn.addEventListener("click", () => {
        const total = restoreDefaultGalleryPhotos();
        renderAdmGallery();
        renderAdmDisplaySafe();
        const stEl = document.getElementById("adm-gal-status");
        if (stEl) stEl.textContent = gL.restoredOk.replace("{n}", String(total));
      });
    }

    document.getElementById("adm-gal-add-video").addEventListener("click", async () => {
      let url = document.getElementById("adm-vid-url").value.trim();
      const title = document.getElementById("adm-vid-title").value.trim() || "Video";
      if (!url) return;
      // Convert standard YouTube watch URL to embed URL automatically
      const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
      if (ytMatch) url = `https://www.youtube.com/embed/${ytMatch[1]}`;
      resetTranslateReport();
      const trTitle = await autoTranslateToAllLangs(title, lang);
      const vidWarn = formatTranslateWarning(lang);
      delete STORE.gallery._userClearedVideos;
      STORE.gallery.videos.unshift({
        id: "v_" + Date.now(),
        category: normalizeGalleryCategory(document.getElementById("adm-vid-cat").value),
        url,
        visible: true,
        title: trTitle
      });
      saveStore(false, ["gallery"]);
      renderAdmGallery();
      renderAdmDisplaySafe();
      if (vidWarn) alert(vidWarn);
    });

    box.querySelectorAll(".adm-vis-ph-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.gallery.photos || []).find(p => p.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; logAdminAction("gallery_vis", it.id); saveStore(false, ["gallery"]); notifyQuickSaved(); renderAdmDisplaySafe(); }
    }));
    box.querySelectorAll(".adm-vis-vid-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.gallery.videos || []).find(v => v.id === chk.dataset.id);
      if (it) { it.visible = chk.checked; logAdminAction("gallery_vis", it.id); saveStore(false, ["gallery"]); notifyQuickSaved(); renderAdmDisplaySafe(); }
    }));

    const autoNewsChk = document.getElementById("adm-gal-auto-news-chk");
    if (autoNewsChk) autoNewsChk.addEventListener("change", () => {
      STORE.visibility = mergeVisibility(STORE.visibility);
      STORE.visibility.autoGalleryNews = autoNewsChk.checked;
      logAdminAction("gallery_auto_news", String(autoNewsChk.checked));
      saveStore(false, ["visibility"]);
      notifyQuickSaved();
      renderAdmDisplaySafe();
    });
    bindBulkBar(box, "gallery", "adm-bulk-gal-chk", () => (STORE.gallery && STORE.gallery.photos) || [], (arr) => { STORE.gallery = STORE.gallery || {}; STORE.gallery.photos = arr; }, renderAdmGallery, lang);
    bindMediaManagerEvents(lang, renderAdmGallery);
    const cleanGalBtn = document.getElementById("adm-gal-cleanup-btn");
    if (cleanGalBtn) cleanGalBtn.addEventListener("click", () => {
      const r = typeof cleanupGallerySmart === "function" ? cleanupGallerySmart() : { fixed: 0, total: (STORE.gallery.photos || []).length };
      renderAdmGallery();
      renderAdmDisplaySafe();
      const stEl = document.getElementById("adm-gal-status");
      const msg = GP.cleanDone(r.fixed, r.total);
      if (stEl) stEl.textContent = msg;
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(msg, "success", 5000);
    });
    let pendingEditGalImg = "";
    const edFileInp = document.getElementById("adm-gal-ed-file");
    if (edFileInp) edFileInp.addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], async (d) => { pendingEditGalImg = await uploadMediaToCloudOrKeep(d, "gallery", "photo.webp"); });
    });
    const edCancel = document.getElementById("adm-gal-ed-cancel");
    if (edCancel) edCancel.addEventListener("click", () => { editingGalleryPhotoId = null; renderAdmGallery(); });
    const edSave = document.getElementById("adm-gal-ed-save");
    if (edSave && editP) edSave.addEventListener("click", async () => {
      const newCap = (document.getElementById("adm-gal-ed-cap").value || "").trim();
      const newCat = normalizeGalleryCategory(document.getElementById("adm-gal-ed-cat").value);
      let trCap = editP.caption || {};
      if (newCap && newCap !== pickLang(editP.caption, lang)) {
        resetTranslateReport();
        trCap = { ...trCap, ...(await autoTranslateToAllLangs(newCap, lang)), [lang]: newCap };
      }
      const idx = (STORE.gallery.photos || []).findIndex(p => p && p.id === editP.id);
      if (idx >= 0) {
        STORE.gallery.photos[idx] = { ...STORE.gallery.photos[idx], category: newCat, caption: trCap, src: pendingEditGalImg || STORE.gallery.photos[idx].src };
      }
      editingGalleryPhotoId = null;
      logAdminAction("gallery_edit", editP.id);
      logPublicationEvent("edit", "gallery", newCap || pickLang(trCap, lang) || editP.id, editP.id, "photo");
      saveStore(false, ["gallery"]);
      notifyQuickSaved();
      renderAdmGallery();
      renderAdmDisplaySafe();
    });
    box.querySelectorAll(".adm-edit-ph").forEach(b => b.addEventListener("click", () => { editingGalleryPhotoId = b.dataset.id; renderAdmGallery(); }));
    box.querySelectorAll(".adm-mv-ph").forEach(b => b.addEventListener("click", () => {
      const idx = Number(b.dataset.idx);
      const dir = Number(b.dataset.dir);
      const arr = STORE.gallery.photos || [];
      const to = idx + dir;
      if (to < 0 || to >= arr.length) return;
      const tmp = arr[idx]; arr[idx] = arr[to]; arr[to] = tmp;
      logAdminAction("gallery_reorder", `${idx}->${to}`);
      saveStore(false, ["gallery"]);
      notifyQuickSaved();
      renderAdmGallery();
    }));
    box.querySelectorAll(".adm-del-photo").forEach(b => b.addEventListener("click", () => {
      const origIdx = (STORE.gallery.photos || []).findIndex(p => p && p.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.gallery.photos[origIdx] : null;
      if (editingGalleryPhotoId === b.dataset.id) editingGalleryPhotoId = null;
      STORE.gallery.photos = (STORE.gallery.photos || []).filter(p => p.id !== b.dataset.id);
      if (!STORE.gallery.photos.length) STORE.gallery._userClearedPhotos = true;
      logAdminAction("gallery_delete", b.dataset.id);
      if (removed) logPublicationEvent("delete", "gallery", pickLang(removed.caption, lang) || removed.id, removed.id, "photo");
      saveStore(false, ["gallery"]);
      notifyQuickSaved();
      renderAdmGallery();
      renderAdmDisplaySafe();
      if (removed) {
        registerAdminUndo(pickLang(removed.caption, lang) || removed.id, () => {
          STORE.gallery.photos = STORE.gallery.photos || [];
          delete STORE.gallery._userClearedPhotos;
          STORE.gallery.photos.splice(Math.min(origIdx, STORE.gallery.photos.length), 0, removed);
          logPublicationEvent("restore", "gallery", pickLang(removed.caption, lang) || removed.id, removed.id, "photo-undo");
          saveStore(false, ["gallery"]); renderAdmGallery();
          renderAdmDisplaySafe();
        }, () => {
          if (removed && removed.src) cleanupOrphanCloudUrls([removed.src]);
        });
      }
    }));
    box.querySelectorAll(".adm-del-video").forEach(b => b.addEventListener("click", () => {
      const origIdx = (STORE.gallery.videos || []).findIndex(v => v && v.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.gallery.videos[origIdx] : null;
      STORE.gallery.videos = (STORE.gallery.videos || []).filter(v => v.id !== b.dataset.id);
      if (removed) logPublicationEvent("delete", "gallery", pickLang(removed.title, lang) || removed.id, removed.id, "video");
      if (!STORE.gallery.videos.length) STORE.gallery._userClearedVideos = true;
      saveStore(false, ["gallery"]); renderAdmGallery();
      renderAdmDisplaySafe();
      if (removed) {
        registerAdminUndo(pickLang(removed.title, lang) || removed.id, () => {
          STORE.gallery.videos = STORE.gallery.videos || [];
          delete STORE.gallery._userClearedVideos;
          STORE.gallery.videos.splice(Math.min(origIdx, STORE.gallery.videos.length), 0, removed);
          saveStore(false, ["gallery"]); renderAdmGallery();
          renderAdmDisplaySafe();
        });
      }
    }));
  }

  // ---- TAB 5: MEMBERS REGISTRY (Search, Full Edit with FNR Confirmation, Excel Import/Export, Print, Under-15 Report) ----

  let editingGreetingId = null;
  let draftGreetingImg = "";
  let draftGreetingImgTouched = false;

  function renderAdmGreetings() {
    const box = document.getElementById("adm-greetings");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.greetings = Array.isArray(STORE.greetings) && STORE.greetings.length ? STORE.greetings : [...DEFAULT_GREETINGS];
    const editG = editingGreetingId ? STORE.greetings.find(g => g.id === editingGreetingId) : null;

    if (editG && !draftGreetingImgTouched && !draftGreetingImg) {
      draftGreetingImg = editG.image || "";
    }

    const GR_ADM_I18N = {
      nb: {
        head: "Legg til / rediger hilsen eller kondolanse (uavhengig av nyheter)",
        secTitleLbl: "Seksjonstittel på forsiden (redigerbar)",
        defaultSecTitle: "💐 Hilsener & kondolanser",
        saveSecBtn: "Lagre tittel",
        typeLbl: "Type",
        typeGr: "🎉 Hilsen / Gratulasjon",
        typeCo: "🕊️ Kondolanse",
        dateLbl: "Dato",
        imgLbl: "Bildekort (ny opplasting bytter bilde med vannmerke automatisk)",
        titleLbl: "Kort tittel",
        msgLbl: "Melding",
        saveEdit: "💾 Lagre endring",
        saveNew: "+ Publiser hilsen / kondolanse",
        cancelBtn: "Avbryt / Ny",
        listHead: "Publiserte hilsener & kondolanser (nyeste først)",
        colImg: "Bilde"
      },
      en: {
        head: "Add / Edit Greeting or Condolence (separate from news)",
        secTitleLbl: "Section Title on Homepage (editable)",
        defaultSecTitle: "💐 Greetings & Condolences",
        saveSecBtn: "Save Title",
        typeLbl: "Type",
        typeGr: "🎉 Greeting / Celebration",
        typeCo: "🕊️ Condolence",
        dateLbl: "Date",
        imgLbl: "Card Image (uploading replaces the image with watermark automatically)",
        titleLbl: "Short Title",
        msgLbl: "Message",
        saveEdit: "💾 Save Changes",
        saveNew: "+ Publish Greeting / Condolence",
        cancelBtn: "Cancel / New",
        listHead: "Published Greetings & Condolences (newest first)",
        colImg: "Image"
      },
      ar: {
        head: "إضافة / تعديل تهنئة أو تعزية (صورة تعبيرية مستقلة عن الأخبار)",
        secTitleLbl: "عنوان القسم الرئيسي (قابل للتعديل من لوحة التحكم)",
        defaultSecTitle: "💐 مناسبات اجتماعية",
        saveSecBtn: "حفظ العنوان",
        typeLbl: "النوع",
        typeGr: "🎉 تهنئة / مناسبة سعيدة",
        typeCo: "🕊️ تعزية ومواساة",
        dateLbl: "التاريخ",
        imgLbl: "الصورة التعبيرية (رفع صورة جديدة يغيّر الصورة مع الشعار المائي تلقائياً)",
        titleLbl: "العنوان المختصر",
        msgLbl: "نص التهنئة أو المواساة",
        saveEdit: "💾 حفظ تعديل التهنئة / التعزية",
        saveNew: "+ نشر التهنئة / التعزية",
        cancelBtn: "إلغاء التعديل / جديد",
        listHead: "المناسبات الاجتماعية المنشورة (الأحدث يظهر أولاً)",
        colImg: "الصورة"
      },
      ur: {
        head: "مبارکباد یا تعزیت شامل / ترمیم کریں",
        secTitleLbl: "ہوم پیج پر سیکشن کا عنوان (قابلِ ترمیم)",
        defaultSecTitle: "💐 مبارکباد اور تعزیت",
        saveSecBtn: "عنوان محفوظ کریں",
        typeLbl: "قسم",
        typeGr: "🎉 مبارکباد / خوشی کا موقع",
        typeCo: "🕊️ تعزیت",
        dateLbl: "تاریخ",
        imgLbl: "تصویر (نئی تصویر اپ لوڈ کرنے پر واٹر مارک خودکار شامل ہوگا)",
        titleLbl: "مختصر عنوان",
        msgLbl: "پیغام",
        saveEdit: "💾 تبدیلی محفوظ کریں",
        saveNew: "+ مبارکباد / تعزیت شائع کریں",
        cancelBtn: "منسوخ / نیا",
        listHead: "شائع شدہ مبارکباد اور تعزیت (تازہ ترین پہلے)",
        colImg: "تصویر"
      },
      fa: {
        head: "افزودن / ویرایش تبریک یا تسلیت",
        secTitleLbl: "عنوان بخش در صفحه اصلی (قابل ویرایش)",
        defaultSecTitle: "💐 مناسبت‌های اجتماعی",
        saveSecBtn: "ذخیره عنوان",
        typeLbl: "نوع مناسبت",
        typeGr: "🎉 تبریک / مناسبت خوش",
        typeCo: "🕊️ تسلیت و همدردی",
        dateLbl: "تاریخ",
        imgLbl: "تصویر (با آپلود تصویر جدید واترمارک خودکار اضافه می‌شود)",
        titleLbl: "عنوان کوتاه",
        msgLbl: "پیام",
        saveEdit: "💾 ذخیره تغییرات",
        saveNew: "+ انتشار تبریک / تسلیت",
        cancelBtn: "انصراف / جدید",
        listHead: "مناسبت‌های منتشرشده (جدیدترین بالا)",
        colImg: "تصویر"
      },
      ps: {
        head: "مبارکي یا تسلیت زیاتول / سمول",
        secTitleLbl: "په اصلي پاڼه کې د برخې سرلیک",
        defaultSecTitle: "💐 ټولنیز مناسبتونه",
        saveSecBtn: "سرلیک ثبتول",
        typeLbl: "ډول",
        typeGr: "🎉 مبارکي / خوښي",
        typeCo: "🕊️ تسلیت او خواخوږي",
        dateLbl: "نېټه",
        imgLbl: "انځور (د نوي انځور سره واټرمارک اتومات زیاتېږي)",
        titleLbl: "لنډ سرلیک",
        msgLbl: "پیغام",
        saveEdit: "💾 بدلونونه ثبتول",
        saveNew: "+ مبارکي / تسلیت خپرول",
        cancelBtn: "لغوه / نوی",
        listHead: "خپاره شوي مناسبتونه (تازه لومړی)",
        colImg: "انځور"
      },
      so: {
        head: "Ku dar / wax ka beddel hambalyo ama tacsi",
        secTitleLbl: "Cinwaanka qaybta bogga hore (la beddeli karo)",
        defaultSecTitle: "💐 Hambalyo & Tacsi",
        saveSecBtn: "Kaydi cinwaanka",
        typeLbl: "Nooca",
        typeGr: "🎉 Hambalyo / Farxad",
        typeCo: "🕊️ Tacsi",
        dateLbl: "Taariikhda",
        imgLbl: "Sawirka kaarka (calaamadda NKS si toos ah ayaa loogu daraa)",
        titleLbl: "Cinwaan kooban",
        msgLbl: "Fariinta",
        saveEdit: "💾 Kaydi isbeddelka",
        saveNew: "+ Daabac hambalyo / tacsi",
        cancelBtn: "Jooji / Cusub",
        listHead: "Hambalyada & tacsida la daabacay (kuwa ugu dambeeya)",
        colImg: "Sawir"
      },
      tr: {
        head: "Tebrik veya Taziye Ekle / Düzenle (haberlerden bağımsız)",
        secTitleLbl: "Ana Sayfa Bölüm Başlığı (düzenlenebilir)",
        defaultSecTitle: "💐 Tebrikler & Taziye",
        saveSecBtn: "Başlığı Kaydet",
        typeLbl: "Tür",
        typeGr: "🎉 Tebrik / Mutlu Gün",
        typeCo: "🕊️ Taziye",
        dateLbl: "Tarih",
        imgLbl: "Görsel Kartı (yeni yükleme otomatik filigran ekler)",
        titleLbl: "Kısa Başlık",
        msgLbl: "Mesaj",
        saveEdit: "💾 Değişikliği Kaydet",
        saveNew: "+ Tebrik / Taziye Yayınla",
        cancelBtn: "İptal / Yeni",
        listHead: "Yayınlanan Tebrik & Taziyeler (en yeni üstte)",
        colImg: "Görsel"
      },
      ku: {
        head: "Pîrozbahî an Sersaxî Zêde bike / Biguherîne",
        secTitleLbl: "Sernavê beşê li serûpelê (dikare were guhertin)",
        defaultSecTitle: "💐 Pîrozbahî & Sersaxî",
        saveSecBtn: "Sernavî Tomar bike",
        typeLbl: "Cure",
        typeGr: "🎉 Pîrozbahî",
        typeCo: "🕊️ Sersaxî",
        dateLbl: "Dîrok",
        imgLbl: "Wêneyê kartê (nîşana NKS bi xweber tê zêdekirin)",
        titleLbl: "Sernavê kurt",
        msgLbl: "Peyam",
        saveEdit: "💾 Guhertinê Tomar bike",
        saveNew: "+ Pîrozbahî / Sersaxî Biweşîne",
        cancelBtn: "Betal bike / Nû",
        listHead: "Pîrozbahî & Sersaxiyên Weşandî (yên herî nû pêşî)",
        colImg: "Wêne"
      }
    };
    const G = GR_ADM_I18N[lang] || GR_ADM_I18N.nb;
    const L = {
      ...G,
      saveBtn: editG ? G.saveEdit : G.saveNew
    };

    const superGrVis = hasPermission("adm-display");
    const rows = STORE.greetings.slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).map(g => `
      <tr class="${g.visible === false ? "adm-row-dim-alt" : ""}">
        <td class="adm-u-020"><input type="checkbox" class="adm-bulk-gr-chk adm-search-ignore" data-bulk-id="${escapeHtml(g.id)}" aria-label="Select" /></td>
        ${superGrVis ? `<td class="adm-u-020"><input type="checkbox" class="adm-vis-chk adm-vis-gr-chk" data-id="${g.id}" ${g.visible !== false ? "checked" : ""} title="👁️" /></td>` : ""}
        <td><img src="${escapeHtml(safeMediaUrl(g.image, "images/greeting-eid.jpg"))}" class="adm-u-399" /></td>
        <td>${g.type === "condolence" ? "🕊️" : "🎉"}</td>
        <td class="adm-u-019"><strong>${escapeHtml(pickLang(g.title, lang))}</strong><br/><small class="adm-u-016">${escapeHtml(pickLang(g.message, lang))}</small></td>
        <td>${escapeHtml(g.date || "")}</td>
        <td class="adm-u-017">
          <button type="button" class="btn btn-outline btn-sm adm-edit-gr" data-id="${g.id}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-gr" data-id="${g.id}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const curType = editG ? (editG.type || "greeting") : "greeting";
    const curDate = editG ? (editG.date || getHarstadTodayISO()) : getHarstadTodayISO();
    const curTitle = editG ? ((editG.title && editG.title[lang]) || pickLang(editG.title, lang)) : "";
    const curMsg = editG ? ((editG.message && editG.message[lang]) || pickLang(editG.message, lang)) : "";

    box.innerHTML = `
      <div class="adm-u-033">
        <h4 class="adm-u-166">${escapeHtml(L.head)}${editG ? ` — ✏️ ${escapeHtml(pickLang(editG.title, lang))}` : ""}</h4>
      <div class="form-group adm-u-400">
        <label>${escapeHtml(L.secTitleLbl)}</label>
        <div class="adm-u-401">
          <input type="text" id="adm-gr-section-title" class="form-control" value="${escapeHtml((STORE.settings && STORE.settings.greetingsTitle && STORE.settings.greetingsTitle[lang]) || L.defaultSecTitle)}" />
          <button type="button" class="btn btn-gold btn-sm" id="adm-gr-save-sec-title">${escapeHtml(L.saveSecBtn)}</button>
        </div>
      </div>
        ${editG ? `<button type="button" class="btn btn-outline btn-sm" id="adm-gr-cancel">${escapeHtml(L.cancelBtn)}</button>` : ""}
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(L.typeLbl)}</label>
          <select id="adm-gr-type" class="form-control">
            <option value="greeting" ${curType === "greeting" ? "selected" : ""}>${escapeHtml(L.typeGr)}</option>
            <option value="condolence" ${curType === "condolence" ? "selected" : ""}>${escapeHtml(L.typeCo)}</option>
          </select>
        </div>
        <div class="form-group">
          <label>${escapeHtml(L.dateLbl)}</label>
          <input type="date" id="adm-gr-date" class="form-control" value="${escapeHtml(curDate)}" />
        </div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.imgLbl)}</label>
        <input type="file" id="adm-gr-file" accept="image/*" class="form-control" />
        <div id="adm-gr-preview" class="adm-u-115"></div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.titleLbl)} (${lang.toUpperCase()})</label>
        <input type="text" id="adm-gr-title" class="form-control" value="${escapeHtml(curTitle)}" />
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.msgLbl)} (${lang.toUpperCase()})</label>
        <textarea rows="2" id="adm-gr-msg" class="form-control">${escapeHtml(curMsg)}</textarea>
      </div>
      <div id="adm-gr-status" class="alert-box alert-success adm-u-008"></div>
      <button type="button" class="btn btn-primary" id="adm-gr-save">${escapeHtml(L.saveBtn)}</button>

      <h4 class="adm-u-362">${escapeHtml(L.listHead)} (${STORE.greetings.length})</h4>
      ${buildBulkBarHtml("greetings", lang)}
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>☑</th>${superGrVis ? "<th>👁️</th>" : ""}<th>${escapeHtml(L.colImg)}</th><th>${escapeHtml(L.typeLbl)}</th><th>${escapeHtml(L.titleLbl)}</th><th>${escapeHtml(L.dateLbl)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    function renderGrPreview() {
      const wrap = document.getElementById("adm-gr-preview");
      if (!wrap) return;
      wrap.innerHTML = draftGreetingImg
        ? `<div class="adm-u-402"><img src="${escapeHtml(safeMediaUrl(draftGreetingImg, "images/greeting-eid.jpg"))}" class="adm-u-403" /><button type="button" id="adm-gr-clear-img" class="btn btn-danger btn-sm">&times;</button></div>`
        : "";
      const clr = document.getElementById("adm-gr-clear-img");
      if (clr) clr.addEventListener("click", () => {
        draftGreetingImg = "";
        draftGreetingImgTouched = true;
        renderGrPreview();
      });
    }
    renderGrPreview();

    const saveSecBtn = document.getElementById("adm-gr-save-sec-title");
    if (saveSecBtn) saveSecBtn.addEventListener("click", async () => {
      const val = (document.getElementById("adm-gr-section-title").value || "").trim();
      if (!val) return;
      STORE.settings = STORE.settings || {};
      const tr = await autoTranslateToAllLangs(val, lang);
      STORE.settings.greetingsTitle = { ...(STORE.settings.greetingsTitle || {}), ...tr, [lang]: val };
      saveStore(false, ["settings"]);
      const st = document.getElementById("adm-gr-status");
      if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
    });

        const cancelBtn = document.getElementById("adm-gr-cancel");
    if (cancelBtn) cancelBtn.addEventListener("click", () => {
      editingGreetingId = null;
      draftGreetingImg = "";
      draftGreetingImgTouched = false;
      renderAdmGreetings();
    });

    document.getElementById("adm-gr-file").addEventListener("change", (e) => {
      if (e.target.files[0]) applyLogoWatermark(e.target.files[0], async (d) => {
        draftGreetingImg = await uploadMediaToCloudOrKeep(d, "greetings", "greeting.webp");
        draftGreetingImgTouched = true;
        renderGrPreview();
      });
    });

    const grSaveBtn = document.getElementById("adm-gr-save");
    if (grSaveBtn) grSaveBtn.addEventListener("click", async () => {
      if (grSaveBtn.dataset.saving === "1") return;
      const titleTxt = document.getElementById("adm-gr-title").value.trim();
      const msgTxt = document.getElementById("adm-gr-msg").value.trim();
      if (!titleTxt && !msgTxt) return;
      const origLbl = grSaveBtn.textContent;
      grSaveBtn.dataset.saving = "1";
      grSaveBtn.disabled = true;
      try {
        const gType = document.getElementById("adm-gr-type").value;
        const gDate = document.getElementById("adm-gr-date").value || getHarstadTodayISO();
        const existing = editingGreetingId ? STORE.greetings.find(g => g.id === editingGreetingId) : null;

        resetTranslateReport();
        grSaveBtn.textContent = "⏳ " + tAdm("translating");
        const stPre = document.getElementById("adm-gr-status");
        const effTitle = titleTxt || msgTxt;
        const effMsg = msgTxt || titleTxt;
        const trMap = await runResilientTranslateBatch([
          { key: "t", text: effTitle, needed: true },
          { key: "m", text: effMsg, needed: true }
        ], lang, stPre, lang, { allowSkip: true, maxTotalMs: 13000 });
        const fbMap = (txt) => { const o = {}; LANGS.forEach(l => { o[l] = txt; }); return o; };
        const trTitle = trMap.t || fbMap(effTitle);
        const trMsg = trMap.m || fbMap(effMsg);
        const grWarn = formatTranslateWarning(lang);

        const titleObj = existing && existing.title ? { ...existing.title, ...trTitle, [lang]: titleTxt || trTitle[lang] } : trTitle;
        const msgObj = existing && existing.message ? { ...existing.message, ...trMsg, [lang]: msgTxt || trMsg[lang] } : trMsg;
        const fallbackImg = gType === "condolence" ? DEFAULT_GREETINGS[2].image : DEFAULT_GREETINGS[0].image;
        const chosenImg = draftGreetingImg || (draftGreetingImgTouched ? fallbackImg : ((existing && existing.image) || fallbackImg));
        const isCleanImg = draftGreetingImgTouched ? true : (existing ? !!existing.cleanWatermark : true);

        if (existing) {
          const idx = STORE.greetings.findIndex(g => g.id === existing.id);
          if (idx >= 0) {
            STORE.greetings[idx] = { ...existing, type: gType, date: gDate, image: chosenImg, cleanWatermark: isCleanImg, title: titleObj, message: msgObj };
          }
        } else {
          STORE.greetings.unshift({
            id: "gr_" + Date.now(),
            type: gType,
            date: gDate,
            image: chosenImg,
            cleanWatermark: isCleanImg,
            title: titleObj,
            message: msgObj
          });
        }

        try { logPublicationEvent(editingGreetingId ? "edit" : "add", "greetings", pickLang(titleObj, lang) || editingGreetingId || "greeting", editingGreetingId || "gr_new", ""); } catch {}
        editingGreetingId = null;
        draftGreetingImg = "";
        draftGreetingImgTouched = false;
        saveStore(false, ["greetings"]);
        renderAdmGreetings();
        const st = document.getElementById("adm-gr-status");
        if (st) {
          st.className = grWarn ? "alert-box alert-warn" : "alert-box alert-success";
          st.style.display = "block";
          st.textContent = grWarn || ("✅ " + tAdm("savedOk"));
        }
      } catch (err) {
        const stErr = document.getElementById("adm-gr-status");
        if (stErr) { stErr.className = "alert-box alert-warn"; stErr.style.display = "block"; stErr.textContent = "⚠️ " + String((err && err.message) || "Save failed"); }
      } finally {
        grSaveBtn.disabled = false;
        grSaveBtn.textContent = origLbl;
        delete grSaveBtn.dataset.saving;
      }
    });

    box.querySelectorAll(".adm-vis-gr-chk").forEach(chk => chk.addEventListener("change", () => {
      if (!hasPermission("adm-display")) return;
      const it = (STORE.greetings || []).find(g => g.id === chk.dataset.id);
      if (it) {
        it.visible = chk.checked;
        logAdminAction("greeting_vis", it.id);
        saveStore(false, ["greetings"]);
        notifyQuickSaved();
        const tr = chk.closest("tr");
        if (tr) { tr.style.opacity = chk.checked ? "" : "0.55"; tr.style.background = chk.checked ? "" : "#f8fafc"; }
        renderAdmDisplaySafe();
      }
    }));

    box.querySelectorAll(".adm-edit-gr").forEach(b => b.addEventListener("click", () => {
      editingGreetingId = b.dataset.id;
      draftGreetingImg = "";
      draftGreetingImgTouched = false;
      renderAdmGreetings();
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    bindBulkBar(box, "greetings", "adm-bulk-gr-chk", () => STORE.greetings || [], (arr) => { STORE.greetings = arr; }, renderAdmGreetings, lang);
    box.querySelectorAll(".adm-del-gr").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      const origIdx = (STORE.greetings || []).findIndex(g => g && g.id === b.dataset.id);
      const removed = origIdx >= 0 ? STORE.greetings[origIdx] : null;
      if (editingGreetingId === b.dataset.id) {
        editingGreetingId = null;
        draftGreetingImg = "";
        draftGreetingImgTouched = false;
      }
      STORE.greetings = (STORE.greetings || []).filter(g => g.id !== b.dataset.id);
      if (removed) logPublicationEvent("delete", "greetings", pickLang(removed.title, lang) || removed.id, removed.id, "");
      saveStore(false, ["greetings"]);
      renderAdmGreetings();
      if (removed) {
        registerAdminUndo(pickLang(removed.title, lang) || removed.id, () => {
          STORE.greetings = STORE.greetings || [];
          STORE.greetings.splice(Math.min(origIdx, STORE.greetings.length), 0, removed);
          logPublicationEvent("restore", "greetings", pickLang(removed.title, lang) || removed.id, removed.id, "undo");
          saveStore(false, ["greetings"]); renderAdmGreetings();
        }, () => {
          if (removed && removed.image) cleanupOrphanCloudUrls([removed.image]);
        });
      }
    }));
  }

  // ---- TAB: GLOBAL & GRANULAR DISPLAY CONTROL CENTER (with explicit Confirm & Save + Snapshot Restore) ----

  window.__NKS_ADM_MODS = window.__NKS_ADM_MODS || {};
  window.__NKS_ADM_MODS.content = {
    renderAdmDhikr,
    renderAdmNews,
    renderAdmTicker,
    renderAdmGallery,
    renderAdmGreetings,
    captureNewsDraftFromDom,
    hasUnsavedNewsDraft
  };
})();
