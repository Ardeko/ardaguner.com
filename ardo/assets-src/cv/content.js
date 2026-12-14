/* ------------------------------------------------------------------
   Özgeçmiş içeriği (TR + EN).

   Buradaki her iddia sitedeki veriden geliyor: locales/*.json (iş
   geçmişi, proje açıklamaları, Apex Shift vaka çalışmasındaki ölçümler)
   ve src/data/projects.js (proje sayıları, teknolojiler, bağlantılar).
   Yeni bir rakam eklerken kaynağı orada da bulunmalı; özgeçmişe siteden
   doğrulanamayan bir şey yazma.

   Sayılar (Aralık 2026, projects.js): 29 proje · mağazalarda 4 mobil oyun.
   Katalog değiştikçe `stats` ve `outro` güncellenmeli.

   İndirme sayıları sitede yok; Arda'nın verdiği rakamlar (Aralık 2026):
   Torpidodan mağaza başına ~2 bin, tüm oyunlar toplamda en çok 5 bin.
   Bu yüzden toplam "4.000+" olarak yazıldı. BENTAŞ maddeleri Arda'nın
   anlattığından: Akasya ve Tilia ürünleri, e-Fatura, müşteri talepleri,
   SQL sorguları, hata ayıklama (ürün tanımları bentas.com'dan).
   Teknofest'te ikincilik var ama Arda özgeçmişte gösterilmesini istemedi.

   Metinlerde <b> kullanılabilir; şablon innerHTML ile basıyor.
------------------------------------------------------------------- */

const LINKS = {
  mail: 'mailto:ardaguner2000@gmail.com',
  tel: 'tel:+905512104211',
  site: 'https://ardaguner.com',
  github: 'https://github.com/Ardeko',
  linkedin: 'https://www.linkedin.com/in/arda-g%C3%BCner/',
  studio: 'https://ardekostudios.com',
};

const STORE = {
  torpidodan: {
    ios: 'https://apps.apple.com/tr/app/torpidodan/id6807162427',
    android: 'https://play.google.com/store/apps/details?id=com.ardeko.torpidodan',
  },
};

const contact = (location) => [
  { k: 'loc', text: location },
  { k: 'mail', text: 'ardaguner2000@gmail.com', href: LINKS.mail },
  { k: 'tel', text: '+90 551 210 42 11', href: LINKS.tel },
  { k: 'web', text: 'ardaguner.com', href: LINKS.site },
  { k: 'gh', text: 'github.com/Ardeko', href: LINKS.github },
  { k: 'in', text: 'linkedin.com/in/arda-güner', href: LINKS.linkedin },
];

const SKILLS_COMMON = {
  langs: 'TypeScript, JavaScript, C#, C++, Python, GDScript, Dart, Delphi',
  web: 'React, Next.js, Node.js, ASP.NET Core, FastAPI, SignalR, WebRTC, Tailwind CSS',
  games: 'Godot 4, Unity, Phaser 3, Matter.js, Capacitor, Flutter, Pygame',
  data: 'SQL Server, MySQL, MongoDB, Firebase',
  tools: 'Git, GitHub Actions (CI/CD), Docker, Vite',
  gfx: 'WebGPU, Three.js, OpenCV',
};

/* ================================================================== */

