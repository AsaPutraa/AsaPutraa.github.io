import { portfolio } from "../data/portfolio";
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
        <div className="experience-list">
          {portfolio.experience.map((item, idx) => {
            const image = item.imageFile
              ? experienceImages[`../assets/experience/${item.imageFile}`]
              : null;

            return (
              <article
                className={`experience-layout ${image ? "" : "experience-layout-text"}`.trim()}
                key={`${item.company}-${item.period}`}
                data-reveal={image ? undefined : "row"}
              >
                <div
                  className="experience-copy"
                  data-reveal={image ? "up" : undefined}
                  style={{ "--reveal-delay": `${idx * 55}ms` }}
                >
                  <p className="timeline-period">{item.period}</p>
                  <h3>{item.company}</h3>
                  <p className="experience-role">{item.role}</p>
                  <ul className="check-list">
                    {item.points.map((point, pointIdx) => (
                      <li key={point} style={{ "--item-delay": `${pointIdx * 55}ms` }}>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                {image && (
                  <div className="experience-media" data-reveal="curtain" style={{ "--reveal-delay": "90ms" }}>
                    <img
                      src={image}
                      alt={`Project preview from ${item.company}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
