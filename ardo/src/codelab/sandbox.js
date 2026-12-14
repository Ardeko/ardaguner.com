/* ------------------------------------------------------------------
   Code Lab sandbox'ı.

   Kod, `sandbox="allow-scripts"` (allow-same-origin YOK) bir iframe'de
   srcdoc olarak çalışıyor: sitenin çerezlerine, localStorage'ına ve
   DOM'una erişemiyor. Sayfayla tek bağı postMessage.

   İki <script> var:
   1) Çalışma zamanı — console'u sarıyor, değerleri yapılandırılmış
      biçime çeviriyor (ConsoleView ağaç olarak çiziyor), hataları ve
      reddedilen promise'leri yakalıyor, canvas'ı hazırlıyor.
   2) Kullanıcının kodu — async bir fonksiyonun içinde, böylece üst
      düzeyde `await` çalışıyor. Hata satırı belge satırından
      KOD_BASI çıkarılarak editör satırına çevriliyor.

   Her çalıştırmanın kendi `runId`'si var: eski bir çalıştırmadan geç
   gelen mesaj (setTimeout, rAF) yeni konsolu kirletmiyor.
------------------------------------------------------------------- */

const RUNTIME = `
(function () {
  var RUN = document.currentScript.dataset.run;
  var t0 = performance.now();
  var post = function (m) { m.__lab = RUN; m.t = performance.now() - t0; parent.postMessage(m, "*"); };
  window.__labPost = post;
  window.__labT0 = t0;

  var LIMIT = 100;
  function ser(v, d, seen) {
    d = d || 0; seen = seen || [];
    var t = typeof v;
    if (v === null) return { k: "null" };
    if (t === "undefined") return { k: "undef" };
    if (t === "string") return { k: "str", v: v.length > 4000 ? v.slice(0, 4000) + "…" : v };
    if (t === "number" || t === "bigint") return { k: "num", v: Object.is(v, -0) ? "-0" : String(v) + (t === "bigint" ? "n" : "") };
    if (t === "boolean") return { k: "bool", v: String(v) };
    if (t === "symbol") return { k: "sym", v: String(v) };
    if (t === "function") return { k: "fn", v: v.name || "anonim", cls: /^class\\s/.test(Function.prototype.toString.call(v)) };
    if (v instanceof Error) return { k: "err", v: v.name + ": " + v.message };
    if (v instanceof Date) return { k: "date", v: isNaN(v) ? "Invalid Date" : v.toISOString() };
    if (v instanceof RegExp) return { k: "re", v: String(v) };
    if (typeof Node !== "undefined" && v instanceof Node) return { k: "node", v: "<" + (v.nodeName || "").toLowerCase() + ">" };
    if (seen.indexOf(v) !== -1) return { k: "circ" };
    if (d > 5) return { k: "deep", v: Array.isArray(v) ? "Array(" + v.length + ")" : (v.constructor && v.constructor.name) || "Object" };
    seen = seen.concat([v]);
    try {
      if (Array.isArray(v) || ArrayBuffer.isView(v)) {
        var items = [];
        for (var i = 0; i < Math.min(v.length, LIMIT); i++) items.push(ser(v[i], d + 1, seen));
        return { k: "arr", name: Array.isArray(v) ? "Array" : v.constructor.name, n: v.length, items: items };
      }
      if (v instanceof Map) {
        var me = [];
        v.forEach(function (val, key) { if (me.length < LIMIT) me.push([ser(key, d + 1, seen), ser(val, d + 1, seen)]); });
        return { k: "map", n: v.size, entries: me };
      }
      if (v instanceof Set) {
        var si = [];
        v.forEach(function (val) { if (si.length < LIMIT) si.push(ser(val, d + 1, seen)); });
        return { k: "set", n: v.size, items: si };
      }
      if (typeof Promise !== "undefined" && v instanceof Promise) return { k: "fn", v: "Promise" };
      var keys = Object.keys(v);
      var en = [];
      for (var j = 0; j < Math.min(keys.length, LIMIT); j++) en.push([keys[j], ser(v[keys[j]], d + 1, seen)]);
      var name = v.constructor && v.constructor.name;
      return { k: "obj", name: name && name !== "Object" ? name : "", n: keys.length, entries: en };
    } catch (e) {
      return { k: "str", v: "[okunamadı]" };
    }
  }

  function kisa(v) {
    if (v === null) return "null";
    if (v === undefined) return "undefined";
    if (typeof v === "string") return v;
    if (typeof v === "number" || typeof v === "boolean" || typeof v === "bigint") return String(v);
    if (Array.isArray(v)) return "Array(" + v.length + ")";
    if (typeof v === "function") return "ƒ " + (v.name || "");
    if (typeof v === "object") return "{…}";
    return String(v);
  }

  ["log", "info", "warn", "error", "debug"].forEach(function (lvl) {
    var orijinal = console[lvl];
    console[lvl] = function () {
      var args = Array.prototype.slice.call(arguments);
      try { orijinal.apply(console, args); } catch (e) {}
      post({ type: "log", level: lvl, args: args.map(function (a) { return ser(a); }) });
    };
  });

  console.table = function (data, cols) {
    if (data === null || typeof data !== "object") { console.log(data); return; }
    var rows = Array.isArray(data) ? data.map(function (r, i) { return [String(i), r]; }) : Object.keys(data).map(function (k) { return [k, data[k]]; });
    var head = cols ? cols.slice() : [];
    var deger = false;
    rows.forEach(function (r) {
      var v = r[1];
      if (v !== null && typeof v === "object") { if (!cols) Object.keys(v).forEach(function (k) { if (head.indexOf(k) === -1) head.push(k); }); }
      else deger = true;
    });
    post({
      type: "table",
      head: head, value: deger,
      rows: rows.slice(0, 200).map(function (r) {
        var v = r[1], obj = v !== null && typeof v === "object";
        return { i: r[0], cells: head.map(function (h) { return obj && h in v ? kisa(v[h]) : ""; }), value: obj ? "" : kisa(v) };
      })
    });
  };

  console.clear = function () { post({ type: "clear" }); };

  var konum = function (stack) {
    var m = /about:srcdoc:(\\d+):(\\d+)/.exec(String(stack || ""));
    return m ? { line: +m[1], col: +m[2] } : null;
  };
  window.__labKonum = konum;

  window.addEventListener("error", function (e) {
    post({ type: "error", message: e.message, where: e.lineno ? { line: e.lineno, col: e.colno } : konum(e.error && e.error.stack) });
  });
  window.addEventListener("unhandledrejection", function (e) {
    var r = e.reason;
    post({ type: "error", message: "Uncaught (in promise) " + (r && r.message ? r.name + ": " + r.message : String(r)), where: konum(r && r.stack) });
  });

  // Canvas: önizleme sekmesinin tamamını kaplıyor, retina için DPR'li.
  var canvas = document.getElementById("c");
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0;
  function boyutla() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  boyutla();
  addEventListener("resize", boyutla);
  window.canvas = canvas;
  window.ctx = ctx;
  Object.defineProperty(window, "width", { get: function () { return W; }, configurable: true });
  Object.defineProperty(window, "height", { get: function () { return H; }, configurable: true });
  window.sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
})();
`;

