import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import Navbar from "../components/Navbar";

export default function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".hero .navbar", {
        y: -24,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".hero .eyebrow",
          {
            y: 24,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.35"
        )
        .from(
          ".hero h1",
          {
            y: 55,
            opacity: 0,
            duration: 1,
          },
          "-=0.35"
        )
        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.45"
        )
        .from(
          ".hero-actions",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.4"
        )
        .from(
          ".hero-visual",
          {
            y: 45,
            scale: 0.96,
            opacity: 0,
            duration: 1,
          },
          "-=0.65"
        )
        .from(
          ".floating-card",
          {
            y: 20,
            opacity: 0,
            stagger: 0.12,
            duration: 0.5,
          },
          "-=0.5"
        )
        .from(
          ".hero-meta",
          {
            y: 15,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.25"
        );

      const hero = heroRef.current;
      const glowOne = hero.querySelector(".hero-live-glow-one");
      const glowTwo = hero.querySelector(".hero-live-glow-two");
      const grid = hero.querySelector(".hero-live-grid");
      const visual = hero.querySelector(".hero-visual");

      const moveHero = (event) => {
        if (window.innerWidth <= 800) return;

        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;

        gsap.to(glowOne, {
          x: x * 45,
          y: y * 35,
          duration: 1.2,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(glowTwo, {
          x: x * -30,
          y: y * -25,
          duration: 1.4,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(grid, {
          x: x * 12,
          y: y * 8,
          duration: 1.1,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(visual, {
          rotateY: x * 2.5,
          rotateX: y * -2,
          duration: 1,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      hero.addEventListener("mousemove", moveHero);

      gsap.to(glowOne, {
        scale: 1.15,
        opacity: 0.75,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(glowTwo, {
        scale: 0.85,
        opacity: 0.55,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      return () => {
        hero.removeEventListener("mousemove", moveHero);
      };
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-live-background" aria-hidden="true">
        <video
          className="hero-background-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        <div className="hero-video-overlay" />
        <div className="hero-live-grid" />
        <div className="hero-live-glow hero-live-glow-one" />
        <div className="hero-live-glow hero-live-glow-two" />
        <div className="hero-live-noise" />
      </div>

      <Navbar />

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            DIGITAL STUDIO <span>&#8226;</span> NAGPUR / INDIA
          </p>

          <h1>
            Digital
            <span>experiences</span>
            that move.
          </h1>

          <div className="hero-bottom">
            <p className="hero-description">
              We design and build modern digital experiences for businesses
              ready to look better, move faster, and grow online.
            </p>

            <div className="hero-actions">
              <Link to="/work" className="primary-btn">
                Explore our work <span>&#8599;</span>
              </Link>

              <Link to="/contact" className="secondary-btn">
                Start a project
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />

          <div className="browser">
            <div className="browser-bar">
              <div className="browser-dots">
                <i />
                <i />
                <i />
              </div>

              <span>jvs.studio / designs</span>

              <div className="browser-menu">&#8226;&#8226;&#8226;</div>
            </div>

            <div className="website-preview transformation-preview">
              <div className="transform-header">
                <span>JVS / DIGITAL TRANSFORMATION</span>
                <span>2026</span>
              </div>

              <div className="transform-stage">
                <div className="transform-panel transform-before">
                  <small>01 / BEFORE</small>
                  <div className="transform-site">
                    <span className="transform-mini-logo">LOCAL BUSINESS</span>
                    <div className="transform-old-title">Your business.<br />Online.</div>
                    <div className="transform-old-line" />
                    <div className="transform-old-line short" />
                    <div className="transform-old-button">CONTACT</div>
                  </div>
                </div>

                <div className="transform-arrow">&#8594;</div>

                <div className="transform-panel transform-after">
                  <small>02 / AFTER</small>
                  <div className="transform-site">
                    <div className="transform-new-title">Built to<br /><em>stand out.</em></div>
                    <div className="transform-new-meta">DESIGN / MOTION / EXPERIENCE</div>
                    <div className="transform-new-button">EXPLORE</div>
                  </div>
                </div>
              </div>

              <div className="transform-footer">
                <span>STRATEGY</span>
                <span>DESIGN</span>
                <span>DEVELOPMENT</span>
                <span>LAUNCH</span>
              </div>
            </div>
          </div>

            

          <div className="floating-card card-two">
            <strong>100%</strong>
            <span>RESPONSIVE</span>
          </div>
        </div>
      </div>

      <div className="hero-meta">
        <span>SCROLL TO EXPLORE</span>
                <span>&#8595;</span>
        <span>(C) 2026 JVS STUDIO</span>
      </div>
    </section>
  );
}
