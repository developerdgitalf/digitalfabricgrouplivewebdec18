
import { useState } from "react";
import "./GroupShowcase2.css";

// Background images
import DigitalFabricShow from "@/assets/digital Fabric.jpeg";
import ImagenieShow from "@/assets/Imageine.jpg";
import ProsightShow from "@/assets/Prosightshow.jpg";
import ConsultingShow from "@/assets/Digital Fabric Consulting.jpg";
import ResearchShow from "@/assets/Research FAbricshow.jpg";

// Company logos
import DigitalFabricLogo from "@/assets/Digital_Fabric_logo-removebg.png";
import ImagenieLogo from "@/assets/Imageine logo.png";
import ProsightLogo from "@/assets/Prosight Logo.png";
import DigitalFabricWhite from "@/assets/Digital fabric white.png";
import ResearchFabricLogo from "@/assets/ResearchFabric logo 3.png";

interface Company {
  id: string;
  name: string;
  subtitle: string;
  heading: string;
  description: string;
  image: string;
  videoUrl: string;
  link: string;
  logoImage: string;
  logoAlt: string;
  logoWidth: number;
  panelBg: string;
  panelText: string;
}

const companies: Company[] = [
  {
    id: "digitalfabric",
    name: "DIGITALFABRIC®",
    subtitle: "The TI Framework",
    heading: "Enabling scalable digital evolution",
    description:
      "A technology integration framework helping enterprises connect systems, simplify operations, and accelerate digital transformation.",
    image: DigitalFabricShow,
    videoUrl:
      "https://player.vimeo.com/video/1256469005?background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0",
    link: "/resources/ti-framework",
    logoImage: DigitalFabricLogo,
    logoAlt: "DigitalFabric",
    logoWidth: 190,
    panelBg: "#090D35",
    panelText: "#ffffff",
  },
  {
    id: "imagenie",
    name: "IMAGENIE®",
    subtitle: "Brand and design",
    heading: "Designing ideas into impactful experiences",
    description:
      "A creative brand and design practice transforming ideas into meaningful identities, visual experiences, and digital communication.",
    image: ImagenieShow,
    videoUrl:
      "https://player.vimeo.com/video/1256514950?h=6d4c12c87c&background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0",
    link: "#",
    logoImage: ImagenieLogo,
    logoAlt: "Imagenie",
    logoWidth: 230,
    panelBg: "#A96700",
    panelText: "#ffffff",
  },
  {
    id: "prosight",
    name: "PROSIGHT™",
    subtitle: "AI capability insights",
    heading: "Understanding AI capability and maturity",
    description:
      "Helping organisations understand their AI readiness, identify opportunities, and build a clear path towards responsible AI adoption.",
    image: ProsightShow,
    videoUrl:
      "https://player.vimeo.com/video/1256514949?h=7feb97c210&background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0",
    link: "#",
    logoImage: ProsightLogo,
    logoAlt: "Prosight",
    logoWidth: 210,
    panelBg: "#4ec9f3",
    panelText: "#07172e",
  },
  {
    id: "consulting",
    name: "DIGITALFABRIC® Consulting",
    subtitle: "Transformation consulting",
    heading: "Driving strategy to execution",
    description:
      "A consulting practice delivering enterprise advisory, governance, and end-to-end digital transformation solutions with measurable business outcomes.",
    image: ConsultingShow,
    videoUrl:
      "https://player.vimeo.com/video/1256514947?h=2f2c4a814d&background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0",
    link: "#",
    logoImage: DigitalFabricWhite,
    logoAlt: "DigitalFabric Consulting",
    logoWidth: 260,
    panelBg: "#092f47",
    panelText: "#ffffff",
  },
  {
    id: "researchfabric",
    name: "RESEARCHFABRIC™",
    subtitle: "Micro-market reports",
    heading: "Powering enterprise research and transformation",
    description:
      "Research-led insights and market intelligence that help organisations understand opportunities and make informed business decisions.",
    image: ResearchShow,
    videoUrl:
      "https://player.vimeo.com/video/1256515078?h=eb12ec9dd7&background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0",
    link: "#",
    logoImage: ResearchFabricLogo,
    logoAlt: "ResearchFabric",
    logoWidth: 220,
    panelBg: "#5ae0bb",
    panelText: "#07172e",
  },
];

export default function GroupShowcase2() {
  const [activeIndex, setActiveIndex] = useState(3);

  const selectedCompany = companies[activeIndex];

  return (
    <section className="df-showcase">
      <div className="df-showcase-container">
        <div className="df-showcase-heading">
          <span>OUR COMPANIES AND PLATFORMS</span>
        </div>

        <div className="df-showcase-tabs">
          {companies.map((company, index) => (
            <button
              key={company.id}
              type="button"
              className={`df-showcase-tab ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-pressed={activeIndex === index}
            >
              <span className="df-showcase-tab-name">
                {company.name}
              </span>
              <span className="df-showcase-tab-subtitle">
                {company.subtitle}
              </span>
            </button>
          ))}
        </div>

        <div className="df-showcase-content">
          <div
            className="df-showcase-info"
            style={{
              backgroundColor: selectedCompany.panelBg,
              color: selectedCompany.panelText,
            }}
          >
            <div className="df-showcase-brand">
              <img
                src={selectedCompany.logoImage}
                alt={selectedCompany.logoAlt}
                style={{
                  width: `${selectedCompany.logoWidth}px`,
                }}
                className="df-showcase-logo"
              />
            </div>

            <div className="df-showcase-info-content">
              <h2>{selectedCompany.heading}</h2>

              <p>{selectedCompany.description}</p>

              <a
                href={selectedCompany.link}
                className="df-showcase-learn-more"
                onClick={(event) => {
                  if (selectedCompany.link === "#") {
                    event.preventDefault();
                  }
                }}
              >
                <span className="df-showcase-learn-line" />
                LEARN MORE
              </a>
            </div>
          </div>

          <div className="df-showcase-visual">
            {/* Poster remains behind the video as a fallback background */}
            <img
              src={selectedCompany.image}
              alt=""
              className="df-showcase-poster"
              aria-hidden="true"
            />

            {/* Vimeo video */}
            <iframe
              key={selectedCompany.id}
              src={selectedCompany.videoUrl}
              title={`${selectedCompany.name} video`}
              className="df-showcase-vimeo"
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
