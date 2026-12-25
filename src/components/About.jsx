import { useEffect, useRef } from "react";
import { portfolio } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const words = portfolio.about.split(" ");

export default function About() {
  const sectionRef = useRef(null);
  const wordRefs = useRef([]);
  const barRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when section top enters near bottom of viewport; 1 well before leaving center
      const start = vh * 0.88;
      const end = vh * 0.34;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));

      if (barRef.current) {
        barRef.current.style.transform = `scaleY(${Math.max(0.06, progress)})`;
      }

      const count = wordRefs.current.length;
      const windowSize = 0.2;
      for (let i = 0; i < count; i += 1) {
        const node = wordRefs.current[i];
        if (!node) continue;
        const wordStart = (i / Math.max(1, count)) * (1 - windowSize);
        const local = Math.min(1, Math.max(0, (progress - wordStart) / windowSize));
        node.style.opacity = String((0.2 + local * 0.8).toFixed(3));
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
    <section
      className="section section-muted"
      id="about"
      aria-labelledby="about-heading"
      ref={sectionRef}
    >
      <div className="container about-layout">
        <SectionHeading eyebrow="01 / Profile" title="About Me" id="about-heading" />
        <p className="about-copy about-copy-reveal">
          <span className="about-bar" ref={barRef} aria-hidden="true" />
          {words.map((word, index) => (
            <span
              className="scroll-word"
              key={`${word}-${index}`}
              ref={(el) => {
                wordRefs.current[index] = el;
              }}
            >
              {word}
              {index < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
