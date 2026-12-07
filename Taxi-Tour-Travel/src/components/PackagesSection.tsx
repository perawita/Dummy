import React, { useEffect, useRef, useState } from 'react';
import { Clock, Check, X, ArrowUpRight, MapPin } from 'lucide-react';
import { TOUR_PACKAGES, type TourPackage } from '../data/packages';

interface PackagesSectionProps {
  onSelectPackage: (pkg: TourPackage) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  onSelectPackage,
}) => {
  const [detailPkg, setDetailPkg] = useState<TourPackage | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (detailPkg) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [detailPkg]);

  return (
    <section
      id="paket"
      className="border-y border-white/10 bg-[#0D4C6B] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Paket Wisata
          </h2>
          <p className="mt-2.5 text-base leading-[1.55] text-white/75">
            Pilihan paket perjalanan wisata (contoh mockup). Destinasi, durasi, dan penawaran harga disesuaikan bersama admin.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {TOUR_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-white/15 bg-white text-[#1E293B]"
            >
              <div
                onClick={() => setDetailPkg(pkg)}
                className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-[#11698E]"
              >
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-[#0D4C6B]/90 px-2.5 py-1 text-[11px] font-bold text-white">
                  <Clock className="h-3 w-3 text-[#F59E0B]" />
                  {pkg.duration}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-extrabold text-[#0D4C6B]">
                  {pkg.name}
                </h3>
                <p className="mt-1 text-xs font-bold text-[#0EA5E9]">
                  {pkg.priceLabel}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#5B6B79] sm:text-sm">
                  {pkg.shortDesc}
                </p>

                <ul className="mt-4 flex-1 space-y-2 border-t border-[#0D4C6B]/10 pt-4 text-xs text-[#1E293B]">
                  {pkg.destinations.map((dest, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                      <span>{dest}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6">
                  <button
                    type="button"
                    onClick={() => setDetailPkg(pkg)}
                    className="min-h-[42px] rounded-lg border border-[#0D4C6B]/20 bg-white px-3 py-2 text-xs font-bold text-[#0D4C6B] transition hover:bg-[#F0F7FA] cursor-pointer"
                  >
                    Detail Fasilitas
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className="min-h-[42px] rounded-lg bg-[#F59E0B] px-3 py-2 text-xs font-bold text-[#0D4C6B] transition hover:bg-[#D97706] hover:text-white cursor-pointer"
                  >
                    Pesan Paket
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* L / r-Shaped Tour Package Detail Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setDetailPkg(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setDetailPkg(null);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-[#0D4C6B]/15 bg-white p-0 text-[#1E293B] shadow-2xl"
      >
        {detailPkg && (
          <div className="relative p-5 sm:p-7">
            <button
              type="button"
              onClick={() => setDetailPkg(null)}
              aria-label="Tutup detail paket wisata"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-[#0D4C6B]/15 bg-white text-[#5B6B79] transition hover:bg-[#F0F7FA] focus:outline-none cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative mb-5 overflow-hidden rounded-lg bg-[#0D4C6B] md:float-left md:mb-4 md:mr-6 md:w-[44%]">
              <img
                src={detailPkg.image}
                alt={detailPkg.name}
                className="aspect-[16/10] w-full object-cover md:aspect-[4/3]"
              />
            </div>

            <div className="pr-8">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0EA5E9]">
                <Clock className="h-3.5 w-3.5" />
                {detailPkg.duration}
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-[#0D4C6B] sm:text-2xl">
                {detailPkg.name}
              </h3>
              <p className="mt-1 text-xs font-bold text-[#F59E0B]">
                {detailPkg.priceLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5B6B79]">
                {detailPkg.shortDesc}
              </p>
            </div>

            <div className="clear-both mt-5 grid gap-5 border-t border-[#0D4C6B]/10 pt-5 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D4C6B]">
                  Fasilitas Termasuk
                </h4>
                <ul className="mt-2.5 space-y-2 text-xs text-[#1E293B] sm:text-sm">
                  {detailPkg.included.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5E9]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B6B79]">
                  Belum Termasuk
                </h4>
                <ul className="mt-2.5 space-y-2 text-xs text-[#5B6B79] sm:text-sm">
                  {detailPkg.excluded.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B6B79]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-[#0D4C6B]/10 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setDetailPkg(null)}
                className="min-h-[42px] rounded-lg border border-[#0D4C6B]/15 bg-white px-5 py-2 text-sm font-bold text-[#0D4C6B] cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  const chosen = detailPkg;
                  setDetailPkg(null);
                  onSelectPackage(chosen);
                }}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#F59E0B] px-5 py-2 text-sm font-bold text-[#0D4C6B] transition hover:bg-[#D97706] hover:text-white cursor-pointer"
              >
                <span>Pesan Paket Ini</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
