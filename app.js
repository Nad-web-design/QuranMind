
const S = document.getElementById('screen');
const NAV = document.getElementById('bottom-nav');
let isDark = false;
let playing = false;
let activeMood = '1';
let mastered = [];
let currentProfile = 'Profil 1';
let profiles = JSON.parse(localStorage.getItem('profiles')) || {
  'Profil 1': { 
    name: 'Profil 1', 
    sourates: [], 
    mastered: [1, 2, 3],
    favoris: [
      { sourate: 1, verset: 1, ar: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ", fr: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux.", category: "Miséricorde" },
      { sourate: 1, verset: 5, ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", fr: "C'est Toi Seul que nous adorons, et c'est Toi Seul dont nous implorons le secours.", category: "Confiance" },
      { sourate: 2, verset: 2, ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", fr: "Louange à Allah, Seigneur de l'univers.", category: "Gratitude" }
    ],
    notes: [],
    streak: 2,
    lastReadDate: new Date().toDateString(),
    lastSourate: null,
    objectif: 5,
    bestStreak: 2,
    readDays: [new Date().toDateString(), new Date(Date.now() - 86400000).toDateString()]
  }
};

const sourates = [
  {num:1,name:"Al-Fatiha",ar:"الفاتحة",v:7,prog:0},
  {num:2,name:"Al-Baqara",ar:"البقرة",v:286,prog:0},
  {num:3,name:"Al-Imran",ar:"آل عمران",v:200,prog:0},
  {num:4,name:"An-Nisa",ar:"النساء",v:176,prog:0},
  {num:5,name:"Al-Maidah",ar:"المائدة",v:120,prog:0},
  {num:6,name:"Al-An'am",ar:"الأنعام",v:165,prog:0},
  {num:7,name:"Al-A'raf",ar:"الأعراف",v:206,prog:0},
  {num:8,name:"Al-Anfal",ar:"الأنفال",v:75,prog:0},
  {num:9,name:"At-Tawbah",ar:"التوبة",v:129,prog:0},
  {num:10,name:"Yunus",ar:"يونس",v:109,prog:0},
  {num:11,name:"Hud",ar:"هود",v:123,prog:0},
  {num:12,name:"Yusuf",ar:"يوسف",v:111,prog:0},
  {num:13,name:"Ar-Rad",ar:"الرعد",v:43,prog:0},
  {num:14,name:"Ibrahim",ar:"إبراهيم",v:52,prog:0},
  {num:15,name:"Al-Hijr",ar:"الحجر",v:99,prog:0},
  {num:16,name:"An-Nahl",ar:"النحل",v:128,prog:0},
  {num:17,name:"Al-Isra",ar:"الإسراء",v:111,prog:0},
  {num:18,name:"Al-Kahf",ar:"الكهف",v:110,prog:0},
  {num:19,name:"Maryam",ar:"مريم",v:98,prog:0},
  {num:20,name:"Ta-Ha",ar:"طه",v:135,prog:0},
  {num:21,name:"Al-Anbiya",ar:"الأنبياء",v:112,prog:0},
  {num:22,name:"Al-Hajj",ar:"الحج",v:78,prog:0},
  {num:23,name:"Al-Muminun",ar:"المؤمنون",v:118,prog:0},
  {num:24,name:"An-Nur",ar:"النور",v:64,prog:0},
  {num:25,name:"Al-Furqan",ar:"الفرقان",v:77,prog:0},
  {num:26,name:"Ash-Shuara",ar:"الشعراء",v:227,prog:0},
  {num:27,name:"An-Naml",ar:"النمل",v:93,prog:0},
  {num:28,name:"Al-Qasas",ar:"القصص",v:88,prog:0},
  {num:29,name:"Al-Ankabut",ar:"العنكبوت",v:69,prog:0},
  {num:30,name:"Ar-Rum",ar:"الروم",v:60,prog:0},
  {num:31,name:"Luqman",ar:"لقمان",v:34,prog:0},
  {num:32,name:"As-Sajdah",ar:"السجدة",v:30,prog:0},
  {num:33,name:"Al-Ahzab",ar:"الأحزاب",v:73,prog:0},
  {num:34,name:"Saba",ar:"سبأ",v:54,prog:0},
  {num:35,name:"Fatir",ar:"فاطر",v:45,prog:0},
  {num:36,name:"Ya-Sin",ar:"يس",v:83,prog:0},
  {num:37,name:"As-Saffat",ar:"الصافات",v:182,prog:0},
  {num:38,name:"Sad",ar:"ص",v:88,prog:0},
  {num:39,name:"Az-Zumar",ar:"الزمر",v:75,prog:0},
  {num:40,name:"Ghafir",ar:"غافر",v:85,prog:0},
  {num:41,name:"Fussilat",ar:"فصلت",v:54,prog:0},
  {num:42,name:"Ash-Shura",ar:"الشورى",v:53,prog:0},
  {num:43,name:"Az-Zukhruf",ar:"الزخرف",v:89,prog:0},
  {num:44,name:"Ad-Dukhan",ar:"الدخان",v:59,prog:0},
  {num:45,name:"Al-Jathiyah",ar:"الجاثية",v:37,prog:0},
  {num:46,name:"Al-Ahqaf",ar:"الأحقاف",v:35,prog:0},
  {num:47,name:"Muhammad",ar:"محمد",v:38,prog:0},
  {num:48,name:"Al-Fath",ar:"الفتح",v:29,prog:0},
  {num:49,name:"Al-Hujurat",ar:"الحجرات",v:18,prog:0},
  {num:50,name:"Qaf",ar:"ق",v:45,prog:0},
  {num:51,name:"Az-Zariyat",ar:"الذاريات",v:60,prog:0},
  {num:52,name:"At-Tur",ar:"الطور",v:49,prog:0},
  {num:53,name:"An-Najm",ar:"النجم",v:62,prog:0},
  {num:54,name:"Al-Qamar",ar:"القمر",v:55,prog:0},
  {num:55,name:"Ar-Rahman",ar:"الرحمن",v:78,prog:0},
  {num:56,name:"Al-Waqiah",ar:"الواقعة",v:96,prog:0},
  {num:57,name:"Al-Hadid",ar:"الحديد",v:29,prog:0},
  {num:58,name:"Al-Mujadilah",ar:"المجادلة",v:22,prog:0},
  {num:59,name:"Al-Hashr",ar:"الحشر",v:24,prog:0},
  {num:60,name:"Al-Mumtahanah",ar:"الممتحنة",v:13,prog:0},
  {num:61,name:"As-Saff",ar:"الصف",v:14,prog:0},
  {num:62,name:"Al-Jumu'ah",ar:"الجمعة",v:11,prog:0},
  {num:63,name:"Al-Munafiqun",ar:"المنافقون",v:11,prog:0},
  {num:64,name:"At-Taghabun",ar:"التغابن",v:18,prog:0},
  {num:65,name:"At-Talaq",ar:"الطلاق",v:12,prog:0},
  {num:66,name:"At-Tahrim",ar:"التحريم",v:12,prog:0},
  {num:67,name:"Al-Mulk",ar:"الملك",v:30,prog:0},
  {num:68,name:"Al-Qalam",ar:"القلم",v:52,prog:0},
  {num:69,name:"Al-Haqqah",ar:"الحاقة",v:52,prog:0},
  {num:70,name:"Al-Ma'arij",ar:"المعارج",v:44,prog:0},
  {num:71,name:"Nuh",ar:"نوح",v:28,prog:0},
  {num:72,name:"Al-Jinn",ar:"الجن",v:28,prog:0},
  {num:73,name:"Al-Muzzammil",ar:"المزمل",v:20,prog:0},
  {num:74,name:"Al-Muddaththir",ar:"المدثر",v:56,prog:0},
  {num:75,name:"Al-Qiyamah",ar:"القيامة",v:40,prog:0},
  {num:76,name:"Al-Insan",ar:"الإنسان",v:31,prog:0},
  {num:77,name:"Al-Mursalat",ar:"المرسلات",v:50,prog:0},
  {num:78,name:"An-Naba",ar:"النبأ",v:40,prog:0},
  {num:79,name:"An-Nazi'at",ar:"الناعيات",v:46,prog:0},
  {num:80,name:"Abasa",ar:"عبس",v:42,prog:0},
  {num:81,name:"At-Takwir",ar:"التكوير",v:29,prog:0},
  {num:82,name:"Al-Infitar",ar:"الانفطار",v:19,prog:0},
  {num:83,name:"Al-Mutaffifin",ar:"المطففين",v:36,prog:0},
  {num:84,name:"Al-Inshiqaq",ar:"الانشقاق",v:25,prog:0},
  {num:85,name:"Al-Buruj",ar:"البروج",v:22,prog:0},
  {num:86,name:"At-Tariq",ar:"الطارق",v:17,prog:0},
  {num:87,name:"Al-A'la",ar:"الأعلى",v:19,prog:0},
  {num:88,name:"Al-Ghashiyah",ar:"الغاشية",v:26,prog:0},
  {num:89,name:"Al-Fajr",ar:"الفجر",v:30,prog:0},
  {num:90,name:"Al-Balad",ar:"البلد",v:20,prog:0},
  {num:91,name:"Ash-Shams",ar:"الشمس",v:15,prog:0},
  {num:92,name:"Al-Layl",ar:"الليل",v:21,prog:0},
  {num:93,name:"Ad-Duha",ar:"الضحى",v:11,prog:0},
  {num:94,name:"Ash-Sharh",ar:"الشرح",v:8,prog:0},
  {num:95,name:"At-Tin",ar:"التين",v:8,prog:0},
  {num:96,name:"Al-Alaq",ar:"العلق",v:19,prog:0},
  {num:97,name:"Al-Qadr",ar:"القدر",v:5,prog:0},
  {num:98,name:"Al-Bayyinah",ar:"البينة",v:8,prog:0},
  {num:99,name:"Az-Zilzal",ar:"الزلزلة",v:8,prog:0},
  {num:100,name:"Al-Adiyat",ar:"العاديات",v:11,prog:0},
  {num:101,name:"Al-Qari'ah",ar:"القارعة",v:11,prog:0},
  {num:102,name:"At-Takathur",ar:"التكاثر",v:8,prog:0},
  {num:103,name:"Al-Asr",ar:"العصر",v:3,prog:0},
  {num:104,name:"Al-Humazah",ar:"الهمزة",v:9,prog:0},
  {num:105,name:"Al-Fil",ar:"الفيل",v:5,prog:0},
  {num:106,name:"Quraysh",ar:"قريش",v:4,prog:0},
  {num:107,name:"Al-Ma'un",ar:"الماعون",v:7,prog:0},
  {num:108,name:"Al-Kawthar",ar:"الكوثر",v:3,prog:0},
  {num:109,name:"Al-Kafirun",ar:"الكافرون",v:6,prog:0},
  {num:110,name:"An-Nasr",ar:"النصر",v:3,prog:0},
  {num:111,name:"Al-Masad",ar:"المسد",v:5,prog:0},
  {num:112,name:"Al-Ikhlas",ar:"الإخلاص",v:4,prog:0},
  {num:113,name:"Al-Falaq",ar:"الفلق",v:5,prog:0},
  {num:114,name:"An-Nas",ar:"الناس",v:6,prog:0},
];

const versets = [
  {num:1,ar:"بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",fr:"Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux."},
  {num:2,ar:"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",fr:"Louange à Allah, Seigneur de l'univers."},
  {num:3,ar:"الرَّحْمَنِ الرَّحِيمِ",fr:"Le Tout Miséricordieux, le Très Miséricordieux."},
  {num:4,ar:"مَالِكِ يَوْمِ الدِّينِ",fr:"Maître du Jour de la rétribution."},
  {num:5,ar:"إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",fr:"C'est Toi Seul que nous adorons, et c'est Toi Seul dont nous implorons le secours."},
  {num:6,ar:"اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",fr:"Guide-nous dans le droit chemin."},
  {num:7,ar:"صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ",fr:"Le chemin de ceux que Tu as comblés de faveurs."},
];

function toggleTheme() {
  isDark = !isDark;
  document.body.classList.toggle('light', !isDark);
  document.getElementById('phone').classList.toggle('light', !isDark);
}

function go(screen, data) {
  if (screen === 'splash') { NAV.classList.add('hidden'); }
  else { NAV.classList.remove('hidden'); }
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.s === screen);
  });
  if (screen === 'splash') renderSplash();
  else if (screen === 'home') renderHome();
  else if (screen === 'lecture') renderLecture(data || sourates[0]);
  else if (screen === 'progres') renderProgres();
  else if (screen === 'favoris') renderFavoris();
  else if (screen === 'journal') renderJournal();
}

