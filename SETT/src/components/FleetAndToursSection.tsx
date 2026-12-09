import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  FLEET_TOUR_CATEGORIES,
  FLEET_TOUR_ITEMS,
  FleetTourCategory,
} from "../data/travel";

interface FleetAndToursSectionProps {
  onSelectItem?: (itemTitle: string) => void;
}

export function FleetAndToursSection({ onSelectItem }: FleetAndToursSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FleetTourCategory>("Semua");

  const items =
    activeCategory === "Semua"
      ? FLEET_TOUR_ITEMS
      : FLEET_TOUR_ITEMS.filter((item) => item.category === activeCategory);

  const handleBookItem = (itemTitle: string) => {
    if (onSelectItem) {
      onSelectItem(itemTitle);
    }
    const target = document.getElementById("pemesanan");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="armada-tour" className="bg-white py-14 sm:py-18 border-b border-[#DCE5EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="text-left">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
              Bus Pariwisata &amp; Paket Tour
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#3E5266]">
              Pilihan armada rombongan dan rute wisata favorit dari Manado.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter armada bus dan paket tour"
          >
            {FLEET_TOUR_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0F2942] text-white"
                      : "border border-[#DCE5EE] bg-[#F4F7FA] text-[#3E5266] hover:border-[#1E6FB8] hover:text-[#0F2942]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-xl border border-[#DCE5EE] bg-white transition-colors hover:border-[#1E6FB8]"
            >
              <div className="relative h-48 overflow-hidden bg-[#0F2942]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                  width={640}
                  height={380}
                />
                <span className="absolute left-3 top-3 rounded-md bg-[#0F2942]/85 px-2.5 py-1 text-[11px] font-semibold text-[#F5B942] backdrop-blur-xs">
                  {item.category}
                </span>
              </div>

              <div className="p-5 text-left">
                <h3 className="text-lg font-bold text-[#0F2942]">{item.title}</h3>
                <p className="mt-1 text-xs text-[#4D6277]">{item.meta}</p>

                <button
                  type="button"
                  onClick={() => handleBookItem(item.title)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E6FB8] hover:text-[#0F2942] cursor-pointer"
                >
                  <span>Cek Ketersediaan &amp; Harga</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