const en = {
  lang: 'en',
  docTitle: 'Arda Güner — Software Engineer — Résumé',
  kicker: 'Résumé',
  updated: 'December 2026',
  role: 'Software Engineer',
  tagline: ['Web', 'Mobile', 'Real-time systems', 'Games'],
  contact: contact('Istanbul, Türkiye'),
  h: {
    profile: 'Profile',
    experience: 'Experience',
    skills: 'Skills',
    education: 'Education',
    languages: 'Languages',
    certificates: 'Certificates',
    interests: 'Interests',
    projects: 'Selected projects',
  },
  profile:
    'Software engineer working across enterprise software, web, mobile and games. I support dealer-management and tourism systems at BENTAŞ, built React components for data visualisation at TAC, and took four mobile games to the App Store and Google Play as founder of Ardeko Studios. I like owning a product end to end.',
  stats: [
    { n: '29', l: 'projects across web, mobile and games' },
    { n: '4,000+', l: 'mobile game downloads' },
    { n: '4', l: 'games live on iOS and Android' },
    { n: '17<small>ms</small>', l: 'multiplayer sync despite 13 s clock skew' },
  ],
  jobs: [
    {
      org: 'BENTAŞ A.Ş.',
      role: 'Software Support Engineer',
      date: '2026 – Present',
      now: true,
      bullets: [
        'Work on <b>Akasya</b>, an automotive dealer-management system, and <b>Tilia</b>, tourism software, and on the team’s <b>e-invoice</b> (e-Fatura) support.',
        'Resolve customer requests end to end: reproduce the problem, <b>debug it to its root cause</b> and see the fix through.',
        'Write <b>SQL queries</b> to investigate the data issues behind those requests.',
      ],
    },
    {
      org: 'Ardeko Studios',
      role: 'Founder & Game Developer',
      date: '2026 – Present',
      now: true,
      bullets: [
        'Took <b>four mobile games</b> (Torpidodan, Rushville, Skyline Swinger, Switch Master) from concept to the <b>App Store and Google Play</b>, with 4,000+ downloads so far.',
        'Moved the recurring iOS and Android build steps into <b>shared GitHub Actions templates</b> reused across the studio’s mobile titles.',
        'Building Koncolos, a 2–6 player co-op horror game for PC on Godot 4 with Steam and ENet networking: multiplayer architecture, game design and programming.',
      ],
    },
    {
      org: 'Üsküdar Ünalan Children’s University',
      role: 'Coding & Computer Science Instructor',
      date: '2025 – 2026',
      bullets: [
        'Taught children algorithms and problem solving through Scratch and robotics.',
      ],
    },
    {
      org: 'TAC A.Ş.',
      role: 'Software Development Specialist',
      date: 'Sep 2023 – Jan 2025',
      bullets: [
        'Built <b>React and JavaScript components</b> for Goldenhorn’s visualisation features.',
        'Designed scalable API integrations for those components.',
        'Refactored legacy code into modular, reusable components.',
        'Set up <b>automated testing</b>, reducing the errors that reached production.',
      ],
    },
    {
      org: 'Fit Bilişim ve Danışmanlık',
      role: 'Network Monitoring Intern',
      date: 'Jun – Aug 2023',
      bullets: [
        'Monitored network performance and supported efficiency improvements.',
      ],
    },
    {
      org: 'DNY Bilişim',
      role: 'Technical Support Specialist',
      date: '2019 – 2021',
      bullets: [
        'Provided technical support to customers, diagnosing and resolving their issues.',
        'Returned in 2026 as a developer to build the company’s website, dny.com.tr.',
      ],
    },
  ],
  skills: [
    { label: 'Languages', items: SKILLS_COMMON.langs },
    { label: 'Web & backend', items: SKILLS_COMMON.web },
    { label: 'Games & mobile', items: SKILLS_COMMON.games },
    { label: 'Data', items: SKILLS_COMMON.data },
    { label: 'Tooling', items: SKILLS_COMMON.tools },
    { label: 'Graphics & vision', items: SKILLS_COMMON.gfx },
  ],
  education: [
    { school: 'Altınbaş University', degree: 'Software Engineering', date: '2018 – 2023' },
  ],
  languages: [
    { name: 'Turkish', level: 'Native' },
    { name: 'English', level: 'Advanced' },
  ],
  certificates: [{ issuer: 'MathWorks', items: ['MATLAB Onramp', 'Simulink Onramp'] }],
  interests: 'Game design, scuba diving, drone piloting, ice skating',
  page2Label: 'Selected projects',
  groups: [
    {
      label: 'Products & games',
      items: [
        {
          title: 'Torpidodan',
          status: 'live',
          meta: 'Live · iOS · Android · 2026',
          desc: 'Used-car dealership simulation built on negotiating under uncertainty. The asking price is visible, the car’s true value is not: paying for an inspection narrows the estimate but comes out of the dealership’s budget. <b>About 2,000 downloads on each store.</b>',
          tech: 'React · TypeScript · Capacitor · Firebase',
          links: [
            { text: 'App Store', href: STORE.torpidodan.ios },
            { text: 'Google Play', href: STORE.torpidodan.android },
          ],
        },
        {
          title: 'Ardio',
          status: 'live',
          meta: 'Live · Web · Windows · 2025',
          desc: 'Voice, text and screen-sharing rooms with no account required. SignalR on ASP.NET Core manages the room while WebRTC carries audio and video between participants; Opus quality can be changed mid-call. The Windows client runs the same interface through Photino and WebView2.',
          tech: 'ASP.NET Core · SignalR · WebRTC',
          links: [
            { text: 'ardio.space', href: 'https://ardio.space' },
            { text: 'Source', href: 'https://github.com/Ardeko/Revo' },
          ],
        },
        {
          title: 'Apex Shift',
          wide: true,
          metrics: [{ n: '13 s', l: 'clock spread between clients' }, { n: '17 ms', l: 'countdown spread' }, { n: '0', l: 'extra network requests' }],
          status: 'live',
          meta: 'Live · Browser · 2026',
          desc: 'Racing game where players draw their own track and invite friends with a room code. There is no game server: each client is the authority for its own car over Firebase. I traced a silent clock-sync failure to a response header hidden by CORS and replaced it with server timestamps carried on existing writes, so <b>clients whose clocks differ by 13 s now start together</b>.',
          tech: 'JavaScript · Canvas · Firebase Realtime Database',
          links: [{ text: 'Case study', href: 'https://ardaguner.com/case/apex-shift' }],
        },
        {
          title: 'Koncolos',
          status: 'wip',
          meta: 'In development · PC',
          desc: 'Co-op psychological horror for 2–6 players, inspired by Turkish mythology. I own the multiplayer architecture, game design and programming.',
          tech: 'Godot 4 · GDScript · GodotSteam · ENet',
          links: [{ text: 'Project page', href: 'https://ardaguner.com/case/koncolos' }],
        },
        {
          title: 'Rushville, Skyline Swinger, Switch Master',
          stack: true,
          status: 'live',
          meta: 'Live · iOS · Android',
          desc: 'Three more released mobile titles: a city-traffic puzzle (Godot), an endless runner on pendulum physics (Phaser 3, Capacitor) and a railway-switch puzzle (Unity).',
          tech: 'Godot · Phaser 3 · Capacitor · Unity',
          links: [{ text: 'ardekostudios.com', href: LINKS.studio }],
        },
      ],
    },
    {
      label: 'Client work',
      items: [
        {
          title: 'Sarteks Makina',
          status: 'live',
          meta: 'Live · Web · 2026',
          desc: 'Multilingual product catalogue for spinning machinery and spare parts. Navigation and page layout flow right to left on the Arabic pages.',
          tech: 'Next.js 16 · TypeScript · Tailwind CSS v4',
          links: [{ text: 'sarteks.com.tr', href: 'https://sarteks.com.tr' }],
        },
        {
          title: 'Be Global Packaging',
          status: 'live',
          meta: 'Live · Web · 2026',
          desc: 'Packaging catalogue in seven languages. Visitors choose materials and formats for their product and request a quote.',
          tech: 'HTML · CSS · JavaScript',
          links: [{ text: 'beglobalpackaging.com', href: 'https://beglobalpackaging.com' }],
        },
        {
          title: 'Baran Makine',
          status: 'wip',
          meta: 'In development · Web · 2026',
          desc: 'Turkish and English site for a workshop making jewellery machines since 1979: WebGL intro scene, a catalogue of 12 machines and a quote form.',
          tech: 'Next.js 16 · TypeScript · Three.js',
          links: [],
        },
        {
          title: 'Stock Statement',
          status: 'source',
          meta: 'Open source · Web · 2025',
          desc: 'ASP.NET Core MVC app that turns stock movements into a filterable report through SQL stored procedures. Earlier business work: a mobile interface for vehicle inspections and appointments at Renault MAIS (2024).',
          tech: 'C# · ASP.NET Core MVC · SQL Server',
          links: [{ text: 'Source', href: 'https://github.com/Ardeko/StokEkstresiApp' }],
        },
      ],
    },
    {
      label: 'Research & prototypes',
      cols: 3,
      items: [
        {
          title: 'Autonomous Underwater Drone',
          status: 'archive',
          meta: 'Teknofest · EVA team · 2023',
          desc: 'Computer vision and PID control algorithms so the vehicle could follow its own route.',
          tech: 'Python · OpenCV',
          links: [],
        },
        {
          title: 'Boya Ligi',
          status: 'wip',
          meta: 'Prototype · Web · 2026',
          desc: 'Arena prototype where live-stream viewers join colour teams. The simulation runs separately from the WebGPU rendering.',
          tech: 'WebGPU · Three.js · TypeScript',
          links: [],
        },
        {
          title: 'Nebula',
          status: 'source',
          meta: 'Open source · Web · 2025',
          desc: 'Bubble shooter with 50 levels and an endless mode, backed by a Python API and a database.',
          tech: 'React · Phaser 3 · FastAPI · MongoDB',
          links: [{ text: 'Source', href: 'https://github.com/Ardeko/Nebula' }],
        },
      ],
    },
  ],
  outro: {
    lead: 'The full archive is online.',
    text: '29 projects with source links, playable builds and case studies.',
  },
  footer: 'Arda Güner · Résumé',
};

