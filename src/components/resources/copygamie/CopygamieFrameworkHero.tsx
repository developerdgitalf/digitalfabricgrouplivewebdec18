
import heroGif from "@/assets/gif/Cubes_Shapes.gif";
// import copygamieHero from "@/assets/Copygamie hero 0-843x1536.png";

const CopygamieFrameworkHero = () => {
  return (
    <section className="relative flex w-full min-h-[70svh] items-end overflow-hidden bg-[#03091b] pb-12 sm:min-h-[80svh] sm:pb-16 md:pb-[90px] lg:min-h-[calc(90svh-88px)]">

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
      <div className="relative z-10 grid w-full grid-cols-1 items-center gap-8 px-[18px] py-12 sm:px-[32px] sm:py-16 md:px-[56px] md:py-20 lg:grid-cols-2 lg:gap-12 lg:px-[56px]">

        {/* LEFT CONTENT */}
        <div className="animate-ti-title max-w-[850px]">

          <span className="mb-3 block font-serif text-[clamp(0.9rem,1.2vw,1.1rem)] font-medium uppercase tracking-[0.1em] text-[#e0e5ff] sm:mb-4">
            DIGITALFABRIC
            <sup className="relative top-[0.6em] ml-[-0.2em] align-top text-[1.3em] font-medium">
              ®
            </sup>
            {" "}RESOURCES
          </span>

          {/* MAIN HEADING */}
          <h1 className="m-0 font-serif text-[clamp(1.75rem,4.5vw,3.125rem)] font-bold leading-[1.1] tracking-[-0.03em] text-white max-[640px]:text-[2.2rem]">
            Try The Copygamie Framework For Your Brand!
          </h1>
        </div>

        {/* RIGHT CONTENT - RESERVED */}
        {/* Keep this area available if you restore the Copygamie graphic later. */}
        {/* 
        <div className="relative flex justify-end max-[900px]:justify-center animate-ti-stingary">
          <img
            src={copygamieHero}
            alt="Copygamie Framework Graphic Shapes"
            className="h-auto w-full max-w-[300px] object-contain drop-shadow-2xl max-[640px]:max-w-[240px]"
          />
        </div>
        */}

      </div>
    </section>
  );
};

export default CopygamieFrameworkHero;
