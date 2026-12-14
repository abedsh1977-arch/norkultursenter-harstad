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
  const CMS_I18N = {"nb": {"tabLbl": "✍️ Innholds- & tekstredigerer", "head": "✍️ Universell innholds- og tekstredigerer (alle seksjoner & 9 språk)", "intro": "Rediger hvilken som helst tekst, kort, butikk, guidepunkt eller oppslag i hele nettstedet (Tilbud i Harstad, Harstad-guiden, Islamsk leksikon, E-numre og alle sidetekster). Endringene oversettes automatisk til alle 9 språk og kan når som helst tilbakestilles.", "stDeals": "🏷️ Tilbud i Harstad", "stGuide": "🗺️ Harstad-guiden (6 faner)", "stEnc": "📚 Leksikon & E-numre", "stGlobal": "📝 Alle sidetekster (søk)", "autoTrLbl": "🌐 Oversett automatisk til alle 9 språk ved lagring", "saveBtn": "💾 Lagre endring", "resetBtn": "↺ Tilbakestill standard", "addBtn": "➕ Legg til ny", "editBtn": "✏️ Rediger", "delBtn": "🗑️ Slett", "cancelBtn": "Avbryt", "visLbl": "Synlig", "hidLbl": "Skjult", "customBadge": "✓ Tilpasset", "savedMsg": "✅ Endringene er lagret og oppdatert på nettstedet!", "resetMsg": "↺ Tilbakestilt til standardtekst.", "dealsTextsHead": "1. Tekster i «Tilbud i Harstad» (tittel, introduksjon, knapper)", "dealsStoresHead": "2. Ukens kundeaviser & butikker i Harstad (rediger eksisterende eller legg til ny)", "stName": "Butikknavn *", "stUrl": "Nettadresse (URL) *", "stCat": "Kategori", "stIcon": "Ikon", "stDesc": "Beskrivelse", "hgTextsHead": "1. Introduksjon, fanetitler & DSB Egenberedskap i Harstad-guiden", "hgItemsHead": "2. Rediger eller legg til kort i Harstad-guidens seksjoner", "hgSecServ": "🏛️ Offentlige tjenester", "hgSecKids": "🎿 Barn & BUA", "hgSecLeis": "🏖️ Parker & fritid (innebygde)", "hgSecTrans": "🚌 Transport & vinter", "hgBadge": "Merke / kategori", "hgTitle": "Tittel / Navn *", "hgDesc": "Beskrivelse / Notat *", "hgUrl": "Nettadresse / Kart-URL", "hgAddr": "Adresse", "hgPhone": "Telefon", "encTextsHead": "1. Overskrift, introduksjon & ansvarsfraskrivelse i Islamsk leksikon", "encBuiltHead": "2. Rediger eller skjul innebygde artikler i leksikonet (34 artikler)", "encSearchPh": "Søk i leksikonets 34 artikler...", "encQuran": "📖 Koranen (henvisning)", "encHadith": "📜 Autentisk Sunnah (henvisning)", "encSources": "📚 Kilder", "enumHead": "3. E-numre & ingredienser i norske butikker (rediger eller legg til ny)", "enumCode": "Kode / Ingrediens *", "enumStatus": "Status", "enumInfo": "Forklaring *", "stHalal": "✅ Halal", "stCheck": "⚠️ Sjekk kilde", "stAvoid": "⛔ Unngå", "glHead": "Søk og rediger enhver tekst på hele nettstedet (alle seksjoner)", "glSearchPh": "Søk på norsk, engelsk, arabisk osv. (f.eks. Tilbud, Harstad, Zakat, Kontakt, Moské, Bønn)...", "glFilterAll": "Alle seksjoner", "glShowing": "Viser {n} av {t} redigerbare tekster (bruk søk for å filtrere raskt):", "glValLbl": "Tekst på valgt språk", "openFullDeals": "→ Åpne lokale tilbud i Innstillinger", "openHalalSettings": "→ Åpne Halal-butikker i Innstillinger"}, "en": {"tabLbl": "✍️ Universal Site Editor", "head": "✍️ Universal Content & Text Editor (All Sections & 9 Languages)", "intro": "Edit any text, card, store flyer, guide item, or encyclopedia entry across the entire website (Harstad Deals, Harstad Guide, Islamic Encyclopedia, E-numbers, and all page texts). Edits auto-translate to all 9 languages and can be reset to defaults anytime.", "stDeals": "🏷️ Harstad Deals", "stGuide": "🗺️ Harstad Guide (6 Tabs)", "stEnc": "📚 Encyclopedia & E-Numbers", "stGlobal": "📝 All Site Texts (Search)", "autoTrLbl": "🌐 Auto-translate to all 9 languages on save", "saveBtn": "💾 Save Changes", "resetBtn": "↺ Reset Default", "addBtn": "➕ Add New", "editBtn": "✏️ Edit", "delBtn": "🗑️ Delete", "cancelBtn": "Cancel", "visLbl": "Visible", "hidLbl": "Hidden", "customBadge": "✓ Customized", "savedMsg": "✅ Changes saved and applied live!", "resetMsg": "↺ Restored to default text.", "dealsTextsHead": "1. Texts in «Harstad Deals» (Title, Intro Banners, Buttons)", "dealsStoresHead": "2. Weekly Store Flyers in Harstad (Edit Built-in or Add New Store)", "stName": "Store Name *", "stUrl": "Website URL *", "stCat": "Category", "stIcon": "Icon", "stDesc": "Description", "hgTextsHead": "1. Intro, Tab Labels & DSB Emergency Preparedness Texts", "hgItemsHead": "2. Edit, Hide, or Add Cards in Harstad Guide Sections", "hgSecServ": "🏛️ Public Services", "hgSecKids": "🎿 Kids & BUA", "hgSecLeis": "🏖️ Parks & Leisure (Built-in)", "hgSecTrans": "🚌 Transport & Winter", "hgBadge": "Badge / Tag", "hgTitle": "Title / Name *", "hgDesc": "Description / Note *", "hgUrl": "Website / Maps URL", "hgAddr": "Address", "hgPhone": "Phone", "encTextsHead": "1. Encyclopedia Header, Intro & Disclaimer Texts", "encBuiltHead": "2. Edit or Hide Built-in Encyclopedia Entries (34 Entries)", "encSearchPh": "Search 34 encyclopedia entries...", "encQuran": "📖 Quran Reference", "encHadith": "📜 Authentic Sunnah Reference", "encSources": "📚 Scholarly Sources", "enumHead": "3. E-Numbers & Norwegian Supermarket Ingredients (Edit or Add New)", "enumCode": "Code / Ingredient *", "enumStatus": "Status", "enumInfo": "Explanation *", "stHalal": "✅ Halal", "stCheck": "⚠️ Verify Source", "stAvoid": "⛔ Avoid", "glHead": "Search & Edit Any Text Across the Entire Website", "glSearchPh": "Search any word in your language (e.g. Deals, Harstad, Zakat, Contact, Mosque, Prayer)...", "glFilterAll": "All Sections", "glShowing": "Showing {n} of {t} editable texts (type above to filter instantly):", "glValLbl": "Text in current language", "openFullDeals": "→ Manage Local Deals in Settings", "openHalalSettings": "→ Manage Halal Directory in Settings"}, "ar": {"tabLbl": "✍️ المحرر الشامل للموقع", "head": "✍️ المحرر الشامل لجميع أقسام ونصوص الموقع (9 لغات)", "intro": "عدّل أي نص أو عنوان أو بطاقة أو متجر أو بند في أي قسم بالموقع (عروض هارستاد، دليل هارستاد بجميع تبويباته الـ 6، الموسوعة الإسلامية بجميع مقالاتها الـ 34 ورموز E-numbers، وكافة نصوص الواجهة) مع ترجمة تلقائية للغات التسع وإمكانية الاستعادة للافتراضي في أي وقت.", "stDeals": "🏷️ عروض هارستاد", "stGuide": "🗺️ دليل هارستاد (6 تبويبات)", "stEnc": "📚 الموسوعة ورموز الأغذية", "stGlobal": "📝 نصوص كافة الأقسام (بحث)", "autoTrLbl": "🌐 ترجمة تلقائية لجميع اللغات الـ 9 عند الحفظ", "saveBtn": "💾 حفظ التعديل", "resetBtn": "↺ استعادة الافتراضي", "addBtn": "➕ إضافة جديد", "editBtn": "✏️ تعديل", "delBtn": "🗑️ حذف", "cancelBtn": "إلغاء", "visLbl": "ظاهر", "hidLbl": "مخفي", "customBadge": "✓ معدَّل", "savedMsg": "✅ تم حفظ التعديل وتطبيقه فوراً على الموقع!", "resetMsg": "↺ تمت استعادة النص الافتراضي بنجاح.", "dealsTextsHead": "1. تعديل نصوص قسم «عروض هارستاد» (العنوان، النصوص التعريفية، الأزرار)", "dealsStoresHead": "2. نشرات ومتاجر الأسبوع في هارستاد (تعديل المتاجر الـ 9 أو إخفاؤها أو إضافة متجر جديد)", "stName": "اسم المتجر *", "stUrl": "رابط صفحة العروض (URL) *", "stCat": "التصنيف", "stIcon": "الأيقونة", "stDesc": "الوصف", "hgTextsHead": "1. تعديل المقدمة وعناوين التبويبات ونصوص دليل الطوارئ (DSB)", "hgItemsHead": "2. تعديل أو إخفاء أو إضافة بطاقات داخل أقسام دليل هارستاد", "hgSecServ": "🏛️ الخدمات العامة", "hgSecKids": "🎿 الأطفال وBUA", "hgSecLeis": "🏖️ الحدائق والترفيه (الأساسية)", "hgSecTrans": "🚌 النقل والشتاء", "hgBadge": "الوسم / التصنيف", "hgTitle": "العنوان / الاسم *", "hgDesc": "الوصف / الملاحظة *", "hgUrl": "الرابط / رابط الخريطة", "hgAddr": "العنوان الجغرافي", "hgPhone": "الهاتف", "encTextsHead": "1. تعديل عناوين ومقدمة وتنبيه الموسوعة الإسلامية", "encBuiltHead": "2. تعديل أو إخفاء المقالات الأساسية في الموسوعة (34 مقالاً موثّقاً)", "encSearchPh": "ابحث في مقالات الموسوعة الـ 34...", "encQuran": "📖 الدليل من القرآن الكريم", "encHadith": "📜 الدليل من السنة الصحيحة", "encSources": "📚 المصادر العلمية", "enumHead": "3. إدارة جدول رموز الإضافات (E-numbers) ومكونات المتاجر النرويجية", "enumCode": "الرمز / المكون *", "enumStatus": "الحكم", "enumInfo": "التوضيح *", "stHalal": "✅ حلال", "stCheck": "⚠️ تحقق من المصدر", "stAvoid": "⛔ يُتجنب", "glHead": "ابحث وعدّل أي نص في أي قسم من أقسام الموقع", "glSearchPh": "ابحث بأي كلمة (مثال: عروض، هارستاد، زكاة، تواصل، مسجد، صلاة، تبرع، تذييل)...", "glFilterAll": "جميع الأقسام", "glShowing": "عرض {n} من أصل {t} نص قابل للتعديل (اكتب في مربع البحث أعلاه للوصول الفوري):", "glValLbl": "النص باللغة الحالية", "openFullDeals": "→ إدارة العروض المحلية المضافة في الإعدادات", "openHalalSettings": "→ إدارة دليل المتاجر الحلال في الإعدادات"}, "so": {"tabLbl": "✍️ Tafatiraha Guud", "head": "✍️ Tafatiraha Guud ee Qoraallada & Qaybaha (9 Luqadood)", "intro": "Wax ka beddel qoraal kasta, dukaan, hagaha Harstad, Qaamuuska Islaamka (34 qodob), E-numbers iyo dhammaan bogagga webka adigoo heli kara tarjumaad toos ah.", "stDeals": "🏷️ Qiimo-dhimista Harstad", "stGuide": "🗺️ Hagaha Harstad (6 Qayb)", "stEnc": "📚 Qaamuuska & E-Numbers", "stGlobal": "📝 Dhammaan Qoraallada", "autoTrLbl": "🌐 U turjun dhammaan 9-ka luqadood markii la kaydiyo", "saveBtn": "💾 Kaydi", "resetBtn": "↺ Ku celi asalka", "addBtn": "➕ Ku dar cusub", "editBtn": "✏️ Wax ka beddel", "delBtn": "🗑️ Tirtir", "cancelBtn": "Jooji", "visLbl": "Muuqda", "hidLbl": "Qarsoon", "customBadge": "✓ La beddelay", "savedMsg": "✅ Isbeddelka waa la kaydiyay!", "resetMsg": "↺ Waxaa lagu celiyay qoraalkii asalka ahaa.", "dealsTextsHead": "1. Qoraallada «Qiimo-dhimista Harstad»", "dealsStoresHead": "2. Dukaamada Toddobaadlaha ah ee Harstad", "stName": "Magaca Dukaanka *", "stUrl": "URL *", "stCat": "Qaybta", "stIcon": "Astaanta", "stDesc": "Faahfaahin", "hgTextsHead": "1. Hordhaca, Cinwaannada & DSB ee Hagaha Harstad", "hgItemsHead": "2. Wax ka beddel ama ku dar kaararka Hagaha Harstad", "hgSecServ": "🏛️ Adeegyada Guud", "hgSecKids": "🎿 Carruurta & BUA", "hgSecLeis": "🏖️ Beerta & Nasashada", "hgSecTrans": "🚌 Gaadiidka & Jiilaalka", "hgBadge": "Calaamad", "hgTitle": "Cinwaan / Magac *", "hgDesc": "Faahfaahin *", "hgUrl": "URL / Khariidad", "hgAddr": "Cinwaan", "hgPhone": "Telefoon", "encTextsHead": "1. Qoraallada Qaamuuska Islaamka", "encBuiltHead": "2. Wax ka beddel ama qari 34-ka qodob ee Qaamuuska", "encSearchPh": "Raadi 34-ka qodob...", "encQuran": "📖 Qur'aanka", "encHadith": "📜 Sunnada Saxiixa", "encSources": "📚 Ilaha", "enumHead": "3. Shaxda E-Numbers & Walxaha Cuntada", "enumCode": "Koodh / Walax *", "enumStatus": "Xaaladda", "enumInfo": "Sharaxaad *", "stHalal": "✅ Xalaal", "stCheck": "⚠️ Hubi", "stAvoid": "⛔ Ka Fogow", "glHead": "Raadi oo wax ka beddel qoraal kasta oo webka ku jira", "glSearchPh": "Raadi eray kasta (Harstad, Zakat, Salaad, Xiriir)...", "glFilterAll": "Dhammaan", "glShowing": "Muujinaya {n} / {t} qoraal:", "glValLbl": "Qoraalka luqadda hadda", "openFullDeals": "→ Maamul Qiimo-dhimista Maxalliga", "openHalalSettings": "→ Maamul Dukaamada Xalaasha"}, "tr": {"tabLbl": "✍️ Genel İçerik Editörü", "head": "✍️ Evrensel Site İçerik ve Metin Editörü (Tüm Bölümler & 9 Dil)", "intro": "Sitedeki herhangi bir metni, kartı, Harstad Fırsatlarını, Harstad Rehberini (6 sekme), İslam Ansiklopedisinin 34 maddesini ve E-kodlarını düzenleyin; 9 dile otomatik çevrilir ve istenildiğinde varsayılana sıfırlanır.", "stDeals": "🏷️ Harstad Fırsatları", "stGuide": "🗺️ Harstad Rehberi (6 Sekme)", "stEnc": "📚 Ansiklopedi & E-Kodları", "stGlobal": "📝 Tüm Site Metinleri", "autoTrLbl": "🌐 Kaydederken tüm 9 dile otomatik çevir", "saveBtn": "💾 Kaydet", "resetBtn": "↺ Varsayılana Sıfırla", "addBtn": "➕ Yeni Ekle", "editBtn": "✏️ Düzenle", "delBtn": "🗑️ Sil", "cancelBtn": "İptal", "visLbl": "Görünür", "hidLbl": "Gizli", "customBadge": "✓ Özelleştirildi", "savedMsg": "✅ Değişiklikler kaydedildi ve canlı uygulandı!", "resetMsg": "↺ Varsayılan metne geri döndürüldü.", "dealsTextsHead": "1. «Harstad Fırsatları» Bölüm Metinleri", "dealsStoresHead": "2. Harstad Haftalık Mağaza Katalogları (Düzenle / Gizle / Yeni Ekle)", "stName": "Mağaza Adı *", "stUrl": "URL *", "stCat": "Kategori", "stIcon": "İkon", "stDesc": "Açıklama", "hgTextsHead": "1. Harstad Rehberi Giriş, Sekme Başlıkları & DSB Acil Durum Metinleri", "hgItemsHead": "2. Harstad Rehberi Kartlarını Düzenle veya Yeni Ekle", "hgSecServ": "🏛️ Kamu Hizmetleri", "hgSecKids": "🎿 Çocuk & BUA", "hgSecLeis": "🏖️ Park & Dinlenme", "hgSecTrans": "🚌 Ulaşım & Kış", "hgBadge": "Etiket", "hgTitle": "Başlık / Ad *", "hgDesc": "Açıklama *", "hgUrl": "Web / Harita URL", "hgAddr": "Adres", "hgPhone": "Telefon", "encTextsHead": "1. İslam Ansiklopedisi Başlık, Giriş ve Uyarı Metinleri", "encBuiltHead": "2. Ansiklopedideki 34 Maddeyi Düzenle veya Gizle", "encSearchPh": "34 madde içinde ara...", "encQuran": "📖 Kur'an Delili", "encHadith": "📜 Sahih Sünnet Delili", "encSources": "📚 Kaynaklar", "enumHead": "3. E-Kodları & Market İçerikleri Yönetimi", "enumCode": "Kod / İçerik *", "enumStatus": "Durum", "enumInfo": "Açıklama *", "stHalal": "✅ Helal", "stCheck": "⚠️ Kontrol Et", "stAvoid": "⛔ Kaçın", "glHead": "Tüm Sitedeki Herhangi Bir Metni Ara ve Düzenle", "glSearchPh": "Kelime ara (Fırsat, Harstad, Zekât, İletişim, Cami, Namaz)...", "glFilterAll": "Tüm Bölümler", "glShowing": "Gösterilen: {n} / {t} düzenlenebilir metin:", "glValLbl": "Seçili dildeki metin", "openFullDeals": "→ Ayarlar'da Yerel Fırsatları Yönet", "openHalalSettings": "→ Ayarlar'da Helal Marketleri Yönet"}, "ku": {"tabLbl": "✍️ Edîtorê Giştî yê Malperê", "head": "✍️ Edîtorê Giştî yê Hemû Beş û Nivîsan (9 Ziman)", "intro": "Her nivîs, qert, Daxistinên Harstad, Rêbera Harstad (6 beş), Ansîklopediya Îslamî (34 mijar) û E-numbers biguherîne bi wergera xweber ji bo 9 zimanan.", "stDeals": "🏷️ Daxistinên Harstad", "stGuide": "🗺️ Rêbera Harstad (6 Beş)", "stEnc": "📚 Ansîklopedî & E-Numbers", "stGlobal": "📝 Hemû Nivîsên Malperê", "autoTrLbl": "🌐 Dema tomarkirinê ji bo 9 zimanan bixweber wergerîne", "saveBtn": "💾 Tomar bike", "resetBtn": "↺ Vegere ya Bingehîn", "addBtn": "➕ Nû Zêde bike", "editBtn": "✏️ Biguherîne", "delBtn": "🗑️ Jê bibe", "cancelBtn": "Betal bike", "visLbl": "Xuya", "hidLbl": "Veşartî", "customBadge": "✓ Guhertî", "savedMsg": "✅ Guhertin hatin tomarkirin!", "resetMsg": "↺ Vegeriya nivîsa bingehîn.", "dealsTextsHead": "1. Nivîsên Beşa «Daxistinên Harstad»", "dealsStoresHead": "2. Firoşgehên Heftane yên Harstad", "stName": "Navê Firoşgehê *", "stUrl": "URL *", "stCat": "Beş", "stIcon": "Îkon", "stDesc": "Şîrove", "hgTextsHead": "1. Pêşgotin, Sernav û Nivîsên DSB yên Rêbera Harstad", "hgItemsHead": "2. Qertên Rêbera Harstad Biguherîne an Zêde bike", "hgSecServ": "🏛️ Xizmetên Giştî", "hgSecKids": "🎿 Zarok & BUA", "hgSecLeis": "🏖️ Park & Dema Vala", "hgSecTrans": "🚌 Veguhastin & Zivistan", "hgBadge": "Nîşan", "hgTitle": "Sernav / Nav *", "hgDesc": "Şîrove *", "hgUrl": "URL / Nexşe", "hgAddr": "Navnîşan", "hgPhone": "Telefon", "encTextsHead": "1. Nivîsên Ansîklopediya Îslamî", "encBuiltHead": "2. 34 Mijarên Ansîklopediyê Biguherîne an Veşêre", "encSearchPh": "Li 34 mijaran bigere...", "encQuran": "📖 Delîl ji Quranê", "encHadith": "📜 Delîl ji Sunnetê", "encSources": "📚 Çavkanî", "enumHead": "3. Rêvebirina E-Numbers & Pêkhateyan", "enumCode": "Kod / Pêkhate *", "enumStatus": "Rewş", "enumInfo": "Şîrove *", "stHalal": "✅ Helal", "stCheck": "⚠️ Kontrol bike", "stAvoid": "⛔ Xwe jê dûr bixe", "glHead": "Li Her Nivîsekê di Malperê de Bigere û Biguherîne", "glSearchPh": "Peyvekê binivîse (Harstad, Zekat, Nimêj, Têkilî)...", "glFilterAll": "Hemû Beş", "glShowing": "Nîşandayîn: {n} / {t} nivîs:", "glValLbl": "Nivîsa bi zimanê niha", "openFullDeals": "→ Daxistinên Herêmî di Mîhengan de", "openHalalSettings": "→ Firoşgehên Helal di Mîhengan de"}, "ur": {"tabLbl": "✍️ جامع مواد و متن ایڈیٹر", "head": "✍️ ویب سائٹ کے تمام حصوں اور متن کا جامع ایڈیٹر (9 زبانیں)", "intro": "ویب سائٹ کے کسی بھی حصے (ہارسٹاڈ آفرز، ہارسٹاڈ گائیڈ کے تمام 6 ٹیبز، اسلامی انسائیکلوپیڈیا کے 34 مضامین اور E-numbers، اور دیگر تمام متن) میں ترمیم کریں — تمام 9 زبانوں میں خودکار ترجمے کے ساتھ۔", "stDeals": "🏷️ ہارسٹاڈ آفرز", "stGuide": "🗺️ ہارسٹاڈ گائیڈ (6 ٹیبز)", "stEnc": "📚 انسائیکلوپیڈیا اور E-Numbers", "stGlobal": "📝 تمام ویب سائٹ متن (تلاش)", "autoTrLbl": "🌐 محفوظ کرتے وقت تمام 9 زبانوں میں خودکار ترجمہ", "saveBtn": "💾 محفوظ کریں", "resetBtn": "↺ اصل بحال کریں", "addBtn": "➕ نیا شامل کریں", "editBtn": "✏️ ترمیم", "delBtn": "🗑️ حذف", "cancelBtn": "منسوخ", "visLbl": "ظاہر", "hidLbl": "پوشیدہ", "customBadge": "✓ ترمیم شدہ", "savedMsg": "✅ تبدیلیاں محفوظ ہو گئیں!", "resetMsg": "↺ اصل متن بحال کر دیا گیا۔", "dealsTextsHead": "1. «ہارسٹاڈ آفرز» کے عنوانات اور تعارفی متن", "dealsStoresHead": "2. ہارسٹاڈ کے ہفتہ وار اسٹورز (ترمیم، پوشیدہ یا نیا اضافہ)", "stName": "اسٹور کا نام *", "stUrl": "ویب لنک (URL) *", "stCat": "زمرہ", "stIcon": "آئیکن", "stDesc": "تفصیل", "hgTextsHead": "1. ہارسٹاڈ گائیڈ تعارف، ٹیب عنوانات اور DSB ایمرجنسی متن", "hgItemsHead": "2. ہارسٹاڈ گائیڈ کے کارڈز میں ترمیم یا اضافہ", "hgSecServ": "🏛️ عوامی خدمات", "hgSecKids": "🎿 بچے اور BUA", "hgSecLeis": "🏖️ پارکس اور تفریح", "hgSecTrans": "🚌 ٹرانسپورٹ اور سردی", "hgBadge": "لیبل", "hgTitle": "عنوان / نام *", "hgDesc": "تفصیل *", "hgUrl": "ویب / میپ لنک", "hgAddr": "پتہ", "hgPhone": "فون", "encTextsHead": "1. اسلامی انسائیکلوپیڈیا کے تعارفی اور نوٹ متن", "encBuiltHead": "2. انسائیکلوپیڈیا کے 34 مضامین میں ترمیم یا اخفاء", "encSearchPh": "34 مضامین میں تلاش کریں...", "encQuran": "📖 قرآنی دلیل", "encHadith": "📜 صحیح سنت کی دلیل", "encSources": "📚 علمی مصادر", "enumHead": "3. E-Numbers اور نارویجن خوراک کے اجزاء", "enumCode": "کوڈ / جزو *", "enumStatus": "حکم", "enumInfo": "وضاحت *", "stHalal": "✅ حلال", "stCheck": "⚠️ چیک کریں", "stAvoid": "⛔ پرہیز", "glHead": "پوری ویب سائٹ میں کوئی بھی متن تلاش کریں اور تبدیل کریں", "glSearchPh": "تلاش کریں (آفرز، ہارسٹاڈ، زکوٰۃ، رابطہ، مسجد، نماز)...", "glFilterAll": "تمام حصے", "glShowing": "دکھائے جا رہے ہیں {n} از {t} متن:", "glValLbl": "موجودہ زبان میں متن", "openFullDeals": "→ سیٹنگز میں مقامی آفرز", "openHalalSettings": "→ سیٹنگز میں حلال دکانیں"}, "fa": {"tabLbl": "✍️ ویرایشگر جامع سایت", "head": "✍️ ویرایشگر جامع تمام بخش‌ها و متن‌های سایت (۹ زبان)", "intro": "هر متن، عنوان، کارت، فروشگاه یا مقاله را در تمام بخش‌های سایت (تخفیف‌های هارستاد، راهنمای هارستاد با ۶ تب، دانشنامه اسلامی با ۳۴ مقاله و کدهای E) ویرایش کنید — با ترجمه خودکار به ۹ زبان و قابلیت بازگشت به حالت پیش‌فرض.", "stDeals": "🏷️ تخفیف‌های هارستاد", "stGuide": "🗺️ راهنمای هارستاد (۶ تب)", "stEnc": "📚 دانشنامه و کدهای E", "stGlobal": "📝 تمام متن‌های سایت (جستجو)", "autoTrLbl": "🌐 ترجمه خودکار به هر ۹ زبان هنگام ذخیره", "saveBtn": "💾 ذخیره تغییرات", "resetBtn": "↺ بازگشت به پیش‌فرض", "addBtn": "➕ افزودن جدید", "editBtn": "✏️ ویرایش", "delBtn": "🗑️ حذف", "cancelBtn": "انصراف", "visLbl": "نمایش", "hidLbl": "پنهان", "customBadge": "✓ ویرایش‌شده", "savedMsg": "✅ تغییرات با موفقیت ذخیره شد!", "resetMsg": "↺ متن پیش‌فرض بازیابی شد.", "dealsTextsHead": "1. ویرایش متن‌های بخش «تخفیف‌های هارستاد»", "dealsStoresHead": "2. مجله‌های هفتگی فروشگاه‌های هارستاد (ویرایش / پنهان / افزودن)", "stName": "نام فروشگاه *", "stUrl": "لینک (URL) *", "stCat": "دسته", "stIcon": "آیکون", "stDesc": "توضیح", "hgTextsHead": "1. مقدمه، عناوین تب‌ها و متن‌های آمادگی اضطراری DSB", "hgItemsHead": "2. ویرایش یا افزودن کارت‌های راهنمای هارستاد", "hgSecServ": "🏛️ خدمات عمومی", "hgSecKids": "🎿 کودکان و BUA", "hgSecLeis": "🏖️ پارک‌ها و تفریح", "hgSecTrans": "🚌 حمل‌ونقل و زمستان", "hgBadge": "برچسب", "hgTitle": "عنوان / نام *", "hgDesc": "توضیح *", "hgUrl": "لینک وب / نقشه", "hgAddr": "آدرس", "hgPhone": "تیلفون", "encTextsHead": "1. متن‌های سرصفحه و یادآوری دانشنامه اسلامی", "encBuiltHead": "2. ویرایش یا پنهان‌کردن ۳۴ مقاله اصلی دانشنامه", "encSearchPh": "جستجو در ۳۴ مقاله دانشنامه...", "encQuran": "📖 دلیل از قرآن", "encHadith": "📜 دلیل از سنت صحیح", "encSources": "📚 منابع علمی", "enumHead": "3. مدیریت کدهای E و مواد غذایی فروشگاه‌های ناروی", "enumCode": "کد / ماده *", "enumStatus": "وضعیت", "enumInfo": "توضیح *", "stHalal": "✅ حلال", "stCheck": "⚠️ بررسی", "stAvoid": "⛔ پرهیز", "glHead": "جستجو و ویرایش هر متن در سراسر وب‌سایت", "glSearchPh": "جستجو کنید (تخفیف، هارستاد، زکات، تماس، مسجد، نماز)...", "glFilterAll": "همه بخش‌ها", "glShowing": "نمایش {n} از {t} متن قابل ویرایش:", "glValLbl": "متن به زبان فعلی", "openFullDeals": "→ مدیریت تخفیف‌های محلی در تنظیمات", "openHalalSettings": "→ مدیریت فروشگاه‌های حلال در تنظیمات"}, "ps": {"tabLbl": "✍️ د سایټ هر اړخیز ایډیټر", "head": "✍️ د سایټ د ټولو برخو او متنونو هر اړخیز ایډیټر (۹ ژبې)", "intro": "په سایټ کې هر متن، سرلیک، کارت، پلورنځی یا مقاله (د هارسټاد تخفیفونه، د هارسټاد لارښود ۶ برخې، اسلامي پوهنغونډ ۳۴ مقالې او E-کوډونه) اصلاح کړئ — په ۹ ژبو اتومات ژباړې سره.", "stDeals": "🏷️ د هارسټاد تخفیفونه", "stGuide": "🗺️ د هارسټاد لارښود (۶ برخې)", "stEnc": "📚 پوهنغونډ او E-کوډونه", "stGlobal": "📝 د سایټ ټول متنونه (لټون)", "autoTrLbl": "🌐 د ثبتولو پر مهال ټولو ۹ ژبو ته اتومات ژباړه", "saveBtn": "💾 ثبتول", "resetBtn": "↺ اصلي حالت ته ستنول", "addBtn": "➕ نوی زیاتول", "editBtn": "✏️ سمول", "delBtn": "🗑️ حذفول", "cancelBtn": "لغوه", "visLbl": "ښکاره", "hidLbl": "پټ", "customBadge": "✓ بدل شوی", "savedMsg": "✅ بدلونونه ثبت او پلي شول!", "resetMsg": "↺ اصلي متن بېرته راوستل شو.", "dealsTextsHead": "1. د «هارسټاد تخفیفونو» برخې متنونه", "dealsStoresHead": "2. د هارسټاد اوونیز پلورنځي (سمول / پټول / زیاتول)", "stName": "د پلورنځي نوم *", "stUrl": "لینک (URL) *", "stCat": "کټګوري", "stIcon": "آیکون", "stDesc": "تشریح", "hgTextsHead": "1. سریزه، د برخو سرلیکونه او د DSB بېړني لارښود متنونه", "hgItemsHead": "2. د هارسټاد لارښود کارتونو سمول یا زیاتول", "hgSecServ": "🏛️ عامه خدمتونه", "hgSecKids": "🎿 ماشومان او BUA", "hgSecLeis": "🏖️ پارکونه او تفریح", "hgSecTrans": "🚌 ترانسپورت او ژمی", "hgBadge": "نښه", "hgTitle": "سرلیک / نوم *", "hgDesc": "تشریح *", "hgUrl": "ویب / نقشه لینک", "hgAddr": "پته", "hgPhone": "ټیلیفون", "encTextsHead": "1. د اسلامي پوهنغونډ سرلیک او یادونې متنونه", "encBuiltHead": "2. د پوهنغونډ د ۳۴ مقالو سمول یا پټول", "encSearchPh": "په ۳۴ مقالو کې لټون وکړئ...", "encQuran": "📖 د قرآن دلیل", "encHadith": "📜 د صحیح سنت دلیل", "encSources": "📚 علمي سرچینې", "enumHead": "3. د E-کوډونو او خوراکي توکو مدیریت", "enumCode": "کوډ / ماده *", "enumStatus": "حالت", "enumInfo": "تشریح *", "stHalal": "✅ حلال", "stCheck": "⚠️ کتنه", "stAvoid": "⛔ ډډه", "glHead": "په ټول سایټ کې هر متن ولټوئ او اصلاح یې کړئ", "glSearchPh": "لټون وکړئ (تخفیف، هارسټاد، زکات، اړیکه، جومات، لمونځ)...", "glFilterAll": "ټولې برخې", "glShowing": "ښودل کېږي {n} له {t} متنونو څخه:", "glValLbl": "په اوسنۍ ژبه متن", "openFullDeals": "→ په ترتیباتو کې سیمه‌ییز تخفیفونه", "openHalalSettings": "→ په ترتیباتو کې حلال پلورنځي"}};
  const LANGS = ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"];

  let cmsSubTab = "deals";       // "deals" | "guide" | "encyclopedia" | "global"
  let hgSubSec = "services";     // "services" | "kids" | "leisure" | "transport"
  let editWeeklyId = "";
  let editHgKey = "";
  let editEncId = "";
  let editEnumKey = "";
  let encQuery = "";
  let globalQuery = "";
  let globalSecFilter = "all";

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
      { key: "iconLabel",    label: "Quick Icon / Nav Label",        defVal: dUi.iconLabel },
      { key: "modalTitle",   label: "Modal Title",                   defVal: dUi.modalTitle },
      { key: "alertLabel",   label: "New Deals Alert Pill",          defVal: dUi.alertLabel },
      { key: "tabWeekly",    label: "Tab 1 (Weekly Flyers)",         defVal: dUi.tabWeekly },
      { key: "tabLocal",     label: "Tab 2 (Local Deals)",           defVal: dUi.tabLocal },
      { key: "weeklyIntro",  label: "Weekly Deals Intro Banner",     defVal: dUi.weeklyIntro, multiline: true },
      { key: "localIntro",   label: "Local Deals Intro Banner",      defVal: dUi.localIntro, multiline: true },
      { key: "empty",        label: "Empty Local Deals Message",     defVal: dUi.empty, multiline: true },
      { key: "openWeeklyBtn",label: "Open Store Button Label",       defVal: dUi.openWeeklyBtn }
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
          <button type="button" class="btn btn-outline btn-sm" data-cms-jump-tab="adm-settings">${esc(tC("openFullDeals"))}</button>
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
                <option value="all" ${!editObj || editObj.cat === "all" ? "selected" : ""}>All / Portal</option>
                <option value="gro" ${editObj && editObj.cat === "gro" ? "selected" : ""}>Grocery (Dagligvare)</option>
                <option value="home" ${editObj && editObj.cat === "home" ? "selected" : ""}>Home (Hjem)</option>
                <option value="tech" ${editObj && editObj.cat === "tech" ? "selected" : ""}>Tech (Elektronikk)</option>
              </select>
            </div>
            <div class="form-group"><label>${esc(tC("stIcon"))}</label><input type="text" id="cms-ws-icon" class="form-control" value="${editObj ? esc(editObj.icon || "🛒") : "🛒"}" /></div>
          </div>
          <div class="form-group"><label>${esc(tC("stDesc"))} (${lang.toUpperCase()})</label><textarea id="cms-ws-desc" class="form-control" rows="2">${editObj ? esc(pickLang(editObj.desc, lang)) : ""}</textarea></div>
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
        if (isBi) {
          cms.weeklyStoreOverrides[editObj.id] = { ...(cms.weeklyStoreOverrides[editObj.id] || {}), name, url, cat: category, icon, desc: descMap };
        } else if (editObj) {
          const target = cms.customWeeklyStores.find(x => x.id === editObj.id);
          if (target) Object.assign(target, { name, url, cat: category, icon, desc: descMap });
        } else {
          cms.customWeeklyStores.unshift({ id: "wk_cust_" + Date.now(), name, url, cat: category, icon, desc: descMap, visible: true });
        }
        editWeeklyId = "";
        saveCms("cms_weekly_store_save", name);
        renderAdmCms();
      } finally {
        saveWsBtn.disabled = false;
      }
    });
    const cancBtn = document.getElementById("cms-ws-cancel");
    if (cancBtn) cancBtn.addEventListener("click", () => { editWeeklyId = ""; renderAdmCms(); });
    box.querySelectorAll(".cms-ws-edit").forEach(b => b.addEventListener("click", () => { editWeeklyId = b.dataset.id; renderAdmCms(); }));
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
    const hg = cat.harstadGuide || {};
    const eb = cat.egenberedskap || {};
    const fields = [
      { key: "intro",       label: "Guide Top Intro Banner",     defVal: hg.intro, multiline: true },
      { key: "tServ",       label: "Tab: Public Services",       defVal: hg.tServ },
      { key: "tKids",       label: "Tab: Kids & BUA",            defVal: hg.tKids },
      { key: "tLeisure",    label: "Tab: Parks & Leisure",       defVal: hg.tLeisure },
      { key: "tHalal",      label: "Tab: Halal & Groceries",     defVal: hg.tHalal },
      { key: "tTrans",      label: "Tab: Transport & Winter",    defVal: hg.tTrans },
      { key: "lsIntro",     label: "Leisure Tab Intro Banner",   defVal: hg.lsIntro, multiline: true },
      { key: "halalTip",    label: "Halal Tab Bottom Tip",       defVal: hg.halalTip, multiline: true },
      { key: "emHead",      label: "Emergency Numbers Heading",  defVal: hg.emHead },
      { key: "prepTabLbl",  label: "Tab: DSB Preparedness",      defVal: eb.tabLbl },
      { key: "prepTitle",   label: "DSB Card Title",             defVal: eb.title },
      { key: "prepSummary", label: "DSB Card Summary",           defVal: eb.summary, multiline: true },
      { key: "prepNote",    label: "DSB Download Note",          defVal: eb.note }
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
          <button type="button" class="btn btn-outline btn-sm" data-cms-jump-tab="adm-settings">${esc(tC("openHalalSettings"))}</button>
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
    if (!window.NKS_ENCYCLOPEDIA_ENTRIES || !window.NKS_ENCYCLOPEDIA_UI) {
      box.innerHTML = `<div class="alert-box alert-info">⏳ Loading Encyclopedia data...</div>`;
      if (typeof window.NKS_ENSURE_ENCYCLOPEDIA === "function") {
        window.NKS_ENSURE_ENCYCLOPEDIA().then(ok => {
          if (ok) renderAdmCms();
          else box.innerHTML = `<div class="alert-box alert-warn">⚠️ Could not load js/encyclopedia-data.js.</div>`;
        });
      }
      return;
    }

    const eUi = window.NKS_ENCYCLOPEDIA_UI[lang] || window.NKS_ENCYCLOPEDIA_UI.nb || {};
    const fields = [
      { key: "iconLabel",  label: "Nav / Quick Icon Label",     defVal: eUi.iconLabel },
      { key: "modalTitle", label: "Encyclopedia Modal Title",   defVal: eUi.modalTitle },
      { key: "subtitle",   label: "Top Intro Subtitle",         defVal: eUi.subtitle, multiline: true },
      { key: "qafTitle",   label: "Qaf AI Box Title",           defVal: eUi.qafTitle },
      { key: "qafDesc",    label: "Qaf AI Box Description",     defVal: eUi.qafDesc, multiline: true },
      { key: "enumTitle",  label: "E-Numbers Table Heading",    defVal: eUi.enumTitle },
      { key: "disclaimer", label: "Bottom Scholarly Disclaimer",defVal: eUi.disclaimer, multiline: true }
    ];

    const builtins = window.NKS_ENCYCLOPEDIA_ENTRIES || [];
    const q = encQuery.trim().toLowerCase();
    const list = builtins.map(e => {
      const ov = cms.encyclopediaOverrides[e.id] || {};
      return {
        ...e,
        title: ov.title || e.title,
        body: ov.body || e.body,
        quranRefs: ov.quranRefs !== undefined ? ov.quranRefs : (e.quranRefs || ""),
        hadithRefs: ov.hadithRefs !== undefined ? ov.hadithRefs : (e.hadithRefs || ""),
        sources: ov.sources !== undefined ? ov.sources : (e.sources || ""),
        hidden: !!ov.hidden,
        hasOverride: Object.keys(ov).length > 0
      };
    }).filter(e => !q || `${pickLang(e.title, lang)} ${pickLang(e.title, "ar")} ${e.cat}`.toLowerCase().includes(q));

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
        <h4 style="margin:0 0 10px;color:var(--andalus-deep);">${esc(tC("encTextsHead"))}</h4>
        ${renderTextOverrideRowsHtml(cms, "encyclopedia", fields, lang)}
      </div>

      <div class="cms-card" style="margin-top:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h4 style="margin:0;color:var(--andalus-deep);">${esc(tC("encBuiltHead"))}</h4>
          <input type="search" id="cms-enc-search" class="form-control" style="max-width:280px;" value="${esc(encQuery)}" placeholder="${esc(tC("encSearchPh"))}" />
        </div>

        ${editE ? `
          <div class="cms-edit-box" style="margin-bottom:12px;">
            <div class="form-group"><label>${esc(tC("hgTitle"))} (${lang.toUpperCase()})</label><input type="text" id="cms-e-title" class="form-control" value="${esc(pickLang(editEov.title || editE.title, lang))}" /></div>
            <div class="form-group"><label>${esc(tC("hgDesc"))} (${lang.toUpperCase()})</label><textarea id="cms-e-body" class="form-control" rows="5">${esc(pickLang(editEov.body || editE.body, lang))}</textarea></div>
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

    const esInp = document.getElementById("cms-enc-search");
    if (esInp) esInp.addEventListener("input", () => {
      encQuery = esInp.value;
      renderAdmCms();
      const fresh = document.getElementById("cms-enc-search");
      if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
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
        cms.encyclopediaOverrides[editE.id] = { ...(cms.encyclopediaOverrides[editE.id] || {}), title: titleMap, body: bodyMap, quranRefs: qVal, hadithRefs: hVal, sources: sVal };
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
          ${groups.map(g => `<button type="button" class="filter-pill ${globalSecFilter === g ? "active" : ""}" data-cms-glgrp="${g}">${g === "all" ? esc(tC("glFilterAll")) : g.toUpperCase()}</button>`).join("")}
        </div>
        <p style="font-size:0.82rem;color:var(--ink-muted);margin:0 0 10px;">${esc(showingTxt)}</p>
        ${shown.map(f => renderTextOverrideRowsHtml(cms, f.sec, [f], lang)).join("")}
      </div>`;

    bindTextOverrideRows(box, cms, lang);

    const gInp = document.getElementById("cms-gl-search");
    if (gInp) gInp.addEventListener("input", () => {
      globalQuery = gInp.value;
      renderAdmCms();
      const fresh = document.getElementById("cms-gl-search");
      if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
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
        <label style="display:inline-flex;align-items:center;gap:7px;font-size:0.84rem;font-weight:800;color:var(--andalus-deep);cursor:pointer;">
          <input type="checkbox" id="cms-auto-tr-chk" checked />
          <span>${esc(tC("autoTrLbl"))}</span>
        </label>
      </div>

      <div class="filter-pills" style="margin:12px 0;">
        <button type="button" class="filter-pill ${cmsSubTab === "deals" ? "active" : ""}" data-cms-sub="deals">${esc(tC("stDeals"))}</button>
        <button type="button" class="filter-pill ${cmsSubTab === "guide" ? "active" : ""}" data-cms-sub="guide">${esc(tC("stGuide"))}</button>
        <button type="button" class="filter-pill ${cmsSubTab === "encyclopedia" ? "active" : ""}" data-cms-sub="encyclopedia">${esc(tC("stEnc"))}</button>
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
    else renderGlobalTextsCms(subBody, cms, cat, lang);

    box.querySelectorAll("[data-cms-jump-tab]").forEach(b => b.addEventListener("click", () => {
      const targetTab = b.dataset.cmsJumpTab;
      const btn = document.querySelector(`#admin-tabs .admin-tab-btn[data-adm-tab="${targetTab}"]`);
      if (btn && btn.style.display !== "none") btn.click();
    }));
  }

  window.__NKS_ADM_CMS = {
    CMS_I18N,
    renderAdmCms,
    getTabLabel: (l) => (CMS_I18N[l] && CMS_I18N[l].tabLbl) || CMS_I18N.nb.tabLbl
  };
})();
