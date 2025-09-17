import React from "react";
import "../styles/services.css";

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      title: "UI/UX Design",
      description:
        "User-focused product design — wireframes, prototypes and user testing to build delightful experiences.",
      features: ["Research & Strategy", "Wireframes & Prototypes", "Usability Testing"],
    },
    {
      id: 2,
      title: "Web Development",
      description:
        "Responsive, accessible and high-performance websites using modern frontend and backend stacks.",
      features: ["React & Next.js", "API Integration", "Performance Optimization"],
    },
    {
      id: 3,
      title: "Mobile Apps",
      description: "Cross-platform apps with native feel — from MVPs to production releases.",
      features: ["React Native / Flutter", "App Store Publishing", "Push & Analytics"],
    },
    {
      id: 4,
      title: "Cloud & DevOps",
      description:
        "Reliable infrastructure, CI/CD, monitoring and cost optimization so your app scales smoothly.",
      features: ["AWS / GCP", "CI/CD Pipelines", "Infrastructure as Code"],
    },
    {
      id: 5,
      title: "Branding & Content",
      description:
        "Strategic messaging, visual identity and content that converts — from names to launch campaigns.",
      features: ["Logo & Identity", "Content Strategy", "Campaign Collateral"],
    },
    {
      id: 6,
      title: "Support & Maintenance",
      description:
        "Ongoing product support, security updates and iterative improvements to keep things healthy.",
      features: ["SLA-backed Support", "Security Patching", "Feature Iteration"],
    },
  ];

  return (
    <div className="services-page">
      

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h2>Services that help your business grow</h2>
            <p>
              We combine design, engineering and strategy to build digital products people love — and businesses rely on.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn-primary">Get a quote</a>
              <a href="#services" className="btn-secondary">View services</a>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=60" alt="team" />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="services-section container">
        <h3>Our Services</h3>
        <p>A modular approach — pick the service you need, or let us handle end-to-end delivery.</p>
        <div className="services-grid">
          {services.map((s) => (
            <div key={s.id} className="service-card">
              <h4>{s.title}</h4>
              <p>{s.description}</p>
              <ul>
                {s.features.map((f, idx) => (
                  <li key={idx}>• {f}</li>
                ))}
              </ul>
              <div className="pricing">From ₹ 25,000</div>
              <div className="card-buttons">
                <a href="#contact" className="btn-sec">Enquire</a>
                <a href="#" className="btn-pri">Start project</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="process-section">
        <h3>Our Process</h3>
        <div className="process-grid container">
          {["Discovery", "Design", "Build", "Launch"].map((step, i) => (
            <div key={i} className="process-step">
              <div className="step-number">{i + 1}</div>
              <h4>{step}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="service-contact" className="service-contact-section container">
        <h3>Let’s talk about your project</h3> 
        <form className="service-contact-form">
          <input type="text" placeholder="Your name" />
          <input type="email" placeholder="Your email" />
          <textarea placeholder="Tell us about your project" rows="4"></textarea>
          <button type="submit" className="btn-primary">Send message</button>
        </form>
      </section>

      {/* Footer */}
      {/* <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Solitaire InfoSystems. All rights reserved.</p>
        </div>
      </footer> */}
    </div>
  );
}