function renderSplash() {
  const profileList = Object.keys(profiles).map(pName => `
    <div class="profile-card" onclick="switchProfile('${pName}')">
      <div class="profile-info">
        <div class="profile-name">${pName}</div>
        <small>${profiles[pName].mastered ? profiles[pName].mastered.length : 0} versets maîtrisés</small>
      </div>
      <button class="delete-btn" onclick="event.stopPropagation();deleteProfile('${pName}')">🗑️</button>
    </div>`).join('');

  S.innerHTML = `
  <div class="screen splash">
    <button class="theme-toggle" onclick="toggleTheme()">${isDark ? '☀️' : '🌙'}</button>
    <div class="logo-box">📖</div>
    <h1>Mon Cahier du Coran</h1>
    <p class="bismillah">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
    <p class="sub">Au nom d'Allah, le Tout Miséricordieux</p>
    <div class="profiles-container">
      <h3 style="color:var(--text);margin-bottom:12px;font-size:14px">Mes Profils</h3>
      ${profileList}
    </div>
    <button class="btn-gold" onclick="createProfile()">➕ Créer un profil</button>
    <p class="splash-user">Profil actif: <b>${currentProfile}</b></p>
  </div>`;
}

function createProfile() {
  const name = prompt('Nom du profil:');
  if (name && name.trim()) {
    if (profiles[name.trim()]) {
      alert('Ce profil existe déjà!');
    } else {
      profiles[name.trim()] = { 
        name: name.trim(), 
        sourates: [], 
        mastered: [],
        favoris: [],
        notes: [],
        streak: 0,
        lastReadDate: null,
        lastSourate: null,
        objectif: 5
      };
      saveProfiles();
      switchProfile(name.trim());
    }
  }
}

function switchProfile(name) {
  currentProfile = name;
  mastered = profiles[name].mastered || [];
  updateStreak();
  go('home');
}

function updateStreak() {
  const today = new Date().toDateString();
  const lastRead = profiles[currentProfile].lastReadDate;
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  
  if (lastRead === today) return;
  if (lastRead === yesterday) {
    profiles[currentProfile].streak = (profiles[currentProfile].streak || 0) + 1;
  } else {
    profiles[currentProfile].streak = 1;
  }
  
  // Mettre à jour le meilleur record
  if (profiles[currentProfile].streak > (profiles[currentProfile].bestStreak || 0)) {
    profiles[currentProfile].bestStreak = profiles[currentProfile].streak;
  }
  
  profiles[currentProfile].lastReadDate = today;
  saveProfiles();
}

function deleteProfile(name) {
  if (Object.keys(profiles).length <= 1) {
    alert('Vous devez garder au moins un profil!');
    return;
  }
  if (confirm(`Supprimer le profil "${name}"?`)) {
    delete profiles[name];
    if (currentProfile === name) {
      currentProfile = Object.keys(profiles)[0];
      mastered = profiles[currentProfile].mastered || [];
    }
    saveProfiles();
    renderSplash();
  }
}

function saveProfiles() {
  profiles[currentProfile].mastered = mastered;
  profiles[currentProfile].favoris = profiles[currentProfile].favoris || [];
  profiles[currentProfile].notes = profiles[currentProfile].notes || {};
  localStorage.setItem('profiles', JSON.stringify(profiles));
}

function renderHome() {
  const list = sourates.map(s => `
    <button class="sourate-item" onclick='go("lecture", ${JSON.stringify(s)})'>
      <div class="s-num ${s.prog === 100 ? 'done' : ''}">${s.num}</div>
      <div class="s-info">
        <div class="s-row">
          <span class="s-name">${s.name}</span>
          <span class="s-ar">${s.ar}</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="s-prog-bar"><div class="s-prog-fill ${s.prog === 100 ? 'done' : ''}" style="width:${s.prog}%"></div></div>
          <span class="s-pct">${s.prog}%</span>
        </div>
      </div>
    </button>`).join('');

  S.innerHTML = `
  <div class="screen">
    <div class="home-header">
      <div class="home-top">
        <div><p>Salam, <b style="color:var(--gold)">${currentProfile} 👋</b></p><h2>Mes Sourates</h2></div>
        <button class="theme-toggle" style="position:static" onclick="toggleTheme()">${isDark ? '☀️' : '🌙'}</button>
      </div>
      <div class="stats-row">
        <div class="streak-card"><span class="fire">🔥</span><div><b>${profiles[currentProfile].streak || 0} jours</b><small>Série en cours</small></div></div>
        <div class="goal-card" onclick="changeObjectif()"><p>Objectif du jour</p><div class="prog-bar"><div class="prog-fill" style="width:${Math.min(100, (mastered.length / (profiles[currentProfile].objectif || 5)) * 100)}%"></div></div><small>${Math.min(mastered.length, profiles[currentProfile].objectif || 5)} / ${profiles[currentProfile].objectif || 5} versets</small></div>
      </div>
      ${profiles[currentProfile].lastSourate ? `<button class="resume-btn" onclick='go("lecture", ${JSON.stringify(profiles[currentProfile].lastSourate)})'>
        <div class="left"><p>▶ Reprendre</p><b>${profiles[currentProfile].lastSourate.name}</b></div>
        <span style="color:var(--green);font-size:20px">→</span>
      </button>` : ''}
    </div>
    <div class="search-bar"><span>🔍</span><input placeholder="Rechercher une sourate..." oninput="filterSourates(this.value)"></div>
    <div class="sourate-list" id="sourate-list">${list}</div>
  </div>`;
  
  window.editObjectif = () => {
    const newObj = prompt('Quel est ton objectif quotidien (nombre de versets)?', profiles[currentProfile].objectif || 5);
    if (newObj && !isNaN(newObj) && newObj > 0) {
      profiles[currentProfile].objectif = parseInt(newObj);
      saveProfiles();
      renderHome();
    }
  };
}

function changeObjectif() {
  const newObj = prompt('Quel est ton objectif quotidien?', profiles[currentProfile].objectif || 5);
  if (newObj && !isNaN(newObj) && newObj > 0) {
    profiles[currentProfile].objectif = parseInt(newObj);
    saveProfiles();
    renderHome();
  }
}

function filterSourates(q) {
  const list = sourates.filter(s => s.name.toLowerCase().includes(q.toLowerCase()) || s.ar.includes(q));
  document.getElementById('sourate-list').innerHTML = list.map(s => `
    <button class="sourate-item" onclick='go("lecture", ${JSON.stringify(s)})'>
      <div class="s-num ${s.prog === 100 ? 'done' : ''}">${s.num}</div>
      <div class="s-info">
        <div class="s-row"><span class="s-name">${s.name}</span><span class="s-ar">${s.ar}</span></div>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="s-prog-bar"><div class="s-prog-fill ${s.prog === 100 ? 'done' : ''}" style="width:${s.prog}%"></div></div>
          <span class="s-pct">${s.prog}%</span>
        </div>
      </div>
    </button>`).join('');
}

function renderLecture(s) {
  let showTrad = true;
  let activeTab = 'lecture';
  let activeV = 1;
  let revisionRevealed = {};
  
  // Mémoriser la sourate
  profiles[currentProfile].lastSourate = s;
  
  // Tracker le jour lu pour la heatmap
  const today = new Date().toDateString();
  if (!profiles[currentProfile].readDays) {
    profiles[currentProfile].readDays = [];
  }
  if (!profiles[currentProfile].readDays.includes(today)) {
    profiles[currentProfile].readDays.push(today);
  }
  
  saveProfiles();
  
  // Charger les versets via l'API Quran Cloud
  let versetsData = [];
  let isLoadingVersets = true;
  
  function build() {
    const favoris = profiles[currentProfile].favoris || [];
    
    // Afficher un écran de chargement si les versets se chargent
    if (isLoadingVersets || versetsData.length === 0) {
      S.innerHTML = `
      <div class="screen">
        <div style="padding:40px 20px;text-align:center">
          <div style="font-size:48px;margin-bottom:16px">📖</div>
          <p style="color:var(--text);font-weight:600;margin-bottom:8px">Chargement de la sourate...</p>
          <p style="color:var(--muted);font-size:14px">${s.name}</p>
        </div>
      </div>
      `;
      return;
    }
    
    let vList = '';
    if (activeTab === 'lecture') {
      vList = versetsData.map(v => {
        const isFav = favoris.some(f => f.sourate === s.num && f.verset === v.num);
        return `
        <div class="verset-card ${activeV === v.num ? 'active' : ''}" onclick="setActiveV(${v.num})">
          <div class="verset-top">
            <div class="v-num ${activeV === v.num ? 'active' : ''}">${v.num}</div>
            <div style="display:flex;gap:8px">
              <button class="fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation();toggleFavoris(${s.num}, ${v.num})">${isFav ? '⭐' : '☆'}</button>
              <button class="check-btn ${mastered.includes(v.num) ? 'done' : ''}" onclick="event.stopPropagation();toggleMastered(${v.num})">${mastered.includes(v.num) ? '✅' : '○'}</button>
            </div>
          </div>
          <p class="v-arabic">${v.ar}</p>
          ${showTrad ? `<p class="v-trad">${v.fr}</p>` : ''}
        </div>`;
      }).join('');
    } else if (activeTab === 'revision') {
      vList = versetsData.map(v => {
        const isRevealed = revisionRevealed[v.num];
        return `
        <div class="verset-card revision-card ${isRevealed ? 'revealed' : ''}">
          <div class="verset-top">
            <div class="v-num">${v.num}</div>
            <button class="check-btn ${mastered.includes(v.num) ? 'done' : ''}" onclick="event.stopPropagation();toggleMastered(${v.num})">${mastered.includes(v.num) ? '✅' : '○'}</button>
          </div>
          <p class="v-arabic">${v.ar}</p>
          <button class="reveal-btn" onclick="toggleReveal(${v.num})" style="width:100%;margin-top:10px;background:rgba(30,136,229,.1);border:1px solid rgba(30,136,229,.3);border-radius:8px;padding:8px;color:var(--gold);font-size:12px;cursor:pointer;font-weight:600">${isRevealed ? '✓ Voir la traduction' : '? Voir la traduction'}</button>
          ${isRevealed ? `<p class="v-trad" style="margin-top:10px">${v.fr}</p>` : ''}
        </div>`;
      }).join('');
    }

    S.innerHTML = `
    <div class="screen">
      <div class="lecture-header">
        <button class="back-btn" onclick="go('home')">←</button>
        <div><h3>${s.name}</h3><small>${s.v} versets • Mecquoise</small></div>
        <span class="s-ar-big">${s.ar}</span>
      </div>
      <div class="lecture-tabs">
        <button class="tab-btn ${activeTab === 'lecture' ? 'active' : ''}" onclick="switchTab('lecture')">🌍 Traduction</button>
        <button class="tab-btn ${activeTab === 'revision' ? 'active' : ''}" onclick="switchTab('revision')">🧠 Révision</button>
      </div>
      <div class="verset-list">${vList}</div>
    </div>`;

    window.toggleTrad = () => { showTrad = !showTrad; build(); };
    window.switchTab = (tab) => { activeTab = tab; build(); };
    window.toggleReveal = (n) => { revisionRevealed[n] = !revisionRevealed[n]; build(); };
    window.setActiveV = (n) => { activeV = n; build(); };
    window.toggleMastered = (n) => { mastered = mastered.includes(n) ? mastered.filter(x => x !== n) : [...mastered, n]; saveProfiles(); build(); };
  }
  
  // Afficher le spinner de chargement
  build();
  
  // Charger les versets depuis l'API
  fetch(`https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${s.num}`)
    .then(r => r.json())
    .then(data => {
      if (data.verses) {
        versetsData = data.verses.map(v => {
          const verseNum = v.verse_key.split(':')[1]; // ex: "1:5" -> 5
          return {
            num: verseNum,
            ar: v.text_uthmani,
            fr: `[Verset ${verseNum}]` // Placeholder - voir traduction en ligne
          };
        });
      }
      isLoadingVersets = false;
      build();
    })
    .catch(err => {
      console.error('Erreur chargement versets:', err);
      // Fallback: créer des placeholders
      versetsData = Array.from({length: s.v}, (_, i) => ({
        num: i + 1,
        ar: `[الآية ${i + 1}]`,
        fr: `Verset ${i + 1}`
      }));
      isLoadingVersets = false;
      build();
    });
}

function toggleFavoris(sourate, verset) {
  const favoris = profiles[currentProfile].favoris || [];
  const index = favoris.findIndex(f => f.sourate === sourate && f.verset === verset);
  if (index > -1) {
    favoris.splice(index, 1);
  } else {
    const v = versetsData.find(ve => ve.num === verset);
    const detectedCategory = detectCategory(v.ar, v.fr);
    favoris.push({ sourate, verset, ar: v.ar, fr: v.fr, category: detectedCategory });
  }
  profiles[currentProfile].favoris = favoris;
  saveProfiles();
  renderLecture(sourates.find(s => s.num === sourate));
}

function setFavCategory(sourate, verset, category) {
  const favoris = profiles[currentProfile].favoris || [];
  const fav = favoris.find(f => f.sourate === sourate && f.verset === verset);
  if (fav) {
    fav.category = category || null;
    profiles[currentProfile].favoris = favoris;
    saveProfiles();
    renderFavoris();
  }
}

