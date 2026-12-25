import { portfolio } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  const { personal } = portfolio;
  const facts = [
    ["Location", personal.location],
    ["Relocation", "Jakarta & Greater Jakarta"],
    ["Availability", personal.availability],
    ["Focus", "Windows, hardware, and user support"],
  ];
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeading title="About" id="about-heading" />
        <div className="about-layout">
          <p className="about-copy" data-reveal>
            {portfolio.about}
          </p>
          <dl className="about-facts" data-reveal style={{ "--reveal-delay": "70ms" }}>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
