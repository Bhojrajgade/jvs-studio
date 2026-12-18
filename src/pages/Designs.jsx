import { Link } from "react-router-dom";
import PageReveal from "../components/PageReveal";
import Footer from "../sections/Footer";

const designs = [
  {
    number: "01",
    category: "HOSPITALITY",
    title: "THE HAVEN",
    description:
      "A cinematic luxury hotel website designed around atmosphere, trust, and direct enquiries.",
    price: "&#8377;14,999+",
    features: ["Responsive", "Booking CTA", "Gallery"],
    demo: "/designs/the-haven",
  },
  {
    number: "02",
    category: "PHOTOGRAPHY",
    title: "FRAME",
    description:
      "A visual-first photography website built to make portfolios, packages, and enquiries stand out.",
    price: "&#8377;12,999+",
    features: ["Portfolio", "Packages", "WhatsApp"],
  demo: "/designs/frame",
  },
  {
    number: "03",
    category: "RESTAURANT",
    title: "EMBER & OAK",
    description:
      "A cinematic restaurant experience built around atmosphere, signature dishes, menu discovery, and reservations.",
    price: "&#8377;14,999+",
    features: ["Menu", "Gallery", "Reservation CTA"],
    demo: "/designs/ember-oak",
  },
  {
    number: "04",
    category: "BUSINESS",
    title: "NORTH",
    description:
      "A clean, confident business website designed for companies that need a stronger online presence.",
    price: "&#8377;9,999+",
    features: ["Services", "About", "Enquiry"],
  },
];