function copyFavori(sourate, verset) {
  const favoris = profiles[currentProfile].favoris || [];
  const fav = favoris.find(f => f.sourate === sourate && f.verset === verset);
  if (fav) {
    const text = `Sourate ${sourate}, Verset ${verset}\n\n${fav.ar}\n\n${fav.fr}`;
    navigator.clipboard.writeText(text).then(() => {
      alert('✅ Verset copié!');
    }).catch(() => {
      alert('Erreur lors de la copie');
    });
  }
}

function playVersetAudio(arabicText) {
  // Utiliser l'API Web Speech pour lire le texte arabe
  const utterance = new SpeechSynthesisUtterance(arabicText);
  utterance.lang = 'ar-SA';
  utterance.rate = 0.8;
  speechSynthesis.speak(utterance);
}

function getWeekActivity() {
  const today = new Date();
  const days = [];
  const labels = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  
  // Récupérer les 7 derniers jours en commençant par Lundi
  // Trouver le lundi de cette semaine
  let mondayDate = new Date(today);
  const dayOfWeek = today.getDay();
  const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1); // Ajuste pour que lundi = 1
  mondayDate.setDate(diff);
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(mondayDate);
    date.setDate(date.getDate() + i);
    const dateStr = date.toDateString();
    
    // Vérifier si c'est un jour de lecture
    const readDays = profiles[currentProfile].readDays || [];
    const isActive = readDays.includes(dateStr);
    
    days.push({
      label: labels[i],
      date: dateStr,
      active: isActive
    });
  }
  
  return days;
}

function calculateAssiduity() {
  // Initialiser le compteur d'assiduité s'il n'existe pas
  if (!profiles[currentProfile].readDays) {
    profiles[currentProfile].readDays = [];
  }
  
  const readDays = profiles[currentProfile].readDays;
  const today = new Date().toDateString();
  
  // Ajouter aujourd'hui si on a lu et que ce n'est pas déjà compté
  if (mastered.length > 0 && !readDays.includes(today)) {
    readDays.push(today);
    saveProfiles();
  }
  
  // Compter les jours uniques de lecture
  const totalDays = readDays.length;
  
  // Calculer la série actuelle (jours consécutifs)
  const currentStreak = profiles[currentProfile].streak || 0;
  
  return {
    totalDays: totalDays,
    currentStreak: currentStreak,
    consistency: Math.round((totalDays / Math.max(1, Math.round((new Date() - new Date(profiles[currentProfile].lastReadDate || new Date())) / (1000 * 60 * 60 * 24)) + 1)) * 100)
  };
}

function renderProgres() {
  const profile = profiles[currentProfile];
  const streak = profile.streak || 0;
  const bestStreak = profile.bestStreak || streak;
  const versetsAppris = (profile.mastered || []).length;
  const percentageCoran = Math.round((versetsAppris / 6236) * 100);
  
  // Compter les sourates où TOUS les versets sont maîtrisés
  const sourateMaitrises = sourates.filter(s => {
    const sourateMastered = versets.filter(v => v.num <= s.v);
    return sourateMastered.every(v => (profile.mastered || []).includes(v.num));
  }).length;
  
  const readDays = profile.readDays || [];
  const heatmapData = generateHeatmap(readDays);
  const weekActivity = getWeekActivity();
  
  S.innerHTML = `
  <div class="screen">
    <div class="page-header"><h2>Mes Progrès</h2><p>Ton parcours d'apprentissage</p></div>
    <div class="page-scroll">
      <!-- Statistiques principales en haut -->
      <div class="stats-grid">
        <div class="stat-card">
          <p>📖 Versets appris</p>
          <b>${versetsAppris}</b>
          <small>au total</small>
        </div>
        <div class="stat-card">
          <p>✨ Sourates maîtrisées</p>
          <b>${sourateMaitrises}</b>
          <small>/ 114</small>
        </div>
        <div class="stat-card">
          <p>🎯 Coran lu</p>
          <b>${percentageCoran}%</b>
          <small>${percentageCoran === 0 ? 'Tu as commencé!' : 'complété'}</small>
        </div>
      </div>
      
      <!-- Série et Meilleur Record fusionnés -->
      <div class="section-card" style="text-align:center;margin-bottom:16px">
        <h4 style="color:var(--gold);margin-bottom:12px">🔥 Ta Série</h4>
        <div style="display:flex;justify-content:center;align-items:center;gap:24px">
          <div>
            <div style="font-size:32px;font-weight:bold;color:var(--primary)">${streak}</div>
            <p style="font-size:12px;color:var(--muted)">jours actuels</p>
          </div>
          <div style="font-size:20px;color:var(--muted)">/</div>
          <div>
            <div style="font-size:32px;font-weight:bold;color:var(--gold)">${bestStreak}</div>
            <p style="font-size:12px;color:var(--muted)">meilleur record</p>
          </div>
        </div>
      </div>
      ${streak < bestStreak ? `<div class="section-card" style="background:rgba(255,193,7,.1);border:1px solid rgba(255,193,7,.3);text-align:center;margin-bottom:16px"><p style="color:var(--gold);font-size:13px;font-weight:600">💪 Continue, tu peux battre ton record!</p></div>` : ''}
      
      <!-- Activité de la semaine -->
      <div class="section-card">
        <h4>📅 Activité de cette semaine</h4>
        <div class="week-grid">
          ${weekActivity.map(day => `
          <div class="day-item">
            <div class="day-box ${day.active ? 'done' : ''}">${day.active ? '✅' : '⬜'}</div>
            <span class="day-lbl">${day.label}</span>
          </div>`).join('')}
        </div>
      </div>
      
      <!-- Heatmap 90 jours -->
      <div class="section-card">
        <h4>📊 Assiduité (90 derniers jours)</h4>
        <p style="color:var(--muted);font-size:12px;margin-bottom:12px">Total: ${readDays.length} jour${readDays.length > 1 ? 's' : ''} lu${readDays.length > 1 ? 's' : ''}</p>
        <div style="display:grid;grid-template-columns:repeat(13, 1fr);gap:4px;margin-bottom:12px">
          ${heatmapData.map(day => `
            <div style="width:20px;height:20px;border-radius:4px;background:${day.color};border:1px solid ${day.borderColor};cursor:pointer;transition:all .2s" title="${day.date}: ${day.active ? '✓ Lu' : 'Non lu'}"></div>
          `).join('')}
        </div>
        <div style="display:flex;gap:12px;font-size:11px;color:var(--muted)">
          <div style="display:flex;align-items:center;gap:4px"><div style="width:12px;height:12px;background:rgba(30,136,229,.2);border-radius:2px"></div>Moins</div>
          <div style="display:flex;align-items:center;gap:4px"><div style="width:12px;height:12px;background:rgba(30,136,229,.4);border-radius:2px"></div></div>
          <div style="display:flex;align-items:center;gap:4px"><div style="width:12px;height:12px;background:rgba(30,136,229,.6);border-radius:2px"></div></div>
          <div style="display:flex;align-items:center;gap:4px"><div style="width:12px;height:12px;background:var(--gold);border-radius:2px"></div>Plus</div>
        </div>
      </div>
      
      <!-- Badges obtenus -->
      <div class="section-card">
        <h4>🏆 Badges obtenus</h4>
        <div class="badges">
          ${streak >= 1 ? `<div class="badge badge-unlocked">🔥 ${streak} jour${streak > 1 ? 's' : ''}</div>` : `<div class="badge">🔥 Série</div>`}
          ${streak < 7 && streak >= 1 ? `<div class="badge" style="opacity:0.6"><small>Plus que ${7 - streak} jour${7 - streak > 1 ? 's' : ''} pour le badge 🎖️</small></div>` : ''}
          
          ${versetsAppris >= 1 ? `<div class="badge badge-unlocked">📖 ${versetsAppris} verset${versetsAppris > 1 ? 's' : ''}</div>` : `<div class="badge">📖 Versets</div>`}
          ${versetsAppris < 50 && versetsAppris >= 1 ? `<div class="badge" style="opacity:0.6"><small>Plus que ${50 - versetsAppris} versets pour 🌟</small></div>` : ''}
          
          ${sourateMaitrises >= 1 ? `<div class="badge badge-unlocked">✨ ${sourateMaitrises} sourate${sourateMaitrises > 1 ? 's' : ''}</div>` : `<div class="badge">✨ Sourates</div>`}
          ${sourateMaitrises < 10 && sourateMaitrises >= 1 ? `<div class="badge" style="opacity:0.6"><small>Plus que ${10 - sourateMaitrises} sourates pour 💎</small></div>` : ''}
          
          ${(profile.favoris || []).length >= 1 ? `<div class="badge badge-unlocked">⭐ ${(profile.favoris || []).length} favori${(profile.favoris || []).length > 1 ? 's' : ''}</div>` : `<div class="badge">⭐ Favoris</div>`}
          
          ${streak >= 7 ? `<div class="badge badge-gold">🎖️ 7 jours consécutifs!</div>` : ''}
          ${versetsAppris >= 50 ? `<div class="badge badge-gold">🌟 50 versets!</div>` : ''}
          ${versetsAppris >= 100 ? `<div class="badge badge-gold">👑 100 versets!</div>` : ''}
          ${sourateMaitrises >= 10 ? `<div class="badge badge-gold">💎 10 sourates!</div>` : ''}
        </div>
      </div>
      
      <!-- Résumé -->
      <div class="section-card">
        <h4>📊 Résumé</h4>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,136,229,.05);border-radius:10px">
            <span style="color:var(--text);font-size:13px">Moyenne par jour</span>
            <b style="color:var(--gold)">${Math.round(versetsAppris / Math.max(streak, 1))}</b>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,136,229,.05);border-radius:10px">
            <span style="color:var(--text);font-size:13px">Progression globale</span>
            <b style="color:var(--gold)">${percentageCoran === 0 ? '🌱 Tu as commencé!' : percentageCoran + '% du Coran'}</b>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,136,229,.05);border-radius:10px">
            <span style="color:var(--text);font-size:13px">Objectif du jour</span>
            <b style="color:var(--gold)">${Math.min(versetsAppris, profile.objectif || 5)} / ${profile.objectif || 5}</b>
          </div>
        </div>
      </div>
      
    </div>
  </div>`;
}

function generateHeatmap(readDays) {
  const heatmap = [];
  const today = new Date();
  
  // Générer 90 jours
  for (let i = 89; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toDateString();
    const isRead = readDays.includes(dateStr);
    
    // Couleur basée sur l'intensité
    let color = 'rgba(30,136,229,.1)';
    let borderColor = 'rgba(30,136,229,.2)';
    
    if (isRead) {
      color = 'var(--gold)';
      borderColor = 'var(--gold)';
    }
    
    heatmap.push({
      date: dateStr,
      active: isRead,
      color: color,
      borderColor: borderColor
    });
  }
  
  return heatmap;
}

function detectCategory(arabicText, frenchText) {
  // Dictionnaire de mots-clés avec leurs catégories
  const keywords = {
    'Miséricorde': ['miséricorde', 'miséricordieux', 'compassion', 'pitié', 'clément'],
    'Patience': ['patience', 'patient', 'persévérance', 'endurance', 'épreuve'],
    'Espoir': ['espoir', 'promesse', 'succès', 'victoire', 'réussi'],
    'Protection': ['protection', 'protège', 'garde', 'sauvegarde', 'refuge', 'gardien'],
    'Sagesse': ['sagesse', 'sage', 'science', 'connaissance', 'compréhension', 'discernement'],
    'Gratitude': ['gratitude', 'gratuit', 'grâce', 'reconnaissance', 'remerciment'],
    'Pardon': ['pardon', 'pardonne', 'excused', 'absolution', 'repentance', 'péchés'],
    'Amour': ['amour', 'aimer', 'tendresse', 'affection', 'cœur'],
    'Justice': ['justice', 'juste', 'équité', 'jugement', 'équitable'],
    'Confiance': ['confiance', 'confier', 'croyance', 'foi', 'croit']
  };
  
  const textLower = (arabicText + ' ' + frenchText).toLowerCase();
  
  for (const [category, words] of Object.entries(keywords)) {
    if (words.some(word => textLower.includes(word))) {
      return category;
    }
  }
  
  return null;
}

