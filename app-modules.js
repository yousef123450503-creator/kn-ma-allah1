// Kun Ma'a Allah - Core Modules (GPS Prayer Times + Daily Wird Tracker + Quran + Azkar)

const CITIES_COORDS = {
  "Jeddah,SA": { name: "جدة", lat: 21.4858, lon: 39.1925, method: 4 },
  "Makkah,SA": { name: "مكة المكرمة", lat: 21.3891, lon: 39.8579, method: 4 },
  "Madinah,SA": { name: "المدينة المنورة", lat: 24.5247, lon: 39.5692, method: 4 },
  "Riyadh,SA": { name: "الرياض", lat: 24.7136, lon: 46.6753, method: 4 },
  "Cairo,EG": { name: "القاهرة", lat: 30.0444, lon: 31.2357, method: 5 },
  "Alexandria,EG": { name: "الإسكندرية", lat: 31.2001, lon: 29.9187, method: 5 },
  "Dubai,AE": { name: "دبي", lat: 25.2048, lon: 55.2708, method: 8 },
  "Amman,JO": { name: "عمّان", lat: 31.9454, lon: 35.9284, method: 4 },
  "Kuwait,KW": { name: "الكويت", lat: 29.3759, lon: 47.9774, method: 9 }
};

let currentTimings = { Fajr: "05:14", Sunrise: "06:34", Dhuhr: "12:18", Asr: "15:24", Maghrib: "17:58", Isha: "19:28" };
let countdownInterval = null;

