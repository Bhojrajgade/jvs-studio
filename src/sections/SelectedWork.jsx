import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    category: "HOTEL / HOSPITALITY",
    title: "THE HAVEN",
    description: "A cinematic digital experience for a modern luxury stay.",
    type: "hotel",
  },
  {
    number: "02",
    category: "PHOTOGRAPHY / CREATIVE",
    title: "FRAME",
    description: "A visual-first portfolio designed to let the work speak.",
    type: "photo",
  },
  {
    number: "03",
    category: "RESTAURANT / HOSPITALITY",
    title: "NOIR",
    description: "A refined digital identity for an intimate dining experience.",
    type: "restaurant",
  },
];

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual project-${type}`}>
      <div className="project-window">
        <div className="project-window-top">
          <span>●</span>
          <span>●</span>
          <span>●</span>
        </div>

        {type === "hotel" && (
          <div className="mock-hotel">
            <small>THE HAVEN</small>
            <h3>
              Stay somewhere
              <br />
              unforgettable.
            </h3>
            <span>GOA · INDIA</span>
          </div>
        )}

        {type === "photo" && (
          <div className="mock-photo">
            <small>FRAME / 26</small>
            <h3>
              Stories
              <br />
              in focus.
            </h3>
            <div className="photo-block" />
          </div>
        )}

        {type === "restaurant" && (
          <div className="mock-restaurant">
            <small>NOIR</small>
            <h3>
              THE ART
              <br />
              OF DINING.
            </h3>
            <span>DINNER · 7PM</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SelectedWork() {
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

      tl.from(".work-heading .section-label", {
        y: 25,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          ".work-kicker",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".work-heading h2",
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .from(
          ".work-intro",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .from(
          ".project-card",
          {
            y: 70,
            opacity: 0,
            stagger: 0.16,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".work-footer",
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
    <section className="work-section" id="work" ref={sectionRef}>
      <div className="work-heading">
        <div className="section-label">
          <span>02</span>
          <span>SELECTED WORK</span>
        </div>

        <div>
          <p className="work-kicker">DESIGNED BY JVS STUDIO</p>

          <h2>
            Websites made
            <span>to be remembered.</span>
          </h2>

          <p className="work-intro">
            Explore a selection of digital experiences created for businesses
            across hospitality, creative, and lifestyle industries.
          </p>
        </div>
      </div>

      <div className="projects">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <ProjectVisual type={project.type} />

            <div className="project-info">
              <div>
                <span className="project-number">{project.number}</span>
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-main">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

              <button className="project-link">
                View design <span>↗</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="work-footer">
        <span>MORE DESIGNS COMING SOON</span>
        <span>03 / 03</span>
      </div>
    </section>
  );
}