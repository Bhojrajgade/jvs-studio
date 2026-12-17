import { useState } from "react";
import PageReveal from "../components/PageReveal";
import Footer from "../sections/Footer";

const contactOptions = [
  {
    label: "WHATSAPP",
    value: "Chat directly",
    href: "https://wa.me/917666780728",
    external: true,
  },
  {
    label: "INSTAGRAM",
    value: "@Jayant_gade28",
    href: "https://instagram.com/Jayant_gade28",
    external: true,
  },
  {
    label: "CALL",
    value: "7666780728",
    href: "tel:+917666780728",
  },
  {
    label: "EMAIL",
    value: "gadejayant857@gmail.com",
    href: "mailto:gadejayant857@gmail.com",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name")?.trim();
    const business = formData.get("business")?.trim();
    const phone = formData.get("phone")?.trim();
    const email = formData.get("email")?.trim();
    const service = formData.get("service")?.trim();
    const budget = formData.get("budget")?.trim();
    const message = formData.get("message")?.trim();

    const whatsappMessage = [
      "Hello JVS Studio!",
      "",
      "I want to discuss a website project.",
      "",
      `Name: ${name}`,
      `Business / Brand: ${business}`,
      `WhatsApp / Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Service: ${service || "Not selected"}`,
      `Budget: ${budget || "Not selected"}`,
      "",
      "Project details:",
      message,
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/917666780728?text=${encodeURIComponent(whatsappMessage)}`;

    setSubmitted(true);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="inner-page contact-page">
      <section className="inner-hero contact-hero">
        <div className="inner-hero-top">
          <span>05</span>
          <span>START A PROJECT</span>
        </div>

        <div className="inner-hero-content">
            <p className="inner-kicker">JVS STUDIO - LET&apos;S TALK</p>

          <h1>
            Have a project
            <span>in mind?</span>
          </h1>

          <p>
            Tell us what you&apos;re building, what you need, and where you want
            to go. We&apos;ll take it from there.
          </p>
        </div>
      </section>

      <section className="contact-layout">
        <div className="contact-form-wrap">
          <div className="contact-section-label">
            <span>01</span>
            <span>PROJECT ENQUIRY</span>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>Your name *</span>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
              />
            </label>

            <label>
              <span>Business / brand *</span>
              <input
                type="text"
                name="business"
                placeholder="Business or brand name"
                required
              />
            </label>

            <label>
              <span>WhatsApp / phone *</span>
              <input
                type="tel"
                name="phone"
                placeholder="Your contact number"
                required
              />
            </label>

            <label>
              <span>Email</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
              />
            </label>

            <label>
              <span>What do you need?</span>
              <select name="service" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option value="Business Website">Business Website</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Landing Page">Landing Page</option>
                <option value="Redesign">Website Redesign</option>
                <option value="UI UX">UI / UX</option>
                <option value="Custom">Custom Project</option>
              </select>
            </label>

            <label>
              <span>Budget</span>
              <select name="budget" defaultValue="">
                <option value="" disabled>
                  Select your budget
                </option>
                <option value="8000-15000">&#8377;8,000 - &#8377;15,000</option>
                <option value="15000-25000">&#8377;15,000 - &#8377;25,000</option>
                <option value="25000-50000">&#8377;25,000 - &#8377;50,000</option>
                <option value="50000+">&#8377;50,000+</option>
              </select>
            </label>

            <label>
              <span>Tell us about your project *</span>
              <textarea
                name="message"
                rows="6"
                placeholder="Tell us what you want to build..."
                required
              />
            </label>

            <button type="submit" className="contact-submit">
              {submitted ? "ENQUIRY READY" : "SEND ENQUIRY"}
            </button>
          </form>
        </div>

        <aside className="contact-direct">
          <div className="contact-section-label">
            <span>02</span>
            <span>DIRECT CONTACT</span>
          </div>

          <h2>
            Prefer a
            <span>quick chat?</span>
          </h2>

          <p>
            Reach JVS directly through WhatsApp, Instagram, phone, or email.
          </p>

          <div className="contact-options">
            {contactOptions.map((option) => (
              <a
                key={option.label}
                href={option.href}
                target={option.external ? "_blank" : undefined}
                rel={option.external ? "noreferrer" : undefined}
              >
                <span>{option.label}</span>
                <strong>{option.value}</strong>
                <span>&#8599;</span>
              </a>
            ))}
          </div>
        </aside>
      </section>

      <section className="contact-bottom">
        <p>JVS STUDIO - NAGPUR / INDIA</p>

        <h2>
          Your next website
          <span>starts here.</span>
        </h2>
      </section>
      <Footer />
</main>
  );
}