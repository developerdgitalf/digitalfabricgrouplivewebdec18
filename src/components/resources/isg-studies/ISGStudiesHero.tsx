
import heroGif from "@/assets/gif/Abstract_Background.gif";

const ISGStudiesHero = () => {
  return (
    <section className="relative flex w-full min-h-[70svh] sm:min-h-[80svh] lg:min-h-[calc(90svh-88px)] items-end overflow-hidden bg-[#03091b] pb-12 sm:pb-16 md:pb-[90px]">

      {/* ANIMATED GIF BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden bg-[#03091b]">
        <img
          src={heroGif}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      </div>

      {/* GRADIENT OVERLAY */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#030919] via-[#081229]/80 to-transparent" />

      {/* CONTENT */}
      <div className="relative z-10 w-full px-[18px] sm:px-[32px] md:px-[56px] lg:px-[56px] py-12 sm:py-16 md:py-20">
        <div className="animate-ti-title flex max-w-[850px] flex-col justify-center">

          {/* MAIN HEADING */}
          <h1 className="m-0 mt-4 font-serif font-bold text-white text-[clamp(1.75rem,4.5vw,3.125rem)] leading-[1.1] tracking-[-0.03em] max-[640px]:text-[2.2rem]">
            ISG Studies &amp; Brochures
          </h1>

        </div>
      </div>
    </section>
  );
};

export default ISGStudiesHero;
