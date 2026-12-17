import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "DISCOVER",
    text: "Understand the business. Find the opportunity.",
  },
  {
    number: "02",
    title: "DEFINE",
    text: "Turn direction into a clear digital strategy.",
  },
  {
    number: "03",
    title: "DESIGN",
    text: "Shape the visual language and experience.",
  },
  {
    number: "04",
    title: "BUILD",
    text: "Turn the design into a fast, responsive website.",
  },
  {
    number: "05",
    title: "LAUNCH",
    text: "Refine every detail. Put it into the world.",
  },
];

export default function HowWeBuild() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.from(".build-label", {
        y: 25,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      })
        .from(
          ".build-location",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".build-kicker",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".build-intro h2 span",
          {
            y: 45,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".build-intro h2 em",
          {
            y: 45,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .from(
          ".build-browser",
          {
            y: 70,
            scale: 0.94,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .from(
          ".build-tag",
          {
            y: 25,
            opacity: 0,
            stagger: 0.15,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.55"
        )
        .from(
          ".process-step",
          {
            y: 35,
            opacity: 0,
            stagger: 0.12,
            duration: 0.65,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".build-footer",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="build-section" id="process" ref={sectionRef}>
      <div className="build-grid" />

      <div className="build-header">
        <div className="build-label">
          <span>04</span>
          <span>HOW WE BUILD</span>
        </div>

        <span className="build-location">
          JVS STUDIO / PROCESS
        </span>
      </div>

      <div className="build-intro">
        <p className="build-kicker">
          FROM FIRST IDEA TO FINAL LAUNCH
        </p>

        <h2>
          <span>We don't just build&nbsp;websites.</span>
          <em>We build experiences.</em>
        </h2>
      </div>

      <div className="build-stage">
        <div className="build-orbit orbit-one" />
        <div className="build-orbit orbit-two" />

        <div className="build-browser">
          <div className="build-browser-bar">
            <div className="build-dots">
              <i />
              <i />
              <i />
            </div>

            <span>jvs.studio / process</span>

            <span className="build-browser-menu">•••</span>
          </div>

          <div className="build-browser-screen">
            <div className="screen-top">
              <span>JVS®</span>
              <span>PROCESS / 2026</span>
            </div>

            <div className="screen-center">
              <small>THE PROCESS</small>

              <strong>
                BUILD<span>.</span>
              </strong>

              <p>
                FROM IDEA
                <br />
                TO EXPERIENCE.
              </p>
            </div>

            <div className="screen-bottom">
              <span>FAST</span>
              <span>RESPONSIVE</span>
              <span>PRECISE</span>
            </div>
          </div>
        </div>

        <div className="build-tag tag-left">
          <span>01</span>
          <strong>DISCOVER</strong>
        </div>

        <div className="build-tag tag-right">
          <span>05</span>
          <strong>LAUNCH</strong>
        </div>
      </div>

      <div className="build-process">
        <div className="process-line">
          <span className="process-progress" />
        </div>

        {steps.map((step) => (
          <article className="process-step" key={step.number}>
            <div className="process-number">
              {step.number}
            </div>

            <div className="process-title">
              <h3>{step.title}</h3>
              <span className="process-dot" />
            </div>

            <p>{step.text}</p>
          </article>
        ))}
      </div>

      <div className="build-footer">
        <span>THOUGHTFUL BY DESIGN</span>

        <div className="build-footer-center">
          <span>IDEA</span>
          <b>→</b>
          <span>EXPERIENCE</span>
          <b>→</b>
          <span>IMPACT</span>
        </div>

        <span>04 / 04</span>
      </div>
    </section>
  );
}