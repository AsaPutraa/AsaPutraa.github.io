import { ArrowUpRight } from "lucide-react";
import { portfolio } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  const { items, allUrl } = portfolio.certifications;

  return (
    <section className="section" id="certifications" aria-labelledby="certifications-heading">
      <div className="container">
        <SectionHeading
          eyebrow="05 / Credentials"
          title="Certifications"
          id="certifications-heading"
          description="Selected certifications relevant to IT support, security awareness, and technical troubleshooting."
        />
        <ul className="certificate-grid">
          {items.map((item, index) => (
            <li
              className="certificate-card"
              key={item.title}
              data-reveal
              style={{ "--reveal-delay": `${(index % 3) * 70}ms` }}
            >
              <h3>{item.title}</h3>
              <p className="certificate-issuer">{item.issuer}</p>
              {item.date && <p className="certificate-date">{item.date}</p>}
              {item.credential && (
                <p className="certificate-credential">
                  {item.credential.label}: <span>{item.credential.value}</span>
                </p>
              )}
              {item.verifyUrl && (
                <a
                  className="certificate-verify"
                  href={item.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Verify ${item.title} certificate (opens in a new tab)`}
                >
                  Verify
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
        <a className="button button-secondary certificate-all" href={allUrl} target="_blank" rel="noopener noreferrer">
          View all certificates
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
