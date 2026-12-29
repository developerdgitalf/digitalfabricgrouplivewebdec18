
import heroGif from "@/assets/gif/Blue_Black.gif";

const MarketingSuccessStoriesHero = () => {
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

        <div className="animate-ti-title max-w-[850px]">

          {/* RESOURCE LABEL */}
          <span className="mb-3 block font-serif font-medium uppercase tracking-[0.1em] text-[#e0e5ff] text-[clamp(0.9rem,1.2vw,1.1rem)] sm:mb-4">
            DIGITALFABRIC
            <sup className="align-super ml-0.5 text-[0.75em]">®</sup>
            {" "}RESOURCES
          </span>

          {/* MAIN HEADING */}
          <h1 className="mt-2 m-0 font-serif font-bold text-white text-[clamp(1.75rem,4.5vw,3.125rem)] leading-[1.1] tracking-[-0.03em] max-[640px]:text-[2.2rem]">
            Marketing Success Stories Led By Our GTM And Design Teams
          </h1>

        </div>
      </div>
    </section>
  );
};

export default MarketingSuccessStoriesHero;
