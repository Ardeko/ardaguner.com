const GH = 'https://github.com/Ardeko';

/* `accent` (yalnız öne çıkanlarda): vitrin kartının hover parıltısı.
   Renk uydurulmadı, her oyunun KENDİ kapak görselinden alındı
   (Torpidodan galeri sarısı, Apex yarış kırmızısı...). Kart üzerine
   gelinmedikçe görünmüyor; site paleti tek renkli kalıyor. */

export const CATEGORIES = ['game', 'app', 'web', 'corporate', 'rnd'];

export const STATUSES = ['live', 'source', 'wip', 'restricted', 'archive'];

export const PROJECTS = [
  {
    id: 'unichain',
    category: 'app',
    status: 'archive',
    platforms: 'WEB',
    tech: ['Blockchain'],
    image: null,
    links: {},
  },
  {
    id: 'protocol',
    year: 2023,
    month: 7,
    category: 'game',
    status: 'source',
    platforms: 'WEB',
    tech: ['JavaScript', 'HTML5 Canvas'],
    image: null,
    links: { github: `${GH}/protocol` },
  },
  {
    id: 'ardobot',
    year: 2023,
    month: 8,
    category: 'app',
    status: 'source',
    platforms: 'DISCORD',
    tech: ['Node.js', 'Discord.js', 'AI'],
    image: null,
    links: { github: `${GH}/ardobot` },
  },
  {
    id: 'teknofest',
    year: 2023,
    category: 'rnd',
    status: 'archive',
    platforms: 'EMBEDDED',
    tech: ['Python', 'OpenCV'],
    image: null,
    links: {},
  },
  {
    id: 'wordeko',
    year: 2024,
    month: 4,
    category: 'game',
    status: 'source',
    platforms: 'WEB',
    tech: ['JavaScript'],
    image: null,
    links: { github: `${GH}/wordeko` },
  },
  {
    id: 'legendOfRey',
    featured: 6,
    accent: '#c9a64a',
    year: 2024,
    category: 'game',
    status: 'live',
    platforms: 'DESKTOP',
    tech: ['Python', 'Pygame'],
    image: '/games/legend-of-rey.jpg',
    links: { github: GH + '/Legend-Of-Rey', itch: 'https://ardeko.itch.io/legend-of-rey' },
  },
  {
    id: 'renault',
    year: 2024,
    category: 'corporate',
    status: 'restricted',
    platforms: 'MOBILE',
    tech: [],
    image: null,
    links: {},
  },
  {
    id: 'ardaguner',
    year: 2024,
    month: 11,
    category: 'web',
    status: 'live',
    platforms: 'WEB',
    tech: ['React', 'Vite'],
    image: '/shots/ardaguner.webp',
    links: { github: `${GH}/ardaguner.com`, live: 'https://ardaguner.com' },
  },
  {
    id: 'stok',
    year: 2025,
    month: 6,
    category: 'corporate',
    status: 'source',
    platforms: 'WEB',
    tech: ['C#', 'ASP.NET Core MVC', 'MSSQL'],
    image: null,
    links: { github: `${GH}/StokEkstresiApp` },
  },
  {
    id: 'ardio',
    featured: 2,
    accent: '#8f7dff',
    accent2: '#3fe0d2',
    year: 2025,
    month: 7,
    category: 'app',
    status: 'live',
    platforms: 'WEB · WINDOWS',
    tech: ['ASP.NET Core', 'SignalR', 'WebRTC'],
    image: '/games/ardio.jpg',
    links: {
      github: GH + '/Revo',
      live: 'https://ardio.space',
      promo: 'https://ardio.site',
      download: `${GH}/Revo/releases/latest/download/Ardio-Setup.exe`,
    },
  },
  {
    id: 'nebula',
    year: 2025,
    month: 7,
    category: 'game',
    status: 'source',
    platforms: 'WEB',
    tech: ['React', 'Phaser 3', 'FastAPI', 'MongoDB'],
    image: null,
    links: { github: `${GH}/Nebula` },
  },
  {
    id: 'switchMaster',
    featured: 5,
    accent: '#3ee0e6',
    year: 2026,
    month: 5,
    category: 'game',
    status: 'live',
    platforms: 'IOS · ANDROID',
    tech: ['Unity', 'iOS', 'Android'],
    image: '/games/switch.jpg',
    links: {
      appStore:
        'https://apps.apple.com/tr/app/switch-master-railway/id6770972534?l=tr',
      googlePlay:
        'https://play.google.com/store/apps/details?id=com.ardeko.switchmaster&pcampaignid=web_share',
    },
  },
  {
    id: 'ardekostudios',
    year: 2026,
    month: 5,
    category: 'web',
    status: 'live',
    platforms: 'WEB',
    tech: ['React 19', 'Vite 8', 'Tailwind v4'],
    image: '/shots/ardekostudios.webp',
    links: {
      github: `${GH}/ardekostudios.com`,
      live: 'https://ardekostudios.com',
    },
  },
  {
    id: 'kafa',
    year: 2026,
    month: 6,
    category: 'game',
    status: 'wip',
    platforms: 'IOS · ANDROID',
    tech: ['Godot'],
    image: null,
    links: {},
  },
  {
    id: 'rushville',
    featured: 3,
    accent: '#f0a35e',
    year: 2026,
    month: 6,
    category: 'game',
    status: 'live',
    platforms: 'IOS · ANDROID',
    tech: ['Godot'],
    image: '/games/rushville.jpg',
    links: {
      appStore: 'https://apps.apple.com/tr/app/rushville/id6808291839?l=tr',
      googlePlay:
        'https://play.google.com/store/apps/details?id=com.ardeko.rushville',
    },
  },
  {
    id: 'skyline',
    featured: 4,
    accent: '#8fe3ec',
    year: 2026,
    month: 6,
    category: 'game',
    status: 'live',
    platforms: 'IOS · ANDROID',
    tech: ['Phaser 3', 'Capacitor'],
    image: '/games/skyline-swinger-cover.webp',
    artwork: {
      width: 1600,
      height: 900,
      srcSet: '/games/skyline-swinger-cover-640.webp 640w, /games/skyline-swinger-cover.webp 1600w',
      sizes: '(min-width: 1328px) 692px, (min-width: 860px) 58vw, 90vw',
    },
    links: {
      appStore:
        'https://apps.apple.com/tr/app/skyline-swinger/id6807957503?l=tr',
      googlePlay:
        'https://play.google.com/store/apps/details?id=com.ardeko.skylineswinger',
    },
  },
  {
    id: 'sarteks',
    year: 2026,
    month: 6,
    category: 'corporate',
    status: 'live',
    platforms: 'WEB',
    tech: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'Matter.js'],
    image: '/shots/sarteks.webp',
    links: { live: 'https://sarteks.com.tr' },
  },
  {
    id: 'forza',
    accent: '#38bdf8',
    year: 2026,
    month: 8,
    category: 'game',
    status: 'live',
    platforms: 'WEB · BROWSER',
    tech: ['JavaScript', 'Canvas'],
    image: '/games/forza.jpg',
    links: { play: '/forza-orbit.html' },
  },
  {
    id: 'apex',
    featured: 7,
    accent: '#d93c2a',
    year: 2026,
    month: 8,
    category: 'game',
    status: 'live',
    platforms: 'WEB · BROWSER',
    tech: ['JavaScript', 'Canvas', 'Firebase RTDB', 'Netcode'],
    image: '/games/apex-shift-cover.webp',
    artwork: {
      width: 1600,
      height: 900,
      srcSet: '/games/apex-shift-cover-640.webp 640w, /games/apex-shift-cover.webp 1600w',
      sizes: '(min-width: 1328px) 387px, (min-width: 860px) 33vw, 90vw',
    },
    links: { play: '/apex-shift/index.html' },
  },
  {
    id: 'dny',
    year: 2026,
    month: 8,
    category: 'corporate',
    status: 'live',
    platforms: 'WEB',
    tech: ['HTML', 'CSS', 'SEO'],
    image: '/shots/dny.webp',
    links: {
      live: 'https://dny.com.tr/',
      github: GH + '/dny-bilisim',
    },
  },
  {
    id: 'torpidodan',
    featured: 1,
    accent: '#f7bd3f',
    year: 2026,
    month: 8,
    category: 'game',
    status: 'live',
    platforms: 'IOS · ANDROID',
    tech: ['React', 'TypeScript', 'Capacitor', 'Firebase'],
    image: '/games/torpidodan.svg',
    links: {
      appStore: 'https://apps.apple.com/tr/app/torpidodan/id6807162427?l=tr',
      googlePlay:
        'https://play.google.com/store/apps/details?id=com.ardeko.torpidodan',
    },
  },
  {
    id: 'decoy',
    accent: '#a5b4fc',
    year: 2026,
    month: 8,
    category: 'game',
    status: 'live',
    platforms: 'WEB · ONLINE',
    tech: ['JavaScript', 'Firebase', 'Firestore'],
    image: '/games/decoy.svg',
    links: { play: 'https://ardekostudios.com/decoy/' },
  },
  {
    id: 'erafront',
    year: 2026,
    month: 8,
    category: 'game',
    status: 'wip',
    platforms: 'WINDOWS',
    tech: ['Delphi', 'FireMonkey'],
    image: null,
    links: {},
  },
  {
    id: 'metroray',
    year: 2026,
    month: 8,
    category: 'game',
    status: 'wip',
    platforms: 'DESKTOP',
    tech: ['Phaser 3', 'Matter.js', 'JavaScript'],
    image: null,
    links: {},
  },
  {
    id: 'mobileKit',
    year: 2026,
    month: 9,
    category: 'rnd',
    status: 'archive',
    platforms: 'IOS · ANDROID',
    tech: ['GitHub Actions', 'Capacitor', 'Godot'],
    image: null,
    links: {},
  },
  {
    id: 'boya',
    year: 2026,
    month: 11,
    category: 'rnd',
    status: 'wip',
    platforms: 'WEB',
    tech: ['WebGPU', 'Three.js', 'TypeScript'],
    image: null,
    links: {},
  },
  {
    id: 'beglobal',
    year: 2026,
    month: 12,
    category: 'corporate',
    status: 'live',
    platforms: 'WEB',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/shots/beglobal.webp',
    thumbnail: '/shots/beglobal-sm.webp',
    links: { live: 'https://beglobalpackaging.com' },
  },
  {
    id: 'baranmakine',
    year: 2026,
    month: 12,
    category: 'corporate',
    status: 'wip',
    platforms: 'WEB',
    tech: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'Three.js'],
    image: '/shots/baranmakine.webp',
    links: { live: 'https://kuyumcuelaletleri.com' },
  },
  {
    id: 'koncolos',
    featured: 0,
    year: 2026,
    month: 12,
    category: 'game',
    status: 'wip',
    platforms: 'PC',
    tech: ['Godot 4.7.2', 'GDScript', 'GodotSteam', 'ENet'],
    image: '/koncolos/cover-sm.webp',
    links: { study: '/case/koncolos' },
  },
];

/* --- Seçiciler ----------------------------------------------------- */

export const featuredProjects = () =>
  PROJECTS.filter((p) => p.featured != null).sort((a, b) => a.featured - b.featured);

export const stats = () => ({
  projects: PROJECTS.length,
  live: PROJECTS.filter((p) => p.status === 'live').length,
  games: PROJECTS.filter((p) => p.category === 'game').length,
});

export const withImage = () => PROJECTS.filter((p) => p.image);

const monthOf = (p) => p.month ?? 6;

export const chronological = () =>
  [...PROJECTS].sort(
    (a, b) => (b.year || 0) - (a.year || 0) || monthOf(b) - monthOf(a) || (a.featured ?? Infinity) - (b.featured ?? Infinity)
  );

export function groupByYear(items = chronological()) {
  const years = [];

  for (const item of items) {
    const last = years[years.length - 1];

    if (last && last.year === item.year) {
      last.items.push(item);
    } else {
      years.push({
        year: item.year,
        items: [item],
      });
    }
  }

  return years;
}
