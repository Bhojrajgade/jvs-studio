import { Link } from "react-router-dom";
import PageReveal from "../components/PageReveal";
import Footer from "../sections/Footer";

const projects = [
  {
    number: "01",
    category: "PHOTOGRAPHY / BUSINESS",
    title: "SHREE PHOTO STUDIO",
    description:
      "A premium digital presence designed to showcase photography services, build trust, and turn visitors into enquiries.",
    status: "CLIENT PROJECT",
    url: "https://shree-photo-studio-1.onrender.com",
    action: "View live website",
  },
  {
    number: "02",
    category: "BUSINESS / CORPORATE",
    title: "Y.G. LAKHANI",
    description:
      "A modern business experience focused on clear communication, strong branding, and professional presentation.",
    status: "UPCOMING",
  },
  {
    number: "03",
    category: "HOSPITALITY",
    title: "THE HAVEN",
    description:
      "A cinematic hotel concept created to demonstrate how JVS approaches premium hospitality websites.",
    status: "JVS CONCEPT",
  },
];

export default function Work() {
  return (
    <main className="inner-page work-page">
      <PageReveal>
        <section className="inner-hero">
          <div className="inner-hero-top">
            <span>02</span>
            <span>SELECTED WORK</span>
          </div>

          <div className="inner-hero-content">
            <p className="inner-kicker">JVS STUDIO — PROJECTS</p>

            <h1>
              Work that
              <span>speaks for itself.</span>
            </h1>

            <p>
              A selection of websites and digital experiences designed and
              developed by JVS Studio.
            </p>
          </div>
        </section>

        <section className="work-list">
          {projects.map((project) => (
            <article className="work-project" key={project.number}>
              <div className="work-project-header">
                <span>{project.number}</span>
                <span>{project.category}</span>
                <span>{project.status}</span>
              </div>

              <div className="work-project-visual">
                <div className="work-browser">
                  <div className="work-browser-bar">
                    <div className="work-browser-dots">
                      <i />
                      <i />
                      <i />
                    </div>

                    <span>
                      jvs.studio / {project.title.toLowerCase()}
                    </span>
                  </div>

                  <div className="work-browser-screen">
                    <span>{project.category}</span>
                    <strong>{project.title}</strong>
                  </div>
                </div>
              </div>

              <div className="work-project-info">
                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <div className="work-project-actions">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.action} <span>↗</span>
                    </a>
                  ) : (
                    <button type="button" disabled>
                      Coming soon <span>↗</span>
                    </button>
                  )}

                  <Link to="/contact">
                    Build something similar <span>↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="inner-page-cta">
          <p>HAVE A PROJECT IN MIND?</p>

          <h2>
            Let&apos;s make your
            <span>next project.</span>
          </h2>

          <Link to="/contact">
            Start a project <span>↗</span>
          </Link>
        </section>
      </PageReveal>

      <Footer />
    </main>
  );
}