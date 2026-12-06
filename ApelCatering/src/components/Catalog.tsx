import { useState } from 'react';
import { ArrowRight, Cookie, Crown, Package, Utensils, UtensilsCrossed } from 'lucide-react';
import { formatRupiah } from '../data/business';
import {
  CATERING_PACKAGES,
  CateringPackage,
  PACKAGE_CATEGORIES,
  PackageCategoryId,
} from '../data/packages';

interface CatalogProps {
  onSelectPackage: (pkg: CateringPackage) => void;
}

const CATEGORY_ICONS: Record<PackageCategoryId, typeof Package> = {
  'nasi-kotak': Package,
  prasmanan: UtensilsCrossed,
  tumpeng: Crown,
  snack: Cookie,
};

export function Catalog({ onSelectPackage }: CatalogProps) {
  const [activeCategory, setActiveCategory] = useState<PackageCategoryId>('nasi-kotak');

  const filteredPackages = CATERING_PACKAGES.filter(
    (pkg) => pkg.category === activeCategory
  );

  return (
    <section id="katalog" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EDF5EA] border border-[#D5E4CE] px-3.5 py-1 text-xs sm:text-sm font-medium text-[#173D25]">
            <Utensils className="w-3.5 h-3.5 text-[#27833B]" aria-hidden="true" />
            <span>Pilihan Menu</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#173D25] tracking-tight">
            Katalog Menu &amp; Paket Kami
          </h2>

          <p className="text-sm sm:text-base text-[#526052]">
            Berbagai pilihan paket catering untuk berbagai kebutuhan acara Anda.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          role="tablist"
          aria-label="Kategori paket catering"
        >
          {PACKAGE_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#27833B] ${
                  isActive
                    ? 'bg-[#27833B] text-white shadow-sm'
                    : 'bg-white text-[#173D25] border border-[#E5DEC9] hover:bg-[#EDF5EA] hover:border-[#D5E4CE]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Package Cards Grid */}
        <div
          className={`mt-9 grid grid-cols-1 sm:grid-cols-2 ${
            filteredPackages.length >= 4
              ? 'lg:grid-cols-4'
              : filteredPackages.length === 3
                ? 'lg:grid-cols-3'
                : 'lg:grid-cols-2 max-w-4xl mx-auto'
          } gap-6`}
        >
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="group flex flex-col bg-white rounded-3xl border border-[#ECE4D3] shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDF5EA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#27833B]"
                aria-label={`Lihat detail ${pkg.name}`}
              >
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                {pkg.badge && (
                  <span className="absolute top-3 left-3 rounded-full bg-[#D9342B] px-3 py-1 text-xs font-semibold text-white shadow-xs">
                    {pkg.badge}
                  </span>
                )}
              </button>

              <div className="flex flex-col flex-1 p-5">
                <h3 className="font-serif text-xl font-bold text-[#173D25]">
                  {pkg.name}
                </h3>
                <p className="mt-1 text-sm text-[#526052] line-clamp-2">
                  {pkg.shortDesc}
                </p>
                <p className="mt-2 text-xs font-medium text-[#526052]">
                  Min. {pkg.minOrder} {pkg.unit}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#F4EFE4]">
                  <div>
                    <span className="text-lg font-bold text-[#27833B]">
                      {formatRupiah(pkg.price)}
                    </span>
                    <span className="text-xs text-[#526052]"> / {pkg.unit}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EDF5EA] text-[#173D25] transition-colors group-hover:bg-[#27833B] group-hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#27833B]"
                    aria-label={`Detail dan pesan ${pkg.name}`}
                    title="Lihat Detail Paket"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