function renderFavoris() {
  const favs = profiles[currentProfile].favoris || [];
  
  // Grouper par sourate
  const groupedBySourate = {};
  favs.forEach(f => {
    if (!groupedBySourate[f.sourate]) {
      groupedBySourate[f.sourate] = [];
    }
    groupedBySourate[f.sourate].push(f);
  });
  
  // Trier les sourates
  const sortedSourates = Object.keys(groupedBySourate).sort((a, b) => parseInt(a) - parseInt(b));
  
  // Filtre par catégorie
  const selectedCategory = sessionStorage.getItem('favCategory') || 'Tous';
  
  // Extraire les catégories uniques
  const allCategories = new Set();
  favs.forEach(f => {
    if (f.category) allCategories.add(f.category);
  });
  const uniqueCategories = Array.from(allCategories).sort();
  
  const categoryButtons = `
    <div style="display:flex;gap:8px;padding:12px 20px;overflow-x:auto;border-bottom:1px solid var(--border)">
      <button class="category-btn ${selectedCategory === 'Tous' ? 'active' : ''}" onclick="filterFavCategory('Tous')" style="background:${selectedCategory === 'Tous' ? 'var(--gold)' : 'var(--card-light)'};color:${selectedCategory === 'Tous' ? '#fff' : 'var(--text)'};border:none;border-radius:10px;padding:8px 14px;cursor:pointer;font-size:12px;font-weight:600;white-space:nowrap">Tous</button>
      ${uniqueCategories.map(cat => `
      <button class="category-btn ${selectedCategory === cat ? 'active' : ''}" onclick="filterFavCategory('${cat}')" style="background:${selectedCategory === cat ? 'var(--gold)' : 'var(--card-light)'};color:${selectedCategory === cat ? '#fff' : 'var(--text)'};border:none;border-radius:10px;padding:8px 14px;cursor:pointer;font-size:12px;font-weight:600;white-space:nowrap">${cat}</button>
      `).join('')}
    </div>
  `;
  
  const favList = sortedSourates.map(sourateNum => {
    const sourateFavs = groupedBySourate[sourateNum];
    const sourate = sourates.find(s => s.num === parseInt(sourateNum));
    
    // Filtrer par catégorie
    const filtered = selectedCategory === 'Tous' ? sourateFavs : sourateFavs.filter(f => f.category === selectedCategory);
    
    if (filtered.length === 0) return '';
    
    return `
      <div style="margin-bottom:20px">
        <h4 style="color:var(--gold);padding:12px 0;font-size:14px;border-bottom:2px solid var(--border)">
          Sourate ${sourate.num}: ${sourate.name} (${filtered.length} verset${filtered.length > 1 ? 's' : ''})
        </h4>
        ${filtered.map(f => `
          <div class="fav-card">
            <div class="fav-top">
              <div>
                <span class="fav-tag">V.${f.verset}</span>
                ${f.category ? `<span class="fav-category" style="margin-left:8px;background:rgba(30,136,229,.2);color:var(--gold);font-size:11px;padding:2px 8px;border-radius:6px">${f.category}</span>` : ''}
              </div>
              <div style="display:flex;gap:6px">
                <button onclick="copyFavori(${f.sourate}, ${f.verset})" style="background:none;border:none;cursor:pointer;font-size:16px" title="Copier">📋</button>
                <button onclick="playVersetAudio('${f.ar}')" style="background:none;border:none;cursor:pointer;font-size:16px" title="Écouter">🔊</button>
                <button onclick="removeFavoris(${f.sourate}, ${f.verset})" style="background:none;border:none;cursor:pointer;font-size:16px" title="Supprimer">🗑️</button>
              </div>
            </div>
            <p class="fav-arabic">${f.ar}</p>
            <p class="fav-trad">${f.fr}</p>
            <div style="display:flex;gap:8px;margin-top:10px">
              <button class="read-btn" onclick='go("lecture", ${JSON.stringify(sourate)})' style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:10px;font-weight:600;cursor:pointer;font-size:13px">📖 Lire</button>
              <select class="category-select" onchange="setFavCategory(${f.sourate}, ${f.verset}, this.value)" style="flex:1;background:var(--card-light);color:var(--text);border:1px solid var(--border);border-radius:10px;padding:10px;font-size:12px;cursor:pointer">
                <option value="">Auto-détect</option>
                ${uniqueCategories.map(cat => `<option value="${cat}" ${f.category === cat ? 'selected' : ''}>${cat}</option>`).join('')}
              </select>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }).filter(s => s).join('');
  
  S.innerHTML = `
  <div class="screen">
    <div class="page-header"><h2>Mes Favoris</h2><p>${favs.length} verset${favs.length !== 1 ? 's' : ''} sauvegardé${favs.length !== 1 ? 's' : ''}</p></div>
    ${favs.length === 0 ? '<p style="color:var(--muted);text-align:center;padding:32px 20px">Aucun verset en favori pour le moment. ⭐</p>' : categoryButtons}
    <div class="page-scroll">
      ${favList || '<p style="color:var(--muted);text-align:center;padding:32px 20px">Aucun favori dans cette catégorie.</p>'}
    </div>
  </div>`;
  
  window.filterFavCategory = (cat) => {
    sessionStorage.setItem('favCategory', cat);
    renderFavoris();
  };
}

function removeFavoris(sourate, verset) {
  const favoris = profiles[currentProfile].favoris || [];
  const index = favoris.findIndex(f => f.sourate === sourate && f.verset === verset);
  if (index > -1) {
    favoris.splice(index, 1);
    profiles[currentProfile].favoris = favoris;
    saveProfiles();
    renderFavoris();
  }
}

