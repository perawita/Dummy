import { ExternalLink, MapPin, Star } from "lucide-react";
import { CLINIC_INFO } from "../data/clinic";
import { TESTIMONIALS } from "../data/testimonials";

export function TestimonialsSection() {
  return (
    <section id="ulasan" className="bg-[#121417] py-16 sm:py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl text-left">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ulasan Pasien di Google Maps
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C8C2B6]">
              Pengalaman nyata pasien yang telah berkonsultasi dan menjalani perawatan
              di New Life Dental Clinic Surakarta.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:shrink-0">
            <div className="flex items-center gap-3.5 rounded-xl border border-[#B5892E]/35 bg-white/[0.04] px-4 py-3">
              <span className="text-3xl font-bold tracking-tight text-white">5,0</span>
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#D4AF5A]"
                  aria-label="Rating 5 dari 5"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-0.5 text-xs text-[#C8C2B6]">1.410 ulasan di Google Maps</p>
              </div>
            </div>

            <a
              href={CLINIC_INFO.googleMapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF5A] px-5 py-3.5 text-sm font-bold text-[#121417] transition-colors hover:bg-[#c59d45]"
            >
              <MapPin className="h-4 w-4" />
              <span>Baca Semua di Google Maps</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-8 border-t border-white/15 pt-8 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border-b border-white/10 pb-6 text-left"
            >
              <div>
                <div className="flex items-center gap-0.5 text-[#D4AF5A]" aria-label="5 bintang">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#EFECE6]">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-white">{item.author}</span>
                <span className="text-[#A8A295]">{item.meta}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
