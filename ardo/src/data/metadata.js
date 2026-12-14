export const baseUrl = 'https://ardaguner.com'

export const pages = {
  '/': {
    tr: ['Arda Güner — Yazılım Mühendisi ve Oyun Geliştirici', 'Yazılım mühendisi ve Ardeko Studios kurucusu Arda Güner’in portfolyosu. İş deneyimi, web ve mobil uygulamalar, bağımsız oyunlar ve Ar-Ge çalışmaları.'],
    en: ['Arda Güner — Software Engineer and Game Developer', 'Portfolio of Arda Güner, software engineer and founder of Ardeko Studios. Explore his work experience, web and mobile apps, independent games and R&D projects.'],
  },
  '/case/koncolos': {
    tr: ['Koncolos — Psikolojik co-op korku oyunu · Arda Güner', 'Türk mitolojisinden esinlenen 2–6 kişilik Koncolos’un geliştirme notları. Godot’ta çok oyunculu mimari, oyuncuya özel korkular, sesler ve Ayazlı vadisi.'],
    en: ['Koncolos — Psychological co-op horror · Arda Güner', 'Inside a horror game for 2–6 players inspired by Turkish mythology. Explore multiplayer architecture, personal scares, sound design and Ayazlı Valley in Godot.'],
    image: '/koncolos/og.jpg',
  },
  '/case/apex-shift': {
    tr: ['Apex Shift — Çok oyunculu yarışın perde arkası · Arda Güner', 'Apex Shift’te bir HTTP başlığının çevrimiçi yarışları nasıl etkilediğini ve hatayı nasıl giderdiğimi anlatıyorum.'],
    en: ['Apex Shift — Inside a multiplayer race · Arda Güner', 'How I traced a multiplayer racing bug in Apex Shift to a single HTTP header.'],
  },
  '/torpidodan/kullanim-kosullari': {
    tr: ['Torpidodan Kullanım Koşulları — Arda Güner', 'Torpidodan kullanım koşulları, adil oyun kuralları, hesap yaptırımları ve itirazlar.'],
    en: ['Torpidodan Terms of Use — Arda Güner', 'Torpidodan terms of use, fair play rules, account sanctions and appeals.'],
  },
  '/torpidodan/hesap-silme': {
    tr: ['Torpidodan — Hesap ve veri silme · Account & data deletion', 'Torpidodan hesabını ve çevrimiçi verilerini uygulama içinden veya e-postayla silme.'],
    en: ['Torpidodan — Account & data deletion', 'How to delete your Torpidodan account and online data in the app or by email.'],
  },
  '/privacy-policy': {
    tr: ['Gizlilik Politikası · Arda Güner', 'Arda Güner ve Ardeko Studios uygulamalarında veri kullanımı ve gizlilik.'],
    en: ['Privacy Policy · Arda Güner', 'Data use and privacy in apps by Arda Güner and Ardeko Studios.'],
  },
  '/codelab': {
    tr: ['Code Lab · Arda Güner', 'Tarayıcıda JavaScript yaz, çalıştır ve çıktıyı incele.'],
    en: ['Code Lab · Arda Güner', 'Write and run JavaScript in the browser and inspect the output.'],
  },
}

export const gameSchema = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: 'Koncolos',
  url: baseUrl + '/case/koncolos',
  image: baseUrl + pages['/case/koncolos'].image,
  author: { '@type': 'Person', name: 'Arda Güner', url: baseUrl },
  publisher: { '@type': 'Organization', name: 'Ardeko Studios' },
  genre: 'Psychological horror',
  gamePlatform: 'PC',
  numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 6 },
}
