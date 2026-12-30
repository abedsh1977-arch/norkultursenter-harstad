/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY BOARD, ABOUT, ARCHIVE & BYLAWS MODULE (v12.39)
   - Loaded strictly on-demand when opening Board / About / Bylaws (0 KB boot)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, DOC_PDF_BTN_9, NO_FLAG_SVG_GLOBAL, buildEncyclopediaSkeletonHtml,
    buildPrintLayoutHtml, getBrandLogoUrl, getSiteCms, getSiteOriginUrl,
    getWaIcsUi, isRtlLangCode, nksIcoImg, printOrMobilePdf, safeHref,
    safeHtml, stripLeadingEmoji, waIconImgHtml
  } = B;

  const BOARD_UI = {"nb": {"filterAll": "Alle medlemmer", "filterRegular": "Faste medlemmer", "filterDeputy": "Varamedlemmer", "filterCommittees": "5 fagkomiteer", "secRegularTitle": "Faste styremedlemmer (inkludert leder og nestleder)", "secRegularSub": "Valgte faste medlemmer av styret med fullt styreansvar og stemmerett (7 faste plasser).", "secDeputyTitle": "Varamedlemmer i styret (Reserve)", "secDeputySub": "3 ekstra varamedlemmer som trer inn ved forfall i rekkefølge i henhold til senterets vedtekter.", "secCommTitle": "Organisering gjennom 5 fagkomiteer (Arbeidsplan 2026–2028)", "secCommSub": "Hvert fast styremedlem har hovedansvar for oppfølgingen av én fagkomité for å fordele oppgavene og involvere ressurspersoner i fellesskapet.", "commLeadLbl": "Ansvarlig styremedlem:", "commLeadUnassigned": "Tildeles av styret i kontrollpanelet", "commBadgePrefix": "Komité:", "tagRegular": "Fast styremedlem", "tagDeputy": "Varamedlem", "summaryBadge": "{r} faste • {d} vara (Totalt {t})", "emptyRegular": "Ingen faste styremedlemmer er synlige for øyeblikket.", "emptyDeputy": "Ingen varamedlemmer er synlige for øyeblikket."}, "en": {"filterAll": "All Board Members", "filterRegular": "Regular Members", "filterDeputy": "Reserve Members", "filterCommittees": "5 Committees", "secRegularTitle": "Regular Board Members (incl. Chair & Vice Chair)", "secRegularSub": "Elected full voting members of the Board of Directors (7 regular seats).", "secDeputyTitle": "Reserve (Alternate) Board Members", "secDeputySub": "3 additional reserve members who step in by rank whenever a regular member is absent, per the bylaws.", "secCommTitle": "5 Specialized Committees (Action Plan 2026–2028)", "secCommSub": "One regular board member oversees each of the five specialized committees to distribute workload and engage community talent.", "commLeadLbl": "Supervising Board Member:", "commLeadUnassigned": "Assigned by the Board in Admin Panel", "commBadgePrefix": "Committee:", "tagRegular": "Regular Member", "tagDeputy": "Reserve Member", "summaryBadge": "{r} Regular • {d} Reserve (Total {t})", "emptyRegular": "No regular board members are currently visible.", "emptyDeputy": "No reserve board members are currently visible."}, "ar": {"filterAll": "جميع الأعضاء", "filterRegular": "الأعضاء الأساسيون", "filterDeputy": "الأعضاء الاحتياطيون", "filterCommittees": "اللجان الخمس التخصصية", "secRegularTitle": "الأعضاء الأساسيون في مجلس الإدارة (بمن فيهم الرئيس ونائب الرئيس)", "secRegularSub": "أعضاء المجلس السبعة الأساسيون المنتخبون ذوو المسؤولية الإدارية الكاملة وحق التصويت (7 مقاعد أساسية).", "secDeputyTitle": "الأعضاء الاحتياطيون الإضافيون لمجلس الإدارة (الاحتياط)", "secDeputySub": "3 أعضاء احتياطيين إضافيين ينوبون عن الأعضاء الأساسيين بالترتيب عند الغياب وفق النظام الأساسي.", "secCommTitle": "تنظيم العمل عبر 5 لجان تخصصية (خطة العمل 2026–2028)", "secCommSub": "لتوزيع الجهد وإشراك كفاءات المجتمع، يُشرف عضو من مجلس الإدارة على متابعة كل لجنة من اللجان الخمس المعتمدة.", "commLeadLbl": "عضو مجلس الإدارة المشرف:", "commLeadUnassigned": "يُحدَّد من قِبل المجلس في لوحة التحكم", "commBadgePrefix": "اللجنة:", "tagRegular": "عضو أساسي", "tagDeputy": "عضو احتياط", "summaryBadge": "{r} أساسيون • {d} احتياط (الإجمالي {t})", "emptyRegular": "لا يوجد أعضاء أساسيون ظاهرون حالياً.", "emptyDeputy": "لا يوجد أعضاء احتياطيون ظاهرون حالياً."}, "so": {"filterAll": "Dhammaan Xubnaha", "filterRegular": "Xubnaha Rasmiga ah", "filterDeputy": "Xubnaha Kaydka", "filterCommittees": "5-ta Guddi Hoosaad", "secRegularTitle": "Xubnaha Rasmiga ah ee Guddiga (Guddoomiyaha & Ku-xigeenka)", "secRegularSub": "7-da xubnood ee rasmiga ah ee la doortay oo leh mas'uuliyad buuxda iyo xuquuqda codbixinta.", "secDeputyTitle": "Xubnaha Kaydka ee Dheeraadka ah (Varamedlemmer)", "secDeputySub": "3 xubnood oo kayd ah oo buuxiya booska marka xubin rasmi ah maqnaato sida ku cad xeerka xarunta.", "secCommTitle": "Habaynta Shaqada ee 5-ta Guddi Hoosaad (Qorshaha 2026–2028)", "secCommSub": "Xubin kasta oo guddiga ka mid ah ayaa mas'uul ka ah la socoshada hal guddi si shaqada loo qaybsado loogana qaybgeliyo xirfadlayaasha bulshada.", "commLeadLbl": "Xubinta Guddiga ee Kormeeraysa:", "commLeadUnassigned": "Waxaa lagu magacaabaa qaybta maamulka", "commBadgePrefix": "Guddiga:", "tagRegular": "Xubin Rasmi ah", "tagDeputy": "Xubin Kayd ah", "summaryBadge": "{r} Rasmi • {d} Kayd (Wadarta {t})", "emptyRegular": "Ma jiraan xubno rasmi ah oo hadda muuqda.", "emptyDeputy": "Ma jiraan xubno kayd ah oo hadda muuqda."}, "tr": {"filterAll": "Tüm Üyeler", "filterRegular": "Asıl Üyeler", "filterDeputy": "Yedek Üyeler", "filterCommittees": "5 Uzmanlık Komitesi", "secRegularTitle": "Yönetim Kurulu Asıl Üyeleri (Başkan ve Başkan Yardımcısı dahil)", "secRegularSub": "Genel Kurul tarafından seçilen tam yetkili ve oy hakkına sahip 7 asıl yönetim kurulu üyesi.", "secDeputyTitle": "Yönetim Kurulu Yedek Üyeleri", "secDeputySub": "Tüzük gereği asıl üyelerin yokluğunda sırayla göreve katılan 3 ek yedek üye.", "secCommTitle": "5 Uzmanlık Komitesi ile Görev Dağılımı (2026–2028 Çalışma Planı)", "secCommSub": "İş yükünü paylaşmak ve topluluk uzmanlarını dahil etmek amacıyla her komitenin takibinden bir yönetim kurulu üyesi sorumludur.", "commLeadLbl": "Sorumlu Yönetim Kurulu Üyesi:", "commLeadUnassigned": "Kontrol panelinden yönetim tarafından atanır", "commBadgePrefix": "Komite:", "tagRegular": "Asıl Üye", "tagDeputy": "Yedek Üye", "summaryBadge": "{r} Asıl • {d} Yedek (Toplam {t})", "emptyRegular": "Şu anda görünür asıl üye bulunmuyor.", "emptyDeputy": "Şu anda görünür yedek üye bulunmuyor."}, "ku": {"filterAll": "Hemû Endam", "filterRegular": "Endamên Sereke", "filterDeputy": "Endamên Yedek", "filterCommittees": "5 Komîteyên Pisporî", "secRegularTitle": "Endamên Sereke yên Desteya Rêveber (Serok û Cîgirê Serok jî di nav de)", "secRegularSub": "7 endamên hilbijartî yên sereke bi berpirsiyariya temam û mafê dengdanê.", "secDeputyTitle": "Endamên Yedek (Cîgir) ên Zêde", "secDeputySub": "3 endamên yedek ên ku li gorî rêziknameyê di nebûna endamên sereke de bi rêzê beşdar dibin.", "secCommTitle": "Rêxistinkirina Kar bi 5 Komîteyên Pisporî (Plana 2026–2028)", "secCommSub": "Ji bo parvekirina kar û tevlîkirina şarezayên civakê, endamekî desteyê berpirsê şopandina her komîteyekê ye.", "commLeadLbl": "Endamê Desteyê yê Berpirs:", "commLeadUnassigned": "Ji aliyê desteyê ve di panelê de tê diyarkirin", "commBadgePrefix": "Komîte:", "tagRegular": "Endamê Sereke", "tagDeputy": "Endamê Yedek", "summaryBadge": "{r} Sereke • {d} Yedek (Giştî {t})", "emptyRegular": "Niha tu endamê sereke nayê nîşandan.", "emptyDeputy": "Niha tu endamê yedek nayê nîşandan."}, "ur": {"filterAll": "تمام ارکان", "filterRegular": "بنیادی ارکان", "filterDeputy": "احتیاطی / متبادل ارکان", "filterCommittees": "5 خصوصی کمیٹیاں", "secRegularTitle": "بورڈ کے بنیادی ارکان (بشمول صدر اور نائب صدر)", "secRegularSub": "جنرل اسمبلی کے منتخب 7 بنیادی ارکان جنہیں مکمل انتظامی ذمہ داری اور حقِ رائے دہی حاصل ہے۔", "secDeputyTitle": "بورڈ کے اضافی احتیاطی / متبادل ارکان", "secDeputySub": "3 اضافی احتیاطی ارکان جو آئین کے مطابق کسی بنیادی رکن کی غیر حاضری میں ترتیب وار شریک ہوتے ہیں۔", "secCommTitle": "5 خصوصی کمیٹیوں کے ذریعے کام کی تقسیم (عملی منصوبہ 2026–2028)", "secCommSub": "ذمہ داریوں کی تقسیم اور کمیونٹی کے ماہرین کو شامل کرنے کے لیے ہر کمیٹی کی نگرانی بورڈ کا ایک رکن کرتا ہے۔", "commLeadLbl": "نگران رکنِ بورڈ:", "commLeadUnassigned": "کنٹرول پینل سے بورڈ کی جانب سے مقرر کیا جائے گا", "commBadgePrefix": "کمیٹی:", "tagRegular": "بنیادی رکن", "tagDeputy": "احتیاطی رکن", "summaryBadge": "{r} بنیادی • {d} احتیاطی (کل {t})", "emptyRegular": "اس وقت کوئی بنیادی رکن ظاہر نہیں ہے۔", "emptyDeputy": "اس وقت کوئی احتیاطی رکن ظاہر نہیں ہے۔"}, "fa": {"filterAll": "همه اعضا", "filterRegular": "اعضای اصلی", "filterDeputy": "اعضای علی‌البدل (احتیاطی)", "filterCommittees": "۵ کمیته تخصصی", "secRegularTitle": "اعضای اصلی هیئت مدیره (از جمله رئیس و نایب رئیس)", "secRegularSub": "۷ عضو اصلی منتخب مجمع عمومی با مسئولیت کامل اداری و حق رأی.", "secDeputyTitle": "اعضای علی‌البدل (احتیاطی) اضافی هیئت مدیره", "secDeputySub": "۳ عضو علی‌البدل اضافی که مطابق اساسنامه در غیاب اعضای اصلی به ترتیب جایگزین می‌شوند.", "secCommTitle": "سازماندهی کار از طریق ۵ کمیته تخصصی (برنامه کاری ۲۰۲۶–۲۰۲۸)", "secCommSub": "برای تقسیم وظایف و مشارکت نیروهای متخصص جامعه، یک عضو هیئت مدیره مسئول پیگیری هر کمیته است.", "commLeadLbl": "عضو مسئول هیئت مدیره:", "commLeadUnassigned": "توسط هیئت مدیره در پنل مدیریت تعیین می‌شود", "commBadgePrefix": "کمیته:", "tagRegular": "عضو اصلی", "tagDeputy": "عضو علی‌البدل", "summaryBadge": "{r} اصلی • {d} علی‌البدل (جمع {t})", "emptyRegular": "اکنون هیچ عضو اصلی قابل نمایش نیست.", "emptyDeputy": "اکنون هیچ عضو علی‌البدل قابل نمایش نیست."}, "ps": {"filterAll": "ټول غړي", "filterRegular": "اصلي غړي", "filterDeputy": "احتیاطي غړي", "filterCommittees": "۵ تخصصي کمېټې", "secRegularTitle": "د مدیره پلاوي اصلي غړي (د رئیس او مرستیال په ګډون)", "secRegularSub": "د عمومي غونډې ۷ منتخب اصلي غړي چې بشپړ اداري مسؤلیت او د رایې حق لري.", "secDeputyTitle": "د مدیره پلاوي اضافي احتیاطي غړي", "secDeputySub": "۳ اضافي احتیاطي غړي چې د اساسنامې له مخې د اصلي غړو په نشتون کې په ترتیب سره ګډون کوي.", "secCommTitle": "د ۵ تخصصي کمېټو له لارې د کار تنظیم (کاري پلان ۲۰۲۶–۲۰۲۸)", "secCommSub": "د دندو د وېش او د ټولنې د متخصصینو د ګډون لپاره، د مدیره پلاوي یو غړی د هرې کمېټې د څارنې مسؤل دی.", "commLeadLbl": "مسؤل د پلاوي غړی:", "commLeadUnassigned": "په اداري پنل کې د پلاوي لخوا ټاکل کېږي", "commBadgePrefix": "کمېټه:", "tagRegular": "اصلي غړی", "tagDeputy": "احتیاطي غړی", "summaryBadge": "{r} اصلي • {d} احتیاطي (ټول {t})", "emptyRegular": "اوس مهال کوم اصلي غړی نه ښکاري.", "emptyDeputy": "اوس مهال کوم احتیاطي غړی نه ښکاري."}};

  function isDeputyMember(m) {
    if (U && typeof U.isDeputyBoardMember === "function") return U.isDeputyBoardMember(m);
    return !!(m && (m.memberType === "deputy" || m.memberType === "reserve"));
  }

  function sortBoardGroup(arr) {
    return arr
      .map((item, idx) => ({ item, idx }))
      .sort((a, b) => {
        const oa = Number(a.item && a.item.sortOrder);
        const ob = Number(b.item && b.item.sortOrder);
        const hasA = Number.isFinite(oa) && oa > 0;
        const hasB = Number.isFinite(ob) && ob > 0;
        if (hasA && hasB && oa !== ob) return oa - ob;
        if (hasA && !hasB) return -1;
        if (!hasA && hasB) return 1;
        return a.idx - b.idx;
      })
      .map(x => x.item);
  }

  function renderBoardModal() {
    const grid = document.getElementById("board-members-grid");
    if (!grid) return;
    grid.classList.remove("board-grid");
    grid.classList.add("board-sections-wrap");

    const ui = BOARD_UI[B.getLang()] || BOARD_UI.nb;
    const vis = (S.get().visibility) || {};
    const showCommitteesFeature = vis.boardCommittees !== false;
    if (!showCommitteesFeature && B.getBoardFilter() === "committees") B.setBoardFilter("all");

    const allVisible = (S.get().board || []).filter(m => m && m.visible !== false);
    const regularList = sortBoardGroup(allVisible.filter(m => !isDeputyMember(m)));
    const deputyList = sortBoardGroup(allVisible.filter(m => isDeputyMember(m)));
    const committeesList = (U && Array.isArray(U.DEFAULT_BOARD_COMMITTEES)) ? U.DEFAULT_BOARD_COMMITTEES : [];

    const buildCard = (m, idx, isDep) => {
      const numDisp = (Number.isFinite(Number(m.sortOrder)) && Number(m.sortOrder) > 0) ? Number(m.sortOrder) : (idx + 1);
      const safePhone = m.phone && !String(m.phone).includes("000 00") ? String(m.phone).trim() : "";
      const comm = (showCommitteesFeature && !isDep && m.committeeKey && U && typeof U.getBoardCommitteeByKey === "function")
        ? U.getBoardCommitteeByKey(m.committeeKey)
        : null;
      let roleTxt = String(U.pickLang(m.roleBadge, B.getLang()) || "").trim();
      if (!comm) {
        roleTxt = roleTxt.replace(/\s*[•\-–—]\s*(?:Komit[eé]|Committee|اللجنة|Guddiga|Komite|Komîteya|کمیٹی|کمیته|کمېټه)\s*\d*.*$/i, "").trim();
      }
      return `
        <article class="board-card ${isDep ? "is-deputy" : "is-regular"}">
          <div class="board-card-top">
            <span class="board-role-badge ${isDep ? "is-deputy" : "is-regular"}">${U.escapeHtml(roleTxt)}</span>
            <span class="board-type-pill ${isDep ? "is-deputy" : "is-regular"}">${nksIcoImg(isDep ? "dsb-shield" : "member", "board-badge-ico")}<span>${U.escapeHtml(isDep ? ui.tagDeputy : ui.tagRegular)}</span> <b class="board-rank-num" dir="ltr">#${numDisp}</b></span>
          </div>
          <h4>${U.escapeHtml(U.pickLang(m.name, B.getLang()))}</h4>
          ${comm ? `<div class="board-comm-chip">${nksIcoImg(comm.iconKey || "bylaws", "board-chip-ico")}<strong>${U.escapeHtml(ui.commBadgePrefix)}</strong> <span>${comm.num}. ${U.escapeHtml(U.pickLang(comm.name, B.getLang()))}</span></div>` : ""}
          <div class="board-contact">
            <span>${U.escapeHtml(U.tMain("boardContactLbl"))}</span>
            <a href="mailto:${U.escapeHtml(m.email)}" dir="ltr" class="nks-u-13">${U.escapeHtml(m.email)}</a>
            ${safePhone ? ` • <a href="tel:${U.escapeHtml(safePhone.replace(/\s+/g, ""))}" dir="ltr" class="nks-u-13">${U.escapeHtml(safePhone)}</a>` : ""}
          </div>
          <p class="board-bio">
            <strong>${U.escapeHtml(U.tMain("boardBioLbl"))}</strong> ${U.escapeHtml(U.pickLang(m.bio, B.getLang()))}
          </p>
        </article>`;
    };

    const showRegular = B.getBoardFilter() === "all" || B.getBoardFilter() === "regular";
    const showDeputy = B.getBoardFilter() === "all" || B.getBoardFilter() === "deputy";
    const showCommittees = showCommitteesFeature && committeesList.length > 0 && (B.getBoardFilter() === "all" || B.getBoardFilter() === "committees");
    const totalCount = regularList.length + deputyList.length;
    const summaryText = ui.summaryBadge
      .replace("{r}", String(regularList.length))
      .replace("{d}", String(deputyList.length))
      .replace("{t}", String(totalCount));

    const filterBarHtml = `
      <div class="board-filter-bar">
        <div class="filter-pills nks-u-03">
          <button type="button" class="filter-pill filter-pill-ico ${B.getBoardFilter() === "all" ? "active" : ""}" data-board-filter="all">${nksIcoImg("about", "board-pill-ico")}<span>${U.escapeHtml(ui.filterAll)} (${totalCount})</span></button>
          <button type="button" class="filter-pill filter-pill-ico ${B.getBoardFilter() === "regular" ? "active" : ""}" data-board-filter="regular">${nksIcoImg("member", "board-pill-ico")}<span>${U.escapeHtml(ui.filterRegular)} (${regularList.length})</span></button>
          <button type="button" class="filter-pill filter-pill-ico ${B.getBoardFilter() === "deputy" ? "active" : ""}" data-board-filter="deputy">${nksIcoImg("dsb-shield", "board-pill-ico")}<span>${U.escapeHtml(ui.filterDeputy)} (${deputyList.length})</span></button>
          ${showCommitteesFeature ? `<button type="button" class="filter-pill filter-pill-ico ${B.getBoardFilter() === "committees" ? "active" : ""}" data-board-filter="committees">${nksIcoImg("bylaws", "board-pill-ico")}<span>${U.escapeHtml(ui.filterCommittees)} (${committeesList.length})</span></button>` : ""}
        </div>
        <span class="board-summary-pill">${U.escapeHtml(summaryText)}</span>
      </div>`;

    const regularSectionHtml = showRegular ? `
      <section class="board-section-block is-regular">
        <div class="board-section-head is-regular">
          <div class="board-section-head-text">
            <h4 class="nks-heading-ico">${nksIcoImg("member", "board-sec-ico")}<span>${U.escapeHtml(ui.secRegularTitle)}</span></h4>
            <p>${U.escapeHtml(ui.secRegularSub)}</p>
          </div>
          <span class="board-sec-count is-regular" dir="ltr">${regularList.length}</span>
        </div>
        ${regularList.length
          ? `<div class="board-grid is-regular-grid">${regularList.map((m, i) => buildCard(m, i, false)).join("")}</div>`
          : `<div class="alert-box alert-info">${U.escapeHtml(ui.emptyRegular)}</div>`}
      </section>` : "";

    const divider1Html = (showRegular && showDeputy) ? `<hr class="board-section-divider" />` : "";

    const deputySectionHtml = showDeputy ? `
      <section class="board-section-block is-deputy">
        <div class="board-section-head is-deputy">
          <div class="board-section-head-text">
            <h4 class="nks-heading-ico">${nksIcoImg("dsb-shield", "board-sec-ico")}<span>${U.escapeHtml(ui.secDeputyTitle)}</span></h4>
            <p>${U.escapeHtml(ui.secDeputySub)}</p>
          </div>
          <span class="board-sec-count is-deputy" dir="ltr">${deputyList.length}</span>
        </div>
        ${deputyList.length
          ? `<div class="board-grid is-deputy-grid">${deputyList.map((m, i) => buildCard(m, i, true)).join("")}</div>`
          : `<div class="alert-box alert-info">${U.escapeHtml(ui.emptyDeputy)}</div>`}
      </section>` : "";

    const divider2Html = ((showRegular || showDeputy) && showCommittees) ? `<hr class="board-section-divider" />` : "";

    const committeesSectionHtml = showCommittees ? `
      <section class="board-section-block is-committees">
        <div class="board-section-head is-committees">
          <div class="board-section-head-text">
            <h4 class="nks-heading-ico">${nksIcoImg("bylaws", "board-sec-ico")}<span>${U.escapeHtml(ui.secCommTitle)}</span></h4>
            <p>${U.escapeHtml(ui.secCommSub)}</p>
          </div>
          <span class="board-sec-count is-committees" dir="ltr">${committeesList.length}</span>
        </div>
        <div class="board-committees-grid">
          ${committeesList.map(c => {
            const lead = regularList.find(m => m && m.committeeKey === c.key) || allVisible.find(m => m && m.committeeKey === c.key);
            return `
              <article class="board-comm-card">
                <div class="board-comm-card-head">
                  <span class="board-comm-num" dir="ltr">${c.num}</span>
                  ${nksIcoImg(c.iconKey || "bylaws", "board-comm-ico")}
                  <h5>${U.escapeHtml(U.pickLang(c.name, B.getLang()))}</h5>
                </div>
                <p class="board-comm-tasks">${U.escapeHtml(U.pickLang(c.tasks, B.getLang()))}</p>
                <div class="board-comm-lead">
                  <span class="board-comm-lead-lbl">${U.escapeHtml(ui.commLeadLbl)}</span>
                  ${lead
                    ? `<strong>${U.escapeHtml(U.pickLang(lead.name, B.getLang()))}</strong>${lead.email ? ` • <a href="mailto:${U.escapeHtml(lead.email)}" dir="ltr" class="nks-u-13">${U.escapeHtml(lead.email)}</a>` : ""}`
                    : `<span class="nks-u-12">${U.escapeHtml(ui.commLeadUnassigned)}</span>`}
                </div>
              </article>`;
          }).join("")}
        </div>
      </section>` : "";

    grid.innerHTML = filterBarHtml + regularSectionHtml + divider1Html + deputySectionHtml + divider2Html + committeesSectionHtml;

    grid.querySelectorAll("[data-board-filter]").forEach(btn => btn.addEventListener("click", () => {
      B.setBoardFilter(btn.dataset.boardFilter || "all");
      renderBoardModal();
    }));

    const callout = document.getElementById("board-archive-callout");
    if (callout) {
      if (vis.annualArchive === false) {
        callout.innerHTML = "";
      } else {
        const aui = ANNUAL_ARCHIVE_UI[B.getLang()] || ANNUAL_ARCHIVE_UI.nb;
        callout.innerHTML = `
          <div class="mq-callout-strip nks-p-088">
            <div class="nks-u-38">
              <strong class="nks-heading-ico nks-u-27">${nksIcoImg("bylaws", "board-badge-ico")}<span>${U.escapeHtml(aui.boardCalloutTitle)}</span></strong>
              <span class="nks-u-28">${U.escapeHtml(aui.boardCalloutDesc)}</span>
            </div>
            <button type="button" class="btn btn-gold btn-sm filter-pill-ico" data-open-about-archive="1">${nksIcoImg("bylaws", "btn-ico-inline")}<span>${U.escapeHtml(aui.openArchiveBtn)}</span></button>
          </div>`;
      }
    }
  }

  // Shared About/Archive tab & filter state lives in app.js via B

  const ANNUAL_ARCHIVE_UI = {
    nb: {
      footerLbl: "Årsrapporter & arkiv",
      tabAbout: "🏛️ Om senteret & oppdrag",
      tabArchive: "📂 Åpenhetsarkiv & rapporter",
      bannerTitle: "Årlig arkiv for økonomisk åpenhet & generalforsamling",
      bannerDesc: "Offentlige årsrapporter, godkjente regnskaper og protokoller fra generalforsamlingen ved Nor Kultursenter (Org.nr. 995 361 485) – tilgjengelig for medlemmer, Harstad kommune og tilskuddsordninger.",
      allYears: "Alle år",
      allCats: "Alle dokumenter",
      cats: {
        annual_report: "📊 Årsrapport",
        general_assembly: "🏛️ Generalforsamling",
        financial: "💼 Årsregnskap & revisjon",
        grant_doc: "📄 Tilskudd & styring"
      },
      viewPdf: "👁️ Åpne PDF",
      dlPdf: "⬇️ Last ned PDF",
      pendingPdf: "⏳ Dokument klargjøres for opplasting",
      empty: "Ingen dokumenter funnet for valgt år/kategori.",
      printBtn: "🖨️ Skriv ut arkivoversikt",
      printHead: "Årlig arkiv for åpenhet og generalforsamling",
      colYear: "År",
      colCat: "Kategori",
      colTitle: "Dokument",
      colDate: "Dato",
      colStatus: "Status",
      statusAvail: "Tilgjengelig (PDF)",
      statusSoon: "Under klargjøring",
      boardCalloutTitle: "Økonomisk åpenhet & generalforsamling",
      boardCalloutDesc: "Se årsrapporter, godkjente regnskaper og protokoller fra generalforsamlingen i senterets åpenhetsarkiv.",
      openArchiveBtn: "Åpne årsarkiv"
    },
    en: {
      footerLbl: "Annual Reports & Archive",
      tabAbout: "🏛️ About & Mission",
      tabArchive: "📂 Transparency & Annual Archive",
      bannerTitle: "Annual Financial Transparency & General Assembly Archive",
      bannerDesc: "Official annual reports, audited financial statements, and General Assembly minutes for Nor Kultursenter (Org. no. 995 361 485) — open to members, Harstad municipality, and grant authorities.",
      allYears: "All Years",
      allCats: "All Documents",
      cats: {
        annual_report: "📊 Annual Report",
        general_assembly: "🏛️ General Assembly",
        financial: "💼 Financial Statement",
        grant_doc: "📄 Grants & Governance"
      },
      viewPdf: "👁️ View PDF",
      dlPdf: "⬇️ Download PDF",
      pendingPdf: "⏳ PDF being prepared for upload",
      empty: "No documents match the selected year/category.",
      printBtn: "🖨️ Print Archive Index",
      printHead: "Annual Transparency & General Assembly Archive",
      colYear: "Year",
      colCat: "Category",
      colTitle: "Document",
      colDate: "Date",
      colStatus: "Status",
      statusAvail: "Available (PDF)",
      statusSoon: "In preparation",
      boardCalloutTitle: "Financial Transparency & General Assembly",
      boardCalloutDesc: "Browse annual reports, audited accounts, and signed General Assembly minutes in our public archive.",
      openArchiveBtn: "Open Annual Archive"
    },
    ar: {
      footerLbl: "التقارير السنوية والأرشيف",
      tabAbout: "🏛️ عن المركز ورسالتنا",
      tabArchive: "📂 الأرشيف السنوي والشفافية",
      bannerTitle: "الأرشيف السنوي للشفافية المالية والجمعية العمومية",
      bannerDesc: "يضم هذا الأرشيف التقارير السنوية (Årsrapport)، ومحاضر الجمعية العمومية (Generalforsamling)، والتقارير المالية المدقَّقة لمركز نور الثقافي بهارستاد (Org.nr. \u2066995 361 485\u2069)؛ تعزيزاً للشفافية أمام الأعضاء وبلدية هارستاد وجهات الدعم والمنح.",
      allYears: "جميع السنوات",
      allCats: "جميع المستندات",
      cats: {
        annual_report: "📊 التقرير السنوي (Årsrapport)",
        general_assembly: "🏛️ محضر الجمعية العمومية",
        financial: "💼 التقرير المالي والمراجعة",
        grant_doc: "📄 مستندات المنح والحوكمة"
      },
      viewPdf: "👁️ عرض PDF",
      dlPdf: "⬇️ تنزيل PDF",
      pendingPdf: "⏳ جاري تجهيز ملف PDF للرفع",
      empty: "لا توجد مستندات مطابقة للسنة أو التصنيف المختار حالياً.",
      printBtn: "🖨️ طباعة فهرس الأرشيف",
      printHead: "فهرس الأرشيف السنوي للشفافية المالية والجمعية العمومية",
      colYear: "السنة",
      colCat: "التصنيف",
      colTitle: "عنوان المستند",
      colDate: "التاريخ",
      colStatus: "الحالة",
      statusAvail: "متاح (PDF)",
      statusSoon: "قيد التجهيز",
      boardCalloutTitle: "الشفافية المالية والجمعية العمومية",
      boardCalloutDesc: "اطّلع على التقارير السنوية والحسابات الختامية ومحاضر الجمعية العمومية في أرشيف الشفافية المفتوح.",
      openArchiveBtn: "فتح الأرشيف السنوي"
    },
    ur: {
      footerLbl: "سالانہ رپورٹس اور آرکائیو",
      tabAbout: "🏛️ مرکز کا تعارف",
      tabArchive: "📂 سالانہ شفافیت آرکائیو",
      bannerTitle: "مالی شفافیت اور جنرل اسمبلی کا سالانہ آرکائیو",
      bannerDesc: "نور کلچرل سینٹر (Org.nr. \u2066995 361 485\u2069) کی سرکاری سالانہ رپورٹس، مالیاتی گوشوارے اور جنرل اسمبلی کی کارروائیاں۔",
      allYears: "تمام سال",
      allCats: "تمام دستاویزات",
      cats: {
        annual_report: "📊 سالانہ رپورٹ",
        general_assembly: "🏛️ جنرل اسمبلی",
        financial: "💼 مالیاتی رپورٹ",
        grant_doc: "📄 گرانٹس اور گورننس"
      },
      viewPdf: "👁️ PDF دیکھیں",
      dlPdf: "⬇️ PDF ڈاؤن لوڈ",
      pendingPdf: "⏳ PDF اپ لوڈ کے لیے تیار کی جا رہی ہے",
      empty: "منتخب سال یا زمرے کے لیے کوئی دستاویز موجود نہیں۔",
      printBtn: "🖨️ آرکائیو فہرست پرنٹ کریں",
      printHead: "سالانہ شفافیت اور جنرل اسمبلی آرکائیو",
      colYear: "سال",
      colCat: "زمرہ",
      colTitle: "دستاویز",
      colDate: "تاریخ",
      colStatus: "حیثیت",
      statusAvail: "دستیاب (PDF)",
      statusSoon: "تیاری کے مراحل میں",
      boardCalloutTitle: "مالی شفافیت اور جنرل اسمبلی",
      boardCalloutDesc: "مرکز کے سالانہ آرکائیو میں سالانہ رپورٹس اور جنرل اسمبلی کی کارروائیاں دیکھیں۔",
      openArchiveBtn: "سالانہ آرکائیو کھولیں"
    },
    fa: {
      footerLbl: "گزارش‌های سالانه و آرشیف",
      tabAbout: "🏛️ درباره مرکز و رسالت",
      tabArchive: "📂 آرشیف سالانه و شفافیت",
      bannerTitle: "آرشیف سالانه شفافیت مالی و مجمع عمومی",
      bannerDesc: "گزارش‌های سالانه (Årsrapport)، صورت‌جلسات مجمع عمومی و گزارش‌های مالی مرکز فرهنگی نور (Org.nr. \u2066995 361 485\u2069) برای اعضا، شاروالی هارستاد و نهادهای حمایتی.",
      allYears: "همه سال‌ها",
      allCats: "همه اسناد",
      cats: {
        annual_report: "📊 گزارش سالانه",
        general_assembly: "🏛️ مجمع عمومی",
        financial: "💼 گزارش مالی و تفتیش",
        grant_doc: "📄 کمک‌هزینه و حاکمیت"
      },
      viewPdf: "👁️ مشاهده PDF",
      dlPdf: "⬇️ دانلود PDF",
      pendingPdf: "⏳ فایل PDF در حال آماده‌سازی است",
      empty: "سندی برای سال یا دسته انتخاب‌شده یافت نشد.",
      printBtn: "🖨️ چاپ فهرست آرشیف",
      printHead: "آرشیف سالانه شفافیت مالی و مجمع عمومی",
      colYear: "سال",
      colCat: "دسته",
      colTitle: "سند",
      colDate: "تاریخ",
      colStatus: "وضعیت",
      statusAvail: "موجود (PDF)",
      statusSoon: "در حال آماده‌سازی",
      boardCalloutTitle: "شفافیت مالی و مجمع عمومی",
      boardCalloutDesc: "گزارش‌های سالانه و صورت‌جلسات مجمع عمومی را در آرشیف شفافیت مشاهده کنید.",
      openArchiveBtn: "باز کردن آرشیف سالانه"
    },
    ps: {
      footerLbl: "کلني راپورونه او آرشیف",
      tabAbout: "🏛️ د مرکز په اړه",
      tabArchive: "📂 کلنی آرشیف او روڼتیا",
      bannerTitle: "د مالي روڼتیا او عمومي غونډې کلنی آرشیف",
      bannerDesc: "د هارسټاد نور کلتوري مرکز (Org.nr. \u2066995 361 485\u2069) کلني راپورونه، مالي سندونه او د عمومي غونډو راپورونه.",
      allYears: "ټول کلونه",
      allCats: "ټول اسناد",
      cats: {
        annual_report: "📊 کلنی راپور",
        general_assembly: "🏛️ عمومي غونډه",
        financial: "💼 مالي راپور",
        grant_doc: "📄 مرستې او مدیریت"
      },
      viewPdf: "👁️ PDF کتل",
      dlPdf: "⬇️ PDF ډاونلوډ",
      pendingPdf: "⏳ PDF فایل د پورته کولو لپاره چمتو کېږي",
      empty: "د ټاکل شوي کال یا کټګورۍ لپاره کوم سند ونه موندل شو.",
      printBtn: "🖨️ د آرشیف فهرست چاپ",
      printHead: "د مالي روڼتیا او عمومي غونډې کلنی آرشیف",
      colYear: "کال",
      colCat: "کټګوري",
      colTitle: "سند",
      colDate: "نېټه",
      colStatus: "حالت",
      statusAvail: "شتون لري (PDF)",
      statusSoon: "چمتو کېږي",
      boardCalloutTitle: "مالي روڼتیا او عمومي غونډه",
      boardCalloutDesc: "کلني راپورونه او د عمومي غونډې سندونه په آرشیف کې وګورئ.",
      openArchiveBtn: "کلنی آرشیف پرانیزئ"
    },
    so: {
      footerLbl: "Warbixinnada Sannadlaha",
      tabAbout: "🏛️ Ku saabsan Xarunta",
      tabArchive: "📂 Kaydka Daahfurnaanta",
      bannerTitle: "Kaydka Sannadlaha ee Daahfurnaanta & Golaha Guud",
      bannerDesc: "Warbixinnada sannadlaha ah, xisaab-xirka la hubiyay iyo qoraallada Golaha Guud ee Nor Kultursenter (Org.nr. 995 361 485).",
      allYears: "Dhammaan",
      allCats: "Dhammaan dukumeentiyada",
      cats: {
        annual_report: "📊 Warbixinta Sannadka",
        general_assembly: "🏛️ Golaha Guud",
        financial: "💼 Xisaab-xirka Maaliyadda",
        grant_doc: "📄 Deeqaha & Maamulka"
      },
      viewPdf: "👁️ Fur PDF",
      dlPdf: "⬇️ Soo degso PDF",
      pendingPdf: "⏳ PDF waa la diyaarinayaa",
      empty: "Dukumeenti lagama helin sannadka ama qaybta la doortay.",
      printBtn: "🖨️ Daabac Liiska Kaydka",
      printHead: "Kaydka Sannadlaha ee Daahfurnaanta",
      colYear: "Sannad",
      colCat: "Qayb",
      colTitle: "Dukumeenti",
      colDate: "Taariikh",
      colStatus: "Xaalad",
      statusAvail: "Diyaar (PDF)",
      statusSoon: "La diyaarinayo",
      boardCalloutTitle: "Daahfurnaanta Maaliyadeed & Golaha Guud",
      boardCalloutDesc: "Ka eeg warbixinnada sannadlaha ah iyo qoraallada Golaha Guud kaydka xarunta.",
      openArchiveBtn: "Fur Kaydka Sannadka"
    },
    tr: {
      footerLbl: "Yıllık Raporlar & Arşiv",
      tabAbout: "🏛️ Merkez Hakkında",
      tabArchive: "📂 Yıllık Şeffaflık Arşivi",
      bannerTitle: "Yıllık Mali Şeffaflık ve Genel Kurul Arşivi",
      bannerDesc: "Nor Kultursenter (Org.nr. 995 361 485) resmî yıllık faaliyet raporları, denetlenmiş mali tablolar ve Genel Kurul tutanakları.",
      allYears: "Tüm Yıllar",
      allCats: "Tüm Belgeler",
      cats: {
        annual_report: "📊 Yıllık Faaliyet Raporu",
        general_assembly: "🏛️ Genel Kurul Tutanağı",
        financial: "💼 Mali Tablo & Denetim",
        grant_doc: "📄 Hibe & Yönetim"
      },
      viewPdf: "👁️ PDF Görüntüle",
      dlPdf: "⬇️ PDF İndir",
      pendingPdf: "⏳ PDF yükleme için hazırlanıyor",
      empty: "Seçilen yıl veya kategori için belge bulunamadı.",
      printBtn: "🖨️ Arşiv Listesini Yazdır",
      printHead: "Yıllık Mali Şeffaflık ve Genel Kurul Arşivi",
      colYear: "Yıl",
      colCat: "Kategori",
      colTitle: "Belge",
      colDate: "Tarih",
      colStatus: "Durum",
      statusAvail: "Mevcut (PDF)",
      statusSoon: "Hazırlanıyor",
      boardCalloutTitle: "Mali Şeffaflık ve Genel Kurul",
      boardCalloutDesc: "Yıllık raporları, mali tabloları ve Genel Kurul tutanaklarını şeffaflık arşivinde inceleyin.",
      openArchiveBtn: "Yıllık Arşivi Aç"
    },
    ku: {
      footerLbl: "Raporên Salane & Arşîv",
      tabAbout: "🏛️ Derbarê Navendê",
      tabArchive: "📂 Arşîva Salane û Zelalî",
      bannerTitle: "Arşîva Salane ya Zelaliya Darayî û Civata Giştî",
      bannerDesc: "Raporên salane, hesabên darayî û protokolên Civata Giştî yên Nor Kultursenter (Org.nr. 995 361 485).",
      allYears: "Hemû Sal",
      allCats: "Hemû Belge",
      cats: {
        annual_report: "📊 Rapora Salane",
        general_assembly: "🏛️ Civata Giştî",
        financial: "💼 Rapora Darayî",
        grant_doc: "📄 Piştgirî & Rêveberî"
      },
      viewPdf: "👁️ PDF Veke",
      dlPdf: "⬇️ PDF Daxe",
      pendingPdf: "⏳ PDF tê amadekirin",
      empty: "Ji bo sala an beşa hilbijartî tu belge nehat dîtin.",
      printBtn: "🖨️ Lîsteya Arşîvê Çap bike",
      printHead: "Arşîva Salane ya Zelaliya Darayî",
      colYear: "Sal",
      colCat: "Beş",
      colTitle: "Belge",
      colDate: "Dîrok",
      colStatus: "Rewş",
      statusAvail: "Berdest (PDF)",
      statusSoon: "Tê amadekirin",
      boardCalloutTitle: "Zelaliya Darayî û Civata Giştî",
      boardCalloutDesc: "Raporên salane û protokolên Civata Giştî di arşîva zelaliyê de bibîne.",
      openArchiveBtn: "Arşîva Salane Veke"
    }
  };

  const _aboutRuntimeTransCache = {};

  function resolveAboutPageHtml() {
    const sp = (S.get().staticPages && S.get().staticPages.about) || {};
    const raw = (typeof sp === "object" && sp[B.getLang()]) ? String(sp[B.getLang()]).trim() : "";
    const nbVal = (typeof sp === "object" && sp.nb) ? String(sp.nb).trim() : "";
    const isRtlLang = isRtlLangCode(B.getLang());
    const looksNb = U.looksLikeNorwegianAbout && U.looksLikeNorwegianAbout(raw || nbVal);
    const badLang = (B.getLang() !== "nb") && (
      !raw ||
      raw === nbVal ||
      (U.looksLikeNorwegianAbout && U.looksLikeNorwegianAbout(raw)) ||
      (isRtlLang && !/[\u0600-\u06FF]/.test(raw))
    );

    if (raw && !badLang) return raw;

    // 1. Built-in verified 7-language translation for the Center mission text
    if (looksNb && U.ABOUT_CENTER_I18N && U.ABOUT_CENTER_I18N[B.getLang()]) {
      if (typeof sp === "object") sp[B.getLang()] = U.ABOUT_CENTER_I18N[B.getLang()];
      return U.ABOUT_CENTER_I18N[B.getLang()];
    }

    // 2. For any custom admin-edited About text missing a translation, translate live once
    const sourceHtml = nbVal || raw || U.pickLang(sp, "nb");
    if (sourceHtml && B.getLang() !== "nb") {
      const cacheKey = `${B.getLang()}::${sourceHtml.slice(0, 120)}`;
      if (_aboutRuntimeTransCache[cacheKey] && _aboutRuntimeTransCache[cacheKey] !== "pending") {
        return _aboutRuntimeTransCache[cacheKey];
      }
      if (!_aboutRuntimeTransCache[cacheKey] && U.autoTranslateToAllLangs) {
        _aboutRuntimeTransCache[cacheKey] = "pending";
        const plain = sourceHtml
          .replace(/<\/p>\s*<p>/gi, "\n")
          .replace(/<br\s*\/?>/gi, "\n")
          .replace(/<\/li>/gi, "\n")
          .replace(/<[^>]+>/g, "")
          .trim();
        U.autoTranslateToAllLangs(plain, "nb").then(trMap => {
          const translated = trMap && trMap[B.getLang()];
          if (translated && translated.trim() && translated.trim() !== plain) {
            const htmlOut = translated.split(/\n+/).map(s => s.trim()).filter(Boolean)
              .map(line => `<p>${U.escapeHtml(line)}</p>`).join("");
            _aboutRuntimeTransCache[cacheKey] = htmlOut;
            if (typeof sp === "object") {
              sp[B.getLang()] = htmlOut;
              try { S.save(true); } catch {}
            }
            const m = document.getElementById("modal-about");
            if (m && m.classList.contains("open")) renderAboutModal();
          }
        }).catch(() => {});
      }
    }

    return (U.ABOUT_CENTER_I18N && U.ABOUT_CENTER_I18N[B.getLang()]) || U.pickLang(sp, B.getLang());
  }

  function getVisibleAnnualArchiveDocs() {
    const raw = (S.get().settings && Array.isArray(S.get().settings.annualArchive)) ? S.get().settings.annualArchive : [];
    return raw
      .filter(d => d && d.visible !== false)
      .slice()
      .sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0) || String(b.date || "").localeCompare(String(a.date || "")));
  }

  function printAnnualArchiveSummary(forcePdf) {
    const pr = document.getElementById("print-root");
    if (!pr) return;
    const ui = ANNUAL_ARCHIVE_UI[B.getLang()] || ANNUAL_ARCHIVE_UI.nb;
    const docs = getVisibleAnnualArchiveDocs();
    const isRtl = isRtlLangCode(B.getLang());
    const rows = docs.map(d => {
      const catLbl = (ui.cats && ui.cats[d.category]) || d.category || "";
      const hasPdf = Boolean(d.pdfUrl && String(d.pdfUrl).trim());
      return `
        <tr>
          <td class="nks-p-089">${U.escapeHtml(d.year || "")}</td>
          <td>${U.escapeHtml(catLbl)}</td>
          <td><strong>${U.escapeHtml(U.pickLang(d.title, B.getLang()))}</strong><div class="nks-p-090">${U.escapeHtml(U.pickLang(d.summary, B.getLang()))}</div></td>
          <td class="nks-p-091" dir="ltr">${U.escapeHtml(d.date || "")}</td>
          <td class="nks-u-14">${U.escapeHtml(hasPdf ? ui.statusAvail : ui.statusSoon)}</td>
        </tr>`;
    }).join("");
    const aaDirect = `${getSiteOriginUrl()}?open=about`;
    const aaPrintHtml = buildPrintLayoutHtml({
      title: ui.printHead,
      bodyHtml: `
        <table class="aa-print-table">
          <thead>
            <tr>
              <th>${U.escapeHtml(ui.colYear)}</th>
              <th>${U.escapeHtml(ui.colCat)}</th>
              <th>${U.escapeHtml(ui.colTitle)}</th>
              <th>${U.escapeHtml(ui.colDate)}</th>
              <th>${U.escapeHtml(ui.colStatus)}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>`,
      directUrl: aaDirect,
      isRtl
    });
    printOrMobilePdf(aaPrintHtml, "NKS-Harstad-Annual-Archive.pdf", ui.printHead, { directUrl: aaDirect, forcePdf: !!forcePdf });
  }

  function renderAboutModal() {
    const body = document.getElementById("about-modal-body");
    if (!body) return;
    const isRtlLang = isRtlLangCode(B.getLang());
    const vis = (S.get().visibility) || {};
    const showArchive = vis.annualArchive !== false;
    if (!showArchive) B.setAboutTab("about");

    const ui = ANNUAL_ARCHIVE_UI[B.getLang()] || ANNUAL_ARCHIVE_UI.nb;
    const allDocs = getVisibleAnnualArchiveDocs();

    const tabsHtml = showArchive ? `
      <div class="mq-tabs-bar" role="tablist">
        <button type="button" class="mq-tab-btn ${B.getAboutTab() === "about" ? "active" : ""}" data-about-tab="about" role="tab">${U.escapeHtml(ui.tabAbout)}</button>
        <button type="button" class="mq-tab-btn ${B.getAboutTab() === "archive" ? "active" : ""}" data-about-tab="archive" role="tab">${U.escapeHtml(ui.tabArchive)} (${allDocs.length})</button>
      </div>` : "";

    let panelHtml = "";
    if (B.getAboutTab() === "archive" && showArchive) {
      const years = [...new Set(allDocs.map(d => String(d.year || "")).filter(Boolean))].sort((a, b) => Number(b) - Number(a));
      if (B.getArchiveYear() !== "all" && !years.includes(B.getArchiveYear())) B.setArchiveYear("all");

      const filtered = allDocs.filter(d => {
        if (B.getArchiveYear() !== "all" && String(d.year || "") !== B.getArchiveYear()) return false;
        if (B.getArchiveCat() !== "all" && d.category !== B.getArchiveCat()) return false;
        return true;
      });

      const origin = getSiteOriginUrl();
      const catKeys = ["annual_report", "general_assembly", "financial", "grant_doc"];
      const cardsHtml = filtered.length ? filtered.map(d => {
        const titleTxt = U.pickLang(d.title, B.getLang());
        const sumTxt = U.pickLang(d.summary, B.getLang());
        const catLbl = (ui.cats && ui.cats[d.category]) || d.category || "";
        const rawUrl = String(d.pdfUrl || "").trim();
        const isDataPdf = /^data:application\/pdf;base64,/i.test(rawUrl);
        const cleanHref = rawUrl ? safeHref(rawUrl, true) : "";
        const dlFile = d.pdfName || `NKS-${d.year || "doc"}-${d.category || "archive"}.pdf`;
        const waShareUrl = (!isDataPdf && rawUrl)
          ? (/^https?:\/\//i.test(rawUrl) ? rawUrl : `${origin}${rawUrl.replace(/^\/+/, "")}`)
          : `${origin}?open=archive`;
        const waMsg = [
          `📂 *${titleTxt}* (${d.year || ""})`,
          catLbl,
          sumTxt,
          `🔗 ${waShareUrl}`,
          `🏛️ ${U.tMain("brandName")} – Harstad`
        ].filter(Boolean).join("\n");

        return `
          <article class="aa-card">
            <div class="aa-card-top">
              <span class="aa-year-pill">${U.escapeHtml(d.year || "—")}</span>
              <span class="aa-cat-badge cat-${U.escapeHtml(d.category || "annual_report")}">${U.escapeHtml(catLbl)}</span>
              ${d.date ? `<span class="aa-date date-with-ico"><img src="images/icon-calendar.png?v=12.39" class="date-ico-inline" width="15" height="15" alt="" /><span>${U.escapeHtml(d.date)}</span></span>` : ""}
            </div>
            <h4 class="aa-title">${U.escapeHtml(titleTxt)}</h4>
            ${sumTxt ? `<p class="aa-summary">${(isRtlLang && U.isolateLtrHtml) ? U.isolateLtrHtml(U.escapeHtml(sumTxt)) : U.escapeHtml(sumTxt)}</p>` : ""}
            <div class="aa-actions">
              ${cleanHref && cleanHref !== "#" ? `
                <a href="${cleanHref}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.viewPdf)}</a>
                <a href="${cleanHref}" download="${U.escapeHtml(dlFile)}" class="btn btn-primary btn-sm">${U.escapeHtml(ui.dlPdf)}</a>
                ${vis.whatsappShare !== false ? `<button type="button" class="btn-wa-share" data-wa-text="${U.escapeHtml(waMsg)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>` : ""}
              ` : `<span class="aa-pending-badge">${U.escapeHtml(ui.pendingPdf)}</span>`}
            </div>
          </article>`;
      }).join("") : `<div class="alert-box alert-warn">${U.escapeHtml(ui.empty)}</div>`;

      panelHtml = `
        <div class="aa-banner">
          <div class="nks-p-092">
            <h4>📂 ${U.escapeHtml(ui.bannerTitle)}</h4>
            <p>${(isRtlLang && U.isolateLtrHtml) ? U.isolateLtrHtml(U.escapeHtml(ui.bannerDesc)) : U.escapeHtml(ui.bannerDesc)}</p>
          </div>
          <div class="nks-p-093"><button type="button" class="btn btn-sm btn-pdf-save" id="btn-pdf-annual-archive" title="${U.escapeHtml((DOC_PDF_BTN_9[B.getLang()] || DOC_PDF_BTN_9.nb).title)}">⬇️ PDF</button><button type="button" class="btn btn-gold btn-sm" id="btn-print-annual-archive">${U.escapeHtml(ui.printBtn)}</button></div>
        </div>

        <div class="aa-filters-wrap">
          <div class="filter-pills nks-u-03">
            <button type="button" class="filter-pill ${B.getArchiveYear() === "all" ? "active" : ""}" data-aa-year="all">${U.escapeHtml(ui.allYears)} (${allDocs.length})</button>
            ${years.map(y => `<button type="button" class="filter-pill ${B.getArchiveYear() === y ? "active" : ""}" data-aa-year="${U.escapeHtml(y)}">${U.escapeHtml(y)}</button>`).join("")}
          </div>
          <div class="filter-pills nks-u-03">
            <button type="button" class="filter-pill ${B.getArchiveCat() === "all" ? "active" : ""}" data-aa-cat="all">${U.escapeHtml(ui.allCats)}</button>
            ${catKeys.map(ck => `<button type="button" class="filter-pill ${B.getArchiveCat() === ck ? "active" : ""}" data-aa-cat="${ck}">${U.escapeHtml((ui.cats && ui.cats[ck]) || ck)}</button>`).join("")}
          </div>
        </div>

        <div class="aa-grid">${cardsHtml}</div>
      `;
    } else {
      const contentHtml = resolveAboutPageHtml();
      panelHtml = `
        <div class="nks-u-39">
          <img class="nks-p-094" src="${U.escapeHtml(getBrandLogoUrl())}" data-nks-brand-logo="1" alt="Logo" width="88" height="88" loading="lazy" decoding="async" />
        </div>
        <div dir="${isRtlLang ? "rtl" : "ltr"}" class="nks-prose-block">${(isRtlLang && U.isolateLtrHtml) ? U.isolateLtrHtml(safeHtml(contentHtml)) : safeHtml(contentHtml)}</div>
        ${showArchive ? `
          <div class="mq-callout-strip nks-p-095">
            <div class="nks-u-38">
              <strong class="nks-heading-ico nks-u-27">${nksIcoImg("bylaws", "board-badge-ico")}<span>${U.escapeHtml(ui.boardCalloutTitle)}</span></strong>
              <span class="nks-u-28">${U.escapeHtml(ui.boardCalloutDesc)}</span>
            </div>
            <button type="button" class="btn btn-gold btn-sm" data-about-tab="archive">📂 ${U.escapeHtml(ui.openArchiveBtn)} (${allDocs.length})</button>
          </div>` : ""}
      `;
    }

    body.innerHTML = `${tabsHtml}${panelHtml}`;
  }


  const BYLAWS_PDF_LABELS = {
    nb: "📄 Last ned PDF",
    en: "📄 Download PDF",
    ar: "📄 تنزيل النظام الأساسي (PDF)",
    ur: "📄 PDF ڈاؤن لوڈ کریں",
    fa: "📄 دانلود اساسنامه (PDF)",
    ps: "📄 اساسنامه ډاونلوډ کړئ (PDF)",
    so: "📄 Soo degso PDF",
    tr: "📄 PDF İndir",
    ku: "📄 PDF Daxe"
  };

  const BYLAWS_ADOPTION_DATE = "06.12.2026";

  const BYLAWS_ADOPTION_NOTICE = {
    nb: "Vedtatt av generalforsamlingen den 06.12.2026",
    en: "Adopted by the General Assembly on 06.12.2026",
    ar: "تم اعتماد النظام الأساسي في الجمعية العمومية بتاريخ 06.12.2026",
    ur: "جنرل اسمبلی کی جانب سے 06.12.2026 کو منظور شدہ",
    fa: "مصوب مجمع عمومی به تاریخ 06.12.2026",
    ps: "د عمومي غونډې لخوا په 06.12.2026 نېټه تصویب شوې",
    so: "Waxaa ansixiyay Golaha Guud taariikhdu markay ahayd 06.12.2026",
    tr: "06.12.2026 tarihinde Genel Kurul tarafından kabul edilmiştir",
    ku: "Di 06.12.2026 de ji aliyê Civata Giştî ve hatiye pejirandin"
  };

  const BYLAWS_ADOPTION_FOOTER = {
    nb: "Nor Kultursenter — Vedtatt av generalforsamlingen den 06.12.2026",
    en: "Nor Kultursenter — Officially adopted by the General Assembly on 06.12.2026",
    ar: "مركز نور الثقافي — تم اعتماد هذا النظام الأساسي في اجتماع الجمعية العمومية بتاريخ 06.12.2026",
    ur: "نور کلچرل سینٹر — جنرل اسمبلی کے اجلاس میں مورخہ 06.12.2026 کو باضابطہ منظور شدہ",
    fa: "مرکز فرهنگی نور — مصوب رسمی مجمع عمومی به تاریخ 06.12.2026",
    ps: "د هارسټاد نور کلتوري مرکز — د 06.12.2026 عمومي غونډې لخوا په رسمي توګه تصویب شوې",
    so: "Nor Kultursenter — Waxaa si rasmi ah u ansixiyay Golaha Guud 06.12.2026",
    tr: "Nor Kultursenter — 06.12.2026 tarihli Genel Kurul toplantısında resmen kabul edilmiştir",
    ku: "Nor Kultursenter — Di civîna Civata Giştî ya 06.12.2026 de bi fermî hatiye pejirandin"
  };

  const BYLAWS_ADOPTION_KEYWORDS_RE = /(vedtatt|generalforsamling|ikraft|oppdatert|revidert|gjeldende|adopted|general assembly|effective|approved|الجمعية\s*العمومية|اعتماد|المعتمد|صودق|أُقر|أقر|منظور|ansixiyay|golaha\s*guud|genel\s*kurul|kabul|civata\s*giştî|pejirandin)/i;

  function replaceBylawsOldDates(str, lang, forceAny202xDate) {
    if (typeof str !== "string" || !str) return str;
    let out = str
      // Replace placeholder adoption dates (XX.XX.2026, XX.XX.XXXX, DD.MM.2026, __.__.2026, xxxxx, etc.)
      .replace(/\b(?:XX|DD|__)[.\/-](?:XX|MM|__)[.\/-](?:20\d\d|XXXX|YYYY|____|\d\d)\b/gi, BYLAWS_ADOPTION_DATE)
      .replace(/\b0?6[.\/-]12[.\/-]2026\b/g, BYLAWS_ADOPTION_DATE)
      .replace(/(?:x{2,}[.\/-]x{2,}(?:[.\/-](?:x{2,4}|20\d\d))?|x{3,})/gi, BYLAWS_ADOPTION_DATE)
      .replace(/(\b(?:den|dato|date|on|بتاريخ|تاریخ|نېټه)\s+)x{2,}\b/gi, "$1" + BYLAWS_ADOPTION_DATE)
      .replace(/(?:\b|\s)X{3,}(?:[.\/-]X+)*(?:[.\/-](?:20\d\d|\d\d))?\b/gi, (m) => (m.startsWith(" ") ? " " : "") + BYLAWS_ADOPTION_DATE)
      .replace(/_{2,}[.\/-]_{2,}[.\/-](?:20\d\d|_{2,4})/g, BYLAWS_ADOPTION_DATE)
      // Replace explicit previous bylaws draft/revision dates (16.11.2026 / 16.11.26 / 16.11.2025 / Arabic-Indic)
      .replace(/\b16[.\/-]11[.\/-](?:20)?2[56]\b/g, BYLAWS_ADOPTION_DATE)
      .replace(/\b202[56]-11-16\b/g, BYLAWS_ADOPTION_DATE)
      .replace(/[١1][٦6][.\/-][١1][١1][.\/-](?:[٢2][٠0])?[٢2][٥5٦6]/g, BYLAWS_ADOPTION_DATE)
      .replace(/\b16\.?\s*november\s*202[56]\b/gi, lang === "nb" ? "06. desember 2026" : "06 December 2026")
      .replace(/\bnovember\s*16,?\s*202[56]\b/gi, "December 6, 2026")
      .replace(/(?:16|١٦)\s*(?:نوفمبر|تشرين\s*الثاني)\s*(?:202[56]|٢٠٢[٥٦])/g, BYLAWS_ADOPTION_DATE)
      .replace(/\b16\.?\s*kas[ıi]m\s*202[56]\b/gi, "06 Aralık 2026")
      .replace(/\b16\.?\s*nofeembar\s*202[56]\b/gi, "06 Diseembar 2026")
      .replace(/\b16\.?\s*mijdar\s*202[56]\b/gi, "06 Kanûna Pêşîn 2026")
      .replace(/(?:16|١٦)\s*نومبر\s*(?:202[56]|٢٠٢[٥٦])/g, BYLAWS_ADOPTION_DATE)
      .replace(/NKS_vedtekter_16\.11\.26\.pdf/gi, "NKS_vedtekter_06.12.2026.pdf");

    // In bylaws metadata or adoption/General Assembly clauses, normalize any 202x date or placeholder to 06.12.2026
    if (forceAny202xDate || BYLAWS_ADOPTION_KEYWORDS_RE.test(out)) {
      out = out
        .replace(/\b\d{1,2}[.\/-]\d{1,2}[.\/-](?:20)?2\d\b/g, BYLAWS_ADOPTION_DATE)
        .replace(/\b202\d-\d{2}-\d{2}\b/g, BYLAWS_ADOPTION_DATE)
        .replace(/[٠-٩]{1,2}[.\/-][٠-٩]{1,2}[.\/-](?:٢٠)?٢[٠-٩]/g, BYLAWS_ADOPTION_DATE)
        .replace(/\b\d{1,2}\.?\s*(?:januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember)\s*202\d\b/gi, "06. desember 2026")
        .replace(/\b\d{1,2}\s*(?:January|February|March|April|May|June|July|August|September|October|November|December)\s*202\d\b/gi, "06 December 2026")
        .replace(/(?:\d{1,2}|[٠-٩]{1,2})\s*(?:يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر|كانون\s*الثاني|شباط|آذار|نيسان|أيار|حزيران|تموز|آب|أيلول|تشرين\s*الأول|تشرين\s*الثاني|كانون\s*الأول)\s*(?:202\d|٢٠٢[٠-٩])/g, BYLAWS_ADOPTION_DATE);
    }
    return out;
  }

  let _bylawsDatePatched = false;
  let _bylawsObjDatePatched = false;
  function patchBylawsAdoptionDateEverywhere() {
    const needBylawsObj = Boolean(window.NKS_BYLAWS && !_bylawsObjDatePatched);
    if (_bylawsDatePatched && !needBylawsObj) return;
    _bylawsDatePatched = true;
    if (window.NKS_BYLAWS) _bylawsObjDatePatched = true;

    // 1. Patch window.NKS_BYLAWS (meta + all chapters/clauses across all languages)
    if (window.NKS_BYLAWS) {
      const meta = window.NKS_BYLAWS.meta;
      if (meta && typeof meta === "object") {
        Object.keys(meta).forEach(k => {
          if (k === "showOriginalBtn" || k === "bismillah") return;
          const v = meta[k];
          if (typeof v === "string") {
            meta[k] = replaceBylawsOldDates(v, "nb", true);
          } else if (v && typeof v === "object") {
            Object.keys(v).forEach(l => {
              if (typeof v[l] === "string") v[l] = replaceBylawsOldDates(v[l], l, true);
            });
          }
        });
      }
      const langsObj = window.NKS_BYLAWS.languages;
      if (langsObj && typeof langsObj === "object") {
        Object.keys(langsObj).forEach(l => {
          const chList = langsObj[l];
          if (!Array.isArray(chList)) return;
          chList.forEach(ch => {
            if (!ch) return;
            const isAdoptCh = typeof ch.title === "string" && (BYLAWS_ADOPTION_KEYWORDS_RE.test(ch.title) || /^IX\b/i.test(ch.title.trim()));
            if (typeof ch.title === "string") ch.title = replaceBylawsOldDates(ch.title, l, isAdoptCh);
            if (Array.isArray(ch.intro)) {
              ch.intro = ch.intro.map(p => replaceBylawsOldDates(p, l, isAdoptCh));
            }
            if (Array.isArray(ch.clauses)) {
              ch.clauses.forEach(cl => {
                if (!cl) return;
                if (typeof cl.text === "string") cl.text = replaceBylawsOldDates(cl.text, l, isAdoptCh);
                if (Array.isArray(cl.notes)) cl.notes = cl.notes.map(nt => replaceBylawsOldDates(nt, l, isAdoptCh));
                if (Array.isArray(cl.sub)) cl.sub = cl.sub.map(si => replaceBylawsOldDates(si, l, isAdoptCh));
              });
            }
          });
        });
      }
    }


    // Inject Dari (fa) & Pashto (ps) bylaws metadata + restore any cached translations
    if (window.NKS_BYLAWS && window.NKS_BYLAWS.meta) {
      if (window.NKS_BYLAWS.meta.legalNote && typeof window.NKS_BYLAWS.meta.legalNote === "object") {
        window.NKS_BYLAWS.meta.legalNote.fa = window.NKS_BYLAWS.meta.legalNote.fa || "اساسنامه رسمی ثبت‌شده مرکز فرهنگی نور (مصوب 06.12.2026).";
        window.NKS_BYLAWS.meta.legalNote.ps = window.NKS_BYLAWS.meta.legalNote.ps || "د هارسټاد د نور کلتوري مرکز رسمي اساسنامه (د 06.12.2026 تصویب شوې).";
      }
      if (window.NKS_BYLAWS.meta.showOriginalBtn && typeof window.NKS_BYLAWS.meta.showOriginalBtn === "object") {
        window.NKS_BYLAWS.meta.showOriginalBtn.fa = window.NKS_BYLAWS.meta.showOriginalBtn.fa || "نمایش متن اصلی نارویژی";
        window.NKS_BYLAWS.meta.showOriginalBtn.ps = window.NKS_BYLAWS.meta.showOriginalBtn.ps || "اصلي نارویژي متن وښایاست";
      }
      ["fa", "ps"].forEach(lCode => {
        if (!window.NKS_BYLAWS.languages[lCode]) {
          try {
            const cached = localStorage.getItem("nks_bylaws_tr_v1_" + lCode);
            if (cached) {
              const parsed = JSON.parse(cached);
              if (Array.isArray(parsed) && parsed.length) window.NKS_BYLAWS.languages[lCode] = parsed;
            }
          } catch {}
        }
      });
    }

    // 2. Patch window.NKS_I18N (bylawsModalTitle and any other string referencing the old 16.11.2026 / 16.11.26 date)
    if (window.NKS_I18N && typeof window.NKS_I18N === "object") {
      Object.keys(window.NKS_I18N).forEach(l => {
        const dict = window.NKS_I18N[l];
        if (!dict || typeof dict !== "object") return;
        Object.keys(dict).forEach(k => {
          if (typeof dict[k] === "string") {
            const force = k === "bylawsModalTitle";
            dict[k] = replaceBylawsOldDates(dict[k], l, force);
          }
        });
      });
    }

    // 3. Patch any staticPages / communitySection strings referencing 16.11.2026 / 16.11.26
    try {
      const st = S && S.get();
      if (st && st.staticPages) {
        Object.keys(st.staticPages).forEach(pgKey => {
          const pg = st.staticPages[pgKey];
          if (pg && typeof pg === "object") {
            Object.keys(pg).forEach(l => {
              if (typeof pg[l] === "string") pg[l] = replaceBylawsOldDates(pg[l], l, false);
            });
          }
        });
      }
    } catch {}
  }

  function getBylawsAdoptionText(lang) {
    return BYLAWS_ADOPTION_NOTICE[lang] || BYLAWS_ADOPTION_NOTICE.nb;
  }

  function getBylawsAdoptionFooterText(lang) {
    return BYLAWS_ADOPTION_FOOTER[lang] || BYLAWS_ADOPTION_FOOTER.nb;
  }

  const BYLAWS_EDITION_BTNS_9 = {
    nb: { disp: "Utskrift / PDF (visning)", nbReady: "Norsk utgave (06.12.2026)" },
    en: { disp: "Print / PDF (Current Lang)", nbReady: "Norwegian Edition (06.12.2026)" },
    ar: { disp: "نسخة بلغة العرض (PDF/طباعة)", nbReady: "النسخة النرويجية الرسمية (06.12.2026)" },
    so: { disp: "Daabac / PDF (Luqadda hadda)", nbReady: "Nuqulka Noorwiijiga (06.12.2026)" },
    tr: { disp: "Yazdır / PDF (Mevcut Dil)", nbReady: "Norveççe Resmi Sürüm (06.12.2026)" },
    ku: { disp: "Çapkirin / PDF (Zimanê niha)", nbReady: "Çapa Norwêcî ya Fermî (06.12.2026)" },
    ur: { disp: "موجودہ زبان میں نسخہ (PDF/پرنٹ)", nbReady: "نارویجن سرکاری نسخہ (06.12.2026)" },
    fa: { disp: "نسخه به زبان نمایش (PDF/چاپ)", nbReady: "نسخه رسمی نروژی (06.12.2026)" },
    ps: { disp: "د اوسنۍ ژبې نسخه (PDF/چاپ)", nbReady: "رسمي ناروېژي نسخه (06.12.2026)" }
  };
  function updateBylawsPdfButtonLabel() {
    const lg = B.getLang() || "nb";
    const ed = BYLAWS_EDITION_BTNS_9[lg] || BYLAWS_EDITION_BTNS_9.nb;
    const btn = document.getElementById("btn-download-bylaws-pdf");
    if (btn) btn.innerHTML = `${nksIcoImg("bylaws", "btn-ico-inline")} <span>${U.escapeHtml(stripLeadingEmoji(BYLAWS_PDF_LABELS[lg] || BYLAWS_PDF_LABELS.nb))}</span>`;
    const bDisp = document.getElementById("btn-bylaws-print-display");
    if (bDisp) {
      bDisp.innerHTML = `${nksIcoImg("print", "btn-ico-inline")} <span>${U.escapeHtml(ed.disp)}</span>`;
      bDisp.classList.toggle("nks-init-hidden", lg === "nb");
    }
    const bNb = document.getElementById("btn-bylaws-print-nb");
    if (bNb) bNb.innerHTML = `${nksIcoImg("bylaws", "btn-ico-inline")} <span>${U.escapeHtml(ed.nbReady)}</span>`;
  }

  function formatBylawsHeadingHtml(titleStr, isRtl) {
    const raw = String(titleStr || "").trim();
    const m = raw.match(/^([IVX]+)\.\s*(.+)$/);
    const iso = (s) => (isRtl && U && typeof U.isolateLtrHtml === "function") ? U.isolateLtrHtml(s) : s;
    if (m) {
      return `<bdi dir="ltr" class="bylaw-roman-badge">${U.escapeHtml(m[1])}</bdi> <span>${iso(U.escapeHtml(m[2]))}</span>`;
    }
    return iso(U.escapeHtml(raw));
  }

  function generateBylawsEdition(mode, forcePdf) {
    if (!window.NKS_BYLAWS) {
      ensureBylawsLoaded().then((ok) => { if (ok) generateBylawsEdition(mode, forcePdf); });
      return;
    }
    patchBylawsAdoptionDateEverywhere();
    const pr = document.getElementById("print-root");
    if (!pr || !window.NKS_BYLAWS) return;
    const dispLang = B.getLang() || "nb";
    if (mode !== "nb" && dispLang !== "nb") restoreCachedBylawsLang(dispLang);
    const hasDispReady = hasValidBylawsForLang(dispLang);
    if (mode !== "nb" && dispLang !== "nb" && !hasDispReady) {
      ensureBylawsLangTranslated(dispLang, false);
      const trUiWait = BYLAWS_TR_UI[dispLang] || BYLAWS_TR_UI.nb;
      const progW = _bylawsProgress[dispLang] || { done: 0, total: 9 };
      if (typeof window.NKS_TOAST === "function") {
        window.NKS_TOAST(`⏳ ${trUiWait.busy(progW.done, progW.total)}`, "info", 3800);
      }
      return;
    }
    const activeLang = (mode === "nb" || !hasDispReady) ? "nb" : dispLang;
    const bylOvP = (getSiteCms().bylawsOverrides) || {};
    const chapters = (window.NKS_BYLAWS.languages[activeLang] || []).map(ch => {
      const chOv = bylOvP[String(ch.roman || ch.num)];
      if (!chOv || typeof chOv !== "object") return ch;
      const ovTitle = chOv.title ? U.pickLang(chOv.title, activeLang) : "";
      const clOvMap = chOv.clauses || {};
      return {
        ...ch,
        title: ovTitle || ch.title,
        clauses: (ch.clauses || []).map(cl => {
          const cOv = clOvMap[String(cl.num)];
          const ovTxt = cOv ? U.pickLang(cOv, activeLang) : "";
          return ovTxt ? { ...cl, text: ovTxt } : cl;
        })
      };
    });
    const meta = window.NKS_BYLAWS.meta || {};
    const isRtl = isRtlLangCode(activeLang);
    const bylDirect = `${getSiteOriginUrl()}?open=bylaws`;
    const cleanTxt = (s, isLastCh) => replaceBylawsOldDates(String(s || ""), activeLang, Boolean(isLastCh));
    const docHeading = activeLang === "nb"
      ? "NOR KULTURSENTER — Vedtekter"
      : `${replaceBylawsOldDates(meta.orgTitle || "NOR KULTURSENTER", activeLang, true)} — ${U.tMain("bylawsModalTitle") || "Vedtekter"}`;
    const bylPrintHtml = buildPrintLayoutHtml({
      title: docHeading,
      subtitle: `${U.tMain("footerAddress")} • ${U.tMain("footerOrgNr")} • ${getBylawsAdoptionText(activeLang)}`,
      metaRightHtml: `<div><strong>${activeLang.toUpperCase()}</strong></div><div dir="ltr">${BYLAWS_ADOPTION_DATE}</div>`,
      bodyHtml: `
        <p class="nks-p-096">${U.escapeHtml(BYLAWS_BISMILLAH_I18N[activeLang] || meta.bismillah || "")}</p>
        ${chapters.map((ch, chIdx) => {
          const isAdoptOrLast = (chIdx === chapters.length - 1) || (typeof ch.title === "string" && (BYLAWS_ADOPTION_KEYWORDS_RE.test(ch.title) || /^IX\b/i.test(ch.title.trim())));
          return `
          <div class="doc-a4-item nks-u-07">
            <h3 class="nks-p-097" dir="${isRtl ? "rtl" : "ltr"}">${formatBylawsHeadingHtml(cleanTxt(ch.title, isAdoptOrLast), isRtl)}</h3>
            ${(ch.intro || []).map(p => `<p class="nks-p-098"><em>${U.escapeHtml(cleanTxt(p, isAdoptOrLast))}</em></p>`).join("")}
            ${(ch.clauses || []).map(cl => `
              <div class="nks-p-099">
                <strong>${U.escapeHtml(String(cl.num || ""))}.</strong> ${U.escapeHtml(cleanTxt(cl.text, isAdoptOrLast))}
                ${(cl.notes || []).map(nt => `<div class="nks-p-100">${U.escapeHtml(cleanTxt(nt, isAdoptOrLast))}</div>`).join("")}
                ${(cl.sub && cl.sub.length) ? `<ul class="nks-p-101">${cl.sub.map(si => `<li>${U.escapeHtml(cleanTxt(si, isAdoptOrLast))}</li>`).join("")}</ul>` : ""}
              </div>
            `).join("")}
          </div>`;
        }).join("")}
        <div class="nks-p-102">
          ${U.escapeHtml(getBylawsAdoptionFooterText(activeLang))}
        </div>`,
      directUrl: bylDirect,
      isRtl
    });
    const outFile = `NKS-Harstad-Vedtekter-${activeLang.toUpperCase()}-06-12-2026.pdf`;
    printOrMobilePdf(bylPrintHtml, outFile, docHeading, { directUrl: bylDirect, forcePdf: Boolean(forcePdf) });
  }

  function printBylawsFallbackPdf() {
    generateBylawsEdition(B.getBylawsShowOrig() ? "nb" : "display", false);
  }


  const BYLAWS_BISMILLAH_I18N = {
    nb: "BismiLLaahir-Rahmaanir-Rahiim (I Allahs navn, Den nåderike, Den barmhjertige)",
    en: "Bismillahir-Rahmanir-Rahim (In the name of Allah, the Most Gracious, the Most Merciful)",
    ar: "بسم الله الرحمن الرحيم",
    so: "Bismillaahir-Raxmaanir-Raxiim (Magaca Eebbe Naxariista Guud iyo tan Gaarka ah)",
    tr: "Bismillahirrahmanirrahim (Rahman ve Rahim olan Allah'ın adıyla)",
    ku: "Bismillahirrahmanirrahim (Bi navê Xwedayê dilovan û mihrîban)",
    ur: "بسم اللہ الرحمن الرحیم (اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے)",
    fa: "بسم الله الرحمن الرحیم (به نام خداوند بخشنده و مهربان)",
    ps: "بسم الله الرحمن الرحیم (د لوی او مهربان الله په نوم)"
  };

  const BYLAWS_TR_UI = {
    nb: { busy: (d, t) => `Oversetter vedtekter (${d}/${t})...`, err: "Kunne ikke fullføre oversettelsen akkurat nå (nettverk).", retry: "↻ Prøv oversettelse på nytt" },
    en: { busy: (d, t) => `Translating bylaws (${d}/${t})...`, err: "Could not complete translation right now (network).", retry: "↻ Retry translation" },
    ar: { busy: (d, t) => `جارٍ ترجمة النظام الأساسي (${d}/${t})...`, err: "تعذّر إكمال الترجمة حالياً بسبب الشبكة.", retry: "↻ إعادة المحاولة" },
    so: { busy: (d, t) => `Turjumidda xeerarka (${d}/${t})...`, err: "Turjumaadda lama dhammaystiri karin hadda.", retry: "↻ Isku day mar kale" },
    tr: { busy: (d, t) => `Tüzük çevriliyor (${d}/${t})...`, err: "Çeviri şu anda tamamlanamadı (ağ hatası).", retry: "↻ Tekrar dene" },
    ku: { busy: (d, t) => `Rêzikname tê wergerandin (${d}/${t})...`, err: "Wergerandin niha bi ser neket.", retry: "↻ Dîsa biceribîne" },
    ur: { busy: (d, t) => `آئین کا ترجمہ ہو رہا ہے (${d}/${t})...`, err: "ابھی ترجمہ مکمل نہیں ہو سکا (نیٹ ورک خرابی)۔", retry: "↻ دوبارہ کوشش کریں" },
    fa: { busy: (d, t) => `در حال ترجمه اساسنامه به زبان دری (${d} از ${t})...`, err: "تکمیل ترجمه هم‌اکنون ممکن نشد (مشکل شبکه).", retry: "↻ تلاش دوباره برای ترجمه" },
    ps: { busy: (d, t) => `اساسنامه پښتو ته ژباړل کېږي (${d} له ${t})...`, err: "اوس مهال ژباړه بشپړه نه شوه (د شبکې ستونزه).", retry: "↻ د ژباړې بیا هڅه" }
  };

  const _bylawsTranslating = {};
  const _bylawsProgress = {};
  const _bylawsFailed = {};

  function chapterLooksUntranslatedNorwegian(ch, langCode) {
    if (!ch || langCode === "nb") return false;
    const sample = String(ch.title || "") + " " + String((ch.clauses && ch.clauses[0] && ch.clauses[0].text) || "");
    if (isRtlLangCode(langCode) && !/[\u0600-\u06FF]/.test(sample)) return true;
    return /\b(NAVN,\s*STATUS|MÅLSETTINGER|SKAL VÆRE|SAMFUNNETS NAVN|GENERELFORSAMLING)\b/i.test(sample);
  }

  function hasValidBylawsForLang(langCode) {
    if (!window.NKS_BYLAWS || !window.NKS_BYLAWS.languages) return false;
    const arr = window.NKS_BYLAWS.languages[langCode];
    if (!Array.isArray(arr) || !arr.length) return false;
    if (langCode === "nb") return true;
    return !arr.every(ch => chapterLooksUntranslatedNorwegian(ch, langCode));
  }

  function restoreCachedBylawsLang(langCode) {
    if (!window.NKS_BYLAWS || !window.NKS_BYLAWS.languages) return;
    if (hasValidBylawsForLang(langCode)) return;
    try {
      const raw = localStorage.getItem("nks_bylaws_tr_v2_" + langCode) || localStorage.getItem("nks_bylaws_tr_v1_" + langCode);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length && !parsed.every(ch => chapterLooksUntranslatedNorwegian(ch, langCode))) {
          window.NKS_BYLAWS.languages[langCode] = parsed;
        }
      }
    } catch {}
  }

  async function translateSingleBylawsChapterFast(ch, srcLang, langCode) {
    // Pack every text slot of this chapter into one flat array and translate via fast batcher
    const slots = [];
    const addSlot = (txt) => {
      const idx = slots.length;
      slots.push(String(txt || ""));
      return idx;
    };
    const iTitle = addSlot(ch.title || "");
    const iIntros = (ch.intro || []).map(p => addSlot(p));
    const clauseMap = (ch.clauses || []).map(cl => ({
      num: cl.num,
      iText: addSlot(cl.text || ""),
      iNotes: (cl.notes || []).map(nt => addSlot(nt)),
      iSub: (cl.sub || []).map(si => addSlot(si))
    }));

    let translated = slots.slice();
    let ok = false;
    if (U && typeof U.translateBatchOneLang === "function") {
      const res = await U.translateBatchOneLang(slots, srcLang, langCode);
      if (res && Array.isArray(res.items) && res.items.length === slots.length) {
        translated = res.items;
        ok = !!(res.ok || res.partial);
      }
    } else if (U && typeof U.translateOneLang === "function") {
      let anyOk = false;
      translated = await Promise.all(slots.map(async (s) => {
        const r = await U.translateOneLang(s, srcLang, langCode);
        if (r && r.ok && r.text) { anyOk = true; return r.text; }
        return s;
      }));
      ok = anyOk;
    }

    const built = {
      cat: ch.cat,
      title: replaceBylawsOldDates(translated[iTitle] || ch.title || "", langCode, /^IX\b/i.test(String(ch.title || "").trim())),
      intro: iIntros.map(i => replaceBylawsOldDates(translated[i], langCode, false)),
      clauses: clauseMap.map(cm => ({
        num: cm.num,
        text: replaceBylawsOldDates(translated[cm.iText], langCode, false),
        ...(cm.iNotes.length ? { notes: cm.iNotes.map(i => replaceBylawsOldDates(translated[i], langCode, false)) } : {}),
        ...(cm.iSub.length ? { sub: cm.iSub.map(i => replaceBylawsOldDates(translated[i], langCode, false)) } : {})
      }))
    };
    return { ok, chapter: built };
  }

  function ensureBylawsLangTranslated(langCode, forceRetry) {
    if (!langCode || langCode === "nb" || !window.NKS_BYLAWS || !window.NKS_BYLAWS.languages) return;
    restoreCachedBylawsLang(langCode);
    if (!forceRetry && hasValidBylawsForLang(langCode)) return;
    if (_bylawsTranslating[langCode]) return;
    if (!forceRetry && _bylawsFailed[langCode]) return;

    const srcLang = (window.NKS_BYLAWS.languages.en && hasValidBylawsForLang("en"))
      ? "en"
      : ((window.NKS_BYLAWS.languages.ar && hasValidBylawsForLang("ar")) ? "ar" : "nb");
    const srcChapters = window.NKS_BYLAWS.languages[srcLang];
    if (!Array.isArray(srcChapters) || !srcChapters.length) return;

    _bylawsTranslating[langCode] = true;
    _bylawsFailed[langCode] = false;
    _bylawsProgress[langCode] = { done: 0, total: srcChapters.length };

    const existing = Array.isArray(window.NKS_BYLAWS.languages[langCode]) ? window.NKS_BYLAWS.languages[langCode].slice() : [];
    const outChapters = srcChapters.map((ch, idx) => (existing[idx] && !chapterLooksUntranslatedNorwegian(existing[idx], langCode)) ? existing[idx] : null);
    let anySuccess = outChapters.some(Boolean);
    let doneCount = outChapters.filter(Boolean).length;
    _bylawsProgress[langCode] = { done: doneCount, total: srcChapters.length };

    const refreshIfOpen = () => {
      const m = document.getElementById("modal-bylaws");
      if (m && m.classList.contains("open") && B.getLang() === langCode) {
        renderBylawsModal();
      }
    };

    (async () => {
      try {
        // Process 2 chapters concurrently so Chapters I & II appear in ~0.5s and all 9 finish in ~2-3s!
        let cursor = 0;
        const runWorker = async () => {
          while (cursor < srcChapters.length) {
            const idx = cursor++;
            if (outChapters[idx]) continue;
            const res = await translateSingleBylawsChapterFast(srcChapters[idx], srcLang, langCode);
            if (res && res.ok && !chapterLooksUntranslatedNorwegian(res.chapter, langCode)) {
              outChapters[idx] = res.chapter;
              anySuccess = true;
            } else {
              outChapters[idx] = res ? res.chapter : srcChapters[idx];
            }
            doneCount++;
            _bylawsProgress[langCode] = { done: doneCount, total: srcChapters.length };
            // Progressive publish & incremental cache after each chapter!
            const readyList = outChapters.map((c, j) => c || srcChapters[j]);
            if (anySuccess) {
              window.NKS_BYLAWS.languages[langCode] = readyList;
              try { localStorage.setItem("nks_bylaws_tr_v2_" + langCode, JSON.stringify(readyList)); } catch {}
            }
            refreshIfOpen();
          }
        };
        await Promise.all([runWorker(), runWorker()]);
        if (!anySuccess) {
          _bylawsFailed[langCode] = true;
        }
      } catch {
        if (!anySuccess) _bylawsFailed[langCode] = true;
      } finally {
        _bylawsTranslating[langCode] = false;
        refreshIfOpen();
      }
    })();
  }

  let _bylawsLoadPromise = null;
  function ensureBylawsLoaded() {
    if (window.NKS_BYLAWS) return Promise.resolve(true);
    if (_bylawsLoadPromise) return _bylawsLoadPromise;
    _bylawsLoadPromise = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = "js/bylaws.js?v=12.39";
      s.onload = () => {
        const ok = !!window.NKS_BYLAWS;
        if (ok) patchBylawsAdoptionDateEverywhere();
        else _bylawsLoadPromise = null;
        resolve(ok);
      };
      s.onerror = () => { _bylawsLoadPromise = null; resolve(false); };
      document.head.appendChild(s);
    });
    return _bylawsLoadPromise;
  }

  function renderBylawsModal() {
    if (!window.NKS_BYLAWS) {
      const container0 = document.getElementById("bylaws-content-container");
      if (container0) container0.innerHTML = buildEncyclopediaSkeletonHtml();
      ensureBylawsLoaded().then((ok) => {
        const m = document.getElementById("modal-bylaws");
        if (ok && m && m.classList.contains("open")) renderBylawsModal();
      });
      return;
    }
    patchBylawsAdoptionDateEverywhere();
    updateBylawsPdfButtonLabel();
    const filtersEl = document.getElementById("bylaws-cat-filters");
    const container = document.getElementById("bylaws-content-container");
    if (!filtersEl || !container || !window.NKS_BYLAWS) return;

    const cats = [
      ["all", U.tMain("bylawsCatAll")],
      ["identity", U.tMain("bylawsCatIdentity")],
      ["purpose", U.tMain("bylawsCatPurpose")],
      ["membership", U.tMain("bylawsCatMembership")],
      ["rules", U.tMain("bylawsCatRules")],
      ["assembly", U.tMain("bylawsCatAssembly")],
      ["board", U.tMain("bylawsCatBoard")],
      ["finance", U.tMain("bylawsCatFinance")],
      ["amendments", U.tMain("bylawsCatAmendments")]
    ];

    filtersEl.innerHTML = cats.map(([k, lbl]) =>
      `<button type="button" class="filter-pill ${B.getBylawsCat() === k ? "active" : ""}" data-bylaw-cat="${k}">${U.escapeHtml(lbl)}</button>`
    ).join("") + (B.getLang() !== "nb" ? `
      <button type="button" class="filter-pill nks-p-103 ${B.getBylawsShowOrig() ? "active" : ""}" id="btn-toggle-bylaws-orig">
        ${NO_FLAG_SVG_GLOBAL} ${U.escapeHtml(U.pickLang(window.NKS_BYLAWS.meta.showOriginalBtn, B.getLang()))}
      </button>` : "");

    if (!B.getBylawsShowOrig() && B.getLang() !== "nb") {
      restoreCachedBylawsLang(B.getLang());
      if (!hasValidBylawsForLang(B.getLang()) && !_bylawsTranslating[B.getLang()] && !_bylawsFailed[B.getLang()]) {
        ensureBylawsLangTranslated(B.getLang(), false);
      }
    }

    const isBylTranslating = !B.getBylawsShowOrig() && !!_bylawsTranslating[B.getLang()];
    const isBylFailed = !B.getBylawsShowOrig() && !!_bylawsFailed[B.getLang()] && !hasValidBylawsForLang(B.getLang());
    const hasLangReady = hasValidBylawsForLang(B.getLang());
    const activeLang = (B.getBylawsShowOrig() || !hasLangReady) ? "nb" : B.getLang();
    const bylSearchPh = ({
      nb: "🔎 Søk i paragrafer og bestemmelser...", en: "🔎 Search bylaws clauses & keywords...",
      ar: "🔎 ابحث في بنود ومواد النظام الأساسي...", ur: "🔎 ضوابط اور دفعات تلاش کریں...",
      fa: "🔎 جستجو در مواد اساسنامه...", ps: "🔎 په اساسنامه کې لټون...",
      so: "🔎 Ka raadi qodobbada xeerka...", tr: "🔎 Tüzük maddelerinde ara...", ku: "🔎 Di xalên rêziknameyê de bigere..."
    })[B.getLang()] || "🔎 Search bylaws...";
    const bq = String(window._nksBylawsQuery || "").trim().toLowerCase();
    const bylOv = (getSiteCms().bylawsOverrides) || {};
    const chapters = (window.NKS_BYLAWS.languages[activeLang] || [])
      .map(ch => {
        const chOv = bylOv[String(ch.roman || ch.num)];
        if (!chOv || typeof chOv !== "object") return ch;
        const ovTitle = chOv.title ? U.pickLang(chOv.title, activeLang) : "";
        const clOvMap = chOv.clauses || {};
        return {
          ...ch,
          title: ovTitle || ch.title,
          clauses: (ch.clauses || []).map(cl => {
            const cOv = clOvMap[String(cl.num)];
            const ovTxt = cOv ? U.pickLang(cOv, activeLang) : "";
            return ovTxt ? { ...cl, text: ovTxt } : cl;
          })
        };
      })
      .filter(ch => B.getBylawsCat() === "all" || ch.cat === B.getBylawsCat())
      .filter(ch => {
        if (!bq) return true;
        const hay = [
          ch.title || "",
          ...(ch.intro || []),
          ...(ch.clauses || []).map(cl => [cl.num, cl.text, ...(cl.notes || []), ...(cl.sub || [])].join(" "))
        ].join(" ").toLowerCase();
        return hay.includes(bq);
      });
    const meta = window.NKS_BYLAWS.meta || {};
    const cleanOrgTitle = replaceBylawsOldDates(meta.orgTitle || "NOR KULTURSENTER", activeLang, true);
    const cleanLegalNote = replaceBylawsOldDates(U.pickLang(meta.legalNote, activeLang), activeLang, true);
    const cleanDispTxt = (s, isL) => replaceBylawsOldDates(String(s || ""), activeLang, Boolean(isL));
    const localizedBismillah = BYLAWS_BISMILLAH_I18N[activeLang] || meta.bismillah || "";
    const trUi = BYLAWS_TR_UI[B.getLang()] || BYLAWS_TR_UI.nb;
    const prog = _bylawsProgress[B.getLang()] || { done: 0, total: 9 };

    const statusBannerHtml = isBylTranslating
      ? `<div class="alert-box alert-warn nks-p-104">⏳ ${U.escapeHtml(trUi.busy(prog.done, prog.total))}</div>`
      : (isBylFailed
          ? `<div class="alert-box alert-warn nks-p-105"><span>⚠️ ${U.escapeHtml(trUi.err)}</span><button type="button" class="btn btn-gold btn-sm" id="btn-retry-bylaws-tr">${U.escapeHtml(trUi.retry)}</button></div>`
          : "");

    container.innerHTML = `
      <div class="nks-u-08">
        <input type="search" id="bylaws-search-input" class="form-control" value="${U.escapeHtml(window._nksBylawsQuery || "")}" placeholder="${U.escapeHtml(bylSearchPh)}" />
      </div>
      <div class="alert-box alert-info nks-u-15">
        <div><strong>${U.escapeHtml(cleanOrgTitle)}</strong> — ${U.escapeHtml(cleanLegalNote)}</div>
        <div class="nks-p-106">
          🏛️ ${U.escapeHtml(getBylawsAdoptionText(activeLang))}
        </div>
      </div>
      ${statusBannerHtml}
      ${(() => {
        const isBylRtl = isRtlLangCode(activeLang);
        const bylDir = isBylRtl ? "rtl" : "ltr";
        const isoB = (s) => (isBylRtl && U && typeof U.isolateLtrHtml === "function") ? U.isolateLtrHtml(s) : s;
        return `<div dir="${bylDir}" class="nks-u-40">
        <p class="nks-p-107">${U.escapeHtml(localizedBismillah)}</p>
        ${chapters.map((ch, chIdx) => {
          const isL = (chIdx === chapters.length - 1);
          return `
          <section class="bylaw-chapter" dir="${bylDir}">
            <h4 dir="${bylDir}" class="nks-u-40">${formatBylawsHeadingHtml(cleanDispTxt(ch.title, isL), isBylRtl)}</h4>
            ${(ch.intro || []).map(p => `<p class="bylaw-clause" dir="${bylDir}"><em>${isoB(U.escapeHtml(cleanDispTxt(p, isL)))}</em></p>`).join("")}
            ${(ch.clauses || []).map(cl => `
              <div class="bylaw-clause" dir="${bylDir}">
                <strong>${cl.num}.</strong> ${isoB(U.escapeHtml(cleanDispTxt(cl.text, isL)))}
                ${(cl.notes || []).map(nt => `<div class="nks-p-108">${isoB(U.escapeHtml(cleanDispTxt(nt, isL)))}</div>`).join("")}
                ${(cl.sub && cl.sub.length) ? `<ul class="bylaw-sublist">${cl.sub.map(si => `<li>${isoB(U.escapeHtml(cleanDispTxt(si, isL)))}</li>`).join("")}</ul>` : ""}
              </div>
            `).join("")}
          </section>`;
        }).join("")}`;
      })()}
        <div class="alert-box alert-success nks-p-109">
          🏛️ ${U.escapeHtml(getBylawsAdoptionFooterText(activeLang))}
        </div>
      </div>
    `;

    const retryBtn = document.getElementById("btn-retry-bylaws-tr");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        ensureBylawsLangTranslated(B.getLang(), true);
        renderBylawsModal();
      });
    }
    const bylInp = document.getElementById("bylaws-search-input");
    if (bylInp) {
      bylInp.addEventListener("input", () => {
        window._nksBylawsQuery = bylInp.value;
        if (window._nksBylawsSearchTimer) clearTimeout(window._nksBylawsSearchTimer);
        window._nksBylawsSearchTimer = setTimeout(() => {
          renderBylawsModal();
          const fresh = document.getElementById("bylaws-search-input");
          if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
        }, 180);
      });
    }
  }

  // =========================================================================
  // 11. MEMBERSHIP PORTAL — BANKID LOGIN FIRST -> REGISTER (18+ RULE) / WITHDRAW
  // =========================================================================

  window.__NKS_MOD_BOARD_ABOUT = {
    renderBoardModal,
    renderAboutModal,
    renderBylawsModal,
    printAnnualArchiveSummary,
    ensureBylawsLoaded,
    updateBylawsPdfButtonLabel,
    getVisibleAnnualArchiveDocs,
    printBylawsFallbackPdf,
    patchBylawsAdoptionDateEverywhere,
    generateBylawsEdition
  };
})();
