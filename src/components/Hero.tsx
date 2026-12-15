
import marketingImg from "@/assets/Enterprise Marketing.jpg";
import aismImg from "@/assets/prosight-aism.jpg";

// STANDARD ARROW
const StandardArrow = () => (
  <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#0b527b] text-white flex-shrink-0">
    <svg
      viewBox="0 0 24 24"
      className="h-[12px] w-[12px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  </span>
);

const Hero = () => {
  const businessCards = [
    {
      img: marketingImg,
      title: "Enterprise Marketing",
      desc: "Driving enterprise growth through strategy, creativity, and digital impact.",
      url: "https://imagenie.in/",
    },
    {
      img: aismImg,
      title: "Prosight AISM",
      desc: "Enabling responsible, scalable AI adoption for enterprises.",
      url: "https://prosight-aism.com/",
    },
  ];

  return (
    <section className="bg-[#092f47] pt-24 pb-0">

      <div className="w-full px-[20px] sm:px-[36px] md:px-[60px] lg:px-[60px]">

        {/* BUSINESS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">

          {businessCards.map((item, i) => (
            <div
              key={i}
              className="group relative overflow-hidden border border-white/10 transition duration-700 ease-out hover:-translate-y-[10px] hover:scale-[1.012]"
              style={{ minHeight: "clamp(350px,27vw,470px)" }}
            >

              {/* BACKGROUND IMAGE */}
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.09] group-hover:brightness-[1.02] group-hover:contrast-[1.04] group-hover:saturate-[1.08]"
              />

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-black/40" />

              {/* CONTENT */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 p-4">

                <h3 className="text-white text-[clamp(1.2rem,1.8vw,1.5rem)] font-serif">
                  {item.title}
                </h3>

                <p className="text-white/90 text-[clamp(0.95rem,1.1vw,1.1rem)] mt-2 leading-relaxed line-clamp-3 font-serif">
                  {item.desc}
                </p>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2.5 w-fit bg-white text-[#0b3f60] px-4 py-2 rounded-full text-[11px] font-bold tracking-wide transition-all hover:shadow-lg active:scale-95 hover:no-underline"
                >
                  Explore More
                  <StandardArrow />
                </a>

              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Hero;
