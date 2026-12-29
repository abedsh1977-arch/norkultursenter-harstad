/* Nor Kultursenter — Greetings & Condolences Page Engine (CSP-safe) */
(function () {
      const U = window.NKS_UTILS;
      const S = window.NKS_STORE;
      try { const _tp = localStorage.getItem("nks_theme") || "auto"; const _dk = _tp === "dark" || (_tp === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches); document.documentElement.setAttribute("data-theme", _dk ? "dark" : "light"); } catch (_) {}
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

      const GP_EXTRA_9 = {
        nb: { more: "Les mer", less: "Vis mindre", pngBtn: "🖼️ Kort", pngTitle: "Lagre / del bildekort (PNG)", printBtn: "🖨️", printTitle: "Skriv ut (A4)", condLine: "Innaa lillaahi wa innaa ilayhi raaji'uun" },
        en: { more: "Read more", less: "Show less", pngBtn: "🖼️ Card", pngTitle: "Save / Share Greeting Card (PNG)", printBtn: "🖨️", printTitle: "Print (A4)", condLine: "Inna lillahi wa inna ilayhi raji'un" },
        ar: { more: "اقرأ المزيد", less: "عرض أقل", pngBtn: "🖼️ بطاقة", pngTitle: "حفظ / مشاركة كبطاقة معايدة (PNG)", printBtn: "🖨️", printTitle: "طباعة (A4)", condLine: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ" },
        ur: { more: "مزید پڑھیں", less: "کم دکھائیں", pngBtn: "🖼️ کارڈ", pngTitle: "کارڈ تصویر (PNG)", printBtn: "🖨️", printTitle: "پرنٹ (A4)", condLine: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ" },
        fa: { more: "بیشتر بخوانید", less: "نمایش کمتر", pngBtn: "🖼️ کارت", pngTitle: "ذخیره / اشتراک کارت تصویری (PNG)", printBtn: "🖨️", printTitle: "چاپ (A4)", condLine: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ" },
        ps: { more: "نور ولولئ", less: "لږ وښایاست", pngBtn: "🖼️ کارت", pngTitle: "د انځور کارت (PNG)", printBtn: "🖨️", printTitle: "چاپ (A4)", condLine: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ" },
        so: { more: "Akhri wax badan", less: "Muuji in yar", pngBtn: "🖼️ Kaar", pngTitle: "Kaarka Sawirka (PNG)", printBtn: "🖨️", printTitle: "Daabac (A4)", condLine: "Innaa lillaahi wa innaa ilayhi raajicuun" },
        tr: { more: "Devamını oku", less: "Daha az", pngBtn: "🖼️ Kart", pngTitle: "Tebrik Kartı (PNG)", printBtn: "🖨️", printTitle: "Yazdır (A4)", condLine: "İnnâ lillâhi ve innâ ileyhi râciûn" },
        ku: { more: "Zêdetir bixwîne", less: "Kêmtir", pngBtn: "🖼️ Kart", pngTitle: "Karta Wêne (PNG)", printBtn: "🖨️", printTitle: "Çap bike (A4)", condLine: "İnna lîllahî we înna îleyhî racîûn" }
      };

      function isMobileOrTabletGp() {
        try {
          if (typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || "")) return true;
          if (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(pointer: coarse)").matches && window.innerWidth <= 1024) return true;
        } catch {}
        return false;
      }

      function loadImgGp(src) {
        return new Promise((res) => {
          if (!src) { res(null); return; }
          const raw = String(src).trim();
          const isLocal = raw.startsWith("data:") || raw.startsWith("blob:") || !/^https?:\/\//i.test(raw) || raw.startsWith(location.origin);
          const im = new Image();
          if (!isLocal) im.crossOrigin = "anonymous";
          im.onload = () => res(im.naturalWidth > 0 ? im : null);
          im.onerror = () => {
            if (!isLocal && typeof fetch === "function") {
              fetch(raw, { mode: "cors" }).then(r => r.ok ? r.blob() : null).then(bl => {
                if (!bl) { res(null); return; }
                const bu = URL.createObjectURL(bl);
                const im2 = new Image();
                im2.onload = () => { URL.revokeObjectURL(bu); res(im2.naturalWidth > 0 ? im2 : null); };
                im2.onerror = () => { URL.revokeObjectURL(bu); res(null); };
                im2.src = bu;
              }).catch(() => res(null));
            } else { res(null); }
          };
          im.src = raw;
        });
      }

      function wrapJpegAsA4PdfGp(jpegUint8, imgWidth, imgHeight) {
        const enc = new TextEncoder();
        const chunks = []; const offsets = [0]; let pos = 0;
        const pStr = (s) => { const b = enc.encode(s); chunks.push(b); pos += b.length; };
        const pByt = (u) => { chunks.push(u); pos += u.length; };
        pStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
        offsets.push(pos); pStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
        offsets.push(pos); pStr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
        offsets.push(pos); pStr("3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n");
        offsets.push(pos); pStr(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegUint8.length} >>\nstream\n`);
        pByt(jpegUint8); pStr("\nendstream\nendobj\n");
        const cnt = "q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n";
        offsets.push(pos); pStr(`5 0 obj\n<< /Length ${cnt.length} >>\nstream\n${cnt}endstream\nendobj\n`);
        const xp = pos; pStr(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
        for (let i = 1; i < offsets.length; i++) pStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
        pStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xp}\n%%EOF`);
        return new Blob(chunks, { type: "application/pdf" });
      }

      async function exportStandaloneGreetingA4Pdf(item) {
        const ui = UI_LABELS[lang] || UI_LABELS.nb;
        const gx = GP_EXTRA_9[lang] || GP_EXTRA_9.nb;
        const isCond = item.type === "condolence";
        const isRtl = ["ar", "ur", "fa", "ps"].includes(lang);
        const safeUrl = (U && U.safeMediaUrl) ? U.safeMediaUrl : (u => String(u || ""));
        const titleTxt = pickField(item, "title");
        const msgTxt = pickField(item, "message");
        const imgUrl = safeUrl(item.image, "images/greeting-eid.jpg");
        const directUrl = `${location.origin}${location.pathname}?id=${encodeURIComponent(item.id || "")}`;
        try {
          if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch {} }
          const W = 1240, H = 1754, SCALE = 1.5, M = 68, CW = W - M * 2;
          const cv = document.createElement("canvas");
          cv.width = Math.round(W * SCALE); cv.height = Math.round(H * SCALE);
          const ctx = cv.getContext("2d");
          ctx.scale(SCALE, SCALE);
          ctx.direction = isRtl ? "rtl" : "ltr";
          ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);
          ctx.strokeStyle = "#cbd7e6"; ctx.lineWidth = 1.5; ctx.strokeRect(32, 32, W - 64, H - 64);
          ctx.fillStyle = "#0b2239"; ctx.fillRect(M, 48, CW, 3);
          const [logoIm, photoIm, wmIm] = await Promise.all([
            loadImgGp("images/logo-main.png?v=12.28"),
            loadImgGp(imgUrl),
            loadImgGp("images/watermark-shield.png?v=12.28")
          ]);
          const dispFam = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
          const bodyFam = isRtl ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif';
          let y = 60;
          if (logoIm) ctx.drawImage(logoIm, isRtl ? (W - M - 74) : M, y, 74, 74);
          const tx = isRtl ? (W - M - 92) : (M + 92);
          ctx.textAlign = isRtl ? "right" : "left"; ctx.textBaseline = "top";
          ctx.fillStyle = "#0b2239"; ctx.font = `800 27px ${dispFam}`;
          const headTitle = String(ui.title || "").replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]+/u, "").trim();
          ctx.fillText(headTitle.slice(0, 60), tx, y + 4);
          ctx.fillStyle = "#475569"; ctx.font = `600 17px ${bodyFam}`;
          ctx.fillText(`Nor Kultursenter • Strandgata 19, 9405 Harstad${item.date ? " • " + item.date : ""}`, tx, y + 42);
          y += 86;
          ctx.fillStyle = "#c99738"; ctx.fillRect(M, y, CW, 3.5);
          y += 26;
          if (isCond) {
            ctx.fillStyle = "#0b2239"; ctx.font = `700 24px ${dispFam}`; ctx.textAlign = "center";
            ctx.fillText(gx.condLine, W / 2, y); y += 44;
          }
          ctx.textAlign = isRtl ? "right" : "left";
          ctx.fillStyle = "#0b2239"; ctx.font = `800 32px ${dispFam}`;
          wrapLinesGp(ctx, titleTxt, CW, 3).forEach(l => { ctx.fillText(l, isRtl ? (W - M) : M, y); y += 44; });
          y += 12;
          if (photoIm) {
            const maxH = 560;
            const r = Math.min(CW / photoIm.naturalWidth, maxH / photoIm.naturalHeight);
            const dw = Math.round(photoIm.naturalWidth * r), dh = Math.round(photoIm.naturalHeight * r);
            const dx = Math.round((W - dw) / 2);
            ctx.drawImage(photoIm, dx, y, dw, dh);
            ctx.strokeStyle = "#dbe4ef"; ctx.lineWidth = 1; ctx.strokeRect(dx, y, dw, dh);
            if (wmIm) {
              const s = 38;
              ctx.save(); ctx.globalAlpha = 0.88;
              ctx.drawImage(wmIm, isRtl ? (dx + 10) : (dx + dw - s - 10), y + dh - s - 10, s, s);
              ctx.restore();
            }
            y += dh + 26;
          }
          ctx.fillStyle = "#1e293b"; ctx.font = `500 23px ${bodyFam}`;
          ctx.textAlign = isRtl ? "right" : "left";
          String(msgTxt || "").split(/\n+/).forEach(para => {
            wrapLinesGp(ctx, para, CW, 14).forEach(l => {
              if (y < H - 105) { ctx.fillText(l, isRtl ? (W - M) : M, y); y += 35; }
            });
            y += 10;
          });
          const fy = H - 78;
          ctx.direction = "ltr";
          ctx.fillStyle = "#c99738"; ctx.fillRect(M, fy, CW, 2);
          ctx.fillStyle = "#0b2239"; ctx.font = `700 14px ${bodyFam}`; ctx.textAlign = "left";
          ctx.fillText(directUrl.slice(0, 48), M, fy + 11);
          ctx.font = `800 16px ${dispFam}`; ctx.textAlign = "center";
          ctx.fillText("1 / 1", W / 2, fy + 10);
          ctx.fillStyle = "#475569"; ctx.font = `600 14px ${bodyFam}`; ctx.textAlign = "right";
          ctx.fillText("Nor Kultursenter • Strandgata 19", W - M, fy + 11);
          const dataUrl = cv.toDataURL("image/jpeg", 0.9);
          const bin = atob((dataUrl.split(",")[1]) || "");
          const u8 = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
          const pdfBlob = wrapJpegAsA4PdfGp(u8, cv.width, cv.height);
          const fname = `NKS-Occasion-${item.date || "card"}.pdf`;
          const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
          if (typeof File !== "undefined" && navigator.share && navigator.canShare) {
            try {
              const pf = new File([pdfBlob], fname, { type: "application/pdf" });
              if (navigator.canShare({ files: [pf] })) { await navigator.share({ files: [pf], title: titleTxt }); return true; }
            } catch (e) { if (e && e.name === "AbortError") return true; }
          }
          const bu = URL.createObjectURL(pdfBlob);
          if (isIOS) window.open(bu, "_blank");
          else { const a = document.createElement("a"); a.href = bu; a.download = fname; document.body.appendChild(a); a.click(); a.remove(); }
          setTimeout(() => URL.revokeObjectURL(bu), 6000);
          return true;
        } catch { return false; }
      }

      async function printStandaloneGreeting(item) {
        if (!item) return;
        if (isMobileOrTabletGp()) {
          const ok = await exportStandaloneGreetingA4Pdf(item);
          if (ok) return;
        }
        const ui = UI_LABELS[lang] || UI_LABELS.nb;
        const gx = GP_EXTRA_9[lang] || GP_EXTRA_9.nb;
        const isCond = item.type === "condolence";
        const isRtl = ["ar", "ur", "fa", "ps"].includes(lang);
        const esc = (U && U.escapeHtml) ? U.escapeHtml : (s => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"));
        const safeUrl = (U && U.safeMediaUrl) ? U.safeMediaUrl : (u => String(u || ""));
        const badge = isCond ? ui.badgeCo : ui.badgeGr;
        const titleTxt = pickField(item, "title");
        const msgTxt = pickField(item, "message");
        const imgUrl = safeUrl(item.image, "images/greeting-eid.jpg");
        const directUrl = `${location.origin}${location.pathname}?id=${encodeURIComponent(item.id || "")}`;
        const fontFam = isRtl ? '"IBM Plex Sans Arabic", "Cairo", sans-serif' : '"Plus Jakarta Sans", "IBM Plex Sans Arabic", sans-serif';
        const sheetHtml = `
          <div class="nks-a4-pages">
            <section class="nks-a4-page" dir="${isRtl ? "rtl" : "ltr"}" data-nks-ff="${fontFam}">
              <div class="nks-a4-page-head">
                <div class="nks-print-header">
                  <div class="nks-print-header-main">
                    <img src="${esc((S && S.get && S.get().settings && S.get().settings.siteCms && S.get().settings.siteCms.brandLogo) ? safeUrl(S.get().settings.siteCms.brandLogo, "images/logo-main.png?v=12.28") : "images/logo-main.png?v=12.28")}" class="print-brand-logo print-keep-color" alt="Nor Kultursenter" width="44" height="44" loading="eager" decoding="sync" />
                    <div class="nks-u-23">
                      <h2 class="nks-print-head-title">${esc(String(ui.title || "").replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]+/u, "").trim())}</h2>
                      <div class="nks-print-head-sub">${(() => {
                        const oN = (U && U.tMain) ? U.tMain("footerOrgName") : "Nor Kultursenter";
                        const oA = (U && U.tMain) ? U.tMain("footerAddress") : "Strandgata 19, 9405 Harstad";
                        const oR = (U && U.tMain) ? U.tMain("footerOrgNr") : "Org.nr. 995 361 485";
                        const rawSub = `${esc(oN)} • ${esc(oA)} • ${esc(oR)}`;
                        return (isRtl && U && U.isolateLtrHtml) ? U.isolateLtrHtml(rawSub) : rawSub;
                      })()}</div>
                    </div>
                  </div>
                  <div class="nks-print-head-meta"><div><strong>${esc(badge)}</strong></div><div dir="ltr">${esc(item.date || "")}</div></div>
                </div>
              </div>
              <div class="nks-a4-page-body">
                ${isCond ? `<div class="doc-a4-claim nks-u-34">${esc(gx.condLine)}</div>` : ""}
                <h1 class="nks-u-24">${esc(titleTxt)}</h1>
                <div class="print-media-wrap">
                  <img src="${esc(imgUrl)}" class="print-content-img" alt="${esc(titleTxt)}" loading="eager" decoding="sync" />
                  ${U && U.watermarkImgHtml ? U.watermarkImgHtml(imgUrl, item.cleanWatermark) : ""}
                </div>
                <div class="nks-u-35">${esc(msgTxt)}</div>
              </div>
              <div class="nks-a4-page-foot">
                <div class="nks-print-footer">
                  <span class="nks-print-footer-url" dir="ltr">${esc(directUrl)}</span>
                  <span class="nks-print-footer-page" dir="ltr">1 / 1</span>
                  <span class="nks-print-footer-org">${(() => {
                    const oN = (U && U.tMain) ? U.tMain("footerOrgName") : "Nor Kultursenter";
                    const oA = (U && U.tMain) ? U.tMain("footerAddress") : "Strandgata 19, 9405 Harstad";
                    const rawF = `${esc(oN)} • ${esc(oA)}`;
                    return (isRtl && U && U.isolateLtrHtml) ? U.isolateLtrHtml(rawF) : rawF;
                  })()}</span>
                </div>
              </div>
            </section>
          </div>`;
        try {
          const oldF = document.getElementById("nks-print-sandbox-frame");
          if (oldF) oldF.remove();
          const iframe = document.createElement("iframe");
          iframe.id = "nks-print-sandbox-frame";
          iframe.setAttribute("aria-hidden", "true");
          iframe.className = "nks-a4-print-iframe";
          document.body.appendChild(iframe);
          const idoc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
          if (!idoc) throw new Error("no iframe doc");
          const iframeReady = new Promise(res => { let d = false; const f = () => { if (!d) { d = true; res(); } }; iframe.addEventListener("load", f, { once: true }); setTimeout(f, 1400); });
          idoc.open();
          idoc.write(`<!DOCTYPE html><html lang="${esc(lang)}" dir="${isRtl ? "rtl" : "ltr"}"><head><meta charset="UTF-8" /><base href="${esc(location.href.split("#")[0])}" /><title></title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=Cairo:wght@700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" /><link rel="stylesheet" href="css/nks-overrides.css?v=12.28" /><link rel="stylesheet" href="css/print.css?v=12.28" /></head><body class="nks-print-sandbox">${sheetHtml}</body></html>`);
          idoc.close();
          await iframeReady;
          const imgs = Array.from(idoc.querySelectorAll("img"));
          await Promise.race([
            Promise.all(imgs.map(im => (im.complete && im.naturalWidth > 0) ? Promise.resolve() : new Promise(res => { im.onload = res; im.onerror = res; }))),
            new Promise(res => setTimeout(res, 2200))
          ]);
          idoc.querySelectorAll(".print-media-wrap").forEach((wrap) => {
            const im = wrap.querySelector("img:not(.img-watermark):not(.print-brand-logo)");
            if (!im || !im.naturalWidth || !im.naturalHeight) return;
            const ratio = im.naturalWidth / im.naturalHeight;
            const maxHmm = ratio < 0.92 ? 102 : 114;
            const fitWmm = Math.min(188, Math.max(48, maxHmm * ratio));
            wrap.style.width = fitWmm.toFixed(1) + "mm";
            wrap.style.maxWidth = "100%";
          });
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          const iwin = iframe.contentWindow;
          let rm = false;
          const bye = () => { if (rm) return; rm = true; setTimeout(() => { try { iframe.remove(); } catch {} }, 300); };
          try { iwin.addEventListener("afterprint", bye, { once: true }); } catch {}
          iwin.focus(); iwin.print();
          setTimeout(bye, 45000);
          return;
        } catch {}
        const pr = document.getElementById("print-root");
        if (pr) {
          pr.innerHTML = sheetHtml;
          document.body.classList.add("nks-printing");
          let done = false;
          const off = () => { if (done) return; done = true; document.body.classList.remove("nks-printing"); window.removeEventListener("afterprint", off); };
          window.addEventListener("afterprint", off, { once: true });
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          try { window.print(); } finally { setTimeout(off, 1200); }
        }
      }

      function wrapLinesGp(ctx, text, maxW, maxLines) {
        const words = String(text || "").replace(/\s+/g, " ").trim().split(" ");
        const out = [];
        let cur = "";
        for (let i = 0; i < words.length; i++) {
          const test = cur ? (cur + " " + words[i]) : words[i];
          if (ctx.measureText(test).width <= maxW) cur = test;
          else {
            if (cur) out.push(cur);
            cur = words[i];
            if (out.length >= maxLines - 1) break;
          }
        }
        if (cur && out.length < maxLines) out.push(cur);
        return out;
      }

      async function exportStandaloneGreetingPng(item) {
        if (item && window.NKS_LUXURY_CARD && typeof window.NKS_LUXURY_CARD.share === "function") {
          const ui0 = UI_LABELS[lang] || UI_LABELS.nb;
          const gx0 = GP_EXTRA_9[lang] || GP_EXTRA_9.nb;
          const isCond0 = item.type === "condolence";
          const t0 = pickField(item, "title");
          const m0 = pickField(item, "message");
          const isEid0 = !isCond0 && /eid|عيد|عید|ramadan|رمضان|id al/i.test(`${t0} ${item.image || ""}`);
          return window.NKS_LUXURY_CARD.share({
            isCond: isCond0, isEid: isEid0, lang,
            isRtl: ["ar", "ur", "fa", "ps"].includes(lang),
            title: t0, message: m0, badge: isCond0 ? ui0.badgeCo : ui0.badgeGr,
            condLine: gx0.condLine, date: item.date || "",
            photoUrl: safeUrl(item.image, ""),
            logoUrl: "images/logo-main.png?v=12.28",
            brandName: (window.NKS_I18N && window.NKS_I18N[lang] && window.NKS_I18N[lang].brandName) || "Nor Kultursenter"
          });
        }
        if (!item) return;
        const ui = UI_LABELS[lang] || UI_LABELS.nb;
        const gx = GP_EXTRA_9[lang] || GP_EXTRA_9.nb;
        const isCond = item.type === "condolence";
        const isRtl = ["ar", "ur", "fa", "ps"].includes(lang);
        const badge = isCond ? ui.badgeCo : ui.badgeGr;
        const titleTxt = pickField(item, "title");
        const msgTxt = pickField(item, "message");
        const isEid = !isCond && /eid|عيد|عید|ramadan|رمضان|id al/i.test(`${titleTxt} ${item.image || ""}`);
        try {
          if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch {} }
          const W = 1080, H = 1080;
          const cv = document.createElement("canvas");
          cv.width = W; cv.height = H;
          const ctx = cv.getContext("2d");
          ctx.direction = isRtl ? "rtl" : "ltr";
          const bg = ctx.createLinearGradient(0, 0, W, H);
          if (isCond) { bg.addColorStop(0, "#0f1e30"); bg.addColorStop(0.55, "#192d45"); bg.addColorStop(1, "#0b1624"); }
          else if (isEid) { bg.addColorStop(0, "#091d33"); bg.addColorStop(0.5, "#12345a"); bg.addColorStop(1, "#081729"); }
          else { bg.addColorStop(0, "#fffdf7"); bg.addColorStop(0.52, "#fbf1d8"); bg.addColorStop(1, "#f4e1b4"); }
          ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
          const isDark = isCond || isEid;
          ctx.strokeStyle = isCond ? "#94a3b8" : "#d49f2a";
          ctx.lineWidth = 6; ctx.strokeRect(36, 36, W - 72, H - 72);
          ctx.lineWidth = 2; ctx.strokeRect(52, 52, W - 104, H - 104);
          const logo = await new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = "images/logo-main.png?v=12.28"; });
          if (logo) ctx.drawImage(logo, W / 2 - 58, 86, 116, 116);
          const dispFam = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
          const heriFam = '"Amiri", "IBM Plex Sans Arabic", Georgia, serif';
          ctx.textAlign = "center"; ctx.textBaseline = "top";
          ctx.fillStyle = isDark ? "#f5d787" : "#7a520b";
          ctx.font = `700 28px ${dispFam}`;
          ctx.fillText("Nor Kultursenter", W / 2, 218);
          let y = 286;
          ctx.fillStyle = isCond ? "#e2e8f0" : (isDark ? "#fae49a" : "#7a520b");
          ctx.font = `800 28px ${dispFam}`;
          ctx.fillText(badge, W / 2, y);
          y += 58;
          if (isCond) { ctx.fillStyle = "#e2e8f0"; ctx.font = `700 34px ${heriFam}`; ctx.fillText(gx.condLine, W / 2, y); y += 60; }
          ctx.fillStyle = isDark ? "#ffffff" : "#0b2239";
          ctx.font = `800 44px ${dispFam}`;
          wrapLinesGp(ctx, titleTxt, W - 180, 3).forEach((l) => { ctx.fillText(l, W / 2, y); y += 58; });
          y += 14; ctx.fillStyle = isCond ? "#94a3b8" : "#d49f2a"; ctx.fillRect(W / 2 - 140, y, 280, 4); y += 34;
          ctx.fillStyle = isDark ? "#e2e8f0" : "#2d3a4b";
          ctx.font = `500 32px ${isRtl ? heriFam : dispFam}`;
          wrapLinesGp(ctx, msgTxt, W - 180, 8).forEach((l) => { ctx.fillText(l, W / 2, y); y += 48; });
          ctx.fillStyle = isDark ? "#cbd5e1" : "#6b5a3c";
          ctx.font = `700 24px ${dispFam}`;
          ctx.fillText(`${item.date ? item.date + "  •  " : ""}norkultursenter.no`, W / 2, H - 126);
          const blob = await new Promise((res) => cv.toBlob(res, "image/png"));
          if (!blob) return;
          const fname = `NKS-Harstad-${isCond ? "Condolence" : "Greeting"}-${item.date || "card"}.png`;
          let shared = false;
          try {
            if (typeof File !== "undefined" && navigator.share && navigator.canShare) {
              const fObj = new File([blob], fname, { type: "image/png" });
              if (navigator.canShare({ files: [fObj] })) { await navigator.share({ files: [fObj], title: titleTxt }); shared = true; }
            }
          } catch (e) { if (e && e.name === "AbortError") shared = true; }
          if (!shared) {
            const u = URL.createObjectURL(blob);
            const a = document.createElement("a"); a.href = u; a.download = fname;
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(u), 5000);
          }
        } catch {}
      }

      function render() {
        if (lang === "ur" && !document.getElementById("nks-urdu-nastaliq-font")) {
          const uf = document.createElement("link");
          uf.id = "nks-urdu-nastaliq-font"; uf.rel = "stylesheet";
          uf.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap";
          document.head.appendChild(uf);
        }
        const dict = (window.NKS_I18N && window.NKS_I18N[lang]) || {};
        const ui = UI_LABELS[lang] || UI_LABELS.nb;
        const gx = GP_EXTRA_9[lang] || GP_EXTRA_9.nb;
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
        const _gpCleanT = String(cleanCustom || ui.title || "").replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]+/u, "").trim();
        document.getElementById("gr-page-title").textContent = _gpCleanT;
        const _gpOrg = (window.NKS_I18N && window.NKS_I18N[lang] && window.NKS_I18N[lang].footerOrgName) || "Nor Kultursenter";
        if (_gpCleanT) document.title = `${_gpCleanT} — ${_gpOrg}`;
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
                <p class="occasion-msg ${msgTxt.length > 118 ? "is-clamped" : ""}">${esc(msgTxt)}</p>
                ${msgTxt.length > 118 ? `<button type="button" class="occasion-read-toggle" data-more="${esc(gx.more)}" data-less="${esc(gx.less)}" aria-expanded="false">${esc(gx.more)}</button>` : ""}
                <div class="occasion-foot">
                  <span class="occasion-date date-with-ico"><img src="images/icon-calendar.png?v=12.28" class="date-ico-inline" alt="" width="15" height="15" loading="lazy" /><span>${esc(item.date || "")}</span></span>
                  <div class="occasion-card-actions">
                    <button type="button" class="btn-occasion-print" data-gp-print="${esc(item.id || "")}" title="${esc(gx.printTitle)}" aria-label="${esc(gx.printTitle)}">${esc(gx.printBtn)}</button>
                    <button type="button" class="btn-occasion-png" data-gp-png="${esc(item.id || "")}" title="${esc(gx.pngTitle)}" aria-label="${esc(gx.pngTitle)}">${esc(gx.pngBtn)}</button>
                    ${(S && S.get().visibility && S.get().visibility.whatsappShare === false) ? "" : `<a href="https://wa.me/?text=${encodeURIComponent(badge + "\n*" + titleTxt + "*\n" + msgTxt + "\n📅 " + (item.date || "") + "\n🔗 " + (location.origin + location.pathname) + "?id=" + encodeURIComponent(item.id || "") + "\n🌐 " + (location.origin + location.pathname.replace(/[^/]*$/, "")) + "")}" target="_blank" rel="noopener noreferrer" class="btn-wa-share occasion-wa-btn" title="WhatsApp" aria-label="WhatsApp"><img src="images/icon-whatsapp.png?v=12.28" class="wa-ico-img" alt="" width="20" height="20" /></a>`}
                  </div>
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
      document.getElementById("gr-page-grid").addEventListener("click", (e) => {
        const prBtn = e.target.closest("[data-gp-print]");
        if (prBtn) {
          const allG = (S && S.get().greetings) || [];
          const found = allG.find(x => x && x.id === prBtn.dataset.gpPrint);
          if (found) printStandaloneGreeting(found);
          return;
        }
        const pngBtn = e.target.closest("[data-gp-png]");
        if (pngBtn) {
          const allG = (S && S.get().greetings) || [];
          const found = allG.find(x => x && x.id === pngBtn.dataset.gpPng);
          if (found) exportStandaloneGreetingPng(found);
          return;
        }
        const tog = e.target.closest(".occasion-read-toggle");
        if (tog) {
          const m = tog.previousElementSibling;
          if (m && m.classList.contains("occasion-msg")) {
            const isExp = !m.classList.toggle("is-clamped");
            tog.textContent = isExp ? (tog.dataset.less || "") : (tog.dataset.more || "");
            tog.setAttribute("aria-expanded", isExp ? "true" : "false");
          }
        }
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
