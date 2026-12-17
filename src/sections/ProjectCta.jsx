import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectCta() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });

      tl.from(".cta-label", {
        y: 25,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      })
        .from(
          ".cta-location",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".cta-kicker",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".cta-main h2",
          {
            y: 70,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".cta-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .from(
          ".cta-button",
          {
            y: 25,
            opacity: 0,
            scale: 0.96,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".cta-bottom",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.25"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="cta-section" id="contact" ref={sectionRef}>
      <div className="cta-grid" />

      <div className="cta-top">
        <div className="cta-label">
          <span>08</span>
          <span>START A PROJECT</span>
        </div>

        <span className="cta-location">
          JVS STUDIO / LET&apos;S BUILD
        </span>
      </div>

      <div className="cta-main">
        <p className="cta-kicker">
          HAVE AN IDEA? LET&apos;S MAKE IT REAL.
        </p>

        <h2>
          Your next
          <span>website starts here.</span>
        </h2>

        <p className="cta-description">
          Tell us about your business, your idea, or simply what you want
          to improve. We&apos;ll take it from there.
        </p>

        <Link to="/contact" className="cta-button">
          Start a project
          <span>&#8599;</span>
        </Link>
      </div>

      <div className="cta-bottom">
        <span>DESIGN / DEVELOPMENT / EXPERIENCE</span>
        <span>08 / 08</span>
      </div>
    </section>
  );
}
