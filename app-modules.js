// تطبيق كن مع الله - الوحدات البرمجية الكاملة

const PRAYER_TIMES = [
  { id: 'fajr', name: 'الفجر', time24: '05:18', time12: '05:18 ص' },
  { id: 'sunrise', name: 'الشروق', time24: '06:34', time12: '06:34 ص' },
  { id: 'dhuhr', name: 'الظهر', time24: '12:24', time12: '12:24 م' },
  { id: 'asr', name: 'العصر', time24: '15:38', time12: '03:38 م' },
  { id: 'maghrib', name: 'المغرب', time24: '18:14', time12: '06:14 م' },
  { id: 'isha', name: 'العشاء', time24: '19:44', time12: '07:44 م' }
];

const AZKAR_DATA = {
  sabah: [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
    { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", count: 1 },
    { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", count: 1 },
    { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 },
    { text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.", count: 3 },
    { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 1 },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", count: 3 }
  ],
  masaa: [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
    { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", count: 1 },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3 },
    { text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", count: 4 },
    { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: 7 }
  ],
  sleep: [
    { text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", count: 1 },
    { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: 3 },
    { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: 1 },
    { text: "سُبْحَانَ اللَّهِ (33) وَالْحَمْدُ لِلَّهِ (33) وَاللَّهُ أَكْبَرُ (34).", count: 1 }
  ],
  prayer: [
    { text: "أَسْتَغْفِرُ اللَّهَ (ثلاثاً) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", count: 1 },
    { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ.", count: 1 },
    { text: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ (ثلاثاً وثلاثين مرة).", count: 33 },
    { text: "قراءة آية الكرسي: ﴿ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ... ﴾.", count: 1 }
  ],
  ruqyah: [
    { text: "قراءة سورة الفاتحة (7 مرات) بنية الشفاء والتحصين.", count: 7 },
    { text: "قراءة المعوذات (الإخلاص، الفلق، الناس) ثلاث مرات مع النفث في اليدين والمسح بهما.", count: 3 },
    { text: "أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا.", count: 3 },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ.", count: 3 }
  ]
};

const NAMES_OF_ALLAH = [
  "الرَّحْمَنُ","الرَّحِيمُ","الْمَلِكُ","الْقُدُّوسُ","السَّلَامُ","الْمُؤْمِنُ","الْمُهَيْمِنُ","الْعَزِيزُ","الْجَبَّارُ",
  "الْمُتَكَبِّرُ","الْخَالِقُ","الْبَارِئُ","الْمُصَوِّرُ","الْغَفَّارُ","الْقَهَّارُ","الْوَهَّابُ","الرَّزَّاقُ","الْفَتَّاحُ",
  "الْعَلِيمُ","الْقَابِضُ","الْبَاسِطُ","الْخَافِضُ","الرَّافِعُ","الْمُعِزُّ","الْمُذِلُّ","السَّمِيعُ","الْبَصِيرُ",
  "الْحَكَمُ","الْعَدْلُ","اللَّطِيفُ","الْخَبِيرُ","الْحَلِيمُ","الْعَظِيمُ","الْغَفُورُ","الشَّكُورُ","الْعَلِيُّ",
  "الْكَبِيرُ","الْحَفِيظُ","الْمُقِيتُ","الْحَسِيبُ","الْجَلِيلُ","الْكَرِيمُ","الرَّقِيبُ","الْمُجِيبُ","الْوَاسِعُ",
  "الْحَكِيمُ","الْوَدُودُ","الْمَجِيدُ","الْبَاعِثُ","الشَّهِيدُ","الْحَقُّ","الْوَكِيلُ","الْقَوِيُّ","الْمَتِينُ",
  "الْوَلِيُّ","الْحَمِيدُ","الْمُحْصِي","الْمُبْدِئُ","الْمُعِيدُ","الْمُحْيِي","الْمُمِيتُ","الْحَيُّ","الْقَيُّومُ",
  "الْوَاجِدُ","الْمَاجِدُ","الْوَاحِدُ","الْأَحَدُ","الصَّمَدُ","الْقَادِرُ","الْمُقْتَدِرُ","الْمُقَدِّمُ","الْمُؤَخِّرُ",
  "الْأَوَّلُ","الْآخِرُ","الظَّاهِرُ","الْبَاطِنُ","الْوَالِي","الْمُتَعَالِي","الْبَرُّ","التَّوَّابُ","الْمُنْتَقِمُ",
  "الْعَفُوُّ","الرَّءُوفُ","مَالِكُ الْمُلْكِ","ذُو الْجَلَالِ وَالْإِكْرَامِ","الْمُقْسِطُ","الْجَامِعُ","الْغَنِيُّ","الْمُغْنِي","الْمَانِعُ",
  "الضَّارُّ","النَّافِعُ","النُّورُ","الْهَادِي","الْبَدِيعُ","الْبَاقِي","الْوَارِثُ","الرَّشِيدُ","الصَّبُورُ"
];

const NAWAWI_HADITHS = [
  { title: "الحديث الأول: الأعمال بالنيات", text: "عَنْ أَمِيرِ الْمُؤْمِنِينَ أَبِي حَفْصٍ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ: «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى...»." },
  { title: "الحديث الثاني: مراتب الدين", text: "«الْإِسْلَامُ أَنْ تَشْهَدَ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَتُقِيمَ الصَّلَاةَ، وَتُؤْتِيَ الزَّكَاةَ، وَتَصُومَ رَمَضَانَ، وَتَحُجَّ الْبَيْتَ إِنِ اسْتَطَعْتَ إِلَيْهِ سَبِيلًا»." },
  { title: "الحديث السادس: الحلال بيّن والحرام بيّن", text: "«إِنَّ الْحَلَالَ بَيِّنٌ، وَإِنَّ الْحَرَامَ بَيِّنٌ، وَبَيْنَهُمَا أُمُورٌ مُشْتَبِهَاتٌ لَا يَعْلَمُهُنَّ كَثِيرٌ مِنَ النَّاسِ، فَمَنِ اتَّقَى الشُّبُهَاتِ فَقَدِ اسْتَبْرَأَ لِدِينِهِ وَعِرْضِهِ»." },
  { title: "الحديث الثالث عشر: كمال الإيمان", text: "عَنْ أَبِي حَمْزَةَ أَنَسِ بْنِ مَالِكٍ رَضِيَ اللَّهُ عَنْهُ عَنِ النَّبِيِّ ﷺ قَالَ: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ»." },
  { title: "الحديث الثامن عشر: التقوى وحسن الخلق", text: "«اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ»." }
];

// التنقل المتجاوب بين الشاشات (يدعم شريط الموبايل + قائمة الديسكتوب الجانبية)
function switchView(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + viewId).classList.add('active');

  document.querySelectorAll('.nav-item, .side-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === viewId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openSubSection(subId) {
  document.querySelectorAll('.sub-panel').forEach(p => p.style.display = 'none');
  document.getElementById('sub-' + subId).style.display = 'block';
  document.querySelectorAll('#view-more .tab-pill').forEach(t => t.classList.remove('active'));
  const activeTab = document.getElementById('tab-' + subId);
  if (activeTab) activeTab.classList.add('active');
  if (subId === 'ruqyah') {
    switchView('azkar');
    renderAzkar('ruqyah');
  }
}

// الوضع الليلي
function toggleTheme() {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
}

// مواقيت الصلاة والعد التنازلي
function initPrayers() {
  const grid = document.getElementById('prayer-grid');
  grid.innerHTML = PRAYER_TIMES.map(p => `
    <div class="prayer-item" id="p-card-${p.id}">
      <span>${p.name}</span>
      <strong>${p.time12}</strong>
    </div>
  `).join('');
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const now = new Date();
  let nextP = null;
  let nextDate = null;

  for (const p of PRAYER_TIMES) {
    const [h, m] = p.time24.split(':').map(Number);
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
    if (d > now) {
      nextP = p;
      nextDate = d;
      break;
    }
  }
  if (!nextP) {
    nextP = PRAYER_TIMES[0];
    const [h, m] = nextP.time24.split(':').map(Number);
    nextDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, h, m, 0);
  }

  document.querySelectorAll('.prayer-item').forEach(el => el.classList.remove('active-prayer'));
  const activeCard = document.getElementById('p-card-' + nextP.id);
  if (activeCard) activeCard.classList.add('active-prayer');

  document.getElementById('next-prayer-name').textContent = nextP.name;
  document.getElementById('next-prayer-time').textContent = nextP.time12;

  const diff = Math.max(0, Math.floor((nextDate - now) / 1000));
  const hrs = String(Math.floor(diff / 3600)).padStart(2, '0');
  const mins = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
  const secs = String(diff % 60).padStart(2, '0');
  document.getElementById('prayer-countdown').textContent = `${hrs}:${mins}:${secs}`;
}

// المصحف الشريف عبر API موثوق
async function initSurahList() {
  const select = document.getElementById('surah-select');
  try {
    const res = await fetch('https://api.alquran.cloud/v1/surah');
    const json = await res.json();
    select.innerHTML = json.data.map(s => `<option value="${s.number}">${s.number}. ${s.name} (${s.numberOfAyahs} آية)</option>`).join('');
    loadSurah(1);
  } catch (e) {
    select.innerHTML = '<option value="1">1. سورة الفاتحة</option>';
    document.getElementById('mushaf-content').innerHTML = `
      <div class="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ <span class="ayah-num">1</span>
      الرَّحْمَٰنِ الرَّحِيمِ <span class="ayah-num">2</span>
      مَالِكِ يَوْمِ الدِّينِ <span class="ayah-num">3</span>
      إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ <span class="ayah-num">4</span>
      اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ <span class="ayah-num">5</span>
      صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ <span class="ayah-num">6</span>
    `;
  }
}

async function loadSurah(num) {
  const box = document.getElementById('mushaf-content');
  const audio = document.getElementById('quran-audio');
  const btn = document.getElementById('play-surah-btn');
  audio.pause();
  btn.textContent = '▶ استماع للسورة';
  const padded = String(num).padStart(3, '0');
  audio.src = `https://server8.mp3quran.net/afs/${padded}.mp3`;

  box.innerHTML = '<div style="text-align:center; padding:30px; font-family:Cairo; font-size:1rem;">جاري تحميل الآيات...</div>';
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}`);
    const json = await res.json();
    const surah = json.data;
    document.getElementById('surah-meta').textContent = `${surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} • ${surah.numberOfAyahs} آية`;
    let html = num != 1 && num != 9 ? '<div class="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>' : '';
    html += surah.ayahs.map(a => {
      let txt = a.text;
      if (num != 1 && a.numberInSurah === 1) {
        txt = txt.replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ', '');
      }
      return `${txt} <span class="ayah-num">${a.numberInSurah}</span>`;
    }).join(' ');
    box.innerHTML = html;
  } catch (e) {
    box.innerHTML = '<div style="text-align:center; padding:20px;">تعذر تحميل السورة، يرجى التحقق من الاتصال بالإنترنت.</div>';
  }
}

function toggleSurahAudio() {
  const audio = document.getElementById('quran-audio');
  const btn = document.getElementById('play-surah-btn');
  if (audio.paused) {
    audio.play();
    btn.textContent = '⏸ إيقاف التلاوة';
  } else {
    audio.pause();
    btn.textContent = '▶ استماع للسورة';
  }
}

// الأذكار
function renderAzkar(category, btnEl) {
  if (btnEl) {
    document.querySelectorAll('#azkar-tabs .tab-pill').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
  }
  const list = document.getElementById('azkar-list');
  const items = AZKAR_DATA[category] || AZKAR_DATA.sabah;
  list.innerHTML = items.map((item, i) => `
    <div class="zikr-card" id="zikr-${category}-${i}" onclick="decrementZikr('${category}', ${i})">
      <div class="zikr-text">${item.text}</div>
      <div class="zikr-footer">
        <small style="color:var(--text-muted);">اضغط للتكرار</small>
        <span class="zikr-count" id="zcount-${category}-${i}" data-rem="${item.count}">${item.count}</span>
      </div>
    </div>
  `).join('');
}

function decrementZikr(cat, idx) {
  const badge = document.getElementById(`zcount-${cat}-${idx}`);
  const card = document.getElementById(`zikr-${cat}-${idx}`);
  let rem = parseInt(badge.getAttribute('data-rem'), 10);
  if (rem > 1) {
    rem--;
    badge.setAttribute('data-rem', rem);
    badge.textContent = rem;
  } else {
    badge.setAttribute('data-rem', 0);
    badge.textContent = '✓ تم';
    card.classList.add('done');
  }
}

// المسبحة
let currentTasbih = 0;
let totalTasbih = parseInt(localStorage.getItem('totalTasbih') || '0', 10);

function incrementTasbih() {
  currentTasbih++;
  totalTasbih++;
  document.getElementById('current-tasbih').textContent = currentTasbih;
  document.getElementById('total-tasbih').textContent = totalTasbih;
  localStorage.setItem('totalTasbih', totalTasbih);
  if (navigator.vibrate) navigator.vibrate(25);
}

function resetCurrentTasbih() {
  currentTasbih = 0;
  document.getElementById('current-tasbih').textContent = '0';
}

// أسماء الله الحسنى والأربعون النووية
function initMoreSections() {
  document.getElementById('names-grid').innerHTML = NAMES_OF_ALLAH.map((n, i) => `
    <div class="name-box">
      <small>${i + 1}</small>
      <strong>${n}</strong>
    </div>
  `).join('');

  document.getElementById('nawawi-list').innerHTML = NAWAWI_HADITHS.map(h => `
    <div style="padding:14px; border-bottom:1px solid var(--border); margin-bottom:8px;">
      <strong style="color:var(--gold); display:block; margin-bottom:6px;">${h.title}</strong>
      <p style="line-height:1.85; font-size:0.98rem;">${h.text}</p>
    </div>
  `).join('');

  calcKhatma();
}

// بوصلة القبلة
function startCompass() {
  const needle = document.getElementById('compass-needle');
  const status = document.getElementById('qibla-status');
  if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
      if (e.alpha !== null) {
        const qiblaAngle = 105 - e.alpha;
        needle.style.transform = `rotate(${qiblaAngle}deg)`;
        status.textContent = 'البوصلة نشطة • وجّه السهم الأحمر نحو الأعلى';
      }
    });
  } else {
    needle.style.transform = 'rotate(105deg)';
    status.textContent = 'اتجاه القبلة الافتراضي: 105° (جنوب شرق)';
  }
}

// حاسبة الزكاة
function calcZakat() {
  const val = parseFloat(document.getElementById('zakat-amount').value) || 0;
  const zakat = val * 0.025;
  document.getElementById('zakat-result').textContent = zakat.toLocaleString('ar-EG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// خطة الختمة
function calcKhatma() {
  const days = parseInt(document.getElementById('khatma-days').value, 10);
  const pagesPerDay = Math.ceil(604 / days);
  const pagesPerPrayer = Math.ceil(pagesPerDay / 5);
  document.getElementById('khatma-plan').innerHTML = `
    📌 الورد اليومي المطلوب: <span style="color:var(--gold);">${pagesPerDay} صفحة</span> يومياً<br>
    🕌 بمعدل: <span style="color:var(--gold);">${pagesPerPrayer} صفحات</span> بعد كل صلاة مفروضة
  `;
}

// التشغيل الأولي
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
  document.getElementById('total-tasbih').textContent = totalTasbih;
  initPrayers();
  initSurahList();
  renderAzkar('sabah');
  initMoreSections();
});
