import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const points = [
  {
    number: "01",
    title: "THOUGHTFUL",
    text: "Every decision has a reason. We focus on clarity, hierarchy, and details that make the experience feel intentional.",
  },
  {
    number: "02",
    title: "BUILT TO PERFORM",
    text: "Beautiful is not enough. We build responsive, fast, usable websites that work across devices and real-world situations.",
  },
  {
    number: "03",
    title: "MADE TO STAND OUT",
    text: "No recycled templates. Your website gets its own visual direction, designed around your business and audience.",
  },
];

export default function WhyJvs() {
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

      tl.from(".why-label", {
        y: 25,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      })
        .from(
          ".why-location",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".why-kicker",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".why-intro h2",
          {
            y: 55,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".why-statement",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .from(
          ".why-point",
          {
            y: 45,
            opacity: 0,
            stagger: 0.15,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".why-footer",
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
    <section className="why-section" id="why-jvs" ref={sectionRef}>
      <div className="why-top">
        <div className="why-label">
          <span>05</span>
          <span>WHY JVS</span>
        </div>

        <span className="why-location">
          JVS STUDIO / THE DIFFERENCE
        </span>
      </div>

      <div className="why-intro">
        <p className="why-kicker">
          DESIGN WITH A PURPOSE
        </p>

        <h2>
          <span>Not just another</span>
          <em>website studio.</em>
        </h2>
      </div>

      <div className="why-statement">
        <p>
          We combine strategy, design, and development to create digital
          experiences that look distinctive and make businesses feel more
          credible online.
        </p>

        <span>JVS® / 2026</span>
      </div>

      <div className="why-points">
        {points.map((point) => (
          <article className="why-point" key={point.number}>
            <span className="why-number">{point.number}</span>

            <div className="why-point-main">
              <div className="why-point-heading">
                <h3>{point.title}</h3>
                <span>↗</span>
              </div>

              <p>{point.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="why-footer">
        <span>DETAILS MATTER</span>
        <span>05 / 05</span>
      </div>
    </section>
  );
}