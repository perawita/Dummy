import { CalendarCheck, MapPin, MessageCircle } from "lucide-react";
import { CLINIC_INFO } from "../data/clinic";

export function HeroSection() {
  const quickWaUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo New Life Dental Clinic, saya ingin melakukan konsultasi atau reservasi kunjungan. Mohon info jadwal yang tersedia."
  )}`;

  return (
    <section id="beranda" className="relative overflow-hidden bg-white border-b border-[#E6E0D4]">
      {/* Subtle Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E6E0D4 1px, transparent 1px), linear-gradient(to bottom, #E6E0D4 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 80% 70% at 35% 45%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 35% 45%, black 35%, transparent 100%)",
        }}
      />

      {/* Desktop Full-Bleed Right-Half Photo with Gradual Left Transparency Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[56%]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.2) 18%, rgba(0,0,0,0.75) 45%, black 72%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.2) 18%, rgba(0,0,0,0.75) 45%, black 72%)",
        }}
      >
        <img
          src="/images/dental-hero.jpg"
          alt=""
          className="h-full w-full object-cover"
          width={960}
          height={640}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121417]/65 to-transparent" />
        <div className="absolute bottom-5 right-8 rounded-xl border border-white/15 bg-[#121417]/65 px-4 py-2.5 text-left text-white backdrop-blur-md">
          <p className="text-xs font-bold tracking-wide text-white">{CLINIC_INFO.name}</p>
          <p className="mt-0.5 text-[11px] text-[#E8D5A3]">
            Kratonan, Serengan • Surakarta
          </p>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-26 pb-12 sm:px-6 sm:pt-30 sm:pb-16 lg:px-8 lg:pt-32 lg:pb-20">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 text-left">
            <p className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#9A7222]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Jl. Gatot Subroto No.289 B, Surakarta</span>
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#121417] sm:text-5xl lg:leading-[1.08]">
              Senyum Sehat &amp; Terawat di Surakarta
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4F4D47]">
              Perawatan gigi nyaman bersama drg. Kaleb &amp; tim klinik. Cek layanan,
              lihat ulasan pasien, lalu atur jadwal langsung via WhatsApp.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#reservasi-form"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#121417] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#252930]"
              >
                <CalendarCheck className="h-4 w-4 text-[#D4AF5A]" />
                <span>Reservasi Konsultasi</span>
              </a>

              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-6 py-3.5 text-sm font-semibold text-[#121417] transition-colors hover:border-[#B5892E]/50 hover:bg-[#F7F1E3]"
              >
                <MessageCircle className="h-4 w-4 text-[#9A7222]" />
                <span>WhatsApp ({CLINIC_INFO.whatsappDisplay})</span>
              </a>
            </div>

            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-[#E6E0D4] pt-5 sm:gap-6">
              <div>
                <dt className="text-[11px] sm:text-xs font-medium text-[#5E5B54]">
                  Google Maps
                </dt>
                <dd className="mt-1 text-sm sm:text-base font-bold text-[#121417]">
                  5,0 <span className="text-[#B5892E]">★</span>{" "}
                  <span className="hidden sm:inline text-xs font-normal text-[#5E5B54]">
                    (1.410)
                  </span>
                </dd>
              </div>

              <div>
                <dt className="text-[11px] sm:text-xs font-medium text-[#5E5B54]">
                  Jam Praktik
                </dt>
                <dd className="mt-1 text-sm sm:text-base font-bold text-[#121417]">
                  09.00–21.00
                </dd>
              </div>

              <div>
                <dt className="text-[11px] sm:text-xs font-medium text-[#5E5B54]">
                  Dokter
                </dt>
                <dd className="mt-1 text-sm sm:text-base font-bold text-[#121417]">
                  drg. Kaleb
                </dd>
              </div>
            </dl>
          </div>

        </div>
      </div>
    </section>
  );
}
