
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import frontierImage from "../assets/frontier/Frontier-enterprises.svg";

const TowardsFrontierEnterprises = () => {
  return (
    <main className="min-h-screen bg-white pt-28 pb-16">

      <div className="max-w-[1440px] mx-auto px-5 md:px-12">

        {/* HEADER */}
        <div className="mb-8">

          {/* BACK TO HOME */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#092f47]/70 hover:text-[#092f47] text-sm mb-5 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          {/* PAGE TITLE */}
          <h1 className="text-[#092f47] text-3xl md:text-5xl font-serif">
            Towards Frontier Enterprises 3.0
          </h1>

          <p className="text-gray-600 mt-3 text-base md:text-lg">
            Exploring the next phase of enterprise transformation.
          </p>

        </div>

        {/* FRONTIER ENTERPRISES SVG */}
        <div className="w-full overflow-hidden rounded-sm bg-white">

          <img
            src={frontierImage}
            alt="Towards Frontier Enterprises 3.0"
            className="w-full h-auto block"
            loading="lazy"
          />

        </div>

      </div>

    </main>
  );
};

export default TowardsFrontierEnterprises;
