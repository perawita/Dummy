import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp, ExternalLink, X, ZoomIn } from "lucide-react";
import { CLINIC_INFO } from "../data/clinic";
import {
  RESULT_CATEGORIES,
  TREATMENT_RESULTS,
  type ResultCategory,
  type TreatmentResultItem,
} from "../data/results";

interface ResultsGallerySectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const INITIAL_ALL_COUNT = 3;

export function ResultsGallerySection({
  onSelectService,
}: ResultsGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<ResultCategory>("Semua");
  const [showAll, setShowAll] = useState(false);
  const [selectedItem, setSelectedItem] = useState<TreatmentResultItem | null>(
    null
  );

  const categoryFiltered =
    activeCategory === "Semua"
      ? TREATMENT_RESULTS
      : TREATMENT_RESULTS.filter((item) => item.category === activeCategory);

  const visibleResults =
    activeCategory === "Semua" && !showAll
      ? categoryFiltered.slice(0, INITIAL_ALL_COUNT)
      : categoryFiltered;

  const hasMoreInAll =
    activeCategory === "Semua" && categoryFiltered.length > INITIAL_ALL_COUNT;

  const handleConsultService = (serviceTitle: string) => {
    setSelectedItem(null);
    onSelectService(serviceTitle);
    const target =
      document.getElementById("reservasi-form") ??
      document.getElementById("reservasi");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!selectedItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedItem]);

  return (
    <section
      id="hasil"
      className="bg-white py-14 sm:py-18 border-b border-[#E6E0D4]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="text-left">
            <h2 className="text-2xl font-bold tracking-tight text-[#121417] sm:text-3xl">
              Dokumentasi Perawatan
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm sm:text-base text-[#4F4D47]">
              Contoh kasus Before &amp; After di klinik. Rencana perawatan disesuaikan dengan diagnosa dokter.
            </p>
          </div>

          <a
            href={CLINIC_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#9A7222] hover:text-[#121417]"
          >
            <span>{CLINIC_INFO.instagramHandle}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter kategori dokumentasi perawatan"
        >
          {RESULT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setShowAll(false);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#121417] text-[#D4AF5A]"
                    : "border border-[#E6E0D4] bg-[#FAF8F5] text-[#4F4D47] hover:border-[#B5892E] hover:text-[#121417]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleResults.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E6E0D4] bg-[#FAF8F5] transition-all hover:border-[#B5892E]/60 hover:shadow-sm"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE6] text-left focus:outline-none cursor-pointer"
                aria-label={`Perbesar dokumentasi ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={`Before and After ${item.title} - New Life Dental Clinic Solo`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-[#121417]/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm opacity-90 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3 w-3 text-[#D4AF5A]" aria-hidden="true" />
                  <span>Perbesar</span>
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="text-left">
                  <span className="text-[11px] font-semibold text-[#9A7222]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[#121417]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F4D47] sm:text-sm">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6E0D4]">
                  <button
                    type="button"
                    onClick={() => handleConsultService(item.serviceMatch)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#121417] transition-colors hover:text-[#9A7222] cursor-pointer"
                  >
                    <span>Konsultasikan Kasus Serupa</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {hasMoreInAll && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-5 py-2.5 text-xs font-semibold text-[#121417] transition-colors hover:border-[#B5892E] hover:text-[#9A7222] cursor-pointer sm:text-sm"
            >
              <span>
                {showAll
                  ? "Tampilkan Lebih Ringkas"
                  : `Lihat Semua Dokumentasi (${categoryFiltered.length})`}
              </span>
              {showAll ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121417]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="result-modal-title"
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E6E0D4] bg-[#FAF8F5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6E0D4] bg-white px-5 py-3.5">
              <div className="text-left">
                <p className="text-[11px] font-semibold text-[#9A7222]">
                  {selectedItem.category}
                </p>
                <h3
                  id="result-modal-title"
                  className="text-base font-bold text-[#121417] sm:text-lg"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-lg p-1.5 text-[#4F5660] transition-colors hover:bg-[#FAF8F5] hover:text-[#121417] cursor-pointer"
                aria-label="Tutup pratinjau"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6">
              <div className="mx-auto max-w-md overflow-hidden rounded-xl border border-[#E6E0D4] bg-[#EFECE6]">
                <img
                  src={selectedItem.image}
                  alt={`Before and After ${selectedItem.title}`}
                  className="h-auto w-full object-contain"
                />
              </div>
              <p className="mt-4 text-center text-sm text-[#4F4D47]">
                {selectedItem.summary}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleConsultService(selectedItem.serviceMatch)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#121417] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#252930] cursor-pointer"
                >
                  <span>Konsultasikan Kasus Serupa</span>
                  <ArrowRight className="h-4 w-4 text-[#D4AF5A]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
