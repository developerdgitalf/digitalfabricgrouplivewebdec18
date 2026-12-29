
import React, { useEffect, useRef, useState } from "react";
import dfVideo from "@/assets/gif/Why_DIGITALFABRIC.gif";

const HeroWhyDigitalFabric: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(Boolean(entry?.isIntersecting));
      },
      {
        threshold: 0,
        rootMargin: "-20% 0px -20% 0px",
      }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[70vh] w-full items-center overflow-hidden bg-[#03091b] text-[#f4f3ef] md:min-h-[calc(100svh-78px)] lg:min-h-[calc(100svh-88px)]"
    >
      {/* ANIMATED GIF BACKGROUND */}
      <img
        src={dfVideo}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* DARK OVERLAY */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[#081229]/60 mix-blend-multiply" />

      {/* GRADIENT OVERLAY */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#030919]/95 via-[#081229]/75 to-transparent" />

      {/* BOTTOM DARK OVERLAY */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#030919]/40 via-transparent to-transparent" />

      {/* CONTENT */}
      <div className="relative z-20 grid w-full grid-cols-1 items-center gap-10 px-[20px] py-12 sm:px-[36px] md:px-[60px] md:py-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-[40px]">

        {/* LEFT CONTENT */}
        <div
          className="max-w-[800px] self-center"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible
              ? "translateY(0)"
              : "translateY(40px)",
            transition:
              "opacity 800ms cubic-bezier(0.22,1,0.36,1), transform 800ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <h1
            className="mb-[24px] flex flex-wrap items-start font-serif text-[clamp(2rem,6vw,3.5rem)] font-bold leading-[1.15]"
            style={{
              fontFamily: "'Abhaya Libre', serif",
            }}
          >
            Why DIGITALFABRIC
            <span className="ml-[4px] mt-[8px] font-serif text-[0.6em] font-normal leading-none md:mt-[12px]">
              ®
            </span>
            ?
          </h1>

          <p className="mt-6 max-w-[700px] font-serif text-[clamp(1.1rem,2vw,1.5rem)] leading-relaxed opacity-90">
            This segment is related to the derived ideology of
            DIGITALFABRIC
            <span className="relative top-[0.1em] inline-block align-top font-serif text-[1.1em] font-normal leading-none">
              ®
            </span>
            {" "}from various technology and business domains to assist
            enterprises in scaling the digital business transformation
            initiative.
          </p>
        </div>

        {/* RIGHT CONTENT - RESERVED */}
        <div className="hidden lg:block" />

      </div>
    </section>
  );
};

export default HeroWhyDigitalFabric;
