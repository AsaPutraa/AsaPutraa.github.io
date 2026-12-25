import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import { portfolio } from "../data/portfolio";
import {
  certificates,
  certificateCategories,
  driveFileUrl,
  driveThumbnail,
} from "../data/certificates";

export default function CertificatesPage() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const visible = useMemo(
    () =>
      category === "All"
        ? certificates
        : certificates.filter((cert) => cert.category === category),
    [category],
  );

  useEffect(() => {
    if (!selected) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selected]);

  return (
    <>
      <header className="site-header is-scrolled">
        <nav className="container navbar" aria-label="Certificates navigation">
          <a className="brand" href="/">
            <span className="brand-name">{portfolio.personal.name}</span>
          </a>
          <a className="cert-page-back" href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to portfolio
          </a>
        </nav>
      </header>
      <main className="section cert-page">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">Credentials</p>
            <h2>All Certificates</h2>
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
                  onClick={() => setCategory(item)}
                >
                  {item} <span>{count}</span>
                </button>
              );
            })}
          </div>

          <ul className="cert-gallery">
            {visible.map((cert, i) => (
              <li key={`${category}-${cert.driveId}`} style={{ "--stagger": `${Math.min(i, 24) * 45}ms` }}>
                <button
                  type="button"
                  className="cert-gallery-card"
                  onClick={() => setSelected(cert)}
                  aria-label={`Enlarge ${cert.title} certificate from ${cert.issuer}`}
                >
                  <img
                    src={driveThumbnail(cert.driveId, 640)}
                    alt={`${cert.title} certificate from ${cert.issuer}`}
                    loading="lazy"
                    decoding="async"
                  />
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

          <div className="certifications-footer">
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
      </main>

      {selected && (
        <div
          className="cert-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} certificate`}
          onClick={() => setSelected(null)}
        >
          <div className="cert-lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="cert-lightbox-close"
              aria-label="Close"
              onClick={() => setSelected(null)}
            >
              <X size={20} aria-hidden="true" />
            </button>
            <img
              src={driveThumbnail(selected.driveId, 1600)}
              alt={`${selected.title} certificate from ${selected.issuer}`}
            />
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
