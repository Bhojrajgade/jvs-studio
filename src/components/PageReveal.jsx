import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function PageReveal({ children }) {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = pageRef.current.querySelectorAll(
        ".inner-hero-top, .inner-kicker, .inner-hero h1, .inner-hero-content > p:last-child, .work-project, .design-card, .studio-statement, .studio-process, .studio-principles, .studio-services, .contact-layout, .contact-bottom, .inner-page-cta"
      );

      if (!items.length) return;

      gsap.from(items, {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return <div ref={pageRef}>{children}</div>;
}