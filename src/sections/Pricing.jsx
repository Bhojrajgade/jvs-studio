import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    number: "01",
    name: "STARTER",
    price: "7,999+",
    description:
      "For businesses that need a clean, professional presence online.",
    features: [
      "Professional website design",
      "Responsive design",
      "WhatsApp / enquiry CTA",
      "Basic SEO setup",
    ],
  },
  {
    number: "02",
    name: "BUSINESS",
    price: "14,999+",
    description:
      "For growing businesses ready for a stronger digital presence.",
    features: [
      "Up to 5 pages",
      "Custom visual design",
      "Contact / enquiry system",
      "SEO-ready structure",
    ],
    featured: true,
  },
  {
    number: "03",
    name: "PREMIUM",
    price: "24,999+",
    description:
      "For brands that want a distinctive experience built around them.",
    features: [
      "Advanced multi-page website",
      "Premium interactions",
      "Custom sections & animations",
      "Performance optimisation",
    ],
  },
];

export default function Pricing() {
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

      tl.from(".pricing-label", {
        y: 25,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      })
        .from(
          ".pricing-location",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".pricing-heading > p",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".pricing-heading h2",
          {
            y: 55,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .from(
          ".pricing-intro",
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .from(
          ".price-card",
          {
            y: 70,
            opacity: 0,
            scale: 0.97,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".custom-price",
          {
            y: 45,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .from(
          ".pricing-footer",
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
    <section className="pricing-section" id="pricing" ref={sectionRef}>
      <div className="pricing-top">
        <div className="pricing-label">
          <span>07</span>
          <span>PRICING</span>
        </div>

        <span className="pricing-location">
          JVS STUDIO / INVEST IN YOUR PRESENCE
        </span>
      </div>

      <div className="pricing-heading">
        <p>START SOMEWHERE. GROW FROM THERE.</p>

        <h2>
          Simple pricing.
          <span>Serious results.</span>
        </h2>
      </div>

      <div className="pricing-intro">
        <p>
          Choose a starting point based on what your business needs today.
          Every project is customised before development begins.
        </p>

        <span>NO HIDDEN PACKAGES / 2026</span>
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <article
            className={`price-card ${
              plan.featured ? "price-card-featured" : ""
            }`}
            key={plan.number}
          >
            <div className="price-card-top">
              <span>{plan.number}</span>

              {plan.featured && <small>MOST POPULAR</small>}
            </div>

            <div className="price-main">
              <p>{plan.name}</p>
              <h3>&#8377;{plan.price}</h3>

              <span className="price-description">
                {plan.description}
              </span>
            </div>

            <div className="price-features">
              {plan.features.map((feature) => (
                <div key={feature}>
                  <span>+</span>
                  <p>{feature}</p>
                </div>
              ))}
            </div>

            <button className="price-button">
              Start with {plan.name.toLowerCase()}
        <span>&#8599;</span>
            </button>
          </article>
        ))}
      </div>

      <div className="custom-price">
        <div>
          <span>04 / CUSTOM</span>
          <h3>Have something bigger in mind?</h3>
        </div>

        <p>
          Tell us what you're building. We'll figure out the right
          direction, scope, and experience together.
        </p>

        <Link to="/contact">
          Let&apos;s talk <span>&#8599;</span>
        </Link>
      </div>

      <div className="pricing-footer">
        <span>BUILT AROUND YOUR BUSINESS</span>
        <span>07 / 07</span>
      </div>
    </section>
  );
}
