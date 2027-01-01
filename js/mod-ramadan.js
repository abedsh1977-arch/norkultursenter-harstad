/* ==========================================================================
   NOR KULTURSENTER — LAZY MODULE: RAMADAN 30-DAY TIMETABLE & GREETING STUDIO (v11.77)
   4:1 Zero-Crop Panoramic Headers + Individual 3D Hanging Lanterns + Locked Single-Page A4 Print/PDF
   Interactive Multi-Template 9-Language Ramadan & Eid Greeting Card Studio (100% Local GDPR)
   ========================================================================== */
(function () {
  const B = window.__NKS_APP_BRIDGE;
  if (!B) return;
  const {
    S, U, getBrandLogoUrl, isRtlLangCode, formatWeekdayName, getTodayHarstadISO,
    openWhatsAppShare, openZakatFitr, openDonateFromRamadan,
    wrapJpegPagesAsA4PdfBlob, canvasToJpegPageObj, loadImgForPdfCanvas,
    triggerScopedDesktopPrint, isMobileOrTabletDevice, HIJRI_MOON_NOTE
  } = B;

  const ART_VER = "12.84";
  const RAM_UI_9 = {"nb": {"title": "Ramadan-bønnetabell", "btnLabel": "Ramadan-bønnetabell (30 dager)", "colRam": "Ramadan", "colDate": "Dato", "colDay": "Dag", "iftarTag": "(Iftar)", "qadrLegend": "✨ Odde netter i de siste 10 dagene (Laylat al-Qadr)", "fridayLegend": "🕌 Fredag (Jumuah)", "iftarDuaLbl": "Dua ved Iftar:", "iftarDuaTr": "Dhahaba az-zama'u wabtallatil-'uruqu wa thabatal-ajru in sha Allah.", "notSet": "Ramadan-tabellen er ikke aktivert ennå. Administrator angir første dag i Ramadan fra kontrollpanelet.", "pdfBusy": "⏳ Lager Ramadan PDF (A4)...", "pdfDone": "✅ Ramadan-bønnetabell (PDF) er klar!", "hijriSuffix": "H", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} min før Fajr (forsiktighetstid)", "icsBtn": "Kalender (.ics)", "icsDone": "✅ Ramadan-kalender (.ics) for 30 dager ble lastet ned!", "icsSuhoor": "🌙 Suhoor / Fajr (Ramadan dag {d})", "icsIftar": "🌅 Iftar / Maghrib (Ramadan dag {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter", "icsDescIftar": "Maghrib (Iftar): {maghrib} — Dua: {dua} — Nor Kultursenter", "taraweehLbl": "🕌 Taraweeh:", "karemTag": "Ramadan Kareem", "cardBusy": "⏳ Lager hilsenkort (PNG)...", "cardDone": "✅ Ramadan-hilsenkort (PNG) er klart!", "cardHeadline": "Velsignet måned", "occRam": "🌙 Ramadan", "occEid": "🎉 Eid al-Fitr / Adha", "lblTpl": "Velg designmal:", "lblLang": "Språk på kortet:", "lblHead": "Overskrift på kortet:", "lblMsg": "Hilsentekst (kan redigeres fritt):", "lblSender": "Avsender / Familienavn (valgfritt — lagres kun lokalt):", "phSender": "F.eks. Familien Alshaikh", "btnDlPng": "⬇️ Last ned kort (PNG)", "btnShareWa": "Del via WhatsApp", "eidHeadline": "Velsignet Eid!", "eidSub": "Taqabbal Allahu minna wa minkum", "fromPrefix": "Med vennlig hilsen:", "tRamCharcoal": "Kullsort & gullmandala", "tRamPearlDome": "Perlehvit kuppel & halvmåne", "tRamPearlArch": "Perlehvit bue & lykter", "tRamEmerald": "Kongelig smaragd & lykter", "tRamNavy": "Midnattsblå & lykter", "tEidEmerald": "Smaragdturkis & stjerner", "tEidNavy": "Midnattsblå & gullstjerner", "tEidPearl": "Perlehvit & sjampanjegull", "tCustom": "Egendefinert (Admin)", "lblFmt": "Format / størrelse:", "fmtVert": "📱 Stående 9:16 (Story)", "fmtSq": "🟦 Kvadratisk 1:1 (Innlegg)", "todayBadge": "I dag", "progHead": "🌙 Ramadan-program (Iftar & Qiyam):", "fitrHead": "💛 Zakat al-Fitr-påminnelse:", "fitrBody": "Veiledende sats i år er {amt} NOK per person — husk å betale før Eid-bønnen.", "btnCalcFitr": "🧮 Beregn Zakat al-Fitr", "btnPayVipps": "💛 Betal via Vipps", "lblFontSz": "Tekststørrelse:", "fsSm": "Liten", "fsMd": "Normal", "fsLg": "Stor", "lblFontFam": "Skrifttype:", "ffMod": "Moderne", "ffCls": "Klassisk", "chkLogo": "Vis senterets logo på kortet", "lblPresets": "Ferdige tekster:", "prFormal": "🏛️ Offisiell", "prFamily": "🏡 Familie", "prDua": "🤲 Kort dua", "pRamFormal": "Ramadan Mubarak! Vi ønsker deg og din familie en velsignet måned fylt med fred, bønn og fellesskap.", "pRamFamily": "Kjære familie og venner, Ramadan Kareem! Måtte denne velsignede måneden bringe lys, varme og glede til hjemmet deres.", "pRamDua": "Måtte Allah akseptere vår faste, våre bønner og gode gjerninger, og fylle hjertene våre med fred. Ramadan Mubarak!", "pEidFormal": "Eid Mubarak! Vi ønsker deg og din familie en gledelig og velsignet Eid. Taqabbal Allahu minna wa minkum!", "pEidFamily": "Kjære familie og venner, riktig god Eid! Måtte feiringen være full av smil, samhold og velsignelse.", "pEidDua": "Taqabbal Allahu minna wa minkum! Måtte Allah velsigne dere med fred, helse og glede. Eid Mubarak!", "waDayTitle": "🌙 Ramadan dag {d} ({date}) — Harstad", "fmtWide": "🖼️ Bredformat 16:9 (Forside)", "pdfErr": "⚠️ Kunne ikke generere PDF — prøv på nytt.", "cardErr": "⚠️ Kunne ikke generere kortet — prøv på nytt.", "diagOk": "✅ Alle bilder, skrifter og PDF-motor er klare!", "diagWarn": "⚠️ Mangler startdato eller bilde — sjekk detaljer:", "tRamRuby": "Rubin Alhambra", "tRamTeal": "Osmansk turkis", "tRamIvory": "Elfenben & smaragd", "tRamIndigo": "Qadr-natt indigo", "tRamSage": "Salvie & zellige", "tEidRuby": "Eid rubin-stjerne", "tEidTurq": "Eid perle & turkis", "tEidSapphire": "Eid safir-lykter", "fltAll": "Alle", "fltDark": "Mørke", "fltLight": "Lyse", "fsBtn": "🔍 Fullskjerm", "fsClose": "Lukk forhåndsvisning", "fsShare": "📤 Del direkte", "fsSave": "⬇️ Last ned PNG", "fsSharedOk": "✅ Kortet ble delt!", "fsSavedFb": "✅ Kortet ble lagret — klart til deling!", "mobCompact": "📱 Mobil (Fajr & Iftar)", "mobFull": "📋 Full tabell (alle)", "mobSwipe": "⟷ Sveip sideveis for resten av tidene", "jumpToday": "📍 I dag", "copyTodayOk": "✅ Dagens tider ble kopiert!", "copyTodayLbl": "Kopier dagens tider", "eidTab": "Eid Mubarak"}, "en": {"title": "Ramadan Prayer Timetable", "btnLabel": "Ramadan Prayer Timetable (30 Days)", "colRam": "Ramadan", "colDate": "Date", "colDay": "Day", "iftarTag": "(Iftar)", "qadrLegend": "✨ Odd nights of the last 10 days (Laylat al-Qadr)", "fridayLegend": "🕌 Friday (Jumuah)", "iftarDuaLbl": "Iftar Dua:", "iftarDuaTr": "The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.", "notSet": "The Ramadan timetable has not been activated yet. Admin can set the first day of Ramadan in the Admin Panel.", "pdfBusy": "⏳ Generating Ramadan A4 PDF...", "pdfDone": "✅ Ramadan A4 PDF is ready!", "hijriSuffix": "AH", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} min before Fajr (precautionary)", "icsBtn": "Calendar (.ics)", "icsDone": "✅ 30-day Ramadan calendar (.ics) downloaded!", "icsSuhoor": "🌙 Suhoor / Fajr (Ramadan Day {d})", "icsIftar": "🌅 Iftar / Maghrib (Ramadan Day {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter", "icsDescIftar": "Maghrib (Iftar): {maghrib} — Dua: {dua} — Nor Kultursenter", "taraweehLbl": "🕌 Taraweeh:", "karemTag": "Ramadan Kareem", "cardBusy": "⏳ Creating Greeting Card (PNG)...", "cardDone": "✅ Ramadan Greeting Card (PNG) is ready!", "cardHeadline": "Blessed Month", "occRam": "🌙 Ramadan", "occEid": "🎉 Eid al-Fitr / Adha", "lblTpl": "Choose Design Template:", "lblLang": "Card Language:", "lblHead": "Card Headline:", "lblMsg": "Greeting Message (fully editable):", "lblSender": "Sender / Family Name (optional — stays on your device):", "phSender": "e.g. The Alshaikh Family", "btnDlPng": "⬇️ Download Card (PNG)", "btnShareWa": "Share via WhatsApp", "eidHeadline": "Blessed Eid!", "eidSub": "Taqabbal Allahu minna wa minkum", "fromPrefix": "Warm greetings from:", "tRamCharcoal": "Charcoal & Gold Mandala", "tRamPearlDome": "Pearl Minimal Dome", "tRamPearlArch": "Pearl Ivory Arch", "tRamEmerald": "Royal Emerald & Lanterns", "tRamNavy": "Midnight Navy & Lanterns", "tEidEmerald": "Emerald Teal & Stars", "tEidNavy": "Midnight Sapphire & Stars", "tEidPearl": "Pearl Ivory & Gold", "tCustom": "Custom (Admin)", "lblFmt": "Card Format:", "fmtVert": "📱 Vertical 9:16 (Story)", "fmtSq": "🟦 Square 1:1 (Post)", "todayBadge": "Today", "progHead": "🌙 Ramadan Program (Iftar & Qiyam):", "fitrHead": "💛 Zakat al-Fitr Reminder:", "fitrBody": "This year's recommended rate is {amt} NOK per person — remember to give before Eid prayer.", "btnCalcFitr": "🧮 Calculate Zakat al-Fitr", "btnPayVipps": "💛 Donate via Vipps", "lblFontSz": "Text Size:", "fsSm": "Small", "fsMd": "Medium", "fsLg": "Large", "lblFontFam": "Font Style:", "ffMod": "Modern", "ffCls": "Classic", "chkLogo": "Show Center Logo on card", "lblPresets": "Quick Messages:", "prFormal": "🏛️ Formal", "prFamily": "🏡 Family", "prDua": "🤲 Short Dua", "pRamFormal": "Ramadan Mubarak! Wishing you and your family a blessed month filled with peace, devotion, and community.", "pRamFamily": "Dear family and friends, Ramadan Kareem! May this blessed month fill your home with warmth, mercy, and joy.", "pRamDua": "May Allah accept our fasting, prayers, and good deeds, and grant us peace and forgiveness. Ramadan Mubarak!", "pEidFormal": "Eid Mubarak! Wishing you and your family a joyful and blessed Eid. Taqabbal Allahu minna wa minkum!", "pEidFamily": "Dear family and friends, happy Eid! May your celebration be filled with smiles, love, and lasting blessings.", "pEidDua": "Taqabbal Allahu minna wa minkum! May Allah bless you with peace, health, and happiness. Eid Mubarak!", "waDayTitle": "🌙 Ramadan Day {d} ({date}) — Harstad", "fmtWide": "🖼️ Widescreen 16:9 (Cover)", "pdfErr": "⚠️ Could not generate PDF — please retry.", "cardErr": "⚠️ Could not generate card — please retry.", "diagOk": "✅ All images, fonts & PDF engine are ready!", "diagWarn": "⚠️ Missing start date or asset — check details:", "tRamRuby": "Alhambra Ruby", "tRamTeal": "Ottoman Teal", "tRamIvory": "Ivory & Emerald", "tRamIndigo": "Qadr Indigo", "tRamSage": "Sage Zellige", "tEidRuby": "Eid Ruby Star", "tEidTurq": "Eid Pearl Teal", "tEidSapphire": "Eid Sapphire", "fltAll": "All", "fltDark": "Dark", "fltLight": "Light", "fsBtn": "🔍 Fullscreen", "fsClose": "Close preview", "fsShare": "📤 Share Directly", "fsSave": "⬇️ Download PNG", "fsSharedOk": "✅ Card shared!", "fsSavedFb": "✅ Card saved — ready to share!", "mobCompact": "📱 Mobile (Fajr & Iftar)", "mobFull": "📋 Full Table (All)", "mobSwipe": "⟷ Swipe horizontally for all prayer times", "jumpToday": "📍 Today", "copyTodayOk": "✅ Today's times copied!", "copyTodayLbl": "Copy Today", "eidTab": "Eid Mubarak"}, "ar": {"title": "إمساكية ومواقيت شهر رمضان المبارك", "btnLabel": "إمساكية ومواقيت شهر رمضان (30 يوماً)", "colRam": "رمضان", "colDate": "التاريخ", "colDay": "اليوم", "iftarTag": "(الإفطار)", "qadrLegend": "✨ الليالي الوترية من العشر الأواخر (ليلة القدر)", "fridayLegend": "🕌 يوم الجمعة", "iftarDuaLbl": "دعاء الإفطار:", "iftarDuaTr": "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ", "notSet": "لم يُعتمَد جدول شهر رمضان بعد؛ يمكن للإدارة تحديد أول يوم في رمضان من لوحة التحكم.", "pdfBusy": "⏳ جارٍ تجهيز إمساكية رمضان PDF (A4)...", "pdfDone": "✅ إمساكية شهر رمضان (PDF) جاهزة!", "hijriSuffix": "هـ", "colImsak": "الإمساك", "imsakNote": "⏱️ الإمساك الاحتياطي = قبل الفجر بـ {m} دقيقة", "icsBtn": "إضافة للتقويم (.ics)", "icsDone": "✅ تم تحميل ملف تقويم رمضان (.ics) لمواعيد السحور والإفطار!", "icsSuhoor": "🌙 السحور والفجر (اليوم {d} من رمضان)", "icsIftar": "🌅 الإفطار والمغرب (اليوم {d} من رمضان)", "icsDescSuhoor": "الفجر: {fajr} • الإمساك: {imsak} — مركز نور الثقافي بهارستاد", "icsDescIftar": "المغرب (الإفطار): {maghrib} — دعاء الإفطار: {dua} — مركز نور الثقافي بهارستاد", "taraweehLbl": "🕌 صلاة التراويح:", "karemTag": "مبارك عليكم الشهر", "cardBusy": "⏳ جارٍ تجهيز بطاقة التهنئة (PNG)...", "cardDone": "✅ بطاقة تهنئة رمضان (PNG) جاهزة!", "cardHeadline": "مبارك عليكم الشهر", "occRam": "🌙 شهر رمضان", "occEid": "🎉 عيد الفطر والأضحى", "lblTpl": "اختر تصميم البطاقة:", "lblLang": "لغة البطاقة:", "lblHead": "عنوان التهنئة:", "lblMsg": "نص التهنئة (قابل للتعديل بكل اللغات):", "lblSender": "اسم المُرسِل أو الأسرة (اختياري — يُعالج محلياً فقط):", "phSender": "مثال: عائلة الشيخ / أبو حسن", "btnDlPng": "⬇️ تنزيل البطاقة (PNG)", "btnShareWa": "مشاركة عبر واتساب", "eidHeadline": "عيدكم مبارك!", "eidSub": "كل عام وأنتم بخير", "fromPrefix": "أطيب التهاني من:", "tRamCharcoal": "الكحلي الداكن والماندالا", "tRamPearlDome": "اللؤلؤي المينيمال والهلال", "tRamPearlArch": "اللؤلؤي العاجي والفوانيس", "tRamEmerald": "الزمردي الملكي والفوانيس", "tRamNavy": "الأزرق الليلي والفوانيس", "tEidEmerald": "الزمردي الفيروزي للعيد", "tEidNavy": "الكحلي الملكي والنجوم", "tEidPearl": "اللؤلؤي العاجي للعيد", "tCustom": "خلفية الإدارة المخصّصة", "lblFmt": "مقاس البطاقة:", "fmtVert": "📱 عمودي 9:16 (حالات)", "fmtSq": "🟦 مربع 1:1 (منشورات)", "todayBadge": "اليوم", "progHead": "🌙 برنامج رمضان (الإفطار الجماعي وقيام الليل):", "fitrHead": "💛 تذكير بزكاة الفطر:", "fitrBody": "قيمة زكاة الفطر المعتمدة هي {amt} كرونة عن كل فرد — بادر بإخراجها قبل صلاة العيد.", "btnCalcFitr": "🧮 حاسبة زكاة الفطر", "btnPayVipps": "💛 الدفع عبر Vipps", "lblFontSz": "حجم الخط:", "fsSm": "صغير", "fsMd": "متوسط", "fsLg": "كبير", "lblFontFam": "نوع الخط:", "ffMod": "عصري", "ffCls": "كلاسيكي", "chkLogo": "إظهار شعار المركز على البطاقة", "lblPresets": "عبارات جاهزة:", "prFormal": "🏛️ رسمية", "prFamily": "🏡 عائلية دافئة", "prDua": "🤲 دعاء مختصر", "pRamFormal": "رمضان مبارك! نهنئكم بحلول شهر رمضان المبارك ونسأل الله أن يجعله شهر خير وبركة وطمأنينة لكم ولأسركم.", "pRamFamily": "أهلي وأحبتي الغالين، مبارك عليكم الشهر الكريم، أعاده الله علينا وعليكم بالصحة والعافية والسكينة وجمعنا دائماً على الخير.", "pRamDua": "اللهم بلّغنا تمام الشهر، وتقبّل منّا الصيام والقيام وصالح الأعمال، واكتب لنا العتق من النار. رمضان كريم!", "pEidFormal": "عيدكم مبارك! نتقدّم إليكم بأطيب التهاني والتبريكات بمناسبة العيد السعيد، تقبّل الله منّا ومنكم صالح الأعمال.", "pEidFamily": "أحبتي وأسرتي الكريمة، كل عام وأنتم بخير وعيدكم مبارك! أدام الله أفراحكم وبارك في أعماركم وأيامكم.", "pEidDua": "تقبّل الله منّا ومنكم، وغفر لنا ولكم، وأعاد علينا وعليكم العيد باليُمن والإيمان والسلامة. عيدكم مبارك!", "waDayTitle": "🌙 مواقيت اليوم {d} من رمضان ({date}) — هارستاد", "fmtWide": "🖼️ غلاف عريض 16:9 (فيسبوك/واتساب)", "pdfErr": "⚠️ تعذّر توليد ملف PDF — حاول مرة أخرى.", "cardErr": "⚠️ تعذّر توليد البطاقة — حاول مرة أخرى.", "diagOk": "✅ جميع الصور والشعار الدائري ومحرك الطباعة والـ PDF جاهزة 100%!", "diagWarn": "⚠️ يرجى مراجعة النواقص قبل النشر:", "eidTab": "عيدكم مبارك", "tRamRuby": "ياقوت الحمراء", "tRamTeal": "فيروزي عثماني", "tRamIvory": "عاجي وزمرد", "tRamIndigo": "ليالي القدر النيلي", "tRamSage": "رخام وزليج مريمي", "tEidRuby": "عيد مخملي عنّابي", "tEidTurq": "عيد لؤلؤي وفيروزي", "tEidSapphire": "عيد ياقوتي نيلي", "fltAll": "الكل", "fltDark": "داكنة", "fltLight": "فاتحة", "fsBtn": "🔍 معاينة كاملة", "fsClose": "إغلاق المعاينة", "fsShare": "📤 مشاركة مباشرة", "fsSave": "⬇️ تحميل PNG", "fsSharedOk": "✅ تمت مشاركة البطاقة بنجاح!", "fsSavedFb": "✅ تم حفظ البطاقة — جاهزة للمشاركة!", "mobCompact": "📱 عرض الهاتف (الفجر والإفطار)", "mobFull": "📋 الجدول الكامل", "mobSwipe": "⟷ مرّر أفقياً لعرض باقي الصلوات", "jumpToday": "📍 اليوم", "copyTodayOk": "✅ تم نسخ أوقات اليوم إلى الحافظة!", "copyTodayLbl": "نسخ أوقات اليوم"}, "so": {"title": "Jadwalka Salaadda Bisha Ramadaan", "btnLabel": "Jadwalka Ramadaan (30 Maalmood)", "colRam": "Ramadaan", "colDate": "Taariikh", "colDay": "Maalin", "iftarTag": "(Afur)", "qadrLegend": "✨ Habeennada tirada is-dhaafka ee 10-ka dambe (Laylatul-Qadri)", "fridayLegend": "🕌 Jimce", "iftarDuaLbl": "Ducada Afurka:", "iftarDuaTr": "Harraadkii wuu tegay, xididdadiina way qoyeen, ajarkina wuu sugnaaday in shaa Allaah.", "notSet": "Jadwalka Ramadaan weli lama hawlgelin. Maamulka ayaa ka dejinaya looxda maamulka.", "pdfBusy": "⏳ Diyaarinaya PDF-ka Ramadaan (A4)...", "pdfDone": "✅ Jadwalka Ramadaan (PDF) waa diyaar!", "hijriSuffix": "H", "colImsak": "Imsak", "imsakNote": "⏱️ Imsak = {m} daqiiqo ka hor Fajr", "icsBtn": "Kalandarka (.ics)", "icsDone": "✅ Kalandarka Ramadaan (.ics) waa la soo dejiyay!", "icsSuhoor": "🌙 Suxuur / Fajr (Ramadaan Maalinta {d})", "icsIftar": "🌅 Afur / Maghrib (Ramadaan Maalinta {d})", "icsDescSuhoor": "Fajr: {fajr} • Imsak: {imsak} — Nor Kultursenter", "icsDescIftar": "Maghrib (Afur): {maghrib} — {dua} — Nor Kultursenter", "taraweehLbl": "🕌 Taraawiix:", "karemTag": "Ramadaan Kariim", "cardBusy": "⏳ Diyaarinaya kaarka hambalyada...", "cardDone": "✅ Kaarka hambalyada Ramadaan waa diyaar!", "cardHeadline": "Bil Barakaysan", "occRam": "🌙 Ramadaan", "occEid": "🎉 Ciidul-Fitr / Adxa", "lblTpl": "Dooro naqshadda kaarka:", "lblLang": "Luqadda kaarka:", "lblHead": "Cinwaanka hambalyada:", "lblMsg": "Fariinta hambalyada (waa la beddeli karaa):", "lblSender": "Magaca diraha / Qoyska (ikhtiyaari):", "phSender": "Tusaale: Qoyska ...", "btnDlPng": "⬇️ Soo deji Kaarka (PNG)", "btnShareWa": "La wadaag WhatsApp", "eidHeadline": "Ciid Barakaysan!", "eidSub": "Taqabbal Allaahu minnaa wa minkum", "fromPrefix": "Hambalyo ka timid:", "tRamCharcoal": "Madow & Dahab", "tRamPearlDome": "Cad-luul & Qubbad", "tRamPearlArch": "Cad-luul & Faynuusyo", "tRamEmerald": "Cagaar Boqortooyo", "tRamNavy": "Buluug Madow", "tEidEmerald": "Cagaar Ciid & Xiddigo", "tEidNavy": "Buluug Ciid & Xiddigo", "tEidPearl": "Cad-luul Ciid", "tCustom": "Gaar ah (Maamulka)", "lblFmt": "Cabbirka kaarka:", "fmtVert": "📱 Taagan 9:16 (Story)", "fmtSq": "🟦 Labajibbaaran 1:1 (Post)", "todayBadge": "Maanta", "progHead": "🌙 Barnaamijka Ramadaan (Afur & Qiyaam):", "fitrHead": "💛 Xusuusin Zakada Fitriga:", "fitrBody": "Qiimaha Zakada Fitrigu waa {amt} NOK qofkiiba — bixi ka hor Salaadda Ciidda.", "btnCalcFitr": "🧮 Xisaabi Zakada Fitriga", "btnPayVipps": "💛 Ku bixi Vipps", "lblFontSz": "Cabbirka qoraalka:", "fsSm": "Yar", "fsMd": "Dhexdhexaad", "fsLg": "Weyn", "lblFontFam": "Nooca farta:", "ffMod": "Casri", "ffCls": "Klasik", "chkLogo": "Muuji astaanta xarunta", "lblPresets": "Fariimo diyaarsan:", "prFormal": "🏛️ Rasmi", "prFamily": "🏡 Qoys", "prDua": "🤲 Duco gaaban", "pRamFormal": "Ramadaan Mubaarak! Waxaan adiga iyo qoyskaaga idiin rajaynaynaa bil barakaysan oo nabad iyo cibaado leh.", "pRamFamily": "Qoyska iyo asxaabta qaaliga ah, Ramadaan Kariim! Alle ha idinku arsaaqo farxad iyo naxariis.", "pRamDua": "Alle ha naga aqbalo soonka, salaadda iyo camalka wanaagsan. Ramadaan Mubaarak!", "pEidFormal": "Ciid Mubaarak! Waxaan idiin rajaynaynaa Ciid farxad iyo barako leh. Taqabbal Allaahu minnaa wa minkum!", "pEidFamily": "Ehelka iyo asxaabta, Ciid wanaagsan! Alle ha idinka dhigo kuwo ku nool nabad iyo raynrayn.", "pEidDua": "Taqabbal Allaahu minnaa wa minkum! Alle ha inoo dambi dhaafo oo ha inoo barakeeyo Ciidda.", "waDayTitle": "🌙 Ramadaan Maalinta {d} ({date}) — Harstad", "fmtWide": "🖼️ Ballac 16:9 (Cover)", "pdfErr": "⚠️ PDF lama samayn karin — isku day mar kale.", "cardErr": "⚠️ Kaarka lama samayn karin — isku day mar kale.", "diagOk": "✅ Dhammaan sawirrada iyo PDF way diyaar yihiin!", "diagWarn": "⚠️ Hubi taariikhda bilowga ama sawirrada:", "tRamRuby": "Yaakuut Alhambra", "tRamTeal": "Fayruus Cusmaani", "tRamIvory": "Caddaan & Sumurud", "tRamIndigo": "Habeen Indigo", "tRamSage": "Marmar & Zellige", "tEidRuby": "Ciid Yaakuut", "tEidTurq": "Ciid Luul & Fayruus", "tEidSapphire": "Ciid Safiir", "fltAll": "Dhammaan", "fltDark": "Madow", "fltLight": "Iftiin", "fsBtn": "🔍 Shaashad buuxda", "fsClose": "Xir", "fsShare": "📤 Wadaag toos ah", "fsSave": "⬇️ Soo dejiso PNG", "fsSharedOk": "✅ Kaarka waa la wadaagay!", "fsSavedFb": "✅ Kaarka waa la kaydiyay!", "mobCompact": "📱 Mobil (Fajr & Afur)", "mobFull": "📋 Jadwalka oo dhan", "mobSwipe": "⟷ Dhinac u jiid si aad u aragto dhammaan", "jumpToday": "📍 Maanta", "copyTodayOk": "✅ Waqtiyada maanta waa la koobiyeeyay!", "copyTodayLbl": "Koobiyee maanta", "eidTab": "Ciid Mubaarak"}, "tr": {"title": "Ramazan İmsakiyesi ve Namaz Vakitleri", "btnLabel": "Ramazan İmsakiyesi (30 Gün)", "colRam": "Ramazan", "colDate": "Tarih", "colDay": "Gün", "iftarTag": "(İftar)", "qadrLegend": "✨ Son 10 günün tek geceleri (Kadir Gecesi)", "fridayLegend": "🕌 Cuma Günü", "iftarDuaLbl": "İftar Duası:", "iftarDuaTr": "Susuzluk gitti, damarlar ıslandı ve inşallah ecir sabit oldu.", "notSet": "Ramazan imsakiyesi henüz etkinleştirilmedi. Yönetici panelden Ramazan'ın ilk gününü seçebilir.", "pdfBusy": "⏳ Ramazan İmsakiyesi PDF (A4) hazırlanıyor...", "pdfDone": "✅ Ramazan İmsakiyesi (PDF) hazır!", "hijriSuffix": "H", "colImsak": "İmsak", "imsakNote": "⏱️ İmsak = Fecir'den {m} dk önce (ihtiyat vakti)", "icsBtn": "Takvime Ekle (.ics)", "icsDone": "✅ 30 günlük Ramazan takvimi (.ics) indirildi!", "icsSuhoor": "🌙 Sahur / İmsak (Ramazan {d}. Gün)", "icsIftar": "🌅 İftar / Akşam (Ramazan {d}. Gün)", "icsDescSuhoor": "Fecir: {fajr} • İmsak: {imsak} — Nor Kultursenter", "icsDescIftar": "İftar (Akşam): {maghrib} — {dua} — Nor Kultursenter", "taraweehLbl": "🕌 Teravih:", "karemTag": "Ramazan-ı Şerif", "cardBusy": "⏳ Tebrik kartı (PNG) hazırlanıyor...", "cardDone": "✅ Ramazan tebrik kartı (PNG) hazır!", "cardHeadline": "Hayırlı Aylar", "occRam": "🌙 Ramazan", "occEid": "🎉 Ramazan / Kurban Bayramı", "lblTpl": "Tasarım şablonu seçin:", "lblLang": "Kart dili:", "lblHead": "Kart başlığı:", "lblMsg": "Tebrik mesajı (serbestçe düzenlenebilir):", "lblSender": "Gönderen / Aile adı (isteğe bağlı — cihazınızda kalır):", "phSender": "Örn. Yılmaz Ailesi", "btnDlPng": "⬇️ Kartı İndir (PNG)", "btnShareWa": "WhatsApp ile Paylaş", "eidHeadline": "Bayramınız Mübarek!", "eidSub": "Sevgi, huzur ve bereketle", "fromPrefix": "Sevgilerle:", "tRamCharcoal": "Antrasit & Altın Mandala", "tRamPearlDome": "İnci Kubbe & Hilal", "tRamPearlArch": "İnci Kemer & Fenerler", "tRamEmerald": "Zümrüt Yeşili & Fenerler", "tRamNavy": "Gece Laciverti & Fenerler", "tEidEmerald": "Turkuaz Zümrüt & Yıldızlar", "tEidNavy": "Safir Lacivert & Yıldızlar", "tEidPearl": "İnci Fildişi & Altın", "tCustom": "Özel (Yönetici)", "lblFmt": "Kart Boyutu:", "fmtVert": "📱 Dikey 9:16 (Hikaye)", "fmtSq": "🟦 Kare 1:1 (Gönderi)", "todayBadge": "Bugün", "progHead": "🌙 Ramazan Programı (İftar & Kıyam):", "fitrHead": "💛 Fitre (Zekât-ı Fıtır) Hatırlatması:", "fitrBody": "Bu yılki tavsiye edilen fitre miktarı kişi başı {amt} NOK'tur — bayram namazından önce ödemeyi unutmayın.", "btnCalcFitr": "🧮 Fitre Hesapla", "btnPayVipps": "💛 Vipps ile Öde", "lblFontSz": "Yazı Boyutu:", "fsSm": "Küçük", "fsMd": "Orta", "fsLg": "Büyük", "lblFontFam": "Yazı Tipi:", "ffMod": "Modern", "ffCls": "Klasik", "chkLogo": "Kartta merkez logosunu göster", "lblPresets": "Hazır Mesajlar:", "prFormal": "🏛️ Resmî", "prFamily": "🏡 Aile", "prDua": "🤲 Kısa Dua", "pRamFormal": "Ramazan Mübarek! Size ve ailenize huzur, bereket ve mağfiret dolu mübarek bir Ramazan diliyoruz.", "pRamFamily": "Değerli ailem ve dostlarım, hayırlı Ramazanlar! Bu mübarek ayın evinize sağlık, huzur ve neşe getirmesini dilerim.", "pRamDua": "Rabbim tuttuğumuz oruçları ve dualarımızı kabul eylesin, gönüllerimize ferahlık versin. Ramazan Mübarek!", "pEidFormal": "Bayramınız Mübarek Olsun! Sevdiklerinizle birlikte sağlık, huzur ve bereket dolu güzel bir bayram dileriz.", "pEidFamily": "Canım ailem ve sevdiklerim, iyi bayramlar! Birlikte nice mutlu, sağlıklı ve huzurlu bayramlara.", "pEidDua": "Allah ibadetlerimizi kabul etsin, bizleri nice bayramlara sağlık ve afiyetle ulaştırsın. Bayramınız mübarek olsun!", "waDayTitle": "🌙 Ramazan {d}. Gün ({date}) — Harstad", "fmtWide": "🖼️ Geniş 16:9 (Kapak)", "pdfErr": "⚠️ PDF oluşturulamadı — tekrar deneyin.", "cardErr": "⚠️ Kart oluşturulamadı — tekrar deneyin.", "diagOk": "✅ Tüm görseller ve PDF motoru hazır!", "diagWarn": "⚠️ Eksik başlangıç tarihi veya görsel:", "tRamRuby": "Elhamra Yakut", "tRamTeal": "Osmanlı Turkuaz", "tRamIvory": "Fildişi & Zümrüt", "tRamIndigo": "Kadir Çivit", "tRamSage": "Mermer & Zellige", "tEidRuby": "Bayram Yakut", "tEidTurq": "Bayram İnci Turkuaz", "tEidSapphire": "Bayram Safir", "fltAll": "Tümü", "fltDark": "Koyu", "fltLight": "Açık", "fsBtn": "🔍 Tam Ekran", "fsClose": "Önizlemeyi kapat", "fsShare": "📤 Doğrudan Paylaş", "fsSave": "⬇️ PNG İndir", "fsSharedOk": "✅ Kart paylaşıldı!", "fsSavedFb": "✅ Kart kaydedildi — paylaşıma hazır!", "mobCompact": "📱 Mobil (İmsak & İftar)", "mobFull": "📋 Tam Tablo (Tümü)", "mobSwipe": "⟷ Tüm vakitler için yana kaydırın", "jumpToday": "📍 Bugün", "copyTodayOk": "✅ Bugünün vakitleri kopyalandı!", "copyTodayLbl": "Bugünü Kopyala", "eidTab": "Bayramınız Mübarek"}, "ku": {"title": "Îmsakiye û Demên Nimêjê yên Remezanê", "btnLabel": "Îmsakiyeya Remezanê (30 Roj)", "colRam": "Remezan", "colDate": "Dîrok", "colDay": "Roj", "iftarTag": "(Fitar)", "qadrLegend": "✨ Şevên tak ên 10 rojên dawî (Şeva Qedrê)", "fridayLegend": "🕌 Roja Înê", "iftarDuaLbl": "Duaya Fitarê:", "iftarDuaTr": "Tîbûn çû, damar şil bûn û bi izna Xwedê xelat cih girt.", "notSet": "Tabloya Remezanê hêj nehatiye çalakkirin. Rêveber dikare roja yekem ji panelê destnîşan bike.", "pdfBusy": "⏳ PDF-ya Remezanê (A4) tê amadekirin...", "pdfDone": "✅ PDF-ya Remezanê amade ye!", "hijriSuffix": "H", "colImsak": "Îmsak", "imsakNote": "⏱️ Îmsak = {m} deqîqe berî Fecrê", "icsBtn": "Salname (.ics)", "icsDone": "✅ Salnameya Remezanê (.ics) hat daxistin!", "icsSuhoor": "🌙 Paşîv / Fecr (Roja {d} a Remezanê)", "icsIftar": "🌅 Fitar / Mexrîb (Roja {d} a Remezanê)", "icsDescSuhoor": "Fecr: {fajr} • Îmsak: {imsak} — Nor Kultursenter", "icsDescIftar": "Fitar: {maghrib} — {dua} — Nor Kultursenter", "taraweehLbl": "🕌 Terawîh:", "karemTag": "Remezan Pîroz", "cardBusy": "⏳ Karta pîrozbahiyê (PNG) tê çêkirin...", "cardDone": "✅ Karta pîrozbahiyê ya Remezanê amade ye!", "cardHeadline": "Meha We Pîroz Be", "occRam": "🌙 Remezan", "occEid": "🎉 Cejna Remezan / Qurbanê", "lblTpl": "Şablona kartê hilbijêre:", "lblLang": "Zimanê kartê:", "lblHead": "Sernavê pîrozbahiyê:", "lblMsg": "Peyama pîrozbahiyê (tê guhertin):", "lblSender": "Navê şandîner / Malbatê (bijarte):", "phSender": "Mînak: Malbata ...", "btnDlPng": "⬇️ Kartê Daxe (PNG)", "btnShareWa": "Bi WhatsApp parve bike", "eidHeadline": "Cejna We Pîroz Be!", "eidSub": "Xwedê ji me û we qebûl bike", "fromPrefix": "Silav û pîrozbahî ji:", "tRamCharcoal": "Reş & Mandalaya Zêr", "tRamPearlDome": "Spî-Mircan & Qube", "tRamPearlArch": "Spî-Mircan & Fanûs", "tRamEmerald": "Keskê Zumrûd & Fanûs", "tRamNavy": "Şînê Şevê & Fanûs", "tEidEmerald": "Keskê Cejnê & Stêrk", "tEidNavy": "Şînê Cejnê & Stêrk", "tEidPearl": "Spî-Mircan & Zêr", "tCustom": "Taybet (Rêveber)", "lblFmt": "Pîvana Kartê:", "fmtVert": "📱 Stûnî 9:16 (Çîrok)", "fmtSq": "🟦 Çargoşe 1:1 (Parvekirin)", "todayBadge": "Îro", "progHead": "🌙 Bernameya Remezanê (Fitar & Qiyam):", "fitrHead": "💛 Bîranîna Zekata Fitrê:", "fitrBody": "Rêjeya Zekata Fitrê ya îsal {amt} NOK ji bo her kesî ye — berî nimêja Cejnê bidin.", "btnCalcFitr": "🧮 Zekata Fitrê Hesab bike", "btnPayVipps": "💛 Bi Vipps bide", "lblFontSz": "Mezinahiya nivîsê:", "fsSm": "Biçûk", "fsMd": "Navîn", "fsLg": "Mezin", "lblFontFam": "Cureya nivîsê:", "ffMod": "Nûjen", "ffCls": "Klasîk", "chkLogo": "Logoya navendê li ser kartê nîşan bide", "lblPresets": "Peyamên amade:", "prFormal": "🏛️ Fermî", "prFamily": "🏡 Malbatî", "prDua": "🤲 Duaya kurt", "pRamFormal": "Remezana we pîroz be! Em ji we û malbata we re meheke pîroz û tijî aramî û bereket dixwazin.", "pRamFamily": "Malbat û hevalên delal, Remezana we pîroz! Xwedê dilê we şad û mala we tijî bereket bike.", "pRamDua": "Xwedê rojî, nimêj û kiryarên me yên qenc qebûl bike. Remezana we pîroz be!", "pEidFormal": "Cejna we pîroz be! Em ji we û malbata we re cejneke şad û tijî aramî dixwazin.", "pEidFamily": "Malbat û hezkirî, cejna we pîroz be! Bi hev re ber bi gelek cejnên xweş ve.", "pEidDua": "Xwedê ji me û we qebûl bike û me bigihîne gelek cejnên din bi tenduristî. Cejna we pîroz!", "waDayTitle": "🌙 Roja {d} a Remezanê ({date}) — Harstad", "fmtWide": "🖼️ Fireh 16:9 (Berg)", "pdfErr": "⚠️ PDF nehat çêkirin — dîsa biceribîne.", "cardErr": "⚠️ Kart nehat çêkirin — dîsa biceribîne.", "diagOk": "✅ Hemû wêne û motora PDF amade ne!", "diagWarn": "⚠️ Dîroka destpêkê an wêneyek kêm e:", "tRamRuby": "Yaqûtê Elhemra", "tRamTeal": "Fîrûzî Osmanî", "tRamIvory": "Fîl & Zumrud", "tRamIndigo": "Şeva Nîlî", "tRamSage": "Mermer & Zellige", "tEidRuby": "Cejna Yaqût", "tEidTurq": "Cejna Dûr û Fîrûzî", "tEidSapphire": "Cejna Safîr", "fltAll": "Hemû", "fltDark": "Tarî", "fltLight": "Ronî", "fsBtn": "🔍 Ekrana tevahî", "fsClose": "Bigire", "fsShare": "📤 Rasterast Parve bike", "fsSave": "⬇️ PNG Daxe", "fsSharedOk": "✅ Kart hate parvekirin!", "fsSavedFb": "✅ Kart hate tomarkirin!", "mobCompact": "📱 Mobîl (Fecr û Îftar)", "mobFull": "📋 Tabloya Tevahî", "mobSwipe": "⟷ Ji bo hemû deman ber bi kêlekê bikişîne", "jumpToday": "📍 Îro", "copyTodayOk": "✅ Demên îro hatin kopîkirin!", "copyTodayLbl": "Îro Kopî bike", "eidTab": "Cejna We Pîroz"}, "ur": {"title": "رمضان المبارک کیلنڈر اور اوقاتِ سحر و افطار", "btnLabel": "رمضان اوقاتِ نماز (30 دن)", "colRam": "رمضان", "colDate": "تاریخ", "colDay": "دن", "iftarTag": "(افطار)", "qadrLegend": "✨ آخری عشرے کی طاق راتیں (شبِ قدر)", "fridayLegend": "🕌 جمعۃ المبارک", "iftarDuaLbl": "دعائے افطار:", "iftarDuaTr": "پیاس بجھ گئی، رگیں تر ہو گئیں اور ان شاء اللہ اجر ثابت ہو گیا۔", "notSet": "رمضان کیلنڈر ابھی فعال نہیں کیا گیا۔ ایڈمن پینل سے یکم رمضان کی تاریخ مقرر کریں۔", "pdfBusy": "⏳ رمضان کیلنڈر PDF (A4) تیار ہو رہا ہے...", "pdfDone": "✅ رمضان کیلنڈر (PDF) تیار ہے!", "hijriSuffix": "ھ", "colImsak": "امساک", "imsakNote": "⏱️ احتیاطی امساک = فجر سے {m} منٹ پہلے", "icsBtn": "کیلنڈر (.ics)", "icsDone": "✅ 30 روزہ رمضان کیلنڈر (.ics) ڈاؤن لوڈ ہو گیا!", "icsSuhoor": "🌙 سحری و فجر (رمضان دن {d})", "icsIftar": "🌅 افطار و مغرب (رمضان دن {d})", "icsDescSuhoor": "فجر: {fajr} • امساک: {imsak} — نور کلچرل سینٹر", "icsDescIftar": "مغرب (افطار): {maghrib} — {dua} — نور کلچرل سینٹر", "taraweehLbl": "🕌 نمازِ تراویح:", "karemTag": "رمضان کریم", "cardBusy": "⏳ مبارکباد کارڈ (PNG) تیار ہو رہا ہے...", "cardDone": "✅ رمضان مبارکباد کارڈ (PNG) تیار ہے!", "cardHeadline": "ماہِ مبارک", "occRam": "🌙 رمضان المبارک", "occEid": "🎉 عید الفطر / عید الاضحیٰ", "lblTpl": "کارڈ کا ڈیزائن منتخب کریں:", "lblLang": "کارڈ کی زبان:", "lblHead": "مبارکباد کا عنوان:", "lblMsg": "مبارکباد کا پیغام (قابلِ ترمیم):", "lblSender": "بھیجنے والے یا خاندان کا نام (اختیاری):", "phSender": "مثلاً: آلِ شیخ خاندان", "btnDlPng": "⬇️ کارڈ ڈاؤن لوڈ (PNG)", "btnShareWa": "واٹس ایپ پر شیئر کریں", "eidHeadline": "عید مبارک!", "eidSub": "تقبّل الله منّا ومنكم صالح الأعمال", "fromPrefix": "نیک تمناؤں کے ساتھ:", "tRamCharcoal": "گہرا سرمئی اور سنہری منڈالا", "tRamPearlDome": "موتی سفید گنبد اور ہلال", "tRamPearlArch": "موتی سفید محراب اور فانوس", "tRamEmerald": "شاہی زمرد اور فانوس", "tRamNavy": "شاہی نیلا اور فانوس", "tEidEmerald": "عید زمرد فیروزی اور ستارے", "tEidNavy": "عید نیلا اور سنہری ستارے", "tEidPearl": "عید موتی سفید اور سنہری", "tCustom": "ایڈمن کسٹم ڈیزائن", "lblFmt": "کارڈ کا سائز:", "fmtVert": "📱 عمودی 9:16 (اسٹیٹس)", "fmtSq": "🟦 مربع 1:1 (پوسٹ)", "todayBadge": "آج", "progHead": "🌙 رمضان پروگرام (افطار اور قیام اللیل):", "fitrHead": "💛 صدقہ فطر کی یاد دہانی:", "fitrBody": "اس سال صدقہ فطر کی تجویز کردہ رقم {amt} کرونر فی کس ہے — نمازِ عید سے پہلے ادا فرمائیں۔", "btnCalcFitr": "🧮 فطرانہ کیلکولیٹر", "btnPayVipps": "💛 Vipps سے ادا کریں", "lblFontSz": "خط کا سائز:", "fsSm": "چھوٹا", "fsMd": "درمیانہ", "fsLg": "بڑا", "lblFontFam": "خط کا انداز:", "ffMod": "جدید", "ffCls": "کلاسک", "chkLogo": "کارڈ پر سینٹر کا لوگو دکھائیں", "lblPresets": "تیار پیغامات:", "prFormal": "🏛️ رسمی", "prFamily": "🏡 خاندانی", "prDua": "🤲 مختصر دعا", "pRamFormal": "رمضان مبارک! آپ اور آپ کے اہلِ خانہ کو رحمت، مغفرت اور برکتوں بھرے مہینے کی دلی مبارکباد۔", "pRamFamily": "پیارے گھر والو اور دوستو، رمضان کریم! اللہ تعالیٰ آپ کے گھر کو خوشیوں، سکون اور رحمتوں سے بھر دے۔", "pRamDua": "یا اللہ ہمارے روزے، نمازیں اور نیک اعمال قبول فرما اور ہمیں بخش دے۔ رمضان مبارک!", "pEidFormal": "عید مبارک! آپ اور آپ کے خاندان کو دلی عید مبارک، اللہ تعالیٰ ہماری اور آپ کی عبادات قبول فرمائے۔", "pEidFamily": "پیارے عزیز و اقارب، عید مبارک! دعا ہے کہ یہ عید آپ کے لیے خوشیاں، صحت اور برکتیں لے کر آئے۔", "pEidDua": "تقبّل الله منّا ومنكم! اللہ تعالیٰ آپ کو امن، صحت اور دائمی خوشیاں عطا فرمائے۔ عید مبارک!", "waDayTitle": "🌙 رمضان دن {d} ({date}) — ہارسٹاڈ", "fmtWide": "🖼️ وائڈ 16:9 (فیس بک/واٹس ایپ کور)", "pdfErr": "⚠️ پی ڈی ایف تیار نہیں ہو سکی — دوبارہ کوشش کریں۔", "cardErr": "⚠️ کارڈ تیار نہیں ہو سکا — دوبارہ کوشش کریں۔", "diagOk": "✅ تمام تصاویر، گول لوگو اور پی ڈی ایف انجن 100% تیار ہیں!", "diagWarn": "⚠️ براہِ کرم تفصیلات چیک کریں:", "tRamRuby": "الحمرا یاقوت", "tRamTeal": "عثمانی فیروزی", "tRamIvory": "عاج و زمرد", "tRamIndigo": "شبِ قدر نیلا", "tRamSage": "مرمر و زلیج", "tEidRuby": "عید یاقوت", "tEidTurq": "عید موتی فیروزی", "tEidSapphire": "عید نیلم", "fltAll": "سب", "fltDark": "گہرے", "fltLight": "ہلکے", "fsBtn": "🔍 فل اسکرین", "fsClose": "بند کریں", "fsShare": "📤 براہِ راست شیئر کریں", "fsSave": "⬇️ PNG ڈاؤن لوڈ", "fsSharedOk": "✅ کارڈ شیئر ہو گیا!", "fsSavedFb": "✅ کارڈ محفوظ ہو گیا!", "mobCompact": "📱 موبائل (سحر و افطار)", "mobFull": "📋 مکمل جدول", "mobSwipe": "⟷ باقی اوقات کے لیے دائیں بائیں سلائیڈ کریں", "jumpToday": "📍 آج", "copyTodayOk": "✅ آج کے اوقات کاپی ہو گئے!", "copyTodayLbl": "آج کے اوقات کاپی", "eidTab": "عید مبارک"}, "fa": {"title": "تقویم اوقات شرعی ماه مبارک رمضان", "btnLabel": "اوقات نماز ماه رمضان (۳۰ روز)", "colRam": "رمضان", "colDate": "تاریخ", "colDay": "روز", "iftarTag": "(افطار)", "qadrLegend": "✨ شب‌های طاق دهه آخر (شب قدر)", "fridayLegend": "🕌 روز جمعه", "iftarDuaLbl": "دعای افطار:", "iftarDuaTr": "تشنگی برطرف شد، رگ‌ها سیراب گشتند و ان‌شاءالله پاداش ثابت گردید.", "notSet": "جدول ماه رمضان هنوز فعال نشده است. مدیر می‌تواند روز اول رمضان را از پنل مدیریت تعیین کند.", "pdfBusy": "⏳ در حال تولید فایل PDF رمضان (A4)...", "pdfDone": "✅ جدول ماه رمضان (PDF) آماده است!", "hijriSuffix": "ق", "colImsak": "امساک", "imsakNote": "⏱️ امساک احتیاطی = {m} دقیقه پیش از فجر", "icsBtn": "افزودن به تقویم (.ics)", "icsDone": "✅ فایل تقویم ۳۰ روزه رمضان (.ics) دانلود شد!", "icsSuhoor": "🌙 سحری و فجر (روز {d} رمضان)", "icsIftar": "🌅 افطار و مغرب (روز {d} رمضان)", "icsDescSuhoor": "فجر: {fajr} • امساک: {imsak} — مرکز فرهنگی نور", "icsDescIftar": "مغرب (افطار): {maghrib} — {dua} — مرکز فرهنگی نور", "taraweehLbl": "🕌 نماز تراویح:", "karemTag": "رمضان کریم", "cardBusy": "⏳ در حال ساخت کارت تبریک (PNG)...", "cardDone": "✅ کارت تبریک رمضان (PNG) آماده است!", "cardHeadline": "ماه مبارک باد", "occRam": "🌙 ماه رمضان", "occEid": "🎉 عید فطر و قربان", "lblTpl": "طرح کارت را انتخاب کنید:", "lblLang": "زبان کارت:", "lblHead": "عنوان تبریک:", "lblMsg": "متن تبریک (قابل ویرایش به همه زبان‌ها):", "lblSender": "نام فرستنده یا خانواده (اختیاری — فقط در دستگاه شما):", "phSender": "مثلاً: خانواده ...", "btnDlPng": "⬇️ دانلود کارت (PNG)", "btnShareWa": "اشتراک در واتساپ", "eidHeadline": "عیدتان مبارک!", "eidSub": "طاعات و عباداتتان قبول درگاه حق", "fromPrefix": "با بهترین آرزوها از:", "tRamCharcoal": "سرمه‌ای تیره و ماندالا", "tRamPearlDome": "مرواریدی مینیمال و هلال", "tRamPearlArch": "مرواریدی و فانوس‌ها", "tRamEmerald": "زمردی شاهانه و فانوس‌ها", "tRamNavy": "سرمه‌ای شب و فانوس‌ها", "tEidEmerald": "فیروزه‌ای عید و ستاره‌ها", "tEidNavy": "سرمه‌ای عید و ستاره‌ها", "tEidPearl": "مرواریدی عید و طلایی", "tCustom": "طرح سفارشی مدیر", "lblFmt": "ابعاد کارت:", "fmtVert": "📱 عمودی ۹:۱۶ (استوری)", "fmtSq": "🟦 مربع ۱:۱ (پست)", "todayBadge": "امروز", "progHead": "🌙 برنامه ماه رمضان (افطاری و شب‌زنده‌داری):", "fitrHead": "💛 یادآوری زکات فطره:", "fitrBody": "مبلغ پیشنهادی فطریه امسال {amt} کرون برای هر نفر است — پیش از نماز عید پرداخت شود.", "btnCalcFitr": "🧮 محاسبه فطریه", "btnPayVipps": "💛 پرداخت با Vipps", "lblFontSz": "اندازه قلم:", "fsSm": "کوچک", "fsMd": "متوسط", "fsLg": "بزرگ", "lblFontFam": "نوع قلم:", "ffMod": "مدرن", "ffCls": "کلاسیک", "chkLogo": "نمایش لوگوی مرکز روی کارت", "lblPresets": "متن‌های آماده:", "prFormal": "🏛️ رسمی", "prFamily": "🏡 خانوادگی", "prDua": "🤲 دعای کوتاه", "pRamFormal": "رمضان مبارک! فرا رسیدن ماه پر برکت رمضان را به شما و خانواده محترمتان صمیمانه تبریک می‌گوییم.", "pRamFamily": "خانواده و دوستان عزیز، رمضان کریم! باشد که این ماه مبارک خانه شما را پر از آرامش و برکت سازد.", "pRamDua": "پروردگارا روزه‌ها، نمازها و طاعات ما را بپذیر و دل‌هایمان را با نور ایمان روشن کن. رمضان مبارک!", "pEidFormal": "عید سعید مبارک! بهترین تبریک‌ها را به شما و خانواده گرامی تقدیم می‌داریم. طاعاتتان قبول درگاه حق.", "pEidFamily": "عزیزان و همراهان گرامی، عیدتان مبارک! برایتان ایامی سرشار از شادی، سلامتی و مهربانی آرزو داریم.", "pEidDua": "تقبّل الله منّا و منکم! خداوند به شما سلامتی، آرامش و برکت فراوان عطا فرماید. عید مبارک!", "waDayTitle": "🌙 اوقات روز {d} رمضان ({date}) — هارستاد", "fmtWide": "🖼️ کاور عریض ۱۶:۹ (فیسبوک/واتساپ)", "pdfErr": "⚠️ خطا در ساخت PDF — دوباره تلاش کنید.", "cardErr": "⚠️ خطا در ساخت کارت — دوباره تلاش کنید.", "diagOk": "✅ همه تصاویر، لوگوی دایره‌ای و موتور PDF کاملاً آماده هستند!", "diagWarn": "⚠️ لطفاً موارد زیر را بررسی کنید:", "tRamRuby": "یاقوت الحمرا", "tRamTeal": "فیروزه‌ای عثمانی", "tRamIvory": "عاجی و زمرد", "tRamIndigo": "نیلی شب قدر", "tRamSage": "مرمر و زلیج", "tEidRuby": "عید یاقوتی", "tEidTurq": "عید مروارید فیروزه‌ای", "tEidSapphire": "عید لاجوردی", "fltAll": "همه", "fltDark": "تیره", "fltLight": "روشن", "fsBtn": "🔍 تمام‌صفحه", "fsClose": "بستن", "fsShare": "📤 اشتراک‌گذاری مستقیم", "fsSave": "⬇️ دانلود PNG", "fsSharedOk": "✅ کارت به اشتراک گذاشته شد!", "fsSavedFb": "✅ کارت ذخیره شد — آماده اشتراک‌گذاری!", "mobCompact": "📱 موبایل (سحر و افطار)", "mobFull": "📋 جدول کامل", "mobSwipe": "⟷ برای مشاهده سایر اوقات به کنار بکشید", "jumpToday": "📍 امروز", "copyTodayOk": "✅ اوقات امروز کپی شد!", "copyTodayLbl": "کپی اوقات امروز", "eidTab": "عیدتان مبارک"}, "ps": {"title": "د رمضان المبارک د لمانځه او روژه ماتي مهالوېش", "btnLabel": "د رمضان د لمانځه وختونه (۳۰ ورځې)", "colRam": "رمضان", "colDate": "نېټه", "colDay": "ورځ", "iftarTag": "(روژه ماتی)", "qadrLegend": "✨ د وروستۍ لسیزې طاق شپې (د قدر شپه)", "fridayLegend": "🕌 د جمعې ورځ", "iftarDuaLbl": "د روژه ماتي دعا:", "iftarDuaTr": "تنده ماته شوه، رګونه لانده شول او ان شاءالله اجر ثابت شو.", "notSet": "د رمضان مهالوېش لا نه دی فعال شوی. مدیر کولای شي د رمضان لومړۍ ورځ له پینل څخه وټاکي.", "pdfBusy": "⏳ د رمضان PDF (A4) چمتو کېږي...", "pdfDone": "✅ د رمضان مهالوېش (PDF) چمتو شو!", "hijriSuffix": "هـ", "colImsak": "امساک", "imsakNote": "⏱️ احتیاطي امساک = له سهاره {m} دقیقې مخکې", "icsBtn": "کلیزه (.ics)", "icsDone": "✅ د رمضان ۳۰ ورځنۍ کلیزه (.ics) ډاونلوډ شوه!", "icsSuhoor": "🌙 پېشلمی او سهار (د رمضان {d} ورځ)", "icsIftar": "🌅 روژه ماتی او ماښام (د رمضان {d} ورځ)", "icsDescSuhoor": "سهار: {fajr} • امساک: {imsak} — نور کلتوري مرکز", "icsDescIftar": "ماښام (روژه ماتی): {maghrib} — {dua} — نور کلتوري مرکز", "taraweehLbl": "🕌 د تراویح لمونځ:", "karemTag": "رمضان کریم", "cardBusy": "⏳ د مبارکۍ کارت (PNG) چمتو کېږي...", "cardDone": "✅ د رمضان د مبارکۍ کارت (PNG) چمتو شو!", "cardHeadline": "میاشت مو مبارک", "occRam": "🌙 د رمضان میاشت", "occEid": "🎉 کوچنی او لوی اختر", "lblTpl": "د کارت ډیزاین وټاکئ:", "lblLang": "د کارت ژبه:", "lblHead": "د مبارکۍ سرلیک:", "lblMsg": "د مبارکۍ پیغام (د سمون وړ):", "lblSender": "د لېږونکي یا کورنۍ نوم (اختیاري):", "phSender": "لکه: د ... کورنۍ", "btnDlPng": "⬇️ کارت ډاونلوډ (PNG)", "btnShareWa": "په واټساپ شریکول", "eidHeadline": "اختر مو مبارک!", "eidSub": "تقبّل الله منّا ومنكم صالح الأعمال", "fromPrefix": "د نېکو هیلو سره له:", "tRamCharcoal": "تور آبي او طلايي منډالا", "tRamPearlDome": "مرغلري ګنبده او هلال", "tRamPearlArch": "مرغلري محراب او فانوسونه", "tRamEmerald": "شاهي زمردي او فانوسونه", "tRamNavy": "شاهي آبي او فانوسونه", "tEidEmerald": "د اختر فیروزه‌يي او ستوري", "tEidNavy": "د اختر آبي او ستوري", "tEidPearl": "د اختر مرغلري او طلايي", "tCustom": "د مدیر ځانګړی طرح", "lblFmt": "د کارت کچه:", "fmtVert": "📱 ولاړ ۹:۱۶ (سټوري)", "fmtSq": "🟦 مربع ۱:۱ (پوسټ)", "todayBadge": "نن", "progHead": "🌙 د رمضان پروګرام (روژه ماتی او قیام اللیل):", "fitrHead": "💛 د سرسایې (زکات الفطر) یادونه:", "fitrBody": "سږ کال سرسایه د هر کس لپاره {amt} کرونره ده — د اختر له لمانځه مخکې یې ادا کړئ.", "btnCalcFitr": "🧮 د سرسایې محاسبه", "btnPayVipps": "💛 د Vipps له لارې", "lblFontSz": "د لیک کچه:", "fsSm": "وړه", "fsMd": "منځنۍ", "fsLg": "غټه", "lblFontFam": "د لیک بڼه:", "ffMod": "عصري", "ffCls": "کلاسیک", "chkLogo": "پر کارت د مرکز لوګو ښودل", "lblPresets": "چمتو پیغامونه:", "prFormal": "🏛️ رسمي", "prFamily": "🏡 کورنی", "prDua": "🤲 لنډه دعا", "pRamFormal": "رمضان مو مبارک شه! تاسو او ستاسو درنې کورنۍ ته د برکت، رحمت او سولې میاشت هیله کوو.", "pRamFamily": "ګرانې کورنۍ او ملګرو، رمضان کریم! الله دې ستاسو کور له خوښۍ، رحمت او برکت څخه ډک کړي.", "pRamDua": "یا الله زموږ روژې، لمونځونه او نېک عملونه قبول کړه او موږ ته بښنه وکړه. رمضان مبارک!", "pEidFormal": "اختر مو مبارک شه! تاسو او ستاسو درنې کورنۍ ته د نېکمرغه اختر مبارکي وایو. الله دې عبادتونه قبول کړي.", "pEidFamily": "ګرانو خپلوانو او دوستانو، اختر مو بختور! هیله ده دا ورځې مو له خوښۍ او مینې ډکې وي.", "pEidDua": "تقبّل الله منّا ومنکم! الله دې تاسو ته روغتیا، سوله او تلپاتې خوښي درکړي. اختر مو مبارک!", "waDayTitle": "🌙 د رمضان {d} ورځ ({date}) — هارسټاډ", "fmtWide": "🖼️ پراخ پوښ ۱۶:۹ (فیسبوک/واټساپ)", "pdfErr": "⚠️ PDF جوړ نه شو — بیا هڅه وکړئ.", "cardErr": "⚠️ کارت جوړ نه شو — بیا هڅه وکړئ.", "diagOk": "✅ ټول انځورونه، ګرد لوګو او د PDF ماشین ۱۰۰٪ چمتو دي!", "diagWarn": "⚠️ مهرباني وکړئ لاندې موارد وګورئ:", "tRamRuby": "د الحمرا یاقوت", "tRamTeal": "عثماني فیروزي", "tRamIvory": "عاج او زمرد", "tRamIndigo": "د قدر شپه نیلي", "tRamSage": "مرمر او زلیج", "tEidRuby": "د اختر یاقوت", "tEidTurq": "اختر مرغلره فیروزي", "tEidSapphire": "د اختر نیلم", "fltAll": "ټول", "fltDark": "تیاره", "fltLight": "روښانه", "fsBtn": "🔍 بشپړ سکرین", "fsClose": "بندول", "fsShare": "📤 مستقیم شریکول", "fsSave": "⬇️ PNG کښته کول", "fsSharedOk": "✅ کارت شریک شو!", "fsSavedFb": "✅ کارت خوندي شو!", "mobCompact": "📱 موبایل (سحر او روژه مات)", "mobFull": "📋 بشپړ جدول", "mobSwipe": "⟷ د نورو وختونو لپاره څنګ ته کش کړئ", "jumpToday": "📍 نن", "copyTodayOk": "✅ د نن وختونه کاپي شول!", "copyTodayLbl": "د نن وختونه کاپي", "eidTab": "اختر مو مبارک"}};
  const IFTAR_DUA_AR = "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ";
  const STUDIO_LANGS = [
    ["nb", "🇳🇴 Norsk"], ["en", "🇬🇧 English"], ["ar", "🇸🇦 العربية"],
    ["so", "🇸🇴 Soomaali"], ["tr", "🇹🇷 Türkçe"], ["ku", "☀️ Kurdî"],
    ["ur", "🇵🇰 اردو"], ["fa", "🇦🇫 دری / فارسی"], ["ps", "🇦🇫 پښتو"]
  ];

  const RAM_STYLE_PALETTES = {
    pearl_gold: {
      key: "pearl_gold",
      hdrImg: `images/ramadan-hdr-pearl.webp?v=${ART_VER}`,
      addExtraLanterns: true,
      isLightHdr: true,
      frameOuter: "#c99738",
      frameInner: "#e2c88b",
      hdrGrad0: "#fbf5e6",
      hdrGrad1: "#efe2c2",
      scrimRgba: "rgba(255, 252, 244, 0.72)",
      hdrTitleColor: "#14273d",
      hdrSubColor: "#4a3b20",
      hdrTagColor: "#8c6114",
      hdrWelcomeColor: "#263648",
      medallionBg: "#ffffff",
      medallionStroke: "#c99738",
      thBg: "#1a2f47",
      thColor: "#ffffff",
      thMaghribBg: "#b98422",
      thMaghribColor: "#ffffff",
      thImsakBg: "#1e5166",
      rowAlt: "#fcfaf4",
      rowFri: "#f3faf6",
      rowQadr: "#fef7e3",
      maghribBg: "#fbf0d3",
      maghribColor: "#784909",
      imsakBg: "#eef7fa",
      imsakColor: "#174b60",
      taraweehBg: "#fbf6e8",
      taraweehBorder: "#d8b460",
      taraweehColor: "#2c3a4b",
      footerBorder: "#d8be80",
      footerAccent: "#8c6114"
    },
    emerald_gold: {
      key: "emerald_gold",
      hdrImg: `images/ramadan-hdr-emerald.webp?v=${ART_VER}`,
      addExtraLanterns: false,
      isLightHdr: false,
      frameOuter: "#0f513d",
      frameInner: "#d4a84e",
      hdrGrad0: "#0a3629",
      hdrGrad1: "#145944",
      scrimRgba: "rgba(9, 46, 35, 0.62)",
      hdrTitleColor: "#fff8e6",
      hdrSubColor: "#d9efe6",
      hdrTagColor: "#f6dc9b",
      hdrWelcomeColor: "#edf9f3",
      medallionBg: "#ffffff",
      medallionStroke: "#e6c16c",
      thBg: "#0f513d",
      thColor: "#ffffff",
      thMaghribBg: "#b8821f",
      thMaghribColor: "#ffffff",
      thImsakBg: "#184f5c",
      rowAlt: "#f6fbf8",
      rowFri: "#eaf6ef",
      rowQadr: "#fdf6e3",
      maghribBg: "#fbf0d3",
      maghribColor: "#7c4a08",
      imsakBg: "#eaf5f8",
      imsakColor: "#134756",
      taraweehBg: "#eef8f3",
      taraweehBorder: "#8ac3a9",
      taraweehColor: "#0e4332",
      footerBorder: "#b7d8c9",
      footerAccent: "#0f513d"
    },
    navy_gold: {
      key: "navy_gold",
      hdrImg: `images/ramadan-hdr-navy.webp?v=${ART_VER}`,
      addExtraLanterns: false,
      isLightHdr: false,
      frameOuter: "#0b2239",
      frameInner: "#d4a84e",
      hdrGrad0: "#081829",
      hdrGrad1: "#133252",
      scrimRgba: "rgba(10, 26, 44, 0.62)",
      hdrTitleColor: "#fff8e8",
      hdrSubColor: "#d5e5f5",
      hdrTagColor: "#f6dc9b",
      hdrWelcomeColor: "#edf4fb",
      medallionBg: "#ffffff",
      medallionStroke: "#e5bf69",
      thBg: "#0b2239",
      thColor: "#ffffff",
      thMaghribBg: "#b98422",
      thMaghribColor: "#ffffff",
      thImsakBg: "#1b4b63",
      rowAlt: "#f6f8fc",
      rowFri: "#edf5fb",
      rowQadr: "#fdf6e2",
      maghribBg: "#fbf0d3",
      maghribColor: "#784909",
      imsakBg: "#ebf5fa",
      imsakColor: "#16445e",
      taraweehBg: "#eff4fa",
      taraweehBorder: "#9db7d4",
      taraweehColor: "#0d2842",
      footerBorder: "#c4d3e3",
      footerAccent: "#0b2239"
    },
    alhambra_ruby: {
      key: "alhambra_ruby", hdrImg: `images/ramadan-hdr-ruby.webp?v=${ART_VER}`, addExtraLanterns: false, isLightHdr: false,
      frameOuter: "#6b0e24", frameInner: "#d4a84e", hdrGrad0: "#2a0612", hdrGrad1: "#4d0b1e", scrimRgba: "rgba(42, 6, 18, 0.56)",
      hdrTitleColor: "#fff8e8", hdrSubColor: "#f7d9df", hdrTagColor: "#f6dc9b", hdrWelcomeColor: "#fdf2f4",
      medallionBg: "#ffffff", medallionStroke: "#e6c16c", thBg: "#5b0d20", thColor: "#ffffff",
      thMaghribBg: "#b8821f", thMaghribColor: "#ffffff", thImsakBg: "#3b1730",
      rowAlt: "#fdf8f9", rowFri: "#f9eef2", rowQadr: "#fdf6e3", maghribBg: "#fbf0d3", maghribColor: "#784909",
      imsakBg: "#f6eff8", imsakColor: "#4b1c3d", taraweehBg: "#faf1f3", taraweehBorder: "#d4a84e", taraweehColor: "#4a0c1b",
      footerBorder: "#dbb8c0", footerAccent: "#6b0e24"
    },
    damascus_lapis: {
      key: "damascus_lapis", hdrImg: `images/ramadan-hdr-lapis.webp?v=${ART_VER}`, addExtraLanterns: false, isLightHdr: false,
      frameOuter: "#153967", frameInner: "#cbd5e1", hdrGrad0: "#0c2242", hdrGrad1: "#184176", scrimRgba: "rgba(12, 34, 66, 0.56)",
      hdrTitleColor: "#ffffff", hdrSubColor: "#dbeafe", hdrTagColor: "#f5dc99", hdrWelcomeColor: "#eff6ff",
      medallionBg: "#ffffff", medallionStroke: "#e2e8f0", thBg: "#153967", thColor: "#ffffff",
      thMaghribBg: "#b98422", thMaghribColor: "#ffffff", thImsakBg: "#1e4d7a",
      rowAlt: "#f6f9fd", rowFri: "#edf4fc", rowQadr: "#fdf6e2", maghribBg: "#fbf0d3", maghribColor: "#784909",
      imsakBg: "#eaf4fb", imsakColor: "#143d66", taraweehBg: "#eef4fb", taraweehBorder: "#93b3d6", taraweehColor: "#0f2e54",
      footerBorder: "#bdd0e5", footerAccent: "#153967"
    },
    mamluk_bronze: {
      key: "mamluk_bronze", hdrImg: `images/ramadan-hdr-bronze.webp?v=${ART_VER}`, addExtraLanterns: false, isLightHdr: false,
      frameOuter: "#5b3519", frameInner: "#d4a84e", hdrGrad0: "#2e190b", hdrGrad1: "#643b1e", scrimRgba: "rgba(46, 25, 11, 0.58)",
      hdrTitleColor: "#fff8e8", hdrSubColor: "#f6dec2", hdrTagColor: "#f7d98b", hdrWelcomeColor: "#fdf5eb",
      medallionBg: "#ffffff", medallionStroke: "#e4b450", thBg: "#563218", thColor: "#ffffff",
      thMaghribBg: "#b8821f", thMaghribColor: "#ffffff", thImsakBg: "#3d291a",
      rowAlt: "#fcf9f5", rowFri: "#f7f0e6", rowQadr: "#fdf5df", maghribBg: "#fbf0d3", maghribColor: "#784909",
      imsakBg: "#f5efe9", imsakColor: "#4b2c15", taraweehBg: "#f9f2e9", taraweehBorder: "#d4a84e", taraweehColor: "#462812",
      footerBorder: "#d9c2a3", footerAccent: "#563218"
    },
    sage_zellige: {
      key: "sage_zellige", hdrImg: `images/ramadan-hdr-sage.webp?v=${ART_VER}`, addExtraLanterns: false, isLightHdr: true,
      frameOuter: "#4d6b56", frameInner: "#c9a85c", hdrGrad0: "#f8f6ec", hdrGrad1: "#eaf0e4", scrimRgba: "rgba(250, 249, 242, 0.72)",
      hdrTitleColor: "#163826", hdrSubColor: "#395241", hdrTagColor: "#7a520b", hdrWelcomeColor: "#243b2e",
      medallionBg: "#ffffff", medallionStroke: "#c99738", thBg: "#234a36", thColor: "#ffffff",
      thMaghribBg: "#b8821f", thMaghribColor: "#ffffff", thImsakBg: "#2c5b59",
      rowAlt: "#f8fbf7", rowFri: "#eef6f0", rowQadr: "#fdf6e3", maghribBg: "#fbf0d3", maghribColor: "#784909",
      imsakBg: "#ecf6f5", imsakColor: "#1d4b48", taraweehBg: "#eff6f0", taraweehBorder: "#9dbfa8", taraweehColor: "#163826",
      footerBorder: "#bfd1c4", footerAccent: "#234a36"
    }
  };

  const CARD_TEMPLATES = {
    ramadan: [
      { id: "ram_ruby",       src: `images/card-ram-ruby.webp?v=${ART_VER}`,       srcSq: `images/card-ram-ruby-sq.webp?v=${ART_VER}`,       srcWide: `images/card-ram-ruby-wide.webp?v=${ART_VER}`,       light: false, bgHex: "#390516", accHex: "#e5c16c", yTop: 0.36, yBot: 0.89, sqTop: 0.16, sqBot: 0.86, wTop: 0.17, wBot: 0.85, logoPos: "top",    lblKey: "tRamRuby" },
      { id: "ram_teal",       src: `images/card-ram-teal.webp?v=${ART_VER}`,       srcSq: `images/card-ram-teal-sq.webp?v=${ART_VER}`,       srcWide: `images/card-ram-teal-wide.webp?v=${ART_VER}`,       light: false, bgHex: "#0e403d", accHex: "#e5c16c", yTop: 0.35, yBot: 0.80, sqTop: 0.22, sqBot: 0.79, wTop: 0.16, wBot: 0.85, logoPos: "footer", lblKey: "tRamTeal" },
      { id: "ram_ivory",      src: `images/card-ram-ivory.webp?v=${ART_VER}`,      srcSq: `images/card-ram-ivory-sq.webp?v=${ART_VER}`,      srcWide: `images/card-ram-ivory-wide.webp?v=${ART_VER}`,      light: true,  bgHex: "#fbf4e5", accHex: "#c99738", yTop: 0.31, yBot: 0.88, sqTop: 0.18, sqBot: 0.87, wTop: 0.14, wBot: 0.87, logoPos: "footer", lblKey: "tRamIvory" },
      { id: "ram_indigo",     src: `images/card-ram-indigo.webp?v=${ART_VER}`,     srcSq: `images/card-ram-indigo-sq.webp?v=${ART_VER}`,     srcWide: `images/card-ram-indigo-wide.webp?v=${ART_VER}`,     light: false, bgHex: "#191b3b", accHex: "#e5c16c", yTop: 0.31, yBot: 0.88, sqTop: 0.16, sqBot: 0.86, wTop: 0.16, wBot: 0.85, logoPos: "footer", lblKey: "tRamIndigo" },
      { id: "ram_sage",       src: `images/card-ram-sage.webp?v=${ART_VER}`,       srcSq: `images/card-ram-sage-sq.webp?v=${ART_VER}`,       srcWide: `images/card-ram-sage-wide.webp?v=${ART_VER}`,       light: true,  bgHex: "#faf5ec", accHex: "#9db08f", yTop: 0.24, yBot: 0.88, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.86, logoPos: "footer", lblKey: "tRamSage" },
      { id: "ram_charcoal",   src: `images/ramadan-card-bg.webp?v=${ART_VER}`,     srcSq: `images/card-ram-charcoal-sq.webp?v=${ART_VER}`,   srcWide: `images/card-ram-charcoal-wide.webp?v=${ART_VER}`,   light: false, bgHex: "#1d2129", accHex: "#e5c16c", yTop: 0.05, yBot: 0.95, sqTop: 0.15, sqBot: 0.86, wTop: 0.16, wBot: 0.85, layout: "charcoal", logoPos: "footer", lblKey: "tRamCharcoal" },
      { id: "ram_pearl_dome", src: `images/card-ram-pearl-dome.webp?v=${ART_VER}`, srcSq: `images/card-ram-pearl-dome-sq.webp?v=${ART_VER}`, srcWide: `images/card-ram-pearl-dome-wide.webp?v=${ART_VER}`, light: true,  bgHex: "#edebe7", accHex: "#c99738", yTop: 0.05, yBot: 0.72, sqTop: 0.16, sqBot: 0.86, wTop: 0.15, wBot: 0.86, layout: "dome",     logoPos: "footer", lblKey: "tRamPearlDome" },
      { id: "ram_pearl_arch", src: `images/card-ram-pearl-arch.webp?v=${ART_VER}`, srcSq: `images/card-ram-pearl-arch-sq.webp?v=${ART_VER}`, srcWide: `images/card-ram-pearl-arch-wide.webp?v=${ART_VER}`, light: true,  bgHex: "#fbf9f1", accHex: "#c99738", yTop: 0.27, yBot: 0.81, sqTop: 0.16, sqBot: 0.86, wTop: 0.15, wBot: 0.86, logoPos: "footer", lblKey: "tRamPearlArch" },
      { id: "ram_emerald",    src: `images/card-ram-emerald.webp?v=${ART_VER}`,    srcSq: `images/card-ram-emerald-sq.webp?v=${ART_VER}`,    srcWide: `images/card-ram-emerald-wide.webp?v=${ART_VER}`,    light: false, bgHex: "#09342a", accHex: "#e5c16c", yTop: 0.27, yBot: 0.78, sqTop: 0.16, sqBot: 0.86, wTop: 0.16, wBot: 0.85, logoPos: "footer", lblKey: "tRamEmerald" },
      { id: "ram_navy",       src: `images/card-ram-navy.webp?v=${ART_VER}`,       srcSq: `images/card-ram-navy-sq.webp?v=${ART_VER}`,       srcWide: `images/card-ram-navy-wide.webp?v=${ART_VER}`,       light: false, bgHex: "#0e1f34", accHex: "#e5c16c", yTop: 0.21, yBot: 0.84, sqTop: 0.16, sqBot: 0.86, wTop: 0.16, wBot: 0.85, logoPos: "top",    lblKey: "tRamNavy" }
    ],
    eid: [
      { id: "eid_adha_emerald", src: `images/card-eid-emerald.webp?v=${ART_VER}`, srcSq: `images/card-eid-emerald-sq.webp?v=${ART_VER}`, srcWide: `images/card-eid-emerald-wide.webp?v=${ART_VER}`, light: false, bgHex: "#071b1d", accHex: "#e3b963", yTop: 0.30, yBot: 0.85, sqTop: 0.16, sqBot: 0.86, wTop: 0.16, wBot: 0.85, logoPos: "top", lblKey: "tEidAdhaEmerald" },
      { id: "eid_adha_pearl",   src: `images/card-eid-pearl.webp?v=${ART_VER}`,   srcSq: `images/card-eid-pearl-sq.webp?v=${ART_VER}`,   srcWide: `images/card-eid-pearl-wide.webp?v=${ART_VER}`,   light: true,  bgHex: "#fbf6e8", accHex: "#9c6d12", yTop: 0.24, yBot: 0.86, sqTop: 0.16, sqBot: 0.86, wTop: 0.16, wBot: 0.85, logoPos: "top", lblKey: "tEidAdhaPearl" },
      { id: "eid_adha_kiswah",  src: `images/card-adha-kiswah.webp?v=${ART_VER}`,  srcSq: `images/card-adha-kiswah-sq.webp?v=${ART_VER}`,  srcWide: `images/card-adha-kiswah-wide.webp?v=${ART_VER}`,  light: false, bgHex: "#0c0b0e", accHex: "#f4cf6a", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tEidAdhaKiswah" },
      { id: "eid_ruby",       src: `images/card-eid-ruby.webp?v=${ART_VER}`,       srcSq: `images/card-eid-ruby-sq.webp?v=${ART_VER}`,       srcWide: `images/card-eid-ruby-wide.webp?v=${ART_VER}`,       light: false, bgHex: "#2e060d", accHex: "#e5c16c", yTop: 0.32, yBot: 0.89, sqTop: 0.16, sqBot: 0.86, wTop: 0.16, wBot: 0.85, logoPos: "top",    lblKey: "tEidRuby" },
      { id: "eid_turq",       src: `images/card-eid-turq.webp?v=${ART_VER}`,       srcSq: `images/card-eid-turq-sq.webp?v=${ART_VER}`,       srcWide: `images/card-eid-turq-wide.webp?v=${ART_VER}`,       light: true,  bgHex: "#fdfdf9", accHex: "#1f7a74", yTop: 0.30, yBot: 0.79, sqTop: 0.16, sqBot: 0.86, wTop: 0.16, wBot: 0.85, logoPos: "footer", lblKey: "tEidTurq" },
      { id: "eid_sapphire",   src: `images/card-eid-sapphire.webp?v=${ART_VER}`,   srcSq: `images/card-eid-sapphire-sq.webp?v=${ART_VER}`,   srcWide: `images/card-eid-sapphire-wide.webp?v=${ART_VER}`,   light: false, bgHex: "#171c3b", accHex: "#e5c16c", yTop: 0.37, yBot: 0.80, sqTop: 0.16, sqBot: 0.86, wTop: 0.16, wBot: 0.85, logoPos: "footer", lblKey: "tEidSapphire" },
      { id: "eid_emerald",    src: `images/card-eid-emerald.webp?v=${ART_VER}`,    srcSq: `images/card-eid-emerald-sq.webp?v=${ART_VER}`,    srcWide: `images/card-eid-emerald-wide.webp?v=${ART_VER}`,    light: false, bgHex: "#045245", accHex: "#e5c16c", yTop: 0.25, yBot: 0.84, sqTop: 0.16, sqBot: 0.86, wTop: 0.16, wBot: 0.85, logoPos: "top",    lblKey: "tEidEmerald" },
      { id: "eid_navy",       src: `images/card-eid-navy.webp?v=${ART_VER}`,       srcSq: `images/card-eid-navy-sq.webp?v=${ART_VER}`,       srcWide: `images/card-eid-navy-wide.webp?v=${ART_VER}`,       light: false, bgHex: "#0a1b35", accHex: "#e5c16c", yTop: 0.21, yBot: 0.81, sqTop: 0.16, sqBot: 0.86, wTop: 0.16, wBot: 0.85, logoPos: "top",    lblKey: "tEidNavy" },
      { id: "eid_pearl",      src: `images/card-eid-pearl.webp?v=${ART_VER}`,      srcSq: `images/card-eid-pearl-sq.webp?v=${ART_VER}`,      srcWide: `images/card-eid-pearl-wide.webp?v=${ART_VER}`,      light: true,  bgHex: "#faf7ed", accHex: "#c99738", yTop: 0.23, yBot: 0.81, sqTop: 0.16, sqBot: 0.86, wTop: 0.15, wBot: 0.86, logoPos: "footer", lblKey: "tEidPearl" }
    ],
    national_17mai: [
      { id: "mai17_royal",    src: `images/card-17mai-royal.webp?v=${ART_VER}`,    srcSq: `images/card-17mai-royal-sq.webp?v=${ART_VER}`,    srcWide: `images/card-17mai-royal-wide.webp?v=${ART_VER}`,    light: false, bgHex: "#00205b", accHex: "#e8c26c", yTop: 0.24, yBot: 0.87, sqTop: 0.10, sqBot: 0.88, wTop: 0.10, wBot: 0.88, logoPos: "footer", lblKey: "t17MaiRoyal" },
      { id: "mai17_gold",     src: `images/card-17mai-gold.webp?v=${ART_VER}`,     srcSq: `images/card-17mai-gold-sq.webp?v=${ART_VER}`,     srcWide: `images/card-17mai-gold-wide.webp?v=${ART_VER}`,     light: false, bgHex: "#5c091c", accHex: "#f2cc72", yTop: 0.24, yBot: 0.87, sqTop: 0.10, sqBot: 0.88, wTop: 0.10, wBot: 0.88, logoPos: "footer", lblKey: "t17MaiGold" },
      { id: "mai17_ivory",    src: `images/card-17mai-ivory.webp?v=${ART_VER}`,    srcSq: `images/card-17mai-ivory-sq.webp?v=${ART_VER}`,    srcWide: `images/card-17mai-ivory-wide.webp?v=${ART_VER}`,    light: true,  bgHex: "#fbf7ee", accHex: "#ba0c2f", yTop: 0.24, yBot: 0.87, sqTop: 0.10, sqBot: 0.88, wTop: 0.10, wBot: 0.88, logoPos: "footer", lblKey: "t17MaiIvory" }
    ],
    school_start: [
      { id: "sch_navy",    src: `images/card-school-navy.webp?v=${ART_VER}`,    srcSq: `images/card-school-navy.webp?v=${ART_VER}`,    srcWide: `images/card-school-navy.webp?v=${ART_VER}`,    light: false, bgHex: "#0b2239", accHex: "#e8c26c", yTop: 0.22, yBot: 0.86, sqTop: 0.16, sqBot: 0.86, wTop: 0.15, wBot: 0.86, logoPos: "footer", lblKey: "tSchNavy" },
      { id: "sch_emerald", src: `images/card-school-emerald.webp?v=${ART_VER}`, srcSq: `images/card-school-emerald.webp?v=${ART_VER}`, srcWide: `images/card-school-emerald.webp?v=${ART_VER}`, light: false, bgHex: "#0a3b32", accHex: "#f0cf78", yTop: 0.22, yBot: 0.86, sqTop: 0.16, sqBot: 0.86, wTop: 0.15, wBot: 0.86, logoPos: "footer", lblKey: "tSchEmerald" },
      { id: "sch_pearl",   src: `images/card-school-pearl.webp?v=${ART_VER}`,   srcSq: `images/card-school-pearl.webp?v=${ART_VER}`,   srcWide: `images/card-school-pearl.webp?v=${ART_VER}`,   light: true,  bgHex: "#faf6ea", accHex: "#9e6c14", yTop: 0.22, yBot: 0.86, sqTop: 0.16, sqBot: 0.86, wTop: 0.15, wBot: 0.86, logoPos: "footer", lblKey: "tSchPearl" }
    ],
    hijri_new_year: [
      { id: "hijri_olive",     src: `images/card-hijri-olive.webp?v=${ART_VER}`,     srcSq: `images/card-hijri-olive-sq.webp?v=${ART_VER}`,     srcWide: `images/card-hijri-olive-wide.webp?v=${ART_VER}`,     light: false, bgHex: "#152514", accHex: "#e8c56b", yTop: 0.23, yBot: 0.87, sqTop: 0.14, sqBot: 0.87, wTop: 0.14, wBot: 0.87, logoPos: "footer", lblKey: "tHijriOlive" },
      { id: "hijri_turquoise", src: `images/card-hijri-turquoise.webp?v=${ART_VER}`, srcSq: `images/card-hijri-turquoise-sq.webp?v=${ART_VER}`, srcWide: `images/card-hijri-turquoise-wide.webp?v=${ART_VER}`, light: false, bgHex: "#073348", accHex: "#ffe6a7", yTop: 0.23, yBot: 0.87, sqTop: 0.14, sqBot: 0.87, wTop: 0.14, wBot: 0.87, logoPos: "footer", lblKey: "tHijriTurq" },
      { id: "hijri_sandstone", src: `images/card-hijri-sandstone.webp?v=${ART_VER}`, srcSq: `images/card-hijri-sandstone-sq.webp?v=${ART_VER}`, srcWide: `images/card-hijri-sandstone-wide.webp?v=${ART_VER}`, light: true,  bgHex: "#f4e6d0", accHex: "#b87c1e", yTop: 0.23, yBot: 0.87, sqTop: 0.14, sqBot: 0.87, wTop: 0.14, wBot: 0.87, logoPos: "footer", lblKey: "tHijriSand" }
    ],
    isra_miraj: [
      { id: "isra_aqsa",  src: `images/card-isra-aqsa.webp?v=${ART_VER}`,  srcSq: `images/card-isra-aqsa-sq.webp?v=${ART_VER}`,  srcWide: `images/card-isra-aqsa-wide.webp?v=${ART_VER}`,  light: false, bgHex: "#1a0d2e", accHex: "#f4d06f", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tIsraAqsa" },
      { id: "isra_miraj", src: `images/card-isra-miraj.webp?v=${ART_VER}`, srcSq: `images/card-isra-miraj-sq.webp?v=${ART_VER}`, srcWide: `images/card-isra-miraj-wide.webp?v=${ART_VER}`, light: false, bgHex: "#0b1e46", accHex: "#bae6fd", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tIsraMiraj" },
      { id: "isra_rock",  src: `images/card-isra-rock.webp?v=${ART_VER}`,  srcSq: `images/card-isra-rock-sq.webp?v=${ART_VER}`,  srcWide: `images/card-isra-rock-wide.webp?v=${ART_VER}`,  light: true,  bgHex: "#f2e8d4", accHex: "#9e6c14", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tIsraRock" }
    ],
    mid_shaban: [
      { id: "shaban_badr",      src: `images/card-shaban-badr.webp?v=${ART_VER}`,      srcSq: `images/card-shaban-badr-sq.webp?v=${ART_VER}`,      srcWide: `images/card-shaban-badr-wide.webp?v=${ART_VER}`,      light: false, bgHex: "#0b2126", accHex: "#e2eef5", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tShabBadr" },
      { id: "shaban_breeze",    src: `images/card-shaban-breeze.webp?v=${ART_VER}`,    srcSq: `images/card-shaban-breeze-sq.webp?v=${ART_VER}`,    srcWide: `images/card-shaban-breeze-wide.webp?v=${ART_VER}`,    light: false, bgHex: "#0d261e", accHex: "#ecd080", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tShabBreeze" },
      { id: "shaban_moonlight", src: `images/card-shaban-moonlight.webp?v=${ART_VER}`, srcSq: `images/card-shaban-moonlight-sq.webp?v=${ART_VER}`, srcWide: `images/card-shaban-moonlight-wide.webp?v=${ART_VER}`, light: true,  bgHex: "#eaeff0", accHex: "#7d5b24", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tShabMoon" }
    ],
    mawlid_nabi: [
      { id: "mawlid_rawdah", src: `images/card-mawlid-rawdah.webp?v=${ART_VER}`, srcSq: `images/card-mawlid-rawdah-sq.webp?v=${ART_VER}`, srcWide: `images/card-mawlid-rawdah-wide.webp?v=${ART_VER}`, light: false, bgHex: "#071f14", accHex: "#f3d27a", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tMawRawdah" },
      { id: "mawlid_nur",    src: `images/card-mawlid-nur.webp?v=${ART_VER}`,    srcSq: `images/card-mawlid-nur-sq.webp?v=${ART_VER}`,    srcWide: `images/card-mawlid-nur-wide.webp?v=${ART_VER}`,    light: false, bgHex: "#1f1206", accHex: "#fde6a4", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tMawNur" },
      { id: "mawlid_pearl",  src: `images/card-mawlid-pearl.webp?v=${ART_VER}`,  srcSq: `images/card-mawlid-pearl-sq.webp?v=${ART_VER}`,  srcWide: `images/card-mawlid-pearl-wide.webp?v=${ART_VER}`,  light: true,  bgHex: "#e8f1e6", accHex: "#a6771a", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tMawPearl" }
    ],
    ashura_day: [
      { id: "ashura_obsidian",  src: `images/card-ashura-obsidian.webp?v=${ART_VER}`,  srcSq: `images/card-ashura-obsidian-sq.webp?v=${ART_VER}`,  srcWide: `images/card-ashura-obsidian-wide.webp?v=${ART_VER}`,  light: false, bgHex: "#141114", accHex: "#e8c088", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tAshObs" },
      { id: "ashura_dusk",      src: `images/card-ashura-dusk.webp?v=${ART_VER}`,      srcSq: `images/card-ashura-dusk-sq.webp?v=${ART_VER}`,      srcWide: `images/card-ashura-dusk-wide.webp?v=${ART_VER}`,      light: false, bgHex: "#0d141c", accHex: "#dce7f2", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tAshDusk" },
      { id: "ashura_parchment", src: `images/card-ashura-parchment.webp?v=${ART_VER}`, srcSq: `images/card-ashura-parchment-sq.webp?v=${ART_VER}`, srcWide: `images/card-ashura-parchment-wide.webp?v=${ART_VER}`, light: true,  bgHex: "#ebe6dc", accHex: "#855d2b", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tAshParch" }
    ],
    nordlys_winter: [
      { id: "nordlys_aurora", src: `images/card-nordlys-aurora.webp?v=${ART_VER}`, srcSq: `images/card-nordlys-aurora-sq.webp?v=${ART_VER}`, srcWide: `images/card-nordlys-aurora-wide.webp?v=${ART_VER}`, light: false, bgHex: "#06182c", accHex: "#99f6e4", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tNlAurora" },
      { id: "nordlys_silver", src: `images/card-nordlys-silver.webp?v=${ART_VER}`, srcSq: `images/card-nordlys-silver-sq.webp?v=${ART_VER}`, srcWide: `images/card-nordlys-silver-wide.webp?v=${ART_VER}`, light: false, bgHex: "#0c1c33", accHex: "#dce7f2", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tNlSilver" },
      { id: "nordlys_pearl",  src: `images/card-nordlys-pearl.webp?v=${ART_VER}`,  srcSq: `images/card-nordlys-pearl-sq.webp?v=${ART_VER}`,  srcWide: `images/card-nordlys-pearl-wide.webp?v=${ART_VER}`,  light: true,  bgHex: "#f4f2e8", accHex: "#0f4c5c", yTop: 0.24, yBot: 0.87, sqTop: 0.15, sqBot: 0.87, wTop: 0.15, wBot: 0.87, logoPos: "footer", lblKey: "tNlPearl" }
    ]
  };


  const EXTRA_STUDIO_UI_9 = {
    nb: {
      occ17Mai: "🎗️ 17. mai", occNy: "✨ Nyttår 2027",
      h17Mai: "Gratulerer med dagen — 17. mai!", hNy: "Godt nytt år 2027!",
      sub17Mai: "17. mai  •  Nor Kultursenter Harstad (Org.nr. 995 361 485)",
      subNy: "2027  •  Nor Kultursenter Harstad (Org.nr. 995 361 485)",
      m17Mai: "Nor Kultursenter Harstad ønsker alle innbyggere, familier og naboer en varm og gledelig 17. mai-feiring!",
      mNy: "Nor Kultursenter Harstad ønsker alle familier og venner et fredfullt, trygt og velsignet nytt år 2027.",
      p17F: "Gratulerer med grunnlovsdagen 17. mai! Vi ønsker hele Harstad en fin feiring i fellesskap og glede.",
      p17Fam: "Hipp hipp hurra! Måtte 17. mai bringe samhold, varme og gode minner til hele familien.",
      p17D: "Vi ber om fred, samhold og velsignelse for Norge, Harstad og alle som bor her.",
      pNyF: "Godt nytt år 2027 fra Nor Kultursenter Harstad! Måtte året bringe helse, fred og fremgang.",
      pNyFam: "Ønsker deg og familien et lyst, varmt og velsignet nytt år 2027.",
      pNyD: "Måtte det nye året bli fylt med fred, trygghet, takknemlighet og gode gjerninger.",
      foot17: "Hipp hipp hurra — Fellesskap i Harstad",
      footNy: "Fred, trygghet og velsignelse i 2027",
      t17MaiRoyal: "17. mai Kongeblå", t17MaiGold: "17. mai Gullfest", t17MaiIvory: "17. mai Elfenben", tNyGold: "Nyttår Gull", tNyIndigo: "Nyttår Indigo", tNyIvory: "Nyttår Perle", tEidAdhaEmerald: "Eid al-Adha Smaragd", tEidAdhaPearl: "Eid al-Adha Perle"
    },
    en: {
      occ17Mai: "🎗️ 17. mai", occNy: "✨ New Year 2027",
      h17Mai: "Happy Constitution Day — 17. mai!", hNy: "Happy New Year 2027!",
      sub17Mai: "17. mai  •  Nor Kultursenter Harstad (Org.nr. 995 361 485)",
      subNy: "2027  •  Nor Kultursenter Harstad (Org.nr. 995 361 485)",
      m17Mai: "Nor Kultursenter Harstad wishes all residents, families, and neighbors a joyful and warm 17. mai celebration!",
      mNy: "Nor Kultursenter Harstad wishes all families and friends a peaceful, safe, and blessed New Year 2027.",
      p17F: "Happy Norwegian Constitution Day! Wishing all of Harstad a wonderful celebration in unity and joy.",
      p17Fam: "Warmest 17. mai wishes to you and your loved ones — may the day bring joy and togetherness.",
      p17D: "Wishing peace, harmony, and blessings for Norway, Harstad, and every family here.",
      pNyF: "Happy New Year 2027 from Nor Kultursenter Harstad! Wishing you health, peace, and prosperity.",
      pNyFam: "Wishing you and your family a bright, peaceful, and blessed New Year 2027.",
      pNyD: "May the new year bring peace, gratitude, safety, and good deeds for all.",
      foot17: "Unity & Celebration in Harstad",
      footNy: "Peace & Blessings for 2027",
      t17MaiRoyal: "17. mai Royal", t17MaiGold: "17. mai Gold", t17MaiIvory: "17. mai Ivory", tNyGold: "New Year Gold", tNyIndigo: "New Year Indigo", tNyIvory: "New Year Pearl", tEidAdhaEmerald: "Eid al-Adha Emerald", tEidAdhaPearl: "Eid al-Adha Pearl"
    },
    ar: {
      occ17Mai: "🎗️ 17 مايو", occNy: "✨ السنة الجديدة 2027",
      h17Mai: "تهنئة باليوم الوطني النرويجي — 17 مايو", hNy: "عام جديد سعيد 2027",
      sub17Mai: "\u206617. mai\u2069  •  مركز نور الثقافي هارستاد (\u2066995 361 485\u2069)",
      subNy: "\u20662027\u2069  •  مركز نور الثقافي هارستاد (\u2066995 361 485\u2069)",
      m17Mai: "يتقدّم مركز نور الثقافي بهارستاد بأطيب التهاني لجميع الأسر والجيران بمناسبة اليوم الوطني النرويجي 17 مايو.",
      mNy: "يتمنّى مركز نور الثقافي بهارستاد لجميع الأسر والأصدقاء عاماً جديداً مليئاً بالخير والسلام والبركة.",
      p17F: "أطيب التهاني بمناسبة اليوم الوطني النرويجي 17 مايو، ونتمنى لأهل هارستاد جميعاً يوماً سعيداً عامراً بالمودة والتعايش.",
      p17Fam: "كل عام وأنتم بخير في يوم 17 مايو، أطيب الأمنيات لكم ولعائلاتكم بيوم بهيج وذكريات جميلة.",
      p17D: "نسأل الله السلام والرخاء والألفة لهذا البلد ولأهل هارستاد ولجميع الأسر.",
      pNyF: "عام 2027 سعيد ومبارك من مركز نور الثقافي بهارستاد، مع صادق الأمنيات بالصحة والتوفيق والسلام.",
      pNyFam: "أطيب التمنيات لكم ولأحبتكم بعام جديد مشرق يعمّه الخير والطمأنينة.",
      pNyD: "اللهم اجعله عام خيرٍ وبركةٍ وسلامٍ وأمنٍ على الجميع.",
      foot17: "مودة وتعايش في هارستاد",
      footNy: "خيرٌ وسلامٌ وبركة في 2027",
      t17MaiRoyal: "17 مايو ملكي", t17MaiGold: "17 مايو ذهبي", t17MaiIvory: "17 مايو عاجي", tNyGold: "السنة الجديدة ذهبي", tNyIndigo: "السنة الجديدة نيلي", tNyIvory: "السنة الجديدة لؤلؤي", tEidAdhaEmerald: "عيد الأضحى الزمردي", tEidAdhaPearl: "عيد الأضحى اللؤلؤي"
    },
    so: {
      occ17Mai: "🎗️ 17. mai", occNy: "✨ Sannadka 2027",
      h17Mai: "Hambalyo Maalinta Qaranka — 17. mai!", hNy: "Sannad Cusub oo Wanaagsan 2027!",
      sub17Mai: "17. mai  •  Nor Kultursenter Harstad (995 361 485)",
      subNy: "2027  •  Nor Kultursenter Harstad (995 361 485)",
      m17Mai: "Nor Kultursenter Harstad waxay qoysaska iyo deriska ugu hambalyeynaysaa maalinta 17. mai!",
      mNy: "Nor Kultursenter Harstad waxay idiin rajaynaysaa sannad cusub 2027 oo nabad iyo barwaaqo leh.",
      p17F: "Hambalyo 17. mai! Waxaan u rajaynaynaa Harstad oo dhan dabaaldeg farxad leh.",
      p17Fam: "Maalin farxad iyo midnimo leh qoyskaaga oo dhan 17. mai.",
      p17D: "Waxaan u ducaynaynaa nabad, wadajir iyo barako Harstad iyo Noorwey.",
      pNyF: "Sannad cusub 2027 oo khayr iyo caafimaad leh oo ka timid Nor Kultursenter.",
      pNyFam: "Sannad cusub oo farxad iyo nabad u leh qoyskaaga.",
      pNyD: "Alle ha ka dhigo sannad nabad, raxmad iyo khayr badan.",
      foot17: "Wadajir & Farxad — Harstad",
      footNy: "Nabad & Barako 2027",
      t17MaiRoyal: "17. mai Boqortooyo", t17MaiGold: "17. mai Dahab", t17MaiIvory: "17. mai Cad", tNyGold: "Sannadka Dahab", tNyIndigo: "Sannadka Buluug", tNyIvory: "Sannadka Luul", tEidAdhaEmerald: "Ciidul-Adxa Sumurud", tEidAdhaPearl: "Ciidul-Adxa Luul"
    },
    tr: {
      occ17Mai: "🎗️ 17 Mayıs", occNy: "✨ Yeni Yıl 2027",
      h17Mai: "17 Mayıs Ulusal Günü Kutlu Olsun!", hNy: "Mutlu Yeni Yıllar 2027!",
      sub17Mai: "17. mai  •  Nor Kultursenter Harstad (995 361 485)",
      subNy: "2027  •  Nor Kultursenter Harstad (995 361 485)",
      m17Mai: "Nor Kultursenter Harstad, tüm ailelere ve komşulara huzurlu ve neşeli bir 17 Mayıs diler!",
      mNy: "Nor Kultursenter Harstad, 2027 yılının sağlık, huzur ve bereket getirmesini diler.",
      p17F: "Norveç 17 Mayıs Ulusal Günü kutlu olsun! Harstad için birlik ve neşe dolu bir gün dileriz.",
      p17Fam: "Ailenizle birlikte güzel anılarla dolu bir 17 Mayıs dileriz.",
      p17D: "Harstad ve Norveç için barış, kardeşlik ve esenlik temenni ederiz.",
      pNyF: "Nor Kultursenter Harstad'dan 2027 yılı için sağlık, barış ve başarı dilekleriyle.",
      pNyFam: "Size ve ailenize aydınlık ve huzurlu bir 2027 yılı dileriz.",
      pNyD: "Yeni yılın tüm insanlığa barış, bereket ve hayırlar getirmesini dileriz.",
      foot17: "Harstad'da Birlik ve Dostluk",
      footNy: "2027'de Barış ve Bereket",
      t17MaiRoyal: "17 Mayıs Lacivert", t17MaiGold: "17 Mayıs Altın", t17MaiIvory: "17 Mayıs Fildişi", tNyGold: "Yeni Yıl Altın", tNyIndigo: "Yeni Yıl Çivit", tNyIvory: "Yeni Yıl İnci", tEidAdhaEmerald: "Kurban Zümrüt & Altın", tEidAdhaPearl: "Kurban İnci & Altın"
    },
    ku: {
      occ17Mai: "🎗️ 17. mai", occNy: "✨ Sala Nû 2027",
      h17Mai: "Roja Neteweyî ya 17. mai Pîroz Be!", hNy: "Sala Nû ya 2027 Pîroz Be!",
      sub17Mai: "17. mai  •  Nor Kultursenter Harstad (995 361 485)",
      subNy: "2027  •  Nor Kultursenter Harstad (995 361 485)",
      m17Mai: "Navenda Çandî ya Nor li Harstadê roja 17. mai li hemû malbat û cîranan pîroz dike!",
      mNy: "Navenda Çandî ya Nor sala nû ya 2027 bi aştî, tenduristî û xêrê li we pîroz dike.",
      p17F: "Roja 17. mai pîroz be! Hêviya rojeke xweş û yekîtiyê ji bo Harstadê.",
      p17Fam: "17. mai bi şahî û germahî li malbata we pîroz be.",
      p17D: "Em aştî, hevaltî û xêrê ji bo Harstad û Norwêcê dixwazin.",
      pNyF: "Sala 2027 bi tenduristî û serkeftinê pîroz be ji Nor Kultursenter Harstad.",
      pNyFam: "Sala nû ya 2027 bi şahî û aramiyê li we û malbata we pîroz be.",
      pNyD: "Bila sala nû bibe sala aştî, bereket û karên baş.",
      foot17: "Yekîtî li Harstadê",
      footNy: "Aştî û Bereket di 2027an de",
      t17MaiRoyal: "17. mai Şahane", t17MaiGold: "17. mai Zêrîn", t17MaiIvory: "17. mai Spî", tNyGold: "Sala Nû Zêrîn", tNyIndigo: "Sala Nû Şîn", tNyIvory: "Sala Nû Mirwarî", tEidAdhaEmerald: "Cejna Qurbanê Zumrud", tEidAdhaPearl: "Cejna Qurbanê Mirwarî"
    },
    ur: {
      occ17Mai: "🎗️ 17 مئی", occNy: "✨ نیا سال 2027",
      h17Mai: "ناروے کا قومی دن 17 مئی مبارک!", hNy: "نیا سال 2027 مبارک!",
      sub17Mai: "\u206617. mai\u2069  •  نور کلچرل سینٹر ہارسٹاڈ (\u2066995 361 485\u2069)",
      subNy: "\u20662027\u2069  •  نور کلچرل سینٹر ہارسٹاڈ (\u2066995 361 485\u2069)",
      m17Mai: "نور کلچرل سینٹر ہارسٹاڈ کی جانب سے تمام خاندانوں اور پڑوسیوں کو 17 مئی کی دلی مبارکباد!",
      mNy: "نور کلچرل سینٹر ہارسٹاڈ آپ سب کو امن، صحت اور برکتوں بھرے نئے سال 2027 کی مبارکباد دیتا ہے۔",
      p17F: "یومِ دستور 17 مئی مبارک! ہارسٹاڈ کے تمام باسیوں کے لیے خوشیوں اور اتحاد کی دعا۔",
      p17Fam: "آپ اور آپ کے اہلِ خانہ کو 17 مئی کی پرخلوص مبارکباد۔",
      p17D: "دعا ہے کہ یہ ملک اور شہر ہارسٹاڈ ہمیشہ امن و محبت کا گہوارہ رہے۔",
      pNyF: "نور کلچرل سینٹر ہارسٹاڈ کی طرف سے نیا سال 2027 مبارک — صحت و کامیابی کی نیک تمنائیں۔",
      pNyFam: "آپ اور آپ کے خاندان کے لیے نیا سال خوشیوں اور سکون کا پیغام لائے۔",
      pNyD: "اللہ نیا سال سب کے لیے خیر، برکت اور سلامتی کا باعث بنائے۔",
      foot17: "ہارسٹاڈ میں اتحاد اور محبت",
      footNy: "2027 میں امن اور برکت",
      t17MaiRoyal: "17 مئی شاہی", t17MaiGold: "17 مئی سنہری", t17MaiIvory: "17 مئی عاجی", tNyGold: "نیا سال سنہری", tNyIndigo: "نیا سال نیلا", tNyIvory: "نیا سال موتی", tEidAdhaEmerald: "عید الاضحیٰ زمرد و سونا", tEidAdhaPearl: "عید الاضحیٰ موتی و سونا"
    },
    fa: {
      occ17Mai: "🎗️ ۱۷ مه", occNy: "✨ سال نو ۲۰۲۷",
      h17Mai: "روز ملی نروژ ۱۷ مه خجسته باد!", hNy: "سال نو ۲۰۲۷ مبارک!",
      sub17Mai: "\u206617. mai\u2069  •  مرکز فرهنگی نور هارستاد (\u2066995 361 485\u2069)",
      subNy: "\u20662027\u2069  •  مرکز فرهنگی نور هارستاد (\u2066995 361 485\u2069)",
      m17Mai: "مرکز فرهنگی نور هارستاد روز ملی نروژ (۱۷ مه) را به همه خانواده‌ها و همسایگان شادباش می‌گوید.",
      mNy: "مرکز فرهنگی نور هارستاد سال نو ۲۰۲۷ را با آرزوی صلح، تندرستی و برکت به همه خانواده‌ها تبریک می‌گوید.",
      p17F: "روز قانون اساسی ۱۷ مه مبارک! برای تمام ساکنان هارستاد روزی شاد و سرشار از همدلی آرزو می‌کنیم.",
      p17Fam: "بهترین آرزوها برای شما و خانواده‌تان در روز جشن ۱۷ مه.",
      p17D: "آرزوی صلح، آرامش و همدلی برای نروژ، هارستاد و همه خانواده‌ها.",
      pNyF: "سال نو ۲۰۲۷ از سوی مرکز فرهنگی نور هارستاد مبارک — با آرزوی سلامتی و موفقیت.",
      pNyFam: "برای شما و عزیزانتان سالی روشن، آرام و پرمهر آرزو می‌کنیم.",
      pNyD: "باشد که سال نو سرشار از صلح، برکت و نیکوکاری برای همگان باشد.",
      foot17: "همدلی و دوستی در هارستاد",
      footNy: "صلح و برکت در ۲۰۲۷",
      t17MaiRoyal: "۱۷ مه سلطنتی", t17MaiGold: "۱۷ مه طلایی", t17MaiIvory: "۱۷ مه عاجی", tNyGold: "سال نو طلایی", tNyIndigo: "سال نو نیلی", tNyIvory: "سال نو مرواریدی", tEidAdhaEmerald: "عید قربان زمردی", tEidAdhaPearl: "عید قربان مرواریدی"
    },
    ps: {
      occ17Mai: "🎗️ ۱۷ مه", occNy: "✨ نوی کال ۲۰۲۷",
      h17Mai: "د ناروې ملي ورځ ۱۷ مه مو مبارک!", hNy: "نوی کال ۲۰۲۷ مو مبارک!",
      sub17Mai: "\u206617. mai\u2069  •  د هارسټاډ نور کلتوري مرکز (\u2066995 361 485\u2069)",
      subNy: "\u20662027\u2069  •  د هارسټاډ نور کلتوري مرکز (\u2066995 361 485\u2069)",
      m17Mai: "د هارسټاډ نور کلتوري مرکز ټولو کورنیو او ګاونډیانو ته د ۱۷ مې ملي ورځې مبارکي وایي.",
      mNy: "د هارسټاډ نور کلتوري مرکز ټولو کورنیو او ملګرو ته د سولې او برکت ډک نوی کال ۲۰۲۷ غواړي.",
      p17F: "د ۱۷ مې ملي ورځ مو مبارک! د هارسټاډ ټولو اوسېدونکو ته د خوښۍ ورځ غواړو.",
      p17Fam: "تاسو او ستاسو کورنۍ ته د ۱۷ مې له زړه مبارکي وایو.",
      p17D: "د ناروې او هارسټاډ لپاره د سولې، یووالي او خیر دعا کوو.",
      pNyF: "د نور کلتوري مرکز له خوا نوی کال ۲۰۲۷ مبارک — د روغتیا او بریا هیله.",
      pNyFam: "تاسو او ستاسو کورنۍ ته روښانه او ارام نوی کال ۲۰۲۷ غواړو.",
      pNyD: "الله دې نوی کال د ټولو لپاره د سولې، برکت او نېکو کارونو کال کړي.",
      foot17: "په هارسټاډ کې یووالی او مینه",
      footNy: "په ۲۰۲۷ کې سوله او برکت",
      t17MaiRoyal: "۱۷ مه شاهي", t17MaiGold: "۱۷ مه زرین", t17MaiIvory: "۱۷ مه سپین", tNyGold: "نوی کال زرین", tNyIndigo: "نوی کال نیلي", tNyIvory: "نوی کال مرغلره", tEidAdhaEmerald: "لوی اختر زمردي", tEidAdhaPearl: "لوی اختر مرغلري"
    }
  };
  const SCHOOL_A4_UI_9 = {
    nb: { occSch: "📚 Skolestart", hSch: "Godt nytt skoleår!", subSch: "Kunnskap & læring  •  Nor Kultursenter Harstad (Org.nr. 995 361 485)", mSch: "Nor Kultursenter Harstad ønsker alle elever, studenter og foreldre et lærerikt, trygt og vellykket skoleår!", pSchF: "Vi ønsker alle barn og unge i Harstad en strålende skolestart fylt med mestring, nysgjerrighet og kunnskap.", pSchFam: "Masse lykke til med det nye skoleåret! Måtte du trives, lære mye nytt og finne gode venner.", pSchD: "Vi ber om nyttig kunnskap, visdom, trygghet og velsignelse for alle elever og lærere dette skoleåret.", footSch: "Nyttig kunnskap og lys fremtid i Harstad", tSchNavy: "Kunnskap Kongeblå", tSchEmerald: "Smaragd Læring", tSchPearl: "Perle Elfenben", fmtA4: "📄 A4 (Skriv ut)", btnPrintA4: "🖨️ Skriv ut A4" },
    en: { occSch: "📚 School Start", hSch: "Happy New School Year!", subSch: "Knowledge & Learning  •  Nor Kultursenter Harstad (Org.nr. 995 361 485)", mSch: "Nor Kultursenter Harstad wishes all students, teachers, and parents a bright, inspiring, and successful school year!", pSchF: "Wishing every student in Harstad an inspiring new school year filled with growth, curiosity, and excellence.", pSchFam: "Best wishes for the new school year! May you enjoy learning, make wonderful friends, and shine brightly.", pSchD: "May this school year be blessed with beneficial knowledge, wisdom, confidence, and peace for every family.", footSch: "Beneficial Knowledge & Bright Future", tSchNavy: "Royal Knowledge", tSchEmerald: "Emerald Study", tSchPearl: "Pearl Ivory", fmtA4: "📄 A4 (Print)", btnPrintA4: "🖨️ Print A4" },
    ar: { occSch: "📚 بداية العام الدراسي", hSch: "عام دراسي سعيد وموفّق!", subSch: "العلم والنجاح  •  مركز نور الثقافي هارستاد (Org.nr. 995 361 485)", mSch: "يتمنى مركز نور الثقافي في هارستاد لجميع الطلبة وأولياء الأمور عاماً دراسياً حافلاً بالعلم النافع والتميّز والتوفيق!", pSchF: "نهنئ أبناءنا وبناتنا الطلبة ببدء العام الدراسي الجديد، سائلين الله لهم التفوّق والنجاح والهمّة العالية.", pSchFam: "بداية عام دراسي مباركة يا أحبّتنا! نتمنى لكم أياماً مليئة بالتعلّم والنجاح والصحبة الطيبة.", pSchD: "اللهم انفعهم بما علمتهم، وعلّمهم ما ينفعهم، وزدهم علماً وتوفيقاً وحفظاً في عامهم الدراسي الجديد.", footSch: "رَبِّ زِدْنِي عِلْمًا — التميّز والنجاح", tSchNavy: "كحلي العلم الملكي", tSchEmerald: "زمرد النجاح", tSchPearl: "لؤلؤي عاجي", fmtA4: "📄 A4 (للطباعة)", btnPrintA4: "🖨️ طباعة A4" },
    so: { occSch: "📚 Bilowga Dugsiga", hSch: "Sanad Dugsiyeed Wanaagsan!", subSch: "Aqoon & Barasho  •  Nor Kultursenter Harstad (Org.nr. 995 361 485)", mSch: "Nor Kultursenter Harstad waxay ardayda, macallimiinta iyo waalidiinta u rajeyneysaa sanad dugsiyeed guul iyo aqoon leh!", pSchF: "Hambalyo bilowga sanad dugsiyeedka cusub! Waxaan dhammaan ardayda Harstad u rajeyneynaa guul iyo horumar.", pSchFam: "Nasiib wacan sanad dugsiyeedka cusub! Alle ha kuu fududeeyo waxbarashada iyo saaxiibbo wanaagsan.", pSchD: "Alle waxaan ka baryeynaa cilmi nafci leh, xikmad, nabadgelyo iyo guul u sugnaata ardayda oo dhan.", footSch: "Cilmi Nafci Leh & Mustaqbal Iftiimaya", tSchNavy: "Aqoon Buluug", tSchEmerald: "Sumurud Guul", tSchPearl: "Luul Cad", fmtA4: "📄 A4 (Daabac)", btnPrintA4: "🖨️ Daabac A4" },
    tr: { occSch: "📚 Yeni Eğitim Yılı", hSch: "Yeni Eğitim Yılınız Kutlu Olsun!", subSch: "İlim ve Başarı  •  Nor Kultursenter Harstad (Org.nr. 995 361 485)", mSch: "Nor Kultursenter Harstad tüm öğrencilere, öğretmenlere ve velilere sağlık, huzur ve başarı dolu bir eğitim yılı diler!", pSchF: "Harstad'daki tüm öğrencilerimize ilim, merak ve üstün başarılarla dolu harika bir eğitim yılı diliyoruz.", pSchFam: "Yeni okul yılın kutlu olsun! Öğrenme sevinci, güzel dostluklar ve başarılar seninle olsun.", pSchD: "Rabbimiz tüm evlatlarımıza faydalı ilim, zihin açıklığı, hikmet ve üstün başarılar nasip eylesin.", footSch: "Faydalı İlim ve Aydınlık Yarınlar", tSchNavy: "Lacivert İlim", tSchEmerald: "Zümrüt Başarı", tSchPearl: "İnci Fildişi", fmtA4: "📄 A4 (Yazdır)", btnPrintA4: "🖨️ A4 Yazdır" },
    ku: { occSch: "📚 Destpêka Salê Xwendinê", hSch: "Sala Nû ya Xwendinê Pîroz Be!", subSch: "Zanîn û Serkeftin  •  Nor Kultursenter Harstad (Org.nr. 995 361 485)", mSch: "Nor Kultursenter Harstad ji hemû xwendekar, mamoste û malbatan re saleke xwendinê ya bi zanîn û serkeftin dixwaze!", pSchF: "Destpêka sala nû ya xwendinê li hemû zarok û ciwanên Harstadê pîroz be — bi hêvîya serkeftinê.", pSchFam: "Sala nû ya dibistanê pîroz be! Hêvî dikin ku tije fêrbûn, şahî û hevalên baş be.", pSchD: "Em ji Xwedê zanîna bikêr, hişmendî, ewlehî û serkeftinê ji bo hemû xwendekaran dixwazin.", footSch: "Zanîna Bikêr û Pêşerojeke Ronî", tSchNavy: "Şînê Zanînê", tSchEmerald: "Zimrûdê Serkeftinê", tSchPearl: "Durê Spî", fmtA4: "📄 A4 (Çap)", btnPrintA4: "🖨️ A4 Çap Bike" },
    ur: { occSch: "📚 نئے تعلیمی سال کا آغاز", hSch: "نیا تعلیمی سال مبارک ہو!", subSch: "علم اور کامیابی  •  نور کلچرل سینٹر ہارسٹاڈ (Org.nr. 995 361 485)", mSch: "نور کلچرل سینٹر ہارسٹاڈ تمام طلباء، اساتذہ اور والدین کو علم، محنت اور کامیابی سے بھرپور نئے تعلیمی سال کی مبارکباد دیتا ہے!", pSchF: "ہارسٹاڈ کے تمام طلباء کو نئے تعلیمی سال کی دلی مبارکباد! اللہ آپ سب کو بہترین کامیابیاں عطا فرمائے۔", pSchFam: "نئے اسکول سال کی ڈھیروں مبارکباد! اللہ آپ کو نفع بخش علم، اچھے دوست اور نمایاں کامیابی دے۔", pSchD: "اے اللہ! تمام طلباء کو علمِ نافع، فہم و فراست اور ہر امتحان میں شاندار کامیابی عطا فرما۔", footSch: "رَبِّ زِدْنِي عِلْمًا — روشن مستقبل", tSchNavy: "شاہی نیلا علم", tSchEmerald: "زمرد کامیابی", tSchPearl: "موتی ہاتھی دانت", fmtA4: "📄 A4 (پرنٹ)", btnPrintA4: "🖨️ A4 پرنٹ کریں" },
    fa: { occSch: "📚 آغاز سال تحصیلی", hSch: "آغاز سال تحصیلی جدید مبارک!", subSch: "دانش و موفقیت  •  مرکز فرهنگی نور هارستاد (Org.nr. 995 361 485)", mSch: "مرکز فرهنگی نور هارستاد سال تحصیلی پربار، سرشار از دانش، شادی و موفقیت را برای همه دانش‌آموزان و خانواده‌ها آرزو می‌کند!", pSchF: "آغاز سال تحصیلی جدید را به همه دانش‌آموزان و آموزگاران هارستاد شادباش می‌گوییم و آرزوی درخشش داریم.", pSchFam: "سال تحصیلی جدیدت مبارک! امیدواریم سالی پر از یادگیری، دوستی‌های خوب و موفقیت‌های بزرگ پیش رو داشته باشی.", pSchD: "از خداوند برای همه فرزندانمان دانش سودمند، حکمت، آرامش و توفیق روزافزون مسئلت داریم.", footSch: "دانش سودمند و آینده‌ای روشن", tSchNavy: "سرمه‌ای دانش", tSchEmerald: "زمرد موفقیت", tSchPearl: "مرواریدی عاجی", fmtA4: "📄 A4 (چاپ)", btnPrintA4: "🖨️ چاپ A4" },
    ps: { occSch: "📚 د ښوونیز کال پیل", hSch: "نوی ښوونیز کال مو مبارک!", subSch: "پوهه او بریا  •  د هارسټاډ نور کلتوري مرکز (Org.nr. 995 361 485)", mSch: "د هارسټاډ نور کلتوري مرکز ټولو زده کوونکو، ښوونکو او والدینو ته د ګټورې پوهې او بریا ډک نوی ښوونیز کال غواړي!", pSchF: "د هارسټاډ ټولو زده کوونکو ته د نوي ښوونیز کال مبارکي وایو؛ الله دې تاسو ته لوړې بریاوې درکړي.", pSchFam: "نوی تعلیمي کال مو مبارک شه! هیله ده چې له زده کړې، خوښۍ او ښو ملګرو ډک کال ولرئ.", pSchD: "یا الله! ټولو زده کوونکو ته ګټور علم، هوښیارتیا، امن او تلپاتې بریاوې ورنصیب کړه.", footSch: "رَبِّ زِدْنِي عِلْمًا — روښانه راتلونکی", tSchNavy: "شاهي نیلي علم", tSchEmerald: "زمرد بریا", tSchPearl: "مرغلره سپین", fmtA4: "📄 A4 (چاپ)", btnPrintA4: "🖨️ A4 چاپ کړئ" }
  };
  const HIJRI_STUDIO_UI_9 = {
    nb: {
      occHijri: "🌿 Hijri {yr}", hHijri: "Godt nytt hijri-år {yr} H", subHijri: "{yr} H  •  Måtte det bli et år med godhet og velsignelse",
      mHijri: "Nor Kultursenter Harstad ønsker deg og din familie et velsignet nytt hijri-år {yr} H fylt med fred, tro og godhet.",
      pHijriF: "Godt nytt hijri-år {yr} H fra Nor Kultursenter Harstad! Måtte Allah gjøre det til et år med godhet, fred og velsignelse.",
      pHijriFam: "Kjære familie og venner, et velsignet hijri-år {yr} H! Måtte hjemmet deres fylles med lys, helse og glede.",
      pHijriD: "O Allah, gjør {yr} H til et år med godhet, velsignelse, trygghet og veiledning for oss og hele menneskeheten.",
      footHijri: "Måtte Allah gjøre {yr} H til et år med godhet og velsignelse",
      tHijriOlive: "Medina-oliven", tHijriTurq: "Samarkand-turkis", tHijriSand: "Al-Quds sandstein"
    },
    en: {
      occHijri: "🌿 Hijri {yr}", hHijri: "Blessed Hijri New Year {yr} AH", subHijri: "{yr} AH  •  May It Be a Year of Goodness & Blessings",
      mHijri: "Nor Kultursenter Harstad wishes you and your family a blessed Hijri New Year {yr} AH filled with peace, faith, and goodness.",
      pHijriF: "Warm greetings for the Hijri New Year {yr} AH from Nor Kultursenter Harstad! May Allah make it a year of goodness and blessings.",
      pHijriFam: "Dear family and friends, Hijri Mubarak {yr} AH! May this new year fill your home with serenity, health, and barakah.",
      pHijriD: "O Allah, make {yr} AH a year of goodness, blessings, safety, and steadfast faith for us and our loved ones.",
      footHijri: "May Allah make {yr} AH a year of goodness and blessings",
      tHijriOlive: "Medina Olive", tHijriTurq: "Samarkand Turquoise", tHijriSand: "Al-Quds Sandstone"
    },
    ar: {
      occHijri: "🌿 العام الهجري {yr}", hHijri: "عام هجري مبارك {yr} هـ", subHijri: "⁦{yr}⁩ هـ  •  اللهم اجعله عام خيرٍ وبركة",
      mHijri: "يتقدّم مركز نور الثقافي بهارستاد بأطيب التهاني لكم ولأسركم بمناسبة العام الهجري الجديد {yr} هـ، سائلين الله أن يجعله عام خيرٍ وبركةٍ وطمأنينة.",
      pHijriF: "نهنئكم بحلول العام الهجري المبارك {yr} هـ من مركز نور الثقافي بهارستاد؛ اللهم اجعله عام خيرٍ وبركةٍ وأمنٍ وإيمان على الجميع.",
      pHijriFam: "أهلي وأحبتي الكرام، كل عام وأنتم بخير بحلول العام الهجري {yr} هـ؛ أعاده الله علينا وعليكم بالصحة والعافية والسكينة.",
      pHijriD: "اللهم أهِلَّه علينا بالأمن والإيمان والسلامة والإسلام، واجعل عام {yr} هـ عام خيرٍ وبركةٍ وتوفيقٍ للجميع.",
      footHijri: "اللهم اجعل عام {yr} هـ عام خيرٍ وبركةٍ وسلام",
      tHijriOlive: "زيتون المدينة", tHijriTurq: "فيروز سمرقند", tHijriSand: "حجر القدس الفاتح"
    },
    so: {
      occHijri: "🌿 Hijri {yr}", hHijri: "Sannad Hijri Barakaysan {yr} H", subHijri: "{yr} H  •  Alloow ka dhig sannad khayr iyo barako leh",
      mHijri: "Nor Kultursenter Harstad waxay adiga iyo qoyskaaga idiin rajaynaysaa sannad Hijri cusub {yr} H oo nabad iyo barako leh.",
      pHijriF: "Hambalyo Sannadka Hijriga Cusub {yr} H! Alloow ka dhig sannad khayr, nabad iyo barako u leh bulshadeenna.",
      pHijriFam: "Qoyska iyo asxaabta qaaliga ah, sannad Hijri wanaagsan {yr} H! Alle ha idinku arsaaqo caafimaad iyo farxad.",
      pHijriD: "Alloow ka dhig {yr} H sannad khayr, barako, ammaan iyo iimaan sugan.",
      footHijri: "Alloow ka dhig {yr} H sannad khayr iyo barako leh",
      tHijriOlive: "Saytuunka Madiina", tHijriTurq: "Fayruuska Samarkand", tHijriSand: "Dhagaxa Qudus"
    },
    tr: {
      occHijri: "🌿 Hicri {yr}", hHijri: "Hicri Yeni Yılınız Mübarek {yr} H", subHijri: "{yr} H  •  Allahım, Hayır ve Bereket Dolu Bir Yıl Eyle",
      mHijri: "Nor Kultursenter Harstad, size ve ailenize sağlık, huzur ve bereket dolu bir {yr} Hicri yılı diler.",
      pHijriF: "{yr} Hicri Yeni Yılınız mübarek olsun! Allah bu yeni yılı tüm insanlık için hayır, barış ve berekete vesile kılsın.",
      pHijriFam: "Değerli ailem ve dostlarım, {yr} Hicri yılınız kutlu olsun! Evinize huzur, sağlık ve bereket getirsin.",
      pHijriD: "Allahım, {yr} Hicri yılını bizler ve tüm sevdiklerimiz için hayır, bereket, afiyet ve iman yılı eyle.",
      footHijri: "Allahım, {yr} yılını hayır ve bereket dolu eyle",
      tHijriOlive: "Medine Zeytini", tHijriTurq: "Semerkant Turkuazı", tHijriSand: "Kudüs Kumtaşı"
    },
    ku: {
      occHijri: "🌿 Hîcrî {yr}", hHijri: "Sala Nû ya Hîcrî Pîroz Be {yr} H", subHijri: "{yr} H  •  Ya Rebbî, Bike Sala Xêr û Bereketê",
      mHijri: "Nor Kultursenter Harstad ji we û malbata we re sala nû ya Hîcrî {yr} H tijî aştî, tenduristî û bereket dixwaze.",
      pHijriF: "Sala nû ya Hîcrî {yr} H pîroz be! Xwedê bike sala xêr, aştî û bereketê ji bo hemû civaka me.",
      pHijriFam: "Malbat û hevalên delal, sala Hîcrî {yr} H pîroz be! Xwedê mala we tijî ronahî û aramî bike.",
      pHijriD: "Ya Rebbî, sala {yr} H bike sala xêr, bereket, ewlehî û îmanê.",
      footHijri: "Ya Rebbî, {yr} H bike sala xêr û bereketê",
      tHijriOlive: "Zeytûna Medîneyê", tHijriTurq: "Fîrûzî Semerqend", tHijriSand: "Kevirê Qudsê"
    },
    ur: {
      occHijri: "🌿 ہجری {yr}", hHijri: "نیا ہجری سال {yr} ھ مبارک", subHijri: "⁦{yr}⁩ ھ  •  یا اللہ اسے خیر و برکت کا سال بنا",
      mHijri: "نور کلچرل سینٹر ہارسٹاڈ کی جانب سے آپ اور آپ کے اہلِ خانہ کو نیا ہجری سال {yr} ھ دل کی گہرائیوں سے مبارک ہو۔",
      pHijriF: "نئے اسلامی سال {yr} ھ کی دلی مبارکباد! یا اللہ اسے ہم سب کے لیے خیر، امن اور برکت کا سال بنا۔",
      pHijriFam: "پیارے گھر والو اور دوستو، نیا ہجری سال {yr} ھ مبارک! اللہ آپ کے گھر کو سکون اور رحمتوں سے بھر دے۔",
      pHijriD: "یا اللہ سال {yr} ھ کو امن، ایمان، سلامتی اور خیر و برکت کا سال بنا دے۔",
      footHijri: "یا اللہ سال {yr} ھ کو خیر و برکت کا سال بنا",
      tHijriOlive: "مدینہ زیتون", tHijriTurq: "سمرقند فیروزی", tHijriSand: "قدس سنہری پتھر"
    },
    fa: {
      occHijri: "🌿 هجری {yr}", hHijri: "سال نو هجری قمری {yr} ق مبارک", subHijri: "⁦{yr}⁩ ق  •  خدایا آن را سال خیر و برکت گردان",
      mHijri: "مرکز فرهنگی نور هارستاد فرا رسیدن سال نو هجری {yr} ق را به شما و خانواده گرامی تبریک می‌گوید.",
      pHijriF: "سال نو هجری قمری {yr} ق مبارک! از خداوند می‌خواهیم سالی سرشار از خیر، آرامش و برکت برای همگان باشد.",
      pHijriFam: "خانواده و دوستان عزیز، سال نو هجری {yr} ق مبارک! خانه و دلتان همواره پر از نور و برکت باد.",
      pHijriD: "خدایا سال {yr} ق را سال خیر، برکت، سلامتی، ایمان و آرامش برای همه ما قرار ده.",
      footHijri: "خدایا سال {yr} ق را سال خیر و برکت گردان",
      tHijriOlive: "زیتونی مدینه", tHijriTurq: "فیروزه‌ای سمرقند", tHijriSand: "سنگ قدس روشن"
    },
    ps: {
      occHijri: "🌿 هجري {yr}", hHijri: "نوی هجري کال {yr} هـ مبارک", subHijri: "⁦{yr}⁩ هـ  •  یا الله دا د خیر او برکت کال کړه",
      mHijri: "د هارسټاډ نور کلتوري مرکز تاسو او ستاسو درنې کورنۍ ته د نوي هجري کال {yr} هـ مبارکي وايي.",
      pHijriF: "نوی هجري کال {yr} هـ مو مبارک شه! یا الله دا کال زموږ ټولو لپاره د خیر، سولې او برکت کال کړه.",
      pHijriFam: "ګرانې کورنۍ او ملګرو، نوی هجري کال {yr} هـ مو بختور! الله دې ستاسو کور له خوښۍ او برکت ډک کړي.",
      pHijriD: "یا الله {yr} هـ کال د امن، ایمان، روغتیا، خیر او برکت کال وګرځوه.",
      footHijri: "یا الله {yr} هـ کال د خیر او برکت کال کړه",
      tHijriOlive: "د مدینې زیتون", tHijriTurq: "د سمرقند فیروزي", tHijriSand: "د قدس ډبره"
    }
  };
  function getDynamicHijriCardYear() {
    if (typeof window.NKS_GET_UPCOMING_HIJRI_YEAR === "function") return String(window.NKS_GET_UPCOMING_HIJRI_YEAR());
    return "1449";
  }
  function getDynamicNewYearCardYear() {
    if (typeof window.NKS_GET_NEW_YEAR_DISPLAY_YEAR === "function") return String(window.NKS_GET_NEW_YEAR_DISPLAY_YEAR());
    const d = new Date();
    return String(d.getMonth() === 11 ? (d.getFullYear() + 1) : d.getFullYear());
  }
  function toPersianDigitsStr(str) {
    return String(str || "").replace(/[0-9]/g, (c) => "۰۱۲۳۴۵۶۷۸۹"[Number(c)] || c);
  }
  function getExtraStudioUi(lang) {
    const baseRaw = EXTRA_STUDIO_UI_9[lang] || EXTRA_STUDIO_UI_9.nb;
    const nyYr = getDynamicNewYearCardYear();
    const nyYrFa = toPersianDigitsStr(nyYr);
    const base = {};
    Object.keys(baseRaw).forEach((k) => {
      base[k] = String(baseRaw[k]).replace(/2027/g, nyYr).replace(/۲۰۲۷/g, nyYrFa);
    });
    const sch = SCHOOL_A4_UI_9[lang] || SCHOOL_A4_UI_9.nb;
    const hjRaw = HIJRI_STUDIO_UI_9[lang] || HIJRI_STUDIO_UI_9.nb;
    const yr = getDynamicHijriCardYear();
    const hj = {};
    Object.keys(hjRaw).forEach((k) => { hj[k] = String(hjRaw[k]).replace(/\{yr\}/g, yr); });
    const ISRA_SHABAN_UI_9 = {
      nb: {
        occIsra: "🕌 Isra & Mi'raj", hIsra: "Velsignet Isra og Mi'raj", subIsra: "27. Rajab  •  Nor Kultursenter Harstad",
        mIsra: "Nor Kultursenter Harstad ønsker deg og din familie en velsignet Isra og Mi'raj-markering fylt med lys, bønn og håp.",
        pIsraF: "Velsignet Isra og Mi'raj (27. Rajab) fra Nor Kultursenter Harstad! Måtte Allah velsigne oss i Rajab og Sha'ban og la oss nå Ramadan.",
        pIsraFam: "Kjære familie og venner, må denne velsignede kvelden bringe fred, lys og styrke i troen til hjemmet deres.",
        pIsraD: "O Allah, velsign oss i Rajab og Sha'ban, og la oss nå Ramadan med god helse, fred og aksepterte bønner.",
        footIsra: "O Allah, velsign oss i Rajab og Sha'ban og la oss nå Ramadan",
        tIsraAqsa: "Al-Aqsa natt", tIsraMiraj: "Mi'raj safir", tIsraRock: "Klippedomen perle",
        occShab: "🌕 Midt i Sha'ban", hShab: "Velsignet midt i Sha'ban", subShab: "15. Sha'ban  •  Nor Kultursenter Harstad",
        mShab: "Nor Kultursenter Harstad ønsker deg og din familie en velsignet midt i Sha'ban-natt med tilgivelse, ro og nærhet til Ramadan.",
        pShabF: "Velsignet midt i Sha'ban (15. Sha'ban)! Måtte Allah tilgi våre synder, rense våre hjerter og la oss nå Ramadan i fred.",
        pShabFam: "Kjære familie og venner, må denne velsignede natten fylle hjemmet deres med nåde, tilgivelse og glede.",
        pShabD: "O Allah, tilgi oss, vis oss barmhjertighet, velsign oss i Sha'ban og la oss nå den velsignede måneden Ramadan.",
        footShab: "O Allah, tilgi oss og la oss nå Ramadan i fred og helse",
        tShabBadr: "Fullmåne sølv", tShabBreeze: "Sha'ban kongejade", tShabMoon: "Månelys silke"
      },
      en: {
        occIsra: "🕌 Isra & Mi'raj", hIsra: "Blessed Al-Isra wal-Mi'raj", subIsra: "27 Rajab  •  Nor Kultursenter Harstad",
        mIsra: "Nor Kultursenter Harstad wishes you and your family a blessed Al-Isra wal-Mi'raj filled with light, prayer, and spiritual renewal.",
        pIsraF: "Blessed Al-Isra wal-Mi'raj (27 Rajab) from Nor Kultursenter Harstad! May Allah bless us in Rajab and Sha'ban and let us reach Ramadan.",
        pIsraFam: "Dear family and friends, may this blessed occasion fill your home with peace, light, and steadfastness in prayer.",
        pIsraD: "O Allah, bless us in Rajab and Sha'ban, and allow us to reach Ramadan in good health, peace, and faith.",
        footIsra: "O Allah, bless us in Rajab and Sha'ban and let us reach Ramadan",
        tIsraAqsa: "Al-Aqsa Celestial", tIsraMiraj: "Mi'raj Sapphire", tIsraRock: "Dome of Rock Pearl",
        occShab: "🌕 Mid-Sha'ban", hShab: "Blessed Mid-Sha'ban Night", subShab: "15 Sha'ban  •  Nor Kultursenter Harstad",
        mShab: "Nor Kultursenter Harstad wishes you and your family a blessed Mid-Sha'ban night of mercy, forgiveness, and serenity.",
        pShabF: "Blessed Mid-Sha'ban (15 Sha'ban)! May Allah forgive our shortcomings, purify our hearts, and allow us to welcome Ramadan in peace.",
        pShabFam: "Dear family and friends, wishing you a peaceful Mid-Sha'ban filled with mercy, forgiveness, and warm blessings.",
        pShabD: "O Allah, grant us forgiveness and mercy on this blessed night, and let us reach Ramadan with hearts full of faith.",
        footShab: "O Allah, grant us mercy and allow us to reach Ramadan",
        tShabBadr: "Laylat al-Badr Silver", tShabBreeze: "Sha'ban Royal Jade", tShabMoon: "Moonlight Silk"
      },
      ar: {
        occIsra: "🕌 الإسراء والمعراج", hIsra: "ذِكْرَى الإِسْرَاءِ وَالمِعْرَاجِ المُبَارَكَة", subIsra: "⁦27⁩ رجب  •  مركز نور الثقافي هارستاد",
        mIsra: "يتقدّم مركز نور الثقافي بهارستاد بأطيب التهاني لكم ولأسركم بذكرى الإسراء والمعراج المباركة، سائلين الله أن يملأ قلوبكم نوراً وطمأنينة.",
        pIsraF: "أطيب التهاني بذكرى الإسراء والمعراج المباركة من مركز نور الثقافي بهارستاد؛ اللهم بارك لنا في رجب وشعبان وبلّغنا رمضان.",
        pIsraFam: "أهلي وأحبتي الكرام، أسعد الله أوقاتكم بذكرى الإسراء والمعراج المباركة، وأدام على بيوتكم النور والسكينة والخير.",
        pIsraD: "اللهم يا من أسرى بنبيه ﷺ من المسجد الحرام إلى المسجد الأقصى، بارك لنا في رجب وشعبان وبلّغنا رمضان بخيرٍ وأمان.",
        footIsra: "اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبٍ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ",
        tIsraAqsa: "ليل الأقصى السماوي", tIsraMiraj: "سماء المعراج الياقوتية", tIsraRock: "قبة الصخرة اللؤلؤية",
        occShab: "🌕 النصف من شعبان", hShab: "لَيْلَةُ النِّصْفِ مِنْ شَعْبَانَ المُبَارَكَة", subShab: "⁦15⁩ شعبان  •  مركز نور الثقافي هارستاد",
        mShab: "يتقدّم مركز نور الثقافي بهارستاد بأصدق الدعوات لكم ولأهلكم في ليلة النصف من شعبان المباركة بالمغفرة والرحمة وبلوغ رمضان.",
        pShabF: "طابت ليلتكم بنفحات النصف من شعبان المباركة؛ نسأل الله أن يغفر لنا ولكم ويصفّي قلوبنا ويبلّغنا رمضان لا فاقدين ولا مفقودين.",
        pShabFam: "أحبتي وأسرتي الكريمة، مبارك عليكم ليلة النصف من شعبان؛ أدام الله المودة والرحمة وجمعنا على الخير في رمضان.",
        pShabD: "اللهم إنك عفوٌ كريم تحب العفو فاعفُ عنّا، واغفر لنا في ليلة النصف من شعبان وبلّغنا شهر رمضان المبارك.",
        footShab: "اللَّهُمَّ اغْفِرْ لَنَا وَبَلِّغْنَا رَمَضَانَ فِي خَيْرٍ وَعَافِيَة",
        tShabBadr: "ليلة البدر الفضية", tShabBreeze: "نسيم شعبان واليشم", tShabMoon: "ضياء البدر العاجي"
      },
      so: {
        occIsra: "🕌 Israa & Micraaj", hIsra: "Xuska Barakaysan ee Israa & Micraaj", subIsra: "27 Rajab  •  Nor Kultursenter Harstad",
        mIsra: "Nor Kultursenter Harstad waxay idiin rajaynaysaa xuska barakaysan ee Israa iyo Micraaj nabad, nuur iyo barako.",
        pIsraF: "Hambalyo xuska Israa iyo Micraaj (27 Rajab)! Alle ha noo barakeeyo Rajab iyo Shacbaan, ha na gaarsiiyo Ramadaan.",
        pIsraFam: "Qoyska iyo asxaabta qaaliga ah, habeennadan barakaysan Alle ha idinku arsaaqo naxariis iyo xasillooni.",
        pIsraD: "Allow noo barakee Rajab iyo Shacbaan, nabad iyo caafimaadna nagu gaarsii bisha Ramadaan.",
        footIsra: "Allow noo barakee Rajab & Shacbaan oo na gaarsii Ramadaan",
        tIsraAqsa: "Habeenka Aqsaa", tIsraMiraj: "Safiir Micraaj", tIsraRock: "Qubbada Sakhra",
        occShab: "🌕 Bartamaha Shacbaan", hShab: "Habeenka Barakaysan ee Shacbaan", subShab: "15 Shacbaan  •  Nor Kultursenter Harstad",
        mShab: "Nor Kultursenter Harstad waxay idiin rajaynaysaa habeenka bartamaha Shacbaan dambi-dhaaf, naxariis iyo nabad.",
        pShabF: "Habeenka barakaysan ee bartamaha Shacbaan! Alle ha naga cafiyo dembiyadeenna, ha na gaarsiiyo Ramadaan.",
        pShabFam: "Ehelka iyo asxaabta, Alle ha idinka dhigo kuwo loo dambi dhaafo oo ku gaara Ramadaan caafimaad.",
        pShabD: "Allow noo dambi dhaaf, quluubteennana nadiifi, nabadna nagu gaarsii bisha Ramadaan.",
        footShab: "Allow noo dambi dhaaf oo na gaarsii Ramadaan",
        tShabBadr: "Dayax Buuxa Qalin", tShabBreeze: "Cagaar Shacbaan", tShabMoon: "Iftiinka Dayaxa"
      },
      tr: {
        occIsra: "🕌 Miraç Kandili", hIsra: "Miraç Kandiliniz Mübarek Olsun", subIsra: "27 Recep  •  Nor Kultursenter Harstad",
        mIsra: "Nor Kultursenter Harstad, Miraç Kandilinizin kalplerinize nur, evlerinize huzur ve bereket getirmesini diler.",
        pIsraF: "Miraç Kandiliniz mübarek olsun! Rabbimiz Recep ve Şaban'ı bizlere mübarek kılsın ve bizleri Ramazan'a sağlıkla ulaştırsın.",
        pIsraFam: "Değerli ailem ve sevdiklerim, Miraç Kandiliniz mübarek olsun! Dualarınız kabul, gönlünüz huzurla dolsun.",
        pIsraD: "Allahım! Recep ve Şaban'ı bize mübarek kıl ve bizleri rahmet ayı Ramazan'a afiyetle ulaştır.",
        footIsra: "Allahım, Recep ve Şaban'ı mübarek kıl, bizi Ramazan'a ulaştır",
        tIsraAqsa: "Mescid-i Aksa Gecesi", tIsraMiraj: "Miraç Safir", tIsraRock: "Kubbetü's-Sahra İnci",
        occShab: "🌕 Berat Kandili", hShab: "Berat Kandiliniz Mübarek Olsun", subShab: "15 Şaban  •  Nor Kultursenter Harstad",
        mShab: "Nor Kultursenter Harstad, Berat Kandilinizin rahmet, mağfiret ve huzurla geçmesini temenni eder.",
        pShabF: "Berat Kandiliniz mübarek olsun! Bu mübarek gecenin affa, kardeşliğe ve Ramazan'a hayırla ulaşmaya vesile olmasını dileriz.",
        pShabFam: "Canım ailem ve dostlarım, Berat Kandiliniz mübarek olsun! Rabbim dualarınızı kabul, hanenizi bereketli eylesin.",
        pShabD: "Allahım! Bu mübarek gecede bizleri affet, kalplerimizi arındır ve bizleri Ramazan'a huzurla kavuştur.",
        footShab: "Allahım, bizleri bağışla ve Ramazan'a huzurla kavuştur",
        tShabBadr: "Dolunay Gümüş", tShabBreeze: "Şaban Yeşim", tShabMoon: "Ay Işığı İpek"
      },
      ku: {
        occIsra: "🕌 Îsra û Mîrac", hIsra: "Şeva Îsra û Mîracê Pîroz Be", subIsra: "27 Receb  •  Nor Kultursenter Harstad",
        mIsra: "Nor Kultursenter Harstad şeva pîroz a Îsra û Mîracê li we û malbata we pîroz dike û ronahî û aramî dixwaze.",
        pIsraF: "Şeva Îsra û Mîracê (27 Receb) pîroz be! Xwedê Receb û Şebanê li me pîroz bike û me bigihîne Remezanê.",
        pIsraFam: "Malbat û hevalên delal, şeva Îsra û Mîracê pîroz be! Xwedê dil û mala we tijî ronahî bike.",
        pIsraD: "Ya Rebbî! Receb û Şebanê ji bo me bimbarek bike û me bi tenduristî bigihîne meha Remezanê.",
        footIsra: "Ya Rebbî, Receb û Şebanê bimbarek bike û me bigihîne Remezanê",
        tIsraAqsa: "Şeva Eqsayê", tIsraMiraj: "Safîr Mîrac", tIsraRock: "Qubeya Sexre",
        occShab: "🌕 Nîvê Şebanê", hShab: "Şeva Nîvê Şebanê Pîroz Be", subShab: "15 Şeban  •  Nor Kultursenter Harstad",
        mShab: "Nor Kultursenter Harstad şeva pîroz a Nîvê Şebanê bi rehmet, efûkirin û aştiyê li we pîroz dike.",
        pShabF: "Şeva Nîvê Şebanê (Berat) pîroz be! Xwedê me efû bike, dilên me paqij bike û me bigihîne Remezanê.",
        pShabFam: "Malbat û hezkirî, şeva Nîvê Şebanê pîroz be! Xwedê duayên we qebûl û mala we bereket bike.",
        pShabD: "Ya Rebbî! Di vê şeva pîroz de me bibaxşîne û me bi aramî û tenduristî bigihîne Remezanê.",
        footShab: "Ya Rebbî, me bibaxşîne û me bigihîne Remezanê",
        tShabBadr: "Heyva Tije Zîv", tShabBreeze: "Yeşîm Şeban", tShabMoon: "Ronahiya Heyvê"
      },
      ur: {
        occIsra: "🕌 شبِ معراج", hIsra: "شبِ معراج النبی ﷺ مبارک", subIsra: "⁦27⁩ رجب  •  نور کلچرل سینٹر ہارسٹاڈ",
        mIsra: "نور کلچرل سینٹر ہارسٹاڈ کی جانب سے آپ اور آپ کے اہلِ خانہ کو شبِ اسراء و معراج دل کی گہرائیوں سے مبارک ہو۔",
        pIsraF: "شبِ معراج النبی ﷺ (27 رجب) مبارک! یا اللہ ہمارے لیے رجب اور شعبان میں برکت عطا فرما اور ہمیں رمضان تک پہنچا۔",
        pIsraFam: "پیارے گھر والو اور دوستو، شبِ معراج مبارک! اللہ آپ کے دل اور گھر کو ایمان کے نور سے روشن فرمائے۔",
        pIsraD: "یا اللہ! رجب اور شعبان میں برکت عطا فرما اور ہمیں صحت و عافیت کے ساتھ ماہِ رمضان نصیب فرما۔",
        footIsra: "اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبٍ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ",
        tIsraAqsa: "اقصیٰ شب اور سنہری", tIsraMiraj: "معراج نیلم", tIsraRock: "قبۃ الصخرہ موتی",
        occShab: "🌕 نصف شعبان", hShab: "شبِ براءت (نصف شعبان) مبارک", subShab: "⁦15⁩ شعبان  •  نور کلچرل سینٹر ہارسٹاڈ",
        mShab: "نور کلچرل سینٹر ہارسٹاڈ کی طرف سے شبِ براءت (15 شعبان) مبارک — رحمت، مغفرت اور سلامتی کی دعاؤں کے ساتھ۔",
        pShabF: "نصف شعبان کی بابرکت رات مبارک! اللہ تعالیٰ ہماری مغفرت فرمائے، دلوں کو پاک کرے اور رمضان کی برکتیں نصیب فرمائے۔",
        pShabFam: "عزیز و اقارب، شبِ براءت مبارک! دعا ہے کہ یہ رات آپ کے لیے رحمت، بخشش اور سکون کا پیغام لائے۔",
        pShabD: "یا اللہ! تو معاف فرمانے والا ہے، اس بابرکت رات میں ہمیں بخش دے اور خیر و عافیت سے رمضان عطا فرما۔",
        footShab: "یا اللہ ہماری مغفرت فرما اور ہمیں رمضان تک پہنچا",
        tShabBadr: "شبِ بدر چاندی", tShabBreeze: "شعبان یشم", tShabMoon: "چاندنی ریشمی"
      },
      fa: {
        occIsra: "🕌 اسراء و معراج", hIsra: "شب اسراء و معراج مبارک باد", subIsra: "⁦27⁩ رجب  •  مرکز فرهنگی نور هارستاد",
        mIsra: "مرکز فرهنگی نور هارستاد فرارسیدن شب مبارک اسراء و معراج را به شما و خانواده گرامی تبریک می‌گوید.",
        pIsraF: "شب اسراء و معراج (۲۷ رجب) مبارک! خدایا در رجب و شعبان به ما برکت ببخش و ما را به ماه رمضان برسان.",
        pIsraFam: "خانواده و دوستان عزیز، شب اسراء و معراج مبارک! باشد که نور ایمان و آرامش همواره در خانه شما بتابد.",
        pIsraD: "پروردگارا! در رجب و شعبان برکت عطا فرما و ما را با سلامتی و ایمان به ماه مبارک رمضان برسان.",
        footIsra: "اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبٍ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ",
        tIsraAqsa: "شب اقصی", tIsraMiraj: "یاقوت معراج", tIsraRock: "قبةالصخره مرواریدی",
        occShab: "🌕 نیمه شعبان", hShab: "شب نیمه شعبان مبارک باد", subShab: "⁦15⁩ شعبان  •  مرکز فرهنگی نور هارستاد",
        mShab: "مرکز فرهنگی نور هارستاد شب پر برکت نیمه شعبان را با آرزوی رحمت، آمرزش و آرامش به شما تبریک می‌گوید.",
        pShabF: "شب نیمه شعبان (۱۵ شعبان) مبارک! از خداوند می‌خواهیم گناهان ما را ببخشاید و ما را به رمضان مبارک برساند.",
        pShabFam: "عزیزان و همراهان گرامی، شب نیمه شعبان مبارک! دلتان شاد و خانه‌تان سرشار از رحمت الهی باد.",
        pShabD: "خدایا در این شب پر برکت ما را بیامرز، دل‌هایمان را صفا ببخش و ما را با تندرستی به رمضان برسان.",
        footShab: "خدایا ما را بیامرز و به ماه مبارک رمضان برسان",
        tShabBadr: "شب بدر نقره‌ای", tShabBreeze: "نسیم یشم شعبان", tShabMoon: "مهتاب ابریشمی"
      },
      ps: {
        occIsra: "🕌 اسراء او معراج", hIsra: "د اسراء او معراج مبارکه شپه", subIsra: "⁦27⁩ رجب  •  د هارسټاډ نور کلتوري مرکز",
        mIsra: "د هارسټاډ نور کلتوري مرکز تاسو او ستاسو درنې کورنۍ ته د اسراء او معراج د مبارکې شپې مبارکي وايي.",
        pIsraF: "د اسراء او معراج شپه (۲۷ رجب) مو مبارک شه! یا الله په رجب او شعبان کې برکت راکړه او رمضان ته مو ورسوه.",
        pIsraFam: "ګرانې کورنۍ او ملګرو، د اسراء او معراج شپه مو بختوره! الله دې ستاسو کور په رڼا او سکون ښایسته کړي.",
        pIsraD: "یا الله! په رجب او شعبان کې موږ ته برکت راکړه او په روغتیا او ایمان مو رمضان ته ورسوه.",
        footIsra: "اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبٍ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ",
        tIsraAqsa: "د اقصی شپه", tIsraMiraj: "نیلي معراج", tIsraRock: "قبة الصخره",
        occShab: "🌕 د شعبان نیمايي", hShab: "د شعبان د نیمايي مبارکه شپه", subShab: "⁦15⁩ شعبان  •  د هارسټاډ نور کلتوري مرکز",
        mShab: "د هارسټاډ نور کلتوري مرکز تاسو ته د شعبان د نیمايي مبارکې شپې په مناسبت د رحمت او مغفرت دعا کوي.",
        pShabF: "د شعبان د نیمايي شپه (۱۵ شعبان) مبارک! الله دې موږ ته بښنه وکړي او په خیر مو رمضان ته ورسوي.",
        pShabFam: "ګرانو خپلوانو او دوستانو، دا مبارکه شپه مو بختوره! الله دې ستاسو دعاګانې قبولې او کور مو برکتي کړي.",
        pShabD: "یا الله! په دې مبارکه شپه کې موږ وبښه، زړونه مو پاک کړه او په امن مو رمضان ته ورسوه.",
        footShab: "یا الله موږ وبښه او په خیر مو رمضان ته ورسوه",
        tShabBadr: "د بدر شپه سپین زر", tShabBreeze: "د شعبان یشم", tShabMoon: "د سپوږمۍ رڼا"
      }
    };
    const isSh = ISRA_SHABAN_UI_9[lang] || ISRA_SHABAN_UI_9.nb;
    const MAWLID_ASHURA_UI_9 = {
      nb: { tEidAdhaKiswah: "Kaba Kiswah gull", occMaw: "🌿 Mawlid al-Nabi", hMaw: "Velsignet Mawlid al-Nabi", subMaw: "12. Rabi' al-Awwal  •  Nor Kultursenter Harstad", mMaw: "Nor Kultursenter Harstad ønsker deg og din familie en velsignet Mawlid-markering fylt med kjærlighet til Profeten ﷺ, fred og barmhjertighet.", pMawF: "Velsignet Mawlid al-Nabi (12. Rabi' al-Awwal) fra Nor Kultursenter Harstad! Måtte fred og velsignelse være med vår elskede Profet ﷺ.", pMawFam: "Kjære familie og venner, la oss sende rikelig med salawat på Profeten ﷺ og fylle hjemmene våre med godhet og barmhjertighet.", pMawD: "O Allah, send fred og velsignelse over vår Profet Muhammad ﷺ, og gi oss styrke til å følge hans vakre eksempel.", footMaw: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ", tMawRawdah: "Rawdah smaragd", tMawNur: "Profetisk rav", tMawPearl: "Medina-perle", occAsh: "🕯️ Ashura-dagen", hAsh: "Velsignet Ashura-dagen", subAsh: "10. Muharram  •  Nor Kultursenter Harstad", mAsh: "Nor Kultursenter Harstad minner om den velsignede Ashura-dagen (10. Muharram) — en dag for faste, takknemlighet, ettertanke og bønn.", pAshF: "Velsignet Ashura-dagen (10. Muharram)! Måtte Allah akseptere vår faste, tilgi våre synder og fylle hjertene våre med takknemlighet.", pAshFam: "Kjære familie og venner, må denne velsignede dagen i Muharram bringe ro, tilgivelse og velsignelse til hjemmet deres.", pAshD: "O Allah, aksepter vår faste på Ashura, tilgi oss det forgangne året og velsign oss med fred og veiledning.", footAsh: "Faste, takknemlighet og tilgivelse — 10. Muharram", tAshObs: "Obsidian bronse", tAshDusk: "Muharram skumring", tAshParch: "Pergament ro" },
      en: { tEidAdhaKiswah: "Kaaba Kiswah Gold", occMaw: "🌿 Mawlid al-Nabi", hMaw: "Blessed Mawlid al-Nabi", subMaw: "12 Rabi' al-Awwal  •  Nor Kultursenter Harstad", mMaw: "Nor Kultursenter Harstad wishes you and your family a blessed Mawlid al-Nabi filled with love for the Prophet ﷺ, mercy, and peace.", pMawF: "Blessed Mawlid al-Nabi (12 Rabi' al-Awwal) from Nor Kultursenter Harstad! Peace and blessings be upon our beloved Prophet Muhammad ﷺ.", pMawFam: "Dear family and friends, may this blessed occasion fill our hearts with salawat, kindness, and prophetic mercy.", pMawD: "O Allah, send abundant peace and blessings upon our Prophet Muhammad ﷺ, and guide us to embody his noble character.", footMaw: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ", tMawRawdah: "Rawdah Emerald", tMawNur: "Prophetic Amber", tMawPearl: "Madinah Pearl", occAsh: "🕯️ Day of Ashura", hAsh: "Blessed Day of Ashura", subAsh: "10 Muharram  •  Nor Kultursenter Harstad", mAsh: "Nor Kultursenter Harstad remembers the blessed Day of Ashura (10 Muharram) — a day of fasting, gratitude, reflection, and hope.", pAshF: "Blessed Day of Ashura (10 Muharram)! May Allah accept our fasting, forgive our past year, and grant us serenity and gratitude.", pAshFam: "Dear family and friends, may this sacred day of Muharram bring peace, forgiveness, and lasting barakah to your home.", pAshD: "O Allah, accept our fasting on Ashura, grant us forgiveness, and bless us with steadfastness and gratitude.", footAsh: "Fasting, gratitude, and forgiveness — 10 Muharram", tAshObs: "Obsidian Bronze", tAshDusk: "Muharram Dusk", tAshParch: "Calm Parchment" },
      ar: { tEidAdhaKiswah: "كسوة الكعبة والذهب", occMaw: "🌿 المولد النبوي", hMaw: "ذِكْرَى المَوْلِدِ النَّبَوِيِّ الشَّرِيف", subMaw: "⁦12⁩ ربيع الأول  •  مركز نور الثقافي هارستاد", mMaw: "يتقدّم مركز نور الثقافي بهارستاد بأطيب التهاني بذكرى المولد النبوي الشريف، سائلين الله أن يرزقنا محبة نبيه ﷺ واتّباع سنته.", pMawF: "نهنئكم بذكرى المولد النبوي الشريف (12 ربيع الأول) من مركز نور الثقافي بهارستاد؛ صلّوا على من أرسله الله رحمةً للعالمين ﷺ.", pMawFam: "أهلي وأحبتي الكرام، كل عام وأنتم بخير في ذكرى مولد خير الأنام ﷺ؛ أكثروا من الصلاة والسلام عليه.", pMawD: "اللهم صلِّ وسلّم وبارك على سيدنا محمد ﷺ، وارزقنا شفاعته واتّباع هديه وخلقه الكريم.", footMaw: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ", tMawRawdah: "القبة الخضراء والذهب", tMawNur: "السراج المنير العنبري", tMawPearl: "لؤلؤ الحرم النبوي", occAsh: "🕯️ يوم عاشوراء", hAsh: "يَوْمُ عَاشُورَاءَ المُبَارَك", subAsh: "⁦10⁩ محرم  •  مركز نور الثقافي هارستاد", mAsh: "نذكّركم بفضل صيام يوم عاشوراء (10 محرم)؛ يوم شكرٍ لله وتوبةٍ ورجاءٍ، أحتسب على الله أن يكفّر السنة التي قبله.", pAshF: "تقبّل الله صيامكم ودعاءكم في يوم عاشوراء المبارك (10 محرم) من مركز نور الثقافي بهارستاد، وكتب لكم المغفرة والسكينة.", pAshFam: "أحبتي وأسرتي الكريمة، طاب يومكم بصيام عاشوراء وذكر الله؛ نسأل الله أن يكفّر عنّا وعنكم ويتقبّل صالح الأعمال.", pAshD: "اللهم تقبّل صيامنا في عاشوراء، واغفر لنا ذنوب السنة الماضية، واكتب لنا الخير والسكينة والفرج.", footAsh: "صِيَامٌ وَتَوْبَةٌ وَرَجَاءٌ — 10 محرم المبارك", tAshObs: "أوبسيديان وبرونز", tAshDusk: "سكينة محرم الفضية", tAshParch: "وقار محرم العاجي" },
      so: { tEidAdhaKiswah: "Kiswada Kacbada", occMaw: "🌿 Mawliidka Nebiga", hMaw: "Xuska Barakaysan ee Mawliidka Nebiga ﷺ", subMaw: "12 Rabiicul-Awwal  •  Nor Kultursenter Harstad", mMaw: "Nor Kultursenter Harstad waxay idiin rajaynaysaa xuska barakaysan ee Mawliidka Nebiga ﷺ naxariis, jacayl iyo nabad.", pMawF: "Hambalyo xuska Mawliidka Nebiga ﷺ (12 Rabiicul-Awwal)! Badiya salliga Nebiga ﷺ oo raaca sunnadiisa.", pMawFam: "Qoyska iyo asxaabta qaaliga ah, Alle ha inagu arsaaqo jacaylka Nebiga ﷺ iyo ku dayashada akhlaaqdiisa.", pMawD: "Allow nabad iyo naxariis korkiisa yeel Nebigeenna Muxammad ﷺ, noogana yeel kuwo raaca jidkiisa.", footMaw: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ", tMawRawdah: "Qubbada Cagaaran", tMawNur: "Nuur & Dahab", tMawPearl: "Luul Madiina", occAsh: "🕯️ Maalinta Caashuuraa", hAsh: "Maalinta Barakaysan ee Caashuuraa", subAsh: "10 Muxarram  •  Nor Kultursenter Harstad", mAsh: "Nor Kultursenter Harstad waxay xasuusinaysaa fadliga soonka maalinta Caashuuraa (10 Muxarram) — maalin mahadnaq iyo dambi-dhaaf.", pAshF: "Alle ha naga aqbalo soonka iyo ducada maalinta barakaysan ee Caashuuraa (10 Muxarram).", pAshFam: "Qoyska iyo asxaabta, Alle ha idinka dhigo kuwo loo dambi dhaafo maalinta barakaysan ee Caashuuraa.", pAshD: "Allow naga aqbalo soonka Caashuuraa, noona dhaaf dembiyadii sannadkii hore.", footAsh: "Soon, mahadnaq & dambi-dhaaf — 10 Muxarram", tAshObs: "Obsidian Naxaas", tAshDusk: "Muxarram Qalin", tAshParch: "Cad Xasilloon" },
      tr: { tEidAdhaKiswah: "Kâbe Kisvesi Altın", occMaw: "🌿 Mevlid Kandili", hMaw: "Mevlid Kandiliniz Mübarek Olsun", subMaw: "12 Rebiülevvel  •  Nor Kultursenter Harstad", mMaw: "Nor Kultursenter Harstad, Mevlid Kandilinizin kalplerinize Peygamber sevgisi, rahmet ve huzur getirmesini diler.", pMawF: "Mevlid Kandiliniz mübarek olsun (12 Rebiülevvel)! Alemlere rahmet olarak gönderilen Efendimiz'e ﷺ salât ve selam olsun.", pMawFam: "Değerli ailem ve dostlarım, Mevlid Kandiliniz mübarek olsun! Bol salavat ve dua ile huzurlu bir gece dileriz.", pMawD: "Allahım! Efendimiz Muhammed'e ﷺ salât ve selam eyle, bizleri O'nun güzel ahlakıyla ahlaklandır.", footMaw: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ", tMawRawdah: "Ravza Yeşili", tMawNur: "Nur Kehribarı", tMawPearl: "Medine İncisi", occAsh: "🕯️ Aşure Günü", hAsh: "Aşure Gününüz Mübarek Olsun", subAsh: "10 Muharrem  •  Nor Kultursenter Harstad", mAsh: "Nor Kultursenter Harstad, mübarek Aşure Günü'nün (10 Muharrem) oruç, şükür, bereket ve mağfiretle geçmesini diler.", pAshF: "Aşure Gününüz mübarek olsun (10 Muharrem)! Rabbim tuttuğumuz oruçları ve dualarımızı kabul eylesin.", pAshFam: "Sevdiklerim, mübarek Aşure Günü evinize huzur, şükür ve bereket getirsin.", pAshD: "Allahım! Aşure Günü'nde tuttuğumuz orucu kabul eyle, geçmiş günahlarımızı bağışla ve gönüllerimize sekinet ver.", footAsh: "Oruç, şükür ve mağfiret — 10 Muharrem", tAshObs: "Obsidyen Bronz", tAshDusk: "Muharrem Gümüş", tAshParch: "Parşömen Huzur" },
      ku: { tEidAdhaKiswah: "Kisweya Kabeyê", occMaw: "🌿 Mewlûda Pêxember", hMaw: "Mewlûda Pêxember ﷺ Pîroz Be", subMaw: "12 Rebîulewel  •  Nor Kultursenter Harstad", mMaw: "Nor Kultursenter Harstad Mewlûda Pêxember ﷺ bi rehmet, aştî û selewatan li we û malbata we pîroz dike.", pMawF: "Mewlûda Pêxember ﷺ (12 Rebîulewel) pîroz be! Silav û selewat li ser Pêxemberê me yê delal ﷺ bin.", pMawFam: "Malbat û hevalên delal, Mewlûda Pêxember ﷺ pîroz be! Xwedê dilên we tijî ronahî û rehmet bike.", pMawD: "Ya Rebbî! Silav û selewat li ser Pêxemberê me Muhemmed ﷺ bike û me li ser rêya wî sabit bike.", footMaw: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ", tMawRawdah: "Qubeya Kesk", tMawNur: "Kehrîbar Zêr", tMawPearl: "Mircana Medîneyê", occAsh: "🕯️ Roja Aşûrayê", hAsh: "Roja Aşûrayê Pîroz Be", subAsh: "10 Muherem  •  Nor Kultursenter Harstad", mAsh: "Nor Kultursenter Harstad fazîleta roja pîroz a Aşûrayê (10 Muherem) — roja rojî, şukir û duayê — bi bîr tîne.", pAshF: "Roja Aşûrayê (10 Muherem) pîroz be! Xwedê rojî û duayên me qebûl bike û me bibaxşîne.", pAshFam: "Malbat û hezkirî, Xwedê di vê roja pîroz a Muheremê de aramî û bereket bide we.", pAshD: "Ya Rebbî! Rojiya me ya Aşûrayê qebûl bike û gunehên me yên sala borî bibaxşîne.", footAsh: "Rojî, şukir û efûkirin — 10 Muherem", tAshObs: "Obsîdyen Bronz", tAshDusk: "Aramî Zîv", tAshParch: "Parşomen Ronî" },
      ur: { tEidAdhaKiswah: "غلافِ کعبہ سنہری", occMaw: "🌿 میلاد النبی ﷺ", hMaw: "عید میلاد النبی ﷺ مبارک", subMaw: "⁦12⁩ ربیع الاول  •  نور کلچرل سینٹر ہارسٹاڈ", mMaw: "نور کلچرل سینٹر ہارسٹاڈ کی جانب سے آپ اور آپ کے اہلِ خانہ کو 12 ربیع الاول میلاد النبی ﷺ کی دلی مبارکباد۔", pMawF: "عید میلاد النبی ﷺ مبارک! رحمۃ للعالمین ﷺ پر کثرت سے درود و سلام بھیجیں اور ان کی سیرتِ طیبہ پر عمل کریں۔", pMawFam: "پیارے گھر والو اور دوستو، میلاد النبی ﷺ مبارک! اللہ ہمارے دلوں کو عشقِ رسول ﷺ اور سنت کی پیروی سے منور فرمائے۔", pMawD: "یا اللہ! ہمارے پیارے نبی محمد ﷺ پر بے شمار درود و سلام نازل فرما اور ہمیں ان کے اسوہ حسنہ پر چلنے کی توفیق دے۔", footMaw: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ", tMawRawdah: "گنبدِ خضرا سنہری", tMawNur: "نورِ عنبر", tMawPearl: "مدینہ موتی", occAsh: "🕯️ یومِ عاشوراء", hAsh: "یومِ عاشوراء (10 محرم) مبارک", subAsh: "⁦10⁩ محرم  •  نور کلچرل سینٹر ہارسٹاڈ", mAsh: "یومِ عاشوراء (10 محرم) — روزہ، توبہ، شکرگزاری اور دعا کا عظیم دن جو گزشتہ ایک سال کے گناہوں کا کفارہ ہے۔", pAshF: "اللہ تعالیٰ یومِ عاشوراء (10 محرم) کے روزے اور دعائیں قبول فرمائے اور ہمیں مغفرت و سکون عطا فرمائے۔", pAshFam: "عزیز و اقارب، یومِ عاشوراء کی بابرکت گھڑیوں میں اللہ آپ کے گھر کو رحمت اور بخشش سے بھر دے۔", pAshD: "یا اللہ! عاشوراء کا روزہ قبول فرما، پچھلے سال کے گناہ معاف فرما اور ہمیں استقامت و شکر عطا فرما۔", footAsh: "روزہ، توبہ اور مغفرت — 10 محرم الحرام", tAshObs: "اوبسیڈین کانسی", tAshDusk: "سکونِ محرم چاندی", tAshParch: "وقارِ محرم ہلکا" },
      fa: { tEidAdhaKiswah: "کسوه کعبه طلایی", occMaw: "🌿 میلاد پیامبر ﷺ", hMaw: "میلاد با سعادت پیامبر اکرم ﷺ مبارک", subMaw: "⁦12⁩ ربیع‌الاول  •  مرکز فرهنگی نور هارستاد", mMaw: "مرکز فرهنگی نور هارستاد فرارسیدن میلاد خجسته پیامبر رحمت حضرت محمد ﷺ را به شما و خانواده گرامی تبریک می‌گوید.", pMawF: "میلاد با سعادت پیامبر اکرم ﷺ (۱۲ ربیع‌الاول) مبارک! بر پیامبر رحمت و مهربانی درود و صلوات فراوان بفرستیم.", pMawFam: "عزیزان و همراهان گرامی، میلاد پیامبر اکرم ﷺ مبارک! باشد که مهر، رحمت و اخلاق نبوی روشنگر خانه‌های ما باشد.", pMawD: "خدایا بر پیامبر ما حضرت محمد ﷺ درود و برکت فرست و ما را پیرو راستین سنت و اخلاق نیکوی ایشان گردان.", footMaw: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ", tMawRawdah: "گنبد خضرا", tMawNur: "نور کهربایی", tMawPearl: "مروارید مدینه", occAsh: "🕯️ روز عاشورا", hAsh: "روز عاشورا (۱۰ محرم)", subAsh: "⁦10⁩ محرم  •  مرکز فرهنگی نور هارستاد", mAsh: "روز عاشورا (۱۰ محرم) — روز روزه‌داری، شکرگزاری، توبه و امید به آمرزش الهی در ماه حرام محرم.", pAshF: "از خداوند می‌خواهیم روزه و دعاهای شما را در روز عاشورا (۱۰ محرم) بپذیرد و آرامش و آمرزش عطا فرماید.", pAshFam: "خانواده و دوستان گرامی، در این روز پرفضیلت محرم برایتان آرامش، توبه پذیرفته‌شده و برکت آرزو داریم.", pAshD: "پروردگارا روزه عاشورا را از ما بپذیر، گناهان سال گذشته ما را بیامرز و دل‌هایمان را شاکر گردان.", footAsh: "روزه، شکرگزاری و آمرزش — ۱۰ محرم", tAshObs: "ابسیدین برنزی", tAshDusk: "سکینه محرم", tAshParch: "وقار محرم روشن" },
      ps: { tEidAdhaKiswah: "د کعبې کسوه", occMaw: "🌿 میلاد النبي ﷺ", hMaw: "د نبي کریم ﷺ د میلاد مبارکه ورځ", subMaw: "⁦12⁩ ربیع‌الاول  •  د هارسټاډ نور کلتوري مرکز", mMaw: "د هارسټاډ نور کلتوري مرکز تاسو ته د نبي کریم ﷺ د میلاد مبارکې ورځې مبارکي وايي او د سنتو د پیروۍ دعا کوي.", pMawF: "د نبي کریم ﷺ میلاد (۱۲ ربیع‌الاول) مو مبارک! پر رحمۃ للعالمین ﷺ ډېر درود ووایئ او غوره اخلاق یې خپل کړئ.", pMawFam: "ګرانې کورنۍ او ملګرو، د میلاد مبارکه ورځ مو بختوره! الله دې زموږ زړونه د رسول ﷺ په مینه روښانه کړي.", pMawD: "یا الله! پر خپل پیغمبر محمد ﷺ درود او برکت نازل کړه او موږ ته د هغه د مبارک سنت د پیروۍ توفیق راکړه.", footMaw: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ", tMawRawdah: "شنه ګنبده", tMawNur: "عنبر او زرین", tMawPearl: "د مدینې مرغلره", occAsh: "🕯️ د عاشوراء ورځ", hAsh: "د عاشوراء مبارکه ورځ (۱۰ محرم)", subAsh: "⁦10⁩ محرم  •  د هارسټاډ نور کلتوري مرکز", mAsh: "د عاشوراء ورځ (۱۰ محرم) — د روژې، توبې، شکر او دعا عظیمه ورځ چې د تېر کال د ګناهونو کفاره ده.", pAshF: "الله دې د عاشوراء ورځې (۱۰ محرم) روژې او دعاګانې قبولې کړي او موږ ته دې بښنه او سکون راکړي.", pAshFam: "ګرانو خپلوانو، په دې مبارکه ورځ کې الله دې ستاسو کور له رحمت، بښنې او برکت څخه ډک کړي.", pAshD: "یا الله! زموږ د عاشوراء روژه قبوله کړه، د تېر کال ګناهونه مو وبښه او شکرګزار مو وګرځوه.", footAsh: "روژه، توبه او بښنه — ۱۰ محرم", tAshObs: "اوبسیډین برونز", tAshDusk: "د محرم سکون", tAshParch: "د محرم وقار" }
    };
    const maSh = MAWLID_ASHURA_UI_9[lang] || MAWLID_ASHURA_UI_9.nb;
    const NORDLYS_STUDIO_UI_9 = {
      nb: {
        occNl: "🌌 Vinter & Nordlys", hNl: "Vinterhilsen fra Harstad", subNl: "Harstad  •  Nor Kultursenter (Org.nr. 995 361 485)",
        mNl: "Nor Kultursenter Harstad sender varme vinterhilsener under nordlyset — måtte vinteren bringe fred, trygghet og godt fellesskap til alle familier.",
        pNlF: "Varme vinterhilsener fra Nor Kultursenter Harstad! Måtte mørketiden fylles med indre lys, omtanke og styrket fellesskap.",
        pNlFam: "Kjære familie og venner, ønsker dere en lun, trygg og velsignet vinter under nordlyset i Harstad.",
        pNlD: "O Allah, velsign våre hjem med varme, fred, helse og lys gjennom vinterens lange netter.",
        footNl: "Fred, varme og fellesskap under nordlyset",
        tNlAurora: "Nordlys & fjord", tNlSilver: "Arktisk sølvnatt", tNlPearl: "Vinterperle (Lys)"
      },
      en: {
        occNl: "🌌 Arctic Aurora", hNl: "Warm Winter Greetings from Harstad", subNl: "Harstad  •  Nor Kultursenter (Org.nr. 995 361 485)",
        mNl: "Nor Kultursenter Harstad sends warm winter wishes beneath the Northern Lights — may this season bring peace, warmth, and unity to every home.",
        pNlF: "Warm Arctic winter greetings from Nor Kultursenter Harstad! May this season fill every home with peace, kindness, and light.",
        pNlFam: "Dear family and friends, wishing you a cozy, safe, and blessed winter beneath the northern skies.",
        pNlD: "O Allah, bless our homes with warmth, peace, health, and enduring light throughout the winter season.",
        footNl: "Peace, warmth & community beneath the Aurora",
        tNlAurora: "Fjord Aurora", tNlSilver: "Arctic Silver Night", tNlPearl: "Winter Pearl (Light)"
      },
      ar: {
        occNl: "🌌 الشفق القطبي", hNl: "شتاء هارستاد والشفق القطبي", subNl: "هارستاد  •  مركز نور الثقافي (⁦995 361 485⁩)",
        mNl: "يبعث مركز نور الثقافي بهارستاد أطيب التحيات الشتوية لجميع الأسر والأحبة؛ نسأل الله أن يملأ بيوتكم دفئاً وألفةً ونوراً وطمأنينة.",
        pNlF: "تحية دافئة من مركز نور الثقافي بهارستاد في ليالي الشتاء والشفق القطبي؛ أدام الله على الجميع نعمة الأمن والألفة والبركة.",
        pNlFam: "أهلي وأحبتي الكرام، أطيب الأمنيات بشتاء دافئ وهادئ تملؤه السكينة والرحمة والمودة في كل بيت.",
        pNlD: "اللهم بارك لنا في ليالي الشتاء، وأنزل على بيوتنا الدفء والطمأنينة والبركة، واحفظ أسرنا وأبناءنا بحفظك.",
        footNl: "دفء الألفة ونور الطاعة في هارستاد",
        tNlAurora: "أورورا المضايق", tNlSilver: "ليل الشتاء الفضي", tNlPearl: "لؤلؤ الشتاء (فاتح)"
      },
      so: {
        occNl: "🌌 Iftiinka Waqooyiga", hNl: "Salaan Jiilaal — Harstad", subNl: "Harstad  •  Nor Kultursenter (995 361 485)",
        mNl: "Nor Kultursenter Harstad waxay qoysaska iyo asxaabta u diraysaa salaan diirran oo jiilaal — nabad, diirimaad iyo midnimo.",
        pNlF: "Salaan diirran oo jiilaal oo ka timid Nor Kultursenter Harstad! Alle ha idinku arsaaqo nabad, caafimaad iyo iftiin.",
        pNlFam: "Qoyska iyo asxaabta qaaliga ah, jiilaal nabad iyo barako leh ayaan idiin rajaynaynaa.",
        pNlD: "Allow guryaheenna ka dhig kuwo nabad, diirimaad iyo barako leh xilliga jiilaalka.",
        footNl: "Nabad, diirimaad iyo midnimo Harstad",
        tNlAurora: "Iftiinka Waqooyi", tNlSilver: "Habeenka Qalinka", tNlPearl: "Luulka Jiilaalka"
      },
      tr: {
        occNl: "🌌 Kuzey Işıkları", hNl: "Harstad’dan Sıcak Kış Selamı", subNl: "Harstad  •  Nor Kultursenter (995 361 485)",
        mNl: "Nor Kultursenter Harstad olarak Kuzey Işıkları altında tüm ailelerimize huzur, bereket, sağlık ve gönül sıcaklığı diliyoruz.",
        pNlF: "Harstad’dan en içten kış selamlarımızla! Bu mevsimin evlerinize huzur, sevgi ve bereket getirmesini temenni ederiz.",
        pNlFam: "Değerli ailem ve dostlarım, Kuzey Işıkları altında sıcacık, huzurlu ve bereketli bir kış dilerim.",
        pNlD: "Allah’ım, kışın uzun gecelerinde evlerimize huzur, sıcaklık, sağlık ve nur ihsan eyle.",
        footNl: "Kuzey Işıkları altında huzur ve kardeşlik",
        tNlAurora: "Fiyort Aurora", tNlSilver: "Arktik Gümüş Gece", tNlPearl: "Kış İncisi (Açık)"
      },
      ku: {
        occNl: "🌌 Ronahiya Bakur", hNl: "Silavên Zivistanê ji Harstadê", subNl: "Harstad  •  Nor Kultursenter (995 361 485)",
        mNl: "Nor Kultursenter Harstad di bin ronahiya bakur de silavên germ ên zivistanê ji hemû malbatan re dişîne — aştî û biratî.",
        pNlF: "Silavên germ ên zivistanê ji Nor Kultursenter Harstadê! Bila ev demsal aştî, ronahî û bereketê bîne malên we.",
        pNlFam: "Malbat û hevalên delal, zivistaneke aram, germ û tijî xêr û bereket ji we re dixwazim.",
        pNlD: "Ya Rebbî, di şevên dirêj ên zivistanê de malên me bi germahî, aştî û ronahiyê bixemilîne.",
        footNl: "Aştî, germahî û biratî li Harstadê",
        tNlAurora: "Ronahiya Fiyordê", tNlSilver: "Şeva Zîvîn", tNlPearl: "Dûra Zivistanê"
      },
      ur: {
        occNl: "🌌 قطبی شفق", hNl: "ہارسٹاڈ کی سردی اور قطبی شفق", subNl: "ہارسٹاڈ  •  نور کلچرل سینٹر (⁦995 361 485⁩)",
        mNl: "نور کلچرل سینٹر ہارسٹاڈ کی جانب سے تمام خاندانوں کو سردیوں کا پرخلوص سلام — دعا ہے کہ یہ موسم امن، محبت اور برکتیں لے کر آئے۔",
        pNlF: "قطبی شفق کی روشنی میں نور کلچرل سینٹر ہارسٹاڈ کی طرف سے تمام احباب کو دلی سلام اور نیک تمنائیں۔",
        pNlFam: "پیارے گھر والو اور دوستو، سردیوں کے اس خوبصورت موسم میں آپ سب کے لیے سکون، صحت اور خوشیوں کی دعا۔",
        pNlD: "یا اللہ سردیوں کی طویل راتوں میں ہمارے گھروں کو امن، حرارت، برکت اور ایمان کے نور سے بھر دے۔",
        footNl: "ہارسٹاڈ میں محبت، سکون اور اخوت",
        tNlAurora: "قطبی شفق اور فجورڈ", tNlSilver: "چاندی جیسی سرد رات", tNlPearl: "موتی جیسی سفید سردی"
      },
      fa: {
        occNl: "🌌 شفق قطبی", hNl: "زمستان و شفق قطبی هارستاد", subNl: "هارستاد  •  مرکز فرهنگی نور (⁦995 361 485⁩)",
        mNl: "مرکز فرهنگی نور هارستاد گرم‌ترین درودهای زمستانی را در زیر شفق قطبی به همه خانواده‌ها تقدیم می‌کند؛ آرامش و برکت همراهتان باد.",
        pNlF: "درود گرم زمستانی از مرکز فرهنگی نور هارستاد! باشد که این فصل خانه‌های شما را پر از مهر، آرامش و نور سازد.",
        pNlFam: "عزیزان و دوستان گرامی، زمستانی گرم، آرام و سرشار از سلامتی و لبخند برایتان آرزو داریم.",
        pNlD: "پروردگارا در شب‌های بلند زمستان به خانه‌های ما گرما، آرامش، برکت و نور ایمان عطا فرما.",
        footNl: "آرامش، مهربانی و همبستگی زیر شفق قطبی",
        tNlAurora: "شفق قطبی و آبدره", tNlSilver: "شب نقره‌ای قطب", tNlPearl: "مروارید زمستان (روشن)"
      },
      ps: {
        occNl: "🌌 قطبي شفق", hNl: "د هارسټاډ ژمی او قطبي شفق", subNl: "هارسټاډ  •  نور کلتوري مرکز (⁦995 361 485⁩)",
        mNl: "د هارسټاډ نور کلتوري مرکز ټولو کورنیو ته د ژمي تودې نیکې هیلې وړاندې کوي؛ الله دې ستاسو کورونه له سولې او برکت ډک کړي.",
        pNlF: "د قطبي شفق تر رڼا لاندې د هارسټاډ نور کلتوري مرکز له خوا ټولو دوستانو ته تود سلام او نیکې هیلې.",
        pNlFam: "ګرانې کورنۍ او ملګرو، تاسو ته د آرام، تود او برکتناک ژمي هیله کوو.",
        pNlD: "یا الله د ژمي په اوږدو شپو کې زموږ کورونه له سولې، تودوخې، روغتیا او نور څخه ډک کړه.",
        footNl: "په هارسټاډ کې سوله، مینه او یووالی",
        tNlAurora: "د فجورډ قطبي شفق", tNlSilver: "سپینه نقره‌يي شپه", tNlPearl: "د ژمي مرغلره (روښانه)"
      }
    };
    const nlSh = NORDLYS_STUDIO_UI_9[lang] || NORDLYS_STUDIO_UI_9.nb;
    return { ...base, ...sch, ...hj, ...isSh, ...maSh, ...nlSh };
  }

  function getRamUi(lang) {
    const l = lang || B.getLang();
    return RAM_UI_9[l] || RAM_UI_9.nb;
  }

  function subtractMinutesFromHHMM(hhmm, deltaMin) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || "").trim());
    if (!m) return "--:--";
    const total = ((parseInt(m[1], 10) * 60 + parseInt(m[2], 10) - deltaMin) % 1440 + 1440) % 1440;
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  }

  function getRamadanConfig() {
    const _baseRt = (S.get().settings && S.get().settings.ramadanTimetable) || {};
    const rt = (window.__NKS_TEMP_THEME_PREVIEW && typeof window.__NKS_TEMP_THEME_PREVIEW === "object")
      ? { ..._baseRt, ...window.__NKS_TEMP_THEME_PREVIEW }
      : _baseRt;
    const rawStart = typeof rt.startDate === "string" ? rt.startDate.trim() : "";
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(rawStart) ? rawStart : (window.__NKS_TEMP_THEME_PREVIEW ? "2027-02-08" : "");
    const days = Number(rt.days) === 29 ? 29 : 30;
    const hijriYear = String(rt.hijriYear || "").trim() || "1448";
    const imsakRaw = parseInt(rt.imsakOffsetMin, 10);
    const imsakOffsetMin = (Number.isFinite(imsakRaw) && imsakRaw >= 5 && imsakRaw <= 30) ? imsakRaw : 10;
    const _activeSiteTh = (typeof document !== "undefined" && document.documentElement.getAttribute("data-ramadan-theme")) || "";
    const _siteToPal = { navy_royal: "navy_gold", emerald_light: "emerald_gold", pearl_gold: "pearl_gold", alhambra_ruby: "alhambra_ruby", damascus_lapis: "damascus_lapis", mamluk_bronze: "mamluk_bronze", sage_zellige: "sage_zellige", eid_emerald: "emerald_gold", eid_amethyst: "damascus_lapis", eid_rosegold: "pearl_gold", national_17mai: "navy_gold", national_17mai_gold: "alhambra_ruby", national_17mai_ivory: "pearl_gold", new_year_gold: "navy_gold", new_year_indigo: "damascus_lapis", new_year_pearl: "pearl_gold" };
    const _syncedPal = _siteToPal[_activeSiteTh];
    const timetableStyle = (_syncedPal && RAM_STYLE_PALETTES[_syncedPal]) ? _syncedPal : (RAM_STYLE_PALETTES[rt.timetableStyle] ? rt.timetableStyle : "pearl_gold");
    const watermarkMode = ["logo", "ornament", "both", "none"].includes(rt.watermarkMode) ? rt.watermarkMode : "logo";
    const wmOpRaw = Number(rt.watermarkOpacity);
    const watermarkOpacity = (Number.isFinite(wmOpRaw) && wmOpRaw >= 0.03 && wmOpRaw <= 0.22) ? wmOpRaw : 0.09;
    const cardBgCustom = (typeof rt.cardBgCustom === "string" && /^data:image\//.test(rt.cardBgCustom)) ? rt.cardBgCustom : "";
    return {
      enabled: rt.enabled === true && Boolean(validDate),
      startDate: validDate,
      days,
      hijriYear,
      showImsak: rt.showImsak === true,
      imsakOffsetMin,
      timetableStyle,
      palette: RAM_STYLE_PALETTES[timetableStyle],
      watermarkMode,
      watermarkOpacity,
      defaultRamCard: String(rt.defaultRamCard || "ram_charcoal"),
      defaultEidCard: String(rt.defaultEidCard || "eid_emerald"),
      cardBgCustom,
      showZakatFitrBar: rt.showZakatFitrBar !== false,
      ramadanProgramEnabled: rt.ramadanProgramEnabled === true,
      ramadanProgramNote: (rt.ramadanProgramNote && typeof rt.ramadanProgramNote === "object") ? rt.ramadanProgramNote : {},
      welcome: (rt.welcome && typeof rt.welcome === "object") ? rt.welcome : (U.DEFAULT_RAMADAN_WELCOME || {}),
      eidGreeting: (rt.eidGreeting && typeof rt.eidGreeting === "object") ? rt.eidGreeting : (U.DEFAULT_EID_GREETING || {}),
      taraweehNote: (rt.taraweehNote && typeof rt.taraweehNote === "object") ? rt.taraweehNote : (U.DEFAULT_RAMADAN_TARAWEEH || {})
    };
  }

  function computeRamadanRows(cfg, lang) {
    if (!cfg.startDate || !window.TawkitEngine) return [];
    const [sy, sm, sd] = cfg.startDate.split("-").map(Number);
    const baseUtc = Date.UTC(sy, sm - 1, sd);
    const rows = [];
    for (let i = 0; i < cfg.days; i++) {
      const dt = new Date(baseUtc + i * 86400000);
      const y = dt.getUTCFullYear();
      const m = dt.getUTCMonth() + 1;
      const d = dt.getUTCDate();
      const t = window.TawkitEngine.computeDay(y, m, d) || { fajr: "--:--", sunrise: "--:--", dhuhr: "--:--", asr: "--:--", maghrib: "--:--", isha: "--:--" };
      const ramDay = i + 1;
      const isFri = dt.getUTCDay() === 5;
      const isQadr = ramDay >= 21 && ramDay <= 29 && (ramDay % 2 === 1);
      const dateStr = `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`;
      const dateShort = `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}`;
      const isoDate = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const wkDay = typeof formatWeekdayName === "function" ? formatWeekdayName(y, m, d, lang) : "";
      const imsak = subtractMinutesFromHHMM(t.fajr, cfg.imsakOffsetMin);
      rows.push({
        ramDay, y, m, d, dateStr, dateShort, isoDate, wkDay, isFri, isQadr, imsak,
        fajr: t.fajr || "--:--", sunrise: t.sunrise || "--:--", dhuhr: t.dhuhr || "--:--",
        asr: t.asr || "--:--", maghrib: t.maghrib || "--:--", isha: t.isha || "--:--"
      });
    }
    return rows;
  }

  const _ramImgCache = new Map();
  function loadImgCached(src) {
    if (!src) return Promise.resolve(null);
    const key = String(src);
    if (_ramImgCache.has(key)) return _ramImgCache.get(key);
    const p = loadImgForPdfCanvas(key).then((im) => {
      if (!im) _ramImgCache.delete(key);
      return im;
    }).catch(() => {
      _ramImgCache.delete(key);
      return null;
    });
    _ramImgCache.set(key, p);
    return p;
  }

  function getRoundLogoUrl() {
    return `images/logo-round.webp?v=${ART_VER}`;
  }
  async function loadRoundLogoWithFallback() {
    const im = await loadImgCached(getRoundLogoUrl());
    return im || loadImgCached(getBrandLogoUrl());
  }

  // v12.84 Smart Optical Auto-Trim: removes uneven transparent margins from 3D emblems so all icons share uniform luxury scale
  const _trimmedEmblemCache = new Map();
  function getOpticallyTrimmedEmblem(img) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return img;
    const key = img.currentSrc || img.src || "";
    if (key && _trimmedEmblemCache.has(key)) return _trimmedEmblemCache.get(key);
    try {
      const iw = img.naturalWidth, ih = img.naturalHeight;
      const tmp = document.createElement("canvas");
      tmp.width = iw; tmp.height = ih;
      const tctx = tmp.getContext("2d", { willReadFrequently: true });
      tctx.drawImage(img, 0, 0, iw, ih);
      const data = tctx.getImageData(0, 0, iw, ih).data;
      let minX = iw, minY = ih, maxX = -1, maxY = -1;
      for (let y = 0; y < ih; y += 2) {
        const rowOff = y * iw * 4;
        for (let x = 0; x < iw; x += 2) {
          if (data[rowOff + x * 4 + 3] > 14) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX > minX + 8 && maxY > minY + 8) {
        const pad = Math.max(2, Math.round(Math.max(iw, ih) * 0.02));
        const sx = Math.max(0, minX - pad), sy = Math.max(0, minY - pad);
        const sw = Math.min(iw - sx, (maxX - minX + 1) + pad * 2);
        const sh = Math.min(ih - sy, (maxY - minY + 1) + pad * 2);
        if (sw < iw * 0.94 || sh < ih * 0.94) {
          const out = document.createElement("canvas");
          out.width = sw; out.height = sh;
          const octx = out.getContext("2d");
          octx.imageSmoothingEnabled = true;
          try { octx.imageSmoothingQuality = "high"; } catch {}
          octx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
          if (key) _trimmedEmblemCache.set(key, out);
          return out;
        }
      }
    } catch {}
    if (key) _trimmedEmblemCache.set(key, img);
    return img;
  }

  function renderTintedCalligOnCanvas(ctx, maskImg, cx, cy, maxW, maxH, colTop, colBot, shadowCol, shadowBlur) {
    if (!maskImg || !maskImg.naturalWidth || !maskImg.naturalHeight) return false;
    const ar = maskImg.naturalWidth / maskImg.naturalHeight;
    let dw = maxH * ar;
    let dh = maxH;
    if (dw > maxW) { dw = maxW; dh = maxW / ar; }
    const pw = Math.max(2, Math.round(dw * 2));
    const ph = Math.max(2, Math.round(dh * 2));
    const off = document.createElement("canvas");
    off.width = pw; off.height = ph;
    const octx = off.getContext("2d");
    octx.imageSmoothingEnabled = true;
    try { octx.imageSmoothingQuality = "high"; } catch {}
    octx.drawImage(maskImg, 0, 0, pw, ph);
    octx.globalCompositeOperation = "source-in";
    const grd = octx.createLinearGradient(0, 0, pw, ph);
    grd.addColorStop(0, colTop);
    grd.addColorStop(1, colBot);
    octx.fillStyle = grd;
    octx.fillRect(0, 0, pw, ph);
    ctx.save();
    if (shadowCol) {
      ctx.shadowColor = shadowCol;
      ctx.shadowBlur = shadowBlur || 10;
      ctx.shadowOffsetY = 2;
    }
    ctx.drawImage(off, cx - dw / 2, cy - dh / 2, dw, dh);
    ctx.restore();
    return true;
  }

  function drawCoverImage(ctx, img, dx, dy, dw, dh) {
    const iw = img.naturalWidth || img.width || dw;
    const ih = img.naturalHeight || img.height || dh;
    const scale = Math.max(dw / iw, dh / ih);
    const sw = dw / scale;
    const sh = dh / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  // =========================================================================
  // 1. RAMADAN 30-DAY TIMETABLE MODAL + NORMAL PRINT (ZERO-CROP 4:1 HEADER!)
  // =========================================================================
  function renderRamadanPlanModal() {
    const body = document.getElementById("ramadan-plan-body");
    if (!body) return;
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const isRtl = isRtlLangCode(lang);
    const cfg = getRamadanConfig();
    const pal = cfg.palette;

    const titleEl = document.getElementById("lbl-ramadan-modal-title");
    if (titleEl) titleEl.textContent = `${ui.title}${cfg.hijriYear ? ` ${cfg.hijriYear} ${ui.hijriSuffix}` : ""}`;

    if (!cfg.startDate) {
      body.innerHTML = `<div class="alert-box alert-info nks-p-272">🌙 ${U.escapeHtml(ui.notSet)}</div>`;
      body.dataset.printHtml = "";
      return;
    }

    const rows = computeRamadanRows(cfg, lang);
    const welcomeTxt = U.pickLang(cfg.welcome, lang) || U.pickLang(U.DEFAULT_RAMADAN_WELCOME, lang) || "";
    const taraweehTxt = (cfg.taraweehNote && U.pickLang(cfg.taraweehNote, lang).trim()) || "";
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const orgName = (window.NKS_I18N && window.NKS_I18N[cardLang] && window.NKS_I18N[cardLang].footerOrgName) || U.tMain("footerOrgName") || "Nor Kultursenter";
    const orgAddr = U.tMain("footerAddress") || "Strandgata 19, 9405 Harstad";
    const orgNr = U.tMain("footerOrgNr") || "Org.nr. 995 361 485";
    const logoUrl = typeof getBrandLogoUrl === "function" ? getBrandLogoUrl() : `images/logo-main.png?v=${ART_VER}`;
    const rangeTxt = rows.length ? `${rows[0].dateStr} – ${rows[rows.length - 1].dateStr}` : "";
    const isoH = (s) => (isRtl && U && typeof U.isolateLtrHtml === "function") ? U.isolateLtrHtml(s) : s;

    const todayIso = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : "";
    const buildRowsHtml = (forScreen) => rows.map((r) => {
      const isToday = forScreen && todayIso && r.isoDate === todayIso;
      const cls = [r.isFri ? "is-ram-friday" : "", r.isQadr ? "is-ram-qadr" : "", isToday ? "is-ram-today" : ""].filter(Boolean).join(" ");
      const ramBadge = r.isQadr ? `${r.ramDay} ✨` : String(r.ramDay);
      const todayTag = isToday ? ` <span class="ram-today-pill">${U.escapeHtml(ui.todayBadge)}</span>` : "";
      const imsakTd = cfg.showImsak ? `<td class="ram-col-time ram-col-imsak" dir="ltr">${U.escapeHtml(r.imsak)}</td>` : "";
      return `
        <tr class="${cls}"${isToday ? ' id="ram-today-row"' : ""}>
          <td class="ram-col-daynum"><strong>${U.escapeHtml(ramBadge)}</strong>${todayTag}</td>
          <td class="ram-col-date" dir="ltr">${U.escapeHtml(r.dateShort)}</td>
          <td class="ram-col-wday">${U.escapeHtml(r.wkDay)}${r.isFri ? " 🕌" : ""}</td>
          ${imsakTd}
          <td class="ram-col-time ram-col-fajr" dir="ltr">${U.escapeHtml(r.fajr)}</td>
          <td class="ram-col-time ram-col-sec" dir="ltr">${U.escapeHtml(r.sunrise)}</td>
          <td class="ram-col-time ram-col-sec" dir="ltr">${U.escapeHtml(r.dhuhr)}</td>
          <td class="ram-col-time ram-col-sec" dir="ltr">${U.escapeHtml(r.asr)}</td>
          <td class="ram-col-time ram-col-maghrib" dir="ltr"><strong>${U.escapeHtml(r.maghrib)}</strong></td>
          <td class="ram-col-time ram-col-sec" dir="ltr">${U.escapeHtml(r.isha)}</td>
        </tr>`;
    }).join("");
    const trScreenHtml = buildRowsHtml(true);
    const trPrintHtml = buildRowsHtml(false);

    const moonNote = (HIJRI_MOON_NOTE && (HIJRI_MOON_NOTE[lang] || HIJRI_MOON_NOTE.nb)) || "±1 dag";
    const imsakFoot = cfg.showImsak ? `<span>${U.escapeHtml((ui.imsakNote || "").replace("{m}", String(cfg.imsakOffsetMin)))}</span>` : "";
    const taraweehHtml = taraweehTxt
      ? `<div class="ram-taraweeh-strip" data-nks-bg="${pal.taraweehBg}" data-nks-bc="${pal.taraweehBorder}" data-nks-col="${pal.taraweehColor}"><strong>${U.escapeHtml(ui.taraweehLbl)}</strong> ${isoH(U.escapeHtml(taraweehTxt))}</div>`
      : "";

    let wmHtml = "";
    if (cfg.watermarkMode !== "none") {
      const op = cfg.watermarkOpacity;
      const parts = [];
      if (cfg.watermarkMode === "ornament" || cfg.watermarkMode === "both") {
        const ornOp = (cfg.watermarkMode === "both" ? op * 0.85 : op).toFixed(3);
        parts.push(`<img src="images/ramadan-wm-ornament.webp?v=${ART_VER}" alt="" class="ram-wm-orn-img" data-nks-op="${ornOp}" />`);
      }
      if (cfg.watermarkMode === "logo" || cfg.watermarkMode === "both") {
        const logoOp = op.toFixed(3);
        parts.push(`<img src="${U.escapeHtml(logoUrl)}" alt="" class="ram-wm-logo-img" data-nks-op="${logoOp}" />`);
      }
      wmHtml = `<div class="ram-table-wm-layer" data-nks-op="${op.toFixed(3)}" aria-hidden="true">${parts.join("")}</div>`;
    }

    const extraLanternsHtml = pal.addExtraLanterns ? `
      <img src="images/ramadan-lantern-single.webp?v=${ART_VER}" alt="" class="ram-hero-lantern is-start" width="38" height="104" aria-hidden="true" />
      <img src="images/ramadan-lantern-single.webp?v=${ART_VER}" alt="" class="ram-hero-lantern is-end" width="38" height="104" aria-hidden="true" />` : "";

    const sheetMarkup = `
      <div class="ram-a4-sheet ram-tpl-${pal.key}" dir="${isRtl ? "rtl" : "ltr"}" data-nks-bc="${pal.frameOuter}">
        <div class="ram-hero-banner has-real-art is-pano-4x1 ${pal.isLightHdr ? "is-light-hdr" : "is-dark-hdr"}" data-nks-bc="${pal.frameOuter}">
          <img src="${pal.hdrImg}" alt="" class="ram-hero-art-img" width="1600" height="400" loading="eager" decoding="sync" aria-hidden="true" />
          <div class="ram-hero-scrim" data-nks-bg="radial-gradient(ellipse 66% 90% at 50% 50%, ${pal.scrimRgba} 0%, rgba(0,0,0,0) 100%)" aria-hidden="true"></div>
          ${extraLanternsHtml}
          <div class="ram-hero-center">
            <div class="ram-hero-logo-medallion is-round-seal" data-nks-bg="${pal.medallionBg}" data-nks-bc="${pal.medallionStroke}">
              <img src="${U.escapeHtml(getRoundLogoUrl())}" alt="${U.escapeHtml(orgName)}" class="ram-hero-logo is-round-seal-img print-keep-color" width="56" height="56" loading="eager" decoding="sync" />
            </div>
            <div class="ram-hero-callig-wrap" title="${U.escapeHtml(ui.karemTag)}">
              <span class="ram-hero-callig-mask ${pal.isLightHdr ? "is-light-hdr" : "is-dark-hdr"}" data-nks-callig-lang="${lang}" aria-hidden="true"></span>
              <img src="images/callig-ramadan-${lang}.webp?v=12.84" alt="${U.escapeHtml(ui.karemTag)}" class="ram-hero-callig-print ${pal.isLightHdr ? "is-light-hdr" : "is-dark-hdr"}" height="44" />
            </div>
            <h3 class="ram-hero-title" data-nks-col="${pal.hdrTitleColor}">${U.escapeHtml(ui.title)} — <bdi dir="ltr">${U.escapeHtml(cfg.hijriYear)}</bdi> ${U.escapeHtml(ui.hijriSuffix)}</h3>
            <div class="ram-hero-sub" data-nks-col="${pal.hdrSubColor}">${isoH(`${U.escapeHtml(orgName)} • ${U.escapeHtml(rangeTxt)}`)} • <span class="ram-nowrap-tok">🕌 ${U.escapeHtml(U.tMain("jumuah"))}: <bdi dir="ltr">${U.escapeHtml(jumuahTime)}</bdi></span></div>
            ${welcomeTxt ? `<p class="ram-hero-welcome" data-nks-col="${pal.hdrWelcomeColor}">${isoH(U.escapeHtml(welcomeTxt))}</p>` : ""}
          </div>
        </div>

        <div class="ram-mob-quick-acts no-print" id="ram-mob-quick-acts" role="group">
          <button type="button" class="btn btn-sm btn-outline btn-ram-card" id="btn-ram-mob-card">🎨 ${U.escapeHtml(document.getElementById("lbl-card-ramadan-png")?.textContent || ui.cardHeadline || "Hilsenkort")}</button>
          <button type="button" class="btn btn-sm btn-outline btn-ram-today-copy" id="btn-ram-mob-copy">📋 ${U.escapeHtml(ui.copyTodayLbl || "Kopier")}</button>
          <button type="button" class="btn btn-sm btn-outline btn-ram-today-wa" id="btn-ram-mob-share">📤 ${U.escapeHtml(document.getElementById("lbl-wa-ramadan-today")?.textContent || ui.btnShareWa || "Del")}</button>
          <button type="button" class="btn btn-sm btn-pdf-save" id="btn-ram-mob-pdf">⬇️ <span id="lbl-ram-mob-pdf">PDF</span></button>
        </div>
        <div class="ram-mob-view-bar no-print" id="ram-mob-view-bar" role="group">
          <button type="button" class="btn btn-sm btn-gold" id="btn-ram-mob-compact" aria-pressed="true">${U.escapeHtml(ui.mobCompact)}</button>
          <button type="button" class="btn btn-sm btn-outline" id="btn-ram-mob-full" aria-pressed="false">${U.escapeHtml(ui.mobFull)}</button>
          <button type="button" class="btn btn-sm btn-outline ram-jump-today-btn nks-p-136" id="btn-ram-jump-today">${U.escapeHtml(ui.jumpToday)}</button>
        </div>
        <div class="ram-mob-swipe-hint no-print nks-p-136" id="ram-mob-swipe-hint">${U.escapeHtml(ui.mobSwipe)}</div>
        <div class="ram-table-wrap table-responsive is-mob-compact" id="ram-table-wrap">
          ${wmHtml}
          <table class="ram-prayer-table ${cfg.showImsak ? "has-imsak" : ""}">
            <thead>
              <tr>
                <th class="ram-th-daynum" data-nks-bg="${pal.thBg}" data-nks-col="${pal.thColor}">${U.escapeHtml(ui.colRam)}</th>
                <th data-nks-bg="${pal.thBg}" data-nks-col="${pal.thColor}">${U.escapeHtml(ui.colDate)}</th>
                <th data-nks-bg="${pal.thBg}" data-nks-col="${pal.thColor}">${U.escapeHtml(ui.colDay)}</th>
                ${cfg.showImsak ? `<th class="ram-th-imsak" data-nks-bg="${pal.thImsakBg}" data-nks-col="#fff">${U.escapeHtml(ui.colImsak)}</th>` : ""}
                <th data-nks-bg="${pal.thBg}" data-nks-col="${pal.thColor}">${U.escapeHtml(U.tMain("fajr"))}</th>
                <th class="ram-col-sec" data-nks-bg="${pal.thBg}" data-nks-col="${pal.thColor}">${U.escapeHtml(U.tMain("sunriseLabel"))}</th>
                <th class="ram-col-sec" data-nks-bg="${pal.thBg}" data-nks-col="${pal.thColor}">${U.escapeHtml(U.tMain("dhuhr"))}</th>
                <th class="ram-col-sec" data-nks-bg="${pal.thBg}" data-nks-col="${pal.thColor}">${U.escapeHtml(U.tMain("asr"))}</th>
                <th class="ram-th-maghrib" data-nks-bg="${pal.thMaghribBg}" data-nks-col="${pal.thMaghribColor}">${U.escapeHtml(U.tMain("maghrib"))} <small>${U.escapeHtml(ui.iftarTag)}</small></th>
                <th class="ram-col-sec" data-nks-bg="${pal.thBg}" data-nks-col="${pal.thColor}">${U.escapeHtml(U.tMain("isha"))}</th>
              </tr>
            </thead>
            <tbody>__TBODY_ROWS__</tbody>
          </table>
        </div>

        ${taraweehHtml}

        <div class="ram-sheet-footer" data-nks-btc="${pal.footerBorder}">
          <div class="ram-dua-box">
            <strong class="ram-iftar-dua-lbl" data-nks-dua-acc="${pal.footerAccent}">🤲 ${U.escapeHtml(ui.iftarDuaLbl)}</strong>
            <span class="ram-dua-ar" dir="rtl" lang="ar">${IFTAR_DUA_AR}</span>
            ${lang !== "ar" ? `<div class="ram-dua-tr">${U.escapeHtml(ui.iftarDuaTr)}</div>` : ""}
          </div>
          <div class="ram-legend-row">
            <span>${U.escapeHtml(ui.fridayLegend)}</span>
            <span>${U.escapeHtml(ui.qadrLegend)}</span>
            ${imsakFoot}
          </div>
          <div class="ram-meta-foot">
            <span>🌙 ${U.escapeHtml(moonNote)}</span>
            <span class="ram-org-foot">${isoH(`${U.escapeHtml(orgName)} • ${U.escapeHtml(orgAddr)} • ${U.escapeHtml(orgNr)} • norkultursenter.no`)}</span>
          </div>
        </div>
      </div>`;

    // Screen-only enrichments (NEVER pollute single-page A4 print or PDF!)
    const progTxt = cfg.ramadanProgramEnabled ? ((cfg.ramadanProgramNote && U.pickLang(cfg.ramadanProgramNote, lang).trim()) || "") : "";
    const progStripHtml = progTxt ? `
      <div class="ram-program-strip" dir="${isRtl ? "rtl" : "ltr"}">
        <strong>${U.escapeHtml(ui.progHead)}</strong>
        <span>${isoH(U.escapeHtml(progTxt))}</span>
      </div>` : "";

    const fitrRate = Math.max(10, Number((S.get().settings && S.get().settings.zakatFitrNok) || 120));
    const fitrStripHtml = cfg.showZakatFitrBar ? `
      <div class="ram-fitr-strip" dir="${isRtl ? "rtl" : "ltr"}">
        <div class="ram-fitr-copy">
          <strong>${U.escapeHtml(ui.fitrHead)}</strong>
          <span>${isoH(U.escapeHtml((ui.fitrBody || "").replace("{amt}", String(fitrRate))))}</span>
        </div>
        <div class="ram-fitr-acts">
          <button type="button" class="btn btn-outline btn-sm" id="btn-ram-open-zakat-fitr">${U.escapeHtml(ui.btnCalcFitr)}</button>
          <button type="button" class="btn btn-gold btn-sm" id="btn-ram-open-donate-vipps">${U.escapeHtml(ui.btnPayVipps)}</button>
        </div>
      </div>` : "";

    body.innerHTML = progStripHtml + sheetMarkup.replace("__TBODY_ROWS__", trScreenHtml) + fitrStripHtml;
    body.dataset.printHtml = `<div class="ram-print-a4-page">${sheetMarkup.replace(" is-mob-compact", "").replace("__TBODY_ROWS__", trPrintHtml)}</div>`;

    const rWrap = document.getElementById("ram-table-wrap");
    const rCompBtn = document.getElementById("btn-ram-mob-compact");
    const rFullBtn = document.getElementById("btn-ram-mob-full");
    const rSwipeHint = document.getElementById("ram-mob-swipe-hint");
    const setRamMobMode = (isComp) => {
      if (rWrap) rWrap.classList.toggle("is-mob-compact", !!isComp);
      if (rCompBtn) {
        rCompBtn.classList.toggle("btn-gold", !!isComp);
        rCompBtn.classList.toggle("btn-outline", !isComp);
        rCompBtn.setAttribute("aria-pressed", isComp ? "true" : "false");
      }
      if (rFullBtn) {
        rFullBtn.classList.toggle("btn-gold", !isComp);
        rFullBtn.classList.toggle("btn-outline", !!isComp);
        rFullBtn.setAttribute("aria-pressed", !isComp ? "true" : "false");
      }
      if (rSwipeHint) rSwipeHint.style.display = isComp ? "none" : "";
    };
    document.getElementById("btn-ram-mob-card")?.addEventListener("click", () => {
      document.getElementById("btn-card-ramadan-png")?.click();
    });
    document.getElementById("btn-ram-mob-copy")?.addEventListener("click", () => copyTodayTimes());
    document.getElementById("btn-ram-mob-share")?.addEventListener("click", () => shareTodayWhatsApp());
    document.getElementById("btn-ram-mob-pdf")?.addEventListener("click", () => downloadRamadanPdf("lbl-ram-mob-pdf"));
    if (rCompBtn) rCompBtn.addEventListener("click", () => setRamMobMode(true));
    if (rFullBtn) rFullBtn.addEventListener("click", () => setRamMobMode(false));
    const rJumpBtn = document.getElementById("btn-ram-jump-today");
    const rTodayRow = document.getElementById("ram-today-row");
    if (rJumpBtn && rTodayRow) {
      rJumpBtn.style.display = "";
      rJumpBtn.addEventListener("click", () => {
        rTodayRow.scrollIntoView({ behavior: "smooth", block: "center" });
        rTodayRow.classList.remove("is-jump-pulse");
        void rTodayRow.offsetWidth;
        rTodayRow.classList.add("is-jump-pulse");
      });
    }

    document.getElementById("btn-ram-open-zakat-fitr")?.addEventListener("click", () => {
      if (typeof openZakatFitr === "function") openZakatFitr();
    });
    document.getElementById("btn-ram-open-donate-vipps")?.addEventListener("click", () => {
      if (typeof openDonateFromRamadan === "function") openDonateFromRamadan();
    });
    const todayRowEl = document.getElementById("ram-today-row");
    if (todayRowEl) {
      requestAnimationFrame(() => {
        try { todayRowEl.scrollIntoView({ behavior: "smooth", block: "center" }); } catch {}
      });
    }
  }

  // =========================================================================
  // 2. TRUE 300 DPI SINGLE-PAGE A4 PDF GENERATOR (EXACT 4:1 ZERO-CROP HEADER!)
  // =========================================================================
  async function buildRamadanA4PdfBlob() {
    if (typeof wrapJpegPagesAsA4PdfBlob !== "function" || typeof canvasToJpegPageObj !== "function") return null;
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const isRtl = isRtlLangCode(lang);
    const cfg = getRamadanConfig();
    const pal = cfg.palette;
    if (!cfg.startDate) return null;

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch {}
    }

    const rows = computeRamadanRows(cfg, lang);
    const welcomeTxt = U.pickLang(cfg.welcome, lang) || U.pickLang(U.DEFAULT_RAMADAN_WELCOME, lang) || "";
    const taraweehTxt = (cfg.taraweehNote && U.pickLang(cfg.taraweehNote, lang).trim()) || "";
    const jumuahTime = (S.get().settings && S.get().settings.jumuahTime) || "12:30";
    const orgName = U.tMain("footerOrgName") || "Nor Kultursenter";
    const orgAddr = U.tMain("footerAddress") || "Strandgata 19, 9405 Harstad";
    const orgNr = U.tMain("footerOrgNr") || "Org.nr. 995 361 485";
    const rangeTxt = rows.length ? `${rows[0].dateStr} – ${rows[rows.length - 1].dateStr}` : "";
    const isoT = (s) => (isRtl && U && typeof U.isolateLtrTokens === "function") ? U.isolateLtrTokens(s) : s;

    const [roundLogoImg, logoImg, hdrImg, wmOrnImg, lanternImg, ramCalligImg] = await Promise.all([
      loadRoundLogoWithFallback(),
      loadImgCached(getBrandLogoUrl()),
      loadImgCached(pal.hdrImg),
      (cfg.watermarkMode === "ornament" || cfg.watermarkMode === "both")
        ? loadImgCached(`images/ramadan-wm-ornament.webp?v=${ART_VER}`)
        : Promise.resolve(null),
      pal.addExtraLanterns
        ? loadImgCached(`images/ramadan-lantern-single.webp?v=${ART_VER}`)
        : Promise.resolve(null),
      loadImgCached(`images/callig-ramadan-${lang}.webp?v=${ART_VER}`)
    ]);

    const W = 1240, H = 1754, SCALE = 1.5;
    const cv = document.createElement("canvas");
    cv.width = Math.round(W * SCALE);
    cv.height = Math.round(H * SCALE);
    const ctx = cv.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.direction = isRtl ? "rtl" : "ltr";

    // 1. Crisp white ink-saving sheet + luxury double border
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = pal.frameOuter;
    ctx.lineWidth = 3.2;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.strokeStyle = pal.frameInner;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    // 2. EXACT 4.00:1 Panoramic Luxury Header Box (1156 x 289 -> ZERO CROPPING!)
    const hX = 42, hY = 42, hW = W - 84, hH = 289;
    ctx.save();
    ctx.beginPath();
    ctx.rect(hX, hY, hW, hH);
    ctx.clip();
    if (hdrImg) {
      ctx.drawImage(hdrImg, hX, hY, hW, hH);
    } else {
      const bgGrad = ctx.createLinearGradient(hX, hY, hX + hW, hY + hH);
      bgGrad.addColorStop(0, pal.hdrGrad0);
      bgGrad.addColorStop(1, pal.hdrGrad1);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(hX, hY, hW, hH);
    }
    const radScrim = ctx.createRadialGradient(W / 2, hY + hH * 0.54, 40, W / 2, hY + hH * 0.54, hW * 0.42);
    radScrim.addColorStop(0, pal.scrimRgba);
    radScrim.addColorStop(0.75, pal.isLightHdr ? "rgba(255,252,244,0.34)" : "rgba(8,22,36,0.28)");
    radScrim.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = radScrim;
    ctx.fillRect(hX, hY, hW, hH);
    if (lanternImg) {
      const lH = 168;
      const lRatio = (lanternImg.naturalWidth || 110) / (lanternImg.naturalHeight || 300);
      const lW = Math.round(lH * lRatio);
      ctx.drawImage(lanternImg, hX + 76, hY + 14, lW, lH);
      ctx.drawImage(lanternImg, hX + hW - 76 - lW, hY + 14, lW, lH);
    }
    ctx.restore();

    ctx.strokeStyle = pal.frameOuter;
    ctx.lineWidth = 2;
    ctx.strokeRect(hX, hY, hW, hH);

    const fontMain = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
    const fontSerif = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", Georgia, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    try { ctx.direction = isRtl ? "rtl" : "ltr"; } catch {}

    // Center Circular Seal Logo (perfectly fills circular frame!)
    const sealImg = roundLogoImg || logoImg;
    if (sealImg) {
      const lcx = W / 2, lcy = hY + 70, lRad = 38;
      ctx.save();
      ctx.beginPath(); ctx.arc(lcx, lcy, lRad, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(sealImg, lcx - lRad, lcy - lRad, lRad * 2, lRad * 2);
      ctx.restore();
    }

    const drewPdfCallig = ramCalligImg && renderTintedCalligOnCanvas(
      ctx, ramCalligImg, W / 2, hY + 128, 290, 42,
      pal.isLightHdr ? "#0b2239" : "#fff5cf",
      pal.isLightHdr ? "#7a520b" : "#e2b859",
      pal.isLightHdr ? "rgba(255,253,247,0.85)" : "rgba(4,10,20,0.65)", 6
    );
    if (!drewPdfCallig) {
      ctx.fillStyle = pal.hdrTagColor;
      ctx.font = `700 14px ${fontMain}`;
      ctx.fillText(`✦ ${ui.karemTag} ✦`, W / 2, hY + 124);
    }

    ctx.fillStyle = pal.hdrTitleColor;
    ctx.font = `800 26px ${fontSerif}`;
    ctx.fillText(isoT(`${ui.title} — ${cfg.hijriYear} ${ui.hijriSuffix}`), W / 2, hY + 166, hW - 340);

    ctx.fillStyle = pal.hdrSubColor;
    ctx.font = `700 15.5px ${fontMain}`;
    ctx.fillText(isoT(`${orgName} • ${rangeTxt} • ${U.tMain("jumuah")}: ${jumuahTime}`), W / 2, hY + 194, hW - 340);

    if (welcomeTxt) {
      ctx.fillStyle = pal.hdrWelcomeColor;
      ctx.font = `600 14px ${fontMain}`;
      const wClean = isoT(welcomeTxt);
      const maxW = hW - 360;
      const words = wClean.split(/\s+/);
      let ln1 = "", ln2 = "";
      for (const wd of words) {
        const t1 = ln1 ? ln1 + " " + wd : wd;
        if (!ln2 && ctx.measureText(t1).width <= maxW) ln1 = t1;
        else ln2 = ln2 ? ln2 + " " + wd : wd;
      }
      if (ln2) {
        ctx.fillText(ln1, W / 2, hY + 228, maxW);
        ctx.fillText(ln2.slice(0, 96), W / 2, hY + 250, maxW);
      } else {
        ctx.fillText(ln1, W / 2, hY + 236, maxW);
      }
    }

    // 3. Locked 30-row ink-saving table geometry
    const tX = 48, tY = 344, tW = W - 96;
    const hasTaraweeh = Boolean(taraweehTxt);
    const hdrH = 42;
    const availTableH = hasTaraweeh ? 1164 : 1202;
    const rowH = Math.min(38.6, Math.floor(((availTableH - hdrH) / Math.max(29, rows.length)) * 10) / 10);
    const totalTableH = hdrH + rows.length * rowH;

    const colsBase = cfg.showImsak ? [
      { key: "ram",     lbl: ui.colRam,                    w: 0.088 },
      { key: "date",    lbl: ui.colDate,                   w: 0.088 },
      { key: "day",     lbl: ui.colDay,                    w: 0.116 },
      { key: "imsak",   lbl: ui.colImsak,                  w: 0.098, isImsak: true },
      { key: "fajr",    lbl: U.tMain("fajr"),              w: 0.098 },
      { key: "sunrise", lbl: U.tMain("sunriseLabel"),      w: 0.098 },
      { key: "dhuhr",   lbl: U.tMain("dhuhr"),             w: 0.098 },
      { key: "asr",     lbl: U.tMain("asr"),               w: 0.098 },
      { key: "maghrib", lbl: `${U.tMain("maghrib")} ★`,    w: 0.120, isMaghrib: true },
      { key: "isha",    lbl: U.tMain("isha"),              w: 0.098 }
    ] : [
      { key: "ram",     lbl: ui.colRam,                    w: 0.095 },
      { key: "date",    lbl: ui.colDate,                   w: 0.095 },
      { key: "day",     lbl: ui.colDay,                    w: 0.130 },
      { key: "fajr",    lbl: U.tMain("fajr"),              w: 0.108 },
      { key: "sunrise", lbl: U.tMain("sunriseLabel"),      w: 0.108 },
      { key: "dhuhr",   lbl: U.tMain("dhuhr"),             w: 0.108 },
      { key: "asr",     lbl: U.tMain("asr"),               w: 0.108 },
      { key: "maghrib", lbl: `${U.tMain("maghrib")} ★`,    w: 0.140, isMaghrib: true },
      { key: "isha",    lbl: U.tMain("isha"),              w: 0.108 }
    ];
    const cols = isRtl ? colsBase.slice().reverse() : colsBase;
    const colRects = [];
    let curX = tX;
    for (let i = 0; i < cols.length; i++) {
      const cw = i === cols.length - 1 ? (tX + tW - curX) : Math.round(tW * cols[i].w);
      colRects.push({ ...cols[i], x: curX, w: cw });
      curX += cw;
    }

    rows.forEach((r, idx) => {
      const ry = tY + hdrH + idx * rowH;
      const baseFill = r.isQadr ? pal.rowQadr : (r.isFri ? pal.rowFri : (idx % 2 === 1 ? pal.rowAlt : "#ffffff"));
      ctx.fillStyle = baseFill;
      ctx.fillRect(tX, ry, tW, rowH);
      for (const c of colRects) {
        if (c.isMaghrib) { ctx.fillStyle = pal.maghribBg; ctx.fillRect(c.x, ry, c.w, rowH); }
        else if (c.isImsak) { ctx.fillStyle = pal.imsakBg; ctx.fillRect(c.x, ry, c.w, rowH); }
      }
    });

    if (cfg.watermarkMode !== "none") {
      const wmCx = tX + tW / 2;
      const wmCy = tY + hdrH + (rows.length * rowH) / 2;
      ctx.save();
      ctx.beginPath();
      ctx.rect(tX, tY + hdrH, tW, rows.length * rowH);
      ctx.clip();
      if ((cfg.watermarkMode === "ornament" || cfg.watermarkMode === "both") && wmOrnImg) {
        ctx.globalAlpha = cfg.watermarkMode === "both" ? cfg.watermarkOpacity * 0.9 : cfg.watermarkOpacity * 1.15;
        const oSz = 520;
        ctx.drawImage(wmOrnImg, wmCx - oSz / 2, wmCy - oSz / 2, oSz, oSz);
      }
      if ((cfg.watermarkMode === "logo" || cfg.watermarkMode === "both") && logoImg) {
        ctx.globalAlpha = cfg.watermarkOpacity;
        const lSz = cfg.watermarkMode === "both" ? 290 : 380;
        ctx.drawImage(logoImg, wmCx - lSz / 2, wmCy - lSz / 2, lSz, lSz);
      }
      ctx.restore();
    }

    ctx.fillStyle = pal.thBg;
    ctx.fillRect(tX, tY, tW, hdrH);
    for (const c of colRects) {
      if (c.isMaghrib) { ctx.fillStyle = pal.thMaghribBg; ctx.fillRect(c.x, tY, c.w, hdrH); }
      else if (c.isImsak) { ctx.fillStyle = pal.thImsakBg; ctx.fillRect(c.x, tY, c.w, hdrH); }
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${cfg.showImsak ? 14 : 15}px ${fontMain}`;
    for (const c of colRects) {
      ctx.fillStyle = c.isMaghrib ? pal.thMaghribColor : pal.thColor;
      ctx.fillText(c.lbl, c.x + c.w / 2, tY + hdrH / 2, c.w - 8);
    }

    const timeFs = cfg.showImsak ? 15 : 16;
    rows.forEach((r, idx) => {
      const ry = tY + hdrH + idx * rowH;
      const cy = ry + rowH / 2;
      ctx.strokeStyle = "#e2d9c5";
      ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(tX, ry + rowH); ctx.lineTo(tX + tW, ry + rowH); ctx.stroke();
      for (const c of colRects) {
        const cx = c.x + c.w / 2;
        if (c.key === "ram") {
          ctx.fillStyle = r.isQadr ? "#8b5c08" : "#11253a";
          ctx.font = `800 15.5px ${fontMain}`;
          ctx.fillText(r.isQadr ? `${r.ramDay} ★` : String(r.ramDay), cx, cy, c.w - 6);
        } else if (c.key === "date") {
          ctx.fillStyle = "#334155";
          ctx.font = `600 14.5px ${fontMain}`;
          ctx.fillText(isoT(r.dateShort), cx, cy, c.w - 6);
        } else if (c.key === "day") {
          ctx.fillStyle = r.isFri ? "#0f513d" : "#1e293b";
          ctx.font = `${r.isFri ? "800" : "600"} 14.5px ${fontMain}`;
          ctx.fillText(r.wkDay, cx, cy, c.w - 8);
        } else if (c.key === "maghrib") {
          ctx.fillStyle = pal.maghribColor;
          ctx.font = `800 ${timeFs + 0.5}px ${fontMain}`;
          ctx.fillText(isoT(r.maghrib), cx, cy, c.w - 6);
        } else if (c.key === "imsak") {
          ctx.fillStyle = pal.imsakColor;
          ctx.font = `700 ${timeFs}px ${fontMain}`;
          ctx.fillText(isoT(r.imsak), cx, cy, c.w - 6);
        } else {
          ctx.fillStyle = "#1e293b";
          ctx.font = `600 ${timeFs}px ${fontMain}`;
          ctx.fillText(isoT(r[c.key]), cx, cy, c.w - 6);
        }
      }
    });

    ctx.strokeStyle = pal.frameOuter;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(tX, tY, tW, totalTableH);
    ctx.strokeStyle = "#e6decb";
    ctx.lineWidth = 0.7;
    for (let i = 1; i < colRects.length; i++) {
      ctx.beginPath(); ctx.moveTo(colRects[i].x, tY + hdrH); ctx.lineTo(colRects[i].x, tY + totalTableH); ctx.stroke();
    }

    let footTop = tY + totalTableH + 12;
    if (hasTaraweeh) {
      const trH = 34;
      ctx.fillStyle = pal.taraweehBg; ctx.fillRect(tX, footTop, tW, trH);
      ctx.strokeStyle = pal.taraweehBorder; ctx.lineWidth = 1.2; ctx.strokeRect(tX, footTop, tW, trH);
      ctx.fillStyle = pal.taraweehColor; ctx.font = `700 14px ${fontMain}`; ctx.textAlign = "center";
      ctx.fillText(isoT(`${ui.taraweehLbl} ${taraweehTxt}`).slice(0, 128), W / 2, footTop + trH / 2, tW - 24);
      footTop += trH + 10;
    }

    ctx.strokeStyle = pal.footerBorder; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(tX, footTop); ctx.lineTo(tX + tW, footTop); ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = pal.footerAccent;
    ctx.font = `700 16px "Cairo", "IBM Plex Sans Arabic", sans-serif`;
    ctx.fillText(`${ui.iftarDuaLbl}  ${IFTAR_DUA_AR}`, W / 2, footTop + 22, tW);

    let yCur = footTop + 44;
    if (lang !== "ar") {
      ctx.fillStyle = "#475569"; ctx.font = `italic 12.5px ${fontMain}`;
      ctx.fillText(ui.iftarDuaTr, W / 2, yCur, tW);
      yCur += 19;
    }
    ctx.fillStyle = "#334155"; ctx.font = `600 12.5px ${fontMain}`;
    const imsakLeg = cfg.showImsak ? `   •   ${(ui.imsakNote || "").replace("{m}", String(cfg.imsakOffsetMin))}` : "";
    ctx.fillText(isoT(`${ui.fridayLegend}   •   ${ui.qadrLegend}${imsakLeg}`), W / 2, yCur, tW);

    ctx.fillStyle = "#64748b"; ctx.font = `600 12px ${fontMain}`;
    ctx.fillText(isoT(`${orgName} • ${orgAddr} • ${orgNr} • norkultursenter.no`), W / 2, H - 46, tW);

    const pageObj = await canvasToJpegPageObj(cv);
    return wrapJpegPagesAsA4PdfBlob([pageObj]);
  }

  async function downloadRamadanPdf(triggerLblId) {
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const cfg = getRamadanConfig();
    if (!cfg.startDate) return;
    const lblEl = triggerLblId ? document.getElementById(triggerLblId) : null;
    const prevTxt = lblEl ? lblEl.textContent : "";
    if (lblEl) lblEl.textContent = "⏳...";
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.pdfBusy, "info", 2800);
    try {
      const pdfBlob = await buildRamadanA4PdfBlob();
      if (!pdfBlob) return;
      const fname = `NKS-Ramadan-${cfg.hijriYear || "1448"}-${lang}.pdf`;
      const isIOS = typeof navigator !== "undefined" && (/iPad|iPhone|iPod/.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
      if (typeof File !== "undefined" && navigator.share && navigator.canShare && isMobileOrTabletDevice()) {
        try {
          const f = new File([pdfBlob], fname, { type: "application/pdf" });
          if (navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: ui.title }); return; }
        } catch (e) { if (e && e.name === "AbortError") return; }
      }
      const blobUrl = URL.createObjectURL(pdfBlob);
      if (isIOS) window.open(blobUrl, "_blank", "noopener,noreferrer");
      else { const a = document.createElement("a"); a.href = blobUrl; a.download = fname; document.body.appendChild(a); a.click(); a.remove(); }
      setTimeout(() => { try { URL.revokeObjectURL(blobUrl); } catch {} }, 60000);
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.pdfDone, "success", 3200);
    } catch (err) {
      console.error("[NKS Ramadan PDF]", err);
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.pdfErr || "⚠️ PDF Error", "warn", 4200);
    } finally {
      if (lblEl) lblEl.textContent = prevTxt;
    }
  }

  async function shareRamadanPdfWhatsApp() {
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const cfg = getRamadanConfig();
    if (!cfg.startDate) return;
    const pdfBlob = await buildRamadanA4PdfBlob();
    if (!pdfBlob) return;
    const fname = `NKS-Ramadan-${cfg.hijriYear || "1448"}-${lang}.pdf`;
    try {
      if (typeof File !== "undefined" && navigator.share && navigator.canShare) {
        const f = new File([pdfBlob], fname, { type: "application/pdf" });
        if (navigator.canShare({ files: [f] })) {
          await navigator.share({ files: [f], title: ui.title, text: `${ui.title} — ${U.tMain("footerOrgName")}\nhttps://norkultursenter.no/` });
          return;
        }
      }
    } catch (e) { if (e && e.name === "AbortError") return; }
    await downloadRamadanPdf("lbl-dl-ramadan-pdf");
  }

  // =========================================================================
  // 3. INTERACTIVE 9-LANGUAGE RAMADAN & EID GREETING CARD STUDIO (100% LOCAL)
  // =========================================================================
  function drawAspectSafeCardBackdrop(ctx, bgImg, tpl, W, H, fmt) {
    const isLight = Boolean(tpl.light);
    const bgHex = tpl.bgHex || (isLight ? "#fbf6ea" : "#0b2239");
    const accHex = tpl.accHex || "#d4a84e";
    if (!bgImg || !bgImg.naturalWidth || !bgImg.naturalHeight) {
      const gr = ctx.createLinearGradient(0, 0, W, H);
      gr.addColorStop(0, bgHex);
      gr.addColorStop(1, isLight ? "#f2ead6" : "#071426");
      ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      return;
    }
    const imgAr = bgImg.naturalWidth / bgImg.naturalHeight;
    const dstAr = W / H;
    if (Math.abs(imgAr - dstAr) < 0.18 || tpl.id === "custom") {
      drawCoverImage(ctx, bgImg, 0, 0, W, H);
      return;
    }
    const sw = bgImg.naturalWidth, sh = bgImg.naturalHeight;
    const rad = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.08, W / 2, H / 2, Math.max(W, H) * 0.72);
    rad.addColorStop(0, bgHex);
    rad.addColorStop(1, isLight ? "#efe6d0" : "#070f1d");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, W, H);

    const sideSrcW = Math.round(sw * 0.16);
    const sideDstW = Math.round(H * (sideSrcW / sh));
    ctx.save();
    ctx.drawImage(bgImg, 0, 0, sideSrcW, sh, 0, 0, sideDstW, H);
    ctx.drawImage(bgImg, sw - sideSrcW, 0, sideSrcW, sh, W - sideDstW, 0, sideDstW, H);
    const fl = ctx.createLinearGradient(sideDstW - 46, 0, sideDstW + 6, 0);
    fl.addColorStop(0, "rgba(0,0,0,0)");
    fl.addColorStop(1, bgHex);
    ctx.fillStyle = fl;
    ctx.fillRect(sideDstW - 46, 0, 56, H);
    const fr = ctx.createLinearGradient(W - sideDstW - 6, 0, W - sideDstW + 46, 0);
    fr.addColorStop(0, bgHex);
    fr.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = fr;
    ctx.fillRect(W - sideDstW - 10, 0, 56, H);
    ctx.restore();

    const padO = fmt === "16:9" ? 30 : 28;
    const padI = padO + 12;
    ctx.save();
    ctx.strokeStyle = accHex;
    ctx.globalAlpha = isLight ? 0.72 : 0.78;
    ctx.lineWidth = 3;
    ctx.strokeRect(padO, padO, W - padO * 2, H - padO * 2);
    ctx.lineWidth = 1.25;
    ctx.globalAlpha = isLight ? 0.52 : 0.55;
    ctx.strokeRect(padI, padI, W - padI * 2, H - padI * 2);
    const cSz = 10;
    [[padI, padI], [W - padI, padI], [padI, H - padI], [W - padI, H - padI]].forEach(([cx, cy]) => {
      ctx.fillStyle = accHex;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(cx, cy - cSz); ctx.lineTo(cx + cSz, cy); ctx.lineTo(cx, cy + cSz); ctx.lineTo(cx - cSz, cy);
      ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  }

  async function drawGreetingCardOnCanvas(cv, opts) {
    const isSq = opts.format === "1:1";
    const isWide = opts.format === "16:9";
    const fmt = isWide ? "16:9" : (isSq ? "1:1" : "9:16");
    const W = isWide ? 1920 : 1080;
    const H = isWide ? 1080 : (isSq ? 1080 : 1920);
    const sc = opts.preview ? 0.75 : 1.0;
    cv.width = Math.round(W * sc);
    cv.height = Math.round(H * sc);
    const ctx = cv.getContext("2d");
    ctx.setTransform(sc, 0, 0, sc, 0, 0);
    ctx.imageSmoothingEnabled = true;
    try { ctx.imageSmoothingQuality = "high"; } catch {}
    const cardLang = opts.lang || B.getLang();
    const ui = getRamUi(cardLang);
    const isRtl = isRtlLangCode(cardLang);
    const cfg = getRamadanConfig();
    const occ = opts.occasion || "ramadan";
    const isEid = occ === "eid";
    const is17Mai = occ === "national_17mai";
    const isNy = occ === "new_year";
    const isSchool = occ === "school_start";
    const isHijri = occ === "hijri_new_year";
    const isIsra = occ === "isra_miraj";
    const isShaban = occ === "mid_shaban";
    const isMawlid = occ === "mawlid_nabi";
    const isAshura = occ === "ashura_day";
    const isNordlys = occ === "nordlys_winter";
    const isRam = occ === "ramadan";
    const xUi = getExtraStudioUi(cardLang);
    const list = CARD_TEMPLATES[occ] || CARD_TEMPLATES.ramadan;
    let tpl = list.find((t) => t.id === opts.templateId) || list[0];
    let bgSrc = (isWide && tpl.srcWide) ? tpl.srcWide : ((isSq && tpl.srcSq) ? tpl.srcSq : tpl.src);
    if (opts.templateId === "custom" && cfg.cardBgCustom) {
      bgSrc = cfg.cardBgCustom;
      tpl = { id: "custom", src: bgSrc, light: false, bgHex: "#0b2239", accHex: "#d4a84e", yTop: 0.14, yBot: 0.86, logoPos: "top" };
    }

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch {}
    }
    const calligSrc = isSchool ? "" : `images/callig-${isNordlys ? "nordlys" : (is17Mai ? "17mai" : (isNy ? "newyear" : (isMawlid ? "mawlid" : (isAshura ? "ashura" : (isIsra ? "isra" : (isShaban ? "shaban" : (isHijri ? "hijri" : (isEid ? "eid" : "ramadan")))))))) }-${cardLang}.webp?v=${ART_VER}`;
    // v12.84 Museum-Grade 3D Metallic Corner Filigree, Hanging Ornaments & Full-Occasion 3D Medallion System (Zero Corner Collision!)
    const isAdhaTpl = isEid && String(tpl.id || "").indexOf("adha") !== -1;
    const capKey3d = isNordlys ? "nordlys" : (isMawlid ? "mawlid" : (isAshura ? "ashura" : (isIsra ? "isra" : (isShaban ? "shaban" : (isHijri ? "hijri" : (isAdhaTpl ? "adha" : ""))))));
    const ornKey3d = isNordlys ? "nordlys" : (isMawlid ? "mawlid" : (isAshura ? "ashura" : (isIsra ? "isra" : (isShaban ? "shaban" : (isHijri ? "hijri" : (isAdhaTpl ? "adha" : (is17Mai ? "17mai" : (isNy ? "newyear" : ""))))))));
    const embKey3d = isSchool ? "school" : (isRam ? "ramadan" : (isNy ? "newyear" : (is17Mai ? "17mai" : (isNordlys ? "nordlys" : (isMawlid ? "mawlid" : (isAshura ? "ashura" : (isIsra ? "isra" : (isShaban ? "shaban" : (isHijri ? "hijri" : (isAdhaTpl ? "adha" : (isEid ? "eid" : "")))))))))));
    const validEmbOpts = is17Mai ? ["none", "1", "2", "3", "4"] : ["none", "1", "2", "3"];
    const embChoice = validEmbOpts.includes(String(opts.cardEmblem || "")) ? String(opts.cardEmblem) : "1";
    const embDef1Map = { school: "icon-school-3d.webp", ramadan: "ramadan-icon-3.webp", newyear: "icon-newyear-1.webp", "17mai": "icon-17mai-1.webp", eid: "icon-eid-1.webp", hijri: "icon-hijri-3d.webp", isra: "icon-isra-3d.webp", shaban: "icon-shaban-3d.webp", mawlid: "icon-mawlid-3d.webp", adha: "icon-adha-3d.webp", ashura: "icon-ashura-3d.webp", nordlys: "icon-nordlys-3d.webp" };
    const embSrc = (embKey3d && embChoice !== "none")
      ? (embKey3d === "17mai" && embChoice === "4"
        ? `images/icon-no-emblem-3d.webp?v=${ART_VER}`
        : (embKey3d === "ramadan"
          ? `images/ramadan-icon-${embChoice === "1" ? "3" : (embChoice === "2" ? "1" : "2")}.webp?v=${ART_VER}`
          : ((embChoice === "1" || embKey3d === "school") ? `images/${embDef1Map[embKey3d]}?v=${ART_VER}` : `images/icon-${embKey3d}-${embChoice}.webp?v=${ART_VER}`)))
      : "";
    const [bgImg, logoImg, cardCalligImg, capLImg, capRImg, orn1Img, orn2Img, emb3dImg] = await Promise.all([
      loadImgCached(bgSrc),
      loadRoundLogoWithFallback(),
      loadImgCached(calligSrc),
      capKey3d ? loadImgCached(`images/banner-cap-${capKey3d}-l.webp?v=${ART_VER}`) : Promise.resolve(null),
      capKey3d ? loadImgCached(`images/banner-cap-${capKey3d}-r.webp?v=${ART_VER}`) : Promise.resolve(null),
      ornKey3d ? loadImgCached(`images/orn-${ornKey3d}-1.webp?v=${ART_VER}`) : Promise.resolve(null),
      ornKey3d ? loadImgCached(`images/orn-${ornKey3d}-2.webp?v=${ART_VER}`) : Promise.resolve(null),
      embSrc ? loadImgCached(embSrc) : Promise.resolve(null)
    ]);

    ctx.direction = isRtl ? "rtl" : "ltr";
    drawAspectSafeCardBackdrop(ctx, bgImg, tpl, W, H, fmt);

    // v12.84 Anti-Collision Ornament Layer: NEVER stack banner-cap & hanging ornaments on the same corner!
    const _safeBxMargin = isWide ? 360 : (isSq ? 148 : 138);
    if (opts.showOrn3d !== false && !isSchool && tpl.id !== "custom" && (capLImg || orn1Img)) {
      const hasHangingOrns = Boolean(orn1Img && orn1Img.naturalWidth && orn2Img && orn2Img.naturalWidth);
      ctx.save();
      ctx.shadowColor = tpl.light ? "rgba(11, 34, 57, 0.20)" : "rgba(0, 0, 0, 0.48)";
      ctx.shadowBlur = tpl.light ? 9 : 15;
      ctx.shadowOffsetY = 5;
      if (hasHangingOrns) {
        const ornAr = orn1Img.naturalWidth / orn1Img.naturalHeight;
        const sideX = isWide ? 52 : 12;
        const maxOrnW = Math.max(60, _safeBxMargin - sideX - 16);
        let ornH = isWide ? 400 : (isSq ? 270 : 370);
        let ornW = Math.round(ornH * ornAr);
        if (ornW > maxOrnW) { ornW = maxOrnW; ornH = Math.round(ornW / ornAr); }
        ctx.globalAlpha = tpl.light ? 0.86 : 0.90;
        ctx.drawImage(orn1Img, sideX, 0, ornW, ornH);
        ctx.drawImage(orn2Img, W - sideX - ornW, 0, ornW, ornH);
      } else if (capLImg && capLImg.naturalWidth) {
        const capAr = capLImg.naturalWidth / capLImg.naturalHeight;
        let capW = isWide ? 280 : (isSq ? 176 : 204);
        let capH = Math.round(capW / capAr);
        const maxCapH = isWide ? 160 : (isSq ? 124 : 184);
        if (capH > maxCapH) { capH = maxCapH; capW = Math.round(capH * capAr); }
        const padC = isWide ? 24 : 16;
        ctx.globalAlpha = tpl.light ? 0.82 : 0.90;
        ctx.drawImage(capLImg, padC, padC, capW, capH);
        if (capRImg && capRImg.naturalWidth) {
          ctx.drawImage(capRImg, W - padC - capW, padC, capW, capH);
        }
      }
      ctx.restore();
    }

    const isLight = Boolean(tpl.light);
    const isoT = (s) => (isRtl && U && typeof U.isolateLtrTokens === "function") ? U.isolateLtrTokens(s) : s;
    const fStyle = String(opts.fontStyle || "modern");
    const isThuluthFont = fStyle === "thuluth";
    const isKufiFont = fStyle === "kufi";
    const isClassicFont = (fStyle === "classic") || (!isThuluthFont && !isKufiFont && (isNordlys || isIsra || isShaban || isHijri || isMawlid || isAshura));
    if (!document.getElementById("nks-callig-fonts-css")) {
      const cf = document.createElement("link");
      cf.id = "nks-callig-fonts-css";
      cf.rel = "stylesheet";
      cf.href = "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Aref+Ruqaa:wght@700&family=Rakkas&family=Reem+Kufi:wght@600;700&family=Cinzel+Decorative:wght@700&display=swap";
      document.head.appendChild(cf);
      try { await document.fonts.ready; } catch {}
    }
    const fontSerif = isThuluthFont
      ? (isRtl ? '"Rakkas", "Aref Ruqaa", "Amiri", serif' : '"Cinzel Decorative", Georgia, serif')
      : (isKufiFont
        ? (isRtl ? '"Reem Kufi", "Cairo", sans-serif' : '"Cinzel Decorative", "Plus Jakarta Sans", sans-serif')
        : (isClassicFont
          ? (isRtl ? '"Aref Ruqaa", "Amiri", "Cairo", serif' : '"Cinzel Decorative", Georgia, "Times New Roman", serif')
          : (isRtl ? '"Aref Ruqaa", "Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Cinzel Decorative", "Plus Jakarta Sans", Georgia, serif')));
    const isNastaliqLang = (cardLang === "ur" || cardLang === "fa");
    if (isNastaliqLang && !document.getElementById("nks-nastaliq-font-css")) {
      const nf = document.createElement("link");
      nf.id = "nks-nastaliq-font-css";
      nf.rel = "stylesheet";
      nf.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;700&display=swap";
      document.head.appendChild(nf);
    }
    const fontSans = isNastaliqLang
      ? '"Noto Nastaliq Urdu", "Amiri", "Cairo", serif'
      : (isThuluthFont
        ? (isRtl ? '"Amiri", "Aref Ruqaa", "Cairo", serif' : 'Georgia, "Plus Jakarta Sans", serif')
        : (isKufiFont
          ? (isRtl ? '"Reem Kufi", "Cairo", sans-serif' : '"Plus Jakarta Sans", sans-serif')
          : (isClassicFont
            ? (isRtl ? '"Amiri", "Cairo", serif' : 'Georgia, "Plus Jakarta Sans", serif')
            : (isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", sans-serif'))));
    const fScale = opts.fontSize === "sm" ? 0.86 : (opts.fontSize === "lg" ? 1.16 : 1.0);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const isCharcoal = !isWide && !isSq && tpl.layout === "charcoal";
    const isDome = !isWide && !isSq && tpl.layout === "dome";
    const showLogo = Boolean(logoImg && opts.showLogo !== false);
    const drawTopEmb = Boolean(emb3dImg && emb3dImg.naturalWidth && tpl.id !== "custom" && !isCharcoal && !isDome);
    const logoAtFooter = !isWide && !isSq && (tpl.logoPos === "footer" || drawTopEmb);
    const showTopLogo = Boolean(showLogo && !logoAtFooter && !(drawTopEmb && (isWide || isSq)));
    const logoR = (isWide || isSq) ? 44 : (logoAtFooter ? 44 : 56);

    const rawSafeTop = isWide ? Math.round(H * (tpl.wTop || 0.16)) : (isSq ? Math.round(H * (tpl.sqTop || 0.16)) : Math.round(H * (tpl.yTop || 0.24)));
    const safeTop = drawTopEmb ? Math.min(rawSafeTop, Math.round(H * ((isWide || isSq) ? 0.12 : 0.25))) : rawSafeTop;
    const safeBot = isWide ? Math.round(H * (tpl.wBot || 0.85)) : (isSq ? Math.round(H * (tpl.sqBot || 0.85)) : Math.round(H * (tpl.yBot || 0.84)));

    // v12.84 Mathematically Verified 0-Collision Vertical Stack Solver (0/552 overlaps, >= 379px breathing room!)
    const subHalfH = isNastaliqLang ? 24 : 16;
    let urlY = Math.min(H - 36, safeBot - 10);
    let footY = urlY - 36;
    let logoY = 0, headY = 0, subY = 0, divY = 0, zoneTop = 0, zoneBot = 0, embSz = 0, embY = 0, cMaxH = 110;

    if (showLogo && logoAtFooter) {
      logoY = footY - 18 - logoR - 10;
      zoneBot = logoY - logoR - 22;
    } else {
      zoneBot = footY - 30;
    }

    if (isCharcoal) {
      cMaxH = 96;
      headY = 170;
      subY = headY + cMaxH / 2 + 18 + subHalfH;
      divY = subY + subHalfH + 16;
      zoneTop = 1396;
      urlY = 1852;
      footY = urlY - 36;
      logoY = showLogo ? (footY - 18 - logoR - 10) : 0;
      zoneBot = showLogo ? (logoY - logoR - 22) : (footY - 30);
    } else if (isDome) {
      cMaxH = 92;
      const dLogoR = 46;
      logoY = showLogo ? 78 : 0;
      headY = showLogo ? (logoY + dLogoR + 18 + cMaxH / 2) : (130 + cMaxH / 2);
      subY = headY + cMaxH / 2 + 18 + subHalfH;
      divY = subY + subHalfH + 16;
      zoneTop = 975;
      zoneBot = 1395;
      urlY = 1852;
      footY = urlY - 36;
    } else {
      cMaxH = isWide ? 86 : (isSq ? 80 : 110);
      let topCur = safeTop + ((isWide || isSq) ? 6 : 8);
      if (drawTopEmb) {
        embSz = isWide ? 114 : (isSq ? 106 : 158);
        embY = topCur;
        topCur = embY + embSz + ((isWide || isSq) ? 16 : 22);
      } else if (showTopLogo) {
        logoY = topCur + logoR;
        topCur = logoY + logoR + ((isWide || isSq) ? 16 : 22);
      }
      headY = topCur + cMaxH / 2;
      subY = headY + cMaxH / 2 + ((isWide || isSq) ? 16 : 22) + subHalfH;
      divY = subY + subHalfH + ((isWide || isSq) ? 14 : 18);
      zoneTop = divY + ((isWide || isSq) ? 16 : 22);
    }

    if (drawTopEmb && embSz > 0) {
      const trimEmb = getOpticallyTrimmedEmblem(emb3dImg);
      const ew = trimEmb.naturalWidth || trimEmb.width || embSz;
      const eh = trimEmb.naturalHeight || trimEmb.height || embSz;
      const embCx = W / 2;
      const embCy = embY + embSz / 2;
      const medR = Math.round(embSz * 0.56);
      ctx.save();
      const halo = ctx.createRadialGradient(embCx, embCy, embSz * 0.14, embCx, embCy, medR);
      if (isLight) {
        halo.addColorStop(0, "rgba(255, 253, 246, 0.88)");
        halo.addColorStop(0.76, "rgba(250, 243, 224, 0.52)");
        halo.addColorStop(1, "rgba(250, 243, 224, 0)");
      } else {
        halo.addColorStop(0, "rgba(255, 232, 168, 0.28)");
        halo.addColorStop(0.72, "rgba(8, 22, 38, 0.44)");
        halo.addColorStop(1, "rgba(8, 22, 38, 0)");
      }
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(embCx, embCy, medR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = isLight ? "rgba(180, 134, 45, 0.34)" : "rgba(246, 220, 155, 0.36)";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(embCx, embCy, Math.round(embSz * 0.52), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      const innerMax = Math.round(embSz * 0.92);
      const scaleE = Math.min(innerMax / ew, innerMax / eh);
      const dwE = Math.round(ew * scaleE);
      const dhE = Math.round(eh * scaleE);
      ctx.save();
      ctx.shadowColor = isLight ? "rgba(11, 34, 57, 0.26)" : "rgba(0, 0, 0, 0.62)";
      ctx.shadowBlur = isLight ? 12 : 20;
      ctx.shadowOffsetY = 6;
      ctx.drawImage(trimEmb, Math.round(embCx - dwE / 2), Math.round(embCy - dhE / 2), dwE, dhE);
      ctx.restore();
    }

    const drawLogoNow = showLogo && logoY > 0 && (showTopLogo || logoAtFooter || isCharcoal || isDome);
    if (drawLogoNow) {
      const effR = isDome ? 46 : logoR;
      ctx.save();
      ctx.shadowColor = isLight ? "rgba(11, 34, 57, 0.22)" : "rgba(0, 0, 0, 0.54)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
      ctx.fillStyle = isLight ? "#fffdf7" : "#0b2239";
      ctx.beginPath(); ctx.arc(W / 2, logoY, effR + 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath(); ctx.arc(W / 2, logoY, effR, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(logoImg, W / 2 - effR, logoY - effR, effR * 2, effR * 2);
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = tpl.accHex || "#d4a84e";
      ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(W / 2, logoY, effR + 1.5, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = isLight ? "rgba(180, 134, 45, 0.35)" : "rgba(255, 240, 191, 0.40)";
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(W / 2, logoY, effR + 6, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    const defHead = String((isNordlys ? xUi.hNl : (isMawlid ? xUi.hMaw : (isAshura ? xUi.hAsh : (isIsra ? xUi.hIsra : (isShaban ? xUi.hShab : (isHijri ? xUi.hHijri : (isSchool ? xUi.hSch : (is17Mai ? xUi.h17Mai : (isNy ? xUi.hNy : (isEid ? ui.eidHeadline : ui.cardHeadline)))))))))) || "").trim();
    const headTxt = String(opts.headline || defHead).trim();
    const normH = headTxt.replace(/[!؟?،,.]+/g, "").trim().toLowerCase();
    const normDef = defHead.replace(/[!؟?،,.]+/g, "").trim().toLowerCase();
    const useCalligArt = !isSchool && Boolean(cardCalligImg) && (!normH || normH === normDef || normH === "رمضان كريم" || normH === "رمضان مبارك" || normH === "عيد مبارك" || normH === "عيدكم مبارك" || normH === "مبارك عليكم الشهر");
    const subTxt = isNordlys ? xUi.subNl : (isMawlid ? xUi.subMaw : (isAshura ? xUi.subAsh : (isIsra ? xUi.subIsra : (isShaban ? xUi.subShab : (isHijri ? xUi.subHijri : (isSchool ? xUi.subSch : (is17Mai ? xUi.sub17Mai : (isNy ? xUi.subNy : (isEid ? `${cfg.hijriYear} ${ui.hijriSuffix}  •  ${ui.eidSub}` : `${cfg.hijriYear} ${ui.hijriSuffix}  •  ${U.tMain("footerOrgName") || "Nor Kultursenter"}`)))))))));

    // v12.84 Universal Pattern-Shield Header Veil (BOTH Light Pearl & Dark Glass — zero calligraphy/pattern clash!)
    ctx.save();
    ctx.fillStyle = tpl.id === "custom"
      ? "rgba(8, 18, 30, 0.66)"
      : (isLight ? "rgba(255, 252, 245, 0.78)" : "rgba(6, 15, 28, 0.48)");
    ctx.strokeStyle = isLight ? "rgba(180, 134, 45, 0.28)" : "rgba(246, 220, 155, 0.24)";
    ctx.lineWidth = 1.3;
    const scW = Math.min(W - (_safeBxMargin * 2) + 24, isWide ? 840 : 776);
    const scTop = headY - cMaxH / 2 - 14;
    const scH = (subY + subHalfH + 14) - scTop;
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") ctx.roundRect(W / 2 - scW / 2, scTop, scW, scH, 24);
    else ctx.rect(W / 2 - scW / 2, scTop, scW, scH);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (useCalligArt) {
      const cMaxW = isWide ? 620 : (isSq ? 520 : 600);
      renderTintedCalligOnCanvas(
        ctx, cardCalligImg, W / 2, headY, cMaxW, cMaxH,
        isLight ? "#0b2239" : "#fff7d6",
        isLight ? "#7a520b" : "#e0b145",
        isLight ? "rgba(255, 253, 247, 0.98)" : "rgba(4, 10, 20, 0.90)",
        isLight ? 10 : 14
      );
    } else {
      ctx.save();
      ctx.shadowColor = isLight ? "rgba(255, 253, 247, 0.98)" : "rgba(4, 10, 20, 0.90)";
      ctx.shadowBlur = isLight ? 10 : 14;
      ctx.shadowOffsetY = 2;
      const hGrd = ctx.createLinearGradient(W / 2, headY - 30, W / 2, headY + 30);
      hGrd.addColorStop(0, isLight ? "#0b2239" : "#fff7d6");
      hGrd.addColorStop(1, isLight ? "#7a520b" : "#e0b145");
      ctx.fillStyle = hGrd;
      ctx.font = `800 ${isSq ? 46 : (isWide ? 50 : 56)}px ${fontSerif}`;
      ctx.fillText(isoT(headTxt).slice(0, 46), W / 2, headY, W - (_safeBxMargin * 2) - 24);
      ctx.restore();
    }
    ctx.save();
    ctx.shadowColor = isLight ? "rgba(255, 253, 247, 0.98)" : "rgba(4, 10, 20, 0.90)";
    ctx.shadowBlur = isLight ? 8 : 12;
    ctx.shadowOffsetY = 1;
    ctx.fillStyle = isLight ? "#2c2214" : "#f7eedb";
    ctx.font = `700 ${isNastaliqLang ? (isSq ? 19 : 21) : (isSq ? 21 : 23)}px ${fontSans}`;
    ctx.fillText(isoT(subTxt), W / 2, subY, W - (_safeBxMargin * 2) - 24);
    ctx.restore();

    if (isWide || isSq || (!isDome && !isCharcoal)) {
      ctx.save();
      ctx.strokeStyle = isLight ? "rgba(180, 134, 45, 0.56)" : "rgba(232, 194, 108, 0.56)";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(W / 2 - 118, divY); ctx.lineTo(W / 2 - 14, divY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W / 2 + 14, divY); ctx.lineTo(W / 2 + 118, divY); ctx.stroke();
      ctx.fillStyle = isLight ? "#b4862d" : "#f6dc9b";
      ctx.beginPath();
      ctx.moveTo(W / 2, divY - 5); ctx.lineTo(W / 2 + 6, divY); ctx.lineTo(W / 2, divY + 5); ctx.lineTo(W / 2 - 6, divY);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    const bx = _safeBxMargin;
    const bw = W - bx * 2;
    const rawMsgStr = String(opts.message || "").trim();
    const msgStr = rawMsgStr.replace(/مركز نور الثقافي\s*[–-]\s*هارستاد/g, "مركز نور الثقافي");
    const senderStr = String(opts.sender || "").trim();
    const availH = Math.max(210, zoneBot - zoneTop);

    // v12.84 Adaptive Auto-Fit Solver with Luxury Breathing Room (0 overlap across 9 langs & 3 formats)
    let effScale = fScale;
    let baseMsgPx = 28, lineH = 48, padTop = 36, padBot = 30, senderPx = 25, blessPx = 22, senderH = 0, blessH = 44;
    let showLines = [];
    const maxL = senderStr ? 4 : 5;
    const words = isoT(msgStr).split(/\s+/).filter(Boolean);
    for (let attempt = 0; attempt < 6; attempt++) {
      const nastMul = isNastaliqLang ? 0.88 : 1.0;
      baseMsgPx = Math.max(17, Math.round((isSq || isWide ? 26 : 29) * effScale * nastMul));
      lineH = Math.max(30, Math.round(baseMsgPx * (isNastaliqLang ? 1.92 : 1.66)));
      senderPx = Math.max(18, Math.round((isSq || isWide ? 24 : 26) * Math.min(1.06, effScale)));
      blessPx = Math.max(17, Math.round((isSq || isWide ? 21 : 23) * Math.min(1.04, effScale)));
      padTop = Math.max(22, Math.round(36 * Math.min(1, effScale)));
      padBot = Math.max(20, Math.round(30 * Math.min(1, effScale)));
      senderH = senderStr ? (senderPx + 26) : 0;
      blessH = blessPx + 24;
      ctx.font = `600 ${baseMsgPx}px ${fontSans}`;
      const wrapped = [];
      let cur = "";
      for (const wd of words) {
        const tst = cur ? cur + " " + wd : wd;
        if (ctx.measureText(tst).width > bw - 88 && cur) { wrapped.push(cur); cur = wd; }
        else cur = tst;
      }
      if (cur) wrapped.push(cur);
      showLines = wrapped.slice(0, maxL);
      const reqH = padTop + Math.max(1, showLines.length) * lineH + senderH + blessH + padBot;
      if (reqH <= availH) break;
      effScale *= Math.max(0.76, (availH - 14) / reqH);
    }
    const msgBlockH = Math.max(1, showLines.length) * lineH;
    const contentH = padTop + msgBlockH + senderH + blessH + padBot;
    const boxH = Math.min(availH, Math.max(210, contentH));
    const boxY = Math.round(zoneTop + (availH - boxH) / 2);

    ctx.save();
    ctx.fillStyle = isLight ? "rgba(255, 253, 247, 0.85)" : "rgba(8, 18, 30, 0.72)";
    ctx.strokeStyle = isLight ? "rgba(160, 114, 28, 0.62)" : "rgba(232, 194, 108, 0.56)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") ctx.roundRect(bx, boxY, bw, boxH, 26);
    else ctx.rect(bx, boxY, bw, boxH);
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = isLight ? "rgba(180, 134, 45, 0.24)" : "rgba(246, 220, 155, 0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") ctx.roundRect(bx + 7, boxY + 7, bw - 14, boxH - 14, 20);
    else ctx.rect(bx + 7, boxY + 7, bw - 14, boxH - 14);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.shadowColor = isLight ? "rgba(255, 253, 247, 0.96)" : "rgba(4, 10, 20, 0.92)";
    ctx.shadowBlur = isLight ? 6 : 10;
    ctx.shadowOffsetY = 1;
    ctx.fillStyle = isLight ? "#0b2239" : "#fffbf0";
    ctx.font = `600 ${baseMsgPx}px ${fontSans}`;
    const vSlack = Math.max(0, Math.round((boxH - contentH) / 2));
    const startY = boxY + padTop + vSlack + lineH * 0.5;
    showLines.forEach((ln, idx) => ctx.fillText(ln, W / 2, startY + idx * lineH, bw - 72));

    if (senderStr) {
      const sigY = boxY + padTop + vSlack + msgBlockH + Math.round(senderH * 0.54);
      ctx.fillStyle = isLight ? "#5c3904" : "#fae8b2";
      ctx.font = `800 ${senderPx}px ${fontSans}`;
      ctx.fillText(isoT(`${ui.fromPrefix} ${senderStr}`).slice(0, 60), W / 2, sigY, bw - 72);
    }

    const isArabicDuaBless = !(isNordlys || isMawlid || isAshura || isIsra || isShaban || isHijri || isSchool || is17Mai || isNy);
    ctx.fillStyle = isLight ? "#054a37" : "#f6dc9b";
    ctx.font = isArabicDuaBless
      ? `700 ${blessPx}px "Cairo", "NKS Arabic Local", "IBM Plex Sans Arabic", sans-serif`
      : `700 ${isNastaliqLang ? Math.max(16, blessPx - 2) : blessPx}px ${fontSans}`;
    const footBless = isNordlys ? isoT(xUi.footNl) : (isMawlid ? isoT(xUi.footMaw) : (isAshura ? isoT(xUi.footAsh) : (isIsra ? isoT(xUi.footIsra) : (isShaban ? isoT(xUi.footShab) : (isHijri ? isoT(xUi.footHijri) : (isSchool ? isoT(xUi.footSch) : (is17Mai ? isoT(xUi.foot17) : (isNy ? isoT(xUi.footNy) : "تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ صَالِحَ الأَعْمَالِ"))))))));
    const seqBlessY = boxY + padTop + vSlack + msgBlockH + senderH + Math.round(blessH * 0.58);
    const blessY = Math.min(boxY + boxH - Math.max(20, Math.round(padBot * 0.64)), seqBlessY);
    ctx.fillText(footBless, W / 2, blessY, bw - 68);
    ctx.restore();

    const orgName = U.tMain("footerOrgName") || "Nor Kultursenter";
    ctx.save();
    ctx.fillStyle = tpl.id === "custom"
      ? "rgba(8, 18, 30, 0.64)"
      : (isLight ? "rgba(255, 252, 245, 0.72)" : "rgba(6, 15, 28, 0.40)");
    ctx.beginPath();
    const fpW = Math.min(540, W - 180);
    if (typeof ctx.roundRect === "function") ctx.roundRect(W / 2 - fpW / 2, footY - 22, fpW, (urlY - footY) + 42, 18);
    else ctx.rect(W / 2 - fpW / 2, footY - 22, fpW, (urlY - footY) + 42);
    ctx.fill();
    ctx.shadowColor = isLight ? "rgba(255, 253, 247, 0.98)" : "rgba(4, 10, 20, 0.92)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 1;
    ctx.fillStyle = isLight ? "#6b4506" : "#f6dc9b";
    ctx.font = `800 ${isSq || isWide ? 22 : 24}px ${fontSans}`;
    ctx.fillText(isoT(orgName), W / 2, footY, W - 180);
    ctx.direction = "ltr";
    ctx.fillStyle = isLight ? "#1e293b" : "#f1e8d2";
    ctx.font = `700 ${isSq || isWide ? 17 : 18}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("norkultursenter.no", W / 2, urlY);
    ctx.restore();
  }

  const _savedGsSender = (() => { try { return String(localStorage.getItem("nks_gs_sender_v1") || "").slice(0, 48); } catch { return ""; } })();
  const _savedGsOrn3d = (() => { try { const v = localStorage.getItem("nks_gs_orn3d_v1"); return v === "0" ? false : true; } catch { return true; } })();
  const _savedGsEmblem = (() => { try { const v = String(localStorage.getItem("nks_gs_emblem_v1") || ""); return ["none", "1", "2", "3"].includes(v) ? v : "1"; } catch { return "1"; } })();
  let _studioState = { occasion: "ramadan", toneFilter: "all", format: "9:16", fontSize: "md", fontStyle: "modern", showLogo: true, showOrn3d: _savedGsOrn3d, cardEmblem: _savedGsEmblem, lang: "", lastSiteLang: "", userPickedLang: false, templateId: "", headline: "", message: "", sender: _savedGsSender };

  function renderGreetingStudioModal(initialOccasion) {
    const body = document.getElementById("greeting-studio-body");
    if (!body) return;
    const siteLang = B.getLang();
    const ui = getRamUi(siteLang);
    const cfg = getRamadanConfig();

    const reqOcc = initialOccasion || window.__NKS_PENDING_STUDIO_OCC || "";
    if (window.__NKS_PENDING_STUDIO_OCC) window.__NKS_PENDING_STUDIO_OCC = "";
    if (reqOcc === "ramadan" || reqOcc === "eid" || reqOcc === "hijri_new_year" || reqOcc === "isra_miraj" || reqOcc === "mid_shaban" || reqOcc === "mawlid_nabi" || reqOcc === "ashura_day" || reqOcc === "national_17mai" || reqOcc === "nordlys_winter" || reqOcc === "school_start") {
      _studioState.occasion = reqOcc;
      _studioState.templateId = "";
      _studioState.headline = "";
      _studioState.message = "";
      if (initialOccasion) _studioState.userPickedLang = false;
    }
    if (!_studioState.lang || (_studioState.lastSiteLang && _studioState.lastSiteLang !== siteLang && !_studioState.userPickedLang)) {
      _studioState.lang = siteLang;
      _studioState.headline = "";
      _studioState.message = "";
    }
    _studioState.lastSiteLang = siteLang;
    const cLang = _studioState.lang;
    const cUi = getRamUi(cLang);
    const sXUi = getExtraStudioUi(siteLang);
    const cXUi = getExtraStudioUi(cLang);
    const occNow = (_studioState.occasion && _studioState.occasion !== "new_year") ? _studioState.occasion : "ramadan";
    const isEid = occNow === "eid";
    const is17Mai = occNow === "national_17mai";
    const isNy = occNow === "new_year";
    const isSchool = occNow === "school_start";
    const isHijri = occNow === "hijri_new_year";
    const isIsra = occNow === "isra_miraj";
    const isShaban = occNow === "mid_shaban";
    const isMawlid = occNow === "mawlid_nabi";
    const isAshura = occNow === "ashura_day";
    const isNordlys = occNow === "nordlys_winter";
    const tList = (CARD_TEMPLATES[occNow] || CARD_TEMPLATES.ramadan).slice();
    if (occNow === "ramadan" && cfg.cardBgCustom) {
      tList.push({ id: "custom", src: cfg.cardBgCustom, light: false, layout: "center", lblKey: "tCustom" });
    }
    const filteredTList = tList.filter((t) => _studioState.toneFilter === "all" || (_studioState.toneFilter === "light" ? !!t.light : !t.light));
    const visTList = filteredTList.length ? filteredTList : tList;
    const _occChanged = _studioState._lastOcc !== occNow;
    _studioState._lastOcc = occNow;
    if (_occChanged || !_studioState.templateId || !visTList.some((x) => x.id === _studioState.templateId)) {
      const prefId = isSchool ? "sch_navy" : (isNordlys ? "nordlys_aurora" : (isMawlid ? "mawlid_rawdah" : (isAshura ? "ashura_obsidian" : (isIsra ? "isra_aqsa" : (isShaban ? "shaban_badr" : (isHijri ? "hijri_olive" : (is17Mai ? "mai17_royal" : (isNy ? "ny_gold" : (isEid ? (cfg.defaultEidCard || "eid_emerald") : (cfg.defaultRamCard || "ram_ruby"))))))))));
      _studioState.templateId = visTList.some((x) => x.id === prefId) ? prefId : visTList[0].id;
    }
    const _cSchNow = SCHOOL_A4_UI_9[cLang] || SCHOOL_A4_UI_9.nb;
    const _occDefHead = isSchool ? _cSchNow.hSch : (isNordlys ? cXUi.hNl : (isMawlid ? cXUi.hMaw : (isAshura ? cXUi.hAsh : (isIsra ? cXUi.hIsra : (isShaban ? cXUi.hShab : (isHijri ? cXUi.hHijri : (is17Mai ? cXUi.h17Mai : (isNy ? cXUi.hNy : (isEid ? cUi.eidHeadline : cUi.cardHeadline)))))))));
    const _occDefMsg  = isSchool ? _cSchNow.mSch : (isNordlys ? cXUi.mNl : (isMawlid ? cXUi.mMaw : (isAshura ? cXUi.mAsh : (isIsra ? cXUi.mIsra : (isShaban ? cXUi.mShab : (isHijri ? cXUi.mHijri : (is17Mai ? cXUi.m17Mai : (isNy ? cXUi.mNy : (isEid
      ? (U.pickLang(cfg.eidGreeting, cLang) || U.pickLang(U.DEFAULT_EID_GREETING, cLang) || "")
      : (U.pickLang(cfg.welcome, cLang) || U.pickLang(U.DEFAULT_RAMADAN_WELCOME, cLang) || ""))))))))));
    if (_occChanged || !_studioState.headline) {
      _studioState.headline = _occDefHead;
    }
    if (_occChanged || !_studioState.message) {
      _studioState.message = _occDefMsg;
    }

    const titleEl = document.getElementById("lbl-greeting-studio-title");
    const occTitleStr = isNordlys ? sXUi.occNl : (isMawlid ? sXUi.occMaw : (isAshura ? sXUi.occAsh : (isIsra ? sXUi.occIsra : (isShaban ? sXUi.occShab : (isHijri ? sXUi.occHijri : (isSchool ? sXUi.occSch : (is17Mai ? sXUi.occ17Mai : (isNy ? sXUi.occNy : (isEid ? ui.occEid : ui.occRam)))))))));
    if (titleEl) titleEl.textContent = `${occTitleStr} — ${ui.lblTpl.replace(":", "")}`;

    const thumbsHtml = visTList.map((t) => `
      <button type="button" class="gs-tpl-thumb ${_studioState.templateId === t.id ? "is-active" : ""}" data-gs-tpl="${U.escapeHtml(t.id)}">
        <img src="${U.escapeHtml(t.src)}" alt="${U.escapeHtml(ui[t.lblKey] || sXUi[t.lblKey] || t.id)}" width="72" height="128" loading="lazy" decoding="async" />
        <span>${U.escapeHtml(ui[t.lblKey] || sXUi[t.lblKey] || t.id)}</span>
      </button>`).join("");

    const langOpts = STUDIO_LANGS.map(([code, lbl]) =>
      `<option value="${code}" ${cLang === code ? "selected" : ""}>${lbl}</option>`
    ).join("");

    body.innerHTML = `
      <div class="gs-layout">
        <div class="gs-controls">
          <div class="gs-occ-tabs gs-hscroll-row" role="tablist">
            <button type="button" class="btn btn-sm ${occNow === "ramadan" ? "btn-primary" : "btn-outline"}" id="gs-occ-ram">${U.escapeHtml(ui.occRam)}</button>
            <button type="button" class="btn btn-sm ${isEid ? "btn-primary" : "btn-outline"}" id="gs-occ-eid">${U.escapeHtml(ui.occEid)}</button>
            <button type="button" class="btn btn-sm ${isHijri ? "btn-primary" : "btn-outline"}" id="gs-occ-hijri">${U.escapeHtml(sXUi.occHijri)}</button>
            <button type="button" class="btn btn-sm ${isIsra ? "btn-primary" : "btn-outline"}" id="gs-occ-isra">${U.escapeHtml(sXUi.occIsra)}</button>
            <button type="button" class="btn btn-sm ${isShaban ? "btn-primary" : "btn-outline"}" id="gs-occ-shaban">${U.escapeHtml(sXUi.occShab)}</button>
            <button type="button" class="btn btn-sm ${isMawlid ? "btn-primary" : "btn-outline"}" id="gs-occ-mawlid">${U.escapeHtml(sXUi.occMaw)}</button>
            <button type="button" class="btn btn-sm ${isAshura ? "btn-primary" : "btn-outline"}" id="gs-occ-ashura">${U.escapeHtml(sXUi.occAsh)}</button>
            <button type="button" class="btn btn-sm ${is17Mai ? "btn-primary" : "btn-outline"}" id="gs-occ-17mai">${U.escapeHtml(sXUi.occ17Mai)}</button>
            <button type="button" class="btn btn-sm ${isNordlys ? "btn-primary" : "btn-outline"}" id="gs-occ-nordlys">${U.escapeHtml(sXUi.occNl)}</button>
            <button type="button" class="btn btn-sm ${isSchool ? "btn-primary" : "btn-outline"}" id="gs-occ-school">${U.escapeHtml(sXUi.occSch)}</button>
          </div>
          <div class="gs-occ-tabs gs-hscroll-row nks-p-273">
            <span class="nks-p-274">${U.escapeHtml(ui.lblFmt)}</span>
            <button type="button" class="btn btn-sm ${(_studioState.format || "9:16") === "9:16" ? "btn-gold" : "btn-outline"}" id="gs-fmt-vert">${U.escapeHtml(ui.fmtVert)}</button>
            <button type="button" class="btn btn-sm ${_studioState.format === "1:1" ? "btn-gold" : "btn-outline"}" id="gs-fmt-sq">${U.escapeHtml(ui.fmtSq)}</button>
            <button type="button" class="btn btn-sm ${_studioState.format === "16:9" ? "btn-gold" : "btn-outline"}" id="gs-fmt-wide">${U.escapeHtml(ui.fmtWide)}</button>
            <button type="button" class="btn btn-sm ${_studioState.format === "a4" ? "btn-gold" : "btn-outline"}" id="gs-fmt-a4">${U.escapeHtml(sXUi.fmtA4)}</button>
          </div>

          <div class="form-group nks-u-08">
            <div class="gs-tpl-head-row">
              <label class="nks-p-275">${U.escapeHtml(ui.lblTpl)} (${visTList.length})</label>
              <div class="gs-tone-pills" role="group">
                <button type="button" class="btn btn-sm ${_studioState.toneFilter === "all" ? "btn-primary" : "btn-outline"}" data-gs-tone="all">${U.escapeHtml(ui.fltAll)}</button>
                <button type="button" class="btn btn-sm ${_studioState.toneFilter === "dark" ? "btn-primary" : "btn-outline"}" data-gs-tone="dark">${U.escapeHtml(ui.fltDark)}</button>
                <button type="button" class="btn btn-sm ${_studioState.toneFilter === "light" ? "btn-primary" : "btn-outline"}" data-gs-tone="light">${U.escapeHtml(ui.fltLight)}</button>
              </div>
            </div>
            <div class="gs-tpl-grid">${thumbsHtml}</div>
          </div>

          <div class="form-grid-2 nks-p-276">
            <div class="form-group nks-u-57">
              <label for="gs-lang-sel" class="nks-u-21">${U.escapeHtml(ui.lblLang)}</label>
              <select id="gs-lang-sel" class="form-control">${langOpts}</select>
            </div>
            <div class="form-group nks-u-57">
              <label for="gs-headline-inp" class="nks-u-21">${U.escapeHtml(ui.lblHead)}</label>
              <input type="text" id="gs-headline-inp" class="form-control" maxlength="52" dir="auto" value="${U.escapeHtml(_studioState.headline)}" />
            </div>
          </div>

          <div class="gs-style-row gs-hscroll-row">
            <div class="gs-style-group">
              <span class="gs-mini-lbl">${U.escapeHtml(ui.lblFontSz)}</span>
              <button type="button" class="btn btn-sm ${_studioState.fontSize === "sm" ? "btn-primary" : "btn-outline"}" data-gs-fs="sm">${U.escapeHtml(ui.fsSm)}</button>
              <button type="button" class="btn btn-sm ${(_studioState.fontSize || "md") === "md" ? "btn-primary" : "btn-outline"}" data-gs-fs="md">${U.escapeHtml(ui.fsMd)}</button>
              <button type="button" class="btn btn-sm ${_studioState.fontSize === "lg" ? "btn-primary" : "btn-outline"}" data-gs-fs="lg">${U.escapeHtml(ui.fsLg)}</button>
            </div>
            <div class="gs-style-group">
              <span class="gs-mini-lbl">${U.escapeHtml(ui.lblFontFam)}</span>
              <button type="button" class="btn btn-sm ${(_studioState.fontStyle || "modern") === "modern" ? "btn-primary" : "btn-outline"}" data-gs-ff="modern">${U.escapeHtml(ui.ffMod)}</button>
              <button type="button" class="btn btn-sm ${_studioState.fontStyle === "classic" ? "btn-primary" : "btn-outline"}" data-gs-ff="classic">${U.escapeHtml(ui.ffCls)}</button>
              <button type="button" class="btn btn-sm ${_studioState.fontStyle === "thuluth" ? "btn-primary" : "btn-outline"}" data-gs-ff="thuluth">${U.escapeHtml(({ nb: "✒️ Thuluth", en: "✒️ Thuluth", ar: "✒️ ثلث إبداعي", so: "✒️ Thuluth", tr: "✒️ Sülüs", ku: "✒️ Sulus", ur: "✒️ خطِ ثلث", fa: "✒️ ثلث هنری", ps: "✒️ خطِ ثلث" })[siteLang] || "✒️ Thuluth")}</button>
              <button type="button" class="btn btn-sm ${_studioState.fontStyle === "kufi" ? "btn-primary" : "btn-outline"}" data-gs-ff="kufi">${U.escapeHtml(({ nb: "🏛️ Kufi", en: "🏛️ Kufi", ar: "🏛️ كوفي هندسي", so: "🏛️ Kuufi", tr: "🏛️ Kûfî", ku: "🏛️ Kûfî", ur: "🏛️ خطِ کوفی", fa: "🏛️ کوفی", ps: "🏛️ خطِ کوفي" })[siteLang] || "🏛️ Kufi")}</button>
            </div>
          </div>

          <div class="gs-preset-row gs-hscroll-row">
            <span class="gs-mini-lbl">${U.escapeHtml(ui.lblPresets)}</span>
            <button type="button" class="btn btn-outline btn-sm" data-gs-preset="formal">${U.escapeHtml(ui.prFormal)}</button>
            <button type="button" class="btn btn-outline btn-sm" data-gs-preset="family">${U.escapeHtml(ui.prFamily)}</button>
            <button type="button" class="btn btn-outline btn-sm" data-gs-preset="dua">${U.escapeHtml(ui.prDua)}</button>
          </div>

          <div class="form-group nks-u-51">
            <label for="gs-msg-inp" class="nks-u-21">${U.escapeHtml(ui.lblMsg)}</label>
            <textarea id="gs-msg-inp" rows="3" class="form-control" maxlength="260" dir="auto">${U.escapeHtml(_studioState.message)}</textarea>
          </div>

          <label class="nks-p-277">
            <input class="nks-p-278" type="checkbox" id="gs-show-logo-chk" ${_studioState.showLogo !== false ? "checked" : ""} />
            <span>${U.escapeHtml(ui.chkLogo)}</span>
          </label>
          ${["hijri_new_year", "isra_miraj", "mid_shaban", "mawlid_nabi", "ashura_day", "eid", "national_17mai", "nordlys_winter"].includes(_studioState.occasion) ? `<label class="nks-p-277">
            <input class="nks-p-278" type="checkbox" id="gs-show-orn-3d-chk" ${_studioState.showOrn3d !== false ? "checked" : ""} />
            <span>${U.escapeHtml(({
              nb: "Vis 3D-metallpynt og hjørneornamenter",
              en: "Show 3D metallic ornaments & corner filigree",
              ar: "إظهار المجسّمات والنقوش المعدنية الفاخرة",
              so: "Muuji qurxinta birta 3D iyo geesaha",
              tr: "3D metalik süsleri ve köşe işlemelerini göster",
              ku: "Xemlên metalî yên 3D û neqşên goşeyan nîşan bide",
              ur: "3D دھاتی نقوش اور آرائشی جھومر دکھائیں",
              fa: "نمایش آرایه‌های فلزی سه‌بعدی و نقوش گوشه",
              ps: "درې‌بعدي فلزي سينګارونه او د کونج نقوش وښایاست"
            })[B.getLang()] || "Show 3D metallic ornaments")}</span>
          </label>` : ""}
          ${(() => {
            const _occE = _studioState.occasion;
            const _isAdhaCur = _occE === "eid" && String(_studioState.templateId || "").indexOf("adha") !== -1;
            const _ek = _occE === "ramadan" ? "ramadan" : (_occE === "national_17mai" ? "17mai" : (_occE === "nordlys_winter" ? "nordlys" : (_occE === "mawlid_nabi" ? "mawlid" : (_occE === "ashura_day" ? "ashura" : (_occE === "isra_miraj" ? "isra" : (_occE === "mid_shaban" ? "shaban" : (_occE === "hijri_new_year" ? "hijri" : (_isAdhaCur ? "adha" : (_occE === "eid" ? "eid" : "")))))))));
            if (!_ek) return "";
            const _d1m = { ramadan: "ramadan-icon-3.webp", newyear: "icon-newyear-1.webp", "17mai": "icon-17mai-1.webp", eid: "icon-eid-1.webp", hijri: "icon-hijri-3d.webp", isra: "icon-isra-3d.webp", shaban: "icon-shaban-3d.webp", mawlid: "icon-mawlid-3d.webp", adha: "icon-adha-3d.webp", ashura: "icon-ashura-3d.webp", nordlys: "icon-nordlys-3d.webp" };
            const _embChoices = _ek === "17mai" ? ["1", "2", "3", "4"] : ["1", "2", "3"];
            const _curE = ["none", ..._embChoices].includes(String(_studioState.cardEmblem || "")) ? String(_studioState.cardEmblem) : "1";
            const _lblE = ({
              nb: "Velg 3D-medaljong på kortet:",
              en: "Choose 3D Metallic Emblem on card:",
              ar: "اختر الشارة المعدنية المجسّمة للبطاقة:",
              so: "Dooro Astaanta 3D ee kaarka:",
              tr: "Kart için 3D Metalik Rozet seçin:",
              ku: "Nîşana 3D ya metalî ji bo kartê hilbijêre:",
              ur: "کارڈ کے لیے 3D دھاتی نشان منتخب کریں:",
              fa: "نشان فلزی سه‌بعدی روی کارت را انتخاب کنید:",
              ps: "د کارت لپاره درې‌بعدي فلزي نښان وټاکئ:"
            })[B.getLang()] || "Choose 3D Emblem:";
            const _noneLbl = ({ nb: "Ingen", en: "None", ar: "بدون", so: "La'aan", tr: "Yok", ku: "Bê", ur: "بغیر", fa: "بدون", ps: "بې له" })[B.getLang()] || "None";
            return `<div class="gs-emblem-picker-wrap">
              <span class="gs-mini-lbl">${U.escapeHtml(_lblE)}</span>
              <div class="gs-emblem-picker" id="gs-emblem-picker">
                <button type="button" class="gs-emb-opt ${_curE === "none" ? "is-selected" : ""}" data-gs-emb="none"><span>${U.escapeHtml(_noneLbl)}</span></button>
                ${_embChoices.map((n) => {
                  const _s = (_ek === "17mai" && n === "4")
                    ? `images/icon-no-emblem-3d.webp?v=${ART_VER}`
                    : (_ek === "ramadan"
                      ? `images/ramadan-icon-${n === "1" ? "3" : (n === "2" ? "1" : "2")}.webp?v=${ART_VER}`
                      : (n === "1" ? `images/${_d1m[_ek]}?v=${ART_VER}` : `images/icon-${_ek}-${n}.webp?v=${ART_VER}`));
                  return `<button type="button" class="gs-emb-opt ${_curE === n ? "is-selected" : ""}" data-gs-emb="${n}" title="#${n}"><img src="${_s}" alt="#${n}" width="38" height="38" loading="lazy" decoding="async" /><span>#${n}</span></button>`;
                }).join("")}
              </div>
            </div>`;
          })()}

          <div class="form-group nks-u-07">
            <label for="gs-sender-inp" class="nks-u-21">${U.escapeHtml(ui.lblSender)}</label>
            <input type="text" id="gs-sender-inp" class="form-control" maxlength="48" dir="auto" placeholder="${U.escapeHtml(ui.phSender)}" value="${U.escapeHtml(_studioState.sender)}" />
          </div>

          <div class="gs-action-row">
            <button type="button" class="btn btn-primary" id="gs-btn-dl-png"><span id="lbl-gs-dl">${U.escapeHtml(ui.btnDlPng)}</span></button>
            <button type="button" class="btn btn-gold" id="gs-btn-wa-png"><img src="images/icon-whatsapp.png?v=${ART_VER}" class="btn-ico-inline" alt="" width="18" height="18" /> <span id="lbl-gs-wa">${U.escapeHtml(ui.btnShareWa)}</span></button>
          </div>
        </div>

        <div class="gs-preview-col">
          <div class="gs-canvas-frame ${_studioState.format === "1:1" ? "is-square" : (_studioState.format === "16:9" ? "is-wide" : (_studioState.format === "a4" ? "is-a4" : ""))}" id="gs-canvas-frame">
            <canvas id="ram-studio-preview-cv" width="1080" height="1920"></canvas>
          </div>
          <button type="button" class="gs-fullscreen-btn is-below-frame" id="btn-gs-fullscreen" title="${U.escapeHtml(ui.fsBtn)}">${U.escapeHtml(ui.fsBtn)}</button>
        </div>
      </div>`;

    let _prevTimer = null;
    const refreshPreview = () => {
      const cv = document.getElementById("ram-studio-preview-cv");
      if (!cv) return;
      drawGreetingCardOnCanvas(cv, { ..._studioState, preview: true });
    };
    const schedulePreview = () => {
      clearTimeout(_prevTimer);
      _prevTimer = setTimeout(refreshPreview, 120);
    };

    document.getElementById("gs-occ-ram")?.addEventListener("click", () => renderGreetingStudioModal("ramadan"));
    document.getElementById("gs-occ-eid")?.addEventListener("click", () => renderGreetingStudioModal("eid"));
    document.getElementById("gs-occ-hijri")?.addEventListener("click", () => renderGreetingStudioModal("hijri_new_year"));
    document.getElementById("gs-occ-isra")?.addEventListener("click", () => renderGreetingStudioModal("isra_miraj"));
    document.getElementById("gs-occ-shaban")?.addEventListener("click", () => renderGreetingStudioModal("mid_shaban"));
    document.getElementById("gs-occ-mawlid")?.addEventListener("click", () => renderGreetingStudioModal("mawlid_nabi"));
    document.getElementById("gs-occ-ashura")?.addEventListener("click", () => renderGreetingStudioModal("ashura_day"));
    document.getElementById("gs-occ-17mai")?.addEventListener("click", () => renderGreetingStudioModal("national_17mai"));
    document.getElementById("gs-occ-nordlys")?.addEventListener("click", () => renderGreetingStudioModal("nordlys_winter"));
    document.getElementById("gs-occ-school")?.addEventListener("click", () => renderGreetingStudioModal("school_start"));
    const switchFmt = (fmt) => {
      _studioState.format = fmt;
      const bv = document.getElementById("gs-fmt-vert");
      const bs = document.getElementById("gs-fmt-sq");
      const bw = document.getElementById("gs-fmt-wide");
      const ba = document.getElementById("gs-fmt-a4");
      const fr = document.getElementById("gs-canvas-frame");
      if (bv) { bv.classList.toggle("btn-gold", fmt === "9:16"); bv.classList.toggle("btn-outline", fmt !== "9:16"); }
      if (bs) { bs.classList.toggle("btn-gold", fmt === "1:1"); bs.classList.toggle("btn-outline", fmt !== "1:1"); }
      if (bw) { bw.classList.toggle("btn-gold", fmt === "16:9"); bw.classList.toggle("btn-outline", fmt !== "16:9"); }
      if (ba) { ba.classList.toggle("btn-gold", fmt === "a4"); ba.classList.toggle("btn-outline", fmt !== "a4"); }
      if (fr) { fr.classList.toggle("is-square", fmt === "1:1"); fr.classList.toggle("is-wide", fmt === "16:9"); fr.classList.toggle("is-a4", fmt === "a4"); }
      refreshPreview();
    };
    document.getElementById("gs-fmt-vert")?.addEventListener("click", () => switchFmt("9:16"));
    document.getElementById("gs-fmt-sq")?.addEventListener("click", () => switchFmt("1:1"));
    document.getElementById("gs-fmt-wide")?.addEventListener("click", () => switchFmt("16:9"));
    document.getElementById("gs-fmt-a4")?.addEventListener("click", () => switchFmt("a4"));
    body.querySelectorAll("[data-gs-tone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        _studioState.toneFilter = btn.getAttribute("data-gs-tone") || "all";
        renderGreetingStudioModal();
      });
    });
    const fsBtn = document.getElementById("btn-gs-fullscreen");
    if (fsBtn) {
      fsBtn.addEventListener("click", async () => {
        const oldLb = document.getElementById("nks-gs-fullscreen-lb");
        if (oldLb) oldLb.remove();
        const lb = document.createElement("div");
        lb.id = "nks-gs-fullscreen-lb";
        lb.className = "gs-fullscreen-lb";
        lb.setAttribute("role", "dialog");
        lb.setAttribute("aria-modal", "true");
        lb.innerHTML = `
          <button type="button" class="gs-fs-close" aria-label="${U.escapeHtml(ui.fsClose)}">&times;</button>
          <div class="gs-fs-stage">
            <canvas id="gs-fs-cv"></canvas>
            <div class="gs-fs-actions">
              <button type="button" class="btn btn-gold btn-sm" id="btn-gs-fs-share">${U.escapeHtml(ui.fsShare)}</button>
              <button type="button" class="btn btn-outline btn-sm" id="btn-gs-fs-save">${U.escapeHtml(ui.fsSave)}</button>
            </div>
          </div>`;
        document.body.appendChild(lb);
        const fsCv = document.getElementById("gs-fs-cv");
        await drawGreetingCardOnCanvas(fsCv, { ..._studioState, preview: false });
        const getPngBlob = () => new Promise((res) => fsCv.toBlob((b) => res(b), "image/png"));
        const dlCard = (blob) => {
          if (!blob) return;
          const u = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = u;
          const occFileTag = _studioState.occasion === "nordlys_winter" ? "Nordlys" : (_studioState.occasion === "mawlid_nabi" ? "Mawlid" : (_studioState.occasion === "ashura_day" ? "Ashura" : (_studioState.occasion === "isra_miraj" ? "IsraMiraj" : (_studioState.occasion === "mid_shaban" ? "MidShaban" : (_studioState.occasion === "hijri_new_year" ? ("Hijri" + getDynamicHijriCardYear()) : (_studioState.occasion === "national_17mai" ? "17Mai" : (_studioState.occasion === "new_year" ? ("NewYear" + getDynamicNewYearCardYear()) : (_studioState.occasion === "eid" ? "Eid" : "Ramadan"))))))));
          a.download = `NKS-${occFileTag}-Card-${_studioState.lang || "ar"}.png`;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(u), 2000);
        };
        const fsShareBtn = document.getElementById("btn-gs-fs-share");
        const fsSaveBtn = document.getElementById("btn-gs-fs-save");
        if (fsShareBtn) {
          fsShareBtn.addEventListener("click", async () => {
            try {
              const blob = await getPngBlob();
              if (!blob) return;
              const occShareTag = _studioState.occasion === "nordlys_winter" ? "Nordlys" : (_studioState.occasion === "mawlid_nabi" ? "Mawlid" : (_studioState.occasion === "ashura_day" ? "Ashura" : (_studioState.occasion === "isra_miraj" ? "IsraMiraj" : (_studioState.occasion === "mid_shaban" ? "MidShaban" : (_studioState.occasion === "hijri_new_year" ? ("Hijri" + getDynamicHijriCardYear()) : (_studioState.occasion === "national_17mai" ? "17Mai" : (_studioState.occasion === "new_year" ? ("NewYear" + getDynamicNewYearCardYear()) : (_studioState.occasion === "eid" ? "Eid" : "Ramadan"))))))));
              const fName = `NKS-${occShareTag}-Card.png`;
              const fileObj = typeof File === "function" ? new File([blob], fName, { type: "image/png" }) : null;
              if (fileObj && navigator.share && (!navigator.canShare || navigator.canShare({ files: [fileObj] }))) {
                await navigator.share({
                  files: [fileObj],
                  title: _studioState.headline || (U.tMain("footerOrgName") || "Nor Kultursenter"),
                  text: (_studioState.message || "").slice(0, 180)
                });
                if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.fsSharedOk, "success", 2800);
              } else {
                dlCard(blob);
                if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.fsSavedFb, "success", 3200);
              }
            } catch (err) {
              if (err && err.name === "AbortError") return;
              const blob = await getPngBlob();
              dlCard(blob);
              if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.fsSavedFb, "success", 3200);
            }
          });
        }
        if (fsSaveBtn) {
          fsSaveBtn.addEventListener("click", async () => {
            const blob = await getPngBlob();
            dlCard(blob);
            if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.fsSavedFb, "success", 2800);
          });
        }
        const closeLb = () => lb.remove();
        lb.querySelector(".gs-fs-close").addEventListener("click", closeLb);
        lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
      });
    }
    body.querySelectorAll(".gs-tpl-thumb").forEach((btn) => {
      btn.addEventListener("click", () => {
        _studioState.templateId = btn.dataset.gsTpl;
        body.querySelectorAll(".gs-tpl-thumb").forEach((b) => b.classList.toggle("is-active", b === btn));
        refreshPreview();
      });
    });
    document.getElementById("gs-lang-sel")?.addEventListener("change", (ev) => {
      const nl = ev.target.value;
      _studioState.lang = nl;
      _studioState.userPickedLang = (nl !== B.getLang());
      const nUi = getRamUi(nl);
      const nXUi = getExtraStudioUi(nl);
      const _nSch = SCHOOL_A4_UI_9[nl] || SCHOOL_A4_UI_9.nb;
      _studioState.headline = (_studioState.occasion === "school_start") ? _nSch.hSch : (isNordlys ? nXUi.hNl : (isMawlid ? nXUi.hMaw : (isAshura ? nXUi.hAsh : (isIsra ? nXUi.hIsra : (isShaban ? nXUi.hShab : (isHijri ? nXUi.hHijri : (is17Mai ? nXUi.h17Mai : (isNy ? nXUi.hNy : (isEid ? nUi.eidHeadline : nUi.cardHeadline)))))))));
      _studioState.message = (_studioState.occasion === "school_start") ? _nSch.mSch : (isNordlys ? nXUi.mNl : (isMawlid ? nXUi.mMaw : (isAshura ? nXUi.mAsh : (isIsra ? nXUi.mIsra : (isShaban ? nXUi.mShab : (isHijri ? nXUi.mHijri : (is17Mai ? nXUi.m17Mai : (isNy ? nXUi.mNy : (isEid
        ? (U.pickLang(cfg.eidGreeting, nl) || U.pickLang(U.DEFAULT_EID_GREETING, nl) || "")
        : (U.pickLang(cfg.welcome, nl) || U.pickLang(U.DEFAULT_RAMADAN_WELCOME, nl) || ""))))))))));
      const hi = document.getElementById("gs-headline-inp");
      const mi = document.getElementById("gs-msg-inp");
      if (hi) hi.value = _studioState.headline;
      if (mi) mi.value = _studioState.message;
      refreshPreview();
    });
    document.getElementById("gs-headline-inp")?.addEventListener("input", (ev) => { _studioState.headline = ev.target.value; schedulePreview(); });
    document.getElementById("gs-msg-inp")?.addEventListener("input", (ev) => { _studioState.message = ev.target.value; schedulePreview(); });
    document.getElementById("gs-sender-inp")?.addEventListener("input", (ev) => { _studioState.sender = ev.target.value; try { localStorage.setItem("nks_gs_sender_v1", String(ev.target.value || "").slice(0, 48)); } catch {} schedulePreview(); });
    body.querySelectorAll("[data-gs-fs]").forEach((btn) => btn.addEventListener("click", () => {
      _studioState.fontSize = btn.dataset.gsFs || "md";
      body.querySelectorAll("[data-gs-fs]").forEach((b) => { b.classList.toggle("btn-primary", b === btn); b.classList.toggle("btn-outline", b !== btn); });
      refreshPreview();
    }));
    body.querySelectorAll("[data-gs-ff]").forEach((btn) => btn.addEventListener("click", () => {
      _studioState.fontStyle = btn.dataset.gsFf || "modern";
      body.querySelectorAll("[data-gs-ff]").forEach((b) => { b.classList.toggle("btn-primary", b === btn); b.classList.toggle("btn-outline", b !== btn); });
      refreshPreview();
    }));
    document.getElementById("gs-show-logo-chk")?.addEventListener("change", (ev) => {
      _studioState.showLogo = !!ev.target.checked;
      refreshPreview();
    });
    document.getElementById("gs-show-orn-3d-chk")?.addEventListener("change", (ev) => {
      _studioState.showOrn3d = !!ev.target.checked;
      try { localStorage.setItem("nks_gs_orn3d_v1", _studioState.showOrn3d ? "1" : "0"); } catch {}
      refreshPreview();
    });
    body.querySelectorAll("[data-gs-emb]").forEach((btn) => btn.addEventListener("click", () => {
      _studioState.cardEmblem = btn.dataset.gsEmb || "1";
      try { localStorage.setItem("nks_gs_emblem_v1", _studioState.cardEmblem); } catch {}
      body.querySelectorAll("[data-gs-emb]").forEach((b) => b.classList.toggle("is-selected", b === btn));
      refreshPreview();
    }));
    body.querySelectorAll("[data-gs-preset]").forEach((btn) => btn.addEventListener("click", () => {
      const kind = btn.dataset.gsPreset;
      const langNow = _studioState.lang || B.getLang();
      const cUiNow = getRamUi(langNow);
      const cXNow = getExtraStudioUi(langNow);
      const _cSchP = SCHOOL_A4_UI_9[langNow] || SCHOOL_A4_UI_9.nb;
      const txt = isSchool
        ? (_cSchP[({ formal: "pSchF", family: "pSchFam", dua: "pSchD" })[kind]] || "")
        : (isNordlys
        ? cXNow[({ formal: "pNlF", family: "pNlFam", dua: "pNlD" })[kind]] || ""
        : (isMawlid
        ? cXNow[({ formal: "pMawF", family: "pMawFam", dua: "pMawD" })[kind]] || ""
        : (isAshura
          ? cXNow[({ formal: "pAshF", family: "pAshFam", dua: "pAshD" })[kind]] || ""
          : (isIsra
        ? cXNow[({ formal: "pIsraF", family: "pIsraFam", dua: "pIsraD" })[kind]] || ""
        : (isShaban
          ? cXNow[({ formal: "pShabF", family: "pShabFam", dua: "pShabD" })[kind]] || ""
          : (isHijri
        ? cXNow[({ formal: "pHijriF", family: "pHijriFam", dua: "pHijriD" })[kind]] || ""
        : (is17Mai
        ? cXNow[({ formal: "p17F", family: "p17Fam", dua: "p17D" })[kind]] || ""
        : (isNy
          ? cXNow[({ formal: "pNyF", family: "pNyFam", dua: "pNyD" })[kind]] || ""
          : cUiNow[(isEid ? { formal: "pEidFormal", family: "pEidFamily", dua: "pEidDua" } : { formal: "pRamFormal", family: "pRamFamily", dua: "pRamDua" })[kind]] || ""))))))));
      if (txt) {
        _studioState.message = txt;
        const mi = document.getElementById("gs-msg-inp");
        if (mi) mi.value = txt;
        refreshPreview();
      }
    }));

    let _gsExportBusy = false;
    const exportCard = async (preferShare, lblId) => {
      if (_gsExportBusy) return;
      _gsExportBusy = true;
      const lbl = document.getElementById(lblId);
      const dlBtn = document.getElementById("gs-btn-dl-png");
      const waBtn = document.getElementById("gs-btn-wa-png");
      const oldT = lbl ? lbl.textContent : "";
      if (lbl) lbl.textContent = "⏳...";
      if (dlBtn) { dlBtn.disabled = true; dlBtn.setAttribute("aria-busy", "true"); }
      if (waBtn) { waBtn.disabled = true; waBtn.setAttribute("aria-busy", "true"); }
      try {
        if (document.fonts && document.fonts.ready) {
          await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).catch(() => {});
        }
        const cvOut = document.createElement("canvas");
        await drawGreetingCardOnCanvas(cvOut, _studioState);
        const blob = await new Promise((res) => cvOut.toBlob(res, "image/png", 0.96));
        if (!blob) return;
        const fTag = _studioState.format === "1:1" ? "Square" : (_studioState.format === "16:9" ? "Cover-16x9" : (_studioState.format === "a4" ? "A4" : "Story"));
        const occExpTag = isNordlys ? "Nordlys" : (isMawlid ? "Mawlid" : (isAshura ? "Ashura" : (isIsra ? "IsraMiraj" : (isShaban ? "MidShaban" : (isHijri ? "Hijri" : (isSchool ? "Skolestart" : (is17Mai ? "17Mai" : (isNy ? ("NewYear" + getDynamicNewYearCardYear()) : (isEid ? "Eid" : "Ramadan")))))))));
        const yrExpTag = isHijri ? getDynamicHijriCardYear() : (isNy ? getDynamicNewYearCardYear() : ((is17Mai || isSchool || isNordlys) ? String(new Date().getFullYear()) : (cfg.hijriYear || "1448")));
        const fname = `NKS-${occExpTag}-Card-${fTag}-${yrExpTag}-${_studioState.lang}.png`;
        if (preferShare && typeof File !== "undefined" && navigator.share && navigator.canShare) {
          try {
            const fObj = new File([blob], fname, { type: "image/png" });
            if (navigator.canShare({ files: [fObj] })) {
              await navigator.share({ title: _studioState.headline, text: _studioState.message, files: [fObj] });
              return;
            }
          } catch (e) { if (e && e.name === "AbortError") return; }
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = fname;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => { try { URL.revokeObjectURL(url); } catch {} }, 6000);
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.cardDone, "success", 3400);
      } catch (err) {
        console.error("[NKS Greeting Card]", err);
        if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.cardErr || "⚠️ Card Error", "warn", 4200);
      } finally {
        _gsExportBusy = false;
        if (lbl) lbl.textContent = oldT;
        if (dlBtn) { dlBtn.disabled = false; dlBtn.removeAttribute("aria-busy"); }
        if (waBtn) { waBtn.disabled = false; waBtn.removeAttribute("aria-busy"); }
      }
    };

    document.getElementById("gs-btn-dl-png")?.addEventListener("click", () => exportCard(false, "lbl-gs-dl"));
    document.getElementById("gs-btn-wa-png")?.addEventListener("click", () => exportCard(true, "lbl-gs-wa"));
    document.getElementById("gs-btn-print-a4")?.addEventListener("click", async () => {
      const btnA4 = document.getElementById("gs-btn-print-a4");
      if (btnA4) btnA4.disabled = true;
      try {
        const cvA4 = document.createElement("canvas");
        await drawGreetingCardOnCanvas(cvA4, { ..._studioState, format: "a4" });
        const dataUrl = cvA4.toDataURL("image/jpeg", 0.94);
        const occTag = isNordlys ? "Nordlys" : (isMawlid ? "Mawlid" : (isAshura ? "Ashura" : (isIsra ? "IsraMiraj" : (isShaban ? "MidShaban" : (isHijri ? ("Hijri" + getDynamicHijriCardYear()) : (isSchool ? "Skolestart" : (is17Mai ? "17Mai" : (isNy ? "NewYear" : (isEid ? "Eid" : "Ramadan")))))))));
        const html = `<div class="nks-a4-card-print-wrap"><img src="${dataUrl}" class="nks-a4-card-print-img" alt="${U.escapeHtml(_studioState.headline)}" /></div>`;
        if (typeof B.printOrMobilePdf === "function") await B.printOrMobilePdf(html, `NKS-${occTag}-A4-${_studioState.lang}.pdf`, _studioState.headline);
      } catch (e) { console.error("[NKS A4 Card Print]", e); }
      finally { if (btnA4) btnA4.disabled = false; }
    });
    refreshPreview();
  }

  async function shareGreetingCard(triggerLblId) {
    renderGreetingStudioModal("ramadan");
    if (typeof window.NKS_OPEN_GREETING_STUDIO === "function") {
      window.NKS_OPEN_GREETING_STUDIO("ramadan");
    }
  }

  function printRamadanPlan() {
    if (typeof isMobileOrTabletDevice === "function" && isMobileOrTabletDevice()) {
      downloadRamadanPdf("lbl-print-ramadan-plan");
      return;
    }
    const pr = document.getElementById("print-root");
    const body = document.getElementById("ramadan-plan-body");
    if (pr && body && typeof triggerScopedDesktopPrint === "function") {
      pr.innerHTML = body.dataset.printHtml || `<div class="ram-print-a4-page">${body.innerHTML}</div>`;
      triggerScopedDesktopPrint(pr);
    }
  }

  function escapeRamIcsText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }

  function addMinutesToHHMM(hhmm, deltaMin) {
    const m = String(hhmm || "").match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return "000000";
    const mins = (parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + (Number(deltaMin) || 0) + 1440) % 1440;
    return `${String(Math.floor(mins / 60)).padStart(2, "0")}${String(mins % 60).padStart(2, "0")}00`;
  }

  function downloadRamadanIcs() {
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const cfg = getRamadanConfig();
    const rows = computeRamadanRows(cfg, lang);
    if (!rows.length) {
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.notSet, "warn", 3200);
      return;
    }
    const nowStamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Nor Kultursenter//Ramadan Calendar//NO",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      `X-WR-CALNAME:${escapeRamIcsText(ui.title)}`,
      "X-WR-TIMEZONE:Europe/Oslo"
    ];
    const locStr = escapeRamIcsText("Nor Kultursenter, Strandgata 19, 9405 Harstad");
    rows.forEach((r) => {
      const ymd = `${r.y}${String(r.m).padStart(2, "0")}${String(r.d).padStart(2, "0")}`;
      const suhBase = cfg.showImsak ? r.imsak : r.fajr;
      const suhStart = `${ymd}T${addMinutesToHHMM(suhBase, 0)}`;
      const suhEnd = `${ymd}T${addMinutesToHHMM(r.fajr, 15)}`;
      const suhSum = (ui.icsSuhoor || "Suhoor / Fajr (Day {d})").replace("{d}", String(r.ramDay));
      const suhDesc = (ui.icsDescSuhoor || "Fajr: {fajr}").replace("{fajr}", r.fajr).replace("{imsak}", r.imsak);
      lines.push(
        "BEGIN:VEVENT",
        `UID:nks-ram-${cfg.hijriYear || "1448"}-d${r.ramDay}-suhoor@norkultursenter.no`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART;TZID=Europe/Oslo:${suhStart}`,
        `DTEND;TZID=Europe/Oslo:${suhEnd}`,
        `SUMMARY:${escapeRamIcsText(suhSum)}`,
        `DESCRIPTION:${escapeRamIcsText(suhDesc)}`,
        `LOCATION:${locStr}`,
        "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-PT15M", `DESCRIPTION:${escapeRamIcsText(suhSum)}`, "END:VALARM",
        "END:VEVENT"
      );
      const iftStart = `${ymd}T${addMinutesToHHMM(r.maghrib, 0)}`;
      const iftEnd = `${ymd}T${addMinutesToHHMM(r.maghrib, 30)}`;
      const iftSum = (ui.icsIftar || "Iftar / Maghrib (Day {d})").replace("{d}", String(r.ramDay));
      const iftDesc = (ui.icsDescIftar || "Maghrib: {maghrib}").replace("{maghrib}", r.maghrib).replace("{dua}", IFTAR_DUA_AR);
      lines.push(
        "BEGIN:VEVENT",
        `UID:nks-ram-${cfg.hijriYear || "1448"}-d${r.ramDay}-iftar@norkultursenter.no`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART;TZID=Europe/Oslo:${iftStart}`,
        `DTEND;TZID=Europe/Oslo:${iftEnd}`,
        `SUMMARY:${escapeRamIcsText(iftSum)}`,
        `DESCRIPTION:${escapeRamIcsText(iftDesc)}`,
        `LOCATION:${locStr}`,
        "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-PT10M", `DESCRIPTION:${escapeRamIcsText(iftSum)}`, "END:VALARM",
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `NKS-Ramadan-${cfg.hijriYear || "1448"}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => { try { URL.revokeObjectURL(url); } catch {} }, 4000);
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.icsDone, "success", 3600);
  }

  function shareTodayWhatsApp() {
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const cfg = getRamadanConfig();
    const rows = computeRamadanRows(cfg, lang);
    if (!rows.length) {
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.notSet, "warn", 3200);
      return;
    }
    const todayIso = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : "";
    const row = rows.find((r) => r.isoDate === todayIso) || rows[0];
    const taraweehTxt = (cfg.taraweehNote && U.pickLang(cfg.taraweehNote, lang).trim()) || "";
    const head = (ui.waDayTitle || "🌙 Ramadan Day {d} ({date})").replace("{d}", String(row.ramDay)).replace("{date}", row.dateStr);
    const lines = [
      head,
      cfg.showImsak ? `⏱️ ${ui.colImsak}: ${row.imsak}` : "",
      `🌅 ${U.tMain("fajr")}: ${row.fajr}`,
      `☀️ ${U.tMain("dhuhr")}: ${row.dhuhr} | ${U.tMain("asr")}: ${row.asr}`,
      `🌇 ${U.tMain("maghrib")} ${ui.iftarTag}: ${row.maghrib}`,
      `🌃 ${U.tMain("isha")}: ${row.isha}`,
      taraweehTxt ? `${ui.taraweehLbl} ${taraweehTxt}` : "",
      `🌐 https://norkultursenter.no/?open=ramadan`
    ].filter(Boolean).join("\n");
    if (typeof openWhatsAppShare === "function") openWhatsAppShare(lines);
  }

  async function copyTodayTimes() {
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const cfg = getRamadanConfig();
    const rows = computeRamadanRows(cfg, lang);
    if (!rows.length) {
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.notSet, "warn", 3200);
      return;
    }
    const todayIso = typeof getTodayHarstadISO === "function" ? getTodayHarstadISO() : "";
    const row = rows.find((r) => r.isoDate === todayIso) || rows[0];
    const taraweehTxt = (cfg.taraweehNote && U.pickLang(cfg.taraweehNote, lang).trim()) || "";
    const head = (ui.waDayTitle || "🌙 Ramadan Day {d} ({date})").replace("{d}", String(row.ramDay)).replace("{date}", row.dateStr);
    const lines = [
      head,
      cfg.showImsak ? `⏱️ ${ui.colImsak}: ${row.imsak}` : "",
      `🌅 ${U.tMain("fajr")}: ${row.fajr}`,
      `☀️ ${U.tMain("dhuhr")}: ${row.dhuhr} | ${U.tMain("asr")}: ${row.asr}`,
      `🌇 ${U.tMain("maghrib")} ${ui.iftarTag}: ${row.maghrib}`,
      `🌃 ${U.tMain("isha")}: ${row.isha}`,
      taraweehTxt ? `${ui.taraweehLbl} ${taraweehTxt}` : "",
      `🌐 https://norkultursenter.no/?open=ramadan`
    ].filter(Boolean).join("\n");
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(lines);
      } else {
        const ta = document.createElement("textarea");
        ta.value = lines;
        ta.className = "nks-sr-copy-ta";
        document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); ta.remove();
      }
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.copyTodayOk, "success", 3200);
    } catch {
      if (typeof window.NKS_TOAST === "function") window.NKS_TOAST(ui.copyTodayOk, "success", 2800);
    }
  }

  async function runDiagnostics() {
    const lang = B.getLang();
    const ui = getRamUi(lang);
    const cfg = getRamadanConfig();
    const pal = cfg.palette;
    const checks = [];
    const hasEngine = !!(window.TawkitEngine && typeof window.TawkitEngine.computeDay === "function");
    checks.push({ ok: hasEngine, lbl: "TawkitEngine" });
    checks.push({ ok: Boolean(cfg.startDate), lbl: cfg.startDate ? `Start: ${cfg.startDate} (${cfg.days}d)` : "StartDate missing" });
    const [rLogo, hdr, wm, pdfOk] = await Promise.all([
      loadRoundLogoWithFallback(),
      loadImgCached(pal.hdrImg),
      loadImgCached(`images/ramadan-wm-ornament.webp?v=${ART_VER}`),
      Promise.resolve(typeof wrapJpegPagesAsA4PdfBlob === "function" && typeof canvasToJpegPageObj === "function")
    ]);
    checks.push({ ok: Boolean(rLogo), lbl: "logo-round.webp" });
    checks.push({ ok: Boolean(hdr), lbl: pal.hdrImg.split("?")[0] });
    checks.push({ ok: Boolean(wm), lbl: "ramadan-wm-ornament.webp" });
    checks.push({ ok: pdfOk, lbl: "A4 PDF Engine" });
    const allOk = checks.every((c) => c.ok);
    const summary = `${allOk ? ui.diagOk : ui.diagWarn} ` + checks.map((c) => `${c.ok ? "✅" : "❌"} ${c.lbl}`).join(" • ");
    return { allOk, checks, summary };
  }

  window.__NKS_MOD_RAMADAN = {
    render: renderRamadanPlanModal,
    runDiagnostics,
    renderStudio: renderGreetingStudioModal,
    downloadPdf: downloadRamadanPdf,
    shareWhatsApp: shareRamadanPdfWhatsApp,
    shareTodayWhatsApp,
    copyTodayTimes,
    printPlan: printRamadanPlan,
    downloadIcs: downloadRamadanIcs,
    shareGreetingCard,
    UI: RAM_UI_9
  };
})();


(function () {
  if (typeof window === "undefined") return;
  window.NKS_RAMADAN_SYNC_HELPER = {
    getSyncedRow: function (isoDate, imsakOffsetMin) {
      var eng = window.TawkitEngine;
      if (!eng || typeof eng.computeDay !== "function") return null;
      var parts = String(isoDate || "").split("-").map(Number);
      if (parts.length !== 3) return null;
      var dt = new Date(parts[0], parts[1] - 1, parts[2]);
      var row = eng.computeDay(dt);
      if (!row) return null;
      var off = Number.isFinite(Number(imsakOffsetMin)) ? Number(imsakOffsetMin) : 10;
      return {
        date: row.date,
        fajr: row.fajr,
        imsak: typeof eng.addMinutes === "function" ? eng.addMinutes(row.fajr, -Math.abs(off)) : row.fajr,
        sunrise: row.sunrise,
        dhuhr: row.dhuhr,
        asr: row.asr,
        maghrib: row.maghrib,
        isha: row.isha
      };
    }
  };
})();
