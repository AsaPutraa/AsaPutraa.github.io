import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { certificates, driveThumbnail } from "../data/certificates";
import SectionHeading from "./SectionHeading";

const featured = portfolio.certifications.map((cert) => {
  const match = certificates.find(
    (item) =>
      item.title.toLowerCase().includes(cert.title.toLowerCase().split(" (")[0]) ||
      cert.title.toLowerCase().includes(item.title.toLowerCase()),
  );
  return { ...cert, driveId: match?.driveId };
});

export default function Certifications() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const total = featured.length;
  const active = featured[index];

  const go = useCallback(
    (next) => {
      setDirection(next >= index || next === 0 ? 1 : -1);
      setIndex(((next % total) + total) % total);
    },
    [total, index],
  );

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = window.setInterval(() => go(index + 1), 5000);
    return () => window.clearInterval(timer);
  }, [index, paused, go]);

  return (
    <section className="section section-muted" id="certifications" aria-labelledby="certifications-heading">
      <div className="container">
        <SectionHeading
          eyebrow="05 / Credentials"
          title="Certifications"
          id="certifications-heading"
          description="Selected certifications relevant to IT support, security awareness, and technical troubleshooting."
        />
        <div
          className="cert-carousel"
          data-reveal
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="cert-carousel-main">
            {active.driveId && (
              <img
                key={active.driveId}
                className={direction >= 0 ? "cert-slide-next" : "cert-slide-prev"}
                src={driveThumbnail(active.driveId, 1200)}
                alt={`${active.title} certificate from ${active.issuer}`}
                loading="lazy"
                decoding="async"
              />
            )}
            <button
              className="cert-carousel-arrow cert-carousel-prev"
              type="button"
              aria-label="Previous certificate"
              onClick={() => go(index - 1)}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              className="cert-carousel-arrow cert-carousel-next"
              type="button"
              aria-label="Next certificate"
              onClick={() => go(index + 1)}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          <div
            key={`progress-${index}`}
            className={`cert-carousel-progress ${paused ? "is-paused" : ""}`}
            aria-hidden="true"
          />
          <div className="cert-carousel-caption" aria-live="polite" key={`caption-${index}`}>
            <div>
              <h3>{active.title}</h3>
              <p>
                {active.issuer} · {active.date}
                {active.credentialId ? ` · ID: ${active.credentialId}` : ""}
              </p>
            </div>
            <span className="cert-carousel-count">
              {index + 1} / {total}
            </span>
          </div>
          <div className="cert-carousel-thumbs" role="tablist" aria-label="Featured certificates">
            {featured.map((cert, i) => (
              <button
                key={`${cert.issuer}-${cert.title}`}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${cert.title}`}
                className={i === index ? "is-active" : ""}
                onClick={() => go(i)}
              >
                {cert.driveId && (
                  <img src={driveThumbnail(cert.driveId, 200)} alt="" loading="lazy" decoding="async" />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="certifications-footer" data-reveal>
          <a className="button button-primary" href="/certificates.html">
            View all {certificates.length} certificates
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a
            className="button button-secondary"
            href={portfolio.certificatesDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Drive folder
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
