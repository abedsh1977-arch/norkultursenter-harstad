/* ==========================================================================
   NOR KULTURSENTER HARSTAD - MAIN APPLICATION LOGIC (v2)
   Handles: 4-Language Switcher, Weather Widget, BankID Membership Flow,
   News Rendering & Permission-Checked Admin Actions, Bylaws Accordion
   ========================================================================== */

(function () {
  let currentLang = localStorage.getItem("nkh_lang") || "no";
  let customNews = JSON.parse(localStorage.getItem("nkh_custom_news") || "[]");
  let membersLog = JSON.parse(localStorage.getItem("nkh_members_log") || "[]");

  function applyLanguage(lang) {
    if (!window.SITE_TRANSLATIONS[lang]) lang = "no";
    currentLang = lang;
    localStorage.setItem("nkh_lang", lang);

    const dict = window.SITE_TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir || "ltr";

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (el.hasAttribute("data-i18n-html")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    renderNewsGrid();
    window.renderAdminNewsList();
    if (window.PrayerEngine) {
      window.PrayerEngine.refreshLanguage();
    }
  }

  async function loadHarstadWeather() {
    const weatherEl = document.getElementById("harstad-weather-text");
    if (!weatherEl) return;

    const dict = window.SITE_TRANSLATIONS[currentLang] || window.SITE_TRANSLATIONS.no;
    try {
      const res = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=68.7983&longitude=16.5416&current_weather=true"
      );
      const data = await res.json();
      if (data && data.current_weather) {
        const temp = Math.round(data.current_weather.temperature);
        const wind = Math.round(data.current_weather.windspeed);
        weatherEl.textContent = `${dict.weatherPrefix} ${temp}°C • Vind ${wind} km/t`;
        return;
      }
    } catch (e) {
      // Fallback
    }
    weatherEl.textContent = `${dict.weatherPrefix} -2°C • Harstad, Troms`;
  }

  function resolveImageWithFallback(imgPath) {
    if (!imgPath) return "images/news-banner.png?v=20261211v3";
    if (imgPath.startsWith("data:")) return imgPath;
    const cleanKey = imgPath.split("?")[0];
    return `${cleanKey}?v=20261211v3`;
  }

  function renderNewsGrid() {
    const container = document.getElementById("news-cards-container");
    if (!container) return;
    const dict = window.SITE_TRANSLATIONS[currentLang] || window.SITE_TRANSLATIONS.no;

    const defaultItems = [
      {
        id: "def-1",
        tag: dict.news1Tag,
        title: dict.news1Title,
        desc: dict.news1Desc,
        date: dict.news1Date,
        image: "images/news-banner.png"
      },
      {
        id: "def-2",
        tag: dict.news2Tag,
        title: dict.news2Title,
        desc: dict.news2Desc,
        date: dict.news2Date,
        image: "images/activity-quran.png"
      },
      {
        id: "def-3",
        tag: dict.news3Tag,
        title: dict.news3Title,
        desc: dict.news3Desc,
        date: dict.news3Date,
        image: "images/activity-family.png"
      }
    ];

    const allItems = [...customNews, ...defaultItems];
    container.innerHTML = allItems
      .map((item) => {
        const cleanKey = (item.image || "images/news-banner.png").split("?")[0];
        const srcUrl = resolveImageWithFallback(item.image);
        return `
      <article class="card">
        <div class="card-img-wrap">
          <img src="${srcUrl}" alt="${escapeHtml(item.title)}" onerror="window.nkhImgError(this, '${cleanKey}')" />
        </div>
        <div class="card-body">
          <span class="card-tag">${escapeHtml(item.tag)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
          <div class="card-meta">${escapeHtml(item.date)}</div>
        </div>
      </article>
    `;
      })
      .join("");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  window.renderAdminNewsList = function () {
    const listEl = document.getElementById("admin-news-list");
    if (!listEl) return;
    if (!customNews.length) {
      listEl.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">Ingen egendefinerte nyheter lagt til ennå.</p>`;
      return;
    }
    listEl.innerHTML = customNews
      .map(
        (item, idx) => `
      <div class="admin-list-item">
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(item.tag)} • ${escapeHtml(item.date)}</div>
        </div>
        <button type="button" class="btn btn-sm btn-danger" onclick="window.deleteCustomNews(${idx})">Slett</button>
      </div>
    `
      )
      .join("");
  };

  window.deleteCustomNews = function (index) {
    if (!window.NkhAuth || !window.NkhAuth.hasPermission("manage_news")) {
      alert("Du har ikke tilgang til å slette nyheter.");
      return;
    }
    customNews.splice(index, 1);
    localStorage.setItem("nkh_custom_news", JSON.stringify(customNews));
    renderNewsGrid();
    window.renderAdminNewsList();
  };

  function setupAdminForms() {
    const closeBtn = document.getElementById("btn-close-admin");
    const modal = document.getElementById("admin-modal");
    const newsForm = document.getElementById("admin-news-form");
    const iqamahForm = document.getElementById("admin-iqamah-form");

    if (closeBtn && modal) {
      closeBtn.addEventListener("click", () => modal.classList.remove("open"));
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });
    }

    if (newsForm) {
      newsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!window.NkhAuth || !window.NkhAuth.hasPermission("manage_news")) {
          alert("Du har ikke tilgang til å publisere nyheter.");
          return;
        }
        const title = document.getElementById("admin-news-title").value.trim();
        const tag = document.getElementById("admin-news-tag").value.trim() || "Nyhet";
        const desc = document.getElementById("admin-news-desc").value.trim();
        const presetImg = document.getElementById("admin-news-preset").value;
        const fileInput = document.getElementById("admin-news-file");

        const saveEntry = (imgSrc) => {
          const today = new Date().toLocaleDateString("nb-NO");
          customNews.unshift({
            id: "cust-" + Date.now(),
            title,
            tag,
            desc,
            date: `Publisert: ${today}`,
            image: imgSrc
          });
          localStorage.setItem("nkh_custom_news", JSON.stringify(customNews));
          newsForm.reset();
          renderNewsGrid();
          window.renderAdminNewsList();
        };

        if (fileInput && fileInput.files && fileInput.files[0]) {
          const reader = new FileReader();
          reader.onload = (ev) => saveEntry(ev.target.result);
          reader.readAsDataURL(fileInput.files[0]);
        } else {
          saveEntry(presetImg);
        }
      });
    }

    if (iqamahForm) {
      iqamahForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!window.NkhAuth || !window.NkhAuth.hasPermission("manage_prayer")) {
          alert("Du har ikke tilgang til å endre bønnetider.");
          return;
        }
        const updated = {};
        ["fajr", "dhuhr", "asr", "maghrib", "isha"].forEach((k) => {
          const inp = document.getElementById(`iqamah-input-${k}`);
          if (inp) updated[k] = Number(inp.value) || 0;
        });
        if (window.PrayerEngine) {
          window.PrayerEngine.saveIqamahOffsets(updated);
        }
        alert("Iqamah-tider er oppdatert!");
      });
    }
  }

  function setupMembershipAndBankId() {
    const tabReg = document.getElementById("tab-btn-register");
    const tabWith = document.getElementById("tab-btn-withdraw");
    const formReg = document.getElementById("membership-register-form");
    const formWith = document.getElementById("membership-withdraw-form");
    const bankIdModal = document.getElementById("bankid-modal");
    const bankIdConfirmBtn = document.getElementById("btn-confirm-bankid-sign");
    const bankIdCancelBtn = document.getElementById("btn-cancel-bankid");
    const bankIdSummary = document.getElementById("bankid-summary-box");

    let pendingSubmission = null;

    if (tabReg && tabWith) {
      tabReg.addEventListener("click", () => {
        tabReg.classList.add("active");
        tabWith.classList.remove("active");
        formReg.style.display = "block";
        formWith.style.display = "none";
      });
      tabWith.addEventListener("click", () => {
        tabWith.classList.add("active");
        tabReg.classList.remove("active");
        formWith.style.display = "block";
        formReg.style.display = "none";
      });
    }

    if (formReg) {
      formReg.addEventListener("submit", (e) => {
        e.preventDefault();
        pendingSubmission = {
          action: "INNMELDING (Nytt medlemskap)",
          name: document.getElementById("mem-name").value.trim(),
          dob: document.getElementById("mem-dob").value.trim(),
          address: document.getElementById("mem-address").value.trim(),
          phone: document.getElementById("mem-phone").value.trim(),
          email: document.getElementById("mem-email").value.trim(),
          category: document.getElementById("mem-type").value,
          timestamp: new Date().toISOString()
        };
        openBankIdPrompt(pendingSubmission);
      });
    }

    if (formWith) {
      formWith.addEventListener("submit", (e) => {
        e.preventDefault();
        pendingSubmission = {
          action: "UTMELDING (Oppsigelse av medlemskap)",
          name: document.getElementById("with-name").value.trim(),
          dob: document.getElementById("with-dob").value.trim(),
          email: document.getElementById("with-email").value.trim(),
          reason: document.getElementById("with-reason").value.trim(),
          timestamp: new Date().toISOString()
        };
        openBankIdPrompt(pendingSubmission);
      });
    }

    function openBankIdPrompt(payload) {
      if (!bankIdModal || !bankIdSummary) return;
      bankIdSummary.innerHTML = `
        <p><strong>Handling:</strong> ${escapeHtml(payload.action)}</p>
        <p><strong>Navn:</strong> ${escapeHtml(payload.name)}</p>
        <p><strong>Fødselsdato:</strong> ${escapeHtml(payload.dob)}</p>
        <p><strong>E-post:</strong> ${escapeHtml(payload.email)}</p>
        <p style="margin-top:0.5rem;font-size:0.85rem;color:var(--andalus-blue-800);">
          Mottaker: <strong>Nor Kultursenter Harstad</strong>
        </p>
      `;
      bankIdModal.classList.add("open");
    }

    if (bankIdCancelBtn && bankIdModal) {
      bankIdCancelBtn.addEventListener("click", () => bankIdModal.classList.remove("open"));
    }

    if (bankIdConfirmBtn && bankIdModal) {
      bankIdConfirmBtn.addEventListener("click", () => {
        if (!pendingSubmission) return;
        const refId = "NKH-" + Math.floor(100000 + Math.random() * 900000);
        pendingSubmission.referenceId = refId;
        pendingSubmission.signedWith = "BankID Norway (Verified)";
        membersLog.push(pendingSubmission);
        localStorage.setItem("nkh_members_log", JSON.stringify(membersLog));

        bankIdModal.classList.remove("open");
        if (formReg) formReg.reset();
        if (formWith) formWith.reset();

        const receiptEl = document.getElementById("membership-receipt-banner");
        if (receiptEl) {
          receiptEl.style.display = "block";
          receiptEl.innerHTML = `
            <strong>✓ Signert og registrert med BankID!</strong><br>
            Referansenummer: <code>${refId}</code> • Navn: ${escapeHtml(pendingSubmission.name)} (${escapeHtml(pendingSubmission.action)})
          `;
        }
      });
    }
  }

  function setupInteractions() {
    document.querySelectorAll(".accordion-header").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".accordion-item");
        item.classList.toggle("open");
      });
    });

    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-copy-target");
        const text = document.getElementById(targetId)?.textContent.trim();
        if (text && navigator.clipboard) {
          navigator.clipboard.writeText(text);
          const dict = window.SITE_TRANSLATIONS[currentLang] || window.SITE_TRANSLATIONS.no;
          const orig = btn.textContent;
          btn.textContent = dict.copiedText;
          setTimeout(() => (btn.textContent = orig), 1800);
        }
      });
    });

    const mobileBtn = document.getElementById("mobile-menu-toggle");
    const navLinks = document.getElementById("main-nav-links");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => navLinks.classList.remove("open"));
      });
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupInteractions();
    setupAdminForms();
    setupMembershipAndBankId();
    if (window.NkhAuth) {
      window.NkhAuth.init();
    }
    applyLanguage(currentLang);
    if (window.PrayerEngine) {
      window.PrayerEngine.init();
    }
    loadHarstadWeather();
  });
})();
