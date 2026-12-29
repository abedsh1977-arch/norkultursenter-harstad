/* ==========================================================================
   NOR KULTURSENTER — LAZY ADMIN MODULE: PROGRAMS & COMMUNITY (v11.16)
   Tabs: adm-quran, adm-members, adm-sms, adm-community (Unified Mosque Hub)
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
    clearAdminDomPanels, closeModalById, enforceAdminPermissions, escapeHtml, formatTranslateWarning,
    getAdminUsers, getCurrentAdminSession, getHarstadTodayISO, getLang, hashUserPassword, hasPermission,
    hydrateCommunityToolsDefaults, importMembersSpreadsheet, DEFAULT_BOARD_COMMITTEES, getBoardCommitteeByKey,
    isDeputyBoardMember, isGenericBoardPlaceholderName, isLoggedIn, isRtlCode, isSafeHttpsUrl,
    isSuperAdmin, logAdminAction, mergeVisibility, normalizeNorwayPhone, openModalById, parseNorwegianFnr,
    pickLang, resetTranslateReport, safeMediaUrl, sanitizeCsvCell, saveStore, setAdminUsers,
    syncNewsPhotoToGallery, tAdm, tMain, wasRegisteredBefore15, watermarkImgHtml
  } = B;
  const C = window.__NKS_ADM_CORE;
  if (!C) return;
  const {
    renderPermIconHtml, ext9, notifyQuickSaved, renderAdminWorkspaceChrome,
    jumpToAdminTarget, registerAdminUndo, updateAdminPerfChip, renderAdminPanel,
    renderSingleAdminTab, markAdminTabDirty, renderAdmDisplaySafe,
    getAdmSettingsGroup, setAdmSettingsGroup, getMemberFilterMode, setMemberFilterMode
  } = C;

  let memberFilterMode = getMemberFilterMode() || "all";
  let memberSearchQuery = "";

  let editingKnightArchiveIdx = null;

  function renderAdmQuran() {
    const box = document.getElementById("adm-quran");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    const qs = STORE.quranSchool;
    qs.knightArchive = Array.isArray(qs.knightArchive) ? qs.knightArchive : [];
    const kn = qs.knight || {};

    const QS_ADM_I18N = {
      nb: { nameNote: "Barnets navn (beholdes nøyaktig slik det skrives, uten oversettelse)", archHead: "🏅 Arkiv – Tidligere månedens riddere", editArchHead: "✏️ Rediger arkivert ridder", cancel: "Avbryt", saveArch: "💾 Lagre endring", emptyArch: "Ingen arkiverte riddere ennå." },
      en: { nameNote: "Child's Name (kept verbatim as typed, without translation)", archHead: "🏅 Archive – Previous Knights of the Month", editArchHead: "✏️ Edit Archived Knight", cancel: "Cancel", saveArch: "💾 Save Changes", emptyArch: "No archived knights yet." },
      ar: { nameNote: "اسم الطفل (يُحفظ كما يُكتب بالعربية أو اللاتينية دون ترجمة)", archHead: "🏅 أرشيف فرسان الشهر السابقين", editArchHead: "✏️ تعديل بيانات فارس في الأرشيف", cancel: "إلغاء", saveArch: "💾 حفظ تعديل الأرشيف", emptyArch: "لا يوجد عناصر في أرشيف فرسان الشهر حالياً." },
      ur: { nameNote: "بچے کا نام (بغیر ترجمے کے ہو بہو محفوظ ہوگا)", archHead: "🏅 گزشتہ مہینوں کے ستاروں کا آرکائیو", editArchHead: "✏️ آرکائیو ریکارڈ میں ترمیم", cancel: "منسوخ", saveArch: "💾 تبدیلی محفوظ کریں", emptyArch: "ابھی کوئی آرکائیو ریکارڈ نہیں ہے۔" },
      fa: { nameNote: "نام کودک (دقیقاً بدون ترجمه ذخیره می‌شود)", archHead: "🏅 آرشیف شاگردان ممتاز ماه‌های گذشته", editArchHead: "✏️ ویرایش رکورد آرشیف", cancel: "انصراف", saveArch: "💾 ذخیره تغییرات", emptyArch: "هنوز رکوردی در آرشیف ثبت نشده است." },
      ps: { nameNote: "د ماشوم نوم (بې له ژباړې دقیقاً ثبتېږي)", archHead: "🏅 د تېرو میاشتو د غوره زده‌کوونکو آرشیف", editArchHead: "✏️ د آرشیف ریکارډ سمول", cancel: "لغوه", saveArch: "💾 بدلونونه ثبتول", emptyArch: "تر اوسه په آرشیف کې کوم ریکارډ نشته." },
      so: { nameNote: "Magaca ilmaha (sida loo qoray ayaa loo hayaa, tarjumaad la'aan)", archHead: "🏅 Kaydka – Geesiyaashii bilihii hore", editArchHead: "✏️ Wax ka beddel kaydka", cancel: "Jooji", saveArch: "💾 Kaydi isbeddelka", emptyArch: "Weli wax kayd ah kuma jiraan." },
      tr: { nameNote: "Öğrencinin Adı (çevrilmeden yazıldığı gibi korunur)", archHead: "🏅 Arşiv – Önceki Ayın Örnek Öğrencileri", editArchHead: "✏️ Arşiv Kaydını Düzenle", cancel: "İptal", saveArch: "💾 Değişikliği Kaydet", emptyArch: "Henüz arşiv kaydı yok." },
      ku: { nameNote: "Navê zarokî (bê wergerandin wek hatiye nivîsandin tê parastin)", archHead: "🏅 Arşîv – Xwendekarên Mehên Berê", editArchHead: "✏️ Tomara Arşîvê Biguherîne", cancel: "Betal", saveArch: "💾 Guhertinê tomar bike", emptyArch: "Hêj tomareke arşîvê tune ye." }
    };
    const QSL = QS_ADM_I18N[lang] || QS_ADM_I18N.nb;
    const nameNote = QSL.nameNote;
    const archHead = `${QSL.archHead} (${qs.knightArchive.length})`;
    const editArchHead = QSL.editArchHead;

    const editingArchItem = (editingKnightArchiveIdx !== null && qs.knightArchive[editingKnightArchiveIdx])
      ? qs.knightArchive[editingKnightArchiveIdx]
      : null;

    const archiveRows = qs.knightArchive.map((a, idx) => `
      <tr>
        <td><strong dir="auto">${escapeHtml(typeof a.name === "object" ? (a.name.ar || pickLang(a.name, lang)) : (a.name || ""))}</strong></td>
        <td>${escapeHtml(pickLang(a.month, lang))}</td>
        <td style="white-space:normal;min-width:200px;">${escapeHtml(pickLang(a.message, lang))}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm adm-edit-kn-arch" data-idx="${idx}">${escapeHtml(tMain("btnEdit"))}</button>
          <button type="button" class="btn btn-danger btn-sm adm-del-kn-arch" data-idx="${idx}">${escapeHtml(tMain("btnDelete"))}</button>
        </td>
      </tr>
    `).join("");

    const archEditFormHtml = editingArchItem ? `
      <div style="border:1.5px solid var(--gold);border-radius:12px;padding:12px;margin:12px 0;background:#fdfaf3;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="color:var(--andalus-deep);">${escapeHtml(editArchHead)}</strong>
          <button type="button" class="btn btn-outline btn-sm" id="adm-kn-arch-cancel">${escapeHtml(QSL.cancel)}</button>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(nameNote)}</label>
            <input type="text" id="adm-kn-arch-name" class="form-control" dir="auto" value="${escapeHtml(typeof editingArchItem.name === "object" ? (editingArchItem.name.ar || pickLang(editingArchItem.name, lang)) : (editingArchItem.name || ""))}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("lblMonth"))} (${lang.toUpperCase()})</label>
            <input type="text" id="adm-kn-arch-month" class="form-control" value="${escapeHtml(pickLang(editingArchItem.month, lang))}" />
          </div>
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblEncouragement"))} (${lang.toUpperCase()})</label>
          <textarea rows="2" id="adm-kn-arch-msg" class="form-control">${escapeHtml(pickLang(editingArchItem.message, lang))}</textarea>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="adm-kn-arch-save">${escapeHtml(QSL.saveArch)}</button>
      </div>
    ` : "";

    const visQs = STORE.visibility = mergeVisibility(STORE.visibility);
    const syl = (qs && qs.weeklySyllabus) || { enabled: true, surahNum: 78, page: 582, title: {}, note: {} };
    const QS_VIS_9 = {
      nb: { head: "👁️ Visning i Koranskole-vinduet", kn: "🏆 Månedens helt", ar: "🏅 Helt-arkiv", sc: "🕒 Timeplan-bånd", sy: "📖 Ukens pensum", syHead: "📖 Ukens pensum i Koranskolen (åpner Koranen med lyd)", sySurah: "Surah-nr (1–114)", syPage: "Side i Mushaf (1–604)", syTitle: "Tittel på ukens lekse", syNote: "Kort melding til foreldre/elever", sySave: "💾 Lagre ukens pensum (9 språk)" },
      en: { head: "👁️ Quran School Display Controls", kn: "🏆 Knight of the Month", ar: "🏅 Knights Archive", sc: "🕒 Schedule Banner", sy: "📖 Weekly Syllabus", syHead: "📖 Weekly Quran School Assignment (Opens Mushaf with Audio)", sySurah: "Surah # (1–114)", syPage: "Mushaf Page (1–604)", syTitle: "Assignment Title", syNote: "Short note for students/parents", sySave: "💾 Save Weekly Syllabus (9 langs)" },
      ar: { head: "👁️ التحكم في ظهور عناصر مدرسة القرآن", kn: "🏆 بطاقة «فارس الشهر»", ar: "🏅 أرشيف الفرسان", sc: "🕒 شريط المواعيد", sy: "📖 مقرر الأسبوع", syHead: "📖 مقرر الأسبوع لطلاب مدرسة القرآن (يفتح المصحف مباشرةً بالصوت)", sySurah: "رقم السورة (1–114)", syPage: "رقم الصفحة في المصحف (1–604)", syTitle: "عنوان المقرر / الواجب الأسبوعي", syNote: "ملاحظة قصيرة للطلاب وأولياء الأمور", sySave: "💾 حفظ مقرر الأسبوع (9 لغات)" },
      so: { head: "👁️ Muuqashada Dugsiga Quraanka", kn: "🏆 Geesiga Bisha", ar: "🏅 Kaydka Geesiyaasha", sc: "🕒 Jadwalka Waqtiga", sy: "📖 Casharka Usbuuca", syHead: "📖 Casharka Usbuuca (Wuxuu furaa Quraanka cod leh)", sySurah: "Lambarka Suuradda (1–114)", syPage: "Bogga (1–604)", syTitle: "Cinwaanka Casharka", syNote: "Fariin gaaban", sySave: "💾 Kaydi Casharka (9 luqadood)" },
      tr: { head: "👁️ Kur'an Okulu Görünüm Kontrolü", kn: "🏆 Ayın Kahramanı", ar: "🏅 Kahramanlar Arşivi", sc: "🕒 Ders Saatleri", sy: "📖 Haftalık Ödev", syHead: "📖 Haftalık Kur'an Okulu Ödevi (Mushafı sesli açar)", sySurah: "Sure No (1–114)", syPage: "Sayfa No (1–604)", syTitle: "Ödev Başlığı", syNote: "Öğrenci/veli notu", sySave: "💾 Haftalık Ödevi Kaydet (9 dil)" },
      ku: { head: "👁️ Kontrola Xuyabûna Dibistana Quranê", kn: "🏆 Xwendekarê Mehê", ar: "🏅 Arşîv", sc: "🕒 Bername", sy: "📖 Dersa Hefteyê", syHead: "📖 Dersa Hefteyê ya Dibistana Quranê", sySurah: "Hej. Sûreyê (1–114)", syPage: "Rûpel (1–604)", syTitle: "Sernavê Dersê", syNote: "Têbînî", sySave: "💾 Dersa Hefteyê Tomar bike" },
      ur: { head: "👁️ قرآن اسکول ڈسپلے کنٹرول", kn: "🏆 ماہ کا ستارہ", ar: "🏅 سابقہ آرکائیو", sc: "🕒 اوقات کی پٹی", sy: "📖 ہفتہ وار سبق", syHead: "📖 قرآن اسکول کا ہفتہ وار سبق (مصحف تلاوت کے ساتھ کھولتا ہے)", sySurah: "سورت نمبر (1–114)", syPage: "مصحف صفحہ (1–604)", syTitle: "سبق کا عنوان", syNote: "طلبہ/والدین کے لیے مختصر نوٹ", sySave: "💾 ہفتہ وار سبق محفوظ کریں" },
      fa: { head: "👁️ کنترل نمایش مکتب قرآن", kn: "🏆 قهرمان ماه", ar: "🏅 آرشیو قهرمانان", sc: "🕒 نوار زمان‌بندی", sy: "📖 درس هفته", syHead: "📖 درس هفته مکتب قرآن (مصحف را با تلاوت باز می‌کند)", sySurah: "شماره سوره (۱–۱۱۴)", syPage: "صفحه مصحف (۱–۶۰۴)", syTitle: "عنوان درس هفته", syNote: "یادداشت کوتاه", sySave: "💾 ذخیره درس هفته (۹ زبان)" },
      ps: { head: "👁️ د قرآن مدرسې د ښکارېدو کنټرول", kn: "🏆 د میاشتې اتل", ar: "🏅 د اتلانو آرشیف", sc: "🕒 د مهالوېش پټۍ", sy: "📖 د اونۍ درس", syHead: "📖 د قرآن مدرسې د اونۍ درس (مصحف له تلاوت سره خلاصوي)", sySurah: "د سورت شمېره (۱–۱۱۴)", syPage: "د مصحف مخ (۱–۶۰۴)", syTitle: "د درس سرلیک", syNote: "لنډ یادښت", sySave: "💾 د اونۍ درس ثبت کړئ" }
    };
    const QV = QS_VIS_9[lang] || QS_VIS_9.nb;
    const qsVisBarHtml = hasPermission("adm-display") ? `
      <div class="adm-inline-vis-bar">
        <strong>${escapeHtml(QV.head)}:</strong>
        <label><input type="checkbox" id="adm-qs-vis-knight" ${visQs.quranKnight !== false ? "checked" : ""} /> <span>${escapeHtml(QV.kn)}</span></label>
        <label><input type="checkbox" id="adm-qs-vis-arch" ${visQs.quranKnightArchive !== false ? "checked" : ""} /> <span>${escapeHtml(QV.ar)}</span></label>
        <label><input type="checkbox" id="adm-qs-vis-sched" ${visQs.quranSchedule !== false ? "checked" : ""} /> <span>${escapeHtml(QV.sc)}</span></label>
        <label><input type="checkbox" id="adm-qs-vis-syl" ${visQs.quranSyllabus !== false ? "checked" : ""} /> <span>${escapeHtml(QV.sy)}</span></label>
      </div>` : "";

    box.innerHTML = `
      ${qsVisBarHtml}
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("knightHead"))}</h4>
      <div class="form-grid-2">
        <div class="form-group">
          <label>${escapeHtml(nameNote)}</label>
          <input type="text" id="adm-kn-name" class="form-control" dir="auto" value="${escapeHtml(typeof kn.name === "object" ? (kn.name.ar || pickLang(kn.name, lang)) : (kn.name || ""))}" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(tAdm("lblMonth"))} (${lang.toUpperCase()})</label>
          <input type="text" id="adm-kn-month" class="form-control" value="${escapeHtml(pickLang(kn.month, lang))}" />
        </div>
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblPhoto"))}</label>
        <input type="file" id="adm-kn-photo" accept="image/*" class="form-control" />
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblEncouragement"))} (${lang.toUpperCase()})</label>
        <textarea rows="3" id="adm-kn-msg" class="form-control">${escapeHtml(pickLang(kn.message, lang))}</textarea>
      </div>
      <div id="adm-kn-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-gold" id="adm-kn-save">${escapeHtml(tAdm("btnArchiveKnight"))}</button>

      <hr style="margin:20px 0;border:none;border-top:1px solid var(--border);" />
      <h4 style="margin:0 0 8px;color:var(--andalus-deep);">${escapeHtml(archHead)}</h4>
      ${archEditFormHtml}
      ${qs.knightArchive.length ? `
        <div class="table-responsive" style="margin-bottom:16px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>${escapeHtml(tAdm("lblStudentName"))}</th>
                <th>${escapeHtml(tAdm("lblMonth"))}</th>
                <th>${escapeHtml(tAdm("lblEncouragement"))}</th>
                <th>${escapeHtml(tAdm("colActions"))}</th>
              </tr>
            </thead>
            <tbody>${archiveRows}</tbody>
          </table>
        </div>
      ` : `<p style="font-size:0.86rem;color:var(--ink-muted);">${escapeHtml(QSL.emptyArch)}</p>`}

      <hr style="margin:20px 0;border:none;border-top:1px solid var(--border);" />
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("quranInfoHead"))}</h4>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblSchedule"))} (${lang.toUpperCase()})</label>
        <input type="text" id="adm-qs-sched" class="form-control" value="${escapeHtml(pickLang(qs.schedule, lang))}" />
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblBody"))} (${lang.toUpperCase()})</label>
        <textarea rows="3" id="adm-qs-desc" class="form-control">${escapeHtml(pickLang(qs.description, lang))}</textarea>
      </div>
      <button type="button" class="btn btn-primary" id="adm-qs-save">${escapeHtml(tMain("btnSave"))}</button>

      <hr style="margin:20px 0;border:none;border-top:1px solid var(--border);" />
      <div style="border:1.5px solid #c99738;border-radius:12px;padding:12px;background:#fffdf5;">
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(QV.syHead)}</h4>
        <div class="form-grid-2">
          <div class="form-group"><label>${escapeHtml(QV.syTitle)} (${lang.toUpperCase()})</label><input type="text" id="adm-qs-syl-title" class="form-control" value="${escapeHtml(pickLang(syl.title, lang))}" placeholder="سورة النبأ (آيات 1–20)" /></div>
          <div class="form-group"><label>${escapeHtml(QV.syNote)} (${lang.toUpperCase()})</label><input type="text" id="adm-qs-syl-note" class="form-control" value="${escapeHtml(pickLang(syl.note, lang))}" /></div>
          <div class="form-group"><label>${escapeHtml(QV.sySurah)}</label><input type="number" id="adm-qs-syl-surah" class="form-control" min="1" max="114" value="${Number(syl.surahNum || 78)}" dir="ltr" /></div>
          <div class="form-group"><label>${escapeHtml(QV.syPage)}</label><input type="number" id="adm-qs-syl-page" class="form-control" min="1" max="604" value="${Number(syl.page || 582)}" dir="ltr" /></div>
        </div>
        <button type="button" class="btn btn-gold btn-sm" id="adm-qs-syl-save">${escapeHtml(QV.sySave)}</button>
      </div>
    `;

    const bindQsVis = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", () => {
        STORE.visibility = mergeVisibility(STORE.visibility);
        STORE.visibility[key] = el.checked;
        logAdminAction("quran_vis", `${key}=${el.checked}`);
        saveStore(false, ["visibility"]);
        notifyQuickSaved();
        renderAdmDisplaySafe();
      });
    };
    bindQsVis("adm-qs-vis-knight", "quranKnight");
    bindQsVis("adm-qs-vis-arch", "quranKnightArchive");
    bindQsVis("adm-qs-vis-sched", "quranSchedule");
    bindQsVis("adm-qs-vis-syl", "quranSyllabus");

    const sylSaveBtn = document.getElementById("adm-qs-syl-save");
    if (sylSaveBtn) sylSaveBtn.addEventListener("click", async () => {
      const sTitle = (document.getElementById("adm-qs-syl-title").value || "").trim();
      const sNote = (document.getElementById("adm-qs-syl-note").value || "").trim();
      const sNum = Math.max(1, Math.min(114, parseInt(document.getElementById("adm-qs-syl-surah").value, 10) || 78));
      const sPage = Math.max(1, Math.min(604, parseInt(document.getElementById("adm-qs-syl-page").value, 10) || 582));
      resetTranslateReport();
      const [trT, trN] = await Promise.all([
        sTitle ? autoTranslateToAllLangs(sTitle, lang) : Promise.resolve({}),
        sNote ? autoTranslateToAllLangs(sNote, lang) : Promise.resolve({})
      ]);
      qs.weeklySyllabus = { enabled: true, surahNum: sNum, page: sPage, title: trT, note: trN };
      logAdminAction("quran_syllabus_save", `Surah ${sNum} p.${sPage}`);
      saveStore(false, ["quranSchool"]);
      notifyQuickSaved();
      renderAdmQuran();
    });

    let pendingKnightPhoto = kn.photo || "images/activity-school.jpg";
    const phInput = document.getElementById("adm-kn-photo");
    if (phInput) phInput.addEventListener("change", (e) => {
      if (e.target.files[0]) {
        const r = new FileReader();
        r.onload = (ev) => {
          const im = new Image();
          im.onload = () => {
            const maxS = 420;
            const sc = Math.min(1, maxS / Math.max(im.width, im.height));
            const c = document.createElement("canvas");
            c.width = Math.round(im.width * sc);
            c.height = Math.round(im.height * sc);
            c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
            const wp = c.toDataURL("image/webp", 0.80); const rawKn = (wp && wp.startsWith("data:image/webp")) ? wp : c.toDataURL("image/jpeg", 0.78); pendingKnightPhoto = rawKn; uploadMediaToCloudOrKeep(rawKn, "quran", "knight.webp").then(u => { if (u) pendingKnightPhoto = u; });
          };
          im.src = ev.target.result;
        };
        r.readAsDataURL(e.target.files[0]);
      }
    });

    document.getElementById("adm-kn-save").addEventListener("click", async () => {
      const newName = document.getElementById("adm-kn-name").value.trim();
      const newMonth = document.getElementById("adm-kn-month").value.trim();
      const newMsg = document.getElementById("adm-kn-msg").value.trim();
      if (!newName) return;

      const prevNameStr = typeof kn.name === "object" ? (kn.name.ar || pickLang(kn.name, lang)) : (kn.name || "");
      if (prevNameStr && prevNameStr !== newName) {
        qs.knightArchive = qs.knightArchive || [];
        qs.knightArchive.unshift({ name: prevNameStr, month: kn.month, message: kn.message });
      }
      resetTranslateReport();
      const [trMonth, trMsg] = await Promise.all([
        autoTranslateToAllLangs(newMonth, lang),
        autoTranslateToAllLangs(newMsg, lang)
      ]);
      const knWarn = formatTranslateWarning(lang);
      // Keep child's name verbatim as typed (no translation)
      qs.knight = { name: newName, month: trMonth, message: trMsg, photo: pendingKnightPhoto };
      saveStore(false, ["quranSchool"]);
      renderAdmQuran();
      const st = document.getElementById("adm-kn-status");
      if (st) {
        st.className = knWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = knWarn || ("✅ " + tAdm("savedOk"));
      }
    });

    box.querySelectorAll(".adm-edit-kn-arch").forEach(btn => {
      btn.addEventListener("click", () => {
        editingKnightArchiveIdx = Number(btn.dataset.idx);
        renderAdmQuran();
      });
    });

    box.querySelectorAll(".adm-del-kn-arch").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        const idx = Number(btn.dataset.idx);
        qs.knightArchive.splice(idx, 1);
        if (editingKnightArchiveIdx === idx) editingKnightArchiveIdx = null;
        saveStore(false, ["quranSchool"]);
        renderAdmQuran();
      });
    });

    const cancelArchBtn = document.getElementById("adm-kn-arch-cancel");
    if (cancelArchBtn) {
      cancelArchBtn.addEventListener("click", () => {
        editingKnightArchiveIdx = null;
        renderAdmQuran();
      });
    }

    const saveArchBtn = document.getElementById("adm-kn-arch-save");
    if (saveArchBtn && editingKnightArchiveIdx !== null) {
      saveArchBtn.addEventListener("click", async () => {
        const aName = document.getElementById("adm-kn-arch-name").value.trim();
        const aMonth = document.getElementById("adm-kn-arch-month").value.trim();
        const aMsg = document.getElementById("adm-kn-arch-msg").value.trim();
        if (!aName) return;
        const prev = qs.knightArchive[editingKnightArchiveIdx] || {};
        const [trM, trMsg] = await Promise.all([
          autoTranslateToAllLangs(aMonth, lang),
          autoTranslateToAllLangs(aMsg, lang)
        ]);
        qs.knightArchive[editingKnightArchiveIdx] = {
          ...prev,
          name: aName,
          month: { ...(typeof prev.month === "object" ? prev.month : {}), ...trM, [lang]: aMonth },
          message: { ...(typeof prev.message === "object" ? prev.message : {}), ...trMsg, [lang]: aMsg }
        };
        editingKnightArchiveIdx = null;
        saveStore(false, ["quranSchool"]);
        renderAdmQuran();
        const st = document.getElementById("adm-kn-status");
        if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
      });
    }

    document.getElementById("adm-qs-save").addEventListener("click", async () => {
      const sc = document.getElementById("adm-qs-sched").value.trim();
      const dc = document.getElementById("adm-qs-desc").value.trim();
      resetTranslateReport();
      qs.schedule = await autoTranslateToAllLangs(sc, lang);
      qs.description = await autoTranslateToAllLangs(dc, lang);
      const qsWarn = formatTranslateWarning(lang);
      saveStore(false, ["quranSchool"]);
      alert(qsWarn || tAdm("savedOk"));
    });
  }

  // ---- TAB 4: PHOTO (6 CATEGORIES + WATERMARK) & VIDEO GALLERY ----

  let editingMemberId = null;

  function getFilteredMembers() {
    const q = memberSearchQuery.trim().toLowerCase();
    return (STORE.members || []).filter(m => {
      if (memberFilterMode === "active" && m.status === "withdrawn") return false;
      if (memberFilterMode === "under15" && !(wasRegisteredBefore15(m) && !m.confirmedAfter15 && m.status !== "withdrawn")) return false;
      if (memberFilterMode === "withdrawn" && m.status !== "withdrawn") return false;
      if (!q) return true;
      const hay = `${m.firstName} ${m.lastName} ${m.fnr} ${m.nationality || ""} ${m.phone} ${m.address} ${m.email}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderAdmMembers() {
    const box = document.getElementById("adm-members");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    const list = getFilteredMembers();
    const groups = STORE.settings.smsGroups || [];
    const groupOpts = groups.map(g => `<option value="${g.key}">${escapeHtml(pickLang(g.labels, lang))}</option>`).join("");

    const editM = editingMemberId ? (STORE.members || []).find(m => m.id === editingMemberId) : null;

    const natLabelMap = {
      nb: "Nasjonalitet",
      en: "Nationality",
      ar: "الجنسية",
      ur: "قومیت",
      fa: "تابعیت",
      ps: "تابعیت",
      so: "Jinsiyadda",
      tr: "Uyruk",
      ku: "Netewe"
    };
    const natLbl = natLabelMap[lang] || "Nasjonalitet";

    const MEM_I18N = {
      nb: {
        editHead: "✏️ Rediger medlemsopplysninger",
        fnrWarn: "Advarsel: Fødselsnummer er en sensitiv identifikator. Endringer lagres ikke automatisk før du bekrefter og klikker «Lagre endringer».",
        confirmFnrChange: "⚠️ Bekreftelse: Du er i ferd med å endre fødselsnummeret til dette medlemmet!\n\nEr du sikker på at det nye fødselsnummeret er riktig?",
        invalidFnrMsg: "❌ Ugyldig fødselsnummer (må være 11 sifre med gyldig dato DDMMYYXXXXX).",
        nameReqErr: "Fornavn og etternavn må fylles ut.",
        applyEditBtn: "💾 Lagre endringer (Bekreft)",
        cancelEditBtn: "Avbryt",
        lblRegDate: "Registrert dato",
        lblConfirm15: "Bekreftet etter 15 år",
        natPh: "Norsk / Syrisk...",
        clearLocalBtn: "🔒 Tøm lokal medlemsliste (GDPR)",
        clearLocalConfirm: "Vil du tømme medlemslisten fra denne nettleseren nå? (Eksporter til CSV først hvis du trenger en kopi.)"
      },
      en: {
        editHead: "✏️ Edit Member Details",
        fnrWarn: "Warning: National ID (Fødselsnummer) is a sensitive identifier. Changes are only saved after confirmation and clicking «Save Changes».",
        confirmFnrChange: "⚠️ Confirmation: You are about to modify this member's National ID!\n\nAre you sure the new National ID is correct?",
        invalidFnrMsg: "❌ Invalid National ID (must be 11 digits with a valid DDMMYYXXXXX date).",
        nameReqErr: "First and last name are required.",
        applyEditBtn: "💾 Save Changes (Confirm)",
        cancelEditBtn: "Cancel",
        lblRegDate: "Registration Date",
        lblConfirm15: "Confirmed after age 15",
        natPh: "Norwegian / Syrian...",
        clearLocalBtn: "🔒 Wipe Local Registry (GDPR)",
        clearLocalConfirm: "Clear all members from this browser's local storage? (Export CSV first if you need a backup.)"
      },
      ar: {
        editHead: "✏️ تعديل بيانات العضو",
        fnrWarn: "تنبيه: الرقم الوطني (Fødselsnummer) معرّف رسمي حساس. لن يُحفظ أي تغيير إلا بعد تأكيد التنبيه وضغط زر «التعديل لاعتماد التعديلات».",
        confirmFnrChange: "⚠️ تنبيه تأكيد: أنت على وشك تعديل الرقم الوطني (Fødselsnummer) لهذا العضو!\n\nهل أنت متأكد من أن الرقم الوطني الجديد صحيح وتريد اعتماده؟",
        invalidFnrMsg: "❌ الرقم الوطني المدخل غير صحيح (يجب أن يتكون من 11 رقماً بصيغة DDMMYYXXXXX صحيحة).",
        nameReqErr: "يرجى إدخال الاسم الأول واسم العائلة.",
        applyEditBtn: "💾 التعديل لاعتماد التعديلات",
        cancelEditBtn: "إلغاء التعديل",
        lblRegDate: "تاريخ التسجيل",
        lblConfirm15: "تأكيد العضوية بعد سن 15",
        natPh: "مثال: سوري / نرويجي...",
        clearLocalBtn: "🔒 مسح السجل من هذا المتصفح (GDPR)",
        clearLocalConfirm: "هل تريد مسح سجل الأعضاء المحفوظ محلياً في هذا المتصفح (مفيد للأجهزة المشتركة)؟ يُرجى التصدير إلى CSV أولاً."
      },
      ur: {
        editHead: "✏️ رکن کی تفصیلات میں ترمیم",
        fnrWarn: "تنبیہ: شناختی نمبر حساس معلومات ہے۔ تبدیلیاں صرف تصدیق کے بعد محفوظ ہوں گی۔",
        confirmFnrChange: "⚠️ تصدیق: آپ اس رکن کا شناختی نمبر تبدیل کرنے والے ہیں! کیا آپ کو یقین ہے؟",
        invalidFnrMsg: "❌ غلط شناختی نمبر (11 ہندسوں کا درست نمبر درج کریں)۔",
        nameReqErr: "پہلا اور آخری نام درج کرنا لازمی ہے۔",
        applyEditBtn: "💾 تبدیلیاں محفوظ کریں",
        cancelEditBtn: "منسوخ کریں",
        lblRegDate: "رجسٹریشن کی تاریخ",
        lblConfirm15: "15 سال کے بعد تصدیق شدہ",
        natPh: "نارویجن / پاکستانی...",
        clearLocalBtn: "🔒 مقامی فہرست صاف کریں (GDPR)",
        clearLocalConfirm: "کیا آپ اس براؤزر سے ارکان کا مقامی ریکارڈ حذف کرنا چاہتے ہیں؟"
      },
      fa: {
        editHead: "✏️ ویرایش اطلاعات عضو",
        fnrWarn: "هشدار: شماره ملی اطلاعات حساس (GDPR) است. تغییرات تنها پس از تأیید ذخیره می‌شود.",
        confirmFnrChange: "⚠️ تأیید: شما در حال تغییر شماره ملی این عضو هستید! آیا مطمئن هستید؟",
        invalidFnrMsg: "❌ شماره ملی نامعتبر است (۱۱ رقم معتبر وارد کنید).",
        nameReqErr: "وارد کردن نام و تخلص الزامی است.",
        applyEditBtn: "💾 ذخیره تغییرات",
        cancelEditBtn: "انصراف",
        lblRegDate: "تاریخ ثبت‌نام",
        lblConfirm15: "تأیید پس از سن ۱۵ سالگی",
        natPh: "افغانستانی / نارویژی...",
        clearLocalBtn: "🔒 پاک کردن فهرست محلی (GDPR)",
        clearLocalConfirm: "آیا می‌خواهید فهرست محلی اعضا را از این مرورگر پاک کنید؟"
      },
      ps: {
        editHead: "✏️ د غړي معلومات سمول",
        fnrWarn: "خبرتیا: ملي شمېره حساس معلومات (GDPR) دي. بدلونونه یوازې له تایید وروسته ثبتېږي.",
        confirmFnrChange: "⚠️ تایید: تاسو د دې غړي ملي شمېره بدلوئ! آیا ډاډه یاست؟",
        invalidFnrMsg: "❌ ناسم ملي شمېره (۱۱ معتبر عددونه ولیکئ).",
        nameReqErr: "نوم او تخلص لیکل اړین دي.",
        applyEditBtn: "💾 بدلونونه ثبت کړئ",
        cancelEditBtn: "لغوه",
        lblRegDate: "د ثبت نېټه",
        lblConfirm15: "له ۱۵ کلنۍ وروسته تایید شوی",
        natPh: "افغان / نارویژي...",
        clearLocalBtn: "🔒 سیمه‌ییز لیست پاکول (GDPR)",
        clearLocalConfirm: "آیا غواړئ د دې براوزر څخه د غړو سیمه‌ییز ریکارډ پاک کړئ؟"
      },
      so: {
        editHead: "✏️ Wax ka beddel xogta xubinta",
        fnrWarn: "Digniin: Lambarka aqoonsigu waa xog xasaasi ah. Isbeddelka waxaa la kaydiyaa kaliya kaddib xaqiijin.",
        confirmFnrChange: "⚠️ Xaqiijin: Waxaad beddelaysaa lambarka aqoonsiga xubintan! Ma hubtaa?",
        invalidFnrMsg: "❌ Lambar aqoonsi oo aan sax ahayn (waa inuu yahay 11 lambar).",
        nameReqErr: "Magaca hore iyo kan dambe waa waajib.",
        applyEditBtn: "💾 Kaydi isbeddelka",
        cancelEditBtn: "Jooji",
        lblRegDate: "Taariikhda diiwaangelinta",
        lblConfirm15: "La xaqiijiyay 15 sano kaddib",
        natPh: "Norwiiji / Soomaali...",
        clearLocalBtn: "🔒 Nadiifi diiwaanka (GDPR)",
        clearLocalConfirm: "Ma hubtaa inaad ka tirtirto diiwaanka xubnaha biraawsarkan?"
      },
      tr: {
        editHead: "✏️ Üye Bilgilerini Düzenle",
        fnrWarn: "Uyarı: Kimlik numarası hassas bir bilgidir. Değişiklikler yalnızca onaydan sonra kaydedilir.",
        confirmFnrChange: "⚠️ Onay: Bu üyenin kimlik numarasını değiştirmek üzeresiniz! Emin misiniz?",
        invalidFnrMsg: "❌ Geçersiz kimlik numarası (11 haneli geçerli bir numara girin).",
        nameReqErr: "Ad ve soyad alanları zorunludur.",
        applyEditBtn: "💾 Değişiklikleri Kaydet",
        cancelEditBtn: "İptal",
        lblRegDate: "Kayıt Tarihi",
        lblConfirm15: "15 yaş sonrası onaylandı",
        natPh: "Norveç / Türk...",
        clearLocalBtn: "🔒 Yerel Kaydı Temizle (GDPR)",
        clearLocalConfirm: "Bu tarayıcıdaki yerel üye kaydı temizlensin mi? (Önce CSV dışa aktarın.)"
      },
      ku: {
        editHead: "✏️ Agahiyên Endamê Biguherîne",
        fnrWarn: "Hişyarî: Hejmara nasnameyê agahiyeke hesas e. Guhertin tenê piştî piştrastkirinê têne tomarkirin.",
        confirmFnrChange: "⚠️ Piştrastkirin: Hûn li ber guhertina hejmara nasnameyê ne! Hûn piştrast in?",
        invalidFnrMsg: "❌ Hejmara nasnameyê ne rast e (divê 11 reqem be).",
        nameReqErr: "Nav û paşnav pêwîst in.",
        applyEditBtn: "💾 Guhertinan tomar bike",
        cancelEditBtn: "Betal",
        lblRegDate: "Dîroka tomarkirinê",
        lblConfirm15: "Piştî 15 saliyê hatiye piştrastkirin",
        natPh: "Norwêcî / Kurdî...",
        clearLocalBtn: "🔒 Tomara herêmî paqij bike (GDPR)",
        clearLocalConfirm: "Hûn dixwazin tomara endaman ji vê gerokê paqij bikin?"
      }
    };
    const L = { ...(MEM_I18N[lang] || MEM_I18N.nb), lblNat: natLbl };

    const editFormHtml = editM ? `
      <div id="adm-mem-edit-card" style="border:2px solid var(--gold);border-radius:12px;padding:14px;margin-bottom:14px;background:#fdfaf3;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <strong style="color:var(--andalus-deep);font-size:1rem;">${escapeHtml(L.editHead)}: ${escapeHtml(editM.firstName)} ${escapeHtml(editM.lastName)}</strong>
          <button type="button" class="btn btn-outline btn-sm" id="adm-mem-edit-cancel">${escapeHtml(L.cancelEditBtn)}</button>
        </div>
        <div class="alert-box alert-warn" style="font-size:0.82rem;margin-bottom:10px;">⚠️ ${escapeHtml(L.fnrWarn)}</div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(tMain("lblFirstName"))}</label>
            <input type="text" id="em-fn" class="form-control" value="${escapeHtml(editM.firstName || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblLastName"))}</label>
            <input type="text" id="em-ln" class="form-control" value="${escapeHtml(editM.lastName || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblFnr"))} <span style="color:#b45309;font-weight:700;">(⚠️)</span></label>
            <input type="text" id="em-fnr" class="form-control" maxlength="11" value="${escapeHtml(editM.fnr || "")}" data-orig-fnr="${escapeHtml(editM.fnr || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.lblNat)}</label>
            <input type="text" id="em-nat" class="form-control" value="${escapeHtml(editM.nationality || "")}" placeholder="${escapeHtml(L.natPh)}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblPhone"))}</label>
            <input type="tel" id="em-ph" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" value="${escapeHtml(editM.phone || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblEmail"))}</label>
            <input type="email" id="em-email" class="form-control" value="${escapeHtml(editM.email || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tMain("lblAddress"))}</label>
            <input type="text" id="em-addr" class="form-control" value="${escapeHtml(editM.address || "")}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("colGroup"))}</label>
            <select id="em-grp" class="form-control">
              ${groups.map(g => `<option value="${g.key}" ${(editM.group || "all") === g.key ? "selected" : ""}>${escapeHtml(pickLang(g.labels, lang))}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(tAdm("colStatus"))}</label>
            <select id="em-status" class="form-control">
              <option value="active" ${editM.status !== "withdrawn" ? "selected" : ""}>${escapeHtml(tAdm("statusActive"))}</option>
              <option value="withdrawn" ${editM.status === "withdrawn" ? "selected" : ""}>${escapeHtml(tAdm("statusWithdrawn"))}</option>
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.lblRegDate)}</label>
            <input type="date" id="em-reg" class="form-control" value="${escapeHtml(editM.registeredAt || getHarstadTodayISO())}" />
          </div>
          <div class="form-group" style="display:flex;align-items:center;padding-top:10px;grid-column:1/-1;">
            <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-weight:700;">
              <input type="checkbox" id="em-conf15" ${editM.confirmedAfter15 ? "checked" : ""} />
              <span>${escapeHtml(L.lblConfirm15)}</span>
            </label>
          </div>
        </div>
        <div id="adm-mem-edit-err" class="alert-box alert-error" style="display:none;"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <button type="button" class="btn btn-primary" id="adm-mem-edit-save">${escapeHtml(L.applyEditBtn)}</button>
          <button type="button" class="btn btn-outline" id="adm-mem-edit-cancel-2">${escapeHtml(L.cancelEditBtn)}</button>
        </div>
      </div>
    ` : "";

    const rows = list.map(m => {
      const parsed = parseNorwegianFnr(m.fnr);
      const ageNow = parsed.valid ? parsed.ageNow : "—";
      const ageReg = parsed.valid ? parsed.calcAgeAt(m.registeredAt) : "—";
      const isUnder15 = wasRegisteredBefore15(m);
      const badge15 = isUnder15
        ? (m.confirmedAfter15
            ? `<span style="background:#d1fae5;color:#065f46;padding:2px 7px;border-radius:99px;font-size:0.74rem;font-weight:700;">✅ ${escapeHtml(tAdm("confirmed15"))}</span>`
            : `<span style="background:#fef3c7;color:#92400e;padding:2px 7px;border-radius:99px;font-size:0.74rem;font-weight:700;">⚠️ ${escapeHtml(tAdm("needs15Confirm"))}</span>`)
        : "";
      return `
        <tr style="${editingMemberId === m.id ? "background:#fef9c3;" : ""}">
          <td><strong>${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</strong><br/>${badge15}</td>
          <td dir="ltr" style="white-space:nowrap;"><span class="fnr-mask-val" data-fnr-full="${escapeHtml(m.fnr)}" data-fnr-masked="1">${escapeHtml(String(m.fnr || "").length >= 6 ? String(m.fnr).slice(0, 6) + " •••••" : "••••••")}</span> <button type="button" class="btn btn-outline btn-sm btn-toggle-fnr" style="padding:1px 6px;font-size:0.72rem;" title="GDPR: Vis / Skjul">👁️</button></td>
          <td>${escapeHtml(m.nationality || "—")}</td>
          <td>${ageNow} / ${ageReg}</td>
          <td dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;white-space:nowrap;">${escapeHtml(m.phone)}</td>
          <td style="white-space:normal;min-width:140px;">${escapeHtml(m.address)}</td>
          <td>${escapeHtml(m.group || "all")}</td>
          <td style="white-space:normal;min-width:130px;">${m.status === "withdrawn"
            ? `<span style="color:var(--danger);font-weight:700;">${escapeHtml(tAdm("statusWithdrawn"))}</span>${m.withdrawnAt ? `<br/><small>📅 ${escapeHtml(m.withdrawnAt)}</small>` : ""}${m.withdrawReason ? `<br/><small style="color:var(--ink-muted);">📝 ${escapeHtml(m.withdrawReason)}</small>` : ""}`
            : `<span style="color:var(--success);font-weight:700;">${escapeHtml(tAdm("statusActive"))}</span>${m.registeredAt ? `<br/><small>📅 ${escapeHtml(m.registeredAt)}</small>` : ""}`
          }</td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm adm-edit-mem" data-id="${m.id}">${escapeHtml(tMain("btnEdit"))}</button>
            ${isUnder15 && !m.confirmedAfter15 ? `<button type="button" class="btn btn-gold btn-sm adm-conf15-mem" data-id="${m.id}">${escapeHtml(tAdm("markConfirmed"))}</button>` : ""}
            <button type="button" class="btn btn-danger btn-sm adm-del-mem" data-id="${m.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>`;
    }).join("");

    box.innerHTML = `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("membersHead"))} (${list.length})</h4>

      <div id="adm-mem-status" class="alert-box alert-success" style="display:none;margin-bottom:10px;"></div>
      ${editFormHtml}

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;align-items:center;">
        <input type="search" id="adm-mem-search" class="form-control" style="flex:1;min-width:220px;" value="${escapeHtml(memberSearchQuery)}" placeholder="${escapeHtml(tMain("searchMembersPh"))}" />
        <button type="button" class="btn ${memberFilterMode === "all" ? "btn-primary" : "btn-outline"} btn-sm" id="adm-mem-f-all">${escapeHtml(tMain("allMembersBtn"))} (${(STORE.members || []).length})</button>
        <button type="button" class="btn ${memberFilterMode === "active" ? "btn-primary" : "btn-outline"} btn-sm" id="adm-mem-f-act">✅ ${escapeHtml(tAdm("statusActive"))} (${(STORE.members || []).filter(m => m.status !== "withdrawn").length})</button>
        <button type="button" class="btn ${memberFilterMode === "withdrawn" ? "btn-danger" : "btn-outline"} btn-sm" id="adm-mem-f-wd">${escapeHtml(tAdm("statusWithdrawn"))} (${(STORE.members || []).filter(m => m.status === "withdrawn").length})</button>
        <button type="button" class="btn ${memberFilterMode === "under15" ? "btn-gold" : "btn-outline"} btn-sm" id="adm-mem-f-u15">⚠️ ${escapeHtml(tMain("under15ReportBtn"))} (${(STORE.members || []).filter(m => m.status !== "withdrawn" && wasRegisteredBefore15(m) && !m.confirmedAfter15).length})</button>
        <label class="btn btn-outline btn-sm" style="cursor:pointer;">
          📥 ${escapeHtml(tMain("btnImportExcel"))}
          <input type="file" id="adm-mem-import-file" accept=".xlsx,.xls,.csv,.tsv" style="display:none;" />
        </label>
        <button type="button" class="btn btn-outline btn-sm" id="adm-mem-export">📤 ${escapeHtml(tMain("btnExport"))}</button>
        <button type="button" class="btn btn-primary btn-sm" id="adm-mem-print"><img src="images/icon-print.png?v=12.19" class="btn-ico-inline" alt="" /> ${escapeHtml(tMain("btnPrint"))}</button>
        <button type="button" class="btn btn-danger btn-sm" id="adm-mem-clear-local">${escapeHtml(L.clearLocalBtn)}</button>
      </div>

      <details style="border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:12px;background:#f8fbff;">
        <summary style="cursor:pointer;font-weight:800;color:var(--andalus-royal);">${escapeHtml(tAdm("btnAddMember"))}</summary>
        <div class="form-grid-2" style="margin-top:10px;">
          <div class="form-group"><label>${escapeHtml(tMain("lblFirstName"))}</label><input type="text" id="nm-fn" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblLastName"))}</label><input type="text" id="nm-ln" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblFnr"))}</label><input type="text" id="nm-fnr" class="form-control" maxlength="11" /></div>
          <div class="form-group"><label>${escapeHtml(L.lblNat)}</label><input type="text" id="nm-nat" class="form-control" placeholder="${escapeHtml(L.natPh)}" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblPhone"))}</label><input type="tel" id="nm-ph" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="+47 ..." /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblEmail"))}</label><input type="email" id="nm-email" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tMain("lblAddress"))}</label><input type="text" id="nm-addr" class="form-control" /></div>
          <div class="form-group"><label>${escapeHtml(tAdm("colGroup"))}</label><select id="nm-grp" class="form-control">${groupOpts}</select></div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="adm-mem-add-save">${escapeHtml(tMain("btnSave"))}</button>
      </details>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(tAdm("colName"))}</th>
              <th>${escapeHtml(tAdm("colFnr"))}</th>
              <th>${escapeHtml(L.lblNat)}</th>
              <th>${escapeHtml(tAdm("colAge"))}</th>
              <th>${escapeHtml(tAdm("colPhone"))}</th>
              <th>${escapeHtml(tAdm("colAddress"))}</th>
              <th>${escapeHtml(tAdm("colGroup"))}</th>
              <th>${escapeHtml(tAdm("colStatus"))}</th>
              <th>${escapeHtml(tAdm("colActions"))}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    // Inputs inside #adm-mem-edit-card do NOT mutate STORE automatically.
    // Changes are saved ONLY upon clicking #adm-mem-edit-save ("التعديل لاعتماد التعديلات").
    const cancelEdit = () => {
      editingMemberId = null;
      renderAdmMembers();
    };
    const c1 = document.getElementById("adm-mem-edit-cancel");
    const c2 = document.getElementById("adm-mem-edit-cancel-2");
    if (c1) c1.addEventListener("click", cancelEdit);
    if (c2) c2.addEventListener("click", cancelEdit);

    const saveEditBtn = document.getElementById("adm-mem-edit-save");
    if (saveEditBtn && editM) {
      saveEditBtn.addEventListener("click", () => {
        const errBox = document.getElementById("adm-mem-edit-err");
        const fn = document.getElementById("em-fn").value.trim();
        const ln = document.getElementById("em-ln").value.trim();
        const newFnr = document.getElementById("em-fnr").value.replace(/\D/g, "");
        const origFnr = String(editM.fnr || "").replace(/\D/g, "");

        if (!fn || !ln) {
          if (errBox) {
            errBox.style.display = "block";
            errBox.textContent = L.nameReqErr;
          }
          return;
        }

        if (newFnr) {
          const parsedFnr = parseNorwegianFnr(newFnr);
          if (!parsedFnr.valid) {
            if (errBox) {
              errBox.style.display = "block";
              errBox.textContent = L.invalidFnrMsg;
            }
            return;
          }
        }

        // Require explicit confirmation alert when National ID (Fødselsnummer) is modified
        if (newFnr !== origFnr) {
          if (!confirm(L.confirmFnrChange)) {
            return;
          }
        }

        const idx = (STORE.members || []).findIndex(x => x.id === editM.id);
        if (idx >= 0) {
          STORE.members[idx] = {
            ...STORE.members[idx],
            firstName: fn,
            lastName: ln,
            fnr: newFnr,
            nationality: document.getElementById("em-nat").value.trim(),
            phone: normalizeNorwayPhone(document.getElementById("em-ph").value),
            email: document.getElementById("em-email").value.trim(),
            address: document.getElementById("em-addr").value.trim(),
            group: document.getElementById("em-grp").value,
            status: document.getElementById("em-status").value,
            registeredAt: document.getElementById("em-reg").value || STORE.members[idx].registeredAt,
            confirmedAfter15: document.getElementById("em-conf15").checked
          };
        }

        editingMemberId = null;
        saveStore(true);
        renderAdmMembers();
        const st = document.getElementById("adm-mem-status");
        if (st) { st.style.display = "block"; st.textContent = "✅ " + tAdm("savedOk"); }
      });
    }

    document.getElementById("adm-mem-search").addEventListener("input", (e) => {
      memberSearchQuery = e.target.value;
      if (window._nksMemSearchTimer) clearTimeout(window._nksMemSearchTimer);
      window._nksMemSearchTimer = setTimeout(() => {
        renderAdmMembers();
        const el = document.getElementById("adm-mem-search");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      }, 180);
    });
    document.getElementById("adm-mem-f-all").addEventListener("click", () => { memberFilterMode = "all"; renderAdmMembers(); });
    document.getElementById("adm-mem-f-act").addEventListener("click", () => { memberFilterMode = "active"; renderAdmMembers(); });
    document.getElementById("adm-mem-f-wd").addEventListener("click", () => { memberFilterMode = "withdrawn"; renderAdmMembers(); });
    document.getElementById("adm-mem-f-u15").addEventListener("click", () => { memberFilterMode = "under15"; renderAdmMembers(); });

    document.getElementById("adm-mem-import-file").addEventListener("change", (e) => {
      if (!e.target.files[0]) return;
      importMembersSpreadsheet(e.target.files[0], (imported) => {
        if (!imported.length) return;
        STORE.members = [...imported, ...(STORE.members || [])];
        saveStore(true);
        renderAdmMembers();
        alert(`${tAdm("importDone")} ${imported.length}`);
      });
    });

    document.getElementById("adm-mem-export").addEventListener("click", () => {
      const header = ["Fornavn", "Etternavn", "Fødselsnummer", "Nasjonalitet", "Telefon", "E-post", "Adresse", "Gruppe", "Status", "Registrert", "Før15År"];
      const csvLines = [header.join(";")].concat(list.map(m => [
        m.firstName, m.lastName, m.fnr, m.nationality || "", m.phone, m.email, m.address, m.group, m.status, m.registeredAt, wasRegisteredBefore15(m) ? "JA" : "NEI"
      ].map(sanitizeCsvCell).join(";")));
      const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = memberFilterMode === "under15" ? "NKS-Medlemmer-Under15-Bekreftelse.csv" : "NKS-Medlemsregister.csv";
      a.click();
    });

    document.getElementById("adm-mem-print").addEventListener("click", () => {
      const pr = document.getElementById("print-root");
      if (!pr) return;
      const reportTitle = memberFilterMode === "under15" ? tMain("under15ReportBtn") : tAdm("membersHead");
      const memTable = `
        <table class="print-prayer-table">
          <thead><tr><th>#</th><th>${escapeHtml(tAdm("colName"))}</th><th>${escapeHtml(tAdm("colFnr"))}</th><th>${escapeHtml(L.lblNat)}</th><th>${escapeHtml(tAdm("colPhone"))}</th><th>${escapeHtml(tAdm("colAddress"))}</th><th>${escapeHtml(tAdm("colStatus"))}</th></tr></thead>
          <tbody>${list.map((m, i) => `<tr><td>${i + 1}</td><td>${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</td><td dir="ltr" style="direction:ltr;unicode-bidi:isolate;white-space:nowrap;">${escapeHtml(m.fnr)}</td><td>${escapeHtml(m.nationality || "—")}</td><td dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;white-space:nowrap;">${escapeHtml(m.phone)}</td><td>${escapeHtml(m.address)}</td><td>${escapeHtml(m.status)}</td></tr>`).join("")}</tbody>
        </table>`;
      const memHtml = (typeof window.NKS_BUILD_PRINT_LAYOUT === "function")
        ? window.NKS_BUILD_PRINT_LAYOUT({
            title: `Nor Kultursenter — ${reportTitle}`,
            subtitle: `${tMain("footerOrgNr")} • ${new Date().toLocaleDateString()} • ${list.length}`,
            bodyHtml: memTable,
            directUrl: "https://norkultursenter.no/"
          })
        : memTable;
      if (typeof window.NKS_PRINT_OR_PDF === "function") {
        window.NKS_PRINT_OR_PDF(memHtml, "NKS-Harstad-Members.pdf", reportTitle);
      } else {
        pr.innerHTML = memHtml;
        window.print();
      }
    });

    document.getElementById("adm-mem-add-save").addEventListener("click", () => {
      const fn = document.getElementById("nm-fn").value.trim();
      const ln = document.getElementById("nm-ln").value.trim();
      const fnr = document.getElementById("nm-fnr").value.replace(/\D/g, "");
      if (!fn || !ln) return;
      STORE.members.unshift({
        id: "m_" + Date.now(),
        firstName: fn,
        lastName: ln,
        fnr,
        nationality: document.getElementById("nm-nat").value.trim(),
        phone: normalizeNorwayPhone(document.getElementById("nm-ph").value),
        email: document.getElementById("nm-email").value.trim(),
        address: document.getElementById("nm-addr").value.trim(),
        group: document.getElementById("nm-grp").value,
        status: "active",
        registeredAt: getHarstadTodayISO(),
        confirmedAfter15: false
      });
      saveStore(true);
      renderAdmMembers();
    });

    box.querySelectorAll(".adm-edit-mem").forEach(b => b.addEventListener("click", () => {
      editingMemberId = b.dataset.id;
      renderAdmMembers();
      const card = document.getElementById("adm-mem-edit-card");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));

    box.querySelectorAll(".adm-conf15-mem").forEach(b => b.addEventListener("click", () => {
      const m = STORE.members.find(x => x.id === b.dataset.id);
      if (m) { m.confirmedAfter15 = true; saveStore(true); renderAdmMembers(); }
    }));

    const clrLocalMemBtn = document.getElementById("adm-mem-clear-local");
    if (clrLocalMemBtn) clrLocalMemBtn.addEventListener("click", () => {
      if (!confirm(L.clearLocalConfirm)) return;
      STORE.members = [];
      editingMemberId = null;
      saveStore(true);
      renderAdmMembers();
    });

    box.querySelectorAll(".adm-del-mem").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tAdm("confirmDel"))) return;
      if (editingMemberId === b.dataset.id) editingMemberId = null;
      STORE.members = STORE.members.filter(x => x.id !== b.dataset.id);
      saveStore(true); renderAdmMembers();
    }));
  }

  // ---- TAB 6: BULK SMS BY GROUP (+47 Normalized & Gateway Ready) ----
  function renderAdmSms() {
    const box = document.getElementById("adm-sms");
    if (!box) return;
    const lang = getLang();
    const groups = [
      ...(STORE.settings.smsGroups || []),
      { key: "__under15__", labels: { nb: tMain("under15ReportBtn"), en: tMain("under15ReportBtn"), ar: tMain("under15ReportBtn"), so: tMain("under15ReportBtn"), tr: tMain("under15ReportBtn"), ku: tMain("under15ReportBtn"), ur: tMain("under15ReportBtn"), fa: tMain("under15ReportBtn"), ps: tMain("under15ReportBtn") } }
    ];

    box.innerHTML = `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(tAdm("smsHead"))}</h4>
      <div class="alert-box alert-info">${escapeHtml(tAdm("smsGatewayNote"))}</div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblTargetGroup"))}</label>
        <select id="adm-sms-grp" class="form-control">
          ${groups.map(g => `<option value="${g.key}">${escapeHtml(pickLang(g.labels, lang))}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblRecipients"))} <strong id="adm-sms-count">0</strong></label>
        <textarea id="adm-sms-numbers" rows="3" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;font-family:monospace;" readonly></textarea>
      </div>
      <div class="adm-sms-tpl-bar" id="adm-sms-tpls"></div>
      <div class="form-group">
        <label>${escapeHtml(tAdm("lblSmsMsg"))} (<span id="adm-sms-chars">0</span> / <span id="adm-sms-seg-max">160</span> • <strong id="adm-sms-segs">1 SMS</strong>)</label>
        <textarea id="adm-sms-msg" rows="4" class="form-control"></textarea>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline" id="adm-sms-export">📤 ${escapeHtml(tAdm("btnExportSms"))}</button>
        <button type="button" class="btn btn-primary" id="adm-sms-send">📲 ${escapeHtml(tAdm("btnSendSms"))}</button>
      </div>
      <div id="adm-sms-status" class="alert-box alert-success" style="display:none;margin-top:12px;"></div>
    `;

    function getTargetPhones() {
      const grp = document.getElementById("adm-sms-grp").value;
      const active = (STORE.members || []).filter(m => m.status !== "withdrawn");
      const filtered = grp === "all" ? active
        : grp === "__under15__" ? active.filter(m => wasRegisteredBefore15(m) && !m.confirmedAfter15)
        : active.filter(m => m.group === grp);
      const unique = [...new Set(filtered.map(m => normalizeNorwayPhone(m.phone)).filter(p => /^\+\d{8,15}$/.test(p)))];
      document.getElementById("adm-sms-count").textContent = unique.length;
      document.getElementById("adm-sms-numbers").value = unique.join(", ");
      return unique;
    }

    document.getElementById("adm-sms-grp").addEventListener("change", getTargetPhones);
    const smsTemplates = {
      nb: [
        ["🕌 Fredagsbønn", "Salam! Påminnelse om fredagsbønn (Jumuah) kl. 12:30 ved Nor Kultursenter, Strandgata 19. Velkommen!"],
        ["🏛️ Generalforsamling", "Innkalling til generalforsamling ved Nor Kultursenter (Strandgata 19). Se tid og agenda på norkultursenter.no."],
        ["🌙 Eid Mubarak", "Eid Mubarak! Nor Kultursenter ønsker deg og familien en velsignet og gledelig høytid."],
        ["📖 Koranskolen", "Hei foresatte! Påminnelse om Koranskolen i helgen ved Nor Kultursenter. Vel møtt!"]
      ],
      en: [
        ["🕌 Friday Prayer", "Salam! Reminder: Friday Prayer (Jumuah) at 12:30 at Nor Kultursenter, Strandgata 19. Welcome!"],
        ["🏛️ General Assembly", "Invitation to the General Assembly at Nor Kultursenter (Strandgata 19). Details on norkultursenter.no."],
        ["🌙 Eid Mubarak", "Eid Mubarak! Nor Kultursenter wishes you and your family a blessed and joyful Eid."],
        ["📖 Quran School", "Dear parents, reminder about weekend Quran School classes at Nor Kultursenter."]
      ],
      ar: [
        ["🕌 صلاة الجمعة", "السلام عليكم، تذكير بموعد صلاة الجمعة الساعة 12:30 في مركز نور الثقافي (Strandgata 19)."],
        ["🏛️ الجمعية العمومية", "دعوة كريمة لحضور اجتماع الجمعية العمومية لمركز نور الثقافي في Strandgata 19. التفاصيل على norkultursenter.no."],
        ["🌙 تهنئة بالعيد", "عيدكم مبارك وكل عام وأنتم بخير! يتمنى لكم مركز نور الثقافي عيداً سعيداً."],
        ["📖 مدرسة القرآن", "أولياء الأمور الكرام، تذكير بموعد دروس مدرسة القرآن الكريم في عطلة نهاية الأسبوع في مقر المركز."]
      ],
      so: [
        ["🕌 Salaadda Jimcaha", "Salaamu calaykum! Xusuusin: Salaadda Jimcaha 12:30 ee Nor Kultursenter, Strandgata 19."],
        ["🏛️ Golaha Guud", "Casuumaad shirka Golaha Guud ee Nor Kultursenter (Strandgata 19). Faahfaahinta: norkultursenter.no."],
        ["🌙 Ciid Mubarak", "Ciid Mubarak! Nor Kultursenter waxay idiin rajaynaysaa ciid barakaysan."],
        ["📖 Dugsiga Quraanka", "Waalidiinta sharafta leh, xusuusin casharrada Dugsiga Quraanka ee dhammaadka toddobaadka."]
      ],
      tr: [
        ["🕌 Cuma Namazı", "Selam! Hatırlatma: Cuma Namazı saat 12:30'da Nor Kultursenter'da (Strandgata 19)."],
        ["🏛️ Genel Kurul", "Nor Kultursenter (Strandgata 19) Genel Kurul toplantısına davetlisiniz. Detaylar: norkultursenter.no."],
        ["🌙 Bayram Tebriği", "Bayramınız mübarek olsun! Nor Kultursenter ailenize hayırlı bayramlar diler."],
        ["📖 Kur'an Okulu", "Değerli veliler, hafta sonu Kur'an Okulu derslerini hatırlatırız."]
      ],
      ku: [
        ["🕌 Nimêja Înê", "Silav! Bîranîn: Nimêja Înê saet 12:30 li Nor Kultursenter (Strandgata 19)."],
        ["🏛️ Civata Giştî", "Vexwendin ji bo Civata Giştî ya Nor Kultursenter (Strandgata 19). Hûrgulî: norkultursenter.no."],
        ["🌙 Cejna we Pîroz", "Cejna we pîroz be! Nor Kultursenter cejneke xweş ji we û malbata we re dixwaze."],
        ["📖 Dibistana Quranê", "Dê û bavên hêja, bîranîna dersên dawiya hefteyê yên Dibistana Quranê."]
      ],
      ur: [
        ["🕌 نمازِ جمعہ", "السلام علیکم! یاددہانی: نمازِ جمعہ 12:30 بجے نور کلچرل سینٹر (Strandgata 19) میں ادا کی جائے گی۔"],
        ["🏛️ جنرل اسمبلی", "نور کلچرل سینٹر کے جنرل اسمبلی اجلاس میں شرکت کی دعوت۔ تفصیلات: norkultursenter.no۔"],
        ["🌙 عید مبارک", "عید مبارک! نور کلچرل سینٹر کی جانب سے آپ اور اہلِ خانہ کو دلی مبارکباد۔"],
        ["📖 قرآن اسکول", "معزز والدین، ہفتہ وار قرآن اسکول کلاسز کی یاددہانی۔"]
      ],
      fa: [
        ["🕌 نماز جمعه", "سلام علیکم! یادآوری: نماز جمعه ساعت 12:30 در مرکز فرهنگی نور (Strandgata 19) برگزار می‌شود."],
        ["🏛️ مجمع عمومی", "دعوت به نشست مجمع عمومی مرکز فرهنگی نور (Strandgata 19). جزئیات: norkultursenter.no."],
        ["🌙 عید مبارک", "عید مبارک! مرکز فرهنگی نور عیدی پرخیر و برکت برای شما و خانواده آرزو می‌کند."],
        ["📖 مکتب قرآن", "والدین گرامی، یادآوری صنف‌های آخر هفته مکتب قرآن کریم در مرکز."]
      ],
      ps: [
        ["🕌 د جمعې لمونځ", "سلام علیکم! یادونه: د جمعې لمونځ 12:30 بجې په نور کلتوري مرکز هارسټاد (Strandgata 19) کې دی."],
        ["🏛️ عمومي غونډه", "د هارسټاد نور کلتوري مرکز عمومي غونډې ته بلنه (Strandgata 19). تفصیل: norkultursenter.no."],
        ["🌙 اختر مبارک", "اختر مو مبارک شه! د هارسټاد نور کلتوري مرکز تاسو او کورنۍ ته د نیکمرغه اختر مبارکي وايي."],
        ["📖 د قرآن مدرسه", "درنو والدینو، د اونۍ پای د قرآن مدرسې درسونو یادونه."]
      ]
    };
    const activeTpls = smsTemplates[lang] || smsTemplates.nb;
    const tplWrap = document.getElementById("adm-sms-tpls");
    const msgArea = document.getElementById("adm-sms-msg");
    function updateSmsCounter() {
      const txt = msgArea.value || "";
      const isUnicode = /[^\x00-\x7FæøåÆØÅ]/.test(txt);
      const singleMax = isUnicode ? 70 : 160;
      const multiMax = isUnicode ? 67 : 153;
      const segs = txt.length <= singleMax ? 1 : Math.ceil(txt.length / multiMax);
      document.getElementById("adm-sms-chars").textContent = txt.length;
      document.getElementById("adm-sms-seg-max").textContent = String(singleMax);
      document.getElementById("adm-sms-segs").textContent = `${segs} SMS${isUnicode ? " (Unicode)" : ""}`;
    }
    if (tplWrap) {
      tplWrap.innerHTML = activeTpls.map(([lbl, body], i) => `<button type="button" class="adm-sms-tpl-btn" data-tpl-i="${i}">${escapeHtml(lbl)}</button>`).join("");
      tplWrap.querySelectorAll("[data-tpl-i]").forEach(b => b.addEventListener("click", () => {
        msgArea.value = activeTpls[Number(b.dataset.tplI)][1];
        updateSmsCounter();
        msgArea.focus();
      }));
    }
    msgArea.addEventListener("input", updateSmsCounter);
    getTargetPhones();

    document.getElementById("adm-sms-export").addEventListener("click", () => {
      const nums = getTargetPhones();
      const msg = document.getElementById("adm-sms-msg").value.trim();
      const lines = ["Phone;Message"].concat(nums.map(n => `${sanitizeCsvCell(n)};${sanitizeCsvCell(msg)}`));
      const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "NKS-Bulk-SMS-Batch.csv";
      a.click();
    });

    document.getElementById("adm-sms-send").addEventListener("click", async () => {
      const nums = getTargetPhones();
      const msg = document.getElementById("adm-sms-msg").value.trim();
      const st = document.getElementById("adm-sms-status");
      if (!nums.length || !msg) return;
      if (isSafeHttpsUrl(STORE.settings.smsGatewayUrl)) {
        try {
          await fetch(STORE.settings.smsGatewayUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sender: STORE.settings.smsSenderName, recipients: nums, message: msg })
          });
        } catch {}
      }
      st.style.display = "block";
      st.textContent = `${tAdm("smsReadyMsg")} (${nums.length})`;
    });
  }

  // ---- TAB 6B: COMMUNITY OVERVIEW, ABOUT/MOSQUE TEXTS, MOSQUE RENOVATION PLAN & SECTION VISIBILITY ----
  let editingMosquePhaseId = null;
  function renderAdmCommunity() {
    const box = document.getElementById("adm-community");
    if (!box) return;
    const lang = getLang();
    const isAr = lang === "ar";
    STORE.visibility = mergeVisibility(STORE.visibility);
    STORE.communitySection = STORE.communitySection || buildDefaultCommunitySection();
    STORE.staticPages = STORE.staticPages || { about: {}, mosque: {} };
    const vis = STORE.visibility;
    const cs = STORE.communitySection;

    const COMM_I18N = {
      nb: {
        visHead: "Vis / Skjul seksjoner på forsiden", visTicker: "Nyhetsstripe", visCurrency: "Valutakurser (NOK / USD / EUR)",
        visWisdom: "Påminnelse-, vers- & dhikr-boks", visIcons: "Hurtigikoner på forsiden",
        visPillars: "Seksjon «Vårt fellesskap og kjerneaktiviteter»", visNews: "Seksjon «Siste nyheter & aktiviteter»",
        saveVis: "Lagre visningsvalg", commHead: "Rediger fellesskapsseksjon og de 3 kortene (med vis/skjul pr. kort)",
        secTitle: "Seksjonstittel", secSub: "Undertekst for seksjonen", cardShow: "Vis dette kortet på forsiden",
        cardIcon: "Enhetlig ikon", cardTitle: "Korttittel", cardDesc: "Beskrivelse", cardBtn: "Knappetekst",
        cardTarget: "Målmodal for knappen", saveComm: "Lagre fellesskapskort (auto-oversett alle 9 språk)",
        pagesHead: "Rediger innhold for «Om senteret» og «Vår moské»", aboutLbl: "Tekst i «Om senteret»",
        mosqueLbl: "Tekst i «Vår moské»", savePages: "Lagre «Om senteret» & «Vår moské»",
        icMosque: "Moské", icAbout: "Om senteret", icQuran: "Koranen / Koranskolen", icMember: "Medlem / Styre",
        icBylaws: "Vedtekter", icGallery: "Galleri", icVipps: "Støtt oss", icContact: "Kontakt", quranReaderLbl: "Den hellige Koranen"
      },
      en: {
        visHead: "Show / Hide Homepage Sections", visTicker: "News Ticker", visCurrency: "Exchange Rates (NOK / USD / EUR)",
        visWisdom: "Daily Reminder, Ayah & Dhikr Box", visIcons: "Homepage Quick Access Icons",
        visPillars: "Section «Our Community & Core Activities»", visNews: "Section «Latest News & Activities»",
        saveVis: "Save Visibility Settings", commHead: "Edit Community Overview & 3 Cards (show/hide per card)",
        secTitle: "Section Heading", secSub: "Section Subtitle", cardShow: "Show this card on Homepage",
        cardIcon: "Unified Icon", cardTitle: "Card Title", cardDesc: "Description", cardBtn: "Button Label",
        cardTarget: "Target Modal", saveComm: "Save Community Cards (auto-translate all 9 languages)",
        pagesHead: "Edit «About the Center» & «Our Mosque» Texts", aboutLbl: "«About the Center» Text",
        mosqueLbl: "«Our Mosque» Text", savePages: "Save «About» & «Our Mosque»",
        icMosque: "Mosque", icAbout: "About Center", icQuran: "Quran / Quran School", icMember: "Member / Board",
        icBylaws: "Bylaws", icGallery: "Gallery", icVipps: "Donate", icContact: "Contact", quranReaderLbl: "The Holy Quran (Book Reader)"
      },
      ar: {
        visHead: "التحكم بإظهار وإخفاء أقسام الصفحة الرئيسية", visTicker: "شريط الأخبار المتحرك", visCurrency: "شريط أسعار الصرف (NOK / USD / EUR)",
        visWisdom: "مربع الأذكار والتذكيرات العشوائية", visIcons: "شريط الأيقونات السريعة (12 أيقونة)",
        visPillars: "قسم «نبذة عن المجتمع وبرامجنا الأساسية»", visNews: "قسم «أحدث الأخبار والأنشطة»",
        saveVis: "حفظ إعدادات الظهور", commHead: "تعديل نبذة المجتمع والبطاقات الثلاث (مع إظهار أو إخفاء كل بطاقة)",
        secTitle: "عنوان القسم الرئيسي", secSub: "الوصف الفرعي للقسم", cardShow: "إظهار هذه البطاقة في الموقع",
        cardIcon: "الأيقونة الموحّدة", cardTitle: "عنوان البطاقة", cardDesc: "نص النبذة", cardBtn: "نص الزر",
        cardTarget: "النافذة التي يفتحها الزر", saveComm: "حفظ تعديلات نبذة المجتمع (وترجمة تلقائية لباقي اللغات)",
        pagesHead: "تعديل محتوى نافذتي «عن المركز» و«مسجدنا»", aboutLbl: "نص نافذة «عن المركز»",
        mosqueLbl: "نص نافذة «مسجدنا»", savePages: "حفظ نصوص «عن المركز» و«مسجدنا»",
        icMosque: "أيقونة المسجد", icAbout: "أيقونة المركز", icQuran: "أيقونة القرآن الكريم / مدرسة القرآن", icMember: "أيقونة العضوية / الإدارة",
        icBylaws: "أيقونة النظام الأساسي", icGallery: "أيقونة معرض الصور", icVipps: "أيقونة التبرع Vipps", icContact: "أيقونة التواصل", quranReaderLbl: "القرآن الكريم (تصفح كالكتاب)"
      },
      ur: {
        visHead: "ہوم پیج کے سیکشن دکھائیں / چھپائیں", visTicker: "نیوز ٹکر", visCurrency: "کرنسی ریٹس (NOK / USD / EUR)",
        visWisdom: "روزانہ یاددہانی اور اذکار باکس", visIcons: "فوری رسائی آئیکونز",
        visPillars: "کمیونٹی اور اہم پروگرام سیکشن", visNews: "تازہ ترین خبریں اور سرگرمیاں",
        saveVis: "ترتیبات محفوظ کریں", commHead: "کمیونٹی سیکشن اور تین کارڈز میں ترمیم",
        secTitle: "سیکشن عنوان", secSub: "ذیلی تفصیل", cardShow: "یہ کارڈ ہوم پیج پر دکھائیں",
        cardIcon: "آئیکون", cardTitle: "کارڈ عنوان", cardDesc: "تفصیل", cardBtn: "بٹن کا متن",
        cardTarget: "ہدف ونڈو", saveComm: "کمیونٹی کارڈز محفوظ کریں (9 زبانیں)",
        pagesHead: "«مرکز کے بارے میں» اور «ہماری مسجد» کے متن میں ترمیم", aboutLbl: "«مرکز کے بارے میں»",
        mosqueLbl: "«ہماری مسجد»", savePages: "متن محفوظ کریں",
        icMosque: "مسجد", icAbout: "مرکز", icQuran: "قرآن / قرآن اسکول", icMember: "رکنیت / بورڈ",
        icBylaws: "آئین", icGallery: "گیلری", icVipps: "عطیات", icContact: "رابطہ", quranReaderLbl: "قرآنِ کریم"
      },
      fa: {
        visHead: "نمایش / مخفی کردن بخش‌های صفحه اصلی", visTicker: "نوار اخبار", visCurrency: "نرخ اسعار (NOK / USD / EUR)",
        visWisdom: "باکس اذکار و یادآوری روزانه", visIcons: "آیکون‌های دسترسی سریع",
        visPillars: "بخش جامعه و برنامه‌های اساسی", visNews: "آخرین اخبار و فعالیت‌ها",
        saveVis: "ذخیره تنظیمات نمایش", commHead: "ویرایش بخش جامعه و سه کارت اساسی",
        secTitle: "عنوان بخش", secSub: "توضیح کوتاه", cardShow: "نمایش این کارت در صفحه اصلی",
        cardIcon: "آیکون", cardTitle: "عنوان کارت", cardDesc: "توضیح", cardBtn: "متن دکمه",
        cardTarget: "پنجره هدف", saveComm: "ذخیره کارت‌های جامعه (۹ زبان)",
        pagesHead: "ویرایش متن «درباره مرکز» و «مسجد ما»", aboutLbl: "«درباره مرکز»",
        mosqueLbl: "«مسجد ما»", savePages: "ذخیره متن صفحات",
        icMosque: "مسجد", icAbout: "مرکز", icQuran: "قرآن / مکتب قرآن", icMember: "عضویت / هیئت مدیره",
        icBylaws: "اساسنامه", icGallery: "گالری", icVipps: "کمک مالی", icContact: "تماس", quranReaderLbl: "قرآن کریم"
      },
      ps: {
        visHead: "د اصلي پاڼې برخې ښودل / پټول", visTicker: "د خبرونو پټۍ", visCurrency: "د اسعارو بیې (NOK / USD / EUR)",
        visWisdom: "د ورځنیو اذکارو بکس", visIcons: "د چټک لاسرسي آیکونونه",
        visPillars: "د ټولنې او بنسټیزو فعالیتونو برخه", visNews: "وروستي خبرونه او فعالیتونه",
        saveVis: "د ښودنې ترتیبات ثبتول", commHead: "د ټولنې برخه او درې کارډونه سمول",
        secTitle: "د برخې سرلیک", secSub: "لنډه تشریح", cardShow: "دا کارډ په اصلي پاڼه کې وښایاست",
        cardIcon: "آیکون", cardTitle: "د کارډ سرلیک", cardDesc: "تشریح", cardBtn: "د تڼۍ متن",
        cardTarget: "موخه کړکۍ", saveComm: "د ټولنې کارډونه ثبتول (۹ ژبې)",
        pagesHead: "د «مرکز په اړه» او «زموږ جومات» متنونه سمول", aboutLbl: "«د مرکز په اړه»",
        mosqueLbl: "«زموږ جومات»", savePages: "متنونه ثبت کړئ",
        icMosque: "جومات", icAbout: "مرکز", icQuran: "قرآن / قرآن مدرسه", icMember: "غړیتوب / پلاوی",
        icBylaws: "اساسنامه", icGallery: "ګالري", icVipps: "مرستې", icContact: "اړیکه", quranReaderLbl: "قرآن کریم"
      },
      so: {
        visHead: "Muuji / Qari Qaybaha Bogga Hore", visTicker: "Xariijinta Wararka", visCurrency: "Sarifka Lacagaha (NOK / USD / EUR)",
        visWisdom: "Sanduuqa Dikriga & Xusuusinta", visIcons: "Astaamaha Degdegga ah",
        visPillars: "Qaybta Bulshada & Hawlaha", visNews: "Qaybta Wararka & Hawlaha",
        saveVis: "Kaydi muuqashada", commHead: "Wax ka beddel qaybta bulshada & 3 kaar",
        secTitle: "Cinwaanka qaybta", secSub: "Qoraalka hoose", cardShow: "Ka muuji kaarkan bogga hore",
        cardIcon: "Astaanta", cardTitle: "Cinwaanka kaarka", cardDesc: "Sharaxaadda", cardBtn: "Qoraalka badhanka",
        cardTarget: "Daqadda bartilmaameedka", saveComm: "Kaydi kaararka (9 luqadood)",
        pagesHead: "Wax ka beddel «Nagu saabsan» & «Masjidkeenna»", aboutLbl: "Qoraalka «Nagu saabsan»",
        mosqueLbl: "Qoraalka «Masjidkeenna»", savePages: "Kaydi qoraallada",
        icMosque: "Masjid", icAbout: "Xarunta", icQuran: "Quraanka / Dugsiga", icMember: "Xubin / Guddi",
        icBylaws: "Xeerarka", icGallery: "Sawirro", icVipps: "Tabaruc", icContact: "Xiriir", quranReaderLbl: "Quraanka Kariimka"
      },
      tr: {
        visHead: "Ana Sayfa Bölümlerini Göster / Gizle", visTicker: "Haber Bandı", visCurrency: "Döviz Kurları (NOK / USD / EUR)",
        visWisdom: "Günlük Hatırlatma & Zikir Kutusu", visIcons: "Hızlı Erişim Simgeleri",
        visPillars: "«Topluluğumuz & Temel Faaliyetler» Bölümü", visNews: "«Son Haberler & Etkinlikler» Bölümü",
        saveVis: "Görünürlüğü Kaydet", commHead: "Topluluk Bölümünü ve 3 Kartı Düzenle",
        secTitle: "Bölüm Başlığı", secSub: "Bölüm Alt Başlığı", cardShow: "Bu kartı ana sayfada göster",
        cardIcon: "Simge", cardTitle: "Kart Başlığı", cardDesc: "Açıklama", cardBtn: "Düğme Metni",
        cardTarget: "Hedef Pencere", saveComm: "Topluluk Kartlarını Kaydet (9 dil)",
        pagesHead: "«Hakkımızda» ve «Camimiz» Metinlerini Düzenle", aboutLbl: "«Hakkımızda» Metni",
        mosqueLbl: "«Camimiz» Metni", savePages: "Metinleri Kaydet",
        icMosque: "Cami", icAbout: "Merkez", icQuran: "Kur'an / Kur'an Okulu", icMember: "Üyelik / Yönetim",
        icBylaws: "Tüzük", icGallery: "Galeri", icVipps: "Bağış", icContact: "İletişim", quranReaderLbl: "Kur'an-ı Kerim"
      },
      ku: {
        visHead: "Beşên Serûpelê Nîşan Bide / Veşêre", visTicker: "Şerîta Nûçeyan", visCurrency: "Nirxên Diravan (NOK / USD / EUR)",
        visWisdom: "Qutiya Zikir û Bîranînan", visIcons: "Îkonên Bilez",
        visPillars: "Beşa Civak û Çalakiyên Sereke", visNews: "Beşa Nûçe û Çalakiyan",
        saveVis: "Mîhengan tomar bike", commHead: "Beşa Civakê û 3 Kartan Biguherîne",
        secTitle: "Sernavê Beşê", secSub: "Binnivîs", cardShow: "Vê kartê li serûpelê nîşan bide",
        cardIcon: "Îkon", cardTitle: "Sernavê Kartê", cardDesc: "Danasîn", cardBtn: "Nivîsa Bişkokê",
        cardTarget: "Pencereya Armanc", saveComm: "Kartan tomar bike (9 ziman)",
        pagesHead: "Nivîsên «Derbarê Navendê» û «Mizgefta Me» Biguherîne", aboutLbl: "«Derbarê Navendê»",
        mosqueLbl: "«Mizgefta Me»", savePages: "Nivîsan tomar bike",
        icMosque: "Mizgeft", icAbout: "Navend", icQuran: "Qur'an / Dibistan", icMember: "Endam / Deste",
        icBylaws: "Rêzikname", icGallery: "Galerî", icVipps: "Bexş", icContact: "Têkilî", quranReaderLbl: "Qur'ana Pîroz"
      }
    };
    const L = COMM_I18N[lang] || COMM_I18N.nb;

    const iconChoices = [
      ["images/icon-mosque.png", L.icMosque],
      ["images/icon-about.png", L.icAbout],
      ["images/icon-quran-book.png", L.icQuran],
      ["images/icon-member.png", L.icMember],
      ["images/icon-bylaws.png", L.icBylaws],
      ["images/icon-gallery.png", L.icGallery],
      ["images/icon-vipps.png", L.icVipps],
      ["images/icon-encyclopedia.png", "Islamic Encyclopedia"],
      ["images/icon-deals.png", "Harstad Deals"],
      ["images/icon-harstad-guide.png", "Harstad & Halal"],
      ["images/icon-janazah.png", "Janazah"],
      ["images/icon-zakat.png", "Zakat & Fitr"],
      ["images/icon-contact.png", L.icContact]
    ];

    const modalChoices = [
      ["modal-about", tMain("ddAbout")],
      ["modal-board", tMain("ddBoard")],
      ["modal-quran-reader", L.quranReaderLbl],
      ["modal-quran-school", tMain("ddQuranSchool")],
      ["modal-mosque", tMain("ddMosque")],
      ["modal-gallery", tMain("ddGallery")],
      ["modal-bylaws", tMain("ddBylaws")],
      ["modal-membership", tMain("navMember")],
      ["modal-donate", tMain("btnDonate")],
      ["modal-encyclopedia", "Islamic Encyclopedia & Northern Norway"],
      ["modal-deals", "Harstad Deals & Discounts"],
      ["modal-harstad-guide", "Harstad Guide / Halal"],
      ["modal-janazah", "Janazah / Gravferd"],
      ["modal-zakat", "Zakat & Fitr Calculator"],
      ["modal-contact", tMain("navContact")]
    ];

    const pillarCardsEditor = (cs.pillars || []).map((pl, idx) => `
      <div style="border:1.5px solid var(--border);border-radius:12px;padding:12px;margin-bottom:12px;background:${pl.visible !== false ? "#ffffff" : "#f8fafc"};opacity:${pl.visible !== false ? "1" : "0.75"};">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <strong style="color:var(--andalus-royal);display:inline-flex;align-items:center;gap:8px;">
            <img src="${escapeHtml(pl.icon || "images/icon-about.png")}" style="width:28px;height:28px;object-fit:contain;" />
            #${idx + 1}: ${escapeHtml(pickLang(pl.title, lang))}
          </strong>
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;font-weight:800;cursor:pointer;color:var(--andalus-deep);">
            <input type="checkbox" class="adm-pl-vis" data-idx="${idx}" ${pl.visible !== false ? "checked" : ""} />
            <span>${escapeHtml(L.cardShow)}</span>
          </label>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(L.cardIcon)}</label>
            <select class="form-control adm-pl-icon" data-idx="${idx}">
              ${iconChoices.map(([v, t]) => `<option value="${v}" ${pl.icon === v ? "selected" : ""}>${escapeHtml(t)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.cardTarget)}</label>
            <select class="form-control adm-pl-target" data-idx="${idx}">
              ${modalChoices.map(([v, t]) => `<option value="${v}" ${pl.modalTarget === v ? "selected" : ""}>${escapeHtml(t)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.cardTitle)} (${lang.toUpperCase()})</label>
            <input type="text" class="form-control adm-pl-title" data-idx="${idx}" value="${escapeHtml(pickLang(pl.title, lang))}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.cardBtn)} (${lang.toUpperCase()})</label>
            <input type="text" class="form-control adm-pl-btn" data-idx="${idx}" value="${escapeHtml(pickLang(pl.btnLabel, lang))}" />
          </div>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label>${escapeHtml(L.cardDesc)} (${lang.toUpperCase()})</label>
          <textarea rows="2" class="form-control adm-pl-desc" data-idx="${idx}">${escapeHtml(pickLang(pl.desc, lang))}</textarea>
        </div>
      </div>
    `).join("");

    // Strip basic <p> tags for clean plain editing while supporting multi-paragraph text
    function htmlToPlain(h) {
      return String(h || "")
        .replace(/<\/p>\s*<p>/gi, "\n\n")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/li>/gi, "\n")
        .replace(/<li[^>]*>/gi, "• ")
        .replace(/<[^>]+>/g, "")
        .trim();
    }

    function plainToHtml(txt) {
      const lines = String(txt || "").split(/\n+/).map(s => s.trim()).filter(Boolean);
      return lines.map(l => `<p>${escapeHtml(l)}</p>`).join("");
    }

    box.innerHTML = `
      <!-- 1. Unified Visibility Redirect (eliminates duplicate toggles; single source of truth in adm-display) -->
      ${hasPermission("adm-display") ? `<div class="adm-vis-redirect-bar">
        <span>👁️ <strong>${escapeHtml(L.visHead)}</strong></span>
        <button type="button" class="btn btn-outline btn-sm" id="adm-comm-open-display">${escapeHtml(({nb:"Åpne «Visning & innhold» →",en:"Open «Display & Visibility» →",ar:"فتح تبويب «العرض والظهور» الموحّد ←",ur:"«ڈسپلے اور ظہور» ٹیب کھولیں ←",fa:"گشودن تب «نمایش و محتوا» ←",ps:"د «ښکارېدل او منځپانګه» برخه خلاص کړئ ←",so:"Fur «Muuqashada & Waxa ku qoran» →",tr:"«Görünürlük & Gösterim» Sekmesini Aç →",ku:"Beşa «Xuyabûn û Nîşandan» Veke →"})[lang] || "Open Display Control →")}</button>
      </div>` : ""}

      <!-- 2. Community Overview Heading & 3 Editable Cards -->
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">🏛️ ${escapeHtml(L.commHead)}</h4>
      <div class="form-grid-2">
        <div class="form-group"><label>${escapeHtml(L.secTitle)} (${lang.toUpperCase()})</label><input type="text" id="adm-cs-title" class="form-control" value="${escapeHtml(pickLang(cs.title, lang))}" /></div>
        <div class="form-group"><label>${escapeHtml(L.secSub)} (${lang.toUpperCase()})</label><input type="text" id="adm-cs-sub" class="form-control" value="${escapeHtml(pickLang(cs.subtitle, lang))}" /></div>
      </div>

      ${pillarCardsEditor}

      <div id="adm-comm-status" class="alert-box alert-success" style="display:none;"></div>
      <button type="button" class="btn btn-gold" id="adm-save-comm">${escapeHtml(L.saveComm)}</button>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 3. About & Mosque Modal Texts -->
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">📝 ${escapeHtml(L.pagesHead)}</h4>
      <div class="form-group">
        <label>${escapeHtml(L.aboutLbl)} (${lang.toUpperCase()})</label>
        <textarea rows="4" id="adm-pg-about" class="form-control">${escapeHtml(htmlToPlain(pickLang(STORE.staticPages.about, lang)))}</textarea>
      </div>
      <div class="form-group">
        <label>${escapeHtml(L.mosqueLbl)} (${lang.toUpperCase()})</label>
        <textarea rows="4" id="adm-pg-mosque" class="form-control">${escapeHtml(htmlToPlain(pickLang(STORE.staticPages.mosque, lang)))}</textarea>
      </div>
      <button type="button" class="btn btn-primary" id="adm-save-pages">${escapeHtml(L.savePages)}</button>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 4. Unified Mosque Management Hub (Jumuah/Iqamah + Vision/Blueprints + Execution Phases + Archive) -->
      <div id="adm-mosque-hub-bar" class="adm-mq-hub-strip">
        <strong class="adm-mq-hub-title">🕌 ${escapeHtml(({nb:"Samlet moskéstyring",en:"Unified Mosque Hub",ar:"إدارة المسجد الموحّدة",ur:"مسجد کا جامع انتظام",fa:"مدیریت یکپارچه مسجد",ps:"د جومات یوموټی اداره",so:"Maamulka Mideysan ee Masjidka",tr:"Birleşik Cami Yönetimi",ku:"Rêveberiya Yekgirtî ya Mizgeftê"})[lang] || "Mosque Hub")}:</strong>
        <button type="button" class="btn btn-outline btn-sm adm-mq-hub-jump" data-mq-jump="#adm-sec-mosque-prayers">🕌 ${escapeHtml(({nb:"Fredagsbønn & Iqamah",en:"Jumuah & Iqamah",ar:"الجمعة والإقامة",ur:"جمعہ و اقامت",fa:"جمعه و اقامه",ps:"جمعه او اقامت",so:"Jimce & Iqaamad",tr:"Cuma & İkamet",ku:"Înî & Îqamet"})[lang] || "Jumuah")}</button>
        <button type="button" class="btn btn-outline btn-sm adm-mq-hub-jump" data-mq-jump="#adm-mosque-plan-box">📐 ${escapeHtml(({nb:"Visjon & tegninger",en:"Vision & Plans",ar:"الرؤية والمخططات",ur:"وژن اور نقشے",fa:"چشم‌انداز و نقشه‌ها",ps:"لید او نقشې",so:"Aragtida & Naqshadaha",tr:"Vizyon & Planlar",ku:"Dîtin & Plan"})[lang] || "Plans")}</button>
        <button type="button" class="btn btn-outline btn-sm adm-mq-hub-jump" data-mq-jump="#adm-sec-mosque-phases">📋 ${escapeHtml(({nb:"Faser & fremdrift (%)",en:"Phases & Progress (%)",ar:"مراحل الصيانة (%)",ur:"مراحل اور پیشرفت (%)",fa:"مراحل بازسازی (%)",ps:"مرحلې او پرمختګ (%)",so:"Marxaladaha (%)",tr:"Aşamalar (%)",ku:"Qonax (%)"})[lang] || "Phases")}</button>
        <button type="button" class="btn btn-outline btn-sm adm-mq-hub-jump" data-mq-jump="#adm-annual-archive-box">📂 ${escapeHtml(({nb:"Årsarkiv",en:"Annual Archive",ar:"الأرشيف السنوي",ur:"سالانہ آرکائیو",fa:"آرشیو سالانه",ps:"کلنی آرشیف",so:"Kaydka Sanadlaha",tr:"Yıllık Arşiv",ku:"Arşîva Salane"})[lang] || "Archive")}</button>
      </div>
      <div id="adm-mosque-prayers-box"></div>
      <div id="adm-mosque-plan-box"></div>

      <hr style="margin:22px 0;border:none;border-top:1px solid var(--border);" />

      <!-- 5. Annual Financial Transparency & General Assembly Archive Manager -->
      <div id="adm-annual-archive-box"></div>
    `;

    const openDispBtn = document.getElementById("adm-comm-open-display");
    if (openDispBtn) openDispBtn.addEventListener("click", () => {
      jumpToAdminTarget("adm-display", "", false);
    });

    document.getElementById("adm-save-comm").addEventListener("click", async () => {
      resetTranslateReport();
      const st = document.getElementById("adm-comm-status");
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }

      const newSecTitle = document.getElementById("adm-cs-title").value.trim();
      const newSecSub = document.getElementById("adm-cs-sub").value.trim();
      if (newSecTitle && newSecTitle !== pickLang(cs.title, lang)) {
        cs.title = await autoTranslateToAllLangs(newSecTitle, lang);
      }
      if (newSecSub && newSecSub !== pickLang(cs.subtitle, lang)) {
        cs.subtitle = await autoTranslateToAllLangs(newSecSub, lang);
      }

      for (let idx = 0; idx < (cs.pillars || []).length; idx++) {
        const pl = cs.pillars[idx];
        pl.visible = box.querySelector(`.adm-pl-vis[data-idx="${idx}"]`).checked;
        pl.icon = box.querySelector(`.adm-pl-icon[data-idx="${idx}"]`).value;
        pl.modalTarget = box.querySelector(`.adm-pl-target[data-idx="${idx}"]`).value;

        const nt = box.querySelector(`.adm-pl-title[data-idx="${idx}"]`).value.trim();
        const nd = box.querySelector(`.adm-pl-desc[data-idx="${idx}"]`).value.trim();
        const nb = box.querySelector(`.adm-pl-btn[data-idx="${idx}"]`).value.trim();

        if (nt && nt !== pickLang(pl.title, lang)) pl.title = await autoTranslateToAllLangs(nt, lang);
        if (nd && nd !== pickLang(pl.desc, lang)) pl.desc = await autoTranslateToAllLangs(nd, lang);
        if (nb && nb !== pickLang(pl.btnLabel, lang)) pl.btnLabel = await autoTranslateToAllLangs(nb, lang);
      }

      const cWarn = formatTranslateWarning(lang);
      saveStore(false, ["settings"]);
      renderAdmCommunity();
      const st2 = document.getElementById("adm-comm-status");
      if (st2) {
        st2.className = cWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st2.style.display = "block";
        st2.textContent = cWarn || ("✅ " + tAdm("savedOk"));
      }
    });

    const origAbPlain = htmlToPlain(pickLang(STORE.staticPages.about, lang));
    const origMoPlain = htmlToPlain(pickLang(STORE.staticPages.mosque, lang));
    document.getElementById("adm-save-pages").addEventListener("click", async () => {
      resetTranslateReport();
      const st = document.getElementById("adm-comm-status");
      if (st) { st.className = "alert-box alert-info"; st.style.display = "block"; st.textContent = tAdm("translating"); }
      const abTxt = document.getElementById("adm-pg-about").value.trim();
      const moTxt = document.getElementById("adm-pg-mosque").value.trim();
      if (abTxt && abTxt !== origAbPlain) {
        const trAb = await autoTranslateToAllLangs(abTxt, lang);
        const abObj = {};
        LANGS.forEach(l => { abObj[l] = plainToHtml(trAb[l]); });
        STORE.staticPages.about = abObj;
      }
      if (moTxt && moTxt !== origMoPlain) {
        const trMo = await autoTranslateToAllLangs(moTxt, lang);
        const moObj = {};
        LANGS.forEach(l => { moObj[l] = plainToHtml(trMo[l]); });
        STORE.staticPages.mosque = moObj;
      }
      const pWarn = formatTranslateWarning(lang);
      saveStore(false, ["staticPages"]);
      if (st) {
        st.className = pWarn ? "alert-box alert-warn" : "alert-box alert-success";
        st.style.display = "block";
        st.textContent = pWarn || ("✅ " + tAdm("savedOk"));
      }
    });

    // Unified Mosque Hub quick jump buttons
    box.querySelectorAll(".adm-mq-hub-jump").forEach(btn => {
      btn.addEventListener("click", () => {
        const sel = btn.dataset.mqJump;
        const targetEl = sel ? document.querySelector(sel) : null;
        if (!targetEl) return;
        const det = targetEl.tagName === "DETAILS" ? targetEl : targetEl.closest("details");
        if (det) det.open = true;
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        targetEl.classList.remove("adm-jump-highlight");
        void targetEl.offsetWidth;
        targetEl.classList.add("adm-jump-highlight");
        setTimeout(() => targetEl.classList.remove("adm-jump-highlight"), 2200);
      });
    });

    // Render Unified Mosque Prayer Operations Card (Jumuah Time + Iqamah Offsets)
    (function renderMosquePrayersEditor() {
      const pWrap = document.getElementById("adm-mosque-prayers-box");
      if (!pWrap) return;
      const MQP_9 = {
        nb: { head: "🕌 Fredagsbønn (Jumuah) & Iqamah-tider (minutter etter Adhan)", jum: "Fredagsbønn (Jumuah kl.)", fajr: "Fajr (+min)", dhuhr: "Dhuhr (+min)", asr: "Asr (+min)", maghrib: "Maghrib (+min)", isha: "Isha (+min)", save: "💾 Lagre bønn- og Iqamah-tider", note: "Endringer her oppdaterer bønnekortet på forsiden automatisk for alle 9 språk." },
        en: { head: "🕌 Friday Prayer (Jumuah) & Iqamah Offsets (minutes after Adhan)", jum: "Jumuah Time (HH:MM)", fajr: "Fajr (+min)", dhuhr: "Dhuhr (+min)", asr: "Asr (+min)", maghrib: "Maghrib (+min)", isha: "Isha (+min)", save: "💾 Save Jumuah & Iqamah Times", note: "Changes update the live homepage prayer card automatically across all 9 languages." },
        ar: { head: "🕌 أوقات صلاة الجمعة ودقائق الإقامة بعد الأذان", jum: "توقيت صلاة الجمعة (مثال 12:30)", fajr: "إقامة الفجر (+دقيقة)", dhuhr: "إقامة الظهر (+دقيقة)", asr: "إقامة العصر (+دقيقة)", maghrib: "إقامة المغرب (+دقيقة)", isha: "إقامة العشاء (+دقيقة)", save: "💾 حفظ توقيت الجمعة والإقامة", note: "يُحدّث التعديل بطاقة مواقيت الصلاة في الصفحة الرئيسية تلقائياً لجميع اللغات التسع." },
        ur: { head: "🕌 نمازِ جمعہ اور اقامت کے اوقات (اذان کے بعد منٹ)", jum: "نمازِ جمعہ کا وقت", fajr: "فجر (+منٹ)", dhuhr: "ظہر (+منٹ)", asr: "عصر (+منٹ)", maghrib: "مغرب (+منٹ)", isha: "عشاء (+منٹ)", save: "💾 جمعہ اور اقامت محفوظ کریں", note: "تبدیلیاں ہوم پیج کے نماز کارڈ پر خودکار طور پر نافذ ہو جائیں گی۔" },
        fa: { head: "🕌 زمان نماز جمعه و فاصله اقامه پس از اذان (دقیقه)", jum: "ساعت نماز جمعه", fajr: "فجر (+دقیقه)", dhuhr: "ظهر (+دقیقه)", asr: "عصر (+دقیقه)", maghrib: "مغرب (+دقیقه)", isha: "عشا (+دقیقه)", save: "💾 ذخیره زمان جمعه و اقامه", note: "تغییرات به‌صورت خودکار در کارت اوقات شرعی صفحه اصلی اعمال می‌شود." },
        ps: { head: "🕌 د جمعې لمانځه وخت او د اقامت دقیقې (له اذان وروسته)", jum: "د جمعې وخت", fajr: "سهار (+دقیقې)", dhuhr: "ماسپښین (+دقیقې)", asr: "مازیګر (+دقیقې)", maghrib: "ماښام (+دقیقې)", isha: "ماخوستن (+دقیقې)", save: "💾 د جمعې او اقامت وخت ثبت کړئ", note: "بدلونونه په اتومات ډول د اصلي پاڼې د لمانځه کارت تازه کوي." },
        so: { head: "🕌 Waqtiga Salaadda Jimcaha & Daqiiqadaha Iqaamada", jum: "Waqtiga Jimcaha", fajr: "Fajr (+daq)", dhuhr: "Dhuhr (+daq)", asr: "Asr (+daq)", maghrib: "Maghrib (+daq)", isha: "Isha (+daq)", save: "💾 Kaydi Jimcaha & Iqaamada", note: "Isbeddeladu si toos ah ayay uga muuqdaan bogga hore." },
        tr: { head: "🕌 Cuma Namazı Vakti & İkamet Dakikaları (Ezandan Sonra)", jum: "Cuma Vakti (SS:DD)", fajr: "Sabah (+dk)", dhuhr: "Öğle (+dk)", asr: "İkindi (+dk)", maghrib: "Akşam (+dk)", isha: "Yatsı (+dk)", save: "💾 Cuma & İkamet Vakitlerini Kaydet", note: "Değişiklikler ana sayfadaki namaz kartını otomatik günceller." },
        ku: { head: "🕌 Dema Nimêja Înê & Deqîqeyên Îqametê (Piştî Ezanê)", jum: "Dema Înê", fajr: "Fecr (+deq)", dhuhr: "Nîvro (+deq)", asr: "Esr (+deq)", maghrib: "Mexrîb (+deq)", isha: "Îşa (+deq)", save: "💾 Demên Înê û Îqametê Tomar bike", note: "Guhertin yekser li ser karta nimêjê ya rûpela sereke xuya dibin." }
      };
      const TVN_9 = {
        nb: { lbl: "🖥️ Kunngjøring på Moskéskjerm (valgfritt — auto-oversettes til 9 språk)", ph: "F.eks. Fredagsundervisning kl. 18:00 eller felles iftar i salen...", hint: "La feltet stå tomt for å skjule kunngjøringen på moskéskjermen.", saving: "⏳ Lagrer..." },
        en: { lbl: "🖥️ Mosque TV Kiosk Notice (optional — auto-translated to 9 languages)", ph: "e.g. Friday lecture at 18:00 or community dinner in the main hall...", hint: "Leave blank to hide the notice banner on Mosque TV.", saving: "⏳ Saving..." },
        ar: { lbl: "🖥️ إعلان مخصّص لشاشة المسجد (اختياري — يُترجم تلقائياً للغات الـ 9)", ph: "مثال: درس الجمعة الساعة 18:00 أو إفطار جماعي في قاعة المركز...", hint: "اترك الحقل فارغاً لإخفاء شريط الإعلان من شاشة المسجد.", saving: "⏳ جاري الحفظ..." },
        so: { lbl: "🖥️ Ogeysiiska Shaashadda Masaajidka (ikhtiyaari — 9 luqadood)", ph: "Tusaale: Casharka Jimcaha saacadda 18:00 ama afur wadareed...", hint: "Bannaan ka dhaaf si loo qariyo ogeysiiska shaashadda TV-ga.", saving: "⏳ Waa la kaydinayaa..." },
        tr: { lbl: "🖥️ Cami TV Ekran Duyurusu (isteğe bağlı — 9 dile otomatik çevrilir)", ph: "Örn. Cuma dersi saat 18:00 veya salonda toplu iftar...", hint: "Duyuruyu Cami Ekranından gizlemek için boş bırakın.", saving: "⏳ Kaydediliyor..." },
        ku: { lbl: "🖥️ Ragihandina Ekrana Mizgeftê (vebijarkî — 9 ziman)", ph: "Mînak: Dersa Înê saet 18:00 an civîna malbatan...", hint: "Vala bihêle da ku li ser ekrana mizgeftê veşêre.", saving: "⏳ Tê tomarkirin..." },
        ur: { lbl: "🖥️ مسجد ٹی وی اسکرین کا خصوصی اعلان (اختیاری — 9 زبانوں میں خودکار ترجمہ)", ph: "مثلاً: جمعہ کا درس شام 18:00 بجے یا اجتماعی افطار...", hint: "مسجد اسکرین سے اعلان چھپانے کے لیے خالی چھوڑ دیں۔", saving: "⏳ محفوظ ہو رہا ہے..." },
        fa: { lbl: "🖥️ اعلان اختصاصی نمایشگر مسجد (اختیاری — ترجمه خودکار به ۹ زبان)", ph: "مثلاً: درس جمعه ساعت ۱۸:۰۰ یا افطار جمعی در سالن مرکز...", hint: "برای پنهان کردن اعلان روی نمایشگر مسجد، این بخش را خالی بگذارید.", saving: "⏳ در حال ذخیره..." },
        ps: { lbl: "🖥️ د جومات سکرین ځانګړی اعلان (اختیاري — ۹ ژبو ته اتومات ژباړه)", ph: "بېلګه: د جمعې درس په ۱۸:۰۰ بجو یا ټولنیز روژه ماتی...", hint: "د اعلان پټولو لپاره دا برخه تشه پرېږدئ.", saving: "⏳ ثبتېږي..." }
      };
      const MP = MQP_9[lang] || MQP_9.nb;
      const TVN = TVN_9[lang] || TVN_9.nb;
      const st = STORE.settings || {};
      const baseIq = (window.TawkitEngine && typeof window.TawkitEngine.getIqamahOffsets === "function")
        ? window.TawkitEngine.getIqamahOffsets()
        : { fajr: 20, dhuhr: 15, asr: 15, maghrib: 5, isha: 15 };
      const curIq = { ...baseIq, ...(st.iqamahOffsets || {}) };
      const curJum = st.jumuahTime || "12:30";
      const curTvNotice = st.mosqueTvNotice ? pickLang(st.mosqueTvNotice, lang) : "";

      pWrap.innerHTML = `
        <details id="adm-sec-mosque-prayers" style="border:1.5px solid #cbd7e6;border-radius:14px;padding:13px 14px;background:#f8fbff;margin-bottom:14px;">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.94rem;">${escapeHtml(MP.head)} <span class="badge-pill" style="margin-inline-start:6px;background:#fef3c7;color:#92400e;" dir="ltr">${escapeHtml(curJum)}</span></summary>
          <p style="font-size:0.81rem;color:#475569;margin:8px 0 10px;">${escapeHtml(MP.note)}</p>
          <div class="adm-iq-grid">
            <div class="form-group"><label>${escapeHtml(MP.jum)}</label><input type="text" id="adm-mq-jumuah" class="form-control" dir="ltr" value="${escapeHtml(curJum)}" placeholder="12:30" /></div>
            <div class="form-group"><label>${escapeHtml(MP.fajr)}</label><input type="number" id="adm-iq-fajr" class="form-control" dir="ltr" min="0" max="60" value="${Number(curIq.fajr) || 0}" /></div>
            <div class="form-group"><label>${escapeHtml(MP.dhuhr)}</label><input type="number" id="adm-iq-dhuhr" class="form-control" dir="ltr" min="0" max="60" value="${Number(curIq.dhuhr) || 0}" /></div>
            <div class="form-group"><label>${escapeHtml(MP.asr)}</label><input type="number" id="adm-iq-asr" class="form-control" dir="ltr" min="0" max="60" value="${Number(curIq.asr) || 0}" /></div>
            <div class="form-group"><label>${escapeHtml(MP.maghrib)}</label><input type="number" id="adm-iq-maghrib" class="form-control" dir="ltr" min="0" max="60" value="${Number(curIq.maghrib) || 0}" /></div>
            <div class="form-group"><label>${escapeHtml(MP.isha)}</label><input type="number" id="adm-iq-isha" class="form-control" dir="ltr" min="0" max="60" value="${Number(curIq.isha) || 0}" /></div>
          </div>
          <div class="form-group" style="margin-top:10px;">
            <label for="adm-mq-tv-notice">${escapeHtml(TVN.lbl)}</label>
            <input type="text" id="adm-mq-tv-notice" class="form-control" maxlength="220" dir="auto" value="${escapeHtml(curTvNotice)}" placeholder="${escapeHtml(TVN.ph)}" />
            <small style="display:block;margin-top:4px;color:#64748b;font-size:0.78rem;">${escapeHtml(TVN.hint)}</small>
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="adm-mq-save-prayers">${escapeHtml(MP.save)}</button>
        </details>
      `;
      const savePrBtn = document.getElementById("adm-mq-save-prayers");
      if (savePrBtn) savePrBtn.addEventListener("click", async () => {
        const rawJ = (document.getElementById("adm-mq-jumuah").value || "").trim();
        const validJ = /^\d{1,2}:\d{2}$/.test(rawJ) ? rawJ : "12:30";
        const clampIq = (id, def) => {
          const v = Math.round(Number(document.getElementById(id).value));
          return Number.isFinite(v) ? Math.max(0, Math.min(60, v)) : def;
        };
        const rawNotice = (document.getElementById("adm-mq-tv-notice")?.value || "").trim();
        savePrBtn.disabled = true;
        savePrBtn.setAttribute("aria-busy", "true");
        savePrBtn.textContent = TVN.saving;
        try {
          STORE.settings = STORE.settings || {};
          STORE.settings.jumuahTime = validJ;
          STORE.settings.iqamahOffsets = {
            fajr: clampIq("adm-iq-fajr", 20),
            dhuhr: clampIq("adm-iq-dhuhr", 15),
            asr: clampIq("adm-iq-asr", 15),
            maghrib: clampIq("adm-iq-maghrib", 5),
            isha: clampIq("adm-iq-isha", 15)
          };
          if (!rawNotice) {
            STORE.settings.mosqueTvNotice = null;
          } else if (rawNotice !== curTvNotice) {
            STORE.settings.mosqueTvNotice = typeof autoTranslateToAllLangs === "function"
              ? await autoTranslateToAllLangs(rawNotice, lang)
              : { [lang]: rawNotice, nb: rawNotice };
          }
          logAdminAction("mosque_prayers_save", `Jumuah ${validJ}${rawNotice ? " + TV Notice" : ""}`);
          await saveStore(false, ["settings"]);
          notifyQuickSaved();
        } finally {
          renderMosquePrayersEditor();
        }
      });
    })();

    // Render Mosque Renovation Vision, Blueprints & Phases Editor
    (function renderMosqueRenovationEditor() {
      const wrap = document.getElementById("adm-mosque-plan-box");
      if (!wrap) return;
      hydrateCommunityToolsDefaults(STORE);
      const mr = STORE.settings.mosqueRenovation;
      const phases = Array.isArray(mr.phases) ? mr.phases : [];
      const editPh = editingMosquePhaseId ? phases.find(p => p.id === editingMosquePhaseId) : null;

      const MQ_ADM = {
        nb: {
          head: "🏗️ Prosjekt: Vedlikehold & fremtidig utforming av moskeen (Plan & tegninger)",
          intro: "Rediger fremtidsvisjon, last opp innvendig og utvendig plantegning (bilde eller 3D-skisse), last opp PDF-tegninger og oppdater fremdriften i hver fase (auto-oversettes til alle 9 språk).",
          visLbl: "Overordnet visjon etter ferdigstilt vedlikehold",
          intImgLbl: "Innvendig plantegning / 3D-bilde (valgfritt – erstatter standard skisse)",
          intDescLbl: "Forklaring av innvendig planløsning",
          extImgLbl: "Utvendig plan / fasadetegning (valgfritt – erstatter standard skisse)",
          extDescLbl: "Forklaring av utvendig oppgradering & fasade",
          planIntroLbl: "Forklaring av gjennomføringsplan, dugnad & styring",
          pdfLbl: "Fullstendige tegninger / prosjektplan (PDF – valgfritt)",
          saveTexts: "💾 Lagre visjon, planer & tekst (9 språk)",
          phHead: "📋 Faser i gjennomføringsplanen",
          phTitle: "Fasetittel", phTime: "Fase / Tidsrom (f.eks. Fase 1 / Q2 2026)",
          phStatus: "Status", stDone: "✅ Fullført", stProg: "🔨 Pågår", stPlan: "🗓️ Planlagt",
          phPct: "Fremdrift (%)", phDesc: "Detaljert beskrivelse av fasen",
          phSave: "Lagre fase (9 språk)", phNew: "+ Ny fase"
        },
        en: {
          head: "🏗️ Mosque Renovation Project (Vision, Interior/Exterior Plans & Roadmap)",
          intro: "Edit the post-renovation vision, upload interior & exterior floorplans/renders, attach an architectural PDF, and manage implementation phases (auto-translated to all 9 languages).",
          visLbl: "Post-Renovation Vision Overview",
          intImgLbl: "Interior Floorplan / 3D Render (optional – replaces default schematic)",
          intDescLbl: "Interior Floorplan Explanation",
          extImgLbl: "Exterior Plan / Facade Image (optional – replaces default schematic)",
          extDescLbl: "Exterior Upgrade & Facade Explanation",
          planIntroLbl: "Implementation Strategy, Contractors & Governance Explanation",
          pdfLbl: "Full Architectural Blueprints / Plan PDF (optional)",
          saveTexts: "💾 Save Vision & Plan Texts (9 langs)",
          phHead: "📋 Implementation Plan Phases",
          phTitle: "Phase Title", phTime: "Phase / Timeframe (e.g. Phase 1 / Q2 2026)",
          phStatus: "Status", stDone: "✅ Completed", stProg: "🔨 In Progress", stPlan: "🗓️ Planned",
          phPct: "Progress (%)", phDesc: "Phase Details",
          phSave: "Save Phase (9 langs)", phNew: "+ New Phase"
        },
        ar: {
          head: "🏗️ مشروع صيانة وتطوير المسجد بالكامل (الرؤية، المخطط الداخلي والخارجي، وخطة التنفيذ)",
          intro: "يمكنك هنا تعديل الرؤية المستقبلية للمسجد، ورفع صور المخطط الداخلي والمخطط الخارجي (أو التصاميم ثلاثية الأبعاد)، وإرفاق ملف PDF للمخططات الهندسية، وإدارة مراحل خطة التنفيذ ونسبة الإنجاز لكل مرحلة (تُترجم تلقائياً لجميع اللغات التسع).",
          visLbl: "نص الرؤية المستقبلية للمسجد بعد إكمال الصيانة",
          intImgLbl: "صورة المخطط الداخلي أو التصميم (اختياري — يحلّ محل الرسم التوضيحي الافتراضي)",
          intDescLbl: "شرح المخطط الداخلي وتوزيع القاعات",
          extImgLbl: "صورة المخطط الخارجي أو الواجهة (اختياري — يحلّ محل الرسم التوضيحي الافتراضي)",
          extDescLbl: "شرح المخطط الخارجي وتجديد الواجهة",
          planIntroLbl: "شرح الخطة الموضوعة لتنفيذ الصيانة والحوكمة والشفافية",
          pdfLbl: "ملف PDF للمخططات الهندسية أو خطة الصيانة (اختياري)",
          saveTexts: "💾 حفظ الرؤية ونصوص المخططات والخطة (9 لغات)",
          phHead: "📋 مراحل خطة التنفيذ ونسب الإنجاز",
          phTitle: "عنوان المرحلة", phTime: "رقم المرحلة / الإطار الزمني (مثال: المرحلة 1 أو 2026)",
          phStatus: "الحالة", stDone: "✅ مكتملة", stProg: "🔨 قيد التنفيذ", stPlan: "🗓️ مخطط لها",
          phPct: "نسبة الإنجاز (%)", phDesc: "شرح تفاصيل وأعمال المرحلة",
          phSave: "حفظ المرحلة (9 لغات)", phNew: "+ مرحلة جديدة"
        },
        ur: {
          head: "🏗️ مسجد کی جامع مرمت اور مستقبل کا منصوبہ (نقشے اور عملدرآمد)",
          intro: "مستقبل کا وژن، اندرونی اور بیرونی نقشے (تصویر یا PDF) اور مراحل یہاں سے اپ ڈیٹ کریں (9 زبانوں میں خودکار ترجمہ)۔",
          visLbl: "مرمت کے بعد مسجد کا وژن",
          intImgLbl: "اندرونی نقشہ / تصویر (اختیاری)", intDescLbl: "اندرونی نقشے کی وضاحت",
          extImgLbl: "بیرونی نقشہ / عمارت کا منظر (اختیاری)", extDescLbl: "بیرونی منصوبے کی وضاحت",
          planIntroLbl: "عملدرآمد کی حکمتِ عملی اور شفافیت", pdfLbl: "مکمل نقشہ جات PDF (اختیاری)",
          saveTexts: "💾 وژن اور منصوبہ محفوظ کریں (9 زبانیں)",
          phHead: "📋 عملدرآمد کے مراحل", phTitle: "مرحلے کا عنوان", phTime: "مدت / مرحلہ",
          phStatus: "حیثیت", stDone: "✅ مکمل", stProg: "🔨 جاری", stPlan: "🗓️ منصوبہ بند",
          phPct: "پیش رفت (%)", phDesc: "مرحلے کی تفصیل", phSave: "مرحلہ محفوظ کریں", phNew: "+ نیا مرحلہ"
        },
        fa: {
          head: "🏗️ پلان جامع بازسازی و آینده مسجد (نقشه‌ها و مراحل اجرا)",
          intro: "چشم‌انداز آینده، نقشه‌های داخلی و بیرونی (تصویر یا PDF) و مراحل اجرا را اینجا مدیریت کنید (ترجمه خودکار به ۹ زبان).",
          visLbl: "چشم‌انداز مسجد پس از بازسازی",
          intImgLbl: "نقشه / تصویر داخلی (اختیاری)", intDescLbl: "توضیح نقشه داخلی",
          extImgLbl: "نقشه / نمای بیرونی (اختیاری)", extDescLbl: "توضیح پلان بیرونی",
          planIntroLbl: "استراتژی اجرا و شفافیت", pdfLbl: "فایل کامل نقشه‌ها PDF (اختیاری)",
          saveTexts: "💾 ذخیره چشم‌انداز و پلان (۹ زبان)",
          phHead: "📋 مراحل اجرایی", phTitle: "عنوان مرحله", phTime: "زمان / دوره",
          phStatus: "وضعیت", stDone: "✅ تکمیل‌شده", stProg: "🔨 در حال اجرا", stPlan: "🗓️ برنامه‌ریزی‌شده",
          phPct: "درصد پیشرفت (%)", phDesc: "توضیح مرحله", phSave: "ذخیره مرحله", phNew: "+ مرحله جدید"
        },
        ps: {
          head: "🏗️ د جومات د بیارغونې او راتلونکي بشپړ پلان (نقشې او مرحلې)",
          intro: "راتلونکی لید، داخلي او بهرنۍ نقشې (انځور یا PDF) او د پلي کولو مرحلې دلته تازه کړئ (۹ ژبو ته اتومات ژباړه).",
          visLbl: "له بیارغونې وروسته د جومات لید",
          intImgLbl: "داخلي نقشه / انځور (اختیاري)", intDescLbl: "د داخلي نقشې تشریح",
          extImgLbl: "بهرنۍ نقشه / نما (اختیاري)", extDescLbl: "د بهرني پلان تشریح",
          planIntroLbl: "د پلي کولو تګلاره او روڼتیا", pdfLbl: "بشپړ نقشې PDF (اختیاري)",
          saveTexts: "💾 لید او پلان ثبتول (۹ ژبې)",
          phHead: "📋 د پلي کولو مرحلې", phTitle: "د مرحلې سرلیک", phTime: "وخت / پړاو",
          phStatus: "حالت", stDone: "✅ بشپړ شو", stProg: "🔨 روان دی", stPlan: "🗓️ پلان شوی",
          phPct: "پرمختګ (%)", phDesc: "د مرحلې تشریح", phSave: "مرحله ثبت کړئ", phNew: "+ نوې مرحله"
        },
        so: {
          head: "🏗️ Mashruuca Dayactirka & Naqshadda Masjidka (Gudaha, Dibadda & Qorshaha)",
          intro: "Wax ka beddel aragtida mustaqbalka, soo geli naqshadaha gudaha iyo dibadda, oo maamul marxaladaha fulinta (9 luqadood).",
          visLbl: "Aragtida guud ee dayactirka kaddib",
          intImgLbl: "Sawirka naqshadda gudaha (ikhtiyaari)", intDescLbl: "Faahfaahinta naqshadda gudaha",
          extImgLbl: "Sawirka naqshadda dibadda (ikhtiyaari)", extDescLbl: "Faahfaahinta qorshaha dibadda",
          planIntroLbl: "Sharaxaadda qorshaha fulinta", pdfLbl: "Faylka PDF ee naqshadaha (ikhtiyaari)",
          saveTexts: "💾 Kaydi qorshaha (9 luqadood)",
          phHead: "📋 Marxaladaha fulinta", phTitle: "Cinwaanka marxaladda", phTime: "Waqtiga / Marxaladda",
          phStatus: "Xaaladda", stDone: "✅ Dhammaaday", stProg: "🔨 Socda", stPlan: "🗓️ Qorshaysan",
          phPct: "Horumarka (%)", phDesc: "Faahfaahinta marxaladda", phSave: "Kaydi marxaladda", phNew: "+ Marxalad cusub"
        },
        tr: {
          head: "🏗️ Cami Bakım & Yenileme Projesi (İç/Dış Planlar ve Uygulama Takvimi)",
          intro: "Yenileme sonrası vizyonu, iç/dış mimari plan görsellerini, PDF projeleri ve uygulama aşamalarını buradan yönetin (9 dile otomatik çeviri).",
          visLbl: "Yenileme Sonrası Vizyon Özeti",
          intImgLbl: "İç Mekân Planı / 3B Görsel (isteğe bağlı)", intDescLbl: "İç Mekân Planı Açıklaması",
          extImgLbl: "Dış Cephe / Plan Görseli (isteğe bağlı)", extDescLbl: "Dış Mekân Planı Açıklaması",
          planIntroLbl: "Uygulama Stratejisi ve Şeffaflık Açıklaması", pdfLbl: "Mimari Proje / Plan PDF (isteğe bağlı)",
          saveTexts: "💾 Vizyon ve Plan Metinlerini Kaydet (9 dil)",
          phHead: "📋 Uygulama Aşamaları", phTitle: "Aşama Başlığı", phTime: "Aşama / Zaman Aralığı",
          phStatus: "Durum", stDone: "✅ Tamamlandı", stProg: "🔨 Devam Ediyor", stPlan: "🗓️ Planlandı",
          phPct: "İlerleme (%)", phDesc: "Aşama Açıklaması", phSave: "Aşamayı Kaydet (9 dil)", phNew: "+ Yeni Aşama"
        },
        ku: {
          head: "🏗️ Projeya Nûjenkirina Mizgeftê (Plana Hundir/Derve û Qonaxên Pêkanînê)",
          intro: "Dîtina paşerojê, wêneyên planên hundir û derve, PDF û qonaxên pêkanînê li vir biguherîne (9 ziman).",
          visLbl: "Dîtina giştî piştî nûjenkirinê",
          intImgLbl: "Wêneyê plana hundir (bijarte)", intDescLbl: "Şîroveya plana hundir",
          extImgLbl: "Wêneyê plana derve (bijarte)", extDescLbl: "Şîroveya plana derve",
          planIntroLbl: "Şîroveya plana pêkanînê", pdfLbl: "Pelê PDF ê planan (bijarte)",
          saveTexts: "💾 Plan û nivîsan tomar bike (9 ziman)",
          phHead: "📋 Qonaxên pêkanînê", phTitle: "Sernavê qonaxê", phTime: "Qonax / Dem",
          phStatus: "Rewş", stDone: "✅ Temam bû", stProg: "🔨 Berdewam e", stPlan: "🗓️ Plankirî",
          phPct: "Pêşketin (%)", phDesc: "Hûrguliyên qonaxê", phSave: "Qonaxê tomar bike", phNew: "+ Qonaxa nû"
        }
      };
      const M = MQ_ADM[lang] || MQ_ADM.nb;
      const stBadge = (st) => st === "done" ? M.stDone : (st === "in_progress" ? M.stProg : M.stPlan);

      const phaseRows = phases.map((ph, idx) => `
        <tr>
          <td style="white-space:nowrap;">
            <strong>#${idx + 1}</strong> ${escapeHtml(ph.timeframe || "")}
            <div style="display:inline-flex;gap:3px;margin-inline-start:4px;">
              <button type="button" class="btn btn-outline btn-sm adm-mv-mqph" data-idx="${idx}" data-dir="-1" ${idx === 0 ? "disabled" : ""} style="padding:1px 5px;">▲</button>
              <button type="button" class="btn btn-outline btn-sm adm-mv-mqph" data-idx="${idx}" data-dir="1" ${idx === phases.length - 1 ? "disabled" : ""} style="padding:1px 5px;">▼</button>
            </div>
          </td>
          <td style="white-space:normal;min-width:160px;"><strong>${escapeHtml(pickLang(ph.title, lang))}</strong></td>
          <td style="white-space:nowrap;">
            <div style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;">
              <select class="form-control adm-mqph-qst" data-id="${ph.id}" style="width:auto;padding:3px 6px;font-size:0.78rem;">
                <option value="planned" ${ph.status === "planned" ? "selected" : ""}>${escapeHtml(M.stPlan)}</option>
                <option value="in_progress" ${ph.status === "in_progress" ? "selected" : ""}>${escapeHtml(M.stProg)}</option>
                <option value="done" ${ph.status === "done" ? "selected" : ""}>${escapeHtml(M.stDone)}</option>
              </select>
              <input type="number" class="form-control adm-mqph-qpct" data-id="${ph.id}" min="0" max="100" step="5" value="${Number(ph.progress || 0)}" style="width:68px;padding:3px 6px;font-size:0.8rem;" dir="ltr" />%
              <button type="button" class="btn btn-gold btn-sm adm-mqph-qsave" data-id="${ph.id}" title="💾" style="padding:3px 8px;">💾</button>
            </div>
          </td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm adm-edit-mqph" data-id="${ph.id}">${escapeHtml(tMain("btnEdit"))}</button>
            <button type="button" class="btn btn-danger btn-sm adm-del-mqph" data-id="${ph.id}">${escapeHtml(tMain("btnDelete"))}</button>
          </td>
        </tr>
      `).join("");

      const mqLay = mr.layout || {};
      const MQ_LAY_9 = {
        nb: { head: "🎛️ Oppsett, rekkefølge & synlighet for «Moskeen etter vedlikehold»", visBan: "Vis visjonsboks", shInt: "Vis innvendig seksjon", shIntZ: "Vis innvendige kort", shExt: "Vis utvendig seksjon", shExtZ: "Vis utvendige kort", shSvg: "Vis standard skisse (SVG) hvis bilde mangler", shCta: "Vis støtteknapp (Doner)", ordLbl: "Rekkefølge", ordInt: "Innvendig først", ordExt: "Utvendig først", gridLbl: "Visningsformat", grStk: "Full bredde (over hverandre)", grTwo: "Side ved side (2 kolonner)", saveLay: "💾 Lagre oppsett" },
        en: { head: "🎛️ Layout, Order & Visibility for «Post-Renovation & Blueprints»", visBan: "Show Vision Banner", shInt: "Show Interior Plan", shIntZ: "Show Interior Facility Cards", shExt: "Show Exterior Plan", shExtZ: "Show Exterior Cards", shSvg: "Show Default SVG Schematic if No Photo", shCta: "Show Support / Donate CTA", ordLbl: "Section Order", ordInt: "Interior First", ordExt: "Exterior First", gridLbl: "Layout Style", grStk: "Stacked (Full Width)", grTwo: "Side by Side (2 Columns)", saveLay: "💾 Save Layout" },
        ar: { head: "🎛️ التحكم في هيكلة وترتيب وعرض قسم «المسجد بعد الصيانة والمخططات»", visBan: "إظهار صندوق الرؤية", shInt: "إظهار المخطط الداخلي", shIntZ: "إظهار بطاقات المرافق الداخلية", shExt: "إظهار المخطط الخارجي", shExtZ: "إظهار بطاقات الواجهة الخارجية", shSvg: "إظهار الرسم التخطيطي (SVG) عند عدم رفع صورة", shCta: "إظهار شريط الدعم والتبرع", ordLbl: "ترتيب العرض", ordInt: "المخطط الداخلي أولاً", ordExt: "المخطط الخارجي أولاً", gridLbl: "نمط التخطيط", grStk: "عرض كامل (عمودي)", grTwo: "عمودان متجاوران", saveLay: "💾 حفظ إعدادات التخطيط" },
        so: { head: "🎛️ Habaynta & Muuqashada Qorshaha Masjidka", visBan: "Muuji Aragtida", shInt: "Muuji Qorshaha Gudaha", shIntZ: "Muuji Kaararka Gudaha", shExt: "Muuji Qorshaha Dibadda", shExtZ: "Muuji Kaararka Dibadda", shSvg: "Muuji Sawirka SVG", shCta: "Muuji Badhanka Taageerada", ordLbl: "Kala-horreynta", ordInt: "Gudaha marka hore", ordExt: "Dibadda marka hore", gridLbl: "Qaabka", grStk: "Isku xiga", grTwo: "Is barbar yaal (2)", saveLay: "💾 Kaydi Habaynta" },
        tr: { head: "🎛️ «Yenileme & Planlar» Yerleşim, Sıralama ve Görünürlük Ayarları", visBan: "Vizyon Kutusunu Göster", shInt: "İç Planı Göster", shIntZ: "İç Alan Kartlarını Göster", shExt: "Dış Planı Göster", shExtZ: "Dış Alan Kartlarını Göster", shSvg: "Fotoğraf Yoksa Varsayılan SVG Şemayı Göster", shCta: "Destek/Bağış Çağrısını Göster", ordLbl: "Bölüm Sırası", ordInt: "Önce İç Plan", ordExt: "Önce Dış Plan", gridLbl: "Görünüm Düzeni", grStk: "Tam Genişlik (Alt Alta)", grTwo: "Yan Yana (2 Sütun)", saveLay: "💾 Yerleşimi Kaydet" },
        ku: { head: "🎛️ Sazkirina Rêz û Xuyabûna «Mizgeft piştî Nûjenkirinê»", visBan: "Qutiya Dîtinê Nîşan bide", shInt: "Plana Hundir Nîşan bide", shIntZ: "Kartên Hundir", shExt: "Plana Derve Nîşan bide", shExtZ: "Kartên Derve", shSvg: "Nexşeya SVG Nîşan bide", shCta: "Bişkoka Piştgiriyê", ordLbl: "Rêzkirin", ordInt: "Hundir pêşî", ordExt: "Derve pêşî", gridLbl: "Şêwaz", grStk: "Yek li ser yekî", grTwo: "Li kêleka hev (2)", saveLay: "💾 Sazkirinê Tomar bike" },
        ur: { head: "🎛️ «مرمت کے بعد مسجد اور نقشے» کی ترتیب اور ڈسپلے کنٹرول", visBan: "وژن باکس دکھائیں", shInt: "اندرونی نقشہ دکھائیں", shIntZ: "اندرونی سہولیات کارڈز", shExt: "بیرونی نقشہ دکھائیں", shExtZ: "بیرونی کارڈز", shSvg: "تصویر نہ ہونے پر SVG خاکہ دکھائیں", shCta: "عطیہ بٹن دکھائیں", ordLbl: "ترتیب", ordInt: "پہلے اندرونی نقشہ", ordExt: "پہلے بیرونی نقشہ", gridLbl: "لے آؤٹ", grStk: "مکمل چوڑائی", grTwo: "دو کالم ساتھ ساتھ", saveLay: "💾 ترتیب محفوظ کریں" },
        fa: { head: "🎛️ تنظیمات چیدمان، ترتیب و نمایش «مسجد پس از بازسازی و نقشه‌ها»", visBan: "نمایش کادر چشم‌انداز", shInt: "نمایش نقشه داخلی", shIntZ: "نمایش کارت‌های داخلی", shExt: "نمایش نقشه بیرونی", shExtZ: "نمایش کارت‌های بیرونی", shSvg: "نمایش طرح پیش‌فرض SVG بدون عکس", shCta: "نمایش نوار حمایت مالی", ordLbl: "ترتیب نمایش", ordInt: "ابتدا نقشه داخلی", ordExt: "ابتدا نقشه بیرونی", gridLbl: "چیدمان", grStk: "تمام‌عرض (عمودی)", grTwo: "دو ستون کنار هم", saveLay: "💾 ذخیره چیدمان" },
        ps: { head: "🎛️ د «جومات تر بیارغونې وروسته او نقشې» د ترتیب او ښکارېدو کنټرول", visBan: "د لید بکس وښایاست", shInt: "داخلي نقشه وښایاست", shIntZ: "د داخلي برخو کارتونه", shExt: "بهرنۍ نقشه وښایاست", shExtZ: "د بهرنۍ برخې کارتونه", shSvg: "له انځور پرته SVG خاکه وښایاست", shCta: "د مرستې تڼۍ وښایاست", ordLbl: "ترتیب", ordInt: "لومړی داخلي", ordExt: "لومړی بهرنۍ", gridLbl: "بڼه", grStk: "بشپړ عرض", grTwo: "دوه کالمونه ترڅنګ", saveLay: "💾 ترتیب ثبت کړئ" }
      };
      const ML = MQ_LAY_9[lang] || MQ_LAY_9.nb;

      wrap.innerHTML = `
        <details open style="border:1.5px solid #c99738;border-radius:14px;padding:14px;background:#fffdf6;">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.96rem;">${escapeHtml(M.head)}</summary>
          <p class="alert-box alert-info" style="font-size:0.83rem;margin:10px 0 12px;">${escapeHtml(M.intro)}</p>

          <div style="border:1px solid #d4be8a;border-radius:11px;padding:11px;background:#ffffff;margin-bottom:14px;">
            <strong style="display:block;font-size:0.86rem;color:var(--andalus-deep);margin-bottom:8px;">${escapeHtml(ML.head)}</strong>
            <div class="vis-check-grid" style="margin-bottom:10px;">
              <label class="vis-pill"><input type="checkbox" id="mql-visban" ${mqLay.showVisionBanner !== false ? "checked" : ""} /><span>${escapeHtml(ML.visBan)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-int" ${mqLay.showInterior !== false ? "checked" : ""} /><span>${escapeHtml(ML.shInt)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-intz" ${mqLay.showInteriorZones !== false ? "checked" : ""} /><span>${escapeHtml(ML.shIntZ)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-ext" ${mqLay.showExterior !== false ? "checked" : ""} /><span>${escapeHtml(ML.shExt)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-extz" ${mqLay.showExteriorZones !== false ? "checked" : ""} /><span>${escapeHtml(ML.shExtZ)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-svg" ${mqLay.showSvgFallback !== false ? "checked" : ""} /><span>${escapeHtml(ML.shSvg)}</span></label>
              <label class="vis-pill"><input type="checkbox" id="mql-cta" ${mqLay.showSupportCta !== false ? "checked" : ""} /><span>${escapeHtml(ML.shCta)}</span></label>
            </div>
            <div class="form-grid-2">
              <div class="form-group" style="margin-bottom:6px;"><label>${escapeHtml(ML.ordLbl)}</label>
                <select id="mql-order" class="form-control">
                  <option value="interior_first" ${mqLay.order !== "exterior_first" ? "selected" : ""}>${escapeHtml(ML.ordInt)}</option>
                  <option value="exterior_first" ${mqLay.order === "exterior_first" ? "selected" : ""}>${escapeHtml(ML.ordExt)}</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:6px;"><label>${escapeHtml(ML.gridLbl)}</label>
                <select id="mql-grid" class="form-control">
                  <option value="stacked" ${mqLay.gridMode !== "side_by_side" ? "selected" : ""}>${escapeHtml(ML.grStk)}</option>
                  <option value="side_by_side" ${mqLay.gridMode === "side_by_side" ? "selected" : ""}>${escapeHtml(ML.grTwo)}</option>
                </select>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="adm-mq-save-layout">${escapeHtml(ML.saveLay)}</button>
          </div>

          ${(() => {
            const MQC_9 = {
              nb: { head: "📸 Nåværende moskébilder, Qibla-kompass & kartlenke (Fane 1)", photosLbl: "Bilder av nåværende moské (endre rekkefølge, bildetekst, legg til eller slett):", addPhoto: "➕ Last opp bilde", resetPhotos: "↺ 3 standardbilder", emptyPhotos: "Ingen bilder valgt (skjult).", capPh: "Valgfri bildetekst...", compassLbl: "🧭 Qibla-kompassbilde (standard: 3D gull/marineblå WebP, eller last opp eget):", compassReset: "↺ Standard 3D-kompass", angleLbl: "Qibla-vinkel (grader, standard 146°)", mapsLbl: "Google Maps-lenke for moskeen", saveMeta: "💾 Lagre vinkel, kartlenke & bildetekster", savedToast: "✅ Lagret!" },
              en: { head: "📸 Current Mosque Photos, Qibla Compass & Map Link (Tab 1)", photosLbl: "Current Mosque Photos (reorder, add caption, upload, or delete):", addPhoto: "➕ Upload Photo", resetPhotos: "↺ 3 Default Photos", emptyPhotos: "No photos selected (hidden).", capPh: "Optional caption...", compassLbl: "🧭 Qibla Compass Image (default: 3D Gold/Navy WebP, or upload custom):", compassReset: "↺ Default 3D Compass", angleLbl: "Qibla Angle (degrees, default 146°)", mapsLbl: "Mosque Google Maps URL", saveMeta: "💾 Save Angle, Map Link & Captions", savedToast: "✅ Saved!" },
              ar: { head: "📸 صور المسجد الحالية، البوصلة الفاخرة، وزاوية القبلة والخريطة (تبويب الوضع الحالي)", photosLbl: "صور المسجد الحالية (يمكنك الترتيب ↑↓ وإضافة تعليق أو الحذف أو رفع صور جديدة):", addPhoto: "➕ رفع صورة جديدة", resetPhotos: "↺ استعادة الصور الافتراضية", emptyPhotos: "لا توجد صور حالياً (سيُخفى شريط الصور).", capPh: "تعليق اختياري أسفل الصورة...", compassLbl: "🧭 صورة بوصلة القبلة (الافتراضية: البوصلة الذهبية الزرقاء المجسمة 3D — أو ارفع صورة أخرى):", compassReset: "↺ العودة للبوصلة المجسمة الافتراضية", angleLbl: "زاوية القبلة (بالدرجات — افتراضياً 146°)", mapsLbl: "رابط خريطة Google Maps للمسجد", saveMeta: "💾 حفظ زاوية القبلة والرابط والتعليقات", savedToast: "✅ تم الحفظ بنجاح!" },
              so: { head: "📸 Sawirrada Masaajidka, Kumbaska Qiblada & Khariidadda", photosLbl: "Sawirrada masaajidka (habee, qoraal ku dar ama tirtir):", addPhoto: "➕ Soo geli sawir", resetPhotos: "↺ 3 sawir ee asalka", emptyPhotos: "Wax sawir ah lama dooran.", capPh: "Faallo ikhtiyaari ah...", compassLbl: "🧭 Sawirka Kumbaska (asalka: 3D dahab/buluug):", compassReset: "↺ Kumbaska 3D ee asalka", angleLbl: "Xagasha Qiblada (146°)", mapsLbl: "Linkiga Google Maps", saveMeta: "💾 Kaydi xagasha, khariidadda & faallooyinka", savedToast: "✅ Waa la kaydiyay!" },
              tr: { head: "📸 Mevcut Cami Fotoğrafları, Kıble Pusulası & Harita Bağlantısı", photosLbl: "Mevcut Cami Fotoğrafları (sırala, açıklama ekle, yükle veya sil):", addPhoto: "➕ Fotoğraf Yükle", resetPhotos: "↺ 3 Varsayılan Fotoğraf", emptyPhotos: "Fotoğraf yok.", capPh: "İsteğe bağlı açıklama...", compassLbl: "🧭 Kıble Pusulası Görseli (varsayılan: 3D Altın/Lacivert WebP):", compassReset: "↺ Varsayılan 3D Pusula", angleLbl: "Kıble Açısı (derece, varsayılan 146°)", mapsLbl: "Cami Google Maps Bağlantısı", saveMeta: "💾 Açı, Harita ve Açıklamaları Kaydet", savedToast: "✅ Kaydedildi!" },
              ku: { head: "📸 Wêneyên Mizgeftê, Qiblenamê 3D & Girêdana Nexşeyê", photosLbl: "Wêneyên mizgefta niha (rêz bike, şîrove lê zêde bike an jê bibe):", addPhoto: "➕ Wêne Bar bike", resetPhotos: "↺ 3 Wêneyên Destpêkê", emptyPhotos: "Tu wêne nîne.", capPh: "Şîroveya bijarte...", compassLbl: "🧭 Wêneyê Qiblenamê (destpêk: 3D Zêr/Şîn):", compassReset: "↺ Qiblenamê 3D yê Destpêkê", angleLbl: "Goşeya Qibleyê (146°)", mapsLbl: "Girêdana Google Maps", saveMeta: "💾 Goşe, Nexşe û Şîroveyan Tomar bike", savedToast: "✅ Hat tomarkirin!" },
              ur: { head: "📸 مسجد کی تصاویر، 3D قبلہ کمپاس اور گوگل میپس لنک", photosLbl: "موجودہ مسجد کی تصاویر (ترتیب بدلیں، کیپشن لکھیں، اپ لوڈ یا حذف کریں):", addPhoto: "➕ نئی تصویر اپ لوڈ کریں", resetPhotos: "↺ 3 بنیادی تصاویر", emptyPhotos: "کوئی تصویر منتخب نہیں۔", capPh: "اختیاری کیپشن...", compassLbl: "🧭 قبلہ کمپاس تصویر (بنیادی: 3D گولڈ/نیوی WebP):", compassReset: "↺ بنیادی 3D کمپاس", angleLbl: "قبلہ کا زاویہ (ڈگری، بنیادی 146°)", mapsLbl: "مسجد گوگل میپس لنک", saveMeta: "💾 زاویہ، میپ لنک اور کیپشن محفوظ کریں", savedToast: "✅ محفوظ ہو گیا!" },
              fa: { head: "📸 تصاویر فعلی مسجد، قطب‌نمای 3D و لینک نقشه (تب ۱)", photosLbl: "تصاویر فعلی مسجد (چیدمان، افزودن توضیح، بارگذاری یا حذف):", addPhoto: "➕ بارگذاری تصویر", resetPhotos: "↺ ۳ تصویر پیش‌فرض", emptyPhotos: "تصویری انتخاب نشده است.", capPh: "توضیح اختیاری زیر تصویر...", compassLbl: "🧭 تصویر قطب‌نما (پیش‌فرض: قطب‌نمای سه‌بعدی طلایی/سرمه‌ای):", compassReset: "↺ قطب‌نمای 3D پیش‌فرض", angleLbl: "زاویه قبله (درجه، پیش‌فرض 146°)", mapsLbl: "لینک گوگل مپس مسجد", saveMeta: "💾 ذخیره زاویه، لینک نقشه و توضیحات", savedToast: "✅ ذخیره شد!" },
              ps: { head: "📸 د جومات انځورونه، 3D قطب‌نما او د نقشې لینک", photosLbl: "د اوسني جومات انځورونه (ترتیب، شرحه، پورته کول یا لرې کول):", addPhoto: "➕ انځور پورته کول", resetPhotos: "↺ ۳ اصلي انځورونه", emptyPhotos: "هېڅ انځور نشته.", capPh: "اختیاري شرحه...", compassLbl: "🧭 د قطب‌نما انځور (اصلي: 3D زرین/آبي WebP):", compassReset: "↺ اصلي 3D قطب‌نما", angleLbl: "د قبلې زاویه (درجې، اصلي 146°)", mapsLbl: "د جومات Google Maps لینک", saveMeta: "💾 زاویه، نقشه او شرحې خوندي کړئ", savedToast: "✅ خوندي شو!" }
            };
            const MC9 = MQC_9[lang] || MQC_9.nb;
            const defCurPhotos = [
              { url: "images/mosque-exterior.jpg", caption: "" },
              { url: "images/mosque-hall-1.jpg", caption: "" },
              { url: "images/mosque-hall-2.jpg", caption: "" }
            ];
            const rawCur = Array.isArray(mr.currentPhotos) ? mr.currentPhotos : defCurPhotos;
            const curPhotos = rawCur.map((e) => typeof e === "string" ? { url: e, caption: "" } : (e && e.url ? { url: e.url, caption: e.caption || "" } : null)).filter(Boolean);
            const cmpPreview = mr.qiblaCompassImage ? safeMediaUrl(mr.qiblaCompassImage) : "images/qibla-compass.webp?v=12.19";
            return `
              <div id="adm-sec-mosque-current-media" style="background:#f8fbff;border:1.5px solid #cbd7e6;border-radius:12px;padding:12px;margin-bottom:14px;">
                <h5 style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(MC9.head)}</h5>
                <div class="form-group">
                  <label style="font-weight:700;">${escapeHtml(MC9.photosLbl)} (${curPhotos.length})</label>
                  <div style="display:flex;flex-wrap:wrap;gap:10px;margin:8px 0;">
                    ${curPhotos.length ? curPhotos.map((ph, pi) => `
                      <div style="width:156px;border:1px solid #cbd7e6;border-radius:9px;overflow:hidden;background:#fff;display:flex;flex-direction:column;">
                        <img src="${escapeHtml(safeMediaUrl(ph.url))}" alt="" style="width:156px;height:90px;object-fit:cover;display:block;" />
                        <input type="text" class="form-control adm-mq-cur-cap" data-pidx="${pi}" value="${escapeHtml(pickLang(ph.caption, lang))}" placeholder="${escapeHtml(MC9.capPh)}" style="border:none;border-top:1px solid #e2e8f0;border-radius:0;font-size:0.75rem;padding:4px 6px;" />
                        <div style="display:flex;border-top:1px solid #e2e8f0;">
                          <button type="button" class="btn btn-outline btn-sm adm-mq-cur-up" data-pidx="${pi}" ${pi === 0 ? "disabled" : ""} style="flex:1;border-radius:0;padding:3px;font-size:0.74rem;" title="↑">↑</button>
                          <button type="button" class="btn btn-outline btn-sm adm-mq-cur-dn" data-pidx="${pi}" ${pi === curPhotos.length - 1 ? "disabled" : ""} style="flex:1;border-radius:0;padding:3px;font-size:0.74rem;" title="↓">↓</button>
                          <button type="button" class="btn btn-danger btn-sm adm-mq-cur-del" data-pidx="${pi}" style="flex:1.4;border-radius:0;padding:3px;font-size:0.74rem;">🗑️</button>
                        </div>
                      </div>`).join("") : `<small style="color:var(--ink-muted);">${escapeHtml(MC9.emptyPhotos)}</small>`}
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                    <label class="btn btn-primary btn-sm" style="margin:0;cursor:pointer;">${escapeHtml(MC9.addPhoto)}<input type="file" id="adm-mq-cur-add-file" accept="image/*" style="display:none;" /></label>
                    <button type="button" class="btn btn-outline btn-sm" id="adm-mq-cur-reset">${escapeHtml(MC9.resetPhotos)}</button>
                  </div>
                </div>
                <div class="form-group" style="margin-top:12px;padding-top:10px;border-top:1px dashed #cbd7e6;">
                  <label style="font-weight:700;">${escapeHtml(MC9.compassLbl)}</label>
                  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:6px;">
                    <img src="${escapeHtml(cmpPreview)}" alt="Qibla" style="width:58px;height:58px;object-fit:contain;border-radius:50%;border:1.5px solid #c99738;background:#fff;" />
                    <input type="file" id="adm-mq-compass-file" accept="image/*" class="form-control" style="max-width:260px;" />
                    ${mr.qiblaCompassImage ? `<button type="button" class="btn btn-outline btn-sm" id="adm-mq-compass-clear">${escapeHtml(MC9.compassReset)}</button>` : ""}
                  </div>
                </div>
                <div class="form-grid-2" style="margin-top:10px;padding-top:10px;border-top:1px dashed #cbd7e6;">
                  <div class="form-group" style="margin-bottom:6px;"><label style="font-weight:700;">${escapeHtml(MC9.angleLbl)}</label><input type="number" id="adm-mq-qibla-angle" class="form-control" min="0" max="359" step="1" dir="ltr" value="${escapeHtml(String(mr.qiblaAngle !== undefined && mr.qiblaAngle !== "" ? mr.qiblaAngle : 146))}" /></div>
                  <div class="form-group" style="margin-bottom:6px;"><label style="font-weight:700;">${escapeHtml(MC9.mapsLbl)}</label><input type="url" id="adm-mq-maps-url" class="form-control" dir="ltr" value="${escapeHtml(mr.mapsUrl || "https://maps.google.com/?q=Strandgata+19,+9405+Harstad,+Norway")}" /></div>
                </div>
                <button type="button" class="btn btn-gold btn-sm" id="adm-mq-cur-save-meta" data-saved-toast="${escapeHtml(MC9.savedToast)}">${escapeHtml(MC9.saveMeta)}</button>
              </div>`;
          })()}

                    <div class="form-group">
            <label>${escapeHtml(M.visLbl)} (${lang.toUpperCase()})</label>
            <textarea rows="3" id="adm-mq-vis" class="form-control">${escapeHtml(pickLang(mr.visionIntro, lang))}</textarea>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>${escapeHtml(M.intImgLbl)}</label>
              <input type="file" id="adm-mq-int-file" accept="image/*" class="form-control" />
              ${mr.interiorPlanImage ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${escapeHtml(safeMediaUrl(mr.interiorPlanImage))}" style="width:130px;height:78px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-mq-int-clear" class="btn btn-danger btn-sm">&times;</button></div>` : ""}
            </div>
            <div class="form-group">
              <label>${escapeHtml(M.extImgLbl)}</label>
              <input type="file" id="adm-mq-ext-file" accept="image/*" class="form-control" />
              ${mr.exteriorPlanImage ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><img src="${escapeHtml(safeMediaUrl(mr.exteriorPlanImage))}" style="width:130px;height:78px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" /><button type="button" id="adm-mq-ext-clear" class="btn btn-danger btn-sm">&times;</button></div>` : ""}
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>${escapeHtml(M.intDescLbl)} (${lang.toUpperCase()})</label>
              <textarea rows="3" id="adm-mq-int-desc" class="form-control">${escapeHtml(pickLang(mr.interiorDesc, lang))}</textarea>
            </div>
            <div class="form-group">
              <label>${escapeHtml(M.extDescLbl)} (${lang.toUpperCase()})</label>
              <textarea rows="3" id="adm-mq-ext-desc" class="form-control">${escapeHtml(pickLang(mr.exteriorDesc, lang))}</textarea>
            </div>
          </div>

          <div class="form-group">
            <label>${escapeHtml(M.planIntroLbl)} (${lang.toUpperCase()})</label>
            <textarea rows="3" id="adm-mq-plan-intro" class="form-control">${escapeHtml(pickLang(mr.planIntro, lang))}</textarea>
          </div>

          <div class="form-group">
            <label>${escapeHtml(M.pdfLbl)}</label>
            <input type="file" id="adm-mq-pdf-file" accept="application/pdf" class="form-control" />
            ${mr.planPdfName ? `<div style="font-size:0.82rem;margin-top:5px;color:var(--success);font-weight:700;">📄 ${escapeHtml(mr.planPdfName)} <button type="button" id="adm-mq-pdf-clear" class="btn btn-danger btn-sm" style="padding:1px 6px;">&times;</button></div>` : ""}
          </div>

          <div id="adm-mq-status" class="alert-box alert-success" style="display:none;margin-bottom:10px;"></div>
          <button type="button" class="btn btn-gold" id="adm-mq-save-texts">${escapeHtml(M.saveTexts)}</button>

          <hr style="margin:18px 0;border:none;border-top:1px dashed #d4be8a;" />
          <h4 id="adm-sec-mosque-phases" style="margin:0 0 10px;color:var(--andalus-deep);">${escapeHtml(M.phHead)} (${phases.length})</h4>

          <div class="form-grid-2">
            <div class="form-group"><label>${escapeHtml(M.phTitle)} (${lang.toUpperCase()})</label><input type="text" id="mqph-title" class="form-control" value="${editPh ? escapeHtml(pickLang(editPh.title, lang)) : ""}" /></div>
            <div class="form-group"><label>${escapeHtml(M.phTime)}</label><input type="text" id="mqph-time" class="form-control" value="${editPh ? escapeHtml(editPh.timeframe || "") : ""}" placeholder="Fase ${phases.length + 1} / 2026" /></div>
            <div class="form-group"><label>${escapeHtml(M.phStatus)}</label>
              <select id="mqph-status" class="form-control">
                <option value="planned" ${!editPh || editPh.status === "planned" ? "selected" : ""}>${escapeHtml(M.stPlan)}</option>
                <option value="in_progress" ${editPh && editPh.status === "in_progress" ? "selected" : ""}>${escapeHtml(M.stProg)}</option>
                <option value="done" ${editPh && editPh.status === "done" ? "selected" : ""}>${escapeHtml(M.stDone)}</option>
              </select>
            </div>
            <div class="form-group"><label>${escapeHtml(M.phPct)}</label><input type="number" id="mqph-pct" class="form-control" min="0" max="100" step="5" value="${editPh ? Number(editPh.progress || 0) : 0}" /></div>
          </div>
          <div class="form-group"><label>${escapeHtml(M.phDesc)} (${lang.toUpperCase()})</label><textarea rows="2" id="mqph-desc" class="form-control">${editPh ? escapeHtml(pickLang(editPh.desc, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-primary btn-sm" id="mqph-save">${escapeHtml(M.phSave)}</button>
            ${editPh ? `<button type="button" class="btn btn-outline btn-sm" id="mqph-cancel">${escapeHtml(M.phNew)}</button>` : ""}
          </div>

          <div class="table-responsive">
            <table class="data-table">
              <thead><tr><th>#</th><th>${escapeHtml(M.phTitle)}</th><th>${escapeHtml(M.phStatus)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
              <tbody>${phaseRows}</tbody>
            </table>
          </div>
        </details>
      `;

      // Media uploads (high clarity up to 1400px without watermark distortion on architectural plans)
      function readBlueprintImage(file, onDone) {
        if (!file) return;
        const r = new FileReader();
        r.onload = (ev) => {
          const im = new Image();
          im.onload = () => {
            const maxW = 1280;
            const sc = im.width > maxW ? (maxW / im.width) : 1;
            const c = document.createElement("canvas");
            c.width = Math.round(im.width * sc);
            c.height = Math.round(im.height * sc);
            c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
            try { const wp = c.toDataURL("image/webp", 0.84); onDone((wp && wp.startsWith("data:image/webp")) ? wp : c.toDataURL("image/jpeg", 0.85)); } catch { onDone(ev.target.result); }
          };
          im.src = ev.target.result;
        };
        r.readAsDataURL(file);
      }

      const getNormCurPhotos = () => {
        const defArr = [
          { url: "images/mosque-exterior.jpg", caption: "" },
          { url: "images/mosque-hall-1.jpg", caption: "" },
          { url: "images/mosque-hall-2.jpg", caption: "" }
        ];
        const raw = Array.isArray(mr.currentPhotos) ? mr.currentPhotos : defArr;
        return raw.map((e) => typeof e === "string" ? { url: e, caption: "" } : (e && e.url ? { url: e.url, caption: e.caption || "" } : null)).filter(Boolean);
      };
      wrap.querySelectorAll(".adm-mq-cur-del").forEach((btn) => btn.addEventListener("click", () => {
        const pi = parseInt(btn.dataset.pidx, 10);
        const curList = getNormCurPhotos();
        if (pi >= 0 && pi < curList.length) {
          curList.splice(pi, 1);
          mr.currentPhotos = curList;
          saveStore(false, ["settings"]);
          renderMosqueRenovationEditor();
        }
      }));
      wrap.querySelectorAll(".adm-mq-cur-up").forEach((btn) => btn.addEventListener("click", () => {
        const pi = parseInt(btn.dataset.pidx, 10);
        const curList = getNormCurPhotos();
        if (pi > 0 && pi < curList.length) {
          const tmp = curList[pi - 1]; curList[pi - 1] = curList[pi]; curList[pi] = tmp;
          mr.currentPhotos = curList;
          saveStore(false, ["settings"]);
          renderMosqueRenovationEditor();
        }
      }));
      wrap.querySelectorAll(".adm-mq-cur-dn").forEach((btn) => btn.addEventListener("click", () => {
        const pi = parseInt(btn.dataset.pidx, 10);
        const curList = getNormCurPhotos();
        if (pi >= 0 && pi < curList.length - 1) {
          const tmp = curList[pi + 1]; curList[pi + 1] = curList[pi]; curList[pi] = tmp;
          mr.currentPhotos = curList;
          saveStore(false, ["settings"]);
          renderMosqueRenovationEditor();
        }
      }));
      const addCurInp = document.getElementById("adm-mq-cur-add-file");
      if (addCurInp) addCurInp.addEventListener("change", (e) => {
        if (e.target.files[0]) readBlueprintImage(e.target.files[0], async (d) => {
          const url = await uploadMediaToCloudOrKeep(d, "mosque", `current-${Date.now()}.webp`);
          const curList = getNormCurPhotos();
          curList.push({ url, caption: "" });
          mr.currentPhotos = curList;
          saveStore(false, ["settings"]);
          renderMosqueRenovationEditor();
        });
      });
      const rstCurBtn = document.getElementById("adm-mq-cur-reset");
      if (rstCurBtn) rstCurBtn.addEventListener("click", () => {
        delete mr.currentPhotos;
        saveStore(false, ["settings"]);
        renderMosqueRenovationEditor();
      });
      const cmpFileInp = document.getElementById("adm-mq-compass-file");
      if (cmpFileInp) cmpFileInp.addEventListener("change", (e) => {
        if (e.target.files[0]) readBlueprintImage(e.target.files[0], async (d) => {
          mr.qiblaCompassImage = await uploadMediaToCloudOrKeep(d, "mosque", "qibla-compass.webp");
          saveStore(false, ["settings"]);
          renderMosqueRenovationEditor();
        });
      });
      const clrCmpBtn = document.getElementById("adm-mq-compass-clear");
      if (clrCmpBtn) clrCmpBtn.addEventListener("click", () => {
        mr.qiblaCompassImage = "";
        saveStore(false, ["settings"]);
        renderMosqueRenovationEditor();
      });
      const saveMetaBtn = document.getElementById("adm-mq-cur-save-meta");
      if (saveMetaBtn) saveMetaBtn.addEventListener("click", async () => {
        const origLbl = saveMetaBtn.textContent;
        saveMetaBtn.disabled = true;
        saveMetaBtn.textContent = "⏳ ...";
        try {
          const degVal = Math.max(0, Math.min(359, parseInt(document.getElementById("adm-mq-qibla-angle").value, 10) || 146));
          const mapVal = (document.getElementById("adm-mq-maps-url").value || "").trim();
          mr.qiblaAngle = degVal;
          mr.mapsUrl = mapVal || "https://maps.google.com/?q=Strandgata+19,+9405+Harstad,+Norway";
          const curList = getNormCurPhotos();
          const capInputs = Array.from(wrap.querySelectorAll(".adm-mq-cur-cap"));
          for (const inp of capInputs) {
            const pi = parseInt(inp.dataset.pidx, 10);
            if (!curList[pi]) continue;
            const cVal = (inp.value || "").trim();
            if (!cVal) {
              curList[pi].caption = "";
            } else {
              const prevVal = pickLang(curList[pi].caption, lang).trim();
              if (cVal !== prevVal || typeof curList[pi].caption !== "object" || Object.keys(curList[pi].caption || {}).length < 9) {
                const trMap = typeof autoTranslateToAllLangs === "function"
                  ? await autoTranslateToAllLangs(cVal, lang)
                  : { [lang]: cVal };
                curList[pi].caption = { ...(typeof curList[pi].caption === "object" && curList[pi].caption ? curList[pi].caption : {}), ...trMap, [lang]: cVal };
              }
            }
          }
          mr.currentPhotos = curList;
          saveStore(false, ["settings"]);
          if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(saveMetaBtn.dataset.savedToast || "✅", "success", 2800);
          renderMosqueRenovationEditor();
        } finally {
          saveMetaBtn.disabled = false;
          saveMetaBtn.textContent = origLbl;
        }
      });

            document.getElementById("adm-mq-int-file").addEventListener("change", (e) => {
        if (e.target.files[0]) readBlueprintImage(e.target.files[0], async (d) => {
          mr.interiorPlanImage = await uploadMediaToCloudOrKeep(d, "mosque", "interior.webp");
          saveStore(false, ["settings"]); renderMosqueRenovationEditor();
        });
      });
      document.getElementById("adm-mq-ext-file").addEventListener("change", (e) => {
        if (e.target.files[0]) readBlueprintImage(e.target.files[0], async (d) => {
          mr.exteriorPlanImage = await uploadMediaToCloudOrKeep(d, "mosque", "exterior.webp");
          saveStore(false, ["settings"]); renderMosqueRenovationEditor();
        });
      });
      const clrInt = document.getElementById("adm-mq-int-clear");
      if (clrInt) clrInt.addEventListener("click", () => { mr.interiorPlanImage = ""; saveStore(false, ["settings"]); renderMosqueRenovationEditor(); });
      const clrExt = document.getElementById("adm-mq-ext-clear");
      if (clrExt) clrExt.addEventListener("click", () => { mr.exteriorPlanImage = ""; saveStore(false, ["settings"]); renderMosqueRenovationEditor(); });

      document.getElementById("adm-mq-pdf-file").addEventListener("change", (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = async (ev) => {
          const stP = document.getElementById("adm-mq-status");
          mr.planPdfUrl = await uploadMediaToCloudOrKeep(ev.target.result, "mosque_pdf", f.name, (pct) => {
            if (stP) {
              stP.className = "alert-box alert-info";
              stP.style.display = "block";
              stP.innerHTML = `<div class="adm-up-prog-wrap"><span>☁️ ${escapeHtml(f.name)}</span><strong dir="ltr">${pct}%</strong><div class="adm-up-prog-bar"><div style="width:${pct}%;"></div></div></div>`;
            }
          });
          mr.planPdfName = f.name;
          saveStore(false, ["settings"]);
          renderMosqueRenovationEditor();
        };
        r.readAsDataURL(f);
      });
      const clrPdf = document.getElementById("adm-mq-pdf-clear");
      if (clrPdf) clrPdf.addEventListener("click", () => { mr.planPdfUrl = ""; mr.planPdfName = ""; saveStore(false, ["settings"]); renderMosqueRenovationEditor(); });

      const origVis = pickLang(mr.visionIntro, lang);
      const origInt = pickLang(mr.interiorDesc, lang);
      const origExt = pickLang(mr.exteriorDesc, lang);
      const origPln = pickLang(mr.planIntro, lang);

      document.getElementById("adm-mq-save-texts").addEventListener("click", async () => {
        const stEl = document.getElementById("adm-mq-status");
        resetTranslateReport();
        if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = tAdm("translating"); }

        const nv = document.getElementById("adm-mq-vis").value.trim();
        const ni = document.getElementById("adm-mq-int-desc").value.trim();
        const ne = document.getElementById("adm-mq-ext-desc").value.trim();
        const np = document.getElementById("adm-mq-plan-intro").value.trim();

        const [trV, trI, trE, trP] = await Promise.all([
          (nv && nv !== origVis) ? autoTranslateToAllLangs(nv, lang) : null,
          (ni && ni !== origInt) ? autoTranslateToAllLangs(ni, lang) : null,
          (ne && ne !== origExt) ? autoTranslateToAllLangs(ne, lang) : null,
          (np && np !== origPln) ? autoTranslateToAllLangs(np, lang) : null
        ]);
        if (trV) mr.visionIntro = { ...(mr.visionIntro || {}), ...trV, [lang]: nv };
        if (trI) mr.interiorDesc = { ...(mr.interiorDesc || {}), ...trI, [lang]: ni };
        if (trE) mr.exteriorDesc = { ...(mr.exteriorDesc || {}), ...trE, [lang]: ne };
        if (trP) mr.planIntro = { ...(mr.planIntro || {}), ...trP, [lang]: np };

        const w = formatTranslateWarning(lang);
        saveStore(false, ["settings"]);
        if (stEl) {
          stEl.className = w ? "alert-box alert-warn" : "alert-box alert-success";
          stEl.style.display = "block";
          stEl.textContent = w || ("✅ " + tAdm("savedOk"));
        }
      });

      const phCancel = document.getElementById("mqph-cancel");
      if (phCancel) phCancel.addEventListener("click", () => { editingMosquePhaseId = null; renderMosqueRenovationEditor(); });

      document.getElementById("mqph-save").addEventListener("click", async () => {
        const tVal = document.getElementById("mqph-title").value.trim();
        const dVal = document.getElementById("mqph-desc").value.trim();
        const timeframe = document.getElementById("mqph-time").value.trim();
        const status = document.getElementById("mqph-status").value || "planned";
        let progress = Math.max(0, Math.min(100, Math.round(Number(document.getElementById("mqph-pct").value) || 0)));
        if (status === "done" && progress < 100) progress = 100;
        if (!tVal) return;

        resetTranslateReport();
        const stEl = document.getElementById("adm-mq-status");
        if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = tAdm("translating"); }

        const [trT, trD] = await Promise.all([
          autoTranslateToAllLangs(tVal, lang),
          autoTranslateToAllLangs(dVal || tVal, lang)
        ]);
        const w = formatTranslateWarning(lang);
        const list = Array.isArray(mr.phases) ? mr.phases : [];
        if (editingMosquePhaseId) {
          const idx = list.findIndex(x => x.id === editingMosquePhaseId);
          if (idx >= 0) {
            list[idx] = {
              ...list[idx],
              timeframe, status, progress,
              title: { ...(list[idx].title || {}), ...trT, [lang]: tVal },
              desc: { ...(list[idx].desc || {}), ...trD, [lang]: dVal || tVal }
            };
            logPublicationEvent("edit", "mosque", tVal || editingMosquePhaseId, editingMosquePhaseId, `${status} (${progress}%)`);
          }
          editingMosquePhaseId = null;
        } else {
          const newMpId = "mp_" + Date.now();
          list.push({
            id: newMpId,
            timeframe: timeframe || `Fase ${list.length + 1}`,
            status, progress,
            title: trT,
            desc: trD
          });
          logPublicationEvent("add", "mosque", tVal || newMpId, newMpId, `${status} (${progress}%)`);
        }
        mr.phases = list;
        saveStore(false, ["settings"]);
        renderMosqueRenovationEditor();
        const stEl2 = document.getElementById("adm-mq-status");
        if (stEl2) {
          stEl2.className = w ? "alert-box alert-warn" : "alert-box alert-success";
          stEl2.style.display = "block";
          stEl2.textContent = w || ("✅ " + tAdm("savedOk"));
        }
      });

      const saveLayBtn = document.getElementById("adm-mq-save-layout");
      if (saveLayBtn) saveLayBtn.addEventListener("click", () => {
        mr.layout = {
          showVisionBanner: !!document.getElementById("mql-visban").checked,
          showInterior: !!document.getElementById("mql-int").checked,
          showInteriorZones: !!document.getElementById("mql-intz").checked,
          showExterior: !!document.getElementById("mql-ext").checked,
          showExteriorZones: !!document.getElementById("mql-extz").checked,
          showSvgFallback: !!document.getElementById("mql-svg").checked,
          showSupportCta: !!document.getElementById("mql-cta").checked,
          order: document.getElementById("mql-order").value === "exterior_first" ? "exterior_first" : "interior_first",
          gridMode: document.getElementById("mql-grid").value === "side_by_side" ? "side_by_side" : "stacked"
        };
        logAdminAction("mosque_layout_save", `${mr.layout.order}/${mr.layout.gridMode}`);
        saveStore(false, ["settings"]);
        notifyQuickSaved();
      });
      wrap.querySelectorAll(".adm-mqph-qsave").forEach(b => b.addEventListener("click", () => {
        const pid = b.dataset.id;
        const stSel = wrap.querySelector(`.adm-mqph-qst[data-id="${pid}"]`);
        const pctInp = wrap.querySelector(`.adm-mqph-qpct[data-id="${pid}"]`);
        const target = (mr.phases || []).find(x => x && x.id === pid);
        if (!target) return;
        const nextSt = (stSel && stSel.value) || target.status || "planned";
        let nextPct = Math.max(0, Math.min(100, Math.round(Number(pctInp ? pctInp.value : target.progress) || 0)));
        if (nextSt === "done" && nextPct < 100) nextPct = 100;
        target.status = nextSt;
        target.progress = nextPct;
        logAdminAction("mosque_phase_quick", `${pid}: ${nextSt} ${nextPct}%`);
        logPublicationEvent("edit", "mosque", pickLang(target.title, lang) || pid, pid, `${nextSt} (${nextPct}%)`);
        saveStore(false, ["settings"]);
        notifyQuickSaved();
        renderMosqueRenovationEditor();
      }));
      wrap.querySelectorAll(".adm-mv-mqph").forEach(b => b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const dir = Number(b.dataset.dir);
        const arr = mr.phases || [];
        const to = idx + dir;
        if (to < 0 || to >= arr.length) return;
        const tmp = arr[idx]; arr[idx] = arr[to]; arr[to] = tmp;
        logAdminAction("mosque_phase_reorder", `${idx}->${to}`);
        saveStore(false, ["settings"]);
        notifyQuickSaved();
        renderMosqueRenovationEditor();
      }));
      wrap.querySelectorAll(".adm-edit-mqph").forEach(b => b.addEventListener("click", () => {
        editingMosquePhaseId = b.dataset.id; renderMosqueRenovationEditor();
      }));
      wrap.querySelectorAll(".adm-del-mqph").forEach(b => b.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        const origIdx = (mr.phases || []).findIndex(x => x && x.id === b.dataset.id);
        const removed = origIdx >= 0 ? mr.phases[origIdx] : null;
        if (editingMosquePhaseId === b.dataset.id) editingMosquePhaseId = null;
        mr.phases = (mr.phases || []).filter(x => x.id !== b.dataset.id);
        if (removed) logPublicationEvent("delete", "mosque", pickLang(removed.title, lang) || removed.id, removed.id, "phase");
        saveStore(false, ["settings"]); renderMosqueRenovationEditor(); renderAdminWorkspaceChrome();
        if (removed) {
          registerAdminUndo(pickLang(removed.title, lang) || removed.id, () => {
            mr.phases = mr.phases || [];
            mr.phases.splice(Math.min(origIdx, mr.phases.length), 0, removed);
            logPublicationEvent("restore", "mosque", pickLang(removed.title, lang) || removed.id, removed.id, "phase-undo");
            saveStore(false, ["settings"]); renderMosqueRenovationEditor(); renderAdminWorkspaceChrome();
          });
        }
      }));
    })();

    // Render Annual Financial Transparency & General Assembly Archive Manager
    let editingArchiveDocId = null;
    let draftArchivePdfUrl = "";
    let draftArchivePdfName = "";

    (function renderAnnualArchiveEditor() {
      const wrap = document.getElementById("adm-annual-archive-box");
      if (!wrap) return;
      hydrateCommunityToolsDefaults(STORE);
      STORE.settings.annualArchive = Array.isArray(STORE.settings.annualArchive) ? STORE.settings.annualArchive : [];
      const docs = STORE.settings.annualArchive;
      const ed = editingArchiveDocId ? docs.find(d => d.id === editingArchiveDocId) : null;

      const AA_ADM = {
        nb: {
          head: "📂 Årlig arkiv for økonomisk åpenhet & generalforsamling (PDF)",
          hint: "Last opp årsrapporter (Årsrapport), protokoller fra generalforsamlingen og reviderte årsregnskaper. Tips: For store PDF-filer (>1,5 MB) legg filen i docs/ på GitHub (f.eks. docs/arsrapport-2026.pdf) og skriv banen nedenfor.",
          yearLbl: "År", catLbl: "Kategori", dateLbl: "Dokumentdato", titleLbl: "Dokumenttittel", sumLbl: "Kort beskrivelse",
          pdfPathLbl: "PDF-sti / URL (f.eks. docs/arsrapport-2026.pdf)", pdfUpLbl: "Eller last opp PDF direkte (≤ 1,5 MB)",
          saveBtn: "💾 Lagre arkivdokument (9 språk)", newBtn: "+ Nytt dokument",
          cRep: "📊 Årsrapport", cGa: "🏛️ Generalforsamling", cFin: "💼 Årsregnskap & revisjon", cGr: "📄 Tilskudd & styring",
          bigWarn: "⚠️ PDF-filen er over 1,5 MB. Legg den heller i docs/-mappen på GitHub og skriv banen for best hastighet.",
          colDoc: "Dokument", colPdf: "PDF"
        },
        en: {
          head: "📂 Annual Financial Transparency & General Assembly Archive (PDF)",
          hint: "Upload Annual Reports (Årsrapport), General Assembly minutes, and audited financial statements. Tip: For PDFs larger than 1.5 MB, upload to docs/ on GitHub and enter its path below (e.g. docs/arsrapport-2026.pdf).",
          yearLbl: "Year", catLbl: "Category", dateLbl: "Document Date", titleLbl: "Document Title", sumLbl: "Short Summary",
          pdfPathLbl: "PDF Path / URL (e.g. docs/arsrapport-2026.pdf)", pdfUpLbl: "Or upload PDF directly (≤ 1.5 MB)",
          saveBtn: "💾 Save Archive Document (9 langs)", newBtn: "+ New Document",
          cRep: "📊 Annual Report", cGa: "🏛️ General Assembly", cFin: "💼 Financial Statement", cGr: "📄 Grants & Governance",
          bigWarn: "⚠️ PDF exceeds 1.5 MB. Please upload it to docs/ on GitHub and enter its path for optimal performance.",
          colDoc: "Document", colPdf: "PDF"
        },
        ar: {
          head: "📂 إدارة الأرشيف السنوي للشفافية المالية والجمعية العمومية (PDF)",
          hint: "ارفع التقارير السنوية (Årsrapport) ومحاضر الجمعية العمومية والتقارير المالية المدقَّقة لتعزيز الشفافية أمام الأعضاء وبلدية هارستاد وجهات المنح. نصيحة: للملفات الأكبر من 1.5 ميغابايت، ارفعها داخل مجلد docs/ على GitHub واكتب مسارها (مثل docs/arsrapport-2026.pdf).",
          yearLbl: "السنة", catLbl: "التصنيف", dateLbl: "تاريخ المستند", titleLbl: "عنوان المستند", sumLbl: "نبذة مختصرة",
          pdfPathLbl: "مسار أو رابط ملف PDF (مثال: docs/arsrapport-2026.pdf)", pdfUpLbl: "أو رفع ملف PDF مباشرة (حتى 1.5 MB)",
          saveBtn: "💾 حفظ المستند بالأرشيف (9 لغات)", newBtn: "+ مستند جديد",
          cRep: "📊 التقرير السنوي (Årsrapport)", cGa: "🏛️ محضر الجمعية العمومية", cFin: "💼 التقرير المالي والمراجعة", cGr: "📄 مستندات المنح والحوكمة",
          bigWarn: "⚠️ حجم ملف PDF أكبر من 1.5 MB. يُفضّل رفعه إلى مجلد docs/ على GitHub وكتابة مساره للحفاظ على سرعة الموقع.",
          colDoc: "المستند", colPdf: "ملف PDF"
        },
        so: {
          head: "📂 Maamulka Kaydka Sannadlaha & Golaha Guud (PDF)",
          hint: "Soo geli warbixinnada sannadlaha ah, qoraallada Golaha Guud iyo xisaab-xirka. Faylasha ka weyn 1.5 MB ku rid galka docs/ ee GitHub.",
          yearLbl: "Sannad", catLbl: "Qaybta", dateLbl: "Taariikhda", titleLbl: "Cinwaanka", sumLbl: "Sharaxaad kooban",
          pdfPathLbl: "Jidka PDF (tusaale docs/arsrapport-2026.pdf)", pdfUpLbl: "Ama soo geli PDF toos (≤ 1.5 MB)",
          saveBtn: "💾 Kaydi dukumeentiga (9 luqadood)", newBtn: "+ Dukumeenti cusub",
          cRep: "📊 Warbixinta Sannadka", cGa: "🏛️ Golaha Guud", cFin: "💼 Xisaab-xirka Maaliyadda", cGr: "📄 Deeqaha & Maamulka",
          bigWarn: "⚠️ Faylka PDF wuxuu ka weyn yahay 1.5 MB. Ku rid galka docs/ ee GitHub.",
          colDoc: "Dukumeenti", colPdf: "PDF"
        },
        tr: {
          head: "📂 Yıllık Mali Şeffaflık & Genel Kurul Arşivi Yönetimi (PDF)",
          hint: "Yıllık raporları (Årsrapport), Genel Kurul tutanaklarını ve mali tabloları ekleyin. 1.5 MB'tan büyük PDF'leri GitHub docs/ klasörüne yükleyip yolunu yazın.",
          yearLbl: "Yıl", catLbl: "Kategori", dateLbl: "Belge Tarihi", titleLbl: "Belge Başlığı", sumLbl: "Kısa Özet",
          pdfPathLbl: "PDF Yolu / URL (ör. docs/arsrapport-2026.pdf)", pdfUpLbl: "Veya doğrudan PDF yükle (≤ 1.5 MB)",
          saveBtn: "💾 Arşiv Belgesini Kaydet (9 dil)", newBtn: "+ Yeni Belge",
          cRep: "📊 Yıllık Rapor", cGa: "🏛️ Genel Kurul", cFin: "💼 Mali Tablo & Denetim", cGr: "📄 Hibe & Yönetim",
          bigWarn: "⚠️ PDF 1.5 MB'tan büyük. En iyi hız için GitHub docs/ klasörüne yükleyip yolunu girin.",
          colDoc: "Belge", colPdf: "PDF"
        },
        ku: {
          head: "📂 Rêveberiya Arşîva Salane û Civata Giştî (PDF)",
          hint: "Raporên salane, protokolên Civata Giştî û hesabên darayî bar bike. Ji bo PDF-yên ji 1.5 MB mezintir, wan di peldanka docs/ a GitHub de bar bike.",
          yearLbl: "Sal", catLbl: "Beş", dateLbl: "Dîroka Belgeyê", titleLbl: "Sernavê Belgeyê", sumLbl: "Kurte",
          pdfPathLbl: "Rêya PDF / URL (mînak docs/arsrapport-2026.pdf)", pdfUpLbl: "An rasterast PDF bar bike (≤ 1.5 MB)",
          saveBtn: "💾 Belgeya Arşîvê Tomar bike (9 ziman)", newBtn: "+ Belgeya Nû",
          cRep: "📊 Rapora Salane", cGa: "🏛️ Civata Giştî", cFin: "💼 Rapora Darayî", cGr: "📄 Piştgirî & Rêveberî",
          bigWarn: "⚠️ PDF ji 1.5 MB mezintir e. Ji bo leza herî baş wê li peldanka docs/ a GitHub bar bike.",
          colDoc: "Belge", colPdf: "PDF"
        },
        ur: {
          head: "📂 سالانہ مالی شفافیت اور جنرل اسمبلی آرکائیو (PDF)",
          hint: "سالانہ رپورٹس، جنرل اسمبلی کی کارروائیاں اور مالیاتی گوشوارے شامل کریں۔ 1.5 MB سے بڑی فائلز GitHub کے docs/ فولڈر میں رکھ کر پاتھ درج کریں۔",
          yearLbl: "سال", catLbl: "زمرہ", dateLbl: "دستاویز کی تاریخ", titleLbl: "دستاویز کا عنوان", sumLbl: "مختصر خلاصہ",
          pdfPathLbl: "PDF پاتھ / لنک (مثلاً docs/arsrapport-2026.pdf)", pdfUpLbl: "یا براہِ راست PDF اپ لوڈ کریں (≤ 1.5 MB)",
          saveBtn: "💾 آرکائیو دستاویز محفوظ کریں (9 زبانیں)", newBtn: "+ نئی دستاویز",
          cRep: "📊 سالانہ رپورٹ", cGa: "🏛️ جنرل اسمبلی", cFin: "💼 مالیاتی رپورٹ", cGr: "📄 گرانٹس اور گورننس",
          bigWarn: "⚠️ PDF فائل 1.5 MB سے بڑی ہے۔ بہتر رفتار کے لیے اسے GitHub کے docs/ فولڈر میں اپ لوڈ کریں۔",
          colDoc: "دستاویز", colPdf: "PDF"
        },
        fa: {
          head: "📂 مدیریت آرشیف سالانه شفافیت مالی و مجمع عمومی (PDF)",
          hint: "گزارش‌های سالانه، صورت‌جلسات مجمع عمومی و گزارش‌های مالی را اضافه کنید. برای فایل‌های بزرگ‌تر از 1.5 MB، فایل را در پوشه docs/ در GitHub قرار دهید.",
          yearLbl: "سال", catLbl: "دسته", dateLbl: "تاریخ سند", titleLbl: "عنوان سند", sumLbl: "خلاصه کوتاه",
          pdfPathLbl: "مسیر یا لینک PDF (مثلاً docs/arsrapport-2026.pdf)", pdfUpLbl: "یا آپلود مستقیم PDF (≤ 1.5 MB)",
          saveBtn: "💾 ذخیره سند آرشیف (۹ زبان)", newBtn: "+ سند جدید",
          cRep: "📊 گزارش سالانه", cGa: "🏛️ مجمع عمومی", cFin: "💼 گزارش مالی و تفتیش", cGr: "📄 کمک‌هزینه و حاکمیت",
          bigWarn: "⚠️ حجم PDF بیش از 1.5 MB است. لطفاً آن را در پوشه docs/ در GitHub قرار داده و مسیرش را وارد کنید.",
          colDoc: "سند", colPdf: "PDF"
        },
        ps: {
          head: "📂 د کلني مالي روڼتیا او عمومي غونډې آرشیف اداره (PDF)",
          hint: "کلني راپورونه، د عمومي غونډې راپورونه او مالي اسناد زیات کړئ. له 1.5 MB لوی فایلونه په GitHub کې د docs/ پوشې ته پورته کړئ.",
          yearLbl: "کال", catLbl: "کټګوري", dateLbl: "د سند نېټه", titleLbl: "د سند سرلیک", sumLbl: "لنډیز",
          pdfPathLbl: "د PDF لاره / لینک (لکه docs/arsrapport-2026.pdf)", pdfUpLbl: "یا مستقیم PDF پورته کړئ (≤ 1.5 MB)",
          saveBtn: "💾 د آرشیف سند ثبتول (۹ ژبې)", newBtn: "+ نوی سند",
          cRep: "📊 کلنی راپور", cGa: "🏛️ عمومي غونډه", cFin: "💼 مالي راپور", cGr: "📄 مرستې او مدیریت",
          bigWarn: "⚠️ د PDF فایل له 1.5 MB لوی دی. مهرباني وکړئ د GitHub په docs/ پوشه کې یې کېږدئ.",
          colDoc: "سند", colPdf: "PDF"
        }
      };
      const L = AA_ADM[lang] || AA_ADM.nb;
      const catMap = { annual_report: L.cRep, general_assembly: L.cGa, financial: L.cFin, grant_doc: L.cGr };
      const curPdfUrl = draftArchivePdfUrl || (ed ? (ed.pdfUrl || "") : "");
      const curPdfName = draftArchivePdfName || (ed ? (ed.pdfName || "") : "");
      const isBase64Pdf = /^data:application\/pdf;base64,/i.test(curPdfUrl);

      const rowsHtml = docs
        .slice()
        .sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0) || String(b.date || "").localeCompare(String(a.date || "")))
        .map(d => `
          <tr style="${d.visible === false ? "opacity:0.55;background:#f8fafc;" : ""}">
            ${hasPermission("adm-display") ? `<td style="text-align:center;"><input type="checkbox" class="adm-vis-chk adm-vis-aa-chk" data-id="${escapeHtml(d.id)}" ${d.visible !== false ? "checked" : ""} title="👁️" /></td>` : ""}
            <td style="font-weight:800;">${escapeHtml(d.year || "")}</td>
            <td>${escapeHtml(catMap[d.category] || d.category || "")}</td>
            <td style="white-space:normal;min-width:180px;"><strong>${escapeHtml(pickLang(d.title, lang))}</strong><br/><small style="color:var(--ink-muted);">${escapeHtml(d.date || "")}</small></td>
            <td style="text-align:center;">${d.pdfUrl ? "✅ PDF" : "⏳"}</td>
            <td style="white-space:nowrap;">
              <button type="button" class="btn btn-outline btn-sm adm-edit-aa" data-id="${escapeHtml(d.id)}">${escapeHtml(tMain("btnEdit"))}</button>
              <button type="button" class="btn btn-danger btn-sm adm-del-aa" data-id="${escapeHtml(d.id)}">${escapeHtml(tMain("btnDelete"))}</button>
            </td>
          </tr>`).join("");

      wrap.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <h4 style="margin:0;color:var(--andalus-deep);">${escapeHtml(L.head)}</h4>
          ${ed ? `<button type="button" class="btn btn-outline btn-sm" id="adm-aa-reset">${escapeHtml(L.newBtn)}</button>` : ""}
        </div>
        <div class="alert-box alert-info" style="font-size:0.83rem;margin-bottom:12px;">ℹ️ ${escapeHtml(L.hint)}</div>

        <div class="form-grid-2">
          <div class="form-group">
            <label>${escapeHtml(L.yearLbl)}</label>
            <input type="number" id="adm-aa-year" class="form-control" min="2010" max="2040" value="${escapeHtml(ed ? (ed.year || 2026) : new Date().getFullYear())}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.catLbl)}</label>
            <select id="adm-aa-cat" class="form-control">
              <option value="annual_report" ${(!ed || ed.category === "annual_report") ? "selected" : ""}>${escapeHtml(L.cRep)}</option>
              <option value="general_assembly" ${(ed && ed.category === "general_assembly") ? "selected" : ""}>${escapeHtml(L.cGa)}</option>
              <option value="financial" ${(ed && ed.category === "financial") ? "selected" : ""}>${escapeHtml(L.cFin)}</option>
              <option value="grant_doc" ${(ed && ed.category === "grant_doc") ? "selected" : ""}>${escapeHtml(L.cGr)}</option>
            </select>
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.dateLbl)}</label>
            <input type="date" id="adm-aa-date" class="form-control" value="${escapeHtml(ed ? (ed.date || getHarstadTodayISO()) : getHarstadTodayISO())}" />
          </div>
          <div class="form-group">
            <label>${escapeHtml(L.pdfPathLbl)}</label>
            <input type="text" id="adm-aa-url" class="form-control" dir="ltr" placeholder="docs/arsrapport-2026.pdf" value="${escapeHtml(isBase64Pdf ? "" : curPdfUrl)}" />
          </div>
        </div>

        <div class="form-group">
          <label>${escapeHtml(L.pdfUpLbl)}</label>
          <input type="file" id="adm-aa-file" accept="application/pdf" class="form-control" />
          <div id="adm-aa-file-info" style="font-size:0.8rem;margin-top:4px;color:var(--success);">${curPdfName ? `📄 ${escapeHtml(curPdfName)}` : ""}</div>
        </div>

        <div class="form-group">
          <label>${escapeHtml(L.titleLbl)} (${lang.toUpperCase()})</label>
          <input type="text" id="adm-aa-title" class="form-control" value="${escapeHtml(ed ? pickLang(ed.title, lang) : "")}" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(L.sumLbl)} (${lang.toUpperCase()})</label>
          <textarea rows="2" id="adm-aa-sum" class="form-control">${escapeHtml(ed ? pickLang(ed.summary, lang) : "")}</textarea>
        </div>

        <div id="adm-aa-status" class="alert-box alert-success" style="display:none;margin-bottom:10px;"></div>
        <button type="button" class="btn btn-primary" id="adm-aa-save">${escapeHtml(L.saveBtn)}</button>

        <div class="table-responsive" style="margin-top:14px;">
          <table class="data-table">
            <thead><tr>${hasPermission("adm-display") ? "<th>👁️</th>" : ""}<th>${escapeHtml(L.yearLbl)}</th><th>${escapeHtml(L.catLbl)}</th><th>${escapeHtml(L.colDoc)}</th><th>${escapeHtml(L.colPdf)}</th><th>${escapeHtml(tAdm("colActions"))}</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;

      const resetBtn = document.getElementById("adm-aa-reset");
      if (resetBtn) resetBtn.addEventListener("click", () => {
        editingArchiveDocId = null; draftArchivePdfUrl = ""; draftArchivePdfName = "";
        renderAnnualArchiveEditor();
      });

      const fileInp = document.getElementById("adm-aa-file");
      if (fileInp) fileInp.addEventListener("change", (ev) => {
        const f = ev.target.files[0];
        if (!f) return;
        const infoEl = document.getElementById("adm-aa-file-info");
        if (f.size > 1572864) {
          if (infoEl) { infoEl.style.color = "#b45309"; infoEl.textContent = L.bigWarn; }
          fileInp.value = "";
          return;
        }
        const r = new FileReader();
        r.onload = async (e2) => {
          draftArchivePdfUrl = await uploadMediaToCloudOrKeep(e2.target.result, "archive_pdf", f.name, (pct) => {
            if (infoEl) {
              infoEl.style.color = "var(--andalus-deep)";
              infoEl.innerHTML = `<div class="adm-up-prog-wrap"><span>☁️ ${escapeHtml(f.name)}</span><strong dir="ltr">${pct}%</strong><div class="adm-up-prog-bar"><div style="width:${pct}%;"></div></div></div>`;
            }
          });
          draftArchivePdfName = f.name;
          const isCloud = /^https:\/\//i.test(String(draftArchivePdfUrl || ""));
          if (infoEl) { infoEl.style.color = "var(--success)"; infoEl.textContent = `${isCloud ? "☁️ " : "📄 "}${f.name} (${Math.round(f.size / 1024)} KB)`; }
        };
        r.readAsDataURL(f);
      });

      document.getElementById("adm-aa-save").addEventListener("click", async () => {
        const year = Math.max(2000, Math.min(2050, parseInt(document.getElementById("adm-aa-year").value, 10) || new Date().getFullYear()));
        const category = document.getElementById("adm-aa-cat").value || "annual_report";
        const date = document.getElementById("adm-aa-date").value || getHarstadTodayISO();
        const urlInput = (document.getElementById("adm-aa-url").value || "").trim();
        const titleTxt = (document.getElementById("adm-aa-title").value || "").trim();
        const sumTxt = (document.getElementById("adm-aa-sum").value || "").trim();
        if (!titleTxt) return;

        const stEl = document.getElementById("adm-aa-status");
        resetTranslateReport();
        if (stEl) { stEl.className = "alert-box alert-info"; stEl.style.display = "block"; stEl.textContent = tAdm("translating"); }

        const [trT, trS] = await Promise.all([
          autoTranslateToAllLangs(titleTxt, lang),
          sumTxt ? autoTranslateToAllLangs(sumTxt, lang) : Promise.resolve({})
        ]);
        const warn = formatTranslateWarning(lang);

        let finalPdfUrl = "";
        let finalPdfName = "";
        if (urlInput) {
          finalPdfUrl = urlInput;
          finalPdfName = urlInput.split("/").pop().split("?")[0] || `NKS-${year}.pdf`;
        } else if (draftArchivePdfUrl) {
          finalPdfUrl = draftArchivePdfUrl;
          finalPdfName = draftArchivePdfName || `NKS-${year}.pdf`;
        } else if (ed) {
          finalPdfUrl = ed.pdfUrl || "";
          finalPdfName = ed.pdfName || "";
        }

        const rec = {
          id: editingArchiveDocId || ("aa_" + Date.now()),
          year,
          category,
          date,
          pdfUrl: finalPdfUrl,
          pdfName: finalPdfName,
          visible: ed ? (ed.visible !== false) : true,
          title: { ...(ed && ed.title ? ed.title : {}), ...trT, [lang]: titleTxt },
          summary: { ...(ed && ed.summary ? ed.summary : {}), ...trS, [lang]: sumTxt }
        };

        if (editingArchiveDocId) {
          const i = docs.findIndex(x => x.id === editingArchiveDocId);
          if (i >= 0) docs[i] = rec;
        } else {
          docs.unshift(rec);
        }
        STORE.settings.annualArchive = docs;
        logAdminAction("archive_save", `${year} - ${titleTxt}`);
        logPublicationEvent(editingArchiveDocId ? "edit" : "add", "mosque", `${year} — ${titleTxt}`, rec.id, "archive");
        editingArchiveDocId = null; draftArchivePdfUrl = ""; draftArchivePdfName = "";
        saveStore(false, ["settings"]);
        renderAnnualArchiveEditor();
        const st2 = document.getElementById("adm-aa-status");
        if (st2) {
          st2.className = warn ? "alert-box alert-warn" : "alert-box alert-success";
          st2.style.display = "block";
          st2.textContent = warn || ("✅ " + tAdm("savedOk"));
        }
      });

      wrap.querySelectorAll(".adm-vis-aa-chk").forEach(chk => chk.addEventListener("change", () => {
        if (!hasPermission("adm-display")) return;
        const item = docs.find(x => x.id === chk.dataset.id);
        if (item) { item.visible = chk.checked; saveStore(false, ["settings"]); renderAnnualArchiveEditor(); }
      }));
      wrap.querySelectorAll(".adm-edit-aa").forEach(b => b.addEventListener("click", () => {
        editingArchiveDocId = b.dataset.id; draftArchivePdfUrl = ""; draftArchivePdfName = "";
        renderAnnualArchiveEditor();
      }));
      wrap.querySelectorAll(".adm-del-aa").forEach(b => b.addEventListener("click", () => {
        if (!confirm(tAdm("confirmDel"))) return;
        const origIdx = docs.findIndex(x => x && x.id === b.dataset.id);
        const removed = origIdx >= 0 ? docs[origIdx] : null;
        if (editingArchiveDocId === b.dataset.id) { editingArchiveDocId = null; draftArchivePdfUrl = ""; draftArchivePdfName = ""; }
        STORE.settings.annualArchive = docs.filter(x => x.id !== b.dataset.id);
        if (removed) logPublicationEvent("delete", "mosque", pickLang(removed.title, lang) || removed.id, removed.id, "archive");
        saveStore(false, ["settings"]);
        renderAnnualArchiveEditor();
        if (removed) {
          registerAdminUndo(pickLang(removed.title, lang) || removed.id, () => {
            STORE.settings.annualArchive = STORE.settings.annualArchive || [];
            STORE.settings.annualArchive.splice(Math.min(origIdx, STORE.settings.annualArchive.length), 0, removed);
            logPublicationEvent("restore", "mosque", pickLang(removed.title, lang) || removed.id, removed.id, "archive-undo");
            saveStore(false, ["settings"]); renderAnnualArchiveEditor();
          });
        }
      }));
    })();
  }

  // ---- TAB 7: BOARD (WITH BIO), DONATIONS (CAMPAIGNS/VIPPS/QR), ZAKAT, HALAL, JANAZAH & CONSTANTS ----

  window.__NKS_ADM_MODS = window.__NKS_ADM_MODS || {};
  window.__NKS_ADM_MODS.community = {
    renderAdmQuran,
    renderAdmMembers,
    renderAdmSms,
    renderAdmCommunity,
    setMemberFilter: (m) => { memberFilterMode = m || "all"; }
  };
})();
