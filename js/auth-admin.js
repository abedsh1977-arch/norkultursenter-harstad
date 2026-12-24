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
  window.__NKS_VER_AUTH = "11.82";
  const LANGS = ["nb", "en", "ar", "so", "tr", "ku", "ur", "fa", "ps"];
  const RTL_LANGS = new Set(["ar", "ur", "fa", "ps"]);
  function isRtlCode(l) { return RTL_LANGS.has(l); }

  (function augmentExtraWisdom30() {
    const extra = [{"arabic": "« وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ »", "season": {"nb": "Tillit til Allah", "en": "Trust in Allah", "ar": "التوكل واليقين", "so": "Tala-saarashada Alle", "tr": "Tevekkül ve Güven", "ku": "Piştgiriya bi Xwedê", "ur": "توکل اور یقین", "fa": "توکل و یقین", "ps": "پر الله توکل"}, "text": {"nb": "Gjør din beste innsats i arbeid, studier og familie, og overlat resultatet med ro i hjertet til Allah.", "en": "Give your sincere effort in work, studies, and family, then entrust the outcome to Allah with a calm heart.", "ar": "ابذل أسبابك بإخلاص في عملك ودراستك وأسرتك، ثم فوّض النتائج إلى الله بقلب مطمئن لا يقلق.", "so": "Dadaal si daacad ah shaqadaada iyo waxbarashadaada, natiijadana u tala-saaro Alle adigoo qalbigu deggen yahay.", "tr": "İşinde, eğitiminde ve ailende elinden geleni yap; sonucu huzurlu bir kalple Allah'a emanet et.", "ku": "Di kar, xwendin û malbata xwe de hewla xwe ya herî baş bide û encamê bi dilrehetî bispêre Xwedê.", "ur": "اپنے کام، تعلیم اور خاندان میں خلوص سے محنت کریں اور نتیجہ مطمئن دل کے ساتھ اللہ کے سپرد کر دیں۔", "fa": "در کار، تحصیل و خانواده با اخلاص تلاش کن و نتیجه را با دل آرام به خداوند بسپار.", "ps": "په کار، زده‌کړه او کورنۍ کې په اخلاص هڅه وکړه او پایله په آرام زړه الله ته وسپاره."}, "ref": {"nb": "Surah At-Talaq – vers 3", "en": "Surah At-Talaq – Verse 3", "ar": "سورة الطلاق – الآية 3", "so": "Suuradda At-Talaaq – Aayadda 3", "tr": "Talâk Suresi – 3. Ayet", "ku": "Sûreya Telaq – Ayeta 3", "ur": "سورۃ الطلاق – آیت 3", "fa": "سوره طلاق – آیه ۳", "ps": "سورت الطلاق – ۳ آیت"}}, {"arabic": "« أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ »", "season": {"nb": "Indre ro", "en": "Peace of Heart", "ar": "طمأنينة القلب", "so": "Xasilloonida Qalbiga", "tr": "Kalbin Huzuru", "ku": "Aramiya Dilî", "ur": "دل کا اطمینان", "fa": "آرامش دل", "ps": "د زړه ډاډمنتیا"}, "text": {"nb": "I en travel hverdag eller lange vinterdager i nord finner hjertet ekte hvile gjennom bønn, rolig dhikr og kontakt med Allah.", "en": "Amid busy routines or long northern winters, the heart finds true serenity in prayer, quiet dhikr, and remembering Allah.", "ar": "وسط ضغوط الحياة وأيام الشتاء الطويلة، يجد القلب سكينته الحقيقية في الصلاة والذكر الهادئ والصلة بالله.", "so": "Xilliyada mashquulka ama jiilaalka dheer ee waqooyiga, qalbigu wuxuu xasillooni dhab ah ka helaa xuska Alle.", "tr": "Yoğun hayatın ve uzun kuzey kışlarının ortasında kalp gerçek huzuru namazda ve sakin zikirde bulur.", "ku": "Di nav mijûliya rojane û zivistanên dirêj ên bakur de, dil aramiya rastîn di zikrê Xwedê de dibîne.", "ur": "مصروف زندگی اور شمال کی طویل سردیوں میں دل کو حقیقی سکون نماز اور ذکرِ الٰہی سے ملتا ہے۔", "fa": "در میان مشغله‌های روزمره و زمستان‌های طولانی شمال، دل آرامش حقیقی خود را در یاد خدا می‌یابد.", "ps": "د ورځنیو بوختیاوو او د شمال د اوږدو ژمیو په منځ کې زړه ریښتینی سکون د الله په یاد کې مومي."}, "ref": {"nb": "Surah Ar-Ra'd – vers 28", "en": "Surah Ar-Ra'd – Verse 28", "ar": "سورة الرعد – الآية 28", "so": "Suuradda Ar-Racd – Aayadda 28", "tr": "Ra'd Suresi – 28. Ayet", "ku": "Sûreya Re'd – Ayeta 28", "ur": "سورۃ الرعد – آیت 28", "fa": "سوره رعد – آیه ۲۸", "ps": "سورت الرعد – ۲۸ آیت"}}, {"arabic": "« فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا »", "season": {"nb": "Håp i motgang", "en": "Hope in Hardship", "ar": "الفرج والتفاؤل", "so": "Rajo Xilliga Adag", "tr": "Zorlukta Umut", "ku": "Hêvî di Tengasiyê de", "ur": "مشکل کے ساتھ آسانی", "fa": "امید در سختی", "ps": "په سختۍ کې امید"}, "text": {"nb": "Ingen vanskelighet varer evig; sammen med enhver prøvelse følger lettelse, vekst og nye muligheter fra Allah.", "en": "No hardship lasts forever; alongside every trial comes ease, growth, and new doors opened by Allah.", "ar": "لا يدوم ضيق ولا تستمر شدة؛ فمع كل عسر يسران وفرج قريب وحكمة يفتح الله بها أبواب الخير.", "so": "Dhib kastaa ma waarayo; culays kasta waxaa la socda fudayd iyo albaabbo khayr ah oo Alle furo.", "tr": "Hiçbir zorluk kalıcı değildir; her sıkıntının yanında Allah'ın açtığı kolaylık ve yeni kapılar vardır.", "ku": "Tu tengasiyek herdemî nîne; bi her zehmetiyê re hêsanî û deriyên nû yên xêrê hene.", "ur": "کوئی مشکل ہمیشہ نہیں رہتی؛ ہر تنگی کے ساتھ اللہ کی طرف سے آسانی اور نئے دروازے کھلتے ہیں۔", "fa": "هیچ سختی همیشگی نیست؛ همراه هر دشواری، آسانی و گشایش الهی در راه است.", "ps": "هیڅ سختي تلپاتې نه ده؛ له هرې ستونزې سره د الله له لوري آسانتیا او نوي فرصتونه مل دي."}, "ref": {"nb": "Surah Ash-Sharh – vers 5–6", "en": "Surah Ash-Sharh – Verses 5–6", "ar": "سورة الشرح – الآيتان 5–6", "so": "Suuradda Ash-Sharx – Aayadaha 5–6", "tr": "İnşirah Suresi – 5–6. Ayetler", "ku": "Sûreya Şerh – Ayetên 5–6", "ur": "سورۃ الشرح – آیات 5–6", "fa": "سوره شرح – آیات ۵–۶", "ps": "سورت الشرح – ۵–۶ آیتونه"}}, {"arabic": "« لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ »", "season": {"nb": "Takknemlighet", "en": "Gratitude", "ar": "شكر النعم", "so": "Mahadnaqa", "tr": "Şükür ve Bereket", "ku": "Spasdarî", "ur": "شکر گزاری", "fa": "شکرگزاری", "ps": "د نعمتونو شکر"}, "text": {"nb": "Start dagen med å takke for helse, trygghet, familie og daglig brød – takknemlighet bevarer og øker velsignelsen.", "en": "Begin each day grateful for health, safety, family, and sustenance—gratitude preserves and multiplies blessings.", "ar": "ابدأ يومك بحمد الله على نعمة الصحة والأمن والأسرة والرزق؛ فالشكر قيدٌ للنعم الموجودة ومفتاحٌ للزيادة والبركة.", "so": "Ku bilow maalintaada mahadnaqa caafimaadka, nabadda iyo qoyska – mahadnaqu wuxuu kordhiyaa barakada.", "tr": "Güne sağlık, huzur, aile ve rızık için şükrederek başla; şükür nimeti korur ve bereketi artırır.", "ku": "Roja xwe bi spasdariya tenduristî, ewlehî û malbatê dest pê bike; spasdarî bereketê zêde dike.", "ur": "دن کا آغاز صحت، امن اور خاندان کی نعمتوں پر شکر سے کریں؛ شکر نعمتوں میں برکت اور اضافہ لاتا ہے۔", "fa": "روزت را با شکر نعمت سلامتی، امنیت و خانواده آغاز کن؛ شکرگزاری برکت را پایدار و افزون می‌سازد.", "ps": "ورځ د روغتیا، امن او کورنۍ پر نعمتونو په شکر پیل کړه؛ شکر نعمتونه ساتي او برکت زیاتوي."}, "ref": {"nb": "Surah Ibrahim – vers 7", "en": "Surah Ibrahim – Verse 7", "ar": "سورة إبراهيم – الآية 7", "so": "Suuradda Ibraahiim – Aayadda 7", "tr": "İbrahim Suresi – 7. Ayet", "ku": "Sûreya Îbrahîm – Ayeta 7", "ur": "سورۃ ابراہیم – آیت 7", "fa": "سوره ابراهیم – آیه ۷", "ps": "سورت ابراهیم – ۷ آیت"}}, {"arabic": "« وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا »", "season": {"nb": "Ære foreldre", "en": "Honoring Parents", "ar": "برّ الوالدين", "so": "Baarrinimada Waalidka", "tr": "Anne-Babaya İyilik", "ku": "Rêzgirtina Dê û Bavan", "ur": "والدین سے حسنِ سلوک", "fa": "نیکی به پدر و مادر", "ps": "له مور او پلار سره نېکي"}, "text": {"nb": "Ring foreldrene dine, lytt med kjærlighet og be for dem – godhet mot mor og far er en av de største dørene til velsignelse.", "en": "Call your parents, listen with warmth, and pray for them—kindness to parents is one of the greatest doors to blessing.", "ar": "اتصل بوالديك، وأحسن الإصغاء إليهما، وأكثر من الدعاء لهما في حياتهما وبعد مماتهما؛ فبرّهما أعظم أبواب التوفيق والرضا.", "so": "La hadal waalidkaa, u naxariiso una ducee – baarrinimada waalidku waa albaabka ugu weyn ee barakada.", "tr": "Anne ve babanı ara, gönüllerini al ve onlar için dua et; anne-babaya iyilik en büyük bereket kapısıdır.", "ku": "Bi dê û bavê xwe re têkilî dayne, bi dilovanî guhdar bike û ji bo wan dua bike.", "ur": "اپنے والدین سے محبت سے بات کریں، ان کی خدمت کریں اور دعا کریں؛ والدین کا احترام کامیابی اور برکت کی کنجی ہے۔", "fa": "با پدر و مادرت به مهربانی سخن بگو، جویای حالشان باش و برایشان دعا کن؛ نیکی به والدین بزرگ‌ترین درِ برکت است.", "ps": "له مور او پلار سره په مهربانۍ خبرې وکړه، پوښتنه یې کوه او دعا ورته کوه؛ د والدینو خدمت د برکت لویه دروازه ده."}, "ref": {"nb": "Surah Al-Isra – vers 23", "en": "Surah Al-Isra – Verse 23", "ar": "سورة الإسراء – الآية 23", "so": "Suuradda Al-Israa – Aayadda 23", "tr": "İsrâ Suresi – 23. Ayet", "ku": "Sûreya Îsra – Ayeta 23", "ur": "سورۃ الاسراء – آیت 23", "fa": "سوره اسراء – آیه ۲۳", "ps": "سورت الاسراء – ۲۳ آیت"}}, {"arabic": "« وَقُولُوا لِلنَّاسِ حُسْنًا »", "season": {"nb": "Gode ord", "en": "Kind Speech", "ar": "الكلمة الطيبة", "so": "Hadalka Wanaagsan", "tr": "Güzel Söz", "ku": "Gotina Baş", "ur": "اچھی بات کہنا", "fa": "سخن نیکو", "ps": "ښه خبره"}, "text": {"nb": "Et vennlig ord til familie, kolleger og naboer bygger tillit, heler hjerter og gir belønning som en veldedighet.", "en": "A gentle word to family, colleagues, and neighbors builds trust, heals hearts, and counts as charity.", "ar": "الكلمة الطيبة لأهلك وزملائك وجيرانك تبني الثقة وتُصلح القلوب وتُكتب لك صدقةً جارية الأثر.", "so": "Erayga wanaagsan ee qoyska, saaxiibbada iyo derisku wuxuu dhisaa kalsooni wuxuuna u dhigmaa sadaqo.", "tr": "Aileye, iş arkadaşlarına ve komşulara söylenen güzel bir söz güven inşa eder ve sadaka sevabı kazandırır.", "ku": "Gotineke xweş ji bo malbat, heval û cîranan baweriyê ava dike û wek sedeqeyê tê nivîsandin.", "ur": "اہلِ خانہ، ساتھیوں اور پڑوسیوں سے میٹھے بول بولنا اعتماد بڑھاتا ہے اور صدقہ کا ثواب رکھتا ہے۔", "fa": "سخن نیکو با خانواده، همکاران و همسایگان اعتماد می‌سازد، دل‌ها را آرام می‌کند و پاداش صدقه دارد.", "ps": "له کورنۍ، همکارانو او ګاونډیانو سره نرمه او ښه خبره باور جوړوي او د صدقې ثواب لري."}, "ref": {"nb": "Surah Al-Baqarah – vers 83", "en": "Surah Al-Baqarah – Verse 83", "ar": "سورة البقرة – الآية 83", "so": "Suuradda Al-Baqarah – Aayadda 83", "tr": "Bakara Suresi – 83. Ayet", "ku": "Sûreya Beqere – Ayeta 83", "ur": "سورۃ البقرہ – آیت 83", "fa": "سوره بقره – آیه ۸۳", "ps": "سورت البقره – ۸۳ آیت"}}, {"arabic": "« مَا مِنْ شَيْءٍ أَثْقَلُ فِي الْمِيزَانِ مِنْ حُسْنِ الْخُلُقِ »", "season": {"nb": "God karakter", "en": "Good Character", "ar": "حسن الخلق", "so": "Dhaqanka Wanaagsan", "tr": "Güzel Ahlak", "ku": "Exlaqê Baş", "ur": "حسنِ اخلاق", "fa": "خوش‌اخلاقی", "ps": "غوره اخلاق"}, "text": {"nb": "Vår vakreste presentasjon av islam i hverdagen er ærlighet, høflighet, punktlighet og respekt i møte med alle mennesker.", "en": "Our finest representation of Islam in daily life is honesty, courtesy, punctuality, and respect toward everyone.", "ar": "أجمل صورة نُقدّم بها ديننا في المجتمع هي الصدق والأمانة واللطف والالتزام بالمواعيد وحسن المعاملة مع الجميع.", "so": "Muuqaalka ugu quruxda badan ee Islaamka waa daacadnimo, ixtiraam iyo la-dhaqanka wanaagsan ee dadka oo dhan.", "tr": "Günlük hayatta İslam'ın en güzel temsili dürüstlük, nezaket, dakiklik ve herkese saygı göstermektir.", "ku": "Xweşiktirîn nîşandana Îslamê di jiyana rojane de rastgoî, rêzgirtin û exlaqê baş e.", "ur": "روزمرہ زندگی میں اسلام کی سب سے خوبصورت نمائندگی سچائی، شائستگی، وقت کی پابندی اور سب کے احترام میں ہے۔", "fa": "زیباترین معرفی اسلام در زندگی روزمره، صداقت، ادب، وقت‌شناسی و خوش‌رفتاری با همه انسان‌هاست.", "ps": "په ورځني ژوند کې د اسلام تر ټولو ښکلې بڼه ریښتینولي، ادب، وخت‌پالنه او له ټولو سره ښه چلند دی."}, "ref": {"nb": "Sunan Abi Dawud & At-Tirmidhi", "en": "Sunan Abi Dawud & At-Tirmidhi", "ar": "رواه أبو داود والترمذي", "so": "Sunan Abii Daa'uud & At-Tirmidi", "tr": "Ebû Dâvûd & Tirmizî", "ku": "Ebû Dawûd û Tirmizî", "ur": "سنن ابی داؤد و ترمذی", "fa": "سنن ابوداوود و ترمذی", "ps": "سنن ابي داود او ترمذي"}}, {"arabic": "« تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ »", "season": {"nb": "Smil & varme", "en": "A Warm Smile", "ar": "البشاشة والابتسامة", "so": "Dhoolla-caddaynta", "tr": "Tebessüm Sadakadır", "ku": "Kenîn Sedeqe ye", "ur": "مسکراہٹ صدقہ ہے", "fa": "لبخند صدقه است", "ps": "موسکا صدقه ده"}, "text": {"nb": "Et oppriktig smil koster ingenting, men sprer varme i hjemmet, i moskeen og på arbeidsplassen.", "en": "A sincere smile costs nothing, yet spreads warmth at home, in the mosque, and at work.", "ar": "الابتسامة الصادقة لا تكلّف شيئاً، لكنها تنشر المودة والدفء في بيتك وفي المسجد وفي مكان عملك.", "so": "Dhoolla-caddaynta daacadda ahi waxba kuma kacdo, laakiin waxay faafisaa diirimaad iyo jacayl.", "tr": "Samimi bir tebessüm hiçbir şeye mal olmaz ama evde, camide ve iş yerinde sıcaklık yayar.", "ku": "Kenîneke ji dil tu lêçûnekê naxwaze, lê germahî û hezkirinê belav dike.", "ur": "سچی مسکراہٹ پر کوئی خرچ نہیں آتا، مگر یہ گھر، مسجد اور کام کی جگہ پر محبت اور گرمجوشی پھیلاتی ہے۔", "fa": "لبخند صمیمانه هیچ هزینه‌ای ندارد، اما در خانه، مسجد و محل کار مهربانی و گرما می‌بخشد.", "ps": "ریښتینې موسکا هیڅ لګښت نه لري، خو په کور، جومات او کار ځای کې مینه او صمیمیت خپروي."}, "ref": {"nb": "Sunan At-Tirmidhi", "en": "Sunan At-Tirmidhi", "ar": "رواه الترمذي", "so": "Sunan At-Tirmidi", "tr": "Tirmizî", "ku": "Tirmizî", "ur": "سنن الترمذی", "fa": "سنن ترمذی", "ps": "سنن ترمذي"}}, {"arabic": "« وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ »", "season": {"nb": "Tilgivelse & ro", "en": "Self-Control & Forgiveness", "ar": "كظم الغيظ والعفو", "so": "Dulqaadka & Cafiska", "tr": "Öfkeyi Yutmak ve Affetmek", "ku": "Sebir û Efûkirin", "ur": "غصہ پینا اور معاف کرنا", "fa": "فروبردن خشم و بخشش", "ps": "د غوسې زغمل او بښنه"}, "text": {"nb": "Ekte styrke er å bevare roen når man blir sint og velge tilgivelse fremfor bitterhet.", "en": "True strength lies in staying calm when provoked and choosing forgiveness over resentment.", "ar": "القوة الحقيقية ليست في سرعة الغضب، بل في ضبط النفس عند الانفعال واختيار العفو وسلامة الصدر.", "so": "Awoodda dhabta ahi waa inaad is-dejiso marka aad xanaaqdo oo aad doorato cafis.", "tr": "Gerçek güç öfkelendiğinde sakin kalabilmek ve kırgınlık yerine affetmeyi seçebilmektir.", "ku": "Hêza rastîn ew e ku dema hêrs dibî aram bimînî û efûkirinê hilbijêrî.", "ur": "اصل طاقت غصے کے وقت خود پر قابو پانا اور کینے کے بجائے معاف کرنے کا راستہ اختیار کرنا ہے۔", "fa": "قدرت واقعی در حفظ آرامش هنگام خشم و انتخاب بخشش به جای کینه است.", "ps": "ریښتینی ځواک د غوسې پر مهال ځان کنټرولول او د کینې پر ځای بښنه غوره کول دي."}, "ref": {"nb": "Surah Ali 'Imran – vers 134", "en": "Surah Ali 'Imran – Verse 134", "ar": "سورة آل عمران – الآية 134", "so": "Suuradda Aala Cimraan – Aayadda 134", "tr": "Âl-i İmrân Suresi – 134. Ayet", "ku": "Sûreya Alî Îmran – Ayeta 134", "ur": "سورۃ آلِ عمران – آیت 134", "fa": "سوره آل عمران – آیه ۱۳۴", "ps": "سورت آل عمران – ۱۳۴ آیت"}}, {"arabic": "« وَقُل رَّبِّ زِدْنِي عِلْمًا »", "season": {"nb": "Kunnskap & læring", "en": "Seeking Knowledge", "ar": "طلب العلم", "so": "Barashada Cilmiga", "tr": "İlim ve Öğrenme", "ku": "Zanîn û Fêrbûn", "ur": "علم کی طلب", "fa": "طلب علم", "ps": "د علم زده‌کړه"}, "text": {"nb": "Oppmuntre barna til leseglede og nysgjerrighet, og lær selv noe nyttig hver uke – kunnskap løfter individ og samfunn.", "en": "Encourage children to love learning, and learn something beneficial yourself each week—knowledge uplifts individuals and society.", "ar": "شجّع أبناءك على حب القراءة والتعلّم، واحرص أنت أيضاً على تعلّم مهارة أو علم نافع كل أسبوع؛ فالعلم يرفع الفرد والمجتمع.", "so": "Ku dhiirrigeli carruurta jacaylka waxbarashada, adiguna baro wax faa'iido leh usbuuc kasta.", "tr": "Çocuklara okuma ve öğrenme sevgisi aşıla; sen de her hafta faydalı bir bilgi öğren. İlim toplumu yüceltir.", "ku": "Zarokan ji bo hezkirina xwendinê teşwîq bike û her hefte tiştekî bikêr fêr bibe.", "ur": "بچوں میں مطالعے اور علم کا شوق پیدا کریں اور خود بھی ہر ہفتے کچھ نیا سیکھیں؛ علم فرد اور معاشرے کو بلند کرتا ہے۔", "fa": "فرزندان را به مطالعه و یادگیری تشویق کن و خود نیز هر هفته چیز مفیدی بیاموز؛ علم انسان و جامعه را اعتلا می‌بخشد.", "ps": "ماشومان مطالعې او زده‌کړې ته وهڅوه او خپله هم هره اونۍ یو ګټور شی زده کړه؛ علم فرد او ټولنه لوړوي."}, "ref": {"nb": "Surah Taha – vers 114", "en": "Surah Taha – Verse 114", "ar": "سورة طه – الآية 114", "so": "Suuradda Daaha – Aayadda 114", "tr": "Tâhâ Suresi – 114. Ayet", "ku": "Sûreya Taha – Ayeta 114", "ur": "سورۃ طٰہٰ – آیت 114", "fa": "سوره طه – آیه ۱۱۴", "ps": "سورت طه – ۱۱۴ آیت"}}, {"arabic": "« إِنَّ اللَّهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ »", "season": {"nb": "Kvalitet & yrkesstolthet", "en": "Excellence in Work", "ar": "إتقان العمل", "so": "Hufnaanta Shaqada", "tr": "İşi Güzel Yapmak", "ku": "Başkirina Karî", "ur": "کام میں مہارت اور خلوص", "fa": "اتقان و کیفیت در کار", "ps": "په کار کې مهارت"}, "text": {"nb": "Utfør både jobb, skolearbeid og frivillig innsats med nøyaktighet og integritet – kvalitet i arbeidet er en form for tilbedelse.", "en": "Carry out work, studies, and volunteering with precision and integrity—striving for excellence is an act of worship.", "ar": "أدِّ عملك الوظيفي ودراستك وعملك التطوعي بدقة وإخلاص وأمانة؛ فإتقان العمل عبادة ورسالة حضارية.", "so": "Shaqadaada, waxbarashadaada iyo mutadawacnimadaada u qabo si hufan oo daacad ah.", "tr": "İşini, derslerini ve gönüllü çalışmalarını titizlik ve dürüstlükle yap; işi en güzel şekilde yapmak ibadettir.", "ku": "Karê xwe, xwendin û xebata dilxwaz bi dilsozî û kalîte pêk bîne; başkirina karî îbadet e.", "ur": "اپنی ملازمت، پڑھائی اور رضاکارانہ خدمت پوری دیانت اور مہارت سے انجام دیں؛ کام میں عمدگی عبادت ہے۔", "fa": "کار، تحصیل و فعالیت داوطلبانه‌ات را با دقت، امانت‌داری و کیفیت بالا انجام ده؛ اتقان در کار عبادت است.", "ps": "خپله دنده، زده‌کړه او رضاکارانه کار په پوره دقت او امانتدارۍ ترسره کړه؛ په کار کې ښه والی عبادت دی."}, "ref": {"nb": "Hadith – Al-Bayhaqi / At-Tabarani", "en": "Hadith – Al-Bayhaqi / At-Tabarani", "ar": "رواه البيهقي والطبراني", "so": "Xadiis – Al-Bayhaqi / At-Tabaraani", "tr": "Beyhakî / Taberânî", "ku": "Beyheqî / Teberanî", "ur": "رواہ البیہقی والطبرانی", "fa": "روایت بیهقی و طبرانی", "ps": "بیهقي او طبراني"}}, {"arabic": "« يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ »", "season": {"nb": "Ærlighet & tillit", "en": "Honesty & Integrity", "ar": "الصدق والأمانة", "so": "Runta & Daacadnimada", "tr": "Doğruluk ve Dürüstlük", "ku": "Rastgoî û Bawerî", "ur": "سچائی اور دیانتداری", "fa": "صداقت و راستی", "ps": "ریښتینولي او امانت"}, "text": {"nb": "Hold løfter, snakk sant i smått og stort, og omgi deg med ærlige og rettskafne venner.", "en": "Keep your promises, speak truthfully in small and great matters, and keep company with honest people.", "ar": "الزم الصدق في حديثك ووعودك ومعاملاتك المالية واليومية، واختر لنفسك ولأبنائك صحبة الصادقين.", "so": "Ilaali ballamaha, runta ku hadal arrimaha yar iyo kuwa waaweyn, lana saaxiib dadka daacadda ah.", "tr": "Sözünü tut, küçük büyük her meselede doğru ol ve dürüst insanlarla dostluk kur.", "ku": "Sozên xwe biparêze, di her karî de rastgo be û hevaltiya mirovên rast bike.", "ur": "وعدہ پورا کریں، چھوٹے بڑے ہر معاملے میں سچ بولیں اور سچے لوگوں کی صحبت اختیار کریں۔", "fa": "به عهدت وفا کن، در امور کوچک و بزرگ راستگو باش و با انسان‌های صادق همنشین شو.", "ps": "په ژمنه وفا وکړه، په کوچنیو او لویو چارو کې رښتیا وایه او له رښتینو خلکو سره ملګرتیا کوه."}, "ref": {"nb": "Surah At-Tawbah – vers 119", "en": "Surah At-Tawbah – Verse 119", "ar": "سورة التوبة – الآية 119", "so": "Suuradda At-Tawbah – Aayadda 119", "tr": "Tevbe Suresi – 119. Ayet", "ku": "Sûreya Tewbe – Ayeta 119", "ur": "سورۃ التوبہ – آیت 119", "fa": "سوره توبه – آیه ۱۱۹", "ps": "سورت التوبه – ۱۱۹ آیت"}}, {"arabic": "« مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ وَيُنْسَأَ لَهُ فِي أَثَرِهِ فَلْيَصِلْ رَحِمَهُ »", "season": {"nb": "Familiebånd", "en": "Ties of Kinship", "ar": "صلة الرحم", "so": "Xiriirinta Qaraabada", "tr": "Sıla-i Rahim", "ku": "Têkiliyên Xizman", "ur": "صلہ رحمی", "fa": "صله رحم", "ps": "خپلوي پالل"}, "text": {"nb": "Selv om familien bor langt unna, gir en kort telefonsamtale eller hilsen til slektninger stor velsignelse i liv og hjem.", "en": "Even when family lives far away, a brief call or message to relatives brings immense blessing to your life and home.", "ar": "حتى مع بُعد المسافات والغربة، فإن مكالمة قصيرة أو رسالة دافئة لأهلك وأرحامك سببٌ لبسط الرزق والبركة في العمر.", "so": "Xitaa haddii qaraabadu fog tahay, wicitaan gaaban ama salaan diirran waxay keentaa barako weyn.", "tr": "Ailen uzakta olsa bile akrabalarına yapacağın kısa bir telefon veya mesaj ömrüne ve rızkına bereket katar.", "ku": "Her çiqas xizmên te dûr bin jî, peywendiyeke kurt an silavek bereketa mezin tîne.", "ur": "رشتہ دار دور بھی ہوں تو ایک مختصر فون کال یا پیغام زندگی اور رزق میں بڑی برکت کا سبب بنتا ہے۔", "fa": "حتی اگر بستگانت دور هستند، یک تماس کوتاه یا پیام محبت‌آمیز سبب برکت فراوان در عمر و روزی می‌شود.", "ps": "که څه هم خپلوان لرې وي، یوه لنډه ټیلیفوني اړیکه یا سلام په عمر او روزۍ کې لوی برکت راولي."}, "ref": {"nb": "Sahih al-Bukhari & Muslim", "en": "Sahih al-Bukhari & Muslim", "ar": "متفق عليه (البخاري ومسلم)", "so": "Saxiixul Bukhaari & Muslim", "tr": "Buhârî & Müslim", "ku": "Buxarî û Muslim", "ur": "صحیح بخاری و مسلم", "fa": "صحیح بخاری و مسلم", "ps": "صحیح بخاري او مسلم"}}, {"arabic": "« مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُحْسِنْ إِلَى جَارِهِ »", "season": {"nb": "Godt naboskap", "en": "Good Neighborliness", "ar": "الإحسان إلى الجار", "so": "Deris-wanaagga", "tr": "Komşu Hakkı", "ku": "Cîrantiya Baş", "ur": "پڑوسیوں سے حسنِ سلوک", "fa": "نیکی به همسایه", "ps": "له ګاونډي سره ښه چلند"}, "text": {"nb": "Vær en hjelpsom, rolig og imøtekommende nabo i Harstad – et godt naboskap er en sentral del av islamsk tro.", "en": "Be a considerate, helpful, and welcoming neighbor in Harstad—good neighborliness is at the heart of Islamic faith.", "ar": "كن جاراً متعاوناً هادئاً وبشوشاً مع جيرانك في هارستاد؛ فإكرام الجار وكفّ الأذى عنه من صميم الإيمان.", "so": "Noqo deris naxariis leh oo caawiya deriskiisa Harstad – deris-wanaaggu waa qeyb muhiim ah oo iimaanka ka mid ah.", "tr": "Harstad'da yardımsever, saygılı ve güler yüzlü bir komşu ol; güzel komşuluk imanın gereğidir.", "ku": "Li Harstadê cîranekî alîkar û rêzdar be; cîrantiya baş beşeke bingehîn a baweriyê ye.", "ur": "ہارسٹاڈ میں اپنے پڑوسیوں کے ساتھ ملنسار، مددگار اور بااخلاق رہیں؛ اچھا پڑوس ایمان کا اہم حصہ ہے۔", "fa": "در هارستاد همسایه‌ای مهربان، آرام و یاری‌رسان باش؛ خوش‌رفتاری با همسایه نشانه ایمان است.", "ps": "په هارسټاد کې مهربان، آرام او مرستندوی ګاونډی اوسه؛ له ګاونډي سره ښه چلند د ایمان نښه ده."}, "ref": {"nb": "Sahih al-Bukhari & Muslim", "en": "Sahih al-Bukhari & Muslim", "ar": "متفق عليه (البخاري ومسلم)", "so": "Saxiixul Bukhaari & Muslim", "tr": "Buhârî & Müslim", "ku": "Buxarî û Muslim", "ur": "صحیح بخاری و مسلم", "fa": "صحیح بخاری و مسلم", "ps": "صحیح بخاري او مسلم"}}, {"arabic": "« فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا »", "season": {"nb": "Tilgivelse (Istighfar)", "en": "Seeking Forgiveness", "ar": "فضل الاستغفار", "so": "Dambi-dhaaf Dalbasho", "tr": "İstiğfarın Fazileti", "ku": "Îstîxfar û Bexşîn", "ur": "استغفار کی فضیلت", "fa": "فضیلت استغفار", "ps": "د استغفار فضیلت"}, "text": {"nb": "Gjør «Astaghfirullah» til en daglig vane mens du går eller kjører – istighfar letter bekymringer og åpner dører til velsignelse.", "en": "Make “Astaghfirullah” a daily habit while walking or commuting—seeking forgiveness eases worries and opens doors of mercy.", "ar": "اجعل «أستغفر الله العظيم وأتوب إليه» رفيقاً لك في مشيك وطريقك؛ فالاستغفار يفتح أبواب الرزق ويشرح الصدر ويزيل الهمّ.", "so": "Ka dhig «Astaghfirullah» caado maalinle ah markaad socoto – istiqfaartu waxay fududaysaa welwelka.", "tr": "Yürürken veya yoldayken 'Estağfirullah' demeyi alışkanlık haline getir; istiğfar sıkıntıları hafifletir ve rahmet kapılarını açar.", "ku": "'Estexfirullah' bike adeteke rojane; îstîxfar xeman sivik dike û deriyên bereketê vedike.", "ur": "چلتے پھرتے «استغفراللہ» کو روزانہ کا معمول بنائیں؛ استغفار پریشانیاں دور کرتا اور برکت کے دروازے کھولتا ہے۔", "fa": "«استغفرالله» را در مسیر روزانه عادت خود ساز؛ استغفار غم‌ها را می‌زداید و درهای رحمت و روزی را می‌گشاید.", "ps": "په ورځني تګ راتګ کې «استغفرالله» خپل عادت وګرځوه؛ استغفار غمونه لرې کوي او د رحمت دروازې پرانیزي."}, "ref": {"nb": "Surah Nuh – vers 10", "en": "Surah Nuh – Verse 10", "ar": "سورة نوح – الآية 10", "so": "Suuradda Nuux – Aayadda 10", "tr": "Nûh Suresi – 10. Ayet", "ku": "Sûreya Nûh – Ayeta 10", "ur": "سورۃ نوح – آیت 10", "fa": "سوره نوح – آیه ۱۰", "ps": "سورت نوح – ۱۰ آیت"}}, {"arabic": "« اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ »", "season": {"nb": "Morgen- & kveldsdhikr", "en": "Morning & Evening Dhikr", "ar": "سيد الاستغفار", "so": "Sayyidul Istiqfaar", "tr": "Seyyidü'l-İstiğfar", "ku": "Seyîdul Îstîxfar", "ur": "سید الاستغفار", "fa": "سیدالاستغفار", "ps": "سیدالاستغفار"}, "text": {"nb": "Si Sayyid al-Istighfar med overbevisning morgen og kveld – den fremste bønnen om tilgivelse som Profeten ﷺ lærte oss.", "en": "Recite Sayyid al-Istighfar with conviction each morning and evening—the finest supplication for forgiveness taught by the Prophet ﷺ.", "ar": "حافظ على قراءة سيد الاستغفار بيقين كل صباح ومساء؛ فهو أعظم صيغ الاستغفار التي علّمنا إياها النبي ﷺ.", "so": "Akhri Sayyidul Istiqfaar subax iyo galab adigoo qalbiga ka aaminsan – waa ducada dambi-dhaafka ugu fadliga badan.", "tr": "Seyyidü'l-İstiğfar'ı sabah ve akşam gönülden oku; Peygamberimizin ﷺ öğrettiği en faziletli tövbe duasıdır.", "ku": "Seyîdul Îstîxfar sibeh û êvaran bi bawerî bixwîne; ew baştirîn duaya bexşînê ye.", "ur": "صبح و شام یقین کے ساتھ سید الاستغفار پڑھنے کا اہتمام کریں؛ یہ نبی ﷺ کی سکھائی ہوئی سب سے افضل استغفار ہے۔", "fa": "سیدالاستغفار را هر صبح و شام با حضور قلب بخوان؛ برترین دعای آمرزش که پیامبر ﷺ آموخته است.", "ps": "سهار او ماښام په کلک یقین سیدالاستغفار وایه؛ دا د بښنې تر ټولو غوره دعا ده چې نبي ﷺ ښودلې ده."}, "ref": {"nb": "Sahih al-Bukhari", "en": "Sahih al-Bukhari", "ar": "رواه البخاري", "so": "Saxiixul Bukhaari", "tr": "Sahîh-i Buhârî", "ku": "Sehîha Buxarî", "ur": "صحیح البخاری", "fa": "صحیح بخاری", "ps": "صحیح بخاري"}}, {"arabic": "« إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا »", "season": {"nb": "Fredag & Salawat", "en": "Friday & Salawat", "ar": "الصلاة على النبي ﷺ", "so": "Jimcaha & Salliga Nebiga", "tr": "Cuma ve Salavat", "ku": "În û Selewat", "ur": "درود شریف اور جمعہ", "fa": "صلوات و روز جمعه", "ps": "درود شریف او جمعه"}, "text": {"nb": "Send mye velsignelse (Salawat) over Profeten Muhammed ﷺ, særlig på fredager – for hver gang sender Allah ti velsignelser tilbake.", "en": "Send abundant blessings (Salawat) upon Prophet Muhammad ﷺ, especially on Fridays—for each one, Allah sends ten blessings in return.", "ar": "أكثر من الصلاة والسلام على نبينا محمد ﷺ كل يوم وخصوصاً ليلة الجمعة ويومها؛ فمن صلى عليه واحدة صلى الله عليه بها عشراً.", "so": "Badi salliga Nebi Muxammed ﷺ gaar ahaan maalinta Jimcaha – hal mar oo aad ku salliso Alle toban jeer ayuu kuu naxariistaa.", "tr": "Özellikle Cuma günleri Peygamber Efendimize ﷺ bolca salavat getir; bir salavata Allah on rahmetle karşılık verir.", "ku": "Bi taybetî roja Înê gelek selewatan li ser Pêxember ﷺ bîne; ji bo her selewatekê Xwedê deh rehmetan dişîne.", "ur": "خصوصاً جمعہ کے دن نبی کریم ﷺ پر کثرت سے درود بھیجیں؛ ایک درود کے بدلے اللہ دس رحمتیں نازل فرماتا ہے۔", "fa": "به‌ویژه در روز جمعه بر پیامبر اکرم ﷺ فراوان صلوات بفرست؛ برای هر صلوات، خداوند ده رحمت بر تو می‌فرستد.", "ps": "په ځانګړي ډول د جمعې په ورځ پر نبي کریم ﷺ ډېر درود وایه؛ د یوه درود په بدل کې الله لس رحمتونه نازلوي."}, "ref": {"nb": "Surah Al-Ahzab – vers 56", "en": "Surah Al-Ahzab – Verse 56", "ar": "سورة الأحزاب – الآية 56", "so": "Suuradda Al-Axzaab – Aayadda 56", "tr": "Ahzâb Suresi – 56. Ayet", "ku": "Sûreya Ehzab – Ayeta 56", "ur": "سورۃ الاحزاب – آیت 56", "fa": "سوره احزاب – آیه ۵۶", "ps": "سورت الاحزاب – ۵۶ آیت"}}, {"arabic": "« أَفْضَلُ الصَّلَاةِ بَعْدَ الْفَرِيضَةِ صَلَاةُ اللَّيْلِ »", "season": {"nb": "Nattbønn & Witr", "en": "Night Prayer & Witr", "ar": "قيام الليل والوتر", "so": "Salaadda Habeenkii & Witriga", "tr": "Gece Namazı ve Vitir", "ku": "Nimêja Şevê û Witr", "ur": "تہجد اور وتر", "fa": "نماز شب و وتر", "ps": "د شپې لمونځ او وتر"}, "text": {"nb": "Avslutt ikke natten uten å be Witr, om så bare én eller tre rak'ah – en stille stund med Allah før søvn fyller hjertet med lys.", "en": "Do not end your night without praying Witr, even one or three rak'ahs—a quiet moment with Allah before sleep fills the heart with light.", "ar": "لا تترك صلاة الوتر قبل نومك ولو بركعة أو ثلاث ركعات؛ فخلوة هادئة مع الله في جوف الليل تملأ القلب نوراً وسكينة.", "so": "Ha seexan adigoon tukan salaadda Witriga xitaa hal rakcad – waa xilli deggan oo qalbiga nuur geliya.", "tr": "Geceyi en azından vitir namazını kılmadan bitirme; uykudan önce Allah ile baş başa kalmak kalbe nur verir.", "ku": "Şevê bê nimêja witrê neqedîne, tew ku yek rekat be jî; kêliyeke aram bi Xwedê re dil ronî dike.", "ur": "سونے سے پہلے نمازِ وتر کا اہتمام ضرور کریں خواہ ایک یا تین رکعت ہی ہوں؛ رات کی تنہائی کی عبادت دل کو نور بخشتی ہے۔", "fa": "شب را بدون نماز وتر به پایان نرسان هرچند یک یا سه رکعت باشد؛ خلوت آرام با خدا دل را سرشار از نور می‌کند.", "ps": "له خوب مخکې د وتر لمونځ مه پرېږده که څه هم یو یا درې رکعته وي؛ د شپې ارامه عبادت زړه ته رڼا ورکوي."}, "ref": {"nb": "Sahih Muslim", "en": "Sahih Muslim", "ar": "رواه مسلم", "so": "Saxiix Muslim", "tr": "Sahîh-i Müslim", "ku": "Sehîha Muslim", "ur": "صحیح مسلم", "fa": "صحیح مسلم", "ps": "صحیح مسلم"}}, {"arabic": "« مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ »", "season": {"nb": "Gavmildhet & Sadaqah", "en": "Charity & Generosity", "ar": "الصدقة والإنفاق", "so": "Sadaqada & Deeqsinimada", "tr": "Sadaka ve İnfak", "ku": "Sedeqe û Bêxşîn", "ur": "صدقہ اور انفاق", "fa": "صدقه و انفاق", "ps": "صدقه او خیرات"}, "text": {"nb": "Veldedighet minker aldri formuen; selv et lite månedlig bidrag til moskeen eller trengende vokser til stor belønning.", "en": "Charity never decreases wealth; even a modest regular gift to the mosque or those in need multiplies into lasting reward.", "ar": "ما نقص مال من صدقة؛ حتى المساهمة اليسيرة المنتظمة في عمارة المسجد أو تفريج كربة محتاج يُضاعفها الله أضعافاً كثيرة.", "so": "Sadaqadu ma yareyso maalka; xitaa tabaruc yar oo joogto ah wuxuu dhalaa ajar weyn.", "tr": "Sadaka malı eksiltmez; camiye veya ihtiyaç sahiplerine yapılan küçük ama düzenli bir katkı bile kat kat berekete dönüşür.", "ku": "Sedeqe malê kêm nake; tew alîkariyeke piçûk a birêkûpêk jî xêreke mezin tîne.", "ur": "صدقہ مال کو کم نہیں کرتا؛ مسجد یا مستحقین کے لیے تھوڑا سا باقاعدہ تعاون بھی بہت بڑے اجر کا باعث بنتا ہے۔", "fa": "صدقه هرگز از مال نمی‌کاهد؛ حتی کمک اندک ولی منظم به مسجد یا نیازمندان با پاداش چندبرابر بازمی‌گردد.", "ps": "صدقه مال نه کموي؛ حتی جومات یا اړمنو ته کوچنۍ دوامداره مرسته هم په لوی اجر بدلېږي."}, "ref": {"nb": "Surah Al-Baqarah – vers 261", "en": "Surah Al-Baqarah – Verse 261", "ar": "سورة البقرة – الآية 261", "so": "Suuradda Al-Baqarah – Aayadda 261", "tr": "Bakara Suresi – 261. Ayet", "ku": "Sûreya Beqere – Ayeta 261", "ur": "سورۃ البقرہ – آیت 261", "fa": "سوره بقره – آیه ۲۶۱", "ps": "سورت البقره – ۲۶۱ آیت"}}, {"arabic": "« وَلَا يَغْتَب بَّعْضُكُم بَعْضًا »", "season": {"nb": "Vokt tungen", "en": "Guarding the Tongue", "ar": "حفظ اللسان", "so": "Ilaalinta Carrabka", "tr": "Dili Korumak ve Gıybetten Kaçınmak", "ku": "Parastina Zimanî", "ur": "زبان کی حفاظت", "fa": "پاسداری از زبان", "ps": "د ژبې ساتنه"}, "text": {"nb": "Unngå baksnakking i sosiale sammenkomster og på nettet – forsvar din bror eller søster i deres fravær og bevar fellesskapets varme.", "en": "Avoid backbiting in gatherings and online—defend others in their absence and protect the unity of our community.", "ar": "صُن لسانك عن الغيبة في المجالس ومجموعات التواصل، ودافع عن عرض أخيك في غيابه لتدوم المحبة والألفة في الجالية.", "so": "Ka fogow xanta shirarka iyo baraha bulshada – difaac walaalkaa marka uusan joogin si midnimadu u waarto.", "tr": "Sohbetlerde ve sosyal medyada gıybetten uzak dur; gıyabında kardeşinin onurunu koru ki birlik güçlensin.", "ku": "Li civînan û înternetê ji xîbetê dûr bisekine; li neamadebûna birayê xwe parastina wî bike.", "ur": "مجالس اور سوشل میڈیا پر غیبت سے بچیں؛ کسی کی غیر موجودگی میں اس کا دفاع کریں تاکہ کمیونٹی میں اتحاد قائم رہے۔", "fa": "در مجالس و شبکه‌های اجتماعی از غیبت بپرهیز و در غیاب دیگران آبروی آنان را حفظ کن تا همبستگی جامعه پایدار بماند.", "ps": "په مجلسونو او ټولنیزو شبکو کې له غیبت څخه ډډه وکړه او د نورو غیاب کې یې عزت وساته."}, "ref": {"nb": "Surah Al-Hujurat – vers 12", "en": "Surah Al-Hujurat – Verse 12", "ar": "سورة الحجرات – الآية 12", "so": "Suuradda Al-Xujuraat – Aayadda 12", "tr": "Hucurât Suresi – 12. Ayet", "ku": "Sûreya Hucurat – Ayeta 12", "ur": "سورۃ الحجرات – آیت 12", "fa": "سوره حجرات – آیه ۱۲", "ps": "سورت الحجرات – ۱۲ آیت"}}, {"arabic": "« إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ »", "season": {"nb": "Mildhet i familien", "en": "Gentleness at Home", "ar": "الرفق واللين", "so": "Naxariista Qoyska", "tr": "Ailede Merhamet ve Yumuşaklık", "ku": "Nermî di Malbatê de", "ur": "نرمی اور شفقت", "fa": "نرمی و مهربانی", "ps": "نرمي او مهرباني"}, "text": {"nb": "Møt ektefelle og barn med tålmodighet og vennlighet – mildhet gjør hjemmet til et trygt og kjærlig sted å vokse opp i.", "en": "Treat your spouse and children with patience and gentleness—kindness turns the home into a safe haven of love.", "ar": "عامل زوجك وأبناءك بالرفق واللين وسعة الصدر؛ فما دخل الرفق بيتاً إلا زيّنه بالسكينة والمودة.", "so": "Ula dhaqan xaaskaaga iyo carruurtaada dulqaad iyo naxariis – naxariistu waxay guriga ka dhigtaa meel ammaan ah.", "tr": "Eşine ve çocuklarına sabır ve yumuşaklıkla yaklaş; merhamet girdiği her evi huzur ve sevgiyle güzelleştirir.", "ku": "Bi hevjîn û zarokên xwe re bi sebir û nermî tevbigere; nermî malê dike cihê aramî û hezkirinê.", "ur": "اپنے شریکِ حیات اور بچوں سے نرمی اور صبر کا برتاؤ کریں؛ نرمی گھر کو محبت اور سکون کا گہوارہ بنا دیتی ہے۔", "fa": "با همسر و فرزندان با صبر و مهربانی رفتار کن؛ نرمی خانه را به پناهگاهی امن و پرمهر تبدیل می‌کند.", "ps": "له خپلې کورنۍ او ماشومانو سره په صبر او نرمۍ چلند وکړه؛ نرمي کور د سکون او مینې ځای ګرځوي."}, "ref": {"nb": "Sahih Muslim", "en": "Sahih Muslim", "ar": "رواه مسلم", "so": "Saxiix Muslim", "tr": "Sahîh-i Müslim", "ku": "Sehîha Muslim", "ur": "صحیح مسلم", "fa": "صحیح مسلم", "ps": "صحیح مسلم"}}, {"arabic": "« رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا »", "season": {"nb": "Bønn for familien", "en": "Prayer for Family", "ar": "الدعاء للأهل والذرية", "so": "Ducada Qoyska", "tr": "Aile ve Evlatlar İçin Dua", "ku": "Duaya ji bo Malbatê", "ur": "اہلِ خانہ اور اولاد کے لیے دعا", "fa": "دعا برای خانواده و فرزندان", "ps": "د کورنۍ او اولاد لپاره دعا"}, "text": {"nb": "Be jevnlig denne koranske bønnen for ektefelle og barn, og vær et godt forbilde i bønn, tale og oppførsel.", "en": "Make this Quranic supplication regularly for your spouse and children, and lead them by loving example.", "ar": "أكثر من هذا الدعاء القرآني لأهلك وأبنائك في سجودك وخلوتك، وكن قدوةً صالحةً لهم في الصلاة والخلق والمعاملة.", "so": "Ku celceli ducadan Quraanka ah ee qoyska iyo carruurta, uguna noqo tusaale wanaagsan.", "tr": "Eşin ve evlatların için bu Kur'an duasını sıkça oku; namazda, sözde ve davranışta onlara güzel örnek ol.", "ku": "Vê duaya Qur'anî ji bo malbat û zarokên xwe pir bixwîne û ji wan re bibe mînakeke baş.", "ur": "اپنے اہلِ خانہ اور اولاد کے لیے یہ قرآنی دعا کثرت سے مانگیں اور اخلاق و عبادت میں ان کے لیے بہترین نمونہ بنیں۔", "fa": "این دعای قرآنی را همواره برای همسر و فرزندان بخوان و در نماز و اخلاق الگوی نیکویی برای آنان باش.", "ps": "دا قرآني دعا تل د خپلې کورنۍ او اولاد لپاره کوه او په لمانځه او اخلاقو کې ورته غوره بېلګه شه."}, "ref": {"nb": "Surah Al-Furqan – vers 74", "en": "Surah Al-Furqan – Verse 74", "ar": "سورة الفرقان – الآية 74", "so": "Suuradda Al-Furqaan – Aayadda 74", "tr": "Furkân Suresi – 74. Ayet", "ku": "Sûreya Furqan – Ayeta 74", "ur": "سورۃ الفرقان – آیت 74", "fa": "سوره فرقان – آیه ۷۴", "ps": "سورت الفرقان – ۷۴ آیت"}}, {"arabic": "« أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ »", "season": {"nb": "Gode vaner", "en": "Consistent Good Habits", "ar": "المداومة على الخير", "so": "Joogtaynta Camalka Wanaagsan", "tr": "İyilikte Süreklilik", "ku": "Berdewamiya Qenciyê", "ur": "نیکی میں استقامت", "fa": "تداوم در کار نیک", "ps": "په نېکۍ کې دوام"}, "text": {"nb": "To sider fra Koranen hver dag, eller en fast god gjerning hver uke, bygger et sterkt åndelig fundament over tid.", "en": "Two pages of the Quran daily, or one steady good deed each week, builds a lasting spiritual foundation.", "ar": "قراءة صفحتين من القرآن يومياً أو المحافظة على وردٍ ثابت وصدقةٍ منتظمة خيرٌ وأبقى من حماسٍ مؤقت ثم انقطاع.", "so": "Laba bog oo Quraan ah maalin kasta ama camal wanaagsan oo joogto ah ayaa dhisa iimaan adag.", "tr": "Her gün iki sayfa Kur'an okumak veya düzenli bir iyiliği sürdürmek, zamanla sağlam bir manevi temel oluşturur.", "ku": "Xwendina du rûpelên Qur'anê her roj an qenciyeke birêkûpêk bingeheke ruhanî ya xurt ava dike.", "ur": "روزانہ قرآنِ کریم کے دو صفحات یا ہفتہ وار ایک مستقل نیکی عارضی جوش سے کہیں بہتر اور پائیدار ہے۔", "fa": "خواندن دو صفحه قرآن در روز یا پایبندی به یک کار نیک منظم، بنیانی استوار و ماندگار برای روح می‌سازد.", "ps": "هره ورځ د قرآن دوه پاڼې لوستل یا په یوه منظمه نېکۍ دوام کول له لنډمهالې هڅې ډېر غوره دی."}, "ref": {"nb": "Sahih al-Bukhari & Muslim", "en": "Sahih al-Bukhari & Muslim", "ar": "متفق عليه (البخاري ومسلم)", "so": "Saxiixul Bukhaari & Muslim", "tr": "Buhârî & Müslim", "ku": "Buxarî û Muslim", "ur": "صحیح بخاری و مسلم", "fa": "صحیح بخاری و مسلم", "ps": "صحیح بخاري او مسلم"}}, {"arabic": "« أَنَا عِنْدَ ظَنِّ عَبْدِي بِي »", "season": {"nb": "Optimisme & håp", "en": "Good Expectation of Allah", "ar": "حسن الظن بالله", "so": "Rajo-wanaagga Alle", "tr": "Allah'a Hüsn-i Zan", "ku": "Hêviya Baş ji Xwedê", "ur": "اللہ سے حسنِ ظن", "fa": "حسن ظن به خداوند", "ps": "پر الله ښه ګومان"}, "text": {"nb": "Ha gode forventninger til Allah og møt fremtiden med håp – optimisme gir mot og kraft til å handle konstruktivt.", "en": "Hold high hopes in Allah's mercy and face the future with optimism—faith-driven hope gives strength to act.", "ar": "أحسن الظن بربك وتفاءل بالخير دائماً؛ فالتفاؤل الصادق يمنحك طاقةً إيجابيةً ويفتح لك آفاق السعي والنجاح.", "so": "Ku qab Alle rajo wanaagsan – rajo-wanaaggu wuxuu ku siiyaa geesinimo iyo awood aad ku horumarto.", "tr": "Allah'ın rahmetine daima hüsn-i zan besle; umut ve iyimserlik insana azim ve güç verir.", "ku": "Herdem hêviya xêrê ji Xwedê bike; geşbînî hêz û wêrekiyê dide mirov.", "ur": "ہمیشہ اللہ کی رحمت سے اچھی امید رکھیں؛ مثبت سوچ اور حسنِ ظن انسان کو آگے بڑھنے کی ہمت دیتا ہے۔", "fa": "همواره به رحمت خداوند خوش‌بین باش؛ امید و حسن ظن به انسان نیرو و انگیزه تلاش می‌دهد.", "ps": "تل د الله له رحمته ښه هیله ولره؛ نېک ګومان او هیله انسان ته د پرمختګ ځواک ورکوي."}, "ref": {"nb": "Hadith Qudsi – Bukhari & Muslim", "en": "Hadith Qudsi – Bukhari & Muslim", "ar": "حديث قدسي (البخاري ومسلم)", "so": "Xadiis Qudsi – Bukhaari & Muslim", "tr": "Kudsî Hadis – Buhârî & Müslim", "ku": "Hedîsa Qudsî – Buxarî û Muslim", "ur": "حدیث قدسی – بخاری و مسلم", "fa": "حدیث قدسی – بخاری و مسلم", "ps": "حدیث قدسي – بخاري او مسلم"}}, {"arabic": "« بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ »", "season": {"nb": "Beskyttelsesdhikr", "en": "Dhikr of Protection", "ar": "أذكار الصباح والمساء", "so": "Dikriga Ilaalinta", "tr": "Sabah-Akşam Korunma Zikri", "ku": "Zikrê Parastinê", "ur": "صبح و شام کی حفاظت کی دعا", "fa": "ذکر حفاظت صبح و شام", "ps": "د سهار او ماښام د ساتنې ذکر"}, "text": {"nb": "Les denne bønnen tre ganger om morgenen og tre ganger om kvelden, og lær den til barna dine før de går til skolen.", "en": "Recite this supplication three times in the morning and evening, and teach it to your children before heading to school.", "ar": "ردّد هذا الذكر ثلاث مرات صباحاً وثلاثاً مساءً، وعلّمه لأبنائك قبل خروجهم للمدرسة؛ فهو حصنٌ وحفظٌ بإذن الله.", "so": "Akhri ducadan saddex jeer subaxdii iyo galabtii, barna carruurtaada ka hor inta aysan dugsiga aadin.", "tr": "Bu zikri sabah ve akşam üçer kez oku, çocuklarına okula gitmeden önce öğret; Allah'ın izniyle koruyucu bir kalkandır.", "ku": "Vî zikrî sibeh û êvaran sê caran bixwîne û berî ku zarok biçin dibistanê fêrî wan bike.", "ur": "اس دعا کو صبح و شام تین تین مرتبہ پڑھیں اور بچوں کو اسکول جاتے وقت یاد کروائیں؛ یہ اللہ کے اذن سے حفاظت کا حصار ہے۔", "fa": "این ذکر را صبح و شام سه بار بخوان و پیش از رفتن فرزندان به مکتب به آنان بیاموز؛ مایه حفظ و آرامش است.", "ps": "دا ذکر سهار او ماښام درې درې ځله وایه او ماشومانو ته یې له ښوونځي مخکې ورزده کړه؛ د الله په اذن د ساتنې کلا ده."}, "ref": {"nb": "Sunan Abi Dawud & At-Tirmidhi", "en": "Sunan Abi Dawud & At-Tirmidhi", "ar": "رواه أبو داود والترمذي", "so": "Sunan Abii Daa'uud & At-Tirmidi", "tr": "Ebû Dâvûd & Tirmizî", "ku": "Ebû Dawûd û Tirmizî", "ur": "سنن ابی داؤد و ترمذی", "fa": "سنن ابوداوود و ترمذی", "ps": "سنن ابي داود او ترمذي"}}, {"arabic": "« اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ »", "season": {"nb": "Mot bekymring & slapphet", "en": "Relief from Anxiety", "ar": "دعاء تفريج الهمّ", "so": "Ducada Ka-hortagga Welwelka", "tr": "Üzüntü ve Tembellikten Sığınma", "ku": "Duaya li dijî Xem û Tembeliyê", "ur": "غم اور سستی سے پناہ", "fa": "دعا برای رفع غم و سستی", "ps": "له غم او سستۍ پناه"}, "text": {"nb": "En kraftfull profetisk bønn for mental styrke, indre ro og ny energi mot stress, bekymring og utsettelse.", "en": "A powerful prophetic prayer for mental resilience, peace of mind, and renewed energy against worry and procrastination.", "ar": "دعاء نبوي جامع يُعين على تجاوز القلق والتوتر والكسل، ويمنح النفس همّةً ونشاطاً وراحة بال.", "so": "Duco nebi oo awood leh oo kaa caawisa ka gudbidda welwelka, murugada iyo caajiska.", "tr": "Kaygı, stres ve tembelliğe karşı zihinsel güç ve taze enerji veren kapsamlı bir peygamber duasıdır.", "ku": "Duayeke pêxemberî ya bi hêz e li dijî xemgînî, stres û tembeliyê.", "ur": "پریشانی، ذہنی دباؤ اور سستی سے نجات اور نئی ہمت و توانائی کے لیے ایک جامع نبوی دعا۔", "fa": "دعای جامع نبوی برای رهایی از اضطراب، اندوه و سستی و یافتن آرامش و انگیزه تازه.", "ps": "د اندېښنې، خپګان او سستۍ څخه د خلاصون او نوې انرژۍ لپاره جامع نبوي دعا."}, "ref": {"nb": "Sahih al-Bukhari", "en": "Sahih al-Bukhari", "ar": "رواه البخاري", "so": "Saxiixul Bukhaari", "tr": "Sahîh-i Buhârî", "ku": "Sehîha Buxarî", "ur": "صحیح البخاری", "fa": "صحیح بخاری", "ps": "صحیح بخاري"}}, {"arabic": "« اللَّهُمَّ بَارِكْ لِأُمَّتِي فِي بُكُورِهَا »", "season": {"nb": "Morgenens velsignelse", "en": "Blessing of Early Morning", "ar": "بركة البكور", "so": "Barakada Aroorta Hore", "tr": "Erken Kalkmanın Bereketi", "ku": "Bereketa Sibeha Zû", "ur": "صبح سویرے کی برکت", "fa": "برکت سحرخیزی", "ps": "د سهار وختي برکت"}, "text": {"nb": "Tidlig start etter Fajr gir klarere tanker, mer ro i familien og større utbytte i både studier og arbeid.", "en": "Starting early after Fajr brings mental clarity, peaceful family mornings, and greater productivity in study and work.", "ar": "البدء المبكر بعد صلاة الفجر يجمع لك صفاء الذهن وبركة الوقت وإنجازاً مضاعفاً في الدراسة والعمل.", "so": "Bilaabidda subaxda hore kaddib salaadda Subax waxay keentaa maskax furan iyo barako waqtiga ah.", "tr": "Sabah namazından sonra güne erken başlamak zihin açıklığı, aile huzuru ve iş/eğitimde bereket getirir.", "ku": "Destpêkirina zû piştî nimêja sibê hişê zelal û bereketa demê tîne.", "ur": "فجر کے بعد دن کا جلد آغاز ذہنی یکسوئی، گھر میں سکون اور تعلیم و کاروبار میں غیر معمولی برکت لاتا ہے۔", "fa": "آغاز زودهنگام روز پس از نماز فجر، ذهن را شفاف و زمان را در کار و تحصیل پربرکت می‌سازد.", "ps": "د سهار له لمانځه وروسته وختي کار پیلول ذهن صفا کوي او په زده‌کړه او کار کې برکت راولي."}, "ref": {"nb": "Sunan Abi Dawud & At-Tirmidhi", "en": "Sunan Abi Dawud & At-Tirmidhi", "ar": "رواه أبو داود والترمذي", "so": "Sunan Abii Daa'uud & At-Tirmidi", "tr": "Ebû Dâvûd & Tirmizî", "ku": "Ebû Dawûd û Tirmizî", "ur": "سنن ابی داؤد و ترمذی", "fa": "سنن ابوداوود و ترمذی", "ps": "سنن ابي داود او ترمذي"}}, {"arabic": "« مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ »", "season": {"nb": "Fellesskap & omsorg", "en": "Community Care", "ar": "التراحم والتكافل", "so": "Is-garab-istaagga Bulshada", "tr": "Dayanışma ve Merhamet", "ku": "Hevgirtin û Dilovanî", "ur": "باہمی ہمدردی اور تعاون", "fa": "همدلی و همبستگی", "ps": "ټولنیزه خواخوږي"}, "text": {"nb": "Spør etter en venn du ikke har sett i moskeen på en stund, besøk de syke og støtt nye familier i Harstad.", "en": "Check on a friend you haven't seen at the mosque lately, visit the sick, and welcome newly arrived families in Harstad.", "ar": "تفقّد من غاب عن المسجد، وزُر المريض، وساعد الأسر الجديدة في هارستاد؛ فبالتراحم والتكافل نكون كالجسد الواحد.", "so": "Weydii saaxiibka aadan muddo ku arag masjidka, booqo bukaanka, soo dhoweeyna qoysaska cusub ee Harstad.", "tr": "Camide bir süredir göremediğin kardeşini ara, hastaları ziyaret et ve Harstad'a yeni taşınan ailelere destek ol.", "ku": "Li hevalê ku demek e li mizgeftê nedîtiye bipirse, serdana nexweşan bike û alîkariya malbatên nû bike.", "ur": "مسجد میں غیر حاضر ساتھی کی خیریت دریافت کریں، بیماروں کی عیادت کریں اور ہارسٹاڈ میں آنے والے نئے خاندانوں کی مدد کریں۔", "fa": "جویای حال دوستی باش که مدتی در مسجد ندیده‌ای، از بیماران عیادت کن و خانواده‌های تازه‌وارد هارستاد را یاری رسان.", "ps": "د هغه ملګري پوښتنه وکړه چې له ډېرې مودې په جومات کې نه دی لیدل شوی، د ناروغانو پوښتنه کوه او له نویو کورنیو سره مرسته وکړه."}, "ref": {"nb": "Sahih al-Bukhari & Muslim", "en": "Sahih al-Bukhari & Muslim", "ar": "متفق عليه (البخاري ومسلم)", "so": "Saxiixul Bukhaari & Muslim", "tr": "Buhârî & Müslim", "ku": "Buxarî û Muslim", "ur": "صحیح بخاری و مسلم", "fa": "صحیح بخاری و مسلم", "ps": "صحیح بخاري او مسلم"}}, {"arabic": "« أَفْشُوا السَّلَامَ بَيْنَكُمْ »", "season": {"nb": "Fred & samhold", "en": "Spreading Peace", "ar": "إفشاء السلام", "so": "Faafinta Salaanta", "tr": "Selamı Yaymak", "ku": "Belavkirina Silavê", "ur": "سلام کو عام کرنا", "fa": "گسترش سلام و دوستی", "ps": "د سلام خپرول"}, "text": {"nb": "Hils varmt på både kjente og ukjente når du kommer inn i moskeen eller møter folk på gaten – fredshilsenen åpner hjerter.", "en": "Greet warmly both those you know and those you don't when entering the mosque—spreading peace opens hearts.", "ar": "ألقِ السلام بحرارة على من تعرف ومن لا تعرف عند دخول المسجد وفي طريقك؛ فإفشاء السلام يزرع المحبة ويُذهب الجفاء.", "so": "Si diirran u salaan qofkaad taqaan iyo kan aadan aqoonba markaad masjidka gasho – salaantu waxay furtaa quluubta.", "tr": "Camiye girdiğinde tanıdığına da tanımadığına da içtenlikle selam ver; selamı yaymak kalpler arasında sevgi doğurur.", "ku": "Dema dikevî mizgeftê bi dilgermî silavê li kesên nas û nenas bike; belavkirina silavê dilan nêzîk dike.", "ur": "مسجد میں داخل ہوتے وقت جاننے اور نہ جاننے والے سب کو خندہ پیشانی سے سلام کریں؛ سلام محبت پیدا کرتا ہے۔", "fa": "هنگام ورود به مسجد به آشنا و ناآشنا با گرمی سلام کن؛ گسترش سلام دل‌ها را به هم نزدیک می‌سازد.", "ps": "جومات ته د ننوتلو پر مهال اشنا او نااشنا ټولو ته په توده توګه سلام واچوه؛ سلام زړونه سره نږدې کوي."}, "ref": {"nb": "Sahih Muslim", "en": "Sahih Muslim", "ar": "رواه مسلم", "so": "Saxiix Muslim", "tr": "Sahîh-i Müslim", "ku": "Sehîha Muslim", "ur": "صحیح مسلم", "fa": "صحیح مسلم", "ps": "صحیح مسلم"}}, {"arabic": "« يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ »", "season": {"nb": "Tid & ettertanke", "en": "Valuing Time", "ar": "اغتنام الوقت ومحاسبة النفس", "so": "Qiimeynta Waqtiga", "tr": "Zamanı Değerlendirmek", "ku": "Nirxandina Demê", "ur": "وقت کی قدر اور محاسبہ", "fa": "قدر زمان و خودارزیابی", "ps": "د وخت قدر او محاسبه"}, "text": {"nb": "Ta noen stille minutter hver kveld til å reflektere over dagen din: hva gjorde jeg godt i dag, og hvordan kan jeg bli litt bedre i morgen?", "en": "Take a quiet few minutes each evening to reflect: what good did I send forward today, and how can I grow tomorrow?", "ar": "خصّص دقائق هادئة كل مساء لمحاسبة نفسك بصدق: ما الخير الذي قدّمته اليوم؟ وكيف أكون غداً أقرب إلى الله وأنفع للناس؟", "so": "Qaado daqiiqado deggan fiidkii si aad naftaada u xisaabiso: khayr kee baan maanta sameeyay?", "tr": "Her akşam birkaç sakin dakika ayırıp kendini muhasebe et: Bugün yarına hangi iyiliği hazırladım?", "ku": "Her êvar çend deqeyên aram ji bo lêpirsîna xwe veqetîne: min îro çi xêr ji bo sibê şand?", "ur": "ہر شام چند پرسکون لمحے اپنے محاسبے کے لیے نکالیں کہ آج میں نے آخرت اور انسانیت کے لیے کیا خیر آگے بھیجا؟", "fa": "هر شب چند دقیقه آرام به خودارزیابی اختصاص بده: امروز چه کار نیکی برای فردا پیش فرستادم؟", "ps": "هره شپه څو آرامې دقیقې له خپل ځان سره محاسبه وکړه: نن مې د سبا لپاره کومه نېکي وړاندې کړه؟"}, "ref": {"nb": "Surah Al-Hashr – vers 18", "en": "Surah Al-Hashr – Verse 18", "ar": "سورة الحشر – الآية 18", "so": "Suuradda Al-Xashr – Aayadda 18", "tr": "Haşr Suresi – 18. Ayet", "ku": "Sûreya Heşr – Ayeta 18", "ur": "سورۃ الحشر – آیت 18", "fa": "سوره حشر – آیه ۱۸", "ps": "سورت الحشر – ۱۸ آیت"}}];
    window.NKS_WISDOM_ITEMS = Array.isArray(window.NKS_WISDOM_ITEMS) ? window.NKS_WISDOM_ITEMS : [];
    const norm = (s) => String(s || '').replace(/[\u064B-\u065F\u0670\s«»"'()۝]+/g, '');
    const existing = new Set(window.NKS_WISDOM_ITEMS.map(x => norm(x && x.arabic)));
    extra.forEach(item => {
      const k = norm(item.arabic);
      if (k && !existing.has(k)) {
        window.NKS_WISDOM_ITEMS.push(item);
        existing.add(k);
      }
    });
  })();
  const STORAGE_KEY = "nks_harstad_v10_store";
  const ADMIN_SESSION_KEY = "nks_admin_logged_in";
  const ADMIN_USER_SESSION_KEY = "nks_admin_session_user";
  const ADMIN_LAST_ACTIVE_KEY = "nks_admin_last_active_ts";
  const ADMIN_LOCK_KEY = "nks_admin_login_lock_v1";
  const ADMIN_IDLE_TIMEOUT_MS = 30 * 60 * 1000;
  const ADMIN_MAX_FAILED_ATTEMPTS = 5;
  const ADMIN_LOCKOUT_MS = 5 * 60 * 1000;

  const ADMIN_I18N = {"nb": {"wrongCreds": "Feil brukernavn eller passord.", "autoTransBtn": "🌐 Oversett automatisk til alle 9 språk", "translating": "Oversetter til alle 9 språk...", "transDone": "Oversatt og fylt ut for alle 9 språk! Du kan justere tekstene før lagring.", "savedOk": "Lagret og oppdatert på nettstedet!", "confirmDel": "Er du sikker på at du vil slette dette elementet?", "addNewsHead": "Legg til / Rediger nyhet eller aktivitet", "publishedNewsHead": "Publiserte nyheter & aktiviteter (klikk Rediger for å endre tekst/bilder)", "lblTitle": "Tittel", "lblExcerpt": "Kort sammendrag", "lblBody": "Fulltekst (bruk [IMG1], [IMG2] for å plassere bilder midt i teksten)", "lblCat": "Kategori", "lblDate": "Dato", "lblCoverImg": "Hovedbilde (vannmerke legges automatisk øverst til venstre)", "lblInlineImgs": "Bilder inne i teksten (slik som iHarstad)", "btnAddInline": "+ Legg til bilde i teksten", "lblPdf": "PDF-vedlegg (valgfritt – kan åpnes og lastes ned)", "btnPublish": "Publiser / Lagre nyhet", "btnNewItem": "+ Nytt innlegg", "tickerHead": "Administrer nyhetsstripe (varighet & alle 9 språk)", "lblTickerText": "Kunngjøringstekst", "lblStartDate": "Vis fra dato", "lblEndDate": "Vis til dato", "lblActive": "Aktiv", "knightHead": "Månedens Ridder (Fares al-Shahr) – Koranskolen", "lblStudentName": "Barnets navn", "lblMonth": "Måned / År", "lblPhoto": "Bilde (last opp)", "lblEncouragement": "Oppmuntrende tekst", "btnArchiveKnight": "Lagre & flytt forrige til arkiv", "quranInfoHead": "Beskrivelse & timeplan – Koranskolen", "lblSchedule": "Tidspunkt & sted", "galleryPhotoHead": "Legg til bilde i bildealbum (6 kategorier + vannmerke)", "galleryVideoHead": "Legg til video i videogalleri (YouTube / MP4)", "lblCaption": "Bildetekst / Tittel", "lblVideoUrl": "YouTube-lenke eller MP4-URL", "btnAddPhoto": "+ Last opp bilde", "btnAddVideo": "+ Legg til video", "membersHead": "Medlemsregister – Søk, import, eksport & 15-årsrapport", "btnAddMember": "+ Legg til medlem", "colName": "Navn", "colFnr": "Fødselsnr.", "colAge": "Alder nå / ved reg.", "colPhone": "Telefon", "colAddress": "Adresse", "colGroup": "Gruppe", "colStatus": "Status", "colActions": "Handlinger", "statusActive": "Aktiv", "statusWithdrawn": "Utmeldt", "needs15Confirm": "Trenger 15-års bekreftelse", "confirmed15": "Bekreftet", "markConfirmed": "Bekreft 15+", "importDone": "Importerte medlemmer:", "smsHead": "Utsending av gruppe-SMS til medlemmer & komiteer", "lblTargetGroup": "Velg mottakergruppe", "lblSmsMsg": "SMS-melding", "lblRecipients": "Gyldige telefonnumre (+47):", "btnExportSms": "Eksporter SMS-liste (CSV)", "btnSendSms": "Send via SMS-gateway", "smsGatewayNote": "Når SMS-kreditt kjøpes (f.eks. Sveve, Link Mobility eller Twilio), legg inn API-URL i Konstanter for direkte utsending.", "smsReadyMsg": "Klar for utsending til valgt gruppe! CSV/API-data generert.", "boardMgrHead": "Administrer styremedlemmer (med kvalifikasjoner & erfaring)", "lblRole": "Rolle / Verv", "lblBio": "Kvalifikasjoner og erfaring", "btnAddBoard": "+ Lagre styremedlem", "donateMgrHead": "Donasjoner – Vipps, bankkonto & QR-kode", "lblVippsNum": "Vipps-nummer", "lblBankAcc": "Bankkontonummer", "lblVippsQr": "Vipps QR-kode (bilde)", "constantsHead": "Nettstedets konstanter, kategorier, Tawkit & BankID", "lblNewCat": "Ny nyhetskategori (navn)", "btnAddCat": "+ Legg til kategori", "lblCarouselSec": "Bildegalleri-intervall (sekunder)", "lblTawkitImport": "Importer Tawkit bønnetider (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Lagre alle innstillinger"}, "en": {"wrongCreds": "Invalid username or password.", "autoTransBtn": "🌐 Auto-translate to all 9 languages", "translating": "Translating to all 9 languages...", "transDone": "Translated across all 9 languages! You may fine-tune before saving.", "savedOk": "Saved and updated live on the website!", "confirmDel": "Are you sure you want to delete this item?", "addNewsHead": "Add / Edit News or Activity", "publishedNewsHead": "Published News & Activities (click Edit to update text/images)", "lblTitle": "Title", "lblExcerpt": "Short Summary", "lblBody": "Full Article Text (use [IMG1], [IMG2] to place photos inline between paragraphs)", "lblCat": "Category", "lblDate": "Date", "lblCoverImg": "Main Image (top-left NKS watermark applied automatically)", "lblInlineImgs": "Inline Images Inside Text (editorial layout)", "btnAddInline": "+ Add Inline Image", "lblPdf": "PDF Attachment (optional – viewable & downloadable)", "btnPublish": "Publish / Save Article", "btnNewItem": "+ New Post", "tickerHead": "Manage News Ticker (Duration & All 9 Languages)", "lblTickerText": "Announcement Text", "lblStartDate": "Display From Date", "lblEndDate": "Display Until Date", "lblActive": "Active", "knightHead": "Knight of the Month – Quran School", "lblStudentName": "Child's Name", "lblMonth": "Month / Year", "lblPhoto": "Photo (upload)", "lblEncouragement": "Encouraging Message", "btnArchiveKnight": "Save & Archive Previous", "quranInfoHead": "Quran School Description & Schedule", "lblSchedule": "Time & Location", "galleryPhotoHead": "Add Photo to Album (6 Categories + Watermark)", "galleryVideoHead": "Add Video to Gallery (YouTube / MP4)", "lblCaption": "Caption / Title", "lblVideoUrl": "YouTube Link or MP4 URL", "btnAddPhoto": "+ Upload Photo", "btnAddVideo": "+ Add Video", "membersHead": "Members Registry – Search, Import, Export & Under-15 Report", "btnAddMember": "+ Add Member", "colName": "Name", "colFnr": "National ID", "colAge": "Age Now / At Reg.", "colPhone": "Phone", "colAddress": "Address", "colGroup": "Group", "colStatus": "Status", "colActions": "Actions", "statusActive": "Active", "statusWithdrawn": "Withdrawn", "needs15Confirm": "Needs Age-15 Confirmation", "confirmed15": "Confirmed", "markConfirmed": "Confirm 15+", "importDone": "Imported members:", "smsHead": "Bulk SMS Dispatch to Members & Committees", "lblTargetGroup": "Select Recipient Group", "lblSmsMsg": "SMS Message", "lblRecipients": "Valid Phone Numbers (+47):", "btnExportSms": "Export SMS Batch (CSV)", "btnSendSms": "Send via SMS Gateway", "smsGatewayNote": "Once SMS credits are purchased (e.g. Sveve, Link Mobility, Twilio), configure the API URL in Constants for direct sending.", "smsReadyMsg": "Ready for dispatch to selected group! Batch prepared.", "boardMgrHead": "Manage Board Members (with Qualifications & Experience)", "lblRole": "Role / Position", "lblBio": "Qualifications & Experience", "btnAddBoard": "+ Save Board Member", "donateMgrHead": "Donations – Vipps, Bank Account & QR Code", "lblVippsNum": "Vipps Number", "lblBankAcc": "Bank Account Number", "lblVippsQr": "Vipps QR Code (image)", "constantsHead": "Site Constants, Categories, Tawkit & BankID", "lblNewCat": "New News Category (name)", "btnAddCat": "+ Add Category", "lblCarouselSec": "Hero Carousel Interval (seconds)", "lblTawkitImport": "Import Tawkit Prayer Times (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Save All Settings"}, "ar": {"wrongCreds": "اسم المستخدم أو كلمة المرور غير صحيحة.", "autoTransBtn": "🌐 ترجمة تلقائية لجميع اللغات التسع", "translating": "جارٍ الترجمة إلى جميع اللغات التسع...", "transDone": "تمت الترجمة وتعبئة جميع اللغات التسع! يمكنك مراجعتها قبل الحفظ.", "savedOk": "تم الحفظ وتحديث الموقع بنجاح!", "confirmDel": "هل أنت متأكد من حذف هذا العنصر؟", "addNewsHead": "إضافة / تعديل خبر أو نشاط", "publishedNewsHead": "الأخبار والأنشطة المنشورة (اضغط تعديل لتغيير النص أو الصور)", "lblTitle": "عنوان الخبر أو النشاط", "lblExcerpt": "ملخص قصير", "lblBody": "نص الخبر الكامل (استخدم [IMG1] و [IMG2] لوضع صور بين فقرات النص)", "lblCat": "التصنيف", "lblDate": "التاريخ", "lblCoverImg": "الصورة الرئيسية (يُضاف الشعار المائي الصغير أعلى اليسار تلقائياً)", "lblInlineImgs": "صور إضافية بين النص (بأسلوب صحيفة iHarstad)", "btnAddInline": "+ إضافة صورة بين النص", "lblPdf": "مرفق PDF (اختياري – قابل للفتح والتنزيل)", "btnPublish": "نشر / حفظ التعديلات", "btnNewItem": "+ إضافة خبر جديد", "tickerHead": "إدارة شريط الأخبار المتحرك (تحديد فترة العرض واللغات التسع)", "lblTickerText": "نص الإعلان في الشريط", "lblStartDate": "عرض من تاريخ", "lblEndDate": "عرض حتى تاريخ", "lblActive": "مفعّل", "knightHead": "ركن «فارس الشهر» – مدرسة القرآن الكريم", "lblStudentName": "اسم الطفل", "lblMonth": "الشهر / السنة", "lblPhoto": "صورة الطفل", "lblEncouragement": "الكلمة التشجيعية للطفل", "btnArchiveKnight": "حفظ ونقل الفارس السابق للأرشيف", "quranInfoHead": "نبذة ومواعيد مدرسة القرآن الكريم", "lblSchedule": "الأوقات والمكان", "galleryPhotoHead": "إضافة صورة لألبوم الصور (6 تصنيفات + وسم مائي)", "galleryVideoHead": "إضافة فيديو لمعرض الفيديوهات (YouTube / MP4)", "lblCaption": "وصف / عنوان", "lblVideoUrl": "رابط يوتيوب أو فيديو MP4", "btnAddPhoto": "+ رفع صورة للألبوم", "btnAddVideo": "+ إضافة فيديو", "membersHead": "إدارة الأعضاء – البحث، استيراد Excel، الطباعة وتقرير ما قبل 15 سنة", "btnAddMember": "+ إضافة عضو يدوياً", "colName": "الاسم", "colFnr": "الرقم الوطني", "colAge": "العمر الآن / عند التسجيل", "colPhone": "الهاتف", "colAddress": "العنوان", "colGroup": "المجموعة", "colStatus": "الحالة", "colActions": "إجراءات", "statusActive": "فعّال", "statusWithdrawn": "منسحب", "needs15Confirm": "يحتاج طلب تأكيد (سُجّل قبل 15)", "confirmed15": "مؤكّد", "markConfirmed": "تأكيد العضوية", "importDone": "عدد الأعضاء المستوردين:", "smsHead": "إرسال رسائل نصية جماعية (SMS) للأعضاء واللجان ومجلس الإدارة", "lblTargetGroup": "اختر المجموعة المستهدفة", "lblSmsMsg": "نص الرسالة النصية", "lblRecipients": "أرقام الهواتف الصحيحة (+47):", "btnExportSms": "تصدير أرقام الدفعة (CSV)", "btnSendSms": "إرسال عبر بوابة الرسائل", "smsGatewayNote": "عند شراء رصيد رسائل من شركة اتصالات (مثل Sveve أو Link Mobility أو Twilio)، أدخل رابط البوابة في صفحة الثوابت للإرسال المباشر.", "smsReadyMsg": "تم تجهيز أرقام المجموعة بصيغة صحيحة وجاهزة للإرسال!", "boardMgrHead": "إدارة أعضاء مجلس الإدارة (البيانات، التواصل، المؤهلات والخبرات)", "lblRole": "المنصب / الصفة", "lblBio": "نبذة عن المؤهلات والخبرات", "btnAddBoard": "+ حفظ عضو المجلس", "donateMgrHead": "بيانات التبرع – Vipps، الحساب البنكي ورمز QR", "lblVippsNum": "رقم Vipps", "lblBankAcc": "رقم الحساب البنكي", "lblVippsQr": "صورة رمز Vipps (QR)", "constantsHead": "صفحة ثوابت الموقع والتصنيفات ومواقيت Tawkit و BankID", "lblNewCat": "إضافة تصنيف جديد للأخبار", "btnAddCat": "+ إضافة تصنيف", "lblCarouselSec": "مدة انتقال المعرض الرئيسي (ثانية)", "lblTawkitImport": "استيراد جدول Tawkit (CSV/JSON)", "lblBankIdIssuer": "رابط مزوّد BankID OIDC", "lblBankIdClient": "معرّف تطبيق BankID Client ID", "lblSmsApi": "رابط بوابة الرسائل SMS Gateway API", "btnSaveSettings": "حفظ كافة الثوابت والإعدادات"}, "ur": {"wrongCreds": "غلط صارف نام یا پاس ورڈ۔", "autoTransBtn": "🌐 تمام 9 زبانوں میں خودکار ترجمہ کریں", "translating": "تمام 9 زبانوں میں ترجمہ ہو رہا ہے...", "transDone": "تمام 9 زبانوں میں ترجمہ مکمل ہو گیا!", "savedOk": "تبدیلیاں محفوظ ہو گئیں!", "confirmDel": "کیا آپ واقعی یہ آئٹم حذف کرنا چاہتے ہیں؟", "addNewsHead": "خبر یا سرگرمی شامل / ترمیم کریں", "publishedNewsHead": "شائع شدہ خبریں اور سرگرمیاں", "lblTitle": "عنوان", "lblExcerpt": "مختصر خلاصہ", "lblBody": "مکمل متن (تصاویر کے لیے [IMG1]، [IMG2] استعمال کریں)", "lblCat": "زمرہ", "lblDate": "تاریخ", "lblCoverImg": "مرکزی تصویر (اوپر بائیں واٹر مارک خودکار شامل ہوگا)", "lblInlineImgs": "متن کے درمیان اضافی تصاویر", "btnAddInline": "+ متن میں تصویر شامل کریں", "lblPdf": "PDF فائل (اختیاری)", "btnPublish": "محفوظ / شائع کریں", "btnNewItem": "+ نئی پوسٹ", "tickerHead": "نیوز ٹکر (مدت اور تمام 9 زبانیں)", "lblTickerText": "اعلان کا متن", "lblStartDate": "شروع کی تاریخ", "lblEndDate": "اختتام کی تاریخ", "lblActive": "فعال", "knightHead": "مہینے کا ستارہ – قرآن اسکول", "lblStudentName": "بچے کا نام", "lblMonth": "مہینہ / سال", "lblPhoto": "تصویر", "lblEncouragement": "حوصلہ افزا پیغام", "btnArchiveKnight": "محفوظ کریں اور گزشتہ کو آرکائیو کریں", "quranInfoHead": "قرآن اسکول کی تفصیل اور اوقات", "lblSchedule": "اوقات اور مقام", "galleryPhotoHead": "فوٹو البم میں تصویر شامل کریں (6 زمرے)", "galleryVideoHead": "ویڈیو گیلری میں ویڈیو شامل کریں", "lblCaption": "تفصیل / عنوان", "lblVideoUrl": "YouTube یا MP4 لنک", "btnAddPhoto": "+ تصویر اپ لوڈ کریں", "btnAddVideo": "+ ویڈیو شامل کریں", "membersHead": "ارکان رجسٹر – تلاش، امپورٹ، پرنٹ اور 15 سال رپورٹ", "btnAddMember": "+ رکن شامل کریں", "colName": "نام", "colFnr": "شناختی نمبر", "colAge": "عمر (موجودہ / رجسٹریشن)", "colPhone": "فون", "colAddress": "پتہ", "colGroup": "گروپ", "colStatus": "حیثیت", "colActions": "عمل", "statusActive": "فعال", "statusWithdrawn": "دستبردار", "needs15Confirm": "15 سال تصدیق درکار", "confirmed15": "تصدیق شدہ", "markConfirmed": "تصدیق کریں", "importDone": "امپورٹ شدہ ارکان:", "smsHead": "ارکان اور کمیٹیوں کو گروپ ایس ایم ایس", "lblTargetGroup": "گروپ منتخب کریں", "lblSmsMsg": "ایس ایم ایس پیغام", "lblRecipients": "درست فون نمبرز (+47):", "btnExportSms": "CSV ایکسپورٹ کریں", "btnSendSms": "SMS گیٹ وے سے بھیجیں", "smsGatewayNote": "کریڈٹ خریدنے کے بعد SMS API URL ترتیبات میں شامل کریں۔", "smsReadyMsg": "گروپ ایس ایم ایس فہرست تیار ہے!", "boardMgrHead": "بورڈ ارکان (قابلیت، تجربہ اور رابطہ)", "lblRole": "عہدہ", "lblBio": "قابلیت اور تجربہ", "btnAddBoard": "+ بورڈ رکن محفوظ کریں", "donateMgrHead": "عطیات – Vipps، بینک اکاؤنٹ اور QR کوڈ", "lblVippsNum": "Vipps نمبر", "lblBankAcc": "بینک اکاؤنٹ نمبر", "lblVippsQr": "Vipps QR تصویر", "constantsHead": "سائٹ ترتیبات، زمرے، Tawkit اور BankID", "lblNewCat": "نیا زمرہ", "btnAddCat": "+ زمرہ شامل کریں", "lblCarouselSec": "سلائیڈر کا وقفہ (سیکنڈ)", "lblTawkitImport": "Tawkit فائل امپورٹ (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "تمام ترتیبات محفوظ کریں"}, "so": {"wrongCreds": "Magaca ama furaha sirta ahi ma saxna.", "autoTransBtn": "🌐 Si toos ah ugu turjun 9-ka luqadood", "translating": "Waa la turjumayaa...", "transDone": "Waxaa loo turjumay dhammaan 9-ka luqadood!", "savedOk": "Waa la kaydiyay oo bogga waa la cusboonaysiiyay!", "confirmDel": "Ma hubtaa inaad tirtirto?", "addNewsHead": "Ku dar / Wax ka beddel War ama Hawl", "publishedNewsHead": "Wararka & Hawlaha la daabacay", "lblTitle": "Cinwaanka", "lblExcerpt": "Soo koobid", "lblBody": "Qoraalka buuxa (isticmaal [IMG1], [IMG2] sawirrada dhexda)", "lblCat": "Qaybta", "lblDate": "Taariikhda", "lblCoverImg": "Sawirka koowaad (calaamadda NKS waa la saaraa)", "lblInlineImgs": "Sawirro dheeraad ah oo qoraalka dhexdiisa ah", "btnAddInline": "+ Ku dar sawir dhexda ah", "lblPdf": "Faylka PDF (ikhtiyaari)", "btnPublish": "Daabac / Kaydi", "btnNewItem": "+ War cusub", "tickerHead": "Maamul Xariijinta Wararka (Muddada & 9-ka luqadood)", "lblTickerText": "Qoraalka ogeysiiska", "lblStartDate": "Laga bilaabo", "lblEndDate": "Ilaa taariikhda", "lblActive": "Shaqaynaya", "knightHead": "Geesiga Bisha – Dugsiga Quraanka", "lblStudentName": "Magaca ilmaha", "lblMonth": "Bisha / Sannadka", "lblPhoto": "Sawirka", "lblEncouragement": "Fariinta dhiirrigelinta", "btnArchiveKnight": "Kaydi & keydi kii hore", "quranInfoHead": "Faahfaahinta & Jadwalka Dugsiga Quraanka", "lblSchedule": "Waqtiga & Goobta", "galleryPhotoHead": "Ku dar sawir (6 qaybood + calaamad)", "galleryVideoHead": "Ku dar muuqaal (YouTube / MP4)", "lblCaption": "Sharaxaad / Cinwaan", "lblVideoUrl": "Linkiga YouTube ama MP4", "btnAddPhoto": "+ Soo geli sawir", "btnAddVideo": "+ Ku dar muuqaal", "membersHead": "Diiwaanka Xubnaha – Raadin, Excel & Warbixinta 15 sano", "btnAddMember": "+ Ku dar xubin", "colName": "Magaca", "colFnr": "Aqoonsiga", "colAge": "Da'da", "colPhone": "Telefoonka", "colAddress": "Ciwaanka", "colGroup": "Kooxda", "colStatus": "Xaaladda", "colActions": "Ficillo", "statusActive": "Firfircoon", "statusWithdrawn": "Ka baxay", "needs15Confirm": "U baahan xaqiijin 15+", "confirmed15": "La xaqiijiyay", "markConfirmed": "Xaqiiji", "importDone": "Xubnaha la soo geliyay:", "smsHead": "Diridda Fariin-wadareedka SMS", "lblTargetGroup": "Dooro kooxda", "lblSmsMsg": "Fariinta SMS", "lblRecipients": "Lambarrada saxda ah (+47):", "btnExportSms": "Dhoofi liiska SMS (CSV)", "btnSendSms": "Dir SMS", "smsGatewayNote": "Ku dar API URL ee SMS marka aad iibsato dhibcaha SMS.", "smsReadyMsg": "Liiska SMS waa diyaar!", "boardMgrHead": "Guddiga Maamulka (Aqoon & Khibrad)", "lblRole": "Xilka", "lblBio": "Aqoonta & Khibradda", "btnAddBoard": "+ Kaydi xubinta guddiga", "donateMgrHead": "Tabaruca – Vipps, Bangiga & QR", "lblVippsNum": "Lambarka Vipps", "lblBankAcc": "Koontada Bangiga", "lblVippsQr": "Sawirka QR Vipps", "constantsHead": "Goobta, Qaybaha, Tawkit & BankID", "lblNewCat": "Qayb warar cusub", "btnAddCat": "+ Ku dar qayb", "lblCarouselSec": "Waqtiga beddelka sawirrada (ilbiriqsi)", "lblTawkitImport": "Soo geli Tawkit (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Kaydi dhammaan"}, "tr": {"wrongCreds": "Hatalı kullanıcı adı veya şifre.", "autoTransBtn": "🌐 Tüm 9 dile otomatik çevir", "translating": "9 dile çevriliyor...", "transDone": "Tüm 9 dile çevrildi! Kaydetmeden önce düzenleyebilirsiniz.", "savedOk": "Kaydedildi ve sitede güncellendi!", "confirmDel": "Bu öğeyi silmek istediğinizden emin misiniz?", "addNewsHead": "Haber / Etkinlik Ekle veya Düzenle", "publishedNewsHead": "Yayınlanan Haberler & Etkinlikler", "lblTitle": "Başlık", "lblExcerpt": "Kısa Özet", "lblBody": "Tam Metin (metin içi görsel için [IMG1], [IMG2] kullanın)", "lblCat": "Kategori", "lblDate": "Tarih", "lblCoverImg": "Ana Görsel (sol üst filigran otomatik eklenir)", "lblInlineImgs": "Metin İçi Görseller", "btnAddInline": "+ Metin İçi Görsel Ekle", "lblPdf": "PDF Eki (isteğe bağlı)", "btnPublish": "Yayınla / Kaydet", "btnNewItem": "+ Yeni İçerik", "tickerHead": "Haber Bandı Yönetimi (Süre & 9 Dil)", "lblTickerText": "Duyuru Metni", "lblStartDate": "Başlangıç Tarihi", "lblEndDate": "Bitiş Tarihi", "lblActive": "Aktif", "knightHead": "Ayın Örnek Öğrencisi – Kur'an Okulu", "lblStudentName": "Öğrencinin Adı", "lblMonth": "Ay / Yıl", "lblPhoto": "Fotoğraf", "lblEncouragement": "Teşvik Mesajı", "btnArchiveKnight": "Kaydet & Öncekini Arşivle", "quranInfoHead": "Kur'an Okulu Açıklama & Program", "lblSchedule": "Saat ve Yer", "galleryPhotoHead": "Albüme Fotoğraf Ekle (6 Kategori + Filigran)", "galleryVideoHead": "Video Galerisine Ekle (YouTube / MP4)", "lblCaption": "Başlık / Açıklama", "lblVideoUrl": "YouTube veya MP4 Bağlantısı", "btnAddPhoto": "+ Fotoğraf Yükle", "btnAddVideo": "+ Video Ekle", "membersHead": "Üye Kayıtları – Arama, Excel & 15 Yaş Raporu", "btnAddMember": "+ Üye Ekle", "colName": "Ad Soyad", "colFnr": "Kimlik No", "colAge": "Yaş (Şimdi / Kayıt)", "colPhone": "Telefon", "colAddress": "Adres", "colGroup": "Grup", "colStatus": "Durum", "colActions": "İşlemler", "statusActive": "Aktif", "statusWithdrawn": "Ayrılmış", "needs15Confirm": "15+ Onayı Gerekli", "confirmed15": "Onaylandı", "markConfirmed": "Onayla", "importDone": "İçe aktarılan üye sayısı:", "smsHead": "Üyeler ve Komiteler İçin Toplu SMS", "lblTargetGroup": "Hedef Grup Seçin", "lblSmsMsg": "SMS Mesajı", "lblRecipients": "Geçerli Numaralar (+47):", "btnExportSms": "SMS Listesini Dışa Aktar (CSV)", "btnSendSms": "SMS Geçidi ile Gönder", "smsGatewayNote": "SMS kredisi satın alındığında Sabitler sekmesinden API URL'sini ekleyin.", "smsReadyMsg": "SMS grubu gönderime hazır!", "boardMgrHead": "Yönetim Kurulu (Nitelikler ve Deneyim)", "lblRole": "Görev", "lblBio": "Nitelikler ve Deneyim", "btnAddBoard": "+ Kurul Üyesini Kaydet", "donateMgrHead": "Bağış – Vipps, Banka Hesabı & QR Kodu", "lblVippsNum": "Vipps Numarası", "lblBankAcc": "Banka Hesap Numarası", "lblVippsQr": "Vipps QR Kodu (görsel)", "constantsHead": "Site Sabitleri, Kategoriler, Tawkit & BankID", "lblNewCat": "Yeni Haber Kategorisi", "btnAddCat": "+ Kategori Ekle", "lblCarouselSec": "Slayt Geçiş Süresi (saniye)", "lblTawkitImport": "Tawkit Vakit İçe Aktar (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Tüm Ayarları Kaydet"}, "ku": {"wrongCreds": "Navê bikarhêner an şîfre şaş e.", "autoTransBtn": "🌐 Bi xweber wergerîne hemû 9 zimanan", "translating": "Tê wergerandin...", "transDone": "Ji bo hemû 9 zimanan hat wergerandin!", "savedOk": "Hat tomarkirin û nûkirin!", "confirmDel": "Tu piştrast î ku dixwazî jê bibî?", "addNewsHead": "Nûçe / Çalakî Zêde bike an Biguherîne", "publishedNewsHead": "Nûçe & Çalakiyên Weşandî", "lblTitle": "Sernav", "lblExcerpt": "Kurte", "lblBody": "Nivîsa temam (ji bo wêneyên nav nivîsê [IMG1], [IMG2] bikar bîne)", "lblCat": "Beş", "lblDate": "Dîrok", "lblCoverImg": "Wêneyê Sereke (nîşana NKS li jor-çepê tê zêdekirin)", "lblInlineImgs": "Wêneyên Nav Nivîsê", "btnAddInline": "+ Wêne li nav nivîsê zêde bike", "lblPdf": "Pêveka PDF (bijarte)", "btnPublish": "Weşîne / Tomar bike", "btnNewItem": "+ Nûçeya nû", "tickerHead": "Şerîta Nûçeyan (Dem & 9 Ziman)", "lblTickerText": "Nivîsa daxuyaniyê", "lblStartDate": "Ji dîroka", "lblEndDate": "Heta dîroka", "lblActive": "Çalak", "knightHead": "Xwendekarê Mehê – Dibistana Quranê", "lblStudentName": "Navê zarokî", "lblMonth": "Meh / Sal", "lblPhoto": "Wêne", "lblEncouragement": "Peyama teşwîqê", "btnArchiveKnight": "Tomar bike & yê berê arşîv bike", "quranInfoHead": "Danasîn & Bernameya Dibistana Quranê", "lblSchedule": "Dem & Cih", "galleryPhotoHead": "Wêne li Albûmê Zêde bike (6 Beş)", "galleryVideoHead": "Vîdyo Zêde bike (YouTube / MP4)", "lblCaption": "Sernav / Şîrove", "lblVideoUrl": "Girêdana YouTube an MP4", "btnAddPhoto": "+ Wêne bar bike", "btnAddVideo": "+ Vîdyo zêde bike", "membersHead": "Tomara Endaman – Lêgerîn, Excel & Rapora Berî 15 Salî", "btnAddMember": "+ Endam zêde bike", "colName": "Nav", "colFnr": "Nasname", "colAge": "Temen", "colPhone": "Telefon", "colAddress": "Navnîşan", "colGroup": "Kom", "colStatus": "Rewş", "colActions": "Kiryar", "statusActive": "Çalak", "statusWithdrawn": "Vekişiya", "needs15Confirm": "Pêdivî bi piştrastkirinê", "confirmed15": "Piştrastkirî", "markConfirmed": "Piştrast bike", "importDone": "Endamên hatin anîn:", "smsHead": "Şandina SMS a Komî ji bo Endaman", "lblTargetGroup": "Komê hilbijêre", "lblSmsMsg": "Peyama SMS", "lblRecipients": "Hejmarên derbasdar (+47):", "btnExportSms": "Lîsteya SMS derxe (CSV)", "btnSendSms": "Bi rêya SMS Gateway bişîne", "smsGatewayNote": "Dema krediya SMS were kirîn, API URL li beşa Sabît binivîse.", "smsReadyMsg": "Lîsteya SMS amade ye!", "boardMgrHead": "Desteya Rêveber (Jêhatîbûn & Ezmûn)", "lblRole": "Erk", "lblBio": "Jêhatîbûn û Ezmûn", "btnAddBoard": "+ Endamê Desteyê tomar bike", "donateMgrHead": "Bexş – Vipps, Hesabê Bankê & QR", "lblVippsNum": "Hejmara Vipps", "lblBankAcc": "Hejmara Hesabê Bankê", "lblVippsQr": "Wêneyê QR Vipps", "constantsHead": "Sabîtên Malperê, Beş, Tawkit & BankID", "lblNewCat": "Beşa nû ya nûçeyan", "btnAddCat": "+ Beş zêde bike", "lblCarouselSec": "Dema guherîna wêneyan (çirke)", "lblTawkitImport": "Tawkit bîne (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "Hemû mîhengan tomar bike"}, "fa": {"wrongCreds": "نام کاربری یا رمز عبور نادرست است.", "autoTransBtn": "🌐 ترجمه خودکار به همه ۹ زبان", "translating": "در حال ترجمه به همه ۹ زبان...", "transDone": "به همه ۹ زبان ترجمه شد! پیش از ذخیره می‌توانید آن را بررسی کنید.", "savedOk": "ذخیره و در سایت به‌روزرسانی شد!", "confirmDel": "آیا مطمئن هستید که می‌خواهید این مورد را حذف کنید؟", "addNewsHead": "افزودن / ویرایش خبر یا فعالیت", "publishedNewsHead": "اخبار و فعالیت‌های منتشرشده (برای تغییر روی ویرایش کلیک کنید)", "lblTitle": "عنوان خبر یا فعالیت", "lblExcerpt": "خلاصه کوتاه", "lblBody": "متن کامل (از [IMG1] و [IMG2] برای قرار دادن عکس در میان متن استفاده کنید)", "lblCat": "دسته‌بندی", "lblDate": "تاریخ", "lblCoverImg": "تصویر اصلی (نشان آبی مرکز خودکار در بالا-چپ افزوده می‌شود)", "lblInlineImgs": "تصاویر اضافی درون متن", "btnAddInline": "+ افزودن تصویر درون متن", "lblPdf": "فایل ضمیمه PDF (اختیاری)", "btnPublish": "انتشار / ذخیره تغییرات", "btnNewItem": "+ مطلب جدید", "tickerHead": "مدیریت نوار اخبار متحرک (مدت نمایش و همه ۹ زبان)", "lblTickerText": "متن اطلاعیه در نوار", "lblStartDate": "نمایش از تاریخ", "lblEndDate": "نمایش تا تاریخ", "lblActive": "فعال", "knightHead": "بخش «قهرمان ماه» – مکتب قرآن کریم", "lblStudentName": "نام کودک", "lblMonth": "ماه / سال", "lblPhoto": "عکس کودک", "lblEncouragement": "پیام تشویقی برای کودک", "btnArchiveKnight": "ذخیره و انتقال قبلی به آرشیف", "quranInfoHead": "معرفی و اوقات مکتب قرآن کریم", "lblSchedule": "زمان و مکان", "galleryPhotoHead": "افزودن عکس به آلبوم (۶ دسته + نشان آبی)", "galleryVideoHead": "افزودن ویدیو به گالری (YouTube / MP4)", "lblCaption": "توضیح / عنوان", "lblVideoUrl": "لینک یوتیوب یا ویدیوی MP4", "btnAddPhoto": "+ آپلود عکس", "btnAddVideo": "+ افزودن ویدیو", "membersHead": "مدیریت اعضا – جستجو، ورود Excel، چاپ و گزارش زیر ۱۵ سال", "btnAddMember": "+ افزودن عضو", "colName": "نام", "colFnr": "شماره ملی", "colAge": "سن فعلی / هنگام ثبت", "colPhone": "تیلفون", "colAddress": "آدرس", "colGroup": "گروه", "colStatus": "وضعیت", "colActions": "عملیات", "statusActive": "فعال", "statusWithdrawn": "منصرف‌شده", "needs15Confirm": "نیاز به تأیید ۱۵+ سال", "confirmed15": "تأییدشده", "markConfirmed": "تأیید ۱۵+", "importDone": "تعداد اعضای واردشده:", "smsHead": "ارسال پیامک گروهی (SMS) به اعضا و کمیته‌ها", "lblTargetGroup": "انتخاب گروه گیرندگان", "lblSmsMsg": "متن پیامک", "lblRecipients": "شماره‌های معتبر (+47):", "btnExportSms": "خروجی لیست SMS (CSV)", "btnSendSms": "ارسال از طریق درگاه SMS", "smsGatewayNote": "پس از خرید اعتبار پیامک، آدرس API را در بخش ثوابت وارد کنید.", "smsReadyMsg": "لیست شماره‌های گروه آماده ارسال شد!", "boardMgrHead": "مدیریت اعضای هیئت مدیره", "lblRole": "سمت / نقش", "lblBio": "تحصیلات و تجربیات", "btnAddBoard": "+ ذخیره عضو هیئت مدیره", "donateMgrHead": "اطلاعات کمک مالی – Vipps، حساب بانکی و کد QR", "lblVippsNum": "شماره Vipps", "lblBankAcc": "شماره حساب بانکی", "lblVippsQr": "تصویر QR Vipps", "constantsHead": "ثوابت سایت، دسته‌بندی‌ها، Tawkit و BankID", "lblNewCat": "دسته‌بندی جدید اخبار", "btnAddCat": "+ افزودن دسته", "lblCarouselSec": "مدت تغییر اسلاید اصلی (ثانیه)", "lblTawkitImport": "ورود جدول Tawkit (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "ذخیره تمام تنظیمات"}, "ps": {"wrongCreds": "کارن نوم یا پټنوم ناسم دی.", "autoTransBtn": "🌐 ټولو ۹ ژبو ته اتومات ژباړه", "translating": "ټولو ۹ ژبو ته ژباړل کېږي...", "transDone": "ټولو ۹ ژبو ته وژباړل شو! له ثبت مخکې یې کتلی شئ.", "savedOk": "ثبت او پر سایټ تازه شو!", "confirmDel": "آیا ډاډه یاست چې دا توکی حذف کړئ؟", "addNewsHead": "خبر یا فعالیت ورزیاتول / سمول", "publishedNewsHead": "خپاره شوي خبرونه او فعالیتونه", "lblTitle": "د خبر یا فعالیت سرلیک", "lblExcerpt": "لنډیز", "lblBody": "بشپړ متن (په متن کې د عکس لپاره [IMG1] او [IMG2] وکاروئ)", "lblCat": "کټګوري", "lblDate": "نېټه", "lblCoverImg": "اصلي انځور (د مرکز نښان پخپله کیڼ پورته لګېږي)", "lblInlineImgs": "په متن کې دننه انځورونه", "btnAddInline": "+ په متن کې انځور ورزیات کړئ", "lblPdf": "د PDF فایل (اختیاري)", "btnPublish": "خپرول / ثبتول", "btnNewItem": "+ نوی مطلب", "tickerHead": "د خبري پټۍ اداره (موده او ټولې ۹ ژبې)", "lblTickerText": "د خبرتیا متن", "lblStartDate": "د پیل نېټه", "lblEndDate": "د پای نېټه", "lblActive": "فعال", "knightHead": "د «میاشتې اتل» برخه – د قرآن کریم مدرسه", "lblStudentName": "د ماشوم نوم", "lblMonth": "میاشت / کال", "lblPhoto": "د ماشوم عکس", "lblEncouragement": "د هڅونې پیغام", "btnArchiveKnight": "ثبت کړئ او پخوانی آرشیف ته ولېږئ", "quranInfoHead": "د قرآن مدرسې پېژندنه او وختونه", "lblSchedule": "وخت او ځای", "galleryPhotoHead": "البوم ته عکس ورزیاتول (۶ برخې)", "galleryVideoHead": "ګالري ته ویډیو ورزیاتول (YouTube / MP4)", "lblCaption": "سرلیک / تشریح", "lblVideoUrl": "د یوټیوب یا MP4 لینک", "btnAddPhoto": "+ عکس پورته کړئ", "btnAddVideo": "+ ویډیو ورزیات کړئ", "membersHead": "د غړو راجستر – لټون، Excel واردول، چاپ او د ۱۵ کلنۍ راپور", "btnAddMember": "+ غړی ورزیات کړئ", "colName": "نوم", "colFnr": "ملي شمېره", "colAge": "اوسنی عمر / د ثبت پر مهال", "colPhone": "ټیلیفون", "colAddress": "پته", "colGroup": "ډله", "colStatus": "حالت", "colActions": "کړنې", "statusActive": "فعال", "statusWithdrawn": "وتلی", "needs15Confirm": "د ۱۵+ کلنۍ تایید ته اړتیا", "confirmed15": "تایید شوی", "markConfirmed": "۱۵+ تایید کړئ", "importDone": "وارد شوي غړي:", "smsHead": "غړو او کمیټو ته ډله‌ییز SMS لېږل", "lblTargetGroup": "د ترلاسه کوونکو ډله وټاکئ", "lblSmsMsg": "د SMS پیغام", "lblRecipients": "کره شمېرې (+47):", "btnExportSms": "د SMS لیست صادرول (CSV)", "btnSendSms": "د SMS دروازې له لارې لېږل", "smsGatewayNote": "د SMS کریډیټ اخیستلو وروسته API لینک په ثوابت برخه کې ولیکئ.", "smsReadyMsg": "د ډلې شمېرې لېږلو ته چمتو شوې!", "boardMgrHead": "د اداري پلاوي غړو اداره", "lblRole": "دنده / مقام", "lblBio": "زده‌کړې او تجربه", "btnAddBoard": "+ د پلاوي غړی ثبت کړئ", "donateMgrHead": "مرستې – Vipps، بانکي حساب او QR کوډ", "lblVippsNum": "د Vipps شمېره", "lblBankAcc": "د بانکي حساب شمېره", "lblVippsQr": "د Vipps QR انځور", "constantsHead": "د سایټ ثوابت، کټګورۍ، Tawkit او BankID", "lblNewCat": "نوې خبري کټګوري", "btnAddCat": "+ کټګوري ورزیات کړئ", "lblCarouselSec": "د سلایډ بدلون وخت (ثانیې)", "lblTawkitImport": "د Tawkit جدول واردول (CSV/JSON)", "lblBankIdIssuer": "BankID OIDC Issuer URL", "lblBankIdClient": "BankID Client ID", "lblSmsApi": "SMS Gateway API URL", "btnSaveSettings": "ټول تنظیمات ثبت کړئ"}};

  function getLang() {
    return localStorage.getItem("nks_lang") || "nb";
  }

  const NKS_LTR_TOKEN_RE = /(?:https?:\/\/[^\s<>"'\)]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|(?:Strandgata|Skolegata)\s+\d+[A-Za-z]?(?:\s+[A-Za-z])?(?:,\s*\d{4}\s+Harstad)?|\+\d{1,3}[\s-]?\d{2,4}(?:[\s-]\d{2,4}){1,3}|\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}\.\d{1,2}\.\d{2,4}\b|\b\d{2,4}(?:[\s.]\d{2,5}){1,3}\b|\b\d{1,3}:\d{1,3}(?:[–-]\d{1,3})?\b|±\d+)/g;

  function isolateLtrTokens(str) {
    const raw = String(str == null ? "" : str);
    if (!raw) return "";
    const cleaned = raw.replace(/[\u2066\u2069]/g, "");
    return cleaned.replace(NKS_LTR_TOKEN_RE, (m) => `\u2066${m}\u2069`);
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
      return cleaned.replace(NKS_LTR_TOKEN_RE, (m) => `<bdi dir="ltr" class="nks-ltr-iso">\u2066${m}\u2069</bdi>`);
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
    return (ADMIN_I18N[l] && ADMIN_I18N[l][key]) || (ADMIN_I18N.nb && ADMIN_I18N.nb[key]) || key;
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
        "DIV", "P", "BR", "STRONG", "B", "EM", "I", "U", "SMALL", "SPAN",
        "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "BLOCKQUOTE",
        "HR", "A", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD"
      ]);
      const ALLOWED_ATTRS = new Set(["dir", "class", "style", "href", "target", "rel", "colspan", "rowspan"]);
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
    nb: `<p>Nor Kultursenter (Org.nr. 995 361 485) er et ideelt, religiøst og kulturelt trossamfunn med besøksadresse i Strandgata 19, 9405 Harstad.</p>
<p>Senteret har egne bønnesaler for kvinner og menn, undervisningsrom for Koranskolen, og sosiale fellesrom for familier, ungdom og dialog med lokalsamfunnet i Harstad. All virksomhet bygger på åpenhet, frivillighet, demokratisk styring og respekt for både islamske verdier og norsk lovgivning.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">Vårt samfunnsoppdrag</h4>
<p><strong>NOR Kultursenter Harstad ønsker å være mer enn et religiøst samlingssted – integrering, inkludering og fellesskap.</strong></p>
<p>Vi ønsker å være en aktiv samfunnsaktør som bidrar til integrering, inkludering, mangfold og et trygt fellesskap i lokalsamfunnet. Gjennom frivillig arbeid, undervisning, kulturelle, sosiale og sportslige aktiviteter ønsker vi å:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.8;">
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
    ar: `<p>مركز نور الثقافي في هارستاد (رقم التسجيل: 995 361 485) هو جمعية دينية وثقافية غير ربحية، يقع مقرّها في العنوان: Strandgata 19, 9405 Harstad.</p>
<p>يضمّ المركز قاعات صلاة مستقلة للرجال والنساء، وقاعات دراسية لمدرسة القرآن الكريم، ومساحات اجتماعية مشتركة للأسر والشباب والحوار مع المجتمع المحلي في هارستاد. وتقوم جميع أنشطة المركز على الشفافية والعمل التطوعي والإدارة الديمقراطية، واحترام القيم الإسلامية والقوانين النرويجية معاً.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">رسالتنا المجتمعية</h4>
<p><strong>يسعى مركز نور الثقافي في هارستاد إلى أن يكون أكثر من مجرد مكانٍ للقاء الديني — بل منصةً للاندماج والشمول والتعايش المجتمعي.</strong></p>
<p>نطمح إلى أن نكون فاعلاً مجتمعياً نشطاً يُسهم في الاندماج والشمول والتنوّع وبناء مجتمع محلي آمن ومتماسك. ومن خلال العمل التطوعي، والتعليم، والأنشطة الثقافية والاجتماعية والرياضية، نسعى إلى:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.9;">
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
    en: `<p>Nor Kultursenter (Org. no. 995 361 485) is a non-profit religious and cultural community located at Strandgata 19, 9405 Harstad.</p>
<p>The center features separate prayer halls for women and men, classrooms for the Quran School, and welcoming social spaces for families, youth, and dialogue with the local community in Harstad. All activities are built on transparency, volunteerism, democratic governance, and respect for both Islamic values and Norwegian law.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">Our Community Mission</h4>
<p><strong>NOR Kultursenter Harstad aims to be more than a religious gathering place – a hub for integration, inclusion, and community.</strong></p>
<p>We strive to be an active contributor in society that promotes integration, inclusion, diversity, and a safe local community. Through voluntary work, education, and cultural, social, and sports activities, we aim to:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.8;">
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
    fa: `<p>مرکز فرهنگی نور (شماره ثبت: 995 361 485) یک جامعه دینی و فرهنگی غیرانتفاعی است که به آدرس Strandgata 19, 9405 Harstad موقعیت دارد.</p>
<p>این مرکز دارای تالارهای نماز جداگانه برای مردان و زنان، صنف‌های درسی برای مکتب قرآن کریم، و فضاهای اجتماعی برای خانواده‌ها، جوانان و گفتگو با جامعه محلی هارستاد است. تمامی فعالیت‌ها بر پایه شفافیت، کار داوطلبانه، مدیریت دموکراتیک و احترام به ارزش‌های اسلامی و قوانین ناروی استوار است.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">رسالت اجتماعی ما</h4>
<p><strong>مرکز فرهنگی نور می‌خواهد فراتر از یک مکان عبادی باشد — پل ادغام، شمولیت و همبستگی اجتماعی.</strong></p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.9;">
  <li>تقویت ادغام و مشارکت فعال در جامعه ناروی.</li>
  <li>پیشگیری از انزوا، تنهایی و تبعیض.</li>
  <li>ایجاد فضاهای امن دیدار برای کودکان، جوانان، زنان و خانواده‌ها.</li>
  <li>ارتقای سلامت روان، آموزش و رشد فردی.</li>
  <li>ایجاد پل دوستی و احترام متقابل میان فرهنگ‌ها و ادیان مختلف.</li>
</ul>`,
    ps: `<p>د هارسټاد نور کلتوري مرکز (د ثبت شمېره: 995 361 485) یوه غیرانتفاعي دیني او کلتوري ټولنه ده چې په Strandgata 19, 9405 Harstad کې موقعیت لري.</p>
<p>په دې مرکز کې د نارینه وو او ښځینه وو لپاره جلا د لمانځه سالونونه، د قرآن مدرسې درسي خونې او د کورنیو او ځوانانو لپاره ټولنیزې فضاوې شته. ټول فعالیتونه پر روڼتیا، رضاکارانه کار، دموکراتیک مدیریت او اسلامي ارزښتونو او د ناروې قوانینو ته پر درناوي ولاړ دي.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">زموږ ټولنیز ماموریت</h4>
<p><strong>د هارسټاد نور کلتوري مرکز غواړي یوازې له عبادتځای څخه پورته د ادغام، ګډون او یووالي مرکز وي.</strong></p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.9;">
  <li>د ناروې په ټولنه کې د ادغام او فعال ګډون پیاوړتیا.</li>
  <li>د یوازیتوب، انزوا او تبعیض مخنیوی.</li>
  <li>د ماشومانو، ځوانانو، ښځو او کورنیو لپاره د خوندي ناستو ځایونو برابرول.</li>
  <li>د زده‌کړې، رواني روغتیا او متقابل درناوي وده.</li>
</ul>`,
    ur: `<p>نور کلچرل سینٹر (Org.nr. 995 361 485) ایک غیر منافع بخش دینی و ثقافتی کمیونٹی مرکز ہے جو Strandgata 19, 9405 Harstad میں واقع ہے۔</p>
<p>اس مرکز میں خواتین اور مردوں کے لیے علیحدہ نماز ہال، قرآن اسکول کے لیے تدریسی کمرے، اور خاندانوں، نوجوانوں اور ہارسٹاڈ کی مقامی کمیونٹی کے ساتھ مکالمے کے لیے سماجی مشترکہ کمرے موجود ہیں۔ تمام سرگرمیاں شفافیت، رضاکارانہ خدمت، جمہوری انتظام اور اسلامی اقدار و نارویجن قوانین کے احترام پر مبنی ہیں۔</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">ہمارا سماجی مشن</h4>
<p><strong>نور کلچرل سینٹر محض ایک دینی اجتماع گاہ سے بڑھ کر انضمام، شمولیت اور باہمی ربط کا مرکز بننا چاہتا ہے۔</strong></p>
<p>ہم معاشرے کے ایک فعال رکن کے طور پر انضمام، شمولیت، تنوع اور ایک محفوظ مقامی کمیونٹی کے فروغ میں کردار ادا کرنا چاہتے ہیں۔ رضاکارانہ کام، تعلیم اور ثقافتی، سماجی و کھیلوں کی سرگرمیوں کے ذریعے ہمارے مقاصد ہیں:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.9;">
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
    so: `<p>Nor Kultursenter (Org.nr. 995 361 485) waa urur diimeed iyo dhaqameed aan faa'iido doon ahayn oo xaruntiisu tahay Strandgata 19, 9405 Harstad.</p>
<p>Xaruntu waxay leedahay hoolal salaadeed oo u gaar ah dumarka iyo ragga, fasallo waxbarasho oo loogu talagalay Dugsiga Quraanka, iyo goobo bulsho oo ay ku kulmaan qoysaska, dhallinyarada iyo wada-hadalka bulshada deegaanka Harstad. Dhammaan hawlaha waxaa lagu dhisaa daahfurnaan, mutadawacnimo, maamul dimoqraadi ah iyo ixtiraamka qiyamka Islaamka iyo sharciga Norway.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">Hadafkeenna Bulsho</h4>
<p><strong>NOR Kultursenter Harstad waxay doonaysaa inay noqoto wax ka badan goob kulan diimeed – is-dhexgal, ka-qaybgal iyo wada-jir.</strong></p>
<p>Waxaan doonaynaa inaan noqonno jilaa bulsho oo firfircoon oo ka qayb qaata is-dhexgalka, ka-qaybgalka, kala-duwanaanshaha iyo bulsho ammaan ah. Anagoo adeegsanayna shaqo mutadawacnimo, waxbarasho, dhaqan, arrimo bulsho iyo ciyaaro, waxaan hiigsanaynaa:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.8;">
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
    tr: `<p>Nor Kultursenter (Org.nr. 995 361 485), Strandgata 19, 9405 Harstad adresinde faaliyet gösteren kâr amacı gütmeyen dinî ve kültürel bir topluluktur.</p>
<p>Merkezde kadınlar ve erkekler için ayrı ibadet salonları, Kur'an Okulu için derslikler ile aileler, gençler ve Harstad yerel toplumuyla diyalog için sosyal ortak alanlar bulunmaktadır. Tüm faaliyetler şeffaflık, gönüllülük, demokratik yönetim ve hem İslami değerlere hem de Norveç yasalarına saygı ilkelerine dayanmaktadır.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">Toplumsal Misyonumuz</h4>
<p><strong>NOR Kultursenter Harstad, yalnızca dinî bir buluşma yeri olmanın ötesinde; uyum, kapsayıcılık ve birliktelik merkezi olmayı hedeflemektedir.</strong></p>
<p>Yerel toplumda uyum, kapsayıcılık, çeşitlilik ve güvenli bir birlikteliğe katkı sunan aktif bir toplumsal paydaş olmayı arzuluyoruz. Gönüllü çalışmalar, eğitim, kültürel, sosyal ve sportif faaliyetler aracılığıyla şunları amaçlıyoruz:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.8;">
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
    ku: `<p>Nor Kultursenter (Org.nr. 995 361 485) civakeke olî û çandî ya ne-qezenc e ku navnîşana wê li Strandgata 19, 9405 Harstad e.</p>
<p>Navend xwedî salonên nimêjê yên cuda ji bo jin û mêran, polên xwendinê ji bo Dibistana Quranê, û cihên civakî yên hevpar ji bo malbat, ciwan û diyaloga bi civaka herêmî ya Harstadê re ye. Hemû çalakî li ser zelalî, dilxwazî, rêveberiya demokratîk û rêzgirtina hem li nirxên Îslamî û hem jî li qanûnên Norwêcê hatine avakirin.</p>
<h4 style="margin:14px 0 6px;color:var(--andalus-deep);">Erka Me ya Civakî</h4>
<p><strong>NOR Kultursenter Harstad dixwaze ji cihê civîna olî wêdetir bibe – navendeke tevlîbûn, hevgirtin û hevbeşiyê.</strong></p>
<p>Em dixwazin bibin aktorekî civakî yê çalak ku beşdarî tevlîbûn, pirrengî û civakeke ewle li herêmê dibe. Bi rêya xebata dilxwazî, perwerde, çalakiyên çandî, civakî û werzişî em armanc dikin ku:</p>
<ul style="margin:6px 0 12px;padding-inline-start:20px;line-height:1.8;">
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
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.85;">
  <li>Separate bønnesaler og vaskerom (wudu) for menn og kvinner.</li>
  <li>Parkering tilgjengelig i umiddelbar nærhet langs Strandgata og sentrum.</li>
  <li>Besøk fra skoleklasser, naboer og foreninger er hjertelig velkommen etter avtale.</li>
</ul>`,
    ar: `<p>يقع مسجدنا في قلب مدينة هارستاد في العنوان: Strandgata 19. المسجد مفتوح للصلوات الخمس اليومية، وصلاة الجمعة (الساعة 12:30)، وصلاة التراويح في شهر رمضان، وصلوات العيدين.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.9;">
  <li>قاعات صلاة ومرافق وضوء مستقلة للرجال والنساء.</li>
  <li>مواقف سيارات متاحة على بُعد خطوات على امتداد شارع Strandgata وفي وسط المدينة.</li>
  <li>نرحّب ترحيباً حاراً بزيارات الصفوف المدرسية والجيران والجمعيات بالتنسيق المسبق.</li>
</ul>`,
    en: `<p>Our mosque is centrally located in Harstad at Strandgata 19. The mosque is open for the five daily prayers, Friday prayer (Jumuah at 12:30), Tarawih prayers during Ramadan, and Eid prayers.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.85;">
  <li>Separate prayer halls and ablution (wudu) facilities for men and women.</li>
  <li>Parking available in the immediate vicinity along Strandgata and in the city center.</li>
  <li>Visits from school classes, neighbors, and organizations are warmly welcomed by appointment.</li>
</ul>`,
    fa: `<p>مسجد ما در قلب شهر هارستاد در آدرس Strandgata 19 واقع است. مسجد برای نمازهای پنج‌گانه روزانه، نماز جمعه (ساعت 12:30)، تراویح در ماه رمضان و نمازهای عیدین باز است.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.9;">
  <li>تالارهای نماز و وضوخانه‌های جداگانه برای مردان و زنان.</li>
  <li>پارکینگ موتر در نزدیکی مسجد در امتداد سرک Strandgata و مرکز شهر.</li>
  <li>از بازدید صنف‌های مکتب، همسایگان و انجمن‌ها با هماهنگی قبلی صمیمانه استقبال می‌کنیم.</li>
</ul>`,
    ps: `<p>زموږ جومات د هارسټاد په مرکز Strandgata 19 کې موقعیت لري. جومات د پنځه وخته لمونځونو، د جمعې لمانځه (12:30)، د رمضان تراویح او د اخترونو لمونځونو لپاره پرانیستی دی.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.9;">
  <li>د نارینه وو او ښځینه وو لپاره جلا د لمانځه سالونونه او اودس ځایونه.</li>
  <li>د Strandgata په اوږدو او د ښار په مرکز کې نږدې پارکینګ شتون لري.</li>
  <li>د ښوونځیو، ګاونډیانو او ټولنو لیدنو ته له مخکینۍ همغږۍ وروسته تود هرکلی وایو.</li>
</ul>`,
    ur: `<p>ہماری مسجد ہارسٹاڈ کے وسط میں Strandgata 19 پر واقع ہے۔ مسجد پنج وقتہ نماز، نمازِ جمعہ (12:30 بجے)، رمضان المبارک میں نمازِ تراویح اور عیدین کی نمازوں کے لیے کھلی رہتی ہے۔</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.9;">
  <li>مردوں اور خواتین کے لیے علیحدہ نماز ہال اور وضو خانے موجود ہیں۔</li>
  <li>Strandgata اور شہر کے مرکز کے قریب ہی پارکنگ کی سہولت دستیاب ہے۔</li>
  <li>اسکول کے طلبہ، پڑوسیوں اور تنظیموں کے دوروں کا پیشگی وقت طے کر کے خیرمقدم کیا جاتا ہے۔</li>
</ul>`,
    so: `<p>Masjidkeennu wuxuu ku yaallaa bartamaha magaalada Harstad, Strandgata 19. Masjidku wuxuu u furan yahay shanta salaadood ee maalinlaha ah, salaadda Jimcaha (12:30), taraawiixda bisha Ramadaan iyo salaadaha Ciidda.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.85;">
  <li>Hoolal salaadeed iyo meelo weeso (wudu) oo u kala gaar ah ragga iyo dumarka.</li>
  <li>Baarkin baabuur ayaa laga helaa meel u dhow dhinaca Strandgata iyo bartamaha magaalada.</li>
  <li>Booqashada ardayda dugsiyada, deriska iyo ururrada si diirran ayaa loo soo dhoweynayaa kaddib ballan-qaad.</li>
</ul>`,
    tr: `<p>Camimiz Harstad'ın merkezinde, Strandgata 19 adresinde yer almaktadır. Camimiz beş vakit namaz, Cuma namazı (12:30), Ramazan ayında teravih ve bayram namazları için açıktır.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.85;">
  <li>Erkekler ve kadınlar için ayrı ibadet salonları ve abdesthaneler bulunmaktadır.</li>
  <li>Strandgata boyunca ve şehir merkezinde hemen yakın çevrede otopark imkânı mevcuttur.</li>
  <li>Okul sınıflarının, komşuların ve derneklerin randevu ile gerçekleştireceği ziyaretler memnuniyetle karşılanır.</li>
</ul>`,
    ku: `<p>Mizgefta me li navenda Harstadê li Strandgata 19 cih digire. Mizgeft ji bo pênc nimêjên rojane, nimêja Înê (saet 12:30), terawîhê di meha Remezanê de û nimêjên cejnan vekirî ye.</p>
<ul style="margin:8px 0 0;padding-inline-start:20px;line-height:1.85;">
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


  const DEFAULT_DONATION_CAMPAIGNS = [
    {
      id: "dc_building",
      active: true,
      targetNok: 150000,
      raisedNok: 62500,
      vippsCode: "",
      title: {
        nb: "Vedlikehold & utvikling av senterbygget",
        en: "Center Maintenance & Building Upgrades",
        ar: "صيانة وتطوير مقر المركز (Strandgata 19)",
        ur: "مرکز کی مرمت اور ترقیاتی منصوبہ",
        fa: "نگهداری و بازسازی مقر مرکز (Strandgata 19)",
        ps: "د مرکز د ودانۍ ترمیم او پراختیا پروژه",
        so: "Dayactirka & horumarinta xarunta",
        tr: "Merkez Bakım ve Geliştirme Projesi",
        ku: "Parastin û pêşxistina avahiya navendê"
      },
      desc: {
        nb: "Støtt oppvarming, vedlikehold og bedre fasiliteter for bønnesaler og undervisningsrom i Strandgata 19.",
        en: "Support heating, upkeep, and improved facilities for prayer halls and classrooms at Strandgata 19.",
        ar: "ساهم في دعم التدفئة والصيانة وتطوير قاعات الصلاة وفصول الدراسة في مقر المركز بـ Strandgata 19.",
        ur: "نماز ہال اور تدریسی کمروں کی بہتری اور دیکھ بھال میں تعاون کریں۔",
        fa: "از گرمایش، نگهداری و بهبود تالارهای نماز و صنف‌های درسی در Strandgata 19 حمایت کنید.",
        ps: "په Strandgata 19 کې د لمانځه سالونونو، تودوخې او درسي خونو په ښه کولو کې مرسته وکړئ.",
        so: "Taageer dayactirka hoolalka salaadda iyo fasallada waxbarashada ee Strandgata 19.",
        tr: "Strandgata 19'daki ibadet salonları ve sınıfların bakım ve geliştirilmesine destek olun.",
        ku: "Piştgiriya germkirin, parastin û başkirina salonên nimêj û polên xwendinê bikin."
      }
    },
    {
      id: "dc_iftar",
      active: true,
      targetNok: 50000,
      raisedNok: 24000,
      vippsCode: "",
      title: {
        nb: "Fellesskapsiftar & sosial støtte til familier",
        en: "Community Iftar & Family Relief Fund",
        ar: "مشروع إفطار الصائم والتكافل الأسري",
        ur: "اجتماعی افطار اور خاندانی امدادی فنڈ",
        fa: "افطار جمعی و صندوق حمایت از خانواده‌ها",
        ps: "د ټولنې روژه مات او د کورنیو مرستې صندوق",
        so: "Afurka bulshada & taageerada qoysaska",
        tr: "Topluluk İftarı ve Aile Yardımlaşma Fonu",
        ku: "Îftara civakê û fona alîkariya malbatan"
      },
      desc: {
        nb: "Bidra til felles måltider i Ramadan, høytidsgaver til barn og konfidensiell hjelp til trengende i Harstad.",
        en: "Contribute to shared Ramadan meals, Eid gifts for children, and confidential support for families in Harstad.",
        ar: "ساهم في موائد الإفطار الجماعي وهدايا العيد للأطفال ودعم الأسر المحتاجة في هارستاد بسرّية تامة.",
        ur: "رمضان افطار، بچوں کے عید تحائف اور مستحق خاندانوں کی خفیہ مدد میں حصہ ڈالیں۔",
        fa: "در افطارهای رمضان، تحفه‌های عید کودکان و کمک محرمانه به خانواده‌های نیازمند هارستاد سهیم شوید.",
        ps: "د رمضان په روژه مات، د ماشومانو د اختر ډالیو او له اړمنو کورنیو سره په پټه مرسته کې برخه واخلئ.",
        so: "Ka qayb qaado afurka Ramadaan, hadiyadaha carruurta iyo caawinta qoysaska.",
        tr: "Ramazan iftarlarına, çocukların bayram hediyelerine ve ihtiyaç sahibi ailelere katkıda bulunun.",
        ku: "Beşdarî xwarinên Remezanê, diyariyên zarokan û alîkariya malbatên hewcedar bibin."
      }
    },
    {
      id: "dc_children",
      active: true,
      targetNok: 35000,
      raisedNok: 18500,
      vippsCode: "",
      title: {
        nb: "Koranskolen & barne- og ungdomsaktiviteter",
        en: "Quran School & Youth Activities",
        ar: "دعم مدرسة القرآن الكريم وأنشطة الأطفال والشباب",
        ur: "قرآن اسکول اور بچوں و نوجوانوں کی سرگرمیاں",
        fa: "مکتب قرآن کریم و فعالیت‌های کودکان و جوانان",
        ps: "د قرآن مدرسه او د ماشومانو او ځوانانو فعالیتونه",
        so: "Dugsiga Quraanka & hawlaha dhallinyarada",
        tr: "Kur'an Okulu ve Çocuk-Gençlik Etkinlikleri",
        ku: "Dibistana Quranê û çalakiyên zarok û ciwanan"
      },
      desc: {
        nb: "Undervisningsmateriell, utflukter og trygge fritidstilbud for barn og unge i Harstad.",
        en: "Learning materials, excursions, and safe weekend programs for children and youth in Harstad.",
        ar: "توفير الوسائل التعليمية والرحلات والأنشطة التربوية والرياضية الآمنة لأبنائنا في هارستاد.",
        ur: "ہارسٹاڈ کے بچوں کے لیے تعلیمی مواد، تفریحی پروگرام اور محفوظ سرگرمیاں۔",
        fa: "تأمین مواد آموزشی، گردش‌ها و برنامه‌های امن برای کودکان و جوانان در هارستاد.",
        ps: "په هارسټاد کې د ماشومانو او ځوانانو لپاره تعلیمي توکي، تفریحي سفرونه او خوندي پروګرامونه.",
        so: "Qalabka waxbarashada, dalxiiska iyo hawlaha ammaanka ah ee carruurta Harstad.",
        tr: "Harstad'daki çocuklar ve gençler için eğitim materyalleri, geziler ve güvenli etkinlikler.",
        ku: "Kelûpelên perwerdeyê, geşt û çalakiyên ewle ji bo zarok û ciwanên li Harstad."
      }
    }
  ];

  const DEFAULT_HALAL_PLACES = [
    {
      id: "hl_kamils",
      type: "grocery",
      name: "Kamils AS – Internasjonal matbutikk",
      address: "Rikard Kaarbøs gate 14-16, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kamils+AS+Rikard+Kaarb%C3%B8s+gate+14-16%2C+9405+Harstad",
      note: {
        nb: "Internasjonal matbutikk i Harstad sentrum med utvalgte halal-produkter, krydder, ris og dagligvarer. Tlf: +47 92 94 55 50.",
        en: "International grocery store in central Harstad offering selected halal products, spices, rice, and groceries. Phone: +47 92 94 55 50.",
        ar: "متجر بقالة دولي في وسط هارستاد يوفّر منتجات حلال، بهارات، أرز ومواد غذائية متنوعة. الهاتف: 50 55 94 92 47+.",
        ur: "ہارسٹاڈ سینٹر میں انٹرنیشنل گروسری اسٹور جہاں حلال مصنوعات، مصالحے اور چاول دستیاب ہیں۔ فون: +47 92 94 55 50۔",
        fa: "فروشگاه مواد غذایی بین‌المللی در مرکز هارستاد با محصولات حلال، ادویه، برنج و مواد غذایی متنوع. تیلفون: +47 92 94 55 50.",
        ps: "د هارسټاد په مرکز کې نړیوال خوراکي پلورنځی چې حلال توکي، مصالحې او وریجې پکې موندل کېږي. ټیلیفون: +47 92 94 55 50.",
        so: "Dukaan raashin caalami ah oo ku yaalla bartamaha Harstad oo laga helo badeecooyin xalaal ah iyo xawaash. Tel: +47 92 94 55 50.",
        tr: "Harstad merkezde helal ürünler, baharat, pirinç ve uluslararası gıda çeşitleri sunan market. Tel: +47 92 94 55 50.",
        ku: "Firoşgeha xwarinên navneteweyî li navenda Harstadê bi berhemên helal, biharat û birinc. Tel: +47 92 94 55 50."
      }
    },
    {
      id: "hl_heria",
      type: "grocery",
      visible: true,
      name: "Heria butikk",
      address: "Havnegata 20, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Havnegata+20%2C+9405+Harstad",
      note: {
        nb: "Tradisjonell etiopisk og eritreisk dagligvarebutikk i Harstad sentrum med utvalgte halal-varer, krydder, korn og internasjonale matvarer. Tlf: +47 96 73 05 76.",
        en: "Traditional Ethiopian & Eritrean grocery store in central Harstad offering selected halal goods, spices, grains, and international groceries. Phone: +47 96 73 05 76.",
        ar: "متجر بقالة تقليدي (إثيوبي وإريتري) في وسط هارستاد يوفّر منتجات حلال مختارة، بهارات، حبوب ومواد غذائية دولية. الهاتف: 76 05 73 96 47+.",
        ur: "ہارسٹاڈ سینٹر میں روایتی ایتھوپین اور اریٹیرین گروسری اسٹور جہاں منتخب حلال اشیاء، مصالحے اور بین الاقوامی غذائی سامان دستیاب ہے۔ فون: +47 96 73 05 76۔",
        fa: "فروشگاه سنتی اتیوپیایی و اریتره‌ای در مرکز هارستاد با محصولات حلال منتخب، ادویه، غلات و مواد غذایی بین‌المللی. تیلفون: +47 96 73 05 76.",
        ps: "د هارسټاد په مرکز کې دودیز ایتوپیايي او اریتریايي خوراکي پلورنځی چې غوره حلال توکي، مصالحې او نړیوال خوراکي توکي لري. ټیلیفون: +47 96 73 05 76.",
        so: "Dukaan raashin dhaqameed (Itoobiyaan & Ereteriyaan) oo ku yaalla bartamaha Harstad oo laga helo alaabooyin xalaal ah, xawaash iyo raashin caalami ah. Tel: +47 96 73 05 76.",
        tr: "Harstad merkezde seçili helal ürünler, baharat, bakliyat ve uluslararası gıdalar sunan geleneksel Etiyopya ve Eritre marketi. Tel: +47 96 73 05 76.",
        ku: "Firoşgeha xwarinên kevneşopî yên Etiyopî û Erîtreyî li navenda Harstadê bi berhemên helal, biharat û xwarinên navneteweyî. Tel: +47 96 73 05 76."
      }
    },
    {
      id: "hl_1",
      type: "grocery",
      name: "Internasjonal & Asiatisk Matbutikk – Harstad Sentrum",
      address: "Harstad Sentrum, 9405 Harstad",
      mapsUrl: "https://www.google.com/maps/search/asiatisk+matbutikk+Harstad",
      note: {
        nb: "Krydder, ris, tørkede belgfrukter og utvalgte halal-produkter (spør i butikken eller sjekk merking).",
        en: "Spices, rice, legumes, and selected halal products (check packaging / ask staff).",
        ar: "بهارات وأرز وبقوليات ومنتجات حلال مختارة في وسط هارستاد (يُنصح بالتحقق من علامة الحلال أو السؤال داخل المحل).",
        ur: "مصالحہ جات، چاول اور منتخب حلال مصنوعات (لیبل چیک کریں یا عملے سے پوچھیں)۔",
        fa: "ادویه، برنج، حبوبات و محصولات حلال منتخب در مرکز هارستاد (برچسب را بررسی یا از کارمندان بپرسید).",
        ps: "مصالحې، وریجې او غوره حلال توکي د هارسټاد په مرکز کې (لیبل وګورئ یا له کارکوونکو وپوښتئ).",
        so: "Xawaash, bariis iyo alaabooyin xalaal ah oo la xushay (hubi calaamadda).",
        tr: "Baharat, pirinç, bakliyat ve seçili helal ürünler (etiketleri kontrol edin).",
        ku: "Biharat, birinc û berhemên helal ên bijartî li navenda Harstad."
      }
    },
    {
      id: "hl_2",
      type: "grocery",
      name: "Dagligvarekjeder i Harstad (REMA 1000 / Kiwi / Coop / Joker)",
      address: "Harstad (flere utsalgssteder)",
      mapsUrl: "https://www.google.com/maps/search/dagligvare+Harstad",
      note: {
        nb: "Fersk fisk, sjømat, vegetarprodukter, meierivarer og utvalgt frossen halal-kylling (f.eks. Alfathi / Halal-merket hos utvalgte butikker).",
        en: "Fresh fish, seafood, dairy, vegetarian goods, and selected frozen halal chicken in larger branches.",
        ar: "الأسماك الطازجة ومنتجات الألبان والخضار، كما تتوفر أحياناً أصناف دجاج حلال مجمد (تحقّق من شعار Halal المعتمد على العبوة).",
        ur: "تازہ مچھلی، دودھ کی مصنوعات اور بڑے اسٹورز میں منتخب فروزن حلال چکن دستیاب ہوتا ہے۔",
        fa: "ماهی تازه، لبنیات، سبزیجات و گاهی مرغ حلال منجمد در شعبات بزرگ (نشان Halal را بررسی کنید).",
        ps: "تازه کبان، لبنیات، سبزیجات او په ځینو لویو پلورنځیو کې کنګل شوی حلال چرګ.",
        so: "Kalluun cusub, caano iyo mararka qaar digaag barafaysan oo xalaal ah.",
        tr: "Taze balık, süt ürünleri ve büyük şubelerde seçili dondurulmuş helal tavuk çeşitleri.",
        ku: "Masîyên teze, berhemên şîr û li hin firoşgehên mezin mirîşka helal a qerisî."
      }
    }
  ];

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


  const DEFAULT_MOSQUE_RENOVATION = {
    visionIntro: {
      nb: "Målet med helhetsoppgraderingen av Nor Kultursenter (Strandgata 19) er å forvandle bygget til en moderne, energieffektiv, trygg og fullstendig tilrettelagt moské og kultursenter for alle generasjoner – med respekt for byggets historiske arkitektur i Harstad sentrum.",
      en: "The goal of the comprehensive renovation of Nor Kultursenter (Strandgata 19) is to transform the building into a modern, energy-efficient, safe, and fully accessible mosque and community center for all generations, while honoring its historic character in central Harstad.",
      ar: "تهدف خطة الصيانة والتطوير الشاملة لمقر مركز نور الثقافي ومسجده في هارستاد (Strandgata 19) إلى تحويل المبنى بالكامل إلى مسجد ومركز ثقافي عصري، دافئ، موفّر للطاقة، وآمن ومُهيّأ لجميع الأجيال وذوي الاحتياجات الخاصة، مع الحفاظ على الطابع التاريخي العريق للمبنى في قلب المدينة.",
      ur: "نور کلچرل سینٹر (Strandgata 19) کی جامع مرمت و تزئین کا مقصد اس عمارت کو تمام نسلوں کے لیے ایک جدید، محفوظ، گرم اور توانائی بچانے والی مسجد اور کمیونٹی سینٹر میں تبدیل کرنا ہے۔",
      fa: "هدف از بازسازی کامل مرکز فرهنگی نور (Strandgata 19) تبدیل این ساختمان تاریخی به مسجدی مدرن، گرم، ایمن، کم‌مصرف و مجهز برای همه نسل‌هاست.",
      ps: "د هارسټاد نور کلتوري مرکز (Strandgata 19) د بشپړې بیارغونې موخه دا ده چې دا تاریخي ودانۍ د ټولو نسلونو لپاره پر عصري، ګرم، خوندي او معیاري جومات او مرکز بدله شي.",
      so: "Ujeeddada dayactirka guud ee Nor Kultursenter (Strandgata 19) waa in dhismaha loo beddelo masjid casri ah, diirran, ammaan ah oo u adeega dhammaan jiilasha bulshada Harstad.",
      tr: "Nor Kultursenter'ın (Strandgata 19) kapsamlı bakım ve yenileme projesinin amacı, tarihî dokuyu koruyarak binayı tüm nesiller için modern, enerji verimli, güvenli ve engelsiz bir cami ve kültür merkezine dönüştürmektir.",
      ku: "Armanca nûjenkirin û parastina giştî ya Nor Kultursenter (Strandgata 19) ew e ku avahî bibe mizgeft û navendeke çandî ya nûjen, germ, ewle û guncav ji bo hemû nifşan."
    },
    interiorPlanImage: "",
    interiorDesc: {
      nb: "Det innvendige planoppsettet omorganiserer etasjene for best mulig flyt, akustikk og komfort: utvidet og Qibla-orientert hovedbønnesal for menn, skjermet og lys bønnesal for kvinner med egen tilgang, oppvarmede wudu- og toalettrom (inkl. HC-toalett), dedikerte klasserom for Koranskolen, samt familierom, kjøkken og administrasjonskontor.",
      en: "The future interior floorplan reorganizes the floors for optimal flow, acoustics, and comfort: an expanded Qibla-oriented men's prayer hall, a bright private women's prayer hall with dedicated access, heated modern wudu & accessible restrooms, dedicated Quran School classrooms, plus a family lounge, kitchenette, and center office.",
      ar: "يعيد المخطط الداخلي تنظيم طوابق المبنى لتحقيق أعلى مستوى من الراحة والانسيابية والعزل الصوتي: قاعة صلاة رئيسية واسعة للرجال موجّهة نحو القبلة (146° جنوب شرق) بمحراب ومنبر عصري، وقاعة صلاة مستقلة ومشرقة للنساء بمدخل خاص، ومرافق وضوء حديثة ومدفّأة ودورات مياه مهيأة لذوي الاحتياجات الخاصة، وفصول دراسية مجهّزة لمدرسة القرآن الكريم، إضافة إلى قاعة اجتماعية للأسر ومطبخ تحضيري ومكتبة ومكتب للإدارة.",
      ur: "اندرونی نقشے کے تحت مردوں اور خواتین کے لیے علیحدہ اور کشادہ نماز ہال (قبلہ رخ)، جدید گرم وضو خانے، قرآن اسکول کے کلاس رومز، فیملی ہال، کچن اور دفتری کمرہ جدید معیار کے مطابق ترتیب دیے جائیں گے۔",
      fa: "نقشه داخلی آینده تالار نماز وسیع مردان (رو به قبله)، تالار مستقل و روشن زنان، وضوخانه‌های گرم و مدرن (با تشناب معلولین)، صنف‌های مکتب قرآن، سالن خانوادگی، آشپزخانه و دفتر اداری را شامل می‌شود.",
      ps: "د راتلونکې داخلي نقشې له مخې د نارینه وو پراخ د لمانځه سالون (قبلې ته مخامخ)، د ښځینه وو جلا او روښانه سالون، عصري ګرم اودس ځایونه، د قرآن مدرسې خونې، کورنی هال، پخلنځی او دفتر شامل دي.",
      so: "Naqshadda gudaha waxay dib u habaynaysaa hoolalka salaadda ee ragga iyo dumarka, goobaha weesada ee diirran, fasallada Dugsiga Quraanka, hoolka qoysaska iyo xafiiska maamulka.",
      tr: "İç mekân planı katları en iyi akış, akustik ve konfor için yeniden düzenler: Kıble yönünde (146° GD) genişletilmiş erkekler ibadet salonu, bağımsız girişli ferah kadınlar salonu, ısıtmalı modern abdesthaneler ve engelli lavabosu, Kur'an Okulu sınıfları, aile/gençlik salonu, mutfak ve yönetim ofisi.",
      ku: "Plana hundirîn qatan ji nû ve saz dike: salona nimêjê ya fireh ji bo mêran ber bi Qibleyê ve, salona taybet a jinan, cihên destnimêjê yên germ û nûjen, polên Dibistana Quranê, salona malbatan û ofîsa rêveberiyê."
    },
    exteriorPlanImage: "",
    exteriorDesc: {
      nb: "Den utvendige planen ivaretar byggets verneverdige nordnorske uttrykk samtidig som klimaskallet oppgraderes for arktisk klima: rehabilitert fasade og taktekking, etterisolering og energieffektive vinduer, varmepumper, tydelig og verdig NKS-skilting med varm inngangsbelysning, universelt utformet inngangsparti (rampe), samt ryddig parkering og sykkel-/barnevognsone.",
      en: "The exterior plan preserves the building's historic Northern Norwegian character while upgrading the building envelope for the Arctic climate: restored facade and roof, thermal insulation and energy-efficient windows, heat pumps, dignified NKS signage with warm entrance lighting, step-free accessible ramp, and organized parking plus stroller/bike bay.",
      ar: "يحافظ المخطط الخارجي على الطابع المعماري التاريخي الأصيل لمبنى المركز في هارستاد مع تطويره بالكامل لمواجهة مناخ شمال النرويج: ترميم الواجهة الخارجية والأسقف وتصريف الثلوج والأمطار، العزل الحراري وتحديث النوافذ ومضخات التدفئة الموفّرة للطاقة، تركيب لوحة تعريفية رسمية أنيقة للمركز مع إضاءة دافئة للمداخل، وتوفير منحدر ميسّر لذوي الاحتياجات الخاصة وعربات الأطفال مع تنظيم المواقف ومدخل الدراجات.",
      ur: "بیرونی منصوبے کے تحت عمارت کی تاریخی شکل برقرار رکھتے ہوئے چھت اور دیواروں کی تھرمل انسولیشن، جدید ہیٹ پمپ، خوبصورت سائن بورڈ، معذور افراد کے لیے ریمپ اور منظم پارکنگ تیار کی جائے گی۔",
      fa: "طرح بیرونی ضمن حفظ نمای تاریخی ساختمان، شامل ترمیم سقف و نما، عایق حرارتی و پمپ‌های گرمایش کم‌مصرف، تابلوی رسمی زیبا، رمپ دسترس‌پذیر برای ویلچر و پارکینگ منظم است.",
      ps: "بهرنی پلان د ودانۍ د تاریخي بڼې په ساتلو سره د بام او بهرنۍ برخې ترمیم، د تودوخې عایق او نوي هیټ پمپونه، ښکلې لوحه، د ویلچر لپاره لاره او منظم پارکینګ رانغاړي.",
      so: "Qorshaha dibadda wuxuu ilaalinayaa bilicda taariikhiga ah ee dhismaha iyadoo la cusboonaysiinayo saqafka, kulayl-xajinta (isolering), calaamadda xarunta, jidka curyaamiinta iyo baarkinka.",
      tr: "Dış mekân planı, binanın tarihî Kuzey Norveç dokusunu korurken binayı Arktik iklime hazırlar: çatı ve cephe restorasyonu, ısı yalıtımı, enerji verimli pencereler ve ısı pompaları, şık NKS tabelası, engelsiz giriş rampası ve düzenli otopark alanı.",
      ku: "Plana derve rûyê dîrokî yê avahiyê diparêze û li hemberî hewaya sar a Bakurê Norwêcê nûjen dike: ban û rûkarê derve, îzolasyona germahiyê, tabela fermî ya NKS, rêya astengdaran û parka rêkûpêk."
    },
    planIntro: {
      nb: "Prosjektet gjennomføres trinnvis for å sikre at moskeen kan holdes åpen for daglige bønner og fredagsbønn (Jumuah) så langt det er mulig. Arbeidet utføres i samarbeid med godkjente norske fagfolk (elektriker, rørlegger, tømrer og brannrådgiver) kombinert med organisert dugnadsinnsats fra medlemmene, med full økonomisk åpenhet overfor generalforsamlingen og i samsvar med krav fra Harstad kommune.",
      en: "The renovation is executed in structured phases so the mosque can remain open for daily and Friday prayers wherever possible. Certified Norwegian contractors (electrical, plumbing, carpentry, and fire safety) work alongside organized community volunteer effort (dugnad), with full financial transparency reported to the General Assembly and in full compliance with Harstad municipality regulations.",
      ar: "تُنفَّذ خطة الصيانة والتطوير على مراحل مدروسة ومتتابعة لضمان استمرار إقامة الصلوات الخمس وصلاة الجمعة دون انقطاع قدر الإمكان. يجمع التنفيذ بين الاستعانة بشركات ومقاولين نرويجيين معتمدين للأعمال الفنية التخصصية (الكهرباء، السباكة، العزل، والسلامة من الحرائق) وبين العمل التطوعي المنظّم لأبناء الجالية (Dugnad) للأعمال المساندة، مع التزام كامل بالشفافية المالية أمام الجمعية العمومية والامتثال التام لاشتراطات بلدية هارستاد.",
      ur: "یہ منصوبہ مرحلہ وار نافذ کیا جا رہا ہے تاکہ روزانہ کی نمازیں اور جمعہ جاری رہ سکیں۔ تکنیکی کام مستند نارویجن ماہرین (الیکٹریشن، پلمبر، فائر سیفٹی) کے ذریعے اور معاون کام کمیونٹی کے رضاکاروں (Dugnad) کے ساتھ مکمل شفافیت سے انجام دیے جائیں گے۔",
      fa: "این پروژه به صورت مرحله‌وار اجرا می‌شود تا نمازهای روزانه و جمعه بدون وقفه ادامه یابد؛ کارهای فنی توسط متخصصان معتبر ناروی و کارهای کمکی با همکاری داوطلبانه جامعه (Dugnad) و شفافیت کامل مالی انجام می‌گیرد.",
      ps: "دا پروژه په مرحلو کې عملي کېږي تر څو ورځني او د جمعې لمونځونه بې له ځنډه دوام وکړي؛ تخنیکي کارونه د ناروې د باوري متخصصینو او مرستندوی کارونه د ټولنې د رضاکارانو (Dugnad) لخوا په بشپړه روڼتیا ترسره کېږي.",
      so: "Mashruuca waxaa loo fulinayaa marxalado is-xiga si salaadaha maalinlaha ah iyo Jimcuhu u sii socdaan. Shaqooyinka farsamada waxaa qabanaya khubaro shati leh oo Norwiiji ah iyadoo ay garab socoto iskaa-wax-u-qabso (dugnad) iyo daahfurnaan maaliyadeed.",
      tr: "Proje, günlük namazların ve Cuma namazının mümkün olduğunca kesintisiz sürmesi için aşamalı olarak yürütülmektedir. Teknik işler yetkili Norveçli uzman firmalar (elektrik, tesisat, yangın güvenliği) tarafından, destekleyici işler ise organize gönüllü çalışması (dugnad) ile tam mali şeffaflık ve Harstad belediyesi yönetmeliklerine uygun biçimde gerçekleştirilir.",
      ku: "Proje qonax bi qonax tê pêkanîn da ku nimêjên rojane û Înê bê navber bidomin. Karên teknîkî bi pisporên destûrdar ên Norwêcî û karên alîkar bi xebata dilxwaz (dugnad) û zelaliya darayî ya temam têne kirin."
    },
    planPdfUrl: "",
    planPdfName: "",
    phases: [
      {
        id: "mp_1",
        timeframe: "Fase 1",
        status: "in_progress",
        progress: 75,
        title: {
          nb: "Teknisk kartlegging, tegninger, godkjenninger & budsjett",
          en: "Engineering Assessment, Blueprints, Permits & Budgeting",
          ar: "التقييم الهندسي، إعداد المخططات، تصاريح البلدية والميزانية",
          ur: "انجینئرنگ جائزہ، نقشے، بلدیاتی منظوری اور بجٹ",
          fa: "ارزیابی مهندسی، نقشه‌ها، مجوزهای شاروالی و بودجه",
          ps: "انجنیري ارزونه، نقشې، د ښاروالۍ اجازه او بودیجه",
          so: "Qiimeynta farsamada, naqshadaha, oggolaanshaha & miisaaniyadda",
          tr: "Teknik Değerlendirme, Mimari Çizimler, İzinler & Bütçeleme",
          ku: "Nirxandina teknîkî, nexşe, destûrên şaredariyê û budce"
        },
        desc: {
          nb: "Tilstandsvurdering av hele bygget, utarbeidelse av innvendige/utvendige plantegninger, brannsikkerhetsplan, dialog med Harstad kommune og kostnadsoverslag.",
          en: "Full building condition survey, architectural interior/exterior drawings, fire-safety documentation, Harstad municipality approvals, and itemized cost estimates.",
          ar: "فحص فني شامل لحالة المبنى، إعداد المخططات المعمارية الداخلية والخارجية، خطة السلامة من الحرائق، استكمال الموافقات اللازمة مع بلدية هارستاد، ووضع الميزانية التفصيلية للمراحل.",
          ur: "عمارت کا مکمل تکنیکی معائنہ، اندرونی و بیرونی نقشے، فائر سیفٹی پلان اور ہارسٹاڈ میونسپلٹی سے منظوری۔",
          fa: "بررسی فنی کامل ساختمان، تهیه نقشه‌های داخلی و بیرونی، طرح ایمنی حریق، هماهنگی با شاروالی هارستاد و برآورد هزینه.",
          ps: "د ودانۍ بشپړه تخنیکي کتنه، داخلي او بهرنۍ نقشې، د اور وژنې پلان او د هارسټاد ښاروالۍ تایید.",
          so: "Baaritaanka xaaladda dhismaha, diyaarinta naqshadaha gudaha iyo dibadda, qorshaha badbaadada dabka iyo qiyaasta kharashka.",
          tr: "Binanın kapsamlı durum tespiti, iç/dış mimari planların hazırlanması, yangın güvenliği projesi, Harstad belediyesi izinleri ve maliyet planlaması.",
          ku: "Lêkolîna rewşa avahiyê, amadekirina planên hundir û derve, plana ewlehiya agir û destûrên şaredariya Harstadê."
        }
      },
      {
        id: "mp_2",
        timeframe: "Fase 2",
        status: "planned",
        progress: 20,
        title: {
          nb: "Utvendig vedlikehold, fasade, tak, isolasjon & oppvarming",
          en: "Exterior Maintenance, Roof, Facade, Insulation & Heating",
          ar: "الصيانة الخارجية، السقف، الواجهة، العزل الحراري والتدفئة",
          ur: "بیرونی مرمت، چھت، دیواروں کی انسولیشن اور ہیٹنگ سسٹم",
          fa: "بازسازی بیرونی، سقف، نما، عایق حرارتی و گرمایش",
          ps: "بهرنی ترمیم، بام، د تودوخې عایق او د تودولو سیستم",
          so: "Dayactirka dibadda, saqafka, kulayl-xajinta & kuleyliyaha",
          tr: "Dış Cephe, Çatı, Isı Yalıtımı & Enerji Verimli Isıtma",
          ku: "Parastina derve, ban, îzolasyona germahiyê û germkirin"
        },
        desc: {
          nb: "Oppgradering av tak og drenering, rehabilitering av fasaden i Strandgata 19, etterisolering, utskifting av utette vinduer/dører og installasjon av energieffektive varmepumper.",
          en: "Roof & snow-drainage maintenance, Strandgata 19 facade restoration, thermal insulation, replacement of drafty windows/doors, and installation of energy-efficient heat pumps.",
          ar: "صيانة السقف ومجاري تصريف الأمطار والثلوج، ترميم وتجديد واجهة المبنى في Strandgata 19، تعزيز العزل الحراري وتحديث النوافذ والأبواب، وتركيب مضخات تدفئة حديثة لتقليل استهلاك الكهرباء في الشتاء.",
          ur: "چھت اور نکاسیِ آب کی مرمت، بیرونی دیواروں کی تزئین، نئی کھڑکیاں اور توانائی بچانے والے ہیٹ پمپس کی تنصیب۔",
          fa: "ترمیم سقف و آبروها، بازسازی نمای Strandgata 19، تعویض کلکین‌ها و نصب پمپ‌های گرمایش کم‌مصرف.",
          ps: "د بام او اوبو وتلو ترمیم، د بهرنۍ برخې رغونه، نوې کړکۍ او د کم‌مصرفه هیټ پمپونو لګول.",
          so: "Dayactirka saqafka iyo biyo-mareenka, dib-u-habaynta wajiga dhismaha, beddelidda daaqadaha iyo rakibidda kuleyliyeyaal tamar-badbaadin leh.",
          tr: "Çatı ve kar/yağmur tahliyesinin yenilenmesi, cephe restorasyonu, ısı yalıtımı, kapı-pencere yenileme ve enerji tasarruflu ısı pompalarının kurulumu.",
          ku: "Nûjenkirina ban û avdestan, restorekirina rûkarê derve, îzolasyona germahiyê û sazkirina pompeyên germahiyê."
        }
      },
      {
        id: "mp_3",
        timeframe: "Fase 3",
        status: "planned",
        progress: 10,
        title: {
          nb: "Modernisering av bønnesaler (menn & kvinner) og wudu-rom",
          en: "Men's & Women's Prayer Halls and Modern Wudu Facilities",
          ar: "تجديد قاعتي الصلاة (للرجال والنساء) ومرافق الوضوء الحديثة",
          ur: "مردوں اور خواتین کے نماز ہال اور جدید وضو خانوں کی تعمیرِ نو",
          fa: "نوسازی تالارهای نماز (مردان و زنان) و وضوخانه‌های مدرن",
          ps: "د نارینه وو او ښځینه وو د لمانځه سالونونو او عصري اودس ځایونو بیارغونه",
          so: "Casriyeynta hoolalka salaadda (ragga & dumarka) iyo goobaha weesada",
          tr: "Erkekler & Kadınlar İbadet Salonları ve Modern Abdesthaneler",
          ku: "Nûjenkirina salonên nimêjê (mêr û jin) û cihên destnimêjê"
        },
        desc: {
          nb: "Nye overflater, lyddempende akustikkplater, varm belysning, nytt bønneteppe med Qibla-linjer, oppgradert mihrab/lydanlegg og fullstendig fornyede, oppvarmede wudu- og toalettrom.",
          en: "New interior finishes, acoustic ceiling panels, warm LED lighting, Qibla-aligned prayer carpets, upgraded mihrab & sound system, and fully renovated heated wudu & accessible restrooms.",
          ar: "تجديد الأرضيات والجدران والأسقف بعوازل صوتية وإضاءة هادئة، فرش سجاد صلاة جديد متناسق مع اتجاه القبلة، تطوير المحراب ونظام الصوت، وإعادة بناء وتأهيل مواضئ ودورات مياه حديثة ومدفّأة للرجال والنساء وذوي الاحتياجات الخاصة.",
          ur: "نیا ساؤنڈ سسٹم، صوتی پینلز، جدید لائٹنگ، قبلہ رخ نیا قالین، محراب کی تزئین اور جدید گرم وضو خانے۔",
          fa: "عایق صوتی، روشنایی آرامش‌بخش، فرش جدید رو به قبله، محراب و سیستم صوتی جدید همراه با وضوخانه‌های گرم و استاندارد.",
          ps: "نوی غږیز سیستم، آرامه رڼا، قبلې ته مخامخ نوې غالۍ، محراب او عصري ګرم اودس ځایونه.",
          so: "Dib-u-habayn buuxda oo lagu sameeyo hoolalka salaadda, roogag cusub, nidaamka codka, iftiinka iyo goobo weeso oo casri ah oo diirran.",
          tr: "Akustik tavan panelleri, sıcak aydınlatma, Kıble çizgili yeni cami halısı, mihrap ve ses sistemi yenilemesi ile tamamen modern ısıtmalı abdesthane ve lavabolar.",
          ku: "Nûjenkirina dîwar û banan, xalîçeya nû ya nimêjê li gorî Qibleyê, sîstema deng û mihrabê, û cihên destnimêjê yên nûjen û germ."
        }
      },
      {
        id: "mp_4",
        timeframe: "Fase 4",
        status: "planned",
        progress: 0,
        title: {
          nb: "Koranskolen, ungdoms-/familierom, kjøkken & bibliotek",
          en: "Quran School Classrooms, Family/Youth Hall, Kitchen & Library",
          ar: "تأهيل فصول مدرسة القرآن والقاعة الأسرية والمطبخ والمكتبة",
          ur: "قرآن اسکول کلاس رومز، فیملی ہال، کچن اور لائبریری",
          fa: "صنف‌های مکتب قرآن، سالن خانوادگی، آشپزخانه و کتابخانه",
          ps: "د قرآن مدرسې خونې، کورنی هال، پخلنځی او کتابتون",
          so: "Fasallada Dugsiga Quraanka, hoolka qoysaska, jikada & maktabadda",
          tr: "Kur'an Okulu Sınıfları, Aile/Gençlik Salonu, Mutfak & Kütüphane",
          ku: "Polên Dibistana Quranê, salona malbatan, metbex û pirtûkxane"
        },
        desc: {
          nb: "Innredning av lyse, trygge undervisningsrom med moderne tavler for barna, sosialt samlingsrom for familier og ungdom, oppgradert kjøkken for iftar og arrangementer, samt bibliotek og kontor.",
          en: "Equipping bright, safe classrooms with modern teaching boards for children, a welcoming family & youth lounge, an upgraded kitchen for Ramadan iftar and community events, plus a library and office.",
          ar: "تجهيز فصول دراسية مشرقة وآمنة لطلاب مدرسة القرآن الكريم بسبورات ومقاعد مريحة، وتهيئة قاعة اجتماعية للشباب والأسر، وتحديث المطبخ لخدمة موائد الإفطار والفعاليات، مع ركن مكتبة ومكتب إداري منظّم.",
          ur: "بچوں کے لیے روشن اور محفوظ کلاس رومز، نوجوانوں و خاندانوں کا ہال، افطار کے لیے جدید کچن اور لائبریری کا قیام۔",
          fa: "تجهیز صنف‌های روشن و ایمن برای کودکان، سالن جوانان و خانواده‌ها، آشپزخانه مجهز برای افطار و کتابخانه.",
          ps: "د ماشومانو لپاره روښانه درسي خونې، د ځوانانو او کورنیو هال، د روژه مات لپاره عصري پخلنځی او کتابتون.",
          so: "Qalabaynta fasallada carruurta, qolka kulanka qoysaska iyo dhallinyarada, jiko casri ah oo loogu talagalay afurka iyo munaasabadaha, iyo maktabad.",
          tr: "Çocuklar için aydınlık ve güvenli Kur'an Okulu sınıfları, gençlik ve aile buluşma salonu, iftar ve etkinlikler için yenilenmiş mutfak, kütüphane ve yönetim ofisi.",
          ku: "Amadekirina polên ronak û ewle ji bo zarokan, salona civakî ji bo malbat û ciwanan, metbexa nûjen ji bo îftaran, pirtûkxane û ofîs."
        }
      },
      {
        id: "mp_5",
        timeframe: "Fase 5",
        status: "planned",
        progress: 0,
        title: {
          nb: "Brann- & sikkerhetskontroll, skilting, møblering & åpning",
          en: "Fire & Safety Inspection, Signage, Furnishings & Opening",
          ar: "فحص السلامة من الحرائق، اللوحات، التأثيث والافتتاح الرسمي",
          ur: "فائر سیفٹی معائنہ، سائن بورڈز، فرنیشنگ اور باضابطہ افتتاح",
          fa: "بازرسی ایمنی و حریق، تابلوها، مبلمان و افتتاح رسمی",
          ps: "د اور وژنې او خوندیتوب کتنه، لوحې، فرنیچر او رسمي پرانیستنه",
          so: "Kormeerka badbaadada, calaamadaha, qalabaynta & furitaanka rasmiga ah",
          tr: "Yangın & Güvenlik Denetimi, Tabelalar, Tefrişat & Resmî Açılış",
          ku: "Kontrola ewlehiyê, tabela, raxistin û vekirina fermî"
        },
        desc: {
          nb: "Sluttkontroll av elektro, ventilasjon og brannvarsling, montering av utvendig skilt og tilgjengelig inngangsparti, sluttrapport til medlemmene og åpen dag for naboer og Harstad-samfunnet.",
          en: "Final sign-off on electrical, ventilation, and fire-alarm systems, installation of exterior signage and accessible entry, final transparent report to members, and an Open Day for Harstad neighbors.",
          ar: "الفحص النهائي للكهرباء والتهوية وأنظمة إنذار ومكافحة الحريق، تركيب اللوحات الخارجية وتجهيز المدخل الميسّر، تقديم التقرير المالي الختامي للأعضاء، وتنظيم يوم مفتوح لجيران المركز والمجتمع المحلي في هارستاد.",
          ur: "بجلی، وینٹیلیشن اور فائر الارم کی حتمی جانچ، بیرونی سائن بورڈ، ارکان کو حتمی رپورٹ اور ہارسٹاڈ کمیونٹی کے لیے اوپن ڈے۔",
          fa: "تأیید نهایی برق، تهویه و اعلام حریق، نصب تابلوی بیرونی، گزارش شفاف به اعضا و روز باز برای همسایگان هارستاد.",
          ps: "د برېښنا، هوا او اور وژنې وروستۍ کتنه، بهرنۍ لوحه، غړو ته روڼ راپور او د هارسټاد خلکو لپاره پرانیستې ورځ.",
          so: "Hubinta kama dambaysta ah ee korontada, hawo-qaadashada iyo digniinta dabka, warbixinta xubnaha iyo maalin furan oo loogu talagalay deriska Harstad.",
          tr: "Elektrik, havalandırma ve yangın alarmı son kontrolleri, dış tabela montajı, üyelere şeffaf sonuç raporu ve Harstad halkı için Açık Gün etkinliği.",
          ku: "Kontrola dawî ya elektrîk, hewa û alarma agir, rapora zelal ji bo endaman û Roja Vekirî ji bo cîranên Harstadê."
        }
      }
    ]
  };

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


  const DEFAULT_ANNUAL_ARCHIVE = [
    {
      id: "aa_2026_report",
      year: 2026,
      category: "annual_report",
      date: "2026-12-14",
      pdfUrl: "",
      pdfName: "",
      visible: true,
      title: {
        nb: "Årsrapport 2026 – Aktiviteter, fellesskap & måloppnåelse",
        en: "Annual Report 2026 – Activities, Community & Outcomes",
        ar: "التقرير السنوي لعام 2026 — الأنشطة والبرامج وإنجازات المركز",
        ur: "سالانہ رپورٹ 2026 – سرگرمیاں اور کامیابیاں",
        fa: "گزارش سالانه ۲۰۲۶ – فعالیت‌ها و دستاوردهای مرکز",
        ps: "د ۲۰۲۶ کلنی راپور – فعالیتونه او لاسته راوړنې",
        so: "Warbixinta Sannadlaha 2026 – Hawlaha & Guulaha",
        tr: "2026 Yıllık Faaliyet Raporu – Etkinlikler ve Hedefler",
        ku: "Rapora Salane ya 2026 – Çalakî û Serkeftin"
      },
      summary: {
        nb: "Samlet årsberetning for Nor Kultursenter (Org.nr. 995 361 485): barne- og ungdomsarbeid, Koranskolen, integrering og lokal samfunnsinnsats.",
        en: "Comprehensive annual activity report for Nor Kultursenter (Org. no. 995 361 485): youth programs, Quran School, integration, and community work.",
        ar: "التقرير السنوي الشامل لمركز نور الثقافي بهارستاد (Org.nr. 995 361 485): برامج الأطفال والشباب، مدرسة القرآن، الاندماج، والعمل التطوعي والمجتمعي.",
        ur: "نور کلچرل سینٹر کی سالانہ کارکردگی، قرآن اسکول، نوجوانوں اور سماجی سرگرمیوں کا خلاصہ۔",
        fa: "گزارش جامع سالانه مرکز فرهنگی نور شامل مکتب قرآن، جوانان، ادغام و فعالیت‌های اجتماعی.",
        ps: "د هارسټاد نور کلتوري مرکز کلنی راپور چې د قرآن مدرسه، ځوانان او ټولنیز فعالیتونه رانغاړي.",
        so: "Warbixinta guud ee sannadka ee Nor Kultursenter: Dugsiga Quraanka, dhallinyarada iyo is-dhexgalka.",
        tr: "Nor Kultursenter (Org.nr. 995 361 485) yıllık faaliyet özeti: Kur'an Okulu, gençlik, uyum ve topluluk çalışmaları.",
        ku: "Rapora giştî ya salane ya Nor Kultursenter: Dibistana Quranê, ciwan û çalakiyên civakî."
      }
    },
    {
      id: "aa_2026_ga",
      year: 2026,
      category: "general_assembly",
      date: "2026-12-06",
      pdfUrl: "",
      pdfName: "",
      visible: true,
      title: {
        nb: "Protokoll fra generalforsamling 2026 (inkl. vedtatte vedtekter)",
        en: "General Assembly Minutes 2026 (incl. Adopted Bylaws)",
        ar: "محضر اجتماع الجمعية العمومية لعام 2026 (واعتماد النظام الأساسي)",
        ur: "جنرل اسمبلی اجلاس 2026 کی کارروائی (اور منظور شدہ آئین)",
        fa: "صورت‌جلسه مجمع عمومی ۲۰۲۶ (شامل تصویب اساسنامه)",
        ps: "د ۲۰۲۶ عمومي غونډې راپور (د اساسنامې تصویب)",
        so: "Hadalka Golaha Guud 2026 (iyo xeerarka la ansixiyay)",
        tr: "2026 Genel Kurul Tutanağı (Kabul Edilen Tüzük Dahil)",
        ku: "Protokola Civata Giştî ya 2026 (bi Rêziknameya Pejirandî)"
      },
      summary: {
        nb: "Godkjent protokoll fra generalforsamlingen den 06.12.2026 med vedtak, styrevalg og oppdaterte vedtekter.",
        en: "Signed minutes from the General Assembly held on 06.12.2026 covering resolutions, board elections, and updated bylaws.",
        ar: "المحضر المعتمد لاجتماع الجمعية العمومية بتاريخ 06.12.2026 متضمناً القرارات وانتخاب المجلس واعتماد النظام الأساسي المحدّث.",
        ur: "06.12.2026 کے جنرل اسمبلی اجلاس کے فیصلے، بورڈ انتخابات اور تازہ آئین کی منظوری۔",
        fa: "صورت‌جلسه رسمی مجمع عمومی مورخ 06.12.2026 شامل مصوبات، انتخابات هیئت مدیره و اساسنامه.",
        ps: "د 06.12.2026 عمومي غونډې رسمي راپور، پریکړې، د پلاوي ټاکنه او اساسنامه.",
        so: "Qoraalka rasmiga ah ee Golaha Guud 06.12.2026, go'aannada iyo doorashada guddiga.",
        tr: "06.12.2026 tarihli Genel Kurul kararları, yönetim kurulu seçimi ve güncellenen tüzük tutanağı.",
        ku: "Protokola fermî ya Civata Giştî ya 06.12.2026 bi biryar û hilbijartina desteyê."
      }
    },
    {
      id: "aa_2025_fin",
      year: 2025,
      category: "financial",
      date: "2026-02-15",
      pdfUrl: "",
      pdfName: "",
      visible: true,
      title: {
        nb: "Årsregnskap & revisjonsberetning 2025",
        en: "Annual Financial Statement & Audit Report 2025",
        ar: "التقرير المالي السنوي وتقرير المراجعة لعام 2025",
        ur: "سالانہ مالیاتی گوشوارہ اور آڈٹ رپورٹ 2025",
        fa: "صورت‌های مالی سالانه و گزارش تفتیش ۲۰۲۵",
        ps: "د ۲۰۲۵ کلنی مالي راپور او د پلټنې سند",
        so: "Xisaab-xirka Sannadlaha & Hanti-dhawrka 2025",
        tr: "2025 Yıllık Mali Tablo ve Denetim Raporu",
        ku: "Hesabê Darayî yê Salane û Rapora Venêrînê 2025"
      },
      summary: {
        nb: "Fullstendig oversikt over inntekter, drift, offentlige tilskudd, gaver og revisorgodkjent regnskap for regnskapsåret 2025.",
        en: "Transparent overview of revenues, operating expenses, public grants, donations, and audited accounts for fiscal year 2025.",
        ar: "عرض شفاف للإيرادات والمصروفات التشغيلية والدعم الحكومي والتبرعات والحسابات الختامية المدقَّقة للسنة المالية 2025.",
        ur: "2025 کے مالی سال کی آمدنی، اخراجات، سرکاری گرانٹس اور عطیات کا شفاف آڈٹ شدہ ریکارڈ۔",
        fa: "نمای شفاف عواید، مصارف، کمک‌های دولتی، اعانات و حساب‌های بررسی‌شده سال مالی ۲۰۲۵.",
        ps: "د ۲۰۲۵ مالي کال د عوایدو، لګښتونو، دولتي مرستو او بسپنو روڼ او تفتیش شوی راپور.",
        so: "Faahfaahin hufan oo ku saabsan dakhliga, kharashaadka, deeqaha iyo xisaab-xirka 2025.",
        tr: "2025 mali yılı gelirler, giderler, kamu destekleri, bağışlar ve denetlenmiş hesap özeti.",
        ku: "Dîmena zelal a dahat, lêçûn, piştgiriya giştî û hesabên venêrî yên sala 2025."
      }
    }
  ];


  const DEFAULT_BOARD_COMMITTEES = [{"key": "tech", "num": 1, "iconKey": "mosque", "name": {"nb": "Teknisk- og vedlikeholdskomité", "en": "Technical & Maintenance Committee", "ar": "اللجنة الفنية والصيانة", "so": "Guddiga Farsamada iyo Dayactirka", "tr": "Teknik ve Bakım Komitesi", "ku": "Komîteya Teknîkî û Çêkirinê", "ur": "تکنیکی اور مرمت کمیٹی", "fa": "کمیته فنی و نگهداری", "ps": "تخنیکي او د ساتنې کمېټه"}, "leadTitle": {"nb": "Ansvarlig for teknisk- og vedlikeholdskomité", "en": "Lead — Technical & Maintenance Committee", "ar": "مشرف اللجنة الفنية والصيانة", "so": "Madaxa Guddiga Farsamada iyo Dayactirka", "tr": "Teknik ve Bakım Komitesi Sorumlusu", "ku": "Berpirsê Komîteya Teknîkî û Çêkirinê", "ur": "نگرانِ تکنیکی اور مرمت کمیٹی", "fa": "مسئول کمیته فنی و نگهداری", "ps": "د تخنیکي او ساتنې کمېټې مسؤل"}, "roleBadge": {"nb": "Styremedlem • Komité 1 (Teknisk & vedlikehold)", "en": "Board Member • Committee 1 (Technical)", "ar": "عضو مجلس الإدارة • اللجنة 1 (الفنية والصيانة)", "so": "Xubin Guddi • Guddiga 1 (Farsamada)", "tr": "Yönetim Kurulu Üyesi • 1. Komite (Teknik)", "ku": "Endamê Desteyê • Komîteya 1 (Teknîkî)", "ur": "رکنِ بورڈ • کمیٹی 1 (تکنیکی و مرمت)", "fa": "عضو هیئت مدیره • کمیته ۱ (فنی و نگهداری)", "ps": "د پلاوي غړی • لومړۍ کمېټه (تخنیکي)"}, "tasks": {"nb": "Følge opp takreparasjon og bygningsforsikring, utbedre det som kan gjøres i 1. etasje etter moskeens planløsning, følge opp Harstad kommune (brukstillatelse) og anbud, samt organisere faglært dugnad blant medlemmer (tømrere, elektrikere, malere m.m.) for å spare kostnader.", "en": "Oversee roof leak repairs and building insurance, complete feasible upgrades on the ground floor per the mosque plan, follow up with Harstad municipality (occupancy permit) and contractor bids, and organize skilled volunteer work (dugnad) among members (carpenters, electricians, painters, etc.) to reduce costs.", "ar": "متابعة إصلاح تسريب السقف وإبرام اتفاقية التأمين، واستكمال إصلاح ما يمكن إنجازه في الدور الأرضي وفق تخطيط المسجد، ومتابعة التراخيص (بلدية هارستاد وNorconsult) وعروض المقاولين، وتنظيم التطوع الحرفي (Dugnad) من أصحاب المهن (نجارة، كهرباء، دهان، بناء) لتقليل التكاليف.", "so": "La socoshada dayactirka saqafka iyo caymiska dhismaha, dhammaystirka waxa laga qaban karo dabaqa hoose ee masjidka, la xiriirka degmada Harstad (ruqsadda isticmaalka) iyo qandaraasyada, iyo abaabulka shaqada iskaa-wax-u-qabso (dugnad) ee xirfadlayaasha xubnaha ah.", "tr": "Çatı sızıntısı onarımı ve bina sigortasını takip etmek, cami planına göre zemin katta yapılabilecek iyileştirmeleri tamamlamak, Harstad belediyesi (kullanım izni) ve müteahhit tekliflerini izlemek, maliyetleri azaltmak için üyeler arasında mesleki gönüllü çalışma (dugnad) organize etmek.", "ku": "Şopandina çêkirina banê û bîmeya avahiyê, temamkirina karên qata yekem li gorî plana mizgeftê, şopandina destûrnameyê bi şaredariya Harstadê re û rêxistinkirina xebata dilxwazî ya pîşeyî (dugnad) di nav endaman de.", "ur": "چھت کے رساؤ کی مرمت اور عمارت کی انشورنس کی نگرانی، مسجد کے منصوبے کے مطابق گراؤنڈ فلور کی ممکنہ اصلاحات، ہارسٹاڈ میونسپلٹی سے اجازت نامے اور ٹھیکیداروں کے معاہدوں کی پیروی، اور اخراجات کم کرنے کے لیے ماہر ارکان کے ساتھ رضاکارانہ کام (Dugnad) کا اہتمام۔", "fa": "پیگیری تعمیر نشتی سقف و بیمه ساختمان، تکمیل اصلاحات ممکن در طبقه همکف مطابق نقشه مسجد، پیگیری مجوز استفاده از شهرداری هارستاد و پیشنهاد پیمانکاران، و سازماندهی کار داوطلبانه تخصصی (Dugnad) میان اعضا برای کاهش هزینه‌ها.", "ps": "د چت د څڅېدو ترمیم او د ودانۍ بیمه تعقیبول، د جومات د پلان له مخې په لومړي پوړ کې ممکنه اصلاحات بشپړول، له هارسټاد ښاروالۍ سره د جواز او قراردادونو تعقیب، او د لګښتونو کمولو لپاره د مسلکي غړو رضاکارانه کار (Dugnad) تنظیمول."}}, {"key": "projects", "num": 2, "iconKey": "zakat", "name": {"nb": "Prosjekt- og finansieringskomité", "en": "Projects & Funding Committee", "ar": "لجنة المشاريع وتنمية الموارد", "so": "Guddiga Mashaariicda iyo Maalgelinta", "tr": "Projeler ve Kaynak Geliştirme Komitesi", "ku": "Komîteya Projeyan û Fînansekirinê", "ur": "منصوبہ جات اور وسائل کی ترقی کمیٹی", "fa": "کمیته پروژه‌ها و تأمین منابع", "ps": "د پروژو او سرچینو پراختیا کمېټه"}, "leadTitle": {"nb": "Ansvarlig for prosjekt- og finansieringskomité", "en": "Lead — Projects & Funding Committee", "ar": "مشرف لجنة المشاريع وتنمية الموارد", "so": "Madaxa Guddiga Mashaariicda iyo Maalgelinta", "tr": "Projeler ve Kaynak Geliştirme Komitesi Sorumlusu", "ku": "Berpirsê Komîteya Projeyan û Fînansekirinê", "ur": "نگرانِ منصوبہ جات اور وسائل کمیٹی", "fa": "مسئول کمیته پروژه‌ها و تأمین منابع", "ps": "د پروژو او سرچینو کمېټې مسؤل"}, "roleBadge": {"nb": "Styremedlem • Komité 2 (Prosjekt & finansiering)", "en": "Board Member • Committee 2 (Projects & Funding)", "ar": "عضو مجلس الإدارة • اللجنة 2 (المشاريع والموارد)", "so": "Xubin Guddi • Guddiga 2 (Mashaariicda)", "tr": "Yönetim Kurulu Üyesi • 2. Komite (Projeler)", "ku": "Endamê Desteyê • Komîteya 2 (Projeyan)", "ur": "رکنِ بورڈ • کمیٹی 2 (منصوبہ جات و وسائل)", "fa": "عضو هیئت مدیره • کمیته ۲ (پروژه‌ها و منابع)", "ps": "د پلاوي غړی • دویمه کمېټه (پروژې او سرچینې)"}, "tasks": {"nb": "Søke tilskudd fra Kulturminnefondet, Troms fylkeskommune, Samfunnsløftet, IMDi, BUFDIR og kommunen; kontakte godkjente støtteorganisasjoner i tråd med trossamfunnsloven og følge opp regnskapskontoen for solidaritetsfondet.", "en": "Apply for public grants from Kulturminnefondet, Troms County Council, Samfunnsløftet, IMDi, BUFDIR, and Harstad municipality; liaise with legally approved support organizations and oversee the separate accounting for the Solidarity Fund.", "ar": "تقديم طلبات المنح لصندوق التراث (Kulturminnefondet)، ومقاطعة ترومس، وSamfunnsløftet، وIMDi، وBUFDIR، والبلدية، والتواصل مع المنظمات المعتمدة قانونياً، والإشراف المالي على حساب صندوق التكافل.", "so": "Codsashada deeqaha Kulturminnefondet, gobolka Troms, Samfunnsløftet, IMDi, BUFDIR iyo degmada; la xiriirka hay'adaha taageerada ee sharciga ah iyo la socoshada xisaabta sanduuqa iskaashiga.", "tr": "Kulturminnefondet, Troms İl Belediyesi, Samfunnsløftet, IMDi, BUFDIR ve belediyeden hibe başvuruları yapmak; yasal onaylı destek kuruluşlarıyla iletişim kurmak ve dayanışma fonu hesabının mali takibini yürütmek.", "ku": "Serlêdana alîkariyan ji Kulturminnefondet, parêzgeha Tromsê, Samfunnsløftet, IMDi, BUFDIR û şaredariyê; têkilî bi saziyên piştgiriyê yên qanûnî re û çavdêriya darayî ya hesabê fona hevkariyê.", "ur": "Kulturminnefondet، ٹرومس کاؤنٹی، Samfunnsløftet، IMDi، BUFDIR اور میونسپلٹی سے گرانٹس کے لیے درخواستیں دینا، قانونی طور پر منظور شدہ معاون اداروں سے رابطہ رکھنا، اور تکافل فنڈ کے الگ اکاؤنٹ کی مالی نگرانی۔", "fa": "ارسال درخواست کمک‌هزینه به صندوق میراث فرهنگی (Kulturminnefondet)، استانداری ترومس، Samfunnsløftet، IMDi، BUFDIR و شهرداری؛ ارتباط با سازمان‌های حمایتی مجاز و نظارت مالی بر حساب صندوق همبستگی.", "ps": "له Kulturminnefondet، ټرومس ولایت، Samfunnsløftet، IMDi، BUFDIR او ښاروالۍ څخه د مرستو غوښتنه کول؛ له قانوني تایید شویو ملاتړو بنسټونو سره اړیکه او د تکافل صندوق مالي حساب څارل."}}, {"key": "education", "num": 3, "iconKey": "kids-edu", "name": {"nb": "Utdannings-, oppvekst- og kvinnekomité", "en": "Education, Upbringing & Women's Committee", "ar": "اللجنة العلمية والتربوية والنسائية", "so": "Guddiga Waxbarashada, Barbaarinta iyo Haweenka", "tr": "Eğitim, Yetiştirme ve Kadın Komitesi", "ku": "Komîteya Perwerdehî, Mezinbûn û Jinan", "ur": "علمی، تربیتی اور خواتین کمیٹی", "fa": "کمیته علمی، تربیتی و بانوان", "ps": "علمي، روزنیزه او د ښځو کمېټه"}, "leadTitle": {"nb": "Ansvarlig for utdannings-, oppvekst- og kvinnekomité", "en": "Lead — Education, Upbringing & Women's Committee", "ar": "مشرف/ة اللجنة العلمية والتربوية والنسائية", "so": "Madaxa Guddiga Waxbarashada, Barbaarinta iyo Haweenka", "tr": "Eğitim, Yetiştirme ve Kadın Komitesi Sorumlusu", "ku": "Berpirsê/a Komîteya Perwerdehî û Jinan", "ur": "نگرانِ علمی، تربیتی اور خواتین کمیٹی", "fa": "مسئول کمیته علمی، تربیتی و بانوان", "ps": "د علمي، روزنیزې او ښځو کمېټې مسؤل/ه"}, "roleBadge": {"nb": "Styremedlem • Komité 3 (Utdanning & kvinner)", "en": "Board Member • Committee 3 (Education & Women)", "ar": "عضو مجلس الإدارة • اللجنة 3 (العلمية والتربوية والنسائية)", "so": "Xubin Guddi • Guddiga 3 (Waxbarashada & Haweenka)", "tr": "Yönetim Kurulu Üyesi • 3. Komite (Eğitim & Kadın)", "ku": "Endamê Desteyê • Komîteya 3 (Perwerdehî & Jin)", "ur": "رکنِ بورڈ • کمیٹی 3 (علمی، تربیتی و خواتین)", "fa": "عضو هیئت مدیره • کمیته ۳ (علمی، تربیتی و بانوان)", "ps": "د پلاوي غړی • درېیمه کمېټه (علمي او ښځو)"}, "tasks": {"nb": "Drive koranskole og arabiskundervisning i helgene, faste undervisningsdager for kvinner og jenter, Ramadan-konkurranser samt forebyggende seminarer for ungdom mot rus og kriminalitet.", "en": "Run weekend Quran and Arabic school, dedicated weekly classes for women and girls, Ramadan competitions, and preventive awareness seminars for youth against substance abuse and crime.", "ar": "تنظيم مدرسة القرآن واللغة العربية في عطلة نهاية الأسبوع، وتخصيص دروس أسبوعية للنساء والفتيات، ومسابقات رمضان، وعقد ندوات لتوعية الشباب ووقايتهم من الانحراف والمخدرات والجريمة.", "so": "Maamulidda dugsiga Quraanka iyo Carabiga ee dhammaadka usbuuca, casharro toddobaadle ah oo loogu talagalay haweenka iyo gabdhaha, tartamada Ramadaanka, iyo siminaarro wacyigelin ah oo dhalinyarada looga hortago daroogada iyo dambiyada.", "tr": "Hafta sonları Kur'an ve Arapça okulunu yürütmek, kadınlar ve kız çocukları için haftalık düzenli dersler, Ramazan yarışmaları ve gençleri madde bağımlılığı ile suçtan korumaya yönelik bilinçlendirme seminerleri düzenlemek.", "ku": "Birêvebirina dibistana Quran û Erebî di dawiya hefteyê de, dersên heftane yên ji bo jin û keçan, pêşbirkên Remezanê û semînerên hişyarkirinê ji bo ciwanan li dijî madeyên hişber û tawanan.", "ur": "ویک اینڈ پر قرآن اور عربی اسکول کا انتظام، خواتین اور بچیوں کے لیے ہفتہ وار دروس، رمضان مقابلے، اور نوجوانوں کو منشیات اور جرائم سے بچانے کے لیے آگاہی سیمینارز کا انعقاد۔", "fa": "اداره مدرسه قرآن و زبان عربی در آخر هفته‌ها، برگزاری کلاس‌های هفتگی ویژه بانوان و دختران، مسابقات رمضان و سمینارهای آگاهی‌بخش برای پیشگیری جوانان از اعتیاد و جرم.", "ps": "په اوونۍ پای کې د قرآن او عربي ښوونځي تنظیمول، د ښځو او نجونو لپاره اوونیز درسونه، د روژې سیالۍ، او د نشه‌يي توکو او جرمونو څخه د ځوانانو د وقایې لپاره روزنیز سمینارونه جوړول."}}, {"key": "social", "num": 4, "iconKey": "family", "name": {"nb": "Sosial-, samholds- og dawahkomité", "en": "Social, Cohesion & Dawah Committee", "ar": "اللجنة الاجتماعية والتكافلية والدعوية", "so": "Guddiga Bulshada, Iskaashiga iyo Dacwada", "tr": "Sosyal, Dayanışma ve Davet Komitesi", "ku": "Komîteya Civakî, Hevgirtin û Dawetê", "ur": "سماجی، تکافل اور دعوت کمیٹی", "fa": "کمیته اجتماعی، همبستگی و دعوت", "ps": "ټولنیزه، تکافلي او دعوتي کمېټه"}, "leadTitle": {"nb": "Ansvarlig for sosial-, samholds- og dawahkomité", "en": "Lead — Social, Cohesion & Dawah Committee", "ar": "مشرف اللجنة الاجتماعية والتكافلية والدعوية", "so": "Madaxa Guddiga Bulshada, Iskaashiga iyo Dacwada", "tr": "Sosyal, Dayanışma ve Davet Komitesi Sorumlusu", "ku": "Berpirsê Komîteya Civakî, Hevgirtin û Dawetê", "ur": "نگرانِ سماجی، تکافل اور دعوت کمیٹی", "fa": "مسئول کمیته اجتماعی، همبستگی و دعوت", "ps": "د ټولنیزې، تکافلي او دعوتي کمېټې مسؤل"}, "roleBadge": {"nb": "Styremedlem • Komité 4 (Sosial & dawah)", "en": "Board Member • Committee 4 (Social & Dawah)", "ar": "عضو مجلس الإدارة • اللجنة 4 (الاجتماعية والتكافلية والدعوية)", "so": "Xubin Guddi • Guddiga 4 (Bulshada & Dacwada)", "tr": "Yönetim Kurulu Üyesi • 4. Komite (Sosyal & Davet)", "ku": "Endamê Desteyê • Komîteya 4 (Civakî & Dawet)", "ur": "رکنِ بورڈ • کمیٹی 4 (سماجی، تکافل و دعوت)", "fa": "عضو هیئت مدیره • کمیته ۴ (اجتماعی و دعوت)", "ps": "د پلاوي غړی • څلورمه کمېټه (ټولنیزه او دعوتي)"}, "tasks": {"nb": "Ta imot nye muslimske familier i Harstad, besøke syke, eldre og medlemmer som sjelden deltar, oppmuntre vennlig til fellesbønner og behandle søknader til solidaritetsfondet konfidensielt.", "en": "Welcome and assist newly arrived Muslim families in Harstad, visit the sick, elderly, and less active members, warmly encourage attendance at congregational prayers, and review Solidarity Fund requests confidentially.", "ar": "الترحيب بالعائلات المسلمة الجديدة في هارستاد ومساعدتها، وزيارة المرضى وكبار السن ومن انقطع عن الحضور، وحثّ الأعضاء بلطف على حضور صلوات الجماعة، ودراسة طلبات صندوق التكافل بسرية تامة.", "so": "Soo dhaweynta iyo caawinta qoysaska Muslimiinta ah ee ku cusub Harstad, booqashada bukaanka, waayeelka iyo kuwa maqnaaday, ku dhiirrigelinta salaadda jamaacada si naxariis leh, iyo qiimeynta codsiyada sanduuqa iskaashiga si qarsoodi ah.", "tr": "Harstad'a yeni taşınan Müslüman aileleri karşılayıp destek olmak, hastaları, yaşlıları ve uzun süredir gelemeyen üyeleri ziyaret etmek, cemaatle namaza nazikçe teşvik etmek ve dayanışma fonu başvurularını gizlilikle incelemek.", "ku": "Pêşwazîkirin û alîkariya malbatên misilman ên nû li Harstadê, serdana nexweşan, kal û pîran û endamên ku kêm tên, teşwîqkirina bi nermî ji bo nimêjên bi cemaet û lêkolîna daxwazên fona hevkariyê bi nepenî.", "ur": "ہارسٹاڈ میں نئے آنے والے مسلمان خاندانوں کا خیرمقدم اور مدد، بیماروں، بزرگوں اور غیر حاضر ارکان کی عیادت و ملاقات، نرمی سے باجماعت نماز کی ترغیب، اور تکافل فنڈ کی درخواستوں کا رازداری سے جائزہ۔", "fa": "استقبال و یاری به خانواده‌های مسلمان تازه‌وارد در هارستاد، عیادت بیماران، سالمندان و اعضای کم‌حضور، تشویق محترمانه به نمازهای جماعت و بررسی محرمانه درخواست‌های صندوق همبستگی.", "ps": "په هارسټاد کې نوو راغلو مسلمانو کورنیو ته ښه راغلاست او مرسته، د ناروغانو، مشرانو او غایبو غړو پوښتنه، په نرمۍ سره د جمعې او جماعت لمونځونو ته هڅونه، او په پټه د تکافل صندوق غوښتنلیکونه ارزول."}}, {"key": "youth", "num": 5, "iconKey": "calendar", "name": {"nb": "Ungdoms-, idretts- og fritidskomité", "en": "Youth, Sports & Recreation Committee", "ar": "لجنة الأنشطة الترفيهية ونادي الشباب", "so": "Guddiga Dhalinyarada, Ciyaaraha iyo Madadaalada", "tr": "Gençlik, Spor ve Sosyal Etkinlikler Komitesi", "ku": "Komîteya Ciwanan, Werzîş û Çalakiyên Demxweşiyê", "ur": "نوجوانوں، کھیل اور تفریحی سرگرمیوں کی کمیٹی", "fa": "کمیته جوانان، ورزش و تفریحات", "ps": "د ځوانانو، سپورت او تفریحي فعالیتونو کمېټه"}, "leadTitle": {"nb": "Ansvarlig for ungdoms-, idretts- og fritidskomité", "en": "Lead — Youth, Sports & Recreation Committee", "ar": "مشرف لجنة الأنشطة الترفيهية ونادي الشباب", "so": "Madaxa Guddiga Dhalinyarada iyo Ciyaaraha", "tr": "Gençlik, Spor ve Etkinlik Komitesi Sorumlusu", "ku": "Berpirsê Komîteya Ciwanan û Werzîşê", "ur": "نگرانِ نوجوانوں اور تفریحی کلب کمیٹی", "fa": "مسئول کمیته جوانان، ورزش و تفریحات", "ps": "د ځوانانو کلب او تفریح کمېټې مسؤل"}, "roleBadge": {"nb": "Styremedlem • Komité 5 (Ungdom & fritid)", "en": "Board Member • Committee 5 (Youth & Sports)", "ar": "عضو مجلس الإدارة • اللجنة 5 (الأنشطة ونادي الشباب)", "so": "Xubin Guddi • Guddiga 5 (Dhalinyarada)", "tr": "Yönetim Kurulu Üyesi • 5. Komite (Gençlik & Spor)", "ku": "Endamê Desteyê • Komîteya 5 (Ciwan & Werzîş)", "ur": "رکنِ بورڈ • کمیٹی 5 (نوجوانوں و تفریح)", "fa": "عضو هیئت مدیره • کمیته ۵ (جوانان و ورزش)", "ps": "د پلاوي غړی • پنځمه کمېټه (ځوانان او تفریح)"}, "tasks": {"nb": "Etablere og drifte fremtidig ungdomsklubb (bordtennis, enkelt treningsutstyr og sosial sittegruppe som knytter ungdom til moskeen), arrangere turer og sportsaktiviteter, samt bestille gode lokaler til Eid i god tid.", "en": "Establish and run the future youth club (table tennis, light fitness equipment, and a social lounge connecting youth to the mosque), organize trips and sports activities, and book suitable halls for Eid prayers and celebrations well in advance.", "ar": "تجهيز وإدارة نادي الشباب المستقبلي (طاولة تنس طاولة، أجهزة رياضية بسيطة، وركن للجلوس والحوار الهادئ لربط الشباب بالمسجد والصلوات)، وتنظيم الرحلات والأنشطة الرياضية، وحجز صالات مناسبة لصلوات واحتفالات العيدين مبكراً.", "so": "Aasaasidda iyo maamulidda naadiga dhalinyarada mustaqbalka (miiska tennis-ka, qalabka jimicsiga fudud, iyo fadhi bulsho oo dhalinyarada ku xira masjidka), abaabulka dalxiisyo iyo ciyaaro, iyo qabsashada hoolal ku habboon Ciidda waqti hore.", "tr": "Gelecekteki gençlik kulübünü kurup işletmek (masa tenisi, temel spor aletleri ve gençleri camiye bağlayan sohbet köşesi), geziler ve spor etkinlikleri düzenlemek, bayram namazları ve kutlamaları için uygun salonları erkenden ayırtmak.", "ku": "Avakirin û birêvebirina klûba ciwanan a pêşerojê (tenîsa maseyê, amûrên werzîşê yên sade û quncikekî civakî ku ciwanan bi mizgeftê ve girêdide), rêxistinkirina geşt û werzîşê, û veqetandina salonên guncaw ji bo cejnan di wextê xwe de.", "ur": "مستقبل کے یوتھ کلب کا قیام اور انتظام (ٹیبل ٹینس، سادہ ورزش کے آلات اور پرسکون نشست گاہ جو نوجوانوں کو مسجد سے جوڑے)، تفریحی و ورزشی سرگرمیوں کا انعقاد، اور عیدین کی نمازوں و تقاریب کے لیے بروقت ہال بُک کرنا۔", "fa": "راه‌اندازی و اداره باشگاه آینده جوانان (پینگ‌پنگ، تجهیزات ورزشی ساده و فضای گفتگوی آرام برای پیوند جوانان با مسجد)، برگزاری اردو و فعالیت‌های ورزشی، و رزرو به‌موقع سالن‌های مناسب برای نماز و جشن‌های عید.", "ps": "د راتلونکي ځوانانو کلب جوړول او چلول (د مېز ټېنس، ساده سپورتي وسایل او د ناستې او خبرو آرامه برخه چې ځوانان له جومات سره وتړي)، د تفریحي او سپورتي فعالیتونو تنظیمول، او د اخترونو د لمونځونو او جشنونو لپاره وختي مناسب تالارونه ریزرف کول."}}];
  const DEFAULT_DEPUTY_BOARD_MEMBERS = [{"id": "b_deputy_1", "memberType": "deputy", "_boardSchemaVer": 4, "sortOrder": 1, "visible": true, "email": "post@norkultursenter.no", "phone": "", "name": {"nb": "1. varamedlem (oppdateres i kontrollpanelet)", "en": "1st Reserve Member (Edit in Admin Panel)", "ar": "عضو الاحتياط الأول (يُحدَّث الاسم من لوحة التحكم)", "so": "Xubinta 1aad ee Kaydka (Ka beddel maamulka)", "tr": "1. Yedek Üye (Kontrol Panelinden Düzenleyin)", "ku": "1em Endamê Cîgir / Yedek (Ji panelê biguherîne)", "ur": "پہلا احتیاطی / متبادل رکن (کنٹرول پینل سے نام درج کریں)", "fa": "عضو علی‌البدل اول (از پنل مدیریت ویرایش شود)", "ps": "لومړی احتیاطي غړی (له اداري پنل څخه نوم ولیکئ)"}, "roleBadge": {"nb": "1. varamedlem", "en": "1st Reserve Board Member", "ar": "عضو احتياط أول", "so": "Xubinta 1aad ee Kaydka", "tr": "1. Yedek Yönetim Kurulu Üyesi", "ku": "1em Endamê Cîgir (Yedek)", "ur": "پہلا احتیاطی رکن", "fa": "عضو علی‌البدل اول", "ps": "لومړی احتیاطي غړی"}, "bio": {"nb": "Valgt av generalforsamlingen som 1. varamedlem. Trer først inn i styret med full stemmerett ved forfall blant de 7 faste styremedlemmene, og bidrar i senterets komiteer og fellesskapsarbeid.", "en": "Elected by the General Assembly as 1st Reserve Board Member. First in line to step in with full voting rights whenever any of the 7 regular board members is absent, and actively supports center committees.", "ar": "منتخب من الجمعية العمومية بصفة عضو احتياط أول؛ يتولى الإنابة الكاملة وحق التصويت عند غياب أي من الأعضاء السبعة الأساسيين وفق النظام الأساسي، ويساهم في لجان العمل والأنشطة.", "so": "Waxaa doortay Golaha Guud isagoo ah xubinta 1aad ee kaydka; wuxuu buuxiyaa booska marka mid ka mid ah 7-da xubnood ee rasmiga ah maqnaato wuxuuna ka qaybqaataa hawlaha xarunta.", "tr": "Genel Kurul tarafından 1. yedek üye olarak seçilmiştir. 7 asıl üyeden birinin yokluğunda tam oy hakkıyla göreve katılır ve komisyon çalışmalarına destek verir.", "ku": "Ji aliyê Civata Giştî ve wekî 1em endamê yedek hatiye hilbijartin; dema yek ji 7 endamên sereke ne amade be bi mafê dengdanê beşdar dibe.", "ur": "جنرل اسمبلی کی جانب سے پہلا احتیاطی رکن منتخب؛ 7 بنیادی ارکان میں سے کسی کی عدم موجودگی میں مکمل حقِ رائے دہی کے ساتھ شریک ہوتا ہے اور کمیٹیوں میں تعاون کرتا ہے۔", "fa": "منتخب مجمع عمومی به‌عنوان عضو علی‌البدل اول؛ در غیاب هر یک از ۷ عضو اصلی با حق رأی کامل جایگزین می‌شود و در کمیته‌های مرکز همکاری می‌کند.", "ps": "د عمومي غونډې لخوا د لومړي احتیاطي غړي په توګه ټاکل شوی؛ د ۷ اصلي غړو څخه د یو په نشتون کې د رایې بشپړ حق لري او د مرکز په کمېټو کې مرسته کوي."}, "committeeKey": ""}, {"id": "b_deputy_2", "memberType": "deputy", "_boardSchemaVer": 4, "sortOrder": 2, "visible": true, "email": "post@norkultursenter.no", "phone": "", "name": {"nb": "2. varamedlem (oppdateres i kontrollpanelet)", "en": "2nd Reserve Member (Edit in Admin Panel)", "ar": "عضو الاحتياط الثاني (يُحدَّث الاسم من لوحة التحكم)", "so": "Xubinta 2aad ee Kaydka (Ka beddel maamulka)", "tr": "2. Yedek Üye (Kontrol Panelinden Düzenleyin)", "ku": "2em Endamê Cîgir / Yedek (Ji panelê biguherîne)", "ur": "دوسرا احتیاطی / متبادل رکن (کنٹرول پینل سے نام درج کریں)", "fa": "عضو علی‌البدل دوم (از پنل مدیریت ویرایش شود)", "ps": "دویم احتیاطي غړی (له اداري پنل څخه نوم ولیکئ)"}, "roleBadge": {"nb": "2. varamedlem", "en": "2nd Reserve Board Member", "ar": "عضو احتياط ثانٍ", "so": "Xubinta 2aad ee Kaydka", "tr": "2. Yedek Yönetim Kurulu Üyesi", "ku": "2em Endamê Cîgir (Yedek)", "ur": "دوسرا احتیاطی رکن", "fa": "عضو علی‌البدل دوم", "ps": "دویم احتیاطي غړی"}, "bio": {"nb": "Valgt av generalforsamlingen som 2. varamedlem. Støtter styrets kontinuitet, deltar ved innkalling og bidrar til organisering av aktiviteter og samarbeid i Harstad.", "en": "Elected by the General Assembly as 2nd Reserve Board Member. Ensures continuity of board operations, steps in when called upon, and assists in community programs in Harstad.", "ar": "منتخب من الجمعية العمومية بصفة عضو احتياط ثانٍ؛ يدعم استمرارية عمل مجلس الإدارة ويشارك عند الاستدعاء أو الغياب وفق النظام الأساسي ويساند البرامج المجتمعية في هارستاد.", "so": "Waxaa doortay Golaha Guud isagoo ah xubinta 2aad ee kaydka; wuxuu taageeraa joogtaynta shaqada guddiga iyo barnaamijyada bulshada ee Harstad.", "tr": "Genel Kurul tarafından 2. yedek üye olarak seçilmiştir. Yönetim sürekliliğini destekler, çağrıldığında toplantılara katılır ve Harstad toplum faaliyetlerine katkı sunar.", "ku": "Ji aliyê Civata Giştî ve wekî 2em endamê yedek hatiye hilbijartin; piştgiriya domdariya karê rêveberiyê û çalakiyên li Harstadê dike.", "ur": "جنرل اسمبلی کی جانب سے دوسرا احتیاطی رکن منتخب؛ بورڈ کے کام کے تسلسل میں مدد کرتا ہے اور ضرورت کے وقت اجلاسوں میں شریک ہوتا ہے۔", "fa": "منتخب مجمع عمومی به‌عنوان عضو علی‌البدل دوم؛ از تداوم کار هیئت مدیره حمایت کرده و در صورت نیاز در نشست‌ها و برنامه‌های هارستاد مشارکت می‌کند.", "ps": "د عمومي غونډې لخوا د دویم احتیاطي غړي په توګه ټاکل شوی؛ د بورډ د کارونو د دوام ملاتړ کوي او د اړتیا پر مهال په غونډو کې ګډون کوي."}, "committeeKey": ""}, {"id": "b_deputy_3", "memberType": "deputy", "_boardSchemaVer": 4, "sortOrder": 3, "visible": true, "email": "post@norkultursenter.no", "phone": "", "name": {"nb": "3. varamedlem (oppdateres i kontrollpanelet)", "en": "3rd Reserve Member (Edit in Admin Panel)", "ar": "عضو الاحتياط الثالث (يُحدَّث الاسم من لوحة التحكم)", "so": "Xubinta 3aad ee Kaydka (Ka beddel maamulka)", "tr": "3. Yedek Üye (Kontrol Panelinden Düzenleyin)", "ku": "3em Endamê Cîgir / Yedek (Ji panelê biguherîne)", "ur": "تیسرا احتیاطی / متبادل رکن (کنٹرول پینل سے نام درج کریں)", "fa": "عضو علی‌البدل سوم (از پنل مدیریت ویرایش شود)", "ps": "دریم احتیاطي غړی (له اداري پنل څخه نوم ولیکئ)"}, "roleBadge": {"nb": "3. varamedlem", "en": "3rd Reserve Board Member", "ar": "عضو احتياط ثالث", "so": "Xubinta 3aad ee Kaydka", "tr": "3. Yedek Yönetim Kurulu Üyesi", "ku": "3em Endamê Cîgir (Yedek)", "ur": "تیسرا احتیاطی رکن", "fa": "عضو علی‌البدل سوم", "ps": "دریم احتیاطي غړی"}, "bio": {"nb": "Valgt av generalforsamlingen som 3. varamedlem. Sikrer bred representasjon i styret, deltar ved forfall etter vedtektene og styrker frivillighetsarbeidet ved senteret.", "en": "Elected by the General Assembly as 3rd Reserve Board Member. Strengthens community representation, steps in when regular members are unavailable, and supports volunteer initiatives.", "ar": "منتخب من الجمعية العمومية بصفة عضو احتياط ثالث؛ يعزّز التمثيل المجتمعي في المجلس، وينوب عند الحاجة وفق النظام الأساسي، ويدعم المبادرات التطوعية في المركز.", "so": "Waxaa doortay Golaha Guud isagoo ah xubinta 3aad ee kaydka; wuxuu xoojiyaa matalaadda bulshada iyo hawlaha mutadawacnimada ee xarunta.", "tr": "Genel Kurul tarafından 3. yedek üye olarak seçilmiştir. Kurulda geniş temsili güçlendirir, gerektiğinde göreve katılır ve gönüllü çalışmalara destek verir.", "ku": "Ji aliyê Civata Giştî ve wekî 3em endamê yedek hatiye hilbijartin; nûneratiya civakî û xebatên dilxwazî yên navendê xurt dike.", "ur": "جنرل اسمبلی کی جانب سے تیسرا احتیاطی رکن منتخب؛ کمیونٹی کی نمائندگی کو مضبوط بناتا ہے اور مرکز کی رضاکارانہ سرگرمیوں میں تعاون کرتا ہے۔", "fa": "منتخب مجمع عمومی به‌عنوان عضو علی‌البدل سوم؛ نمایندگی گسترده جامعه را تقویت می‌کند و در کارهای داوطلبانه مرکز همکاری دارد.", "ps": "د عمومي غونډې لخوا د دریم احتیاطي غړي په توګه ټاکل شوی؛ د ټولنې استازیتوب پیاوړی کوي او د مرکز په رضاکارانه هڅو کې برخه اخلي."}, "committeeKey": ""}];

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
    if (existingDeputies.length === 0 && !obj.settings._deputyBoardManagedV2) {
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
        siteTheme: "off",
        autoScheduleTheme: false,
        autoSwitchToEid: true,
        autoDaysBefore: 3,
        autoDaysAfter: 4,
        defaultRamCard: "ram_charcoal",
        defaultEidCard: "eid_emerald",
        showFloatingOrnaments: true,
        eidOrnamentStyle: "mix",
        ramadanLanternStyle: "mix",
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
      if (!["pearl_gold", "emerald_gold", "navy_gold"].includes(rt.timetableStyle)) rt.timetableStyle = "pearl_gold";
      if (!["logo", "ornament", "both", "none"].includes(rt.watermarkMode)) rt.watermarkMode = "logo";
      const wmOp = Number(rt.watermarkOpacity);
      rt.watermarkOpacity = (Number.isFinite(wmOp) && wmOp >= 0.03 && wmOp <= 0.22) ? wmOp : 0.09;
      if (!["1", "2", "3", "4"].includes(String(rt.iconStyle || ""))) rt.iconStyle = "3";
      else rt.iconStyle = String(rt.iconStyle);
      if (!["off", "navy_royal", "emerald_light", "pearl_gold", "eid_emerald"].includes(rt.siteTheme)) rt.siteTheme = "off";
      if (typeof rt.autoScheduleTheme !== "boolean") rt.autoScheduleTheme = false;
      if (typeof rt.autoSwitchToEid !== "boolean") rt.autoSwitchToEid = true;
      const dBef = parseInt(rt.autoDaysBefore, 10);
      rt.autoDaysBefore = (Number.isFinite(dBef) && dBef >= 0 && dBef <= 14) ? dBef : 3;
      const dAft = parseInt(rt.autoDaysAfter, 10);
      rt.autoDaysAfter = (Number.isFinite(dAft) && dAft >= 0 && dAft <= 14) ? dAft : 4;
      if (!["ram_charcoal", "ram_pearl_dome", "ram_pearl_arch", "ram_emerald", "ram_navy"].includes(rt.defaultRamCard)) rt.defaultRamCard = "ram_charcoal";
      if (!["eid_emerald", "eid_navy", "eid_pearl"].includes(rt.defaultEidCard)) rt.defaultEidCard = "eid_emerald";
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
    if (!Array.isArray(obj.settings.donationCampaigns) || !obj.settings.donationCampaigns.length) {
      obj.settings.donationCampaigns = JSON.parse(JSON.stringify(DEFAULT_DONATION_CAMPAIGNS));
    }
    if (!Array.isArray(obj.settings.halalPlaces) || !obj.settings.halalPlaces.length) {
      obj.settings.halalPlaces = JSON.parse(JSON.stringify(DEFAULT_HALAL_PLACES));
    } else {
      if (!obj.settings.halalPlaces.some(h => h && (h.id === "hl_kamils" || /kamils/i.test(h.name || "")))) {
        obj.settings.halalPlaces.unshift(JSON.parse(JSON.stringify(DEFAULT_HALAL_PLACES[0])));
      }
      if (!obj.settings.halalPlaces.some(h => h && (h.id === "hl_heria" || /heria|havnegata\s*20/i.test((h.name || "") + " " + (h.address || ""))))) {
        const heriaDef = DEFAULT_HALAL_PLACES.find(d => d.id === "hl_heria");
        if (heriaDef) obj.settings.halalPlaces.splice(1, 0, JSON.parse(JSON.stringify(heriaDef)));
      }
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
      obj.settings.mosqueRenovation = JSON.parse(JSON.stringify(DEFAULT_MOSQUE_RENOVATION));
    } else {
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
    if (!Array.isArray(obj.settings.annualArchive) || !obj.settings.annualArchive.length) {
      obj.settings.annualArchive = JSON.parse(JSON.stringify(DEFAULT_ANNUAL_ARCHIVE));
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
    if (obj.settings.mosqueRenovation && typeof obj.settings.mosqueRenovation === "object") {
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
    if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.updatePerfChip === "function") {
      try { window.__NKS_ADM_UI.updatePerfChip(getLang()); } catch {}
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
    if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.updatePerfChip === "function") {
      try { window.__NKS_ADM_UI.updatePerfChip(getLang()); } catch {}
    }
  }
  function clearAdminDirty() {
    _admFormDirty = false;
    if (window.__NKS_ADM_UI && typeof window.__NKS_ADM_UI.updatePerfChip === "function") {
      try { window.__NKS_ADM_UI.updatePerfChip(getLang()); } catch {}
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

  function saveStore(skipCloudPush, patchScope) {
    _admFormDirty = false;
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
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storeForLocal));
    } catch (e) {
      const stFullMap = {
        nb: "Lagringsplassen i nettleseren er nesten full (store bilder/PDF). Bruk mindre bildefiler.",
        en: "Browser storage is nearly full (large images/PDF). Please use smaller files.",
        ar: "مساحة التخزين في المتصفح ممتلئة تقريباً (ملفات صور/PDF كبيرة). يُرجى استخدام ملفات أصغر.",
        so: "Kaydka biraawsarka wuu buuxsamayaa (sawirro/PDF waaweyn). Isticmaal faylal yar.",
        tr: "Tarayıcı depolama alanı dolmak üzere (büyük görsel/PDF). Daha küçük dosyalar kullanın.",
        ku: "Cihê hilanîna gerokê hema tije ye (wêne/PDF mezin). Pelên piçûktir bikar bîne.",
        ur: "براؤزر کی اسٹوریج تقریباً بھر چکی ہے (بڑی تصاویر/PDF)۔ چھوٹی فائلیں استعمال کریں۔",
        fa: "فضای ذخیره‌سازی مرورگر تقریباً پر شده است (تصاویر/PDF بزرگ). لطفاً از فایل‌های کوچک‌تر استفاده کنید.",
        ps: "د براوزر د ذخیره کولو ځای نږدې ډک دی (لوی انځورونه/PDF). مهرباني وکړئ کوچني فایلونه وکاروئ."
      };
      alert(stFullMap[getLang()] || stFullMap.nb);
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
      ? `<img src="images/watermark-shield.png?v=11.82" class="img-watermark" alt="" />`
      : "";
  }

  function applyLogoWatermark(file, callback) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const maxW = 960;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        try {
          const webpUrl = canvas.toDataURL("image/webp", 0.80);
          if (webpUrl && webpUrl.startsWith("data:image/webp")) {
            callback(webpUrl);
          } else {
            callback(canvas.toDataURL("image/jpeg", 0.82));
          }
        } catch {
          try { callback(canvas.toDataURL("image/jpeg", 0.82)); } catch { callback(ev.target.result); }
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function mapNewsCatToGalleryCat(catKey) {
    const k = String(catKey || "").toLowerCase();
    if (/eid|feast|bayram/.test(k)) return "eid";
    if (/ramadan|fast|iftar/.test(k)) return "ramadan";
    if (/quran|koran|school/.test(k)) return "quran";
    if (/women|kvinne|sister/.test(k)) return "women";
    if (/social|family|youth|aktiv/.test(k)) return "social";
    return "general";
  }

  function buildNewsGalleryCardDataUrl(coverSrc, titleText, dateStr, lang) {
    return new Promise((resolve) => {
      if (!coverSrc) { resolve(""); return; }
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const W = 960;
          const H = 640;
          const canvas = document.createElement("canvas");
          canvas.width = W;
          canvas.height = H;
          const ctx = canvas.getContext("2d");

          // Center-crop cover image cleanly into 960x640
          const srcRatio = img.width / img.height;
          const dstRatio = W / H;
          let sx = 0, sy = 0, sw = img.width, sh = img.height;
          if (srcRatio > dstRatio) {
            sw = img.height * dstRatio;
            sx = (img.width - sw) / 2;
          } else {
            sh = img.width / dstRatio;
            sy = (img.height - sh) / 2;
          }
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);

          // Elegant bottom royal-navy gradient scrim for crisp title & date legibility
          const grad = ctx.createLinearGradient(0, H * 0.56, 0, H);
          grad.addColorStop(0, "rgba(7, 22, 38, 0)");
          grad.addColorStop(0.45, "rgba(7, 22, 38, 0.72)");
          grad.addColorStop(1, "rgba(7, 22, 38, 0.94)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, H * 0.56, W, H * 0.44);

          // Subtle gold bottom accent bar
          ctx.fillStyle = "#c99738";
          ctx.fillRect(0, H - 7, W, 7);

          const isRtl = isRtlCode(lang) || /[\u0600-\u06FF]/.test(String(titleText || ""));
          const fontFam = isRtl ? '"Cairo", "IBM Plex Sans Arabic", sans-serif' : '"Plus Jakarta Sans", "Cairo", sans-serif';
          ctx.direction = isRtl ? "rtl" : "ltr";
          ctx.textAlign = isRtl ? "right" : "left";
          const padX = 36;
          const anchorX = isRtl ? W - padX : padX;
          const maxTextW = W - padX * 2;

          // Wrap title cleanly to max 2 lines
          ctx.font = `800 30px ${fontFam}`;
          const words = String(titleText || "").trim().split(/\s+/);
          const lines = [];
          let cur = "";
          for (const w of words) {
            const cand = cur ? `${cur} ${w}` : w;
            if (ctx.measureText(cand).width <= maxTextW) {
              cur = cand;
            } else {
              if (cur) lines.push(cur);
              cur = w;
              if (lines.length === 1) break;
            }
          }
          if (cur && lines.length < 2) lines.push(cur);
          if (lines.length === 2 && ctx.measureText(lines[1]).width > maxTextW) {
            while (lines[1].length > 4 && ctx.measureText(lines[1] + "…").width > maxTextW) {
              lines[1] = lines[1].slice(0, -1);
            }
            lines[1] += "…";
          }

          // Date line above title
          const dateY = lines.length > 1 ? H - 122 : H - 86;
          if (dateStr) {
            ctx.fillStyle = "#f6dc9b";
            ctx.font = `700 20px ${fontFam}`;
            ctx.fillText(`📅 ${dateStr}`, anchorX, dateY);
          }

          // Title lines
          ctx.fillStyle = "#ffffff";
          ctx.font = `800 30px ${fontFam}`;
          lines.forEach((ln, idx) => {
            const ty = (lines.length > 1 ? H - 78 : H - 40) + idx * 40;
            ctx.fillText(ln, anchorX, ty);
          });

          resolve(canvas.toDataURL("image/jpeg", 0.82));
        } catch {
          resolve(coverSrc);
        }
      };
      img.onerror = () => resolve(coverSrc);
      img.src = coverSrc;
    });
  }

  async function syncNewsPhotoToGallery(record, primaryLang) {
    if (!record || !record.image) return;
    STORE.visibility = mergeVisibility(STORE.visibility);
    if (STORE.visibility.autoGalleryNews === false) return;
    STORE.gallery = STORE.gallery || { photos: [], videos: [] };
    STORE.gallery.photos = Array.isArray(STORE.gallery.photos) ? STORE.gallery.photos : [];

    const displayTitle = pickLang(record.title, primaryLang || getLang());
    const captionObj = {};
    LANGS.forEach(l => {
      const t = (record.title && record.title[l]) ? String(record.title[l]).trim() : displayTitle;
      captionObj[l] = record.date ? `${t} (${record.date})` : t;
    });

    const galCat = mapNewsCatToGalleryCat(record.category);
    const existingIdx = STORE.gallery.photos.findIndex(p => p && p.sourceNewsId === record.id);
    const isNewsLive = (record.visible !== false && record.status !== "draft");
    const photoRec = {
      id: existingIdx >= 0 ? STORE.gallery.photos[existingIdx].id : ("gn_" + record.id),
      sourceNewsId: record.id,
      date: record.date || "",
      category: galCat,
      src: String(record.image).trim(),
      cleanWatermark: record.cleanWatermark !== false,
      visible: isNewsLive,
      caption: captionObj
    };

    if (existingIdx >= 0) {
      STORE.gallery.photos[existingIdx] = photoRec;
    } else {
      STORE.gallery.photos.unshift(photoRec);
    }
  }


  // =========================================================================
  // RESILIENT MULTI-PROVIDER AUTO-TRANSLATE ENGINE FOR ALL 9 LANGUAGES
  // Providers: 1) Google Translate (gtx) -> 2) MyMemory -> 3) Lingva
  // Protects [IMG1]/[IMG2] tokens & reports any offline/partial fallback clearly
  // =========================================================================
  const API_LANG_MAP = { nb: "no", en: "en", ar: "ar", ur: "ur", fa: "fa", ps: "ps", so: "so", tr: "tr", ku: "ku" };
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

  function detectSourceLang(text, hintLang) {
    const s = String(text || "");
    const hasAr = /[\u0600-\u06FF]/.test(s);
    if (hasAr) {
      if (hintLang === "ps" || /[ټډړڼځڅښږېۍ]/.test(s)) return "ps";
      if (hintLang === "ur" || /[ٹڈڑںےھ]/.test(s)) return "ur";
      if (hintLang === "fa" || (/[پچژگ]/.test(s) && !/[ٹڈڑںےھټډړڼځڅښږېۍ]/.test(s))) return "fa";
      return "ar";
    }
    if (hintLang && !isRtlCode(hintLang)) return hintLang;
    if (/[êîûÊÎÛ]|\b(ji|bo|û|bi|li|ye|ne|em|hûn)\b/i.test(s)) return "ku";
    if (/[æøåÆØÅ]|\b(og|er|til|med|for|som|av|vi|vårt|senteret|harstad)\b/i.test(s)) return "nb";
    if (/[ğışçĞİŞÇ]/.test(s)) return "tr";
    return "en";
  }

  function splitIntoTransChunks(text, maxLen) {
    const lines = String(text || "").split(/\n/);
    const chunks = [];
    let buf = "";
    for (const line of lines) {
      if ((buf ? buf.length + 1 : 0) + line.length <= maxLen) {
        buf = buf ? (buf + "\n" + line) : line;
      } else {
        if (buf) { chunks.push(buf); buf = ""; }
        if (line.length <= maxLen) {
          buf = line;
        } else {
          const words = line.split(/\s+/);
          let wbuf = "";
          for (const w of words) {
            if ((wbuf ? wbuf.length + 1 : 0) + w.length <= maxLen) {
              wbuf = wbuf ? (wbuf + " " + w) : w;
            } else {
              if (wbuf) chunks.push(wbuf);
              wbuf = w;
            }
          }
          if (wbuf) buf = wbuf;
        }
      }
    }
    if (buf) chunks.push(buf);
    return chunks.length ? chunks : [String(text || "")];
  }

  async function fetchTransJson(url, timeoutMs) {
    const ms = timeoutMs || 7000;
    if (typeof AbortController === "undefined") {
      const r = await fetch(url, { referrerPolicy: "no-referrer" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const r = await fetch(url, { signal: ctrl.signal, referrerPolicy: "no-referrer" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } finally {
      clearTimeout(timer);
    }
  }

  const _transMemoCache = {};
  function getTransCacheKey(fromCode, toCode, txt) {
    return `${fromCode}>${toCode}::${txt.slice(0, 120)}::${txt.length}`;
  }
  function readTransCache(k) {
    if (_transMemoCache[k]) return _transMemoCache[k];
    try {
      const v = sessionStorage.getItem("nks_tr_" + sha256Hex(k).slice(0, 16));
      if (v) { _transMemoCache[k] = v; return v; }
    } catch {}
    return "";
  }
  function writeTransCache(k, val) {
    _transMemoCache[k] = val;
    try { sessionStorage.setItem("nks_tr_" + sha256Hex(k).slice(0, 16), val); } catch {}
  }

  async function translateChunkResilient(chunk, fromCode, toCode) {
    const cleanChunk = String(chunk || "");
    if (!cleanChunk.trim() || fromCode === toCode) return { ok: true, text: cleanChunk };
    const cKey = getTransCacheKey(fromCode, toCode, cleanChunk.trim());
    const cached = readTransCache(cKey);
    if (cached) return { ok: true, text: cached };

    // 1. Primary: Google Translate public endpoint (CORS-friendly, fast, all 9 languages)
    try {
      const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(fromCode)}&tl=${encodeURIComponent(toCode)}&dt=t&q=${encodeURIComponent(cleanChunk)}`;
      const gj = await fetchTransJson(gUrl, 7000);
      if (Array.isArray(gj) && Array.isArray(gj[0])) {
        const joined = gj[0].map(seg => (Array.isArray(seg) && typeof seg[0] === "string") ? seg[0] : "").join("").trim();
        if (joined) { writeTransCache(cKey, joined); return { ok: true, text: joined }; }
      }
    } catch {}

    // 2. Fallback 1: MyMemory Translation API
    try {
      const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanChunk.slice(0, 480))}&langpair=${encodeURIComponent(fromCode)}|${encodeURIComponent(toCode)}`;
      const mj = await fetchTransJson(mUrl, 6500);
      const mt = mj && mj.responseData && mj.responseData.translatedText;
      if (mt && typeof mt === "string" && mt.trim() && !/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID LANGUAGE/i.test(mt)) {
        { writeTransCache(cKey, mt.trim()); return { ok: true, text: mt.trim() }; }
      }
    } catch {}

    // 3. Fallback 2: Lingva Translate public API
    try {
      const lUrl = `https://lingva.ml/api/v1/${encodeURIComponent(fromCode)}/${encodeURIComponent(toCode)}/${encodeURIComponent(cleanChunk)}`;
      const lj = await fetchTransJson(lUrl, 6500);
      if (lj && typeof lj.translation === "string" && lj.translation.trim()) {
        { writeTransCache(cKey, lj.translation.trim()); return { ok: true, text: lj.translation.trim() }; }
      }
    } catch {}

    return { ok: false, text: cleanChunk };
  }

  async function translateOneLang(sourceText, srcLang, targetLang) {
    const txt = String(sourceText || "").trim();
    if (!txt) return { ok: true, text: "" };
    const effectiveSrc = detectSourceLang(txt, srcLang);
    if (targetLang === effectiveSrc) return { ok: true, text: txt };

    const fromCode = API_LANG_MAP[effectiveSrc] || "en";
    const toCode = API_LANG_MAP[targetLang] || "en";

    // Split around [IMG1], [IMG2], ... tokens so inline image markers are NEVER altered
    const segments = txt.split(/(\[IMG\d+\])/gi);
    let allOk = true;
    const outSegments = [];
    for (const seg of segments) {
      if (!seg) continue;
      if (/^\[IMG\d+\]$/i.test(seg)) {
        outSegments.push(seg.toUpperCase());
        continue;
      }
      if (!seg.trim()) {
        outSegments.push(seg);
        continue;
      }
      const chunks = splitIntoTransChunks(seg, 420);
      const translatedParts = [];
      for (const ch of chunks) {
        const resChunk = await translateChunkResilient(ch, fromCode, toCode);
        if (!resChunk.ok) allOk = false;
        translatedParts.push(resChunk.text);
      }
      outSegments.push(translatedParts.join("\n"));
    }
    return { ok: allOk, text: outSegments.join("") };
  }


  async function translateBatchOneLang(texts, srcLang, targetLang) {
    if (!Array.isArray(texts) || !texts.length) return { ok: true, items: [] };
    const results = texts.map(t => String(t || ""));
    const nonEmptyIndices = [];
    for (let i = 0; i < results.length; i++) {
      if (results[i].trim()) nonEmptyIndices.push(i);
    }
    if (!nonEmptyIndices.length) return { ok: true, items: results };

    const firstSample = results[nonEmptyIndices[0]];
    const effectiveSrc = detectSourceLang(firstSample, srcLang);
    if (targetLang === effectiveSrc) return { ok: true, items: results };

    const fromCode = API_LANG_MAP[effectiveSrc] || "en";
    const toCode = API_LANG_MAP[targetLang] || "en";
    const SEP = "\n§§§\n";

    // Group texts into ~1050-char batches for Google Translate (10x faster than 1-by-1)
    const batches = [];
    let curBatch = [];
    let curLen = 0;
    for (const idx of nonEmptyIndices) {
      const txt = results[idx].trim();
      const cKey = getTransCacheKey(fromCode, toCode, txt);
      const cached = readTransCache(cKey);
      if (cached) {
        results[idx] = cached;
        continue;
      }
      if (curBatch.length && (curLen + txt.length + SEP.length > 1050 || curBatch.length >= 8)) {
        batches.push(curBatch);
        curBatch = [];
        curLen = 0;
      }
      curBatch.push(idx);
      curLen += txt.length + SEP.length;
    }
    if (curBatch.length) batches.push(curBatch);

    let anySuccess = batches.length === 0;
    let anyFail = false;
    let cursor = 0;
    async function worker() {
      while (cursor < batches.length) {
        const bIndices = batches[cursor++];
        if (bIndices.length === 1) {
          const i = bIndices[0];
          const r = await translateOneLang(results[i], effectiveSrc, targetLang);
          if (r && r.ok && r.text) { results[i] = r.text; anySuccess = true; }
          else anyFail = true;
          continue;
        }
        const joined = bIndices.map(i => results[i].trim().replace(/\n+/g, " ")).join(SEP);
        let batchOk = false;
        try {
          const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(fromCode)}&tl=${encodeURIComponent(toCode)}&dt=t&q=${encodeURIComponent(joined)}`;
          const gj = await fetchTransJson(gUrl, 8500);
          if (Array.isArray(gj) && Array.isArray(gj[0])) {
            const trJoined = gj[0].map(seg => (Array.isArray(seg) && typeof seg[0] === "string") ? seg[0] : "").join("");
            const parts = trJoined.split(/\s*§{2,4}\s*/).map(s => s.trim());
            if (parts.length === bIndices.length && parts.every(Boolean)) {
              bIndices.forEach((origIdx, k) => {
                const origTxt = results[origIdx].trim();
                writeTransCache(getTransCacheKey(fromCode, toCode, origTxt), parts[k]);
                results[origIdx] = parts[k];
              });
              batchOk = true;
              anySuccess = true;
            }
          }
        } catch {}

        if (!batchOk) {
          await Promise.all(bIndices.map(async (i) => {
            const r = await translateOneLang(results[i], effectiveSrc, targetLang);
            if (r && r.ok && r.text) { results[i] = r.text; anySuccess = true; }
            else anyFail = true;
          }));
        }
      }
    }
    await Promise.all([worker(), worker(), worker()]);
    return { ok: anySuccess && !anyFail, partial: anySuccess, items: results };
  }

  async function autoTranslateToAllLangs(sourceText, srcLang) {
    const res = {};
    const txt = String(sourceText || "").trim();
    LANGS.forEach(l => { res[l] = txt; });
    if (!txt) return res;

    const effectiveSrc = detectSourceLang(txt, srcLang);

    await Promise.all(LANGS.map(async (target) => {
      if (target === effectiveSrc) {
        res[target] = txt;
        return;
      }
      try {
        const r = await translateOneLang(txt, effectiveSrc, target);
        res[target] = r.text || txt;
        if (!r.ok) _transFailedLangs.add(target);
      } catch {
        _transFailedLangs.add(target);
      }
    }));
    return res;
  }

  // =========================================================================
  // EXCEL / CSV IMPORT PARSER (Zero backend required)
  // =========================================================================
  function parseCsvText(text) {
    const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter(l => l.trim());
    if (lines.length < 2) return [];
    const sep = lines[0].includes(";") ? ";" : (lines[0].includes("\t") ? "\t" : ",");
    const headers = lines[0].split(sep).map(h => h.replace(/^"|"$/g, "").trim().toLowerCase());
    const out = [];

    function findCol(aliases) {
      return headers.findIndex(h => aliases.some(a => h.includes(a)));
    }
    const iFirst = findCol(["fornavn", "first", "الاسم الأول", "fname", "name"]);
    const iLast = findCol(["etternavn", "last", "العائلة", "lname", "surname"]);
    const iFnr = findCol(["fødsel", "fnr", "national id", "الرقم الوطني", "id"]);
    const iNat = findCol(["nasjonalitet", "nationality", "الجنسية", "statsborgerskap"]);
    const iPhone = findCol(["telefon", "mobil", "phone", "الهاتف", "tlf"]);
    const iEmail = findCol(["epost", "e-post", "email", "البريد"]);
    const iAddr = findCol(["adresse", "address", "العنوان"]);
    const iGroup = findCol(["gruppe", "group", "المجموعة"]);
    const iReg = findCol(["reg", "dato", "date", "التاريخ"]);

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(sep).map(c => c.replace(/^"|"$/g, "").trim());
      if (cols.every(c => !c)) continue;
      let firstName = iFirst >= 0 ? cols[iFirst] : cols[0] || "";
      let lastName = iLast >= 0 ? cols[iLast] : cols[1] || "";
      if (iLast < 0 && firstName.includes(" ")) {
        const parts = firstName.split(" ");
        firstName = parts[0];
        lastName = parts.slice(1).join(" ");
      }
      const fnr = (iFnr >= 0 ? cols[iFnr] : cols[2] || "").replace(/\D/g, "");
      if (!firstName && !fnr) continue;
      out.push({
        id: "m_" + Date.now() + "_" + i,
        firstName,
        lastName,
        fnr,
        nationality: iNat >= 0 ? cols[iNat] : "",
        phone: normalizeNorwayPhone(iPhone >= 0 ? cols[iPhone] : cols[3] || ""),
        email: iEmail >= 0 ? cols[iEmail] : cols[4] || "",
        address: iAddr >= 0 ? cols[iAddr] : cols[5] || "",
        group: (iGroup >= 0 && cols[iGroup]) ? cols[iGroup] : "all",
        status: "active",
        registeredAt: (iReg >= 0 && cols[iReg]) ? cols[iReg] : getHarstadTodayISO(),
        confirmedAfter15: false
      });
    }
    return out;
  }

  // Pure-browser XLSX reader (using DecompressionStream if available) or CSV/TSV
  async function importMembersSpreadsheet(file, onDone) {
    if (!file) return;
    const ext = file.name.split(".").pop().toLowerCase();
    if (ext === "csv" || ext === "tsv" || ext === "txt") {
      const text = await file.text();
      const rows = parseCsvText(text);
      onDone(rows);
      return;
    }
    // Lightweight SheetJS dynamic loader fallback for .xlsx / .xls files
    if (typeof window.XLSX === "undefined") {
      try {
        await new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
          s.onload = resolve;
          s.onerror = reject;
          document.head.appendChild(s);
        });
      } catch {
        const xlOff = {
          nb: "Kunne ikke laste Excel-leseren offline. Lagre Excel-filen som CSV (UTF-8) og prøv igjen.",
          en: "Could not load Excel reader offline. Save as CSV (UTF-8) and retry.",
          ar: "تعذّر تحميل قارئ ملفات Excel بدون إنترنت. احفظ الملف بصيغة CSV (UTF-8) وأعد المحاولة.",
          so: "Lama soo gelin karo akhriyaha Excel internet la'aan. U kaydi CSV (UTF-8) oo isku day mar kale.",
          tr: "Excel okuyucu çevrimdışı yüklenemedi. Dosyayı CSV (UTF-8) olarak kaydedip tekrar deneyin.",
          ku: "Xwendevanê Excel bêyî înternetê nehat barkirin. Wek CSV (UTF-8) tomar bike û dîsa biceribîne.",
          ur: "آف لائن Excel ریڈر لوڈ نہیں ہو سکا۔ فائل کو CSV (UTF-8) میں محفوظ کر کے دوبارہ کوشش کریں۔",
          fa: "بارگذاری خواننده Excel بدون اینترنت ممکن نشد. فایل را به صورت CSV (UTF-8) ذخیره و دوباره تلاش کنید.",
          ps: "بې له انټرنیټه د Excel لوستونکی پورته نه شو. فایل د CSV (UTF-8) په بڼه ثبت او بیا هڅه وکړئ."
        };
        alert(xlOff[getLang()] || xlOff.nb);
        return;
      }
    }
    try {
      const buf = await file.arrayBuffer();
      const wb = window.XLSX.read(buf, { type: "array" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const csv = window.XLSX.utils.sheet_to_csv(ws, { FS: ";" });
      onDone(parseCsvText(csv));
    } catch {
      const xlErr = {
        nb: "Feil ved lesing av Excel-fil. Kontroller formatet (.xlsx / .csv).",
        en: "Error reading Excel file. Please verify the format (.xlsx / .csv).",
        ar: "خطأ أثناء قراءة ملف Excel. يُرجى التأكد من الصيغة (.xlsx أو .csv).",
        so: "Khalad akhrinta faylka Excel. Hubi qaabka (.xlsx / .csv).",
        tr: "Excel dosyası okunurken hata oluştu. Formatı (.xlsx / .csv) kontrol edin.",
        ku: "Di xwendina pelê Excel de çewtî çêbû. Formatê (.xlsx / .csv) kontrol bike.",
        ur: "Excel فائل پڑھنے میں خرابی۔ براہِ کرم فارمیٹ (.xlsx / .csv) چیک کریں۔",
        fa: "خطا در خواندن فایل Excel. لطفاً فرمت (.xlsx یا .csv) را بررسی کنید.",
        ps: "د Excel فایل په لوستلو کې تېروتنه. مهرباني وکړئ بڼه (.xlsx یا .csv) وګورئ."
      };
      alert(xlErr[getLang()] || xlErr.nb);
    }
  }

  // =========================================================================
  // ADMIN AUTH & MODAL CONTROL (Bulletproof #admin-lock-btn + Ctrl+Shift+A)
  // =========================================================================
  function openModalById(id) {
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
      key: "adm-news", group: "tabs", icon: "📰",
      labels: { nb: "Nyheter & Aktiviteter", en: "News & Activities", ar: "الأخبار والأنشطة", ur: "خبریں اور سرگرمیاں", fa: "اخبار و فعالیت‌ها", ps: "خبرونه او فعالیتونه", so: "Wararka & Hawlaha", tr: "Haberler & Etkinlikler", ku: "Nûçe & Çalakî" }
    },
    {
      key: "adm-ticker", group: "tabs", icon: "📢",
      labels: { nb: "Nyhetsstripe", en: "News Ticker", ar: "شريط الأخبار المتحرك", ur: "نیوز ٹکر", fa: "نوار اخبار", ps: "د خبرونو پټۍ", so: "Xariijinta Wararka", tr: "Haber Bandı", ku: "Şerîta Nûçeyan" }
    },
    {
      key: "adm-dhikr", group: "tabs", icon: "✨",
      labels: { nb: "Dhikr & Påminnelser", en: "Dhikr & Reminders", ar: "الأذكار والتذكيرات", ur: "اذکار اور یاددہانی", fa: "اذکار و یادآوری‌ها", ps: "اذکار او یادونې", so: "Dikri & Xusuusin", tr: "Zikir & Hatırlatmalar", ku: "Zikir & Bîranîn" }
    },
    {
      key: "adm-quran", group: "tabs", icon: "📖",
      labels: { nb: "Koranskolen & Månedens Ridder", en: "Quran School & Knight of the Month", ar: "مدرسة القرآن الكريم وفارس الشهر", ur: "قرآن اسکول اور مہینے کا ستارہ", fa: "مکتب قرآن و شاگرد ممتاز ماه", ps: "د قرآن مدرسه او د میاشتې غوره زده‌کوونکی", so: "Dugsiga Quraanka", tr: "Kur'an Okulu & Ayın Öğrencisi", ku: "Dibistana Quranê" }
    },
    {
      key: "adm-gallery", group: "tabs", icon: "", iconImg: "images/icon-gallery.png",
      labels: { nb: "Bilde- & Videogalleri", en: "Photo & Video Gallery", ar: "معرض الصور والفيديو", ur: "تصاویر اور ویڈیو گیلری", fa: "گالری تصاویر و ویدیو", ps: "د انځورونو او ویډیو ګالري", so: "Sawirrada & Muuqaallada", tr: "Fotoğraf & Video Galerisi", ku: "Galeriya Wêne & Vîdyo" }
    },
    {
      key: "adm-greetings", group: "tabs", icon: "💐",
      labels: { nb: "Hilsener & kondolanser", en: "Greetings & Condolences", ar: "مناسبات اجتماعية (التهاني والتعازي)", ur: "مبارکباد اور تعزیت", fa: "مناسبت‌های اجتماعی (تبریک و تسلیت)", ps: "ټولنیز مناسبتونه (مبارکي او تسلیت)", so: "Hambalyo & Tacsi", tr: "Tebrikler & Taziye", ku: "Pîrozbahî & Sersaxî" }
    },
    {
      key: "adm-members", group: "tabs", icon: "👥",
      labels: { nb: "Medlemsregister", en: "Members Registry", ar: "سجل الأعضاء", ur: "ارکان رجسٹر", fa: "ثبت اعضای مرکز", ps: "د غړو راجستر", so: "Diiwaanka Xubnaha", tr: "Üye Kayıtları", ku: "Tomara Endaman" }
    },
    {
      key: "adm-sms", group: "tabs", icon: "📲",
      labels: { nb: "Masse-SMS", en: "Bulk SMS", ar: "رسائل SMS الجماعية", ur: "گروپ ایس ایم ایس", fa: "پیامک گروهی (SMS)", ps: "ډله‌ییز SMS", so: "Fariin-wadareedka SMS", tr: "Toplu SMS", ku: "SMS a Komî" }
    },
    {
      key: "adm-community", group: "tabs", icon: "🏛️",
      labels: { nb: "Fellesskap & Seksjoner", en: "Community & Sections", ar: "نبذة المجتمع وإظهار/إخفاء الأقسام", ur: "کمیونٹی اور سیکشنز", fa: "جامعه و بخش‌ها", ps: "ټولنه او برخې", so: "Bulshada & Qaybaha", tr: "Topluluk & Bölümler", ku: "Civak & Beş" }
    },
    {
      key: "adm-settings", group: "tabs", icon: "⚙️",
      labels: { nb: "Konstanter, Styre & Donasjoner", en: "Constants, Board & Donations", ar: "الثوابت ومجلس الإدارة وبيانات التبرع", ur: "ترتیبات، بورڈ اور عطیات", fa: "ثوابت، هیئت مدیره و کمک‌ها", ps: "ترتیبات، پلاوی او مرستې", so: "Goobta, Guddiga & Tabaruca", tr: "Sabitler, Yönetim & Bağış", ku: "Sabît, Deste & Bexş" }
    },
    {
      key: "tool-firebase", group: "tools", icon: "☁️",
      labels: { nb: "Manuell Firebase-synkronisering", en: "Manual Firebase Cloud Sync", ar: "مزامنة Firebase السحابية اليدوية", ur: "دستی Firebase ہم آہنگی", fa: "همگام‌سازی دستی Firebase", ps: "د Firebase لاسي همغږي", so: "Mideynta Firebase", tr: "Manuel Firebase Eşitleme", ku: "Hevdemkirina Firebase" }
    },
    {
      key: "adm-cms", group: "tabs", icon: "✍️",
      labels: { nb: "Universell innholds- & tekstredigerer", en: "Universal Site Content & Text Editor", ar: "المحرر الشامل لأقسام ونصوص الموقع", ur: "جامع مواد و متن ایڈیٹر", fa: "ویرایشگر جامع بخش‌ها و متن‌ها", ps: "د سایټ هر اړخیز ایډیټر", so: "Tafatiraha Guud ee Qoraallada", tr: "Evrensel Site İçerik & Metin Editörü", ku: "Edîtorê Giştî yê Malperê" }
    },
    {
      key: "adm-display", group: "tabs", icon: "👁️",
      labels: { nb: "Visning & innhold (skjul/vis alt)", en: "Display & Visibility Control (All Sections)", ar: "التحكم بإظهار وإخفاء جميع الأقسام والعناصر", ur: "نمائش اور کنٹرول (تمام حصے)", fa: "کنترل نمایش و مخفی‌سازی همه بخش‌ها", ps: "د ټولو برخو د ښودلو او پټولو کنټرول", so: "Xakamaynta Muuqaalka Qaybaha", tr: "Görünüm & Bölüm Kontrolü (Gizle/Göster)", ku: "Kontrola Nîşandan & Veşartinê" }
    },
    {
      key: "tool-export", group: "tools", icon: "💾",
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
    const superEm = String((window.NKS_FIREBASE && window.NKS_FIREBASE.SUPER_ADMIN_EMAIL) || "abedsh1977@gmail.com").toLowerCase();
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
      lnk.href = "css/admin-panel.css?v=11.82";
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
          : loadScript("js/firebase-cloud-ext.js?v=11.82")
      );
    };
    // Load cloud storage extension in parallel WITHOUT blocking Admin Panel paint!
    loadCloudExt().catch(() => {});
    _adminPanelLoadPromise = loadScript("js/admin-panel.js?v=11.82").then((okPanel) => {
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
      activeSec.innerHTML = `<div style="text-align:center;padding:34px 16px;font-weight:700;color:var(--andalus-deep);">${escapeHtml(loadTxt)}</div>`;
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
    clearAdminDomPanels, closeModalById, enforceAdminPermissions, escapeHtml, isolateLtrTokens, isolateLtrHtml, formatTranslateWarning,
    getAdminUsers, getCurrentAdminSession, getHarstadTodayISO, getLang, hashUserPassword, hasPermission,
    hydrateCommunityToolsDefaults, importMembersSpreadsheet, isLoggedIn, DEFAULT_BOARD_COMMITTEES, getBoardCommitteeByKey, isDeputyBoardMember, isGenericBoardPlaceholderName, isRtlCode, isSafeHttpsUrl,
    isSuperAdmin, logAdminAction, mergeVisibility, normalizeNorwayPhone, openModalById, parseNorwegianFnr,
    pickLang, resetTranslateReport, safeMediaUrl, sanitizeCsvCell, saveStore, setAdminUsers,
    syncNewsPhotoToGallery, tAdm, tMain, wasRegisteredBefore15, watermarkImgHtml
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
        if (hasPermission("adm-news")) captureNewsDraftFromDom();
        document.querySelectorAll("#admin-tabs .admin-tab-btn").forEach(b => b.classList.toggle("active", b === tabBtn));
        document.querySelectorAll(".admin-panel-section").forEach(sec => sec.classList.toggle("active", sec.id === target));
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
        const SUPER_EMAIL = (window.NKS_FIREBASE && window.NKS_FIREBASE.SUPER_ADMIN_EMAIL) || "abedsh1977@gmail.com";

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
              const isFbSuper = claims.superAdmin === true || signedEmail === SUPER_EMAIL;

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

        // 1. Legacy Fallback: Local Super-Admin "admin"
        const pHash = hashUserPassword(p);
        if (lowerU === "admin" && (pHash === "f39b0f586a4c137bbed97003a64089735c6ecd0c71a14e907a55bd07094227d1" || pHash === "82448ec041c93d165cd4f01933d3ff9af96863bcf9370537f2d80df55c0e7cfc")) {
          resetFailedLoginAttempts();
          sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
          touchAdminSessionActivity();
          sessionStorage.setItem(ADMIN_USER_SESSION_KEY, JSON.stringify({
            username: "admin",
            displayName: "admin",
            isSuperAdmin: true,
            firebaseAuth: false,
            permissions: [...ALL_DELEGATABLE_KEYS, "adm-display", "adm-users"]
          }));
          clearAdminDomPanels();
          closeModalById("modal-admin-login");
          renderAdminPanel();
          openModalById("modal-admin-panel");
          return;
        }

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
  setInterval(() => { pullFuelFromFirestore(); }, 5 * 60 * 1000);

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

  function pullFuelFromFirestore() {
    const url = `https://firestore.googleapis.com/v1/projects/${NKS_FUEL_PROJECT_ID}/databases/(default)/documents/nks_fuel?pageSize=20`;
    return fetch(url, { headers: { Accept: "application/json" }, cache: "no-store" })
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
      .catch(() => false);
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
})();
