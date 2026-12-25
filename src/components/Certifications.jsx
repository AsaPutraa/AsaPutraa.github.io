import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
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

function offsetFor(index, active, total) {
  let offset = index - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export default function Certifications() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStart = useRef(null);
  const total = featured.length;
  const active = featured[index];

  const go = useCallback(
    (next) => setIndex(((next % total) + total) % total),
    [total],
  );

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = window.setInterval(() => go(index + 1), 5000);
    return () => window.clearInterval(timer);
  }, [index, paused, go]);

  const stageRef = useRef(null);

  const onStageMove = (event) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--tilt-y", `${x * 7}deg`);
    el.style.setProperty("--tilt-x", `${y * -5}deg`);
    el.style.setProperty("--glow-x", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--glow-y", `${(y + 0.5) * 100}%`);
  };

  const onStageLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--tilt-x", "0deg");
  };

  const onPointerDown = (event) => {
    dragStart.current = event.clientX;
  };

  const onPointerUp = (event) => {
    if (dragStart.current === null) return;
    const delta = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(delta) < 48) return;
    go(index + (delta < 0 ? 1 : -1));
  };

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
          className="cert-coverflow"
          data-reveal
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div
            ref={stageRef}
            className="cert-coverflow-stage"
            onPointerMove={onStageMove}
            onPointerLeave={onStageLeave}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            role="group"
            aria-roledescription="carousel"
            aria-label="Featured certificates"
          >
            {featured.map((cert, i) => {
              const offset = offsetFor(i, index, total);
              const abs = Math.abs(offset);
              if (abs > 2) return null;
              return (
                <button
                  key={`${cert.issuer}-${cert.title}`}
                  type="button"
                  className={`cert-coverflow-card ${offset === 0 ? "is-active" : ""}`}
                  style={{
                    transform: `translate(-50%, -50%) translateX(${offset * 57}%) scale(${1 - abs * 0.17}) rotateY(${offset * -17}deg)`,
                    zIndex: 10 - abs,
                    opacity: 1 - abs * 0.32,
                    filter: `brightness(${1 - abs * 0.14})`,
                  }}
                  aria-label={
                    offset === 0
                      ? `${cert.title} certificate from ${cert.issuer}`
                      : `Show ${cert.title}`
                  }
                  aria-hidden={abs > 1}
                  tabIndex={abs > 1 ? -1 : 0}
                  onClick={() => go(i)}
                >
                  {cert.driveId && (
                    <img
                      src={driveThumbnail(cert.driveId, 1000)}
                      alt={offset === 0 ? `${cert.title} certificate from ${cert.issuer}` : ""}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="cert-coverflow-caption" aria-live="polite" key={`caption-${index}`}>
            <h3>{active.title}</h3>
            <p>
              {active.issuer} · {active.date}
              {active.credentialId ? ` · ID: ${active.credentialId}` : ""}
            </p>
          </div>

          <div className="cert-coverflow-controls">
            <button
              type="button"
              className="cert-coverflow-arrow"
              aria-label="Previous certificate"
              onClick={() => go(index - 1)}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <div className="cert-coverflow-dots" role="tablist" aria-label="Choose certificate">
              {featured.map((cert, i) => (
                <button
                  key={`${cert.issuer}-${cert.title}`}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${cert.title}`}
                  className={i === index ? "is-active" : ""}
                  onClick={() => go(i)}
                />
              ))}
            </div>
            <span className="cert-carousel-count">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              className="cert-coverflow-arrow"
              aria-label="Next certificate"
              onClick={() => go(index + 1)}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="certifications-footer" data-reveal>
          <a className="button button-primary" href="/certificates.html">
            View all {certificates.length} certificates
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
