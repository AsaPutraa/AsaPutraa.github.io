import { Check } from "lucide-react";
import { portfolio } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

function SkillGroup({ title, skills, primary = false }) {
  return (
    <div className={`skill-group ${primary ? "skill-group-primary" : ""}`}>
      <h3>{title}</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={skill} data-reveal style={{ "--reveal-delay": `${index * 60}ms` }}>
            <Check size={16} aria-hidden="true" />
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeading
          eyebrow="04 / Capabilities"
          title="Skills"
          id="skills-heading"
          description="Practical support skills first, followed by technologies I have worked with or studied."
        />
        <div className="skills-grid">
          <SkillGroup title="IT Support" skills={portfolio.skills.itSupport} primary />
          <SkillGroup title="Technical Familiarity" skills={portfolio.skills.technicalFamiliarity} />
        </div>
      </div>
    </section>
  );
}
