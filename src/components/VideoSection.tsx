import { useEffect, useState, type CSSProperties } from "react";

// COMPANY VIDEO POSTER IMAGES (PNG)
import DigitalFabricPoster from "@/assets/videos/DF-video-img.png";
import ImageniePoster from "@/assets/videos/Imagenie_video-img.png";
import ProsightPoster from "@/assets/videos/Prosight_video-img.png";
import ConsultingPoster from "@/assets/videos/DIGITALFABRIC_CONSULTING-img.png";
import ResearchPoster from "@/assets/videos/Researchfabric-img.png";

// COMPANY VIDEOS HOSTED ON media.digitalfabric.group

import DigitalFabricLogo from "@/assets/Digital_Fabric_logo-removebg.png";
import ImagenieLogo from "@/assets/Imageine logo.png";
import ProsightLogo from "@/assets/Prosight Logo.png";
import DigitalFabricWhite from "@/assets/Digital fabric white.png";
import ResearchFabricLogo from "@/assets/ResearchFabric logo 3.png";
import BrandLogo from "@/assets/logo.png";
import heroBackground from "../assets/images/digitalfabric-hero-bg.png";

const showcaseBrands = [
  {
    key: "framework",
    brandTitle: "DIGITALFABRIC®",
    brandSubtitle: "THE TI FRAMEWORK",
    brandDescription: "Enterprise Transformation Framework",
    panelBg: "#090D35",
    panelText: "#f7f6f2",
    activeColor: "#004773",
    media: DigitalFabricPoster,
    videoSrc: "https://media.digitalfabric.group/DF_video_faststart.mp4",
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
    activeColor: "#A96700",
    media: ImageniePoster,
    videoSrc: "https://media.digitalfabric.group/Imagenie_video.mp4",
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
    brandSubtitle: "AI ENGINEERING CAPABILITIES STUDY",
    brandDescription: "AI Capability Insights",
    panelBg: "#4ec9f3",
    panelText: "#000000",
    activeColor: "#0783A8",
    media: ProsightPoster,
    videoSrc: "https://media.digitalfabric.group/Prosight_video.mp4",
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
    brandSubtitle: "Strategic Transformation Consulting",
    brandDescription: "",
    panelBg: "#092f47",
    panelText: "#ffffff",
    activeColor: "#092F47",
    media: ConsultingPoster,
    videoSrc: "https://media.digitalfabric.group/DIGITALFABRIC_CONSULTING.mp4",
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
    brandSubtitle: "Micro-Market Reports",
    brandDescription: "",
    panelBg: "#5ae0bb",
    panelText: "#000000",
    activeColor: "#087C64",
    media: ResearchPoster,
    videoSrc: "https://media.digitalfabric.group/Researchfabric.mp4",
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
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [playingVideoKey, setPlayingVideoKey] = useState<string | null>(null);
  // Show the poster again immediately whenever a different company is selected.
  useEffect(() => {
    setPlayingVideoKey(null);
  }, [activeKey]);

  // Switch the shared company selector from its navy appearance to white on scroll.
  useEffect(() => {
    const updateTheme = () => {
      setIsLightTheme(window.scrollY > 32);
    };

    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    return () => window.removeEventListener("scroll", updateTheme);
  }, []);

  const active =
    showcaseBrands.find((brand) => brand.key === activeKey) ?? showcaseBrands[0];

  const tabTheme = isLightTheme
    ? {
        backgroundColor: "#ffffff",
        backgroundImage: "none",
        inactiveColor: "#191919",
        descriptionColor: "#343434",
        inactiveProgress: "#d9d9d9",
      }
    : {
        backgroundColor: "#03091b",
        backgroundImage: `linear-gradient(90deg, rgba(2,7,25,0.76) 0%, rgba(2,7,25,0.48) 55%, rgba(2,7,25,0.34) 100%), url(${heroBackground})`,
        inactiveColor: "#ffffff",
        descriptionColor: "rgba(255,255,255,0.86)",
        inactiveProgress: "rgba(255,255,255,0.36)",
      };

  return (
    <section
      aria-label="DigitalFabric company selector and showcase"
      className="w-full"
    >
      {/* Size the desktop showcase to the available viewport height.
          The selector row remains above it; mobile keeps natural content height. */}
      <style>{`
        @media (min-width: 1024px) {
          .video-showcase-viewport {
            width: min(100%, 1800px, calc(200svh - 440px));
            height: max(360px, min(900px, calc(100svh - 220px), calc(50vw - 60px)));
          }

          .video-showcase-viewport .video-showcase-panel,
          .video-showcase-viewport .video-showcase-media {
            height: 100%;
            min-height: 0;
            aspect-ratio: auto;
          }
        }
      `}</style>
      {/* One shared set of five company options. */}
      <div
        className="relative w-full min-h-[255px] sm:min-h-[205px] lg:min-h-[165px]"
        style={{
          backgroundColor: tabTheme.backgroundColor,
          backgroundImage: tabTheme.backgroundImage,
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
        }}
      >
        <div className="mx-auto flex min-h-[inherit] w-full max-w-[2200px] flex-col justify-center px-[clamp(1.25rem,5vw,7rem)] py-5 sm:py-6">
          <p
            className="mb-4 text-[clamp(0.62rem,0.72vw,0.82rem)] font-semibold uppercase tracking-normal"
            style={{
              color: isLightTheme ? "#092f47" : "rgba(255,255,255,0.88)",
            }}
          >
            Our companies and platforms
          </p>

          {/* Five columns share the same progress, title, subtitle and description baselines. */}
          <div className="grid w-full grid-cols-2 items-start gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {showcaseBrands.map((brand, index) => {
              const isActive = brand.key === activeKey;
              const activeTextColor = isLightTheme ? brand.activeColor : "#83ddf5";
              const activeProgressColor = isLightTheme
                ? brand.activeColor
                : "#4cc9ff";

              return (
                <button
                  key={brand.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveKey(brand.key)}
                  className={`group flex h-full min-w-0 flex-col items-center justify-start border-0 bg-transparent p-0 text-center ${
                    index > 0 ? "lg:border-l lg:border-current/25 lg:pl-4" : ""
                  }`}
                  style={{
                    color: isActive ? activeTextColor : tabTheme.inactiveColor,
                  }}
                >
                  {/* Progress bars align at the top of every column. */}
                  <span
                    aria-hidden="true"
                    className="mb-3 block h-[5px] w-full shrink-0 rounded-full"
                    style={{
                      backgroundColor: isActive
                        ? activeProgressColor
                        : tabTheme.inactiveProgress,
                    }}
                  />

                  {/* Fixed title height keeps all subtitles aligned, including wrapped titles. */}
                  <span className="flex h-[2.5em] w-full items-start justify-center break-words font-serif text-[clamp(1.12rem,1.05vw,1.35rem)] font-bold leading-[1.18] tracking-normal">
                    {brand.brandTitle}
                  </span>

                  {/* Reserve a subtitle line even when a company has no subtitle. */}
                  <span className="flex min-h-[2.4em] w-full items-start justify-center font-serif text-[clamp(0.85rem,0.8vw,0.95rem)] font-bold uppercase leading-[1.2] tracking-normal">
                    {brand.brandSubtitle || "\u00A0"}
                  </span>

                  <span
                    className="mt-1.5 flex h-[2.6em] w-full items-start justify-center font-serif text-[clamp(0.7rem,0.85vw,1.05rem)] font-medium leading-[1.3] tracking-normal"
                    style={{
                      color:
                        isActive && isLightTheme
                          ? brand.activeColor
                          : tabTheme.descriptionColor,
                    }}
                  >
                    {brand.brandDescription}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* White showcase area. No top gradient, shadow, or reveal animation. */}
      <div className="w-full bg-white px-[12px] pb-6 pt-[clamp(12px,2vw,12px)] text-black sm:px-[36px] md:px-[60px] lg:px-[60px]">
        <div
          className="video-showcase-viewport mx-auto flex w-full max-w-[1800px] flex-col overflow-hidden rounded-2xl bg-black/10 lg:grid"
          style={{ gridTemplateColumns: "1fr 1fr" }}
        >
          {/* LEFT INFORMATION PANEL */}
          <div
            className="video-showcase-panel flex flex-col items-center justify-between overflow-hidden text-center lg:min-h-0"
            style={{
              background: active.panelBg,
              color: active.panelText,
              padding:
                "clamp(24px,3.5vw,60px) clamp(16px,1.9vw,26px) clamp(24px,3vw,40px)",
              width: "auto",
            }}
          >
            {/* COMPANY LOGO */}
            <div
              className="flex w-full flex-col items-center justify-center bg-transparent"
              style={{ minHeight: "clamp(80px,12vw,140px)" }}
            >
              <a
                href={active.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full cursor-pointer items-center justify-center"
                aria-label={`Visit ${active.brandTitle} website`}
              >
                <img
                  src={active.logoImage ?? BrandLogo}
                  alt={active.logoAlt}
                  className="mx-auto block object-contain"
                  style={{ width: `min(${active.logoWidth}px, 95%)` }}
                />
              </a>

              {active.logoVariant === "prosight" && active.brandSubtitle ? (
                <span
                  className="mt-[10px] inline-block max-w-full rounded-full px-[14px] py-[4px] text-center text-[0.72rem] font-bold leading-tight tracking-normal"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    color: "#3f5d8d",
                  }}
                >
                  {active.brandSubtitle}
                </span>
              ) : null}
            </div>

            {/* HEADING */}
            <h3
              className={`mx-auto mb-0 w-full text-center font-serif leading-[1.2] ${
                active.key === "framework"
                  ? "text-[1.4rem] md:text-[clamp(1.6rem,2.5vw,2.8rem)]"
                  : "text-[1.25rem] md:text-[clamp(1.4rem,2vw,2.4rem)]"
              }`}
              style={{
                maxWidth: active.key === "framework" ? 420 : 360,
                color: active.panelText,
                overflowWrap: "break-word",
              }}
            >
              {active.heading}
            </h3>

            {/* DESCRIPTION */}
            <p
              className={`mx-auto max-w-[420px] text-center font-serif leading-[1.6] ${
                active.key === "framework"
                  ? "text-[1.1rem] md:text-[clamp(1.1rem,1.4vw,1.5rem)]"
                  : "text-[1rem] md:text-[clamp(1rem,1.2vw,1.3rem)]"
              }`}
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

            {/* LEARN MORE */}
            <div className="flex w-full flex-col items-center">
              <div
                className="mb-6 h-px w-16"
                style={{ backgroundColor: `${active.panelText}44` }}
              />
              <a
                href={active.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex cursor-pointer items-center justify-center gap-2"
                style={{ color: active.panelText }}
              >
                <span className="font-serif text-[0.95rem] font-bold uppercase">
                  Learn More
                </span>
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current transition-transform duration-300 group-hover/btn:translate-x-1.5"
                  aria-hidden="true"
                >
                  <path d="M11.293 4.707a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L16.586 12l-5.293-5.293a1 1 0 010-1.414z" />
                </svg>
              </a>
            </div>
          </div>

          {/* RIGHT MP4 VIDEO — STREAMED FROM media.digitalfabric.group */}
          <div
            key={active.key}
            aria-label={`${active.brandTitle} featured video`}
            className="video-showcase-media relative overflow-hidden bg-black"
            style={{ backgroundColor: "#000", minHeight: MOBILE_VIDEO_H }}
          >
            {/*
              The selected local MP4 loads behind its PNG poster.
              The poster is removed only after the browser confirms playback.
            */}
            <video
              key={active.key}
              src={active.videoSrc}
              poster={active.media}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="absolute inset-0 z-10 h-full w-full object-cover"
              onPlaying={() => setPlayingVideoKey(active.key)}
              onError={(event) => {
                const mediaError = event.currentTarget.error;
                console.error(
                  `Unable to play ${active.brandTitle}: ${active.videoSrc}`,
                  mediaError?.code,
                  mediaError?.message
                );
                setPlayingVideoKey(null);
              }}
            />

            {playingVideoKey !== active.key ? (
              <button
                type="button"
                aria-label={`Play ${active.brandTitle} video`}
                className="absolute inset-0 z-20 cursor-pointer border-0 bg-black p-0"
                onClick={(event) => {
                  const video = event.currentTarget.parentElement?.querySelector("video");
                  if (!video) return;
                  // Reload first if the earlier request failed.
                  if (video.error) video.load();
                  video.play().catch((error) => console.error("Video play failed", error));
                }}
              >
                <img
                  src={active.media}
                  alt={`${active.brandTitle} video preview`}
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-black/10" />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl text-white"
                >
                  ▶
                </span>
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
