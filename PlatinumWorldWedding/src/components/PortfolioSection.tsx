import { useEffect, useRef, useState } from "react";
import { ArrowRight, ExternalLink, Instagram, X } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from "../data/portfolio";

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("Semua");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredItems =
    activeCategory === "Semua"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const handleClose = () => setSelectedProject(null);

  return (
    <section
      id="portofolio"
      className="bg-[#F8F5EF] py-16 sm:py-20 text-[#080808] border-t border-[#E2DACB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl">
            Portofolio &amp; Inspirasi Dekorasi
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#47433D]">
            Referensi konsep dekorasi pernikahan, lamaran, tata rias pengantin, hingga
            hantaran. Foto dokumentasi proyek asli dari Instagram resmi siap dilengkapi
            setelah persetujuan pemilik usaha.
          </p>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter kategori portofolio"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#080808] text-[#E8D5A3]"
                    : "border border-[#DCD4C6] bg-white text-[#47433D] hover:border-[#D4AF37] hover:text-[#080808]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2DACB] bg-white p-6 transition-colors hover:border-[#D4AF37]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#9C7A1F]">{item.category}</span>
                  <span className="text-[#7A7469]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold leading-snug text-[#080808]">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#7A7469]">
                  {item.eventType} • {item.concept}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#47433D]">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EFE9DD] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#080808] hover:text-[#9C7A1F] cursor-pointer"
                >
                  <span>Detail Konsep</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9C7A1F] hover:text-[#080808]"
                >
                  <span>{item.instagramHandle}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onCancel={handleClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            handleClose();
          }
        }}
        className="m-auto w-[92vw] max-w-lg overflow-hidden rounded-xl border border-[#DCD4C6] bg-white p-0 text-[#080808] shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-xs"
        aria-labelledby="portfolio-modal-title"
      >
        {selectedProject && (
          <div className="text-left">
            <div className="relative border-b border-[#E2DACB] bg-[#F8F5EF] px-6 py-5 sm:px-7">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup detail proyek"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCD4C6] bg-white text-[#47433D] transition-colors hover:border-[#D4AF37] hover:text-[#080808] focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold text-[#9C7A1F]">
                {selectedProject.category} • {selectedProject.eventType}
              </p>
              <h3
                id="portfolio-modal-title"
                className="font-display mt-1 pr-10 text-2xl font-bold text-[#080808]"
              >
                {selectedProject.title}
              </h3>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#7A7469]">
                Konsep: <span className="text-[#080808]">{selectedProject.concept}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#47433D]">
                {selectedProject.description}
              </p>

              <ol className="mt-5 divide-y divide-[#EFE9DD] border-y border-[#EFE9DD]">
                {selectedProject.highlights.map((pt, idx) => (
                  <li key={pt} className="flex items-baseline gap-3 py-3 text-sm">
                    <span className="text-xs font-bold text-[#9C7A1F] shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[#080808]">{pt}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DACB] bg-[#F8F5EF] px-6 py-4 sm:px-7">
              <a
                href={selectedProject.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#080808] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#242424]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Lihat di {selectedProject.instagramHandle}</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg border border-[#DCD4C6] bg-white px-4 py-2 text-xs font-semibold text-[#080808] transition-colors hover:bg-[#EFE7D6] cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
