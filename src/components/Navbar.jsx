import { useState } from "react";
import { Link } from "react-router-dom";
import jvsLogo from "../assets/jvs-logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${menuOpen ? "menu-open" : ""}`}>
      <Link to="/" className="brand" onClick={closeMenu}>
        <img
          src={jvsLogo}
          alt="JVS Studio"
          className="brand-logo"
        />
      </Link>

      <nav className="nav-links">
        <Link to="/work">Work</Link>
        <Link to="/designs">Designs</Link>
        <Link to="/studio">Studio</Link>
      </nav>

      <Link to="/contact" className="nav-cta">
        Start a project <span>&#8599;</span>
      </Link>

      <button
        type="button"
        className="mobile-menu-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <span />
        <span />
      </button>

      <div className="mobile-menu">
        <nav>
          <Link to="/work" onClick={closeMenu}>
            Work
          </Link>

          <Link to="/designs" onClick={closeMenu}>
            Designs
          </Link>

          <Link to="/studio" onClick={closeMenu}>
            Studio
          </Link>

          <Link to="/contact" onClick={closeMenu}>
            Start a project <span>&#8599;</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}