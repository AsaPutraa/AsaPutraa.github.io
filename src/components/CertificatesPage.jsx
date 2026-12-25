import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { portfolio } from "../data/portfolio";
import {
  certificates,
  certificateCategories,
  driveFileUrl,
  driveThumbnail,
} from "../data/certificates";
import CertImage from "./CertImage";

export default function CertificatesPage() {
  const [category, setCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visible = useMemo(
    () =>
      category === "All"
        ? certificates
        : certificates.filter((cert) => cert.category === category),
    [category],
  );

  const selected = selectedIndex !== null ? visible[selectedIndex] : null;

  const stepSelected = (delta) => {
    if (selectedIndex === null || visible.length === 0) return;
    setSelectedIndex((selectedIndex + delta + visible.length) % visible.length);
  };

  // Gently preload all 88 certificate thumbnails in batches so scrolling & swiping feel instant
  useEffect(() => {
    let cancelled = false;
    const queue = certificates.map((cert) => driveThumbnail(cert.driveId, 640));
    const batchSize = 6;
    let index = 0;

    const loadBatch = () => {
      if (cancelled || index >= queue.length) return;
      const batch = queue.slice(index, index + batchSize);
      index += batchSize;
      let remaining = batch.length;
      const next = () => {
        remaining -= 1;
        if (remaining <= 0 && !cancelled) {
          window.setTimeout(loadBatch, 60);
        }
      };
      batch.forEach((url) => {
        const img = new Image();
        img.referrerPolicy = "no-referrer";
        img.onload = next;
        img.onerror = next;
        img.src = url;
      });
    };

    const starter = window.setTimeout(loadBatch, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(starter);
    };
  }, []);

  // Immediately warm full-res neighbors whenever the lightbox opens or slides
  useEffect(() => {
    if (selectedIndex === null || visible.length === 0) return;
    const offsets = [-3, -2, -1, 0, 1, 2, 3];
    offsets.forEach((offset) => {
      const target = visible[(selectedIndex + offset + visible.length) % visible.length];
      if (!target) return;
      const img = new Image();
      img.referrerPolicy = "no-referrer";
      img.src = driveThumbnail(target.driveId, 1600);
    });
  }, [selectedIndex, visible]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const handleKey = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visible.length) % visible.length,
        );
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visible.length,
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedIndex, visible.length]);

  return (
    <>
      <header className="site-header is-scrolled">
        <nav className="container navbar" aria-label="Certificates navigation">
          <a className="brand" href="/">
            <span className="brand-name">{portfolio.personal.name}</span>
          </a>
          <a
            className="cert-page-back"
            href="/#certifications"
            onClick={(event) => {
              try {
                if (sessionStorage.getItem("portfolio_return_scroll_y") !== null) {
                  event.preventDefault();
                  window.location.href = "/";
                }
              } catch {
                // Fall back to /#certifications
              }
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to certificates
          </a>
        </nav>
      </header>

      <main className="section section-muted cert-page">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">Credentials</p>
            <h1>All Certificates</h1>
            <p>
              {certificates.length} certificates across security, data &amp; AI, IT
              support, marketing, and design. Click any certificate to enlarge it.
            </p>
          </header>

          <div className="cert-filters" role="tablist" aria-label="Filter certificates by category">
            {certificateCategories.map((item) => {
              const count =
                item === "All"
                  ? certificates.length
                  : certificates.filter((cert) => cert.category === item).length;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={category === item}
                  className={category === item ? "is-active" : ""}
                  onClick={() => {
                    setCategory(item);
                    setSelectedIndex(null);
                  }}
                >
                  {item} <span>{count}</span>
                </button>
              );
            })}
          </div>

          <ul className="cert-gallery">
            {visible.map((cert, i) => (
              <li
                key={`${category}-${cert.driveId}`}
                style={{ "--stagger": `${Math.min(i, 12) * 30}ms` }}
              >
                <button
                  type="button"
                  className="cert-gallery-card"
                  onClick={() => setSelectedIndex(i)}
                  aria-label={`Enlarge ${cert.title} certificate from ${cert.issuer}`}
                >
                  <span className="cert-gallery-thumb">
                    <CertImage
                      driveId={cert.driveId}
                      issuer={cert.issuer}
                      alt={`${cert.title} certificate from ${cert.issuer}`}
                      width={640}
                      lazy={i >= 12}
                    />
                  </span>
                  <span className="cert-gallery-meta">
                    <strong>{cert.title}</strong>
                    <small>
                      {cert.issuer} · {cert.category}
                    </small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </main>

      {selected && (
        <div
          className="cert-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} certificate`}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="cert-lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <div className="cert-lightbox-topbar">
              <div className="cert-lightbox-nav">
                <button
                  type="button"
                  aria-label="Previous certificate"
                  onClick={() => stepSelected(-1)}
                >
                  <ArrowLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next certificate"
                  onClick={() => stepSelected(1)}
                >
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                className="cert-lightbox-close"
                aria-label="Close"
                onClick={() => setSelectedIndex(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="cert-lightbox-stage">
              <CertImage
                driveId={selected.driveId}
                issuer={selected.issuer}
                alt={`${selected.title} certificate from ${selected.issuer}`}
                width={1600}
                placeholderWidth={640}
                lazy={false}
              />
            </div>

            <div className="cert-lightbox-caption">
              <div>
                <strong>{selected.title}</strong>
                <span>
                  {selected.issuer} · {selected.category}
                </span>
              </div>
              <a
                className="button button-primary button-small"
                href={driveFileUrl(selected.driveId)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open original
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
