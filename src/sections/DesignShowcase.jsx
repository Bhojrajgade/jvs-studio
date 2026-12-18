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
    price: "FROM &#8377;14,999",
  },
  {
    number: "02",
    category: "CREATIVE",
    title: "FRAME",
    type: "showcase-photo",
    price: "FROM &#8377;9,999",
  },
  {
    number: "03",
    category: "RESTAURANT",
    title: "EMBER & OAK",
    type: "showcase-restaurant",
    price: "FROM &#8377;12,999",
  },
  {
    number: "04",
    category: "BUSINESS",
    title: "NORTH",
    type: "showcase-business",
    price: "FROM &#8377;14,999",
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

          {type === "showcase-business" && (
            <>
              <small>NORTH / COMPANY</small>
              <h3>
                Built for
                <br />
                what&apos;s next.
              </h3>
              <span>STRATEGY &#183; DESIGN &#183; GROWTH</span>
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

          <span>03 DESIGNS / 2026</span>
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

              <button onClick={() => design.type === "showcase-hotel" ? (window.location.href = "/designs/the-haven") : design.type === "showcase-restaurant" ? (window.location.href = "/designs/ember-oak") : undefined}>View design <span>&#8599;</span></button>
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

