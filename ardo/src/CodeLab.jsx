import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import KineticTitle from "./motion/KineticTitle";
import Reveal from "./Reveal";
import { azalt, hassasIsaretci } from "./motion/core";
import { useSpotlight } from "./motion/pointer";
import { lenisRef } from "./motion/lenis";
import { PRESETS, presetById } from "./codelab/presets";
import { belgeOlustur, editorSatiri, BOS_BELGE, canvasKullaniyor, canliDongu } from "./codelab/sandbox";
import ConsoleView from "./codelab/ConsoleView";
import { sure } from "./codelab/format";
import "./CodeLab.css";

/* ------------------------------------------------------------------
   Code Lab — tarayıcıda çalışan JavaScript deney alanı.

   Üç bölüm:
   1) Giriş: kinetik başlık + Neon ile üretilmiş cam monolit görseli
      (imleçle hafif paralaks, kendi kendine yavaşça süzülüyor).
   2) Örnekler: beş kart; seçince kod editöre yüklenip çalışıyor.
      Monaco'nun geri alma yığını korunuyor (Ctrl+Z eski koda döner).
   3) Çalışma alanı: pencere çerçevesinde editör | sürüklenebilir
      bölme | Konsol / Önizleme sekmeleri + durum çubuğu.

   Kod sandbox.js'teki izole iframe'de çalışıyor. Konsol mesajları
   rAF ile toplu işleniyor: rAF içinde log basan bir döngü React'i
   her mesajda yeniden çizdirmesin. Konsol 500 satırda kırpılıyor.
------------------------------------------------------------------- */

const DEPO = "ardo-codelab";
const SINIR = 500;

const yeniId = () => Math.random().toString(36).slice(2, 10);

function temaTanimla(monaco) {
  monaco.editor.defineTheme("ardo-night", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "6f737b", fontStyle: "italic" },
      { token: "keyword", foreground: "89aacc" },
      { token: "string", foreground: "dcc9a3" },
      { token: "string.escape", foreground: "e8b98a" },
      { token: "number", foreground: "a9d8c8" },
      { token: "regexp", foreground: "e0a4a4" },
      { token: "type", foreground: "c9d7e6" },
      { token: "identifier", foreground: "eeeeec" },
      { token: "delimiter", foreground: "8a8f98" },
      { token: "delimiter.bracket", foreground: "a8adb6" },
    ],
    colors: {
      "editor.background": "#0b0b0d",
      "editor.foreground": "#eeeeec",
      "editorGutter.background": "#0b0b0d",
      "editor.lineHighlightBackground": "#ffffff07",
      "editor.lineHighlightBorder": "#00000000",
      "editorLineNumber.foreground": "#ffffff2b",
      "editorLineNumber.activeForeground": "#ffffffb3",
      "editorCursor.foreground": "#ffffff",
      "editor.selectionBackground": "#89aacc38",
      "editor.inactiveSelectionBackground": "#89aacc1c",
      "editor.selectionHighlightBackground": "#89aacc1a",
      "editor.wordHighlightBackground": "#ffffff0c",
      "editorIndentGuide.background1": "#ffffff0b",
      "editorIndentGuide.activeBackground1": "#ffffff24",
      "editorBracketMatch.background": "#89aacc1f",
      "editorBracketMatch.border": "#89aacc66",
      "editorWhitespace.foreground": "#ffffff14",
      "scrollbarSlider.background": "#ffffff12",
      "scrollbarSlider.hoverBackground": "#ffffff20",
      "scrollbarSlider.activeBackground": "#ffffff2c",
      "editorWidget.background": "#121215",
      "editorWidget.border": "#ffffff1c",
      "editorSuggestWidget.background": "#121215",
      "editorSuggestWidget.border": "#ffffff1c",
      "editorSuggestWidget.selectedBackground": "#89aacc26",
      "editorHoverWidget.background": "#121215",
      "editorHoverWidget.border": "#ffffff1c",
      "editorError.foreground": "#ff8f8f",
      "editorOverviewRuler.border": "#00000000",
      "editorBracketHighlight.foreground1": "#a8adb6",
      "editorBracketHighlight.foreground2": "#a8adb6",
      "editorBracketHighlight.foreground3": "#a8adb6",
      "editorBracketHighlight.foreground4": "#a8adb6",
      "editorBracketHighlight.foreground5": "#a8adb6",
      "editorBracketHighlight.foreground6": "#a8adb6",
      "editorBracketHighlight.unexpectedBracket.foreground": "#ff8f8f",
      focusBorder: "#89aacc66",
    },
  });
}

