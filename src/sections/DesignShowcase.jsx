import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const designs = [
  {
    number: "01",
    category: "HOSPITALITY",
    title: "THE HAVEN",
    type: "showcase-hotel",
    price: "FROM ₹14,999",
  },
  {
    number: "02",
    category: "CREATIVE",
    title: "FRAME",
    type: "showcase-photo",
    price: "FROM ₹9,999",
  },
  {
    number: "03",
    category: "RESTAURANT",
    title: "NOIR",
    type: "showcase-restaurant",
    price: "FROM ₹12,999",
  },
  {
    number: "04",
    category: "BUSINESS",
    title: "NORTH",
    type: "showcase-business",
    price: "FROM ₹14,999",
  },
];

function DesignPreview({ type }) {
  return (
    <div className={`design-preview ${type}`}>
      <div className="design-browser">
        <div className="design-browser-bar">
          <div>
            <i />
            <i />
            <i />
          </div>

          <span>jvs.studio / preview</span>
        </div>

        <div className="design-screen">
          {type === "showcase-hotel" && (
            <>
              <small>THE HAVEN</small>
              <h3>
                Stay somewhere
                <br />
                unforgettable.
              </h3>
              <span>GOA · INDIA</span>
            </>
          )}

          {type === "showcase-photo" && (
            <>
              <small>FRAME / 2026</small>
              <h3>
                Stories
                <br />
                in focus.
              </h3>
              <span>PHOTOGRAPHY STUDIO</span>
            </>
          )}

          {type === "showcase-restaurant" && (
            <>
              <small>NOIR</small>
              <h3>
                THE ART
                <br />
                OF DINING.
              </h3>
              <span>DINNER · 7PM</span>
            </>
          )}

          {type === "showcase-business" && (
            <>
              <small>NORTH / COMPANY</small>
              <h3>
                Built for
                <br />
                what’s next.
              </h3>
              <span>STRATEGY · DESIGN · GROWTH</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DesignShowcase() {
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

      tl.from(".showcase-label", {
        y: 25,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      })
        .from(
          ".showcase-location",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".showcase-heading > p",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".showcase-heading h2",
          {
            y: 55,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .from(
          ".showcase-intro",
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .from(
          ".design-item",
          {
            y: 70,
            opacity: 0,
            scale: 0.97,
            stagger: 0.14,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".showcase-footer",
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
    <section className="showcase-section" id="designs" ref={sectionRef}>
      <div className="showcase-top">
        <div className="showcase-label">
          <span>06</span>
          <span>DESIGN SHOWCASE</span>
        </div>

        <span className="showcase-location">
          JVS STUDIO / READY TO BUILD
        </span>
      </div>

      <div className="showcase-heading">
        <p>CHOOSE A DIRECTION. MAKE IT YOURS.</p>

        <h2>
          Start with a
          <span>design you love.</span>
        </h2>

        <div className="showcase-intro">
          <p>
            Premium website directions designed for real businesses.
            Pick a starting point and we customise it around your brand.
          </p>

          <span>04 DESIGNS / 2026</span>
        </div>
      </div>

      <div className="design-grid">
        {designs.map((design) => (
          <article className="design-item" key={design.number}>
            <DesignPreview type={design.type} />

            <div className="design-info">
              <div className="design-meta">
                <span>{design.number}</span>
                <span>{design.category}</span>
              </div>

              <div className="design-title-row">
                <h3>{design.title}</h3>
                <span>{design.price}</span>
              </div>

              <button>
                View design <span>↗</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="showcase-footer">
        <span>YOUR BUSINESS / YOUR DIRECTION</span>
        <span>06 / 06</span>
      </div>
    </section>
  );
}
