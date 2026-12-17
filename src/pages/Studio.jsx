import { Link } from "react-router-dom";
import PageReveal from "../components/PageReveal";
import Footer from "../sections/Footer";

const process = [
  {
    number: "01",
    title: "DISCOVER",
    text: "We understand your business, audience, goals, and what the website needs to achieve.",
  },
  {
    number: "02",
    title: "DEFINE",
    text: "We shape the structure, content direction, visual language, and user journey.",
  },
  {
    number: "03",
    title: "DESIGN",
    text: "We create a distinctive interface with strong typography, hierarchy, and interaction.",
  },
  {
    number: "04",
    title: "BUILD",
    text: "We turn the approved direction into a responsive, fast, production-ready website.",
  },
  {
    number: "05",
    title: "LAUNCH",
    text: "We test the experience across devices, refine the details, and help get it live.",
  },
];

const principles = [
  {
    number: "01",
    title: "THOUGHTFUL",
    text: "Every section has a reason to exist. We focus on clarity, hierarchy, and the details people actually notice.",
  },
  {
    number: "02",
    title: "BUILT TO PERFORM",
    text: "A beautiful website still needs to be fast, responsive, accessible, and easy for customers to use.",
  },
  {
    number: "03",
    title: "MADE TO STAND OUT",
    text: "We avoid generic templates and create a visual identity that gives your business its own digital presence.",
  },
];

export default function Studio() {
  return (
    <main className="inner-page studio-page">
      <section className="inner-hero">
        <div className="inner-hero-top">
          <span>04</span>
          <span>THE STUDIO</span>
        </div>

        <div className="inner-hero-content">
          <p className="inner-kicker">JVS STUDIO — DIGITAL DESIGN & DEVELOPMENT</p>

          <h1>
            We build digital
            <span>experiences with intent.</span>
          </h1>

          <p>
            JVS Studio creates modern websites for businesses that want a
            stronger digital presence — from first idea to final launch.
          </p>
        </div>
      </section>

      <section className="studio-statement">
        <div className="studio-statement-label">
          <span>01</span>
          <span>OUR APPROACH</span>
        </div>

        <div className="studio-statement-content">
          <h2>
            Design should
            <span>move the business forward.</span>
          </h2>

          <p>
            We combine strategy, visual design, development, and interaction
            to create websites that are not only good-looking, but useful to
            the business behind them.
          </p>
        </div>
      </section>

      <section className="studio-process">
        <div className="studio-section-heading">
          <span>02 — PROCESS</span>

          <h2>
            From idea
            <span>to launch.</span>
          </h2>
        </div>

        <div className="studio-process-list">
          {process.map((item) => (
            <article className="studio-process-item" key={item.number}>
              <span>{item.number}</span>

              <h3>{item.title}</h3>

              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="studio-principles">
        <div className="studio-section-heading">
          <span>03 — WHY JVS</span>

          <h2>
            Built around
            <span>what matters.</span>
          </h2>
        </div>

        <div className="studio-principles-list">
          {principles.map((item) => (
            <article className="studio-principle" key={item.number}>
              <span>{item.number}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="studio-services">
        <div className="studio-section-heading">
          <span>04 — CAPABILITIES</span>

          <h2>
            What we
            <span>can build.</span>
          </h2>
        </div>

        <div className="studio-services-grid">
          <span>Business Websites</span>
          <span>Landing Pages</span>
          <span>E-commerce</span>
          <span>UI / UX</span>
          <span>Website Redesign</span>
          <span>Maintenance</span>
        </div>
      </section>

      <section className="inner-page-cta">
        <p>READY TO BUILD?</p>

        <h2>
          Let&apos;s create something
          <span>worth remembering.</span>
        </h2>

        <Link to="/contact">
          Start a project <span>↗</span>
        </Link>
      </section>
      <Footer />
</main>
  );
}