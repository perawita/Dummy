import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  TRAVEL_GALLERY,
  type GalleryCategory,
} from '../data/gallery';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Semua',
  'Armada',
  'Perjalanan',
  'Destinasi',
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filtered =
    activeCategory === 'Semua'
      ? TRAVEL_GALLERY
      : TRAVEL_GALLERY.filter((g) => g.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxIndex !== null) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  const activeItem =
    lightboxIndex !== null ? TRAVEL_GALLERY[lightboxIndex] : null;

  const gridClass =
    filtered.length === 1
      ? 'grid max-w-md grid-cols-1 gap-5'
      : 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section
      id="galeri"
      className="border-t border-[#0D4C6B]/10 bg-[#F0F7FA] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0D4C6B] sm:text-4xl">
            Galeri Perjalanan
          </h2>
          <p className="mt-2.5 text-base leading-[1.55] text-[#5B6B79]">
            Dokumentasi armada, rute perjalanan, dan destinasi wisata (ilustrasi awal sebelum foto asli diunggah).
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter galeri perjalanan"
          className="mt-6 flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-bold transition cursor-pointer sm:text-sm ${
                  active
                    ? 'bg-[#0D4C6B] text-white'
                    : 'border border-[#0D4C6B]/15 bg-white text-[#1E293B] hover:border-[#0EA5E9]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className={`mt-8 ${gridClass}`}>
          {filtered.map((item) => {
            const fullIdx = TRAVEL_GALLERY.findIndex((g) => g.id === item.id);
            return (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-lg border border-[#0D4C6B]/12 bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0D4C6B]">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.caption}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(fullIdx)}
                    aria-label={`Perbesar ${item.title}`}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#11698E]/80 text-white transition hover:bg-[#F59E0B] hover:text-[#0D4C6B] cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                <figcaption className="p-4">
                  <span className="text-[11px] font-bold text-[#0EA5E9]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-sm font-extrabold text-[#0D4C6B]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B6B79]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal (Side-by-side Image Left, Text Right) */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightboxIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightboxIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            setLightboxIndex(
              (i) =>
                ((i ?? 0) - 1 + TRAVEL_GALLERY.length) % TRAVEL_GALLERY.length
            );
          }
          if (e.key === 'ArrowRight') {
            setLightboxIndex((i) => ((i ?? 0) + 1) % TRAVEL_GALLERY.length);
          }
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-xl border border-white/15 bg-[#0D4C6B] p-0 text-white shadow-2xl"
      >
        {activeItem && (
          <div className="grid md:grid-cols-12">
            <div className="bg-[#11698E] md:col-span-7">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="aspect-[16/10] h-full w-full object-cover md:min-h-[340px]"
              />
            </div>

            <div className="relative flex flex-col justify-between p-6 md:col-span-5">
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Tutup lightbox"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#11698E] text-white hover:border-[#F59E0B] focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-8">
                <span className="inline-block rounded-md bg-[#F59E0B] px-2.5 py-0.5 text-[11px] font-bold text-[#0D4C6B]">
                  {activeItem.category}
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {activeItem.caption}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (i) =>
                          ((i ?? 0) - 1 + TRAVEL_GALLERY.length) %
                          TRAVEL_GALLERY.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#11698E] text-white hover:border-[#F59E0B] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((i) => ((i ?? 0) + 1) % TRAVEL_GALLERY.length)
                    }
                    aria-label="Foto berikutnya"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#11698E] text-white hover:border-[#F59E0B] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <span className="text-xs font-semibold text-white/70">
                  {(lightboxIndex ?? 0) + 1} / {TRAVEL_GALLERY.length}
                </span>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
