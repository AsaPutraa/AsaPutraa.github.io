import { portfolio } from "../data/portfolio";
import MediaPlaceholder from "./MediaPlaceholder";
import SectionHeading from "./SectionHeading";

const experienceImages = import.meta.glob("../assets/experience/*", {
  eager: true,
  query: "?url",
  import: "default",
});

export default function Experience() {
  return (
    <section className="section section-muted" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <SectionHeading eyebrow="03 / Professional Exposure" title="Experience" id="experience-heading" />
        <div>
          {portfolio.experience.map((item) => {
            const image = experienceImages[`../assets/experience/${item.imageFile}`];
            return (
              <article className="experience-layout" key={`${item.company}-${item.period}`}>
                <div className="experience-copy" data-reveal>
                  <p className="timeline-period">{item.period}</p>
                  <h3>{item.company}</h3>
                  <p className="experience-role">{item.role}</p>
                  <ul className="check-list">
                    {item.points.map((point, index) => (
                      <li key={point} style={{ "--item-delay": `${index * 70}ms` }}>{point}</li>
                    ))}
                  </ul>
                </div>
                <div className="experience-media" data-reveal style={{ "--reveal-delay": "90ms" }}>
                  {image ? (
                    <img
                      src={image}
                      alt={`Project preview from ${item.company}`}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <MediaPlaceholder type="experience" label="Project Preview" />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
