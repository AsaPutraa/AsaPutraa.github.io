import { ArrowRight, Award, Github, MapPin, MoveRight } from "lucide-react";
import { portfolio } from "../data/portfolio";
import CvButton from "./CvButton";

const profileImages = import.meta.glob("../assets/profile/*", {
  eager: true,
  query: "?url",
  import: "default",
});

export default function Hero() {
  const { personal } = portfolio;
  const profileImage = profileImages[`../assets/profile/${personal.profileImageFile}`];

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-intro">{personal.greeting}</p>
          <h1 id="hero-title">{personal.name}</h1>
          <p className="hero-role">{personal.role}</p>
          <p className="hero-summary">{personal.summary}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View Projects
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <CvButton />
            <a className="button button-secondary" href="#certifications">
              <Award size={17} aria-hidden="true" />
              Certificates
            </a>
            <a
              className="icon-link"
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Asa's GitHub profile"
            >
              <Github size={19} aria-hidden="true" />
              GitHub
            </a>
          </div>

          <div className="hero-meta" aria-label="Location and relocation status">
            <span>
              <MapPin size={16} aria-hidden="true" />
              {personal.location}
            </span>
            <span>
              <MoveRight size={16} aria-hidden="true" />
              {personal.relocation}
            </span>
          </div>
        </div>

        <div className="profile-frame" aria-label="Profile image area">
          <div className="profile-corner profile-corner-top" aria-hidden="true" />
          {profileImage ? (
            <img
              src={profileImage}
              alt={`Portrait of ${personal.name}`}
              width="900"
              height="1125"
              decoding="async"
            />
          ) : (
            <div className="profile-placeholder">
              <small>Tambahkan foto profil</small>
            </div>
          )}
          <div className="profile-corner profile-corner-bottom" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
