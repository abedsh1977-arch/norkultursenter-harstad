/* ==========================================================================
   NOR KULTURSENTER HARSTAD — UNIVERSAL CMS & SECTION TEXT EDITOR (v10.84)
   Lazy-loaded alongside js/admin-panel.js ONLY when Admin Panel is opened.
   Accessible to Super-Admin ("admin") AND any sub-user granted "adm-cms".
   Full editing + show/hide + 9-language auto-translation + reset for:
     1. Harstad Deals (all intro/title texts + all 9 weekly stores + custom stores)
     2. Harstad Guide (all 6 tabs: intro, labels, DSB, Services, Kids, Leisure, Transport)
     3. Islamic Encyclopedia (texts + ALL 34 built-in verified entries + E-Numbers)
     4. Universal Site Text Search & Override (ALL sections & NKS_I18N keys)
   ========================================================================== */
(function () {
  const CMS_I18N = {"nb": {"tabLbl": "✍️ Innholds- & tekstredigerer", "head": "✍️ Universell innholds- og tekstredigerer (alle seksjoner & 9 språk)", "intro": "Rediger hvilken som helst tekst, kort, butikk, guidepunkt eller oppslag i hele nettstedet (Tilbud i Harstad, Harstad-guiden, Islamsk leksikon, E-numre og alle sidetekster). Endringene oversettes automatisk til alle 9 språk og kan når som helst tilbakestilles.", "stDeals": "🏷️ Tilbud i Harstad", "stGuide": "🗺️ Harstad-guiden (6 faner)", "stEnc": "📚 Leksikon & E-numre", "stGlobal": "📝 Alle sidetekster (søk)", "autoTrLbl": "🌐 Oversett automatisk til alle 9 språk ved lagring", "saveBtn": "💾 Lagre endring", "resetBtn": "↺ Tilbakestill standard", "addBtn": "➕ Legg til ny", "editBtn": "✏️ Rediger", "delBtn": "🗑️ Slett", "cancelBtn": "Avbryt", "visLbl": "Synlig", "hidLbl": "Skjult", "customBadge": "✓ Tilpasset", "savedMsg": "✅ Endringene er lagret og oppdatert på nettstedet!", "resetMsg": "↺ Tilbakestilt til standardtekst.", "dealsTextsHead": "1. Tekster i «Tilbud i Harstad» (tittel, introduksjon, knapper)", "dealsStoresHead": "2. Ukens kundeaviser & butikker i Harstad (rediger eksisterende eller legg til ny)", "stName": "Butikknavn *", "stUrl": "Nettadresse (URL) *", "stCat": "Kategori", "stIcon": "Ikon", "stDesc": "Beskrivelse", "hgTextsHead": "1. Introduksjon, fanetitler & DSB Egenberedskap i Harstad-guiden", "hgItemsHead": "2. Rediger eller legg til kort i Harstad-guidens seksjoner", "hgSecServ": "🏛️ Offentlige tjenester", "hgSecKids": "🎿 Barn & BUA", "hgSecLeis": "🏖️ Parker & fritid (innebygde)", "hgSecTrans": "🚌 Transport & vinter", "hgBadge": "Merke / kategori", "hgTitle": "Tittel / Navn *", "hgDesc": "Beskrivelse / Notat *", "hgUrl": "Nettadresse / Kart-URL", "hgAddr": "Adresse", "hgPhone": "Telefon", "encTextsHead": "1. Overskrift, introduksjon & ansvarsfraskrivelse i Islamsk leksikon", "encBuiltHead": "2. Rediger eller skjul innebygde artikler i leksikonet (34 artikler)", "encSearchPh": "Søk i leksikonets 34 artikler...", "encQuran": "📖 Koranen (henvisning)", "encHadith": "📜 Autentisk Sunnah (henvisning)", "encSources": "📚 Kilder", "enumHead": "3. E-numre & ingredienser i norske butikker (rediger eller legg til ny)", "enumCode": "Kode / Ingrediens *", "enumStatus": "Status", "enumInfo": "Forklaring *", "stHalal": "✅ Halal", "stCheck": "⚠️ Sjekk kilde", "stAvoid": "⛔ Unngå", "glHead": "Søk og rediger enhver tekst på hele nettstedet (alle seksjoner)", "glSearchPh": "Søk på norsk, engelsk, arabisk osv. (f.eks. Tilbud, Harstad, Zakat, Kontakt, Moské, Bønn)...", "glFilterAll": "Alle seksjoner", "glShowing": "Viser {n} av {t} redigerbare tekster (bruk søk for å filtrere raskt):", "glValLbl": "Tekst på valgt språk", "openFullDeals": "→ Åpne lokale tilbud i Innstillinger", "openHalalSettings": "→ Åpne Halal-butikker i Innstillinger", "catOptAll": "Alle / Portal", "catOptGro": "Dagligvare", "catOptHome": "Hjem & fritid", "catOptTech": "Elektronikk", "loadingEnc": "⏳ Laster data for Islamsk leksikon...", "errLoadEnc": "⚠️ Kunne ikke laste js/encyclopedia-data.js.", "f_d_iconLabel": "Hurtigikon / Menynavn", "f_d_modalTitle": "Vindustittel", "f_d_alertLabel": "Varselmerke for ukens tilbud", "f_d_tabWeekly": "Fane 1 (Ukens kundeaviser)", "f_d_tabLocal": "Fane 2 (Lokale tilbud)", "f_d_weeklyIntro": "Introduksjon for ukens kundeaviser", "f_d_localIntro": "Introduksjon for lokale tilbud", "f_d_empty": "Melding når ingen lokale tilbud finnes", "f_d_openWeeklyBtn": "Knapp for å åpne butikkens tilbud", "f_h_intro": "Toppintroduksjon i Harstad-guiden", "f_h_tServ": "Fane: Offentlige tjenester", "f_h_tKids": "Fane: Barn & BUA", "f_h_tLeisure": "Fane: Parker & fritid", "f_h_tHalal": "Fane: Halal & matbutikker", "f_h_tTrans": "Fane: Transport & vinter", "f_h_lsIntro": "Introduksjon i fritidsfanen", "f_h_halalTip": "Tips nederst i halal-fanen", "f_h_emHead": "Overskrift for nødnumre", "f_h_prepTabLbl": "Fane: DSB Egenberedskap", "f_h_prepTitle": "DSB-kortets overskrift", "f_h_prepSummary": "DSB-kortets sammendrag", "f_h_prepNote": "Merknad om PDF-nedlasting", "f_e_iconLabel": "Meny- / Hurtigikonnavn", "f_e_modalTitle": "Tittel på leksikonvinduet", "f_e_subtitle": "Introduksjonstekst øverst", "f_e_qafTitle": "Overskrift i Qaf AI-boks", "f_e_qafDesc": "Beskrivelse i Qaf AI-boks", "f_e_enumTitle": "Overskrift for E-nummertabell", "f_e_disclaimer": "Faglig merknad nederst", "grp_home": "Forside", "grp_deals": "Tilbud", "grp_prayer": "Bønn", "grp_news": "Nyheter", "grp_pages": "Sider", "grp_donate": "Støtt oss", "grp_fuel": "Drivstoff", "grp_holidays": "Helligdager", "grp_greetings": "Hilsener", "grp_footer": "Bunnmeny", "encAllCats": "Alle", "encClaimLbl": "❓ Spørsmål / påstand", "encQuoteLbl": "💬 Sitat fra lærd / forsker", "stGuides": "🕌 Interaktive guider (Islam, Wudu, Bønn)", "loadingGuides": "⏳ Laster interaktive guider...", "errLoadGuides": "⚠️ Kunne ikke laste js/interactive-guides.js.", "igTextsHead": "✨ Tekster for «Bli kjent med Islam» & guide-overskrifter", "igStepsHead": "💧🕌 Rediger trinn i Wudu (10) & Bønn (12)", "igTabWudu": "💧 Wudu-trinn (10)", "igTabPrayer": "🕌 Bønnetrinn (12)", "igArabicLbl": "Arabisk dhikr / resitasjon", "igTranslitLbl": "Uttale (transkripsjon)", "igMeaningLbl": "Oversettelse / betydning", "igProofLbl": "Bevis (vers / hadith)", "igSourceLbl": "Kilde", "f_ig_hubTitle": "Hub-tittel (banner)", "f_ig_hubSub": "Hub-undertittel", "f_ig_islamHeroTitle": "Islam-guide: Hovedtittel", "f_ig_islamHeroBody": "Islam-guide: Introduksjonstekst", "f_ig_shahadahTitle": "Shahadah-overskrift", "f_ig_shahadahMeaning": "Shahadah-betydning", "f_ig_certTitle": "Sertifikat-boks: Tittel", "f_ig_certBody": "Sertifikat-boks: Tekst", "f_ig_day1Title": "Første dag som muslim: Tittel", "f_ig_qiblaNote": "Qibla-notat (bønneguide)", "stPages": "⚖️ Logo, Personvern, Tjenester & Vedtekter", "stImgLbl": "🖼️ Egendefinert butikkbilde / logo (valgfritt)", "stImgClear": "↺ Standardbilde", "igImgsHead": "🖼️ Bilder & plakater for interaktive guider (valgfritt overstyring)", "igImgWelcome": "Islam-guide: Hovedbilde", "igImgQuran": "Islam-guide: Sertifikatbilde", "igImgWuduP": "Wudu-plakat (overstyrer språkplakat)", "igImgPrayP": "Bønneplakat (overstyrer språkplakat)", "igStepImgLbl": "🖼️ Bilde for dette trinnet (valgfritt – erstatter standardbilde)", "logoHead": "🏛️ Senterets hovedlogo (Toppmeny, bunntekst, utskrift & A4-hefter)", "logoUpload": "➕ Last opp ny logo (PNG / WebP)", "logoReset": "↺ Standardlogo", "privHead": "🔒 Personvernerklæring (GDPR — full tekst)", "privHint": "Du kan skrive vanlig tekst med avsnitt (eller sikker HTML). Oversettes automatisk til alle 9 språk ved lagring.", "jzHead": "🕊️ Gravferd & Janazah — tekster & prosedyrer", "jzStepsLbl": "Steg-for-steg-prosedyrer (rediger tittel og beskrivelse):", "svcHead": "🧾 Veiledningstekster for Zakat, Faste gaver, Kontakt & Medlemskap", "bylHead": "⚖️ Offisielle vedtekter (9 kapitler — kun Super-Admin)", "bylLock": "🔒 Redigering av de juridiske vedtektene er forbeholdt Super-Admin.", "bylChapLbl": "Velg kapittel:", "bylChapTitle": "Kapitteltittel", "bylClauseLbl": "Punkt / paragraf", "loadingMod": "⏳ Laster modulen...", "previewBtn": "👁️ Forhåndsvisning", "exportCmsBtn": "💾 Eksporter CMS-sikkerhetskopi (JSON)", "importCmsBtn": "📥 Importer CMS-sikkerhetskopi", "exportCmsOk": "✅ CMS-sikkerhetskopi (JSON) ble lastet ned!", "importCmsConfirm": "Erstatte alle nåværende CMS-tekster og egendefinerte bilder med denne sikkerhetskopien?", "importCmsOk": "✅ CMS-tilpasninger ble importert og lagret!", "importCmsErr": "⚠️ Ugyldig CMS-sikkerhetskopifil (forventet NKS siteCms JSON)."}, "en": {"tabLbl": "✍️ Universal Site Editor", "head": "✍️ Universal Content & Text Editor (All Sections & 9 Languages)", "intro": "Edit any text, card, store flyer, guide item, or encyclopedia entry across the entire website (Harstad Deals, Harstad Guide, Islamic Encyclopedia, E-numbers, and all page texts). Edits auto-translate to all 9 languages and can be reset to defaults anytime.", "stDeals": "🏷️ Harstad Deals", "stGuide": "🗺️ Harstad Guide (6 Tabs)", "stEnc": "📚 Encyclopedia & E-Numbers", "stGlobal": "📝 All Site Texts (Search)", "autoTrLbl": "🌐 Auto-translate to all 9 languages on save", "saveBtn": "💾 Save Changes", "resetBtn": "↺ Reset Default", "addBtn": "➕ Add New", "editBtn": "✏️ Edit", "delBtn": "🗑️ Delete", "cancelBtn": "Cancel", "visLbl": "Visible", "hidLbl": "Hidden", "customBadge": "✓ Customized", "savedMsg": "✅ Changes saved and applied live!", "resetMsg": "↺ Restored to default text.", "dealsTextsHead": "1. Texts in «Harstad Deals» (Title, Intro Banners, Buttons)", "dealsStoresHead": "2. Weekly Store Flyers in Harstad (Edit Built-in or Add New Store)", "stName": "Store Name *", "stUrl": "Website URL *", "stCat": "Category", "stIcon": "Icon", "stDesc": "Description", "hgTextsHead": "1. Intro, Tab Labels & DSB Emergency Preparedness Texts", "hgItemsHead": "2. Edit, Hide, or Add Cards in Harstad Guide Sections", "hgSecServ": "🏛️ Public Services", "hgSecKids": "🎿 Kids & BUA", "hgSecLeis": "🏖️ Parks & Leisure (Built-in)", "hgSecTrans": "🚌 Transport & Winter", "hgBadge": "Badge / Tag", "hgTitle": "Title / Name *", "hgDesc": "Description / Note *", "hgUrl": "Website / Maps URL", "hgAddr": "Address", "hgPhone": "Phone", "encTextsHead": "1. Encyclopedia Header, Intro & Disclaimer Texts", "encBuiltHead": "2. Edit or Hide Built-in Encyclopedia Entries (34 Entries)", "encSearchPh": "Search 34 encyclopedia entries...", "encQuran": "📖 Quran Reference", "encHadith": "📜 Authentic Sunnah Reference", "encSources": "📚 Scholarly Sources", "enumHead": "3. E-Numbers & Norwegian Supermarket Ingredients (Edit or Add New)", "enumCode": "Code / Ingredient *", "enumStatus": "Status", "enumInfo": "Explanation *", "stHalal": "✅ Halal", "stCheck": "⚠️ Verify Source", "stAvoid": "⛔ Avoid", "glHead": "Search & Edit Any Text Across the Entire Website", "glSearchPh": "Search any word in your language (e.g. Deals, Harstad, Zakat, Contact, Mosque, Prayer)...", "glFilterAll": "All Sections", "glShowing": "Showing {n} of {t} editable texts (type above to filter instantly):", "glValLbl": "Text in current language", "openFullDeals": "→ Manage Local Deals in Settings", "openHalalSettings": "→ Manage Halal Directory in Settings", "catOptAll": "All / Portal", "catOptGro": "Groceries", "catOptHome": "Home & Everyday", "catOptTech": "Electronics", "loadingEnc": "⏳ Loading Islamic Encyclopedia data...", "errLoadEnc": "⚠️ Could not load js/encyclopedia-data.js.", "f_d_iconLabel": "Quick Icon / Nav Label", "f_d_modalTitle": "Modal Title", "f_d_alertLabel": "New Deals Alert Pill", "f_d_tabWeekly": "Tab 1 (Weekly Flyers)", "f_d_tabLocal": "Tab 2 (Local Deals)", "f_d_weeklyIntro": "Weekly Flyers Intro Banner", "f_d_localIntro": "Local Deals Intro Banner", "f_d_empty": "Empty Local Deals Message", "f_d_openWeeklyBtn": "Open Store Button Label", "f_h_intro": "Guide Top Intro Banner", "f_h_tServ": "Tab: Public Services", "f_h_tKids": "Tab: Kids & BUA", "f_h_tLeisure": "Tab: Parks & Leisure", "f_h_tHalal": "Tab: Halal & Groceries", "f_h_tTrans": "Tab: Transport & Winter", "f_h_lsIntro": "Leisure Tab Intro Banner", "f_h_halalTip": "Halal Tab Bottom Tip", "f_h_emHead": "Emergency Numbers Heading", "f_h_prepTabLbl": "Tab: DSB Preparedness", "f_h_prepTitle": "DSB Card Title", "f_h_prepSummary": "DSB Card Summary", "f_h_prepNote": "DSB Download Note", "f_e_iconLabel": "Nav / Quick Icon Label", "f_e_modalTitle": "Encyclopedia Modal Title", "f_e_subtitle": "Top Intro Subtitle", "f_e_qafTitle": "Qaf AI Box Title", "f_e_qafDesc": "Qaf AI Box Description", "f_e_enumTitle": "E-Numbers Table Heading", "f_e_disclaimer": "Bottom Scholarly Disclaimer", "grp_home": "Home", "grp_deals": "Deals", "grp_prayer": "Prayer", "grp_news": "News", "grp_pages": "Pages", "grp_donate": "Donate", "grp_fuel": "Fuel", "grp_holidays": "Holidays", "grp_greetings": "Greetings", "grp_footer": "Footer", "encAllCats": "All", "encClaimLbl": "❓ Claim / Question", "encQuoteLbl": "💬 Scholar Quote", "stGuides": "🕌 Interactive Guides (Islam, Wudu, Prayer)", "loadingGuides": "⏳ Loading Interactive Guides...", "errLoadGuides": "⚠️ Could not load js/interactive-guides.js.", "igTextsHead": "✨ Discover Islam & Interactive Guides Headings", "igStepsHead": "💧🕌 Edit Wudu Steps (10) & Prayer Steps (12)", "igTabWudu": "💧 Wudu Steps (10)", "igTabPrayer": "🕌 Prayer Steps (12)", "igArabicLbl": "Arabic Dhikr / Recitation", "igTranslitLbl": "Transliteration", "igMeaningLbl": "Meaning / Translation", "igProofLbl": "Evidence (Verse / Hadith)", "igSourceLbl": "Source", "f_ig_hubTitle": "Hub Banner Title", "f_ig_hubSub": "Hub Banner Subtitle", "f_ig_islamHeroTitle": "Discover Islam: Hero Title", "f_ig_islamHeroBody": "Discover Islam: Intro Text", "f_ig_shahadahTitle": "Shahadah Box Title", "f_ig_shahadahMeaning": "Shahadah Meaning", "f_ig_certTitle": "Certificate Box Title", "f_ig_certBody": "Certificate Box Text", "f_ig_day1Title": "First Steps as a Muslim: Title", "f_ig_qiblaNote": "Qibla Note (Prayer Guide)", "stPages": "⚖️ Logo, Privacy, Services & Bylaws", "stImgLbl": "🖼️ Custom Store Banner / Logo (optional)", "stImgClear": "↺ Default Image", "igImgsHead": "🖼️ Interactive Guides Photos & Posters (optional overrides)", "igImgWelcome": "Discover Islam: Hero Photo", "igImgQuran": "Discover Islam: Certificate Photo", "igImgWuduP": "Wudu Poster (overrides language poster)", "igImgPrayP": "Prayer Poster (overrides language poster)", "igStepImgLbl": "🖼️ Step Photo (optional — replaces built-in illustration)", "logoHead": "🏛️ Main Center Logo (Header, Footer, Print & A4 Booklets)", "logoUpload": "➕ Upload New Logo (PNG / WebP)", "logoReset": "↺ Default Logo", "privHead": "🔒 GDPR Privacy Policy (Full Text)", "privHint": "Write plain paragraphs (or safe HTML). Automatically translated to all 9 languages when saved.", "jzHead": "🕊️ Janazah & Burial Guide — Texts & Procedural Steps", "jzStepsLbl": "Step-by-step burial procedures (edit title & description):", "svcHead": "🧾 Guidance Texts for Zakat, Recurring Giving, Contact & Membership", "bylHead": "⚖️ Official Bylaws (9 Chapters — Super-Admin Only)", "bylLock": "🔒 Editing the official legal Bylaws is restricted strictly to Super-Admin.", "bylChapLbl": "Select Chapter:", "bylChapTitle": "Chapter Title", "bylClauseLbl": "Clause", "loadingMod": "⏳ Loading module...", "previewBtn": "👁️ Live Preview", "exportCmsBtn": "💾 Export CMS Backup (JSON)", "importCmsBtn": "📥 Import CMS Backup", "exportCmsOk": "✅ CMS JSON backup downloaded!", "importCmsConfirm": "Replace all current CMS text overrides and custom images with this backup file?", "importCmsOk": "✅ CMS customizations imported and saved!", "importCmsErr": "⚠️ Invalid CMS backup file (expected NKS siteCms JSON)."}, "ar": {"tabLbl": "✍️ المحرر الشامل للموقع", "head": "✍️ المحرر الشامل لجميع أقسام ونصوص الموقع (9 لغات)", "intro": "عدّل أي نص أو عنوان أو بطاقة أو متجر أو بند في أي قسم بالموقع (عروض هارستاد، دليل هارستاد بجميع تبويباته الـ 6، الموسوعة الإسلامية بجميع مقالاتها الـ 34 ورموز E-numbers، وكافة نصوص الواجهة) مع ترجمة تلقائية للغات التسع وإمكانية الاستعادة للافتراضي في أي وقت.", "stDeals": "🏷️ عروض هارستاد", "stGuide": "🗺️ دليل هارستاد (6 تبويبات)", "stEnc": "📚 الموسوعة ورموز الأغذية", "stGlobal": "📝 نصوص كافة الأقسام (بحث)", "autoTrLbl": "🌐 ترجمة تلقائية لجميع اللغات الـ 9 عند الحفظ", "saveBtn": "💾 حفظ التعديل", "resetBtn": "↺ استعادة الافتراضي", "addBtn": "➕ إضافة جديد", "editBtn": "✏️ تعديل", "delBtn": "🗑️ حذف", "cancelBtn": "إلغاء", "visLbl": "ظاهر", "hidLbl": "مخفي", "customBadge": "✓ معدَّل", "savedMsg": "✅ تم حفظ التعديل وتطبيقه فوراً على الموقع!", "resetMsg": "↺ تمت استعادة النص الافتراضي بنجاح.", "dealsTextsHead": "1. تعديل نصوص قسم «عروض هارستاد» (العنوان، النصوص التعريفية، الأزرار)", "dealsStoresHead": "2. نشرات ومتاجر الأسبوع في هارستاد (تعديل المتاجر الـ 9 أو إخفاؤها أو إضافة متجر جديد)", "stName": "اسم المتجر *", "stUrl": "رابط صفحة العروض (URL) *", "stCat": "التصنيف", "stIcon": "الأيقونة", "stDesc": "الوصف", "hgTextsHead": "1. تعديل المقدمة وعناوين التبويبات ونصوص دليل الطوارئ (DSB)", "hgItemsHead": "2. تعديل أو إخفاء أو إضافة بطاقات داخل أقسام دليل هارستاد", "hgSecServ": "🏛️ الخدمات العامة", "hgSecKids": "🎿 الأطفال وBUA", "hgSecLeis": "🏖️ الحدائق والترفيه (الأساسية)", "hgSecTrans": "🚌 النقل والشتاء", "hgBadge": "الوسم / التصنيف", "hgTitle": "العنوان / الاسم *", "hgDesc": "الوصف / الملاحظة *", "hgUrl": "الرابط / رابط الخريطة", "hgAddr": "العنوان الجغرافي", "hgPhone": "الهاتف", "encTextsHead": "1. تعديل عناوين ومقدمة وتنبيه الموسوعة الإسلامية", "encBuiltHead": "2. تعديل أو إخفاء المقالات الأساسية في الموسوعة (34 مقالاً موثّقاً)", "encSearchPh": "ابحث في مقالات الموسوعة الـ 34...", "encQuran": "📖 الدليل من القرآن الكريم", "encHadith": "📜 الدليل من السنة الصحيحة", "encSources": "📚 المصادر العلمية", "enumHead": "3. إدارة جدول رموز الإضافات (E-numbers) ومكونات المتاجر النرويجية", "enumCode": "الرمز / المكون *", "enumStatus": "الحكم", "enumInfo": "التوضيح *", "stHalal": "✅ حلال", "stCheck": "⚠️ تحقق من المصدر", "stAvoid": "⛔ يُتجنب", "glHead": "ابحث وعدّل أي نص في أي قسم من أقسام الموقع", "glSearchPh": "ابحث بأي كلمة (مثال: عروض، هارستاد، زكاة، تواصل، مسجد، صلاة، تبرع، تذييل)...", "glFilterAll": "جميع الأقسام", "glShowing": "عرض {n} من أصل {t} نص قابل للتعديل (اكتب في مربع البحث أعلاه للوصول الفوري):", "glValLbl": "النص باللغة الحالية", "openFullDeals": "→ إدارة العروض المحلية المضافة في الإعدادات", "openHalalSettings": "→ إدارة دليل المتاجر الحلال في الإعدادات", "catOptAll": "شامل / منصة عروض", "catOptGro": "سوبرماركت ومواد غذائية", "catOptHome": "المنزل واللوازم", "catOptTech": "إلكترونيات", "loadingEnc": "⏳ جارٍ تحميل بيانات الموسوعة الإسلامية...", "errLoadEnc": "⚠️ تعذّر تحميل ملف الموسوعة js/encyclopedia-data.js.", "f_d_iconLabel": "اسم الأيقونة السريعة / القائمة", "f_d_modalTitle": "عنوان نافذة عروض هارستاد", "f_d_alertLabel": "نص شارة تنبيه العروض الجديدة", "f_d_tabWeekly": "عنوان التبويب 1 (نشرات الأسبوع)", "f_d_tabLocal": "عنوان التبويب 2 (العروض المحلية)", "f_d_weeklyIntro": "نص المقدمة لنشرات الأسبوع", "f_d_localIntro": "نص المقدمة للعروض المحلية", "f_d_empty": "رسالة عدم وجود عروض محلية حالياً", "f_d_openWeeklyBtn": "نص زر فتح عروض المتجر", "f_h_intro": "المقدمة العلوية لدليل هارستاد", "f_h_tServ": "عنوان تبويب: الخدمات العامة", "f_h_tKids": "عنوان تبويب: الأطفال وBUA", "f_h_tLeisure": "عنوان تبويب: الحدائق والترفيه", "f_h_tHalal": "عنوان تبويب: الحلال والمتاجر", "f_h_tTrans": "عنوان تبويب: النقل والشتاء", "f_h_lsIntro": "مقدمة تبويب الحدائق والترفيه", "f_h_halalTip": "الملاحظة السفلية لتبويب الحلال", "f_h_emHead": "عنوان شريط أرقام الطوارئ", "f_h_prepTabLbl": "عنوان تبويب: الاستعداد الذاتي (DSB)", "f_h_prepTitle": "عنوان بطاقة الطوارئ DSB", "f_h_prepSummary": "ملخص بطاقة الطوارئ DSB", "f_h_prepNote": "ملاحظة تنزيل ملف PDF", "f_e_iconLabel": "اسم الأيقونة السريعة / القائمة", "f_e_modalTitle": "عنوان نافذة الموسوعة الإسلامية", "f_e_subtitle": "النص التعريفي العلوي للموسوعة", "f_e_qafTitle": "عنوان صندوق الباحث الذكي Qaf AI", "f_e_qafDesc": "وصف صندوق الباحث الذكي Qaf AI", "f_e_enumTitle": "عنوان جدول رموز الأغذية (E-numbers)", "f_e_disclaimer": "التنبيه العلمي في أسفل الموسوعة", "grp_home": "الرئيسية", "grp_deals": "العروض", "grp_prayer": "الصلاة", "grp_news": "الأخبار", "grp_pages": "الصفحات", "grp_donate": "التبرع", "grp_fuel": "الوقود", "grp_holidays": "العطلات", "grp_greetings": "المناسبات", "grp_footer": "التذييل", "encAllCats": "الكل", "encClaimLbl": "❓ السؤال / الإشكال / الحقيقة", "encQuoteLbl": "💬 اقتباس العالم الموثّق", "stGuides": "🕌 الأدلة التفاعلية (الإسلام، الوضوء، الصلاة)", "loadingGuides": "⏳ جارٍ تحميل الأدلة التفاعلية...", "errLoadGuides": "⚠️ تعذّر تحميل ملف الأدلة التفاعلية js/interactive-guides.js.", "igTextsHead": "✨ نصوص دليل «تعرّف على الإسلام» وعناوين الأدلة", "igStepsHead": "💧🕌 تعديل خطوات الوضوء (10) والصلاة (12)", "igTabWudu": "💧 خطوات الوضوء (10)", "igTabPrayer": "🕌 خطوات الصلاة (12)", "igArabicLbl": "الذكر / الدعاء بالعربية", "igTranslitLbl": "النطق الصوتي اللاتيني", "igMeaningLbl": "معنى الذكر بلغة العرض", "igProofLbl": "الدليل (آية / حديث)", "igSourceLbl": "المصدر", "f_ig_hubTitle": "عنوان شريط الأدلة التفاعلية", "f_ig_hubSub": "الوصف المختصر للأدلة", "f_ig_islamHeroTitle": "دليل الإسلام: العنوان الرئيسي", "f_ig_islamHeroBody": "دليل الإسلام: النص التعريفي", "f_ig_shahadahTitle": "عنوان صندوق الشهادتين", "f_ig_shahadahMeaning": "معنى الشهادتين", "f_ig_certTitle": "عنوان بطاقة شهادة الإسلام", "f_ig_certBody": "نص بطاقة شهادة الإسلام", "f_ig_day1Title": "عنوان خطواتك الأولى بعد الإسلام", "f_ig_qiblaNote": "ملاحظة القبلة (دليل الصلاة)", "stPages": "⚖️ الشعار، الخصوصية، الخدمات والنظام الأساسي", "stImgLbl": "🖼️ صورة / شعار مخصّص للمتجر (اختياري)", "stImgClear": "↺ الصورة الافتراضية", "igImgsHead": "🖼️ صور وبوسترات الأدلة التفاعلية (اختياري لتبديل الصور الافتراضية)", "igImgWelcome": "دليل الإسلام: الصورة الرئيسية", "igImgQuran": "دليل الإسلام: صورة بطاقة الشهادة", "igImgWuduP": "بوستر الوضوء المخصّص", "igImgPrayP": "بوستر الصلاة المخصّص", "igStepImgLbl": "🖼️ صورة هذه الخطوة (اختياري — تستبدل الصورة الافتراضية)", "logoHead": "🏛️ شعار المركز الرئيسي (الترويسة، التذييل، الطباعة والكتيبات A4)", "logoUpload": "➕ رفع شعار جديد (PNG / WebP)", "logoReset": "↺ الشعار الافتراضي", "privHead": "🔒 سياسة الخصوصية (GDPR — النص الكامل)", "privHint": "يمكنك كتابة فقرات نصية عادية أو HTML آمن؛ يُترجم تلقائياً للغات التسع عند الحفظ.", "jzHead": "🕊️ دليل الجنازة والدفن — النصوص والخطوات الإجرائية", "jzStepsLbl": "الخطوات الإجرائية خطوة بخطوة (تعديل العنوان والشرح):", "svcHead": "🧾 النصوص الإرشادية للزكاة والتبرع الشهري والتواصل والعضوية", "bylHead": "⚖️ النظام الأساسي الرسمي (9 فصول — للسوبر أدمن فقط)", "bylLock": "🔒 تعديل مواد النظام الأساسي القانوني مقتصر حصراً على المدير الأعلى (Super-Admin).", "bylChapLbl": "اختر الفصل:", "bylChapTitle": "عنوان الفصل", "bylClauseLbl": "البند / المادة", "loadingMod": "⏳ جارٍ تحميل الوحدة...", "previewBtn": "👁️ معاينة فورية", "exportCmsBtn": "💾 تصدير نسخة تخصيصات CMS (JSON)", "importCmsBtn": "📥 استيراد نسخة CMS", "exportCmsOk": "✅ تم تحميل ملف النسخة الاحتياطية لتخصيصات CMS بنجاح!", "importCmsConfirm": "هل تريد استبدال جميع تخصيصات النصوص والصور الحالية في CMS بهذه النسخة الاحتياطية؟", "importCmsOk": "✅ تم استيراد تخصيصات CMS وحفظها بنجاح!", "importCmsErr": "⚠️ ملف النسخة الاحتياطية غير صالح (يُتوقَّع ملف NKS siteCms بصيغة JSON)."}, "so": {"tabLbl": "✍️ Tafatiraha Guud", "head": "✍️ Tafatiraha Guud ee Qoraallada & Qaybaha (9 Luqadood)", "intro": "Wax ka beddel qoraal kasta, dukaan, hagaha Harstad, Qaamuuska Islaamka (34 qodob), E-numbers iyo dhammaan bogagga webka adigoo heli kara tarjumaad toos ah.", "stDeals": "🏷️ Qiimo-dhimista Harstad", "stGuide": "🗺️ Hagaha Harstad (6 Qayb)", "stEnc": "📚 Qaamuuska & E-Numbers", "stGlobal": "📝 Dhammaan Qoraallada", "autoTrLbl": "🌐 U turjun dhammaan 9-ka luqadood markii la kaydiyo", "saveBtn": "💾 Kaydi", "resetBtn": "↺ Ku celi asalka", "addBtn": "➕ Ku dar cusub", "editBtn": "✏️ Wax ka beddel", "delBtn": "🗑️ Tirtir", "cancelBtn": "Jooji", "visLbl": "Muuqda", "hidLbl": "Qarsoon", "customBadge": "✓ La beddelay", "savedMsg": "✅ Isbeddelka waa la kaydiyay!", "resetMsg": "↺ Waxaa lagu celiyay qoraalkii asalka ahaa.", "dealsTextsHead": "1. Qoraallada «Qiimo-dhimista Harstad»", "dealsStoresHead": "2. Dukaamada Toddobaadlaha ah ee Harstad", "stName": "Magaca Dukaanka *", "stUrl": "URL *", "stCat": "Qaybta", "stIcon": "Astaanta", "stDesc": "Faahfaahin", "hgTextsHead": "1. Hordhaca, Cinwaannada & DSB ee Hagaha Harstad", "hgItemsHead": "2. Wax ka beddel ama ku dar kaararka Hagaha Harstad", "hgSecServ": "🏛️ Adeegyada Guud", "hgSecKids": "🎿 Carruurta & BUA", "hgSecLeis": "🏖️ Beerta & Nasashada", "hgSecTrans": "🚌 Gaadiidka & Jiilaalka", "hgBadge": "Calaamad", "hgTitle": "Cinwaan / Magac *", "hgDesc": "Faahfaahin *", "hgUrl": "URL / Khariidad", "hgAddr": "Cinwaan", "hgPhone": "Telefoon", "encTextsHead": "1. Qoraallada Qaamuuska Islaamka", "encBuiltHead": "2. Wax ka beddel ama qari 34-ka qodob ee Qaamuuska", "encSearchPh": "Raadi 34-ka qodob...", "encQuran": "📖 Qur'aanka", "encHadith": "📜 Sunnada Saxiixa", "encSources": "📚 Ilaha", "enumHead": "3. Shaxda E-Numbers & Walxaha Cuntada", "enumCode": "Koodh / Walax *", "enumStatus": "Xaaladda", "enumInfo": "Sharaxaad *", "stHalal": "✅ Xalaal", "stCheck": "⚠️ Hubi", "stAvoid": "⛔ Ka Fogow", "glHead": "Raadi oo wax ka beddel qoraal kasta oo webka ku jira", "glSearchPh": "Raadi eray kasta (Harstad, Zakat, Salaad, Xiriir)...", "glFilterAll": "Dhammaan", "glShowing": "Muujinaya {n} / {t} qoraal:", "glValLbl": "Qoraalka luqadda hadda", "openFullDeals": "→ Maamul Qiimo-dhimista Maxalliga", "openHalalSettings": "→ Maamul Dukaamada Xalaasha", "catOptAll": "Dhammaan / Xarun", "catOptGro": "Raashinka", "catOptHome": "Guriga & Maalinlaha", "catOptTech": "Elektroonigga", "loadingEnc": "⏳ Soo dejinaya xogta Qaamuuska...", "errLoadEnc": "⚠️ Lama soo dejin karin js/encyclopedia-data.js.", "f_d_iconLabel": "Magaca Astaanta", "f_d_modalTitle": "Cinwaanka Daaqadda", "f_d_alertLabel": "Ogeysiiska Qiimo-dhimiska", "f_d_tabWeekly": "Qaybta 1 (Toddobaadlaha)", "f_d_tabLocal": "Qaybta 2 (Maxalliga)", "f_d_weeklyIntro": "Hordhaca Toddobaadlaha", "f_d_localIntro": "Hordhaca Maxalliga", "f_d_empty": "Fariinta marka qiimo-dhimis la waayo", "f_d_openWeeklyBtn": "Badhanka furista dukaanka", "f_h_intro": "Hordhaca Hagaha Harstad", "f_h_tServ": "Qaybta: Adeegyada Guud", "f_h_tKids": "Qaybta: Carruurta & BUA", "f_h_tLeisure": "Qaybta: Beerta & Nasashada", "f_h_tHalal": "Qaybta: Xalaal & Dukaamada", "f_h_tTrans": "Qaybta: Gaadiidka & Jiilaalka", "f_h_lsIntro": "Hordhaca Nasashada", "f_h_halalTip": "Talo hoose oo Xalaal ah", "f_h_emHead": "Cinwaanka Lambarada Degdegga", "f_h_prepTabLbl": "Qaybta: U-diyaargarowga DSB", "f_h_prepTitle": "Cinwaanka Kaarka DSB", "f_h_prepSummary": "Soo koobidda DSB", "f_h_prepNote": "Fiiro gaar ah PDF", "f_e_iconLabel": "Magaca Astaanta", "f_e_modalTitle": "Cinwaanka Qaamuuska", "f_e_subtitle": "Hordhaca Sare", "f_e_qafTitle": "Cinwaanka Qaf AI", "f_e_qafDesc": "Faahfaahinta Qaf AI", "f_e_enumTitle": "Cinwaanka Shaxda E-Numbers", "f_e_disclaimer": "Ogeysiiska Hoose", "grp_home": "Bogga Hore", "grp_deals": "Qiimo-dhimis", "grp_prayer": "Salaad", "grp_news": "Warar", "grp_pages": "Bogag", "grp_donate": "Tabaruc", "grp_fuel": "Shidaal", "grp_holidays": "Fasaxyo", "grp_greetings": "Hambalyo", "grp_footer": "Hoose", "encAllCats": "Dhammaan", "encClaimLbl": "❓ Su'aal / Xaqiiqo", "encQuoteLbl": "💬 Hadalka Caalimka", "stGuides": "🕌 Hagayaasha (Islaam, Weeso, Salaad)", "loadingGuides": "⏳ Soo dejinaya hagayaasha...", "errLoadGuides": "⚠️ Lama soo dejin karin js/interactive-guides.js.", "igTextsHead": "✨ Qoraallada «Baro Islaamka» iyo Ciwaannada", "igStepsHead": "💧🕌 Wax ka beddel Tallaabooyinka Weesada (10) & Salaadda (12)", "igTabWudu": "💧 Tallaabooyinka Weesada (10)", "igTabPrayer": "🕌 Tallaabooyinka Salaadda (12)", "igArabicLbl": "Dikriga Carabiga", "igTranslitLbl": "Ku-dhawaaqista", "igMeaningLbl": "Macnaha", "igProofLbl": "Daliilka", "igSourceLbl": "Isha", "f_ig_hubTitle": "Ciwaanka guud", "f_ig_hubSub": "Faahfaahinta guud", "f_ig_islamHeroTitle": "Baro Islaamka: Ciwaan", "f_ig_islamHeroBody": "Baro Islaamka: Qoraal", "f_ig_shahadahTitle": "Ciwaanka Shahaadada", "f_ig_shahadahMeaning": "Macnaha Shahaadada", "f_ig_certTitle": "Ciwaanka Shahaadada Xarunta", "f_ig_certBody": "Qoraalka Shahaadada", "f_ig_day1Title": "Tallaabooyinka u horreeya", "f_ig_qiblaNote": "Xusuusinta Qiblada", "stPages": "⚖️ Astaanta, Asturnaanta, Adeegyada & Xeerka", "stImgLbl": "🖼️ Sawirka / Astaanta dukaanka (ikhtiyaari)", "stImgClear": "↺ Sawirka asalka", "igImgsHead": "🖼️ Sawirrada & Boodhadhka Hagayaasha (ikhtiyaari)", "igImgWelcome": "Baro Islaamka: Sawirka weyn", "igImgQuran": "Baro Islaamka: Sawirka shahaadada", "igImgWuduP": "Boodhka Weesada", "igImgPrayP": "Boodhka Salaadda", "igStepImgLbl": "🖼️ Sawirka tallaabadan (ikhtiyaari)", "logoHead": "🏛️ Astaanta Guud ee Xarunta (Kor, Hoos & Daabacaadda)", "logoUpload": "➕ Soo geli astaan cusub (PNG / WebP)", "logoReset": "↺ Astaanta asalka", "privHead": "🔒 Siyaasadda Asturnaanta (GDPR)", "privHint": "Qor qoraal caadi ah ama HTML ammaan ah; si toos ah ayaa loogu turjumayaa 9 luqadood.", "jzHead": "🕊️ Hagaha Janaasada — Qoraallada & Tallaabooyinka", "jzStepsLbl": "Tallaabooyinka janaasada:", "svcHead": "🧾 Qoraallada Zakaada, Deeqaha, Xiriirka & Xubinnimada", "bylHead": "⚖️ Xeer-hoosaadka Rasmiga ah (Super-Admin kaliya)", "bylLock": "🔒 Wax ka beddelka xeer-hoosaadka waxaa iska leh Super-Admin oo keliya.", "bylChapLbl": "Dooro cutubka:", "bylChapTitle": "Ciwaanka cutubka", "bylClauseLbl": "Qodobka", "loadingMod": "⏳ Soo dejinaya...", "previewBtn": "👁️ Eegid toos ah", "exportCmsBtn": "💾 Dhoofi kaydka CMS (JSON)", "importCmsBtn": "📥 Soo geli kaydka CMS", "exportCmsOk": "✅ Kaydka CMS (JSON) waa la soo dejiyay!", "importCmsConfirm": "Ma ku beddeshaa dhammaan wax-ka-beddelka CMS faylkan kaydka ah?", "importCmsOk": "✅ Wax-ka-beddelka CMS waa la soo geliyay waana la kaydiyay!", "importCmsErr": "⚠️ Faylka kaydka CMS ma saxna (JSON)."}, "tr": {"tabLbl": "✍️ Genel İçerik Editörü", "head": "✍️ Evrensel Site İçerik ve Metin Editörü (Tüm Bölümler & 9 Dil)", "intro": "Sitedeki herhangi bir metni, kartı, Harstad Fırsatlarını, Harstad Rehberini (6 sekme), İslam Ansiklopedisinin 34 maddesini ve E-kodlarını düzenleyin; 9 dile otomatik çevrilir ve istenildiğinde varsayılana sıfırlanır.", "stDeals": "🏷️ Harstad Fırsatları", "stGuide": "🗺️ Harstad Rehberi (6 Sekme)", "stEnc": "📚 Ansiklopedi & E-Kodları", "stGlobal": "📝 Tüm Site Metinleri", "autoTrLbl": "🌐 Kaydederken tüm 9 dile otomatik çevir", "saveBtn": "💾 Kaydet", "resetBtn": "↺ Varsayılana Sıfırla", "addBtn": "➕ Yeni Ekle", "editBtn": "✏️ Düzenle", "delBtn": "🗑️ Sil", "cancelBtn": "İptal", "visLbl": "Görünür", "hidLbl": "Gizli", "customBadge": "✓ Özelleştirildi", "savedMsg": "✅ Değişiklikler kaydedildi ve canlı uygulandı!", "resetMsg": "↺ Varsayılan metne geri döndürüldü.", "dealsTextsHead": "1. «Harstad Fırsatları» Bölüm Metinleri", "dealsStoresHead": "2. Harstad Haftalık Mağaza Katalogları (Düzenle / Gizle / Yeni Ekle)", "stName": "Mağaza Adı *", "stUrl": "URL *", "stCat": "Kategori", "stIcon": "İkon", "stDesc": "Açıklama", "hgTextsHead": "1. Harstad Rehberi Giriş, Sekme Başlıkları & DSB Acil Durum Metinleri", "hgItemsHead": "2. Harstad Rehberi Kartlarını Düzenle veya Yeni Ekle", "hgSecServ": "🏛️ Kamu Hizmetleri", "hgSecKids": "🎿 Çocuk & BUA", "hgSecLeis": "🏖️ Park & Dinlenme", "hgSecTrans": "🚌 Ulaşım & Kış", "hgBadge": "Etiket", "hgTitle": "Başlık / Ad *", "hgDesc": "Açıklama *", "hgUrl": "Web / Harita URL", "hgAddr": "Adres", "hgPhone": "Telefon", "encTextsHead": "1. İslam Ansiklopedisi Başlık, Giriş ve Uyarı Metinleri", "encBuiltHead": "2. Ansiklopedideki 34 Maddeyi Düzenle veya Gizle", "encSearchPh": "34 madde içinde ara...", "encQuran": "📖 Kur'an Delili", "encHadith": "📜 Sahih Sünnet Delili", "encSources": "📚 Kaynaklar", "enumHead": "3. E-Kodları & Market İçerikleri Yönetimi", "enumCode": "Kod / İçerik *", "enumStatus": "Durum", "enumInfo": "Açıklama *", "stHalal": "✅ Helal", "stCheck": "⚠️ Kontrol Et", "stAvoid": "⛔ Kaçın", "glHead": "Tüm Sitedeki Herhangi Bir Metni Ara ve Düzenle", "glSearchPh": "Kelime ara (Fırsat, Harstad, Zekât, İletişim, Cami, Namaz)...", "glFilterAll": "Tüm Bölümler", "glShowing": "Gösterilen: {n} / {t} düzenlenebilir metin:", "glValLbl": "Seçili dildeki metin", "openFullDeals": "→ Ayarlar'da Yerel Fırsatları Yönet", "openHalalSettings": "→ Ayarlar'da Helal Marketleri Yönet", "catOptAll": "Tümü / Portal", "catOptGro": "Market / Gıda", "catOptHome": "Ev & Yaşam", "catOptTech": "Elektronik", "loadingEnc": "⏳ İslam Ansiklopedisi verileri yükleniyor...", "errLoadEnc": "⚠️ js/encyclopedia-data.js yüklenemedi.", "f_d_iconLabel": "Hızlı İkon / Menü Adı", "f_d_modalTitle": "Pencere Başlığı", "f_d_alertLabel": "Yeni Fırsat Bildirim Rozeti", "f_d_tabWeekly": "Sekme 1 (Haftalık Kataloglar)", "f_d_tabLocal": "Sekme 2 (Yerel Fırsatlar)", "f_d_weeklyIntro": "Haftalık Kataloglar Giriş Metni", "f_d_localIntro": "Yerel Fırsatlar Giriş Metni", "f_d_empty": "Yerel Fırsat Yok Mesajı", "f_d_openWeeklyBtn": "Mağaza Fırsatını Aç Düğmesi", "f_h_intro": "Harstad Rehberi Üst Giriş", "f_h_tServ": "Sekme: Kamu Hizmetleri", "f_h_tKids": "Sekme: Çocuk & BUA", "f_h_tLeisure": "Sekme: Park & Dinlenme", "f_h_tHalal": "Sekme: Helal & Marketler", "f_h_tTrans": "Sekme: Ulaşım & Kış", "f_h_lsIntro": "Dinlenme Sekmesi Giriş Metni", "f_h_halalTip": "Helal Sekmesi Alt İpucu", "f_h_emHead": "Acil Numaralar Başlığı", "f_h_prepTabLbl": "Sekme: DSB Acil Hazırlık", "f_h_prepTitle": "DSB Kart Başlığı", "f_h_prepSummary": "DSB Kart Özeti", "f_h_prepNote": "PDF İndirme Notu", "f_e_iconLabel": "Menü / Hızlı İkon Adı", "f_e_modalTitle": "Ansiklopedi Pencere Başlığı", "f_e_subtitle": "Üst Tanıtım Alt Başlığı", "f_e_qafTitle": "Qaf AI Kutu Başlığı", "f_e_qafDesc": "Qaf AI Kutu Açıklaması", "f_e_enumTitle": "E-Kodları Tablo Başlığı", "f_e_disclaimer": "Alt Bilimsel Uyarı Metni", "grp_home": "Ana Sayfa", "grp_deals": "Fırsatlar", "grp_prayer": "Namaz", "grp_news": "Haberler", "grp_pages": "Sayfalar", "grp_donate": "Bağış", "grp_fuel": "Akaryakıt", "grp_holidays": "Tatiller", "grp_greetings": "Tebrikler", "grp_footer": "Alt Bilgi", "encAllCats": "Tümü", "encClaimLbl": "❓ Soru / İddia", "encQuoteLbl": "💬 Âlim Sözü", "stGuides": "🕌 Etkileşimli Rehberler (İslam, Abdest, Namaz)", "loadingGuides": "⏳ Etkileşimli rehberler yükleniyor...", "errLoadGuides": "⚠️ js/interactive-guides.js yüklenemedi.", "igTextsHead": "✨ «İslam'ı Tanı» Metinleri ve Rehber Başlıkları", "igStepsHead": "💧🕌 Abdest (10) ve Namaz (12) Adımlarını Düzenle", "igTabWudu": "💧 Abdest Adımları (10)", "igTabPrayer": "🕌 Namaz Adımları (12)", "igArabicLbl": "Arapça Zikir / Dua", "igTranslitLbl": "Okunuş (Transkripsiyon)", "igMeaningLbl": "Anlam / Çeviri", "igProofLbl": "Delil (Ayet / Hadis)", "igSourceLbl": "Kaynak", "f_ig_hubTitle": "Rehberler Ana Başlığı", "f_ig_hubSub": "Rehberler Alt Başlığı", "f_ig_islamHeroTitle": "İslam Rehberi: Ana Başlık", "f_ig_islamHeroBody": "İslam Rehberi: Giriş Metni", "f_ig_shahadahTitle": "Kelime-i Şehadet Başlığı", "f_ig_shahadahMeaning": "Kelime-i Şehadet Anlamı", "f_ig_certTitle": "İhtida Belgesi Başlığı", "f_ig_certBody": "İhtida Belgesi Metni", "f_ig_day1Title": "İlk Adımlar Başlığı", "f_ig_qiblaNote": "Kıble Notu (Namaz Rehberi)", "stPages": "⚖️ Logo, Gizlilik, Hizmetler & Tüzük", "stImgLbl": "🖼️ Özel Mağaza Görseli / Logosu (isteğe bağlı)", "stImgClear": "↺ Varsayılan Görsel", "igImgsHead": "🖼️ Etkileşimli Rehber Görselleri ve Posterleri", "igImgWelcome": "İslam Rehberi: Ana Görsel", "igImgQuran": "İslam Rehberi: Belge Görseli", "igImgWuduP": "Abdest Posteri", "igImgPrayP": "Namaz Posteri", "igStepImgLbl": "🖼️ Bu Adımın Görseli (isteğe bağlı)", "logoHead": "🏛️ Ana Merkez Logosu (Üst Menü, Alt Bilgi & A4 Baskı)", "logoUpload": "➕ Yeni Logo Yükle (PNG / WebP)", "logoReset": "↺ Varsayılan Logo", "privHead": "🔒 Gizlilik Politikası (GDPR — Tam Metin)", "privHint": "Düz paragraflar veya güvenli HTML yazabilirsiniz; kaydedildiğinde 9 dile otomatik çevrilir.", "jzHead": "🕊️ Cenaze Rehberi — Metinler ve İşlem Adımları", "jzStepsLbl": "Adım adım cenaze işlemleri:", "svcHead": "🧾 Zekat, Düzenli Bağış, İletişim ve Üyelik Metinleri", "bylHead": "⚖️ Resmi Tüzük (9 Bölüm — Yalnızca Süper Yönetici)", "bylLock": "🔒 Resmi tüzük maddelerini düzenlemek yalnızca Süper Yönetici yetkisindedir.", "bylChapLbl": "Bölüm seçin:", "bylChapTitle": "Bölüm Başlığı", "bylClauseLbl": "Madde", "loadingMod": "⏳ Modül yükleniyor...", "previewBtn": "👁️ Anlık Önizleme", "exportCmsBtn": "💾 CMS Yedeğini Dışa Aktar (JSON)", "importCmsBtn": "📥 CMS Yedeği İçe Aktar", "exportCmsOk": "✅ CMS JSON yedeği indirildi!", "importCmsConfirm": "Mevcut tüm CMS metin ve görsel özelleştirmeleri bu yedekle değiştirilsin mi?", "importCmsOk": "✅ CMS özelleştirmeleri içe aktarıldı ve kaydedildi!", "importCmsErr": "⚠️ Geçersiz CMS yedek dosyası (NKS siteCms JSON bekleniyor)."}, "ku": {"tabLbl": "✍️ Edîtorê Giştî yê Malperê", "head": "✍️ Edîtorê Giştî yê Hemû Beş û Nivîsan (9 Ziman)", "intro": "Her nivîs, qert, Daxistinên Harstad, Rêbera Harstad (6 beş), Ansîklopediya Îslamî (34 mijar) û E-numbers biguherîne bi wergera xweber ji bo 9 zimanan.", "stDeals": "🏷️ Daxistinên Harstad", "stGuide": "🗺️ Rêbera Harstad (6 Beş)", "stEnc": "📚 Ansîklopedî & E-Numbers", "stGlobal": "📝 Hemû Nivîsên Malperê", "autoTrLbl": "🌐 Dema tomarkirinê ji bo 9 zimanan bixweber wergerîne", "saveBtn": "💾 Tomar bike", "resetBtn": "↺ Vegere ya Bingehîn", "addBtn": "➕ Nû Zêde bike", "editBtn": "✏️ Biguherîne", "delBtn": "🗑️ Jê bibe", "cancelBtn": "Betal bike", "visLbl": "Xuya", "hidLbl": "Veşartî", "customBadge": "✓ Guhertî", "savedMsg": "✅ Guhertin hatin tomarkirin!", "resetMsg": "↺ Vegeriya nivîsa bingehîn.", "dealsTextsHead": "1. Nivîsên Beşa «Daxistinên Harstad»", "dealsStoresHead": "2. Firoşgehên Heftane yên Harstad", "stName": "Navê Firoşgehê *", "stUrl": "URL *", "stCat": "Beş", "stIcon": "Îkon", "stDesc": "Şîrove", "hgTextsHead": "1. Pêşgotin, Sernav û Nivîsên DSB yên Rêbera Harstad", "hgItemsHead": "2. Qertên Rêbera Harstad Biguherîne an Zêde bike", "hgSecServ": "🏛️ Xizmetên Giştî", "hgSecKids": "🎿 Zarok & BUA", "hgSecLeis": "🏖️ Park & Dema Vala", "hgSecTrans": "🚌 Veguhastin & Zivistan", "hgBadge": "Nîşan", "hgTitle": "Sernav / Nav *", "hgDesc": "Şîrove *", "hgUrl": "URL / Nexşe", "hgAddr": "Navnîşan", "hgPhone": "Telefon", "encTextsHead": "1. Nivîsên Ansîklopediya Îslamî", "encBuiltHead": "2. 34 Mijarên Ansîklopediyê Biguherîne an Veşêre", "encSearchPh": "Li 34 mijaran bigere...", "encQuran": "📖 Delîl ji Quranê", "encHadith": "📜 Delîl ji Sunnetê", "encSources": "📚 Çavkanî", "enumHead": "3. Rêvebirina E-Numbers & Pêkhateyan", "enumCode": "Kod / Pêkhate *", "enumStatus": "Rewş", "enumInfo": "Şîrove *", "stHalal": "✅ Helal", "stCheck": "⚠️ Kontrol bike", "stAvoid": "⛔ Xwe jê dûr bixe", "glHead": "Li Her Nivîsekê di Malperê de Bigere û Biguherîne", "glSearchPh": "Peyvekê binivîse (Harstad, Zekat, Nimêj, Têkilî)...", "glFilterAll": "Hemû Beş", "glShowing": "Nîşandayîn: {n} / {t} nivîs:", "glValLbl": "Nivîsa bi zimanê niha", "openFullDeals": "→ Daxistinên Herêmî di Mîhengan de", "openHalalSettings": "→ Firoşgehên Helal di Mîhengan de", "catOptAll": "Hemû / Portal", "catOptGro": "Market / Xwarin", "catOptHome": "Mal û Jiyan", "catOptTech": "Elektronîk", "loadingEnc": "⏳ Daneyên Ansîklopediyê tên barkirin...", "errLoadEnc": "⚠️ Pelê js/encyclopedia-data.js nehat barkirin.", "f_d_iconLabel": "Navê Îkonê / Menuyê", "f_d_modalTitle": "Sernavê Paceyê", "f_d_alertLabel": "Nîşana Daxistinên Nû", "f_d_tabWeekly": "Beşa 1 (Katalogên Heftane)", "f_d_tabLocal": "Beşa 2 (Daxistinên Herêmî)", "f_d_weeklyIntro": "Pêşgotina Katalogên Heftane", "f_d_localIntro": "Pêşgotina Daxistinên Herêmî", "f_d_empty": "Peyama Dema Daxistin Tune Be", "f_d_openWeeklyBtn": "Bişkoka Vekirina Firoşgehê", "f_h_intro": "Pêşgotina Rêbera Harstad", "f_h_tServ": "Beş: Xizmetên Giştî", "f_h_tKids": "Beş: Zarok & BUA", "f_h_tLeisure": "Beş: Park & Dema Vala", "f_h_tHalal": "Beş: Helal & Market", "f_h_tTrans": "Beş: Veguhastin & Zivistan", "f_h_lsIntro": "Pêşgotina Park & Dema Vala", "f_h_halalTip": "Şîreta Jêrîn a Beşa Helal", "f_h_emHead": "Sernavê Hejmarên Lezgîn", "f_h_prepTabLbl": "Beş: Amadekariya DSB", "f_h_prepTitle": "Sernavê Qerta DSB", "f_h_prepSummary": "Kurteya Qerta DSB", "f_h_prepNote": "Nîşeya Daxistina PDF", "f_e_iconLabel": "Navê Îkonê / Menuyê", "f_e_modalTitle": "Sernavê Ansîklopediyê", "f_e_subtitle": "Pêşgotina Jorîn", "f_e_qafTitle": "Sernavê Qutiya Qaf AI", "f_e_qafDesc": "Şîroveya Qutiya Qaf AI", "f_e_enumTitle": "Sernavê Tabloya E-Numbers", "f_e_disclaimer": "Hişyariya Zanistî ya Jêrîn", "grp_home": "Sereke", "grp_deals": "Daxistin", "grp_prayer": "Nimêj", "grp_news": "Nûçe", "grp_pages": "Rûpel", "grp_donate": "Bexş", "grp_fuel": "Şewat", "grp_holidays": "Betlane", "grp_greetings": "Pîrozbahî", "grp_footer": "Jêrîn", "encAllCats": "Hemû", "encClaimLbl": "❓ Pirs / Îdia", "encQuoteLbl": "💬 Gotina Zanyarî", "stGuides": "🕌 Rêberên Înteraktîf (Îslam, Destnimêj, Nimêj)", "loadingGuides": "⏳ Rêberên înteraktîf tên barkirin...", "errLoadGuides": "⚠️ Pelê js/interactive-guides.js nehat barkirin.", "igTextsHead": "✨ Nivîsên «Îslamê Nas Bike» û Sernavên Rêberan", "igStepsHead": "💧🕌 Gavên Destnimêjê (10) û Nimêjê (12) Biguherîne", "igTabWudu": "💧 Gavên Destnimêjê (10)", "igTabPrayer": "🕌 Gavên Nimêjê (12)", "igArabicLbl": "Zikrê Erebî", "igTranslitLbl": "Xwendina dengî", "igMeaningLbl": "Wate / Werger", "igProofLbl": "Delîl (Ayet / Hedîs)", "igSourceLbl": "Çavkanî", "f_ig_hubTitle": "Sernavê sereke", "f_ig_hubSub": "Binsernav", "f_ig_islamHeroTitle": "Rêbera Îslamê: Sernav", "f_ig_islamHeroBody": "Rêbera Îslamê: Nivîs", "f_ig_shahadahTitle": "Sernavê Şehadetê", "f_ig_shahadahMeaning": "Wateya Şehadetê", "f_ig_certTitle": "Sernavê Belgeyê", "f_ig_certBody": "Nivîsa Belgeyê", "f_ig_day1Title": "Gavên pêşîn", "f_ig_qiblaNote": "Têbîniya Qibleyê", "stPages": "⚖️ Logo, Nepenî, Xizmet & Rêzikname", "stImgLbl": "🖼️ Wêneyê / Logoya firoşgehê (bijarte)", "stImgClear": "↺ Wêneyê destpêkê", "igImgsHead": "🖼️ Wêne û Posterên Rêberên Înteraktîf", "igImgWelcome": "Rêbera Îslamê: Wêneyê sereke", "igImgQuran": "Rêbera Îslamê: Wêneyê belgeyê", "igImgWuduP": "Postera Destnimêjê", "igImgPrayP": "Postera Nimêjê", "igStepImgLbl": "🖼️ Wêneyê vê gavê (bijarte)", "logoHead": "🏛️ Logoya Sereke ya Navendê (Jor, Jêr & Çapkirin)", "logoUpload": "➕ Logoya Nû Bar bike (PNG / WebP)", "logoReset": "↺ Logoya Destpêkê", "privHead": "🔒 Siyaseta Nepenîtiyê (GDPR)", "privHint": "Hûn dikarin nivîsa sade an HTML binivîsin; bixweber bo 9 zimanan tê wergerandin.", "jzHead": "🕊️ Rêbera Cenazeyê — Nivîs û Gav", "jzStepsLbl": "Gavên cenazeyê:", "svcHead": "🧾 Nivîsên Zekat, Bexş, Têkilî û Endamtiyê", "bylHead": "⚖️ Rêziknameya Fermî (9 Beş — Tenê Super-Admin)", "bylLock": "🔒 Guherandina rêziknameya fermî tenê ji bo Super-Admin vekirî ye.", "bylChapLbl": "Beşek hilbijêre:", "bylChapTitle": "Sernavê Beşê", "bylClauseLbl": "Madde", "loadingMod": "⏳ Modul tê barkirin...", "previewBtn": "👁️ Pêşdîtina Zindî", "exportCmsBtn": "💾 Paşvekişandina CMS (JSON)", "importCmsBtn": "📥 Anîna Paşvekişandina CMS", "exportCmsOk": "✅ Pelê paşvekişandina CMS (JSON) hat daxistin!", "importCmsConfirm": "Hemû guherandinên CMS yên niha bi vê pelê werin guhertin?", "importCmsOk": "✅ Guherandinên CMS hatin anîn û tomarkirin!", "importCmsErr": "⚠️ Pelê paşvekişandina CMS ne derbasdar e."}, "ur": {"tabLbl": "✍️ جامع مواد و متن ایڈیٹر", "head": "✍️ ویب سائٹ کے تمام حصوں اور متن کا جامع ایڈیٹر (9 زبانیں)", "intro": "ویب سائٹ کے کسی بھی حصے (ہارسٹاڈ آفرز، ہارسٹاڈ گائیڈ کے تمام 6 ٹیبز، اسلامی انسائیکلوپیڈیا کے 34 مضامین اور E-numbers، اور دیگر تمام متن) میں ترمیم کریں — تمام 9 زبانوں میں خودکار ترجمے کے ساتھ۔", "stDeals": "🏷️ ہارسٹاڈ آفرز", "stGuide": "🗺️ ہارسٹاڈ گائیڈ (6 ٹیبز)", "stEnc": "📚 انسائیکلوپیڈیا اور E-Numbers", "stGlobal": "📝 تمام ویب سائٹ متن (تلاش)", "autoTrLbl": "🌐 محفوظ کرتے وقت تمام 9 زبانوں میں خودکار ترجمہ", "saveBtn": "💾 محفوظ کریں", "resetBtn": "↺ اصل بحال کریں", "addBtn": "➕ نیا شامل کریں", "editBtn": "✏️ ترمیم", "delBtn": "🗑️ حذف", "cancelBtn": "منسوخ", "visLbl": "ظاہر", "hidLbl": "پوشیدہ", "customBadge": "✓ ترمیم شدہ", "savedMsg": "✅ تبدیلیاں محفوظ ہو گئیں!", "resetMsg": "↺ اصل متن بحال کر دیا گیا۔", "dealsTextsHead": "1. «ہارسٹاڈ آفرز» کے عنوانات اور تعارفی متن", "dealsStoresHead": "2. ہارسٹاڈ کے ہفتہ وار اسٹورز (ترمیم، پوشیدہ یا نیا اضافہ)", "stName": "اسٹور کا نام *", "stUrl": "ویب لنک (URL) *", "stCat": "زمرہ", "stIcon": "آئیکن", "stDesc": "تفصیل", "hgTextsHead": "1. ہارسٹاڈ گائیڈ تعارف، ٹیب عنوانات اور DSB ایمرجنسی متن", "hgItemsHead": "2. ہارسٹاڈ گائیڈ کے کارڈز میں ترمیم یا اضافہ", "hgSecServ": "🏛️ عوامی خدمات", "hgSecKids": "🎿 بچے اور BUA", "hgSecLeis": "🏖️ پارکس اور تفریح", "hgSecTrans": "🚌 ٹرانسپورٹ اور سردی", "hgBadge": "لیبل", "hgTitle": "عنوان / نام *", "hgDesc": "تفصیل *", "hgUrl": "ویب / میپ لنک", "hgAddr": "پتہ", "hgPhone": "فون", "encTextsHead": "1. اسلامی انسائیکلوپیڈیا کے تعارفی اور نوٹ متن", "encBuiltHead": "2. انسائیکلوپیڈیا کے 34 مضامین میں ترمیم یا اخفاء", "encSearchPh": "34 مضامین میں تلاش کریں...", "encQuran": "📖 قرآنی دلیل", "encHadith": "📜 صحیح سنت کی دلیل", "encSources": "📚 علمی مصادر", "enumHead": "3. E-Numbers اور نارویجن خوراک کے اجزاء", "enumCode": "کوڈ / جزو *", "enumStatus": "حکم", "enumInfo": "وضاحت *", "stHalal": "✅ حلال", "stCheck": "⚠️ چیک کریں", "stAvoid": "⛔ پرہیز", "glHead": "پوری ویب سائٹ میں کوئی بھی متن تلاش کریں اور تبدیل کریں", "glSearchPh": "تلاش کریں (آفرز، ہارسٹاڈ، زکوٰۃ، رابطہ، مسجد، نماز)...", "glFilterAll": "تمام حصے", "glShowing": "دکھائے جا رہے ہیں {n} از {t} متن:", "glValLbl": "موجودہ زبان میں متن", "openFullDeals": "→ سیٹنگز میں مقامی آفرز", "openHalalSettings": "→ سیٹنگز میں حلال دکانیں", "catOptAll": "تمام / پورٹل", "catOptGro": "گروسری اور خوراک", "catOptHome": "گھریلو سامان", "catOptTech": "الیکٹرانکس", "loadingEnc": "⏳ اسلامی انسائیکلوپیڈیا لوڈ ہو رہا ہے...", "errLoadEnc": "⚠️ فائل js/encyclopedia-data.js لوڈ نہیں ہو سکی۔", "f_d_iconLabel": "فوری آئیکن / مینو نام", "f_d_modalTitle": "ونڈو کا عنوان", "f_d_alertLabel": "نئی آفرز کی اطلاع", "f_d_tabWeekly": "ٹیب 1 (ہفتہ وار اشتہارات)", "f_d_tabLocal": "ٹیب 2 (مقامی آفرز)", "f_d_weeklyIntro": "ہفتہ وار آفرز کا تعارف", "f_d_localIntro": "مقامی آفرز کا تعارف", "f_d_empty": "مقامی آفر نہ ہونے کا پیغام", "f_d_openWeeklyBtn": "اسٹور کھولنے کا بٹن", "f_h_intro": "ہارسٹاڈ گائیڈ کا تعارف", "f_h_tServ": "ٹیب: عوامی خدمات", "f_h_tKids": "ٹیب: بچے اور BUA", "f_h_tLeisure": "ٹیب: پارکس اور تفریح", "f_h_tHalal": "ٹیب: حلال اور دکانیں", "f_h_tTrans": "ٹیب: ٹرانسپورٹ اور سردی", "f_h_lsIntro": "تفریح ٹیب کا تعارف", "f_h_halalTip": "حلال ٹیب کی نچلی ہدایت", "f_h_emHead": "ہنگامی نمبرز کا عنوان", "f_h_prepTabLbl": "ٹیب: DSB ہنگامی تیاری", "f_h_prepTitle": "DSB کارڈ کا عنوان", "f_h_prepSummary": "DSB کارڈ کا خلاصہ", "f_h_prepNote": "PDF ڈاؤن لوڈ نوٹ", "f_e_iconLabel": "آئیکن / مینو نام", "f_e_modalTitle": "انسائیکلوپیڈیا کا عنوان", "f_e_subtitle": "اوپری تعارفی متن", "f_e_qafTitle": "Qaf AI باکس کا عنوان", "f_e_qafDesc": "Qaf AI باکس کی تفصیل", "f_e_enumTitle": "E-Numbers جدول کا عنوان", "f_e_disclaimer": "نچلا علمی نوٹ", "grp_home": "مرکزی", "grp_deals": "آفرز", "grp_prayer": "نماز", "grp_news": "خبریں", "grp_pages": "صفحات", "grp_donate": "عطیات", "grp_fuel": "ایندھن", "grp_holidays": "تعطیلات", "grp_greetings": "مبارکباد", "grp_footer": "فوٹر", "encAllCats": "تمام", "encClaimLbl": "❓ سوال / حقیقت", "encQuoteLbl": "💬 عالم / محقق کا قول", "stGuides": "🕌 انٹرایکٹو گائیڈز (اسلام، وضو، نماز)", "loadingGuides": "⏳ انٹرایکٹو گائیڈز لوڈ ہو رہے ہیں...", "errLoadGuides": "⚠️ فائل js/interactive-guides.js لوڈ نہیں ہو سکی۔", "igTextsHead": "✨ «اسلام کو جانیں» کے متون اور عنوانات", "igStepsHead": "💧🕌 وضو (10) اور نماز (12) کے مراحل میں ترمیم", "igTabWudu": "💧 وضو کے مراحل (10)", "igTabPrayer": "🕌 نماز کے مراحل (12)", "igArabicLbl": "عربی ذکر / دعا", "igTranslitLbl": "تلفظ", "igMeaningLbl": "ترجمہ / مفہوم", "igProofLbl": "دلیل (آیت / حدیث)", "igSourceLbl": "حوالہ", "f_ig_hubTitle": "مرکزی بینر عنوان", "f_ig_hubSub": "ذیلی تفصیل", "f_ig_islamHeroTitle": "تعارفِ اسلام: عنوان", "f_ig_islamHeroBody": "تعارفِ اسلام: متن", "f_ig_shahadahTitle": "کلمہ شہادت عنوان", "f_ig_shahadahMeaning": "کلمہ شہادت کا مفہوم", "f_ig_certTitle": "اسلام سرٹیفکیٹ عنوان", "f_ig_certBody": "اسلام سرٹیفکیٹ متن", "f_ig_day1Title": "ابتدائی قدم عنوان", "f_ig_qiblaNote": "قبلہ نوٹ (نماز گائیڈ)", "stPages": "⚖️ لوگو، پرائیویسی، خدمات اور آئین", "stImgLbl": "🖼️ اسٹور کی کسٹم تصویر / لوگو (اختیاری)", "stImgClear": "↺ بنیادی تصویر", "igImgsHead": "🖼️ انٹرایکٹو گائیڈز کی تصاویر اور پوسٹرز", "igImgWelcome": "تعارفِ اسلام: مرکزی تصویر", "igImgQuran": "تعارفِ اسلام: سرٹیفکیٹ تصویر", "igImgWuduP": "وضو پوسٹر", "igImgPrayP": "نماز پوسٹر", "igStepImgLbl": "🖼️ اس مرحلے کی تصویر (اختیاری)", "logoHead": "🏛️ سینٹر کا مرکزی لوگو (ہیڈر، فوٹر اور A4 پرنٹ)", "logoUpload": "➕ نیا لوگو اپ لوڈ کریں (PNG / WebP)", "logoReset": "↺ بنیادی لوگو", "privHead": "🔒 پرائیویسی پالیسی (GDPR — مکمل متن)", "privHint": "سادہ پیراگراف یا محفوظ HTML لکھیں؛ محفوظ کرنے پر 9 زبانوں میں خودکار ترجمہ ہوگا۔", "jzHead": "🕊️ جنازہ گائیڈ — متون اور مراحل", "jzStepsLbl": "جنازے کے مراحل:", "svcHead": "🧾 زکوٰۃ، ماہانہ عطیات، رابطہ اور رکنیت کے متون", "bylHead": "⚖️ باضابطہ آئین (9 ابواب — صرف سپر ایڈمن)", "bylLock": "🔒 آئین کی دفعات میں ترمیم صرف سپر ایڈمن کے لیے مخصوص ہے۔", "bylChapLbl": "باب منتخب کریں:", "bylChapTitle": "باب کا عنوان", "bylClauseLbl": "دفعہ", "loadingMod": "⏳ ماڈیول لوڈ ہو رہا ہے...", "previewBtn": "👁️ فوری پیش نظارہ", "exportCmsBtn": "💾 CMS بیک اپ ایکسپورٹ (JSON)", "importCmsBtn": "📥 CMS بیک اپ امپورٹ", "exportCmsOk": "✅ CMS JSON بیک اپ ڈاؤن لوڈ ہو گیا!", "importCmsConfirm": "کیا آپ تمام موجودہ CMS متون اور تصاویر کو اس بیک اپ فائل سے تبدیل کرنا چاہتے ہیں؟", "importCmsOk": "✅ CMS تخصیصات امپورٹ اور محفوظ ہو گئیں!", "importCmsErr": "⚠️ غلط CMS بیک اپ فائل (NKS siteCms JSON درکار ہے)۔"}, "fa": {"tabLbl": "✍️ ویرایشگر جامع سایت", "head": "✍️ ویرایشگر جامع تمام بخش‌ها و متن‌های سایت (۹ زبان)", "intro": "هر متن، عنوان، کارت، فروشگاه یا مقاله را در تمام بخش‌های سایت (تخفیف‌های هارستاد، راهنمای هارستاد با ۶ تب، دانشنامه اسلامی با ۳۴ مقاله و کدهای E) ویرایش کنید — با ترجمه خودکار به ۹ زبان و قابلیت بازگشت به حالت پیش‌فرض.", "stDeals": "🏷️ تخفیف‌های هارستاد", "stGuide": "🗺️ راهنمای هارستاد (۶ تب)", "stEnc": "📚 دانشنامه و کدهای E", "stGlobal": "📝 تمام متن‌های سایت (جستجو)", "autoTrLbl": "🌐 ترجمه خودکار به هر ۹ زبان هنگام ذخیره", "saveBtn": "💾 ذخیره تغییرات", "resetBtn": "↺ بازگشت به پیش‌فرض", "addBtn": "➕ افزودن جدید", "editBtn": "✏️ ویرایش", "delBtn": "🗑️ حذف", "cancelBtn": "انصراف", "visLbl": "نمایش", "hidLbl": "پنهان", "customBadge": "✓ ویرایش‌شده", "savedMsg": "✅ تغییرات با موفقیت ذخیره شد!", "resetMsg": "↺ متن پیش‌فرض بازیابی شد.", "dealsTextsHead": "1. ویرایش متن‌های بخش «تخفیف‌های هارستاد»", "dealsStoresHead": "2. مجله‌های هفتگی فروشگاه‌های هارستاد (ویرایش / پنهان / افزودن)", "stName": "نام فروشگاه *", "stUrl": "لینک (URL) *", "stCat": "دسته", "stIcon": "آیکون", "stDesc": "توضیح", "hgTextsHead": "1. مقدمه، عناوین تب‌ها و متن‌های آمادگی اضطراری DSB", "hgItemsHead": "2. ویرایش یا افزودن کارت‌های راهنمای هارستاد", "hgSecServ": "🏛️ خدمات عمومی", "hgSecKids": "🎿 کودکان و BUA", "hgSecLeis": "🏖️ پارک‌ها و تفریح", "hgSecTrans": "🚌 حمل‌ونقل و زمستان", "hgBadge": "برچسب", "hgTitle": "عنوان / نام *", "hgDesc": "توضیح *", "hgUrl": "لینک وب / نقشه", "hgAddr": "آدرس", "hgPhone": "تیلفون", "encTextsHead": "1. متن‌های سرصفحه و یادآوری دانشنامه اسلامی", "encBuiltHead": "2. ویرایش یا پنهان‌کردن ۳۴ مقاله اصلی دانشنامه", "encSearchPh": "جستجو در ۳۴ مقاله دانشنامه...", "encQuran": "📖 دلیل از قرآن", "encHadith": "📜 دلیل از سنت صحیح", "encSources": "📚 منابع علمی", "enumHead": "3. مدیریت کدهای E و مواد غذایی فروشگاه‌های ناروی", "enumCode": "کد / ماده *", "enumStatus": "وضعیت", "enumInfo": "توضیح *", "stHalal": "✅ حلال", "stCheck": "⚠️ بررسی", "stAvoid": "⛔ پرهیز", "glHead": "جستجو و ویرایش هر متن در سراسر وب‌سایت", "glSearchPh": "جستجو کنید (تخفیف، هارستاد، زکات، تماس، مسجد، نماز)...", "glFilterAll": "همه بخش‌ها", "glShowing": "نمایش {n} از {t} متن قابل ویرایش:", "glValLbl": "متن به زبان فعلی", "openFullDeals": "→ مدیریت تخفیف‌های محلی در تنظیمات", "openHalalSettings": "→ مدیریت فروشگاه‌های حلال در تنظیمات", "catOptAll": "همه / پورتال", "catOptGro": "مواد غذایی", "catOptHome": "لوازم منزل", "catOptTech": "الکترونیک", "loadingEnc": "⏳ در حال بارگذاری داده‌های دانشنامه اسلامی...", "errLoadEnc": "⚠️ بارگذاری فایل js/encyclopedia-data.js ممکن نشد.", "f_d_iconLabel": "نام آیکون سریع / منو", "f_d_modalTitle": "عنوان پنجره تخفیف‌ها", "f_d_alertLabel": "نشان هشدار تخفیف‌های جدید", "f_d_tabWeekly": "تب ۱ (مجله‌های هفتگی)", "f_d_tabLocal": "تب ۲ (تخفیف‌های محلی)", "f_d_weeklyIntro": "متن مقدمه مجله‌های هفتگی", "f_d_localIntro": "متن مقدمه تخفیف‌های محلی", "f_d_empty": "پیام نبود تخفیف محلی", "f_d_openWeeklyBtn": "برچسب دکمه باز کردن فروشگاه", "f_h_intro": "مقدمه بالای راهنمای هارستاد", "f_h_tServ": "تب: خدمات عمومی", "f_h_tKids": "تب: کودکان و BUA", "f_h_tLeisure": "تب: پارک‌ها و تفریح", "f_h_tHalal": "تب: حلال و فروشگاه‌ها", "f_h_tTrans": "تب: حمل‌ونقل و زمستان", "f_h_lsIntro": "مقدمه تب پارک‌ها و تفریح", "f_h_halalTip": "نکته پایانی تب حلال", "f_h_emHead": "عنوان شماره‌های اضطراری", "f_h_prepTabLbl": "تب: آمادگی اضطراری DSB", "f_h_prepTitle": "عنوان کارت DSB", "f_h_prepSummary": "خلاصه کارت DSB", "f_h_prepNote": "توضیح دانلود PDF", "f_e_iconLabel": "نام آیکون سریع / منو", "f_e_modalTitle": "عنوان پنجره دانشنامه", "f_e_subtitle": "زیرعنوان معرفی بالا", "f_e_qafTitle": "عنوان بخش Qaf AI", "f_e_qafDesc": "توضیح بخش Qaf AI", "f_e_enumTitle": "عنوان جدول کدهای E", "f_e_disclaimer": "توضیح علمی پایین صفحه", "grp_home": "خانه", "grp_deals": "تخفیف‌ها", "grp_prayer": "نماز", "grp_news": "اخبار", "grp_pages": "صفحات", "grp_donate": "کمک مالی", "grp_fuel": "سوخت", "grp_holidays": "رخصتی‌ها", "grp_greetings": "مناسبت‌ها", "grp_footer": "پاورقی", "encAllCats": "همه", "encClaimLbl": "❓ پرسش / نکته", "encQuoteLbl": "💬 نقل‌قول عالم / پژوهشگر", "stGuides": "🕌 راهنماهای تعاملی (اسلام، وضو، نماز)", "loadingGuides": "⏳ در حال بارگذاری راهنماهای تعاملی...", "errLoadGuides": "⚠️ بارگذاری فایل js/interactive-guides.js ممکن نشد.", "igTextsHead": "✨ متون «آشنایی با اسلام» و عنوان‌های راهنما", "igStepsHead": "💧🕌 ویرایش مراحل وضو (۱۰) و نماز (۱۲)", "igTabWudu": "💧 مراحل وضو (۱۰)", "igTabPrayer": "🕌 مراحل نماز (۱۲)", "igArabicLbl": "ذکر / دعای عربی", "igTranslitLbl": "تلفظ لاتین", "igMeaningLbl": "معنا / ترجمه", "igProofLbl": "دلیل (آیه / حدیث)", "igSourceLbl": "منبع", "f_ig_hubTitle": "عنوان اصلی راهنماها", "f_ig_hubSub": "زیرعنوان راهنماها", "f_ig_islamHeroTitle": "راهنمای اسلام: عنوان", "f_ig_islamHeroBody": "راهنمای اسلام: متن", "f_ig_shahadahTitle": "عنوان شهادتین", "f_ig_shahadahMeaning": "معنای شهادتین", "f_ig_certTitle": "عنوان گواهی اسلام", "f_ig_certBody": "متن گواهی اسلام", "f_ig_day1Title": "عنوان گام‌های نخست", "f_ig_qiblaNote": "یادداشت قبله (راهنمای نماز)", "stPages": "⚖️ لوگو، حریم خصوصی، خدمات و اساسنامه", "stImgLbl": "🖼️ تصویر / لوگوی سفارشی فروشگاه (اختیاری)", "stImgClear": "↺ تصویر پیش‌فرض", "igImgsHead": "🖼️ تصاویر و پوسترهای راهنماهای تعاملی", "igImgWelcome": "راهنمای اسلام: تصویر اصلی", "igImgQuran": "راهنمای اسلام: تصویر گواهی", "igImgWuduP": "پوستر وضو", "igImgPrayP": "پوستر نماز", "igStepImgLbl": "🖼️ تصویر این مرحله (اختیاری)", "logoHead": "🏛️ لوگوی اصلی مرکز (سرصفحه، پاورقی و چاپ A4)", "logoUpload": "➕ بارگذاری لوگوی جدید (PNG / WebP)", "logoReset": "↺ لوگوی پیش‌فرض", "privHead": "🔒 سیاست حریم خصوصی (GDPR — متن کامل)", "privHint": "متن ساده یا HTML ایمن بنویسید؛ هنگام ذخیره به هر ۹ زبان ترجمه می‌شود.", "jzHead": "🕊️ راهنمای جنازه و تدفین — متون و مراحل", "jzStepsLbl": "مراحل گام‌به‌گام جنازه:", "svcHead": "🧾 متون راهنمای زکات، کمک ماهانه، تماس و عضویت", "bylHead": "⚖️ اساسنامه رسمی (۹ فصل — ویژه سوپر ادمین)", "bylLock": "🔒 ویرایش مواد اساسنامه قانونی فقط در اختیار مدیر ارشد (Super-Admin) است.", "bylChapLbl": "انتخاب فصل:", "bylChapTitle": "عنوان فصل", "bylClauseLbl": "ماده", "loadingMod": "⏳ در حال بارگذاری...", "previewBtn": "👁️ پیش‌نمایش فوری", "exportCmsBtn": "💾 خروجی پشتیبان CMS (JSON)", "importCmsBtn": "📥 بازیابی پشتیبان CMS", "exportCmsOk": "✅ فایل پشتیبان تنظیمات CMS دانلود شد!", "importCmsConfirm": "آیا همه ویرایش‌های متنی و تصاویر فعلی CMS با این فایل پشتیبان جایگزین شوند؟", "importCmsOk": "✅ تنظیمات CMS با موفقیت بازیابی و ذخیره شد!", "importCmsErr": "⚠️ فایل پشتیبان CMS نامعتبر است (فرمت NKS siteCms JSON مورد نیاز است)."}, "ps": {"tabLbl": "✍️ د سایټ هر اړخیز ایډیټر", "head": "✍️ د سایټ د ټولو برخو او متنونو هر اړخیز ایډیټر (۹ ژبې)", "intro": "په سایټ کې هر متن، سرلیک، کارت، پلورنځی یا مقاله (د هارسټاد تخفیفونه، د هارسټاد لارښود ۶ برخې، اسلامي پوهنغونډ ۳۴ مقالې او E-کوډونه) اصلاح کړئ — په ۹ ژبو اتومات ژباړې سره.", "stDeals": "🏷️ د هارسټاد تخفیفونه", "stGuide": "🗺️ د هارسټاد لارښود (۶ برخې)", "stEnc": "📚 پوهنغونډ او E-کوډونه", "stGlobal": "📝 د سایټ ټول متنونه (لټون)", "autoTrLbl": "🌐 د ثبتولو پر مهال ټولو ۹ ژبو ته اتومات ژباړه", "saveBtn": "💾 ثبتول", "resetBtn": "↺ اصلي حالت ته ستنول", "addBtn": "➕ نوی زیاتول", "editBtn": "✏️ سمول", "delBtn": "🗑️ حذفول", "cancelBtn": "لغوه", "visLbl": "ښکاره", "hidLbl": "پټ", "customBadge": "✓ بدل شوی", "savedMsg": "✅ بدلونونه ثبت او پلي شول!", "resetMsg": "↺ اصلي متن بېرته راوستل شو.", "dealsTextsHead": "1. د «هارسټاد تخفیفونو» برخې متنونه", "dealsStoresHead": "2. د هارسټاد اوونیز پلورنځي (سمول / پټول / زیاتول)", "stName": "د پلورنځي نوم *", "stUrl": "لینک (URL) *", "stCat": "کټګوري", "stIcon": "آیکون", "stDesc": "تشریح", "hgTextsHead": "1. سریزه، د برخو سرلیکونه او د DSB بېړني لارښود متنونه", "hgItemsHead": "2. د هارسټاد لارښود کارتونو سمول یا زیاتول", "hgSecServ": "🏛️ عامه خدمتونه", "hgSecKids": "🎿 ماشومان او BUA", "hgSecLeis": "🏖️ پارکونه او تفریح", "hgSecTrans": "🚌 ترانسپورت او ژمی", "hgBadge": "نښه", "hgTitle": "سرلیک / نوم *", "hgDesc": "تشریح *", "hgUrl": "ویب / نقشه لینک", "hgAddr": "پته", "hgPhone": "ټیلیفون", "encTextsHead": "1. د اسلامي پوهنغونډ سرلیک او یادونې متنونه", "encBuiltHead": "2. د پوهنغونډ د ۳۴ مقالو سمول یا پټول", "encSearchPh": "په ۳۴ مقالو کې لټون وکړئ...", "encQuran": "📖 د قرآن دلیل", "encHadith": "📜 د صحیح سنت دلیل", "encSources": "📚 علمي سرچینې", "enumHead": "3. د E-کوډونو او خوراکي توکو مدیریت", "enumCode": "کوډ / ماده *", "enumStatus": "حالت", "enumInfo": "تشریح *", "stHalal": "✅ حلال", "stCheck": "⚠️ کتنه", "stAvoid": "⛔ ډډه", "glHead": "په ټول سایټ کې هر متن ولټوئ او اصلاح یې کړئ", "glSearchPh": "لټون وکړئ (تخفیف، هارسټاد، زکات، اړیکه، جومات، لمونځ)...", "glFilterAll": "ټولې برخې", "glShowing": "ښودل کېږي {n} له {t} متنونو څخه:", "glValLbl": "په اوسنۍ ژبه متن", "openFullDeals": "→ په ترتیباتو کې سیمه‌ییز تخفیفونه", "openHalalSettings": "→ په ترتیباتو کې حلال پلورنځي", "catOptAll": "ټول / پورټال", "catOptGro": "خوراکي توکي", "catOptHome": "د کور سامان", "catOptTech": "برېښنایي توکي", "loadingEnc": "⏳ د اسلامي پوهنغونډ معلومات بارېږي...", "errLoadEnc": "⚠️ د js/encyclopedia-data.js فایل بار نه شو.", "f_d_iconLabel": "د چټک آیکون / مینو نوم", "f_d_modalTitle": "د کړکۍ سرلیک", "f_d_alertLabel": "د نوي تخفیف خبرتیا", "f_d_tabWeekly": "۱مه برخه (اوونیزې مجلې)", "f_d_tabLocal": "۲مه برخه (سیمه‌ییز تخفیفونه)", "f_d_weeklyIntro": "د اوونیزو تخفیفونو سریزه", "f_d_localIntro": "د سیمه‌ییزو تخفیفونو سریزه", "f_d_empty": "د سیمه‌ییز تخفیف نشتوالي پیغام", "f_d_openWeeklyBtn": "د پلورنځي پرانیستلو تڼۍ", "f_h_intro": "د هارسټاد لارښود سریزه", "f_h_tServ": "برخه: عامه خدمتونه", "f_h_tKids": "برخه: ماشومان او BUA", "f_h_tLeisure": "برخه: پارکونه او تفریح", "f_h_tHalal": "برخه: حلال او پلورنځي", "f_h_tTrans": "برخه: ترانسپورت او ژمی", "f_h_lsIntro": "د تفریح برخې سریزه", "f_h_halalTip": "د حلال برخې یادونه", "f_h_emHead": "د بېړنیو شمېرو سرلیک", "f_h_prepTabLbl": "برخه: د DSB چمتووالی", "f_h_prepTitle": "د DSB کارت سرلیک", "f_h_prepSummary": "د DSB کارت لنډیز", "f_h_prepNote": "د PDF ډاونلوډ یادونه", "f_e_iconLabel": "د چټک آیکون / مینو نوم", "f_e_modalTitle": "د پوهنغونډ سرلیک", "f_e_subtitle": "د پورتنۍ برخې سریزه", "f_e_qafTitle": "د Qaf AI بکس سرلیک", "f_e_qafDesc": "د Qaf AI بکس تشریح", "f_e_enumTitle": "د E-کوډونو جدول سرلیک", "f_e_disclaimer": "د لاندینۍ برخې علمي یادونه", "grp_home": "کورپاڼه", "grp_deals": "تخفیفونه", "grp_prayer": "لمونځ", "grp_news": "خبرونه", "grp_pages": "پاڼې", "grp_donate": "مرسته", "grp_fuel": "تیل", "grp_holidays": "رخصتۍ", "grp_greetings": "مناسبتونه", "grp_footer": "پاورقي", "encAllCats": "ټول", "encClaimLbl": "❓ پوښتنه / حقیقت", "encQuoteLbl": "💬 د عالم وینا", "stGuides": "🕌 تعاملي لارښودونه (اسلام، اودس، لمونځ)", "loadingGuides": "⏳ تعاملي لارښودونه بارېږي...", "errLoadGuides": "⚠️ د js/interactive-guides.js فایل بار نه شو.", "igTextsHead": "✨ د «اسلام وپېژنئ» متنونه او سرلیکونه", "igStepsHead": "💧🕌 د اودس (۱۰) او لمانځه (۱۲) مرحلو سمون", "igTabWudu": "💧 د اودس مرحلې (۱۰)", "igTabPrayer": "🕌 د لمانځه مرحلې (۱۲)", "igArabicLbl": "عربي ذکر / دعا", "igTranslitLbl": "تلفظ", "igMeaningLbl": "مانا / ژباړه", "igProofLbl": "دلیل (آیت / حدیث)", "igSourceLbl": "سرچینه", "f_ig_hubTitle": "اصلي سرلیک", "f_ig_hubSub": "فرعي سرلیک", "f_ig_islamHeroTitle": "د اسلام لارښود: سرلیک", "f_ig_islamHeroBody": "د اسلام لارښود: متن", "f_ig_shahadahTitle": "د شهادت سرلیک", "f_ig_shahadahMeaning": "د شهادت مانا", "f_ig_certTitle": "د سند سرلیک", "f_ig_certBody": "د سند متن", "f_ig_day1Title": "لومړي ګامونه سرلیک", "f_ig_qiblaNote": "د قبلې یادونه (لمانځه لارښود)", "stPages": "⚖️ لوګو، محرمیت، خدمات او اساسنامه", "stImgLbl": "🖼️ د هټۍ ځانګړی انځور / لوګو (اختیاري)", "stImgClear": "↺ اصلي انځور", "igImgsHead": "🖼️ د تعاملي لارښودونو انځورونه او پوسټرونه", "igImgWelcome": "د اسلام لارښود: اصلي انځور", "igImgQuran": "د اسلام لارښود: د سند انځور", "igImgWuduP": "د اودس پوسټر", "igImgPrayP": "د لمانځه پوسټر", "igStepImgLbl": "🖼️ د دې مرحلې انځور (اختیاري)", "logoHead": "🏛️ د مرکز اصلي لوګو (پورتنۍ، لاندینۍ او A4 چاپ)", "logoUpload": "➕ نوې لوګو پورته کول (PNG / WebP)", "logoReset": "↺ اصلي لوګو", "privHead": "🔒 د محرمیت پالیسي (GDPR — بشپړ متن)", "privHint": "ساده متن یا خوندي HTML ولیکئ؛ د خوندي کولو پر مهال ۹ ژبو ته ژباړل کېږي.", "jzHead": "🕊️ د جنازې لارښود — متنونه او مرحلې", "jzStepsLbl": "د جنازې مرحلې:", "svcHead": "🧾 د زکات، میاشتنۍ مرستې، اړیکې او غړیتوب متنونه", "bylHead": "⚖️ رسمي اساسنامه (۹ فصلونه — یوازې سوپر اډمین)", "bylLock": "🔒 د رسمي اساسنامې د مادو سمون یوازې د سوپر اډمین واک دی.", "bylChapLbl": "فصل غوره کړئ:", "bylChapTitle": "د فصل سرلیک", "bylClauseLbl": "ماده", "loadingMod": "⏳ ماډیول بارېږي...", "previewBtn": "👁️ سمدستي کتنه", "exportCmsBtn": "💾 د CMS بیک‌اپ صادرول (JSON)", "importCmsBtn": "📥 د CMS بیک‌اپ واردول", "exportCmsOk": "✅ د CMS JSON بیک‌اپ فایل ډاونلوډ شو!", "importCmsConfirm": "آیا غواړئ د CMS ټول اوسني سمونونه او انځورونه له دې بیک‌اپ فایل سره بدل کړئ؟", "importCmsOk": "✅ د CMS سمونونه په بریالیتوب وارد او خوندي شول!", "importCmsErr": "⚠️ د CMS بیک‌اپ فایل ناسم دی (NKS siteCms JSON اړین دی)."}};
  const LANGS = ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"];

  let cmsSubTab = "deals";       // "deals" | "guide" | "encyclopedia" | "global"
  let hgSubSec = "services";     // "services" | "kids" | "leisure" | "transport"
  let editWeeklyId = "";
  let editHgKey = "";
  let editEncId = "";
  let editEnumKey = "";
  let encQuery = "";
  let encCatFilter = "all";
  let globalQuery = "";
  let globalSecFilter = "all";
  let igSubKind = "wudu";
  let editIgStepNum = "";
  let bylEditChap = "I";
  let _cmsDraftWsImg = "";
  let _cmsDraftIgStImg = "";

  function core() { return window.__NKS_ADM_BRIDGE || {}; }
  function getLang() { return (core().getLang ? core().getLang() : "nb"); }
  function esc(s) { return core().escapeHtml ? core().escapeHtml(s) : String(s || "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" })[c]); }
  function pickLang(v, l) { return core().pickLang ? core().pickLang(v, l) : (typeof v === "object" && v ? (v[l] || v.nb || v.en || "") : String(v || "")); }
  function tC(k) {
    const l = getLang();
    return (CMS_I18N[l] && CMS_I18N[l][k]) || (CMS_I18N.nb && CMS_I18N.nb[k]) || k;
  }

  function ensureCmsStore() {
    const c = core();
    const STORE = c.getStore ? c.getStore() : (c.STORE || {});
    if (!STORE.settings) STORE.settings = {};
    if (!STORE.settings.siteCms || typeof STORE.settings.siteCms !== "object") {
      STORE.settings.siteCms = {};
    }
    const cms = STORE.settings.siteCms;
    if (!cms.textOverrides || typeof cms.textOverrides !== "object") cms.textOverrides = {};
    if (!cms.weeklyStoreOverrides || typeof cms.weeklyStoreOverrides !== "object") cms.weeklyStoreOverrides = {};
    if (!Array.isArray(cms.customWeeklyStores)) cms.customWeeklyStores = [];
    if (!cms.harstadOverrides || typeof cms.harstadOverrides !== "object") cms.harstadOverrides = {};
    const ho = cms.harstadOverrides;
    ["servicesOverrides", "kidsOverrides", "transportOverrides", "leisureOverrides"].forEach(k => {
      if (!ho[k] || typeof ho[k] !== "object") ho[k] = {};
    });
    ["customServices", "customKids", "customTransport"].forEach(k => {
      if (!Array.isArray(ho[k])) ho[k] = [];
    });
    if (!cms.encyclopediaOverrides || typeof cms.encyclopediaOverrides !== "object") cms.encyclopediaOverrides = {};
    if (!cms.guidesOverrides || typeof cms.guidesOverrides !== "object") cms.guidesOverrides = {};
    if (!cms.guidesOverrides.ui || typeof cms.guidesOverrides.ui !== "object") cms.guidesOverrides.ui = {};
    if (!cms.guidesOverrides.wudu || typeof cms.guidesOverrides.wudu !== "object") cms.guidesOverrides.wudu = {};
    if (!cms.guidesOverrides.prayer || typeof cms.guidesOverrides.prayer !== "object") cms.guidesOverrides.prayer = {};
    if (!cms.guidesOverrides.images || typeof cms.guidesOverrides.images !== "object") cms.guidesOverrides.images = {};
    if (!cms.janazahStepsOverrides || typeof cms.janazahStepsOverrides !== "object") cms.janazahStepsOverrides = {};
    if (!cms.bylawsOverrides || typeof cms.bylawsOverrides !== "object") cms.bylawsOverrides = {};
    if (!cms.enumOverrides || typeof cms.enumOverrides !== "object") cms.enumOverrides = {};
    if (!Array.isArray(cms.customEnums)) cms.customEnums = [];
    return cms;
  }

  function saveCms(actionKey, detail) {
    const c = core();
    if (typeof c.logAdminAction === "function") c.logAdminAction(actionKey, detail);
    if (typeof c.saveStore === "function") c.saveStore(false);
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(tC("savedMsg"), "success", 3200);
  }

  async function buildLangMap(text, srcLang, doAutoTr, existingObj) {
    const base = (existingObj && typeof existingObj === "object") ? { ...existingObj } : {};
    const clean = String(text || "").trim();
    if (!doAutoTr || !clean) {
      base[srcLang] = clean;
      return base;
    }
    const c = core();
    if (typeof c.autoTranslateToAllLangs === "function") {
      const tr = await c.autoTranslateToAllLangs(clean, srcLang);
      return { ...base, ...tr, [srcLang]: clean };
    }
    base[srcLang] = clean;
    return base;
  }

  function readCmsImageFile(file, maxSide, cb) {
    if (!file) return;
    const r = new FileReader();
    r.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const lim = maxSide || 1200;
        let w = img.width, h = img.height;
        if (w > lim || h > lim) {
          if (w >= h) { h = Math.round(h * (lim / w)); w = lim; }
          else { w = Math.round(w * (lim / h)); h = lim; }
        }
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        const isPng = /png/i.test(file.type || file.name || "");
        let out = "";
        try { out = c.toDataURL("image/webp", 0.84); } catch {}
        if (!out || !out.startsWith("data:image/webp")) out = c.toDataURL(isPng ? "image/png" : "image/jpeg", 0.85);
        cb(out);
      };
      img.onerror = () => cb(ev.target.result);
      img.src = ev.target.result;
    };
    r.readAsDataURL(file);
  }
  async function uploadCmsImage(dataUrl, folder, fname) {
    const fn = core().uploadMediaToCloudOrKeep;
    if (typeof fn === "function") return await fn(dataUrl, folder || "cms", fname || `img-${Date.now()}.webp`);
    return dataUrl;
  }

    function getCatalog() {
    return (typeof window.NKS_GET_CMS_CATALOG === "function") ? window.NKS_GET_CMS_CATALOG(getLang()) : {};
  }

  function getTextFieldVal(cms, section, field, defaultVal, lang) {
    const ov = cms.textOverrides && cms.textOverrides[section] && cms.textOverrides[section][field];
    if (ov && typeof ov === "object" && ov[lang] !== undefined && String(ov[lang]).trim() !== "") {
      return { val: String(ov[lang]), isCustom: true };
    }
    return { val: String(defaultVal || ""), isCustom: false };
  }

  function renderTextOverrideRowsHtml(cms, section, fieldsDef, lang) {
    return fieldsDef.map(fd => {
      const cur = getTextFieldVal(cms, section, fd.key, fd.defVal, lang);
      const isLong = fd.multiline || cur.val.length > 75;
      return `
        <div class="cms-text-row ${cur.isCustom ? "is-custom" : ""}" data-cms-sec="${esc(section)}" data-cms-key="${esc(fd.key)}">
          <div class="cms-text-row-head">
            <label><strong>${esc(fd.label)}</strong> <code>${esc(section)}.${esc(fd.key)}</code></label>
            ${cur.isCustom ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}
          </div>
          ${isLong
            ? `<textarea class="form-control cms-tx-input" rows="2">${esc(cur.val)}</textarea>`
            : `<input type="text" class="form-control cms-tx-input" value="${esc(cur.val)}" />`}
          <div class="cms-text-row-acts">
            <button type="button" class="btn btn-primary btn-sm cms-tx-save">${esc(tC("saveBtn"))}</button>
            ${cur.isCustom ? `<button type="button" class="btn btn-outline btn-sm cms-tx-reset">${esc(tC("resetBtn"))}</button>` : ""}
          </div>
        </div>`;
    }).join("");
  }

  function bindTextOverrideRows(box, cms, lang) {
    box.querySelectorAll(".cms-tx-save").forEach(btn => btn.addEventListener("click", async () => {
      const row = btn.closest(".cms-text-row");
      if (!row) return;
      const sec = row.dataset.cmsSec;
      const key = row.dataset.cmsKey;
      const inp = row.querySelector(".cms-tx-input");
      const val = inp ? inp.value.trim() : "";
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      const origTxt = btn.textContent;
      btn.disabled = true;
      btn.textContent = "⏳...";
      try {
        if (!cms.textOverrides[sec]) cms.textOverrides[sec] = {};
        cms.textOverrides[sec][key] = await buildLangMap(val, lang, doAuto, cms.textOverrides[sec][key]);
        saveCms("cms_text_save", `${sec}.${key}`);
        renderAdmCms();
      } finally {
        btn.disabled = false;
        btn.textContent = origTxt;
      }
    }));
    box.querySelectorAll(".cms-tx-reset").forEach(btn => btn.addEventListener("click", () => {
      const row = btn.closest(".cms-text-row");
      if (!row) return;
      const sec = row.dataset.cmsSec;
      const key = row.dataset.cmsKey;
      if (cms.textOverrides[sec]) {
        delete cms.textOverrides[sec][key];
        if (!Object.keys(cms.textOverrides[sec]).length) delete cms.textOverrides[sec];
      }
      saveCms("cms_text_reset", `${sec}.${key}`);
      renderAdmCms();
    }));
  }

  // ---- SUB-TAB 1: HARSTAD DEALS (TEXTS + WEEKLY STORES) ----
  function renderDealsCms(box, cms, cat, lang) {
    const dUi = cat.dealsUi || {};
    const fields = [
      { key: "iconLabel",    label: tC("f_d_iconLabel"),            defVal: dUi.iconLabel },
      { key: "modalTitle",   label: tC("f_d_modalTitle"),           defVal: dUi.modalTitle },
      { key: "alertLabel",   label: tC("f_d_alertLabel"),           defVal: dUi.alertLabel },
      { key: "tabWeekly",    label: tC("f_d_tabWeekly"),            defVal: dUi.tabWeekly },
      { key: "tabLocal",     label: tC("f_d_tabLocal"),             defVal: dUi.tabLocal },
      { key: "weeklyIntro",  label: tC("f_d_weeklyIntro"),          defVal: dUi.weeklyIntro, multiline: true },
      { key: "localIntro",   label: tC("f_d_localIntro"),           defVal: dUi.localIntro, multiline: true },
      { key: "empty",        label: tC("f_d_empty"),                defVal: dUi.empty, multiline: true },
      { key: "openWeeklyBtn",label: tC("f_d_openWeeklyBtn"),        defVal: dUi.openWeeklyBtn }
    ];

    const builtins = Array.isArray(cat.weeklyStores) ? cat.weeklyStores : [];
    const customStores = cms.customWeeklyStores || [];
    const allStores = [
      ...builtins.map(s => {
        const ov = cms.weeklyStoreOverrides[s.id] || {};
        return {
          ...s,
          name: ov.name || s.name,
          url: ov.url || s.url,
          icon: ov.icon || s.icon,
          cat: ov.cat || s.cat,
          image: ov.image || s.image || "",
          desc: ov.desc || s.desc,
          hidden: !!ov.hidden,
          isBuiltin: true,
          hasOverride: Object.keys(ov).length > 0
        };
      }),
      ...customStores.map(s => ({ ...s, isBuiltin: false, hidden: s.visible === false }))
    ];

    const editObj = editWeeklyId ? allStores.find(x => x.id === editWeeklyId) : null;

    box.innerHTML = `
      <div class="cms-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("dealsTextsHead"))}</h4>
          <div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn btn-gold btn-sm cms-live-preview-btn" data-preview-modal="modal-deals">${esc(tC("previewBtn"))}</button><button type="button" class="btn btn-outline btn-sm" data-cms-jump-tab="adm-settings">${esc(tC("openFullDeals"))}</button></div>
        </div>
        ${renderTextOverrideRowsHtml(cms, "deals", fields, lang)}
      </div>

      <div class="cms-card" style="margin-top:14px;">
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${esc(tC("dealsStoresHead"))}</h4>
        <div class="cms-edit-box">
          <div class="form-grid-2">
            <div class="form-group"><label>${esc(tC("stName"))}</label><input type="text" id="cms-ws-name" class="form-control" value="${editObj ? esc(editObj.name) : ""}" /></div>
            <div class="form-group"><label>${esc(tC("stUrl"))}</label><input type="url" id="cms-ws-url" class="form-control" dir="ltr" value="${editObj ? esc(editObj.url) : ""}" /></div>
            <div class="form-group"><label>${esc(tC("stCat"))}</label>
              <select id="cms-ws-cat" class="form-control">
                <option value="all" ${!editObj || editObj.cat === "all" ? "selected" : ""}>${esc(tC("catOptAll"))}</option>
                <option value="gro" ${editObj && editObj.cat === "gro" ? "selected" : ""}>${esc(tC("catOptGro"))}</option>
                <option value="home" ${editObj && editObj.cat === "home" ? "selected" : ""}>${esc(tC("catOptHome"))}</option>
                <option value="tech" ${editObj && editObj.cat === "tech" ? "selected" : ""}>${esc(tC("catOptTech"))}</option>
              </select>
            </div>
            <div class="form-group"><label>${esc(tC("stIcon"))}</label><input type="text" id="cms-ws-icon" class="form-control" value="${editObj ? esc(editObj.icon || "🛒") : "🛒"}" /></div>
          </div>
          <div class="form-group"><label>${esc(tC("stDesc"))} (${lang.toUpperCase()})</label><textarea id="cms-ws-desc" class="form-control" rows="2">${editObj ? esc(pickLang(editObj.desc, lang)) : ""}</textarea></div>
          <div class="form-group">
            <label>${esc(tC("stImgLbl"))}</label>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="file" id="cms-ws-img-file" accept="image/*" class="form-control" style="max-width:280px;" />
              ${(_cmsDraftWsImg || (editObj && editObj.image)) ? `<img src="${esc((core().safeMediaUrl || (x => x))(_cmsDraftWsImg || editObj.image))}" alt="" style="width:68px;height:42px;object-fit:cover;border-radius:6px;border:1px solid #cbd7e6;" /><button type="button" class="btn btn-outline btn-sm" id="cms-ws-img-clear">${esc(tC("stImgClear"))}</button>` : ""}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="cms-ws-save">${editObj ? esc(tC("saveBtn")) : esc(tC("addBtn"))}</button>
            ${editObj ? `<button type="button" class="btn btn-outline btn-sm" id="cms-ws-cancel">${esc(tC("cancelBtn"))}</button>` : ""}
          </div>
        </div>

        <div class="table-responsive" style="margin-top:12px;">
          <table class="data-table">
            <thead><tr><th>👁️</th><th>${esc(tC("stName"))}</th><th>${esc(tC("stDesc"))}</th><th>⚙️</th></tr></thead>
            <tbody>
              ${allStores.map(st => `
                <tr style="${st.hidden ? "opacity:0.52;" : ""}">
                  <td style="text-align:center;"><input type="checkbox" class="cms-ws-vis" data-id="${esc(st.id)}" data-bi="${st.isBuiltin ? "1" : "0"}" ${!st.hidden ? "checked" : ""} /></td>
                  <td><strong>${esc(st.icon || "🛒")} ${esc(st.name)}</strong> ${st.hasOverride ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}<br/><small dir="ltr" style="color:var(--ink-muted);">${esc(st.url)}</small></td>
                  <td style="white-space:normal;min-width:200px;">${esc(pickLang(st.desc, lang))}</td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm cms-ws-edit" data-id="${esc(st.id)}">${esc(tC("editBtn"))}</button>
                    ${st.isBuiltin && st.hasOverride ? `<button type="button" class="btn btn-outline btn-sm cms-ws-reset" data-id="${esc(st.id)}">${esc(tC("resetBtn"))}</button>` : ""}
                    ${!st.isBuiltin ? `<button type="button" class="btn btn-danger btn-sm cms-ws-del" data-id="${esc(st.id)}">${esc(tC("delBtn"))}</button>` : ""}
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`;

    bindTextOverrideRows(box, cms, lang);

    const saveWsBtn = document.getElementById("cms-ws-save");
    if (saveWsBtn) saveWsBtn.addEventListener("click", async () => {
      const name = (document.getElementById("cms-ws-name").value || "").trim();
      const url = (document.getElementById("cms-ws-url").value || "").trim();
      const category = document.getElementById("cms-ws-cat").value || "gro";
      const icon = (document.getElementById("cms-ws-icon").value || "🛒").trim();
      const descTxt = (document.getElementById("cms-ws-desc").value || "").trim();
      if (!name || !url) return;
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      saveWsBtn.disabled = true;
      try {
        const isBi = editObj && editObj.isBuiltin;
        const descMap = await buildLangMap(descTxt, lang, doAuto, editObj ? editObj.desc : {});
        const finalImg = _cmsDraftWsImg === "__CLEAR__" ? "" : (_cmsDraftWsImg || (editObj && editObj.image) || "");
        if (isBi) {
          const nextOv = { ...(cms.weeklyStoreOverrides[editObj.id] || {}), name, url, cat: category, icon, desc: descMap };
          if (finalImg) nextOv.image = finalImg; else delete nextOv.image;
          cms.weeklyStoreOverrides[editObj.id] = nextOv;
        } else if (editObj) {
          const target = cms.customWeeklyStores.find(x => x.id === editObj.id);
          if (target) Object.assign(target, { name, url, cat: category, icon, desc: descMap, image: finalImg });
        } else {
          cms.customWeeklyStores.unshift({ id: "wk_cust_" + Date.now(), name, url, cat: category, icon, desc: descMap, image: finalImg, visible: true });
        }
        editWeeklyId = "";
        _cmsDraftWsImg = "";
        saveCms("cms_weekly_store_save", name);
        renderAdmCms();
      } finally {
        saveWsBtn.disabled = false;
      }
    });
    const cancBtn = document.getElementById("cms-ws-cancel");
    const wsImgInp = document.getElementById("cms-ws-img-file");
    if (wsImgInp) wsImgInp.addEventListener("change", (e) => {
      if (e.target.files[0]) readCmsImageFile(e.target.files[0], 640, async (d) => {
        _cmsDraftWsImg = await uploadCmsImage(d, "deals", `store-${Date.now()}.webp`);
        renderAdmCms();
      });
    });
    const wsImgClr = document.getElementById("cms-ws-img-clear");
    if (wsImgClr) wsImgClr.addEventListener("click", () => { _cmsDraftWsImg = "__CLEAR__"; renderAdmCms(); });
    if (cancBtn) cancBtn.addEventListener("click", () => { editWeeklyId = ""; _cmsDraftWsImg = ""; renderAdmCms(); });
    box.querySelectorAll(".cms-ws-edit").forEach(b => b.addEventListener("click", () => { editWeeklyId = b.dataset.id; _cmsDraftWsImg = ""; renderAdmCms(); }));
    box.querySelectorAll(".cms-ws-reset").forEach(b => b.addEventListener("click", () => { delete cms.weeklyStoreOverrides[b.dataset.id]; saveCms("cms_weekly_store_reset", b.dataset.id); renderAdmCms(); }));
    box.querySelectorAll(".cms-ws-del").forEach(b => b.addEventListener("click", () => { cms.customWeeklyStores = cms.customWeeklyStores.filter(x => x.id !== b.dataset.id); saveCms("cms_weekly_store_del", b.dataset.id); renderAdmCms(); }));
    box.querySelectorAll(".cms-ws-vis").forEach(chk => chk.addEventListener("change", () => {
      const id = chk.dataset.id;
      if (chk.dataset.bi === "1") {
        cms.weeklyStoreOverrides[id] = { ...(cms.weeklyStoreOverrides[id] || {}), hidden: !chk.checked };
      } else {
        const t = cms.customWeeklyStores.find(x => x.id === id);
        if (t) t.visible = chk.checked;
      }
      saveCms("cms_weekly_store_vis", `${id}:${chk.checked}`);
      renderAdmCms();
    }));
  }

  // ---- SUB-TAB 2: HARSTAD GUIDE (ALL 6 TABS) ----
  function renderHarstadCms(box, cms, cat, lang) {
    if (!window.__NKS_MOD_HARSTAD && typeof window.NKS_ENSURE_HARSTAD_GUIDE === "function") {
      box.innerHTML = `<div class="alert-box alert-info">⏳ ${esc(tC("stGuide"))}...</div>`;
      window.NKS_ENSURE_HARSTAD_GUIDE().then((ok) => {
        if (ok) renderAdmCms();
        else box.innerHTML = `<div class="alert-box alert-warn">⚠️ Could not load js/mod-harstad-guide.js.</div>`;
      });
      return;
    }
    const hg = cat.harstadGuide || {};
    const eb = cat.egenberedskap || {};
    const fields = [
      { key: "intro",       label: tC("f_h_intro"),              defVal: hg.intro, multiline: true },
      { key: "tServ",       label: tC("f_h_tServ"),              defVal: hg.tServ },
      { key: "tKids",       label: tC("f_h_tKids"),              defVal: hg.tKids },
      { key: "tLeisure",    label: tC("f_h_tLeisure"),           defVal: hg.tLeisure },
      { key: "tHalal",      label: tC("f_h_tHalal"),             defVal: hg.tHalal },
      { key: "tTrans",      label: tC("f_h_tTrans"),             defVal: hg.tTrans },
      { key: "lsIntro",     label: tC("f_h_lsIntro"),            defVal: hg.lsIntro, multiline: true },
      { key: "halalTip",    label: tC("f_h_halalTip"),           defVal: hg.halalTip, multiline: true },
      { key: "emHead",      label: tC("f_h_emHead"),             defVal: hg.emHead },
      { key: "prepTabLbl",  label: tC("f_h_prepTabLbl"),         defVal: eb.tabLbl },
      { key: "prepTitle",   label: tC("f_h_prepTitle"),          defVal: eb.title },
      { key: "prepSummary", label: tC("f_h_prepSummary"),        defVal: eb.summary, multiline: true },
      { key: "prepNote",    label: tC("f_h_prepNote"),           defVal: eb.note }
    ];

    const ho = cms.harstadOverrides;
    let items = [];
    if (hgSubSec === "leisure") {
      const bl = Array.isArray(cat.leisureBuiltins) ? cat.leisureBuiltins : [];
      items = bl.map(it => {
        const ov = ho.leisureOverrides[it.id] || {};
        return {
          key: it.id, isBuiltin: true,
          badge: it.cat || "park",
          title: ov.name || it.name,
          desc: ov.note ? pickLang(ov.note, lang) : pickLang(it.note, lang),
          rawDesc: ov.note || it.note,
          url: ov.url !== undefined ? ov.url : (it.url || ""),
          address: ov.address !== undefined ? ov.address : (it.address || ""),
          phone: ov.phone !== undefined ? ov.phone : (it.phone || ""),
          hidden: !!ov.hidden,
          hasOverride: Object.keys(ov).length > 0
        };
      });
    } else {
      const ovKey = hgSubSec + "Overrides";
      const cuKey = "custom" + hgSubSec.charAt(0).toUpperCase() + hgSubSec.slice(1);
      const srcArr = Array.isArray(hg[hgSubSec]) ? hg[hgSubSec] : [];
      const biItems = srcArr.map((it, idx) => {
        const k = String(idx);
        const ov = ho[ovKey][k] || {};
        return {
          key: "bi_" + k, rawIdx: k, isBuiltin: true,
          badge: ov.badge ? pickLang(ov.badge, lang) : (it.badge || ""),
          rawBadge: ov.badge || it.badge,
          title: ov.title ? pickLang(ov.title, lang) : (it.title || ""),
          rawTitle: ov.title || it.title,
          desc: ov.desc ? pickLang(ov.desc, lang) : (it.desc || ""),
          rawDesc: ov.desc || it.desc,
          url: ov.url !== undefined ? ov.url : (it.url || ""),
          hidden: !!ov.hidden,
          hasOverride: Object.keys(ov).length > 0
        };
      });
      const cuItems = (ho[cuKey] || []).map(it => ({
        key: it.id, isBuiltin: false,
        badge: pickLang(it.badge, lang), rawBadge: it.badge,
        title: pickLang(it.title, lang), rawTitle: it.title,
        desc: pickLang(it.desc, lang), rawDesc: it.desc,
        url: it.url || "",
        hidden: it.visible === false
      }));
      items = [...biItems, ...cuItems];
    }

    const editItem = editHgKey ? items.find(x => x.key === editHgKey) : null;

    box.innerHTML = `
      <div class="cms-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("hgTextsHead"))}</h4>
          <div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn btn-gold btn-sm cms-live-preview-btn" data-preview-modal="modal-harstad-guide">${esc(tC("previewBtn"))}</button><button type="button" class="btn btn-outline btn-sm" data-cms-jump-tab="adm-settings">${esc(tC("openHalalSettings"))}</button></div>
        </div>
        ${renderTextOverrideRowsHtml(cms, "harstadGuide", fields, lang)}
      </div>

      <div class="cms-card" style="margin-top:14px;">
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${esc(tC("hgItemsHead"))}</h4>
        <div class="filter-pills" style="margin-bottom:12px;">
          <button type="button" class="filter-pill ${hgSubSec === "services" ? "active" : ""}" data-cms-hgsec="services">${esc(tC("hgSecServ"))}</button>
          <button type="button" class="filter-pill ${hgSubSec === "kids" ? "active" : ""}" data-cms-hgsec="kids">${esc(tC("hgSecKids"))}</button>
          <button type="button" class="filter-pill ${hgSubSec === "leisure" ? "active" : ""}" data-cms-hgsec="leisure">${esc(tC("hgSecLeis"))}</button>
          <button type="button" class="filter-pill ${hgSubSec === "transport" ? "active" : ""}" data-cms-hgsec="transport">${esc(tC("hgSecTrans"))}</button>
        </div>

        ${(hgSubSec !== "leisure" || editItem) ? `
        <div class="cms-edit-box">
          <div class="form-grid-2">
            <div class="form-group"><label>${esc(tC("hgTitle"))} (${lang.toUpperCase()})</label><input type="text" id="cms-hg-title" class="form-control" value="${editItem ? esc(editItem.title) : ""}" /></div>
            ${hgSubSec === "leisure"
              ? `<div class="form-group"><label>${esc(tC("hgAddr"))}</label><input type="text" id="cms-hg-addr" class="form-control" value="${editItem ? esc(editItem.address || "") : ""}" /></div>`
              : `<div class="form-group"><label>${esc(tC("hgBadge"))} (${lang.toUpperCase()})</label><input type="text" id="cms-hg-badge" class="form-control" value="${editItem ? esc(editItem.badge || "") : ""}" /></div>`}
            <div class="form-group"><label>${esc(tC("hgUrl"))}</label><input type="url" id="cms-hg-url" class="form-control" dir="ltr" value="${editItem ? esc(editItem.url || "") : ""}" /></div>
            ${hgSubSec === "leisure"
              ? `<div class="form-group"><label>${esc(tC("hgPhone"))}</label><input type="text" id="cms-hg-phone" class="form-control" dir="ltr" value="${editItem ? esc(editItem.phone || "") : ""}" /></div>`
              : `<div></div>`}
          </div>
          <div class="form-group"><label>${esc(tC("hgDesc"))} (${lang.toUpperCase()})</label><textarea id="cms-hg-desc" class="form-control" rows="2">${editItem ? esc(editItem.desc) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="cms-hg-save">${editItem ? esc(tC("saveBtn")) : esc(tC("addBtn"))}</button>
            ${editItem ? `<button type="button" class="btn btn-outline btn-sm" id="cms-hg-cancel">${esc(tC("cancelBtn"))}</button>` : ""}
          </div>
        </div>` : ""}

        <div class="table-responsive" style="margin-top:12px;">
          <table class="data-table">
            <thead><tr><th>👁️</th><th>${esc(tC("hgTitle"))}</th><th>${esc(tC("hgDesc"))}</th><th>⚙️</th></tr></thead>
            <tbody>
              ${items.map(it => `
                <tr style="${it.hidden ? "opacity:0.52;" : ""}">
                  <td style="text-align:center;"><input type="checkbox" class="cms-hg-vis" data-key="${esc(it.key)}" data-bi="${it.isBuiltin ? "1" : "0"}" ${!it.hidden ? "checked" : ""} /></td>
                  <td style="white-space:normal;min-width:160px;"><strong>${esc(it.title)}</strong> ${it.hasOverride ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}<br/><small style="color:var(--ink-muted);">${esc(it.badge || "")}</small></td>
                  <td style="white-space:normal;min-width:210px;">${esc(it.desc)}</td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm cms-hg-edit" data-key="${esc(it.key)}">${esc(tC("editBtn"))}</button>
                    ${it.isBuiltin && it.hasOverride ? `<button type="button" class="btn btn-outline btn-sm cms-hg-reset" data-key="${esc(it.key)}">${esc(tC("resetBtn"))}</button>` : ""}
                    ${!it.isBuiltin ? `<button type="button" class="btn btn-danger btn-sm cms-hg-del" data-key="${esc(it.key)}">${esc(tC("delBtn"))}</button>` : ""}
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`;

    bindTextOverrideRows(box, cms, lang);

    box.querySelectorAll("[data-cms-hgsec]").forEach(b => b.addEventListener("click", () => {
      hgSubSec = b.dataset.cmsHgsec;
      editHgKey = "";
      renderAdmCms();
    }));

    const hgSave = document.getElementById("cms-hg-save");
    if (hgSave) hgSave.addEventListener("click", async () => {
      const titleTxt = (document.getElementById("cms-hg-title").value || "").trim();
      const descTxt = (document.getElementById("cms-hg-desc").value || "").trim();
      const urlTxt = (document.getElementById("cms-hg-url").value || "").trim();
      if (!titleTxt || !descTxt) return;
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      hgSave.disabled = true;
      try {
        if (hgSubSec === "leisure" && editItem) {
          const noteMap = await buildLangMap(descTxt, lang, doAuto, editItem.rawDesc);
          const addrTxt = (document.getElementById("cms-hg-addr") && document.getElementById("cms-hg-addr").value || "").trim();
          const phTxt = (document.getElementById("cms-hg-phone") && document.getElementById("cms-hg-phone").value || "").trim();
          ho.leisureOverrides[editItem.key] = { ...(ho.leisureOverrides[editItem.key] || {}), name: titleTxt, address: addrTxt, phone: phTxt, url: urlTxt, note: noteMap };
        } else {
          const ovKey = hgSubSec + "Overrides";
          const cuKey = "custom" + hgSubSec.charAt(0).toUpperCase() + hgSubSec.slice(1);
          const badgeTxt = (document.getElementById("cms-hg-badge") && document.getElementById("cms-hg-badge").value || "").trim();
          const titleMap = await buildLangMap(titleTxt, lang, doAuto, editItem && typeof editItem.rawTitle === "object" ? editItem.rawTitle : {});
          const descMap = await buildLangMap(descTxt, lang, doAuto, editItem && typeof editItem.rawDesc === "object" ? editItem.rawDesc : {});
          const badgeMap = await buildLangMap(badgeTxt, lang, doAuto, editItem && typeof editItem.rawBadge === "object" ? editItem.rawBadge : {});
          if (editItem && editItem.isBuiltin) {
            ho[ovKey][editItem.rawIdx] = { ...(ho[ovKey][editItem.rawIdx] || {}), title: titleMap, desc: descMap, badge: badgeMap, url: urlTxt };
          } else if (editItem) {
            const t = (ho[cuKey] || []).find(x => x.id === editItem.key);
            if (t) Object.assign(t, { title: titleMap, desc: descMap, badge: badgeMap, url: urlTxt });
          } else {
            ho[cuKey].unshift({ id: `hg_${hgSubSec}_${Date.now()}`, title: titleMap, desc: descMap, badge: badgeMap, url: urlTxt, visible: true });
          }
        }
        editHgKey = "";
        saveCms("cms_harstad_save", `${hgSubSec}:${titleTxt}`);
        renderAdmCms();
      } finally {
        hgSave.disabled = false;
      }
    });
    const hgCancel = document.getElementById("cms-hg-cancel");
    if (hgCancel) hgCancel.addEventListener("click", () => { editHgKey = ""; renderAdmCms(); });
    box.querySelectorAll(".cms-hg-edit").forEach(b => b.addEventListener("click", () => { editHgKey = b.dataset.key; renderAdmCms(); }));
    box.querySelectorAll(".cms-hg-reset").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.key;
      if (hgSubSec === "leisure") delete ho.leisureOverrides[k];
      else delete ho[hgSubSec + "Overrides"][k.replace(/^bi_/, "")];
      saveCms("cms_harstad_reset", `${hgSubSec}:${k}`);
      renderAdmCms();
    }));
    box.querySelectorAll(".cms-hg-del").forEach(b => b.addEventListener("click", () => {
      const cuKey = "custom" + hgSubSec.charAt(0).toUpperCase() + hgSubSec.slice(1);
      ho[cuKey] = (ho[cuKey] || []).filter(x => x.id !== b.dataset.key);
      saveCms("cms_harstad_del", `${hgSubSec}:${b.dataset.key}`);
      renderAdmCms();
    }));
    box.querySelectorAll(".cms-hg-vis").forEach(chk => chk.addEventListener("change", () => {
      const k = chk.dataset.key;
      if (hgSubSec === "leisure") {
        ho.leisureOverrides[k] = { ...(ho.leisureOverrides[k] || {}), hidden: !chk.checked };
      } else if (chk.dataset.bi === "1") {
        const rk = k.replace(/^bi_/, "");
        ho[hgSubSec + "Overrides"][rk] = { ...(ho[hgSubSec + "Overrides"][rk] || {}), hidden: !chk.checked };
      } else {
        const cuKey = "custom" + hgSubSec.charAt(0).toUpperCase() + hgSubSec.slice(1);
        const t = (ho[cuKey] || []).find(x => x.id === k);
        if (t) t.visible = chk.checked;
      }
      saveCms("cms_harstad_vis", `${hgSubSec}:${k}:${chk.checked}`);
      renderAdmCms();
    }));
  }

  // ---- SUB-TAB 3: ISLAMIC ENCYCLOPEDIA (34 BUILT-IN ENTRIES + E-NUMBERS) ----
  function renderEncCms(box, cms, lang) {
    if (!window.NKS_ENCYCLOPEDIA_ENTRIES || !window.NKS_ENCYCLOPEDIA_UI || !window.NKS_DIALOGUE_ENTRIES || !window.NKS_SCI_MIRACLES_ENTRIES || !window.NKS_LANG_MIRACLES_ENTRIES) {
      box.innerHTML = `<div class="alert-box alert-info">${esc(tC("loadingEnc"))}</div>`;
      if (typeof window.NKS_ENSURE_ENCYCLOPEDIA === "function") {
        window.NKS_ENSURE_ENCYCLOPEDIA().then(ok => {
          if (ok) renderAdmCms();
          else box.innerHTML = `<div class="alert-box alert-warn">${esc(tC("errLoadEnc"))}</div>`;
        });
      }
      return;
    }

    const eUi = window.NKS_ENCYCLOPEDIA_UI[lang] || window.NKS_ENCYCLOPEDIA_UI.nb || {};
    const fields = [
      { key: "iconLabel",  label: tC("f_e_iconLabel"),          defVal: eUi.iconLabel },
      { key: "modalTitle", label: tC("f_e_modalTitle"),         defVal: eUi.modalTitle },
      { key: "subtitle",   label: tC("f_e_subtitle"),           defVal: eUi.subtitle, multiline: true },
      { key: "qafTitle",   label: tC("f_e_qafTitle"),           defVal: eUi.qafTitle },
      { key: "qafDesc",    label: tC("f_e_qafDesc"),            defVal: eUi.qafDesc, multiline: true },
      { key: "enumTitle",  label: tC("f_e_enumTitle"),          defVal: eUi.enumTitle },
      { key: "disclaimer", label: tC("f_e_disclaimer"),         defVal: eUi.disclaimer, multiline: true }
    ];

    const builtins = [
      ...(Array.isArray(window.NKS_ENCYCLOPEDIA_ENTRIES) ? window.NKS_ENCYCLOPEDIA_ENTRIES : []),
      ...(Array.isArray(window.NKS_DIALOGUE_ENTRIES) ? window.NKS_DIALOGUE_ENTRIES : []),
      ...(Array.isArray(window.NKS_SCI_MIRACLES_ENTRIES) ? window.NKS_SCI_MIRACLES_ENTRIES : []),
      ...(Array.isArray(window.NKS_LANG_MIRACLES_ENTRIES) ? window.NKS_LANG_MIRACLES_ENTRIES : [])
    ];
    const encCatsList = [...new Set(builtins.map(e => e.cat).filter(Boolean))];
    const q = encQuery.trim().toLowerCase();
    const list = builtins.map(e => {
      const ov = cms.encyclopediaOverrides[e.id] || {};
      return {
        ...e,
        title: ov.title || e.title,
        claim: ov.claim || e.claim,
        body: ov.body || e.body,
        scholarQuote: ov.scholarQuote || e.scholarQuote,
        quranRefs: ov.quranRefs !== undefined ? ov.quranRefs : (e.quranRefs || ""),
        hadithRefs: ov.hadithRefs !== undefined ? ov.hadithRefs : (e.hadithRefs || ""),
        sources: ov.sources !== undefined ? ov.sources : (e.sources || ""),
        hidden: !!ov.hidden,
        hasOverride: Object.keys(ov).length > 0
      };
    }).filter(e => (encCatFilter === "all" || e.cat === encCatFilter) && (!q || `${pickLang(e.title, lang)} ${pickLang(e.title, "ar")} ${e.id} ${e.cat}`.toLowerCase().includes(q)));

    const editE = editEncId ? list.find(x => x.id === editEncId) || builtins.find(x => x.id === editEncId) : null;
    const editEov = editE ? (cms.encyclopediaOverrides[editE.id] || {}) : {};

    const builtinEnums = Array.isArray(window.NKS_ENUMBERS_DATA) ? window.NKS_ENUMBERS_DATA : [];
    const allEnums = [
      ...builtinEnums.map(en => {
        const ov = cms.enumOverrides[en.code] || {};
        return {
          key: en.code, code: ov.code || en.code, status: ov.status || en.status,
          info: ov.info || en.info, hidden: !!ov.hidden, isBuiltin: true, hasOverride: Object.keys(ov).length > 0
        };
      }),
      ...(cms.customEnums || []).map(en => ({ ...en, key: en.id, isBuiltin: false, hidden: en.visible === false }))
    ];
    const editEn = editEnumKey ? allEnums.find(x => x.key === editEnumKey) : null;

    box.innerHTML = `
      <div class="cms-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("encTextsHead"))}</h4><button type="button" class="btn btn-gold btn-sm cms-live-preview-btn" data-preview-modal="modal-encyclopedia">${esc(tC("previewBtn"))}</button></div>
        ${renderTextOverrideRowsHtml(cms, "encyclopedia", fields, lang)}
      </div>

      <div class="cms-card" style="margin-top:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("encBuiltHead"))} (${list.length} / ${builtins.length})</h4>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <select id="cms-enc-cat-filter" class="form-control" style="width:auto;min-width:160px;">
              <option value="all" ${encCatFilter === "all" ? "selected" : ""}>${esc(tC("encAllCats"))} (${builtins.length})</option>
              ${encCatsList.map(c => `<option value="${esc(c)}" ${encCatFilter === c ? "selected" : ""}>${esc(c)} (${builtins.filter(x => x.cat === c).length})</option>`).join("")}
            </select>
            <input type="search" id="cms-enc-search" class="form-control" style="max-width:250px;" value="${esc(encQuery)}" placeholder="${esc(tC("encSearchPh"))}" />
          </div>
        </div>

        ${editE ? `
          <div class="cms-edit-box" style="margin-bottom:12px;">
            <div style="font-size:0.78rem;color:#475569;margin-bottom:6px;">ID: <code>${esc(editE.id)}</code> • <code>${esc(editE.cat)}</code></div>
            <div class="form-group"><label>${esc(tC("hgTitle"))} (${lang.toUpperCase()})</label><input type="text" id="cms-e-title" class="form-control" value="${esc(pickLang(editEov.title || editE.title, lang))}" /></div>
            ${(editE.claim || editEov.claim) ? `<div class="form-group"><label>${esc(tC("encClaimLbl"))} (${lang.toUpperCase()})</label><textarea id="cms-e-claim" class="form-control" rows="2">${esc(pickLang(editEov.claim || editE.claim, lang))}</textarea></div>` : ""}
            <div class="form-group"><label>${esc(tC("hgDesc"))} (${lang.toUpperCase()})</label><textarea id="cms-e-body" class="form-control" rows="7">${esc(pickLang(editEov.body || editE.body, lang))}</textarea></div>
            ${(editE.scholarQuote || editEov.scholarQuote) ? `<div class="form-group"><label>${esc(tC("encQuoteLbl"))} (${lang.toUpperCase()})</label><textarea id="cms-e-quote" class="form-control" rows="2">${esc(pickLang((editEov.scholarQuote && editEov.scholarQuote.text) || (editE.scholarQuote && editE.scholarQuote.text), lang))}</textarea></div>` : ""}
            <div class="form-group"><label>${esc(tC("encQuran"))}</label><input type="text" id="cms-e-quran" class="form-control" dir="rtl" value="${esc(editEov.quranRefs !== undefined ? editEov.quranRefs : (editE.quranRefs || ""))}" /></div>
            <div class="form-group"><label>${esc(tC("encHadith"))}</label><input type="text" id="cms-e-hadith" class="form-control" dir="rtl" value="${esc(editEov.hadithRefs !== undefined ? editEov.hadithRefs : (editE.hadithRefs || ""))}" /></div>
            <div class="form-group"><label>${esc(tC("encSources"))}</label><input type="text" id="cms-e-sources" class="form-control" value="${esc(editEov.sources !== undefined ? editEov.sources : (editE.sources || ""))}" /></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="cms-e-save">${esc(tC("saveBtn"))}</button>
              <button type="button" class="btn btn-outline btn-sm" id="cms-e-cancel">${esc(tC("cancelBtn"))}</button>
            </div>
          </div>` : ""}

        <div class="table-responsive" style="max-height:380px;overflow-y:auto;">
          <table class="data-table">
            <thead><tr><th>👁️</th><th>#</th><th>${esc(tC("hgTitle"))}</th><th>⚙️</th></tr></thead>
            <tbody>
              ${list.map(e => `
                <tr style="${e.hidden ? "opacity:0.52;" : ""}">
                  <td style="text-align:center;"><input type="checkbox" class="cms-e-vis" data-id="${esc(e.id)}" ${!e.hidden ? "checked" : ""} /></td>
                  <td><code>${esc(e.cat)}</code></td>
                  <td style="white-space:normal;min-width:220px;"><strong>${esc(e.icon || "📘")} ${esc(pickLang(e.title, lang))}</strong> ${e.hasOverride ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}</td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm cms-e-edit" data-id="${esc(e.id)}">${esc(tC("editBtn"))}</button>
                    ${e.hasOverride ? `<button type="button" class="btn btn-outline btn-sm cms-e-reset" data-id="${esc(e.id)}">${esc(tC("resetBtn"))}</button>` : ""}
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="cms-card" style="margin-top:14px;">
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${esc(tC("enumHead"))}</h4>
        <div class="cms-edit-box">
          <div class="form-grid-2">
            <div class="form-group"><label>${esc(tC("enumCode"))}</label><input type="text" id="cms-en-code" class="form-control" value="${editEn ? esc(editEn.code) : ""}" /></div>
            <div class="form-group"><label>${esc(tC("enumStatus"))}</label>
              <select id="cms-en-status" class="form-control">
                <option value="halal" ${editEn && editEn.status === "halal" ? "selected" : ""}>${esc(tC("stHalal"))}</option>
                <option value="check" ${!editEn || editEn.status === "check" ? "selected" : ""}>${esc(tC("stCheck"))}</option>
                <option value="avoid" ${editEn && editEn.status === "avoid" ? "selected" : ""}>${esc(tC("stAvoid"))}</option>
              </select>
            </div>
          </div>
          <div class="form-group"><label>${esc(tC("enumInfo"))} (${lang.toUpperCase()})</label><textarea id="cms-en-info" class="form-control" rows="2">${editEn ? esc(pickLang(editEn.info, lang)) : ""}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="cms-en-save">${editEn ? esc(tC("saveBtn")) : esc(tC("addBtn"))}</button>
            ${editEn ? `<button type="button" class="btn btn-outline btn-sm" id="cms-en-cancel">${esc(tC("cancelBtn"))}</button>` : ""}
          </div>
        </div>
        <div class="table-responsive" style="margin-top:10px;">
          <table class="data-table">
            <thead><tr><th>👁️</th><th>${esc(tC("enumCode"))}</th><th>${esc(tC("enumStatus"))}</th><th>${esc(tC("enumInfo"))}</th><th>⚙️</th></tr></thead>
            <tbody>
              ${allEnums.map(en => `
                <tr style="${en.hidden ? "opacity:0.52;" : ""}">
                  <td style="text-align:center;"><input type="checkbox" class="cms-en-vis" data-key="${esc(en.key)}" data-bi="${en.isBuiltin ? "1" : "0"}" ${!en.hidden ? "checked" : ""} /></td>
                  <td><strong>${esc(en.code)}</strong> ${en.hasOverride ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}</td>
                  <td>${en.status === "halal" ? esc(tC("stHalal")) : (en.status === "avoid" ? esc(tC("stAvoid")) : esc(tC("stCheck")))}</td>
                  <td style="white-space:normal;min-width:190px;">${esc(pickLang(en.info, lang))}</td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm cms-en-edit" data-key="${esc(en.key)}">${esc(tC("editBtn"))}</button>
                    ${en.isBuiltin && en.hasOverride ? `<button type="button" class="btn btn-outline btn-sm cms-en-reset" data-key="${esc(en.key)}">${esc(tC("resetBtn"))}</button>` : ""}
                    ${!en.isBuiltin ? `<button type="button" class="btn btn-danger btn-sm cms-en-del" data-key="${esc(en.key)}">${esc(tC("delBtn"))}</button>` : ""}
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`;

    bindTextOverrideRows(box, cms, lang);

    const ecSel = document.getElementById("cms-enc-cat-filter");
    if (ecSel) ecSel.addEventListener("change", () => { encCatFilter = ecSel.value || "all"; renderAdmCms(); });
    const esInp = document.getElementById("cms-enc-search");
    if (esInp) esInp.addEventListener("input", () => {
      encQuery = esInp.value;
      if (window._nksCmsSearchTimer) clearTimeout(window._nksCmsSearchTimer);
      window._nksCmsSearchTimer = setTimeout(() => {
        renderAdmCms();
        const fresh = document.getElementById("cms-enc-search");
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      }, 180);
    });

    const eSave = document.getElementById("cms-e-save");
    if (eSave && editE) eSave.addEventListener("click", async () => {
      const tVal = (document.getElementById("cms-e-title").value || "").trim();
      const bVal = (document.getElementById("cms-e-body").value || "").trim();
      const qVal = (document.getElementById("cms-e-quran").value || "").trim();
      const hVal = (document.getElementById("cms-e-hadith").value || "").trim();
      const sVal = (document.getElementById("cms-e-sources").value || "").trim();
      if (!tVal || !bVal) return;
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      eSave.disabled = true;
      try {
        const titleMap = await buildLangMap(tVal, lang, doAuto, editEov.title || editE.title);
        const bodyMap = await buildLangMap(bVal, lang, doAuto, editEov.body || editE.body);
        const claimEl = document.getElementById("cms-e-claim");
        const quoteEl = document.getElementById("cms-e-quote");
        const nextOv = { ...(cms.encyclopediaOverrides[editE.id] || {}), title: titleMap, body: bodyMap, quranRefs: qVal, hadithRefs: hVal, sources: sVal };
        if (claimEl) {
          const cVal = (claimEl.value || "").trim();
          nextOv.claim = await buildLangMap(cVal, lang, doAuto, editEov.claim || editE.claim);
        }
        if (quoteEl) {
          const qtVal = (quoteEl.value || "").trim();
          const prevQ = editEov.scholarQuote || editE.scholarQuote || {};
          nextOv.scholarQuote = {
            author: prevQ.author || {},
            text: await buildLangMap(qtVal, lang, doAuto, prevQ.text || {})
          };
        }
        cms.encyclopediaOverrides[editE.id] = nextOv;
        editEncId = "";
        saveCms("cms_enc_save", editE.id);
        renderAdmCms();
      } finally {
        eSave.disabled = false;
      }
    });
    const eCanc = document.getElementById("cms-e-cancel");
    if (eCanc) eCanc.addEventListener("click", () => { editEncId = ""; renderAdmCms(); });
    box.querySelectorAll(".cms-e-edit").forEach(b => b.addEventListener("click", () => { editEncId = b.dataset.id; renderAdmCms(); }));
    box.querySelectorAll(".cms-e-reset").forEach(b => b.addEventListener("click", () => { delete cms.encyclopediaOverrides[b.dataset.id]; saveCms("cms_enc_reset", b.dataset.id); renderAdmCms(); }));
    box.querySelectorAll(".cms-e-vis").forEach(chk => chk.addEventListener("change", () => {
      cms.encyclopediaOverrides[chk.dataset.id] = { ...(cms.encyclopediaOverrides[chk.dataset.id] || {}), hidden: !chk.checked };
      saveCms("cms_enc_vis", `${chk.dataset.id}:${chk.checked}`);
      renderAdmCms();
    }));

    const enSave = document.getElementById("cms-en-save");
    if (enSave) enSave.addEventListener("click", async () => {
      const codeVal = (document.getElementById("cms-en-code").value || "").trim();
      const stVal = document.getElementById("cms-en-status").value || "check";
      const infoVal = (document.getElementById("cms-en-info").value || "").trim();
      if (!codeVal || !infoVal) return;
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      enSave.disabled = true;
      try {
        const infoMap = await buildLangMap(infoVal, lang, doAuto, editEn ? editEn.info : {});
        if (editEn && editEn.isBuiltin) {
          cms.enumOverrides[editEn.key] = { ...(cms.enumOverrides[editEn.key] || {}), code: codeVal, status: stVal, info: infoMap };
        } else if (editEn) {
          const t = cms.customEnums.find(x => x.id === editEn.key);
          if (t) Object.assign(t, { code: codeVal, status: stVal, info: infoMap });
        } else {
          cms.customEnums.unshift({ id: "en_" + Date.now(), code: codeVal, status: stVal, info: infoMap, visible: true });
        }
        editEnumKey = "";
        saveCms("cms_enum_save", codeVal);
        renderAdmCms();
      } finally {
        enSave.disabled = false;
      }
    });
    const enCanc = document.getElementById("cms-en-cancel");
    if (enCanc) enCanc.addEventListener("click", () => { editEnumKey = ""; renderAdmCms(); });
    box.querySelectorAll(".cms-en-edit").forEach(b => b.addEventListener("click", () => { editEnumKey = b.dataset.key; renderAdmCms(); }));
    box.querySelectorAll(".cms-en-reset").forEach(b => b.addEventListener("click", () => { delete cms.enumOverrides[b.dataset.key]; saveCms("cms_enum_reset", b.dataset.key); renderAdmCms(); }));
    box.querySelectorAll(".cms-en-del").forEach(b => b.addEventListener("click", () => { cms.customEnums = cms.customEnums.filter(x => x.id !== b.dataset.key); saveCms("cms_enum_del", b.dataset.key); renderAdmCms(); }));
    box.querySelectorAll(".cms-en-vis").forEach(chk => chk.addEventListener("change", () => {
      const k = chk.dataset.key;
      if (chk.dataset.bi === "1") cms.enumOverrides[k] = { ...(cms.enumOverrides[k] || {}), hidden: !chk.checked };
      else { const t = cms.customEnums.find(x => x.id === k); if (t) t.visible = chk.checked; }
      saveCms("cms_enum_vis", `${k}:${chk.checked}`);
      renderAdmCms();
    }));
  }

  // ---- SUB-TAB 4: UNIVERSAL SITE TEXT SEARCH & OVERRIDE (ALL NKS_I18N KEYS + MODALS) ----
  // ---- SUB-TAB 4: INTERACTIVE GUIDES (ISLAM, WUDU 10 STEPS, PRAYER 12 STEPS) ----
  function renderGuidesCms(box, cms, lang) {
    if (!window.NKS_INTERACTIVE_GUIDES || !window.NKS_INTERACTIVE_GUIDES.WUDU_STEPS) {
      box.innerHTML = `<div class="alert-box alert-info">${esc(tC("loadingGuides"))}</div>`;
      if (typeof window.NKS_ENSURE_INTERACTIVE_GUIDES === "function") {
        window.NKS_ENSURE_INTERACTIVE_GUIDES().then((ok) => {
          if (ok) renderAdmCms();
          else box.innerHTML = `<div class="alert-box alert-warn">${esc(tC("errLoadGuides"))}</div>`;
        });
      }
      return;
    }

    const IG = window.NKS_INTERACTIVE_GUIDES;
    const gBaseUi = (IG.UI && (IG.UI[lang] || IG.UI.nb)) || {};
    const gOv = cms.guidesOverrides || {};
    const uiOv = gOv.ui || {};
    const uiFields = [
      { key: "hubTitle",        label: tC("f_ig_hubTitle"),        defVal: gBaseUi.hubTitle },
      { key: "hubSub",          label: tC("f_ig_hubSub"),          defVal: gBaseUi.hubSub, multiline: true },
      { key: "islamHeroTitle",  label: tC("f_ig_islamHeroTitle"),  defVal: gBaseUi.islamHeroTitle },
      { key: "islamHeroBody",   label: tC("f_ig_islamHeroBody"),   defVal: gBaseUi.islamHeroBody, multiline: true },
      { key: "shahadahTitle",   label: tC("f_ig_shahadahTitle"),   defVal: gBaseUi.shahadahTitle },
      { key: "shahadahMeaning", label: tC("f_ig_shahadahMeaning"), defVal: gBaseUi.shahadahMeaning, multiline: true },
      { key: "certTitle",       label: tC("f_ig_certTitle"),       defVal: gBaseUi.certTitle },
      { key: "certBody",        label: tC("f_ig_certBody"),        defVal: gBaseUi.certBody, multiline: true },
      { key: "day1Title",       label: tC("f_ig_day1Title"),       defVal: gBaseUi.day1Title },
      { key: "qiblaNote",       label: tC("f_ig_qiblaNote"),       defVal: gBaseUi.qiblaNote, multiline: true }
    ];

    const stepsRaw = igSubKind === "prayer" ? (IG.PRAYER_STEPS || []) : (IG.WUDU_STEPS || []);
    const kindOv = gOv[igSubKind] || {};
    const stepsList = stepsRaw.map((st) => {
      const ov = kindOv[String(st.num)] || {};
      return {
        ...st,
        title: ov.title || st.title,
        desc: ov.desc || st.desc,
        meaning: ov.meaning || st.meaning,
        arabic: ov.arabic !== undefined ? ov.arabic : (st.arabic || ""),
        translit: ov.translit !== undefined ? ov.translit : (st.translit || ""),
        proof: ov.proof !== undefined ? ov.proof : (st.proof || ""),
        source: ov.source !== undefined ? ov.source : (st.source || ""),
        hasOverride: Object.keys(ov).length > 0
      };
    });
    const editSt = editIgStepNum ? stepsList.find(s => String(s.num) === String(editIgStepNum)) : null;
    const editStOv = editSt ? (kindOv[String(editSt.num)] || {}) : {};

    box.innerHTML = `
      <div class="cms-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("igTextsHead"))}</h4><button type="button" class="btn btn-gold btn-sm cms-live-preview-btn" data-preview-modal="modal-encyclopedia" data-preview-guide="islam">${esc(tC("previewBtn"))}</button></div>
        <div class="cms-fields-stack">
          ${uiFields.map((f) => {
            const curVal = (uiOv[f.key] && pickLang(uiOv[f.key], lang)) || f.defVal || "";
            const hasOv = Boolean(uiOv[f.key] && Object.keys(uiOv[f.key]).length);
            return `
              <div class="cms-field-row">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                  <label style="font-weight:700;font-size:0.84rem;color:var(--andalus-deep);">${esc(f.label)} (${lang.toUpperCase()}) ${hasOv ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}</label>
                  <div style="display:flex;gap:5px;">
                    <button type="button" class="btn btn-primary btn-sm cms-ig-ui-save" data-ig-key="${esc(f.key)}">${esc(tC("saveBtn"))}</button>
                    ${hasOv ? `<button type="button" class="btn btn-outline btn-sm cms-ig-ui-reset" data-ig-key="${esc(f.key)}">${esc(tC("resetBtn"))}</button>` : ""}
                  </div>
                </div>
                ${f.multiline
                  ? `<textarea class="form-control cms-ig-ui-inp" data-ig-key="${esc(f.key)}" rows="2">${esc(curVal)}</textarea>`
                  : `<input type="text" class="form-control cms-ig-ui-inp" data-ig-key="${esc(f.key)}" value="${esc(curVal)}" />`}
              </div>`;
          }).join("")}
        </div>
      </div>

      <div class="cms-card" style="margin-top:14px;">
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${esc(tC("igImgsHead"))}</h4>
        <div class="form-grid-2">
          ${[
            ["islamWelcome", tC("igImgWelcome"), "images/guides/islam-welcome.webp"],
            ["islamQuran",   tC("igImgQuran"),   "images/guides/islam-quran.webp"],
            ["wuduPoster",   tC("igImgWuduP"),   `images/guides/posters/wudu-poster-${lang}.webp`],
            ["prayerPoster", tC("igImgPrayP"),   `images/guides/posters/prayer-poster-${lang}.webp`]
          ].map(([ik, ilbl, defP]) => {
            const curI = (gOv.images && gOv.images[ik]) || "";
            return `
              <div class="form-group" style="border:1px solid #e2e8f0;border-radius:10px;padding:9px;background:#fafcff;">
                <label style="font-weight:700;font-size:0.82rem;">${esc(ilbl)} ${curI ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}</label>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:5px;">
                  <img src="${esc((core().safeMediaUrl || (x => x))(curI || defP))}" alt="" style="width:72px;height:48px;object-fit:cover;border-radius:6px;border:1px solid #cbd7e6;" />
                  <input type="file" class="form-control cms-ig-global-img" data-img-key="${ik}" accept="image/*" style="max-width:210px;font-size:0.78rem;" />
                  ${curI ? `<button type="button" class="btn btn-outline btn-sm cms-ig-global-img-clr" data-img-key="${ik}">${esc(tC("resetBtn"))}</button>` : ""}
                </div>
              </div>`;
          }).join("")}
        </div>
      </div>

            <div class="cms-card" style="margin-top:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("igStepsHead"))}</h4>
          <div class="filter-pills" style="margin:0;">
            <button type="button" class="filter-pill ${igSubKind === "wudu" ? "active" : ""}" data-ig-kind-tab="wudu">${esc(tC("igTabWudu"))}</button>
            <button type="button" class="filter-pill ${igSubKind === "prayer" ? "active" : ""}" data-ig-kind-tab="prayer">${esc(tC("igTabPrayer"))}</button>
          </div>
        </div>

        ${editSt ? `
          <div class="cms-edit-box" style="margin-bottom:12px;">
            <div style="font-size:0.8rem;color:#475569;margin-bottom:6px;"><strong>#${esc(editSt.num)}</strong> • <code>${esc(igSubKind)}</code></div>
            <div class="form-group">
              <label>${esc(tC("igStepImgLbl"))}</label>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <img src="${esc((core().safeMediaUrl || (x => x))(_cmsDraftIgStImg === "__CLEAR__" ? editSt.img : (_cmsDraftIgStImg || editStOv.img || editSt.img)))}" alt="" style="width:92px;height:56px;object-fit:cover;border-radius:7px;border:1px solid #cbd7e6;" />
                <input type="file" id="cms-ig-st-img-file" accept="image/*" class="form-control" style="max-width:260px;" />
                ${(editStOv.img || (_cmsDraftIgStImg && _cmsDraftIgStImg !== "__CLEAR__")) ? `<button type="button" class="btn btn-outline btn-sm" id="cms-ig-st-img-clear">${esc(tC("stImgClear"))}</button>` : ""}
              </div>
            </div>
            <div class="form-group"><label>${esc(tC("hgTitle"))} (${lang.toUpperCase()})</label><input type="text" id="cms-ig-st-title" class="form-control" value="${esc(pickLang(editStOv.title || editSt.title, lang))}" /></div>
            <div class="form-group"><label>${esc(tC("hgDesc"))} (${lang.toUpperCase()})</label><textarea id="cms-ig-st-desc" class="form-control" rows="3">${esc(pickLang(editStOv.desc || editSt.desc, lang))}</textarea></div>
            <div class="form-grid-2">
              <div class="form-group"><label>${esc(tC("igArabicLbl"))}</label><input type="text" id="cms-ig-st-ar" class="form-control" dir="rtl" value="${esc(editSt.arabic || "")}" /></div>
              <div class="form-group"><label>${esc(tC("igTranslitLbl"))}</label><input type="text" id="cms-ig-st-tr" class="form-control" dir="ltr" value="${esc(editSt.translit || "")}" /></div>
            </div>
            <div class="form-group"><label>${esc(tC("igMeaningLbl"))} (${lang.toUpperCase()})</label><input type="text" id="cms-ig-st-mean" class="form-control" value="${esc(pickLang(editStOv.meaning || editSt.meaning, lang))}" /></div>
            <div class="form-grid-2">
              <div class="form-group"><label>${esc(tC("igProofLbl"))}</label><input type="text" id="cms-ig-st-proof" class="form-control" dir="rtl" value="${esc(editSt.proof || "")}" /></div>
              <div class="form-group"><label>${esc(tC("igSourceLbl"))}</label><input type="text" id="cms-ig-st-source" class="form-control" value="${esc(editSt.source || "")}" /></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="cms-ig-st-save">${esc(tC("saveBtn"))}</button>
              <button type="button" class="btn btn-outline btn-sm" id="cms-ig-st-cancel">${esc(tC("cancelBtn"))}</button>
            </div>
          </div>` : ""}

        <div class="table-responsive">
          <table class="data-table">
            <thead><tr><th>#</th><th>${esc(tC("hgTitle"))}</th><th>${esc(tC("igArabicLbl"))}</th><th>⚙️</th></tr></thead>
            <tbody>
              ${stepsList.map(st => `
                <tr>
                  <td><strong>${esc(st.num)}</strong></td>
                  <td style="white-space:normal;min-width:200px;"><strong>${esc(pickLang(st.title, lang))}</strong> ${st.hasOverride ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}</td>
                  <td dir="rtl" style="white-space:normal;max-width:200px;font-size:0.84rem;">${esc(st.arabic || "—")}</td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm cms-ig-st-edit" data-num="${esc(st.num)}">${esc(tC("editBtn"))}</button>
                    ${st.hasOverride ? `<button type="button" class="btn btn-outline btn-sm cms-ig-st-reset" data-num="${esc(st.num)}">${esc(tC("resetBtn"))}</button>` : ""}
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`;

    box.querySelectorAll(".cms-ig-ui-save").forEach(btn => btn.addEventListener("click", async () => {
      const k = btn.dataset.igKey;
      const inp = box.querySelector(`.cms-ig-ui-inp[data-ig-key="${k}"]`);
      if (!k || !inp) return;
      const val = (inp.value || "").trim();
      if (!val) return;
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      btn.disabled = true;
      try {
        cms.guidesOverrides.ui[k] = await buildLangMap(val, lang, doAuto, cms.guidesOverrides.ui[k] || {});
        saveCms("cms_guides_ui_save", k);
        renderAdmCms();
      } finally {
        btn.disabled = false;
      }
    }));

    box.querySelectorAll(".cms-ig-ui-reset").forEach(btn => btn.addEventListener("click", () => {
      delete cms.guidesOverrides.ui[btn.dataset.igKey];
      saveCms("cms_guides_ui_reset", btn.dataset.igKey);
      renderAdmCms();
    }));

    box.querySelectorAll("[data-ig-kind-tab]").forEach(btn => btn.addEventListener("click", () => {
      igSubKind = btn.dataset.igKindTab || "wudu";
      editIgStepNum = "";
      renderAdmCms();
    }));

    box.querySelectorAll(".cms-ig-st-edit").forEach(btn => btn.addEventListener("click", () => {
      editIgStepNum = btn.dataset.num || "";
      _cmsDraftIgStImg = "";
      renderAdmCms();
    }));

    box.querySelectorAll(".cms-ig-st-reset").forEach(btn => btn.addEventListener("click", () => {
      delete cms.guidesOverrides[igSubKind][String(btn.dataset.num)];
      saveCms("cms_guides_step_reset", `${igSubKind}#${btn.dataset.num}`);
      renderAdmCms();
    }));

    box.querySelectorAll(".cms-ig-global-img").forEach(inp => inp.addEventListener("change", (e) => {
      const k = inp.dataset.imgKey;
      if (k && e.target.files[0]) readCmsImageFile(e.target.files[0], 1400, async (d) => {
        cms.guidesOverrides.images[k] = await uploadCmsImage(d, "guides", `${k}-${Date.now()}.webp`);
        saveCms("cms_guides_img_save", k);
        renderAdmCms();
      });
    }));
    box.querySelectorAll(".cms-ig-global-img-clr").forEach(btn => btn.addEventListener("click", () => {
      delete cms.guidesOverrides.images[btn.dataset.imgKey];
      saveCms("cms_guides_img_reset", btn.dataset.imgKey);
      renderAdmCms();
    }));
    const igStImgInp = document.getElementById("cms-ig-st-img-file");
    if (igStImgInp) igStImgInp.addEventListener("change", (e) => {
      if (e.target.files[0]) readCmsImageFile(e.target.files[0], 1100, async (d) => {
        _cmsDraftIgStImg = await uploadCmsImage(d, "guides", `${igSubKind}-${editIgStepNum}-${Date.now()}.webp`);
        renderAdmCms();
      });
    });
    const igStImgClr = document.getElementById("cms-ig-st-img-clear");
    if (igStImgClr) igStImgClr.addEventListener("click", () => { _cmsDraftIgStImg = "__CLEAR__"; renderAdmCms(); });
        const stCancel = document.getElementById("cms-ig-st-cancel");
    if (stCancel) stCancel.addEventListener("click", () => { editIgStepNum = ""; _cmsDraftIgStImg = ""; renderAdmCms(); });

    const stSave = document.getElementById("cms-ig-st-save");
    if (stSave && editSt) stSave.addEventListener("click", async () => {
      const tVal = (document.getElementById("cms-ig-st-title").value || "").trim();
      const dVal = (document.getElementById("cms-ig-st-desc").value || "").trim();
      const mVal = (document.getElementById("cms-ig-st-mean").value || "").trim();
      const arVal = (document.getElementById("cms-ig-st-ar").value || "").trim();
      const trVal = (document.getElementById("cms-ig-st-tr").value || "").trim();
      const prVal = (document.getElementById("cms-ig-st-proof").value || "").trim();
      const srVal = (document.getElementById("cms-ig-st-source").value || "").trim();
      if (!tVal || !dVal) return;
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      stSave.disabled = true;
      try {
        const titleMap = await buildLangMap(tVal, lang, doAuto, editStOv.title || editSt.title);
        const descMap = await buildLangMap(dVal, lang, doAuto, editStOv.desc || editSt.desc);
        const meanMap = mVal ? await buildLangMap(mVal, lang, doAuto, editStOv.meaning || editSt.meaning || {}) : (editStOv.meaning || editSt.meaning || {});
        const finalStepImg = _cmsDraftIgStImg === "__CLEAR__" ? "" : (_cmsDraftIgStImg || editStOv.img || "");
        const stepEntry = {
          title: titleMap,
          desc: descMap,
          meaning: meanMap,
          arabic: arVal,
          translit: trVal,
          proof: prVal,
          source: srVal
        };
        if (finalStepImg) stepEntry.img = finalStepImg;
        cms.guidesOverrides[igSubKind][String(editSt.num)] = stepEntry;
        editIgStepNum = "";
        _cmsDraftIgStImg = "";
        saveCms("cms_guides_step_save", `${igSubKind}#${editSt.num}`);
        renderAdmCms();
      } finally {
        stSave.disabled = false;
      }
    });
  }

    // ---- SUB-TAB 5: BRAND LOGO, GDPR PRIVACY, JANAZAH, ZAKAT, DONATE, CONTACT, MEMBERSHIP & BYLAWS ----
  function renderPagesAndLegalCms(box, cms, lang) {
    const needLoads = [];
    if (!window.__NKS_MOD_CONTACT_JANAZAH && typeof window.NKS_ENSURE_CONTACT_JANAZAH === "function") needLoads.push(window.NKS_ENSURE_CONTACT_JANAZAH());
    if (!window.__NKS_MOD_ZAKAT && typeof window.NKS_ENSURE_ZAKAT === "function") needLoads.push(window.NKS_ENSURE_ZAKAT());
    if (!window.__NKS_MOD_MEM_DONATE && typeof window.NKS_ENSURE_MEM_DONATE === "function") needLoads.push(window.NKS_ENSURE_MEM_DONATE());
    if (!window.NKS_BYLAWS && typeof window.NKS_ENSURE_BYLAWS === "function") needLoads.push(window.NKS_ENSURE_BYLAWS());
    if (needLoads.length) {
      box.innerHTML = `<div class="alert-box alert-info">${esc(tC("loadingMod"))}</div>`;
      Promise.all(needLoads).then(() => renderAdmCms());
      return;
    }

    const safeUrl = core().safeMediaUrl || ((x) => x);
    const curLogo = cms.brandLogo ? safeUrl(cms.brandLogo) : "images/logo-main.png?v=11.76";
    const privDef = (window.NKS_PRIVACY_HTML && (window.NKS_PRIVACY_HTML[lang] || window.NKS_PRIVACY_HTML.nb)) || "";
    const privCur = (cms.privacyHtml && pickLang(cms.privacyHtml, lang)) || privDef;
    const hasPrivOv = Boolean(cms.privacyHtml && Object.keys(cms.privacyHtml).length);

    const cjDef = (window.__NKS_MOD_CONTACT_JANAZAH && window.__NKS_MOD_CONTACT_JANAZAH.getDefaults) ? window.__NKS_MOD_CONTACT_JANAZAH.getDefaults(lang) : { janazah: {}, contact: {} };
    const jzDef = cjDef.janazah || {};
    const ctDef = cjDef.contact || {};
    const zkDef = (window.__NKS_MOD_ZAKAT && window.__NKS_MOD_ZAKAT.getDefaults) ? window.__NKS_MOD_ZAKAT.getDefaults(lang) : {};
    const mdDef = (window.__NKS_MOD_MEM_DONATE && window.__NKS_MOD_MEM_DONATE.getDefaults) ? window.__NKS_MOD_MEM_DONATE.getDefaults(lang) : { donateRecurring: {}, membershipPortal: {} };
    const drDef = mdDef.donateRecurring || {};
    const mpDef = mdDef.membershipPortal || {};

    const jzFields = [
      { key: "ayah", label: "Janazah Ayah / Verse", defVal: jzDef.ayah },
      { key: "contactHead", label: "Contact Heading", defVal: jzDef.contactHead },
      { key: "cemHead", label: "Cemetery Heading", defVal: jzDef.cemHead },
      { key: "stepsHead", label: "Steps Heading", defVal: jzDef.stepsHead }
    ];
    const jzSteps = Array.isArray(jzDef.steps) ? jzDef.steps : [];
    const jzStepOv = cms.janazahStepsOverrides || {};

    const zkFields = [
      { key: "tabMal", label: "Zakat al-Mal Tab", defVal: zkDef.tabMal },
      { key: "tabFitr", label: "Zakat al-Fitr Tab", defVal: zkDef.tabFitr },
      { key: "nisabBasis", label: "Nisab Basis Label", defVal: zkDef.nisabBasis },
      { key: "statusDue", label: "Zakat Due Message", defVal: zkDef.statusDue },
      { key: "statusBelow", label: "Below Nisab Message", defVal: zkDef.statusBelow }
    ];
    const drFields = [
      { key: "heroTitle", label: "Recurring Giving Title", defVal: drDef.heroTitle },
      { key: "heroDesc", label: "Recurring Giving Description", defVal: drDef.heroDesc, multiline: true },
      { key: "bankHead", label: "Bank Transfer Heading", defVal: drDef.bankHead },
      { key: "bankSteps", label: "Bank Transfer Steps", defVal: drDef.bankSteps, multiline: true },
      { key: "vippsHead", label: "Vipps Recurring Heading", defVal: drDef.vippsHead }
    ];
    const ctFields = [
      { key: "allReqNote", label: "Contact Form Required Note", defVal: ctDef.allReqNote },
      { key: "helpNote", label: "Confidential Help Note", defVal: ctDef.helpNote, multiline: true },
      { key: "sentOk", label: "Contact Confirmation Message", defVal: ctDef.sentOk }
    ];
    const mpFields = [
      { key: "welcomeTitle", label: "Membership Welcome Title", defVal: mpDef.welcomeTitle },
      { key: "welcomeBody", label: "Membership Welcome & Appreciation Text", defVal: mpDef.welcomeBody, multiline: true },
      { key: "fRegNb", label: "Dual-Membership Legal Warning (No 2 Communities)", defVal: mpDef.fRegNb, multiline: true },
      { key: "langRuleNote", label: "Paper Form Language Rule Notice (Preview vs Norwegian PDF)", defVal: mpDef.langRuleNote, multiline: true },
      { key: "prefillPrivNote", label: "Pre-fill Local GDPR Privacy Notice", defVal: mpDef.prefillPrivNote, multiline: true },
      { key: "fRegSub", label: "Registration Form Intro Text", defVal: mpDef.fRegSub, multiline: true },
      { key: "chkExcl", label: "Declaration: Not Registered in Another Community", defVal: mpDef.chkExcl, multiline: true },
      { key: "chkGdpr", label: "Declaration: GDPR & Faith Communities Act Consent", defVal: mpDef.chkGdpr, multiline: true },
      { key: "age15Note", label: "15-Year Age & Guardian Signature Rule", defVal: mpDef.age15Note, multiline: true },
      { key: "fWdSub", label: "Withdrawal Form Intro Text", defVal: mpDef.fWdSub, multiline: true },
      { key: "chkWdConf", label: "Withdrawal Confirmation Declaration", defVal: mpDef.chkWdConf, multiline: true },
      { key: "submitWhereHead", label: "Submission Instructions Heading", defVal: mpDef.submitWhereHead },
      { key: "submitWhereBody", label: "Paper Form Submission Instructions", defVal: mpDef.submitWhereBody, multiline: true },
      { key: "newcomerHead", label: "Newcomer & Quran School Reminder Heading", defVal: mpDef.newcomerHead },
      { key: "newcomerBody", label: "Newcomer & Quran School Reminder Text", defVal: mpDef.newcomerBody, multiline: true },
      { key: "frozenHead", label: "Frozen Electronic Membership Heading", defVal: mpDef.frozenHead },
      { key: "confirmRegBtn", label: "Online Membership Confirm Button", defVal: mpDef.confirmRegBtn },
      { key: "confirmWBtn", label: "Online Withdraw Confirm Button", defVal: mpDef.confirmWBtn }
    ];

    const isSuper = typeof core().isSuperAdmin === "function" ? core().isSuperAdmin() : false;
    const bylLangs = (window.NKS_BYLAWS && window.NKS_BYLAWS.languages) || {};
    const bylChapters = bylLangs[lang] || bylLangs.nb || [];
    const activeCh = bylChapters.find(c => String(c.roman || c.num) === String(bylEditChap)) || bylChapters[0] || null;
    const chKey = activeCh ? String(activeCh.roman || activeCh.num) : "I";
    const chOv = (cms.bylawsOverrides && cms.bylawsOverrides[chKey]) || {};

    box.innerHTML = `
      <!-- 1. Brand Logo -->
      <div class="cms-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("logoHead"))}</h4><button type="button" class="btn btn-gold btn-sm cms-live-preview-btn" data-preview-modal="modal-about">${esc(tC("previewBtn"))}</button></div>
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
          <img src="${esc(curLogo)}" alt="Logo" style="width:68px;height:68px;object-fit:contain;border-radius:12px;border:1.5px solid #c99738;background:#fff;padding:4px;" />
          <label class="btn btn-primary btn-sm" style="margin:0;cursor:pointer;">${esc(tC("logoUpload"))}<input type="file" id="cms-brand-logo-file" accept="image/*" style="display:none;" /></label>
          ${cms.brandLogo ? `<button type="button" class="btn btn-outline btn-sm" id="cms-brand-logo-reset">${esc(tC("logoReset"))}</button>` : ""}
        </div>
      </div>

      <!-- 2. GDPR Privacy Policy -->
      <div class="cms-card" style="margin-top:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
          <h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("privHead"))} (${lang.toUpperCase()}) ${hasPrivOv ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}</h4>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-gold btn-sm cms-live-preview-btn" data-preview-modal="modal-privacy">${esc(tC("previewBtn"))}</button><button type="button" class="btn btn-primary btn-sm" id="cms-priv-save">${esc(tC("saveBtn"))}</button>
            ${hasPrivOv ? `<button type="button" class="btn btn-outline btn-sm" id="cms-priv-reset">${esc(tC("resetBtn"))}</button>` : ""}
          </div>
        </div>
        <p style="font-size:0.8rem;color:var(--ink-muted);margin:0 0 8px;">${esc(tC("privHint"))}</p>
        <textarea id="cms-priv-txt" class="form-control" rows="8">${esc(privCur)}</textarea>
      </div>

      <!-- 3. Janazah & Burial Guide Texts + Procedural Steps -->
      <div class="cms-card" style="margin-top:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("jzHead"))}</h4><button type="button" class="btn btn-gold btn-sm cms-live-preview-btn" data-preview-modal="modal-janazah">${esc(tC("previewBtn"))}</button></div>
        ${renderTextOverrideRowsHtml(cms, "janazah", jzFields, lang)}
        <h5 style="margin:14px 0 8px;color:var(--andalus-deep);">${esc(tC("jzStepsLbl"))} (${jzSteps.length})</h5>
        <div class="cms-fields-stack">
          ${jzSteps.map((st, idx) => {
            const ov = jzStepOv[String(idx)] || {};
            const curT = (ov.t && pickLang(ov.t, lang)) || st.t || "";
            const curD = (ov.d && pickLang(ov.d, lang)) || st.d || "";
            const hasO = Boolean(ov.t || ov.d);
            return `
              <div class="cms-field-row" style="border:1px solid #e2e8f0;border-radius:9px;padding:9px;background:#fafcff;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
                  <strong style="font-size:0.84rem;color:var(--andalus-deep);">#${idx + 1} (${lang.toUpperCase()}) ${hasO ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}</strong>
                  <div style="display:flex;gap:5px;">
                    <button type="button" class="btn btn-primary btn-sm cms-jz-st-save" data-idx="${idx}">${esc(tC("saveBtn"))}</button>
                    ${hasO ? `<button type="button" class="btn btn-outline btn-sm cms-jz-st-reset" data-idx="${idx}">${esc(tC("resetBtn"))}</button>` : ""}
                  </div>
                </div>
                <input type="text" class="form-control cms-jz-st-t" data-idx="${idx}" value="${esc(curT)}" style="margin-bottom:5px;" />
                <textarea class="form-control cms-jz-st-d" data-idx="${idx}" rows="2">${esc(curD)}</textarea>
              </div>`;
          }).join("")}
        </div>
      </div>

      <!-- 4. Zakat, Recurring Donate, Contact & Membership Guidance Texts -->
      <div class="cms-card" style="margin-top:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("svcHead"))}</h4><div style="display:flex;gap:5px;flex-wrap:wrap;"><button type="button" class="btn btn-outline btn-sm cms-live-preview-btn" data-preview-modal="modal-zakat">🧮 ${esc(tC("previewBtn"))}</button><button type="button" class="btn btn-outline btn-sm cms-live-preview-btn" data-preview-modal="modal-donate">💛 ${esc(tC("previewBtn"))}</button><button type="button" class="btn btn-outline btn-sm cms-live-preview-btn" data-preview-modal="modal-contact">✉️ ${esc(tC("previewBtn"))}</button><button type="button" class="btn btn-outline btn-sm cms-live-preview-btn" data-preview-modal="modal-membership">🔐 ${esc(tC("previewBtn"))}</button></div></div>
        ${renderTextOverrideRowsHtml(cms, "zakatPage", zkFields, lang)}
        <hr style="margin:12px 0;border:none;border-top:1px dashed #cbd7e6;" />
        ${renderTextOverrideRowsHtml(cms, "donateRecurring", drFields, lang)}
        <hr style="margin:12px 0;border:none;border-top:1px dashed #cbd7e6;" />
        ${renderTextOverrideRowsHtml(cms, "contactPage", ctFields, lang)}
        <hr style="margin:12px 0;border:none;border-top:1px dashed #cbd7e6;" />
        ${renderTextOverrideRowsHtml(cms, "membershipPortal", mpFields, lang)}
      </div>

      <!-- 5. Official Bylaws (Super-Admin Only) -->
      <div class="cms-card" style="margin-top:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("bylHead"))}</h4><button type="button" class="btn btn-gold btn-sm cms-live-preview-btn" data-preview-modal="modal-bylaws">${esc(tC("previewBtn"))}</button></div>
        ${!isSuper ? `<div class="alert-box alert-warn" style="margin:0;">${esc(tC("bylLock"))}</div>` : `
          <div class="form-group">
            <label style="font-weight:700;">${esc(tC("bylChapLbl"))}</label>
            <select id="cms-byl-chap-sel" class="form-control" style="max-width:460px;">
              ${bylChapters.map(ch => `<option value="${esc(String(ch.roman || ch.num))}" ${String(ch.roman || ch.num) === chKey ? "selected" : ""}>${["ar","ur","fa","ps"].includes(lang) ? "\u200F" : ""}${esc(ch.title)}</option>`).join("")}
            </select>
          </div>
          ${activeCh ? `
            <div class="cms-field-row" style="margin-bottom:10px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                <label style="font-weight:700;font-size:0.84rem;">${esc(tC("bylChapTitle"))} (${lang.toUpperCase()}) ${chOv.title ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}</label>
                <div style="display:flex;gap:5px;">
                  <button type="button" class="btn btn-primary btn-sm" id="cms-byl-title-save">${esc(tC("saveBtn"))}</button>
                  ${chOv.title ? `<button type="button" class="btn btn-outline btn-sm" id="cms-byl-title-reset">${esc(tC("resetBtn"))}</button>` : ""}
                </div>
              </div>
              <input type="text" id="cms-byl-title-inp" class="form-control" value="${esc((chOv.title && pickLang(chOv.title, lang)) || activeCh.title)}" />
            </div>
            <div class="cms-fields-stack">
              ${(activeCh.clauses || []).map(cl => {
                const cOv = chOv.clauses && chOv.clauses[String(cl.num)];
                const curTxt = (cOv && pickLang(cOv, lang)) || cl.text || "";
                return `
                  <div class="cms-field-row">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                      <label style="font-weight:700;font-size:0.83rem;">${esc(tC("bylClauseLbl"))} #${esc(cl.num)} (${lang.toUpperCase()}) ${cOv ? `<span class="cms-custom-pill">${esc(tC("customBadge"))}</span>` : ""}</label>
                      <div style="display:flex;gap:5px;">
                        <button type="button" class="btn btn-primary btn-sm cms-byl-cl-save" data-cl="${esc(cl.num)}">${esc(tC("saveBtn"))}</button>
                        ${cOv ? `<button type="button" class="btn btn-outline btn-sm cms-byl-cl-reset" data-cl="${esc(cl.num)}">${esc(tC("resetBtn"))}</button>` : ""}
                      </div>
                    </div>
                    <textarea class="form-control cms-byl-cl-inp" data-cl="${esc(cl.num)}" rows="2">${esc(curTxt)}</textarea>
                  </div>`;
              }).join("")}
            </div>
          ` : ""}
        `}
      </div>`;

    bindTextOverrideRows(box, cms, lang);

    const logoInp = document.getElementById("cms-brand-logo-file");
    if (logoInp) logoInp.addEventListener("change", (e) => {
      if (e.target.files[0]) readCmsImageFile(e.target.files[0], 512, async (d) => {
        cms.brandLogo = await uploadCmsImage(d, "brand", `logo-${Date.now()}.webp`);
        saveCms("cms_brand_logo_save", "custom");
        renderAdmCms();
      });
    });
    const logoRst = document.getElementById("cms-brand-logo-reset");
    if (logoRst) logoRst.addEventListener("click", () => {
      delete cms.brandLogo;
      saveCms("cms_brand_logo_reset", "default");
      renderAdmCms();
    });

    const privSave = document.getElementById("cms-priv-save");
    if (privSave) privSave.addEventListener("click", async () => {
      const val = (document.getElementById("cms-priv-txt").value || "").trim();
      if (!val) return;
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      privSave.disabled = true;
      try {
        cms.privacyHtml = await buildLangMap(val, lang, doAuto, cms.privacyHtml || {});
        saveCms("cms_privacy_save", lang);
        renderAdmCms();
      } finally { privSave.disabled = false; }
    });
    const privRst = document.getElementById("cms-priv-reset");
    if (privRst) privRst.addEventListener("click", () => {
      delete cms.privacyHtml;
      saveCms("cms_privacy_reset", "default");
      renderAdmCms();
    });

    box.querySelectorAll(".cms-jz-st-save").forEach(btn => btn.addEventListener("click", async () => {
      const idx = btn.dataset.idx;
      const tInp = box.querySelector(`.cms-jz-st-t[data-idx="${idx}"]`);
      const dInp = box.querySelector(`.cms-jz-st-d[data-idx="${idx}"]`);
      if (!tInp || !dInp) return;
      const tv = (tInp.value || "").trim(), dv = (dInp.value || "").trim();
      if (!tv || !dv) return;
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      btn.disabled = true;
      try {
        const prev = cms.janazahStepsOverrides[idx] || {};
        cms.janazahStepsOverrides[idx] = {
          t: await buildLangMap(tv, lang, doAuto, prev.t || {}),
          d: await buildLangMap(dv, lang, doAuto, prev.d || {})
        };
        saveCms("cms_janazah_step_save", `#${Number(idx) + 1}`);
        renderAdmCms();
      } finally { btn.disabled = false; }
    }));
    box.querySelectorAll(".cms-jz-st-reset").forEach(btn => btn.addEventListener("click", () => {
      delete cms.janazahStepsOverrides[btn.dataset.idx];
      saveCms("cms_janazah_step_reset", `#${Number(btn.dataset.idx) + 1}`);
      renderAdmCms();
    }));

    const chapSel = document.getElementById("cms-byl-chap-sel");
    if (chapSel) chapSel.addEventListener("change", () => { bylEditChap = chapSel.value || "I"; renderAdmCms(); });
    const bylTSave = document.getElementById("cms-byl-title-save");
    if (bylTSave && isSuper) bylTSave.addEventListener("click", async () => {
      const val = (document.getElementById("cms-byl-title-inp").value || "").trim();
      if (!val) return;
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      bylTSave.disabled = true;
      try {
        cms.bylawsOverrides[chKey] = cms.bylawsOverrides[chKey] || { clauses: {} };
        cms.bylawsOverrides[chKey].title = await buildLangMap(val, lang, doAuto, cms.bylawsOverrides[chKey].title || {});
        saveCms("cms_bylaws_title_save", chKey);
        renderAdmCms();
      } finally { bylTSave.disabled = false; }
    });
    const bylTRst = document.getElementById("cms-byl-title-reset");
    if (bylTRst && isSuper) bylTRst.addEventListener("click", () => {
      if (cms.bylawsOverrides[chKey]) delete cms.bylawsOverrides[chKey].title;
      saveCms("cms_bylaws_title_reset", chKey);
      renderAdmCms();
    });
    box.querySelectorAll(".cms-byl-cl-save").forEach(btn => btn.addEventListener("click", async () => {
      if (!isSuper) return;
      const clNum = btn.dataset.cl;
      const inp = box.querySelector(`.cms-byl-cl-inp[data-cl="${clNum}"]`);
      if (!inp) return;
      const val = (inp.value || "").trim();
      if (!val) return;
      const autoChk = document.getElementById("cms-auto-tr-chk");
      const doAuto = !autoChk || autoChk.checked;
      btn.disabled = true;
      try {
        cms.bylawsOverrides[chKey] = cms.bylawsOverrides[chKey] || { clauses: {} };
        cms.bylawsOverrides[chKey].clauses = cms.bylawsOverrides[chKey].clauses || {};
        cms.bylawsOverrides[chKey].clauses[clNum] = await buildLangMap(val, lang, doAuto, cms.bylawsOverrides[chKey].clauses[clNum] || {});
        saveCms("cms_bylaws_clause_save", `${chKey}.${clNum}`);
        renderAdmCms();
      } finally { btn.disabled = false; }
    }));
    box.querySelectorAll(".cms-byl-cl-reset").forEach(btn => btn.addEventListener("click", () => {
      if (!isSuper) return;
      const clNum = btn.dataset.cl;
      if (cms.bylawsOverrides[chKey] && cms.bylawsOverrides[chKey].clauses) delete cms.bylawsOverrides[chKey].clauses[clNum];
      saveCms("cms_bylaws_clause_reset", `${chKey}.${clNum}`);
      renderAdmCms();
    }));
  }

    function renderGlobalTextsCms(box, cms, cat, lang) {
    const dict = (window.NKS_I18N && (window.NKS_I18N[lang] || window.NKS_I18N.nb)) || {};
    const allFields = [];

    // 1. All NKS_I18N keys (Navbar, Hero, Prayers, Pillars, News, Donate, Contact, Privacy, Membership, Board, Footer, etc.)
    Object.keys(dict).forEach(k => {
      if (k === "dir" || typeof dict[k] !== "string") return;
      let grp = "general";
      if (/^(nav|brand|hero|skip)/i.test(k)) grp = "home";
      else if (/^(prayer|fajr|dhuhr|asr|maghrib|isha|jumuah|sunrise|next|qibla|wx)/i.test(k)) grp = "prayer";
      else if (/^(pillar|news|cat|readMore|archive|print)/i.test(k)) grp = "news";
      else if (/^(donate|vipps|bank|zakat)/i.test(k)) grp = "donate";
      else if (/^(footer|privacy|gdpr|contact|sitemap)/i.test(k)) grp = "footer";
      else if (/^(member|bankId|lbl|withdraw|bylaws|board|quran|knight|mosque|gal)/i.test(k)) grp = "pages";
      allFields.push({ sec: "i18n", key: k, grp, label: k, defVal: dict[k], multiline: dict[k].length > 80 });
    });

    // 2. Dynamic modal UIs (Deals, Fuel, Holidays, Greetings, Harstad Guide)
    const extraBags = [
      ["deals", "deals", cat.dealsUi || {}],
      ["fuel", "fuel", cat.fuelUi || {}],
      ["holidays", "holidays", cat.holidaysUi || {}],
      ["greetings", "greetings", cat.greetingsUi || {}]
    ];
    extraBags.forEach(([sec, grp, obj]) => {
      Object.keys(obj).forEach(k => {
        if (typeof obj[k] === "string") {
          allFields.push({ sec, key: k, grp, label: `${sec}: ${k}`, defVal: obj[k], multiline: obj[k].length > 80 });
        }
      });
    });

    const q = globalQuery.trim().toLowerCase();
    const filtered = allFields.filter(f => {
      if (globalSecFilter !== "all" && f.grp !== globalSecFilter) return false;
      if (!q) return true;
      const cur = getTextFieldVal(cms, f.sec, f.key, f.defVal, lang).val;
      return `${f.key} ${f.sec} ${cur} ${f.defVal}`.toLowerCase().includes(q);
    });
    const shown = filtered.slice(0, 45);
    const showingTxt = tC("glShowing").replace("{n}", String(shown.length)).replace("{t}", String(filtered.length));

    const groups = ["all", "home", "deals", "prayer", "news", "pages", "donate", "fuel", "holidays", "greetings", "footer"];

    box.innerHTML = `
      <div class="cms-card">
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${esc(tC("glHead"))}</h4>
        <input type="search" id="cms-gl-search" class="form-control" style="margin-bottom:10px;" value="${esc(globalQuery)}" placeholder="${esc(tC("glSearchPh"))}" />
        <div class="filter-pills" style="margin-bottom:10px;">
          ${groups.map(g => `<button type="button" class="filter-pill ${globalSecFilter === g ? "active" : ""}" data-cms-glgrp="${g}">${g === "all" ? esc(tC("glFilterAll")) : esc(tC("grp_" + g))}</button>`).join("")}
        </div>
        <p style="font-size:0.82rem;color:var(--ink-muted);margin:0 0 10px;">${esc(showingTxt)}</p>
        ${shown.map(f => renderTextOverrideRowsHtml(cms, f.sec, [f], lang)).join("")}
      </div>`;

    bindTextOverrideRows(box, cms, lang);

    const gInp = document.getElementById("cms-gl-search");
    if (gInp) gInp.addEventListener("input", () => {
      globalQuery = gInp.value;
      if (window._nksCmsGlTimer) clearTimeout(window._nksCmsGlTimer);
      window._nksCmsGlTimer = setTimeout(() => {
        renderAdmCms();
        const fresh = document.getElementById("cms-gl-search");
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      }, 180);
    });
    box.querySelectorAll("[data-cms-glgrp]").forEach(b => b.addEventListener("click", () => {
      globalSecFilter = b.dataset.cmsGlgrp || "all";
      renderAdmCms();
    }));
  }

  function renderAdmCms() {
    const box = document.getElementById("adm-cms");
    if (!box) return;
    const c = core();
    if (typeof c.hasPermission === "function" && !c.hasPermission("adm-cms")) {
      box.innerHTML = "";
      return;
    }
    const lang = getLang();
    const cms = ensureCmsStore();
    const cat = getCatalog();

    box.innerHTML = `
      <div class="cms-top-banner">
        <h4 style="margin:0 0 6px;color:var(--andalus-deep);">${esc(tC("head"))}</h4>
        <p style="margin:0 0 10px;font-size:0.84rem;color:var(--ink-muted);line-height:1.6;">${esc(tC("intro"))}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <label style="display:inline-flex;align-items:center;gap:7px;font-size:0.84rem;font-weight:800;color:var(--andalus-deep);cursor:pointer;">
            <input type="checkbox" id="cms-auto-tr-chk" checked />
            <span>${esc(tC("autoTrLbl"))}</span>
          </label>
          ${typeof c.isSuperAdmin === "function" && c.isSuperAdmin() ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="btn btn-outline btn-sm" id="btn-cms-export-json">${esc(tC("exportCmsBtn"))}</button>
              <label class="btn btn-outline btn-sm" style="margin:0;cursor:pointer;">${esc(tC("importCmsBtn"))}<input type="file" id="inp-cms-import-json" accept="application/json,.json" style="display:none;" /></label>
            </div>` : ""}
        </div>
      </div>

      <div class="filter-pills" style="margin:12px 0;">
        <button type="button" class="filter-pill ${cmsSubTab === "deals" ? "active" : ""}" data-cms-sub="deals">${esc(tC("stDeals"))}</button>
        <button type="button" class="filter-pill ${cmsSubTab === "guide" ? "active" : ""}" data-cms-sub="guide">${esc(tC("stGuide"))}</button>
        <button type="button" class="filter-pill ${cmsSubTab === "encyclopedia" ? "active" : ""}" data-cms-sub="encyclopedia">${esc(tC("stEnc"))}</button>
        <button type="button" class="filter-pill ${cmsSubTab === "guides" ? "active" : ""}" data-cms-sub="guides">${esc(tC("stGuides"))}</button>
        <button type="button" class="filter-pill ${cmsSubTab === "pages" ? "active" : ""}" data-cms-sub="pages">${esc(tC("stPages"))}</button>
        <button type="button" class="filter-pill ${cmsSubTab === "global" ? "active" : ""}" data-cms-sub="global">${esc(tC("stGlobal"))}</button>
      </div>

      <div id="cms-sub-body"></div>
    `;

    box.querySelectorAll("[data-cms-sub]").forEach(b => b.addEventListener("click", () => {
      cmsSubTab = b.dataset.cmsSub || "deals";
      renderAdmCms();
    }));

    const subBody = document.getElementById("cms-sub-body");
    if (!subBody) return;
    if (cmsSubTab === "deals") renderDealsCms(subBody, cms, cat, lang);
    else if (cmsSubTab === "guide") renderHarstadCms(subBody, cms, cat, lang);
    else if (cmsSubTab === "encyclopedia") renderEncCms(subBody, cms, lang);
    else if (cmsSubTab === "guides") renderGuidesCms(subBody, cms, lang);
    else if (cmsSubTab === "pages") renderPagesAndLegalCms(subBody, cms, lang);
    else renderGlobalTextsCms(subBody, cms, cat, lang);

    box.querySelectorAll("[data-cms-jump-tab]").forEach(b => b.addEventListener("click", () => {
      const targetTab = b.dataset.cmsJumpTab;
      const btn = document.querySelector(`#admin-tabs .admin-tab-btn[data-adm-tab="${targetTab}"]`);
      if (btn && btn.style.display !== "none") btn.click();
    }));

    box.querySelectorAll(".cms-live-preview-btn").forEach(btn => btn.addEventListener("click", () => {
      const mid = btn.dataset.previewModal || "";
      const guideKey = btn.dataset.previewGuide || "";
      if (mid && typeof window.NKS_PREVIEW_MODAL === "function") {
        window.NKS_PREVIEW_MODAL(mid, guideKey ? { guide: guideKey } : undefined);
      }
    }));

    const expCmsBtn = document.getElementById("btn-cms-export-json");
    if (expCmsBtn && typeof c.isSuperAdmin === "function" && c.isSuperAdmin()) {
      expCmsBtn.addEventListener("click", () => {
        const payload = {
          schema: "nks_site_cms_backup_v1",
          exportedAt: new Date().toISOString(),
          siteCms: ensureCmsStore()
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `NKS-SiteCMS-Backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => { try { URL.revokeObjectURL(url); } catch {} }, 2500);
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(tC("exportCmsOk"), "success", 3200);
      });
    }

    const impCmsInp = document.getElementById("inp-cms-import-json");
    if (impCmsInp && typeof c.isSuperAdmin === "function" && c.isSuperAdmin()) {
      impCmsInp.addEventListener("change", (ev) => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const parsed = JSON.parse(String(r.result || ""));
            const incoming = (parsed && parsed.schema === "nks_site_cms_backup_v1" && parsed.siteCms && typeof parsed.siteCms === "object")
              ? parsed.siteCms
              : (parsed && typeof parsed === "object" && (parsed.textOverrides || parsed.encyclopediaOverrides || parsed.guidesOverrides) ? parsed : null);
            if (!incoming || Array.isArray(incoming)) throw new Error("invalid");
            if (typeof window.confirm === "function" && !window.confirm(tC("importCmsConfirm"))) return;
            const st = c.getStore ? c.getStore() : (window.NKS_STORE && window.NKS_STORE.get ? window.NKS_STORE.get() : null);
            if (!st) return;
            st.settings = st.settings || {};
            st.settings.siteCms = incoming;
            ensureCmsStore();
            saveCms("cms_backup_import", f.name);
            if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(tC("importCmsOk"), "success", 3600);
            renderAdmCms();
          } catch (_) {
            if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(tC("importCmsErr"), "warn", 4200);
          } finally {
            impCmsInp.value = "";
          }
        };
        r.readAsText(f);
      });
    }
  }

  window.__NKS_ADM_CMS = {
    CMS_I18N,
    renderAdmCms,
    getTabLabel: (l) => (CMS_I18N[l] && CMS_I18N[l].tabLbl) || CMS_I18N.nb.tabLbl
  };
})();
