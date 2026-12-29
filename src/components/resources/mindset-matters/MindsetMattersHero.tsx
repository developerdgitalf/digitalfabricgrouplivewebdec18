
import circularPathGif from "@/assets/gif/Circular_Path.gif";

const MindsetMattersHero = () => {
  return (
    <section className="relative flex w-full min-h-[70svh] sm:min-h-[80svh] lg:min-h-[calc(90svh-88px)] items-end overflow-hidden bg-[#03091b] pb-12 sm:pb-16 md:pb-[90px] animate-fade-in-up">

      {/* ANIMATED GIF BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden bg-[#03091b]">
        <img
          src={circularPathGif}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-100"
        />

        {/* DARKNESS OVERLAY */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      </div>

      {/* GRADIENT OVERLAY */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#030919] via-[#081229]/40 to-transparent" />

      {/* CONTENT */}
      <div className="relative z-10 w-full px-[18px] sm:px-[32px] md:px-[56px] lg:px-[56px] pt-16 pb-8 sm:pt-20 md:py-12">

        <div className="animate-ti-title flex max-w-[850px] flex-col justify-center">

          {/* RESOURCE LABEL */}
          <span className="mb-3 block font-serif font-medium uppercase tracking-[0.1em] text-[#e0e5ff] text-[clamp(0.9rem,1.2vw,1.1rem)] sm:mb-4">
            DIGITALFABRIC
            <sup className="relative top-[0.6em] ml-0.5 align-top text-[1.3em] font-medium">
              ®
            </sup>
            {" "}RESOURCES
          </span>

          {/* MAIN HEADING */}
          <h1 className="m-0 font-serif font-bold leading-[1.1] tracking-[-0.03em] text-white text-[clamp(1.75rem,4.5vw,3.125rem)] max-[640px]:text-[2.2rem]">
            MINDSETMATTERS
            <sup className="relative top-[0.7em] ml-0.5 align-top text-[0.55em] font-medium">
              ™
            </sup>
            :
            <br />
            Original Thought Leadership
            <br className="hidden sm:block" />
            {" "}Charts &amp; Visuals
          </h1>

        </div>
      </div>
    </section>
  );
};

export default MindsetMattersHero;
