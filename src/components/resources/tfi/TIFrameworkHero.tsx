
import { useEffect, useRef, useState } from "react";
import heroGif from "@/assets/gif/Abstract_Blue.gif";

const TIFrameworkHero = () => {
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
      className="relative flex w-full items-end overflow-hidden bg-[#03091b] text-white min-h-[75svh] sm:min-h-[80svh] lg:min-h-[calc(90svh-88px)]"
    >
      {/* ANIMATED GIF BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden bg-[#03091b]">

        <img
          src={heroGif}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
        />

        {/* DARKNESS OVERLAY */}
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* BLUE GRADIENT OVERLAY */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,18,42,0.30)_0%,rgba(10,18,42,0.40)_52%,rgba(8,14,34,0.58)_100%)] opacity-80" />

      {/* LIGHT / DARK ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0.015)_22%,rgba(5,12,30,0.08)_100%),radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_18%,rgba(255,255,255,0)_38%)]" />

      {/* CONTENT */}
      <div className="relative z-10 grid w-full grid-cols-1 items-end px-[18px] pt-20 pb-16 sm:px-[32px] sm:pb-20 md:px-[56px] md:pb-[96px] lg:grid-cols-[1.06fr_0.94fr] lg:px-[56px] lg:pb-[110px]">

        {/* LEFT CONTENT */}
        <div className="w-full">

          {/* HEADING */}
          <h1
            className={`m-0 max-w-[1100px] font-serif font-bold leading-[1.05] tracking-[-0.045em] text-white will-change-[transform,opacity]
              ${
                isInView
                  ? "animate-ti-title"
                  : "opacity-0 -translate-y-[72px]"
              }
              text-[clamp(1.75rem,4.5vw,3.125rem)]
              max-[1100px]:text-[clamp(1.75rem,5.5vw,2.8rem)]
              max-[640px]:text-[2.2rem]
            `}
          >
            The TI (Technology
            <br />
            Innovation) Framework
          </h1>

          {/* DESCRIPTION */}
          <p
            className={`mt-8 max-w-[980px] font-serif font-light leading-[1.4] text-[#cfd4e6] will-change-[transform,opacity]
              ${
                isInView
                  ? "animate-ti-desc"
                  : "opacity-0 translate-y-[72px]"
              }
              text-[clamp(1rem,1.5vw,1.5rem)]
              max-[1100px]:mt-7
              max-[1100px]:text-[clamp(1.1rem,2.4vw,1.6rem)]
              max-[640px]:mt-5
              max-[640px]:text-lg
            `}
          >
            TI (Technology Innovation) FRAMEWORK simplifies the complexities
            in business transformation initiatives by providing a pragmatic
            process framework &amp; guidance <br className="hidden sm:block" />
            for Digital Strategy.
          </p>
        </div>

        {/* RIGHT CONTENT - RESERVED */}
        <div className="hidden lg:block" />

      </div>
    </section>
  );
};

export default TIFrameworkHero;
