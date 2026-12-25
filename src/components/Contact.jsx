import { ArrowUpRight, Github, Mail, MapPin, MessageCircle, MoveRight } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Contact() {
  const { personal } = portfolio;

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-layout">
        <div className="contact-copy" data-reveal>
          <p className="eyebrow">07 / Contact</p>
          <h2 id="contact-heading">Let's Connect</h2>
          <p>Terbuka untuk peluang entry-level IT Support dan Desktop Support di Jakarta dan Jabodetabek.</p>
        </div>

        <div className="contact-actions" aria-label="Contact Asa" data-reveal style={{ "--reveal-delay": "80ms" }}>
          <a className="contact-link contact-link-primary" href={`mailto:${personal.email}`}>
            <Mail size={19} aria-hidden="true" />
            <span>
              <small>Email</small>
              {personal.email}
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="contact-link" href={personal.whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle size={19} aria-hidden="true" />
            <span>
              <small>WhatsApp</small>
              Start a conversation
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="contact-link" href={personal.github} target="_blank" rel="noreferrer">
            <Github size={19} aria-hidden="true" />
            <span>
              <small>GitHub</small>
              github.com/AsaPutraa
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="contact-status" aria-label="Location and availability" data-reveal style={{ "--reveal-delay": "140ms" }}>
          <span>
            <MapPin size={16} aria-hidden="true" />
            {personal.location}
          </span>
          <span>
            <MoveRight size={16} aria-hidden="true" />
            Open to Relocate
          </span>
          <span className="availability">
            <i aria-hidden="true" />
            {personal.availability}
          </span>
        </div>
      </div>
    </section>
  );
}
