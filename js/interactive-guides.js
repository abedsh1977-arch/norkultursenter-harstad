/* ==========================================================================
   NOR KULTURSENTER HARSTAD — INTERACTIVE ISLAMIC GUIDES ENGINE (v10.82)
   Lazy-loaded module providing 3 interactive multimedia guides across ALL 9
   display languages (nb, en, ar, so, tr, ku, ur, fa, ps):
     1. How to Enter Islam (Shahadah + Conditions + Audio + Day 1 Roadmap)
     2. Interactive Wudu Guide (10 Steps + Realistic Photos + Localized Poster)
     3. Interactive Prayer Simulator (12 Steps + Prayer Selector + Qibla + Poster)
   Privacy-enhanced click-to-load YouTube (`youtube-nocookie.com`) with native
   language or automatic CC subtitles, strictly CSP-safe (zero inline handlers).
   ========================================================================== */
(function () {
  const VERSION_TAG = "?v=11.68";
  const IG_BOOKLET_LBL_9 = {
    nb: "📖 A4-hefte",
    en: "📖 A4 Booklet",
    ar: "📖 كتيب A4",
    ur: "📖 A4 کتابچہ",
    fa: "📖 کتابچه A4",
    ps: "📖 A4 کتابچه",
    so: "📖 Buug A4",
    tr: "📖 A4 Kitapçık",
    ku: "📖 Pirtûkok A4"
  };
  const GUIDE_UI = {"nb": {"hubTitle": "Interaktive læringsguider (med realistiske bilder & video)", "hubSub": "Lær trinn for trinn med lyduttale, lovmessig klassifisering (Fard/Sunnah), utskriftsklare plakater og dokumentasjon fra Koranen og Sunnah.", "cardIslamTitle": "Hvordan bli muslim", "cardIslamSub": "Introduksjon, vilkår for Shahadah, lyduttale & dag 1-veileder", "cardWuduTitle": "Lær Wudu trinn for trinn", "cardWuduSub": "10 interaktive trinn, bilder, du'a & plakat på norsk", "cardPrayerTitle": "Lær Bønn (Salah) interaktivt", "cardPrayerSub": "12 trinn, velg bønn (Fajr–Isha), Harstad Qibla 146° & plakat", "backToEnc": "← Tilbake til leksikonet", "prevStep": "← Forrige", "nextStep": "Neste →", "stepOf": "Trinn {n} av {t}", "listenBtn": "🔊 Lytt til uttale", "listeningBtn": "🔊 Spiller av...", "noSpeech": "Nettleseren støtter ikke taleopplesning; bruk lydskriften nedenfor.", "translitLbl": "Uttale (latinsk skrift):", "meaningLbl": "Betydning:", "proofLbl": "Dokumentasjon (Koranen & Sunnah):", "sourceLbl": "Kilde:", "badgeFard": "Pålagt (Fard / Søyle)", "badgeWajib": "Pliktig (Wajib)", "badgeSunnah": "Anbefalt (Sunnah)", "badgeCond": "Vilkår (Shart)", "showPosterBtn": "🖼️ Vis full plakat (utskrift / zoom)", "hidePosterBtn": "✕ Skjul plakat", "dlPosterBtn": "⬇️ Last ned plakat", "openPosterBtn": "🔍 Åpne i full størrelse", "printGuideBtn": "🖨️ Skriv ut veiledning", "videoTitle": "🎬 Forklaringsvideo for ditt språk", "videoLoadBtn": "▶ Last inn og spill av video (YouTube – personvernvennlig)", "videoNative": "Lyd på ditt visningsspråk", "videoCC": "Automatisk teksting (CC) aktivert for ditt språk", "videoEmpty": "Ingen forklaringsvideo er lagt inn ennå. Styre/Imam kan legge til godkjente YouTube-lenker per språk i Kontrollpanelet → Innstillinger.", "qiblaNote": "🧭 Qibla-retning i Harstad: 146° sørøst (SØ)", "selectPrayerLbl": "Velg bønn for å se antall rak'ah og høyt/stille resitasjon:", "rakahsLbl": "Antall rak'ah", "recitLbl": "Resitasjon", "tashLbl": "Tashahhud", "loud": "Høyt (Jahriyyah)", "silent": "Stille (Sirriyyah)", "loud2Silent1": "2 første høyt, 3. stille", "loud2Silent2": "2 første høyt, 3. og 4. stille", "after2Only": "Én Tashahhud (etter 2. rak'ah)", "after2AndLast": "To Tashahhud (etter 2. og siste rak'ah)", "wuduNullTitle": "⚠️ Hva bryter Wudu (Nawaqid al-Wudu)?", "wuduNullItems": ["Alt som kommer ut fra de naturlige åpningene (urin, avføring, luft) – Koranen 5:6 & Sahih al-Bukhari 135.", "Dyp søvn der man mister bevisstheten (mens lett døsing sittende ikke bryter Wudu) – Abu Dawud 203.", "Tap av bevissthet (besvimelse eller narkose).", "Spising av kamelkjøtt (ifølge autentisk hadith) – Sahih Muslim 360."], "wuduWinterTitle": "❄️ Vinter i Harstad: Stryke over tykke sokker (Masah) & Tayammum", "wuduWinterBody": "Det er tillatt å stryke over rene, tykke sokker som dekker anklene (tatt på i tilstand av Wudu) i 24 timer for fastboende og 72 timer for reisende (Sahih Muslim 276). Ved mangel på vann eller sykdom brukes Tayammum (Koranen 5:6).", "islamHeroTitle": "Velkommen – Hvordan bli muslim?", "islamHeroBody": "Islam betyr å overgi seg med fred og oppriktighet til den Ene Skaperen (Allah). Islam bekrefter budskapet til alle tidligere profeter – inkludert Noah, Abraham, Moses og Jesus (fred være med dem) – og fullendes med profeten Muhammad ﷺ. Det er en religion bygget på barmhjertighet, rettferdighet, kunnskap og menneskeverd.", "islamCondTitle": "Vilkår og sann betydning av trosbekjennelsen (Shahadah)", "islamCondIntro": "Å tre inn i islam skjer umiddelbart mellom deg og Allah når du uttaler Shahadah med hjertet og tungen. De lærde har oppsummert syv vilkår fra Koranen og Sunnah:", "islamConds": ["1. Kunnskap (Al-'Ilm): Å forstå hva vitnesbyrdet betyr (Koranen 47:19).", "2. Visshet (Al-Yaqin): Fast overbevisning uten tvil (Koranen 49:15; Sahih Muslim 31).", "3. Aksept (Al-Qabul): Å ta imot budskapet med hjertet og tungen (Koranen 37:35).", "4. Underkastelse (Al-Inqiyad): Villighet til å følge Guds veiledning (Koranen 31:22).", "5. Sannferdighet (As-Sidq): Oppriktig sannhet i hjertet (Sahih al-Bukhari 128).", "6. Oppriktighet (Al-Ikhlas): Ren tilbedelse for Allah alene (Koranen 98:5).", "7. Kjærlighet (Al-Mahabbah): Kjærlighet til Allah, Hans budbringer og troen (Koranen 2:165)."], "shahadahTitle": "Uttal trosbekjennelsen (Ash-Shahadatayn)", "shahadahMeaning": "Jeg bevitner at det ikke finnes noen gud verdig tilbedelse unntatt Allah, og jeg bevitner at Muhammad er Allahs sendebud.", "certTitle": "📜 Trenger man papirsertifikat? Gratis veiledning i Harstad", "certBody": "Et papirsertifikat er IKKE et vilkår for å bli muslim – din islam er gyldig straks du sier Shahadah med oppriktighet. Dersom du ønsker et offisielt sertifikat (f.eks. for Hajj, Umrah eller ekteskap) eller en uforpliktende samtale med imamen, tilbyr Nor Kultursenter Harstad (Strandgata 19) dette helt gratis og konfidensielt.", "contactBtn": "✉️ Kontakt Nor Kultursenter Harstad", "day1Title": "🗺️ Veikart for din første dag som muslim (4 enkle steg)", "day1Steps": ["1. Anbefalt dusj (Ghusl): Ta en full kroppsvask med intensjon om renhet – en vakker symbolsk ny begynnelse.", "2. Lær Wudu: Lær den enkle rituelle vasken før bønn via vår interaktive guide.", "3. Be din første bønn: Start rolig med de fem daglige bønnene trinn for trinn.", "4. Hent gratis Koranovsettelse & fadder: Besøk oss i Strandgata 19 for gratis Koran på ditt språk og en vennlig mentor."], "goWuduBtn": "💧 Gå til Wudu-guiden →", "goPrayerBtn": "🕌 Gå til Bønne-simulatoren →"}, "en": {"hubTitle": "Interactive Learning Guides (Realistic Photos & Video)", "hubSub": "Learn step by step with audio pronunciation, juristic rulings (Fard/Sunnah), printable posters, and verified Quran & Sunnah references.", "cardIslamTitle": "How to Enter Islam", "cardIslamSub": "Overview, Shahadah conditions, audio pronunciation & Day 1 roadmap", "cardWuduTitle": "Interactive Wudu Guide", "cardWuduSub": "10 interactive steps, realistic photos, dua & English poster", "cardPrayerTitle": "Interactive Prayer Simulator", "cardPrayerSub": "12 steps, select prayer (Fajr–Isha), Harstad Qibla 146° & poster", "backToEnc": "← Back to Encyclopedia", "prevStep": "← Previous", "nextStep": "Next →", "stepOf": "Step {n} of {t}", "listenBtn": "🔊 Listen to Pronunciation", "listeningBtn": "🔊 Playing...", "noSpeech": "Speech synthesis is unavailable in this browser; please follow the transliteration below.", "translitLbl": "Transliteration:", "meaningLbl": "Meaning:", "proofLbl": "Quran & Sunnah Evidence:", "sourceLbl": "Reference:", "badgeFard": "Obligatory (Fard / Pillar)", "badgeWajib": "Required (Wajib)", "badgeSunnah": "Recommended (Sunnah)", "badgeCond": "Condition (Shart)", "showPosterBtn": "🖼️ View Full Printable Poster", "hidePosterBtn": "✕ Hide Poster", "dlPosterBtn": "⬇️ Download Poster", "openPosterBtn": "🔍 Open Full Size", "printGuideBtn": "🖨️ Print Guide", "videoTitle": "🎬 Video Tutorial for Your Language", "videoLoadBtn": "▶ Load & Play Video (Privacy-Enhanced YouTube)", "videoNative": "Audio in your selected language", "videoCC": "Auto-captions (CC) enabled in your language", "videoEmpty": "No tutorial video has been linked yet. The Admin/Imam can add verified YouTube links per language in Admin Panel → Settings.", "qiblaNote": "🧭 Qibla Direction in Harstad: 146° Southeast (SE)", "selectPrayerLbl": "Choose a prayer to view rak'ahs, recitation & Tashahhud rules:", "rakahsLbl": "Rak'ahs", "recitLbl": "Recitation", "tashLbl": "Tashahhud", "loud": "Audible (Jahriyyah)", "silent": "Silent (Sirriyyah)", "loud2Silent1": "First 2 audible, 3rd silent", "loud2Silent2": "First 2 audible, 3rd & 4th silent", "after2Only": "One Tashahhud (after 2nd rak'ah)", "after2AndLast": "Two Tashahhuds (after 2nd & final rak'ah)", "wuduNullTitle": "⚠️ What Breaks Wudu (Nullifiers)?", "wuduNullItems": ["Anything exiting the natural passages (urine, stool, passing wind) — Quran 5:6 & Sahih al-Bukhari 135.", "Deep sleep causing loss of awareness (light seated dozing does not break Wudu) — Abu Dawud 203.", "Loss of consciousness (fainting or anesthesia).", "Eating camel meat (according to authentic Hadith) — Sahih Muslim 360."], "wuduWinterTitle": "❄️ Harstad Winter Note: Wiping Over Thick Socks & Tayammum", "wuduWinterBody": "You may wipe over clean, thick socks covering the ankles (put on while in Wudu) for 24 hours as a resident or 72 hours while traveling (Sahih Muslim 276). If water is unavailable or harmful due to illness, perform Tayammum (Quran 5:6).", "islamHeroTitle": "Welcome — How to Enter Islam", "islamHeroBody": "Islam means peaceful, sincere submission to the One Creator (Allah). It affirms the message of all previous prophets—including Noah, Abraham, Moses, and Jesus (peace be upon them)—culminating in Prophet Muhammad ﷺ. Its core values are monotheism, mercy, justice, knowledge, and human dignity.", "islamCondTitle": "Conditions & Meaning of the Testimony of Faith (Shahadah)", "islamCondIntro": "Entering Islam happens immediately between you and Allah upon pronouncing the Shahadah with sincerity. Scholars summarize seven Quran & Sunnah conditions:", "islamConds": ["1. Knowledge (Al-'Ilm): Understanding its true meaning (Quran 47:19).", "2. Certainty (Al-Yaqin): Firm conviction free of doubt (Quran 49:15; Sahih Muslim 31).", "3. Acceptance (Al-Qabul): Accepting it wholeheartedly (Quran 37:35).", "4. Submission (Al-Inqiyad): Readiness to follow Allah's guidance (Quran 31:22).", "5. Truthfulness (As-Sidq): Sincere honesty in the heart (Sahih al-Bukhari 128).", "6. Sincerity (Al-Ikhlas): Pure worship for Allah alone (Quran 98:5).", "7. Love (Al-Mahabbah): Loving Allah, His Messenger, and faith (Quran 2:165)."], "shahadahTitle": "Pronounce the Testimony of Faith (Shahadah)", "shahadahMeaning": "I bear witness that there is no deity worthy of worship except Allah, and I bear witness that Muhammad is the Messenger of Allah.", "certTitle": "📜 Is a Paper Certificate Required? Free Support in Harstad", "certBody": "A paper certificate is NOT required for your Islam to be valid—it is immediate between you and Allah. If you need an official certificate (e.g., for Hajj, Umrah, or marriage) or wish to meet the Imam confidentially, Nor Kultursenter Harstad (Strandgata 19) offers this completely free of charge.", "contactBtn": "✉️ Contact Nor Kultursenter Harstad", "day1Title": "🗺️ Your Day 1 Roadmap as a New Muslim (4 Simple Steps)", "day1Steps": ["1. Recommended Ghusl (Full Bath): Take a full purifying shower as a fresh spiritual beginning.", "2. Learn Wudu: Practice the simple ablution before prayer using our step-by-step guide.", "3. Perform Your First Prayer: Start calmly with the five daily prayers step by step.", "4. Free Quran Translation & Mentor: Visit Strandgata 19 for a free Quran in your language and a friendly mentor."], "goWuduBtn": "💧 Open Wudu Guide →", "goPrayerBtn": "🕌 Open Prayer Simulator →"}, "ar": {"hubTitle": "الأدلة التفاعلية المصوّرة (صور واقعية وفيديو حسب اللغة)", "hubSub": "تعلّم خطوة بخطوة مع النطق الصوتي واللاتيني، والتصنيف الفقهي (ركن/واجب/سنة)، ولوحات كاملة للطباعة، وتوثيق كامل من القرآن والسنة.", "cardIslamTitle": "كيف تدخل في الإسلام؟", "cardIslamSub": "التعريف، شروط الشهادتين، النطق الصوتي، وخارطة اليوم الأول", "cardWuduTitle": "تعليم الوضوء التفاعلي", "cardWuduSub": "10 خطوات مصوّرة، الأذكار، النواقض، ولوحة كاملة للطباعة", "cardPrayerTitle": "محاكي تعليم الصلاة", "cardPrayerSub": "12 خطوة، اختيار الصلوات الخمس، قبلة هارستاد 146°، ولوحة كاملة", "backToEnc": "← العودة إلى الموسوعة الإسلامية", "prevStep": "→ الخطوة السابقة", "nextStep": "الخطوة التالية ←", "stepOf": "الخطوة {n} من {t}", "listenBtn": "🔊 استمع للنطق الصحيح", "listeningBtn": "🔊 جارٍ التشغيل...", "noSpeech": "المتصفح لا يدعم النطق الصوتي الآلي حالياً؛ يمكنك اتباع النص المشكول أدناه.", "translitLbl": "النطق بالحروف اللاتينية (للمبتدئين):", "meaningLbl": "المعنى:", "proofLbl": "الدليل من القرآن والسنة:", "sourceLbl": "المصدر العلمي:", "badgeFard": "فرض / ركن", "badgeWajib": "واجب", "badgeSunnah": "سنة مستحبة", "badgeCond": "شرط صحة", "showPosterBtn": "🖼️ عرض اللوحة الكاملة للطباعة والتكبير", "hidePosterBtn": "✕ إخفاء اللوحة الكاملة", "dlPosterBtn": "⬇️ تنزيل اللوحة", "openPosterBtn": "🔍 فتح بحجم كامل", "printGuideBtn": "🖨️ طباعة الدليل", "videoTitle": "🎬 فيديو الشرح المناسب للغة العرض", "videoLoadBtn": "▶ تحميل وتشغيل الفيديو (YouTube بوضع الخصوصية)", "videoNative": "شرح صوتي باللغة العربية", "videoCC": "مترجم نصياً تلقائياً (CC) للغة العرض", "videoEmpty": "لم يتم ربط رابط فيديو لهذا الدليل بعد. يمكن للمشرف أو الإمام إضافة روابط YouTube المعتمدة لكل لغة من «لوحة التحكم ← الإعدادات».", "qiblaNote": "🧭 اتجاه القبلة في هارستاد: 146° جنوب شرق (SE)", "selectPrayerLbl": "اختر نوع الصلاة لمعرفة عدد الركعات وحكم الجهر والسر وموضع التشهد:", "rakahsLbl": "عدد الركعات", "recitLbl": "الجهر والسر", "tashLbl": "التشهد", "loud": "جهرية", "silent": "سرية", "loud2Silent1": "الأوليان جهرية والثالثة سرية", "loud2Silent2": "الأوليان جهرية والثالثة والرابعة سرية", "after2Only": "تشهد واحد (بعد الركعة الثانية)", "after2AndLast": "تشهدان (بعد الركعة الثانية والأخيرة)", "wuduNullTitle": "⚠️ نواقض الوضوء (ما يُبطل الوضوء)", "wuduNullItems": ["كل ما خرج من السبيلين (البول والغائط والريح) — سورة المائدة: 6 وصحيح البخاري 135.", "النوم العميق المستغرق الذي يزول معه الإدراك (أما النعاس الخفيف جالساً فلا ينقض) — سنن أبي داود 203.", "زوال العقل بالإغماء أو التخدير أو نحوه.", "أكل لحم الإبل — صحيح مسلم 360."], "wuduWinterTitle": "❄️ فائدة لشتاء هارستاد: المسح على الجوارب السميكة والتيمم", "wuduWinterBody": "يجوز المسح على الجوارب السميكة الساترة للكعبين إذا لُبست على طهارة كاملة، وذلك يوماً وليلة للمقيم وثلاثة أيام بلياليها للمسافر (صحيح مسلم 276). وعند فقد الماء أو تعذّر استعماله لمرض يُشرع التيمم (المائدة: 6).", "islamHeroTitle": "أهلاً بك — كيف تدخل في الإسلام؟", "islamHeroBody": "الإسلام هو الاستسلام لله وحده بالتوحيد والانقياد له بالطاعة والرحمة والعدل. وهو دين جميع الأنبياء والرسل الكرام بمن فيهم نوح وإبراهيم وموسى وعيسى عليهم السلام، وخاتمتهم النبي محمد ﷺ. الدخول في الإسلام يسير ومباشر بين العبد وربه بلا وساطة.", "islamCondTitle": "شروط الشهادتين ومعناهما الصحيح", "islamCondIntro": "يدخل الإنسان في الإسلام فوراً بنطق الشهادتين موقناً بمعناهما، وقد جمع العلماء من الكتاب والسنة سبعة شروط لصحة شهادة التوحيد:", "islamConds": ["1. العلم بمعناها نفياً وإثباتاً: ﴿فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ﴾ (محمد: 19).", "2. اليقين المنافي للشك والريب: (الحجرات: 15؛ صحيح مسلم 31).", "3. القبول لما اقتضته هذه الكلمة بالقلب واللسان: (الصافات: 35).", "4. الانقياد والعمل بمقتضاها: (لقمان: 22).", "5. الصدق المنافي للكذب والنفاق: (صحيح البخاري 128).", "6. الإخلاص لله وحده: ﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾ (البينة: 5).", "7. المحبة لهذه الكلمة وأهلها ولله ورسوله ﷺ: (البقرة: 165)."], "shahadahTitle": "نطق الشهادتين (بوابة الدخول في الإسلام)", "shahadahMeaning": "أُقرّ بقلبي ولساني أنه لا معبود بحق إلا الله وحده، وأن محمداً ﷺ عبده ورسوله الخاتم.", "certTitle": "📜 هل تُشترط شهادة ورقية؟ وخدمات مركز نور الثقافي بهارستاد", "certBody": "الشهادة الورقية ليست شرطاً لصحة الإسلام، بل يصح إسلامك فوراً بينك وبين الله تعالى. كما يوفّر مركز نور الثقافي بهارستاد (Strandgata 19) شهادة إسلام رسمية مجانية عند الحاجة (للحج والعمرة أو الزواج)، وجلسة ترحيب وإرشاد سرّية مع الإمام.", "contactBtn": "✉️ تواصل مع مركز نور الثقافي بهارستاد", "day1Title": "🗺️ خارطة اليوم الأول للمسلم الجديد (4 خطوات عملية)", "day1Steps": ["1. الاغتسال المستحب (الغُسل): استحمام كامل بنية الطهارة كبداية روحية جديدة.", "2. تعلّم الوضوء: التدرّب على خطوات الوضوء السهلة عبر الدليل التفاعلي.", "3. أداء أول صلاة: البدء بتعلّم الصلاة خطوة بخطوة بيسر وطمأنينة.", "4. نسخة مجانية من معاني القرآن ومرشد: تواصل معنا في Strandgata 19 للحصول على نسخة مجانية بلغتك ورفيق متابعة."], "goWuduBtn": "💧 انتقل إلى دليل الوضوء التفاعلي ←", "goPrayerBtn": "🕌 انتقل إلى محاكي الصلاة التفاعلي ←"}, "so": {"hubTitle": "Hagayaasha Waxbarasho ee Is-dhexgalka (Sawirro & Fiidiyow)", "hubSub": "Tallaabo tallaabo u baro adigoo helaya cod, xukunka shareecada (Fard/Sunnah), boodhadh daabacan iyo caddeymo Qur'aan & Sunnah.", "cardIslamTitle": "Sida Loo Soo Galo Islaamka", "cardIslamSub": "Hordhac, shuruudaha Shahaadada, codka & hagaha maalinta 1-aad", "cardWuduTitle": "Hagaha Waysada (Wudu)", "cardWuduSub": "10 tallaabo, sawirro dhab ah, duco & boodh Af-Soomaali ah", "cardPrayerTitle": "Barashada Salaadda", "cardPrayerSub": "12 tallaabo, dooro salaadda, Qiblada Harstad 146° & boodh", "backToEnc": "← Ku noqo Qaamuuska", "prevStep": "← Hore", "nextStep": "Xiga →", "stepOf": "Tallaabo {n} / {t}", "listenBtn": "🔊 Dhageyso Ku-dhawaaqidda", "listeningBtn": "🔊 Waa la daaray...", "noSpeech": "Browser-ku ma taageero codka tooska ah; raac qoraalka hoose.", "translitLbl": "Ku-dhawaaqidda:", "meaningLbl": "Macnaha:", "proofLbl": "Caddeynta Qur'aanka & Sunnada:", "sourceLbl": "Isha:", "badgeFard": "Waajib / Tiir (Fard)", "badgeWajib": "Waajib", "badgeSunnah": "Sunno", "badgeCond": "Shardi", "showPosterBtn": "🖼️ Eeg Boodhka Dhammaystiran (Daabacaad)", "hidePosterBtn": "✕ Qari Boodhka", "dlPosterBtn": "⬇️ Soo Degso Boodhka", "openPosterBtn": "🔍 Fur Cabir Buuxa", "printGuideBtn": "🖨️ Daabac Hagaha", "videoTitle": "🎬 Fiidiyowga Sharaxaadda ee Luqaddaada", "videoLoadBtn": "▶ Daar Fiidiyowga (YouTube – Ammaan)", "videoNative": "Cod ku baxaya luqaddaada", "videoCC": "Turjumaad qoraal ah (CC) ayaa furan", "videoEmpty": "Weli fiidiyow laguma xirin. Maamulku wuxuu ku dari karaa linkiga YouTube gudaha Admin Panel → Settings.", "qiblaNote": "🧭 Qiblada Harstad: 146° Koonfur-Bari (SE)", "selectPrayerLbl": "Dooro salaadda si aad u aragto rakcadaha & akhriska:", "rakahsLbl": "Rakcadaha", "recitLbl": "Akhriska", "tashLbl": "Ataxiyaadka", "loud": "Cod kor ah (Jahri)", "silent": "Cod hoose (Sirri)", "loud2Silent1": "2 hore kor, 3-aad hoose", "loud2Silent2": "2 hore kor, 3 & 4 hoose", "after2Only": "Hal Ataxiyaad (rakcadda 2-aad)", "after2AndLast": "Laba Ataxiyaad (2-aad & u dambeysa)", "wuduNullTitle": "⚠️ Waxyaabaha Jabiya Waysada", "wuduNullItems": ["Wax kasta oo ka soo baxa labada marin (kaadi, saxaro, dhuuso) — Qur'aan 5:6 & Bukhaari 135.", "Hurdo qoto dheer oo miyirku tago — Abu Daa'uud 203.", "Miyir-beelid ama suuxdin.", "Cunidda hilibka geela — Saxiix Muslim 360."], "wuduWinterTitle": "❄️ Jiilaalka Harstad: Masaxidda Sharaabaadyada & Tayamumka", "wuduWinterBody": "Way bannaan tahay in la masaxo sharaabaadyo nadiif ah oo qaro weyn (la xirtay iyadoo wayso la qabo) 24 saac qofka deggan iyo 72 saac musaafirka (Muslim 276).", "islamHeroTitle": "Soo Dhawoow — Sida Loo Soo Galo Islaamka", "islamHeroBody": "Islaamku waa isu dhiibidda Eebbe keliya (Allaah) si nabad iyo daacadnimo leh. Wuxuu rumeynayaa dhammaan nebiyadii hore sida Nuux, Ibraahim, Muuse iyo Ciise (CS), waxaana lagu soo gabagabeeyay Nebi Muxammad ﷺ.", "islamCondTitle": "Shuruudaha Shahaadada", "islamCondIntro": "Soo gelidda Islaamku waxay si toos ah u dhacdaa markaad ku dhawaaqdo Shahaadada adigoo rumeysan 7-da shardi:", "islamConds": ["1. Aqoon (Al-Cilmi) — Qur'aan 47:19.", "2. Hubanti (Al-Yaqiin) — Qur'aan 49:15; Muslim 31.", "3. Aqbalid (Al-Qabuul) — Qur'aan 37:35.", "4. Hoggaansamid (Al-Inqiyaad) — Qur'aan 31:22.", "5. Runsheegid (As-Sidqi) — Bukhaari 128.", "6. Daacadnimo (Al-Ikhlaas) — Qur'aan 98:5.", "7. Jacayl (Al-Maxabbah) — Qur'aan 2:165."], "shahadahTitle": "Ku Dhawaaq Shahaadada", "shahadahMeaning": "Waxaan qirayaa inuusan jirin Ilaah xaq lagu caabudo Allaah mooyee, waxaanan qirayaa in Muxammad yahay Rasuulkii Allaah.", "certTitle": "📜 Shahaado Warqad ah Ma Loo Baahan Yahay?", "certBody": "Shahaado warqad ah shardi uma aha Islaamnimadaada. Hase yeeshee Nor Kultursenter Harstad (Strandgata 19) waxay bilaash ku bixisaa shahaado rasmi ah iyo la-talin qarsoodi ah.", "contactBtn": "✉️ La Xiriir Nor Kultursenter Harstad", "day1Title": "🗺️ Qorshaha Maalinta 1-aad (4 Tallaabo)", "day1Steps": ["1. Qubays (Ghusl): Qubays buuxa oo nadiifnimo ah.", "2. Baro Waysada: Isticmaal hagaha waysada ee hoose.", "3. Tuko Salaaddaada Koowaad: Raac hagaha salaadda tallaabo tallaabo.", "4. Qur'aan Bilaash ah: Nagala soo xiriir Strandgata 19."], "goWuduBtn": "💧 Fur Hagaha Waysada →", "goPrayerBtn": "🕌 Fur Hagaha Salaadda →"}, "tr": {"hubTitle": "Etkileşimli Eğitim Rehberleri (Gerçekçi Fotoğraflar & Video)", "hubSub": "Sesli telaffuz, fıkhi hükümler (Farz/Sünnet), yazdırılabilir posterler ve Kur'an-Sünnet kaynaklarıyla adım adım öğrenin.", "cardIslamTitle": "İslam'a Nasıl Girilir?", "cardIslamSub": "Giriş, Şehadet şartları, sesli telaffuz & ilk gün rehberi", "cardWuduTitle": "Etkileşimli Abdest Rehberi", "cardWuduSub": "10 adım, gerçekçi görseller, dua & Türkçe poster", "cardPrayerTitle": "Etkileşimli Namaz Rehberi", "cardPrayerSub": "12 adım, namaz seçimi, Harstad Kıble 146° & Türkçe poster", "backToEnc": "← Ansiklopediye Dön", "prevStep": "← Önceki", "nextStep": "Sonraki →", "stepOf": "Adım {n} / {t}", "listenBtn": "🔊 Telaffuzu Dinle", "listeningBtn": "🔊 Çalınıyor...", "noSpeech": "Tarayıcı sesli okumayı desteklemiyor; aşağıdaki okunuşu takip edin.", "translitLbl": "Okunuş:", "meaningLbl": "Anlamı:", "proofLbl": "Kur'an ve Sünnet Delili:", "sourceLbl": "Kaynak:", "badgeFard": "Farz / Rükün", "badgeWajib": "Vacip", "badgeSunnah": "Sünnet", "badgeCond": "Şart", "showPosterBtn": "🖼️ Tam Posteri Göster (Yazdır / Büyüt)", "hidePosterBtn": "✕ Posteri Gizle", "dlPosterBtn": "⬇️ Posteri İndir", "openPosterBtn": "🔍 Tam Boyut Aç", "printGuideBtn": "🖨️ Rehberi Yazdır", "videoTitle": "🎬 Dilinize Uygun Açıklama Videosu", "videoLoadBtn": "▶ Videoyu Yükle ve Oynat (Gizlilik Korumalı YouTube)", "videoNative": "Seçili dilinizde sesli anlatım", "videoCC": "Dilinize uygun otomatik altyazı (CC) açık", "videoEmpty": "Henüz video eklenmedi. Yönetici/İmam, Yönetim Paneli → Ayarlar bölümünden her dil için onaylı YouTube bağlantısı ekleyebilir.", "qiblaNote": "🧭 Harstad Kıble Yönü: 146° Güneydoğu (GD)", "selectPrayerLbl": "Rekât sayısı ve kıraat kuralları için namaz seçin:", "rakahsLbl": "Rekât", "recitLbl": "Kıraat", "tashLbl": "Oturuş (Teşehhüd)", "loud": "Sesli (Cehrî)", "silent": "Sessiz (Hafî)", "loud2Silent1": "İlk 2 sesli, 3. sessiz", "loud2Silent2": "İlk 2 sesli, 3. ve 4. sessiz", "after2Only": "Tek oturuş (2. rekât sonu)", "after2AndLast": "İki oturuş (2. ve son rekât)", "wuduNullTitle": "⚠️ Abdesti Bozan Durumlar", "wuduNullItems": ["Ön ve arka yollardan çıkan her şey (idrar, dışkı, yel) — Maide 5:6 & Buhârî 135.", "Bilinci kapatan derin uyku — Ebû Dâvûd 203.", "Bayılma veya anestezi gibi bilinç kaybı.", "Deve eti yemek (hadis-i şerife göre) — Sahîh-i Müslim 360."], "wuduWinterTitle": "❄️ Harstad Kışı: Mest/Kalın Çorap Üzerine Mesh & Teyemmüm", "wuduWinterBody": "Abdestli giyilen, topukları örten kalın çorap/mest üzerine mukim 24 saat, yolcu 72 saat mesh edebilir (Müslim 276). Su bulunmadığında veya hastalık hâlinde Teyemmüm yapılır (Maide 5:6).", "islamHeroTitle": "Hoş Geldiniz — İslam'a Nasıl Girilir?", "islamHeroBody": "İslam, tek Yaratıcı olan Allah'a barış ve samimiyetle teslim olmaktır. Hz. Nuh, İbrahim, Musa ve İsa (a.s.) dâhil tüm peygamberleri tasdik eder ve Hz. Muhammed ﷺ ile tamamlanır.", "islamCondTitle": "Kelime-i Şehadet'in Şartları", "islamCondIntro": "Samimiyetle Kelime-i Şehadet getirildiğinde kişi hemen Müslüman olur. Kur'an ve Sünnet'e göre yedi temel şart:", "islamConds": ["1. İlim (Anlamını bilmek) — Muhammed 47:19.", "2. Yakîn (Şüphesiz kesin iman) — Hucurât 49:15; Müslim 31.", "3. Kabul (Kalp ve dille kabul) — Sâffât 37:35.", "4. İnkiyad (Emirlere teslimiyet) — Lokman 31:22.", "5. Sıdk (İçten doğruluk) — Buhârî 128.", "6. İhlas (Yalnız Allah rızası) — Beyyine 98:5.", "7. Muhabbet (Allah ve Resûlü sevgisi) — Bakara 2:165."], "shahadahTitle": "Kelime-i Şehadet", "shahadahMeaning": "Şahitlik ederim ki Allah'tan başka ilah yoktur ve yine şahitlik ederim ki Muhammed O'nun kulu ve elçisidir.", "certTitle": "📜 Belge Gerekli mi? Harstad'da Ücretsiz Rehberlik", "certBody": "Müslüman olmak için kâğıt belge şart değildir. Hac, Umre veya evlilik için resmî belge ya da İmam ile görüşme isterseniz Nor Kultursenter Harstad (Strandgata 19) bunu tamamen ücretsiz sunar.", "contactBtn": "✉️ Nor Kultursenter Harstad ile İletişime Geç", "day1Title": "🗺️ Yeni Müslüman İçin İlk Gün Haritası (4 Adım)", "day1Steps": ["1. Gusül (Boy Abdesti): Temiz bir başlangıç için niyet ederek gusül alın.", "2. Abdesti Öğrenin: Etkileşimli abdest rehberimizle pratik yapın.", "3. İlk Namazınızı Kılın: Namaz rehberiyle adım adım başlayın.", "4. Ücretsiz Kur'an Meali: Strandgata 19 adresinde dilinizde meal ve rehberlik alabilirsiniz."], "goWuduBtn": "💧 Abdest Rehberine Git →", "goPrayerBtn": "🕌 Namaz Rehberine Git →"}, "ku": {"hubTitle": "Rêberên Fêrbûnê yên Çalak (Wêneyên Rastîn & Vîdyo)", "hubSub": "Gav bi gav bi deng, hukmê şer'î (Ferz/Sunnet), posterên çapkirinê û delîlên Quran û Sunnetê fêr bibe.", "cardIslamTitle": "Çawa Dikevin Îslamê?", "cardIslamSub": "Nasandin, şertên Şehadetê, deng & plana roja 1-ê", "cardWuduTitle": "Rêbera Destnimêjê (Wudu)", "cardWuduSub": "10 gav, wêneyên rastîn, dua & postera Kurdî", "cardPrayerTitle": "Rêbera Nimêjê (Salah)", "cardPrayerSub": "12 gav, hilbijartina nimêjê, Qibleya Harstad 146° & poster", "backToEnc": "← Vegere Ansîklopediyê", "prevStep": "← Pêşîn", "nextStep": "Pêşde →", "stepOf": "Gav {n} / {t}", "listenBtn": "🔊 Guhdarî bike", "listeningBtn": "🔊 Tê lîstin...", "noSpeech": "Gerok deng piştgirî nake; nivîsa jêrîn bixwîne.", "translitLbl": "Xwendin:", "meaningLbl": "Wate:", "proofLbl": "Delîl ji Quran û Sunnetê:", "sourceLbl": "Çavkanî:", "badgeFard": "Ferz / Rukun", "badgeWajib": "Wacib", "badgeSunnah": "Sunnet", "badgeCond": "Şert", "showPosterBtn": "🖼️ Postera Tevahî Nîşan Bide", "hidePosterBtn": "✕ Posterê Veşêre", "dlPosterBtn": "⬇️ Posterê Daxe", "openPosterBtn": "🔍 Mezin Veke", "printGuideBtn": "🖨️ Rêberê Çap Bike", "videoTitle": "🎬 Vîdyoya Şîroveyê ji bo Zimanê Te", "videoLoadBtn": "▶ Vîdyoyê Bar bike û Bilîze (YouTube)", "videoNative": "Deng bi zimanê te", "videoCC": "Binnivîsa xweber (CC) çalak e", "videoEmpty": "Hêj vîdyo nehatiye girêdan. Rêveber dikare lînkên YouTube di Panela Kontrolê → Mîhengan de zêde bike.", "qiblaNote": "🧭 Qibleya Harstad: 146° Başûrê Rojhilat (BR)", "selectPrayerLbl": "Nimêjê hilbijêre ji bo dîtina rekeatan:", "rakahsLbl": "Rekeat", "recitLbl": "Xwendin", "tashLbl": "Teşehhud", "loud": "Bi deng (Cehrî)", "silent": "Bêdeng (Sirrî)", "loud2Silent1": "2 pêşîn bi deng, 3. bêdeng", "loud2Silent2": "2 pêşîn bi deng, 3 û 4 bêdeng", "after2Only": "Yek Teşehhud (piştî rekeata 2.)", "after2AndLast": "Du Teşehhud (2. û ya dawî)", "wuduNullTitle": "⚠️ Tiştên ku Destnimêjê Dişikînin", "wuduNullItems": ["Her tiştê ku ji her du rêyên xwezayî derdikeve — Maîde 5:6 & Buxarî 135.", "Xewa kûr — Ebû Dawûd 203.", "Windakirina hişê (bêhişbûn).", "Xwarina goştê hêştirê — Muslim 360."], "wuduWinterTitle": "❄️ Zivistana Harstadê: Mesh li ser Goreyên Stûr & Teyemmum", "wuduWinterBody": "Destûr heye ku li ser goreyên paqij û stûr (ku bi destnimêj hatine lixwekirin) 24 saetan ji bo niştecih û 72 saetan ji bo rêwî mesh were kirin (Muslim 276).", "islamHeroTitle": "Bi xêr hatî — Çawa Dikevin Îslamê?", "islamHeroBody": "Îslam teslîmbûna bi dilsozî ye ji bo Afirînerê Yekta (Allah). Hemû pêxemberan dipejirîne – Nûh, Îbrahîm, Mûsa û Îsa (s.x) – û bi Pêxember Muhemmed ﷺ temam dibe.", "islamCondTitle": "Şertên Şehadetê", "islamCondIntro": "Ketina Îslamê yekser bi gotina Şehadetê pêk tê li gel van 7 şertan:", "islamConds": ["1. Zanîn (Îlm) — Quran 47:19.", "2. Baweriya Bêguman (Yeqîn) — Quran 49:15; Muslim 31.", "3. Pejirandin (Qebûl) — Quran 37:35.", "4. Pêbendbûn (Înqiyad) — Quran 31:22.", "5. Rastgoyî (Sidq) — Buxarî 128.", "6. Dilsozî (Îxlas) — Quran 98:5.", "7. Hezkirin (Mehebbet) — Quran 2:165."], "shahadahTitle": "Gotina Şehadetê", "shahadahMeaning": "Ez şahidiyê didim ku ji Allah pê ve tu îlahê heq nîne û Muhemmed qasidê Allah e.", "certTitle": "📜 Gelo Belgeya Kaxezî Pêwîst e?", "certBody": "Belgeya kaxezî ne şert e. Lê Nor Kultursenter Harstad (Strandgata 19) belgeya fermî û şêwirmendiya bi Îmam re belaş pêşkêş dike.", "contactBtn": "✉️ Têkilî bi Nor Kultursenter Harstad re", "day1Title": "🗺️ Plana Roja Yekem (4 Gav)", "day1Steps": ["1. Xusil (Serşûştin): Ji bo destpêkeke nû ya paqij.", "2. Destnimêjê fêr bibe: Rêbera me ya çalak bikar bîne.", "3. Nimêja xwe ya yekem bike: Bi aramî gav bi gav dest pê bike.", "4. Qurana Belaş: Li Strandgata 19 wergera bi zimanê xwe bistîne."], "goWuduBtn": "💧 Rêbera Destnimêjê Veke →", "goPrayerBtn": "🕌 Rêbera Nimêjê Veke →"}, "ur": {"hubTitle": "انٹرایکٹو تعلیمی گائیڈز (حقیقی تصاویر اور ویڈیو)", "hubSub": "آواز، تلفظ، فقہی حکم (فرض/سنت)، پرنٹ کے قابل پوسٹر اور قرآن و سنت کے حوالوں کے ساتھ مرحلہ وار سیکھیں۔", "cardIslamTitle": "اسلام میں داخل ہونے کا طریقہ", "cardIslamSub": "تعارف، شہادت کی شرائط، آواز اور پہلے دن کا لائحہ عمل", "cardWuduTitle": "وضو کا انٹرایکٹو طریقہ", "cardWuduSub": "10 مراحل، حقیقی تصاویر، دعا اور اردو پوسٹر", "cardPrayerTitle": "نماز سیکھنے کا انٹرایکٹو گائیڈ", "cardPrayerSub": "12 مراحل، نماز کا انتخاب، ہارسٹاڈ قبلہ 146° اور اردو پوسٹر", "backToEnc": "← انسائیکلوپیڈیا پر واپس جائیں", "prevStep": "→ پچھلا مرحلہ", "nextStep": "اگلا مرحلہ ←", "stepOf": "مرحلہ {n} از {t}", "listenBtn": "🔊 تلفظ سنیں", "listeningBtn": "🔊 چل رہا ہے...", "noSpeech": "براؤزر میں آواز دستیاب نہیں؛ نیچے لکھا ہوا متن پڑھیں۔", "translitLbl": "لاطینی تلفظ:", "meaningLbl": "ترجمہ:", "proofLbl": "قرآن و سنت کی دلیل:", "sourceLbl": "حوالہ:", "badgeFard": "فرض / رکن", "badgeWajib": "واجب", "badgeSunnah": "سنت", "badgeCond": "شرط", "showPosterBtn": "🖼️ مکمل پوسٹر دیکھیں (پرنٹ / زوم)", "hidePosterBtn": "✕ پوسٹر بند کریں", "dlPosterBtn": "⬇️ پوسٹر ڈاؤن لوڈ", "openPosterBtn": "🔍 پورے سائز میں کھولیں", "printGuideBtn": "🖨️ گائیڈ پرنٹ کریں", "videoTitle": "🎬 آپ کی زبان کے مطابق ویڈیو وضاحت", "videoLoadBtn": "▶ ویڈیو چلائیں (محفوظ YouTube)", "videoNative": "آپ کی زبان میں آواز کے ساتھ", "videoCC": "آپ کی زبان میں خودکار ترجمہ (CC) فعال ہے", "videoEmpty": "ابھی کوئی ویڈیو لنک شامل نہیں کیا گیا۔ ایڈمن پینل ← سیٹنگز سے ہر زبان کا YouTube لنک شامل کیا جا سکتا ہے۔", "qiblaNote": "🧭 ہارسٹاڈ میں قبلہ کا رخ: 146° جنوب مشرق", "selectPrayerLbl": "رکعات اور قراءت جاننے کے لیے نماز منتخب کریں:", "rakahsLbl": "رکعات", "recitLbl": "قراءت", "tashLbl": "تشہد", "loud": "جہری (بلند آواز)", "silent": "سری (آہستہ)", "loud2Silent1": "پہلی 2 جہری، تیسری سری", "loud2Silent2": "پہلی 2 جہری، 3 اور 4 سری", "after2Only": "ایک تشہد (دوسری رکعت پر)", "after2AndLast": "دو تشہد (دوسری اور آخری رکعت پر)", "wuduNullTitle": "⚠️ نواقضِ وضو (وضو توڑنے والی چیزیں)", "wuduNullItems": ["قدرتی راستوں سے کچھ خارج ہونا (پیشاب، پاخانہ، ہوا) — المائدہ 5:6، صحیح بخاری 135۔", "گہری نیند جس سے ہوش نہ رہے — سنن ابی داؤد 203۔", "بے ہوشی یا عقل زائل ہو جانا۔", "اونٹ کا گوشت کھانا — صحیح مسلم 360۔"], "wuduWinterTitle": "❄️ ہارسٹاڈ کی سردی: موٹے موزوں پر مسح اور تیمم", "wuduWinterBody": "باوضو ہو کر پہنے گئے ٹخنوں کو ڈھانپنے والے موٹے موزوں پر مقیم کے لیے 24 گھنٹے اور مسافر کے لیے 72 گھنٹے مسح جائز ہے (صحیح مسلم 276)۔", "islamHeroTitle": "خوش آمدید — اسلام میں کیسے داخل ہوں؟", "islamHeroBody": "اسلام کا معنی ایک خالق (اللہ) کے سامنے امن اور اخلاص سے سرِ تسلیم خم کرنا ہے۔ یہ تمام انبیاء بشمول نوح، ابراہیم، موسیٰ اور عیسیٰ علیہم السلام کی تصدیق کرتا ہے اور نبی اکرم ﷺ پر مکمل ہوتا ہے۔", "islamCondTitle": "کلمۂ شہادت کی سات شرائط", "islamCondIntro": "اخلاص سے شہادتین پڑھنے سے انسان فوراً مسلمان ہو جاتا ہے۔ قرآن و سنت کی سات شرائط:", "islamConds": ["1. علم (معنی کو سمجھنا) — محمد 47:19۔", "2. یقین (شک سے پاک ایمان) — الحجرات 49:15؛ مسلم 31۔", "3. قبولیت (دل و زبان سے قبول) — الصافات 37:35۔", "4. انقیاد (اطاعت و فرمانبرداری) — لقمان 31:22۔", "5. صدق (سچائی) — صحیح بخاری 128۔", "6. اخلاص (صرف اللہ کے لیے عبادت) — البینہ 98:5۔", "7. محبت (اللہ اور رسول ﷺ سے محبت) — البقرہ 2:165۔"], "shahadahTitle": "شہادتین پڑھیں", "shahadahMeaning": "میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی عبادت کے لائق نہیں اور محمد ﷺ اللہ کے رسول ہیں۔", "certTitle": "📜 کیا کاغذی سرٹیفکیٹ ضروری ہے؟", "certBody": "کاغذی سرٹیفکیٹ اسلام کی صحت کے لیے شرط نہیں۔ البتہ حج، عمرہ یا نکاح کے لیے مفت سرکاری سرٹیفکیٹ اور امام سے ملاقات کے لیے نور کلچرل سینٹر ہارسٹاڈ (Strandgata 19) حاضر ہے۔", "contactBtn": "✉️ نور کلچرل سینٹر ہارسٹاڈ سے رابطہ کریں", "day1Title": "🗺️ نو مسلم کے پہلے دن کے 4 آسان مراحل", "day1Steps": ["1. غسل (مستحب): پاکیزہ آغاز کے لیے مکمل غسل کریں۔", "2. وضو سیکھیں: ہماری انٹرایکٹو وضو گائیڈ سے مشق کریں۔", "3. پہلی نماز ادا کریں: مرحلہ وار نماز گائیڈ کے ساتھ آغاز کریں۔", "4. مفت قرآن ترجمہ: اپنی زبان میں مفت قرآن کے لیے Strandgata 19 تشریف لائیں۔"], "goWuduBtn": "💧 وضو گائیڈ کھولیں ←", "goPrayerBtn": "🕌 نماز گائیڈ کھولیں ←"}, "fa": {"hubTitle": "راهنماهای تعاملی آموزشی (تصاویر واقعی و ویدیو)", "hubSub": "گام‌به‌گام با تلفظ صوتی، حکم فقهی (فرض/سنت)، پوستر قابل چاپ و مستندات قرآن و سنت بیاموزید.", "cardIslamTitle": "چگونه مسلمان شویم؟", "cardIslamSub": "معرفی، شرایط شهادتین، تلفظ صوتی و نقشه روز اول", "cardWuduTitle": "آموزش تعاملی وضو", "cardWuduSub": "۱۰ مرحله، تصاویر واقعی، دعا و پوستر دری/فارسی", "cardPrayerTitle": "شبیه‌ساز تعاملی نماز", "cardPrayerSub": "۱۲ مرحله، انتخاب نماز، قبله هارستاد ۱۴۶° و پوستر", "backToEnc": "← بازگشت به دایره‌المعارف", "prevStep": "→ مرحله قبلی", "nextStep": "مرحله بعدی ←", "stepOf": "مرحله {n} از {t}", "listenBtn": "🔊 شنیدن تلفظ", "listeningBtn": "🔊 در حال پخش...", "noSpeech": "پخش صوتی در این مرورگر در دسترس نیست؛ از متن زیر استفاده کنید.", "translitLbl": "تلفظ لاتین:", "meaningLbl": "معنی:", "proofLbl": "دلیل از قرآن و سنت:", "sourceLbl": "منبع:", "badgeFard": "فرض / رکن", "badgeWajib": "واجب", "badgeSunnah": "سنت", "badgeCond": "شرط", "showPosterBtn": "🖼️ نمایش پوستر کامل (چاپ / بزرگنمایی)", "hidePosterBtn": "✕ بستن پوستر", "dlPosterBtn": "⬇️ دانلود پوستر", "openPosterBtn": "🔍 باز کردن اندازه کامل", "printGuideBtn": "🖨️ چاپ راهنما", "videoTitle": "🎬 ویدیوی آموزشی متناسب با زبان شما", "videoLoadBtn": "▶ بارگذاری و پخش ویدیو (YouTube ایمن)", "videoNative": "توضیح صوتی به زبان انتخاب‌شده", "videoCC": "زیرنویس خودکار (CC) برای زبان شما فعال است", "videoEmpty": "هنوز لینک ویدیویی ثبت نشده است. مدیر یا امام می‌تواند لینک‌های YouTube را از «پنل مدیریت ← تنظیمات» اضافه کند.", "qiblaNote": "🧭 جهت قبله در هارستاد: ۱۴۶° جنوب شرق", "selectPrayerLbl": "نماز را برای مشاهده تعداد رکعت‌ها و حکم جهر و سر انتخاب کنید:", "rakahsLbl": "تعداد رکعت", "recitLbl": "قرائت", "tashLbl": "تشهد", "loud": "جهری (بلند)", "silent": "سری (آهسته)", "loud2Silent1": "۲ رکعت اول جهری، سوم سری", "loud2Silent2": "۲ رکعت اول جهری، سوم و چهارم سری", "after2Only": "یک تشهد (پایان رکعت دوم)", "after2AndLast": "دو تشهد (رکعت دوم و آخر)", "wuduNullTitle": "⚠️ شکننده‌های وضو (نواقض وضو)", "wuduNullItems": ["هرچه از مجاری طبیعی خارج شود (ادرار، مدفوع، باد) — مائده ۵:۶ و بخاری ۱۳۵.", "خواب عمیق که آگاهی از بین برود — ابوداود ۲۰۳.", "بیهوشی یا زوال عقل.", "خوردن گوشت شتر — صحیح مسلم ۳۶۰."], "wuduWinterTitle": "❄️ زمستان هارستاد: مسح بر جوراب ضخیم و تیمم", "wuduWinterBody": "مسح بر جوراب پاک و ضخیم (که با وضو پوشیده شده) برای مقیم ۲۴ ساعت و برای مسافر ۷۲ ساعت جایز است (صحیح مسلم ۲۷۶).", "islamHeroTitle": "خوش آمدید — چگونه به اسلام بپیوندیم؟", "islamHeroBody": "اسلام یعنی تسلیم شدن با صلح و اخلاص در برابر خالق یگانه (الله). اسلام پیام تمام پیامبران از جمله نوح، ابراهیم، موسی و عیسی (ع) را تأیید می‌کند و با پیامبر محمد ﷺ کامل می‌شود.", "islamCondTitle": "شرایط هفت‌گانه شهادتین", "islamCondIntro": "ورود به اسلام بلافاصله با گفتن صادقانه شهادتین تحقق می‌یابد. شرایط هفت‌گانه از قرآن و سنت:", "islamConds": ["1. علم به معنای آن — محمد ۴۷:۱۹.", "2. یقین بدون شک — حجرات ۴۹:۱۵؛ مسلم ۳۱.", "3. قبول قلبی و زبانی — صافات ۳۷:۳۵.", "4. انقیاد و پیروی — لقمان ۳۱:۲۲.", "5. صدق و راستی — صحیح بخاری ۱۲۸.", "6. اخلاص برای الله — بینه ۹۸:۵.", "7. محبت به الله و رسول ﷺ — بقره ۲:۱۶۵."], "shahadahTitle": "گفتن شهادتین", "shahadahMeaning": "گواهی می‌دهم که هیچ معبودی به حق جز الله نیست و گواهی می‌دهم که محمد فرستاده الله است.", "certTitle": "📜 آیا سند کاغذی شرط است؟ خدمات رایگان در هارستاد", "certBody": "سند کاغذی شرط صحت اسلام نیست. اما مرکز فرهنگی نور هارستاد (Strandgata 19) در صورت نیاز برای حج، عمره یا ازدواج، گواهی رسمی و نشست راهنمایی با امام را کاملاً رایگان ارائه می‌دهد.", "contactBtn": "✉️ تماس با مرکز فرهنگی نور هارستاد", "day1Title": "🗺️ نقشه روز اول نومسلمان (۴ گام ساده)", "day1Steps": ["1. غسل مستحب: شستشوی کامل بدن برای آغازی پاک.", "2. آموزش وضو: با راهنمای تعاملی وضو تمرین کنید.", "3. اقامه اولین نماز: گام‌به‌گام با شبیه‌ساز نماز شروع کنید.", "4. قرآن رایگان و راهنما: در Strandgata 19 نسخه رایگان به زبان خود دریافت کنید."], "goWuduBtn": "💧 رفتن به راهنمای وضو ←", "goPrayerBtn": "🕌 رفتن به شبیه‌ساز نماز ←"}, "ps": {"hubTitle": "تعاملي زده‌کړیز لارښودونه (حقیقي انځورونه او ویډیو)", "hubSub": "ګام په ګام د غږ، فقهي حکم (فرض/سنت)، د چاپ پوستر او د قرآن او سنتو له مستنداتو سره زده کړه وکړئ.", "cardIslamTitle": "اسلام ته څنګه داخل شو؟", "cardIslamSub": "پېژندنه، د شهادت شرطونه، غږ او د لومړۍ ورځې لارښود", "cardWuduTitle": "د اودس تعاملي لارښود", "cardWuduSub": "۱۰ پړاوونه، حقیقي انځورونه، دعا او پښتو پوستر", "cardPrayerTitle": "د لمانځه تعاملي لارښود", "cardPrayerSub": "۱۲ پړاوونه، د لمانځه انتخاب، د هارسټاد قبله ۱۴۶° او پوستر", "backToEnc": "← پوهنغونډ ته ستنېدل", "prevStep": "→ مخکینی پړاو", "nextStep": "بل پړاو ←", "stepOf": "پړاو {n} له {t}", "listenBtn": "🔊 تلفظ واورئ", "listeningBtn": "🔊 غږېږي...", "noSpeech": "په دې براوزر کې غږ شتون نلري؛ لاندې متن ولولئ.", "translitLbl": "لاتین تلفظ:", "meaningLbl": "معنی:", "proofLbl": "د قرآن او سنت دلیل:", "sourceLbl": "سرچینه:", "badgeFard": "فرض / رکن", "badgeWajib": "واجب", "badgeSunnah": "سنت", "badgeCond": "شرط", "showPosterBtn": "🖼️ بشپړ پوستر وګورئ (چاپ / زوم)", "hidePosterBtn": "✕ پوستر پټ کړئ", "dlPosterBtn": "⬇️ پوستر ډاونلوډ", "openPosterBtn": "🔍 بشپړ اندازه پرانیزئ", "printGuideBtn": "🖨️ لارښود چاپ کړئ", "videoTitle": "🎬 ستاسو د ژبې اړوند تشریحي ویډیو", "videoLoadBtn": "▶ ویډیو پورته او چالان کړئ (خوندي YouTube)", "videoNative": "ستاسو په ټاکلې ژبه غږیزه تشریح", "videoCC": "ستاسو ژبې ته اتومات ژباړه (CC) فعاله ده", "videoEmpty": "تر اوسه کومه ویډیو نه ده تړل شوې. مدیر کولی شي د اداري پنل ← ترتیباتو له لارې د هرې ژبې YouTube لینک زیات کړي.", "qiblaNote": "🧭 په هارسټاد کې د قبلې لوری: ۱۴۶° سویل ختیځ", "selectPrayerLbl": "د رکعتونو او قرائت لیدو لپاره لمونځ وټاکئ:", "rakahsLbl": "رکعتونه", "recitLbl": "قرائت", "tashLbl": "تشهد", "loud": "جهري (په لوړ غږ)", "silent": "سري (په کرار غږ)", "loud2Silent1": "لومړي ۲ جهري، درېیم سري", "loud2Silent2": "لومړي ۲ جهري، ۳ او ۴ سري", "after2Only": "یو تشهد (له دویم رکعت وروسته)", "after2AndLast": "دوه تشهده (دویم او وروستی رکعت)", "wuduNullTitle": "⚠️ د اودس ماتوونکي شیان", "wuduNullItems": ["هر هغه څه چې له طبیعي لارو وځي — مائده ۵:۶، بخاري ۱۳۵.", "ژور خوب چې هوش پکې لاړ شي — ابوداود ۲۰۳.", "بې هوشي یا د عقل زوال.", "د اوښ غوښه خوړل — صحیح مسلم ۳۶۰."], "wuduWinterTitle": "❄️ د هارسټاد ژمی: پر ډبلو جرابو مسح او تیمم", "wuduWinterBody": "پر پاکو او ډبلو جرابو (چې له اودس سره اغوستل شوې وي) د مقیم لپاره ۲۴ ساعته او د مسافر لپاره ۷۲ ساعته مسح روا ده (صحیح مسلم ۲۷۶).", "islamHeroTitle": "ښه راغلاست — اسلام ته څنګه داخل شو؟", "islamHeroBody": "اسلام د یوه خالق (الله) پر وړاندې په سوله او اخلاص تسلیمېدل دي. اسلام د ټولو پخوانیو پیغمبرانو لکه نوح، ابراهیم، موسی او عیسی علیهم السلام تصدیق کوي او په حضرت محمد ﷺ بشپړېږي.", "islamCondTitle": "د شهادتین اووه شرطونه", "islamCondIntro": "په اخلاص سره د شهادتین په ویلو سره انسان سمدستي مسلمانېږي. د قرآن او سنت اووه شرطونه:", "islamConds": ["1. علم (په معنی پوهېدل) — محمد ۴۷:۱۹.", "2. یقین (له شک پرته باور) — حجرات ۴۹:۱۵؛ مسلم ۳۱.", "3. قبول (په زړه او ژبه منل) — صافات ۳۷:۳۵.", "4. انقیاد (اطاعت) — لقمان ۳۱:۲۲.", "5. صدق (ریښتینولي) — بخاري ۱۲۸.", "6. اخلاص (یوازې د الله لپاره) — بینه ۹۸:۵.", "7. محبت (له الله او رسول ﷺ سره مینه) — بقره ۲:۱۶۵."], "shahadahTitle": "د شهادتین ویل", "shahadahMeaning": "زه شاهدي ورکوم چې له الله پرته بل د عبادت وړ معبود نشته او محمد ﷺ د الله استازی دی.", "certTitle": "📜 ایا کاغذي سند اړین دی؟", "certBody": "کاغذي سند د اسلام د صحت لپاره شرط نه دی. خو د هارسټاد نور کلتوري مرکز (Strandgata 19) د اړتیا په صورت کې رسمي سند او له امام سره لیدنه وړیا برابروي.", "contactBtn": "✉️ له نور کلتوري مرکز سره اړیکه", "day1Title": "🗺️ د نوي مسلمان د لومړۍ ورځې ۴ اسانه ګامونه", "day1Steps": ["1. غسل (مستحب): د پاک پیل لپاره بشپړ غسل وکړئ.", "2. اودس زده کړئ: زموږ د اودس تعاملي لارښود وکاروئ.", "3. لومړی لمونځ ادا کړئ: ګام په ګام د لمانځه لارښود تعقیب کړئ.", "4. وړیا قرآن ژباړه: په Strandgata 19 کې په خپله ژبه وړیا قرآن ترلاسه کړئ."], "goWuduBtn": "💧 د اودس لارښود پرانیزئ ←", "goPrayerBtn": "🕌 د لمانځه لارښود پرانیزئ ←"}};
  const WUDU_STEPS = [{"num": 1, "ruling": "fard", "img": "images/guides/wudu-1-hands.webp", "fallbackAudioUrl": "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3", "arabic": "بِسْمِ اللَّهِ", "translit": "Bismillāh", "proof": "«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ» (صحيح البخاري 1) • «لَا وُضُوءَ لِمَنْ لَمْ يَذْكُرِ اسْمَ اللَّهِ عَلَيْهِ» (سنن أبي داود 101 – حسن)", "source": "الفقه الميسّر في ضوء الكتاب والسنة (مجمع الملك فهد)", "title": {"nb": "Intensjon (Niyyah) & si «Bismillah»", "en": "Intention (Niyyah) & Say «Bismillah»", "ar": "النية بالقلب والتسمية (بسم الله)", "so": "Niyadda Qalbiga & «Bismillah»", "tr": "Niyet ve Besmele («Bismillah»)", "ku": "Niyet di Dil de û «Bismillah»", "ur": "دل میں نیت اور «بسم اللہ» پڑھنا", "fa": "نیت در دل و گفتن «بسم‌الله»", "ps": "په زړه کې نیت او «بسم الله» ویل"}, "desc": {"nb": "Ha en klar intensjon i hjertet om å utføre Wudu for å rense deg til bønn (intensjonen uttales ikke høyt), og si «Bismillah» (I Allahs navn) før du begynner.", "en": "Make a sincere intention in your heart to perform Wudu for prayer (not spoken aloud), and begin by saying «Bismillah» (In the name of Allah).", "ar": "استحضار نية الطهارة والوضوء في القلب (ولا يُتلفّظ بها باللسان)، ثم قول «بسم الله» قبل الشروع في الغسل.", "so": "Qalbiga ka niyeyso inaad waysaysanayso salaadda darteed, kaddibna dheh «Bismillah» intaadan bilaabin.", "tr": "Namaz için abdest almaya kalben niyet edin ve başlamadan önce «Bismillah» (Allah'ın adıyla) deyin.", "ku": "Di dilê xwe de niyeta destnimêjê ji bo nimêjê bike û berî destpêkirinê bêje «Bismillah».", "ur": "دل میں نماز کے لیے وضو کی نیت کریں (زبان سے کہنا ضروری نہیں) اور شروع کرنے سے پہلے «بسم اللہ» پڑھیں۔", "fa": "نیت وضو برای نماز را در دل حاضر کنید (بر زبان آوردن لازم نیست) و پیش از شروع بگویید «بسم‌الله».", "ps": "په زړه کې د لمانځه لپاره د اودس نیت وکړئ او له پیل مخکې «بسم الله» ووایئ."}, "meaning": {"nb": "I Allahs navn.", "en": "In the name of Allah.", "ar": "أبدأ مستعيناً باسم الله تعالى.", "so": "Magaca Alle ayaan ku bilaabayaa.", "tr": "Allah'ın adıyla.", "ku": "Bi navê Allah.", "ur": "اللہ کے نام سے (شروع کرتا ہوں)۔", "fa": "به نام خداوند.", "ps": "د الله په نوم."}}, {"num": 2, "ruling": "sunnah", "img": "images/guides/wudu-1-hands.webp", "arabic": "", "translit": "", "proof": "حديث عثمان بن عفان رضي الله عنه: «فَأَفْرَغَ عَلَى كَفَّيْهِ ثَلَاثَ مِرَارٍ فَغَسَلَهُمَا» (صحيح البخاري 159، صحيح مسلم 226)", "source": "صحيح البخاري 159 • دليل المسلم الجديد", "title": {"nb": "Vaske begge hendene til håndleddene (3 ganger)", "en": "Wash Both Hands to the Wrists (3 Times)", "ar": "غسل الكفين إلى الرسغين ثلاثاً", "so": "Dhaqidda Labada Gacmood ilaa Curcurada (3 Jeer)", "tr": "Elleri Bileklere Kadar Yıkamak (3 Kez)", "ku": "Şûştina Her Du Destan heta Zendan (3 Caran)", "ur": "دونوں ہاتھ پہنچوں تک دھونا (3 مرتبہ)", "fa": "شستن هر دو دست تا مچ (۳ بار)", "ps": "تر مړوندونو دواړه لاسونه مینځل (۳ ځله)"}, "desc": {"nb": "Vask begge hendene grundig opp til håndleddene tre ganger, og la vannet komme inn mellom fingrene (begynn med høyre hånd).", "en": "Wash both hands thoroughly up to and including the wrists three times, rubbing cleanly between the fingers (starting with the right).", "ar": "غسل الكفين إلى الرسغين ثلاث مرات مع تخليل ما بين الأصابع وتنظيفهما جيداً، والبدء باليمنى.", "so": "Si fiican u dhaq labada gacmood ilaa curcurada saddex jeer adigoo biyaha gelinaya faraha dhexdooda.", "tr": "Her iki eli bileklere kadar parmak aralarını ovuşturarak 3 kez iyice yıkayın.", "ku": "Her du destan heta zendan 3 caran baş bişo û avê bide nav tiliyan.", "ur": "دونوں ہاتھ پہنچوں تک انگلیوں کا خلال کرتے ہوئے تین مرتبہ اچھی طرح دھوئیں۔", "fa": "هر دو دست را تا مچ همراه با خلال میان انگشتان سه بار به خوبی بشویید.", "ps": "دواړه لاسونه تر مړوندونو پورې د ګوتو له خلال سره ۳ ځله ښه ومینځئ."}, "meaning": {"nb": "", "en": "", "ar": "", "so": "", "tr": "", "ku": "", "ur": "", "fa": "", "ps": ""}}, {"num": 3, "ruling": "sunnah", "img": "images/guides/wudu-2-mouth-nose.webp", "arabic": "", "translit": "", "proof": "«ثُمَّ تَمَضْمَضَ وَاسْتَنْثَرَ» (صحيح البخاري 159، صحيح مسلم 226)", "source": "صحيح البخاري 159 • الفقه الميسّر", "title": {"nb": "Skylle munnen – Madmadah (3 ganger)", "en": "Rinse the Mouth – Madmadah (3 Times)", "ar": "المضمضة ثلاث مرات", "so": "Luqluqashada Afka (3 Jeer)", "tr": "Ağza Su Vermek – Mazmaza (3 Kez)", "ku": "Devşûştin – Medmede (3 Caran)", "ur": "کلی کرنا – مضمضہ (3 مرتبہ)", "fa": "شستن دهان – مضمضه (۳ بار)", "ps": "خوله مینځل – مضمضه (۳ ځله)"}, "desc": {"nb": "Ta rent vann i høyre hånd, før det inn i munnen, skyll grundig rundt og spytt det ut. Gjenta tre ganger.", "en": "Cup clean water in your right hand, bring it into your mouth, swirl it thoroughly, and spit it out. Repeat three times.", "ar": "أخذ الماء باليد اليمنى، وإدخاله في الفم وإدارته جيداً ثم مجّه (إخراجه) ثلاث مرات (سنة عند الجمهور وواجب عند الحنابلة).", "so": "Biyo ku qaad gacanta midig, afka geli oo si fiican u luqluqo kaddibna tuf. Ku celi 3 jeer.", "tr": "Sağ elle ağza su alıp iyice çalkalayın ve tükürün. Bunu 3 kez tekrarlayın.", "ku": "Bi destê rastê avê bide devê xwe, baş bişo û derxe. 3 caran dubare bike.", "ur": "دائیں ہاتھ سے منہ میں پانی لے کر اچھی طرح گھمائیں اور کلی کر دیں۔ تین بار دہرائیں۔", "fa": "با دست راست آب در دهان گرفته، به خوبی بگردانید و بیرون بریزید. سه بار تکرار کنید.", "ps": "په ښي لاس خولې ته اوبه واچوئ، ښه یې وګرځوئ او بهر یې وغورځوئ. درې ځله یې تکرار کړئ."}, "meaning": {"nb": "", "en": "", "ar": "", "so": "", "tr": "", "ku": "", "ur": "", "fa": "", "ps": ""}}, {"num": 4, "ruling": "sunnah", "img": "images/guides/wudu-2-mouth-nose.webp", "arabic": "", "translit": "", "proof": "«وَبَالِغْ فِي الِاسْتِنْشَاقِ إِلَّا أَنْ تَكُونَ صَائِمًا» (أبو داود 142، الترمذي 788 – صحيح)", "source": "صحيح البخاري 161 • سنن أبي داود 142", "title": {"nb": "Skylle nesen – Istinshaq & Istinthar (3 ganger)", "en": "Rinse the Nose – Istinshaq (3 Times)", "ar": "الاستنشاق والاستنثار ثلاث مرات", "so": "Sandarsashada Sanka (3 Jeer)", "tr": "Burna Su Vermek – İstinşak (3 Kez)", "ku": "Pozşûştin – Îstînşaq (3 Caran)", "ur": "ناک میں پانی چڑھانا اور صاف کرنا (3 مرتبہ)", "fa": "شستن بینی – استنشاق و استنثار (۳ بار)", "ps": "پوزې ته اوبه کش کول او پاکول (۳ ځله)"}, "desc": {"nb": "Trekk vann forsiktig inn i neseborene med høyre hånd og blås det ut med venstre hånd tre ganger (vær skånsom når du faster).", "en": "Sniff clean water gently into your nostrils with the right hand and blow it out using the left hand three times (avoid inhaling deeply while fasting).", "ar": "جذب الماء إلى الأنف باليد اليمنى (استنشاق)، ثم إخراجه باليد اليسرى (استنثار) ثلاث مرات، مع عدم المبالغة للصائم.", "so": "Biyo ku jiid sanka gacanta midig kaddibna ku sii daa gacanta bidix 3 jeer (ha ku fogaan marka aad sooman tahay).", "tr": "Sağ elle burna nazikçe su çekip sol elle sümkürerek 3 kez temizleyin (oruçluyken derin çekmeyin).", "ku": "Bi destê rastê bi nermî avê bikişîne pozê xwe û bi destê çepê paqij bike 3 caran.", "ur": "دائیں ہاتھ سے نرمی سے ناک میں پانی چڑھائیں اور بائیں ہاتھ سے صاف کریں (3 بار، روزے میں مبالغہ نہ کریں)۔", "fa": "با دست راست آب را به آرامی به بینی بکشید و با دست چپ خارج کنید (۳ بار؛ در حال روزه مبالغه نکنید).", "ps": "په ښي لاس پوزې ته په نرمۍ اوبه کش کړئ او په کیڼ لاس یې پاکې کړئ (۳ ځله، د روژې پر مهال مبالغه مه کوئ)."}, "meaning": {"nb": "", "en": "", "ar": "", "so": "", "tr": "", "ku": "", "ur": "", "fa": "", "ps": ""}}, {"num": 5, "ruling": "fard", "img": "images/guides/wudu-3-face.webp", "fallbackAudioUrl": "https://cdn.islamic.network/quran/audio/128/ar.alafasy/675.mp3", "arabic": "﴿فَاغْسِلُوا وُجُوهَكُمْ﴾", "translit": "Faghsilū wujūhakum", "proof": "﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ﴾ (سورة المائدة: 6)", "source": "القرآن الكريم (المائدة: 6) • صحيح البخاري 159", "title": {"nb": "Vaske hele ansiktet (3 ganger)", "en": "Wash the Entire Face (3 Times)", "ar": "غسل الوجه كاملاً ثلاث مرات", "so": "Dhaqidda Wejiga oo Dhan (3 Jeer)", "tr": "Tüm Yüzü Yıkamak (3 Kez)", "ku": "Şûştina Hemû Rûyî (3 Caran)", "ur": "پورا چہرہ دھونا (3 مرتبہ)", "fa": "شستن کامل صورت (۳ بار)", "ps": "ټول مخ مینځل (۳ ځله)"}, "desc": {"nb": "Vask hele ansiktet fra hårfestet i pannen til undersiden av haken, og fra øre til øre (1 gang er pålagt Fard, 3 ganger er Sunnah).", "en": "Wash the entire face from the top of the forehead hairline down to the bottom of the chin, and from ear to ear (once is obligatory Fard; three times is Sunnah).", "ar": "غسل الوجه كاملاً من منابت شعر الرأس المعتاد إلى أسفل الذقن طولاً، ومن الأذن إلى الأذن عرضاً (مرة واحدة فرض، والثلاث سنة).", "so": "Dhaq wejiga oo dhan laga bilaabo timaha hore ilaa garka hoostiisa, iyo dheg ilaa dheg (1 jeer waa fard, 3 jeer waa sunno).", "tr": "Saç bitiminden çene altına ve bir kulaktan diğerine kadar tüm yüzü yıkayın (1 kez farz, 3 kez sünnettir).", "ku": "Hemû rûyê xwe ji porê eniyê heta bin çenê û ji guh heta guh bişo (1 car ferz e, 3 car sunnet e).", "ur": "پیشانی کے بالوں سے ٹھوڑی کے نیچے تک اور ایک کان سے دوسرے کان تک پورا چہرہ دھوئیں (1 بار فرض، 3 بار سنت)۔", "fa": "تمام صورت را از رستنگاه مو تا زیر چانه و از گوش تا گوش بشویید (۱ بار فرض و ۳ بار سنت است).", "ps": "ټول مخ د تندي له وېښتو تر زنې او له یوه غوږه تر بل غوږه ومینځئ (۱ ځل فرض او ۳ ځله سنت دی)."}, "meaning": {"nb": "«...så vask deres ansikter...» (Al-Ma'idah 5:6)", "en": "«...wash your faces...» (Al-Ma'idah 5:6)", "ar": "آية فرض الوضوء (سورة المائدة: 6).", "so": "«...dhaqa wejiyadiinna...» (Al-Maa'idah 5:6)", "tr": "«...yüzlerinizi yıkayın...» (Maide 5:6)", "ku": "«...rûyên xwe bişon...» (Maîde 5:6)", "ur": "«...تو اپنے چہرے دھو لو...» (المائدہ 5:6)", "fa": "«...صورت‌های خود را بشویید...» (مائده ۵:۶)", "ps": "«...نو خپل مخونه ومینځئ...» (مائده ۵:۶)"}}, {"num": 6, "ruling": "fard", "img": "images/guides/wudu-4-arms.webp", "fallbackAudioUrl": "https://cdn.islamic.network/quran/audio/128/ar.alafasy/675.mp3", "arabic": "﴿وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ﴾", "translit": "Wa aydiyakum ilal-marāfiq", "proof": "﴿وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ﴾ (سورة المائدة: 6) • «ثُمَّ غَسَلَ يَدَهُ الْيُمْنَى إِلَى الْمِرْفَقِ ثَلَاثَ مَرَّاتٍ ثُمَّ الْيُسْرَى مِثْلَ ذَلِكَ» (صحيح البخاري 159)", "source": "القرآن الكريم (المائدة: 6) • صحيح البخاري 159", "title": {"nb": "Vaske armene til og med albuene (3 ganger)", "en": "Wash Both Arms Including Elbows (3 Times)", "ar": "غسل اليدين إلى المرفقين ثلاثاً", "so": "Dhaqidda Gacmaha ilaa Xusulka (3 Jeer)", "tr": "Kolları Dirseklerle Birlikte Yıkamak (3 Kez)", "ku": "Şûştina Destan heta Enîşkan (3 Caran)", "ur": "کہنیوں سمیت دونوں بازو دھونا (3 مرتبہ)", "fa": "شستن دست‌ها تا آرنج (۳ بار)", "ps": "تر څنګلو پورې دواړه لاسونه مینځل (۳ ځله)"}, "desc": {"nb": "Vask høyre arm grundig fra fingertuppene opp til og med albuen tre ganger, og deretter venstre arm på samme måte. Pass på at ingen tørr flekk blir igjen.", "en": "Wash your right arm thoroughly from the fingertips up to and including the elbow three times, then repeat with the left arm. Ensure no dry spot remains.", "ar": "غسل اليد اليمنى من أطراف الأصابع إلى المرفقين مع إدخال المرفق في الغسل ثلاث مرات، ثم اليسرى كذلك، مع التأكد من وصول الماء لكل جزء.", "so": "Dhaq gacanta midig laga bilaabo faraha ilaa xusulka (xusulku waa ku jiraa) 3 jeer, kaddibna gacanta bidix 3 jeer.", "tr": "Önce sağ kolu parmak uçlarından dirsek dâhil 3 kez yıkayın, ardından sol kolu aynı şekilde yıkayın.", "ku": "Pêşî destê rastê ji serê tiliyan heta enîşkê (tevî enîşkê) 3 caran bişo, paşê destê çepê.", "ur": "پہلے دایاں بازو انگلیوں کے سروں سے کہنی سمیت تین بار دھوئیں، پھر بایاں بازو اسی طرح دھوئیں۔", "fa": "ابتدا دست راست را از سر انگشتان همراه با آرنج ۳ بار بشویید و سپس دست چپ را نیز ۳ بار بشویید.", "ps": "لومړی ښی لاس د ګوتو له سرونو تر څنګلې پورې (څنګله هم پکې شامله ده) ۳ ځله او بیا کیڼ لاس ۳ ځله ومینځئ."}, "meaning": {"nb": "«...og deres armer til albuene...» (Al-Ma'idah 5:6)", "en": "«...and your forearms to the elbows...» (Al-Ma'idah 5:6)", "ar": "مع إدخال المرفقين في الغسل (سورة المائدة: 6).", "so": "«...iyo gacmihiinna ilaa xusullada...»", "tr": "«...ve dirseklere kadar ellerinizi...»", "ku": "«...û destên xwe heta enîşkan...»", "ur": "«...اور کہنیوں تک اپنے ہاتھ...»", "fa": "«...و دست‌هایتان را تا آرنج‌ها...»", "ps": "«...او تر څنګلو خپل لاسونه...»"}}, {"num": 7, "ruling": "fard", "img": "images/guides/wudu-5-head.webp", "fallbackAudioUrl": "https://cdn.islamic.network/quran/audio/128/ar.alafasy/675.mp3", "arabic": "﴿وَامْسَحُوا بِرُءُوسِكُمْ﴾", "translit": "Wamsaḥū bi-ru'ūsikum", "proof": "﴿وَامْسَحُوا بِرُءُوسِكُمْ﴾ (المائدة: 6) • «فَأَقْبَلَ بِهِمَا وَأَدْبَرَ، بَدَأَ بِمُقَدَّمِ رَأْسِهِ حَتَّى ذَهَبَ بِهِمَا إِلَى قَفَاهُ ثُمَّ رَدَّهُمَا» (صحيح البخاري 185)", "source": "القرآن الكريم (المائدة: 6) • صحيح البخاري 185", "title": {"nb": "Stryke over hodet én gang (Masah)", "en": "Wipe Over the Head Once (Masah)", "ar": "مسح الرأس مرة واحدة", "so": "Masaxidda Madaxa (1 Jeer)", "tr": "Başı Meshetmek (1 Kez)", "ku": "Meshkirina Serî (1 Carê)", "ur": "سر کا مسح کرنا (1 مرتبہ)", "fa": "مسح سر (۱ بار)", "ps": "د سر مسح کول (۱ ځل)"}, "desc": {"nb": "Fukt hendene med vann, stryk dem over hele hodet fra hårfestet i pannen bakover til nakken og tilbake til pannen én gang.", "en": "Wet both hands and wipe them smoothly over the entire head from the front hairline to the nape of the neck and back to the front once.", "ar": "بَلّ اليدين بالماء ثم مسح الرأس من مقدمة الجبهة إلى قفاه ثم العودة بهما إلى المقدمة مرة واحدة.", "so": "Labada gacmood biyo ku qoy oo ku masax madaxa laga bilaabo hore ilaa gadaal kaddibna soo celi 1 jeer.", "tr": "Islak ellerle başı ön saç çizgisinden enseye ve tekrar öne doğru 1 kez meshedin.", "ku": "Destên xwe şil bike û serê xwe ji pêş ve heta paş û dîsa ber bi pêş ve 1 carê mesh bike.", "ur": "گیلے ہاتھوں سے سر کے اگلے حصے سے گدی تک لے جا کر واپس آگے لاتے ہوئے 1 مرتبہ مسح کریں۔", "fa": "دست‌ها را تر کرده از جلوی سر تا پشت گردن بکشید و دوباره به جلو برگردانید (۱ بار).", "ps": "لاسونه لانده کړئ او سر له مخې تر شا او بېرته مخې ته ۱ ځل مسح کړئ."}, "meaning": {"nb": "", "en": "", "ar": "", "so": "", "tr": "", "ku": "", "ur": "", "fa": "", "ps": ""}}, {"num": 8, "ruling": "sunnah", "img": "images/guides/wudu-6-ears.webp", "arabic": "", "translit": "", "proof": "«مَسَحَ بِرَأْسِهِ وَأُذُنَيْهِ ظَاهِرِهِمَا وَبَاطِنِهِمَا» (سنن أبي داود 135، الترمذي 36 – حسن صحيح)", "source": "سنن أبي داود 135 • الفقه الميسّر", "title": {"nb": "Stryke over ørene én gang", "en": "Wipe Both Ears Once", "ar": "مسح الأذنين ظاهراً وباطناً مرة واحدة", "so": "Masaxidda Dhegaha (1 Jeer)", "tr": "Kulakları Meshetmek (1 Kez)", "ku": "Meshkirina Guhan (1 Carê)", "ur": "کانوں کا مسح کرنا (1 مرتبہ)", "fa": "مسح گوش‌ها (۱ بار)", "ps": "د غوږونو مسح کول (۱ ځل)"}, "desc": {"nb": "Bruk samme fuktighet som etter hode-masah: stryk innsiden av ørene med pekefingrene og baksiden av ørene med tomlene én gang.", "en": "Using the remaining moisture from wiping the head, gently wipe the inside folds of both ears with your index fingers and the backs of the ears with your thumbs once.", "ar": "بما تبقّى من بلل مسح الرأس، يُدخل السبابتين في صماخَي الأذنين ويمسح ظاهرهما بالإبهامين مرة واحدة.", "so": "Qoyaankii madaxa ku masax gudaha dhegaha adigoo adeegsanaya murdisada, dibaddana suulka 1 jeer.", "tr": "Baş meshinden kalan nemle işaret parmaklarıyla kulak içini, başparmaklarla kulak arkasını 1 kez meshedin.", "ku": "Bi şilahiya serî, hundirê guhan bi tiliyên nîşanê û pişt wan bi tiliyên beranî 1 carê mesh bike.", "ur": "سر کے مسح کی نمی سے شہادت کی انگلیوں سے کانوں کے اندر اور انگوٹھوں سے باہر 1 بار مسح کریں۔", "fa": "با رطوبت مسح سر، داخل گوش‌ها را با انگشتان اشاره و پشت آن‌ها را با شست‌ها ۱ بار مسح کنید.", "ps": "د سر د مسحې په لندبل، د غوږونو دننه په شهادت ګوتو او شا یې په غټو ګوتو ۱ ځل مسح کړئ."}, "meaning": {"nb": "", "en": "", "ar": "", "so": "", "tr": "", "ku": "", "ur": "", "fa": "", "ps": ""}}, {"num": 9, "ruling": "fard", "img": "images/guides/wudu-7-feet.webp", "fallbackAudioUrl": "https://cdn.islamic.network/quran/audio/128/ar.alafasy/675.mp3", "arabic": "﴿وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ﴾", "translit": "Wa arjulakum ilal-ka'bayn", "proof": "﴿وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ﴾ (المائدة: 6) • «وَيْلٌ لِلْأَعْقَابِ مِنَ النَّارِ» (صحيح البخاري 163، صحيح مسلم 241)", "source": "القرآن الكريم (المائدة: 6) • صحيح البخاري 163", "title": {"nb": "Vaske føttene til og med anklene (3 ganger)", "en": "Wash Both Feet Including Ankles (3 Times)", "ar": "غسل الرجلين إلى الكعبين ثلاثاً", "so": "Dhaqidda Lugaha ilaa Kuraanta (3 Jeer)", "tr": "Ayakları Topuklarla Birlikte Yıkamak (3 Kez)", "ku": "Şûştina Lingan heta Gûzekan (3 Caran)", "ur": "ٹخنوں سمیت دونوں پاؤں دھونا (3 مرتبہ)", "fa": "شستن پاها تا قوزک (۳ بار)", "ps": "تر بجلکو پورې دواړه پښې مینځل (۳ ځله)"}, "desc": {"nb": "Vask høyre fot grundig opp til og med ankelkulene, inkludert hælen og mellom tærne tre ganger, og deretter venstre fot på samme måte.", "en": "Wash your right foot thoroughly up to and including the ankle bones, rubbing between the toes and washing the heel completely three times, then repeat with the left foot.", "ar": "غسل الرجل اليمنى إلى الكعبين (العظمتين الناتئتين) مع غسل العقب وتخليل ما بين الأصابع ثلاث مرات، ثم الرجل اليسرى كذلك.", "so": "Dhaq lugta midig ilaa kuraanta adigoo nadiifinaya cidhibta iyo faraha dhexdooda 3 jeer, kaddibna lugta bidix.", "tr": "Önce sağ ayağı topuk kemikleri dâhil ve parmak aralarını ovuşturarak 3 kez yıkayın, ardından sol ayağı yıkayın.", "ku": "Pêşî lingê rastê tevî gûzekê, paniyê û nav tiliyan 3 caran bişo, paşê lingê çepê.", "ur": "پہلے دایاں پاؤں ٹخنوں اور ایڑی سمیت انگلیوں کا خلال کرتے ہوئے 3 بار دھوئیں، پھر بایاں پاؤں اسی طرح دھوئیں۔", "fa": "ابتدا پای راست را همراه با قوزک، پاشنه و میان انگشتان ۳ بار بشویید و سپس پای چپ را نیز ۳ بار بشویید.", "ps": "لومړی ښۍ پښه تر بجلکو او پوندې پورې د ګوتو له خلال سره ۳ ځله او بیا کیڼه پښه ۳ ځله ومینځئ."}, "meaning": {"nb": "", "en": "", "ar": "", "so": "", "tr": "", "ku": "", "ur": "", "fa": "", "ps": ""}}, {"num": 10, "ruling": "sunnah", "img": "images/guides/wudu-1-hands.webp", "arabic": "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", "translit": "Ash-hadu an lā ilāha illallāhu waḥdahu lā sharīka lah, wa ash-hadu anna Muḥammadan 'abduhu wa rasūluh", "proof": "«مَا مِنْكُمْ مِنْ أَحَدٍ يَتَوَضَّأُ فَيُسْبِغُ الْوُضُوءَ ثُمَّ يَقُولُ: أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ... إِلَّا فُتِحَتْ لَهُ أَبْوَابُ الْجَنَّةِ الثَّمَانِيَةُ» (صحيح مسلم 234)", "source": "صحيح مسلم 234 • حصن المسلم", "title": {"nb": "Rekkefølge (Tartib) & Du'a etter Wudu", "en": "Order (Tartib) & Supplication After Wudu", "ar": "الترتيب والموالاة ودعاء ما بعد الوضوء", "so": "Isku-xigga & Ducada Waysada Kaddib", "tr": "Tertip ve Abdest Sonrası Dua", "ku": "Rêz û Duaya Piştî Destnimêjê", "ur": "ترتیب، موالات اور وضو کے بعد کی دعا", "fa": "ترتیب، موالات و دعای پس از وضو", "ps": "ترتیب او له اودس وروسته دعا"}, "desc": {"nb": "Hold rekkefølgen mellom kroppsdelene uten lange avbrudd (pålagt), og avslutt med den autentiske profetiske du'aen nedenfor.", "en": "Maintain the prescribed order continuously without long pauses between limbs (obligatory), then recite the authentic supplication below.", "ar": "مراعاة الترتيب بين الأعضاء والموالاة دون فاصل زمني طويل (فرض)، ثم يُستحب قول دعاء ما بعد الوضوء الوارد في صحيح مسلم.", "so": "Ilaali isku-xigga xubnaha iyadoon la kala goyn, kaddibna akhri ducada hoose ee saxiixa ah.", "tr": "Organları sırasıyla ve ara vermeden yıkadıktan sonra abdest bitiminde aşağıdaki sahih duayı okuyun.", "ku": "Rêza endaman bê navber biparêze û di dawiyê de duaya jêrîn bixwîne.", "ur": "اعضاء کو ترتیب سے اور بغیر لمبے وقفے کے دھونا ضروری ہے، اور اختتام پر نیچے دی گئی مسنون دعا پڑھیں۔", "fa": "رعایت ترتیب میان اعضا و پیوستگی شستشو (موالات) را حفظ کرده و در پایان دعای صحیح زیر را بخوانید.", "ps": "د غړو ترمنځ ترتیب او پرله‌پسې والی وساتئ او په پای کې لاندې مسنونه دعا ولولئ."}, "meaning": {"nb": "Jeg bevitner at det ikke finnes noen gud unntatt Allah alene uten partner, og jeg bevitner at Muhammad er Hans tjener og sendebud.", "en": "I bear witness that none has the right to be worshipped except Allah alone without partner, and I bear witness that Muhammad is His servant and Messenger.", "ar": "أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله (ويُستحب زيادة: اللهم اجعلني من التوابين واجعلني من المتطهرين).", "so": "Waxaan qirayaa inuusan jirin Ilaah xaq lagu caabudo Allaah keligiis mooyee, Muxammadna yahay addoonkiisii iyo rasuulkiisii.", "tr": "Şahitlik ederim ki Allah'tan başka ilah yoktur, O tektir ve ortağı yoktur; Muhammed O'nun kulu ve elçisidir.", "ku": "Ez şahidiyê didim ku ji Allahê yekta pê ve tu îlah nîne û Muhemmed bendeyê Wî û qasidê Wî ye.", "ur": "میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں وہ اکیلا ہے اس کا کوئی شریک نہیں، اور محمد ﷺ اس کے بندے اور رسول ہیں۔", "fa": "گواهی می‌دهم که معبودی به حق جز الله نیست، یگانه و بی‌شریک است، و گواهی می‌دهم که محمد بنده و فرستاده اوست.", "ps": "زه شاهدي ورکوم چې له الله پرته بل د عبادت وړ معبود نشته، هغه یو دی او شریک نه لري، او محمد ﷺ د هغه بنده او استازی دی."}}];
  const PRAYER_STEPS = [{"num": 1, "ruling": "cond", "img": "images/guides/prayer-2-qiyam.webp", "fallbackAudioUrl": "https://cdn.islamic.network/quran/audio/128/ar.alafasy/151.mp3", "arabic": "﴿فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ﴾", "translit": "Fa-walli wajhaka shaṭral-Masjidil-Ḥarām", "proof": "﴿فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ﴾ (البقرة: 144) • «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ» (صحيح البخاري 1)", "source": "القرآن الكريم (البقرة: 144) • الفقه الميسّر", "title": {"nb": "Vende mot Qibla, stå oppreist & intensjon", "en": "Face Qibla, Stand Upright & Intention", "ar": "استقبال القبلة والقيام واستحضار النية", "so": "U Jeedidda Qiblada, Istaagga & Niyadda", "tr": "Kıbleye Yönelmek, Kıyam ve Niyet", "ku": "Berê xwe dayîna Qibleyê û Niyet", "ur": "استقبالِ قبلہ، قیام اور نیت", "fa": "رو به قبله ایستادن و نیت", "ps": "قبلې ته مخامخ ودرېدل او نیت"}, "desc": {"nb": "Sørg for gyldig Wudu og rene klær/bønneplass. Stå vendt mot Qibla (i Harstad: 146° sørøst) med intensjon i hjertet om hvilken bønn du skal be.", "en": "Ensure you have Wudu and a clean place/clothing. Stand upright facing Qibla (in Harstad: 146° SE) with the intention in your heart for the specific prayer.", "ar": "التأكد من الطهارة وستر العورة، ثم الوقوف متجهاً إلى القبلة (في هارستاد: 146° جنوب شرق) واستحضار نية الصلاة المعينة في القلب.", "so": "Hubi waysadaada iyo nadiifnimada. U istaag dhanka Qiblada (Harstad: 146° SE) adigoo qalbiga ka niyaysanaya salaadda.", "tr": "Abdestli ve temiz olarak Kıbleye (Harstad'da 146° GD) dönün ve kılacağınız namaza kalben niyet edin.", "ku": "Bi destnimêj û paqijî berê xwe bide Qibleyê (li Harstad: 146° BR) û di dilê xwe de niyeta nimêjê bike.", "ur": "باوضو اور پاک لباس و جگہ کے ساتھ قبلہ رخ (ہارسٹاڈ: 146° جنوب مشرق) کھڑے ہوں اور دل میں مطلوبہ نماز کی نیت کریں۔", "fa": "با وضو و لباس و جای پاک، رو به قبله (در هارستاد: ۱۴۶° جنوب شرق) بایستید و نیت نماز را در دل حاضر کنید.", "ps": "په اودس او پاک ځای کې قبلې ته (هارسټاد: ۱۴۶° سویل ختیځ) مخامخ ودرېږئ او په زړه کې د ټاکلي لمانځه نیت وکړئ."}, "meaning": {"nb": "«Vend derfor ditt ansikt mot Den hellige moské (Ka'bah)» (Al-Baqarah 2:144).", "en": "«So turn your face toward al-Masjid al-Haram» (Al-Baqarah 2:144).", "ar": "شرط استقبال القبلة مع القدرة (سورة البقرة: 144).", "so": "«U jeedi wejigaaga dhanka Masjidka Xaramka» (Al-Baqarah 2:144).", "tr": "«Yüzünü Mescid-i Harâm yönüne çevir» (Bakara 2:144).", "ku": "«Rûyê xwe bizivirîne aliyê Mescîda Heram» (Beqere 2:144).", "ur": "«پس اپنا رخ مسجد حرام کی طرف پھیر لو» (البقرہ 2:144)۔", "fa": "«پس روی خود را به سوی مسجدالحرام بگردان» (بقره ۲:۱۴۴).", "ps": "«نو خپل مخ د مسجد حرام لوري ته وګرځوه» (بقره ۲:۱۴۴)."}}, {"num": 2, "ruling": "fard", "img": "images/guides/prayer-1-takbir.webp", "arabic": "اللَّهُ أَكْبَرُ", "translit": "Allāhu Akbar", "proof": "«إِذَا قُمْتَ إِلَى الصَّلَاةِ فَكَبِّرْ» (صحيح البخاري 757، صحيح مسلم 397)", "source": "صحيح البخاري 757 • صفة صلاة النبي ﷺ", "title": {"nb": "Åpningstakbir (Takbirat al-Ihram)", "en": "Opening Takbir (Takbirat al-Ihram)", "ar": "تكبيرة الإحرام (افتتاح الصلاة)", "so": "Takbiirta Xirashada (Takbiiratul Ixraam)", "tr": "İftitah Tekbiri (Başlangıç Tekbiri)", "ku": "Tekbîra Îhramê", "ur": "تکبیرِ تحریمہ", "fa": "تکبیرة الاحرام", "ps": "تکبیر تحریمه"}, "desc": {"nb": "Løft begge åpne hender til skulder- eller ørehøyde med håndflatene vendt mot Qibla og si «Allahu Akbar». Dermed har du trådt inn i bønnen.", "en": "Raise both open hands to shoulder or ear level with palms facing Qibla and say «Allahu Akbar». This officially begins the prayer.", "ar": "رفع اليدين حذو المنكبين أو الأذنين مبسوطتي الأصابع مستقبلتين القبلة مع قول «الله أكبر»؛ وبها يدخل المصلي في الصلاة.", "so": "Kor u qaad labada gacmood ilaa garbahaa ama dhegaha adigoo leh «Allaahu Akbar». Sidaas ayaad salaadda ku gashay.", "tr": "Ellerinizi avuç içleri Kıbleye dönük şekilde omuz veya kulak hizasına kaldırıp «Allahu Ekber» diyerek namaza başlayın.", "ku": "Her du destan heta milan an guhan rake û bêje «Allahu Ekber». Bi vê yekê tu dikevî nimêjê.", "ur": "دونوں ہاتھ کندھوں یا کانوں تک اٹھائیں، ہتھیلیاں قبلہ رخ ہوں اور «اللہ اکبر» کہہ کر نماز شروع کریں۔", "fa": "هر دو دست را تا برابر شانه‌ها یا گوش‌ها رو به قبله بالا برده و «الله اکبر» بگویید تا وارد نماز شوید.", "ps": "دواړه لاسونه تر اوږو یا غوږونو پورته کړئ، ورغوي قبلې ته وي او «الله اکبر» ووایئ."}, "meaning": {"nb": "Allah er størst.", "en": "Allah is the Greatest.", "ar": "الله أعظم وأجلّ من كل شيء.", "so": "Allaah ayaa ugu weyn.", "tr": "Allah en büyüktür.", "ku": "Allah herî mezin e.", "ur": "اللہ سب سے بڑا ہے۔", "fa": "خداوند از هر چیزی بزرگ‌تر است.", "ps": "الله تر هر څه لوی دی."}}, {"num": 3, "ruling": "fard", "img": "images/guides/prayer-2-qiyam.webp", "audioUrl": "https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/1.mp3", "arabic": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ...", "translit": "Bismillāhir-Raḥmānir-Raḥīm. Al-ḥamdu lillāhi Rabbil-'ālamīn...", "proof": "«لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ» (صحيح البخاري 756، صحيح مسلم 394)", "source": "صحيح البخاري 756 • الفقه الميسّر", "title": {"nb": "Stå oppreist (Qiyam), Surah Al-Fatihah & kort surah", "en": "Standing (Qiyam), Surah Al-Fatihah & Short Surah", "ar": "القيام وقراءة الفاتحة وسورة قصيرة", "so": "Istaagga (Qiyaam), Al-Faatixa & Suurad Gaaban", "tr": "Kıyam, Fatiha Suresi ve Zamm-ı Sure", "ku": "Qiyam, Xwendina Fatîhe û Sûreyeke Kurt", "ur": "قیام، سورۃ الفاتحہ اور مختصر سورت", "fa": "قیام، قرائت سوره فاتحه و سوره کوتاه", "ps": "قیام، د سورت فاتحې او لنډ سورت لوستل"}, "desc": {"nb": "Legg høyre hånd over venstre hånd på brystet og fest blikket på sujud-stedet. Les stille åpningsbønn (Istiftah), deretter Surah Al-Fatihah (søyle i hver rak'ah), si «Amin», og les en kort surah (f.eks. Al-Ikhlas) i 1. og 2. rak'ah.", "en": "Place your right hand over your left on your chest and look down at the place of prostration. Recite the opening dua quietly, then Surah Al-Fatihah (a pillar in every rak'ah), say «Ameen», and recite a short surah (e.g., Al-Ikhlas) in the 1st and 2nd rak'ahs.", "ar": "وضع اليد اليمنى على اليسرى على الصدر والنظر إلى موضع السجود، ثم قراءة دعاء الاستفتاح (سنة) والاستعاذة والبسملة، ثم قراءة سورة الفاتحة (ركن في كل ركعة) وقول «آمين»، ثم سورة قصيرة في الركعتين الأولى والثانية (سنة).", "so": "Gacanta midig saar tan bidix xabadka, eeg meesha sujuudda. Akhri ducada furitaanka, kaddibna Suuradda Al-Faatixa (waa tiir) iyo suurad gaaban.", "tr": "Sağ eli sol el üzerine koyup secde yerine bakın. Sübhaneke, Eûzü-Besmele, Fatiha Suresi (her rekâtta rükündür) ve ilk iki rekâtta kısa bir sure okuyun.", "ku": "Destê rastê deyne ser yê çepê, li cihê secdeyê binêre. Duaya vekirinê, Sûreya Fatîhe (di her rekeatê de rukun e) û di du rekeatên pêşîn de sûreyeke kurt bixwîne.", "ur": "دایاں ہاتھ بائیں پر سینے پر باندھیں اور سجدے کی جگہ دیکھیں۔ ثناء، تعوذ و تسمیہ، سورۃ الفاتحہ (ہر رکعت میں رکن) اور پہلی دو رکعتوں میں کوئی مختصر سورت پڑھیں۔", "fa": "دست راست را روی دست چپ بر سینه بگذارید و به جای سجده بنگرید. دعای استفتاح، سوره فاتحه (رکن در هر رکعت) و در دو رکعت اول یک سوره کوتاه بخوانید.", "ps": "ښی لاس پر کیڼ لاس پر سینه کېږدئ او د سجدې ځای ته وګورئ. ثناء، سورت فاتحه (په هر رکعت کې رکن دی) او په لومړیو دوو رکعتونو کې یو لنډ سورت ولولئ."}, "meaning": {"nb": "I Allahs, den Nådiges, den Barmhjertiges navn. All lovprisning tilhører Allah, verdenenes Herre...", "en": "In the name of Allah, the Most Compassionate, the Most Merciful. All praise is due to Allah, Lord of the worlds...", "ar": "سورة الفاتحة أمّ الكتاب وركن أساسي في كل ركعة.", "so": "Magaca Alle ee Naxariista guud iyo tan gaarka leh. Mahad oo dhan Alle ayaa iska leh...", "tr": "Rahmân ve Rahîm olan Allah'ın adıyla. Hamd âlemlerin Rabbi Allah'a mahsustur...", "ku": "Bi navê Allahê Dilovan û Mihrîban. Hemd ji bo Allahê Perwerdekarê cîhanan e...", "ur": "اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔ سب تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا رب ہے...", "fa": "به نام خداوند بخشنده مهربان. ستایش مخصوص پروردگار جهانیان است...", "ps": "د الله په نوم چې ډېر مهربان او بښونکی دی. ټوله ستاینه د الله لپاره ده چې د عالمونو پالونکی دی..."}}, {"num": 4, "ruling": "fard", "img": "images/guides/prayer-3-ruku.webp", "arabic": "سُبْحَانَ رَبِّيَ الْعَظِيمِ", "translit": "Subḥāna Rabbiyal-'Aẓīm (3×)", "proof": "«ثُمَّ ارْكَعْ حَتَّى تَطْمَئِنَّ رَاكِعًا» (صحيح البخاري 757) • «فَكَانَ يَقُولُ فِي رُكُوعِهِ: سُبْحَانَ رَبِّيَ الْعَظِيمِ» (صحيح مسلم 772)", "source": "صحيح البخاري 757 • صحيح مسلم 772", "title": {"nb": "Bøye seg i Ruku' med ro", "en": "Bowing (Ruku') with Tranquility", "ar": "الركوع والطمأنينة فيه", "so": "Rukuucda & Xasilloonida", "tr": "Rükû ve Tâdil-i Erkân", "ku": "Rukû' û Aramî", "ur": "رکوع اور اطمینان", "fa": "رکوع با آرامش و طمأنینه", "ps": "رکوع او پکې ارامي"}, "desc": {"nb": "Si «Allahu Akbar», bøy deg i 90 graders vinkel med rett rygg og hodet på linje med ryggen, grip knærne med fingrene lett spredt, og si «Subhana Rabbiyal-'Adheem» 3 ganger.", "en": "Say «Allahu Akbar» and bow at a 90-degree angle with a flat straight back and head level with your back. Grip your knees firmly and say «Subhana Rabbiyal-'Adheem» 3 times.", "ar": "التكبير «الله أكبر» ثم الانحناء بظهر مستوٍ ورأس بمحاذاة الظهر مع تمكين الكفين من الركبتين مفرّجتي الأصابع، وقول «سبحان ربي العظيم» (المرة الأولى واجبة والثلاث سنة) مع الطمأنينة.", "so": "Dheh «Allaahu Akbar», u foorarso dhabar toosan oo gacmaha ku qabo jilbaha, kaddibna dheh «Subxaana Rabbiyal Cadiim» 3 jeer.", "tr": "«Allahu Ekber» diyerek sırtınız düz ve başınız sırt hizasında olacak şekilde eğilin, dizlerinizi kavrayın ve 3 kez «Sübhâne Rabbiyel Azîm» deyin.", "ku": "Bêje «Allahu Ekber», bi pişteke rast bitewe, destan deyne ser çokan û 3 caran bêje «Subhane Rebbiyel Ezîm».", "ur": "«اللہ اکبر» کہہ کر جھکیں، کمر بالکل سیدھی اور سر کمر کے برابر ہو، گھٹنوں کو مضبوطی سے پکڑیں اور 3 بار «سبحان ربی العظیم» کہیں۔", "fa": "«الله اکبر» گفته با کمر صاف و هم‌تراز با سر خم شوید، زانوها را بگیرید و ۳ بار «سبحان ربی العظیم» بگویید.", "ps": "«الله اکبر» ووایئ، ملا سمه هواره کړئ، لاسونه پر زنګنونو کېږدئ او ۳ ځله «سبحان ربي العظیم» ووایئ."}, "meaning": {"nb": "Ære være min Herre, den Mektigste.", "en": "Glory be to my Lord, the Most Great.", "ar": "تنزيهاً وتعظيماً لربي العظيم عن كل نقص.", "so": "Waxa xumaan ka nasahan Rabbigayga Weyn.", "tr": "Yüce Rabbim her türlü noksanlıktan münezzehtir.", "ku": "Pak û bilind e Perwerdekarê min ê Mezin.", "ur": "پاک ہے میرا رب عظمت والا۔", "fa": "پاک و منزه است پروردگار بزرگ من.", "ps": "پاک دی زما لوی پالونکی."}}, {"num": 5, "ruling": "fard", "img": "images/guides/prayer-4-itidal.webp", "arabic": "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ — رَبَّنَا وَلَكَ الْحَمْدُ", "translit": "Sami'Allāhu liman ḥamidah — Rabbanā wa lakal-ḥamd", "proof": "«ثُمَّ ارْفَعْ حَتَّى تَعْتَدِلَ قَائِمًا» (صحيح البخاري 757، 789)", "source": "صحيح البخاري 757، 789", "title": {"nb": "Reise seg fra Ruku' (I'tidal)", "en": "Rising Upright from Ruku' (I'tidal)", "ar": "الرفع من الركوع والاعتدال قائماً", "so": "Ka Soo Kicidda Rukuucda", "tr": "Rükûdan Doğrulmak (Kavme)", "ku": "Rabûna ji Rukûyê (Î'tîdal)", "ur": "رکوع سے اٹھنا اور سیدھا کھڑا ہونا (قومہ)", "fa": "برخاستن از رکوع و ایستادن کامل", "ps": "له رکوع پورته کېدل او نېغ درېدل"}, "desc": {"nb": "Rett deg helt opp fra Ruku' mens du sier «Sami'Allahu liman hamidah», og når du står helt oppreist i ro, si «Rabbana wa lakal hamd».", "en": "Rise fully upright from Ruku' saying «Sami'Allahu liman hamidah», and once standing completely straight and still, say «Rabbana wa lakal hamd».", "ar": "الرفع من الركوع قائلاً «سمع الله لمن حمده» (للإمام والمنفرد)، فإذا استوى قائماً واطمأنّ قال: «ربنا ولك الحمد».", "so": "Ka soo kac rukuucda adigoo leh «Samicallaahu liman xamidah», markaad toostana dheh «Rabbanaa wa lakal xamd».", "tr": "«Semiallahu limen hamideh» diyerek tam doğrulun ve ayakta sakinleşince «Rabbenâ ve lekel hamd» deyin.", "ku": "Bi gotina «Semîallahu lîmen hemîdeh» rast rabe û gava rast rawestayî bêje «Rebbena we lekel hemd».", "ur": "«سمع اللہ لمن حمدہ» کہتے ہوئے بالکل سیدھے کھڑے ہو جائیں اور اطمینان سے «ربنا ولک الحمد» کہیں۔", "fa": "با گفتن «سمع الله لمن حمده» کاملاً راست بایستید و پس از آرامش بگویید «ربنا و لک الحمد».", "ps": "«سمع الله لمن حمده» ووایئ او بشپړ نېغ ودرېږئ، بیا «ربنا ولک الحمد» ووایئ."}, "meaning": {"nb": "Allah hører den som lovpriser Ham. Vår Herre, all lovprisning tilhører Deg.", "en": "Allah hears the one who praises Him. Our Lord, to You belongs all praise.", "ar": "يستجيب الله لمن أثنى عليه؛ لك الحمد كله يا ربنا.", "so": "Allaah wuu maqlaa ciddii mahadisa. Rabbigeennow mahad adigaa leh.", "tr": "Allah kendisine hamd edeni işitir. Rabbimiz, hamd yalnız sanadır.", "ku": "Allah dengê kesê ku pesnê Wî dide dibihîze. Ey Perwerdekarê me, hemd ji Te re ye.", "ur": "اللہ نے اس کی سن لی جس نے اس کی تعریف کی۔ اے ہمارے رب! تمام تعریفیں تیرے ہی لیے ہیں۔", "fa": "خداوند سخن کسی را که او را می‌ستاید می‌شنود. پروردگارا، ستایش از آن توست.", "ps": "الله د هغه چا واورېدل چې ستاینه یې وکړه. زموږ پالونکیه! ټوله ستاینه ستا لپاره ده."}}, {"num": 6, "ruling": "fard", "img": "images/guides/prayer-5-sujud.webp", "arabic": "سُبْحَانَ رَبِّيَ الْأَعْلَى", "translit": "Subḥāna Rabbiyal-A'lā (3×)", "proof": "«أُمِرْتُ أَنْ أَسْجُدَ عَلَى سَبْعَةِ أَعْظُمٍ: عَلَى الْجَبْهَةِ وَأَشَارَ بِيَدِهِ عَلَى أَنْفِهِ، وَالْيَدَيْنِ، وَالرُّكْبَتَيْنِ، وَأَطْرَافِ الْقَدَمَيْنِ» (صحيح البخاري 812)", "source": "صحيح البخاري 812 • صحيح مسلم 772", "title": {"nb": "Første nedsenkning (Sujud) på 7 punkter", "en": "First Prostration (Sujud) on 7 Bones", "ar": "السجود الأول على الأعضاء السبعة", "so": "Sujuudda Koowaad (7-da Xubnood)", "tr": "Birinci Secde (Yedi Aza Üzerine)", "ku": "Secdeya Yekem (Li ser 7 Endaman)", "ur": "پہلا سجدہ (سات اعضاء پر)", "fa": "سجده اول بر هفت عضو", "ps": "لومړۍ سجده (پر اوو اندامونو)"}, "desc": {"nb": "Si «Allahu Akbar» og gå ned i Sujud slik at 7 punkter berører gulvet: panne + nese, begge håndflater, begge knær og tærne på begge føtter (hold albuene løftet fra gulvet). Si «Subhana Rabbiyal-A'la» 3 ganger.", "en": "Say «Allahu Akbar» and prostrate with 7 bones touching the mat: forehead & nose, both palms, both knees, and toes of both feet (keep forearms raised off the floor). Say «Subhana Rabbiyal-A'la» 3 times.", "ar": "التكبير «الله أكبر» والنزول للسجود على الأعضاء السبعة: الجبهة مع الأنف، والكفين، والركبتين، وأطراف القدمين (مع رفع المرفقين عن الأرض)، وقول «سبحان ربي الأعلى» ثلاث مرات باطمئنان.", "so": "Dheh «Allaahu Akbar» oo ku sujuud 7-da xubnood (weji/san, gacmo, jilbo, faraha cagaha) adigoo suxullada kor u qaadaya. Dheh «Subxaana Rabbiyal Aclaa» 3 jeer.", "tr": "«Allahu Ekber» diyerek alın-burun, eller, dizler ve ayak parmakları yere değecek şekilde secde edin (dirsekleri yerden kaldırın) ve 3 kez «Sübhâne Rabbiyel A'lâ» deyin.", "ku": "Bêje «Allahu Ekber» û li ser 7 endaman (enî û poz, dest, çok, tiliyên lingan) secde bike û 3 caran bêje «Subhane Rebbiyel E'la».", "ur": "«اللہ اکبر» کہہ کر سات اعضاء (پیشانی و ناک، دونوں ہتھیلیاں، دونوں گھٹنے اور پاؤں کی انگلیاں) پر سجدہ کریں، کہنیاں زمین سے اوپر رکھیں اور 3 بار «سبحان ربی الاعلیٰ» کہیں۔", "fa": "«الله اکبر» گفته بر هفت عضو (پیشانی و بینی، دو کف دست، دو زانو و انگشتان دو پا) سجده کنید (آرنج‌ها را از زمین بلند نگه دارید) و ۳ بار «سبحان ربی الاعلی» بگویید.", "ps": "«الله اکبر» ووایئ او پر اوو اندامونو (تندی او پوزه، دواړه لاسونه، زنګنونه او د پښو ګوتې) سجده وکړئ او ۳ ځله «سبحان ربي الأعلى» ووایئ."}, "meaning": {"nb": "Ære være min Herre, den Høyeste.", "en": "Glory be to my Lord, the Most High.", "ar": "تنزيهاً لربي الأعلى فوق خلقه قدراً وذاتاً وقهراً.", "so": "Waxa xumaan ka nasahan Rabbigayga Sare.", "tr": "En Yüce olan Rabbim noksanlıklardan münezzehtir.", "ku": "Pak û bilind e Perwerdekarê min ê Herî Bilind.", "ur": "پاک ہے میرا رب سب سے بلند و بالا۔", "fa": "پاک و منزه است پروردگار بلندمرتبه من.", "ps": "پاک دی زما تر ټولو لوړ پالونکی."}}, {"num": 7, "ruling": "fard", "img": "images/guides/prayer-6-jalsa.webp", "arabic": "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي", "translit": "Rabbighfir lī, Rabbighfir lī", "proof": "«ثُمَّ ارْفَعْ حَتَّى تَطْمَئِنَّ جَالِسًا» (صحيح البخاري 757) • «وَكَانَ يَقُولُ بَيْنَ السَّجْدَتَيْنِ: رَبِّ اغْفِرْ لِي» (أبو داود 874، ابن ماجه 897 – صحيح)", "source": "صحيح البخاري 757 • سنن ابن ماجه 897", "title": {"nb": "Sitte rolig mellom de to Sujud (Jalsa)", "en": "Sitting Between the Two Prostrations (Jalsa)", "ar": "الجلوس بين السجدتين والاطمئنان فيه", "so": "Fadhiga Labada Sujuud Dhexdooda", "tr": "İki Secde Arasında Oturuş (Celse)", "ku": "Rûniştina Nav Du Secdeyan (Celse)", "ur": "جلسہ (دو سجدوں کے درمیان بیٹھنا)", "fa": "نشستن میان دو سجده", "ps": "د دوو سجدو منځ کې کېناستل"}, "desc": {"nb": "Si «Allahu Akbar» og sett deg oppreist med ro (gjerne på venstre fot med høyre fot oppreist), legg hendene på lårene/knærne og si «Rabbighfir li».", "en": "Say «Allahu Akbar» and sit upright calmly with hands resting on your thighs/knees, pausing briefly while saying «Rabbighfir li».", "ar": "التكبير «الله أكبر» والرفع والجلوس باطمئنان (مفترشاً اليسرى وناصباً اليمنى) مع وضع اليدين على الفخذين أو الركبتين، وقول «رب اغفر لي، رب اغفر لي».", "so": "Dheh «Allaahu Akbar» oo fadhiiso si xasilloon adigoo gacmaha saaraya bowdyaha oo leh «Rabbighfir lii».", "tr": "«Allahu Ekber» diyerek sakin biçimde oturun, elleri uyluklara/dizlere koyun ve «Rabbiğfirlî» deyin.", "ku": "Bêje «Allahu Ekber» û bi aramî rûne, destan deyne ser ranan û bêje «Rebbîxfîr lî».", "ur": "«اللہ اکبر» کہہ کر اطمینان سے بیٹھ جائیں، ہاتھ رانوں یا گھٹنوں پر رکھیں اور «رب اغفر لی» کہیں۔", "fa": "«الله اکبر» گفته با آرامش بنشینید، دست‌ها را بر ران‌ها بگذارید و بگویید «رب اغفر لی».", "ps": "«الله اکبر» ووایئ، په ارامۍ کېنئ، لاسونه پر ورنونو کېږدئ او «رب اغفر لي» ووایئ."}, "meaning": {"nb": "Min Herre, tilgi meg.", "en": "My Lord, forgive me.", "ar": "يا رب اعفُ عني واغفر لي ذنوبي.", "so": "Rabbigayow ii dembi dhaaf.", "tr": "Rabbim beni bağışla.", "ku": "Ey Perwerdekarê min, min bibexşîne.", "ur": "اے میرے رب! مجھے معاف فرما دے۔", "fa": "پروردگارا مرا بیامرز.", "ps": "ای زما پالونکیه! ما وبښه."}}, {"num": 8, "ruling": "fard", "img": "images/guides/prayer-5-sujud.webp", "arabic": "سُبْحَانَ رَبِّيَ الْأَعْلَى", "translit": "Subḥāna Rabbiyal-A'lā (3×)", "proof": "«ثُمَّ اسْجُدْ حَتَّى تَطْمَئِنَّ سَاجِدًا» (صحيح البخاري 757)", "source": "صحيح البخاري 757", "title": {"nb": "Andre nedsenkning (Sujud)", "en": "Second Prostration (Sujud)", "ar": "السجود الثاني", "so": "Sujuudda Labaad", "tr": "İkinci Secde", "ku": "Secdeya Duyem", "ur": "دوسرا سجدہ", "fa": "سجده دوم", "ps": "دویمه سجده"}, "desc": {"nb": "Si «Allahu Akbar» og utfør den andre Sujud på nøyaktig samme måte som den første, og si «Subhana Rabbiyal-A'la» 3 ganger. Dermed er 1. rak'ah fullført.", "en": "Say «Allahu Akbar» and perform the second prostration identically to the first, saying «Subhana Rabbiyal-A'la» 3 times. This completes the 1st rak'ah.", "ar": "التكبير «الله أكبر» وأداء السجدة الثانية على الأعضاء السبعة تماماً كالأولى، وقول «سبحان ربي الأعلى» ثلاث مرات؛ وبذلك تكتمل الركعة الأولى.", "so": "Dheh «Allaahu Akbar» oo samee sujuudda labaad sidii tii hore, dhehna «Subxaana Rabbiyal Aclaa» 3 jeer. Sidaas ayay rakcadda 1-aad ku dhammaatay.", "tr": "«Allahu Ekber» diyerek birinci secde gibi tekrar secde edin ve 3 kez «Sübhâne Rabbiyel A'lâ» deyin. Böylece 1. rekât tamamlanır.", "ku": "Bêje «Allahu Ekber» û wek secdeya yekem dîsa secde bike û 3 caran bêje «Subhane Rebbiyel E'la». Bi vê rekeata 1. diqede.", "ur": "«اللہ اکبر» کہہ کر پہلے سجدے کی طرح دوسرا سجدہ کریں اور 3 بار «سبحان ربی الاعلیٰ» کہیں۔ یوں پہلی رکعت مکمل ہو گئی۔", "fa": "«الله اکبر» گفته همانند سجده اول دوباره سجده کنید و ۳ بار «سبحان ربی الاعلی» بگویید. بدین ترتیب رکعت اول کامل شد.", "ps": "«الله اکبر» ووایئ او د لومړۍ سجدې په څېر دویمه سجده وکړئ او ۳ ځله «سبحان ربي الأعلى» ووایئ. په دې سره لومړی رکعت بشپړ شو."}, "meaning": {"nb": "Ære være min Herre, den Høyeste.", "en": "Glory be to my Lord, the Most High.", "ar": "تنزيهاً لربي الأعلى.", "so": "Waxa xumaan ka nasahan Rabbigayga Sare.", "tr": "Yüce Rabbim noksanlıklardan münezzehtir.", "ku": "Pak e Perwerdekarê min ê Herî Bilind.", "ur": "پاک ہے میرا رب سب سے بلند۔", "fa": "پاک و منزه است پروردگار بلندمرتبه من.", "ps": "پاک دی زما لوړ پالونکی."}}, {"num": 9, "ruling": "fard", "img": "images/guides/prayer-2-qiyam.webp", "arabic": "اللَّهُ أَكْبَرُ", "translit": "Allāhu Akbar", "proof": "«ثُمَّ افْعَلْ ذَلِكَ فِي صَلَاتِكَ كُلِّهَا» (صحيح البخاري 757، 776)", "source": "صحيح البخاري 757، 776 • الفقه الميسّر", "title": {"nb": "Reise seg til 2. rak'ah (og 3./4. rak'ah)", "en": "Standing for 2nd Rak'ah (and Rak'ahs 3 & 4)", "ar": "القيام للركعة الثانية (وأحكام الثالثة والرابعة)", "so": "U Istaagga Rakcadda 2-aad (iyo 3/4)", "tr": "2. Rekâta (ve 3./4. Rekâtlara) Kalkmak", "ku": "Rabûna ji bo Rekeata 2. (û 3/4)", "ur": "دوسری رکعت کے لیے کھڑا ہونا (اور تیسری/چوتھی رکعت)", "fa": "برخاستن برای رکعت دوم (و رکعت‌های سوم و چهارم)", "ps": "دویم رکعت ته پورته کېدل (او درېیم/څلورم رکعت)"}, "desc": {"nb": "Si «Allahu Akbar» og reis deg til 2. rak'ah. Gjenta steg 3–8 (Al-Fatihah + kort surah, Ruku', I'tidal og to Sujud). I 3. og 4. rak'ah (Dhuhr, Asr, Maghrib, Isha) leses kun Surah Al-Fatihah stille.", "en": "Say «Allahu Akbar» and stand for the 2nd rak'ah, repeating Steps 3–8 (Al-Fatihah + short surah, Ruku', I'tidal, two Sujuds). In the 3rd and 4th rak'ahs of Dhuhr, Asr, Maghrib, and Isha, recite only Surah Al-Fatihah silently.", "ar": "التكبير «الله أكبر» والنهوض للركعة الثانية وتكرار الخطوات (الفاتحة وسورة، الركوع، الاعتدال، السجدتين). وفي الركعتين الثالثة والرابعة (في الظهر والعصر والمغرب والعشاء) تُقرأ سورة الفاتحة فقط سراً.", "so": "Dheh «Allaahu Akbar» oo u istaag rakcadda 2-aad adigoo ku celinaya tallaabooyinka 3–8. Rakcadaha 3-aad iyo 4-aad waxaa la akhriyaa Al-Faatixa oo keliya si hoose.", "tr": "«Allahu Ekber» diyerek 2. rekâta kalkın ve 3–8. adımları tekrarlayın. Öğle, ikindi, akşam ve yatsının 3. ve 4. rekâtlarında yalnız Fatiha Suresi sessiz okunur.", "ku": "Bêje «Allahu Ekber» û rabe rekeata 2., gavên 3–8 dubare bike. Di rekeata 3. û 4. de tenê Sûreya Fatîhe bi bêdengî tê xwendin.", "ur": "«اللہ اکبر» کہہ کر دوسری رکعت کے لیے کھڑے ہوں اور مرحلہ 3 سے 8 دہرائیں۔ ظہر، عصر، مغرب اور عشاء کی تیسری اور چوتھی رکعت میں صرف سورۃ الفاتحہ آہستہ پڑھی جاتی ہے۔", "fa": "«الله اکبر» گفته برای رکعت دوم برخیزید و مراحل ۳ تا ۸ را تکرار کنید. در رکعت‌های سوم و چهارم (ظهر، عصر، مغرب و عشاء) فقط سوره فاتحه آهسته خوانده می‌شود.", "ps": "«الله اکبر» ووایئ او دویم رکعت ته ودرېږئ او ۳ تر ۸ پړاوونه تکرار کړئ. په درېیم او څلورم رکعت کې یوازې سورت فاتحه په کراره لوستل کېږي."}, "meaning": {"nb": "", "en": "", "ar": "", "so": "", "tr": "", "ku": "", "ur": "", "fa": "", "ps": ""}}, {"num": 10, "ruling": "wajib", "img": "images/guides/prayer-6-jalsa.webp", "arabic": "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", "translit": "At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt, as-salāmu 'alayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh, as-salāmu 'alaynā wa 'alā 'ibādillāhiṣ-ṣāliḥīn, ash-hadu an lā ilāha illallāhu wa ash-hadu anna Muḥammadan 'abduhu wa rasūluh", "proof": "حديث ابن مسعود رضي الله عنه في التشهد (صحيح البخاري 831، صحيح مسلم 402)", "source": "صحيح البخاري 831 • صحيح مسلم 402", "title": {"nb": "Første Tashahhud (etter 2. rak'ah)", "en": "First Tashahhud (After 2nd Rak'ah)", "ar": "التشهد الأوسط (بعد الركعة الثانية)", "so": "Ataxiyaadka Hore (Rakcadda 2-aad)", "tr": "İlk Oturuş – Teşehhüd (2. Rekât)", "ku": "Teşehhuda Yekem (Piştî Rekeata 2.)", "ur": "پہلا قعدہ اور تشہد (دوسری رکعت پر)", "fa": "تشهد اول (پس از رکعت دوم)", "ps": "لومړی تشهد (له دویم رکعت وروسته)"}, "desc": {"nb": "Etter 2. rak'ah sitter du rolig (pek gjerne forsiktig med høyre pekefinger) og leser Tashahhud. I 3- og 4-rak'ah bønner reiser du deg deretter med «Allahu Akbar» til 3. rak'ah.", "en": "After the 2nd rak'ah, sit calmly (gently raising the right index finger) and recite the Tashahhud. In 3- and 4-rak'ah prayers, then stand up saying «Allahu Akbar» for the 3rd rak'ah.", "ar": "بعد السجدة الثانية من الركعة الثانية، يجلس المصلي (مشيراً بالسبابة اليمنى) ويقرأ التشهد، ثم ينهض مكبّراً للركعة الثالثة في الصلوات الثلاثية والرباعية (واجب).", "so": "Rakcadda 2-aad kaddib fadhiiso oo akhri Ataxiyaadka (farta murdisada midig kor u qaad), kaddibna u istaag rakcadda 3-aad haddii salaaddu tahay 3 ama 4 rakcadood.", "tr": "2. rekât sonunda oturup Ettehiyyâtü duasını okuyun. 3 ve 4 rekâtlı namazlarda ardından «Allahu Ekber» diyerek 3. rekâta kalkın.", "ku": "Piştî rekeata 2. rûne û Teşehhudê bixwîne. Di nimêjên 3 û 4 rekeatî de paşê bi «Allahu Ekber» rabe rekeata 3.", "ur": "دوسری رکعت کے بعد بیٹھ کر تشہد پڑھیں۔ تین یا چار رکعت والی نمازوں میں اس کے بعد «اللہ اکبر» کہہ کر تیسری رکعت کے لیے کھڑے ہو جائیں۔", "fa": "پس از رکعت دوم بنشینید و تشهد را بخوانید. در نمازهای ۳ و ۴ رکعتی سپس با «الله اکبر» برای رکعت سوم برخیزید.", "ps": "له دویم رکعت وروسته کېنئ او تشهد ولولئ. په ۳ او ۴ رکعتي لمونځونو کې بیا د «الله اکبر» په ویلو درېیم رکعت ته پورته شئ."}, "meaning": {"nb": "All ære, bønn og gode ord tilhører Allah. Fred, Allahs nåde og velsignelser være over deg, o Profet. Fred være over oss og Allahs rettskafne tjenere. Jeg bevitner at det ikke er noen gud unntatt Allah, og at Muhammad er Hans tjener og sendebud.", "en": "All greetings, prayers, and pure words belong to Allah. Peace, mercy, and blessings of Allah be upon you, O Prophet. Peace be upon us and upon the righteous servants of Allah. I bear witness that none has the right to be worshipped except Allah, and Muhammad is His servant and Messenger.", "ar": "التعظيمات والعبادات والأقوال الصالحة كلها لله وحده، والسلام على النبي ﷺ وعلينا وعلى الصالحين، مع الشهادتين.", "so": "Salaamaha, salaadaha iyo wanaagga oo dhan Alle ayaa leh. Nabadgelyo, naxariis iyo barako korkiisa ha ahaato Nebiga...", "tr": "Bütün dil, beden ve mal ile yapılan ibadetler Allah'a mahsustur. Ey Peygamber! Allah'ın selamı, rahmeti ve bereketi senin üzerine olsun...", "ku": "Hemû rêz, nimêj û başî ji bo Allah in. Silav, rehmet û bereketa Allah li ser te be ey Pêxember...", "ur": "تمام قولی، بدنی اور مالی عبادتیں اللہ ہی کے لیے ہیں۔ اے نبی! آپ پر سلام اور اللہ کی رحمت و برکتیں ہوں...", "fa": "همه درودها، نمازها و پاکی‌ها از آنِ الله است. سلام و رحمت و برکات خداوند بر تو باد ای پیامبر...", "ps": "ټولې قولي، بدني او مالي عبادتونه یوازې د الله لپاره دي. ای نبي! پر تا دې د الله سلام، رحمت او برکتونه وي..."}}, {"num": 11, "ruling": "fard", "img": "images/guides/prayer-6-jalsa.webp", "arabic": "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ", "translit": "Allāhumma ṣalli 'alā Muḥammadin wa 'alā āli Muḥammad, kamā ṣallayta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka Ḥamīdun Majīd. Allāhumma bārik 'alā Muḥammadin wa 'alā āli Muḥammad, kamā bārakta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka Ḥamīdun Majīd", "proof": "حديث كعب بن عجرة رضي الله عنه (صحيح البخاري 3370) • الاستعاذة من الأربع قبل السلام (صحيح مسلم 588)", "source": "صحيح البخاري 3370 • صحيح مسلم 588", "title": {"nb": "Siste Tashahhud, Salawat Ibrahimiyyah & Du'a", "en": "Final Tashahhud, Salawat Ibrahimiyyah & Dua", "ar": "التشهد الأخير والصلاة الإبراهيمية والدعاء قبل السلام", "so": "Ataxiyaadka Dambe, Salliga & Ducada", "tr": "Son Oturuş, Salli-Bârik ve Dua", "ku": "Teşehhuda Dawî, Selewat û Dua", "ur": "آخری تشہد، درودِ ابراہیمی اور دعا", "fa": "تشهد آخر، درود ابراهیمی و دعا پیش از سلام", "ps": "وروستی تشهد، درود ابراهیمي او دعا"}, "desc": {"nb": "I siste rak'ah sitter du og leser hele Tashahhud, etterfulgt av Salawat Ibrahimiyyah (nedenfor), og det er Sunnah å be Allah om beskyttelse mot fire ting (straff i helvete, gravens prøvelse, livets/dødens prøvelser og Dajjal) før avslutningen.", "en": "In the final rak'ah, recite the full Tashahhud, followed by Salawat Ibrahimiyyah (below), and it is Sunnah to seek refuge in Allah from four trials (Hellfire, punishment of the grave, trials of life/death, and Dajjal) and make personal dua before Taslim.", "ar": "في الركعة الأخيرة يجلس المصلي ويقرأ التشهد كاملاً ثم الصلاة الإبراهيمية، ويُستحب أن يستعيذ بالله من أربع (عذاب جهنم، وعذاب القبر، وفتنة المحيا والممات، وفتنة المسيح الدجال) ثم يدعو بما شاء قبل السلام.", "so": "Rakcadda u dambeysa akhri Ataxiyaadka oo dhan, kaddibna Salliga Nebiga ﷺ (hoose), iyo ducada ka-magangalka afarta shay ka hor salaama-naqsiga.", "tr": "Son rekâtta Ettehiyyâtü'yü okuyup ardından Salli-Bârik (İbrahimiyye) salavatlarını ve Rabbenâ / dört şeyden sığınma dualarını okuyun.", "ku": "Di rekeata dawî de Teşehhudê temam bixwîne, paşê Selewatên Îbrahîmî û duayên berî silavdanê bixwîne.", "ur": "آخری رکعت میں پورا تشہد، پھر درودِ ابراہیمی پڑھیں، اور سلام سے پہلے چار چیزوں (جہنم، عذابِ قبر، زندگی و موت کے فتنے اور دجال) سے پناہ کی دعا پڑھنا سنت ہے۔", "fa": "در رکعت آخر تشهد کامل و سپس درود ابراهیمی را بخوانید و پیش از سلام از چهار فتنه (جهنم، عذاب قبر، فتنه زندگی و مرگ و دجال) به الله پناه ببرید.", "ps": "په وروستي رکعت کې بشپړ تشهد او درود ابراهیمي ولولئ او له سلام مخکې له څلورو شیانو الله ته پناه وغواړئ."}, "meaning": {"nb": "O Allah, send velsignelser og fred over Muhammad og Muhammads familie, slik Du velsignet Abraham og Abrahams familie. Sannelig, Du er Prisverdig og Ærerik.", "en": "O Allah, send Your grace, honor, and blessings upon Muhammad and the family of Muhammad, as You sent them upon Abraham and the family of Abraham. Indeed, You are Praiseworthy and Glorious.", "ar": "طلب الثناء والبركة من الله للنبي محمد ﷺ وآله كما بارك على إبراهيم وآله عليهم السلام.", "so": "Alloow naxariis iyo barako korkiisa yeel Muxammad iyo ehelkiisa sidii aad u barakaysay Ibraahim iyo ehelkiisa.", "tr": "Allah'ım! İbrahim'e ve ailesine rahmet ve bereket indirdiğin gibi Muhammed'e ve ailesine de rahmet ve bereket indir. Şüphesiz sen övgüye layık ve yücesin.", "ku": "Ya Allah, rehmet û bereketê bide ser Muhemmed û malbata wî, çawa ku te da ser Îbrahîm û malbata wî.", "ur": "اے اللہ! محمد ﷺ اور ان کی آل پر رحمت و برکت نازل فرما جیسا کہ تو نے ابراہیم اور ان کی آل پر نازل فرمائی۔ بے شک تو تعریف کے لائق اور بزرگی والا ہے۔", "fa": "خداوندا بر محمد و آل محمد درود و برکت بفرست همانگونه که بر ابراهیم و آل ابراهیم فرستادی؛ بی‌گمان تو ستوده و بزرگواری.", "ps": "ای الله! پر محمد ﷺ او د هغه پر کورنۍ رحمت او برکت نازل کړه لکه څنګه دې چې پر ابراهیم او کورنۍ یې نازل کړی دی."}}, {"num": 12, "ruling": "fard", "img": "images/guides/prayer-7-taslim.webp", "arabic": "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", "translit": "As-salāmu 'alaykum wa raḥmatullāh", "proof": "«كَانَ رَسُولُ اللَّهِ ﷺ يُسَلِّمُ عَنْ يَمِينِهِ وَعَنْ شِمَالِهِ: السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ» (صحيح مسلم 582) • أذكار بعد الصلاة (صحيح مسلم 591، 597)", "source": "صحيح مسلم 582، 591 • حصن المسلم", "title": {"nb": "Avsluttende fredshilsen (Taslim) & Adhkar etter bønn", "en": "Concluding Salam (Taslim) & Post-Prayer Adhkar", "ar": "التسليم يميناً وشمالاً وأذكار ما بعد الصلاة", "so": "Salaama-naqsiga & Adkaarta Salaadda Kaddib", "tr": "Selam Vermek ve Namaz Sonrası Tesbihat", "ku": "Silavdan (Teslîm) û Zikrên Piştî Nimêjê", "ur": "سلام پھیرنا اور نماز کے بعد کے اذکار", "fa": "سلام دادن و اذکار پس از نماز", "ps": "سلام ګرځول او له لمانځه وروسته اذکار"}, "desc": {"nb": "Snu hodet rolig til høyre og si «As-salamu 'alaykum wa rahmatullah», deretter til venstre og gjenta. Etter bønnen er det Sunnah å si «Astaghfirullah» (3×), lese Ayat al-Kursi, og si SubhanAllah (33×), Alhamdulillah (33×), Allahu Akbar (33×).", "en": "Turn your head calmly to the right saying «As-salamu 'alaykum wa rahmatullah», then to the left saying the same. After prayer, it is Sunnah to say «Astaghfirullah» (3×), recite Ayat al-Kursi, and say SubhanAllah (33×), Alhamdulillah (33×), Allahu Akbar (33×).", "ar": "الالتفات بالرأس يميناً مع قول «السلام عليكم ورحمة الله» ثم شمالاً كذلك؛ وبذلك تنتهي الصلاة. ويُسنّ بعدها قول «أستغفر الله» (3×)، و«اللهم أنت السلام ومنك السلام...»، وقراءة آية الكرسي، والتسبيح والتحميد والتكبير (33×).", "so": "U jeeso midig adigoo leh «As-salaamu calaykum wa raxmatullaah», kaddibna bidix. Salaadda kaddib dheh «Astaghfirullaah» (3×), Aayatul Kursi, iyo Tasbiixda (33×).", "tr": "Başınızı önce sağa sonra sola çevirerek «Es-selâmü aleyküm ve rahmetullah» deyin. Namazdan sonra 3 kez «Estağfirullah», Ayetel Kürsi ve 33'er tesbihat okumak sünnettir.", "ku": "Serê xwe pêşî ber bi rastê û paşê ber bi çepê bizivirîne û bêje «Es-selamu eleykum we rehmetullah». Piştî nimêjê 3× «Estexfirullah», Ayetel Kursî û 33× tesbîhat sunnet e.", "ur": "پہلے دائیں اور پھر بائیں طرف منہ پھیر کر «السلام علیکم ورحمۃ اللہ» کہیں۔ نماز کے بعد 3 بار «استغفر اللہ»، آیت الکرسی اور تسبیح فاطمہ (33 بار سبحان اللہ، الحمد للہ، اللہ اکبر) پڑھنا سنت ہے۔", "fa": "سر را ابتدا به راست و سپس به چپ برگردانده و بگویید «السلام علیکم و رحمة الله». پس از نماز ۳ بار «استغفرالله»، آیت‌الکرسی و تسبیحات (۳۳ بار) سنت است.", "ps": "سر لومړی ښي او بیا کیڼ لوري ته وګرځوئ او «السلام علیکم ورحمة الله» ووایئ. له لمانځه وروسته ۳ ځله «أستغفر الله»، آیة الکرسي او ۳۳ ځله تسبیحات سنت دي."}, "meaning": {"nb": "Fred og Allahs barmhjertighet være med dere.", "en": "May the peace and mercy of Allah be upon you.", "ar": "السلام والأمان ورحمة الله عليكم.", "so": "Nabadgelyo iyo naxariista Alle korkiinna ha ahaato.", "tr": "Allah'ın selamı ve rahmeti üzerinize olsun.", "ku": "Silav û rehmeta Allah li ser we be.", "ur": "تم پر سلامتی اور اللہ کی رحمت ہو۔", "fa": "سلام و رحمت خداوند بر شما باد.", "ps": "پر تاسو دې سلام او د الله رحمت وي."}}];
  const PRAYER_TYPES = [{"id": "fajr", "rakahs": 2, "recitKey": "loud", "tashKey": "after2Only", "name": {"nb": "Fajr", "en": "Fajr", "ar": "الفجر", "so": "Subax (Fajr)", "tr": "Sabah (Fecr)", "ku": "Beyanî (Fecr)", "ur": "فجر", "fa": "فجر (صبح)", "ps": "سهار (فجر)"}}, {"id": "dhuhr", "rakahs": 4, "recitKey": "silent", "tashKey": "after2AndLast", "name": {"nb": "Dhuhr", "en": "Dhuhr", "ar": "الظهر", "so": "Duhur", "tr": "Öğle (Zuhur)", "ku": "Nîvro (Zuhr)", "ur": "ظہر", "fa": "ظهر (پیشین)", "ps": "ماسپښین (ظهر)"}}, {"id": "asr", "rakahs": 4, "recitKey": "silent", "tashKey": "after2AndLast", "name": {"nb": "Asr", "en": "Asr", "ar": "العصر", "so": "Casar", "tr": "İkindi (Asr)", "ku": "Esr", "ur": "عصر", "fa": "عصر (دیگر)", "ps": "مازدیګر (عصر)"}}, {"id": "maghrib", "rakahs": 3, "recitKey": "loud2Silent1", "tashKey": "after2AndLast", "name": {"nb": "Maghrib", "en": "Maghrib", "ar": "المغرب", "so": "Maqrib", "tr": "Akşam (Mağrib)", "ku": "Mexrîb", "ur": "مغرب", "fa": "مغرب (شام)", "ps": "ماښام (مغرب)"}}, {"id": "isha", "rakahs": 4, "recitKey": "loud2Silent2", "tashKey": "after2AndLast", "name": {"nb": "Isha", "en": "Isha", "ar": "العشاء", "so": "Cisha", "tr": "Yatsı (İşa)", "ku": "Îşa", "ur": "عشاء", "fa": "عشاء (خفتن)", "ps": "ماسخوتن (عشاء)"}}, {"id": "jumuah", "rakahs": 2, "recitKey": "loud", "tashKey": "after2Only", "name": {"nb": "Jumuah (Fredag)", "en": "Jumuah (Friday)", "ar": "الجمعة", "so": "Jimcaha", "tr": "Cuma", "ku": "Înî (Cuma)", "ur": "جمعہ", "fa": "جمعه", "ps": "جمعه"}}];

  const state = {
    wuduStep: 0,
    prayerStep: 0,
    prayerType: "fajr",
    showWuduPoster: false,
    showPrayerPoster: false,
    loadedVideoKey: ""
  };

  function esc(s) {
    if (window.NKS_UTILS && window.NKS_UTILS.escapeHtml) return window.NKS_UTILS.escapeHtml(s);
    return String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  function resolveGuideAssetSrc(rawPath, fallbackPath) {
    const clean = (window.NKS_UTILS && typeof window.NKS_UTILS.safeMediaUrl === "function")
      ? window.NKS_UTILS.safeMediaUrl(rawPath, fallbackPath || "")
      : String(rawPath || fallbackPath || "");
    if (!clean) return "";
    if (/^(?:https?:|data:|blob:)/i.test(clean) || clean.includes("?")) return clean;
    return clean + VERSION_TAG;
  }

    function pickLangMap(v, lang) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    if (typeof v === "object") {
      if (v[lang] && String(v[lang]).trim()) return String(v[lang]);
      for (const fb of ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"]) {
        if (v[fb] && String(v[fb]).trim()) return String(v[fb]);
      }
    }
    return "";
  }

  function getGuidesCmsOverrides() {
    try {
      const st = window.NKS_STORE && typeof window.NKS_STORE.get === "function" ? window.NKS_STORE.get() : null;
      const ov = st && st.settings && st.settings.siteCms && st.settings.siteCms.guidesOverrides;
      return (ov && typeof ov === "object") ? ov : {};
    } catch { return {}; }
  }

  function getResolvedGuideUi(lang) {
    const base = GUIDE_UI[lang] || GUIDE_UI.nb;
    const ovUi = (getGuidesCmsOverrides().ui) || {};
    const out = { ...base };
    Object.keys(ovUi).forEach((k) => {
      const val = pickLangMap(ovUi[k], lang);
      if (val && String(val).trim()) out[k] = val;
    });
    return out;
  }

  function getResolvedSteps(kind) {
    const isWudu = kind === "wudu";
    const baseSteps = isWudu ? WUDU_STEPS : PRAYER_STEPS;
    const ovMap = (getGuidesCmsOverrides()[isWudu ? "wudu" : "prayer"]) || {};
    return baseSteps.map((st) => {
      const ov = ovMap[String(st.num)];
      if (!ov || typeof ov !== "object") return st;
      return {
        ...st,
        img: (ov.img && String(ov.img).trim()) ? String(ov.img).trim() : st.img,
        title: ov.title ? { ...(st.title || {}), ...ov.title } : st.title,
        desc: ov.desc ? { ...(st.desc || {}), ...ov.desc } : st.desc,
        meaning: ov.meaning ? { ...(st.meaning || {}), ...ov.meaning } : st.meaning,
        arabic: ov.arabic !== undefined ? ov.arabic : st.arabic,
        translit: ov.translit !== undefined ? ov.translit : st.translit,
        proof: ov.proof !== undefined ? ov.proof : st.proof,
        source: ov.source !== undefined ? ov.source : st.source
      };
    });
  }

  function extractYouTubeId(raw) {
    const s = String(raw || "").trim();
    if (!s) return "";
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
    const m = s.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)([A-Za-z0-9_-]{11})/i);
    return m ? m[1] : "";
  }

  let _igAudioEl = null;
  let _igAudioToken = 0;
  let _igActiveBtn = null;
  let _igActiveOrigTxt = "";
  let _igCachedVoices = [];
  const _igBlobCache = {};
  const SILENT_WAV_URI = "data:audio/wav;base64,UklGRmQBAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";
  const LINGVA_AUDIO_MIRRORS = [
    "https://lingva.ml",
    "https://lingva.lunar.icu",
    "https://translate.plausibility.cloud"
  ];

  if (typeof window.speechSynthesis !== "undefined") {
    const loadVoices = () => {
      try {
        const list = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        if (list && list.length) _igCachedVoices = list;
      } catch {}
    };
    loadVoices();
    try { window.speechSynthesis.onvoiceschanged = loadVoices; } catch {}
  }

  function getSharedAudioEl() {
    if (!_igAudioEl) {
      _igAudioEl = document.createElement("audio");
      _igAudioEl.setAttribute("referrerpolicy", "no-referrer");
      _igAudioEl.preload = "none";
      _igAudioEl.style.display = "none";
      document.body.appendChild(_igAudioEl);
    }
    return _igAudioEl;
  }

  function unlockAudioGesture(aud) {
    try {
      aud.muted = true;
      aud.src = SILENT_WAV_URI;
      const pr = aud.play();
      if (pr && typeof pr.then === "function") {
        pr.then(() => {
          try { aud.pause(); aud.muted = false; } catch {}
        }).catch(() => {
          try { aud.muted = false; } catch {}
        });
      } else {
        aud.muted = false;
      }
    } catch {
      try { aud.muted = false; } catch {}
    }
  }

  function stopGuideAudio() {
    _igAudioToken++;
    if (_igAudioEl) {
      try {
        _igAudioEl.onended = null;
        _igAudioEl.onerror = null;
        _igAudioEl.pause();
        _igAudioEl.removeAttribute("src");
        _igAudioEl.load();
      } catch {}
    }
    if (typeof window.speechSynthesis !== "undefined") {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    if (_igActiveBtn && _igActiveOrigTxt) {
      _igActiveBtn.textContent = _igActiveOrigTxt;
      _igActiveBtn.classList.remove("is-playing");
    }
    _igActiveBtn = null;
    _igActiveOrigTxt = "";
  }

  function splitArabicChunks(rawText) {
    const clean = String(rawText || "")
      .replace(/[﴿﴾۝«»"']/g, "")
      .replace(/\.{2,}|…/g, "")
      .replace(/[—–]+/g, "، ")
      .replace(/\s+/g, " ")
      .trim();
    if (!clean) return [];
    if (clean.length <= 145) return [clean];
    const parts = clean.split(/[،,.؛;]+/).map(s => s.trim()).filter(Boolean);
    const out = [];
    let buf = "";
    parts.forEach(part => {
      if (!buf) buf = part;
      else if ((buf.length + part.length + 2) <= 145) buf += "، " + part;
      else { out.push(buf); buf = part; }
    });
    if (buf) out.push(buf);
    return out.length ? out : [clean.slice(0, 145)];
  }

  async function fetchJsonTimeout(url, timeoutMs) {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const tid = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs || 4500) : null;
    try {
      const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } finally {
      if (tid) clearTimeout(tid);
    }
  }

  async function fetchLingvaChunkBlobUrl(chunkText) {
    if (_igBlobCache[chunkText]) return _igBlobCache[chunkText];
    for (const base of LINGVA_AUDIO_MIRRORS) {
      try {
        const url = `${base}/api/v1/audio/ar/${encodeURIComponent(chunkText)}`;
        const data = await fetchJsonTimeout(url, 4500);
        if (data && Array.isArray(data.audio) && data.audio.length > 200) {
          const u8 = new Uint8Array(data.audio);
          const blob = new Blob([u8], { type: "audio/mpeg" });
          const objUrl = URL.createObjectURL(blob);
          _igBlobCache[chunkText] = objUrl;
          return objUrl;
        }
      } catch {}
    }
    return "";
  }

  function waitForArabicVoice(maxWaitMs) {
    return new Promise((resolve) => {
      if (typeof window.speechSynthesis === "undefined") { resolve(null); return; }
      const pickAr = (list) => (list || []).find(v =>
        /^ar(?:[-_]|$)/i.test(v.lang || "") ||
        /\b(?:arabic|hamed|zariyah|shakir|salma|maged|laila|tarik)\b|عربي/i.test(v.name || "")
      ) || null;
      const immediate = pickAr(window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : []) || pickAr(_igCachedVoices);
      if (immediate) { resolve(immediate); return; }
      let settled = false;
      const done = (v) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(v);
      };
      const onChange = () => {
        const list = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        if (list.length) _igCachedVoices = list;
        const found = pickAr(list);
        if (found) done(found);
      };
      try { window.speechSynthesis.addEventListener("voiceschanged", onChange, { once: true }); } catch {}
      const timer = setTimeout(() => {
        const list = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        if (list.length) _igCachedVoices = list;
        done(pickAr(list));
      }, maxWaitMs || 650);
    });
  }

  function playUrlQueue(aud, urls, myToken) {
    return new Promise((resolve) => {
      let idx = 0;
      const next = () => {
        if (myToken !== _igAudioToken) { resolve(true); return; }
        if (idx >= urls.length) { resolve(true); return; }
        aud.muted = false;
        aud.onended = () => {
          if (myToken !== _igAudioToken) { resolve(true); return; }
          idx++;
          next();
        };
        aud.onerror = () => resolve(false);
        aud.src = urls[idx];
        const pr = aud.play();
        if (pr && typeof pr.catch === "function") {
          pr.catch(() => resolve(false));
        }
      };
      next();
    });
  }

  async function speakArabic(text, btnEl, ui, directAudioUrl, fallbackAudioUrl) {
    if (btnEl && _igActiveBtn === btnEl) {
      stopGuideAudio();
      return;
    }
    if (typeof window.NKS_STOP_ADHAN === "function") {
      try { window.NKS_STOP_ADHAN(); } catch {}
    }
    if (typeof window.NKS_STOP_QURAN_AUDIO === "function") {
      try { window.NKS_STOP_QURAN_AUDIO(); } catch {}
    } else {
      const qrAud = document.getElementById("qr-surah-audio");
      if (qrAud) { try { qrAud.pause(); } catch {} }
    }
    stopGuideAudio();
    const myToken = _igAudioToken;
    const chunks = splitArabicChunks(text);
    const hasDirect = !!(directAudioUrl && /^https:\/\//i.test(directAudioUrl));
    const hasFallback = !!(fallbackAudioUrl && /^https:\/\//i.test(fallbackAudioUrl));
    if (!hasDirect && !hasFallback && !chunks.length) return;

    const origTxt = btnEl ? (btnEl.dataset.origLabel || btnEl.textContent) : "";
    if (btnEl) {
      btnEl.dataset.origLabel = origTxt;
      btnEl.textContent = "⏹️ " + String(ui.listeningBtn || "Playing...").replace(/^🔊\s*/, "");
      btnEl.classList.add("is-playing");
      _igActiveBtn = btnEl;
      _igActiveOrigTxt = origTxt;
    }

    // Synchronously unlock audio element within user gesture (critical for iOS Safari & Chrome!)
    const aud = getSharedAudioEl();
    unlockAudioGesture(aud);

    const finishIfCurrent = () => {
      if (myToken === _igAudioToken) stopGuideAudio();
    };

    // TIER 1: Direct authentic reciter MP3 (e.g., Sheikh Mishary Alafasy Surah Al-Fatihah)
    if (hasDirect) {
      const okDirect = await playUrlQueue(aud, [directAudioUrl], myToken);
      if (myToken !== _igAudioToken) return;
      if (okDirect) { finishIfCurrent(); return; }
    }

    // TIER 2: Native Arabic OS/Edge/iOS/Android Voice (fast, zero-latency when Arabic voice exists!)
    const arVoice = await waitForArabicVoice(450);
    if (myToken !== _igAudioToken) return;
    if (arVoice && chunks.length) {
      const spokeOk = await new Promise((resolve) => {
        try {
          window.speechSynthesis.cancel();
          setTimeout(() => {
            if (myToken !== _igAudioToken) { resolve(true); return; }
            const utt = new SpeechSynthesisUtterance(chunks.join("، "));
            utt.lang = arVoice.lang || "ar-SA";
            utt.voice = arVoice;
            utt.rate = 0.85;
            let started = false;
            const guard = setTimeout(() => { if (!started) resolve(false); }, 2200);
            utt.onstart = () => { started = true; clearTimeout(guard); };
            utt.onend = () => { clearTimeout(guard); resolve(true); };
            utt.onerror = () => { clearTimeout(guard); resolve(false); };
            try { window.speechSynthesis.resume(); } catch {}
            window.speechSynthesis.speak(utt);
          }, 65);
        } catch {
          resolve(false);
        }
      });
      if (myToken !== _igAudioToken) return;
      if (spokeOk) { finishIfCurrent(); return; }
    }

    // TIER 3: Cloud Arabic MP3 via CORS-safe Lingva JSON Audio API -> Local Blob MP3 (works on Norwegian Windows Chrome!)
    if (chunks.length) {
      const blobUrls = [];
      let allFetched = true;
      for (const ch of chunks) {
        if (myToken !== _igAudioToken) return;
        const bUrl = await fetchLingvaChunkBlobUrl(ch);
        if (!bUrl) { allFetched = false; break; }
        blobUrls.push(bUrl);
      }
      if (myToken !== _igAudioToken) return;
      if (allFetched && blobUrls.length) {
        const okBlob = await playUrlQueue(aud, blobUrls, myToken);
        if (myToken !== _igAudioToken) return;
        if (okBlob) { finishIfCurrent(); return; }
      }
    }

    // TIER 4: Authentic Quran Recitation CDN Fallback (Sheikh Mishary Alafasy for Quranic steps)
    if (hasFallback) {
      const okFb = await playUrlQueue(aud, [fallbackAudioUrl], myToken);
      if (myToken !== _igAudioToken) return;
      if (okFb) { finishIfCurrent(); return; }
    }

    // TIER 5: Graceful fallback link (if firewall blocks cloud TTS AND OS has no Arabic voice)
    if (myToken !== _igAudioToken) return;
    stopGuideAudio();
    if (btnEl && btnEl.parentElement) {
      const existing = btnEl.parentElement.querySelector(".ig-audio-ext-fallback");
      if (!existing && chunks.length) {
        const a = document.createElement("a");
        a.className = "btn btn-outline btn-sm ig-audio-ext-fallback";
        a.href = `https://translate.google.com/?sl=ar&tl=ar&text=${encodeURIComponent(chunks.join("، "))}&op=translate`;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.style.marginInlineStart = "6px";
        a.textContent = "🔊 Google Translate ↗";
        btnEl.parentElement.appendChild(a);
      }
    }
    const msg = ui.noSpeech || "Audio playback unavailable in this browser; please follow the vocalized text below.";
    if (typeof window.NKS_TOAST === "function") window.NKS_TOAST("ℹ️ " + msg, "warn", 4500);
  }

  function resolveGuideVideo(guideKey, lang) {
    const store = window.NKS_STORE && window.NKS_STORE.get ? window.NKS_STORE.get() : {};
    const gv = (store.settings && store.settings.guideVideos && store.settings.guideVideos[guideKey]) || {};
    const nativeId = extractYouTubeId(gv[lang] || "");
    if (nativeId) return { id: nativeId, isCC: false };
    const fallbackId = extractYouTubeId(gv.ccFallback || gv.en || gv.ar || gv.nb || "");
    if (fallbackId) return { id: fallbackId, isCC: true };
    return null;
  }

  function renderVideoCardHtml(guideKey, lang, ui) {
    const vid = resolveGuideVideo(guideKey, lang);
    const vKey = `${guideKey}::${lang}`;
    if (!vid) {
      return `
        <div class="ig-video-card is-empty">
          <h4>${esc(ui.videoTitle)}</h4>
          <p class="ig-muted">${esc(ui.videoEmpty)}</p>
        </div>`;
    }
    const badgeTxt = vid.isCC ? ui.videoCC : ui.videoNative;
    const isLoaded = state.loadedVideoKey === vKey;
    const ccLang = lang === "nb" ? "no" : lang;
    const rawEmbedSrc = `https://www.youtube-nocookie.com/embed/${vid.id}?rel=0&hl=${encodeURIComponent(ccLang)}${vid.isCC ? `&cc_load_policy=1&cc_lang_pref=${encodeURIComponent(ccLang)}` : ""}`;
    const embedSrc = (window.NKS_UTILS && typeof window.NKS_UTILS.sanitizeVideoEmbedUrl === "function")
      ? (window.NKS_UTILS.sanitizeVideoEmbedUrl(rawEmbedSrc) || rawEmbedSrc)
      : rawEmbedSrc;
    return `
      <div class="ig-video-card">
        <div class="ig-video-head">
          <h4>${esc(ui.videoTitle)}</h4>
          <span class="ig-pill ${vid.isCC ? "is-cc" : "is-native"}">${esc(badgeTxt)}</span>
        </div>
        ${isLoaded ? `
          <div class="ig-video-frame-wrap">
            <iframe src="${esc(embedSrc)}" title="${esc(ui.videoTitle)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
        ` : `
          <button type="button" class="btn btn-primary ig-load-video-btn" data-ig-load-video="${esc(vKey)}">${esc(ui.videoLoadBtn)}</button>
        `}
      </div>`;
  }

  function rulingBadgeHtml(ruling, ui) {
    const map = {
      fard:   ["ig-ruling-fard", ui.badgeFard],
      wajib:  ["ig-ruling-wajib", ui.badgeWajib],
      sunnah: ["ig-ruling-sunnah", ui.badgeSunnah],
      cond:   ["ig-ruling-cond", ui.badgeCond]
    };
    const pair = map[ruling] || map.sunnah;
    return `<span class="ig-ruling-badge ${pair[0]}">${esc(pair[1])}</span>`;
  }

  function ico3d(name) {
    return `<img src="images/icon-${name}.png${VERSION_TAG}" class="nks-ico-inline" alt="" width="20" height="20" loading="lazy" />`;
  }

  function renderTopNavHtml(activeGuide, lang, ui, vis) {
    const showIslam = vis.guideEnterIslam !== false;
    const showWudu  = vis.guideWudu !== false;
    const showPray  = vis.guidePrayer !== false;
    return `
      <div class="ig-topbar">
        <button type="button" class="btn btn-outline btn-sm" data-ig-back="1">${esc(ui.backToEnc)}</button>
        <div class="ig-switch-pills">
          ${showIslam ? `<button type="button" class="filter-pill ${activeGuide === "islam" ? "active" : ""}" data-ig-open="islam">${ico3d("faith")} ${esc(ui.cardIslamTitle)}</button>` : ""}
          ${showWudu  ? `<button type="button" class="filter-pill ${activeGuide === "wudu" ? "active" : ""}" data-ig-open="wudu">${ico3d("wudu")} ${esc(ui.cardWuduTitle)}</button>` : ""}
          ${showPray  ? `<button type="button" class="filter-pill ${activeGuide === "prayer" ? "active" : ""}" data-ig-open="prayer">${ico3d("kaaba")} ${esc(ui.cardPrayerTitle)}</button>` : ""}
        </div>
      <button type="button" class="btn btn-gold btn-sm ig-booklet-btn" data-ig-booklet="${esc(activeGuide)}">${esc(IG_BOOKLET_LBL_9[lang] || IG_BOOKLET_LBL_9.nb)}</button>
      </div>`;
  }

  function renderIslamGuideHtml(lang, ui, vis) {
    const shahadahAr = "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ";
    const shahadahTr = "Ash-hadu an lā ilāha illallāh, wa ash-hadu anna Muḥammadan rasūlullāh";
    return `
      <div class="ig-shell">
        ${renderTopNavHtml("islam", lang, ui, vis)}
        <div class="ig-hero-card">
          <div class="ig-hero-img-wrap">
            <img src="${esc(resolveGuideAssetSrc((getGuidesCmsOverrides().images || {}).islamWelcome, "images/guides/islam-welcome.webp"))}" alt="${esc(ui.islamHeroTitle)}" loading="lazy" width="960" height="540" />
          </div>
          <div class="ig-hero-copy">
            <h3 class="ig-card-title-row">${ico3d("faith")} <span>${esc(ui.islamHeroTitle)}</span></h3>
            <p>${esc(ui.islamHeroBody)}</p>
          </div>
        </div>

        <div class="ig-shahadah-box">
          <h4>✨ ${esc(ui.shahadahTitle)}</h4>
          <div class="ig-arabic-display" dir="rtl" lang="ar">${esc(shahadahAr)}</div>
          <div class="ig-translit-row">
            <strong>${esc(ui.translitLbl)}</strong>
            <span dir="ltr">${esc(shahadahTr)}</span>
          </div>
          <div class="ig-meaning-row">
            <strong>${esc(ui.meaningLbl)}</strong>
            <span>${esc(ui.shahadahMeaning)}</span>
          </div>
          <div style="margin-top:10px;">
            <button type="button" class="btn btn-gold btn-sm ig-speak-btn" data-ig-speak="${esc(shahadahAr)}">${esc(ui.listenBtn)}</button>
          </div>
        </div>

        <div class="ig-section-card">
          <h4>📖 ${esc(ui.islamCondTitle)}</h4>
          <p class="ig-muted">${esc(ui.islamCondIntro)}</p>
          <ul class="ig-list">${ui.islamConds.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>

        <div class="ig-section-card ig-cert-card">
          <div class="ig-cert-flex">
            <img src="${esc(resolveGuideAssetSrc((getGuidesCmsOverrides().images || {}).islamQuran, "images/guides/islam-quran.webp"))}" alt="" class="ig-cert-thumb" loading="lazy" width="320" height="180" />
            <div style="flex:1 1 240px;">
              <h4>${esc(ui.certTitle)}</h4>
              <p>${esc(ui.certBody)}</p>
              <button type="button" class="btn btn-primary btn-sm" data-modal="modal-contact">${esc(ui.contactBtn)}</button>
            </div>
          </div>
        </div>

        <div class="ig-section-card">
          <h4>${esc(ui.day1Title)}</h4>
          <ul class="ig-list">${ui.day1Steps.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
          <div class="ig-cta-row">
            ${vis.guideWudu !== false ? `<button type="button" class="btn btn-outline btn-sm" data-ig-open="wudu">${esc(ui.goWuduBtn)}</button>` : ""}
            ${vis.guidePrayer !== false ? `<button type="button" class="btn btn-outline btn-sm" data-ig-open="prayer">${esc(ui.goPrayerBtn)}</button>` : ""}
          </div>
        </div>

        ${renderVideoCardHtml("islam", lang, ui)}
      </div>`;
  }

  function renderStepperGuideHtml(kind, lang, ui, vis) {
    const isWudu = kind === "wudu";
    const steps = getResolvedSteps(kind);
    const idx = Math.max(0, Math.min(steps.length - 1, isWudu ? state.wuduStep : state.prayerStep));
    const st = steps[idx];
    const pct = Math.round(((idx + 1) / steps.length) * 100);
    const posterOpen = isWudu ? state.showWuduPoster : state.showPrayerPoster;
    const _ovImgs = (getGuidesCmsOverrides().images) || {};
    const _ovPoster = isWudu ? _ovImgs.wuduPoster : _ovImgs.prayerPoster;
    const posterPath = _ovPoster ? resolveGuideAssetSrc(_ovPoster, "") : `images/guides/posters/${isWudu ? "wudu" : "prayer"}-poster-${lang}.webp${VERSION_TAG}`;
    const stepOfTxt = (ui.stepOf || "Step {n}/{t}").replace("{n}", String(idx + 1)).replace("{t}", String(steps.length));

    let prayerBarHtml = "";
    if (!isWudu) {
      const pObj = PRAYER_TYPES.find(x => x.id === state.prayerType) || PRAYER_TYPES[0];
      prayerBarHtml = `
        <div class="ig-qibla-strip">${esc(ui.qiblaNote)}</div>
        <div class="ig-prayer-selector">
          <div class="ig-ps-lbl">${esc(ui.selectPrayerLbl)}</div>
          <div class="filter-pills" style="margin:6px 0 10px;">
            ${PRAYER_TYPES.map(pt => `<button type="button" class="filter-pill ${pt.id === pObj.id ? "active" : ""}" data-ig-ptype="${pt.id}">${esc(pt.name[lang] || pt.name.nb)} (${pt.rakahs})</button>`).join("")}
          </div>
          <div class="ig-ps-summary">
            <span><strong>${esc(ui.rakahsLbl)}:</strong> ${pObj.rakahs}</span>
            <span><strong>${esc(ui.recitLbl)}:</strong> ${esc(ui[pObj.recitKey] || "")}</span>
            <span><strong>${esc(ui.tashLbl)}:</strong> ${esc(ui[pObj.tashKey] || "")}</span>
          </div>
        </div>`;
    }

    const dhikrBlock = st.arabic ? `
      <div class="ig-dhikr-box">
        <div class="ig-arabic-display is-step" dir="rtl" lang="ar">${esc(st.arabic)}</div>
        ${st.translit ? `<div class="ig-translit-row"><strong>${esc(ui.translitLbl)}</strong> <span dir="ltr">${esc(st.translit)}</span></div>` : ""}
        ${st.meaning[lang] ? `<div class="ig-meaning-row"><strong>${esc(ui.meaningLbl)}</strong> <span>${esc(st.meaning[lang])}</span></div>` : ""}
        <div style="margin-top:8px;">
          <button type="button" class="btn btn-gold btn-sm ig-speak-btn" data-ig-speak="${esc(st.arabic.replace(/[﴿﴾۝]/g, ""))}" ${st.audioUrl ? `data-ig-audio="${esc(st.audioUrl)}"` : ""} ${st.fallbackAudioUrl ? `data-ig-fallback="${esc(st.fallbackAudioUrl)}"` : ""}>${esc(ui.listenBtn)}</button>
        </div>
      </div>` : "";

    const wuduExtraHtml = isWudu ? `
      <div class="ig-section-card">
        <h4>${esc(ui.wuduNullTitle)}</h4>
        <ul class="ig-list">${ui.wuduNullItems.map(it => `<li>${esc(it)}</li>`).join("")}</ul>
      </div>
      <div class="ig-section-card is-winter">
        <h4>${esc(ui.wuduWinterTitle)}</h4>
        <p>${esc(ui.wuduWinterBody)}</p>
      </div>` : "";

    return `
      <div class="ig-shell">
        ${renderTopNavHtml(kind, lang, ui, vis)}
        ${prayerBarHtml}

        <div class="ig-poster-bar">
          <button type="button" class="btn btn-gold btn-sm" data-ig-toggle-poster="${kind}">${esc(posterOpen ? ui.hidePosterBtn : ui.showPosterBtn)}</button>
          <button type="button" class="btn btn-outline btn-sm" data-ig-print-poster="${esc(posterPath)}" data-ig-poster-title="${esc(isWudu ? ui.cardWuduTitle : ui.cardPrayerTitle)}">🖨️ ${esc(({
            nb: "Skriv ut plakat (A4)", en: "Print Poster (A4)", ar: "طباعة الملصق (A4)",
            ur: "پوسٹر پرنٹ کریں (A4)", fa: "چاپ پوستر (A4)", ps: "پوستر چاپ کړئ (A4)",
            so: "Daabac Boodhka (A4)", tr: "Posteri Yazdır (A4)", ku: "Posterê Çap bike (A4)"
          })[lang] || "Print Poster (A4)")}</button>
          <a href="${esc(posterPath)}" download="NKS-${kind}-${lang}.webp" class="btn btn-outline btn-sm">${esc(ui.dlPosterBtn)}</a>
          <a href="${esc(posterPath)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${esc(ui.openPosterBtn)}</a>
        </div>

        ${posterOpen ? `
          <div class="ig-poster-viewer">
            <img src="${esc(posterPath)}" alt="${esc(isWudu ? ui.cardWuduTitle : ui.cardPrayerTitle)}" width="1191" height="1588" loading="lazy" decoding="async" />
          </div>` : ""}

        <div class="ig-stepper-card">
          <div class="ig-progress-row">
            <span class="ig-step-counter">${esc(stepOfTxt)}</span>
            ${rulingBadgeHtml(st.ruling, ui)}
          </div>
          <div class="ig-progress-track"><div class="ig-progress-fill" style="width:${pct}%;"></div></div>

          <div class="ig-dots-row">
            ${steps.map((s, i) => `<button type="button" class="ig-dot-btn ${i === idx ? "active" : (i < idx ? "done" : "")}" data-ig-step="${i}" data-ig-kind="${kind}">${s.num}</button>`).join("")}
          </div>

          <div class="ig-step-main">
            <div class="ig-step-photo">
              <img src="${esc(resolveGuideAssetSrc(st.img, ""))}" alt="${esc(st.title[lang] || st.title.nb)}" width="960" height="540" loading="lazy" decoding="async" />
            </div>
            <div class="ig-step-content">
              <h3>${st.num}. ${esc(st.title[lang] || st.title.nb)}</h3>
              <p class="ig-step-desc">${esc(st.desc[lang] || st.desc.nb)}</p>
              ${dhikrBlock}
              <div class="ig-proof-box">
                <div><strong>✓ ${esc(ui.proofLbl)}</strong> <span dir="rtl" lang="ar">${esc(st.proof)}</span></div>
                <div class="ig-source-line"><strong>${esc(ui.sourceLbl)}</strong> ${esc(st.source)}</div>
              </div>
            </div>
          </div>

          <div class="ig-step-nav">
            <button type="button" class="btn btn-outline btn-sm" data-ig-step="${Math.max(0, idx - 1)}" data-ig-kind="${kind}" ${idx === 0 ? "disabled" : ""}>${esc(ui.prevStep)}</button>
            <button type="button" class="btn btn-primary btn-sm" data-ig-step="${Math.min(steps.length - 1, idx + 1)}" data-ig-kind="${kind}" ${idx === steps.length - 1 ? "disabled" : ""}>${esc(ui.nextStep)}</button>
          </div>
        </div>

        ${wuduExtraHtml}
        ${renderVideoCardHtml(kind, lang, ui)}
      </div>`;
  }

  function buildHubBannerHtml(lang, vis) {
    const ui = getResolvedGuideUi(lang);
    const showIslam = vis.guideEnterIslam !== false;
    const showWudu  = vis.guideWudu !== false;
    const showPray  = vis.guidePrayer !== false;
    if (!showIslam && !showWudu && !showPray) return "";
    return `
      <div class="ig-hub-box">
        <div class="ig-hub-head">
          <h4>✨ ${esc(ui.hubTitle)}</h4>
          <p>${esc(ui.hubSub)}</p>
        </div>
        <div class="ig-hub-grid">
          ${showIslam ? `
            <button type="button" class="ig-hub-card" data-ig-open="islam">
              <img src="${esc(resolveGuideAssetSrc((getGuidesCmsOverrides().images || {}).islamWelcome, "images/guides/islam-welcome.webp"))}" alt="" loading="lazy" width="320" height="180" />
              <div class="ig-hub-card-body">
                <strong class="ig-card-title-row">${ico3d("faith")} <span>${esc(ui.cardIslamTitle)}</span></strong>
                <span>${esc(ui.cardIslamSub)}</span>
              </div>
            </button>` : ""}
          ${showWudu ? `
            <button type="button" class="ig-hub-card" data-ig-open="wudu">
              <img src="images/guides/wudu-1-hands.webp${VERSION_TAG}" alt="" loading="lazy" width="320" height="180" />
              <div class="ig-hub-card-body">
                <strong class="ig-card-title-row">${ico3d("wudu")} <span>${esc(ui.cardWuduTitle)}</span></strong>
                <span>${esc(ui.cardWuduSub)}</span>
              </div>
            </button>` : ""}
          ${showPray ? `
            <button type="button" class="ig-hub-card" data-ig-open="prayer">
              <img src="images/guides/prayer-1-takbir.webp${VERSION_TAG}" alt="" loading="lazy" width="320" height="180" />
              <div class="ig-hub-card-body">
                <strong class="ig-card-title-row">${ico3d("kaaba")} <span>${esc(ui.cardPrayerTitle)}</span></strong>
                <span>${esc(ui.cardPrayerSub)}</span>
              </div>
            </button>` : ""}
        </div>
      </div>`;
  }

  function renderInto(container, activeGuide, lang, vis, onBack, onSwitch) {
    if (!container) return;
    const ui = getResolvedGuideUi(lang);
    const isRtl = lang === "ar" || lang === "ur" || lang === "fa" || lang === "ps";
    let htmlOut = "";
    if (activeGuide === "islam") htmlOut = renderIslamGuideHtml(lang, ui, vis);
    else if (activeGuide === "wudu") htmlOut = renderStepperGuideHtml("wudu", lang, ui, vis);
    else htmlOut = renderStepperGuideHtml("prayer", lang, ui, vis);

    container.innerHTML = htmlOut;

    const stepsForPrint = activeGuide === "wudu" ? WUDU_STEPS : (activeGuide === "prayer" ? PRAYER_STEPS : []);
    if (stepsForPrint.length) {
      const gTitle = activeGuide === "wudu" ? ui.cardWuduTitle : ui.cardPrayerTitle;
      container.dataset.printHtml = `
        <div dir="${isRtl ? "rtl" : "ltr"}" style="font-family:Cairo,Plus Jakarta Sans,sans-serif;padding:5mm;color:#000;">
          <h2 style="margin:0 0 8px;border-bottom:2px solid #000;padding-bottom:6px;">${esc(gTitle)} — Nor Kultursenter Harstad</h2>
          ${stepsForPrint.map(s => `
            <div style="margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #bbb;page-break-inside:avoid;">
              <strong>${s.num}. ${esc(s.title[lang] || s.title.nb)}</strong>
              <div style="font-size:9.3pt;margin-top:2px;">${esc(s.desc[lang] || s.desc.nb)}</div>
              ${s.arabic ? `<div dir="rtl" style="font-weight:700;margin-top:3px;">${esc(s.arabic)}</div>` : ""}
              ${s.translit ? `<div dir="ltr" style="font-size:8.6pt;color:#333;">${esc(s.translit)}</div>` : ""}
              <div style="font-size:8pt;color:#444;margin-top:2px;">${esc(s.proof)}</div>
            </div>`).join("")}
        </div>`;
    } else {
      container.dataset.printHtml = `
        <div dir="${isRtl ? "rtl" : "ltr"}" style="font-family:Cairo,Plus Jakarta Sans,sans-serif;padding:5mm;color:#000;">
          <h2 style="margin:0 0 8px;border-bottom:2px solid #000;padding-bottom:6px;">${esc(ui.islamHeroTitle)} — Nor Kultursenter Harstad</h2>
          <p>${esc(ui.islamHeroBody)}</p>
          <p dir="rtl" style="font-size:13pt;font-weight:800;margin:8px 0;">أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ</p>
          <p>${esc(ui.shahadahMeaning)}</p>
          <ul>${ui.islamConds.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>`;
    }

    container.querySelectorAll("[data-ig-back]").forEach(b => b.addEventListener("click", () => {
      stopGuideAudio();
      state.loadedVideoKey = "";
      if (typeof onBack === "function") onBack();
    }));
    container.querySelectorAll("[data-ig-open]").forEach(b => b.addEventListener("click", () => {
      stopGuideAudio();
      state.loadedVideoKey = "";
      if (typeof onSwitch === "function") onSwitch(b.dataset.igOpen);
    }));
    container.querySelectorAll("[data-ig-step]").forEach(b => b.addEventListener("click", () => {
      stopGuideAudio();
      const k = b.dataset.igKind;
      const n = parseInt(b.dataset.igStep, 10) || 0;
      if (k === "wudu") state.wuduStep = n;
      else state.prayerStep = n;
      renderInto(container, activeGuide, lang, vis, onBack, onSwitch);
      requestAnimationFrame(() => {
        const card = container.querySelector(".ig-stepper-card");
        if (card && typeof card.scrollIntoView === "function") {
          card.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (container) {
          container.scrollTop = 0;
        }
      });
    }));
    container.querySelectorAll("[data-ig-ptype]").forEach(b => b.addEventListener("click", () => {
      state.prayerType = b.dataset.igPtype || "fajr";
      renderInto(container, activeGuide, lang, vis, onBack, onSwitch);
    }));
    container.querySelectorAll("[data-ig-toggle-poster]").forEach(b => b.addEventListener("click", () => {
      if (b.dataset.igTogglePoster === "wudu") state.showWuduPoster = !state.showWuduPoster;
      else state.showPrayerPoster = !state.showPrayerPoster;
      renderInto(container, activeGuide, lang, vis, onBack, onSwitch);
    }));
    container.querySelectorAll("[data-ig-speak]").forEach(b => b.addEventListener("click", () => {
      speakArabic(b.dataset.igSpeak || "", b, ui, b.dataset.igAudio || "", b.dataset.igFallback || "");
    }));
    container.querySelectorAll("[data-ig-load-video]").forEach(b => b.addEventListener("click", () => {
      state.loadedVideoKey = b.dataset.igLoadVideo || "";
      renderInto(container, activeGuide, lang, vis, onBack, onSwitch);
    }));
    container.querySelectorAll("[data-ig-booklet]").forEach(b => b.addEventListener("click", () => {
      if (typeof window.NKS_PRINT_BOOKLET !== "function") return;
      const gKey = b.dataset.igBooklet || activeGuide;
      const gTitle = gKey === "wudu" ? ui.cardWuduTitle : (gKey === "prayer" ? ui.cardPrayerTitle : ui.cardIslamTitle);
      const isRtlG = ["ar", "ur", "fa", "ps"].includes(lang);
      let tocItems = [];
      let bodyHtml = "";
      if (gKey === "wudu" || gKey === "prayer") {
        const list = getResolvedSteps(gKey);
        tocItems = list.map(st => pickLangMap(st.title, lang));
        bodyHtml = list.map((st, idx) => `
          <div class="ig-booklet-step">
            <img src="${esc(resolveGuideAssetSrc(st.img, ""))}" alt="${esc(pickLangMap(st.title, lang))}" loading="eager" decoding="sync" />
            <div>
              <h3 style="margin:0 0 4px;font-size:11pt;color:#0b2239;">${idx + 1}. ${esc(pickLangMap(st.title, lang))}</h3>
              <p style="margin:0 0 5px;font-size:9.2pt;line-height:1.6;">${esc(pickLangMap(st.desc, lang))}</p>
              ${st.arabic ? `<div class="ig-booklet-ar" dir="rtl" lang="ar">${esc(st.arabic)}</div>` : ""}
              ${st.translit ? `<div style="font-size:8.4pt;color:#704c0c;font-style:italic;" dir="ltr">${esc(st.translit)}</div>` : ""}
              ${pickLangMap(st.meaning, lang) ? `<div style="font-size:8.4pt;color:#334155;margin-top:2px;">${esc(pickLangMap(st.meaning, lang))}</div>` : ""}
              ${st.proof ? `<div style="font-size:8pt;color:#475569;margin-top:3px;">${esc(st.proof)}${st.source ? ` (${esc(st.source)})` : ""}</div>` : ""}
            </div>
          </div>`).join("");
      } else {
        const shahadahAr = "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ";
        const shahadahTr = "Ash-hadu an lā ilāha illallāh, wa ash-hadu anna Muḥammadan rasūlullāh";
        const islamSections = [
          { title: ui.islamHeroTitle, html: `<p style="margin:0;font-size:9.5pt;line-height:1.72;">${esc(ui.islamHeroBody)}</p>` },
          { title: ui.shahadahTitle, html: `<div class="ig-booklet-ar" dir="rtl" lang="ar">${esc(shahadahAr)}</div><div style="font-size:8.6pt;color:#704c0c;font-style:italic;" dir="ltr">${esc(shahadahTr)}</div><p style="margin:5px 0 0;font-size:9.2pt;line-height:1.65;">${esc(ui.shahadahMeaning)}</p>` },
          { title: ui.islamCondTitle, html: `<p style="margin:0 0 5px;font-size:9.2pt;">${esc(ui.islamCondIntro)}</p><ul style="margin:0;padding-inline-start:18px;font-size:9.2pt;line-height:1.65;">${(ui.islamConds || []).map(c => `<li>${esc(c)}</li>`).join("")}</ul>` },
          { title: ui.certTitle, html: `<p style="margin:0;font-size:9.5pt;line-height:1.72;">${esc(ui.certBody)}</p>` },
          { title: ui.day1Title, html: `<ul style="margin:0;padding-inline-start:18px;font-size:9.2pt;line-height:1.65;">${(ui.day1Steps || []).map(s => `<li>${esc(s)}</li>`).join("")}</ul>` }
        ];
        tocItems = islamSections.map(sec => sec.title);
        bodyHtml = islamSections.map((sec, idx) => `
          <div class="doc-a4-item" style="margin-bottom:12px;border-bottom:1px solid #cbd7e6;padding-bottom:8px;">
            <h3 style="margin:0 0 5px;font-size:11.5pt;color:#0b2239;">${idx + 1}. ${esc(sec.title)}</h3>
            ${sec.html}
          </div>`).join("");
      }
      window.NKS_PRINT_BOOKLET({
        sectionTitle: gTitle,
        tocItems,
        bodyHtml,
        directUrl: `https://norkultursenter.no/?open=encyclopedia&guide=${encodeURIComponent(gKey)}`,
        fileName: `NKS-Guide-${gKey}-Booklet.pdf`,
        isRtl: isRtlG
      });
    }));
    container.querySelectorAll("[data-ig-print-poster]").forEach(b => b.addEventListener("click", () => {
      const pUrl = b.dataset.igPrintPoster || "";
      const pTitle = b.dataset.igPosterTitle || "Nor Kultursenter Harstad";
      const pr = document.getElementById("print-root");
      if (!pr || !pUrl) return;
      const posterBody = `<div style="text-align:center;"><img src="${esc(pUrl)}" class="print-poster-img" alt="${esc(pTitle)}" loading="eager" decoding="sync" /></div>`;
      const pHtml = (typeof window.NKS_BUILD_PRINT_LAYOUT === "function")
        ? window.NKS_BUILD_PRINT_LAYOUT({ title: pTitle, bodyHtml: posterBody, directUrl: "https://norkultursenter.no/?open=guides" })
        : `<div style="text-align:center;color:#000;background:#fff;"><h3 style="margin:0 0 4mm;font-size:13pt;">${esc(pTitle)} — Nor Kultursenter Harstad</h3>${posterBody}</div>`;
      if (typeof window.NKS_PRINT_OR_PDF === "function") {
        window.NKS_PRINT_OR_PDF(pHtml, `NKS-Poster-${lang}.pdf`, pTitle, { posterUrl: pUrl, directUrl: "https://norkultursenter.no/?open=guides" });
      } else {
        pr.innerHTML = pHtml;
        setTimeout(() => { try { window.print(); } catch {} }, 250);
      }
    }));
  }

  window.NKS_INTERACTIVE_GUIDES = {
    UI: GUIDE_UI,
    WUDU_STEPS,
    PRAYER_STEPS,
    getResolvedGuideUi,
    getResolvedSteps,
    buildHubBannerHtml,
    renderInto,
    extractYouTubeId,
    stopAudio: stopGuideAudio
  };
})();
