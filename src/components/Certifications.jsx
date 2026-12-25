import { ArrowUpRight, Award } from "lucide-react";
import { portfolio } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section className="section section-muted" id="certifications" aria-labelledby="certifications-heading">
      <div className="container">
        <SectionHeading
          eyebrow="05 / Credentials"
          title="Certifications"
          id="certifications-heading"
          description="Selected certifications relevant to IT support, security awareness, and technical troubleshooting."
        />
        <ul className="certifications-grid">
          {portfolio.certifications.map((cert, index) => (
            <li
              className="certification-card"
              key={`${cert.issuer}-${cert.title}`}
              data-reveal
              style={{ "--reveal-delay": `${(index % 3) * 60}ms` }}
            >
              <Award size={20} aria-hidden="true" />
              <h3>{cert.title}</h3>
              <p className="certification-issuer">{cert.issuer}</p>
              <p className="certification-date">{cert.date}</p>
              {cert.credentialId && (
                <p className="certification-id">ID: {cert.credentialId}</p>
              )}
              {cert.verifyUrl && (
                <a
                  className="certification-verify"
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
        <div className="certifications-footer" data-reveal>
          <a
            className="button button-secondary"
            href={portfolio.certificatesDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View all certificates
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