/* ================================================================== */

const tr = {
  lang: 'tr',
  docTitle: 'Arda Güner — Yazılım Mühendisi — Özgeçmiş',
  kicker: 'Özgeçmiş',
  updated: 'Aralık 2026',
  role: 'Yazılım Mühendisi',
  tagline: ['Web', 'Mobil', 'Gerçek zamanlı sistemler', 'Oyun'],
  contact: contact('İstanbul, Türkiye'),
  h: {
    profile: 'Profil',
    experience: 'Deneyim',
    skills: 'Yetkinlikler',
    education: 'Eğitim',
    languages: 'Diller',
    certificates: 'Sertifikalar',
    interests: 'İlgi alanları',
    projects: 'Seçili projeler',
  },
  profile:
    'Kurumsal yazılım, web, mobil ve oyun geliştiren yazılım mühendisiyim. BENTAŞ’ta bayi yönetimi ve turizm sistemlerine destek veriyorum; TAC’ta veri görselleştirme için React bileşenleri geliştirdim. Kurucusu olduğum Ardeko Studios’ta dört mobil oyunu App Store ve Google Play’e taşıdım. Bir ürünü uçtan uca üstlenmeyi seviyorum.',
  stats: [
    { n: '29', l: 'web, mobil, oyun ve <span class="nb">Ar-Ge</span> projesi' },
    { n: '4.000+', l: 'mobil oyun indirmesi' },
    { n: '4', l: 'oyun App Store ve Google Play’de' },
    { n: '17<small>ms</small>', l: '13 sn saat farkıyla çok oyunculu senkron' },
  ],
  jobs: [
    {
      org: 'BENTAŞ A.Ş.',
      role: 'Yazılım Destek Mühendisi',
      date: '2026 – Günümüz',
      now: true,
      bullets: [
        '<b>Akasya</b> (otomotiv bayi yönetim sistemi) ve <b>Tilia</b> (turizm yazılımı) ürünlerinde çalışıyorum; ekipçe <b>e-Fatura</b> süreçlerine de destek veriyoruz.',
        'Müşteri taleplerini uçtan uca çözüyorum: sorunu yeniden üretiyor, <b>hata ayıklamayla kök nedenini</b> bulup gideriyorum.',
        'Taleplerin arkasındaki veri sorunlarını incelemek için <b>SQL sorguları</b> yazıyorum.',
      ],
    },
    {
      org: 'Ardeko Studios',
      role: 'Kurucu & Oyun Geliştirici',
      date: '2026 – Günümüz',
      now: true,
      bullets: [
        '<b>Dört mobil oyunu</b> (Torpidodan, Rushville, Skyline Swinger, Switch Master) fikirden <b>App Store ve Google Play</b> yayınına taşıdım; toplam 4.000+ indirme.',
        'Tekrar eden iOS ve Android derleme adımlarını, stüdyonun mobil oyunlarında ortak kullanılan <b>GitHub Actions şablonlarına</b> taşıdım.',
        'Bilgisayar için 2–6 kişilik korku oyunu Koncolos’u Godot 4, Steam ve ENet ile geliştiriyorum: çok oyunculu mimari, oyun tasarımı ve programlama.',
      ],
    },
    {
      org: 'Üsküdar Ünalan Çocuk Üniversitesi',
      role: 'Bilişim ve Kodlama Eğitmeni',
      date: '2025 – 2026',
      bullets: [
        'Scratch, robotik kodlama ve sensör uygulamalarıyla çocuklara algoritma öğrettim.',
      ],
    },
    {
      org: 'TAC A.Ş.',
      role: 'Yazılım Geliştirme Uzmanı',
      date: 'Eyl 2023 – Oca 2025',
      bullets: [
        'Goldenhorn’un görselleştirme özellikleri için <b>React ve JavaScript bileşenleri</b> geliştirdim.',
        'Bu bileşenler için ölçeklenebilir API entegrasyonları tasarladım.',
        'Eski kodu modüler ve yeniden kullanılabilir bileşenlere dönüştürdüm.',
        '<b>Otomatik test</b> süreçlerini kurarak canlı ortama ulaşan hataları azalttım.',
      ],
    },
    {
      org: 'Fit Bilişim ve Danışmanlık',
      role: 'Ağ İzleme Stajyeri',
      date: 'Haz – Ağu 2023',
      bullets: [
        'Ağ performansını izledim ve verimliliği artıran çalışmalara katkı sağladım.',
      ],
    },
    {
      org: 'DNY Bilişim',
      role: 'Teknik Destek Uzmanı',
      date: '2019 – 2021',
      bullets: [
        'Müşterilere teknik destek verdim; sorunlarını teşhis edip çözdüm.',
        '2026’da bu kez geliştirici olarak şirketin web sitesi dny.com.tr’yi hazırladım.',
      ],
    },
  ],
  skills: [
    { label: 'Programlama', items: SKILLS_COMMON.langs },
    { label: 'Web ve backend', items: SKILLS_COMMON.web },
    { label: 'Oyun ve mobil', items: SKILLS_COMMON.games },
    { label: 'Veri', items: SKILLS_COMMON.data },
    { label: 'Araçlar', items: SKILLS_COMMON.tools },
    { label: 'Grafik ve görüntü', items: SKILLS_COMMON.gfx },
  ],
  education: [
    { school: 'Altınbaş Üniversitesi', degree: 'Yazılım Mühendisliği', date: '2018 – 2023' },
  ],
  languages: [
    { name: 'Türkçe', level: 'Ana dil' },
    { name: 'İngilizce', level: 'İleri' },
  ],
  certificates: [{ issuer: 'MathWorks', items: ['MATLAB Onramp', 'Simulink Onramp'] }],
  interests: 'Oyun tasarımı, tüplü dalış, drone pilotluğu, buz pateni',
  page2Label: 'Seçili projeler',
  groups: [
    {
      label: 'Ürünler ve oyunlar',
      items: [
        {
          title: 'Torpidodan',
          status: 'live',
          meta: 'Yayında · iOS · Android · 2026',
          desc: 'Belirsizlik altında pazarlık üzerine kurulu ikinci el otomobil galerisi simülasyonu. Satıcının istediği fiyat belli, aracın gerçek değeri gizli: ekspertiz tahmini netleştiriyor ama galerinin bütçesinden düşüyor. <b>Her iki mağazada yaklaşık 2.000 indirme.</b>',
          tech: 'React · TypeScript · Capacitor · Firebase',
          links: [
            { text: 'App Store', href: STORE.torpidodan.ios },
            { text: 'Google Play', href: STORE.torpidodan.android },
          ],
        },
        {
          title: 'Ardio',
          status: 'live',
          meta: 'Yayında · Web · Windows · 2025',
          desc: 'Hesap açmadan katılınan sesli, yazılı ve ekran paylaşımlı sohbet odaları. Odayı ASP.NET Core üzerindeki SignalR yönetiyor; ses ve görüntü WebRTC ile katılımcılar arasında taşınıyor. Opus ses kalitesi görüşme sürerken değiştirilebiliyor. Windows istemcisi aynı arayüzü Photino ve WebView2 ile çalıştırıyor.',
          tech: 'ASP.NET Core · SignalR · WebRTC',
          links: [
            { text: 'ardio.space', href: 'https://ardio.space' },
            { text: 'Kaynak kodu', href: 'https://github.com/Ardeko/Revo' },
          ],
        },
        {
          title: 'Apex Shift',
          wide: true,
          metrics: [{ n: '13 sn', l: 'istemciler arası saat farkı' }, { n: '17 ms', l: 'geri sayımlar arası fark' }, { n: '0', l: 'eklenen ağ isteği' }],
          status: 'live',
          meta: 'Yayında · Tarayıcı · 2026',
          desc: 'Oyuncuların kendi pistini çizip oda koduyla arkadaşlarını çağırdığı yarış oyunu. Oyun sunucusu yok: her istemci Firebase üzerinde yalnızca kendi arabasının otoritesi. Sessizce çalışmayan saat senkronunun kaynağını CORS’un gizlediği bir yanıt başlığında buldum ve mevcut yazma isteklerine eklenen sunucu damgasıyla değiştirdim; <b>saatleri 13 sn farklı istemciler artık aynı anda başlıyor</b>.',
          tech: 'JavaScript · Canvas · Firebase Realtime Database',
          links: [{ text: 'Vaka çalışması', href: 'https://ardaguner.com/case/apex-shift' }],
        },
        {
          title: 'Koncolos',
          status: 'wip',
          meta: 'Geliştiriliyor · PC',
          desc: 'Türk mitolojisinden esinlenen, 2–6 kişilik psikolojik korku oyunu. Çok oyunculu mimariyi, oyun tasarımını ve programlamayı ben üstleniyorum.',
          tech: 'Godot 4 · GDScript · GodotSteam · ENet',
          links: [{ text: 'Proje sayfası', href: 'https://ardaguner.com/case/koncolos' }],
        },
        {
          title: 'Rushville, Skyline Swinger, Switch Master',
          stack: true,
          status: 'live',
          meta: 'Yayında · iOS · Android',
          desc: 'Yayımlanan diğer üç mobil oyun: şehir trafiği bulmacası (Godot), sarkaç fiziğiyle çalışan sonsuz koşu (Phaser 3, Capacitor) ve demiryolu makası bulmacası (Unity).',
          tech: 'Godot · Phaser 3 · Capacitor · Unity',
          links: [{ text: 'ardekostudios.com', href: LINKS.studio }],
        },
      ],
    },
    {
      label: 'Kurumsal işler',
      items: [
        {
          title: 'Sarteks Makina',
          status: 'live',
          meta: 'Yayında · Web · 2026',
          desc: 'İplik makineleri ve yedek parçalar için çok dilli ürün kataloğu. Arapça sayfalarda gezinme ve sayfa düzeni sağdan sola akıyor.',
          tech: 'Next.js 16 · TypeScript · Tailwind CSS v4',
          links: [{ text: 'sarteks.com.tr', href: 'https://sarteks.com.tr' }],
        },
        {
          title: 'Be Global Packaging',
          status: 'live',
          meta: 'Yayında · Web · 2026',
          desc: 'Yedi dilde ambalaj kataloğu. Ziyaretçiler ürünlerine göre malzeme ve ambalaj biçimi seçip teklif isteyebiliyor.',
          tech: 'HTML · CSS · JavaScript',
          links: [{ text: 'beglobalpackaging.com', href: 'https://beglobalpackaging.com' }],
        },
        {
          title: 'Baran Makine',
          status: 'wip',
          meta: 'Geliştiriliyor · Web · 2026',
          desc: '1979’dan beri kuyumcu makineleri üreten bir atölyenin Türkçe ve İngilizce sitesi: WebGL giriş sahnesi, 12 makinelik katalog ve teklif formu.',
          tech: 'Next.js 16 · TypeScript · Three.js',
          links: [],
        },
        {
          title: 'Stok Ekstresi',
          status: 'source',
          meta: 'Açık kaynak · Web · 2025',
          desc: 'Stok hareketlerini SQL saklı yordamlarıyla filtrelenebilir bir rapora dönüştüren ASP.NET Core MVC uygulaması. Daha önceki kurumsal iş: Renault MAIS için araç muayene ve randevu yönetimi mobil arayüzü (2024).',
          tech: 'C# · ASP.NET Core MVC · SQL Server',
          links: [{ text: 'Kaynak kodu', href: 'https://github.com/Ardeko/StokEkstresiApp' }],
        },
      ],
    },
    {
      label: 'Ar-Ge ve prototipler',
      cols: 3,
      items: [
        {
          title: 'Otonom Su Altı Dronu',
          status: 'archive',
          meta: 'Teknofest · EVA ekibi · 2023',
          desc: 'Aracın kendi rotasını izleyebilmesi için görüntü işleme ve PID kontrol algoritmaları.',
          tech: 'Python · OpenCV',
          links: [],
        },
        {
          title: 'Boya Ligi',
          status: 'wip',
          meta: 'Prototip · Web · 2026',
          desc: 'Canlı yayın izleyicilerinin renk takımlarına katıldığı arena prototipi. Simülasyon, WebGPU çiziminden ayrı çalışıyor.',
          tech: 'WebGPU · Three.js · TypeScript',
          links: [],
        },
        {
          title: 'Nebula',
          status: 'source',
          meta: 'Açık kaynak · Web · 2025',
          desc: '50 seviyeli ve sonsuz modlu balon patlatma oyunu. Arkasında Python API ve veritabanı çalışıyor.',
          tech: 'React · Phaser 3 · FastAPI · MongoDB',
          links: [{ text: 'Kaynak kodu', href: 'https://github.com/Ardeko/Nebula' }],
        },
      ],
    },
  ],
  outro: {
    lead: 'Arşivin tamamı çevrimiçi.',
    text: 'Kaynak kodu bağlantıları, oynanabilir sürümler ve vaka çalışmalarıyla 29 proje.',
  },
  footer: 'Arda Güner · Özgeçmiş',
};

export const CV = { tr, en };
export { LINKS };
