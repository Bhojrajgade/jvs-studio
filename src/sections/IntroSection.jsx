import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function IntroSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      tl.from(".intro-label", {
        y: 25,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          ".intro-kicker",
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".intro-content h2",
          {
            y: 55,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .from(
          ".intro-bottom",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.35"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="intro-section" ref={sectionRef}>
      <div className="intro-label">
        <span>01</span>
        <span>WHAT WE DO</span>
      </div>

      <div className="intro-content">
        <p className="intro-kicker">
          JVS STUDIO — DIGITAL DESIGN & DEVELOPMENT
        </p>

        <h2>
          We turn
          <span>ambition into</span>
          digital experiences.
        </h2>

        <div className="intro-bottom">
          <p>
            Your website is more than a digital address. It is the first
            impression, the storefront, and the experience people remember.
            We design and build websites that make businesses impossible
            to ignore.
          </p>

          <div className="intro-mark">
            <span>JVS</span>
            <small>STUDIO</small>
          </div>
        </div>
      </div>
    </section>
  );
}