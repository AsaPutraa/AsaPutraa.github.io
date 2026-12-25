import { useEffect, useRef } from "react";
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
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const frameRef = useRef(null);
  const giantRef = useRef(null);
  const blobRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0;
    let last = -1;
    const loop = () => {
      const section = sectionRef.current;
      if (section) {
        const rect = section.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
        if (Math.abs(p - last) > 0.0005) {
          last = p;
          if (copyRef.current) {
            copyRef.current.style.transform = `translate3d(0, ${p * -72}px, 0)`;
            copyRef.current.style.opacity = String(1 - p * 0.55);
          }
          if (frameRef.current) {
            frameRef.current.style.transform = `translate3d(0, ${p * 46}px, 0) scale(${1 - p * 0.05}) rotate(${p * 1.6}deg)`;
          }
          if (giantRef.current) {
            giantRef.current.style.transform = `translate3d(${p * -18}%, ${p * 30}px, 0)`;
          }
          if (blobRef.current) {
            blobRef.current.style.transform = `translate3d(${p * 90}px, ${p * 130}px, 0) scale(${1 + p * 0.25})`;
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const profileImage = profileImages[`../assets/profile/${personal.profileImageFile}`];

  return (
    <section className="hero" id="home" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-blob" ref={blobRef} />
        <div className="hero-giant" ref={giantRef}>IT SUPPORT</div>
        <div className="hero-gridlines" />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy" ref={copyRef}>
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
      <div className="hero-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
