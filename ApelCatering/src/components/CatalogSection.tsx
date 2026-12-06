import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  X,
  Calculator,
  MessageCircle,
} from 'lucide-react';
import {
  CATERING_PACKAGES,
  PACKAGE_CATEGORIES,
  type CateringPackage,
  type PackageCategoryId,
} from '../data/packages';
import { BUSINESS_INFO, buildWhatsAppUrl, formatRupiah } from '../data/business';

interface CatalogSectionProps {
  onSelectPackageForOrder: (pkg: CateringPackage) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  onSelectPackageForOrder,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<PackageCategoryId>('nasi-kotak');
  const [detailPkg, setDetailPkg] = useState<CateringPackage | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredPackages = CATERING_PACKAGES.filter(
    (pkg) => pkg.category === activeCategory
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (detailPkg) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [detailPkg]);

  const handleCloseModal = () => {
    setDetailPkg(null);
  };

  const handleOrderFromModal = (pkg: CateringPackage) => {
    setDetailPkg(null);
    onSelectPackageForOrder(pkg);
  };

  // Symmetric grid columns based on item count so 2 items are centered & balanced
  const gridColsClass =
    filteredPackages.length === 2
      ? 'mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2'
      : filteredPackages.length === 3
        ? 'mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
        : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section id="katalog" className="bg-[#FFF9F1] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Symmetric Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#27833B]">
            Pilihan Menu
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#173D25] sm:text-4xl">
            Katalog Menu &amp; Paket Kami
          </h2>
          <p className="mt-3 text-base text-[#526052]">
            Berbagai pilihan paket catering untuk berbagai kebutuhan acara Anda.
          </p>
        </div>

        {/* Centered Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Kategori paket catering"
          className="mt-8 flex flex-wrap justify-center gap-2.5"
        >
          {PACKAGE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#173D25] text-white shadow-sm'
                    : 'border border-[#173D25]/15 bg-white text-[#202820] hover:border-[#27833B]/50 hover:bg-[#EDF5EA]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Symmetric Package Cards Grid */}
        <div className={`mt-9 ${gridColsClass}`}>
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#173D25]/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#173D25]/10"
            >
              {/* Image */}
              <div
                onClick={() => setDetailPkg(pkg)}
                className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-[#EDF5EA]"
              >
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {pkg.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#D9342B] px-3 py-1 text-xs font-semibold text-white shadow-sm">
                    {pkg.badge}
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl font-bold text-[#173D25]">
                  {pkg.name}
                </h3>
                <p className="mt-1 text-sm text-[#526052]">{pkg.shortDesc}</p>
                <p className="mt-1.5 text-xs font-medium text-[#526052]">
                  Min. {pkg.minOrder} {pkg.unit}
                </p>

                {/* Price & Actions */}
                <div className="mt-auto flex items-center justify-between border-t border-[#173D25]/10 pt-4 mt-4">
                  <div>
                    <span className="text-lg font-bold text-[#173D25]">
                      {formatRupiah(pkg.price)}
                    </span>
                    <span className="text-xs text-[#526052]">
                      {' '}
                      / {pkg.unit}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDetailPkg(pkg)}
                      className="min-h-[42px] rounded-full border border-[#173D25]/15 px-4 py-2 text-xs font-semibold text-[#173D25] transition hover:bg-[#EDF5EA] cursor-pointer"
                    >
                      Detail
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectPackageForOrder(pkg)}
                      aria-label={`Pesan ${pkg.name} di kalkulator`}
                      title={`Hitung pesanan ${pkg.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#27833B] text-white transition hover:bg-[#173D25] cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Package Detail Modal */}
      <dialog
        ref={dialogRef}
        onClose={handleCloseModal}
        onClick={(e) => {
          if (e.target === dialogRef.current) handleCloseModal();
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-[#173D25]/15 bg-white p-0 text-[#202820] shadow-2xl"
      >
        {detailPkg && (
          <div>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDF5EA]">
              <img
                src={detailPkg.image}
                alt={detailPkg.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Tutup detail paket"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#173D25] shadow-md transition hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              {detailPkg.badge && (
                <span className="absolute left-4 top-4 rounded-full bg-[#D9342B] px-3.5 py-1 text-xs font-semibold text-white shadow">
                  {detailPkg.badge}
                </span>
              )}
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-3 border-b border-[#173D25]/10 pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#173D25]">
                    {detailPkg.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#526052]">
                    Minimal pemesanan: {detailPkg.minOrder} {detailPkg.unit}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-[#27833B]">
                    {formatRupiah(detailPkg.price)}
                  </span>
                  <span className="block text-xs text-[#526052]">
                    per {detailPkg.unit}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#173D25]">
                  Isi Menu Paket
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {detailPkg.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#202820]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#27833B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {detailPkg.notes && (
                <p className="mt-4 rounded-xl bg-[#FFF9F1] px-4 py-3 text-xs leading-relaxed text-[#526052]">
                  {detailPkg.notes}
                </p>
              )}

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleOrderFromModal(detailPkg)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#27833B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#173D25] cursor-pointer"
                >
                  <Calculator className="h-4 w-4" />
                  <span>Hitung di Kalkulator</span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Halo ${BUSINESS_INFO.name}, saya tertarik dengan *${detailPkg.name}* (${formatRupiah(detailPkg.price)}/${detailPkg.unit}). Mohon info ketersediaannya.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#173D25]/20 bg-white px-5 py-3 text-sm font-semibold text-[#173D25] transition hover:bg-[#EDF5EA]"
                >
                  <MessageCircle className="h-4 w-4 text-[#27833B]" />
                  <span>Tanya via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
