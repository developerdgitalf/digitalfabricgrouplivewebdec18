import { useState, type CSSProperties } from "react";

// â”€â”€â”€ ASSETS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
import DigitalFabricShow from "@/assets/digital Fabric.jpeg";
import ImagenieShow from "@/assets/Imageine.jpg";
import ProsightShow from "@/assets/Prosightshow.jpg";
import ConsultingShow from "@/assets/Digital Fabric Consulting.jpg";
import ResearchShow from "@/assets/Research FAbricshow.jpg";


import DigitalFabricLogo from "@/assets/Digital_Fabric_logo-removebg.png";
import ImagenieLogo from "@/assets/Imageine logo.png";
import ProsightLogo from "@/assets/Prosight Logo.png";
import DigitalFabricWhite from "@/assets/Digital fabric white.png";
import ResearchFabricLogo from "@/assets/ResearchFabric logo 3.png";
import BrandLogo from "@/assets/logo.png";


const showcaseBrands = [
  {
    key: "framework",
    brandTitle: "DIGITALFABRIC®",
    brandSubtitle: "THE TI FRAMEWORK",
    brandDescription: "Enterprise Transformation Framework",
    panelBg: "#090D35",
    panelText: "#f7f6f2",
    progressColor: "#4cc9ff",
    media: DigitalFabricShow,
    vimeoSrc: "https://player.vimeo.com/video/1256469005?background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0",
    logoVariant: "framework",
   logoImage: DigitalFabricLogo,
    logoAlt: "DigitalFabric logo",
    logoWidth: 200,
    heading: "Enabling scalable digital evolution",
    description:
      "A unified framework guiding organizations toward building agile, technology-driven, and future-ready enterprises.",
    websiteUrl: "https://www.digitalfabric.in/",
  },
  {
    key: "creative",
    brandTitle: "IMAGENIE®",
    brandSubtitle: "DESIGNING DESIRES",
    brandDescription: "Creative Design Agency",
    panelBg: "#A96700",
    panelText: "#000000",
    progressColor: "#4cc9ff",
    media: ImagenieShow,
    vimeoSrc: "https://player.vimeo.com/video/1256514950?h=6d4c12c87c&background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0",
    logoVariant: "imagenie",
    logoImage: ImagenieLogo,
    logoAlt: "Imagenie logo",
    logoWidth: 480,
    heading: "Designing ideas into impactful experiences",
    description:
      "A creative platform focused on ideation, visual storytelling, and brand articulation to bring concepts to life with clarity and impact.",
    websiteUrl: "https://www.imagenie.in/",
  },
  {
    key: "prosight",
    brandTitle: "PROSIGHT™",
    brandSubtitle: "AI Engineering Capabilities Study",
    brandDescription: "AI Capability Insights",
    panelBg: "#4ec9f3",
    panelText: "#000000",
    progressColor: "#4cc9ff",
    media: ProsightShow,
    vimeoSrc: "https://player.vimeo.com/video/1256514949?h=7feb97c210&background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0",
    logoVariant: "prosight",
    logoImage: ProsightLogo,
    logoAlt: "Prosight logo",
    logoWidth: 440,
    heading: "Understanding AI capability and maturity",
    description:
      "An insights-driven platform that evaluates AI readiness and engineering capabilities, helping organizations benchmark and evolve their digital potential.",
    websiteUrl: "https://prosight-aism.com",
  },
  {
  key: "consulting",
  brandTitle: "DIGITALFABRIC® CONSULTING",
  brandSubtitle: "",
  brandDescription: "Strategic Transformation Consulting",
  panelBg: "#092f47",
  panelText: "#ffffff",
  progressColor: "#4cc9ff",
  media: ConsultingShow,
  vimeoSrc: "https://player.vimeo.com/video/1256514947?h=2f2c4a814d&background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0",
  logoVariant: "consulting",
  logoImage: DigitalFabricWhite,
  logoAlt: "DigitalFabric Consulting logo",
  logoWidth: 440,
  heading: "Driving strategy to execution",
  description:
    "A consulting practice delivering enterprise advisory, governance, and end-to-end digital transformation solutions with measurable business outcomes.",
  websiteUrl: "https://www.digitalfabric.in/",
},
  {
    key: "research",
    brandTitle: "RESEARCHFABRIC™",
    brandSubtitle: "",
    brandDescription: "Micro-Market Reports",
    panelBg: "#5ae0bb",
    panelText: "#000000",
    progressColor: "#4cc9ff",
    media: ResearchShow,
    vimeoSrc: "https://player.vimeo.com/video/1256515078?h=eb12ec9dd7&background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0",
    logoVariant: "research",
    logoImage: ResearchFabricLogo,
    logoAlt: "Research Fabric logo",
    logoWidth: 440,
    heading: "Powering enterprise research and transformation",
    description:
      "A structured research-driven framework that enables organizations to assess, design, and implement scalable digital transformation strategies.",
    websiteUrl: "https://researchfabric.com/",
  },
];

