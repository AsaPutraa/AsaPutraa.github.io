import { useState } from "react";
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
      <div className="project-main-visual">
        {activeImage ? (
          <img
            key={active.file}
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
  return (
    <article className="featured-project" data-reveal>
      <div className="project-topline">
        <span>Featured Project</span>
        <span>{project.context}</span>
      </div>

      <div className="project-intro-grid">
        <div>
          <h3>{project.title}</h3>
          <p className="project-subtitle">{project.subtitle}</p>
        </div>
        <p className="project-description">{project.description}</p>
      </div>

      <div className="technology-list" aria-label="Project technologies">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <ProjectGallery project={project} />

      <div className="project-details-grid">
        <div className="project-facts">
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

        <div className="project-contribution">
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

      <div className="troubleshooting-note">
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
  );
}

export default function Projects() {
  return (
    <section className="section section-muted" id="projects" aria-labelledby="projects-heading">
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