function renderJournalTabs() {
  // Recharger les profils depuis localStorage
  const storedProfiles = localStorage.getItem('profiles');
  if (storedProfiles) {
    profiles = JSON.parse(storedProfiles);
  }
  
  const activeTab = sessionStorage.getItem('journalTab') || 'infos';
  const profile = profiles[currentProfile];
  const lastSourate = profile.lastSourate;
  const sourateName = lastSourate ? `${lastSourate.num} - ${lastSourate.name}` : 'Sélectionne une sourate';
  
  const contentDiv = document.getElementById('journal-content');
  if (!contentDiv) return;
  
  const note = profile.notes[sourateName] || {};
  
  // Calculer la progression des onglets
  const tabs = ['infos', 'contexte', 'texte', 'comprehension', 'motscles', 'impact', 'priere', 'suivi'];
  const currentTabIndex = tabs.indexOf(activeTab);
  const progressionPercent = Math.round(((currentTabIndex + 1) / tabs.length) * 100);
  
  contentDiv.innerHTML = `
    <!-- Barre de progression des onglets -->
    <div style="padding:20px;background:var(--card);border-bottom:1px solid var(--border)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <div style="display:flex;align-items:center;gap:12px">
          <button onclick="switchJournalView('fiches')" style="background:var(--card-light);color:var(--text);border:none;border-radius:8px;padding:8px 12px;cursor:pointer;font-weight:600;font-size:12px">⬅️ Mes Fiches</button>
          <span style="color:var(--text);font-weight:600;font-size:13px">Progression: ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</span>
        </div>
        <span style="color:var(--gold);font-weight:700;font-size:13px">${progressionPercent}%</span>
      </div>
      <div style="background:var(--card-light);border-radius:8px;height:6px;overflow:hidden">
        <div style="background:linear-gradient(90deg, var(--gold) 0%, #FFD700 100%);height:100%;width:${progressionPercent}%;transition:width .4s ease-out;border-radius:8px"></div>
      </div>
      <div style="display:flex;gap:4px;margin-top:12px;justify-content:space-between;font-size:11px">
        ${tabs.map((tab, idx) => `
          <span style="color:${idx <= currentTabIndex ? 'var(--gold)' : 'var(--muted)'};font-weight:${idx <= currentTabIndex ? '700' : '500'}">
            ${tab === 'infos' ? '📌' : tab === 'contexte' ? '📖' : tab === 'texte' ? '📝' : tab === 'comprehension' ? '💡' : tab === 'motscles' ? '📚' : tab === 'impact' ? '❤️' : tab === 'priere' ? '🤲' : tab === 'suivi' ? '✅' : ''}
          </span>
        `).join('')}
      </div>
    </div>
    
    ${activeTab === 'infos' ? `
      <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px">
        <h3 style="color:var(--text);margin-bottom:16px;font-size:16px">📌 <b>Infos de la sourate</b></h3>
        
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
          <div>
            <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Nom de la sourate</label>
            <input type="text" id="journal-nom" value="${lastSourate?.name || ''}" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none" />
          </div>
          <div>
            <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Traduction</label>
            <input type="text" id="journal-trad-nom" value="${lastSourate?.french || ''}" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none" />
          </div>
          <div>
            <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Lieu de révélation</label>
            <select id="journal-lieu" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none">
              <option value="Mecquoise" ${note.infos?.lieu === 'Mecquoise' ? 'selected' : ''}>Mecquoise</option>
              <option value="Médinoise" ${note.infos?.lieu === 'Médinoise' ? 'selected' : ''}>Médinoise</option>
            </select>
          </div>
          <div>
            <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Nombre de versets</label>
            <input type="text" id="journal-versets" value="${lastSourate?.v || ''}" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none" />
          </div>
        </div>
        <button class="save-btn" onclick="saveInfos()" style="width:100%;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">💾 Enregistrer</button>
      </div>
    ` : activeTab === 'contexte' ? `
      <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px">
        <h3 style="color:var(--text);margin-bottom:16px;font-size:16px">📖 <b>Contexte de révélation</b></h3>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">POURQUOI CETTE SOURATE A ÉTÉ RÉVÉLÉE ?</label>
        <textarea id="journal-pourquoi" placeholder="Circonstances, événement déclencheur..." style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:16px;resize:none;height:100px;outline:none;font-family:'Inter',sans-serif;font-size:13px">${note.contexte?.pourquoi || ''}</textarea>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">À QUI ELLE S'ADRESSE EN PREMIER ?</label>
        <textarea id="journal-adresse" placeholder="Les croyants, les hypocrites, les mécréants..." style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:16px;resize:none;height:100px;outline:none;font-family:'Inter',sans-serif;font-size:13px">${note.contexte?.adresse || ''}</textarea>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">MESSAGES ET ENSEIGNEMENTS</label>
        <div id="lecons-list" style="display:flex;flex-direction:column;gap:10px;margin-bottom:12px"></div>
        <button onclick="addLecon()" style="width:100%;background:transparent;border:2px dashed var(--gold);color:var(--gold);border-radius:8px;padding:10px 16px;cursor:pointer;font-weight:600;font-size:13px;margin-bottom:12px">+ Ajouter une leçon</button>
        
        <div style="display:flex;gap:10px;margin-top:20px">
          <button class="save-btn" onclick="saveContexte()" style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">💾 Enregistrer</button>
          <button onclick="switchJournalTab('infos')" style="flex:1;background:var(--card-light);color:var(--text);border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">⬅️ Retour</button>
        </div>
      </div>
    ` : activeTab === 'texte' ? `
      <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
        <label style="color:var(--muted);font-size:12px;font-weight:600">TEXTE ARABE</label>
        <div style="background:var(--card-light);padding:12px;border-radius:8px;color:var(--text);margin-top:8px;direction:rtl;text-align:right;font-size:16px;line-height:1.8">
          ${lastSourate ? 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ' : 'Sélectionne une sourate'}
        </div>
      </div>
      
      <label style="color:var(--muted);font-size:12px;font-weight:600">TRADUCTION FRANÇAISE</label>
      <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
        <div style="background:var(--card-light);padding:12px;border-radius:8px;color:var(--text);font-size:13px;line-height:1.8">
          ${lastSourate ? 'Au nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux.' : 'Sélectionne une sourate'}
        </div>
      </div>
      
      <div style="display:flex;gap:10px;margin-top:20px">
        <button class="save-btn" onclick="switchJournalTab('contexte')" style="flex:1;background:var(--card-light);color:var(--text);border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">⬅️ Retour</button>
        <button class="save-btn" onclick="switchJournalTab('comprehension')" style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">➡️ Continuer</button>
      </div>
    ` : activeTab === 'comprehension' ? `
      <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
        <h3 style="color:var(--text);margin-bottom:16px;font-size:16px;display:flex;align-items:center;gap:8px">💡 <b>Compréhension globale</b></h3>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">RÉSUMÉ (AVEC TES MOTS)</label>
        <textarea id="journal-resume" placeholder="Cette sourate parle de... Elle m'enseigne que..." style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:16px;resize:none;height:100px;outline:none;font-family:'Inter',sans-serif;font-size:13px">${note.comprehension?.resume || ''}</textarea>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">THÈME PRINCIPAL</label>
        <input type="text" id="journal-theme" placeholder="ex : Tawhid, patience, jugement dernier..." value="${note.comprehension?.theme || ''}" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:16px;font-size:13px;outline:none" />
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">OBJECTIF DE LA SOURATE</label>
        <textarea id="journal-objectif" placeholder="Qu'est-ce qu'elle veut changer chez le croyant ?" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:16px;resize:none;height:100px;outline:none;font-family:'Inter',sans-serif;font-size:13px">${note.comprehension?.objectif || ''}</textarea>
      </div>
      
      <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
        <h3 style="color:var(--text);margin-bottom:16px;font-size:16px;display:flex;align-items:center;gap:8px">🧩 <b>Structure & Progression</b></h3>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">STRUCTURE & PROGRESSION</label>
        <div id="parties-list" style="display:flex;flex-direction:column;gap:10px;margin-bottom:12px"></div>
        <button onclick="addPartie()" style="width:100%;background:transparent;border:2px dashed var(--gold);color:var(--gold);border-radius:8px;padding:10px 16px;cursor:pointer;font-weight:600;font-size:13px;margin-bottom:12px">+ Ajouter une partie</button>
        
        <div style="display:flex;gap:10px;margin-top:20px">
          <button class="save-btn" onclick="switchJournalTab('texte')" style="flex:1;background:var(--card-light);color:var(--text);border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">⬅️ Retour</button>
          <button class="save-btn" onclick="saveComprehension()" style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">💾 Enregistrer</button>
        </div>
      </div>
    ` : activeTab === 'motscles' ? `
      <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px">
        <h3 style="color:var(--text);margin-bottom:8px;font-size:16px;display:flex;align-items:center;gap:8px">📚 <b>Mots-clés importants</b></h3>
        <p style="color:var(--muted);font-size:13px;margin-bottom:16px">Mots répétés, mots forts, mots qui changent le sens</p>
        
        <div id="mots-list" style="display:flex;flex-direction:column;gap:12px;margin-bottom:12px"></div>
        
        <button onclick="addMot()" style="width:100%;background:transparent;border:2px dashed var(--gold);color:var(--gold);border-radius:8px;padding:10px 16px;cursor:pointer;font-weight:600;font-size:13px;margin-bottom:12px">+ Ajouter un mot</button>
        
        <div style="display:flex;gap:10px;margin-top:20px">
          <button class="save-btn" onclick="switchJournalTab('comprehension')" style="flex:1;background:var(--card-light);color:var(--text);border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">⬅️ Retour</button>
          <button class="save-btn" onclick="saveMotscles()" style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">💾 Enregistrer</button>
        </div>
      </div>
    ` : activeTab === 'impact' ? `
      <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
        <h3 style="color:var(--text);margin-bottom:16px;font-size:16px">❤️ <b>Impact personnel</b></h3>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">VERSET QUI ME TOUCHE LE PLUS</label>
        <input type="text" id="journal-verset-touche" placeholder="ex : Verset 2 — parce que..." value="${note.impact?.versetTouche || ''}" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:16px;font-size:13px;outline:none" />
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:12px">CE QUE JE RESSENS</label>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px">
          <button onclick="toggleSentiment(this, 'apaisement')" class="sentiment-btn" style="background:var(--card-light);border:1px solid var(--border);border-radius:20px;padding:10px 16px;cursor:pointer;color:var(--text);font-size:13px;font-weight:600;transition:all .2s">😌 Apaisement</button>
          <button onclick="toggleSentiment(this, 'espoir')" class="sentiment-btn" style="background:var(--card-light);border:1px solid var(--border);border-radius:20px;padding:10px 16px;cursor:pointer;color:var(--text);font-size:13px;font-weight:600;transition:all .2s">🙏 Espoir</button>
          <button onclick="toggleSentiment(this, 'crainte')" class="sentiment-btn" style="background:var(--card-light);border:1px solid var(--border);border-radius:20px;padding:10px 16px;cursor:pointer;color:var(--text);font-size:13px;font-weight:600;transition:all .2s">😨 Crainte</button>
          <button onclick="toggleSentiment(this, 'motivation')" class="sentiment-btn" style="background:var(--card-light);border:1px solid var(--border);border-radius:20px;padding:10px 16px;cursor:pointer;color:var(--text);font-size:13px;font-weight:600;transition:all .2s">💪 Motivation</button>
          <button onclick="toggleSentiment(this, 'humilite')" class="sentiment-btn" style="background:var(--card-light);border:1px solid var(--border);border-radius:20px;padding:10px 16px;cursor:pointer;color:var(--text);font-size:13px;font-weight:600;transition:all .2s">😔 Humilité</button>
          <button onclick="toggleSentiment(this, 'gratitude')" class="sentiment-btn" style="background:var(--card-light);border:1px solid var(--border);border-radius:20px;padding:10px 16px;cursor:pointer;color:var(--text);font-size:13px;font-weight:600;transition:all .2s">💛 Gratitude</button>
          <button onclick="toggleSentiment(this, 'questionnement')" class="sentiment-btn" style="background:var(--card-light);border:1px solid var(--border);border-radius:20px;padding:10px 16px;cursor:pointer;color:var(--text);font-size:13px;font-weight:600;transition:all .2s">🤔 Questionnement</button>
        </div>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">QUESTION PERSONNELLE</label>
        <textarea id="journal-question" placeholder="Est-ce que je fais ça dans ma vie ?" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:16px;resize:none;height:100px;outline:none;font-family:'Inter',sans-serif;font-size:13px">${note.impact?.question || ''}</textarea>
      </div>
      
      <div style="background:rgba(255,193,7,.1);border:2px solid var(--gold);border-radius:12px;padding:20px">
        <h3 style="color:var(--gold);margin-bottom:16px;font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px">✨ APPLICATION DANS MA VIE</h3>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">CE QUE JE DOIS CHANGER...</label>
        <input type="text" id="journal-changer" placeholder="Ce que je dois changer..." value="${note.impact?.changer || ''}" style="width:100%;background:rgba(255,255,255,.8);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:12px;font-size:13px;outline:none" />
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">CE QUE JE DOIS AMÉLIORER...</label>
        <input type="text" id="journal-ameliorer" placeholder="Ce que je dois améliorer..." value="${note.impact?.ameliorer || ''}" style="width:100%;background:rgba(255,255,255,.8);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:12px;font-size:13px;outline:none" />
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">UNE ACTION CONCRÈTE À FAIRE...</label>
        <input type="text" id="journal-action" placeholder="Une action concrète à faire..." value="${note.impact?.action || ''}" style="width:100%;background:rgba(255,255,255,.8);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
        
        <div style="display:flex;gap:10px;margin-top:20px">
          <button class="save-btn" onclick="switchJournalTab('motscles')" style="flex:1;background:var(--card-light);color:var(--text);border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">⬅️ Retour</button>
          <button class="save-btn" onclick="saveImpact()" style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">💾 Enregistrer</button>
        </div>
      </div>
    ` : activeTab === 'priere' ? `
      <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
        <h3 style="color:var(--text);margin-bottom:16px;font-size:16px;display:flex;align-items:center;gap:8px">🕌 <b>Application dans la prière</b></h3>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">QUE PENSER PENDANT LA RÉCITATION ?</label>
        <textarea id="journal-penser" placeholder="ex : Je me rappelle qu'Allah est le seul vers qui je me tourne..." style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:12px;resize:none;height:100px;outline:none;font-family:'Inter',sans-serif;font-size:13px">${note.priere?.penser || ''}</textarea>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">VERSETS À RÉCITER AVEC CONCENTRATION</label>
        <input type="text" id="journal-versets-reciter" placeholder="ex : Verset 1, 3..." value="${note.priere?.versets || ''}" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:12px;font-size:13px;outline:none" />
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">MON INTENTION</label>
        <textarea id="journal-intention" placeholder="Quand je dis ce verset, je me rappelle que..." style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);resize:none;height:100px;outline:none;font-family:'Inter',sans-serif;font-size:13px;margin-bottom:16px">${note.priere?.intention || ''}</textarea>
      </div>
      
      <div style="background:rgba(76,175,80,.1);border:2px solid #4CAF50;border-radius:12px;padding:20px">
        <h3 style="color:#4CAF50;margin-bottom:16px;font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px">📖 AIDE À LA MÉMORISATION</h3>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">DÉCOUPAGE LOGIQUE POUR MÉMORISER...</label>
        <textarea id="journal-decoupage" placeholder="Découpage logique pour mémoriser..." style="width:100%;background:rgba(255,255,255,.8);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:12px;resize:none;height:80px;outline:none;font-family:'Inter',sans-serif;font-size:13px">${note.priere?.decoupage || ''}</textarea>
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">MOTS REPÈRES (DÉBUT DE CHAQUE VERSET)...</label>
        <input type="text" id="journal-mots-reperes" placeholder="Mots repères (début de chaque verset)..." value="${note.priere?.motReperes || ''}" style="width:100%;background:rgba(255,255,255,.8);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);margin-bottom:12px;font-size:13px;outline:none" />
        
        <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">MES ASTUCES PERSONNELLES...</label>
        <textarea id="journal-astuces" placeholder="Mes astuces personnelles..." style="width:100%;background:rgba(255,255,255,.8);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);resize:none;height:80px;outline:none;font-family:'Inter',sans-serif;font-size:13px;margin-bottom:16px">${note.priere?.astuces || ''}</textarea>
        
        <div style="display:flex;gap:10px;margin-top:20px">
          <button class="save-btn" onclick="switchJournalTab('impact')" style="flex:1;background:var(--card-light);color:var(--text);border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">⬅️ Retour</button>
          <button class="save-btn" onclick="savePriere()" style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">💾 Enregistrer</button>
        </div>
      </div>
    ` : `
      <div style="padding:20px">
        <!-- SECTION 1: RÉVISIONS EFFECTUÉES -->
        <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
          <h3 style="color:var(--text);margin-bottom:16px;font-size:16px;font-weight:700">📋 RÉVISIONS EFFECTUÉES</h3>
          
          <button onclick="markRevisionToday()" style="width:100%;background:transparent;border:2px dashed var(--muted);color:var(--muted);border-radius:8px;padding:12px 16px;cursor:pointer;font-weight:600;font-size:13px;margin-bottom:16px">+ Marquer une révision aujourd'hui</button>
          
          <div id="revisions-list" style="display:flex;flex-direction:column;gap:8px"></div>
        </div>
        
        <!-- SECTION 2: AUTO-ÉVALUATION / THERMOMÈTRE -->
        <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
          <h3 style="color:var(--text);margin-bottom:16px;font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px">📍 AUTO-ÉVALUATION</h3>
          
          <div style="display:flex;flex-direction:column;gap:16px">
            <div>
              <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">Fluidité de la langue</label>
              <div id="fluidite-stars" style="display:flex;gap:6px;font-size:24px">
                <span onclick="setStars('fluidite', 1)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('fluidite', 2)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('fluidite', 3)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('fluidite', 4)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('fluidite', 5)" style="cursor:pointer;opacity:0.3">⭐</span>
              </div>
            </div>
            
            <div>
              <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">Présence du cœur (Khushu')</label>
              <div id="khushu-stars" style="display:flex;gap:6px;font-size:24px">
                <span onclick="setStars('khushu', 1)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('khushu', 2)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('khushu', 3)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('khushu', 4)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('khushu', 5)" style="cursor:pointer;opacity:0.3">⭐</span>
              </div>
            </div>
            
            <div>
              <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:8px">Mémorisation sans faute</label>
              <div id="memoire-stars" style="display:flex;gap:6px;font-size:24px">
                <span onclick="setStars('memoire', 1)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('memoire', 2)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('memoire', 3)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('memoire', 4)" style="cursor:pointer;opacity:0.3">⭐</span>
                <span onclick="setStars('memoire', 5)" style="cursor:pointer;opacity:0.3">⭐</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- SECTION 3: NOTES DE SUIVI -->
        <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
          <h3 style="color:var(--text);margin-bottom:16px;font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px">📝 NOTES DE SUIVI</h3>
          
          <textarea id="journal-notes-service" placeholder="ex: Je confonds toujours le verset 3... / Aujourd'hui j'ai eu les larmes aux yeux..." style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);resize:none;height:100px;outline:none;font-family:'Inter',sans-serif;font-size:13px;margin-bottom:12px"></textarea>
          
          <button onclick="addNoteService()" style="width:100%;background:transparent;border:2px dashed var(--muted);color:var(--muted);border-radius:8px;padding:10px 16px;cursor:pointer;font-weight:600;font-size:13px;margin-bottom:12px">+ Ajouter une note</button>
          
          <div id="notes-history" style="display:flex;flex-direction:column;gap:10px"></div>
        </div>
        
        <!-- SECTION 4: OBJECTIF DE RÉVISION -->
        <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
          <h3 style="color:var(--text);margin-bottom:16px;font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px">🎯 OBJECTIF DE RÉVISION</h3>
          
          <input type="text" id="journal-frequence-revision" placeholder="ex : À réviser tous les lundis..." style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
        </div>
        
        <!-- SECTION 5: JOURNAL DE BORD (Dates clés) -->
        <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
          <h3 style="color:var(--text);margin-bottom:16px;font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px">📅 JOURNAL DE BORD</h3>
          
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div>
              <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Date d'étude du sens</label>
              <input type="date" id="journal-date-etude" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none" />
            </div>
            <div>
              <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Date 1er ressenti en prière</label>
              <input type="date" id="journal-date-priere" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none" />
            </div>
            <div>
              <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Date mémorisation complète</label>
              <input type="date" id="journal-date-memorisation" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none" />
            </div>
            <div>
              <label style="color:var(--muted);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Nombre de fois relue</label>
              <input type="number" id="journal-relues" placeholder="0" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none" />
            </div>
          </div>
        </div>
        
        <!-- SECTION 6: OBJECTIFS & DIFFICULTÉS -->
        <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:20px">
          <h3 style="color:var(--text);margin-bottom:14px;font-size:16px;font-weight:700">🎯 Objectifs d'apprentissage</h3>
          
          <div id="objectifs-list" style="display:flex;flex-direction:column;gap:12px;margin-bottom:12px"></div>
          
          <button onclick="addObjectif()" style="width:100%;background:transparent;border:2px dashed var(--gold);color:var(--gold);border-radius:8px;padding:10px 16px;cursor:pointer;font-weight:600;font-size:13px;margin-bottom:16px">+ Ajouter un objectif</button>
          
          <h3 style="color:var(--text);margin-bottom:14px;font-size:16px;font-weight:700">💪 Difficultés rencontrées</h3>
          
          <div id="difficultes-list" style="display:flex;flex-direction:column;gap:12px;margin-bottom:12px"></div>
          
          <button onclick="addDifficulte()" style="width:100%;background:transparent;border:2px dashed var(--gold);color:var(--gold);border-radius:8px;padding:10px 16px;cursor:pointer;font-weight:600;font-size:13px">+ Ajouter une difficulté</button>
        </div>
        
        <div style="display:flex;gap:10px;margin-top:20px">
          <button class="save-btn" onclick="switchJournalTab('priere')" style="flex:1;background:var(--card-light);color:var(--text);border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer">⬅️ Retour</button>
          <button class="save-btn" onclick="saveSuivi()" style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:14px 16px;font-weight:600;cursor:pointer;font-size:14px">💾 Enregistrer</button>
        </div>
      </div>
    `}
  `;

  // Pré-remplir les listes dynamiques
  setTimeout(() => {
    if (activeTab === 'contexte' && note.contexte?.lecons) {
      note.contexte.lecons.forEach((lecon, idx) => {
        const container = document.getElementById('lecons-list');
        if (container) {
          const div = document.createElement('div');
          div.style.cssText = 'display:flex;gap:8px;align-items:center';
          div.innerHTML = `
            <span style="background:#b8860b;color:#fff;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px">${idx + 1}</span>
            <input type="text" class="lecon-text" value="${lecon}" style="flex:1;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
            <button onclick="removeLecon(this)" style="background:#ffebee;border:none;border-radius:8px;padding:10px 14px;cursor:pointer;color:#d32f2f;font-weight:600">✕</button>
          `;
          container.appendChild(div);
        }
      });
    }
    if (activeTab === 'comprehension' && note.comprehension?.parties) {
      note.comprehension.parties.forEach((partie, idx) => {
        const container = document.getElementById('parties-list');
        if (container) {
          const div = document.createElement('div');
          div.style.cssText = 'background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:8px';
          div.innerHTML = `
            <div style="display:flex;align-items:center;gap:8px">
              <span style="background:var(--gold);color:#fff;border-radius:4px;padding:4px 8px;font-weight:700;font-size:12px">Partie ${idx + 1}</span>
            </div>
            <input type="text" class="partie-versets" value="${partie.versets || ''}" placeholder="Versets (ex: 1-3)" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px;color:var(--text);font-size:12px;outline:none" />
            <input type="text" class="partie-idee" value="${partie.idee || ''}" placeholder="Idée principale" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px;color:var(--text);font-size:12px;outline:none" />
            <button onclick="removePartie(this)" style="background:#ffebee;color:#d32f2f;border:none;border-radius:6px;padding:8px;cursor:pointer;font-weight:600;font-size:12px">Supprimer</button>
          `;
          container.appendChild(div);
        }
      });
    }
    if (activeTab === 'motscles' && note.motscles?.mots) {
      note.motscles.mots.forEach(mot => {
        const container = document.getElementById('mots-list');
        if (container) {
          const div = document.createElement('div');
          div.style.cssText = 'display:grid;grid-template-columns:1fr 1fr auto;gap:8px;align-items:center;padding:10px;background:var(--card-light);border-radius:8px';
          div.innerHTML = `
            <input type="text" class="mot-arabe" value="${mot.arabe || ''}" placeholder="Mot arabe" style="background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px;color:var(--text);font-size:12px;outline:none" />
            <input type="text" class="mot-sens" value="${mot.sens || ''}" placeholder="Sens / explication" style="background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px;color:var(--text);font-size:12px;outline:none" />
            <button onclick="removeMot(this)" style="background:#ffebee;color:#d32f2f;border:none;border-radius:6px;padding:8px 12px;cursor:pointer;font-weight:600">✕</button>
          `;
          container.appendChild(div);
        }
      });
    }
    if (activeTab === 'suivi') {
      // Pré-remplir les révisions
      if (note.suivi?.revisions && note.suivi.revisions.length > 0) {
        const container = document.getElementById('revisions-list');
        container.innerHTML = '';
        note.suivi.revisions.forEach(date => {
          const div = document.createElement('div');
          div.style.cssText = 'background:rgba(76,175,80,.1);border-left:3px solid #4CAF50;border-radius:6px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:13px';
          div.innerHTML = `
            <span style="color:var(--text);font-weight:500">✅ Révision du ${date}</span>
            <button onclick="removeRevision(this)" style="background:transparent;border:none;color:#d32f2f;cursor:pointer;font-weight:600;font-size:12px;padding:4px 8px">✕</button>
          `;
          container.appendChild(div);
        });
      }
      
      // Pré-remplir le journal de bord
      if (note.suivi?.journalBord) {
        document.getElementById('journal-date-etude').value = note.suivi.journalBord.dateEtude || '';
        document.getElementById('journal-date-priere').value = note.suivi.journalBord.datePriere || '';
        document.getElementById('journal-date-memorisation').value = note.suivi.journalBord.dateMemorisation || '';
        document.getElementById('journal-relues').value = note.suivi.journalBord.relues || '0';
      }
      
      // Pré-remplir les étoiles d'auto-évaluation
      if (note.suivi?.thermometre) {
        window.starsRating = note.suivi.thermometre;
        if (note.suivi.thermometre.fluidite) window.setStars('fluidite', note.suivi.thermometre.fluidite);
        if (note.suivi.thermometre.khushu) window.setStars('khushu', note.suivi.thermometre.khushu);
        if (note.suivi.thermometre.memoire) window.setStars('memoire', note.suivi.thermometre.memoire);
      }
      
      // Pré-remplir les notes de suivi
      if (note.suivi?.notesService && note.suivi.notesService.length > 0) {
        const container = document.getElementById('notes-history');
        container.innerHTML = '';
        note.suivi.notesService.forEach(noteText => {
          const div = document.createElement('div');
          div.style.cssText = 'background:rgba(255,193,7,.05);border-left:4px solid var(--gold);border-radius:6px;padding:12px;display:flex;justify-content:space-between;align-items:center';
          div.innerHTML = `
            <span class="note-service-text" style="color:var(--text);font-size:13px;flex:1">${noteText}</span>
            <button onclick="removeNoteService(this)" style="background:#ffebee;border:none;border-radius:6px;padding:8px 12px;cursor:pointer;color:#d32f2f;font-weight:600;font-size:12px">Supprimer</button>
          `;
          container.appendChild(div);
        });
      }
      
      // Pré-remplir la fréquence de révision
      if (note.suivi?.frequenceRevision) {
        document.getElementById('journal-frequence-revision').value = note.suivi.frequenceRevision || '';
      }
      
      // Pré-remplir les objectifs
      if (note.suivi?.objectifs && note.suivi.objectifs.length > 0) {
        note.suivi.objectifs.forEach(obj => {
          const container = document.getElementById('objectifs-list');
          if (container) {
            const div = document.createElement('div');
            div.style.cssText = 'display:flex;gap:8px;align-items:center';
            div.innerHTML = `
              <input type="text" class="objectif-text" value="${obj}" style="flex:1;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
              <button onclick="removeObjectif(this)" style="background:#ffebee;border:none;border-radius:8px;padding:10px 14px;cursor:pointer;color:#d32f2f;font-weight:600">✕</button>
            `;
            container.appendChild(div);
          }
        });
      }
      
      // Pré-remplir les difficultés
      if (note.suivi?.difficultes && note.suivi.difficultes.length > 0) {
        note.suivi.difficultes.forEach(diff => {
          const container = document.getElementById('difficultes-list');
          if (container) {
            const div = document.createElement('div');
            div.style.cssText = 'display:flex;gap:8px;align-items:center';
            div.innerHTML = `
              <input type="text" class="difficulte-text" value="${diff}" style="flex:1;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
              <button onclick="removeDifficulte(this)" style="background:#ffebee;border:none;border-radius:8px;padding:10px 14px;cursor:pointer;color:#d32f2f;font-weight:600">✕</button>
            `;
            container.appendChild(div);
          }
        });
      }
    }
  }, 0);
}

