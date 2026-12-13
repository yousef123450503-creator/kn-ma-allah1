// قائمة المدن
const CITIES = [
  { id: 'jeddah', name: 'جدة، السعودية', city: 'Jeddah', country: 'Saudi Arabia', method: 4 },
  { id: 'makkah', name: 'مكة المكرمة، السعودية', city: 'Makkah', country: 'Saudi Arabia', method: 4 },
  { id: 'madinah', name: 'المدينة المنورة، السعودية', city: 'Madinah', country: 'Saudi Arabia', method: 4 },
  { id: 'riyadh', name: 'الرياض، السعودية', city: 'Riyadh', country: 'Saudi Arabia', method: 4 },
  { id: 'cairo', name: 'القاهرة، مصر', city: 'Cairo', country: 'Egypt', method: 5 },
  { id: 'alex', name: 'الإسكندرية، مصر', city: 'Alexandria', country: 'Egypt', method: 5 },
  { id: 'dubai', name: 'دبي، الإمارات', city: 'Dubai', country: 'United Arab Emirates', method: 8 },
  { id: 'amman', name: 'عمّان، الأردن', city: 'Amman', country: 'Jordan', method: 23 },
  { id: 'kuwait', name: 'الكويت، الكويت', city: 'Kuwait City', country: 'Kuwait', method: 9 }
];

const TASBIH_PHRASES = [
  'سبحان الله وبحمده',
  'سبحان الله العظيم',
  'أستغفر الله العظيم وأتوب إليه',
  'لا إله إلا الله وحده لا شريك له',
  'اللهم صلِّ وسلم على نبينا محمد',
  'لا حول ولا قوة إلا بالله'
];