const MOBILE_VIDEO_H = "320px";

export default function VideoSection() {
  const [activeKey, setActiveKey] = useState(showcaseBrands[0].key);
  const active = showcaseBrands.find((b) => b.key === activeKey) ?? showcaseBrands[0];

  const handleInstantRedirect = (e: React.MouseEvent, url: string) => {
    e.stopPropagation();
    // Using window.open directly can be faster as it skips some browser link-pre-check logic
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      aria-label="DigitalFabric group showcase"
      className="mx-auto w-full text-black pt-[133px] px-[12px] sm:px-[36px] md:px-[60px] lg:px-[60px]"
      style={{
       background: "#ffffff",
        paddingBottom: "24px", 
      }}
    >

      {/* â• â•  HEADER â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â•  */}
      <div className="mb-[clamp(24px,3vw,42px)] mx-auto w-full max-w-[1200px]">
        <div className="w-full">
          <h2
            className="m-0 mb-6 font-serif leading-[1.02] text-center tracking-[-0.03em] text-[#071B33]  text-[1.8rem] md:text-[clamp(2.5rem,3.5vw,4.5rem)]"
          >
            DIGITALFABRIC® GROUP OF COMPANIES
          </h2>
          <p
            className="m-0 max-w-[120ch] leading-[1.6] text-center hidden md:block"
            style={{ color: "#000", fontSize: "1.5rem" }}
          >
            DIGITALFABRIC® Group comprises of independent entities that drive new-generation digital business transformation,
            AI consulting, and design support. We integrate strategy, technology, and design to enable B2B and B2C businesses
            to achieve pragmatic, innovation-led growth in an increasingly dynamic digital landscape.
          </p>
        </div>
      </div>

      {/* â• â•  FEATURE: left panel + right media â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â•  */}
      {/* On mobile (<lg): stacks vertically â€” info panel on top, video below
          On desktop (lg+): side-by-side 50/50 grid with fixed height */}
      <div
        className="mx-auto max-w-[1400px] rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:grid transition-all duration-700 ease-in-out bg-black/10"
        style={{
          gridTemplateColumns: "1fr 1fr",
        }}
      >

        {/* LEFT â€” info panel */}
        {/* Mobile: auto height to fit content. Desktop: fixed PANEL_HEIGHT. */}
        <div
          className="flex flex-col items-center justify-between text-center transition-all duration-700 ease-in-out overflow-hidden opacity-100 lg:min-h-0 lg:aspect-square"
          style={{
            background: active.panelBg,
            color: active.panelText,
            // Mobile: comfortable padding. Desktop: breathing room.
            padding: "clamp(24px,3.5vw,60px) clamp(16px,1.9vw,26px) clamp(24px,3vw,40px)",
            width: "auto",
            overflowY: 'auto'
          }}
        >
          {/* Logo area â€” fixed height container so all brands align identically */}
          <div className="w-full flex flex-col items-center justify-center bg-transparent" style={{ minHeight: "clamp(80px,12vw,140px)" }}>
            <a
              href={active.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleInstantRedirect(e, active.websiteUrl)}
              className="block hover:opacity-80 transition-none transform hover:scale-[1.01] w-full flex items-center justify-center cursor-pointer"
              aria-label={`Visit ${active.brandTitle} website`}
            >
              <img
                src={active.logoImage ?? BrandLogo}
                alt={active.logoAlt}
                className="mx-auto block object-contain"
                style={{
                  width: `min(${active.logoWidth}px, 95%)`,
                }}
              />
            </a>

            {/* Prosight subtitle pill â€” shown below the logo */}
            {active.logoVariant === "prosight" && active.brandSubtitle ? (
              <span
                className="mt-[10px] inline-block rounded-full px-[14px] py-[4px] text-[0.72rem] font-bold leading-none tracking-wider"
                style={{
                  background: "rgba(255,255,255,0.92)",
                  color: "#3f5d8d",
                  letterSpacing: "0.04em",
                  whiteSpace: "normal",
                  textAlign: "center",
                  maxWidth: "100%",
                  overflow: "visible",
                }}
              >
                {active.brandSubtitle}
              </span>
            ) : null}
          </div>

          {/* Heading */}
          <h3
            className={`mx-auto mb-0 w-full text-center font-serif leading-[1.2] tracking-[-0.02em] ${active.key === 'framework' ? 'text-[1.4rem] md:text-[clamp(1.6rem,2.5vw,2.8rem)]' : 'text-[1.25rem] md:text-[clamp(1.4rem,2vw,2.4rem)]'}`}
            style={{
              maxWidth: active.key === 'framework' ? 420 : 360,
              color: active.panelText,
              wordBreak: "break-word",
              overflowWrap: "break-word",
              whiteSpace: "normal",
            }}
          >
            {active.heading}
          </h3>

          {/* Description */}
          <p
            className={`mx-auto max-w-[420px] text-center font-serif leading-[1.6] ${active.key === 'framework' ? 'text-[1.1rem] md:text-[clamp(1.1rem,1.4vw,1.5rem)]' : 'text-[1rem] md:text-[clamp(1rem,1.2vw,1.3rem)]'}`}
            style={{
              color: active.panelText,
              display: "-webkit-box",
              WebkitLineClamp: 4,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            } as CSSProperties}
          >
            {active.description}
          </p>

          {/* Learn More Action */}
          <div className="w-full flex flex-col items-center">
            <div
              className="w-16 h-[1px] mb-6"
              style={{ backgroundColor: `${active.panelText}44` }}
            />
            <a
              href={active.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleInstantRedirect(e, active.websiteUrl)}
              className="inline-flex items-center justify-center gap-2 group/btn transition-none hover:opacity-80 cursor-pointer"
              style={{ color: active.panelText }}
            >
              <span className="font-serif font-bold text-[0.95rem] tracking-[0.05em] uppercase">Learn More</span>
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current transform transition-transform duration-300 group-hover/btn:translate-x-1.5"
                style={{ fill: active.panelText }}
              >
                <path d="M11.293 4.707a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L16.586 12l-5.293-5.293a1 1 0 010-1.414z" />
              </svg>
            </a>
          </div>
        </div>

        {/* RIGHT — Vimeo video */}
        <div
          key={active.key}
          aria-label={`${active.brandTitle} featured video`}
          className="relative overflow-hidden bg-black lg:aspect-square"
          style={{
            backgroundColor: "#000",
            minHeight: MOBILE_VIDEO_H,
          }}
        >
          {/* Blurred poster background while Vimeo loads */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src={active.media}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover blur-[80px] opacity-50 scale-[1.2]"
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>

          {/* Vimeo background player — all five brands use Vimeo */}
          <iframe
            key={active.vimeoSrc}
            src={active.vimeoSrc}
            title={`${active.brandTitle} video`}
            className="absolute inset-0 z-10 h-full w-full border-0"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      {/* â• â•  PROGRESS LINES (desktop) â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â•  */}
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1400px] mt-10 mb-6 grid grid-cols-5 gap-7 max-[640px]:hidden px-2"
      >
        {showcaseBrands.map((b) => (
          <span
            key={b.key}
            className="h-[6px] rounded-full transition-colors duration-500"
            style={{ background: b.key === activeKey ? b.progressColor : "#d9d9d9" }}
          />
        ))}
      </div>

      {/* â• â•  BRAND TABS (desktop) â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â•  */}
      <div className="video-section-desktop-tabs mx-auto max-w-[1400px] grid grid-cols-5 items-start gap-[26px] max-[640px]:hidden px-2">
        {showcaseBrands.map((b) => (
          <button
            key={b.key}
            type="button"
            onClick={() => setActiveKey(b.key)}
            className="cursor-pointer border-0 bg-transparent p-0 text-center transition-transform duration-200 hover:-translate-y-[2px]"
       style={{ color: b.key === activeKey ? "#004773" : "#191717" }}
          >
            <span
              className="video-section-brand-title block font-serif font-bold leading-[1.2]"
              style={{ fontSize: "clamp(1.05rem,1.6vw,2rem)" }}
            >
              {b.brandTitle}
            </span>

            {b.brandSubtitle && b.logoVariant !== "prosight" ? (
              <span
                className="mt-[4px] block font-serif text-[0.82rem] font-bold leading-[1.1] uppercase tracking-wide opacity-100"
              >
                {b.brandSubtitle}
              </span>
            ) : null}

            <span
              className="mt-[6px] block font-serif text-[0.92rem] leading-[1.3] font-medium"
              style={{ color: "#1a1919" }}
            >
              {b.brandDescription}
            </span>
          </button>
        ))}
      </div>

      {/* â• â•  BRAND TABS (mobile â‰¤640px) â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â•  */}
      <style>{`
        @media only screen and (min-width: 768px) and (max-width: 853px) {
          .video-section-brand-title {
            display: inline-flex;
            align-items: flex-start;
            justify-content: center;
            white-space: nowrap;
            line-height: 1;
            font-size: calc(1.03rem - 1px) !important;
          }
          .video-section-desktop-tabs > button:nth-child(2) .video-section-imagenie-tm {
            transform: translateY(0.06em) !important;
          }
          .video-section-desktop-tabs > button:nth-child(4) .video-section-brand-title {
            white-space: normal;
            display: inline-block;
            max-width: 122px;
            margin: 0 auto;
            line-height: 1.05;
            text-align: center;
            font-size: calc(1.03rem - 1px) !important;
          }
          .video-section-desktop-tabs > button:nth-child(4) .video-section-consulting-top {
            display: inline-flex;
            align-items: flex-start;
            white-space: nowrap;
            line-height: 1;
            font-size: 0.94em;
          }
          .video-section-desktop-tabs > button:nth-child(4) .video-section-consulting-r {
            display: inline-block;
            font-size: 0.66em;
            line-height: 1;
            vertical-align: text-top;
            position: relative;
            top: 0.03em;
            margin-left: 1px;
          }
          .video-section-desktop-tabs > button:nth-child(4) .video-section-consulting-bottom {
            line-height: 1.05;
            font-size: 0.94em;
          }
        }
      `}</style>
      <div className="mx-auto max-w-[1400px] hidden grid-cols-2 gap-[18px] pt-[18px] max-[640px]:grid px-2">
        {showcaseBrands.map((b) => (
          <div key={b.key} className="grid gap-3">
            <span
              className="h-[5px] w-[35%] justify-self-center rounded-full transition-colors duration-500"
              style={{ background: b.key === activeKey ? b.progressColor : "rgba(255,255,255,0.45)" }}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setActiveKey(b.key)}
              className="cursor-pointer border-0 bg-transparent p-0 text-center"
              style={{ color: "#ffffff" }}
            >
              <span className="block font-serif text-[0.92rem] font-bold leading-[1.05]">
                {b.brandTitle}
              </span>
              <span
                className="mt-[6px] block font-serif text-[0.7rem] leading-[1.25]"
                style={{ color: "rgba(243,246,248,0.82)" }}
              >
                {b.brandDescription}
              </span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
