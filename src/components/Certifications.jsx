import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { certificates, driveFileUrl, driveThumbnail } from "../data/certificates";
import CertImage from "./CertImage";
import SectionHeading from "./SectionHeading";

const featured = portfolio.certifications.map((cert) => {
  const match = certificates.find(
    (item) =>
      item.title.toLowerCase().includes(cert.title.toLowerCase().split(" (")[0]) ||
      cert.title.toLowerCase().includes(item.title.toLowerCase()),
  );
  return { ...cert, driveId: match?.driveId };
});

const CARD_SLOTS = [-2, -1, 0, 1, 2];
const DOT_SLOTS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

function dotClassForSlot(slot) {
  const abs = Math.abs(slot);
  if (abs === 0) return "is-active";
  if (abs === 1) return "is-near";
  if (abs === 2) return "is-mid";
  if (abs === 3) return "is-far";
  return "is-hidden";
}

export default function Certifications() {
  const total = featured.length;
  const wrap = useCallback((n) => ((n % total) + total) % total, [total]);

  const [activeStep, setActiveStep] = useState(() => Math.floor(Math.random() * total));
  const [paused, setPaused] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStart = useRef(null);
  const didDrag = useRef(false);

  const activeIndex = wrap(activeStep);
  const active = featured[activeIndex];

  const moveBy = useCallback((delta) => {
    if (delta === 0) return;
    setActiveStep((prev) => prev + delta);
  }, []);

  useEffect(() => {
    const preload = (url) => {
      const img = new Image();
      img.referrerPolicy = "no-referrer";
      img.src = url;
    };

    // Silently warm cache for all 9 featured carousel certificates right after page settles
    const timer = window.setTimeout(() => {
      featured.forEach((cert) => {
        if (!cert.driveId) return;
        preload(driveThumbnail(cert.driveId, 1000));
      });
    }, 600);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Warm the higher-res zoom asset for the active card + its immediate neighbors
    [-1, 0, 1].forEach((offset) => {
      const cert = featured[wrap(activeStep + offset)];
      if (!cert?.driveId) return;
      const img = new Image();
      img.referrerPolicy = "no-referrer";
      img.src = driveThumbnail(cert.driveId, 1600);
    });
  }, [activeStep, wrap]);

  useEffect(() => {
    if (paused || zoomed || dragStart.current !== null) {
      return undefined;
    }
    const timer = window.setInterval(() => moveBy(1), 5800);
    return () => window.clearInterval(timer);
  }, [activeStep, paused, zoomed, moveBy]);

  useEffect(() => {
    if (!zoomed) return undefined;
    const handleKey = (event) => {
      if (event.key === "Escape") setZoomed(false);
      if (event.key === "ArrowLeft") moveBy(-1);
      if (event.key === "ArrowRight") moveBy(1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [zoomed, moveBy]);

  const onPointerDown = (event) => {
    if (event.target.closest("a")) return;
    dragStart.current = event.clientX;
    didDrag.current = false;
    setPaused(true);
  };

  const onPointerMove = (event) => {
    if (dragStart.current === null) return;
    const delta = event.clientX - dragStart.current;
    if (Math.abs(delta) > 8) didDrag.current = true;
    setDragOffset(delta);
  };

  const finishDrag = (event) => {
    if (dragStart.current === null) return;
    const delta = event.clientX - dragStart.current;
    dragStart.current = null;
    setDragOffset(0);
    setPaused(false);
    if (Math.abs(delta) < 48) return;
    moveBy(delta < 0 ? 1 : -1);
  };

  const onKeyDown = (event) => {
    if (zoomed) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveBy(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveBy(1);
    }
  };

  return (
    <section className="section section-muted" id="certifications" aria-labelledby="certifications-heading">
      <div className="container">
        <SectionHeading
          eyebrow="05 / Credentials"
          title="Certifications"
          id="certifications-heading"
          description="Selected certifications spanning cybersecurity, IT fundamentals, data, and technical tools."
          reveal="up"
        />

        <div
          className="cert-carousel"
          data-reveal="zoom"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            if (dragStart.current === null) setPaused(false);
          }}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured certificates"
        >
          <div
            className={`cert-peek-stage ${dragOffset !== 0 ? "is-dragging" : ""}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onPointerLeave={finishDrag}
          >
            {CARD_SLOTS.map((slot) => {
              const id = activeStep + slot;
              const cert = featured[wrap(id)];
              const abs = Math.abs(slot);
              const isActive = slot === 0;
              const scale = isActive ? 1 : abs === 1 ? 0.68 : 0.54;
              const xShift = slot * 93;

              return (
                <div
                  key={id}
                  className={`cert-peek-slot ${isActive ? "is-active" : ""} ${abs === 1 ? "is-peek" : ""} ${abs >= 2 ? "is-edge" : ""}`}
                  style={{
                    transform: `translate3d(calc(-50% + ${xShift}% + ${dragOffset}px), -50%, 0) scale(${scale})`,
                    zIndex: 10 - abs,
                  }}
                  aria-hidden={!isActive}
                >
                  <button
                    type="button"
                    className={`cert-peek-card ${isActive ? "is-active" : ""}`}
                    tabIndex={abs <= 1 ? 0 : -1}
                    aria-label={isActive ? `Enlarge ${cert.title}` : `Show ${cert.title}`}
                    onClick={() => {
                      if (didDrag.current) return;
                      if (isActive) {
                        setZoomed(true);
                      } else {
                        moveBy(slot);
                      }
                    }}
                  >
                    <span className="cert-peek-media">
                      <CertImage
                        driveId={cert.driveId}
                        issuer={cert.issuer}
                        alt={isActive ? `${cert.title} certificate from ${cert.issuer}` : ""}
                        width={1000}
                        lazy={abs > 1}
                      />
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="cert-peek-caption" aria-live="polite" key={`caption-${activeStep}`}>
            <h3>{active.title}</h3>
          </div>

          <div className="cert-peek-controls">
            <button
              type="button"
              className="cert-peek-arrow"
              aria-label="Previous certificate"
              onClick={() => moveBy(-1)}
            >
              <ArrowLeft size={17} aria-hidden="true" />
            </button>

            <div className="cert-rolling-dots" role="tablist" aria-label="Choose certificate">
              {DOT_SLOTS.map((slot) => {
                const id = activeStep + slot;
                const cert = featured[wrap(id)];
                const abs = Math.abs(slot);
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    tabIndex={abs <= 3 ? 0 : -1}
                    aria-hidden={abs >= 4}
                    aria-selected={slot === 0}
                    aria-label={`Show ${cert.title}`}
                    className={`cert-rolling-dot ${dotClassForSlot(slot)}`}
                    style={{
                      transform: `translate3d(calc(-50% + ${slot * 18}px), -50%, 0)`,
                    }}
                    onClick={() => (abs <= 3 ? moveBy(slot) : undefined)}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className="cert-peek-arrow"
              aria-label="Next certificate"
              onClick={() => moveBy(1)}
            >
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="certifications-footer" data-reveal="up" style={{ "--reveal-delay": "90ms" }}>
          <a className="button button-primary" href="/certificates.html">
            View all {certificates.length} certificates
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      {zoomed && active && (
        <div
          className="cert-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} certificate`}
          onClick={() => setZoomed(false)}
        >
          <div className="cert-lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <div className="cert-lightbox-topbar">
              <div className="cert-lightbox-nav">
                <button
                  type="button"
                  aria-label="Previous certificate"
                  onClick={() => moveBy(-1)}
                >
                  <ArrowLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next certificate"
                  onClick={() => moveBy(1)}
                >
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                className="cert-lightbox-close"
                aria-label="Close"
                onClick={() => setZoomed(false)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="cert-lightbox-stage">
              <CertImage
                driveId={active.driveId}
                issuer={active.issuer}
                alt={`${active.title} certificate from ${active.issuer}`}
                width={1600}
                placeholderWidth={1000}
                lazy={false}
              />
            </div>

            <div className="cert-lightbox-caption">
              <div>
                <strong>{active.title}</strong>
                <span>
                  {active.issuer}
                  {active.credentialId ? ` · ID: ${active.credentialId}` : ""}
                </span>
              </div>
              <div className="cert-lightbox-actions">
                {active.verifyUrl && (
                  <a
                    className="button button-secondary button-small"
                    href={active.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                {active.driveId && (
                  <a
                    className="button button-primary button-small"
                    href={driveFileUrl(active.driveId)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open original
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
