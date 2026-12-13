// بيانات تطبيق كن مع الله - الإصدار الكامل المتجاوب (مُعدّل ومُؤمّن)
const WORLD_CITIES = [
  // السعودية
  { name: "مكة المكرمة", country: "السعودية", lat: 21.4225, lng: 39.8262, method: 4 },
  { name: "المدينة المنورة", country: "السعودية", lat: 24.4672, lng: 39.6111, method: 4 },
  { name: "جدة", country: "السعودية", lat: 21.5433, lng: 39.1728, method: 4 },
  { name: "الرياض", country: "السعودية", lat: 24.7136, lng: 46.6753, method: 4 },
  { name: "الدمام", country: "السعودية", lat: 26.4207, lng: 50.0888, method: 4 },
  { name: "الطائف", country: "السعودية", lat: 21.2841, lng: 40.4248, method: 4 },
  { name: "أبها", country: "السعودية", lat: 18.2164, lng: 42.5053, method: 4 },
  { name: "تبوك", country: "السعودية", lat: 28.3835, lng: 36.5662, method: 4 },
  // مصر
  { name: "القاهرة", country: "مصر", lat: 30.0444, lng: 31.2357, method: 5 },
  { name: "الإسكندرية", country: "مصر", lat: 31.2001, lng: 29.9187, method: 5 },
  { name: "الجيزة", country: "مصر", lat: 30.0131, lng: 31.2089, method: 5 },
  { name: "المنصورة", country: "مصر", lat: 31.0409, lng: 31.3785, method: 5 },
  { name: "أسوان", country: "مصر", lat: 24.0889, lng: 32.8998, method: 5 },
  // الإمارات
  { name: "دبي", country: "الإمارات", lat: 25.2048, lng: 55.2708, method: 16 },
  { name: "أبوظبي", country: "الإمارات", lat: 24.4539, lng: 54.3773, method: 16 },
  { name: "الشارقة", country: "الإمارات", lat: 25.3463, lng: 55.4209, method: 16 },
  // الكويت وقطر والبحرين وعمان
  { name: "مدينة الكويت", country: "الكويت", lat: 29.3759, lng: 47.9774, method: 9 },
  { name: "الدوحة", country: "قطر", lat: 25.2854, lng: 51.5310, method: 10 },
  { name: "المنامة", country: "البحرين", lat: 26.2285, lng: 50.5860, method: 8 },
  { name: "مسقط", country: "عُمان", lat: 23.5880, lng: 58.3829, method: 8 },
  // بلاد الشام والعراق واليمن
  { name: "القدس", country: "فلسطين", lat: 31.7683, lng: 35.2137, method: 3 },
  { name: "غزة", country: "فلسطين", lat: 31.5017, lng: 34.4668, method: 3 },
  { name: "عمّان", country: "الأردن", lat: 31.9454, lng: 35.9284, method: 3 },
  { name: "دمشق", country: "سوريا", lat: 33.5138, lng: 36.2765, method: 3 },
  { name: "بيروت", country: "لبنان", lat: 33.8938, lng: 35.5018, method: 3 },
  { name: "بغداد", country: "العراق", lat: 33.3152, lng: 44.3661, method: 3 },
  { name: "أربيل", country: "العراق", lat: 36.1901, lng: 44.0091, method: 3 },
  { name: "صنعاء", country: "اليمن", lat: 15.3694, lng: 44.1910, method: 4 },
  // المغرب العربي والسودان
  { name: "الرباط", country: "المغرب", lat: 34.0209, lng: -6.8416, method: 21 },
  { name: "الدار البيضاء", country: "المغرب", lat: 33.5731, lng: -7.5898, method: 21 },
  { name: "الجزائر", country: "الجزائر", lat: 36.7538, lng: 3.0588, method: 19 },
  { name: "تونس", country: "تونس", lat: 36.8065, lng: 10.1815, method: 18 },
  { name: "طرابلس", country: "ليبيا", lat: 32.8872, lng: 13.1913, method: 5 },
  { name: "الخرطوم", country: "السودان", lat: 15.5007, lng: 32.5599, method: 5 },
  { name: "نواكشوط", country: "موريتانيا", lat: 18.0735, lng: -15.9582, method: 3 },
  // دول إسلامية وعالمية
  { name: "إسطنبول", country: "تركيا", lat: 41.0082, lng: 28.9784, method: 13 },
  { name: "أنقرة", country: "تركيا", lat: 39.9334, lng: 32.8597, method: 13 },
  { name: "كوالالمبور", country: "ماليزيا", lat: 3.1390, lng: 101.6869, method: 17 },
  { name: "جاكرتا", country: "إندونيسيا", lat: -6.2088, lng: 106.8456, method: 20 },
  { name: "إسلام آباد", country: "باكستان", lat: 33.6844, lng: 73.0479, method: 1 },
  { name: "كراتشي", country: "باكستان", lat: 24.8607, lng: 67.0011, method: 1 },
  { name: "دكا", country: "بنغلاديش", lat: 23.8103, lng: 90.4125, method: 1 },
  { name: "لندن", country: "المملكة المتحدة", lat: 51.5074, lng: -0.1278, method: 2 },
  { name: "باريس", country: "فرنسا", lat: 48.8566, lng: 2.3522, method: 12 },
  { name: "برلين", country: "ألمانيا", lat: 52.5200, lng: 13.4050, method: 3 },
  { name: "مدريد", country: "إسبانيا", lat: 40.4168, lng: -3.7038, method: 3 },
  { name: "روما", country: "إيطاليا", lat: 41.9028, lng: 12.4964, method: 3 },
  { name: "نيويورك", country: "الولايات المتحدة", lat: 40.7128, lng: -74.0060, method: 2 },
  { name: "لوس أنجلوس", country: "الولايات المتحدة", lat: 34.0522, lng: -118.2437, method: 2 },
  { name: "تورونتو", country: "كندا", lat: 43.6532, lng: -79.3832, method: 2 },
  { name: "سيدني", country: "أستراليا", lat: -33.8688, lng: 151.2093, method: 3 },
  { name: "طوكيو", country: "اليابان", lat: 35.6762, lng: 139.6503, method: 3 }
];

