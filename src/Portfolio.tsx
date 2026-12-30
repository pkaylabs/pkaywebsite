import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, LockKeyhole, Plus, X, ZoomIn, ZoomOut } from "lucide-react";
import { featured, otherProjects, type Project } from "./projects";
import "./portfolio.css";

function ProjectLink({ project }: { project: Project }) {
  if (!project.url) {
    return <span className="private-project"><LockKeyhole size={16} /> Private portal</span>;
  }

  return (
    <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
      {project.linkLabel ?? "Visit website"}
      <span className="sr-only"> for {project.name} (opens in a new tab)</span>
      <ArrowUpRight size={18} />
    </a>
  );
}

function Preview({ start, onClose }: { start: number; onClose: () => void }) {
  const [index, setIndex] = useState(start);
  const [zoom, setZoom] = useState(false);
  const project = featured[index];
  const dialog = useRef<HTMLDialogElement>(null);
  const imageArea = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    dialog.current?.showModal();
  }, []);

  const move = (step: number) => {
    setZoom(false);
    setIndex((i) => (i + step + featured.length) % featured.length);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Project screenshots"
      className="work-viewer"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      onKeyDown={(event) => {
        if (zoom || event.altKey || event.metaKey || event.ctrlKey) return;
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <div className="viewer-body">
        <div className="viewer-header">
          <h3 aria-live="polite" aria-atomic="true">
            <span>{index + 1} / {featured.length}</span> {project.name}
          </h3>
          <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <div
          key={project.id}
          className={zoom ? "viewer-image is-zoomed" : "viewer-image"}
          ref={imageArea}
          tabIndex={zoom ? 0 : -1}
          role="region"
          aria-label={zoom ? "Enlarged screenshot. Scroll to explore." : "Screenshot"}
        >
          <img src={project.image} alt={project.alt} />
        </div>
        <div className="viewer-controls">
          <button type="button" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft /></button>
          <button type="button" aria-label="Next project" onClick={() => move(1)}><ArrowRight /></button>
          <button type="button" aria-label={zoom ? "Fit screenshot" : "Enlarge screenshot"} onClick={() => {
            setZoom(!zoom);
            if (!zoom) imageArea.current?.focus({ preventScroll: true });
          }}>
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <ProjectLink project={project} />
        </div>
      </div>
    </dialog>
  );
}

export default function Portfolio() {
  const [preview, setPreview] = useState<number | null>(null);

  return (
    <section className="work section-dark section-pad" id="work" aria-labelledby="work-heading" tabIndex={-1}>
      <div className="container">
        <div className="section-heading section-heading--dark">
          <div>
            <span className="section-kicker">02 / Portfolio</span>
            <h2 id="work-heading">Selected <em>work.</em></h2>
          </div>
          <p>From a university admissions desk to the pharmacy counter, see how people use the software we build.</p>
        </div>

        <div className="work-grid">
          {featured.map((project, index) => (
            <motion.article
              key={project.id}
              className={`work-card work-${project.id}`}
              initial={{ y: 38 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="work-copy">
                <div className="work-meta"><span>0{index + 1}</span>{project.category}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ProjectLink project={project} />
              </div>
              <button
                className="work-stage"
                type="button"
                aria-label={`Preview ${project.name} screenshot`}
                aria-haspopup="dialog"
                onClick={() => setPreview(index)}
              >
                <img loading="lazy" decoding="async" src={project.image} alt={project.alt} />
                <span className="work-expand"><Expand size={18} /></span>
              </button>
            </motion.article>
          ))}
        </div>

        <details className="work-archive">
          <summary>More projects <span>{otherProjects.length}</span><Plus /></summary>
          <ul>
            {otherProjects.map(([name, category, url]) => (
              <li key={name}>
                {url ? <a href={url}>{name}<ArrowUpRight size={18} /></a> : name}
                <span>{category}</span>
              </li>
            ))}
          </ul>
        </details>
        {preview !== null && <Preview start={preview} onClose={() => setPreview(null)} />}
      </div>
    </section>
  );
}
