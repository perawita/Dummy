import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  DOCUMENTATION_ITEMS,
  type DocCategory,
} from '../data/documentation';

const DOC_CATEGORIES: DocCategory[] = [
  'Semua',
  'Build & Renovasi',
  'Las & Kanopi',
  'Interior',
  'Perbaikan & Teknis',
];

export const DocumentationSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<DocCategory>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredDocs =
    activeCategory === 'Semua'
      ? DOCUMENTATION_ITEMS
      : DOCUMENTATION_ITEMS.filter((d) => d.category === activeCategory);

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

  const activeDoc =
    lightboxIndex !== null ? DOCUMENTATION_ITEMS[lightboxIndex] : null;

  const gridClass =
    filteredDocs.length === 1
      ? 'grid max-w-md grid-cols-1 gap-5'
      : 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section
      id="dokumentasi"
      className="border-t border-[#102438]/10 bg-[#F4F6F8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#102438] sm:text-4xl">
            Dokumentasi Pekerjaan
          </h2>
          <p className="mt-2.5 text-base leading-[1.55] text-[#667085]">
            Dokumentasi aktivitas lapangan, proses pengerjaan, dan hasil pekerjaan perusahaan.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori dokumentasi"
          className="mt-6 flex flex-wrap gap-2"
        >
          {DOC_CATEGORIES.map((cat) => {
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
                    ? 'bg-[#102438] text-white'
                    : 'border border-[#102438]/15 bg-white text-[#202832] hover:border-[#F28C28]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Documentation Grid */}
        <div className={`mt-8 ${gridClass}`}>
          {filteredDocs.map((item) => {
            const fullIdx = DOCUMENTATION_ITEMS.findIndex(
              (d) => d.id === item.id
            );
            return (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-lg border border-[#102438]/12 bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#102438]">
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
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1929]/80 text-white transition hover:bg-[#F28C28] cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                <figcaption className="p-4">
                  <span className="text-[11px] font-bold text-[#F28C28]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-sm font-extrabold text-[#102438]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Side-by-Side Documentation Lightbox (Image Left, Text Right) */}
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
                ((i ?? 0) - 1 + DOCUMENTATION_ITEMS.length) %
                DOCUMENTATION_ITEMS.length
            );
          }
          if (e.key === 'ArrowRight') {
            setLightboxIndex(
              (i) => ((i ?? 0) + 1) % DOCUMENTATION_ITEMS.length
            );
          }
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-xl border border-white/15 bg-[#102438] p-0 text-white shadow-2xl"
      >
        {activeDoc && (
          <div className="grid md:grid-cols-12">
            <div className="bg-[#0B1929] md:col-span-7">
              <img
                src={activeDoc.image}
                alt={activeDoc.title}
                className="aspect-[16/10] h-full w-full object-cover md:min-h-[340px]"
              />
            </div>

            <div className="relative flex flex-col justify-between p-6 md:col-span-5">
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Tutup dokumentasi"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#0B1929] text-white transition hover:border-[#F28C28] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-8">
                <span className="inline-block rounded-md bg-[#F28C28] px-2.5 py-0.5 text-[11px] font-bold text-white">
                  {activeDoc.category}
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-white">
                  {activeDoc.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {activeDoc.caption}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (i) =>
                          ((i ?? 0) - 1 + DOCUMENTATION_ITEMS.length) %
                          DOCUMENTATION_ITEMS.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0B1929] text-white hover:border-[#F28C28] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (i) => ((i ?? 0) + 1) % DOCUMENTATION_ITEMS.length
                      )
                    }
                    aria-label="Foto berikutnya"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0B1929] text-white hover:border-[#F28C28] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <span className="text-xs font-semibold text-white/70">
                  {(lightboxIndex ?? 0) + 1} / {DOCUMENTATION_ITEMS.length}
                </span>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
