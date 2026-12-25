import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { portfolio } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const certificateImages = import.meta.glob("../assets/certificates/*.{webp,jpg,jpeg,png}", {
  eager: true,
  query: "?url",
  import: "default",
});

const INITIAL_SLIDE = 1;

function CertificateVisual({ item }) {
  const image = certificateImages[`../assets/certificates/${item.highlightImage}`];

  if (image) {
    return <img src={image} alt={`${item.title} certificate from ${item.issuer}`} decoding="async" draggable="false" />;
  }

  return (
    <span className="certificate-fallback">
      <small>{item.issuer}</small>
      <strong>{item.title}</strong>
      <em>Certificate image coming soon</em>
    </span>
  );
}

function CertificateMeta({ item }) {
  return (
    <p className="certificate-meta">
      {[item.issuer, item.date].filter(Boolean).join(" · ")}
      {item.credential && (
        <span>
          {item.credential.label}: {item.credential.value}
        </span>
      )}
    </p>
  );
}

function CertificateDialog({ item, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!item || !dialog) return undefined;
    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [item]);

  if (!item) return null;

  return (
    <dialog
      className="certificate-dialog"
      ref={dialogRef}
      aria-labelledby="certificate-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="certificate-dialog-body">
        <button className="certificate-close" type="button" aria-label="Close" onClick={() => dialogRef.current.close()}>
          <X size={18} aria-hidden="true" />
        </button>
        <div className="certificate-frame">
          <CertificateVisual item={item} />
        </div>
        <h3 id="certificate-dialog-title">{item.title}</h3>
        <CertificateMeta item={item} />
      </div>
    </dialog>
  );
}

export default function Certifications() {
  const { items, allUrl } = portfolio.certifications;
  const highlights = items.filter((item) => item.highlightImage);
  const others = items.filter((item) => !item.highlightImage);
  const slideCount = highlights.length + (others.length ? 1 : 0);

  const trackRef = useRef(null);
  const frameRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(INITIAL_SLIDE);
  const [selected, setSelected] = useState(null);

  const goTo = (index, behavior) => {
    const track = trackRef.current;
    const slide = track?.children[Math.max(0, Math.min(index, slideCount - 1))];
    if (!slide) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2,
      behavior: behavior ?? (reducedMotion ? "auto" : "smooth"),
    });
  };

  useLayoutEffect(() => {
    goTo(INITIAL_SLIDE, "auto");
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  const handleScroll = () => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      const distances = Array.from(track.children, (slide) =>
        Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center),
      );
      setActiveIndex(distances.indexOf(Math.min(...distances)));
    });
  };

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goTo(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <section className="section" id="certifications" aria-labelledby="certifications-heading">
      <div className="container">
        <SectionHeading
          eyebrow="05 / Credentials"
          title="Certifications"
          id="certifications-heading"
          description="Selected certifications relevant to IT support, security awareness, and technical troubleshooting."
        />

        <div className="certificate-carousel" role="group" aria-roledescription="carousel" aria-label="Highlighted certificates" data-reveal>
          <ul className="certificate-track" ref={trackRef} onScroll={handleScroll} onKeyDown={handleKeyDown}>
            {highlights.map((item, index) => (
              <li className={`certificate-slide ${index === activeIndex ? "is-active" : ""}`} key={item.title}>
                <button
                  className="certificate-card"
                  type="button"
                  aria-label={`View ${item.title} certificate`}
                  onClick={() => (index === activeIndex ? setSelected(item) : goTo(index))}
                >
                  <span className="certificate-frame">
                    <CertificateVisual item={item} />
                  </span>
                </button>
                <h3>{item.title}</h3>
                <CertificateMeta item={item} />
              </li>
            ))}
            {others.length > 0 && (
              <li className={`certificate-slide ${activeIndex === highlights.length ? "is-active" : ""}`}>
                <div className="certificate-more">
                  <p className="certificate-count">+{others.length}</p>
                  <h3>More certificates</h3>
                  <ul>
                    {others.map((item) => (
                      <li key={item.title}>
                        {item.verifyUrl ? (
                          <a href={item.verifyUrl} target="_blank" rel="noopener noreferrer">
                            {item.title} (verify)
                          </a>
                        ) : (
                          item.title
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )}
          </ul>

          <div className="certificate-footer">
            <div className="certificate-controls">
              <button type="button" aria-label="Previous certificate" disabled={activeIndex === 0} onClick={() => goTo(activeIndex - 1)}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <div className="certificate-dots">
                {Array.from({ length: slideCount }, (_, index) => (
                  <button
                    className={index === activeIndex ? "is-active" : ""}
                    key={index}
                    type="button"
                    aria-label={`Go to slide ${index + 1} of ${slideCount}`}
                    aria-current={index === activeIndex ? "true" : undefined}
                    onClick={() => goTo(index)}
                  />
                ))}
              </div>
              <button type="button" aria-label="Next certificate" disabled={activeIndex === slideCount - 1} onClick={() => goTo(activeIndex + 1)}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
            <a className="button button-secondary certificate-all" href={allUrl} target="_blank" rel="noopener noreferrer">
              View all {items.length} certificates
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <CertificateDialog item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
