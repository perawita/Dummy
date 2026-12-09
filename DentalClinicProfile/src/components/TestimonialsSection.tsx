import { ExternalLink, MapPin, Star } from "lucide-react";
import { CLINIC_INFO } from "../data/clinic";
import { TESTIMONIALS } from "../data/testimonials";

export function TestimonialsSection() {
  return (
    <section id="ulasan" className="bg-[#121417] py-14 sm:py-18 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="text-left">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ulasan Pasien di Google Maps
            </h2>
            <p className="mt-1.5 text-sm text-[#C8C2B6]">
              Pengalaman nyata pasien New Life Dental Clinic Surakarta.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 rounded-xl border border-[#B5892E]/35 bg-white/[0.04] px-4 py-2.5">
              <span className="text-2xl font-bold text-white">5,0</span>
              <div>
                <div className="flex items-center gap-0.5 text-[#D4AF5A]" aria-label="Rating 5 dari 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-[11px] text-[#C8C2B6]">1.410 ulasan</p>
              </div>
            </div>

            <a
              href={CLINIC_INFO.googleMapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF5A] px-4 py-3 text-xs font-bold text-[#121417] transition-colors hover:bg-[#c59d45]"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Baca Semua di Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-5 text-left"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{item.author}</span>
                  <div className="flex items-center gap-0.5 text-[#D4AF5A]" aria-label="5 bintang">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#EFECE6]">
                  “{item.quote}”
                </p>
              </div>
              <p className="mt-3 text-[11px] text-[#A8A295]">{item.meta}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