const I = {
  play: <path d="M7 5.2v13.6a.6.6 0 0 0 .9.5l10.6-6.8a.6.6 0 0 0 0-1L7.9 4.7a.6.6 0 0 0-.9.5Z" fill="currentColor" stroke="none" />,
  stop: <rect x="6.5" y="6.5" width="11" height="11" rx="2.2" fill="currentColor" stroke="none" />,
  reset: <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4v4h4" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
      <path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  trash: <path d="M5 7h14M10 11v6M14 11v6M6.5 7l.8 11.2A2 2 0 0 0 9.3 20h5.4a2 2 0 0 0 2-1.8L17.5 7M9.5 7V5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />,
  arrow: <path d="M12 5v14m0 0-5.5-5.5M12 19l5.5-5.5" />,
  terminal: <path d="m5.5 8 4 4-4 4M12 16h6.5" />,
  canvas: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <path d="m3.5 15 4.6-4.2a1.5 1.5 0 0 1 2 0l5.4 5" />
      <circle cx="15.5" cy="9.5" r="1.6" />
    </>
  ),
  shield: <path d="M12 3.5 5 6v5.6c0 4.2 2.9 7.6 7 8.9 4.1-1.3 7-4.7 7-8.9V6l-7-2.5Z" />,
  bolt: <path d="M13 3.5 5.5 13.2h6L11 20.5l7.5-9.7h-6l.5-7.3Z" />,
};

