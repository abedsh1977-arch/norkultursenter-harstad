/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY FUEL PRICES & LOCAL DEALS MODULE (v12.37)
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
              const logoSrc = U.safeMediaUrl(st.image || "") || DEAL_IMAGE_MAP[st.id] || "images/deals/deal-local-default.webp?v=12.37";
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
        const bannerSrc = U.safeMediaUrl(st.image || "") || DEAL_IMAGE_MAP[st.id] || "images/deals/deal-local-default.webp?v=12.37";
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
        const localImg = U.safeMediaUrl(d.image || "") || "images/deals/deal-local-default.webp?v=12.37";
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


  window.__NKS_MOD_FUEL_DEALS = {
    shareFuelWhatsApp,
    renderFuelModal,
    renderDealsModal
  };
})();
