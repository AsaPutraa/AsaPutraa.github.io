import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { portfolio } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const certificateImages = import.meta.glob("../assets/certificates/*.{webp,jpg,jpeg,png}", {
  eager: true,
  query: "?url",
  import: "default",
});

const SWIPE_DISTANCE = 45;

// Shortest distance from the active slide, so the last slide sits left of the first.
function slideOffset(index, active, count) {
  const half = Math.floor(count / 2);
  return ((((index - active + half) % count) + count) % count) - half;
}

function CertificateVisual({ item }) {
  const image = certificateImages[`../assets/certificates/${item.image}`];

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

function CertificateMeta({ item, linkTabIndex }) {
  return (
    <p className="certificate-meta">
      {[item.issuer, item.date].filter(Boolean).join(" · ")}
      {item.credential && (
        <span>
          {item.credential.label}: {item.credential.value}
        </span>
      )}
      {item.verifyUrl && (
        <a href={item.verifyUrl} target="_blank" rel="noopener noreferrer" tabIndex={linkTabIndex}>
          Verify
        </a>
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
  const count = items.length;

  const trackRef = useRef(null);
  const dragRef = useRef({ startX: null, moved: false });
  const [position, setPosition] = useState({ active: 0, previous: 0 });
  const [dragX, setDragX] = useState(0);
  const [selected, setSelected] = useState(null);
  const { active, previous } = position;

  // Wraps around in both directions, so the gallery never reaches an end.
  const goTo = (index) =>
    setPosition((current) => ({ active: ((index % count) + count) % count, previous: current.active }));
  const step = (direction) =>
    setPosition((current) => ({ active: (current.active + direction + count) % count, previous: current.active }));

  useEffect(() => {
    const track = trackRef.current;
    if (track.contains(document.activeElement)) {
      track.querySelector(".is-active .certificate-card").focus({ preventScroll: true });
    }
  }, [active]);

  // Trackpad sideways scrolling: one gesture moves one certificate.
  useEffect(() => {
    const track = trackRef.current;
    let locked = false;
    let timer = 0;
    const onWheel = (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      clearTimeout(timer);
      timer = setTimeout(() => {
        locked = false;
      }, 180);
      if (locked || Math.abs(event.deltaX) < 8) return;
      locked = true;
      step(Math.sign(event.deltaX));
    };
    track.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      clearTimeout(timer);
      track.removeEventListener("wheel", onWheel);
    };
  }, [count]);

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    dragRef.current = { startX: event.clientX, moved: false };
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (drag.startX === null) return;
    const distance = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(distance) < 8) return;
    if (!drag.moved) event.currentTarget.setPointerCapture(event.pointerId);
    drag.moved = true;
    setDragX(distance);
  };

  const handlePointerEnd = (event) => {
    const drag = dragRef.current;
    if (drag.startX === null) return;
    const distance = event.clientX - drag.startX;
    drag.startX = null;
    setDragX(0);
    if (event.type === "pointerup" && Math.abs(distance) >= SWIPE_DISTANCE) step(distance < 0 ? 1 : -1);
  };

  // A drag must not also count as a click on the card underneath.
  const handleClickCapture = (event) => {
    if (dragRef.current.moved && event.detail !== 0) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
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

        <div
          className="certificate-carousel"
          role="group"
          aria-roledescription="carousel"
          aria-label="Certificates"
          onKeyDown={handleKeyDown}
          data-reveal
        >
          <ul
            className={`certificate-track ${dragX ? "is-dragging" : ""}`}
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onClickCapture={handleClickCapture}
          >
            {items.map((item, index) => {
              const offset = slideOffset(index, active, count);
              const isActive = offset === 0;
              // A slide moving from one far side to the other must jump, not fly across.
              const wrapped = Math.abs(offset - slideOffset(index, previous, count)) > count / 2;
              return (
                <li
                  className={`certificate-slide ${isActive ? "is-active" : ""} ${Math.abs(offset) > 2 ? "is-far" : ""}`}
                  key={item.title}
                  aria-hidden={isActive ? undefined : "true"}
                  style={{
                    "--offset": offset,
                    "--drag": `${dragX}px`,
                    transition: wrapped ? "none" : undefined,
                  }}
                >
                  <button
                    className="certificate-card"
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`View ${item.title} certificate`}
                    onClick={() => (isActive ? setSelected(item) : goTo(index))}
                  >
                    <span className="certificate-frame">
                      <CertificateVisual item={item} />
                    </span>
                  </button>
                  <h3>{item.title}</h3>
                  <CertificateMeta item={item} linkTabIndex={isActive ? 0 : -1} />
                </li>
              );
            })}
          </ul>

          <div className="certificate-footer">
            <div className="certificate-controls">
              <button type="button" aria-label="Previous certificate" onClick={() => step(-1)}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <div className="certificate-dots">
                {items.map((item, index) => (
                  <button
                    className={index === active ? "is-active" : ""}
                    key={item.title}
                    type="button"
                    aria-label={`Show certificate ${index + 1} of ${count}`}
                    aria-current={index === active ? "true" : undefined}
                    onClick={() => goTo(index)}
                  />
                ))}
              </div>
              <button type="button" aria-label="Next certificate" onClick={() => step(1)}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
            <a className="button button-secondary certificate-all" href={allUrl} target="_blank" rel="noopener noreferrer">
              View all certificates
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <CertificateDialog item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
