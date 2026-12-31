
import { useEffect, useRef, useState } from "react";
import aiswitchGif from "@/assets/gif/GettyImages.gif";

const AISWITCHFrameworkHero = () => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative flex w-full min-h-[70svh] items-end overflow-hidden bg-[#03091b] sm:min-h-[80svh] lg:min-h-[calc(90svh-88px)] ${
        isInView ? "in-view" : ""
      }`}
    >
      {/* ANIMATED GIF BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden bg-[#03091b]">
        <img
          src={aiswitchGif}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-[1.01] object-cover object-center"
        />
      </div>

      {/* BACKGROUND OVERLAYS */}
      <div className="pointer-events-none absolute inset-0 bg-black/20" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,28,0.1)_0%,rgba(7,13,34,0.3)_60%,rgba(4,8,20,0.45)_100%)]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(5,9,26,0.35)_0%,rgba(7,12,29,0.15)_32%,transparent_62%,transparent_100%)]" />

      {/* CONTENT */}
      <div className="relative z-10 w-full px-[18px] pt-16 pb-12 sm:px-[32px] sm:pt-20 sm:pb-16 md:px-[56px] md:pb-[90px] lg:px-[56px]">

        {/* MAIN HEADING */}
        <h1
          className={`m-0 max-w-[20ch] font-serif text-[clamp(1.75rem,4.5vw,3.125rem)] font-bold leading-none tracking-[-0.05em] text-white [text-shadow:0_14px_34px_rgba(0,0,0,0.12)] will-change-[transform,opacity,filter] transition-all duration-[time:1050ms] ${
            isInView
              ? "translate-y-0 scale-100 blur-0 opacity-100"
              : "translate-y-14 scale-[0.96] blur-[10px] opacity-0"
          } max-[1100px]:text-[clamp(1.75rem,5.5vw,2.8rem)] max-[640px]:max-w-[12ch] max-[640px]:text-[2.2rem] max-[640px]:leading-[1.02]`}
          style={{
            transitionTimingFunction:
              "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          The DIGITALFABRIC
          <sup className="relative top-[0.5em] ml-1 align-top text-[0.9em] font-medium">
            ®
          </sup>

          <br />

          AISWITCH
          <sup className="relative top-[0.6em] ml-0.5 align-top text-[0.68em] font-medium">
            ™
          </sup>
          {" "}Framework
        </h1>
      </div>
    </section>
  );
};

export default AISWITCHFrameworkHero;
