import { portfolio } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeading eyebrow="02 / Foundation" title="Education" id="education-heading" />
        <div className="timeline">
          {portfolio.education.map((item, index) => (
            <article
              className="timeline-row"
              key={`${item.institution}-${item.period}`}
              data-reveal="row"
              style={{ "--reveal-delay": `${index * 65}ms` }}
            >
              <p className="timeline-period">{item.period}</p>
              <div className="timeline-marker" aria-hidden="true" />
              <div className="timeline-content">
                <h3>{item.institution}</h3>
                <p className="timeline-role">{item.degree}</p>
                <p className="timeline-detail">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
