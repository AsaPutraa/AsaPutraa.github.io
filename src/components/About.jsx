import { portfolio } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section section-muted" id="about" aria-labelledby="about-heading">
      <div className="container about-layout">
        <SectionHeading eyebrow="01 / Profile" title="About Me" id="about-heading" />
        <p className="about-copy" data-reveal style={{ "--reveal-delay": "70ms" }}>
          {portfolio.about}
        </p>
      </div>
    </section>
  );
}
