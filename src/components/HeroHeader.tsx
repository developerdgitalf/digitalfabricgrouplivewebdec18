
export default function HeroHeader() {
  return (
    <header className="df-custom-header">

      {/* LOGO */}
      <a href="/" className="df-custom-logo">
        <span className="df-custom-logo-wave">〰</span>
        <span className="df-custom-logo-name">
          DIGITALFABRIC<sup>®</sup>
        </span>
        <span className="df-custom-logo-group">
          GROUP
        </span>
      </a>

      {/* NAVIGATION */}
      <nav className="df-custom-nav">

        <a href="/why-digital-fabric">
          Why DIGITALFABRIC®?
        </a>

        <a href="#resources">
          Resources
        </a>

        <a href="/insights">
          Insights
        </a>

        <a href="/contact" className="df-custom-contact">
          Contact us
          <span>↗</span>
        </a>

      </nav>

    </header>
  );
}
