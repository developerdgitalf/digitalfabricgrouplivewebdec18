
import { Link } from "react-router-dom";

import marketingImg from "@/assets/Enterprise Marketing.jpg";
import aismImg from "@/assets/prosight-aism.jpg";
import digitalFabricImg from "@/assets/DIGITALFABRIC.jpg";
import researchImg from "@/assets/research-fabric.jpg";
import featureImg from "@/assets/Marketing that drives real growth.jpg";

// STANDARD ARROW
const Arrow = () => (
  <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#0b527b] text-white flex-shrink-0">
    <svg
      viewBox="0 0 24 24"
      className="h-[12px] w-[12px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  </span>
);

// REUSABLE SHOWCASE CARD
type ShowcaseCardProps = {
  img: string;
  title: string;
  desc: string;
  url: string;
  overlay?: string;
  panel?: string;
};

const ShowcaseCard = ({
  img,
  title,
  desc,
  url,
  overlay = "bg-black/40",
  panel = "bg-white/10 backdrop-blur-md border-white/20",
}: ShowcaseCardProps) => (
  <div
    className="group relative overflow-hidden border border-white/10 transition duration-700 ease-out hover:-translate-y-[10px] hover:scale-[1.012]"
    style={{ height: "clamp(350px,27vw,470px)" }}
  >
    {/* BACKGROUND IMAGE */}
    <img
      src={img}
      alt={title}
      className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.09] group-hover:brightness-[1.02] group-hover:contrast-[1.04] group-hover:saturate-[1.08]"
    />

    {/* IMAGE OVERLAY */}
    <div className={`absolute inset-0 ${overlay}`} />

    {/* CONTENT PANEL */}
    <div
      className={`absolute bottom-4 left-4 right-4 border p-4 ${panel}`}
    >
      <h3 className="text-white text-[clamp(1.1rem,1.5vw,1.5rem)] font-serif">
        {title}
      </h3>

      <p className="text-white/90 text-[clamp(0.9rem,1vw,1.1rem)] mt-2 leading-relaxed line-clamp-3 font-serif">
        {desc}
      </p>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2.5 w-fit bg-white text-[#0b3f60] px-4 py-2 rounded-full text-[11px] font-bold tracking-wide transition-all hover:shadow-lg active:scale-95 hover:no-underline"
      >
        Explore More
        <Arrow />
      </a>
    </div>
  </div>
);

// MAIN GROUP SHOWCASE
const GroupShowcase = () => {
  const businessCards: ShowcaseCardProps[] = [
    
   
    {
      img: digitalFabricImg,
      title: "Digital Fabric Consulting",
      desc: "Building future-ready enterprises through sustainability, resiliency, and agility.",
      url: "https://digitalfabric.in/",
      overlay:
        "bg-[linear-gradient(180deg,rgba(4,15,23,0.02)_0%,rgba(4,15,23,0.08)_34%,rgba(4,15,23,0.7)_100%)] opacity-70",
      panel: "bg-white/10 backdrop-blur-xl border-white/20",
    },

    
    {
      img: researchImg,
      title: "Research Fabric",
      desc: "Bridging technology and business to accelerate enterprise transformation",
      url: "https://researchfabric.com/",
      overlay:
        "bg-[linear-gradient(180deg,rgba(4,15,23,0.02)_0%,rgba(4,15,23,0.08)_34%,rgba(4,15,23,0.7)_100%)] opacity-70",
      panel: "bg-white/10 backdrop-blur-xl border-white/30",
    },

    {
      img: marketingImg,
      title: "Imagenie",
      desc: "Driving enterprise growth through strategy, creativity, and digital impact.",
      url: "https://imagenie.in/",
      overlay: "bg-black/40",
    },
    

     {
      img: aismImg,
      title: "Prosight AISM",
      desc: "Enabling responsible, scalable AI adoption for enterprises.",
      url: "https://prosight-aism.com/",
      overlay: "bg-black/40",
    },
  ];

  return (
    <section className="bg-[#092f47] pt-24 pb-20">
      <div className="w-full px-[20px] sm:px-[36px] md:px-[60px] lg:px-[60px]">

        {/* ROW 1 - FOUR BUSINESS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
          {businessCards.map((item, i) => (
            <ShowcaseCard key={i} {...item} />
          ))}
        </div>

        {/* ROW 2 - TOWARDS ENTERPRISE 3.0 */}
        <div
          className="group relative overflow-hidden border border-white/10 mt-12 transition duration-700 ease-out hover:-translate-y-[6px]"
          style={{ height: "clamp(300px,28vw,440px)" }}
        >
          {/* FEATURE BACKGROUND */}
          <img
            src={featureImg}
            alt="Towards Frontier enterprises 3.0"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
          />

          {/* FEATURE OVERLAY */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,15,23,0.02)_0%,rgba(4,15,23,0.08)_34%,rgba(4,15,23,0.75)_100%)]" />

          {/* FEATURE CONTENT */}
          <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-white/10 backdrop-blur-md border border-white/20 p-5 md:p-8">
            <h3 className="text-white text-[clamp(1.35rem,2vw,1.8rem)] font-serif">
              Towards Frontier enterprises 3.0
            </h3>

            <p className="text-white/90 text-[clamp(0.95rem,1.1vw,1.1rem)] mt-2 leading-relaxed line-clamp-3 font-serif max-w-4xl">
              Frontier Enterprise 3.0 is a pivotal phase in digital transformation, integrating AI, IoT, and cloud computing to reshape businesses.
            </p>

            <Link
              to="/resources/towards-frontier-enterprises-3"
              className="mt-4 inline-flex items-center gap-2.5 w-fit bg-white text-[#0b3f60] px-4 py-2 rounded-full text-[11px] font-bold tracking-wide transition-all hover:shadow-lg active:scale-95 hover:no-underline"
            >
              Explore More
              <Arrow />
            </Link>
          </div>
        </div>

        {/* GROUP DESCRIPTION */}
        <p className="mt-7 text-center text-white/70 text-[clamp(1rem,1.1vw,1.1rem)] font-serif">
          All these companies operate under the DIGITALFABRIC GROUP, unified by a shared vision of enterprise transformation and innovation.
        </p>

      </div>
    </section>
  );
};

export default GroupShowcase;
