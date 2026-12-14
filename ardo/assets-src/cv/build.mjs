/* ------------------------------------------------------------------
   Özgeçmiş PDF'lerini üretir.

     node assets-src/cv/build.mjs                  → public/files altına yazar
     node assets-src/cv/build.mjs <klasör>         → deneme çıktısı (canlı dosyaya dokunmaz)
     node assets-src/cv/build.mjs <klasör> --png   → her sayfanın PNG'sini de yazar

   Vite sunucusunu kendi açar (font ve modül importları file:// ile
   çalışmıyor) ve headless Chrome'u DevTools protokolüyle sürer.
   `--print-to-pdf` + `--virtual-time-budget` Vite'ın HMR soketi açıkken
   hiç dönmüyor; bu yüzden sayfanın hazır olduğunu kendimiz bekliyoruz.

   Baskıdan önce şablonun yazdığı data-slack değerini okur: bir kap
   taşıyorsa (negatif mm) PDF'i yazmadan hata verir. Sabit boyutlu
   sayfalarda taşma başka türlü fark edilmiyor.
------------------------------------------------------------------- */

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const png = args.includes('--png');
const hedef = path.resolve(args.find((a) => !a.startsWith('--')) || path.join(kok, 'public/files'));

const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));

if (!CHROME) throw new Error('Chrome bulunamadı; CHROME_PATH ile yolunu ver.');

const CIKTILAR = [
  { sorgu: '', dosya: 'arda-guner-ozgecmis-tr.pdf' },
  { sorgu: '?en', dosya: 'arda-guner-resume-en.pdf' },
];

const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

/* --- Chrome + küçük bir CDP istemcisi -------------------------------- */

const profil = mkdtempSync(path.join(os.tmpdir(), 'cv-chrome-'));
const tarayici = spawn(
  CHROME,
  ['--headless=new', '--disable-gpu', '--remote-debugging-port=0', `--user-data-dir=${profil}`, 'about:blank'],
  { stdio: ['ignore', 'ignore', 'pipe'] },
);

const wsAdresi = await new Promise((resolve, reject) => {
  let tampon = '';
  const sure = setTimeout(() => reject(new Error('Chrome açılmadı.')), 30000);
  tarayici.stderr.on('data', (d) => {
    tampon += d;
    const m = tampon.match(/DevTools listening on (ws:\/\/\S+)/);
    if (m) {
      clearTimeout(sure);
      resolve(m[1]);
    }
  });
});

const ws = new WebSocket(wsAdresi);
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = reject;
});

let sira = 0;
const bekleyen = new Map();
ws.onmessage = (e) => {
  const msg = JSON.parse(e.data);
  const b = bekleyen.get(msg.id);
  if (!b) return;
  bekleyen.delete(msg.id);
  if (msg.error) b.reject(new Error(msg.error.message));
  else b.resolve(msg.result);
};
const cdp = (method, params = {}, sessionId) =>
  new Promise((resolve, reject) => {
    const id = ++sira;
    bekleyen.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

/* --- Üretim ---------------------------------------------------------- */

mkdirSync(hedef, { recursive: true });

const sunucu = await createServer({ root: kok, logLevel: 'error', server: { port: 5199 } });
await sunucu.listen();
const taban = sunucu.resolvedUrls.local[0].replace(/\/$/, '');

let hata = false;
try {
  for (const { sorgu, dosya } of CIKTILAR) {
    const { targetId } = await cdp('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp('Target.attachToTarget', { targetId, flatten: true });
    const s = (m, p) => cdp(m, p, sessionId);
    const js = async (expression) =>
      (await s('Runtime.evaluate', { expression, returnByValue: true })).result.value;

    await s('Page.enable');
    await s('Emulation.setEmulatedMedia', { media: 'print' });
    await s('Emulation.setDeviceMetricsOverride', { width: 794, height: 1123, deviceScaleFactor: 2, mobile: false });
    await s('Page.navigate', { url: `${taban}/assets-src/cv/resume.html${sorgu}` });

    let olcum = '';
    for (let i = 0; i < 150 && !olcum; i++) {
      await bekle(200);
      olcum = await js('document.documentElement.dataset.slack || ""').catch(() => '');
    }
    if (!olcum) throw new Error(`${dosya}: sayfa ölçümü okunamadı (render tamamlanmadı).`);

    const bosluk = JSON.parse(olcum);
    const tasan = Object.entries(bosluk).filter(([, v]) => v < 0);
    console.log(dosya, 'kalan boşluk (mm):', bosluk);

    if (png) {
      const kutular = await js(
        `JSON.stringify([...document.querySelectorAll('.page')].map(p => { const r = p.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height, scale: 1 } }))`,
      );
      for (const [i, clip] of JSON.parse(kutular).entries()) {
        const { data } = await s('Page.captureScreenshot', { format: 'png', clip, captureBeyondViewport: true });
        writeFileSync(path.join(hedef, dosya.replace('.pdf', `-${i + 1}.png`)), Buffer.from(data, 'base64'));
      }
    }

    if (tasan.length) {
      console.error(`  TAŞMA: ${tasan.map(([k, v]) => `${k} ${v} mm`).join(', ')} — PDF yazılmadı.`);
      hata = true;
    } else {
      const { data } = await s('Page.printToPDF', {
        printBackground: true,
        preferCSSPageSize: true,
        marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0,
      });
      const cikti = path.join(hedef, dosya);
      writeFileSync(cikti, Buffer.from(data, 'base64'));
      console.log('  →', cikti);
    }
    await cdp('Target.closeTarget', { targetId });
  }
} finally {
  await sunucu.close();
  await cdp('Browser.close').catch(() => {});
  ws.close();
  tarayici.kill();
  await bekle(300);
  rmSync(profil, { recursive: true, force: true, maxRetries: 5 });
}

process.exit(hata ? 1 : 0);