const SURAHS_DATA = [
  { n: 1, name: "الفاتحة", type: "مكية", ayahs: 7 }, { n: 2, name: "البقرة", type: "مدنية", ayahs: 286 },
  { n: 3, name: "آل عمران", type: "مدنية", ayahs: 200 }, { n: 4, name: "النساء", type: "مدنية", ayahs: 176 },
  { n: 5, name: "المائدة", type: "مدنية", ayahs: 120 }, { n: 6, name: "الأنعام", type: "مكية", ayahs: 165 },
  { n: 7, name: "الأعراف", type: "مكية", ayahs: 206 }, { n: 8, name: "الأنفال", type: "مدنية", ayahs: 75 },
  { n: 9, name: "التوبة", type: "مدنية", ayahs: 129 }, { n: 10, name: "يونس", type: "مكية", ayahs: 109 },
  { n: 11, name: "هود", type: "مكية", ayahs: 123 }, { n: 12, name: "يوسف", type: "مكية", ayahs: 111 },
  { n: 13, name: "الرعد", type: "مدنية", ayahs: 43 }, { n: 14, name: "إبراهيم", type: "مكية", ayahs: 52 },
  { n: 15, name: "الحجر", type: "مكية", ayahs: 99 }, { n: 16, name: "النحل", type: "مكية", ayahs: 128 },
  { n: 17, name: "الإسراء", type: "مكية", ayahs: 111 }, { n: 18, name: "الكهف", type: "مكية", ayahs: 110 },
  { n: 19, name: "مريم", type: "مكية", ayahs: 98 }, { n: 20, name: "طه", type: "مكية", ayahs: 135 },
  { n: 21, name: "الأنبياء", type: "مكية", ayahs: 112 }, { n: 22, name: "الحج", type: "مدنية", ayahs: 78 },
  { n: 23, name: "المؤمنون", type: "مكية", ayahs: 118 }, { n: 24, name: "النور", type: "مدنية", ayahs: 64 },
  { n: 25, name: "الفرقان", type: "مكية", ayahs: 77 }, { n: 26, name: "الشعراء", type: "مكية", ayahs: 227 },
  { n: 27, name: "النمل", type: "مكية", ayahs: 93 }, { n: 28, name: "القصص", type: "مكية", ayahs: 88 },
  { n: 29, name: "العنكبوت", type: "مكية", ayahs: 69 }, { n: 30, name: "الروم", type: "مكية", ayahs: 60 },
  { n: 31, name: "لقمان", type: "مكية", ayahs: 34 }, { n: 32, name: "السجدة", type: "مكية", ayahs: 30 },
  { n: 33, name: "الأحزاب", type: "مدنية", ayahs: 73 }, { n: 34, name: "سبأ", type: "مكية", ayahs: 54 },
  { n: 35, name: "فاطر", type: "مكية", ayahs: 45 }, { n: 36, name: "يس", type: "مكية", ayahs: 83 },
  { n: 37, name: "الصافات", type: "مكية", ayahs: 182 }, { n: 38, name: "ص", type: "مكية", ayahs: 88 },
  { n: 39, name: "الزمر", type: "مكية", ayahs: 75 }, { n: 40, name: "غافر", type: "مكية", ayahs: 85 },
  { n: 41, name: "فصلت", type: "مكية", ayahs: 54 }, { n: 42, name: "الشورى", type: "مكية", ayahs: 53 },
  { n: 43, name: "الزخرف", type: "مكية", ayahs: 89 }, { n: 44, name: "الدخان", type: "مكية", ayahs: 59 },
  { n: 45, name: "الجاثية", type: "مكية", ayahs: 37 }, { n: 46, name: "الأحقاف", type: "مكية", ayahs: 35 },
  { n: 47, name: "محمد", type: "مدنية", ayahs: 38 }, { n: 48, name: "الفتح", type: "مدنية", ayahs: 29 },
  { n: 49, name: "الحجرات", type: "مدنية", ayahs: 18 }, { n: 50, name: "ق", type: "مكية", ayahs: 45 },
  { n: 51, name: "الذاريات", type: "مكية", ayahs: 60 }, { n: 52, name: "الطور", type: "مكية", ayahs: 49 },
  { n: 53, name: "النجم", type: "مكية", ayahs: 62 }, { n: 54, name: "القمر", type: "مكية", ayahs: 55 },
  { n: 55, name: "الرحمن", type: "مدنية", ayahs: 78 }, { n: 56, name: "الواقعة", type: "مكية", ayahs: 96 },
  { n: 57, name: "الحديد", type: "مدنية", ayahs: 29 }, { n: 58, name: "المجادلة", type: "مدنية", ayahs: 22 },
  { n: 59, name: "الحشر", type: "مدنية", ayahs: 24 }, { n: 60, name: "الممتحنة", type: "مدنية", ayahs: 13 },
  { n: 61, name: "الصف", type: "مدنية", ayahs: 14 }, { n: 62, name: "الجمعة", type: "مدنية", ayahs: 11 },
  { n: 63, name: "المنافقون", type: "مدنية", ayahs: 11 }, { n: 64, name: "التغابن", type: "مدنية", ayahs: 18 },
  { n: 65, name: "الطلاق", type: "مدنية", ayahs: 12 }, { n: 66, name: "التحريم", type: "مدنية", ayahs: 12 },
  { n: 67, name: "الملك", type: "مكية", ayahs: 30 }, { n: 68, name: "القلم", type: "مكية", ayahs: 52 },
  { n: 69, name: "الحاقة", type: "مكية", ayahs: 52 }, { n: 70, name: "المعارج", type: "مكية", ayahs: 44 },
  { n: 71, name: "نوح", type: "مكية", ayahs: 28 }, { n: 72, name: "الجن", type: "مكية", ayahs: 28 },
  { n: 73, name: "المزمل", type: "مكية", ayahs: 20 }, { n: 74, name: "المدثر", type: "مكية", ayahs: 56 },
  { n: 75, name: "القيامة", type: "مكية", ayahs: 40 }, { n: 76, name: "الإنسان", type: "مدنية", ayahs: 31 },
  { n: 77, name: "المرسلات", type: "مكية", ayahs: 50 }, { n: 78, name: "النبأ", type: "مكية", ayahs: 40 },
  { n: 79, name: "النازعات", type: "مكية", ayahs: 46 }, { n: 80, name: "عبس", type: "مكية", ayahs: 42 },
  { n: 81, name: "التكوير", type: "مكية", ayahs: 29 }, { n: 82, name: "الانفطار", type: "مكية", ayahs: 19 },
  { n: 83, name: "المطففين", type: "مكية", ayahs: 36 }, { n: 84, name: "الانشقاق", type: "مكية", ayahs: 25 },
  { n: 85, name: "البروج", type: "مكية", ayahs: 22 }, { n: 86, name: "الطارق", type: "مكية", ayahs: 17 },
  { n: 87, name: "الأعلى", type: "مكية", ayahs: 19 }, { n: 88, name: "الغاشية", type: "مكية", ayahs: 26 },
  { n: 89, name: "الفجر", type: "مكية", ayahs: 30 }, { n: 90, name: "البلد", type: "مكية", ayahs: 20 },
  { n: 91, name: "الشمس", type: "مكية", ayahs: 15 }, { n: 92, name: "الليل", type: "مكية", ayahs: 21 },
  { n: 93, name: "الضحى", type: "مكية", ayahs: 11 }, { n: 94, name: "الشرح", type: "مكية", ayahs: 8 },
  { n: 95, name: "التين", type: "مكية", ayahs: 8 }, { n: 96, name: "العلق", type: "مكية", ayahs: 19 },
  { n: 97, name: "القدر", type: "مكية", ayahs: 5 }, { n: 98, name: "البينة", type: "مدنية", ayahs: 8 },
  { n: 99, name: "الزلزلة", type: "مدنية", ayahs: 8 }, { n: 100, name: "العاديات", type: "مكية", ayahs: 11 },
  { n: 101, name: "القارعة", type: "مكية", ayahs: 11 }, { n: 102, name: "التكاثر", type: "مكية", ayahs: 8 },
  { n: 103, name: "العصر", type: "مكية", ayahs: 3 }, { n: 104, name: "الهمزة", type: "مكية", ayahs: 9 },
  { n: 105, name: "الفيل", type: "مكية", ayahs: 5 }, { n: 106, name: "قريش", type: "مكية", ayahs: 4 },
  { n: 107, name: "الماعون", type: "مكية", ayahs: 7 }, { n: 108, name: "الكوثر", type: "مكية", ayahs: 3 },
  { n: 109, name: "الكافرون", type: "مكية", ayahs: 6 }, { n: 110, name: "النصر", type: "مدنية", ayahs: 3 },
  { n: 111, name: "المسد", type: "مكية", ayahs: 5 }, { n: 112, name: "الإخلاص", type: "مكية", ayahs: 4 },
  { n: 113, name: "الفلق", type: "مكية", ayahs: 5 }, { n: 114, name: "الناس", type: "مكية", ayahs: 6 }
];