function renderJournal() {
  console.log('🔍 renderJournal() appelée');
  
  // Recharger les profils depuis localStorage
  const storedProfiles = localStorage.getItem('profiles');
  if (storedProfiles) {
    profiles = JSON.parse(storedProfiles);
  }
  
  const journalView = sessionStorage.getItem('journalView') || 'fiches';
  const profile = profiles[currentProfile];
  
  if (!profile) {
    console.warn('⚠️ Aucun profil trouvé:', currentProfile);
    S.innerHTML = `<div style="padding:20px;text-align:center"><p>Aucun profil sélectionné</p></div>`;
    return;
  }
  
  // S'assurer que notes est un objet
  if (!profile.notes || Array.isArray(profile.notes)) {
    profile.notes = {};
    localStorage.setItem('profiles', JSON.stringify(profiles));
  }
  
  const notes = profile.notes || {};
  const noteKeys = Object.keys(notes).sort();
  
  console.log('✅ Journal rendu avec', noteKeys.length, 'fiches');
  S.innerHTML = `
  <div class="screen">
    <div class="page-header"><h2>Mon Journal</h2><p>Fiche d'étude approfondie</p></div>
    
    <!-- Tabs principaux: Mes Fiches / Créer -->
    <div style="display:flex;gap:8px;padding:12px 20px;border-bottom:1px solid var(--border);background:var(--card)">
      <button onclick="switchJournalView('fiches')" style="background:${journalView === 'fiches' ? 'var(--gold)' : 'var(--card-light)'};color:${journalView === 'fiches' ? '#fff' : 'var(--text)'};border:none;border-radius:20px;padding:10px 16px;cursor:pointer;font-weight:600;font-size:13px">📚 Mes Fiches</button>
      <button onclick="switchJournalView('creer')" style="background:${journalView === 'creer' ? 'var(--gold)' : 'var(--card-light)'};color:${journalView === 'creer' ? '#fff' : 'var(--text)'};border:none;border-radius:20px;padding:10px 16px;cursor:pointer;font-weight:600;font-size:13px">✏️ Créer une fiche</button>
    </div>
    
    <div class="page-scroll">
      ${journalView === 'fiches' ? `
        <!-- VUE: MES FICHES -->
        ${noteKeys.length === 0 ? `
          <div style="padding:40px 20px;text-align:center">
            <div style="font-size:48px;margin-bottom:16px">📖</div>
            <p style="color:var(--muted);font-size:14px;margin-bottom:20px">Aucune fiche créée. Crée ta première fiche!</p>
            <button onclick="switchJournalView('creer')" style="background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 24px;cursor:pointer;font-weight:600">Créer ma première fiche</button>
          </div>
        ` : `
          <div style="padding:20px;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px">
            ${noteKeys.map(key => {
              const note = notes[key];
              const sourate = sourates.find(s => `${s.num} - ${s.name}` === key);
              const progression = note.suivi?.journalBord?.dateMemorisation ? 100 : (note.suivi?.journalBord?.datePriere ? 60 : 30);
              return `
                <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px">
                  <div>
                    <h3 style="color:var(--gold);margin:0 0 4px;font-size:15px;font-weight:700">${key}</h3>
                    <p style="color:var(--muted);margin:0;font-size:12px">${sourate?.french || ''}</p>
                  </div>
                  
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px;background:var(--card-light);border-radius:8px;font-size:12px">
                    <div><span style="color:var(--muted)">Lieu:</span> ${note.infos?.lieu || 'N/A'}</div>
                    <div><span style="color:var(--muted)">Versets:</span> ${note.infos?.versets || 'N/A'}</div>
                  </div>
                  
                  <div>
                    <p style="color:var(--muted);margin:0 0 4px;font-size:12px;font-weight:600">Thème principal</p>
                    <p style="color:var(--text);margin:0;font-size:13px">${note.comprehension?.theme || 'À définir'}</p>
                  </div>
                  
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                      <span style="color:var(--muted);font-size:12px;font-weight:600">Progression</span>
                      <span style="color:var(--gold);font-weight:700;font-size:13px">${progression}%</span>
                    </div>
                    <div style="background:var(--card-light);border-radius:6px;height:6px;overflow:hidden">
                      <div style="background:var(--gold);height:100%;width:${progression}%;transition:width .3s"></div>
                    </div>
                  </div>
                  
                  <div style="display:flex;gap:8px;margin-top:8px">
                    <button onclick="editFiche('${key}')" style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:8px;padding:10px;cursor:pointer;font-weight:600;font-size:12px">✏️ Modifier</button>
                    <button onclick="deleteFiche('${key}')" style="flex:1;background:#ffebee;color:#d32f2f;border:none;border-radius:8px;padding:10px;cursor:pointer;font-weight:600;font-size:12px">🗑️ Supprimer</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      ` : `
        <!-- VUE: CRÉER/ÉDITER UNE FICHE -->
        <div style="padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
            <h3 style="color:var(--text);margin:0">Créer une nouvelle fiche</h3>
            <button onclick="switchJournalView('fiches')" style="background:var(--card-light);color:var(--text);border:none;border-radius:8px;padding:8px 16px;cursor:pointer;font-weight:600;font-size:12px">✕ Annuler</button>
          </div>
          
          <!-- Tabs de contenu -->
          <div style="display:flex;gap:8px;padding:12px 0;border-bottom:1px solid var(--border);overflow-x:auto;flex-wrap:wrap;margin-bottom:20px">
            <button onclick="switchJournalTab('infos')" style="background:${sessionStorage.getItem('journalTab') === 'infos' ? 'var(--gold)' : 'var(--card-light)'};color:${sessionStorage.getItem('journalTab') === 'infos' ? '#fff' : 'var(--text)'};border:none;border-radius:20px;padding:10px 16px;cursor:pointer;font-weight:600;white-space:nowrap;font-size:13px">📌 Infos</button>
            <button onclick="switchJournalTab('contexte')" style="background:${sessionStorage.getItem('journalTab') === 'contexte' ? 'var(--gold)' : 'var(--card-light)'};color:${sessionStorage.getItem('journalTab') === 'contexte' ? '#fff' : 'var(--text)'};border:none;border-radius:20px;padding:10px 16px;cursor:pointer;font-weight:600;white-space:nowrap;font-size:13px">📖 Contexte</button>
            <button onclick="switchJournalTab('texte')" style="background:${sessionStorage.getItem('journalTab') === 'texte' ? 'var(--gold)' : 'var(--card-light)'};color:${sessionStorage.getItem('journalTab') === 'texte' ? '#fff' : 'var(--text)'};border:none;border-radius:20px;padding:10px 16px;cursor:pointer;font-weight:600;white-space:nowrap;font-size:13px">📚 Texte</button>
            <button onclick="switchJournalTab('comprehension')" style="background:${sessionStorage.getItem('journalTab') === 'comprehension' ? 'var(--gold)' : 'var(--card-light)'};color:${sessionStorage.getItem('journalTab') === 'comprehension' ? '#fff' : 'var(--text)'};border:none;border-radius:20px;padding:10px 16px;cursor:pointer;font-weight:600;white-space:nowrap;font-size:13px">💡 Compréhension</button>
            <button onclick="switchJournalTab('motscles')" style="background:${sessionStorage.getItem('journalTab') === 'motscles' ? 'var(--gold)' : 'var(--card-light)'};color:${sessionStorage.getItem('journalTab') === 'motscles' ? '#fff' : 'var(--text)'};border:none;border-radius:20px;padding:10px 16px;cursor:pointer;font-weight:600;white-space:nowrap;font-size:13px">📝 Mots-clés</button>
            <button onclick="switchJournalTab('impact')" style="background:${sessionStorage.getItem('journalTab') === 'impact' ? 'var(--gold)' : 'var(--card-light)'};color:${sessionStorage.getItem('journalTab') === 'impact' ? '#fff' : 'var(--text)'};border:none;border-radius:20px;padding:10px 16px;cursor:pointer;font-weight:600;white-space:nowrap;font-size:13px">❤️ Impact</button>
            <button onclick="switchJournalTab('priere')" style="background:${sessionStorage.getItem('journalTab') === 'priere' ? 'var(--gold)' : 'var(--card-light)'};color:${sessionStorage.getItem('journalTab') === 'priere' ? '#fff' : 'var(--text)'};border:none;border-radius:20px;padding:10px 16px;cursor:pointer;font-weight:600;white-space:nowrap;font-size:13px">🕌 Prière</button>
            <button onclick="switchJournalTab('suivi')" style="background:${sessionStorage.getItem('journalTab') === 'suivi' ? 'var(--gold)' : 'var(--card-light)'};color:${sessionStorage.getItem('journalTab') === 'suivi' ? '#fff' : 'var(--text)'};border:none;border-radius:20px;padding:10px 16px;cursor:pointer;font-weight:600;white-space:nowrap;font-size:13px">📊 Suivi</button>
          </div>
          
          <div id="journal-content"></div>
          
          <button onclick="switchJournalView('fiches')" style="width:100%;background:var(--card-light);color:var(--text);border:none;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer;margin-top:20px;font-size:14px;margin-bottom:20px">Annuler</button>
        </div>
      `}
    </div>
  </div>`;

  // Rendre le contenu des tabs si en mode création
  if (journalView === 'creer') {
    renderJournalTabs();
  }
}

window.switchJournalView = (view) => {
  sessionStorage.setItem('journalView', view);
  sessionStorage.setItem('journalTab', 'infos');
  if (view === 'creer') {
    sessionStorage.setItem('isNewFiche', 'true');
  }
  renderJournal();
};

window.editFiche = (sourateName) => {
  profiles[currentProfile].lastSourate = surahs.find(s => `${s.num} - ${s.name}` === sourateName);
  sessionStorage.setItem('journalView', 'creer');
  sessionStorage.setItem('journalTab', 'infos');
  sessionStorage.setItem('isNewFiche', 'false');
  renderJournal();
};

window.deleteFiche = (sourateName) => {
  if (confirm(`Supprimer la fiche "${sourateName}" ?`)) {
    delete profiles[currentProfile].notes[sourateName];
    localStorage.setItem('profiles', JSON.stringify(profiles));
    renderJournal();
  }
};

window.switchJournalTab = (tab) => {
    sessionStorage.setItem('journalTab', tab);
    renderJournal();
  };
  
  window.addSection = (text) => {
    const textarea = document.getElementById('new-note-text');
    if (textarea) {
      textarea.value += (textarea.value ? '\n\n' : '') + text + ': ';
      textarea.focus();
    }
  };
  
  window.searchJournal = (query) => {
    sessionStorage.setItem('journalSearch', query);
    renderJournal();
  };
  
  window.clearJournalSearch = () => {
    sessionStorage.removeItem('journalSearch');
    renderJournal();
  };
  
  window.addPartie = () => {
    const list = document.getElementById('parties-list');
    const count = list.children.length + 1;
    const newPartie = document.createElement('div');
    newPartie.style.cssText = 'display:flex;gap:12px;align-items:flex-start';
    newPartie.innerHTML = `
      <div style="background:var(--gold);color:#fff;padding:8px 12px;border-radius:8px;font-weight:600;white-space:nowrap;min-width:80px">Partie ${count}</div>
      <div style="flex:1;display:flex;flex-direction:column;gap:8px">
        <input type="text" class="partie-versets" placeholder="Versets (ex : 4-6)" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none" />
        <input type="text" class="partie-idee" placeholder="Idée principale de cette partie..." style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none" />
      </div>
      <button onclick="removePartie(this)" style="background:none;border:1px solid var(--border);border-radius:6px;padding:6px 8px;cursor:pointer;color:var(--muted);font-size:16px">✕</button>
    `;
    list.appendChild(newPartie);
  };
  
  window.removePartie = (btn) => {
    btn.parentElement.remove();
  };
  
  window.addMot = () => {
    const list = document.getElementById('mots-list');
    const newMot = document.createElement('div');
    newMot.style.cssText = 'display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:center';
    newMot.innerHTML = `
      <input type="text" class="mot-arabe" placeholder="Mot arabe" style="background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
      <input type="text" class="mot-sens" placeholder="Sens / explication" style="background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
      <button onclick="removeMot(this)" style="background:#ffebee;border:none;border-radius:8px;padding:10px 12px;cursor:pointer;color:#d32f2f;font-size:18px;font-weight:bold">✕</button>
    `;
    list.appendChild(newMot);
  };
  
  window.removeMot = (btn) => {
    btn.parentElement.remove();
  };
  
  window.addLecon = () => {
    const list = document.getElementById('lecons-list');
    const count = list.children.length + 1;
    const newLecon = document.createElement('div');
    newLecon.style.cssText = 'display:flex;gap:12px;align-items:flex-start';
    newLecon.innerHTML = `
      <div style="background:#b8860b;color:#fff;padding:8px 12px;border-radius:8px;font-weight:600;white-space:nowrap;min-width:60px;text-align:center">${count}</div>
      <input type="text" class="lecon-text" placeholder="Leçon ${count} : ce qu'Allah nous apprend..." style="flex:1;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
      <button onclick="removeLecon(this)" style="background:#ffebee;border:none;border-radius:8px;padding:8px 12px;cursor:pointer;color:#d32f2f;font-size:18px;font-weight:bold">✕</button>
    `;
    list.appendChild(newLecon);
  };
  
  window.removeLecon = (btn) => {
    btn.parentElement.remove();
  };
  
  window.toggleSentiment = (btn, sentiment) => {
    btn.style.background = btn.style.background === 'var(--gold)' ? 'var(--card-light)' : 'var(--gold)';
    btn.style.color = btn.style.color === 'var(--text)' ? '#fff' : 'var(--text)';
  };

  window.saveInfos = () => {
    const nom = document.getElementById('journal-nom')?.value || '';
    const tradNom = document.getElementById('journal-trad-nom')?.value || '';
    const lieu = document.getElementById('journal-lieu')?.value || '';
    const versets = document.getElementById('journal-versets')?.value || '';
    
    if (profiles[currentProfile]) {
      const lastSourate = profiles[currentProfile].lastSourate;
      const sourateName = lastSourate ? `${lastSourate.num} - ${lastSourate.name}` : null;
      if (!sourateName) return;
      if (!profiles[currentProfile].notes[sourateName]) {
        profiles[currentProfile].notes[sourateName] = {};
      }
      profiles[currentProfile].notes[sourateName].infos = {
        nom, tradNom, lieu, versets
      };
      localStorage.setItem('profiles', JSON.stringify(profiles));
      sessionStorage.setItem('journalTab', 'contexte');
      renderJournalTabs();
    }
  };

  window.saveContexte = () => {
    const pourquoi = document.getElementById('journal-pourquoi')?.value || '';
    const adresse = document.getElementById('journal-adresse')?.value || '';
    const lecons = Array.from(document.querySelectorAll('.lecon-text')).map(el => el.value).filter(v => v);
    
    if (profiles[currentProfile]) {
      const lastSourate = profiles[currentProfile].lastSourate;
      const sourateName = lastSourate ? `${lastSourate.num} - ${lastSourate.name}` : null;
      if (!sourateName) return;
      if (!profiles[currentProfile].notes[sourateName]) {
        profiles[currentProfile].notes[sourateName] = {};
      }
      profiles[currentProfile].notes[sourateName].contexte = {
        pourquoi, adresse, lecons
      };
      localStorage.setItem('profiles', JSON.stringify(profiles));
      sessionStorage.setItem('journalTab', 'texte');
      renderJournalTabs();
    }
  };

  window.saveComprehension = () => {
    const resume = document.getElementById('journal-resume')?.value || '';
    const theme = document.getElementById('journal-theme')?.value || '';
    const objectif = document.getElementById('journal-objectif')?.value || '';
    const parties = Array.from(document.querySelectorAll('.partie-versets')).map((el, idx) => ({
      versets: el.value,
      idee: document.querySelectorAll('.partie-idee')[idx]?.value || ''
    })).filter(v => v.versets);
    
    if (profiles[currentProfile]) {
      const lastSourate = profiles[currentProfile].lastSourate;
      const sourateName = lastSourate ? `${lastSourate.num} - ${lastSourate.name}` : null;
      if (!sourateName) return;
      if (!profiles[currentProfile].notes[sourateName]) {
        profiles[currentProfile].notes[sourateName] = {};
      }
      profiles[currentProfile].notes[sourateName].comprehension = {
        resume, theme, objectif, parties
      };
      localStorage.setItem('profiles', JSON.stringify(profiles));
      sessionStorage.setItem('journalTab', 'motscles');
      renderJournalTabs();
    }
  };

  window.saveMotscles = () => {
    const mots = Array.from(document.querySelectorAll('.mot-arabe')).map((el, idx) => ({
      arabe: el.value,
      sens: document.querySelectorAll('.mot-sens')[idx]?.value || ''
    })).filter(v => v.arabe);
    
    if (profiles[currentProfile]) {
      const lastSourate = profiles[currentProfile].lastSourate;
      const sourateName = lastSourate ? `${lastSourate.num} - ${lastSourate.name}` : null;
      if (!sourateName) return;
      if (!profiles[currentProfile].notes[sourateName]) {
        profiles[currentProfile].notes[sourateName] = {};
      }
      profiles[currentProfile].notes[sourateName].motscles = {
        mots
      };
      localStorage.setItem('profiles', JSON.stringify(profiles));
      sessionStorage.setItem('journalTab', 'impact');
      renderJournalTabs();
    }
  };

  window.saveImpact = () => {
    const versetTouche = document.getElementById('journal-verset-touche')?.value || '';
    const question = document.getElementById('journal-question')?.value || '';
    const changer = document.getElementById('journal-changer')?.value || '';
    const ameliorer = document.getElementById('journal-ameliorer')?.value || '';
    const action = document.getElementById('journal-action')?.value || '';
    
    if (profiles[currentProfile]) {
      const lastSourate = profiles[currentProfile].lastSourate;
      const sourateName = lastSourate ? `${lastSourate.num} - ${lastSourate.name}` : null;
      if (!sourateName) return;
      if (!profiles[currentProfile].notes[sourateName]) {
        profiles[currentProfile].notes[sourateName] = {};
      }
      profiles[currentProfile].notes[sourateName].impact = {
        versetTouche, question, changer, ameliorer, action
      };
      localStorage.setItem('profiles', JSON.stringify(profiles));
      sessionStorage.setItem('journalTab', 'priere');
      renderJournalTabs();
    }
  };

  window.savePriere = () => {
    const penser = document.getElementById('journal-penser')?.value || '';
    const versets = document.getElementById('journal-versets-reciter')?.value || '';
    const intention = document.getElementById('journal-intention')?.value || '';
    const decoupage = document.getElementById('journal-decoupage')?.value || '';
    const motReperes = document.getElementById('journal-mots-reperes')?.value || '';
    const astuces = document.getElementById('journal-astuces')?.value || '';
    
    if (profiles[currentProfile]) {
      const lastSourate = profiles[currentProfile].lastSourate;
      const sourateName = lastSourate ? `${lastSourate.num} - ${lastSourate.name}` : null;
      if (!sourateName) return;
      if (!profiles[currentProfile].notes[sourateName]) {
        profiles[currentProfile].notes[sourateName] = {};
      }
      profiles[currentProfile].notes[sourateName].priere = {
        penser, versets, intention, decoupage, motReperes, astuces
      };
      localStorage.setItem('profiles', JSON.stringify(profiles));
      sessionStorage.setItem('journalTab', 'suivi');
      renderJournalTabs();
    }
  };

  window.addObjectif = () => {
    const container = document.getElementById('objectifs-list');
    const div = document.createElement('div');
    div.style.cssText = 'display:flex;gap:8px;align-items:center';
    div.innerHTML = `
      <input type="text" class="objectif-text" placeholder="Mon objectif..." style="flex:1;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
      <button onclick="removeObjectif(this)" style="background:#ffebee;border:none;border-radius:8px;padding:10px 14px;cursor:pointer;color:#d32f2f;font-weight:600">✕</button>
    `;
    container.appendChild(div);
  };

  window.removeObjectif = (btn) => {
    btn.parentElement.remove();
  };

  window.addDifficulte = () => {
    const container = document.getElementById('difficultes-list');
    const div = document.createElement('div');
    div.style.cssText = 'display:flex;gap:8px;align-items:center';
    div.innerHTML = `
      <input type="text" class="difficulte-text" placeholder="Une difficulté rencontrée..." style="flex:1;background:var(--card-light);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
      <button onclick="removeDifficulte(this)" style="background:#ffebee;border:none;border-radius:8px;padding:10px 14px;cursor:pointer;color:#d32f2f;font-weight:600">✕</button>
    `;
    container.appendChild(div);
  };

  window.removeDifficulte = (btn) => {
    btn.parentElement.remove();
  };

  window.setStars = (category, rating) => {
    const container = document.getElementById(`${category}-stars`);
    if (container) {
      const stars = container.querySelectorAll('span');
      stars.forEach((star, idx) => {
        star.style.opacity = idx < rating ? '1' : '0.3';
      });
      if (!window.starsRating) window.starsRating = {};
      window.starsRating[category] = rating;
    }
  };

  window.markRevisionToday = () => {
    const today = new Date().toLocaleDateString('fr-FR');
    const container = document.getElementById('revisions-list');
    
    const div = document.createElement('div');
    div.style.cssText = 'background:rgba(76,175,80,.1);border-left:3px solid #4CAF50;border-radius:6px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:13px';
    div.innerHTML = `
      <span style="color:var(--text);font-weight:500">✅ Révision du ${today}</span>
      <button onclick="removeRevision(this)" style="background:transparent;border:none;color:#d32f2f;cursor:pointer;font-weight:600;font-size:12px;padding:4px 8px">✕</button>
    `;
    container.appendChild(div);
    
    if (!window.revisionsToday) window.revisionsToday = [];
    window.revisionsToday.push(today);
  };

  window.removeRevision = (btn) => {
    btn.parentElement.remove();
  };


  window.addNoteService = () => {
    const textarea = document.getElementById('journal-notes-service');
    const text = textarea?.value.trim();
    if (!text) return;
    
    const container = document.getElementById('notes-history');
    const div = document.createElement('div');
    div.style.cssText = 'background:rgba(255,193,7,.05);border-left:4px solid var(--gold);border-radius:6px;padding:12px;display:flex;justify-content:space-between;align-items:center';
    div.innerHTML = `
      <span class="note-service-text" style="color:var(--text);font-size:13px;flex:1">${text}</span>
      <button onclick="removeNoteService(this)" style="background:#ffebee;border:none;border-radius:6px;padding:8px 12px;cursor:pointer;color:#d32f2f;font-weight:600;font-size:12px">Supprimer</button>
    `;
    container.appendChild(div);
    textarea.value = '';
  };

  window.removeNoteService = (btn) => {
    btn.parentElement.remove();
  };

  window.saveSuivi = () => {
    const dateEtude = document.getElementById('journal-date-etude')?.value || '';
    const datePriere = document.getElementById('journal-date-priere')?.value || '';
    const dateMemorisation = document.getElementById('journal-date-memorisation')?.value || '';
    const relues = document.getElementById('journal-relues')?.value || '0';
    const notesService = Array.from(document.querySelectorAll('.note-service-text')).map(el => el.textContent).filter(v => v);
    const frequenceRevision = document.getElementById('journal-frequence-revision')?.value || '';
    
    const objectifs = Array.from(document.querySelectorAll('.objectif-text')).map(el => el.value).filter(v => v);
    const difficultes = Array.from(document.querySelectorAll('.difficulte-text')).map(el => el.value).filter(v => v);
    
    const revisions = window.revisionsToday || [];
    
    if (profiles[currentProfile]) {
      if (!profiles[currentProfile].notes[profiles[currentProfile].lastSourate]) {
        profiles[currentProfile].notes[profiles[currentProfile].lastSourate] = {};
      }
      profiles[currentProfile].notes[profiles[currentProfile].lastSourate].suivi = {
        journalBord: {
          dateEtude, datePriere, dateMemorisation, relues
        },
        thermometre: {
          fluidite: window.starsRating?.fluidite || 0,
          khushu: window.starsRating?.khushu || 0,
          memoire: window.starsRating?.memoire || 0
        },
        notesService,
        frequenceRevision,
        objectifs,
        difficultes,
        revisions,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('profiles', JSON.stringify(profiles));
      
      const isNewFiche = sessionStorage.getItem('isNewFiche') === 'true';
      
      // ✅ Afficher confirmation d'enregistrement
      const toast = document.createElement('div');
      toast.style.cssText = `
        position:fixed;top:20px;right:20px;
        background:linear-gradient(135deg, var(--gold) 0%, #FFD700 100%);
        color:#fff;padding:20px 24px;
        border-radius:12px;
        font-weight:600;
        font-size:16px;
        box-shadow:0 8px 24px rgba(255,193,7,.3);
        z-index:10000;
        animation:slideIn .3s ease-out;
        display:flex;align-items:center;gap:12px;
      `;
      toast.innerHTML = `
        <span style="font-size:24px">✅</span>
        <span>${isNewFiche ? 'Fiche enregistrée avec succès !' : 'Modifications enregistrées !'}</span>
      `;
      document.body.appendChild(toast);
      
      // Ajouter animation CSS
      const style = document.createElement('style');
      style.innerHTML = `
        @keyframes slideIn {
          from { transform: translateX(400px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(400px); opacity: 0; }
        }
      `;
      if (!document.querySelector('style[data-toast]')) {
        style.setAttribute('data-toast', 'true');
        document.head.appendChild(style);
      }
      
      if (isNewFiche) {
        // Nouvelle fiche: redirection après 1.5 secondes
        setTimeout(() => {
          toast.style.animation = 'slideOut .3s ease-out';
          setTimeout(() => {
            // Recharger les profils depuis localStorage avant de rendre
            const storedProfiles = localStorage.getItem('profiles');
            if (storedProfiles) {
              profiles = JSON.parse(storedProfiles);
            }
            sessionStorage.setItem('journalView', 'fiches');
            sessionStorage.removeItem('journalTab');
            renderJournal();
          }, 300);
        }, 1500);
      } else {
        // Édition: le toast disparaît après 2 secondes, pas de redirection
        setTimeout(() => {
          toast.style.animation = 'slideOut .3s ease-out';
          setTimeout(() => {
            toast.remove();
          }, 300);
        }, 2000);
      }
    }
  };

  window.downloadFichePDF = (sourateName) => {
    const profile = profiles[currentProfile];
    const note = profile.notes[sourateName];
    if (!note) return;

    let pdfContent = `FICHE D'ÉTUDE APPROFONDIE - SOURATE ${sourateName.toUpperCase()}\n\n`;
    pdfContent += `Date: ${new Date().toLocaleDateString('fr-FR')}\n\n`;
    
    if (note.infos) {
      pdfContent += `INFOS:\n${JSON.stringify(note.infos, null, 2)}\n\n`;
    }
    if (note.contexte) {
      pdfContent += `CONTEXTE:\n${JSON.stringify(note.contexte, null, 2)}\n\n`;
    }
    if (note.comprehension) {
      pdfContent += `COMPRÉHENSION:\n${JSON.stringify(note.comprehension, null, 2)}\n\n`;
    }
    if (note.motscles) {
      pdfContent += `MOTS-CLÉS:\n${JSON.stringify(note.motscles, null, 2)}\n\n`;
    }
    if (note.impact) {
      pdfContent += `IMPACT:\n${JSON.stringify(note.impact, null, 2)}\n\n`;
    }
    if (note.priere) {
      pdfContent += `PRIÈRE:\n${JSON.stringify(note.priere, null, 2)}\n\n`;
    }
    if (note.suivi) {
      pdfContent += `SUIVI:\n${JSON.stringify(note.suivi, null, 2)}\n\n`;
    }

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(pdfContent));
    element.setAttribute('download', `Fiche_${sourateName}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

function setMood(mood) {
  activeMood = mood;
  renderJournal();
}

function saveNote() {
  const texte = document.getElementById('new-note-text').value.trim();
  if (!texte) {
    alert('Écris quelque chose!');
    return;
  }
  const lastSourate = profiles[currentProfile].lastSourate;
  const sourateName = lastSourate ? `Sourate ${lastSourate.num} - ${lastSourate.name}` : 'Note générale';
  
  const notes = profiles[currentProfile].notes || [];
  notes.unshift({
    date: new Date().toLocaleDateString('fr-FR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
    sourate: sourateName,
    texte: texte,
    mood: activeMood,
    timestamp: Date.now()
  });
  profiles[currentProfile].notes = notes;
  saveProfiles();
  document.getElementById('new-note-text').value = '';
  renderJournal();
  alert('✅ Note sauvegardée!');
}

function downloadNotePDF(index) {
  const notes = profiles[currentProfile].notes || [];
  const note = notes[index];
  if (!note) return;
  
  // Créer le contenu PDF
  const content = `
JOURNAL DE RÉVISION DU CORAN
========================================

📅 Date: ${note.date}
😌 État: ${note.mood}
📖 Sourate: ${note.sourate}

----------------------------------------

${note.texte}

----------------------------------------
Généré le: ${new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
`;
  
  // Créer un blob et le télécharger
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `note_${note.sourate.replace(/ /g, '_')}_${new Date(note.timestamp).toISOString().split('T')[0]}.txt`;
  link.click();
}

function deleteNote(index) {
  const notes = profiles[currentProfile].notes || [];
  if (confirm('Supprimer cette note?')) {
    notes.splice(index, 1);
    profiles[currentProfile].notes = notes;
    saveProfiles();
    renderJournal();
  }
}

// Nav listeners
document.querySelectorAll('.nav-btn').forEach(b => {
  b.addEventListener('click', () => go(b.dataset.s));
});

// Start
go('splash');