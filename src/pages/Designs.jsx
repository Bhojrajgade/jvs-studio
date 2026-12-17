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
    price: "₹14,999+",
    features: ["Responsive", "Booking CTA", "Gallery"],
  },
  {
    number: "02",
    category: "PHOTOGRAPHY",
    title: "FRAME",
    description:
      "A visual-first photography website built to make portfolios, packages, and enquiries stand out.",
    price: "₹12,999+",
    features: ["Portfolio", "Packages", "WhatsApp"],
  },
  {
    number: "03",
    category: "RESTAURANT",
    title: "NOIR",
    description:
      "A premium restaurant experience focused on menu discovery, atmosphere, and reservations.",
    price: "₹14,999+",
    features: ["Menu", "Gallery", "Reservation CTA"],
  },
  {
    number: "04",
    category: "BUSINESS",
    title: "NORTH",
    description:
      "A clean, confident business website designed for companies that need a stronger online presence.",
    price: "₹9,999+",
    features: ["Services", "About", "Enquiry"],
  },
];

export default function Designs() {
  return (
    <main className="inner-page designs-page">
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

            <div className="design-preview">
              <div className="design-browser">
                <div className="design-browser-bar">
                  <div className="design-browser-dots">
                    <i />
                    <i />
                    <i />
                  </div>

                  <span>jvs.studio / {design.title.toLowerCase()}</span>
                </div>

                <div className="design-browser-screen">
                  <small>{design.category}</small>
                  <strong>{design.title}</strong>
                </div>
              </div>
            </div>

            <div className="design-card-info">
              <div>
                <h2>{design.title}</h2>
                <p>{design.description}</p>
              </div>

              <strong className="design-price">{design.price}</strong>
            </div>

            <div className="design-features">
              {design.features.map((feature) => (
                <span key={feature}>{feature}</span>
              ))}
            </div>

            <div className="design-card-actions">
              <button type="button">
                Preview design <span>↗</span>
              </button>

              <Link to="/contact">
                Get this design <span>↗</span>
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
          Start a custom project <span>↗</span>
        </Link>
      </section>
      <Footer />
</main>
  );
}