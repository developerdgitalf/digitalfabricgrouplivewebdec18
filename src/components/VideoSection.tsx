import { useEffect, useRef, useState, type CSSProperties } from "react";
import Player from "@vimeo/player";

// COMPANY VIDEO POSTER IMAGES (PNG)
import DigitalFabricPoster from "@/assets/videos/DF-video-img.png";
import ImageniePoster from "@/assets/videos/Imagenie_video-img.png";
import ProsightPoster from "@/assets/videos/Prosight_video-img.png";
import ConsultingPoster from "@/assets/videos/DIGITALFABRIC_CONSULTING-img.png";
import ResearchPoster from "@/assets/videos/Researchfabric-img.png";

// COMPANY LOGOS
import DigitalFabricLogo from "@/assets/Digital_Fabric_logo-removebg.png";
import ImagenieLogo from "@/assets/Imageine logo.png";
import ProsightLogo from "@/assets/Prosight Logo.png";
import DigitalFabricWhite from "@/assets/Digital fabric white.png";
import ResearchFabricLogo from "@/assets/ResearchFabric logo 3.png";
import BrandLogo from "@/assets/logo.png";
import heroBackground from "../assets/images/digitalfabric-hero-bg.png";

// Vimeo embed URLs. Only the selected player is mounted.
const showcaseBrands = [
  {
    key: "framework",
    brandTitle: "DIGITALFABRIC®",
    brandSubtitle: "THE TI FRAMEWORK",
    brandDescription: "Enterprise Transformation Framework",
    panelBg: "#090D35",
    panelText: "#f7f6f2",
    activeColor: "#004773",
    progressColor: "#4cc9ff",
    media: DigitalFabricPoster,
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
    activeColor: "#A96700",
    progressColor: "#A96700",
    media: ImageniePoster,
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
    brandSubtitle: "AI ENGINEERING CAPABILITIES STUDY",
    brandDescription: "AI Capability Insights",
    panelBg: "#4ec9f3",
    panelText: "#000000",
    activeColor: "#0783A8",
    progressColor: "#0783A8",
    media: ProsightPoster,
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
    activeColor: "#092F47",
    progressColor: "#092F47",
    media: ConsultingPoster,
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
    activeColor: "#087C64",
    progressColor: "#087C64",
    media: ResearchPoster,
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
] as const;

const MOBILE_VIDEO_H = "320px";

export default function VideoSection() {
  const [activeKey, setActiveKey] = useState<string>(showcaseBrands[0].key);
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [playingVideoKey, setPlayingVideoKey] = useState<string | null>(null);
  const [videoErrorKey, setVideoErrorKey] = useState<string | null>(null);
  const [shouldLoadPlayer, setShouldLoadPlayer] = useState(false);
  const [isPlayerVisible, setIsPlayerVisible] = useState(false);

  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const playerRef = useRef<Player | null>(null);
  const isPlayerVisibleRef = useRef(false);

  const active =
    showcaseBrands.find((brand) => brand.key === activeKey) ?? showcaseBrands[0];

  // Reset the poster and player error whenever a different company is selected.
  useEffect(() => {
    setPlayingVideoKey(null);
    setVideoErrorKey(null);
  }, [activeKey]);

  // Preconnect to Vimeo so the browser can establish connections before the iframe loads.
  useEffect(() => {
    const origins = [
      "https://player.vimeo.com",
      "https://i.vimeocdn.com",
      "https://f.vimeocdn.com",
    ];

    origins.forEach((origin) => {
      const existing = document.head.querySelector(
        `link[rel="preconnect"][href="${origin}"]`
      );

      if (existing) return;

      const link = document.createElement("link");
      link.rel = "preconnect";
      link.href = origin;
      link.crossOrigin = "anonymous";
      document.head.appendChild(link);
    });
  }, []);

  // Mount the selected Vimeo player shortly before the showcase enters the viewport.
  // The other four Vimeo players are not created or downloaded at the same time.
  useEffect(() => {
    const element = videoContainerRef.current;
    if (!element || shouldLoadPlayer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoadPlayer(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px", threshold: 0.01 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [shouldLoadPlayer]);

  // Track visibility so Vimeo playback pauses when the visitor scrolls away.
  useEffect(() => {
    const element = videoContainerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        isPlayerVisibleRef.current = visible;
        setIsPlayerVisible(visible);
      },
      { threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Create one Vimeo Player for the selected company and dispose of its listeners
  // when the visitor selects another company.
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!shouldLoadPlayer || !iframe) return;

    const player = new Player(iframe);
    playerRef.current = player;

    const handlePlaying = () => {
      setPlayingVideoKey(active.key);
      setVideoErrorKey(null);
    };

    const handleError = (error: unknown) => {
      setPlayingVideoKey(null);
      setVideoErrorKey(active.key);
      console.error(`Vimeo playback failed for ${active.brandTitle}:`, error);
    };

    player.on("playing", handlePlaying);
    player.on("error", handleError);

    player.ready()
      .then(async () => {
        if (isPlayerVisibleRef.current) {
          await player.play();
        } else {
          await player.pause();
        }
      })
      .catch(handleError);

    return () => {
      player.off("playing", handlePlaying);
      player.off("error", handleError);

      // Stop the old player when switching companies or unmounting this component.
      void player.pause().catch(() => undefined);

      if (playerRef.current === player) {
        playerRef.current = null;
      }
    };
  }, [activeKey, active.key, active.brandTitle, shouldLoadPlayer]);

  // Resume/pause the current player as its showcase moves into or out of view.
  useEffect(() => {
    const player = playerRef.current;
    if (!player || !shouldLoadPlayer) return;

    if (isPlayerVisible) {
      player.play().catch((error: unknown) => {
        // The browser or Vimeo may block autoplay; the poster remains clickable.
        console.info(`Autoplay was not started for ${active.brandTitle}.`, error);
      });
    } else {
      player.pause().catch(() => undefined);
    }
  }, [isPlayerVisible, activeKey, active.brandTitle, shouldLoadPlayer]);

  // Switch the shared company selector from navy to white on normal page scroll.
  useEffect(() => {
    const updateTheme = () => setIsLightTheme(window.scrollY > 32);

    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    return () => window.removeEventListener("scroll", updateTheme);
  }, []);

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

  const handlePosterClick = async () => {
    setVideoErrorKey(null);

    // If the visitor clicks before the viewport observer mounts the iframe,
    // mount it now and allow the player-ready handler to start playback.
    if (!shouldLoadPlayer) {
      isPlayerVisibleRef.current = true;
      setIsPlayerVisible(true);
      setShouldLoadPlayer(true);
      return;
    }

    const player = playerRef.current;
    if (!player) {
      isPlayerVisibleRef.current = true;
      setIsPlayerVisible(true);
      return;
    }

    try {
      await player.play();
    } catch (error) {
      console.error(`Unable to start ${active.brandTitle} Vimeo video.`, error);
      setVideoErrorKey(active.key);
    }
  };

  return (
    <section
      aria-label="DigitalFabric company selector and showcase"
      className="w-full"
    >
      {/* Keep the existing viewport-responsive showcase dimensions. */}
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

      {/* Five company selectors */}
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
            style={{ color: isLightTheme ? "#092f47" : "rgba(255,255,255,0.88)" }}
          >
            Our companies and platforms
          </p>

          <div className="grid w-full grid-cols-2 items-start gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {showcaseBrands.map((brand, index) => {
              const isActive = brand.key === activeKey;
              const activeTextColor = isLightTheme ? brand.activeColor : "#83ddf5";
              const activeProgressColor = isLightTheme ? brand.activeColor : "#4cc9ff";

              return (
                <button
                  key={brand.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveKey(brand.key)}
                  className={`group flex h-full min-w-0 flex-col items-center justify-start border-0 bg-transparent p-0 text-center ${
                    index > 0 ? "lg:border-l lg:border-current/25 lg:pl-4" : ""
                  }`}
                  style={{ color: isActive ? activeTextColor : tabTheme.inactiveColor }}
                >
                  <span
                    aria-hidden="true"
                    className="mb-3 block h-[5px] w-full shrink-0 rounded-full"
                    style={{
                      backgroundColor: isActive
                        ? activeProgressColor
                        : tabTheme.inactiveProgress,
                    }}
                  />

                  <span className="flex h-[2.5em] w-full items-start justify-center break-words font-serif text-[clamp(1.12rem,1.05vw,1.35rem)] font-bold leading-[1.18] tracking-normal">
                    {brand.brandTitle}
                  </span>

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

      {/* White company showcase */}
      <div className="w-full bg-white px-[12px] pb-6 pt-[clamp(12px,2vw,12px)] text-black sm:px-[36px] md:px-[60px] lg:px-[60px]">
        <div
          className="video-showcase-viewport mx-auto flex w-full max-w-[1800px] flex-col overflow-hidden rounded-2xl bg-black/10 lg:grid"
          style={{ gridTemplateColumns: "1fr 1fr" }}
        >
          {/* Left information panel */}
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
                  style={{ background: "rgba(255,255,255,0.92)", color: "#3f5d8d" }}
                >
                  {active.brandSubtitle}
                </span>
              ) : null}
            </div>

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

            <div className="flex w-full flex-col items-center">
              <div className="mb-6 h-px w-16" style={{ backgroundColor: `${active.panelText}44` }} />
              <a
                href={active.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex cursor-pointer items-center justify-center gap-2"
                style={{ color: active.panelText }}
              >
                <span className="font-serif text-[0.95rem] font-bold uppercase">Learn More</span>
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current transition-transform duration-300 group-hover/btn:translate-x-1.5"
                  aria-hidden="true"
                >
                  <path d="M11.293 4.707a1 1 0 011.414 0l6 6a1 1 0 010 1.414L12.414 17.4A1 1 0 0111 16l5.586-5.293L11.293 5.414a1 1 0 010-1.414z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right-side Vimeo player. Only the active company's iframe is mounted. */}
          <div
            ref={videoContainerRef}
            aria-label={`${active.brandTitle} featured video`}
            className="video-showcase-media relative overflow-hidden bg-black"
            style={{ backgroundColor: "#000", minHeight: MOBILE_VIDEO_H }}
          >
            {shouldLoadPlayer ? (
              <iframe
                key={active.key}
                ref={iframeRef}
                src={active.vimeoSrc}
                title={`${active.brandTitle} video`}
                className={`absolute inset-0 z-10 h-full w-full border-0 transition-opacity duration-300 ${
                  playingVideoKey === active.key ? "opacity-100" : "opacity-0"
                }`}
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                loading="eager"
                allowFullScreen
              />
            ) : null}

            {playingVideoKey !== active.key ? (
              <button
                type="button"
                aria-label={`Play ${active.brandTitle} video`}
                className="absolute inset-0 z-20 cursor-pointer border-0 bg-black p-0"
                onClick={handlePosterClick}
              >
                <img
                  src={active.media}
                  alt={`${active.brandTitle} video preview`}
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {videoErrorKey === active.key ? (
                  <span className="absolute bottom-4 left-4 right-4 rounded bg-black/75 px-3 py-2 text-center text-sm text-white">
                    Video could not be loaded. Press play to retry.
                  </span>
                ) : null}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