const ADHKAR_DATA = {
  morning: [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, note: "من قالها حين يصبح أُجير من الجن حتى يمسي" },
    { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", count: 1, note: "ذكر الصباح المأثور" },
    { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", count: 1, note: "سيد الاستغفار" },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", count: 3, note: "يقال ثلاث مرات" },
    { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3, note: "لم يضره شيء بإذن الله" },
    { text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.", count: 3, note: "كان حقاً على الله أن يرضيه يوم القيامة" },
    { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: 7, note: "كفاه الله ما أهمه" }
  ],
  evening: [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, note: "من قالها حين يمسي أُجير من الجن حتى يصبح" },
    { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", count: 1, note: "ذكر المساء المأثور" },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3, note: "حفظ من كل شر في الليل" },
    { text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", count: 4, note: "من قالها أربعاً أعتقه الله من النار" }
  ],
  sleep: [
    { text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", count: 1, note: "دعاء النوم" },
    { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: 3, note: "يقال ثلاث مرات عند وضع اليد اليمنى تحت الخد" },
    { text: "سُبْحَانَ اللَّهِ (33) ، وَالْحَمْدُ لِلَّهِ (33) ، وَاللَّهُ أَكْبَرُ (34).", count: 1, note: "خير من خادم" }
  ],
  prayer: [
    { text: "أَسْتَغْفِرُ اللَّهَ (ثلاثاً) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", count: 1, note: "بعد السلام من الصلاة المفروضة" },
    { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ.", count: 1, note: "أذكار بعد الصلاة" },
    { text: "قراءة آية الكرسي: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...", count: 1, note: "لم يمنعه من دخول الجنة إلا أن يموت" }
  ],
  ruqyah: [
    { text: "قراءة سورة الفاتحة سبع مرات.", count: 7, note: "أم الكتاب والشفاء بإذن الله" },
    { text: "أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا.", count: 3, note: "دعاء الرقية النبوية" },
    { text: "بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ.", count: 3, note: "رقية جبريل عليه السلام للنبي ﷺ" }
  ]
};

const TASBIH_PHRASES = [
  "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
  "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ",
  "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
  "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
  "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ",
  "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ"
];

let prayerTimings = {
  Fajr: "05:14",
  Sunrise: "06:34",
  Dhuhr: "12:18",
  Asr: "15:32",
  Maghrib: "18:01",
  Isha: "19:31"
};

let currentSurah = 1;
let tasbihTotal = parseInt(localStorage.getItem('kun_tasbih') || '0', 10);
let currentTasbihText = TASBIH_PHRASES[0];

// التنقل بين الأقسام الأربعة
function switchPage(pageId, el) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === pageId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// الوضع الليلي
function toggleTheme() {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('kun_theme', isDark ? 'light' : 'dark');
}

// إدارة القوائم المخصصة الاحترافية
function toggleProDropdown(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const wasOpen = el.classList.contains('open');
  document.querySelectorAll('.pro-dropdown').forEach(d => d.classList.remove('open'));
  if (!wasOpen) {
    el.classList.add('open');
    const searchInput = el.querySelector('input');
    if (searchInput) setTimeout(() => searchInput.focus(), 50);
  }
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.pro-dropdown')) {
    document.querySelectorAll('.pro-dropdown').forEach(d => d.classList.remove('open'));
  }
});

// بناء قائمة دول ومدن العالم
function renderCityOptions(filter = '') {
  const list = document.getElementById('city-options-list');
  if (!list) return;
  const q = filter.trim().toLowerCase();
  const filtered = WORLD_CITIES.filter(c =>
    c.name.includes(q) || c.country.includes(q)
  );
  list.innerHTML = filtered.map((c) => `
    <div class="pro-option" onclick="selectCity('${c.name}', '${c.country}', ${c.lat}, ${c.lng}, ${c.method})">
      <span>${c.name} <small style="opacity:0.65;">(${c.country})</small></span>
      <span style="color:var(--accent-gold); font-size:0.8rem;">اختيار</span>
    </div>
  `).join('') || '<div class="pro-option" style="opacity:0.6;">لا توجد نتائج مطابقة</div>';
}

function filterCityDropdown(val) {
  renderCityOptions(val);
}

async function selectCity(name, country, lat, lng, method) {
  const cityLabel = document.getElementById('selected-city-label');
  if (cityLabel) cityLabel.textContent = `${name} - ${country}`;

  const cityDropdown = document.getElementById('city-dropdown');
  if (cityDropdown) cityDropdown.classList.remove('open');

  localStorage.setItem('kun_city', JSON.stringify({ name, country, lat, lng, method }));
  await fetchPrayerTimes(lat, lng, method);
}

async function detectUserGPS() {
  const label = document.getElementById('selected-city-label');
  if (!navigator.geolocation) {
    alert('متصفحك لا يدعم تحديد الموقع التلقائي.');
    return;
  }
  if (label) label.textContent = 'جاري تحديد موقعك...';
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const { latitude, longitude } = pos.coords;
    if (label) label.textContent = 'موقعي الحالي (GPS)';
    await fetchPrayerTimes(latitude, longitude, 4);
  }, () => {
    if (label) label.textContent = 'جدة - السعودية';
    alert('تعذر الوصول للموقع الجغرافي، تم عرض مواقيت جدة.');
  });
}

