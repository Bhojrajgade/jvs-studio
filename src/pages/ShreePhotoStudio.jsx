import { Link } from "react-router-dom";
import PageReveal from "../components/PageReveal";
import Footer from "../sections/Footer";

export default function ShreePhotoStudio() {
  return (
    <main className="inner-page case-study-page">
      <PageReveal>
        <section className="inner-hero case-study-hero">
          <div className="inner-hero-top">
            <span>01</span>
            <span>CLIENT PROJECT</span>
          </div>

          <div className="inner-hero-content">
            <p className="inner-kicker">PHOTOGRAPHY / BUSINESS</p>

            <h1>
              Shree Photo
              <span>Studio.</span>
            </h1>

            <p>
              A premium digital experience designed to showcase photography
              services, build trust, and turn visitors into enquiries.
            </p>
          </div>
        </section>

        <section className="case-study-overview">
          <div className="case-study-overview-grid">
            <div>
              <span>CLIENT</span>
              <strong>Shree Photo Studio</strong>
            </div>

            <div>
              <span>CATEGORY</span>
              <strong>Photography / Business</strong>
            </div>

            <div>
              <span>ROLE</span>
              <strong>Design &amp; Development</strong>
            </div>

            <div>
              <span>TECHNOLOGY</span>
              <strong>React / Vite / CSS</strong>
            </div>
          </div>
        </section>

        <section className="case-study-section">
          <div className="case-study-section-label">
            <span>01</span>
            <span>THE CHALLENGE</span>
          </div>

          <div className="case-study-section-content">
            <h2>
              Turn a local photography business into a
              <span>strong digital first impression.</span>
            </h2>

            <p>
              The website needed to communicate quality immediately while
              making it simple for potential clients to understand the
              services, explore the work, and start an enquiry.
            </p>
          </div>
        </section>

        <section className="case-study-section">
          <div className="case-study-section-label">
            <span>02</span>
            <span>THE APPROACH</span>
          </div>

          <div className="case-study-section-content">
            <h2>
              Premium visual presentation,
              <span>without unnecessary complexity.</span>
            </h2>

            <p>
              The experience was designed around strong typography,
              photography-led sections, clear service information,
              responsive layouts, and direct enquiry paths.
            </p>
          </div>
        </section>

        <section className="case-study-showcase">
          <div className="case-study-showcase-header">
            <span>03 / WEBSITE SHOWCASE</span>
            <span>DESIGN / DEVELOPMENT</span>
          </div>

          <div className="case-study-browser">
            <div className="case-study-browser-bar">
              <div className="case-study-browser-dots">
                <i />
                <i />
                <i />
              </div>

              <span>shree-photo-studio-1.onrender.com</span>
            </div>

            <div className="case-study-browser-screen">
              <div>
                <span>SHREE PHOTO STUDIO</span>
                <strong>Photography that tells your story.</strong>
                <p>PREMIUM PHOTOGRAPHY / BRAMHAPURI</p>
              </div>
            </div>
          </div>
        </section>

        <section className="case-study-features">
          <div className="case-study-section-label">
            <span>04</span>
            <span>KEY FEATURES</span>
          </div>

          <div className="case-study-feature-list">
            <article>
              <span>01</span>
              <h3>Responsive Design</h3>
              <p>
                A polished experience designed to work across desktop,
                tablet, and mobile screens.
              </p>
            </article>

            <article>
              <span>02</span>
              <h3>WhatsApp Enquiry</h3>
              <p>
                Direct enquiry access makes it easier for visitors to start
                a conversation with the business.
              </p>
            </article>

            <article>
              <span>03</span>
              <h3>Service Showcase</h3>
              <p>
                Photography services are presented clearly so visitors can
                quickly understand what is offered.
              </p>
            </article>

            <article>
              <span>04</span>
              <h3>Premium Motion</h3>
              <p>
                Subtle transitions and interactions create a more refined
                digital experience without distracting from the content.
              </p>
            </article>
          </div>
        </section>

        <section className="case-study-result">
          <div className="case-study-section-label">
            <span>05</span>
            <span>THE RESULT</span>
          </div>

          <div className="case-study-result-content">
            <h2>
              A website that makes the business
              <span>look as professional as the work.</span>
            </h2>

            <p>
              The final experience gives Shree Photo Studio a stronger online
              presence, clearer communication, and a direct path from
              discovery to enquiry.
            </p>

            <a
              href="https://shree-photo-studio-1.onrender.com"
              target="_blank"
              rel="noreferrer"
            >
              Visit live website <span>&#8599;</span>
            </a>
          </div>
        </section>

        <section className="inner-page-cta">
          <p>LIKE WHAT YOU SEE?</p>

          <h2>
            Want something
            <span>like this?</span>
          </h2>

          <Link to="/contact">
            Start a project <span>&#8599;</span>
          </Link>
        </section>
      </PageReveal>

      <Footer />
    </main>
  );
}
