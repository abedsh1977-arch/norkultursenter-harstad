/* Nor Kultursenter Harstad — Greetings & Condolences Page Engine (CSP-safe) */
(function () {
      const U = window.NKS_UTILS;
      const S = window.NKS_STORE;
      let lang = localStorage.getItem("nks_lang") || "nb";
      let filter = "all";
      const runtimeCache = {};

      const FALLBACKS = {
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

      const UI_LABELS = {
        nb: { title: "💐 Hilsener & kondolanser", sub: "Alle hilsener og kondolanser til familiene i Harstad", back: "← Hjem", all: "Alle", gr: "🎉 Hilsener", co: "🕊️ Kondolanser", badgeGr: "🎉 Hilsen", badgeCo: "🕊️ Kondolanse" },
        en: { title: "💐 Greetings & Condolences", sub: "All greetings and condolences for families in Harstad", back: "← Home", all: "All", gr: "🎉 Greetings", co: "🕊️ Condolences", badgeGr: "🎉 Greeting", badgeCo: "🕊️ Condolence" },
        ar: { title: "💐 مناسبات اجتماعية", sub: "جميع التهاني والمواساة لأسر الجالية في هارستاد", back: "← الرئيسية", all: "الكل", gr: "🎉 التهاني", co: "🕊️ التعازي", badgeGr: "🎉 تهنئة", badgeCo: "🕊️ تعزية ومواساة" },
        ur: { title: "💐 مبارکباد اور تعزیت", sub: "ہارسٹاڈ کے خاندانوں کے لیے تمام مبارکباد اور تعزیت", back: "← ہوم", all: "سب", gr: "🎉 مبارکباد", co: "🕊️ تعزیت", badgeGr: "🎉 مبارکباد", badgeCo: "🕊️ تعزیت" },
        fa: { title: "💐 مناسبت‌های اجتماعی (تبریک و تسلیت)", sub: "تمام تبریکات و پیام‌های تسلیت برای خانواده‌های هارستاد", back: "← صفحه اصلی", all: "همه", gr: "🎉 تبریکات", co: "🕊️ تسلیت‌ها", badgeGr: "🎉 تبریک", badgeCo: "🕊️ تسلیت و همدردی" },
        ps: { title: "💐 ټولنیزې مناسبتونه (مبارکي او تسلیت)", sub: "د هارسټاد کورنیو لپاره ټولې مبارکۍ او د تسلیت پیغامونه", back: "← اصلي پاڼه", all: "ټول", gr: "🎉 مبارکۍ", co: "🕊️ تسلیتونه", badgeGr: "🎉 مبارکي", badgeCo: "🕊️ تسلیت او خواخوږي" },
        so: { title: "💐 Hambalyo & Tacsi", sub: "Dhammaan hambalyada iyo tacsida qoysaska Harstad", back: "← Bogga hore", all: "Dhammaan", gr: "🎉 Hambalyo", co: "🕊️ Tacsi", badgeGr: "🎉 Hambalyo", badgeCo: "🕊️ Tacsi" },
        tr: { title: "💐 Tebrikler & Taziye", sub: "Harstad aileleri için tüm tebrik ve taziye kartları", back: "← Ana Sayfa", all: "Tümü", gr: "🎉 Tebrikler", co: "🕊️ Taziye", badgeGr: "🎉 Tebrikler", badgeCo: "🕊️ Taziye" },
        ku: { title: "💐 Pîrozbahî & Sersaxî", sub: "Hemû pîrozbahî û sersaxî ji bo malbatên li Harstad", back: "← Serûpel", all: "Hemû", gr: "🎉 Pîrozbahî", co: "🕊️ Sersaxî", badgeGr: "🎉 Pîrozbahî", badgeCo: "🕊️ Sersaxî" }
      };

      function isArabic(s) { return /[\u0600-\u06FF]/.test(String(s || "")); }

      function matchSeed(item) {
        if (!item) return null;
        if (item.id && FALLBACKS[item.id]) return FALLBACKS[item.id];
        const arT = (item.title && item.title.ar) || "";
        const arM = (item.message && item.message.ar) || "";
        const c = arT + " " + arM;
        if (c.includes("العيد المبارك")) return FALLBACKS.gr_3;
        if (c.includes("الزواج السعيد")) return FALLBACKS.gr_2;
        if (c.includes("فقيد الجالية") || c.includes("إنا لله وإنا إليه راجعون")) return FALLBACKS.gr_1;
        return null;
      }

      function translateOnFly(item, field, arText) {
        if (!arText || lang === "ar") return;
        const key = lang + "::" + arText;
        if (runtimeCache[key]) return;
        runtimeCache[key] = "pending";
        const runner = (U && typeof U.translateOneLang === "function")
          ? U.translateOneLang(arText, "ar", lang).then(r => (r && r.ok ? r.text : ""))
          : Promise.resolve("");
        runner.then(tr => {
          if (tr && tr.trim() && tr.trim() !== arText.trim()) {
            runtimeCache[key] = tr.trim();
            if (item && item[field] && typeof item[field] === "object") {
              item[field][lang] = tr.trim();
              try { S.save(true); } catch {}
            }
            render();
          }
        }).catch(() => {});
      }

      function pickField(item, field) {
        const obj = item && item[field];
        const raw = (obj && typeof obj === "object" && obj[lang]) ? String(obj[lang]).trim() : "";
        const arVal = (obj && typeof obj === "object" && obj.ar) ? String(obj.ar).trim() : "";
        const badArabic = !["ar", "ur", "fa", "ps"].includes(lang) && isArabic(raw);
        const dupArabic = lang !== "ar" && arVal && raw === arVal;
        if (raw && !badArabic && !dupArabic) return raw;

        const seed = matchSeed(item);
        if (seed && seed[lang] && seed[lang][field]) return seed[lang][field];

        const src = arVal || raw || (U ? U.pickLang(obj, "ar") : "");
        if (src && lang !== "ar") {
          const cached = runtimeCache[lang + "::" + src];
          if (cached && cached !== "pending") return cached;
          translateOnFly(item, field, src);
        }
        return raw || (U ? U.pickLang(obj, lang) : (typeof obj === "string" ? obj : ""));
      }

      function render() {
        const dict = (window.NKS_I18N && window.NKS_I18N[lang]) || {};
        const ui = UI_LABELS[lang] || UI_LABELS.nb;
        document.documentElement.lang = lang;
        document.documentElement.dir = dict.dir || (["ar", "ur", "fa", "ps"].includes(lang) ? "rtl" : "ltr");
        const bn = document.querySelector(".brand-name");
        const bs = document.querySelector(".brand-sub");
        if (bn && dict.brandName) bn.textContent = dict.brandName;
        if (bs && dict.brandSub) bs.textContent = dict.brandSub;
        const sel = document.getElementById("gr-page-lang");
        if (sel) sel.value = lang;

        const customTitle = S && S.get().settings && S.get().settings.greetingsTitle && S.get().settings.greetingsTitle[lang];
        const cleanCustom = (customTitle && !(!["ar", "ur", "fa", "ps"].includes(lang) && isArabic(customTitle))) ? customTitle : "";
        document.getElementById("gr-page-title").textContent = String(cleanCustom || ui.title || "").replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]+/u, "").trim();
        document.getElementById("gr-page-sub").textContent = ui.sub;
        const backBtn = document.querySelector('a[href="index.html#greetings-section"]');
        if (backBtn) backBtn.textContent = ui.back;

        const fBtns = document.querySelectorAll("#gr-page-filters .filter-pill");
        if (fBtns[0]) fBtns[0].textContent = ui.all;
        if (fBtns[1]) fBtns[1].textContent = ui.gr;
        if (fBtns[2]) fBtns[2].textContent = ui.co;

        const list = ((S && S.get().greetings) || [])
          .filter(g => g && g.visible !== false)
          .slice()
          .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
          .filter(g => filter === "all" || g.type === filter);

        const esc = (U && U.escapeHtml) ? U.escapeHtml : (s => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"));
        const safeUrl = (U && U.safeMediaUrl) ? U.safeMediaUrl : (u => String(u || ""));
        document.getElementById("gr-page-grid").innerHTML = list.map(item => {
          const isCond = item.type === "condolence";
          const badge = isCond ? ui.badgeCo : ui.badgeGr;
          const imgUrl = safeUrl(item.image, "images/greeting-eid.jpg");
          const titleTxt = pickField(item, "title");
          const msgTxt = pickField(item, "message");
          const themeCls = isCond ? "is-condolence" : "is-greeting";
          return `
            <article class="occasion-card ${themeCls}" data-gr-id="${esc(item.id || "")}">
              <div class="occasion-media-frame">
                <div class="occasion-thumb-wrap">
                  <img ${window.NKS_MEDIA && window.NKS_MEDIA.buildImgAttrs ? window.NKS_MEDIA.buildImgAttrs(imgUrl, "(max-width: 640px) 92vw, 360px", { width: 480, height: 300 }) : `src="${esc(imgUrl)}" loading="lazy" decoding="async" width="480" height="300"`} class="occasion-thumb" alt="${esc(titleTxt)}" />
                  ${U && U.watermarkImgHtml ? U.watermarkImgHtml(imgUrl, item.cleanWatermark) : ""}
                  <span class="occasion-pill">${esc(badge)}</span>
                </div>
              </div>
              <div class="occasion-body">
                <h3 class="occasion-title">${esc(titleTxt)}</h3>
                <p class="occasion-msg">${esc(msgTxt)}</p>
                <div class="occasion-foot">
                  <span class="occasion-date date-with-ico"><img src="images/icon-calendar.png?v=11.18" class="date-ico-inline" alt=""  width="44" height="44" /><span>${esc(item.date || "")}</span></span>
                  ${(S && S.get().visibility && S.get().visibility.whatsappShare === false) ? "" : `<a href="https://wa.me/?text=${encodeURIComponent(badge + "\n*" + titleTxt + "*\n" + msgTxt + "\n📅 " + (item.date || "") + "\n🔗 " + (location.origin + location.pathname) + "?id=" + encodeURIComponent(item.id || "") + "\n🌐 " + (location.origin + location.pathname.replace(/[^/]*$/, "")) + "")}" target="_blank" rel="noopener noreferrer" class="btn-wa-share occasion-wa-btn" title="WhatsApp" aria-label="WhatsApp"><img src="images/icon-whatsapp.png?v=11.18" class="wa-ico-img" alt=""  width="20" height="20" /></a>`}
                </div>
              </div>
            </article>`;
        }).join("");
      }

      document.getElementById("gr-page-lang").addEventListener("change", (e) => {
        lang = e.target.value;
        localStorage.setItem("nks_lang", lang);
        render();
      });
      document.getElementById("gr-page-filters").addEventListener("click", (e) => {
        const b = e.target.closest("[data-filter]");
        if (!b) return;
        filter = b.dataset.filter;
        document.querySelectorAll("#gr-page-filters .filter-pill").forEach(x => x.classList.toggle("active", x === b));
        render();
      });
      window.NKS_REFRESH_UI = render;
      render();
      try {
        const targetId = new URLSearchParams(window.location.search).get("id");
        if (targetId) {
          setTimeout(() => {
            const card = document.querySelector(`[data-gr-id="${CSS.escape ? CSS.escape(targetId) : targetId}"]`);
            if (card) {
              card.style.outline = "3px solid #c99738";
              card.style.boxShadow = "0 0 0 4px rgba(201,151,56,0.22)";
              card.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }, 180);
        }
      } catch {}
    })();
