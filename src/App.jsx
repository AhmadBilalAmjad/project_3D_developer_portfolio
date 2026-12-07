import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Maximize2, Star, X } from "lucide-react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { featured, github, projects, timeline, website } from "./projects";

function ExternalLink({ href, children, ...props }) {
  return (
    <a className="link" href={href} {...props}>
      {children} <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

function Header() {
  return (
    <header className="shell site-header">
      <a className="brand" href="#top">bigsk1</a>
      <nav aria-label="Main navigation">
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href={github}>GitHub</a>
        <a href={website}>bigsk1.com</a>
      </nav>
    </header>
  );
}

function Intro() {
  return (
    <section className="shell intro" aria-labelledby="intro-title">
      <h1 id="intro-title">Projects by bigsk1</h1>
      <p>
        Open-source software I've written since 2024. Most of it is meant to run on your own hardware:
        a voice assistant that works with local models, a GPU dashboard, a bookmark manager, a couple
        of desktop apps, and a Firefox extension.
      </p>
    </section>
  );
}

function ProjectPreview({ project, openPreview, eager }) {
  return (
    <button
      className="project-preview"
      type="button"
      aria-label={"Enlarge " + project.name + " screenshot"}
      onClick={() => openPreview(project)}
    >
      <img
        src={project.image}
        alt=""
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
      <span className="zoom-icon" aria-hidden="true"><Maximize2 size={15} /></span>
    </button>
  );
}

function ProjectType({ project }) {
  return (
    <p className="project-type">
      {project.type}
      {project.stars && (
        <span className="stars" role="img" aria-label={project.stars + " GitHub stars"}>
          <Star size={12} aria-hidden="true" /> {project.stars}
        </span>
      )}
    </p>
  );
}

function ProjectTags({ tags }) {
  return <ul className="tags" aria-label="Technologies">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>;
}

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      {project.link && <ExternalLink href={project.link[0]}>{project.link[1]}</ExternalLink>}
      <ExternalLink href={github + "/" + project.repo} aria-label={project.name + " on GitHub"}>GitHub</ExternalLink>
    </div>
  );
}

function Projects() {
  const [preview, setPreview] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (preview && !dialog.current.open) dialog.current.showModal();
  }, [preview]);

  return (
    <section className="shell projects" id="projects" aria-label="Projects">
      <article className="featured">
        <ProjectPreview project={featured} openPreview={setPreview} eager />
        <div className="featured-body">
          <div>
            <h2>{featured.name}</h2>
            <ProjectType project={featured} />
          </div>
          <div>
            <p className="project-description">{featured.description}</p>
            <ProjectTags tags={featured.tags} />
            <ProjectLinks project={featured} />
          </div>
        </div>
      </article>
      <div className="project-grid">
        {projects.map(project => (
          <article className="project" key={project.repo}>
            <ProjectPreview project={project} openPreview={setPreview} />
            <div className="project-heading">
              <h2>{project.name}</h2>
              <ProjectType project={project} />
            </div>
            <p className="project-description">{project.description}</p>
            <ProjectTags tags={project.tags} />
            <ProjectLinks project={project} />
          </article>
        ))}
      </div>
      <dialog ref={dialog} onClose={() => setPreview(null)} aria-label="Project screenshot" className="preview-dialog">
        {preview && (
          <>
            <div className="dialog-bar">
              <h2>{preview.name}</h2>
              <form method="dialog">
                <button type="submit" aria-label="Close screenshot" autoFocus><X size={20} /></button>
              </form>
            </div>
            <img src={preview.image} alt={preview.alt} />
          </>
        )}
      </dialog>
    </section>
  );
}

function About() {
  return (
    <section className="shell about" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <h2 id="about-title">About</h2>
        <p>
          I got into development in 2016 by running a Magento store, which meant learning PHP and building
          the tools the store needed. A few years later I was building Linux servers and running Proxmox at
          home. Most of what I write now is software I host myself, published in case it's useful to
          someone with a similar setup.
        </p>
        <ExternalLink href={website}>Build notes on bigsk1.com</ExternalLink>
      </div>
      <ol className="timeline" aria-label="Timeline">
        {timeline.map(({ date, title, description, repos }) => (
          <li key={date}>
            <p className="timeline-date">{date}</p>
            <div>
              <h3>{title}</h3>
              <p className="timeline-description">{description}</p>
              {repos && (
                <ul className="timeline-repos" aria-label="Related repositories">
                  {repos.map(([repo, name]) => (
                    <li key={repo}><ExternalLink href={github + "/" + repo}>{name}</ExternalLink></li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Footer() {
  return (
    <footer className="shell footer">
      <span>© {new Date().getFullYear()} bigsk1</span>
      <nav aria-label="Footer">
        <a href={github}>GitHub</a>
        <a href={website}>bigsk1.com</a>
        <a href="#top">Top</a>
      </nav>
    </footer>
  );
}

export default function App() {
  const { hostname } = window.location;
  const isVercelHost = hostname === "portfolio.bigsk1.com" || hostname.endsWith(".vercel.app");

  useEffect(() => {
    const id = window.location.hash.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Intro />
        <Projects />
        <About />
      </main>
      <Footer />
      {isVercelHost && <SpeedInsights />}
    </div>
  );
}
