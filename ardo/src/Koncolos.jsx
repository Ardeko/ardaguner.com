import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import "./Koncolos.css";

const scenes = [
  ["south", "Köy meydanı", "Village square", "Kar altındaki taş evler ve bir karakter modeli", "Stone houses in the snow with a character model"],
  ["west", "Batı yamacı", "West slope", "Odun yığınının yanındaki evin kapısına düşen fener ışığı", "A flashlight falls on a door beside a stack of logs"],
  ["north", "Kuzey yolu", "North road", "Karanlık ormanın kıyısında karla kaplı yol", "Snowy road at the edge of a dark forest"],
  ["road", "Orman", "Forest", "Ay ışığında orman yolu ve uzakta bir kulübe", "Moonlit forest path leading to a cabin", true],
  ["turbine", "Santral", "Power plant", "Akkıyı’nın türbin salonunda kırmızı alarm ışığı", "A red warning light in the Akkıyı turbine hall", true],
];

// Sesler yalnızca düğmeye basılınca yüklenir. Aynı rüzgâr kaydı
// dinlenirken de bakış açısı değiştirilebilir.
function SoundScene({ tr }) {
  const [player, setPlayer] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const wind = useRef(null);
  const twig = useRef(null);
  const cue = useRef(false);

  function stop() {
    wind.current.pause();
    twig.current.pause();
    setPlaying(false);
  }

  function play() {
    cue.current = false;
    setError(false);
    wind.current.currentTime = 0;
    twig.current.currentTime = 0;
    setPlaying(true);
    wind.current.play().catch(e => {
      if (wind.current && e.name !== "AbortError") { stop(); setError(true); }
    });
  }

  function tick() {
    if (!cue.current && wind.current.currentTime >= 3 && !wind.current.paused) {
      cue.current = true;
      if (player === 0) twig.current.play().catch(() => setError(true));
    }
  }

  useEffect(() => {
    const air = wind.current;
    const branch = twig.current;
    return () => { air.pause(); branch.pause(); };
  }, []);

  return (
    <div className="k-sound">
      <div className="k-switch" role="group" aria-label={tr ? "Dinleyici" : "Listener"}>
        {[0,1].map(i => (
          <button type="button" key={i} aria-pressed={player === i}
            onClick={() => { setPlayer(i); if (playing) { twig.current.pause(); play(); } }}>
            {tr ? "Oyuncu" : "Player"} 0{i + 1}
          </button>
        ))}
      </div>
      <div className="k-listen">
        <button type="button" onClick={playing ? stop : play}>
          <span aria-hidden="true">{playing ? "■" : "▶"}</span>
          {playing ? (tr ? "Durdur" : "Stop") : (tr ? "Dinle" : "Listen")} · 7 s
        </button>
        <span className={playing ? "k-signal playing" : "k-signal"} aria-hidden="true">
          {Array.from({length: 39}, (_, i) => <i key={i} style={{"--bar": i, height: 8 + (i * 37 % 17) + (player === 0 && i === 17 ? 24 : 0)}} />)}
        </span>
      </div>
      <p aria-live="polite">
        {error ? (tr ? "Ses yüklenemedi." : "Audio unavailable.") :
          player === 0 ? (tr ? "Rüzgârın içinden kuru bir dalın kırıldığını duyuyorsun." : "A dry branch snaps through the wind.") :
          (tr ? "Yanında yürüyen arkadaşın yalnızca rüzgârı duyuyor." : "The friend beside you hears only the wind.")}
      </p>
      <audio ref={wind} src="/koncolos/wind.wav" preload="none" onTimeUpdate={tick} onEnded={stop} />
      <audio ref={twig} src="/koncolos/twig.wav" preload="none" />
    </div>
  );
}

