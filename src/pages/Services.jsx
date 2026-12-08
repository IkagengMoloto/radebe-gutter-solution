
import {
  Droplets,
  ShieldCheck,
  Wrench,
  Paintbrush,
  ArrowRight,
  CheckCircle2,
  Phone,
  Ruler,
  Hammer
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Services.css";

export default function Services() {
  const services = [
    {
      icon: Droplets,
      title: "Seamless Gutter Installation",
      description:
        "Custom-made seamless gutters manufactured on-site for residential, commercial and industrial properties.",
      featured: true,
      features: [
        "100 × 125 mm domestic gutters",
        "125 × 150 mm industrial gutters",
        "0.48 mm Chromadek steel",
        "Seamless, joint-free and leak-free design",
        "Professional installation",
        "Foundation protection",
        "Long-term cost savings",
        "Rust-resistant construction",
        "Easy maintenance",
        "20-year guarantee"
      ]
    },
    {
      icon: ShieldCheck,
      title: "Fascia & Bargeboard Installation",
      description:
        "Supply and installation of durable Chromadek fascia and bargeboards to improve roofline protection and appearance.",
      features: [
        "New fascia board installation",
        "Bargeboard replacement",
        "Replacement of rotten wooden fascias",
        "Professional finishing"
      ]
    },
    {
      icon: Hammer,
      title: "Downpipes & Accessories",
      description:
        "Complete rainwater drainage solutions designed to direct water safely away from your property.",
      features: [
        "Chromadek downpipes",
        "Elbows and funnels",
        "Brackets and fittings",
        "Installation and replacement"
      ]
    },
    {
      icon: Wrench,
      title: "Gutter Repairs",
      description:
        "Repair damaged, misaligned or leaking gutters to restore proper rainwater flow.",
      features: [
        "Leak sealing",
        "Gutter re-alignment",
        "Damaged section repairs",
        "Existing gutter maintenance"
      ]
    },
    {
      icon: Droplets,
      title: "Gutter Cleaning & Unblocking",
      description:
        "Removal of leaves, debris and blockages to keep your gutter system functioning effectively.",
      features: [
        "Debris removal",
        "Downpipe unblocking",
        "Water flow inspection",
        "Routine gutter maintenance"
      ]
    },
    {
      icon: Paintbrush,
      title: "Gutter Repainting",
      description:
        "Refresh the appearance of existing gutters with professional surface preparation and repainting.",
      features: [
        "Surface preparation",
        "Gutter repainting",
        "Colour matching advice",
        "Roofline appearance improvements"
      ]
    }
  ];

  // Approximate digital representations of client-supplied colours.
  const gutterColours = [
    { name: "Black", colour: "#111820" },
    { name: "Armour Grey", colour: "#839395" },
    { name: "Kalahari Tan", colour: "#a9805d" },
    { name: "Silver White", colour: "#dce0df" },
    { name: "Bronze", colour: "#382b20" },
    { name: "African Cream", colour: "#bdb99a" },
    { name: "Wheat", colour: "#c09d7b" },
    { name: "Azure Blue", colour: "#174264" },
    { name: "Cape Red", colour: "#622626" },
    { name: "Tuscan Clay", colour: "#9d5145" },
    { name: "Safari Brown", colour: "#462825" },
    { name: "Charcoal", colour: "#2d343b" },
    { name: "Dark Grey", colour: "#344144" },
    { name: "Gemsbok Sand", colour: "#b69a86" },
    { name: "Colonial Green", colour: "#204a3c" },
    { name: "Charcoal Grey", colour: "#29343b" }
  ];

  return (
    <main className="services-page">

      {/* PAGE BANNER */}
      <section className="services-banner">
        <span>RADEBE GUTTER SOLUTION</span>
        <h1>Our Professional Services</h1>
        <p>
          Reliable gutter installation, repairs and maintenance
          for homes and businesses across Gauteng.
        </p>
      </section>

      {/* INTRODUCTION */}
      <section className="services-intro">
        <span className="services-label">WHAT WE OFFER</span>
        <h2>Your One-Stop Gutter Shop</h2>
        <p>
          From seamless gutter installation to repairs and
          maintenance, we provide complete solutions to help
          protect your property from rainwater damage.
        </p>
      </section>

      {/* SERVICE CARDS */}
      <section className="services-list">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.title}
              className={`services-detail-card ${
                service.featured ? "featured" : ""
              }`}
            >
              {service.featured && (
                <span className="featured-label">
                  OUR MAIN SERVICE
                </span>
              )}

              <div className="services-icon">
                <Icon size={34} />
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={17} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="services-quote">
                Request a Quote <ArrowRight size={17} />
              </Link>
            </article>
          );
        })}
      </section>

      {/* BENEFITS */}
      <section className="services-benefits">
        <div className="services-benefits-heading">
          <span className="services-label">WHY CHOOSE US</span>
          <h2>More Than Just Gutter Installation</h2>
        </div>

        <div className="services-benefits-grid">
          <div>
            <Ruler size={34} />
            <h3>Free On-Site Quotations</h3>
            <p>
              We offer free measurements and quotations
              to help you plan your gutter installation.
            </p>
          </div>

          <div>
            <ShieldCheck size={34} />
            <h3>5-Year Workmanship Guarantee</h3>
            <p>
              Our installation workmanship is backed by
              a five-year guarantee, subject to its terms.
            </p>
          </div>

          <div>
            <CheckCircle2 size={34} />
            <h3>Competitive Quotations</h3>
            <p>
              We aim to beat qualifying written quotations,
              subject to terms and conditions.
            </p>
          </div>
        </div>
      </section>

      {/* GUTTER COLOURS */}
      <section className="services-colours">
        <span className="services-label">
          AVAILABLE FINISHES
        </span>

        <h2>Choose Your Gutter Colour</h2>

        <p>
          Explore our range of gutter colours designed to
          complement your property's roof and exterior.
        </p>

        <div className="gutter-colours">
          {gutterColours.map((item) => (
            <div className="gutter-colour" key={item.name}>
              <div
                className="colour-swatch"
                style={{ backgroundColor: item.colour }}
                role="img"
                aria-label={`${item.name} colour sample`}
              />
              <span>{item.name}</span>
            </div>
          ))}
        </div>

        <p className="colour-note">
          Colours shown are illustrative. Actual finishes may
          vary depending on material, lighting and availability.
        </p>
      </section>

      {/* CONTACT */}
      <section className="services-cta">
        <h2>Need a Free Gutter Installation Quote?</h2>

        <p>
          Speak directly to our installer and get professional
          advice for your home or business.
        </p>

        <div className="services-cta-buttons">
          <a
            href="https://wa.me/27796322508?text=Hello%20Radebe%20Gutter%20Solution%2C%20I%20would%20like%20a%20free%20quotation."
            target="_blank"
            rel="noopener noreferrer"
            className="services-whatsapp"
          >
            Request a Quote <ArrowRight size={18} />
          </a>

          <a
            href="tel:0796322508"
            className="services-call"
          >
            <Phone size={18} />
            Call Us
          </a>
        </div>
      </section>
    </main>
  );
}
