import { useEffect, useRef } from "react";
import { Award, Github, MapPin, MoveRight } from "lucide-react";
import { portfolio } from "../data/portfolio";
import CvButton from "./CvButton";

const profileImages = import.meta.glob("../assets/profile/*", {
  eager: true,
  query: "?url",
  import: "default",
});

export default function Hero() {
  const { personal } = portfolio;
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const frameRef = useRef(null);
  const bgLayerRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));

      // Calm layered depth: subtle upward drift on copy, gentle push-in zoom on portrait & bg
      if (copyRef.current) {
        copyRef.current.style.transform = `translate3d(0, ${progress * -44}px, 0)`;
        copyRef.current.style.opacity = String(Math.max(0.32, 1 - progress * 0.68));
      }
      if (frameRef.current) {
        frameRef.current.style.transform = `translate3d(0, ${progress * 38}px, 0) scale(${1 + progress * 0.055})`;
      }
      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(0, ${progress * 48}px, 0) scale(${1 + progress * 0.14})`;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const profileImage = profileImages[`../assets/profile/${personal.profileImageFile}`];

  return (
    <section className="hero" id="home" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hero-bg" ref={bgLayerRef} aria-hidden="true">
        <div className="hero-wash" />
        <div className="hero-gridlines" />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy" ref={copyRef}>
          <p className="hero-intro">{personal.greeting}</p>
          <h1 id="hero-title">{personal.name}</h1>
          <p className="hero-role">{personal.role}</p>
          <p className="hero-summary">{personal.summary}</p>

          <div className="hero-actions">
            <CvButton />
            <a className="button button-secondary" href="#certifications">
              <Award size={17} aria-hidden="true" />
              Certificates
            </a>
            <a
              className="button button-secondary"
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Asa's GitHub profile"
            >
              <Github size={17} aria-hidden="true" />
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

        <div className="profile-frame" aria-label="Profile image area" ref={frameRef}>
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
