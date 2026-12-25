import { useLayoutEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useLayoutEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: true,
      anchors: { offset: -74 },
      respectReducedMotion: false,
    });

    // Pause Lenis cleanly when lightbox modal or mobile menu locks body scroll
    const syncBodyLock = () => {
      if (document.body.style.overflow === "hidden") {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    const bodyObserver = new MutationObserver(syncBodyLock);
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
    const revealIfInView = (el) => {
      if (el.classList.contains("is-visible")) return true;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
        return true;
      }
      return false;
    };

    let savedScrollY = null;
    try {
      const raw = sessionStorage.getItem("portfolio_return_scroll_y");
      if (raw !== null) {
        savedScrollY = Number(raw);
        sessionStorage.removeItem("portfolio_return_scroll_y");
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    if (savedScrollY !== null && Number.isFinite(savedScrollY)) {
      lenis.scrollTo(savedScrollY, { immediate: true });
      revealItems.forEach((el) => revealIfInView(el));
    } else {
      const hash = window.location.hash;
      const hashTarget = hash ? document.getElementById(hash.slice(1)) : null;
      if (hashTarget) {
        lenis.scrollTo(hashTarget, { immediate: true, offset: -74 });
        hashTarget.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
      }
    }

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return () => {
        bodyObserver.disconnect();
        lenis.destroy();
      };
    }

    document.documentElement.classList.add("js-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -3% 0px", threshold: 0.04 },
    );

    revealItems.forEach((item) => {
      if (!revealIfInView(item)) observer.observe(item);
    });

    // Guarantee nothing ever stays hidden after fast scroll jumps or anchor navigation
    const onScrollSweep = () => {
      revealItems.forEach((item) => {
        if (!item.classList.contains("is-visible") && revealIfInView(item)) {
          observer.unobserve(item);
        }
      });
    };
    window.addEventListener("scroll", onScrollSweep, { passive: true });
    lenis.on("scroll", onScrollSweep);

    return () => {
      window.removeEventListener("scroll", onScrollSweep);
      observer.disconnect();
      bodyObserver.disconnect();
      lenis.destroy();
      document.documentElement.classList.remove("js-reveal");
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Certifications />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
