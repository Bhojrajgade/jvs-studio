import Navbar from "../components/Navbar";

export default function Hero() {
  return (
    <section className="hero">
      <Navbar />

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            DIGITAL STUDIO <span>•</span> NAGPUR / INDIA
          </p>

          <h1>
            Digital
            <span>experiences</span>
            that move.
          </h1>

          <div className="hero-bottom">
            <p className="hero-description">
              We design and build modern digital experiences for businesses
              ready to look better, move faster, and grow online.
            </p>

            <div className="hero-actions">
              <a href="#work" className="primary-btn">
                Explore our work <span>↗</span>
              </a>

              <a href="#contact" className="secondary-btn">
                Start a project
              </a>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />

          <div className="browser">
            <div className="browser-bar">
              <div className="browser-dots">
                <i />
                <i />
                <i />
              </div>

              <span>thehavenhotel.com</span>

              <div className="browser-menu">•••</div>
            </div>

            <div className="website-preview">
              <div className="preview-top">
                <strong>THE HAVEN</strong>

                <div>
                  <span>STAY</span>
                  <span>EXPERIENCE</span>
                  <span>CONTACT</span>
                </div>
              </div>

              <div className="preview-content">
                <p>LUXURY HOTEL</p>

                <h2>
                  Stay somewhere
                  <br />
                  unforgettable.
                </h2>

                <button>Explore The Haven ↗</button>
              </div>

              <div className="preview-footer">
                <span>EST. 1998</span>
                <span>GOA - INDIA</span>
              </div>
            </div>
          </div>

          <div className="floating-card card-one">
            <span>01</span>
            <strong>DESIGN</strong>
          </div>

          <div className="floating-card card-two">
            <strong>100%</strong>
            <span>RESPONSIVE</span>
          </div>
        </div>
      </div>

      <div className="hero-meta">
        <span>SCROLL TO EXPLORE</span>
        <span>↓</span>
        <span>(C) 2026 JVS STUDIO</span>
      </div>
    </section>
  );
}