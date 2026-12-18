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
    title: "EMBER & OAK",
    description:
      "A cinematic digital experience for a modern restaurant and dining experience.",
    type: "restaurant",
  },
];

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual project-${type}`}>
      <div className="project-window">
        <div className="project-window-top">
          <span>&#9679;</span>
          <span>&#9679;</span>
          <span>&#9679;</span>
        </div>

        {type === "hotel" && (
          <div className="hotel-mini-site">
            <div className="hotel-mini-image">
              <div className="hotel-mini-image-overlay" />
              <span className="hotel-mini-location">THE HAVEN / NAGPUR</span>
            </div>

            <div className="hotel-mini-copy">
              <small>A QUIET PLACE TO ARRIVE</small>
              <h3>
                Stay
                <br />
                <em>slowly.</em>
              </h3>
              <p>
                Modern hospitality shaped around calm architecture,
                warm materials, and considered service.
              </p>

              <span className="hotel-mini-action">
                DISCOVER THE HAVEN <b>&#8594;</b>
              </span>
            </div>

            <div className="hotel-mini-footer">
              <span>PRIVATE STAY</span>
              <span>MODERN HOSPITALITY</span>
            </div>
          </div>
        )}

        {type === "photo" && (
          <div className="frame-mini-site">
            <div className="frame-mini-image" />
            <div className="frame-mini-overlay" />

            <div className="frame-mini-top">
              <span>FRAME</span>
              <span>PHOTOGRAPHY / NAGPUR</span>
            </div>

            <div className="frame-mini-copy">
              <small>MOMENTS WORTH KEEPING</small>

              <h3>
                Stories
                <br />
                <em>in focus.</em>
              </h3>

              <p>
                An editorial photography experience built around
                stories, people, and frames that feel like you.
              </p>

              <span>
                EXPLORE FRAME <b>&#8599;</b>
              </span>
            </div>

            <div className="frame-mini-bottom">
              <span>WEDDINGS / PORTRAITS / EDITORIAL</span>
              <span>FRAME / 01</span>
            </div>
          </div>
        )}

        {type === "restaurant" && (
          <div className="restaurant-mini-site">
            <div className="restaurant-mini-nav">
              <strong>EMBER &amp; OAK</strong>

              <div>
                <span>MENU</span>
                <span>STORY</span>
                <span>RESERVE</span>
              </div>
            </div>

            <div className="restaurant-mini-hero">
              <small>MODERN DINING / NAGPUR</small>

              <h3>
                Taste
                <br />
                <em>with intent.</em>
              </h3>

              <p>
                A contemporary dining experience built around fire,
                seasonal ingredients, and unforgettable evenings.
              </p>

              <span className="restaurant-mini-cta">
                RESERVE A TABLE <b>&#8599;</b>
              </span>
            </div>

            <div className="restaurant-mini-footer">
              <span>OPEN FIRE KITCHEN</span>
              <span>EMBER &amp; OAK</span>
            </div>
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

              <button
                className="project-link"
                onClick={() => {
                  if (project.type === "hotel") {
                    window.location.href = "/designs/the-haven";
                  } else if (project.type === "restaurant") {
                    window.location.href = "/designs/ember-oak";
                  } else if (project.type === "photo") {
                    window.location.href = "/designs/frame";
                  }
                }}
              >
                View design <span>&#8599;</span>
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