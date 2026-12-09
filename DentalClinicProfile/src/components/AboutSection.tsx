import { ExternalLink, Instagram, MapPin } from "lucide-react";
import { CLINIC_INFO } from "../data/clinic";

export function AboutSection() {
  return (
    <section id="tentang" className="bg-white py-14 sm:py-18 border-b border-[#E6E0D4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E6E0D4] bg-[#121417] shadow-sm">
              <img
                src="/images/about-clinic.jpg"
                alt="Tampak depan New Life Dental Clinic Surakarta di Jl. Gatot Subroto No.289 B"
                className="h-full w-full object-cover object-center"
                loading="lazy"
                width={1000}
                height={750}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121417]/85 via-[#121417]/35 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF5A]" aria-hidden="true" />
                  <span>Jl. Gatot Subroto No.289 B, Surakarta</span>
                </span>
                <span className="rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-[#E8D5A3] backdrop-blur-sm">
                  09.00 – 21.00 WIB
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 text-left">
            <h2 className="text-2xl font-bold tracking-tight text-[#121417] sm:text-3xl">
              Tentang Klinik
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#4F4D47]">
              {CLINIC_INFO.name} hadir di Kota Surakarta dengan pendekatan perawatan
              yang komunikatif, diagnosa transparan, dan suasana ruang klinik yang
              nyaman untuk pasien dewasa maupun keluarga.
            </p>

            <div className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {CLINIC_INFO.highlights.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-[#E6E0D4] pt-3.5 text-left"
                >
                  <h3 className="text-sm font-bold text-[#121417]">{item.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4F4D47]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#121417] transition-colors hover:border-[#B5892E]/60 hover:text-[#9A7222]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#9A7222]" aria-hidden="true" />
                <span>{CLINIC_INFO.instagramHandle}</span>
                <ExternalLink className="h-3 w-3 text-[#5E5B54]" aria-hidden="true" />
              </a>

              <a
                href={CLINIC_INFO.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#121417] transition-colors hover:border-[#B5892E]/60 hover:text-[#9A7222]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#9A7222]" aria-hidden="true" />
                <span>Lihat di Google Maps</span>
                <ExternalLink className="h-3 w-3 text-[#5E5B54]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
