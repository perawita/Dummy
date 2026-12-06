import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/gallery';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onChangeIndex]);

  const item = activeIndex !== null ? items[activeIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-3xl bg-[#173D25] p-0 text-white shadow-2xl overflow-hidden"
      aria-label="Pratinjau foto galeri"
    >
      {item && activeIndex !== null && (
        <div className="relative flex flex-col">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors cursor-pointer"
            aria-label="Tutup lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative bg-black/40 aspect-[4/3] sm:aspect-[16/10] w-full flex items-center justify-center">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-contain"
            />

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors cursor-pointer"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors cursor-pointer"
                  aria-label="Foto berikutnya"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#173D25]">
            <div>
              <span className="inline-block rounded-full bg-[#27833B] px-2.5 py-0.5 text-xs font-semibold text-white mb-1.5">
                {item.category}
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold">{item.title}</h3>
              <p className="text-sm text-white/80 mt-0.5">{item.description}</p>
            </div>
            <span className="text-xs text-white/60 shrink-0">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
        </div>
      )}
    </dialog>
  );
}

interface FullGalleryModalProps {
  open: boolean;
  onClose: () => void;
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Semua',
  'Nasi Kotak',
  'Prasmanan',
  'Tumpeng',
  'Snack & Packaging',
];

export function FullGalleryModal({
  open,
  onClose,
  onOpenLightbox,
}: FullGalleryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [category, setCategory] = useState<GalleryCategory>('Semua');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const filtered =
    category === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-5xl rounded-3xl bg-[#FFF9F1] p-0 text-[#202820] shadow-2xl border border-[#E5DEC9] overflow-hidden"
      aria-labelledby="full-gallery-title"
    >
      <div className="flex flex-col max-h-[88vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5DEC9] bg-white">
          <div>
            <h3
              id="full-gallery-title"
              className="font-serif text-xl sm:text-2xl font-bold text-[#173D25]"
            >
              Galeri Lengkap Apel Catering
            </h3>
            <p className="text-xs sm:text-sm text-[#526052]">
              Klik foto mana saja untuk memperbesar tampilan.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EDF5EA] text-[#173D25] hover:bg-[#D5E4CE] transition-colors cursor-pointer"
            aria-label="Tutup galeri lengkap"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4 pb-2 flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#27833B] text-white'
                  : 'bg-white text-[#173D25] border border-[#E5DEC9] hover:bg-[#EDF5EA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onClose();
                onOpenLightbox(filtered, idx);
              }}
              className="group relative rounded-2xl overflow-hidden bg-white border border-[#E5DEC9] text-left shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EDF5EA]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-3.5">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-[#27833B]">
                  {item.category}
                </span>
                <h4 className="font-serif text-base font-bold text-[#173D25] mt-0.5">
                  {item.title}
                </h4>
              </div>
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