const AZKAR_DATA = {
  'أذكار الصباح': [
    { text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.', count: 1 },
    { text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.', count: 3 },
    { text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.', count: 3 },
    { text: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.', count: 3 }
  ],
  'أذكار المساء': [
    { text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.', count: 1 },
    { text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.', count: 3 },
    { text: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.', count: 1 }
  ],
  'أذكار النوم': [
    { text: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.', count: 1 },
    { text: 'سُبْحَانَ اللَّهِ (33) • الْحَمْدُ لِلَّهِ (33) • اللَّهُ أَكْبَرُ (34).', count: 1 }
  ]
};

const ALLAH_NAMES = [
  'الرَّحْمَنُ','الرَّحِيمُ','الْمَلِكُ','الْقُدُّوسُ','السَّلَامُ','الْمُؤْمِنُ','الْمُهَيْمِنُ','الْعَزِيزُ','الْجَبَّارُ','الْمُتَكَبِّرُ',
  'الْخَالِقُ','الْبَارِئُ','الْمُصَوِّرُ','الْغَفَّارُ','الْقَهَّارُ','الْوَهَّابُ','الرَّزَّاقُ','الْفَتَّاحُ','الْعَلِيمُ','الْقَابِضُ',
  'الْبَاسِطُ','الْخَافِضُ','الرَّافِعُ','الْمُعِزُّ','الْمُذِلُّ','السَّمِيعُ','الْبَصِيرُ','الْحَكَمُ','الْعَدْلُ','اللَّطِيفُ'
];

// إغلاق أي قائمة منسدلة عند الضغط خارجها
document.addEventListener('click', (e) => {
  document.querySelectorAll('.pro-dropdown').forEach(dd => {
    if (!dd.contains(e.target)) dd.classList.remove('open');
  });
});

document.querySelectorAll('.pro-dropdown-trigger').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const parent = btn.closest('.pro-dropdown');
    const wasOpen = parent.classList.contains('open');
    document.querySelectorAll('.pro-dropdown').forEach(d => d.classList.remove('open'));
    if (!wasOpen) {
      parent.classList.add('open');
      const searchInput = parent.querySelector('.pro-dropdown-search');
      if (searchInput) setTimeout(() => searchInput.focus(), 50);
    }
  });
});

// التنقل بين الأقسام
function switchTab(tabId) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  document.querySelectorAll('.section').forEach(s => s.classList.toggle('active', s.id === 'sec-' + tabId));
}
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// تبديل المظهر
document.getElementById('theme-toggle').addEventListener('click', () => {
  const html = document.documentElement;
  html.setAttribute('data-theme', html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// بناء قائمة المدن الاحترافية
let currentCity = CITIES[0];
const cityListEl = document.getElementById('city-dropdown-list');
function renderCityDropdown() {
  cityListEl.innerHTML = CITIES.map(c => `
    <div class="pro-dropdown-item ${c.id === currentCity.id ? 'selected' : ''}" data-id="${c.id}">
      <span>${c.name}</span>
      <svg class="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
    </div>
  `).join('');
  cityListEl.querySelectorAll('.pro-dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      currentCity = CITIES.find(x => x.id === item.dataset.id);
      document.getElementById('selected-city-label').textContent = currentCity.name;
      document.getElementById('city-dropdown').classList.remove('open');
      renderCityDropdown();
      fetchPrayersByCity(currentCity);
    });
  });
}

let prayerTimes = { Fajr: '05:18', Sunrise: '06:42', Dhuhr: '12:15', Asr: '15:24', Maghrib: '17:48', Isha: '19:18' };
async function fetchPrayersByCity(c) {
  try {
    const res = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${c.city}&country=${c.country}&method=${c.method}`);
    const data = await res.json();
    if (data.code === 200) {
      prayerTimes = data.data.timings;
      const h = data.data.date.hijri;
      document.getElementById('hijri-date').textContent = `${h.day} ${h.month.ar} ${h.year} هـ`;
      renderPrayers();
    }
  } catch (e) { renderPrayers(); }
}

document.getElementById('gps-btn').addEventListener('click', () => {
  if (!navigator.geolocation) return;
  document.getElementById('selected-city-label').textContent = 'جاري تحديد الموقع...';
  navigator.geolocation.getCurrentPosition(async pos => {
    try {
      const { latitude, longitude } = pos.coords;
      const res = await fetch(`https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=4`);
      const data = await res.json();
      if (data.code === 200) {
        prayerTimes = data.data.timings;
        document.getElementById('selected-city-label').textContent = 'موقعي الحالي (GPS)';
        renderPrayers();
      }
    } catch (e) {}
  }, () => {
    document.getElementById('selected-city-label').textContent = currentCity.name;
  });
});

function renderPrayers() {
  const names = [
    { key: 'Fajr', label: 'الفجر' },
    { key: 'Sunrise', label: 'الشروق' },
    { key: 'Dhuhr', label: 'الظهر' },
    { key: 'Asr', label: 'العصر' },
    { key: 'Maghrib', label: 'المغرب' },
    { key: 'Isha', label: 'العشاء' }
  ];
  document.getElementById('prayers-grid').innerHTML = names.map(p => `
    <div class="prayer-item" id="p-card-${p.key}">
      <div class="p-name">${p.label}</div>
      <div class="p-time">${prayerTimes[p.key].split(' ')[0]}</div>
    </div>
  `).join('');
  updateCountdown();
}

function updateCountdown() {
  const order = [
    { key: 'Fajr', label: 'الفجر' },
    { key: 'Dhuhr', label: 'الظهر' },
    { key: 'Asr', label: 'العصر' },
    { key: 'Maghrib', label: 'المغرب' },
    { key: 'Isha', label: 'العشاء' }
  ];
  const now = new Date();
  let next = null;
  for (const p of order) {
    const [hh, mm] = prayerTimes[p.key].split(':').map(Number);
    const t = new Date(); t.setHours(hh, mm, 0, 0);
    if (t > now) { next = { ...p, time: t }; break; }
  }
  if (!next) {
    const [hh, mm] = prayerTimes.Fajr.split(':').map(Number);
    const t = new Date(); t.setDate(t.getDate() + 1); t.setHours(hh, mm, 0, 0);
    next = { key: 'Fajr', label: 'الفجر', time: t };
  }
  document.querySelectorAll('.prayer-item').forEach(el => el.classList.remove('active-prayer'));
  const activeCard = document.getElementById('p-card-' + next.key);
  if (activeCard) activeCard.classList.add('active-prayer');

  document.getElementById('next-prayer-name').textContent = `${next.label} • ${prayerTimes[next.key].split(' ')[0]}`;
  const diff = Math.max(0, Math.floor((next.time - now) / 1000));
  const h = String(Math.floor(diff / 3600)).padStart(2, '0');
  const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
  const s = String(diff % 60).padStart(2, '0');
  document.getElementById('countdown-timer').textContent = `${h}:${m}:${s}`;
}
setInterval(updateCountdown, 1000);

// المصحف الشريف وقائمة السور الاحترافية
let surahsList = [];
let currentSurahNum = Number(localStorage.getItem('wird_surah')) || 1;

async function initQuran() {
  try {
    const res = await fetch('https://api.alquran.cloud/v1/surah');
    const data = await res.json();
    surahsList = data.data;
    renderSurahDropdown('');
    loadSurah(currentSurahNum);
  } catch (e) {
    document.getElementById('quran-text').textContent = 'تعذر الاتصال بخادم المصحف، تأكد من الإنترنت.';
  }
}

function renderSurahDropdown(filterText) {
  const listEl = document.getElementById('surah-dropdown-list');
  const filtered = surahsList.filter(s => s.name.includes(filterText) || String(s.number) === filterText.trim());
  listEl.innerHTML = filtered.map(s => `
    <div class="pro-dropdown-item ${s.number === currentSurahNum ? 'selected' : ''}" data-num="${s.number}">
      <span>${s.number}. ${s.name}</span>
      <span style="font-size:0.75rem;color:var(--text-secondary);">${s.numberOfAyahs} آية</span>
    </div>
  `).join('');
  listEl.querySelectorAll('.pro-dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      const num = Number(item.dataset.num);
      document.getElementById('surah-dropdown').classList.remove('open');
      loadSurah(num);
    });
  });
}

document.getElementById('surah-search-input').addEventListener('input', (e) => {
  renderSurahDropdown(e.target.value);
});

async function loadSurah(num) {
  currentSurahNum = num;
  const meta = surahsList.find(s => s.number === num);
  if (meta) {
    document.getElementById('selected-surah-label').textContent = `${meta.number}. ${meta.name}`;
    document.getElementById('wird-surah-title').textContent = meta.name;
  }
  renderSurahDropdown(document.getElementById('surah-search-input').value);
  const padNum = String(num).padStart(3, '0');
  document.getElementById('quran-audio').src = `https://server8.mp3quran.net/afs/${padNum}.mp3`;

  const box = document.getElementById('quran-text');
  box.textContent = 'جاري تحميل الآيات...';
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}`);
    const data = await res.json();
    box.innerHTML = data.data.ayahs.map(a => `${a.text} <span class="ayah-num">${a.numberInSurah}</span>`).join(' ');
  } catch (e) { box.textContent = 'حدث خطأ أثناء تحميل الآيات.'; }
}

document.getElementById('save-wird-btn').addEventListener('click', () => {
  localStorage.setItem('wird_surah', currentSurahNum);
  const btn = document.getElementById('save-wird-btn');
  btn.innerHTML = '✓ تم حفظ الورد';
  setTimeout(() => btn.innerHTML = 'حفظ كورد حالي', 1800);
});

document.getElementById('resume-wird-btn').addEventListener('click', () => {
  switchTab('quran');
  loadSurah(currentSurahNum);
});

// الأذكار
function initAzkar() {
  const cats = Object.keys(AZKAR_DATA);
  const tabsEl = document.getElementById('azkar-tabs');
  tabsEl.innerHTML = cats.map((c, i) => `<button class="icon-btn ${i===0?'gold-btn':''}" data-cat="${c}">${c}</button>`).join('');
  tabsEl.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      tabsEl.querySelectorAll('button').forEach(b => b.classList.remove('gold-btn'));
      btn.classList.add('gold-btn');
      renderAzkarList(btn.dataset.cat);
    });
  });
  renderAzkarList(cats[0]);
}

function renderAzkarList(cat) {
  const listEl = document.getElementById('azkar-list');
  listEl.innerHTML = AZKAR_DATA[cat].map(item => `
    <div class="dhikr-card">
      <p style="font-size:1.05rem;line-height:1.85;">${item.text}</p>
      <button class="dhikr-btn" data-rem="${item.count}">التكرار المتبقي: ${item.count}</button>
    </div>
  `).join('');
  listEl.querySelectorAll('.dhikr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      let rem = Number(btn.dataset.rem);
      if (rem > 1) {
        rem--; btn.dataset.rem = rem;
        btn.textContent = `التكرار المتبقي: ${rem}`;
      } else {
        btn.dataset.rem = 0; btn.textContent = '✓ اكتمل الذكر'; btn.classList.add('done');
      }
    });
  });
}

// المسبحة وقائمتها الاحترافية
let selectedTasbih = TASBIH_PHRASES[0];
let count = 0;
let totalCount = Number(localStorage.getItem('tasbih_total')) || 0;
document.getElementById('tasbih-total').textContent = totalCount;

function renderTasbihDropdown() {
  const listEl = document.getElementById('tasbih-dropdown-list');
  listEl.innerHTML = TASBIH_PHRASES.map(p => `
    <div class="pro-dropdown-item ${p === selectedTasbih ? 'selected' : ''}" data-phrase="${p}">
      <span>${p}</span>
      <svg class="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
    </div>
  `).join('');
  listEl.querySelectorAll('.pro-dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      selectedTasbih = item.dataset.phrase;
      document.getElementById('selected-tasbih-label').textContent = selectedTasbih;
      document.getElementById('tasbih-dropdown').classList.remove('open');
      count = 0; document.getElementById('tasbih-number').textContent = 0;
      renderTasbihDropdown();
    });
  });
}

document.getElementById('tasbih-tap').addEventListener('click', () => {
  count++; totalCount++;
  document.getElementById('tasbih-number').textContent = count;
  document.getElementById('tasbih-total').textContent = totalCount;
  localStorage.setItem('tasbih_total', totalCount);
});
document.getElementById('tasbih-reset').addEventListener('click', () => {
  count = 0; document.getElementById('tasbih-number').textContent = 0;
});

// حاسبة الزكاة وأسماء الله
document.getElementById('calc-zakat-btn').addEventListener('click', () => {
  const val = Number(document.getElementById('zakat-input').value);
  if (val > 0) document.getElementById('zakat-result').textContent = `مقدار الزكاة الواجبة: ${(val * 0.025).toFixed(2)}`;
});

document.getElementById('names-grid').innerHTML = ALLAH_NAMES.map(n => `
  <div class="prayer-item" style="font-family:'Amiri Quran',serif;font-size:1.35rem;color:var(--accent-gold);">${n}</div>
`).join('');

// تشغيل الكل
renderCityDropdown();
fetchPrayersByCity(currentCity);
initQuran();
initAzkar();
renderTasbihDropdown();
