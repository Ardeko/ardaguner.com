/* ------------------------------------------------------------------
   Code Lab örnekleri.

   Her örneğin görseli public/codelab/ altında (Antigravity · Gemini 4
   Neon ile üretildi, istemler assets-src/generated/prompts.txt).
   `view`: çalıştırınca hangi sekme öne gelsin — "console" | "preview".
   Kod iki dilde; yorumlar ve çıktı metinleri ziyaretçinin dilinde.
------------------------------------------------------------------- */

export const PRESETS = [
  {
    id: "hello",
    image: "/codelab/hello.webp",
    view: "console",
    code: {
      tr: `// Code Lab'e hoş geldin.
// Ctrl + Enter (Mac'te ⌘ + Enter) ile çalıştır.

const ziyaretci = {
  ad: "Misafir",
  dil: navigator.language,
  saat: new Date().toLocaleTimeString("tr-TR"),
  ilgiAlanlari: ["oyun", "web", "grafik"],
};

console.log("Merhaba,", ziyaretci.ad + "!");
console.info("Konsol nesneleri açılır kapanır biçimde gösterir:");
console.log(ziyaretci);
console.warn("Bu bir uyarı.");
console.error("Bu da bir hata mesajı — korkma, bilerek yazdık.");
`,
      en: `// Welcome to Code Lab.
// Run with Ctrl + Enter (⌘ + Enter on Mac).

const visitor = {
  name: "Guest",
  language: navigator.language,
  time: new Date().toLocaleTimeString("en-GB"),
  interests: ["games", "web", "graphics"],
};

console.log("Hello,", visitor.name + "!");
console.info("The console shows objects as expandable trees:");
console.log(visitor);
console.warn("This is a warning.");
console.error("And this is an error message — on purpose, don't worry.");
`,
    },
  },
  {
    id: "fibonacci",
    image: "/codelab/fibonacci.webp",
    view: "console",
    code: {
      tr: `// Fibonacci dizisi ve altın oran.
// Ardışık iki terimin oranı φ ≈ 1.618'e yaklaşır.

const bellek = new Map();
const fib = (n) => {
  if (n < 2) return n;
  if (!bellek.has(n)) bellek.set(n, fib(n - 1) + fib(n - 2));
  return bellek.get(n);
};

const satirlar = Array.from({ length: 14 }, (_, i) => ({
  n: i + 1,
  deger: fib(i + 1),
  oran: i ? +(fib(i + 1) / fib(i)).toFixed(6) : "—",
}));

console.table(satirlar);
console.log("φ =", (1 + Math.sqrt(5)) / 2);
console.log("fib(90) =", fib(90).toLocaleString("tr-TR"));
`,
      en: `// The Fibonacci sequence and the golden ratio.
// The ratio of consecutive terms approaches φ ≈ 1.618.

const memo = new Map();
const fib = (n) => {
  if (n < 2) return n;
  if (!memo.has(n)) memo.set(n, fib(n - 1) + fib(n - 2));
  return memo.get(n);
};

const rows = Array.from({ length: 14 }, (_, i) => ({
  n: i + 1,
  value: fib(i + 1),
  ratio: i ? +(fib(i + 1) / fib(i)).toFixed(6) : "—",
}));

console.table(rows);
console.log("φ =", (1 + Math.sqrt(5)) / 2);
console.log("fib(90) =", fib(90).toLocaleString("en-GB"));
`,
    },
  },
  {
    id: "sort",
    image: "/codelab/sort.webp",
    view: "preview",
    code: {
      tr: `// Ekleme sıralaması, adım adım.
// canvas, ctx, width, height ve sleep(ms) hazır geliyor.

const N = 36;
const dizi = Array.from({ length: N }, () => Math.random());
let karsilastirma = 0;

function ciz(aktif = -1, hedef = -1) {
  ctx.clearRect(0, 0, width, height);
  const w = width / N;
  dizi.forEach((v, i) => {
    const h = v * (height - 40);
    ctx.fillStyle =
      i === aktif ? "#ffffff" : i === hedef ? "#89aacc" : "rgba(245,245,244,.22)";
    ctx.beginPath();
    ctx.roundRect(i * w + 3, height - h - 12, w - 6, h, 6);
    ctx.fill();
  });
}

for (let i = 1; i < N; i++) {
  let j = i;
  while (j > 0 && dizi[j - 1] > dizi[j]) {
    [dizi[j - 1], dizi[j]] = [dizi[j], dizi[j - 1]];
    karsilastirma++;
    ciz(j - 1, i);
    await sleep(14);
    j--;
  }
}
ciz();
console.log("Sıralandı:", karsilastirma, "yer değiştirme");
`,
      en: `// Insertion sort, step by step.
// canvas, ctx, width, height and sleep(ms) are provided.

const N = 36;
const items = Array.from({ length: N }, () => Math.random());
let swaps = 0;

function draw(active = -1, target = -1) {
  ctx.clearRect(0, 0, width, height);
  const w = width / N;
  items.forEach((v, i) => {
    const h = v * (height - 40);
    ctx.fillStyle =
      i === active ? "#ffffff" : i === target ? "#89aacc" : "rgba(245,245,244,.22)";
    ctx.beginPath();
    ctx.roundRect(i * w + 3, height - h - 12, w - 6, h, 6);
    ctx.fill();
  });
}

for (let i = 1; i < N; i++) {
  let j = i;
  while (j > 0 && items[j - 1] > items[j]) {
    [items[j - 1], items[j]] = [items[j], items[j - 1]];
    swaps++;
    draw(j - 1, i);
    await sleep(14);
    j--;
  }
}
draw();
console.log("Sorted with", swaps, "swaps");
`,
    },
  },
  {
    id: "particles",
    image: "/codelab/particles.webp",
    view: "preview",
    code: {
      tr: `// Parçacık girdabı — imleci önizlemenin üstünde gezdir.

const parcaciklar = Array.from({ length: 900 }, () => ({
  a: Math.random() * Math.PI * 2,
  r: 30 + Math.random() * Math.min(width, height) * 0.45,
  hiz: 0.002 + Math.random() * 0.006,
  boy: Math.random() * 1.6 + 0.3,
}));
const imlec = { x: width / 2, y: height / 2 };
canvas.addEventListener("pointermove", (e) => {
  imlec.x = e.offsetX;
  imlec.y = e.offsetY;
});

function kare() {
  ctx.fillStyle = "rgba(6, 6, 7, 0.22)";
  ctx.fillRect(0, 0, width, height);
  for (const p of parcaciklar) {
    p.a += p.hiz * (220 / p.r);
    const x = imlec.x + Math.cos(p.a) * p.r;
    const y = imlec.y + Math.sin(p.a) * p.r * 0.62;
    ctx.fillStyle = p.r < 120 ? "#ffffff" : "rgba(137, 170, 204, 0.75)";
    ctx.fillRect(x, y, p.boy, p.boy);
  }
  requestAnimationFrame(kare);
}
kare();
console.log(parcaciklar.length, "parçacık dönüyor");
`,
      en: `// Particle vortex — move your cursor over the preview.

const particles = Array.from({ length: 900 }, () => ({
  a: Math.random() * Math.PI * 2,
  r: 30 + Math.random() * Math.min(width, height) * 0.45,
  speed: 0.002 + Math.random() * 0.006,
  size: Math.random() * 1.6 + 0.3,
}));
const cursor = { x: width / 2, y: height / 2 };
canvas.addEventListener("pointermove", (e) => {
  cursor.x = e.offsetX;
  cursor.y = e.offsetY;
});

function frame() {
  ctx.fillStyle = "rgba(6, 6, 7, 0.22)";
  ctx.fillRect(0, 0, width, height);
  for (const p of particles) {
    p.a += p.speed * (220 / p.r);
    const x = cursor.x + Math.cos(p.a) * p.r;
    const y = cursor.y + Math.sin(p.a) * p.r * 0.62;
    ctx.fillStyle = p.r < 120 ? "#ffffff" : "rgba(137, 170, 204, 0.75)";
    ctx.fillRect(x, y, p.size, p.size);
  }
  requestAnimationFrame(frame);
}
frame();
console.log(particles.length, "particles spinning");
`,
    },
  },
  {
    id: "async",
    image: "/codelab/async.webp",
    view: "console",
    code: {
      tr: `// async / await ve paralel işler.
// Üst düzeyde await kullanabilirsin.

const indir = async (ad, ms) => {
  await sleep(ms);
  console.log(\`✓ \${ad} indi (\${ms} ms)\`);
  return { ad, ms };
};

console.info("Sırayla:");
let t = performance.now();
await indir("profil.json", 300);
await indir("projeler.json", 450);
console.log("Toplam:", Math.round(performance.now() - t), "ms");

console.info("Paralel (Promise.all):");
t = performance.now();
const sonuclar = await Promise.all([
  indir("oyunlar.json", 400),
  indir("arsiv.json", 250),
  indir("istatistik.json", 350),
]);
console.log("Toplam:", Math.round(performance.now() - t), "ms");
console.log(sonuclar);
`,
      en: `// async / await and parallel work.
// Top-level await works here.

const download = async (name, ms) => {
  await sleep(ms);
  console.log(\`✓ \${name} loaded (\${ms} ms)\`);
  return { name, ms };
};

console.info("One after another:");
let t = performance.now();
await download("profile.json", 300);
await download("projects.json", 450);
console.log("Total:", Math.round(performance.now() - t), "ms");

console.info("In parallel (Promise.all):");
t = performance.now();
const results = await Promise.all([
  download("games.json", 400),
  download("archive.json", 250),
  download("stats.json", 350),
]);
console.log("Total:", Math.round(performance.now() - t), "ms");
console.log(results);
`,
    },
  },
];

export const presetById = (id) => PRESETS.find((p) => p.id === id);
