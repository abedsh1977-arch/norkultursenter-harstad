/* ==========================================================================
   NOR KULTURSENTER — AUTH, DATA STORE, UTILS & 7-LANGUAGE ADMIN (v10)
   - Bulletproof #admin-lock-btn + Ctrl+Shift+A (Role-Based Access Control)
   - 7-Language Admin Interface + Auto-Translate across nb, en, ar, ur, so, tr, ku
   - News/Activities Create & Edit, Multiple Inline Photos, PDF, Top-Left Watermark
   - News Ticker with Start/End Duration & 7-Language Auto-Sync
   - Quran School & Knight of the Month ("فارس الشهر") Manager
   - Photo (6 Categories) & Video Gallery Manager
   - Members Registry: Search, Excel/CSV Import/Export, Print, Under-15 Report
   - Bulk SMS by Group (+47 Normalization + Gateway Ready)
   - Board of Directors (with Qualifications/Bio), Donations (Vipps/Bank/QR), Constants
   ========================================================================== */
(function () {
  window.__NKS_VER_AUTH = "12.71";
  const LANGS = ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"];
  const RTL_LANGS = new Set(["ar", "ur", "fa", "ps"]);
  function isRtlCode(l) { return RTL_LANGS.has(l); }

  const STORAGE_KEY = "nks_harstad_v10_store";
  const ADMIN_SESSION_KEY = "nks_admin_logged_in";
  const ADMIN_USER_SESSION_KEY = "nks_admin_session_user";
  const ADMIN_LAST_ACTIVE_KEY = "nks_admin_last_active_ts";
  const ADMIN_LOCK_KEY = "nks_admin_login_lock_v1";
  const ADMIN_IDLE_TIMEOUT_MS = 30 * 60 * 1000;
  const ADMIN_MAX_FAILED_ATTEMPTS = 5;
  const ADMIN_LOCKOUT_MS = 5 * 60 * 1000;

  const LOGIN_WRONG_CREDS_9 = {"nb": "Feil brukernavn eller passord.", "en": "Invalid username or password.", "ar": "اسم المستخدم أو كلمة المرور غير صحيحة.", "so": "Magaca ama furaha sirta ahi ma saxna.", "tr": "Hatalı kullanıcı adı veya şifre.", "ku": "Navê bikarhêner an şîfre şaş e.", "ur": "غلط صارف نام یا پاس ورڈ۔", "fa": "نام کاربری یا رمز عبور نادرست است.", "ps": "کارن نوم یا پټنوم ناسم دی."};

  function getLang() {
    return localStorage.getItem("nks_lang") || "nb";
  }

  const NKS_LTR_TOKEN_RE = /(?:https?:\/\/[^\s<>"'\)]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|(?:Strandgata|Skolegata)[\s\u00A0]+\d+[A-Za-z]?(?:[\s\u00A0]+[A-Za-z])?(?:,[\s\u00A0]*\d{4}[\s\u00A0]+Harstad)?|\+\d{1,3}[\s\u00A0-]?\d{2,4}(?:[\s\u00A0-]\d{2,4}){1,3}|\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}\.\d{1,2}\.\d{2,4}\b|\b\d{2,4}(?:[\s\u00A0.]\d{2,5}){1,3}\b|\b\d{1,3}:\d{1,3}(?:[–-]\d{1,3})?\b|±\d+)/g;

  function isolateLtrTokens(str) {
    const raw = String(str == null ? "" : str);
    if (!raw) return "";
    const cleaned = raw.replace(/[\u2066\u2069]/g, "");
    return cleaned.replace(NKS_LTR_TOKEN_RE, (m) => {
      const safeTok = /^\d{2,4}(?:[\s\u00A0]\d{2,5}){1,3}$/.test(m) ? m.replace(/\s+/g, "\u00A0") : m;
      return `\u2066${safeTok}\u2069`;
    });
  }

  function isolateLtrHtml(htmlStr) {
    const s = String(htmlStr == null ? "" : htmlStr);
    if (!s) return "";
    const parts = s.split(/(<[^>]+>)/g);
    let skipDepth = 0;
    return parts.map((seg) => {
      if (!seg) return "";
      if (seg.startsWith("<")) {
        if (/^<(?:bdi|code|pre|script|style|svg)\b/i.test(seg) && !/\/>$/.test(seg)) skipDepth++;
        else if (/^<\/(?:bdi|code|pre|script|style|svg)\b/i.test(seg)) skipDepth = Math.max(0, skipDepth - 1);
        return seg;
      }
      if (skipDepth > 0) return seg;
      const cleaned = seg.replace(/[\u2066\u2069]/g, "");
      return cleaned.replace(NKS_LTR_TOKEN_RE, (m) => {
        const safeTok = /^\d{2,4}(?:[\s\u00A0]\d{2,5}){1,3}$/.test(m) ? m.replace(/\s+/g, "&nbsp;") : m;
        return `<bdi dir="ltr" class="nks-ltr-iso">\u2066${safeTok}\u2069</bdi>`;
      });
    }).join("");
  }

  function tMain(key) {
    const l = getLang();
    const ov = STORE && STORE.settings && STORE.settings.siteCms && STORE.settings.siteCms.textOverrides && STORE.settings.siteCms.textOverrides.i18n && STORE.settings.siteCms.textOverrides.i18n[key];
    let val = (ov && typeof ov === "object" && ov[l] && String(ov[l]).trim())
      ? String(ov[l])
      : ((window.NKS_I18N && window.NKS_I18N[l] && window.NKS_I18N[l][key]) ||
         (window.NKS_I18N && window.NKS_I18N.nb && window.NKS_I18N.nb[key]) || key);
    if (key === "footerOrgName" || key === "brandName" || key === "footerCopy" || key === "siteTitle") {
      val = String(val)
        .replace(/NOR KULTURSENTER\s*[-–]?\s*HARSTAD/g, "NOR KULTURSENTER")
        .replace(/Nor Kultursenter\s*[-–]?\s*Harstad/g, "Nor Kultursenter")
        .replace(/مركز نور الثقافي\s*[-–ـ]?\s*هارستاد/g, "مركز نور الثقافي")
        .replace(/نور کلچرل سینٹر\s*[-–]?\s*ہارسٹاڈ/g, "نور کلچرل سینٹر")
        .replace(/مرکز فرهنگی نور\s*[-–]?\s*هارستاد/g, "مرکز فرهنگی نور")
        .replace(/د هارسټاډ نور کلتوري مرکز/g, "نور کلتوري مرکز");
    }
    if (isRtlCode(l) && (key === "footerOrgNr" || key === "footerEmail" || key === "footerAddress")) {
      val = isolateLtrTokens(val);
    }
    return val;
  }

  function tAdm(key) {
    const l = getLang();
    const dict = window.__NKS_ADMIN_I18N;
    if (dict) return (dict[l] && dict[l][key]) || (dict.nb && dict.nb[key]) || key;
    if (key === "wrongCreds") return LOGIN_WRONG_CREDS_9[l] || LOGIN_WRONG_CREDS_9.nb;
    return key;
  }

  function pickLang(val, lang) {
    const l = lang || getLang();
    if (val === null || val === undefined) return "";
    if (typeof val === "string") return val;
    if (typeof val === "object") {
      if (val[l] && String(val[l]).trim()) return val[l];
      for (const fallback of ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"]) {
        if (val[fallback] && String(val[fallback]).trim()) return val[fallback];
      }
    }
    return "";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getHarstadTodayISO() {
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Oslo",
        year: "numeric", month: "2-digit", day: "2-digit"
      });
      const parts = {};
      fmt.formatToParts(new Date()).forEach(p => { parts[p.type] = p.value; });
      if (parts.year && parts.month && parts.day) {
        return `${parts.year}-${parts.month}-${parts.day}`;
      }
    } catch {}
    return new Date().toISOString().slice(0, 10);
  }

  function safeMediaUrl(url, fallback) {
    const fb = fallback || "";
    const s = String(url || "").trim();
    if (!s) return fb;
    if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(s)) return s;
    if (/^https?:\/\//i.test(s)) return s;
    if (/^[a-zA-Z0-9._\-\/]+(\?[a-zA-Z0-9._\-=&%]+)?$/.test(s) && !s.includes("..")) return s;
    return fb;
  }

  function sanitizeUrl(url, allowDataPdf) {
    const s = String(url || "").trim();
    if (!s) return "";
    if (/^(?:javascript|vbscript|file):/i.test(s)) return "";
    if (/^(?:https?:\/\/|mailto:|tel:|vipps:)/i.test(s)) return s;
    if (allowDataPdf && /^data:application\/pdf;base64,[A-Za-z0-9+\/=\s]+$/i.test(s)) return s;
    if (/^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+\/=\s]+$/i.test(s)) return s;
    if (/^[a-zA-Z0-9._\-\/]+(\?[a-zA-Z0-9._\-=&%#]+)?$/.test(s) && !s.includes("..")) return s;
    return "";
  }

  function sanitizeVideoEmbedUrl(url) {
    const s = String(url || "").trim();
    if (!s) return "";
    if (/^https:\/\/(?:www\.)?(?:youtube\.com\/embed\/|youtube-nocookie\.com\/embed\/|player\.vimeo\.com\/video\/)[A-Za-z0-9_\-/?=&.%]+$/i.test(s)) return s;
    if (/^https?:\/\/[A-Za-z0-9._\-\/]+\.mp4(?:\?[A-Za-z0-9._\-=&%]+)?$/i.test(s)) return s;
    if (/^[a-zA-Z0-9._\-\/]+\.mp4(?:\?[a-zA-Z0-9._\-=&%]+)?$/i.test(s) && !s.includes("..")) return s;
    return "";
  }

  function sanitizeHtml(htmlStr) {
    const raw = String(htmlStr || "");
    if (!raw) return "";
    if (typeof DOMParser === "undefined") {
      return escapeHtml(raw);
    }
    try {
      const doc = new DOMParser().parseFromString(raw, "text/html");
      const ALLOWED_TAGS = new Set([
        "DIV", "P", "BR", "STRONG", "B", "EM", "I", "U", "SMALL", "SPAN", "BDI",
        "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "BLOCKQUOTE",
        "HR", "A", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD"
      ]);
      const ALLOWED_ATTRS = new Set(["dir", "class", "href", "target", "rel", "colspan", "rowspan"]);
      const walk = (node) => {
        const children = Array.from(node.childNodes);
        for (const child of children) {
          if (child.nodeType === 1) {
            const tag = child.tagName.toUpperCase();
            if (!ALLOWED_TAGS.has(tag)) {
              if (tag === "SCRIPT" || tag === "STYLE" || tag === "IFRAME" || tag === "OBJECT" || tag === "EMBED" || tag === "FORM") {
                child.remove();
              } else {
                const txt = doc.createTextNode(child.textContent || "");
                child.replaceWith(txt);
              }
              continue;
            }
            for (const attr of Array.from(child.attributes)) {
              const an = attr.name.toLowerCase();
              const av = attr.value || "";
              if (!ALLOWED_ATTRS.has(an) || an.startsWith("on")) {
                child.removeAttribute(attr.name);
                continue;
              }
              if (an === "href") {
                const cleanHref = sanitizeUrl(av, false);
                if (!cleanHref) child.removeAttribute("href");
                else child.setAttribute("href", cleanHref);
              } else if (an === "style") {
                if (/expression\s*\(|javascript:|vbscript:|url\s*\(/i.test(av)) {
                  child.removeAttribute("style");
                }
              }
            }
            if (tag === "A" && child.getAttribute("href")) {
              child.setAttribute("rel", "noopener noreferrer");
            }
            walk(child);
          } else if (child.nodeType === 8) {
            child.remove();
          }
        }
      };
      walk(doc.body);
      return doc.body.innerHTML;
    } catch {
      return escapeHtml(raw);
    }
  }

  function sanitizePublicSettings(settingsObj) {
    const clone = JSON.parse(JSON.stringify(settingsObj || {}));
    // Strictly remove admin credentials, API secrets, private webhooks, and internal admin emails before public export
    delete clone.adminUsers;
    delete clone.adminActivityLog;
    delete clone.publicationsAuditLog;
    delete clone.smsApiKey;
    delete clone.smsApiSecret;
    delete clone.smsToken;
    delete clone.smsPassword;
    delete clone.vippsClientSecret;
    delete clone.vippsSubscriptionKey;
    delete clone.bankIdClientSecret;
    if (clone.contactEmails && typeof clone.contactEmails === "object") {
      const ce = { ...clone.contactEmails, webhookUrl: "" };
      const safeFallbacks = {
        general: "post@norkultursenter.no",
        membership: "medlem@norkultursenter.no",
        suggestions: "styre@norkultursenter.no",
        help: "sosialt@norkultursenter.no",
        noreply: "noreply@norkultursenter.no"
      };
      Object.keys(safeFallbacks).forEach(k => {
        if (typeof ce[k] === "string" && String(ce[k] || "").trim().toLowerCase() === ("med" + "ia@norkultursenter.no")) {
          ce[k] = safeFallbacks[k];
        }
      });
      clone.contactEmails = ce;
    }
    return clone;
  }

  function sanitizeCsvCell(val) {
    let s = String(val === null || val === undefined ? "" : val);
    // Prevent Excel/Calc CSV Formula Injection (=, @, tab, CR, or +/- formula not looking like a Norwegian phone)
    if (/^[=@\t\r]/.test(s) || (/^[+-]/.test(s) && !/^\+\d[\d\s\-]{6,}$/.test(s.trim()))) {
      s = "'" + s;
    }
    return `"${s.replace(/"/g, '""')}"`;
  }

  function isSafeHttpsUrl(url) {
    const s = String(url || "").trim();
    return /^https:\/\/[^\s"'<>]+$/i.test(s);
  }



  function buildDefaultCommunitySection() {
    const i18n = window.NKS_I18N || {};
    function mapKey(k) {
      const o = {};
      LANGS.forEach(l => { o[l] = (i18n[l] && i18n[l][k]) || (i18n.nb && i18n.nb[k]) || ""; });
      return o;
    }
    return {
      title: mapKey("pillarsTitle"),
      subtitle: mapKey("pillarsSub"),
      pillars: [
        {
          id: "p1", visible: true, icon: "images/icon-mosque.png", goldTop: false, modalTarget: "modal-about",
          title: mapKey("pillar1Title"), desc: mapKey("pillar1Desc"), btnLabel: mapKey("pillar1Btn")
        },
        {
          id: "p2", visible: true, icon: "images/icon-about.png", goldTop: false, modalTarget: "modal-board",
          title: mapKey("pillar2Title"), desc: mapKey("pillar2Desc"), btnLabel: mapKey("pillar2Btn")
        },
        {
          id: "p3", visible: true, icon: "images/icon-quran-book.png", goldTop: true, modalTarget: "modal-quran-school",
          title: mapKey("pillar3Title"), desc: mapKey("pillar3Desc"), btnLabel: mapKey("pillar3Btn")
        }
      ]
    };
  }

  function buildDefaultVisibility() {
    return {
      ticker: true,
      currency: true,
      fuelPrices: true,
      prayerCard: true,
      prayerClock: true,
      prayerHolidayBar: true,
      prayerWeather: true,
      prayerMonthlyBtn: true,
      prayerRamadanBtn: true,
      prayerAdhan: true,
      prayerAdhanFajrDedicated: true,
      prayerPostAdhanDua: true,
      prayerAstrolabeHeader: true,
      astronomyTools: true,
      andalusEmblem: true,
      mosqueTvMode: true,
      autoCivicThemes: true,
      heroCarousel: true,
      wisdom: true,
      quickIcons: true,
      pillars: true,
      news: true,
      greetings: true,
      showBuiltinWisdom: true,
      donationCampaigns: true,
      donationRecurring: true,
      encyclopediaNorthNorway: true,
      encyclopediaFoundations: true,
      encyclopediaDialogue: true,
      encyclopediaSciMiracles: true,
      encyclopediaLangMiracles: true,
      quranKnight: true,
      quranKnightArchive: true,
      quranSchedule: true,
      quranSyllabus: true,
      guideEnterIslam: true,
      guideWudu: true,
      guidePrayer: true,
      dealsAlert: true,
      dealsWeekly: true,
      whatsappShare: true,
      footerLegal: true,
      annualArchive: true,
      boardCommittees: true,
      installApp: true,
      themeToggle: true,
      hiddenWeeklyStores: [],
      hiddenFuelStations: [],
      autoGalleryNews: true,
      prayers: {
        fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true, jumuah: true, iqamah: true
      },
      holidays: {
        norway: true, school: true, islamic: true, hiddenKeys: []
      },
      services: {
        membership: true, donate: true, bylaws: true, mosque: true, gallery: true,
        quranReader: true, quranSchool: true, board: true, about: true,
        encyclopedia: true, deals: true, harstadGuide: true, janazah: true, zakat: true, contact: true, privacy: true, sitemap: true
      },
      harstadTabs: {
        services: true, newcomer: true, rights: true, kids: true, leisure: true, halal: true, arctic: true, transport: true, preparedness: true
      },
      mosqueTabs: {
        current: true, vision: true, plan: true
      }
    };
  }

  function mergeBoolMap(defObj, baseObj, ovObj) {
    const out = {};
    const b = baseObj && typeof baseObj === "object" ? baseObj : {};
    const o = ovObj && typeof ovObj === "object" ? ovObj : {};
    const keys = new Set([...Object.keys(defObj || {}), ...Object.keys(b), ...Object.keys(o)]);
    keys.forEach((k) => {
      if (typeof o[k] === "boolean") out[k] = o[k];
      else if (typeof b[k] === "boolean") out[k] = b[k];
      else if (typeof defObj[k] === "boolean") out[k] = defObj[k];
    });
    return out;
  }

  function mergeVisibility(baseVis, overrideVis) {
    const def = buildDefaultVisibility();
    const b = baseVis && typeof baseVis === "object" ? baseVis : {};
    const o = overrideVis && typeof overrideVis === "object" ? overrideVis : {};
    const topBools = {};
    Object.keys(def).forEach((k) => {
      if (typeof def[k] === "boolean") {
        topBools[k] = typeof o[k] === "boolean" ? o[k] : (typeof b[k] === "boolean" ? b[k] : def[k]);
      }
    });
    return {
      ...def,
      ...topBools,
      prayers: mergeBoolMap(def.prayers, b.prayers, o.prayers),
      holidays: {
        ...mergeBoolMap(def.holidays, b.holidays, o.holidays),
        hiddenKeys: Array.isArray(o.holidays && o.holidays.hiddenKeys)
          ? [...o.holidays.hiddenKeys]
          : (Array.isArray(b.holidays && b.holidays.hiddenKeys) ? [...b.holidays.hiddenKeys] : [])
      },
      hiddenWeeklyStores: Array.isArray(o.hiddenWeeklyStores)
        ? [...o.hiddenWeeklyStores]
        : (Array.isArray(b.hiddenWeeklyStores) ? [...b.hiddenWeeklyStores] : []),
      hiddenFuelStations: Array.isArray(o.hiddenFuelStations)
        ? [...o.hiddenFuelStations]
        : (Array.isArray(b.hiddenFuelStations) ? [...b.hiddenFuelStations] : []),
      services: mergeBoolMap(def.services, b.services, o.services),
      harstadTabs: mergeBoolMap(def.harstadTabs, b.harstadTabs, o.harstadTabs),
      mosqueTabs: mergeBoolMap(def.mosqueTabs, b.mosqueTabs, o.mosqueTabs)
    };
  }

  // Merge default data + published multi-device site-data.js + local browser edits cleanly

  // =========================================================================
  // GALLERY INTEGRITY & AUTO-HEAL (9-Language Built-in Defaults + News Sync)
  // Prevents empty cloud/localStorage overrides from wiping the Photo Album
  // =========================================================================
  const GALLERY_VALID_CATS = ["eid", "ramadan", "quran", "women", "general", "social"];

  const DEFAULT_GALLERY_PHOTOS = [
    {
      id: "gal_def_1",
      category: "general",
      src: "images/mosque-exterior.jpg",
      cleanWatermark: true,
      visible: true,
      caption: {
        nb: "Nor Kultursenter i Harstad – Strandgata 19",
        en: "Nor Kultursenter in Harstad – Strandgata 19",
        ar: "مركز نور الثقافي في هارستاد – Strandgata 19",
        so: "Xarunta Dhaqanka ee Nor Kultursenter, Harstad – Strandgata 19",
        tr: "Harstad Nor Kultursenter – Strandgata 19",
        ku: "Navenda Çandî ya Nor Kultursenter li Harstad – Strandgata 19",
        ur: "نور کلچرل سینٹر – Strandgata 19",
        fa: "مرکز فرهنگی نور در هارستاد – Strandgata 19",
        ps: "په هارسټاد کې د نور کلتوري مرکز – Strandgata 19"
      }
    },
    {
      id: "gal_def_2",
      category: "eid",
      src: "images/greeting-eid.jpg",
      cleanWatermark: true,
      visible: true,
      caption: {
        nb: "Eid-feiring og høytidsfellesskap i Harstad",
        en: "Eid celebration and festive community gathering in Harstad",
        ar: "احتفالات العيد ولقاء الأسر في هارستاد",
        so: "Dabaaldegga Ciidda iyo kulanka qoysaska ee Harstad",
        tr: "Harstad'da Bayram kutlaması ve aile buluşması",
        ku: "Pîrozbahiya Cejnê û civîna malbatan li Harstad",
        ur: "ہارسٹاڈ میں عید کی تقریب اور خاندانی اجتماع",
        fa: "جشن عید و گردهمایی خانواده‌ها در هارستاد",
        ps: "په هارسټاد کې د اختر نمانځنه او د کورنیو غونډه"
      }
    },
    {
      id: "gal_def_3",
      category: "ramadan",
      src: "images/activity-family.jpg",
      cleanWatermark: true,
      visible: true,
      caption: {
        nb: "Ramadan-samlinger, felles iftar og familieaktiviteter",
        en: "Ramadan gatherings, community iftar, and family activities",
        ar: "لقاءات رمضان والإفطار الجماعي والأنشطة الأسرية",
        so: "Kulammada Ramadaanka, afur-wadareedka iyo hawlaha qoyska",
        tr: "Ramazan buluşmaları, toplu iftar ve aile etkinlikleri",
        ku: "Civînên Remezanê, fitara komî û çalakiyên malbatê",
        ur: "رمضان کے اجتماعات، اجتماعی افطار اور خاندانی سرگرمیاں",
        fa: "گردهمایی‌های رمضان، افطار جمعی و فعالیت‌های خانوادگی",
        ps: "د روژې غونډې، ګډ روژه ماتی او کورني فعالیتونه"
      }
    },
    {
      id: "gal_def_4",
      category: "quran",
      src: "images/activity-school.jpg",
      cleanWatermark: true,
      visible: true,
      caption: {
        nb: "Koranskolen og helgeskole for barn og unge",
        en: "Quran school and weekend classes for children and youth",
        ar: "مدرسة القرآن الكريم والمدرسة الأسبوعية للأطفال والناشئة",
        so: "Dugsiga Quraanka iyo fasallada dhammaadka usbuuca ee carruurta",
        tr: "Çocuklar ve gençler için Kur'an okulu ve hafta sonu dersleri",
        ku: "Dibistana Quranê û dersên dawiya hefteyê ji bo zarok û ciwanan",
        ur: "بچوں اور نوجوانوں کے لیے قرآن اسکول اور ویک اینڈ کلاسز",
        fa: "مکتب قرآن و کلاس‌های آخر هفته برای کودکان و نوجوانان",
        ps: "د ماشومانو او ځوانانو لپاره د قرآن مدرسه او د اونۍ پای ټولګي"
      }
    },
    {
      id: "gal_def_5",
      category: "women",
      src: "images/activity-women.jpg",
      cleanWatermark: true,
      visible: true,
      caption: {
        nb: "Kvinneaktiviteter, kurs og sosialt fellesskap",
        en: "Women's activities, workshops, and community fellowship",
        ar: "الأنشطة النسائية واللقاءات التربوية والاجتماعية",
        so: "Hawlaha haweenka, koorsooyinka iyo kulammada bulshada",
        tr: "Kadın etkinlikleri, seminerler ve sosyal dayanışma",
        ku: "Çalakiyên jinan, kurs û civînên civakî",
        ur: "خواتین کی سرگرمیاں، ورکشاپس اور سماجی میل جول",
        fa: "فعالیت‌های بانوان، کارگاه‌ها و همبستگی اجتماعی",
        ps: "د مېرمنو فعالیتونه، کورسونه او ټولنیزې ناستې"
      }
    },
    {
      id: "gal_def_6",
      category: "social",
      src: "images/activity-youth.jpg",
      cleanWatermark: true,
      visible: true,
      caption: {
        nb: "Ungdoms- og sosiale aktiviteter i Harstad",
        en: "Youth and social community activities in Harstad",
        ar: "الأنشطة الشبابية والاجتماعية في هارستاد",
        so: "Hawlaha dhallinyarada iyo bulshada ee Harstad",
        tr: "Harstad'da gençlik ve sosyal topluluk etkinlikleri",
        ku: "Çalakiyên ciwanan û civakî li Harstad",
        ur: "ہارسٹاڈ میں نوجوانوں اور سماجی کمیونٹی کی سرگرمیاں",
        fa: "فعالیت‌های جوانان و برنامه‌های اجتماعی در هارستاد",
        ps: "په هارسټاد کې د ځوانانو او ټولنیز فعالیتونه"
      }
    }
  ];

  function normalizeGalleryCategory(catKey) {
    const k = String(catKey || "").trim().toLowerCase();
    if (GALLERY_VALID_CATS.includes(k)) return k;
    if (/eid|feast|bayram|عيد|عييد|اختر/.test(k)) return "eid";
    if (/ramadan|fast|iftar|رمضان|روژ/.test(k)) return "ramadan";
    if (/quran|koran|school|قرآن|مدرس/.test(k)) return "quran";
    if (/women|kvinne|sister|نساء|بانوان|خواتين|مېرمن/.test(k)) return "women";
    if (/social|sosial|family|youth|aktiv|اجتماع|شباب|أسر/.test(k)) return "social";
    return "general";
  }

  function normalizeGalleryPhotoItem(p, idx) {
    if (!p || typeof p !== "object") return null;
    const rawSrc = String(p.src || p.image || p.url || "").trim();
    if (!rawSrc) return null;
    const capObj = (p.caption && typeof p.caption === "object")
      ? { ...p.caption }
      : { nb: String(p.caption || "Nor Kultursenter") };
    const fallbackCap = capObj.nb || capObj.en || capObj.ar || "Nor Kultursenter";
    LANGS.forEach(l => {
      if (!capObj[l] || !String(capObj[l]).trim()) capObj[l] = fallbackCap;
    });
    return {
      ...p,
      id: p.id || ("g_auto_" + idx),
      category: normalizeGalleryCategory(p.category),
      src: rawSrc,
      visible: p.visible !== false,
      caption: capObj
    };
  }

  function normalizeGalleryVideoItem(v, idx) {
    if (!v || typeof v !== "object") return null;
    const titleObj = (v.title && typeof v.title === "object")
      ? { ...v.title }
      : { nb: String(v.title || "Video") };
    const fallbackTitle = titleObj.nb || titleObj.en || titleObj.ar || "Video";
    LANGS.forEach(l => {
      if (!titleObj[l] || !String(titleObj[l]).trim()) titleObj[l] = fallbackTitle;
    });
    return {
      ...v,
      id: v.id || ("v_auto_" + idx),
      category: normalizeGalleryCategory(v.category),
      url: String(v.url || "").trim(),
      visible: v.visible !== false,
      title: titleObj
    };
  }

  function buildNewsFallbackPhotos(newsList) {
    if (!Array.isArray(newsList)) return [];
    const out = [];
    newsList.forEach((n, idx) => {
      if (!n || !n.image || n.visible === false || n.status === "draft") return;
      const capObj = {};
      const baseTitle = pickLang(n.title, "nb") || "Nor Kultursenter";
      LANGS.forEach(l => {
        const t = (n.title && n.title[l]) ? String(n.title[l]).trim() : baseTitle;
        capObj[l] = n.date ? `${t} (${n.date})` : t;
      });
      out.push({
        id: "gn_" + (n.id || idx),
        sourceNewsId: n.id || ("news_" + idx),
        date: n.date || "",
        category: normalizeGalleryCategory(n.category),
        src: String(n.image).trim(),
        cleanWatermark: n.cleanWatermark !== false,
        visible: n.visible !== false,
        caption: capObj
      });
    });
    return out;
  }

  function mergeGallerySafe(baseGal, overrideGal, newsList, visObj) {
    const b = (baseGal && typeof baseGal === "object") ? baseGal : {};
    const o = (overrideGal && typeof overrideGal === "object") ? overrideGal : {};
    const userClearedPhotos = Boolean(o._userClearedPhotos);
    const userClearedVideos = Boolean(o._userClearedVideos);

    const oPhotos = Array.isArray(o.photos) ? o.photos.map(normalizeGalleryPhotoItem).filter(Boolean) : [];
    const bPhotos = Array.isArray(b.photos) ? b.photos.map(normalizeGalleryPhotoItem).filter(Boolean) : [];
    const defPhotos = DEFAULT_GALLERY_PHOTOS.map(p => JSON.parse(JSON.stringify(p)));

    let photos;
    if (oPhotos.length) {
      photos = oPhotos;
    } else if (userClearedPhotos) {
      photos = [];
    } else if (bPhotos.length) {
      photos = bPhotos;
    } else {
      photos = defPhotos;
    }

    const allowAutoNews = !visObj || visObj.autoGalleryNews !== false;
    if (!userClearedPhotos && allowAutoNews && Array.isArray(newsList) && newsList.length) {
      const existingNewsIds = new Set(photos.map(p => p && p.sourceNewsId).filter(Boolean));
      const existingSrcs = new Set(photos.map(p => p && p.src).filter(Boolean));
      const newsPhotos = buildNewsFallbackPhotos(newsList).filter(np =>
        !existingNewsIds.has(np.sourceNewsId) && !existingSrcs.has(np.src)
      );
      if (newsPhotos.length) {
        photos = [...newsPhotos, ...photos];
      }
    }

    const oVideos = Array.isArray(o.videos) ? o.videos.map(normalizeGalleryVideoItem).filter(Boolean) : [];
    const bVideos = Array.isArray(b.videos) ? b.videos.map(normalizeGalleryVideoItem).filter(Boolean) : [];
    const videos = oVideos.length ? oVideos : (userClearedVideos ? [] : bVideos);

    if (Array.isArray(newsList) && newsList.length) {
      const newsById = new Map(newsList.filter(Boolean).map(n => [n.id, n]));
      const seenNewsPhoto = new Set();
      photos = photos.filter(p => {
        if (!p || !p.src) return false;
        if (p.sourceNewsId) {
          if (seenNewsPhoto.has(p.sourceNewsId)) return false;
          seenNewsPhoto.add(p.sourceNewsId);
          const linked = newsById.get(p.sourceNewsId);
          if (linked && (linked.visible === false || linked.status === "draft")) {
            p.visible = false;
          }
        }
        return true;
      });
    }

    const merged = {
      ...b,
      ...o,
      photos,
      videos
    };
    if (!userClearedPhotos) delete merged._userClearedPhotos;
    if (!userClearedVideos) delete merged._userClearedVideos;
    return merged;
  }

  function restoreDefaultGalleryPhotos() {
    STORE.gallery = STORE.gallery || { photos: [], videos: [] };
    delete STORE.gallery._userClearedPhotos;
    const current = Array.isArray(STORE.gallery.photos)
      ? STORE.gallery.photos.map(normalizeGalleryPhotoItem).filter(Boolean)
      : [];
    const seenIds = new Set(current.map(p => p.id));
    const seenSrcs = new Set(current.map(p => p.src));
    const seenNewsIds = new Set(current.map(p => p.sourceNewsId).filter(Boolean));

    const vis = mergeVisibility(STORE.visibility);
    const additions = [];
    if (vis.autoGalleryNews !== false && Array.isArray(STORE.news)) {
      buildNewsFallbackPhotos(STORE.news).forEach(np => {
        if (!seenNewsIds.has(np.sourceNewsId) && !seenSrcs.has(np.src)) {
          seenNewsIds.add(np.sourceNewsId);
          seenSrcs.add(np.src);
          additions.push(np);
        }
      });
    }
    DEFAULT_GALLERY_PHOTOS.forEach(dp => {
      if (!seenIds.has(dp.id) && !seenSrcs.has(dp.src)) {
        seenIds.add(dp.id);
        seenSrcs.add(dp.src);
        additions.push(JSON.parse(JSON.stringify(dp)));
      }
    });
    STORE.gallery.photos = [...additions, ...current];
    logAdminAction("gallery-restore", `Restored/synced gallery photos (${STORE.gallery.photos.length})`);
    saveStore();
    return STORE.gallery.photos.length;
  }

  function cleanLegacyBuildingText(val) {
    if (typeof val !== "string" || !val) return val;
    try {
      const reArFull = new RegExp("مبنى\\s*«?أبوتي" + "كرغوردن»?", "gi");
      const reArBare = new RegExp("\\(?\\s*«?أبوتي" + "كرغوردن»?(?:\\s*[–—-]\\s*)?\\)?", "gi");
      const reLatParen = new RegExp("\\s*\\(«?apote" + "kerg[åa]rden»?(?:,\\s*)?\\)", "gi");
      const reLatBare = new RegExp("«?apote" + "kerg[åa]rden»?", "gi");
      return val
        .replace(reArFull, "مقر المركز")
        .replace(reArBare, "")
        .replace(reLatParen, "")
        .replace(reLatBare, "Strandgata 19")
        .replace(/\s{2,}/g, " ")
        .trim();
    } catch {
      return val;
    }
  }

  function stripLegacyBuildingNameInStore(obj) {
    if (!obj || typeof obj !== "object") return obj;
    const cleanLangMap = (m) => {
      if (!m || typeof m !== "object") return;
      Object.keys(m).forEach(k => {
        if (typeof m[k] === "string") m[k] = cleanLegacyBuildingText(m[k]);
      });
    };
    if (obj.quranSchool && obj.quranSchool.schedule) cleanLangMap(obj.quranSchool.schedule);
    if (obj.quranSchool && obj.quranSchool.description) cleanLangMap(obj.quranSchool.description);
    if (obj.gallery && Array.isArray(obj.gallery.photos)) {
      obj.gallery.photos.forEach(p => { if (p && p.caption) cleanLangMap(p.caption); });
    }
    if (Array.isArray(obj.news)) {
      obj.news.forEach(n => {
        if (!n) return;
        cleanLangMap(n.title);
        cleanLangMap(n.excerpt);
        cleanLangMap(n.body);
      });
    }
    if (Array.isArray(obj.board)) {
      obj.board.forEach(b => { if (b && b.bio) cleanLangMap(b.bio); });
    }
    if (obj.staticPages) {
      cleanLangMap(obj.staticPages.about);
      cleanLangMap(obj.staticPages.mosque);
    }
    return obj;
  }

  function cleanupGallerySmart() {
    STORE.gallery = STORE.gallery || { photos: [], videos: [] };
    const newsList = Array.isArray(STORE.news) ? STORE.news : [];
    const newsById = new Map(newsList.filter(Boolean).map(n => [n.id, n]));
    const legacyBannerMap = {
      "images/activity-family.png": "images/activity-family.jpg",
      "images/activity-women.png": "images/activity-women.jpg",
      "images/activity-youth.png": "images/activity-youth.jpg",
      "images/activity-quran.png": "images/activity-school.jpg"
    };
    let fixedCount = 0;
    const seenSrc = new Set();
    const seenNews = new Set();
    const seenBaseCap = new Set();
    const cleaned = [];

    (STORE.gallery.photos || []).forEach(p => {
      if (!p || !p.src) return;
      const item = { ...p };
      if (item.caption) {
        Object.keys(item.caption).forEach(l => {
          if (typeof item.caption[l] === "string") {
            const nextC = cleanLegacyBuildingText(item.caption[l]);
            if (nextC !== item.caption[l]) { item.caption[l] = nextC; fixedCount++; }
          }
        });
      }
      const cleanSrcKey = String(item.src).split("?")[0].trim();
      if (legacyBannerMap[cleanSrcKey]) {
        item.src = legacyBannerMap[cleanSrcKey];
        fixedCount++;
      }
      if (item.sourceNewsId) {
        if (seenNews.has(item.sourceNewsId)) { fixedCount++; return; }
        seenNews.add(item.sourceNewsId);
        const linked = newsById.get(item.sourceNewsId);
        if (!linked) { fixedCount++; return; }
        if (linked.image && String(linked.image).trim()) item.src = String(linked.image).trim();
        item.visible = (linked.visible !== false && linked.status !== "draft");
      }
      const normSrc = String(item.src).split("?")[0].trim();
      const baseTitle = String((item.caption && (item.caption.ar || item.caption.nb)) || "").replace(/\(\d{4}-\d{2}-\d{2}\)/g, "").trim().toLowerCase();
      if (seenSrc.has(normSrc) || (baseTitle.length > 8 && seenBaseCap.has(baseTitle))) {
        fixedCount++;
        return;
      }
      seenSrc.add(normSrc);
      if (baseTitle.length > 8) seenBaseCap.add(baseTitle);
      cleaned.push(item);
    });

    STORE.gallery.photos = cleaned;
    stripLegacyBuildingNameInStore(STORE);
    logAdminAction("gallery_cleanup", `Cleaned gallery (${cleaned.length} photos, ${fixedCount} fixes)`);
    saveStore(false, ["all"]);
    return { total: cleaned.length, fixed: fixedCount };
  }

  function buildBaseStore() {
    const def = JSON.parse(JSON.stringify(window.NKS_DEFAULT_DATA || {}));
    def.communitySection = def.communitySection || buildDefaultCommunitySection();
    def.visibility = mergeVisibility(def.visibility);
    const pub = window.NKS_PUBLISHED_DATA ? JSON.parse(JSON.stringify(window.NKS_PUBLISHED_DATA)) : null;
    if (!pub) {
      def.customWisdom = def.customWisdom || [];
      def.gallery = mergeGallerySafe(def.gallery, null, def.news, def.visibility);
      return def;
    }
    const base = {
      ...def,
      ...(pub.board ? { board: pub.board } : {}),
      ...(pub.ticker ? { ticker: pub.ticker } : {}),
      ...(pub.news ? { news: pub.news } : {}),
      ...(pub.quranSchool ? { quranSchool: { ...(def.quranSchool || {}), ...pub.quranSchool } } : {}),
      gallery: mergeGallerySafe(def.gallery, pub.gallery, pub.news || def.news, mergeVisibility(def.visibility, pub.visibility)),
      ...(pub.staticPages ? { staticPages: { ...(def.staticPages || {}), ...pub.staticPages } } : {}),
      ...(pub.communitySection ? { communitySection: pub.communitySection } : {}),
      visibility: mergeVisibility(def.visibility, pub.visibility),
      customWisdom: pub.customWisdom || [],
      settings: { ...(def.settings || {}), ...(pub.settings || {}) },
      _publishedAt: pub.publishedAt || ""
    };
    if (Array.isArray(pub.extraNews) && pub.extraNews.length) {
      const existingIds = new Set((base.news || []).map(n => n.id));
      const toAdd = pub.extraNews.filter(n => !existingIds.has(n.id));
      base.news = [...toAdd, ...(base.news || [])];
    }
    return base;
  }

  function loadStore() {
    const base = buildBaseStore();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      // If site-data.js was updated on the server more recently than this device's cache, sync public content!
      const serverPubAt = base._publishedAt || "";
      const localPubAt = saved._publishedAt || "";
      if (serverPubAt && serverPubAt > localPubAt) {
        return {
          ...base,
          members: saved.members || base.members
        };
      }
      const merged = {
        ...base,
        ...saved,
        customWisdom: saved.customWisdom !== undefined ? saved.customWisdom : base.customWisdom,
        communitySection: saved.communitySection || base.communitySection,
        visibility: mergeVisibility(base.visibility, saved.visibility),
        staticPages: { ...(base.staticPages || {}), ...(saved.staticPages || {}) },
        quranSchool: { ...(base.quranSchool || {}), ...(saved.quranSchool || {}) },
        gallery: mergeGallerySafe(base.gallery, saved.gallery, saved.news || base.news, mergeVisibility(base.visibility, saved.visibility)),
        settings: { ...(base.settings || {}), ...(saved.settings || {}) }
      };
      // Ensure newly published extraNews items (e.g. Rajab post) appear even on existing browsers
      if (window.NKS_PUBLISHED_DATA && Array.isArray(window.NKS_PUBLISHED_DATA.extraNews)) {
        const ids = new Set((merged.news || []).map(n => n.id));
        const missing = window.NKS_PUBLISHED_DATA.extraNews.filter(n => !ids.has(n.id));
        if (missing.length) merged.news = [...missing, ...(merged.news || [])];
      }
      return merged;
    } catch {
      return base;
    }
  }

  const DEFAULT_GREETINGS = [
    {
      id: "gr_3",
      cleanWatermark: true,
      type: "greeting",
      date: "2026-12-12",
      image: "images/greeting-eid.jpg",
      title: {
        ar: "تهانينا بحلول العيد المبارك لأسر الجالية في هارستاد",
        nb: "Gratulerer med høytiden til familiene i Harstad",
        en: "Warmest Eid & Holiday Greetings to Families in Harstad",
        ur: "ہارسٹاڈ کے خاندانوں کو عید مبارک",
        fa: "عید مبارک برای خانواده‌های گرامی در هارستاد",
        ps: "د هارسټاد درنو کورنیو ته د اختر مبارکي",
        so: "Ciid Mubarak qoysaska reer Harstad",
        tr: "Harstad ailelerine mübarek bayram dileklerimizle",
        ku: "Cejna we pîroz be ji bo malbatên li Harstad"
      },
      message: {
        ar: "يتقدم مجلس إدارة مركز نور الثقافي بأصدق التهاني والتبريكات لجميع الأسر والأبناء، سائلين الله أن يعيده بالخير واليمن والبركات.",
        nb: "Styret ved Nor Kultursenter sender de varmeste hilsener og ønsker om fred, glede og velsignelse.",
        en: "The board of Nor Kultursenter extends warm wishes for peace, joy, and blessings to all families.",
        ur: "نور کلچرل سینٹر کی انتظامیہ تمام خاندانوں کو دل کی گہرائیوں سے مبارکباد پیش کرتی ہے۔",
        fa: "هیئت مدیره مرکز فرهنگی نور بهترین تبریکات و آرزوهای صلح، خوشی و برکت را به همه خانواده‌ها تقدیم می‌دارد.",
        ps: "د نور کلتوري مرکز اداره ټولو کورنیو ته د زړه له کومې د اختر مبارکي او د سولې او برکت دعاوې وړاندې کوي.",
        so: "Guddiga Nor Kultursenter wuxuu hambalyo iyo duco u dirayaa dhammaan qoysaska.",
        tr: "Nor Kultursenter yönetimi tüm ailelere sağlık, huzur ve bereket diler.",
        ku: "Desteya rêveber a Nor Kultursenter pîrozbahiyeke germ pêşkêşî hemû malbatan dike."
      }
    },
    {
      id: "gr_2",
      cleanWatermark: true,
      type: "greeting",
      date: "2026-12-09",
      image: "images/greeting-marriage.jpg",
      title: {
        ar: "مبارك الزواج السعيد لأسرة المركز الكريمة",
        nb: "Gratulerer med bryllupet til familien i fellesskapet",
        en: "Congratulations on the Blessed Marriage",
        ur: "نکاح و شادی کی دلی مبارکباد",
        fa: "تبریک ازدواج خجسته خانواده گرامی مرکز",
        ps: "د درنې کورنۍ د مبارک واده مبارکي",
        so: "Hambalyo aroos barakaysan",
        tr: "Mutlu evlilik için en içten tebriklerimizle",
        ku: "Pîrozbahiyeke ji dil ji bo zewaca pîroz"
      },
      message: {
        ar: "بارك الله لكما وبارك عليكما وجمع بينكما في خير، وألف مبروك للأسرة الكريمة.",
        nb: "Vi ønsker ekteparet et liv fylt med kjærlighet, harmoni og velsignelse.",
        en: "May Allah bless the couple and unite them in goodness and happiness.",
        ur: "اللہ تعالیٰ نوبیاہتا جوڑے کو برکت، محبت اور سکون عطا فرمائے۔",
        fa: "خداوند به زوج جوان برکت، محبت، خوشبختی و آرامش عطا فرماید.",
        ps: "الله تعالی دې نوي جوړې ته برکت، مینه، خوښي او سکون ورکړي.",
        so: "Alle ha barakeeyo lamaanaha cusub, khayr iyo farxadna ha mideeyo.",
        tr: "Allah çiftimize saadet, muhabbet ve bereket versin.",
        ku: "Xwedê bereketa xwe bide ser zewaca wan."
      }
    },
    {
      id: "gr_1",
      cleanWatermark: true,
      type: "condolence",
      date: "2026-12-05",
      image: "images/greeting-condolence.jpg",
      title: {
        ar: "تعازينا ومواساتنا القلبية في فقيد الجالية",
        nb: "Våre varmeste kondolanser ved bortgang i fellesskapet",
        en: "Heartfelt Condolences to the Bereaved Family",
        ur: "مرحوم کے اہلِ خانہ سے دلی تعزیت",
        fa: "تسلیت و همدردی صمیمانه به خانواده مرحوم",
        ps: "د مرحوم درنې کورنۍ ته د زړه له کومې تسلیت",
        so: "Tacsi tiiraanyo leh oo ku socota qoyska",
        tr: "Merhumun ailesine başsağlığı ve sabır dileriz",
        ku: "Sersaxiya ji dil ji bo malbata koçkirî"
      },
      message: {
        ar: "إنا لله وإنا إليه راجعون؛ نسأل الله للفقيد الرحمة والمغفرة ولذويه جميل الصبر والسلوان.",
        nb: "Vi lyser fred over minnet og ber om styrke og tålmodighet for familien.",
        en: "To Allah we belong and to Him we return; may the departed rest in mercy and peace.",
        ur: "انا للہ وانا الیہ راجعون؛ اللہ مرحوم کی مغفرت فرمائے اور اہلِ خانہ کو صبر دے۔",
        fa: "إنا لله وإنا إليه راجعون؛ از خداوند برای مرحوم رحمت و مغفرت و برای بازماندگان صبر جمیل مسألت داریم.",
        ps: "إنا لله وإنا إليه راجعون؛ الله دې مرحوم ته جنت الفردوس او کورنۍ ته یې جمیل صبر ورکړي.",
        so: "Innaa lillaahi wa innaa ilayhi raajicuun; Eebbe ha u naxariisto marxuumka.",
        tr: "İnna lillah ve inna ileyhi raciun; merhuma rahmet, ailesine sabır dileriz.",
        ku: "Înna lîllah û înna îleyhî racîûn; Xwedê rehma xwe lê bike."
      }
    }
  ];


  const GREETING_I18N_SEED = {
    gr_3: {
      nb: { title: "Gratulerer med høytiden til familiene i Harstad", message: "Styret ved Nor Kultursenter sender de varmeste hilsener og ønsker om fred, glede og velsignelse." },
      en: { title: "Warmest Eid & Holiday Greetings to Families in Harstad", message: "The board of Nor Kultursenter extends warm wishes for peace, joy, and blessings to all families." },
      ur: { title: "ہارسٹاڈ کے خاندانوں کو عید مبارک", message: "نور کلچرل سینٹر کی انتظامیہ تمام خاندانوں کو دل کی گہرائیوں سے مبارکباد پیش کرتی ہے۔" },
      fa: { title: "عید مبارک برای خانواده‌های گرامی در هارستاد", message: "هیئت مدیره مرکز فرهنگی نور بهترین تبریکات و آرزوهای صلح، خوشی و برکت را به همه خانواده‌ها تقدیم می‌دارد." },
      ps: { title: "د هارسټاد درنو کورنیو ته د اختر مبارکي", message: "د نور کلتوري مرکز اداره ټولو کورنیو ته د زړه له کومې د اختر مبارکي او د سولې او برکت دعاوې وړاندې کوي." },
      so: { title: "Ciid Mubarak qoysaska reer Harstad", message: "Guddiga Nor Kultursenter wuxuu hambalyo iyo duco u dirayaa dhammaan qoysaska." },
      tr: { title: "Harstad ailelerine mübarek bayram dileklerimizle", message: "Nor Kultursenter yönetimi tüm ailelere sağlık, huzur ve bereket diler." },
      ku: { title: "Cejna we pîroz be ji bo malbatên li Harstad", message: "Desteya rêveber a Nor Kultursenter pîrozbahiyeke germ pêşkêşî hemû malbatan dike." },
      ar: { title: "تهانينا بحلول العيد المبارك لأسر الجالية في هارستاد", message: "يتقدم مجلس إدارة مركز نور الثقافي بأصدق التهاني والتبريكات لجميع الأسر والأبناء، سائلين الله أن يعيده بالخير واليمن والبركات." }
    },
    gr_2: {
      nb: { title: "Gratulerer med bryllupet til familien i fellesskapet", message: "Vi ønsker ekteparet et liv fylt med kjærlighet, harmoni og velsignelse." },
      en: { title: "Congratulations on the Blessed Marriage", message: "May Allah bless the couple and unite them in goodness and happiness." },
      ur: { title: "نکاح و شادی کی دلی مبارکباد", message: "اللہ تعالیٰ نوبیاہتا جوڑے کو برکت، محبت اور سکون عطا فرمائے۔" },
      fa: { title: "تبریک ازدواج خجسته خانواده گرامی مرکز", message: "خداوند به زوج جوان برکت، محبت، خوشبختی و آرامش عطا فرماید." },
      ps: { title: "د درنې کورنۍ د مبارک واده مبارکي", message: "الله تعالی دې نوي جوړې ته برکت، مینه، خوښي او سکون ورکړي." },
      so: { title: "Hambalyo aroos barakaysan", message: "Alle ha barakeeyo lamaanaha cusub, khayr iyo farxadna ha mideeyo." },
      tr: { title: "Mutlu evlilik için en içten tebriklerimizle", message: "Allah çiftimize saadet, muhabbet ve bereket versin." },
      ku: { title: "Pîrozbahiyeke ji dil ji bo zewaca pîroz", message: "Xwedê bereketa xwe bide ser zewaca wan." },
      ar: { title: "مبارك الزواج السعيد لأسرة المركز الكريمة", message: "بارك الله لكما وبارك عليكما وجمع بينكما في خير، وألف مبروك للأسرة الكريمة." }
    },
    gr_1: {
      nb: { title: "Våre varmeste kondolanser ved bortgang i fellesskapet", message: "Vi lyser fred over minnet og ber om styrke og tålmodighet for familien." },
      en: { title: "Heartfelt Condolences to the Bereaved Family", message: "To Allah we belong and to Him we return; may the departed rest in mercy and peace." },
      ur: { title: "مرحوم کے اہلِ خانہ سے دلی تعزیت", message: "انا للہ وانا الیہ راجعون؛ اللہ مرحوم کی مغفرت فرمائے اور اہلِ خانہ کو صبر دے۔" },
      fa: { title: "تسلیت و همدردی صمیمانه به خانواده مرحوم", message: "إنا لله وإنا إليه راجعون؛ از خداوند برای مرحوم رحمت و مغفرت و برای بازماندگان صبر جمیل مسألت داریم." },
      ps: { title: "د مرحوم درنې کورنۍ ته د زړه له کومې تسلیت", message: "إنا لله وإنا إليه راجعون؛ الله دې مرحوم ته جنت الفردوس او کورنۍ ته یې جمیل صبر ورکړي." },
      so: { title: "Tacsi tiiraanyo leh oo ku socota qoyska", message: "Innaa lillaahi wa innaa ilayhi raajicuun; Eebbe ha u naxariisto marxuumka." },
      tr: { title: "Merhumun ailesine başsağlığı ve sabır dileriz", message: "İnna lillah ve inna ileyhi raciun; merhuma rahmet, ailesine sabır dileriz." },
      ku: { title: "Sersaxiya ji dil ji bo malbata koçkirî", message: "Înna lîllah û înna îleyhî racîûn; Xwedê rehma xwe lê bike." },
      ar: { title: "تعازينا ومواساتنا القلبية في فقيد الجالية", message: "إنا لله وإنا إليه راجعون؛ نسأل الله للفقيد الرحمة والمغفرة ولذويه جميل الصبر والسلوان." }
    }
  };

  function hydrateGreetingsLangs(list) {
    if (!Array.isArray(list)) return [];
    return list.map(item => {
      if (!item) return item;
      const arT = (item.title && item.title.ar) || "";
      const arM = (item.message && item.message.ar) || "";
      const combined = arT + " " + arM;
      const seed = (item.id && GREETING_I18N_SEED[item.id])
        || (combined.includes("العيد المبارك") ? GREETING_I18N_SEED.gr_3 : null)
        || (combined.includes("الزواج السعيد") ? GREETING_I18N_SEED.gr_2 : null)
        || ((combined.includes("فقيد الجالية") || combined.includes("إنا لله وإنا إليه راجعون")) ? GREETING_I18N_SEED.gr_1 : null);
      if (!seed) return item;
      const title = { ...(item.title || {}) };
      const message = { ...(item.message || {}) };
      LANGS.forEach(l => {
        const curT = String(title[l] || "").trim();
        const curM = String(message[l] || "").trim();
        const hasArScriptT = !isRtlCode(l) && /[\u0600-\u06FF]/.test(curT);
        const hasArScriptM = !isRtlCode(l) && /[\u0600-\u06FF]/.test(curM);
        if (!curT || hasArScriptT || (l !== "ar" && curT === arT)) title[l] = seed[l].title;
        if (!curM || hasArScriptM || (l !== "ar" && curM === arM)) message[l] = seed[l].message;
      });
      let cleanImg = item.image;
      if (item.id === "gr_3" && typeof cleanImg === "string" && cleanImg.length === 56103 && cleanImg.endsWith("FFABijFFFABijFFFAH//2Q==")) cleanImg = "images/greeting-eid.jpg";
      if (item.id === "gr_2" && typeof cleanImg === "string" && cleanImg.length === 56691 && cleanImg.endsWith("UUUAFFFFABRRRQAUUUUAf//Z")) cleanImg = "images/greeting-marriage.jpg";
      if (item.id === "gr_1" && typeof cleanImg === "string" && cleanImg.length === 52427 && cleanImg.endsWith("iigAxRiiigAxRiiigD//2Q==")) cleanImg = "images/greeting-condolence.jpg";
      return { ...item, image: cleanImg, title, message };
    });
  }


  const ABOUT_CENTER_I18N = {
    nb: `<p>Nor Kultursenter (Org.nr. <bdi dir="ltr" class="nks-ltr-iso">995&nbsp;361&nbsp;485</bdi>) er et ideelt, religiøst og kulturelt trossamfunn med besøksadresse i Strandgata 19, 9405 Harstad.</p>
<p>Senteret har egne bønnesaler for kvinner og menn, undervisningsrom for Koranskolen, og sosiale fellesrom for familier, ungdom og dialog med lokalsamfunnet i Harstad. All virksomhet bygger på åpenhet, frivillighet, demokratisk styring og respekt for både islamske verdier og norsk lovgivning.</p>
<h4 class="nks-p-062">Vårt samfunnsoppdrag</h4>
<p><strong>NOR Kultursenter Harstad ønsker å være mer enn et religiøst samlingssted – integrering, inkludering og fellesskap.</strong></p>
<p>Vi ønsker å være en aktiv samfunnsaktør som bidrar til integrering, inkludering, mangfold og et trygt fellesskap i lokalsamfunnet. Gjennom frivillig arbeid, undervisning, kulturelle, sosiale og sportslige aktiviteter ønsker vi å:</p>
<ul class="nks-p-063">
  <li>Fremme integrering og deltakelse i det norske samfunnet.</li>
  <li>Forebygge utenforskap, ensomhet og diskriminering.</li>
  <li>Skape trygge møteplasser for barn, ungdom, kvinner og familier.</li>
  <li>Fremme psykisk helse, trivsel og livskvalitet.</li>
  <li>Styrke utdanning, kunnskap og personlig utvikling.</li>
  <li>Bygge broer mellom ulike kulturer, religioner og samfunnsgrupper.</li>
  <li>Fremme dialog, samarbeid og gjensidig respekt.</li>
  <li>Bidra til et inkluderende, mangfoldig og bærekraftig lokalsamfunn.</li>
</ul>
<p>Gjennom samarbeid med offentlige myndigheter, næringslivet, frivillige organisasjoner og andre lokale aktører ønsker NOR Kultursenter å bidra til en positiv samfunnsutvikling og skape muligheter for alle, uavhengig av bakgrunn, kultur og religion.</p>`,
    ar: `<p>مركز نور الثقافي في هارستاد (رقم التسجيل: <bdi dir="ltr" class="nks-ltr-iso">995&nbsp;361&nbsp;485</bdi>) هو جمعية دينية وثقافية غير ربحية، يقع مقرّها في العنوان: Strandgata 19, 9405 Harstad.</p>
<p>يضمّ المركز قاعات صلاة مستقلة للرجال والنساء، وقاعات دراسية لمدرسة القرآن الكريم، ومساحات اجتماعية مشتركة للأسر والشباب والحوار مع المجتمع المحلي في هارستاد. وتقوم جميع أنشطة المركز على الشفافية والعمل التطوعي والإدارة الديمقراطية، واحترام القيم الإسلامية والقوانين النرويجية معاً.</p>
<h4 class="nks-p-062">رسالتنا المجتمعية</h4>
<p><strong>يسعى مركز نور الثقافي في هارستاد إلى أن يكون أكثر من مجرد مكانٍ للقاء الديني — بل منصةً للاندماج والشمول والتعايش المجتمعي.</strong></p>
<p>نطمح إلى أن نكون فاعلاً مجتمعياً نشطاً يُسهم في الاندماج والشمول والتنوّع وبناء مجتمع محلي آمن ومتماسك. ومن خلال العمل التطوعي، والتعليم، والأنشطة الثقافية والاجتماعية والرياضية، نسعى إلى:</p>
<ul class="nks-p-064">
  <li>تعزيز الاندماج والمشاركة الفاعلة في المجتمع النرويجي.</li>
  <li>الوقاية من التهميش والعزلة والتمييز.</li>
  <li>توفير مساحات لقاء آمنة للأطفال والشباب والنساء والأسر.</li>
  <li>تعزيز الصحة النفسية والرفاهية وجودة الحياة.</li>
  <li>دعم التعليم والمعرفة والتطوير الشخصي.</li>
  <li>بناء جسور التواصل بين الثقافات والأديان وفئات المجتمع المختلفة.</li>
  <li>تعزيز الحوار والتعاون والاحترام المتبادل.</li>
  <li>المساهمة في بناء مجتمع محلي شامل ومتنوع ومستدام.</li>
</ul>
<p>ومن خلال التعاون مع السلطات الرسمية، وقطاع الأعمال، والمنظمات التطوعية، وسائر الجهات المحلية الفاعلة، يطمح مركز نور الثقافي إلى الإسهام في تنمية مجتمعية إيجابية وفتح آفاق وفرص للجميع، بغضّ النظر عن الخلفية أو الثقافة أو الدين.</p>`,
    en: `<p>Nor Kultursenter (Org. no. <bdi dir="ltr" class="nks-ltr-iso">995&nbsp;361&nbsp;485</bdi>) is a non-profit religious and cultural community located at Strandgata 19, 9405 Harstad.</p>
<p>The center features separate prayer halls for women and men, classrooms for the Quran School, and welcoming social spaces for families, youth, and dialogue with the local community in Harstad. All activities are built on transparency, volunteerism, democratic governance, and respect for both Islamic values and Norwegian law.</p>
<h4 class="nks-p-062">Our Community Mission</h4>
<p><strong>NOR Kultursenter Harstad aims to be more than a religious gathering place – a hub for integration, inclusion, and community.</strong></p>
<p>We strive to be an active contributor in society that promotes integration, inclusion, diversity, and a safe local community. Through voluntary work, education, and cultural, social, and sports activities, we aim to:</p>
<ul class="nks-p-063">
  <li>Promote integration and active participation in Norwegian society.</li>
  <li>Prevent social exclusion, loneliness, and discrimination.</li>
  <li>Create safe meeting places for children, youth, women, and families.</li>
  <li>Promote mental health, well-being, and quality of life.</li>
  <li>Strengthen education, knowledge, and personal development.</li>
  <li>Build bridges between different cultures, religions, and community groups.</li>
  <li>Foster dialogue, cooperation, and mutual respect.</li>
  <li>Contribute to an inclusive, diverse, and sustainable local community.</li>
</ul>
<p>Through collaboration with public authorities, local businesses, voluntary organizations, and other local partners, NOR Kultursenter seeks to contribute to positive societal development and create opportunities for everyone, regardless of background, culture, or religion.</p>`,
    fa: `<p>مرکز فرهنگی نور (شماره ثبت: <bdi dir="ltr" class="nks-ltr-iso">995&nbsp;361&nbsp;485</bdi>) یک جامعه دینی و فرهنگی غیرانتفاعی است که به آدرس Strandgata 19, 9405 Harstad موقعیت دارد.</p>
<p>این مرکز دارای تالارهای نماز جداگانه برای مردان و زنان، صنف‌های درسی برای مکتب قرآن کریم، و فضاهای اجتماعی برای خانواده‌ها، جوانان و گفتگو با جامعه محلی هارستاد است. تمامی فعالیت‌ها بر پایه شفافیت، کار داوطلبانه، مدیریت دموکراتیک و احترام به ارزش‌های اسلامی و قوانین ناروی استوار است.</p>
<h4 class="nks-p-062">رسالت اجتماعی ما</h4>
<p><strong>مرکز فرهنگی نور می‌خواهد فراتر از یک مکان عبادی باشد — پل ادغام، شمولیت و همبستگی اجتماعی.</strong></p>
<ul class="nks-p-064">
  <li>تقویت ادغام و مشارکت فعال در جامعه ناروی.</li>
  <li>پیشگیری از انزوا، تنهایی و تبعیض.</li>
  <li>ایجاد فضاهای امن دیدار برای کودکان، جوانان، زنان و خانواده‌ها.</li>
  <li>ارتقای سلامت روان، آموزش و رشد فردی.</li>
  <li>ایجاد پل دوستی و احترام متقابل میان فرهنگ‌ها و ادیان مختلف.</li>
</ul>`,
    ps: `<p>د هارسټاد نور کلتوري مرکز (د ثبت شمېره: <bdi dir="ltr" class="nks-ltr-iso">995&nbsp;361&nbsp;485</bdi>) یوه غیرانتفاعي دیني او کلتوري ټولنه ده چې په Strandgata 19, 9405 Harstad کې موقعیت لري.</p>
<p>په دې مرکز کې د نارینه وو او ښځینه وو لپاره جلا د لمانځه سالونونه، د قرآن مدرسې درسي خونې او د کورنیو او ځوانانو لپاره ټولنیزې فضاوې شته. ټول فعالیتونه پر روڼتیا، رضاکارانه کار، دموکراتیک مدیریت او اسلامي ارزښتونو او د ناروې قوانینو ته پر درناوي ولاړ دي.</p>
<h4 class="nks-p-062">زموږ ټولنیز ماموریت</h4>
<p><strong>د هارسټاد نور کلتوري مرکز غواړي یوازې له عبادتځای څخه پورته د ادغام، ګډون او یووالي مرکز وي.</strong></p>
<ul class="nks-p-064">
  <li>د ناروې په ټولنه کې د ادغام او فعال ګډون پیاوړتیا.</li>
  <li>د یوازیتوب، انزوا او تبعیض مخنیوی.</li>
  <li>د ماشومانو، ځوانانو، ښځو او کورنیو لپاره د خوندي ناستو ځایونو برابرول.</li>
  <li>د زده‌کړې، رواني روغتیا او متقابل درناوي وده.</li>
</ul>`,
    ur: `<p>نور کلچرل سینٹر (Org.nr. <bdi dir="ltr" class="nks-ltr-iso">995&nbsp;361&nbsp;485</bdi>) ایک غیر منافع بخش دینی و ثقافتی کمیونٹی مرکز ہے جو Strandgata 19, 9405 Harstad میں واقع ہے۔</p>
<p>اس مرکز میں خواتین اور مردوں کے لیے علیحدہ نماز ہال، قرآن اسکول کے لیے تدریسی کمرے، اور خاندانوں، نوجوانوں اور ہارسٹاڈ کی مقامی کمیونٹی کے ساتھ مکالمے کے لیے سماجی مشترکہ کمرے موجود ہیں۔ تمام سرگرمیاں شفافیت، رضاکارانہ خدمت، جمہوری انتظام اور اسلامی اقدار و نارویجن قوانین کے احترام پر مبنی ہیں۔</p>
<h4 class="nks-p-062">ہمارا سماجی مشن</h4>
<p><strong>نور کلچرل سینٹر محض ایک دینی اجتماع گاہ سے بڑھ کر انضمام، شمولیت اور باہمی ربط کا مرکز بننا چاہتا ہے۔</strong></p>
<p>ہم معاشرے کے ایک فعال رکن کے طور پر انضمام، شمولیت، تنوع اور ایک محفوظ مقامی کمیونٹی کے فروغ میں کردار ادا کرنا چاہتے ہیں۔ رضاکارانہ کام، تعلیم اور ثقافتی، سماجی و کھیلوں کی سرگرمیوں کے ذریعے ہمارے مقاصد ہیں:</p>
<ul class="nks-p-064">
  <li>نارویجن معاشرے میں انضمام اور فعال شرکت کو فروغ دینا۔</li>
  <li>تنہائی، احساسِ محرومی اور امتیاز کی روک تھام کرنا۔</li>
  <li>بچوں، نوجوانوں، خواتین اور خاندانوں کے لیے محفوظ ملاقات گاہیں قائم کرنا۔</li>
  <li>ذہنی صحت، خوشحالی اور معیارِ زندگی کو بہتر بنانا۔</li>
  <li>تعلیم، علم اور ذاتی ترقی کو مضبوط بنانا۔</li>
  <li>مختلف ثقافتوں، مذاہب اور سماجی گروہوں کے درمیان پل تعمیر کرنا۔</li>
  <li>مکالمہ، تعاون اور باہمی احترام کو فروغ دینا۔</li>
  <li>ایک جامع، متنوع اور پائیدار مقامی معاشرے کی تعمیر میں حصہ ڈالنا۔</li>
</ul>
<p>سرکاری اداروں، کاروباری طبقے، رضاکارانہ تنظیموں اور دیگر مقامی شراکت داروں کے تعاون سے نور کلچرل سینٹر پس منظر، ثقافت یا مذہب سے بالاتر ہو کر مثبت سماجی ترقی اور سب کے لیے یکساں مواقع پیدا کرنے کا خواہاں ہے۔</p>`,
    so: `<p>Nor Kultursenter (Org.nr. <bdi dir="ltr" class="nks-ltr-iso">995&nbsp;361&nbsp;485</bdi>) waa urur diimeed iyo dhaqameed aan faa'iido doon ahayn oo xaruntiisu tahay Strandgata 19, 9405 Harstad.</p>
<p>Xaruntu waxay leedahay hoolal salaadeed oo u gaar ah dumarka iyo ragga, fasallo waxbarasho oo loogu talagalay Dugsiga Quraanka, iyo goobo bulsho oo ay ku kulmaan qoysaska, dhallinyarada iyo wada-hadalka bulshada deegaanka Harstad. Dhammaan hawlaha waxaa lagu dhisaa daahfurnaan, mutadawacnimo, maamul dimoqraadi ah iyo ixtiraamka qiyamka Islaamka iyo sharciga Norway.</p>
<h4 class="nks-p-062">Hadafkeenna Bulsho</h4>
<p><strong>NOR Kultursenter Harstad waxay doonaysaa inay noqoto wax ka badan goob kulan diimeed – is-dhexgal, ka-qaybgal iyo wada-jir.</strong></p>
<p>Waxaan doonaynaa inaan noqonno jilaa bulsho oo firfircoon oo ka qayb qaata is-dhexgalka, ka-qaybgalka, kala-duwanaanshaha iyo bulsho ammaan ah. Anagoo adeegsanayna shaqo mutadawacnimo, waxbarasho, dhaqan, arrimo bulsho iyo ciyaaro, waxaan hiigsanaynaa:</p>
<ul class="nks-p-063">
  <li>Horumarinta is-dhexgalka iyo ka-qaybgalka bulshada Norway.</li>
  <li>Ka hortagga faquuqa, kalinimada iyo takoorka.</li>
  <li>Abuurista goobo kulan oo ammaan ah oo loogu talagalay carruurta, dhallinyarada, dumarka iyo qoysaska.</li>
  <li>Kor u qaadidda caafimaadka maskaxda, fayo-qabka iyo tayada nolosha.</li>
  <li>Xoojinta waxbarashada, aqoonta iyo horumarka shakhsiga.</li>
  <li>Dhisidda buundooyin u dhexeeya dhaqamada, diimaha iyo kooxaha bulshada ee kala duwan.</li>
  <li>Horumarinta wada-hadalka, iskaashiga iyo is-ixtiraamka.</li>
  <li>Ka qayb qaadashada bulsho loo dhan yahay, kala duwan oo waarta.</li>
</ul>
<p>Anagoo la kaashanayna hay'adaha dowladda, ganacsiga, ururrada mutadawaciinta iyo jilayaasha kale ee deegaanka, NOR Kultursenter waxay doonaysaa inay gacan ka geysato horumar bulsho oo togan isla markaana u abuurto fursado qof kasta, iyadoon loo eegin asalkiisa, dhaqankiisa ama diintiisa.</p>`,
    tr: `<p>Nor Kultursenter (Org.nr. <bdi dir="ltr" class="nks-ltr-iso">995&nbsp;361&nbsp;485</bdi>), Strandgata 19, 9405 Harstad adresinde faaliyet gösteren kâr amacı gütmeyen dinî ve kültürel bir topluluktur.</p>
<p>Merkezde kadınlar ve erkekler için ayrı ibadet salonları, Kur'an Okulu için derslikler ile aileler, gençler ve Harstad yerel toplumuyla diyalog için sosyal ortak alanlar bulunmaktadır. Tüm faaliyetler şeffaflık, gönüllülük, demokratik yönetim ve hem İslami değerlere hem de Norveç yasalarına saygı ilkelerine dayanmaktadır.</p>
<h4 class="nks-p-062">Toplumsal Misyonumuz</h4>
<p><strong>NOR Kultursenter Harstad, yalnızca dinî bir buluşma yeri olmanın ötesinde; uyum, kapsayıcılık ve birliktelik merkezi olmayı hedeflemektedir.</strong></p>
<p>Yerel toplumda uyum, kapsayıcılık, çeşitlilik ve güvenli bir birlikteliğe katkı sunan aktif bir toplumsal paydaş olmayı arzuluyoruz. Gönüllü çalışmalar, eğitim, kültürel, sosyal ve sportif faaliyetler aracılığıyla şunları amaçlıyoruz:</p>
<ul class="nks-p-063">
  <li>Norveç toplumuna uyumu ve aktif katılımı teşvik etmek.</li>
  <li>Dışlanmayı, yalnızlığı ve ayrımcılığı önlemek.</li>
  <li>Çocuklar, gençler, kadınlar ve aileler için güvenli buluşma alanları oluşturmak.</li>
  <li>Ruh sağlığını, esenliği ve yaşam kalitesini desteklemek.</li>
  <li>Eğitimi, bilgiyi ve kişisel gelişimi güçlendirmek.</li>
  <li>Farklı kültürler, dinler ve toplumsal gruplar arasında köprüler kurmak.</li>
  <li>Diyalog, iş birliği ve karşılıklı saygıyı teşvik etmek.</li>
  <li>Kapsayıcı, çeşitliliğe açık ve sürdürülebilir bir yerel topluma katkıda bulunmak.</li>
</ul>
<p>Kamu kurumları, iş dünyası, gönüllü kuruluşlar ve diğer yerel paydaşlarla iş birliği içinde NOR Kultursenter, kökeni, kültürü ve dini ne olursa olsun herkes için olumlu bir toplumsal gelişime katkı sunmayı ve fırsatlar oluşturmayı hedeflemektedir.</p>`,
    ku: `<p>Nor Kultursenter (Org.nr. <bdi dir="ltr" class="nks-ltr-iso">995&nbsp;361&nbsp;485</bdi>) civakeke olî û çandî ya ne-qezenc e ku navnîşana wê li Strandgata 19, 9405 Harstad e.</p>
<p>Navend xwedî salonên nimêjê yên cuda ji bo jin û mêran, polên xwendinê ji bo Dibistana Quranê, û cihên civakî yên hevpar ji bo malbat, ciwan û diyaloga bi civaka herêmî ya Harstadê re ye. Hemû çalakî li ser zelalî, dilxwazî, rêveberiya demokratîk û rêzgirtina hem li nirxên Îslamî û hem jî li qanûnên Norwêcê hatine avakirin.</p>
<h4 class="nks-p-062">Erka Me ya Civakî</h4>
<p><strong>NOR Kultursenter Harstad dixwaze ji cihê civîna olî wêdetir bibe – navendeke tevlîbûn, hevgirtin û hevbeşiyê.</strong></p>
<p>Em dixwazin bibin aktorekî civakî yê çalak ku beşdarî tevlîbûn, pirrengî û civakeke ewle li herêmê dibe. Bi rêya xebata dilxwazî, perwerde, çalakiyên çandî, civakî û werzişî em armanc dikin ku:</p>
<ul class="nks-p-063">
  <li>Tevlîbûn û beşdarbûna di civaka Norwêcî de pêş bixin.</li>
  <li>Pêşî li dûrxistin, tenêtî û cudakariyê bigirin.</li>
  <li>Cihên hevdîtinê yên ewle ji bo zarok, ciwan, jin û malbatan ava bikin.</li>
  <li>Tenduristiya derûnî, rehetî û kalîteya jiyanê xurt bikin.</li>
  <li>Perwerde, zanîn û pêşkeftina kesane bihêz bikin.</li>
  <li>Piran di navbera çand, ol û komên civakî yên cuda de ava bikin.</li>
  <li>Diyalog, hevkarî û rêzgirtina dualî pêş bixin.</li>
  <li>Beşdarî civakeke herêmî ya tevlîker, pirreng û domdar bibin.</li>
</ul>
<p>Bi hevkariya saziyên giştî, sektora kar, rêxistinên dilxwaz û aktorên din ên herêmî, NOR Kultursenter dixwaze beşdarî pêşveçûneke civakî ya erênî bibe û ji bo her kesî, bêyî cudahiya paşxane, çand an ol, derfetan biafirîne.</p>`
  };

  function looksLikeNorwegianAbout(htmlStr) {
    const s = String(htmlStr || "");
    return /samfunnsoppdrag|er et ideelt|besøksadresse i historiske|bønnesaler for kvinner og menn|integrering,\s*inkludering/i.test(s);
  }

  const MOSQUE_PAGE_I18N = {
    nb: `<p>Vår moské ligger sentralt i Harstad i Strandgata 19. Moskeen er åpen for de fem daglige bønnene, fredagsbønn (Jumuah kl. 12:30), tarawih i Ramadan og høytidsbønner.</p>
<ul class="nks-p-065">
  <li>Separate bønnesaler og vaskerom (wudu) for menn og kvinner.</li>
  <li>Parkering tilgjengelig i umiddelbar nærhet langs Strandgata og sentrum.</li>
  <li>Besøk fra skoleklasser, naboer og foreninger er hjertelig velkommen etter avtale.</li>
</ul>`,
    ar: `<p>يقع مسجدنا في قلب مدينة هارستاد في العنوان: Strandgata 19. المسجد مفتوح للصلوات الخمس اليومية، وصلاة الجمعة (الساعة 12:30)، وصلاة التراويح في شهر رمضان، وصلوات العيدين.</p>
<ul class="nks-p-066">
  <li>قاعات صلاة ومرافق وضوء مستقلة للرجال والنساء.</li>
  <li>مواقف سيارات متاحة على بُعد خطوات على امتداد شارع Strandgata وفي وسط المدينة.</li>
  <li>نرحّب ترحيباً حاراً بزيارات الصفوف المدرسية والجيران والجمعيات بالتنسيق المسبق.</li>
</ul>`,
    en: `<p>Our mosque is centrally located in Harstad at Strandgata 19. The mosque is open for the five daily prayers, Friday prayer (Jumuah at 12:30), Tarawih prayers during Ramadan, and Eid prayers.</p>
<ul class="nks-p-065">
  <li>Separate prayer halls and ablution (wudu) facilities for men and women.</li>
  <li>Parking available in the immediate vicinity along Strandgata and in the city center.</li>
  <li>Visits from school classes, neighbors, and organizations are warmly welcomed by appointment.</li>
</ul>`,
    fa: `<p>مسجد ما در قلب شهر هارستاد در آدرس Strandgata 19 واقع است. مسجد برای نمازهای پنج‌گانه روزانه، نماز جمعه (ساعت 12:30)، تراویح در ماه رمضان و نمازهای عیدین باز است.</p>
<ul class="nks-p-066">
  <li>تالارهای نماز و وضوخانه‌های جداگانه برای مردان و زنان.</li>
  <li>پارکینگ موتر در نزدیکی مسجد در امتداد سرک Strandgata و مرکز شهر.</li>
  <li>از بازدید صنف‌های مکتب، همسایگان و انجمن‌ها با هماهنگی قبلی صمیمانه استقبال می‌کنیم.</li>
</ul>`,
    ps: `<p>زموږ جومات د هارسټاد په مرکز Strandgata 19 کې موقعیت لري. جومات د پنځه وخته لمونځونو، د جمعې لمانځه (12:30)، د رمضان تراویح او د اخترونو لمونځونو لپاره پرانیستی دی.</p>
<ul class="nks-p-066">
  <li>د نارینه وو او ښځینه وو لپاره جلا د لمانځه سالونونه او اودس ځایونه.</li>
  <li>د Strandgata په اوږدو او د ښار په مرکز کې نږدې پارکینګ شتون لري.</li>
  <li>د ښوونځیو، ګاونډیانو او ټولنو لیدنو ته له مخکینۍ همغږۍ وروسته تود هرکلی وایو.</li>
</ul>`,
    ur: `<p>ہماری مسجد ہارسٹاڈ کے وسط میں Strandgata 19 پر واقع ہے۔ مسجد پنج وقتہ نماز، نمازِ جمعہ (12:30 بجے)، رمضان المبارک میں نمازِ تراویح اور عیدین کی نمازوں کے لیے کھلی رہتی ہے۔</p>
<ul class="nks-p-066">
  <li>مردوں اور خواتین کے لیے علیحدہ نماز ہال اور وضو خانے موجود ہیں۔</li>
  <li>Strandgata اور شہر کے مرکز کے قریب ہی پارکنگ کی سہولت دستیاب ہے۔</li>
  <li>اسکول کے طلبہ، پڑوسیوں اور تنظیموں کے دوروں کا پیشگی وقت طے کر کے خیرمقدم کیا جاتا ہے۔</li>
</ul>`,
    so: `<p>Masjidkeennu wuxuu ku yaallaa bartamaha magaalada Harstad, Strandgata 19. Masjidku wuxuu u furan yahay shanta salaadood ee maalinlaha ah, salaadda Jimcaha (12:30), taraawiixda bisha Ramadaan iyo salaadaha Ciidda.</p>
<ul class="nks-p-065">
  <li>Hoolal salaadeed iyo meelo weeso (wudu) oo u kala gaar ah ragga iyo dumarka.</li>
  <li>Baarkin baabuur ayaa laga helaa meel u dhow dhinaca Strandgata iyo bartamaha magaalada.</li>
  <li>Booqashada ardayda dugsiyada, deriska iyo ururrada si diirran ayaa loo soo dhoweynayaa kaddib ballan-qaad.</li>
</ul>`,
    tr: `<p>Camimiz Harstad'ın merkezinde, Strandgata 19 adresinde yer almaktadır. Camimiz beş vakit namaz, Cuma namazı (12:30), Ramazan ayında teravih ve bayram namazları için açıktır.</p>
<ul class="nks-p-065">
  <li>Erkekler ve kadınlar için ayrı ibadet salonları ve abdesthaneler bulunmaktadır.</li>
  <li>Strandgata boyunca ve şehir merkezinde hemen yakın çevrede otopark imkânı mevcuttur.</li>
  <li>Okul sınıflarının, komşuların ve derneklerin randevu ile gerçekleştireceği ziyaretler memnuniyetle karşılanır.</li>
</ul>`,
    ku: `<p>Mizgefta me li navenda Harstadê li Strandgata 19 cih digire. Mizgeft ji bo pênc nimêjên rojane, nimêja Înê (saet 12:30), terawîhê di meha Remezanê de û nimêjên cejnan vekirî ye.</p>
<ul class="nks-p-065">
  <li>Salonên nimêjê û cihên destnimêjê yên cuda ji bo mêr û jinan hene.</li>
  <li>Parka otomobîlan li nêzîkî Strandgata û navenda bajêr berdest e.</li>
  <li>Serdanên polên dibistanan, cîranan û komeleyan bi hevrêziya pêşwext bi dilgermî têne pêşwazîkirin.</li>
</ul>`
  };

  function looksLikeNorwegianMosque(htmlStr) {
    const s = String(htmlStr || "");
    return /vår moské ligger sentralt|de fem daglige bønnene|separate bønnesaler og vaskerom|parkering tilgjengelig i umiddelbar nærhet|besøk fra skoleklasser/i.test(s);
  }

  function hydrateStaticPagesLangs(obj) {
    if (!obj || typeof obj !== "object") return obj;
    obj.staticPages = obj.staticPages || {};

    // 1. Hydrate "About Center" across all 9 languages
    const ab = obj.staticPages.about;
    const isAboutMissionText = !ab || typeof ab !== "object" ||
      Object.values(ab).some(v => looksLikeNorwegianAbout(v));

    if (isAboutMissionText) {
      const merged = (ab && typeof ab === "object") ? { ...ab } : {};
      const nbVal = String(merged.nb || "").trim();
      LANGS.forEach(l => {
        const cur = String(merged[l] || "").trim();
        const isUntranslatedNb = (l !== "nb") && (
          !cur ||
          cur === nbVal ||
          looksLikeNorwegianAbout(cur) ||
          (isRtlCode(l) && !/[\u0600-\u06FF]/.test(cur))
        );
        if (isUntranslatedNb) {
          merged[l] = ABOUT_CENTER_I18N[l];
        } else if (l === "nb" && !cur) {
          merged.nb = ABOUT_CENTER_I18N.nb;
        }
      });
      obj.staticPages.about = merged;
    }

    // 2. Hydrate "Our Mosque" across all 9 languages
    const mo = obj.staticPages.mosque;
    const isMosqueDefaultText = !mo || typeof mo !== "object" ||
      Object.values(mo).some(v => looksLikeNorwegianMosque(v));

    if (isMosqueDefaultText) {
      const mergedM = (mo && typeof mo === "object") ? { ...mo } : {};
      const nbMoVal = String(mergedM.nb || "").trim();
      LANGS.forEach(l => {
        const cur = String(mergedM[l] || "").trim();
        const isUntranslatedNb = (l !== "nb") && (
          !cur ||
          cur === nbMoVal ||
          looksLikeNorwegianMosque(cur) ||
          (isRtlCode(l) && !/[\u0600-\u06FF]/.test(cur))
        );
        if (isUntranslatedNb) {
          mergedM[l] = MOSQUE_PAGE_I18N[l];
        } else if (l === "nb" && !cur) {
          mergedM.nb = MOSQUE_PAGE_I18N.nb;
        }
      });
      obj.staticPages.mosque = mergedM;
    }

    return obj;
  }

  function migrateLegacyIcons(obj) {
    if (obj && obj.communitySection && Array.isArray(obj.communitySection.pillars)) {
      obj.communitySection.pillars.forEach(p => {
        if (p && p.icon === "images/icon-quran.svg") p.icon = "images/icon-quran-book.png";
      });
    }
    return obj;
  }


  const DEFAULT_DONATION_CAMPAIGNS = []; // Hydrated lazily via js/nks-defaults-seed.js

  const DEFAULT_HALAL_PLACES = []; // Hydrated lazily via js/nks-defaults-seed.js

  const DEFAULT_EID_PRAYER_LOC = {"nb": "Nor Kultursenter (Strandgata 19)", "en": "Nor Kultursenter (Strandgata 19)", "ar": "مسجد مركز نور الثقافي (Strandgata 19)", "so": "Masaajidka Nor Kultursenter (Strandgata 19)", "tr": "Nor Kultursenter Camii (Strandgata 19)", "ku": "Mizgefta Nor Kultursenter (Strandgata 19)", "ur": "مسجد نور کلچرل سینٹر (Strandgata 19)", "fa": "مسجد مرکز فرهنگی نور (Strandgata 19)", "ps": "نور کلتوري مرکز جومات (Strandgata 19)"};

  const DEFAULT_EID_GREETING = {"nb": "Eid Mubarak! Nor Kultursenter ønsker deg og din familie en gledelig og velsignet Eid fylt med fred, glede og fellesskap. Taqabbal Allahu minna wa minkum!", "en": "Eid Mubarak! Nor Kultursenter wishes you and your family a joyful and blessed Eid filled with peace, happiness, and unity. Taqabbal Allahu minna wa minkum!", "ar": "عيد مبارك! يتقدّم مركز نور الثقافي بأطيب التهاني والتبريكات لكم ولأسركم الكريمة، تقبّل الله منّا ومنكم صالح الأعمال وأعاده علينا وعليكم بالخير والبركة.", "so": "Ciid Mubaarak! Nor Kultursenter waxay adiga iyo qoyskaaga idiin rajaynaysaa Ciid farxad, nabad iyo barako leh. Taqabbal Allaahu minnaa wa minkum!", "tr": "Bayramınız Mübarek Olsun! Nor Kultursenter olarak sizlere ve sevdiklerinize huzur, sağlık ve bereket dolu nice güzel bayramlar dileriz.", "ku": "Cejna we pîroz be! Nor Kultursenter ji we û malbata we re cejneke xweş û tijî aramî, şadî û bereket dixwaze.", "ur": "عید مبارک! نور کلچرل سینٹر کی جانب سے آپ اور آپ کے اہلِ خانہ کو دلی عید مبارک۔ اللہ تعالیٰ ہماری اور آپ کی عبادات قبول فرمائے۔", "fa": "عید سعید فطر مبارک! مرکز فرهنگی نور فرا رسیدن عید پر برکت را به شما و خانواده گرامی تبریک عرض می‌نماید. طاعات و عباداتتان قبول درگاه حق باد.", "ps": "اختر مو مبارک شه! نور کلتوري مرکز تاسو او ستاسو درنې کورنۍ ته د نېکمرغه اختر مبارکي وايي. الله دې ستاسو عبادتونه قبول کړي."};

  const DEFAULT_RAMADAN_TARAWEEH = {"nb": "Taraweeh-bønn avholdes i moskeen rett etter Isha hver kveld i Ramadan.", "en": "Taraweeh prayers are held at the mosque immediately after Isha every night of Ramadan.", "ar": "تُقام صلاة التراويح في المسجد مباشرةً بعد صلاة العشاء طوال ليالي شهر رمضان المبارك.", "so": "Salaadda Taraawiixda waxaa lagu tukadaa masaajidka isla marka Cishe laga baxo habeen walba oo Ramadaan ah.", "tr": "Teravih namazı Ramazan boyunca her akşam yatsı namazının hemen ardından camimizde kılınmaktadır.", "ku": "Nimêja Terawîhê her şev di meha Remezanê de rasterast piştî nimêja Îşayê li mizgeftê tê kirin.", "ur": "رمضان المبارک کی ہر رات مسجد میں نمازِ عشاء کے فوراً بعد نمازِ تراویح ادا کی جاتی ہے۔", "fa": "نماز تراویح در تمام شب‌های ماه مبارک رمضان بلافاصله پس از نماز عشاء در مسجد اقامه می‌شود.", "ps": "د رمضان المبارک په ټولو شپو کې د ماخستن له لمانځه سمدستي وروسته په جومات کې د تراویح لمونځ ادا کېږي."};

  const DEFAULT_RAMADAN_WELCOME = {"nb": "Ramadan Mubarak! Nor Kultursenter ønsker deg og din familie en velsignet måned fylt med fred, bønn, fellesskap og barakah.", "en": "Ramadan Mubarak! Nor Kultursenter wishes you and your family a blessed month filled with peace, devotion, and community.", "ar": "رمضان مبارك! يرحّب بكم مركز نور الثقافي ويسأل الله أن يجعله شهر خير وبركة وطمأنينة لكم ولأسركم الكريمة.", "so": "Ramadaan Mubaarak! Nor Kultursenter waxay adiga iyo qoyskaaga idiin rajaynaysaa bil barakaysan oo nabad iyo cibaado leh.", "tr": "Ramazan Mübarek! Nor Kultursenter olarak sizlere ve ailenize huzur, bereket ve mağfiret dolu mübarek bir Ramazan dileriz.", "ku": "Remezana we pîroz be! Nor Kultursenter ji we û malbata we re meheke pîroz û tijî aramî û bereket dixwaze.", "ur": "رمضان مبارک! نور کلچرل سینٹر آپ اور آپ کے خاندان کو رحمت، مغفرت اور برکتوں بھرے مہینے کی دلی مبارکباد پیش کرتا ہے۔", "fa": "رمضان مبارک! مرکز فرهنگی نور فرا رسیدن ماه پر برکت رمضان را به شما و خانواده محترمتان صمیمانه تبریک می‌گوید.", "ps": "رمضان مو مبارک شه! نور کلتوري مرکز تاسو او ستاسو درنې کورنۍ ته د برکت، رحمت او سولې میاشت هیله کوي."};

  const DEFAULT_MEMBERSHIP_FROZEN_NOTICE = {"nb": "Tjenesten er midlertidig deaktivert inntil de juridiske prosedyrene for tjenesten er ferdigstilt.", "en": "This service is temporarily disabled until the legal procedures for the service are finalized.", "ar": "الخدمة معطّلة لحين تسوية الإجراءات القانونية للخدمة.", "so": "Adeeggan si ku-meel-gaar ah ayaa loo joojiyay ilaa inta laga dhammaystirayo habraacyada sharciga ah ee adeegga.", "tr": "Hizmet, yasal prosedürler tamamlanıncaya kadar geçici olarak devre dışı bırakılmıştır.", "ku": "Ev xizmet heta ku rêkarên qanûnî yên xizmetê werin temamkirin bi demkî hatiye rawestandin.", "ur": "یہ سروس قانونی کارروائی مکمل ہونے تک عارضی طور پر معطل ہے۔", "fa": "این خدمت تا تکمیل مراحل قانونی مربوطه به‌طور موقت غیرفعال است.", "ps": "دا خدمت د قانوني پړاوونو تر بشپړېدو پورې په لنډمهاله توګه تړل شوی دی."};

  const DEFAULT_JANAZAH_CONFIG = {
    coordinator: "Nor Kultursenter – Janazah-komité",
    phone: "+47 900 00 000",
    email: "post@norkultursenter.no",
    cemeteryNote: {
      nb: "Harstad kommune har eget tilrettelagt muslimsk gravfelt ved lokal gravplass (retning Qibla). Alle innbyggere har lovfestet rett til gravplass etter egen tro (Gravplassloven).",
      en: "Harstad municipality provides a designated Muslim burial section aligned toward Qibla. All residents have a statutory right to a burial plot according to their faith (Norwegian Funeral Act).",
      ar: "توفر بلدية هارستاد قسماً مخصصاً لدفن المسلمين باتجاه القبلة في المقبرة المحلية، ويكفل القانون النرويجي (Gravplassloven) لكل مقيم حق الدفن المجاني وفق شعائر دينه.",
      ur: "ہارسٹاڈ میونسپلٹی میں مقامی قبرستان میں قبلہ رخ مسلم سیکشن موجود ہے اور ناروے کا قانون ہر رہائشی کو اپنے مذہب کے مطابق تدفین کا حق دیتا ہے۔",
      fa: "شاروالی هارستاد بخش ویژه مسلمانان (رو به قبله) را در قبرستان محلی فراهم کرده است و قانون ناروی به هر مقیم حق دفن مطابق دین خود را می‌دهد.",
      ps: "د هارسټاد ښاروالي په سیمه‌ییزه هدیره کې د مسلمانانو لپاره قبلې ته مخامخ ځانګړې برخه لري او د ناروې قانون هر اوسېدونکي ته د خپل دین مطابق د خښولو حق ورکوي.",
      so: "Degmada Harstad waxay leedahay qayb qabuuraha Muslimiinta ah oo u jeedda Qiblada, sharciga Norway-na wuxuu damaanad qaadayaa xaqa aaska.",
      tr: "Harstad belediyesi yerel mezarlıkta Kıble yönünde Müslüman defin bölümü sunmaktadır. Norveç yasaları her sakine inancına uygun defin hakkı tanır.",
      ku: "Şaredariya Harstadê li goristana herêmî beşekî taybet ji bo gorên misilmanan ber bi Qibleyê ve peyda dike."
    }
  };


  const DEFAULT_MOSQUE_RENOVATION = {}; // Hydrated lazily via js/nks-defaults-seed.js

  const DEFAULT_FUEL_STATIONS = [
    {
      id: "fs_unox_seljestad",
      brand: "Uno-X",
      name: "Uno-X Seljestad",
      address: "Seljestadveien, 9406 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Uno-X+Seljestad+Harstad",
      diesel: 28.18,
      petrol95: 25.49,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    },
    {
      id: "fs_circlek_harstad",
      brand: "Circle K",
      name: "Circle K Harstad",
      address: "Harstad Sentrum, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Circle+K+Harstad",
      diesel: 28.38,
      petrol95: 25.79,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    },
    {
      id: "fs_yx_harstad",
      brand: "YX",
      name: "YX Harstad",
      address: "Harstad, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=YX+Harstad",
      diesel: 28.38,
      petrol95: 25.69,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    },
    {
      id: "fs_st1_bergseng",
      brand: "ST1",
      name: "ST1 Bergseng",
      address: "Bergseng, 9408 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ST1+Bergseng+Harstad",
      diesel: 28.38,
      petrol95: 25.59,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    },
    {
      id: "fs_st1_asby",
      brand: "ST1",
      name: "ST1 Åsby",
      address: "Åsby, 9406 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ST1+%C3%85sby+Harstad",
      diesel: 28.13,
      petrol95: 25.39,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    },
    {
      id: "fs_circlek_kanebogen",
      brand: "Circle K",
      name: "Circle K Kanebogen",
      address: "Kanebogen, 9411 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Circle+K+Kanebogen+Harstad",
      diesel: 28.49,
      petrol95: 25.89,
      updatedAt: "2026-12-13T12:00:00Z",
      updatedBy: "Harstad"
    }
  ];


  const DEFAULT_ANNUAL_ARCHIVE = []; // Hydrated lazily via js/nks-defaults-seed.js


  const DEFAULT_BOARD_COMMITTEES = []; // Hydrated lazily via js/nks-defaults-seed.js
  const DEFAULT_DEPUTY_BOARD_MEMBERS = []; // Hydrated lazily via js/nks-defaults-seed.js

  function getBoardCommitteeByKey(key) {
    if (!key) return null;
    return DEFAULT_BOARD_COMMITTEES.find(c => c.key === key) || null;
  }

  function getMultilangText(field) {
    if (!field) return "";
    return typeof field === "string"
      ? field
      : (typeof field === "object" ? Object.values(field).join(" ") : "");
  }

  function getRoleBadgeCombinedText(m) {
    return m && typeof m === "object" ? getMultilangText(m.roleBadge) : "";
  }

  function isGenericBoardPlaceholderName(m) {
    if (!m || typeof m !== "object") return false;
    const nm = getMultilangText(m.name);
    if (!nm.trim()) return true;
    return /\b(?:ansvarlig|leder|styremedlem|kasserer|sekret[æa]r|koordinator|komit[eé]|responsible|officer|coordinator|lead|committee|member|treasurer|secretary|head\s+of|sorumlusu|madaxa|berpirs)\b|مسؤول(?:ة)?|مشرف(?:ة)?|لجنة|أمين\s*(?:السر|الصندوق)|سكرتير|عضو\s*مجلس|نگران|مسؤل/i.test(nm);
  }

  function isChairOrViceRole(m) {
    if (!m || typeof m !== "object") return false;
    if (/^b_deputy_\d+$/i.test(String(m.id || ""))) return false;
    const combined = getRoleBadgeCombinedText(m) + " " + getMultilangText(m.name);
    if (!combined.trim()) return false;
    return /\b(?:styreleder|nestleder|chair(?:man|person)?|vice[\s-]?chair(?:man|person)?|vice[\s-]?president|deputy[\s-]?(?:chair(?:man|person)?|leader|president|head)|president|c[îi]gir[êe]\s+serok|ba[şs]kan(?:\s+yard[ıi]mc[ıi]s[ıi])?|guddoomiye(?:\s+ku[\s-]?xigeen)?)\b|نائب\s*(?:ال)?رئ[يیى]س|نا[يیى]ب\s*رئ[يیى]س|نائب\s*صدر|رئ[يیى]س\s*(?:مجلس|المركز|هيئت)|صدر\s*مجلس/i.test(combined);
  }

  function isExecutiveOfficerRole(m) {
    if (!m || typeof m !== "object") return false;
    if (/^b_deputy_\d+$/i.test(String(m.id || ""))) return false;
    const combined = getRoleBadgeCombinedText(m) + " " + getMultilangText(m.name);
    if (!combined.trim()) return false;
    return /\b(?:nestleder|styreleder|vice[\s-]?chair(?:man|person)?|vice[\s-]?president|deputy[\s-]?(?:chair(?:man|person)?|leader|president|head)|sekret[æa]r|secretary|kasserer|treasurer|c[îi]gir[êe]\s+serok|ba[şs]kan\s+yard[ıi]mc[ıi]s[ıi]|guddoomiye\s+ku[\s-]?xigeen)\b|نائب\s*(?:ال)?رئ[يیى]س|نا[يیى]ب\s*رئ[يیى]س|نائب\s*صدر|رئ[يیى]س\s*مجلس|مرست[يیى]ال|أم[يیى]ن\s*(?:السر|الصندوق)/i.test(combined);
  }

  function matchesReserveRoleText(m) {
    if (!m || typeof m !== "object") return false;
    if (/^b_deputy_\d+$/i.test(String(m.id || ""))) return true;
    if (isExecutiveOfficerRole(m)) return false;
    const combined = getRoleBadgeCombinedText(m);
    if (!combined) return false;
    return /\b(?:varamedlem(?:mer)?|vara\s*medlem|reserve(?:\s+board)?(?:\s+member)?|alternate(?:\s+board)?(?:\s+member)?|yedek|xubinta\s+\d*(?:aad)?\s+ee\s+kaydka|xubin\s+kayd)\b|عضو\s*احت[يیى]اط|احت[يیى]اط[يیى]|متبادل\s*رکن|عل[يیى]‌البدل/i.test(combined);
  }

  function isDeputyBoardMember(m) {
    if (!m || typeof m !== "object") return false;
    if (m.memberType === "regular") return false;
    if (m.memberType === "deputy" || m.memberType === "reserve") {
      if (Number(m._boardSchemaVer) < 2 || !m._boardSchemaVer) {
        if (isExecutiveOfficerRole(m)) return false;
      }
      return true;
    }
    return matchesReserveRoleText(m);
  }

  // Priority-ordered committee classifier: checks Women/Education and Youth BEFORE Social
  // so "مسؤولة لجنة النساء والأسرة" -> education (#3), and "مسؤول الشباب والأنشطة الاجتماعية" -> youth (#5)!
  function matchCommitteeFromText(txt) {
    if (!txt || !txt.trim()) return "";
    if (/\b(?:kvinne|kvinner|utdanning|oppvekst|koranskole|women|education|school|undervisning|kad[ıi]n|e[ğg]itim|haweenka|waxbarashada|perwerdeh[îi])\b|النساء|نسائ|الأسرة|تعليم|تربو|علمي|قرآن|مدرسة|خواتین|بانوان|ښځو/i.test(txt)) return "education";
    if (/\b(?:ungdom|idrett|fritid|sport|youth|recreation|club|gen[çc]lik|dhalinyarada|ciwanan)\b|الشباب|شباب|ترفيه|رياض|نادي|رحلات|نوجوان|جوانان|ځوانان/i.test(txt)) return "youth";
    if (/\b(?:teknisk|vedlikehold|bygg|tak|dugnad|eiendom|facility|maintenance|teknik|bak[ıi]m|farsamada)\b|فني|صيان|مبنى|سقف|هندس|مرافق|تکنیکی|مرمت|تخنیکي/i.test(txt)) return "tech";
    if (/\b(?:prosjekt|finans|økonomi|kasserer|treasurer|tilskudd|fundrais|budget|regnskap|mashaariicda|proje)\b|مشاريع|موارد|مالي|تمويل|منح|أمين\s*الصندوق|محاسب|منصوبہ|پروژ/i.test(txt)) return "projects";
    if (/\b(?:sosial|samhold|dawah|omsorg|velkomst|solidaritet|social|welfare|sekret[æa]r|secretary|dayan[ıi][şs]ma|bulshada|civak[îi])\b|اجتماع|تكافل|دعو|أمين\s*السر|سكرتير|جنائز|سماجی|همبستگی|ټولنیز/i.test(txt)) return "social";
    return "";
  }

  function hydrateBoardStructure(obj) {
    if (!obj || typeof obj !== "object") return;
    if (!Array.isArray(obj.board)) obj.board = [];
    obj.settings = obj.settings || {};

    let needsV4Migration = false;
    obj.board.forEach(m => {
      if (!m || typeof m !== "object") return;
      if (Number(m._boardSchemaVer) < 4 || !m._boardSchemaVer) needsV4Migration = true;
    });

    if (needsV4Migration) {
      let regIdx = 1;
      let depIdx = 1;
      const regulars = [];
      obj.board.forEach(m => {
        if (!m || typeof m !== "object") return;
        let isDep = false;
        if (/^b_deputy_\d+$/i.test(String(m.id || ""))) {
          isDep = true;
        } else if (isExecutiveOfficerRole(m)) {
          isDep = false;
        } else if (Number(m._boardSchemaVer) >= 2) {
          isDep = (m.memberType === "deputy" || m.memberType === "reserve");
        } else {
          isDep = matchesReserveRoleText(m);
        }
        m.memberType = isDep ? "deputy" : "regular";
        if (!Number.isFinite(Number(m.sortOrder)) || Number(m.sortOrder) <= 0 || Number(m._boardSchemaVer) < 2) {
          m.sortOrder = isDep ? depIdx : regIdx;
        } else {
          m.sortOrder = Math.round(Number(m.sortOrder));
        }
        if (isDep) {
          m.committeeKey = "";
          depIdx++;
        } else {
          regulars.push(m);
          regIdx++;
        }
      });

      const sortedRegs = regulars.slice().sort((a, b) => (Number(a.sortOrder) || 99) - (Number(b.sortOrder) || 99));
      const execLeads = [];
      const commCandidates = [];
      sortedRegs.forEach((m, idx) => {
        if (execLeads.length < 2 && (isChairOrViceRole(m) || idx < 2)) {
          execLeads.push(m);
          if (typeof m.committeeKey !== "string") m.committeeKey = "";
        } else {
          commCandidates.push(m);
        }
      });

      const allKeys = DEFAULT_BOARD_COMMITTEES.map(c => c.key);
      const usedKeys = new Set();

      // Pass A: Match by member's OWN name first (heals v85 swap of Women & Youth!)
      commCandidates.forEach(m => {
        const byName = matchCommitteeFromText(getMultilangText(m.name));
        if (byName && !usedKeys.has(byName)) {
          m.committeeKey = byName;
          usedKeys.add(byName);
        } else {
          m.committeeKey = "";
        }
      });

      // Pass B: For personal names without committee keywords, match by roleBadge/bio
      commCandidates.forEach(m => {
        if (m.committeeKey) return;
        const byRole = matchCommitteeFromText(getMultilangText(m.roleBadge) + " " + getMultilangText(m.bio));
        if (byRole && !usedKeys.has(byRole)) {
          m.committeeKey = byRole;
          usedKeys.add(byRole);
        }
      });

      // Pass C: Assign remaining committees in official proposal order (1..5)
      const remainingKeys = allKeys.filter(k => !usedKeys.has(k));
      commCandidates.forEach(m => {
        if (!m.committeeKey && remainingKeys.length) {
          const nextK = remainingKeys.shift();
          m.committeeKey = nextK;
          usedKeys.add(nextK);
        }
      });

      // Apply exact 9-language roleBadge + tasks, AND update m.name ONLY if it's a generic placeholder title
      commCandidates.forEach(m => {
        const comm = getBoardCommitteeByKey(m.committeeKey);
        if (comm) {
          m.roleBadge = JSON.parse(JSON.stringify(comm.roleBadge));
          m.bio = JSON.parse(JSON.stringify(comm.tasks));
          if (isGenericBoardPlaceholderName(m)) {
            m.name = JSON.parse(JSON.stringify(comm.leadTitle));
          }
        }
      });

      const orderRank = { tech: 3, projects: 4, education: 5, social: 6, youth: 7 };
      execLeads.forEach((m, i) => { m.sortOrder = i + 1; });
      commCandidates.forEach((m, i) => {
        m.sortOrder = orderRank[m.committeeKey] || (execLeads.length + i + 1);
      });

      obj.board.forEach(m => {
        if (m && typeof m === "object") m._boardSchemaVer = 4;
      });
    } else {
      let regIdx = 1;
      let depIdx = 1;
      obj.board.forEach(m => {
        if (!m || typeof m !== "object") return;
        const isDep = isDeputyBoardMember(m);
        m.memberType = isDep ? "deputy" : "regular";
        if (typeof m.committeeKey !== "string") m.committeeKey = "";
        if (!Number.isFinite(Number(m.sortOrder)) || Number(m.sortOrder) <= 0) {
          m.sortOrder = isDep ? depIdx : regIdx;
        } else {
          m.sortOrder = Math.round(Number(m.sortOrder));
        }
        if (isDep) depIdx++; else regIdx++;
      });
    }

    const existingDeputies = obj.board.filter(m => m && m.memberType === "deputy");
    if (existingDeputies.length === 0 && !obj.settings._deputyBoardManagedV2 && DEFAULT_DEPUTY_BOARD_MEMBERS.length) {
      DEFAULT_DEPUTY_BOARD_MEMBERS.forEach(defDep => {
        obj.board.push(JSON.parse(JSON.stringify(defDep)));
      });
    }
  }

  function hydrateCommunityToolsDefaults(obj) {
    if (!obj || typeof obj !== "object") return obj;
    obj.settings = obj.settings || {};
    if (typeof obj.settings.membershipOnlineFrozen !== "boolean") {
      obj.settings.membershipOnlineFrozen = true;
    }
    if (!obj.settings.membershipFrozenNotice || typeof obj.settings.membershipFrozenNotice !== "object") {
      obj.settings.membershipFrozenNotice = { ...DEFAULT_MEMBERSHIP_FROZEN_NOTICE };
    } else {
      LANGS.forEach((lc) => {
        if (!obj.settings.membershipFrozenNotice[lc]) {
          obj.settings.membershipFrozenNotice[lc] = DEFAULT_MEMBERSHIP_FROZEN_NOTICE[lc];
        }
      });
    }
    const _tvAdMin = parseInt(obj.settings.mosqueTvAdhanMin, 10);
    obj.settings.mosqueTvAdhanMin = (Number.isFinite(_tvAdMin) && _tvAdMin >= 1 && _tvAdMin <= 10) ? _tvAdMin : 4;
    obj.settings.mosqueTvIqamahChime = obj.settings.mosqueTvIqamahChime === true;
    if (!obj.settings.ramadanTimetable || typeof obj.settings.ramadanTimetable !== "object") {
      obj.settings.ramadanTimetable = {
        enabled: false,
        startDate: "",
        days: 30,
        hijriYear: "1448",
        showImsak: false,
        imsakOffsetMin: 10,
        timetableStyle: "pearl_gold",
        watermarkMode: "logo",
        watermarkOpacity: 0.09,
        iconStyle: "3",
        autoSyncIconWithTheme: false,
        siteTheme: "off",
        civic17MaiIconStyle: "1",
        civicNewYearIconStyle: "1",
        nordlysIconStyle: "1",
        siteThemePurePalette: false,
        autoScheduleTheme: false,
        autoSwitchToEid: true,
        autoNordlysWinter: false,
      autoScheduleHijri: false,
      autoHijriTheme: "hijri_madinah_olive",
      hijriNewYearYear: "",
      gregorianNewYearYear: "",
      autoScheduleIsra: false,
      autoIsraTheme: "isra_aqsa_celestial",
      autoScheduleShaban: false,
      autoShabanTheme: "shaban_badr_silver",
      autoScheduleMawlid: false,
      autoMawlidTheme: "mawlid_rawdah_emerald",
      autoScheduleAdha: false,
      autoAdhaTheme: "eid_adha_kiswah",
      autoScheduleAshura: false,
      autoAshuraTheme: "ashura_obsidian_bronze",
        autoDaysBefore: 3,
        autoDaysAfter: 4,
        defaultRamCard: "ram_charcoal",
        defaultEidCard: "eid_emerald",
        showFloatingOrnaments: true,
        eidOrnamentStyle: "mix",
        ramadanLanternStyle: "mix",
      ornamentDisplaySize: "large",
      emblemSpinSpeed: "normal",
        mobileLanternSize: "normal",
        showZakatFitrBar: true,
        ramadanProgramEnabled: false,
        ramadanProgramNote: {},
        eidPrayer: {
          enabled: false,
          date: "",
          takbirTime: "08:30",
          prayerTime: "09:00",
          location: { ...DEFAULT_EID_PRAYER_LOC },
          mapUrl: "",
          note: {}
        },
        eidGreeting: { ...DEFAULT_EID_GREETING },
        cardBgCustom: "",
        taraweehNote: { ...DEFAULT_RAMADAN_TARAWEEH },
        welcome: { ...DEFAULT_RAMADAN_WELCOME }
      };
    } else {
      const rt = obj.settings.ramadanTimetable;
      if (typeof rt.enabled !== "boolean") rt.enabled = false;
      if (typeof rt.startDate !== "string") rt.startDate = "";
      rt.days = Number(rt.days) === 29 ? 29 : 30;
      if (!rt.hijriYear) rt.hijriYear = "1448";
      if (typeof rt.showImsak !== "boolean") rt.showImsak = false;
      const imsMin = parseInt(rt.imsakOffsetMin, 10);
      rt.imsakOffsetMin = (Number.isFinite(imsMin) && imsMin >= 5 && imsMin <= 30) ? imsMin : 10;
      if (!["pearl_gold", "emerald_gold", "navy_gold", "alhambra_ruby", "damascus_lapis", "mamluk_bronze", "sage_zellige"].includes(rt.timetableStyle)) rt.timetableStyle = "pearl_gold";
      if (!["logo", "ornament", "both", "none"].includes(rt.watermarkMode)) rt.watermarkMode = "logo";
      const wmOp = Number(rt.watermarkOpacity);
      rt.watermarkOpacity = (Number.isFinite(wmOp) && wmOp >= 0.03 && wmOp <= 0.22) ? wmOp : 0.09;
      if (!["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(String(rt.iconStyle || ""))) rt.iconStyle = "3";
      else rt.iconStyle = String(rt.iconStyle);
      if (typeof rt.autoSyncIconWithTheme !== "boolean") rt.autoSyncIconWithTheme = false;
      if (!["off", "navy_royal", "emerald_light", "pearl_gold", "alhambra_ruby", "damascus_lapis", "mamluk_bronze", "sage_zellige", "eid_emerald", "eid_amethyst", "eid_rosegold", "national_17mai", "national_17mai_gold", "national_17mai_ivory", "new_year_gold", "new_year_indigo", "new_year_pearl", "nordlys_winter", "eid_adha_gold", "hijri_madinah_olive", "hijri_samarkand_turquoise", "hijri_quds_sandstone", "isra_aqsa_celestial", "isra_miraj_sapphire", "isra_rock_pearl", "shaban_badr_silver", "shaban_breeze_jade", "shaban_moonlight_silk", "mawlid_rawdah_emerald", "mawlid_nur_amber", "mawlid_madinah_pearl", "eid_adha_kiswah", "eid_adha_arafah_pearl", "ashura_obsidian_bronze", "ashura_dusk_slate", "ashura_parchment_calm"].includes(rt.siteTheme)) rt.siteTheme = "off";
      if (!["1", "2", "3"].includes(String(rt.civic17MaiIconStyle || ""))) rt.civic17MaiIconStyle = "1";
      else rt.civic17MaiIconStyle = String(rt.civic17MaiIconStyle);
      if (!["1", "2", "3"].includes(String(rt.civicNewYearIconStyle || ""))) rt.civicNewYearIconStyle = "1";
      else rt.civicNewYearIconStyle = String(rt.civicNewYearIconStyle);
      if (!["1", "2", "3"].includes(String(rt.nordlysIconStyle || ""))) rt.nordlysIconStyle = "1";
      else rt.nordlysIconStyle = String(rt.nordlysIconStyle);
      if (typeof rt.siteThemePurePalette !== "boolean") rt.siteThemePurePalette = false;
      if (typeof rt.autoScheduleTheme !== "boolean") rt.autoScheduleTheme = false;
      if (typeof rt.autoSwitchToEid !== "boolean") rt.autoSwitchToEid = true;
        if (typeof rt.autoNordlysWinter !== "boolean") rt.autoNordlysWinter = false;
      if (typeof rt.autoScheduleHijri !== "boolean") rt.autoScheduleHijri = false;
      if (!["hijri_madinah_olive", "hijri_samarkand_turquoise", "hijri_quds_sandstone"].includes(rt.autoHijriTheme)) rt.autoHijriTheme = "hijri_madinah_olive";
      const _rawHjNy = String(rt.hijriNewYearYear || "").trim();
      const _numHjNy = parseInt(_rawHjNy, 10);
      rt.hijriNewYearYear = (/^\d{4}$/.test(_rawHjNy) && _numHjNy >= 1400 && _numHjNy <= 1600) ? String(_numHjNy) : "";
      const _rawGrNy = String(rt.gregorianNewYearYear || "").trim();
      const _numGrNy = parseInt(_rawGrNy, 10);
      rt.gregorianNewYearYear = (/^\d{4}$/.test(_rawGrNy) && _numGrNy >= 2020 && _numGrNy <= 2150) ? String(_numGrNy) : "";
      if (typeof rt.autoScheduleIsra !== "boolean") rt.autoScheduleIsra = false;
      if (!["isra_aqsa_celestial", "isra_miraj_sapphire", "isra_rock_pearl"].includes(rt.autoIsraTheme)) rt.autoIsraTheme = "isra_aqsa_celestial";
      if (typeof rt.autoScheduleShaban !== "boolean") rt.autoScheduleShaban = false;
      if (!["shaban_badr_silver", "shaban_breeze_jade", "shaban_moonlight_silk"].includes(rt.autoShabanTheme)) rt.autoShabanTheme = "shaban_badr_silver";
      if (typeof rt.autoScheduleMawlid !== "boolean") rt.autoScheduleMawlid = false;
      if (!["mawlid_rawdah_emerald", "mawlid_nur_amber", "mawlid_madinah_pearl"].includes(rt.autoMawlidTheme)) rt.autoMawlidTheme = "mawlid_rawdah_emerald";
      if (typeof rt.autoScheduleAdha !== "boolean") rt.autoScheduleAdha = false;
      if (!["eid_adha_gold", "eid_adha_kiswah", "eid_adha_arafah_pearl"].includes(rt.autoAdhaTheme)) rt.autoAdhaTheme = "eid_adha_kiswah";
      if (typeof rt.autoScheduleAshura !== "boolean") rt.autoScheduleAshura = false;
      if (!["ashura_obsidian_bronze", "ashura_dusk_slate", "ashura_parchment_calm"].includes(rt.autoAshuraTheme)) rt.autoAshuraTheme = "ashura_obsidian_bronze";
      const dBef = parseInt(rt.autoDaysBefore, 10);
      rt.autoDaysBefore = (Number.isFinite(dBef) && dBef >= 0 && dBef <= 14) ? dBef : 3;
      const dAft = parseInt(rt.autoDaysAfter, 10);
      rt.autoDaysAfter = (Number.isFinite(dAft) && dAft >= 0 && dAft <= 14) ? dAft : 4;
      if (!["ram_charcoal", "ram_pearl_dome", "ram_pearl_arch", "ram_emerald", "ram_navy", "ram_ruby", "ram_teal", "ram_ivory", "ram_indigo", "ram_sage"].includes(rt.defaultRamCard)) rt.defaultRamCard = "ram_ruby";
      if (!["eid_emerald", "eid_navy", "eid_pearl", "eid_ruby", "eid_turq", "eid_sapphire"].includes(rt.defaultEidCard)) rt.defaultEidCard = "eid_emerald";
      if (!rt.eidGreeting || typeof rt.eidGreeting !== "object") {
        rt.eidGreeting = { ...DEFAULT_EID_GREETING };
      } else {
        LANGS.forEach((lc) => {
          if (!rt.eidGreeting[lc]) rt.eidGreeting[lc] = DEFAULT_EID_GREETING[lc];
        });
      }
      if (typeof rt.showFloatingOrnaments !== "boolean") rt.showFloatingOrnaments = true;
      if (!["mix", "1", "2", "3", "4"].includes(String(rt.eidOrnamentStyle || ""))) rt.eidOrnamentStyle = "mix";
      if (!["mix", "1", "2"].includes(String(rt.ramadanLanternStyle || ""))) rt.ramadanLanternStyle = "mix";
    if (!["medium", "large"].includes(String(rt.ornamentDisplaySize || ""))) rt.ornamentDisplaySize = "large";
    if (!["off", "slow", "normal", "fast"].includes(String(rt.emblemSpinSpeed || ""))) rt.emblemSpinSpeed = "normal";
      if (!["normal", "small", "hidden"].includes(String(rt.mobileLanternSize || ""))) rt.mobileLanternSize = "normal";
      if (typeof rt.showZakatFitrBar !== "boolean") rt.showZakatFitrBar = true;
      if (typeof rt.ramadanProgramEnabled !== "boolean") rt.ramadanProgramEnabled = false;
      if (!rt.ramadanProgramNote || typeof rt.ramadanProgramNote !== "object") rt.ramadanProgramNote = {};
      if (!rt.eidPrayer || typeof rt.eidPrayer !== "object") {
        rt.eidPrayer = {
          enabled: false, date: "", takbirTime: "08:30", prayerTime: "09:00",
          location: { ...DEFAULT_EID_PRAYER_LOC }, mapUrl: "", note: {}
        };
      } else {
        const ep = rt.eidPrayer;
        if (typeof ep.enabled !== "boolean") ep.enabled = false;
        if (typeof ep.date !== "string") ep.date = "";
        if (typeof ep.takbirTime !== "string") ep.takbirTime = "08:30";
        if (typeof ep.prayerTime !== "string") ep.prayerTime = "09:00";
        if (!ep.location || typeof ep.location !== "object") ep.location = { ...DEFAULT_EID_PRAYER_LOC };
        if (typeof ep.mapUrl !== "string") ep.mapUrl = "";
        if (!ep.note || typeof ep.note !== "object") ep.note = {};
      }
      if (typeof rt.cardBgCustom !== "string") rt.cardBgCustom = "";
      if (!rt.taraweehNote || typeof rt.taraweehNote !== "object") {
        rt.taraweehNote = { ...DEFAULT_RAMADAN_TARAWEEH };
      } else {
        LANGS.forEach((lc) => {
          if (typeof rt.taraweehNote[lc] !== "string") rt.taraweehNote[lc] = "";
        });
      }
      if (!rt.welcome || typeof rt.welcome !== "object") {
        rt.welcome = { ...DEFAULT_RAMADAN_WELCOME };
      } else {
        LANGS.forEach((lc) => {
          if (!rt.welcome[lc]) rt.welcome[lc] = DEFAULT_RAMADAN_WELCOME[lc];
        });
      }
    }
    const SR_KEYS = ["ramadan", "eid_fitr", "eid_adha", "dhul_hijjah", "muharram_ashura", "rajab_shaban", "friday_sunnah"];
    const SR_PRIO_DEF = { ramadan: true, eid_fitr: true, eid_adha: true, dhul_hijjah: false, muharram_ashura: false, rajab_shaban: false, friday_sunnah: false };
    if (!obj.settings.seasonalReminders || typeof obj.settings.seasonalReminders !== "object") {
      obj.settings.seasonalReminders = { modes: {}, priorities: {}, disabledIds: [] };
    }
    const srObj = obj.settings.seasonalReminders;
    if (!srObj.modes || typeof srObj.modes !== "object") srObj.modes = {};
    if (!srObj.priorities || typeof srObj.priorities !== "object") srObj.priorities = {};
    if (!Array.isArray(srObj.disabledIds)) srObj.disabledIds = [];
    SR_KEYS.forEach((pk) => {
      if (!["auto", "force_on", "disabled"].includes(srObj.modes[pk])) srObj.modes[pk] = "auto";
      if (typeof srObj.priorities[pk] !== "boolean") srObj.priorities[pk] = !!SR_PRIO_DEF[pk];
    });
    if ((!Array.isArray(obj.settings.donationCampaigns) || !obj.settings.donationCampaigns.length) && DEFAULT_DONATION_CAMPAIGNS.length) {
      obj.settings.donationCampaigns = JSON.parse(JSON.stringify(DEFAULT_DONATION_CAMPAIGNS));
    } else if (!Array.isArray(obj.settings.donationCampaigns)) {
      obj.settings.donationCampaigns = [];
    }
    if ((!Array.isArray(obj.settings.halalPlaces) || !obj.settings.halalPlaces.length) && DEFAULT_HALAL_PLACES.length) {
      obj.settings.halalPlaces = JSON.parse(JSON.stringify(DEFAULT_HALAL_PLACES));
    } else if (Array.isArray(obj.settings.halalPlaces) && DEFAULT_HALAL_PLACES.length) {
      if (!obj.settings.halalPlaces.some(h => h && (h.id === "hl_kamils" || /kamils/i.test(h.name || "")))) {
        obj.settings.halalPlaces.unshift(JSON.parse(JSON.stringify(DEFAULT_HALAL_PLACES[0])));
      }
      if (!obj.settings.halalPlaces.some(h => h && (h.id === "hl_heria" || /heria|havnegata\s*20/i.test((h.name || "") + " " + (h.address || ""))))) {
        const heriaDef = DEFAULT_HALAL_PLACES.find(d => d.id === "hl_heria");
        if (heriaDef) obj.settings.halalPlaces.splice(1, 0, JSON.parse(JSON.stringify(heriaDef)));
      }
    } else if (!Array.isArray(obj.settings.halalPlaces)) {
      obj.settings.halalPlaces = [];
    }
    if (!obj.settings.janazah || typeof obj.settings.janazah !== "object") {
      obj.settings.janazah = JSON.parse(JSON.stringify(DEFAULT_JANAZAH_CONFIG));
    }
    if (!Number(obj.settings.zakatGoldNok)) obj.settings.zakatGoldNok = 950;
    if (!Number(obj.settings.zakatSilverNok)) obj.settings.zakatSilverNok = 12;
    if (!Number(obj.settings.zakatFitrNok)) obj.settings.zakatFitrNok = 120;
    if (!Array.isArray(obj.settings.deals)) obj.settings.deals = [];
    if (!obj.settings.qafUrl) obj.settings.qafUrl = "https://qaf.ai/";
    if (obj.settings.qafApiEndpoint === undefined) obj.settings.qafApiEndpoint = "";
    if (!Array.isArray(obj.settings.customEncyclopedia)) obj.settings.customEncyclopedia = [];
    if (!obj.settings.recurringDonation || typeof obj.settings.recurringDonation !== "object") {
      obj.settings.recurringDonation = {
        enabled: true,
        amounts: [100, 200, 300, 500],
        vippsRecurringUrl: "",
        vippsRecurringApiUrl: "",
        avtaleGiroKid: "",
        taxDeductibleEnabled: false
      };
    }
    if (!Array.isArray(obj.recurringPledges)) obj.recurringPledges = [];
    if (!obj.settings.contactEmails || typeof obj.settings.contactEmails !== "object") {
      obj.settings.contactEmails = {
        general: "post@norkultursenter.no",
        membership: "medlem@norkultursenter.no",
        suggestions: "styre@norkultursenter.no",
        help: "sosialt@norkultursenter.no",
        noreply: "noreply@norkultursenter.no",
        webhookUrl: ""
      };
    } else {
      const ce = obj.settings.contactEmails;
      if (!ce.general || (String(ce.general || "").trim().toLowerCase() === ("med" + "ia@norkultursenter.no"))) ce.general = "post@norkultursenter.no";
      if (!ce.membership || (String(ce.membership || "").trim().toLowerCase() === ("med" + "ia@norkultursenter.no"))) ce.membership = "medlem@norkultursenter.no";
      if (!ce.suggestions || ce.suggestions === "post@norkultursenter.no" || (String(ce.suggestions || "").trim().toLowerCase() === ("med" + "ia@norkultursenter.no"))) ce.suggestions = "styre@norkultursenter.no";
      if (!ce.help || ce.help === "post@norkultursenter.no" || (String(ce.help || "").trim().toLowerCase() === ("med" + "ia@norkultursenter.no"))) ce.help = "sosialt@norkultursenter.no";
      if (!ce.noreply || (String(ce.noreply || "").trim().toLowerCase() === ("med" + "ia@norkultursenter.no"))) ce.noreply = "noreply@norkultursenter.no";
      if (typeof ce.webhookUrl !== "string") ce.webhookUrl = "";
    }
    if (!Array.isArray(obj.settings.customLeisurePlaces)) obj.settings.customLeisurePlaces = [];
    if (!obj.settings.mosqueRenovation || typeof obj.settings.mosqueRenovation !== "object") {
      obj.settings.mosqueRenovation = DEFAULT_MOSQUE_RENOVATION.visionIntro ? JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION)) : {};
    } else if (DEFAULT_MOSQUE_RENOVATION.visionIntro) {
      const mr = obj.settings.mosqueRenovation;
      if (!mr.visionIntro) mr.visionIntro = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION.visionIntro));
      if (!mr.interiorDesc) mr.interiorDesc = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION.interiorDesc));
      if (!mr.exteriorDesc) mr.exteriorDesc = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION.exteriorDesc));
      if (!mr.planIntro) mr.planIntro = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION.planIntro));
      if (!Array.isArray(mr.phases) || !mr.phases.length) mr.phases = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION.phases));
    }
    const defMqLayout = {
      showVisionBanner: true,
      showInterior: true,
      showInteriorZones: true,
      showExterior: true,
      showExteriorZones: true,
      showSvgFallback: true,
      showSupportCta: true,
      order: "interior_first",
      gridMode: "stacked"
    };
    const curMqL = (obj.settings.mosqueRenovation && obj.settings.mosqueRenovation.layout && typeof obj.settings.mosqueRenovation.layout === "object")
      ? obj.settings.mosqueRenovation.layout
      : {};
    obj.settings.mosqueRenovation.layout = {
      showVisionBanner: typeof curMqL.showVisionBanner === "boolean" ? curMqL.showVisionBanner : defMqLayout.showVisionBanner,
      showInterior: typeof curMqL.showInterior === "boolean" ? curMqL.showInterior : defMqLayout.showInterior,
      showInteriorZones: typeof curMqL.showInteriorZones === "boolean" ? curMqL.showInteriorZones : defMqLayout.showInteriorZones,
      showExterior: typeof curMqL.showExterior === "boolean" ? curMqL.showExterior : defMqLayout.showExterior,
      showExteriorZones: typeof curMqL.showExteriorZones === "boolean" ? curMqL.showExteriorZones : defMqLayout.showExteriorZones,
      showSvgFallback: typeof curMqL.showSvgFallback === "boolean" ? curMqL.showSvgFallback : defMqLayout.showSvgFallback,
      showSupportCta: typeof curMqL.showSupportCta === "boolean" ? curMqL.showSupportCta : defMqLayout.showSupportCta,
      order: curMqL.order === "exterior_first" ? "exterior_first" : "interior_first",
      gridMode: curMqL.gridMode === "side_by_side" ? "side_by_side" : "stacked"
    };
    if (!Array.isArray(obj.settings.mosqueRenovation.customInteriorZones)) obj.settings.mosqueRenovation.customInteriorZones = [];
    if (!Array.isArray(obj.settings.mosqueRenovation.customExteriorZones)) obj.settings.mosqueRenovation.customExteriorZones = [];
    if (!Array.isArray(obj.settings.fuelStations) || !obj.settings.fuelStations.length) {
      obj.settings.fuelStations = JSON.parse(JSON.stringify(DEFAULT_FUEL_STATIONS));
    }
    if (!obj.settings.siteCms || typeof obj.settings.siteCms !== "object") {
      obj.settings.siteCms = {};
    }
    const sc = obj.settings.siteCms;
    if (!sc.textOverrides || typeof sc.textOverrides !== "object") sc.textOverrides = {};
    if (!sc.weeklyStoreOverrides || typeof sc.weeklyStoreOverrides !== "object") sc.weeklyStoreOverrides = {};
    if (!Array.isArray(sc.customWeeklyStores)) sc.customWeeklyStores = [];
    if (!sc.harstadOverrides || typeof sc.harstadOverrides !== "object") sc.harstadOverrides = {};
    if (!sc.encyclopediaOverrides || typeof sc.encyclopediaOverrides !== "object") sc.encyclopediaOverrides = {};
    if (!sc.enumOverrides || typeof sc.enumOverrides !== "object") sc.enumOverrides = {};
    if (!Array.isArray(sc.customEnums)) sc.customEnums = [];
    if (!obj.settings.guideVideos || typeof obj.settings.guideVideos !== "object") {
      obj.settings.guideVideos = {};
    }
    ["islam", "wudu", "prayer"].forEach(gk => {
      if (!obj.settings.guideVideos[gk] || typeof obj.settings.guideVideos[gk] !== "object") {
        obj.settings.guideVideos[gk] = {};
      }
      LANGS.forEach(l => {
        if (typeof obj.settings.guideVideos[gk][l] !== "string") obj.settings.guideVideos[gk][l] = "";
      });
      if (typeof obj.settings.guideVideos[gk].ccFallback !== "string") obj.settings.guideVideos[gk].ccFallback = "";
    });
    if ((!Array.isArray(obj.settings.annualArchive) || !obj.settings.annualArchive.length) && DEFAULT_ANNUAL_ARCHIVE.length) {
      obj.settings.annualArchive = JSON.parse(JSON.stringify(DEFAULT_ANNUAL_ARCHIVE));
    } else if (!Array.isArray(obj.settings.annualArchive)) {
      obj.settings.annualArchive = [];
    }
    hydrateBoardStructure(obj);
    return obj;
  }


  const DEFAULT_NEWS_CAT_I18N = {
    general: { nb: "Generelt", en: "General", ar: "عام", ur: "عمومی", fa: "عمومی", ps: "عمومي", so: "Guud", tr: "Genel", ku: "Giştî" },
    quran: { nb: "Koranskolen", en: "Quran School", ar: "مدرسة القرآن", ur: "قرآن اسکول", fa: "مکتب قرآن", ps: "د قرآن مدرسه", so: "Dugsiga Quraanka", tr: "Kur'an Okulu", ku: "Dibistana Quranê" },
    ramadan: { nb: "Ramadan", en: "Ramadan", ar: "رمضان", ur: "رمضان", fa: "رمضان", ps: "رمضان", so: "Ramadaan", tr: "Ramazan", ku: "Remezan" },
    eid: { nb: "Høytid & Id", en: "Eid & Holidays", ar: "الأعياد", ur: "عید اور تہوار", fa: "اعیاد", ps: "اخترونه", so: "Ciidaha", tr: "Bayramlar", ku: "Cejn" },
    women: { nb: "Kvinner & Familie", en: "Women & Family", ar: "النساء والأسرة", ur: "خواتین اور خاندان", fa: "زنان و خانواده", ps: "ښځې او کورنۍ", so: "Dumarka & Qoyska", tr: "Kadın & Aile", ku: "Jin & Malbat" },
    youth: { nb: "Barn & Ungdom", en: "Children & Youth", ar: "الأطفال والشباب", ur: "بچے اور نوجوان", fa: "کودکان و جوانان", ps: "ماشومان او ځوانان", so: "Carruurta & Dhallinyarada", tr: "Çocuk & Gençlik", ku: "Zarok & Ciwan" },
    social: { nb: "Sosialt & Fellesskap", en: "Social & Community", ar: "اجتماعي", ur: "سماجی", fa: "اجتماعی", ps: "ټولنیز", so: "Bulsho", tr: "Sosyal", ku: "Civakî" },
    events: { nb: "Arrangementer", en: "Events", ar: "الفعاليات", ur: "تقریبات", fa: "برنامه‌ها", ps: "پروګرامونه", so: "Munaasabadaha", tr: "Etkinlikler", ku: "Çalakî" }
  };

  function fillMissingLangMap(targetObj, defaultObj) {
    if (!targetObj || typeof targetObj !== "object" || !defaultObj || typeof defaultObj !== "object") return;
    LANGS.forEach(l => {
      const cur = String(targetObj[l] || "").trim();
      const defVal = String(defaultObj[l] || "").trim();
      const nbVal = String(targetObj.nb || "").trim();
      const isUntranslatedFallback = (l !== "nb" && defVal && (!cur || (isRtlCode(l) && !/[\u0600-\u06FF]/.test(cur)) || (cur === nbVal && defVal !== nbVal)));
      if (isUntranslatedFallback) {
        targetObj[l] = defVal;
      } else if (!cur && defVal) {
        targetObj[l] = defVal;
      }
    });
  }

  function hydrateAllMultilingualStore(obj) {
    if (!obj || typeof obj !== "object") return obj;
    // 1. Community Section & 3 Pillars (fixes legacy localStorage/Firestore/site-data stores missing fa/ps)
    const defComm = buildDefaultCommunitySection();
    if (!obj.communitySection || typeof obj.communitySection !== "object") {
      obj.communitySection = defComm;
    } else {
      obj.communitySection.title = obj.communitySection.title || {};
      obj.communitySection.subtitle = obj.communitySection.subtitle || {};
      fillMissingLangMap(obj.communitySection.title, defComm.title);
      fillMissingLangMap(obj.communitySection.subtitle, defComm.subtitle);
      if (Array.isArray(obj.communitySection.pillars)) {
        obj.communitySection.pillars.forEach((pl, idx) => {
          const defPl = defComm.pillars.find(d => d.id === pl.id) || defComm.pillars[idx];
          if (pl && defPl) {
            pl.title = pl.title || {};
            pl.desc = pl.desc || {};
            pl.btnLabel = pl.btnLabel || {};
            fillMissingLangMap(pl.title, defPl.title);
            fillMissingLangMap(pl.desc, defPl.desc);
            fillMissingLangMap(pl.btnLabel, defPl.btnLabel);
          }
        });
      }
    }

    // 2. Settings: News Categories, Donation Campaigns, Halal Places, Janazah, Mosque Renovation
    obj.settings = obj.settings || {};
    if (Array.isArray(obj.settings.newsCategories)) {
      obj.settings.newsCategories.forEach(cat => {
        if (!cat || !cat.key) return;
        cat.labels = cat.labels || {};
        const defCat = DEFAULT_NEWS_CAT_I18N[String(cat.key).toLowerCase()];
        if (defCat) fillMissingLangMap(cat.labels, defCat);
      });
    }
    if (Array.isArray(obj.settings.donationCampaigns)) {
      obj.settings.donationCampaigns.forEach(c => {
        const defC = DEFAULT_DONATION_CAMPAIGNS.find(d => d.id === c.id);
        if (c && defC) {
          c.title = c.title || {};
          c.desc = c.desc || {};
          fillMissingLangMap(c.title, defC.title);
          fillMissingLangMap(c.desc, defC.desc);
        }
      });
    }
    if (Array.isArray(obj.settings.halalPlaces)) {
      obj.settings.halalPlaces.forEach(h => {
        const defH = DEFAULT_HALAL_PLACES.find(d => d.id === h.id || (h.name && d.name && h.name.toLowerCase() === d.name.toLowerCase()));
        if (h && defH && defH.note) {
          h.note = h.note || {};
          fillMissingLangMap(h.note, defH.note);
        }
      });
    }
    if (obj.settings.janazah && typeof obj.settings.janazah === "object") {
      obj.settings.janazah.contactName = obj.settings.janazah.contactName || {};
      obj.settings.janazah.cemeteryNote = obj.settings.janazah.cemeteryNote || {};
      fillMissingLangMap(obj.settings.janazah.contactName, DEFAULT_JANAZAH_CONFIG.contactName);
      fillMissingLangMap(obj.settings.janazah.cemeteryNote, DEFAULT_JANAZAH_CONFIG.cemeteryNote);
    }
    if (obj.settings.mosqueRenovation && typeof obj.settings.mosqueRenovation === "object" && DEFAULT_MOSQUE_RENOVATION.visionIntro) {
      const mr = obj.settings.mosqueRenovation;
      ["visionIntro", "interiorDesc", "exteriorDesc", "planIntro"].forEach(k => {
        mr[k] = mr[k] || {};
        fillMissingLangMap(mr[k], DEFAULT_MOSQUE_RENOVATION[k]);
      });
      if (Array.isArray(mr.phases)) {
        mr.phases.forEach((ph, idx) => {
          const defPh = (DEFAULT_MOSQUE_RENOVATION.phases || []).find(d => d.id === ph.id) || (DEFAULT_MOSQUE_RENOVATION.phases || [])[idx];
          if (ph && defPh) {
            ph.title = ph.title || {};
            ph.desc = ph.desc || {};
            fillMissingLangMap(ph.title, defPh.title);
            fillMissingLangMap(ph.desc, defPh.desc);
          }
        });
      }
    }
    if (Array.isArray(obj.settings.annualArchive)) {
      obj.settings.annualArchive.forEach(doc => {
        const defDoc = DEFAULT_ANNUAL_ARCHIVE.find(d => d.id === doc.id);
        if (doc && defDoc) {
          doc.title = doc.title || {};
          doc.summary = doc.summary || {};
          fillMissingLangMap(doc.title, defDoc.title);
          fillMissingLangMap(doc.summary, defDoc.summary);
        }
      });
    }
    obj.gallery = mergeGallerySafe(obj.gallery, obj.gallery, obj.news, obj.visibility);
    return obj;
  }

  let STORE = stripLegacyBuildingNameInStore(hydrateAllMultilingualStore(hydrateCommunityToolsDefaults(hydrateStaticPagesLangs(migrateLegacyIcons(loadStore())))));
  STORE.greetings = hydrateGreetingsLangs(STORE.greetings || DEFAULT_GREETINGS);


  function logAdminAction(actionKey, detail) {
    try {
      const sess = getCurrentAdminSession();
      const actor = (sess && (sess.displayName || sess.username)) || "admin";
      STORE.adminActivityLog = Array.isArray(STORE.adminActivityLog) ? STORE.adminActivityLog : [];
      STORE.adminActivityLog.unshift({
        ts: new Date().toISOString().replace("T", " ").slice(0, 16),
        user: actor,
        action: String(actionKey || "save"),
        detail: String(detail || "").slice(0, 120)
      });
      if (STORE.adminActivityLog.length > 50) STORE.adminActivityLog.length = 50;
      if (isSuperAdmin() && window.NKS_FIREBASE && typeof window.NKS_FIREBASE.syncAuditLogPrivate === "function") {
        window.NKS_FIREBASE.syncAuditLogPrivate(STORE.adminActivityLog);
      }
    } catch {}
  }

  function formatHarstadNowStamp() {
    try {
      const d = new Date();
      const parts = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Europe/Oslo",
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit",
        hour12: false
      }).format(d);
      return String(parts).replace("T", " ").slice(0, 19);
    } catch {
      return new Date().toISOString().replace("T", " ").slice(0, 19);
    }
  }

  function logPublicationEvent(action, section, title, itemId, detail) {
    try {
      const sess = getCurrentAdminSession();
      const actorName = (sess && (sess.displayName || sess.username)) || "admin";
      const actorUser = (sess && sess.username) || "admin";
      STORE.publicationsAuditLog = Array.isArray(STORE.publicationsAuditLog) ? STORE.publicationsAuditLog : [];
      const cleanTitle = String(title || itemId || "—").replace(/\s+/g, " ").trim().slice(0, 140);
      const cleanDetail = String(detail || "").replace(/\s+/g, " ").trim().slice(0, 180);
      const _pubEntry = {
        id: "pa_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
        ts: formatHarstadNowStamp(),
        createdAtMs: Date.now(),
        user: actorName,
        username: actorUser,
        action: String(action || "edit"), // add | edit | delete | restore
        section: String(section || "news"), // news | ticker | dhikr | greetings | gallery | deals | encyclopedia | mosque
        title: cleanTitle,
        itemId: String(itemId || "").slice(0, 80),
        detail: cleanDetail
      };
      STORE.publicationsAuditLog.unshift(_pubEntry);
      let _cloudPushP = Promise.resolve(false);
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushPubAuditEntry === "function") {
        _cloudPushP = window.NKS_FIREBASE.pushPubAuditEntry(_pubEntry);
      }
      if (STORE.publicationsAuditLog.length > 500) {
        STORE.publicationsAuditLog.length = 500;
      }
      // Persist privately in localStorage (never exported to public site-data.js)
      try {
        const snap = { ...STORE };
        if (snap.settings && Array.isArray(snap.settings.adminUsers)) {
          snap.settings = {
            ...snap.settings,
            adminUsers: snap.settings.adminUsers.map(u => {
              if (!u || typeof u !== "object") return u;
              const c = { ...u }; delete c.vaultPw; return c;
            })
          };
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(snap));
      } catch {}
      return _cloudPushP;
    } catch {
      return Promise.resolve(false);
    }
  }

  function mergeCloudPubAuditItems(cloudItems) {
    if (!Array.isArray(cloudItems) || !cloudItems.length) return 0;
    const cur = Array.isArray(STORE.publicationsAuditLog) ? STORE.publicationsAuditLog : [];
    const byId = new Map();
    cur.forEach(it => { if (it && it.id) byId.set(it.id, it); });
    let added = 0;
    cloudItems.forEach(it => {
      if (it && it.id && !byId.has(it.id)) {
        byId.set(it.id, it);
        added++;
      }
    });
    const merged = Array.from(byId.values()).sort((a, b) => {
      const ta = Number(a.createdAtMs) || Date.parse(String(a.ts || "").replace(" ", "T")) || 0;
      const tb = Number(b.createdAtMs) || Date.parse(String(b.ts || "").replace(" ", "T")) || 0;
      return tb - ta;
    }).slice(0, 500);
    STORE.publicationsAuditLog = merged;
    try {
      const snap = { ...STORE };
      if (snap.settings && Array.isArray(snap.settings.adminUsers)) {
        snap.settings = {
          ...snap.settings,
          adminUsers: snap.settings.adminUsers.map(u => {
            if (!u || typeof u !== "object") return u;
            const c = { ...u }; delete c.vaultPw; return c;
          })
        };
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snap));
    } catch {}
    return added;
  }

  function isCloudStorageUploadActive() {
    if (!STORE || !STORE.settings) return false;
    if (STORE.settings.firebaseStorageEnabled === false) return false;
    const hasBucket = !!(String(STORE.settings.firebaseStorageBucket || "").trim()
      || (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.getResolvedStorageBucket === "function" && window.NKS_FIREBASE.getResolvedStorageBucket()));
    return hasBucket && !!(window.NKS_FIREBASE && typeof window.NKS_FIREBASE.uploadDataUrl === "function");
  }

  async function uploadMediaToCloudOrKeep(dataUrl, folderName, fileNameHint, onProgress) {
    if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:")) return dataUrl;
    if (!isCloudStorageUploadActive()) return dataUrl;
    try {
      const bucket = String((STORE.settings && STORE.settings.firebaseStorageBucket) || "").trim();
      const cloudUrl = await window.NKS_FIREBASE.uploadDataUrl(dataUrl, folderName || "uploads", bucket, fileNameHint, onProgress);
      if (cloudUrl && /^https:\/\//i.test(cloudUrl)) return cloudUrl;
    } catch {}
    return dataUrl;
  }

  async function cleanupOrphanCloudUrls(urls) {
    try {
      if (!Array.isArray(urls) || !urls.length) return 0;
      if (!window.NKS_FIREBASE || typeof window.NKS_FIREBASE.deleteStorageUrl !== "function") return 0;
      const bucket = String((STORE.settings && STORE.settings.firebaseStorageBucket) || "").trim();
      let deleted = 0;
      for (const u of urls) {
        if (typeof u === "string" && /^https:\/\/firebasestorage\.googleapis\.com\//i.test(u)) {
          const ok = await window.NKS_FIREBASE.deleteStorageUrl(u, bucket);
          if (ok) deleted++;
        }
      }
      return deleted;
    } catch {
      return 0;
    }
  }

  // Firebase Cloud Storage Upload Adapter (automatically uses configured bucket or Firebase project default)
  window.NKS_STORAGE_UPLOAD = async function (fileOrBlob, folderName) {
    try {
      if (STORE.settings && STORE.settings.firebaseStorageEnabled === false) return null;
      const bucket = String((STORE.settings && STORE.settings.firebaseStorageBucket) || "").trim();
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.uploadStorageFile === "function") {
        return await window.NKS_FIREBASE.uploadStorageFile(fileOrBlob, folderName || "uploads", bucket);
      }
    } catch {}
    return null;
  };

  const _ADMIN_CLIENT_ID = "adm_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  let _admFormDirty = false;
  let _admSyncTimer = null;
  let _admSyncState = {
    status: (typeof navigator !== "undefined" && navigator.onLine === false) ? "offline" : "synced",
    lastSavedAt: 0,
    lastScope: ""
  };
  let _admConflictNotice = null; // { scope, by, at }

  function getAdminSyncState() {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return { ..._admSyncState, status: "offline" };
    }
    return { ..._admSyncState };
  }
  function setAdminSyncStatus(status, scopeLbl) {
    _admSyncState.status = status;
    if (status === "synced") _admSyncState.lastSavedAt = Date.now();
    if (scopeLbl) _admSyncState.lastScope = scopeLbl;
    window.__NKS_SYNC_STATE = getAdminSyncState();
    if (window.__NKS_ADM_UI) {
      if (typeof window.__NKS_ADM_UI.updatePerfChip === "function") { try { window.__NKS_ADM_UI.updatePerfChip(getLang()); } catch {} }
      if (typeof window.__NKS_ADM_UI.syncStickySaveBar === "function") { try { window.__NKS_ADM_UI.syncStickySaveBar(); } catch {} }
    }
  }
  function getAdminConflictNotice() {
    return _admConflictNotice;
  }
  function clearAdminConflictNotice() {
    _admConflictNotice = null;
    const b = document.getElementById("admin-cloud-sync-banner");
    if (b && b.dataset.conflictBanner === "1") {
      b.style.display = "none";
      b.innerHTML = "";
      delete b.dataset.conflictBanner;
    }
  }
  if (typeof window !== "undefined") {
    window.addEventListener("offline", () => setAdminSyncStatus("offline"));
    window.addEventListener("online", () => {
      setAdminSyncStatus("synced");
      if (isLoggedIn() && window.NKS_FIREBASE && typeof window.NKS_FIREBASE.schedulePush === "function") {
        try { window.NKS_FIREBASE.schedulePush(["settings"]); } catch {}
      }
    });
  }

  function markAdminDirty() {
    _admFormDirty = true;
    if (window.__NKS_ADM_UI) {
      if (typeof window.__NKS_ADM_UI.updatePerfChip === "function") { try { window.__NKS_ADM_UI.updatePerfChip(getLang()); } catch {} }
      if (typeof window.__NKS_ADM_UI.syncStickySaveBar === "function") { try { window.__NKS_ADM_UI.syncStickySaveBar(); } catch {} }
    }
  }
  function clearAdminDirty() {
    _admFormDirty = false;
    if (window.__NKS_ADM_UI) {
      if (typeof window.__NKS_ADM_UI.updatePerfChip === "function") { try { window.__NKS_ADM_UI.updatePerfChip(getLang()); } catch {} }
      if (typeof window.__NKS_ADM_UI.syncStickySaveBar === "function") { try { window.__NKS_ADM_UI.syncStickySaveBar(); } catch {} }
    }
  }
  function isAdminFormDirty() {
    return _admFormDirty;
  }

  function stampSectionRevisions(patchScope) {
    if (!STORE || typeof STORE !== "object") return;
    STORE.settings = STORE.settings || {};
    STORE.settings.sectionRevs = (STORE.settings.sectionRevs && typeof STORE.settings.sectionRevs === "object")
      ? STORE.settings.sectionRevs
      : {};
    const sess = getCurrentAdminSession();
    const by = (sess && (sess.displayName || sess.username)) || "admin";
    const now = Date.now();
    const scopes = Array.isArray(patchScope) && patchScope.length
      ? patchScope
      : (typeof patchScope === "string" && patchScope ? [patchScope] : ["all"]);
    scopes.forEach(sc => {
      STORE.settings.sectionRevs[String(sc)] = { at: now, by, clientId: _ADMIN_CLIENT_ID };
    });
  }


  function getStorageQuotaMetrics() {
    let bytes = 0;
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || "";
      bytes = raw.length * 2; // UTF-16 code units in browser localStorage
    } catch {
      try { bytes = JSON.stringify(STORE || {}).length * 2; } catch { bytes = 0; }
    }
    let base64Count = 0;
    let base64Bytes = 0;
    const countDataUrl = (val) => {
      if (typeof val === "string" && val.startsWith("data:")) {
        base64Count += 1;
        base64Bytes += val.length;
      }
    };
    try {
      ((STORE.gallery && STORE.gallery.photos) || []).forEach((ph) => ph && countDataUrl(ph.src));
      (STORE.news || []).forEach((nw) => {
        if (!nw) return;
        countDataUrl(nw.coverImage);
        countDataUrl(nw.pdfUrl);
        if (Array.isArray(nw.inlineImages)) nw.inlineImages.forEach(countDataUrl);
      });
      (STORE.greetings || []).forEach((gr) => gr && countDataUrl(gr.image));
      ((STORE.settings && STORE.settings.deals) || []).forEach((dl) => dl && countDataUrl(dl.image));
      if (STORE.settings && STORE.settings.mosqueRenovation) {
        countDataUrl(STORE.settings.mosqueRenovation.interiorPlanImage);
        countDataUrl(STORE.settings.mosqueRenovation.exteriorPlanImage);
        countDataUrl(STORE.settings.mosqueRenovation.planPdfUrl);
      }
      ((STORE.settings && STORE.settings.annualArchive) || []).forEach((ad) => ad && countDataUrl(ad.pdfUrl));
      if (STORE.quranSchool && STORE.quranSchool.knight) countDataUrl(STORE.quranSchool.knight.photo);
    } catch {}
    const limitBytes = 5 * 1024 * 1024;
    const kb = Math.round(bytes / 1024);
    const pct = Math.min(100, Math.round((bytes / limitBytes) * 100));
    const level = kb >= 1536 ? "danger" : (kb >= 300 ? "warn" : "ok");
    return { bytes, kb, limitBytes, pct, level, base64Count, base64Kb: Math.round(base64Bytes / 1024) };
  }

  async function migrateAllBase64ToCloud() {
    if (!window.NKS_FIREBASE || typeof window.NKS_FIREBASE.uploadDataUrl !== "function") {
      return { ok: false, reason: "storage_unavailable", migrated: 0, failed: 0, freedKb: 0 };
    }
    const bucket = String((STORE.settings && STORE.settings.storageBucket) || "").trim().replace(/^gs:\/\//i, "");
    let migrated = 0, failed = 0, freedBytes = 0;
    const touched = new Set();
    const tryMig = async (obj, key, folder, scopeName, nameHint) => {
      if (!obj || typeof obj[key] !== "string" || !obj[key].startsWith("data:")) return;
      const origLen = obj[key].length;
      const url = await window.NKS_FIREBASE.uploadDataUrl(obj[key], folder, bucket, nameHint);
      if (url && /^https:\/\//i.test(url)) {
        obj[key] = url;
        migrated += 1;
        freedBytes += Math.max(0, origLen - url.length);
        touched.add(scopeName);
      } else {
        failed += 1;
      }
    };
    for (const ph of ((STORE.gallery && STORE.gallery.photos) || [])) await tryMig(ph, "src", "gallery", "gallery", "photo.webp");
    for (const nw of (STORE.news || [])) {
      await tryMig(nw, "coverImage", "news", "news", "cover.webp");
      await tryMig(nw, "pdfUrl", "news_pdf", "news", (nw && nw.pdfName) || "doc.pdf");
      if (nw && Array.isArray(nw.inlineImages)) {
        for (let k = 0; k < nw.inlineImages.length; k++) await tryMig(nw.inlineImages, k, "news", "news", "inline.webp");
      }
    }
    for (const gr of (STORE.greetings || [])) await tryMig(gr, "image", "greetings", "greetings", "greeting.webp");
    for (const dl of ((STORE.settings && STORE.settings.deals) || [])) await tryMig(dl, "image", "deals", "settings", "deal.webp");
    if (STORE.settings && STORE.settings.mosqueRenovation) {
      await tryMig(STORE.settings.mosqueRenovation, "interiorPlanImage", "mosque", "settings", "interior.webp");
      await tryMig(STORE.settings.mosqueRenovation, "exteriorPlanImage", "mosque", "settings", "exterior.webp");
      await tryMig(STORE.settings.mosqueRenovation, "planPdfUrl", "mosque_pdf", "settings", STORE.settings.mosqueRenovation.planPdfName || "plan.pdf");
    }
    for (const ad of ((STORE.settings && STORE.settings.annualArchive) || [])) {
      await tryMig(ad, "pdfUrl", "archive_pdf", "settings", (ad && ad.pdfName) || "archive.pdf");
    }
    if (STORE.quranSchool && STORE.quranSchool.knight) {
      await tryMig(STORE.quranSchool.knight, "photo", "quran", "quranSchool", "knight.webp");
    }
    const freedKb = migrated > 0 ? Math.max(1, Math.round(freedBytes / 1024)) : 0;
    if (migrated > 0) {
      logAdminAction("storage_cloud_migrate", `${migrated} files (-${freedKb} KB)`);
      saveStore(false, Array.from(touched));
    }
    return { ok: migrated > 0 || failed === 0, migrated, failed, freedKb };
  }

  const NKS_SNAP_KEY = "nks_admin_snapshots_v1";
  const NKS_SNAP_MAX = 5;
  let _lastAutoSnapAt = 0;

  function _stripHeavyDataUrls(obj) {
    try {
      const clone = JSON.parse(JSON.stringify(obj));
      const cleanStr = (v) => (typeof v === "string" && v.startsWith("data:") && v.length > 45000) ? "" : v;
      if (clone.gallery && Array.isArray(clone.gallery.photos)) {
        clone.gallery.photos = clone.gallery.photos.map(p => p ? { ...p, src: cleanStr(p.src) } : p);
      }
      if (Array.isArray(clone.news)) {
        clone.news = clone.news.map(n => n ? { ...n, image: cleanStr(n.image), coverImage: cleanStr(n.coverImage), pdfUrl: cleanStr(n.pdfUrl) } : n);
      }
      if (Array.isArray(clone.greetings)) {
        clone.greetings = clone.greetings.map(g => g ? { ...g, image: cleanStr(g.image) } : g);
      }
      return clone;
    } catch { return null; }
  }

  function getAdminSnapshots() {
    try {
      const raw = localStorage.getItem(NKS_SNAP_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }

  function captureAdminSnapshot(reasonLabel, force) {
    try {
      if (!isLoggedIn()) return false;
      const now = Date.now();
      if (!force && (now - _lastAutoSnapAt) < 45000) return false;
      _lastAutoSnapAt = now;
      const sess = getCurrentAdminSession();
      const by = (sess && (sess.displayName || sess.username)) || "admin";
      const d = new Date(now);
      const pad = (n) => String(n).padStart(2, "0");
      const tsLabel = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
      const payload = _stripHeavyDataUrls({
        news: STORE.news || [],
        ticker: STORE.ticker || [],
        customWisdom: STORE.customWisdom || [],
        greetings: STORE.greetings || [],
        gallery: STORE.gallery || {},
        board: STORE.board || [],
        settings: STORE.settings || {},
        visibility: STORE.visibility || {},
        quranSchool: STORE.quranSchool || {},
        communitySection: STORE.communitySection || {}
      });
      if (!payload) return false;
      const entry = {
        id: "snap_" + now.toString(36),
        ts: now,
        tsLabel,
        by,
        reason: String(reasonLabel || "Auto-Save").slice(0, 60),
        counts: {
          news: (STORE.news || []).length,
          greetings: (STORE.greetings || []).length,
          gallery: ((STORE.gallery && STORE.gallery.photos) || []).length,
          board: (STORE.board || []).length
        },
        data: payload
      };
      const list = [entry, ...getAdminSnapshots()].slice(0, NKS_SNAP_MAX);
      for (let keep = list.length; keep >= 1; keep--) {
        try {
          localStorage.setItem(NKS_SNAP_KEY, JSON.stringify(list.slice(0, keep)));
          return true;
        } catch {}
      }
    } catch {}
    return false;
  }

  function restoreAdminSnapshot(snapId) {
    if (!isSuperAdmin()) return false;
    const list = getAdminSnapshots();
    const hit = list.find(s => s && s.id === snapId);
    if (!hit || !hit.data) return false;
    captureAdminSnapshot("Before Restore", true);
    const d = hit.data;
    if (Array.isArray(d.news)) STORE.news = d.news;
    if (Array.isArray(d.ticker)) STORE.ticker = d.ticker;
    if (Array.isArray(d.customWisdom)) STORE.customWisdom = d.customWisdom;
    if (Array.isArray(d.greetings)) STORE.greetings = d.greetings;
    if (d.gallery && typeof d.gallery === "object") STORE.gallery = d.gallery;
    if (Array.isArray(d.board)) STORE.board = d.board;
    if (d.settings && typeof d.settings === "object") STORE.settings = { ...STORE.settings, ...d.settings };
    if (d.visibility && typeof d.visibility === "object") STORE.visibility = mergeVisibility(d.visibility);
    if (d.quranSchool && typeof d.quranSchool === "object") STORE.quranSchool = d.quranSchool;
    if (d.communitySection && typeof d.communitySection === "object") STORE.communitySection = d.communitySection;
    saveStore(false, "restore");
    if (typeof logPublicationEvent === "function") {
      logPublicationEvent("restore", "system", hit.tsLabel || snapId, hit.reason || "Snapshot Restore", snapId);
    }
    return true;
  }

  function saveStore(skipCloudPush, patchScope) {
    if (!skipCloudPush && isLoggedIn() && patchScope !== "restore") captureAdminSnapshot(patchScope ? String(patchScope) : "Save", false);
    _admFormDirty = false;
    if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.syncStickySaveBar === "function") { try { window.__NKS_ADM_UI.syncStickySaveBar(); } catch {} }
    if (!skipCloudPush && isLoggedIn()) {
      stampSectionRevisions(patchScope);
    }
    try {
      const storeForLocal = (STORE.settings && Array.isArray(STORE.settings.adminUsers) && STORE.settings.adminUsers.some(u => u && u.vaultPw))
        ? {
            ...STORE,
            settings: {
              ...STORE.settings,
              adminUsers: STORE.settings.adminUsers.map(u => {
                if (!u || typeof u !== "object") return u;
                const copy = { ...u };
                delete copy.vaultPw;
                return copy;
              })
            }
          }
        : STORE;
      const serializedLocal = JSON.stringify(storeForLocal);
      try {
        localStorage.setItem(STORAGE_KEY, serializedLocal);
      } catch (firstErr) {
        // Auto-reclaim transient local cache keys on QuotaExceededError before retrying once
        try {
          ["nks_last_lhc_result", "nks_seen_deals_fp", "nks_harstad_v9_store", "nks_harstad_v8_store"].forEach((k) => {
            try { localStorage.removeItem(k); } catch {}
          });
        } catch {}
        localStorage.setItem(STORAGE_KEY, serializedLocal);
      }
    } catch (e) {
      const stFullMap = {
        nb: "Lagringsplassen i nettleseren er nesten full (store bilder/PDF). Bruk knappen for å flytte Base64-bilder til Cloud Storage.",
        en: "Browser storage is nearly full (large images/PDF). Use the 1-tap Cloud Storage migration button to free space.",
        ar: "مساحة التخزين في المتصفح ممتلئة تقريباً (صور/PDF كبيرة). استخدم زر الترحيل بنقرة واحدة إلى Cloud Storage لتحرير المساحة.",
        so: "Kaydka biraawsarka wuu buuxsamayaa (sawirro/PDF waaweyn). Isticmaal badhanka u-wareejinta Cloud Storage.",
        tr: "Tarayıcı depolama alanı dolmak üzere (büyük görsel/PDF). Alan açmak için Cloud Storage aktarım düğmesini kullanın.",
        ku: "Cihê hilanîna gerokê hema tije ye (wêne/PDF mezin). Bişkojka veguhestina Cloud Storage bikar bîne.",
        ur: "براؤزر کی اسٹوریج تقریباً بھر چکی ہے (بڑی تصاویر/PDF)۔ جگہ خالی کرنے کے لیے Cloud Storage منتقلی بٹن استعمال کریں۔",
        fa: "فضای ذخیره‌سازی مرورگر تقریباً پر شده است (تصاویر/PDF بزرگ). از دکمه انتقال به Cloud Storage استفاده کنید.",
        ps: "د براوزر د ذخیره کولو ځای نږدې ډک دی (لوی انځورونه/PDF). د Cloud Storage ته د لېږد تڼۍ وکاروئ."
      };
      if (typeof window.NKS_TOAST === "function") {
        window.NKS_TOAST(`⚠️ ${stFullMap[getLang()] || stFullMap.nb}`, "warn", 6500);
      } else {
        alert(stFullMap[getLang()] || stFullMap.nb);
      }
    }
    const _admOpenEl = document.getElementById("modal-admin-panel");
    const _admIsOpen = Boolean(_admOpenEl && _admOpenEl.classList.contains("open"));
    if (_admIsOpen) {
      window.__NKS_PENDING_UI_REFRESH = true;
      if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.updatePerfChip === "function") {
        try { window.__NKS_ADM_UI.updatePerfChip(getLang()); } catch {}
      }
    } else if (typeof window.NKS_REFRESH_UI === "function") {
      window.__NKS_PENDING_UI_REFRESH = false;
      window.NKS_REFRESH_UI();
    }
    if (!skipCloudPush && isLoggedIn()) {
      const scopeList = Array.isArray(patchScope) ? patchScope.slice() : (patchScope ? [patchScope] : ["all"]);
      const scopeTag = scopeList.join(",");
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        setAdminSyncStatus("offline", scopeTag);
      } else if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.schedulePush === "function") {
        setAdminSyncStatus("saving", scopeTag);
        // Ensure sectionRevs inside settings rides along whenever scoped save runs
        const pushArg = (Array.isArray(patchScope) && patchScope.length)
          ? (patchScope.includes("settings") ? patchScope : [...patchScope, "settings"])
          : (patchScope || "all");
        window.NKS_FIREBASE.schedulePush(pushArg);
        if (_admSyncTimer) clearTimeout(_admSyncTimer);
        _admSyncTimer = setTimeout(() => {
          if (_admSyncState.status === "saving") setAdminSyncStatus("synced", scopeTag);
        }, 1600);
      } else {
        setAdminSyncStatus("local", scopeTag);
      }
    }
  }

  function applyCloudUpdate(patch) {
    if (!patch || typeof patch !== "object") return;
    window.__NKS_CLOUD_SYNCED = true;
    // Concurrent Edit Revision Guard: detect if another admin session saved newer edits while this admin panel is open
    try {
      const admOpen = document.getElementById("modal-admin-panel");
      const incRevs = patch.settings && patch.settings.sectionRevs;
      const curRevs = (STORE.settings && STORE.settings.sectionRevs) || {};
      if (admOpen && admOpen.classList.contains("open") && isLoggedIn() && incRevs && typeof incRevs === "object") {
        let newestConflict = null;
        Object.keys(incRevs).forEach(sc => {
          const r = incRevs[sc];
          const localR = curRevs[sc];
          if (!r || !r.at || r.clientId === _ADMIN_CLIENT_ID) return;
          const localAt = (localR && localR.at) ? Number(localR.at) : 0;
          if (Number(r.at) > localAt) {
            if (!newestConflict || Number(r.at) > newestConflict.at) {
              newestConflict = { scope: sc, by: String(r.by || "admin"), at: Number(r.at) };
            }
          }
        });
        if (newestConflict) {
          _admConflictNotice = newestConflict;
          if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.showConflictBanner === "function") {
            setTimeout(() => window.__NKS_ADM_UI.showConflictBanner(newestConflict), 60);
          }
        }
      }
    } catch {}
    setAdminSyncStatus("synced");
    // Preserve strictly private local members list (GDPR)
    const localMembers = STORE.members || [];
    const localPledges = STORE.recurringPledges || [];
    const localPubLog = Array.isArray(STORE.publicationsAuditLog) ? STORE.publicationsAuditLog : [];
    const localActLog = Array.isArray(STORE.adminActivityLog) ? STORE.adminActivityLog : [];
    const _mergedCloud = {
      ...STORE,
      ...patch,
      members: localMembers,
      recurringPledges: localPledges,
      publicationsAuditLog: localPubLog,
      adminActivityLog: localActLog,
      quranSchool: patch.quranSchool ? { ...(STORE.quranSchool || {}), ...patch.quranSchool } : STORE.quranSchool,
      gallery: mergeGallerySafe(STORE.gallery, patch.gallery, patch.news || STORE.news, patch.visibility ? mergeVisibility(STORE.visibility, patch.visibility) : mergeVisibility(STORE.visibility)),
      greetings: hydrateGreetingsLangs(Array.isArray(patch.greetings) ? patch.greetings : (STORE.greetings || DEFAULT_GREETINGS)),
      settings: patch.settings ? { ...(STORE.settings || {}), ...patch.settings, adminUsers: (STORE.settings && Array.isArray(STORE.settings.adminUsers)) ? STORE.settings.adminUsers : [] } : STORE.settings,
      visibility: patch.visibility ? mergeVisibility(STORE.visibility, patch.visibility) : mergeVisibility(STORE.visibility),
      staticPages: patch.staticPages ? { ...(STORE.staticPages || {}), ...patch.staticPages } : STORE.staticPages
    };
    // Preserve any newer per-station fuel updates (from nks_fuel or local/visitor edits)
    const prevFuelList = Array.isArray(STORE.settings && STORE.settings.fuelStations) ? STORE.settings.fuelStations : [];
    const nextFuelList = Array.isArray(_mergedCloud.settings && _mergedCloud.settings.fuelStations) ? _mergedCloud.settings.fuelStations : [];
    if (prevFuelList.length && nextFuelList.length) {
      const prevMap = new Map(prevFuelList.map(s => [s && s.id, s]));
      _mergedCloud.settings.fuelStations = nextFuelList.map(ns => {
        const ps = ns && prevMap.get(ns.id);
        if (!ps) return ns;
        const tPrev = Date.parse(ps.updatedAt || "") || 0;
        const tNext = Date.parse(ns.updatedAt || "") || 0;
        return tPrev > tNext ? ps : ns;
      });
    }
    Object.keys(STORE).forEach(k => delete STORE[k]);
    Object.assign(STORE, _mergedCloud);
    migrateLegacyIcons(STORE);
    hydrateStaticPagesLangs(STORE);
    hydrateCommunityToolsDefaults(STORE);
    hydrateAllMultilingualStore(STORE);
    stripLegacyBuildingNameInStore(STORE);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(STORE));
      const _ppC = !!(STORE.settings && STORE.settings.ramadanTimetable && STORE.settings.ramadanTimetable.siteThemePurePalette === true);
      localStorage.setItem("nks_pure_palette", _ppC ? "1" : "0");
    } catch {}
    if (typeof window.NKS_REFRESH_UI === "function") {
      window.NKS_REFRESH_UI();
    }
  }

  // =========================================================================
  // NORWEGIAN FØDSELSNUMMER (11 DIGITS) AGE PARSER (18+ & UNDER-15 RULES)
  // First 6 digits = DDMMYY, next 3 = individual number (determines century)
  // =========================================================================
  function parseNorwegianFnr(rawFnr) {
    const clean = String(rawFnr || "").replace(/\D/g, "");
    if (clean.length !== 11) return { valid: false };
    let dd = parseInt(clean.slice(0, 2), 10);
    const mm = parseInt(clean.slice(2, 4), 10);
    const yy = parseInt(clean.slice(4, 6), 10);
    const indiv = parseInt(clean.slice(6, 9), 10);

    // D-number adjustment (day + 40)
    if (dd > 40) dd -= 40;
    if (dd < 1 || dd > 31 || mm < 1 || mm > 12) return { valid: false };

    let fullYear;
    if (indiv < 500) {
      fullYear = 1900 + yy;
    } else if (indiv < 750 && yy >= 54) {
      fullYear = 1800 + yy;
    } else if (indiv >= 500 && yy < 40) {
      fullYear = 2000 + yy;
    } else if (indiv >= 900 && yy >= 40) {
      fullYear = 1900 + yy;
    } else {
      fullYear = (yy <= new Date().getFullYear() % 100) ? (2000 + yy) : (1900 + yy);
    }

    const dob = new Date(fullYear, mm - 1, dd);
    if (dob.getFullYear() !== fullYear || dob.getMonth() !== mm - 1 || dob.getDate() !== dd) {
      return { valid: false };
    }

    function calcAgeAt(refDate) {
      const r = refDate ? new Date(refDate) : new Date();
      let age = r.getFullYear() - dob.getFullYear();
      const mDiff = r.getMonth() - dob.getMonth();
      if (mDiff < 0 || (mDiff === 0 && r.getDate() < dob.getDate())) age--;
      return age;
    }

    return {
      valid: true,
      clean,
      dob,
      dobISO: `${fullYear}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`,
      ageNow: calcAgeAt(new Date()),
      calcAgeAt
    };
  }

  function isAtLeast18(fnr) {
    const p = parseNorwegianFnr(fnr);
    if (!p.valid) return null;
    return p.ageNow >= 18;
  }

  function wasRegisteredBefore15(member) {
    const p = parseNorwegianFnr(member.fnr);
    if (!p.valid) return false;
    const regAge = p.calcAgeAt(member.registeredAt || getHarstadTodayISO());
    return regAge < 15;
  }

  function normalizeNorwayPhone(phone) {
    let digits = String(phone || "").replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, "").replace(/[^\d+]/g, "");
    if (!digits) return "";
    if (digits.startsWith("0047")) digits = "+47" + digits.slice(4);
    else if (digits.startsWith("47") && digits.length === 10) digits = "+" + digits;
    else if (/^\d{8}$/.test(digits)) digits = "+47" + digits;
    else if (!digits.startsWith("+") && digits.length >= 8) digits = "+47" + digits.slice(-8);
    return digits;
  }

  // =========================================================================
  // CLEAN IMAGE OPTIMIZER + SINGLE NON-DUPLICATING WATERMARK HELPERS
  // =========================================================================
  function needsOverlayWatermark(src) {
    return Boolean(String(src || "").trim());
  }

  function watermarkImgHtml(src) {
    return needsOverlayWatermark(src)
      ? `<img src="images/watermark-shield.png?v=12.71" class="img-watermark" alt="" />`
      : "";
  }

  function applyLogoWatermark(file, callback) {
    if (window.__NKS_ADM_HELPERS && typeof window.__NKS_ADM_HELPERS.applyLogoWatermark === "function") {
      return window.__NKS_ADM_HELPERS.applyLogoWatermark(file, callback);
    }
    ensureAdminPanelLoaded().then((ok) => {
      if (ok && window.__NKS_ADM_HELPERS) window.__NKS_ADM_HELPERS.applyLogoWatermark(file, callback);
    });
  }
  async function syncNewsPhotoToGallery(record, primaryLang) {
    const _run = async () => {
      try {
        if (window.__NKS_ADM_HELPERS && typeof window.__NKS_ADM_HELPERS.syncNewsPhotoToGallery === "function") {
          return await window.__NKS_ADM_HELPERS.syncNewsPhotoToGallery(record, primaryLang);
        }
        const ok = await ensureAdminPanelLoaded();
        if (ok && window.__NKS_ADM_HELPERS && typeof window.__NKS_ADM_HELPERS.syncNewsPhotoToGallery === "function") {
          return await window.__NKS_ADM_HELPERS.syncNewsPhotoToGallery(record, primaryLang);
        }
      } catch {}
      return false;
    };
    return Promise.race([_run(), new Promise((res) => setTimeout(() => res(false), 3500))]);
  }


  // =========================================================================
  // RESILIENT MULTI-PROVIDER AUTO-TRANSLATE ENGINE FOR ALL 9 LANGUAGES
  // Providers: 1) Google Translate (gtx) -> 2) MyMemory -> 3) Lingva
  // Protects [IMG1]/[IMG2] tokens & reports any offline/partial fallback clearly
  // =========================================================================
  let _transFailedLangs = new Set();

  function resetTranslateReport() {
    _transFailedLangs = new Set();
  }

  function getLastTranslateReport() {
    const failedLangs = Array.from(_transFailedLangs);
    return { hadFallback: failedLangs.length > 0, failedLangs };
  }

  function formatTranslateWarning(lang) {
    const rep = getLastTranslateReport();
    if (!rep.hadFallback) return "";
    const codes = rep.failedLangs.map(l => l.toUpperCase()).join(", ");
    const map = {
      nb: `⚠️ Merk: Lagret, men automatisk oversettelse feilet for (${codes}) pga. nettverk/grense – originalteksten ble brukt midlertidig. Prøv «Oversett automatisk» på nytt senere.`,
      en: `⚠️ Note: Saved, but auto-translation could not reach online service for (${codes}); original text was kept temporarily. You can retry Auto-translate later.`,
      ar: `⚠️ تنبيه: تم الحفظ بنجاح، لكن تعذّر الاتصال بخدمة الترجمة التلقائية للغات (${codes}) فتم استخدام النص الأصلي مؤقتاً. يمكنك إعادة الضغط على «ترجمة تلقائية» لاحقاً.`,
      ur: `⚠️ نوٹ: محفوظ ہو گیا، لیکن (${codes}) کے لیے خودکار ترجمہ سروس دستیاب نہ تھی اس لیے اصل متن عارضی طور پر رکھا گیا۔`,
      fa: `⚠️ یادآوری: ذخیره شد، اما ترجمه خودکار برای (${codes}) در دسترس نبود؛ متن اصلی موقتاً نگه داشته شد.`,
      ps: `⚠️ یادونه: ثبت شو، خو د (${codes}) لپاره اتومات ژباړه ممکنه نه وه؛ اصلي متن په لنډمهاله توګه وساتل شو.`,
      so: `⚠️ Ogeysiis: Waa la kaydiyay, laakiin turjumaadda tooska ah way shaqeyn weyday (${codes}), qoraalka asalka ah ayaa si ku-meel-gaar ah loo hayay.`,
      tr: `⚠️ Not: Kaydedildi, ancak (${codes}) için otomatik çeviri servisine ulaşılamadı; orijinal metin geçici olarak korundu.`,
      ku: `⚠️ Agahdarî: Hat tomarkirin, lê wergerandina bixweber ji bo (${codes}) bi ser neket; nivîsa resen bi demkî hat parastin.`
    };
    return map[lang] || map.nb;
  }

  window.__NKS_TR_HOST = {
    LANGS,
    isRtlCode,
    sha256Hex,
    addFailedLang: (t) => _transFailedLangs.add(t),
    resetFailed: resetTranslateReport
  };
  let _trToolsPromise = null;
  function ensureTranslateToolsLoaded() {
    if (window.__NKS_TRANSLATE_TOOLS) return Promise.resolve(true);
    if (_trToolsPromise) return _trToolsPromise;
    _trToolsPromise = new Promise((resolve) => {
      const sc = document.createElement("script");
      sc.src = "js/nks-translate-tools.js?v=12.71";
      sc.async = true;
      sc.onload = () => resolve(Boolean(window.__NKS_TRANSLATE_TOOLS));
      sc.onerror = () => { _trToolsPromise = null; resolve(false); };
      document.head.appendChild(sc);
    });
    return _trToolsPromise;
  }
  async function translateOneLang(sourceText, srcLang, targetLang, deadlineAt) {
    const ok = await ensureTranslateToolsLoaded();
    if (ok && window.__NKS_TRANSLATE_TOOLS) {
      return window.__NKS_TRANSLATE_TOOLS.translateOneLang(sourceText, srcLang, targetLang, deadlineAt);
    }
    return { text: String(sourceText || ""), ok: false };
  }
  async function translateBatchOneLang(texts, srcLang, targetLang) {
    const ok = await ensureTranslateToolsLoaded();
    if (ok && window.__NKS_TRANSLATE_TOOLS) {
      return window.__NKS_TRANSLATE_TOOLS.translateBatchOneLang(texts, srcLang, targetLang);
    }
    return Array.isArray(texts) ? texts.slice() : [];
  }
  async function autoTranslateToAllLangs(sourceText, srcLang, opts) {
    const ok = await ensureTranslateToolsLoaded();
    if (ok && window.__NKS_TRANSLATE_TOOLS) {
      return window.__NKS_TRANSLATE_TOOLS.autoTranslateToAllLangs(sourceText, srcLang, opts);
    }
    const clean = String(sourceText || "").trim();
    const res = {};
    LANGS.forEach((l) => { res[l] = clean; });
    return res;
  }

  // =========================================================================
  // EXCEL / CSV IMPORT PARSER (Zero backend required)
  // =========================================================================
  async function importMembersSpreadsheet(file, onDone) {
    if (window.__NKS_ADM_HELPERS && typeof window.__NKS_ADM_HELPERS.importMembersSpreadsheet === "function") {
      return window.__NKS_ADM_HELPERS.importMembersSpreadsheet(file, onDone);
    }
    const ok = await ensureAdminPanelLoaded();
    if (ok && window.__NKS_ADM_HELPERS) return window.__NKS_ADM_HELPERS.importMembersSpreadsheet(file, onDone);
  }

  // =========================================================================
  // ADMIN AUTH & MODAL CONTROL (Bulletproof #admin-lock-btn + Ctrl+Shift+A)
  // =========================================================================
  function openModalById(id) {
    if (typeof window.NKS_ENSURE_MODALS_CSS === "function") window.NKS_ENSURE_MODALS_CSS();
    const el = document.getElementById(id);
    if (el) el.classList.add("open");
  }

  function flushPendingPublicUiRefresh() {
    if (window.__NKS_PENDING_UI_REFRESH && typeof window.NKS_REFRESH_UI === "function") {
      window.__NKS_PENDING_UI_REFRESH = false;
      try { window.NKS_REFRESH_UI(); } catch {}
    }
  }

  function closeModalById(id) {
    if (id === "modal-admin-panel") {
      if (typeof window.NKS_SET_TEMP_THEME_PREVIEW === "function") window.NKS_SET_TEMP_THEME_PREVIEW(null);
      const _lpb = document.getElementById("nks-live-theme-preview-bar");
      if (_lpb) _lpb.remove();
    }
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
    if (id === "modal-admin-panel") {
      flushPendingPublicUiRefresh();
    }
  }

  // Synchronous pure-JS SHA-256 for safe client-side password hashing (works on HTTPS, HTTP & file://)
  function sha256Hex(input) {
    const rawStr = String(input || "");
    let bytes;
    if (typeof TextEncoder !== "undefined") {
      bytes = new TextEncoder().encode(rawStr);
    } else {
      const utf8 = unescape(encodeURIComponent(rawStr));
      bytes = new Array(utf8.length);
      for (let bi = 0; bi < utf8.length; bi++) bytes[bi] = utf8.charCodeAt(bi) & 0xff;
    }
    const words = [];
    for (let i = 0; i < bytes.length; i++) {
      words[i >> 2] |= (bytes[i] & 0xff) << (24 - (i % 4) * 8);
    }
    const bitLen = bytes.length * 8;
    words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
    words[((bitLen + 64 >> 9) << 4) + 15] = bitLen;

    const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    const W = new Array(64);
    const rotr = (n, x) => (x >>> n) | (x << (32 - n));

    for (let i = 0; i < words.length; i += 16) {
      for (let t = 0; t < 16; t++) W[t] = words[i + t] | 0;
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3);
        const s1 = rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10);
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + K[t] + W[t]) | 0;
        const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(x => ((x >>> 0).toString(16)).padStart(8, "0")).join("");
  }

  function hashUserPassword(pw) {
    return sha256Hex("NKS_HARSTAD_RBAC_V1::" + String(pw || ""));
  }

  // All delegatable admin tools (tabs + top-bar utilities).
  // Note: "adm-users" (User & Permission Management) is strictly exclusive to Super-Admin "admin".
  const ADMIN_PERMISSION_DEFS = [
    {
      key: "adm-news", group: "tabs", icon: "", iconImg: "images/icon-adm-news.webp",
      labels: { nb: "Nyheter & Aktiviteter", en: "News & Activities", ar: "الأخبار والأنشطة", ur: "خبریں اور سرگرمیاں", fa: "اخبار و فعالیت‌ها", ps: "خبرونه او فعالیتونه", so: "Wararka & Hawlaha", tr: "Haberler & Etkinlikler", ku: "Nûçe & Çalakî" }
    },
    {
      key: "adm-ticker", group: "tabs", icon: "", iconImg: "images/icon-adm-ticker.webp",
      labels: { nb: "Nyhetsstripe", en: "News Ticker", ar: "شريط الأخبار المتحرك", ur: "نیوز ٹکر", fa: "نوار اخبار", ps: "د خبرونو پټۍ", so: "Xariijinta Wararka", tr: "Haber Bandı", ku: "Şerîta Nûçeyan" }
    },
    {
      key: "adm-dhikr", group: "tabs", icon: "", iconImg: "images/icon-faith.png",
      labels: { nb: "Dhikr & Påminnelser", en: "Dhikr & Reminders", ar: "الأذكار والتذكيرات", ur: "اذکار اور یاددہانی", fa: "اذکار و یادآوری‌ها", ps: "اذکار او یادونې", so: "Dikri & Xusuusin", tr: "Zikir & Hatırlatmalar", ku: "Zikir & Bîranîn" }
    },
    {
      key: "adm-quran", group: "tabs", icon: "", iconImg: "images/icon-quran-book.png",
      labels: { nb: "Koranskolen & Månedens Ridder", en: "Quran School & Knight of the Month", ar: "مدرسة القرآن الكريم وفارس الشهر", ur: "قرآن اسکول اور مہینے کا ستارہ", fa: "مکتب قرآن و شاگرد ممتاز ماه", ps: "د قرآن مدرسه او د میاشتې غوره زده‌کوونکی", so: "Dugsiga Quraanka", tr: "Kur'an Okulu & Ayın Öğrencisi", ku: "Dibistana Quranê" }
    },
    {
      key: "adm-gallery", group: "tabs", icon: "", iconImg: "images/icon-gallery.png",
      labels: { nb: "Bilde- & Videogalleri", en: "Photo & Video Gallery", ar: "معرض الصور والفيديو", ur: "تصاویر اور ویڈیو گیلری", fa: "گالری تصاویر و ویدیو", ps: "د انځورونو او ویډیو ګالري", so: "Sawirrada & Muuqaallada", tr: "Fotoğraf & Video Galerisi", ku: "Galeriya Wêne & Vîdyo" }
    },
    {
      key: "adm-greetings", group: "tabs", icon: "", iconImg: "images/icon-greetings.png",
      labels: { nb: "Hilsener & kondolanser", en: "Greetings & Condolences", ar: "مناسبات اجتماعية (التهاني والتعازي)", ur: "مبارکباد اور تعزیت", fa: "مناسبت‌های اجتماعی (تبریک و تسلیت)", ps: "ټولنیز مناسبتونه (مبارکي او تسلیت)", so: "Hambalyo & Tacsi", tr: "Tebrikler & Taziye", ku: "Pîrozbahî & Sersaxî" }
    },
    {
      key: "adm-members", group: "tabs", icon: "", iconImg: "images/icon-member.png",
      labels: { nb: "Medlemsregister", en: "Members Registry", ar: "سجل الأعضاء", ur: "ارکان رجسٹر", fa: "ثبت اعضای مرکز", ps: "د غړو راجستر", so: "Diiwaanka Xubnaha", tr: "Üye Kayıtları", ku: "Tomara Endaman" }
    },
    {
      key: "adm-sms", group: "tabs", icon: "", iconImg: "images/icon-adm-sms.webp",
      labels: { nb: "Masse-SMS", en: "Bulk SMS", ar: "رسائل SMS الجماعية", ur: "گروپ ایس ایم ایس", fa: "پیامک گروهی (SMS)", ps: "ډله‌ییز SMS", so: "Fariin-wadareedka SMS", tr: "Toplu SMS", ku: "SMS a Komî" }
    },
    {
      key: "adm-community", group: "tabs", icon: "", iconImg: "images/icon-mosque.png",
      labels: { nb: "Fellesskap & Seksjoner", en: "Community & Sections", ar: "نبذة المجتمع وإظهار/إخفاء الأقسام", ur: "کمیونٹی اور سیکشنز", fa: "جامعه و بخش‌ها", ps: "ټولنه او برخې", so: "Bulshada & Qaybaha", tr: "Topluluk & Bölümler", ku: "Civak & Beş" }
    },
    {
      key: "adm-settings", group: "tabs", icon: "", iconImg: "images/icon-adm-settings.webp",
      labels: { nb: "Konstanter, Styre & Donasjoner", en: "Constants, Board & Donations", ar: "الثوابت ومجلس الإدارة وبيانات التبرع", ur: "ترتیبات، بورڈ اور عطیات", fa: "ثوابت، هیئت مدیره و کمک‌ها", ps: "ترتیبات، پلاوی او مرستې", so: "Goobta, Guddiga & Tabaruca", tr: "Sabitler, Yönetim & Bağış", ku: "Sabît, Deste & Bexş" }
    },
    {
      key: "tool-firebase", group: "tools", icon: "", iconImg: "images/icon-adm-cloud.webp",
      labels: { nb: "Manuell Firebase-synkronisering", en: "Manual Firebase Cloud Sync", ar: "مزامنة Firebase السحابية اليدوية", ur: "دستی Firebase ہم آہنگی", fa: "همگام‌سازی دستی Firebase", ps: "د Firebase لاسي همغږي", so: "Mideynta Firebase", tr: "Manuel Firebase Eşitleme", ku: "Hevdemkirina Firebase" }
    },
    {
      key: "adm-cms", group: "tabs", icon: "", iconImg: "images/icon-adm-cms.webp",
      labels: { nb: "Universell innholds- & tekstredigerer", en: "Universal Site Content & Text Editor", ar: "المحرر الشامل لأقسام ونصوص الموقع", ur: "جامع مواد و متن ایڈیٹر", fa: "ویرایشگر جامع بخش‌ها و متن‌ها", ps: "د سایټ هر اړخیز ایډیټر", so: "Tafatiraha Guud ee Qoraallada", tr: "Evrensel Site İçerik & Metin Editörü", ku: "Edîtorê Giştî yê Malperê" }
    },
    {
      key: "adm-display", group: "tabs", icon: "", iconImg: "images/icon-adm-display.webp",
      labels: { nb: "Visning & innhold (skjul/vis alt)", en: "Display & Visibility Control (All Sections)", ar: "التحكم بإظهار وإخفاء جميع الأقسام والعناصر", ur: "نمائش اور کنٹرول (تمام حصے)", fa: "کنترل نمایش و مخفی‌سازی همه بخش‌ها", ps: "د ټولو برخو د ښودلو او پټولو کنټرول", so: "Xakamaynta Muuqaalka Qaybaha", tr: "Görünüm & Bölüm Kontrolü (Gizle/Göster)", ku: "Kontrola Nîşandan & Veşartinê" }
    },
    {
      key: "tool-export", group: "tools", icon: "", iconImg: "images/icon-adm-export.webp",
      labels: { nb: "Eksporter sikkerhetskopi (site-data.js)", en: "Export Backup (site-data.js)", ar: "تصدير النسخة الاحتياطية (site-data.js)", ur: "بیک اپ ایکسپورٹ (site-data.js)", fa: "خروجی پشتیبان (site-data.js)", ps: "د بیک اپ صادرول (site-data.js)", so: "Dhoofi kaydka (site-data.js)", tr: "Yedek Dışa Aktar (site-data.js)", ku: "Kopiya Parastinê (site-data.js)" }
    }
  ];

  const ALL_DELEGATABLE_KEYS = ADMIN_PERMISSION_DEFS.map(p => p.key);
  const ALL_TAB_KEYS = ADMIN_PERMISSION_DEFS.filter(p => p.group === "tabs").map(p => p.key);

  function getAdminUsers() {
    STORE.settings = STORE.settings || {};
    if (!Array.isArray(STORE.settings.adminUsers)) STORE.settings.adminUsers = [];
    return STORE.settings.adminUsers;
  }

  function setAdminUsers(list) {
    STORE.settings = STORE.settings || {};
    STORE.settings.adminUsers = Array.isArray(list) ? list : [];
  }

  function touchAdminSessionActivity() {
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "1") {
      try { sessionStorage.setItem(ADMIN_LAST_ACTIVE_KEY, String(Date.now())); } catch {}
    }
  }

  function clearAdminSessionStorage() {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      sessionStorage.removeItem(ADMIN_USER_SESSION_KEY);
      sessionStorage.removeItem(ADMIN_LAST_ACTIVE_KEY);
      if (window.firebase && typeof window.firebase.auth === "function" && window.firebase.auth().currentUser) {
        window.firebase.auth().signOut().catch(() => {});
      }
    } catch {}
  }

  function getLoginLockState() {
    try {
      const raw = localStorage.getItem(ADMIN_LOCK_KEY);
      if (!raw) return { fails: 0, lockedUntil: 0 };
      const st = JSON.parse(raw);
      return { fails: Number(st.fails) || 0, lockedUntil: Number(st.lockedUntil) || 0 };
    } catch { return { fails: 0, lockedUntil: 0 }; }
  }

  function recordFailedLoginAttempt() {
    const st = getLoginLockState();
    const now = Date.now();
    const fails = (st.lockedUntil && now > st.lockedUntil) ? 1 : (st.fails + 1);
    const lockedUntil = fails >= ADMIN_MAX_FAILED_ATTEMPTS ? (now + ADMIN_LOCKOUT_MS) : 0;
    try { localStorage.setItem(ADMIN_LOCK_KEY, JSON.stringify({ fails, lockedUntil })); } catch {}
    return { fails, lockedUntil };
  }

  function resetFailedLoginAttempts() {
    try { localStorage.removeItem(ADMIN_LOCK_KEY); } catch {}
  }

  function getCurrentAdminSession() {
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) !== "1") return null;
    const lastTs = Number(sessionStorage.getItem(ADMIN_LAST_ACTIVE_KEY) || "0");
    if (lastTs > 0 && (Date.now() - lastTs) > ADMIN_IDLE_TIMEOUT_MS) {
      clearAdminSessionStorage();
      return null;
    }
    try {
      const raw = sessionStorage.getItem(ADMIN_USER_SESSION_KEY);
      if (!raw) {
        // Legacy active session defaults to Super-Admin "admin"
        return { username: "admin", displayName: "admin", isSuperAdmin: true, permissions: [...ALL_DELEGATABLE_KEYS, "adm-display", "adm-users"] };
      }
      const sess = JSON.parse(raw);
      if (!sess || !sess.username) return null;
      if (sess.isSuperAdmin || String(sess.username).toLowerCase() === "admin") {
        return { username: sess.username || "admin", displayName: sess.displayName || "admin", isSuperAdmin: true, firebaseAuth: !!sess.firebaseAuth, permissions: [...ALL_DELEGATABLE_KEYS, "adm-display", "adm-users"] };
      }
      if (sess.firebaseAuth) {
        return { username: sess.username, displayName: sess.displayName || sess.username, isSuperAdmin: false, firebaseAuth: true, permissions: Array.isArray(sess.permissions) ? sess.permissions.filter(k => k !== "adm-users") : [] };
      }
      // Re-verify sub-user dynamically against STORE so revoked/edited permissions apply immediately
      const liveUser = getAdminUsers().find(u => u && String(u.username || "").toLowerCase() === String(sess.username).toLowerCase());
      if (!liveUser || liveUser.active === false) {
        clearAdminSessionStorage();
        return null;
      }
      return {
        username: liveUser.username,
        displayName: liveUser.displayName || liveUser.username,
        isSuperAdmin: false,
        permissions: Array.isArray(liveUser.permissions) ? liveUser.permissions.filter(k => k !== "adm-users") : []
      };
    } catch {
      return null;
    }
  }

  function isLoggedIn() {
    return !!getCurrentAdminSession();
  }

  function isSuperAdmin() {
    const s = getCurrentAdminSession();
    return !!(s && s.isSuperAdmin);
  }

  function isPrimaryAdminOnly() {
    const s = getCurrentAdminSession();
    if (!s || !s.isSuperAdmin) return false;
    const u = String(s.username || "admin").trim().toLowerCase();
    const superEm = String((window.NKS_FIREBASE && window.NKS_FIREBASE.SUPER_ADMIN_EMAIL) || "").toLowerCase();
    return !u || u === "admin" || u === superEm;
  }

  function hasPermission(permKey) {
    const s = getCurrentAdminSession();
    if (!s) return false;
    if (permKey === "adm-pub-archive" || permKey === "adm-stats") return isPrimaryAdminOnly();
    if (s.isSuperAdmin) return true;
    if (permKey === "adm-users") return false;
    return Array.isArray(s.permissions) && s.permissions.includes(permKey);
  }

  function clearAdminDomPanels() {
    document.querySelectorAll(".admin-panel-section").forEach(sec => {
      sec.innerHTML = "";
      sec.classList.remove("active");
    });
    document.querySelectorAll("#admin-tabs .admin-tab-btn").forEach(b => b.classList.remove("active"));
  }

  function enforceAdminPermissions() {
    const sess = getCurrentAdminSession();
    if (!sess) {
      closeModalById("modal-admin-panel");
      return;
    }
    const lang = getLang();
    const superLblMap = {
      nb: "Hovedadmin", en: "Super Admin", ar: "المسؤول الرئيسي",
      ur: "مرکزی منتظم", fa: "مدیر ارشد", ps: "اصلي مدیر", so: "Maamulaha Guud", tr: "Ana Yönetici", ku: "Rêveberê Sereke"
    };
    const badge = document.getElementById("admin-current-user-badge");
    if (badge) {
      badge.style.display = "inline-flex";
      if (sess.isSuperAdmin) {
        badge.style.background = "#fef3c7";
        badge.style.color = "#92400e";
        badge.textContent = `🛡️ admin (${superLblMap[lang] || superLblMap.nb})`;
      } else {
        badge.style.background = "#e0f2fe";
        badge.style.color = "#075985";
        badge.textContent = `👤 ${sess.displayName || sess.username}`;
      }
    }

    // Header tool buttons visibility
    const pushBtn = document.getElementById("btn-admin-cloud-push");
    if (pushBtn) pushBtn.style.display = hasPermission("tool-firebase") ? "" : "none";
    const pubBtn = document.getElementById("btn-admin-export-publish");
    if (pubBtn) pubBtn.style.display = hasPermission("tool-export") ? "" : "none";

    // Filter tabs & sections strictly by granted permissions
    const tabBtns = Array.from(document.querySelectorAll("#admin-tabs .admin-tab-btn[data-adm-tab]"));
    const allowedBtns = [];
    tabBtns.forEach(btn => {
      const tabId = btn.dataset.admTab;
      const ok = hasPermission(tabId);
      btn.style.display = ok ? "" : "none";
      const sec = document.getElementById(tabId);
      if (!ok) {
        btn.classList.remove("active");
        if (sec) {
          sec.classList.remove("active");
          sec.innerHTML = "";
        }
      } else {
        allowedBtns.push(btn);
      }
    });

    // Ensure an allowed tab is active
    const curActive = allowedBtns.find(b => b.classList.contains("active"));
    const activeBtn = curActive || allowedBtns[0];
    if (activeBtn) {
      const activeId = activeBtn.dataset.admTab;
      allowedBtns.forEach(b => b.classList.toggle("active", b === activeBtn));
      document.querySelectorAll(".admin-panel-section").forEach(sec => {
        sec.classList.toggle("active", sec.id === activeId);
      });
    }
  }

  function handleAdminEntry() {
    if (isLoggedIn()) {
      if (hasPermission("adm-news")) captureNewsDraftFromDom();
      renderAdminPanel();
      openModalById("modal-admin-panel");
    } else {
      const err = document.getElementById("admin-login-error");
      if (err) err.style.display = "none";
      const inf = document.getElementById("admin-login-info");
      if (inf) inf.style.display = "none";
      const u = document.getElementById("admin-user");
      const p = document.getElementById("admin-pass");
      if (u) u.value = "";
      if (p) { p.value = ""; p.type = "password"; }
      const pVisBtn = document.getElementById("btn-admin-pass-vis");
      if (pVisBtn) {
        const showLbl9 = {
          nb: "Vis passord", en: "Show password", ar: "إظهار كلمة المرور",
          ur: "پاس ورڈ دکھائیں", fa: "نمایش رمز عبور", ps: "پټنوم وښایاست",
          so: "Muuji furaha sirta", tr: "Şifreyi göster", ku: "Şîfreyê nîşan bide"
        };
        const shortShow9 = {
          nb: "👁️ Vis", en: "👁️ Show", ar: "👁️ إظهار",
          ur: "👁️ دکھائیں", fa: "👁️ نمایش", ps: "👁️ وښایه",
          so: "👁️ Muuji", tr: "👁️ Göster", ku: "👁️ Nîşan bide"
        };
        const sl = showLbl9[getLang()] || showLbl9.nb;
        pVisBtn.textContent = shortShow9[getLang()] || shortShow9.nb;
        pVisBtn.setAttribute("aria-pressed", "false");
        pVisBtn.setAttribute("aria-label", sl);
        pVisBtn.title = sl;
      }
      const capsEl = document.getElementById("admin-pass-caps-warn");
      if (capsEl) capsEl.style.display = "none";
      ensureAdminPanelLoaded();
      openModalById("modal-admin-login");
      const fpBtn = document.getElementById("btn-admin-forgot-pass");
      if (fpBtn) {
        const fpLbl = {
          nb: "🔑 Glemt passord? Send tilbakestilling til e-post",
          en: "🔑 Forgot password? Send reset link to email",
          ar: "🔑 نسيت كلمة المرور؟ إرسال رابط الاستعادة للبريد",
          so: "🔑 Ma ilowday furaha sirta? Dir linkiga dib-u-dejinta",
          tr: "🔑 Şifremi unuttum — Sıfırlama bağlantısı gönder",
          ku: "🔑 Şîfre ji bîr kir? Girêdana nûkirinê bişîne",
          ur: "🔑 پاس ورڈ بھول گئے؟ ای میل پر ری سیٹ لنک بھیجیں",
          fa: "🔑 رمز عبور را فراموش کرده‌اید؟ ارسال لینک بازیابی",
          ps: "🔑 پټنوم مو هېر شوی؟ برېښنالیک ته لینک ولېږئ"
        };
        fpBtn.textContent = fpLbl[getLang()] || fpLbl.nb;
      }
      if (u) setTimeout(() => u.focus(), 60);
    }
  }

  let _adminPanelLoadPromise = null;

  let _defaultsSeedPromise = null;
  function _applyDefaultsSeedObj(sd) {
    if (!sd || typeof sd !== "object") return;
    if (!DEFAULT_DONATION_CAMPAIGNS.length && Array.isArray(sd.DEFAULT_DONATION_CAMPAIGNS)) DEFAULT_DONATION_CAMPAIGNS.push(...sd.DEFAULT_DONATION_CAMPAIGNS);
    if (!DEFAULT_HALAL_PLACES.length && Array.isArray(sd.DEFAULT_HALAL_PLACES)) DEFAULT_HALAL_PLACES.push(...sd.DEFAULT_HALAL_PLACES);
    if (!DEFAULT_MOSQUE_RENOVATION.visionIntro && sd.DEFAULT_MOSQUE_RENOVATION) Object.assign(DEFAULT_MOSQUE_RENOVATION, sd.DEFAULT_MOSQUE_RENOVATION);
    if (!DEFAULT_ANNUAL_ARCHIVE.length && Array.isArray(sd.DEFAULT_ANNUAL_ARCHIVE)) DEFAULT_ANNUAL_ARCHIVE.push(...sd.DEFAULT_ANNUAL_ARCHIVE);
    if (!DEFAULT_BOARD_COMMITTEES.length && Array.isArray(sd.DEFAULT_BOARD_COMMITTEES)) DEFAULT_BOARD_COMMITTEES.push(...sd.DEFAULT_BOARD_COMMITTEES);
    if (!DEFAULT_DEPUTY_BOARD_MEMBERS.length && Array.isArray(sd.DEFAULT_DEPUTY_BOARD_MEMBERS)) DEFAULT_DEPUTY_BOARD_MEMBERS.push(...sd.DEFAULT_DEPUTY_BOARD_MEMBERS);
    hydrateCommunityToolsDefaults(STORE);
    hydrateAllMultilingualStore(STORE);
  }
  function ensureDefaultsSeedLoaded() {
    if (window.__NKS_DEFAULTS_SEED) {
      _applyDefaultsSeedObj(window.__NKS_DEFAULTS_SEED);
      return Promise.resolve(true);
    }
    if (_defaultsSeedPromise) return _defaultsSeedPromise;
    _defaultsSeedPromise = new Promise((resolve) => {
      const sc = document.createElement("script");
      sc.src = "js/nks-defaults-seed.js?v=12.71";
      sc.async = true;
      sc.onload = () => {
        if (window.__NKS_DEFAULTS_SEED) { _applyDefaultsSeedObj(window.__NKS_DEFAULTS_SEED); resolve(true); }
        else { _defaultsSeedPromise = null; resolve(false); }
      };
      sc.onerror = () => { _defaultsSeedPromise = null; resolve(false); };
      document.head.appendChild(sc);
    });
    return _defaultsSeedPromise;
  }
  window.NKS_ENSURE_DEFAULTS_SEED = ensureDefaultsSeedLoaded;

  function ensureAdminPanelLoaded() {
    if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.renderAdminPanel === "function") {
      return Promise.resolve(true);
    }
    if (_adminPanelLoadPromise) return _adminPanelLoadPromise;
    const loadScript = (src) => new Promise((res) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => res(true);
      s.onerror = () => res(false);
      document.head.appendChild(s);
    });
    if (!document.getElementById("nks-admin-panel-css")) {
      const lnk = document.createElement("link");
      lnk.id = "nks-admin-panel-css";
      lnk.rel = "stylesheet";
      lnk.href = "css/admin-panel.css?v=12.71";
      document.head.appendChild(lnk);
    }
    const loadCloudExt = () => {
      const needStg = !(window.firebase && typeof window.firebase.storage === "function");
      const pStg = needStg
        ? loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-storage-compat.js")
        : Promise.resolve(true);
      return pStg.then(() =>
        (window.NKS_FIREBASE && window.NKS_FIREBASE.cloudExtVersion)
          ? Promise.resolve(true)
          : loadScript("js/firebase-cloud-ext.js?v=12.71")
      );
    };
    // Load cloud storage extension in parallel WITHOUT blocking Admin Panel paint!
    loadCloudExt().catch(() => {});
    const pHelpers = window.__NKS_ADM_HELPERS ? Promise.resolve(true) : loadScript("js/admin-helpers.js?v=12.71");
    _adminPanelLoadPromise = Promise.all([pHelpers, ensureDefaultsSeedLoaded()]).then(() => loadScript("js/admin-panel.js?v=12.71")).then((okPanel) => {
      const ready = !!(okPanel && window.__NKS_ADM_UI && window.__NKS_ADM_UI.renderAdminPanel);
      if (!ready) _adminPanelLoadPromise = null;
      return ready;
    });
    return _adminPanelLoadPromise;
  }

  function captureNewsDraftFromDom() {
    if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.captureNewsDraftFromDom === "function") {
      window.__NKS_ADM_UI.captureNewsDraftFromDom();
    }
  }

  function hasUnsavedNewsDraft() {
    return !!(window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.hasUnsavedNewsDraft === "function" && window.__NKS_ADM_UI.hasUnsavedNewsDraft());
  }

  function hasUnsavedDisplayChanges() {
    return !!(window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.hasUnsavedDisplayChanges === "function" && window.__NKS_ADM_UI.hasUnsavedDisplayChanges());
  }

  function confirmDiscardUnsavedAdminWork() {
    const l = getLang();
    if (hasPermission("adm-display") && hasUnsavedDisplayChanges()) {
      const dispGuardMap = {
        nb: "⚠️ Du har ubekreftede endringer under «Visning & innhold». Klikk Avbryt og trykk «💾 Bekreft & lagre endringer» for å lagre til skyen, eller OK for å lukke uten å bekrefte.",
        en: "⚠️ You have unconfirmed visibility changes in «Display & Visibility». Click Cancel and press «💾 Confirm & Save Changes» to sync to the cloud, or OK to close without confirming.",
        ar: "⚠️ لديك تعديلات إظهار/إخفاء غير مؤكّدة في تبويب «العرض والظهور». اضغط «إلغاء» ثم اضغط زر «💾 تأكيد وحفظ التعديلات» لتثبيتها في السحابة، أو «موافق» للإغلاق دون تأكيد.",
        so: "⚠️ Waxaad leedahay isbeddello muuqasho oo aan la xaqiijin. Guji Cancel oo taabo «💾 Xaqiiji oo Kaydi», ama OK si aad u xirto.",
        tr: "⚠️ «Görünürlük & Gösterim» sekmesinde onaylanmamış değişiklikleriniz var. Buluta kaydetmek için İptal'e basıp «💾 Onayla ve Kaydet»e tıklayın veya onaylamadan kapatmak için Tamam'a basın.",
        ku: "⚠️ Di beşa «Xuyabûn û Nîşandan» de guhertinên te yên ne-piştrastkirî hene. Ji bo tomarkirinê Betal bike û «💾 Piştrast bike û Tomar bike» bitikîne.",
        ur: "⚠️ «ڈسپلے اور ظہور» ٹیب میں آپ کی غیر تصدیق شدہ تبدیلیاں موجود ہیں۔ محفوظ کرنے کے لیے Cancel دبائیں اور «💾 تصدیق اور محفوظ کریں» پر کلک کریں، یا بند کرنے کے لیے OK دبائیں۔",
        fa: "⚠️ تغییرات تأییدنشده‌ای در بخش «نمایش و محتوا» دارید. برای ثبت ابری، انصراف را زده و دکمه «💾 تأیید و ذخیره تغییرات» را بزنید، یا برای بستن بدون تأیید تأیید کنید.",
        ps: "⚠️ د «ښکارېدل او منځپانګه» په برخه کې نا تایید شوي بدلونونه لرئ. د ثبتولو لپاره لغوه کېکاږئ او «💾 تایید او ثبت» تڼۍ ووهئ، یا د تړلو لپاره OK کېکاږئ."
      };
      if (!confirm(dispGuardMap[l] || dispGuardMap.nb)) return false;
    }
    if (hasPermission("adm-news") && hasUnsavedNewsDraft()) {
      const newsGuardMap = {
        nb: "Du har et ulagret nyhetsutkast. Vil du lukke kontrollpanelet likevel?",
        en: "You have an unsaved news draft. Close the admin panel anyway?",
        ar: "لديك مسودة خبر غير محفوظة في المحرر. هل تريد إغلاق لوحة التحكم (ستبقى المسودة محفوظة مؤقتاً أثناء الجلسة)؟",
        so: "Waxaad haysataa qoraal warar ah oo aan la kaydin. Ma rabtaa inaad xirto?",
        tr: "Kaydedilmemiş bir haber taslağınız var. Yönetim panelini yine de kapatmak istiyor musunuz?",
        ku: "Pêşnivîseke te ya nûçeyê ya nehatî tomarkirin heye. Dîsa jî panelê bigire?",
        ur: "ایڈیٹر میں خبر کا ایک غیر محفوظ مسودہ موجود ہے۔ کیا آپ پھر بھی کنٹرول پینل بند کرنا چاہتے ہیں؟",
        fa: "پیش‌نویس خبری ذخیره‌نشده دارید. آیا همچنان می‌خواهید پنل مدیریت را ببندید؟",
        ps: "تاسو د خبر یوه نا ثبت شوې مسوده لرئ. آیا بیا هم غواړئ اداري پنل وتړئ؟"
      };
      if (!confirm(newsGuardMap[l] || newsGuardMap.nb)) return false;
    }
    if (_admFormDirty) {
      const formDirtyMap = {
        nb: "⚠️ Du har ulagrede endringer i et skjema i kontrollpanelet. Vil du lukke uten å lagre?",
        en: "⚠️ You have unsaved edits in an admin form. Close without saving?",
        ar: "⚠️ لديك تعديلات غير محفوظة في أحد نماذج لوحة التحكم. هل تريد الإغلاق دون حفظ؟",
        so: "⚠️ Waxaad leedahay isbeddello aan la kaydin. Ma rabtaa inaad xirto adigoon kaydin?",
        tr: "⚠️ Yönetim panelinde kaydedilmemiş değişiklikleriniz var. Kaydetmeden kapatmak istiyor musunuz?",
        ku: "⚠️ Di panela rêveberiyê de guhertinên te yên nehatî tomarkirin hene. Bê tomarkirin bigire?",
        ur: "⚠️ کنٹرول پینل کے فارم میں آپ کی غیر محفوظ تبدیلیاں موجود ہیں۔ کیا آپ محفوظ کیے بغیر بند کرنا چاہتے ہیں؟",
        fa: "⚠️ تغییرات ذخیره‌نشده‌ای در فرم‌های پنل مدیریت دارید. آیا بدون ذخیره می‌بندید؟",
        ps: "⚠️ په اداري پنل کې نا ثبت شوي بدلونونه لرئ. آیا له ثبت پرته یې تړئ؟"
      };
      if (!confirm(formDirtyMap[l] || formDirtyMap.nb)) return false;
      _admFormDirty = false;
    }
    return true;
  }

  function renderAdminPanel() {
    if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.renderAdminPanel === "function") {
      window.__NKS_ADM_UI.renderAdminPanel();
      return;
    }
    const activeSec = document.querySelector(".admin-panel-section.active") || document.getElementById("adm-news");
    if (activeSec && !activeSec.innerHTML.trim()) {
      const l = getLang();
      const loadMap = { nb: "⏳ Laster kontrollpanelet...", en: "⏳ Loading Admin Panel...", ar: "⏳ جارٍ تحميل لوحة التحكم...", so: "⏳ Waxaa la soo furayaa bogga maamulka...", tr: "⏳ Yönetim Paneli yükleniyor...", ku: "⏳ Panela Kontrolê tê barkirin...", ur: "⏳ ایڈمن پینل لوڈ ہو رہا ہے...", fa: "⏳ در حال بارگذاری پنل مدیریت...", ps: "⏳ د اداري پنل بارېدل..." };
      const loadTxt = loadMap[l] || loadMap.nb;
      activeSec.innerHTML = `<div class="nks-p-067">${escapeHtml(loadTxt)}</div>`;
    }
    ensureAdminPanelLoaded().then((ok) => {
      if (ok && window.__NKS_ADM_UI) {
        window.__NKS_ADM_UI.renderAdminPanel();
      } else if (activeSec) {
        const l = getLang();
        const errMap = { nb: "⚠️ Kunne ikke laste kontrollpanelet. Sjekk tilkoblingen og prøv igjen.", en: "⚠️ Could not load Admin Panel module. Check connection and retry.", ar: "⚠️ تعذّر تحميل وحدة لوحة التحكم. تحقّق من الاتصال وأعد المحاولة.", so: "⚠️ Lama soo furi karin bogga maamulka. Hubi internetka oo isku day mar kale.", tr: "⚠️ Yönetim paneli yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.", ku: "⚠️ Panela kontrolê nehat barkirin. Girêdanê kontrol bike û dîsa biceribîne.", ur: "⚠️ ایڈمن پینل لوڈ نہیں ہو سکا۔ انٹرنیٹ چیک کریں اور دوبارہ کوشش کریں۔", fa: "⚠️ بارگذاری پنل مدیریت ممکن نشد. اتصال اینترنت را بررسی و دوباره تلاش کنید.", ps: "⚠️ اداري پنل بار نه شو. انټرنیټ وګورئ او بیا هڅه وکړئ." };
        const errTxt = errMap[l] || errMap.nb;
        activeSec.innerHTML = `<div class="alert-box alert-error">${escapeHtml(errTxt)}</div>`;
      }
    });
  }

  window.__NKS_ADM_BRIDGE = {
    LANGS, STORE, getStore: () => STORE, ADMIN_PERMISSION_DEFS, ALL_TAB_KEYS, DEFAULT_GREETINGS, DEFAULT_GALLERY_PHOTOS, DEFAULT_JANAZAH_CONFIG, DEFAULT_MEMBERSHIP_FROZEN_NOTICE, DEFAULT_RAMADAN_WELCOME, DEFAULT_RAMADAN_TARAWEEH, DEFAULT_EID_GREETING, DEFAULT_EID_PRAYER_LOC, normalizeGalleryCategory, mergeGallerySafe, restoreDefaultGalleryPhotos, cleanupGallerySmart, markAdminDirty, clearAdminDirty, isAdminFormDirty, getAdminSyncState, getAdminConflictNotice, clearAdminConflictNotice, logPublicationEvent, isPrimaryAdminOnly, uploadMediaToCloudOrKeep, mergeCloudPubAuditItems, isCloudStorageUploadActive, cleanupOrphanCloudUrls,
    applyLogoWatermark, autoTranslateToAllLangs, buildDefaultCommunitySection, buildDefaultVisibility,
    clearAdminDomPanels, closeModalById, enforceAdminPermissions, escapeHtml, isolateLtrTokens, isolateLtrHtml, formatTranslateWarning, getLastTranslateReport,
    getAdminUsers, getCurrentAdminSession, getHarstadTodayISO, getLang, hashUserPassword, hasPermission,
    hydrateCommunityToolsDefaults, importMembersSpreadsheet, isLoggedIn, DEFAULT_BOARD_COMMITTEES, getBoardCommitteeByKey, isDeputyBoardMember, isGenericBoardPlaceholderName, isRtlCode, isSafeHttpsUrl,
    isSuperAdmin, logAdminAction, mergeVisibility, normalizeNorwayPhone, openModalById, parseNorwegianFnr,
    pickLang, resetTranslateReport, safeMediaUrl, sanitizeCsvCell, saveStore, setAdminUsers,
    getStorageQuotaMetrics, migrateAllBase64ToCloud, syncNewsPhotoToGallery, tAdm, tMain, wasRegisteredBefore15, watermarkImgHtml,
    translateOneLang, captureAdminSnapshot, getAdminSnapshots, restoreAdminSnapshot
  };

  function bindAdminEvents() {
    // Delegated click listener ensures #admin-lock-btn ALWAYS works regardless of load order
    document.addEventListener("click", (e) => {
      touchAdminSessionActivity();
      const fnrToggle = e.target.closest(".btn-toggle-fnr");
      if (fnrToggle) {
        const span = fnrToggle.parentElement && fnrToggle.parentElement.querySelector(".fnr-mask-val");
        if (span) {
          const full = span.getAttribute("data-fnr-full") || "";
          const masked = span.getAttribute("data-fnr-masked") === "1";
          if (masked) {
            span.textContent = full;
            span.setAttribute("data-fnr-masked", "0");
            fnrToggle.textContent = "🙈";
          } else {
            span.textContent = full.length >= 6 ? full.slice(0, 6) + " •••••" : "••••••";
            span.setAttribute("data-fnr-masked", "1");
            fnrToggle.textContent = "👁️";
          }
        }
        return;
      }
      const loginPwVis = e.target.closest("#btn-admin-pass-vis");
      if (loginPwVis) {
        const pwInp = document.getElementById("admin-pass");
        if (pwInp) {
          const showing = pwInp.type === "password";
          pwInp.type = showing ? "text" : "password";
          const lblMap = showing ? {
            nb: "Skjul passord", en: "Hide password", ar: "إخفاء كلمة المرور",
            ur: "پاس ورڈ چھپائیں", fa: "پنهان کردن رمز عبور", ps: "پټنوم پټ کړئ",
            so: "Qari furaha sirta", tr: "Şifreyi gizle", ku: "Şîfreyê veşêre"
          } : {
            nb: "Vis passord", en: "Show password", ar: "إظهار كلمة المرور",
            ur: "پاس ورڈ دکھائیں", fa: "نمایش رمز عبور", ps: "پټنوم وښایاست",
            so: "Muuji furaha sirta", tr: "Şifreyi göster", ku: "Şîfreyê nîşan bide"
          };
          const shortTxt = (showing ? {
            nb: "🙈 Skjul", en: "🙈 Hide", ar: "🙈 إخفاء",
            ur: "🙈 چھپائیں", fa: "🙈 پنهان", ps: "🙈 پټ کړئ",
            so: "🙈 Qari", tr: "🙈 Gizle", ku: "🙈 Veşêre"
          } : {
            nb: "👁️ Vis", en: "👁️ Show", ar: "👁️ إظهار",
            ur: "👁️ دکھائیں", fa: "👁️ نمایش", ps: "👁️ وښایه",
            so: "👁️ Muuji", tr: "👁️ Göster", ku: "👁️ Nîşan bide"
          })[getLang()] || (showing ? "🙈 Hide" : "👁️ Show");
          const lbl = lblMap[getLang()] || lblMap.nb;
          loginPwVis.textContent = shortTxt;
          loginPwVis.setAttribute("aria-pressed", showing ? "true" : "false");
          loginPwVis.setAttribute("aria-label", lbl);
          loginPwVis.title = lbl;
          pwInp.focus();
        }
        return;
      }
            const lockBtn = e.target.closest("#admin-open-btn, #admin-lock-btn");
      if (lockBtn) {
        e.preventDefault();
        handleAdminEntry();
        return;
      }
      const tabBtn = e.target.closest(".admin-tab-btn[data-adm-tab]");
      if (tabBtn) {
        const target = tabBtn.dataset.admTab;
        if (!hasPermission(target)) return;
        const curActiveSec = document.querySelector(".admin-panel-section.active");
        const curActiveId = curActiveSec ? curActiveSec.id : "";
        if (curActiveId && curActiveId !== target && (_admFormDirty || (hasPermission("adm-display") && hasUnsavedDisplayChanges()))) {
          if (!confirmDiscardUnsavedAdminWork()) return;
          clearAdminDirty();
          if (typeof resetDisplayPending === "function") resetDisplayPending();
        }
        if (hasPermission("adm-news")) captureNewsDraftFromDom();
        document.querySelectorAll("#admin-tabs .admin-tab-btn").forEach(b => b.classList.toggle("active", b === tabBtn));
        document.querySelectorAll(".admin-panel-section").forEach(sec => sec.classList.toggle("active", sec.id === target));
        const mobSel = document.getElementById("admin-mob-tab-select");
        if (mobSel && mobSel.value !== target) mobSel.value = target;
        // Lazy-render ONLY the newly opened tab if empty or dirty (preserves typed drafts & keeps mobile instant!)
        if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.renderAdminTab === "function") {
          window.__NKS_ADM_UI.renderAdminTab(target);
        } else {
          const secEl = document.getElementById(target);
          if (secEl && !secEl.innerHTML.trim()) {
            renderAdminPanel();
          }
        }
      }
    });

    // Universal browser beforeunload protection if admin panel is open with unsaved edits
    window.addEventListener("beforeunload", (e) => {
      const m = document.getElementById("modal-admin-panel");
      if (!m || !m.classList.contains("open") || !isLoggedIn()) return;
      const dirty = _admFormDirty
        || (hasPermission("adm-display") && hasUnsavedDisplayChanges())
        || (hasPermission("adm-news") && hasUnsavedNewsDraft());
      if (dirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    });

    // Keyboard shortcut Ctrl + Shift + A (and Ctrl+K inside open admin panel for Quick Jump)
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key === "k" || e.key === "K")) {
        const m = document.getElementById("modal-admin-panel");
        const qj = document.getElementById("admin-quick-jump-input");
        if (m && m.classList.contains("open") && qj) {
          e.preventDefault();
          qj.focus();
          qj.select();
          return;
        }
      }
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key === "s" || e.key === "S")) {
        const m = document.getElementById("modal-admin-panel");
        if (m && m.classList.contains("open") && isLoggedIn()) {
          e.preventDefault();
          if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.triggerActiveTabSave === "function") {
            window.__NKS_ADM_UI.triggerActiveTabSave();
          }
          return;
        }
      }
      if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
        e.preventDefault();
        handleAdminEntry();
      }
    });

    // Login Form (Primary Super-Admin "admin" + Delegated Sub-Users with Granular Permissions)
    const adminPassInp = document.getElementById("admin-pass");
    if (adminPassInp && adminPassInp.dataset.capsBound !== "1") {
      adminPassInp.dataset.capsBound = "1";
      const onCapsEvt = (ev) => {
        const capsEl = document.getElementById("admin-pass-caps-warn");
        if (!capsEl || typeof ev.getModifierState !== "function") return;
        const isCaps = ev.getModifierState("CapsLock");
        if (isCaps) {
          const capsMsg9 = {
            nb: "⚠️ Caps Lock er aktivert — sjekk store/små bokstaver i passordet.",
            en: "⚠️ Caps Lock is ON — check uppercase/lowercase in your password.",
            ar: "⚠️ مفتاح الحروف الكبيرة (Caps Lock) مفعّل — تأكّد من حالة الأحرف في كلمة المرور.",
            ur: "⚠️ Caps Lock آن ہے — پاس ورڈ میں بڑے/چھوٹے حروف چیک کریں۔",
            fa: "⚠️ کلید Caps Lock روشن است — حروف بزرگ و کوچک رمز عبور را بررسی کنید.",
            ps: "⚠️ Caps Lock فعال دی — په پټنوم کې غټ او واړه توري وګورئ.",
            so: "⚠️ Caps Lock wuu shidan yahay — hubi xarfaha waaweyn ee furaha sirta.",
            tr: "⚠️ Caps Lock açık — şifrenizdeki büyük/küçük harfleri kontrol edin.",
            ku: "⚠️ Caps Lock vekirî ye — tîpên mezin û biçûk ên şîfreyê kontrol bike."
          };
          capsEl.textContent = capsMsg9[getLang()] || capsMsg9.nb;
          capsEl.style.display = "block";
        } else {
          capsEl.style.display = "none";
        }
      };
      adminPassInp.addEventListener("keydown", onCapsEvt);
      adminPassInp.addEventListener("keyup", onCapsEvt);
    }
        const loginForm = document.getElementById("admin-login-form");
    if (loginForm) {
      loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const u = (document.getElementById("admin-user").value || "").trim();
        const p = (document.getElementById("admin-pass").value || "").trim();
        const err = document.getElementById("admin-login-error");
        const lowerU = u.toLowerCase();

        const lockSt = getLoginLockState();
        if (lockSt.lockedUntil && Date.now() < lockSt.lockedUntil) {
          const secsLeft = Math.ceil((lockSt.lockedUntil - Date.now()) / 1000);
          const minsLeft = Math.floor(secsLeft / 60);
          const remSec = secsLeft % 60;
          const timeStr = `${minsLeft}:${String(remSec).padStart(2, "0")}`;
          const lockMsg = {
            nb: `🔒 For mange mislykkede forsøk. Prøv igjen om ${timeStr}.`,
            en: `🔒 Too many failed login attempts. Try again in ${timeStr}.`,
            ar: `🔒 محاولات دخول فاشلة متكررة. تم قفل الدخول مؤقتاً، حاول بعد ${timeStr}.`,
            ur: `🔒 بہت سی ناکام کوششیں۔ ${timeStr} بعد دوبارہ کوشش کریں۔`,
            fa: `🔒 تلاش‌های ناموفق زیاد. ورود موقتاً قفل شد؛ پس از ${timeStr} دوباره تلاش کنید.`,
            ps: `🔒 ډېرې ناکامې هڅې. ننوتل لنډمهاله بند شول؛ له ${timeStr} وروسته بیا هڅه وکړئ.`,
            so: `🔒 Isku dayo badan oo khaldan. Isku day mar kale ${timeStr} kadib.`,
            tr: `🔒 Çok fazla başarısız deneme. ${timeStr} sonra tekrar deneyin.`,
            ku: `🔒 Gelek hewildanên têkçûyî. Piştî ${timeStr} dîsa biceribîne.`
          };
          if (err) { err.style.display = "block"; err.textContent = lockMsg[getLang()] || lockMsg.nb; }
          return;
        }

        const infoBox = document.getElementById("admin-login-info");
        if (infoBox) infoBox.style.display = "none";
        const disMap = {
          nb: "Denne kontoen er midlertidig deaktivert av hovedadministrator.",
          en: "This account is temporarily disabled by the primary administrator.",
          ar: "هذا الحساب موقوف مؤقتاً من قِبل المسؤول الرئيسي.",
          ur: "یہ اکاؤنٹ مرکزی منتظم کی جانب سے عارضی طور پر معطل ہے۔",
          fa: "این حساب به‌طور موقت توسط مدیر اصلی غیرفعال شده است.",
          ps: "دا حساب د اصلي مدیر لخوا په لنډمهاله توګه غیرفعال شوی دی.",
          so: "Akoonkan waxaa si ku-meel-gaar ah u joojiyay maamulaha guud.",
          tr: "Bu hesap ana yönetici tarafından geçici olarak devre dışı bırakıldı.",
          ku: "Ev hesab bi demkî ji aliyê rêveberê sereke ve hatiye sekinandin."
        };
        const SUPER_EMAIL = String((window.NKS_FIREBASE && window.NKS_FIREBASE.SUPER_ADMIN_EMAIL) || "").toLowerCase();

        // 0. Unified Server-Verified Firebase Auth (admin / registered email / sub-admin email or username)
        if (window.firebase && typeof window.firebase.auth === "function") {
          const authEmail = (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.resolveAuthEmail === "function")
            ? window.NKS_FIREBASE.resolveAuthEmail(u)
            : (lowerU === "admin" ? SUPER_EMAIL : (u.includes("@") ? lowerU : `${lowerU.replace(/[^a-z0-9._-]/g, "")}@admins.norkultursenter.no`));
          if (authEmail) {
            try {
              const cred = await window.firebase.auth().signInWithEmailAndPassword(authEmail, p);
              const fbUser = cred && cred.user;
              const tok = fbUser ? await fbUser.getIdTokenResult(true) : null;
              const claims = (tok && tok.claims) || {};
              const signedEmail = String((fbUser && fbUser.email) || authEmail).toLowerCase();
              const isFbSuper = claims.superAdmin === true || (Boolean(SUPER_EMAIL) && signedEmail === SUPER_EMAIL);

              let profile = null;
              if (!isFbSuper && fbUser && window.NKS_FIREBASE && typeof window.NKS_FIREBASE.fetchMyAdminProfile === "function") {
                profile = await window.NKS_FIREBASE.fetchMyAdminProfile(fbUser.uid);
              }
              if (profile && profile.active === false) {
                try { await window.firebase.auth().signOut(); } catch {}
                if (err) { err.style.display = "block"; err.textContent = disMap[getLang()] || disMap.nb; }
                return;
              }
              const isFbAdmin = isFbSuper || claims.admin === true || (profile && profile.active !== false);
              if (!isFbAdmin) {
                try { await window.firebase.auth().signOut(); } catch {}
                recordFailedLoginAttempt();
                if (err) { err.style.display = "block"; err.textContent = tAdm("wrongCreds"); }
                return;
              }
              resetFailedLoginAttempts();
              const perms = isFbSuper
                ? [...ALL_DELEGATABLE_KEYS, "adm-display", "adm-users"]
                : (profile && Array.isArray(profile.permissions) && profile.permissions.length
                    ? profile.permissions.filter(k => k !== "adm-users")
                    : (Array.isArray(claims.permissions) && claims.permissions.length
                        ? claims.permissions.filter(k => k !== "adm-users")
                        : [...ALL_DELEGATABLE_KEYS]));
              const dispName = isFbSuper
                ? "admin"
                : ((profile && (profile.displayName || profile.username)) || (fbUser && fbUser.displayName) || u);
              sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
              touchAdminSessionActivity();
              sessionStorage.setItem(ADMIN_USER_SESSION_KEY, JSON.stringify({
                uid: fbUser ? fbUser.uid : "",
                username: isFbSuper ? "admin" : ((profile && profile.username) || u),
                email: signedEmail,
                displayName: dispName,
                isSuperAdmin: isFbSuper,
                firebaseAuth: true,
                permissions: perms
              }));
              clearAdminDomPanels();
              closeModalById("modal-admin-login");
              renderAdminPanel();
              openModalById("modal-admin-panel");
              return;
            } catch (fbErr) {
              if (u.includes("@")) {
                recordFailedLoginAttempt();
                if (err) { err.style.display = "block"; err.textContent = tAdm("wrongCreds"); }
                return;
              }
            }
          }
        }

        // v12.71 Security Hardening: Legacy local SHA-256 login fallback removed (server-verified Firebase Auth only)

        // 2. Legacy Fallback: Local Delegated Sub-Users
        const foundUser = getAdminUsers().find(usr => usr && String(usr.username || "").toLowerCase() === lowerU);
        if (foundUser && foundUser.passwordHash && foundUser.passwordHash === hashUserPassword(p)) {
          if (foundUser.active === false) {
            if (err) {
              err.style.display = "block";
              err.textContent = disMap[getLang()] || disMap.nb;
            }
            return;
          }
          const userPerms = Array.isArray(foundUser.permissions) ? foundUser.permissions.filter(k => k !== "adm-users") : [];
          resetFailedLoginAttempts();
          sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
          touchAdminSessionActivity();
          sessionStorage.setItem(ADMIN_USER_SESSION_KEY, JSON.stringify({
            username: foundUser.username,
            displayName: foundUser.displayName || foundUser.username,
            isSuperAdmin: false,
            firebaseAuth: false,
            permissions: userPerms
          }));
          clearAdminDomPanels();
          closeModalById("modal-admin-login");
          renderAdminPanel();
          openModalById("modal-admin-panel");
          return;
        }

        const fInfo = recordFailedLoginAttempt();
        const remTries = Math.max(0, ADMIN_MAX_FAILED_ATTEMPTS - fInfo.fails);
        if (err) {
          err.style.display = "block";
          err.textContent = tAdm("wrongCreds") + (remTries > 0 ? ` (${remTries})` : " 🔒");
        }
      });
    }

    const previewSiteBtn = document.getElementById("btn-admin-preview-site");
    if (previewSiteBtn) {
      previewSiteBtn.addEventListener("click", () => {
        if (hasPermission("adm-news")) captureNewsDraftFromDom();
        if (hasPermission("adm-display") && hasUnsavedDisplayChanges()) {
          if (!confirmDiscardUnsavedAdminWork()) return;
        }
        closeModalById("modal-admin-panel");
      });
    }

    const closeXBtn = document.getElementById("btn-admin-close-x");
    if (closeXBtn) {
      closeXBtn.addEventListener("click", (ev) => {
        if (!confirmDiscardUnsavedAdminWork()) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
        }
      }, true);
    }

    const cloudPushBtn = document.getElementById("btn-admin-cloud-push");
    if (cloudPushBtn) {
      cloudPushBtn.addEventListener("click", () => {
        if (!hasPermission("tool-firebase")) return;
        if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.pushAll === "function") {
          window.NKS_FIREBASE.pushAll(true);
        }
      });
    }

    const publishBtn = document.getElementById("btn-admin-export-publish");
    if (publishBtn) {
      publishBtn.addEventListener("click", () => {
        if (!hasPermission("tool-export")) return;
        const nowIso = new Date().toISOString();
        STORE._publishedAt = nowIso;
        saveStore();
        // GDPR-safe public payload: excludes private member personal IDs (fnr/phone/address)
        const payload = {
          publishedAt: nowIso,
          news: STORE.news || [],
          ticker: STORE.ticker || [],
          customWisdom: STORE.customWisdom || [],
          quranSchool: STORE.quranSchool || {},
          gallery: STORE.gallery || {},
          greetings: STORE.greetings || DEFAULT_GREETINGS,
          board: STORE.board || [],
          settings: sanitizePublicSettings(STORE.settings || {}),
          communitySection: STORE.communitySection || buildDefaultCommunitySection(),
          visibility: STORE.visibility || buildDefaultVisibility(),
          staticPages: STORE.staticPages || {}
        };
        const fileText =
          "/* Published from Nor Kultursenter Admin Panel — Upload to js/site-data.js so all phones & visitors see updates */\n" +
          "window.NKS_PUBLISHED_DATA = " + JSON.stringify(payload, null, 2) + ";\n";
        const blob = new Blob([fileText], { type: "application/javascript;charset=utf-8;" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "site-data.js";
        a.click();
        const pubMsg = {
          nb: "site-data.js (GDPR-sikret uten hemmelige nøkler) lastet ned! Last filen opp i js/-mappen på webhotellet.",
          en: "GDPR-safe site-data.js downloaded! Upload it to your js/ folder so all visitors receive the updates.",
          ar: "تم تنزيل ملف site-data.js الآمن (خالي من البيانات الحساسة وكلمات المرور) بنجاح! ارفعه داخل مجلد js/ في الاستضافة.",
          ur: "محفوظ site-data.js ڈاؤن لوڈ ہو گیا! اسے اپنے js/ فولڈر میں اپ لوڈ کریں۔",
          fa: "فایل امن site-data.js (بدون داده‌های حساس) با موفقیت دانلود شد! آن را در پوشه js/ هاست آپلود کنید.",
          ps: "خوندي site-data.js فایل ډاونلوډ شو! هغه په خپل js/ فولډر کې پورته کړئ.",
          so: "Faylka ammaan ee site-data.js waa la soo dejiyay! Ku geli galka js/ ee martigelinta.",
          tr: "Güvenli site-data.js indirildi! Güncellemelerin görünmesi için js/ klasörüne yükleyin.",
          ku: "Pelê ewle yê site-data.js hat daxistin! Li peldanka js/ bar bike."
        };
        alert(pubMsg[getLang()] || pubMsg.nb);
      });
    }

    const forgotBtn = document.getElementById("btn-admin-forgot-pass");
    if (forgotBtn) {
      forgotBtn.addEventListener("click", async () => {
        const uEl = document.getElementById("admin-user");
        const errEl = document.getElementById("admin-login-error");
        const infoEl = document.getElementById("admin-login-info");
        if (errEl) errEl.style.display = "none";
        if (infoEl) infoEl.style.display = "none";
        const raw = (uEl && uEl.value || "").trim();
        const l = getLang();
        const FP_MSG = {
          nb: { enter: "Skriv inn e-postadressen din (eller «admin») i feltet over først.", sent: (e) => `✅ Tilbakestillingslenke for passord er sendt til ${e}. Sjekk innboksen eller søppelpost.`, fail: "⚠️ Kunne ikke sende tilbakestillingslenke. Kontroller e-postadressen." },
          en: { enter: "Please enter your email address (or «admin») in the field above first.", sent: (e) => `✅ Password reset link sent to ${e}. Check your inbox or spam folder.`, fail: "⚠️ Could not send password reset email. Please check the email address." },
          ar: { enter: "أدخل بريدك الإلكتروني المسجّل (أو «admin») في الحقل أعلاه أولاً.", sent: (e) => `✅ تم إرسال رابط استعادة كلمة المرور إلى ${e}. تحقّق من البريد الوارد أو الرسائل غير المرغوب فيها.`, fail: "⚠️ تعذّر إرسال رابط الاستعادة. تأكّد من صحة البريد الإلكتروني." },
          so: { enter: "Fadlan geli iimaylkaaga (ama «admin») sanduuqa kore marka hore.", sent: (e) => `✅ Xiriirka dib-u-dejinta furaha sirta waxaa loo diray ${e}.`, fail: "⚠️ Lama diri karin iimaylka dib-u-dejinta. Hubi iimaylka." },
          tr: { enter: "Lütfen önce yukarıdaki alana e-posta adresinizi (veya «admin») yazın.", sent: (e) => `✅ Şifre sıfırlama bağlantısı ${e} adresine gönderildi.`, fail: "⚠️ Şifre sıfırlama e-postası gönderilemedi. E-posta adresini kontrol edin." },
          ku: { enter: "Ji kerema xwe pêşî e-nameya xwe (an «admin») di qada jorîn de binivîse.", sent: (e) => `✅ Girêdana nûkirina şîfreyê ji ${e} re hat şandin.`, fail: "⚠️ E-nameya nûkirina şîfreyê nehat şandin." },
          ur: { enter: "براہِ کرم پہلے اوپر والے خانے میں اپنا ای میل (یا «admin») درج کریں۔", sent: (e) => `✅ پاس ورڈ ری سیٹ لنک ${e} پر بھیج دیا گیا ہے۔`, fail: "⚠️ پاس ورڈ ری سیٹ لنک نہیں بھیجا جا سکا۔ ای میل چیک کریں۔" },
          fa: { enter: "لطفاً ابتدا ایمیل ثبت‌شده خود (یا «admin») را در کادر بالا وارد کنید.", sent: (e) => `✅ لینک بازیابی رمز عبور به ${e} ارسال شد. صندوق ورودی را بررسی کنید.`, fail: "⚠️ ارسال لینک بازیابی ممکن نشد. آدرس ایمیل را بررسی کنید." },
          ps: { enter: "مهرباني وکړئ لومړی پورته خپل برېښنالیک (یا «admin») ولیکئ.", sent: (e) => `✅ د پټنوم بېرته راګرځولو لینک ${e} ته ولېږل شو.`, fail: "⚠️ د پټنوم لینک ونه لېږل شو. برېښنالیک وګورئ." }
        };
        const M = FP_MSG[l] || FP_MSG.nb;
        if (!raw) {
          if (errEl) { errEl.style.display = "block"; errEl.textContent = M.enter; }
          return;
        }
        forgotBtn.disabled = true;
        try {
          const res = window.NKS_FIREBASE && typeof window.NKS_FIREBASE.sendPasswordReset === "function"
            ? await window.NKS_FIREBASE.sendPasswordReset(raw)
            : { ok: false, reason: "offline" };
          if (res.ok) {
            if (infoEl) { infoEl.style.display = "block"; infoEl.textContent = M.sent(res.email); }
          } else {
            if (errEl) { errEl.style.display = "block"; errEl.textContent = res.reason === "invalid_email" ? M.enter : M.fail; }
          }
        } finally {
          forgotBtn.disabled = false;
        }
      });
    }

    const logoutBtn = document.getElementById("btn-admin-logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        if (!confirmDiscardUnsavedAdminWork()) return;
        clearAdminSessionStorage();
        if (window.__NKS_ADM_UI && window.__NKS_ADM_UI.resetAdminUserEdit) window.__NKS_ADM_UI.resetAdminUserEdit();
        if (window.__NKS_ADM_UI && window.__NKS_ADM_UI.resetDisplayPending) window.__NKS_ADM_UI.resetDisplayPending();
        clearAdminDomPanels();
        closeModalById("modal-admin-panel");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAdminEvents);
  } else {
    bindAdminEvents();
  }
  setTimeout(() => { pullFuelFromFirestore(); }, 1200);
  setInterval(() => { if (!document.hidden) pullFuelFromFirestore(); }, 5 * 60 * 1000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && (Date.now() - _lastFuelPullTs) > 5 * 60 * 1000) pullFuelFromFirestore();
  });

  // Direct Firestore REST sync for `nks_fuel` collection (works seamlessly with GitHub Actions + public visitors)
  const NKS_FUEL_PROJECT_ID = "norkultursenter-harstad";

  function parseFsNumField(fields, key) {
    const f = fields && fields[key];
    if (!f) return null;
    if (typeof f.doubleValue === "number") return f.doubleValue;
    if (typeof f.integerValue === "string") return Number(f.integerValue);
    return null;
  }

  function parseFsStrField(fields, key) {
    const f = fields && fields[key];
    return (f && typeof f.stringValue === "string") ? f.stringValue : "";
  }

  function pushFuelStationToFirestore(st) {
    if (!st || !st.id) return Promise.resolve(false);
    const diesel = Number(st.diesel);
    const petrol95 = Number(st.petrol95);
    if (!Number.isFinite(diesel) || diesel < 12 || diesel > 45) return Promise.resolve(false);
    if (!Number.isFinite(petrol95) || petrol95 < 12 || petrol95 > 45) return Promise.resolve(false);

    const url = `https://firestore.googleapis.com/v1/projects/${NKS_FUEL_PROJECT_ID}/databases/(default)/documents/nks_fuel/${encodeURIComponent(st.id)}?updateMask.fieldPath=diesel&updateMask.fieldPath=petrol95&updateMask.fieldPath=updatedAt&updateMask.fieldPath=updatedBy`;
    const body = {
      fields: {
        diesel: { doubleValue: Math.round(diesel * 100) / 100 },
        petrol95: { doubleValue: Math.round(petrol95 * 100) / 100 },
        updatedAt: { stringValue: String(st.updatedAt || new Date().toISOString()) },
        updatedBy: { stringValue: String(st.updatedBy || "Harstad").slice(0, 40) }
      }
    };
    const headers = { "Content-Type": "application/json" };
    try {
      if (window.firebase && typeof window.firebase.auth === "function" && window.firebase.auth().currentUser) {
        return window.firebase.auth().currentUser.getIdToken().then(tok => {
          if (tok) headers.Authorization = `Bearer ${tok}`;
          return fetch(url, { method: "PATCH", headers, body: JSON.stringify(body) }).then(r => r.ok);
        }).catch(() => false);
      }
    } catch {}
    return fetch(url, { method: "PATCH", headers, body: JSON.stringify(body) })
      .then(r => r.ok)
      .catch(() => false);
  }

  function _nksFetchTimeout(url, opts, ms) {
    if (typeof AbortController === "undefined") return fetch(url, opts);
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms || 7000);
    return fetch(url, Object.assign({}, opts || {}, { signal: ctrl.signal })).finally(() => clearTimeout(t));
  }

  let _fuelPullPromise = null;
  let _lastFuelPullTs = 0;
  function pullFuelFromFirestore() {
    if (_fuelPullPromise) return _fuelPullPromise;
    _lastFuelPullTs = Date.now();
    const url = `https://firestore.googleapis.com/v1/projects/${NKS_FUEL_PROJECT_ID}/databases/(default)/documents/nks_fuel?pageSize=20`;
    _fuelPullPromise = _nksFetchTimeout(url, { headers: { Accept: "application/json" }, cache: "no-store" }, 7000)
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        const docs = (data && Array.isArray(data.documents)) ? data.documents : [];
        if (!docs.length) {
          return fetch("data/fuel-prices.json?t=" + Math.floor(Date.now() / 300000), { cache: "no-store" })
            .then(r => r.ok ? r.json() : null)
            .then(j => {
              const arr = (j && Array.isArray(j.stations)) ? j.stations : [];
              if (!arr.length) return false;
              hydrateCommunityToolsDefaults(STORE);
              const list = STORE.settings.fuelStations || [];
              let chg = false;
              arr.forEach(item => {
                const st = list.find(x => x && x.id === item.id);
                if (!st) return;
                const dV = Number(item.diesel);
                const pV = Number(item.petrol95);
                if (Number.isFinite(dV) && dV >= 12 && dV <= 45 && Math.abs(dV - Number(st.diesel || 0)) > 0.001) {
                  st.diesel = Math.round(dV * 100) / 100;
                  chg = true;
                }
                if (Number.isFinite(pV) && pV >= 12 && pV <= 45 && Math.abs(pV - Number(st.petrol95 || 0)) > 0.001) {
                  st.petrol95 = Math.round(pV * 100) / 100;
                  chg = true;
                }
              });
              if (chg) {
                try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STORE)); } catch {}
                if (typeof window.NKS_REFRESH_UI === "function") window.NKS_REFRESH_UI();
              }
              return chg;
            })
            .catch(() => false);
        }
        hydrateCommunityToolsDefaults(STORE);
        const list = STORE.settings.fuelStations || [];
        let changed = false;
        docs.forEach(doc => {
          const docName = String(doc.name || "");
          const stationId = docName.split("/").pop();
          const st = list.find(x => x && x.id === stationId);
          if (!st || !doc.fields) return;
          const dVal = parseFsNumField(doc.fields, "diesel");
          const pVal = parseFsNumField(doc.fields, "petrol95");
          const uAt = parseFsStrField(doc.fields, "updatedAt");
          const uBy = parseFsStrField(doc.fields, "updatedBy");
          const localTs = Date.parse(st.updatedAt || "") || 0;
          const remoteTs = Date.parse(uAt || "") || 0;
          // Apply if remote doc is newer OR local still holds static seed timestamp
          if (remoteTs >= localTs || !localTs) {
            if (Number.isFinite(dVal) && dVal >= 12 && dVal <= 45 && Math.abs(dVal - Number(st.diesel || 0)) > 0.001) {
              st.diesel = Math.round(dVal * 100) / 100;
              changed = true;
            }
            if (Number.isFinite(pVal) && pVal >= 12 && pVal <= 45 && Math.abs(pVal - Number(st.petrol95 || 0)) > 0.001) {
              st.petrol95 = Math.round(pVal * 100) / 100;
              changed = true;
            }
            if (uAt && remoteTs > localTs) {
              st.updatedAt = uAt;
              if (uBy) st.updatedBy = uBy;
              changed = true;
            }
          }
        });
        if (changed) {
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STORE)); } catch {}
          if (typeof window.NKS_REFRESH_UI === "function") window.NKS_REFRESH_UI();
        }
        return changed;
      })
      .catch(() => false).finally(() => { _fuelPullPromise = null; });
    return _fuelPullPromise;
  }

  // Expose global store, utils, and admin refresh API for app.js
  const _fuelCooldownMap = {};
  function updateFuelPrice(stationId, fuelType, rawPrice) {
    const val = Math.round(Number(String(rawPrice || "").replace(",", ".")) * 100) / 100;
    if (!Number.isFinite(val) || val < 12 || val > 45) {
      return { ok: false, reason: "range" };
    }
    const key = `${stationId}:${fuelType}`;
    const now = Date.now();
    if (!isLoggedIn() && _fuelCooldownMap[key] && (now - _fuelCooldownMap[key]) < 30000) {
      return { ok: false, reason: "cooldown" };
    }
    hydrateCommunityToolsDefaults(STORE);
    const st = (STORE.settings.fuelStations || []).find(s => s.id === stationId);
    if (!st) return { ok: false, reason: "not_found" };
    if (fuelType === "petrol95") st.petrol95 = val;
    else st.diesel = val;
    st.updatedAt = new Date().toISOString();
    st.updatedBy = isLoggedIn() ? "Admin" : "Harstad";
    _fuelCooldownMap[key] = now;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STORE)); } catch {}
    if (typeof window.NKS_REFRESH_UI === "function") window.NKS_REFRESH_UI();
    pushFuelStationToFirestore(st);
    if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.schedulePush === "function") {
      try { window.NKS_FIREBASE.schedulePush(); } catch {}
    }
    return { ok: true, station: st };
  }

  window.NKS_STORE = {
    get: () => STORE,
    save: saveStore,
    applyCloudUpdate,
    restoreDefaultGalleryPhotos,
    updateFuelPrice,
    pullFuelFromFirestore,
    pushAllFuelToFirestore: () => Promise.all(((STORE.settings && STORE.settings.fuelStations) || []).map(st => pushFuelStationToFirestore(st))),
    getPublicPayload: () => ({
      publishedAt: STORE._publishedAt || new Date().toISOString(),
      news: STORE.news || [],
      ticker: STORE.ticker || [],
      customWisdom: STORE.customWisdom || [],
      quranSchool: STORE.quranSchool || {},
      gallery: STORE.gallery || {},
      greetings: STORE.greetings || DEFAULT_GREETINGS,
      board: STORE.board || [],
      settings: sanitizePublicSettings(STORE.settings || {}),
      communitySection: STORE.communitySection || buildDefaultCommunitySection(),
      visibility: STORE.visibility || buildDefaultVisibility(),
      staticPages: STORE.staticPages || {}
    }),
    addRecurringPledge: (pledge) => {
      STORE.recurringPledges = STORE.recurringPledges || [];
      STORE.recurringPledges.unshift({
        id: "pl_" + Date.now(),
        date: getHarstadTodayISO(),
        ...pledge
      });
      saveStore(true);
    },
    addMember: (member) => {
      STORE.members = STORE.members || [];
      const existingIdx = STORE.members.findIndex(m => m.fnr && m.fnr === member.fnr);
      if (existingIdx >= 0) {
        STORE.members[existingIdx] = { ...STORE.members[existingIdx], ...member, status: "active" };
      } else {
        STORE.members.unshift(member);
      }
      saveStore(true);
    },
    withdrawMember: (fnr, reason, withdrawnDate, firstName, lastName) => {
      const clean = String(fnr || "").replace(/\D/g, "");
      const wDate = withdrawnDate || getHarstadTodayISO();
      const m = (STORE.members || []).find(x => x.fnr === clean);
      if (m) {
        if (firstName) m.firstName = firstName;
        if (lastName) m.lastName = lastName;
        m.status = "withdrawn";
        m.withdrawnAt = wDate;
        m.withdrawReason = reason || "";
      } else {
        STORE.members.unshift({
          id: "w_" + Date.now(),
          firstName: firstName || "Utmeldt",
          lastName: lastName || "Medlem",
          fnr: clean,
          phone: "",
          email: "",
          address: "",
          group: "all",
          status: "withdrawn",
          registeredAt: wDate,
          withdrawnAt: wDate,
          withdrawReason: reason || ""
        });
      }
      saveStore(true);
    }
  };

  window.NKS_UTILS = {
    LANGS, DEFAULT_BOARD_COMMITTEES, getBoardCommitteeByKey, isDeputyBoardMember, isRtlCode, getLang, tMain, tAdm, pickLang, escapeHtml, isolateLtrTokens, isolateLtrHtml, getHarstadTodayISO, safeMediaUrl, normalizeGalleryCategory, sanitizeUrl, sanitizeHtml, sanitizeVideoEmbedUrl, sanitizePublicSettings, sanitizeCsvCell, isSafeHttpsUrl,
    parseNorwegianFnr, isAtLeast18, wasRegisteredBefore15,
    normalizeNorwayPhone, applyLogoWatermark, needsOverlayWatermark, watermarkImgHtml, autoTranslateToAllLangs, translateOneLang, translateBatchOneLang, getLastTranslateReport, resetTranslateReport, formatTranslateWarning,
    ABOUT_CENTER_I18N, looksLikeNorwegianAbout,
    MOSQUE_PAGE_I18N, looksLikeNorwegianMosque,
    DEFAULT_MOSQUE_RENOVATION, DEFAULT_MEMBERSHIP_FROZEN_NOTICE, DEFAULT_RAMADAN_WELCOME, DEFAULT_RAMADAN_TARAWEEH, DEFAULT_EID_GREETING, DEFAULT_EID_PRAYER_LOC
  };

  window.NKS_ADMIN = {
    open: handleAdminEntry,
    hasUnsavedDraft: hasUnsavedNewsDraft,
    hasUnsavedDisplayChanges,
    confirmDiscardUnsaved: confirmDiscardUnsavedAdminWork,
    flushPendingUi: flushPendingPublicUiRefresh,
    refreshLanguage: () => {
      if (isLoggedIn()) {
        captureNewsDraftFromDom();
        renderAdminPanel();
      }
    },
    hasPermission,
    isSuperAdmin,
    refresh: () => {
      // Never wipe active admin inputs during background sync; update header badge & re-check permissions!
      if (isLoggedIn()) {
        enforceAdminPermissions();
      } else {
        const admModal = document.getElementById("modal-admin-panel");
        if (admModal && admModal.classList.contains("open")) {
          clearAdminDomPanels();
          closeModalById("modal-admin-panel");
        }
      }
      if (window.NKS_FIREBASE && typeof window.NKS_FIREBASE.refreshBadge === "function") {
        window.NKS_FIREBASE.refreshBadge();
      }
    }
  };

  /* v12.71 Lazy Proxy for Unified Luxury Card Renderer (js/mod-luxury-card.js — 0 KB boot!) */
  let _luxCardPromise = null;
  function _ensureLuxuryCardMod() {
    if (window.__NKS_MOD_LUXURY_CARD && window.NKS_LUXURY_CARD && !window.NKS_LUXURY_CARD.__isProxy) {
      return Promise.resolve(true);
    }
    if (_luxCardPromise) return _luxCardPromise;
    _luxCardPromise = new Promise((resolve) => {
      const sc = document.createElement("script");
      sc.src = "js/mod-luxury-card.js?v=12.71";
      sc.async = true;
      sc.onload = () => resolve(Boolean(window.__NKS_MOD_LUXURY_CARD));
      sc.onerror = () => { _luxCardPromise = null; resolve(false); };
      document.head.appendChild(sc);
    });
    return _luxCardPromise;
  }
  window.NKS_LUXURY_CARD = {
    __isProxy: true,
    renderCanvas: async (opts) => (await _ensureLuxuryCardMod()) ? window.NKS_LUXURY_CARD.renderCanvas(opts) : null,
    shareCanvasWithPreview: async (cv, opts) => { if (await _ensureLuxuryCardMod()) return window.NKS_LUXURY_CARD.shareCanvasWithPreview(cv, opts); },
    compressBlob: async (cv) => (await _ensureLuxuryCardMod()) ? window.NKS_LUXURY_CARD.compressBlob(cv) : null,
    choosePrintSize: async (cv, opts) => (await _ensureLuxuryCardMod()) ? window.NKS_LUXURY_CARD.choosePrintSize(cv, opts) : "single",
    share: async (opts) => { if (await _ensureLuxuryCardMod()) return window.NKS_LUXURY_CARD.share(opts); }
  };

  /* v12.71 Strict CSP (style-src-attr 'none') Unified CSSOM Hydrator */
  const NKS_DYN_VAR_SEL = "[data-nks-w],[data-nks-fs],[data-nks-ff],[data-nks-bg],[data-nks-bc],[data-nks-btc],[data-nks-col],[data-nks-op],[data-nks-dua-acc],[data-nks-callig-lang]";
  function _hydrateNksDynEl(el) {
    if (!el || el.nodeType !== 1 || !el.hasAttribute) return;
    if (el.hasAttribute("data-nks-w")) {
      const v = Number(el.getAttribute("data-nks-w"));
      if (Number.isFinite(v)) el.style.width = `${Math.max(0, Math.min(100, v))}%`;
    }
    if (el.hasAttribute("data-nks-fs")) {
      const v = Number(el.getAttribute("data-nks-fs"));
      if (Number.isFinite(v) && v > 0.4 && v < 4.5) el.style.fontSize = `${v}rem`;
    }
    if (el.hasAttribute("data-nks-ff")) {
      const ff = el.getAttribute("data-nks-ff");
      if (ff) el.style.fontFamily = ff;
    }
    if (el.hasAttribute("data-nks-bg")) {
      const v = el.getAttribute("data-nks-bg");
      if (v) el.style.background = v;
    }
    if (el.hasAttribute("data-nks-bc")) {
      const v = el.getAttribute("data-nks-bc");
      if (v) el.style.borderColor = v;
    }
    if (el.hasAttribute("data-nks-btc")) {
      const v = el.getAttribute("data-nks-btc");
      if (v) el.style.borderTopColor = v;
    }
    if (el.hasAttribute("data-nks-col")) {
      const v = el.getAttribute("data-nks-col");
      if (v) el.style.color = v;
    }
    if (el.hasAttribute("data-nks-op")) {
      const v = Number(el.getAttribute("data-nks-op"));
      if (Number.isFinite(v)) {
        el.style.setProperty("--ram-wm-op", String(v));
        if (el.tagName === "IMG") el.style.opacity = String(v);
      }
    }
    if (el.hasAttribute("data-nks-dua-acc")) {
      const v = el.getAttribute("data-nks-dua-acc");
      if (v) el.style.setProperty("--ram-dua-accent", v);
    }
    if (el.hasAttribute("data-nks-callig-lang")) {
      const lg = String(el.getAttribute("data-nks-callig-lang") || "nb").replace(/[^a-z]/g, "");
      if (lg) el.style.setProperty("--ram-tt-callig", `url('../images/callig-ramadan-${lg}.webp?v=12.71')`);
    }
  }
  function applyNksDynamicVars(rootEl) {
    const scope = (rootEl && rootEl.querySelectorAll) ? rootEl : document;
    if (scope !== document && scope.matches && scope.matches(NKS_DYN_VAR_SEL)) {
      _hydrateNksDynEl(scope);
    }
    const list = scope.querySelectorAll(NKS_DYN_VAR_SEL);
    for (let i = 0; i < list.length; i++) _hydrateNksDynEl(list[i]);
  }
  window.NKS_APPLY_DYNAMIC_VARS = applyNksDynamicVars;
  if (typeof MutationObserver === "function" && !window.__NKS_PUB_VARS_OBS) {
    window.__NKS_PUB_VARS_OBS = true;
    const _pendingDynNodes = new Set();
    let _dynRaf = 0;
    const _flushDynNodes = () => {
      _dynRaf = 0;
      _pendingDynNodes.forEach((n) => {
        if (n && n.isConnected) applyNksDynamicVars(n);
      });
      _pendingDynNodes.clear();
    };
    const _pubObs = new MutationObserver((muts) => {
      let queued = false;
      for (let i = 0; i < muts.length; i++) {
        const added = muts[i].addedNodes;
        if (!added || !added.length) continue;
        for (let j = 0; j < added.length; j++) {
          const nd = added[j];
          if (!nd || nd.nodeType !== 1) continue;
          if (nd.childElementCount === 0) {
            if (!nd.hasAttributes || !nd.hasAttributes()) continue;
            const attrs = nd.attributes;
            let hasDynAttr = false;
            for (let k = 0; k < attrs.length; k++) {
              if (attrs[k].name.startsWith("data-nks-")) { hasDynAttr = true; break; }
            }
            if (!hasDynAttr) continue;
          }
          _pendingDynNodes.add(nd);
          queued = true;
        }
      }
      if (queued && !_dynRaf) {
        _dynRaf = (typeof requestAnimationFrame === "function")
          ? requestAnimationFrame(_flushDynNodes)
          : setTimeout(_flushDynNodes, 16);
      }
    });
    const _bindPub = () => {
      if (!document.body) return;
      applyNksDynamicVars(document.body);
      _pubObs.observe(document.body, { childList: true, subtree: true });
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", _bindPub, { once: true });
    else _bindPub();
  }

})();
