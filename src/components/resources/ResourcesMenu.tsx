
import { Link, useLocation } from "react-router-dom";
import { resourceColumns } from "./resourcesMenuData";

type ResourcesMenuProps = {
  onNavigate?: () => void;
};

export default function ResourcesMenu({
  onNavigate,
}: ResourcesMenuProps) {
  const location = useLocation();

  const handleLinkClick = (to: string) => {
    if (location.pathname === to) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    onNavigate?.();
  };

  return (
    <div className="absolute top-full right-0 z-50 w-[min(1465px,calc(100vw-40px))] overflow-hidden border border-black/10 bg-white shadow-[0_24px_48px_rgba(0,0,0,0.10)]">
      {/* Blue accent line */}
      <div className="h-[5px] bg-[#0B527B]" />

      {/* Three-column Resources menu */}
      <div className="grid grid-cols-3 gap-8 px-[54px] py-[56px]">
        {resourceColumns.map((column) => (
          <div key={column.title} className="min-w-0">
            <h3 className="mb-9 font-serif text-base font-bold uppercase text-black">
              {column.title}
            </h3>

            <ul className="m-0 list-none space-y-6 p-0">
              {column.items.map((resource) => (
                <li key={resource.label}>
                  {resource.to ? (
                    <Link
                      to={resource.to}
                      onClick={() => handleLinkClick(resource.to!)}
                      className={`inline-flex items-start gap-3 font-serif text-base leading-snug transition-colors ${
                        resource.featured
                          ? "font-bold text-[#0B527B]"
                          : "text-black/80 hover:text-[#0B527B]"
                      }`}
                    >
                      {resource.featured && (
                        <span
                          aria-hidden="true"
                          className="text-xl font-bold leading-none"
                        >
                          *
                        </span>
                      )}

                      <span>{resource.label}</span>
                    </Link>
                  ) : (
                    <span className="inline-flex items-start gap-3 font-serif text-base text-black/80">
                      {resource.featured && (
                        <span
                          aria-hidden="true"
                          className="text-xl font-bold leading-none text-[#0B527B]"
                        >
                          *
                        </span>
                      )}

                      <span>{resource.label}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
