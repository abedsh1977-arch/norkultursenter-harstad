/* ==========================================================================
   NOR KULTURSENTER HARSTAD — LAZY MODULE: MEMBERSHIP & DONATE PORTAL (v11.61)
   Loaded on-demand ONLY when user opens Membership or Donate modal (0 KB on homepage!)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, getTodayHarstadISO, maskFnrDisplay,
    formatNokNum, safeHref, safeMediaUrl, mergeUiWithCms, mdState: ms
  } = B;

    const MEM_PORTAL_I18N = {
      nb: {
        appDate: "Registreringsdato *", nat: "Nasjonalitet *", natPh: "Norsk / Syrisk...",
        confirmRegBtn: "Bekreft og send inn søknad", wDate: "Utmeldingsdato *",
        wReasonPh: "Skriv årsaken til utmelding (obligatorisk)...", confirmWBtn: "Bekreft og send inn utmelding",
        errAll: "❌ Alle felt i skjemaet er obligatoriske før lagring. Vennligst fyll ut alle påkrevde felt.",
        errPhone: "❌ Vennligst oppgi et gyldig telefonnummer (minst 8 siffer).",
        errEmail: "❌ Vennligst oppgi en gyldig e-postadresse.",
        errWAll: "❌ Alle felt inkludert årsak til utmelding er obligatoriske før lagring.",
        regSummary: (d, fnr, cnt) => `📋 Bekreft søknad om medlemskap: Navn: ${d.fn} ${d.ln} | Fødselsnr.: ${fnr} | Dato: ${d.regDate} | Familiemedlemmer: ${cnt}. Klikk «Bekreft og send inn søknad» for å lagre.`,
        wSummary: (d, fnr) => `⚠️ Bekreft utmelding: Navn: ${d.fn} ${d.ln} | Fødselsnr.: ${fnr} | Dato: ${d.wDate} | Årsak: «${d.reason}». Klikk «Bekreft og send inn utmelding» for å lagre.`
      },
      en: {
        appDate: "Application Date *", nat: "Nationality *", natPh: "Norwegian / Syrian...",
        confirmRegBtn: "Confirm & Submit Application", wDate: "Withdrawal Date *",
        wReasonPh: "Please enter your reason for withdrawal (required)...", confirmWBtn: "Confirm & Submit Withdrawal",
        errAll: "❌ All form fields are mandatory before saving. Please fill in every required field.",
        errPhone: "❌ Please enter a valid phone number (at least 8 digits).",
        errEmail: "❌ Please enter a valid email address.",
        errWAll: "❌ All fields including the reason for withdrawal are mandatory before saving.",
        regSummary: (d, fnr, cnt) => `📋 Confirm membership application: Name: ${d.fn} ${d.ln} | National ID: ${fnr} | Date: ${d.regDate} | Family members: ${cnt}. Click «Confirm & Submit Application» to save.`,
        wSummary: (d, fnr) => `⚠️ Confirm withdrawal: Name: ${d.fn} ${d.ln} | National ID: ${fnr} | Date: ${d.wDate} | Reason: «${d.reason}». Click «Confirm & Submit Withdrawal» to save.`
      },
      ar: {
        appDate: "تاريخ تقديم طلب الانتساب *", nat: "الجنسية *", natPh: "مثال: سوري / نرويجي...",
        confirmRegBtn: "تأكيد واعتماد طلب الانتساب", wDate: "تاريخ طلب الانسحاب *",
        wReasonPh: "يرجى كتابة سبب الانسحاب (حقل إجباري)...", confirmWBtn: "تأكيد واعتماد الانسحاب",
        errAll: "❌ جميع حقول النموذج إجبارية التعبئة قبل الحفظ. يرجى تعبئة كافة الحقول المطلوبة.",
        errPhone: "❌ يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).",
        errEmail: "❌ يرجى إدخال بريد إلكتروني صحيح.",
        errWAll: "❌ جميع الحقول بما فيها سبب الانسحاب إجبارية التعبئة قبل الحفظ.",
        regSummary: (d, fnr, cnt) => `📋 مراجعة وتأكيد طلب الانتساب: الاسم: ${d.fn} ${d.ln} | الرقم الوطني: ${fnr} | تاريخ التسجيل: ${d.regDate} | عدد أفراد الأسرة المضافين: ${cnt}. اضغط على زر «تأكيد واعتماد طلب الانتساب» لإتمام الحفظ.`,
        wSummary: (d, fnr) => `⚠️ تأكيد طلب الانسحاب: الاسم: ${d.fn} ${d.ln} | الرقم الوطني: ${fnr} | تاريخ الانسحاب: ${d.wDate} | السبب: «${d.reason}». اضغط على زر «تأكيد واعتماد الانسحاب» لإتمام الحفظ.`
      },
      ur: {
        appDate: "درخواست کی تاریخ *", nat: "قومیت *", natPh: "نارویجن / پاکستانی...",
        confirmRegBtn: "تصدیق کریں اور درخواست جمع کرائیں", wDate: "رکنیت ترک کرنے کی تاریخ *",
        wReasonPh: "براہِ کرم وجہ درج کریں (لازمی)...", confirmWBtn: "تصدیق کریں اور جمع کرائیں",
        errAll: "❌ محفوظ کرنے سے پہلے فارم کے تمام خانے پُر کرنا لازمی ہے۔",
        errPhone: "❌ براہِ کرم درست فون نمبر درج کریں (کم از کم 8 ہندسے)۔",
        errEmail: "❌ براہِ کرم درست ای میل پتہ درج کریں۔",
        errWAll: "❌ وجہ سمیت تمام خانے پُر کرنا لازمی ہے۔",
        regSummary: (d, fnr, cnt) => `📋 درخواست کی تصدیق: نام: ${d.fn} ${d.ln} | شناختی نمبر: ${fnr} | تاریخ: ${d.regDate} | اہلِ خانہ: ${cnt}۔`,
        wSummary: (d, fnr) => `⚠️ دستبرداری کی تصدیق: نام: ${d.fn} ${d.ln} | شناختی نمبر: ${fnr} | تاریخ: ${d.wDate} | وجہ: «${d.reason}»۔`
      },
      fa: {
        appDate: "تاریخ درخواست *", nat: "تابعیت *", natPh: "افغانستانی / نارویژی...",
        confirmRegBtn: "تأیید و ثبت نهایی درخواست", wDate: "تاریخ انصراف *",
        wReasonPh: "لطفاً دلیل انصراف را بنویسید (الزامی)...", confirmWBtn: "تأیید و ثبت انصراف",
        errAll: "❌ تمام خانه‌های فرم پیش از ذخیره الزامی هستند. لطفاً همه را تکمیل کنید.",
        errPhone: "❌ لطفاً شماره تیلفون معتبر وارد کنید (حداقل ۸ رقم).",
        errEmail: "❌ لطفاً ایمیل معتبر وارد کنید.",
        errWAll: "❌ تمام خانه‌ها از جمله علت انصراف الزامی هستند.",
        regSummary: (d, fnr, cnt) => `📋 تأیید درخواست عضویت: نام: ${d.fn} ${d.ln} | شماره ملی: ${fnr} | تاریخ: ${d.regDate} | اعضای خانواده: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ تأیید انصراف: نام: ${d.fn} ${d.ln} | شماره ملی: ${fnr} | تاریخ: ${d.wDate} | دلیل: «${d.reason}».`
      },
      ps: {
        appDate: "د غوښتنلیک نېټه *", nat: "تابعیت *", natPh: "افغان / نارویژي...",
        confirmRegBtn: "تایید او غوښتنلیک ثبتول", wDate: "د وتلو نېټه *",
        wReasonPh: "مهرباني وکړئ د وتلو لامل ولیکئ (اړین دی)...", confirmWBtn: "تایید او وتل ثبتول",
        errAll: "❌ د ثبتولو دمخه د فورم ټولې برخې ډکول اړین دي.",
        errPhone: "❌ مهرباني وکړئ سمه ټیلیفون شمېره ولیکئ (لږ تر لږه ۸ عددونه).",
        errEmail: "❌ مهرباني وکړئ سم برېښنالیک ولیکئ.",
        errWAll: "❌ د لامل په ګډون ټولې برخې ډکول اړین دي.",
        regSummary: (d, fnr, cnt) => `📋 د غړیتوب تایید: نوم: ${d.fn} ${d.ln} | ملي شمېره: ${fnr} | نېټه: ${d.regDate} | د کورنۍ غړي: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ د وتلو تایید: نوم: ${d.fn} ${d.ln} | ملي شمېره: ${fnr} | نېټه: ${d.wDate} | لامل: «${d.reason}».`
      },
      so: {
        appDate: "Taariikhda Codsiga *", nat: "Jinsiyadda *", natPh: "Norwiiji / Soomaali...",
        confirmRegBtn: "Xaqiiji oo dir codsiga", wDate: "Taariikhda Ka-bixidda *",
        wReasonPh: "Fadlan qor sababta ka-bixidda (waajib)...", confirmWBtn: "Xaqiiji oo dir ka-bixidda",
        errAll: "❌ Dhammaan goobaha foomku waa waajib ka hor kaydinta.",
        errPhone: "❌ Fadlan geli lambar telefoon oo sax ah (ugu yaraan 8 lambar).",
        errEmail: "❌ Fadlan geli cinwaan iimayl oo sax ah.",
        errWAll: "❌ Dhammaan goobaha oo ay ku jirto sababtu waa waajib.",
        regSummary: (d, fnr, cnt) => `📋 Xaqiiji codsiga: Magaca: ${d.fn} ${d.ln} | Aqoonsiga: ${fnr} | Taariikhda: ${d.regDate} | Qoyska: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ Xaqiiji ka-bixidda: Magaca: ${d.fn} ${d.ln} | Aqoonsiga: ${fnr} | Taariikhda: ${d.wDate} | Sababta: «${d.reason}».`
      },
      tr: {
        appDate: "Başvuru Tarihi *", nat: "Uyruk *", natPh: "Norveç / Türk...",
        confirmRegBtn: "Onayla ve Başvuruyu Gönder", wDate: "Ayrılma Tarihi *",
        wReasonPh: "Lütfen ayrılma nedeninizi yazın (zorunlu)...", confirmWBtn: "Onayla ve Ayrılmayı Gönder",
        errAll: "❌ Kaydetmeden önce formdaki tüm alanların doldurulması zorunludur.",
        errPhone: "❌ Lütfen geçerli bir telefon numarası girin (en az 8 rakam).",
        errEmail: "❌ Lütfen geçerli bir e-posta adresi girin.",
        errWAll: "❌ Ayrılma nedeni dahil tüm alanların doldurulması zorunludur.",
        regSummary: (d, fnr, cnt) => `📋 Başvuruyu onayla: Ad: ${d.fn} ${d.ln} | Kimlik No: ${fnr} | Tarih: ${d.regDate} | Aile bireyleri: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ Ayrılmayı onayla: Ad: ${d.fn} ${d.ln} | Kimlik No: ${fnr} | Tarih: ${d.wDate} | Neden: «${d.reason}».`
      },
      ku: {
        appDate: "Dîroka Daxwaznameyê *", nat: "Netewe *", natPh: "Norwêcî / Kurdî...",
        confirmRegBtn: "Piştrast bike û bişîne", wDate: "Dîroka Vekişînê *",
        wReasonPh: "Ji kerema xwe sedema vekişînê binivîse (pêwîst)...", confirmWBtn: "Piştrast bike û bişîne",
        errAll: "❌ Hemû qadên formê berî tomarkirinê pêwîst in.",
        errPhone: "❌ Ji kerema xwe hejmara telefonê ya rast binivîse (herî kêm 8 reqem).",
        errEmail: "❌ Ji kerema xwe navnîşana e-nameya rast binivîse.",
        errWAll: "❌ Hemû qad tevî sedema vekişînê pêwîst in.",
        regSummary: (d, fnr, cnt) => `📋 Daxwaznameyê piştrast bike: Nav: ${d.fn} ${d.ln} | Nasname: ${fnr} | Dîrok: ${d.regDate} | Endamên malbatê: ${cnt}.`,
        wSummary: (d, fnr) => `⚠️ Vekişînê piştrast bike: Nav: ${d.fn} ${d.ln} | Nasname: ${fnr} | Dîrok: ${d.wDate} | Sedem: «${d.reason}».`
      }
    };

  function renderMembershipModal() {
    const body = document.getElementById("membership-modal-body");
    if (!body) return;
    const s = S.get().settings || {};

    // STEP 1: MUST SIGN IN WITH BANKID FIRST
    if (!ms.bankIdSession) {
      body.innerHTML = `
        <div class="bankid-gate">
          <div class="bankid-badge">🔐 BankID Norge (OIDC)</div>
          <h4 style="margin:6px 0 8px;color:var(--andalus-deep);">${U.escapeHtml(U.tMain("bankIdStepTitle"))}</h4>
          <p style="max-width:600px;margin:0 auto 16px;font-size:0.9rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("bankIdStepDesc"))}</p>

          ${s.bankIdLiveMode === "live" && s.bankIdIssuerUrl && s.bankIdClientId ? `
            <div style="max-width:460px;margin:0 auto 14px;">
              <button type="button" id="btn-bankid-oidc-redirect" class="btn btn-primary" style="width:100%;padding:12px 16px;font-size:1rem;">
                🔐 ${U.escapeHtml(U.tMain("btnBankIdLogin"))} (Live OIDC)
              </button>
            </div>
          ` : `
            <form id="bankid-login-form" style="max-width:460px;margin:0 auto;text-align:start;">
              <div class="form-group">
                <label for="bid-fnr">${U.escapeHtml(U.tMain("bankIdFnrLabel"))}</label>
                <input type="text" id="bid-fnr" class="form-control" inputmode="numeric" autocomplete="off" maxlength="11" placeholder="DDMMYYXXXXX" required />
              </div>
              <div class="form-group">
                <label for="bid-name">${U.escapeHtml(U.tMain("bankIdNameLabel"))}</label>
                <input type="text" id="bid-name" class="form-control" required />
              </div>
              <div id="bid-err" class="alert-box alert-error" style="display:none;"></div>
              <button type="submit" class="btn btn-primary" style="width:100%;">🔐 ${U.escapeHtml(U.tMain("btnBankIdLogin"))}</button>
            </form>
          `}

          <p style="margin:14px 0 0;font-size:0.77rem;color:var(--ink-muted);">
            ${U.escapeHtml(U.tMain("bankIdProtocolNote"))}<br/>
            <code>Issuer: ${U.escapeHtml(s.bankIdIssuerUrl || "https://auth.bankid.no")} | Client: ${U.escapeHtml(s.bankIdClientId || "nks-harstad-oidc")}</code>
          </p>
        </div>`;

      const oidcBtn = document.getElementById("btn-bankid-oidc-redirect");
      if (oidcBtn) {
        oidcBtn.addEventListener("click", () => {
          const base = (s.bankIdIssuerUrl || "").replace(/\/+$/, "");
          const authEndpoint = base.includes("/authorize") ? base : `${base}/authorize`;
          const redirectUri = s.bankIdRedirectUri || (window.location.origin + window.location.pathname);
          const state = "nks_" + Math.random().toString(36).slice(2);
          sessionStorage.setItem("nks_bankid_state", state);
          const params = new URLSearchParams({
            client_id: s.bankIdClientId,
            response_type: "code",
            scope: "openid profile nnin",
            redirect_uri: redirectUri,
            state,
            acr_values: "urn:bankid:bis"
          });
          window.location.href = `${authEndpoint}?${params.toString()}`;
        });
        return;
      }

      const bidForm = document.getElementById("bankid-login-form");
      if (bidForm) bidForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fnr = document.getElementById("bid-fnr").value.replace(/\D/g, "");
        const fullName = document.getElementById("bid-name").value.trim();
        const parsed = U.parseNorwegianFnr(fnr);
        const err = document.getElementById("bid-err");
        if (!parsed.valid) {
          err.style.display = "block";
          err.textContent = U.tMain("errFnrInvalid");
          return;
        }
        const parts = fullName.split(/\s+/);
        ms.bankIdSession = {
          fnr: parsed.clean,
          firstName: parts[0] || fullName,
          lastName: parts.slice(1).join(" ") || "",
          ageNow: parsed.ageNow
        };
        ms.familyChildrenDraft = [];
        renderMembershipModal();
      });
      return;
    }

    // STEP 2: BANKID VERIFIED -> SHOW REGISTRATION OR WITHDRAWAL FORMS
    const childrenHtml = ms.familyChildrenDraft.map((ch, idx) => `
      <div style="border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:8px;background:#f8fbff;">
        <div class="form-grid-2">
          <div class="form-group" style="margin:0;"><label>${U.escapeHtml(U.tMain("lblFirstName"))}</label><input type="text" class="form-control ch-fn" data-idx="${idx}" value="${U.escapeHtml(ch.firstName)}" required /></div>
          <div class="form-group" style="margin:0;"><label>${U.escapeHtml(U.tMain("lblFnr"))}</label><input type="text" class="form-control ch-fnr" data-idx="${idx}" maxlength="11" value="${U.escapeHtml(ch.fnr)}" placeholder="DDMMYYXXXXX" required /></div>
        </div>
        <div class="ch-age-msg" data-idx="${idx}" style="font-size:0.8rem;margin-top:6px;"></div>
        <button type="button" class="btn btn-danger btn-sm ch-remove" data-idx="${idx}" style="margin-top:6px;">${U.escapeHtml(U.tMain("btnDelete"))}</button>
      </div>
    `).join("");


    const MP = typeof mergeUiWithCms === "function" ? mergeUiWithCms("membershipPortal", MEM_PORTAL_I18N[B.getLang()] || MEM_PORTAL_I18N.nb, B.getLang()) : (MEM_PORTAL_I18N[B.getLang()] || MEM_PORTAL_I18N.nb);

    body.innerHTML = `
      <div class="alert-box alert-success" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <span>✅ BankID: <strong>${U.escapeHtml(ms.bankIdSession.firstName)} ${U.escapeHtml(ms.bankIdSession.lastName)}</strong> (<span dir="ltr">${U.escapeHtml(maskFnrDisplay(ms.bankIdSession.fnr))}</span>)</span>
        <button type="button" class="btn btn-outline btn-sm" id="btn-bid-logout">${U.escapeHtml(U.tMain("btnBankIdLogout"))}</button>
      </div>

      <h4 style="margin:0 0 10px;">${U.escapeHtml(U.tMain("memberActionChoose"))}</h4>
      <div class="admin-tabs">
        <button type="button" class="admin-tab-btn ${ms.membershipActionTab === "register" ? "active" : ""}" data-mem-tab="register">${U.escapeHtml(U.tMain("tabRegisterMember"))}</button>
        <button type="button" class="admin-tab-btn ${ms.membershipActionTab === "withdraw" ? "active" : ""}" data-mem-tab="withdraw">${U.escapeHtml(U.tMain("tabWithdrawMember"))}</button>
      </div>

      ${ms.membershipActionTab === "register" ? `
        <form id="member-reg-form" novalidate>
          <div class="form-grid-2">
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFirstName"))} *</label><input type="text" id="mr-fn" class="form-control" value="${U.escapeHtml(ms.bankIdSession.firstName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblLastName"))} *</label><input type="text" id="mr-ln" class="form-control" value="${U.escapeHtml(ms.bankIdSession.lastName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFnr"))} *</label><input type="text" id="mr-fnr" class="form-control" dir="ltr" value="${U.escapeHtml(maskFnrDisplay(ms.bankIdSession.fnr))}" readonly required /></div>
            <div class="form-group"><label>${U.escapeHtml(MP.appDate)}</label><input type="date" id="mr-date" class="form-control" value="${U.escapeHtml(getTodayHarstadISO())}" readonly required /></div>
            <div class="form-group"><label>${U.escapeHtml(MP.nat)}</label><input type="text" id="mr-nat" class="form-control" placeholder="${U.escapeHtml(MP.natPh)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblPhone"))} *</label><input type="tel" id="mr-phone" class="form-control" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;" placeholder="+47 ..." required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblEmail"))} *</label><input type="email" id="mr-email" class="form-control" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblAddress"))} *</label><input type="text" id="mr-addr" class="form-control" required /></div>
          </div>

          <hr style="margin:14px 0;border:none;border-top:1px solid var(--border);" />
          <h4 style="margin:0 0 6px;color:var(--andalus-deep);">${U.escapeHtml(U.tMain("lblFamilySection"))}</h4>
          <div class="alert-box alert-warn" style="font-size:0.83rem;">⚠️ ${U.escapeHtml(U.tMain("lblAge18Rule"))}</div>
          <div id="children-list-wrap">${childrenHtml}</div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-add-child" style="margin-bottom:14px;">${U.escapeHtml(U.tMain("btnAddChild"))}</button>

          <div id="mr-confirm-box" class="alert-box alert-warn" style="display:none;margin-bottom:12px;"></div>
          <div id="mr-msg" style="display:none;margin-bottom:12px;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="submit" id="btn-mr-prepare" class="btn btn-primary" style="flex:1;">${U.escapeHtml(U.tMain("btnSubmitMember"))}</button>
            <button type="button" id="btn-mr-confirm-final" class="btn btn-gold" style="display:none;flex:1;">✅ ${U.escapeHtml(MP.confirmRegBtn)}</button>
          </div>
        </form>
      ` : `
        <form id="member-withdraw-form" novalidate>
          <div class="form-grid-2">
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFirstName"))} *</label><input type="text" id="mw-fn" class="form-control" value="${U.escapeHtml(ms.bankIdSession.firstName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblLastName"))} *</label><input type="text" id="mw-ln" class="form-control" value="${U.escapeHtml(ms.bankIdSession.lastName)}" required /></div>
            <div class="form-group"><label>${U.escapeHtml(U.tMain("lblFnr"))} *</label><input type="text" id="mw-fnr" class="form-control" dir="ltr" value="${U.escapeHtml(maskFnrDisplay(ms.bankIdSession.fnr))}" readonly required /></div>
            <div class="form-group"><label>${U.escapeHtml(MP.wDate)}</label><input type="date" id="mw-date" class="form-control" value="${U.escapeHtml(getTodayHarstadISO())}" readonly required /></div>
          </div>
          <div class="form-group">
            <label>${U.escapeHtml(U.tMain("withdrawReasonLbl"))} *</label>
            <textarea id="mw-reason" rows="3" class="form-control" placeholder="${U.escapeHtml(MP.wReasonPh)}" required></textarea>
          </div>
          <div id="mw-confirm-box" class="alert-box alert-warn" style="display:none;margin-bottom:12px;"></div>
          <div id="mw-msg" style="display:none;margin-bottom:12px;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="submit" id="btn-mw-prepare" class="btn btn-danger" style="flex:1;">${U.escapeHtml(U.tMain("btnSubmitWithdraw"))}</button>
            <button type="button" id="btn-mw-confirm-final" class="btn btn-gold" style="display:none;flex:1;">✅ ${U.escapeHtml(MP.confirmWBtn)}</button>
          </div>
        </form>
      `}
    `;

    document.getElementById("btn-bid-logout").addEventListener("click", () => {
      ms.bankIdSession = null;
      renderMembershipModal();
    });

    body.querySelectorAll("[data-mem-tab]").forEach(b => b.addEventListener("click", () => {
      ms.membershipActionTab = b.dataset.memTab;
      renderMembershipModal();
    }));

    if (ms.membershipActionTab === "register") {
      document.getElementById("btn-add-child").addEventListener("click", () => {
        ms.familyChildrenDraft.push({ firstName: "", fnr: "" });
        renderMembershipModal();
      });

      body.querySelectorAll(".ch-fn").forEach(inp => inp.addEventListener("input", () => {
        ms.familyChildrenDraft[Number(inp.dataset.idx)].firstName = inp.value;
      }));

      body.querySelectorAll(".ch-fnr").forEach(inp => inp.addEventListener("input", () => {
        const idx = Number(inp.dataset.idx);
        const val = inp.value.replace(/\D/g, "");
        ms.familyChildrenDraft[idx].fnr = val;
        const msgBox = body.querySelector(`.ch-age-msg[data-idx="${idx}"]`);
        if (!msgBox) return;
        if (val.length === 11) {
          const parsed = U.parseNorwegianFnr(val);
          if (!parsed.valid) {
            msgBox.innerHTML = `<span style="color:var(--danger);font-weight:700;">❌ ${U.escapeHtml(U.tMain("errFnrInvalid"))}</span>`;
          } else if (parsed.ageNow >= 18) {
            msgBox.innerHTML = `<span style="color:var(--danger);font-weight:800;">⛔ (${parsed.ageNow}) ${U.escapeHtml(U.tMain("errAge18"))}</span>`;
          } else {
            msgBox.innerHTML = `<span style="color:var(--success);font-weight:700;">✅ OK (${parsed.ageNow})</span>`;
          }
        } else {
          msgBox.innerHTML = "";
        }
      }));

      body.querySelectorAll(".ch-remove").forEach(btn => btn.addEventListener("click", () => {
        ms.familyChildrenDraft.splice(Number(btn.dataset.idx), 1);
        renderMembershipModal();
      }));

      const errRequiredAll = MP.errAll;

      function validateRegFields() {
        const fn = document.getElementById("mr-fn").value.trim();
        const ln = document.getElementById("mr-ln").value.trim();
        const regDate = document.getElementById("mr-date").value.trim() || getTodayHarstadISO();
        const nationality = document.getElementById("mr-nat").value.trim();
        const rawPhone = document.getElementById("mr-phone").value.trim();
        const phone = U.normalizeNorwayPhone(rawPhone);
        const email = document.getElementById("mr-email").value.trim();
        const address = document.getElementById("mr-addr").value.trim();

        if (!fn || !ln || !regDate || !nationality || !rawPhone || !email || !address) {
          return { ok: false, msg: errRequiredAll };
        }
        if (phone.replace(/\D/g, "").length < 8) {
          return {
            ok: false,
            msg: MP.errPhone
          };
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return {
            ok: false,
            msg: MP.errEmail
          };
        }
        for (const ch of ms.familyChildrenDraft) {
          if (!ch.firstName || !ch.firstName.trim() || !ch.fnr || !ch.fnr.trim()) {
            return { ok: false, msg: errRequiredAll };
          }
          const parsed = U.parseNorwegianFnr(ch.fnr);
          if (!parsed.valid) return { ok: false, msg: U.tMain("errFnrInvalid") };
          if (parsed.ageNow >= 18) return { ok: false, msg: U.tMain("errAge18") };
        }
        return { ok: true, data: { fn, ln, regDate, nationality, phone, email, address } };
      }

      const mrConfirmBox = document.getElementById("mr-confirm-box");
      const mrConfirmBtn = document.getElementById("btn-mr-confirm-final");
      const mrMsgEl = document.getElementById("mr-msg");

      document.getElementById("member-reg-form").addEventListener("submit", (e) => {
        e.preventDefault();
        mrMsgEl.style.display = "none";
        const check = validateRegFields();
        if (!check.ok) {
          mrConfirmBox.style.display = "none";
          mrConfirmBtn.style.display = "none";
          mrMsgEl.className = "alert-box alert-error";
          mrMsgEl.style.display = "block";
          mrMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        const summaryText = MP.regSummary(d, maskFnrDisplay(ms.bankIdSession.fnr), ms.familyChildrenDraft.length);
        mrConfirmBox.style.display = "block";
        mrConfirmBox.textContent = summaryText;
        mrConfirmBtn.style.display = "inline-flex";
      });

      mrConfirmBtn.addEventListener("click", () => {
        const check = validateRegFields();
        if (!check.ok) {
          mrConfirmBox.style.display = "none";
          mrConfirmBtn.style.display = "none";
          mrMsgEl.className = "alert-box alert-error";
          mrMsgEl.style.display = "block";
          mrMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        S.addMember({
          id: "m_" + Date.now(),
          firstName: d.fn,
          lastName: d.ln,
          fnr: ms.bankIdSession.fnr,
          nationality: d.nationality,
          phone: d.phone,
          email: d.email,
          address: d.address,
          group: "all",
          status: "active",
          registeredAt: d.regDate,
          confirmedAfter15: true
        });

        ms.familyChildrenDraft.forEach((ch, i) => {
          S.addMember({
            id: "mc_" + Date.now() + "_" + i,
            firstName: ch.firstName.trim(),
            lastName: d.ln,
            fnr: ch.fnr.replace(/\D/g, ""),
            nationality: d.nationality,
            phone: d.phone,
            email: d.email,
            address: d.address,
            group: "quran_parents",
            status: "active",
            registeredAt: d.regDate,
            confirmedAfter15: false
          });
        });

        ms.familyChildrenDraft = [];
        mrConfirmBox.style.display = "none";
        mrConfirmBtn.style.display = "none";
        mrMsgEl.className = "alert-box alert-success";
        mrMsgEl.style.display = "block";
        mrMsgEl.textContent = `✅ ${U.tMain("msgMemberSaved")} (${d.regDate})`;
      });
    } else {
      const mwConfirmBox = document.getElementById("mw-confirm-box");
      const mwConfirmBtn = document.getElementById("btn-mw-confirm-final");
      const mwMsgEl = document.getElementById("mw-msg");
      const errWithdrawReq = MP.errWAll;

      function validateWithdrawFields() {
        const fn = document.getElementById("mw-fn").value.trim();
        const ln = document.getElementById("mw-ln").value.trim();
        const wDate = document.getElementById("mw-date").value.trim() || getTodayHarstadISO();
        const reason = document.getElementById("mw-reason").value.trim();
        if (!fn || !ln || !wDate || !reason) {
          return { ok: false, msg: errWithdrawReq };
        }
        return { ok: true, data: { fn, ln, wDate, reason } };
      }

      document.getElementById("member-withdraw-form").addEventListener("submit", (e) => {
        e.preventDefault();
        mwMsgEl.style.display = "none";
        const check = validateWithdrawFields();
        if (!check.ok) {
          mwConfirmBox.style.display = "none";
          mwConfirmBtn.style.display = "none";
          mwMsgEl.className = "alert-box alert-error";
          mwMsgEl.style.display = "block";
          mwMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        mwConfirmBox.style.display = "block";
        mwConfirmBox.textContent = MP.wSummary(d, maskFnrDisplay(ms.bankIdSession.fnr));
        mwConfirmBtn.style.display = "inline-flex";
      });

      mwConfirmBtn.addEventListener("click", () => {
        const check = validateWithdrawFields();
        if (!check.ok) {
          mwConfirmBox.style.display = "none";
          mwConfirmBtn.style.display = "none";
          mwMsgEl.className = "alert-box alert-error";
          mwMsgEl.style.display = "block";
          mwMsgEl.textContent = check.msg;
          return;
        }
        const d = check.data;
        S.withdrawMember(ms.bankIdSession.fnr, d.reason, d.wDate, d.fn, d.ln);
        mwConfirmBox.style.display = "none";
        mwConfirmBtn.style.display = "none";
        mwMsgEl.className = "alert-box alert-success";
        mwMsgEl.style.display = "block";
        mwMsgEl.textContent = `✅ ${U.tMain("msgWithdrawSaved")} (${d.wDate})`;
      });
    }
  }


  const RECURRING_UI = {
    nb: {
      tabRec: "🔄 Fast månedlig giver",
      tabOne: "💛 Engangsdonasjon & kampanjer",
      heroTitle: "Bli fast månedlig giver (Faste gaver)",
      heroDesc: "Et fast månedlig bidrag gir Nor Kultursenter Harstad forutsigbarhet til å dekke drift, oppvarming, Koranskolen og fellesskapsaktiviteter hele året.",
      chooseAmt: "Velg månedlig beløp (NOK):",
      customAmtPh: "Eget beløp (NOK)",
      choosePurpose: "Velg formål:",
      purposes: { mosque: "Moskeen & generell drift", quran: "Koranskolen & barn/ungdom", relief: "Sosial støtte & fellesskap" },
      bankHead: "🏦 Alternativ 1: Fast bankoverføring / AvtaleGiro (0 % gebyr – klar nå)",
      lblAcc: "Kontonummer", lblAmt: "Månedlig beløp", lblMsg: "Melding / Referanse", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Slik oppretter du i nettbanken din (SpareBank 1 Nord-Norge, DNB m.fl.) på 1 minutt:\n1. Åpne «Fast betaling» eller «Ny overføring» i mobilbanken.\n2. Lim inn kontonummeret, beløpet og meldingen over.\n3. Velg gjentakelse «Månedlig» og bekreft med BankID.",
      vippsHead: "📱 Alternativ 2: Vipps Faste Betalinger (månedlig trekk)",
      vippsBtnLive: "Start fast avtale med Vipps ↗",
      vippsBtnLink: "Åpne Vipps fast giver-side ↗",
      vippsNotActive: "Vipps Faste Betalinger aktiveres direkte her så snart Vipps-avtalen er koblet til. Du kan bruke Vipps-nummeret nedenfor eller fast bankoverføring i dag.",
      vippsBusy: "⏳ Kobler til Vipps...",
      vippsErr: "Kunne ikke starte Vipps-avtale akkurat nå. Prøv fast bankoverføring eller prøv igjen senere.",
      taxNote: "🧾 Skattefradrag: Gaver fra kr 500 i året gir rett til skattefradrag etter gjeldende regler når fødselsnummer oppgis.",
      pledgeToggle: "✍️ Registrer deg som fast giver hos senteret (valgfritt)",
      pledgeDesc: "La styret vite at du har satt opp fast månedlig gave (lagres lokalt/konfidensielt for oversikt).",
      pledgeName: "Fullt navn *", pledgePhone: "Telefon / E-post *", pledgeBtn: "Registrer fast giver-avtale",
      pledgeOk: "✅ Tusen takk! Din faste giver-registrering er mottatt. Måtte Allah belønne deg rikelig."
    },
    en: {
      tabRec: "🔄 Monthly Recurring Donor",
      tabOne: "💛 One-Time Donation & Campaigns",
      heroTitle: "Become a Monthly Recurring Donor (Faste gaver)",
      heroDesc: "A regular monthly contribution gives Nor Kultursenter Harstad stable funding for mosque upkeep, heating, the Quran School, and community activities year-round.",
      chooseAmt: "Choose monthly amount (NOK):",
      customAmtPh: "Custom amount (NOK)",
      choosePurpose: "Select purpose:",
      purposes: { mosque: "Mosque & General Upkeep", quran: "Quran School & Youth", relief: "Social Relief & Community" },
      bankHead: "🏦 Option 1: Monthly Bank Standing Order / AvtaleGiro (0% fees – Ready Now)",
      lblAcc: "Bank Account", lblAmt: "Monthly Amount", lblMsg: "Payment Reference", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Set up in your Norwegian bank app (SpareBank 1 Nord-Norge, DNB, etc.) in 1 minute:\n1. Open “Fast betaling” (Standing Order) in your banking app.\n2. Paste the account number, monthly amount, and message above.\n3. Select “Monthly” frequency and confirm with BankID.",
      vippsHead: "📱 Option 2: Vipps Recurring Payments (Vipps Faste Betalinger)",
      vippsBtnLive: "Start Monthly Vipps Agreement ↗",
      vippsBtnLink: "Open Vipps Monthly Donor Link ↗",
      vippsNotActive: "Direct Vipps Recurring checkout will go live once the center's Vipps Recurring API is linked. You can use the Vipps number below or a monthly bank standing order today.",
      vippsBusy: "⏳ Connecting to Vipps...",
      vippsErr: "Could not start Vipps Recurring right now. Please use Bank Standing Order or try again.",
      taxNote: "🧾 Tax Deduction: Donations of 500 NOK or more per year qualify for Norwegian tax deduction (Skattefradrag) when your national ID is registered.",
      pledgeToggle: "✍️ Register your monthly pledge with the center (optional)",
      pledgeDesc: "Let the center track expected monthly support (stored confidentially).",
      pledgeName: "Full Name *", pledgePhone: "Phone or Email *", pledgeBtn: "Save Monthly Pledge",
      pledgeOk: "✅ Thank you! Your monthly donor pledge has been recorded. May Allah reward you abundantly."
    },
    ar: {
      tabRec: "🔄 التبرع الشهري الثابت (Faste gaver)",
      tabOne: "💛 تبرع لمرة واحدة والحملات",
      heroTitle: "كن متبرعاً شهرياً ثابتاً للمركز (الصدقة الجارية المستمرة)",
      heroDesc: "أحب الأعمال إلى الله أدومها وإن قلّ؛ تبرعك الشهري الثابت يمنح مركز نور الثقافي بهارستاد استقراراً لتغطية الإيجار والتدفئة ومدرسة القرآن وأنشطة الجالية طوال العام.",
      chooseAmt: "اختر قيمة التبرع الشهري (NOK):",
      customAmtPh: "مبلغ آخر (NOK)",
      choosePurpose: "اختر جهة الصرف:",
      purposes: { mosque: "المسجد والمصاريف التشغيلية العامة", quran: "مدرسة القرآن وأنشطة الأطفال والشباب", relief: "صندوق التكافل والإفطار الأسري" },
      bankHead: "🏦 الخيار الأول: التحويل البنكي الشهري التلقائي (Fast betaling / AvtaleGiro) — يعمل فوراً بدون عمولات",
      lblAcc: "رقم الحساب البنكي", lblAmt: "المبلغ الشهري", lblMsg: "رسالة التحويل (Melding)", lblKid: "رقم KID (إن وُجد)",
      bankSteps: "طريقة التفعيل في تطبيق بنكك النرويجي (SpareBank 1 Nord-Norge أو DNB وغيرها) خلال دقيقة واحدة:\n1. افتح خيار «Fast betaling» (دفع شهري ثابت) في تطبيق البنك.\n2. انسخ والصق رقم الحساب والمبلغ الشهري ورسالة التحويل أعلاه.\n3. اختر التكرار «Månedlig» (شهرياً) وأكّد عبر BankID.",
      vippsHead: "📱 الخيار الثاني: الاشتراك الشهري عبر Vipps (Vipps Faste Betalinger)",
      vippsBtnLive: "تفعيل الاشتراك الشهري عبر Vipps ↗",
      vippsBtnLink: "فتح رابط الاشتراك الشهري في Vipps ↗",
      vippsNotActive: "تم تجهيز البنية التقنية لـ Vipps Faste Betalinger بالكامل، وسيُفعّل الزر المباشر فور ربط مفاتيح Vipps من لوحة التحكم. يمكنك حالياً استخدام التحويل البنكي الشهري (بدون أي عمولة) أو رقم Vipps أدناه.",
      vippsBusy: "⏳ جارٍ الاتصال ببوابة Vipps...",
      vippsErr: "تعذّر بدء اشتراك Vipps الآن؛ يمكنك استخدام التحويل البنكي الشهري أو المحاولة لاحقاً.",
      taxNote: "🧾 الإعفاء الضريبي (Skattefradrag): التبرعات ابتداءً من 500 كرونة سنوياً مؤهلة للخصم الضريبي وفق قواعد Skatteetaten عند تزويد المركز بالرقم الوطني.",
      pledgeToggle: "✍️ تسجيل تعهّد متبرع شهري لدى إدارة المركز (اختياري)",
      pledgeDesc: "إشعار اختياري لإدارة المركز بضبطك للتحويل الشهري لمتابعة الاستدامة المالية (يُحفظ بسرّية).",
      pledgeName: "الاسم الكامل *", pledgePhone: "رقم الهاتف أو البريد الإلكتروني *", pledgeBtn: "تسجيل تعهّد التبرع الشهري",
      pledgeOk: "✅ جزاكم الله خيراً! تم تسجيل تعهّدكم بالتبرع الشهري بنجاح."
    },
    ur: {
      tabRec: "🔄 ماہانہ مستقل عطیہ (Faste gaver)",
      tabOne: "💛 یک وقتی عطیہ اور مہمات",
      heroTitle: "ماہانہ مستقل عطیہ دہندہ بنیں",
      heroDesc: "آپ کا مستقل ماہانہ تعاون ہارسٹاڈ میں مسجد، قرآن اسکول اور کمیونٹی کی سرگرمیوں کو پورا سال مستحکم رکھتا ہے۔",
      chooseAmt: "ماہانہ رقم منتخب کریں (NOK):",
      customAmtPh: "مخصوص رقم (NOK)",
      choosePurpose: "مقصد منتخب کریں:",
      purposes: { mosque: "مسجد اور عمومی اخراجات", quran: "قرآن اسکول اور نوجوان", relief: "سماجی امداد اور افطار" },
      bankHead: "🏦 طریقہ 1: ماہانہ بینک ٹرانسفر (Fast betaling / AvtaleGiro — 0% فیس)",
      lblAcc: "بینک اکاؤنٹ", lblAmt: "ماہانہ رقم", lblMsg: "حوالہ پیغام", lblKid: "KID نمبر",
      bankSteps: "اپنی نارویجن بینک ایپ میں 1 منٹ میں سیٹ کریں:\n1. «Fast betaling» کھولیں۔\n2. اوپر دیا گیا اکاؤنٹ، رقم اور پیغام کاپی پیسٹ کریں۔\n3. «Månedlig» (ماہانہ) منتخب کر کے BankID سے تصدیق کریں۔",
      vippsHead: "📱 طریقہ 2: Vipps ماہانہ ادائیگی (Vipps Faste Betalinger)",
      vippsBtnLive: "Vipps ماہانہ معاہدہ شروع کریں ↗",
      vippsBtnLink: "Vipps ماہانہ لنک کھولیں ↗",
      vippsNotActive: "Vipps Recurring API جڑنے کے بعد یہاں سے براہِ راست فعال ہو جائے گا۔ فی الحال بینک ٹرانسفر یا نیچے Vipps نمبر استعمال کریں۔",
      vippsBusy: "⏳ Vipps سے رابطہ ہو رہا ہے...",
      vippsErr: "ابھی Vipps شروع نہیں ہو سکا۔",
      taxNote: "🧾 ٹیکس رعایت (Skattefradrag): سالانہ 500 NOK یا زائد عطیہ پر ٹیکس چھوٹ ملتی ہے۔",
      pledgeToggle: "✍️ مرکز کے پاس اپنا ماہانہ عہد درج کریں (اختیاری)",
      pledgeDesc: "انتظامیہ کی آگاہی کے لیے خفیہ اندراج۔",
      pledgeName: "مکمل نام *", pledgePhone: "فون یا ای میل *", pledgeBtn: "ماہانہ عہد محفوظ کریں",
      pledgeOk: "✅ جزاک اللہ خیر! آپ کا ماہانہ عہد محفوظ ہو گیا۔"
    },
    fa: {
      tabRec: "🔄 کمک ماهانه ثابت (Faste gaver)",
      tabOne: "💛 کمک یک‌باره و کمپاین‌ها",
      heroTitle: "حامی ماهانه ثابت مرکز شوید (صدقه جاریه مستمر)",
      heroDesc: "کمک ماهانه ثابت شما ثبات مالی مرکز فرهنگی نور هارستاد را برای مصارف مسجد، گرمایش، مکتب قرآن و فعالیت‌های اجتماعی در طول سال تضمین می‌کند.",
      chooseAmt: "مبلغ ماهانه را انتخاب کنید (NOK):",
      customAmtPh: "مبلغ دلخواه (NOK)",
      choosePurpose: "انتخاب هدف مصرف:",
      purposes: { mosque: "مسجد و مصارف عمومی مرکز", quran: "مکتب قرآن و جوانان", relief: "صندوق کمک اجتماعی و افطار" },
      bankHead: "🏦 گزینه ۱: انتقال بانکی ماهانه (Fast betaling / AvtaleGiro — بدون کارمزد)",
      lblAcc: "شماره حساب بانکی", lblAmt: "مبلغ ماهانه", lblMsg: "پیام انتقال (Melding)", lblKid: "شماره KID",
      bankSteps: "در اپلیکیشن بانک ناروی خود در ۱ دقیقه تنظیم کنید:\n1. بخش «Fast betaling» را باز کنید.\n2. شماره حساب، مبلغ و پیام بالا را کاپی و پیست کنید.\n3. تکرار «Månedlig» (ماهانه) را انتخاب و با BankID تأیید نمایید.",
      vippsHead: "📱 گزینه ۲: پرداخت ماهانه Vipps (Vipps Faste Betalinger)",
      vippsBtnLive: "شروع اشتراک ماهانه با Vipps ↗",
      vippsBtnLink: "باز کردن صفحه حمایت ماهانه Vipps ↗",
      vippsNotActive: "به‌محض اتصال درگاه Vipps Recurring این گزینه مستقیم فعال می‌شود؛ هم‌اکنون می‌توانید از انتقال بانکی ماهانه یا شماره Vipps زیر استفاده کنید.",
      vippsBusy: "⏳ در حال اتصال به Vipps...",
      vippsErr: "شروع Vipps اکنون ممکن نشد؛ از انتقال بانکی ماهانه استفاده کنید.",
      taxNote: "🧾 کسر مالیات (Skattefradrag): کمک‌های از ۵۰۰ کرون در سال مشمول تخفیف مالیاتی هستند.",
      pledgeToggle: "✍️ ثبت تعهد حامی ماهانه نزد مدیریت مرکز (اختیاری)",
      pledgeDesc: "برای اطلاع مدیریت جهت برنامه‌ریزی مالی (به‌صورت محرمانه ذخیره می‌شود).",
      pledgeName: "نام کامل *", pledgePhone: "تیلفون یا ایمیل *", pledgeBtn: "ثبت تعهد ماهانه",
      pledgeOk: "✅ جزاکم الله خیراً! تعهد حمایت ماهانه شما با موفقیت ثبت شد."
    },
    ps: {
      tabRec: "🔄 میاشتنۍ دوامداره مرسته (Faste gaver)",
      tabOne: "💛 یو ځلي مرسته او کمپاینونه",
      heroTitle: "د مرکز میاشتنی دوامداره ملاتړی شئ (صدقه جاریه)",
      heroDesc: "ستاسو میاشتنۍ مرسته د هارسټاد نور کلتوري مرکز ته د جومات، تودوخې، قرآن مدرسې او ټولنیزو پروګرامونو لپاره کلنۍ ثبات ورکوي.",
      chooseAmt: "میاشتنۍ اندازه وټاکئ (NOK):",
      customAmtPh: "بله اندازه (NOK)",
      choosePurpose: "موخه وټاکئ:",
      purposes: { mosque: "جومات او عمومي لګښتونه", quran: "د قرآن مدرسه او ځوانان", relief: "ټولنیزه مرسته او روژه مات" },
      bankHead: "🏦 لومړۍ لاره: میاشتنی بانکي انتقال (Fast betaling — بې له فیسه)",
      lblAcc: "بانکي حساب", lblAmt: "میاشتنۍ اندازه", lblMsg: "د انتقال پیغام (Melding)", lblKid: "KID شمېره",
      bankSteps: "په خپل نارویژي بانکي اپلیکیشن کې په ۱ دقیقه کې تنظیم کړئ:\n1. «Fast betaling» پرانیزئ.\n2. پورته بانکي حساب، اندازه او پیغام کاپي او پیسټ کړئ.\n3. «Månedlig» (میاشتنی) وټاکئ او په BankID یې تایید کړئ.",
      vippsHead: "📱 دویمه لاره: د Vipps میاشتنی تړون (Vipps Faste Betalinger)",
      vippsBtnLive: "د Vipps میاشتنی تړون پیل کړئ ↗",
      vippsBtnLink: "د Vipps میاشتنۍ پاڼه پرانیزئ ↗",
      vippsNotActive: "د Vipps Recurring تر نښلولو پورې تاسو کولی شئ نن له بانکي میاشتني انتقال یا لاندې Vipps شمېرې څخه کار واخلئ.",
      vippsBusy: "⏳ له Vipps سره نښلول کېږي...",
      vippsErr: "اوس مهال Vipps پیل نه شو؛ بانکي انتقال وکاروئ.",
      taxNote: "🧾 د مالیې تخفیف (Skattefradrag): په کال کې له ۵۰۰ کرون څخه پورته مرستې د مالیې معافیت لري.",
      pledgeToggle: "✍️ له مرکز سره خپله میاشتنۍ ژمنه ثبت کړئ (اختیاري)",
      pledgeDesc: "د ادارې د خبرتیا لپاره په محرم ډول ثبتېږي.",
      pledgeName: "بشپړ نوم *", pledgePhone: "ټیلیفون یا برېښنالیک *", pledgeBtn: "میاشتنۍ ژمنه ثبت کړئ",
      pledgeOk: "✅ جزاکم الله خیراً! ستاسو میاشتنۍ ژمنه په بریالیتوب سره ثبت شوه."
    },
    so: {
      tabRec: "🔄 Tabaruc Billeed Joogto ah",
      tabOne: "💛 Tabaruc Hal Mar ah & Ololayaal",
      heroTitle: "Noqo Taageere Billeed Joogto ah (Faste gaver)",
      heroDesc: "Tabaruca billeedka ah wuxuu Nor Kultursenter Harstad siiyaa xasillooni dhaqaale oo sanadka oo dhan ah.",
      chooseAmt: "Dooro qaddarka bisha (NOK):",
      customAmtPh: "Qaddar kale (NOK)",
      choosePurpose: "Dooro ujeeddada:",
      purposes: { mosque: "Masjidka & hawlaha guud", quran: "Dugsiga Quraanka & dhallinyarada", relief: "Taageerada bulshada" },
      bankHead: "🏦 Habka 1aad: Xawaaladda Bangiga Billeedka (Fast betaling — 0% kharash)",
      lblAcc: "Koontada Bangiga", lblAmt: "Qaddarka Bisha", lblMsg: "Fariinta / Tixraaca", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Ku samee abka bangigaaga 1 daqiiqo:\n1. Fur «Fast betaling».\n2. Koobiyeey oo geli koontada, qaddarka iyo fariinta.\n3. Dooro «Månedlig» oo ku xaqiiji BankID.",
      vippsHead: "📱 Habka 2aad: Vipps Faste Betalinger (Billeed)",
      vippsBtnLive: "Bilow heshiiska Vipps ↗",
      vippsBtnLink: "Fur linkiga Vipps ↗",
      vippsNotActive: "Vipps Faste Betalinger halkan ayuu ka shaqayn doonaa marka la xiro API-ga. Hadda isticmaal bangiga ama lambarka Vipps.",
      vippsBusy: "⏳ Waxaa lagu xirmayaa Vipps...",
      vippsErr: "Vipps hadda ma furmin; fadlan isticmaal bangiga.",
      taxNote: "🧾 Canshuur-dhaafka (Skattefradrag): Tabaruca ka bilowda 500 NOK sanadkii wuxuu xaq u leeyahay canshuur-dhaaf.",
      pledgeToggle: "✍️ Diiwaangeli ballanqaadkaaga billeedka (ikhtiyaari)",
      pledgeDesc: "Si guddiga xaruntu u ogaado taageeradaada.",
      pledgeName: "Magaca oo buuxa *", pledgePhone: "Telefoon / Iimayl *", pledgeBtn: "Kaydi ballanqaadka",
      pledgeOk: "✅ Mahadsanid! Ballanqaadkaaga billeedka waa la diiwaangeliyay."
    },
    tr: {
      tabRec: "🔄 Aylık Düzenli Bağış",
      tabOne: "💛 Tek Seferlik Bağış & Kampanyalar",
      heroTitle: "Aylık Düzenli Bağışçı Olun (Faste gaver)",
      heroDesc: "Düzenli aylık katkınız, Nor Kultursenter Harstad'ın cami giderleri, ısınma, Kur'an Okulu ve toplum faaliyetleri için yıl boyu istikrar sağlar.",
      chooseAmt: "Aylık tutar seçin (NOK):",
      customAmtPh: "Diğer tutar (NOK)",
      choosePurpose: "Amaç seçin:",
      purposes: { mosque: "Cami & Genel Giderler", quran: "Kur'an Okulu & Gençlik", relief: "Sosyal Yardımlaşma" },
      bankHead: "🏦 Seçenek 1: Banka Otomatik Ödeme / AvtaleGiro (%0 komisyon – Hemen Hazır)",
      lblAcc: "Hesap Numarası", lblAmt: "Aylık Tutar", lblMsg: "Açıklama (Melding)", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Norveç banka uygulamanızda 1 dakikada kurun:\n1. «Fast betaling» menüsünü açın.\n2. Yukarıdaki hesap no, tutar ve açıklamayı yapıştırın.\n3. «Månedlig» (Aylık) seçip BankID ile onaylayın.",
      vippsHead: "📱 Seçenek 2: Vipps Düzenli Ödeme (Vipps Faste Betalinger)",
      vippsBtnLive: "Vipps Aylık Aboneliği Başlat ↗",
      vippsBtnLink: "Vipps Aylık Bağış Sayfasını Aç ↗",
      vippsNotActive: "Vipps Recurring API bağlantısı tamamlandığında doğrudan buradan aktif olacaktır. Bugün komisyonsuz banka talimatı veya aşağıdaki Vipps numarasını kullanabilirsiniz.",
      vippsBusy: "⏳ Vipps'e bağlanılıyor...",
      vippsErr: "Vipps şu anda başlatılamadı; banka talimatını kullanabilirsiniz.",
      taxNote: "🧾 Vergi İndirimi (Skattefradrag): Yıllık 500 NOK ve üzeri bağışlar vergi indirimine tabidir.",
      pledgeToggle: "✍️ Aylık bağış taahhüdünüzü merkeze bildirin (isteğe bağlı)",
      pledgeDesc: "Yönetimin aylık bütçe planlaması için gizli kayıt.",
      pledgeName: "Ad Soyad *", pledgePhone: "Telefon veya E-posta *", pledgeBtn: "Aylık Taahhüdü Kaydet",
      pledgeOk: "✅ Teşekkürler! Aylık bağış taahhüdünüz kaydedildi."
    },
    ku: {
      tabRec: "🔄 Bexşa Mehane ya Sabît",
      tabOne: "💛 Bexşa Yek-Carî & Kampanya",
      heroTitle: "Bibe Bexşkarê Mehane yê Sabît (Faste gaver)",
      heroDesc: "Alîkariya te ya mehane ya sabît ji bo mizgeft, germkirin, Dibistana Quranê û çalakiyên Nor Kultursenter Harstad aramiyê peyda dike.",
      chooseAmt: "Mîqdara mehane hilbijêre (NOK):",
      customAmtPh: "Mîqdareke din (NOK)",
      choosePurpose: "Armancê hilbijêre:",
      purposes: { mosque: "Mizgeft & Xizmetên Giştî", quran: "Dibistana Quranê & Ciwan", relief: "Alîkariya Civakî" },
      bankHead: "🏦 Rêya 1em: Veguhestina Bankê ya Mehane (Fast betaling — 0% komîsyon)",
      lblAcc: "Hejmara Hesabê", lblAmt: "Mîqdara Mehane", lblMsg: "Peyam (Melding)", lblKid: "KID (AvtaleGiro)",
      bankSteps: "Di sepana bankê ya Norwêcê de di 1 deqîqeyê de saz bike:\n1. «Fast betaling» veke.\n2. Hejmara hesabê, mîqdar û peyamê kopî bike.\n3. «Månedlig» (Mehane) hilbijêre û bi BankID piştrast bike.",
      vippsHead: "📱 Rêya 2em: Vipps Faste Betalinger (Mehane)",
      vippsBtnLive: "Peymana Vipps a Mehane Dest Pê Bike ↗",
      vippsBtnLink: "Girêdana Vipps a Mehane Veke ↗",
      vippsNotActive: "Dema Vipps Recurring API were girêdan dê li vir rasterast bixebite. Îro tu dikarî veguhestina bankê ya mehane bikar bînî.",
      vippsBusy: "⏳ Bi Vipps re tê girêdan...",
      vippsErr: "Niha Vipps venebû; tu dikarî veguhestina bankê bikar bînî.",
      taxNote: "🧾 Kêmkirina Bacê (Skattefradrag): Bexşên ji 500 NOK salane mafê kêmkirina bacê hene.",
      pledgeToggle: "✍️ Soza xwe ya mehane li cem navendê tomar bike (bijarte)",
      pledgeDesc: "Ji bo plansaziya rêveberiyê bi nepenî tê parastin.",
      pledgeName: "Navê Temam *", pledgePhone: "Telefon an E-name *", pledgeBtn: "Soza Mehane Tomar bike",
      pledgeOk: "✅ Spas! Soza te ya bexşa mehane hat tomarkirin."
    }
  };

  const ZAKAT_PREFILL_BANNER_9 = {
    nb: (amt, kind) => `⚖️ Beregnet ${kind === "fitr" ? "Zakat al-Fitr" : "Zakat al-Mal"}: ${amt} NOK — bruk Vipps eller bankkonto nedenfor og merk betalingen «Zakat».`,
    en: (amt, kind) => `⚖️ Calculated ${kind === "fitr" ? "Zakat al-Fitr" : "Zakat al-Mal"}: ${amt} NOK — pay via Vipps or bank account below and write "Zakat" as message.`,
    ar: (amt, kind) => `⚖️ مبلغ ${kind === "fitr" ? "زكاة الفطر" : "زكاة المال"} المحسوب: ${amt} NOK — يمكنك الدفع عبر Vipps أو الحساب البنكي أدناه مع كتابة «Zakat» في خانة الرسالة.`,
    ur: (amt, kind) => `⚖️ حساب شدہ ${kind === "fitr" ? "صدقہ فطر" : "زکوٰۃ المال"}: ${amt} NOK — نیچے Vipps یا بینک کے ذریعے ادا کریں اور «Zakat» لکھیں۔`,
    fa: (amt, kind) => `⚖️ مبلغ محاسبه‌شده ${kind === "fitr" ? "زکات فطر" : "زکات مال"}: ${amt} NOK — از طریق Vipps یا حساب بانکی زیر پرداخت کرده و «Zakat» بنویسید.`,
    ps: (amt, kind) => `⚖️ محاسبه شوې ${kind === "fitr" ? "د فطر زکات" : "د مال زکات"}: ${amt} NOK — د Vipps یا بانکي حساب له لارې یې ورکړئ او «Zakat» ولیکئ.`,
    so: (amt, kind) => `⚖️ Qaddarka ${kind === "fitr" ? "Zakat al-Fitr" : "Zakat al-Mal"}: ${amt} NOK — ku bixi Vipps ama bangiga hoose adigoo qoraya "Zakat".`,
    tr: (amt, kind) => `⚖️ Hesaplanan ${kind === "fitr" ? "Fitre" : "Zekat"}: ${amt} NOK — aşağıdaki Vipps veya banka hesabıyla ödeyip açıklamaya "Zakat" yazın.`,
    ku: (amt, kind) => `⚖️ Mîqdara ${kind === "fitr" ? "Zekata Fitrê" : "Zekata Mal"}: ${amt} NOK — bi Vipps an hesabê bankê bidin û "Zakat" binivîsin.`
  };

  function renderDonateModal() {
    const body = document.getElementById("donate-modal-body");
    if (!body) return;
    const s = S.get().settings || {};
    const visDon = (S.get().visibility) || {};
    const recCfg = s.recurringDonation || { enabled: true, amounts: [100, 200, 300, 500], vippsRecurringUrl: "", vippsRecurringApiUrl: "", avtaleGiroKid: "", taxDeductibleEnabled: false };
    const showRecurring = visDon.donationRecurring !== false && recCfg.enabled !== false;
    if (!showRecurring && ms.donateActiveTab === "recurring") ms.donateActiveTab = "onetime";

    const rui = typeof mergeUiWithCms === "function" ? mergeUiWithCms("donateRecurring", RECURRING_UI[B.getLang()] || RECURRING_UI.nb, B.getLang()) : (RECURRING_UI[B.getLang()] || RECURRING_UI.nb);
    const vippsCode = (s.vippsCode || "").trim();
    const isVippsUrl = /^(https?:|vipps:)/i.test(vippsCode);
    const VIPPS_EXTRA_I18N = {
      nb: { code: "Vipps-kode / lenke:", open: "Åpne i Vipps ↗", campHead: "🎯 Aktive innsamlingskampanjer", raisedLbl: "Innsamlet", goalLbl: "Mål", zakatCta: "⚖️ Beregn Zakat & Zakat al-Fitr (NOK)" },
      en: { code: "Vipps Code / Link:", open: "Open in Vipps ↗", campHead: "🎯 Active Fundraising Campaigns", raisedLbl: "Raised", goalLbl: "Goal", zakatCta: "⚖️ Calculate Zakat & Zakat al-Fitr (NOK)" },
      ar: { code: "كود / رابط Vipps:", open: "فتح في Vipps ↗", campHead: "🎯 حملات ومشاريع التبرع الحالية", raisedLbl: "تم جمع", goalLbl: "الهدف", zakatCta: "⚖️ افتح حاسبة الزكاة وزكاة الفطر (NOK)" },
      ur: { code: "Vipps کوڈ / لنک:", open: "Vipps میں کھولیں ↗", campHead: "🎯 جاری عطیات مہمات", raisedLbl: "جمع شدہ", goalLbl: "ہدف", zakatCta: "⚖️ زکوٰۃ اور فطرانہ کیلکولیٹر کھولیں" },
      fa: { code: "کد / لینک Vipps:", open: "باز کردن در Vipps ↗", campHead: "🎯 کمپاین‌های فعال کمک مالی", raisedLbl: "جمع‌آوری‌شده", goalLbl: "هدف", zakatCta: "⚖️ ماشین‌حساب زکات و فطر (NOK)" },
      ps: { code: "د Vipps کوډ / لینک:", open: "په Vipps کې پرانیزئ ↗", campHead: "🎯 د مرستو روانې هڅې", raisedLbl: "راټول شوي", goalLbl: "موخه", zakatCta: "⚖️ د زکات او سرسایې محاسبه (NOK)" },
      so: { code: "Koodhka / Linkiga Vipps:", open: "Ku fur Vipps ↗", campHead: "🎯 Ololayaasha Tabaruca ee Socda", raisedLbl: "La ururiyay", goalLbl: "Hadafka", zakatCta: "⚖️ Xisaabi Zakada & Zakaatul Fidriga" },
      tr: { code: "Vipps Kodu / Bağlantısı:", open: "Vipps'te Aç ↗", campHead: "🎯 Aktif Bağış Kampanyaları", raisedLbl: "Toplanan", goalLbl: "Hedef", zakatCta: "⚖️ Zekât & Fitre Hesaplayıcıyı Aç (NOK)" },
      ku: { code: "Koda / Girêdana Vipps:", open: "Li Vipps Veke ↗", campHead: "🎯 Kampanyayên Bexşê yên Çalak", raisedLbl: "Komkirî", goalLbl: "Armanc", zakatCta: "⚖️ Hesabkerê Zekat û Fitrê Veke (NOK)" }
    };
    const vx = VIPPS_EXTRA_I18N[B.getLang()] || VIPPS_EXTRA_I18N.nb;

    const topTabsHtml = showRecurring ? `
      <div class="admin-tabs" style="margin-bottom:14px;">
        <button type="button" class="admin-tab-btn ${ms.donateActiveTab === "recurring" ? "active" : ""}" data-donate-tab="recurring">${U.escapeHtml(rui.tabRec)}</button>
        <button type="button" class="admin-tab-btn ${ms.donateActiveTab === "onetime" ? "active" : ""}" data-donate-tab="onetime">${U.escapeHtml(rui.tabOne)}</button>
      </div>` : "";

    if (showRecurring && ms.donateActiveTab === "recurring") {
      const presetAmts = (Array.isArray(recCfg.amounts) && recCfg.amounts.length) ? recCfg.amounts : [100, 200, 300, 500];
      const bankAcc = s.bankAccount || "4750.00.00000";
      const purposeText = (rui.purposes && rui.purposes[ms.recurringPurposeKey]) || "Moské";
      const refMessage = `Fast giver – ${ms.recurringPurposeKey === "quran" ? "Koranskolen" : (ms.recurringPurposeKey === "relief" ? "Sosial stotte" : "Nor Kultursenter")}`;

      body.innerHTML = `
        ${topTabsHtml}
        <div class="rec-hero-box">
          <h4>🔄 ${U.escapeHtml(rui.heroTitle)}</h4>
          <p>${U.escapeHtml(rui.heroDesc)}</p>
        </div>

        <div class="form-grid-2" style="margin-bottom:12px;">
          <div>
            <label style="font-weight:800;font-size:0.86rem;color:var(--andalus-deep);display:block;">${U.escapeHtml(rui.chooseAmt)}</label>
            <div class="rec-amt-pills">
              ${presetAmts.map(a => `<button type="button" class="rec-amt-btn ${ms.recurringAmount === a ? "active" : ""}" data-rec-amt="${a}">${a} NOK</button>`).join("")}
            </div>
            <input type="number" id="rec-custom-amt" class="form-control" min="20" step="10" value="${ms.recurringAmount}" placeholder="${U.escapeHtml(rui.customAmtPh)}" />
          </div>
          <div>
            <label for="rec-purpose-sel" style="font-weight:800;font-size:0.86rem;color:var(--andalus-deep);display:block;margin-bottom:8px;">${U.escapeHtml(rui.choosePurpose)}</label>
            <select id="rec-purpose-sel" class="form-control">
              <option value="mosque" ${ms.recurringPurposeKey === "mosque" ? "selected" : ""}>🕌 ${U.escapeHtml(rui.purposes.mosque)}</option>
              <option value="quran" ${ms.recurringPurposeKey === "quran" ? "selected" : ""}>📖 ${U.escapeHtml(rui.purposes.quran)}</option>
              <option value="relief" ${ms.recurringPurposeKey === "relief" ? "selected" : ""}>🤝 ${U.escapeHtml(rui.purposes.relief)}</option>
            </select>
            ${recCfg.taxDeductibleEnabled ? `<div class="alert-box alert-info" style="margin-top:10px;font-size:0.8rem;">${U.escapeHtml(rui.taxNote)}</div>` : ""}
          </div>
        </div>

        <div class="form-grid-2">
          <!-- Path 1: Instant Bank Standing Order / AvtaleGiro -->
          <div class="board-card" style="border-color:#c99738;">
            <h4 style="margin:0 0 10px;color:var(--andalus-deep);font-size:0.95rem;">${U.escapeHtml(rui.bankHead)}</h4>
            <div class="rec-copy-row">
              <div><small>${U.escapeHtml(rui.lblAcc)}</small><strong dir="ltr">${U.escapeHtml(bankAcc)}</strong></div>
              <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(bankAcc)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            </div>
            <div class="rec-copy-row">
              <div><small>${U.escapeHtml(rui.lblAmt)}</small><strong id="rec-bank-amt-disp" dir="ltr">${ms.recurringAmount} NOK / mnd</strong></div>
              <button type="button" class="btn btn-outline btn-sm" id="rec-copy-amt-btn" data-copy-val="${ms.recurringAmount}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            </div>
            <div class="rec-copy-row">
              <div><small>${U.escapeHtml(rui.lblMsg)}</small><strong id="rec-bank-msg-disp" dir="ltr">${U.escapeHtml(refMessage)}</strong></div>
              <button type="button" class="btn btn-outline btn-sm" id="rec-copy-msg-btn" data-copy-val="${U.escapeHtml(refMessage)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
            </div>
            ${recCfg.avtaleGiroKid ? `
              <div class="rec-copy-row">
                <div><small>${U.escapeHtml(rui.lblKid)}</small><strong dir="ltr">${U.escapeHtml(recCfg.avtaleGiroKid)}</strong></div>
                <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(recCfg.avtaleGiroKid)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
              </div>` : ""}
            <p style="margin:8px 0 0;font-size:0.8rem;color:var(--ink-muted);line-height:1.65;white-space:pre-line;">${U.escapeHtml(rui.bankSteps)}</p>
          </div>

          <!-- Path 2: Vipps Faste Betalinger (Recurring API + Direct Link Ready) -->
          <div class="board-card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <h4 style="margin:0 0 10px;color:var(--andalus-deep);font-size:0.95rem;">${U.escapeHtml(rui.vippsHead)}</h4>
              ${recCfg.vippsRecurringApiUrl ? `
                <button type="button" id="btn-start-vipps-recurring-api" class="btn" style="width:100%;background:var(--vipps,#ff5b24);color:#fff;font-weight:800;padding:11px 14px;border-radius:10px;">
                  💛 ${U.escapeHtml(rui.vippsBtnLive)} (<span id="rec-vipps-amt-lbl">${ms.recurringAmount}</span> NOK)
                </button>
                <div id="rec-vipps-api-msg" class="alert-box alert-warn" style="display:none;margin-top:8px;font-size:0.82rem;"></div>
              ` : (recCfg.vippsRecurringUrl ? `
                <a href="${safeHref(recCfg.vippsRecurringUrl)}" target="_blank" rel="noopener noreferrer" class="btn" style="width:100%;display:inline-flex;justify-content:center;background:var(--vipps,#ff5b24);color:#fff;font-weight:800;padding:11px 14px;border-radius:10px;">
                  💛 ${U.escapeHtml(rui.vippsBtnLink)}
                </a>
              ` : `
                <div class="alert-box alert-info" style="font-size:0.82rem;line-height:1.6;">${U.escapeHtml(rui.vippsNotActive)}</div>
              `)}

              <div class="rec-copy-row" style="margin-top:10px;">
                <div><small>${U.escapeHtml(U.tMain("donateVippsLbl"))}</small><strong style="color:var(--vipps);" dir="ltr">${U.escapeHtml(s.vippsNumber || "123456")}</strong></div>
                <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(s.vippsNumber || "123456")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
              </div>
              ${s.vippsQrImage ? `<div style="text-align:center;margin-top:8px;"><img src="${U.escapeHtml(U.safeMediaUrl ? U.safeMediaUrl(s.vippsQrImage) : s.vippsQrImage)}" alt="Vipps QR" style="width:128px;height:128px;object-fit:contain;margin:0 auto;border:1px solid var(--border);border-radius:10px;" /></div>` : ""}
            </div>
            <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border);font-size:0.79rem;color:var(--ink-muted);">
              <strong>${U.escapeHtml(U.tMain("footerOrgName"))}</strong> • ${U.escapeHtml(U.tMain("footerOrgNr"))}
            </div>
          </div>
        </div>

        <!-- Optional Monthly Donor Pledge Registration -->
        <details style="margin-top:14px;border:1px solid var(--border);border-radius:12px;padding:12px;background:#f8fbff;">
          <summary style="cursor:pointer;font-weight:800;color:var(--andalus-deep);font-size:0.88rem;">${U.escapeHtml(rui.pledgeToggle)}</summary>
          <p style="margin:8px 0 10px;font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(rui.pledgeDesc)}</p>
          <form id="rec-pledge-form">
            <div class="form-grid-2">
              <div class="form-group"><label>${U.escapeHtml(rui.pledgeName)}</label><input type="text" id="rec-pl-name" class="form-control" required /></div>
              <div class="form-group"><label>${U.escapeHtml(rui.pledgePhone)}</label><input type="text" id="rec-pl-contact" class="form-control" dir="ltr" required /></div>
            </div>
            <button type="submit" class="btn btn-primary btn-sm">${U.escapeHtml(rui.pledgeBtn)}</button>
            <div id="rec-pl-feedback" class="alert-box alert-success" style="display:none;margin-top:8px;font-size:0.84rem;"></div>
          </form>
        </details>
      `;

      const syncRecurringDisplays = () => {
        const amtDisp = document.getElementById("rec-bank-amt-disp");
        const amtCopy = document.getElementById("rec-copy-amt-btn");
        const vLbl = document.getElementById("rec-vipps-amt-lbl");
        if (amtDisp) amtDisp.textContent = `${ms.recurringAmount} NOK / mnd`;
        if (amtCopy) amtCopy.dataset.copyVal = String(ms.recurringAmount);
        if (vLbl) vLbl.textContent = String(ms.recurringAmount);
        body.querySelectorAll(".rec-amt-btn").forEach(b => {
          b.classList.toggle("active", Number(b.dataset.recAmt) === ms.recurringAmount);
        });
      };

      body.querySelectorAll(".rec-amt-btn").forEach(btn => btn.addEventListener("click", () => {
        ms.recurringAmount = Number(btn.dataset.recAmt) || 200;
        const inp = document.getElementById("rec-custom-amt");
        if (inp) inp.value = String(ms.recurringAmount);
        syncRecurringDisplays();
      }));

      const custInp = document.getElementById("rec-custom-amt");
      if (custInp) custInp.addEventListener("input", () => {
        const v = Math.round(Number(custInp.value));
        if (Number.isFinite(v) && v >= 20) {
          ms.recurringAmount = v;
          syncRecurringDisplays();
        }
      });

      const purpSel = document.getElementById("rec-purpose-sel");
      if (purpSel) purpSel.addEventListener("change", () => {
        ms.recurringPurposeKey = purpSel.value || "mosque";
        const newRef = `Fast giver – ${ms.recurringPurposeKey === "quran" ? "Koranskolen" : (ms.recurringPurposeKey === "relief" ? "Sosial stotte" : "Nor Kultursenter")}`;
        const mDisp = document.getElementById("rec-bank-msg-disp");
        const mCopy = document.getElementById("rec-copy-msg-btn");
        if (mDisp) mDisp.textContent = newRef;
        if (mCopy) mCopy.dataset.copyVal = newRef;
      });

      const apiBtn = document.getElementById("btn-start-vipps-recurring-api");
      if (apiBtn && recCfg.vippsRecurringApiUrl) {
        apiBtn.addEventListener("click", async () => {
          const msgEl = document.getElementById("rec-vipps-api-msg");
          const origHtml = apiBtn.innerHTML;
          apiBtn.disabled = true;
          apiBtn.textContent = rui.vippsBusy;
          if (msgEl) msgEl.style.display = "none";
          const vCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
          const vTimer = vCtrl ? setTimeout(() => vCtrl.abort(), 10000) : null;
          try {
            const res = await fetch(recCfg.vippsRecurringApiUrl, {
              method: "POST",
              referrerPolicy: "no-referrer",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                amountNok: ms.recurringAmount,
                purpose: purposeText,
                interval: "MONTH",
                lang: B.getLang()
              }),
              ...(vCtrl ? { signal: vCtrl.signal } : {})
            });
            const data = await res.json();
            if (res.ok && data && data.vippsConfirmationUrl) {
              let vUrl = null;
              try { vUrl = new URL(String(data.vippsConfirmationUrl).trim()); } catch {}
              const isTrustedVipps = Boolean(
                vUrl && vUrl.protocol === "https:" &&
                (vUrl.hostname === "vipps.no" || vUrl.hostname.endsWith(".vipps.no"))
              );
              if (isTrustedVipps) {
                window.location.href = vUrl.href;
                return;
              }
            }
            throw new Error((data && data.error) || "Vipps error");
          } catch {
            if (msgEl) { msgEl.style.display = "block"; msgEl.textContent = "⚠️ " + rui.vippsErr; }
          } finally {
            if (vTimer) clearTimeout(vTimer);
            apiBtn.disabled = false;
            apiBtn.innerHTML = origHtml;
          }
        });
      }

      const plForm = document.getElementById("rec-pledge-form");
      if (plForm) plForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nm = document.getElementById("rec-pl-name").value.trim();
        const ct = document.getElementById("rec-pl-contact").value.trim();
        if (!nm || !ct) return;
        if (typeof S.addRecurringPledge === "function") {
          S.addRecurringPledge({
            name: nm,
            phone: ct.includes("@") ? "" : ct,
            email: ct.includes("@") ? ct : "",
            amountNok: ms.recurringAmount,
            purpose: purposeText,
            method: "Fast giver"
          });
        }
        const fb = document.getElementById("rec-pl-feedback");
        if (fb) { fb.style.display = "block"; fb.textContent = rui.pledgeOk; }
        plForm.reset();
      });
      return;
    }

    // TAB 2: ONE-TIME DONATIONS & FUNDRAISING CAMPAIGNS
    const activeCampaigns = visDon.donationCampaigns === false ? [] : (s.donationCampaigns || []).filter(c => c && c.active !== false);

    const campaignsHtml = activeCampaigns.length ? `
      <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${U.escapeHtml(vx.campHead)}</h4>
      <div class="don-campaigns-wrap">
        ${activeCampaigns.map(c => {
          const target = Math.max(1, Number(c.targetNok) || 1);
          const raised = Math.max(0, Number(c.raisedNok) || 0);
          const pct = Math.min(100, Math.round((raised / target) * 100));
          const cVipps = (c.vippsCode || "").trim() || (s.vippsNumber || "123456");
          const cIsUrl = /^(https?:|vipps:)/i.test(cVipps);
          return `
            <div class="don-camp-card">
              <div>
                <div class="don-camp-head">
                  <h5 class="don-camp-title">${U.escapeHtml(U.pickLang(c.title, B.getLang()))}</h5>
                  <span class="don-pct-pill">${pct}%</span>
                </div>
                <p class="don-camp-desc">${U.escapeHtml(U.pickLang(c.desc, B.getLang()))}</p>
              </div>
              <div>
                <div class="don-prog-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="don-prog-fill" style="width:${pct}%;"></div>
                </div>
                <div class="don-camp-meta" style="margin-top:6px;">
                  <span dir="ltr">${formatNokNum(raised)} / ${formatNokNum(target)} NOK</span>
                  ${cIsUrl
                    ? `<a href="${safeHref(cVipps)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="background:var(--vipps);color:#fff;padding:3px 9px;font-size:0.74rem;">${U.escapeHtml(vx.open)}</a>`
                    : `<button type="button" class="btn btn-gold btn-sm" style="padding:3px 9px;font-size:0.74rem;" data-copy-val="${U.escapeHtml(cVipps)}">📋 Vipps ${U.escapeHtml(cVipps)}</button>`}
                </div>
              </div>
            </div>`;
        }).join("")}
      </div>` : "";

    const zkPrefillHtml = (ms.zakatDonatePrefill && ms.zakatDonatePrefill.amountNok > 0) ? `
      <div class="alert-box alert-success" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <span style="font-size:0.86rem;font-weight:700;">${U.escapeHtml((ZAKAT_PREFILL_BANNER_9[B.getLang()] || ZAKAT_PREFILL_BANNER_9.nb)(formatNokNum(ms.zakatDonatePrefill.amountNok), ms.zakatDonatePrefill.kind))}</span>
        <button type="button" class="btn btn-gold btn-sm" data-copy-val="${ms.zakatDonatePrefill.amountNok}">📋 ${formatNokNum(ms.zakatDonatePrefill.amountNok)} NOK</button>
      </div>` : "";

    body.innerHTML = `
      ${topTabsHtml}
      ${zkPrefillHtml}
      <div style="text-align:center;margin-bottom:14px;">
        <img src="images/icon-vipps.png?v=11.68" alt="Vipps" width="66" height="66" loading="lazy" decoding="async" style="width:66px;height:66px;margin:0 auto 6px;" />
        <p style="margin:0 0 10px;font-size:0.9rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateNote"))}</p>
        ${(!visDon.services || visDon.services.zakat !== false) ? `<button type="button" class="btn btn-outline btn-sm" data-modal="modal-zakat">${U.escapeHtml(vx.zakatCta)}</button>` : ""}
      </div>

      ${campaignsHtml}

      <div class="form-grid-2">
        <div class="board-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <div style="font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateVippsLbl"))}</div>
              <strong style="font-size:1.35rem;color:var(--vipps);" dir="ltr">${U.escapeHtml(s.vippsNumber || "123456")}</strong>
            </div>
            <button type="button" class="btn btn-gold btn-sm" data-copy-val="${U.escapeHtml(s.vippsNumber || "123456")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
          </div>
          ${vippsCode ? `
            <div style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div style="min-width:0;flex:1;">
                <div style="font-size:0.8rem;color:var(--ink-muted);">${U.escapeHtml(vx.code)}</div>
                <code style="font-size:0.88rem;color:var(--andalus-deep);word-break:break-all;font-weight:700;" dir="ltr">${U.escapeHtml(vippsCode)}</code>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(vippsCode)}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
                ${isVippsUrl ? `<a href="${safeHref(vippsCode)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="background:var(--vipps);color:#fff;">${U.escapeHtml(vx.open)}</a>` : ""}
              </div>
            </div>` : ""}
          ${s.vippsQrImage ? `<div style="text-align:center;margin-top:12px;"><img src="${U.escapeHtml(U.safeMediaUrl ? U.safeMediaUrl(s.vippsQrImage) : s.vippsQrImage)}" alt="Vipps QR" width="165" height="165" loading="lazy" decoding="async" style="width:165px;height:165px;object-fit:contain;margin:0 auto;border:1px solid var(--border);border-radius:10px;" /></div>` : ""}
        </div>

        <div class="board-card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <div style="font-size:0.82rem;color:var(--ink-muted);">${U.escapeHtml(U.tMain("donateBankLbl"))}</div>
              <strong style="font-size:1.15rem;color:var(--andalus-deep);" dir="ltr">${U.escapeHtml(s.bankAccount || "4750.00.00000")}</strong>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-copy-val="${U.escapeHtml(s.bankAccount || "4750.00.00000")}">📋 ${U.escapeHtml(U.tMain("btnCopy"))}</button>
          </div>
          <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--border);font-size:0.82rem;color:var(--ink-muted);">
            <strong>${U.escapeHtml(U.tMain("footerOrgName"))}</strong><br/>
            ${U.escapeHtml(U.tMain("footerOrgNr"))}
          </div>
        </div>
      </div>
    `;
  }


  window.__NKS_MOD_MEM_DONATE = {
    renderMembership: renderMembershipModal,
    renderDonate: renderDonateModal,
    getDefaults: (l) => ({
      donateRecurring: RECURRING_UI[l] || RECURRING_UI.nb,
      membershipPortal: MEM_PORTAL_I18N[l] || MEM_PORTAL_I18N.nb
    })
  };
})();
