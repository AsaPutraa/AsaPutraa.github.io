import { ArrowUpRight, Github, Mail, MapPin, MessageCircle, MoveRight } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Contact() {
  const { personal } = portfolio;

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-layout">
        <div className="contact-copy" data-reveal="up">
          <p className="eyebrow">07 / Contact</p>
          <h2 id="contact-heading">Let's Connect</h2>
          <p>Terbuka untuk berbagai peluang di bidang IT, teknis, dan problem solving — siap ditempatkan di mana saja.</p>
        </div>

        <div className="contact-actions" aria-label="Contact Asa">
          <a
            className="contact-link contact-link-primary"
            href={`mailto:${personal.email}`}
            data-reveal="up"
            style={{ "--reveal-delay": "0ms" }}
          >
            <Mail size={19} aria-hidden="true" />
            <span>
              <small>Email</small>
              {personal.email}
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a
            className="contact-link"
            href={personal.whatsapp}
            target="_blank"
            rel="noreferrer"
            data-reveal="up"
            style={{ "--reveal-delay": "55ms" }}
          >
            <MessageCircle size={19} aria-hidden="true" />
            <span>
              <small>WhatsApp</small>
              Start a conversation
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a
            className="contact-link"
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            data-reveal="up"
            style={{ "--reveal-delay": "110ms" }}
          >
            <Github size={19} aria-hidden="true" />
            <span>
              <small>GitHub</small>
              github.com/AsaPutraa
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="contact-status" aria-label="Location and availability" data-reveal="up" style={{ "--reveal-delay": "160ms" }}>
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
