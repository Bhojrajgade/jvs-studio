import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 78%",
          once: true,
        },
      });

      tl.from(".footer-brand", {
        y: 35,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(
          ".footer-links > div",
          {
            y: 30,
            opacity: 0,
            stagger: 0.15,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .from(
          ".footer-bottom",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.25"
        );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">
            JVS<span>&reg;</span>
          </span>

          <p>
            Digital experiences for businesses
            <br />
            ready to move forward.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <span>EXPLORE</span>
            <a href="/work">Work</a>
            <a href="/#process">Process</a>
            <a href="/designs">Designs</a>
            <a href="/#pricing">Pricing</a>
          </div>

          <div>
            <span>CONNECT</span>
            <a href="mailto:gadejayant857@gmail.com">
              Email
            </a>
            <Link to="/contact">Start a project</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>JVS&reg; STUDIO / NAGPUR, INDIA</span>
        <span>&copy; 2026 JVS STUDIO</span>
        <span>BUILT WITH INTENT.</span>
      </div>
    </footer>
  );
}
