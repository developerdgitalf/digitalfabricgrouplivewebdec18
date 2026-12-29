
import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import digitalFabricLogo from "../assets/images/logo-white.png";

const mobileResourceLinks = [
  { label: "TI Framework", path: "/resources/ti-framework" },
  { label: "AISWITCH™ Framework", path: "/resources/aiswitch-framework" },
  { label: "Copygamie Framework", path: "/copygamie-framework-free-use" },
  { label: "Success Stories", path: "/marketing-success-stories" },
  {
    label: "Towards Frontier Enterprises 3.0",
    path: "/resources/towards-frontier-enterprises-3",
  },
];

const resourceColumns = [
  {
    title: "CONSULTING RESOURCES",
    links: [
      { label: "TI Framework", path: "/resources/ti-framework" },
    ],
  },
  {
    title: "AI RESOURCES",
    links: [
      {
        label: "AISWITCH™ Framework",
        path: "/resources/aiswitch-framework",
      },
    ],
  },
  {
    title: "MARKETING RESOURCES",
    links: [
      {
        label: "Copygamie Framework",
        path: "/copygamie-framework-free-use",
      },
      {
        label: "Success Stories",
        path: "/marketing-success-stories",
      },
    ],
  },
];

const navLinkClass =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap px-2 py-3 lg:px-3 font-sans text-[13px] lg:text-[15px] font-semibold text-white transition-colors duration-200 hover:text-[#72d8f4]";

export default function Navbar2() {
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(88);

  const resourcesRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const location = useLocation();

  // Transparent only on Home and Hero
  const isHeroRoute =
    location.pathname === "/" ||
    location.pathname === "/hero";

  // Inner pages use dark navy
  const headerBackground = isHeroRoute ? "transparent" : "#03091b";

  // Calculate actual header bottom for mega menu
  useEffect(() => {
    if (!resourcesOpen) return;

    const updateMenuPosition = () => {
      const bottom =
        headerRef.current?.getBoundingClientRect().bottom ?? 88;

      setMenuTop(bottom);
    };

    updateMenuPosition();

    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [resourcesOpen]);

  // Close desktop menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        resourcesRef.current &&
        !resourcesRef.current.contains(event.target as Node)
      ) {
        setResourcesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Close menus on route changes
  useEffect(() => {
    setResourcesOpen(false);
    setMobileOpen(false);
    setMobileResourcesOpen(false);
  }, [location.pathname]);

  // Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setResourcesOpen(false);
        setMobileOpen(false);
        setMobileResourcesOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Lock scrolling while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileResourcesOpen(false);
  };

  const toggleResources = () => {
    setResourcesOpen((prev) => !prev);

    setMenuTop(
      headerRef.current?.getBoundingClientRect().bottom ?? 88
    );
  };

  return (
    <header
      ref={headerRef}
      className="relative z-[100] flex min-h-[72px] w-full items-center justify-between gap-3 overflow-visible border-b border-white/20 px-3 transition-colors duration-300 sm:min-h-[80px] sm:px-6 md:min-h-[88px] md:px-8 lg:px-12"
      style={{
        backgroundColor: headerBackground,
      }}
    >
      {/* LOGO */}
      <Link
        to="/"
        onClick={closeMobile}
        className="flex shrink-0 items-center"
      >
        <img
          src={digitalFabricLogo}
          alt="DIGITALFABRIC GROUP"
          className="h-auto w-[105px] object-contain sm:w-[125px] md:w-[140px] lg:w-[150px]"
        />
      </Link>

      {/* DESKTOP AND TABLET NAVIGATION */}
      <nav
        className="ml-auto hidden items-center gap-1 md:flex lg:gap-3"
        style={{
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        {/* WHY DIGITALFABRIC */}
        <Link
          to="/why-digital-fabric"
          className={navLinkClass}
        >
          Why DIGITALFABRIC®?
        </Link>

        {/* RESOURCES */}
        <div
          ref={resourcesRef}
          className="relative flex items-center"
        >
          <button
            type="button"
            onClick={toggleResources}
            aria-expanded={resourcesOpen}
            aria-haspopup="true"
            className={navLinkClass}
          >
            Resources

            <span
              className={`text-[11px] transition-transform duration-300 ${
                resourcesOpen ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          </button>

          {/* DESKTOP MEGA MENU */}
          {resourcesOpen && (
            <div
              className="fixed left-1/2 z-[999] w-[calc(100vw-24px)] max-w-[1200px] -translate-x-1/2 overflow-y-auto border-t-4 border-[#0b527b] bg-white text-black shadow-2xl sm:w-[calc(100vw-40px)]"
              style={{
                top: `${menuTop}px`,
                maxHeight: `calc(100dvh - ${menuTop}px - 12px)`,
              }}
            >
              {/* RESOURCE COLUMNS */}
              <div className="grid grid-cols-1 gap-8 px-6 py-8 sm:grid-cols-2 md:grid-cols-3 md:gap-8 md:px-8 lg:gap-12 lg:px-14 lg:py-10">
                {resourceColumns.map((column) => (
                  <div
                    key={column.title}
                    className="min-w-0"
                  >
                    <h3 className="mb-6 font-serif text-[15px] font-bold text-black lg:text-[16px]">
                      {column.title}
                    </h3>

                    <div className="flex flex-col gap-5">
                      {column.links.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setResourcesOpen(false)}
                          className="flex items-start gap-3 font-serif text-[14px] font-semibold text-[#245a73] transition-colors hover:text-[#0b527b] hover:underline lg:text-[15px]"
                        >
                          <span className="shrink-0 text-[#0b527b]">
                            *
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* FRONTIER ENTERPRISES */}
              <div className="border-t border-gray-200 px-6 py-7 md:px-8 lg:px-14">
                <h3 className="mb-5 font-serif text-[15px] font-bold text-black lg:text-[16px]">
                  TOWARDS FRONTIER ENTERPRISES 3.0
                </h3>

                <Link
                  to="/resources/towards-frontier-enterprises-3"
                  onClick={() => setResourcesOpen(false)}
                  className="inline-flex items-start gap-3 font-serif text-[14px] font-semibold text-[#245a73] transition-colors hover:text-[#0b527b] hover:underline lg:text-[15px]"
                >
                  <span className="shrink-0 text-[#0b527b]">*</span>
                  Towards Frontier Enterprises 3.0
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* INSIGHTS */}
        <Link
          to="/insights"
          className={navLinkClass}
        >
          Insights
        </Link>

        {/* CONTACT */}
        <Link
          to="/contact"
          className="ml-1 inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/50 px-4 py-2.5 font-sans text-[13px] font-semibold text-white transition-colors hover:border-[#72d8f4] hover:text-[#72d8f4] sm:px-5 lg:px-6 lg:text-[14px]"
        >
          Contact us
          <span>↗</span>
        </Link>
      </nav>

      {/* MOBILE HAMBURGER */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
        className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/40 bg-transparent font-sans text-2xl text-white transition hover:bg-white/10 md:hidden"
      >
        {mobileOpen ? "×" : "☰"}
      </button>

      {/* MOBILE BACKDROP */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[190] bg-black/60 md:hidden"
          onClick={closeMobile}
        />
      )}

      {/* MOBILE SLIDE-IN MENU */}
      <div
        className={`fixed right-0 top-0 z-[200] h-dvh w-[85%] max-w-[380px] overflow-y-auto bg-white font-sans text-[#092f47] shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* MOBILE HEADER */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
          <img
            src={digitalFabricLogo}
            alt="DIGITALFABRIC GROUP"
            className="w-[120px] object-contain"
          />

          <button
            type="button"
            onClick={closeMobile}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-2xl text-[#092f47] hover:bg-gray-200"
          >
            ×
          </button>
        </div>

        {/* MOBILE LINKS */}
        <nav className="px-6 py-5">
          <Link
            to="/why-digital-fabric"
            onClick={closeMobile}
            className="block border-b border-gray-200 py-4 text-[15px] font-semibold text-[#092f47]"
          >
            Why DIGITALFABRIC®?
          </Link>

          {/* MOBILE RESOURCES */}
          <div className="border-b border-gray-200">
            <button
              type="button"
              onClick={() =>
                setMobileResourcesOpen((prev) => !prev)
              }
              aria-expanded={mobileResourcesOpen}
              className="flex w-full items-center justify-between py-4 text-left text-[15px] font-semibold text-[#092f47]"
            >
              Resources

              <span
                className={`text-[12px] transition-transform duration-300 ${
                  mobileResourcesOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {mobileResourcesOpen && (
              <div className="mb-4 ml-2 flex flex-col gap-1 border-l-2 border-[#0b527b] pl-4">
                {mobileResourceLinks.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={closeMobile}
                    className="py-2.5 text-[14px] font-medium text-[#31546a] transition-colors hover:text-[#0b527b]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* INSIGHTS */}
          <Link
            to="/insights"
            onClick={closeMobile}
            className="block border-b border-gray-200 py-4 text-[15px] font-semibold text-[#092f47]"
          >
            Insights
          </Link>

          {/* CONTACT */}
          <Link
            to="/contact"
            onClick={closeMobile}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#0b527b] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#092f47]"
          >
            Contact us
            <span>↗</span>
          </Link>
        </nav>

        {/* MOBILE FOOTER */}
        <div className="mt-8 border-t border-gray-200 px-6 py-6 text-center">
          <p className="text-xs text-gray-500">
            © 2026 DIGITALFABRIC® GROUP. All Rights Reserved.
          </p>
        </div>
      </div>
    </header>
  );
}
