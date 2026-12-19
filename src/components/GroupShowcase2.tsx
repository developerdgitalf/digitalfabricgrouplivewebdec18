
import { useState } from "react";

interface Company {
  id: string;
  name: string;
  subtitle: string;
  heading: string;
  description: string;
  image: string;
  link: string;
}

const companies: Company[] = [
  {
    id: "digitalfabric",
    name: "DIGITALFABRIC®",
    subtitle: "The TI Framework",
    heading: "Enabling scalable digital evolution",
    description:
      "A unified framework guiding organizations toward building agile, technology-driven, and future-ready enterprises.",
    image: "/images/showcase-digitalfabric.jpg",
    link: "/resources/ti-framework",
  },
  {
    id: "imagenie",
    name: "IMAGENIE®",
    subtitle: "Brand and design",
    heading: "Creating memorable brand experiences",
    description:
      "We combine strategic thinking, creative design, and digital experiences to build meaningful brands that connect with customers.",
    image: "/images/showcase-imagenie.jpg",
    link: "#imagenie",
  },
  {
    id: "prosight",
    name: "PROSIGHT™",
    subtitle: "AI capability insights",
    heading: "Turning AI potential into business capability",
    description:
      "Helping organizations understand AI capabilities, identify opportunities, and make informed decisions for intelligent transformation.",
    image: "/images/showcase-prosight.jpg",
    link: "#prosight",
  },
  {
    id: "consulting",
    name: "DIGITALFABRIC® Consulting",
    subtitle: "Transformation consulting",
    heading: "Transforming businesses for the future",
    description:
      "Strategic transformation consulting that helps organizations navigate complexity, unlock opportunities, and accelerate sustainable growth.",
    image: "/images/showcase-consulting.jpg",
    link: "#consulting",
  },
  {
    id: "researchfabric",
    name: "RESEARCHFABRIC™",
    subtitle: "Micro-market reports",
    heading: "Research that reveals new opportunities",
    description:
      "Delivering micro-market intelligence, research-driven insights, and actionable information for better business decisions.",
    image: "/images/showcase-researchfabric.jpg",
    link: "#researchfabric",
  },
];

export default function GroupShowcase() {
  const [activeCompany, setActiveCompany] = useState(0);

  const selectedCompany = companies[activeCompany];

  return (
    <section className="df-showcase" id="companies">

      {/* COMPANY SELECTOR */}
      <div className="df-showcase-top">

        <div className="df-showcase-heading">
          <span>OUR COMPANIES AND PLATFORMS</span>
          <span className="df-showcase-line" />
        </div>

        <div className="df-showcase-tabs">

          {companies.map((company, index) => (
            <button
              key={company.id}
              type="button"
              className={`df-showcase-tab ${
                activeCompany === index ? "active" : ""
              }`}
              onClick={() => setActiveCompany(index)}
              aria-pressed={activeCompany === index}
            >
              <span className="df-tab-name">
                {company.name}
              </span>

              <span className="df-tab-subtitle">
                {company.subtitle}
              </span>
            </button>
          ))}

        </div>
      </div>

      {/* DYNAMIC COMPANY CONTENT */}
      <div className="df-showcase-content" key={selectedCompany.id}>

        {/* LEFT CONTENT */}
        <div className="df-showcase-info">

          <div className="df-showcase-brand">
            <span className="df-showcase-brand-mark">〰</span>
            <span>{selectedCompany.name}</span>
            <small>{selectedCompany.subtitle}</small>
          </div>

          <h2>{selectedCompany.heading}</h2>

          <p>{selectedCompany.description}</p>

          <a
            href={selectedCompany.link}
            className="df-showcase-learn"
          >
            <span className="df-learn-line" />
            LEARN MORE
            <span className="df-learn-arrow">›</span>
          </a>

        </div>

        {/* RIGHT IMAGE */}
        <div className="df-showcase-visual">

          <img
            src={selectedCompany.image}
            alt={`${selectedCompany.name} brand visual`}
            onError={(event) => {
              event.currentTarget.style.visibility = "hidden";
            }}
          />

          <div className="df-showcase-image-overlay" />

        </div>

      </div>

    </section>
  );
}
