import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { baseUrl, pages, gameSchema } from './src/data/metadata.js'

/* Hesap silme sayfasının statik kopyası.

   SPA tek bir index.html basıyor; /torpidodan/hesap-silme açıldığında
   ham HTML'de ana sayfanın başlığı ve açıklaması görünüyordu. Mağaza
   denetleyicileri ve bağlantı önizlemeleri JS çalıştırmadan okuyor.
   Bu eklenti derlenmiş index.html'in bir kopyasını sayfaya özgü
   <title> / description / canonical / og ile yazıyor. Cloudflare Pages
   torpidodan/hesap-silme.html dosyasını uzantısız adresten sunuyor.
   Metinler AccountDeletion.jsx'teki DELETION_META ile aynı kalmalı. */
const SAYFALAR = [
  ...Object.entries(pages).filter(([path]) => path !== '/' && !path.startsWith('/torpidodan/')).map(([path, page]) => ({
    file: path.slice(1) + '.html',
    url: baseUrl + path,
    title: page.tr[0],
    description: page.tr[1],
    image: page.image,
  })),
  {
    file: 'torpidodan/hesap-silme.html',
    url: 'https://ardaguner.com/torpidodan/hesap-silme',
    title: 'Torpidodan — Hesap ve veri silme · Account & data deletion',
    description:
      'Torpidodan hesabını ve çevrimiçi verilerini silme: uygulama içinden anında ya da uygulamayı sildiysen e-postayla. How to delete your Torpidodan account and online data.',
  },
  {
    file: 'torpidodan/kullanim-kosullari.html',
    url: 'https://ardaguner.com/torpidodan/kullanim-kosullari',
    title: 'Torpidodan — Kullanım Koşulları · Terms of Use',
    description:
      'Torpidodan kullanım koşulları: adil oyun, açık (bug) kullanımı yasağı, hesap yaptırımları ve itiraz. Terms of use for Torpidodan: fair play, exploit prohibition, enforcement and appeals.',
  },
]

const kacir = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function statikSayfalar() {
  return {
    name: 'statik-sayfalar',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const kok = bundle['index.html']
      if (!kok) return
      const html = String(kok.source)
      const urls = [baseUrl + '/', ...SAYFALAR.map(s => s.url)]
      this.emitFile({
        type: 'asset', fileName: 'sitemap.xml',
        source: '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
          urls.map(url => '<url><loc>' + url + '</loc></url>').join('') + '</urlset>',
      })
      for (const s of SAYFALAR) {
        const title = kacir(s.title)
        const desc = kacir(s.description)
        const out = html
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${desc}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${s.url}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${s.url}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${desc}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${desc}$2`)
          .replaceAll(baseUrl + '/og.jpg', baseUrl + (s.image || '/og.jpg'))
          .replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*(")/g, `$1${title}$2`)
          .replace('</head>', s.url === gameSchema.url
            ? `<script type="application/ld+json" id="game-schema">${JSON.stringify(gameSchema)}</script></head>`
            : '</head>')
        this.emitFile({ type: 'asset', fileName: s.file, source: out })
      }
    },
  }
}

// Vite dev sunucusunda da public/ altındaki oyun klasörlerini doğrudan aç.
function gameIndexes() {
  function install(server) {
    server.middlewares.use((req, _, next) => {
      req.url = req.url.replace(/^\/(apex-shift|switch-master)\/(?=\?|$)/, '/$1/index.html')
      next()
    })
  }
  return { name: 'game-indexes', configureServer: install, configurePreviewServer: install }
}
export default defineConfig({
  plugins: [react(), gameIndexes(), statikSayfalar()],
  assetsInclude: ['**/*.JPG', '**/*.jpeg']
})
