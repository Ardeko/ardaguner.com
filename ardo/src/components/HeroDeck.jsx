import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data/projects";
import { azalt } from "../motion/core";
import { lenisRef } from "../motion/lenis";
import ProjectLinks from "./ProjectLinks";
import "./HeroDeck.css";

const previews = ["ardio", "legendOfRey", "torpidodan", "koncolos"].map(id =>
  PROJECTS.find(project => project.id === id)
);

function Cover({ project }) {
  return <>
    <img className="deck-art" src={project.thumbnail || project.image} alt="" width="800" height="450" draggable="false" />
    {project.id === "koncolos" && <img className="deck-logo" src="/koncolos/wordmark.webp" alt="" draggable="false" />}
  </>;
}

export default function HeroDeck({ strings }) {
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const start = useRef(null);
  const stage = useRef(null);
  const H = strings.hero;
  const L = strings.projectLabels;
  const current = previews[index];
  const activeCard = useRef(null);
  const isOpen = index !== null;
  const shift = delta => setIndex(i => (i + delta + previews.length) % previews.length);

  useEffect(() => {
    if (!isOpen) return;
    const modal = dialog.current;
    const lenis = lenisRef.current;
    lenis?.stop();
    modal.showModal();
    return () => {
      modal.close();
      activeCard.current?.focus({ preventScroll: true });
      lenis?.start();
    };
  }, [isOpen]);

  function move(e) {
    if (azalt() || e.pointerType !== "mouse") return;
    const box = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--x", (e.clientX - box.left) / box.width - .5);
    stage.current.style.setProperty("--y", (e.clientY - box.top) / box.height - .5);
    const card = e.target.closest("button");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--light-x", (e.clientX - rect.left) / rect.width * 100 + "%");
    card.style.setProperty("--light-y", (e.clientY - rect.top) / rect.height * 100 + "%");
  }

  function swipe(e) {
    if (!start.current) return;
    const dx = e.changedTouches[0].clientX - start.current.x;
    const dy = e.changedTouches[0].clientY - start.current.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) shift(dx < 0 ? 1 : -1);
    start.current = null;
  }

  return (
    <div className="deck" role="group" aria-label={H.deckLabel}>
      <div className="deck-stage" ref={stage} onPointerMove={move}
        onPointerLeave={() => stage.current.removeAttribute("style")}>
        {previews.map((p,i) => (
          <div key={p.id} className={`deck-slot deck-${p.id}`}>
            <div className="deck-intro">
              <button type="button" className="deck-card" aria-haspopup="dialog"
                aria-label={`${H.explore} · ${strings.projectItems[p.id].title}`}
                onClick={e => { activeCard.current = e.currentTarget; setIndex(i); }}>
                <Cover project={p} />
                <span className="deck-glint" />
                <span className="deck-open">{strings.projectItems[p.id].title} <span aria-hidden="true">↗</span></span>
              </button>
            </div>
          </div>
        ))}
      </div>
      <dialog ref={dialog} className="preview" aria-labelledby="preview-title"
        data-lenis-prevent onClose={() => setIndex(null)}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") shift(-1);
          if (e.key === "ArrowRight") shift(1);
          if (e.key === "/" || (e.ctrlKey && e.key === "k")) e.stopPropagation();
        }}>
        {current && <div>
          <div className="preview-image" onTouchStart={e => {
            start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }} onTouchEnd={swipe}>
            <Cover key={current.id} project={current} />
            <button type="button" className="preview-close" aria-label={H.close} onClick={() => dialog.current.close()}>×</button>
          </div>
          <div className="preview-body">
            <div className="deck-strip">
              <span className="deck-no">0{index + 1} / 0{previews.length}</span>
              <span className={`status status-${current.status}`}>{L.status[current.status]}</span>
              <button type="button" aria-label={H.previous} onClick={() => shift(-1)}>←</button>
              <button type="button" aria-label={H.next} onClick={() => shift(1)}>→</button>
            </div>
            <div aria-live="polite" aria-atomic="true">
              <h2 className="display" id="preview-title">{strings.projectItems[current.id].title}</h2>
              <p>{strings.projectItems[current.id].desc}</p>
              <ul className="tech">{current.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
            </div>
            <ProjectLinks project={current} labels={L.link} />
          </div>
        </div>}
      </dialog>
    </div>
  );
}