export default function Designs() {
  return (
    <main className="inner-page designs-page">
      <PageReveal>
        <section className="inner-hero">
          <div className="inner-hero-top">
            <span>03</span>
            <span>DESIGN SHOWROOM</span>
          </div>

          <div className="inner-hero-content">
            <p className="inner-kicker">READY-MADE WEBSITE CONCEPTS</p>

            <h1>
              Find a design.
              <span>Make it yours.</span>
            </h1>

            <p>
              Explore premium website concepts built for different businesses.
              Choose a direction, customise it, and launch faster.
            </p>
          </div>
        </section>

        <section className="designs-grid">
          {designs.map((design) => (
            <article className="design-card" key={design.number}>
              <div className="design-card-top">
                <span>{design.number}</span>
                <span>{design.category}</span>
              </div>

              <div className={`design-preview design-preview-${design.number}`}>
                <div className="design-browser">
                  <div className="design-browser-bar">
                    <div className="design-browser-dots">
                      <i />
                      <i />
                      <i />
                    </div>

                    <span>
                      jvs.studio / {design.title.toLowerCase().replaceAll(" ", "-")}
                    </span>
                  </div>

                  {design.title === "THE HAVEN" && (
                    <div className="design-browser-screen design-browser-screen-haven">
                      <div className="design-haven-hero-image" />
                      <div className="design-haven-overlay" />

                      <div className="design-haven-content">
                        <small>A QUIET PLACE TO ARRIVE</small>

                        <h3>
                          Stay <em>slowly.</em>
                        </h3>

                        <p>
                          Modern hospitality shaped around calm architecture,
                          warm materials, and considered service.
                        </p>

                        <span>DISCOVER THE HAVEN &#8594;</span>
                      </div>

                      <div className="design-haven-location">
                        THE HAVEN / NAGPUR
                      </div>
                    </div>
                  )}

                  {design.title === "EMBER & OAK" && (
                    <div className="design-browser-screen design-browser-screen-ember">
                      <div className="design-ember-hero-image" />
                      <div className="design-ember-overlay" />

                      <div className="design-ember-content">
                        <small>MODERN DINING / NAGPUR</small>

                        <h3>
                          Taste <em>with intent.</em>
                        </h3>

                        <p>
                          A contemporary dining experience built around fire,
                          seasonal ingredients, and unforgettable evenings.
                        </p>

                        <span>RESERVE A TABLE &#8599;</span>
                      </div>

                      <div className="design-ember-brand">
                        EMBER &amp; OAK
                      </div>
                    </div>
                  )}

                  {design.title === "FRAME" && (
                    <div
                      className="design-browser-screen"
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        minHeight: "340px",
                        overflow: "hidden",
                        background: "#111",
                        color: "#fff",
                      }}
                    >
                      <img
                        src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=90"
                        alt="FRAME photography preview"
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "center",
                          display: "block",
                          zIndex: 0,
                        }}
                      />

                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          zIndex: 1,
                          background:
                            "linear-gradient(90deg, rgba(7,7,7,.9) 0%, rgba(7,7,7,.5) 45%, rgba(7,7,7,.08) 100%), linear-gradient(0deg, rgba(7,7,7,.78) 0%, rgba(7,7,7,.08) 65%, rgba(7,7,7,.22) 100%)",
                        }}
                      />

                      <div
                        style={{
                          position: "absolute",
                          left: "7%",
                          top: "50%",
                          width: "72%",
                          transform: "translateY(-50%)",
                          zIndex: 3,
                        }}
                      >
                        <small
                          style={{
                            display: "block",
                            marginBottom: "10px",
                            color: "rgba(255,255,255,.76)",
                            fontSize: "8px",
                            lineHeight: 1,
                            letterSpacing: ".2em",
                            fontWeight: 600,
                          }}
                        >
                          PHOTOGRAPHY / NAGPUR
                        </small>

                        <h3
                          style={{
                            margin: 0,
                            color: "#fff",
                            fontFamily: '"DM Serif Display", Georgia, serif',
                            fontSize: "clamp(38px, 5vw, 70px)",
                            lineHeight: ".9",
                            fontWeight: 400,
                            letterSpacing: "-.045em",
                          }}
                        >
                          Moments
                          <br />
                          <em>worth keeping.</em>
                        </h3>

                        <p
                          style={{
                            maxWidth: "330px",
                            margin: "15px 0 0",
                            color: "rgba(255,255,255,.74)",
                            fontSize: "9px",
                            lineHeight: 1.55,
                          }}
                        >
                          An editorial photography experience built around
                          stories, people, and frames that feel like you.
                        </p>

                        <span
                          style={{
                            display: "inline-flex",
                            marginTop: "16px",
                            color: "#fff",
                            fontSize: "7px",
                            lineHeight: 1,
                            letterSpacing: ".16em",
                            fontWeight: 700,
                          }}
                        >
                          EXPLORE FRAME &#8599;
                        </span>
                      </div>

                      <div
                        style={{
                          position: "absolute",
                          top: "7%",
                          right: "6%",
                          zIndex: 3,
                          color: "#fff",
                          fontSize: "11px",
                          lineHeight: 1,
                          letterSpacing: ".18em",
                          fontWeight: 700,
                        }}
                      >
                        FRAME
                      </div>

                      <div
                        style={{
                          position: "absolute",
                          right: "5%",
                          bottom: "7%",
                          zIndex: 3,
                          color: "rgba(255,255,255,.7)",
                          fontSize: "7px",
                          lineHeight: 1,
                          letterSpacing: ".15em",
                          writingMode: "vertical-rl",
                          transform: "rotate(180deg)",
                        }}
                      >
                        WEDDINGS / PORTRAITS / EDITORIAL
                      </div>
                    </div>
                  )}
                  {design.title !== "THE HAVEN" &&
                    design.title !== "EMBER & OAK" && design.title !== "FRAME" && (
                      <div className="design-browser-screen">
                        <small>{design.category}</small>
                        <strong>{design.title}</strong>
                      </div>
                    )}
                </div>
              </div>

              <div className="design-card-info">
                <div>
                  <h2>{design.title}</h2>
                  <p>{design.description}</p>
                </div>

                <strong
                  className="design-price"
                  dangerouslySetInnerHTML={{ __html: design.price }}
                />
              </div>

              <div className="design-features">
                {design.features.map((feature) => (
                  <span key={feature}>{feature}</span>
                ))}
              </div>

              <div className="design-card-actions">
                {design.demo ? (
                  <Link to={design.demo}>
                    Preview design <span>&#8599;</span>
                  </Link>
                ) : (
                  <button type="button" disabled>
                    Preview design <span>&#8599;</span>
                  </button>
                )}

                <Link to="/contact">
                  Get this design <span>&#8599;</span>
                </Link>
              </div>
            </article>
          ))}
        </section>

        <section className="inner-page-cta">
          <p>DON&apos;T SEE WHAT YOU NEED?</p>

          <h2>
            We can build
            <span>something custom.</span>
          </h2>

          <Link to="/contact">
            Start a custom project <span>&#8599;</span>
          </Link>
        </section>
      </PageReveal>

      <Footer />
    </main>
  );
}