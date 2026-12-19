
import { Link } from "react-router-dom";
import digitalFabricLogo from "../assets/images/logo-white.png";

export default function Navbar2() {
  return (
    <header className="df-navbar2">

      {/* DIGITALFABRIC LOGO */}
      <Link to="/" className="df-navbar2-logo">
        <img
          src={digitalFabricLogo}
          alt="DIGITALFABRIC GROUP"
        />
      </Link>

      {/* NAVIGATION */}
      <nav className="df-navbar2-links">

        <Link to="/why-digital-fabric">
          Why DIGITALFABRIC®?
        </Link>

        <Link to="/resources/ti-framework">
          Resources
        </Link>

        <Link to="/insights">
          Insights
        </Link>

        <Link to="/contact" className="df-navbar2-contact">
          Contact us
          <span>↗</span>
        </Link>

      </nav>

    </header>
  );
}
