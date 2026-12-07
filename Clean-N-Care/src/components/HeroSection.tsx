import React, { useState } from 'react';
import { MoveHorizontal, ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export const HeroSection: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-white/10 bg-[#11161C] text-white"
    >
      {/* Architectural studio grid & subtle spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#F5C518] pl-3 text-xs font-semibold tracking-wide text-white/80 sm:text-sm">
              <span>Salon Mobil &amp; Auto Detailing &middot; Gemah, Semarang</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Cat kusam kembali mengkilap.
            </h1>

            <p className="mt-4 max-w-[46ch] text-base leading-[1.55] text-white/75 sm:text-[17px]">
              Cuci, poles, coating, dan detailing interior dengan harga paket yang tertulis jelas sebelum mobil dikerjakan.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#reservasi"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#1747C9] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1239A6] sm:text-base"
              >
                <span>Reservasi lewat WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#paket"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/20 bg-[#1B2128] px-6 py-3 text-sm font-semibold text-white transition hover:border-white/45 sm:text-base"
              >
                Lihat harga paket
              </a>
            </div>
          </div>

          {/* Right Column: Clean Frameless Studio Comparison Slider */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-white/15 bg-[#14181C]">
              <div className="relative aspect-[16/10] w-full select-none overflow-hidden">
                <img
                  src="/images/ba-paint-after.webp"
                  alt="Hasil sesudah poles dan coating di Clean N Care Semarang"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src="/images/ba-paint-before.webp"
                    alt="Kondisi cat mobil sebelum poles"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-[#11161C]/90 px-2.5 py-1 text-xs font-bold text-white">
                  Sebelum poles
                </span>
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-[#F5C518] px-2.5 py-1 text-xs font-bold text-[#13171B]">
                  Sesudah
                </span>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#F5C518] shadow-[0_0_10px_rgba(0,0,0,0.65)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F5C518] text-[#13171B] shadow-md">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>

                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  aria-label="Geser untuk melihat perbedaan cat sebelum dan sesudah poles"
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
            </div>
            <p className="mt-2.5 text-xs text-white/60">
              Geser ke kiri atau kanan untuk membandingkan hasil poles.
            </p>
          </div>
        </div>

        {/* Bottom Studio Info Bar */}
        <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 text-xs text-white/75 sm:grid-cols-3 sm:gap-6">
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 text-[#F5C518]" />
            <span>Jl. Sendang Utara No. 2, Gemah, Semarang</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-[#F5C518]" />
            <span>{BUSINESS_INFO.operationalHours}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-[#F5C518]" />
            <a
              href={buildWhatsAppUrl(
                `Halo ${BUSINESS_INFO.name}, saya ingin menanyakan jadwal perawatan mobil.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-[#F5C518]"
            >
              WhatsApp: {BUSINESS_INFO.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
