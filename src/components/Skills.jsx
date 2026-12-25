import { portfolio } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const skillGroups = [
  { key: "problemSolving", num: "01", title: "Troubleshooting & Devices", delay: "0ms" },
  { key: "codingAndTools", num: "02", title: "Coding, Web & Tools", delay: "55ms" },
  { key: "systems", num: "03", title: "Systems & Software", delay: "110ms" },
  { key: "networking", num: "04", title: "Networking & Remote", delay: "165ms" },
];

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeading eyebrow="04 / Capabilities" title="Skills" id="skills-heading" />
        <div className="skills-index" role="list">
          {skillGroups.map(({ key, num, title, delay }) => (
            <div
              className="skills-index-row"
              role="listitem"
              key={key}
              data-reveal="row"
              style={{ "--reveal-delay": delay }}
            >
              <span className="skills-index-num" aria-hidden="true">
                {num}
              </span>
              <h3 className="skills-index-title">{title}</h3>
              <p className="skills-index-items">
                {portfolio.skills[key].map((skill, i) => (
                  <span className="skills-index-item" key={skill}>
                    {skill}
                    {i < portfolio.skills[key].length - 1 && (
                      <i className="skills-index-sep" aria-hidden="true">
                        ·
                      </i>
                    )}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
