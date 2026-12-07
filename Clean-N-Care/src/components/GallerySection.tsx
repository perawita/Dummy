import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  X,
  Maximize2,
  Calendar,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryItem,
  type GalleryCategory,
} from '../data/gallery';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Semua',
  'Body & Cat',
  'Velg',
  'Interior & Detailing',
];

interface MediaViewerProps {
  item: GalleryItem;
  aspectClass?: string;
}

const MediaViewer: React.FC<MediaViewerProps> = ({
  item,
  aspectClass = 'aspect-[16/10]',
}) => {
  const [position, setPosition] = useState(50);

  if (item.mode === 'single' || !item.beforeImage) {
    return (
      <div
        className={`relative ${aspectClass} w-full overflow-hidden bg-[#14181C]`}
      >
        <img
          src={item.afterImage}
          alt={`${item.title} — ${item.description}`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-md bg-[#1B2128]/90 px-2 py-0.5 text-[11px] font-bold text-white">
          Hasil pengerjaan
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative ${aspectClass} w-full select-none overflow-hidden bg-[#14181C]`}
    >
      <img
        src={item.afterImage}
        alt={`${item.title} — Sesudah perawatan`}
        loading="lazy"
        className="h-full w-full object-cover"
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={item.beforeImage}
          alt={`${item.title} — Sebelum perawatan`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-md bg-[#14181C]/90 px-2 py-0.5 text-[11px] font-bold text-white">
        Sebelum
      </span>
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-md bg-[#F5C518] px-2 py-0.5 text-[11px] font-bold text-[#13171B]">
        Sesudah
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#F5C518] shadow-[0_0_8px_rgba(0,0,0,0.6)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F5C518] text-[#13171B] shadow-md">
          <MoveHorizontal className="h-3.5 w-3.5" />
        </div>
      </div>

      <input
        type="range"
        min={5}
        max={95}
        value={position}
        aria-label={`Geser perbandingan sebelum dan sesudah untuk ${item.title}`}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
};

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('Semua');
  const [modalCategory, setModalCategory] = useState<GalleryCategory>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [fullGalleryOpen, setFullGalleryOpen] = useState(false);

  const lightboxRef = useRef<HTMLDialogElement | null>(null);
  const fullModalRef = useRef<HTMLDialogElement | null>(null);

  const filteredItems =
    selectedCategory === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const modalItems =
    modalCategory === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === modalCategory);

  useEffect(() => {
    const isAnyModalOpen = lightboxIndex !== null || fullGalleryOpen;
    document.body.style.overflow = isAnyModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, fullGalleryOpen]);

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

  const openLightbox = (item: GalleryItem) => {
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

  const gridColsClass =
    filteredItems.length === 1
      ? 'grid max-w-xl grid-cols-1 gap-6'
      : 'grid grid-cols-1 gap-6 md:grid-cols-2';

  return (
    <section id="galeri" className="bg-[#F5F6F8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Clean Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#13171B] sm:text-4xl">
              Hasil pengerjaan
            </h2>
            <p className="mt-2.5 text-base leading-[1.55] text-[#55606E]">
              Geser penanda kuning pada foto perbandingan untuk melihat perbedaan sebelum dan sesudah perawatan.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFullGalleryOpen(true)}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-[#13171B]/15 bg-white px-4 py-2 text-sm font-bold text-[#13171B] transition hover:border-[#1747C9] hover:text-[#1747C9] sm:self-auto cursor-pointer"
          >
            <span>Lihat semua dokumentasi</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Left-Aligned Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori pengerjaan"
          className="mt-6 flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-bold transition cursor-pointer sm:text-sm ${
                  isActive
                    ? 'bg-[#1B2128] text-white'
                    : 'border border-[#13171B]/15 bg-[#EEF0EF]/60 text-[#13171B] hover:border-[#1747C9]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Clean Crisp Workshop Cards */}
        <div className={`mt-8 ${gridColsClass}`}>
          {filteredItems.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-lg border border-[#13171B]/12 bg-[#1B2128] text-white"
            >
              <MediaViewer item={item} />

              <figcaption className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3.5">
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold text-[#F5C518]">
                    {item.category}
                  </span>
                  <h3 className="truncate text-sm font-bold text-white">
                    {item.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => openLightbox(item)}
                  aria-label={`Perbesar ${item.title}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-[#1747C9] cursor-pointer"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Full Gallery Modal */}
      <dialog
        ref={fullModalRef}
        onClose={() => setFullGalleryOpen(false)}
        onClick={(e) => {
          if (e.target === fullModalRef.current) setFullGalleryOpen(false);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-xl border border-white/15 bg-[#1B2128] p-0 text-white shadow-2xl"
      >
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
            <div>
              <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                Dokumentasi pengerjaan Clean N Care
              </h3>
              <p className="mt-1 text-sm text-white/65">
                Pilih kategori atau klik ikon perbesar pada foto.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFullGalleryOpen(false)}
              aria-label="Tutup galeri lengkap"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#14181C] text-white transition hover:border-white/40 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-white/10 px-6 pt-3 sm:px-8">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = modalCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setModalCategory(cat)}
                  className={`border-b-2 pb-2.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                    active
                      ? 'border-[#F5C518] text-white'
                      : 'border-transparent text-white/60 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="space-y-4 p-6 sm:p-8">
            {modalItems.map((item) => (
              <div
                key={item.id}
                className="grid overflow-hidden rounded-lg border border-white/12 bg-[#14181C] sm:grid-cols-12"
              >
                <div className="sm:col-span-7">
                  <MediaViewer item={item} aspectClass="aspect-[16/10] sm:h-full" />
                </div>
                <div className="flex flex-col justify-between p-5 sm:col-span-5">
                  <div>
                    <span className="inline-block rounded-md bg-[#F5C518] px-2 py-0.5 text-[11px] font-bold text-[#13171B]">
                      {item.category}
                    </span>
                    <h4 className="mt-2.5 text-lg font-extrabold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => openLightbox(item)}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1747C9] cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Perbesar Foto</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </dialog>

      {/* Side-by-Side Lightbox Modal: Image Left, Text Right */}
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
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-xl border border-white/15 bg-[#1B2128] p-0 text-white shadow-2xl"
      >
        {activeItem && (
          <div className="grid md:grid-cols-12">
            {/* Left: Interactive Media */}
            <div className="bg-[#14181C] md:col-span-7">
              <MediaViewer
                item={activeItem}
                aspectClass="aspect-[16/10] md:h-full md:min-h-[360px]"
              />
            </div>

            {/* Right: Text & Navigation Controls */}
            <div className="relative flex flex-col justify-between p-6 md:col-span-5">
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Tutup lightbox"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#14181C] text-white transition hover:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-8">
                <span className="inline-block rounded-md bg-[#F5C518] px-2.5 py-0.5 text-[11px] font-bold text-[#13171B]">
                  {activeItem.category}
                </span>
                <h4 className="mt-3 text-xl font-extrabold text-white">
                  {activeItem.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {activeItem.description}
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Foto sebelumnya"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#14181C] text-white transition hover:border-white/40 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Foto berikutnya"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#14181C] text-white transition hover:border-white/40 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="text-xs font-semibold text-white/70">
                    {(lightboxIndex ?? 0) + 1} / {GALLERY_ITEMS.length}
                  </span>
                </div>

                <a
                  href="#reservasi"
                  onClick={() => {
                    setLightboxIndex(null);
                    setFullGalleryOpen(false);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1747C9] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1239A6]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Reservasi Perawatan Ini</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