export default function Koncolos({ language }) {
  const tr = language === "tr";
  const [index, setIndex] = useState(0);
  const slide = scenes[index];
  const back = tr ? "Projelere dön" : "Back to projects";
  const art = tr ? "Konsept çizimi" : "Concept art";
  const sections = tr ? [
    ["Ortak dünya", "Grup sisin içinde bir kapıyı açtığında, kapı herkes için açılmalı. Oyunculardan biri oturumu yönetiyor. Görevler, kapılar ve yaratığın takibi bu makinede karara bağlanıyor. Steam üzerinden GodotSteam, doğrudan IP bağlantısında ENet kullanıyorum."],
    ["Kişisel korku", "Bir belgeyi okuduktan sonra omzunun arkasından bir fısıltı gelebilir. Yakınında beliren silüeti yalnızca sen görebilirsin. Bu yanılsamaları her oyuncunun cihazında ayrı çalıştırıyorum. Takımın ilerlemesi ve ortak dünya aynı kalıyor."],
    ["Gerilimin ritmi", "Koncolos’un her turda gizli bir mizacı var. Sabırlıysa uzaktan izliyor, saldırgansa daha erken takibe geçiyor. Gerilimi yöneten sistem sakinlik, yükseliş, doruk ve rahatlama evreleri arasında geçiş yapıyor."],
  ] : [
    ["A shared world", "When the group opens a door in the fog, it has to open for everyone. One player hosts the session. That machine controls objectives, doors and the creature’s pursuit. I use GodotSteam for Steam sessions and ENet for direct IP connections."],
    ["Private scares", "After reading a document you might hear a whisper over your shoulder. Only you might see the figure nearby. I run these illusions locally on each player’s machine so the world and the team’s progress stay in sync."],
    ["The rhythm of fear", "Koncolos has a hidden temperament each round. A patient creature watches from afar. An aggressive one gives chase sooner. A tension director shapes the encounter through calm, build-up, peak and release."],
  ];

  return (
    <main className="page k-page" id="koncolos">
      <header className="k-cover">
        <img src="/koncolos/cover.webp" alt="" loading="eager"
          srcSet="/koncolos/cover-sm.webp 800w, /koncolos/cover.webp 1600w" sizes="100vw" />
        <div className="shell">
          <Link to="/#work" onClick={e => e.stopPropagation()} className="k-back">← {back}</Link>
          <div className="k-headline">
            <span className="eyebrow">Ardeko Studios · {tr ? "Geliştiriliyor" : "In development"}</span>
            <h1><img src="/koncolos/wordmark.webp" alt="Koncolos" width="810" height="270" /></h1>
            <p>{tr ? <>Türk mitolojisinden esinlenen, <span style={{ whiteSpace: "nowrap" }}>2–6</span> kişilik psikolojik korku oyunu.</> : "Psychological co-op horror for 2–6 players, inspired by Turkish mythology."}</p>
          </div>
          <small>{tr ? "Tanıtım çizimi" : "Promotional artwork"}</small>
        </div>
      </header>
      <div className="shell k-content">
        <div className="k-specs">
          <span>Godot 4.7.2 · GDScript</span><span>PC · Steam / ENet</span>
          <a href="#ayazli">{tr ? "Geliştirme kareleri" : "Development stills"} ↓</a>
        </div>
        <section className="k-intro">
          <Reveal>
            <span className="eyebrow">{tr ? "Ses deneyi" : "Sound experiment"}</span>
            <h2 className="display">{tr ? "Sen de duydun mu?" : "Did you hear that too?"}</h2>
            <p>{tr ? "İki oyuncu aynı yolda yan yana yürüyor. Kimin kulağından dinlediğini değiştir. Bu kısa örneği oyunun rüzgâr ve dal sesleriyle hazırladım." : "Two players walk side by side. Switch between them to hear the difference. I built this demonstration with the game’s wind and branch recordings."}</p>
          </Reveal>
          <SoundScene tr={tr} />
        </section>
        <div className="k-systems">
          {sections.map(([title, text], i) => (
            <Reveal as="section" key={title} delay={i * 70}>
              <span>0{i + 1}</span><h2>{title}</h2><p>{text}</p>
            </Reveal>
          ))}
        </div>
        <section id="ayazli">
          <span className="eyebrow">Zemheri · {tr ? "Dünya tasarımı" : "World design"}</span>
          <h2 className="display">{tr ? "Ayazlı vadisi" : "Ayazlı Valley"}</h2>
          <p>{tr ? "Zemheri’de orman yolundan Ayazlı’ya inerken kar giderek ağırlaşıyor. Köydeki pencerelerin sıcak ışığı, kıyıda yerini santralin uyarı lambalarına bırakıyor." : "In Zemheri, the snow deepens as the trail winds down through the forest into Ayazlı. The warm windows of the village give way to warning lights on the coast."}</p>
          <div className="k-views" role="group" aria-label={tr ? "Sahneler" : "Scenes"}>
            {scenes.map((scene,i) => <button type="button" key={scene[0]} onClick={() => setIndex(i)}
              aria-pressed={index === i}>{scene[tr ? 1 : 2]}</button>)}
          </div>
          <figure className="k-frame">
            <img key={slide[0]} src={`/koncolos/${slide[0]}.webp`} alt={slide[tr ? 3 : 4]} loading="lazy" />
            <figcaption aria-live="polite">
              <span>{slide[tr ? 1 : 2]}</span>
              {slide[5] ? art : tr ? "Godot · Geliştirme karesi" : "Godot · Development still"}
            </figcaption>
          </figure>
        </section>
        <section className="k-credits">
          <div><span className="eyebrow">Ardeko Studios</span>
            <h2 className="display">{tr ? "Yapım süreci" : "Making Koncolos"}</h2></div>
          <div>
            <p>{tr ? "İlk prototipte yalnızca orman vardı. Ayazlı’yı kurarken köy evlerini, bendi ve santrali aynı vadide birbirine bağladım. Şimdi küçük ve kalabalık gruplarda bölüm geçişlerini ve ekip içi uyumu sınamaya odaklanıyoruz." : "The first prototype took place in a forest. As I built Ayazlı, I connected the village houses, the dam and the power plant in one valley. Our next focus is testing chapter transitions and team coordination with both small and full groups."}</p>
            <p><strong>Arda Güner</strong>{tr ? "Oyun yönetimi ve tasarımı, programlama, hikâye, sanat yönetimi ve bölüm tasarımı." : "Game direction and design, programming, writing, art direction and level design."}</p>
            <p><strong>Cem Güner</strong>{tr ? "Ses tasarımı ve efektler." : "Sound design and effects."}</p>
          </div>
        </section>
        <Link className="btn btn-ghost" to="/#work" onClick={e => e.stopPropagation()}>← {back}</Link>
      </div>
    </main>
  );
}