// Navigation
function switchSection(targetId) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.target === targetId));
  document.querySelectorAll('.section-view').forEach(s => s.classList.toggle('active', s.id === targetId));
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchSection(btn.dataset.target));
});
document.querySelectorAll('.quick-tile').forEach(tile => {
  tile.addEventListener('click', () => switchSection(tile.dataset.jump));
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('kma_theme') === 'dark') document.body.classList.add('dark');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('kma_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

// Prayer Times Engine (Aladhan Live API with Offline Fallback)
async function fetchPrayerTimesByCoords(lat, lon, method = 4, label = "موقعي الحالي") {
  const hijriLabel = document.getElementById('hijriDateLabel');
  hijriLabel.textContent = `جارِ جلب مواقيت (${label})...`;
  try {
    const timestamp = Math.floor(Date.now() / 1000);
    const res = await fetch(`https://api.aladhan.com/v1/timings/${timestamp}?latitude=${lat}&longitude=${lon}&method=${method}`);
    const json = await res.json();
    if (json.code === 200) {
      const t = json.data.timings;
      currentTimings = {
        Fajr: t.Fajr.slice(0, 5),
        Sunrise: t.Sunrise.slice(0, 5),
        Dhuhr: t.Dhuhr.slice(0, 5),
        Asr: t.Asr.slice(0, 5),
        Maghrib: t.Maghrib.slice(0, 5),
        Isha: t.Isha.slice(0, 5)
      };
      const h = json.data.date.hijri;
      hijriLabel.textContent = `${h.day} ${h.month.ar} ${h.year} هـ • ${label}`;
      localStorage.setItem('kma_cached_timings', JSON.stringify(currentTimings));
    }
  } catch (e) {
    const cached = localStorage.getItem('kma_cached_timings');
    if (cached) currentTimings = JSON.parse(cached);
    hijriLabel.textContent = `توقيت محفوظ • ${label}`;
  }
  renderPrayers();
}

function renderPrayers() {
  const names = [
    { key: "Fajr", label: "الفجر" },
    { key: "Sunrise", label: "الشروق" },
    { key: "Dhuhr", label: "الظهر" },
    { key: "Asr", label: "العصر" },
    { key: "Maghrib", label: "المغرب" },
    { key: "Isha", label: "العشاء" }
  ];

  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  let nextPrayer = names[0];
  let nextDiffSeconds = 0;
  let found = false;

  for (const p of names) {
    const [hh, mm] = currentTimings[p.key].split(':').map(Number);
    const pMinutes = hh * 60 + mm;
    if (pMinutes > nowMinutes) {
      nextPrayer = p;
      nextDiffSeconds = (pMinutes * 60) - (nowMinutes * 60 + now.getSeconds());
      found = true;
      break;
    }
  }

  if (!found) {
    const [hh, mm] = currentTimings.Fajr.split(':').map(Number);
    nextPrayer = names[0];
    nextDiffSeconds = ((24 * 60 - nowMinutes) + (hh * 60 + mm)) * 60 - now.getSeconds();
  }

  document.getElementById('nextPrayerName').textContent = nextPrayer.label;
  const grid = document.getElementById('prayersGrid');
  grid.innerHTML = names.map(p => `
    <div class="prayer-item ${p.key === nextPrayer.key ? 'next' : ''}">
      <div class="p-name">${p.label}</div>
      <div class="p-time">${currentTimings[p.key]}</div>
    </div>
  `).join('');

  if (countdownInterval) clearInterval(countdownInterval);
  countdownInterval = setInterval(() => {
    if (nextDiffSeconds <= 0) {
      renderPrayers();
      return;
    }
    nextDiffSeconds--;
    const h = String(Math.floor(nextDiffSeconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((nextDiffSeconds % 3600) / 60)).padStart(2, '0');
    const s = String(nextDiffSeconds % 60).padStart(2, '0');
    document.getElementById('countdownTimer').textContent = `${h}:${m}:${s}`;
  }, 1000);
}

// City & GPS Listeners
const citySelector = document.getElementById('citySelector');
const savedCity = localStorage.getItem('kma_city') || 'Jeddah,SA';
if (CITIES_COORDS[savedCity]) {
  citySelector.value = savedCity;
  const c = CITIES_COORDS[savedCity];
  fetchPrayerTimesByCoords(c.lat, c.lon, c.method, c.name);
}

citySelector.addEventListener('change', (e) => {
  const val = e.target.value;
  localStorage.setItem('kma_city', val);
  const c = CITIES_COORDS[val];
  if (c) fetchPrayerTimesByCoords(c.lat, c.lon, c.method, c.name);
});

document.getElementById('gpsBtn').addEventListener('click', () => {
  const btnText = document.getElementById('gpsBtnText');
  if (!navigator.geolocation) {
    alert('المتصفح لا يدعم تحديد الموقع الجغرافي');
    return;
  }
  btnText.textContent = 'جارِ التحديد...';
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      btnText.textContent = 'تم التحديد ✓';
      fetchPrayerTimesByCoords(pos.coords.latitude, pos.coords.longitude, 4, 'موقعك (GPS)');
    },
    () => {
      btnText.textContent = 'موقعي (GPS)';
      alert('تعذر الوصول للموقع، يرجى السماح بصلاحية الموقع أو اختيار المدينة من القائمة.');
    }
  );
});

// Daily Wird Tracker
function updateWirdUI() {
  const bookmark = JSON.parse(localStorage.getItem('kma_wird_bookmark') || '{"surah":1,"name":"الفاتحة"}');
  const completedDays = Number(localStorage.getItem('kma_wird_days') || 0);
  const pct = Math.min(100, Math.round((bookmark.surah / 114) * 100));

  document.getElementById('wirdStatusText').textContent = `آخر توقف: سورة ${bookmark.name} • أيام الالتزام: ${completedDays}`;
  document.getElementById('wirdPercentBadge').textContent = `${pct}%`;
  document.getElementById('wirdProgressFill').style.width = `${Math.max(3, pct)}%`;
}

document.getElementById('resumeWirdBtn').addEventListener('click', () => {
  const bookmark = JSON.parse(localStorage.getItem('kma_wird_bookmark') || '{"surah":1,"name":"الفاتحة"}');
  switchSection('quran');
  document.getElementById('surahSelect').value = bookmark.surah;
  loadSurah(bookmark.surah);
});

document.getElementById('markWirdDoneBtn').addEventListener('click', () => {
  const days = Number(localStorage.getItem('kma_wird_days') || 0) + 1;
  localStorage.setItem('kma_wird_days', days);
  updateWirdUI();
});

// Quran Module
const SURAHS = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];

