// app-modules.js - تطبيق كن مع الله
(function () {
  'use strict';

  // قاعدة بيانات دول ومدن العالم (الدولة + المدن الرئيسية + الإحداثيات)
  const WORLD_CITIES = [
    // السعودية
    { country: "السعودية", city: "جدة", lat: 21.4858, lng: 39.1925 },
    { country: "السعودية", city: "مكة المكرمة", lat: 21.3891, lng: 39.8579 },
    { country: "السعودية", city: "المدينة المنورة", lat: 24.5247, lng: 39.5692 },
    { country: "السعودية", city: "الرياض", lat: 24.7136, lng: 46.6753 },
    { country: "السعودية", city: "الدمام", lat: 26.4207, lng: 50.0888 },
    { country: "السعودية", city: "الطائف", lat: 21.4373, lng: 40.5127 },
    { country: "السعودية", city: "أبها", lat: 18.2164, lng: 42.5053 },
    { country: "السعودية", city: "تبوك", lat: 28.3835, lng: 36.5662 },
    { country: "السعودية", city: "القصيم", lat: 26.3260, lng: 43.9750 },
    // مصر
    { country: "مصر", city: "القاهرة", lat: 30.0444, lng: 31.2357 },
    { country: "مصر", city: "الإسكندرية", lat: 31.2001, lng: 29.9187 },
    { country: "مصر", city: "الجيزة", lat: 30.0131, lng: 31.2089 },
    { country: "مصر", city: "المنصورة", lat: 31.0409, lng: 31.3785 },
    { country: "مصر", city: "طنطا", lat: 30.7865, lng: 31.0004 },
    { country: "مصر", city: "أسيوط", lat: 27.1783, lng: 31.1859 },
    { country: "مصر", city: "أسوان", lat: 24.0889, lng: 32.8998 },
    { country: "مصر", city: "الأقصر", lat: 25.6872, lng: 32.6396 },
    { country: "مصر", city: "بورسعيد", lat: 31.2653, lng: 32.3019 },
    { country: "مصر", city: "السويس", lat: 29.9668, lng: 32.5498 },
    // الإمارات
    { country: "الإمارات", city: "دبي", lat: 25.2048, lng: 55.2708 },
    { country: "الإمارات", city: "أبوظبي", lat: 24.4539, lng: 54.3773 },
    { country: "الإمارات", city: "الشارقة", lat: 25.3463, lng: 55.4209 },
    { country: "الإمارات", city: "العين", lat: 24.1302, lng: 55.8023 },
    // الكويت
    { country: "الكويت", city: "مدينة الكويت", lat: 29.3759, lng: 47.9774 },
    { country: "الكويت", city: "حولي", lat: 29.3328, lng: 48.0286 },
    { country: "الكويت", city: "الأحمدي", lat: 29.0769, lng: 48.0838 },
    // قطر
    { country: "قطر", city: "الدوحة", lat: 25.2854, lng: 51.5310 },
    { country: "قطر", city: "الريان", lat: 25.2919, lng: 51.4244 },
    { country: "قطر", city: "الوكرة", lat: 25.1659, lng: 51.5976 },
    // البحرين
    { country: "البحرين", city: "المنامة", lat: 26.2285, lng: 50.5860 },
    { country: "البحرين", city: "المحرق", lat: 26.2572, lng: 50.6119 },
    // سلطنة عمان
    { country: "سلطنة عمان", city: "مسقط", lat: 23.5880, lng: 58.3829 },
    { country: "سلطنة عمان", city: "صلالة", lat: 17.0151, lng: 54.0924 },
    { country: "سلطنة عمان", city: "صحار", lat: 24.3461, lng: 56.7075 },
    // الأردن
    { country: "الأردن", city: "عمّان", lat: 31.9454, lng: 35.9284 },
    { country: "الأردن", city: "إربد", lat: 32.5568, lng: 35.8469 },
    { country: "الأردن", city: "الزرقاء", lat: 32.0728, lng: 36.0880 },
    { country: "الأردن", city: "العقبة", lat: 29.5321, lng: 35.0063 },
    // فلسطين
    { country: "فلسطين", city: "القدس", lat: 31.7683, lng: 35.2137 },
    { country: "فلسطين", city: "غزة", lat: 31.5017, lng: 34.4668 },
    { country: "فلسطين", city: "رام الله", lat: 31.9038, lng: 35.2034 },
    { country: "فلسطين", city: "نابلس", lat: 32.2211, lng: 35.2544 },
    { country: "فلسطين", city: "الخليل", lat: 31.5326, lng: 35.0998 },
    // لبنان
    { country: "لبنان", city: "بيروت", lat: 33.8938, lng: 35.5018 },
    { country: "لبنان", city: "طرابلس", lat: 34.4335, lng: 35.8442 },
    { country: "لبنان", city: "صيدا", lat: 33.5571, lng: 35.3729 },
    // سوريا
    { country: "سوريا", city: "دمشق", lat: 33.5138, lng: 36.2765 },
    { country: "سوريا", city: "حلب", lat: 36.2021, lng: 37.1343 },
    { country: "سوريا", city: "حمص", lat: 34.7324, lng: 36.7137 },
    // العراق
    { country: "العراق", city: "بغداد", lat: 33.3152, lng: 44.3661 },
    { country: "العراق", city: "البصرة", lat: 30.5085, lng: 47.7804 },
    { country: "العراق", city: "الموصل", lat: 36.3489, lng: 43.1577 },
    { country: "العراق", city: "أربيل", lat: 36.1901, lng: 44.0091 },
    // اليمن
    { country: "اليمن", city: "صنعاء", lat: 15.3694, lng: 44.1910 },
    { country: "اليمن", city: "عدن", lat: 12.7855, lng: 45.0187 },
    { country: "اليمن", city: "تعز", lat: 13.5789, lng: 44.0219 },
    // السودان
    { country: "السودان", city: "الخرطوم", lat: 15.5007, lng: 32.5599 },
    { country: "السودان", city: "أم درمان", lat: 15.6445, lng: 32.4777 },
    { country: "السودان", city: "بورتسودان", lat: 19.6158, lng: 37.2164 },
    // ليبيا
    { country: "ليبيا", city: "طرابلس", lat: 32.8872, lng: 13.1913 },
    { country: "ليبيا", city: "بنغازي", lat: 32.1194, lng: 20.0868 },
    // تونس
    { country: "تونس", city: "تونس العاصمة", lat: 36.8065, lng: 10.1815 },
    { country: "تونس", city: "صفاقس", lat: 34.7406, lng: 10.7603 },
    { country: "تونس", city: "سوسة", lat: 35.8256, lng: 10.6084 },
    // الجزائر
    { country: "الجزائر", city: "الجزائر العاصمة", lat: 36.7538, lng: 3.0588 },
    { country: "الجزائر", city: "وهران", lat: 35.6969, lng: -0.6331 },
    { country: "الجزائر", city: "قسنطينة", lat: 36.3650, lng: 6.6147 },
    // المغرب
    { country: "المغرب", city: "الرباط", lat: 34.0209, lng: -6.8416 },
    { country: "المغرب", city: "الدار البيضاء", lat: 33.5731, lng: -7.5898 },
    { country: "المغرب", city: "فاس", lat: 34.0181, lng: -5.0078 },
    { country: "المغرب", city: "مراكش", lat: 31.6295, lng: -7.9811 },
    { country: "المغرب", city: "طنجة", lat: 35.7595, lng: -5.8340 },
    // موريتانيا
    { country: "موريتانيا", city: "نواكشوط", lat: 18.0735, lng: -15.9582 },
    // الصومال وجيبوتي وجزر القمر
    { country: "الصومال", city: "مقديشو", lat: 2.0469, lng: 45.3182 },
    { country: "جيبوتي", city: "جيبوتي", lat: 11.5721, lng: 43.1456 },
    { country: "جزر القمر", city: "موروني", lat: -11.7172, lng: 43.2473 },
    // تركيا
    { country: "تركيا", city: "إسطنبول", lat: 41.0082, lng: 28.9784 },
    { country: "تركيا", city: "أنقرة", lat: 39.9334, lng: 32.8597 },
    { country: "تركيا", city: "إزمير", lat: 38.4237, lng: 27.1428 },
    { country: "تركيا", city: "بورصة", lat: 40.1885, lng: 29.0610 },
    // آسيا
    { country: "ماليزيا", city: "كوالالمبور", lat: 3.1390, lng: 101.6869 },
    { country: "إندونيسيا", city: "جاكرتا", lat: -6.2088, lng: 106.8456 },
    { country: "باكستان", city: "إسلام آباد", lat: 33.6844, lng: 73.0479 },
    { country: "باكستان", city: "كراتشي", lat: 24.8607, lng: 67.0011 },
    { country: "باكستان", city: "لاهور", lat: 31.5204, lng: 74.3587 },
    { country: "الهند", city: "نيودلهي", lat: 28.6139, lng: 77.2090 },
    { country: "الهند", city: "مومباي", lat: 19.0760, lng: 72.8777 },
    { country: "بنغلاديش", city: "دكا", lat: 23.8103, lng: 90.4125 },
    { country: "إيران", city: "طهران", lat: 35.6892, lng: 51.3890 },
    { country: "أفغانستان", city: "كابول", lat: 34.5553, lng: 69.2075 },
    { country: "أوزبكستان", city: "طشقند", lat: 41.2995, lng: 69.2401 },
    { country: "كازاخستان", city: "أستانا", lat: 51.1694, lng: 71.4491 },
    { country: "اليابان", city: "طوكيو", lat: 35.6762, lng: 139.6503 },
    { country: "الصين", city: "بكين", lat: 39.9042, lng: 116.4074 },
    { country: "الصين", city: "شنغهاي", lat: 31.2304, lng: 121.4737 },
    { country: "كوريا الجنوبية", city: "سيول", lat: 37.5665, lng: 126.9780 },
    { country: "سنغافورة", city: "سنغافورة", lat: 1.3521, lng: 103.8198 },
    { country: "تايلاند", city: "بانكوك", lat: 13.7563, lng: 100.5018 },
    // أوروبا
    { country: "بريطانيا", city: "لندن", lat: 51.5074, lng: -0.1278 },
    { country: "بريطانيا", city: "مانشستر", lat: 53.4808, lng: -2.2426 },
    { country: "بريطانيا", city: "برمنغهام", lat: 52.4862, lng: -1.8904 },
    { country: "فرنسا", city: "باريس", lat: 48.8566, lng: 2.3522 },
    { country: "فرنسا", city: "مرسيليا", lat: 43.2965, lng: 5.3698 },
    { country: "فرنسا", city: "ليون", lat: 45.7640, lng: 4.8357 },
    { country: "ألمانيا", city: "برلين", lat: 52.5200, lng: 13.4050 },
    { country: "ألمانيا", city: "ميونخ", lat: 48.1351, lng: 11.5820 },
    { country: "ألمانيا", city: "فرانكفورت", lat: 50.1109, lng: 8.6821 },
    { country: "إسبانيا", city: "مدريد", lat: 40.4168, lng: -3.7038 },
    { country: "إسبانيا", city: "برشلونة", lat: 41.3851, lng: 2.1734 },
    { country: "إيطاليا", city: "روما", lat: 41.9028, lng: 12.4964 },
    { country: "إيطاليا", city: "ميلانو", lat: 45.4642, lng: 9.1900 },
    { country: "هولندا", city: "أمستردام", lat: 52.3676, lng: 4.9041 },
    { country: "بلجيكا", city: "بروكسل", lat: 50.8503, lng: 4.3517 },
    { country: "سويسرا", city: "زيورخ", lat: 47.3769, lng: 8.5417 },
    { country: "النمسا", city: "فيينا", lat: 48.2082, lng: 16.3738 },
    { country: "السويد", city: "ستوكهولم", lat: 59.3293, lng: 18.0686 },
    { country: "النرويج", city: "أوسلو", lat: 59.9139, lng: 10.7522 },
    { country: "الدنمارك", city: "كوبنهاغن", lat: 55.6761, lng: 12.5683 },
    { country: "روسيا", city: "موسكو", lat: 55.7558, lng: 37.6173 },
    { country: "البوسنة والهرسك", city: "سراييفو", lat: 43.8563, lng: 18.4131 },
    { country: "ألبانيا", city: "تيرانا", lat: 41.3275, lng: 19.8187 },
    { country: "اليونان", city: "أثينا", lat: 37.9838, lng: 23.7275 },
    // أمريكا الشمالية والجنوبية وأستراليا وأفريقيا
    { country: "الولايات المتحدة", city: "نيويورك", lat: 40.7128, lng: -74.0060 },
    { country: "الولايات المتحدة", city: "واشنطن", lat: 38.9072, lng: -77.0369 },
    { country: "الولايات المتحدة", city: "لوس أنجلوس", lat: 34.0522, lng: -118.2437 },
    { country: "الولايات المتحدة", city: "شيكاغو", lat: 41.8781, lng: -87.6298 },
    { country: "الولايات المتحدة", city: "هيوستن", lat: 29.7604, lng: -95.3698 },
    { country: "كندا", city: "تورونتو", lat: 43.6532, lng: -79.3832 },
    { country: "كندا", city: "مونتريال", lat: 45.5017, lng: -73.5673 },
    { country: "كندا", city: "فانكوفر", lat: 49.2827, lng: -123.1207 },
    { country: "البرازيل", city: "ساو باولو", lat: -23.5505, lng: -46.6333 },
    { country: "الأرجنتين", city: "بوينس آيرس", lat: -34.6037, lng: -58.3816 },
    { country: "المكسيك", city: "مكسيكو سيتي", lat: 19.4326, lng: -99.1332 },
    { country: "أستراليا", city: "سيدني", lat: -33.8688, lng: 151.2093 },
    { country: "أستراليا", city: "ملبورن", lat: -37.8136, lng: 144.9631 },
    { country: "نيوزيلندا", city: "أوكلاند", lat: -36.8509, lng: 174.7645 },
    { country: "نيجيريا", city: "لاغوس", lat: 6.5244, lng: 3.3792 },
    { country: "نيجيريا", city: "أبوجا", lat: 9.0765, lng: 7.3986 },
    { country: "جنوب أفريقيا", city: "جوهانسبرغ", lat: -26.2041, lng: 28.0473 },
    { country: "جنوب أفريقيا", city: "كيب تاون", lat: -33.9249, lng: 18.4241 },
    { country: "كينيا", city: "نيروبي", lat: -1.2921, lng: 36.8219 },
    { country: "إثيوبيا", city: "أديس أبابا", lat: 9.0320, lng: 38.7469 },
    { country: "السنغال", city: "داكار", lat: 14.7167, lng: -17.4677 }
  ];

  // بيانات السور الـ 114
  const SURAHS = [
    [1,"الفاتحة",7],[2,"البقرة",286],[3,"آل عمران",200],[4,"النساء",176],[5,"المائدة",120],[6,"الأنعام",165],[7,"الأعراف",206],[8,"الأنفال",75],[9,"التوبة",129],[10,"يونس",109],
    [11,"هود",123],[12,"يوسف",111],[13,"الرعد",43],[14,"إبراهيم",52],[15,"الحجر",99],[16,"النحل",128],[17,"الإسراء",111],[18,"الكهف",110],[19,"مريم",98],[20,"طه",135],
    [21,"الأنبياء",112],[22,"الحج",78],[23,"المؤمنون",118],[24,"النور",64],[25,"الفرقان",77],[26,"الشعراء",227],[27,"النمل",93],[28,"القصص",88],[29,"العنكبوت",69],[30,"الروم",60],
    [31,"لقمان",34],[32,"السجدة",30],[33,"الأحزاب",73],[34,"سبأ",54],[35,"فاطر",45],[36,"يس",83],[37,"الصافات",182],[38,"ص",88],[39,"الزمر",75],[40,"غافر",85],
    [41,"فصلت",54],[42,"الشورى",53],[43,"الزخرف",89],[44,"الدخان",59],[45,"الجاثية",37],[46,"الأحقاف",35],[47,"محمد",38],[48,"الفتح",29],[49,"الحجرات",18],[50,"ق",45],
    [51,"الذاريات",60],[52,"الطور",49],[53,"النجم",62],[54,"القمر",55],[55,"الرحمن",78],[56,"الواقعة",96],[57,"الحديد",29],[58,"المجادلة",22],[59,"الحشر",24],[60,"الممتحنة",13],
    [61,"الصف",14],[62,"الجمعة",11],[63,"المنافقون",11],[64,"التغابن",18],[65,"الطلاق",12],[66,"التحريم",12],[67,"الملك",30],[68,"القلم",52],[69,"الحاقة",52],[70,"المعارج",44],
    [71,"نوح",28],[72,"الجن",28],[73,"المزمل",20],[74,"المدثر",56],[75,"القيامة",40],[76,"الإنسان",31],[77,"المرسلات",50],[78,"النبأ",40],[79,"النازعات",46],[80,"عبس",42],
    [81,"التكوير",29],[82,"الانفطار",19],[83,"المطففين",36],[84,"الانشقاق",25],[85,"البروج",22],[86,"الطارق",17],[87,"الأعلى",19],[88,"الغاشية",26],[89,"الفجر",30],[90,"البلد",20],
    [91,"الشمس",15],[92,"الليل",21],[93,"الضحى",11],[94,"الشرح",8],[95,"التين",8],[96,"العلق",19],[97,"القدر",5],[98,"البينة",8],[99,"الزلزلة",8],[100,"العاديات",11],
    [101,"القارعة",11],[102,"التكاثر",8],[103,"العصر",3],[104,"الهمزة",9],[105,"الفيل",5],[106,"قريش",4],[107,"الماعون",7],[108,"الكوثر",3],[109,"الكافرون",6],[110,"النصر",3],
    [111,"المسد",5],[112,"الإخلاص",4],[113,"الفلق",5],[114,"الناس",6]
  ];

  // بيانات الأذكار
  const ADHKAR_DATA = {
    morning: [
      { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, note: "مرة واحدة" },
      { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.", count: 1, note: "مرة واحدة" },
      { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", count: 3, note: "ثلاث مرات" },
      { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3, note: "ثلاث مرات" },
      { text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.", count: 3, note: "ثلاث مرات" },
      { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 1, note: "مرة واحدة" }
    ],
    evening: [
      { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, note: "مرة واحدة" },
      { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.", count: 1, note: "مرة واحدة" },
      { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3, note: "ثلاث مرات" },
      { text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", count: 4, note: "أربع مرات" },
      { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: 7, note: "سبع مرات" }
    ],
    sleep: [
      { text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", count: 1, note: "مرة واحدة" },
      { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: 3, note: "ثلاث مرات" },
      { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: 1, note: "مرة واحدة" },
      { text: "سُبْحَانَ اللَّهِ (33) وَالْحَمْدُ لِلَّهِ (33) وَاللَّهُ أَكْبَرُ (34).", count: 1, note: "عند المنام" }
    ],
    prayer: [
      { text: "أَسْتَغْفِرُ اللَّهَ (ثلاثاً) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", count: 1, note: "بعد السلام" },
      { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ وَلَا مُعْطِيَ لِمَا مَنَعْتَ وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ.", count: 1, note: "مرة واحدة" },
      { text: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ.", count: 33, note: "ثلاثاً وثلاثين" },
      { text: "قراءة آية الكرسي: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...", count: 1, note: "عقب كل صلاة" }
    ],
    ruqyah: [
      { text: "قراءة سورة الفاتحة وسورة الإخلاص والمعوذتين ثلاث مرات.", count: 3, note: "ثلاث مرات" },
      { text: "أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا.", count: 3, note: "ثلاث مرات" },
      { text: "بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ.", count: 3, note: "ثلاث مرات" }
    ]
  };

  // أذكار المسبحة
  const TASBIH_PHRASES = [
    "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ",
    "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
    "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ ، سُبْحَانَ اللَّهِ الْعَظِيمِ"
  ];

  // آيات مختارة لبطاقة آية اليوم
  const DAILY_VERSES = [
    { text: "﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾", ref: "سورة الرعد • آية 28" },
    { text: "﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾", ref: "سورة الشرح • آية 5-6" },
    { text: "﴿ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ﴾", ref: "سورة الطلاق • آية 3" },
    { text: "﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾", ref: "سورة طه • آية 114" },
    { text: "﴿ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ ﴾", ref: "سورة البقرة • آية 201" },
    { text: "﴿ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ ﴾", ref: "سورة البقرة • آية 153" }
  ];

  let currentPrayers = {
    Fajr: "05:12",
    Sunrise: "06:34",
    Dhuhr: "12:22",
    Asr: "15:38",
    Maghrib: "18:05",
    Isha: "19:35"
  };

  let currentSurahId = 1;
  let totalTasbihCount = parseInt(localStorage.getItem('kma_tasbih_total') || '0', 10);
  let selectedCity = JSON.parse(localStorage.getItem('kma_selected_city') || 'null') || WORLD_CITIES[0];

  // تهيئة التطبيق عند التحميل
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initCityDropdown();
    initDailyVerse();
    initWirdTracker();
    initQuranSection();
    initAdhkarSection();
    initTasbihSection();
    loadPrayerTimesForCity(selectedCity);
    startCountdownTimer();
    document.addEventListener('click', closeAllDropdowns);
  });

  // 1. الوضع الليلي والنهاري
  function initTheme() {
    const savedTheme = localStorage.getItem('kma_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('kma_theme', next);
      });
    }
  }

  // 2. التنقل بين الأقسام الأربعة
  function initNavigation() {
    const navButtons = document.querySelectorAll('[data-nav]');
    const sections = document.querySelectorAll('.app-section');

    function switchTab(targetId) {
      sections.forEach(sec => {
        if (sec.id === targetId) {
          sec.classList.add('active');
        } else {
          sec.classList.remove('active');
        }
      });
      navButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-nav') === targetId);
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-nav');
        if (target) switchTab(target);
      });
    });

    window.navigateToSection = switchTab;
  }

  // 3. قائمة دول ومدن العالم الاحترافية + GPS
  function initCityDropdown() {
    const trigger = document.getElementById('city-dropdown-trigger');
    const menu = document.getElementById('city-dropdown-menu');
    const listContainer = document.getElementById('city-dropdown-list');
    const searchInput = document.getElementById('city-search-input');
    const labelEl = document.getElementById('current-city-label');
    const gpsBtn = document.getElementById('gps-locate-btn');

    if (!trigger || !menu || !listContainer) return;

    function updateLabel(item) {
      if (labelEl) labelEl.textContent = `${item.country} - ${item.city}`;
    }

    updateLabel(selectedCity);

    function renderCityList(filter = '') {
      const q = filter.trim().toLowerCase();
      const filtered = WORLD_CITIES.filter(c =>
        c.country.toLowerCase().includes(q) || c.city.toLowerCase().includes(q)
      );

      if (filtered.length === 0) {
        listContainer.innerHTML = `<div class="dropdown-empty">لا توجد نتائج مطابقة</div>`;
        return;
      }

      listContainer.innerHTML = filtered.map((item, idx) => {
        const isSelected = item.city === selectedCity.city && item.country === selectedCity.country;
        return `
          <div class="custom-dropdown-item ${isSelected ? 'selected' : ''}" data-city-idx="${WORLD_CITIES.indexOf(item)}">
            <div>
              <span class="item-main">${item.city}</span>
              <span class="item-sub">(${item.country})</span>
            </div>
            ${isSelected ? '<span class="check-mark">✓</span>' : ''}
          </div>
        `;
      }).join('');

      listContainer.querySelectorAll('.custom-dropdown-item').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          const index = parseInt(el.getAttribute('data-city-idx'), 10);
          selectedCity = WORLD_CITIES[index];
          localStorage.setItem('kma_selected_city', JSON.stringify(selectedCity));
          updateLabel(selectedCity);
          renderCityList(searchInput ? searchInput.value : '');
          menu.classList.remove('open');
          trigger.classList.remove('open');
          loadPrayerTimesForCity(selectedCity);
        });
      });
    }

    renderCityList();

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = menu.classList.contains('open');
      closeAllDropdowns();
      if (!wasOpen) {
        menu.classList.add('open');
        trigger.classList.add('open');
        if (searchInput) {
          searchInput.value = '';
          renderCityList();
          setTimeout(() => searchInput.focus(), 50);
        }
      }
    });

    if (searchInput) {
      searchInput.addEventListener('click', e => e.stopPropagation());
      searchInput.addEventListener('input', () => renderCityList(searchInput.value));
    }

    if (gpsBtn) {
      gpsBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
          showToast('المتصفح لا يدعم تحديد الموقع الجغرافي');
          return;
        }
        gpsBtn.classList.add('loading');
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            gpsBtn.classList.remove('loading');
            const gpsCity = {
              country: "موقعي الحالي",
              city: "GPS",
              lat: pos.coords.latitude,
              lng: pos.coords.longitude
            };
            selectedCity = gpsCity;
            localStorage.setItem('kma_selected_city', JSON.stringify(gpsCity));
            updateLabel(gpsCity);
            loadPrayerTimesForCity(gpsCity);
            showToast('تم تحديث مواقيت الصلاة حسب موقعك الجغرافي');
          },
          () => {
            gpsBtn.classList.remove('loading');
            showToast('تعذّر الوصول للموقع، يرجى تفعيل صلاحية الموقع أو اختيار المدينة');
          }
        );
      });
    }
  }

  // 4. جلب مواقيت الصلاة الحقيقية والتاريخ الهجري
  async function loadPrayerTimesForCity(cityObj) {
    const hijriEl = document.getElementById('hijri-date-display');
    try {
      const today = new Date();
      const dd = String(today.getDate()).padStart(2, '0');
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const yyyy = today.getFullYear();
      const url = `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${cityObj.lat}&longitude=${cityObj.lng}&method=4`;
      const res = await fetch(url);
      const data = await res.json();
      if (data && data.code === 200) {
        const t = data.data.timings;
        currentPrayers = {
          Fajr: cleanTime(t.Fajr),
          Sunrise: cleanTime(t.Sunrise),
          Dhuhr: cleanTime(t.Dhuhr),
          Asr: cleanTime(t.Asr),
          Maghrib: cleanTime(t.Maghrib),
          Isha: cleanTime(t.Isha)
        };
        localStorage.setItem('kma_cached_prayers', JSON.stringify(currentPrayers));
        const h = data.data.date.hijri;
        if (hijriEl && h) {
          hijriEl.textContent = `${h.day} ${h.month.ar} ${h.year} هـ`;
        }
      }
    } catch (e) {
      const cached = JSON.parse(localStorage.getItem('kma_cached_prayers') || 'null');
      if (cached) currentPrayers = cached;
    }
    renderPrayerGrid();
  }

  function cleanTime(str) {
    return str ? str.split(' ')[0] : '00:00';
  }

  function format12Hour(time24) {
    const [hStr, mStr] = time24.split(':');
    let h = parseInt(hStr, 10);
    const suffix = h >= 12 ? 'م' : 'ص';
    h = h % 12 || 12;
    return `${String(h).padStart(2, '0')}:${mStr} ${suffix}`;
  }

  function renderPrayerGrid() {
    const grid = document.getElementById('prayer-times-grid');
    if (!grid) return;
    const names = [
      { key: 'Fajr', label: 'الفجر' },
      { key: 'Sunrise', label: 'الشروق' },
      { key: 'Dhuhr', label: 'الظهر' },
      { key: 'Asr', label: 'العصر' },
      { key: 'Maghrib', label: 'المغرب' },
      { key: 'Isha', label: 'العشاء' }
    ];
    const nextKey = getNextPrayer().key;
    grid.innerHTML = names.map(p => `
      <div class="prayer-card ${p.key === nextKey ? 'active-prayer' : ''}">
        <span class="prayer-name">${p.label}</span>
        <span class="prayer-time">${format12Hour(currentPrayers[p.key])}</span>
      </div>
    `).join('');
  }

  function getNextPrayer() {
    const now = new Date();
    const order = [
      { key: 'Fajr', label: 'الفجر' },
      { key: 'Dhuhr', label: 'الظهر' },
      { key: 'Asr', label: 'العصر' },
      { key: 'Maghrib', label: 'المغرب' },
      { key: 'Isha', label: 'العشاء' }
    ];

    for (const item of order) {
      const [h, m] = currentPrayers[item.key].split(':').map(Number);
      const target = new Date(now);
      target.setHours(h, m, 0, 0);
      if (target > now) {
        return { ...item, target };
      }
    }

    const [fh, fm] = currentPrayers.Fajr.split(':').map(Number);
    const tomorrowFajr = new Date(now);
    tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
    tomorrowFajr.setHours(fh, fm, 0, 0);
    return { key: 'Fajr', label: 'الفجر', target: tomorrowFajr };
  }

  function startCountdownTimer() {
    const nameEl = document.getElementById('next-prayer-name');
    const timeEl = document.getElementById('next-prayer-time');
    const countdownEl = document.getElementById('prayer-countdown');

    function tick() {
      const next = getNextPrayer();
      const diff = Math.max(0, next.target - new Date());
      const hrs = Math.floor(diff / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      if (nameEl) nameEl.textContent = next.label;
      if (timeEl) timeEl.textContent = format12Hour(currentPrayers[next.key]);
      if (countdownEl) {
        countdownEl.textContent = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
    }

    tick();
    setInterval(tick, 1000);
  }

  // 5. آية اليوم ومتابعة الورد اليومي
  function initDailyVerse() {
    const textEl = document.getElementById('daily-verse-text');
    const refEl = document.getElementById('daily-verse-ref');
    const copyBtn = document.getElementById('copy-verse-btn');
    const dayIndex = new Date().getDate() % DAILY_VERSES.length;
    const verse = DAILY_VERSES[dayIndex];

    if (textEl) textEl.textContent = verse.text;
    if (refEl) refEl.textContent = verse.ref;
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(`${verse.text} - ${verse.ref}`);
        showToast('تم نسخ الآية الكريمة');
      });
    }
  }

  function initWirdTracker() {
    updateWirdUI();
    const continueBtn = document.getElementById('continue-wird-btn');
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        const saved = JSON.parse(localStorage.getItem('kma_wird') || '{"surahId":1,"streak":1}');
        window.navigateToSection('section-quran');
        loadSurah(saved.surahId || 1);
      });
    }
  }

  function updateWirdUI() {
    const saved = JSON.parse(localStorage.getItem('kma_wird') || '{"surahId":1,"streak":1}');
    const surahObj = SURAHS.find(s => s[0] === saved.surahId) || SURAHS[0];
    const pct = Math.max(1, Math.round((surahObj[0] / 114) * 100));

    const surahNameEl = document.getElementById('wird-surah-name');
    const pctEl = document.getElementById('wird-progress-pct');
    const barEl = document.getElementById('wird-progress-bar');
    const streakEl = document.getElementById('wird-streak-days');

    if (surahNameEl) surahNameEl.textContent = `سورة ${surahObj[1]}`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (streakEl) streakEl.textContent = `${saved.streak || 1} يوم`;
  }

  // 6. قسم المصحف الشريف + قائمة السور الاحترافية
  function initQuranSection() {
    const trigger = document.getElementById('surah-dropdown-trigger');
    const menu = document.getElementById('surah-dropdown-menu');
    const listContainer = document.getElementById('surah-dropdown-list');
    const searchInput = document.getElementById('surah-search-input');
    const saveWirdBtn = document.getElementById('save-wird-btn');

    if (trigger && menu && listContainer) {
      function renderSurahList(filter = '') {
        const q = filter.trim();
        const filtered = SURAHS.filter(s => s[1].includes(q) || String(s[0]) === q);

        if (filtered.length === 0) {
          listContainer.innerHTML = `<div class="dropdown-empty">لا توجد سورة بهذا الاسم</div>`;
          return;
        }

        listContainer.innerHTML = filtered.map(s => {
          const isSelected = s[0] === currentSurahId;
          return `
            <div class="custom-dropdown-item ${isSelected ? 'selected' : ''}" data-surah-id="${s[0]}">
              <div>
                <span class="item-num">${s[0]}.</span>
                <span class="item-main">سورة ${s[1]}</span>
                <span class="item-sub">(${s[2]} آية)</span>
              </div>
              ${isSelected ? '<span class="check-mark">✓</span>' : ''}
            </div>
          `;
        }).join('');

        listContainer.querySelectorAll('.custom-dropdown-item').forEach(el => {
          el.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(el.getAttribute('data-surah-id'), 10);
            menu.classList.remove('open');
            trigger.classList.remove('open');
            loadSurah(id);
            renderSurahList(searchInput ? searchInput.value : '');
          });
        });
      }

      renderSurahList();

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasOpen = menu.classList.contains('open');
        closeAllDropdowns();
        if (!wasOpen) {
          menu.classList.add('open');
          trigger.classList.add('open');
          if (searchInput) {
            searchInput.value = '';
            renderSurahList();
            setTimeout(() => searchInput.focus(), 50);
          }
        }
      });

      if (searchInput) {
        searchInput.addEventListener('click', e => e.stopPropagation());
        searchInput.addEventListener('input', () => renderSurahList(searchInput.value));
      }
    }

    if (saveWirdBtn) {
      saveWirdBtn.addEventListener('click', () => {
        const prev = JSON.parse(localStorage.getItem('kma_wird') || '{"surahId":1,"streak":1,"lastDate":""}');
        const todayStr = new Date().toDateString();
        const newStreak = prev.lastDate === todayStr ? (prev.streak || 1) : (prev.streak || 0) + 1;
        localStorage.setItem('kma_wird', JSON.stringify({
          surahId: currentSurahId,
          streak: newStreak,
          lastDate: todayStr
        }));
        updateWirdUI();
        const sObj = SURAHS.find(s => s[0] === currentSurahId);
        showToast(`تم حفظ علامة التوقف عند سورة ${sObj ? sObj[1] : ''}`);
      });
    }

    loadSurah(1);
  }

  async function loadSurah(surahId) {
    currentSurahId = surahId;
    const surahObj = SURAHS.find(s => s[0] === surahId) || SURAHS[0];
    const labelEl = document.getElementById('current-surah-label');
    const titleEl = document.getElementById('quran-surah-title');
    const bismillahEl = document.getElementById('quran-bismillah');
    const textContainer = document.getElementById('quran-verses-container');
    const audioEl = document.getElementById('quran-audio-player');

    if (labelEl) labelEl.textContent = `${surahObj[0]}. سورة ${surahObj[1]}`;
    if (titleEl) titleEl.textContent = `سورة ${surahObj[1]} • ${surahObj[2]} آية`;
    if (bismillahEl) bismillahEl.style.display = (surahId === 1 || surahId === 9) ? 'none' : 'block';

    if (audioEl) {
      const padded = String(surahId).padStart(3, '0');
      audioEl.src = `https://server8.mp3quran.net/afs/${padded}.mp3`;
    }

    if (textContainer) {
      textContainer.innerHTML = `<div class="loading-state">جاري تحميل آيات سورة ${surahObj[1]}...</div>`;
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahId}/quran-uthmani`);
        const json = await res.json();
        if (json && json.code === 200) {
          const ayahs = json.data.ayahs;
          textContainer.innerHTML = ayahs.map(a => {
            let txt = a.text;
            if (surahId !== 1 && a.numberInSurah === 1) {
              txt = txt.replace('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ', '').replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ', '');
            }
            return `<span class="ayah-text">${txt}</span> <span class="ayah-num">﴿${a.numberInSurah}﴾</span> `;
          }).join('');
        }
      } catch (e) {
        textContainer.innerHTML = `<div class="loading-state">تعذّر تحميل النص القرآني، يرجى التحقق من الاتصال بالإنترنت.</div>`;
      }
    }
  }

  // 7. قسم الأذكار
  function initAdhkarSection() {
    const tabs = document.querySelectorAll('[data-dhikr-cat]');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderAdhkarCategory(tab.getAttribute('data-dhikr-cat'));
      });
    });
    renderAdhkarCategory('morning');
  }

  function renderAdhkarCategory(cat) {
    const container = document.getElementById('adhkar-list-container');
    if (!container) return;
    const list = ADHKAR_DATA[cat] || ADHKAR_DATA.morning;

    container.innerHTML = list.map((item, idx) => `
      <div class="dhikr-card" data-remaining="${item.count}" data-initial="${item.count}">
        <p class="dhikr-text">${item.text}</p>
        <div class="dhikr-footer">
          <span class="dhikr-note">${item.note}</span>
          <button type="button" class="dhikr-counter-btn">
            <span class="dhikr-count-val">${item.count}</span>
          </button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.dhikr-card').forEach(card => {
      card.addEventListener('click', () => {
        let rem = parseInt(card.getAttribute('data-remaining'), 10);
        if (rem > 0) {
          rem -= 1;
          card.setAttribute('data-remaining', rem);
          const valEl = card.querySelector('.dhikr-count-val');
          if (valEl) valEl.textContent = rem === 0 ? '✓' : rem;
          if (rem === 0) card.classList.add('completed');
        }
      });
    });
  }

  // 8. قسم المسبحة الإلكترونية + قائمة الأذكار الاحترافية
  function initTasbihSection() {
    const trigger = document.getElementById('tasbih-dropdown-trigger');
    const menu = document.getElementById('tasbih-dropdown-menu');
    const listContainer = document.getElementById('tasbih-dropdown-list');
    const labelEl = document.getElementById('current-tasbih-label');
    const phraseDisplay = document.getElementById('tasbih-active-phrase');
    const tapBtn = document.getElementById('tasbih-tap-btn');
    const countDisplay = document.getElementById('tasbih-count-display');
    const totalDisplay = document.getElementById('tasbih-total-display');
    const resetBtn = document.getElementById('tasbih-reset-btn');

    let currentCount = 0;
    let selectedPhrase = TASBIH_PHRASES[0];

    if (totalDisplay) totalDisplay.textContent = totalTasbihCount;

    if (trigger && menu && listContainer) {
      function renderPhrases() {
        listContainer.innerHTML = TASBIH_PHRASES.map((p, idx) => {
          const isSelected = p === selectedPhrase;
          return `
            <div class="custom-dropdown-item ${isSelected ? 'selected' : ''}" data-phrase-idx="${idx}">
              <span class="item-main">${p}</span>
              ${isSelected ? '<span class="check-mark">✓</span>' : ''}
            </div>
          `;
        }).join('');

        listContainer.querySelectorAll('.custom-dropdown-item').forEach(el => {
          el.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = parseInt(el.getAttribute('data-phrase-idx'), 10);
            selectedPhrase = TASBIH_PHRASES[idx];
            if (labelEl) labelEl.textContent = selectedPhrase;
            if (phraseDisplay) phraseDisplay.textContent = selectedPhrase;
            currentCount = 0;
            if (countDisplay) countDisplay.textContent = '0';
            menu.classList.remove('open');
            trigger.classList.remove('open');
            renderPhrases();
          });
        });
      }

      renderPhrases();

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasOpen = menu.classList.contains('open');
        closeAllDropdowns();
        if (!wasOpen) {
          menu.classList.add('open');
          trigger.classList.add('open');
        }
      });
    }

    if (tapBtn) {
      tapBtn.addEventListener('click', () => {
        currentCount += 1;
        totalTasbihCount += 1;
        localStorage.setItem('kma_tasbih_total', String(totalTasbihCount));
        if (countDisplay) {
          countDisplay.textContent = currentCount;
          countDisplay.classList.remove('bump');
          void countDisplay.offsetWidth;
          countDisplay.classList.add('bump');
        }
        if (totalDisplay) totalDisplay.textContent = totalTasbihCount;
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        currentCount = 0;
        if (countDisplay) countDisplay.textContent = '0';
      });
    }
  }

  function closeAllDropdowns() {
    document.querySelectorAll('.custom-dropdown-menu.open, .custom-dropdown-trigger.open').forEach(el => {
      el.classList.remove('open');
    });
  }

  function showToast(msg) {
    let toast = document.getElementById('kma-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'kma-toast';
      toast.className = 'kma-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
})();