const Ikon = ({ n, s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {I[n]}
  </svg>
);

function okunanDepo() {
  try {
    return JSON.parse(localStorage.getItem(DEPO)) || {};
  } catch {
    return {};
  }
}

export default function CodeLab({ lang, strings }) {
  const dil = lang === "en" ? "en" : "tr";
  const L = strings.codelab;

  const ilk = useMemo(() => {
    const d = okunanDepo();
    const p = presetById(d.preset) || PRESETS[0];
    return { preset: p.id, code: typeof d.code === "string" && d.code.trim() ? d.code : p.code[dil] };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [presetId, setPresetId] = useState(ilk.preset);
  const [code, setCode] = useState(ilk.code);
  const [entries, setEntries] = useState([]);
  const [status, setStatus] = useState("idle");
  const [sonSure, setSonSure] = useState(null);
  const [tab, setTab] = useState("console");
  const [okunmamis, setOkunmamis] = useState(0);
  const [belge, setBelge] = useState(BOS_BELGE);
  const [runKey, setRunKey] = useState(0);
  const [canvasVar, setCanvasVar] = useState(false);
  const [imlec, setImlec] = useState({ l: 1, c: 1 });
  const [kopyalandi, setKopyalandi] = useState(false);
  const [toast, setToast] = useState(null);
  const [split, setSplit] = useState(58);
  const [hazir, setHazir] = useState(false);

  const editorRef = useRef(null);
  const monacoRef = useRef(null);
  const iframeRef = useRef(null);
  const runIdRef = useRef("");
  const kodRef = useRef(code);
  const kuyruk = useRef([]);
  const rafRef = useRef(0);
  const siraRef = useRef(0);
  const tabRef = useRef(tab);
  const susKaynak = useRef([]);
  const alanRef = useRef(null);
  const splitRef = useRef(null);
  const kartlarRef = useRef(null);
  const heroRef = useRef(null);
  useSpotlight(kartlarRef);

  tabRef.current = tab;
  kodRef.current = code;

  const aktifPreset = presetById(presetId);
  const degisti = aktifPreset ? code !== aktifPreset.code[dil] : true;

  /* --- Kalıcılık ---------------------------------------------------- */
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(DEPO, JSON.stringify({ preset: presetId, code }));
      } catch {
        /* gizli mod: sessizce geç */
      }
    }, 300);
    return () => clearTimeout(t);
  }, [code, presetId]);

  // Dil değişince: kod hâlâ bir örneğin öbür dildeki hâliyse yeni dile çevir.
  useEffect(() => {
    const p = PRESETS.find((x) => x.code.tr === kodRef.current || x.code.en === kodRef.current);
    if (p) setCode(p.code[dil]);
  }, [dil]);

  /* --- Konsol kuyruğu ----------------------------------------------- */
  const bosalt = useCallback(() => {
    rafRef.current = 0;
    const gelen = kuyruk.current;
    kuyruk.current = [];
    if (!gelen.length) return;
    setEntries((onceki) => {
      let liste = onceki.slice();
      for (const e of gelen) {
        if (e.type === "clear") {
          liste = [];
          continue;
        }
        const son = liste[liste.length - 1];
        if (e.type === "log" && son && son.type === "log" && son.level === e.level && son.key === e.key) {
          liste[liste.length - 1] = { ...son, count: (son.count || 1) + 1, t: e.t };
          continue;
        }
        liste.push(e);
      }
      return liste.length > SINIR ? liste.slice(-SINIR) : liste;
    });
    const gorunur = gelen.filter((e) => e.type === "log" || e.type === "table" || e.type === "error").length;
    if (gorunur && tabRef.current !== "console") setOkunmamis((n) => n + gorunur);
  }, []);

  const ekle = useCallback(
    (e) => {
      kuyruk.current.push({ id: yeniId(), sira: siraRef.current++, ...e });
      if (!rafRef.current) rafRef.current = requestAnimationFrame(bosalt);
    },
    [bosalt]
  );

  /* --- Hata işaretleri ----------------------------------------------- */
  const isaretleriTemizle = useCallback(() => {
    const ed = editorRef.current;
    const m = monacoRef.current;
    if (!ed || !m) return;
    susKaynak.current = ed.deltaDecorations(susKaynak.current, []);
    m.editor.setModelMarkers(ed.getModel(), "lab", []);
  }, []);

  const hataIsaretle = useCallback((konum, mesaj) => {
    const ed = editorRef.current;
    const m = monacoRef.current;
    if (!ed || !m || !konum) return;
    const model = ed.getModel();
    susKaynak.current = ed.deltaDecorations(susKaynak.current, [
      {
        range: new m.Range(konum.line, 1, konum.line, 1),
        options: { isWholeLine: true, className: "lab-err-line", linesDecorationsClassName: "lab-err-gutter" },
      },
    ]);
    m.editor.setModelMarkers(model, "lab", [
      {
        severity: m.MarkerSeverity.Error,
        message: mesaj,
        startLineNumber: konum.line,
        startColumn: Math.max(1, konum.col),
        endLineNumber: konum.line,
        endColumn: model.getLineMaxColumn(konum.line),
      },
    ]);
  }, []);

  /* --- Sandbox mesajları --------------------------------------------- */
  useEffect(() => {
    const dinle = (ev) => {
      const d = ev.data;
      if (!d || d.__lab !== runIdRef.current || ev.source !== iframeRef.current?.contentWindow) return;
      if (d.type === "log") {
        ekle({ type: "log", level: d.level, args: d.args, t: d.t, key: JSON.stringify(d.args) });
      } else if (d.type === "table") {
        ekle({ type: "table", head: d.head, rows: d.rows, value: d.value, t: d.t });
      } else if (d.type === "clear") {
        ekle({ type: "clear" });
      } else if (d.type === "error") {
        const satirSayisi = editorRef.current?.getModel()?.getLineCount() ?? kodRef.current.split("\n").length;
        const konum = editorSatiri(d.where, satirSayisi);
        ekle({ type: "error", message: d.message, line: konum, t: d.t });
        hataIsaretle(konum, d.message);
        setStatus("error");
      } else if (d.type === "done") {
        setSonSure(d.ms);
        ekle({ type: "done", ms: d.ms });
        setStatus((s) => (s === "error" ? s : canliDongu(kodRef.current) ? "live" : "done"));
      }
    };
    window.addEventListener("message", dinle);
    return () => window.removeEventListener("message", dinle);
  }, [ekle, hataIsaretle]);

  /* --- Çalıştır / durdur --------------------------------------------- */
  const calistir = useCallback(
    (kaynak) => {
      const kod = typeof kaynak === "string" ? kaynak : kodRef.current;
      const id = yeniId();
      runIdRef.current = id;
      siraRef.current = 0;
      kuyruk.current = [];
      isaretleriTemizle();
      const canvasli = canvasKullaniyor(kod);
      setCanvasVar(canvasli);
      setEntries([{ id: yeniId(), type: "run", saat: new Date().toLocaleTimeString(dil === "tr" ? "tr-TR" : "en-GB") }]);
      setOkunmamis(0);
      setStatus("running");
      setSonSure(null);
      setTab(canvasli ? "preview" : "console");
      setBelge(belgeOlustur(kod, id));
      setRunKey((k) => k + 1);
    },
    [dil, isaretleriTemizle]
  );

  const durdur = useCallback(() => {
    runIdRef.current = "";
    setBelge(BOS_BELGE);
    setRunKey((k) => k + 1);
    setStatus("stopped");
    ekle({ type: "stop" });
  }, [ekle]);

  const calistirRef = useRef(calistir);
  calistirRef.current = calistir;

  // Ctrl/⌘ + Enter, odak editör dışında ama çalışma alanındayken de.
  useEffect(() => {
    const tus = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && alanRef.current?.contains(document.activeElement)) {
        e.preventDefault();
        calistirRef.current();
      }
    };
    window.addEventListener("keydown", tus);
    return () => window.removeEventListener("keydown", tus);
  }, []);

  /* --- Örnek seç ------------------------------------------------------ */
  const toastZaman = useRef(0);
  const bildir = (metin) => {
    clearTimeout(toastZaman.current);
    setToast({ metin, id: yeniId() });
    toastZaman.current = setTimeout(() => setToast(null), 3600);
  };
  useEffect(() => () => clearTimeout(toastZaman.current), []);

  const alanaGit = () => {
    const el = alanRef.current;
    if (!el) return;
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(el, { offset: -88, duration: azalt() ? 0 : 1.1 });
    else el.scrollIntoView({ behavior: azalt() ? "auto" : "smooth", block: "start" });
  };

  const ornekSec = (p) => {
    const yeni = p.code[dil];
    if (degisti && code.trim()) bildir(L.toastReplaced);
    setPresetId(p.id);
    setCode(yeni);
    alanaGit();
    setTimeout(() => calistirRef.current(yeni), azalt() ? 0 : 650);
  };

  const sifirla = () => {
    if (!aktifPreset) return;
    setCode(aktifPreset.code[dil]);
    isaretleriTemizle();
    bildir(L.toastReset);
  };

  const kopyala = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setKopyalandi(true);
      setTimeout(() => setKopyalandi(false), 1600);
    } catch {
      bildir(L.copyFailed);
    }
  };

  /* --- Editör --------------------------------------------------------- */
  const yuklendi = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
    setHazir(true);
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => calistirRef.current());
    editor.onDidChangeCursorPosition((e) => setImlec({ l: e.position.lineNumber, c: e.position.column }));
    editor.onDidChangeModelContent(() => {
      if (susKaynak.current.length) isaretleriTemizle();
    });
  };

  const satiraGit = (konum) => {
    const ed = editorRef.current;
    if (!ed || !konum) return;
    ed.revealLineInCenter(konum.line);
    ed.setPosition({ lineNumber: konum.line, column: konum.col || 1 });
    ed.focus();
  };

  /* --- Bölme (sürüklenebilir) ---------------------------------------- */
  const bolmeSurukle = (e) => {
    const kap = splitRef.current;
    if (!kap || e.button !== 0) return;
    e.preventDefault();
    const r = kap.getBoundingClientRect();
    const hareket = (ev) => setSplit(Math.min(72, Math.max(34, ((ev.clientX - r.left) / r.width) * 100)));
    const birak = () => {
      window.removeEventListener("pointermove", hareket);
      window.removeEventListener("pointerup", birak);
      document.body.classList.remove("lab-dragging");
    };
    document.body.classList.add("lab-dragging");
    window.addEventListener("pointermove", hareket);
    window.addEventListener("pointerup", birak);
  };

  const bolmeTus = (e) => {
    if (e.key === "ArrowLeft") setSplit((s) => Math.max(34, s - 3));
    if (e.key === "ArrowRight") setSplit((s) => Math.min(72, s + 3));
  };

  /* --- Giriş paralaksı ------------------------------------------------ */
  useEffect(() => {
    const el = heroRef.current;
    if (!el || azalt() || !hassasIsaretci()) return undefined;
    let raf = 0;
    const hareket = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    };
    el.addEventListener("pointermove", hareket, { passive: true });
    return () => {
      el.removeEventListener("pointermove", hareket);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const calisiyor = status === "running" || status === "live";
  const dar = typeof window !== "undefined" && window.innerWidth < 700;
  const satirSayisi = code.split("\n").length;
  const durumMetni =
    status === "done" && sonSure != null ? L.status.done.replace("{t}", sure(sonSure)) : L.status[status];
  const mac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const mod = mac ? "⌘" : "Ctrl";

  return (
    <div className="lab">
      {/* 1 — Giriş */}
      <section className="lab-hero" ref={heroRef}>
        <div className="lab-hero-art" aria-hidden="true">
          <div className="lab-hero-float">
            <img src="/codelab/hero.webp" alt="" width="1344" height="756" decoding="async" />
          </div>
          <div className="lab-hero-grid" />
        </div>

        <div className="shell lab-hero-inner">
          <span className="eyebrow lab-rise" style={{ "--d": "60ms" }}>{L.eyebrow}</span>
          <KineticTitle as="h1" className="lab-title" lead={L.titleLead} accent={L.titleAccent} delay={120} />
          <p className="lede lab-lede lab-rise" style={{ "--d": "380ms" }}>{L.lede}</p>

          <div className="lab-hero-cta lab-rise" style={{ "--d": "480ms" }}>
            <button type="button" className="btn btn-solid btn-arrow" onClick={alanaGit}>
              {L.start}
              <span className="btn-arrow-icon">
                <Ikon n="arrow" s={14} />
              </span>
            </button>
            <span className="lab-shortcut">
              <kbd>{mod}</kbd>
              <kbd>↵</kbd>
              <span>{L.shortcut}</span>
            </span>
          </div>

          <ul className="lab-facts lab-rise" style={{ "--d": "580ms" }}>
            {L.facts.map((f, i) => (
              <li key={f}>
                <Ikon n={["bolt", "shield", "canvas"][i]} s={16} />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 — Örnekler */}
      <section className="lab-presets shell" aria-labelledby="lab-presets-title">
        <div className="lab-presets-head">
          <h2 id="lab-presets-title" className="lab-h2">
            {L.presetsTitle} <em className="display">{L.presetsAccent}</em>
          </h2>
          <p className="lede">{L.presetsLede}</p>
        </div>
        <ul className="lab-cards" ref={kartlarRef}>
          {PRESETS.map((p, i) => {
            const m = L.presets[p.id];
            const aktif = p.id === presetId;
            return (
              <Reveal as="li" key={p.id} delay={i * 70} className="lab-card-li">
                <button
                  type="button"
                  className={`lab-card spot${aktif ? " is-active" : ""}`}
                  aria-pressed={aktif}
                  onClick={() => ornekSec(p)}
                >
                  <span className="lab-card-art">
                    <img src={p.image} alt="" width="672" height="378" loading="lazy" decoding="async" />
                  </span>
                  <span className="lab-card-body">
                    <span className="lab-card-top">
                      <span className="lab-card-no">0{i + 1}</span>
                      <span className={`lab-tag lab-tag-${p.view}`}>
                        <Ikon n={p.view === "preview" ? "canvas" : "terminal"} s={12} />
                        {p.view === "preview" ? L.tagPreview : L.tagConsole}
                      </span>
                    </span>
                    <span className="lab-card-title">{m.title}</span>
                    <span className="lab-card-desc">{m.desc}</span>
                    <span className="lab-card-go" aria-hidden="true">
                      {aktif ? L.loaded : L.tryIt}
                      <Ikon n="play" s={11} />
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* 3 — Çalışma alanı */}
      <section className="lab-work shell" id="lab-workspace" ref={alanRef} aria-label={L.workspace}>
        <Reveal className="lab-window" data-status={status}>
          <div className="lab-progress" aria-hidden="true" />

          <header className="lab-bar">
            <span className="lab-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="lab-file">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <rect x="1.5" y="1.5" width="13" height="13" rx="3" />
                <text x="8" y="11.2" textAnchor="middle">JS</text>
              </svg>
              {aktifPreset ? `${aktifPreset.id}.js` : "lab.js"}
              {degisti && <span className="lab-dirty" title={L.modified} />}
            </span>

            <span className={`lab-status is-${status}`} role="status">
              <span className="lab-status-dot" aria-hidden="true" />
              {durumMetni}
            </span>

            <span className="lab-actions">
              <button type="button" className="lab-icon-btn" onClick={kopyala} aria-label={kopyalandi ? L.copied : L.copy} data-tip={kopyalandi ? L.copied : L.copy}>
                <span className={`lab-swap${kopyalandi ? " is-on" : ""}`}>
                  <Ikon n="copy" s={16} />
                  <Ikon n="check" s={16} />
                </span>
              </button>
              <button type="button" className="lab-icon-btn" onClick={sifirla} disabled={!degisti} aria-label={L.reset} data-tip={L.reset}>
                <Ikon n="reset" s={16} />
              </button>
              {calisiyor && (
                <button type="button" className="lab-btn lab-btn-stop" onClick={durdur}>
                  <Ikon n="stop" s={13} />
                  {L.stop}
                </button>
              )}
              <button type="button" className="lab-btn lab-btn-run" onClick={() => calistir()}>
                <Ikon n="play" s={13} />
                {L.run}
                <span className="lab-btn-kbd" aria-hidden="true">
                  {mod} ↵
                </span>
              </button>
            </span>
          </header>

          <div className="lab-split" ref={splitRef} style={{ "--split": `${split}%` }}>
            <div className="lab-editor">
              <Editor
                height="100%"
                defaultLanguage="javascript"
                value={code}
                onChange={(v) => setCode(v ?? "")}
                theme="ardo-night"
                beforeMount={temaTanimla}
                onMount={yuklendi}
                loading={
                  <div className="lab-skeleton" role="status" aria-label={L.loadingEditor}>
                    {[62, 44, 78, 30, 55, 70, 38, 48].map((w, i) => (
                      <span key={i} style={{ width: `${w}%`, "--i": i }} />
                    ))}
                  </div>
                }
                options={{
                  fontFamily: 'ui-monospace, "Cascadia Code", "SF Mono", Menlo, Consolas, monospace',
                  fontSize: 14,
                  lineHeight: 23,
                  fontLigatures: true,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 18, bottom: 18 },
                  smoothScrolling: true,
                  cursorBlinking: "smooth",
                  cursorSmoothCaretAnimation: azalt() ? "off" : "on",
                  renderLineHighlight: "line",
                  roundedSelection: true,
                  lineNumbersMinChars: 3,
                  glyphMargin: false,
                  folding: false,
                  overviewRulerLanes: 0,
                  hideCursorInOverviewRuler: true,
                  scrollbar: { verticalScrollbarSize: 8, horizontalScrollbarSize: 8, useShadows: false },
                  bracketPairColorization: { enabled: false },
                  guides: { indentation: true },
                  tabSize: 2,
                  stickyScroll: { enabled: false },
                  // Türkçe harfler (ı, ş, ğ) "karıştırılabilir" diye sarı kutuya alınmasın.
                  unicodeHighlight: { ambiguousCharacters: false, invisibleCharacters: false, nonBasicASCII: false },
                  wordWrap: dar ? "on" : "off",
                }}
              />
            </div>

            <div
              className="lab-divider"
              role="separator"
              aria-orientation="vertical"
              aria-label={L.resize}
              aria-valuenow={Math.round(split)}
              aria-valuemin={34}
              aria-valuemax={72}
              tabIndex={0}
              onPointerDown={bolmeSurukle}
              onKeyDown={bolmeTus}
              onDoubleClick={() => setSplit(58)}
            >
              <span />
            </div>

            <div className="lab-panel">
              <div className="lab-tabs" role="tablist" aria-label={L.output}>
                <span className="lab-tab-ink" style={{ "--x": tab === "console" ? 0 : 1 }} aria-hidden="true" />
                <button
                  type="button"
                  role="tab"
                  id="lab-tab-console"
                  aria-controls="lab-pane-console"
                  aria-selected={tab === "console"}
                  className="lab-tab"
                  onClick={() => {
                    setTab("console");
                    setOkunmamis(0);
                  }}
                >
                  <Ikon n="terminal" s={14} />
                  {L.console}
                  {okunmamis > 0 && <span className="lab-badge">{okunmamis > 99 ? "99+" : okunmamis}</span>}
                </button>
                <button
                  type="button"
                  role="tab"
                  id="lab-tab-preview"
                  aria-controls="lab-pane-preview"
                  aria-selected={tab === "preview"}
                  className="lab-tab"
                  onClick={() => setTab("preview")}
                >
                  <Ikon n="canvas" s={14} />
                  {L.preview}
                </button>
                <button
                  type="button"
                  className="lab-icon-btn lab-clear"
                  onClick={() => setEntries([])}
                  disabled={!entries.length}
                  aria-label={L.clear}
                  data-tip={L.clear}
                >
                  <Ikon n="trash" s={15} />
                </button>
              </div>

              <div className="lab-panes">
                <div
                  id="lab-pane-console"
                  role="tabpanel"
                  aria-labelledby="lab-tab-console"
                  className={`lab-pane${tab === "console" ? " is-active" : ""}`}
                  inert={tab !== "console" ? "" : undefined}
                >
                  <ConsoleView entries={entries} L={L} onLine={satiraGit} />
                </div>
                <div
                  id="lab-pane-preview"
                  role="tabpanel"
                  aria-labelledby="lab-tab-preview"
                  className={`lab-pane lab-pane-preview${tab === "preview" ? " is-active" : ""}`}
                  inert={tab !== "preview" ? "" : undefined}
                >
                  <iframe
                    key={runKey}
                    ref={iframeRef}
                    title={L.previewTitle}
                    sandbox="allow-scripts"
                    srcDoc={belge}
                  />
                  {!canvasVar && (
                    <div className="lab-preview-empty">
                      <Ikon n="canvas" s={26} />
                      <p>{L.previewEmpty}</p>
                      <span>
                        <code>canvas</code> · <code>ctx</code> · <code>width</code> · <code>height</code> · <code>sleep(ms)</code>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <footer className="lab-foot">
            <span>JavaScript</span>
            <span>
              {L.cursor.replace("{l}", imlec.l).replace("{c}", imlec.c)}
            </span>
            <span>{L.lines.replace("{n}", satirSayisi)}</span>
            <span className="lab-foot-right">
              <Ikon n="shield" s={12} />
              {L.sandbox}
            </span>
            {!hazir && <span className="lab-foot-loading">{L.loadingEditor}</span>}
          </footer>
        </Reveal>

        <div className={`lab-toast${toast ? " is-on" : ""}`} role="status" aria-live="polite">
          {toast && (
            <span key={toast.id}>
              {toast.metin}
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
