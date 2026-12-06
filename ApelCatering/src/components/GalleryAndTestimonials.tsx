import { useState } from 'react';
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageSquareQuote,
  Star,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { GALLERY_ITEMS, GalleryItem } from '../data/gallery';
import { TESTIMONIALS } from '../data/testimonials';
import { FullGalleryModal, LightboxModal } from './GalleryModals';

export function GalleryAndTestimonials() {
  const [lightboxState, setLightboxState] = useState<{
    items: GalleryItem[];
    index: number | null;
  }>({ items: GALLERY_ITEMS, index: null });

  const [fullGalleryOpen, setFullGalleryOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const featuredGallery = GALLERY_ITEMS.slice(0, 6);

  // Show 3 cards at a time on desktop by rotating the array from testimonialIndex
  const visibleTestimonials = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(testimonialIndex + offset) % TESTIMONIALS.length]
  );

  return (
    <section className="py-14 sm:py-20 bg-[#FFF9F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: Dokumentasi Acara */}
          <div id="galeri" className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EDF5EA] border border-[#D5E4CE] px-3.5 py-1 text-xs sm:text-sm font-medium text-[#173D25]">
              <Camera className="w-3.5 h-3.5 text-[#27833B]" aria-hidden="true" />
              <span>Galeri Kami</span>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-bold text-[#173D25] tracking-tight">
                Dokumentasi Acara
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#526052]">
                Berbagai momen spesial bersama Apel Catering.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {featuredGallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setLightboxState({ items: featuredGallery, index: idx })
                  }
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-[#EDF5EA] border border-[#E5DEC9] shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#27833B]"
                  aria-label={`Perbesar foto ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#173D25]/0 group-hover:bg-[#173D25]/25 transition-colors" />
                </button>
              ))}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setFullGalleryOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-white border border-[#D5E4CE] px-5 py-2.5 text-sm font-semibold text-[#173D25] shadow-xs hover:bg-[#EDF5EA] transition-colors cursor-pointer"
              >
                <span>Lihat Galeri Lengkap</span>
                <ArrowRight className="w-4 h-4 text-[#27833B]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Apa Kata Pelanggan? */}
          <div id="testimoni" className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EDF5EA] border border-[#D5E4CE] px-3.5 py-1 text-xs sm:text-sm font-medium text-[#173D25]">
                  <MessageSquareQuote
                    className="w-3.5 h-3.5 text-[#27833B]"
                    aria-hidden="true"
                  />
                  <span>Testimoni</span>
                </div>

                <div>
                  <h2 className="font-serif text-3xl font-bold text-[#173D25] tracking-tight">
                    Apa Kata Pelanggan?
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-[#526052]">
                    Kepercayaan Anda adalah kebahagiaan kami.
                  </p>
                </div>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#E5DEC9] text-[#173D25] hover:bg-[#EDF5EA] transition-colors cursor-pointer"
                  aria-label="Testimoni sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#E5DEC9] text-[#173D25] hover:bg-[#EDF5EA] transition-colors cursor-pointer"
                  aria-label="Testimoni berikutnya"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {visibleTestimonials.map((item, idx) => (
                <article
                  key={`${item.id}-${idx}`}
                  className={`flex flex-col justify-between rounded-3xl bg-white border border-[#ECE4D3] p-5 shadow-sm ${
                    idx === 2 ? 'hidden sm:flex' : idx === 1 ? 'hidden sm:flex' : 'flex'
                  }`}
                >
                  <div>
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-xs mb-4"
                      style={{ backgroundColor: item.avatarBg }}
                      aria-hidden="true"
                    >
                      {item.initials}
                    </div>
                    <p className="text-sm text-[#202820] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#F4EFE4]">
                    <p className="font-bold text-sm text-[#173D25]">{item.name}</p>
                    <p className="text-xs text-[#526052]">{item.role}</p>
                    <div
                      className="flex items-center gap-0.5 mt-2 text-amber-500"
                      aria-label={`Rating ${item.rating} dari 5 bintang`}
                    >
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTestimonialIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === testimonialIndex
                        ? 'w-6 bg-[#27833B]'
                        : 'w-2 bg-[#D5E4CE] hover:bg-[#27833B]/50'
                    }`}
                    aria-label={`Tampilkan testimoni ${idx + 1}`}
                  />
                ))}
              </div>

              <a
                href={BUSINESS_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#27833B] hover:text-[#173D25] transition-colors"
              >
                <span>Lihat Ulasan di Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <LightboxModal
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChangeIndex={(index) =>
          setLightboxState((prev) => ({ ...prev, index }))
        }
      />

      <FullGalleryModal
        open={fullGalleryOpen}
        onClose={() => setFullGalleryOpen(false)}
        onOpenLightbox={(items, index) => setLightboxState({ items, index })}
      />
    </section>
  );
}