const HEAD = `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;height:100%;background:#08080a;overflow:hidden}
canvas{display:block;width:100%;height:100%;touch-action:none}
</style></head><body><canvas id="c"></canvas>
<script data-run="__RUN__">${RUNTIME}</script>
<script>
(async function () {
var __s = performance.now();
try {
`;

const TAIL = `
;window.__labPost({ type: "done", ms: performance.now() - __s });
} catch (e) {
window.__labPost({ type: "error", message: (e && e.name ? e.name + ": " + e.message : String(e)), where: window.__labKonum(e && e.stack), fatal: true });
}
})();
</script></body></html>`;

/** Kullanıcı kodunun belgedeki ilk satırı (1 tabanlı). */
export const KOD_BASI = HEAD.split("\n").length;

export function belgeOlustur(kod, runId) {
  // Kod içindeki </script> belgeyi erken kapatmasın.
  const guvenli = kod.replace(/<\/script/gi, "<\\/script");
  return HEAD.replace("__RUN__", runId) + guvenli + TAIL;
}

/** Belge satırını editör satırına çevirir; kodun dışındaysa null. */
export function editorSatiri(where, satirSayisi) {
  if (!where || !where.line) return null;
  const s = where.line - KOD_BASI + 1;
  return s >= 1 && s <= satirSayisi ? { line: s, col: where.col || 1 } : null;
}

/** Durdur: boş, karanlık bir belge. */
export const BOS_BELGE =
  '<!doctype html><html><body style="margin:0;background:#08080a"></body></html>';

/** Kod canvas kullanıyor mu? Çalıştırınca önizleme sekmesi öne gelsin. */
export const canvasKullaniyor = (kod) => /\b(ctx|canvas)\b\s*[.(=[]/.test(kod.replace(/\/\/.*$/gm, ""));

/** Kod sürekli çalışan bir döngü kuruyor mu? (durum: "canlı") */
export const canliDongu = (kod) => /\b(requestAnimationFrame|setInterval)\s*\(/.test(kod);
