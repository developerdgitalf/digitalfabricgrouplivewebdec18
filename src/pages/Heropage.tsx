
import Navbar2 from "../components/Navbar2";
import GroupShowcase2 from "../components/GroupShowcase2";

import heroBackground from "../assets/images/digitalfabric-hero-bg.png";

import "../styles/HeroPage.css";

export default function HeroPage() {
  return (
    <main className="df-hero-page">

      {/* HERO BACKGROUND + NEW NAVBAR */}
      <section
        className="df-hero-top"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(2, 7, 25, 0.25),
              rgba(2, 7, 25, 0.05)
            ),
            url(${heroBackground})
          `,
        }}
      >

        {/* NEW REFERENCE HEADER */}
        <Navbar2 />

        {/* HERO CONTENT */}
        <section className="df-hero-content">

          <div className="df-eyebrow">
            <span className="df-eyebrow-line" />
            DIGITALFABRIC® GROUP OF COMPANIES
          </div>

          <h1 className="df-hero-title">
           Frontier strategy,
            <br />
            <em>AI and design.</em>
          </h1>

          <p className="df-hero-description">
            We help companies find new markets, put AI to work and design
            experiences that customers remember.
          </p>

          <div className="df-hero-actions">

            <a
              href="/why-digital-fabric"
              className="df-explore-btn"
            >
              Explore the group
              <span>→</span>
            </a>

            <a
              href="/resources/ti-framework"
              className="df-watch-btn"
            >
              <span className="df-play-icon">▶</span>
              Watch the TI Framework
            </a>

          </div>

        </section>

      </section>

      {/* THIRD SECTION - INTERACTIVE COMPANY SHOWCASE */}
      <section className="df-group-showcase-wrapper">
        <GroupShowcase2 />
      </section>

    </main>
  );
}