async function fetchPrayerTimes(lat, lng, method = 4) {
  try {
    const timestamp = Math.floor(Date.now() / 1000);
    const res = await fetch(`https://api.aladhan.com/v1/timings/${timestamp}?latitude=${lat}&longitude=${lng}&method=${method}`);
    const data = await res.json();
    if (data && data.data) {
      const t = data.data.timings;
      prayerTimings = {
        Fajr: t.Fajr.split(' ')[0],
        Sunrise: t.Sunrise.split(' ')[0],
        Dhuhr: t.Dhuhr.split(' ')[0],
        Asr: t.Asr.split(' ')[0],
        Maghrib: t.Maghrib.split(' ')[0],
        Isha: t.Isha.split(' ')[0]
      };
      const hijri = data.data.date.hijri;
      const hijriBadge = document.getElementById('hijri-date-badge');
      if (hijriBadge) {
        hijriBadge.textContent = `${hijri.day} ${hijri.month.ar} ${hijri.year} هـ`;
      }
      renderPrayerCards();
    }
  } catch (e) {
    renderPrayerCards();
  }
}

function format12Hour(time24) {
  const [hStr, mStr] = time24.split(':');
  let h = parseInt(hStr, 10);
  const suffix = h >= 12 ? 'م' : 'ص';
  h = h % 12 || 12;
  return `${String(h).padStart(2, '0')}:${mStr} ${suffix}`;
}

