import Navbar2 from "./Navbar2";
import heroBackground from "../assets/images/digitalfabric-hero-bg.png";

export default function NewHero() {
  return (
    <section
      id="home-hero"
      aria-label="DigitalFabric Group hero"
      className="relative isolate flex w-full flex-col overflow-hidden bg-[#03091b] text-white min-h-[calc(100svh-255px)] sm:min-h-[calc(100svh-205px)] lg:min-h-[calc(100svh-165px)]"
    >
      {/* Full-bleed hero background. The hero remains in normal document flow. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />

      {/* Contrast overlay only. No bottom fade, shadow, or scroll animation. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(2,7,25,0.78)_0%,rgba(2,7,25,0.48)_47%,rgba(2,7,25,0.12)_100%)]"
      />

      <div className="relative z-30 w-full shrink-0">
        <Navbar2 />
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-[2200px] flex-1 items-center px-[clamp(1.25rem,5vw,7rem)] py-[clamp(1.25rem,3vh,3.5rem)]">
        <div className="w-full max-w-[1500px]">
          <p className="mb-[clamp(0.8rem,1.8vw,2rem)] inline-flex items-center gap-3 text-[clamp(0.65rem,0.8vw,0.95rem)] font-semibold uppercase tracking-[0.24em] text-[#83ddf5]">
            <span className="h-px w-[clamp(2rem,3vw,3.5rem)] shrink-0 bg-[#55c9ed]" />
            DIGITALFABRIC® GROUP OF COMPANIES
          </p>

          <h1 className="max-w-[1500px] font-serif text-[clamp(3rem,min(5.2vw,8.6vh),9rem)] font-normal leading-[0.96] tracking-[-0.055em] text-white">
            <span className="block">Frontier strategy,</span>
            <em className="mt-[0.04em] block font-normal leading-[0.96] text-[#83ddf5]">
              AI Engineering and 
            
              {" "}Tech Creatives.
            </em>
          </h1>

          <p className="mt-[clamp(1rem,2vh,2rem)] max-w-[780px] font-serif text-[clamp(0.95rem,1.05vw,1.4rem)] leading-[1.65] text-white/90">
            We help companies find new markets, put AI to work and design
            experiences that customers remember.
          </p>

          <div className="mt-[clamp(1.1rem,2.2vh,2.25rem)] flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-[clamp(1.5rem,2.2vw,2.75rem)]">
            <a
              href="/why-digital-fabric"
              className="inline-flex min-h-[clamp(46px,3.2vw,62px)] items-center justify-center rounded-full bg-white px-[clamp(1.5rem,2.1vw,2.5rem)] py-3 font-serif text-[clamp(0.9rem,0.9vw,1.1rem)] font-semibold text-[#071329] transition-colors duration-200 hover:bg-[#83ddf5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83ddf5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#03091b]"
            >
              Explore the group
              <span aria-hidden="true" className="ml-3 text-lg">→</span>
            </a>

            <a
              href="/resources/ti-framework"
              className="group inline-flex min-h-12 items-center gap-3 font-serif text-[clamp(0.9rem,0.9vw,1.1rem)] font-semibold text-white transition-colors duration-200 hover:text-[#83ddf5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83ddf5]"
            >
              <span className="flex h-[clamp(44px,3vw,58px)] w-[clamp(44px,3vw,58px)] shrink-0 items-center justify-center rounded-full border border-white/65 text-sm transition-colors group-hover:border-[#83ddf5]">
                <span aria-hidden="true" className="translate-x-[1px]">▶</span>
              </span>
              Watch the TI Framework
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