const surahSelect = document.getElementById('surahSelect');
SURAHS.forEach((name, idx) => {
  const opt = document.createElement('option');
  opt.value = idx + 1;
  opt.textContent = `${idx + 1}. سورة ${name}`;
  surahSelect.appendChild(opt);
});

async function loadSurah(num) {
  const container = document.getElementById('quranTextContainer');
  const audio = document.getElementById('quranAudio');
  container.textContent = 'جارِ تحميل الآيات الكريمة...';
  const padded = String(num).padStart(3, '0');
  audio.src = `https://server8.mp3quran.net/afs/${padded}.mp3`;
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}/quran-uthmani`);
    const data = await res.json();
    if (data.code === 200) {
      container.innerHTML = data.data.ayahs.map(a => `${a.text} <span class="ayah-num">${a.numberInSurah}</span>`).join(' ');
    }
  } catch (e) {
    container.textContent = 'تعذر تحميل النص حالياً، تأكد من اتصالك بالإنترنت.';
  }
}

surahSelect.addEventListener('change', (e) => loadSurah(Number(e.target.value)));
document.getElementById('saveBookmarkBtn').addEventListener('click', () => {
  const num = Number(surahSelect.value);
  const name = SURAHS[num - 1];
  localStorage.setItem('kma_wird_bookmark', JSON.stringify({ surah: num, name }));
  updateWirdUI();
  alert(`تم حفظ سورة ${name} كعلامة توقف لوردك اليومي.`);
});

// Azkar Module
const AZKAR_DATA = {
  "أذكار الصباح": [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَـهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ.", count: 1 },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", count: 3 },
    { text: "بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 }
  ],
  "أذكار المساء": [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَـهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ.", count: 1 },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3 },
    { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.", count: 1 }
  ],
  "أذكار النوم": [
    { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: 1 },
    { text: "سُبْحَانَ اللَّهِ (33) وَالْحَمْدُ لِلَّهِ (33) وَاللَّهُ أَكْبَرُ (34).", count: 1 }
  ]
};

const azkarTabs = document.getElementById('azkarTabs');
const azkarContainer = document.getElementById('azkarContainer');
Object.keys(AZKAR_DATA).forEach((cat, i) => {
  const btn = document.createElement('button');
  btn.className = i === 0 ? 'btn-gold' : 'icon-btn';
  if (i !== 0) { btn.style.color = 'var(--text-main)'; btn.style.borderColor = 'var(--border-hairline)'; }
  btn.textContent = cat;
  btn.onclick = () => {
    azkarTabs.querySelectorAll('button').forEach(b => {
      b.className = 'icon-btn';
      b.style.color = 'var(--text-main)';
      b.style.borderColor = 'var(--border-hairline)';
    });
    btn.className = 'btn-gold';
    btn.style.color = '#111C33';
    renderAzkar(cat);
  };
  azkarTabs.appendChild(btn);
});

function renderAzkar(cat) {
  azkarContainer.innerHTML = AZKAR_DATA[cat].map(item => `
    <div class="card" style="background:var(--bg-elevated); display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
      <p style="font-size:1.05rem; line-height:1.8;">${item.text}</p>
      <button class="btn-gold" onclick="let c=Number(this.dataset.rem); if(c>0){c--; this.dataset.rem=c; this.textContent=c===0?'تم ✓':'التكرار المتبقي: '+c;}" data-rem="${item.count}">التكرار المتبقي: ${item.count}</button>
    </div>
  `).join('');
}

// Tasbih Module
let tasbihCount = 0;
let tasbihTotal = Number(localStorage.getItem('kma_tasbih_total') || 0);
document.getElementById('tasbihTotal').textContent = tasbihTotal;
const tapBtn = document.getElementById('tasbihTapBtn');
tapBtn.addEventListener('click', () => {
  tasbihCount++;
  tasbihTotal++;
  tapBtn.textContent = tasbihCount;
  tapBtn.style.transform = 'scale(0.95)';
  setTimeout(() => tapBtn.style.transform = 'scale(1)', 110);
  document.getElementById('tasbihTotal').textContent = tasbihTotal;
  localStorage.setItem('kma_tasbih_total', tasbihTotal);
});
document.getElementById('tasbihResetBtn').addEventListener('click', () => {
  tasbihCount = 0;
  tapBtn.textContent = '0';
});

// Zakat & Names
document.getElementById('calcZakatBtn').addEventListener('click', () => {
  const val = Number(document.getElementById('zakatInput').value);
  const out = document.getElementById('zakatResult');
  if (val > 0) {
    out.textContent = `مقدار الزكاة الواجب إخراجها (2.5%): ${(val * 0.025).toLocaleString('ar-EG', { maximumFractionDigits: 2 })}`;
  } else {
    out.textContent = 'يرجى إدخال مبلغ صحيح أكبر من الصفر.';
  }
});

const NAMES = ["الرَّحْمَنُ","الرَّحِيمُ","الْمَلِكُ","الْقُدُّوسُ","السَّلَامُ","الْمُؤْمِنُ","الْمُهَيْمِنُ","الْعَزِيزُ","الْجَبَّارُ","الْمُتَكَبِّرُ","الْخَالِقُ","الْبَارِئُ","الْمُصَوِّرُ","الْغَفَّارُ","الْقَهَّارُ","الْوَهَّابُ","الرَّزَّاقُ","الْفَتَّاحُ","الْعَلِيمُ","الْقَابِضُ","الْبَاسِطُ","الْخَافِضُ","الرَّافِعُ","الْمُعِزُّ","الْمُذِلُّ","السَّمِيعُ","الْبَصِيرُ","الْحَكَمُ","الْعَدْلُ","اللَّطِيفُ","الْخَبِيرُ","الْحَلِيمُ","الْعَظِيمُ","الْغَفُورُ","الشَّكُورُ","الْعَلِيُّ","الْكَبِيرُ","الْحَفِيظُ","الْمُقِيتُ","الْحَسِيبُ","الْجَلِيلُ","الْكَرِيمُ","الرَّقِيبُ","الْمُجِيبُ","الْوَاسِعُ","الْحَكِيمُ","الْوَدُودُ","الْمَجِيدُ","الْبَاعِثُ","الشَّهِيدُ","الْحَقُّ","الْوَكِيلُ","الْقَوِيُّ","الْمَتِينُ","الْوَلِيُّ","الْحَمِيدُ","الْمُحْصِي","الْمُبْدِئُ","الْمُعِيدُ","الْمُحْيِي","الْمُمِيتُ","الْحَيُّ","الْقَيُّومُ","الْوَاجِدُ","الْمَاجِدُ","الْوَاحِدُ","الصَّمَدُ","الْقَادِرُ","الْمُقْتَدِرُ","الْمُقَدِّمُ","الْمُؤَخِّرُ","الْأَوَّلُ","الْآخِرُ","الظَّاهِرُ","الْبَاطِنُ","الْوَالِي","الْمُتَعَالِي","الْبَرُّ","التَّوَّابُ","الْمُنْتَقِمُ","الْعَفُوُّ","الرَّءُوفُ","مَالِكُ الْمُلْكِ","ذُو الْجَلَالِ وَالْإِكْرَامِ","الْمُقْسِطُ","الْجَامِعُ","الْغَنِيُّ","الْمُغْنِي","الْمَانِعُ","الضَّارُّ","النَّافِعُ","النُّورُ","الْهَادِي","الْبَدِيعُ","الْبَاقِي","الْوَارِثُ","الرَّشِيدُ","الصَّبُورُ"];
document.getElementById('namesGrid').innerHTML = NAMES.map(n => `
  <div style="background:var(--bg-elevated); border:1px solid var(--border-hairline); border-radius:12px; padding:12px; text-align:center; font-family:'Amiri Quran',serif; font-size:1.35rem; color:var(--text-main);">${n}</div>
`).join('');

// Init
updateWirdUI();
loadSurah(1);
renderAzkar("أذكار الصباح");
