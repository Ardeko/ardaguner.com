/** Süreyi kısa yazar: 3.2 ms · 640 ms · 1.18 s */
export const sure = (t) => (t < 1000 ? `${t < 10 ? t.toFixed(1) : Math.round(t)} ms` : `${(t / 1000).toFixed(2)} s`);
