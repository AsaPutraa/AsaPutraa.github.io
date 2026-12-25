import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Lightbulb, Wrench } from "lucide-react";
import { portfolio } from "../data/portfolio";
import MediaPlaceholder from "./MediaPlaceholder";
import SectionHeading from "./SectionHeading";

const projectImages = import.meta.glob("../assets/projects/*", {
  eager: true,
  query: "?url",
  import: "default",
});

function ProjectGallery({ project }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = project.gallery[activeIndex];
  const activeImage = projectImages[`../assets/projects/${active.file}`];

  return (
    <div className="project-gallery">
      <div className="project-main-visual" data-reveal="curtain">
        {activeImage ? (
          <img
            key={active.file}
            className="project-active-media"
            src={activeImage}
            alt={`${project.title}: ${active.label}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <MediaPlaceholder key={active.file} type={active.type} label={active.label} />
        )}
      </div>
      <div className="gallery-thumbnails" role="tablist" aria-label="Project gallery">
        {project.gallery.map((item, index) => {
          const image = projectImages[`../assets/projects/${item.file}`];
          return (
            <button
              className={index === activeIndex ? "is-active" : ""}
              key={item.file}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show ${item.label}`}
              onClick={() => setActiveIndex(index)}
            >
              {image ? (
                <img src={image} alt="" loading="lazy" decoding="async" />
              ) : (
                <MediaPlaceholder type={item.type} label={item.label} compact />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FeaturedProject({ project }) {
  const stageRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const stage = stageRef.current;
      const card = cardRef.current;
      if (!stage || !card) return;

      const rect = stage.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 while entering from bottom; 1 once top passes upper-middle viewport
      const start = vh * 0.96;
      const end = vh * 0.24;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const t = Math.min(1, Math.max(0, raw));
      // Smooth cubic ease-out so it settles gracefully into flat reading state
      const eased = 1 - Math.pow(1 - t, 3);
      const isMobile = window.innerWidth < 768;

      const rotateX = (isMobile ? 2.5 : 5.5) * (1 - eased);
      const scale = (isMobile ? 0.97 : 0.945) + (isMobile ? 0.03 : 0.055) * eased;
      const translateY = (isMobile ? 16 : 28) * (1 - eased);

      if (eased >= 0.999) {
        card.style.transform = "none";
      } else {
        card.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="project-scroll-stage" ref={stageRef}>
      <article className="featured-project" ref={cardRef}>
        <div className="project-topline" data-reveal="up">
          <span>Featured Project</span>
          <span>{project.context}</span>
        </div>

        <div className="project-intro-grid">
          <div data-reveal="up">
            <h3>{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>
          </div>
          <p className="project-description" data-reveal="up" style={{ "--reveal-delay": "60ms" }}>
            {project.description}
          </p>
        </div>

        <div className="technology-list" aria-label="Project technologies" data-reveal="up" style={{ "--reveal-delay": "90ms" }}>
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <ProjectGallery project={project} />

        <div className="project-details-grid">
          <div className="project-facts" data-reveal="row">
            <h4>
              <Lightbulb size={18} aria-hidden="true" />
              System Overview
            </h4>
            <dl>
              {project.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="project-contribution" data-reveal="row" style={{ "--reveal-delay": "60ms" }}>
            <h4>
              <Wrench size={18} aria-hidden="true" />
              What I Worked On
            </h4>
            <ul className="check-list compact-list">
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="troubleshooting-note" data-reveal="up" style={{ "--reveal-delay": "70ms" }}>
          <div>
            <p className="note-label">Troubleshooting Highlight</p>
            <p>{project.troubleshooting}</p>
          </div>
          <a href={project.github} target="_blank" rel="noreferrer">
            <Github size={18} aria-hidden="true" />
            View on GitHub
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeading
          eyebrow="06 / Selected Work"
          title="Projects"
          id="projects-heading"
          description="Hands-on work that shows practical integration, testing, and problem solving."
        />
        <div>
          {portfolio.projects.map((project) => (
            <FeaturedProject project={project} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
