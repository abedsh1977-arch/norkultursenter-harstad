/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY FUEL PRICES & LOCAL DEALS MODULE (v12.70)
   - Loaded strictly on-demand when opening Fuel or Deals modal (0 KB boot)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, DEAL_IMAGE_MAP,
    getFuelUi, getFuelStationsList, formatKrPrice, formatFuelAge,
    getDealsUi, getDealsExtraUi, getHarstadIsoWeekInfo, getVisibleWeeklyDealStores,
    getActiveDeals, loadDealFavs, saveDealFavs, getCombinedDealsAlertFingerprint,
    renderDealsAlertPill, getSiteOriginUrl, openWhatsAppShare, waIconImgHtml,
    safeHref, stripLeadingEmoji, renderFuelPill,
    getWaIcsUi, diffIsoDays, getTodayHarstadISO
  } = B;

  function shareFuelWhatsApp() {
    const ui = getFuelUi();
    const stations = getFuelStationsList();
    const field = B.getFuelTab() === "petrol95" ? "petrol95" : "diesel";
    const sorted = stations.slice().sort((a, b) => (Number(a[field]) || 99) - (Number(b[field]) || 99));
    const origin = getSiteOriginUrl();
    const lines = [
      `*${ui.modalTitle}* (${B.getFuelTab() === "petrol95" ? ui.pillP : ui.pillD})`,
      "",
      ...sorted.slice(0, 6).map((st, idx) => `${idx === 0 ? "⭐" : "•"} ${st.name}: *${formatKrPrice(st[field])} NOK*`),
      "",
      `🏛️ ${U.tMain("brandName")} – Harstad`,
      `🔗 ${origin}?open=fuel`
    ];
    openWhatsAppShare(lines.join("\n"));
  }

  let _lastFuelModalPull = 0;
  const FUEL_TOP_NOTE_9 = {
    nb: { badge: "🤝 Fellesskapsoppdatert", text: "Prisene oppdateres manuelt av medlemmer i Harstad (ikke automatisk sanntid). For live pumpepriser bruk DrivstoffAppen:" },
    en: { badge: "🤝 Community-Updated", text: "Prices are updated by Harstad community members (not live automatic feeds). For real-time pump prices open DrivstoffAppen:" },
    ar: { badge: "🤝 تحديث جماعي من الجالية", text: "الأسعار أدناه يحدّثها أبناء الجالية في هارستاد يدوياً (وليست تلقائية من المحطات). للاطلاع على الأسعار اللحظية افتح تطبيق DrivstoffAppen:" },
    ur: { badge: "🤝 کمیونٹی اپ ڈیٹ", text: "ذیل کی قیمتیں ہارسٹاڈ کے مقامی افراد دستی طور پر اپ ڈیٹ کرتے ہیں۔ تازہ ترین پمپ نرخوں کے لیے DrivstoffAppen کھولیں:" },
    fa: { badge: "🤝 به‌روزرسانی توسط جامعه", text: "قیمت‌های زیر به‌صورت دستی توسط اعضای جامعه در هارستاد به‌روزرسانی می‌شود. برای قیمت لحظه‌ای DrivstoffAppen را باز کنید:" },
    ps: { badge: "🤝 د ټولنې لخوا تازه کېږي", text: "لاندې بیې د هارسټاد د اوسېدونکو لخوا په لاسي ډول تازه کېږي. د ژوندیو بیو لپاره DrivstoffAppen پرانیزئ:" },
    so: { badge: "🤝 Cusboonaysiin Bulsho", text: "Qiimaha waxaa gacanta ku cusboonaysiiya bulshada Harstad. Qiimaha tooska ah ka eeg DrivstoffAppen:" },
    tr: { badge: "🤝 Topluluk Güncellemesi", text: "Fiyatlar Harstad sakinleri tarafından elle güncellenir (otomatik istasyon akışı değildir). Anlık fiyatlar için DrivstoffAppen'i açın:" },
    ku: { badge: "🤝 Nûkirina Civakî", text: "Biha ji aliyê civaka Harstad ve bi destan tên nûkirin. Ji bo bihayên zindî DrivstoffAppen veke:" }
  };

  function renderFuelModal() {
    const body = document.getElementById("fuel-modal-body");
    if (!body) return;
    if (S && typeof S.pullFuelFromFirestore === "function" && (Date.now() - _lastFuelModalPull) > 20000) {
      _lastFuelModalPull = Date.now();
      S.pullFuelFromFirestore();
    }
    const ui = getFuelUi();
    const titleEl = document.getElementById("fuel-modal-title");
    if (titleEl) titleEl.textContent = stripLeadingEmoji(ui.modalTitle);

    const stations = getFuelStationsList();
    const field = B.getFuelTab() === "petrol95" ? "petrol95" : "diesel";
    const sorted = stations.slice().sort((a, b) => (Number(a[field]) || 99) - (Number(b[field]) || 99));
    const vals = sorted.map(s => Number(s[field])).filter(n => Number.isFinite(n) && n > 0);
    const minV = vals.length ? Math.min(...vals) : 0;
    const maxV = vals.length ? Math.max(...vals) : 0;
    const spreadV = Math.max(0, maxV - minV);

    const brandClass = (b) => {
      const k = String(b || "").toLowerCase();
      if (k.includes("uno")) return "br-unox";
      if (k.includes("circle")) return "br-circlek";
      if (k.includes("yx")) return "br-yx";
      if (k.includes("st1")) return "br-st1";
      return "";
    };

    const cardsHtml = sorted.map((st, idx) => {
      const price = Number(st[field]) || 0;
      const isCheapest = idx === 0 && price > 0;
      const age = formatFuelAge(st.updatedAt, ui);
      const mapUrl = st.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.name + " Harstad")}`;
      return `
        <article class="fuel-station-card ${isCheapest ? "is-cheapest" : ""}">
          <div class="fuel-station-top">
            <div class="nks-p-001">
              <span class="fuel-brand-badge ${brandClass(st.brand)}">${U.escapeHtml(st.brand || "Fuel")}</span>
              <div class="nks-p-002">
                <strong class="nks-p-003">${U.escapeHtml(st.name)} ${isCheapest ? `<span class="hg-badge is-green nks-u-32">${U.escapeHtml(ui.cheapestTag)}</span>` : ""}</strong>
                <small class="nks-u-12">${U.escapeHtml(st.address || "Harstad")}</small>
              </div>
            </div>
            <div class="nks-p-004">
              <span class="fuel-price-chip">${formatKrPrice(price)} KR</span>
              <span class="fuel-age-tag ${age.stale ? "is-stale" : ""}">● ${U.escapeHtml(age.text)}</span>
            </div>
          </div>
          <div class="fuel-update-row">
            <a href="${safeHref(mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.mapBtn)}</a>
            <form class="fuel-inline-form" data-fuel-form="${U.escapeHtml(st.id)}">
              <input type="number" step="0.01" min="12" max="45" value="${price.toFixed(2)}" placeholder="${U.escapeHtml(ui.pricePh)}" aria-label="${U.escapeHtml(st.name)}" required />
              <button type="submit" class="btn btn-gold btn-sm">↻ ${U.escapeHtml(ui.updateBtn)}</button>
            </form>
          </div>
        </article>`;
    }).join("");

    const fn9 = FUEL_TOP_NOTE_9[B.getLang()] || FUEL_TOP_NOTE_9.nb;
    body.innerHTML = `
      <div class="fuel-community-banner">
        <div class="fuel-community-copy">
          <span class="fuel-community-badge">${U.escapeHtml(fn9.badge)}</span>
          <p>${U.escapeHtml(fn9.text)}</p>
        </div>
        <a href="https://www.drivstoffappen.no/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn btn-primary btn-sm nks-u-02">${U.escapeHtml(ui.appBtn)}</a>
      </div>

      <div class="admin-tabs nks-u-07">
        <button type="button" class="admin-tab-btn ${B.getFuelTab() === "diesel" ? "active" : ""}" data-fuel-tab="diesel">${U.escapeHtml(ui.tabDiesel)}</button>
        <button type="button" class="admin-tab-btn ${B.getFuelTab() === "petrol95" ? "active" : ""}" data-fuel-tab="petrol95">${U.escapeHtml(ui.tabPetrol)}</button>
      </div>

      <div class="fuel-summary-bar">
        <div class="fuel-stat-card is-low">
          <span class="fuel-stat-val">${formatKrPrice(minV)} KR</span>
          <span class="fuel-stat-lbl">▼ ${U.escapeHtml(ui.lowest)}</span>
        </div>
        <div class="fuel-stat-card is-spread">
          <span class="fuel-stat-val">${formatKrPrice(spreadV)} KR</span>
          <span class="fuel-stat-lbl">↔ ${U.escapeHtml(ui.spread)}</span>
        </div>
        <div class="fuel-stat-card is-high">
          <span class="fuel-stat-val">${formatKrPrice(maxV)} KR</span>
          <span class="fuel-stat-lbl">▲ ${U.escapeHtml(ui.highest)}</span>
        </div>
      </div>

      <div class="nks-p-005" id="fuel-feedback-box"></div>
      <div class="fuel-station-list">${cardsHtml}</div>

      <div class="mq-callout-strip nks-p-006">
        <span class="nks-p-007">${U.escapeHtml(ui.intro)}</span>
        <a href="https://www.drivstoffappen.no/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${U.escapeHtml(ui.appBtn)}</a>
      </div>
    `;

    body.querySelectorAll("[data-fuel-tab]").forEach(btn => btn.addEventListener("click", () => {
      B.setFuelTab(btn.dataset.fuelTab === "petrol95" ? "petrol95" : "diesel");
      renderFuelModal();
    }));

    body.querySelectorAll("[data-fuel-form]").forEach(form => form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (form.dataset.submitting === "1") return;
      const sid = form.dataset.fuelForm;
      const inp = form.querySelector("input");
      const btn = form.querySelector('button[type="submit"]');
      const fb = document.getElementById("fuel-feedback-box");
      if (!inp || typeof S.updateFuelPrice !== "function") return;
      form.dataset.submitting = "1";
      if (btn) btn.disabled = true;
      const unlockFuel = () => {
        setTimeout(() => {
          form.dataset.submitting = "0";
          if (btn) btn.disabled = false;
        }, 650);
      };
      const res = S.updateFuelPrice(sid, B.getFuelTab(), inp.value);
      if (!res.ok) {
        unlockFuel();
        if (fb) {
          fb.className = "alert-box alert-warn";
          fb.style.display = "block";
          fb.textContent = res.reason === "cooldown" ? ui.errCooldown : ui.errRange;
        }
        return;
      }
      renderFuelModal();
      const fb2 = document.getElementById("fuel-feedback-box");
      if (fb2) {
        fb2.className = "alert-box alert-success";
        fb2.style.display = "block";
        fb2.textContent = ui.updatedOk;
      }
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.updatedOk, "success", 3200);
    }));
  }

  function renderDealsModal() {
    const body = document.getElementById("deals-modal-body");
    if (!body) return;
    const ui = getDealsUi();
    const xui = getDealsExtraUi();
    const wk = getHarstadIsoWeekInfo();
    const wkStores = getVisibleWeeklyDealStores();
    const deals = getActiveDeals();
    const favSet = loadDealFavs();

    const fp = getCombinedDealsAlertFingerprint();
    if (fp) {
      try { localStorage.setItem("nks_seen_deals_fp", fp); } catch {}
      renderDealsAlertPill();
    }

    if (B.getHighlightedDealId()) {
      B.setDealsTab("local");
    } else if (!wkStores.length && deals.length) {
      B.setDealsTab("local");
    }

    const origin = getSiteOriginUrl();
    const today = getTodayHarstadISO();
    const q = B.getDealsSearch().trim().toLowerCase();
    const catLbl = (c) => c === "gro" ? ui.catGro : (c === "home" ? ui.catHome : (c === "tech" ? ui.catTech : ui.catAll));

    const tabsHtml = `
      <div class="admin-tabs nks-u-07">
        ${wkStores.length ? `<button type="button" class="admin-tab-btn ${B.getDealsTab() === "weekly" ? "active" : ""}" data-deals-tab="weekly">${U.escapeHtml(ui.tabWeekly)} (${ui.weekPrefix} ${wk.weekNum})</button>` : ""}
        <button type="button" class="admin-tab-btn ${B.getDealsTab() === "local" ? "active" : ""}" data-deals-tab="local">${U.escapeHtml(ui.tabLocal)} (${deals.length})</button>
      </div>`;

    let contentHtml = "";
    if (B.getDealsTab() === "weekly" && wkStores.length) {
      const aggStores = wkStores.filter(st => st.cat === "all");
      const chainStoresAll = wkStores.filter(st => st.cat !== "all");
      const catKeys = ["all", "gro", "home", "tech"];
      const catCounts = {
        all: chainStoresAll.length,
        gro: chainStoresAll.filter(s => s.cat === "gro").length,
        home: chainStoresAll.filter(s => s.cat === "home").length,
        tech: chainStoresAll.filter(s => s.cat === "tech").length
      };

      const filteredChains = chainStoresAll.filter(st => {
        if (B.getDealsCat() !== "all" && st.cat !== B.getDealsCat()) return false;
        if (B.getDealsFavOnly() && !favSet.has(st.id)) return false;
        if (q) {
          const hay = (st.name + " " + U.pickLang(st.desc, B.getLang()) + " " + catLbl(st.cat)).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }).sort((a, b) => (favSet.has(b.id) ? 1 : 0) - (favSet.has(a.id) ? 1 : 0));

      const aggBannerHtml = aggStores.length ? `
        <div class="deals-agg-box is-clean-stage">
          <div class="deals-subhead">${U.escapeHtml(xui.aggHead)}</div>
          <div class="deals-clean-grid is-agg-2col">
            ${aggStores.map(st => {
              const logoSrc = U.safeMediaUrl(st.image || "") || DEAL_IMAGE_MAP[st.id] || "images/deals/deal-local-default.webp?v=12.70";
              return `
                <article class="deal-clean-tile is-agg-tile">
                  <a href="${safeHref(st.url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="deal-clean-tile-link" aria-label="${U.escapeHtml(st.name)}">
                    <div class="deal-clean-logo-wrap">
                      <img src="${U.escapeHtml(logoSrc)}" alt="${U.escapeHtml(st.name)}" width="360" height="200" loading="lazy" decoding="async" class="deal-clean-logo-img" />
                    </div>
                    <div class="deal-clean-title-row">
                      <span class="deal-clean-name">${U.escapeHtml(st.name)}</span>
                      <span class="deal-week-mini" dir="ltr">${U.escapeHtml(ui.weekPrefix)} ${wk.weekNum}</span>
                    </div>
                  </a>
                </article>`;
            }).join("")}
          </div>
        </div>` : "";

      const filterBarHtml = `
        <div class="deals-toolbar">
          <div class="deals-search-row">
            <input type="search" id="deals-search-input" class="form-control" value="${U.escapeHtml(B.getDealsSearch())}" placeholder="${U.escapeHtml(xui.searchPh)}" />
            <button type="button" class="btn ${B.getDealsFavOnly() ?  "btn-primary" : "btn-outline"} nks-u-02 btn-sm" id="btn-deals-fav-filter">${U.escapeHtml(xui.favFilter)} (${favSet.size})</button>
          </div>
          <div class="filter-pills nks-u-03">
            ${catKeys.map(ck => `<button type="button" class="filter-pill ${B.getDealsCat() === ck ? "active" : ""}" data-deals-cat="${ck}">${U.escapeHtml(catLbl(ck))} (${catCounts[ck] || 0})</button>`).join("")}
          </div>
        </div>`;

      const weeklyCards = filteredChains.length ? filteredChains.map(st => {
        const desc = U.pickLang(st.desc, B.getLang());
        const isFav = favSet.has(st.id);
        const directUrl = `${origin}?open=deals&tab=weekly`;
        const waText = [
          `🏷️ *${st.name}* (${ui.weekPrefix} ${wk.weekNum} • ${wk.rangeDisp})`,
          desc,
          `🔗 ${st.url}`,
          `🏛️ ${U.tMain("brandName")} – Harstad`,
          `🌐 ${directUrl}`
        ].filter(Boolean).join("\n");
        const bannerSrc = U.safeMediaUrl(st.image || "") || DEAL_IMAGE_MAP[st.id] || "images/deals/deal-local-default.webp?v=12.70";
        return `
          <article class="deal-clean-tile ${isFav ? "is-deal-fav" : ""}">
            <div class="deal-clean-tile-actions">
              <button type="button" class="deal-clean-mini-btn deal-fav-btn ${isFav ? "active" : ""}" data-deal-fav-id="${U.escapeHtml(st.id)}" title="${U.escapeHtml(isFav ? xui.unpinStore : xui.pinStore)}" aria-label="${U.escapeHtml(isFav ? xui.unpinStore : xui.pinStore)}">${isFav ? "★" : "☆"}</button>
              <button type="button" class="deal-clean-mini-btn deal-clean-wa-btn" data-wa-text="${U.escapeHtml(waText)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
            </div>
            <a href="${safeHref(st.url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="deal-clean-tile-link" aria-label="${U.escapeHtml(st.name)}">
              <div class="deal-clean-logo-wrap">
                <img src="${U.escapeHtml(bannerSrc)}" alt="${U.escapeHtml(st.name)}" width="360" height="200" loading="lazy" decoding="async" class="deal-clean-logo-img" />
              </div>
              <span class="deal-clean-name">${U.escapeHtml(st.name)}</span>
            </a>
          </article>`;
      }).join("") : `<div class="alert-box alert-info">${U.escapeHtml(xui.noMatch)}</div>`;

      contentHtml = `
        <p class="alert-box alert-info nks-u-22">📅 <strong>${U.escapeHtml(ui.weekPrefix)} ${wk.weekNum} (<span dir="ltr">${U.escapeHtml(wk.rangeDisp)}</span>)</strong> — ${U.escapeHtml(ui.weeklyIntro)}</p>
        ${aggBannerHtml}
        ${filterBarHtml}
        <div class="deals-clean-stage">
          <div class="deals-subhead nks-u-33">${U.escapeHtml(xui.storesHead)}</div>
          <div class="deals-clean-grid">${weeklyCards}</div>
        </div>`;
    } else {
      const filteredLocal = deals.filter(d => {
        if (B.getDealsFavOnly() && !favSet.has(d.id)) return false;
        if (q) {
          const hay = (U.pickLang(d.title, B.getLang()) + " " + (d.storeName || "") + " " + U.pickLang(d.desc, B.getLang())).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }).sort((a, b) => (favSet.has(b.id) ? 1 : 0) - (favSet.has(a.id) ? 1 : 0));

      const localSearchHtml = deals.length ? `
        <div class="deals-toolbar nks-u-08">
          <div class="deals-search-row">
            <input type="search" id="deals-search-input" class="form-control" value="${U.escapeHtml(B.getDealsSearch())}" placeholder="${U.escapeHtml(xui.searchPh)}" />
            <button type="button" class="btn ${B.getDealsFavOnly() ?  "btn-primary" : "btn-outline"} nks-u-02 btn-sm" id="btn-deals-fav-filter">${U.escapeHtml(xui.favFilter)} (${favSet.size})</button>
          </div>
        </div>` : "";

      const cards = filteredLocal.map(d => {
        const title = U.pickLang(d.title, B.getLang());
        const desc = U.pickLang(d.desc, B.getLang());
        const daysLeft = d.endDate ? diffIsoDays(today, d.endDate) : 99;
        const isUrgent = Boolean(d.endDate && daysLeft <= 3);
        const isFav = favSet.has(d.id);
        const mapHref = d.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((d.storeName || "") + " " + (d.address || "Harstad"))}`;
        const directUrl = `${origin}?open=deals&id=${encodeURIComponent(d.id)}`;
        const waText = [
          `🏷️ *${title}*`,
          d.storeName ? `🏪 ${d.storeName}${d.address ? " – " + d.address : ""}` : "",
          d.badge ? `🔥 ${d.badge}` : "",
          desc || "",
          d.endDate ? `📅 ${d.startDate ? d.startDate + " → " : ""}${d.endDate}` : "",
          `🔗 ${directUrl}`,
          `🌐 ${origin}`
        ].filter(Boolean).join("\n");
        const isHl = B.getHighlightedDealId() && B.getHighlightedDealId() === d.id;
        const localImg = U.safeMediaUrl(d.image || "") || "images/deals/deal-local-default.webp?v=12.70";
        return `
          <article class="deal-card deal-ad-card ${isHl ? "is-highlighted" : ""} ${isFav ? "is-deal-fav" : ""}" data-deal-card-id="${U.escapeHtml(d.id)}">
            <div class="deal-ad-banner-wrap">
              <img src="${U.escapeHtml(localImg)}" alt="${U.escapeHtml(title)}" width="480" height="270" loading="lazy" decoding="async" class="deal-ad-img" />
              ${d.badge ? `<span class="deal-ad-cat-pill is-gold-pill">${U.escapeHtml(d.badge)}</span>` : ""}
              ${isUrgent ? `<span class="deal-urgent-badge deal-ad-urgent-overlay">${U.escapeHtml(xui.urgentTag)}</span>` : ""}
              <button type="button" class="deal-fav-btn deal-ad-fav-overlay ${isFav ? "active" : ""}" data-deal-fav-id="${U.escapeHtml(d.id)}" title="${U.escapeHtml(isFav ? xui.unpinStore : xui.pinStore)}" aria-label="${U.escapeHtml(isFav ? xui.unpinStore : xui.pinStore)}">${isFav ? "★" : "☆"}</button>
            </div>
            <div class="deal-ad-content">
              <h4 class="nks-p-008">${U.escapeHtml(title)}</h4>
              <div class="nks-p-009">🏪 ${U.escapeHtml(d.storeName || "")}${d.address ? ` • ${U.escapeHtml(d.address)}` : ""}</div>
              <p class="deal-ad-teaser nks-u-05">${U.escapeHtml(desc)}</p>
              <div class="deal-card-foot nks-p-010">
                <span class="deal-meta-dates ${isUrgent ? "is-urgent-date" : ""}">${d.endDate ? U.escapeHtml(ui.endsIn(daysLeft)) : ""}</span>
                <div class="deal-card-actions">
                  <a href="${safeHref(mapHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${U.escapeHtml(ui.mapBtn)}</a>
                  ${d.url ? `<a href="${safeHref(d.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${U.escapeHtml(ui.linkBtn)}</a>` : ""}
                  <button type="button" class="btn-wa-share" data-wa-text="${U.escapeHtml(waText)}" title="${U.escapeHtml(getWaIcsUi().waBtn)}" aria-label="${U.escapeHtml(getWaIcsUi().waBtn)}">${waIconImgHtml()}</button>
                </div>
              </div>
            </div>
          </article>`;
      }).join("");

      contentHtml = `
        <p class="alert-box alert-info nks-u-22">${U.escapeHtml(ui.localIntro)}</p>
        ${localSearchHtml}
        ${filteredLocal.length ? `<div class="hg-grid deals-uniform-grid">${cards}</div>` : `<div class="alert-box alert-warn">${U.escapeHtml(deals.length ? xui.noMatch : ui.empty)}</div>`}`;
    }

    body.innerHTML = tabsHtml + contentHtml;

    const searchInp = document.getElementById("deals-search-input");
    if (searchInp) {
      searchInp.addEventListener("input", () => {
        B.setDealsSearch(searchInp.value);
        if (window._nksDealsSearchTimer) clearTimeout(window._nksDealsSearchTimer);
        window._nksDealsSearchTimer = setTimeout(() => {
          renderDealsModal();
          const fresh = document.getElementById("deals-search-input");
          if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
        }, 180);
      });
    }
    const favFilterBtn = document.getElementById("btn-deals-fav-filter");
    if (favFilterBtn) {
      favFilterBtn.addEventListener("click", () => {
        B.setDealsFavOnly(!B.getDealsFavOnly());
        renderDealsModal();
      });
    }
    body.querySelectorAll("[data-deals-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        B.setDealsCat(btn.dataset.dealsCat || "all");
        renderDealsModal();
      });
    });
    body.querySelectorAll("[data-deal-fav-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const fid = btn.dataset.dealFavId;
        if (!fid) return;
        const fset = loadDealFavs();
        if (fset.has(fid)) fset.delete(fid); else fset.add(fid);
        saveDealFavs(fset);
        renderDealsModal();
      });
    });

    if (B.getHighlightedDealId()) {
      const targetEl = body.querySelector(`[data-deal-card-id="${B.getHighlightedDealId().replace(/"/g, "")}"]`);
      if (targetEl) setTimeout(() => targetEl.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
      B.setHighlightedDealId("");
    }
  }


  const DEALS_UI = {
    nb: {
      iconLabel: "Tilbud i Harstad",
      alertLabel: "Nye ukens tilbud i Harstad",
      modalTitle: "Tilbud & kundeaviser i Harstad",
      tabWeekly: "📰 Ukens kundeaviser",
      tabLocal: "⭐ Lokale & utvalgte tilbud",
      weekPrefix: "Uke",
      weeklyIntro: "Direkte offisielle lenker til ukens ferske kundeaviser og tilbud i Harstad-butikker (oppdateres automatisk hver mandag hos butikkene).",
      localIntro: "Spesialtilbud og lokale rabatter lagt inn av styret (f.eks. Kamils AS og sesongtilbud).",
      empty: "Ingen ekstra lokale tilbud lagt inn akkurat nå – sjekk fanen «Ukens kundeaviser» for alle ukens tilbud i Harstad.",
      openWeeklyBtn: "Åpne ukens tilbud ↗",
      mapBtn: "📍 Google Maps ↗",
      linkBtn: "🔗 Åpne tilbud ↗",
      catAll: "Alle butikker",
      catGro: "Dagligvare",
      catHome: "Hjem & fritid",
      catTech: "Elektronikk",
      endsIn: (d) => d <= 0 ? "⏳ Siste dag i dag!" : (d === 1 ? "⏳ Slutter i morgen" : `⏳ Slutter om ${d} dager`)
    },
    en: {
      iconLabel: "Harstad Deals",
      alertLabel: "New weekly deals in Harstad",
      modalTitle: "Harstad Deals & Weekly Flyers",
      tabWeekly: "📰 This Week's Flyers",
      tabLocal: "⭐ Local & Featured Deals",
      weekPrefix: "Week",
      weeklyIntro: "Direct official links to this week's flyers and store deals in Harstad (refreshed every Monday by the stores).",
      localIntro: "Special and local Harstad offers added by the center board (e.g. Kamils AS and seasonal discounts).",
      empty: "No extra local deals added right now — check the «This Week's Flyers» tab for all active weekly offers in Harstad.",
      openWeeklyBtn: "Open Weekly Deals ↗",
      mapBtn: "📍 Google Maps ↗",
      linkBtn: "🔗 Open Deal ↗",
      catAll: "All Stores",
      catGro: "Groceries",
      catHome: "Home & Everyday",
      catTech: "Electronics",
      endsIn: (d) => d <= 0 ? "⏳ Last day today!" : (d === 1 ? "⏳ Ends tomorrow" : `⏳ Ends in ${d} days`)
    },
    ar: {
      iconLabel: "عروض هارستاد",
      alertLabel: "صدرت عروض الأسبوع الجديد في هارستاد",
      modalTitle: "عروض وتخفيضات متاجر هارستاد",
      tabWeekly: "📰 نشرات هذا الأسبوع في هارستاد",
      tabLocal: "⭐ عروض مختارة ومحلية",
      weekPrefix: "الأسبوع",
      weeklyIntro: "روابط رسمية ومباشرة لنشرات وعروض هذا الأسبوع في أشهر متاجر هارستاد ومنصات العروض النرويجية (تتجدد تلقائياً كل يوم إثنين).",
      localIntro: "عروض محلية وخاصة في هارستاد تُضيفها إدارة المركز (مثل Kamils AS وعروض المواسم ورمضان).",
      empty: "لا توجد عروض محلية مضافة يدوياً حالياً — يمكنك تصفح جميع نشرات هذا الأسبوع مباشرة من تبويب «نشرات هذا الأسبوع في هارستاد».",
      openWeeklyBtn: "فتح عروض الأسبوع ↗",
      mapBtn: "📍 الموقع على الخريطة ↗",
      linkBtn: "🔗 رابط العرض ↗",
      catAll: "جميع المتاجر",
      catGro: "سوبرماركت ومواد غذائية",
      catHome: "المنزل واللوازم",
      catTech: "إلكترونيات",
      endsIn: (d) => d <= 0 ? "⏳ اليوم الأخير للعرض!" : (d === 1 ? "⏳ ينتهي غداً" : (d === 2 ? "⏳ ينتهي خلال يومين" : (d <= 10 ? `⏳ ينتهي خلال ${d} أيام` : `⏳ ينتهي خلال ${d} يوماً`)))
    },
    ur: {
      iconLabel: "ہارسٹاڈ آفرز",
      alertLabel: "ہارسٹاڈ میں اس ہفتے کی نئی رعایتیں",
      modalTitle: "ہارسٹاڈ دکانوں کی ہفتہ وار آفرز",
      tabWeekly: "📰 اس ہفتے کے اشتہارات",
      tabLocal: "⭐ مقامی اور خصوصی آفرز",
      weekPrefix: "ہفتہ",
      weeklyIntro: "ہارسٹاڈ کی مشہور دکانوں کی ہفتہ وار رعایتوں کے براہِ راست سرکاری لنکس (ہر پیر کو نئی آفرز)۔",
      localIntro: "مرکز کی انتظامیہ کی جانب سے شامل کردہ مقامی اور موسمی آفرز۔",
      empty: "اس وقت کوئی اضافی مقامی آفر شامل نہیں — اس ہفتے کی تمام آفرز پہلے ٹیب میں دیکھیں۔",
      openWeeklyBtn: "اس ہفتے کی آفرز کھولیں ↗",
      mapBtn: "📍 گوگل میپس ↗",
      linkBtn: "🔗 آفر کھولیں ↗",
      catAll: "تمام دکانیں",
      catGro: "گروسری",
      catHome: "گھریلو سامان",
      catTech: "الیکٹرانکس",
      endsIn: (d) => d <= 0 ? "⏳ آج آخری دن!" : (d === 1 ? "⏳ کل ختم ہو رہی ہے" : `⏳ ${d} دن باقی`)
    },
    fa: {
      iconLabel: "تخفیف‌های هارستاد",
      alertLabel: "تخفیف‌های جدید این هفته در هارستاد",
      modalTitle: "تخفیف‌ها و مجله‌های هفتگی هارستاد",
      tabWeekly: "📰 مجله‌های این هفته",
      tabLocal: "⭐ تخفیف‌های محلی و ویژه",
      weekPrefix: "هفته",
      weeklyIntro: "لینک‌های رسمی و مستقیم مجله‌های تخفیف این هفته فروشگاه‌های هارستاد (هر دوشنبه تازه‌سازی می‌شود).",
      localIntro: "تخفیف‌های ویژه و محلی هارستاد که توسط هیئت مدیره مرکز افزوده می‌شود (مانند Kamils AS).",
      empty: "اکنون تخفیف محلی جداگانه‌ای ثبت نشده — همه تخفیف‌های این هفته را در تب نخست ببینید.",
      openWeeklyBtn: "باز کردن تخفیف هفته ↗",
      mapBtn: "📍 گوگل مپس ↗",
      linkBtn: "🔗 باز کردن لینک ↗",
      catAll: "همه فروشگاه‌ها",
      catGro: "مواد غذایی",
      catHome: "لوازم منزل",
      catTech: "الکترونیک",
      endsIn: (d) => d <= 0 ? "⏳ امروز روز آخر است!" : (d === 1 ? "⏳ فردا پایان می‌یابد" : `⏳ ${d} روز باقی مانده`)
    },
    ps: {
      iconLabel: "د هارسټاد تخفیفونه",
      alertLabel: "په هارسټاد کې د دې اونۍ نوي تخفیفونه",
      modalTitle: "د هارسټاد پلورنځیو تخفیفونه او اوونیزې خبرتیاوې",
      tabWeekly: "📰 د دې اونۍ مجلې",
      tabLocal: "⭐ سیمه‌ییز او ځانګړي تخفیفونه",
      weekPrefix: "اونۍ",
      weeklyIntro: "د هارسټاد د مشهورو پلورنځیو د دې اونۍ تخفیفونو رسمي مستقیم لینکونه (هره دوشنبه تازه کېږي).",
      localIntro: "ځانګړي او سیمه‌ییز تخفیفونه چې د مرکز ادارې لخوا ورزیات شوي دي (لکه Kamils AS).",
      empty: "اوس مهال اضافي سیمه‌ییز تخفیف نشته — د دې اونۍ ټول تخفیفونه په لومړۍ برخه کې وګورئ.",
      openWeeklyBtn: "د اونۍ تخفیف پرانیزئ ↗",
      mapBtn: "📍 ګوګل نقشه ↗",
      linkBtn: "🔗 تخفیف پرانیزئ ↗",
      catAll: "ټول پلورنځي",
      catGro: "خوراکي توکي",
      catHome: "د کور سامان",
      catTech: "برېښنایي توکي",
      endsIn: (d) => d <= 0 ? "⏳ نن وروستۍ ورځ ده!" : (d === 1 ? "⏳ سبا پای ته رسېږي" : `⏳ ${d} ورځې پاتې دي`)
    },
    so: {
      iconLabel: "Qiimo-dhimis",
      alertLabel: "Qiimo-dhimiska toddobaadkan ee Harstad",
      modalTitle: "Qiimo-dhimista Dukaamada Harstad",
      tabWeekly: "📰 Wargeysyada Toddobaadkan",
      tabLocal: "⭐ Qiimo-dhimis Gaar ah",
      weekPrefix: "Usbuuca",
      weeklyIntro: "Xiriiriyayaal rasmi ah oo toos u furaya qiimo-dhimiska toddobaadkan ee dukaamada Harstad (Isniin kasta).",
      localIntro: "Qiimo-dhimis maxalli ah oo uu soo geliyay guddiga xarunta.",
      empty: "Hadda ma jiraan qiimo-dhimis maxalli ah — ka eeg qaybta «Wargeysyada Toddobaadkan».",
      openWeeklyBtn: "Fur qiimo-dhimiska ↗",
      mapBtn: "📍 Google Maps ↗",
      linkBtn: "🔗 Fur ↗",
      catAll: "Dhammaan dukaamada",
      catGro: "Raashinka",
      catHome: "Guriga",
      catTech: "Elektroonigga",
      endsIn: (d) => d <= 0 ? "⏳ Maalinta ugu dambaysa!" : (d === 1 ? "⏳ Berri ayay dhammaanaysaa" : `⏳ ${d} maalmood ayaa haray`)
    },
    tr: {
      iconLabel: "Harstad Fırsatları",
      alertLabel: "Harstad'da bu haftanın yeni indirimleri",
      modalTitle: "Harstad Haftalık İndirim & Fırsatlar",
      tabWeekly: "📰 Bu Haftanın Katalogları",
      tabLocal: "⭐ Yerel & Özel Fırsatlar",
      weekPrefix: "Hafta",
      weeklyIntro: "Harstad'daki mağazaların her Pazartesi yenilenen haftalık indirim kataloglarına doğrudan resmî bağlantılar.",
      localIntro: "Merkez yönetimi tarafından eklenen yerel ve dönemsel özel indirimler.",
      empty: "Şu anda eklenmiş yerel fırsat yok — tüm haftalık kataloglar için ilk sekmeye bakın.",
      openWeeklyBtn: "Haftalık Fırsatları Aç ↗",
      mapBtn: "📍 Google Maps ↗",
      linkBtn: "🔗 Fırsatı Aç ↗",
      catAll: "Tüm Mağazalar",
      catGro: "Market",
      catHome: "Ev & Yaşam",
      catTech: "Elektronik",
      endsIn: (d) => d <= 0 ? "⏳ Bugün son gün!" : (d === 1 ? "⏳ Yarın sona eriyor" : `⏳ ${d} gün kaldı`)
    },
    ku: {
      iconLabel: "Daxistinên Harstad",
      alertLabel: "Daxistinên vê hefteyê li Harstad",
      modalTitle: "Daxistinên Heftane yên Harstad",
      tabWeekly: "📰 Katalogên Vê Hefteyê",
      tabLocal: "⭐ Daxistinên Herêmî",
      weekPrefix: "Hefte",
      weeklyIntro: "Girêdanên fermî yên katalogên daxistinan ên vê hefteyê li firoşgehên Harstadê (her Duşemê nû dibin).",
      localIntro: "Daxistinên taybet ên ku ji aliyê rêveberiya navendê ve hatine zêdekirin.",
      empty: "Niha daxistineke herêmî ya zêde tune ye — katalogên heftane di beşa yekem de bibîne.",
      openWeeklyBtn: "Daxistinan Veke ↗",
      mapBtn: "📍 Google Maps ↗",
      linkBtn: "🔗 Pêşniyarê Veke ↗",
      catAll: "Hemû Firoşgeh",
      catGro: "Market",
      catHome: "Mal û Jiyan",
      catTech: "Elektronîk",
      endsIn: (d) => d <= 0 ? "⏳ Îro roja dawî ye!" : (d === 1 ? "⏳ Sibê diqede" : `⏳ ${d} roj man`)
    }
  };

  const WEEKLY_DEAL_STORES = [
    {
      id: "wk_etilbudsavis", name: "eTilbudsavis — Harstad", cat: "all", icon: "📲",
      url: "https://etilbudsavis.no/",
      desc: {
        nb: "Samler ukens kundeaviser fra alle store kjeder i Harstad og Norge på ett sted.",
        en: "All weekly store flyers across Harstad and Norway gathered in one place.",
        ar: "تطبيق ومنصة شاملة تجمع نشرات العروض الأسبوعية لجميع متاجر هارستاد والنرويج في مكان واحد.",
        ur: "ہارسٹاڈ اور ناروے کی تمام بڑی دکانوں کے ہفتہ وار اشتہارات ایک جگہ۔",
        fa: "مجله‌های تخفیف هفتگی همه فروشگاه‌های هارستاد و ناروی در یک جا.",
        ps: "د هارسټاد او ناروې د ټولو لویو پلورنځیو اوونیز تخفیفونه په یو ځای کې.",
        so: "Hal meel ka hel dhammaan wargeysyada qiimo-dhimiska Harstad iyo Norway.",
        tr: "Harstad ve Norveç'teki tüm büyük mağazaların haftalık broşürleri tek yerde.",
        ku: "Hemû katalogên heftane yên firoşgehên Harstad û Norwêcê li yek cihî."
      }
    },
    {
      id: "wk_mattilbud", name: "Mattilbud — Dagligvare", cat: "all", icon: "🛒",
      url: "https://mattilbud.no/",
      desc: {
        nb: "Sammenlign ukens mattilbud på tvers av REMA 1000, KIWI, Extra, Coop og Joker.",
        en: "Compare this week's grocery deals across REMA 1000, KIWI, Extra, Coop, and Joker.",
        ar: "مقارنة سريعة لأفضل عروض المواد الغذائية هذا الأسبوع بين REMA 1000 وKIWI وExtra وCoop وJoker.",
        ur: "REMA 1000، KIWI، Extra اور Coop کی ہفتہ وار گروسری قیمتوں کا موازنہ کریں۔",
        fa: "مقایسه سریع تخفیف‌های مواد غذایی این هفته بین REMA 1000، KIWI، Extra و Coop.",
        ps: "د REMA 1000، KIWI، Extra او Coop د دې اونۍ خوراکي بیو چټک پرتله.",
        so: "Isbarbardhig qiimo-dhimiska raashinka ee REMA 1000, KIWI, Extra iyo Coop.",
        tr: "REMA 1000, KIWI, Extra, Coop ve Joker haftalık gıda indirimlerini karşılaştırın.",
        ku: "Daxistinên xwarinê yên REMA 1000, KIWI, Extra û Coop bi hev re berawird bike."
      }
    },
    {
      id: "wk_rema", name: "REMA 1000", cat: "gro", icon: "🔵",
      url: "https://www.rema.no/kampanjer/",
      desc: {
        nb: "Ukens kundeavis og lave priser hos REMA 1000 i Harstad (bl.a. sentrum, Kanebogen og Seljestad).",
        en: "This week's circular and everyday offers at REMA 1000 branches in Harstad.",
        ar: "نشرة عروض هذا الأسبوع في فروع REMA 1000 بمدينة هارستاد (المركز وكانبوغن وغيرها).",
        ur: "ہارسٹاڈ میں REMA 1000 کی اس ہفتے کی رعایتیں۔",
        fa: "تخفیف‌های این هفته فروشگاه‌های REMA 1000 در هارستاد.",
        ps: "په هارسټاد کې د REMA 1000 د دې اونۍ تخفیفونه.",
        so: "Qiimo-dhimiska toddobaadkan ee REMA 1000 Harstad.",
        tr: "Harstad REMA 1000 şubelerinin bu haftaki indirim kataloğu.",
        ku: "Kataloga daxistinan a vê hefteyê ya REMA 1000 li Harstad."
      }
    },
    {
      id: "wk_kiwi", name: "KIWI", cat: "gro", icon: "🟢",
      url: "https://kiwi.no/kundeavis",
      desc: {
        nb: "Ukens tilbud, frukt & grønt og Trumf-fordeler hos KIWI i Harstad.",
        en: "Weekly deals, fresh produce, and Trumf savings at KIWI in Harstad.",
        ar: "عروض الأسبوع والخضار والفواكه الطازجة ومزايا Trumf في متاجر KIWI بهارستاد.",
        ur: "ہارسٹاڈ میں KIWI کے ہفتہ وار پھل، سبزیاں اور آفرز۔",
        fa: "تخفیف‌های هفته و میوه و سبزیجات تازه در KIWI هارستاد.",
        ps: "په هارسټاد کې د KIWI اوونیز تخفیفونه او تازه مېوې او سبزیجات.",
        so: "Qiimo-dhimiska toddobaadkan iyo khudaarta cusub ee KIWI Harstad.",
        tr: "Harstad KIWI şubelerinde haftalık indirimler ve taze ürünler.",
        ku: "Daxistinên heftane û fêkî û sebzeyên teze li KIWI Harstad."
      }
    },
    {
      id: "wk_extra", name: "Coop Extra", cat: "gro", icon: "🔴",
      url: "https://www.coop.no/extra/tilbud",
      desc: {
        nb: "Ukens kundeavis og medlemskupp hos Extra i Harstad.",
        en: "Weekly flyer and Coop member specials at Extra stores in Harstad.",
        ar: "نشرة هذا الأسبوع وعروض أعضاء Coop في فروع Coop Extra بهارستاد.",
        ur: "ہارسٹاڈ میں Coop Extra کے ہفتہ وار ممبر آفرز۔",
        fa: "مجله تخفیف این هفته در شعبات Coop Extra هارستاد.",
        ps: "په هارسټاد کې د Coop Extra د دې اونۍ تخفیفونه.",
        so: "Qiimo-dhimiska toddobaadkan ee Coop Extra Harstad.",
        tr: "Harstad Coop Extra mağazalarının haftalık broşürü ve üye fırsatları.",
        ku: "Kataloga vê hefteyê ya Coop Extra li Harstad."
      }
    },
    {
      id: "wk_coop", name: "Coop Obs & Coop Prix", cat: "gro", icon: "🛍️",
      url: "https://www.coop.no/kundeavis",
      desc: {
        nb: "Alle ukens kundeaviser fra Coop Obs, Coop Prix og Coop Mega (inkl. familiepakker).",
        en: "Weekly flyers from Coop Obs, Coop Prix, and Coop Mega including family packs.",
        ar: "نشرات الأسبوع من Coop Obs وCoop Prix وCoop Mega بما فيها عروض العبوات العائلية.",
        ur: "Coop Obs اور Coop Prix کی ہفتہ وار فیملی آفرز۔",
        fa: "تخفیف‌های این هفته Coop Obs و Coop Prix و بسته‌های خانوادگی.",
        ps: "د Coop Obs او Coop Prix اوونیز کورني تخفیفونه.",
        so: "Wargeysyada toddobaadkan ee Coop Obs iyo Coop Prix.",
        tr: "Coop Obs, Coop Prix ve Coop Mega haftalık aile paketi fırsatları.",
        ku: "Katalogên heftane yên Coop Obs û Coop Prix."
      }
    },
    {
      id: "wk_joker", name: "Joker", cat: "gro", icon: "🟠",
      url: "https://joker.no/finn-butikk/joker-bysenteret",
      desc: {
        nb: "Ukens tilbud, Joker-kupp og søndagsåpne nærbutikktilbud hos Joker i Harstad.",
        en: "Weekly deals, Joker specials, and convenient local offers at Joker in Harstad.",
        ar: "عروض الأسبوع والتخفيضات المختارة في متاجر Joker بهارستاد (مفيد أيضاً للتسوق أيام الأحد).",
        ur: "ہارسٹاڈ میں Joker اسٹور کی ہفتہ وار رعایتیں اور اتوار کو کھلی دکان کی آفرز۔",
        fa: "تخفیف‌های این هفته فروشگاه Joker در هارستاد (یکشنبه‌ها نیز باز).",
        ps: "په هارسټاد کې د Joker پلورنځي اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska toddobaadkan iyo dalabyada gaarka ah ee Joker Harstad.",
        tr: "Harstad Joker marketlerinde haftalık indirimler ve Pazar günleri açık yerel fırsatlar.",
        ku: "Daxistinên heftane û pêşniyarên taybet li firoşgehên Joker li Harstad."
      }
    },
    {
      id: "wk_europris", name: "Europris", cat: "home", icon: "🏠",
      url: "https://www.europris.no/kundeavis",
      desc: {
        nb: "Ukens kupp på husholdning, rengjøring, kjøkkenutstyr og sesongvarer i Harstad.",
        en: "Weekly bargains on household goods, cleaning supplies, kitchenware, and seasonal items.",
        ar: "عروض الأسبوع على مستلزمات المنزل والمنظفات وأدوات المطبخ واللوازم الموسمية في هارستاد.",
        ur: "گھریلو اشیاء، صفائی اور کچن کے سامان پر ہفتہ وار رعایتیں۔",
        fa: "تخفیف‌های هفته بر لوازم منزل، نظافت و آشپزخانه در Europris هارستاد.",
        ps: "په Europris هارسټاد کې د کور او پخلنځي پر توکو اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska alaabta guriga iyo jikada ee Europris Harstad.",
        tr: "Harstad Europris'te ev, temizlik ve mutfak ürünlerinde haftalık fırsatlar.",
        ku: "Daxistinên heftane yên kelûpelên malê li Europris Harstad."
      }
    },
    {
      id: "wk_elkjop", name: "Elkjøp", cat: "tech", icon: "⚡",
      url: "https://www.elkjop.no/kampanje/ukens-tilbud",
      desc: {
        nb: "Ukens kampanjer på elektronikk, hvitevarer og småelektrisk i Harstad.",
        en: "Weekly deals on electronics, home appliances, and tech in Harstad.",
        ar: "عروض الأسبوع على الإلكترونيات والأجهزة المنزلية والهواتف في Elkjøp بهارستاد.",
        ur: "الیکٹرانکس اور گھریلو آلات پر ہفتہ وار مہمات۔",
        fa: "تخفیف‌های این هفته لوازم برقی و الکترونیکی در Elkjøp هارستاد.",
        ps: "په Elkjøp هارسټاد کې پر برېښنایي وسایلو اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska qalabka korontada iyo elektiroonigga ee Elkjøp.",
        tr: "Elektronik ve beyaz eşyada haftalık Elkjøp kampanyaları.",
        ku: "Kampanyayên heftane yên elektronîk û amûrên malê li Elkjøp."
      }
    },
    {
      id: "wk_bunnpris", name: "Bunnpris", cat: "gro", icon: "🟡",
      url: "https://www.bunnpris.no/butikker/bunnpris-havnegata",
      desc: {
        nb: "Ukens tilbud og søndagsåpne kupp hos Bunnpris i Harstad.",
        en: "This week's grocery offers and deals at Bunnpris branches in Harstad.",
        ar: "عروض الأسبوع والتخفيضات الغذائية في فروع Bunnpris بمدينة هارستاد.",
        ur: "ہارسٹاڈ میں Bunnpris کی اس ہفتے کی گروسری آفرز۔",
        fa: "تخفیف‌های هفتگی مواد غذایی در شعب Bunnpris هارستاد.",
        ps: "په هارسټاد کې د Bunnpris اوونیز خوراکي تخفیفونه.",
        so: "Qiimo-dhimiska toddobaadlaha ah ee Bunnpris Harstad.",
        tr: "Harstad Bunnpris şubelerinde haftanın gıda indirimleri.",
        ku: "Daxistinên heftane yên Bunnpris li Harstad."
      }
    },
    {
      id: "wk_coop_mega", name: "Coop Mega", cat: "gro", icon: "🟢",
      url: "https://www.coop.no/coop-mega/kundeavis-fra-coop-mega",
      desc: {
        nb: "Ukens kundeavis og ferskvaretilbud hos Coop Mega i Harstad sentrum (Bertheus).",
        en: "Weekly circular and fresh produce deals at Coop Mega in Harstad city center.",
        ar: "نشرة الأسبوع وعروض المنتجات الطازجة في Coop Mega بوسط مدينة هارستاد.",
        ur: "ہارسٹاڈ سٹی سینٹر میں Coop Mega کی ہفتہ وار رعایتیں۔",
        fa: "مجله تخفیف هفتگی Coop Mega در مرکز شهر هارستاد.",
        ps: "د هارسټاد په مرکز کې د Coop Mega اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska toddobaadlaha ee Coop Mega bartamaha Harstad.",
        tr: "Harstad merkezdeki Coop Mega haftalık broşür ve taze ürün fırsatları.",
        ku: "Kataloga heftane ya Coop Mega li navenda Harstad."
      }
    },
    {
      id: "wk_coop_marked", name: "Coop Marked", cat: "gro", icon: "🔴",
      url: "https://www.coop.no/coop-marked-matkroken/kundeavisen",
      desc: {
        nb: "Ukens tilbud hos Coop Marked-nærbutikkene i Harstad kommune.",
        en: "Weekly local deals at Coop Marked neighborhood stores in Harstad municipality.",
        ar: "عروض الأسبوع في متاجر القرب Coop Marked في بلدية هارستاد.",
        ur: "ہارسٹاڈ میونسپلٹی میں Coop Marked کی ہفتہ وار آفرز۔",
        fa: "تخفیف‌های هفتگی فروشگاه‌های محلی Coop Marked در هارستاد.",
        ps: "په هارسټاد کې د Coop Marked محلي پلورنځیو اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska dukaamada xaafadda Coop Marked ee Harstad.",
        tr: "Harstad bölgesindeki Coop Marked mağazalarının haftalık fırsatları.",
        ku: "Daxistinên heftane yên Coop Marked li herêma Harstad."
      }
    },
    {
      id: "wk_clas_ohlson", name: "Clas Ohlson", cat: "home", icon: "🔷",
      url: "https://www.clasohlson.com/no/tilbudsavis",
      desc: {
        nb: "Ukens tilbud på hjem, verktøy, kjøkken og elektronikk hos Clas Ohlson på AMFI Kanebogen i Harstad.",
        en: "Weekly offers on home, tools, kitchen, and gadgets at Clas Ohlson (AMFI Kanebogen, Harstad).",
        ar: "عروض الأسبوع على مستلزمات المنزل والأدوات والمطبخ في Clas Ohlson بمجمع AMFI Kanebogen بهارستاد.",
        ur: "ہارسٹاڈ AMFI Kanebogen میں Clas Ohlson پر گھریلو اور الیکٹرانک اشیا کی رعایتیں۔",
        fa: "تخفیف‌های هفتگی لوازم منزل و ابزار در Clas Ohlson هارستاد (AMFI Kanebogen).",
        ps: "په هارسټاد AMFI Kanebogen کې د Clas Ohlson د کور او وسایلو اوونیز تخفیفونه.",
        so: "Qiimo-dhimiska qalabka guriga ee Clas Ohlson (AMFI Kanebogen, Harstad).",
        tr: "Harstad AMFI Kanebogen Clas Ohlson'da ev, el aletleri ve teknoloji fırsatları.",
        ku: "Daxistinên amûrên malê li Clas Ohlson (AMFI Kanebogen, Harstad)."
      }
    },
    {
      id: "wk_spar", name: "EUROSPAR / SPAR", cat: "gro", icon: "🌲",
      url: "https://spar.no/kundeavis",
      desc: {
        nb: "Ukens tilbudsavis fra EUROSPAR Seljestad & SPAR — ferskvare, middagstips og dagligvare.",
        en: "Weekly offers from EUROSPAR Seljestad (Harstad) & SPAR — fresh food and groceries.",
        ar: "النشرة الأسبوعية لمتجر يوروسبار (EUROSPAR Seljestad) في هارستاد — مواد غذائية وطازجة.",
        ur: "یورو اسپار (EUROSPAR) ہارسٹاڈ کے ہفتہ وار کھانے پینے کے نرخ اور آفرز۔",
        fa: "تخفیف‌های هفتگی EUROSPAR هارستاد — مواد غذایی و تازه‌خوری.",
        ps: "د هارسټاد EUROSPAR اونیز تخفیفونه — خوراکي توکي.",
        so: "Qiimo-dhimista toddobaadlaha ah ee EUROSPAR Seljestad (Harstad).",
        tr: "EUROSPAR Seljestad (Harstad) haftalık market ve taze gıda indirimleri.",
        ku: "Daxistinên heftane yên EUROSPAR Seljestad (Harstad)."
      }
    }
  ];

  const DEALS_EXTRA_I18N = {
    nb: { searchPh: "🔎 Søk etter butikk eller tilbud...", aggHead: "⭐ Samleplattformer for alle kundeaviser", storesHead: "🏪 Butikkjeder i Harstad", favFilter: "⭐ Favoritter", pinStore: "Fest som favoritt", unpinStore: "Fjern favoritt", noMatch: "Ingen butikker eller tilbud matcher søket ditt.", urgentTag: "🔥 Haster" },
    en: { searchPh: "🔎 Search stores or deals...", aggHead: "⭐ All-in-One Weekly Flyer Platforms", storesHead: "🏪 Harstad Store Chains", favFilter: "⭐ Favorites", pinStore: "Pin favorite store", unpinStore: "Remove favorite", noMatch: "No stores or deals match your filter.", urgentTag: "🔥 Ending soon" },
    ar: { searchPh: "🔎 ابحث عن متجر أو عرض في هارستاد...", aggHead: "⭐ منصّات مقارنة جميع نشرات العروض الأسبوعية", storesHead: "🏪 سلاسل المتاجر في هارستاد", favFilter: "⭐ المفضّلة", pinStore: "تثبيت في المفضلة", unpinStore: "إزالة من المفضلة", noMatch: "لا توجد متاجر أو عروض مطابقة لبحثك.", urgentTag: "🔥 ينتهي قريباً" },
    so: { searchPh: "🔎 Raadi dukaan ama qiimo-dhimis...", aggHead: "⭐ Goobaha Isku-darka Qiimo-dhimiska", storesHead: "🏪 Dukaamada Harstad", favFilter: "⭐ La jecel yahay", pinStore: "Ku dar kuwa la jecel yahay", unpinStore: "Ka saar", noMatch: "Wax u dhigma lama helin.", urgentTag: "🔥 Dhammaanaya" },
    tr: { searchPh: "🔎 Mağaza veya indirim ara...", aggHead: "⭐ Tüm Broşürleri Karşılaştıran Platformlar", storesHead: "🏪 Harstad Mağaza Zincirleri", favFilter: "⭐ Favoriler", pinStore: "Favorilere ekle", unpinStore: "Favorilerden çıkar", noMatch: "Aramanızla eşleşen mağaza veya fırsat yok.", urgentTag: "🔥 Bitmek üzere" },
    ku: { searchPh: "🔎 Li firoşgeh an daxistinê bigere...", aggHead: "⭐ Platformên Berawirdkirina Hemû Katalogan", storesHead: "🏪 Zincîreyên Firoşgehan li Harstad", favFilter: "⭐ Bijarte", pinStore: "Li bijartiyan zêde bike", unpinStore: "Ji bijartiyan rake", noMatch: "Tu encam nehat dîtin.", urgentTag: "🔥 Zû diqede" },
    ur: { searchPh: "🔎 اسٹور یا رعایت تلاش کریں...", aggHead: "⭐ تمام ہفتہ وار اشتہارات کے جامع پلیٹ فارمز", storesHead: "🏪 ہارسٹاڈ کے بڑے اسٹورز", favFilter: "⭐ پسندیدہ", pinStore: "پسندیدہ میں شامل کریں", unpinStore: "پسندیدہ سے ہٹائیں", noMatch: "کوئی مماثل اسٹور یا آفر نہیں ملی۔", urgentTag: "🔥 جلد ختم" },
    fa: { searchPh: "🔎 جستجوی فروشگاه یا تخفیف...", aggHead: "⭐ پلتفرم‌های جامع مقایسه همه تخفیف‌ها", storesHead: "🏪 فروشگاه‌های زنجیره‌ای هارستاد", favFilter: "⭐ برگزیده‌ها", pinStore: "افزودن به برگزیده‌ها", unpinStore: "حذف از برگزیده‌ها", noMatch: "موردی مطابق جستجوی شما یافت نشد.", urgentTag: "🔥 رو به پایان" },
    ps: { searchPh: "🔎 پلورنځی یا تخفیف ولټوئ...", aggHead: "⭐ د ټولو اوونیزو تخفیفونو جامع پلیټفارمونه", storesHead: "🏪 د هارسټاد لوی پلورنځي", favFilter: "⭐ خوښ شوي", pinStore: "په خوښ شویو کې ثبت کړئ", unpinStore: "لرې کړئ", noMatch: "ستاسو له لټون سره سم څه ونه موندل شول.", urgentTag: "🔥 ژر پای ته رسېږي" }
  };

  const FUEL_UI = {
    nb: {
      pillLbl: "Harstad",
      pillD: "Diesel",
      pillP: "Bensin 95",
      modalTitle: "⛽ Drivstoffpriser i Harstad",
      tabDiesel: "🛢️ Diesel",
      tabPetrol: "⛽ Bensin 95",
      lowest: "Lavest",
      spread: "Forskjell",
      highest: "Høyest",
      cheapestTag: "⭐ Billigst nå",
      updateBtn: "Oppdater",
      pricePh: "kr/L",
      mapBtn: "📍 Kart ↗",
      intro: "Gratis fellesskapstjeneste for Harstad – oppdater prisen du ser ved pumpen med ett klikk (synkroniseres automatisk via Firebase uten kostnad).",
      appBtn: "📱 Åpne DrivstoffAppen ↗",
      updatedOk: "✅ Prisen er oppdatert for alle i Harstad!",
      errRange: "⚠️ Oppgi en gyldig pris mellom 12 og 45 kr/L.",
      errCooldown: "⏳ Vent 30 sekunder før du oppdaterer samme stasjon på nytt.",
      justNow: "Akkurat nå",
      minsAgo: (m) => `${m} min siden`,
      hoursAgo: (h) => `${h} t siden`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)}d+ siden (kan være utdatert)`
    },
    en: {
      pillLbl: "Harstad",
      pillD: "Diesel",
      pillP: "Petrol 95",
      modalTitle: "⛽ Harstad Fuel Prices",
      tabDiesel: "🛢️ Diesel",
      tabPetrol: "⛽ Petrol 95",
      lowest: "Lowest",
      spread: "Spread",
      highest: "Highest",
      cheapestTag: "⭐ Cheapest now",
      updateBtn: "Update",
      pricePh: "NOK/L",
      mapBtn: "📍 Map ↗",
      intro: "Free community fuel tracker for Harstad — update the pump price you see with one tap (synced live via Firebase at zero cost).",
      appBtn: "📱 Open DrivstoffAppen ↗",
      updatedOk: "✅ Price updated live for Harstad!",
      errRange: "⚠️ Please enter a valid price between 12 and 45 NOK/L.",
      errCooldown: "⏳ Please wait 30 seconds before updating the same station again.",
      justNow: "Just now",
      minsAgo: (m) => `${m}m ago`,
      hoursAgo: (h) => `${h} hr ago`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)}d+ ago (likely outdated)`
    },
    ar: {
      pillLbl: "وقود هارستاد",
      pillD: "ديزل",
      pillP: "بنزين 95",
      modalTitle: "⛽ أسعار الوقود في هارستاد",
      tabDiesel: "🛢️ ديزل (Diesel)",
      tabPetrol: "⛽ بنزين 95 (Bensin)",
      lowest: "الأقل",
      spread: "الفرق",
      highest: "الأعلى",
      cheapestTag: "⭐ الأرخص حالياً",
      updateBtn: "تحديث السعر",
      pricePh: "السعر",
      mapBtn: "📍 الخريطة ↗",
      intro: "خدمة مجانية 100% لأبناء الجالية في هارستاد — يمكن لأي عضو أو مشرف تحديث سعر المحطة التي يمرّ بها بضغطة واحدة (تتزامن فوراً عبر Firebase بدون أي تكلفة).",
      appBtn: "📱 فتح تطبيق DrivstoffAppen ↗",
      updatedOk: "✅ تم تحديث سعر المحطة بنجاح للجميع في هارستاد!",
      errRange: "⚠️ يُرجى إدخال سعر منطقي بين 12 و 45 كرونة للتر.",
      errCooldown: "⏳ يُرجى الانتظار 30 ثانية قبل إعادة تحديث نفس المحطة.",
      justNow: "الآن",
      minsAgo: (m) => `منذ ${m} د`,
      hoursAgo: (h) => h === 1 ? "منذ ساعة" : (h === 2 ? "منذ ساعتين" : `منذ ${h} ساعات`),
      staleTag: (h) => `⚠️ منذ أكثر من ${Math.floor(h / 24)} يوم (قد يكون قديماً)`
    },
    ur: {
      pillLbl: "ہارسٹاڈ ایندھن",
      pillD: "ڈیزل",
      pillP: "پیٹرول 95",
      modalTitle: "⛽ ہارسٹاڈ ایندھن کی قیمتیں",
      tabDiesel: "🛢️ ڈیزل (Diesel)",
      tabPetrol: "⛽ پیٹرول 95",
      lowest: "کم ترین",
      spread: "فرق",
      highest: "زیادہ ترین",
      cheapestTag: "⭐ سب سے سستا",
      updateBtn: "اپ ڈیٹ",
      pricePh: "NOK",
      mapBtn: "📍 نقشہ ↗",
      intro: "ہارسٹاڈ کمیونٹی کے لیے 100% مفت سروس — پمپ پر دیکھی گئی قیمت ایک کلک میں اپ ڈیٹ کریں (Firebase کے ذریعے مفت ہم آہنگی)۔",
      appBtn: "📱 DrivstoffAppen کھولیں ↗",
      updatedOk: "✅ قیمت کامیابی سے اپ ڈیٹ ہو گئی!",
      errRange: "⚠️ 12 سے 45 NOK کے درمیان درست قیمت درج کریں۔",
      errCooldown: "⏳ اسی اسٹیشن کو دوبارہ اپ ڈیٹ کرنے سے پہلے 30 سیکنڈ انتظار کریں۔",
      justNow: "ابھی",
      minsAgo: (m) => `${m} منٹ پہلے`,
      hoursAgo: (h) => `${h} گھنٹے پہلے`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)} دن+ پرانی قیمت`
    },
    fa: {
      pillLbl: "تیل هارستاد",
      pillD: "دیزل",
      pillP: "پطرول 95",
      modalTitle: "⛽ قیمت تیل در هارستاد",
      tabDiesel: "🛢️ دیزل (Diesel)",
      tabPetrol: "⛽ پطرول 95 (Bensin)",
      lowest: "کمترین",
      spread: "تفاوت",
      highest: "بیشترین",
      cheapestTag: "⭐ ارزان‌ترین",
      updateBtn: "به‌روزرسانی",
      pricePh: "NOK",
      mapBtn: "📍 نقشه ↗",
      intro: "خدمت ۱۰۰٪ رایگان برای جامعه هارستاد — قیمتی را که در تانک تیل می‌بینید با یک کلیک به‌روزرسانی کنید (همگام‌سازی رایگان با Firebase).",
      appBtn: "📱 باز کردن DrivstoffAppen ↗",
      updatedOk: "✅ قیمت با موفقیت برای همه در هارستاد به‌روزرسانی شد!",
      errRange: "⚠️ لطفاً قیمت معتبری بین 12 تا 45 کرون وارد کنید.",
      errCooldown: "⏳ لطفاً ۳۰ ثانیه پیش از به‌روزرسانی مجدد همان ایستگاه صبر کنید.",
      justNow: "هم‌اکنون",
      minsAgo: (m) => `${m} دقیقه پیش`,
      hoursAgo: (h) => `${h} ساعت پیش`,
      staleTag: (h) => `⚠️ بیش از ${Math.floor(h / 24)} روز پیش (ممکن است قدیمی باشد)`
    },
    ps: {
      pillLbl: "د هارسټاد تیل",
      pillD: "ډیزل",
      pillP: "پټرول 95",
      modalTitle: "⛽ په هارسټاد کې د تیلو بیې",
      tabDiesel: "🛢️ ډیزل (Diesel)",
      tabPetrol: "⛽ پټرول 95 (Bensin)",
      lowest: "تر ټولو ټیټ",
      spread: "توپیر",
      highest: "تر ټولو لوړ",
      cheapestTag: "⭐ تر ټولو ارزانه",
      updateBtn: "تازه کول",
      pricePh: "NOK",
      mapBtn: "📍 نقشه ↗",
      intro: "د هارسټاد ټولنې لپاره ۱۰۰٪ وړیا خدمت — د تانک بیه په یوه کلیک تازه کړئ (د Firebase له لارې وړیا همغږي).",
      appBtn: "📱 DrivstoffAppen پرانیزئ ↗",
      updatedOk: "✅ بیه په بریالیتوب سره تازه شوه!",
      errRange: "⚠️ مهرباني وکړئ د 12 او 45 کرون ترمنځ سمه بیه ولیکئ.",
      errCooldown: "⏳ مهرباني وکړئ د همدې پمپ بیا تازه کولو دمخه ۳۰ ثانیې صبر وکړئ.",
      justNow: "همدا اوس",
      minsAgo: (m) => `${m} دقیقې مخکې`,
      hoursAgo: (h) => `${h} ساعته مخکې`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)} ورځې+ مخکې (کیدای شي زوړ وي)`
    },
    so: {
      pillLbl: "Shidaalka Harstad",
      pillD: "Diesel",
      pillP: "Bensin 95",
      modalTitle: "⛽ Qiimaha Shidaalka Harstad",
      tabDiesel: "🛢️ Diesel",
      tabPetrol: "⛽ Bensin 95",
      lowest: "Ugu hooseeya",
      spread: "Farqiga",
      highest: "Ugu sarreeya",
      cheapestTag: "⭐ Ugu jaban",
      updateBtn: "Cusboonaysii",
      pricePh: "KR",
      mapBtn: "📍 Khariidad ↗",
      intro: "Adeeg bulsho oo 100% bilaash ah oo loogu talagalay Harstad – hal gujis ku cusboonaysii qiimaha kaalinta (Firebase bilaash ah).",
      appBtn: "📱 Fur DrivstoffAppen ↗",
      updatedOk: "✅ Qiimaha waa la cusboonaysiiyay!",
      errRange: "⚠️ Geli qiimo sax ah oo u dhexeeya 12 ilaa 45 NOK.",
      errCooldown: "⏳ Sug 30 ilbiriqsi ka hor intaadan mar kale cusboonaysiin.",
      justNow: "Hadda",
      minsAgo: (m) => `${m} daqiiqo kahor`,
      hoursAgo: (h) => `${h} saac kahor`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)} maalin+ kahor (waa duugoobi karaa)`
    },
    tr: {
      pillLbl: "Harstad Yakıt",
      pillD: "Dizel",
      pillP: "Benzin 95",
      modalTitle: "⛽ Harstad Akaryakıt Fiyatları",
      tabDiesel: "🛢️ Dizel (Diesel)",
      tabPetrol: "⛽ Benzin 95",
      lowest: "En Düşük",
      spread: "Fark",
      highest: "En Yüksek",
      cheapestTag: "⭐ En Ucuz",
      updateBtn: "Güncelle",
      pricePh: "NOK",
      mapBtn: "📍 Harita ↗",
      intro: "Harstad topluluğu için %100 ücretsiz takip — istasyonda gördüğünüz fiyatı tek tıkla güncelleyin (Firebase ile ücretsiz senkronize edilir).",
      appBtn: "📱 DrivstoffAppen'i Aç ↗",
      updatedOk: "✅ Fiyat Harstad için güncellendi!",
      errRange: "⚠️ Lütfen 12 ile 45 NOK arasında geçerli bir fiyat girin.",
      errCooldown: "⏳ Aynı istasyonu tekrar güncellemeden önce 30 saniye bekleyin.",
      justNow: "Şimdi",
      minsAgo: (m) => `${m} dk önce`,
      hoursAgo: (h) => `${h} sa önce`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)} gün+ önce (güncel olmayabilir)`
    },
    ku: {
      pillLbl: "Şewata Harstad",
      pillD: "Dîzel",
      pillP: "Benzîn 95",
      modalTitle: "⛽ Bihayên Şewatê li Harstad",
      tabDiesel: "🛢️ Dîzel (Diesel)",
      tabPetrol: "⛽ Benzîn 95",
      lowest: "Herî Kêm",
      spread: "Cudahî",
      highest: "Herî Zêde",
      cheapestTag: "⭐ Herî Erzan",
      updateBtn: "Nû bike",
      pricePh: "NOK",
      mapBtn: "📍 Nexşe ↗",
      intro: "Xizmeta civakî ya %100 belaş ji bo Harstad – bihayê îstasyonê bi klîkekê nû bike (bi Firebase belaş tê hevdemkirin).",
      appBtn: "📱 DrivstoffAppen Veke ↗",
      updatedOk: "✅ Biha ji bo Harstad hat nûkirin!",
      errRange: "⚠️ Bihayekî rast di navbera 12 û 45 NOK de binivîse.",
      errCooldown: "⏳ Berî nûkirina heman îstasyonê 30 çirkeyan bisekine.",
      justNow: "Niha",
      minsAgo: (m) => `${m} xulek berê`,
      hoursAgo: (h) => `${h} saet berê`,
      staleTag: (h) => `⚠️ ${Math.floor(h / 24)} roj+ berê (dibe ku kevn be)`
    }
  };

  window.__NKS_MOD_FUEL_DEALS = {
    DEALS_UI, WEEKLY_DEAL_STORES, DEALS_EXTRA_I18N, FUEL_UI,
    shareFuelWhatsApp,
    renderFuelModal,
    renderDealsModal
  };
})();
