import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Semua',
  'Nasi Kotak',
  'Prasmanan',
  'Tumpeng',
  'Snack & Packaging',
];

export const GallerySection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [fullGalleryOpen, setFullGalleryOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('Semua');

  const lightboxRef = useRef<HTMLDialogElement | null>(null);
  const fullModalRef = useRef<HTMLDialogElement | null>(null);

  const previewItems = GALLERY_ITEMS.slice(0, 8);
  const filteredGallery =
    selectedCategory === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (lightboxIndex !== null) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxIndex]);

  useEffect(() => {
    const dialog = fullModalRef.current;
    if (!dialog) return;
    if (fullGalleryOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [fullGalleryOpen]);

  const openLightboxByItem = (item: GalleryItem) => {
    const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
  };

  const activeItem =
    lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  const modalGridClass =
    filteredGallery.length === 1
      ? 'mx-auto grid max-w-sm grid-cols-1 gap-4'
      : filteredGallery.length === 2
        ? 'mx-auto grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2'
        : 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4';

  return (
    <section id="galeri" className="bg-[#FFF9F1] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Symmetric Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#27833B]">
            Galeri Kami
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#173D25] sm:text-4xl">
            Dokumentasi Acara
          </h2>
          <p className="mt-3 text-base text-[#526052]">
            Berbagai momen spesial dan sajian hidangan bersama Apel Catering.
          </p>
        </div>

        {/* Symmetric 4x2 Grid (2x4 on mobile) */}
        <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {previewItems.map((item) => (
            <figure
              key={item.id}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EDF5EA] shadow-sm ring-1 ring-[#173D25]/10"
            >
              <button
                type="button"
                onClick={() => openLightboxByItem(item)}
                aria-label={`Perbesar foto ${item.title}`}
                className="h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27833B] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.description}`}
                  title={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-[#173D25]/75 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <div className="flex w-full items-center justify-between gap-2 text-white">
                    <span className="truncate text-xs font-semibold">
                      {item.title}
                    </span>
                    <ZoomIn className="h-4 w-4 shrink-0" />
                  </div>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setFullGalleryOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#173D25]/20 bg-white px-6 py-3 text-sm font-semibold text-[#173D25] shadow-sm transition hover:border-[#27833B] hover:bg-[#EDF5EA] cursor-pointer"
          >
            <span>Lihat Galeri Lengkap</span>
            <ArrowRight className="h-4 w-4 text-[#27833B]" />
          </button>
        </div>
      </div>

      {/* Editorial Full Gallery Modal */}
      <dialog
        ref={fullModalRef}
        onClose={() => setFullGalleryOpen(false)}
        onClick={(e) => {
          if (e.target === fullModalRef.current) setFullGalleryOpen(false);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-3xl border border-[#173D25]/15 bg-[#FFF9F1] p-0 text-[#202820] shadow-2xl"
      >
        <div className="p-6 sm:p-8">
          <div className="relative border-b border-[#173D25]/10 pb-5 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#27833B]">
              Arsip Foto ({filteredGallery.length})
            </p>
            <h3 className="mt-1 font-serif text-2xl font-bold text-[#173D25] sm:text-3xl">
              Galeri Dokumentasi Apel Catering
            </h3>
            <button
              type="button"
              onClick={() => setFullGalleryOpen(false)}
              aria-label="Tutup galeri lengkap"
              className="absolute right-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#173D25]/15 bg-white text-[#173D25] transition hover:bg-[#EDF5EA] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Minimal underline tabs */}
          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 border-b border-[#173D25]/10">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`border-b-2 pb-2.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                    active
                      ? 'border-[#173D25] text-[#173D25]'
                      : 'border-transparent text-[#526052] hover:text-[#173D25]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Photo-first editorial grid */}
          <div className={`mt-6 ${modalGridClass}`}>
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightboxByItem(item)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EDF5EA] text-left ring-1 ring-[#173D25]/10 transition hover:shadow-md cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#173D25]/80 via-[#173D25]/15 to-transparent p-3.5">
                  <div className="w-full text-white">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#D5E4CE]">
                      {item.category}
                    </span>
                    <span className="mt-0.5 block truncate font-serif text-sm font-bold">
                      {item.title}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </dialog>

      {/* Lightbox Modal */}
      <dialog
        ref={lightboxRef}
        onClose={() => setLightboxIndex(null)}
        onClick={(e) => {
          if (e.target === lightboxRef.current) setLightboxIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') handlePrev();
          if (e.key === 'ArrowRight') handleNext();
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#173D25] p-0 text-white shadow-2xl"
      >
        {activeItem && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Tutup preview foto"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-black/30">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="h-full w-full object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D5E4CE]">
                  {activeItem.category}
                </span>
                <h4 className="font-serif text-lg font-bold text-white">
                  {activeItem.title}
                </h4>
                <p className="text-sm text-white/80">{activeItem.description}</p>
              </div>
              <span className="text-xs font-medium text-white/70">
                {(lightboxIndex ?? 0) + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
