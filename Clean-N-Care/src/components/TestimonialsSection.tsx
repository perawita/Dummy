import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import { BUSINESS_INFO } from '../data/business';

export const TestimonialsSection: React.FC = () => {
  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimoni"
      className="overflow-hidden bg-[#F3F7FC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Symmetric Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0789F5]">
            Testimoni
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#101A27] sm:text-4xl">
            Apa Kata Pelanggan?
          </h2>
          <p className="mt-3 text-sm text-[#64748B] sm:text-base">
            Kepuasan pelanggan adalah prioritas utama kami.
          </p>
        </div>
      </div>

      {/* Smooth Continuous Scroll Track with Edge Fade */}
      <div className="relative mx-auto mt-10 max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#F3F7FC] to-transparent sm:w-16 lg:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#F3F7FC] to-transparent sm:w-16 lg:w-20"
        />

        <div className="testimonial-marquee gap-4 py-2 sm:gap-6">
          {marqueeItems.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="flex w-[272px] shrink-0 flex-col items-center justify-between rounded-2xl border border-[#101A27]/10 bg-white p-5 text-center shadow-sm sm:w-[320px] sm:p-6 lg:w-[340px]"
            >
              <div className="flex flex-col items-center">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm"
                  style={{ backgroundColor: item.avatarBg }}
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <p className="mt-4 text-sm italic leading-relaxed text-[#101A27]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 w-full border-t border-[#101A27]/10 pt-4">
                <p className="text-sm font-bold text-[#101A27]">{item.name}</p>
                <p className="text-xs text-[#64748B]">{item.vehicle}</p>
                <div
                  className="mt-2.5 flex items-center justify-center gap-0.5"
                  aria-label={`Rating ${item.rating} dari 5 bintang`}
                >
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-7 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0789F5] hover:text-[#071421] hover:underline"
        >
          <span>Lihat Ulasan di Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        <p className="mt-2 text-[11px] text-[#64748B]">
          * Arahkan kursor pada ulasan untuk menjeda scroll. Ulasan di atas adalah placeholder sementara.
        </p>
      </div>
    </section>
  );
};
