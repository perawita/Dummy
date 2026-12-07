import { CalendarCheck, MapPin, MessageCircle } from "lucide-react";
import { CLINIC_INFO } from "../data/clinic";
import { ToothHeroArt } from "./ToothHeroArt";

export function HeroSection() {
  const quickWaUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo New Life Dental Clinic, saya ingin melakukan konsultasi atau reservasi kunjungan. Mohon info jadwal yang tersedia."
  )}`;

  return (
    <section id="beranda" className="relative overflow-hidden bg-white border-b border-[#E6E0D4]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E6E0D4 1px, transparent 1px), linear-gradient(to bottom, #E6E0D4 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-26 pb-12 sm:px-6 sm:pt-30 sm:pb-16 lg:px-8 lg:pt-32 lg:pb-20">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 text-left">
            <p className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#9A7222]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Jl. Gatot Subroto No.289 B, Kratonan — Surakarta</span>
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#121417] sm:text-4xl lg:text-[48px] lg:leading-[1.12]">
              Perawatan Gigi Terstruktur &amp; Nyaman untuk Senyum Sehat Keluarga
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4F4D47] sm:text-lg">
              {CLINIC_INFO.name} hadir di Surakarta sebagai pusat informasi dan layanan
              perawatan kesehatan gigi yang ramah, rapi, dan mudah diakses. Kenali jenis
              perawatan, profil dokter praktik, lalu jadwalkan konsultasi Anda melalui
              WhatsApp.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#reservasi"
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

            <dl className="mt-8 grid max-w-xl grid-cols-3 gap-3 border-t border-[#E6E0D4] pt-5 sm:mt-10 sm:gap-6 sm:pt-6">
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

          <div className="flex lg:col-span-5 items-center justify-center">
            <ToothHeroArt />
          </div>
        </div>
      </div>
    </section>
  );
}