function renderPrayerCards() {
  const names = [
    { key: 'Fajr', label: 'الفجر' },
    { key: 'Sunrise', label: 'الشروق' },
    { key: 'Dhuhr', label: 'الظهر' },
    { key: 'Asr', label: 'العصر' },
    { key: 'Maghrib', label: 'المغرب' },
    { key: 'Isha', label: 'العشاء' }
  ];
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  let nextPrayer = null;

  for (const p of names) {
    const [h, m] = prayerTimings[p.key].split(':').map(Number);
    if (h * 60 + m > nowMins) {
      nextPrayer = p;
      break;
    }
  }
  if (!nextPrayer) nextPrayer = names[0];

  const nextNameEl = document.getElementById('next-prayer-name');
  if (nextNameEl) nextNameEl.textContent = nextPrayer.label;

  const grid = document.getElementById('prayer-times-grid');
  if (grid) {
    grid.innerHTML = names.map(p => `
      <div class="prayer-item ${p.key === nextPrayer.key ? 'active-prayer' : ''}">
        <div class="p-name">${p.label}</div>
        <div class="p-time">${format12Hour(prayerTimings[p.key])}</div>
      </div>
    `).join('');
  }
}

function updateCountdown() {
  const names = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const now = new Date();
  const nowSecs = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  let targetSecs = null;

  for (const key of names) {
    const [h, m] = prayerTimings[key].split(':').map(Number);
    const pSecs = h * 3600 + m * 60;
    if (pSecs > nowSecs) {
      targetSecs = pSecs;
      break;
    }
  }
  if (targetSecs === null) {
    const [h, m] = prayerTimings.Fajr.split(':').map(Number);
    targetSecs = (24 * 3600) + h * 3600 + m * 60;
  }

  const diff = Math.max(0, targetSecs - nowSecs);
  const hh = String(Math.floor(diff / 3600)).padStart(2, '0');
  const mm = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
  const ss = String(diff % 60).padStart(2, '0');
  const timerEl = document.getElementById('countdown-timer');
  if (timerEl) timerEl.textContent = `${hh}:${mm}:${ss}`;
}

