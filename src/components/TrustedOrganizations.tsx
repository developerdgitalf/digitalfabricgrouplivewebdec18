const partners = [
  {
    name: "NASSCOM",
    logo: "/images/Clients/nasscom_logo.webp",
    category: "RESEARCH PARTNER",
    alt: "NASSCOM logo",
  },
  {
    name: "HYSEA",
    logo: "/images/Clients/hysea_logo.jpg",
    category: "KNOWLEDGE PARTNER",
    alt: "HYSEA logo",
  },
  {
    name: "T-Hub",
    logo: "/images/Clients/T-Hub_Logo.png",
    category: "ECOSYSTEM & VALUE PARTNER",
    alt: "T-Hub logo",
  },
  {
    name: "Forbes Technology Council",
    logo: "/images/Clients/logo_forbes.png",
    category: "ASSOCIATION & CONTRIBUTION",
    alt: "Forbes Technology Council logo",
  },
];


const TrustedOrganizations = () => {
  return (
    <section className="w-full bg-white py-[clamp(4rem,7vw,7rem)]">

      <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-16">

        {/* SECTION HEADING */}
        <div className="mb-[clamp(3rem,6vw,6rem)] text-center">

          <h2 className="font-sans text-[clamp(2rem,3.2vw,3.5rem)] font-bold leading-tight tracking-[-0.035em] text-[#071329]">
            Trusted by Leading Organizations
          </h2>

          <p className="mx-auto mt-5 max-w-[1100px] font-sans text-[clamp(1rem,1.5vw,1.6rem)] leading-relaxed text-[#777777]">
            We partner with forward-thinking businesses and industry
            leaders across sectors.
          </p>

        </div>

        {/* FOUR PARTNER LOGOS */}
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">

          {partners.map((partner, index) => (

            <div
              key={partner.name}
              className={`
                flex min-w-0 flex-col items-center justify-between
                px-5 py-5 text-center
                lg:px-7 lg:py-3
                ${
                  index !== 0
                    ? "lg:border-l lg:border-[#d7d7d7]"
                    : ""
                }
              `}
            >

              {/* LOGO */}
              <div className="flex h-[130px] w-full items-center justify-center sm:h-[150px] lg:h-[170px]">

                <img
                  src={partner.logo}
                  alt={partner.alt}
                  loading="lazy"
                  className="block max-h-[125px] max-w-[85%] object-contain transition-transform duration-300 hover:scale-105 sm:max-h-[140px] lg:max-h-[150px]"
                />

              </div>

              {/* PARTNER CATEGORY */}
              <p className="mt-5 font-sans text-[clamp(0.85rem,1vw,1.05rem)] font-bold uppercase tracking-[0.12em] text-[#17465b]">
                {partner.category}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default TrustedOrganizations;