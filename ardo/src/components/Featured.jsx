import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import Reveal from "../Reveal";
import ProjectLinks from "./ProjectLinks";
import KineticTitle from "../motion/KineticTitle";
import { useSpotlight } from "../motion/pointer";
import { featuredProjects, PROJECTS } from "../data/projects";

const selected = featuredProjects();
const mainGames = new Set(["koncolos", "torpidodan"]);
const games = selected.filter(p => p.category === "game" && !mainGames.has(p.id));
const engineering = ["ardio", "stok", "teknofest", "mobileKit", "boya"].map(id =>
  PROJECTS.find(p => p.id === id)
);

const screens = ["01-galeri", "02-pazarlik", "03-ekspertiz"];

function DesignNotes({ notes }) {
  const [active, setActive] = useState(0);
  return (
    <details className="design-notes">
      <summary>{notes.label}</summary>
      <p>{notes.text}</p>
      {notes.screens && <>
        <div role="group" aria-label={notes.label}>
          {notes.screens.map((name,i) => (
            <button key={name} type="button" aria-pressed={i === active}
              onClick={() => setActive(i)}>{name}</button>
          ))}
        </div>
        <img key={active} src={`/apps/torpidodan-${screens[active]}.webp`} alt={notes.screens[active]}
          width="480" height="1040" loading="lazy" />
      </>}
    </details>
  );
}

function ProjectCard({ project, strings, featured = false }) {
  const p = project;
  const {title, desc, notes} = strings.projectItems[p.id];
  const labels = strings.projectLabels;
  const isStudy = !!p.links.study;
  return (
    <Reveal as="article" id={`project-${p.id}`} className={`bento-card spot ${featured ? "flagship" : ""}`}
      style={{ "--card-accent": p.accent || "#95b9d9" }}>
      <div className="bento-media is-artwork">
        <img src={isStudy ? "/koncolos/valley.webp" : p.image}
          srcSet={isStudy ? "/koncolos/valley-sm.webp 760w, /koncolos/valley.webp 1440w" : p.artwork?.srcSet}
          sizes={featured ? "(min-width: 860px) 46vw, 90vw" : p.artwork?.sizes}
          width="800" height="450" alt="" loading="lazy" decoding="async" />
        {isStudy && <small>{strings.work.art}</small>}
      </div>
      <div className="bento-body">
        <div className="work-meta">
          <span>{p.platforms}</span>
          <span className={`status status-${p.status}`}>{labels.status[p.status]}</span>
        </div>
        <h3 className="display bento-title">{title}</h3>
        <p className="lede">{desc}</p>
        <ul className="tech">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
        {notes && <DesignNotes notes={notes} />}
        {isStudy ?
          <Link className="project-link is-primary" to={p.links.study}>{strings.work.cta} ↗</Link> :
          <ProjectLinks project={p} labels={labels.link} restrictedText={strings.projects.restricted} />}
      </div>
    </Reveal>
  );
}

export default function Featured({ strings }) {
  const grid = useRef(null);
  useSpotlight(grid);
  const W = strings.work;
  return (
    <section className="section" id="work">
      <div className="shell" ref={grid}>
        <div className="section-head">
          <div>
            <span className="eyebrow">{W.eyebrow}</span>
            <KineticTitle lead={W.titleLead} accent={W.titleAccent} />
          </div>
          <Reveal as="p" className="lede">{W.lede}</Reveal>
        </div>

        <div className="bento featured-pair">
          {selected.filter(p => mainGames.has(p.id)).map(p => <ProjectCard key={p.id} project={p} strings={strings} featured />)}
        </div>

        <h3 className="display work-subtitle">{W.apps}</h3>
        <div className="bento work-systems">
          <ProjectCard project={engineering[0]} strings={strings} featured />
          <div className="work-index">
            {engineering.slice(1).map(p => (
              <Reveal key={p.id} as="article">
                <a href={`#tl-${p.id}`} onClick={e => {
                  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  e.stopPropagation();
                  window.dispatchEvent(new CustomEvent("timeline:open", { detail: p.id }));
                }}>
                  <span className="work-meta">{p.tech.join(" · ")}</span>
                  <strong>{strings.projectItems[p.id].title} <span aria-hidden="true">↘</span></strong>
                  <span>{strings.projectItems[p.id].desc}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <h3 className="display work-subtitle">{W.games}</h3>
        <div className="bento game-grid">
          {games.map(p => <ProjectCard key={p.id} project={p} strings={strings} />)}
        </div>
        <a className="btn btn-ghost archive-btn" href="#journey">{W.archive} ↓</a>
      </div>
    </section>
  );
}
