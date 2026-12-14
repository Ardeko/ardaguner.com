import { memo, useEffect, useRef, useState } from "react";
import { sure } from "./format";

/* ------------------------------------------------------------------
   Konsol çıktısı. sandbox.js'in `ser()` ile yapılandırdığı değerleri
   tarayıcı geliştirici araçlarına benzer biçimde çiziyor: üst düzey
   metin tırnaksız, iç içe metin tırnaklı; dizi/nesne/Map/Set açılıp
   kapanan ağaç. Satır türleri: log, info, warn, error, debug, table
   ve sistemin kendi satırları (run, done, stop).
------------------------------------------------------------------- */

const ozet = (v, derin = 0) => {
  switch (v.k) {
    case "str": return derin ? <span className="v-str">&quot;{v.v}&quot;</span> : v.v;
    case "num": return <span className="v-num">{v.v}</span>;
    case "bool": return <span className="v-bool">{v.v}</span>;
    case "null": return <span className="v-nil">null</span>;
    case "undef": return <span className="v-nil">undefined</span>;
    case "sym": return <span className="v-sym">{v.v}</span>;
    case "fn": return <span className="v-fn"><i>{v.cls ? "class" : "ƒ"}</i> {v.v}</span>;
    case "err": return <span className="v-err">{v.v}</span>;
    case "date": return <span className="v-date">{v.v}</span>;
    case "re": return <span className="v-re">{v.v}</span>;
    case "node": return <span className="v-fn">{v.v}</span>;
    case "circ": return <span className="v-nil">[Circular]</span>;
    case "deep": return <span className="v-nil">[{v.v}]</span>;
    default: return null;
  }
};

const KAP = new Set(["arr", "obj", "map", "set"]);

function onizleme(v) {
  const kisa = (x) => (KAP.has(x.k) ? <span className="v-nil">{x.k === "arr" ? `Array(${x.n})` : "{…}"}</span> : ozet(x, 1));
  const virgul = (list, f) =>
    list.slice(0, 5).map((x, i) => (
      <span key={i}>
        {i ? ", " : ""}
        {f(x)}
      </span>
    ));
  if (v.k === "arr")
    return (
      <>
        <span className="v-type">{v.name}({v.n})</span> [{virgul(v.items, kisa)}
        {v.n > 5 ? ", …" : ""}]
      </>
    );
  if (v.k === "set")
    return (
      <>
        <span className="v-type">Set({v.n})</span> {"{"}
        {virgul(v.items, kisa)}
        {v.n > 5 ? ", …" : ""}
        {"}"}
      </>
    );
  if (v.k === "map")
    return (
      <>
        <span className="v-type">Map({v.n})</span> {"{"}
        {virgul(v.entries, ([a, b]) => (
          <>
            {kisa(a)} → {kisa(b)}
          </>
        ))}
        {v.n > 5 ? ", …" : ""}
        {"}"}
      </>
    );
  return (
    <>
      {v.name && <span className="v-type">{v.name} </span>}
      {"{"}
      {virgul(v.entries, ([k, x]) => (
        <>
          <span className="v-key">{k}</span>: {kisa(x)}
        </>
      ))}
      {v.n > 5 ? ", …" : ""}
      {"}"}
    </>
  );
}

function Deger({ v, derin = 0, anahtar }) {
  const kap = KAP.has(v.k);
  const kucuk = kap && (v.items || v.entries || []).length <= 6;
  const [acik, setAcik] = useState(derin === 0 && kucuk);

  const etiket = anahtar !== undefined && (
    <>
      <span className="v-key">{anahtar}</span>
      <span className="v-colon">: </span>
    </>
  );

  if (!kap)
    return (
      <span className="v-leaf">
        {etiket}
        {ozet(v, derin || anahtar !== undefined ? 1 : 0)}
      </span>
    );

  const cocuklar =
    v.k === "map"
      ? v.entries.map(([a, b], i) => <Deger key={i} v={b} derin={derin + 1} anahtar={a.k === "str" ? `"${a.v}"` : a.v ?? a.k} />)
      : v.k === "obj"
        ? v.entries.map(([k, x]) => <Deger key={k} v={x} derin={derin + 1} anahtar={k} />)
        : v.items.map((x, i) => <Deger key={i} v={x} derin={derin + 1} anahtar={v.k === "set" ? undefined : i} />);
  const kalan = v.n - (v.items || v.entries).length;

  return (
    <span className={`v-tree${acik ? " is-open" : ""}`}>
      <button type="button" className="v-toggle" aria-expanded={acik} onClick={() => setAcik((a) => !a)}>
        <svg viewBox="0 0 10 10" aria-hidden="true">
          <path d="M3 2l4 3-4 3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {etiket}
        <span className="v-preview">{onizleme(v)}</span>
      </button>
      {acik && (
        <span className="v-children">
          {cocuklar}
          {kalan > 0 && <span className="v-leaf v-nil">… +{kalan}</span>}
        </span>
      )}
    </span>
  );
}

