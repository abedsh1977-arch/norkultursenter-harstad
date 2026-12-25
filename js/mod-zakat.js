/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MODULE: ZAKAT & FITR CALCULATOR (v11.60)
   Loaded on-demand ONLY when user opens the Zakat Calculator (0 KB on homepage!)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const { S, U, closeModal, openModal, formatNokNum, mergeUiWithCms } = B;

    const ZK_I18N = {
      nb: {
        tabMal: "⚖️ Zakat al-Mal (2,5 %)", tabFitr: "🌾 Zakat al-Fitr",
        nisabBasis: "Nisab-grunnlag:", optGold: "Gull (85 g)", optSilver: "Sølv (595 g)",
        rateLbl: "Pris pr. gram (NOK – kan justeres):", nisabValLbl: "Gjeldende Nisab:",
        cashLbl: "Kontanter & bankinnskudd (NOK)", goldValLbl: "Gull & sølv (markedsverdi i NOK)",
        sharesLbl: "Aksjer, fond & investeringer (NOK)", bizLbl: "Handelsvarer & utestående krav (NOK)",
        debtLbl: "Trekk fra kortsiktig gjeld som forfaller (NOK)",
        netLbl: "Netto zakat-pliktig formue", dueLbl: "Zakat å betale (2,5 %)",
        statusDue: "✅ Over Nisab – Zakat er pliktig (hvis eid i 1 måneår)", statusBelow: "ℹ️ Under Nisab – Ingen Zakat påkrevd",
        payDonateBtn: "💛 Betal via Vipps / Donasjon", resetBtn: "↺ Nullstill",
        fitrIntro: "Zakat al-Fitr er pliktig for hvert medlem av husstanden (voksne og barn) og betales før Id al-Fitr-bønnen.",
        fitrCountLbl: "Antall personer i familien", fitrRateLbl: "Sats pr. person (NOK)", fitrTotalLbl: "Total Zakat al-Fitr å betale",
        noteFx: "Merk: Satsene kan tilpasses fritt etter dagens gullpris eller beløp kunngjort av styret."
      },
      en: {
        tabMal: "⚖️ Zakat al-Mal (2.5%)", tabFitr: "🌾 Zakat al-Fitr",
        nisabBasis: "Nisab Standard:", optGold: "Gold (85g)", optSilver: "Silver (595g)",
        rateLbl: "Price per gram (NOK – editable):", nisabValLbl: "Current Nisab:",
        cashLbl: "Cash & Bank Balances (NOK)", goldValLbl: "Gold & Silver Savings (NOK)",
        sharesLbl: "Shares, Funds & Investments (NOK)", bizLbl: "Business Inventory & Receivables (NOK)",
        debtLbl: "Deduct Immediate Debts Due (NOK)",
        netLbl: "Net Zakatable Wealth", dueLbl: "Zakat Payable (2.5%)",
        statusDue: "✅ Above Nisab – Zakat is Due (if held for 1 lunar year)", statusBelow: "ℹ️ Below Nisab – No Zakat Due",
        payDonateBtn: "💛 Pay via Vipps / Donate", resetBtn: "↺ Reset",
        fitrIntro: "Zakat al-Fitr is obligatory for every member of the household (adults and children) and must be given before the Eid al-Fitr prayer.",
        fitrCountLbl: "Number of Family Members", fitrRateLbl: "Rate per Person (NOK)", fitrTotalLbl: "Total Zakat al-Fitr Due",
        noteFx: "Note: You can adjust the gram price or per-person rate freely according to current market rates."
      },
      ar: {
        tabMal: "⚖️ حاسبة زكاة المال (2.5%)", tabFitr: "🌾 حاسبة زكاة الفطر",
        nisabBasis: "معيار النصاب:", optGold: "الذهب (85 غرام)", optSilver: "الفضة (595 غرام)",
        rateLbl: "سعر الغرام بالكرونة (قابل للتعديل):", nisabValLbl: "قيمة النصاب الحالية:",
        cashLbl: "النقد والأرصدة البنكية (NOK)", goldValLbl: "قيمة الذهب والفضة المدّخرة (NOK)",
        sharesLbl: "الأسهم والصناديق والاستثمارات (NOK)", bizLbl: "عروض التجارة والديون المرجوّة (NOK)",
        debtLbl: "يُخصم: الديون والالتزامات الحالة (NOK)",
        netLbl: "صافي الوعاء الزكوي", dueLbl: "مقدار الزكاة الواجبة (2.5%)",
        statusDue: "✅ بلغ المال النصاب — تجب الزكاة (بشرط مرور حول هجري كامل)", statusBelow: "ℹ️ لم يبلغ المال النصاب — لا تجب فيه زكاة",
        payDonateBtn: "💛 الدفع عبر Vipps / نافذة التبرع", resetBtn: "↺ تصفير الحقول",
        fitrIntro: "زكاة الفطر واجبة عن كل فرد في الأسرة (الكبار والصغار)، والأفضل إخراجها قبل صلاة عيد الفطر لتصل للمستحقين في وقتها.",
        fitrCountLbl: "عدد أفراد الأسرة", fitrRateLbl: "قيمة زكاة الفطر للفرد (NOK)", fitrTotalLbl: "إجمالي زكاة الفطر الواجبة",
        noteFx: "ملاحظة: الأسعار الافتراضية مضبوطة من إدارة المركز ويمكنك تعديلها يدوياً في أي لحظة حسب سعر السوق اليومي."
      },
      ur: {
        tabMal: "⚖️ زکوٰۃ المال (2.5%)", tabFitr: "🌾 صدقہ فطر (زکوٰۃ الفطر)",
        nisabBasis: "نصاب کا معیار:", optGold: "سونا (85 گرام)", optSilver: "چاندی (595 گرام)",
        rateLbl: "فی گرام قیمت (NOK):", nisabValLbl: "موجودہ نصاب:",
        cashLbl: "نقد رقم اور بینک بیلنس (NOK)", goldValLbl: "سونا اور چاندی (NOK)",
        sharesLbl: "شیئرز اور سرمایہ کاری (NOK)", bizLbl: "تجارتی مال اور قابلِ وصول رقوم (NOK)",
        debtLbl: "واجب الادا قرض منہا کریں (NOK)",
        netLbl: "خالص قابلِ زکوٰۃ مال", dueLbl: "واجب الادا زکوٰۃ (2.5%)",
        statusDue: "✅ نصاب مکمل ہے – زکوٰۃ واجب ہے (ایک قمری سال گزرنے پر)", statusBelow: "ℹ️ نصاب سے کم – زکوٰۃ واجب نہیں",
        payDonateBtn: "💛 Vipps / عطیات کے ذریعے ادا کریں", resetBtn: "↺ ری سیٹ",
        fitrIntro: "صدقہ فطر گھر کے ہر فرد (بڑے اور بچے) پر واجب ہے اور نمازِ عید الفطر سے قبل ادا کرنا لازم ہے۔",
        fitrCountLbl: "خاندان کے افراد کی تعداد", fitrRateLbl: "فی فرد رقم (NOK)", fitrTotalLbl: "کل واجب الادا فطرانہ",
        noteFx: "نوٹ: آپ سونے/چاندی یا فطرانہ کی شرح بازار کے مطابق خود بھی تبدیل کر سکتے ہیں۔"
      },
      fa: {
        tabMal: "⚖️ زکات مال (2.5%)", tabFitr: "🌾 زکات فطر (سرسایه)",
        nisabBasis: "معیار نصاب:", optGold: "طلا (۸۵ گرام)", optSilver: "نقره (۵۹۵ گرام)",
        rateLbl: "قیمت فی گرام (NOK):", nisabValLbl: "نصاب فعلی:",
        cashLbl: "پول نقد و پس‌انداز بانکی (NOK)", goldValLbl: "ارزش طلا و نقره (NOK)",
        sharesLbl: "سهام و سرمایه‌گذاری (NOK)", bizLbl: "اموال تجاری و طلب‌ها (NOK)",
        debtLbl: "کسر بدهی‌های واجب‌الادا (NOK)",
        netLbl: "خالص مال مشمول زکات", dueLbl: "زکات واجب (2.5%)",
        statusDue: "✅ به حد نصاب رسیده — زکات واجب است (با گذشت یک سال قمری)", statusBelow: "ℹ️ کمتر از نصاب — زکات واجب نیست",
        payDonateBtn: "💛 پرداخت از طریق Vipps / بخش کمک‌ها", resetBtn: "↺ پاک کردن",
        fitrIntro: "زکات فطر بر هر فرد خانواده (بزرگ و کوچک) واجب است و باید پیش از نماز عید فطر پرداخت شود.",
        fitrCountLbl: "تعداد اعضای خانواده", fitrRateLbl: "مبلغ برای هر نفر (NOK)", fitrTotalLbl: "مجموع زکات فطر",
        noteFx: "نکته: قیمت روز طلا/نقره یا زکات فطر را می‌توانید مطابق بازار دستی تغییر دهید."
      },
      ps: {
        tabMal: "⚖️ د مال زکات (2.5%)", tabFitr: "🌾 صدقة الفطر (سرسایه)",
        nisabBasis: "د نصاب معیار:", optGold: "سره زر (۸۵ ګرامه)", optSilver: "سپین زر (۵۹۵ ګرامه)",
        rateLbl: "د یو ګرام بیه (NOK):", nisabValLbl: "اوسنی نصاب:",
        cashLbl: "نغدې پیسې او بانکي سپما (NOK)", goldValLbl: "د سرو او سپینو زرو ارزښت (NOK)",
        sharesLbl: "اسهام او پانګونه (NOK)", bizLbl: "تجارتي مال او راتلونکې پیسې (NOK)",
        debtLbl: "واجب الادا پورونه منفي کړئ (NOK)",
        netLbl: "خالص زکاتي شتمني", dueLbl: "واجب زکات (2.5%)",
        statusDue: "✅ نصاب بشپړ دی — زکات واجب دی (که یو قمري کال تېر شوی وي)", statusBelow: "ℹ️ له نصاب کم دی — زکات نشته",
        payDonateBtn: "💛 د Vipps / مرستو له لارې ورکړه", resetBtn: "↺ بیا تنظیم",
        fitrIntro: "سرسایه (صدقة الفطر) د کورنۍ پر هر غړي (لوی او کوچني) واجب ده او د کوچني اختر له لمانځه مخکې ورکول کېږي.",
        fitrCountLbl: "د کورنۍ د غړو شمېر", fitrRateLbl: "د هر کس اندازه (NOK)", fitrTotalLbl: "ټوله واجب سرسایه",
        noteFx: "یادونه: تاسو کولی شئ د سرو زرو یا سرسایې بیه د بازار مطابق پخپله بدله کړئ."
      },
      so: {
        tabMal: "⚖️ Zakaatul Maal (2.5%)", tabFitr: "🌾 Zakaatul Fidriga",
        nisabBasis: "Heerka Nisaabka:", optGold: "Dahab (85g)", optSilver: "Qalin (595g)",
        rateLbl: "Qiimaha garaamkiiba (NOK):", nisabValLbl: "Nisaabka hadda:",
        cashLbl: "Lacagta caddaanka & bangiga (NOK)", goldValLbl: "Dahab & Qalin (NOK)",
        sharesLbl: "Saamiyada & maalgashiga (NOK)", bizLbl: "Badeecad ganacsi (NOK)",
        debtLbl: "Ka jar deynta degdegga ah (NOK)",
        netLbl: "Hantida saafida ah", dueLbl: "Zakada waajibka ah (2.5%)",
        statusDue: "✅ Waa gaaray Nisaabka – Zako ayaa ku waajibtay", statusBelow: "ℹ️ Kama gaarin Nisaabka – Zako kuma waajibin",
        payDonateBtn: "💛 Ku bixi Vipps / Tabaruc", resetBtn: "↺ Nadiifi",
        fitrIntro: "Zakaatul Fidrigu waxay ku waajibtay qof kasta oo qoyska ka mid ah waxaana la bixiyaa ka hor salaadda Ciidda.",
        fitrCountLbl: "Tirada xubnaha qoyska", fitrRateLbl: "Qofkiiba (NOK)", fitrTotalLbl: "Wadarta Zakaatul Fidriga",
        noteFx: "Ogeysiis: Waad beddeli kartaa qiimaha garaamka ama qofkiiba."
      },
      tr: {
        tabMal: "⚖️ Zekât Hesaplama (%2,5)", tabFitr: "🌾 Fitre (Fıtır Sadakası)",
        nisabBasis: "Nisap Ölçütü:", optGold: "Altın (85 gr)", optSilver: "Gümüş (595 gr)",
        rateLbl: "Gram fiyatı (NOK – düzenlenebilir):", nisabValLbl: "Güncel Nisap:",
        cashLbl: "Nakit & Banka Birikimleri (NOK)", goldValLbl: "Altın & Gümüş Değeri (NOK)",
        sharesLbl: "Hisse, Fon & Yatırımlar (NOK)", bizLbl: "Ticari Mal & Alacaklar (NOK)",
        debtLbl: "Vadesi Gelen Borçları Düş (NOK)",
        netLbl: "Net Zekâta Tabi Varlık", dueLbl: "Ödenecek Zekât (%2,5)",
        statusDue: "✅ Nisap Üzerinde – Zekât Gereklidir (1 kamerî yıl elde tutulduysa)", statusBelow: "ℹ️ Nisap Altında – Zekât Gerekmez",
        payDonateBtn: "💛 Vipps / Bağış ile Öde", resetBtn: "↺ Sıfırla",
        fitrIntro: "Fitre (Fıtır Sadakası) hanedeki her birey için gereklidir ve Ramazan Bayramı namazından önce verilmesi gerekir.",
        fitrCountLbl: "Aile Bireyi Sayısı", fitrRateLbl: "Kişi Başı Fitre (NOK)", fitrTotalLbl: "Toplam Ödenecek Fitre",
        noteFx: "Not: Gram fiyatını veya kişi başı fitre tutarını güncel piyasa değerine göre değiştirebilirsiniz."
      },
      ku: {
        tabMal: "⚖️ Zekata Malê (2.5%)", tabFitr: "🌾 Zekata Fitrê",
        nisabBasis: "Pîvana Nîsabê:", optGold: "Zêr (85g)", optSilver: "Zîv (595g)",
        rateLbl: "Bihayê gramê (NOK):", nisabValLbl: "Nîsaba Niha:",
        cashLbl: "Pereyê dest û bankê (NOK)", goldValLbl: "Zêr û zîv (NOK)",
        sharesLbl: "Pişk û veberhênan (NOK)", bizLbl: "Malê bazirganiyê (NOK)",
        debtLbl: "Deynên niha jê derxe (NOK)",
        netLbl: "Sermayeya safî", dueLbl: "Zekata pêwîst (2.5%)",
        statusDue: "✅ Gihîştiye Nîsabê – Zekat pêwîst e", statusBelow: "ℹ️ Li jêr Nîsabê ye – Zekat ne pêwîst e",
        payDonateBtn: "💛 Bi Vipps / Bexşê Bide", resetBtn: "↺ Sifir bike",
        fitrIntro: "Zekata Fitrê li ser her endamê malbatê pêwîst e û berî nimêja Cejnê tê dayîn.",
        fitrCountLbl: "Hejmara endamên malbatê", fitrRateLbl: "Ji bo her kesî (NOK)", fitrTotalLbl: "Tevahiya Zekata Fitrê",
        noteFx: "Têbînî: Hûn dikarin nirxa gramê an fitrê bi destî biguherînin."
      }
    };

  let zakatNisabBasis = "gold"; // gold (85g) | silver (595g)
  let zakatFitrPeople = 4;

  function renderZakatModal() {
    const body = document.getElementById("zakat-modal-body");
    if (!body) return;
    const s = S.get().settings || {};
    const goldPerG = Number(s.zakatGoldNok) || 950;
    const silverPerG = Number(s.zakatSilverNok) || 12;
    const fitrPerPerson = Number(s.zakatFitrNok) || 120;


    const z = typeof mergeUiWithCms === "function" ? mergeUiWithCms("zakatPage", ZK_I18N[B.getLang()] || ZK_I18N.nb, B.getLang()) : (ZK_I18N[B.getLang()] || ZK_I18N.nb);

    const tabsHtml = `
      <div class="admin-tabs">
        <button type="button" class="admin-tab-btn ${B.getZakatTab() === "mal" ? "active" : ""}" data-zk-tab="mal">${U.escapeHtml(z.tabMal)}</button>
        <button type="button" class="admin-tab-btn ${B.getZakatTab() === "fitr" ? "active" : ""}" data-zk-tab="fitr">${U.escapeHtml(z.tabFitr)}</button>
      </div>`;

    if (B.getZakatTab() === "mal") {
      const defRate = zakatNisabBasis === "silver" ? silverPerG : goldPerG;
      const grams = zakatNisabBasis === "silver" ? 595 : 85;
      body.innerHTML = `
        ${tabsHtml}
        <div class="zk-nisab-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${U.escapeHtml(z.nisabBasis)}</strong>
            <label style="cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              <input type="radio" name="zk-basis" value="gold" ${zakatNisabBasis === "gold" ? "checked" : ""} /> ${U.escapeHtml(z.optGold)}
            </label>
            <label style="cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              <input type="radio" name="zk-basis" value="silver" ${zakatNisabBasis === "silver" ? "checked" : ""} /> ${U.escapeHtml(z.optSilver)}
            </label>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <label for="zk-gram-rate" style="font-weight:700;">${U.escapeHtml(z.rateLbl)}</label>
            <input type="number" id="zk-gram-rate" class="form-control" style="width:92px;padding:4px 8px;" min="1" step="0.5" value="${defRate}" />
            <span style="font-weight:800;color:var(--andalus-deep);">${U.escapeHtml(z.nisabValLbl)} <strong id="zk-nisab-val" dir="ltr">${formatNokNum(grams * defRate)} NOK</strong></span>
          </div>
        </div>

        <div class="form-grid-2">
          <div class="form-group"><label for="zk-cash">${U.escapeHtml(z.cashLbl)}</label><input type="number" id="zk-cash" class="form-control zk-inp" min="0" step="100" placeholder="0" /></div>
          <div class="form-group"><label for="zk-gold">${U.escapeHtml(z.goldValLbl)}</label><input type="number" id="zk-gold" class="form-control zk-inp" min="0" step="100" placeholder="0" /></div>
          <div class="form-group"><label for="zk-shares">${U.escapeHtml(z.sharesLbl)}</label><input type="number" id="zk-shares" class="form-control zk-inp" min="0" step="100" placeholder="0" /></div>
          <div class="form-group"><label for="zk-biz">${U.escapeHtml(z.bizLbl)}</label><input type="number" id="zk-biz" class="form-control zk-inp" min="0" step="100" placeholder="0" /></div>
          <div class="form-group" style="grid-column:1/-1;"><label for="zk-debt" style="color:var(--nks-danger-ink);">${U.escapeHtml(z.debtLbl)}</label><input type="number" id="zk-debt" class="form-control zk-inp" min="0" step="100" placeholder="0" /></div>
        </div>

        <div class="zk-result-box">
          <div class="zk-result-grid">
            <div class="zk-stat">
              <span class="zk-stat-lbl">${U.escapeHtml(z.netLbl)}</span>
              <span class="zk-stat-val" id="zk-net-out">0 NOK</span>
            </div>
            <div class="zk-stat">
              <span class="zk-stat-lbl">${U.escapeHtml(z.dueLbl)}</span>
              <span class="zk-stat-val" id="zk-due-out" style="font-size:1.35rem;color:#fde68a;">0 NOK</span>
            </div>
          </div>
          <div id="zk-status-line" style="font-size:0.86rem;font-weight:700;margin-bottom:12px;color:#cbd5e1;">${U.escapeHtml(z.statusBelow)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-gold btn-sm" id="zk-mal-pay-btn">${U.escapeHtml(z.payDonateBtn)}</button>
            <button type="button" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.35);" id="zk-copy-btn" data-copy-val="0 NOK">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            <button type="button" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.35);" id="zk-reset-btn">${U.escapeHtml(z.resetBtn)}</button>
          </div>
        </div>
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">${U.escapeHtml(z.noteFx)}</p>
      `;

      const recalcMal = () => {
        const rate = Math.max(1, Number(document.getElementById("zk-gram-rate").value) || defRate);
        const nisab = grams * rate;
        const cash = Math.max(0, Number(document.getElementById("zk-cash").value) || 0);
        const gVal = Math.max(0, Number(document.getElementById("zk-gold").value) || 0);
        const sh = Math.max(0, Number(document.getElementById("zk-shares").value) || 0);
        const bz = Math.max(0, Number(document.getElementById("zk-biz").value) || 0);
        const db = Math.max(0, Number(document.getElementById("zk-debt").value) || 0);
        const net = Math.max(0, cash + gVal + sh + bz - db);
        const due = net >= nisab ? Math.round(net * 0.025) : 0;

        document.getElementById("zk-nisab-val").textContent = `${formatNokNum(nisab)} NOK`;
        document.getElementById("zk-net-out").textContent = `${formatNokNum(net)} NOK`;
        document.getElementById("zk-due-out").textContent = `${formatNokNum(due)} NOK`;
        const stLine = document.getElementById("zk-status-line");
        if (stLine) {
          stLine.textContent = net >= nisab ? z.statusDue : z.statusBelow;
          stLine.style.color = net >= nisab ? "#a7f3d0" : "#cbd5e1";
        }
        const cpBtn = document.getElementById("zk-copy-btn");
        if (cpBtn) cpBtn.dataset.copyVal = `${z.tabMal} | ${z.netLbl}: ${formatNokNum(net)} NOK | ${z.dueLbl}: ${formatNokNum(due)} NOK`;
        const payBtn = document.getElementById("zk-mal-pay-btn");
        if (payBtn) payBtn.dataset.zkAmt = String(due);
      };

      body.querySelectorAll('input[name="zk-basis"]').forEach(r => r.addEventListener("change", () => {
        zakatNisabBasis = r.value;
        renderZakatModal();
      }));
      body.querySelectorAll(".zk-inp, #zk-gram-rate").forEach(inp => inp.addEventListener("input", recalcMal));
      document.getElementById("zk-reset-btn").addEventListener("click", () => {
        body.querySelectorAll(".zk-inp").forEach(i => { i.value = ""; });
        recalcMal();
      });
      document.getElementById("zk-mal-pay-btn")?.addEventListener("click", (ev) => {
        const amt = Math.max(0, parseInt(ev.currentTarget.dataset.zkAmt || "0", 10) || 0);
        B.applyZakatToDonate(amt, "mal");
        closeModal(document.getElementById("modal-zakat"));
        openModal("modal-donate");
      });
      recalcMal();
    } else {
      body.innerHTML = `
        ${tabsHtml}
        <div class="alert-box alert-info" style="font-size:0.87rem;">🌾 ${U.escapeHtml(z.fitrIntro)}</div>
        <div class="form-grid-2" style="align-items:end;">
          <div class="form-group">
            <label for="zk-fitr-count">${U.escapeHtml(z.fitrCountLbl)}</label>
            <div class="zk-fitr-stepper">
              <button type="button" id="zk-fitr-dec" aria-label="-">−</button>
              <input type="number" id="zk-fitr-count" class="form-control" style="width:90px;text-align:center;font-weight:800;" min="1" max="50" value="${zakatFitrPeople}" />
              <button type="button" id="zk-fitr-inc" aria-label="+">+</button>
            </div>
          </div>
          <div class="form-group">
            <label for="zk-fitr-rate">${U.escapeHtml(z.fitrRateLbl)}</label>
            <input type="number" id="zk-fitr-rate" class="form-control" min="10" step="5" value="${fitrPerPerson}" />
          </div>
        </div>

        <div class="zk-result-box">
          <div class="zk-result-grid">
            <div class="zk-stat">
              <span class="zk-stat-lbl">${U.escapeHtml(z.fitrTotalLbl)}</span>
              <span class="zk-stat-val" id="zk-fitr-total" style="font-size:1.45rem;color:#fde68a;">${formatNokNum(zakatFitrPeople * fitrPerPerson)} NOK</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-gold btn-sm" id="zk-fitr-pay-btn" data-zk-amt="${zakatFitrPeople * fitrPerPerson}">${U.escapeHtml(z.payDonateBtn)}</button>
            <button type="button" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.35);" id="zk-fitr-copy" data-copy-val="${zakatFitrPeople * fitrPerPerson} NOK">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
          </div>
        </div>
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">${U.escapeHtml(z.noteFx)}</p>
      `;

      const recalcFitr = () => {
        const cntEl = document.getElementById("zk-fitr-count");
        const rateEl = document.getElementById("zk-fitr-rate");
        zakatFitrPeople = Math.max(1, Math.min(50, parseInt(cntEl.value, 10) || 1));
        const rate = Math.max(10, Number(rateEl.value) || fitrPerPerson);
        const total = Math.round(zakatFitrPeople * rate);
        document.getElementById("zk-fitr-total").textContent = `${formatNokNum(total)} NOK`;
        const cp = document.getElementById("zk-fitr-copy");
        if (cp) cp.dataset.copyVal = `${z.tabFitr} (${zakatFitrPeople} × ${rate} NOK) = ${formatNokNum(total)} NOK`;
        const payBtn = document.getElementById("zk-fitr-pay-btn");
        if (payBtn) payBtn.dataset.zkAmt = String(total);
      };

      document.getElementById("zk-fitr-dec").addEventListener("click", () => {
        const cntEl = document.getElementById("zk-fitr-count");
        cntEl.value = Math.max(1, (parseInt(cntEl.value, 10) || 1) - 1);
        recalcFitr();
      });
      document.getElementById("zk-fitr-inc").addEventListener("click", () => {
        const cntEl = document.getElementById("zk-fitr-count");
        cntEl.value = Math.min(50, (parseInt(cntEl.value, 10) || 1) + 1);
        recalcFitr();
      });
      document.getElementById("zk-fitr-count").addEventListener("input", recalcFitr);
      document.getElementById("zk-fitr-rate").addEventListener("input", recalcFitr);
      document.getElementById("zk-fitr-pay-btn")?.addEventListener("click", (ev) => {
        const amt = Math.max(0, parseInt(ev.currentTarget.dataset.zkAmt || "0", 10) || 0);
        B.applyZakatToDonate(amt, "fitr");
        closeModal(document.getElementById("modal-zakat"));
        openModal("modal-donate");
      });
    }
  }


  window.__NKS_MOD_ZAKAT = {
    render: renderZakatModal,
    getDefaults: (l) => ZK_I18N[l] || ZK_I18N.nb
  };
})();