// المصحف الشريف (تم إصلاح الخطأ وتأمين جميع العناصر)
function renderSurahOptions(filter = '') {
  const list = document.getElementById('surah-options-list');
  if (!list) return;
  const q = filter.trim();
  const filtered = SURAHS_DATA.filter(s => s.name.includes(q) || String(s.n) === q);
  list.innerHTML = filtered.map(s => `
    <div class="pro-option ${s.n === currentSurah ? 'selected' : ''}" onclick="loadSurah(${s.n})">
      <span>${s.n}. سورة ${s.name}</span>
      <small style="opacity:0.65;">${s.type} • ${s.ayahs} آية</small>
    </div>
  `).join('');
}

function filterSurahDropdown(val) {
  renderSurahOptions(val);
}

async function loadSurah(num) {
  currentSurah = num;
  const surahInfo = SURAHS_DATA.find(s => s.n === num) || SURAHS_DATA[0];

  const surahLabel = document.getElementById('selected-surah-label');
  if (surahLabel) {
    surahLabel.textContent = `${surahInfo.n}. سورة ${surahInfo.name}`;
  }

  const surahDropdown = document.getElementById('surah-dropdown');
  if (surahDropdown) {
    surahDropdown.classList.remove('open');
  }

  renderSurahOptions();

  const audio = document.getElementById('quran-audio');
  if (audio) {
    const padded = String(num).padStart(3, '0');
    audio.src = `https://server8.mp3quran.net/afs/${padded}.mp3`;
  }

  const container = document.getElementById('quran-ayahs-container');
  if (!container) return;
  container.innerHTML = '<div style="text-align:center; padding:40px; color:var(--text-muted);">جاري تحميل الآيات الكريمة...</div>';

  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}/quran-uthmani`);
    const data = await res.json();
    if (data && data.data && data.data.ayahs) {
      const bismillah = (num !== 1 && num !== 9) ? '<div class="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>' : '';
      const ayahsHtml = data.data.ayahs.map(a => {
        let txt = a.text;
        if (num !== 1 && a.numberInSurah === 1 && txt.startsWith('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ')) {
          txt = txt.replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', '').trim();
        }
        return `${txt} <span class="ayah-num">${a.numberInSurah}</span>`;
      }).join(' ');
      container.innerHTML = `${bismillah}<div>${ayahsHtml}</div>`;
    }
  } catch (e) {
    container.innerHTML = '<div style="text-align:center; padding:30px; color:#b91c1c;">تعذر تحميل السورة، يرجى التحقق من الاتصال بالإنترنت.</div>';
  }
}

// متابعة الورد اليومي
function saveWirdBookmark() {
  const surahInfo = SURAHS_DATA.find(s => s.n === currentSurah) || SURAHS_DATA[0];
  const pct = Math.min(100, Math.round((currentSurah / 114) * 100));
  const wirdData = { surahNum: currentSurah, surahName: surahInfo.name, pct };
  localStorage.setItem('kun_wird', JSON.stringify(wirdData));
  updateWirdUI();
  alert(`تم حفظ علامة التوقف عند سورة ${surahInfo.name} بنجاح.`);
}

function updateWirdUI() {
  const saved = JSON.parse(localStorage.getItem('kun_wird') || '{"surahNum":1,"surahName":"الفاتحة","pct":1}');
  const nameEl = document.getElementById('wird-surah-name');
  const barEl = document.getElementById('wird-progress-bar');
  const pctEl = document.getElementById('wird-percent');
  if (nameEl) nameEl.textContent = `سورة ${saved.surahName}`;
  if (barEl) barEl.style.width = `${saved.pct}%`;
  if (pctEl) pctEl.textContent = `${saved.pct}%`;
}

function resumeWird() {
  const saved = JSON.parse(localStorage.getItem('kun_wird') || '{"surahNum":1}');
  switchPage('quran');
  loadSurah(saved.surahNum || 1);
}

// الأذكار
function renderAdhkar(cat, tabBtn) {
  if (tabBtn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    tabBtn.classList.add('active');
  }
  const container = document.getElementById('adhkar-list-container');
  if (!container) return;
  const items = ADHKAR_DATA[cat] || ADHKAR_DATA.morning;
  container.innerHTML = items.map((item, i) => `
    <div class="dhikr-card" id="dhikr-${cat}-${i}" onclick="decrementDhikr('${cat}', ${i})">
      <div class="dhikr-text">${item.text}</div>
      <div class="dhikr-footer">
        <span style="font-size:0.85rem; color:var(--text-muted);">${item.note}</span>
        <span class="dhikr-counter" id="dhikr-cnt-${cat}-${i}" data-rem="${item.count}">${item.count}</span>
      </div>
    </div>
  `).join('');
}

function decrementDhikr(cat, idx) {
  const badge = document.getElementById(`dhikr-cnt-${cat}-${idx}`);
  const card = document.getElementById(`dhikr-${cat}-${idx}`);
  if (!badge || !card) return;
  let rem = parseInt(badge.dataset.rem, 10);
  if (rem > 0) {
    rem--;
    badge.dataset.rem = rem;
    badge.textContent = rem === 0 ? '✓' : rem;
    if (rem === 0) card.classList.add('done');
  }
}

// المسبحة الإلكترونية
function renderTasbihOptions() {
  const list = document.getElementById('tasbih-options-list');
  if (!list) return;
  list.innerHTML = TASBIH_PHRASES.map(p => `
    <div class="pro-option ${p === currentTasbihText ? 'selected' : ''}" onclick="selectTasbihPhrase('${p}')">
      <span>${p}</span>
    </div>
  `).join('');
}

function selectTasbihPhrase(phrase) {
  currentTasbihText = phrase;
  const labelEl = document.getElementById('selected-tasbih-label');
  const displayEl = document.getElementById('tasbih-phrase-display');
  const dropdownEl = document.getElementById('tasbih-dropdown');

  if (labelEl) labelEl.textContent = phrase;
  if (displayEl) displayEl.textContent = phrase;
  if (dropdownEl) dropdownEl.classList.remove('open');

  renderTasbihOptions();
}

function incrementTasbih() {
  tasbihTotal++;
  localStorage.setItem('kun_tasbih', tasbihTotal);
  const countEl = document.getElementById('tasbih-count');
  const ring = document.getElementById('tasbih-ring-btn');
  if (countEl) countEl.textContent = tasbihTotal;
  if (ring) {
    ring.classList.remove('ripple');
    void ring.offsetWidth;
    ring.classList.add('ripple');
  }
}

function resetTasbih() {
  tasbihTotal = 0;
  localStorage.setItem('kun_tasbih', '0');
  const countEl = document.getElementById('tasbih-count');
  if (countEl) countEl.textContent = '0';
}

// التهيئة عند فتح الصفحة
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('kun_theme');
  if (savedTheme) document.body.setAttribute('data-theme', savedTheme);

  renderCityOptions();
  renderSurahOptions();
  renderTasbihOptions();
  renderAdhkar('morning');
  updateWirdUI();

  const countEl = document.getElementById('tasbih-count');
  if (countEl) countEl.textContent = tasbihTotal;

  const savedCity = JSON.parse(localStorage.getItem('kun_city') || 'null');
  const cityLabel = document.getElementById('selected-city-label');
  if (savedCity) {
    if (cityLabel) cityLabel.textContent = `${savedCity.name} - ${savedCity.country}`;
    fetchPrayerTimes(savedCity.lat, savedCity.lng, savedCity.method);
  } else {
    fetchPrayerTimes(21.5433, 39.1728, 4);
  }

  loadSurah(1);
  setInterval(updateCountdown, 1000);
});