function Tablo({ e }) {
  return (
    <div className="c-table-wrap">
      <table className="c-table">
        <thead>
          <tr>
            <th>(index)</th>
            {e.head.map((h) => (
              <th key={h}>{h}</th>
            ))}
            {e.value && <th>Value</th>}
          </tr>
        </thead>
        <tbody>
          {e.rows.map((r) => (
            <tr key={r.i}>
              <td className="c-idx">{r.i}</td>
              {r.cells.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
              {e.value && <td>{r.value}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const IKON = {
  info: <path d="M8 7.2v4M8 4.8h.01" />,
  warn: <path d="M8 5.5v3.2M8 11h.01M7.1 2.6 1.9 11.8a1 1 0 0 0 .9 1.5h10.4a1 1 0 0 0 .9-1.5L8.9 2.6a1 1 0 0 0-1.8 0Z" />,
  error: <path d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8" />,
};


const Satir = memo(function Satir({ e, L, onLine }) {
  if (e.type === "run")
    return (
      <li className="c-sys c-run">
        <span>{L.ranAt}</span>
        <time>{e.saat}</time>
      </li>
    );
  if (e.type === "done")
    return (
      <li className="c-sys c-done">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m4 8.5 2.6 2.5L12 5.5" />
        </svg>
        <span>{L.doneIn.replace("{t}", sure(e.ms))}</span>
      </li>
    );
  if (e.type === "stop")
    return (
      <li className="c-sys c-stop">
        <span>{L.stopped}</span>
      </li>
    );

  const seviye = e.type === "error" ? "error" : e.level || "log";
  return (
    <li className={`c-row c-${seviye}`} style={{ "--d": `${Math.min(e.sira || 0, 12) * 28}ms` }}>
      <span className="c-icon" aria-hidden="true">
        {IKON[seviye] ? (
          <svg viewBox="0 0 16 16">{IKON[seviye]}</svg>
        ) : (
          <svg viewBox="0 0 16 16">
            <circle cx="8" cy="8" r="1.6" fill="currentColor" stroke="none" />
          </svg>
        )}
      </span>
      <div className="c-body">
        {e.type === "table" ? (
          <Tablo e={e} />
        ) : e.type === "error" ? (
          <span className="c-msg">
            {e.message}
            {e.line && (
              <button type="button" className="c-line" onClick={() => onLine(e.line)}>
                {L.line} {e.line.line}
              </button>
            )}
          </span>
        ) : (
          e.args.map((a, i) => (
            <span key={i} className="c-arg">
              <Deger v={a} />
            </span>
          ))
        )}
      </div>
      <span className="c-meta">
        {e.count > 1 && <span className="c-count">{e.count}</span>}
        <time>{sure(e.t || 0)}</time>
      </span>
    </li>
  );
});

export default function ConsoleView({ entries, L, onLine }) {
  const liste = useRef(null);
  const altta = useRef(true);

  // Kullanıcı yukarı kaydırmadıysa yeni satırlarla birlikte en alta in.
  useEffect(() => {
    const el = liste.current;
    if (el && altta.current) el.scrollTop = el.scrollHeight;
  }, [entries]);

  return (
    <div
      className="c-scroll"
      ref={liste}
      data-lenis-prevent
      onScroll={(ev) => {
        const el = ev.currentTarget;
        altta.current = el.scrollHeight - el.scrollTop - el.clientHeight < 24;
      }}
    >
      {entries.length === 0 ? (
        <div className="c-empty">
          <span className="c-empty-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m6 8 4 4-4 4M12.5 16H18" />
            </svg>
          </span>
          <p>{L.emptyTitle}</p>
          <span>{L.emptyHint}</span>
        </div>
      ) : (
        <ol className="c-list" aria-live="polite" aria-relevant="additions">
          {entries.map((e) => (
            <Satir key={e.id} e={e} L={L} onLine={onLine} />
          ))}
        </ol>
      )}
    </div>
  );
}
